'use strict';

const messages = {
  en: {
    title: 'UK Student Loan Calculator (2026–27)',
    skipToMain: 'Skip to calculator',
    appName: 'UK Student Loan 2026–27',
    appSub: 'Plans 1/2/4/5 (9%) · Concurrent Postgrad (+6% above £21k) · Write-Off',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone single-file HTML',
    about: 'About',
    close: 'Close',
    lawBadge: 'UK SLC / HMRC 2026–27 (Eff. 6 Apr 2026): Plan 1 £26,900 · Plan 2 £29,385 · Plan 4 £33,795 · Plan 5 £25,000 @ 9% · Postgrad £21,000 @ 6%',
    msAnnual: 'Annual Total',
    msMonthly: 'Monthly PAYE',
    msMarginal: 'Marginal Rate',
    inputsHeading: 'Income & Loan Plans (2026–27)',
    resetBtn: 'Reset',
    presetPlan2: 'Plan 2 (£39.4k)',
    presetPlan2Pg: 'Plan 2 + PG',
    presetPlan5: 'Plan 5 (£35k)',
    presetPlan4: 'Plan 4 (£43.8k)',
    lblIncome: 'Gross Annual Income (GBP £)',
    hintIncome: 'Annual gross PAYE or Self Assessment income (0–5,000,000 GBP, ungrouped, up to 2 decimal places).',
    lblUndergrad: 'Undergraduate Plan (9%)',
    optPlan1: 'Plan 1 (£26,900 · 9%)',
    optPlan2: 'Plan 2 (£29,385 · 9%)',
    optPlan4: 'Plan 4 (£33,795 · 9%)',
    optPlan5: 'Plan 5 (£25,000 · 9%)',
    optNone: 'None (Postgrad only)',
    hintUndergrad: 'Plan 1 (25y write-off), Plan 2 (30y), Plan 4 Scotland (30y), Plan 5 (40y). Select None if you only hold a Postgraduate Loan.',
    lblPostgrad: 'Postgraduate Loan (6%)',
    optPgNo: 'No Postgraduate Loan',
    optPgYes: 'Yes (+6% above £21,000)',
    hintPostgrad: 'Collected concurrently alongside any Undergraduate plan (9% + 6% = 15% combined marginal rate above both thresholds; 30y write-off).',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: '2026–27 Repayment Breakdown',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiAnnual: 'Total Annual Repayment',
    kpiMonthly: 'Monthly PAYE Deduction',
    kpiMarginal: 'Combined Marginal Rate',
    kpiWeekly: 'Weekly PAYE Estimate',
    breakdownHeading: 'Statutory 2026–27 Plan-by-Plan Details',
    rowUgThreshold: 'Undergraduate Threshold (2026–27)',
    rowUgExcess: 'Income Above UG Threshold',
    rowUgAnnual: 'Undergraduate Annual (9%)',
    rowUgMonthly: 'Undergraduate Monthly PAYE',
    rowPgThreshold: 'Postgraduate Threshold (2026–27)',
    rowPgExcess: 'Income Above PG Threshold',
    rowPgAnnual: 'Postgraduate Annual (6%)',
    rowPgMonthly: 'Postgraduate Monthly PAYE',
    rowTotalAnnual: 'Combined Annual Repayment',
    rowEffectiveRate: 'Effective % of Gross Income',
    rowWriteOff: 'Statutory Write-Off Term',
    stConcurrent15: 'Concurrent Undergraduate (9%) + Postgraduate (6%) active: 15% combined marginal repayment above both thresholds.',
    stConcurrentPgOnly: 'Both plans selected, but income is below the Undergraduate threshold — only Postgraduate (6% above £21,000) is currently deducted.',
    stSingleActive: 'Single loan plan repayment active under 2026–27 HMRC / SLC thresholds.',
    stBelowThreshold: 'Gross income is at or below all selected 2026–27 thresholds — £0.00 statutory repayment due.',
    stNoLoan: 'No active student loan plans selected — choose an Undergraduate plan and/or Postgraduate Loan.',
    notApplicable: 'Not applicable',
    yearsUnit: 'years',
    errInvalidInput: 'Check highlighted input — enter a valid ungrouped GBP income (0–5,000,000, max 2 decimals).',
    sourcesHeading: 'Legal Basis (2026–27) & Scope Limits',
    caveatText: 'Estimates statutory UK Student Loans Company (SLC) & HMRC 2026–27 repayments offline (effective 6 April 2026 to 5 April 2027). Excludes UK Income Tax, National Insurance, and multi-decade interest compounding. Plan 1 courses starting before 1 Sept 2006 write off at age 65. Not formal financial or tax advice.',
    aboutBody: '100% offline UK 2026–27 Student Loan calculator covering Plan 1 (£26,900), Plan 2 (£29,385), Plan 4 Scotland (£33,795), Plan 5 (£25,000) at 9% plus concurrent Postgraduate Loan (£21,000) at 6% (15% combined marginal deduction). Zero network tracking.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking for updates…',
    latest: 'Already on the latest version.',
    updated: 'Updated — reload to use the new version.',
    updateFailed: 'Update check failed (offline).',
    fixedVersion: 'Standalone offline HTML snapshot (no automatic updates).',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean app link copied to clipboard.',
    csvDone: 'CSV exported.',
    copyFailed: 'Clipboard blocked — copy manually below.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs updated.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was modified in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite saved',
    corruptNotice: 'Saved browser data is unreadable or corrupted.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear data & reset inputs',
    clearFailedNotice: 'Could not clear browser storage — retry below.',
    retryClear: 'Retry clear'
  },
  'zh-TW': {
    title: '英國學貸試算（2026–27）',
    skipToMain: '跳至試算表單',
    appName: '英國學貸試算 2026–27',
    appSub: 'Plan 1/2/4/5（9%）· 並行研究所學貸（£21,000 起 +6%）· 豁免年限',
    langLabel: '語言',
    offlineSave: '離線單檔版',
    offlineTitle: '下載獨立離線 HTML 檔案',
    about: '關於',
    close: '關閉',
    lawBadge: '英國 SLC / HMRC 2026–27（2026/04/06 起）：Plan 1 £26,900 · Plan 2 £29,385 · Plan 4 £33,795 · Plan 5 £25,000（9%）· 研究所 £21,000（6%）',
    msAnnual: '年度總還款',
    msMonthly: '每月扣款',
    msMarginal: '邊際扣款率',
    inputsHeading: '年收入與學貸方案（2026–27）',
    resetBtn: '重設',
    presetPlan2: 'Plan 2（£39.4k）',
    presetPlan2Pg: 'Plan 2 + 研究所',
    presetPlan5: 'Plan 5（£35k）',
    presetPlan4: 'Plan 4（£43.8k）',
    lblIncome: '稅前年收入（英鎊 £）',
    hintIncome: 'PAYE 或 Self Assessment 稅前年所得（0–5,000,000 英鎊，不含逗號，最多兩位小數）。',
    lblUndergrad: '大學部學貸方案（9%）',
    optPlan1: 'Plan 1（£26,900 · 9%）',
    optPlan2: 'Plan 2（£29,385 · 9%）',
    optPlan4: 'Plan 4（£33,795 · 9%）',
    optPlan5: 'Plan 5（£25,000 · 9%）',
    optNone: '無大學部學貸',
    hintUndergrad: 'Plan 1（25 年豁免）、Plan 2（30 年）、Plan 4 蘇格蘭（30 年）、Plan 5（40 年）；僅有研究所學貸請選「無」。',
    lblPostgrad: '研究所學貸（6%）',
    optPgNo: '無研究所學貸',
    optPgYes: '有（£21,000 以上 +6%）',
    hintPostgrad: '與大學部學貸並行扣繳（超過雙重門檻時合計邊際扣款率 9% + 6% = 15%；豁免期 30 年）。',
    saveToggle: '儲存在此瀏覽器',
    clearSaved: '清除已存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: '2026–27 還款試算明細',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享連結',
    printBtn: '列印 A4',
    kpiAnnual: '年度法定總還款',
    kpiMonthly: '每月 PAYE 扣款',
    kpiMarginal: '合計邊際扣款率',
    kpiWeekly: '每週 PAYE 估算',
    breakdownHeading: '2026–27 各方案法定扣款拆解',
    rowUgThreshold: '大學部起扣門檻（2026–27）',
    rowUgExcess: '大學部超額所得',
    rowUgAnnual: '大學部年度還款（9%）',
    rowUgMonthly: '大學部每月 PAYE',
    rowPgThreshold: '研究所起扣門檻（2026–27）',
    rowPgExcess: '研究所超額所得',
    rowPgAnnual: '研究所年度還款（6%）',
    rowPgMonthly: '研究所每月 PAYE',
    rowTotalAnnual: '合計年度總還款',
    rowEffectiveRate: '佔年收入實質比例',
    rowWriteOff: '法定餘額豁免年限',
    stConcurrent15: '大學部（9%）與研究所（6%）並行扣繳中：超過雙門檻之邊際扣款率合計 15%。',
    stConcurrentPgOnly: '已選雙學貸，但目前收入低於大學部門檻，僅扣繳研究所學貸（£21,000 以上 6%）。',
    stSingleActive: '已套用 2026–27 英國 HMRC / SLC 單一學貸法定門檻試算。',
    stBelowThreshold: '稅前年收入未超過所選 2026–27 起扣門檻，法定還款金額為 £0.00。',
    stNoLoan: '尚未選擇任何學貸方案，請選擇大學部方案或開啟研究所學貸。',
    notApplicable: '不適用',
    yearsUnit: '年',
    errInvalidInput: '請檢查標示欄位：請輸入有效的無逗號英鎊年收入（0–5,000,000，最多兩位小數）。',
    sourcesHeading: '法源依據（2026–27）與適用範圍',
    caveatText: '本工具於本機離線依英國 SLC / HMRC 2026–27 年度（2026/04/06–2027/04/05）法定門檻試算，不含所得稅、國民保險（NI）或長年複利模擬；2006/09/01 前入學之 Plan 1 豁免年齡為 65 歲。僅供參考，非正式稅務或財務意見。',
    aboutBody: '100% 離線英國 2026–27 學貸試算工具，涵蓋 Plan 1（£26,900）、Plan 2（£29,385）、Plan 4 蘇格蘭（£33,795）、Plan 5（£25,000）超額 9%，並支援並行研究所學貸（£21,000 起 +6%，合計邊際 15%）。零網路追蹤。',
    browserUpdates: '線上自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '已是最新版本。',
    updated: '已下載更新，重新整理後套用。',
    updateFailed: '檢查更新失敗（目前離線）。',
    fixedVersion: '獨立離線 HTML 快照（不會自動更新）。',
    copied: '已複製試算摘要。',
    shared: '已複製乾淨連結。',
    csvDone: '已匯出 CSV。',
    copyFailed: '剪貼簿受阻，請於下方手動複製。',
    manualCopyLabel: '剪貼簿受阻 — 請全選並複製下方文字：',
    undoNotice: '已更新輸入內容。',
    undoBtn: '復原',
    conflictNotice: '其他分頁修改了已儲存的資料。',
    reloadLatest: '載入最新資料',
    overwriteSaved: '覆蓋已存資料',
    corruptNotice: '瀏覽器已存資料損毀或無法讀取。',
    recoverDefaults: '還原',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除資料並重設輸入',
    clearFailedNotice: '無法清除瀏覽器儲存空間，請重試。',
    retryClear: '重試清除'
  }
};


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined') module.exports = { messages };
