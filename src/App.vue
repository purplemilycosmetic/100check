<template>
  <div id="app">
    <!-- 固定首欄 -->
    <header class="fixed-header">
      <div class="menu-toggle" @click="toggleMenu" :class="{ 'active': isMenuOpen }">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div class="header-left">
        <router-link :to="P('/')" class="logo-btn">
          <img src="@/assets/logo.png" alt="審盾橘" class="logo-image" />
        </router-link>
      </div>
      <nav :class="{ 'active': isMenuOpen }">
        <router-link :to="P('/')" exact>{{ L('首頁', 'Home') }}</router-link>
        <router-link :to="P('/ai-audit')">{{ L('AI廣告檢核', 'Ad Check (Chinese)') }}</router-link>
        <router-link :to="P('/pif')">{{ L('PIF 預檢', 'PIF') }}</router-link>
        <router-link :to="P('/services')">{{ L('服務與方案', 'Services') }}</router-link>
        <router-link :to="P('/regulations')" :class="{ 'router-link-active': $route.path.includes('/regulations/') }">{{ L('各國化妝品法規', 'Regulations') }}</router-link>
        <router-link :to="P('/blog')">{{ L('法規專欄', 'Blog') }}</router-link>
        <div class="nav-dropdown" :class="{ open: openDropdown === 'tools' }">
          <button type="button" class="dropdown-trigger" @click="toggleDropdown('tools')">
            {{ L('小工具', 'Tools') }} <span class="caret">▾</span>
          </button>
          <div class="dropdown-menu">
            <router-link :to="P('/penalty-search')">{{ L('違規廠商查詢', 'Penalty search (Chinese)') }}</router-link>
            <router-link :to="P('/restricted-ingredients')">{{ L('禁限用成分查詢', 'Restricted ingredients') }}</router-link>
            <router-link :to="P('/ingredients-dictionary')">{{ L('成分字典', 'Ingredient dictionary') }}</router-link>
            <router-link :to="P('/label-generator')">{{ L('標籤產生器', 'Label generator') }}</router-link>
            <router-link :to="P('/reference-links')">{{ L('常用參考網站', 'Reference sites') }}</router-link>
            <router-link :to="P('/dv-greencard')">{{ L('美國綠卡抽籤審核模擬', 'US DV lottery simulator') }}</router-link>
          </div>
        </div>
        <router-link :to="P('/about')" class="nav-contact">{{ L('聯絡我們', 'Contact') }}</router-link>
        <a :href="other" class="nav-lang" data-lang :lang="en ? 'zh-Hant' : 'en'" @click.prevent="switchLang(other)">{{ en ? '中文' : 'EN' }}</a>
      </nav>
    </header>

    <!-- 主內容 -->
    <main class="content">
      <router-view :key="en ? 'en' : 'zh'" />
    </main>
    <!-- 頁尾 -->
    <Footer />
  </div>
</template>

<script>
import { useHead } from '@unhead/vue'
import Footer from './components/Footer.vue'
import { switchLang } from './router'
import { useLang } from './i18n'

export default {
  components: {
    Footer
  },
  setup() {
    const lang = useLang()
    useHead({ htmlAttrs: { lang: () => (lang.en.value ? 'en' : 'zh-Hant-TW') } })
    return { ...lang, switchLang }
  },
  data() {
    return {
      isMenuOpen: false,
      openDropdown: null
    }
  },
  methods: {
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen
    },
    toggleDropdown(name) {
      this.openDropdown = this.openDropdown === name ? null : name
    }
  },
  watch: {
    '$route'() {
      this.isMenuOpen = false // 切換路由時關閉菜單
      this.openDropdown = null
    }
  }
}
</script>

<style>
body { margin: 0; }
/* 英文封面標題較長，縮小字級 */
html[lang='en'] svg.cover .label { font-size: 15px; }
</style>

<style scoped>
/* 整體樣式 */
#app {
  font-family: Arial, sans-serif;
}

nav a.nav-lang { padding: 0.3rem 0.8rem; border: 1px solid #ccc; border-radius: 99px; font-size: 0.95rem; }

/* 固定首欄 */
.fixed-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: #fff;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #ddd;
  z-index: 1000;
  box-sizing: border-box;
}

.header-left {
  display: flex;
  align-items: center;
}

.menu-toggle {
  display: none; /* 預設隱藏，僅手機顯示 */
  flex-direction: column;
  justify-content: space-between;
  width: 1.5rem;
  height: 1.25rem;
  cursor: pointer;
  margin-right: 1rem; /* 與 LOGO 分隔 */
}

.menu-toggle span {
  width: 100%;
  height: 0.1875rem;
  background: #e04e2d;
  transition: all 0.3s;
}

.menu-toggle.active span:nth-child(1) {
  transform: rotate(45deg) translate(0.3rem, 0.3rem);
}

.menu-toggle.active span:nth-child(2) {
  opacity: 0;
}

.menu-toggle.active span:nth-child(3) {
  transform: rotate(-45deg) translate(0.3rem, -0.3rem);
}

.logo-btn {
  text-decoration: none;
  display: flex;
  align-items: center;
}

.logo-image {
  height: 3rem;
  width: auto;
  cursor: pointer;
}

.logo-btn:hover .logo-image {
  opacity: 0.8;
}

nav {
  flex-grow: 1;
  text-align: center;
}

nav a {
  margin: 0 1rem;
  text-decoration: none;
  color: #1c1c1c;
  font-weight: 700;
  font-size: 1rem;
  white-space: nowrap;
}

nav a:hover {
  color: #ff5733;
}

nav > a.router-link-active:not(.nav-contact) {
  color: #d9411e;
}

/* 「聯絡我們」做成按鈕，任何頁面都一眼找得到 */
nav a.nav-contact {
  background: #ff5733;
  color: #fff;
  padding: 0.45rem 1rem;
  border-radius: 999px;
}

nav a.nav-contact:hover {
  background: #e04e2d;
  color: #fff;
}

/* 小工具下拉選單 */
.nav-dropdown {
  display: inline-block;
  position: relative;
  margin: 0 1rem;
}

.dropdown-trigger {
  background: none;
  border: none;
  cursor: pointer;
  color: #1c1c1c;
  font-weight: 700;
  font-size: 1rem;
  font-family: inherit;
  padding: 0;
}

.dropdown-trigger:hover {
  color: #ff5733;
}

.caret {
  font-size: 0.75rem;
  display: inline-block;
  transition: transform 0.2s;
}

.nav-dropdown.open .caret {
  transform: rotate(180deg);
}

.dropdown-menu {
  display: none;
  position: absolute;
  top: 100%;
  right: 0;
  left: auto;
  transform: none;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 0.5rem;
  box-shadow: 0 0.25rem 0.75rem rgba(0, 0, 0, 0.08);
  padding: 0.5rem 0;
  min-width: 8.5rem;
  z-index: 1001;
}

.dropdown-menu a {
  display: block;
  margin: 0;
  padding: 0.5rem 1rem;
  text-align: left;
  white-space: nowrap;
}

.dropdown-menu a:hover {
  background: #fff5f2;
}

/* 桌面：滑鼠移入即展開 */
@media (min-width: 601px) {
  .nav-dropdown:hover .dropdown-menu {
    display: block;
  }
}

/* 手機：點擊展開（見下方手機模式區塊的補充樣式） */
.nav-dropdown.open .dropdown-menu {
  display: block;
}







/* 主內容 */
.content {
  --content-pad: 1.25rem;
  margin-top: 3.75rem;
  padding: var(--content-pad);
  background: linear-gradient(to bottom, #ffffff 50%, #fff 50%);
  min-height: calc(100vh - 3.75rem);
}

/* 手機模式 (max-width: 600px) */
@media (max-width: 600px) {
  .menu-toggle {
    display: flex; /* 顯示漢堡菜單 */
    position: absolute;
    left: 1rem;
  }

  .fixed-header {
    padding: 0.625rem;
    flex-direction: row; /* 保持水平 */
    justify-content: center;
    height: 3.75rem;
  }

  .header-left {
    display: flex;
    align-items: center;
  }

  .logo-image {
    height: 2.5rem;
  }

  nav {
    display: none;
    width: 100%;
    margin-top: 0;
    text-align: left;
    background: #fff;
    padding: 0.625rem 1.25rem 1rem;
    box-sizing: border-box;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.06);
    position: absolute;
    top: 100%;
    left: 0;
    border-bottom: 1px solid #ddd;
  }

  nav.active {
    display: block;
  }

  nav a {
    display: block;
    margin: 0.5rem 0;
    font-size: 0.875rem;
  }

  .nav-dropdown {
    display: block;
    margin: 0.5rem 0;
  }

  .dropdown-trigger {
    display: block;
    font-size: 0.875rem;
  }

  .dropdown-menu {
    display: none;
    position: static;
    transform: none;
    box-shadow: none;
    border: none;
    padding: 0 0 0 1rem;
    min-width: 0;
  }

  .nav-dropdown.open .dropdown-menu {
    display: block;
  }

  .dropdown-menu a {
    padding: 0.35rem 0;
    font-size: 0.85rem;
  }

  nav a.nav-contact {
    display: inline-block;
    margin-top: 0.75rem;
  }


  .content {
    --content-pad: 0.625rem;
    min-height: 0;
  }
}

/* 平板模式 (601px - 1024px) */
@media (min-width: 601px) and (max-width: 1024px) {
  .fixed-header {
    flex-direction: column;
    gap: 0.5rem;
    padding: 0.75rem 1rem 1rem;
  }

  .logo-image {
    height: 2.75rem;
  }

  nav a {
    margin: 0 0.45rem;
    font-size: 0.9rem;
  }

  .content {
    --content-pad: 1rem;
    margin-top: 7.25rem;
  }
}

/* 桌面模式 (min-width: 1025px) */
@media (min-width: 1025px) {
  .fixed-header {
    flex-direction: column;
    gap: 0.5rem;
    padding: 0.75rem 2.5rem 1rem;
  }

  .logo-image {
    height: 3.5rem;
  }

  nav a {
    margin: 0 clamp(0.5rem, 1.3vw, 1.25rem);
    font-size: 1.0625rem;
  }

  .content {
    --content-pad: 1.5rem;
    margin-top: 7.75rem;
  }
}
</style>