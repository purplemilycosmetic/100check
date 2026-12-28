import us from './regions/us'
import jp from './regions/jp'
import kr from './regions/kr'
import asean from './regions/asean'

/**
 * 各國化妝品法規資料（/regulations）
 *
 * 新增地區：在 regions/ 加一個檔案（格式參考 us.js），並放進 REGIONS 最後一行。
 * 分頁、比較表（compare 的鍵值對應 COMPARE_ROWS）、審核流程都會自動多出該地區。
 * 每次查證後請更新 checked 日期。
 */
export const COMPARE_ROWS = [
  { group: '上架前', key: 'law', label: '主要法規' },
  { group: '上架前', key: 'classify', label: '容易分類不同的產品' },
  { group: '上架前', key: 'who', label: '誰要負責' },
  { group: '上架前', key: 'notify', label: '上市前登錄／通報' },
  { group: '上架前', key: 'valid', label: '登錄效期' },
  { group: '上架前', key: 'pif', label: '產品資訊檔案（PIF）' },
  { group: '上架前', key: 'keep', label: 'PIF 保存期限與地點' },
  { group: '上架前', key: 'assessor', label: '安全評估由誰簽' },
  { group: '上架前', key: 'gmp', label: 'GMP' },
  { group: '上架前', key: 'ingredient', label: '成分管制' },
  { group: '上架前', key: 'animal', label: '動物試驗' },
  { group: '標示', key: 'label', label: '必要標示' },
  { group: '標示', key: 'lang', label: '標示語言' },
  { group: '標示', key: 'expiry', label: '日期標示' },
  { group: '標示', key: 'allergen', label: '香料過敏原' },
  { group: '廣告', key: 'adRule', label: '廣告判斷標準' },
  { group: '廣告', key: 'adMedical', label: '醫療效能宣稱' },
  { group: '廣告', key: 'adPre', label: '廣告事前審查' },
  { group: '廣告', key: 'adGreen', label: '環保宣稱' },
  { group: '上市後', key: 'adverse', label: '嚴重不良反應通報' },
  { group: '上市後', key: 'trace', label: '來源流向紀錄' },
  { group: '罰則', key: 'penalty', label: '罰則' },
]

export const REGIONS = [
  {
    id: 'tw',
    name: '台灣',
    authority: '衛生福利部食品藥物管理署（TFDA）、各縣市衛生局',
    checked: '2026-12-28',
    intro: '以《化粧品衛生安全管理法》為母法。產品上市前要完成產品登錄並建立 PIF，廣告採事後查處，違規由衛生局開罰。',
    notices: [
      { tag: '已全面實施', text: '115 年 7 月 1 日起，一般化粧品也必須建立 PIF 並符合 GMP（免工廠登記的固態手工香皂除外）。' },
      { tag: '制度變更', text: '特定用途化粧品的查驗登記已停止適用，防曬、染髮、燙髮、止汗制臭等產品同樣改走產品登錄＋PIF。' },
      { tag: '預告草案', text: '衛福部於 114 年 1 月 21 日預告，α-戊桂皮醛等 24 項香精香料成分超過 0.001%（非沖洗）或 0.01%（沖洗）時須標示實際成分名稱，預定公告日起 1 年後生效。查證時未能確認是否已正式公告。' },
    ],
    sections: [
      {
        title: '產品登錄',
        points: [
          '供應、販賣、贈送、公開陳列或提供試用之前就要完成登錄，贈品和試用品也算（管理法第 4 條）。',
          '登錄效期 3 年，期滿仍要販售者，在到期前 3 個月內辦理展延。',
          '配方成分變更要重新登錄；其他事項辦理變更登錄。',
          '含有公告禁用成分的產品不予登錄。',
        ],
      },
      {
        title: '產品資訊檔案（PIF）',
        points: [
          '共 16 項，從產品基本資料、全成分含量、安定性與微生物試驗，到安全資料簽署。',
          '第 11 至 13 項（安定性、微生物、防腐效能）可由簽署人員評估後敘明理由免除。',
          '自產品最後上市日的次日起至少保存 5 年，存放在標示的業者地址。',
          '主管機關查核前原則上 7 日前通知，緊急或公益情形除外。',
        ],
        link: { to: '/pif', label: '免費 PIF 預檢' },
      },
      {
        title: '標示（管理法第 7 條）',
        points: [
          '品名、用途、用法及保存方法、淨重／容量／數量、全成分、使用注意事項。',
          '製造或輸入業者名稱、地址、電話；輸入產品另標原產地（國）。',
          '製造日期及有效期間（或保存期限）、批號。',
          '以中文或國際通用符號為主，全成分可用英文。特定用途化粧品另標特定成分含量。',
        ],
        link: { to: '/label-generator', label: '中文標籤產生器' },
      },
      {
        title: '成分管制',
        points: [
          '不得含汞、鉛或公告禁用成分；技術上無法避免的微量殘留另有規定。',
          '食藥署公告 5 張表：禁止使用、一般限制、防腐劑、防曬劑、色素。',
          '國內安全評估原則上不得用動物試驗。',
        ],
        link: { to: '/restricted-ingredients', label: '禁限用成分查詢' },
      },
      {
        title: '廣告與宣稱',
        points: [
          '不得虛偽誇大，不得宣稱醫療效能（管理法第 10 條）。',
          '依《認定準則》看整體表現：品名、文字、圖案、影像、聲音合併判斷。',
          '附件一是影響生理機能或改變身體結構的詞句（不可用），附件二是通常得使用的詞句，附件三是成分生理機能詞句，附件四是其他涉及醫療效能的詞句（不可用）。',
          '虛偽誇大罰 4 萬至 20 萬元；醫療效能罰 60 萬至 500 萬元，均可按次處罰。',
        ],
        link: { to: '/ai-audit', label: 'AI 廣告檢核' },
      },
      {
        title: '上市後義務',
        points: [
          '嚴重不良反應或有危害衛生安全之虞，自得知日起 15 日內到食藥署系統通報，相關資料保存 5 年。',
          '產品來源與流向紀錄保存 5 年。',
        ],
      },
    ],
    links: [
      { name: '化粧品衛生安全管理法', url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?PCODE=L0030013', note: '母法' },
      { name: '化粧品衛生安全管理法施行細則', url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0030014', note: '情節重大、製造場所等定義' },
      { name: '化粧品產品登錄辦法', url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0030097', note: '登錄項目、3 年效期、展延' },
      { name: '化粧品產品資訊檔案管理辦法', url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0030098', note: 'PIF 16 項、簽署人員資格' },
      { name: '標示宣傳廣告涉及虛偽誇大或醫療效能認定準則', url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?PCODE=L0030099', note: '附件一至四詞句表' },
      { name: '直接供應來源及流向資料管理辦法', url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0030089', note: '紀錄項目與 5 年保存' },
      { name: '嚴重不良反應及衛生安全危害通報辦法', url: 'https://6laws.net/6law/law3/化粧品嚴重不良反應及衛生安全危害通報辦法.htm', note: '15 日通報（非官方整理版）' },
      { name: '衛福部：化粧品 GMP 三階段實施', url: 'https://mohw.gov.tw/cp-2704-86660-1.html', note: '各階段日期與產品範圍' },
      { name: '食藥署：PIF 建檔說明', url: 'https://www.fda.gov.tw/TC/siteContent.aspx?sid=12524', note: '指引與範例' },
      { name: '食藥署：特定香精或香料成分標示草案', url: 'https://www.fda.gov.tw/TC/newsContent.aspx?cid=4&id=t623380', note: '114/1/21 預告' },
      { name: '食藥署：違規廣告查詢', url: 'https://pmds.fda.gov.tw/illegalad', note: '官方查詢系統' },
    ],
    compare: {
      law: '化粧品衛生安全管理法與其子法',
      classify: '防曬、染髮、燙髮、止汗制臭、非藥用牙膏都屬化粧品',
      who: '製造或輸入業者（受託代工廠不算）',
      notify: '產品登錄，向食藥署登錄',
      valid: '3 年，到期前 3 個月內展延',
      pif: '必備，共 16 項',
      keep: '最後上市日次日起至少 5 年；放在標示的業者地址',
      assessor: '安全資料簽署人員：相關科系畢業並完成安全性評估課程，每年再訓練至少 8 小時',
      gmp: '必須符合，國外製造場所同樣適用',
      ingredient: '5 張公告表：禁用、一般限制、防腐劑、防曬劑、色素',
      animal: '國內安全評估原則禁止，有例外許可',
      label: '品名、用途、用法及保存方法、容量、全成分、注意事項、業者名稱地址電話、原產地、日期、批號',
      lang: '中文或國際通用符號；全成分可用英文',
      expiry: '製造日期及有效期間（或保存期限）',
      allergen: '114/1/21 預告草案：24 項，超過 0.001%（非沖洗）或 0.01%（沖洗）須標示實際名稱，公告後 1 年生效。是否已正式公告請至食藥署確認',
      adRule: '認定準則＋附件詞句表，看整體表現',
      adMedical: '禁止，罰 60 萬至 500 萬元',
      adPre: '不需要，採事後查處',
      adGreen: '須屬實、有佐證，否則屬虛偽誇大',
      adverse: '得知後 15 日內網路通報',
      trace: '保存 5 年',
      penalty: '未登錄、無 PIF、標示不符：1 萬至 100 萬元。禁用成分、GMP：2 萬至 500 萬元。廣告：4 萬至 500 萬元。皆可按次處罰',
    },
    checklist: {
      listing: [
        { t: '確認產品屬於化粧品', d: '施於人體外部、牙齒或口腔黏膜，用於潤澤、清潔、修飾或改善體味。涉及治療就會落入藥品。' },
        { t: '比對全成分', d: '逐一核對禁用與限用成分表，限用成分確認含量與產品類型。', to: '/restricted-ingredients' },
        { t: '確認製造廠符合 GMP', d: '取得 GMP 證明或聲明書，國外廠也需要。' },
        { t: '備妥中文標示', d: '第 7 條各項都要齊全，輸入品加標原產地。', to: '/label-generator' },
        { t: '完成產品登錄', d: '上市、贈送、陳列、試用之前完成，並記下 3 年到期日。' },
        { t: '建立 PIF 並完成安全資料簽署', d: '16 項文件齊全，由簽署人員簽名並載明日期。', to: '/pif' },
        { t: '建立來源流向紀錄', d: '批號、數量、供應對象、交貨日期，保存 5 年。' },
        { t: '設好不良反應通報窗口', d: '確保公司內部能在 15 日內完成通報。' },
      ],
      ads: [
        { t: '收齊所有會被看到的內容', d: '品名、包裝、商品頁、圖片、影片、直播腳本、KOL 貼文都算廣告。' },
        { t: '先刪醫療效能', d: '治療、消炎、殺菌、疾病名稱、藥品或醫材效能都不能出現。' },
        { t: '再查生理機能與身體結構', d: '對照附件一，例如活化毛囊、增強免疫力。' },
        { t: '改用可用詞句', d: '優先採用附件二的通常得使用詞句，或附件三的成分詞句。' },
        { t: '數據與比較都要有佐證', d: '「幾天見效」「改善 xx%」要有相符的試驗報告，並放進 PIF 第 14 項。' },
        { t: '看整體傳達的意思', d: '每個詞都合法，合起來仍可能被認定暗示療效。' },
        { t: '上架前跑一次檢核', d: '用裁罰案例比對，留下審核紀錄。', to: '/ai-audit' },
      ],
    },
  },
  {
    id: 'eu',
    name: '歐盟',
    authority: '歐盟執委會、各會員國主管機關',
    checked: '2026-12-28',
    intro: '以 Regulation (EC) No 1223/2009 為核心，全體會員國直接適用。產品必須有設在歐盟境內的責任人（Responsible Person），上市前完成安全報告（CPSR）、PIF 與 CPNP 通報。',
    notices: [
      { tag: '2026/7/31 起', text: '新投放市場的產品，須依 Regulation (EU) 2023/1545 逐一標示擴大後的香料過敏原；在此之前已投放的產品可流通到 2028/7/31。' },
      { tag: '2026/9/27 起', text: 'Directive (EU) 2024/825 適用。「環保」「綠色」「可生物分解」等籠統宣稱，除非能證明公認的優異環境表現，否則禁止；碳抵換式的「碳中和」產品宣稱也禁止。舊庫存沒有過渡期。' },
      { tag: '即將生效', text: 'Omnibus VI 修正案已於 2026/11/19 經理事會通過，公布於官方公報 20 天後生效。內容包括 CMR 物質分階段退場、網路販售須在購買前顯示主要標示資訊（生效後 12 個月起適用）、取消奈米材料 6 個月等待期。查證時未能確認是否已刊登公報，引用前請再查。' },
    ],
    sections: [
      {
        title: '責任人（RP）',
        points: [
          '沒有歐盟境內責任人的產品，不得投放歐盟市場（第 4 條）。',
          '進口產品預設由進口商擔任；可用書面委任另一位設在歐盟的人。',
          '台灣品牌直接賣到歐盟，要先找好 RP，它的名稱和地址要印在包裝上。',
          'RP 要對安全、PIF、通報、標示與宣稱負責。',
        ],
      },
      {
        title: '化粧品安全報告（CPSR）',
        points: [
          '上市前必須完成，依附件一分成 A 部分（安全資訊）與 B 部分（安全評估），並持續更新。',
          '評估人須具藥學、毒理學、醫學或類似學科的大學學歷，或經會員國認定的同等學歷。',
          '台灣的安全資料簽署人員證書不會自動等同歐盟評估人資格，送件前請先跟 RP 確認。',
        ],
        link: { to: '/safety-assessment', label: '安全評估說明' },
      },
      {
        title: '產品資訊檔案（PIF）',
        points: [
          '內容：產品描述、CPSR、製造方法與 GMP 聲明、功效宣稱佐證、動物試驗資料。',
          '最後一批投放市場後保存 10 年，比台灣長。',
          '放在標示上的 RP 地址，並使用當地主管機關容易理解的語言。',
        ],
      },
      {
        title: 'CPNP 通報與奈米材料',
        points: [
          '上市前由 RP 在 CPNP 免費線上通報，一次通報全歐盟有效，不需再逐國辦理。',
          'CPNP 是通報，不是核准，不能宣稱「歐盟核准」。',
          '含奈米材料的產品另需通報；現行規定為上市前 6 個月，Omnibus VI 生效後將取消這段等待期。',
        ],
      },
      {
        title: '標示（第 19 條）',
        points: [
          'RP 名稱與地址、進口品的原產國、內容量、使用注意事項、批號、產品功能、成分表。',
          '最短保存期限 30 個月以下標示到期日；超過 30 個月改標開封後使用期限（PAO）。',
          '成分依重量由多到少排列，奈米成分後加註 [nano]，香精可寫 parfum。',
          '內容量、日期、注意事項與功能等，要用銷售國規定的語言。',
          '香料過敏原超過 0.001%（停留型）或 0.01%（沖洗型）須逐一列出。',
        ],
      },
      {
        title: '成分管制',
        points: [
          '附件二禁用、附件三限用、附件四色料、附件五防腐劑、附件六紫外線吸收劑。後三者是正面表列，不在表上就不能作該用途。',
          'CMR 物質原則禁用，附件經常更新，出貨前要用最新合併版本重查。',
          '成品與成分的動物試驗、以及經動物試驗產品的上市，均受禁止（第 18 條）。',
        ],
      },
      {
        title: '廣告與宣稱（六大共同準則）',
        points: [
          '合法：不得暗示經主管機關核准，也不得把「符合法規」當成賣點。',
          '真實：宣稱含有某成分就必須真的添加，成分功效不能直接當成產品功效。',
          '有佐證：證據要符合當前方法，並與產品和宣稱相符。',
          '誠實：不得超出證據，也不能把同類產品都有的特點說成獨有。',
          '公平：不得貶低競爭者，也不得貶低合法使用的成分。',
          '讓消費者能知情選擇：內容要清楚易懂。',
        ],
      },
      {
        title: '上市後義務',
        points: [
          '嚴重不良反應（SUE）由 RP 與經銷商立即通報發生地會員國主管機關（第 23 條）。',
          'RP 須讓公眾容易取得部分成分資訊與既有不良反應資料（第 21 條）。',
        ],
      },
    ],
    links: [
      { name: 'Regulation (EC) No 1223/2009', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A32009R1223', note: '化粧品主法規；請切換到最新合併版本' },
      { name: 'Regulation (EU) No 655/2013', url: 'https://eur-lex.europa.eu/eli/reg/2013/655/oj', note: '宣稱六大共同準則' },
      { name: 'Regulation (EU) 2023/1545', url: 'https://eur-lex.europa.eu/eli/reg/2023/1545/oj', note: '香料過敏原標示' },
      { name: 'Directive (EU) 2024/825', url: 'https://eur-lex.europa.eu/eli/dir/2024/825/oj', note: '環保宣稱、反漂綠' },
      { name: '執委會：化粧品法規總覽', url: 'https://single-market-economy.ec.europa.eu/sectors/cosmetics/legislation_en', note: '歷次修正清單' },
      { name: '執委會：CPNP 通報入口', url: 'https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-product-notification-portal_en', note: '說明與操作手冊' },
      { name: '執委會：香料過敏原標示', url: 'https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-products-specific-topics/fragrance-allergens-labelling_en', note: '門檻與過渡期說明' },
      { name: 'CosIng 成分資料庫', url: 'https://ec.europa.eu/growth/tools-databases/cosing/', note: '查附件限制；法律效力以 EUR-Lex 為準' },
      { name: 'SCCS Notes of Guidance（第 12 版）', url: 'https://health.ec.europa.eu/publications/sccs-notes-guidance-testing-cosmetic-ingredients-and-their-safety-evaluation-12th-revision_en', note: '安全評估測試指引' },
      { name: 'Omnibus VI 進度說明', url: 'https://ceway.eu/news/november-monthly-roundup-2/', note: '業界整理，非官方' },
    ],
    compare: {
      law: 'Regulation (EC) No 1223/2009，各國直接適用',
      classify: '防曬、染髮、止汗、牙膏原則上屬化粧品',
      who: '歐盟境內的責任人（RP）；進口品預設為進口商',
      notify: 'CPNP 線上通報，由 RP 辦理，全歐盟一次',
      valid: '法規未設效期；資料有變動要更新',
      pif: '必備，5 大類，核心是 CPSR',
      keep: '最後一批投放市場後 10 年；放在標示的 RP 地址',
      assessor: '具藥學、毒理、醫學或類似學歷，或會員國認定同等學歷者',
      gmp: '必須符合；依調和標準（ISO 22716）製造可推定符合',
      ingredient: '附件二至六，另原則禁用 CMR 物質',
      animal: '成品、成分試驗與相關產品上市均受禁止',
      label: 'RP 名稱地址、原產國、內容量、注意事項、批號、產品功能、成分表',
      lang: '依銷售國規定，賣幾國就要顧幾種語言；成分用 INCI',
      expiry: '30 個月以下標到期日；超過則標 PAO',
      allergen: '超過 0.001%（停留）或 0.01%（沖洗）須逐一列出',
      adRule: '六大共同準則，看一般消費者的理解',
      adMedical: '禁止；宣稱治療會被視為藥品，改適用藥品法規',
      adPre: '歐盟層級不需要；各國廣告規範另查',
      adGreen: '籠統環保宣稱與碳抵換式宣稱禁止（2026/9/27 起）',
      adverse: 'RP 與經銷商須立即通報發生國主管機關',
      trace: '須能提供上下游供應對象資料',
      penalty: '由各會員國自訂，須有效、合比例且具嚇阻力；可要求下架、回收',
    },
    checklist: {
      listing: [
        { t: '確認在歐盟也屬於化粧品', d: '同一產品在兩地分類可能不同，含治療宣稱會變成藥品。' },
        { t: '簽妥歐盟責任人', d: '書面委任，確認對方會保存 PIF、處理通報與主管機關聯繫。' },
        { t: '用附件二至六重查配方', d: '台灣合法不代表歐盟合法，特別留意 CMR、防腐劑、防曬劑與色料。' },
        { t: '取得 GMP 證明', d: 'ISO 22716 證書或聲明。' },
        { t: '完成 CPSR', d: '由符合歐盟資格的評估人簽署，A、B 兩部分齊全。' },
        { t: '整理 PIF', d: '交給 RP 保存 10 年，語言符合當地要求。' },
        { t: '重做標籤', d: '加上 RP 地址、PAO 或到期日、擴大後的香料過敏原，並翻成銷售國語言。' },
        { t: '完成 CPNP 通報', d: '由 RP 在上市前通報；含奈米材料者提早作業。' },
        { t: '建立 SUE 通報流程', d: '和 RP、經銷商約定誰在何時通報。' },
      ],
      ads: [
        { t: '收齊所有宣稱', d: '文字、名稱、商標、圖片與符號都算，不論明示或暗示。' },
        { t: '刪除治療與疾病字眼', d: '會讓產品被當成藥品。' },
        { t: '刪除「歐盟核准」「CPNP 認證」', d: 'CPNP 只是通報，不能暗示獲得核准。' },
        { t: '逐條對應佐證', d: '每個功效宣稱都要能在 PIF 找到相符的試驗或文獻。' },
        { t: '檢查「不含 XX」', d: '不得貶低合法成分，也不能把法規本來就禁止的成分拿來當賣點。' },
        { t: '檢查「未經動物試驗」', d: '成品、原型、成分與供應商都沒有做過，也沒有使用新做動物試驗的成分，才可以寫。' },
        { t: '檢查環保字眼', d: '籠統的「環保、綠色、天然友善」要改成具體且看得到說明的內容，永續標章須有認證制度。' },
        { t: '確認銷售國規定', d: '語言、網紅揭露與罰則由各國規定。' },
      ],
    },
  },
  us, jp, kr, asean,
]

// 同一句文案在各地的判斷方向（鍵值為地區 id）
export const CLAIM_EXAMPLES = [
  {
    claim: '治療痘痘、消炎',
    tw: { r: 'no', t: '醫療效能，60 萬至 500 萬元' }, eu: { r: 'no', t: '會被視為藥品' },
    us: { r: 'no', t: '抗痘屬 OTC 藥品' }, jp: { r: 'no', t: '須為醫藥部外品或藥品' },
    kr: { r: 'no', t: '會被誤認為藥品' }, asean: { r: 'no', t: '附錄三列為不可用' },
  },
  {
    claim: '活化毛囊、促進生髮',
    tw: { r: 'no', t: '附件一列「活化毛囊」為不可用' }, eu: { r: 'no', t: '生髮屬改變生理功能，可能落入藥品' },
    us: { r: 'no', t: '生髮屬藥品宣稱' }, jp: { r: 'no', t: '化妝品不得宣稱生髮' },
    kr: { r: 'no', t: '僅機能性可宣稱緩解掉髮' }, asean: { r: 'no', t: '附錄三列為不可用' },
  },
  {
    claim: '保濕、滋潤肌膚',
    tw: { r: 'ok', t: '通常得使用' }, eu: { r: 'ok', t: 'PIF 要有佐證' },
    us: { r: 'ok', t: '外觀與觸感描述' }, jp: { r: 'ok', t: '在 56 項內' },
    kr: { r: 'ok', t: '須能佐證' }, asean: { r: 'ok', t: '符合化妝品功能' },
  },
  {
    claim: '28 天改善細紋 30%',
    tw: { r: 'warn', t: '需相符的試驗佐證' }, eu: { r: 'warn', t: '需方法可靠的試驗' },
    us: { r: 'warn', t: '限細紋「外觀」，且要有佐證' }, jp: { r: 'no', t: '超出 56 項；僅可說乾燥小細紋' },
    kr: { r: 'warn', t: '抗皺須先有機能性審查或報告' }, asean: { r: 'warn', t: '不得宣稱逆轉老化' },
  },
  {
    claim: 'SPF50 高效防曬',
    tw: { r: 'warn', t: '需檢測報告' }, eu: { r: 'warn', t: '需檢測，標示方式另有建議' },
    us: { r: 'no', t: '以化妝品販售不可；屬 OTC 藥品' }, jp: { r: 'warn', t: '可為化妝品，需依標準檢測' },
    kr: { r: 'warn', t: '屬機能性，須審查或報告' }, asean: { r: 'warn', t: '需檢測佐證' },
  },
  {
    claim: '政府核准',
    tw: { r: 'no', t: '登錄不是核准' }, eu: { r: 'no', t: '共同準則明文禁止' },
    us: { r: 'no', t: '不得暗示 FDA 核准' }, jp: { r: 'no', t: '申報不是核准' },
    kr: { r: 'warn', t: '僅機能性可標示已審查或報告' }, asean: { r: 'no', t: '通報不是核准' },
  },
  {
    claim: '不含防腐劑，更安全',
    tw: { r: 'warn', t: '須屬實且不誤導' }, eu: { r: 'no', t: '貶低合法成分' },
    us: { r: 'warn', t: '須屬實，「更安全」要有佐證' }, jp: { r: 'no', t: '不得保證安全性' },
    kr: { r: 'warn', t: '須有客觀依據' }, asean: { r: 'warn', t: '須有佐證' },
  },
  {
    claim: '皮膚科醫師推薦',
    tw: { r: 'warn', t: '須屬實，且不得暗示療效' }, eu: { r: 'warn', t: '須有可驗證的依據' },
    us: { r: 'warn', t: '須屬實並揭露利益關係' }, jp: { r: 'no', t: '不得以醫師推薦為賣點' },
    kr: { r: 'no', t: '避免醫師推薦說法' }, asean: { r: 'warn', t: '依各國廣告規定' },
  },
  {
    claim: '環保、對地球友善',
    tw: { r: 'warn', t: '須屬實、有佐證' }, eu: { r: 'no', t: '籠統環保宣稱原則禁止' },
    us: { r: 'warn', t: '須具體說明，避免籠統' }, jp: { r: 'warn', t: '須有合理依據' },
    kr: { r: 'warn', t: '須有客觀依據' }, asean: { r: 'warn', t: '須有佐證' },
  },
  {
    claim: '未經動物試驗',
    tw: { r: 'warn', t: '須屬實、有佐證' }, eu: { r: 'warn', t: '須符合第 20 條的嚴格條件' },
    us: { r: 'warn', t: '須屬實，說清楚範圍' }, jp: { r: 'warn', t: '須屬實、有佐證' },
    kr: { r: 'warn', t: '須屬實，原料也要確認' }, asean: { r: 'warn', t: '須屬實、有佐證' },
  },
]
