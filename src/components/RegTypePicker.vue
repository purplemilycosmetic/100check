<template>
  <div class="tp" role="group" :aria-label="lang === 'en' ? 'Product type' : '產品類型'">
    <button v-for="t in TYPES" :key="t.id" type="button" :aria-pressed="modelValue === t.id" @click="$emit('update:modelValue', t.id)">{{ t[lang] }}</button>
  </div>
</template>

<script setup>
import { TYPES } from '@/data/glance'
defineProps({ modelValue: String, lang: String })
defineEmits(['update:modelValue'])
</script>

<style scoped>
.tp { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; }
button { border: 1px solid #e3cfc7; border-radius: 99px; background: #fff; padding: 0.55rem 1.3rem; font: inherit; color: #444; cursor: pointer; }
button[aria-pressed='true'] { background: #d9431f; border-color: #d9431f; color: #fff; font-weight: 700; }
button:focus-visible { outline: 2px solid #2f3a4a; outline-offset: 2px; }
</style>
