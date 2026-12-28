/**
 * 法規區的「一眼看懂」內容。詳細條文在 regulations.js 與 regions/。
 * lv：go 直接辦、warn 有條件或要審查、stop 當藥品管理；比較表另有 info（單純說明）
 */
const o = (zh, en) => ({ zh, en })
export const TYPES = [
  { id: 'basic', ...o('一般保養品', 'Ordinary skincare') },
  { id: 'sun', ...o('防曬', 'Sunscreen') },
  { id: 'white', ...o('美白／抗皺', 'Brightening / anti-wrinkle') },
]
export const LEVELS = {
  go: o('可直接辦', 'File and sell'),
  warn: o('有條件', 'Conditions apply'),
  stop: o('當藥品管', 'Treated as a drug'),
}
export const GLANCE = {
  tw: {
    types: { basic: ['go', o('上網登錄，備好 PIF 就能賣', 'List online, have a PIF, then sell')], sun: ['go', o('上網登錄，另備防曬檢測', 'List online, with SPF test data')], white: ['go', o('上網登錄，功效要有佐證', 'List online, with proof of effect')] },
    trap: o('廣告罰最重，宣稱療效最高罰 500 萬元', 'Ads: medical claims cost up to NT$5 million'),
    can: [o('保濕、滋潤肌膚', 'Moisturises skin'), o('使肌膚明亮', 'Brightens the look of skin'), o('強健髮根', 'Strengthens hair roots'), o('清潔毛孔髒汙', 'Cleans dirt from pores')],
    cannot: [o('治療痘痘、消炎', 'Treats acne, anti-inflammatory'), o('活化毛囊、生髮', 'Activates follicles, grows hair'), o('增強免疫力', 'Boosts immunity'), o('政府核准', 'Government approved')],
  },
  eu: {
    types: { basic: ['go', o('做完安全報告，通報一次賣全歐盟', 'One safety report and one notification for all of the EU')], sun: ['go', o('同一般產品，另備防曬檢測', 'Same route, with SPF tests')], white: ['go', o('同一般產品，功效要有佐證', 'Same route, with proof of effect')] },
    trap: o('一定要先有歐盟境內的責任人', 'You need a Responsible Person inside the EU first'),
    can: [o('有試驗支持的保濕、撫紋效果', 'Moisturising or smoothing effects backed by tests'), o('具體說明的環保做法', 'Specific, explained green facts'), o('含有某成分（真的有加）', 'Contains an ingredient that is really there')],
    cannot: [o('歐盟核准、CPNP 認證', 'EU approved, CPNP certified'), o('不含防腐劑所以更安全', 'Preservative-free so safer'), o('環保、綠色、碳中和', 'Eco-friendly, green, carbon neutral'), o('治療、消炎', 'Treats, anti-inflammatory')],
  },
  us: {
    types: { basic: ['go', o('可以先賣，120 天內補列名', 'Sell first, list within 120 days')], sun: ['stop', o('防曬是 OTC 藥品，走藥品規定', 'Sunscreen is an OTC drug')], white: ['warn', o('只能講外觀，不能講改變膚質', 'Appearance claims only')] },
    trap: o('防曬、抗痘、止汗在美國都是藥品', 'Sunscreen, acne and antiperspirant products are drugs'),
    can: [o('看起來更平滑、更明亮', 'Skin looks smoother, brighter'), o('減少細紋的外觀', 'Reduces the look of fine lines'), o('觸感柔軟', 'Feels soft')],
    cannot: [o('FDA 核准', 'FDA approved'), o('刺激膠原蛋白增生', 'Stimulates collagen'), o('促進生髮', 'Grows hair'), o('治療濕疹', 'Treats eczema')],
  },
  jp: {
    types: { basic: ['go', o('逐品項申報，不用審查', 'File each product, no review')], sun: ['go', o('和一般產品一樣申報', 'Filed like ordinary cosmetics')], white: ['warn', o('屬醫藥部外品，要等核准', 'A quasi-drug: wait for approval')] },
    trap: o('只有持許可的日本公司能上市，效能限 56 項', 'Only licensed Japanese companies can launch, with 56 permitted claims'),
    can: [o('滋潤肌膚、防止乾燥', 'Moisturises, prevents dryness'), o('給予頭髮光澤', 'Gives hair shine'), o('使乾燥小細紋較不明顯（要做試驗）', 'Makes dryness lines less visible (test needed)'), o('彩妝遮飾效果', 'Make-up coverage')],
    cannot: [o('抗老、改善皺紋', 'Anti-ageing, improves wrinkles'), o('No.1、絕對安全', 'No. 1, completely safe'), o('皮膚科醫師推薦', 'Dermatologist recommended'), o('使用者說有效的見證', 'Testimonials about results')],
  },
  kr: {
    types: { basic: ['go', o('不用逐件核准，報告原料清單', 'No product approval; report ingredients')], sun: ['warn', o('機能性化妝品，要審查或報告', 'Functional: review or report')], white: ['warn', o('機能性化妝品，要審查或報告', 'Functional: review or report')] },
    trap: o('2028 年起分階段強制安全性評估', 'Mandatory safety assessment phases in from 2028'),
    can: [o('保濕、清潔', 'Moisturises, cleanses'), o('審查通過的機能性效果', 'Functional effects that passed review'), o('有客觀數據的說法', 'Statements backed by objective data')],
    cannot: [o('一般產品說美白、抗皺', 'Brightening or wrinkle claims on ordinary products'), o('治療、再生', 'Treats, regenerates'), o('拿不出佐證的數據', 'Figures you cannot prove'), o('讓人以為是藥品', 'Anything that looks like a medicine')],
  },
  asean: {
    types: { basic: ['go', o('每個國家各通報一次', 'Notify in each country')], sun: ['go', o('同一般產品，另備防曬檢測', 'Same route, with SPF tests')], white: ['go', o('同一般產品，不能說逆轉老化', 'Same route, no age-reversal claims')] },
    trap: o('不是單一市場，通報、語言、費用都要逐國處理', 'Not one market: notification, language and fees vary by country'),
    can: [o('讓肌膚不易出油', 'Makes skin feel less oily'), o('看起來較緊緻', 'Skin looks firmer'), o('適合油性肌膚', 'Suitable for oily skin')],
    cannot: [o('預防或逆轉老化', 'Prevents or reverses ageing'), o('治療或預防痘痘', 'Treats or prevents acne'), o('去除疤痕、燃脂', 'Removes scars, burns fat'), o('永久去屑、生髮', 'Ends dandruff for good, grows hair')],
  },
}

// 比較表：每格最多幾個字；key 對應詳細比較（COMPARE_ROWS）
const c = (lv, zh, en) => [lv, o(zh, en)]
export const MATRIX = [
  { g: o('上市前', 'Before launch'), rows: [
    { key: 'who', ...o('要當地公司嗎', 'Local company needed?'), tw: c('go', '不用', 'No'), eu: c('warn', '要，責任人', 'Yes, RP'), us: c('info', '只要代理人', 'Agent only'), jp: c('warn', '要，持許可', 'Yes, licensed'), kr: c('warn', '要，已登記', 'Yes, registered'), asean: c('warn', '要，每國一家', 'Yes, per country') },
    { key: 'notify', ...o('怎麼送件', 'How to file'), tw: c('info', '產品登錄', 'Listing'), eu: c('info', 'CPNP 通報', 'CPNP'), us: c('info', '註冊＋列名', 'Register + list'), jp: c('info', '逐品項申報', 'File each item'), kr: c('info', '報告原料', 'Report formula'), asean: c('info', '逐國通報', 'Notify each') },
    { key: 'valid', ...o('多久要更新', 'Renewal'), tw: c('warn', '3 年', '3 years'), eu: c('go', '不用', 'None'), us: c('warn', '每年', 'Yearly'), jp: c('go', '產品不用', 'None (product)'), kr: c('go', '不用', 'None'), asean: c('warn', '1–5 年', '1–5 years') },
    { key: 'pif', ...o('要 PIF 嗎', 'PIF needed?'), tw: c('warn', '要，16 項', 'Yes, 16 items'), eu: c('warn', '要，含 CPSR', 'Yes, with CPSR'), us: c('info', '留安全紀錄', 'Safety records'), jp: c('info', '留安全資料', 'Safety data'), kr: c('info', '2028 年起', 'From 2028'), asean: c('warn', '要，4 部分', 'Yes, 4 parts') },
    { key: 'keep', ...o('文件留多久', 'Keep files for'), tw: c('info', '5 年', '5 years'), eu: c('info', '10 年', '10 years'), us: c('info', '不良事件 6 年', '6 years (events)'), jp: c('info', '3–5 年', '3–5 years'), kr: c('info', '草案審議中', 'In draft'), asean: c('info', '3 年', '3 years') },
    { key: 'gmp', ...o('GMP 強制嗎', 'GMP mandatory?'), tw: c('warn', '強制', 'Yes'), eu: c('warn', '強制', 'Yes'), us: c('go', '規則未出', 'Not yet'), jp: c('go', '沒有', 'No'), kr: c('go', '建議', 'Advised'), asean: c('warn', '要', 'Yes') },
    { key: 'animal', ...o('動物試驗', 'Animal testing'), tc: 1, tw: c('warn', '原則禁止', 'Mostly banned'), eu: c('warn', '禁止', 'Banned'), us: c('info', '看各州', 'By state'), jp: c('go', '未禁止', 'No ban'), kr: c('warn', '禁止販售', 'Sale banned'), asean: c('go', '未禁止', 'No ban') },
  ] },
  { g: o('標籤', 'Label'), rows: [
    { key: 'lang', ...o('用什麼語言', 'Language'), tw: c('info', '中文', 'Chinese'), eu: c('info', '各國語言', 'Local languages'), us: c('info', '英文', 'English'), jp: c('info', '日文', 'Japanese'), kr: c('info', '韓文', 'Korean'), asean: c('info', '英文或當地', 'English or local') },
    { key: 'expiry', ...o('要標日期嗎', 'Dates required?'), tw: c('warn', '一定要', 'Always'), eu: c('warn', '日期或 PAO', 'Date or PAO'), us: c('go', '不強制', 'No'), jp: c('info', '3 年內變質才要', 'If under 3 years'), kr: c('warn', '一定要', 'Always'), asean: c('warn', '一定要', 'Always') },
    { key: 'allergen', ...o('香料過敏原', 'Fragrance allergens'), tw: c('info', '草案 24 種', 'Draft: 24'), eu: c('warn', '要，最多種', 'Yes, longest list'), us: c('go', '規則未出', 'Not yet'), jp: c('go', '不用', 'No'), kr: c('warn', '要，25 種', 'Yes, 25'), asean: c('info', '依各國', 'By country') },
  ] },
  { g: o('廣告與上市後', 'Ads and after launch'), rows: [
    { key: 'adRule', ...o('廣告看什麼', 'Ads judged by'), tw: c('info', '詞句表', 'Phrase lists'), eu: c('info', '六大準則', 'Six criteria'), us: c('info', '要有佐證', 'Evidence'), jp: c('warn', '限 56 項', '56 claims only'), kr: c('info', '要能證明', 'Proof'), asean: c('info', '宣稱指引', 'Claims guide') },
    { key: 'penalty', ...o('最重的罰', 'Heaviest penalty'), tw: c('info', '罰 500 萬台幣', 'NT$5 million'), eu: c('info', '各國自訂', 'By country'), us: c('info', '扣貨、回收', 'Seizure, recall'), jp: c('info', '銷售額 4.5%', '4.5% of sales'), kr: c('info', '徒刑 3 年', '3 years’ prison'), asean: c('info', '各國自訂', 'By country') },
    { key: 'adverse', ...o('嚴重不良反應多快通報', 'Report serious reactions in'), tw: c('info', '15 天', '15 days'), eu: c('info', '立即', 'At once'), us: c('info', '15 工作天', '15 work days'), jp: c('info', '15 或 30 天', '15 or 30 days'), kr: c('info', '依規定', 'Per MFDS'), asean: c('info', '星國 7–15 天', 'SG 7–15 days') },
  ] },
]
