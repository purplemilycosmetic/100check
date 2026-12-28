/**
 * 把資料庫裡的中文內容翻成英文，存進 translations 表（英文版網站使用）
 *
 * 範圍：文章、成分字典、禁限用成分的說明欄
 * 不翻：罰款相關文章、違規字詞與修改建議（英文版維持中文；articles_en 檢視表用同一條規則）
 * - 以原文 md5 對應；原文改了會自動重翻，沒翻到的英文頁會先顯示中文
 * - 每次只翻缺的；翻完會核對數字，數字對不上的不存
 * 需要：GEMINI_API_KEY、SUPABASE_URL、SUPABASE_SERVICE_ROLE_KEY
 */
import { createClient } from '@supabase/supabase-js'
import { createHash } from 'node:crypto'

const { GEMINI_API_KEY, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env
if (!GEMINI_API_KEY || !SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) { console.error('❌ 缺少環境變數'); process.exit(1) }
const db = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)
const md5 = (s) => createHash('md5').update(s).digest('hex')
const CJK = /[\u3400-\u9fff]/
const MODELS = ['gemini-3.1-flash-lite', 'gemini-flash-latest', 'gemini-3.5-flash']
const BATCH_CHARS = 4500
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const SOURCES = [
  ['restricted_ingredients', ['scope', 'limit_standard', 'restriction', 'notes']],
  ['ingredients_dictionary', ['summary', 'content', 'cautions', 'suitable_for']],
  ['articles', ['title', 'summary', 'content']],
]

async function all(table, cols) {
  const out = []
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db.from(table).select(cols).order(table === 'translations' ? 'hash' : 'id').range(from, from + 999)
    if (error) throw error
    out.push(...data)
    if (data.length < 1000) return out
  }
}

const SYSTEM = `You translate Traditional Chinese cosmetic-regulation content from a Taiwan compliance website into clear British English.
Rules:
- Input is a JSON object {"id": "text"}. Return a JSON object with exactly the same ids and the English text as values.
- Translate faithfully. Do not add, drop, soften or explain anything. Keep every number, percentage, date, CAS number, INCI name and URL exactly.
- Convert ROC years (e.g. 115年) to CE (2026). Convert 萬 amounts to full figures (60萬元 = NT$600,000).
- Keep Markdown structure, tables and links unchanged.
- Names of companies, brands and products: keep them in the original Chinese characters only. Never romanise, translate, or add an English name, parent company or explanation, because a wrong name could identify the wrong company.
- Quoted Chinese advertising phrases (not names): keep the Chinese, then a short English meaning in parentheses.
- 審盾橘 = aicheck. Do not use dramatic words that are not in the source.
- 食藥署 = TFDA, 衛生局 = health bureau, 化粧品衛生安全管理法 = Cosmetic Hygiene and Safety Act, 產品資訊檔案 = Product Information File (PIF), 安全資料簽署人員 = safety signatory, 認定準則 = official ad criteria.`

async function gemini(obj) {
  const body = JSON.stringify({
    system_instruction: { parts: [{ text: SYSTEM }] },
    contents: [{ role: 'user', parts: [{ text: JSON.stringify(obj) }] }],
    generationConfig: { responseMimeType: 'application/json', maxOutputTokens: 32768, temperature: 0.1 },
  })
  let last = ''
  const t0 = Date.now()
  for (const model of MODELS) for (let a = 1; a <= 2; a++) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI_API_KEY }, body, signal: AbortSignal.timeout(120000) }).catch((e) => ({ ok: false, status: e.name === 'TimeoutError' ? 503 : 0 }))
    if (res.ok) {
      const j = await res.json()
      const text = (j.candidates?.[0]?.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || '').join('')
      try { return JSON.parse(text.replace(/^```json\s*|```\s*$/g, '')) } catch { last = `${model} JSON 解析失敗（${j.candidates?.[0]?.finishReason}）`; break }
    }
    last = `${model} ${res.status}`
    console.log(`  ${last}（${Math.round((Date.now() - t0) / 1000)}s）`)
    if (![429, 500, 503].includes(res.status)) break
    await sleep(a * 15000)
  }
  throw new Error(last)
}

// 數字核對：原文的百分比、小數、CAS 都要出現在英文裡（民國年、萬元會換算，不列入）
const strict = (s) => [...new Set(s.match(/\d+(?:\.\d+)?\s?[%％]|\d+\.\d+|\d{2,7}-\d{2}-\d(?!\d)/g) || [])].map((x) => x.replace(/\s|[%％]/g, ''))
const ok = (zh, en) => typeof en === 'string' && en.trim() && strict(zh).every((n) => en.includes(n))

// 翻譯規則有重大修正時更新這個時間，之前翻的會重翻覆蓋
const RULES_SINCE = Date.parse('2026-12-28T03:25:00Z')
const have = new Set((await all('translations', 'hash, created_at')).filter((r) => Date.parse(r.created_at) >= RULES_SINCE).map((r) => r.hash))
const PENALTY = /裁罰|受罰|遭罰|重罰|被罰|開罰|罰款|處罰/
const isPenalty = (a) => PENALTY.test(`${a.title}${a.summary || ''}`) || (a.content || '').includes('違規裁罰廠商')
const todo = new Map()
for (const [table, cols] of SOURCES) for (const row of await all(table, cols.join(','))) for (const c of table === 'articles' && isPenalty(row) ? [] : cols) {
  const t = row[c]
  if (t && CJK.test(t) && !have.has(md5(t))) todo.set(md5(t), t)
}
console.log(`已有 ${have.size} 筆，待翻 ${todo.size} 筆`)

const batches = []
let cur = [], size = 0
for (const [h, t] of todo) {
  if (cur.length && (size + t.length > BATCH_CHARS || cur.length >= 60)) { batches.push(cur); cur = []; size = 0 }
  cur.push([h, t]); size += t.length
}
if (cur.length) batches.push(cur)

let saved = 0, bad = 0, fails = 0
for (const [i, b] of batches.entries()) {
  try {
    const en = await gemini(Object.fromEntries(b.map(([, t], k) => [k, t])))
    const rows = b.map(([hash, zh], k) => ({ hash, zh, en: en[k], created_at: new Date().toISOString() })).filter((r) => { const good = ok(r.zh, r.en); if (!good) { bad++; console.log(`  ⚠ 未通過核對：${r.zh.slice(0, 40)}`) } return good })
    if (rows.length) { const { error } = await db.from('translations').upsert(rows); if (error) throw error }
    saved += rows.length
    fails = 0
    console.log(`${i + 1}/${batches.length} 存 ${rows.length}`)
  } catch (e) {
    console.log(`${i + 1}/${batches.length} 失敗：${e.message}`)
    if (++fails >= 3) { console.log('連續失敗，先停下，下次執行會接著翻'); break }
  }
  await sleep(5000)
}
console.log(`完成：新增 ${saved} 筆，未通過核對 ${bad} 筆，剩 ${todo.size - saved} 筆`)
