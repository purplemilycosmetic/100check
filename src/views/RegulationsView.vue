<!--
  各國化妝品法規（/regulations/:tab，英文版 /en/regulations/:tab）
  tab：地區 id、timeline（上市時程）、compare（法規比較）、checklist（審核流程）
  中文內容在 src/data/regulations.js 與 regions/，英文在 src/data/en/。
-->
<template>
  <main class="reg" :lang="en ? 'en' : 'zh-Hant'">
    <header class="head">
      <h1>{{ t.h1 }}</h1>
      <p>{{ t.lead }}</p>
    </header>

    <nav class="tabs" :aria-label="t.tabs">
      <router-link :to="path('overview')" :class="{ on: region }">{{ t.overview }}</router-link>
      <router-link :to="path('compare')">{{ t.compare }}</router-link>
      <router-link :to="path('timeline')">{{ t.timeline }}</router-link>
      <router-link :to="path('checklist')">{{ t.checklist }}</router-link>
    </nav>

    <RegMarket v-if="region" :lang="lang" :regions="REGIONS" :region="region" :type="type" :path="path" @type="setType" />
    <RegOverview v-else-if="tab === 'overview'" :lang="lang" :regions="REGIONS" :type="type" :path="path" @type="setType" />
    <RegTimeline v-else-if="tab === 'timeline'" :lang="lang" :regions="REGIONS" />
    <RegCompare v-else-if="tab === 'compare'" :lang="lang" :regions="REGIONS" :claims="data.claims" />

    <!-- ═══ 審核流程 ═══ -->
    <template v-else>
      <div class="controls">
        <div class="seg" role="group" :aria-label="t.market">
          <button v-for="r in REGIONS" :key="r.id" type="button" :aria-pressed="ckRegion === r.id" @click="ckRegion = r.id">{{ r.name }}</button>
        </div>
        <div class="seg" role="group" :aria-label="t.flow">
          <button type="button" :aria-pressed="ckType === 'listing'" @click="ckType = 'listing'">{{ t.listing }}</button>
          <button type="button" :aria-pressed="ckType === 'ads'" @click="ckType = 'ads'">{{ t.ads }}</button>
        </div>
      </div>

      <h2 class="h">{{ t.ckH(ckObj.name, ckType) }}</h2>
      <p v-if="ckType === 'ads'" class="only">{{ t.adOnly }} <router-link to="/ai-audit">{{ t.adLink }}</router-link></p>
      <p class="sub">{{ t.done(doneCount, steps.length) }}</p>
      <div class="bar" aria-hidden="true"><i :style="{ width: (doneCount / steps.length) * 100 + '%' }"></i></div>

      <ol class="steps">
        <li v-for="(s, i) in steps" :key="s.t" :class="{ done: isDone(i) }">
          <label><input type="checkbox" :checked="isDone(i)" @change="toggle(i)" /><b>{{ i + 1 }}. {{ s.t }}</b></label>
          <p>{{ s.d }} <router-link v-if="s.to" :to="s.to">{{ t.tool }}</router-link></p>
        </li>
      </ol>

      <div class="acts">
        <button type="button" class="btn" @click="copyTodo">{{ copied ? t.copied : t.copy }}</button>
        <button type="button" class="btn ghost" @click="reset">{{ t.reset }}</button>
        <router-link class="btn ghost" to="/about">{{ t.help }}</router-link>
      </div>
    </template>

    <p class="disc">{{ t.disc }}</p>
  </main>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHead } from '@unhead/vue'
import { getData } from '@/data/regulations-i18n'
import RegOverview from '@/components/RegOverview.vue'
import RegMarket from '@/components/RegMarket.vue'
import RegCompare from '@/components/RegCompare.vue'
import RegTimeline from '@/components/RegTimeline.vue'

const TXT = {
  zh: {
    h1: '各國化妝品法規', lead: '選產品、選市場，直接看能不能賣、要準備什麼。', overview: '選市場', tabs: '法規分頁',
    timeline: '要多久', compare: '比較差異', checklist: '準備清單', authority: '主管機關：', updated: '最後更新：', recent: '近期重點',
    countries: '東協六國速查表', cHead: ['國家', '主管機關', '通報效期', '處理時間', '費用', '注意'], star: '＊為業界整理的資料，未取得官方來源，送件前請向主管機關確認。',
    links: '法規與官方連結', goTimeline: '看上市時程', goCompare: '和其他地區比較', goChecklist: (n) => `${n}上架與廣告審核流程`,
    pick: '選擇要比較的地區：', all: '全選', cmpH: '逐條比較：哪裡不同', cmpSub: '每格下方的小字是條文出處，每列下方是差異重點。', item: '項目', tbd: '整理中', diff: '差異重點',
    claimH: '同一句文案，各地怎麼看', claimSub: '以下是方向判斷，實際仍看整體廣告內容與佐證資料。', claim: '文案', verdict: { ok: '可用', warn: '有條件', no: '不可用' }, start: '開始跑審核流程',
    market: '目標市場', flow: '流程類型', listing: '上架準備', ads: '廣告審核', ckH: (n, k) => n + (k === 'listing' ? '上架前要準備什麼' : '廣告刊登前要檢查什麼'),
    adOnly: '本站的 AI 廣告檢核僅支援中文文案，並以台灣法規判斷。其他語言或其他國家的廣告，請用下方清單人工檢查。', adLink: '前往 AI 廣告檢核',
    done: (a, b) => `完成 ${a} / ${b}。勾選紀錄只存在你的瀏覽器。`, tool: '使用工具 →', copy: '複製未完成項目', copied: '已複製', reset: '清除勾選', help: '需要協助，聯絡我們',
    todo: '未完成項目', allDone: '全部完成', manual: '請手動複製：',
    disc: '本頁為法規重點整理，不是法律意見。條文與附件會更新，正式送件或上市前請以官方公告的最新版本為準。',
  },
  en: {
    h1: 'Global Cosmetics Regulations', lead: 'Choose a product and a market to see whether you can sell and what you need.', overview: 'Markets', tabs: 'Regulation sections',
    timeline: 'How long', compare: 'Compare', checklist: 'Checklists', authority: 'Authority: ', updated: 'Last updated: ', recent: 'Recent changes',
    countries: 'Six ASEAN countries at a glance', cHead: ['Country', 'Authority', 'Validity', 'Processing', 'Fee', 'Note'], star: '* From industry sources, without an official source. Confirm with the authority before filing.',
    links: 'Laws and official links', goTimeline: 'See launch timelines', goCompare: 'Compare with other markets', goChecklist: (n) => `${n} launch and ad checklist`,
    pick: 'Markets to compare:', all: 'Select all', cmpH: 'Where the rules differ', cmpSub: 'Small print gives the legal source. The line under each row sums up the difference.', item: 'Item', tbd: 'In progress', diff: 'Key difference',
    claimH: 'One claim, six markets', claimSub: 'A general direction only. The outcome depends on the whole ad and your evidence.', claim: 'Claim', verdict: { ok: 'OK', warn: 'Conditional', no: 'Not allowed' }, start: 'Start the checklist',
    market: 'Target market', flow: 'Checklist type', listing: 'Launch', ads: 'Advertising', ckH: (n, k) => `${n}: ${k === 'listing' ? 'what to prepare before launch' : 'what to check before advertising'}`,
    adOnly: 'Our AI ad check supports Chinese text only and applies Taiwan’s rules. For other languages or markets, use the checklist below.', adLink: 'Open the AI ad check (Chinese)',
    done: (a, b) => `${a} of ${b} done. Your ticks are stored only in this browser.`, tool: 'Open tool (Chinese) →', copy: 'Copy open items', copied: 'Copied', reset: 'Clear ticks', help: 'Need help? Contact us',
    todo: 'open items', allDone: 'All done', manual: 'Copy manually:',
    disc: 'This page summarises key rules and is not legal advice. Laws and annexes change; rely on the latest official text before filing or launch.',
  },
}

const route = useRoute()
const router = useRouter()
const en = computed(() => route.path.startsWith('/en/'))
const lang = computed(() => (en.value ? 'en' : 'zh'))
const t = computed(() => TXT[lang.value])
const data = computed(() => getData(lang.value))
const REGIONS = computed(() => data.value.regions)
const tab = computed(() => route.params.tab)
const path = (x) => `${en.value ? '/en' : ''}/regulations/${x}`
const region = computed(() => REGIONS.value.find((r) => r.id === tab.value))
const PAGES = ['overview', 'timeline', 'compare', 'checklist']
watch(tab, (x) => {
  if (String(route.name).startsWith('regulations') && !region.value && !PAGES.includes(x)) router.replace(path('overview'))
}, { immediate: true })

// ─── 產品類型（放在網址，分享時會一起帶）───
const type = computed(() => (['sun', 'white'].includes(route.query.type) ? route.query.type : 'basic'))
const setType = (x) => { const query = { ...route.query, type: x }; if (x === 'basic') delete query.type; router.replace({ path: route.path, query }) }

// ─── 審核流程（以序號記錄，中英文共用進度）───
const KEY = 'reg-checklist-v2'
const q = String(route.query.r || '')
const ckRegion = ref(REGIONS.value.some((r) => r.id === q) ? q : 'tw')
const ckType = ref('listing')
watch(() => route.query.r, (r) => { if (REGIONS.value.some((x) => x.id === r)) ckRegion.value = r })
const done = ref({})
try { done.value = JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch { /* 無法讀取就從空白開始 */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(done.value)) } catch { /* 無痕模式略過 */ } }

const ckObj = computed(() => REGIONS.value.find((r) => r.id === ckRegion.value))
const steps = computed(() => ckObj.value.checklist[ckType.value])
const idOf = (i) => `${ckRegion.value}.${ckType.value}.${i}`
const isDone = (i) => !!done.value[idOf(i)]
const doneCount = computed(() => steps.value.filter((_, i) => isDone(i)).length)
function toggle(i) { done.value = { ...done.value, [idOf(i)]: !isDone(i) }; save() }
function reset() {
  const next = { ...done.value }
  steps.value.forEach((_, i) => delete next[idOf(i)])
  done.value = next
  save()
}
const copied = ref(false)
async function copyTodo() {
  const todo = steps.value.filter((_, i) => !isDone(i))
  const head = [ckObj.value.name, t.value[ckType.value], t.value.todo].join(en.value ? ' – ' : '｜')
  const text = [head, ...(todo.length ? todo.map((s) => `□ ${s.t}${en.value ? ': ' : '：'}${s.d}`) : [t.value.allDone])].join('\n')
  try {
    await navigator.clipboard.writeText(text)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch { window.prompt(t.value.manual, text) }
}

// ─── SEO ───
const seo = computed(() => {
  const r = region.value
  if (en.value) {
    if (tab.value === 'overview') return { t: 'Global Cosmetics Regulations: Can You Sell, and What Do You Need? | aicheck', d: 'Pick a product and see at a glance how to launch cosmetics in Taiwan, the EU, USA, Japan, Korea and ASEAN.' }
    if (r) return { t: `${r.name} Cosmetics Regulations: Launch, Labelling and Ads | aicheck`, d: r.intro }
    if (tab.value === 'timeline') return { t: 'Cosmetics Launch Timelines Compared by Country | aicheck', d: 'Gantt charts comparing how long cosmetics take to launch in Taiwan, the EU, USA, Japan, Korea and ASEAN, for products and factories.' }
    if (tab.value === 'compare') return { t: 'Cosmetics Regulations Compared: EU, USA, Japan, Korea, ASEAN, Taiwan | aicheck', d: 'Compare listing, PIF, safety assessment, labelling, allergens, claims and penalties, with article references.' }
    return { t: 'Cosmetics Launch and Advertising Checklists by Country | aicheck', d: 'Step-by-step launch and advertising checklists for six cosmetics markets.' }
  }
  if (tab.value === 'overview') return { t: '各國化妝品法規｜台灣、歐盟、美國、日本、韓國、東協怎麼上市 - 審盾橘', d: '選產品類型，一眼看懂台灣、歐盟、美國、日本、韓國、東協能不能賣、要多久、要準備什麼。' }
  if (r) return { t: `${r.name}化妝品法規重點與官方連結｜上架、標示、廣告 - 審盾橘`, d: r.intro }
  if (tab.value === 'timeline') return { t: '各國化妝品上市時程比較｜產品與工廠甘特圖 - 審盾橘', d: '用甘特圖比較台灣、歐盟、美國、日本、韓國、東協的化妝品上市時間，產品端與工廠端分開看。' }
  if (tab.value === 'compare') return { t: `${REGIONS.value.map((x) => x.name).join('、')}化妝品法規比較｜PIF、標示、廣告差異 - 審盾橘`, d: '逐條對照各國化妝品登錄、PIF、安全評估、標示、香料過敏原、廣告宣稱與罰則，附條文出處與差異重點。' }
  return { t: '化妝品上架與廣告審核流程檢查表｜各國適用 - 審盾橘', d: '依目標市場逐項檢查化妝品上架準備與廣告審核，可勾選進度並複製未完成項目。' }
})
const SITE = 'https://www.aicheck.com.tw'
const zhUrl = computed(() => `${SITE}/regulations/${tab.value}`)
const enUrl = computed(() => `${SITE}/en/regulations/${tab.value}`)
const url = computed(() => (en.value ? enUrl.value : zhUrl.value))
useHead({
  title: () => seo.value.t,
  meta: [
    { name: 'description', content: () => seo.value.d },
    { property: 'og:title', content: () => seo.value.t },
    { property: 'og:description', content: () => seo.value.d },
    { property: 'og:url', content: () => url.value },
  ],
  link: [
    { rel: 'canonical', href: () => url.value },
    { rel: 'alternate', hreflang: 'zh-Hant', href: () => zhUrl.value },
    { rel: 'alternate', hreflang: 'en', href: () => enUrl.value },
  ],
})
</script>

<style scoped>
.reg { max-width: 1040px; margin: 0 auto; padding: 1.5rem 1rem 3rem; color: #333; text-align: left; line-height: 1.7; }
.head { text-align: center; padding: 1rem 0 1.25rem; }
.head h1 { margin: 0 0 0.4rem; font-size: 2rem; color: #222; }
.head p { margin: 0; color: #555; }
.tabs { display: flex; justify-content: center; gap: 0.25rem; border-bottom: 2px solid #f0e2dc; margin-bottom: 1.75rem; }
.tabs a { padding: 0.65rem 1.4rem; color: #555; text-decoration: none; white-space: nowrap; border-bottom: 3px solid transparent; margin-bottom: -2px; font-size: 1.05rem; }
.tabs a:hover { color: #d9431f; }
.tabs a.router-link-active, .tabs a.on { color: #d9431f; font-weight: 700; border-bottom-color: #ff5733; }
.h { font-size: 1.35rem; color: #222; margin: 1.75rem 0 0.75rem; }
.sub { margin: 0 0 0.75rem; color: #666; font-size: 0.93rem; }
.only { margin: 0 0 0.9rem; padding: 0.75rem 1rem; background: #fdf0cf; border-radius: 8px; color: #4d3600; }
.only a { color: #a32e10; }
.btn { display: inline-block; padding: 0.6rem 1.2rem; background: #d9431f; color: #fff; border: 1px solid #d9431f; border-radius: 8px; text-decoration: none; font: inherit; cursor: pointer; }
.btn.ghost { background: #fff; color: #c53a18; }
.controls { display: flex; flex-wrap: wrap; gap: 0.75rem; }
.seg { display: inline-flex; flex-wrap: wrap; border: 1px solid #e3cfc7; border-radius: 8px; overflow: hidden; }
.seg button { border: 0; background: #fff; padding: 0.55rem 1.2rem; font: inherit; color: #555; cursor: pointer; }
.seg button[aria-pressed='true'] { background: #d9431f; color: #fff; font-weight: 700; }
.bar { height: 8px; background: #f3e9e5; border-radius: 99px; overflow: hidden; }
.bar i { display: block; height: 100%; background: #ff5733; transition: width 0.2s; }
.steps { list-style: none; margin: 1rem 0; padding: 0; }
.steps li { padding: 0.8rem 0; border-bottom: 1px solid #f0e8e4; }
.steps label { display: flex; align-items: center; gap: 0.6rem; cursor: pointer; }
.steps input { width: 1.15rem; height: 1.15rem; accent-color: #d9431f; flex: none; }
.steps p { margin: 0.2rem 0 0 1.75rem; color: #555; font-size: 0.94rem; }
.steps p a { color: #c53a18; white-space: nowrap; }
.steps li.done b { color: #7a7a7a; text-decoration: line-through; }
.acts { display: flex; flex-wrap: wrap; gap: 0.6rem; }
.disc { margin: 2.5rem 0 0; padding-top: 1rem; border-top: 1px solid #eee; font-size: 0.85rem; color: #666; }
.reg a:focus-visible, .reg button:focus-visible { outline: 2px solid #2f3a4a; outline-offset: 2px; }
@media (max-width: 700px) {
  .head h1 { font-size: 1.6rem; }
  .tabs a { flex: 1; text-align: center; padding: 0.6rem 0.2rem; font-size: 0.97rem; }
}
</style>
