<!-- 文章封面：有 cover_image 就用圖片；沒有（或圖片壞掉）就依標題主題自動畫一張插圖 -->
<template>
  <img v-if="url && !failed" :src="url" alt="" loading="lazy" class="cover" @error="failed = true" />
  <svg v-else class="cover" viewBox="0 0 320 180" aria-hidden="true" :style="{ '--bg': tone[0], '--soft': tone[1], '--ink': tone[2], '--pop': tone[3] }">
    <rect width="320" height="180" class="bg" />
    <circle cx="232" cy="92" r="70" class="soft" />

    <g v-if="topic.scene === 'cell'">
      <circle cx="230" cy="92" r="38" class="pop" /><circle cx="230" cy="92" r="26" class="white" /><circle cx="223" cy="86" r="9" class="ink" /><circle cx="239" cy="101" r="5" class="ink" />
      <circle cx="180" cy="56" r="12" class="pop" /><circle cx="180" cy="56" r="6" class="white" /><circle cx="286" cy="58" r="15" class="ink" /><circle cx="286" cy="58" r="8" class="white" />
      <circle cx="279" cy="134" r="11" class="pop" /><circle cx="279" cy="134" r="5" class="white" /><circle cx="184" cy="132" r="8" class="ink" />
    </g>
    <g v-else-if="topic.scene === 'hair'">
      <path d="M168 112q64-26 128 0v44H168z" class="pop" />
      <path d="M190 104q-10-34 6-60M212 98q-8-38 8-68M234 97q0-40 16-66M256 99q4-32 20-54M276 105q6-22 16-34" class="line ink-s" stroke-width="5" />
      <circle cx="190" cy="118" r="6" class="ink" /><circle cx="212" cy="113" r="6" class="ink" /><circle cx="234" cy="111" r="6" class="ink" /><circle cx="256" cy="113" r="6" class="ink" /><circle cx="276" cy="118" r="6" class="ink" />
    </g>
    <g v-else-if="topic.scene === 'tv'">
      <path d="M214 44l18 18 20-22" class="line ink-s" stroke-width="4" />
      <rect x="172" y="60" width="122" height="78" rx="10" class="ink" /><rect x="180" y="68" width="106" height="62" rx="5" class="white" />
      <rect x="194" y="84" width="20" height="40" rx="4" class="pop" /><rect x="199" y="75" width="10" height="9" class="ink" />
      <path d="M228 84h46M228 97h34" class="line ink-s" stroke-width="5" /><rect x="228" y="108" width="40" height="14" rx="7" class="pop" /><path d="M200 138l-8 14M266 138l8 14" class="line ink-s" stroke-width="5" />
    </g>
    <g v-else-if="topic.scene === 'lab'">
      <ellipse cx="214" cy="120" rx="50" ry="22" class="ink" /><ellipse cx="214" cy="114" rx="50" ry="22" class="white" /><ellipse cx="214" cy="114" rx="41" ry="16" class="pop" />
      <circle cx="198" cy="111" r="5" class="white" /><circle cx="216" cy="119" r="4" class="white" /><circle cx="231" cy="109" r="6" class="white" />
      <path d="M262 40h22M266 40v64a7 7 0 0 0 14 0V40" class="white line ink-s" stroke-width="4" /><path d="M268 74h10v30a5 5 0 0 1-10 0z" class="pop" />
    </g>
    <g v-else-if="topic.scene === 'folder'">
      <path d="M172 58h40l10 12h66v74H172z" class="ink" /><rect x="186" y="46" width="78" height="86" rx="4" class="white" /><path d="M198 64h40M198 78h54M198 92h54" class="line ink-s" stroke-width="4" />
      <path d="M172 104h116l-8 42H180z" class="pop" />
      <circle cx="284" cy="54" r="19" class="pop" stroke="#fff" stroke-width="4" /><path d="M284 43v13M284 63.500v.5" class="line white-s" stroke-width="5" />
    </g>
    <g v-else-if="topic.scene === 'bottle'">
      <rect x="196" y="72" width="54" height="72" rx="9" class="white" /><rect x="196" y="100" width="54" height="44" rx="9" class="pop" /><rect x="212" y="56" width="22" height="16" class="ink" /><rect x="206" y="42" width="34" height="14" rx="4" class="ink" />
      <circle cx="184" cy="48" r="4" class="pop" /><circle cx="172" cy="38" r="3" class="ink" /><circle cx="174" cy="58" r="3" class="ink" />
      <circle cx="276" cy="112" r="22" class="white" stroke-width="7" :stroke="tone[2]" /><path d="M262 126l28-28" class="line ink-s" stroke-width="7" />
    </g>
    <g v-else-if="topic.scene === 'globe'">
      <circle cx="230" cy="90" r="46" class="white" stroke-width="5" :stroke="tone[2]" /><path d="M230 44c-30 28-30 64 0 92M230 44c30 28 30 64 0 92M184 90h92M192 66h76M192 114h76" class="line ink-s" stroke-width="4" />
      <path d="M284 38a17 17 0 0 0-17 17c0 13 17 28 17 28s17-15 17-28a17 17 0 0 0-17-17z" class="pop" /><circle cx="284" cy="55" r="6" class="white" />
    </g>
    <g v-else-if="topic.scene === 'parcel'">
      <path d="M176 74l54-22 54 22v56l-54 22-54-22z" class="pop" /><path d="M176 74l54 22v56l-54-22z" class="ink" /><path d="M203 63l54 22v20" class="line white-s" stroke-width="7" />
      <path d="M252 118l20-8M252 130l20-8" class="line white-s" stroke-width="4" />
    </g>
    <g v-else-if="topic.scene === 'tube'">
      <path d="M176 60h14l74 14v36l-74 14h-14z" class="white" /><path d="M200 62l64 12v36l-64 12z" class="pop" /><rect x="264" y="80" width="20" height="24" rx="3" class="ink" /><path d="M214 84h34M214 97h24" class="line white-s" stroke-width="5" />
      <path d="M186 146h96" class="line ink-s" stroke-width="8" /><path d="M250 136h32" class="line white-s" stroke-width="10" />
    </g>
    <g v-else-if="topic.scene === 'factory'">
      <path d="M170 146V92l34 18V92l34 18V92l34 18V50h20v96z" class="ink" /><rect x="184" y="120" width="16" height="14" class="white" /><rect x="212" y="120" width="16" height="14" class="white" /><rect x="240" y="120" width="16" height="14" class="white" />
      <circle cx="264" cy="40" r="7" class="white" /><circle cx="250" cy="30" r="5" class="white" />
      <circle cx="196" cy="62" r="21" class="pop" stroke="#fff" stroke-width="4" /><path d="M187 62l7 7 12-13" class="line white-s" stroke-width="5" />
    </g>
    <g v-else>
      <rect x="178" y="42" width="72" height="98" rx="7" class="white" /><path d="M192 62h44M192 78h44M192 94h26" class="line ink-s" stroke-width="5" />
      <circle cx="256" cy="98" r="26" class="soft" stroke-width="8" :stroke="tone[3]" /><path d="M275 117l20 20" class="line pop-s" stroke-width="10" />
    </g>

    <rect x="22" y="48" width="28" height="5" rx="2.500" class="pop" />
    <text x="22" :y="86 + i * 32" v-for="(l, i) in topic.label" :key="l" class="label">{{ l }}</text>
  </svg>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({ article: { type: Object, required: true } })
const failed = ref(false)
const url = computed(() => (props.article.cover_image || '').trim())
watch(url, () => { failed.value = false })

// 取標題中「最早出現」的主題
const TOPICS = [
  { re: /外泌體|幹細胞|細胞/, scene: 'cell', label: ['外泌體', '宣稱紅線'] },
  { re: /育髮|生髮|落髮|掉髮/, scene: 'hair', label: ['育髮宣稱', '裁罰解析'] },
  { re: /電視購物|直播|購物台/, scene: 'tv', label: ['電視購物', '違規重罰'] },
  { re: /微生物|防腐|安定性/, scene: 'lab', label: ['微生物與', '安定性'] },
  { re: /檢驗|檢測/, scene: 'lab', label: ['原料檢驗', '合規警訊'] },
  { re: /PIF/, scene: 'folder', label: ['PIF 建檔', '重點整理'] },
  { re: /香氛|香精|染劑|禁用成分/, scene: 'bottle', label: ['禁用成分', '國際警訊'] },
  { re: /美國|FDA|歐盟|泰國|日本|MoCRA/, scene: 'globe', label: ['國際法規', '最新動態'] },
  { re: /平行輸入|代購|轉售/, scene: 'parcel', label: ['平行輸入', '合規重點'] },
  { re: /牙膏|漱口水|標示/, scene: 'tube', label: ['登錄與標示', '必備防線'] },
  { re: /GMP|製造/, scene: 'factory', label: ['化粧品', 'GMP 時代'] },
  { re: /裁罰|廣告|宣稱/, scene: 'ad', label: ['廣告裁罰', '重點整理'] },
]
const topic = computed(() => {
  const title = props.article.title || ''
  const hit = TOPICS.map((t) => ({ t, at: title.search(t.re) })).filter((x) => x.at >= 0).sort((a, b) => a.at - b.at)[0]
  return hit ? hit.t : { scene: 'ad', label: ['化粧品', '法規週報'] }
})

// 底色、圓形、深色、重點色；依文章 id 輪替，相鄰文章不同色
const TONES = [
  ['#ffe6dc', '#ffcdbb', '#3b2420', '#e8481f'],
  ['#dfeeee', '#bfdedd', '#17403f', '#e8601f'],
  ['#fff0cf', '#ffdf9e', '#43300c', '#d9541a'],
  ['#e4e9f4', '#c8d3ea', '#1d2d50', '#ee6a24'],
]
const tone = computed(() => TONES[(Number(props.article.id) || 0) % TONES.length])
</script>

<style scoped>
.cover { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
.bg { fill: var(--bg); }
.soft { fill: var(--soft); }
.ink { fill: var(--ink); }
.pop { fill: var(--pop); }
.white { fill: #fff; }
.line { stroke-linecap: round; stroke-linejoin: round; }
.line:not(.white) { fill: none; }
.ink-s { stroke: var(--ink); }
.pop-s { stroke: var(--pop); }
.white-s { stroke: #fff; }
.label { fill: var(--ink); font: 800 24px 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif; }
</style>
