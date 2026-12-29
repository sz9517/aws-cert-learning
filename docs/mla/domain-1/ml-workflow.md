---
sidebar_position: 1
title: 先看懂全貌：ML 與生成式 AI 專案怎麼走
---

# 先看懂全貌：ML 與生成式 AI 專案怎麼走

> 這一篇不背設定，先建立地圖：一個機器學習專案從頭到尾有哪些步驟、生成式 AI 專案又有什麼不同、每一步會用到哪些 AWS 服務，以及 **SageMaker AI** 和 **Bedrock** 怎麼分工。後面每一篇都會回到這張地圖上的某一格。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **模型（Model）**：從資料裡學到規律的程式。給它新的資料，它會回傳預測。
- **特徵（Feature）**：給模型看的線索，例如訂單金額、會員年資。
- **標籤（Label）**：正確答案，例如「這筆訂單後來有沒有退貨」。
- **訓練（Training）**：讓模型看過大量資料，自己調整內部的數字，直到預測夠準。
- **推論（Inference）**：模型上線後，拿新資料來預測。
- **基礎模型（Foundation Model，FM）**：用大量資料預先訓練好的大型模型，會寫字、看圖、回答問題。
- **權杖（Token）**：語言模型處理文字的最小單位，可能是一個字，也可能是半個英文單字。費用通常按權杖數計算。
- **RAG**：回答之前先去你的文件裡找資料，再把找到的內容交給模型參考。
- **微調（Fine-tuning）**：用你自己的範例再訓練一次基礎模型，讓它學會特定的格式或語氣。

</Vocab>

## 為什麼需要它？先看兩個需求

一家電商同時提出兩個需求：

1. **預測退貨**：訂單成立時，就先猜出這筆訂單會不會退貨。
2. **客服問答**：客人打字問問題，系統依照公司的退換貨規定回答。

兩個都叫「AI 專案」，做法卻完全不同。第一個手上有過去五年的訂單，**答案是「會」或「不會」**，適合用傳統的機器學習自己訓練一個小模型。第二個要讀懂問題、寫出通順的回答，**答案是一段文字**，直接使用基礎模型比較實際。

分不清楚這兩條路，後面每一個選擇都會出錯：拿大型語言模型去猜退貨，又貴又不穩；拿自己訓練的小模型去寫客服回覆，根本做不到。

<Analogy title="🍳 生活比喻：開餐廳的兩種方法">

- **傳統 ML = 自己培養廚師**：買菜（收集資料）、洗切（整理資料）、反覆試做（訓練）、請人試吃（評估）、上菜（部署），再看客人剩下多少（監控）。學會的菜不多，但每一道都很穩、很便宜。
- **基礎模型 = 請一位什麼都會煮的大廚**：不用從頭教，開口就能點菜（提示）。想要自家口味，就給他看你的食譜（**RAG**），或帶他練一段時間（**微調**）。

</Analogy>

## 核心一：傳統 ML 的流程

<div className="flow">
  <div className="flow-node">定義問題</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">收集與整理資料</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">訓練與調參</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">評估</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">部署</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">監控，需要時重新訓練</div>
</div>

最後一格會接回第一格。客人的購物習慣會變，去年訓練的模型今年可能就不準，所以這是一個**循環**，不是做完就結束的專案。

### 先判斷是哪一類問題

看兩件事就夠：**資料有沒有標籤**，以及**答案是類別還是數字**。

| 問題類型 | 有沒有標籤 | 答案的樣子 | 例子 |
| --- | --- | --- | --- |
| **分類**（Classification） | 有 | 類別 | 會不會退貨、信件是不是垃圾信 |
| **迴歸**（Regression） | 有 | 數字 | 房價、下週的銷售量 |
| **分群**（Clustering） | 沒有 | 自動分成幾群 | 把會員分成幾種消費習慣 |
| **異常偵測**（Anomaly detection） | 通常沒有 | 正常或異常 | 機台溫度突然不對勁 |

前兩種叫**監督式學習**（Supervised learning），因為有正確答案可以對照。後兩種多半屬於**非監督式學習**（Unsupervised learning）。

### 資料要分成三份

| 份 | 用途 | 比喻 |
| --- | --- | --- |
| **訓練集**（Training set） | 讓模型學習 | 課本習題 |
| **驗證集**（Validation set） | 比較不同設定，決定用哪一組 | 模擬考 |
| **測試集**（Test set） | 最後量一次真正的實力 | 正式考試 |

測試集只能在最後用一次。一直看著測試集的成績改設定，等於把考題背起來，上線後的表現會比分數差很多。

## 核心二：生成式 AI 的流程

<div className="flow">
  <div className="flow-node">選基礎模型</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">寫提示並測試</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">不夠好才加 RAG 或微調</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">評估回答品質</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">上線，加上護欄</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">監控品質與費用</div>
</div>

順序有它的道理：**先試最便宜、最快的方法**。提示寫好就能解決的問題，不需要動用微調。

| 做法 | 解決什麼問題 | 成本與時間 |
| --- | --- | --- |
| **提示工程**（Prompt engineering） | 指示不清楚、格式不對 | 最低，改完馬上看得到結果 |
| **RAG** | 模型不知道你的資料，或資料常常更新 | 中等，要準備文件和向量資料庫 |
| **微調** | 語氣、格式或專業用語一直學不會 | 較高，要準備範例並重新訓練 |

:::info[🔑 最常考的分辨方式]
**缺知識用 RAG，缺行為用微調。** 退換貨規定下個月會改，是「知識」，用 RAG 換掉文件就好。每次都要用固定的七個欄位回覆，是「行為」，提示教不會時才用微調。
:::

## 核心三：每一步會用到哪些服務

| 步驟 | 常用服務 | 在本站哪裡學 |
| --- | --- | --- |
| 存放資料 | Amazon S3，以及各種資料庫 | [收集與存放資料](./collect-store.md) |
| 轉換資料 | AWS Glue、Glue DataBrew、Amazon EMR、SageMaker Data Wrangler | [轉換與遮蔽資料](./transform-mask.md) |
| 管理特徵 | SageMaker Feature Store | [特徵工程](./feature-engineering.md) |
| 檢查品質 | Glue Data Quality、DataBrew | [資料品質與偏差](./quality-bias.md) |
| 準備 RAG 與微調的資料 | Bedrock 知識庫、OpenSearch Service、S3 Vectors | [生成式 AI 的資料](./genai-data.md) |
| 訓練模型 | SageMaker AI 訓練任務 | Domain 2 |
| 使用基礎模型 | Amazon Bedrock、SageMaker JumpStart | Domain 2、3 |
| 記錄實驗與版本 | SageMaker AI 上的 MLflow、Model Registry | Domain 2、3 |
| 部署 | SageMaker AI 端點、Bedrock、Bedrock AgentCore | Domain 3 |
| 自動化 | SageMaker Pipelines、Step Functions、CodePipeline | Domain 3 |
| 監控 | CloudWatch、MLflow、AgentCore Observability | Domain 4 |

## 核心四：SageMaker AI 和 Bedrock 怎麼分工

這兩個服務會貫穿整張考卷，先記住分工：

| | **Amazon SageMaker AI** | **Amazon Bedrock** |
| --- | --- | --- |
| 一句話 | 自己訓練、部署和管理模型的平台 | 用 API 直接使用基礎模型 |
| 你要管的事 | 演算法、執行個體類型、端點、擴展 | 選模型、寫提示、設定護欄 |
| 計費 | 主要看執行個體用了多久 | 主要看處理了多少權杖 |
| 適合 | 預測退貨、需求預測、需要控制細節的模型 | 問答、摘要、產生文字、AI 代理 |

兩者可以一起用：先在 SageMaker AI 微調開源模型，再把它**匯入 Bedrock**，用 `InvokeModel` 呼叫，不用自己管理端點。

:::note[📌 名稱小提醒：SageMaker 和 SageMaker AI]
2024 年 12 月起，原本的機器學習服務改名為 **Amazon SageMaker AI**。單獨寫 **Amazon SageMaker** 時，指的是把資料、分析和 AI 放在一起的整合平台。舊教材寫的 SageMaker，多半是現在的 SageMaker AI。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「有過去的資料和正確答案，要預測類別或數字」→ 監督式學習，用 SageMaker AI 訓練。
- 「沒有標籤，想找出客群」→ 分群。
- 「要產生文字、摘要或回答問題」→ 基礎模型，先看 Bedrock。
- 「文件常更新，回答要有根據」→ RAG。
- 「格式或語氣固定，提示一直教不會」→ 微調。
- 「上線後越來越不準」→ 監控漂移，然後重新訓練。
:::

## 一分鐘小結

- **傳統 ML**：定義問題、整理資料、訓練、評估、部署、監控，然後再循環一次。
- **問題類型**：看有沒有標籤、答案是類別還是數字。
- **生成式 AI**：先寫提示，不夠再加 RAG，最後才微調。
- **分工**：SageMaker AI 管自己的模型，Bedrock 用現成的基礎模型。

<Refs>

- [MLA-C02 考試指南：Domain 1](https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02-domain1.html)
- [什麼是 Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html)
- [什麼是 Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html)

</Refs>

## 下一步

👉 [收集與存放資料：來源、格式與串流](./collect-store.md)
