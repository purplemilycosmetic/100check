<!-- 法規總覽：先選產品，六個市場直接給結論 -->
<template>
  <section>
    <h2 class="q">{{ L('你的產品是哪一種？', 'What are you selling?') }}</h2>
    <TypePicker :model-value="type" :lang="lang" @update:model-value="$emit('type', $event)" />
    <ul class="cards">
      <li v-for="r in regions" :key="r.id">
        <router-link :to="{ path: path(r.id), query: type === 'basic' ? {} : { type } }" class="card" :class="GLANCE[r.id].types[type][0]">
          <span class="top"><b>{{ r.name }}</b><em>{{ LEVELS[GLANCE[r.id].types[type][0]][lang] }}</em></span>
          <span class="say">{{ GLANCE[r.id].types[type][1][lang] }}</span>
          <span class="wk"><strong>{{ weeks(r.id) }}</strong> {{ L('週左右可上市', 'weeks to launch, roughly') }}</span>
          <span class="trap">{{ GLANCE[r.id].trap[lang] }}</span>
        </router-link>
      </li>
    </ul>
    <p class="note">{{ L('週數是規劃用的估計值，從配方定案算起。', 'Weeks are planning estimates, counted from the final formula.') }}</p>
  </section>
</template>

<script setup>
import TypePicker from './RegTypePicker.vue'
import { GLANCE, LEVELS } from '@/data/glance'
import { PRODUCT } from '@/data/timelines'

const props = defineProps({ lang: String, regions: Array, type: String, path: Function })
defineEmits(['type'])
const L = (zh, en) => (props.lang === 'en' ? en : zh)
const weeks = (id) => PRODUCT[id][props.type].seg.reduce((a, b) => a + b, 0)
</script>

<style scoped>
.q { text-align: center; font-size: 1.25rem; margin: 0.5rem 0 0.9rem; color: #222; }
.cards { list-style: none; padding: 0; margin: 1.5rem 0 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
.card { display: flex; flex-direction: column; gap: 0.55rem; height: 100%; box-sizing: border-box; padding: 1.1rem 1.2rem; border-radius: 12px; color: #222; text-decoration: none; background: #eef7ef; }
.card.warn { background: #fdf3da; }
.card.stop { background: #fde8e4; }
.card:hover { outline: 2px solid #d9431f; }
.top { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; }
.top b { font-size: 1.35rem; }
.top em { font-style: normal; font-weight: 700; font-size: 0.85rem; padding: 0.15rem 0.6rem; border-radius: 99px; background: #1f6b2b; color: #fff; white-space: nowrap; }
.warn .top em { background: #7a5200; }
.stop .top em { background: #a61f14; }
.say { font-size: 1.02rem; font-weight: 600; line-height: 1.5; }
.wk { font-size: 0.92rem; color: #444; }
.wk strong { font-size: 1.7rem; color: #222; }
.trap { margin-top: auto; font-size: 0.92rem; line-height: 1.55; color: #444; }
.note { color: #666; font-size: 0.88rem; text-align: center; }
@media (max-width: 860px) { .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 560px) { .cards { grid-template-columns: 1fr; } }
</style>
