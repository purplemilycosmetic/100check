<!--
  違規廠商查詢（/penalty-search）
  資料：Supabase penalty_records（scripts/sync-penalties.mjs 每週同步）
   - 食藥署開放資料「化粧品違規廣告」（全國各縣市衛生局，2012 年起）
   - 臺北市衛生局每月處罰案件統計表（含罰鍰、違規詞句、廣告網址）
-->
<template>
  <!-- 罰款紀錄維持中文，英文版也不翻 -->
  <main class="penalty-page" data-zh>
    <section class="hero">
      <p class="eyebrow">免費工具</p>
      <h1>違規廠商查詢</h1>
      <p v-if="en" class="subtitle" lang="en">Penalty records are in Chinese only.</p>
      <p class="subtitle">
        輸入公司或產品名稱，查詢是否曾因化粧品廣告違規被衛生局裁處。
        收錄全國衛生局公告紀錄 <b>{{ stats.total ? stats.total.toLocaleString() : '—' }}</b> 筆、
        資料更新至 <b>{{ stats.latest || '—' }}</b>。
      </p>
    </section>

    <section class="search-box">
      <div class="mode-tabs">
        <button :class="{ on: mode === 'company' }" @click="setMode('company')">查公司</button>
        <button :class="{ on: mode === 'product' }" @click="setMode('product')">查產品</button>
        <button :class="{ on: mode === 'url' }" @click="setMode('url')">查網址・平台</button>
      </div>
      <form class="search-row" @submit.prevent="search">
        <input
          v-model.trim="query"
          type="search"
          :placeholder="PLACEHOLDER[mode]"
          aria-label="查詢關鍵字"
        />
        <button class="btn" :disabled="loading || query.length < 2">{{ loading ? '查詢中…' : '查詢' }}</button>
      </form>
      <div v-if="mode === 'url'" class="chips">
        <button v-for="p in PLATFORMS" :key="p" type="button" :class="{ on: platform === p }" @click="browse(p)">{{ p }}</button>
      </div>
      <p v-if="mode === 'url'" class="hint">貼上廣告網址或網域（例如 momoshop.com.tw），查詢是否有公告被罰；或直接點平台，看該平台被罰的廣告。只有部分公告載明網址。</p>
      <p v-else class="hint">至少輸入 2 個字；公司名稱可只打關鍵字（例如不含「股份有限公司」）。</p>
    </section>

    <p v-if="error" class="error">⚠ 查詢失敗：{{ error }}</p>

    <!-- ═══ 查詢結果 ═══ -->
    <section v-if="searched && !error" class="results">
      <template v-if="flat.length">
        <p class="summary">「{{ lastQuery }}」最近的 <b>{{ flat.length }}</b> 筆裁罰，其中 <b>{{ flat.filter((c) => c.ad_urls).length }}</b> 筆附廣告網址（排在前面）</p>
        <PenaltyCase v-for="c in flat" :key="c.id" :c="c" show-company />
      </template>
      <div v-else-if="!groups.length" class="empty">
        <b>查無「{{ lastQuery }}」的裁罰紀錄</b>
        <p>代表在本站收錄的公開資料中沒有找到，不等於從未被處分；也可以換個關鍵字（例如品牌名、公司簡稱）再試一次。</p>
      </div>
      <template v-else>
        <p class="summary">
          找到 <b>{{ groups.length }}</b> 家{{ mode === 'product' ? '相關廠商' : '公司' }}、共
          <b>{{ totalCases }}</b> 筆紀錄<span v-if="truncated">（僅顯示最近 {{ LIMIT }} 筆，請輸入更完整的名稱）</span>
        </p>
        <article v-for="g in groups" :key="g.company" class="co-card">
          <header @click="g.open = !g.open">
            <div class="co-main">
              <h2>{{ g.company }}</h2>
              <p class="co-meta">
                <span class="badge" :class="g.recent ? 'hot' : ''">{{ g.cases.length }} 筆</span>
                最近一次 {{ g.latest || '日期未載明' }}
                <template v-if="g.fine">・已知罰鍰合計 {{ g.fine.toLocaleString() }} 元</template>
                <template v-if="g.authorities.length">・{{ g.authorities.slice(0, 3).join('、') }}{{ g.authorities.length > 3 ? ' 等' : '' }}</template>
              </p>
            </div>
            <span class="toggle">{{ g.open ? '收合 ▲' : '明細 ▼' }}</span>
          </header>
          <div v-if="g.open" class="cases">
            <div class="refs">
              <span class="refs-label">參考資訊</span>
              <a :href="OFFICIAL_URL" target="_blank" rel="noopener">食藥署違規廣告查詢 ↗</a>
              <a :href="FINDBIZ_URL" target="_blank" rel="noopener">商工登記查詢（確認統編）↗</a>
              <a :href="newsUrl(g.company)" target="_blank" rel="noopener">相關新聞 ↗</a>
            </div>
            <PenaltyCase v-for="c in g.cases" :key="c.id" :c="c" />
          </div>
        </article>
      </template>
    </section>

    <!-- ═══ 近期裁罰 ═══ -->
    <section v-if="!searched" class="recent">
      <h2>近期裁罰紀錄</h2>
      <div v-if="recentLoading" class="hint">載入中…</div>
      <div v-for="c in recent" :key="c.id" class="recent-row" @click="quick(c.company)">
        <span class="date">{{ c.decision_date }}</span>
        <span class="r-co">{{ c.company }}</span>
        <span class="r-prod">{{ c.product }}</span>
        <span class="r-auth">{{ c.authority }}</span>
      </div>
    </section>

    <section class="notes">
      <h2>使用說明</h2>
      <ul>
        <li>資料來源：衛福部食藥署開放資料「化粧品違規廣告」（全國各縣市衛生局公告，2012 年起），以及臺北市衛生局每月處罰案件統計表（113 年 4 月起，含罰鍰、違規詞句與廣告網址）。每週自動更新。官方查詢請至 <a :href="OFFICIAL_URL" target="_blank" rel="noopener">食藥署違規廣告查詢</a>、<a :href="PUFF_URL" target="_blank" rel="noopener">食藥膨風廣告專區</a>。</li>
        <li>名稱相同或相近不代表是同一家公司，請以統一編號或主管機關公告為準；處分後若經訴願、撤銷，公開資料可能未即時更新。</li>
        <li>非公司行號之個人姓名已遮蔽，也不提供其賣場或帳號網址。</li>
        <li>想知道自家廣告會不會踩到同樣的雷？用 <router-link to="/ai-audit">AI 廣告檢核</router-link> 比對裁罰案例中的違規詞句。</li>
      </ul>
    </section>
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHead } from '@unhead/vue'
import { supabase } from '@/supabaseClient'
import { useLang } from '@/i18n'
import PenaltyCase from '@/components/PenaltyCase.vue'

const { en } = useLang()
const LIMIT = 600
const OFFICIAL_URL = 'https://pmds.fda.gov.tw/illegalad'
const PUFF_URL = 'https://www.fda.gov.tw/TC/news.aspx?cid=5085'
const FINDBIZ_URL = 'https://findbiz.nat.gov.tw/fts/query/QueryBar/queryInit.do'
const newsUrl = (co) => `https://www.google.com/search?tbm=nws&q=${encodeURIComponent(`"${co}" 廣告 違規 OR 裁罰`)}`
const route = useRoute()
const router = useRouter()
const PLACEHOLDER = { company: '輸入公司名稱', product: '輸入產品名稱', url: '貼上廣告網址或網域' }
const PLATFORMS = ['蝦皮購物', 'momo購物網', 'Facebook', 'Instagram', '品牌官網・其他網站', '電視／購物台', 'Yahoo奇摩', 'PChome', '露天市集', '樂天市場', 'LINE', 'YouTube', '屈臣氏', '酷澎', 'Pinkoi']
const COLS = 'id, source, company, product, violation, law_ref, authority, penalty, fine, decision_date, ad_source, platforms, ad_urls'
const platform = ref(String(route.query.platform || ''))
const mode = ref(platform.value || route.query.by === 'url' ? 'url' : route.query.by === 'product' ? 'product' : 'company')
const flat = ref([])
const query = ref(String(route.query.q || ''))
const lastQuery = ref('')
const loading = ref(false)
const searched = ref(false)
const error = ref('')
const rows = ref([])
const truncated = ref(false)
const groups = ref([])
const stats = ref({ total: 0, latest: '' })
const recent = ref([])
const recentLoading = ref(true)

const escLike = (s) => s.replace(/[\\%_]/g, (m) => '\\' + m)
const totalCases = computed(() => groups.value.reduce((n, g) => n + g.cases.length, 0))

function setMode(m) {
  // 網址與公司／產品的關鍵字不通用，切換時清空
  if ((m === 'url') !== (mode.value === 'url')) { query.value = ''; searched.value = false }
  mode.value = m
  platform.value = ''
  if (searched.value && query.value.length >= 2) search()
}
function quick(company) {
  mode.value = 'company'
  query.value = company
  search()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// 網址比對：去掉 https、www、追蹤參數；同時比對編碼前後的寫法
function urlKeys(input) {
  const base = input.replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/[?#].*$/, '').replace(/\/+$/, '')
  const keys = new Set([base])
  try { keys.add(decodeURIComponent(base)) } catch { /* 編碼不完整 */ }
  try { keys.add(encodeURI(decodeURIComponent(base))) } catch { /* 編碼不完整 */ }
  return [...keys].filter((k) => k.length >= 2)
}

async function runFlat(label, build, urlQuery) {
  loading.value = true
  error.value = ''
  try {
    const results = await Promise.all(build)
    const bad = results.find((r) => r.error)
    if (bad) throw bad.error
    flat.value = [...new Map(results.flatMap((r) => r.data).map((c) => [c.id, c])).values()]
    groups.value = []
    lastQuery.value = label
    searched.value = true
    router.replace({ query: urlQuery })
  } catch (e) {
    error.value = e.message || String(e)
  } finally {
    loading.value = false
  }
}
const base = () => supabase.from('penalty_records').select(COLS).order('decision_date', { ascending: false, nullsFirst: false })
const PENALIZED = 'penalty.is.null,penalty.not.in.(輔導結案,未違規結案)'

function browse(p) {
  mode.value = 'url'
  platform.value = p
  query.value = ''
  return runFlat(p, [
    base().contains('platforms', [p]).or(PENALIZED).not('ad_urls', 'is', null).limit(100),
    base().contains('platforms', [p]).or(PENALIZED).is('ad_urls', null).limit(50),
  ], { platform: p })
}

async function search() {
  const q = query.value.trim()
  if (q.length < 2) return
  if (mode.value === 'url') {
    platform.value = ''
    return runFlat(q, urlKeys(q).map((k) => base().ilike('ad_urls', `%${escLike(k)}%`).limit(100)), { q, by: 'url' })
  }
  flat.value = []
  loading.value = true
  error.value = ''
  try {
    const col = mode.value === 'product' ? 'product' : 'company'
    const { data, error: err } = await supabase
      .from('penalty_records')
      .select(COLS)
      .ilike(col, `%${escLike(q)}%`)
      .neq('company', '非廠商')
      .order('decision_date', { ascending: false, nullsFirst: false })
      .limit(LIMIT)
    if (err) throw err
    rows.value = data || []
    truncated.value = rows.value.length >= LIMIT
    const byCo = new Map()
    const yearAgo = new Date(Date.now() - 365 * 86400000).toISOString().slice(0, 10)
    for (const r of rows.value) {
      const g = byCo.get(r.company) || { company: r.company, cases: [], fine: 0, authorities: [], latest: '', open: false }
      g.cases.push(r)
      if (r.fine) g.fine += Number(r.fine)
      if (r.authority && !g.authorities.includes(r.authority)) g.authorities.push(r.authority)
      if (r.decision_date && r.decision_date > g.latest) g.latest = r.decision_date
      byCo.set(r.company, g)
    }
    // 名稱完全相符的排最前，其次依筆數
    groups.value = [...byCo.values()]
      .map((g) => ({ ...g, recent: g.latest >= yearAgo }))
      .sort((a, b) => (b.company === q) - (a.company === q) || b.cases.length - a.cases.length)
    if (groups.value.length === 1) groups.value[0].open = true
    lastQuery.value = q
    searched.value = true
    router.replace({ query: { q, ...(mode.value === 'product' ? { by: 'product' } : {}) } })
  } catch (e) {
    error.value = e.message || String(e)
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  if (platform.value) browse(platform.value)
  else if (query.value.length >= 2) search()
  const [{ count }, latest, rec] = await Promise.all([
    supabase.from('penalty_records').select('id', { count: 'exact', head: true }),
    supabase.from('penalty_records').select('decision_date').not('decision_date', 'is', null).order('decision_date', { ascending: false }).limit(1),
    supabase.from('penalty_records').select('id, company, product, authority, decision_date').neq('company', '非廠商').not('decision_date', 'is', null).order('decision_date', { ascending: false }).limit(15),
  ])
  stats.value = { total: count || 0, latest: latest.data?.[0]?.decision_date || '' }
  recent.value = rec.data || []
  recentLoading.value = false
})

useHead({
  title: '違規廠商查詢｜化粧品廣告裁罰紀錄 - 審盾橘',
  meta: [
    { name: 'description', content: '免費查詢化粧品公司是否曾因廣告違規被衛生局裁處：收錄食藥署公開的全國化粧品違規廣告紀錄（2012 年起），可依公司或產品名稱搜尋處分機關、日期、法條與違規內容。' },
    { property: 'og:title', content: '違規廠商查詢｜化粧品廣告裁罰紀錄 - 審盾橘' },
    { property: 'og:url', content: 'https://www.aicheck.com.tw/penalty-search' },
  ],
  link: [{ rel: 'canonical', href: 'https://www.aicheck.com.tw/penalty-search' }],
})
</script>

<style scoped>
.penalty-page { max-width: 920px; margin: 0 auto; padding: 1.5rem 1rem 3rem; color: #333; }
.hero { text-align: center; padding: 2rem 0 1.25rem; }
.eyebrow { display: inline-block; background: #fff1ec; color: #e04e2d; font-weight: 700; font-size: 0.9rem; padding: 0.3rem 0.8rem; border-radius: 999px; margin: 0 0 0.8rem; }
.hero h1 { font-size: 2rem; margin: 0 0 0.75rem; color: #222; }
.subtitle { color: #555; line-height: 1.8; max-width: 640px; margin: 0 auto; }
.subtitle b { color: #e04e2d; }

.search-box { background: #fff; border: 2px solid #ff5733; border-radius: 14px; padding: 1.25rem; }
.mode-tabs { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.75rem; }
.mode-tabs button { border: 1px solid #ffd2c4; background: #fff; color: #e04e2d; padding: 0.35rem 1rem; border-radius: 999px; cursor: pointer; font-size: 0.95rem; font-family: inherit; }
.mode-tabs button.on { background: #ff5733; color: #fff; border-color: #ff5733; }

.chips { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.8rem; }
.chips button { border: 1px solid #ddd; background: #fff; color: #444; padding: 0.3rem 0.8rem; border-radius: 999px; cursor: pointer; font: inherit; font-size: 0.88rem; }
.chips button.on { border-color: #e04e2d; background: #fff1ec; color: #c43d1e; font-weight: 700; }
.search-row { display: flex; gap: 0.5rem; }
.search-row input { flex: 1; min-width: 0; padding: 0.7rem 0.9rem; border: 1px solid #ddd; border-radius: 8px; font-size: 1rem; font-family: inherit; }
.btn { padding: 0.7rem 1.4rem; background: #ff5733; color: #fff; border: none; border-radius: 8px; font-size: 1rem; cursor: pointer; white-space: nowrap; font-family: inherit; }
.btn:disabled { opacity: 0.55; cursor: not-allowed; }
.hint { font-size: 0.85rem; color: #888; margin: 0.6rem 0 0; }
.error { color: #c62828; }

.results { margin-top: 1.5rem; }
.summary { color: #555; }
.summary b { color: #e04e2d; }
.empty { background: #f5faf5; border: 1px solid #cfe8cf; border-radius: 12px; padding: 1.25rem; }
.empty b { color: #2e7d32; }
.empty p { margin: 0.4rem 0 0; color: #555; line-height: 1.7; font-size: 0.93rem; }

.co-card { border: 1px solid #eee; border-radius: 12px; margin-bottom: 0.75rem; background: #fff; overflow: hidden; }
.co-card header { display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; padding: 0.9rem 1.1rem; cursor: pointer; }
.co-card header:hover { background: #fffaf8; }
.co-main { min-width: 0; }
.co-card h2 { font-size: 1.1rem; margin: 0 0 0.3rem; color: #222; word-break: break-all; }
.co-meta { margin: 0; font-size: 0.88rem; color: #666; line-height: 1.6; }
.badge { display: inline-block; background: #f1f1f1; color: #555; border-radius: 999px; padding: 0 0.6rem; margin-right: 0.35rem; font-weight: 700; }
.badge.hot { background: #ffe5de; color: #c62828; }
.toggle { color: #e04e2d; font-size: 0.88rem; white-space: nowrap; }
.cases { border-top: 1px solid #f2f2f2; padding: 0.5rem 1.1rem 1rem; }
.refs { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem 0.6rem; background: #fff8f5; border-radius: 8px; padding: 0.55rem 0.8rem; margin: 0.5rem 0 0.25rem; font-size: 0.88rem; }
.refs-label { color: #888; font-weight: 700; margin-right: 0.2rem; }
.refs a { color: #e04e2d; text-decoration: none; border: 1px solid #ffd2c4; background: #fff; border-radius: 999px; padding: 0.15rem 0.7rem; }
.refs a:hover { background: #fff1ec; }
.date { font-family: ui-monospace, monospace; font-size: 0.85rem; color: #c43d1e; white-space: nowrap; }

.recent { margin-top: 2rem; }
.recent h2, .notes h2 { font-size: 1.25rem; color: #ff5733; margin: 0 0 0.75rem; }
.recent-row { display: grid; grid-template-columns: 6.2rem 1.3fr 1.5fr 1fr; gap: 0.6rem; padding: 0.55rem 0.4rem; border-bottom: 1px solid #f2f2f2; font-size: 0.9rem; cursor: pointer; align-items: baseline; }
.recent-row:hover { background: #fffaf8; }
.r-co { font-weight: 700; color: #333; }
.r-prod { color: #555; }
.r-auth { color: #888; font-size: 0.85rem; }
.notes { margin-top: 2.5rem; background: #fafafa; border-radius: 12px; padding: 1.25rem 1.5rem; }
.notes ul { margin: 0; padding-left: 1.2rem; line-height: 1.85; color: #555; font-size: 0.93rem; }
.notes a { color: #e04e2d; }

@media (max-width: 640px) {
  .hero h1 { font-size: 1.6rem; }
  .recent-row { grid-template-columns: 1fr; gap: 0.1rem; }
    }
</style>
