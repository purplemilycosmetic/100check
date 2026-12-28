<!-- 比較：每格只放幾個字，點一列才展開說明與條文 -->
<template>
  <div>
    <p class="sub">{{ L('橘色是比較麻煩的，綠色是比較輕鬆的。點任一列看說明和條文。', 'Orange means more work, green means less. Select a row for details and sources.') }}</p>
    <div class="grid head" aria-hidden="true"><span></span><b v-for="r in regions" :key="r.id">{{ r.name }}</b></div>
    <section v-for="g in MATRIX" :key="g.g.en">
      <h2>{{ g.g[lang] }}</h2>
      <div v-for="row in g.rows" :key="row.key" class="item">
        <button type="button" class="grid" :aria-expanded="open === row.key" @click="open = open === row.key ? '' : row.key">
          <strong>{{ row[lang] }}</strong>
          <span v-for="r in regions" :key="r.id" class="cell" :class="row[r.id][0]"><i>{{ r.name }}</i>{{ row[r.id][1][lang] }}</span>
        </button>
        <div v-if="open === row.key" class="detail">
          <p class="diff">{{ DIFFS[row.key][lang] }}</p>
          <dl><template v-for="r in regions" :key="r.id"><dt>{{ r.name }}</dt><dd>{{ r.compare[row.key] }} <small>{{ cite(r.id, row.key, lang) }}</small></dd></template></dl>
        </div>
      </div>
    </section>

    <section>
      <h2>{{ L('同一句文案，哪裡能用', 'One claim, where it works') }}</h2>
      <p class="sub">{{ L('✓ 可用　△ 有條件　✕ 不可用。方向判斷，不是官方認定。', '✓ fine  △ conditional  ✕ not allowed. A guide, not an official ruling.') }}</p>
      <div v-for="c in claims" :key="c.claim" class="item">
        <button type="button" class="grid" :aria-expanded="open === c.claim" @click="open = open === c.claim ? '' : c.claim">
          <strong>{{ c.claim }}</strong>
          <span v-for="r in regions" :key="r.id" class="cell mark" :class="{ ok: 'go', warn: 'mid', no: 'stop' }[c[r.id].r]"><i>{{ r.name }}</i><span :aria-label="V[c[r.id].r][lang]">{{ { ok: '✓', warn: '△', no: '✕' }[c[r.id].r] }}</span></span>
        </button>
        <div v-if="open === c.claim" class="detail"><dl><template v-for="r in regions" :key="r.id"><dt>{{ r.name }}</dt><dd>{{ c[r.id].t }}</dd></template></dl></div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { MATRIX } from '@/data/glance'
import { DIFFS } from '@/data/en/common'
import { cite } from '@/data/regulations-i18n'

const props = defineProps({ lang: String, regions: Array, claims: Array })
const L = (zh, en) => (props.lang === 'en' ? en : zh)
const V = { ok: { zh: '可用', en: 'Fine' }, warn: { zh: '有條件', en: 'Conditional' }, no: { zh: '不可用', en: 'Not allowed' } }
const open = ref('')
</script>

<style scoped>
h2 { font-size: 1.25rem; color: #222; margin: 2rem 0 0.5rem; }
.sub { margin: 0 0 0.8rem; color: #555; }
.grid { display: grid; grid-template-columns: 10rem repeat(6, minmax(0, 1fr)); gap: 0.35rem; align-items: stretch; width: 100%; box-sizing: border-box; }
.head { position: sticky; top: 7.3rem; z-index: 2; background: #fff; padding: 0.5rem 0; text-align: center; color: #222; border-bottom: 1px solid #e6dcd7; }
button.grid { border: 0; background: none; padding: 0.3rem 0; font: inherit; text-align: left; cursor: pointer; }
button strong { align-self: center; color: #222; font-size: 0.97rem; line-height: 1.4; }
button:hover strong { color: #c53a18; }
button:focus-visible { outline: 2px solid #2f3a4a; }
.cell { display: flex; align-items: center; justify-content: center; text-align: center; min-height: 2.8rem; padding: 0.3rem; border-radius: 6px; background: #f3f4f6; color: #222; font-size: 0.92rem; line-height: 1.35; box-sizing: border-box; }
.cell.warn { background: #ffe1d3; }
.cell.go { background: #dff1e1; }
.cell.mid { background: #fdf0cf; }
.cell.stop { background: #fbd5cf; }
.cell i { display: none; }
.mark { font-size: 1.15rem; font-weight: 700; }
.detail { padding: 0.6rem 0 1.2rem; }
.diff { margin: 0 0 0.6rem; font-weight: 600; color: #222; }
dl { display: grid; grid-template-columns: 5rem 1fr; margin: 0; }
dt, dd { margin: 0; padding: 0.4rem 0; border-top: 1px solid #f0e8e4; }
dt { font-weight: 700; color: #c53a18; }
small { color: #6a6a6a; }
@media (max-width: 1024px) and (min-width: 701px) { .head { top: 6.8rem; } .grid { grid-template-columns: 7.5rem repeat(6, minmax(0, 1fr)); } .cell { font-size: 0.82rem; } }
@media (max-width: 700px) {
  .head { display: none; }
  button.grid { grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 0.6rem 0; }
  button strong { grid-column: 1 / -1; font-size: 1.05rem; }
  .cell { flex-direction: column; }
  .cell i { display: block; font-style: normal; font-size: 0.78rem; font-weight: 400; color: #555; }
}
</style>
