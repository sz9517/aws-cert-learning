---
sidebar_position: 7
title: Domain 4 練習題
---

# Domain 4 原創練習題（仿官方考題風格）

先自己點選答案，再按「**顯示答案與解析**」。本頁對齊 DVA-C03 官方題型：**情境式題幹、開發者的維運與最佳化視角**，考的是**疑難排解與最佳化**這塊的開發細節與取捨——可觀測性（CloudWatch 自訂指標／告警、Logs Insights 查詢、日誌保留、CloudWatch vs CloudTrail）、分散式追蹤（X-Ray 的 annotation vs metadata、用 service map 找慢段、怎麼啟用追蹤）、錯誤處理（指數退避加抖動、冪等、遇到 429／Throttling 怎麼辦、DLQ、Lambda 部分批次失敗回報、可重試 vs 不可重試）、效能最佳化（Lambda 記憶體調校、連線放 handler 外、冷啟動、快取層怎麼選、DynamoDB 避免 Scan）、除錯（403 權限問題 vs 程式 bug、IAM policy simulator、AI 輔助除錯仍需人工驗證）。選項皆為合理的 AWS 做法（誘答選項不會明顯錯誤），部分題用「**最符合最佳實務／最有效／最可能的原因**」等**限定詞**逼你比較。包含**單選**與**複選**（Choose TWO）兩種題型。題目為**原創**內容（非真實考題）。

<QuizProgress />

<Quiz
  qnum={1}
  total={24}
  question="外送平台的下單函式以嵌入式指標格式（EMF）輸出成功下單數，日誌寫入 CloudWatch Logs。團隊只要為全平台的總下單數設一個警報；客服偶爾會查某位會員當天以哪種付款方式下了幾筆訂單。平台有 4 種付款方式，每天約有 50,000 名會員下單，團隊希望自訂指標的費用越低越好。付款方式與會員編號這兩個欄位應該怎麼寫入？"
  options={[
    '付款方式與會員編號都只寫成日誌欄位',
    '付款方式與會員編號都設為維度',
    '會員編號設為維度，付款方式只寫成日誌欄位',
    '付款方式設為維度，會員編號只寫成日誌欄位',
  ]}
  answer={0}>

**正解：A**

每一種**維度**值的組合都是一個獨立的自訂指標。警報只看總下單數，指標不需要依這兩個欄位區分；兩者都只寫成日誌欄位時，指標維持 1 個，費用最低。客服要查會員與付款方式時，可以用 **Logs Insights** 篩選日誌。

- **兩者都為維度**：組合數最多可達 4 × 50,000 = 200,000 個指標，費用遠高於只需要的 1 個。
- **會員編號為維度**：這會產生約 50,000 個指標，費用很高，而且每個指標只計算一位會員的訂單，不是全平台的總數。
- **付款方式為維度**：這會產生 4 個指標，比需要的多，而且其中沒有全平台的總數。它適合要為各種付款方式分別設警報的情況。

官方文件：[以嵌入式指標格式（EMF）發布指標](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html)、[CloudWatch 的概念：維度](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html)

</Quiz>

<Quiz
  qnum={2}
  total={24}
  question="停車場的繳費機透過 API Gateway 查詢費用，任何一次回應超過 10 秒，繳費機就會當機，必須派人到現場重新啟動。這個 API 在尖峰時段每 5 分鐘約有 2,000 個請求，正常的回應時間都在 300 毫秒以內。團隊要以 5 分鐘為期間監看 Latency 指標，發生一次當機就要通知維修人員。警報應該使用哪個統計值？"
  options={[
    '平均值（Average）',
    '最大值（Maximum）',
    '第 99.9 百分位數（p99.9）',
    '第 99 百分位數（p99）',
  ]}
  answer={1}>

**正解：B**

單獨一次慢回應只占 2,000 個請求的 0.05%。**Maximum** 直接取期間內最慢的一個請求，所以發生一次就會超過 10 秒的門檻。**百分位數**適合觀察大多數使用者的體驗，會略過最慢的一小部分。

- **平均值**：一個 10 秒的回應分攤到 2,000 個請求，平均只增加約 5 毫秒，離門檻很遠。
- **p99.9**：它略過最慢的 0.1%，也就是 2 個請求；只有一次慢回應時，數值仍在 300 毫秒以內。
- **p99**：它略過最慢的 1%，也就是 20 個請求，單獨一次慢回應不會反映在數值上。

官方文件：[CloudWatch 統計值的定義](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html)、[API Gateway 的指標與維度](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html)

</Quiz>

<Quiz
  qnum={3}
  total={24}
  question="訂票 API 的 12 個路徑都由同一個 Lambda 函式處理，日誌以 JSON 格式寫入 CloudWatch Logs，欄位包含 level、route 與 durationMs。警報顯示過去 30 分鐘的錯誤數升高，值班的開發者想先知道哪些路徑的錯誤最多，再決定往哪裡查。在 Logs Insights 應該先執行哪個查詢？"
  options={[
    'filter level = \'ERROR\' | stats max(durationMs) by bin(5m)',
    'filter level = \'ERROR\' | sort @timestamp desc | limit 50',
    'filter level = \'ERROR\' | stats count(*) by route',
    'filter level = \'ERROR\' | stats count(*) by bin(5m)',
  ]}
  answer={2}>

**正解：C**

`filter` 先留下錯誤的日誌，`stats count(*) by route` 再依**路徑**計算筆數，錯誤集中在哪些路徑就一目了然。寫查詢時，**分組的欄位**要對應想回答的問題，這裡問的是路徑，不是時間。

- **依時段取最長時間**：它列出每 5 分鐘內最慢的錯誤請求，適合懷疑逾時的情況，但沒有各路徑的錯誤數。
- **最新的 50 筆**：它只列出最新的 50 筆錯誤日誌，適合查看細節，但不會統計各路徑的錯誤數。
- **依時段計數**：它列出每 5 分鐘的錯誤數，適合找出錯誤從何時開始，但看不出是哪些路徑。

官方文件：[Logs Insights 查詢語法](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html)、[以 Logs Insights 分析日誌資料](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html)

</Quiz>

<Quiz
  qnum={4}
  total={24}
  question="一個 Node.js 的 Lambda 函式將日誌格式設為 JSON，日誌群組的保留期為 90 天。這個日誌群組的費用中，90% 是日誌擷取，儲存只占 10%。抽查發現大部分內容是程式以 console.info 輸出的訊息，但值班人員只看 WARN 與 ERROR。團隊想在不修改程式碼的情況下降低費用，哪個做法最有效？"
  options={[
    '將日誌群組的保留期縮短為 7 天',
    '將函式的系統日誌等級設為 WARN',
    '每天將日誌匯出到 S3，並從日誌群組刪除',
    '將函式的應用程式日誌等級設為 WARN',
  ]}
  answer={3}>

**正解：D**

擷取費依寫入 CloudWatch Logs 的**資料量**計算，所以要減少送出的日誌。將**應用程式日誌等級**設為 WARN 後，Lambda 不再送出 DEBUG 與 INFO 訊息，WARN 與 ERROR 照常保留。

- **縮短保留期**：這只影響儲存費，最多省下 10%，占 90% 的擷取費不變。
- **系統日誌等級**：它只影響 Lambda 平台自己的紀錄，例如每次叫用的開始與結束，程式輸出的 INFO 訊息照樣會送出。
- **匯出到 S3**：日誌要先寫入日誌群組才能匯出，擷取費照付，減少的只有占 10% 的儲存費。

官方文件：[搭配 CloudWatch Logs 使用 Lambda 日誌](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs.html)

</Quiz>

<Quiz
  qnum={5}
  total={24}
  question="某帳號的 CloudTrail 只有一個追蹤，一年前建立，只記錄所有 S3 貯體的寫入類資料事件，日誌檔一直保留在 S3。稽核人員只能使用 CloudTrail 的資料。下列哪兩項操作，現在還查得到是誰執行的？（選兩項）"
  options={[
    '四個月前，刪除 DynamoDB 資料表',
    '昨天，下載 S3 貯體中的物件',
    '四個月前，刪除 S3 貯體中的物件',
    '上週，修改安全群組的輸入規則',
    '昨天，叫用一個 Lambda 函式',
  ]}
  answer={[2, 3]}>

**正解：C、D**

**管理事件**會自動出現在事件歷史記錄，保留 90 天，不需要追蹤，所以上週修改安全群組查得到。**資料事件**預設不記錄；這個追蹤從一年前開始記錄 S3 的寫入類事件，所以四個月前刪除物件也查得到。

- **刪除 DynamoDB 資料表**：刪除資料表是管理事件，這個追蹤沒有記錄，而事件歷史記錄只保留 90 天。
- **下載 S3 物件**：下載物件（GetObject）是讀取類的資料事件，而這個追蹤只記錄寫入類。
- **叫用 Lambda 函式**：叫用函式（Invoke）是 Lambda 的資料事件，預設不記錄，而這個追蹤只涵蓋 S3。

官方文件：[記錄資料事件](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html)、[使用 CloudTrail 事件歷史記錄](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html)

</Quiz>

<Quiz
  qnum={6}
  total={24}
  question="旅遊網站的報價 API 平均要 1.3 秒才回應。X-Ray 追蹤的時間軸顯示，Lambda 函式沒有 Initialization 子區段，並依序呼叫三個外部 API：先以城市名稱取得地區代碼（700 毫秒），再以代碼查詢航班（250 毫秒），最後以航班查詢票價（250 毫秒），其餘處理約 100 毫秒。使用者查詢的城市約有 50 個，地區代碼很少變動，航班與票價則隨時更新。哪一項調整最能縮短回應時間？"
  options={[
    '為函式設定佈建並行',
    '快取最慢的外部 API 的回應',
    '將函式的記憶體加倍',
    '在函式中同時發出各個外部呼叫',
  ]}
  answer={1}>

**正解：B**

取得地區代碼是**最慢的一步**，結果很少變動，查詢的城市也只有約 50 個，適合**快取**。命中快取時可以省下約 700 毫秒，回應時間約為 250 + 250 + 100 = 600 毫秒。

- **佈建並行**：它解決的是冷啟動，而追蹤中沒有 Initialization 子區段，表示這些請求沒有花時間初始化。
- **記憶體加倍**：更多記憶體會帶來更多 CPU，但函式大部分時間在等待外部 API，受影響的只有約 100 毫秒的處理。
- **同時發出呼叫**：查詢航班要用取得的地區代碼，查詢票價又要用查到的航班，所以這些呼叫必須依序發出。三個呼叫互不相依時，它的效果很好。

官方文件：[X-Ray 的概念](https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html)、[AWS Lambda 最佳實務](https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html)

</Quiz>

<Quiz
  qnum={7}
  total={24}
  question="某保險試算服務以 X-Ray SDK 記錄追蹤。開發者依服務名稱與回應時間，已經能找到慢的追蹤，但打開後看不到當時送給定價引擎的條件。這些條件是一份約 10 KB、多層巢狀的 JSON，每次試算都不同。團隊希望在追蹤的細節中就能看到完整內容。哪個做法最合適？"
  options={[
    '在程式的子區段加入 metadata',
    '在程式的子區段加入 annotation',
    '建立 X-Ray 群組並設定篩選運算式',
    '新增取樣規則並提高固定比率',
  ]}
  answer={0}>

**正解：A**

**metadata** 可以存放任何型別的資料，包括巢狀的 JSON 物件，在追蹤的細節中看得到，但不會被**索引**。開發者已經能用其他條件找到追蹤，不需要依這份內容篩選，所以 metadata 就足夠。

- **annotation**：它的值只能是簡短的字串、數字或布林值，放不下約 10 KB 的巢狀 JSON。要依顧客等級這類簡單的值篩選追蹤時，適合用它。
- **X-Ray 群組**：群組依篩選運算式歸類已有的追蹤，不會把試算條件加進追蹤。
- **取樣規則**：這會留下更多追蹤，但每筆追蹤裡仍然沒有試算條件。

官方文件：[以 X-Ray SDK 加入 annotation 與 metadata](https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-nodejs-segment.html)、[X-Ray 的概念](https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html)

</Quiz>

<Quiz
  qnum={8}
  total={24}
  question="一支以 Python 撰寫的 Lambda 函式已開啟 X-Ray 主動追蹤，追蹤中看得到函式本身的執行時間，卻看不到它對 DynamoDB 與 Amazon S3 的每次呼叫花了多久。程式碼由外部廠商交付，團隊不能修改，但可以調整函式的設定。團隊想在追蹤中看到這些下游呼叫的時間，哪個做法最合適？"
  options={[
    '加入 ADOT 的 Lambda 層，並設定 AWS_LAMBDA_EXEC_WRAPPER 環境變數',
    '啟用 CloudWatch Lambda Insights，並加入它的擴充功能層',
    '新增 X-Ray 取樣規則，並將這支函式的固定比率設為 100%',
    '將 X-Ray SDK 加入部署套件，並在程式中包裝 AWS SDK 用戶端',
  ]}
  answer={0}>

**正解：A**

主動追蹤只記錄函式本身的執行，下游呼叫要經過**檢測（instrumentation）** 才會成為追蹤中的子區段。**ADOT 層**透過包裝指令碼，在函式啟動時自動檢測 AWS SDK，只需要更改函式的設定。

- **Lambda Insights**：它收集每次叫用的 CPU、記憶體與網路等系統指標，不會在追蹤中加入個別的下游呼叫。
- **取樣規則**：它會讓更多請求被追蹤，但每筆追蹤的內容不變，仍然沒有下游呼叫的時間。
- **X-Ray SDK**：這要修改程式碼並重新封裝，而團隊不能更動廠商交付的程式。X-Ray SDK 也已進入維護階段。

官方文件：[在 Lambda 使用 AWS X-Ray](https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html)、[CloudWatch 與 OpenTelemetry](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OpenTelemetry-Sections.html)

</Quiz>

<Quiz
  qnum={9}
  total={24}
  question="運費查詢 API 以 API Gateway REST API 同步叫用 Lambda 函式，整合逾時為預設的 29 秒，函式逾時為 60 秒。函式每次呼叫物流商的 API 最多等 5 秒；失敗後以指數退避加抖動重試，第一次重試前最多等 1 秒，之後每次的等待上限加倍，最長 8 秒。其他處理共需 1 秒。若物流商一直沒有回應，函式必須在整合逾時前自行傳回錯誤，總嘗試次數（含第一次）最多可以設為幾次？"
  options={[
    '3 次',
    '4 次',
    '5 次',
    '6 次',
  ]}
  answer={1}>

**正解：B**

最壞的情況是每次呼叫都等滿 5 秒，每次等待也都用到上限。4 次嘗試需要 4 × 5 + (1 + 2 + 4) + 1 = 28 秒，還在 29 秒內；5 次需要 5 × 5 + (1 + 2 + 4 + 8) + 1 = 41 秒。**抖動**會錯開各用戶端的重試時間，但估算**最長時間**時要用等待的上限。

- **3 次**：這是在最後一次嘗試之後多算了一次等待：4 次會變成 20 + 15 + 1 = 36 秒，於是少設了一次。
- **5 次**：這只算了呼叫與其他處理的 5 × 5 + 1 = 26 秒，漏掉各次嘗試之間最多 15 秒的等待。
- **6 次**：這只算了等待與其他處理的 (1 + 2 + 4 + 8 + 8) + 1 = 24 秒，漏掉每次呼叫最多 5 秒的時間。

官方文件：[Amazon API Gateway 的配額](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html)、[AWS 的錯誤重試與指數退避](https://docs.aws.amazon.com/general/latest/gr/api-retries.html)

</Quiz>

<Quiz
  qnum={10}
  total={24}
  question="某氣象 API 以 API Gateway REST API 對外提供。一家合作夥伴的 API 金鑰屬於一個使用方案，設定為每秒 50 個請求、突增 100 個、每月 300,000 個請求。這家夥伴每天約送出 15,000 個請求，本月前 20 天都正常；從第 21 天起，每個請求都收到 HTTP 429，連半夜每分鐘只送 1 個請求時也一樣。哪個做法能讓這家夥伴在本月恢復呼叫？"
  options={[
    '提高使用方案的每月請求配額',
    '提高使用方案的每秒速率與突增上限',
    '提高 API 階段的預設節流上限',
    '在夥伴的用戶端加入指數退避與抖動',
  ]}
  answer={0}>

**正解：A**

夥伴前 20 天送出約 15,000 × 20 = 300,000 個請求，用完了使用方案的**每月配額**。API Gateway 在**節流**與**配額用完**時都回應 429；前者稍後再送就能成功，後者要等下個月重新計算，或由 API 的擁有者提高配額。

- **速率與突增上限**：每分鐘 1 個請求遠低於每秒 50 個，卻仍被拒絕，所以擋下請求的不是速率。
- **階段節流上限**：它限制的是這個階段每秒的請求數與突增，而夥伴在流量極低時仍被拒絕。
- **指數退避與抖動**：退避重試能度過短暫的節流；但每月配額已經用完，本月再送的請求仍會收到 429。

官方文件：[REST API 的使用方案與 API 金鑰](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html)、[API Gateway 的閘道回應類型](https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html)

</Quiz>

<Quiz
  qnum={11}
  total={24}
  question="付款單經由 SQS 標準佇列送到一個 Lambda 函式。函式呼叫金流商的 API 扣款，再把傳回的交易序號寫入資料庫。偶爾扣款已經成功，函式卻在寫入資料庫前逾時；訊息重新出現後，客戶又被扣了一次。金流商的 API 接受冪等鍵：以同一個鍵再次送出請求時不會重複扣款，並傳回第一次的結果。團隊希望重試時不會重複扣款，交易序號最後也會寫入資料庫。哪個做法最合適？"
  options={[
    '扣款前以條件式寫入記錄付款單號，已存在就略過',
    '以 Lambda 請求 ID 作為冪等鍵，附在每次扣款請求中',
    '以付款單號作為冪等鍵，附在每次扣款請求中',
    '扣款後在資料表記錄付款單號，每次扣款前先查詢',
  ]}
  answer={2}>

**正解：C**

扣款發生在外部系統，無法和自己的資料庫寫入包在同一個交易裡。把每次重試都相同的業務編號當成**冪等鍵**傳給金流商，重試就會得到第一次的扣款結果，函式可以接著寫入交易序號。

- **扣款前先記錄**：扣款成功後逾時的付款單已經有記錄，重試時會被略過，交易序號就不會寫入資料庫。
- **Lambda 請求 ID**：訊息重新出現時是一次新的叫用，請求 ID 已經不同，金流商會當成另一筆付款。
- **扣款後再記錄**：函式若在扣款成功與寫入記錄之間逾時，重試時查不到記錄，仍會再扣一次。

官方文件：[Lambda 的錯誤處理與自動重試](https://docs.aws.amazon.com/lambda/latest/dg/invocation-retries.html)、[以 Lambda 處理 SQS 訊息](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html)

</Quiz>

<Quiz
  qnum={12}
  total={24}
  question="開發者改寫了一個以 SQS 標準佇列為事件來源的 Lambda 函式：逐則處理訊息並攔下例外，最後在回應的 batchItemFailures 中列出失敗訊息的 ID。每批最多 10 則訊息，佇列設有死信佇列。部署之後，整批都成功時一切正常；只要有一則失敗，同一批的所有訊息就會再次出現，重複處理好幾次，有些已經處理成功的訊息最後也進了死信佇列。函式每次都在數秒內正常結束。最可能的原因是什麼？"
  options={[
    '佇列重新驅動政策的 maxReceiveCount 設為 1',
    '佇列的可見性逾時設得比函式的逾時短',
    '回應中 itemIdentifier 的欄位名稱拼寫錯誤',
    '事件來源映射沒有啟用 ReportBatchItemFailures',
  ]}
  answer={2}>

**正解：C**

函式正常結束，訊息卻再次出現，表示 Lambda 讀取了回應中的失敗清單，也就是 **ReportBatchItemFailures** 已經啟用。清單中的 `itemIdentifier` 欄位名稱拼錯時，Lambda 無法判斷是哪一則失敗，會把**整批視為失敗**，已經成功的訊息也會一起重來。整批成功時清單是空的，所以一切正常。

- **maxReceiveCount 為 1**：這樣訊息失敗一次之後就會移到死信佇列，不會重複處理好幾次。
- **可見性逾時太短**：這會讓還在處理的訊息提早重新出現，與批次中有沒有失敗的訊息無關；這裡的函式數秒就結束，整批成功時也一切正常。
- **沒有啟用 ReportBatchItemFailures**：沒有啟用時，Lambda 會忽略回應中的清單；函式正常結束，整批訊息都會從佇列刪除，不會再次出現。

官方文件：[處理 SQS 事件來源的錯誤](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html)

</Quiz>

<Quiz
  qnum={13}
  total={24}
  question="某發票函式由 EventBridge 規則以非同步方式叫用。少數事件在重試兩次後仍然失敗，就此消失。團隊希望失敗的事件送到 SQS 佇列，而且同一則訊息裡要有原始事件、錯誤類型與堆疊追蹤，方便分析後重送；處理成功的事件不能出現在佇列中。哪個設定最合適？"
  options={[
    '在規則的目標設定死信佇列，指向 SQS 佇列',
    '在函式設定死信佇列，指向 SQS 佇列',
    '在事件匯流排建立封存，重播到 SQS 佇列',
    '在函式設定失敗目的地，指向 SQS 佇列',
  ]}
  answer={3}>

**正解：D**

非同步叫用的**失敗目的地**會收到一份 JSON 記錄，包含原始事件（`requestPayload`）與函式傳回的錯誤（`responsePayload`），例如錯誤類型、訊息與堆疊追蹤。處理成功的事件不會送到這裡。

- **規則目標的死信佇列**：它收集的是 EventBridge 無法送達的事件；這裡的事件已經送到函式，是函式執行失敗。
- **函式的死信佇列**：訊息內容是原始事件，屬性中只有請求 ID、錯誤代碼與部分錯誤訊息，沒有堆疊追蹤。
- **封存與重播**：重播會送出該時段的所有事件，包含處理成功的，訊息中也沒有錯誤資訊。

官方文件：[保留 Lambda 非同步叫用的記錄](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html)

</Quiz>

<Quiz
  qnum={14}
  total={24}
  question="某 Step Functions 工作流程以 Task 狀態叫用 Lambda 函式，為訂單建立託運單。地址格式錯誤時，函式擲出 InvalidAddress；物流商暫時忙碌時，函式擲出 CarrierBusy。地址錯誤不可重試，要直接轉到人工處理狀態；物流商忙碌時最多重試 4 次，間隔逐次拉長，仍然失敗也要轉到人工處理狀態。這個 Task 狀態應該加入哪些設定？（選兩項）"
  options={[
    '在 Retry 比對 CarrierBusy，MaxAttempts 為 4，BackoffRate 為 2',
    '在 Retry 比對 States.Timeout，MaxAttempts 為 4，BackoffRate 為 2',
    '在 Retry 比對 States.ALL，MaxAttempts 為 4，BackoffRate 為 2',
    '在 Catch 比對 InvalidAddress，並將 Next 指向人工處理狀態',
    '在 Catch 比對 States.ALL，並將 Next 指向人工處理狀態',
  ]}
  answer={[0, 4]}>

**正解：A、E**

Retry 只列出**暫時性錯誤**：CarrierBusy 最多重試 4 次，退避倍率讓間隔逐次拉長。**Catch** 比對 `States.ALL`，可以接住兩種情況：不重試的 InvalidAddress，以及重試用盡的 CarrierBusy。Step Functions 會先套用 Retry，再套用 Catch。

- **Retry 比對 States.Timeout**：它比對的是狀態執行逾時，函式擲出 CarrierBusy 時不會重試。
- **Retry 比對 States.ALL**：States.ALL 也包含 InvalidAddress，地址錯誤會先重試 4 次，違反不可重試的要求。
- **Catch 比對 InvalidAddress**：重試用盡後的錯誤名稱是 CarrierBusy，這條規則比對不到，整個執行會失敗。

官方文件：[Step Functions 工作流程的錯誤處理](https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html)

</Quiz>

<Quiz
  qnum={15}
  total={24}
  question="維運人員檢查一個記憶體設為 512 MB 的 Lambda 函式，它每次叫用都會處理一個約 80 MB 的檔案。在同一個日誌串流中，連續五次叫用的 REPORT 記錄顯示 Max Memory Used 為 160、245、330、415、500 MB，下一次叫用就因記憶體不足而中止。換成新的執行環境後，數字又從 160 MB 開始，以相同的幅度增加。哪個做法能解決根本原因？"
  options={[
    '將存放檔案內容的變數，從全域範圍移到 handler 內',
    '將建立 SDK 用戶端的程式，從 handler 內移到全域範圍',
    '將函式的記憶體設定，從 512 MB 提高到 1,024 MB',
    '將函式的暫存空間設定，從 512 MB 提高到 1,024 MB',
  ]}
  answer={0}>

**正解：A**

同一個**執行環境**會重複使用，全域變數的內容在叫用之間會保留。用量每次增加約 85 MB，接近一個檔案的大小，換了環境又從頭開始，代表程式把每次讀入的檔案內容留在**全域變數**裡。改在 handler 內宣告後，叫用結束時就能釋放。

- **在全域建立用戶端**：這能省下重複建立用戶端的時間，但累積的檔案內容仍留在記憶體中。
- **提高記憶體**：用量每次增加約 85 MB，1,024 MB 只能多撐幾次：第 11 次約 1,010 MB，第 12 次又會不足。
- **提高暫存空間**：這是 `/tmp` 的容量，與記憶體分開設定；記錄顯示用盡的是記憶體。

官方文件：[Lambda 執行環境](https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html)、[設定 Lambda 函式的記憶體](https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html)

</Quiz>

<Quiz
  qnum={16}
  total={24}
  question="安裝在 EC2 上的 PostgreSQL 最多接受 500 條連線，尖峰時開始拒絕新的連線。連線都來自一個 Lambda 函式：它在 handler 外建立連線池，固定開啟 10 條連線，每次叫用依序執行三個查詢，尖峰時有 80 個執行環境同時運作。尖峰的請求都必須處理，資料庫主機也無法升級。哪個做法最合適？"
  options={[
    '將這支函式的保留並行設定為 50 個',
    '將每個連線池的連線數調整為 1 條',
    '在函式與資料庫之間加入 RDS Proxy',
    '將建立連線池的程式移到 handler 內',
  ]}
  answer={1}>

**正解：B**

在預設的並行模式下，一個 Lambda **執行環境**一次只處理一個請求，查詢又是依序執行，所以 1 條連線就夠用。連線總數會從 80 × 10 = 800 條降到 80 × 1 = 80 條，低於 500 條的上限，也保留**連線重用**的好處。

- **保留並行 50**：連線會降到 50 × 10 = 500 條，但超過 50 個並行的請求會被節流，而尖峰的請求都必須處理。
- **RDS Proxy**：它支援的是 Amazon RDS 與 Aurora 資料庫，不能代理安裝在 EC2 上的 PostgreSQL。
- **在 handler 內建立連線池**：每次叫用仍會開啟 10 條連線，80 個同時執行還是 800 條，而且每次都要花時間重新建立。

官方文件：[了解 Lambda 函式的擴展](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html)、[Amazon RDS Proxy](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html)

</Quiz>

<Quiz
  qnum={17}
  total={24}
  question="一支以 Java 撰寫的 Lambda 函式掛載 Amazon EFS 讀取字典檔，API Gateway 的整合目前直接叫用 $LATEST。新的執行環境要花 7 秒初始化，上班時段約有 30 個並行請求，每天早上都有使用者抱怨很慢。團隊可以接受上班時段有固定費用，希望這段時間的請求不必等待初始化，並繼續使用 EFS。應該採取哪些做法？（選兩項）"
  options={[
    '為函式設定高於平常用量的保留並行',
    '讓 API Gateway 的整合指向函式的別名',
    '為函式建立別名，並在別名上設定佈建並行',
    '為函式啟用 SnapStart，並發布新的版本',
    '以排程規則每 5 分鐘叫用這支函式一次',
  ]}
  answer={[1, 2]}>

**正解：B、C**

**佈建並行**會預先完成執行環境的初始化。它要設定在函式的**版本或別名**上，不能設定在 `$LATEST`；API Gateway 的整合也要指向同一個別名，請求才會用到這些環境。

- **保留並行**：它為函式保留一部分並行額度，執行環境仍在請求到達時才開始初始化。
- **SnapStart**：它不支援掛載 EFS 的函式，而這支函式要繼續使用 EFS。
- **定期叫用**：一次叫用通常只讓一個執行環境保持可用，其他並行的請求仍要等待初始化。

官方文件：[設定佈建並行](https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html)、[Lambda SnapStart](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html)

</Quiz>

<Quiz
  qnum={18}
  total={24}
  question="某購物網站把商品資料快取在 ElastiCache for Valkey。排程每天 08:00 一次載入 20,000 個商品，每個鍵的 TTL 都是 1 小時；鍵過期後，下一個讀取該商品的請求會從資料庫重新載入。從 09:00 起，大約每隔一小時，資料庫的 CPU 就從 20% 衝到 95%，幾分鐘後恢復正常。商品資料最多只能落後 1 小時，團隊也不想增加資源。哪個做法最合適？"
  options={[
    '更新資料庫時同步寫入快取，TTL 維持 1 小時',
    '為 Valkey 叢集的每個分片各增加一個讀取用的複本節點',
    '將每個鍵的 TTL 改為 30 到 60 分鐘之間的隨機值',
    '將每個鍵的 TTL 從 1 小時統一延長為 4 小時',
  ]}
  answer={2}>

**正解：C**

20,000 個鍵在同一時間寫入，TTL 又相同，所以會同時過期，大量請求一起回到資料庫。為 TTL 加上**隨機差異（jitter）**，過期時間就會分散；上限仍是 60 分鐘，符合資料最多落後 1 小時的要求。

- **同步寫入快取**：只有被更新的商品會重新計算 TTL，其餘的鍵仍會同時過期，尖峰不會消失。
- **增加複本節點**：過期的鍵在複本上也讀不到，請求還是會回到資料庫，而且這會增加資源。
- **延長 TTL**：商品資料可能落後 4 小時，超過 1 小時的限制；所有鍵仍會一起過期。

官方文件：[ElastiCache 的快取策略](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)

</Quiz>

<Quiz
  qnum={19}
  total={24}
  question="某連鎖店的 DynamoDB 資料表存放 400 家門市的設定，每個項目約 500 bytes，分區鍵是 storeId，沒有排序鍵。排程函式每小時讀取一次所有門市的設定，可以接受最終一致性讀取。團隊不想更改資料表的設計，希望消耗的讀取容量最少。哪個做法最合適？"
  options={[
    '建立 GSI，再以 Query 讀取所有項目',
    '以平行的 GetItem 讀取每個項目',
    '以多次 BatchGetItem 讀取所有項目',
    '以 Scan 操作讀取整張資料表的項目',
  ]}
  answer={3}>

**正解：D**

Scan 把讀到的資料**加總後**再以 4 KB 為單位進位：400 × 500 bytes 約 195 KB，進位後是 49 個單位，最終一致性讀取只用 49 × 0.5 = 24.5 RCU，也在單次請求 1 MB 的上限內。每次都需要**整張小表**的資料時，Scan 不會讀到多餘的項目。

- **GSI 與 Query**：所有項目要先加上相同值的屬性，一次 Query 才讀得完；這會更改資料表的設計，也增加索引的寫入與儲存成本。
- **平行的 GetItem**：平行讀取能縮短時間，但每個項目仍各用 0.5 RCU，總共需要 200 RCU。
- **BatchGetItem**：每個項目分別進位到 4 KB，各用 0.5 RCU，400 個項目共需 200 RCU。

官方文件：[讀取操作的容量單位用量](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html)、[掃描 DynamoDB 資料表](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html)

</Quiz>

<Quiz
  qnum={20}
  total={24}
  question="報表函式部署在 VPC 的私有子網路，經由 S3 Gateway 端點讀取同帳號貯體中的物件，每次都收到 AccessDenied。開發者在自己的電腦上承擔同一個執行角色，用相同的程式讀取同一個物件，卻能成功。最可能是哪個設定造成的？"
  options={[
    '組織的服務控制政策，沒有允許這個帳號讀取 S3',
    '執行角色的身分政策，沒有允許讀取這個貯體',
    '貯體的 KMS 金鑰政策，沒有允許執行角色解密',
    'Gateway 端點的端點政策，沒有允許存取這個貯體',
  ]}
  answer={3}>

**正解：D**

兩次請求的角色、物件與程式都相同，差別只在**網路路徑**。函式的請求會經過 Gateway 端點，要另外通過**端點政策**的檢查；開發者的電腦不經過這個端點，所以不受它限制。

- **服務控制政策（SCP）**：它限制這個帳號中的角色，從電腦以同一個角色讀取時也會被拒絕。
- **執行角色的身分政策**：開發者承擔的是同一個角色，而且讀取成功，代表角色本身有讀取權限。
- **KMS 金鑰政策**：如果角色不能解密，從電腦讀取同一個物件時也會失敗。

官方文件：[Amazon S3 的 Gateway 端點](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html)、[Gateway 端點](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html)

</Quiz>

<Quiz
  qnum={21}
  total={24}
  question="網站的 ALB 存取日誌只存放在 S3。客戶反映上個月 12 日下午曾出現 502 錯誤，開發人員要找出是哪些網址，以及請求當時送到哪一台目標主機。團隊一年只會這樣查幾次。哪個做法最合適？"
  options={[
    '在 Amazon Athena 為日誌建立資料表，再以 SQL 篩選',
    '在 Amazon OpenSearch Service 建立網域，匯入日誌後搜尋',
    '在 AWS CloudTrail 開啟事件歷史記錄，再以時間篩選',
    '在 CloudWatch Logs Insights 選擇日誌群組，再以查詢篩選',
  ]}
  answer={0}>

**正解：A**

**Athena** 可以直接用 SQL 查詢 S3 裡的日誌檔。先依 ALB 日誌的格式建立資料表，再篩選時間和狀態碼即可。它依**每次查詢掃描的資料量**計費，平常沒有伺服器要維護，也不必付伺服器的費用。

- **OpenSearch Service**：做得到，但要先匯入日誌，網域也會持續計費。每天都要搜尋日誌時才划算。
- **CloudTrail 事件歷史記錄**：它記錄誰對 AWS 資源做了什麼操作，不包含訪客對網站的請求和回應。
- **CloudWatch Logs Insights**：它查詢的是 CloudWatch Logs 裡的日誌群組，這些存取日誌只存放在 S3。

官方文件：[以 Athena 查詢 Application Load Balancer 日誌](https://docs.aws.amazon.com/athena/latest/ug/application-load-balancer-logs.html)

</Quiz>

<Quiz
  qnum={22}
  total={24}
  question="開發人員要臨時查一筆訂單，資料在私有子網路的 RDS for PostgreSQL 裡。這個 VPC 沒有任何 EC2 執行個體，團隊不想為了一次查詢建立主機或 VPN。她已經登入 AWS 管理主控台，也有權限調整資料庫的安全群組。哪個做法最快？"
  options={[
    '以 Systems Manager Session Manager 轉送連接埠，並從自己的電腦執行 psql',
    '以公有子網路的堡壘主機連線，並從主機執行 psql',
    '以 AWS CloudShell 建立 VPC 環境，並從中執行 psql',
    '以 AWS Client VPN 連進 VPC，並從自己的電腦執行 psql',
  ]}
  answer={2}>

**正解：C**

**CloudShell** 可以在指定的 VPC 和子網路裡啟動，等於在 VPC 內開了一個終端機，而且已經安裝 `psql`。資料庫的安全群組允許 CloudShell 環境的安全群組連入 5432 連接埠，就能直接查詢，用完也沒有主機要維護。

- **Session Manager 連接埠轉送**：轉送時要經過一台裝有 SSM Agent 的執行個體，這個 VPC 裡沒有，團隊也不想建立。VPC 裡已經有受管的執行個體時才適合。
- **堡壘主機**：團隊要建立並維護一台主機，還要保管登入用的金鑰。
- **Client VPN**：要先準備憑證、端點和授權規則，只為了一次查詢並不划算。很多人每天都要連進 VPC 時才適合。

官方文件：[在 VPC 中使用 AWS CloudShell](https://docs.aws.amazon.com/cloudshell/latest/userguide/using-cshell-in-vpc.html)、[CloudShell 預先安裝的軟體](https://docs.aws.amazon.com/cloudshell/latest/userguide/vm-specs.html)

</Quiz>

<Quiz
  qnum={23}
  total={24}
  question="文件網站以生命週期規則，把滿一年的合約轉到 S3 Glacier Flexible Retrieval。現在使用者下載舊合約時，GetObject 會回傳 InvalidObjectState 錯誤。使用者可以等幾小時再下載，應用程式應該如何修改？"
  options={[
    '延長預先簽章網址的有效時間，請使用者稍後再下載',
    '以指數退避重試 GetObject，成功後通知使用者',
    '以 Range 標頭分段呼叫 GetObject，再合併各段內容',
    '呼叫 RestoreObject，收到還原完成的事件後通知使用者',
  ]}
  answer={3}>

**正解：D**

封存在 Glacier Flexible Retrieval 的物件不能直接讀取，要先用 **RestoreObject** 還原出一份暫時的複本，標準還原通常要 3 到 5 小時。還原完成時 S3 會送出 **`s3:ObjectRestore:Completed`** 事件，應用程式收到後再通知使用者下載。

- **延長預先簽章網址**：網址的有效時間和封存狀態無關。沒有提出還原請求，等再久也讀不到物件。
- **指數退避重試**：這不是暫時性的錯誤。提出還原請求之前，重試多少次都會失敗。
- **Range 分段讀取**：分段讀取可以加快大型物件的下載，但封存中的物件連其中一小段也無法讀取。

官方文件：[還原封存的物件](https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects.html)

</Quiz>

<Quiz
  qnum={24}
  total={24}
  question="申請系統把使用者上傳的附件存放在 EC2 執行個體的 EBS 磁碟區。流量增加後，團隊改用 ALB 加上四台相同的執行個體。之後使用者打開剛上傳的附件，有時會顯示找不到檔案，審核人員也常常打不開。應該如何修正？"
  options={[
    '將 ALB 目標群組改為啟用黏性工作階段',
    '將附件改存到 Amazon S3，由各執行個體讀取',
    '將 EBS 磁碟區改為每小時建立快照，並還原到各執行個體',
    '將 EBS 磁碟區改為 io2，並提高佈建的 IOPS',
  ]}
  answer={1}>

**正解：B**

每台執行個體都有自己的 EBS 磁碟區，附件只存在處理上傳的那一台，請求分到其他執行個體時就找不到。把附件放到所有執行個體都能讀取的**共用儲存（S3）**，結果就和請求分到哪一台無關。

- **黏性工作階段**：它只讓同一位使用者固定連到同一台，審核人員仍可能連到其他執行個體。那台執行個體被替換後，附件就讀不到了。
- **每小時的快照**：新附件要等到下一次還原才會出現在其他執行個體，還原也會蓋掉那台執行個體自己收到的檔案。
- **提高 EBS 效能**：問題不在速度。檔案根本不在那一台的磁碟上，讀得再快也找不到。

官方文件：[Amazon EBS 磁碟區](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html)、[什麼是 Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html)

</Quiz>

完成 Domain 4！DVA 四大領域都讀完了，接著做綜合模擬考檢驗實力。
