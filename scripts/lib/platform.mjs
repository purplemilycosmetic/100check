/**
 * 廣告刊播平台歸類與網址擷取。
 * 食藥署資料的「刊播媒體」是各縣市自行填寫，同一平台有很多寫法（蝦皮／Shopee／蝦皮拍賣…），統一成固定名稱。
 */
const RULES = [
  ['蝦皮購物', /蝦皮|虾皮|shopee|shp\.ee/],
  ['momo購物網', /momo|富邦購物/],
  ['PChome', /pc\s*-?\s*home|pcstore|網路家庭/],
  ['Yahoo奇摩', /ya\s*[h][o0]{2}|奇摩|雅虎|超級商城/],
  ['露天市集', /露天|ruten/],
  ['樂天市場', /樂天|rakuten/],
  ['Facebook', /face\s*book|臉書|(^|[^a-z])fb([^a-z]|$)/],
  ['Instagram', /instagram|(^|[^a-z])ig([^a-z]|$)/],
  ['Threads', /threads/],
  ['YouTube', /youtu\.?be/],
  ['TikTok', /tiktok|抖音/],
  ['LINE', /(^|[^a-z])line(購物|\s*today|@|[^a-z]|$)|line\.me/],
  ['東森購物', /東森購物|et\s*mall/],
  ['酷澎', /酷澎|coupang/],
  ['屈臣氏', /屈臣氏|watsons/],
  ['康是美', /康是美|cosmed(?!i)/],
  ['寶雅', /寶雅|poya/],
  ['Pinkoi', /pinkoi/],
  ['iOPEN Mall／賣貨便', /iopen\s*mall|賣貨便|myship/],
  ['旋轉拍賣', /旋轉拍賣|carousell/],
]
export const PLATFORM = { tv: '電視／購物台', print: '報章雜誌', radio: '廣播', board: '看板／立牌／傳單', site: '品牌官網・其他網站', unknown: '網路（未載明平台）', other: '其他' }

const norm = (s) => String(s || '').normalize('NFKC').toLowerCase()
export function matchPlatforms(text) {
  const t = norm(text)
  return RULES.filter(([, re]) => re.test(t)).map(([name]) => name)
}

// 食藥署：「類別・媒體名稱」，例：網路・蝦皮拍賣
export function platformsOfMedia(adSource) {
  const [kind, ...rest] = String(adSource || '').split('・')
  const name = rest.join('・').trim()
  if (/電視/.test(kind)) return [PLATFORM.tv]
  if (/平面/.test(kind)) return [PLATFORM.print]
  if (/廣播/.test(kind)) return [PLATFORM.radio]
  if (!/網路/.test(kind)) return [PLATFORM.other]
  if (!name || /^(網路|無|\*|-)$/.test(name)) return [PLATFORM.unknown]
  const hit = matchPlatforms(name)
  return hit.length ? hit : [PLATFORM.site]
}

// 是否為遮蔽姓名的個人（張O嘉、李OO、王○明）；個人的賣場／帳號網址不公開
export const isPerson = (name) => /^[^\s（(]{0,2}[OＯ○〇*]{1,2}[^\s（(]{0,2}(（.*）)?$/.test(String(name || '').trim())

const URL_RE = /https?:\/\/.*?(?=[，,；;]\s*(?:網頁)?(?:下載|帳號|案件|系統|刊登|擷取)|）|\)\s*(?:刊登|化粧品|$|，|、|。|宣|之|販|內)|」|「|https?:|；|。|$)/g
export function extractUrls(text) {
  const out = []
  for (const m of String(text || '').matchAll(URL_RE)) {
    const u = m[0].replace(/\s+/g, '').replace(/[，,、；;）]+$/, '')
    if (u.length > 12 && !out.includes(u)) out.push(u)
  }
  return out
}
export const hideUrls = (text) => (text ? text.replace(URL_RE, '（網址略）').replace(/帳號[:：]\s*[\w.\-']+/g, '帳號略') : text)
