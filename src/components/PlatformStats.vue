<!-- 首頁：各平台裁罰統計（資料每週自動更新，來自 penalty_platform_stats） -->
<template>
  <section v-if="rows.length" class="stats">
    <h2>｜哪些平台的廣告最常被罰？</h2>
    <p class="lead">點平台名稱，可以看被罰的廣告內容、罰鍰和網址。</p>
    <div class="scroll">
      <table>
        <thead>
          <tr>
            <th scope="col">刊播平台</th>
            <th scope="col" class="num">2024 年起</th>
            <th scope="col" class="num">2012 年起累計</th>
            <th scope="col" class="num">常見罰鍰</th>
            <th scope="col" class="num">罰鍰範圍</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in shown" :key="r.platform">
            <th scope="row"><router-link :to="{ path: '/penalty-search', query: { platform: r.platform } }">{{ r.platform }}</router-link></th>
            <td class="num"><span class="bar" :style="{ width: (r.recent / max) * 100 + '%' }"></span><b>{{ r.recent.toLocaleString() }}</b> 件</td>
            <td class="num">{{ r.total.toLocaleString() }} 件</td>
            <td class="num">{{ r.fine_median ? wan(r.fine_median) + ' 萬' : '—' }}</td>
            <td class="num">{{ r.fine_median ? (r.fine_min === r.fine_max ? wan(r.fine_min) : `${wan(r.fine_min)}～${wan(r.fine_max)}`) + ' 萬' : '—' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <button v-if="rows.length > TOP" type="button" class="more" @click="all = !all">{{ all ? '只看前 10 名' : `看全部 ${rows.length} 個平台` }}</button>
    <p class="note">件數：食藥署開放資料（全國），不含輔導結案與未違規結案；同一則廣告刊在多個平台時各計一件。罰鍰：食藥署資料未提供金額，依臺北市衛生局 113 年 4 月至 115 年 11 月公告的 423 件計算，「常見罰鍰」為中位數；標示「—」代表這批公告中沒有該平台的案件。</p>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { supabase } from '@/supabaseClient'
const TOP = 10
const rows = ref([])
const all = ref(false)
const shown = computed(() => (all.value ? rows.value : rows.value.slice(0, TOP)))
const max = computed(() => Math.max(1, ...rows.value.map((r) => r.recent)))
const wan = (n) => (Number(n) / 10000).toLocaleString('zh-TW', { maximumFractionDigits: 1 })
onMounted(async () => {
  const { data, error } = await supabase.from('penalty_platform_stats').select('*').order('recent', { ascending: false }).order('total', { ascending: false })
  if (error) { console.error('平台統計載入失敗:', error); return }
  rows.value = data
})
</script>

<style scoped>
.stats { max-width: 62rem; margin: 2.5rem auto; padding: 0 1rem; box-sizing: border-box; }
h2 { color: #ff5733; font-size: 1.75rem; letter-spacing: 0.125rem; margin: 0 0 0.4rem; }
.lead { color: #555; margin: 0 0 1rem; }
.scroll { overflow-x: auto; border: 1px solid #ffd2c4; border-radius: 0.625rem; }
table { width: 100%; border-collapse: collapse; background: #fff; font-size: 1rem; font-variant-numeric: tabular-nums; }
thead th { background: #fff1ec; color: #8f2f17; font-size: 0.9rem; white-space: nowrap; }
th, td { padding: 0.65rem 0.9rem; text-align: left; border-bottom: 1px solid #f5e3dc; }
tbody tr:last-child > * { border-bottom: none; }
tbody tr:hover { background: #fffaf8; }
tbody th { font-weight: 700; }
tbody th a { color: #c43d1e; }
.num { text-align: right; white-space: nowrap; }
td.num { position: relative; }
.bar { position: absolute; right: 0; bottom: 0; height: 3px; background: #ff7a1f; }
.more { margin-top: 0.8rem; padding: 0.45rem 1.2rem; border: 1px solid #e04e2d; border-radius: 999px; background: #fff; color: #c43d1e; font: inherit; cursor: pointer; }
.note { margin: 0.8rem 0 0; color: #666; font-size: 0.82rem; line-height: 1.7; text-align: left; }
@media (max-width: 600px) {
  .stats { padding: 0; margin: 1.75rem auto; }
  h2 { font-size: 1.15rem; letter-spacing: 0; }
  table { font-size: 0.8125rem; }
  thead th { font-size: 0.78rem; }
  th, td { padding: 0.55rem 0.6rem; }
  /* 小螢幕隱藏累計欄，讓罰鍰不用左右滑就看得到 */
  tr > :nth-child(3) { display: none; }
  th, td { padding: 0.55rem 0.4rem; }
}
</style>
