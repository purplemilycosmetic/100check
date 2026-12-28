/**
 * 抽出全站中文字串（模板文字、屬性、程式字串），輸出成 src/i18n/keys.json。
 * 變數以 {0} {1} 表示。新增頁面或改文案後執行：node scripts/extract-i18n.mjs
 * 會列出 src/i18n/en.json 還沒有英文的字串。
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { parse } from '@vue/compiler-sfc'
import { parse as babel } from '@babel/parser'

const CJK = /[\u3400-\u9fff]/
// 法規專區自己有英文資料；其餘為未使用的範本元件
const SKIP = /RegulationsView|RegTimeline|Reg[A-Z]\w*\.vue|HelloWorld|TheWelcome|WelcomeItem/
const files = ['src/App.vue', ...readdirSync('src/views').map((f) => 'src/views/' + f), ...readdirSync('src/components').filter((f) => f.endsWith('.vue')).map((f) => 'src/components/' + f), 'src/data/commonViolations.js', 'src/data/siteUpdates.js'].filter((f) => !SKIP.test(f))
const found = new Map()
const norm = (s) => s.replace(/\s+/g, ' ').trim()
const add = (s, f) => { s = norm(s); if (CJK.test(s) && !found.has(s)) found.set(s, f) }

function walkJs(node, f) {
  if (!node || typeof node !== 'object') return
  if (Array.isArray(node)) return node.forEach((n) => walkJs(n, f))
  // L('中文', 'English') 已自帶英文
  if (node.type === 'CallExpression' && ['L'].includes(node.callee.name || node.callee.property?.name)) return
  if (node.type === 'StringLiteral') add(node.value, f)
  if (node.type === 'TemplateLiteral') { let i = 0; add(node.quasis.map((q, k) => q.value.cooked + (k < node.expressions.length ? `{${i++}}` : '')).join(''), f) }
  for (const k in node) if (!['loc', 'start', 'end', 'leadingComments', 'trailingComments', 'innerComments', 'comments'].includes(k)) walkJs(node[k], f)
}
const js = (code, f, expr) => { try { walkJs(babel(expr ? `(${code})` : code, { sourceType: 'module', plugins: ['topLevelAwait'] }).program, f) } catch { /* v-for 等語法略過 */ } }

function walkTpl(node, f) {
  if (node.props) for (const p of node.props) {
    if (p.type === 6 && p.value) add(p.value.content, f)
    if (p.type === 7 && p.exp) js(p.exp.content, f, true)
  }
  if (node.children) {
    let buf = '', i = 0
    const flush = () => { add(buf, f); buf = ''; i = 0 }
    for (const c of node.children) {
      if (c.type === 2) buf += c.content
      else if (c.type === 5) { buf += `{${i++}}`; js(c.content.content, f, true) }
      else { flush(); if (c.type === 1) walkTpl(c, f) }
    }
    flush()
  }
}
for (const f of files) {
  const src = readFileSync(f, 'utf8')
  if (f.endsWith('.js')) { js(src, f); continue }
  const { descriptor: d } = parse(src)
  if (d.template) walkTpl(d.template.ast, f)
  for (const s of [d.script, d.scriptSetup]) if (s) js(s.content, f)
}
mkdirSync('src/i18n', { recursive: true })
const have = existsSync('src/i18n/en.json') ? JSON.parse(readFileSync('src/i18n/en.json', 'utf8')) : {}
const missing = [...found].filter(([k]) => !(k in have))
console.log(`共 ${found.size} 條，缺英文 ${missing.length} 條`)
if (process.argv.includes('--list')) { let last = ''; missing.forEach(([k, f], n) => { if (f !== last) { console.log('## ' + f); last = f } console.log(`${n}|${k}`) }) }
if (process.argv.includes('--json')) writeFileSync('/tmp/missing.json', JSON.stringify(missing.map(([k]) => k)))
