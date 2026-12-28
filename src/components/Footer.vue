<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-section brand">
        <h3>{{ L('審盾橘', 'aicheck') }}</h3>
        <p>{{ L('化粧品廣告審查與 PIF 合規服務。免費工具先檢查，專業人員簽署把關。', 'Cosmetic ad review and PIF compliance for Taiwan. Free tools first, qualified sign-off when needed.') }}</p>
      </div>
      <div class="footer-section">
        <h3>{{ L('服務與方案', 'Services') }}</h3>
        <router-link :to="P('/services')">{{ L('服務與方案總覽', 'All services') }}</router-link>
        <router-link :to="P('/pif')">{{ L('PIF 預檢・建檔', 'PIF pre-check and filing') }}</router-link>
        <router-link :to="P('/safety-assessment')">{{ L('安全評估簽署', 'Safety assessment') }}</router-link>
      </div>
      <div class="footer-section">
        <h3>{{ L('免費工具', 'Free tools') }}</h3>
        <router-link :to="P('/ai-audit')">{{ L('AI 廣告檢核', 'AI ad check (Chinese only)') }}</router-link>
        <router-link :to="P('/penalty-search')">{{ L('違規廠商查詢', 'Penalty search (Chinese only)') }}</router-link>
        <router-link :to="P('/restricted-ingredients')">{{ L('禁限用成分查詢', 'Restricted ingredients') }}</router-link>
        <router-link :to="P('/ingredients-dictionary')">{{ L('成分字典', 'Ingredient dictionary') }}</router-link>
        <router-link :to="P('/label-generator')">{{ L('標籤產生器', 'Label generator') }}</router-link>
        <router-link :to="P('/regulations')">{{ L('各國化妝品法規', 'Global regulations') }}</router-link>
        <router-link :to="P('/blog')">{{ L('法規專欄', 'Blog') }}</router-link>
      </div>
      <div class="footer-section">
        <h3>{{ L('聯絡我們', 'Contact') }}</h3>
        <a href="mailto:adchecktw@gmail.com">adchecktw@gmail.com</a>
        <div class="qrcode-container">
          <p class="qrcode-text">{{ L('Line 免費諮詢', 'Free consultation on LINE') }}</p>
          <img src="@/assets/line-qrcode.png" alt="Line QR Code" class="qrcode-image" />
        </div>
        <a v-if="INSTAGRAM" :href="`https://www.instagram.com/${INSTAGRAM}/`" target="_blank" rel="noopener noreferrer" class="ig">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3.5L9 4.5h6L16.5 7H20a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 7Z" /><circle cx="12" cy="12.8" r="3.6" /></svg>
          <span>Instagram<br /><b>@{{ INSTAGRAM }}</b></span>
        </a>
        <router-link :to="P('/about')" class="contact-link">{{ L('聯絡方式與諮詢準備 →', 'Contact details →') }}</router-link>
      </div>
    </div>
    <div class="footer-bottom">© {{ year }} {{ L('審盾橘 ', '') }}aicheck.com.tw</div>
  </footer>
</template>

<script setup>
import { useLang } from '@/i18n'

const { L, P } = useLang()
// IG 帳號（不含 @）。填好後頁尾會自動出現連結
const INSTAGRAM = 'cosmetic_tw'
const year = new Date().getFullYear()
</script>

<style scoped>
.footer { background: #f8f8f8; padding: 40px 20px 20px; border-top: 1px solid #ddd; color: #333; }
.footer-content { display: grid; grid-template-columns: 1.3fr 1fr 1fr 1fr; gap: 24px; max-width: 1200px; margin: 0 auto; }
.footer-section h3 { color: #ff5733; font-size: 17px; margin: 0 0 12px; }
.footer-section p,
.footer-section a { display: block; font-size: 14px; margin: 6px 0; color: #444; text-decoration: none; line-height: 1.6; }
.footer-section a:hover { color: #ff5733; }
.brand p { color: #666; max-width: 260px; }
.qrcode-container { display: flex; flex-direction: column; align-items: flex-start; margin-top: 8px; }
.qrcode-text { font-size: 13px; color: #ff5733 !important; margin: 0 0 4px !important; font-weight: bold; }
.qrcode-image { width: 80px; height: 80px; object-fit: contain; }
.contact-link { color: #e04e2d !important; font-weight: 600; }
.footer-bottom { max-width: 1200px; margin: 24px auto 0; padding-top: 16px; border-top: 1px solid #e6e6e6; font-size: 12px; color: #999; text-align: center; }

@media (max-width: 900px) {
  .footer-content { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 560px) {
  .footer { padding: 28px 16px 16px; }
  .footer-content { grid-template-columns: 1fr 1fr; gap: 20px 16px; }
  .brand, .footer-section:last-child { grid-column: 1 / -1; text-align: center; }
  .brand p { margin: 0 auto; }
  .qrcode-container { align-items: center; }
}
a.ig.ig.ig { display: flex; width: fit-content; align-items: center; gap: 0.6rem; margin: 0.4rem 0; line-height: 1.35; text-align: left; }
.ig svg { box-sizing: border-box; flex: none; width: 2.4rem; height: 2.4rem; padding: 0.5rem; border-radius: 50%; background: #d9441e; fill: none; stroke: #fff; stroke-width: 1.8; stroke-linejoin: round; }
.ig b { color: #d9441e; }
@media (max-width: 560px) { a.ig.ig.ig { margin-inline: auto; } }
</style>
