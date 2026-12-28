export const ROWS_EN = {
  law: 'Main law', classify: 'Products classified differently', who: 'Who is responsible', notify: 'Pre-market listing or notification',
  valid: 'Validity', pif: 'Product Information File (PIF)', keep: 'File retention and location', assessor: 'Who signs the safety assessment',
  gmp: 'GMP', ingredient: 'Ingredient control', animal: 'Animal testing', label: 'Required label items', lang: 'Label language', expiry: 'Dates',
  allergen: 'Fragrance allergens', adRule: 'How ads are judged', adMedical: 'Medical claims', adPre: 'Prior ad approval', adGreen: 'Green claims',
  adverse: 'Serious adverse event reporting', trace: 'Supply records', penalty: 'Penalties',
}
export const GROUPS_EN = { 上架前: 'Before launch', 標示: 'Labelling', 廣告: 'Advertising', 上市後: 'After launch', 罰則: 'Penalties' }

// 各項「哪裡不同」的一句話重點
export const DIFFS = {
  law: { zh: '歐盟一部法規直接適用各國；美國另有州法；東協是共同指令，仍由各國執行。', en: 'One EU regulation applies everywhere; the US adds state law; ASEAN shares a directive but enforces nationally.' },
  classify: { zh: '差最多的一項。防曬在美國是藥品、在韓國是機能性、在其他地區是化妝品；美白抗皺在日本是醫藥部外品。', en: 'The widest gap. Sunscreen is a drug in the US, functional in Korea and a cosmetic elsewhere; brightening and wrinkle products are quasi-drugs in Japan.' },
  who: { zh: '歐盟、日本、韓國、東協都要有當地的負責公司；美國只要求標籤上的責任人，國外工廠另設代理人。', en: 'The EU, Japan, Korea and ASEAN need a local company; the US looks to the party on the label, plus an agent for foreign plants.' },
  notify: { zh: '只有歐盟一次通報全區適用。美國可以先上市再列名，其他都要在上市前完成。', en: 'Only the EU covers a whole region with one filing. The US allows listing after launch; others require it before.' },
  valid: { zh: '台灣 3 年要展延；歐盟沒有到期日；東協從 1 年到 5 年都有。', en: 'Taiwan needs renewal every 3 years, the EU has no expiry, and ASEAN ranges from 1 to 5 years.' },
  pif: { zh: '台灣、歐盟、東協要 PIF；美國、日本沒有固定格式；韓國 2028 年起分階段補上。', en: 'Taiwan, the EU and ASEAN need a PIF; the US and Japan have no set format; Korea phases it in from 2028.' },
  keep: { zh: '歐盟 10 年最長，台灣 5 年，東協 3 年。多地銷售建議一律保存 10 年。', en: 'The EU is longest at 10 years, then Taiwan at 5 and ASEAN at 3. If selling widely, keep everything for 10.' },
  assessor: { zh: '台灣和歐盟看學歷，但不互相承認；台灣另要求每年 8 小時訓練。', en: 'Taiwan and the EU both look at qualifications but do not recognise each other’s; Taiwan also requires 8 hours of training a year.' },
  gmp: { zh: '台灣、歐盟、東協為必要；美國規則未定；日本、韓國未強制。拿到 ISO 22716 對六地都有用。', en: 'Required in Taiwan, the EU and ASEAN; pending in the US; not mandatory in Japan or Korea. ISO 22716 helps in all six.' },
  ingredient: { zh: '美國以色素核准最嚴，其他成分較寬；其他地區都有防腐劑與防曬劑正面表列，但上限不同。', en: 'The US is strictest on colours and looser elsewhere; the others keep positive lists for preservatives and UV filters, with different limits.' },
  animal: { zh: '歐盟與韓國連販售都限制；美國看各州；日本與 ACD 沒有全面禁止。', en: 'The EU and Korea restrict sales too; the US depends on the state; Japan and the ACD have no general ban.' },
  label: { zh: '只有台灣要求業者電話、只有韓國要求價格；歐盟一定要有 RP 地址。', en: 'Only Taiwan requires a phone number and only Korea a price; the EU always needs the RP’s address.' },
  lang: { zh: '日本、韓國必須用當地語言；歐盟、東協依銷售國決定，標籤版本會最多。', en: 'Japan and Korea require the local language; the EU and ASEAN depend on the country, so expect the most label versions there.' },
  expiry: { zh: '台灣一律要標日期；歐盟與東協以 30 個月為界；日本以 3 年為界；美國一般化妝品不強制。', en: 'Taiwan always needs dates; the EU and ASEAN draw the line at 30 months, Japan at 3 years; the US does not require them for ordinary cosmetics.' },
  allergen: { zh: '門檻都是 0.001%／0.01%，差在項目數：歐盟擴大後最多，韓國 25 種，台灣草案 24 種。', en: 'The thresholds match (0.001% / 0.01%); the lists differ: the EU’s is longest, Korea has 25, Taiwan’s draft 24.' },
  adRule: { zh: '日本最嚴，只能從 56 項選；台灣有詞句表；歐盟、美國看佐證與消費者理解。', en: 'Japan is strictest, with 56 permitted effects; Taiwan has phrase lists; the EU and US look at evidence and consumer perception.' },
  adMedical: { zh: '六地都禁止。台灣用高額罰鍰，日本、韓國有刑責。', en: 'Banned in all six. Taiwan uses heavy fines; Japan and Korea have criminal penalties.' },
  adPre: { zh: '基本上都不用事前審查；韓國要能在 15 天內補證據。', en: 'Generally none needs prior approval; Korea expects evidence within 15 days.' },
  adGreen: { zh: '歐盟自 2026/9/27 起明文禁止籠統宣稱，其他地區以屬實和佐證為準。', en: 'The EU has banned generic claims since 27 Sep 2026; elsewhere the test is truth and evidence.' },
  adverse: { zh: '台灣 15 日、美國 15 個工作天、日本 15 或 30 日、新加坡最快 7 日；歐盟要求立即。', en: 'Taiwan 15 days, US 15 business days, Japan 15 or 30 days, Singapore as fast as 7 days; the EU says without delay.' },
  trace: { zh: '台灣與日本 5 年，新加坡 2 年。', en: 'Taiwan and Japan 5 years, Singapore 2 years.' },
  penalty: { zh: '台灣以罰鍰為主；日本按銷售額 4.5% 課徵；韓國可停業 1 年；美國常見的是扣留進口與回收。', en: 'Taiwan relies on fines; Japan charges 4.5% of sales; Korea can suspend for a year; the US typically detains imports and recalls.' },
}

// 各地條文出處（§ 為條號；{a} 由語言版本代入法規名稱）
export const CITES = {
  tw: { law: '', classify: '{act} §3', who: '{act} §4', notify: '{act} §4', valid: '{reg}', pif: '{pif} §3', keep: '{pif} §7–8', assessor: '{pif} §4–5', gmp: '{act} §8', ingredient: '{act} §6', animal: '{act} §6', label: '{act} §7', lang: '{act} §7', expiry: '{act} §7', adRule: '{act} §10；{ad} §2–4', adMedical: '{act} §10、§20', adverse: '{act} §12；{sae} §2', trace: '{act} §11；{src} §4', penalty: '{act} §20–23' },
  eu: { who: 'Art. 4', notify: 'Art. 13', pif: 'Art. 11', keep: 'Art. 11', assessor: 'Art. 10', gmp: 'Art. 8', ingredient: 'Arts. 14–15', animal: 'Art. 18', label: 'Art. 19', lang: 'Art. 19(5)', expiry: 'Art. 19', allergen: '(EU) 2023/1545', adRule: 'Art. 20; (EU) 655/2013', adGreen: '(EU) 2024/825', adverse: 'Art. 23', trace: 'Art. 7', penalty: 'Art. 37' },
  us: { classify: '21 USC 321', who: '21 USC 364', notify: '21 USC 364c', valid: '21 USC 364c', pif: '21 USC 364d', keep: '21 USC 364a', assessor: '21 USC 364d', gmp: '21 USC 364b', ingredient: '21 CFR 700, 73–74, 82', label: '21 CFR 701; 21 USC 364e', lang: '21 CFR 701.2', allergen: '21 USC 364e(b)', adRule: '15 USC 45; 21 USC 362', adMedical: '21 USC 321(g)', adverse: '21 USC 364a', penalty: '21 USC 364c, 364g' },
  jp: { classify: '{act} §2', who: '{act} §12', notify: '{act} §14-9', valid: '{act} §12', keep: '{rule} §90', assessor: '{act} §17', label: '{act} §61', expiry: '{act} §61', adRule: '{act} §66', adMedical: '{act} §66、§85', adverse: '{act} §68-10', penalty: '{act} §75-5-2、§85' },
  kr: { classify: '{act} §2', who: '{act} §3', notify: '{act} §4–5', pif: '{act} §4-2', ingredient: '{act} §8', animal: '{act} §15-2', label: '{act} §10', lang: '{act} §12', expiry: '{act} §10', adRule: '{act} §13', adMedical: '{act} §13、§37', adPre: '{act} §14', penalty: '{act} §24、§28、§36–40' },
  asean: { pif: 'ACD Art. 8', keep: 'ACD PIF Guideline', assessor: 'ACD PIF Guideline', gmp: 'ACD GMP Guideline', ingredient: 'ACD Annexes II–VII', label: 'ACD Art. 6, App. II', lang: 'ACD App. II', expiry: 'ACD App. II', adRule: 'ACD App. III', adMedical: 'ACD App. III' },
}
export const ACTS = {
  zh: { tw: { act: '管理法', reg: '產品登錄辦法', pif: 'PIF 辦法', ad: '認定準則', sae: '通報辦法', src: '來源流向辦法' }, jp: { act: '藥機法', rule: '施行規則' }, kr: { act: '化妝品法' } },
  en: { tw: { act: 'Act', reg: 'Listing Regs', pif: 'PIF Regs', ad: 'Ad Criteria', sae: 'Reporting Regs', src: 'Source Regs' }, jp: { act: 'PMD Act', rule: 'Enforcement Regs' }, kr: { act: 'Cosmetics Act' } },
}

// 文案範例英文（順序與 CLAIM_EXAMPLES 相同；每列為 [文案, tw, eu, us, jp, kr, asean]）
export const CLAIMS_EN = [
  ['Treats acne, anti-inflammatory', 'Medical claim, NT$600,000–5,000,000', 'Becomes a medicine', 'Acne products are OTC drugs', 'Quasi-drug or drug only', 'Looks like a medicine', 'Unacceptable under Appendix III'],
  ['Activates follicles, promotes hair growth', 'Annex 1 bans “activates follicles”', 'Changes body function, may be a medicine', 'Hair growth is a drug claim', 'Not allowed for cosmetics', 'Only functional items may claim hair loss relief', 'Unacceptable under Appendix III'],
  ['Moisturises skin', 'Generally acceptable', 'Evidence in the PIF', 'Appearance and feel', 'Within the 56 effects', 'Must be provable', 'Fits cosmetic function'],
  ['Improves fine lines by 30% in 28 days', 'Matching test needed', 'Reliable test needed', '“Look” of lines only, with evidence', 'Beyond the 56; only lines due to dryness', 'Functional review or report first', 'No claim to reverse ageing'],
  ['SPF50 high protection', 'Test report needed', 'Tests needed; labelling guidance applies', 'Not as a cosmetic; OTC drug', 'Can be a cosmetic, tested to standard', 'Functional: review or report', 'Test evidence needed'],
  ['Government approved', 'Listing is not approval', 'Expressly banned', 'Must not imply FDA approval', 'Filing is not approval', 'Only functional items may state reviewed or reported', 'Notification is not approval'],
  ['Preservative-free, so safer', 'True and not misleading', 'Denigrates legal ingredients', 'Must be true; “safer” needs evidence', 'Safety cannot be guaranteed', 'Objective grounds needed', 'Evidence needed'],
  ['Dermatologist recommended', 'True and no implied medical effect', 'Verifiable basis needed', 'True, with connections disclosed', 'Not allowed as a selling point', 'Avoid doctor recommendations', 'Depends on national ad rules'],
  ['Eco-friendly, kind to the planet', 'True and substantiated', 'Generic green claims banned in principle', 'Be specific, not generic', 'Reasonable grounds needed', 'Objective grounds needed', 'Evidence needed'],
  ['Not tested on animals', 'True and substantiated', 'Strict Art. 20 conditions', 'True, with scope explained', 'True and substantiated', 'True, ingredients included', 'True and substantiated'],
]
