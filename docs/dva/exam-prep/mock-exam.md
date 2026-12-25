---
sidebar_position: 2
title: DVA 綜合模擬考（65 題）
---

# DVA-C03 綜合模擬考（65 題）

這是一份對齊真實考試規模的完整模擬卷：65 題，涵蓋官方四大領域，以開發者視角出題。建議限時 130 分鐘（約 2 分鐘/題）模擬真實節奏，先全部做完再對答案。所有題目皆為原創、仿官方 DVA-C03 情境式風格（情境式題幹＋限定詞＋含複選），非真實考題。題目依官方四領域權重分區配置，其中含數題複選（Choose TWO），題幹會標明「選兩項」，請選滿不多不少。按上方「**開始作答**」會開始計時，全部做完後按「**交卷**」即顯示分數與各領域答對率；交卷後每題展開詳解「為何對、其他為何錯」，並可切換「只看答錯的題」複習。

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
  question="某訂閱平台以 Lambda 處理扣款，請求由數百家合作商店送進 SQS 標準佇列。chargeId 由各商店自行編號，不同商店可能用到相同的編號。商店的程式對每筆扣款只送出一次請求，而且無法修改。最近發現，函式偶爾會收到同一則訊息兩次，造成重複扣款。哪個做法最合適？"
  options={[
    '改用 SQS FIFO 佇列，並為整個佇列啟用依內容去重',
    '以 chargeId 為鍵條件寫入 DynamoDB，寫入成功才扣款',
    '改用 SQS FIFO 佇列，並以 chargeId 作為 MessageDeduplicationId',
    '以 SQS messageId 為鍵條件寫入 DynamoDB，寫入成功才扣款',
  ]}
  answer={3}>

**正解：D**

重複來自 SQS 標準佇列的**至少一次傳遞**：同一則訊息可能送達兩次，兩次的 messageId 相同。以 messageId 為**冪等鍵**做條件寫入時，第二次寫入會失敗，函式就不再扣款。實作上還要記錄處理狀態，才能處理寫入後、扣款前中斷的情況。

- **FIFO 佇列依內容去重**：傳送到 FIFO 佇列的訊息必須指定 MessageGroupId，依內容去重不會改變這一點，而商店的程式無法修改。
- **以 chargeId 為鍵**：不同商店可能用到相同的編號，第二家商店的扣款會被當成重複而漏掉。編號在所有商店之間都不重複時，才適合用它。
- **FIFO 佇列加去重 ID**：標準佇列不能轉成 FIFO 佇列，商店要改送到新的佇列並指定 MessageGroupId，但商店的程式無法修改。

官方文件：[DynamoDB 條件運算式](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html)、[以 Lambda 處理 Amazon SQS 訊息](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html)

</Quiz>

<Quiz
  qnum={2}
  total={65}
  question="某支付服務的 Java 21 Lambda 函式掛載了 Amazon EFS，因此沒有啟用 SnapStart。函式在靜態初始化區塊中，以當下的時間（秒）作為節點代碼，再以節點代碼加流水號組成交易序號。流量突然增加時，同一秒內會啟動多個執行環境，於是產生相同的交易序號。哪個做法能消除重複的序號？"
  options={[
    '從函式版本的環境變數中讀取節點代碼',
    '在 beforeCheckpoint 執行期掛鉤中產生節點代碼',
    '在 afterRestore 執行期掛鉤中產生節點代碼',
    '在靜態初始化區塊中以 SecureRandom 產生節點代碼',
  ]}
  answer={3}>

**正解：D**

沒有 SnapStart 時，每個執行環境啟動時都會**各自執行一次初始化**。在靜態區塊以 `SecureRandom` 產生夠長的亂數，各環境就會有不同的節點代碼，重複的機率可以忽略。**執行期掛鉤**只在 SnapStart 建立與還原快照時執行，對這個函式沒有作用。

- **環境變數**：同一個版本的所有執行環境會讀到相同的環境變數，序號仍然重複。
- **beforeCheckpoint 掛鉤**：這個掛鉤在 SnapStart 建立快照之前執行。這個函式不會建立快照，掛鉤中的程式沒有機會執行。
- **afterRestore 掛鉤**：這個掛鉤在 SnapStart 還原快照之後才執行。函式沒有啟用 SnapStart，掛鉤不會執行，也就不會產生節點代碼。

官方文件：[Lambda 執行環境的生命週期](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html)、[Lambda SnapStart 的執行期掛鉤](https://docs.aws.amazon.com/lambda/latest/dg/snapstart-runtime-hooks.html)

</Quiz>

<Quiz
  qnum={3}
  total={65}
  question="訂位網站的前端與 API Gateway REST API 位於不同網域。API 以 Cognito 使用者池授權方保護，後端是 Lambda 代理整合。使用者登入後，各項呼叫都正常；但權杖過期後，瀏覽器只回報 CORS 錯誤，前端程式讀不到 401，無法把使用者導回登入頁。哪個做法能解決這個問題？"
  options={[
    '在前端的 fetch 呼叫將 mode 設為 no-cors，並保留原本的標頭',
    '在閘道回應 DEFAULT_4XX 加上 Access-Control-Allow-Origin 標頭',
    '在 Lambda 函式的回應加上 Access-Control-Allow-Origin 標頭',
    '在 OPTIONS 方法的回應加上 Access-Control-Allow-Headers 標頭',
  ]}
  answer={1}>

**正解：B**

授權方拒絕請求時，回應由 API Gateway 自己產生，稱為**閘道回應**，預設不含 CORS 標頭，所以瀏覽器不讓程式讀取狀態碼。為 **DEFAULT_4XX** 加上 `Access-Control-Allow-Origin` 後，前端就能讀到 401。

- **no-cors 模式**：這個模式只會得到不透明的回應，程式讀不到 401，也不能送出 Authorization 標頭。
- **由函式傳回標頭**：登入後的呼叫都正常，表示函式已傳回這個標頭；權杖過期時，請求在授權方就被拒絕，函式不會執行。
- **調整 OPTIONS 回應**：帶權杖的呼叫在登入後都能成功，表示預檢請求已經通過；缺少標頭的是 401 回應本身。

官方文件：[API Gateway 閘道回應的類型](https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html)、[為 REST API 啟用 CORS](https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-cors.html)

</Quiz>

<Quiz
  qnum={4}
  total={65}
  question="某餐飲平台正在設計新的訂單資料表，分區鍵是 storeId，排序鍵是 orderId。每家店有數萬筆歷史訂單，資料總量不超過 2 GB。店內平板要列出該店 status 為 PENDING 的訂單，通常不到 20 筆；廚房更新 status 後，下一次查詢必須立刻反映。查詢也不可耗用讀取歷史訂單的容量。哪個設計最合適？"
  options={[
    '查詢資料表的 storeId，並以 FilterExpression 篩選 status',
    '建立以 storeId 為分區鍵、status 為排序鍵的 GSI',
    '建立以 storeId 為分區鍵、status 為排序鍵的 LSI',
    '建立以 status 為分區鍵、storeId 為排序鍵的 GSI',
  ]}
  answer={2}>

**正解：C**

**LSI** 與資料表共用分區鍵，可以換一個排序鍵，並支援**強一致性讀取**，所以更新後的下一次查詢能讀到新的 status。它只能在建立資料表時定義，每個分區鍵值的資料上限是 10 GB，這張新資料表兩項都符合。

- **FilterExpression**：篩選在讀取之後才執行，每次查詢仍會讀取該店的所有歷史訂單，並耗用對應的容量。
- **以 storeId 為分區鍵的 GSI**：GSI 只支援最終一致性讀取，更新後的下一次查詢可能還看到舊的 status。
- **以 status 為分區鍵的 GSI**：它只能做最終一致性讀取，無法保證立刻反映；status 的值又很少，大量訂單會集中在少數分區鍵值。

官方文件：[本機次要索引（LSI）](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LSI.html)、[DynamoDB 讀取一致性](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html)

</Quiz>

<Quiz
  qnum={5}
  total={65}
  question="保險公司的投保網站顯示 4,000 種方案的費率。費率存放在 Aurora，只由網站自己的後台服務寫入，許多費率更新一次後就不再變動。直接從 Aurora 查一筆費率約需 2 秒，但網站每次讀取都必須在 50 毫秒內完成，費率更新後也要立刻顯示。團隊已把所有費率載入 ElastiCache for Valkey，記憶體仍有餘裕。哪個快取策略最合適？"
  options={[
    '寫入資料庫時同步寫入快取，並為每個鍵設定 TTL',
    '寫入資料庫時同步寫入快取，不為鍵設定 TTL',
    '讀取未命中時載入快取，不為鍵設定 TTL',
    '讀取未命中時載入快取，並為每個鍵設定 TTL',
  ]}
  answer={1}>

**正解：B**

費率由網站自己的服務寫入，所以可以用 **write-through**：寫入 Aurora 時同時更新快取，下一次讀取就是新費率。所有費率都已載入快取，記憶體也足夠；不設 **TTL**，費率就不會因到期而從快取消失，每次讀取都能在快取中找到。

- **同步寫入，設定 TTL**：不再變動的費率不會重新寫入快取，TTL 到期後就會消失，下一次讀取要等 Aurora 約 2 秒，超過 50 毫秒。
- **未命中時載入，不設 TTL**：費率更新時，這個策略不會更新快取；沒有到期時間，舊費率會一直留著。
- **未命中時載入，設定 TTL**：費率更新時，這個策略不會更新快取，舊費率會留到 TTL 到期；到期後的第一次讀取還要等 Aurora 約 2 秒。

官方文件：[ElastiCache 的快取策略](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)

</Quiz>

<Quiz
  qnum={6}
  total={65}
  question="某物流公司把包裹狀態送進 SQS FIFO 佇列，由 Lambda 函式處理。MessageGroupId 是寄件商家的代碼，共有約 8,000 家商家，同一商家的所有狀態必須依序處理。尖峰時，上游系統呼叫 SendMessage 經常收到節流錯誤，重試後仍來不及送完。佇列沒有積壓，函式也沒有節流紀錄。哪個做法最能解決這個問題？"
  options={[
    '以包裹編號作為 MessageDeduplicationId',
    '以包裹編號作為 MessageGroupId',
    '為佇列啟用 FIFO 高輸送量模式',
    '為 Lambda 函式設定更高的保留並行',
  ]}
  answer={2}>

**正解：C**

被節流的是傳送端：FIFO 佇列的 API 呼叫配額，預設由**整個佇列**共用。啟用**高輸送量模式**後，配額改為按訊息群組計算，約 8,000 家商家的訊息可以分散處理，每家商家的順序仍然不變。

- **包裹編號作為去重 ID**：同一包裹在 5 分鐘內的後續狀態會被當成重複訊息，不會送達；上游呼叫 SendMessage 的次數也沒有減少。
- **包裹編號作為群組 ID**：配額由整個佇列共用，更換群組不會增加可用的呼叫次數；同一商家不同包裹的狀態也會失去先後順序。
- **提高保留並行**：函式沒有節流，佇列也沒有積壓，表示處理端的容量已經足夠；被節流的是傳送端。

官方文件：[SQS FIFO 佇列的高輸送量](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/high-throughput-fifo.html)、[Amazon SQS 訊息配額](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html)

</Quiz>

<Quiz
  qnum={7}
  total={65}
  question="後端團隊以 Kiro 開發服務。每次開新對話，成員都要重新說明專案規範，例如錯誤回應的格式、測試框架與不可使用的套件；有人漏講時，產生的程式碼就不一致。團隊希望規範和程式碼一起存進 Git，之後的每個對話與任務都會參考。哪個做法最合適？"
  options={[
    '加入在儲存檔案時觸發的 agent hook',
    '加入連線到內部文件庫的 MCP 伺服器',
    '在專案的 .kiro 目錄加入 steering 檔案',
    '為每項功能先建立 spec，再產生程式碼',
  ]}
  answer={2}>

**正解：C**

**Steering 檔案**是放在專案裡的 Markdown 檔，Kiro 預設會在每次互動時載入，適合記錄整個專案共用的規範。檔案和程式碼一起進版本控制，所有成員就會使用同一份規範。產生的程式碼仍要經過人工審查。

- **儲存檔案時的 hook**：它在程式碼已經產生並存檔後才執行，不會在對話開始時提供規範。
- **MCP 伺服器**：它讓 Kiro 取用外部工具與資料，規範會留在文件庫，而題目要求規範和程式碼一起存進 Git。
- **為每項功能建立 spec**：它描述單一功能的需求、設計與任務；規範要在每份 spec 重寫，其他對話也不會參考。

官方文件：[Kiro 文件](https://kiro.dev/docs/)

</Quiz>

<Quiz
  qnum={8}
  total={65}
  question="某保險公司的一個 Lambda 函式有兩種觸發來源：行動 App 經由 API Gateway 的即時查詢，以及 SQS 標準佇列中的補件資料。只有補件流程會連線到舊主機，舊主機最多承受 20 條連線，每次執行占用一條。補件大量湧入時，舊主機曾因此當機。團隊要把補件的同時執行數限制在 20，但 App 的查詢不能因此被節流。哪個設定最合適？"
  options={[
    '將 Lambda 函式的保留並行設為 20',
    '將 SQS 事件來源映射的批次大小設為 20',
    '將 Lambda 函式別名的佈建並行設為 20',
    '將 SQS 事件來源映射的最大並行設為 20',
  ]}
  answer={3}>

**正解：D**

**事件來源映射的最大並行**只限制這個 SQS 來源能同時叫用的執行數，不影響其他觸發來源。超出的訊息會留在佇列等待，App 的查詢仍可使用帳號中其餘的並行額度。

- **保留並行**：它限制整個函式，App 的查詢和補件會共用這 20 個額度，補件湧入時查詢就會被節流。
- **批次大小**：它決定每次叫用帶多少則訊息，不限制同時有多少個執行連線到舊主機。
- **佈建並行**：它預先初始化 20 個執行環境，但不是上限；超過時 Lambda 會再啟動新的執行環境，連線數仍會超過 20。

官方文件：[以 Lambda 處理 Amazon SQS 訊息](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html)、[設定函式的保留並行](https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html)

</Quiz>

<Quiz
  qnum={9}
  total={65}
  question="某券商的 Node.js 報價函式在 prod 別名上固定設定 300 個佈建並行。交易日 09:00 開盤後的一分鐘內，流量會由接近零衝到約 300 個同時執行，10:00 後降到 20 個以下。團隊要減少閒置的佈建並行，而 09:00 的第一批請求仍不能遇到冷啟動。哪個做法最合適？"
  options={[
    '移除佈建並行，改為設定相同數量的保留並行',
    '以 Application Auto Scaling 的排程動作調整佈建並行',
    '以 Application Auto Scaling 的目標追蹤調整佈建並行',
    '移除佈建並行，改為在函式上啟用 SnapStart',
  ]}
  answer={1}>

**正解：B**

尖峰時間固定，所以可以用**排程動作**在 09:00 之前先把佈建並行調高，讓執行環境有時間完成初始化，10:00 後再調低。尖峰可以預期又在瞬間到達時，**容量要在流量之前備妥**。

- **保留並行**：它只保留並行額度，不會預先初始化執行環境，09:00 的第一批請求仍會遇到冷啟動。
- **目標追蹤**：它要等使用率上升一段時間才會擴充；流量在一分鐘內就衝到約 300，第一批請求仍會遇到冷啟動。
- **SnapStart**：這個函式以 Node.js 撰寫，而 SnapStart 支援的是 Java、Python 與 .NET。

官方文件：[設定函式的佈建並行](https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html)

</Quiz>

<Quiz
  qnum={10}
  total={65}
  question="求職網站讓求職者從瀏覽器把履歷直接上傳到 S3，檔案不經過後端。上傳授權由後端簽發，簽發時還不知道檔案大小。上線後，有人上傳了 3 GB 的影片檔。團隊要由 S3 直接拒絕超過 5 MB 的上傳；求職者可能修改前端程式，所以不能依賴前端檢查。哪種上傳授權方式最合適？"
  options={[
    '由後端簽發的預簽章 PUT URL（presigned URL）',
    '由 Cognito 身分池核發給瀏覽器的臨時憑證',
    '由後端簽發的預簽章 POST（presigned POST）',
    '由後端簽發的 CloudFront 簽章 URL（signed URL）',
  ]}
  answer={2}>

**正解：C**

**預簽章 POST** 的政策可以包含 `content-length-range` 條件，S3 接收上傳時會檢查檔案大小，超過 5 MB 就拒絕。這個限制寫在**後端簽署的政策**裡，使用者修改前端程式也無法放寬。

- **預簽章 PUT URL**：它授權把物件上傳到指定的鍵，但沒有檔案大小範圍的條件。簽發時還不知道檔案大小，也無法簽入確切的長度，所以 3 GB 的檔案仍會被接受。
- **Cognito 臨時憑證**：它的權限來自 IAM 角色，而 IAM 政策沒有限制上傳物件大小的條件鍵。
- **CloudFront 簽章 URL**：它的政策可以限制期限與來源 IP，沒有檔案大小的條件，擋不住超過 5 MB 的上傳。

官方文件：[使用 Amazon S3 預簽章 URL](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)

</Quiz>

<Quiz
  qnum={11}
  total={65}
  question="售票平台以 TransactWriteItems 同時扣除場次的剩餘票數並寫入訂單，條件是剩餘票數大於或等於購買張數。程式不會先讀取票數，也不得更改顧客選擇的張數。熱門場次開賣時會收到 TransactionCanceledException，原因有時是 TransactionConflict（交易衝突），有時是 ConditionalCheckFailed（條件不符）。票數足夠的訂單都要成立，票數不足的顧客則要盡快得知結果。程式應該如何處理？"
  options={[
    '衝突時與條件不符時，都直接回報失敗，不再送出交易',
    '衝突時退避後重送；條件不符時重新讀取並重算，再送出交易',
    '衝突時與條件不符時，都在退避後重送內容相同的交易',
    '衝突時退避後重送；條件不符時直接回報失敗，不再送出交易',
  ]}
  answer={3}>

**正解：D**

**TransactionConflict** 表示同一個項目正由另一筆交易處理，票數可能仍然足夠，退避後重送就可能成功。這裡的 **ConditionalCheckFailed** 表示剩餘票數不足，重送不會改變結果，應該立刻告訴顧客。條件不符時該不該重試，要看條件檢查的是資料版本，還是業務規則。

- **都回報失敗**：衝突不代表票已賣完；直接回報失敗，會讓票數足夠的訂單無法成立。
- **條件不符時重新讀取並重算**：剩餘票數不足時，再讀一次也不會多出票；程式不得更改張數，也沒有內容可以重算。這個做法適合條件檢查資料版本的情況。
- **都重送相同的交易**：票數不足時，相同的交易仍不符合條件，重送只會讓顧客等更久才得知結果。

官方文件：[DynamoDB 交易的運作方式](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html)、[DynamoDB 條件運算式](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html)

</Quiz>

<Quiz
  qnum={12}
  total={65}
  question="媒體網站的點擊收集服務以 PutRecords 把紀錄寫入 Kinesis Data Streams，每次 500 筆。尖峰時，下游統計的筆數比送出的少約 2%，但服務的日誌沒有任何例外，每次呼叫都傳回 HTTP 200。消費者端沒有錯誤，處理進度也沒有落後。哪個做法能防止紀錄遺漏？"
  options={[
    '提高 SDK 的最大重試次數，並採用指數退避加抖動',
    '檢查回應中每筆紀錄的 ErrorCode，並重送失敗的紀錄',
    '延長串流的資料保留期，並讓消費者從頭重新讀取紀錄',
    '為每個消費者註冊增強型散發，並提高紀錄處理的平行化因子',
  ]}
  answer={1}>

**正解：B**

PutRecords 會逐筆處理紀錄；部分紀錄因**節流**等原因失敗時，整個呼叫仍傳回 HTTP 200。程式要檢查 **`FailedRecordCount`** 與每筆結果的 `ErrorCode`，再以退避方式只重送失敗的紀錄。如果尖峰時經常失敗，還要增加分片或分散分區鍵。

- **提高 SDK 重試次數**：SDK 只會重試失敗的請求；這裡每次呼叫都傳回 HTTP 200，SDK 會視為成功而不重試。
- **延長保留期並重讀**：遺漏的紀錄從未寫入串流，保留再久、重新讀取也找不到。
- **增強型散發**：這些設定加快讀取與處理；消費者沒有錯誤也沒有落後，問題出在寫入端。

官方文件：[以 PutRecords 寫入多筆紀錄](https://docs.aws.amazon.com/kinesis/latest/dev/kinesis-using-sdk-java-add-data-to-stream.html)、[AWS SDK 的重試行為](https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html)

</Quiz>

<Quiz
  qnum={13}
  total={65}
  question="電商公司的運費規則是一份約 60 KB 的 JSON 檔，不含機密，由 6 個 Lambda 函式共用。營運人員每週更新一次規則，更新後函式要在幾分鐘內採用，過程中不能重新部署函式，也不能修改函式的設定。函式會在執行環境中把規則快取幾分鐘。這份規則存放在哪裡最合適？"
  options={[
    '各函式的 Lambda 環境變數',
    'Amazon S3 貯體中的物件',
    '各函式共用的 Lambda 層',
    'Parameter Store 的進階參數',
  ]}
  answer={1}>

**正解：B**

選擇設定檔的存放位置時，先看**檔案大小**與**更新方式**。S3 物件容得下 60 KB，營運人員覆寫物件後，函式在快取到期時就會讀到新內容，不需要重新部署。如果還需要驗證與逐步發布，可以再用 AWS AppConfig 管理。

- **Lambda 環境變數**：一個函式的環境變數合計上限是 4 KB，放不下這份規則，而且更新時必須修改函式設定。
- **Lambda 層**：每次更新都要發布新的層版本，再修改 6 個函式的設定來引用它，題目不允許修改函式設定。
- **Parameter Store 進階參數**：進階參數的上限是 8 KB，放不下約 60 KB 的規則。

官方文件：[Parameter Store 的參數層級](https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html)、[Lambda 環境變數](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html)

</Quiz>

<Quiz
  qnum={14}
  total={65}
  question="某開發者以 AWS SDK 撰寫環境初始化工具，遇到兩個問題。第一，貯體內有 12,000 個物件，ListObjectsV2 卻只傳回 1,000 個。第二，工具呼叫 CreateTable 後立刻寫入新資料表，常收到 ResourceNotFoundException，但幾秒後再寫入就會成功。哪兩項修改能解決這兩個問題？（選兩項）"
  options={[
    '將 CreateTable 請求的計費模式設為隨需容量',
    '以 SDK 的分頁器讀取 ListObjectsV2 的結果',
    '將 SDK 用戶端的重試模式由 standard 改為 adaptive',
    '呼叫 CreateTable 後，以 SDK 的等待器等候資料表',
    '將 ListObjectsV2 請求的 MaxKeys 參數設為 12,000',
  ]}
  answer={[1, 3]}>

**正解：B、D**

ListObjectsV2 每次最多傳回 1,000 個物件，**分頁器（paginator）** 會用接續權杖自動讀取後面的各頁，這裡共 12 頁。CreateTable 是非同步作業，資料表變成 `ACTIVE` 之後才能寫入；**等待器（waiter）** 會定期查詢狀態，直到資料表就緒。

- **隨需容量模式**：計費模式不改變建立流程，資料表仍要先經過 `CREATING` 狀態，立刻寫入仍會失敗。
- **adaptive 重試模式**：重試模式處理節流與暫時性錯誤；ResourceNotFoundException 是用戶端錯誤，SDK 不會自動重試。
- **調高 MaxKeys**：MaxKeys 只能減少每頁的數量；設為 12,000 時，每次請求仍最多傳回 1,000 個物件。

官方文件：[ListObjectsV2 API](https://docs.aws.amazon.com/AmazonS3/latest/API/API_ListObjectsV2.html)、[DynamoDB 資料表的基本操作](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.Basics.html)

</Quiz>

<Quiz
  qnum={15}
  total={65}
  question="客服團隊要在網頁聊天室顯示 Amazon Bedrock 產生的回覆。較長的回覆要 15 秒才會全部產生，使用者必須在產生的過程中就看到文字陸續出現。團隊每季會評估不同供應商的模型，更換時只想修改模型 ID，不改處理請求與回應的程式。後端應該呼叫哪個 API？"
  options={[
    'InvokeModelWithResponseStream',
    'Converse',
    'ConverseStream',
    'InvokeModel',
  ]}
  answer={2}>

**正解：C**

**Converse 系列 API** 對支援訊息的模型使用一致的請求與回應格式，更換模型時只要修改模型 ID。其中 **ConverseStream** 會在產生的過程中分段傳回內容，使用者不必等 15 秒才看到文字。

- **InvokeModelWithResponseStream**：它能分段傳回內容，但請求與回應的格式由各個模型定義，換供應商時就要修改程式。
- **Converse**：格式一致，換模型不必改程式，但它要等整段回覆產生完才傳回，使用者會有 15 秒看不到文字。
- **InvokeModel**：它要等回覆全部產生才傳回，請求與回應的格式也由各個模型定義，兩項需求都不符合。

官方文件：[使用 Converse API](https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference-call.html)、[ConverseStream API](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStream.html)

</Quiz>

<Quiz
  qnum={16}
  total={65}
  question="影音平台的使用者把影片上傳到 S3 後，轉檔、字幕與審核三個服務都要收到通知，日後還會增加其他服務。上個月字幕服務有程式錯誤，產生了錯誤的字幕卻回報處理成功，事後已經無法取得當時的事件。團隊要求：修正錯誤後，能把過去 7 天的上傳事件重新送出，而且只送給出問題的服務。哪個做法最合適？"
  options={[
    '將 S3 事件送到 SQS 佇列，由各服務輪詢同一個佇列',
    '將 S3 事件送到 EventBridge，建立封存與各服務的規則',
    '將 S3 事件送到 Lambda 函式，由函式依序呼叫各服務',
    '將 S3 事件送到 SNS 標準主題，由各服務的 SQS 佇列訂閱',
  ]}
  answer={1}>

**正解：B**

EventBridge 的**封存**會保留收到的事件，之後可以指定時間範圍**重播**，並只送往選定的規則，所以能單獨補送給字幕服務。日後新增服務時再加一條規則，不必更動現有的服務。

- **共用一個 SQS 佇列**：同一則訊息只會由其中一個服務處理，三個服務無法都收到通知。
- **由 Lambda 依序呼叫**：函式執行成功後，事件不會保留，無法重送過去 7 天的內容；新增服務時還要修改函式。
- **SNS 標準主題加 SQS 佇列**：字幕服務回報成功後，訊息就從佇列刪除，標準主題也不保留事件，無法重送過去 7 天的內容。

官方文件：[在 S3 使用 EventBridge](https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventBridge.html)、[加密 EventBridge 封存](https://docs.aws.amazon.com/eventbridge/latest/userguide/encryption-archives.html)

</Quiz>

<Quiz
  qnum={17}
  total={65}
  question="某線上遊戲把玩家的工作階段存放在 DynamoDB，每個項目都有到期時間。到期的項目要自動刪除，晚一兩天沒有關係，但不可耗用資料表的寫入容量。玩家登出時，應用程式也會自行刪除項目。不論是哪一種刪除，Lambda 函式都要把項目完整封存到 S3；項目的新增與更新則不應該觸發函式。哪兩項設定合起來符合需求？（選兩項）"
  options={[
    '在事件來源映射篩選 eventName 為 REMOVE 的所有紀錄',
    '以到期時間屬性啟用 TTL，串流檢視類型設為 OLD_IMAGE',
    '在事件來源映射篩選 userIdentity 為 DynamoDB 服務的紀錄',
    '以 EventBridge 排程觸發另一個函式，查詢並刪除到期的項目',
    '以到期時間屬性啟用 TTL，串流檢視類型設為 NEW_IMAGE',
  ]}
  answer={[0, 1]}>

**正解：A、B**

**TTL** 刪除到期項目時不耗用寫入容量，串流檢視類型 `OLD_IMAGE` 則會記錄項目刪除前的完整內容。在 DynamoDB Streams 中，TTL 的刪除與應用程式的刪除，`eventName` 都是 `REMOVE`；**事件篩選**只比對這個值時，兩種刪除都會觸發函式，新增與更新則不會。

- **篩選 userIdentity**：只有 TTL 刪除的紀錄帶有這個身分；玩家登出時由應用程式刪除的項目會被篩掉，不會封存。
- **排程刪除**：函式以 DeleteItem 刪除項目時會耗用資料表的寫入容量，題目不允許。
- **NEW_IMAGE**：刪除之後沒有新的內容，紀錄中不會有項目的其他屬性，無法完整封存。

官方文件：[DynamoDB 存留時間（TTL）](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html)、[Lambda 事件篩選](https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html)

</Quiz>

<Quiz
  qnum={18}
  total={65}
  question="台北一家投資顧問公司用 AWS SAM 部署 Lambda 函式，彙整前一個美股交易日的收盤資料。範本採用 Schedule 事件類型，會建立 EventBridge 排程規則來觸發函式。美股在週一到週五開市，函式必須在每個交易日隔天的台北時間（UTC+8）上午 7:30 執行，也就是週二到週六，其他日子不執行。cron 運算式應該怎麼寫？"
  options={[
    'cron(30 23 ? * MON-FRI *)',
    'cron(30 23 ? * SUN-THU *)',
    'cron(30 7 ? * MON-FRI *)',
    'cron(30 15 ? * MON-FRI *)',
  ]}
  answer={0}>

**正解：A**

EventBridge 排程規則的 cron 以 **UTC** 計算。台北時間 7:30 減 8 小時後是 23:30，日期也早一天，所以台北的週二到週六，換算後是 UTC 的**週一到週五** 23:30。如果想直接用當地時間設定，可以改用 EventBridge Scheduler，它有時區設定。

- **週日到週四 23:30**：時間換算正確，但星期多往前移了一天。函式會在台北的週一到週五上午 7:30 執行，週一沒有新的收盤資料，週六則漏掉一次。
- **週一到週五 7:30**：規則會把 7:30 當成 UTC，實際執行時間是台北週一到週五的下午 3:30。
- **週一到週五 15:30**：這是把 8 小時加上去，而不是減掉。UTC 的 15:30 是台北的晚上 11:30。

官方文件：[EventBridge 的排程規則](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-scheduled-rule-pattern.html)、[EventBridge Scheduler 的排程類型](https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html)

</Quiz>

<Quiz
  qnum={19}
  total={65}
  question="美妝電商的 REST API 在正式階段啟用快取，TTL 為 300 秒，商品目錄 GET /products 的後端負載因此大幅下降。上線後，有顧客打開購物車 GET /cart，看到的卻是其他顧客的商品。團隊要求：購物車每次都要顯示顧客本人當下的內容，目錄的後端負載則維持現況。哪個做法最合適？"
  options={[
    '在購物車內容變更時，呼叫 FlushStageCache 清除快取',
    '在階段設定中，將整個正式階段的快取 TTL 改為 0 秒',
    '將 Authorization 標頭設為 GET /cart 方法的快取索引鍵',
    '在階段設定中覆寫 GET /cart 方法，停用它的快取',
  ]}
  answer={3}>

**正解：D**

階段的快取設定可以**針對單一方法覆寫**。停用 `GET /cart` 的快取後，每個請求都會到後端取得這位顧客當下的購物車；`GET /products` 仍沿用階段的快取，後端負載不變。

- **清除階段快取**：它會清掉整個階段的快取，商品目錄也要重新向後端讀取，負載會升高。兩次清除之間，顧客仍可能讀到別人的購物車。
- **階段的 TTL 設為 0**：TTL 為 0 等於停用整個階段的快取，商品目錄的每個請求都會回到後端。
- **以 Authorization 作為快取索引鍵**：每位顧客會有各自的快取內容，但仍可能看到最多 300 秒前的購物車，不符合顯示當下內容的要求。

官方文件：[啟用 API 快取以提升回應速度](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html)

</Quiz>

<Quiz
  qnum={20}
  total={65}
  question="二手書平台以 DynamoDB Streams 觸發 Lambda 函式，把書籍資料同步到 OpenSearch Service。開發者直接把事件中的 NewImage 當成文件寫入索引，結果書名與價格外面都多了一層型別代碼（S 與 N），價格的值也是字串，無法依數字大小排序。索引中的文件必須是一般的 JSON，價格要是數值。開發者應該怎麼修改？"
  options={[
    '將寫入資料表的程式改用 SDK 的 Document Client',
    '在索引的對應（mapping）中將價格欄位設為數值型別',
    '在函式中將 NewImage 的內容以 Base64 解碼後寫入',
    '在函式中以 SDK 的 unmarshall 工具轉換 NewImage 後寫入',
  ]}
  answer={3}>

**正解：D**

串流事件中的項目採用 **DynamoDB JSON** 格式，每個值外面都有型別描述元，數字也以字串表示。SDK 提供**反序列化工具**，例如 JavaScript 的 `unmarshall` 與 Python 的 `TypeDeserializer`，可以把項目轉成一般的資料結構，並還原數值型別。

- **Document Client**：它只簡化應用程式讀寫資料表時的格式，送進函式的串流事件仍然是 DynamoDB JSON。
- **索引對應**：送出的價格仍是包著型別代碼的物件，無法存入數值欄位，書名外面多出的一層也還在。
- **Base64 解碼**：串流事件中的書名與價格沒有經過 Base64 編碼。需要這樣解碼的是 Kinesis 事件的 data 欄位。

官方文件：[以 DynamoDB Streams 觸發 Lambda](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html)、[DynamoDB 的資料型別](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html)

</Quiz>

## 第二部分 · 安全（第 21–37 題）

<Quiz
  qnum={21}
  total={65}
  question="連鎖健身房要把 8,000 名會員，從自建的登入系統搬到 Amazon Cognito 使用者池。舊系統以 bcrypt 保存密碼雜湊，資料可以匯出，但因為機房退租，會在新 App 上線的前一天永久關機。上線後，會員要能用原本的帳號與密碼直接登入新 App，不需要重設。團隊應該採用哪個做法？"
  options={[
    '將會員與密碼雜湊匯出成 CSV，再以匯入工作載入使用者池',
    '以 AdminCreateUser 逐批建立會員，並寄出暫時密碼',
    '將舊系統註冊為使用者池的 SAML 身分提供者',
    '設定使用者遷移 Lambda 觸發程序，由它呼叫舊系統的 API',
  ]}
  answer={0}>

**正解：A**

使用者池的匯入工作可以在 CSV 檔案中帶入**密碼雜湊**，支援 bcrypt、scrypt、Argon2id 與 PBKDF2-SHA256。所有會員在上線前就建立完成，上線後以原本的密碼登入，不再需要舊系統。

- **暫時密碼**：會員收到的是新的暫時密碼，第一次登入時還要另外設定密碼，無法沿用原本的密碼。
- **SAML 身分提供者**：舊系統在上線前就已關機，會員登入時沒有系統能驗證他們的身分並簽發 SAML 宣告。
- **使用者遷移觸發程序**：它要在會員第一次登入時向舊系統驗證密碼，但舊系統在上線前就已關機。這個做法適合兩套系統並行一段時間的情況。

官方文件：[從 CSV 檔案匯入使用者](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-using-import-tool.html)、[使用者遷移 Lambda 觸發程序](https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-lambda-migrate-user.html)

</Quiz>

<Quiz
  qnum={22}
  total={65}
  question="測繪公司的 30 名外勤人員各有一個 IAM 使用者，每天以自己的 IAM 使用者執行 AWS CLI，把現場照片上傳到同一個 S3 貯體。每個人只能讀寫自己的前綴，例如 IAM 使用者 lin.yu 的照片都放在 lin.yu/ 之下。團隊只想維護一份權限政策，附加在外勤人員的 IAM 群組上。政策在 Resource 的前綴位置，應該使用哪個政策變數？"
  options={[
    '${aws:userid}',
    '${cognito-identity.amazonaws.com:aud}',
    '${cognito-identity.amazonaws.com:sub}',
    '${aws:username}',
  ]}
  answer={3}>

**正解：D**

請求來自 IAM 使用者時，**`aws:username`** 的值就是這個使用者的名稱。在 `Resource` 中使用**政策變數**，AWS 會在每次請求時代入呼叫者的值，所以一份群組政策就能把每個人限制在自己的前綴。

- **aws:userid**：對 IAM 使用者來說，它的值是 AWS 產生的唯一 ID（以 AIDA 開頭），不是使用者名稱。
- **cognito-identity.amazonaws.com:aud**：它的值是 Cognito 身分池的 ID。外勤人員沒有使用身分池，請求中不會有這個值。
- **cognito-identity.amazonaws.com:sub**：這個值只存在於 Cognito 身分池核發的憑證。外勤人員以 IAM 使用者呼叫 S3，請求中沒有這個值，政策比對不到任何前綴。

官方文件：[IAM 政策變數](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_variables.html)、[IAM 識別碼](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html)

</Quiz>

<Quiz
  qnum={23}
  total={65}
  question="保險公司的理賠服務把事件寫入 Kinesis 資料串流，由通知、分析與核保三個服務各自讀取。三個服務都需要完整的事件，包括身分證字號欄位。稽核要求：儲存在串流中的資料必須加密，金鑰由公司自行管理，必要時可以停用。寫入端與讀取端的程式都無法修改。哪個做法符合這些要求？"
  options={[
    '以客戶託管金鑰啟用串流加密，並授權三個服務解密',
    '以客戶託管金鑰啟用串流加密，只授權核保服務解密',
    '寫入前先以 KMS 金鑰加密該欄位，只授權核保服務解密',
    '為三個服務各註冊一個增強型散發（enhanced fan-out）消費者',
  ]}
  answer={0}>

**正解：A**

這裡要求的是**靜態加密**與自行管理金鑰，沒有任何欄位需要對讀取者隱藏，所以串流的**伺服器端加密**就夠了。Kinesis 在儲存前加密、讀取時解密，程式不必修改；讀取的三個服務需要 `kms:Decrypt` 權限，寫入的理賠服務需要 `kms:GenerateDataKey` 權限。

- **串流加密，只授權核保服務**：沒有解密權限就讀不到加密串流中的任何紀錄，通知與分析服務會拿不到事件。
- **寫入前加密欄位**：寫入端與讀取端的程式都要修改，通知與分析服務也會讀不到身分證字號。
- **增強型散發**：它給每個消費者專屬的讀取吞吐量，不會加密儲存在串流中的資料。

官方文件：[Kinesis Data Streams 的伺服器端加密](https://docs.aws.amazon.com/streams/latest/dev/getting-started-with-sse.html)

</Quiz>

<Quiz
  qnum={24}
  total={65}
  question="記帳 App 的 Lambda 函式連線到 Amazon RDS for PostgreSQL，資料庫密碼目前放在以 KMS 加密的環境變數中。新的資安政策規定：任何地方都不得保存資料庫密碼，代管的機密服務也不例外；登入資料庫用的憑證必須在 1 小時內失效。哪個做法符合新政策？"
  options={[
    '將密碼存入 Secrets Manager 並啟用自動輪替，由函式讀取',
    '啟用 IAM 資料庫驗證，由函式以執行角色產生登入權杖',
    '將密碼存成 Parameter Store 的 SecureString，由函式讀取',
    '改由 RDS Proxy 連線，由 Proxy 讀取 Secrets Manager 的密碼',
  ]}
  answer={1}>

**正解：B**

啟用 **IAM 資料庫驗證**後，函式以執行角色產生登入權杖，用權杖代替密碼連線。權杖的有效時間是 **15 分鐘**，過期後要重新產生，所以沒有任何地方需要保存資料庫密碼。

- **Secrets Manager 自動輪替**：密碼仍保存在代管的機密服務中，違反新政策。自動輪替最頻繁也只能每 4 小時一次，密碼不會在 1 小時內失效。
- **SecureString 參數**：密碼仍以加密形式保存在 Parameter Store，而且不會自動失效。
- **RDS Proxy 搭配 Secrets Manager**：函式不再接觸密碼，但密碼仍保存在 Secrets Manager 中，違反新政策。

官方文件：[MySQL 與 PostgreSQL 的 IAM 資料庫驗證](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html)

</Quiz>

<Quiz
  qnum={25}
  total={65}
  question="財務系統的 Lambda 函式會呼叫兩個 S3 API：以 ListObjectsV2 列出貯體 fin-reports 的物件，以及用 GetObject 讀取一個已知索引鍵的物件。執行角色只有一條陳述式，允許 s3:ListBucket 與 s3:GetObject，Resource 為 arn:aws:s3:::fin-reports/*。函式與貯體在同一個帳號，物件採用 SSE-S3 加密，貯體沒有貯體政策，帳號也沒有其他限制。兩個 API 呼叫的結果是什麼？"
  options={[
    '列出成功，讀取成功',
    '列出成功，讀取被拒',
    '列出被拒，讀取成功',
    '列出被拒，讀取被拒',
  ]}
  answer={2}>

**正解：C**

`s3:ListBucket` 是**貯體層級**的動作，`Resource` 必須是 `arn:aws:s3:::fin-reports`。`s3:GetObject` 是**物件層級**的動作，才使用 `arn:aws:s3:::fin-reports/*`。這條陳述式只寫了物件的 ARN，所以列出被拒，讀取成功。要維持最小權限，應該分成兩條陳述式，各寫對應的 ARN。

- **兩者都成功**：`fin-reports/*` 只比對得到物件，比對不到貯體本身，所以列出物件的請求沒有被允許。
- **只有列出成功**：這是 `Resource` 只寫貯體 ARN 時的結果，而這條陳述式寫的是物件的 ARN。
- **兩者都被拒**：`s3:GetObject` 的資源就是物件，已知索引鍵的物件符合 `fin-reports/*`，可以讀取。

官方文件：[Amazon S3 的資源與 ARN 格式](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-arn-format.html)、[Amazon S3 的身分型政策範例](https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-policies-s3.html)

</Quiz>

<Quiz
  qnum={26}
  total={65}
  question="文件管理系統執行在 EC2 執行個體上，程式使用 2018 年發布的 AWS SDK 版本，由 SDK 自行取得執行個體角色的憑證。資安團隊把執行個體中繼資料服務設為必須使用 IMDSv2 後，程式一重新啟動，就回報找不到任何憑證。開發者在同一台執行個體上，用新版 AWS CLI 呼叫 GetCallerIdentity，回傳的是正確的角色。資安團隊的設定不能改回。接下來應該怎麼做？"
  options={[
    '取消執行個體設定檔的關聯並重新指派，再重新啟動程式',
    '將中繼資料服務的回應躍點限制提高為 2，再重新啟動程式',
    '將程式使用的 AWS SDK 升級到最新的主要版本，再重新啟動程式',
    '清除環境變數與共用憑證檔中的存取金鑰，再重新啟動程式',
  ]}
  answer={2}>

**正解：C**

**IMDSv2** 要求先取得工作階段權杖，再帶著權杖讀取角色的憑證。2018 年的 SDK 只會送出不帶權杖的 IMDSv1 請求，被拒絕後就找不到憑證。升級到支援 IMDSv2 的 **SDK 版本**後，SDK 會自動取得權杖，角色與權限都不必修改。

- **重新指派執行個體設定檔**：新版 AWS CLI 在同一台執行個體上能取得正確的角色，表示執行個體設定檔沒有問題。
- **提高躍點限制（hop limit）**：這個設定決定權杖回應能經過幾個網路躍點，程式在容器中執行時常要提高到 2。但 2018 年的 SDK 不會要求權杖，調整後送出的 IMDSv1 請求仍會被拒絕。
- **清除存取金鑰**：程式回報找不到任何憑證，表示環境變數與共用憑證檔中沒有存取金鑰，清除不會改變結果。

官方文件：[使用執行個體中繼資料服務](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html)、[AWS SDK 的憑證提供者](https://docs.aws.amazon.com/sdkref/latest/guide/standardized-credentials.html)

</Quiz>

<Quiz
  qnum={27}
  total={65}
  question="衛星影像公司把原始影像放在帳號 A 的 S3 貯體，每張約 800 MB，以 SSE-S3 加密。帳號 B 的 Lambda 函式要以單次 CopyObject 呼叫，把每張影像直接複製到帳號 B 的貯體，內容不經過函式。帳號 B 的貯體只接受帳號 B 的主體寫入，函式的執行角色已有寫入這個貯體的權限。還需要哪兩項設定？（選兩項）"
  options={[
    '在帳號 B 的貯體政策中，允許帳號 A 的主體寫入物件',
    '在執行角色的權限政策中，允許讀取帳號 A 的貯體物件',
    '在執行角色的權限政策中，允許對帳號 A 的角色呼叫 AssumeRole',
    '在帳號 A 建立能讀取物件的角色，並信任函式的執行角色',
    '在帳號 A 的貯體政策中，允許函式的執行角色讀取物件',
  ]}
  answer={[1, 4]}>

**正解：B、E**

CopyObject 只使用**一組憑證**，這組憑證要能讀取來源，也要能寫入目的地。執行角色已經能寫入帳號 B 的貯體，只差讀取來源。跨帳號讀取需要雙方允許：帳號 A 的**貯體政策**，加上執行角色自己的權限政策。

- **開放帳號 A 寫入**：這違反目的地只接受帳號 B 主體寫入的規定，執行角色也仍然讀不到來源。
- **AssumeRole 權限**：換用另一個角色的憑證後，就不再具有執行角色的寫入權限，單次 CopyObject 無法同時讀取來源並寫入目的地。
- **帳號 A 的角色**：函式承擔這個角色後，身分就變成帳號 A 的主體，無法寫入只接受帳號 B 主體的目的地貯體。

官方文件：[CopyObject API 需要的權限](https://docs.aws.amazon.com/AmazonS3/latest/API/API_CopyObject.html)、[貯體政策範例](https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html)

</Quiz>

<Quiz
  qnum={28}
  total={65}
  question="B2B 採購平台以 Cognito 使用者池登入，REST API 以 Cognito 授權方驗證存取權杖，權杖的有效時間為 60 分鐘。稽核發現，管理員停用帳號後，對方拿著先前取得的權杖，仍能繼續下單將近一小時。新規定要求：帳號停用後 15 分鐘內，API 就要拒絕這個帳號的所有請求。團隊人力有限，不想新增需要自行維護的程式或資料表。哪個做法最合適？"
  options={[
    '將應用程式用戶端的存取權杖有效時間，縮短為 5 分鐘',
    '改用 Lambda 授權方，於每次請求查詢 DynamoDB 中的停用名單',
    '將 Cognito 授權方的快取 TTL 設為 0 秒，每次重新驗證權杖',
    '停用帳號時呼叫 AdminUserGlobalSignOut，撤銷該帳號的權杖',
  ]}
  answer={0}>

**正解：A**

帳號停用後無法再取得新的權杖，只剩已簽發的**存取權杖**可以使用。把**有效時間**縮短為 5 分鐘後，這些權杖最晚在 5 分鐘內到期；就算再加上授權方預設 5 分鐘的快取，合計也只有 10 分鐘，符合 15 分鐘的要求。

- **Lambda 授權方查停用名單**：它能更快擋下停用的帳號，但團隊要自行維護授權函式與停用名單的資料表。要求在幾秒內生效時，這個做法比較合適。
- **Cognito 授權方不使用快取**：權杖會在每次請求時重新驗證，但它還沒到期，簽章也正確，驗證仍然會通過。
- **AdminUserGlobalSignOut**：撤銷後，Cognito 自己的 API 不再接受這些權杖，但授權方不會查詢權杖是否已撤銷；已簽發的存取權杖簽章正確，在 60 分鐘到期之前仍會通過。

官方文件：[設定應用程式用戶端](https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-client-apps.html)、[撤銷使用者池權杖](https://docs.aws.amazon.com/cognito/latest/developerguide/token-revocation.html)

</Quiz>

<Quiz
  qnum={29}
  total={65}
  question="開發團隊的 GitHub Actions 工作流程以 OIDC 承擔部署角色，沒有存放任何 AWS 長期金鑰。角色的信任政策目前接受公司 GitHub 組織底下的所有儲存庫。稽核要求：只有 payments-api 儲存庫的 main 分支可以承擔這個角色，其他儲存庫與分支都不行。信任政策應該調整哪個條件？"
  options={[
    'aws:PrincipalOrgID 條件鍵',
    'sts:ExternalId 條件鍵',
    'OIDC 權杖的 aud 宣告',
    'OIDC 權杖的 sub 宣告',
  ]}
  answer={3}>

**正解：D**

GitHub 簽發的 OIDC 權杖，會在 **`sub` 宣告**中記載執行工作流程的儲存庫與分支。信任政策以 `StringEquals` 比對完整的 `sub` 值後，STS 只會把臨時憑證發給這個儲存庫的 main 分支。

- **aws:PrincipalOrgID**：它比對呼叫者所屬的 AWS Organizations 組織，而 GitHub 的工作流程不是任何 AWS 帳號中的主體。
- **sts:ExternalId**：外部 ID 是呼叫 AssumeRole 時傳入的參數；OIDC 使用的 AssumeRoleWithWebIdentity 沒有這個參數。
- **aud 宣告**：它代表權杖的使用對象，連線到 AWS 的工作流程通常都是 `sts.amazonaws.com`，無法分辨儲存庫與分支。

官方文件：[為 OIDC 聯合建立角色](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html)

</Quiz>

<Quiz
  qnum={30}
  total={65}
  question="地圖資料公司的圖磚檔案放在 S3，透過貯體政策開放 40 個合作夥伴的 AWS 帳號讀取。合作夥伴的程式已經上線，只會送出一般的 GetObject 請求，使用的角色也只有 S3 的權限，兩者都無法修改。新合約要求所有物件都要靜態加密，合作夥伴的讀取不得中斷。物件應該採用哪一種加密方式？"
  options={[
    'SSE-S3（Amazon S3 受管金鑰）',
    'SSE-KMS（客戶託管金鑰）',
    'SSE-KMS（AWS 託管金鑰 aws/s3）',
    'SSE-C（客戶提供的金鑰）',
  ]}
  answer={0}>

**正解：A**

使用 **SSE-S3** 時，S3 會在讀取時自動解密，讀取者除了 `s3:GetObject` 之外不需要其他權限，也不必在請求中附帶金鑰。SSE-KMS 則會另外檢查讀取者能不能使用 **KMS 金鑰**，而合作夥伴的角色沒有這項權限。

- **SSE-KMS 搭配客戶託管金鑰**：金鑰政策可以開放外部帳號，但讀取者的角色也要有 `kms:Decrypt`，而合作夥伴的角色無法修改。
- **SSE-KMS 搭配 AWS 託管金鑰**：這把金鑰的金鑰政策不能修改，無法開放給其他帳號，合作夥伴的讀取會失敗。
- **SSE-C**：每個 GetObject 請求都要附帶金鑰，而合作夥伴的程式只會送出一般的請求。

官方文件：[以伺服器端加密保護資料](https://docs.aws.amazon.com/AmazonS3/latest/userguide/serv-side-encryption.html)、[使用 AWS KMS 金鑰的伺服器端加密](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html)

</Quiz>

<Quiz
  qnum={31}
  total={65}
  question="基因分析平台的排程服務每個月啟動約 20 個分析工作，每個工作屬於不同的客戶，並使用自己的 IAM 角色。工作產生的檔案在寫入 S3 時加密，執行期間品管與報表等角色也會讀取。合約要求：工作結束後，任何角色都不能再解密這個工作的檔案，其他工作的檔案不受影響；客戶若在一年內續約，要能恢復讀取。哪個做法最合適？"
  options={[
    '由排程服務為每個工作建立新的 KMS 金鑰，結束時停用',
    '由排程服務以 CreateGrant 授權工作使用的角色，結束時撤銷',
    '由排程服務先解出明文資料金鑰交給工作，結束時刪除',
    '由排程服務把每個工作的角色加入金鑰政策，結束時移除',
  ]}
  answer={0}>

**正解：A**

讓每個工作**各用一把 KMS 金鑰**，並在工作結束時**停用金鑰**，就沒有任何角色能解密這個工作的檔案，其他工作的金鑰則不受影響。停用可以復原：客戶續約時重新啟用金鑰，就能再次讀取檔案。

- **以授予控管**：撤銷後，只有這個工作的角色失去權限，品管與報表等角色仍能解密檔案。
- **交付明文資料金鑰**：刪除的只是工作手上的明文金鑰；有權使用 KMS 金鑰的其他角色，仍能解開加密的資料金鑰並讀取檔案。
- **修改金鑰政策**：移除的只是這個工作的角色，品管與報表等角色仍有權使用同一把金鑰解密檔案。

官方文件：[啟用與停用 KMS 金鑰](https://docs.aws.amazon.com/kms/latest/developerguide/enabling-keys.html)、[KMS 金鑰的狀態](https://docs.aws.amazon.com/kms/latest/developerguide/key-state.html)

</Quiz>

<Quiz
  qnum={32}
  total={65}
  question="銀行 App 的助理以 Amazon Bedrock 回答開戶、匯款與帳務問題，主管機關要求它不得提供投資建議。顧客的問法變化很多，例如「年終獎金放哪裡比較划算」；而「我的股票交割款何時入帳」屬於帳務問題，仍要正常回答。團隊應該在 Amazon Bedrock Guardrails 中設定哪一種政策？"
  options={[
    '情境依據檢查（contextual grounding checks）',
    '文字篩選（word filters）',
    '內容篩選（content filters）',
    '拒絕主題（denied topics）',
  ]}
  answer={3}>

**正解：D**

**拒絕主題（denied topics）** 以自然語言描述不允許的主題，並依語意檢查使用者的輸入與模型的回覆，所以換個問法仍會擋下，提到股票的帳務問題則可以照常回答。

- **情境依據檢查**：它檢查回覆有沒有參考資料作為依據、是否切題，有依據的投資建議仍會通過。
- **文字篩選**：它比對固定的字詞，問法變化多時會漏掉；如果封鎖「股票」這個詞，又會擋下交割款這類帳務問題。
- **內容篩選**：它處理仇恨、侮辱、色情、暴力、不當行為與提示攻擊這些固定類別，投資建議不在其中。

官方文件：[Amazon Bedrock Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html)、[Guardrails 的運作方式](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-how.html)

</Quiz>

<Quiz
  qnum={33}
  total={65}
  question="家電品牌以 Amazon Bedrock AgentCore 建置客服代理，代理會自行呼叫退款工具。公司規定：3,000 元以下的退款由代理直接執行；超過 3,000 元時，必須先由主管核准才能執行，主管最慢會在 2 天內回覆。哪個做法最適合處理超過 3,000 元的退款？"
  options={[
    '在 AgentCore Policy 設定規則，拒絕超過上限的退款工具呼叫',
    '在代理的系統提示中，要求先取得主管核准再呼叫退款工具',
    '由 Step Functions Express 工作流程以任務權杖暫停，等待核准',
    '由 Step Functions Standard 工作流程以任務權杖暫停，等待核准',
  ]}
  answer={3}>

**正解：D**

高風險的動作要在執行前加入**人工核准**。Step Functions 的 Standard 工作流程可以用**任務權杖（task token）** 暫停，等主管核准後再繼續執行退款，單次執行最長可達 1 年。

- **AgentCore Policy**：它會直接拒絕這些呼叫，不會等待主管核准，因此主管同意的退款也無法透過這個工具執行。
- **系統提示**：它只能影響模型的行為，無法保證代理每次都遵守，也沒有等待主管回覆的機制。
- **Express 工作流程**：它最長只能執行 5 分鐘，也不支援以任務權杖等待回呼，等不到主管在 2 天內的回覆。

官方文件：[以任務權杖等待回呼](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html)、[Standard 與 Express 工作流程的差別](https://docs.aws.amazon.com/step-functions/latest/dg/concepts-standard-vs-express.html)

</Quiz>

<Quiz
  qnum={34}
  total={65}
  question="訂單函式的資源型政策只有一條 Allow：主體是 s3.amazonaws.com，並以條件限定來源貯體與來源帳號。同一個帳號裡的部署角色，以及合作夥伴帳號裡的分析角色，各自的 IAM 政策都允許對這個函式的 ARN 執行 lambda:InvokeFunction，沒有其他政策限制這兩個角色。當兩個角色直接叫用這個函式時，結果是什麼？"
  options={[
    '部署角色與分析角色都能叫用函式',
    '部署角色能叫用函式，分析角色遭到拒絕',
    '部署角色遭到拒絕，分析角色能叫用函式',
    '部署角色與分析角色都遭到拒絕',
  ]}
  answer={1}>

**正解：B**

在同一個帳號內，身分型政策與函式的資源型政策**任一方允許**就足夠，所以部署角色能叫用函式。**跨帳號**存取則需要雙方都允許，而函式的資源型政策沒有允許分析角色，因此遭到拒絕。這條 Allow 只是授予 S3 權限，並不會排除同帳號裡已獲授權的身分。

- **兩者都能叫用**：分析角色位於另一個帳號，自己帳號的 IAM 政策允許還不夠，函式的資源型政策也要允許它。
- **只有分析角色能叫用**：這把兩種情況弄反了：同帳號的部署角色有 IAM 政策就足夠，跨帳號的分析角色則還缺函式這一側的允許。
- **兩者都遭到拒絕**：這是把資源型政策當成唯一的允許清單。政策裡沒有 Deny，擋不住同帳號裡 IAM 政策已允許的部署角色。

官方文件：[Lambda 的資源型政策](https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html)、[IAM 政策評估邏輯](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)

</Quiz>

<Quiz
  qnum={35}
  total={65}
  question="某保險公司的開發帳號是 AWS Organizations 的成員帳號，由多個團隊共用，各團隊都以 Converse API 呼叫 Amazon Bedrock 的基礎模型。資安團隊只核准其中一個模型，帳號裡的任何角色都不能使用其他模型，日後新建的角色也一樣。另外，一個盤點函式每天以 ListFoundationModels 記錄模型清單，但它所在的私有子網路沒有通往 NAT gateway 或網際網路閘道的路由，呼叫一直逾時。哪兩項設定符合這些需求？（選兩項）"
  options={[
    '在帳號的 SCP 拒絕以 InvokeModel 系列動作叫用其他模型',
    '在 VPC 建立 bedrock-runtime 的 Interface 端點',
    '在 VPC 建立 bedrock-runtime 的 Gateway 端點',
    '在執行角色只允許對這個模型執行 InvokeModel 系列動作',
    '在 VPC 建立 bedrock 的 Interface 端點',
  ]}
  answer={[0, 4]}>

**正解：A、E**

`ListFoundationModels` 是管理用的 API，由 **bedrock** 端點提供，不在 bedrock-runtime；函式的子網路沒有對外的路徑，所以需要 bedrock 的 **Interface 端點**。**SCP** 為整個成員帳號設定權限上限，日後新建的角色也受限制；`Converse` 以 `bedrock:InvokeModel` 授權，因此會一併受限。

- **bedrock-runtime 的 Interface 端點**：它提供的是推論用的 API，例如 `InvokeModel` 與 `Converse`；盤點函式讀取模型清單的請求要送到 bedrock，仍然會逾時。
- **Gateway 端點**：這種端點只支援 S3 與 DynamoDB，Bedrock 要使用 Interface 端點。
- **執行角色的模型限制**：它只限制使用這個角色的函式，其他團隊的角色與日後新建的角色仍能使用未核准的模型。

官方文件：[以 VPC 與 PrivateLink 保護 Bedrock 資料](https://docs.aws.amazon.com/bedrock/latest/userguide/usingVPC.html)、[服務控制政策（SCP）](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)

</Quiz>

<Quiz
  qnum={36}
  total={65}
  question="兩個 Lambda 函式共用一個執行角色：匯出函式把報表寫入合作夥伴帳號的 S3 貯體，對帳函式從同一個貯體讀取檔案。合作夥伴的貯體政策只允許這個角色的 ARN，而且下一季之前不會修改。本週的稽核要求匯出函式只能寫入物件，對帳函式只能讀取物件。哪個做法最合適？"
  options={[
    '為共用角色設定權限邊界，並將上限設為讀取與寫入物件這兩個動作',
    '在共用角色的政策中，以 lambda:SourceFunctionArn 條件分別允許動作',
    '為兩個函式各建立一個執行角色，並分別附上只包含所需動作的 IAM 政策',
    '在兩個函式的資源型政策中，分別列出各函式可以執行的 S3 動作',
  ]}
  answer={1}>

**正解：B**

Lambda 會在函式程式碼發出的 AWS 請求中帶入函式的 ARN。共用角色的政策可以用 **`lambda:SourceFunctionArn`** 條件鍵，只允許匯出函式執行 `s3:PutObject`、只允許對帳函式執行 `s3:GetObject`。角色的 ARN 沒有改變，合作夥伴的貯體政策也就不必修改。

- **權限邊界**：它套用在整個角色，兩個函式的權限上限相同，仍然都能讀取與寫入物件。
- **每個函式一個角色**：這通常是首選，但新角色的 ARN 不在合作夥伴的貯體政策裡，而對方下一季之前不會修改，函式會無法存取貯體。
- **函式的資源型政策**：它決定誰能叫用或管理函式，無法限制函式程式碼對 S3 執行的動作。

官方文件：[Lambda 執行角色](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html)、[IAM 的跨帳號資源存取](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html)

</Quiz>

<Quiz
  qnum={37}
  total={65}
  question="一家氣象資料公司用 API Gateway 的 HTTP API 把資料賣給其他企業，並以 Lambda 授權方驗證呼叫者的身分。公司準備推出兩種等級：基本級的每家客戶每月可呼叫 100,000 次，專業級的每家客戶每月可呼叫 2,000,000 次。團隊希望由 API Gateway 套用這些上限，不自行撰寫計數程式。哪個做法最合適？"
  options={[
    '改用 REST API，為每家客戶建立 API 金鑰並加入對應的使用方案',
    '沿用 HTTP API，為每個等級建立一個階段並設定路由的節流上限',
    '改用 REST API，關聯 AWS WAF 並對每個來源 IP 設定速率規則上限',
    '沿用 HTTP API，為每家客戶建立 API 金鑰並加入對應的使用方案',
  ]}
  answer={0}>

**正解：A**

**使用方案（usage plan）** 可以為每組 **API 金鑰**設定每月配額與節流上限，由 API Gateway 計數。**REST API** 支援使用方案，HTTP API 則不支援。API 金鑰只用來識別客戶與計量，身分驗證仍由 Lambda 授權方負責。

- **各等級的階段與路由節流**：路由節流限制的是每秒請求數，由該階段的所有客戶共用，不會計算單一客戶每月的次數。
- **AWS WAF 速率規則**：它計算的是幾分鐘內的請求數，沒有每月的配額；來源 IP 也不等於客戶。
- **HTTP API 的使用方案**：HTTP API 不支援 API 金鑰與使用方案，無法依客戶套用每月上限。

官方文件：[REST API 的使用方案與 API 金鑰](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html)、[選擇 REST API 或 HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html)

</Quiz>

## 第三部分 · 測試與部署（第 38–51 題）

<Quiz
  qnum={38}
  total={65}
  question="某 ECS 服務平時執行 4 個任務，由 Application Load Balancer 分配流量。任務使用一套商用函式庫，授權條款規定同一時間最多只能執行 5 個任務。團隊固定在凌晨發布新的任務定義，這段時間只要有 3 個任務就能承擔流量。應該採用哪種部署設定？"
  options={[
    '滾動更新，minimumHealthyPercent 為 100，maximumPercent 為 200',
    '滾動更新，minimumHealthyPercent 為 100，maximumPercent 為 150',
    '滾動更新，minimumHealthyPercent 為 75，maximumPercent 為 125',
    '藍綠部署，由 ECS 一次轉移全部流量，bakeTimeInMinutes 為 10',
  ]}
  answer={2}>

**正解：C**

滾動更新期間，任務數介於下限與上限之間：下限是 4 × 75% = **3 個**，上限是 4 × 125% = **5 個**。凌晨有 3 個任務就足夠，所以 ECS 可以先停止 1 個舊任務再啟動新任務，過程中 RUNNING 與 PENDING 的任務合計最多 5 個，符合授權條款。

- **上限 200%**：任務數的上限是 4 × 200% = 8 個，ECS 可以同時啟動 4 個新任務，超過授權允許的 5 個。
- **上限 150%**：任務數的上限是 4 × 150% = 6 個，ECS 可以同時啟動 2 個新任務，超過授權允許的 5 個。
- **藍綠部署**：它會先啟動一整組新任務，此時舊任務仍在執行，共有 4 + 4 = 8 個任務，超過授權允許的 5 個。

官方文件：[ECS 滾動更新](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html)、[ECS 藍綠部署](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-blue-green.html)

</Quiz>

<Quiz
  qnum={39}
  total={65}
  question="工程師以 CodeDeploy 轉移 Lambda 別名的流量，並以 CloudWatch 警報停止有問題的部署。這個函式過去出現過一種記憶體洩漏，新版本持續接收流量約 8 分鐘後才會觸發警報。團隊要求警報觸發之前，新版本最多只接收 10% 的請求，而且整個轉移要在 15 分鐘內完成。應該選擇哪個部署組態？"
  options={[
    'CodeDeployDefault.LambdaCanary10Percent10Minutes',
    'CodeDeployDefault.LambdaCanary10Percent5Minutes',
    'CodeDeployDefault.LambdaLinear10PercentEvery1Minute',
    'CodeDeployDefault.LambdaLinear10PercentEvery2Minutes',
  ]}
  answer={0}>

**正解：A**

**Canary** 組態先轉移 10% 的流量，等待指定的時間後，再一次轉移其餘 90%。等待 10 分鐘涵蓋了第 8 分鐘才出現的問題，這段期間新版本只接收 10% 的請求；轉移在第 10 分鐘完成，也符合 15 分鐘的限制。

- **Canary，等待 5 分鐘**：其餘 90% 在第 5 分鐘就轉移完畢，到第 8 分鐘警報觸發時，所有請求都已進入新版本。
- **Linear，每分鐘 10%**：流量每分鐘增加 10%，到第 8 分鐘時，新版本已接收約 90% 的請求。
- **Linear，每 2 分鐘 10%**：到第 8 分鐘時，新版本已接收約 50% 的請求，而且要到第 18 分鐘才完成，超過 15 分鐘。

官方文件：[CodeDeploy 的部署組態](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html)

</Quiz>

<Quiz
  qnum={40}
  total={65}
  question="一款手機遊戲的後端是 API Gateway 的 REST API，App 經由自訂網域呼叫 prod 階段。新的 API 定義修改了回應的對應範本，把兩個欄位改了名稱，後端的 Lambda 函式沒有改動。目前的 App 只讀取舊名稱，開發中的下一版只讀取新名稱，它要呼叫的網址還可以調整。每次改版後，約 30% 的玩家要好幾個月才會更新。團隊要讓新舊兩版 App 都正常運作，哪個做法最合適？"
  options={[
    '在 prod 階段設定 canary release，並將新定義部署到 canary',
    '發布函式的新版本，並以別名的加權路由分配 prod 階段的請求',
    '將新定義部署到 prod 階段，並在發現異常時改回先前的部署',
    '將新定義部署到新的階段，並在自訂網域加上新的基底路徑對應',
  ]}
  answer={3}>

**正解：D**

舊版 App 還會使用好幾個月，所以兩份定義要**同時存在**。把新定義部署到**新的階段**，再以**基底路徑對應（base path mapping）** 在同一個自訂網域提供新的路徑：舊版 App 繼續呼叫原本的路徑，下一版 App 呼叫新的路徑，兩者互不影響。

- **canary release**：它按比例把 prod 階段的請求送到新定義，無法分辨 App 的版本，部分舊版 App 會收到改名後的欄位而讀不到資料。
- **別名的加權路由**：它在函式的兩個版本之間分配請求，而函式沒有改動；對應範本屬於 API 的部署，不會隨別名切換。
- **直接部署到 prod 階段**：所有請求會立刻使用新的欄位名稱，尚未更新的 App 都讀不到資料；改回先前的部署後，又換成下一版 App 讀不到。

官方文件：[API Gateway REST API 的自訂網域名稱](https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-custom-domains.html)

</Quiz>

<Quiz
  qnum={41}
  total={65}
  question="某銀行的 CodePipeline 管線採預設的執行模式，每次合併到主分支時啟動，依序執行建置、整合測試與正式部署三個階段。季末結帳的 5 天內，正式環境不能有任何變更，但開發者仍會照常合併，也要繼續看到新的整合測試結果。結帳結束後，只需要部署最新的版本。團隊應該如何調整這條管線？"
  options={[
    '在整合測試階段後停用階段轉換',
    '將管線的執行模式設為 QUEUED',
    '將管線的執行模式設為 PARALLEL',
    '在整合測試階段前加入手動核准動作',
  ]}
  answer={0}>

**正解：A**

**停用階段轉換**後，執行仍會完成建置與整合測試，只是停在正式部署之前。管線採預設的 **SUPERSEDED** 模式，等待中的執行會被較新的執行取代，所以結帳後重新啟用轉換，只有最新的版本會繼續部署。

- **QUEUED 模式**：它讓各次執行排隊，逐一通過所有階段，結帳期間仍會部署到正式環境。
- **PARALLEL 模式**：它讓各次執行同時進行，每一次都會走到正式部署，結帳期間的變更沒有被擋下。
- **手動核准**：執行會停在整合測試之前，結帳期間就看不到新的測試結果；核准動作要放在整合測試與正式部署之間才有用。

官方文件：[管線執行的運作方式](https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works.html)、[CodePipeline 的執行模式](https://docs.aws.amazon.com/codepipeline/latest/userguide/execution-modes.html)

</Quiz>

<Quiz
  qnum={42}
  total={65}
  question="CodeBuild 專案在 build 階段建置映像，並在容器內執行單元測試，接著在 post_build 階段將映像推送到 ECR。昨天單元測試失敗，這次建置也標示為失敗，但 ECR 裡仍出現了新的映像。團隊希望測試失敗時不要推送映像，並維持目前各階段的分工。應該在 buildspec 加入哪個設定？"
  options={[
    '在 post_build 階段設定 on-failure: CONTINUE',
    '在 build 階段設定 on-failure: CONTINUE',
    '在 build 階段設定 on-failure: ABORT',
    '在 post_build 階段設定 on-failure: ABORT',
  ]}
  answer={2}>

**正解：C**

build 階段失敗後，CodeBuild **預設仍會執行 post_build 階段**，所以映像照樣推送。在 build 階段設定 **`on-failure: ABORT`**，測試失敗時就會中止建置，不再執行 post_build 的推送命令。

- **post_build 階段：CONTINUE**：它決定 post_build 的命令失敗後是否繼續，不影響測試失敗後會不會進入 post_build。
- **build 階段：CONTINUE**：它會在測試失敗後繼續進入下一個階段，映像仍會推送。
- **post_build 階段：ABORT**：它只處理 post_build 自己的命令失敗。測試是在 build 階段失敗，推送命令仍會執行。

官方文件：[CodeBuild 的 buildspec 參考](https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html)

</Quiz>

<Quiz
  qnum={43}
  total={65}
  question="維運團隊以 CodeDeploy 對一組 EC2 執行個體做就地部署。上一個修訂版部署成功，但其中用來停止應用程式的腳本寫錯了路徑。今天部署新的修訂版時，每台執行個體都在 ApplicationStop 事件失敗，日誌顯示找不到要停止的程式。哪個做法能讓新的修訂版完成部署？"
  options={[
    '以 --file-exists-behavior OVERWRITE 選項重新部署',
    '修正新修訂版裡用來停止程式的腳本，然後重新部署',
    '以 --ignore-application-stop-failures 選項重新部署',
    '從新修訂版移除 ApplicationStop 掛鉤，然後重新部署',
  ]}
  answer={2}>

**正解：C**

ApplicationStop 發生在下載新修訂版之前，CodeDeploy 代理程式執行的是**上一次成功部署**的 AppSpec 與腳本，所以修改新修訂版沒有作用。加上 **`--ignore-application-stop-failures`** 後，部署會略過這個失敗並繼續；完成後，下一次部署就會使用這次修訂版裡的停止腳本。

- **覆寫既有檔案**：它處理的是安裝時目標位置已有檔案的情況，而這次在複製檔案之前就失敗了。
- **修正新的停止腳本**：新修訂版的腳本要到下一次部署才會用於 ApplicationStop，這次執行的仍是上一個修訂版裡寫錯路徑的腳本。
- **移除掛鉤**：這個事件依照上一次成功部署的 AppSpec 執行，新修訂版裡有沒有這個掛鉤都不影響這次部署。

官方文件：[AppSpec 的 hooks 區段](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html)

</Quiz>

<Quiz
  qnum={44}
  total={65}
  question="倉儲系統的團隊以 AWS CDK 定義 DynamoDB 資料表與扣庫存的 Lambda 函式。每次提交時，CodeBuild 要驗證兩件事：資料表節流時，函式會回傳可重試的錯誤；範本裡的資料表已啟用刪除保護。這個建置專案的服務角色沒有 DynamoDB 與 CloudFormation 的權限。哪兩項做法最合適？（選兩項）"
  options={[
    '將堆疊部署到測試環境，並以 describe-table 檢查資料表屬性',
    '以 CDK 的 assertions 模組，檢查合成後範本的資料表屬性',
    '在單元測試以 stub 取代 DynamoDB 用戶端，並擲出節流例外',
    '在 DynamoDB Local 建立佈建容量很低的資料表，並執行函式',
    '以 sam local invoke 執行函式，並連線到開發環境的資料表',
  ]}
  answer={[1, 2]}>

**正解：B、C**

真實或本機的資料表很難在測試中重現節流；以 **stub** 取代 SDK 用戶端並擲出節流例外，就能檢查函式的錯誤處理。**CDK assertions** 檢查的是合成出來的 CloudFormation 範本，不必部署，也不需要 AWS 權限。

- **部署後檢查**：部署堆疊與查詢資料表需要 CloudFormation 與 DynamoDB 的權限，這個建置專案兩者都沒有。
- **本機資料庫**：DynamoDB Local 會忽略佈建容量的設定，不會節流，所以測不到這個錯誤。
- **連線到開發環境的資料表**：函式雖然在本機執行，仍要以 AWS 憑證存取真實的資料表，而服務角色沒有 DynamoDB 的權限。

官方文件：[測試 Lambda 函式](https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html)、[AWS CDK 開發人員指南](https://docs.aws.amazon.com/cdk/v2/guide/home.html)

</Quiz>

<Quiz
  qnum={45}
  total={65}
  question="發布流程把函式的套件上傳到 S3，檔名固定為 app.zip，接著以同一份 CloudFormation 範本更新堆疊，範本中 Lambda 函式的 S3Key 也固定是 app.zip。最近兩次發布時，CloudFormation 都回報沒有需要更新的內容，函式仍執行舊的程式碼。團隊希望每次發布都由堆疊更新函式，更新失敗時也由堆疊回復到先前的程式碼。哪個做法最合適？"
  options={[
    '以提交雜湊為套件命名，並以範本參數傳入新的 S3Key',
    '上傳套件之後，以 update-function-code 更新函式',
    '在 S3 貯體啟用版本控制，並以相同的 S3Key 上傳套件',
    '更新堆疊之前，先對函式執行漂移偵測並修正差異',
  ]}
  answer={0}>

**正解：A**

CloudFormation 比較的是**範本與參數**有沒有改變，不會檢查 S3 物件的內容。每次發布都使用新的 **S3Key**，函式的程式碼屬性就會改變，堆疊便會更新函式；更新失敗時，堆疊也能回復到舊 S3Key 的套件。

- **直接更新函式**：函式會執行新的程式碼，但變更發生在堆疊之外，更新失敗時無法由堆疊回復。
- **貯體版本控制**：貯體會保留舊的套件，但範本與參數都沒有改變，CloudFormation 仍然不會更新函式；範本也要指定 S3ObjectVersion 才行。
- **漂移偵測**：它比對的是資源目前的設定與範本是否一致，不會發現 S3 裡有新的套件。

官方文件：[CloudFormation 更新資源的行為](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-update-behaviors.html)、[CloudFormation 範本參數](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html)

</Quiz>

<Quiz
  qnum={46}
  total={65}
  question="某 ECR 儲存庫有 40 個標籤以 prod- 開頭的映像，其中 12 個在最近 30 天內推送；另有 25 個標籤以 dev- 開頭的映像，全部在 30 天以前推送。每個映像只有一個標籤。生命週期政策有兩條規則：優先順序 1 對 prod- 開頭的標籤保留最新 20 個；優先順序 2 的 tagStatus 為 any，推送超過 30 天就過期。政策執行後，儲存庫會剩下多少個映像？"
  options={[
    '12 個',
    '20 個',
    '40 個',
    '45 個',
  ]}
  answer={1}>

**正解：B**

優先順序 1 的規則保留最新 20 個 prod- 映像，其餘 20 個過期。**符合較高優先順序規則標籤條件的映像，不會因較低優先順序的規則而過期**，所以保留的 20 個當中，推送超過 30 天的 8 個不受優先順序 2 影響。優先順序 2 的規則只清除 25 個 dev- 映像，最後剩下 40 + 25 - 20 - 25 = 20 個。

- **12 個**：這是讓優先順序 2 的規則也清除 8 個較舊的 prod- 映像，但它們符合優先順序 1 的標籤條件，不會因此過期。
- **40 個**：這是把優先順序 1 的規則當成只保護 prod- 映像。它保留最新 20 個，也會讓其餘 20 個過期。
- **45 個**：這是只計算優先順序 1 的規則，漏掉優先順序 2 的規則會清除 25 個 dev- 映像。

官方文件：[ECR 生命週期政策](https://docs.aws.amazon.com/AmazonECR/latest/userguide/LifecyclePolicies.html)

</Quiz>

<Quiz
  qnum={47}
  total={65}
  question="開發者建立了一條 CodePipeline 管線：合併到主分支後，CodeBuild 建置映像，以提交雜湊為標籤推送到 ECR；部署階段使用 CodeDeploy 的 ECS 藍綠部署動作。儲存庫裡已有部署規格與任務定義範本，由來源階段的成品提供，範本的映像欄位是預留位置。第一次執行時，映像已經推送成功，部署動作卻因為找不到要填入的映像而失敗。建置階段的輸出成品應該包含哪個檔案？"
  options={[
    'appspec.yaml，內含任務定義與容器連接埠',
    'imagedefinitions.json，內含容器名稱與映像 URI',
    'taskdef.json，內含容器設定與映像預留位置',
    'imageDetail.json，內含 ECR 映像的完整 URI',
  ]}
  answer={3}>

**正解：D**

CodeDeploy 的 ECS 藍綠部署動作從 **imageDetail.json** 取得**映像 URI**，填入任務定義範本的預留位置，再註冊新的任務定義修訂版。這條管線由 CodeBuild 推送映像，沒有使用 ECR 來源動作，所以這個檔案要由建置階段產生。

- **appspec.yaml**：它就是部署規格，來源階段的成品已經提供；其中指定任務定義與接收流量的容器，沒有映像 URI。
- **imagedefinitions.json**：這個檔案供 ECS 標準部署動作做滾動更新時使用，CodeDeploy 的 ECS 藍綠部署動作不會讀取它。
- **taskdef.json**：它就是任務定義範本，來源階段的成品已經提供；缺少的是要填入預留位置的映像 URI。

官方文件：[以 CodeDeploy 進行 ECS 藍綠部署](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-bluegreen.html)、[CodePipeline 的動作結構參考](https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference.html)

</Quiz>

<Quiz
  qnum={48}
  total={65}
  question="網路商店的結帳服務在 ECS 上以滾動更新部署，前方是 Application Load Balancer。新版本啟動後要先花約 2 分鐘載入促銷規則，載入完成前，健康檢查路徑會回傳 503。今天部署時，每個新任務都在啟動約 1 分鐘後被判定為不健康而遭到取代，部署一直無法完成，舊任務則正常服務。團隊要讓新版本順利上線，而且更新期間的服務容量不能減少。哪個做法最合適？"
  options={[
    '在目標群組縮短健康檢查的間隔，並提高健康門檻',
    '在服務的部署組態啟用部署斷路器，並開啟自動回復',
    '在服務的部署組態加入 CloudWatch 警報，並開啟自動回復',
    '將 minimumHealthyPercent 設為 100，並延長健康檢查寬限期',
  ]}
  answer={3}>

**正解：D**

新版本沒有故障，只是需要約 2 分鐘載入。設定**健康檢查寬限期（health check grace period）** 後，ECS 在任務啟動後的這段時間內會忽略不健康的結果，任務就能完成載入。**minimumHealthyPercent** 為 100 時，ECS 要等新任務通過健康檢查才停止舊任務，服務容量不會減少。

- **調整健康檢查**：間隔縮短後，新任務會更早被判定為不健康；提高健康門檻則需要更多次成功，兩者都不會增加載入的時間。
- **部署斷路器**：它會在新任務反覆未通過健康檢查時停止部署，並回到上一個版本；這裡的新版本沒有故障，團隊要的是讓它上線。
- **部署警報**：警報觸發後，ECS 會回到上一個版本，新版本仍然沒有上線；新任務可用的載入時間也沒有改變。

官方文件：[ECS 滾動更新](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html)、[UpdateService：healthCheckGracePeriodSeconds 參數](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_UpdateService.html)

</Quiz>

<Quiz
  qnum={49}
  total={65}
  question="訂房網站以 AWS AppConfig 管理功能旗標，各個 ECS 任務中的 AppConfig Agent 每 15 秒取得一次設定。平常的新功能都逐步推出，並依警報自動回復。團隊現在要新增一個停用第三方支付的旗標：支付商故障時，所有任務要在 30 秒內停用這項功能，而且不重新部署任務。推送這個旗標時，應該使用哪個部署策略？"
  options={[
    'AppConfig.Linear20PercentEvery6Minutes',
    'AppConfig.AllAtOnce',
    'AppConfig.Linear50PercentEvery30Seconds',
    'AppConfig.Canary10Percent20Minutes',
  ]}
  answer={1}>

**正解：B**

這個旗標用來**立即**停用功能，逐步推出反而會延長故障的影響。**AppConfig.AllAtOnce** 會立刻把新設定提供給所有目標，各任務在下一次取得設定時（最多 15 秒）就會停用這項功能，符合 30 秒的要求。

- **Linear，每 6 分鐘 20%**：它每 6 分鐘推送到 20% 的目標，要 30 分鐘才會涵蓋所有任務。
- **Linear，每 30 秒 50%**：它每 30 秒推送到一半的目標，另一半的任務加上取得設定的間隔，會超過 30 秒。
- **Canary，20 分鐘**：它在 20 分鐘內逐步推送到所有目標，遠超過 30 秒；這種策略適合平常推出新功能。

官方文件：[AppConfig 的部署策略](https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-deployment-strategy.html)

</Quiz>

<Quiz
  qnum={50}
  total={65}
  question="公司規定所有容器都要以內部審核過的 Debian 基底映像建置。團隊把一個 Python 處理程式放進這個映像並推送到 ECR，再用它建立 Lambda 函式。函式建立成功，但每次叫用都失敗，日誌顯示程序沒有取得事件就結束；同一個映像在 ECS 執行則沒有問題。團隊要讓函式正常執行，並遵守基底映像的規定。哪個做法最合適？"
  options={[
    '在映像中安裝 Lambda 執行期介面用戶端（RIC）作為 ENTRYPOINT',
    '將函式的 Handler 設定改為處理程式的模組與函式名稱',
    '在映像中加入 Lambda 執行期介面模擬器（RIE）作為 ENTRYPOINT',
    '改以 AWS 提供的 Python 專用 Lambda 基底映像重新建置並推送',
  ]}
  answer={0}>

**正解：A**

Lambda 透過 **Runtime API** 把事件交給容器。AWS 提供的 Python 基底映像已內建與它溝通的元件；使用自己的基底映像時，要自行加入**執行期介面用戶端（runtime interface client，RIC）**，由它取得事件、呼叫處理程式並傳回結果。基底映像不必更換，仍符合公司的規定。

- **Handler 設定**：這個設定適用於 .zip 套件；容器映像由 CMD 指定處理程式，而且改了之後仍沒有元件去取得事件。
- **執行期介面模擬器**：模擬器是在本機測試時代替 Lambda 服務的工具，映像本身仍然缺少向 Runtime API 取得事件的元件。
- **AWS 基底映像**：這是最省事的做法，但違反所有容器都要使用內部 Debian 基底映像的規定。

官方文件：[以容器映像建立 Lambda 函式](https://docs.aws.amazon.com/lambda/latest/dg/images-create.html)

</Quiz>

<Quiz
  qnum={51}
  total={65}
  question="訂票平台的管線會把每個版本部署到測試環境，再對 REST API 發出真實請求做整合測試。API 後端的 Lambda 函式會呼叫合作銀行的付款端點，而銀行的測試端點只在上班時間開放，夜間執行的管線因此經常失敗。團隊希望任何時段都能執行測試，並且仍要驗證 API Gateway、Lambda 與 DynamoDB 之間的實際整合。哪個做法最合適？"
  options={[
    '在付款用戶端加入指數退避重試，並延長函式的逾時設定',
    '以 API Gateway 模擬整合建立付款端點，供測試環境的函式呼叫',
    '在建置階段執行測試，以模擬物件取代付款與 DynamoDB 用戶端',
    '將測試環境的 API 方法改為模擬整合，傳回預先設定的回應',
  ]}
  answer={1}>

**正解：B**

測試要擺脫外部服務的影響，又要保留自己系統的真實整合，就只替換**外部相依**。API Gateway 的**模擬整合（mock integration）** 不需要後端就能傳回設定好的回應，測試環境的函式以環境變數改為呼叫這個端點，其餘路徑都是真的。

- **退避重試**：重試適合短暫的錯誤；銀行的端點整晚都不開放，重試到函式逾時仍會失敗。
- **模擬物件**：這是單元測試的做法，不會經過已部署的 API Gateway，也不會存取真正的 DynamoDB 資料表。
- **API 方法改為模擬整合**：API Gateway 會直接回應，請求不會進入 Lambda 與 DynamoDB，團隊要驗證的整合就沒有測到。

官方文件：[設定整合回應（REST API）](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-integration-settings-integration-response.html)、[API Gateway 開發人員指南](https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html)

</Quiz>

## 第四部分 · 疑難排解與最佳化（第 52–65 題）

<Quiz
  qnum={52}
  total={65}
  question="一個旅宿網站有 6 個 REST API，API Gateway 與後端的 Lambda 函式都已啟用 X-Ray 追蹤，取樣採預設設定。客服每天接到幾件訂房變慢的回報，但訂房 API 只占全部流量的 1%，開發者在 X-Ray 大多找不到對應的追蹤。團隊希望訂房 API 的每個請求都留下追蹤，其他 API 的追蹤數量則維持現狀。哪個做法符合這些需求？"
  options={[
    '建立 X-Ray 群組，以訂房 API 的名稱作為篩選運算式',
    '將預設取樣規則的固定比率由 5% 提高到 100%',
    '新增比對訂房 API 後端函式的取樣規則，固定比率設為 100%',
    '新增比對訂房 API 階段的取樣規則，固定比率設為 100%',
  ]}
  answer={3}>

**正解：D**

X-Ray 依**取樣規則**決定記錄哪些請求。預設規則每秒記錄第一個請求，其餘只取 5%，流量少的 API 很容易漏掉。為訂房 API 的階段新增一條優先順序在前、固定比率為 100% 的規則，它的每個請求都會被記錄，其他 API 仍套用預設規則。

- **X-Ray 群組**：群組只會整理已經記錄的追蹤，沒有被取樣的請求仍然找不到。
- **提高預設規則的比率**：其他 5 個 API 的請求也會全部被記錄，追蹤數量大增，不符合維持現狀的要求。
- **比對 Lambda 函式的規則**：取樣決定在入口的 API Gateway 就已做出，Lambda 會沿用上游的決定，函式本身也不能設定取樣率。

官方文件：[以 X-Ray 追蹤 API Gateway REST API 的請求](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-xray.html)、[以 X-Ray 追蹤 Lambda 函式](https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html)

</Quiz>

<Quiz
  qnum={53}
  total={65}
  question="一款手機遊戲每次改版後，數十萬台裝置會在同一時段下載 S3 貯體中的同一個資源清單檔。檔案約 200 KB，下次改版前內容都不會變更。尖峰時每秒約有 20,000 次 GET，部分請求收到 503 Slow Down。用戶端已使用指數退避加抖動重試，但玩家進入遊戲的時間明顯變長。哪個做法最能解決問題？"
  options={[
    '在物件索引鍵開頭加上雜湊值，分散到不同前綴',
    '在貯體前建立 CloudFront 散佈，並啟用邊緣快取',
    '將用戶端的重試模式改為 adaptive，並提高重試次數',
    '為貯體啟用 Transfer Acceleration，並改用加速端點',
  ]}
  answer={1}>

**正解：B**

S3 的每個前綴每秒至少可處理 5,500 個 GET，但這裡每秒 20,000 個請求都讀取**同一個物件**，分散前綴沒有幫助。檔案在改版前不會變更，適合由 **CloudFront** 在邊緣節點快取，大部分下載不會再送到 S3。改版時建立失效，邊緣節點就會取得新檔案。

- **分散前綴**：雜湊前綴能分散許多不同的物件；這裡所有請求都讀取同一個檔案，改名後仍集中在同一個索引鍵。
- **調整重試模式**：用戶端會放慢速度並等待更久，S3 要處理的下載次數沒有減少，玩家也不會更快進入遊戲。
- **Transfer Acceleration**：這項功能縮短長距離傳輸的時間，但不會快取內容，每個 GET 仍會送到 S3。

官方文件：[S3 效能最佳化最佳實務](https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html)、[管理內容在邊緣快取中保留的時間](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html)

</Quiz>

<Quiz
  qnum={54}
  total={65}
  question="車隊管理系統以 Lambda 處理 Kinesis 資料串流中的車輛定位資料，分區鍵為車輛編號。串流有 4 個分片，事件來源映射的批次大小為 100，其餘設定採預設值。車隊擴增後，每秒約有 500 筆資料，函式處理每批需要 1 秒，其中約 0.9 秒在等待地圖服務回應。CloudWatch 顯示 IteratorAge 持續上升，函式沒有錯誤，也沒有被節流。同一輛車的資料必須依序處理。哪兩個做法能讓處理速度追上資料量？（選兩項）"
  options={[
    '將事件來源映射的 ParallelizationFactor 設為 2',
    '為函式註冊增強型散發（enhanced fan-out）取用者',
    '將資料串流的分片數量提高一倍，成為 8 個',
    '為函式設定保留並行，並將數量設為 100',
    '將函式的記憶體提高到 1,769 MB（1 個 vCPU）',
  ]}
  answer={[0, 2]}>

**正解：A、C**

每個分片預設同時只處理一批，4 個分片每秒最多處理 4 × 100 = 400 筆，追不上每秒 500 筆。把 **ParallelizationFactor** 設為 2，或把**分片數量**加到 8 個，都能同時處理 8 批，也就是每秒 800 筆，而且同一個分區鍵的資料仍會依序處理。

- **增強型散發**：它為取用者提供專屬的讀取頻寬；這裡每個分片每秒只有約 125 筆，瓶頸是函式處理的速度，不是讀取。
- **保留並行**：函式沒有被節流，代表並行數量足夠；同時處理的批次數由分片數量與 ParallelizationFactor 決定，保留並行不會增加批次。
- **提高記憶體**：更多記憶體會帶來更多 CPU，但每批約有 0.9 秒在等待地圖服務；就算其餘 0.1 秒完全省下，每秒最多也只能處理 4 × 100 ÷ 0.9，約 444 筆。

官方文件：[搭配 Kinesis Data Streams 使用 Lambda](https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html)

</Quiz>

<Quiz
  qnum={55}
  total={65}
  question="訂單資料表採佈建容量模式，寫入容量為 3,000 WCU，每筆訂單不到 1 KB。資料表有一個投影所有屬性的 GSI，分區鍵為 couponCode，寫入容量為 500 WCU；只有使用折價券的訂單才有這個屬性，約占 10%。促銷開始後，每秒新增的訂單增加到 4,000 筆，許多 PutItem 收到 ProvisionedThroughputExceededException，SDK 重試後仍會失敗。寫入在資料表與索引的分區鍵上都分布平均。哪個做法最能解決問題？"
  options={[
    '將 GSI 的寫入容量提高到 1,500 WCU',
    '將資料表的寫入容量提高到 4,500 WCU',
    '在資料表的分區鍵加上隨機後綴',
    '將多個 PutItem 合併為 BatchWriteItem',
  ]}
  answer={1}>

**正解：B**

資料表每秒要寫入 4,000 筆 × 1 WCU = **4,000 WCU**，超過目前的 3,000 WCU。GSI 只收錄具有索引鍵屬性的項目，也就是**稀疏索引（sparse index）**：4,000 × 10% = 400 WCU，沒有超過它的 500 WCU。瓶頸在資料表，所以要提高的是資料表的寫入容量。

- **提高 GSI 的容量**：索引每秒只收錄約 400 筆訂單，需要 400 WCU，目前的 500 WCU 已經足夠；多出來的容量也不會分給資料表。
- **分散分區鍵**：這用來分散過熱的分區鍵；這裡的寫入已經分布平均，資料表需要的總寫入容量也不會減少。
- **BatchWriteItem**：批次寫入減少網路往返，但每個項目仍各自消耗寫入容量。

官方文件：[DynamoDB 的佈建容量模式](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html)、[以次要索引改善資料存取](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html)

</Quiz>

<Quiz
  qnum={56}
  total={65}
  question="連鎖零售商的結帳後端以 Lambda 執行，日誌採 JSON 格式，包含 storeId 與 errorType 欄位，在 CloudWatch Logs 只保留 14 天，沒有匯出到其他地方。今天主管要比較過去 6 個月裡，這個函式每天叫用失敗的次數，不必區分門市或錯誤類型。這個問題只需要回答一次，先前也沒有建立自訂指標。開發者應該怎麼做？"
  options={[
    '在日誌群組建立訂閱篩選條件，將日誌送到 OpenSearch Service',
    '以 Logs Insights 查詢日誌群組，依日期與欄位分組計數',
    '查看函式的 Errors 指標，並以一天為期間加總',
    '在日誌群組建立指標篩選條件，並以欄位作為維度',
  ]}
  answer={2}>

**正解：C**

Lambda 會自動把叫用失敗的次數送到 CloudWatch 的 **Errors** 指標，不需要事先設定。指標與日誌分開保存，以 1 小時彙總的資料點會保留 **455 天（約 15 個月）**，所以日誌過期後，仍能以一天為期間查出過去 6 個月的次數。

- **訂閱篩選條件**：訂閱只會傳送之後寫入的日誌，過去 6 個月的資料不會送到 OpenSearch Service。
- **Logs Insights**：它只能查詢還保留在日誌群組裡的日誌，14 天以前的已經刪除，答不出前幾個月的次數。
- **指標篩選條件**：它只計算建立之後寫入的日誌，過去 6 個月的事件不會補算。

官方文件：[Lambda 函式的指標類型](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html)、[CloudWatch 的概念：指標保留時間](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html)

</Quiz>

<Quiz
  qnum={57}
  total={65}
  question="圖片服務的 Lambda 函式有兩個觸發來源：S3 的物件建立事件，以及 API Gateway 的代理整合。函式的非同步叫用設定為重試 1 次，失敗時的目的地是一個 SQS 佇列。某個版本讓每次執行都擲出例外，這段期間共有 10 個 S3 事件與 10 個 API 請求，每個都只送出一次。函式一共執行幾次，佇列會收到幾則訊息？"
  options={[
    '執行 30 次，佇列收到 10 則',
    '執行 30 次，佇列收到 20 則',
    '執行 40 次，佇列收到 10 則',
    '執行 40 次，佇列收到 20 則',
  ]}
  answer={0}>

**正解：A**

S3 以**非同步**方式叫用函式：每個事件執行 1 次並重試 1 次，10 × 2 = 20 次，全部失敗後各送 1 則訊息到目的地，共 10 則。API Gateway 以**同步**方式叫用：10 個請求各執行 1 次，錯誤直接傳回呼叫端。總共執行 20 + 10 = 30 次，佇列收到 10 則。

- **30 次與 20 則**：API Gateway 以同步方式叫用函式，錯誤直接傳回呼叫端，不會送到非同步叫用的失敗目的地。
- **40 次與 10 則**：重試設定只適用於非同步叫用；10 個 API 請求各執行 1 次，Lambda 不會重試。
- **40 次與 20 則**：這是把 API 請求也當成非同步叫用的結果；同步叫用失敗時，Lambda 不會重試，也不會送出訊息到失敗目的地。

官方文件：[非同步叫用 Lambda 函式](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html)、[保留非同步叫用的記錄](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html)

</Quiz>

<Quiz
  qnum={58}
  total={65}
  question="同一個帳號與 Region 有兩個 REST API。正式 API 每收到一個請求，後端函式就會呼叫一次地端的訂單系統；測試 API 只供內部使用，每秒約 50 個請求，連到另一套測試系統。每到整點特賣，正式 API 每秒湧入約 3,000 個請求，而訂單系統每秒最多處理 1,200 個，超過就會停擺數分鐘。公司可以接受特賣期間部分請求失敗，但訂單系統不能停擺。帳號的節流配額是每秒 10,000 個請求，兩個 API 都沒有自訂節流設定。哪個做法最合適？"
  options={[
    '在正式 API 的用戶端加入指數退避與抖動的重試機制',
    '為測試 API 的階段設定每秒 2,000 個請求的節流上限',
    '為測試 API 的後端 Lambda 函式設定 100 個保留並行',
    '為正式 API 的階段設定每秒 1,000 個請求的節流上限',
  ]}
  answer={3}>

**正解：D**

訂單系統每秒只能處理 1,200 個請求，超出的部分要在到達後端之前擋下。在正式 API 的**階段**設定每秒 1,000 個請求的**節流上限**後，API Gateway 會對超出的請求回傳 429，不會叫用函式。實際設定時，突增上限（burst limit）也要一併調低，整點瞬間的請求才不會湧入後端。

- **退避重試**：它只會讓失敗的請求稍後再送一次，沒有限制總量；特賣開始時，每秒約 3,000 個請求仍會送到訂單系統。
- **限制測試 API 的階段**：測試 API 每秒只有約 50 個請求，而且連到另一套系統；讓訂單系統停擺的是正式 API 的流量。
- **測試函式的保留並行**：它只限制測試 API 的函式，正式 API 的請求仍會全部送到訂單系統。

官方文件：[節流 REST API 的請求](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html)

</Quiz>

<Quiz
  qnum={59}
  total={65}
  question="支付函式每次叫用都從 Secrets Manager 讀取合作廠商的 API 金鑰，尖峰每秒約 900 次，費用與延遲都偏高。金鑰每 6 小時自動輪替，舊金鑰在輪替後 10 分鐘失效。函式的流量全天平穩，同一個執行環境經常存活數小時。團隊要大幅減少讀取次數，但不能使用已失效的金鑰。哪個做法符合這些需求？"
  options={[
    '在處理常式外讀取一次，存入全域變數重複使用',
    '在部署時讀取金鑰，寫入以 KMS 加密的環境變數',
    '以 Parameters and Secrets 擴充功能讀取，TTL 設為 5 分鐘',
    '改存為 Parameter Store 的 SecureString 參數，每次叫用時讀取',
  ]}
  answer={2}>

**正解：C**

**AWS Parameters and Secrets Lambda Extension** 在執行環境內快取機密，TTL 到期後才重新向 Secrets Manager 讀取。5 分鐘的 TTL **短於舊金鑰還能使用的 10 分鐘**，所以舊金鑰失效前就會換成新的。讀取次數也由每次叫用一次，降為每個執行環境約 5 分鐘一次。

- **全域變數**：執行環境會存活數小時，輪替 10 分鐘後仍沿用舊金鑰，呼叫就會失敗。
- **環境變數**：它只在更新函式設定時才會改變，金鑰下次輪替後，函式仍會使用舊值。
- **SecureString 參數**：每次叫用仍要讀取一次，次數沒有減少；Parameter Store 也沒有內建的自動輪替。

官方文件：[AWS Parameters and Secrets Lambda Extension](https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets_lambda.html)

</Quiz>

<Quiz
  qnum={60}
  total={65}
  question="週五晚上，外送平台的結帳 API 觸發延遲警報。平台有 14 個微服務，指標與日誌都在 CloudWatch，並已啟用 X-Ray 追蹤。值班的開發者剛加入團隊，不清楚這個 API 依賴哪些服務，也不知道當天有哪些部署。這位開發者想先取得幾個有依據的可能原因，再決定往哪裡查。哪個做法最合適？"
  options={[
    '在 Kiro 開啟結帳服務的專案，分析延遲的可能原因',
    '為這個延遲指標建立 CloudWatch 異常偵測模型',
    '從這個延遲警報啟動 CloudWatch 調查（investigations）',
    '以自然語言產生 Logs Insights 查詢，搜尋結帳服務的日誌',
  ]}
  answer={2}>

**正解：C**

**CloudWatch 調查**以生成式 AI 掃描相關資源的指標、日誌與部署事件，提出可能的原因與佐證，適合還不知道該從哪裡查起的情況。帳號要先建立調查群組。AI 提出的是**假設**，開發者仍要依資料確認，再決定如何處理。

- **Kiro**：它依據專案的程式碼分析，預設看不到正式環境的指標、其他服務的狀況與當天的部署。
- **異常偵測**：它判斷指標是否偏離平常的範圍；警報已經指出延遲異常，它不會說明原因。
- **自然語言查詢日誌**：開發者要先知道該問什麼，而且只會看到結帳服務的日誌，看不到相依的服務與當天的部署。

官方文件：[CloudWatch 調查可以存取的資料](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Investigations-Security.html)

</Quiz>

<Quiz
  qnum={61}
  total={65}
  question="銀行的對帳函式在平日白天由 EventBridge 排程每 5 分鐘觸發一次，夜間與週末不執行。開發者為它建立 CloudWatch 警報：Duration 在 5 分鐘內的最大值超過 20 秒，連續 3 次就透過 SNS 通知，其餘設定採預設值。白天的通知都正確，但每到夜間，警報就顯示 INSUFFICIENT_DATA，值班看板把它標示為異常。團隊希望函式不執行的時段，警報都顯示 OK。警報應該怎麼調整？"
  options={[
    '將評估期間的數量由 3 個減為 1 個',
    '將遺漏資料的處理方式改為 notBreaching',
    '將遺漏資料的處理方式改為 breaching',
    '將監看的指標改為 Errors，門檻設為大於 0',
  ]}
  answer={1}>

**正解：B**

Lambda 只在函式被叫用時才送出 Duration 指標，所以夜間沒有資料點。警報預設把遺漏資料視為 missing，因此進入 `INSUFFICIENT_DATA`。改為 **notBreaching** 後，沒有資料的期間視為未超過門檻，警報會顯示 `OK`；白天仍依實際的執行時間判斷，通知不受影響。

- **減少評估期間**：夜間仍然沒有資料點，警報還是會進入 `INSUFFICIENT_DATA`；白天則只要慢一次就會通知。
- **breaching**：沒有資料的期間會視為超過門檻，警報每晚都會進入 `ALARM` 並送出通知。
- **Errors 指標**：它監看的是函式錯誤，執行變慢時不會通知；函式沒有被叫用時，這個指標也沒有資料點。

官方文件：[使用 CloudWatch 警報](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html)

</Quiz>

<Quiz
  qnum={62}
  total={65}
  question="團隊以 Lambda Power Tuning 測試一個影像分類函式，各記憶體設定的平均執行時間如下：512 MB 為 6.4 秒，1,024 MB 為 3.0 秒，2,048 MB 為 1.4 秒，4,096 MB 為 0.9 秒。函式在背景執行，沒有完成時間的要求，每月的叫用次數固定。團隊希望執行時間的費用最低，應該選擇哪個設定？"
  options={[
    '512 MB',
    '1,024 MB',
    '2,048 MB',
    '4,096 MB',
  ]}
  answer={2}>

**正解：C**

Lambda 的執行費用依**記憶體 × 執行時間（GB-秒）** 計算。四個設定依序是 3.2、3.0、2.8 與 3.6 GB-秒，以 2,048 MB 的 2 × 1.4 = 2.8 最低。CPU 隨記憶體等比增加，運算密集的函式調高記憶體後，縮短的執行時間可能抵過較高的單價。

- **512 MB**：0.5 GB × 6.4 秒 = 3.2 GB-秒。每秒的單價最低，但執行時間長得多，總費用反而較高。
- **1,024 MB**：1 GB × 3.0 秒 = 3.0 GB-秒，高於 2,048 MB 的 2.8 GB-秒。
- **4,096 MB**：4 GB × 0.9 秒 = 3.6 GB-秒。它的速度最快，但題目沒有時間要求，不需要為此多付費用。

官方文件：[設定 Lambda 函式的記憶體](https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html)

</Quiz>

<Quiz
  qnum={63}
  total={65}
  question="某保險公司以 Regional REST API 與 Lambda 代理整合計算保費，大型保單需要 40 到 50 秒。函式逾時設為 2 分鐘，日誌顯示每次都執行成功，但合作夥伴在約 29 秒時收到 504。合作夥伴的系統無法修改，只能在同一個 HTTP 回應中取得結果，最多可以等待 90 秒。哪個做法最合適？"
  options={[
    '申請提高整合逾時的上限，並將整合逾時設為 60 秒',
    '將函式逾時提高到 5 分鐘，並重新部署 API 的階段',
    '改以非同步方式叫用函式，並提供查詢計算結果的端點',
    '改用 HTTP API，並保留原本的 Lambda 代理整合設定',
  ]}
  answer={0}>

**正解：A**

504 來自 API Gateway 的**整合逾時**，REST API 預設為 29 秒，與函式逾時是兩個不同的設定。**Regional 與私有 REST API** 可以申請提高這個上限，代價可能是較低的帳號節流配額。設為 60 秒後，50 秒的計算就能在同一個回應中傳回，合作夥伴不必修改系統。

- **提高函式逾時**：函式在目前的 2 分鐘內就已成功完成，中斷連線的是 API Gateway。
- **非同步加輪詢**：這是處理長時間工作的常見做法，但合作夥伴必須改為輪詢，而它的系統無法修改。
- **HTTP API**：它的整合逾時最多 30 秒，大型保單最長需要 50 秒。

官方文件：[API Gateway 的配額與重要說明](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html)

</Quiz>

<Quiz
  qnum={64}
  total={65}
  question="某銀行以一組 ECS 任務從 SQS 標準佇列取出行銷簡訊的工作，每則訊息包含最多 500 位客戶，發送一批約需 2 分鐘，佇列的可見性逾時為 5 分鐘。任務偶爾會在發送途中當機，之後其他任務又取得同一則訊息，從頭發送一次，部分客戶因此收到兩次簡訊。行銷部門表示，任務當機時可以漏發剩下的簡訊，但不能把整批再發一次。哪個做法最合適？"
  options={[
    '取出訊息後立即呼叫 DeleteMessage，再開始處理',
    '將佇列改為 FIFO 佇列，並啟用 ContentBasedDeduplication',
    '處理期間定期呼叫 ChangeMessageVisibility 延長逾時',
    '將佇列的 VisibilityTimeout 屬性提高到 4 小時',
  ]}
  answer={0}>

**正解：A**

處理完才刪除訊息時，任務當機後會由其他任務重做，屬於**至少一次**處理。這裡的需求相反，可以漏發但不能重做，所以取出訊息後要**先刪除再處理**：任務當機時，訊息已經不在佇列，其他任務不會從頭再發一次。

- **FIFO 佇列**：去重處理的是重複送入佇列的訊息；任務當機後，可見性逾時一到，FIFO 佇列的訊息仍會重新出現。
- **定期延長逾時**：發送一批只要約 2 分鐘，5 分鐘的逾時已經足夠；任務當機後不再延長，訊息仍會重新出現並再次發送。
- **延長佇列的可見性逾時**：它只會延後訊息重新出現的時間；任務當機後，最晚 4 小時內其他任務仍會取得訊息，從頭再發一次。

官方文件：[Amazon SQS 可見性逾時](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)

</Quiz>

<Quiz
  qnum={65}
  total={65}
  question="開發團隊在 Amazon EKS 執行商品服務，容器約 8 秒就能完成啟動。Pod 目前只設定 liveness probe，每 10 秒檢查一次，連續 3 次失敗就重新啟動容器，檢查內容包含資料庫連線。團隊遇到兩個問題：資料庫短暫中斷時，所有容器都被重新啟動，拖長恢復時間；部署新版時，舊的 Pod 收到終止訊號後，還要約 90 秒才能處理完匯出請求，卻總是在第 30 秒被強制結束。哪兩個調整能解決這些問題？（選兩項）"
  options={[
    '設定 PodDisruptionBudget，至少保留一半的 Pod',
    '加入 startup probe，容許最長 3 分鐘的啟動時間',
    '將資料庫連線的檢查移到 readiness probe',
    '將 liveness probe 的檢查間隔縮短為 5 秒',
    '將 terminationGracePeriodSeconds 延長為 120 秒',
  ]}
  answer={[2, 4]}>

**正解：C、E**

**readiness probe** 失敗時，Kubernetes 只會停止把流量送到這個 Pod，不會重新啟動容器，所以資料庫連線的檢查應該放在這裡。Pod 收到終止訊號後，預設只有 30 秒可以收尾；把 **terminationGracePeriodSeconds** 延長為 120 秒，約 90 秒的匯出請求就有時間完成。

- **PodDisruptionBudget**：它只限制節點維護等自願性的驅逐；檢查失敗後的重新啟動，以及部署新版時的替換，都不受它限制。
- **startup probe**：它適合啟動很慢的容器；這裡的容器約 8 秒就能完成啟動，兩個問題都發生在啟動之後。
- **縮短檢查間隔**：連續 3 次失敗只需要 15 秒，資料庫中斷時容器會更早被重新啟動，強制結束前的時間也不會變長。

官方文件：[Amazon EKS 最佳實務指南](https://docs.aws.amazon.com/eks/latest/best-practices/introduction.html)

</Quiz>

</ExamMode>

---

👉 回去複習：[考前速查與選型決策](./cheatsheet.md)
