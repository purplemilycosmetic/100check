/**
 * 試驗週數由產品與配方決定，不分國家，所以各地一律 12 週。
 * 上市時程（/regulations/timeline）
 * 單位：週。seg 依序為 [前置與找當地負責人, 安定性與微生物等試驗, 安全評估・PIF・標籤, 送件與主管機關處理, 進口與放行]
 * 除 legal 註明的法定或官方公布時間外，其餘都是規劃用估計值。
 */
export const PHASES = [
  { zh: '前置：分類、配方檢核、找當地負責人', en: 'Set-up: classification, formula check, local party', c: '#8a94a3' },
  { zh: '試驗：安定性、微生物、防腐效能', en: 'Testing: stability, micro, preservative efficacy', c: '#4f7cac' },
  { zh: '文件：安全評估、PIF、標籤', en: 'Dossier: safety assessment, PIF, labels', c: '#2f8f83' },
  { zh: '送件：登錄、通報或審查', en: 'Filing: listing, notification or review', c: '#d9431f' },
  { zh: '進口：通關、貼標、放行', en: 'Import: customs, relabelling, release', c: '#e0a030' },
]
// 三種試驗同時進行，總長看安定性；extra 只有防曬、美白抗皺需要
export const TESTS = [
  { w: 12, zh: '安定性（加速）', en: 'Stability (accelerated)' },
  { w: 6, zh: '微生物與防腐效能', en: 'Microbiology and preservatives' },
  { w: 8, zh: '防曬或功效試驗', en: 'SPF or efficacy test', extra: true },
]
export const PRODUCT_TYPES = [
  { id: 'basic', zh: '一般保養品', en: 'Ordinary skincare' },
  { id: 'sun', zh: '防曬產品', en: 'Sunscreen' },
  { id: 'white', zh: '美白／抗皺產品', en: 'Brightening / anti-wrinkle' },
]
export const PRODUCT = {
  tw: {
    basic: { seg: [2, 12, 3, 1, 0] }, sun: { seg: [2, 12, 3, 1, 0] }, white: { seg: [2, 12, 3, 1, 0] },
    note: {
      zh: '登錄由業者自行上線填報，不是逐件核准，所以送件段很短；時間大多花在 PIF。防曬與美白也走同一流程，但功效要有佐證。',
      en: 'Listing is self-declared online, not approved case by case, so filing is short; most time goes into the PIF. Sunscreen and brightening products follow the same route but need efficacy evidence.',
    },
    legal: [{ zh: '上市、贈送、試用前完成登錄', en: 'List before supply, gifts or trials' }, { zh: '登錄效期 3 年', en: 'Listing valid for 3 years' }],
  },
  eu: {
    basic: { seg: [4, 12, 4, 1, 2] }, sun: { seg: [4, 12, 4, 1, 2] }, white: { seg: [4, 12, 4, 1, 2] },
    note: {
      zh: '關鍵是責任人（RP）和 CPSR。CPNP 是通報，填完即可上市；含奈米材料者現行須提前 6 個月通報。',
      en: 'The Responsible Person and the CPSR drive the schedule. CPNP is a notification, not an approval. Products with nanomaterials currently need 6 months’ prior notification.',
    },
    legal: [{ zh: '上市前完成 CPNP 通報', en: 'Notify in CPNP before placing on the market' }, { zh: '奈米材料：上市前 6 個月（Omnibus VI 生效後取消等待期）', en: 'Nanomaterials: 6 months before (waiting period removed once Omnibus VI applies)' }],
  },
  us: {
    basic: { seg: [3, 12, 3, 0, 2], after: 17 }, sun: { seg: [4, 12, 4, 4, 2], after: 0 }, white: { seg: [3, 12, 3, 0, 2], after: 17 },
    note: {
      zh: '一般化妝品可以先上市再列名，期限是開始銷售後 120 天。防曬是 OTC 藥品，要改走藥品工廠登記與產品列名。美白、抗皺只能描述外觀，否則會變成藥品。',
      en: 'Ordinary cosmetics may launch first and be listed within 120 days of marketing. Sunscreen is an OTC drug and follows drug establishment registration and listing. Brightening and wrinkle claims must stay on appearance.',
    },
    legal: [{ zh: '新產品：開始銷售後 120 天內列名', en: 'New product: list within 120 days of marketing' }, { zh: '每年更新列名', en: 'Update listing annually' }],
  },
  jp: {
    basic: { seg: [6, 12, 3, 2, 3] }, sun: { seg: [6, 12, 3, 2, 3] }, white: { seg: [6, 12, 6, 20, 3] },
    note: {
      zh: '一般化妝品和防曬只要申報，不審查。美白、抗皺屬醫藥部外品，要逐品項承認，是六地之中最長的一段。若自行申請製造販賣業許可，另加約 1 至 3 個月。',
      en: 'Cosmetics and sunscreens are filed, not reviewed. Brightening and anti-wrinkle products are quasi-drugs needing product approval, the longest step of all six. Obtaining your own marketing licence adds about 1 to 3 months.',
    },
    legal: [{ zh: '醫藥部外品審查：行政端 4.5 個月（70 百分位）', en: 'Quasi-drug review: 4.5 months on the agency side (70th percentile)' }, { zh: '許可處理：兵庫縣公布 30 至 90 日', en: 'Licence processing: 30 to 90 days (Hyogo Prefecture)' }],
  },
  kr: {
    basic: { seg: [4, 12, 3, 1, 3] }, sun: { seg: [4, 12, 3, 12, 3] }, white: { seg: [4, 12, 3, 12, 3] },
    note: {
      zh: '一般產品不用逐件核准。防曬、美白、抗皺屬機能性，要審查或報告；符合公告條件能改走「報告」時，會比圖上短很多。',
      en: 'Ordinary products need no product approval. Sunscreen, brightening and anti-wrinkle products are functional cosmetics needing review or a report; the report route is much shorter than shown.',
    },
    legal: [{ zh: '機能性審查：處理期間 60 日（圖上以 12 週估）', en: 'Functional review: 60 days processing (drawn as 12 weeks)' }, { zh: '責任販賣業登記：10 日', en: 'Responsible distributor registration: 10 days' }],
  },
  asean: {
    basic: { seg: [4, 12, 4, 3, 2] }, sun: { seg: [4, 12, 4, 3, 2] }, white: { seg: [4, 12, 4, 3, 2] },
    note: {
      zh: '以「單一國家」估算。多國可以同時送件，但印尼整體常需 3 至 4 個月，文件公認證也會拉長前置。',
      en: 'Drawn for a single country. Several countries can be filed in parallel, but Indonesia often takes 3 to 4 months overall, and legalising documents lengthens set-up.',
    },
    legal: [{ zh: '越南：文件齊全後 5 個工作天', en: 'Vietnam: 5 working days once complete' }, { zh: '印尼：審查上限 14 個工作天', en: 'Indonesia: up to 14 working days' }, { zh: '菲律賓：審查 12 個工作天', en: 'Philippines: 12 working days evaluation' }],
  },
}

// 工廠端：gmp = GMP 改善與驗證週數；reg = 向目標市場登記或備妥文件的週數
export const FACTORY = {
  tw: { must: true, gmp: 18, reg: 1 },
  eu: { must: true, gmp: 18, reg: 1 },
  us: { must: false, gmp: 18, reg: 4 },
  jp: { must: false, gmp: 18, reg: 2 },
  kr: { must: false, gmp: 18, reg: 1 },
  asean: { must: true, gmp: 18, reg: 4 },
}
export const FACTORY_ROWS = [
  {
    zh: '工廠要向當地登記嗎', en: 'Does the factory register locally?',
    tw: { zh: '國內廠須有工廠登記；國外廠不另登記，但要能證明符合 GMP', en: 'Domestic plants need factory registration; foreign plants do not register but must show GMP compliance' },
    eu: { zh: '不用', en: 'No' },
    us: { zh: '要。向 FDA 註冊，並指定美國代理人', en: 'Yes. Register with FDA and appoint a US agent' },
    jp: { zh: '要。進口前向 PMDA 申報外國製造業者', en: 'Yes. Foreign manufacturer filing with PMDA before import' },
    kr: { zh: '國外廠不用；韓國境內製造業者須登記', en: 'Not for foreign plants; manufacturers in Korea must register' },
    asean: { zh: '國外廠多半不用，但通報時要填製造廠資料', en: 'Mostly not for foreign plants, but plant details go in the notification' },
  },
  {
    zh: 'GMP 是否強制', en: 'Is GMP mandatory?',
    tw: { zh: '強制，2026/7/1 起全面適用', en: 'Yes, all cosmetics from 1 Jul 2026' },
    eu: { zh: '強制，依 ISO 22716 可推定符合', en: 'Yes, ISO 22716 gives presumption of conformity' },
    us: { zh: '規則尚未公布，建議先依 ISO 22716', en: 'Rule not issued yet; ISO 22716 recommended' },
    jp: { zh: '未強制，日本客戶常要求', en: 'Not mandatory, but Japanese clients often ask' },
    kr: { zh: '建議制（CGMP）', en: 'Recommended (CGMP)' },
    asean: { zh: '須符合東協 GMP 指引', en: 'ASEAN GMP guidelines apply' },
  },
  {
    zh: '由誰送件', en: 'Who files?',
    tw: { zh: '製造或輸入業者', en: 'Manufacturer or importer' },
    eu: { zh: '工廠不送件，把文件交給責任人', en: 'Factory files nothing; documents go to the RP' },
    us: { zh: '工廠所有人或營運者', en: 'Plant owner or operator' },
    jp: { zh: '國外工廠，實務多由日方代辦', en: 'Foreign plant, usually via the Japanese partner' },
    kr: { zh: '工廠不送件，由責任販賣業者辦理', en: 'Factory files nothing; the responsible distributor does' },
    asean: { zh: '當地通報公司', en: 'Local notification holder' },
  },
  {
    zh: '更新與變更', en: 'Renewal and changes',
    tw: { zh: '持續符合，由食藥署赴廠查核', en: 'Ongoing compliance, TFDA site inspections' },
    eu: { zh: '持續符合', en: 'Ongoing compliance' },
    us: { zh: '每 2 年更新；變更 60 天內通知', en: 'Every 2 years; changes within 60 days' },
    jp: { zh: '有變更時辦理變更申報', en: 'File changes when they occur' },
    kr: { zh: '無登記更新', en: 'No registration to renew' },
    asean: { zh: '隨產品通報更新', en: 'Updated with the product notification' },
  },
  {
    zh: '工廠要準備的文件', en: 'Documents from the factory',
    tw: { zh: 'GMP 證明或聲明、製程、批次與檢驗紀錄', en: 'GMP certificate or statement, process, batch and test records' },
    eu: { zh: 'GMP 聲明、製程、規格、原料資料、檢驗報告', en: 'GMP statement, process, specs, raw material data, test reports' },
    us: { zh: 'FEI、註冊號、安全佐證所需的試驗資料', en: 'FEI, registration number, data for safety substantiation' },
    jp: { zh: '成分表、製程、規格、檢驗結果', en: 'Formula, process, specs, test results' },
    kr: { zh: '製造證明、成分表、檢驗成績、動物試驗聲明', en: 'Manufacturing certificate, formula, test results, animal testing statement' },
    asean: { zh: 'GMP 證明、授權書、自由銷售證明（依國家）', en: 'GMP certificate, letter of authorisation, free sale certificate (by country)' },
  },
  {
    zh: '到當地後還要加工嗎', en: 'Any local processing?',
    tw: { zh: '加貼中文標籤', en: 'Chinese label' },
    eu: { zh: '標籤要有責任人資訊與當地語言', en: 'RP details and local language on label' },
    us: { zh: '標籤可在原廠完成', en: 'Label can be finished at the plant' },
    jp: { zh: '在日本貼標、檢查、保管須有製造業許可', en: 'Labelling, inspection and storage in Japan need a manufacturing licence' },
    kr: { zh: '由責任販賣業者檢驗後放行，符合條件可免檢', en: 'Tested and released by the responsible distributor; exemptions exist' },
    asean: { zh: '依各國語言加貼標籤', en: 'Local-language label by country' },
  },
]
