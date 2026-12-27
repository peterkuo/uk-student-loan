# uk-student-loan 交接紀錄

## 目標與使用情境
- **產品定位**：UK Student Loan Write-Off（`v001 · Beta`），專為英國（`GB`）大學與研究所畢業生設計的學貸還款 vs 豁免期（25 / 30 / 40 年）本機試算模擬器，直覺回答「額外提前還款（Overpaying）究竟能省利息，還是白白浪費現金」。
- **地區分類**：**(A) 硬法規／硬格式地區限定 App**，地區代碼 `GB`，公開清單投遞標註 **`data-region="GB"`**。
- **介面語系**：Beta 期僅提供目標地區英式英文（`en` / en-GB 術語），免硬翻 18 語 UI；`tools/directory-names.json` 已填齊全部 18 語系簡短名稱並附英國識別。

## 採用之官方常數與免責聲明
- 採用 GOV.UK / SLC **2026–27** 稅務年度門檻與 2026 年 3 月 RPI（`4.1%`）：
  - **Plan 1**：門檻 £26,900/yr、還款率 9%、25 年豁免（2006/9 前舊制為 65 歲，於「？」說明附註）、利率 4.1%（追蹤設定 RPI）。
  - **Plan 2**：門檻 £29,385/yr、上限門檻 £52,885/yr、還款率 9%、30 年豁免、浮動利率 RPI 至 RPI+3%（第 1 年適用 2026–27 政府上限 6.0%）。
  - **Plan 4**：門檻 £33,795/yr、還款率 9%、30 年豁免、利率 4.1%。
  - **Plan 5**：門檻 £25,000/yr、還款率 9%、40 年豁免、利率 4.1%（僅隨 RPI）。
  - **Postgraduate**：門檻 £21,000/yr、還款率 6%、30 年豁免、利率 RPI+3%（第 1 年適用 2026–27 上限 6.0%）。
- 結果區與「？」說明頁皆明確標示「僅供本機試算參考，非正式法律／稅務／財務意見（For local illustration only — not official financial, legal, or tax advice）」。

## 檔案分工、資料保存與離線機制
- 核心檔案：`index.html`、`style.css`、`app.js`、`locales.js`、`version.js`、`site.js`、`download.js`、`versions.js`、`manifest.webmanifest`、`sw.js`、`offline.html`。
- 本機狀態保存：`localStorage` key `uk-student-loan.state.v1`（含 `schemaVersion: 1` 及 `try/catch` 容錯）＋ URL Hash `#plan=...&bal=...&sal=...&yrs=...&over=...` 分享直達。
- 歷史版本：`history/index.json`（首版為 `[]`），`tools/blocked-versions.json`（`[]`）。

## 本機預覽、測試與發布指令
```powershell
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node ..\webapp-kit\tools\stability-lint.mjs uk-student-loan
node ..\webapp-kit\tools\stability-smoke.mjs uk-student-loan
```

## GitHub 儲存庫、公開清單與線上狀態
- 儲存庫：`https://github.com/peterkuo/uk-student-loan`（分支 `main`、Pages 來源 `main /`）
- 正式網址：`https://peterkuo.github.io/uk-student-loan/`
- Pages 部署驗證：`PASS pages-smoke: https://peterkuo.github.io/uk-student-loan/ (v001, index/version/offline 200)`（首發交付 commit `1eecb9ba78730f9dd50d7da7304eacfb5335677b`）。
- `webApps` 公開清單：已透過 `publish-app.mjs uk-student-loan --publish --queue` 投遞至 `directory_queue`（`id: 210`、版本 `v001`、註記 `(A)` 類硬地區限定 `data-region="GB"` 與 `Beta` 標籤），待 `webApps` 專屬窗口批次 `flush` 正式收錄。
- 本機 `catalog.local`：待 `@catalog` 鎖釋放後補跑 `node tools/catalog.mjs --add uk-student-loan "UK Student Loan Write-Off"` 與 `--refresh`。

## 已測項目與結果、實機待測項目
- `node tools/prepare-preview.mjs`：PASS（`v001`，同步產出 `offline.html`）。
- `node --test tools/verify.mjs`：19/19 PASS（含 2026–27 門檻/利率/豁免 vs 超額還款不變量、Hash 往返、單檔離線隔離、18 語 `directory-names.json`、GoatCounter 隱私與孤兒控件檢查）。
- `node ..\webapp-kit\tools\stability-lint.mjs uk-student-loan --strict`：PASS（0 errors, 0 warnings）。
- `node ..\webapp-kit\tools\stability-smoke.mjs uk-student-loan`：PASS（5/5 gates：clean-load、corrupt-storage、3 viewports overflow、offline-mode、rapid-clicks）。
- Headless Edge DOM Hit-Test 與互動全流程（`1280×800` 與 `390×844`、展開 assumptions、`Plan 5` + `+£250/mo`、Reset + Undo、`?` 彈窗、`file://` 開啟 `offline.html`）：全部 PASS，無水平溢位或遮擋，手機首屏完整顯示核心輸入與 Verdict 卡。
- `node ..\webapp-kit\tools\knowledge-check.mjs uk-student-loan`：PASS（0 errors, 0 warnings）。
- `node tools/smoke.mjs --url https://peterkuo.github.io/uk-student-loan/`：PASS（`v001`，`index.html`、`version.js`、`offline.html` 皆為 HTTP 200）。
- 實機待測：iPhone Safari / Android Chrome 加入主畫面與手動更新流程；`catalog.local` 本機登記（因 `@catalog` 鎖由另一程序持有中，待空閒後補登）。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
