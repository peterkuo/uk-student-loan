# uk-student-loan 專案知識庫

> 最後壓縮日期：2026-12-26
> 本檔為 `uk-student-loan` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 讓英國畢業生在 10 秒內看懂自己的學貸（Plan 1/2/4/5 & Postgrad）在 25/30/40 年豁免期前是否還得完，避免「以為多還省利息、結果只是把本來會被豁免的餘額白白送給政府」。

### 🏛️ 不可動憲法原則
- **(A) 類硬地區限定（`GB`）**：綁定英國 SLC 法規與 2026–27 稅制，嚴格採 en-GB 拼字與術語，並於結果區與「？」明確標示試算免責聲明與依據年度。
- **80/20 極簡與無印美學（TASTE.md）**：零廉價 emoji、等寬數字防抖動、純 SVG 曲線、100% 本機零上傳、離線單檔完整可用。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-26`：「Simulates UK Student Loan (Plan 1/2/4/5 & Postgrad) repayments vs 30/40-year write-off so graduates can see whether overpaying saves money or wastes cash.」
- `2026-12-26`：「介面語系：僅提供目標地區英文（`en`，符合 GB 當地拼字與術語，例如 en-GB 英式英文），免硬翻 18 語 UI。公開清單用的 `tools/directory-names.json` 仍須填齊 18 語系簡短名稱（並註明適用地區）。」

## 💡 第二層：給人看的技術真相與決策依據

- `2026-12-26`｜**第 1 年固定用 2026–27 官方數值、第 2 年起追蹤 Future RPI**：GOV.UK 2026–27 年度採用 2026 年 3 月 RPI `4.1%` 與 Plan 2/Postgrad `6.0%` 利率上限；為避免單改「未來 RPI」就扭曲當年度真實扣款，模擬器第 1 年鎖定 2026–27 真實門檻與上限，第 2 年起再套用使用者設定的薪資成長率與未來 RPI。
- `2026-12-26`｜**Single-locale `en` 與 `tools/verify.mjs` 配合**：Beta 期僅留 `en` 單語 UI，因此移除主畫面語言下拉選單以保護手機首屏空間，並調整專案 `tools/verify.mjs` 驗證 `en` 與 18 語 `directory-names.json`。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策
- `2026-12-26`｜**採用月複利近似 SLC 日計息月結**：SLC 實務採 `annualRate / 365` 日計息、按月滾入本金；使用 `ratePct / 100 / 12` 按月模擬誤差 < 0.05%/yr，同時運算極快且易於年度表格稽核。
- `2026-12-26`｜**分享鍵置於結果區（R053 帶參數計算器）**：依 R053 原則，試算結果帶完整 URL Hash 參數與 GBP 摘要文案（R102），放置於結果區操作列而非隱藏進「？」。

### 踩坑與解法
- `2026-12-26`｜**`history.mjs` `fixedHTML` 嚴格檢查 `localStorage` 與 `href/src`**：`offline.html` 中任何 `localStorage` 字樣若未緊接 `.getItem(` / `.setItem(` / `.removeItem(`（連註解也不行），或出現白名單 `#feedback` 以外的 `href=`/`src=`，封存都會報錯；因此「查看其他應用程式 ↗」放入 `<!-- web:install -->` 區段，且 `app.js` 註解避免寫出裸 `localStorage`。

### 🚫 故意不做／已否決方案（Anti-Patterns）
- `2026-12-26`｜**暫不實作多筆學貸同時合併計算（如 Plan 2 + Postgrad 雙軌扣款）**：避免首版輸入表單膨脹破壞 80/20 單手操作體驗，待使用者需求明確後再評估擴充。
- `2026-12-26`｜**不引入外部 Chart.js 等 CDN 圖表套件**：全數以原生 `<svg>` 繪製，確保離線單檔 `offline.html` 永久可用。

## 📥 第四層：近期討論收件區（待壓縮）

（無）
