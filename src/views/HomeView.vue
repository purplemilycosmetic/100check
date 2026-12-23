<template>
  <section class="hero-section">
    <UpdateTicker />

    <!-- 區塊1 -->
    <div class="hero-section-content">
      <h1>審盾橘 | 免費 AI 快速審核廣告 - PIF代辦諮詢 - 化妝品檢測 </h1>
      <p>減少人工檢核，建立標準化審查程序，降低建項風險！</p>
      <p class="subtext">※ 詳情請參考 <a href="#">審盾橘</a>，免費體驗檢核廣告</p>
      <div class="buttons">
        <router-link to="/services" class="primary-btn">查看方案</router-link>
        <router-link to="/ai-audit" class="primary-btn">馬上檢核廣告</router-link>
      </div>
    </div>

    <!-- 示範影片：AI 廣告檢核操作流程 -->
    <div class="demo-video">
      <h2 class="section-title">｜18 秒看懂 AI 廣告檢核</h2>
      <video
        src="/demo/ai-audit-demo.mp4"
        poster="/demo/ai-audit-demo.jpg"
        autoplay muted loop playsinline controls preload="metadata"
        aria-label="AI 廣告檢核示範：貼上文案、標示違規字眼、對照裁罰案例"
      ></video>
      <router-link to="/ai-audit" class="primary-btn demo-cta">免費試用 AI 廣告檢核</router-link>
    </div>

    <!-- 幻燈片場景 -->
    <div class="carousel">
      <div class="carousel-slides">
        <!-- 最新更新（內容在 src/data/siteUpdates.js） -->
        <div class="carousel-slide" :class="{ active: currentSlide === 0 }">
          <router-link :to="latestUpdate.to" class="update-slide" :tabindex="currentSlide === 0 ? null : -1">
            <span class="update-date">{{ latestUpdate.date }} 更新</span>
            <strong class="update-title">{{ latestUpdate.title }}</strong>
            <span class="update-source">{{ latestUpdate.source }}</span>
            <span class="update-stats">
              <span v-for="s in latestUpdate.stats" :key="s.label" class="update-stat">
                <span class="update-num">{{ s.value }}<small>{{ s.unit }}</small></span>
                <span class="update-label">{{ s.label }}</span>
              </span>
            </span>
            <span class="update-words">
              <span v-for="w in latestUpdate.keywords" :key="w">{{ w }}</span>
            </span>
          </router-link>
        </div>
        <div class="carousel-slide" :class="{ active: currentSlide === 1 }">
          <img src="@/assets/幻燈片1.png" alt="Slide 1" class="carousel-image" />
        </div>
        <div class="carousel-slide" :class="{ active: currentSlide === 2 }">
          <img src="@/assets/幻燈片2.png" alt="Slide 2" class="carousel-image" />
        </div>
        <div class="carousel-slide" :class="{ active: currentSlide === 3 }">
          <img src="@/assets/PIF違規.jpg" alt="Slide 3" class="carousel-image" />
        </div>
      </div>
    </div>

    <!-- 各平台裁罰統計 -->
    <PlatformStats />

    <!-- 新增區塊 1 -->
    <div class="info-sections2">
      <h2 class="section-title">｜一鍵快速AI審查，長篇劇本輕鬆審查，免除人工看字失誤</h2>
      <div class="info-card2">
        <img src="@/assets/實際案例1.jpg" alt="AI 廣告檢核結果：標示違規字眼並列出被罰案例" class="card-icon2" />
      </div>
      <div class="info-card2">
        <img src="@/assets/實際案例2.jpg" alt="AI 廣告檢核結果：文案通過" class="card-icon2" />
      </div>
    </div>

    <!-- 常見違規關鍵字 -->
    <CommonViolations />

    <!-- 新增區塊 3 -->
    <div class="info-sections4">
      <div class="info-card4">
        <img src="@/assets/PIF違規.jpg" alt="PIF 違規處罰與風險" class="card-icon4" />
      </div>
    </div>

    <!-- 區塊2 -->
    <div class="info-sections1">
      <div class="info-card">
        <img src="@/assets/廣告審核放大鏡圖.jpg" alt="" class="card-icon" />
        <h3>降低政府查核廣告風險</h3>
        <h3>減少非必要的支出風險</h3>
        <ul>
          <li>◆ 有效控管風險及錯誤</li>
          <li>◆ 提升法廣告合規性</li>
          <li>◆ 有效運用廣告經費</li>
        </ul>
      </div>
      <div class="info-card">
        <img src="@/assets/一鍵快速審查.png" alt="" class="card-icon" />
        <h3>一鍵快速AI審查</h3>
        <h3>掌握你的每分每秒</h3>
        <ul>
          <li>◆ 匯入文案免費快速審查</li>
          <li>◆ 風險字眼 AI 快速辨識</li>
          <li>◆ 標示風險字眼簡單明瞭</li>
          <li>◆ 政府裁罰案例辨識有憑有據</li>
        </ul>
      </div>
      <div class="info-card">
        <img src="@/assets/簽署圖.jpg" alt="" class="card-icon" />
        <h3>提供化妝品安全資料簽署</h3>
        <ul>
          <li>◆ 具化妝品安全資料簽署人員證照</li>
          <li>◆ 專業簽署人員直接簽署</li>
          <li>◆ 有效管理及建立PIF檔案</li>
        </ul>
      </div>
    </div>
  </section>

  <div v-if="visitCountsLoaded" class="visit-counter">
    🌐 今日造訪 {{ todayCount }}・累計 {{ totalCount }} 人次
  </div>
</template>

<script>
import { useHead } from '@unhead/vue'
import UpdateTicker from '@/components/UpdateTicker.vue'
import PlatformStats from '@/components/PlatformStats.vue'
import CommonViolations from '@/components/CommonViolations.vue'
import { latestUpdate } from '@/data/siteUpdates'
import { supabase } from '@/supabaseClient'

export default {
  components: { UpdateTicker, PlatformStats, CommonViolations },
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
      currentSlide: 0,
      slidesCount: 4,
      latestUpdate,
      autoPlayInterval: null,
      todayCount: 0,
      totalCount: 0,
      visitCountsLoaded: false
    }
  },
  mounted() {
    this.startAutoPlay()
    this.recordVisitAndLoadCounts()
  },
  beforeDestroy() {
    this.stopAutoPlay()
  },
  methods: {
    prevSlide() {
      this.currentSlide = (this.currentSlide - 1 + this.slidesCount) % this.slidesCount
    },
    nextSlide() {
      this.currentSlide = (this.currentSlide + 1) % this.slidesCount
    },
    startAutoPlay() {
      this.autoPlayInterval = setInterval(() => {
        this.nextSlide()
      }, 3000)
    },
    stopAutoPlay() {
      clearInterval(this.autoPlayInterval)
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
.demo-video { max-width: 980px; margin: 2rem auto 2.5rem; padding: 0 1rem; text-align: center; }
.demo-video video { width: 100%; aspect-ratio: 16 / 9; border-radius: 14px; box-shadow: 0 10px 30px rgba(224, 78, 45, 0.18); background: #fff3ee; display: block; }
.demo-video .demo-cta { display: inline-block; margin-top: 1.1rem; }

/* 幻燈片場景樣式 */
.carousel {
  position: relative;
  width: 100%;
  max-width: 75rem;
  aspect-ratio: 16 / 9;
  margin: 0 auto;
  overflow: hidden;
}

.carousel-slides {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
}

.carousel-slide {
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 1s ease-in-out;
  flex-shrink: 0;
}

.carousel-slide.active {
  opacity: 1;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
}

/* 輪播：最新更新 */
.carousel-slide { pointer-events: none; }
.carousel-slide.active { pointer-events: auto; }
.update-slide { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: clamp(0.3rem, 1.4vw, 1.1rem); padding: 1rem; box-sizing: border-box; background: #ff7a1f; color: #1f1410; text-decoration: none; }
.update-date { padding: 0.2em 0.9em; border-radius: 999px; background: #1f1410; color: #fff; font-size: clamp(0.7rem, 1.7vw, 1.25rem); font-weight: bold; }
.update-title { font-size: clamp(1.4rem, 5.4vw, 4.25rem); line-height: 1.15; }
.update-source { font-size: clamp(0.75rem, 1.9vw, 1.5rem); }
.update-stats { display: flex; justify-content: center; gap: clamp(0.4rem, 1.6vw, 1.25rem); }
.update-stat { display: flex; flex-direction: column; min-width: clamp(5.4rem, 18vw, 14rem); padding: clamp(0.3rem, 1.3vw, 1rem) 0.4rem; box-sizing: border-box; border-radius: 0.6rem; background: #fff; }
.update-num { color: #c43d1e; font-size: clamp(1.25rem, 4.6vw, 3.5rem); font-weight: bold; line-height: 1.1; }
.update-num small { margin-left: 0.15em; font-size: 0.45em; }
.update-label { font-size: clamp(0.65rem, 1.5vw, 1.125rem); }
.update-words { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; }
.update-words span { padding: 0.2em 0.8em; border: 1.5px solid #1f1410; border-radius: 999px; font-size: clamp(0.7rem, 1.5vw, 1.125rem); }
@media (max-width: 600px) { .update-words { display: none; } }

.carousel-prev,
.carousel-next {
  display: none;
}

/* 區塊1 樣式 */
.hero-section {
  text-align: center;
  padding: 1.25rem;
}

.hero-section-content {
  padding: 1.25rem;
}

.hero-section-content h1 {
  color: #ff5733;
  font-size: 2.25rem;
  margin-bottom: 1rem;
}

.hero-section-content p {
  font-size: 1.125rem;
  color: #333;
}

.subtext {
  font-size: 0.875rem;
  color: #666;
}

.subtext a {
  color: #ff5733;
  text-decoration: none;
}

.buttons {
  margin-top: 1.25rem;
}

.primary-btn {
  padding: 0.625rem 1.25rem;
  margin: 0 0.625rem;
  border: none;
  border-radius: 0.3125rem;
  cursor: pointer;
  background: #ff5733;
  color: white;
  text-decoration: none;
}

.primary-btn:hover {
  background: #e04e2d;
}

/* 新增區塊 1 樣式 */
.info-sections2 {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 0;
  padding: 1.25rem;
  background: #ffffff;
  border-radius: 0.625rem;
}

.section-title {
  width: 100%;
  text-align: center;
  color: #ff5733;
  font-size: 1.75rem;
  margin-bottom: 1.25rem;
  font-weight: bold;
  letter-spacing: 0.125rem;
}

.info-card2 {
  width: auto;
  text-align: center;
  padding: 1.25rem;
  box-sizing: border-box;
  margin: 0 0.625rem;
}

.card-icon2 {
  width: 75rem;
  height: 27rem;
  margin-bottom: 0.625rem;
  object-fit: cover;
  border-radius: 0.625rem;
}

/* 新增區塊 2 樣式 */
.info-sections3 {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 1.25rem;
  padding: 1.25rem;
  background: #ffffff;
  border-radius: 0.625rem;
}

.info-card4 {
  width: auto;
  text-align: center;
  padding: 1.25rem;
  box-sizing: border-box;
  margin: 0 0.625rem;
}

.card-icon4 {
  width: 75rem;
  height: 27rem;
  margin-bottom: 0.625rem;
  object-fit: cover;
  border-radius: 0.625rem;
}

/* 新增區塊 3 樣式 */
.info-sections4 {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 1.25rem;
  padding: 1.25rem;
  background: #ffffff;
  border-radius: 0.625rem;
}

/* 區塊2 樣式 — 三張卡對齊 */
.info-sections1 {
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  align-items: flex-start;
  margin-top: 0;
  padding: 1.25rem;
  background: #ffffff;
  border-radius: 0.625rem;
}

.info-card {
  width: 30%;
  text-align: center;
  padding: 1.25rem;
  box-sizing: border-box;
  margin-bottom: 1.25rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 400px;
}

.card-icon {
  width: 15.625rem;
  height: 15.625rem;
  margin-bottom: 0.625rem;
}

.info-card h3 {
  color: #ff5733;
  font-size: 1.5rem;
  margin-bottom: 0.625rem;
  letter-spacing: 0.125rem;
  line-height: 1;
}

.info-card ul {
  list-style: none;
  padding: 0;
  text-align: left;
  margin-left: 0;
  width: 100%;
  max-width: 280px;
}

.info-card ul li {
  font-size: 1.125rem;
  color: #666;
  margin-bottom: 0.3125rem;
}

/* 設備斷點 - 手機 (max-width: 600px) */
@media (max-width: 600px) {
  .hero-section { padding: 0.25rem; }
  .hero-section-content { padding: 0.75rem 0 0; }
  .hero-section-content h1 { font-size: 1.5rem; margin: 0.5rem 0 0.75rem; }
  .hero-section-content p { font-size: 0.9375rem; margin: 0.5rem 0; }
  .hero-section-content .subtext { font-size: 0.8125rem; }
  .buttons { margin-top: 1rem; }
  .primary-btn { padding: 0.6rem 1rem; font-size: 0.9375rem; margin: 0 0.3125rem; }

  .demo-video { margin: 1.75rem auto; padding: 0; }
  .carousel { max-width: 100%; border-radius: 0.5rem; }

  .section-title { font-size: 1.15rem; line-height: 1.5; letter-spacing: 0; margin: 0 0 0.75rem; }

  /* 圖片用滿版寬度、完整顯示，區塊之間只留一段間距 */
  .info-sections1, .info-sections2, .info-sections4 { display: block; padding: 0; margin: 1.75rem 0; }
  .info-card2, .info-card4 { width: 100%; margin: 0 0 0.75rem; padding: 0; }
  .info-card2 img, .info-card4 img { display: block; width: 100%; height: auto; margin: 0; border: 1px solid #eee; box-sizing: border-box; }

  /* 服務特色：左圖右文 */
  .info-card { display: grid; grid-template-columns: 5.5rem 1fr; column-gap: 1rem; align-content: start; width: 100%; min-height: 0; margin: 0; padding: 1rem 0; border-top: 1px solid #f3e0d8; text-align: left; }
  .info-card > * { grid-column: 2; }
  .info-card .card-icon { grid-column: 1; grid-row: 1 / span 4; width: 5.5rem; height: 5.5rem; margin: 0; border-radius: 0.5rem; object-fit: cover; }
  .info-card h3 { font-size: 1.05rem; line-height: 1.45; letter-spacing: 0; margin: 0; }
  .info-card ul { max-width: none; margin: 0.4rem 0 0; }
  .info-card ul li { font-size: 0.9375rem; line-height: 1.5; margin: 0 0 0.2rem; padding-left: 1.2em; text-indent: -1.2em; }
}

/* 設備斷點 - 平板 (601px - 1024px) */
@media (min-width: 601px) and (max-width: 1024px) {
  .carousel {
    max-width: 60rem;
  }

  .hero-section-content h1 {
    font-size: 2rem;
  }

  .hero-section-content p {
    font-size: 1rem;
  }

  .info-card {
    width: 45%;
    min-height: auto;
  }

  .card-icon {
    width: 12.5rem;
    height: 12.5rem;
  }

  .info-card h3 {
    font-size: 1.375rem;
  }

  .section-title {
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }

  .info-card2, .info-card4 {
    margin: 0 0.625rem;
  }

  .card-icon2 {
    width: 100%;
    height: auto;
  }

  .card-icon4 {
    width: 100%;
    height: auto;
  }
}

/* 設備斷點 - 桌面 (min-width: 1025px) */
@media (min-width: 1025px) {
  .carousel {
    max-width: 75rem;
  }

  .info-card {
    width: 30%;
  }

  .section-title {
    font-size: 1.75rem;
    margin-bottom: 1.25rem;
  }

  .card-icon2 {
    width: 37rem;
    height: 37rem;
  }

  .card-icon4 {
    width: 70rem;
    max-width: 100%;
    height: auto;
  }
}.visit-counter {
  position: fixed;
  right: 0.75rem;
  bottom: 0.75rem;
  font-size: 0.7rem;
  color: #bbb;
  background: rgba(255, 255, 255, 0.7);
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  pointer-events: none;
  z-index: 10;
}
@media (max-width: 600px) {
  .visit-counter {
    display: none; /* 手機版畫面小，先隱藏，避免擋到內容 */
  }
}
</style>