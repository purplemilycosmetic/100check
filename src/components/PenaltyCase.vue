<!-- 單筆裁罰：罰鍰、違規內容、公告載明的廣告網址 -->
<template>
  <div class="case">
    <div class="case-top">
      <span class="date">{{ c.decision_date || '日期未載明' }}</span>
      <b class="product">{{ c.product || '（未載明產品）' }}</b>
      <span v-if="c.fine" class="fine">罰 {{ (c.fine / 10000).toLocaleString() }} 萬元</span>
      <span class="src">{{ c.source === '食藥署開放資料' ? '食藥署開放資料' : '臺北市衛生局公告' }}</span>
    </div>
    <dl>
      <template v-if="showCompany"><dt>受處分人</dt><dd>{{ c.company }}</dd></template>
      <template v-if="c.authority"><dt>處分機關</dt><dd>{{ c.authority }}</dd></template>
      <template v-if="c.law_ref"><dt>處分法條</dt><dd>{{ c.law_ref }}</dd></template>
      <template v-if="c.penalty"><dt>處分結果</dt><dd>{{ c.penalty }}</dd></template>
      <template v-if="c.platforms?.length"><dt>刊播平台</dt><dd>{{ c.platforms.join('、') }}<span v-if="detail" class="muted">（{{ detail }}）</span></dd></template>
      <template v-if="urls.length">
        <dt>廣告網址</dt>
        <dd>
          <ul class="urls">
            <li v-for="u in urls" :key="u">
              <a :href="u" target="_blank" rel="noopener noreferrer nofollow">{{ label(u) }} ↗</a>
              <a class="archive" :href="`https://web.archive.org/web/${stamp}/${u}`" target="_blank" rel="noopener noreferrer nofollow">歷史存檔</a>
            </li>
          </ul>
          <span class="muted">被罰後廣告可能已修改或下架，目前頁面不一定是當時的內容。</span>
        </dd>
      </template>
      <template v-if="c.violation">
        <dt>違規內容</dt>
        <dd class="viol">
          {{ open || !long ? c.violation : c.violation.slice(0, 180) + '…' }}
          <button v-if="long" type="button" @click="open = !open">{{ open ? '收合' : '看完整內容' }}</button>
        </dd>
      </template>
    </dl>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
const props = defineProps({ c: { type: Object, required: true }, showCompany: Boolean })
const open = ref(false)
const long = computed(() => (props.c.violation || '').length > 220)
// 只接受 http(s) 連結
const urls = computed(() => (props.c.ad_urls || '').split('\n').filter((u) => /^https?:\/\//i.test(u)))
const detail = computed(() => {
  const name = (props.c.ad_source || '').split('・').slice(1).join('・')
  return !name || /^https?:/.test(name) ? '' : name.length > 40 ? name.slice(0, 40) + '…' : name
})
const stamp = computed(() => (props.c.decision_date || '').replace(/-/g, '') || '2')
function label(u) {
  let s = u.replace(/^https?:\/\/(www\.)?/i, '')
  try { s = decodeURIComponent(s) } catch { /* 編碼不完整時顯示原網址 */ }
  s = s.replace(/[?#].*$/, '')
  return s.length > 60 ? s.slice(0, 60) + '…' : s
}
</script>

<style scoped>
.case { border-left: 3px solid #ffb39e; padding: 0.5rem 0 0.5rem 0.8rem; margin: 0.6rem 0; text-align: left; }
.case-top { display: flex; gap: 0.6rem; align-items: baseline; flex-wrap: wrap; }
.date { font-family: ui-monospace, monospace; font-size: 0.85rem; color: #c43d1e; white-space: nowrap; }
.product { font-size: 0.98rem; }
.fine { background: #ffe5de; color: #b3261e; font-weight: 700; font-size: 0.85rem; border-radius: 4px; padding: 0 0.45rem; }
.src { font-size: 0.75rem; color: #666; background: #f3f3f3; border-radius: 4px; padding: 0 0.4rem; }
dl { display: grid; grid-template-columns: 5.5rem 1fr; gap: 0.2rem 0.6rem; margin: 0.4rem 0 0; font-size: 0.88rem; }
dt { color: #767676; }
dd { margin: 0; color: #444; min-width: 0; overflow-wrap: anywhere; line-height: 1.6; }
.viol { color: #b5481f; }
.viol button { border: none; background: none; color: #333; text-decoration: underline; cursor: pointer; font: inherit; padding: 0; }
.muted { color: #767676; font-size: 0.82rem; }
.urls { list-style: none; margin: 0; padding: 0; }
.urls a { color: #1a5fb4; }
.urls .archive { margin-left: 0.6rem; color: #666; font-size: 0.8rem; white-space: nowrap; }
@media (max-width: 640px) { dl { grid-template-columns: 1fr; } dt { margin-top: 0.3rem; } }
</style>
