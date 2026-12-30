# AWS 認證學習網站 · AWS Certification Learning

繁體中文／英文雙語的 AWS 認證自學站，用 [Docusaurus](https://docusaurus.io/) 建置、部署於 GitHub Pages。

[![Deploy to GitHub Pages](https://github.com/sz9517/aws-cert-learning/actions/workflows/deploy.yml/badge.svg)](https://github.com/sz9517/aws-cert-learning/actions/workflows/deploy.yml)

線上網址：**https://sz9517.github.io/aws-cert-learning/**

## 這個站在做什麼

這是一個從零開始、帶你考取 AWS 認證的自學網站。它不只是把知識點列出來，而是遵循幾個原則來寫：

- **先講「為什麼需要它」**：每個主題先用生活化的例子帶出動機，再進入技術細節。
- **名詞先白話解釋**：專有名詞一定先用口語說明，縮寫附上英文全名，降低新手門檻。
- **考照與實務並重**：除了考點，也有實際動手做的步驟、CLI 指令、真實情境、成本提醒與常見錯誤。
- **為什麼選它、取捨是什麼**：每個主要服務都交代「為什麼是它、優缺點、什麼時候反而別用」，而不是只告訴你有這個東西。

目前涵蓋四張證照：

- **CLF**：Cloud Practitioner（CLF-C02），最入門的基礎級，適合完全新手或非工程職當第一張。
- **SAA**：Solutions Architect Associate（SAA-C03），助理級的架構師證照。
- **DVA**：Developer Associate（DVA-C03），助理級的開發者證照。
- **MLA**：Machine Learning Engineer Associate（MLA-C02），助理級的機器學習工程師證照，傳統機器學習和生成式 AI 都會考。

每張證照都有：分領域的完整講解、核心名詞閃卡、原創練習題，以及完整規模的模擬考。此外還有入門必讀、動手做實驗室、架構實戰、名詞對照表與整體學習路線圖。

## 怎麼使用（給學習者）

1. 先看**學習路線圖**（網站上方導覽列）了解各張證照的定位與建議順序，通常建議 CLF 入門、再進 SAA 或 DVA。
2. 不確定從哪開始，就從**入門必讀**把基礎觀念（區域與可用區、責任共擔、服務地圖等）打底。
3. 挑一張證照，依側邊欄的**領域順序**逐篇閱讀；每篇讀完可用文末的**閃卡**與**練習題**自我檢測。
4. 讀完一輪後做**模擬考**：按「開始作答」會開始計時、全部做完按「交卷」，系統會算出分數與**各領域答對率**，並可切換「只看答錯的題」針對弱項複習。
5. 考前再用**考前衝刺重點**與**服務選型決策樹**快速總複習。
6. 右上角可切換**中文／英文**；網站內建離線搜尋，忘記某個名詞可直接搜。

所有練習題與模擬考皆為**原創**、仿官方風格，非真實考題。

## 本機開發

```bash
npm install
npm start                     # 中文預覽 http://localhost:3000/aws-cert-learning/
npm start -- --locale en      # 英文預覽
```

改內容會熱更新；改 `_category_.json`、`sidebar_position`、`docusaurus.config.js` 需重啟 dev server 才生效。

## 建置

```bash
npm run build                 # 同時建 zh-Hant 與 en 兩個語系，並檢查壞連結
```

每次改完都應跑一次 `npm run build`，零壞連結零警告才算完成。

## 自動測試

用 [Playwright](https://playwright.dev/) 檢查每一頁、每一題、模擬考和錯題本。測試的內容和設計寫在 [`tests/README.md`](tests/README.md)。

```bash
npx playwright install chromium   # 只有第一次需要
npm run build
npm test
```

## 部署

push 到 `main` 分支即可。GitHub Actions 會自動建置並執行測試，全部通過才部署到 GitHub Pages，約 5~6 分鐘上線，不需要手動執行 deploy 指令。

## 技術

Docusaurus 3、雙語 i18n（繁中為預設、英文為 `i18n/en`）、`@easyops-cn/docusaurus-search-local` 離線搜尋、Playwright 自動測試、GitHub Actions 自動部署。
