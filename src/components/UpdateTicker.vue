<template>
  <section class="ticker" aria-label="最新更新">
    <span class="ticker-label">最新更新</span>
    <div class="ticker-window">
      <div class="ticker-track">
        <!-- 內容放兩份，捲到一半時剛好接回開頭 -->
        <ul v-for="copy in 2" :key="copy" :aria-hidden="copy === 2 ? 'true' : null">
          <li v-for="u in updates" :key="u.date + u.text">
            <router-link :to="u.to" :tabindex="copy === 2 ? -1 : null">
              <time>{{ u.date }}</time>{{ u.text }}
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { siteUpdates as updates } from '@/data/siteUpdates'
</script>

<style scoped>
.ticker { display: flex; align-items: stretch; max-width: 75rem; margin: 0.75rem auto 1rem; border: 1px solid #ffd2c4; border-radius: 0.5rem; background: #fff7f3; overflow: hidden; }
.ticker-label { flex-shrink: 0; display: flex; align-items: center; padding: 0.6rem 1rem; background: #e04e2d; color: #fff; font-weight: bold; font-size: 0.9375rem; }
.ticker-window { flex: 1; min-width: 0; overflow: hidden; }
.ticker-track { display: flex; width: max-content; animation: ticker 45s linear infinite; }
.ticker:hover .ticker-track, .ticker:focus-within .ticker-track { animation-play-state: paused; }
.ticker ul { display: flex; flex-shrink: 0; margin: 0; padding: 0; list-style: none; }
.ticker li { white-space: nowrap; }
.ticker a { display: block; padding: 0.6rem 1.75rem; color: #333; font-size: 0.9375rem; text-decoration: none; }
.ticker a:hover { color: #e04e2d; text-decoration: underline; }
.ticker time { margin-right: 0.6rem; color: #c43d1e; font-weight: bold; }
@keyframes ticker { to { transform: translateX(-50%); } }
@media (max-width: 600px) {
  .ticker-label { padding: 0.5rem 0.7rem; font-size: 0.8125rem; }
  .ticker a { padding: 0.5rem 1.1rem; font-size: 0.875rem; }
  .ticker-track { animation-duration: 32s; }
}
@media (prefers-reduced-motion: reduce) {
  .ticker-window { overflow-x: auto; }
  .ticker-track { animation: none; }
  .ticker ul[aria-hidden] { display: none; }
}
</style>
