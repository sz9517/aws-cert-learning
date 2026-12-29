---
sidebar_position: 2
title: 部署基礎模型：Bedrock 與 SageMaker AI
---

# 部署基礎模型：Bedrock 與 SageMaker AI 怎麼選、怎麼設定

> 這一篇對應技能 3.1.4、3.1.5、3.1.7、3.2.4 和 3.2.5：基礎模型有哪些**部署方式**、Bedrock 的**四種服務層級**差在哪裡、在 AWS 以外訓練的模型怎麼**匯入**、一個模型到底需要**多少 GPU 記憶體**，以及怎麼把端點放進 **VPC**。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **權重（Weights）**：模型學到的數字，檔案的大小主要由它決定。
- **開放權重模型（Open-weight model）**：權重可以下載的模型，例如 Llama、Mistral、Qwen。
- **服務層級（Service tier）**：呼叫 Bedrock 時選擇的速度和價格等級。
- **佈建輸送量（Provisioned Throughput）**：替一個模型買下固定的處理量，按小時計費。
- **推論設定檔（Inference profile）**：把請求分散到好幾個 Region 的設定，也可以用來分開統計費用。
- **量化（Quantization）**：用比較少的位元保存每個數字，模型變小、變快，準確度可能略降。
- **介面端點（Interface endpoint）**：讓 VPC 用私有 IP 連到 AWS 服務，不經過網際網路。

</Vocab>

## 為什麼需要它？先看同一個模型的三種帳單

三個團隊都使用 80 億參數的開放權重模型：

- 第一組一天只有幾百次請求，卻部署在自己的 GPU 端點，每個月付出固定的高額費用。
- 第二組用按權杖計費的 API，流量卻大到每分鐘數百萬個權杖，常常被限流。
- 第三組微調過模型，想用 Bedrock 的 API 呼叫，卻以為只能自己架端點。

第一組該改用隨需的 Bedrock，第二組該買佈建輸送量或預留容量，第三組可以把模型**匯入 Bedrock**。模型一樣，**部署方式**不同，費用和維護工作就差很多。

<Analogy title="🚌 生活比喻：交通工具怎麼準備">

- **Bedrock 隨需 = 搭公車**：上車付錢，不用管車子。
- **佈建輸送量 = 包車**：不管坐滿沒有都付一樣的錢，但保證有位子。
- **SageMaker AI 端點 = 自己買車**：什麼都能改裝，加油、保養、停車也都自己來。
- **Custom Model Import = 把自己的車交給車隊代管**：車是你的，保養由車隊負責。

</Analogy>

## 核心一：選擇部署的地方

| 做法 | 適合 | 你要管的事 |
| --- | --- | --- |
| **Bedrock 隨需** | 大多數情況的起點。Bedrock 直接提供的模型 | 選模型、寫提示 |
| **Bedrock Marketplace** | 專門模型，例如特定語言或產業。不是無伺服器，要先部署到端點 | 選執行個體類型和數量，付端點的費用 |
| **Bedrock 自訂模型** | 在 Bedrock 上微調或蒸餾出來的模型 | 選擇隨需部署或佈建輸送量 |
| **Bedrock Custom Model Import** | 在別的地方微調好的**開放權重**模型 | 準備 Hugging Face 格式的檔案 |
| **SageMaker JumpStart** | 開放權重模型，想自己選硬體，也想快速部署 | 執行個體、擴展、更新 |
| **SageMaker AI 端點加自己的容器** | 特殊架構，或要調整推論引擎 | 全部 |

判斷的順序：**Bedrock 有沒有這個模型？** 有就先用隨需。**模型是自己微調的？** 架構支援就匯入 Bedrock。**需要特定硬體、特殊架構，或要放在自己的 VPC 裡控制所有細節？** 才用 SageMaker AI。

### Custom Model Import 的條件

- 架構要在支援的清單內，例如 Llama、Mistral、Mixtral、Qwen、GPT-OSS。
- 檔案要是 **Hugging Face 格式**，權重存成 `.safetensors`，放在 S3。
- 匯入後依模型實際執行的時間計費，不用買佈建輸送量。沒有請求時會縮到 0，之後第一次呼叫會有冷啟動。匯入的模型另外有每月的儲存費，模型越大越貴，不用時要刪除。
- **不支援**嵌入模型，也不能搭配批次推論。
- 只在部分 Region 提供，選 Region 之前先查清單。

## 核心二：Bedrock 的處理量怎麼買

每次呼叫都可以指定**服務層級**：

| 層級 | 特色 | 適合 |
| --- | --- | --- |
| **Standard** | 預設值，按權杖計費 | 一般工作 |
| **Priority** | 回應最快，單價較高，不用預約 | 面對客戶、但不需要整天保留容量的功能 |
| **Flex** | 單價較低，可能要等久一點 | 模型評估、摘要、背景執行的代理 |
| **Reserved** | 預先保留每分鐘的權杖數，合約 1 或 3 個月；超出的部分自動改用 Standard | 不能中斷的關鍵系統 |

另外三種做法：

- **批次推論**：把提示整理成 JSONL 檔放到 S3，做完再把結果寫回 S3。單價比隨需低，適合不用馬上看到結果的大量資料。
- **佈建輸送量**：買下固定的模型單位（MU），可以不綁約，或綁 1 個月、6 個月。即使沒有使用也會一直計費，直到刪除為止。有綁約的，期滿之前不能刪除。
- **跨 Region 推論**：使用推論設定檔，把請求分散到多個 Region，減少尖峰時被限流的機會，沒有額外的路由費用。

:::info[🔑 跨 Region 推論要先看資料能去哪裡]
- **地理範圍的設定檔**（例如美國、歐洲、亞太）：請求只會在這個範圍內處理，有資料落地要求時選它。
- **全球設定檔**：可能送到任何一個商業 Region，價格大約再便宜一成。

組織如果用 SCP 限制 Region，使用地理範圍的設定檔時，要把目的地 Region 都放行；使用全球設定檔時，要在 `aws:RequestedRegion` 條件裡放行 `unspecified`。否則呼叫會被拒絕。
:::

## 核心三：模型需要多少 GPU 記憶體

選執行個體時，**先看 GPU 記憶體放不放得下，再看速度**。估算的方法很簡單：

> 需要的記憶體 ≈ 參數數量 × 每個參數的位元組數 × 1.2

多出來的兩成，要留給對話內容的快取和執行環境。提示很長，或同時處理很多請求時，要留更多。

| 精度 | 每個參數 | 80 億參數 | 700 億參數 |
| --- | --- | --- | --- |
| **16 位元** | 2 位元組 | 約 19 GB | 約 168 GB |
| **8 位元** | 1 位元組 | 約 10 GB | 約 84 GB |
| **4 位元** | 0.5 位元組 | 約 5 GB | 約 42 GB |

放不下時，有三條路：

1. **量化**：最便宜，先測試品質能不能接受。
2. **張量平行**（Tensor parallel）：把模型切開，放到同一台機器的多個 GPU。
3. **換成比較小的模型**，或用蒸餾做出小模型。

在 SageMaker AI 上部署語言模型時，推論引擎也會影響速度。**連續批次處理**（Continuous batching）會把陸續進來的請求併在一起計算，不用等前一批全部做完，GPU 的使用率會高很多。AWS 提供的大型模型推論容器已經內建這類功能。

## 核心四：把端點放進 VPC

預設情況下，SageMaker AI 的容器會透過受管的網路下載模型。資料敏感時，要處理兩個方向：

| 方向 | 怎麼做 |
| --- | --- |
| **容器連出去** | 建立模型時設定 `VpcConfig`，指定**私有子網路**和**安全群組**。要從 S3 讀檔，就在 VPC 建立 S3 的 Gateway 端點；要連到其他 AWS 服務，則建立介面端點 |
| **應用程式連進來** | 建立 `sagemaker.runtime` 的**介面端點**，讓 VPC 裡的程式用私有 IP 呼叫 |
| **完全不准連線** | 開啟**網路隔離**（Network isolation），容器就不能主動連到任何地方，連 S3 也不行。模型檔由 SageMaker AI 在容器外先下載好 |

子網路至少選兩個可用區，執行個體也至少兩台，其中一個可用區故障時才不會中斷。

呼叫 Bedrock 也是同樣的觀念：替 `bedrock-runtime` 建立介面端點，再用端點政策限制可以使用的模型。

## 核心五：用程式部署

在 SageMaker AI 上部署一個模型，基本上是三個步驟：

<div className="flow">
  <div className="flow-node">CreateModel：映像檔、模型檔、角色、VPC</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">CreateEndpointConfig：執行個體類型、台數、變體權重</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">CreateEndpoint：開始啟動</div>
</div>

更新模型時，建立新的模型和新的端點設定，再呼叫 `UpdateEndpoint`。端點的名稱不變，應用程式不用修改，更新期間也不會中斷。使用推論元件的端點，啟動之後還要再建立推論元件，指定每個模型用多少 GPU。

```python
import boto3
sm = boto3.client('sagemaker')

sm.create_model(
    ModelName='support-v2',
    ExecutionRoleArn='<執行角色 ARN>',
    PrimaryContainer={'Image': '<推論容器的映像檔>', 'ModelDataUrl': 's3://<貯體>/model.tar.gz'},
    VpcConfig={'Subnets': ['<子網路 A>', '<子網路 B>'], 'SecurityGroupIds': ['<安全群組>']})

sm.create_endpoint_config(
    EndpointConfigName='support-v2',
    ProductionVariants=[{'VariantName': 'AllTraffic', 'ModelName': 'support-v2',
                         'InstanceType': 'ml.g5.xlarge', 'InitialInstanceCount': 2}])

sm.update_endpoint(EndpointName='support', EndpointConfigName='support-v2')   # 第一次則用 create_endpoint
```

使用 SageMaker Python SDK 時，`ModelBuilder` 會替你完成這三個步驟，並自動挑選合適的容器。Bedrock 則不用部署，直接呼叫：

```python
bedrock = boto3.client('bedrock-runtime')
resp = bedrock.converse(
    modelId='<模型 ID 或推論設定檔 ID>',
    messages=[{'role': 'user', 'content': [{'text': '用一句話說明退貨規定。'}]}],
    inferenceConfig={'maxTokens': 200, 'temperature': 0},
    serviceTier={'type': 'flex'})                       # 不急的工作用比較便宜的層級，模型要支援才行
print(resp['output']['message']['content'][0]['text'])
```

`Converse` 對所有支援對話訊息的模型都用相同的格式，換模型時只要改 `modelId`。用 Custom Model Import 匯入的模型和嵌入模型不能用 `Converse`，要改用 `InvokeModel`。

## 動手做：估算模型該放在哪一種機器

<Scenario title="真實情境：部署失敗，日誌只寫著 out of memory">

同事把 700 億參數的模型放到只有一個 GPU 的執行個體，啟動了二十分鐘才失敗。你要在部署之前就先算出來。

</Scenario>

### 🛠️ 跟著做一次

這個練習只用 Python 內建功能，不會用到任何 AWS 資源。

```python
gpus = {'1 x 24 GB': 24, '4 x 24 GB': 96, '8 x 24 GB': 192, '8 x 80 GB': 640}   # 常見執行個體的 GPU 記憶體總量

for name, billions in (('8B', 8), ('70B', 70)):                                # 80 億和 700 億個參數
    for kind, size in (('16-bit', 2), ('8-bit', 1), ('4-bit', 0.5)):           # 每個參數占幾個位元組
        need = billions * size * 1.2                  # 多留兩成，給對話內容和執行環境使用
        fit = next(n for n, total in gpus.items() if total >= need)
        print(f'{name:>4} {kind:>6}  {need:6.1f} GB  ->  {fit}')
```

**預期結果：**

```
  8B 16-bit    19.2 GB  ->  1 x 24 GB
  8B  8-bit     9.6 GB  ->  1 x 24 GB
  8B  4-bit     4.8 GB  ->  1 x 24 GB
 70B 16-bit   168.0 GB  ->  8 x 24 GB
 70B  8-bit    84.0 GB  ->  4 x 24 GB
 70B  4-bit    42.0 GB  ->  4 x 24 GB
```

700 億參數的模型用 16 位元，要 8 個 GPU；改成 4 位元後，理論上兩個 24 GB 的 GPU 就夠，但常見的執行個體是 1、4 或 8 個，所以選 4 個。這只是起點，正式上線前還是要做壓力測試。

:::warning[🚑 常踩雷]
- **微調完就自己架 GPU 端點**：正解：先看架構能不能匯入 Bedrock，流量少時便宜很多。
- **買了佈建輸送量，專案結束卻忘了刪**：它會一直計費，有綁約的還不能提前刪除。正解：設定預算警報，並定期檢查。
- **容器放進私有子網路後，載入模型逾時**：正解：檢查有沒有 S3 的 Gateway 端點，以及路由表和安全群組。
- **開啟網路隔離，程式卻要在啟動時下載套件**：正解：把套件先放進映像檔。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「在 SageMaker AI 微調好的 Llama，想用 Bedrock 的 API，也不想管端點」→ Custom Model Import。
- 「不急的大量文件摘要，費用要最低」→ 批次推論；「要即時回應的 API，但可以等久一點」→ Flex 層級。
- 「不能中斷，每分鐘的權杖數很穩定」→ Reserved 層級或佈建輸送量。
- 「尖峰時被限流，資料必須留在歐洲」→ 歐洲的地理範圍推論設定檔。
- 「模型放不進 GPU 記憶體，品質可以略降」→ 量化。
- 「流量不能經過網際網路」→ 介面端點。
- 「容器不可以對外連線」→ 網路隔離。
:::

## 一分鐘小結

- **放哪裡**：Bedrock 隨需優先，自己微調的開放權重模型先考慮匯入，需要完全控制才用 SageMaker AI。
- **怎麼買**：Standard、Priority、Flex、Reserved，再加上批次推論、佈建輸送量和跨 Region 推論。
- **多大**：參數數量 × 位元組 × 1.2，放不下就量化或分到多個 GPU。
- **網路**：`VpcConfig` 管容器連出去，介面端點管應用程式連進來，網路隔離完全切斷。

<Refs>

- [Bedrock 服務層級](https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html)
- [Bedrock Custom Model Import](https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html)
- [跨 Region 推論](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html)
- [Bedrock 批次推論](https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html)
- [讓 SageMaker AI 端點使用 VPC](https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html)

</Refs>

## 下一步

👉 [RAG 與 Bedrock 知識庫](./rag-knowledge-bases.md)
