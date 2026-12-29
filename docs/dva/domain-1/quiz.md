---
sidebar_position: 8
title: Domain 1 練習題
---

# Domain 1 原創練習題（仿官方考題風格）

先自己點選答案，再按「**顯示答案與解析**」。本頁對齊 DVA-C03 官方題型：**情境式題幹、開發者視角**，考的是**開發細節與取捨**（並發、版本別名、重試、冷啟動、整合方式、索引設計、一致性、事件驅動流程…），而非 SAA 那種純架構選型。選項皆為合理的 AWS 做法（誘答選項不會明顯錯誤），部分題用「**最少程式碼變更／最符合最佳實務／最具成本效益**」等**限定詞**逼你比較。包含**單選**與**複選**（Choose TWO）兩種題型。題目為**原創**內容（非真實考題）。

<QuizProgress />

<Quiz
  qnum={1}
  total={22}
  question="一個 AWS 帳號在東京 Region 的 Lambda 並行上限是 1,000。訂單函式設有 300 個保留並行；付款函式設有 200 個保留並行，其中 100 個再設為佈建並行。報表函式沒有保留並行，只有 50 個佈建並行，用量也不會超過這個數字。其餘函式都沒有並行設定，尖峰時合計最多可以使用多少並行？"
  options={[
    '350',
    '400',
    '450',
    '500',
  ]}
  answer={2}>

**正解：C**

保留並行會先從帳號上限扣除。函式有**保留並行**時，它的**佈建並行**已經包含在裡面；沒有保留並行的函式，佈建並行則直接占用共用額度。所以是 1,000 − 300 − 200 − 50 = 450。

- **350**：這是 1,000 − 300 − 200 − 100 − 50。付款函式的 100 個佈建並行已經算在它的保留並行裡，不能再扣一次。
- **400**：這是 1,000 − 300 − 200 − 100。它重複扣除付款函式的佈建並行，又漏掉報表函式的 50 個。
- **500**：這是 1,000 − 300 − 200。它漏掉報表函式的 50 個佈建並行，這些容量一直被占用，其他函式不能使用。

官方文件：[了解 Lambda 函式的擴展](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html)、[設定佈建並行](https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html)

</Quiz>

<Quiz
  qnum={2}
  total={22}
  question="某保險公司的保費試算服務使用 API Gateway REST API 與一支 Lambda 函式，每次發版都會同時修改請求模型與函式程式碼，並重新部署 API。公司要求：正式環境出問題時，值班人員只要將 prod 階段切回先前的 API 部署，不做其他動作，API 定義與函式程式碼就都要回到當時的狀態。REST API 的整合應該怎麼設定？"
  options={[
    '指向不含限定詞的函式 ARN，每次發版更新函式程式碼',
    '指向函式已發布版本的 ARN，每次發版改為新的版本',
    '指向函式 prod 別名的 ARN，每次發版將別名移到新版本',
    '以階段變數帶入函式的版本，每次發版更新變數的值',
  ]}
  answer={1}>

**正解：B**

API 部署是 API 定義的**快照**，整合所指向的 ARN 也在裡面。整合寫的是**已發布版本**的 ARN 時，切回先前的部署就會叫用當時的版本。已發布版本的程式碼不會再改變，所以兩者會一起回到原來的狀態。

- **不含限定詞的 ARN**：這樣會叫用 `$LATEST`，也就是最近一次更新的程式碼；切回先前的部署不會改變它。
- **prod 別名**：別名指向哪個版本，不會記錄在 API 部署的快照裡。切回先前的部署後，別名仍指向新版本，值班人員還要再移動別名。
- **階段變數**：變數的值屬於階段，不在部署的快照裡。切回先前的部署後，變數仍是新的版本號。

官方文件：[管理 Lambda 函式版本](https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html)

</Quiz>

<Quiz
  qnum={3}
  total={22}
  question="一支以 Node.js 24 撰寫的 Lambda 函式一天只被叫用幾十次，冷啟動約 4 秒。它在處理常式外依序連接四個外部服務，但一個請求通常只用到其中一個；部署套件解壓縮後有 180 MB，大部分是程式沒有引用的套件。團隊不接受閒置時也要付費的做法。哪些做法能縮短冷啟動時的回應時間？（選兩項）"
  options={[
    '第一次用到某個服務時才建立連線，並保存在全域變數中',
    '以打包工具重新打包，只保留程式實際引用的模組',
    '發布版本並建立別名，再為別名設定佈建並行',
    '啟用 SnapStart，再透過別名叫用已發布的版本',
    '將所有相依套件移到 Lambda 層，再由函式引用',
  ]}
  answer={[0, 1]}>

**正解：A、B**

冷啟動的時間主要花在下載套件與執行初始化程式碼。**延遲初始化**讓多數請求只等一個連線，同一個執行環境之後的叫用會沿用全域變數裡的連線；**縮小部署套件**則減少下載與解壓縮的時間。兩者都不會產生閒置費用。

- **佈建並行**：它能消除多數冷啟動，但預先備妥的執行環境在閒置時也要付費，違反團隊的條件。
- **SnapStart**：這項功能支援 Java、Python 與 .NET，不支援 Node.js。
- **Lambda 層**：層的內容仍要在冷啟動時下載與解壓縮，沒有引用的套件也還在，總大小不變。

官方文件：[使用 Lambda 函式的最佳實務](https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html)、[了解 Lambda 執行環境生命週期](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html)

</Quiz>

<Quiz
  qnum={4}
  total={22}
  question="團隊向廠商購買了一個 Lambda 程式套件，它只會從環境變數 LICENSE_KEY 讀取授權碼，程式碼不能修改。開發者對這支函式只有唯讀權限，平時要在主控台查看記憶體、逾時與 VPC 設定。資安規定開發者不得看到授權碼的明文。哪個做法最合適？"
  options={[
    '以客戶託管金鑰加密環境變數，並且不授權開發者用它解密',
    '將授權碼存成 SecureString 參數，並加入參數與機密擴充功能',
    '將授權碼存入 Secrets Manager，並授權執行角色讀取它',
    '在開發者的 IAM 政策中，拒絕讀取這支函式的組態設定',
  ]}
  answer={0}>

**正解：A**

以**客戶託管金鑰**加密環境變數後，沒有這把金鑰 **`kms:Decrypt`** 權限的人仍能查看函式的其他設定，但看不到變數的值。Lambda 會在執行環境中提供解密後的變數，廠商的程式不必修改。

- **SecureString 與擴充功能**：程式要向擴充功能的本機 HTTP 端點取值，而這份程式碼只讀環境變數，又不能修改。
- **Secrets Manager**：廠商的程式不會呼叫 Secrets Manager，程式碼又不能修改，函式因此拿不到授權碼。
- **拒絕讀取函式設定**：開發者會連記憶體、逾時與 VPC 設定都看不到，但這些是他們平時要查看的內容。

官方文件：[使用 Lambda 環境變數](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html)

</Quiz>

<Quiz
  qnum={5}
  total={22}
  question="發票系統的 Lambda 函式由 S3 事件非同步叫用，失敗目的地設為一個 SQS 佇列。函式以 try/catch 包住整段處理，遇到錯誤就記錄一行日誌，然後正常結束。上週日誌中有 40 筆資料庫寫入錯誤，佇列中卻只有幾筆函式逾時的事件。怎麼讓寫入失敗的事件也進入佇列？"
  options={[
    '在 catch 區塊記錄日誌後，重新擲出原本的例外',
    '在執行角色加上對該佇列的 sqs:SendMessage 權限',
    '將函式的死信佇列（DLQ）也設為同一個 SQS 佇列',
    '將非同步叫用失敗後的重試次數設為最大值 2',
  ]}
  answer={0}>

**正解：A**

Lambda 依**叫用結果**判斷成敗。例外被攔下後正常結束，對 Lambda 來說就是成功，所以不會重試，也不會送到**失敗目的地**。重新擲出例外後，這次叫用就算失敗，重試用盡時，事件會進入佇列。

- **sqs:SendMessage 權限**：逾時的事件已經出現在佇列，表示執行角色有權限寫入。
- **死信佇列**：它只接收叫用失敗的事件；這些叫用正常結束，不會有事件送出。
- **提高重試次數**：函式正常結束，Lambda 沒有看到失敗，因此一次也不會重試。

官方文件：[保留非同步叫用的紀錄](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html)

</Quiz>

<Quiz
  qnum={6}
  total={22}
  question="某物流公司以 API Gateway HTTP API 提供運單服務。員工從公司自己的 OIDC 身分系統登入，前端只會取得一個 JWT 存取權杖；權杖含有 API 所需的 scope，效期固定為 8 小時，團隊無法變更。員工離職時，人資系統會立即將帳號寫入 DynamoDB 的停用名單。公司要求，帳號寫入名單後最慢 10 分鐘，這位員工手上的權杖就不能再呼叫 API。哪個授權方式最合適？"
  options={[
    'Cognito 使用者池授權方，並在方法上設定 scope',
    'Lambda 授權方，並將授權結果快取 300 秒',
    'IAM 授權，並在角色的政策中限制可呼叫的路由',
    'JWT 授權方，並在路由上設定所需的 scope',
  ]}
  answer={1}>

**正解：B**

要依公司自己的資料決定是否放行時，可以用 **Lambda 授權方**執行自訂的檢查：先驗證 JWT 的簽章、發行者與到期時間，再查詢 DynamoDB 的**停用名單**。授權結果快取 300 秒，也就是 5 分鐘，所以帳號寫入名單後，權杖最慢約 5 分鐘就會被拒絕，在 10 分鐘的要求之內。

- **Cognito 使用者池授權方**：這種授權方用於 REST API，而且只接受使用者池簽發的權杖；這裡是 HTTP API，權杖來自公司自己的身分系統。
- **IAM 授權**：請求要以 AWS 憑證簽署，而前端只有身分系統的權杖。
- **JWT 授權方**：它只檢查權杖本身，例如簽章、發行者、到期時間與 scope，不會查詢停用名單。離職員工的權杖在到期前仍可使用，最長 8 小時。

官方文件：[HTTP API 的 Lambda 授權方](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html)、[以 JWT 授權方控制 HTTP API 的存取](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html)

</Quiz>

<Quiz
  qnum={7}
  total={22}
  question="前端網站（https://app.example.com）從瀏覽器以 POST 呼叫另一個網域的 API Gateway REST API。POST 方法使用非代理的 Lambda 整合，函式只傳回訂單資料，由對應範本轉成回應內容。開發者自行建立 OPTIONS 方法後，預檢已經通過，函式也正常執行，瀏覽器卻回報 POST 的回應缺少 Access-Control-Allow-Origin。這個標頭應該加在哪裡？"
  options={[
    '函式傳回物件中的 headers 欄位',
    'OPTIONS 的方法回應與整合回應',
    'POST 的方法回應與整合回應',
    'DEFAULT_4XX 與 DEFAULT_5XX 閘道回應',
  ]}
  answer={2}>

**正解：C**

在**非代理整合**中，HTTP 回應由 API Gateway 組成：方法回應先宣告標頭，**整合回應**再設定它的值。缺少標頭的是 POST 的實際回應，所以要在 POST 上設定。

- **函式傳回的 headers**：非代理整合會把函式傳回的物件當成資料，headers 欄位不會變成 HTTP 標頭。使用 Lambda 代理整合時，這就是正確的位置。
- **OPTIONS 的回應**：預檢已經通過，缺少標頭的是 POST 的實際回應。
- **閘道回應**：這裡設定的是 API Gateway 自己產生的錯誤回應，例如授權失敗；這個請求正常執行了函式，不會用到它。

官方文件：[為 REST API 啟用 CORS](https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-cors.html)

</Quiz>

<Quiz
  qnum={8}
  total={22}
  question="某電商的 Orders 資料表以 userId 為分區鍵、orderId 為排序鍵；orderId 以建立時間開頭，例如 20261224T093015-7F3A，每個項目另有 createdAt 屬性。資料表已經上線，每秒寫入數千筆訂單，有些企業客戶累積了數十萬筆。團隊要新增一頁，列出某位使用者在指定日期範圍內的訂單。哪個做法的讀取與寫入成本最低？"
  options={[
    '建立 userId 與 createdAt 的 LSI，對它執行 Query',
    '對資料表執行 Query，以 FilterExpression 限定 createdAt',
    '建立 userId 與 createdAt 的 GSI，對它執行 Query',
    '對資料表執行 Query，以 BETWEEN 條件限定排序鍵',
  ]}
  answer={3}>

**正解：D**

orderId 以時間開頭，依字串排序就等於依時間排序。對**排序鍵**使用 **`BETWEEN`** 鍵條件時，Query 只讀取範圍內的項目，也不必為索引付出額外的寫入與儲存成本。

- **新的 LSI**：這種索引只能和資料表一起建立，而這個資料表已經上線；它也會增加寫入成本。
- **FilterExpression**：篩選發生在讀取之後，這位使用者的所有訂單都會計入讀取容量，企業客戶可能有數十萬筆。
- **新的 GSI**：它查得到結果，但每筆新訂單都要多寫一次索引，寫入成本增加。

官方文件：[查詢 DynamoDB 資料表](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html)、[Query 的篩選條件表達式](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.FilterExpression.html)

</Quiz>

<Quiz
  qnum={9}
  total={22}
  question="訂票網站在付款前，要從 DynamoDB 讀取購物車中 20 個座位的價格。各座位的項目互不相關，分區鍵都不同，每個項目小於 4 KB，後台隨時可能調整價格。付款前讀到的價格必須反映所有已經成功的更新，請求次數與消耗的讀取容量也要最少。哪個做法最合適？"
  options={[
    '以一個 ConsistentRead 為 true 的 BatchGetItem 讀取',
    '以多個 ConsistentRead 為 true 的 GetItem 平行讀取',
    '以一個 ConsistentRead 維持預設值的 BatchGetItem 讀取',
    '以一個包含所有座位項目的 TransactGetItems 讀取',
  ]}
  answer={0}>

**正解：A**

**強一致性讀取**會反映讀取前所有成功的寫入，每 4 KB 使用 1 個讀取容量單位。BatchGetItem 設定 **`ConsistentRead`** 後，一個請求就能讀完 20 個座位，共 20 個單位。

- **平行的 GetItem**：消耗的讀取容量與正確做法相同，但要送出 20 個請求。
- **預設的一致性**：預設是最終一致性讀取，只用 10 個單位，但可能讀到調整前的價格。
- **TransactGetItems**：交易讀取每 4 KB 要用 2 個單位，共 40 個；各座位互不相關，不需要同一時間點的快照。

官方文件：[DynamoDB 讀取一致性](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html)

</Quiz>

<Quiz
  qnum={10}
  total={22}
  question="某疫苗倉儲公司的溫度感測器將讀數寫入一個 DynamoDB 資料表。感測器數量固定，未來一年也不會增加，所以資料表的流量日夜幾乎不變：每秒寫入 1,450 到 1,500 次，每次不到 1 KB，平均分散在各分區鍵。團隊要求寫入不能被節流，輸送量的費用則越低越好。哪種容量設定最合適？"
  options={[
    '隨需容量模式，並保留預設輸送量設定',
    '佈建容量模式，並以自動擴展調整容量',
    '佈建容量模式，並以排程動作調整容量',
    '佈建容量模式，並固定為尖峰時的容量',
  ]}
  answer={3}>

**正解：D**

每次寫入不到 1 KB，會耗用 1 個 WCU，所以每秒最多 1,500 次寫入需要 **1,500 WCU**。流量日夜幾乎不變，固定佈建這個容量時，使用率一直在 96% 以上，幾乎沒有閒置；使用率這麼高時，**佈建容量**的每次寫入費用低於隨需模式。

- **隨需容量模式**：它依請求計費，適合難以預測或經常閒置的流量。這裡的容量全天幾乎都用滿，改用隨需模式會付出更多費用。
- **自動擴展**：它會保留緩衝：目標使用率最高只能設為 90%，每秒寫入 1,500 次時，就要佈建約 1,667 WCU。流量固定時，多出來的容量只會增加費用。
- **排程動作**：它適合每天在固定時段升降的流量。這裡的流量日夜幾乎不變，任何時段調低容量，都可能讓寫入被節流。

官方文件：[DynamoDB 佈建容量模式](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html)、[DynamoDB 隨需容量模式](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html)

</Quiz>

<Quiz
  qnum={11}
  total={22}
  question="開發者以自訂迴圈包住 DynamoDB 的寫入呼叫，迴圈最多執行 5 次，每次固定等待 100 毫秒；SDK 的最大嘗試次數是 3（含第一次），並使用內建的指數退避與抖動。資料表被節流時，同一筆寫入最多會送出 15 次，讓節流更嚴重。團隊要求每筆寫入最多送出 5 次，重試的等待時間要逐次拉長並隨機錯開。哪個做法最合適？"
  options={[
    '將自訂迴圈減為 2 次，並保留 SDK 目前的設定',
    '移除自訂迴圈，並將 SDK 的最大嘗試次數設為 5',
    '保留自訂迴圈，並將 SDK 的重試模式改為 adaptive',
    '保留自訂迴圈，並將 SDK 的最大嘗試次數設為 1',
  ]}
  answer={1}>

**正解：B**

兩層都重試時，次數會**相乘**，5 × 3 = 15。只在 SDK 這一層重試時，最大嘗試次數 5 就是總次數；SDK 內建的**指數退避加抖動**也符合等待方式的要求。

- **迴圈減為 2 次**：總次數是 2 × 3 = 6，超過 5 次的上限。
- **adaptive 模式**：這個模式會在被節流時降低送出請求的速率，但迴圈與 SDK 的次數仍然相乘，最多還是 15 次。
- **SDK 只嘗試 1 次**：總次數是 5 × 1 = 5，但迴圈每次固定等待 100 毫秒，不會逐次拉長，也不會錯開。

官方文件：[AWS SDK 的重試行為](https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html)

</Quiz>

<Quiz
  qnum={12}
  total={22}
  question="某影像後製平台讓合作片商的員工從瀏覽器上傳字幕檔，並存放在 S3，每個檔案都不到 2 MB。片商的防火牆只放行平台 API 的網域，其他網域一律封鎖。瀏覽器中不能出現 AWS 憑證，平台也不想撰寫或維護接收檔案的程式。哪個做法最合適？"
  options={[
    '由後端以 AssumeRole 取得臨時憑證，並交給前端的 SDK',
    '由後端為 PutObject 產生預簽章 URL，並交給前端上傳',
    '由 API Gateway 以 S3 服務整合接收檔案，並寫入貯體',
    '由後端建立 S3 分段上傳，並為每個分段產生一個預簽章 URL',
  ]}
  answer={2}>

**正解：C**

以 API Gateway REST API 的 **S3 服務整合**接收檔案，並將上傳路徑設在平台 API 的網域下，瀏覽器就只會連到這個網域。API Gateway 會以 IAM 角色將物件寫入貯體，平台不必撰寫接收檔案的程式。每個檔案不到 2 MB，也低於 API Gateway **10 MB** 的請求內容上限。

- **臨時憑證**：它們仍是 AWS 憑證，會出現在瀏覽器中；前端的 SDK 也會直接連到 S3 的網域，被防火牆擋下。
- **PutObject 的預簽章 URL**：瀏覽器會用這個 URL 直接連到 S3 的網域，而片商的防火牆只放行平台 API 的網域。沒有這項限制時，它是常見的做法。
- **分段上傳的預簽章 URL**：這些 URL 指向 S3 的網域，片商的防火牆會擋下連線。分段上傳適合超過 5 GB，或需要逐段重傳的大型檔案。

官方文件：[Amazon API Gateway 的配額](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html)、[使用預簽章 URL](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)

</Quiz>

<Quiz
  qnum={13}
  total={22}
  question="旅遊 App 以 SDK 的傳輸管理工具將數 GB 的影片上傳到 S3，使用者常在傳到一半時關閉 App，之後就不再續傳。貯體從未啟用版本控制；帳單顯示儲存了 5 TB，但列出所有物件後，加總只有 3 TB。團隊要自動減少多出來的費用，已完成的影片則要永久保留。哪個生命週期規則最合適？"
  options={[
    '在物件建立 90 天後，讓目前版本到期刪除',
    '在上傳開始 7 天後，中止未完成的分段上傳',
    '在物件建立 30 天後，轉換到 S3 Standard-IA',
    '在版本變成非目前版本 7 天後，刪除該版本',
  ]}
  answer={1}>

**正解：B**

傳輸管理工具會以**分段上傳**傳送大檔。上傳中斷時，已傳完的分段仍留在貯體並計費，但列出物件時看不到，這就是多出來的 2 TB。生命週期的 **`AbortIncompleteMultipartUpload`** 動作會中止這些上傳，並刪除留下的分段。

- **物件到期**：它會刪除已完成的影片，而這些影片要永久保留。
- **轉換到 Standard-IA**：它只降低已完成影片的儲存單價，多出來的 2 TB 仍會留在貯體。
- **刪除非目前版本**：貯體從未啟用版本控制，沒有非目前版本可以刪除。

官方文件：[以分段上傳上傳與複製物件](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)、[生命週期組態元素](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html)

</Quiz>

<Quiz
  qnum={14}
  total={22}
  question="報表程式從地端搬到一台 EC2 執行個體，執行個體附加了 IAM 角色 report-role。啟動腳本沿用舊設定，仍在環境變數中放入 IAM 使用者 batch-user 的存取金鑰；~/.aws/credentials 的 default 設定檔則存有 IAM 使用者 dev-user 的金鑰。維運人員以 IAM 角色 ops-role 透過 Session Manager 登入後執行啟動腳本，程式以 SDK 的預設憑證提供者鏈建立用戶端，並呼叫 ListBuckets。CloudTrail 會記錄哪一個身分？"
  options={[
    'IAM 角色 ops-role',
    'IAM 角色 report-role',
    'IAM 使用者 dev-user',
    'IAM 使用者 batch-user',
  ]}
  answer={3}>

**正解：D**

預設鏈依固定的順序尋找憑證，**找到第一組就停止**。**環境變數**排在共用憑證檔與執行個體角色之前，所以程式使用 batch-user 的金鑰。要讓程式改用 report-role，就要移除環境變數與憑證檔中的金鑰。

- **ops-role**：這是登入執行個體的人的身分，Session Manager 不會把它的憑證交給執行個體上的程式。
- **report-role**：執行個體角色排在鏈的最後面，前面已經找到金鑰，SDK 不會再查詢它。
- **dev-user**：共用憑證檔排在環境變數之後，SDK 在環境變數找到金鑰後就不會再讀取它。

官方文件：[AWS SDK 的標準化憑證提供者](https://docs.aws.amazon.com/sdkref/latest/guide/standardized-credentials.html)

</Quiz>

<Quiz
  qnum={15}
  total={22}
  question="沖印網站以 ECS 任務處理 SQS 佇列中的排版工作，佇列的可見性逾時為 5 分鐘。一個任務在 10:00 收到訊息，10:04 發現來不及完成，於是呼叫 ChangeMessageVisibility，將 VisibilityTimeout 設為 600 秒。10:06 這個任務當機，訊息還沒有刪除。依可見性逾時計算，其他任務最早在什麼時間可以收到這則訊息？"
  options={[
    '10:05',
    '10:14',
    '10:15',
    '10:16',
  ]}
  answer={1}>

**正解：B**

新的逾時**從呼叫 ChangeMessageVisibility 的當下起算**，並取代原本的逾時：10:04 加上 600 秒（10 分鐘）是 10:14。需要較長時間的工作，可以在處理期間定期呼叫它來延長逾時，避免兩個任務同時處理同一則訊息。

- **10:05**：這是收到訊息的時間加上佇列設定的 5 分鐘；10:04 的呼叫已經用新的逾時取代它。
- **10:15**：這是把 10 分鐘接在原本的到期時間 10:05 之後；新的逾時不會累加，而是從 10:04 起算。
- **10:16**：這是把 10 分鐘加在當機的時間上；SQS 不知道消費端當機，逾時從 10:04 就開始倒數。

官方文件：[Amazon SQS 可見性逾時](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)

</Quiz>

<Quiz
  qnum={16}
  total={22}
  question="某銀行以 SQS FIFO 佇列接收轉帳指令，MessageGroupId 設為分行代碼，由 Lambda 函式處理，批次大小為 1。佇列設有死信佇列，maxReceiveCount 為 3。甲、乙兩位客戶屬於同一家分行：甲先送出一筆格式錯誤的指令，函式每次處理它都會擲出例外；接著甲和乙各送出一筆正常的指令。這兩筆正常的指令會如何處理？"
  options={[
    '兩筆都跟著錯誤的訊息一起移到死信佇列',
    '乙的指令立即處理，甲的指令等錯誤的訊息移走',
    '兩筆都立即處理，錯誤的訊息由佇列另外重試',
    '兩筆都等到錯誤的訊息移到死信佇列後才處理',
  ]}
  answer={3}>

**正解：D**

FIFO 佇列在同一個**訊息群組（MessageGroupId）** 內依序處理：前面的訊息完成或移到死信佇列之前，後面的訊息不會交給函式。甲和乙的訊息都在同一個分行群組，所以兩筆都要等錯誤的訊息被接收 3 次、移到死信佇列。如果只想讓同一位客戶的指令互相等待，群組要改用客戶編號。

- **一起移到死信佇列**：批次大小為 1，接收次數由每則訊息各自計算；正常的指令處理成功後就會從佇列刪除。
- **只有甲等待**：群組是以分行劃分，不是以客戶劃分；甲和乙在同一家分行，乙的訊息也排在錯誤的訊息後面。
- **兩筆立即處理**：這是標準佇列的行為；FIFO 佇列中，同一群組前面的訊息還沒處理完，後面的訊息就不會交給函式。

官方文件：[使用 MessageGroupId 屬性](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagegroupid-property.html)、[FIFO 佇列的傳遞邏輯](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html)

</Quiz>

<Quiz
  qnum={17}
  total={22}
  question="某外送平台把訂單事件發布到一個 SNS 標準主題，事件種類寫在訊息屬性 eventType，訊息本文則是壓縮後再以 Base64 編碼的內容。新的退款程式有自己的 SQS 佇列，取出訊息後會直接解碼本文，而且只能處理 refund 事件。發布端與退款程式都無法修改。這個佇列的 SNS 訂閱應該加上哪兩項設定？（選兩項）"
  options={[
    '設定重新導向政策，指定死信佇列（RedrivePolicy）',
    '啟用原始訊息傳遞（RawMessageDelivery）',
    '設定篩選政策，範圍為訊息本文（MessageBody）',
    '設定傳遞政策，調整重試方式（DeliveryPolicy）',
    '設定篩選政策，範圍為訊息屬性（MessageAttributes）',
  ]}
  answer={[1, 4]}>

**正解：B、E**

**篩選政策**讓這個訂閱只收到 refund 事件；事件種類寫在訊息屬性，所以範圍是 `MessageAttributes`，這也是預設值。SNS 預設會把訊息包成含有中繼資料的 JSON 再送到 SQS，啟用**原始訊息傳遞**後，佇列收到的本文就是發布時的內容，退款程式可以直接解碼。

- **死信佇列**：它保存 SNS 無法送達的訊息，不會篩選事件，也不會改變送到佇列的格式。
- **以訊息本文篩選**：它比對的是 JSON 格式的本文；這裡的本文是壓縮編碼後的內容，無法從中比對事件種類。
- **傳遞政策**：它調整的是送到 HTTP/S 端點失敗時的重試；這裡的端點是 SQS，要解決的是事件種類與訊息格式。

官方文件：[Amazon SNS 訊息篩選](https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html)、[Amazon SNS 原始訊息傳遞](https://docs.aws.amazon.com/sns/latest/dg/sns-large-payload-raw-message-delivery.html)

</Quiz>

<Quiz
  qnum={18}
  total={22}
  question="旅行社以 Step Functions 為旅行團開票。狀態機的 Map 狀態（MaxConcurrency 為 1）逐一處理約 40 位團員，每次迭代由 Lambda 函式開立一張機票。航空公司規定全團必須一起成立：任何一位團員因資料錯誤而開票失敗，後面的機票就不能再開，並要執行取消函式，依團號取消已開立的機票。目前任何一張失敗，整個執行就直接以失敗結束。哪個做法最合適？"
  options={[
    '在 Map 狀態之後加上 Choice 狀態，有失敗時轉到取消函式',
    '在迭代內的 Task 狀態加上 Catch，轉到記錄失敗的 Pass 狀態',
    '在 Map 狀態加上 Catch，轉到呼叫取消函式的狀態',
    '在迭代內的 Task 狀態加上 Retry，並提高 MaxAttempts',
  ]}
  answer={2}>

**正解：C**

Map 的任何一次迭代出現未處理的錯誤時，整個 Map 狀態就會失敗，其餘的迭代也會停止，這正好符合「一張失敗，後面就不再開」的規定。缺少的是後續處理：在 **Map 狀態加上 Catch**，把失敗導向取消函式，執行就不會直接結束。Catch 的 `ResultPath` 可以保留原本的輸入，取消函式就能取得團號。

- **後接 Choice 狀態**：Map 狀態因未處理的錯誤而失敗後，整個執行就結束了，不會走到後面的狀態。
- **迭代內的 Catch**：錯誤在迭代內就處理掉了，Map 會繼續為後面的團員開票，違反航空公司的規定。如果其他人可以照常成行，這就是合適的做法。
- **迭代內的 Retry**：團員資料錯誤時，重試幾次都會失敗；最後執行仍會直接結束，已開立的機票沒有取消。

官方文件：[處理 Step Functions 工作流程中的錯誤](https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html)、[Map 狀態](https://docs.aws.amazon.com/step-functions/latest/dg/amazon-states-language-map-state.html)

</Quiz>

<Quiz
  qnum={19}
  total={22}
  question="一個 REST API 使用 Lambda 代理整合，dev 與 prod 階段分別叫用同一個函式的 dev 與 prod 別名。公司規定：在 dev 測試通過的函式版本，必須原封不動供 prod 使用，上線時只能變更 prod 別名指向的版本。兩個階段要呼叫不同的庫存服務網址。哪兩個做法符合規定？（選兩項）"
  options={[
    '測試通過後更新函式的環境變數，再發布新版本供 prod 別名使用',
    '為兩個階段各部署一個函式，在各自的環境變數中存放網址',
    '在兩個 API 階段各設定階段變數，函式從事件中讀取網址',
    '函式依叫用時的別名，從 Parameter Store 讀取對應的網址',
    '在兩個別名各設定環境變數，函式從環境變數中讀取網址',
  ]}
  answer={[2, 3]}>

**正解：C、D**

**已發布的版本**包含程式碼與設定，發布後不能修改，環境變數也固定在其中。所以隨階段改變的值要放在版本之外：API Gateway 會把**階段變數**放在事件的 `stageVariables` 傳給函式；函式也可以從 `invokedFunctionArn` 得知別名，再讀取 Parameter Store 中對應路徑的參數。

- **更新後再發布**：更新環境變數後再發布，會產生另一個版本，prod 使用的就不是在 dev 測試過的版本。
- **每個階段一個函式**：prod 執行的會是另一個函式的部署結果，不是在 dev 測試過的那個版本。沒有這項規定時，這是常見的做法。
- **別名的環境變數**：別名沒有自己的環境變數。環境變數屬於函式版本，兩個別名指向同一個版本時，讀到的值相同。

官方文件：[使用 Lambda 環境變數](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html)、[API Gateway 的 Lambda 代理整合](https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html)

</Quiz>

<Quiz
  qnum={20}
  total={22}
  question="展覽館的驗票閘門透過 API Gateway HTTP API 上傳入場紀錄。平時每秒約 20 筆，開場時會連續 10 分鐘達到每秒 1,000 筆。紀錄要寫入地端的票務系統，它每秒最多接受 400 筆，短期內無法擴充。閘門只需要收到「已接收」的回應，被拒絕的請求不會重送。紀錄可以晚一小時寫入，但不能遺失。哪個做法最合適？"
  options={[
    '以服務整合將請求寫入 SQS 佇列，由限制速率的工作程式寫入票務系統',
    '由 Lambda 函式寫入票務系統，被拒絕時在函式中以指數退避重試',
    '在 API 階段設定節流上限，由 Lambda 函式將請求寫入票務系統',
    '以服務整合將請求送到 EventBridge，由規則觸發 Lambda 函式寫入票務系統',
  ]}
  answer={0}>

**正解：A**

開場時共有 1,000 × 600 = 600,000 筆紀錄，不能拒絕，也無法立即寫完，所以要先存起來。API Gateway 的**服務整合**可以把請求直接放進 **SQS** 並立即回應閘門；工作程式以每秒 400 筆寫入，約 1,500 秒（25 分鐘）處理完，在一小時之內。

- **函式內重試**：開場時每秒有 600 筆寫不進去，等待重試的函式很快就占滿帳號的並行額度；後到的請求被拒絕，紀錄因此遺失。
- **階段節流**：超過上限的請求會收到 429，閘門不會重送，這些入場紀錄就遺失了。
- **EventBridge 規則**：事件一到就會觸發函式，開場時仍以每秒約 1,000 筆的速度寫入，超過票務系統每秒 400 筆的上限；重試用完的紀錄就會遺失。

官方文件：[HTTP API 的 AWS 服務整合](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html)

</Quiz>

<Quiz
  qnum={21}
  total={22}
  question="遊戲 App 每秒送出約 2,000 筆 JSON 格式的點擊事件。分析師用 Athena 查詢這些事件，為了減少掃描的資料量，S3 裡的檔案必須是 Parquet 格式。資料晚五分鐘沒有關係，開發團隊不想撰寫和維護任何讀取或轉換資料的程式。哪個做法最合適？"
  options={[
    '將事件送到 Amazon Data Firehose，啟用紀錄格式轉換後寫入 S3',
    '以 PutObject 將每筆事件寫入 S3，再由 AWS Glue 作業定期轉換',
    '將事件送到 Kinesis Data Streams，由 Lambda 函式轉換後寫入 S3',
    '將事件送到 Amazon SQS 佇列，由 Lambda 函式批次轉換後寫入 S3',
  ]}
  answer={0}>

**正解：A**

**Amazon Data Firehose** 會把收到的資料累積成一批再寫入 S3，並且內建**紀錄格式轉換**，可以依 AWS Glue Data Catalog 裡的資料表定義，把 JSON 轉成 Parquet。整個流程只需要設定，不必寫程式。

- **PutObject 加 Glue 作業**：每天會產生超過 1.7 億個小檔案，寫入請求的費用很高，Glue 作業的轉換指令碼也要自己維護。
- **Kinesis Data Streams 加 Lambda**：做得到，但轉換格式的函式要自己撰寫和維護。有好幾個程式要即時讀取同一份資料時，才適合這樣設計。
- **SQS 加 Lambda**：轉換和寫檔的程式要自己維護。每批訊息還會各自產生一個小檔案，Athena 查詢大量小檔案的效率不好。

官方文件：[在 Amazon Data Firehose 轉換紀錄格式](https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html)

</Quiz>

<Quiz
  qnum={22}
  total={22}
  question="一家 SaaS 公司要在網頁裡加上使用量圖表，讓客戶可以自行篩選日期和部門。客戶以 Amazon Cognito 登入，沒有 AWS 帳號，而且只能看到自己公司的資料。前端團隊不想自行開發圖表元件。哪個做法最合適？"
  options={[
    '在 Amazon CloudWatch 建立儀表板，將共用連結放進網頁',
    '在 Amazon Athena 執行查詢，由後端將 CSV 結果傳給網頁',
    '在 Amazon Managed Grafana 建立工作區，為每個客戶開設帳號',
    '在 Amazon Quick Sight 建立儀表板，由後端產生嵌入網址',
  ]}
  answer={3}>

**正解：D**

**Amazon Quick Sight** 的儀表板可以**嵌入**自己的網頁。後端確認客戶的身分後，用 API 產生只能使用一次的嵌入網址，並附上客戶的識別資訊，由**資料列層級安全性**過濾出他能看的資料。

- **CloudWatch 共用儀表板**：拿到連結的人看到的是同一份儀表板，無法限制每位客戶只看自己公司的資料。它適合讓團隊以外的人查看系統的運作狀況。
- **Athena 查詢結果**：它只提供資料，篩選功能和圖表都要由前端團隊自行開發。
- **Amazon Managed Grafana**：它主要供內部團隊監控系統，使用者要透過 IAM Identity Center 或 SAML 登入，客戶得再管理一組帳號。

官方文件：[為匿名使用者產生嵌入網址（API）](https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForAnonymousUser.html)

</Quiz>

完成 Domain 1！接著進入 Domain 2。
