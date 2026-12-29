---
sidebar_position: 1
title: 推論方式、端點與自動擴展
---

# 推論方式、端點與自動擴展：讓模型用對的方式上線

> 這一篇對應技能 3.1.1、3.1.2、3.1.3、3.2.1、3.2.6 和 3.2.10：SageMaker AI 的**四種推論方式**怎麼選、什麼時候改用 Lambda 或 ECS、很多個模型怎麼**共用一個端點**，以及自動擴展要看哪一個指標，GPU 的工作又有什麼不同。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **端點（Endpoint）**：模型上線後的網址，應用程式把資料送過去，拿回預測。
- **承載（Payload）**：一次請求送出或收到的資料。
- **變體（Production variant）**：端點背後的一組執行個體和模型，一個端點可以有好幾個變體。
- **推論元件（Inference component）**：把一個模型和它需要的 CPU、GPU、記憶體包成一個單位，放到端點上。
- **自動擴展（Auto scaling）**：依流量自動增加或減少執行個體。
- **冷啟動（Cold start）**：很久沒有請求之後，第一個請求要等機器和模型準備好。

</Vocab>

## 為什麼需要它？先看四張帳單

團隊把四個模型都部署成即時端點，一個月後打開帳單：

- 內部報表模型一天只用三次，執行個體卻開了 24 小時。
- 影片分析模型一次要跑 12 分鐘，請求全部逾時。
- 每晚批次評分 500 萬筆，要自己寫程式一筆一筆呼叫，跑到早上還沒完成。
- 只有結帳時的詐騙偵測，真的需要即時回應。

四個需求，剛好對應四種不同的推論方式。選對了，前三個都不需要整天開著機器。

<Analogy title="🍜 生活比喻：四種出餐方式">

- **即時推論 = 店裡隨時有師傅**：點了馬上做，沒有客人也要付薪水。
- **無伺服器推論 = 有訂單才叫師傅來**：省錢，但第一位客人要等他到店。
- **非同步推論 = 外燴大單**：先收單、排隊做，好了再通知你來拿。
- **批次轉換 = 中央廚房備料**：一次做完一整天的份，做完就收工，沒有店面。

</Analogy>

## 核心一：四種推論方式

| | **即時** | **無伺服器** | **非同步** | **批次轉換** |
| --- | --- | --- | --- | --- |
| 適合 | 流量穩定、延遲要低 | 流量斷斷續續，可以接受冷啟動 | 資料很大、處理很久 | 一次處理一整批，不需要端點 |
| 一次的資料量 | 最多 25 MB | 最多 4 MB | 最多 1 GB，放在 S3 | 數 GB 的資料集 |
| 處理時間 | 一般 60 秒，串流回應 8 分鐘 | 60 秒 | 最多 1 小時 | 可以跑好幾天 |
| 沒有請求時 | 執行個體繼續計費 | 縮到 0，不收費 | 可以縮到 0 | 做完就結束 |
| GPU | ✅ | ❌ | ✅ | ✅ |

選擇的順序：

1. **資料已經全部在手上，不需要馬上回應** → 批次轉換。
2. **使用者在等，而且一次超過 60 秒或資料很大** → 非同步，處理完用 SNS 通知。
3. **使用者在等，流量很少又不固定，也不需要 GPU** → 無伺服器。
4. **其他需要快速回應的情況** → 即時。

:::info[🔑 無伺服器推論不能用在哪裡]
它不支援 GPU、VPC 設定、網路隔離、多模型端點、多個變體和推論管線，記憶體最多 6 GB。題目只要出現「**必須在 VPC 內**」或「**需要 GPU**」，無伺服器就可以刪掉。

流量在固定時間會突然增加時，可以替它設定**佈建並行**（Provisioned Concurrency），預先準備好幾份，減少冷啟動，代價是保留期間要付費。
:::

:::note[📌 舊教材的數字]
舊教材寫即時端點的資料量上限是 6 MB。現在官方文件是 25 MB。考題通常只需要分辨「很小、很大、特別大」，不必死背數字。
:::

## 核心二：不一定要用 SageMaker AI 端點

模型只是一個檔案，也可以放在別的地方執行：

| 執行環境 | 什麼時候選 |
| --- | --- |
| **SageMaker AI 端點** | 想要內建的自動擴展、變體、影子測試和部署護欄，維護最少 |
| **AWS Lambda** | 模型很小、請求很少，或推論只是流程中的一小步 |
| **Amazon ECS 或 EKS** | 公司已經用容器管理所有服務，想用同一套方式維運 |
| **AWS Batch** | 大量、可以排隊的運算工作，想自動挑選執行個體 |
| **Amazon EC2** | 要完全控制作業系統和驅動程式，也願意自己維護 |

題目寫「**最少的維運負擔**」選 SageMaker AI 端點；寫「**團隊已經有 Kubernetes，希望統一管理**」選 EKS。

## 核心三：很多個模型怎麼放

| 做法 | 怎麼運作 | 適合 |
| --- | --- | --- |
| **多模型端點**（Multi-model endpoint） | 很多模型共用同一個容器，用到時才從 S3 載入 | 上百個**同一種框架**的小模型，例如每家分店一個。很少用到的模型會有冷啟動 |
| **推論元件**（Inference component） | 每個模型各自指定 CPU、GPU 和記憶體，**各自擴展** | 幾個大模型共用昂貴的 GPU 執行個體，也支援縮到 0 |
| **多容器端點**（Multi-container endpoint） | 一個端點最多放 15 個不同的容器，請求時指定要用哪一個 | 模型使用**不同的框架** |
| **推論管線**（Inference pipeline） | 容器依序執行，前一個的輸出交給下一個 | 前處理、預測、後處理要連在一起 |

推論管線最大的好處，是把訓練時的前處理程式一起部署，避免**訓練與服務偏差**。

多模型端點新增模型時，只要把檔案上傳到 S3，不用更新端點。但是某個模型的流量特別大，或延遲要求特別嚴格時，應該給它自己的端點。

## 核心四：自動擴展看哪一個指標

自動擴展使用 **Application Auto Scaling**。先設定最少和最多幾台，再選一個指標當目標：

| 指標 | 意思 | 適合 |
| --- | --- | --- |
| **SageMakerVariantInvocationsPerInstance** | 每台執行個體**每分鐘**平均處理幾個請求 | 一般模型，每個請求花的時間差不多 |
| **每個模型的並行請求數** | 目前同時有幾個請求在處理 | **語言模型**：每個請求花的時間差很多，用次數看不準 |
| **CPU 或 GPU 使用率** | 機器有多忙 | 瓶頸在運算時 |
| **自訂指標** | 例如非同步端點的佇列長度 | 非同步推論 |

**目標值怎麼算？** 先做壓力測試，找出一台在延遲合格的情況下，每秒最多能處理幾個請求，再留一點餘裕。假設一台每秒最多 25 個，留三成餘裕：

> 25 × 0.7 × 60 秒 = **每分鐘 1,050 個**

擴展的方式有三種：**目標追蹤**（把指標維持在某個值，先選這個）、**步進擴展**（超過越多，加得越多）和**排程擴展**（已經知道每天早上九點會變忙，提前準備）。

**縮減要慢，增加要快。** 冷卻時間設得太短，會反覆增加又減少；縮減的冷卻時間通常設長一點，例如 5 分鐘。

### GPU 工作的擴展

基礎模型和影像模型的擴展更棘手，因為新的執行個體要**先開機、下載幾十 GB 的模型、再載入 GPU 記憶體**，可能要好幾分鐘：

1. **用並行請求數當指標**，不要用 CPU 使用率。GPU 很忙時，CPU 可能很閒。
2. **目標設得保守一點**，在滿載之前就開始增加。
3. **可以預測的尖峰用排程擴展**，提前把機器準備好。
4. **路由策略選 `LEAST_OUTSTANDING_REQUESTS`**，把新請求送到最不忙的那一台，不要隨機分配。
5. **離峰時縮到 0**：使用推論元件的端點，可以把最少台數設為 0。不過從 0 重新啟動要好幾分鐘，期間的請求會失敗，要另外設定步進擴展和警報，適合開發環境或固定下班的內部工具。

## 核心五：隨需還是佈建

| | 隨需（On-demand） | 佈建（Provisioned） |
| --- | --- | --- |
| 例子 | 無伺服器推論、Bedrock 隨需 | 即時端點的執行個體、佈建並行、Bedrock 佈建輸送量 |
| 付費 | 用多少付多少 | 準備多少付多少 |
| 適合 | 流量少、不固定、還在測試 | 流量穩定、延遲要固定、不能被限流 |

判斷的方法是**使用率**：一台機器一天只忙一小時，隨需比較便宜；整天都很忙，佈建比較划算。

## 動手做：算出自動擴展能省多少

<Scenario title="真實情境：主管問「為什麼不直接開 12 台」">

你有一整天的流量數字。先算出固定台數和自動擴展的費用差距，再決定目標值要設多少。

</Scenario>

### 🛠️ 跟著做一次

這個練習只用 Python 內建功能，不會用到任何 AWS 資源。單價是示範用的數字。

```python
import math
# 一天 24 小時，每小時的平均每秒請求數
traffic = [2, 1, 1, 1, 2, 5, 20, 60, 120, 150, 140, 130, 160, 150, 140, 130, 120, 140, 180, 200, 150, 80, 30, 8]
per_instance = 25            # 壓力測試：一台每秒最多處理 25 個請求，延遲仍然合格
target = per_instance * 0.7  # 目標設在七成，留時間給新的執行個體啟動
price, low, high = 0.23, 1, 20

fixed = math.ceil(max(traffic) / target)
scaled = [min(high, max(low, math.ceil(t / target))) for t in traffic]
print('fixed fleet :', fixed, 'instances,', f'${fixed * 24 * price:.2f} per day')
print('auto scaling:', min(scaled), 'to', max(scaled), 'instances,', f'${sum(scaled) * price:.2f} per day')
print('target value for SageMakerVariantInvocationsPerInstance:', round(target * 60), 'per minute')
```

**預期結果：**

```
fixed fleet : 12 instances, $66.24 per day
auto scaling: 1 to 12 instances, $30.82 per day
target value for SageMakerVariantInvocationsPerInstance: 1050 per minute
```

自動擴展的費用不到一半。知道目標值之後，用兩個指令就能套用到現有的端點：

```bash
RESOURCE=endpoint/<端點名稱>/variant/AllTraffic

# 1) 告訴 Application Auto Scaling 可以調整的範圍（正式環境的 min-capacity 至少設 2）
aws application-autoscaling register-scalable-target --service-namespace sagemaker \
  --resource-id "$RESOURCE" --scalable-dimension sagemaker:variant:DesiredInstanceCount \
  --min-capacity 1 --max-capacity 20

# 2) 維持每台每分鐘 1,050 個請求；增加等 60 秒，減少等 300 秒
aws application-autoscaling put-scaling-policy --service-namespace sagemaker \
  --policy-name keep-1050 --policy-type TargetTrackingScaling \
  --resource-id "$RESOURCE" --scalable-dimension sagemaker:variant:DesiredInstanceCount \
  --target-tracking-scaling-policy-configuration '{"TargetValue": 1050,
    "PredefinedMetricSpecification": {"PredefinedMetricType": "SageMakerVariantInvocationsPerInstance"},
    "ScaleOutCooldown": 60, "ScaleInCooldown": 300}'
```

<Cost>

計算的部分不用錢。如果真的建立端點來測試，執行個體從端點變成 `InService` 開始就會計費，直到刪除端點為止。練習完請執行 `aws sagemaker delete-endpoint --endpoint-name <端點名稱>`。

</Cost>

:::warning[🚑 常踩雷]
- **一天只用幾次，卻開著即時端點**：正解：無伺服器推論，或改成批次轉換。
- **處理時間超過 60 秒，還是用即時端點**：正解：非同步推論。
- **用 CPU 使用率擴展語言模型**：GPU 滿載時，CPU 可能只有 20%。正解：看並行請求數。
- **練習完忘記刪除端點**：這是 SageMaker AI 帳單暴增最常見的原因。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「影片檔 800 MB，要處理 20 分鐘，完成後通知」→ 非同步推論加 SNS。
- 「每晚處理一整批資料，不需要端點」→ 批次轉換。
- 「流量不固定、可以接受冷啟動、最省錢」→ 無伺服器推論。
- 「上千個客戶各有一個同框架的小模型」→ 多模型端點。
- 「幾個大模型共用 GPU，各自擴展」→ 推論元件。
- 「前處理要和訓練時完全一樣，跟模型一起部署」→ 推論管線。
- 「每個請求的時間差很多，用次數擴展不準」→ 並行請求數。
- 「每天固定時間變忙」→ 排程擴展。
:::

## 一分鐘小結

- **四種方式**：要不要馬上回應、資料多大、處理多久、流量穩不穩定。
- **多個模型**：同框架用多模型端點，大模型共用 GPU 用推論元件，連續處理用推論管線。
- **擴展**：一般模型看每台的請求數，語言模型看並行請求數，增加要快、減少要慢。
- **隨需或佈建**：看使用率決定。

<Refs>

- [SageMaker AI 的推論選項](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)
- [無伺服器推論](https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html)
- [非同步推論](https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html)
- [多模型端點](https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html)
- [將端點縮減到零](https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-zero-instances.html)

</Refs>

## 下一步

👉 [部署基礎模型：Bedrock 與 SageMaker AI](./fm-deployment.md)
