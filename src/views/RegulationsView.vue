<!--
  各國化妝品法規（/regulations/:tab，英文版 /en/regulations/:tab）
  tab：地區 id、timeline（上市時程）、compare（法規比較）、checklist（審核流程）
  中文內容在 src/data/regulations.js 與 regions/，英文在 src/data/en/。
-->
<template>
  <main class="reg" :class="{ wide: tab === 'compare' }" :lang="en ? 'en' : 'zh-Hant'">
    <header class="head">
      <h1>{{ t.h1 }}</h1>
      <p>{{ t.lead }}</p>
      <p class="langs"><router-link :to="otherLang" :lang="en ? 'zh-Hant' : 'en'">{{ en ? '中文版' : 'English version' }}</router-link></p>
    </header>

    <nav class="tabs" :aria-label="t.tabs">
      <router-link v-for="r in REGIONS" :key="r.id" :to="path(r.id)">{{ r.name }}</router-link>
      <router-link :to="path('timeline')">{{ t.timeline }}</router-link>
      <router-link :to="path('compare')">{{ t.compare }}</router-link>
      <router-link :to="path('checklist')">{{ t.checklist }}</router-link>
    </nav>

    <!-- ═══ 單一地區 ═══ -->
    <template v-if="region">
      <section class="lead">
        <p>{{ region.intro }}</p>
        <p class="meta">{{ t.authority }}{{ region.authority }}<br />{{ t.updated }}{{ region.checked }}</p>
      </section>

      <section class="notices" :aria-label="t.recent">
        <div v-for="n in region.notices" :key="n.text" class="notice"><b>{{ n.tag }}</b><span>{{ n.text }}</span></div>
      </section>

      <section class="grid">
        <article v-for="s in region.sections" :key="s.title" class="box">
          <h2>{{ s.title }}</h2>
          <ul><li v-for="p in s.points" :key="p">{{ p }}</li></ul>
          <router-link v-if="s.link" :to="s.link.to" class="go">{{ s.link.label }} →</router-link>
        </article>
      </section>

      <section v-if="region.countries">
        <h2 class="h">{{ t.countries }}</h2>
        <div class="scroll">
          <table class="ctry">
            <thead><tr><th v-for="c in t.cHead" :key="c" scope="col">{{ c }}</th></tr></thead>
            <tbody>
              <tr v-for="c in region.countries" :key="c.n">
                <th scope="row">{{ c.n }}</th>
                <td :data-r="t.cHead[1]">{{ c.a }}</td><td :data-r="t.cHead[2]">{{ c.v }}</td><td :data-r="t.cHead[3]">{{ c.t }}</td><td :data-r="t.cHead[4]">{{ c.f }}</td><td :data-r="t.cHead[5]">{{ c.o }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="sub">{{ t.star }}</p>
      </section>

      <section>
        <h2 class="h">{{ t.links }}</h2>
        <ul class="links">
          <li v-for="l in region.links" :key="l.url">
            <a :href="l.url" target="_blank" rel="noopener noreferrer">{{ l.name }} ↗</a>
            <span>{{ l.note }}</span>
          </li>
        </ul>
      </section>

      <p class="next">
        <router-link :to="path('timeline')">{{ t.goTimeline }}</router-link>
        <router-link :to="path('compare')">{{ t.goCompare }}</router-link>
        <router-link :to="{ path: path('checklist'), query: { r: region.id } }">{{ t.goChecklist(region.name) }}</router-link>
      </p>
    </template>

    <RegTimeline v-else-if="tab === 'timeline'" :lang="lang" :regions="REGIONS" />

    <!-- ═══ 比較 ═══ -->
    <template v-else-if="tab === 'compare'">
      <div class="pickers">
        <span>{{ t.pick }}</span>
        <label v-for="r in REGIONS" :key="r.id"><input v-model="picked" type="checkbox" :value="r.id" />{{ r.name }}</label>
        <button type="button" class="all" @click="picked = REGIONS.map((r) => r.id)">{{ t.all }}</button>
      </div>

      <h2 class="h">{{ t.cmpH }}</h2>
      <p class="sub">{{ t.cmpSub }}</p>
      <div class="scroll" :style="{ '--n': shown.length }">
        <table>
          <thead><tr><th scope="col">{{ t.item }}</th><th v-for="r in shown" :key="r.id" scope="col">{{ r.name }}</th></tr></thead>
          <tbody v-for="g in groups" :key="g.name">
            <tr class="grp"><th :colspan="shown.length + 1" scope="colgroup">{{ g.name }}</th></tr>
            <template v-for="row in g.rows" :key="row.key">
              <tr class="main">
                <th scope="row">{{ row.label }}</th>
                <td v-for="r in shown" :key="r.id" :data-r="r.name">
                  {{ r.compare[row.key] || t.tbd }}
                  <small v-if="cite(r.id, row.key, lang)">{{ cite(r.id, row.key, lang) }}</small>
                </td>
              </tr>
              <tr v-if="DIFFS[row.key]" class="diff">
                <th scope="row">{{ t.diff }}</th>
                <td class="d" :colspan="shown.length">{{ DIFFS[row.key][lang] }}</td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>

      <h2 class="h">{{ t.claimH }}</h2>
      <p class="sub">{{ t.claimSub }}</p>
      <div class="scroll" :style="{ '--n': shown.length }">
        <table>
          <thead><tr><th scope="col">{{ t.claim }}</th><th v-for="r in shown" :key="r.id" scope="col">{{ r.name }}</th></tr></thead>
          <tbody>
            <tr v-for="c in data.claims" :key="c.claim">
              <th scope="row">{{ en ? `“${c.claim}”` : `「${c.claim}」` }}</th>
              <td v-for="r in shown" :key="r.id" :data-r="r.name">
                <template v-if="c[r.id]"><span class="v" :class="c[r.id].r">{{ t.verdict[c[r.id].r] }}</span>{{ c[r.id].t }}</template>
                <template v-else>{{ t.tbd }}</template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="next"><router-link :to="path('checklist')">{{ t.start }}</router-link></p>
    </template>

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
import { getData, cite } from '@/data/regulations-i18n'
import { DIFFS } from '@/data/en/common'
import RegTimeline from '@/components/RegTimeline.vue'

const TXT = {
  zh: {
    h1: '各國化妝品法規', lead: '各地法規重點、上市時程、條文差異，以及上架與廣告的審核流程。', tabs: '法規分頁',
    timeline: '上市時程', compare: '法規比較', checklist: '審核流程', authority: '主管機關：', updated: '最後更新：', recent: '近期重點',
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
    h1: 'Global Cosmetics Regulations', lead: 'Key rules, launch timelines, article-by-article differences, and checklists for launch and advertising.', tabs: 'Regulation sections',
    timeline: 'Launch timeline', compare: 'Compare rules', checklist: 'Checklists', authority: 'Authority: ', updated: 'Last updated: ', recent: 'Recent changes',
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
const otherLang = computed(() => ({ path: `${en.value ? '' : '/en'}/regulations/${tab.value}`, query: route.query }))
const region = computed(() => REGIONS.value.find((r) => r.id === tab.value))
const PAGES = ['timeline', 'compare', 'checklist']
watch(tab, (x) => {
  if (String(route.name).startsWith('regulations') && !region.value && !PAGES.includes(x)) router.replace(path('tw'))
}, { immediate: true })

// ─── 比較 ───
// 手機版面窄，先放前兩個地區，其他由使用者勾選
const isNarrow = typeof window !== 'undefined' && window.innerWidth <= 700
const picked = ref((isNarrow ? REGIONS.value.slice(0, 2) : REGIONS.value).map((r) => r.id))
const shown = computed(() => {
  const s = REGIONS.value.filter((r) => picked.value.includes(r.id))
  return s.length ? s : REGIONS.value
})
const groups = computed(() => [...new Set(data.value.rows.map((r) => r.group))].map((name) => ({ name, rows: data.value.rows.filter((r) => r.group === name) })))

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
    if (r) return { t: `${r.name} Cosmetics Regulations: Launch, Labelling and Ads | aicheck`, d: r.intro }
    if (tab.value === 'timeline') return { t: 'Cosmetics Launch Timelines Compared by Country | aicheck', d: 'Gantt charts comparing how long cosmetics take to launch in Taiwan, the EU, USA, Japan, Korea and ASEAN, for products and factories.' }
    if (tab.value === 'compare') return { t: 'Cosmetics Regulations Compared: EU, USA, Japan, Korea, ASEAN, Taiwan | aicheck', d: 'Compare listing, PIF, safety assessment, labelling, allergens, claims and penalties, with article references.' }
    return { t: 'Cosmetics Launch and Advertising Checklists by Country | aicheck', d: 'Step-by-step launch and advertising checklists for six cosmetics markets.' }
  }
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
  htmlAttrs: { lang: () => (en.value ? 'en' : 'zh-Hant-TW') },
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
.reg { max-width: 1040px; margin: 0 auto; padding: 1.5rem 1rem 3rem; color: #333; text-align: left; line-height: 1.75; }
.head { text-align: center; padding: 1.25rem 0; }
.head h1 { margin: 0 0 0.5rem; font-size: 2rem; color: #222; }
.head p { margin: 0; color: #555; }
.head .langs { margin-top: 0.6rem; }
.langs a { color: #c53a18; }
.only { margin: 0 0 0.9rem; padding: 0.75rem 1rem; background: #fdf0cf; border-radius: 8px; color: #4d3600; }
.only a { color: #a32e10; }
td small { display: block; margin-top: 0.2rem; color: #6a6a6a; font-size: 0.8rem; }
.main th, .main td { border-bottom: 0; }
.wide .diff th, .diff td { background: #f6f7f9; font-size: 0.9rem; padding-top: 0.45rem; padding-bottom: 0.45rem; }
.diff th { color: #3d5a80; }
.ctry { min-width: 760px; }
.tabs { display: flex; gap: 0.25rem; border-bottom: 2px solid #f0e2dc; margin-bottom: 1.5rem; overflow-x: auto; }
.tabs a { padding: 0.6rem 1.1rem; color: #555; text-decoration: none; white-space: nowrap; border-bottom: 3px solid transparent; margin-bottom: -2px; }
.tabs a:hover { color: #d9431f; }
.tabs a.router-link-active { color: #d9431f; font-weight: 700; border-bottom-color: #ff5733; }
.lead p { margin: 0 0 0.4rem; font-size: 1.05rem; }
.lead .meta { font-size: 0.88rem; color: #666; }
.notices { margin: 1.25rem 0 1.75rem; background: #fff6f2; border-radius: 10px; padding: 0.4rem 1.1rem; }
.notice { display: grid; grid-template-columns: 7rem 1fr; gap: 0.9rem; padding: 0.7rem 0; }
.notice + .notice { border-top: 1px solid #f6ddd3; }
.notice b { color: #c53a18; }
.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
.box { border: 1px solid #eadfda; border-radius: 10px; padding: 1.1rem 1.25rem; background: #fff; }
.box h2 { margin: 0 0 0.5rem; font-size: 1.12rem; color: #222; }
.box ul { margin: 0; padding-left: 1.15rem; }
.box li { margin-bottom: 0.35rem; font-size: 0.95rem; }
.go { display: inline-block; margin-top: 0.4rem; color: #c53a18; font-weight: 700; text-decoration: none; }
.go:hover { text-decoration: underline; }
.h { font-size: 1.35rem; color: #222; margin: 2.25rem 0 0.75rem; }
.sub { margin: 0 0 0.75rem; color: #666; font-size: 0.93rem; }
.links { list-style: none; margin: 0; padding: 0; }
.links li { display: flex; flex-wrap: wrap; gap: 0.1rem 1rem; justify-content: space-between; padding: 0.6rem 0; border-bottom: 1px solid #f0e8e4; }
.links a { color: #c53a18; font-weight: 600; text-decoration: none; }
.links a:hover { text-decoration: underline; }
.links span { color: #666; font-size: 0.88rem; }
.next { display: flex; flex-wrap: wrap; gap: 0.6rem; margin: 2rem 0 0; }
.next a, .btn { display: inline-block; padding: 0.6rem 1.2rem; background: #d9431f; color: #fff; border: 1px solid #d9431f; border-radius: 8px; text-decoration: none; font: inherit; cursor: pointer; }
.next a + a, .btn.ghost { background: #fff; color: #c53a18; }
.reg.wide { max-width: 1400px; }
.wide .scroll { overflow-x: auto; }
.wide table { min-width: calc(8rem + var(--n, 2) * 10.5rem); table-layout: fixed; }
.wide tbody th, .wide thead th:first-child { width: 8.5rem; position: sticky; left: 0; z-index: 1; }
.wide tbody th { background: #fff; }
.wide .grp th { background: #fff1ec; position: static; }
.pickers { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem 1rem; }
.pickers .all { border: 1px solid #e3cfc7; background: #fff; color: #c53a18; border-radius: 6px; padding: 0.15rem 0.8rem; font: inherit; cursor: pointer; }
.pickers label { cursor: pointer; }
table { width: 100%; border-collapse: collapse; font-size: 0.94rem; }
th, td { text-align: left; vertical-align: top; padding: 0.65rem 0.8rem; border-bottom: 1px solid #f0e8e4; }
thead th { background: #2f3a4a; color: #fff; }
tbody th { width: 10.5rem; color: #222; font-weight: 600; }
.grp th { background: #fff1ec; color: #c53a18; width: auto; font-weight: 700; }
.v { display: inline-block; margin-right: 0.5rem; padding: 0 0.5rem; border-radius: 4px; font-size: 0.82rem; font-weight: 700; }
.v.ok { background: #e3f3e5; color: #1f6b2b; }
.v.warn { background: #fdf0cf; color: #7a5200; }
.v.no { background: #fde3e0; color: #a61f14; }
.controls { display: flex; flex-wrap: wrap; gap: 0.75rem; }
.seg { display: inline-flex; border: 1px solid #e3cfc7; border-radius: 8px; overflow: hidden; }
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
  .tabs { flex-wrap: wrap; overflow: visible; }
  .tabs a { padding: 0.5rem 0.75rem; margin-bottom: 0; }
  .grid { grid-template-columns: 1fr; }
  .notice { grid-template-columns: 1fr; gap: 0.1rem; }
  /* 表格改成逐項堆疊，不需左右捲動 */
  thead { display: none; }
  table, tbody, tr, th, td { display: block; width: auto; }
  .wide table, .ctry { min-width: 0; }
  .ctry td { padding-left: 6rem; }
  tbody tr.main { border-bottom: 0; padding-bottom: 0; }
  .diff th { padding: 0.5rem 0.6rem 0; }
  .diff td.d { padding: 0.1rem 0.6rem 0.5rem; }
  .diff td.d::before { content: none; }
  .wide tbody th { position: static; width: auto; }
  .seg { flex-wrap: wrap; }
  tbody th { width: auto; border: 0; padding: 0.8rem 0.2rem 0.2rem; }
  .grp th { padding: 0.45rem 0.7rem; margin-top: 0.8rem; }
  td { border: 0; padding: 0.15rem 0.2rem 0.15rem 3.6rem; position: relative; }
  td::before { content: attr(data-r); position: absolute; left: 0.2rem; color: #c53a18; font-weight: 700; }
  tbody tr:not(.grp) { border-bottom: 1px solid #f0e8e4; padding-bottom: 0.6rem; }
}
</style>
