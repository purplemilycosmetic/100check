<!-- 首頁：常見違規關鍵字文字雲（資料與排版由 scripts/build-common-violations.mjs 產生） -->
<template>
  <div>
    <svg v-for="c in clouds" :key="c.cls" :class="['cloud', c.cls]" :viewBox="`0 0 ${c.data.width} ${c.data.height}`" role="img" :aria-label="label">
      <text
        v-for="t in c.data.items" :key="t.i"
        :class="'l' + words[t.i].level" :font-size="t.size"
        :transform="`translate(${t.x} ${t.y})${t.rotate ? ' rotate(-90)' : ''}`"
      ><title>{{ words[t.i].name }}：{{ words[t.i].cases }} 件</title>{{ words[t.i].name }}</text>
    </svg>
    <p class="legend"><span class="l5">極高風險</span><span class="l4">高風險</span><span class="l3">中風險</span></p>
  </div>
</template>

<script setup>
import { commonViolations as words, cloudWide, cloudNarrow } from '@/data/commonViolations'
const clouds = [{ cls: 'wide', data: cloudWide }, { cls: 'narrow', data: cloudNarrow }]
const label = '常見違規關鍵字與裁罰件數：' + words.map((w) => `${w.name} ${w.cases} 件`).join('、')
</script>

<style scoped>
.cloud { display: block; width: 100%; height: auto; }
.narrow { display: none; }
text { font-family: 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif; font-weight: 800; text-anchor: middle; dominant-baseline: central; }
.l5 { fill: #c0261c; color: #c0261c; }
.l4 { fill: #e0641a; color: #b84a0c; }
.l3, .l2, .l1 { fill: #a87408; color: #856000; }
.legend { display: flex; justify-content: center; gap: 1.5rem; margin: 1.25rem 0 0; font-size: 0.875rem; font-weight: 700; }
.legend span::before { content: ''; display: inline-block; width: 0.7em; height: 0.7em; margin-right: 0.4em; border-radius: 50%; background: currentColor; }
@media (max-width: 600px) {
  .wide { display: none; }
  .narrow { display: block; }
}
</style>
