<!-- 上市時程：產品端總覽、單一地區甘特圖、工廠端比較。資料在 src/data/timelines.js -->
<template>
  <div class="tl">
    <h2 class="h">{{ t.h1 }}</h2>
    <p class="sub">{{ t.assume }}</p>
    <div class="seg" role="group" :aria-label="t.type">
      <button v-for="p in PRODUCT_TYPES" :key="p.id" type="button" :aria-pressed="type === p.id" @click="type = p.id">{{ p[lang] }}</button>
    </div>
    <ul class="legend"><li v-for="p in PHASES" :key="p.en"><i :style="{ background: p.c }"></i>{{ p[lang] }}</li></ul>

    <div class="chart">
      <div class="axis" aria-hidden="true"><span v-for="m in months(maxP)" :key="m" :style="{ left: pct(m * 4.345, maxP) }">{{ m }}</span></div>
      <div v-for="r in regions" :key="r.id" class="row">
        <button type="button" class="nm" :aria-pressed="sel === r.id" @click="sel = r.id">{{ r.name }}</button>
        <div class="track" role="img" :aria-label="barLabel(r)">
          <span v-for="(w, i) in segs(r.id)" v-show="w" :key="i" class="b" :style="{ width: pct(w, maxP), backgroundColor: PHASES[i].c }">{{ w }}</span>
          <b class="tot">{{ t.about }} {{ total(r.id) }} {{ t.wk }}</b>
        </div>
      </div>
      <p class="unit">{{ t.axis }}</p>
    </div>

    <h2 class="h">{{ cur.name }}{{ t.h2 }}</h2>
    <p class="sub">{{ t.pick }}</p>
    <div class="chart gantt">
      <div class="axis" aria-hidden="true"><span v-for="m in months(maxG)" :key="m" :style="{ left: pct(m * 4.345, maxG) }">{{ m }}</span></div>
      <div v-for="b in gantt" :key="b.label" class="row">
        <span class="nm">{{ b.label }}</span>
        <div class="track" role="img" :aria-label="`${b.label}: ${b.s}–${b.s + b.w} ${t.wk}`">
          <span v-if="b.lead" class="b lead" :style="{ left: pct(b.s - b.lead, maxG), width: pct(b.lead, maxG), borderColor: b.c }"></span>
          <span class="b abs" :class="{ hatch: b.opt }" :style="{ left: pct(b.s, maxG), width: pct(b.w, maxG), backgroundColor: b.c }">{{ b.w }}</span>
          <i class="launch" :style="{ left: pct(total(sel), maxG) }"></i>
        </div>
      </div>
      <p class="unit">{{ t.gnote }}</p>
    </div>
    <p>{{ PRODUCT[sel].note[lang] }}</p>
    <p class="lg"><b>{{ t.legal }}</b></p>
    <ul class="dots"><li v-for="l in PRODUCT[sel].legal" :key="l.en">{{ l[lang] }}</li></ul>

    <h2 class="h">{{ t.h3 }}</h2>
    <p class="sub">{{ t.fassume }}</p>
    <div class="chart">
      <div class="axis" aria-hidden="true"><span v-for="m in months(maxF)" :key="m" :style="{ left: pct(m * 4.345, maxF) }">{{ m }}</span></div>
      <div v-for="r in regions" :key="r.id" class="row">
        <span class="nm">{{ r.name }}</span>
        <div class="track" role="img" :aria-label="`${r.name}: GMP ${FACTORY[r.id].gmp} ${t.wk} (${FACTORY[r.id].must ? t.must : t.opt}), ${t.reg} ${FACTORY[r.id].reg} ${t.wk}`">
          <template v-if="FACTORY[r.id].must">
            <span class="b" :style="{ width: pct(FACTORY[r.id].gmp, maxF), backgroundColor: '#4f7cac' }">GMP {{ FACTORY[r.id].gmp }}</span>
            <span class="b" :style="{ width: pct(FACTORY[r.id].reg, maxF), backgroundColor: '#d9431f' }">{{ FACTORY[r.id].reg }}</span>
          </template>
          <template v-else>
            <span class="b" :style="{ width: pct(FACTORY[r.id].reg, maxF), backgroundColor: '#d9431f' }">{{ FACTORY[r.id].reg }}</span>
            <span class="b hatch" :style="{ width: pct(FACTORY[r.id].gmp, maxF), backgroundColor: '#4f7cac' }">GMP {{ FACTORY[r.id].gmp }}</span>
          </template>
        </div>
      </div>
      <p class="unit">{{ t.fleg }}</p>
    </div>

    <div class="cards">
      <details v-for="row in FACTORY_ROWS" :key="row.en">
        <summary>{{ row[lang] }}</summary>
        <dl><template v-for="r in regions" :key="r.id"><dt>{{ r.name }}</dt><dd>{{ row[r.id]?.[lang] || '—' }}</dd></template></dl>
      </details>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { PHASES, PRODUCT_TYPES, TESTS, PRODUCT, FACTORY, FACTORY_ROWS } from '@/data/timelines'

const props = defineProps({ lang: { type: String, required: true }, regions: { type: Array, required: true } })
const TXT = {
  zh: {
    h1: '產品端：從定配方到上市要多久', type: '產品類型', about: '約', wk: '週', axis: '橫軸為月份，色塊內的數字是週數。點地區名稱可看詳細甘特圖。',
    assume: '假設台灣製造、配方已定案、找得到當地負責公司，且安定性採加速試驗。除下方列出的法定時間外，週數都是規劃用的估計值，不是官方時程。試驗看產品不看國家，所以各地都是 12 週；安定性、微生物和功效試驗同時進行。',
    h2: '甘特圖', pick: '淡色虛框表示可以提前開始準備，直線是可上市的時間點。',
    gnote: '斜線為建議但非強制，或上市後才到期的期限。', legal: '法定或官方公布的時間',
    h3: '工廠端：前置準備比較', fassume: '以還沒有 ISO 22716 證明的工廠估算：改善約 12 週，驗證約 6 週。已有證明的工廠只需要看橘紅色那一段。',
    must: '必要', opt: '建議', reg: '登記與文件', fleg: '藍色為 GMP 改善與驗證（斜線表示當地未強制），橘紅色為工廠登記或文件準備。單位：週。',
    fgmp: '工廠：GMP', freg: '工廠：登記與文件', after: '上市後：產品列名期限', short: ['前置', '試驗', '文件與標籤', '送件', '進口與放行'],
  },
  en: {
    h1: 'Product side: from final formula to launch', type: 'Product type', about: 'About', wk: 'weeks', axis: 'Axis in months; numbers in the bars are weeks. Select a market name for its detailed Gantt chart.',
    assume: 'Assumes manufacture in Taiwan, a final formula, an available local partner and accelerated stability testing. Apart from the legal times listed below, the weeks are planning estimates, not official schedules. Testing depends on the product, not the country, so it is 12 weeks everywhere; stability, microbiology and efficacy tests run in parallel.',
    h2: ' Gantt chart', pick: 'Dashed boxes show work that can start early. The vertical line marks the earliest launch.',
    gnote: 'Hatched bars are recommended but not mandatory, or deadlines that fall after launch.', legal: 'Legal or officially published times',
    h3: 'Factory side: preparation compared', fassume: 'For a plant without ISO 22716: about 12 weeks of improvements plus 6 weeks of certification. A certified plant only needs the red part.',
    must: 'mandatory', opt: 'recommended', reg: 'registration and documents', fleg: 'Blue: GMP improvement and certification (hatched where not mandatory). Red: factory registration or documents. Unit: weeks.',
    fgmp: 'Factory: GMP', freg: 'Factory: registration', after: 'After launch: listing deadline', short: ['Set-up', 'Testing', 'Dossier and labels', 'Filing', 'Import and release'],
  },
}
const t = computed(() => TXT[props.lang])
const type = ref('basic')
const sel = ref('jp')
const cur = computed(() => props.regions.find((r) => r.id === sel.value))
const segs = (id) => PRODUCT[id][type.value].seg
const total = (id) => segs(id).reduce((a, b) => a + b, 0)
const pct = (w, max) => `${(w / max) * 100}%`
const months = (max) => Array.from({ length: Math.floor(max / 4.345) + 1 }, (_, i) => i).filter((m) => max < 40 || m % 2 === 0)
// 右側預留總週數文字的空間
const maxP = computed(() => Math.max(...props.regions.map((r) => total(r.id))) * 1.22)
const maxF = 26
const barLabel = (r) => `${r.name}: ${segs(r.id).map((w, i) => `${t.value.short[i]} ${w}`).join(', ')}; ${total(r.id)} ${t.value.wk}`

const gantt = computed(() => {
  const s = segs(sel.value)
  const f = FACTORY[sel.value]
  const out = []
  let at = 0
  s.forEach((w, i) => {
    if (i === 1) TESTS.filter((x) => !x.extra || type.value !== 'basic').forEach((x) => out.push({ label: x[props.lang], s: at, w: x.w, c: PHASES[1].c }))
    else if (w) out.push({ label: t.value.short[i], s: at, w, c: PHASES[i].c, lead: i === 2 ? Math.min(6, s[1]) : 0 })
    at += w
  })
  out.push({ label: t.value.fgmp, s: 0, w: f.gmp, c: '#4f7cac', opt: !f.must })
  // 工廠登記或文件最晚要在送件前完成
  out.push({ label: t.value.freg, s: Math.max(0, s[0] + s[1] + s[2] - f.reg), w: f.reg, c: '#d9431f' })
  const after = PRODUCT[sel.value][type.value].after
  if (after) out.push({ label: t.value.after, s: at, w: after, c: '#d9431f', opt: true })
  return out
})
const maxG = computed(() => Math.max(...gantt.value.map((b) => b.s + b.w)) * 1.04)
</script>

<style scoped>
.h { font-size: 1.35rem; color: #222; margin: 2.5rem 0 0.5rem; }
.tl > .h:first-child { margin-top: 0; }
.sub { margin: 0 0 0.9rem; color: #555; font-size: 0.95rem; }
.seg { display: inline-flex; flex-wrap: wrap; border: 1px solid #e3cfc7; border-radius: 8px; overflow: hidden; }
.seg button { border: 0; background: #fff; padding: 0.55rem 1.1rem; font: inherit; color: #555; cursor: pointer; }
.seg button[aria-pressed='true'] { background: #d9431f; color: #fff; font-weight: 700; }
.legend { list-style: none; display: flex; flex-wrap: wrap; gap: 0.3rem 1.2rem; padding: 0; margin: 1rem 0; font-size: 0.88rem; color: #444; }
.legend i { display: inline-block; width: 0.8rem; height: 0.8rem; border-radius: 2px; margin-right: 0.4rem; vertical-align: -1px; }
.chart { border: 1px solid #eadfda; border-radius: 10px; padding: 0.75rem 1rem; }
.axis { position: relative; height: 1.4rem; margin-left: 9.5rem; border-bottom: 1px solid #e6dcd7; font-size: 0.78rem; color: #666; }
.axis span { position: absolute; }
.row { display: flex; align-items: center; padding: 0.3rem 0; }
.nm { flex: 0 0 9.5rem; padding: 0 0.6rem 0 0; text-align: left; font: inherit; font-size: 0.93rem; font-weight: 600; color: #222; line-height: 1.3; box-sizing: border-box; }
button.nm { border: 0; background: none; cursor: pointer; color: #c53a18; text-decoration: underline; text-underline-offset: 3px; }
button.nm[aria-pressed='true'] { color: #222; text-decoration: none; }
.track { position: relative; flex: 1; display: flex; align-items: center; height: 1.8rem; min-width: 0; }
.b { flex: none; box-sizing: border-box; height: 1.6rem; line-height: 1.6rem; color: #fff; font-size: 0.8rem; font-weight: 700; text-align: center; overflow: hidden; white-space: nowrap; }
.track > .b:first-child { border-radius: 4px 0 0 4px; }
.b.abs, .b.lead { position: absolute; top: 0.1rem; border-radius: 4px; }
.b.lead { border: 1.5px dashed; background: none; }
.b.hatch { background-image: repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.42) 0 4px, transparent 4px 9px); color: #1c2430; text-shadow: 0 0 3px #fff, 0 0 3px #fff; }
.tot { margin-left: 0.5rem; font-size: 0.85rem; white-space: nowrap; color: #222; }
.launch { position: absolute; top: -0.35rem; bottom: -0.35rem; width: 0; border-left: 2px solid #222; }
.unit { margin: 0.6rem 0 0; font-size: 0.85rem; color: #666; }
.lg { margin-bottom: 0.2rem; }
.dots { margin: 0; padding-left: 1.2rem; }
.cards { margin-top: 1.25rem; }
.cards details { border-bottom: 1px solid #f0e8e4; }
.cards summary { padding: 0.75rem 0; font-weight: 600; color: #222; cursor: pointer; }
.cards dl { display: grid; grid-template-columns: 4rem 1fr; margin: 0; font-size: 0.93rem; }
.cards dt, .cards dd { margin: 0; padding: 0.35rem 0; border-bottom: 1px solid #f0e8e4; }
.cards dt { font-weight: 600; color: #c53a18; }
button:focus-visible { outline: 2px solid #2f3a4a; outline-offset: 2px; }
@media (max-width: 700px) {
  .chart { padding: 0.6rem 0.7rem; }
  .axis { margin-left: 0; }
  .row { display: block; padding: 0.35rem 0; }
  .nm { display: block; padding: 0 0 0.15rem; }
  .tot { position: absolute; right: 0; top: -1.4rem; }
}
</style>
