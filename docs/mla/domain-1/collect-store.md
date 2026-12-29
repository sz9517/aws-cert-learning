---
sidebar_position: 2
title: 收集與存放資料：來源、格式與串流
---

# 收集與存放資料：先把對的資料，放在對的地方

> 這一篇對應任務 1.1：資料從哪些地方來、該存在哪裡、用什麼**格式**存、即時資料怎麼收、多個來源怎麼合併，以及訓練任務怎麼讀到這些資料。最後整理一張**容量與效能的排錯表**，考題很愛從錯誤訊息問起。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **資料湖（Data lake）**：把各種原始資料集中放在同一個地方，需要時再整理。在 AWS 上通常就是 S3。
- **批次（Batch）與串流（Streaming）**：批次是累積一段時間再一起處理；串流是資料一產生就送進來。
- **CSV、JSON、Parquet、ORC**：四種常見的檔案格式。前兩種打開就看得懂，後兩種為大量分析而設計。
- **列式與欄式**：CSV 把同一筆訂單的所有欄位放在一起；Parquet 和 ORC 把同一個欄位的所有值放在一起。
- **輸入模式（Input mode）**：SageMaker AI 的訓練任務讀取資料的方式，例如先全部下載，或邊讀邊訓練。
- **資料洩漏（Data leakage）**：訓練時用到了預測當下還不可能知道的資訊，成績會好得不真實。

</Vocab>

## 為什麼需要它？先看一個跑不動的訓練任務

一家電商要訓練退貨預測模型。資料科學家把五年訂單匯出成一個 400 GB 的 CSV 放進 S3，再啟動訓練任務。接著發生三件事：

1. 任務一直停在下載階段，半小時後出現 `No space left on device`。
2. 換了更大的磁碟，GPU 使用率卻只有 15%，時間都花在等資料。
3. 好不容易訓練完，準確率高達 99%，上線後卻一塌糊塗。原來資料裡有一欄「退款日期」，只有退貨的訂單才會有值。

第一個是**讀取方式**選錯，第二個是**儲存與格式**跟不上，第三個是**資料洩漏**。模型本身完全沒有問題。

<Analogy title="🥬 生活比喻：餐廳的進貨與冷藏">

- **資料來源 = 供應商**：有的每天送一次（批次），有的現撈現送（串流）。
- **S3 = 中央倉庫**：什麼都能放，便宜，但要用時得搬出來。
- **FSx for Lustre = 廚房裡的工作冰箱**：伸手就拿得到，速度快，但比較貴。
- **Parquet = 分類好的收納盒**：只要蔥，就打開蔥那一盒，不必翻遍整箱菜。
- **資料洩漏 = 試吃前先偷看評分表**：分數當然很高，但不代表菜好吃。

</Analogy>

## 核心一：從各種來源把資料拿出來

先記住一個原則：**不要讓訓練工作直接去查正式環境的資料庫**。大量讀取會拖慢正在服務客人的系統，所以要用匯出或複本。

| 來源 | 建議的做法 | 為什麼 |
| --- | --- | --- |
| **Amazon RDS、Aurora** | 把快照匯出到 S3，格式是 Parquet；或用 AWS Glue 連接唯讀複本 | 不影響主庫 |
| **DynamoDB** | **匯出到 S3**，可以選完整匯出或增量匯出 | 不消耗資料表的讀取容量，但要先開啟時間點復原（PITR） |
| **OpenSearch Service** | 用分批查詢讀出需要的索引，再寫到 S3 | 一次查太多會影響搜尋服務 |
| **EFS、EBS** | EFS 可以直接掛載給訓練任務，或用 DataSync 複製到 S3；EBS 要從掛載它的執行個體用指令複製 | DataSync 不能直接讀取 EBS |
| **機房裡的檔案** | **AWS DataSync** 排程搬移，或透過 Storage Gateway 存取 | 自動重試並檢查完整性 |

DynamoDB 匯出的檔案是 DynamoDB JSON 或 ION 格式，還不能直接拿來訓練，要再用 Glue 轉成 Parquet 或 CSV。

## 核心二：存在哪裡

**沒有特別理由，就放 S3。** 它容量沒有上限、便宜，幾乎所有分析與 ML 服務都能直接讀取。需要別的選項時，看的是下面這些條件：

| 條件 | 選擇 |
| --- | --- |
| 一般的訓練資料、資料湖 | **S3 Standard** |
| 不確定多久讀一次 | **S3 Intelligent-Tiering** |
| 法規要求保存多年，幾乎不讀 | **S3 Glacier** 系列 |
| 需要個位數毫秒的延遲、大量小請求 | **S3 Express One Zone** |
| 超大資料、大量小檔、隨機讀取，GPU 等不及 | **FSx for Lustre**，可以連結 S3 貯體 |
| 多台主機、筆記本要共用同一批檔案 | **EFS** |
| 每天做大量 SQL 統計 | **Amazon Redshift** |
| 線上預測要用毫秒速度查一筆資料 | **DynamoDB** 或 Feature Store 的線上存放區 |

資料合規也會決定答案。考題提到「資料不能離開某個國家」，就選該 Region 的貯體，並限制跨區複寫；提到「不能被刪改」，就想到 S3 Object Lock。

## 核心三：用什麼格式存

格式要看**怎麼讀**：

| 格式 | 特性 | 適合 |
| --- | --- | --- |
| **CSV** | 簡單、哪裡都能開，沒有型別也沒有壓縮 | 小資料、SageMaker AI 內建演算法的表格輸入 |
| **JSON、JSON Lines** | 可以放巢狀欄位；只有 JSON Lines 是每行一筆 | 事件紀錄；語言模型的微調資料用 JSON Lines |
| **Parquet、ORC** | **欄式**、有壓縮、有型別 | 只讀部分欄位的分析，大量表格資料 |
| **RecordIO、TFRecord、WebDataset** | 把很多小檔包成大檔，適合依序讀取 | 大量圖片或音訊的訓練 |

欄式格式快在哪裡？一張有 100 個欄位的表，只想算「訂單金額」的平均。CSV 要把整個檔案讀完；Parquet 只讀那一欄，掃描量可能只有百分之幾。Athena 依掃描量計費，所以同時省錢。

:::info[🔑 圖片、音訊、文字怎麼放]
原始檔案放 S3，另外用一份清單記錄每個檔案的位置、標籤和中繼資料（例如拍攝時間、語言）。清單可以是 CSV、JSON Lines，或登記在 AWS Glue Data Catalog。這樣篩選資料時只要查清單，不必打開每一個檔案。
:::

## 核心四：即時資料怎麼收

| 服務 | 一句話 | 什麼時候選 |
| --- | --- | --- |
| **Amazon Kinesis Data Streams** | 保存串流資料，讓多個程式各自讀取，也能重讀 | 需要自己寫即時處理程式，或同一份資料有多個用途 |
| **Amazon Data Firehose** | 自動累積成批次再寫到 S3、Redshift、OpenSearch Service，可以順便轉成 Parquet | 只是想把串流存起來，不想寫程式 |
| **Amazon Managed Service for Apache Flink** | 對串流做持續運算，例如過去五分鐘的平均 | 需要時間視窗、跨多筆資料的計算 |
| **Amazon MSK** | 代管的 Apache Kafka | 現有系統已經用 Kafka |
| **Amazon Kinesis Video Streams** | 接收與保存影像 | 攝影機、需要回放的影片 |

常見的組合是：Data Streams 收資料，Flink 算出「過去十分鐘的下單次數」，寫進 Feature Store 給線上預測用；Firehose 同時把原始資料存進 S3，之後重新訓練時使用。

## 核心五：合併多個來源

退貨預測需要訂單、會員和客服紀錄，分別在三個地方。合併時用的工具：

- **AWS Glue**：無伺服器的 Spark，適合排程執行的合併與清理。
- **Amazon EMR**：自己掌控叢集與版本，適合已經有 Spark 程式、資料量很大的團隊。
- **Athena**：資料已經在 S3，用一段 SQL 就能合併並另存成 Parquet。

合併最容易出錯的不是語法，而是下面三件事：

1. **鍵對不起來**：一邊的會員編號是 `00123`，另一邊是 `123`，合併後筆數莫名變少。合併前後都要比對筆數。
2. **一對多造成重複**：一位會員有五筆客服紀錄，直接合併會讓訂單變成五倍。先彙總成「客服次數」再合併。
3. **時間沒對齊**：只能使用**下單當時已經知道**的資訊。把一個月後的客服紀錄併進來，就是資料洩漏。

## 核心六：訓練任務怎麼讀到資料

SageMaker AI 的訓練任務可以讀 S3、EFS 和 FSx for Lustre，資料要和訓練任務在**同一個 Region**。讀 S3 時有三種輸入模式：

| 模式 | 怎麼讀 | 適合 |
| --- | --- | --- |
| **File**（預設） | 先把資料全部下載到執行個體，再開始訓練 | 大約 50 到 100 GB 以下的資料 |
| **FastFile** | 邊訓練邊從 S3 串流，程式看起來像在讀本機檔案 | 資料很大、檔案也大（50 MB 以上），而且依序讀取 |
| **Pipe** | 較早的串流方式，程式要配合管道讀取 | 舊程式；新專案多半改用 FastFile |

選擇順序可以這樣想：

1. 資料不大 → **File**。
2. 資料很大、檔案也大 → **FastFile**，不必等下載，也不必準備大磁碟。
3. 有幾百萬個小檔 → 先**包成大檔**（TFRecord、WebDataset），再用 FastFile。
4. 小檔不方便重包，或需要隨機讀取 → **FSx for Lustre**。

用多台執行個體訓練時，把 `S3DataDistributionType` 設成 `ShardedByS3Key`，每台只拿到一部分檔案；預設的 `FullyReplicated` 是每台都拿到全部。

## 容量與效能的排錯表

| 看到什麼 | 可能的原因 | 怎麼處理 |
| --- | --- | --- |
| Kinesis 回傳 `ProvisionedThroughputExceededException` | 某個分片太熱，或分片數不夠 | 換更分散的分區鍵、增加分片，或改用隨需模式 |
| Lambda 讀 Kinesis 的 `IteratorAge` 一直上升 | 處理速度跟不上 | 提高每個分片的並行處理數、縮短函式執行時間，或增加分片 |
| S3 回傳 `503 Slow Down` | 同一個前綴的請求太密集 | 把物件分散到多個前綴、合併小檔、以指數退避重試 |
| Glue 作業記憶體不足或特別慢 | 太多小檔，或某個鍵的資料特別多 | 讀取時合併小檔、換較大的工作者，或重新分區 |
| 訓練任務出現 `No space left on device` | File 模式的資料比磁碟大 | 改用 FastFile，或加大 `VolumeSizeInGB`。ml.g5、ml.p4d 這類內建 NVMe 磁碟的機型容量固定，要換更大的機型 |
| GPU 使用率很低，磁碟讀取很忙 | 資料餵得太慢 | 包成大檔、改用 FastFile 或 FSx for Lustre |

## 動手做：同一份資料，CSV 和 Parquet 差多少

<Scenario title="真實情境：每天的統計查詢，掃描費用越來越高">

分析師每天用 Athena 查訂單的平均金額。資料是 CSV，每查一次就掃描整份檔案。你要證明換成 Parquet 之後，掃描量會明顯下降。

</Scenario>

### 🛠️ 跟著做一次

```bash
# 1) 建立貯體，產生 20 萬筆假訂單
BUCKET=mla-lab-$(aws sts get-caller-identity --query Account --output text)-$RANDOM
aws s3 mb "s3://$BUCKET"
python3 - <<'PY'
import csv, random
random.seed(1)
with open('orders.csv', 'w', newline='') as f:
    w = csv.writer(f)
    w.writerow(['order_id', 'member_id', 'category', 'amount', 'note'])
    for i in range(200000):
        w.writerow([i, random.randint(1, 50000), random.choice(['shoes', 'books', 'food']),
                    round(random.uniform(100, 5000), 2), 'gift wrap requested and leave at the door'])
PY
aws s3 cp orders.csv "s3://$BUCKET/raw/orders/orders.csv"

# 2) 寫一個小函式：執行 Athena 查詢，並顯示掃描了多少位元組
run() {
  local id state
  id=$(aws athena start-query-execution --query-string "$1" \
    --result-configuration "OutputLocation=s3://$BUCKET/athena/" --query QueryExecutionId --output text)
  while state=$(aws athena get-query-execution --query-execution-id "$id" \
    --query QueryExecution.Status.State --output text); [ "$state" = QUEUED ] || [ "$state" = RUNNING ]; do sleep 1; done
  aws athena get-query-execution --query-execution-id "$id" \
    --query 'QueryExecution.{state: Status.State, reason: Status.StateChangeReason, scannedBytes: Statistics.DataScannedInBytes}'
}

# 3) 建立 CSV 資料表，再用一段 SQL 另存成 Parquet
run "CREATE DATABASE IF NOT EXISTS mla_lab"
run "CREATE EXTERNAL TABLE mla_lab.orders_csv (order_id int, member_id int, category string, amount double, note string)
     ROW FORMAT DELIMITED FIELDS TERMINATED BY ',' LOCATION 's3://$BUCKET/raw/orders/'
     TBLPROPERTIES ('skip.header.line.count'='1')"
run "CREATE TABLE mla_lab.orders_parquet
     WITH (format = 'PARQUET', external_location = 's3://$BUCKET/curated/orders/')
     AS SELECT * FROM mla_lab.orders_csv"

# 4) 同一個問題，查兩種格式
run "SELECT avg(amount) FROM mla_lab.orders_csv"
run "SELECT avg(amount) FROM mla_lab.orders_parquet"

# 5) 清理
run "DROP TABLE mla_lab.orders_csv"; run "DROP TABLE mla_lab.orders_parquet"; run "DROP DATABASE mla_lab"
aws s3 rb "s3://$BUCKET" --force
```

**預期結果：**

- 步驟 4 的第一個查詢，`scannedBytes` 大約等於整個 CSV 的大小（十幾 MB）。
- 第二個查詢只讀 `amount` 這一欄，`scannedBytes` 小很多。欄位越多，差距越大。
- 如果出現 `FAILED`，看同一段輸出裡的 `reason`，多半是貯體權限或欄位格式的問題。成功時 `reason` 是 `null`。

<Cost>

Athena 依掃描量計費，每次查詢有最低計費量，這個練習的費用很低。S3 的儲存與請求費用也很小，記得執行步驟 5。

</Cost>

:::warning[🚑 常踩雷]
- **直接對正式資料庫下大查詢**：正解：用快照匯出、DynamoDB 匯出或唯讀複本。
- **幾百萬個小檔直接拿來訓練**：下載和列出檔案的時間比訓練還長。正解：先包成大檔。
- **把結果欄位留在訓練資料裡**：例如「退款日期」。正解：逐欄問一次「預測當下知道這個值嗎？」
- **資料和訓練任務放在不同 Region**：正解：資料要和訓練任務在同一個 Region。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「串流資料存到 S3，不想寫程式」→ Data Firehose；「多個程式讀同一份資料、要能重讀」→ Kinesis Data Streams。
- 「對串流做時間視窗計算」→ Managed Service for Apache Flink。
- 「只讀少數欄位，降低 Athena 費用」→ Parquet 或 ORC，再加分區。
- 「不等下載就開始訓練，檔案很大」→ FastFile 模式。
- 「大量小檔、隨機讀取、GPU 等資料」→ FSx for Lustre。
- 「從 DynamoDB 拿大量資料，不影響線上流量」→ 匯出到 S3。
:::

## 一分鐘小結

- **來源**：用匯出或複本，不要直接查正式資料庫。
- **儲存**：預設 S3；速度不夠看 FSx for Lustre，共用檔案看 EFS。
- **格式**：分析用 Parquet，大量小檔先包成大檔。
- **串流**：要重讀或多人讀用 Data Streams，只想存起來用 Firehose，要計算用 Flink。
- **讀取**：小資料用 File，大檔用 FastFile。
- **合併**：檢查筆數、先彙總、對齊時間。

<Refs>

- [設定訓練任務存取資料集](https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html)
- [選擇輸入模式與儲存方式](https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data-best-practices.html)
- [將 DynamoDB 資料表匯出到 S3](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport.HowItWorks.html)
- [以 Amazon Data Firehose 轉換紀錄格式](https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html)
- [Athena 的 CREATE TABLE AS](https://docs.aws.amazon.com/athena/latest/ug/ctas.html)

</Refs>

## 下一步

👉 [轉換與遮蔽資料：Glue、DataBrew、EMR、Data Wrangler](./transform-mask.md)
