---
sidebar_position: 4
title: 特徵工程與 Feature Store
---

# 特徵工程：把原始資料變成模型看得懂的線索

> 這一篇對應技能 1.1.9、1.2.2 和 1.2.4，也包含 1.3.7 的缺失值、離群值和重複資料。先學**數字、類別、時間**三種欄位各要怎麼處理，再看為什麼這些計算只能用訓練集的統計值，最後用 **SageMaker Feature Store** 把算好的特徵存起來，讓訓練和上線都用同一份。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **特徵工程（Feature engineering）**：把原始欄位轉換成對預測有幫助的線索，例如從「生日」算出「年齡」。
- **標準化（Standardization）**：把數字換算成「距離平均值幾個標準差」。
- **正規化（Normalization）**：把數字壓縮到固定範圍，通常是 0 到 1。
- **獨熱編碼（One-hot encoding）**：把一個類別欄位拆成好幾個 0 或 1 的欄位。
- **離群值（Outlier）**：和其他資料差很多的數字，可能是打錯字，也可能是真的特別。
- **特徵群組（Feature group）**：Feature Store 裡的一張表，每一欄是一個特徵。
- **事件時間（Event time）**：這筆特徵值是什麼時候發生的，由你提供。

</Vocab>

## 為什麼需要它？先看模型眼中的一筆訂單

原始資料長這樣：

| 訂單金額 | 會員年資（天） | 商品類別 | 下單時間 |
| --- | --- | --- | --- |
| 38,000 | 12 | 鞋子 | 2026-12-24 23:41 |

模型看到的只有數字和符號，所以會遇到三個問題：

1. **尺度差太多**：金額動輒上萬，年資只有兩位數。用距離計算的演算法，會以為金額最重要，只因為它的數字比較大。
2. **看不懂文字**：「鞋子」對模型沒有意義。
3. **線索藏在裡面**：真正有用的是「平安夜的深夜下單」，但時間戳記不會自己告訴模型這件事。

特徵工程就是把這些線索挖出來、換成模型能用的形式。資料整理得好，簡單的模型也能有好表現。

<Analogy title="🕵️ 生活比喻：替偵探整理線索">

- **標準化 = 換算成同一種單位**：一個人說公尺、一個人說英里，先統一才能比較。
- **獨熱編碼 = 勾選表**：不寫「紅色」，而是在紅、藍、綠三格裡勾一格。
- **拆解時間 = 把監視器畫面標上「深夜」「假日」**：偵探一眼就看出不尋常。
- **Feature Store = 共用的線索檔案櫃**：每位偵探都用同一份整理好的線索，不必各自重查。

</Analogy>

## 核心一：數字欄位

| 方法 | 做了什麼 | 什麼時候用 |
| --- | --- | --- |
| **標準化**（Z 分數） | (原值 − 平均) ÷ 標準差 | 預設選擇，尤其是線性模型、神經網路、PCA |
| **正規化**（Min-max） | (原值 − 最小) ÷ (最大 − 最小)，結果在 0 到 1 | 需要固定範圍，且沒有極端離群值 |
| **穩健縮放**（Robust scaling） | (原值 − 中位數) ÷ 四分位距 | 離群值很多 |
| **對數轉換**（Log） | 取對數 | 右偏的資料，例如收入、金額：大多數很小，少數非常大 |
| **分箱**（Binning） | 把連續數字切成幾段，例如年齡層 | 關係不是直線，或想降低雜訊的影響 |

算一次就懂。訂單金額的平均是 2,000 元，標準差是 500 元：

- 3,000 元標準化後是 (3,000 − 2,000) ÷ 500 = **2**，代表比平均高兩個標準差。
- 如果最小是 100 元、最大是 5,100 元，3,000 元正規化後是 (3,000 − 100) ÷ 5,000 = **0.58**。

**哪些演算法需要縮放？** 靠距離或梯度計算的都需要：KNN、K-means、PCA、線性模型、神經網路。**決策樹類**（XGBoost、LightGBM、隨機森林）看的是「大於或小於某個值」，縮放與否幾乎沒有差別。

## 核心二：類別欄位

| 方法 | 做了什麼 | 適合 | 小心 |
| --- | --- | --- | --- |
| **獨熱編碼** | 每個類別變成一個 0 或 1 的欄位 | 類別不多，而且沒有順序，例如付款方式 | 類別太多時，欄位會爆量 |
| **順序編碼**（Ordinal） | 小、中、大換成 1、2、3 | 有大小順序的類別 | 沒有順序的類別不要用，模型會以為 3 比 1 大 |
| **目標編碼**（Target encoding） | 用該類別的平均結果取代，例如「鞋子」的退貨率 0.21 | 類別很多，例如郵遞區號 | 很容易洩漏答案，只能用訓練集計算 |
| **嵌入**（Embedding） | 換成一串能表達相似度的數字 | 類別非常多，例如商品編號 | 需要訓練 |

## 核心三：時間、文字與組合特徵

- **拆分**（Feature splitting）：`2026-12-24 23:41` 可以拆出月份、星期幾、小時、是不是假日。
- **週期**：23 點和 0 點其實只差一小時，直接用數字會變成差 23。換成正弦和餘弦兩個欄位，就能保留循環的關係。
- **間隔**：距離上次下單幾天、註冊後幾天。
- **組合**：單價乘以數量、退貨次數除以訂單次數。比例常常比單一數字更有用。
- **文字**：簡單的做法是計算字詞出現的次數或 TF-IDF；要抓語意就用嵌入，見[生成式 AI 的資料](./genai-data.md)。

## 核心四：缺失值、離群值和重複資料

**缺失值**先問「為什麼會缺」，再決定怎麼補：

| 做法 | 適合 |
| --- | --- |
| 刪除整列 | 缺的很少，而且是隨機缺漏 |
| 刪除整欄 | 大部分都缺，又不重要 |
| 補平均值 | 分布對稱，沒有離群值 |
| 補**中位數** | 有離群值或右偏，例如收入 |
| 補眾數 | 類別欄位 |
| 用其他欄位預測，例如 KNN | 欄位之間有關聯，而且資料值得花時間處理 |
| 另外加一欄「是否缺漏」 | 缺漏本身就是線索，例如沒填收入的人 |

時間序列通常補**前一個時間點的值**。不能補後面的值，因為預測當下還不知道。

**離群值**用兩種常見方式找：超過平均值三個標準差，或超出四分位距的 1.5 倍。找到後先判斷原因：打錯字就修正或刪除，真實的極端值可以截到上限（Capping）或取對數。做**詐騙偵測**時，離群值往往就是要找的目標，不能刪。

**重複資料**會讓模型以為某些情況特別重要。完全相同的列可以直接去除；「王小明、0912-345-678」和「王小明、0912345678」這種近似重複，要先統一格式再比對，AWS Glue 的 `FindMatches` 可以用機器學習幫忙找。

## 核心五：只能用訓練集的統計值

這是最常考、也最常犯的錯。標準化要用平均值和標準差，如果用**全部資料**來計算，測試集的資訊就混進訓練裡了，這就是資料洩漏。

正確的順序：

1. **先切分**訓練集、驗證集和測試集。
2. 只用**訓練集**算出平均、標準差、中位數、編碼對照表。
3. 用**同一組數字**轉換驗證集、測試集，以及上線後的資料。

```python
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=1)

scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)  # 只在訓練集上計算平均與標準差
X_test = scaler.transform(X_test)        # 測試集只套用，不重新計算
```

`fit` 只能出現在訓練集。上線時也要帶著這個 `scaler` 一起部署，否則就會出現訓練與服務偏差。

## 核心六：用 Feature Store 共用特徵

特徵越來越多之後，會出現新的麻煩：每個團隊各算一次「過去 30 天下單次數」，算法還不一樣。**SageMaker Feature Store** 就是特徵的共用倉庫。

| | **線上存放區**（Online store） | **離線存放區**（Offline store） |
| --- | --- | --- |
| 保存什麼 | 每個識別碼**最新**的一筆 | **所有歷史紀錄**，只增加不覆寫 |
| 速度 | 毫秒 | 秒到分鐘 |
| 放在哪裡 | 由服務管理 | 你的 S3 貯體，格式是 Parquet，可以用 Athena 查 |
| 用途 | 即時預測 | 訓練、批次預測、分析 |

建立特徵群組時，可以只開其中一個，也可以兩個都開。每一筆資料都要有兩個必要欄位：

- **記錄識別碼**（Record identifier）：例如會員編號。
- **事件時間**（Event time）：這個值在什麼時候成立。

寫入時，Feature Store 會比較事件時間：

- 比現有的**新** → 線上和離線都寫入。
- 比現有的**舊** → 只寫進離線存放區，線上維持原本的值。

所以補寫歷史資料時，不會把線上的最新值蓋掉。

:::info[🔑 時間點正確的訓練資料（Point-in-time）]
訓練時要的是「下單當時」的特徵值，不是今天的值。離線存放區保存了所有歷史紀錄和事件時間，可以查出每筆訂單在**那個時間點之前**最新的特徵。這樣就不會用到未來的資訊。
:::

**怎麼寫入：**

- **串流**：程式或 Lambda 呼叫 `PutRecord`，適合即時更新，例如「過去十分鐘的點擊次數」。
- **批次**：用 SageMaker 處理任務、Spark，或從 Data Wrangler 匯出，適合每天更新一次的特徵。

`PutRecord` 會覆寫**整筆**紀錄。只想更新其中一個特徵時，選 `Standard_V2` 或 `InMemory` 類型的線上存放區，用 `UpdateRecord` 更新部分欄位。`InMemory` 的延遲最低，適合要求特別嚴格的即時預測。

## 動手做：寫入兩筆紀錄，看誰會留下來

<Scenario title="真實情境：補匯入舊資料之後，線上預測會不會變成舊的">

你要補匯入上個月的會員特徵，同事擔心線上存放區的最新值被舊資料蓋掉。用一個小實驗證明 Feature Store 會看事件時間。

</Scenario>

### 🛠️ 跟著做一次

```bash
# 1) 建立只有線上存放區的特徵群組
aws sagemaker create-feature-group --feature-group-name mla-lab-members \
  --record-identifier-feature-name member_id --event-time-feature-name event_time \
  --feature-definitions FeatureName=member_id,FeatureType=String \
    FeatureName=event_time,FeatureType=String FeatureName=orders_30d,FeatureType=Integral \
  --online-store-config EnableOnlineStore=true

# 2) 等狀態變成 Created
while [ "$(aws sagemaker describe-feature-group --feature-group-name mla-lab-members \
  --query FeatureGroupStatus --output text)" = Creating ]; do sleep 5; done

put() {
  aws sagemaker-featurestore-runtime put-record --feature-group-name mla-lab-members --record "[
    {\"FeatureName\":\"member_id\",\"ValueAsString\":\"42\"},
    {\"FeatureName\":\"event_time\",\"ValueAsString\":\"$1\"},
    {\"FeatureName\":\"orders_30d\",\"ValueAsString\":\"$2\"}]"
}

# 3) 先寫入 12 月的值，再補寫 11 月的舊值
put 2026-12-20T00:00:00Z 7
put 2026-11-20T00:00:00Z 3

# 4) 讀出線上的值
aws sagemaker-featurestore-runtime get-record --feature-group-name mla-lab-members \
  --record-identifier-value-as-string 42 --query 'Record[].[FeatureName, ValueAsString]' --output text

# 5) 清理
aws sagemaker delete-feature-group --feature-group-name mla-lab-members
```

**預期結果：**

- 步驟 4 顯示 `orders_30d` 是 `7`，事件時間是 12 月 20 日。後寫入的 11 月資料沒有蓋掉它。
- 刪除資源之前，把步驟 3 的第二行改成 `2026-12-25T00:00:00Z`，執行這一行和步驟 4，就會看到新的值。

<Cost>

線上存放區依讀寫次數和儲存量計費，這個練習只有幾次請求，費用很低。記得執行步驟 5。

</Cost>

:::warning[🚑 常踩雷]
- **先標準化再切分資料**：測試集的資訊已經混進去了。正解：先切分，再用訓練集計算。
- **對 XGBoost 花很多時間做縮放**：樹類模型幾乎不受影響。正解：把時間花在新的特徵上。
- **郵遞區號直接當數字用**：模型會以為 900 比 100 大。正解：當成類別處理。
- **特徵群組的名稱或說明寫了個資**：官方明確提醒不要這樣做。正解：名稱只描述內容，例如 `member-activity`。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「收入這類右偏資料」→ 對數轉換；缺失值補中位數。
- 「離群值很多，又要縮放」→ 穩健縮放。
- 「類別不多且沒有順序」→ 獨熱編碼；「有順序」→ 順序編碼。
- 「多個團隊共用特徵、避免訓練和上線不一致」→ Feature Store。
- 「即時預測要毫秒讀取」→ 線上存放區；「建立訓練資料集、查歷史值」→ 離線存放區。
- 「測試成績很好，上線很差」→ 先懷疑資料洩漏，或訓練與服務偏差。
:::

## 一分鐘小結

- **數字**：標準化是預設，右偏取對數，離群值多用穩健縮放。
- **類別**：沒有順序用獨熱編碼，有順序用順序編碼。
- **缺失值與離群值**：先問原因，再決定補、截或保留。
- **順序**：先切分，統計值只從訓練集來。
- **Feature Store**：線上存最新值，離線存全部歷史，用事件時間判斷新舊。

<Refs>

- [SageMaker Feature Store](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html)
- [Feature Store 的概念](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-concepts.html)
- [PutRecord API](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_feature_store_PutRecord.html)
- [在 SageMaker Canvas 中使用 Data Wrangler 準備資料](https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-data-prep.html)

</Refs>

## 下一步

👉 [資料品質、標註與偏差](./quality-bias.md)
