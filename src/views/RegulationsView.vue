<!--
  各國化妝品法規（/regulations/:tab）
  tab：地區 id（tw、eu…）、compare（比較）、checklist（審核流程）
  內容全部來自 src/data/regulations.js，新增地區只要改資料檔。
-->
<template>
  <main class="reg" :class="{ wide: tab === 'compare' }">
    <header class="head">
      <h1>各國化妝品法規</h1>
      <p>各地法規重點、官方連結、差異比較，以及上架與廣告的審核流程。</p>
    </header>

    <nav class="tabs" aria-label="法規分頁">
      <router-link v-for="r in REGIONS" :key="r.id" :to="`/regulations/${r.id}`">{{ r.name }}</router-link>
      <router-link to="/regulations/compare">各國比較</router-link>
      <router-link to="/regulations/checklist">審核流程</router-link>
    </nav>

    <!-- ═══ 單一地區 ═══ -->
    <template v-if="region">
      <section class="lead">
        <p>{{ region.intro }}</p>
        <p class="meta">主管機關：{{ region.authority }}　｜　最後更新：{{ region.checked }}</p>
      </section>

      <section class="notices" aria-label="近期重點">
        <div v-for="n in region.notices" :key="n.text" class="notice"><b>{{ n.tag }}</b><span>{{ n.text }}</span></div>
      </section>

      <section class="grid">
        <article v-for="s in region.sections" :key="s.title" class="box">
          <h2>{{ s.title }}</h2>
          <ul><li v-for="p in s.points" :key="p">{{ p }}</li></ul>
          <router-link v-if="s.link" :to="s.link.to" class="go">{{ s.link.label }} →</router-link>
        </article>
      </section>

      <section>
        <h2 class="h">法規與官方連結</h2>
        <ul class="links">
          <li v-for="l in region.links" :key="l.url">
            <a :href="l.url" target="_blank" rel="noopener noreferrer">{{ l.name }} ↗</a>
            <span>{{ l.note }}</span>
          </li>
        </ul>
      </section>

      <p class="next">
        <router-link to="/regulations/compare">和其他地區比較</router-link>
        <router-link :to="{ path: '/regulations/checklist', query: { r: region.id } }">{{ region.name }}上架與廣告審核流程</router-link>
      </p>
    </template>

    <!-- ═══ 比較 ═══ -->
    <template v-else-if="tab === 'compare'">
      <div v-if="REGIONS.length > 2" class="pickers">
        <span>選擇要比較的地區：</span>
        <label v-for="r in REGIONS" :key="r.id"><input v-model="picked" type="checkbox" :value="r.id" />{{ r.name }}</label>
        <button type="button" class="all" @click="picked = REGIONS.map((r) => r.id)">全選</button>
      </div>

      <h2 class="h">上架、標示、廣告一次對照</h2>
      <div class="scroll" :style="{ '--n': shown.length }">
        <table>
          <thead><tr><th scope="col">項目</th><th v-for="r in shown" :key="r.id" scope="col">{{ r.name }}</th></tr></thead>
          <tbody v-for="g in groups" :key="g.name">
            <tr class="grp"><th :colspan="shown.length + 1" scope="colgroup">{{ g.name }}</th></tr>
            <tr v-for="row in g.rows" :key="row.key">
              <th scope="row">{{ row.label }}</th>
              <td v-for="r in shown" :key="r.id" :data-r="r.name">{{ r.compare[row.key] || '整理中' }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 class="h">同一句文案，各地怎麼看</h2>
      <p class="sub">以下是方向判斷，實際仍看整體廣告內容與佐證資料。</p>
      <div class="scroll" :style="{ '--n': shown.length }">
        <table>
          <thead><tr><th scope="col">文案</th><th v-for="r in shown" :key="r.id" scope="col">{{ r.name }}</th></tr></thead>
          <tbody>
            <tr v-for="c in CLAIM_EXAMPLES" :key="c.claim">
              <th scope="row">「{{ c.claim }}」</th>
              <td v-for="r in shown" :key="r.id" :data-r="r.name">
                <template v-if="c[r.id]"><span class="v" :class="c[r.id].r">{{ VERDICT[c[r.id].r] }}</span>{{ c[r.id].t }}</template>
                <template v-else>整理中</template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="next"><router-link to="/regulations/checklist">開始跑審核流程</router-link></p>
    </template>

    <!-- ═══ 審核流程 ═══ -->
    <template v-else>
      <div class="controls">
        <div class="seg" role="group" aria-label="目標市場">
          <button v-for="r in REGIONS" :key="r.id" type="button" :aria-pressed="ckRegion === r.id" @click="ckRegion = r.id">{{ r.name }}</button>
        </div>
        <div class="seg" role="group" aria-label="流程類型">
          <button type="button" :aria-pressed="ckType === 'listing'" @click="ckType = 'listing'">上架準備</button>
          <button type="button" :aria-pressed="ckType === 'ads'" @click="ckType = 'ads'">廣告審核</button>
        </div>
      </div>

      <h2 class="h">{{ ckObj.name }}{{ ckType === 'listing' ? '上架前要準備什麼' : '廣告刊登前要檢查什麼' }}</h2>
      <p class="sub">完成 {{ doneCount }} / {{ steps.length }}。勾選紀錄只存在你的瀏覽器。</p>
      <div class="bar" aria-hidden="true"><i :style="{ width: (doneCount / steps.length) * 100 + '%' }"></i></div>

      <ol class="steps">
        <li v-for="(s, i) in steps" :key="s.t" :class="{ done: isDone(i) }">
          <label><input type="checkbox" :checked="isDone(i)" @change="toggle(i)" /><b>{{ i + 1 }}. {{ s.t }}</b></label>
          <p>{{ s.d }} <router-link v-if="s.to" :to="s.to">使用工具 →</router-link></p>
        </li>
      </ol>

      <div class="acts">
        <button type="button" class="btn" @click="copyTodo">{{ copied ? '已複製' : '複製未完成項目' }}</button>
        <button type="button" class="btn ghost" @click="reset">清除勾選</button>
        <router-link class="btn ghost" to="/about">需要協助，聯絡我們</router-link>
      </div>
    </template>

    <p class="disc">本頁為法規重點整理，不是法律意見。條文與附件會更新，正式送件或上市前請以官方公告的最新版本為準。</p>
  </main>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHead } from '@unhead/vue'
import { REGIONS, COMPARE_ROWS, CLAIM_EXAMPLES } from '@/data/regulations'

const VERDICT = { ok: '可用', warn: '有條件', no: '不可用' }
const route = useRoute()
const tab = computed(() => route.params.tab)
const region = computed(() => REGIONS.find((r) => r.id === tab.value))
const router = useRouter()
watch(tab, (t) => {
  if (route.name === 'regulations' && !region.value && t !== 'compare' && t !== 'checklist') router.replace(`/regulations/${REGIONS[0].id}`)
}, { immediate: true })

// ─── 比較 ───
// 手機版面窄，先放前兩個地區，其他由使用者勾選
const isNarrow = typeof window !== 'undefined' && window.innerWidth <= 700
const picked = ref((isNarrow ? REGIONS.slice(0, 2) : REGIONS).map((r) => r.id))
const shown = computed(() => {
  const s = REGIONS.filter((r) => picked.value.includes(r.id))
  return s.length ? s : REGIONS
})
const groups = [...new Set(COMPARE_ROWS.map((r) => r.group))].map((name) => ({ name, rows: COMPARE_ROWS.filter((r) => r.group === name) }))

// ─── 審核流程 ───
const KEY = 'reg-checklist-v1'
const q = String(route.query.r || '')
const ckRegion = ref(REGIONS.some((r) => r.id === q) ? q : REGIONS[0].id)
const ckType = ref('listing')
watch(() => route.query.r, (r) => { if (REGIONS.some((x) => x.id === r)) ckRegion.value = r })
const done = ref({})
try { done.value = JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch { /* 無法讀取就從空白開始 */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(done.value)) } catch { /* 無痕模式略過 */ } }

const ckObj = computed(() => REGIONS.find((r) => r.id === ckRegion.value))
const steps = computed(() => ckObj.value.checklist[ckType.value])
const idOf = (i) => `${ckRegion.value}.${ckType.value}.${steps.value[i].t}`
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
  const text = [`${ckObj.value.name}｜${ckType.value === 'listing' ? '上架準備' : '廣告審核'}未完成項目`, ...(todo.length ? todo.map((s) => `□ ${s.t}：${s.d}`) : ['全部完成'])].join('\n')
  try {
    await navigator.clipboard.writeText(text)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch { window.prompt('請手動複製：', text) }
}

// ─── SEO ───
const seo = computed(() => {
  if (region.value) return { t: `${region.value.name}化妝品法規重點與官方連結｜上架、標示、廣告 - 審盾橘`, d: region.value.intro }
  if (tab.value === 'compare') return { t: `${REGIONS.map((r) => r.name).join('、')}化妝品法規比較｜PIF、標示、廣告差異 - 審盾橘`, d: '對照各國化妝品上市前登錄、PIF、安全評估、標示、香料過敏原、廣告宣稱與罰則差異。' }
  return { t: '化妝品上架與廣告審核流程檢查表｜各國適用 - 審盾橘', d: '依目標市場逐項檢查化妝品上架準備與廣告審核，可勾選進度並複製未完成項目。' }
})
const url = computed(() => `https://www.aicheck.com.tw/regulations/${tab.value}`)
useHead({
  title: () => seo.value.t,
  meta: [
    { name: 'description', content: () => seo.value.d },
    { property: 'og:title', content: () => seo.value.t },
    { property: 'og:description', content: () => seo.value.d },
    { property: 'og:url', content: () => url.value },
  ],
  link: [{ rel: 'canonical', href: () => url.value }],
})
</script>

<style scoped>
.reg { max-width: 1040px; margin: 0 auto; padding: 1.5rem 1rem 3rem; color: #333; text-align: left; line-height: 1.75; }
.head { text-align: center; padding: 1.25rem 0; }
.head h1 { margin: 0 0 0.5rem; font-size: 2rem; color: #222; }
.head p { margin: 0; color: #555; }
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
  .wide table { min-width: 0; }
  .wide tbody th { position: static; width: auto; }
  .seg { flex-wrap: wrap; }
  tbody th { width: auto; border: 0; padding: 0.8rem 0.2rem 0.2rem; }
  .grp th { padding: 0.45rem 0.7rem; margin-top: 0.8rem; }
  td { border: 0; padding: 0.15rem 0.2rem 0.15rem 3.6rem; position: relative; }
  td::before { content: attr(data-r); position: absolute; left: 0.2rem; color: #c53a18; font-weight: 700; }
  tbody tr:not(.grp) { border-bottom: 1px solid #f0e8e4; padding-bottom: 0.6rem; }
}
</style>
