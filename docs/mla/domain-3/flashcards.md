---
sidebar_position: 7
title: Domain 3 閃卡
---

# Domain 3 閃卡

點一下卡片即可翻開說明。這頁把 Domain 3「部署與編排」濃縮成一張張小卡，讀完六篇課文後用來複習最有效率。

## 推論方式與擴展

<Flashcards>
  <Flashcard term="四種推論方式">即時：低延遲、流量穩定。無伺服器：流量不固定、不需要 GPU。非同步：資料大或處理很久。批次轉換：整批處理，不需要端點。</Flashcard>
  <Flashcard term="無伺服器推論不支援什麼">GPU、VPC 設定、網路隔離、多模型端點和多個變體。記憶體最多 6 GB，會有冷啟動。</Flashcard>
  <Flashcard term="非同步推論">資料最多 1 GB，放在 S3；每次最多處理 1 小時；內建佇列，完成後用 SNS 通知，沒有請求時可以縮到 0。</Flashcard>
  <Flashcard term="多模型端點 vs 推論元件">多模型端點讓上百個同框架的小模型共用容器，用到才載入。推論元件讓每個模型各自指定 GPU、各自擴展。</Flashcard>
  <Flashcard term="推論管線">前處理、預測、後處理的容器依序執行。能避免訓練與服務偏差。</Flashcard>
  <Flashcard term="語言模型的擴展指標">用並行請求數，不要用 CPU 使用率或請求次數，因為每個請求花的時間差很多。</Flashcard>
</Flashcards>

## 部署基礎模型

<Flashcards>
  <Flashcard term="Bedrock 四種服務層級">Standard 是預設；Priority 最快、較貴；Flex 較便宜、可能較慢；Reserved 預留每分鐘權杖數，合約 1 或 3 個月。</Flashcard>
  <Flashcard term="批次推論 vs Flex">批次推論把檔案放在 S3，做完再取結果；Flex 仍然是即時的 API 呼叫，只是可能等久一點。</Flashcard>
  <Flashcard term="Custom Model Import">把在別處微調的開放權重模型匯入 Bedrock，用 InvokeModel 呼叫（不能用 Converse），不用管端點。不支援嵌入模型和批次推論。</Flashcard>
  <Flashcard term="GPU 記憶體估算">參數數量 × 每個參數的位元組 × 1.2。80 億參數用 16 位元大約要 19 GB。放不下就量化，或分到多個 GPU。</Flashcard>
  <Flashcard term="跨 Region 推論">地理範圍的設定檔讓資料留在該地區；全球設定檔可能送到任何商業 Region，價格較低。</Flashcard>
  <Flashcard term="網路隔離">容器不能主動連到任何地方，連 S3 也不行。需要的套件要先放進映像檔。</Flashcard>
</Flashcards>

## RAG

<Flashcards>
  <Flashcard term="受管知識庫 vs 自行管理">受管的由 Bedrock 處理向量資料庫、切塊和權限，AWS 建議先用。要控制細節、使用圖形或 SQL 時，才自行管理。</Flashcard>
  <Flashcard term="StartIngestionJob">啟動知識庫同步，只處理新增、修改和刪除的文件。上傳檔案到 S3 並不會自動更新知識庫。</Flashcard>
  <Flashcard term="Retrieve vs RetrieveAndGenerate">Retrieve 只回傳段落，提示和模型自己決定；RetrieveAndGenerate 直接產生附出處的回答，只能用在自行管理的知識庫。</Flashcard>
  <Flashcard term="ef_search">HNSW 查詢時看多少候選。調大比較準，但比較慢。</Flashcard>
</Flashcards>

## AI 代理

<Flashcards>
  <Flashcard term="代理 vs Step Functions">步驟固定、要能稽核，用 Step Functions；步驟因人而異，才用代理。</Flashcard>
  <Flashcard term="MCP vs A2A">MCP 是代理和工具溝通的標準，A2A 是代理和代理溝通的標準。</Flashcard>
  <Flashcard term="AgentCore Gateway">把現有的 API、Lambda 和 MCP 伺服器變成代理的工具，集中在一個入口。</Flashcard>
  <Flashcard term="AgentCore Policy">在 Gateway 檢查每一次工具呼叫，不管模型怎麼說都有效。金額上限放在這裡，不要放在提示。</Flashcard>
  <Flashcard term="短期記憶 vs 長期記憶">短期記憶是這次對話的內容；長期記憶跨越多次對話，要先設定策略才會產生。</Flashcard>
  <Flashcard term="DEFAULT 端點">永遠指向 AgentCore Runtime 的最新版本。正式環境要自己建立端點，並固定版本。</Flashcard>
</Flashcards>

## MLOps 與 CI/CD

<Flashcards>
  <Flashcard term="Pipelines、Step Functions、MWAA">流程都在 SageMaker AI 內用 Pipelines；跨很多服務或要人工核准用 Step Functions；已經有 Airflow 用 MWAA。</Flashcard>
  <Flashcard term="推論容器的約定">監聽 8080 埠，回應 GET /ping 和 POST /invocations，模型放在 /opt/ml/model。</Flashcard>
  <Flashcard term="Model Registry 的核准">狀態改成 Approved 會送出 EventBridge 事件，可以觸發部署管線。</Flashcard>
  <Flashcard term="重新訓練後要不要上線">先在同一份最新的測試集上贏過線上的模型，再用影子測試或金絲雀慢慢接手。</Flashcard>
  <Flashcard term="金絲雀、線性、滾動">金絲雀分兩步切換；線性分很多步；滾動每次只多準備一小批機器，適合難以取得的 GPU。</Flashcard>
  <Flashcard term="自動回復">把 CloudWatch 警報放進部署設定，警報響起就換回舊版。沒有設定警報就不會回復。</Flashcard>
  <Flashcard term="提示測試的三層">規則檢查最快最便宜，每次都跑；評審模型看內容；人工抽查留給重大改版。</Flashcard>
</Flashcards>

👉 接著做：[Domain 3 練習題](./quiz.md)
