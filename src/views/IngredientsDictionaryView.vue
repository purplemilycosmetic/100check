<template>
  <main class="dict-page">
    <section class="hero">
      <h1>保養品成分字典</h1>
      <p class="subtitle">查詢常見保養品成分的功效、原理與注意事項</p>
    </section>

    <div class="disclaimer-banner">
      ⚠️ 本頁內容由 AI 根據公開、廣為人知的保養品科學知識撰寫，<strong>非逐一查證之學術文獻整理</strong>，
      僅供初步了解參考，不能取代正式的成分安全評估或醫療建議。詳細資料、最新研究與個別產品的實際配方，
      請自行查閱驗證或諮詢專業人員。
    </div>

    <div class="rating-legend">
      <h3>⭐ 成分安心度說明</h3>
      <p class="legend-note">
        以下星級是 AI 綜合成分的安全性數據、致敏機率與爭議程度所給的參考等級，<strong>非官方分級，僅供初步參考</strong>。
      </p>
      <ul>
        <li v-for="row in legendRows" :key="row.level">
          <span class="stars">{{ starString(row.level) }}</span>
          <span class="legend-text">{{ row.text }}</span>
        </li>
      </ul>
    </div>

    <section class="search-section">
      <input
        v-model.trim="query"
        type="text"
        class="search-input"
        placeholder="搜尋成分中文名或英文名，例：菸鹼醯胺、Niacinamide"
      />
    </section>

    <section class="category-section">
      <button
        class="category-chip"
        :class="{ active: selectedCategory === null }"
        @click="selectedCategory = null"
      >
        全部（{{ items.length }}）
      </button>
      <button
        v-for="cat in categoryList"
        :key="cat.name"
        class="category-chip"
        :class="{ active: selectedCategory === cat.name }"
        @click="selectedCategory = selectedCategory === cat.name ? null : cat.name"
      >
        {{ cat.name }}（{{ cat.count }}）
      </button>
    </section>

    <section class="result-section">
      <p class="result-count">
        共 {{ filtered.length }} 筆成分{{ query ? '（搜尋結果）' : '' }}{{ selectedCategory ? `・分類：${selectedCategory}` : '' }}
      </p>

      <div v-if="query && filtered.length === 0" class="generate-block">
        <p>查無「{{ query }}」，字典裡還沒有這個成分。</p>
        <button class="generate-btn" :disabled="generating" @click="generateNew">
          {{ generating ? 'AI 生成中...（約需 5-10 秒）' : '讓 AI 幫你生成介紹' }}
        </button>
        <p v-if="generateError" class="error-text">⚠ {{ generateError }}</p>
      </div>

      <div v-if="loadError" class="error-text">⚠ 載入失敗：{{ loadError }}</div>

      <div v-for="item in filtered" :key="item.id" class="ing-card">
        <div class="ing-header" @click="item.expanded = !item.expanded">
          <div>
            <span class="ing-name-zh">{{ item.name_zh }}</span>
            <span class="ing-name-en">{{ item.name_en }}</span>
          </div>
          <div class="ing-header-right">
            <span v-if="item.safety_rating" class="safety-stars" :title="`安心度 ${item.safety_rating}/5`">
              {{ starString(item.safety_rating) }}
            </span>
            <span
              v-for="tag in item.tags"
              :key="tag"
              class="ing-category"
              :class="{ active: tag === selectedCategory }"
              @click.stop="selectedCategory = selectedCategory === tag ? null : tag"
            >{{ tag }}</span>
          </div>
        </div>
        <p class="ing-summary">{{ item.summary }}</p>

        <div v-if="item.expanded" class="ing-detail">
          <h4>詳細說明</h4>
          <p>{{ item.content }}</p>

          <h4 v-if="item.cautions">注意事項</h4>
          <p v-if="item.cautions">{{ item.cautions }}</p>

          <h4 v-if="item.suitable_for">適合族群</h4>
          <p v-if="item.suitable_for">{{ item.suitable_for }}</p>

          <p class="ai-tag">🤖 本段內容為 AI 生成，僅供參考，請自行查閱驗證</p>
        </div>
        <button class="toggle-btn" @click="item.expanded = !item.expanded">
          {{ item.expanded ? '收合 ▲' : '查看詳情 ▼' }}
        </button>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useHead } from '@unhead/vue'
import { supabase } from '@/supabaseClient'
import { T } from '@/i18n'

useHead({
  title: '保養品成分字典 - 審盾橘',
  meta: [
    { name: 'description', content: '查詢常見保養品成分的功效、原理與注意事項，AI 整理生成內容，僅供初步參考。' },
    { property: 'og:url', content: 'https://www.aicheck.com.tw/ingredients-dictionary' },
  ],
  link: [{ rel: 'canonical', href: 'https://www.aicheck.com.tw/ingredients-dictionary' }],
})

const query = ref('')
const selectedCategory = ref(null)
const items = ref([])
const loadError = ref('')
const generating = ref(false)
const generateError = ref('')

onMounted(async () => {
  try {
    const { data, error } = await supabase
      .from(T('ingredients_dictionary'))
      .select('*')
      .order('name_zh', { ascending: true })
    if (error) throw error
    // 一個成分可有多個分類；舊資料只有 category 時退回單一分類
    items.value = (data || []).map((r) => ({
      ...r,
      tags: Array.isArray(r.categories) && r.categories.length ? r.categories : r.category ? [r.category] : [],
      expanded: false,
    }))
  } catch (err) {
    loadError.value = err.message
  }
})

function starString(n) {
  const level = Math.max(0, Math.min(5, Number(n) || 0))
  return '★'.repeat(level) + '☆'.repeat(5 - level)
}

const legendRows = [
  { level: 5, text: '安全性高、致敏性極低，長期廣泛使用且安全性數據充分' },
  { level: 4, text: '安全性良好，多數人耐受度佳，僅極少數敏感狀況' },
  { level: 3, text: '具一定活性效果，可能有初期反應，建議先建立耐受度使用' },
  { level: 2, text: '效果較強的活性成分，刺激性較明顯，需注意使用方式與濃度' },
  { level: 1, text: '具明確爭議、限制或需特別留意的成分，建議謹慎評估' },
]

// 分類固定順序（依保養功效 → 配方用途 → 特殊類別）；不在清單內的新分類排在最後
const CATEGORY_ORDER = [
  '保濕', '滋潤', '舒緩修護', '抗氧化', '抗老', '美白', '去角質', '抗痘控油', '防曬',
  '防腐劑', '界面活性劑', '乳化質地', '配方輔助', '彩妝色料', '髮用', '口腔・制汗・指甲',
  '常見過敏原', '禁用成分',
]

const categoryList = computed(() => {
  const counts = {}
  for (const item of items.value) {
    for (const tag of item.tags) counts[tag] = (counts[tag] || 0) + 1
  }
  const rank = (name) => (CATEGORY_ORDER.includes(name) ? CATEGORY_ORDER.indexOf(name) : 999)
  return Object.entries(counts)
    .sort((a, b) => rank(a[0]) - rank(b[0]) || b[1] - a[1])
    .map(([name, count]) => ({ name, count }))
})

const filtered = computed(() => {
  let list = items.value
  if (selectedCategory.value) {
    list = list.filter((item) => item.tags.includes(selectedCategory.value))
  }
  if (query.value) {
    const q = query.value.toLowerCase()
    list = list.filter(
      (item) =>
        (item.name_zh && item.name_zh.includes(query.value)) ||
        (item.name_en && item.name_en.toLowerCase().includes(q))
    )
  }
  return list
})

async function generateNew() {
  generating.value = true
  generateError.value = ''
  try {
    const res = await fetch('/api/ingredient-lookup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ term: query.value }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || '生成失敗')
    items.value.unshift({ ...data.item, expanded: true })
  } catch (err) {
    generateError.value = err.message
  } finally {
    generating.value = false
  }
}
</script>

<style scoped>
.dict-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1.25rem 4rem;
}
.hero {
  text-align: center;
  padding: 1.5rem 0 1.5rem;
}
.hero h1 {
  font-size: 1.8rem;
  color: #ff5733;
  margin-bottom: 0.5rem;
}
.subtitle {
  color: #666;
}
.disclaimer-banner {
  background: #fff8e1;
  border: 1px solid #ffe082;
  border-radius: 8px;
  padding: 0.9rem 1.1rem;
  font-size: 0.85rem;
  color: #7d6608;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}
.rating-legend {
  background: #fafafa;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 1rem 1.2rem;
  margin-bottom: 1.5rem;
}
.rating-legend h3 {
  margin: 0 0 0.4rem;
  font-size: 1rem;
  color: #333;
}
.legend-note {
  font-size: 0.8rem;
  color: #999;
  margin: 0 0 0.6rem;
}
.rating-legend ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.rating-legend li {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.85rem;
  color: #555;
  margin-bottom: 0.3rem;
}
.rating-legend .stars {
  color: #ff9800;
  letter-spacing: 1px;
  min-width: 5.5rem;
  flex-shrink: 0;
}
.ing-header-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 0.35rem;
  max-width: 55%;
}
.safety-stars {
  color: #ff9800;
  font-size: 0.85rem;
  letter-spacing: 1px;
  white-space: nowrap;
}
.search-section {
  margin-bottom: 1.5rem;
}
.search-input {
  width: 100%;
  box-sizing: border-box;
  padding: 0.65rem 0.9rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
}
.category-section {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}
.category-chip {
  background: #fafafa;
  border: 1px solid #ddd;
  border-radius: 999px;
  padding: 0.35rem 0.9rem;
  font-size: 0.8rem;
  color: #666;
  cursor: pointer;
  white-space: nowrap;
}
.category-chip:hover {
  border-color: #ff5733;
  color: #ff5733;
}
.category-chip.active {
  background: #ff5733;
  border-color: #ff5733;
  color: #fff;
}
.result-count {
  color: #666;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}
.generate-block {
  background: #fafafa;
  border: 1px dashed #ddd;
  border-radius: 8px;
  padding: 1.25rem;
  text-align: center;
  margin-bottom: 1.5rem;
}
.generate-block p {
  margin: 0 0 0.75rem;
  color: #666;
}
.generate-btn {
  padding: 0.6rem 1.5rem;
  background: #ff5733;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}
.generate-btn:disabled {
  background: #ffb499;
  cursor: not-allowed;
}
.error-text {
  color: #d84315;
}
.ing-card {
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 1rem 1.2rem;
  margin-bottom: 1rem;
  background: #fafafa;
}
.ing-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.75rem;
  cursor: pointer;
}
@media (max-width: 600px) {
  .ing-header {
    flex-direction: column;
    gap: 0.35rem;
  }
  .ing-header-right {
    max-width: 100%;
    justify-content: flex-start;
  }
}
.ing-name-zh {
  font-weight: 700;
  color: #333;
  margin-right: 0.5rem;
}
.ing-name-en {
  font-size: 0.85rem;
  color: #999;
}
.ing-category {
  font-size: 0.75rem;
  background: #fff3e0;
  color: #e65100;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  white-space: nowrap;
  cursor: pointer;
  border: 1px solid transparent;
}
.ing-category:hover,
.ing-category.active {
  border-color: #ff5733;
}
.ing-summary {
  margin: 0.5rem 0 0;
  color: #555;
  font-size: 0.9rem;
}
.ing-detail {
  margin-top: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid #eee;
}
.ing-detail h4 {
  margin: 0.75rem 0 0.3rem;
  font-size: 0.85rem;
  color: #ff5733;
}
.ing-detail p {
  margin: 0;
  font-size: 0.9rem;
  color: #444;
  line-height: 1.7;
}
.ai-tag {
  margin-top: 0.75rem !important;
  font-size: 0.75rem !important;
  color: #aaa !important;
}
.toggle-btn {
  margin-top: 0.6rem;
  background: none;
  border: none;
  color: #ff5733;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
}
</style>
