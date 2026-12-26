# uk-student-loan 專案規則

此為獨立的 GitHub Pages Web App。先讀共用庫 `../webapp-kit/AGENTS.md` 及其共用章節；無法存取時讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案之具體規格與例外優先。用繁體中文溝通。

## 地區分類與介面語系例外（(A) 類硬地區限定）

- **地區類別**：**(A) 硬法規／硬格式地區限定 App**，地區代碼（ISO 3166-1 alpha-2）：`GB`（公開清單須標記 `data-region="GB"`）。
- **適用範圍**：Great Britain & Northern Ireland Student Loans Company（SLC）還款方案（Plan 1、Plan 2、Plan 4、Plan 5、Postgraduate Loan），依 GOV.UK 2026–27 稅務年度門檻與 2026 年 3 月 RPI（4.1%，Plan 2 / Postgrad 上限 6.0%）試算。
- **介面語系策略（Beta 期）**：主介面僅提供英國目標地區英文（`en`，en-GB 拼字與術語），不強迫 18 語 UI；但公開目錄用 `tools/directory-names.json` 仍填齊全部 18 語系簡短名稱並標明英國適用，讓公關 `webApps` 可直接收錄。轉正前視需求再評估是否擴充 18 語 UI。
- **Beta 標記**：目前依 `publishing.md` 標記為 **`v001 · Beta`**（`version.js` 維持 `v001`，頁首與「？」說明顯示 `v001 · Beta`）。

## 每次開工與收尾規範

- 開工固定順序：`AGENTS.md` → `docs/HANDOFF.md` → `docs/KNOWLEDGE.md`（必先讀完第一、二層）→ `docs/RIGHTS.md` 與 Git 工作區；預設嚴格隔離不讀其他專案。
- 修改後先跑 `node tools/prepare-preview.mjs`、`node --test tools/verify.mjs`、以及共用庫 `node ../webapp-kit/tools/stability-lint.mjs uk-student-loan` 與 `node ../webapp-kit/tools/stability-smoke.mjs uk-student-loan`，全部 PASS 才可提交與發布。
- 發布採 `node ../webapp-kit/tools/publish-app.mjs uk-student-loan --publish --queue` 投遞至 `webApps` 佇列，避免併發搶鎖。
