/**
 * 統計公告原文中各違規詞出現在幾件裁罰，產生首頁「常見違規關鍵字」。
 * 更新 data/taipei-penalties.json 後執行：node scripts/build-common-violations.mjs
 */
import { readFileSync, writeFileSync } from 'fs'
import { riskOf } from './lib/risk.mjs'
const SINCE = '2025-01-01'
// 顯示名稱 → 比對寫法
const TERMS = { 膠原蛋白: /膠原/, 細胞: /(?<!幹)細胞/, 抗氧化: /抗氧|自由基/, 斑點: /斑點|淡斑|黑斑/, 黑色素: /黑色素/, 醫美級: /醫美/, 發炎: /發炎|消炎|抗炎/, 再生: /再生/, 細紋: /細紋/, 拉提: /拉提|提拉/, 法令紋: /法令紋/, 緊緻: /緊緻|緊實/, 毛囊: /毛囊/, 外泌體: /泌體|外泌/, 掉髮: /掉髮|落髮|脫髮/, 鬆弛下垂: /鬆弛|下垂|鬆垮/, 痘痘: /痘痘/, 泛紅: /泛紅/, 色素沉澱: /色素沉/, 搔癢: /搔癢|止癢/, 黑眼圈: /黑眼圈/, 紅腫: /紅腫|退紅/, 眼袋: /眼袋/, 治療: /治療|治癒/, 幹細胞: /幹細胞/, 過敏: /過敏|抗敏/, 血液循環: /血液循環|微循環/, 抗菌: /抗菌|殺菌|抑菌/, 髮際線: /髮際線/, 傷口: /傷口/, 術後: /術後/, 雷射: /雷射|皮秒|電波|音波/, 蘋果肌: /蘋果肌/, 生髮: /生髮|育髮|頭髮生長|毛髮生長/, 白髮變黑: /白髮|黑髮/, 痘疤: /痘疤|疤痕/, 生長因子: /生長因子|EGF/, PDRN: /PDRN/i, 肉毒: /肉毒/, 微針藻針: /微針|藻針|水光針/ }
const cases = JSON.parse(readFileSync('data/taipei-penalties.json', 'utf-8')).cases.filter((c) => c.date >= SINCE)
const words = Object.entries(TERMS)
  .map(([name, re]) => {
    const n = cases.filter((c) => re.test(c.quotes)).length
    return { name, cases: n, level: riskOf(name, n).level }
  })
  .filter((w) => w.cases >= 5).sort((a, b) => b.cases - a.cases)
const months = cases.map((c) => c.id.slice(0, 5)).sort()
const label = (m) => `${m.slice(0, 3)} 年 ${+m.slice(3)} 月`
writeFileSync('src/data/commonViolations.js', `// 由 scripts/build-common-violations.mjs 產生，請勿手動修改\nexport const period = '${label(months[0])}至 ${label(months.at(-1))}'\nexport const totalCases = ${cases.length}\nexport const commonViolations = ${JSON.stringify(words, null, 2).replace(/"(\w+)":/g, '$1:').replace(/\n {4}/g, ' ').replace(/\n {2}\}/g, ' }')}\n`)
console.log(cases.length, words.map((w) => `${w.name}${w.cases}/${w.level}`).join(' '))
