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
        <div class="qrs">
          <div>
            <p class="qrcode-text">{{ L('LINE 免費諮詢', 'Chat on LINE') }}</p>
            <img src="@/assets/line-qrcode.png" alt="LINE QR Code" class="qrcode-image" />
          </div>
          <a :href="`https://www.instagram.com/${INSTAGRAM}/`" target="_blank" rel="noopener noreferrer">
            <span class="qrcode-text">@{{ INSTAGRAM }}</span>
            <img src="@/assets/ig-qrcode.png" :alt="`Instagram @${INSTAGRAM} QR Code`" class="qrcode-image" />
          </a>
        </div>
        <router-link :to="P('/about')" class="contact-link">{{ L('聯絡方式與諮詢準備 →', 'Contact details →') }}</router-link>
      </div>
    </div>
    <div class="footer-bottom">© {{ year }} {{ L('審盾橘 ', '') }}aicheck.com.tw</div>
  </footer>
</template>

<script setup>
import { useLang } from '@/i18n'

const { L, P } = useLang()
// IG 帳號（不含 @）；換帳號時 ig-qrcode.png 也要一起換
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
.qrs { display: flex; flex-wrap: wrap; gap: 8px 16px; margin: 8px 0; }
.footer-section .qrs a { margin: 0; }
.footer-section .qrcode-text { display: block; margin: 0 0 4px; font-size: 13px; line-height: 1.6; color: #e04e2d; font-weight: bold; }
.qrcode-image { display: block; width: 96px; height: 96px; object-fit: contain; background: #fff; }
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
  .qrs { justify-content: center; }
  .qrcode-image { margin-inline: auto; }
}
</style>
