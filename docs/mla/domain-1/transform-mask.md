---
sidebar_position: 3
title: 轉換與遮蔽資料：Glue、DataBrew、EMR、Data Wrangler
---

# 轉換與遮蔽資料：選對工具，並且先把個資處理掉

> 這一篇對應技能 1.2.1、1.2.3 和 1.2.8：四個轉換工具怎麼選（**Glue、DataBrew、EMR、Data Wrangler**）、串流資料怎麼邊收邊轉，以及資料進入訓練流程之前，怎麼**找出、遮蔽和匿名化**個人資料。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **ETL**：擷取（Extract）、轉換（Transform）、載入（Load）。把資料拿出來、整理好、再放到目的地。
- **Apache Spark**：把大量資料分給很多台機器同時處理的開源引擎。
- **Data Catalog**：AWS Glue 裡的目錄，記錄每份資料放在哪裡、有哪些欄位。
- **PII**：個人識別資訊，例如姓名、電話、身分證字號。
- **遮蔽（Masking）**：把內容蓋掉，例如 `0912***678`。
- **匿名化（Anonymization）與假名化（Pseudonymization）**：匿名化之後再也找不回本人；假名化是用代號取代，有對照表或金鑰的人還能還原。

</Vocab>

## 為什麼需要它？先看一份「看起來很乾淨」的資料

資料團隊把客服紀錄交給你訓練模型。打開一看，至少有四個問題：

1. 日期有三種寫法：`2026/1/5`、`05-01-2026`、`1月5日`。
2. 同一個城市出現「台北」「臺北」「Taipei」。
3. 金額欄位混著文字：`1,200 元`。
4. 備註欄裡直接寫著客人的手機和地址。

前三個會讓模型學錯，第四個更嚴重：個資一旦進了訓練資料，就可能出現在模型的輸出、日誌和每一個人的筆記本裡。**轉換**和**遮蔽**要在資料進入訓練流程之前一起完成。

<Analogy title="🔪 生活比喻：廚房的備料區">

- **DataBrew = 多功能調理機**：按按鈕就能切丁、切絲，不必會用刀。
- **Data Wrangler = 為這道菜準備的備料台**：一邊切，一邊確認食材適不適合這道菜。
- **Glue = 中央廚房的自動產線**：每天固定時間，處理大量食材。
- **EMR = 自己租一整間廚房**：設備和人力都自己安排，彈性最大，也最花心力。
- **遮蔽個資 = 撕掉訂單上的姓名和電話**：廚師只需要知道要做什麼菜。

</Analogy>

## 核心一：四個轉換工具怎麼選

| | **Glue DataBrew** | **SageMaker Data Wrangler** | **AWS Glue** | **Amazon EMR** |
| --- | --- | --- | --- | --- |
| 操作方式 | 視覺化，不用寫程式 | 視覺化，可以加 Python | 寫 Spark 程式，或用視覺化編輯器 | 自己寫 Spark、Hive 等程式 |
| 主要使用者 | 分析師 | 資料科學家 | 資料工程師 | 有大數據經驗的團隊 |
| 強項 | 清理、標準化、資料剖析、遮蔽個資 | 特徵轉換、檢查資料洩漏、快速試模型 | 排程執行的大量 ETL | 完全掌控版本、叢集和成本 |
| 要管伺服器嗎 | 不用 | 不用 | 不用 | EMR on EC2 要；EMR Serverless 不用 |
| 產出 | 可以重複使用的配方（Recipe） | 資料流程，可匯出成 Pipeline、Python 或寫進 Feature Store | 作業（Job） | 任何你寫得出來的結果 |

用三個問題就能決定：

1. **會不會寫程式？** 不會，而且目的是清理資料 → **DataBrew**。
2. **是不是在為模型準備特徵？** 是，而且想邊做邊看圖表 → **Data Wrangler**。
3. **要不要控制 Spark 的版本和叢集，或沿用現有的 Hadoop 程式？** 要 → **EMR**；不要 → **Glue**。

:::note[📌 Data Wrangler 現在在哪裡]
以前 Data Wrangler 在 SageMaker Studio Classic 裡。改用新版 Studio 之後，要從 **SageMaker Canvas** 開啟 Data Wrangler，更新也會放在那裡。
:::

### 用 Glue 時要知道的三個設定

- **作業書籤（Job bookmark）**：記住上次處理到哪裡，下次只處理新檔案，避免重複計算。
- **彈性執行（`FLEX`）**：使用閒置的容量，啟動和完成時間不固定，適合夜間跑完就好的作業，費用較低。
- **自動擴展**：依照每個階段的工作量增減工作者，不必一開始就猜要幾台。

## 核心二：邊收邊轉，串流資料的轉換

| 需求 | 做法 |
| --- | --- |
| 每一筆獨立處理，例如改欄位名稱、遮蔽電話 | **Lambda**，可以直接掛在 Data Firehose 上，轉換後才寫入 S3 |
| 要跨多筆資料計算，例如過去五分鐘的平均 | **Managed Service for Apache Flink** |
| 團隊已經會 Spark，要用同一套程式處理批次和串流 | **Glue 串流作業**，或 EMR 上的 Spark Structured Streaming |

判斷的關鍵是**要不要記住前面的資料**。只看眼前這一筆，Lambda 最簡單。要統計一段時間，就需要能保存狀態的 Flink 或 Spark。

:::info[🔑 訓練和推論要用同一套轉換]
訓練時把金額取對數，上線時卻忘了取，模型看到的就是完全不同的數字。這種差異叫**訓練與服務偏差**（Training-serving skew）。做法是把轉換邏輯寫成共用的程式，或把算好的特徵放進 [Feature Store](./feature-engineering.md)，兩邊都從同一個地方拿。
:::

## 核心三：先找出個資在哪裡

不知道個資在哪裡，就談不上遮蔽。依照資料的樣子選工具：

| 資料的樣子 | 工具 | 做什麼 |
| --- | --- | --- |
| S3 裡大量、不確定內容的檔案 | **Amazon Macie** | 掃描貯體，回報哪些物件含有敏感資料。它只找，不會幫你改 |
| 表格資料，在 ETL 流程中處理 | **Glue 的個資偵測轉換** | 找出含有個資的欄位或儲存格，並移除或遮蔽 |
| 表格資料，由分析師操作 | **DataBrew** | 剖析時列出含有個資的欄位，再用配方步驟處理 |
| 一段文字，例如客服對話 | **Amazon Comprehend** 的 PII 偵測 | 回傳個資的類型和位置，也能直接輸出遮蔽後的文字。只支援英文和西班牙文 |
| 送進基礎模型的提示與回應 | **Bedrock Guardrails** | 在呼叫當下封鎖或換成識別標籤 |

每個工具內建的類型都不一樣。**Glue 包含台灣的身分證字號和護照號碼**，但電話號碼只認得美國、加拿大等少數國家的格式；**Comprehend 和 Guardrails 的清單沒有台灣的證件**。先查清單、用自己的資料實測，再用正規表示式補上缺少的規則。

## 核心四：遮蔽與匿名化的方法

| 方法 | 做了什麼 | 能不能還原 | 適合 |
| --- | --- | --- | --- |
| **刪除或清空** | 整欄拿掉 | 不能 | 模型用不到的欄位，這是最安全的做法 |
| **遮蔽** | 蓋掉一部分字元 | 不能 | 只需要看出格式，例如信用卡末四碼 |
| **雜湊**（Hashing） | 換成固定長度的亂碼，同樣的輸入得到同樣的結果 | 不能直接還原 | 需要用會員編號合併資料，又不想看到原值 |
| **確定性加密** | 同樣的值加密後都一樣 | 有金鑰就能 | 要能合併，之後也可能要還原 |
| **機率性加密** | 同樣的值每次加密結果都不同 | 有金鑰就能 | 要還原，但不需要拿來合併 |
| **概括化** | 34 歲改成「30 到 39 歲」 | 不能 | 保留有用的訊號，降低認出本人的機會 |
| **替換或打亂** | 換成看起來像真的假資料 | 不能 | 測試環境、教學示範 |

兩個常考的陷阱：

- **只做雜湊不一定安全。** 手機號碼只有幾億種可能，把所有號碼都雜湊一遍就能反查。要加上只有自己知道的隨機值（salt），或改用加密。如果之後還要用這個欄位合併資料，所有資料都要用**同一個** salt；每一筆各用不同的 salt，就對不起來了。
- **拿掉姓名不等於匿名。** 郵遞區號加上生日和性別，常常就足以認出一個人。能概括的欄位要一起處理。

## 動手做：用 Comprehend 遮蔽一段客服對話

<Scenario title="真實情境：客服對話要拿來訓練，但不能留下個資">

你要用一批英文客服對話訓練分類模型。法務要求電話和 email 不能進入訓練資料，但句子要保持可讀。

</Scenario>

### 🛠️ 跟著做一次

```bash
TEXT='Hi, this is Amy Chen. My number is 202-555-0147 and my email is amy@example.com. My order arrived broken.'

# 1) 找出個資的類型、位置和信心分數
aws comprehend detect-pii-entities --language-code en --text "$TEXT" \
  --query 'Entities[].{type: Type, start: BeginOffset, end: EndOffset, score: Score}'

# 2) 依照位置，把個資換成類型名稱
python3 - "$TEXT" <<'PY'
import json, subprocess, sys
text = sys.argv[1]
out = subprocess.run(['aws', 'comprehend', 'detect-pii-entities', '--language-code', 'en', '--text', text],
                     capture_output=True, text=True, check=True).stdout
# 從後面往前換，前面的位置才不會跑掉
for e in sorted(json.loads(out)['Entities'], key=lambda e: -e['BeginOffset']):
    if e['Score'] >= 0.8:
        text = text[:e['BeginOffset']] + f"[{e['Type']}]" + text[e['EndOffset']:]
print(text)
PY
```

**預期結果：**

- 步驟 1 列出 `NAME`、`PHONE`、`EMAIL`，每一項都有開始和結束的位置。
- 步驟 2 印出類似這樣的句子：`Hi, this is [NAME]. My number is [PHONE] and my email is [EMAIL]. My order arrived broken.`
- 信心分數設成 0.8 只是示範。門檻太高會漏掉個資，太低會把一般文字也換掉，要用自己的資料測試。

大量檔案不必一筆一筆呼叫。`aws comprehend start-pii-entities-detection-job` 可以處理整個 S3 前綴，`Mode` 選 `ONLY_REDACTION` 時，會直接輸出遮蔽後的檔案。

<Cost>

Comprehend 依處理的字元數計費，這個練習只有一句話，費用很低。沒有建立任何資源，不需要清理。

</Cost>

:::warning[🚑 常踩雷]
- **先訓練，之後才想到要遮蔽**：個資已經進了模型和日誌。正解：遮蔽放在流程最前面。
- **以為 Macie 會自動遮蔽**：它只回報哪裡有敏感資料。正解：再用 Glue、DataBrew 或程式處理。
- **遮蔽後忘了處理原始檔案**：原始資料還在同一個貯體。正解：原始資料放在另一個貯體，限制權限，並設定保存期限。
- **訓練與上線各寫一份轉換程式**：結果很快就會不一致。正解：共用同一份程式，或使用 Feature Store。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「分析師不會寫程式，要清理和標準化資料」→ Glue DataBrew。
- 「資料科學家要視覺化地做特徵轉換，並匯出成 Pipeline」→ SageMaker Data Wrangler。
- 「無伺服器、排程執行的 Spark ETL」→ AWS Glue；「只處理新檔案」→ 作業書籤。
- 「要自訂 Spark 設定或沿用 Hadoop 程式」→ Amazon EMR。
- 「不知道哪些 S3 物件有個資」→ Macie；「文字裡的個資」→ Comprehend。
- 「遮蔽後仍要用同一個鍵合併資料」→ 確定性加密，或全部使用同一個 salt 的雜湊。
:::

## 一分鐘小結

- **工具**：不寫程式用 DataBrew，準備特徵用 Data Wrangler，排程 ETL 用 Glue，完全掌控用 EMR。
- **串流**：單筆處理用 Lambda，跨時間計算用 Flink 或 Spark。
- **個資**：先找出來，再依需求刪除、遮蔽、雜湊或加密。
- **一致性**：訓練和推論使用同一套轉換。

<Refs>

- [在 SageMaker Canvas 中使用 Data Wrangler 準備資料](https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-data-prep.html)
- [DataBrew：找出並處理個人識別資訊](https://docs.aws.amazon.com/databrew/latest/dg/personal-information-protection.html)
- [Glue：偵測並處理敏感資料](https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html)
- [Glue 作業書籤](https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html)
- [Comprehend 的 PII 偵測](https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html)

</Refs>

## 下一步

👉 [特徵工程與 Feature Store](./feature-engineering.md)
