// 首頁跑馬燈與輪播「最新更新」的內容。
// 有新的更新時，加在最上面即可；跑馬燈顯示全部，輪播圖顯示 latestUpdate。
export const siteUpdates = [
  { date: '2026/12/23', text: '首頁改版：常見違規關鍵字文字雲，字越大代表越常被罰', to: '/ai-audit' },
  { date: '2026/12/23', text: '4,111 個違規字眼風險等級，依認定準則重新分級', to: '/ai-audit' },
  { date: '2026/12/23', text: '新增各平台裁罰統計，違規查詢可看被罰廣告的網址與罰鍰', to: '/penalty-search' },
  { date: '2026/12/23', text: '新增臺北市衛生局 115 年 9～11 月裁罰案例 39 件', to: '/ai-audit' },
  { date: '2026/12/23', text: 'AI 廣告檢核新增 175 個違規關鍵詞，詞庫累計 4,111 個', to: '/ai-audit' },
  { date: '2026/12/17', text: '首頁新增 18 秒 AI 廣告檢核示範影片', to: '/ai-audit' },
  { date: '2026/11/20', text: '新增「違規廠商查詢」小工具', to: '/penalty-search' },
  { date: '2026/10/22', text: '新增 PIF AI 智慧預檢工具', to: '/pif' },
]

export const latestUpdate = {
  date: '2026/12/23',
  title: '違規詞庫更新',
  source: '臺北市衛生局 115 年 9～11 月裁罰公告',
  stats: [
    { value: '39', unit: '件', label: '新增裁罰案例' },
    { value: '175', unit: '個', label: '新增違規關鍵詞' },
    { value: '245', unit: '萬元', label: '三個月罰鍰合計' },
  ],
  keywords: ['喚黑', '補膠原', '水光SHOT', '免打針', '基因標記', '鬼剃頭', '斷黑'],
  to: '/ai-audit',
}
