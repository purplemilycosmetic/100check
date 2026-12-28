<!-- 單一市場：結論 → 重點數字 → 步驟 → 廣告能不能說 → 近期變動；完整條文收合在最下面 -->
<template>
  <div>
    <nav class="mk" :aria-label="L('選擇市場', 'Choose a market')">
      <router-link v-for="r in regions" :key="r.id" :to="{ path: path(r.id), query: $route.query }">{{ r.name }}</router-link>
    </nav>
    <TypePicker :model-value="type" :lang="lang" @update:model-value="$emit('type', $event)" />

    <section class="verdict" :class="now[0]">
      <em>{{ LEVELS[now[0]][lang] }}</em>
      <p>{{ now[1][lang] }}</p>
    </section>

    <dl class="facts">
      <div v-for="f in facts" :key="f.k"><dt>{{ f.k }}</dt><dd>{{ f.v }}</dd></div>
    </dl>
    <p class="warnline"><b>{{ L('最容易踩雷：', 'Biggest trap: ') }}</b>{{ g.trap[lang] }}</p>

    <h2>{{ L('照這個順序做', 'Do it in this order') }}</h2>
    <p v-if="now[0] === 'stop'" class="warnline left">{{ L('以下是一般化妝品的步驟。當藥品管的產品要改走藥品工廠登記、藥品列名與藥品標籤。', 'These steps are for ordinary cosmetics. Drug products follow drug establishment registration, drug listing and drug labelling instead.') }}</p>
    <ol class="steps">
      <li v-for="(s, i) in region.checklist.listing" :key="s.t">
        <details><summary><i>{{ i + 1 }}</i>{{ s.t }}</summary><p>{{ s.d }} <router-link v-if="s.to" :to="s.to">{{ L('使用工具', 'Open tool (Chinese)') }} →</router-link></p></details>
      </li>
    </ol>

    <h2>{{ L('廣告可以怎麼說', 'What your ads can say') }}</h2>
    <div class="say">
      <div class="ok"><h3>✓ {{ L('可以', 'Fine') }}</h3><ul><li v-for="x in g.can" :key="x.en">{{ x[lang] }}</li></ul></div>
      <div class="no"><h3>✕ {{ L('不行', 'Not allowed') }}</h3><ul><li v-for="x in g.cannot" :key="x.en">{{ x[lang] }}</li></ul></div>
    </div>
    <p class="small">{{ L('以上是方向，實際仍看整體廣告與佐證資料。', 'A general guide; the whole ad and your evidence decide.') }}</p>

    <h2>{{ L('標籤上要有', 'On the label') }}</h2>
    <ul class="chips"><li v-for="x in labels" :key="x">{{ x }}</li></ul>

    <h2>{{ L('最近的變動', 'Recent changes') }}</h2>
    <ul class="news"><li v-for="n in region.notices" :key="n.text"><b>{{ n.tag }}</b>{{ n.text }}</li></ul>

    <template v-if="region.countries">
      <h2>{{ L('各國通報條件', 'Country by country') }}</h2>
      <ul class="ctry">
        <li v-for="c in region.countries" :key="c.n"><h3>{{ c.n }} <small>{{ c.a }}</small></h3><p><b>{{ c.v }}</b>{{ L('有效', ' validity') }}</p><p>{{ c.t }}</p><p>{{ c.f }}</p><p>{{ c.o }}</p></li>
      </ul>
      <p class="small">{{ L('＊為業界整理的資料，未取得官方來源。', '* From industry sources, without an official source.') }}</p>
    </template>

    <h2>{{ L('需要細節時再看', 'When you need the details') }}</h2>
    <details v-for="s in region.sections" :key="s.title" class="more">
      <summary>{{ s.title }}</summary>
      <ul><li v-for="p in s.points" :key="p">{{ p }}</li></ul>
      <router-link v-if="s.link" :to="s.link.to">{{ s.link.label }} →</router-link>
    </details>
    <details class="more">
      <summary>{{ L('法規原文與官方連結', 'Laws and official links') }}</summary>
      <ul class="links"><li v-for="l in region.links" :key="l.url"><a :href="l.url" target="_blank" rel="noopener noreferrer">{{ l.name }} ↗</a> {{ l.note }}</li></ul>
    </details>
    <p class="small">{{ L('主管機關：', 'Authority: ') }}{{ region.authority }}｜{{ L('最後更新：', 'Last updated: ') }}{{ region.checked }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import TypePicker from './RegTypePicker.vue'
import { GLANCE, LEVELS, MATRIX } from '@/data/glance'
import { PRODUCT } from '@/data/timelines'

const props = defineProps({ lang: String, regions: Array, region: Object, type: String, path: Function })
defineEmits(['type'])
const L = (zh, en) => (props.lang === 'en' ? en : zh)
const g = computed(() => GLANCE[props.region.id])
const now = computed(() => g.value.types[props.type])
const cell = (key) => MATRIX.flatMap((x) => x.rows).find((r) => r.key === key)[props.region.id][1][props.lang]
const facts = computed(() => [
  { k: L('大約要多久', 'Time to launch'), v: `${PRODUCT[props.region.id][props.type].seg.reduce((a, b) => a + b, 0)} ${L('週', 'weeks')}` },
  { k: L('當地公司', 'Local company'), v: cell('who') },
  { k: L('產品檔案', 'Product file'), v: cell('pif') },
  { k: L('更新', 'Renewal'), v: cell('valid') },
])
const labels = computed(() => props.region.compare.label.split(/[、,，]\s*/).map((x) => x.trim().replace(/^./, (a) => a.toUpperCase())))
</script>

<style scoped>
h2 { font-size: 1.3rem; color: #222; margin: 2.4rem 0 0.9rem; }
.mk { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.3rem 1.4rem; margin-bottom: 1.1rem; }
.mk a { color: #555; text-decoration: none; padding: 0.3rem 0; font-size: 1.05rem; }
.mk a.router-link-active { color: #222; font-weight: 700; border-bottom: 3px solid #ff5733; }
.verdict { margin: 1.4rem 0 1rem; padding: 1.4rem 1.5rem; border-radius: 12px; background: #eef7ef; text-align: center; }
.verdict.warn { background: #fdf3da; }
.verdict.stop { background: #fde8e4; }
.verdict em { font-style: normal; font-weight: 700; padding: 0.2rem 0.8rem; border-radius: 99px; background: #1f6b2b; color: #fff; }
.verdict.warn em { background: #7a5200; }
.verdict.stop em { background: #a61f14; }
.verdict p { margin: 0.8rem 0 0; font-size: 1.35rem; font-weight: 700; color: #222; line-height: 1.45; }
.facts { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.5rem 1rem; margin: 0; text-align: center; }
.facts dt { color: #666; font-size: 0.9rem; }
.facts dd { margin: 0.1rem 0 0; font-size: 1.15rem; font-weight: 700; color: #222; }
.warnline { text-align: center; margin: 1.2rem 0 0; }
.warnline.left { text-align: left; margin: 0 0 0.8rem; padding: 0.7rem 1rem; background: #fde8e4; border-radius: 8px; }
.warnline b { color: #a61f14; }
.steps { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 2rem; }
.steps li { border-bottom: 1px solid #f0e8e4; }
summary { cursor: pointer; padding: 0.75rem 0; font-weight: 600; color: #222; }
.steps summary { list-style: none; display: flex; align-items: center; gap: 0.75rem; }
.steps summary::-webkit-details-marker { display: none; }
.steps i { flex: none; width: 1.8rem; height: 1.8rem; line-height: 1.8rem; text-align: center; border-radius: 50%; background: #d9431f; color: #fff; font-style: normal; font-size: 0.9rem; }
.steps p { margin: 0 0 0.8rem 2.55rem; color: #555; }
a { color: #c53a18; }
.say { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.say > div { border-radius: 12px; padding: 1rem 1.25rem; background: #eef7ef; }
.say .no { background: #fde8e4; }
.say h3 { margin: 0 0 0.4rem; font-size: 1.1rem; color: #1f6b2b; }
.say .no h3 { color: #a61f14; }
.say ul { list-style: none; margin: 0; padding: 0; }
.say li { padding: 0.3rem 0; color: #222; }
.chips { list-style: none; display: flex; flex-wrap: wrap; gap: 0.5rem; padding: 0; margin: 0; }
.chips li { padding: 0.35rem 0.9rem; border-radius: 99px; background: #f3f4f6; color: #222; }
.news { list-style: none; padding: 0; margin: 0; }
.news li { padding: 0.65rem 0; border-bottom: 1px solid #f0e8e4; }
.news b { display: block; color: #c53a18; }
.ctry { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.2rem 1.5rem; }
.ctry h3 { margin: 0 0 0.2rem; font-size: 1.05rem; color: #222; }
.ctry small { color: #666; font-weight: 400; }
.ctry p { margin: 0.1rem 0; font-size: 0.93rem; }
.more { border-bottom: 1px solid #f0e8e4; }
.more ul { margin: 0 0 0.9rem; padding-left: 1.3rem; }
.more li { margin-bottom: 0.35rem; }
.more > a { display: inline-block; margin-bottom: 0.9rem; }
.small { color: #666; font-size: 0.88rem; }
@media (max-width: 700px) {
  .facts { grid-template-columns: 1fr 1fr; gap: 1rem; }
  .steps, .say, .ctry { grid-template-columns: 1fr; }
  .verdict p { font-size: 1.15rem; }
}
</style>
