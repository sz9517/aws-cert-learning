---
sidebar_position: 0.6
title: 其他常考服務練習題
---

# 其他常考服務練習題（仿官方考題風格）

這 23 題專門練[上一頁](/saa/exam-prep/other-services)和四個領域裡，其他練習題還沒考到的服務。先自己點選答案，再按「**顯示答案與解析**」。重點是**分得出相似服務的差別**，題目裡的條件會決定該選哪一個。包含**單選**與**複選**（Choose TWO）兩種題型。題目為**原創**內容（非真實考題）。

<QuizProgress />

<Quiz
  qnum={1}
  total={23}
  question="連鎖飲料品牌的美國門市每天會收到約 3,000 張英文送貨單。店員用手機拍照後上傳到 S3，系統要取出供應商名稱、日期，以及表格裡每一項商品的品名和數量，再寫進資料庫。團隊沒有機器學習經驗，希望開發工作越少越好。哪個做法最合適？"
  options={[
    '以 Amazon Textract 的表單與表格分析處理照片',
    '以 Amazon SageMaker AI 訓練的文字辨識模型處理照片',
    '以 Amazon Comprehend 的內建實體偵測處理照片',
    '以 Amazon Rekognition 的文字偵測處理照片',
  ]}
  answer={0}>

**正解：A**

**Textract** 專門讀取文件。除了文字，它還會保留**表單欄位**和**表格**的對應關係，所以拿得到每一項的品名和數量。照片是不是手機拍的並不重要，重點是照片的內容是一份文件。

- **在 SageMaker AI 訓練模型**：做得到，但要準備標註資料，還要訓練和維護模型。這個團隊沒有機器學習經驗，也希望減少開發工作。
- **Comprehend 的實體偵測**：內建的實體偵測只接受文字，要先有其他服務把照片轉成文字，它也不認得表格的列與欄。
- **Rekognition 的文字偵測**：它適合照片裡的少量文字，例如路牌或車牌。一張圖最多偵測 100 個單字，也不會標示品名和數量屬於表格的同一列。

官方文件：[Amazon Textract 是什麼](https://docs.aws.amazon.com/textract/latest/dg/what-is.html)、[Rekognition 的文字偵測](https://docs.aws.amazon.com/rekognition/latest/dg/text-detection.html)

</Quiz>

<Quiz
  qnum={2}
  total={23}
  question="電信商每週有約 12,000 通客服電話的錄音，全部存放在 S3。客服主管想從中找出顧客情緒負面的通話，再請專人回電。團隊不打算自己訓練模型。應使用哪兩項服務處理這些錄音？（選兩項）"
  options={[
    'Amazon Comprehend',
    'Amazon Transcribe',
    'Amazon Lex',
    'Amazon Polly',
    'Amazon Translate',
  ]}
  answer={[0, 1]}>

**正解：A、B**

先用 **Transcribe** 把語音轉成文字，再用 **Comprehend** 判斷文字的情緒是正面、負面、中立還是混合。兩個服務都使用現成的模型，呼叫 API 就能得到結果。

- **Amazon Lex**：它用來建立能和人對話的機器人，處理的是進行中的對話，不會分析已經錄好的通話。
- **Amazon Polly**：它把文字變成語音，這裡需要的是把語音變成文字。
- **Amazon Translate**：它把文字翻譯成另一種語言，不會判斷情緒，題目也沒有要求翻譯。

官方文件：[Amazon Transcribe 是什麼](https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html)、[Comprehend 的情緒分析](https://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html)

</Quiz>

<Quiz
  qnum={3}
  total={23}
  question="牙科診所每天有上百通預約電話，想改由系統接聽。病患可能會說「我要約下週三洗牙」，也可能只說「我要改時間」；系統要問清楚還缺少的資訊，再更新預約系統。開發團隊只有兩個人，希望使用現成的服務。負責和病患對話的部分，最適合用哪一項服務？"
  options={[
    'Amazon Transcribe',
    'Amazon Lex',
    'Amazon Polly',
    'Amazon Comprehend',
  ]}
  answer={1}>

**正解：B**

**Lex** 同時具備語音辨識和語意理解。它會判斷病患的**意圖**，發現少了日期或時段就主動追問，資料齊全後再交給後端更新預約。

- **Amazon Transcribe**：它只把病患說的話轉成文字，不會判斷病患想做什麼，也不會追問。
- **Amazon Polly**：它只負責把文字唸出來，聽不懂病患說的話。
- **Amazon Comprehend**：它分析一段文字的情緒、關鍵詞句等資訊，不會進行一來一往的對話。

官方文件：[Amazon Lex 是什麼](https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html)

</Quiz>

<Quiz
  qnum={4}
  total={23}
  question="二手精品平台要加入兩項功能。第一項是從照片判斷皮包是不是仿冒品：公司的鑑定師已經標註了 20 萬張照片，資料科學家也選好了演算法，要自行調整參數。第二項是判斷買家的文字評論是滿意還是不滿意，沒有其他特別要求。每項功能都希望選用開發和維運工作最少的服務。應如何選擇？"
  options={[
    '照片功能用 Amazon Rekognition，評論功能用 Amazon SageMaker AI',
    '照片功能用 Amazon Rekognition，評論功能用 Amazon Comprehend',
    '照片功能用 Amazon SageMaker AI，評論功能也用 SageMaker AI',
    '照片功能用 Amazon SageMaker AI，評論功能用 Amazon Comprehend',
  ]}
  answer={3}>

**正解：D**

關鍵在於**需求是否常見**。很多公司都要判斷評論的情緒，**Comprehend** 呼叫就能用。分辨仿冒品要靠公司自己標註的照片，資料科學家又要控制演算法和參數，所以用 **SageMaker AI** 訓練自己的模型。

- **Rekognition 加 SageMaker AI**：Rekognition 能以標註好的照片訓練模型（Custom Labels），但不能自選演算法或調整參數。評論的情緒分析則不需要自己訓練模型。
- **Rekognition 加 Comprehend**：評論沒問題，但 Rekognition 現成的功能分不出皮包的真假。它的 Custom Labels 能用公司標註的照片訓練，資料科學家卻不能選擇演算法或調整參數。
- **兩項都用 SageMaker AI**：照片沒問題，但判斷情緒已經有現成的服務，自己準備資料、訓練和維護模型的工作量比較大。

官方文件：[Amazon SageMaker AI 是什麼](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html)、[Comprehend 的情緒分析](https://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html)

</Quiz>

<Quiz
  qnum={5}
  total={23}
  question="機場的地勤人員常要臨時公告登機門變更。他們希望只輸入一段中文，系統就在幾秒內以英語和日語從喇叭播出，不必請人錄音。應使用哪兩項服務？（選兩項）"
  options={[
    'Amazon Comprehend',
    'Amazon Lex',
    'Amazon Transcribe',
    'Amazon Translate',
    'Amazon Polly',
  ]}
  answer={[3, 4]}>

**正解：D、E**

**Translate** 把中文公告翻譯成英文和日文，**Polly** 再把翻譯好的文字變成語音。整個流程從文字開始，所以不需要語音辨識。

- **Amazon Comprehend**：它分析文字的情緒或關鍵詞句，不會翻譯，也不會產生語音。
- **Amazon Lex**：它用來和使用者對話，旅客在這裡只是收聽公告，不會和系統交談。
- **Amazon Transcribe**：它把語音轉成文字，但公告一開始就是文字。它適合用來替現場廣播加上字幕。

官方文件：[Amazon Translate 是什麼](https://docs.aws.amazon.com/translate/latest/dg/what-is.html)、[Amazon Polly 是什麼](https://docs.aws.amazon.com/polly/latest/dg/what-is.html)

</Quiz>

<Quiz
  qnum={6}
  total={23}
  question="訂房網站由 9 個以 Lambda 執行的微服務組成，彼此透過 API Gateway 呼叫。約有 2% 的結帳請求要等 8 秒以上，但每個服務在 CloudWatch 上的平均延遲和錯誤率都正常。團隊要找出這些緩慢的請求把時間花在哪一次呼叫。哪個做法最合適？"
  options={[
    '在 CloudWatch 為各個服務的平均延遲建立警報',
    '在 AWS CloudTrail 查詢結帳期間的 API 呼叫紀錄',
    '在各個服務啟用 AWS X-Ray，檢視緩慢請求的追蹤',
    '啟用 VPC Flow Logs，分析服務之間的網路流量',
  ]}
  answer={2}>

**正解：C**

**X-Ray** 會把同一筆請求經過的每個服務串成一條**追蹤**，並列出每一段花了多少時間，所以看得出慢在哪一次呼叫。只看平均值時，少數緩慢的請求會被大量正常的請求蓋過。

- **CloudWatch 平均延遲警報**：平均延遲目前就是正常的，警報不會響；它也只看得到單一服務的整體狀況。
- **CloudTrail**：它記錄誰對 AWS 資源做了什麼操作，用於稽核，不會列出一筆結帳請求在各服務花費的時間。
- **VPC Flow Logs**：它記錄 IP、連接埠和流量大小，無法對應到某一筆結帳請求。

官方文件：[AWS X-Ray 是什麼](https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html)

</Quiz>

<Quiz
  qnum={7}
  total={23}
  question="一家遊戲公司在 EC2 上自架 Prometheus，收集 Amazon EKS 裡數百個容器的指標。指標越存越多，磁碟上個月滿了兩次，查詢也越來越慢。儀表板由維運團隊以另一套 Grafana 提供，運作正常，會繼續使用。公司不想再自行維護存放指標的伺服器。哪個做法最合適？"
  options={[
    '在 Amazon CloudWatch 重新建立所有的儀表板',
    '建立 Amazon Managed Grafana 工作區，並匯入儀表板',
    '建立 Amazon Managed Service for Prometheus 工作區，並匯入指標',
    '將 Grafana 改為部署在橫跨兩個 AZ 的 Auto Scaling 群組',
  ]}
  answer={2}>

**正解：C**

出問題的是存放指標的 Prometheus。**Amazon Managed Service for Prometheus** 負責儲存、擴展和查詢指標，也能用託管的收集器從 EKS 取得指標。它相容 Prometheus 的查詢語言，現有的 Grafana 只要改連到新的工作區。

- **CloudWatch 儀表板**：儀表板沒有問題，不需要重做。指標仍然存放在原本的伺服器，磁碟還是會滿。
- **Managed Grafana**：它取代的是顯示儀表板的 Grafana，這部分運作正常。指標還是存放在公司自己維護的 Prometheus。
- **跨 AZ 的 Auto Scaling 群組**：它提高的是 Grafana 的可用性。存放指標的伺服器仍然要自己維護。

官方文件：[Amazon Managed Service for Prometheus 是什麼](https://docs.aws.amazon.com/prometheus/latest/userguide/what-is-Amazon-Managed-Service-Prometheus.html)、[Amazon Managed Grafana 是什麼](https://docs.aws.amazon.com/grafana/latest/userguide/what-is-Amazon-Managed-Service-Grafana.html)

</Quiz>

<Quiz
  qnum={8}
  total={23}
  question="上週有兩台 EC2 執行個體突然重新啟動。查證後才知道，這是 AWS 事先排定的硬體維護，通知信寄到了沒有人看的 root 信箱。公司希望之後只要有維護排程會影響自己的資源，值班人員就能事先自動收到簡訊。哪個做法最合適？"
  options={[
    '建立 CloudTrail 追蹤，記錄 API 呼叫並發布到 SNS',
    '建立 EventBridge 規則，比對 AWS Health 事件並發布到 SNS',
    '建立 AWS Config 規則，檢查執行個體並發布到 SNS',
    '建立 CloudWatch 警報，監控狀態檢查並發布到 SNS',
  ]}
  answer={1}>

**正解：B**

AWS 排定的維護會列在 **AWS Health Dashboard**，同時也會以事件送到 **EventBridge**。用規則比對這些事件，再由 SNS 發送簡訊，值班人員就能在維護之前收到通知。

- **CloudTrail 追蹤**：它記錄帳號裡的 API 呼叫，不包含 AWS 預先排定的硬體維護。
- **AWS Config 規則**：它檢查的是資源的設定是否符合規定，AWS 的維護排程不屬於資源設定。
- **狀態檢查的 CloudWatch 警報**：狀態檢查在執行個體已經出問題時才會失敗，無法事先知道維護的時間。

官方文件：[AWS Health 是什麼](https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html)、[以 EventBridge 監控 AWS Health 事件](https://docs.aws.amazon.com/health/latest/ug/cloudwatch-events-health.html)

</Quiz>

<Quiz
  qnum={9}
  total={23}
  question="一個集團剛開始使用 AWS，半年內要為各子公司開設 40 個帳號。每個新帳號都要有集中的日誌、單一登入和基本的安全限制，集團不想自己撰寫這些設定。子公司的工程師可以自行建立資料庫和網站環境，但只能使用總公司核准的範本，而且不能直接取得 EC2 或 RDS 的權限。哪兩項服務最適合？（選兩項）"
  options={[
    'AWS Serverless Application Repository',
    'AWS Resource Access Manager',
    'AWS Control Tower',
    'AWS CloudFormation',
    'AWS Service Catalog',
  ]}
  answer={[2, 4]}>

**正解：C、E**

**Control Tower** 會依 AWS 的建議建好多帳號環境，新帳號一開出來就有集中日誌、單一登入和控制項。**Service Catalog** 由總公司上架核准的產品，並以**啟動限制（launch constraint）** 指定用哪個角色建立資源，所以工程師自己不需要 EC2 或 RDS 的權限。

- **AWS Serverless Application Repository**：它用來分享和部署無伺服器應用，部署的人自己要有建立資源的權限。
- **AWS Resource Access Manager**：它把既有的資源分享給其他帳號使用，不會開設帳號，也不會限制工程師能用哪些範本。
- **AWS CloudFormation**：它能依範本建立資源，但預設會使用工程師自己的權限，工程師也可以換成自己寫的範本。

官方文件：[AWS Control Tower 是什麼](https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html)、[Service Catalog 的啟動限制](https://docs.aws.amazon.com/servicecatalog/latest/adminguide/constraints-launch.html)

</Quiz>

<Quiz
  qnum={10}
  total={23}
  question="新創團隊的三位前端工程師正在用 React 開發會員網站，程式碼放在 GitHub。他們希望每次推送後都自動建置，而且每個分支都有各自的 HTTPS 網址，可以給客戶試用。團隊沒有人熟悉 AWS，希望需要設定和維護的東西越少越好。哪個做法最合適？"
  options={[
    '將儲存庫連接到 AWS Amplify Hosting，並設定自動部署',
    '建立 AWS Elastic Beanstalk 環境，再上傳建置好的檔案',
    '建立 Amazon ECS 服務，以 Fargate 執行網頁伺服器容器',
    '建立 S3 貯體與 CloudFront 散佈，再以 CodePipeline 部署',
  ]}
  answer={0}>

**正解：A**

**Amplify Hosting** 連接 Git 儲存庫之後，每次推送都會自動建置和部署，每個連接的分支也會有自己的 HTTPS 網址。憑證和內容傳遞由 AWS 處理，團隊不必另外設定。

- **Elastic Beanstalk**：每個分支都要有一個環境，背後還有執行中的 EC2，對靜態的前端網站來說要維護的東西太多。
- **ECS 與 Fargate**：團隊要自己製作容器映像檔，並設定負載平衡和每個分支的服務，不符合少設定的要求。
- **S3、CloudFront 與 CodePipeline**：適合正式網站，但每個分支都要另外準備存放位置、網址和管線，設定的工作多出許多。

官方文件：[AWS Amplify Hosting 使用者指南](https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html)

</Quiz>

<Quiz
  qnum={11}
  total={23}
  question="一套 Java 網站要在兩週內搬上 AWS。開發人員希望只要上傳 WAR 檔，就由 AWS 準備好執行環境、負載平衡和自動擴展。主機上必須安裝一個廠商提供的作業系統驅動程式，出問題時維運人員也要能登入主機查看。哪個做法最合適？"
  options={[
    '建立 Amazon ECS 服務，以 Fargate 執行程式的容器',
    '撰寫 CloudFormation 範本，建立 EC2、ALB 與 Auto Scaling',
    '將程式改寫成 AWS Lambda 函式，並建立 API Gateway',
    '建立 AWS Elastic Beanstalk 的 Tomcat 環境，並上傳程式',
  ]}
  answer={3}>

**正解：D**

**Elastic Beanstalk** 收到程式後，會建好 EC2、負載平衡器和 Auto Scaling 群組。這些資源仍然在自己的帳號裡，可以用**設定檔**（`.ebextensions`）在主機啟動時安裝驅動程式，也可以登入查看。

- **ECS 與 Fargate**：要先把程式做成容器映像檔，而且 Fargate 的主機由 AWS 管理，無法登入，也不能安裝驅動程式。
- **CloudFormation 範本**：做得到，但範本和程式的部署流程都要自己撰寫，不是上傳 WAR 檔就好。
- **Lambda 與 API Gateway**：兩週內要改寫整套網站，風險很高，而且沒有主機可以登入或安裝驅動程式。

官方文件：[AWS Elastic Beanstalk 是什麼](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html)、[以設定檔自訂環境](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/ebextensions.html)

</Quiz>

<Quiz
  qnum={12}
  total={23}
  question="網路銀行的登入頁面上週末凌晨壞了三個小時，接到顧客來電才發現。測試人員已經有一份以 Playwright 寫成的登入測試，目前只在改版前執行。銀行希望平時每五分鐘自動跑一次，連續失敗就通知值班人員，而且不想自行維護執行測試的主機，需要設定的東西也越少越好。這份測試應該改在哪裡執行？"
  options={[
    'AWS CodeBuild 的建置環境',
    'AWS Device Farm 的實體裝置',
    'Amazon CloudWatch Synthetics 的 canary',
    'Amazon EC2 執行個體的排程工作',
  ]}
  answer={2}>

**正解：C**

**CloudWatch Synthetics** 的 **canary** 會依排程執行瀏覽器腳本，支援 Playwright，執行環境由 AWS 管理。每次的結果都會成為 CloudWatch 指標，設定警報就能通知值班人員。

- **CodeBuild**：它可以執行測試腳本，但要自己撰寫建置規格（buildspec）、準備瀏覽器環境，再另外設定排程，需要設定的東西比較多。它比較適合放在部署流程裡。
- **Device Farm**：它適合改版前在大量實體手機上測試 App 或網頁，沒有定時執行和連續失敗時通知的功能。
- **EC2 排程工作**：銀行要自行更新和維護這台主機，主機故障時測試也會跟著停止。

官方文件：[以 canary 進行綜合監控](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html)、[AWS Device Farm 是什麼](https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html)

</Quiz>

<Quiz
  qnum={13}
  total={23}
  question="某公司買了 64 個 vCPU 的資料庫軟體授權，並用裝好這套軟體的 AMI 在 EC2 上啟動執行個體。同一個帳號裡，還有很多執行個體沒有使用這套軟體。上一季的稽核發現，工程師啟動的執行個體讓用量超過了授權。公司希望用量達到 64 個 vCPU 後，就無法再從這個 AMI 啟動新的執行個體。哪個做法最合適？"
  options={[
    '在 Service Quotas 將 EC2 的 vCPU 配額調整為 64',
    '在 AWS License Manager 建立授權設定，並設為強制上限',
    '在 AWS Budgets 建立用量預算，並設定停止執行個體的動作',
    '在 AWS Config 建立自訂規則，檢查執行個體的 vCPU 總數',
  ]}
  answer={1}>

**正解：B**

**License Manager** 依授權條款記錄用量，並把授權設定綁定到安裝了這套軟體的 AMI。設為**強制上限（hard limit）** 之後，超過授權的執行個體會無法啟動，其他執行個體不受影響。

- **EC2 的 vCPU 配額**：配額計算的是帳號在一個 Region 裡同一類（例如標準系列）的所有隨需執行個體，沒有使用這套軟體的也會被擋下。
- **AWS Budgets 的動作**：這個動作只會停止執行中的執行個體，無法阻止從這個 AMI 啟動新的執行個體。它依據的用量資料也會延遲數小時。
- **AWS Config 自訂規則**：它在執行個體建立之後才評估，只能標示不合規，無法事先擋下。

官方文件：[AWS License Manager 是什麼](https://docs.aws.amazon.com/license-manager/latest/userguide/license-manager.html)

</Quiz>

<Quiz
  qnum={14}
  total={23}
  question="支付公司準備接受 PCI DSS 稽核。稽核人員要求兩份資料：第一份列出這家公司自己的 AWS 資源，有哪些設定符合或不符合 PCI DSS；第二份證明 AWS 資料中心的實體安全措施通過驗證。這兩份資料應分別用哪項服務取得？"
  options={[
    '第一份用 AWS Artifact，第二份用 AWS Security Hub CSPM',
    '第一份用 AWS Artifact，第二份也用 AWS Artifact',
    '第一份用 AWS Security Hub CSPM，第二份用 AWS Artifact',
    '第一份用 AWS Security Hub CSPM，第二份也用 AWS Security Hub CSPM',
  ]}
  answer={2}>

**正解：C**

客戶要對自己資源的設定負責，**Security Hub CSPM** 可以依 PCI DSS 標準持續檢查，並列出每一項的結果。**Artifact** 提供的是 **AWS 自己**的合規文件，例如第三方稽核後出具的 PCI 和 SOC 報告。

- **兩項對調**：Artifact 不會檢查客戶的設定；Security Hub CSPM 只檢查客戶帳號裡的資源，看不到 AWS 的資料中心。
- **兩份都用 Artifact**：第二份沒問題，但 Artifact 提供的是 AWS 的報告，不會列出這家公司的資源是否合規。
- **兩份都用 Security Hub CSPM**：第一份沒問題，但它只檢查客戶帳號裡的資源，無法證明 AWS 資料中心的實體安全。

官方文件：[Security Hub CSPM 的標準](https://docs.aws.amazon.com/securityhub/latest/userguide/standards-reference.html)、[AWS Artifact 是什麼](https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html)

</Quiz>

<Quiz
  qnum={15}
  total={23}
  question="架構團隊負責 20 個在 AWS 上運作的系統。公司自己訂了 35 條規定，例如 EBS 磁碟區要加密、資料庫要跨可用區部署。團隊每週都要知道資源設定符合到什麼程度，並和前一週比較，也不想逐一詢問各系統的負責人。哪個做法最合適？"
  options={[
    '在 AWS Well-Architected Tool 檢視每個系統，並儲存里程碑',
    '匯出 AWS Compute Optimizer 的建議，並逐次比較節省金額',
    '匯出 AWS Trusted Advisor 的檢查結果，並逐次比較',
    '部署 AWS Config 一致性套件，並逐次比較合規分數',
  ]}
  answer={3}>

**正解：D**

**AWS Config 一致性套件（conformance pack）** 可以把多條規則打包在一起，AWS 提供的規則和公司自訂的規則都能放進去，再持續檢查資源設定。它會算出**合規分數**，方便逐週比較。

- **Well-Architected Tool**：它以問答檢視設計和流程，要由熟悉系統的人回答，適合每半年一次的架構檢視，不會自動檢查每項資源是否符合公司的規定。
- **Compute Optimizer**：它依用量建議合適的運算規格，不檢查加密或跨可用區部署這類設定。
- **Trusted Advisor**：檢查項目由 AWS 決定，無法加入公司自己的 35 條規定。

官方文件：[AWS Config 的一致性套件](https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html)、[AWS Well-Architected Tool 是什麼](https://docs.aws.amazon.com/wellarchitected/latest/userguide/intro.html)

</Quiz>

<Quiz
  qnum={16}
  total={23}
  question="製造商的機房有兩組伺服器。第一組 10 台執行產線系統，要繼續在廠內運作；廠區停電時，必須在一小時內改由 AWS 接手，電力恢復後再切回廠內。第二組 25 台執行 ERP，要在三個月內原樣搬到 EC2，搬完後舊主機就報廢，每台切換時最多只能停機一小時。兩組伺服器應各自使用哪項服務？"
  options={[
    '第一組用 Elastic Disaster Recovery，第二組用 Application Migration Service',
    '第一組用 Application Migration Service，第二組用 AWS DataSync',
    '第一組用 Application Migration Service，第二組用 Elastic Disaster Recovery',
    '第一組用 AWS Backup，第二組用 Application Migration Service',
  ]}
  answer={0}>

**正解：A**

兩項服務都會持續複寫整台伺服器，差別在目的。**Elastic Disaster Recovery** 用於**長期備援**，平時以低成本維持複寫，出事時在幾分鐘內啟動，之後還能切回原處。**Application Migration Service**（現名 AWS Transform MGN）用於**搬遷**，切換完成後就停止複寫。

- **Application Migration Service 加 DataSync**：Application Migration Service 用於一次性搬遷，沒有切回廠內的流程。DataSync 搬的是檔案，無法把整台伺服器連同作業系統搬成 EC2 執行個體。
- **兩項對調**：Application Migration Service 在切換完成後就結束，沒有切回廠內的流程，不適合當作產線的長期備援。
- **AWS Backup 加 Application Migration Service**：第二組沒問題，但 AWS Backup 依排程備份，出事後才開始還原，很難在一小時內讓 AWS 接手 10 台伺服器，也沒有切回廠內的流程。

官方文件：[AWS Elastic Disaster Recovery 是什麼](https://docs.aws.amazon.com/drs/latest/userguide/what-is-drs.html)、[AWS Transform MGN（Application Migration Service）是什麼](https://docs.aws.amazon.com/mgn/latest/ug/what-is-mgn.html)

</Quiz>

<Quiz
  qnum={17}
  total={23}
  question="保險公司要把兩種資料存進 S3 供分析。客戶資料存放在機房的 Oracle 資料庫，新增和修改的紀錄要在幾分鐘內寫到 S3，資料庫不能停機。合作銀行每晚會主動上傳對帳檔，但銀行的系統只能用 SFTP，也不會安裝其他軟體。公司不想自己維護伺服器。應如何選擇？"
  options={[
    '客戶資料用 AWS DMS，對帳檔用 AWS Transfer Family',
    '客戶資料用 Amazon AppFlow，對帳檔用 AWS DataSync',
    '客戶資料用 AWS DMS，對帳檔用 AWS DataSync',
    '客戶資料用 Amazon AppFlow，對帳檔用 AWS Transfer Family',
  ]}
  answer={0}>

**正解：A**

**DMS** 除了搬遷資料庫，也能持續擷取 Oracle 的異動並寫入 S3，資料庫可以照常使用。**Transfer Family** 提供託管的 SFTP 端點，銀行照原本的方式上傳，檔案就直接存進 S3。

- **AppFlow 加 DataSync**：AppFlow 連接的是 SaaS 應用程式，不是機房的資料庫。DataSync 沒有 SFTP 端點，銀行原本的上傳方式用不了。
- **DMS 加 DataSync**：客戶資料沒問題，但 DataSync 沒有 SFTP 端點可以讓銀行上傳，通常還要在對方的環境安裝代理程式。
- **AppFlow 加 Transfer Family**：對帳檔沒問題，但 AppFlow 用來在 Salesforce 這類 SaaS 應用程式和 AWS 之間搬資料，不會擷取機房裡 Oracle 資料庫的異動。

官方文件：[以 Amazon S3 作為 DMS 的目標](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html)、[AWS Transfer Family 是什麼](https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html)

</Quiz>

<Quiz
  qnum={18}
  total={23}
  question="某設計公司有 60 位員工在家工作，要用筆電連到 VPC 裡的內部網站和檔案伺服器，也要連到機房的授權伺服器。機房已經以 Direct Connect 連到這個 VPC。員工要用公司 Active Directory 的帳號登入，IT 團隊不想自己維護 VPN 主機。哪個做法最合適？"
  options={[
    '建立 AWS PrivateLink 端點，並啟用私有 DNS',
    '建立 AWS Client VPN 端點，以 Active Directory 驗證',
    '建立 AWS Site-to-Site VPN，連接到虛擬私有閘道',
    '啟用 Systems Manager Session Manager，並轉送連接埠',
  ]}
  answer={1}>

**正解：B**

**Client VPN** 讓個別電腦用相容 OpenVPN 的軟體連進 VPC，端點由 AWS 管理，也會隨連線人數自動擴展。它支援 **Active Directory** 驗證，加上路由和授權規則之後，員工也能經由這個 VPC 連到機房。

- **PrivateLink 端點**：端點只能從 VPC 或已經連到 VPC 的網路存取，家裡的筆電還是連不進來。
- **Site-to-Site VPN**：它連接的是兩邊的網路，60 個家庭都要準備並設定 VPN 設備，也無法以員工的帳號登入。
- **Session Manager**：它以 IAM 身分登入，每次只為一個連接埠建立工作階段，不適合一般員工每天使用檔案伺服器。

官方文件：[AWS Client VPN 是什麼](https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/what-is.html)

</Quiz>

<Quiz
  qnum={19}
  total={23}
  question="某電商要把兩個自行維護的資料庫改成 AWS 的託管服務。商品目錄以 MongoDB 的驅動程式讀寫 JSON 文件。瀏覽紀錄使用 Apache Cassandra，程式以 CQL 查詢，每秒寫入數萬筆。兩個系統存取資料的程式都不能改寫。應如何選擇？"
  options={[
    '商品目錄用 Amazon DynamoDB，瀏覽紀錄也用 Amazon DynamoDB',
    '商品目錄用 Amazon DynamoDB，瀏覽紀錄用 Amazon Keyspaces',
    '商品目錄用 Amazon DocumentDB，瀏覽紀錄用 Amazon DynamoDB',
    '商品目錄用 Amazon DocumentDB，瀏覽紀錄用 Amazon Keyspaces',
  ]}
  answer={3}>

**正解：D**

既有的程式不能改寫時，要選相容的資料庫。**DocumentDB** 相容 MongoDB 的驅動程式，**Keyspaces** 相容 Cassandra 的 CQL，兩者都不必自己維護伺服器。

- **兩項都用 DynamoDB**：它的效能足夠，但有自己的 API，不相容 MongoDB 的驅動程式和 CQL，兩個系統的程式都要改寫。
- **DynamoDB 加 Keyspaces**：瀏覽紀錄沒問題，但 DynamoDB 有自己的 API，MongoDB 的驅動程式連不上，商品目錄的程式要改寫。
- **DocumentDB 加 DynamoDB**：DynamoDB 撐得住每秒數萬筆寫入，但不支援 CQL，瀏覽紀錄的程式要改寫。

官方文件：[Amazon DocumentDB 是什麼](https://docs.aws.amazon.com/documentdb/latest/devguide/what-is.html)、[Amazon Keyspaces 是什麼](https://docs.aws.amazon.com/keyspaces/latest/devguide/what-is-keyspaces.html)

</Quiz>

<Quiz
  qnum={20}
  total={23}
  question="醫材公司把訂單資料以 Parquet 格式存放在 S3，並登記在 AWS Glue Data Catalog，各部門都用 Athena 查詢。客服人員可以查詢訂單，但不能看到同一張表裡的身分證字號和信用卡號；財務人員可以看到全部欄位。公司不想另外保存一份資料。哪個做法最合適？"
  options={[
    '以 AWS Glue 作業每天為客服產生部分欄位的資料表',
    '以 AWS Lake Formation 授予客服角色部分欄位的查詢權限',
    '以 Amazon Macie 標示敏感資料，再以貯體政策拒絕客服角色',
    '以 IAM 政策限制客服角色只能讀取部分的 S3 前綴',
  ]}
  answer={1}>

**正解：B**

**Lake Formation** 可以把權限設定到**欄和列**，Athena 查詢時會照著執行。同一張表就能讓客服和財務看到不同的欄位，不必複製資料。

- **每天執行的 Glue 作業**：客服看不到敏感欄位，但公司得多保存一份資料，內容最多會落後一天。
- **Macie 加貯體政策**：Macie 只會指出敏感資料在哪些物件裡。貯體政策拒絕之後，客服會連訂單都無法查詢。
- **依 S3 前綴授權的 IAM 政策**：這些欄位都在同一批檔案裡，S3 的權限只能決定能不能讀取整個檔案。

官方文件：[AWS Lake Formation 是什麼](https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html)

</Quiz>

<Quiz
  qnum={21}
  total={23}
  question="停車場業者在 200 個場站各裝了一台攝影機。影像要持續傳到雲端並保存 7 天，客服接到申訴時，要能在瀏覽器回放某個時段。每當有車離場，系統還會送出一筆 JSON 交給計費主機。每筆只要由其中一台主機處理，失敗五次的要移到別處等人工檢查，不能擋住後面的紀錄。公司希望使用託管服務。應如何選擇？"
  options={[
    '影像用 Kinesis Video Streams，離場紀錄用 Kinesis Data Streams',
    '影像用 Kinesis Data Streams，離場紀錄也用 Kinesis Data Streams',
    '影像用 Kinesis Data Streams，離場紀錄用 Amazon SQS',
    '影像用 Kinesis Video Streams，離場紀錄用 Amazon SQS',
  ]}
  answer={3}>

**正解：D**

**Kinesis Video Streams** 專門接收和保存影像，並依時間建立索引，可以在瀏覽器以 HLS 回放。離場紀錄是逐筆分配給主機的工作，**SQS** 正適合：處理失敗的次數超過設定，訊息就會移到**死信佇列（DLQ）**，其他訊息照常處理。

- **Video Streams 加 Data Streams**：影像沒問題，但資料串流適合多個程式各自讀取同一份資料。計費主機要自己分配分片、記錄讀取進度，再寫程式跳過並移出一直失敗的紀錄。
- **兩項都用 Data Streams**：影像要自己切成小筆紀錄再接回來，也沒有現成的回放功能。離場紀錄一直失敗時，還要自己寫程式跳過並移出。
- **Data Streams 加 SQS**：離場紀錄沒問題，但影像要自己切割、重組，回放功能也要自己開發。

官方文件：[Kinesis Video Streams 是什麼](https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/what-is-kinesis-video.html)、[SQS 的死信佇列](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)

</Quiz>

<Quiz
  qnum={22}
  total={23}
  question="某製藥公司要在兩個地點以現有的伺服器執行容器。研發中心基於保密規定，網路完全不對外連線；系統以 Kubernetes 執行，團隊希望由 AWS 提供安裝和升級叢集的工具。物流中心的網路穩定，團隊已經用 Amazon ECS 管理雲端的容器，希望現場的容器也用同一套主控台管理。應如何選擇？"
  options={[
    '研發中心用 Amazon EKS Anywhere，物流中心用 Amazon ECS Anywhere',
    '研發中心用 Amazon ECS Anywhere，物流中心用 Amazon EKS Anywhere',
    '研發中心用 Amazon EKS Distro，物流中心用 Amazon EKS Anywhere',
    '研發中心用 Amazon EKS Distro，物流中心用 Amazon ECS Anywhere',
  ]}
  answer={0}>

**正解：A**

**EKS Anywhere** 的控制平面也在自己的設備上，沒有對外網路時照樣能管理 Kubernetes 叢集，並附有安裝和升級叢集的工具。**ECS Anywhere** 把自己的伺服器註冊到 ECS，控制平面仍在 AWS，所以需要穩定的連線。

- **兩項對調**：ECS Anywhere 的控制平面在 AWS，研發中心沒有對外網路，無法部署容器。物流中心也要從 ECS 改成另一套管理方式。
- **EKS Distro 加 EKS Anywhere**：研發中心要自己準備安裝和升級叢集的工具。物流中心要從 ECS 改用 Kubernetes，無法沿用同一套主控台。
- **EKS Distro 加 ECS Anywhere**：物流中心沒問題，但 EKS Distro 只提供 Kubernetes 的元件，安裝和升級叢集的工具要自己準備。

官方文件：[在雲端與地端部署 EKS 的選項](https://docs.aws.amazon.com/eks/latest/userguide/eks-deployment-options.html)、[Amazon ECS Anywhere](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-anywhere.html)

</Quiz>

<Quiz
  qnum={23}
  total={23}
  question="某銀行要為兩個系統選擇金鑰服務。信用卡對帳檔存放在 S3，稽核人員要能查到每次解密由誰執行，對存放金鑰的設備沒有要求。電子合約系統在 EC2 上，透過 PKCS #11 介面簽章；主管機關規定，簽章金鑰必須放在這家銀行專用的 HSM，雲端業者也不能使用。銀行希望維運工作越少越好。應如何選擇？"
  options={[
    '對帳檔用 AWS KMS，電子合約也用 AWS KMS',
    '對帳檔用 AWS CloudHSM，電子合約也用 AWS CloudHSM',
    '對帳檔用 AWS KMS，電子合約用 AWS CloudHSM',
    '對帳檔用 AWS CloudHSM，電子合約用 AWS KMS',
  ]}
  answer={2}>

**正解：C**

**KMS** 和 S3 直接整合，每次呼叫 KMS 解密都會連同呼叫者記錄在 CloudTrail，足以滿足對帳檔的稽核要求。**CloudHSM** 提供**單一租戶**的 HSM，金鑰由客戶自己掌控，也支援 PKCS #11，符合簽章系統的規定。

- **兩項都用 KMS**：對帳檔沒問題，但主管機關要求專用的 HSM。KMS 的 HSM 由多個客戶共用，也沒有 PKCS #11 介面。
- **兩項都用 CloudHSM**：電子合約沒問題，但 S3 不能直接使用 CloudHSM，要另外設定自訂金鑰存放區或自行加解密，還要維護 HSM 叢集，維運工作比只用 KMS 多。
- **兩項對調**：KMS 的 HSM 由多個客戶共用，也沒有 PKCS #11 介面，不符合簽章系統的規定。

官方文件：[AWS CloudHSM 是什麼](https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html)、[KMS 的金鑰存放區](https://docs.aws.amazon.com/kms/latest/developerguide/key-store-overview.html)

</Quiz>

---

👉 還分不清楚的服務，回到[其他常考服務](/saa/exam-prep/other-services)再看一次表格。

⚡ 接著複習：[考前衝刺重點](/saa/exam-prep/cram)
