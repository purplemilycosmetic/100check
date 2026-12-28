/** 依語言組出各國法規資料。英文文字在 en/，網址與站內連結沿用中文資料，避免兩邊不同步。 */
import { REGIONS, COMPARE_ROWS, CLAIM_EXAMPLES } from './regulations'
import { ROWS_EN, GROUPS_EN, CLAIMS_EN, CITES, ACTS } from './en/common'
import tw from './en/tw'
import eu from './en/eu'
import us from './en/us'
import jp from './en/jp'
import kr from './en/kr'
import asean from './en/asean'

const EN = { tw, eu, us, jp, kr, asean }

const toEn = (r) => {
  const e = EN[r.id]
  if (!e) return r // 尚未翻譯的地區先顯示中文
  return {
    ...r,
    name: e.name, authority: e.authority, intro: e.intro,
    notices: e.notices.map(([tag, text]) => ({ tag, text })),
    sections: e.sections.map(([title, points, label], i) => ({ title, points, link: r.sections[i].link && { to: r.sections[i].link.to, label } })),
    countries: e.countries && e.countries.map(([n, a, v, t, f, o]) => ({ n, a, v, t, f, o })),
    links: e.links.map(([name, note], i) => ({ name, note, url: r.links[i].url })),
    compare: e.compare,
    checklist: {
      listing: e.listing.map(([t, d], i) => ({ t, d, to: r.checklist.listing[i].to })),
      ads: e.ads.map(([t, d], i) => ({ t, d, to: r.checklist.ads[i].to })),
    },
  }
}

const ORDER = ['tw', 'eu', 'us', 'jp', 'kr', 'asean']
const zhData = { regions: REGIONS, rows: COMPARE_ROWS, claims: CLAIM_EXAMPLES }
const enData = {
  regions: REGIONS.map(toEn),
  rows: COMPARE_ROWS.map((r) => ({ ...r, group: GROUPS_EN[r.group] || r.group, label: ROWS_EN[r.key] || r.label })),
  claims: CLAIM_EXAMPLES.map((c, i) => {
    const e = CLAIMS_EN[i]
    if (!e) return c
    const out = { claim: e[0] }
    ORDER.forEach((id, k) => { out[id] = { r: c[id].r, t: e[k + 1] } })
    return out
  }),
}
export const getData = (lang) => (lang === 'en' ? enData : zhData)

export function cite(id, key, lang) {
  const raw = CITES[id]?.[key]
  if (!raw) return ''
  const s = raw.replace(/\{(\w+)\}/g, (_, k) => ACTS[lang][id]?.[k] || k)
  return lang === 'en' ? s.replace(/§([\d-]+(?:–\d+)?)/g, (_, n) => `Art. ${n}`).replace(/、/g, ', ').replace(/；/g, '; ') : s
}
