---
sidebar_position: 7.5
title: CLF 練習題（二）：其他常考服務
---

# CLF 練習題（二）：其他常考服務（仿官方考題風格）

這 16 題專門練上一份練習題還沒考到的服務，大多出自[雲端技術與服務（二）](./more-services.md)。先自己點選答案，再按「**顯示答案與解析**」。題目只要求你**認得服務、知道用在什麼情況**，不會考設定細節。包含**單選**與**複選**（Choose TWO）兩種題型。題目為**原創**內容（非真實考題）。

<QuizProgress />

<Quiz
  qnum={1}
  total={16}
  question="叫車 App 有上萬輛車，每輛車每秒回報一次位置。公司要在幾秒內算出哪一區缺車，並顯示在派車地圖上。應使用哪一項服務接收這些位置資料？"
  options={[
    'Amazon Kinesis',
    'Amazon Redshift',
    'Amazon Athena',
    'AWS Glue',
  ]}
  answer={0}>

**正解：A**

**Kinesis** 用來接收**即時、不間斷**的資料，資料一進來，程式就能讀取和計算。位置、點擊紀錄和感測器數值都是常見的例子。

- **Amazon Redshift**：它是資料倉儲，適合對累積多年的資料做大量統計，例如比較每年的載客量，不是用來接收每秒送進來的位置。
- **Amazon Athena**：它用 SQL 查詢已經存放在 S3 的檔案，不負責接收正在送進來的資料。
- **AWS Glue**：它把格式不一的資料整理好，再載入目的地。車輛的位置要先由其他服務接收。

官方文件：[什麼是 Amazon Kinesis Data Streams](https://docs.aws.amazon.com/streams/latest/dev/introduction.html)

</Quiz>

<Quiz
  qnum={2}
  total={16}
  question="網路書店有 200 萬本書。顧客在搜尋框輸入書名或內容簡介裡的幾個字，就算打錯一個字也要找得到，而且最相關的書要排在最前面。這個搜尋功能最適合用哪一項服務？"
  options={[
    'Amazon Athena',
    'Amazon OpenSearch Service',
    'Amazon DynamoDB',
    'Amazon Redshift',
  ]}
  answer={1}>

**正解：B**

**OpenSearch Service** 專門做**全文搜尋**，能容許些微的錯字，並依相關程度排序。它也常用來搜尋和分析大量的日誌。

- **Amazon Athena**：它用 SQL 查詢 S3 裡的檔案，適合偶爾分析資料，不是給顧客即時搜尋用的。
- **Amazon DynamoDB**：它能用書號很快讀出一本書的資料，但不擅長在大量文字裡找相關的內容。
- **Amazon Redshift**：它適合統計大量的歷史資料，例如各類書籍每年的銷售額，不是用來做容許錯字的文字搜尋。

官方文件：[什麼是 Amazon OpenSearch Service](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html)

</Quiz>

<Quiz
  qnum={3}
  total={16}
  question="旅行社要成立客服專線。顧客打進來後依語音選單按鍵，再排隊等候；客服人員在家用瀏覽器接聽。旅行社不想購買電話設備，應選擇哪一項服務？"
  options={[
    'Amazon Connect',
    'Amazon SES',
    'Amazon Lex',
    'Amazon SNS',
  ]}
  answer={0}>

**正解：A**

**Amazon Connect** 是雲端的**客服中心**，提供電話號碼、語音選單、排隊和轉接，客服人員有瀏覽器就能接聽。它現在的正式名稱是 Amazon Connect Customer。

- **Amazon SES**：它用來寄電子郵件，例如訂單確認信，和電話客服無關。
- **Amazon Lex**：它用來製作能和人對話的機器人，沒有排隊功能，也不會把電話轉給客服人員。
- **Amazon SNS**：它把通知發送給訂閱者，例如簡訊或電子郵件，不能接聽顧客打來的電話。

官方文件：[什麼是 Amazon Connect](https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html)

</Quiz>

<Quiz
  qnum={4}
  total={16}
  question="一個社群網站想改用 AWS 的託管資料庫。貼文目前存放在 MongoDB，程式不想改寫。好友關係則要能很快查出「朋友的朋友」有哪些人。哪兩項服務最適合？（選兩項）"
  options={[
    'Amazon RDS',
    'Amazon ElastiCache',
    'Amazon Redshift',
    'Amazon DocumentDB',
    'Amazon Neptune',
  ]}
  answer={[3, 4]}>

**正解：D、E**

**DocumentDB** 相容 MongoDB，貼文的程式可以沿用。**Neptune** 是**圖形資料庫**，專門記錄誰和誰有關係，查詢多層關係的速度很快。

- **Amazon RDS**：它提供 MySQL、PostgreSQL 等關聯式資料庫，不相容 MongoDB；用資料表查詢多層好友，層數越多越慢。
- **Amazon ElastiCache**：它把常用的資料放在記憶體裡加快讀取，不相容 MongoDB，也不是用來查詢多層關係的。
- **Amazon Redshift**：它是用來做大量統計的資料倉儲，不適合網站即時讀寫貼文或好友資料。

官方文件：[什麼是 Amazon DocumentDB](https://docs.aws.amazon.com/documentdb/latest/devguide/what-is.html)、[什麼是 Amazon Neptune](https://docs.aws.amazon.com/neptune/latest/userguide/intro.html)

</Quiz>

<Quiz
  qnum={5}
  total={16}
  question="開發團隊的建置、測試和部署都已經有各自的工具，但每一步做完，都要有人手動啟動下一步。他們希望程式碼一更新就依序往下走，任何一步失敗就停住。應使用哪一項服務？"
  options={[
    'AWS CodeBuild',
    'AWS CloudFormation',
    'AWS CodeDeploy',
    'AWS CodePipeline',
  ]}
  answer={3}>

**正解：D**

**CodePipeline** 負責把每一步**串接成自動流程**：程式碼更新後依序執行，其中一步失敗就不再往下走。每一步的工作仍由 CodeBuild 或 CodeDeploy 等工具完成。

- **AWS CodeBuild**：它負責編譯和測試程式碼，這是流程中的一步，不會接著啟動部署。
- **AWS CloudFormation**：它依照範本建立 AWS 資源，例如網路和資料庫，不是用來串接建置和測試的。
- **AWS CodeDeploy**：它負責把新版本部署到主機上，這是流程中的最後一步，不會安排前面的步驟。

官方文件：[什麼是 AWS CodePipeline](https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html)

</Quiz>

<Quiz
  qnum={6}
  total={16}
  question="建築公司請了 30 位外部繪圖師，他們都用自己的電腦。公司只想讓他們透過瀏覽器操作一套 Windows 繪圖軟體，不需要提供整套桌面，圖檔也不能存到他們的電腦。應選擇哪一項服務？"
  options={[
    'Amazon WorkSpaces Secure Browser',
    'Amazon WorkSpaces',
    'Amazon AppStream 2.0',
    'AWS Client VPN',
  ]}
  answer={2}>

**正解：C**

**AppStream 2.0** 在 AWS 上執行程式，只把**單一應用程式的畫面**傳到瀏覽器，並且可以關閉下載。它現在的名稱是 WorkSpaces Applications，考試範圍仍寫舊名。

- **WorkSpaces Secure Browser**：它只提供受管控的瀏覽器，用來開啟公司的內部網站，不能執行 Windows 繪圖軟體。
- **Amazon WorkSpaces**：它提供的是整套虛擬桌面，適合每天都要使用自己桌面的員工，超過了這裡的需求。
- **AWS Client VPN**：它讓個人電腦連進公司的網路，繪圖軟體還是要安裝在繪圖師的電腦上，圖檔也會存在那裡。

官方文件：[什麼是 WorkSpaces Applications（AppStream 2.0）](https://docs.aws.amazon.com/appstream2/latest/developerguide/what-is-appstream.html)

</Quiz>

<Quiz
  qnum={7}
  total={16}
  question="冷氣製造商要讓賣出的幾十萬台冷氣連上 AWS。冷氣會定時回報室溫，使用者也能從手機 App 開關自家的冷氣。冷氣和 AWS 之間的連線，最適合由哪一項服務負責？"
  options={[
    'AWS Amplify',
    'Amazon Kinesis',
    'Amazon SQS',
    'AWS IoT Core',
  ]}
  answer={3}>

**正解：D**

**IoT Core** 讓大量裝置安全連上 AWS，並且能**雙向**傳遞訊息：裝置可以回報資料，也可以接收指令。每台裝置都有自己的身分。

- **AWS Amplify**：它可以用來開發那個手機 App，但不負責連接冷氣。
- **Amazon Kinesis**：它能接收大量即時資料，讓程式讀取，但不能把開關的指令送到冷氣。
- **Amazon SQS**：它讓程式之間透過佇列傳遞訊息，不負責管理幾十萬台裝置的身分和連線。

官方文件：[什麼是 AWS IoT](https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html)

</Quiz>

<Quiz
  qnum={8}
  total={16}
  question="租屋公司有 5 萬份英文租約的掃描檔，想自動取出租金、到期日等欄位，再存進資料庫。團隊不懂機器學習，應使用哪一項服務？"
  options={[
    'Amazon Translate',
    'Amazon Textract',
    'Amazon Rekognition',
    'Amazon Comprehend',
  ]}
  answer={1}>

**正解：B**

**Textract** 專門讀取**掃描的文件**，除了文字，還能取出表單欄位和表格，呼叫就能用，不必訓練模型。

- **Amazon Translate**：它把文字翻譯成另一種語言，這裡需要的是取出欄位，不是翻譯。
- **Amazon Rekognition**：它辨識照片和影片裡的人、物品或場景，不會整理文件裡的欄位。
- **Amazon Comprehend**：它分析一段文字的情緒或關鍵詞句，不是用來讀取掃描檔的欄位。

官方文件：[什麼是 Amazon Textract](https://docs.aws.amazon.com/textract/latest/dg/what-is.html)

</Quiz>

<Quiz
  qnum={9}
  total={16}
  question="線上學校有 500 支英語授課的影片，要自動加上英文和日文兩種字幕。應使用哪兩項服務？（選兩項）"
  options={[
    'Amazon Lex',
    'Amazon Polly',
    'Amazon Transcribe',
    'Amazon Rekognition',
    'Amazon Translate',
  ]}
  answer={[2, 4]}>

**正解：C、E**

**Transcribe** 先把老師說的話變成英文文字，**Translate** 再把英文翻譯成日文。

- **Amazon Lex**：它用來製作能和人對話的機器人，不會產生字幕。
- **Amazon Polly**：它把文字變成語音，方向相反。要製作日語配音時才會用到。
- **Amazon Rekognition**：它分析影片的畫面，例如辨識出現的物品，不會處理說話的內容。

官方文件：[什麼是 Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html)、[什麼是 Amazon Translate](https://docs.aws.amazon.com/translate/latest/dg/what-is.html)

</Quiz>

<Quiz
  qnum={10}
  total={16}
  question="連鎖飯店每個月收到 2 萬則文字評論，想自動分出住客是滿意還是不滿意。團隊沒有資料科學家，也不打算訓練模型，應使用哪一項服務？"
  options={[
    'Amazon Comprehend',
    'Amazon Lex',
    'Amazon Textract',
    'Amazon SageMaker AI',
  ]}
  answer={0}>

**正解：A**

**Comprehend** 分析文字的意思，能直接判斷一段話的**情緒**是正面還是負面，也能找出關鍵詞句。

- **Amazon Lex**：它用來製作能和人對話的機器人，不會分析已經寫好的評論。
- **Amazon Textract**：它從掃描的文件取出文字，這些評論本來就是文字，它也不會判斷情緒。
- **Amazon SageMaker AI**：它提供資料科學家訓練模型的環境，做得到，但這個團隊沒有這樣的人力。

官方文件：[Comprehend 的情緒分析](https://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html)

</Quiz>

<Quiz
  qnum={11}
  total={16}
  question="電信公司想讓客人在網站上打字就能查帳單。客人沒說手機號碼時，系統要先追問，再回覆金額。團隊想用現成的 AI 服務處理這段對話，應選擇哪一項？"
  options={[
    'Amazon Polly',
    'Amazon Comprehend',
    'Amazon Lex',
    'Amazon Transcribe',
  ]}
  answer={2}>

**正解：C**

**Lex** 用來製作**能對話的機器人**。它會判斷客人想做什麼，缺少資訊時主動追問，文字和語音都可以。

- **Amazon Polly**：它把文字唸成語音，不會理解客人想做什麼。
- **Amazon Comprehend**：它分析一段文字的情緒或關鍵詞句，不會追問，也不會回覆。
- **Amazon Transcribe**：它把語音變成文字，但客人在這裡本來就是打字。

官方文件：[什麼是 Amazon Lex](https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html)

</Quiz>

<Quiz
  qnum={12}
  total={16}
  question="新聞網站想讓讀者在通勤時用聽的。每篇文章刊出後，系統要自動產生一個音檔，不必請人錄音。應使用哪一項服務？"
  options={[
    'Amazon Lex',
    'Amazon Translate',
    'Amazon Polly',
    'Amazon Transcribe',
  ]}
  answer={2}>

**正解：C**

**Polly** 把**文字變成語音**，放進一篇文章，就能得到自然的朗讀音檔。

- **Amazon Lex**：它用來製作能和人對話的機器人，讀者在這裡只是收聽文章。
- **Amazon Translate**：它把文章翻譯成另一種語言，結果仍然是文字。
- **Amazon Transcribe**：它把語音變成文字，方向相反，適合替錄音產生逐字稿。

官方文件：[什麼是 Amazon Polly](https://docs.aws.amazon.com/polly/latest/dg/what-is.html)

</Quiz>

<Quiz
  qnum={13}
  total={16}
  question="保險公司有一組資料科學家，想用公司過去十年的理賠資料，自己選擇演算法，訓練出能找出可疑理賠的模型。應選擇哪一項服務？"
  options={[
    'Amazon Athena',
    'Amazon SageMaker AI',
    'Amazon Comprehend',
    'Amazon Rekognition',
  ]}
  answer={1}>

**正解：B**

**SageMaker AI** 提供準備資料、**訓練和部署自己的模型**所需要的工具。需求特殊、又有資料科學家時，才需要用到它。

- **Amazon Athena**：它用 SQL 查詢 S3 裡的資料，可以幫忙查看理賠紀錄，但不會訓練模型。
- **Amazon Comprehend**：它用現成的模型分析文字，不能讓資料科學家自己選擇演算法。
- **Amazon Rekognition**：它分析照片和影片，不能依理賠紀錄找出可疑的案件。

官方文件：[什麼是 Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html)

</Quiz>

<Quiz
  qnum={14}
  total={16}
  question="一家公司的機房有 300 台伺服器。在決定要不要搬到 AWS 之前，財務長想看到一份報告，依照這些伺服器目前的實際用量，預估搬遷後的費用。最適合用哪一項服務？"
  options={[
    'AWS Application Migration Service',
    'AWS Cost Explorer',
    'AWS Pricing Calculator',
    'Migration Evaluator',
  ]}
  answer={3}>

**正解：D**

**Migration Evaluator** 會收集現有伺服器的**實際用量**，再產生搬到 AWS 的費用評估，讓公司在搬遷前判斷值不值得。

- **AWS Application Migration Service**：它負責把伺服器搬到 AWS，決定要搬之後才會用到，不會產生費用報告。這項服務現在的名稱是 AWS Transform MGN。
- **AWS Cost Explorer**：它分析已經在 AWS 上產生的費用，這些伺服器還沒有搬過去。
- **AWS Pricing Calculator**：它依照你自己輸入的規格估價，不會收集 300 台伺服器的實際用量。

官方文件：[Migration Evaluator](https://aws.amazon.com/migration-evaluator/)

</Quiz>

<Quiz
  qnum={15}
  total={16}
  question="一家公司要把機房裡的 Oracle 資料庫，換成 Amazon Aurora PostgreSQL。兩種資料庫的資料表定義，以及寫在資料庫裡的程式，語法都不同；搬移期間原本的資料庫也要能照常使用。哪兩項工具最適合？（選兩項）"
  options={[
    'AWS Application Migration Service（AWS MGN）',
    'AWS Schema Conversion Tool（AWS SCT）',
    'AWS Database Migration Service（AWS DMS）',
    'AWS DataSync',
    'AWS Storage Gateway',
  ]}
  answer={[1, 2]}>

**正解：B、C**

換成不同種類的資料庫要分兩件事處理。**SCT** 把資料表定義和寫在資料庫裡的程式（預存程序）轉換成新資料庫的語法，**DMS** 負責搬移資料，並持續同步新的異動，所以原本的資料庫可以照常使用。

- **AWS Application Migration Service**：它把整台伺服器原樣搬到 EC2，搬過去之後還是 Oracle。這項服務現在的名稱是 AWS Transform MGN。
- **AWS DataSync**：它在儲存系統之間搬移檔案，不處理資料庫的資料表。
- **AWS Storage Gateway**：它讓機房裡的系統使用 AWS 的儲存空間，不會搬移或轉換資料庫。

官方文件：[什麼是 AWS Schema Conversion Tool](https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Welcome.html)、[什麼是 AWS Database Migration Service](https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html)

</Quiz>

<Quiz
  qnum={16}
  total={16}
  question="銀行架設在 AWS 上的系統，要使用另一家公司同樣架設在 AWS 上的信用評分服務。連線不能經過網際網路，而且銀行只想用到這一項服務，不想和對方的網路互通。應使用哪一項服務？"
  options={[
    'AWS Site-to-Site VPN',
    'AWS Transit Gateway',
    'AWS PrivateLink',
    'VPC 對等互連（VPC Peering）',
  ]}
  answer={2}>

**正解：C**

**PrivateLink** 讓自己的 VPC 用私有連線使用**某一項服務**，流量不經過網際網路，雙方的網路也不會互通。

- **AWS Site-to-Site VPN**：它把機房或辦公室的網路接到 AWS，加密後的流量仍然經過網際網路。
- **AWS Transit Gateway**：它是把很多個 VPC 和機房接在一起的轉運站，目的正是讓網路互通。
- **VPC 對等互連**：它不經過網際網路，但會把兩個 VPC 的網路接在一起，開放的範圍比一項服務大。

官方文件：[什麼是 AWS PrivateLink](https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html)

</Quiz>

---

👉 接著挑戰整份模擬考：[CLF 綜合模擬考（65 題）](./clf-mock-exam.md)
