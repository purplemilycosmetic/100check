<!-- 首頁最上方滿版輪播（最新更新內容在 src/data/siteUpdates.js） -->
<template>
  <section class="hero" aria-roledescription="carousel" aria-label="重點資訊" @mouseenter="stop" @mouseleave="play" @focusin="stop" @focusout="play">
    <div v-for="(s, i) in slides" :key="i" class="slide" :class="{ active: i === current }" :style="{ background: s.bg }" :aria-hidden="i !== current">
      <router-link :to="s.to" :tabindex="i === current ? null : -1">
        <span v-if="s.img && en" class="update light"><strong>{{ s.en[0] }}</strong><span class="source">{{ s.en[1] }}</span></span>
        <img v-else-if="s.img" :src="s.img" :alt="s.alt" />
        <span v-else class="update">
          <span class="date">{{ latestUpdate.date }} 更新</span>
          <strong>{{ latestUpdate.title }}</strong>
          <span class="source">{{ latestUpdate.source }}</span>
          <span class="stats">
            <span v-for="st in latestUpdate.stats" :key="st.label"><b>{{ st.value }}<small>{{ st.unit }}</small></b>{{ st.label }}</span>
          </span>
        </span>
      </router-link>
    </div>
  </section>
  <div class="dots">
    <button v-for="(s, i) in slides" :key="i" type="button" :class="{ on: i === current }" :aria-label="`第 ${i + 1} 張：${s.alt}`" :aria-current="i === current" @click="go(i)"></button>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useLang } from '@/i18n'
import { latestUpdate } from '@/data/siteUpdates'
import slide1 from '@/assets/幻燈片1.png'
import slide2 from '@/assets/幻燈片2.png'
import slide3 from '@/assets/PIF違規.jpg'

const { en } = useLang()
const slides = [
  { img: slide1, en: ['Launch your cosmetics with confidence', 'Free ad check for Chinese copy, PIF filing and safety sign-off in Taiwan'], alt: '審盾橘讓產品安心上市', bg: '#07204a', to: '/ai-audit' },
  { alt: '違規詞庫更新', bg: '#ff7a1f', to: latestUpdate.to },
  { img: slide2, en: ['Compliance in one place', 'Ad review, PIF, safety assessment and testing advice'], alt: '核心合規服務一站式解決方案', bg: '#0a1f45', to: '/services' },
  { img: slide3, en: ['No PIF? Up to NT$1,000,000 in fines', 'Medical claims in ads: up to NT$5,000,000'], alt: '違反化粧品衛生安全管理法的處罰與風險', bg: '#141212', to: '/pif' },
]
const current = ref(0)
let timer
const stop = () => clearInterval(timer)
const play = () => {
  stop()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => { current.value = (current.value + 1) % slides.length }, 5000)
}
const go = (i) => { current.value = i; play() }
onMounted(play)
onBeforeUnmount(stop)
</script>

<style scoped>
.hero { position: relative; height: min(56.25vw, 36rem); overflow: hidden; }
.slide { position: absolute; inset: 0; opacity: 0; visibility: hidden; transition: opacity 0.6s, visibility 0.6s; }
.slide.active { opacity: 1; visibility: visible; }
.slide a { display: flex; align-items: center; justify-content: center; height: 100%; color: #1f1410; text-decoration: none; }
.slide img { display: block; width: 100%; height: 100%; object-fit: contain; transform: scale(1.012); }
.update { display: flex; flex-direction: column; align-items: center; gap: clamp(0.3rem, 1.4vw, 1rem); padding: 0.5rem; text-align: center; }
.date { padding: 0.2em 0.9em; border-radius: 999px; background: #1f1410; color: #fff; font-size: clamp(0.7rem, 1.5vw, 1.1rem); font-weight: 700; }
.update.light { color: #fff; max-width: 60rem; }
.update strong { font-size: clamp(1.5rem, 5vw, 4rem); line-height: 1.15; }
.source { font-size: clamp(0.78rem, 1.8vw, 1.35rem); }
.stats { display: flex; gap: clamp(0.4rem, 1.4vw, 1.1rem); }
.stats > span { min-width: clamp(5.4rem, 15vw, 12rem); padding: clamp(0.3rem, 1vw, 0.9rem) 0.4rem; box-sizing: border-box; border-radius: 0.75rem; background: #fff; font-size: clamp(0.68rem, 1.3vw, 1rem); }
.stats b { display: block; color: #c43d1e; font-size: clamp(1.25rem, 4vw, 3rem); line-height: 1.15; }
.stats small { margin-left: 0.15em; font-size: 0.45em; }
.dots { display: flex; justify-content: center; padding: 0.4rem 0; }
.dots button { width: 1.5rem; height: 1.5rem; padding: 0; border: 0; background: none; cursor: pointer; }
.dots button::before { content: ''; display: block; width: 0.5rem; height: 0.5rem; margin: auto; border-radius: 50%; background: #c9c9c9; }
.dots button.on::before { background: #1c1c1c; }
</style>
