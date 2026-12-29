---
sidebar_position: 7
title: Domain 1 閃卡
---

# Domain 1 閃卡

點一下卡片即可翻開說明。這頁把 Domain 1「準備 ML 與 AI 的資料」濃縮成一張張小卡，讀完六篇課文後用來複習最有效率。

## 流程與觀念

<Flashcards>
  <Flashcard term="分類 vs 迴歸">都屬於監督式學習，要有正確答案。答案是類別（會不會退貨）就是分類，答案是數字（下週銷售量）就是迴歸。</Flashcard>
  <Flashcard term="訓練集、驗證集、測試集">訓練集用來學習，驗證集用來比較設定，測試集只在最後用一次。一直看測試集改設定，成績就不可信。</Flashcard>
  <Flashcard term="RAG vs 微調">缺知識用 RAG，缺行為用微調。內容常更新就換文件，格式或語氣教不會才微調。</Flashcard>
  <Flashcard term="資料洩漏（Data leakage）">訓練時用到預測當下還不可能知道的資訊，例如「退款日期」。測試成績會好得不真實，上線後馬上變差。</Flashcard>
  <Flashcard term="訓練與服務偏差（Training-serving skew）">訓練和上線用了不同的轉換方式。解法是共用同一份程式，或把特徵放進 Feature Store。</Flashcard>
</Flashcards>

## 收集與存放

<Flashcards>
  <Flashcard term="File 模式">SageMaker AI 的預設輸入模式。先把資料全部下載到執行個體再訓練，適合大約 50 到 100 GB 以下的資料，磁碟要放得下。</Flashcard>
  <Flashcard term="FastFile 模式">邊訓練邊從 S3 串流，不必等下載，也不必準備大磁碟。檔案要大（50 MB 以上）、依序讀取時效果最好。</Flashcard>
  <Flashcard term="FSx for Lustre">高速檔案系統。資料非常大、小檔很多又不方便重包，或需要隨機讀取時使用。要連接 VPC。</Flashcard>
  <Flashcard term="Parquet、ORC">欄式格式，有壓縮和型別。只讀部分欄位時掃描量很小，Athena 的費用也跟著降低。</Flashcard>
  <Flashcard term="Data Streams vs Data Firehose">Kinesis Data Streams 保存串流，讓多個程式各自讀取並可重讀；Data Firehose 自動累積成批次寫到 S3 等目的地，不必寫程式。</Flashcard>
  <Flashcard term="DynamoDB 匯出到 S3">從時間點復原（PITR）的備份匯出，不消耗資料表的讀取容量。可以選完整或增量匯出。</Flashcard>
</Flashcards>

## 轉換與特徵

<Flashcards>
  <Flashcard term="DataBrew vs Data Wrangler">DataBrew 給分析師清理和標準化資料，不用寫程式；Data Wrangler 給資料科學家準備特徵，能檢查資料洩漏並匯出成 Pipeline。</Flashcard>
  <Flashcard term="Glue 作業書籤">記住上次處理到哪裡，下次只處理新檔案。</Flashcard>
  <Flashcard term="標準化 vs 正規化">標準化換算成距離平均值幾個標準差；正規化壓縮到 0 到 1。離群值很多時改用穩健縮放。</Flashcard>
  <Flashcard term="哪些演算法不需要縮放">決策樹類，例如 XGBoost、LightGBM、隨機森林。靠距離或梯度計算的演算法才需要。</Flashcard>
  <Flashcard term="獨熱編碼 vs 順序編碼">沒有順序的類別用獨熱編碼；小、中、大這類有順序的用順序編碼。</Flashcard>
  <Flashcard term="fit 只能用在訓練集">平均值、標準差、中位數、編碼表都只從訓練集計算，再套用到驗證集、測試集和上線後的資料。</Flashcard>
  <Flashcard term="Feature Store 的線上與離線存放區">線上存放區只保存最新一筆，毫秒讀取，用於即時預測；離線存放區保存全部歷史，放在 S3，用於訓練。</Flashcard>
  <Flashcard term="事件時間（Event time）">寫入較舊的紀錄時，只會進離線存放區，線上的最新值不會被蓋掉。</Flashcard>
</Flashcards>

## 品質與偏差

<Flashcards>
  <Flashcard term="Glue Data Quality">用 DQDL 規則檢查資料，可以檢查資料表，也能放在 ETL 作業裡攔下壞資料。品質分數是通過的規則占全部規則的百分比。</Flashcard>
  <Flashcard term="CI（群體的類別不平衡）">兩個群體的筆數差，除以總筆數。接近 1 或 -1 代表其中一群的資料太少。</Flashcard>
  <Flashcard term="DPL（標籤比例差）">兩個群體得到「好結果」的比例相減。不等於 0 代表要去查原因，不代表一定不公平。</Flashcard>
  <Flashcard term="處理類別不平衡">過採樣、SMOTE、欠採樣或類別權重。先切分，再處理訓練集；測試集保持真實比例。</Flashcard>
  <Flashcard term="分層切分">切分時讓每一份保持相同的類別比例，資料越少越重要。時間序列則要依時間切分，不能洗牌。</Flashcard>
</Flashcards>

## 生成式 AI 的資料

<Flashcards>
  <Flashcard term="嵌入（Embedding）">把文字或圖片換成一串數字，意思相近，數字就相近。文件和問題要用同一個模型，換模型就要全部重做。</Flashcard>
  <Flashcard term="階層式切塊">用小塊搜尋，回傳包含它的大塊。搜尋精準，回答也有完整的前後文。</Flashcard>
  <Flashcard term="中繼資料篩選">替文件標上產品、版本、部門，搜尋前先篩選。能避免找到舊版本或錯誤產品的段落。</Flashcard>
  <Flashcard term="S3 Vectors vs OpenSearch Service">向量很多、查詢不頻繁、要省錢選 S3 Vectors；查詢量大、低延遲、要混合搜尋選 OpenSearch Service。</Flashcard>
  <Flashcard term="微調、蒸餾、持續預訓練的資料">微調要成對的提示和回答；蒸餾只要提示，由老師模型回答；持續預訓練用大量沒有標籤的文字。</Flashcard>
</Flashcards>

👉 接著做：[Domain 1 練習題](./quiz.md)
