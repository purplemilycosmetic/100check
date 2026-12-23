<template>
  <div class="home">
    <HomeHero />

    <!-- 左標題、右說明 -->
    <section class="wrap intro">
      <h1>免費 AI 廣告審核<br />PIF 代辦與化粧品檢測諮詢</h1>
      <div>
        <p>審盾橘協助化粧品品牌減少人工檢核，建立標準化的審查程序。從廣告文案、產品標示到 PIF 建檔，先用免費工具自己檢查，需要時再交給專業人員。</p>
        <p><strong>貼上文案，馬上知道哪些字有被罰的風險。</strong></p>
        <p class="actions"><router-link to="/ai-audit" class="btn solid">馬上檢核廣告</router-link><router-link to="/services" class="btn">查看方案</router-link></p>
      </div>
    </section>

    <!-- 工具：桌機四欄、手機兩欄 -->
    <section class="wrap tiles" aria-label="免費工具與服務">
      <router-link v-for="t in tools" :key="t.to" :to="t.to" class="tile">
        <span class="circle" :style="{ background: t.color }"><svg viewBox="0 0 24 24" aria-hidden="true"><path :d="t.icon" /></svg></span>
        <strong>{{ t.name }} <i aria-hidden="true">›</i></strong>
        <span>{{ t.desc }}</span>
      </router-link>
    </section>

    <UpdateTicker class="wrap-ticker" />

    <!-- 示範影片 -->
    <section class="band">
      <div class="wrap">
        <div class="head"><h2>18 秒看懂 AI 廣告檢核</h2><router-link to="/ai-audit" class="btn">免費試用</router-link></div>
        <div class="demo">
          <video
            src="/demo/ai-audit-demo.mp4" poster="/demo/ai-audit-demo.jpg"
            autoplay muted loop playsinline controls preload="metadata"
            aria-label="AI 廣告檢核示範：貼上文案、標示違規字眼、對照裁罰案例"
          ></video>
          <ol>
            <li v-for="s in steps" :key="s.title"><strong>{{ s.title }}</strong><span>{{ s.text }}</span></li>
          </ol>
        </div>
      </div>
    </section>

    <!-- 常見違規關鍵字 -->
    <section class="wrap block">
      <div class="head"><h2>常見違規關鍵字</h2><router-link to="/ai-audit" class="btn">檢查我的文案</router-link></div>
      <p class="sub">字越大，代表越常被罰。統計臺北市衛生局 {{ period }}公告的 {{ totalCases }} 件裁罰。</p>
      <CommonViolations />
    </section>

    <!-- 各平台裁罰統計 -->
    <section class="band"><div class="wrap"><PlatformStats /></div></section>

    <!-- 服務 -->
    <section class="wrap block">
      <div class="head"><h2>我們可以幫你</h2><router-link to="/services" class="btn">所有服務</router-link></div>
      <div class="services">
        <router-link v-for="s in services" :key="s.to" :to="s.to">
          <img :src="s.img" alt="" loading="lazy" />
          <span><strong>{{ s.title }} <i aria-hidden="true">›</i></strong><span>{{ s.text }}</span></span>
        </router-link>
      </div>
    </section>

    <!-- 法規專欄 -->
    <section v-if="articles.length" class="band">
      <div class="wrap">
        <div class="head"><h2>法規專欄</h2><router-link to="/blog" class="btn">更多文章</router-link></div>
        <div class="articles">
          <router-link v-for="a in articles" :key="a.id" :to="`/blog/${a.slug}`">
            <img v-if="a.cover_image" :src="a.cover_image" alt="" loading="lazy" />
            <span v-else class="noimg" aria-hidden="true"></span>
            <span class="body"><time>{{ formatDate(a.created_at) }}</time><strong>{{ a.title }}</strong><span class="summary">{{ a.summary }}</span><u>閱讀全文 →</u></span>
          </router-link>
        </div>
      </div>
    </section>
  </div>

  <div v-if="visitCountsLoaded" class="visit-counter">
    🌐 今日造訪 {{ todayCount }}・累計 {{ totalCount }} 人次
  </div>
</template>

<script>
import { useHead } from '@unhead/vue'
import UpdateTicker from '@/components/UpdateTicker.vue'
import PlatformStats from '@/components/PlatformStats.vue'
import CommonViolations from '@/components/CommonViolations.vue'
import HomeHero from '@/components/HomeHero.vue'
import { period, totalCases } from '@/data/commonViolations'
import adImg from '@/assets/廣告審核放大鏡圖.jpg'
import aiImg from '@/assets/一鍵快速審查.png'
import signImg from '@/assets/簽署圖.jpg'
import { supabase } from '@/supabaseClient'

// 圖示為自行繪製的線條圖（24x24）
const TOOLS = [
  { name: 'AI 廣告檢核', desc: '貼上文案，標出違規字眼', to: '/ai-audit', color: '#ff5733', icon: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5' },
  { name: '違規廠商查詢', desc: '查公司、產品、廣告網址', to: '/penalty-search', color: '#2f3a4a', icon: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5 21 21' },
  { name: 'PIF 預檢', desc: '列出缺件，掌握準備進度', to: '/pif', color: '#f29a1f', icon: 'M6 3h9l4 4v14H6zM9 12l2 2 4-4M9 18h6' },
  { name: '安全評估簽署', desc: '持證人員評估與簽署', to: '/safety-assessment', color: '#1f7a74', icon: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5' },
  { name: '禁限用成分查詢', desc: '比對食藥署公告成分', to: '/restricted-ingredients', color: '#b3261e', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM5.700 5.700l12.600 12.600' },
  { name: '成分字典', desc: '查成分功效與注意事項', to: '/ingredients-dictionary', color: '#3a6ea5', icon: 'M9 3h6M10 3v6l-5 9c-.6 1.500.3 3 2 3h10c1.700 0 2.600-1.500 2-3l-5-9V3M7.500 15h9' },
  { name: '標籤產生器', desc: '產出中文標示必填項目', to: '/label-generator', color: '#7a5aa8', icon: 'M3 12V4h8l10 10-8 7zM7.500 8.500h.01' },
  { name: '人工廣告審核', desc: '專人審閱與改寫建議', to: '/ad-review', color: '#d9601a', icon: 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4' },
]
const STEPS = [
  { title: '貼上文案', text: '廣告、商品頁或直播腳本都可以，一次最多 2,000 字。' },
  { title: '標出風險字眼', text: '依認定準則分成五個風險等級，用顏色區分。' },
  { title: '對照裁罰案例', text: '列出實際被罰的案例，並提供修改建議。' },
]
const SERVICES = [
  { img: adImg, title: '降低廣告查核風險', text: '有效控管文案錯誤，提升廣告合規性，減少不必要的罰鍰支出。', to: '/ad-review' },
  { img: aiImg, title: '一鍵快速 AI 審查', text: '匯入文案就能免費檢核，風險字眼一眼看懂，依據是政府裁罰案例。', to: '/ai-audit' },
  { img: signImg, title: '化粧品安全資料簽署', text: '由具證照的安全資料簽署人員簽署，並協助建立 PIF 檔案。', to: '/safety-assessment' },
]

export default {
  components: { HomeHero, UpdateTicker, PlatformStats, CommonViolations },
  name: 'HomeView',
  setup() {
    useHead({
      title: '審盾橘｜免費 AI 廣告文案審查、化妝品廣告審核',
      meta: [
        {
          name: 'description',
          content: '審盾橘提供免費 AI 化妝品（化粧品）廣告文案審查，一鍵快速標示風險字眼、比對政府裁罰案例，並提供 PIF 審查建檔服務，幫助品牌降低違規風險。'
        },
        { property: 'og:title', content: '審盾橘｜免費 AI 廣告文案審查、化妝品廣告審核' },
        { property: 'og:description', content: '免費 AI 化妝品廣告文案審查，自動標示風險字眼，依據政府裁罰案例辨識違規內容，另提供 PIF 審查建檔服務。' },
        { property: 'og:url', content: 'https://www.aicheck.com.tw/' },
      ],
      link: [
        { rel: 'canonical', href: 'https://www.aicheck.com.tw/' }
      ]
    })
  },
  data() {
    return {
      tools: TOOLS,
      steps: STEPS,
      services: SERVICES,
      period,
      totalCases,
      articles: [],
      todayCount: 0,
      totalCount: 0,
      visitCountsLoaded: false
    }
  },
  mounted() {
    this.loadArticles()
    this.recordVisitAndLoadCounts()
  },
  methods: {
    async loadArticles() {
      const { data, error } = await supabase.from('articles').select('id, title, slug, summary, cover_image, created_at')
        .eq('published', true).order('created_at', { ascending: false }).limit(4)
      if (error) console.error('文章載入失敗:', error)
      this.articles = data || []
    },
    formatDate(iso) {
      return new Date(iso).toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' })
    },
    // 每個瀏覽器每天只記錄一次造訪（用 localStorage 判斷是否已記過），
    // 避免同一個人重整頁面就一直洗流量數字
    async recordVisitAndLoadCounts() {
      try {
        const todayStr = new Date().toISOString().slice(0, 10)
        const recordedKey = 'site_visit_recorded_date'
        if (localStorage.getItem(recordedKey) !== todayStr) {
          await supabase.from('site_visits').insert({})
          localStorage.setItem(recordedKey, todayStr)
        }

        const startOfToday = new Date()
        startOfToday.setHours(0, 0, 0, 0)

        const [{ count: today }, { count: total }] = await Promise.all([
          supabase
            .from('site_visits')
            .select('*', { count: 'exact', head: true })
            .gte('visited_at', startOfToday.toISOString()),
          supabase.from('site_visits').select('*', { count: 'exact', head: true }),
        ])

        this.todayCount = today || 0
        this.totalCount = total || 0
        this.visitCountsLoaded = true
      } catch (e) {
        // 流量計數失敗不影響網站其他功能，安靜失敗就好
        console.error('訪客計數載入失敗:', e)
      }
    }
  }
}
</script>

<style scoped>
/* 首頁滿版：抵銷 .content 的內距，灰白色帶才能延伸到兩側 */
.home { margin: calc(-1 * var(--content-pad, 0px)); color: #1c1c1c; overflow-x: clip; }
.wrap { width: min(76rem, 100% - 3rem); margin-inline: auto; }
.block { padding-block: 4rem; }
.band { padding-block: 4rem; background: #f7f7f7; }
h1, h2 { margin: 0; line-height: 1.3; font-weight: 800; letter-spacing: 0; }
h1 { font-size: 2.25rem; }
h2 { font-size: 2rem; }
i { font-style: normal; font-weight: 400; }
.head { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.75rem; }
.sub { margin: -1.1rem 0 1.75rem; color: #555; line-height: 1.7; }
.btn { flex-shrink: 0; display: inline-block; padding: 0.6rem 1.35rem; border: 1px solid #1c1c1c; border-radius: 999px; color: #1c1c1c; font-size: 0.9375rem; font-weight: 700; text-decoration: none; }
.btn:hover { background: #1c1c1c; color: #fff; }
.btn.solid { border-color: #d9411e; background: #d9411e; color: #fff; }
.btn.solid:hover { border-color: #b83415; background: #b83415; }

.intro { display: grid; grid-template-columns: 5fr 7fr; gap: 3rem; padding-block: 3rem 2.5rem; }
.intro p { margin: 0 0 0.6rem; font-size: 1.0625rem; line-height: 1.8; }
.intro .actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin: 1.1rem 0 0; }

.tiles { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
.tile { display: flex; flex-direction: column; align-items: center; gap: 0.35rem; padding: 2rem 1rem 1.5rem; border-radius: 1rem; background: #f7f7f7; color: inherit; text-align: center; text-decoration: none; transition: background 0.2s; }
.tile:hover { background: #ffece5; }
.tile strong { font-size: 1.15rem; }
.tile > span:last-child { color: #555; font-size: 0.875rem; line-height: 1.5; }
.circle { display: grid; place-items: center; width: 7rem; height: 7rem; margin-bottom: 0.8rem; border-radius: 50%; }
.circle svg { width: 50%; fill: none; stroke: #fff; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }

.wrap-ticker { width: min(76rem, 100% - 3rem); max-width: none; margin: 2rem auto 3rem; }

.demo { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
.demo video { display: block; width: 100%; aspect-ratio: 16 / 9; border-radius: 1rem; background: #fff3ee; }
.demo ol { display: grid; gap: 1rem; margin: 0; padding: 0; list-style: none; counter-reset: s; }
.demo li { display: flex; flex-direction: column; justify-content: center; gap: 0.3rem; padding: 1.1rem 1.35rem; border-radius: 1rem; background: #fff; counter-increment: s; }
.demo li strong { font-size: 1.1rem; }
.demo li strong::before { content: counter(s) '. '; color: #d9411e; }
.demo li span { color: #555; font-size: 0.9375rem; line-height: 1.6; }

.services { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.services a { color: inherit; text-decoration: none; }
.services img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 1rem; }
.services a > span { display: block; padding: 1rem 0.5rem 0; }
.services strong { font-size: 1.2rem; }
.services span span { display: block; margin-top: 0.4rem; color: #555; font-size: 0.9375rem; line-height: 1.7; }
.services a:hover strong, .tile:hover strong { color: #c43d1e; }

.articles { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; }
.articles a { display: flex; flex-direction: column; overflow: hidden; border-radius: 0.6rem; background: #fff; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.09); color: inherit; text-decoration: none; }
.articles img, .noimg { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; background: linear-gradient(135deg, #ff5733, #ff8c42); }
.body { display: flex; flex: 1; flex-direction: column; gap: 0.6rem; padding: 1rem 1.1rem 1.25rem; }
.body time { color: #666; font-size: 0.8125rem; }
.body strong { font-size: 1.0625rem; line-height: 1.5; }
.summary { display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 3; color: #555; font-size: 0.875rem; line-height: 1.65; }
.body u { margin-top: auto; font-size: 0.875rem; font-weight: 700; text-underline-offset: 0.3em; }

.visit-counter { position: fixed; right: 0.75rem; bottom: 0.75rem; z-index: 10; padding: 0.2rem 0.6rem; border-radius: 999px; background: rgba(255, 255, 255, 0.85); color: #767676; font-size: 0.7rem; pointer-events: none; }

@media (max-width: 1024px) {
  .visit-counter { display: none; } /* 平板、手機畫面小，避免擋到內容 */
  .articles { grid-template-columns: repeat(2, 1fr); }
  .intro { gap: 1.5rem; }
  h1 { font-size: 1.75rem; }
}
@media (max-width: 800px) {
  .demo, .intro { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .wrap, .wrap-ticker { width: calc(100% - 2rem); }
  .block, .band { padding-block: 2.25rem; }
  h1 { font-size: 1.5rem; }
  h2 { font-size: 1.3rem; }
  .head { margin-bottom: 1rem; }
  .sub { margin: -0.4rem 0 1rem; font-size: 0.875rem; }
  .btn { padding: 0.45rem 1rem; font-size: 0.875rem; }
  .intro { gap: 0.75rem; padding-block: 1rem 1.5rem; }
  .intro p { font-size: 0.9375rem; line-height: 1.7; }
  .tiles { grid-template-columns: 1fr 1fr; gap: 0.625rem; }
  .tile { padding: 1.1rem 0.5rem 0.9rem; border-radius: 0.75rem; }
  .tile strong { font-size: 1rem; }
  .tile > span:last-child { font-size: 0.78rem; }
  .circle { width: 4.25rem; height: 4.25rem; margin-bottom: 0.4rem; }
  .wrap-ticker { margin: 1.25rem auto 1.75rem; }
  .demo { gap: 0.75rem; }
  .demo ol { gap: 0.5rem; }
  .demo li { padding: 0.75rem 1rem; border-radius: 0.75rem; }
  .demo li span { font-size: 0.875rem; }
  .services { grid-template-columns: 1fr; gap: 1rem; }
  .services a { display: grid; grid-template-columns: 6.5rem 1fr; gap: 1rem; align-items: center; }
  .services img { aspect-ratio: 1; border-radius: 0.75rem; }
  .services a > span { padding: 0; }
  .services strong { font-size: 1.05rem; }
  .services span span { font-size: 0.875rem; line-height: 1.6; }
  /* 文章：左右滑動 */
  .articles { display: flex; gap: 0.75rem; margin-inline: -1rem; padding: 0 1rem 0.5rem; overflow-x: auto; scroll-snap-type: x proximity; scroll-padding-left: 1rem; }
  .articles a { flex: 0 0 75%; scroll-snap-align: start; }
}
</style>
