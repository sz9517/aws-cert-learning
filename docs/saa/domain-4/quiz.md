---
sidebar_position: 9
title: 原創練習題
---

# Domain 4 原創練習題（仿官方考題風格）

先自己點選答案，再按「**顯示答案與解析**」。本頁對齊 SAA-C03 官方題型：**情境式題幹**、選項皆為合理的 AWS 服務（誘答選項不會明顯錯誤），並刻意用「**最具成本效益（MOST cost-effective）／最少營運負擔（LEAST operational overhead）／最低成本**」這類**限定詞**逼你比較取捨。包含**單選**與**複選（Choose TWO）**兩種題型。題目為**原創**內容（非真實考題）。

<QuizProgress />

<Quiz
  qnum={1}
  total={18}
  question="某 SaaS 公司的 API 伺服器都使用同一種 EC2 機型，每天的台數很固定：凌晨 2 點到 6 點是 4 台，中午 12 點到晚上 8 點是 30 台，其餘時間是 14 台。公司要購買一年期的 Compute Savings Plans，假設方案費率是隨需費率的 70%，超出承諾額度的用量以隨需計費。承諾額度應該相當於全天運行幾台，總成本才會最低？"
  options={[
    '4 台',
    '14 台',
    '18 台',
    '30 台',
  ]}
  answer={1}>

**正解：B**

承諾額度**每小時都要付**，沒用完也不退。涵蓋一台一整天的費用，等於 24 × 70% = 16.8 小時的隨需費用，所以每天運行**超過 16.8 小時**的執行個體才值得涵蓋。前 4 台全天運行，第 5 到第 14 台每天運行 20 小時，都值得；第 15 到第 30 台每天只運行 8 小時，用隨需比較便宜。以一台隨需運行一小時為 1 單位，每天的總成本是 14 × 16.8 + 16 × 8 = 363.2，低於另外三種承諾額度。

- **4 台**：這只涵蓋全天都在運行的部分。第 5 到第 14 台每天運行 20 小時，以隨需計費比承諾貴，每天的總成本是 395.2 單位。
- **18 台**：這接近全天的平均台數 17.7，但第 15 到第 18 台每天有 16 小時用不到承諾，每天的總成本是 398.4 單位。
- **30 台**：這涵蓋了尖峰，所有用量都有折扣，但第 15 到第 30 台每天有 16 小時用不到承諾，每天的總成本是 504 單位。

官方文件：[什麼是 Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html)、[Savings Plans 的購買建議](https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-recommendations.html)

</Quiz>

<Quiz
  qnum={2}
  total={18}
  question="水利顧問公司每季要跑一次洪水模擬，在一台大型 EC2 執行個體上連續運算 4 天。模擬程式無法保存進度，中斷就得從頭開始，而客戶要求在開始後 6 天內交出結果。其餘時間不需要這台執行個體。哪種計費方式最合適？"
  options={[
    'Spot 執行個體',
    '一年期標準預留執行個體',
    '隨需執行個體',
    '一年期 Compute Savings Plans',
  ]}
  answer={2}>

**正解：C**

先看**能不能中斷**，再看**一年用多久**。模擬一中斷就要重跑 4 天，期限卻只多留 2 天，承擔不起執行個體被收回的風險。一年只運行 4 次 × 4 天 = 16 天，約占 4%，也不值得做整年的承諾。AWS 不會為了收回容量而中斷**隨需執行個體**，而且只在運行期間收取運算費用。

- **Spot 執行個體**：單價通常最低，但 AWS 隨時可能收回，只提前 2 分鐘通知。若在第 2 天之後中斷，重跑 4 天就會超過 6 天的期限。
- **標準預留執行個體**：不論有沒有運行，整年的費用都要付。它適合全年大部分時間都在運行的主機，不適合一年只用約 4% 時間的工作。
- **Compute Savings Plans**：承諾的金額全年每小時都要付，但這台執行個體一年只用 16 天，折扣抵不過其餘時間閒置的承諾。

官方文件：[EC2 隨需執行個體](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-on-demand-instances.html)、[Spot 執行個體的中斷](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-interruptions.html)

</Quiz>

<Quiz
  qnum={3}
  total={18}
  question="製造商要把 ERP 資料庫搬到 EC2，並沿用已經買斷的軟體授權。授權依實體主機的插槽與核心數計算，稽核時要提供這些數字，而且授權必須一直綁定同一台實體主機。系統未來三年都會全天運行，公司希望在符合授權條件的前提下成本最低。哪兩項做法合起來最合適？（選兩項）"
  options={[
    '以 Dedicated Instance 的形式啟動執行個體',
    '為執行個體建立隨需容量預留，租用屬性為專用',
    '購買三年期的標準預留執行個體，租用屬性為專用',
    '在 Dedicated Host 上啟動，並設定主機親和性',
    '購買三年期的 Dedicated Host Reservation',
  ]}
  answer={[3, 4]}>

**正解：D、E**

授權依實體核心計算時，要使用 **Dedicated Host**：可以查到主機的插槽與核心數，並以**主機親和性**讓執行個體停止再啟動後，仍回到同一台主機。主機以整台計費，既然三年都會全天運行，購買 **Dedicated Host Reservation** 就能取得折扣，降低這筆固定支出。

- **Dedicated Instance**：硬體不會與其他 AWS 帳號共用，但看不到主機的插槽與核心數，停止再啟動後也可能換到另一台主機，無法符合授權條件。
- **隨需容量預留**：它確保需要時有容量可用，但本身沒有折扣，也無法提供實體主機的插槽與核心數。
- **專用租用的預留執行個體**：這種預留只折抵 Dedicated Instance 的用量，不適用於 Dedicated Host 的費用。

官方文件：[Amazon EC2 Dedicated Hosts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html)、[Dedicated Host 的自動置放與親和性](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/how-dedicated-hosts-work.html)

</Quiz>

<Quiz
  qnum={4}
  total={18}
  question="衛星影像平台存放 400 TB 的歷史影像，每個檔案約 50 MB。任何一張影像都可能因為新聞事件，突然連續數週每天被下載上千次，事前無法預測；也有大量影像好幾年沒有人碰。超過半年沒人讀取的影像，使用者願意等候一天；其他影像在點選後要立即開始下載。平台希望儲存費與取回費的總和最低，哪個做法最合適？"
  options={[
    '存入 S3 Intelligent-Tiering，只使用預設的存取層',
    '存入 S3 Standard，30 天後轉入 S3 Standard-IA',
    '存入 S3 Standard，90 天後轉入 S3 Glacier Instant Retrieval',
    '存入 S3 Intelligent-Tiering，並啟用 Deep Archive Access 層',
  ]}
  answer={3}>

**正解：D**

**S3 Intelligent-Tiering** 依每個檔案實際的存取情況分層，而且不收取回費，影像突然爆紅時也一樣。啟用選用的 **Deep Archive Access 層** 後，連續 180 天以上沒有讀取的檔案會移到儲存單價最低的一層。標準取回通常在 12 小時內完成，在使用者願意等候的一天之內，還原後檔案會回到常用層。

- **只用預設的存取層**：好幾年沒人碰的影像最多只會降到 Archive Instant Access 層，儲存單價仍比 Deep Archive Access 層高。任何檔案都必須立即開啟時，適合這種設定。
- **30 天後轉入 Standard-IA**：這種轉換依檔案年齡進行，不看實際的下載情況。舊影像爆紅時，每次下載都要付取回費，檔案也不會自動移回 S3 Standard。
- **90 天後轉入 Glacier Instant Retrieval**：下載可以立即開始，但舊影像每天被下載上千次時，取回費會快速累積；好幾年沒人碰的影像，儲存單價也比 Deep Archive Access 層高。

官方文件：[S3 Intelligent-Tiering 的存取層與運作方式](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intelligent-tiering-overview.html)、[使用已封存的 S3 物件](https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html)

</Quiz>

<Quiz
  qnum={5}
  total={18}
  question="某支付公司每天產生約 500 萬份電子憑證，每份約 10 KB，依法要保存七年。憑證寫入後幾乎不會再讀取；主管機關調閱時會指定某一天，公司在 48 小時內提供當天的全部憑證即可。公司希望七年的總成本最低。哪個做法最合適？"
  options={[
    '每份憑證各存成一個物件，存入 S3 Glacier Deep Archive',
    '每天打包成數個大型壓縮檔，存入 S3 Glacier Flexible Retrieval',
    '每天打包成數個大型壓縮檔，存入 S3 Glacier Deep Archive',
    '每份憑證各存成一個物件，存入 S3 Glacier Flexible Retrieval',
  ]}
  answer={2}>

**正解：C**

**Glacier Deep Archive** 的儲存單價最低，標準取回在 12 小時內完成，趕得上 48 小時的期限。但它會為**每個物件**另計約 40 KB 的索引與中繼資料：500 萬份憑證本身約 50 GB，額外容量卻有約 200 GB，寫入請求也有 500 萬次。先**打包成大型檔案**再上傳，這兩項費用就幾乎可以忽略。

- **逐份存入 Deep Archive**：儲存單價最低，但每個物件會另計約 40 KB 的索引與中繼資料，是憑證本身的 4 倍，每天還有 500 萬次寫入請求的費用。
- **打包存入 Flexible Retrieval**：打包能省下請求與額外容量的費用，但儲存單價比 Deep Archive 高，換來的 3 到 5 小時取回，在 48 小時的期限下用不到。
- **逐份存入 Flexible Retrieval**：儲存單價比 Deep Archive 高，每個約 10 KB 的物件還會另計約 40 KB 的額外容量，寫入請求也多達每天 500 萬次。

官方文件：[S3 Glacier 儲存類別](https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html)

</Quiz>

<Quiz
  qnum={6}
  total={18}
  question="保險公司的程式每天把理賠報表寫入一個啟用版本控制的 S3 貯體，每份約 5 MB，並經常以相同名稱覆寫。現有的生命週期規則讓物件在 90 天後到期，到期前每天都會被讀取。貯體列出的物件合計約 2 TB，帳單上的儲存量卻有 11 TB，而且逐月增加。法規要求報表的每一個版本都要保存五年，查核時必須立即開啟，但每個舊版本平均一年讀取不到一次。哪個做法符合這些要求，而且最能降低儲存費？"
  options={[
    '修改規則：目前版本改為在 30 天後到期',
    '新增規則：目前版本在 30 天後轉換到 Standard-IA',
    '新增規則：非目前版本在 30 天後到期',
    '新增規則：非目前版本在 30 天後轉換到 Standard-IA',
  ]}
  answer={3}>

**正解：D**

帳單多出來的 9 TB，是報表被覆寫或到期後留下的**非目前版本**。法規要求保存五年，所以不能刪除，但可以換到較便宜的儲存類別。**Standard-IA** 的儲存單價較低，仍能在毫秒內開啟；每個舊版本一年讀取不到一次，取回費很少。

- **提早目前版本到期**：到期只會加上刪除標記，內容會變成非目前版本，仍以原本的價格計費；報表在 90 天內也還要每天讀取。
- **目前版本轉換類別**：它只影響貯體列出的約 2 TB，占大宗的舊版本仍以原本的價格計費；目前版本每天都會讀取，還會產生取回費。
- **非目前版本到期**：它省下的儲存費最多，但會永久刪除舊版本，違反保存五年的規定。舊版本不需要長期保存時，適合用它。

官方文件：[S3 生命週期規則的元素](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html)、[S3 生命週期設定範例](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-configuration-examples.html)

</Quiz>

<Quiz
  qnum={7}
  total={18}
  question="線上課程平台透過 CloudFront 把影片提供給世界各地的學員，邊緣節點的快取時間已經設為一年。影片的每個片段在第一次被要求時，由一組 EC2 即時轉成學員裝置適用的格式，轉好後不會再變動。這組 EC2 是帳單上最大的一筆；紀錄顯示同一個片段會被各地的 CloudFront 節點分別要求，重複轉換十多次。學員仍要由最近的節點取得影片。哪個做法最能降低這筆費用？"
  options={[
    '為來源啟用 CloudFront Origin Shield',
    '以地理限制只允許北美與歐洲的請求',
    '將散佈的價格等級改為 Price Class 100',
    '延長影片在邊緣節點的快取時間（TTL）',
  ]}
  answer={0}>

**正解：A**

同一個片段會重複轉換，是因為 CloudFront 在各地的快取各自向來源要求一次。**Origin Shield** 在這些快取與來源之間多加一層**集中的快取**，送往來源的請求都先經過它，每個片段大致只需要 EC2 轉換一次。它會依請求數另外計費，但降低的是帳單上最大的一筆，學員也仍由最近的節點取得影片。

- **地理限制**：其他地區的學員會被拒絕而無法觀看。因授權規定而不能在某些國家播放時，適合使用。
- **Price Class 100**：它只使用單價最低地區的節點，降低的是傳輸單價；其他地區的學員會改由較遠的節點提供，違反題目的條件。帳單大宗是傳輸費，又能接受較高的延遲時，適合用它。
- **延長快取時間**：快取時間已經是一年，再延長也不會改變各地節點分別向來源要求的情況。

官方文件：[使用 CloudFront Origin Shield](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html)、[選擇 CloudFront 散佈的價格等級](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PriceClass.html)

</Quiz>

<Quiz
  qnum={8}
  total={18}
  question="一家新創公司要在新的 VPC 建立開發環境，主機位於三個 AZ 的私有子網路。這些主機每月要從幾個只支援 IPv4 的第三方網站下載約 30 GB 的套件，依規定不得配置公有 IP。開發人員可以接受某個 AZ 故障時暫時無法下載。哪個做法符合需求，而且成本最低？"
  options={[
    '在一個 AZ 建立 NAT 閘道，供三個 AZ 的私有子網路使用',
    '建立 egress-only internet gateway，供三個 AZ 的私有子網路使用',
    '在三個 AZ 各建立 NAT 閘道，供同一個 AZ 的私有子網路使用',
    '將主機移到三個 AZ 的公有子網路，並以 Security Group 限制連入',
  ]}
  answer={0}>

**正解：A**

NAT 閘道**按小時計費**，每多一個就多一份固定費用。每月只有 30 GB 的流量，跨 AZ 傳輸費遠低於另外兩個 NAT 閘道的時數費，而且題目允許 AZ 故障時暫時中斷，所以**共用一個**最省。不能因單一 AZ 故障而中斷的正式環境，才值得在每個 AZ 各放一個。

- **egress-only internet gateway**：它只處理 IPv6 的對外連線，而這些第三方網站只支援 IPv4。
- **每個 AZ 各一個**：這是正式環境常見的高可用設計，但固定費用是三倍，而這個開發環境可以接受暫時中斷。
- **公有子網路**：主機放在這裡也要有公有 IP，才能以 IPv4 連上網際網路，這違反公司規定。

官方文件：[NAT 閘道](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)、[Egress-only internet gateway](https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html)

</Quiz>

<Quiz
  qnum={9}
  total={18}
  question="零售集團的 AWS 傳輸費逐月上升，主要來自兩處。訂單 VPC 與分析 VPC 的主機位於同一個 AZ，每月經由 Transit Gateway 互傳 50 TB，其他 VPC 也要繼續經由它互通。夜間批次主機每月從另一個 AZ 的 RDS 執行個體讀出 30 TB 的歷史交易，跨 AZ 傳輸費每月約 600 美元。這台主機與同一個 AZ 的其他主機共用磁碟區，不能搬移；增加一台夠用的資料庫執行個體，連同儲存每月約 300 美元。哪兩項做法最能降低費用？（選兩項）"
  options={[
    '以另一個 Transit Gateway 連接訂單 VPC 與分析 VPC',
    '以 AWS PrivateLink 連接訂單 VPC 與分析 VPC',
    '在批次主機所在的 AZ 建立 RDS 唯讀複本',
    '以 VPC Peering 連接訂單 VPC 與分析 VPC',
    '將批次主機移到 RDS 執行個體所在的 AZ',
  ]}
  answer={[2, 3]}>

**正解：C、D**

**VPC Peering** 沒有每 GB 的處理費，兩端在同一個 AZ 時也不收傳輸費，所以把訂單與分析這兩個 VPC 直接互連最省。批次主機不能搬移，就在它的 AZ 建立 **RDS 唯讀複本**，讀取便留在同一個 AZ，而同一個 Region 內的複寫不另收傳輸費。每月省下 600 美元、多付 300 美元，淨省約 300 美元。

- **另一個 Transit Gateway**：處理費按流量計算，50 TB 經過哪一個 Transit Gateway 都要付，還會多出連接的時數費。
- **AWS PrivateLink**：它的 Interface 端點仍按小時與每 GB 計費，而且連線只能由使用端發起，不適合兩個 VPC 互傳。
- **搬移批次主機**：搬過去就沒有跨 AZ 傳輸費，也不必多付資料庫的費用，但這台主機與同一個 AZ 的其他主機共用磁碟區，不能搬移。

官方文件：[什麼是 VPC Peering](https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html)、[使用 RDS 唯讀複本](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)

</Quiz>

<Quiz
  qnum={10}
  total={18}
  question="某遊戲公司上個月的 EC2 費用比前一個月多了 40%，執行個體的數量卻沒有變。主管要求團隊在本週找出原因，並列出過去六個月的變化。這個帳號從未設定預算、成本監控或帳單匯出，團隊也不想為此建立查詢環境。哪個做法最合適？"
  options={[
    '在 AWS Budgets 為 EC2 建立成本預算，並檢視預算報告',
    '在 Cost Anomaly Detection 為 EC2 建立監控，並檢視異常原因',
    '在 Cost Explorer 篩選 EC2，並依執行個體類型等維度分組',
    '在 AWS Data Exports 建立 CUR 2.0 匯出，並以 Athena 查詢明細',
  ]}
  answer={2}>

**正解：C**

**Cost Explorer** 可以回頭查看過去 13 個月的費用，並依執行個體類型、購買選項等維度分組。數量沒變而費用增加，常見的原因是換成較大的機型，或**預留折扣到期**後改以隨需價格計費，分組之後就能看出是哪一種。

- **AWS Budgets**：它用來在費用超過或預計超過預算時通知，無法說明上個月的費用為什麼增加。
- **Cost Anomaly Detection**：監控從建立之後才開始偵測，不會回頭分析上個月的增加。
- **CUR 2.0 與 Athena**：它提供逐行的帳單明細，但要先準備 S3 貯體與 Athena 資料表，而團隊不想為此建立查詢環境。

官方文件：[以 Cost Explorer 分析費用](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html)

</Quiz>

<Quiz
  qnum={11}
  total={18}
  question="某 SaaS 公司的 AWS 花費隨客戶數成長，每個月的總額都不同。上個月有位工程師忘了關閉測試用的 GPU 執行個體，這筆費用混在總額裡，直到月底對帳才被發現。團隊希望下次在一兩天內就能收到通知，也不想隨業務成長一直調整門檻。哪個做法最符合需求？"
  options={[
    '建立固定門檻的 CloudWatch 帳單警示，範圍為整個帳號',
    '啟用 Cost Explorer 的每小時資料，範圍為各項 AWS 服務',
    '建立固定金額的 AWS Budgets 成本預算，範圍為整個帳號',
    '建立 Cost Anomaly Detection 監控，範圍為各項 AWS 服務',
  ]}
  answer={3}>

**正解：D**

**Cost Anomaly Detection** 以機器學習分別學習每項服務平常的花費，能區分正常成長與忘了關閉 GPU 執行個體這類突增，**不必跟著業務調整門檻**。它每天分析數次，帳單資料最多約延遲一天，所以一兩天內就會通知。

- **CloudWatch 帳單警示**：它看的是當月累計的總額，門檻要隨業務成長調整，而且往往接近月底才會超過。
- **Cost Explorer 每小時資料**：它提供更細的資料供人查詢，但不會主動發出通知。
- **固定金額的預算**：它拿整個帳號的總額和固定金額比較。總額每月成長，金額就得一直調整，單一執行個體的費用也容易被總額掩蓋。

官方文件：[Cost Anomaly Detection 的監控類型](https://docs.aws.amazon.com/cost-management/latest/userguide/getting-started-ad.html)、[以 Cost Anomaly Detection 偵測異常花費](https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html)

</Quiz>

<Quiz
  qnum={12}
  total={18}
  question="研發、電商與客服三個帳號屬於同一個 AWS Organizations 組織，使用合併帳單。研發帳號買了 10 個 m7g.large 的區域性預留執行個體，但只執行 6 台；電商與客服帳號各執行 3 台，機型、作業系統與 Region 都相同。管理帳號只關閉了客服帳號的預留折扣共享，其他設定維持預設。所有執行個體整個月都持續執行，總共有幾台會以隨需價格計費？"
  options={[
    '2 台',
    '3 台',
    '4 台',
    '6 台',
  ]}
  answer={1}>

**正解：B**

預留折扣先用在購買的帳號，剩下的才分給組織裡的其他帳號，而且**雙方都要啟用折扣共享**。研發帳號用掉 6 個，剩下 4 個：電商帳號的 3 台都能套用，還有 1 個閒置。客服帳號已關閉共享，所以它的 **3 台** 都以隨需價格計費。

- **2 台**：這是以為 10 個預留會套用到組織裡任何 10 台。客服帳號已關閉共享，閒置的 1 個不會套用到它的執行個體。
- **4 台**：這是以為剩下的 4 個會平均分給兩個帳號，電商帳號只分到 2 個，有 1 台以隨需計費，再加上客服帳號的 3 台。共享沒有固定配額，電商帳號的 3 台都能套用。
- **6 台**：這是以為折扣只能用在購買的帳號。合併帳單預設會共享折扣，關閉的只有客服帳號。

官方文件：[AWS Organizations 合併帳單](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html)

</Quiz>

<Quiz
  qnum={13}
  total={18}
  question="線上客服平台把五年來的對話紀錄全部存放在一張 DynamoDB 資料表，共 8 TB，每月的費用約為儲存 2,000 美元、讀寫 300 美元。客服人員只會開啟最近三個月的對話，約 0.4 TB；更早的對話依合約必須保留，但只有稽核人員每季查詢幾次，等候幾分鐘也沒關係。哪個做法最能降低每月的費用？"
  options={[
    '將資料表類別改為 DynamoDB Standard-IA',
    '改用佈建容量模式，並購買預留容量',
    '將舊對話移到 S3，改以 Athena 查詢',
    '啟用 TTL，自動刪除一年以前的對話',
  ]}
  answer={2}>

**正解：C**

約 87% 的費用是儲存費（2,000 ÷ 2,300），而 95% 的資料客服人員已經用不到。把 7.6 TB 的舊對話移到 **S3**，每 GB 的儲存單價約為 DynamoDB 的十分之一，這部分由約 1,900 美元降到約 190 美元；資料表剩下 0.4 TB，合計約 100 + 190 + 300 = 590 美元。稽核人員以 **Athena** 直接查詢 S3 上的檔案，只在查詢時付費。

- **Standard-IA 資料表類別**：儲存單價低約 60%，讀寫單價高約 25%，合計約 800 + 375 = 1,175 美元，仍比移到 S3 貴。舊資料也必須在幾毫秒內讀取時，適合用它。
- **佈建容量與預留容量**：它只能降低讀寫費，也就是每月 300 美元的那一部分，占大宗的儲存費不會改變。
- **TTL**：合約要求保留更早的對話，不能依時間刪除。資料過期就沒有用途時，適合使用。

官方文件：[什麼是 Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/what-is.html)、[DynamoDB 資料表類別](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.TableClasses.html)

</Quiz>

<Quiz
  qnum={14}
  total={18}
  question="某連鎖藥局的機房每月從 VPC 取回約 3 TB 的報表，目前使用 Site-to-Site VPN，在夜間傳輸。速度與穩定度都符合需求，未來兩年的流量也不會增加。電信業者建議改用 Direct Connect：傳出單價會從每 GB 0.09 美元降為 0.02 美元，但連接埠與線路每月要付 900 美元。哪個做法的每月費用最低？"
  options={[
    '沿用現有的 Site-to-Site VPN，不建立 Direct Connect',
    '建立 Direct Connect，並移除現有的 Site-to-Site VPN',
    '增加一條 Site-to-Site VPN，並以 Transit Gateway 分流',
    '建立 Direct Connect，並以 Site-to-Site VPN 作為備援',
  ]}
  answer={0}>

**正解：A**

沿用 VPN 的傳出費約為 3,000 GB × 0.09 = **270 美元**，改用 Direct Connect 則為 3,000 GB × 0.02 + 900 = **960 美元**。Direct Connect 的單價較低，但固定費用要靠足夠的流量攤平：900 ÷（0.09 − 0.02）約為 12,900 GB，每月超過約 13 TB 才划算。VPN 本身的連線費很少，不影響結果。

- **只用 Direct Connect**：每月 3 TB 只能省下 210 美元的傳出費，抵不過 900 美元的固定費用。
- **兩條 VPN**：現有的速度已經符合需求，多一條 VPN 與 Transit Gateway 只會增加時數費與處理費。
- **Direct Connect 加 VPN 備援**：這是講求頻寬與備援時常見的設計，但除了 900 美元的固定費用，還要繼續付 VPN 的連線費。

官方文件：[什麼是 AWS Site-to-Site VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html)、[什麼是 Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html)

</Quiz>

<Quiz
  qnum={15}
  total={18}
  question="某航空公司的測試環境使用 RDS for SQL Server，採 Multi-AZ 部署，全年不關機。測試人員只在平日 9:00 到 18:00 使用，資料庫偶爾中斷也沒有關係，但引擎版本與執行個體類別必須和正式環境相同。哪兩項做法能省下最多費用？（選兩項）"
  options={[
    '以排程定時停止與啟動執行個體',
    '將部署方式改為單一 AZ 的執行個體',
    '將資料庫遷移到 Aurora Serverless v2',
    '將執行個體換成同系列的較小類別',
    '購買一年期的 RDS 預留執行個體',
  ]}
  answer={[0, 1]}>

**正解：A、B**

測試環境可以接受中斷，不需要 Multi-AZ 的待命執行個體，改為**單一 AZ** 可省下約一半的執行個體與儲存費用。每週只使用 45 小時，約占 168 小時的 27%；**停止執行個體**期間不計執行個體費用，只付儲存與備份的費用。執行個體停止 7 天後會自動啟動，所以排程在週末停機不受影響。

- **Aurora Serverless v2**：它閒置時可以縮到 0，但 Aurora 只相容 MySQL 與 PostgreSQL，引擎就和正式環境不同了。
- **較小的類別**：費用會降低，但執行個體類別必須和正式環境相同。
- **預留執行個體**：不論是否使用，預留的費用都要付，而這個資料庫約有 73% 的時間沒有人使用。

官方文件：[暫時停止 RDS 資料庫執行個體](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StopInstance.html)、[RDS Multi-AZ 執行個體部署](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html)

</Quiz>

<Quiz
  qnum={16}
  total={18}
  question="某票務公司要規劃未來一年的運算費用。訂票網站的容器全年都在 Fargate 上執行，用量穩定。月底的結算程式在 EC2 上執行，每次約 6 小時，一旦中斷就得從頭重跑，而且必須在當晚完成。哪個組合最符合成本效益？"
  options={[
    '網站用 Compute Savings Plans，結算用 Spot 執行個體',
    '網站用 EC2 Instance Savings Plans，結算用隨需執行個體',
    '網站用 EC2 Instance Savings Plans，結算用 Spot 執行個體',
    '網站用 Compute Savings Plans，結算用隨需執行個體',
  ]}
  answer={3}>

**正解：D**

**Compute Savings Plans** 涵蓋 EC2、Fargate 與 Lambda，所以能折抵 Fargate 上的網站。結算每月只跑一次，中斷就可能趕不上當晚的期限，適合用**隨需執行個體**：不必承諾用量，AWS 也不會中途收回。

- **結算用 Spot**：網站沒有問題，但 Spot 執行個體可能在 2 分鐘的通知後被收回，結算就得從頭重跑，無法保證當晚完成。
- **網站用 EC2 Instance Savings Plans**：結算沒有問題，但這種方案只折抵 EC2，Fargate 上的網站仍要付隨需價格。
- **EC2 Instance Savings Plans 與 Spot**：兩邊都不合適：折扣不適用於 Fargate，結算也可能中途被收回而趕不上當晚的期限。

官方文件：[什麼是 Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html)、[Spot 執行個體中斷](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-interruptions.html)

</Quiz>

<Quiz
  qnum={17}
  total={18}
  question="一支交易查詢 API 由 Lambda 提供，全年日夜都維持每秒約 400 次請求，每次執行約 300 毫秒，大多在等待資料庫回應。因為 Lambda 費用居高不下，團隊準備了功能相同的容器版本，壓測顯示 3 個 2 vCPU 的容器就能承受全部流量。團隊不想管理主機的作業系統。怎麼做最符合成本效益？"
  options={[
    '沿用 Lambda，並為函式設定固定的佈建並行數量',
    '以 ECS 服務在 Fargate 上執行容器，並由 ALB 分流',
    '沿用 Lambda，並購買一年期的 Compute Savings Plans',
    '以 EC2 Auto Scaling 群組執行容器，並由 ALB 分流',
  ]}
  answer={1}>

**正解：B**

每秒 400 次 × 0.3 秒 = **120 個並行**，等於全年都有 120 個執行環境在計費，每月還有超過 10 億次的請求費。Lambda 適合間歇或難以預測的流量；**流量穩定**又大多在等待時，3 個常駐容器就能同時處理這些請求，費用低得多。Fargate 的主機由 AWS 管理，符合團隊的要求。

- **佈建並行**：它的主要用途是減少冷啟動。這 120 個執行環境仍要全年計費，費用遠高於 3 個容器。
- **Compute Savings Plans**：它涵蓋 Lambda，但折扣最多約 17%，120 個執行環境的費用仍遠高於 3 個容器。
- **EC2 Auto Scaling 群組**：費用也能降低，但團隊得自行更新與修補執行個體的作業系統。

官方文件：[Amazon ECS 上的 AWS Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html)、[了解 Lambda 函式擴展](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html)

</Quiz>

<Quiz
  qnum={18}
  total={18}
  question="依照 AWS Compute Optimizer 的建議，某會計軟體公司把一台 CPU 使用率很低的 EC2 換成較小的機型。平時運作正常，到了季末結帳，CPU 卻連續兩天滿載。團隊還有 40 台 EC2 等著調整，希望之後的建議不論何時產生，都會考量最近一次季末的尖峰。應該先怎麼做？"
  options={[
    '在 Compute Optimizer 啟用增強型基礎設施指標',
    '改用 Trusted Advisor 的低使用率 EC2 檢查',
    '在執行個體啟用 EC2 詳細監控，並每分鐘回報指標',
    '在執行個體安裝 CloudWatch agent，並回報系統指標',
  ]}
  answer={0}>

**正解：A**

Compute Optimizer 預設只分析**最近 14 天**的用量，季末的尖峰通常不在這段期間內，所以建議的機型太小。啟用**增強型基礎設施指標**後，分析期間最長可達 93 天；一季最多 92 天，因此會涵蓋最近一次季末。這是付費功能，可以只對需要的執行個體啟用。

- **Trusted Advisor**：這項檢查依最近 14 天的 CPU 與網路用量找出低使用率的執行個體，通常不會涵蓋季末的尖峰。
- **詳細監控**：它把 CPU、網路等指標的間隔縮短為 1 分鐘，但不會延長 Compute Optimizer 分析的期間。
- **CloudWatch agent**：它會補上記憶體用量，但這次的瓶頸是 CPU，而 CPU 本來就有指標；分析的期間也不會因此變長。

官方文件：[增強型基礎設施指標](https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html)、[Compute Optimizer 分析的指標](https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html)

</Quiz>

---

做完了嗎？回去複習 👉 [Domain 4 重點速記 / 閃卡](/saa/domain-4/flashcards)，或查表複習 👉 [Domain 4 服務比較表](/saa/domain-4/comparison)。🎉 恭喜你完成 SAA 四大領域的練習題，接下來就衝刺模擬考、準備應試吧！
