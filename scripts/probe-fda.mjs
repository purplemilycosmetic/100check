// 暫時性：看「國外消費紅綠燈」列表 HTML 結構
const r = await fetch('https://www.fda.gov.tw/TC/csmLight.aspx?mid=271', { headers: { 'User-Agent': 'Mozilla/5.0' } })
const h = await r.text()
const dec = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
const i = h.indexOf('pn=2')
console.log('=====SNIP=====')
console.log(dec(h.slice(Math.max(0, i - 9000), i + 300)).replace(/\s+/g, ' '))
console.log('=====END=====')
