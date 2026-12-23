<!-- 首頁：常見違規關鍵字（資料由 scripts/build-common-violations.mjs 統計） -->
<template>
  <section class="cv">
    <h2>｜常見違規關鍵字</h2>
    <p class="lead">統計臺北市衛生局 {{ period }}公告的 {{ totalCases }} 件裁罰，數字是出現該詞的案件數。</p>
    <ul class="words">
      <li v-for="w in commonViolations" :key="w.name" :class="'l' + w.level" :style="{ fontSize: size(w.cases) }">
        {{ w.name }}<small>{{ w.cases }}</small>
      </li>
    </ul>
    <p class="legend"><span class="l5">極高：涉及醫療效能</span><span class="l4">高：影響生理機能</span><span class="l3">中：誇大或需佐證</span></p>
    <router-link to="/ai-audit" class="cta">檢查我的文案有沒有這些詞</router-link>
  </section>
</template>

<script setup>
import { commonViolations, period, totalCases } from '@/data/commonViolations'
const max = Math.max(...commonViolations.map((w) => w.cases))
const size = (n) => `calc(0.875rem + ${((n / max) * 0.75).toFixed(2)}rem)`
</script>

<style scoped>
.cv { max-width: 62rem; margin: 2.5rem auto; padding: 0 1rem; box-sizing: border-box; }
h2 { color: #ff5733; font-size: 1.75rem; letter-spacing: 0.125rem; margin: 0 0 0.4rem; }
.lead { color: #555; margin: 0 0 1rem; line-height: 1.6; }
.words { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0.5rem; }
.words li { padding: 0.25em 0.65em; border-radius: 0.4rem; font-weight: 700; line-height: 1.35; white-space: nowrap; }
small { margin-left: 0.4em; font-size: 0.75rem; font-weight: 400; }
.l5 { background: #c62828; color: #fff; }
.l4 { background: #ffd9cc; color: #8f2310; }
.l3, .l2, .l1 { background: #fff0cc; color: #6b4a00; }
.legend { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; margin: 1rem 0; font-size: 0.8125rem; }
.legend span { padding: 0.15rem 0.6rem; border-radius: 0.3rem; }
.cta { display: inline-block; padding: 0.6rem 1.25rem; border-radius: 0.3125rem; background: #ff5733; color: #fff; text-decoration: none; }
@media (max-width: 600px) {
  .cv { margin: 1.75rem auto; padding: 0; }
  h2 { font-size: 1.15rem; letter-spacing: 0; }
  .lead { font-size: 0.875rem; }
  .words { gap: 0.4rem; }
}
</style>
