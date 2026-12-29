---
sidebar_position: 1
title: MLA 考試資訊與讀書計畫
---

# MLA 考試資訊與讀書計畫（MLA-C02）

**AWS Certified Machine Learning Engineer – Associate** 驗證你能不能在 AWS 上準備資料、開發模型、部署上線，並且讓它穩定運作。傳統的機器學習（例如預測退貨）和生成式 AI（例如文件問答、AI 代理）都會考。

<Scenario title="這張適合誰">

想把模型做成**真正能上線的系統**的人：後端工程師、DevOps 工程師、資料工程師，或是考過 [AIF](https://aws.amazon.com/certification/certified-ai-practitioner/) 之後想往實作走的人。官方建議有一年使用 SageMaker AI、Bedrock 等服務的經驗，再加上一年相關職務經驗。

考試不要求推導數學公式，也不要求從頭設計整套 AI 架構。它問的是：資料要怎麼整理、該選哪一種做法、要用哪一種端點、出了問題看哪裡。

</Scenario>

## 為什麼直接準備 C02

新版 MLA-C02 已經公布考試指南，本站直接照 C02 的範圍寫。時程如下：

| 日期 | 發生什麼事 |
| --- | --- |
| 2026/9/29 起 | C02 測試版（Beta）開考，報名代碼是 ME1-C02，只有英文 |
| 2027/1/13 | 舊版 MLA-C01 最後應考日。官方頁的另一處寫英文版在 2026/9/28 就結束了，想用英文考 C01 的人要先確認 |
| 2027/1/14 | C02 正式開考（AWS 部落格公布的日期） |

官方認證頁目前把 C02 的正式開考日寫成「待公布」，報名前請再確認一次。

### C02 和舊版差在哪裡

**1. 生成式 AI 進入每一個領域。** 四大領域沒有變，但每個領域都多了基礎模型、RAG、AI 代理的技能。看舊教材時，這一塊會少很多。

**2. 有些 SageMaker AI 的老功能，已經不再開放新客戶。** 舊教材常考下面這幾個，C02 的考試指南已經不再點名，改成考觀念和其他工具：

| 舊教材常見的功能 | 它做什麼 | 現在怎麼做 |
| --- | --- | --- |
| **SageMaker Clarify** | 檢查偏差、解釋模型 | 自己計算偏差指標，用開源的 SHAP 解釋模型；基礎模型用 Bedrock 評估 |
| **SageMaker Model Monitor** | 監控上線後的資料與模型漂移 | 開源的 Evidently 加 MLflow，或 CloudWatch 自訂指標 |
| **SageMaker Ground Truth**、**A2I** | 人工標註、人工審核 | 自己的標註工具或廠商，流程用 Step Functions 等服務串接 |
| **SageMaker Debugger** | 訓練時檢查收斂問題 | 看訓練指標與損失曲線，搭配 MLflow |

這幾個功能從 2026 年 6 月 30 日公告後不再開放新客戶，現有客戶可以繼續使用。本站會說明它們原本做什麼，練習題不會把它們當成正確答案。

## 考試基本資訊

| 項目 | 內容 |
| --- | --- |
| 考試代碼 | MLA-C02 |
| 等級 | 助理級（Associate） |
| 題數 | 65 題（單選和複選），其中 50 題計分、15 題不計分 |
| 及格分數 | 720 / 1000（量尺計分） |
| 時間與費用 | C02 正式版還沒公布；舊版 C01 是 130 分鐘、150 美元 |
| 語言 | 英文、日文、韓文、簡體中文。**目前沒有列出繁體中文** |
| 應考方式 | 考場（Pearson VUE）或線上監考 |
| 效期 | 3 年 |

:::warning[🚑 先決定要用哪一種語言考]
官方目前沒有列出繁體中文。本站的中文課文都附上英文名詞，建議邊讀邊記英文，也可以從右上角切換到英文版，用同一份內容練習英文題目。
:::

## 四大考試領域（權重）

| 領域 | 權重 | 重點 |
| --- | --- | --- |
| **1. 準備 ML 與 AI 的資料** | 28% | 收集與存放資料、轉換與遮蔽、特徵工程、資料品質與偏差、RAG 與微調要用的資料 |
| **2. 開發 ML 模型與基礎模型** | 24% | 選擇做法、內建演算法、訓練與調參、客製化基礎模型、評估 |
| **3. 部署與編排** | 24% | 端點種類、部署基礎模型、知識庫、AI 代理、ML 流程、CI/CD |
| **4. 維運、監控與安全** | 24% | 漂移監控、生成式 AI 的可觀測性、成本、權限與網路、護欄 |

:::info[🔍 和 AIF、DVA 差在哪裡]
**AIF** 問的是「這是什麼、適合用在哪裡」。**MLA** 問的是「這個情況該怎麼設定、怎麼修」。**DVA** 也會呼叫 Bedrock，但重點在寫應用程式；MLA 的重點在資料、模型和整條流程。
:::

## 讀書地圖

1. 先讀 [ML 與生成式 AI 專案怎麼走](./domain-1/ml-workflow.md)，把整條流程和常用名詞記起來。
2. 依序讀完四個領域。每個領域讀完，就做該領域的閃卡和練習題。
3. 最後做綜合模擬考，再回頭補弱點。
4. S3、Lambda、VPC、IAM 這些共通服務如果還不熟，可以先看 [SAA 區](/saa/exam-info)。

<Refs>

- [AWS Certified Machine Learning Engineer – Associate（官方認證頁）](https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/)
- [MLA-C02 考試指南（官方）](https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html)
- [2026 年 9 月認證更新公告（AWS 部落格）](https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/)
- [不再開放新客戶的服務與功能](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html)

</Refs>
