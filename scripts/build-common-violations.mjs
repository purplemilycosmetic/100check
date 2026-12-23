/**
 * 統計公告原文中各違規詞出現在幾件裁罰，產生首頁「常見違規關鍵字」。
 * 更新 data/taipei-penalties.json 後執行：node scripts/build-common-violations.mjs
 */
import { readFileSync, writeFileSync } from 'fs'
import { riskOf } from './lib/risk.mjs'
const SINCE = '2025-01-01'
// 顯示名稱 → 比對寫法
const TERMS = { 皮膚炎: /皮膚炎|濕疹|異位性/, 除皺: /除皺|消除皺紋|去皺/, 浮腫: /浮腫|消腫/, 輪廓線: /輪廓線|下顎線|V臉/, 痤瘡桿菌: /痤瘡|桿菌/, 念珠菌: /念珠菌/, 金黃色葡萄球菌: /葡萄球菌/, 圓形禿: /圓形禿|雄性禿/, 療程: /療程/, 蚊蟲叮咬: /叮咬/, 真皮層: /真皮/, 修護: /修護|修復/, 預防: /預防/, 抗老逆齡: /抗老|逆齡|回春|凍齡/, 皺紋: /皺/, 美白: /美白/, 代謝: /代謝/, 免疫: /免疫/, 鎮靜: /鎮靜/, 毛孔: /毛孔/, 膠原蛋白: /膠原/, 細胞: /(?<!幹)細胞/, 抗氧化: /抗氧|自由基/, 斑點: /斑點|淡斑|黑斑/, 黑色素: /黑色素/, 醫美級: /醫美/, 發炎: /發炎|消炎|抗炎/, 再生: /再生/, 細紋: /細紋/, 拉提: /拉提|提拉/, 法令紋: /法令紋/, 緊緻: /緊緻|緊實/, 毛囊: /毛囊/, 外泌體: /泌體|外泌/, 掉髮: /掉髮|落髮|脫髮/, 鬆弛下垂: /鬆弛|下垂|鬆垮/, 痘痘: /痘痘/, 泛紅: /泛紅/, 色素沉澱: /色素沉/, 搔癢: /搔癢|止癢/, 黑眼圈: /黑眼圈/, 紅腫: /紅腫|退紅/, 眼袋: /眼袋/, 治療: /治療|治癒/, 幹細胞: /幹細胞/, 過敏: /過敏|抗敏/, 血液循環: /血液循環|微循環/, 抗菌: /抗菌|殺菌|抑菌/, 髮際線: /髮際線/, 傷口: /傷口/, 術後: /術後/, 雷射: /雷射|皮秒|電波|音波/, 蘋果肌: /蘋果肌/, 生髮: /生髮|育髮|頭髮生長|毛髮生長/, 白髮變黑: /白髮|黑髮/, 痘疤: /痘疤|疤痕/, 生長因子: /生長因子|EGF/, PDRN: /PDRN/i, 肉毒: /肉毒/, 微針藻針: /微針|藻針|水光針/ }
const cases = JSON.parse(readFileSync('data/taipei-penalties.json', 'utf-8')).cases.filter((c) => c.date >= SINCE)
const words = Object.entries(TERMS)
  .map(([name, re]) => {
    const n = cases.filter((c) => re.test(c.quotes)).length
    return { name, cases: n, level: riskOf(name, n).level }
  })
  .filter((w) => w.cases >= 5 && w.level >= 4) // 首頁只列 4、5 分
  .sort((a, b) => b.cases - a.cases)

// 文字雲排版：字級與案件數成正比，由中心往外螺旋擺放；桌機、手機各算一份
function layout(W, H, minSize) {
  const lo = words.at(-1).cases, hi = words[0].cases
  const len = (t) => [...t].reduce((a, ch) => a + (ch.charCodeAt(0) < 256 ? 0.7 : 1), 0)
  for (let big = H / 3; big > minSize; big *= 0.97) {
    const boxes = []
    const ok = words.every((w, i) => {
      const size = minSize + (big - minSize) * ((w.cases - lo) / (hi - lo)) ** 1.15
      const rotate = i > 5 && i % 4 === 2
      const bw = (rotate ? 1.08 : len(w.name)) * size + size * 0.12, bh = (rotate ? len(w.name) : 1.08) * size + size * 0.06
      for (let t = 0; t < 2600; t++) {
        const r = t * 0.0011, a = t * 0.31 + i
        const x = W / 2 + r * W * 0.5 * Math.cos(a), y = H / 2 + r * H * 0.5 * Math.sin(a)
        if (x - bw / 2 < 0 || x + bw / 2 > W || y - bh / 2 < 0 || y + bh / 2 > H) continue
        if (boxes.some((b) => Math.abs(b.x - x) * 2 < b.bw + bw && Math.abs(b.y - y) * 2 < b.bh + bh)) continue
        boxes.push({ x, y, bw, bh, i, size, rotate })
        return true
      }
      return false
    })
    if (ok) return { width: W, height: H, items: boxes.map((b) => ({ i: b.i, x: +b.x.toFixed(1), y: +b.y.toFixed(1), size: +b.size.toFixed(1), rotate: b.rotate })) }
  }
  throw new Error('文字雲排不下')
}
const flat = (o) => JSON.stringify(o).replace(/"(\w+)":/g, '$1:')

const months = cases.map((c) => c.id.slice(0, 5)).sort()
const label = (m) => `${m.slice(0, 3)} 年 ${+m.slice(3)} 月`
writeFileSync('src/data/commonViolations.js', `// 由 scripts/build-common-violations.mjs 產生，請勿手動修改\nexport const period = '${label(months[0])}至 ${label(months.at(-1))}'\nexport const totalCases = ${cases.length}\nexport const commonViolations = ${JSON.stringify(words, null, 2).replace(/"(\w+)":/g, '$1:').replace(/\n {4}/g, ' ').replace(/\n {2}\}/g, ' }')}\n// 文字雲位置，i 對應 commonViolations 的順序\nexport const cloudWide = ${flat(layout(1000, 540, 17))}\nexport const cloudNarrow = ${flat(layout(360, 470, 12))}\n`)
console.log(cases.length, words.map((w) => `${w.name}${w.cases}/${w.level}`).join(' '))
