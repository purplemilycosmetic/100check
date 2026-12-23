/**
 * 依 scripts/lib/risk.mjs 重新計算 forbidden_words.risk_score。
 * 環境變數：SUPABASE_URL、SUPABASE_SERVICE_ROLE_KEY；DRY_RUN=1 只列出變動
 */
import { createClient } from '@supabase/supabase-js'
import { riskOf } from './lib/risk.mjs'
const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, DRY_RUN } = process.env
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

const words = []
for (let from = 0; ; from += 500) {
  const { data, error } = await supabase.from('forbidden_words')
    .select('id, name, risk_score, violation_cases(company, product, date, enforce_date)').order('id').range(from, from + 499)
  if (error) throw error
  words.push(...data)
  if (data.length < 500) break
}
const count = {}
const changes = []
for (const w of words) {
  const cases = new Set(w.violation_cases.map((c) => `${c.company}|${c.product}|${c.date || c.enforce_date}`)).size
  const { level } = riskOf(w.name, cases)
  count[level] = (count[level] || 0) + 1
  if (level !== w.risk_score) changes.push({ id: w.id, level })
}
const msg = `共 ${words.length} 詞，調整 ${changes.length} 詞；新分布 ${[5, 4, 3, 2, 1].map((l) => `${l}級 ${count[l] || 0}`).join('、')}`
console.log(msg)
if (process.env.GITHUB_ACTIONS) console.log(`::notice title=風險分級::${msg}`)
if (!DRY_RUN) {
  for (const level of [1, 2, 3, 4, 5]) {
    const ids = changes.filter((c) => c.level === level).map((c) => c.id)
    for (let i = 0; i < ids.length; i += 200) {
      const { error } = await supabase.from('forbidden_words').update({ risk_score: level }).in('id', ids.slice(i, i + 200))
      if (error) throw error
    }
  }
  console.log('已更新')
}
