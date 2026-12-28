/**
 * 英文版（/en/...）
 *
 * 頁面照常用中文寫，英文網址下由這裡把畫面文字換成 en.json 的英文，頁面不必各寫兩份。
 * - 變數以 {0} 表示，例如「共 {0} 筆」
 * - 不想翻的區塊（使用者輸入、中文標籤預覽）加上 data-zh
 * - 新增或改文案後執行 node scripts/extract-i18n.mjs，會列出還缺英文的字串
 * - 文章、成分資料的英文在資料庫 translations 表，讀 *_en 檢視表即可（見 T）
 */
import { computed } from 'vue'
import { useRoute } from 'vue-router'

export const isEnPath = (p) => p === '/en' || p.startsWith('/en/')
export const isEn = () => isEnPath(window.location.pathname)
/** 英文頁讀英文檢視表，欄位名稱相同 */
export const T = (table) => (isEn() ? `${table}_en` : table)
/** 查一批中文的英文（資料庫 translations 表），回傳 Map；查不到就沒有 */
export async function lookup(db, list) {
  const map = new Map()
  const zh = [...new Set(list)].filter(Boolean)
  for (let i = 0; i < zh.length; i += 15) {
    const { data } = await db.from('translations').select('zh, en').in('zh', zh.slice(i, i + 15))
    data?.forEach((r) => map.set(r.zh, r.en))
  }
  return map
}
export const dateLocale = () => (isEn() ? 'en-GB' : 'zh-TW')

export function useLang() {
  const route = useRoute()
  const en = computed(() => isEnPath(route.path))
  return {
    en,
    L: (zh, e) => (en.value ? e : zh),
    P: (path) => (en.value ? `/en${path === '/' ? '' : path}` : path),
    /** 同一頁的另一種語言 */
    other: computed(() => (en.value ? route.fullPath.replace(/^\/en(?=\/|$|\?)/, '').replace(/^(?!\/)/, '/') : `/en${route.fullPath.replace(/^\/(?=\?|$)/, '')}`)),
  }
}

const CJK = /[\u3400-\u9fff]/
const SITE = 'https://www.aicheck.com.tw'
let dict = null
let patterns = []
const cache = new Map()
const norm = (s) => s.replace(/\s+/g, ' ').trim()
const money = (n) => Math.round(Number(String(n).replace(/,/g, '')) * 10000).toLocaleString('en-US')

// 數字單位與日期沒辦法直接對照，用規則換算
const RULES = [
  [/^(罰 )?([\d.,]+)\s*萬元?$/, (m) => `${m[1] ? 'Fined ' : ''}NT$${money(m[2])}`],
  [/^([\d.,]+)[～~]([\d.,]+)\s*萬元?$/, (m) => `NT$${money(m[1])}–${money(m[2])}`],
  [/^(\d{4})年(\d{1,2})月(\d{1,2})日$/, (m) => `${m[1]}/${m[2]}/${m[3]}`],
  [/^(\d{2,3}) 年 (\d{1,2}) 月 (\d{1,2}) 日$/, (m) => `${+m[1] + 1911}/${m[2]}/${m[3]}`],
]

// 「1. 項目」「◆ 說明」「甲・乙」「甲（1）」這類組合字，拆開逐段翻；有任何一段翻不出來就整句保留原文
const JOIN = { '・': ' · ', '、': ', ', '（': ' (', '）': ')', '。': '.', '／': ' / ' }
function pieces(s) {
  // 先試「前綴＋整句」
  const pre = s.match(/^(\d+\. |[◆▸・] ?)(.+)$/)
  if (pre) { const t = tr(pre[2]); if (t !== null) return pre[1] + t }
  const parts = s.split(/(^\d+\. |^[◆▸] | →$|[・、（）／]|。$)/)
  if (parts.length < 2) return null
  let out = ''
  for (const p of parts) {
    if (!p) continue
    if (JOIN[p]) { out += JOIN[p]; continue }
    if (!CJK.test(p)) { out += p; continue }
    const t = tr(p)
    if (t === null) return null
    out += t
  }
  return out.replace(/ {2,}/g, ' ').trim()
}

export function tr(raw) {
  if (!dict || !raw || !CJK.test(raw)) return null
  const s = norm(raw)
  if (cache.has(s)) return cache.get(s)
  let out = dict[s] ?? null
  if (out === null) for (const [re, fn] of RULES) { const m = s.match(re); if (m) { out = fn(m); break } }
  if (out === null) for (const { re, order, en } of patterns) {
    const m = s.match(re)
    if (!m) continue
    const v = {}
    order.forEach((n, i) => { v[n] = tr(m[i + 1]) ?? m[i + 1] })
    out = en.replace(/\{(\d+)\}/g, (_, n) => v[n] ?? '')
    break
  }
  if (out === null) out = pieces(s)
  if (cache.size > 5000) cache.clear()
  cache.set(s, out)
  return out
}

const ATTRS = ['placeholder', 'title', 'alt', 'aria-label']
const keepSpace = (raw, en) => (/^\s/.test(raw) && !/^\s/.test(en) ? ' ' : '') + en + (/\s$/.test(raw) && !/\s$/.test(en) ? ' ' : '')
const SKIP = '[data-zh],script,style,[lang="zh-Hant"]'

function textNode(n) {
  if (!CJK.test(n.nodeValue) || n.parentElement?.closest(SKIP) || n.parentElement?.tagName === 'TEXTAREA') return
  const e = tr(n.nodeValue)
  if (e !== null) n.nodeValue = keepSpace(n.nodeValue, e)
}
function element(el) {
  if (el.closest?.(SKIP)) return
  for (const a of ATTRS) { const v = el.getAttribute?.(a); if (v && CJK.test(v)) { const e = tr(v); if (e !== null) el.setAttribute(a, e) } }
  if (el.tagName === 'A') {
    const h = el.getAttribute('href')
    if (h && h[0] === '/' && h[1] !== '/' && !isEnPath(h.split(/[?#]/)[0]) && !/\.\w+$/.test(h) && !el.hasAttribute('data-lang')) el.setAttribute('href', `/en${h === '/' ? '' : h}`)
  }
}
function walk(root) {
  if (root.nodeType === 3) return textNode(root)
  if (root.nodeType !== 1) return
  element(root)
  const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT)
  while (w.nextNode()) w.currentNode.nodeType === 3 ? textNode(w.currentNode) : element(w.currentNode)
}
function head() {
  const t = tr(document.title)
  if (t !== null && t !== document.title) document.title = t
  document.head.querySelectorAll('meta[content]').forEach((m) => { const e = tr(m.content); if (e !== null && e !== m.content) m.content = e })
  const fix = (u) => (u?.startsWith(SITE) && !isEnPath(u.slice(SITE.length)) && !/\.\w+$/.test(u.slice(SITE.length)) ? `${SITE}/en${u.slice(SITE.length).replace(/^\/$/, '')}` : null)
  const c = document.head.querySelector('link[rel="canonical"]')
  if (c) { const u = fix(c.getAttribute('href')); if (u) c.setAttribute('href', u) }
  const o = document.head.querySelector('meta[property="og:url"]')
  if (o) { const u = fix(o.content); if (u) o.content = u }
}

let started = false
/** 進入英文頁前呼叫：載入字典並開始監看畫面變化 */
export async function startEnglish() {
  if (!dict) {
    dict = (await import('./en.json')).default
    patterns = Object.entries(dict).filter(([k]) => /\{\d+\}/.test(k)).map(([k, en]) => {
      const order = []
      const src = k.split(/(\{\d+\})/).map((p) => {
        const m = p.match(/^\{(\d+)\}$/)
        if (m) { order.push(m[1]); return '(.*?)' }
        return p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, ' ')
      }).join('')
      return { re: new RegExp(`^${src}$`), order, en, len: k.replace(/\{\d+\}/g, '').length }
      // 沒有中文字的樣式（例如 {0}/{1}）會誤中，不收
    }).filter((p) => p.len > 0).sort((a, b) => b.len - a.len)
  }
  if (started) return
  started = true
  new MutationObserver((list) => {
    if (!isEn()) return
    for (const m of list) {
      if (m.type === 'characterData') textNode(m.target)
      else if (m.type === 'attributes') element(m.target)
      else m.addedNodes.forEach(walk)
    }
  }).observe(document.getElementById('app'), { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS, 'href'] })
  new MutationObserver(() => { if (isEn()) head() }).observe(document.head, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['content', 'href'] })
}
/** 換頁後整頁掃一次，避免漏掉在監看前就存在的內容 */
export const sweep = () => { if (isEn()) { walk(document.getElementById('app')); head() } }
