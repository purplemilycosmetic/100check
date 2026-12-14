// 暫時性：找出食藥署「國際化粧品」列表頁網址格式
const UA = { 'User-Agent': 'Mozilla/5.0' }
const urls = process.argv.slice(2)
for (const u of urls) {
  try {
    const r = await fetch(u, { headers: UA }); const h = await r.text()
    const hrefs = [...h.matchAll(/href=["']([^"']+)["'][^>]*>([\s\S]{0,80}?)<\/a>/gi)].map((m) => `${m[1].replace(/&amp;/g,'&')} | ${m[2].replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()}`)
    const rel = hrefs.filter((x) => /mid=|csm|國際|化粧/.test(x))
    const msg = `${u} → HTTP ${r.status}, ${h.length} chars, 頁數字樣：${(h.match(/第\s*\d+\s*\/\s*\d+\s*頁|共\s*\d+\s*筆/g) || []).join(' ')}\n` + rel.slice(0, 60).join('\n')
    console.log(msg)
    console.log(`::notice title=${u.slice(-40)}::${msg.replace(/%/g,'%25').replace(/\n/g,'%0A').slice(0, 6000)}`)
  } catch (e) { console.log(`::notice title=ERR::${u} ${e.message}`) }
}
