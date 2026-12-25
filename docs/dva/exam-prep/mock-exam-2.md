---
sidebar_position: 3
title: DVA 綜合模擬考 B 卷（65 題）
---

# DVA-C03 綜合模擬考 B 卷（65 題）

這是第二份對齊真實考試規模的完整模擬卷（B 卷）：65 題，涵蓋官方四大領域，以開發者視角出題。建議限時 130 分鐘（約 2 分鐘/題）模擬真實節奏，先全部做完再對答案。所有題目皆為原創、仿官方 DVA-C03 情境式風格（情境式題幹＋限定詞＋含複選），非真實考題，與第一份模擬卷不重複、盡量換不同情境角度。題目依官方四領域權重分區配置，其中含數題複選（Choose TWO），題幹會標明「選兩項」，請選滿不多不少。按上方「**開始作答**」會開始計時，全部做完後按「**交卷**」即顯示分數與各領域答對率；交卷後每題展開詳解「為何對、其他為何錯」，並可切換「只看答錯的題」複習。

<ExamMode time={130} pass={72} domains={[
  {name: '領域一 用 AWS 服務開發', from: 1, to: 20},
  {name: '領域二 安全', from: 21, to: 37},
  {name: '領域三 測試與部署', from: 38, to: 51},
  {name: '領域四 疑難排解與最佳化', from: 52, to: 65},
]}>

## 第一部分 · 用 AWS 服務開發（第 1–20 題）

<Quiz
  qnum={1}
  total={65}
  question="尖峰時，票務平台的一支 Lambda 函式同時有 400 個執行環境，合計每秒處理 2,000 次叫用。函式把一個 Parameter Store 參數快取在全域變數，TTL 到期後的下一次叫用才會重新呼叫 GetParameter，各環境重新呼叫的時間平均分散。這支函式每秒最多只能呼叫 GetParameter 40 次，而參數變更後要盡快生效。TTL 最短可以設為幾秒？"
  options={[
    '1 秒',
    '5 秒',
    '10 秒',
    '50 秒',
  ]}
  answer={2}>

**正解：C**

全域變數的快取**屬於各自的執行環境**，每個環境在一個 TTL 內呼叫一次 GetParameter。TTL 為 T 秒時，400 個環境每秒共呼叫 400 ÷ T 次；要不超過 40 次，T 至少是 400 ÷ 40 = **10 秒**。叫用次數不影響結果，因為 TTL 內的叫用都讀取快取。

- **1 秒**：這假設所有執行環境共用一份快取。實際上每個環境各有一份，TTL 為 1 秒時，每秒會產生 400 次呼叫。
- **5 秒**：這是 2,000 ÷ 400 的結果，代表每個環境每秒的叫用次數。TTL 為 5 秒時，每秒會有 400 ÷ 5 = 80 次呼叫，超過上限。
- **50 秒**：這是 2,000 ÷ 40 的結果，把每次叫用都當成一次 GetParameter 呼叫。它不會超過上限，但參數變更要更久才會生效。

官方文件：[Lambda 執行環境的生命週期](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html)、[Parameter Store 的吞吐量](https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-throughput.html)

</Quiz>

<Quiz
  qnum={2}
  total={65}
  question="系統會把結案的訂單寫入一張新的 DynamoDB 歷史資料表，之後訂單的內容與狀態（已送達、已退貨或已取消）都不再變更。客服頁面要列出某位顧客在指定日期範圍內、屬於某一種狀態的訂單，只能讀取符合條件的項目，而且剛寫入的訂單必須立刻查得到。對帳程式則會以 orderId 查詢單筆訂單，晚幾秒查到可以接受。下列選項依序列出分區鍵與排序鍵，哪個設計符合這些需求？"
  options={[
    '主表：orderId；GSI：customerId、createdAt#status',
    '主表：customerId、status#createdAt#orderId；GSI：orderId',
    '主表：customerId、createdAt#orderId；GSI：customerId、status',
    '主表：customerId、orderId；GSI：customerId、status#createdAt',
  ]}
  answer={1}>

**正解：B**

剛寫入就要查得到，代表查詢必須使用**強一致性讀取**；GSI 只支援最終一致性讀取，所以這個查詢要由主表的鍵負責。狀態寫入後不再變更，可以放進主表的排序鍵，以 BETWEEN 只讀取某一種狀態在日期範圍內的訂單。以 orderId 查詢可以晚幾秒，交給 **GSI** 即可。

- **GSI 先依時間排序**：排序鍵先比對時間，日期範圍內所有狀態的訂單都會被讀取；GSI 的最終一致性讀取也可能漏掉剛寫入的訂單。
- **主表只依時間排序**：查詢主表會讀到日期範圍內所有狀態的訂單，查詢 GSI 則會讀到這個狀態在所有日期的訂單，兩者都多讀了不符合的項目。
- **以 GSI 查詢狀態與日期**：GSI 只支援最終一致性讀取，剛寫入的訂單可能查不到。主表與 GSI 都以 customerId 為分區鍵，對帳程式也無法只用 orderId 查詢。

官方文件：[DynamoDB 次要索引](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html)、[DynamoDB 核心元件：主鍵](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html)

</Quiz>

<Quiz
  qnum={3}
  total={65}
  question="影音平台以 Step Functions 標準工作流程處理影片：先提交 AWS Batch 作業轉檔，再由 Lambda 函式發布。轉檔需要 20 分鐘到 3 小時，但目前提交作業後就立刻進入發布步驟，經常找不到檔案。轉檔容器由外部廠商提供，無法修改。發布必須等作業成功後才執行；作業失敗時，則要進入狀態機既有的 Catch 路徑。哪個做法最合適？"
  options={[
    '由 EventBridge 規則監看轉檔結果，並叫用發布函式',
    '將提交作業步驟的整合模式改為 .waitForTaskToken',
    '將提交作業步驟的整合模式改為 .sync',
    '加入 Wait 狀態，等待最長的轉檔時間',
  ]}
  answer={2}>

**正解：C**

使用 **.sync（Run a Job）** 整合模式時，Step Functions 提交作業後會等到作業結束。作業成功才進入下一個狀態；作業失敗時，這個狀態會以錯誤結束，由既有的 Catch 接手。容器不需要任何修改。

- **EventBridge 規則**：發布步驟會離開這個工作流程，作業失敗時也不會進入狀態機既有的 Catch 路徑。
- **.waitForTaskToken**：這個模式會等到有程式帶著任務權杖呼叫 SendTaskSuccess 或 SendTaskFailure；廠商的容器無法修改，不會回報結果，狀態會一直停在等待。
- **Wait 狀態**：20 分鐘就完成的作業也要等 3 小時；Wait 狀態也不會知道作業失敗，工作流程仍會繼續發布。

官方文件：[Step Functions 的服務整合模式](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html)、[以 Step Functions 執行 AWS Batch 作業](https://docs.aws.amazon.com/step-functions/latest/dg/connect-batch.html)

</Quiz>

<Quiz
  qnum={4}
  total={65}
  question="一家連鎖餐廳以 API Gateway REST API 接收 JSON 訂單，並以非代理整合呼叫 Lambda。POST /orders 已啟用本文驗證，也為 application/json 指定了訂單模型，缺少必填欄位的請求會收到 400。開發者發現，店內自助機送出 JSON 時，把 Content-Type 標示為 text/plain，缺少欄位的訂單仍會進入函式。自助機的韌體無法更新，正確的訂單也必須照常處理。應調整哪項設定？"
  options={[
    '在方法請求中，將訂單模型也指定給 $default 內容類型',
    '在整合請求中，新增處理純文字本文的對應範本',
    '在整合請求中，將傳遞行為（passthroughBehavior）設為 NEVER',
    '在方法請求中，將 Content-Type 設為必要標頭並驗證參數',
  ]}
  answer={0}>

**正解：A**

本文驗證只會套用到**有對應模型的內容類型**；找不到對應時，API Gateway 會略過驗證。把訂單模型也指定給 **`$default`** 之後，text/plain 的請求也會依模型檢查，缺少必填欄位就回傳 400，正確的訂單則繼續送往函式。

- **對應範本**：它會轉換本文的格式，但不會依模型檢查必填欄位，缺少欄位的訂單仍會進入函式。
- **傳遞行為 NEVER**：沒有對應範本的 text/plain 請求會一律收到 415，自助機送出的正確訂單也會被拒絕。
- **必要標頭**：參數驗證只檢查標頭是否存在且不是空白，不會檢查它的值；自助機的請求已帶有這個標頭，仍會通過。

官方文件：[API Gateway REST API 的請求驗證](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html)、[REST API 的資料模型與對應範本](https://docs.aws.amazon.com/apigateway/latest/developerguide/models-mappings.html)

</Quiz>

<Quiz
  qnum={5}
  total={65}
  question="外送平台的所有訂單都進入同一個 SQS 標準佇列，由 Lambda 函式透過事件來源映射處理。新規定要求每筆訂單先保留 5 分鐘供顧客取消，之後才能交給函式。訂單來自自家 App，也來自多家合作餐廳的系統；餐廳端呼叫 SendMessage 時沒有指定延遲，程式也無法修改。哪個做法最合適？"
  options={[
    '在事件來源映射中，將批次時段設為 300 秒',
    '在 App 的 SendMessage 呼叫中，將 DelaySeconds 設為 300',
    '在函式中呼叫 ChangeMessageVisibility，將逾時設為 300 秒',
    '在佇列的設定中，將 DelaySeconds 屬性設為 300',
  ]}
  answer={3}>

**正解：D**

佇列的 **DelaySeconds 屬性**會套用到每一則沒有自行指定延遲的新訊息，不論由誰送入。訊息在 300 秒後才會開放接收，函式也才會收到它。傳送端不需要任何修改，所以合作餐廳的訂單也會一起延遲。

- **批次時段**：它是湊滿一批訊息的最長等待時間，不是每則訊息的延遲；批次提早湊滿時，訂單不到 5 分鐘就會交給函式。
- **單則訊息的延遲**：只有 App 送出的訂單會延遲；合作餐廳的程式無法修改，它們的訂單仍會立刻交給函式。
- **在函式中延長可見性逾時**：函式必須先收到訊息，才能呼叫這個 API；訂單仍會立刻交給函式，不符合先保留 5 分鐘的規定。

官方文件：[SendMessage：DelaySeconds 參數](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SendMessage.html)、[SQS 訊息的配額](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html)

</Quiz>

<Quiz
  qnum={6}
  total={65}
  question="開發者把一支 Lambda 函式接在 VPC 的私有子網路，讓它讀取同一個 VPC 內未公開的 RDS 資料庫。新版程式讀取資料後，還要呼叫外部貨運公司的 API，但每次都連線逾時。對方的 API 同時提供 IPv4 與 IPv6 位址，也不限制來源 IP。團隊不希望增加按小時計費的資源。哪個做法最合適？"
  options={[
    '移除函式的 VPC 設定，並改由 Lambda 服務的網路直接連線',
    '讓函式使用 IPv6，並將 IPv6 預設路由指向輸出限定網際網路閘道',
    '在公有子網路建立 NAT 閘道，並將函式子網路的 IPv4 預設路由指向它',
    '將函式改接到公有子網路，並將 IPv4 預設路由指向網際網路閘道',
  ]}
  answer={1}>

**正解：B**

對方的 API 支援 IPv6，所以函式可以在雙堆疊子網路使用 IPv6，經由**輸出限定網際網路閘道（egress-only internet gateway）** 對外連線。這種閘道不按小時計費，也不允許外部主動連入。函式仍接在 VPC 上，因此照樣能讀取 RDS。

- **移除 VPC 設定**：函式會因此連不到 VPC 內未公開的 RDS 資料庫。
- **NAT 閘道**：它能讓函式連到外部 API，但 NAT 閘道會按小時計費，也依處理的資料量計費，不符合團隊的要求。
- **公有子網路**：Lambda 在 VPC 內的網路介面只有私有 IPv4 位址，即使放在公有子網路，也無法以 IPv4 經由網際網路閘道連到外部。

官方文件：[讓 Lambda 函式存取 VPC 中的資源](https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html)、[輸出限定網際網路閘道](https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html)

</Quiz>

<Quiz
  qnum={7}
  total={65}
  question="地方電視台每晚把 50 GB 的節目檔上傳到 S3，每次都覆寫同一個索引鍵，而貯體已啟用版本控制。程式以 UploadPart 分段上傳，每段 16 MB。網路不穩時，部分分段會失敗，重試後每次上傳都能完成，但團隊希望每次失敗時少重傳一些資料。另外，貯體計費的儲存量每天增加約 50 GB，而團隊只需要最新的檔案。應採取哪兩項做法？（選兩項）"
  options={[
    '改用 S3 Transfer Acceleration 端點',
    '將每個分段的大小調高到 32 MB',
    '以生命週期規則中止未完成的上傳',
    '將每個分段的大小調低到 8 MB',
    '以生命週期規則刪除非目前版本',
  ]}
  answer={[3, 4]}>

**正解：D、E**

分段失敗時只需重傳該段，所以**分段越小**，每次重傳的資料越少。50 GB 以 8 MB 分段是 50 × 1,024 ÷ 8 = 6,400 段，仍在 10,000 段的上限內。貯體啟用版本控制後，每次覆寫都會留下舊版本並持續計費，生命週期規則可以刪除這些**非目前版本**。

- **S3 Transfer Acceleration**：它讓資料從較近的邊緣節點進入 AWS 網路，但分段大小不變，每次失敗仍要重傳 16 MB。
- **調高到 32 MB**：每次失敗會變成重傳 32 MB，與目標相反；目前 50 GB 只有 3,200 段，也沒有段數上限的問題。
- **中止未完成的上傳**：每次上傳最後都會完成，沒有留下未完成的分段；每天增加的 50 GB 是被覆寫的舊版本。

官方文件：[S3 分段上傳概觀](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)

</Quiz>

<Quiz
  qnum={8}
  total={65}
  question="交易室的監控儀表板透過 API Gateway WebSocket API 接收即時警示。$connect 路由會把 connectionId 存入 DynamoDB，後端依此推送訊息。用戶端每 5 分鐘送出一次 ping，警示也不斷送達，但畫面開啟滿 2 小時後就不再收到警示，重新整理後才恢復。團隊希望警示在整個 8 小時的班次中都能送達。哪個做法最合適？"
  options={[
    '在 $disconnect 路由呼叫 PostToConnection，恢復原本的連線',
    '將用戶端送出 ping 的間隔縮短為 1 分鐘，並由 $default 路由回覆',
    '申請提高 WebSocket 連線時間的配額，並重新部署階段',
    '在用戶端偵測斷線，並自動建立新的 WebSocket 連線',
  ]}
  answer={3}>

**正解：D**

API Gateway 的 WebSocket 連線最長只能維持 **2 小時**，持續有流量也會中斷，所以用戶端必須在斷線後**自動重新連線**。新連線會有新的 connectionId，由既有的 `$connect` 路由寫入 DynamoDB，後端就能繼續推送。

- **$disconnect 路由**：連線已經關閉，對舊的 connectionId 呼叫會收到 410；WebSocket 連線只能由用戶端重新建立。
- **更頻繁的 ping**：ping 能避免閒置 10 分鐘而斷線，但這條連線一直有流量，中斷的原因是 2 小時的連線時間上限。
- **提高配額**：WebSocket 連線時間的上限是固定的，無法申請提高。

官方文件：[API Gateway 的配額](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html)、[在後端使用 @connections 命令](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-how-to-call-websocket-api-connections.html)

</Quiz>

<Quiz
  qnum={9}
  total={65}
  question="合作廠商以 HTTPS POST 呼叫物流公司的一支 Lambda 函式，計算整週的配送路線。每次計算約需 8 分鐘，函式完成後會把結果寫入雙方約定的 S3 貯體。廠商的系統只需要確認請求已被接收，最多等候回應 10 秒，逾時就會重送請求。函式會自行驗證請求中的 HMAC 簽章。哪個做法最合適？"
  options={[
    '建立 API Gateway REST API，並以非同步方式叫用後端',
    '建立 API Gateway HTTP API，並使用 Lambda 代理整合',
    '建立 Application Load Balancer，並以 Lambda 函式作為目標',
    '為 Lambda 函式建立 function URL，並將 AuthType 設為 NONE',
  ]}
  answer={0}>

**正解：A**

REST API 的 Lambda 非代理整合可以用**非同步方式**叫用函式：在整合請求加入 `X-Amz-Invocation-Type: 'Event'` 標頭後，API Gateway 把事件交給 Lambda 就立刻回應，8 分鐘的計算則在背景完成。結果另外寫入 S3，所以回應不需要包含它。

- **HTTP API**：代理整合會等待函式的結果，廠商在 10 秒時就會逾時；HTTP API 的整合逾時最長也只有 30 秒。
- **Application Load Balancer**：它會等待函式的結果才回應，8 分鐘的計算遠超過廠商能等候的 10 秒。
- **function URL**：它以同步方式叫用函式，8 分鐘的計算完成後才會回應，廠商早在 10 秒時就逾時並重送請求。

官方文件：[Lambda 的非同步叫用](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html)

</Quiz>

<Quiz
  qnum={10}
  total={65}
  question="社群 App 的熱門文章每秒會收到約 3,000 個讚，每位會員對同一篇文章只能計算一次。DynamoDB 的文章項目以 likeCount 屬性供畫面顯示；團隊也可以為每次按讚另建一個項目，以 memberId 為分區鍵、postId 為排序鍵。likeCount 晚幾秒更新可以接受，少量誤差會由每晚的重新統計修正，但按讚的請求不能被節流。哪種寫入方式最合適？"
  options={[
    '以條件式 PutItem 新增按讚項目，成功後再以 UpdateItem 將 likeCount 加 1',
    '以 UpdateItem 的 ADD 動作將 likeCount 加 1，並使用 SDK 內建的自動重試',
    '以 TransactWriteItems 條件式新增按讚項目，並在同一筆交易中將 likeCount 加 1',
    '以條件式 PutItem 新增按讚項目，再由 Streams 觸發的函式整批加總到 likeCount',
  ]}
  answer={3}>

**正解：D**

同一個項目的寫入都落在同一個分割區，每秒最多 **1,000 WCU**，每秒更新 likeCount 3,000 次一定會被節流。按讚項目以 memberId 為分區鍵，寫入會分散開來，條件式寫入也會擋下重複的讚；**DynamoDB Streams** 觸發的函式先把一批讚加總，再更新一次 likeCount，文章項目的寫入次數就大幅減少。

- **逐筆更新計數**：重複的讚會被擋下，但每個讚仍要單獨更新文章項目一次，每秒 3,000 次會超過分割區的寫入上限而被節流。
- **原子遞增**：所有更新都集中在同一個文章項目，超過分割區的寫入上限而被節流，重試只會增加負載；這個做法也沒有記錄誰按過讚，同一位會員可能計算兩次。
- **交易寫入**：每個讚都要更新同一個文章項目，每秒 3,000 次超過分割區的寫入上限；而且交易寫入消耗的容量是一般寫入的兩倍。

官方文件：[DynamoDB 分區鍵設計與分割區的吞吐量上限](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html)、[以 Lambda 處理 DynamoDB Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html)

</Quiz>

<Quiz
  qnum={11}
  total={65}
  question="工廠的感測紀錄寫入 Kinesis Data Streams，保留期為 24 小時，由 Lambda 函式透過事件來源映射讀取。團隊已設定最多重試 3 次，並在失敗時拆分批次，因此格式錯誤的紀錄不再卡住分片，但重試用完後就會被捨棄。品質工程師每週一要檢查前一週被捨棄的紀錄，並且需要看到原始內容。哪個做法最合適？"
  options={[
    '將事件來源映射的失敗目的地設為 S3 貯體',
    '將函式非同步叫用的失敗目的地設為 S3 貯體',
    '將函式的死信佇列設為 SQS 標準佇列',
    '將事件來源映射的失敗目的地設為 SQS 佇列',
  ]}
  answer={0}>

**正解：A**

重試用完後，事件來源映射會把被捨棄的批次送到**失敗目的地**。目的地是 **S3** 時，寫入的物件包含完整的紀錄；目的地是 SQS 或 SNS 時只有中繼資料。紀錄存放在貯體中，不受串流 24 小時保留期的影響。

- **非同步叫用的失敗目的地**：這個設定只處理非同步叫用，而 Kinesis 的事件來源映射是以同步方式叫用函式。
- **死信佇列**：它只接收非同步叫用失敗的事件，事件來源映射捨棄的紀錄不會送到這裡。
- **事件來源映射搭配 SQS**：佇列收到的只有分片與序號等中繼資料，內容必須回到串流讀取；到了週一，超過 24 小時的紀錄已經不在串流中。

官方文件：[以 Lambda 處理 Kinesis Data Streams 的紀錄](https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html)

</Quiz>

<Quiz
  qnum={12}
  total={65}
  question="每秒有數百個 2 KB 的氣象觀測檔寫入 S3，每個檔案各觸發一次 Lambda 函式，再由函式寫入 OpenSearch Service。叢集因為小型寫入請求太多而變慢。團隊希望一次叫用就處理數百個檔案，並以單一批次請求寫入；資料延遲 1 分鐘可以接受，上傳端的程式不能改變。應如何調整？"
  options={[
    '將 S3 事件送到 SNS 主題，並以現有函式作為主題的訂閱者',
    '將 S3 事件送到 SQS 標準佇列，並加大事件來源映射的批次',
    '將 S3 事件送到 EventBridge，並以現有函式作為規則的目標',
    '維持由 S3 直接觸發函式，並將函式的保留並行降為一半',
  ]}
  answer={1}>

**正解：B**

由 SQS 觸發時，Lambda 的事件來源映射會先**湊成一批訊息**再叫用函式。標準佇列的批次大小最多可設為 10,000；超過 10 時，批次時段至少要設為 1 秒。批次大小設為數百、批次時段設在 1 分鐘以內，函式就能一次處理數百個檔案，再以單一請求寫入。

- **SNS 主題**：SNS 會為每則通知各叫用一次函式，每個檔案仍是一次寫入請求。
- **EventBridge 規則**：規則會為每個事件各叫用一次函式，無法把多個檔案交給同一次叫用。
- **降低保留並行**：它只限制同時執行的數量，每次叫用仍只處理一個檔案，寫入請求的總數不變。

官方文件：[以 Lambda 處理 SQS 訊息](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html)、[Lambda 事件來源映射](https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventsourcemapping.html)

</Quiz>

<Quiz
  qnum={13}
  total={65}
  question="生醫研究團隊有 15 支以 .zip 部署的 Lambda 函式，都已接上 VPC。這些函式要共用一組解壓縮後約 3 GB 的分析程式庫，程式庫每月更新數次。每次更新只能發布一次，之後啟動的執行環境就要使用新版，過程中不重新部署函式，也不修改函式組態。哪個做法符合這些需求？"
  options={[
    '將程式庫放在 EFS，並讓每支函式掛載同一個檔案系統',
    '將程式庫發布為 Lambda 層，並讓每支函式引用同一個層',
    '將程式庫放進共用基底映像，並以容器映像部署每支函式',
    '將程式庫發布到 CodeArtifact，並在建置每支函式時安裝',
  ]}
  answer={0}>

**正解：A**

函式可以把 **EFS** 檔案系統掛載到 /mnt 下的路徑，執行時直接載入其中的程式庫，不受部署套件 250 MB 的上限限制。檔案系統中的檔案更新一次後，之後啟動的執行環境就會載入新版，函式本身不需要任何變更。使用 EFS 的函式必須接上 VPC，這些函式已經符合。

- **Lambda 層**：函式與所有層解壓縮後合計不得超過 250 MB，放不下 3 GB；層發布新版本後，每支函式的組態也要改成新版本。
- **容器映像**：映像最大 10 GB，容量足夠；但每次更新都要重建 15 個映像並重新部署函式，不符合只發布一次的要求。
- **CodeArtifact**：程式庫會在建置時包進每支函式的部署套件，3 GB 超過 .zip 的上限，更新後也要重新部署函式。

官方文件：[為 Lambda 函式設定檔案系統存取](https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html)、[Lambda 配額](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)

</Quiz>

<Quiz
  qnum={14}
  total={65}
  question="銀行的對帳程式以 Python 撰寫，已包成 2 GB 的容器映像，每天凌晨執行一次，每次約 4 分鐘，需要 3 GB 記憶體。團隊可以調整 Dockerfile，並要繼續以映像交付程式。他們目前沒有任何容器叢集，不想建立或維護叢集、任務定義與子網路設定，也只願意為程式執行的時間付費。哪個做法最合適？"
  options={[
    '以 EventBridge 排程呼叫 RunTask，在 Fargate Spot 執行容器映像',
    '以 EventBridge 排程叫用函式，在 Lambda 執行容器映像',
    '以 EventBridge 排程呼叫 RunTask，在 Fargate 執行容器映像',
    '建立所需任務數為 1 的 ECS 服務，在 Fargate Spot 執行容器映像',
  ]}
  answer={1}>

**正解：B**

Lambda 可以執行最大 10 GB 的**容器映像**，4 分鐘與 3 GB 記憶體也在 30 分鐘與 10,240 MB 的上限內。EventBridge 排程到時間就叫用函式，沒有叢集、任務定義或子網路設定要維護，費用依請求數、執行時間與記憶體大小計算。映像要加入 Lambda 的**執行期介面用戶端（runtime interface client）**，並提供處理常式。

- **Fargate Spot 任務**：Spot 容量的費用較低，但仍需要叢集、任務定義與子網路設定，任務也可能在執行途中被收回。
- **Fargate 任務**：它能執行這個映像，但團隊必須建立並維護 ECS 叢集、任務定義與子網路設定，這正是他們要避免的。
- **ECS 服務**：服務會維持指定的任務數，程式執行 4 分鐘結束後又會啟動新的任務，整天重複執行並計費。

官方文件：[以容器映像建立 Lambda 函式](https://docs.aws.amazon.com/lambda/latest/dg/images-create.html)、[Lambda 配額](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)

</Quiz>

<Quiz
  qnum={15}
  total={65}
  question="開發者的整合測試以 boto3 的 Lambda 用戶端呼叫 Invoke，驗證 SAM 專案中多支函式的回傳內容，目前每次都要先部署到 AWS 才能測試。開發者希望在筆電上不部署就能執行同一套測試，測試程式只改用戶端的 endpoint_url。應先執行哪個 SAM CLI 指令？"
  options={[
    'sam local start-api',
    'sam remote invoke',
    'sam local invoke',
    'sam local start-lambda',
  ]}
  answer={3}>

**正解：D**

`sam local start-lambda` 會在本機啟動**模擬 Lambda 服務的端點**，預設位址是 `http://127.0.0.1:3001`。測試程式把 endpoint_url 指向它之後，原本的 Invoke 呼叫就會在本機的容器中執行函式。

- **sam local start-api**：它在本機模擬 API Gateway 的 HTTP 路由，不提供 Lambda 的 Invoke API，boto3 的 Lambda 用戶端無法使用。
- **sam remote invoke**：它叫用的是已部署到 AWS 的函式，而開發者希望不部署就能測試。
- **sam local invoke**：它從命令列叫用一支函式一次就結束，不會提供端點給測試程式的用戶端連線。

官方文件：[以 AWS SAM CLI 在本機測試](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-local.html)

</Quiz>

<Quiz
  qnum={16}
  total={65}
  question="購物網站在商品 API 前面使用 CloudFront。API 會依 X-Client-Type 標頭（手機或桌面）回傳不同尺寸的圖片網址。Accept-Language 不影響回應，因為每個回應都包含所有語言；但請求缺少這個標頭時，來源會回傳 400。目前的快取政策同時納入這兩個標頭，命中率只有 12%。團隊要提高命中率，並讓回應保持正確。哪個設定最合適？"
  options={[
    '快取政策只納入 X-Client-Type，來源請求政策轉送 Accept-Language',
    '快取政策只納入 Accept-Language，並且不附加任何來源請求政策',
    '快取政策只納入 Accept-Language，來源請求政策轉送 X-Client-Type',
    '快取政策只納入 X-Client-Type，並且不附加任何來源請求政策',
  ]}
  answer={0}>

**正解：A**

**快取政策**決定快取鍵，只應放入會改變回應內容的值，在這裡是 X-Client-Type。Accept-Language 的值非常多樣，放進快取鍵會把相同的回應拆成許多份；改由**來源請求政策**轉送，來源仍能收到它，又不影響命中率。

- **不轉送 X-Client-Type**：來源收不到 X-Client-Type，無法回傳對應尺寸的圖片網址；眾多的語言組合也會繼續分散快取。
- **快取鍵放 Accept-Language**：手機與桌面的請求會共用同一份快取，使用者可能收到尺寸錯誤的圖片網址；眾多的語言組合也會繼續分散快取。
- **不轉送 Accept-Language**：快取未命中時，CloudFront 不會把 Accept-Language 轉送給來源，來源會回傳 400。

官方文件：[以政策控制快取鍵](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html)、[以政策控制來源請求](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html)

</Quiz>

<Quiz
  qnum={17}
  total={65}
  question="小劇場的售票系統把每個場次存成一個 DynamoDB 項目，內含剩餘座位數，以及記錄各座位訂單編號的 Map 屬性。賣出座位時，要扣減剩餘座位數並寫入訂單編號，兩者必須一起生效。兩人同時搶同一個座位時，只能有一人成功。團隊希望每次售票消耗的寫入容量最少，應採用哪個做法？"
  options={[
    '以 TransactWriteItems 的兩個 Update 動作分別更新兩個屬性',
    '以強一致性讀取確認座位仍空著，再以 PutItem 寫回整個項目',
    '以一個 UpdateItem 更新兩個屬性，並以座位仍空著為條件',
    '以 TransactWriteItems 更新兩個屬性，並以座位仍空著為條件',
  ]}
  answer={2}>

**正解：C**

DynamoDB 對**單一項目**的寫入本來就是原子的：一個 UpdateItem 可以同時修改多個屬性，加上**條件運算式**後，只有座位仍空著時才會寫入，第二個請求會因條件不成立而失敗。交易適合多個項目必須一起成功的情況，寫入容量是兩倍。

- **交易中的兩個動作**：同一筆交易不能對同一個項目執行兩個動作，DynamoDB 會拒絕這個請求。
- **先讀取再寫回**：兩個請求可能都讀到座位仍空著，接著先後寫入，後寫入的訂單會覆蓋先前的訂單。
- **交易寫入**：結果正確，但交易寫入消耗的容量是一般寫入的兩倍；只更新一個項目時，不需要交易。

官方文件：[DynamoDB 條件運算式](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html)、[DynamoDB 交易的運作方式](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html)

</Quiz>

<Quiz
  qnum={18}
  total={65}
  question="某購物網站的登入 API 是 API Gateway REST API，以 Lambda 代理整合連到函式。登入成功時，函式要在同一個回應中設定 session 與 csrf 兩個 cookie，但目前瀏覽器只存下其中一個。函式應該如何傳回這兩個 cookie？"
  options={[
    '在 multiValueHeaders 中，將 Set-Cookie 設為兩個字串的陣列',
    '在 headers 中，將 Set-Cookie 設為以逗號串接的單一字串',
    '在 headers 中，將 Set-Cookie 設為兩個字串的陣列',
    '在 cookies 欄位中，放入兩個 cookie 字串的陣列',
  ]}
  answer={0}>

**正解：A**

REST API 的 Lambda 代理整合規定了回應格式：`headers` 的每個名稱只對應一個值，同名標頭要送出多個值時，使用 **`multiValueHeaders`**，以名稱對應字串陣列。API Gateway 會據此送出兩個 Set-Cookie 標頭，瀏覽器就能存下兩個 cookie。

- **以逗號串接**：回應只會帶一個 Set-Cookie 標頭，瀏覽器不會把它拆成兩個 cookie。
- **headers 中的陣列**：`headers` 的值必須是單一字串，放入陣列不符合代理整合的回應格式。
- **cookies 欄位**：這是 HTTP API 承載格式 2.0 的回應欄位；題目的 API 是 REST API，它的代理整合回應格式沒有這個欄位。

官方文件：[設定 Lambda 代理整合（REST API）](https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html)

</Quiz>

<Quiz
  qnum={19}
  total={65}
  question="某外送平台以非同步叫用觸發 Lambda 函式，向顧客發送餐點即將送達的推播。推播供應商只允許 20 個並行連線，所以函式的保留並行設為 20。週末尖峰時函式遭到節流，部分推播在一兩個小時後才送出，對顧客已經沒有意義。團隊希望等候超過 10 分鐘的事件直接捨棄，供應商偶爾出錯時則仍要重試。應該調整哪個設定？"
  options={[
    '將非同步叫用的重試次數設為 0',
    '提高函式可用的保留並行數量',
    '縮短非同步叫用的事件存留上限',
    '縮短函式單次執行的逾時時間',
  ]}
  answer={2}>

**正解：C**

非同步叫用被節流時，Lambda 會把事件放回內部佇列，預設最多重試 6 小時。**事件存留上限（MaximumEventAgeInSeconds）** 決定事件最多等多久，設為 600 秒後，等候超過 10 分鐘的事件就會被捨棄；函式出錯時的重試仍照常進行。

- **重試次數**：它只控制函式出錯後的重試次數，被節流的事件仍會繼續等候；供應商偶爾出錯時也不再重試。
- **保留並行**：這能減少節流，但同時連線數會超過供應商允許的 20 個。
- **函式逾時**：逾時只限制函式開始執行後的時間，而這些推播是在執行前的等候中延誤的。

官方文件：[非同步叫用 Lambda 函式](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html)

</Quiz>

<Quiz
  qnum={20}
  total={65}
  question="某連鎖診所要把掛號系統搬到 AWS。預約、醫師、診間與病患的資料互相關聯，櫃台人員會自行組合條件查詢，事先無法列出所有查詢方式。櫃台送出一筆預約後，下一次查詢就必須看到它。尖峰時每秒約 30 筆交易。哪個設計最合適？"
  options={[
    '使用 Aurora PostgreSQL，由唯讀複本處理查詢',
    '使用 DynamoDB，由資料表以強一致性讀取處理查詢',
    '使用 DynamoDB，由多個全域次要索引（GSI）處理查詢',
    '使用 Aurora PostgreSQL，由寫入執行個體處理查詢',
  ]}
  answer={3}>

**正解：D**

查詢條件不固定，又要跨多種資料 JOIN，適合**關聯式資料庫**。Aurora 的唯讀複本會稍微落後（通常不到 100 毫秒），剛寫入的預約可能還看不到；**寫入執行個體**一定能讀到最新的已提交資料，每秒 30 筆交易對它也是很輕的負載。

- **Aurora 唯讀複本**：複本會稍微落後，送出預約後的下一次查詢可能還看不到它；能接受短暫延遲的查詢（例如報表）就適合這樣讀取。
- **DynamoDB 強一致性讀取**：資料表只能依主鍵有效率地查詢，不固定的條件要掃描整張資料表，也無法 JOIN 不同種類的資料。
- **DynamoDB 與 GSI**：索引要依已知的查詢方式設計，這裡事先列不出來；GSI 也只提供最終一致性讀取。

官方文件：[Aurora 端點連線](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.Endpoints.html)

</Quiz>

## 第二部分 · 安全（第 21–37 題）

<Quiz
  qnum={21}
  total={65}
  question="某製造商的員工以公司的 SAML 身分提供者登入 Cognito 使用者池，ID 權杖帶有 custom:level 屬性，值只有作業員、工程師與主管三種。前端以身分池換取 AWS 憑證；三種職級能使用的 AWS 服務各不相同，已經各有一個 IAM 角色。職級只在公司的人事系統維護，團隊不想在 Cognito 再管理一次名單。哪個做法最合適？"
  options={[
    '在身分池採用預設角色，並在角色的政策以身分 ID 組成資源前綴',
    '在身分池設定規則型角色對應，依屬性的值指派 IAM 角色',
    '在使用者池建立群組並指定 IAM 角色，身分池採用權杖中的角色',
    '在身分池將屬性對應為主體標籤，並在角色的政策以標籤值組成資源前綴',
  ]}
  answer={1}>

**正解：B**

身分池的**規則型角色對應**會依序比對權杖中的宣告，符合 `custom:level` 的某個值，就換發對應角色的憑證。三種職級只需要三條規則；職級變動時只有人事系統的資料會更新，Cognito 不用修改。

- **以身分 ID 組成前綴**：所有人會使用同一個角色，差別只有各自的前綴，三種職級無法使用不同的服務。
- **使用者池群組的角色**：每位員工都要加入群組，職級變動時也要跟著調整，等於在 Cognito 再管理一次名單。
- **主體標籤**：它只會改變同一份政策中的資源前綴，但三種職級要使用的是不同的服務；它適合權限相同、只有前綴不同的情況。

官方文件：[身分池的角色型存取控制](https://docs.aws.amazon.com/cognito/latest/developerguide/role-based-access-control.html)

</Quiz>

<Quiz
  qnum={22}
  total={65}
  question="訂單服務在 ECS Fargate 上執行，要呼叫同一帳號中庫存服務的 API Gateway REST API。資安團隊要求只有訂單服務能呼叫 POST /reserve，而且呼叫端不得使用任何長期有效的密碼、金鑰或憑證。這個 API 應該採用哪種授權方式？"
  options={[
    'IAM 授權，由任務角色簽署每個請求（SigV4）',
    'Cognito 授權方，呼叫端向使用者池取得存取權杖',
    'API 金鑰，呼叫端從 Secrets Manager 讀取金鑰',
    '雙向 TLS（mTLS），呼叫端出示用戶端憑證連線',
  ]}
  answer={0}>

**正解：A**

**IAM 授權**會檢查請求的 SigV4 簽章與呼叫者的權限。訂單服務以 ECS **任務角色**的臨時憑證簽署請求，這些憑證由 AWS 自動更新，沒有需要保管的密碼。只把該方法的 `execute-api:Invoke` 授予這個角色，其他服務就無法呼叫。

- **Cognito 授權方**：服務之間要以長期有效的 client secret 換取存取權杖，違反不得使用長期密碼的要求。
- **API 金鑰**：它是長期有效的字串，而且用途是搭配使用方案計算配額，不是用來授權。
- **雙向 TLS**：呼叫端要保管用戶端憑證與私密金鑰，通常有效數月到數年，違反要求；它常用來驗證合作夥伴的系統。

官方文件：[控制與管理對 REST API 的存取](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-control-access-to-api.html)

</Quiz>

<Quiz
  qnum={23}
  total={65}
  question="某電信業者在 DynamoDB 儲存客戶的身分證號，每筆十個字元，以合約編號查詢。客服核對身分時，畫面上必須顯示完整的號碼。資安要求資料表中不得出現可讀的號碼，而且處理號碼時使用的金鑰不得以明文離開 KMS。應用程式寫入前應該如何處理這個欄位？"
  options={[
    '以 KMS 的 HMAC 金鑰呼叫 GenerateMac，儲存傳回的驗證碼',
    '以 KMS 的對稱加密金鑰呼叫 GenerateDataKey，儲存本機加密的密文',
    '在應用程式中計算號碼的 SHA-256，儲存得到的雜湊值',
    '以 KMS 的對稱加密金鑰呼叫 Encrypt，儲存傳回的密文',
  ]}
  answer={3}>

**正解：D**

**Encrypt** 可以直接加密 4,096 位元組以內的資料，加密與解密都在 KMS 內完成，金鑰不會以明文離開 KMS。十個字元的欄位遠低於上限，客服查詢時再呼叫 **Decrypt**，就能還原完整的號碼。

- **KMS HMAC**：驗證碼無法還原成原本的號碼，客服畫面就顯示不出來；它適合只需要比對兩個值是否相同的情況。
- **信封加密**：KMS 會把明文的資料金鑰傳給應用程式使用，違反金鑰不得以明文離開 KMS 的要求；它適合加密大於 4 KB 的資料。
- **SHA-256 雜湊**：雜湊值無法還原成完整的號碼；身分證號格式固定，攻擊者還可以逐一計算來比對。

官方文件：[AWS KMS 的概念](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html)、[KMS 的 HMAC 金鑰](https://docs.aws.amazon.com/kms/latest/developerguide/hmac.html)

</Quiz>

<Quiz
  qnum={24}
  total={65}
  question="某航空公司的英文網站提供票務問答：旅客輸入一個問題，系統檢索票務規則文件，再由 Amazon Bedrock 的模型產生答案，並套用一個 guardrail。上線前的測試發現兩個問題：有些答案寫出規則文件裡沒有的改票費用；有些答案出現兩個已停用的會員等級名稱，行銷部門規定這兩個名稱不得出現，但仍可以回答會員方案的問題。應該在 guardrail 啟用哪兩項設定？（選兩項）"
  options={[
    '以自然語言定義的拒絕主題（denied topics）',
    '列出自訂字詞的文字篩選條件（word filters）',
    '情境依據檢查（contextual grounding check）',
    '敏感資訊篩選條件的個人資料（PII）類型',
    '內容篩選條件的提示攻擊（prompt attack）類別',
  ]}
  answer={[1, 2]}>

**正解：B、C**

文件裡沒有的費用是模型捏造的內容，**情境依據檢查**會比對答案與檢索到的文件，擋下沒有依據的答案。兩個停用的名稱是固定的字詞，列入**文字篩選條件**的自訂清單就能比對出來，其他關於會員方案的回答不受影響。

- **拒絕主題**：它會擋下整個主題，但會員方案的問題仍然可以回答，不能出現的只有兩個名稱。
- **敏感資訊篩選條件**：它偵測的是姓名、卡號這類個人資料，而改票費用與會員等級名稱都不是個資。
- **提示攻擊類別**：它偵測的是使用者企圖改寫系統指示的輸入，而這兩個問題都出在模型產生的答案。

官方文件：[Amazon Bedrock Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html)、[Guardrails 內容篩選條件](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-filters.html)

</Quiz>

<Quiz
  qnum={25}
  total={65}
  question="某電商的客服代理程式在 Amazon Bedrock AgentCore 上執行，透過 AgentCore Gateway 呼叫查詢訂單與退款兩個工具。公司規定代理程式只能執行 2,000 元以下的退款，超過的案件一律由人工客服在另一個系統處理，而且不論顧客在對話中輸入什麼，這個上限都必須成立。退款工具的 Lambda 函式由其他團隊維護，無法修改。哪個做法最合適？"
  options={[
    '在 Gateway 加上 AgentCore Policy，以 Cedar 規則檢查工具的輸入參數',
    '在 Gateway 的服務角色加上 IAM 政策，限制可叫用的 Lambda 函式',
    '在模型呼叫加上 Bedrock Guardrails，以拒絕主題篩選對話內容',
    '在退款工具前加上 Step Functions 流程，以任務權杖等候人員核准',
  ]}
  answer={0}>

**正解：A**

**AgentCore Policy** 會在 Gateway 執行每次工具呼叫之前，以 Cedar 規則檢查呼叫者、工具與**輸入參數**，退款金額超過上限就拒絕。判斷在模型與工具程式之外進行，結果是確定的，對話內容無法改變它。

- **服務角色的 IAM 政策**：IAM 只能決定能不能叫用整個函式，無法依請求中的退款金額判斷。
- **Guardrails 拒絕主題**：它篩選的是對話文字，不會檢查工具呼叫中的金額，無法保證上限成立。
- **人員核准的流程**：核准後仍由代理程式的流程執行大額退款，但公司規定這類案件要在另一個系統處理。

官方文件：[Amazon Bedrock AgentCore 的 Policy](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html)

</Quiz>

<Quiz
  qnum={26}
  total={65}
  question="某生技公司的 Lambda 函式連接到私有子網路，透過 S3 Gateway 端點讀寫基因資料，子網路沒有其他對外路徑。資安團隊擔心第三方套件遭植入惡意程式，改用攻擊者自己的 AWS 憑證，把資料上傳到攻擊者帳號的貯體。哪個做法能阻擋這種上傳？"
  options={[
    '在函式的 Security Group 中，只允許連到 S3 的前綴清單',
    '在 Gateway 端點的政策中，只允許存取公司帳號的貯體',
    '在函式執行角色的政策中，只允許存取公司帳號的貯體',
    '在公司各個 S3 貯體的政策中，只允許經由該 Gateway 端點的請求',
  ]}
  answer={1}>

**正解：B**

這些子網路的 S3 流量都會經過 Gateway 端點，而**端點政策**會檢查經過它的每個請求，不論請求用的是誰的憑證。以 `aws:ResourceAccount` 條件只允許公司帳號的貯體，寫往其他帳號的請求就會被拒絕。

- **Security Group 與前綴清單**：前綴清單涵蓋該 Region 的整個 S3 服務，無法分辨貯體屬於哪個帳號。
- **執行角色的政策**：惡意程式用的是攻擊者自己的憑證，執行角色的政策不會套用到這些請求。
- **公司貯體的貯體政策**：它保護的是公司的貯體；這次上傳的目的地是攻擊者的貯體，不受它管制。

官方文件：[Amazon S3 的 Gateway 端點](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html)

</Quiz>

<Quiz
  qnum={27}
  total={65}
  question="某建築事務所以電子郵件寄送設計檔的下載連結給業主，每封信一個檔案，連結在 30 天內隨時可用。檔案存放在私有的 S3 貯體，業主沒有網站帳號，會直接點開信中的連結下載。產生連結的程式是一個 Lambda 函式。應該以哪種方式授權下載？"
  options={[
    'S3 預簽章 URL（presigned URL），以專用 IAM 使用者的存取金鑰簽署',
    'CloudFront 簽署 Cookie（signed cookies），以金鑰群組對應的私密金鑰簽署',
    'S3 預簽章 URL（presigned URL），以函式執行角色的臨時憑證簽署',
    'CloudFront 簽署 URL（signed URL），以金鑰群組對應的私密金鑰簽署',
  ]}
  answer={3}>

**正解：D**

S3 預簽章 URL 的效期最長 7 天，而且不會超過簽署憑證本身的效期。**CloudFront 簽署 URL** 以金鑰群組對應的私密金鑰簽署，到期時間可以自行設定，收件人點開連結就能下載單一檔案；貯體則以 **OAC** 維持私有。

- **以 IAM 使用者簽署的預簽章 URL**：即使以長期金鑰簽署，預簽章 URL 的效期最長也只有 7 天。
- **CloudFront 簽署 Cookie**：瀏覽器要先從網站取得 cookie，但業主沒有網站帳號，而是直接點開信中的連結；它適合讓登入的使用者存取多個檔案。
- **以執行角色簽署的預簽章 URL**：執行角色的臨時憑證到期後，連結就會失效，撐不到 30 天。

官方文件：[以簽署 URL 與簽署 Cookie 提供私有內容](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html)、[使用 S3 預簽章 URL](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)

</Quiz>

<Quiz
  qnum={28}
  total={65}
  question="某旅行社的 REST API 使用 TOKEN 類型的 Lambda 授權方，依權杖查詢權限服務，傳回只允許本次請求（event.methodArn）的政策，並快取 300 秒。會員只能查看自己的訂單。某位會員開啟自己的訂單（GET /orders/1001）正常，幾秒後開啟另一筆自己的訂單（GET /orders/1002）卻收到 403。權限服務只能回答某位會員能不能存取某個路徑，無法列出全部路徑；訂單頁每 10 秒自動重新整理，這些請求不能每次都查詢權限服務。哪個修正最合適？"
  options={[
    '將授權方改為 REQUEST 類型，並以權杖與路徑作為身分來源',
    '讓授權方傳回的政策列出這位會員可以存取的所有路徑',
    '讓授權方傳回的政策以萬用字元允許所有的訂單路徑',
    '將授權方快取結果的存留時間（TTL）設為 0 秒',
  ]}
  answer={0}>

**正解：A**

TOKEN 授權方只以權杖作為快取鍵，第一筆訂單的政策在快取期間會套用到同一權杖的**所有請求**，所以第二筆訂單被拒絕。改用 **REQUEST 授權方**並把路徑納入**身分來源**後，每個路徑各有自己的快取：開啟新訂單時查詢一次，自動重新整理則使用快取的結果。

- **列出所有路徑的政策**：這要先知道會員的全部訂單路徑，但權限服務只能逐一回答，無法列出。
- **萬用字元政策**：403 會消失，但會員在快取期間也能開啟別人的訂單。
- **停用快取**：每次自動重新整理都會查詢權限服務，違反題目的限制。

官方文件：[使用 API Gateway Lambda 授權方](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-use-lambda-authorizer.html)

</Quiz>

<Quiz
  qnum={29}
  total={65}
  question="某醫院的聊天服務使用 Bedrock 模型，並以一個 guardrail 遮罩病患個資、婉拒診斷類的問題。另一個摘要服務使用部署在 SageMaker AI 端點上的自行訓練模型。團隊要讓摘要服務的輸入與輸出都受同一個 guardrail 管制，模型維持在原本的端點。哪個做法最合適？"
  options={[
    '在模型呼叫的前後，以 Amazon Comprehend 檢查文字並遮罩個資',
    '以 IAM 條件鍵 bedrock:GuardrailIdentifier 限制模型呼叫',
    '改以 Converse API 呼叫模型，並在 guardrailConfig 指定 guardrail',
    '在模型呼叫的前後，以 ApplyGuardrail API 檢查文字',
  ]}
  answer={3}>

**正解：D**

**ApplyGuardrail** API 可以單獨檢查任何文字，不需要呼叫 Bedrock 上的模型。摘要服務在呼叫端點前檢查輸入，取得結果後再檢查輸出，就能沿用**同一個 guardrail**。

- **Amazon Comprehend**：它能找出個資，但不會婉拒診斷類的問題，也沒有沿用同一個 guardrail。
- **IAM 條件鍵**：它只管制對 Bedrock 的模型呼叫，送往 SageMaker AI 端點的請求不會受到檢查。
- **Converse API**：Converse 只適用於透過 Bedrock 提供的模型；這個自行訓練的模型在 SageMaker AI 端點上，無法這樣呼叫。

官方文件：[Amazon Bedrock Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html)

</Quiz>

<Quiz
  qnum={30}
  total={65}
  question="某保險公司規定 S3 貯體中的物件都要以金鑰 A 加密。貯體的預設加密已設為 SSE-KMS 與金鑰 A，貯體政策另有一條 Deny：PutObject 請求的 s3:x-amz-server-side-encryption-aws-kms-key-id 不等於（StringNotEquals）金鑰 A 時拒絕。批次程式上傳時不帶任何加密標頭，報表程式指定 SSE-S3（AES256），兩者的角色都有 s3:PutObject 與金鑰 A 的使用權限。兩支程式上傳的結果為何？"
  options={[
    '批次程式成功，報表程式也成功',
    '批次程式成功，報表程式被拒絕',
    '批次程式被拒絕，報表程式成功',
    '批次程式被拒絕，報表程式也被拒絕',
  ]}
  answer={3}>

**正解：D**

S3 先評估**貯體政策**，再套用預設加密，所以政策只看得到**請求帶來的標頭**。StringNotEquals 在標頭不存在時也算成立：批次程式沒帶任何加密標頭，報表程式指定的是 SSE-S3，也沒有 KMS 金鑰標頭，兩者都符合 Deny 而被拒絕。

- **兩支程式都成功**：這要缺少金鑰標頭時 Deny 不成立才會發生，但 StringNotEquals 遇到缺少的標頭也會成立。
- **只有批次程式成功**：預設加密會替沒帶加密標頭的請求套用金鑰 A，但政策的評估在那之前，批次程式已經先被拒絕。
- **只有報表程式成功**：報表程式雖然帶了加密標頭，但政策比對的是 KMS 金鑰標頭，SSE-S3 的請求沒有這個值。

官方文件：[以 KMS 金鑰進行伺服器端加密（SSE-KMS）](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html)、[S3 貯體的預設加密](https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-encryption.html)

</Quiz>

<Quiz
  qnum={31}
  total={65}
  question="開發者要以 AddPermission 授權 API Gateway 叫用一個連到正式資料庫的 Lambda 函式。REST API（ID 為 a1b2c3d4e5）的 /orders 資源以 ANY 方法整合到這個函式，前端會送出 GET、POST 與 DELETE 請求。只有 prod 階段可以叫用它，同一個 API 的 test 階段不行。SourceArn 應該設為哪個值？"
  options={[
    'arn:aws:execute-api:ap-northeast-1:111122223333:a1b2c3d4e5/*/*/orders',
    'arn:aws:execute-api:ap-northeast-1:111122223333:a1b2c3d4e5/prod/POST/orders',
    'arn:aws:execute-api:ap-northeast-1:111122223333:a1b2c3d4e5/prod/*/orders',
    'arn:aws:execute-api:ap-northeast-1:111122223333:a1b2c3d4e5/*/POST/orders',
  ]}
  answer={2}>

**正解：C**

API 方法的 ARN 依序是 **API ID、階段、HTTP 方法、資源路徑**。ANY 方法背後的實際請求是 GET、POST 或 DELETE，所以方法的位置要用 `*`；階段寫明 prod，test 階段就無法叫用這個函式。

- **所有階段與方法**：三種請求都能成功，但 test 階段也能叫用這個連到正式資料庫的函式。
- **prod 階段的 POST**：前端的 GET 與 DELETE 請求會因為沒有叫用權限而失敗。
- **所有階段的 POST**：它允許 test 階段叫用函式，又讓 prod 階段的 GET 與 DELETE 請求失敗。

官方文件：[授予 AWS 服務叫用函式的權限](https://docs.aws.amazon.com/lambda/latest/dg/permissions-function-services.html)

</Quiz>

<Quiz
  qnum={32}
  total={65}
  question="稽核發現，某金融科技公司的一把 KMS 客戶託管金鑰使用兩年來從未輪替，要求在本週內更換金鑰素材。這把對稱加密金鑰用來加密 DynamoDB 中的欄位，十二個服務的設定檔都寫入它的 ARN，近期無法改版。既有密文必須能繼續解密，也不安排重新加密。哪個做法最合適？"
  options={[
    '建立新的金鑰，並以 ReEncrypt 轉換既有密文',
    '對現有金鑰啟用自動輪替，並將週期設為 90 天',
    '對現有金鑰呼叫一次 RotateKeyOnDemand',
    '建立新的金鑰，並將現有別名改為指向新金鑰',
  ]}
  answer={2}>

**正解：C**

**隨需輪替（RotateKeyOnDemand）** 會立刻開始產生新的金鑰素材，之後的加密都使用新素材。KMS 保留舊素材來解密既有密文，金鑰的 **ARN 不變**，所以服務與資料都不用調整。

- **新金鑰與 ReEncrypt**：新金鑰的 ARN 不同，十二個服務都要改設定，而且題目不安排重新加密。
- **自動輪替**：第一次輪替要等啟用後過了整個週期才會發生；90 天已是最短的週期，趕不上本週的期限。
- **新金鑰與別名**：服務使用的是金鑰 ARN 而不是別名，改了別名後仍會以舊金鑰加密。

官方文件：[KMS 隨需輪替](https://docs.aws.amazon.com/kms/latest/developerguide/rotating-keys-on-demand.html)、[輪替 KMS 金鑰](https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html)

</Quiz>

<Quiz
  qnum={33}
  total={65}
  question="十幾個團隊的服務共用同一個 RDS for PostgreSQL 14 資料庫，部分報表工具也直接連到資料庫端點。檢查發現有些連線沒有加密。法遵要求未加密的連線一律失敗，而且不能依賴各團隊自行設定用戶端。哪個做法最合適？"
  options={[
    '在各服務的執行環境安裝 RDS 的 CA 憑證套件',
    '在資料庫的參數群組開啟 rds.force_ssl',
    '在資料庫端點前面建立 RDS Proxy，並要求以 TLS 連線',
    '在各服務的連線字串將 sslmode 設為 verify-full',
  ]}
  answer={1}>

**正解：B**

把參數群組的 **rds.force_ssl** 設為 1 後，資料庫會**在伺服器端**拒絕沒有使用 TLS 的連線，不論用戶端怎麼設定。PostgreSQL 14 的預設值是 0，要自行開啟。

- **CA 憑證套件**：用戶端有了 CA 憑證才能驗證伺服器，但這不會強迫任何連線使用 TLS。
- **要求 TLS 的 RDS Proxy**：它只管制連到 Proxy 的連線，直接連到資料庫端點的報表工具仍可不加密。
- **sslmode=verify-full**：它能加密並驗證伺服器的身分，但要靠每個團隊設定用戶端，漏設的連線仍可能不加密。

官方文件：[以 SSL/TLS 加密與資料庫執行個體的連線](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html)

</Quiz>

<Quiz
  qnum={34}
  total={65}
  question="某報稅軟體的多個 Lambda 函式共用一個執行角色，多年下來，它的政策允許了 14 個 AWS 服務。大部分函式每天執行，但年度申報函式只在每年五月執行，現在是十二月。開發者要找出這個角色過去一年都沒有用過的服務，從政策中移除，而且不能影響下一次年度申報。應以哪項資訊為依據？"
  options={[
    'IAM 政策模擬器對該角色的模擬結果',
    'CloudTrail 事件歷史記錄中該角色的 API 呼叫',
    'IAM Access Analyzer 依 CloudTrail 產生的政策',
    'IAM 中該角色的服務上次存取資訊',
  ]}
  answer={3}>

**正解：D**

IAM 的**上次存取資訊**會列出角色最近一次使用各項服務的時間，追蹤期間至少 **400 天**，涵蓋五月的執行。整年都沒有用過的服務，就可以從政策移除。

- **政策模擬器**：它判斷某個請求會被允許或拒絕，不會顯示角色實際用過哪些服務。
- **CloudTrail 事件歷史記錄**：這裡只查得到最近 90 天的管理事件，看不到五月的執行。
- **Access Analyzer 產生的政策**：它最多分析 90 天的 CloudTrail 事件，五月的執行不在範圍內；照這份政策收斂，會漏掉年度申報需要的服務。

官方文件：[以上次存取資訊調整 IAM 權限](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html)

</Quiz>

<Quiz
  qnum={35}
  total={65}
  question="某線上課程平台以 CloudFront 提供 S3 貯體中的教材，散佈使用來源存取控制（OAC），貯體政策只允許這個散佈讀取物件。上週，貯體的預設加密改為使用客戶託管金鑰的 SSE-KMS。此後上傳的教材經由 CloudFront 讀取都收到 403，更早的教材則一切正常。哪個做法能讓新教材恢復讀取，並維持只能經由 CloudFront 存取？"
  options={[
    '在快取行為要求使用簽章 URL，並以信任的金鑰群組驗證簽章',
    '在貯體政策允許 CloudFront 服務主體讀取，並以該散佈的 ARN 為條件',
    '在金鑰政策允許 CloudFront 服務主體解密，並以該散佈的 ARN 為條件',
    '將散佈改用來源存取身分（OAI），並在貯體政策允許該身分讀取物件',
  ]}
  answer={2}>

**正解：C**

讀取以 **SSE-KMS** 加密的物件，除了 S3 的權限，還需要使用那把金鑰解密的權限。OAC 以 CloudFront 服務主體的身分讀取 S3，所以客戶託管金鑰的**金鑰政策**要允許 `cloudfront.amazonaws.com` 執行 `kms:Decrypt`，並以 `aws:SourceArn` 限定這個散佈。

- **簽章 URL**：它管制哪些觀看者可以向 CloudFront 要求內容，不會給 CloudFront 解密物件的權限。
- **貯體政策**：這項授權已經存在，更早的教材讀得到就是證明；新教材缺的是使用金鑰解密的權限。
- **改用 OAI**：OAI 不支援以 SSE-KMS 加密的物件，新教材仍然讀不到。

官方文件：[限制對 Amazon S3 來源的存取](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)

</Quiz>

<Quiz
  qnum={36}
  total={65}
  question="某保險公司的理賠服務跑在 ECS 的 Fargate 上。開發者把資料庫密碼移到 Secrets Manager，並在任務定義的 secrets 欄位填入機密的 ARN，程式則從環境變數讀取密碼。重新部署後任務無法啟動，停止原因是擷取機密時收到 AccessDeniedException。要讓任務啟動，應把 secretsmanager:GetSecretValue 權限授予哪個角色？"
  options={[
    '部署時使用的角色',
    '任務執行角色',
    '任務角色',
    'ECS 服務連結角色',
  ]}
  answer={1}>

**正解：B**

任務定義 `secrets` 欄位的值，由 ECS 在容器啟動前以**任務執行角色**的身分向 Secrets Manager 擷取，再放進環境變數。這裡失敗的正是這一步，所以權限要加在任務執行角色。

- **部署角色**：它負責註冊任務定義與更新服務，任務啟動時擷取機密的不是它。
- **任務角色**：容器內的程式呼叫 AWS API 時會使用它；這裡的程式只讀取環境變數，失敗也發生在容器啟動之前。
- **服務連結角色**：ECS 用它管理網路介面與負載平衡器註冊等資源，不會用它擷取機密。

官方文件：[Amazon ECS 任務執行 IAM 角色](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html)、[以環境變數取得機密](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar.html)

</Quiz>

<Quiz
  qnum={37}
  total={65}
  question="某票務網站以 API Gateway 的 HTTP API 提供公開的查票服務，後端是 Lambda。最近有人在請求內文夾帶 SQL 注入字串，也有少數 IP 每分鐘查詢上萬次。團隊要在請求到達 API 之前擋下這兩種流量，一般訪客不能受到限流，而且要沿用現有的 HTTP API 與函式程式碼。哪個做法最合適？"
  options={[
    '建立 Regional 範圍的 AWS WAF web ACL，並將它關聯到該 API 的階段',
    '建立以該 API 為來源的 CloudFront 散佈，並為散佈關聯 AWS WAF web ACL',
    '為該 API 的階段設定節流上限，並以 Lambda 授權方檢查每個請求',
    '建立以該 API 為來源的 CloudFront 散佈，並以 CloudFront Functions 檢查請求',
  ]}
  answer={1}>

**正解：B**

AWS WAF 的 web ACL 可以關聯 REST API，但**不能關聯 HTTP API**。在前面加上 CloudFront 散佈後，web ACL 就能關聯到散佈，用 SQL 注入規則檢查請求內文，並以**速率規則**分別計算每個 IP 的請求數。API 也要設定成只接受經由 CloudFront 的請求。

- **web ACL 直接關聯 API**：這個 API 是 HTTP API，web ACL 無法關聯到它的階段；如果是 REST API，這就是最直接的做法。
- **階段節流與授權方**：節流上限由所有呼叫端共用，一般訪客也會被限流；Lambda 授權方也收不到請求內文。
- **CloudFront Functions**：函式讀不到請求內文，也無法累計每個 IP 的請求數。

官方文件：[在 REST API 與 HTTP API 之間選擇](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html)

</Quiz>

## 第三部分 · 測試與部署（第 38–51 題）

<Quiz
  qnum={38}
  total={65}
  question="訂房平台以管線自動更新正式環境的 CloudFormation 堆疊，過程中沒有人檢查。上個月有人改了範本中 RDS 執行個體的識別碼，CloudFormation 因此建立新的資料庫來取代它，應用程式連到一個空的資料庫。往後只要堆疊更新會取代或刪除這個資料庫，更新就必須失敗，其他資源則照常更新。哪個設定符合需求？"
  options={[
    '以堆疊政策拒絕對該資料庫執行 Update:Replace 與 Update:Delete',
    '為該資料庫設定值為 Retain 的 UpdateReplacePolicy 與 DeletionPolicy',
    '為該資料庫啟用刪除保護（DeletionProtection 屬性）',
    '為該正式堆疊啟用終止保護（termination protection）',
  ]}
  answer={0}>

**正解：A**

**堆疊政策**規定更新堆疊時，哪些資源可以做哪些變更。拒絕對該資料庫的 `Update:Replace` 與 `Update:Delete` 後，需要取代或刪除它的更新就會失敗。政策中也要允許其他更新，其餘資源才能照常變更。

- **UpdateReplacePolicy 與 DeletionPolicy**：取代之後舊資料庫會保留下來，但更新照樣完成，應用程式仍會連到新建的空資料庫。
- **資料庫的刪除保護**：取代時會先建立新資料庫並改用它，最後才刪除舊的，所以這個設定只能留住舊資料庫，擋不住取代。
- **終止保護**：它只防止整個堆疊被刪除，更新時仍可以取代其中的資源。

官方文件：[防止更新堆疊資源](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html)

</Quiz>

<Quiz
  qnum={39}
  total={65}
  question="某物流公司更新正式環境的 CloudFormation 堆疊時失敗，自動回復也沒有完成，堆疊停在 UPDATE_ROLLBACK_FAILED。事件顯示，回復時要還原的一個 SQS 佇列，早已有人在主控台刪除，而且團隊不再需要它。其餘資源都在正常服務。要讓這個堆疊能夠再次更新，下一步應執行哪個操作？"
  options={[
    '執行 RollbackStack，並指定回復用的 IAM 角色',
    '執行 ContinueUpdateRollback，並略過該佇列',
    '執行 UpdateStack，並提供不含該佇列的範本',
    '執行 CancelUpdateStack，並等待堆疊完成回復',
  ]}
  answer={1}>

**正解：B**

**ContinueUpdateRollback** 會讓處於 UPDATE_ROLLBACK_FAILED 的堆疊繼續回復。佇列已經不存在，再試一次仍會失敗，所以要把它列入 `ResourcesToSkip`。堆疊到達 UPDATE_ROLLBACK_COMPLETE 後就能再次更新，屆時再把佇列從範本移除。

- **RollbackStack**：它適用於 CREATE_FAILED 或 UPDATE_FAILED 的堆疊，例如停用自動回復後的失敗更新；這個堆疊不在這兩種狀態。
- **UpdateStack**：處於 UPDATE_ROLLBACK_FAILED 的堆疊不接受新的更新，必須先完成回復。
- **CancelUpdateStack**：它只能取消狀態為 UPDATE_IN_PROGRESS 的更新，而這次更新早已失敗。

官方文件：[繼續回復更新](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html)

</Quiz>

<Quiz
  qnum={40}
  total={65}
  question="某出版社的 CodeBuild 專案每天大約建置三次，每次間隔數小時。每次建置都要花 6 分鐘下載 npm 套件；原始碼只有 20 MB，專案也不建置容器映像。開發者希望每次建置都能沿用上一次下載的套件。哪個快取設定最合適？"
  options={[
    '本機快取的來源模式，並設定 Git 淺層複製的深度',
    '本機快取的自訂模式，並在 buildspec 列出套件目錄',
    'Amazon S3 快取，並在 buildspec 列出套件目錄',
    '本機快取的 Docker 層模式，並開啟專案的特權模式',
  ]}
  answer={2}>

**正解：C**

**S3 快取**存放在貯體中，每台建置主機都能下載，間隔數小時的建置也用得到。buildspec 的 `cache.paths` 指定要保存的目錄，下一次建置就能從快取還原套件。

- **來源模式**：它保存的是 Git 中繼資料；20 MB 的原始碼不是瓶頸，npm 套件仍要重新下載。
- **本機快取的自訂模式**：快取只留在當時的建置主機上；間隔數小時的建置通常會分配到新的主機，套件就得重新下載。
- **Docker 層模式**：它保存的是 Docker 映像層，而這個專案不建置容器映像。

官方文件：[快取建置以提升效能](https://docs.aws.amazon.com/codebuild/latest/userguide/build-caching.html)

</Quiz>

<Quiz
  qnum={41}
  total={65}
  question="電商團隊的 CodePipeline 管線每天部署正式環境十多次。公司規定：監看訂單錯誤率的 CloudWatch 警報處於 ALARM 狀態時，任何版本都不能進入正式部署階段；警報處於 OK 狀態時，整條管線要自動執行到底，不等候任何人操作。哪個做法最合適？"
  options={[
    '為正式部署階段設定進入條件，並以 CloudWatchAlarm 規則檢查警報',
    '為正式部署階段設定成功條件，並以 CloudWatchAlarm 規則檢查警報',
    '為正式部署階段設定失敗條件，並將結果設為回復到上次成功的執行',
    '在正式部署階段之前加入手動核准動作，並以 SNS 通知值班人員',
  ]}
  answer={0}>

**正解：A**

**進入條件**在階段開始之前檢查規則。警報處於 ALARM 時規則不通過，這次執行不會進入正式部署階段；警報處於 OK 時規則通過，管線直接往下執行，不需要人員操作。

- **成功條件**：它在階段的動作完成後才檢查，這時新版本已經部署到正式環境。
- **失敗條件**：它在階段失敗之後才作用，警報期間的版本仍會進入正式部署階段。
- **手動核准**：每次部署都要等人核准，違反警報正常時不等候任何人的規定。

官方文件：[階段條件](https://docs.aws.amazon.com/codepipeline/latest/userguide/stage-conditions.html)、[階段條件如何運作](https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works-conditions.html)

</Quiz>

<Quiz
  qnum={42}
  total={65}
  question="一家新創以 AWS SAM 開發無伺服器後端，函式要連線到 VPC 內的 Aurora 資料庫，而開發者的筆電連不到這個 VPC。每位開發者都有自己的雲端開發堆疊，但每改一行函式程式碼，都要等 CloudFormation 花 4 分鐘更新堆疊才看得到結果。他們希望存檔後幾秒內就能在雲端執行新的程式碼，也接受開發堆疊暫時與範本不一致。哪個做法最合適？"
  options={[
    '執行 sam local start-api，並以檔案傳入環境變數',
    '執行 sam remote invoke，並指定開發堆疊中的函式',
    '執行 sam sync --watch，並指定開發堆疊的名稱',
    '執行 sam build --cached，再以 sam deploy 更新堆疊',
  ]}
  answer={2}>

**正解：C**

**`sam sync --watch`** 會監看本機檔案。只有函式程式碼變更時，它直接呼叫 Lambda 的 API 更新程式碼，不必等 CloudFormation 更新堆疊，所以幾秒就能在雲端執行。這會使堆疊與範本不一致，因此正式環境仍應以 `sam deploy` 部署。

- **sam local start-api**：函式會在筆電的容器中執行，而筆電連不到 VPC 內的 Aurora。
- **sam remote invoke**：它呼叫的是已經部署的函式，剛存檔的程式碼還沒有送到雲端。
- **sam build --cached 與 sam deploy**：`--cached` 只縮短建置時間，部署時仍要等 CloudFormation 更新堆疊。

官方文件：[什麼是 AWS SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html)

</Quiz>

<Quiz
  qnum={43}
  total={65}
  question="團隊在規格與正式環境相同的測試環境，對一個由 Lambda 支撐的訂票 API 做負載測試。模擬開賣尖峰時，請求穩定維持在每秒 1,200 個；函式的平均執行時間是 250 毫秒，p99 是 900 毫秒。團隊打算讓尖峰的請求全部由佈建並行處理，並在估算出的並行數之外多留 10% 的緩衝。佈建並行應設為多少？"
  options={[
    '300',
    '330',
    '1,188',
    '1,320',
  ]}
  answer={1}>

**正解：B**

所需的並行數是**每秒請求數 × 平均執行時間（秒）**：1,200 × 0.25 = 300。加上 10% 緩衝是 300 × 1.1 = **330**。

- **300**：這是 1,200 × 0.25，沒有加上題目要求的 10% 緩衝。
- **1,188**：這是用 p99 算出來的：1,200 × 0.9 × 1.1。同時執行的數量取決於平均執行時間，用 p99 會估成所需數量的 3.6 倍。
- **1,320**：這是 1,200 × 1.1，等於假設每個請求都占用執行環境整整一秒。

官方文件：[了解 Lambda 函式擴展](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html)、[設定佈建並行](https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html)

</Quiz>

<Quiz
  qnum={44}
  total={65}
  question="訂閱平台的付款服務跑在 Amazon ECS，使用 ECS 內建的藍綠部署，也設有測試接聽程式。金流公司的回呼只會送到正式網址，所以新版能不能正確處理回呼，要等它接手正式流量才看得出來。團隊寫了一個 Lambda 函式檢查回呼的處理結果，不合格時要讓部署自動回到舊版。這個函式應設為哪個生命週期階段的掛鉤？"
  options={[
    'POST_TEST_TRAFFIC_SHIFT',
    'POST_SCALE_UP',
    'POST_PRODUCTION_TRAFFIC_SHIFT',
    'PRE_PRODUCTION_TRAFFIC_SHIFT',
  ]}
  answer={2}>

**正解：C**

**POST_PRODUCTION_TRAFFIC_SHIFT** 在正式流量全部切到新版之後執行，這時新版才會收到真正的回呼。舊版的任務此時仍在執行，函式回報 `FAILED` 時，ECS 會**回復部署**，把正式流量切回舊版。

- **POST_TEST_TRAFFIC_SHIFT**：這時新版只收到測試接聽程式的流量，金流公司的回呼仍送往舊版。如果用測試請求就能驗證新版，這個階段就很合適。
- **POST_SCALE_UP**：這時新版的任務才剛啟動，沒有任何流量送到新版。
- **PRE_PRODUCTION_TRAFFIC_SHIFT**：它在正式流量切換之前執行，新版還沒有收到任何回呼。

官方文件：[Amazon ECS 服務部署的生命週期掛鉤](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-lifecycle-hooks.html)、[Amazon ECS 藍綠部署](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-blue-green.html)

</Quiz>

<Quiz
  qnum={45}
  total={65}
  question="開發團隊以同一份 SAM 範本部署 stage 與 prod 兩個堆疊，範本會建立 RDS 執行個體。兩個環境的堆疊名稱、函式記憶體與資料庫密碼都不同，密碼已經存放在 Secrets Manager。團隊要求：一般設定要納入 Git；管線對兩個環境執行同一個指令，只更換環境名稱；密碼不能出現在 Git，也不能經過管線。應搭配採用哪兩項做法？（選兩項）"
  options={[
    '在管線讀取 Secrets Manager 的密碼，再傳給範本的 NoEcho 參數',
    '在 samconfig.toml 只保留共用設定，部署時以 --parameter-overrides 傳入差異',
    '在範本以動態參照（dynamic reference）讀取 Secrets Manager 的密碼',
    '將密碼另存為 SecureString 參數，並在範本以 SSM 參數型別讀取',
    '在 samconfig.toml 為各環境建立區段，部署時以 --config-env 選用',
  ]}
  answer={[2, 4]}>

**正解：C、E**

`samconfig.toml` 可以為每個環境建立一個區段，記錄堆疊名稱與範本參數，管線只要更換 **`--config-env`** 的值。**動態參照**由 CloudFormation 在部署時直接向 Secrets Manager 取值，Git 與管線中都只有機密的名稱。

- **NoEcho 參數**：密碼會經過管線，違反要求；NoEcho 只會在查詢堆疊時遮住參數值。
- **以 --parameter-overrides 傳入差異**：兩個環境的差異會留在管線的指令裡，指令就不能只更換環境名稱。
- **SecureString 參數**：CloudFormation 的 SSM 參數型別不支援 SecureString，密碼也會多出一份要同步的副本。

官方文件：[以動態參照指定存放在其他服務的值](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references.html)、[什麼是 AWS SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html)

</Quiz>

<Quiz
  qnum={46}
  total={65}
  question="某集團的網路團隊以 CloudFormation 堆疊管理共用 VPC，同帳號同 Region 內有十多個應用程式堆疊使用它的子網路 ID。接下來子網路會分批更換，舊子網路保留到所有應用程式都換完為止。網路堆疊改為提供新的 ID 時，它的更新不能因為應用程式堆疊仍在引用舊值而失敗；各應用程式在自己下一次更新堆疊時，要自動取得新的 ID。哪個做法最合適？"
  options={[
    '應用程式範本以 Mappings 記錄各個 ID，並以 Fn::FindInMap 查詢',
    '應用程式範本以巢狀堆疊納入網路範本，並以 Fn::GetAtt 讀取輸出',
    '網路堆疊以 Export 匯出 ID，應用程式範本以 Fn::ImportValue 引用',
    '網路堆疊將 ID 寫入 Parameter Store，應用程式範本以 SSM 參數型別讀取',
  ]}
  answer={3}>

**正解：D**

匯出的輸出值只要還被其他堆疊以 `Fn::ImportValue` 引用，就**不能修改或刪除**。改用 **Parameter Store** 後，堆疊之間沒有這層鎖定；應用程式堆疊更新時，`AWS::SSM::Parameter::Value` 型別的參數會讀取當時最新的值。

- **Mappings**：子網路更換後，每個團隊都要自行修改範本，不會自動取得新的 ID。
- **巢狀堆疊**：每個應用程式堆疊都會建立自己的一套網路資源，不再共用同一個 VPC。
- **Export 與 Fn::ImportValue**：只要還有應用程式堆疊匯入舊的 ID，網路堆疊就無法修改匯出值。這個做法適合很少變動的值。

官方文件：[取得已部署堆疊的匯出輸出](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html)、[以 CloudFormation 提供的參數型別在執行時指定現有資源](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-supplied-parameter-types.html)

</Quiz>

<Quiz
  qnum={47}
  total={65}
  question="支付團隊以 CloudFormation 部署一個 Lambda 函式。範本明確設定逾時為 10 秒，但沒有寫記憶體大小，所以函式使用預設的 128 MB。昨晚處理事故時，有人在主控台把逾時改為 30 秒，並把記憶體改為 512 MB。開發者今天對這個堆疊執行漂移偵測。這個函式會得到什麼結果？"
  options={[
    '狀態為 IN_SYNC，沒有列出任何差異',
    '狀態為 MODIFIED，只列出記憶體的差異',
    '狀態為 MODIFIED，只列出逾時的差異',
    '狀態為 MODIFIED，列出逾時與記憶體的差異',
  ]}
  answer={2}>

**正解：C**

漂移偵測只比對**範本中明確設定的屬性**。逾時在範本中是 10 秒，實際是 30 秒，會列為差異；記憶體沒有寫在範本裡，改成 512 MB 也不會被列出。要追蹤記憶體，就要把它寫進範本，即使用的是預設值。

- **IN_SYNC**：範本明確設定逾時為 10 秒，實際值是 30 秒，所以函式會標示為 MODIFIED。
- **只列出記憶體**：記憶體沒有寫在範本裡，不會被比對；範本有設定而且被改過的是逾時。
- **兩項都列出**：函式原本使用記憶體的預設值，範本沒有明確設定，漂移偵測不會把這項變更列出來。

官方文件：[以漂移偵測找出未受管理的組態變更](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html)

</Quiz>

<Quiz
  qnum={48}
  total={65}
  question="一個 Lambda 函式以別名 live 對外服務，並以 CodeDeploy 的 LambdaCanary10Percent10Minutes 組態部署。部署群組綁定了一個 CloudWatch 警報，當別名 live 的整體錯誤率超過 5% 時自動回復。上次發布的新版本有 30% 的請求失敗，警報在前 10 分鐘卻沒有觸發，其餘流量照常切到新版本。舊版本的錯誤率接近 0。要在新版本只承接 10% 流量時就能自動回復，應做哪個調整？"
  options={[
    '警報改為只計算新版本（ExecutedVersion 維度）的錯誤率',
    '部署組態改為 LambdaLinear10PercentEvery1Minute',
    '警報仍計算整體錯誤率，觸發門檻由 5% 降為 4%',
    '部署組態改為 LambdaCanary10Percent30Minutes',
  ]}
  answer={0}>

**正解：A**

金絲雀階段的新版本只有 10% 流量，整體錯誤率是 10% × 30% = **3%**，低於 5% 的門檻，所以警報沒有觸發。Lambda 的 `Errors` 與 `Invocations` 指標可以用 **`ExecutedVersion`** 維度區分版本；只看新版本時，錯誤率就是 30%，警報會觸發回復。

- **線性部署**：整體錯誤率要到新版本承接 20% 流量時才會達到 6%，這時已經超過題目限定的 10%。
- **降低門檻**：整體錯誤率只有 3%，仍低於 4%，警報還是不會觸發。
- **延長金絲雀階段**：觀察時間變長，但流量比例不變，整體錯誤率仍是 3%。

官方文件：[以 CloudWatch 指標監控 Lambda](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics.html)

</Quiz>

<Quiz
  qnum={49}
  total={65}
  question="某設計工作室的 React 前端存放在 GitHub。設計師要在合併前檢視每個 pull request 的成果，所以每個 pull request 都要有自己的 HTTPS 網址，關閉後也不能留下閒置的環境。main 分支則部署到公司的自訂網域。團隊只有兩個人，不想自行維護建置與部署流程。哪個做法最合適？"
  options={[
    '以 Elastic Beanstalk 為各分支建立環境，並以 CNAME 交換切換版本',
    '以 CloudFront 持續部署建立預備散佈，並以指定標頭將請求導向它',
    '以 AWS Amplify Hosting 連接儲存庫，並將 main 分支對應到自訂網域',
    '以 CodePipeline 將建置結果部署到 S3，並以 CloudFront 綁定自訂網域',
  ]}
  answer={2}>

**正解：C**

**Amplify Hosting** 連接 Git 儲存庫後，會代管建置、部署、CDN 與憑證。開啟**網頁預覽**（web previews）後，每個 pull request 都會部署到獨立的網址，關閉或合併後就自動移除。

- **Elastic Beanstalk 環境**：環境要由團隊自行建立與終止，而且每個環境都會啟動 EC2 執行個體來提供靜態檔案。
- **CloudFront 預備散佈**：一個主要散佈只對應一個預備散佈，無法讓每個 pull request 都有自己的網址。
- **S3 與 CloudFront**：管線要由團隊自行維護，每個 pull request 的網址與清除也得另外開發。只有一個正式網站時，這是常見的做法。

官方文件：[提取請求的網頁預覽](https://docs.aws.amazon.com/amplify/latest/userguide/pr-previews.html)、[Amplify Hosting 使用者指南](https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html)

</Quiz>

<Quiz
  qnum={50}
  total={65}
  question="某團隊的 CodePipeline 先以 CodeDeploy 部署新版 Lambda 函式；部署階段成功後，下一個階段以 Lambda 叫用動作執行冒煙測試函式。測試函式的日誌顯示檢查全部通過，20 秒內就正常結束，也沒有任何錯誤；這個動作卻一直停在執行中，最後逾時失敗。測試函式在結束前還要做什麼？"
  options={[
    '呼叫 SignalResource，並帶入堆疊中的資源邏輯 ID',
    '呼叫 PutJobSuccessResult，並帶入事件中的工作 ID',
    '呼叫 PutLifecycleEventHookExecutionStatus，並帶入掛鉤執行 ID',
    '呼叫 SendTaskSuccess，並帶入事件中的任務權杖',
  ]}
  answer={1}>

**正解：B**

這個測試函式由**管線的 Lambda 叫用動作**執行。CodePipeline 會在事件中傳入工作 ID，並等函式以 **PutJobSuccessResult** 或 PutJobFailureResult 回報結果；函式正常結束並不算回報，所以動作會停在執行中直到逾時。函式的執行角色也要有呼叫這兩個 API 的權限。

- **SignalResource**：它通知 CloudFormation，設有建立政策的資源已經就緒；這個動作等的是管線工作的結果，不是堆疊的訊號。
- **部署掛鉤的回報 API**：只有 CodeDeploy 的部署掛鉤會等這個回報；這裡的部署階段已經成功，測試函式是由管線動作叫用。
- **SendTaskSuccess**：它回報的對象是 Step Functions 中等待任務權杖的步驟；這條管線沒有用到狀態機，事件中也不會有任務權杖。

官方文件：[在 CodePipeline 管線中叫用 Lambda 函式](https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-invoke-lambda-function.html)

</Quiz>

<Quiz
  qnum={51}
  total={65}
  question="管線會為每個 pull request 建立一個 CloudFormation 測試堆疊，測試完就刪除。整合測試把報表寫入堆疊中的 S3 貯體，這個貯體沒有設定 DeletionPolicy。某次刪除因為貯體裡還有報表而失敗，堆疊狀態為 DELETE_FAILED；管線接著以 FORCE_DELETE_STACK 刪除模式再執行一次 delete-stack。最後的結果是什麼？"
  options={[
    '堆疊刪除完成，貯體與報表一併刪除',
    '堆疊刪除完成，報表刪除，留下空的貯體',
    '堆疊刪除完成，貯體與報表留在帳號中',
    '堆疊停在 DELETE_FAILED，貯體與報表不變',
  ]}
  answer={2}>

**正解：C**

**FORCE_DELETE_STACK** 用來刪除卡在 DELETE_FAILED 的堆疊：刪不掉的資源會留下來，堆疊本身則刪除完成。貯體裡還有報表，所以無法刪除，之後也不再屬於任何堆疊。若要測完不留任何資源，管線應在刪除堆疊之前**先清空貯體**。

- **貯體一併刪除**：S3 不允許刪除還有物件的貯體，CloudFormation 也不會代為清空，強制模式沒有改變這一點。
- **只留下空貯體**：強制模式不會刪除貯體裡的物件；要清空貯體，可以由管線在刪除堆疊之前處理。
- **停在 DELETE_FAILED**：這是再用標準模式刪除的結果；強制模式會略過刪不掉的貯體，把堆疊刪除完成。

官方文件：[從 CloudFormation 主控台刪除堆疊](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html)、[DeletionPolicy 屬性](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html)

</Quiz>

## 第四部分 · 疑難排解與最佳化（第 52–65 題）

<Quiz
  qnum={52}
  total={65}
  question="訂房系統的訂單服務與付款服務都在 ECS 上執行，並以 AWS Distro for OpenTelemetry（ADOT）將追蹤送到 AWS X-Ray，取樣率為 100%。訂單服務用團隊自行撰寫的 HTTP 用戶端呼叫付款服務。現在每次訂房都會產生兩條追蹤，各自只包含一個服務；開發者想在同一條追蹤中比較兩個服務的耗時。哪個做法最合適？"
  options={[
    '將兩個服務的追蹤，送到同一個 ADOT 收集器',
    '建立 X-Ray 群組，以篩選條件涵蓋兩個服務',
    '在兩個服務的區段中，加入相同的註解鍵與值',
    '在服務間的 HTTP 請求中，帶上 X-Amzn-Trace-Id 標頭',
  ]}
  answer={3}>

**正解：D**

X-Ray 以**追蹤 ID** 把各服務的區段組成一條追蹤。付款服務收到的請求沒有**追蹤標頭**，就會產生新的追蹤 ID。常見的 HTTP 用戶端由檢測程式庫自動加上標頭；自行撰寫的用戶端則要由程式把目前的追蹤 ID 與父區段 ID 放進 X-Amzn-Trace-Id。

- **同一個收集器**：收集器只負責接收與轉送；付款服務沒有收到上游的追蹤 ID，仍會開始一條新的追蹤。
- **X-Ray 群組**：群組以篩選條件彙整符合的追蹤，並不改變每條追蹤包含哪些服務。
- **相同的註解**：註解可以用來搜尋同一筆訂房的兩條追蹤，但追蹤 ID 仍然不同，兩條追蹤不會合併。

官方文件：[X-Ray 概念：追蹤標頭](https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html)

</Quiz>

<Quiz
  qnum={53}
  total={65}
  question="使用者把照片上傳到 S3 貯體的 uploads/ 前綴，事件通知觸發函式，函式再把縮圖寫回同一個前綴。上線後，每上傳一張照片，函式都會連續執行約 16 次才停止，RecursiveInvocationsDropped 指標也開始出現數值。合作夥伴只獲准讀取這個貯體，縮圖必須留在裡面。哪個做法最合適？"
  options={[
    '將縮圖寫到 thumbs/ 前綴，並以 uploads/ 篩選事件',
    '將縮圖寫到另一個貯體，並沿用目前的事件通知',
    '將函式的遞迴迴圈偵測由 Terminate 改為 Allow',
    '將函式的保留並行設為 1，並將非同步重試次數設為 0',
  ]}
  answer={0}>

**正解：A**

縮圖寫回觸發用的前綴，又會產生新的事件，形成**遞迴迴圈**；Lambda 偵測到後，預設在約 16 次時中止。縮圖改放 thumbs/，事件通知只比對 uploads/，函式的輸出就不會再觸發自己。AWS 建議輸入與輸出使用不同的貯體；必須放在同一個貯體時，就要以**前綴或後綴**分開。

- **另一個貯體**：這樣確實能中斷迴圈，但合作夥伴只能讀取原本的貯體，看不到縮圖。
- **改為 Allow**：這個設定會讓 Lambda 不再中止迴圈，函式將不停地觸發自己，費用也跟著增加。
- **限制並行與重試**：函式會變成一次只處理一個事件，但每張縮圖仍會產生新的事件，迴圈還在。

官方文件：[Lambda 遞迴迴圈偵測](https://docs.aws.amazon.com/lambda/latest/dg/invocation-recursion.html)

</Quiz>

<Quiz
  qnum={54}
  total={65}
  question="客服系統更新工單狀態時，程式先以 GetItem 讀取目前的狀態，再以 UpdateItem 寫入新狀態，最後把更新前與更新後的狀態寫進稽核紀錄。兩位客服幾乎同時更新同一張工單時，稽核紀錄有時會記下錯誤的更新前狀態。團隊要求這個值必須是該次更新實際取代的狀態。哪個做法最合適？"
  options={[
    '保留 GetItem，並將它的 ConsistentRead 設為 true',
    '移除 GetItem，並將 UpdateItem 的 ReturnValues 設為 UPDATED_OLD',
    '移除 GetItem，並將 UpdateItem 的 ReturnValues 設為 UPDATED_NEW',
    '保留讀取步驟，並將 GetItem 改為 TransactGetItems',
  ]}
  answer={1}>

**正解：B**

問題出在**讀取與寫入之間的空檔**：另一位客服可能剛好在這段時間更新了工單。UpdateItem 對單一項目是原子操作，把 **ReturnValues** 設為 UPDATED_OLD，回應就會帶回這次更新所取代的屬性值，中間沒有空檔，也不會多消耗讀取容量。

- **強一致性讀取**：它能讀到讀取當下的最新狀態，但在讀取與寫入之間，另一位客服仍可能先完成更新。
- **UPDATED_NEW**：它傳回更新後的狀態，程式本來就知道這個值，更新前的狀態仍然不明。
- **交易式讀取**：交易只涵蓋這次讀取；讀取結束後到寫入之前，狀態仍可能被另一位客服改掉。

官方文件：[使用 DynamoDB 的項目與屬性](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html)

</Quiz>

<Quiz
  qnum={55}
  total={65}
  question="某帳號的 Lambda 並行上限為 1,000。為了不讓其他函式占用付款函式的額度，團隊為付款函式設定 300 個保留並行；其他函式都沒有設定保留並行。促銷當天的尖峰，付款函式需要 400 個並行，其他函式合計需要 500 個。尖峰時會發生什麼情況？"
  options={[
    '付款函式會被節流，其他函式不會',
    '付款函式不會被節流，其他函式會',
    '付款函式與其他函式都會被節流',
    '付款函式與其他函式都不會被節流',
  ]}
  answer={0}>

**正解：A**

**保留並行**是保障，**同時也是上限**：付款函式最多只能有 300 個並行，需要 400 個時，超出的部分會被節流，即使帳號還有閒置的額度也不能借用。其他函式共用剩下的 1,000 − 300 = 700，足以應付 500 的需求。要解決問題，應把付款函式的保留並行提高到 400 以上。

- **只有其他函式被節流**：扣掉 300 個保留並行後，其他函式還有 700 可用，高於它們需要的 500；不夠用的是付款函式。
- **都會被節流**：付款函式超過 300 的需求會直接被節流，不會占用共用額度，所以其他函式可用的 700 不受影響。
- **都不會被節流**：合計需求 900 雖然低於帳號上限 1,000，但付款函式最多只能用到自己的 300 個保留並行。

官方文件：[設定 Lambda 函式的保留並行](https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html)

</Quiz>

<Quiz
  qnum={56}
  total={65}
  question="叫車平台的派車函式會把每筆訂單的等候秒數，以 JSON 格式寫入 CloudWatch Logs。營運團隊要在 5 分鐘內的平均等候時間超過 120 秒時收到警報，而且明天就要啟用。這個函式正處於程式碼凍結期，兩週內不能部署新版本。哪個做法最合適？"
  options={[
    '在函式中以嵌入式指標格式（EMF）輸出指標',
    '在函式中呼叫 PutMetricData，直接發布指標',
    '以 Logs Insights 查詢計算平均值，並加入儀表板',
    '為日誌群組建立指標篩選條件，由日誌產生指標',
  ]}
  answer={3}>

**正解：D**

等候秒數已經以 JSON 欄位寫在日誌裡，所以不必動函式：**指標篩選條件**可以比對日誌，把欄位的值發布成 CloudWatch 指標，再對 5 分鐘的平均值設定**警報**。它只處理建立之後寫入的日誌，正好符合明天啟用的需求。

- **EMF**：這種格式適合由函式直接在日誌中帶出指標，但要修改輸出並重新部署，凍結期內做不到。
- **PutMetricData**：這需要在程式中加入 API 呼叫並部署新版本，違反凍結期的限制。
- **Logs Insights 儀表板**：儀表板只顯示查詢結果，平均值超過 120 秒時不會通知任何人。

官方文件：[指標篩選條件的模式語法](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html)、[嵌入式指標格式與自訂指標](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html)

</Quiz>

<Quiz
  qnum={57}
  total={65}
  question="物流系統的 SQS 標準佇列保留訊息 4 天，並設有死信佇列。地址有誤的訊息會在下游維護期間反覆重試，移入死信佇列之前，最久會在來源佇列停留 3 天。客服每週只檢查一次死信佇列，所以每則訊息移入之後至少要保留 7 天。死信佇列的訊息保留期最少要設為幾天？"
  options={[
    '7 天',
    '10 天',
    '11 天',
    '14 天',
  ]}
  answer={1}>

**正解：B**

標準佇列的訊息移入死信佇列後，**保留期仍從最初送出的時間起算**。最久的訊息已經在來源佇列過了 3 天，之後還要保留 7 天，所以至少需要 3 + 7 = 10 天。FIFO 佇列則會在移入時重新計時。

- **7 天**：這是從移入死信佇列起算的結果；標準佇列不會重新計時，在來源佇列停留 3 天的訊息只會再保留 4 天。
- **11 天**：這是用來源佇列的保留期 4 天加上 7 天算出來的；訊息在來源佇列最久只會停留 3 天。
- **14 天**：這是 SQS 允許的最長保留期，能滿足需求，但不是最少的天數。

官方文件：[在 Amazon SQS 使用死信佇列](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)

</Quiz>

<Quiz
  qnum={58}
  total={65}
  question="付款函式會攔截所有例外，把警告寫入 CloudWatch Logs 後改回傳備用結果，因此 Errors 指標一直是 0。日誌平時就有大量已知的警告；每次改版後又常出現少量沒人看過的新警告，用字無法事先得知，團隊往往幾天後才從客訴發現問題。他們希望改版當天就能收到通知，也不安排人盯著日誌。哪個做法最合適？"
  options={[
    '為日誌群組建立日誌異常偵測器，並對偵測到的異常設定警報',
    '為 Errors 指標建立異常偵測模型，並設定對應的警報',
    '以自然語言產生 Logs Insights 查詢，並加入監控儀表板',
    '以 WARN 層級建立指標篩選條件，並對該指標設定警報',
  ]}
  answer={0}>

**正解：A**

**日誌異常偵測器**以機器學習從過去的日誌歸納出常見的訊息樣式，再定期比對新日誌，標出沒見過或數量異常的樣式，不必事先知道關鍵字。對偵測到的異常設定**警報**後，團隊在改版當天就會收到通知。

- **Errors 的異常偵測**：函式攔截了所有例外，Errors 一直是 0，沒有任何變化可以偵測。
- **Logs Insights 查詢**：要先知道該查什麼，也要有人去看儀表板；新警告的用字無法事先得知，團隊也不安排人盯著看。
- **WARN 指標篩選條件**：日誌平時就有大量已知警告，混入少數新警告，總數看不出差別；這個做法適合事先知道的字串或欄位。

官方文件：[CloudWatch Logs 日誌異常偵測](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/LogsAnomalyDetection.html)

</Quiz>

<Quiz
  qnum={59}
  total={65}
  question="某售票網站的函式以 ORM 連線 Aurora PostgreSQL，連線建立在處理常式外，並在同一個執行環境中重複使用。開賣時多半是寫入訂單，函式擴展到約 1,500 個執行環境；資料庫回報連線數過多，CPU 使用率卻不到 30%。團隊不打算改寫資料存取程式，也不能拒絕任何請求。哪個做法最合適？"
  options={[
    '改以 RDS Data API 執行 SQL 陳述式',
    '為叢集新增兩個 Aurora 複本',
    '在函式與叢集之間加入 RDS Proxy',
    '將函式的保留並行限制為 300',
  ]}
  answer={2}>

**正解：C**

每個執行環境都保持一條連線，1,500 條連線大多閒置，所以先用完的是**連線數**而不是 CPU。**RDS Proxy** 維護共用的連線集區，讓大量用戶端連線共用少量資料庫連線；函式改用代理的端點即可，資料存取程式幾乎不用動。

- **RDS Data API**：它以 HTTPS 執行 SQL，函式不必保持連線，但原本透過 ORM 與驅動程式的存取都要改寫，團隊不打算這麼做。
- **Aurora 複本**：複本只能分攤讀取；開賣時多半是寫入，這些連線仍集中在寫入執行個體。
- **限制保留並行**：連線數會降下來，但超過 300 個並行的請求會被節流，違反不能拒絕請求的要求。

官方文件：[搭配 Aurora 使用 Amazon RDS Proxy](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-proxy.html)

</Quiz>

<Quiz
  qnum={60}
  total={65}
  question="某函式以單一執行緒分析健檢影像，每次約 8 秒。函式的記憶體為 3,538 MB，相當於 2 個 vCPU；執行期間 CPU 使用率約 50%，實際用到的記憶體不到 1 GB。每次分析都包含左、右兩張大小相近、互不相依的影像。團隊要讓每次執行在 5 秒內完成，運算費用也不能增加。哪個做法最合適？"
  options={[
    '維持單一執行緒，並將記憶體提高到 10,240 MB',
    '維持單一執行緒，並為別名設定佈建並行',
    '以兩個行程平行處理，並將記憶體提高到 10,240 MB',
    '以兩個行程平行處理，並維持目前的記憶體',
  ]}
  answer={3}>

**正解：D**

2 個 vCPU 的使用率只有 50%，代表單一執行緒只用滿其中 1 個。兩張影像互不相依，交給兩個行程就能同時用滿 2 個 vCPU，時間約為 8 ÷ 2 = 4 秒；記憶體不變，用量也從 3,538 MB × 8 秒，約 27.6 GB-秒，減為一半。**加記憶體會增加 vCPU**，但超過 1 個 vCPU 的部分，只有**能平行執行的程式**才用得到。

- **只加記憶體**：單一執行緒最多只能用滿 1 個 vCPU，再多的 vCPU 也用不到；執行時間不變，費用反而增加。
- **佈建並行**：它縮短的是冷啟動；這 8 秒都花在運算，執行時間不會改變。
- **平行處理並加記憶體**：時間可以降到約 4 秒，但 10 GB × 4 秒 = 40 GB-秒，高於目前的約 27.6 GB-秒，費用會增加。

官方文件：[設定 Lambda 函式的記憶體](https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html)

</Quiz>

<Quiz
  qnum={61}
  total={65}
  question="影像平台以 ECS 服務處理 SQS 佇列中的轉檔工作。每個任務一次處理一件，每件約 60 秒，過程大多在等待外部編碼服務，CPU 使用率約 15%。外部服務每晚的額度為 3,000 件，等候中的工作超過這個數量時，要通知值班人員加購額度；另外，任務數要隨積壓增減，新工作一般在 5 分鐘內就要開始處理。哪兩項設定最合適？（選兩項）"
  options={[
    '對 ApproximateNumberOfMessagesVisible 超過 3,000 設定警報',
    '以處理中的訊息數為指標，建立目標值為 5 的目標追蹤政策',
    '以每個任務分攤的可見訊息數為指標，建立目標值為 5 的目標追蹤政策',
    '對 ApproximateAgeOfOldestMessage 超過 300 秒設定警報',
    '以服務的平均 CPU 使用率為指標，建立目標值為 50% 的目標追蹤政策',
  ]}
  answer={[0, 2]}>

**正解：A、C**

要不要加購額度，看的是等候中的**件數**，所以對 ApproximateNumberOfMessagesVisible 設定警報。擴展則看**每個任務分攤的積壓**：每件 60 秒、5 分鐘內要開始處理，每個任務最多分攤 300 ÷ 60 = 5 件。可見訊息數除以執行中的任務數會隨任務增加而下降，適合用目標追蹤維持。

- **處理中的訊息數**：每個任務一次只處理一件，這個數字最多等於任務數，看不出還有多少工作在等候。
- **最舊訊息的存在時間**：它反映的是等候時間；等候中的工作有沒有超過 3,000 件，從這個指標看不出來。
- **CPU 使用率**：任務大多在等待外部服務，積壓再多 CPU 也只有約 15%，到不了 50%，任務數不會增加。

官方文件：[依 Amazon SQS 佇列擴展](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html)、[以指標數學建立目標追蹤擴展政策](https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking-metric-math.html)

</Quiz>

<Quiz
  qnum={62}
  total={65}
  question="某 REST API 以 Lambda 代理整合提供對帳檔下載，函式使用 Node.js 24.x。檔案小時一切正常；超過約 6 MB 時，用戶端收到 502，函式日誌顯示回應大小超過上限。最大的對帳檔約 40 MB，函式幾秒內就能產生完。用戶端是合作夥伴的系統，無法修改，對方的防火牆也只允許連線到這個 API 的網域。哪個做法最合適？"
  options={[
    '將檔案寫入 S3，並在回應中傳回預簽章 URL',
    '將函式與 API 整合都改為回應串流模式',
    '在 REST API 啟用回應壓縮，門檻設為 1 MB',
    '將 REST API 改為 HTTP API，直接傳回檔案',
  ]}
  answer={1}>

**正解：B**

Lambda **同步叫用的回應上限是 6 MB**，超過時叫用失敗，API Gateway 就回傳 502。改為**回應串流**後，函式把檔案分段送出，單次回應最多 200 MB，40 MB 的檔案可以在同一個回應中傳完，網域與用戶端都不必改變。如果用戶端可以修改，也能連到 S3，就適合先把檔案寫入 S3，再傳回預簽章 URL。

- **S3 預簽章 URL**：這是交付大檔最常見的做法，但用戶端無法修改，防火牆也不允許連線到 S3 的網域。
- **回應壓縮**：壓縮是 API Gateway 收到函式回應之後才做的；超過 6 MB 的回應在 Lambda 端就已經失敗。
- **HTTP API**：6 MB 是 Lambda 同步叫用的上限，換成 HTTP API 之後依然存在。

官方文件：[設定 Lambda 函式的回應串流](https://docs.aws.amazon.com/lambda/latest/dg/configuration-response-streaming.html)、[Lambda 配額](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)

</Quiz>

<Quiz
  qnum={63}
  total={65}
  question="某函式連接兩個可用區的私有子網路 10.0.1.0/24 與 10.0.2.0/24，查詢同一個 VPC 中的 RDS for MySQL。約有一半的執行環境連線逾時，其餘正常。資料庫的安全群組只允許來自 10.0.1.0/24 的 3306 連接埠；兩個子網路都使用允許所有流量的預設 NACL。函式必須繼續使用兩個可用區。哪個做法最合適？"
  options={[
    '在函式的安全群組，允許來自資料庫安全群組的 3306 連接埠',
    '在第二個子網路的 NACL，允許 1024 至 65535 連接埠傳入',
    '在資料庫的安全群組，允許來自函式安全群組的 3306 連接埠',
    '在第二個子網路的路由表，新增指向 NAT gateway 的路由',
  ]}
  answer={2}>

**正解：C**

只有 10.0.2.0/24 的執行環境會逾時，因為**資料庫的安全群組**沒有允許這個來源。規則的來源改用**函式的安全群組**後，不論執行環境在哪個子網路、使用哪個 IP，都符合規則；日後新增子網路也不必修改。

- **函式安全群組的傳入規則**：連線由函式發起，安全群組又會記住連線狀態，回應本來就能進來；被擋下的是進入資料庫的流量。
- **NACL 規則**：預設 NACL 已經允許所有流量，回應封包不會在這裡被擋下。
- **NAT gateway 路由**：函式與資料庫在同一個 VPC，流量走本機（local）路由，用不到 NAT gateway。

官方文件：[安全群組規則](https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html)、[讓 Lambda 函式存取 VPC 中的資源](https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html)

</Quiz>

<Quiz
  qnum={64}
  total={65}
  question="查價函式的 p95 延遲高達 2.6 秒。開發者整理了一天的日誌與 Lambda Insights 指標：平均 Duration 為 2,400 毫秒；只有 1% 的叫用出現 Init Duration，約 500 毫秒；每次叫用的 CPU 時間約 90 毫秒；記憶體設定為 1,024 MB，Max Memory Used 約 140 MB。哪個推論最符合這些資料？"
  options={[
    '大部分延遲來自冷啟動的初始化階段',
    '函式的記憶體不足，程式頻繁回收記憶體',
    '函式分到的 CPU 不足，運算占滿執行時間',
    '函式大部分時間在等待下游服務回應',
  ]}
  answer={3}>

**正解：D**

每次執行 2,400 毫秒，CPU 只工作約 90 毫秒，其餘時間函式都在**等待 I/O**，例如下游 API 或資料庫的回應。這時加記憶體或設定佈建並行都幫助不大；應先用**追蹤**找出最慢的下游呼叫，再改善那個呼叫。

- **冷啟動**：只有 1% 的叫用經過初始化，而且只多約 500 毫秒；其餘 99% 沒有冷啟動，平均仍要約 2.4 秒。
- **記憶體不足**：最多只用到 1,024 MB 中的約 140 MB，離上限還很遠。
- **CPU 不足**：每次 2,400 毫秒中只用了約 90 毫秒的 CPU 時間，不到 4%；運算若是瓶頸，這個數字會高得多。

官方文件：[使用 Lambda Insights](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Lambda-Insights.html)、[使用 CloudWatch Logs 監控 Lambda 函式](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs.html)

</Quiz>

<Quiz
  qnum={65}
  total={65}
  question="電商網站的分類頁透過 DAX 叢集以 Query 讀取商品清單，但快取命中率接近 0，DynamoDB 的 RCU 也沒有下降。所有讀取都設定 ConsistentRead=true。每個分類平均約 20 分鐘才有人瀏覽一次；項目快取與查詢快取的 TTL 都是預設的 5 分鐘；節點的記憶體只用了約 30%，沒有逐出任何資料。分類頁可以顯示 1 小時內的舊資料。哪兩項變更要一起進行？（選兩項）"
  options={[
    '將查詢快取的 TTL 提高到 1 小時',
    '將讀取要求改為最終一致性讀取',
    '將叢集的節點數增加到 5 個',
    '將節點改為記憶體較大的類型',
    '將項目快取的 TTL 提高到 1 小時',
  ]}
  answer={[0, 1]}>

**正解：A、B**

DAX 會把**強一致性讀取**直接轉給 DynamoDB，結果也不放進快取，所以要先改為最終一致性讀取。改完之後，每個分類平均 20 分鐘才讀取一次，5 分鐘的 TTL 早已到期，因此 Query 使用的**查詢快取**也要拉長 TTL。寫入不會更新查詢快取，清單最久會舊 1 小時，正好在可接受的範圍內。

- **增加節點**：節點變多能提高讀取吞吐量與可用性，但清單在快取中保留的時間不變，20 分鐘後仍然已經到期。
- **較大的節點**：記憶體只用了約 30%，也沒有逐出資料，空間不足不是命中率低的原因。
- **項目快取 TTL**：這個快取存放 GetItem 與 BatchGetItem 讀到的項目；分類頁用的是 Query，結果放在查詢快取。

官方文件：[DAX 與 DynamoDB 的一致性模型](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.consistency.html)、[管理 DAX 叢集：設定 TTL](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.cluster-management.html)

</Quiz>

</ExamMode>

---

👉 回去複習：[考前速查與選型決策](./cheatsheet.md)
