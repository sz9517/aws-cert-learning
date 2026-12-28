---
sidebar_position: 9
title: 原創練習題
---

# Domain 2 原創練習題（仿官方考題風格）

先自己點選答案，再按「**顯示答案與解析**」。本頁對齊 SAA-C03 官方題型：**情境式題幹**、選項皆為合理的 AWS 服務（誘答選項不會明顯錯誤），並刻意用「**最具成本效益／最少營運負擔／最高可用**」這類**限定詞**逼你比較取捨。包含**單選**與**複選（Choose TWO）**兩種題型。題目為**原創**內容（非真實考題）。

<QuizProgress />

<Quiz
  qnum={1}
  total={26}
  question="某倉儲業者的庫存系統跑在一台 EC2 上，倉管人員透過 ALB 連線，資料存在已啟用 Multi-AZ 的 RDS。依廠商授權，同一時間只能有一台伺服器執行這套系統。公司要求這台執行個體或整個 AZ 故障時，系統都能在 15 分鐘內自動恢復。系統已做成 AMI，開機約 3 分鐘後就能使用。哪個做法最合適？"
  options={[
    '建立橫跨兩個 AZ 的 Auto Scaling 群組，最小與最大容量都設為 1',
    '在另一個 AZ 準備一台停止的執行個體，故障時由值班人員啟動',
    '建立橫跨兩個 AZ 的 Auto Scaling 群組，最小與最大容量都設為 2',
    '保留現有的執行個體，以 CloudWatch 警示觸發執行個體復原',
  ]}
  answer={0}>

**正解：A**

高可用不一定要多台同時運作。**Auto Scaling 群組**會自動替換故障的執行個體，**最小與最大容量都是 1** 時只維持一台，符合授權。群組橫跨兩個 AZ，原本的 AZ 失效時，會在另一個 AZ 用 AMI 啟動新的一台。資料在 RDS，不受替換影響。

- **停止的備用執行個體**：它符合授權，也能換到另一個 AZ，但要靠人發現故障並啟動，不是自動恢復。
- **兩台同時運作**：兩個 AZ 各有一台時中斷更短，但兩台會同時執行系統，違反廠商授權。
- **執行個體復原**：它能處理底層硬體故障，但執行個體仍留在原本的 AZ，整個 AZ 失效時無法恢復。

官方文件：[Auto Scaling 群組的健康檢查](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html)、[EC2 執行個體自動復原](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html)

</Quiz>

<Quiz
  qnum={2}
  total={26}
  question="線上課程平台把成績分析服務放在 ALB 後方，由 Auto Scaling 群組提供執行個體。產生一份完整的分析報告需要 8 到 10 分鐘，期間執行個體不會傳回任何資料，算完才一次送出檔案。老師反映，不論什麼時段，按下按鈕約 1 分鐘後就出現 504 錯誤；30 秒內能算完的小型報告都正常。執行個體的日誌顯示，每份報告後來都有順利算完。應調整哪項設定？"
  options={[
    '將目標群組的取消註冊延遲提高到 900 秒',
    '將 Auto Scaling 群組的冷卻時間提高到 900 秒',
    '將 ALB 的連線閒置逾時提高到 900 秒',
    '將目標群組的黏性工作階段時間提高到 900 秒',
  ]}
  answer={2}>

**正解：C**

ALB 的**連線閒置逾時（idle timeout）** 預設為 60 秒。連線超過這段時間沒有任何資料往來，ALB 就不再等待，並傳回 504 錯誤。完整報告最長要算 600 秒，期間沒有資料，所以約 1 分鐘就失敗。提高到 900 秒後，ALB 會等到執行個體送出檔案。

- **取消註冊延遲**：它讓正要移出目標群組的執行個體先完成進行中的請求。這裡的錯誤任何時段都會發生，與執行個體移出無關。
- **冷卻時間**：它決定兩次擴展活動之間要間隔多久，不影響 ALB 等待回應的時間。
- **黏性工作階段**：它決定同一位使用者的後續請求送到哪一台，不會延長單一請求可以等待的時間。

官方文件：[Application Load Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html)、[ALB 目標群組的屬性](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html)

</Quiz>

<Quiz
  qnum={3}
  total={26}
  question="機票比價網站的查詢服務跑在 ALB 後方的 Auto Scaling 群組，每個請求大部分時間都在等航空公司的 API 回應。壓力測試顯示，每台每分鐘超過 600 個請求時，回應時間會明顯變長，當時 CPU 使用率只有 25%。流量隨促銷與新聞起伏，沒有固定規律。團隊希望在回應時間變長之前就增加執行個體，流量下降後自動縮減。哪個擴展設定最合適？"
  options={[
    '目標追蹤擴展，群組的平均 CPU 使用率維持在 50%',
    '目標追蹤擴展，每個目標的 ALB 請求數維持在每分鐘 500 個',
    '預測性擴展，依過去 14 天的平均 CPU 使用率安排容量',
    '步進擴展，ALB 的目標回應時間超過 2 秒時增加執行個體',
  ]}
  answer={1}>

**正解：B**

**目標追蹤**的指標要能反映瓶頸，並隨執行個體數量成比例變化。這個服務先到達上限的是等待外部回應的請求，不是 CPU，所以應追蹤**每個目標的請求數**。目標值 500 低於 600 的臨界點，因此會在回應時間變長之前擴展，流量下降時也會自動縮減。

- **追蹤平均 CPU**：每分鐘 600 個請求時 CPU 才 25%，等到 50% 時每台約有 1,200 個請求，回應時間早已變長。
- **預測性擴展**：它適合每天或每週重複的流量。這裡的流量沒有固定規律，CPU 也不能反映瓶頸。
- **依回應時間步進擴展**：它要等回應時間已經變長才觸發，不符合提前增加的要求，也沒有設定縮減。

官方文件：[Auto Scaling 的目標追蹤擴展政策](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html)

</Quiz>

<Quiz
  qnum={4}
  total={26}
  question="電商的訂單服務把訂單送進 SQS 標準佇列，由倉儲廠商的系統讀取並安排出貨，佇列設定都是預設值。廠商每年有一次 7 天的停機維護，期間不會讀取佇列，恢復後約需 1 天消化積壓。去年維護結束後，最早進入佇列的訂單不見了，廠商也從未收到。今年應如何調整佇列，才不會再發生？"
  options={[
    '將接收訊息的等待時間設為 20 秒',
    '將訊息可見性逾時延長到 12 小時',
    '設定死信佇列，最大接收次數為 5 次',
    '將訊息保留期限延長到 14 天',
  ]}
  answer={3}>

**正解：D**

訊息在佇列中超過**保留期限**就會被刪除，不論有沒有人讀取。預設是 **4 天**，所以停機 7 天時，最早的訂單在廠商恢復前就已到期。停機加上消化積壓約需 8 天，設為上限 14 天就足夠。

- **長輪詢**：它減少沒有訊息的空回應，可以降低請求次數，但不影響訊息能保留多久。
- **可見性逾時**：它從訊息被讀取後才開始計時。廠商停機期間沒有讀取訊息，訊息仍會到期並被刪除。
- **死信佇列**：訊息要被讀取多次仍未處理成功，才會移到死信佇列。這些訂單一次都沒有被讀取。

官方文件：[SQS 訊息相關配額：保留期限](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html)

</Quiz>

<Quiz
  qnum={5}
  total={26}
  question="某售票平台的完整網站部署在東京 Region，新加坡 Region 另有一套只能查詢場次的精簡版。東京正常時，不論訪客從哪裡連線，都必須進入完整網站；東京的健康檢查失敗時，訪客要自動改連精簡版，恢復後再自動切回。Route 53 的記錄應如何設定？"
  options={[
    '加權記錄，東京權重 90、新加坡權重 10，並設定健康檢查',
    '地理位置記錄，新加坡訪客到新加坡、其餘到東京，並設定健康檢查',
    '容錯移轉記錄，東京為主要、新加坡為次要，並設定健康檢查',
    '延遲記錄，東京與新加坡各一筆，並設定健康檢查',
  ]}
  answer={2}>

**正解：C**

**容錯移轉路由**是主備模式：主要記錄健康時，Route 53 只回應東京；健康檢查失敗才改回應新加坡，恢復後自動切回。延遲、加權與地理位置路由也能搭配健康檢查避開故障端點，但兩邊都健康時，流量會依各自的規則分到兩邊。

- **加權路由**：東京正常時，仍有約一成的 DNS 查詢會得到新加坡的位址。
- **地理位置路由**：東京正常時，位於新加坡的訪客仍會進入精簡版。
- **延遲路由**：東京正常時，連到新加坡延遲較低的訪客仍會進入精簡版。

官方文件：[Route 53 容錯移轉路由](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-failover.html)、[雙主動與主備容錯移轉的設定選項](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-configuring-options.html)

</Quiz>

<Quiz
  qnum={6}
  total={26}
  question="製造商的文件管理系統跑在兩台 EC2 上，檔案存在 EBS，全部部署在同一個 AZ。管理層要求，磁碟區損壞或這個 AZ 失效時，最多遺失 3 小時的資料（RPO），並在 24 小時內恢復（RTO）；重建用的 CloudFormation 範本已經備妥，演練時約 6 小時可以完成還原。公司其他系統的備份都會送到備援 Region，但依客戶合約，這套系統的檔案與任何備份都不得離開原本的 Region。哪個做法最合適？"
  options={[
    '以 AWS Backup 每小時備份一次，並存放在原 Region 的保存庫',
    '以 AWS Backup 每 4 小時備份一次，並複製到備援 Region',
    '以 AWS Backup 每 12 小時備份一次，並存放在原 Region 的保存庫',
    '以 AWS Elastic Disaster Recovery 持續複寫到備援 Region',
  ]}
  answer={0}>

**正解：A**

合約規定備份也要留在原本的 Region，所以備份要放在**同一個 Region 的保存庫**。EBS 快照不綁定單一 AZ，原本的 AZ 失效時，仍能在同一個 Region 的其他 AZ 還原。每小時備份一次，遺失的資料不會超過 3 小時的 **RPO**；還原約 6 小時，也在 24 小時的 **RTO** 內。

- **每 4 小時備份並跨 Region**：備份會離開原本的 Region，違反合約；最壞的情況也會遺失約 4 小時的資料，超過 3 小時的上限。
- **每 12 小時備份**：備份留在原本的 Region，但最壞的情況會遺失約 12 小時的資料，遠超過 3 小時的上限。
- **Elastic Disaster Recovery**：它的 RPO 以秒計，但磁碟區的內容會持續複寫到備援 Region，違反合約。資料可以離開 Region、又只能遺失幾秒的系統，適合使用它。

官方文件：[Amazon EBS 快照](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html)、[AWS 的災難復原選項](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)

</Quiz>

<Quiz
  qnum={7}
  total={26}
  question="某醫院的掛號系統使用 RDS for Oracle，目前為 Single-AZ 部署。院方要求主資料庫或所在 AZ 故障時，資料庫能在幾分鐘內自動恢復服務，已提交的資料不能遺失，應用程式的連線設定也不必修改。備援不需要分擔查詢。哪個做法最合適？"
  options={[
    '啟用自動備份，故障時還原到另一個 AZ',
    '將資料庫改為 Multi-AZ 執行個體部署',
    '將資料庫改為 Multi-AZ 叢集部署',
    '在另一個 AZ 建立唯讀複本，故障時升級',
  ]}
  answer={1}>

**正解：B**

**Multi-AZ 執行個體部署**把資料**同步**複寫到另一個 AZ 的待命執行個體。主庫故障時，RDS 會自動容錯移轉，通常一兩分鐘內完成。端點名稱不變，所以連線設定不必修改。待命執行個體不能讀取，但這裡也沒有這個需求。

- **由備份還原**：還原會建立端點不同的新執行個體，不會自動進行，也可能少掉最後幾分鐘的資料。
- **Multi-AZ 叢集部署**：它有兩個可以讀取的待命執行個體，但只支援 MySQL 與 PostgreSQL，不能用於 Oracle。
- **升級唯讀複本**：唯讀複本採非同步複寫，RDS 也不會自動將它升級，應用程式還要改連新的端點。

官方文件：[RDS Multi-AZ 執行個體部署](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html)、[RDS Multi-AZ 叢集部署](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html)

</Quiz>

<Quiz
  qnum={8}
  total={26}
  question="外送平台的 Aurora MySQL 叢集有一個寫入者與五個複本，App 與財務報表都透過讀取端點查詢。每小時報表一執行，App 的查詢就跟著變慢。公司要讓報表只使用兩個規格較大的複本，App 只使用另外三個。任何一個複本故障時，兩邊都要能繼續查詢，應用程式不必自行切換。連線應如何設定？"
  options={[
    'App 連讀取端點，報表連包含兩個大型複本的自訂端點',
    'App 連讀取端點，報表連兩個大型複本的執行個體端點',
    'App 與報表都維持連讀取端點，並增加兩個大型複本',
    'App 與報表各連一個自訂端點，成員分別為三個與兩個複本',
  ]}
  answer={3}>

**正解：D**

**讀取端點**把連線分散到叢集的所有複本，無法只挑其中幾個。**自訂端點（custom endpoint）** 可以指定成員，App 與報表各用一個，就不會共用複本。某個成員故障時，Aurora 會把新連線導向同一個端點的其他成員，應用程式不必切換。

- **只為報表建立自訂端點**：讀取端點仍涵蓋全部五個複本，App 的查詢還是會落在報表使用的那兩個上。
- **執行個體端點**：它只對應單一複本，故障時報表要自行改連。App 也仍會用到這兩個複本。
- **增加複本**：容量變多，但兩種查詢仍混在同一組複本上，報表執行時還是會影響 App。

官方文件：[Aurora 端點的類型與用途](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.Endpoints.html)

</Quiz>

<Quiz
  qnum={9}
  total={26}
  question="某基因研究機構在同一個 AZ 的 EC2 上自建 HDFS 叢集，共 30 台，每個資料區塊存放三個副本。上個月有一個機架故障，好幾台同時停機，有些區塊的三個副本剛好都在其中。只要知道每個節點屬於哪個機架，HDFS 就能把副本放到不同的機架。叢集必須留在同一個 AZ，節點數也不能減少。這些執行個體應如何配置？"
  options={[
    '放入同一個分割區置放群組，並平均分到 6 個分割區',
    '放入同一個分散置放群組，並將分散層級設為機架',
    '放入同一個叢集置放群組，並使用相同的執行個體類型',
    '放入同一個 Auto Scaling 群組，並啟用 EC2 健康檢查',
  ]}
  answer={0}>

**正解：A**

**分割區置放群組（partition placement group）** 把執行個體分成多個分割區，不同的分割區不會共用機架。30 台分到 6 個分割區，每區 5 台。HDFS 取得每台所在的分割區後，就能把三個副本放在不同的分割區，單一機架故障最多影響其中一個副本。

- **分散置放群組**：它讓每台都在不同的機架上，但一個群組在每個 AZ 最多只能有 7 台執行中的執行個體，放不下 30 台。
- **叢集置放群組**：它把執行個體集中在相近的硬體上，適合需要極低延遲的運算，機架故障時反而更容易一起停機。
- **Auto Scaling 群組**：它能補上故障的執行個體，但不控制執行個體落在哪個機架，三個副本仍可能同時失效。

官方文件：[EC2 置放群組](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html)

</Quiz>

<Quiz
  qnum={10}
  total={26}
  question="某大學的差勤系統是 Linux 上的廠商套裝軟體，程式無法修改。登入狀態只存在應用伺服器的記憶體，附件只能寫入本機目錄。目前只有一台應用伺服器，資料庫是已啟用 Multi-AZ 的 RDS。學校要在第二個 AZ 再加一台，由 ALB 分流。任何一個 AZ 失效時，系統都要能繼續使用，屆時受影響的使用者可以重新登入。應採取哪兩項做法？（選兩項）"
  options={[
    '建立 EFS 檔案系統，掛載為兩台伺服器的附件目錄',
    '在包含兩台伺服器的 ALB 目標群組啟用黏性工作階段',
    '建立 ElastiCache for Valkey 快取，集中存放登入狀態',
    '建立 io2 磁碟區，以 Multi-Attach 掛載為附件目錄',
    '建立 S3 貯體，以 AWS SDK 上傳與讀取附件',
  ]}
  answer={[0, 1]}>

**正解：A、B**

程式不能改，就要由基礎設施來配合。登入狀態只在單台的記憶體裡，所以用**黏性工作階段（sticky sessions）** 把同一位使用者固定送到同一台。附件改放在 **EFS**，並掛載到原本的目錄，兩個 AZ 的伺服器就能讀寫同一批檔案。某個 AZ 失效時，使用者會被送到另一台，重新登入即可。

- **ElastiCache**：可以修改程式時，這通常是更好的做法。這套軟體只會把登入狀態放在伺服器的記憶體。
- **EBS Multi-Attach**：Multi-Attach 只能連接同一個 AZ 的執行個體，這兩台分別在不同的 AZ。
- **S3 與 AWS SDK**：改用 SDK 存取必須修改程式，這套軟體只能寫入本機目錄。

官方文件：[ALB 目標群組的黏性工作階段](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/sticky-sessions.html)、[掛載 EFS 檔案系統](https://docs.aws.amazon.com/efs/latest/ug/mounting-fs.html)

</Quiz>

<Quiz
  qnum={11}
  total={26}
  question="影音平台在影片上架時，會發布一則事件到 SNS 標準主題，由三個服務透過 SQS 佇列接收。轉檔服務有 8 台執行個體，每台固定負責一種解析度，每部影片都要產生全部 8 種。搜尋索引服務有 3 台，通知服務有 1 台；這兩個服務各由自己的執行個體分攤工作，一則事件交給其中一台處理即可。任何執行個體停機幾小時，都不能漏掉事件。應該有幾個 SQS 佇列訂閱這個主題？"
  options={[
    '1 個',
    '3 個',
    '10 個',
    '12 個',
  ]}
  answer={2}>

**正解：C**

**扇出（fan-out）** 需要幾個佇列，要看每則事件必須由幾個對象各處理一次。8 台轉檔執行個體負責不同的解析度，每台都要收到每則事件，所以**每台各用一個佇列**；搜尋索引服務與通知服務的執行個體可以分攤工作，每個服務共用一個。8 + 1 + 1 = 10 個。執行個體停機時，事件會留在佇列裡等它恢復。

- **1 個**：12 台執行個體會搶同一個佇列的訊息，每則事件通常只有其中一台收到。
- **3 個**：每個服務各一個佇列時，8 台轉檔執行個體會共用一個，一則事件由其中一台取走，每部影片只會產生一種解析度。同一個服務的執行個體可以互相替代時，這個數量就夠了。
- **12 個**：每台執行個體各有一個佇列時，3 台搜尋索引執行個體都會處理同一則事件，不是分攤工作。

官方文件：[SNS 常見情境：扇出](https://docs.aws.amazon.com/sns/latest/dg/sns-common-scenarios.html)、[SQS 可見性逾時](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)

</Quiz>

<Quiz
  qnum={12}
  total={26}
  question="線上課程網站的 EC2 放在 Auto Scaling 群組中，由 ALB 分流，群組的各項設定都沿用預設值。最近網站程式偶爾卡死，ALB 已停止把請求送給那台主機，它卻一直留在群組裡，要靠人工終止。新執行個體開機後還要約 6 分鐘載入課程資料，才能正常回應。團隊希望卡死的主機會自動被替換，新執行個體也都能順利上線，應做哪兩項變更？（選兩項）"
  options={[
    '將目標群組的健康檢查間隔縮短為 10 秒',
    '在 Auto Scaling 群組啟用 ELB 健康檢查',
    '以 CloudWatch 警示動作自動復原執行個體',
    '將群組的健康檢查寬限期設為 10 分鐘',
    '將群組的預設冷卻時間設為 10 分鐘',
  ]}
  answer={[1, 3]}>

**正解：B、D**

群組預設只採用 **EC2 狀態檢查**，主機正常而程式卡死時，檢查仍會通過，所以不會被替換。啟用 **ELB 健康檢查** 後，ALB 判定不健康的執行個體也會被終止並補上新的。載入需要 6 分鐘，比主控台預設的 300 秒還長，因此 **健康檢查寬限期** 也要拉長，否則新執行個體還沒載入完就會被判定不健康，反覆被替換。

- **縮短檢查間隔**：ALB 早就發現那台主機有問題並停止分流，但群組沒有採用這個結果；偵測得更快，也不會替換執行個體。
- **CloudWatch 自動復原**：它處理的是底層硬體造成的系統狀態檢查失敗；這裡是程式卡死，系統狀態檢查仍然正常。
- **預設冷卻時間**：它決定簡單擴展政策在一次擴展後要等多久才能再動作，與健康檢查何時開始判定新執行個體無關。

官方文件：[Auto Scaling 群組的健康檢查](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html)、[設定健康檢查寬限期](https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html)

</Quiz>

<Quiz
  qnum={13}
  total={26}
  question="支付平台以 SQS FIFO 佇列傳送扣款指令，並以會員編號作為訊息群組 ID。網路逾時的時候，發送端會在 1 分鐘內重送同一筆扣款，內文的「送出時間」欄位則改為重送當下的時間，有些扣款因此被執行了兩次。團隊希望同一筆扣款只處理一次，每位會員的扣款仍依順序處理。哪個做法最合適？"
  options={[
    '以扣款編號作為每則訊息的訊息群組 ID',
    '將佇列的可見性逾時延長到 10 分鐘',
    '以扣款編號作為訊息的重複資料刪除 ID',
    '為佇列啟用以訊息內容為準的重複資料刪除',
  ]}
  answer={2}>

**正解：C**

FIFO 佇列在 5 分鐘內收到 **重複資料刪除 ID** 相同的訊息時，只會送達其中一則。以扣款編號作為這個 ID，重送的扣款即使內文不同，也會被視為同一筆；**訊息群組 ID** 仍是會員編號，順序不受影響。

- **改用扣款編號分組**：群組 ID 只決定哪些訊息要依序處理，不會去除重複；改用扣款編號後，同一會員的扣款也不再保證順序。
- **延長可見性逾時**：它防止處理中的訊息被其他消費者取走，但重送的扣款是另一則獨立的訊息，照樣會被處理。
- **以內容為準的去重**：它以內文的 SHA-256 雜湊值當作 ID，而重送時的送出時間不同，雜湊值也就不同，兩則都會送達。

官方文件：[FIFO 佇列的剛好一次處理](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html)、[使用訊息重複資料刪除 ID](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagededuplicationid-property.html)

</Quiz>

<Quiz
  qnum={14}
  total={26}
  question="某物流平台透過 SNS 主題，把配送狀態直接推送到 8 家合作夥伴的 HTTPS 端點，主題與訂閱的設定都是預設值。其中幾家每週會重新啟動伺服器，端點約有 10 分鐘無法連線，這段期間的狀態後來都沒有送達。平台希望對方恢復後，這些狀態會自動送到原本的端點，而且不想撰寫或維運任何補送程式。哪個做法最合適？"
  options={[
    '為各個 SNS 訂閱設定 DLQ，指向一條 SQS 佇列',
    '改用 SNS FIFO 主題，並啟用訊息封存與重播',
    '為 SNS 主題啟用傳送狀態記錄，寫入 CloudWatch Logs',
    '調整 SNS 的 HTTPS 重試政策，提高重試次數',
  ]}
  answer={3}>

**正解：D**

端點無法連線時，SNS 會依**重試政策**再送，預設只重試幾次就放棄，撐不過 10 分鐘的中斷。HTTPS 端點可以自訂重試的次數與間隔，總時間最長 1 小時。例如每 20 秒重試一次、共 60 次，就能涵蓋 20 分鐘，對方恢復後訊息會自動送達。

- **訂閱的 DLQ**：它會把送不到的訊息存進佇列，但不會自動再送，平台要另外寫程式取出並補送。中斷長達數小時的時候，適合用它保留訊息。
- **FIFO 主題的封存與重播**：它能重播過去的訊息，但 FIFO 主題不支援推送到 HTTPS 端點，無法送到合作夥伴原本的端點。
- **傳送狀態記錄**：記錄裡有訊息 ID 與狀態碼等資訊，可以查出哪些訊息沒送到，但不會重新傳送。

官方文件：[SNS 訊息傳送重試](https://docs.aws.amazon.com/sns/latest/dg/sns-message-delivery-retries.html)、[為 SNS 訂閱設定 DLQ](https://docs.aws.amazon.com/sns/latest/dg/sns-configure-dead-letter-queue.html)

</Quiz>

<Quiz
  qnum={15}
  total={26}
  question="一家生技公司以 Direct Connect 連接機房與 VPC。VPC 裡的應用程式使用 Route 53 私有託管區域 app.example.net 的名稱，記錄經常變動；機房的 DNS 伺服器則管理 corp.example.net。現在機房的工作站要能以名稱連到 VPC 裡的應用程式，也仍要能解析 corp.example.net；VPC 裡的主機不需要查詢機房的名稱。哪個做法最合適？"
  options={[
    '以 DHCP 選項集將 VPC 的 DNS 伺服器改為機房的 DNS 伺服器',
    '建立 Route 53 Resolver 的 inbound 端點，並在機房的 DNS 伺服器設定轉送',
    '建立 Route 53 Resolver 的 outbound 端點，並為機房的網域設定轉送規則',
    '為機房的網域建立 Route 53 私有託管區域，並匯入目前的記錄',
  ]}
  answer={1}>

**正解：B**

查詢由機房發出，要由 VPC 的 Route 53 Resolver 回答，方向是往內，所以要用 **inbound 端點**。它在 VPC 裡提供私有 IP，機房的 DNS 伺服器把 app.example.net 的查詢**轉送**過去，就能得到私有託管區域目前的記錄；corp.example.net 仍由機房自己回答。

- **DHCP 選項集**：它只改變 VPC 內主機使用的 DNS 伺服器，對機房的工作站沒有作用；VPC 裡的主機還會查不到私有託管區域的名稱。
- **Outbound 端點**：方向相反：它把 VPC 主機的查詢送到機房，機房的工作站仍然查不到私有託管區域的名稱。
- **匯入機房的記錄**：它讓 VPC 裡的主機查到機房名稱的副本，機房的工作站仍然查不到 app.example.net。

官方文件：[Route 53 Resolver 與機房網路之間的 DNS 轉送](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html)、[VPC 的 DHCP 選項集](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_DHCP_Options.html)

</Quiz>

<Quiz
  qnum={16}
  total={26}
  question="某連鎖飯店的訂房系統在東京與法蘭克福各有一套應用程式，房況、訂單與付款分在多張資料表，查詢大多要 JOIN 其中幾張。寫入絕大多數來自東京。法蘭克福以查詢為主，查詢要由當地的資料庫回應；偶爾的寫入慢一點可以接受，但程式不能改成另外連線到東京。東京整個失效時，法蘭克福要能在幾分鐘內接手，最多遺失幾秒的資料。哪個設計最合適？"
  options={[
    '使用 ElastiCache for Valkey，並建立 Global Datastore',
    '使用 Aurora Global Database，並在次要 Region 啟用寫入轉送',
    '使用 DynamoDB，並在兩個 Region 建立 global table 副本',
    '使用 RDS for MySQL，並在另一個 Region 建立唯讀複本',
  ]}
  answer={1}>

**正解：B**

**Aurora Global Database** 把資料複寫到次要 Region 的叢集，延遲通常不到 1 秒，所以法蘭克福可以在當地執行 JOIN 查詢。啟用**寫入轉送**後，程式仍然只連線到當地的叢集，寫入由 Aurora 轉送到東京執行，只是慢一點。東京失效時，可以把法蘭克福的叢集升級為主要叢集，通常幾分鐘內完成。

- **ElastiCache Global Datastore**：它是鍵值型的記憶體資料庫，不能執行 JOIN 查詢，次要 Region 的叢集也不接受寫入。
- **DynamoDB global table**：兩個 Region 都能直接寫入，但 DynamoDB 不支援 JOIN，資料模型與查詢都要重新設計。每次以主鍵讀寫單一項目的系統，適合使用它。
- **RDS 跨 Region 唯讀複本**：複本只能讀取，法蘭克福的寫入要另外連線到東京的主庫，而程式不能這樣修改。

官方文件：[Aurora Global Database](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html)、[Aurora Global Database 的切換與容錯移轉](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html)

</Quiz>

<Quiz
  qnum={17}
  total={26}
  question="某新聞網站的 Auto Scaling 群組以目標追蹤將平均 CPU 使用率維持在 80%，新執行個體要 8 分鐘才能提供服務。重大新聞發生的時間無法預知，流量會在幾分鐘內增加 60%，現有的執行個體立刻滿載，網頁很久才打得開，直到新執行個體上線。團隊希望等待新執行個體的期間，網站也能正常回應，並願意為此長期多付一些運算費用。哪個做法最合適？"
  options={[
    '改用步進擴展，並加大每次增加的台數',
    '加入預測性擴展政策，並保留目標追蹤',
    '加入每個尖峰的排程動作，並保留目標追蹤',
    '調低目標追蹤的目標值，並維持單一政策',
  ]}
  answer={3}>

**正解：D**

目標值 80% 時，流量增加 60% 會需要 80% × 1.6 = 128% 的 CPU，超過現有執行個體的能力。**調低目標值**，例如 50%，群組平時就會多保留一些執行個體，突增時約為 50% × 1.6 = 80%，可以撐過 8 分鐘的**準備時間**。代價是平時多付運算費用，團隊已經接受。

- **步進擴展**：警示觸發後開始加開，不論一次加幾台，都要 8 分鐘才能提供服務，這段期間現有的執行個體仍然滿載。
- **預測性擴展**：它依過去指標的每日與每週規律預估容量，而重大新聞沒有規律。流量型態大致重複時，適合使用它。
- **排程動作**：它要事先設定日期與時間，而重大新聞何時發生無法預知。

官方文件：[Auto Scaling 目標追蹤擴展政策](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html)、[Auto Scaling 預測性擴展](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html)

</Quiz>

<Quiz
  qnum={18}
  total={26}
  question="某圖庫網站的圖片存放在主要 Region 的 S3 貯體，網站只顯示貯體目前列出的圖片。公司要在備援 Region 的貯體準備同一份圖庫，主要 Region 失效時讓網站直接改讀：過去 5 年累積的圖片與日後新增的圖片都要有；下架時從主要貯體刪除的圖片，備援貯體也要自動停止列出。複寫晚幾個小時完成沒有關係。兩個貯體都已啟用版本控制，應採取哪兩項做法？（選兩項）"
  options={[
    '建立 S3 多區域存取點，並加入主要與備援貯體',
    '建立複寫到備援貯體的規則，並啟用複寫時間控制（RTC）',
    '建立複寫到備援貯體的規則，並啟用刪除標記的複寫',
    '以 AWS Backup 每日備份，並將備份複製到備援 Region',
    '對既有物件執行一次 S3 Batch Replication 作業',
  ]}
  answer={[2, 4]}>

**正解：C、E**

在啟用版本控制的貯體刪除圖片，只會加上一個**刪除標記**，複寫規則預設不會把它帶到備援貯體，所以要另外啟用，兩邊列出的圖片才會一致。複寫規則也只處理生效後新上傳的物件，過去 5 年的圖片要以 **S3 Batch Replication** 補上。

- **S3 多區域存取點**：它提供一個全球端點，把請求導向其中一個貯體，本身不會把物件或刪除標記複製到備援 Region。
- **複寫規則加 RTC**：它以 15 分鐘內完成新物件的複寫為目標，這裡並不急；規則沒有包含刪除標記，下架的圖片仍會列在備援貯體。
- **AWS Backup 每日備份**：備份要先還原才能讀取，主要 Region 失效時，網站無法直接改讀。

官方文件：[在貯體之間複寫刪除標記](https://docs.aws.amazon.com/AmazonS3/latest/userguide/delete-marker-replication.html)、[以 S3 Batch Replication 複寫既有物件](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-batch-replication-batch.html)

</Quiz>

<Quiz
  qnum={19}
  total={26}
  question="某出版社正把網站從機房搬到 AWS，兩邊各有自己的對外網域名稱，www 記錄由 Route 53 代管。團隊想先讓約 10% 的訪客使用 AWS 上的新環境，其餘仍連到機房。新環境若發生故障，DNS 要自動停止把訪客導向它。記錄應如何設定？"
  options={[
    '加權記錄，依比例設定權重，並關聯健康檢查',
    '加權記錄，依比例設定權重，並將 TTL 設為 30 秒',
    '容錯移轉記錄，以 AWS 為主要端點，並關聯健康檢查',
    '容錯移轉記錄，以 AWS 為主要端點，並將 TTL 設為 30 秒',
  ]}
  answer={0}>

**正解：A**

**加權記錄** 依權重的比例回應，AWS 設 10、機房設 90，就有約 10% 的查詢導向 AWS。關聯 **健康檢查** 後，Route 53 只會從健康的記錄中挑選，新環境故障時，所有查詢都會得到機房的位址，不需要再加容錯移轉記錄。

- **加權記錄加短 TTL**：比例沒問題，但 Route 53 不知道新環境已經故障，仍會把約 10% 的查詢導向它；TTL 短只是更快重新查詢。
- **容錯移轉記錄加健康檢查**：故障時會自動改導，但 AWS 健康的時候，所有訪客都會連到新環境，而不是約 10%。
- **容錯移轉記錄加短 TTL**：它沒有比例可言，訪客會全部導向 AWS；少了健康檢查，新環境故障時也不會自動改導。

官方文件：[雙主動與主動被動的健康檢查設定](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-configuring-options.html)、[加權路由](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html)

</Quiz>

<Quiz
  qnum={20}
  total={26}
  question="證券商的每筆委託狀態變更，要同時送給帳務與行銷分析兩個系統，發布端只想發布一次。帳務必須依送出順序處理同一客戶的變更，重複發布的訊息也不能重複入帳。行銷分析不在意順序與重複，而且要沿用已經上線的 SQS 標準佇列。哪個設計符合需求？"
  options={[
    'SNS FIFO 主題；帳務用 SQS FIFO 佇列，分析用標準佇列',
    'SNS 標準主題；帳務用 SQS FIFO 佇列，分析用標準佇列',
    'SNS FIFO 主題；帳務與分析都用 SQS FIFO 佇列',
    'SNS 標準主題；帳務與分析都用 SQS 標準佇列',
  ]}
  answer={0}>

**正解：A**

**SNS FIFO 主題** 會保留同一訊息群組的順序，並去除 5 分鐘內重複發布的訊息，再由 **SQS FIFO 佇列** 把這兩項保證延續到帳務。FIFO 主題也能送到 **標準佇列**，只是那一端不保證順序與不重複，對行銷分析沒有影響。

- **標準主題接 FIFO 佇列**：SQS FIFO 佇列不能訂閱標準主題，這個組合建立不起來。
- **兩端都用 FIFO 佇列**：順序與去重都做得到，但行銷分析就得放棄已經上線的標準佇列。
- **全部用標準類型**：標準主題與標準佇列只盡力維持順序，也可能重複送達，帳務會亂序或重複入帳。

官方文件：[SNS FIFO 主題](https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html)、[SQS FIFO 佇列](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues.html)

</Quiz>

<Quiz
  qnum={21}
  total={26}
  question="某感測資料平台的後端主機放在純 IPv6 的私有子網路，需要主動連到廠商的更新伺服器，對方也提供 IPv6 位址。資安規範要求，即使有人誤改 Security Group，網際網路上的主機仍不能主動連進來。團隊也不想自行維護任何轉送用的主機。哪個做法最合適？"
  options={[
    '在公有子網路架設 NAT 執行個體，並將 ::/0 指向它',
    '在公有子網路建立 NAT gateway，並將 ::/0 指向它',
    '在 VPC 附加 internet gateway，並將 ::/0 指向它',
    '建立 egress-only internet gateway，並將 ::/0 指向它',
  ]}
  answer={3}>

**正解：D**

IPv6 位址在全球都是唯一的，不需要位址轉換就能對外連線。**Egress-only internet gateway** 只允許由 VPC 內部主動建立的 IPv6 連線，外部主動發起的連線會被它擋下，與 Security Group 怎麼設定無關，而且由 AWS 代管。

- **NAT 執行個體**：它要由團隊自行修補、監控與處理故障，正是團隊不想維護的轉送主機。
- **NAT gateway**：它適合 IPv4 主機連外；對 IPv6 主機，它只能轉換後連到 IPv4 目的地（NAT64），不會轉送連往 IPv6 目的地的流量。
- **Internet gateway**：它雙向放行 IPv6 流量，阻擋連入要靠 Security Group 等其他設定；Security Group 一旦誤改，外部就可能主動連進來。

官方文件：[Egress-only internet gateway](https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html)、[NAT gateway 的 DNS64 與 NAT64](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-nat64-dns64.html)

</Quiz>

<Quiz
  qnum={22}
  total={26}
  question="某集團在同一個 Organizations 組織裡有 20 個部門帳號。每個帳號各有一個 VPC，裡面只跑幾台主機，卻都要占用一段 CIDR，公司可用的私有網段快要用完。公司希望大幅減少 VPC 的數量，但各部門仍在自己的帳號建立與管理資源，費用也記在自己的帳號。哪個做法最合適？"
  options={[
    '將資源都移到中央帳號的 VPC，並以 IAM 角色授權各部門',
    '建立 Transit Gateway，將各部門的 VPC 都連接上去',
    '以 AWS RAM 將中央 VPC 的子網路分享給各部門帳號',
    '以 PrivateLink 在中央 VPC 發布服務，供各部門的 VPC 連線',
  ]}
  answer={2}>

**正解：C**

**VPC 共享** 透過 **AWS RAM**，把一個 VPC 的子網路分享給同一組織的其他帳號。各部門直接在共享的子網路裡建立資源，不再需要自己的 VPC 與網段；資源仍屬於建立它的帳號，權限與費用也留在那裡，路由表與閘道則由中央帳號管理。

- **集中到單一帳號**：VPC 會變少，但資源與費用都落在中央帳號，各部門不再於自己的帳號建立資源。
- **Transit Gateway**：它能把 20 個 VPC 互相連通，但 VPC 的數量與占用的網段都沒有減少。
- **PrivateLink**：它讓其他 VPC 以私有方式使用單一服務，各部門的主機仍然需要自己的 VPC 與網段。

官方文件：[與其他帳號共享 VPC 子網路](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing.html)、[什麼是 AWS RAM](https://docs.aws.amazon.com/ram/latest/userguide/what-is.html)

</Quiz>

<Quiz
  qnum={23}
  total={26}
  question="某交易所的撮合系統放在一棟主機代管大樓，Direct Connect 據點就在同一棟大樓裡，目前以一條 10 Gbps 的專線連到 AWS。公司要求這條專線或 AWS 端的單一裝置故障時，連線要自動切換到備援；備援路徑的延遲必須同樣穩定，流量也不得經過網際網路。整棟大樓失效時，會改由另一個城市的機房接手，那裡已有自己的專線。公司不打算租用任何連到這棟大樓以外的電路。哪個做法最合適？"
  options={[
    '建立 Site-to-Site VPN，作為專線的備援路徑',
    '在現有據點加購一條專線，並與原專線組成 LAG',
    '在同一個據點建立第二條專線，接到另一台 AWS 裝置',
    '在另一個 Direct Connect 據點建立第二條專線',
  ]}
  answer={2}>

**正解：C**

第二條專線接在哪裡，取決於要撐過哪一種故障。這裡要處理的是專線或**單一 AWS 裝置**故障，所以在同一個據點把第二條專線接到**另一台 AWS 裝置**就夠了。兩條線路都在大樓內，延遲穩定，任何一條中斷時，BGP 會自動把流量改走另一條；整棟大樓失效則由另一個城市的機房接手。

- **Site-to-Site VPN**：它能自動切換，但流量會經過網際網路，延遲也不穩定。可以接受這兩點、又想降低備援費用時，適合使用它。
- **LAG**：它的成員都必須接在同一台 AWS 裝置上，那台裝置故障時會一起中斷。需要把多條專線當成一條使用時，適合使用它。
- **另一個據點的專線**：它能撐過整個據點失效，但要租用連到大樓以外的電路，公司不打算這樣做；大樓失效也已由另一個城市的機房處理。

官方文件：[什麼是 AWS Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html)、[在 Direct Connect 據點申請跨接線路](https://docs.aws.amazon.com/directconnect/latest/UserGuide/Colocation.html)

</Quiz>

<Quiz
  qnum={24}
  total={26}
  question="機房以 Site-to-Site VPN 連到 VPC B，VPC B 又與 VPC A 建立了對等連線。機房連得到 VPC B，VPC A 與 VPC B 也互通，但機房就是連不到 VPC A 的主機，而 Security Group 與 NACL 都已確認放行。公司預計每季新增一個 VPC，希望機房都能連到，又不必每次新建 VPN 連線。哪個做法最合適？"
  options={[
    '在機房、VPC A 與 VPC B 的路由表，補上彼此網段的路由',
    '建立 Transit Gateway，將 VPN 與各個 VPC 連接上去',
    '為 VPC A 建立虛擬私有閘道，再從機房連一條 VPN',
    '在對等連線的兩端，啟用私有 DNS 名稱解析',
  ]}
  answer={1}>

**正解：B**

對等連線 **不可遞移**：VPC B 的 VPN 只能服務 VPC B 自己，機房的流量不會經由對等連線轉送到 VPC A。**Transit Gateway** 是中樞，VPN 與各個 VPC 都接上去後就能互相轉送，日後新增的 VPC 只要再接上一次。

- **補上路由**：路由寫得再完整，對等連線也不會轉送來自 VPN 的流量，封包到了 VPC B 就過不去。
- **第二條 VPN**：機房能連到 VPC A，但日後每新增一個 VPC，就得再建一條 VPN 連線。
- **對等連線的 DNS 解析**：它只影響主機名稱能否解析成私有 IP；這裡是流量無法轉送，直接用 IP 也連不到。

官方文件：[VPC 對等連線的限制](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html)、[什麼是 Transit Gateway](https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html)

</Quiz>

<Quiz
  qnum={25}
  total={26}
  question="一家電視台剛開始使用 AWS，要在 3 週內把機房 NAS 上 90 TB 的歷史影片搬到 S3，搬完後 NAS 就會退役。經過測試，現有的對外網路可以全天撥出 1 Gbps 給這次搬移。團隊需要驗證搬過去的內容與來源一致，又不想自行撰寫傳輸與驗證程式。哪個做法最合適？"
  options={[
    '訂購 Snowball Edge 裝置，寫入資料後寄回匯入 S3',
    '申請 10 Gbps 的 Direct Connect 專線，再以 DataSync 傳到 S3',
    '在機房部署 S3 File Gateway，把影片複製到它的共用資料夾',
    '在機房部署 DataSync 代理程式，經現有網路傳到 S3',
  ]}
  answer={3}>

**正解：D**

90 TB 等於 720,000 Gb，以 1 Gbps 傳輸約需 **8.3 天**；就算只達到八成效率，也只要約 10.4 天，仍在 3 週之內。頻寬夠用，就不需要離線裝置或專線。**DataSync** 會負責傳輸，並在傳輸後比對來源與目的地的檢查碼。

- **Snowball Edge**：它自 2025 年 11 月起不再開放給新客戶，剛開始使用 AWS 的電視台無法訂購；以現有頻寬也用不到離線搬運。
- **新的 Direct Connect 專線**：新專線通常要好幾週才能開通，可能就超過期限；只搬一次，也不值得長期承租專線。
- **S3 File Gateway**：它適合地端程式長期以檔案介面使用 S3；這裡的 NAS 搬完就退役，複製與比對還得由團隊自己處理。

官方文件：[什麼是 AWS DataSync](https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html)、[DataSync 的資料驗證選項](https://docs.aws.amazon.com/datasync/latest/userguide/configure-data-verification-options.html)

</Quiz>

<Quiz
  qnum={26}
  total={26}
  question="某製造商同時進行兩項工作。第一，地端備份軟體目前把備份檔寫到一台老舊 NAS 的 NFS 共用資料夾，今後要改存到 S3；備份軟體只能更改寫入路徑，雲端的稽核程式則要能直接以 S3 物件讀取這些檔案。第二，要把 2 TB 的地端 Oracle 資料庫遷移到 Aurora PostgreSQL，結構描述已經轉換完成，切換時最多停機 15 分鐘。應採取哪兩項做法？（選兩項）"
  options={[
    '以 AWS DMS 完整載入，並持續複寫變更直到切換',
    '在機房部署 Storage Gateway 的 Tape Gateway',
    '在機房部署 Storage Gateway 的 S3 File Gateway',
    '在機房部署 Storage Gateway 的 Volume Gateway',
    '以 AWS DMS 在切換時段內執行一次完整載入',
  ]}
  answer={[0, 2]}>

**正解：A、C**

閘道類型要看 **備份軟體寫入的介面**：它寫的是 NFS 共用資料夾，**S3 File Gateway** 提供同樣的介面，而且一個檔案對應一個 S3 物件，稽核程式可以直接讀取。2 TB 的完整載入通常要好幾個小時，停機要壓在 15 分鐘內，就得由 DMS **持續複寫變更（CDC）**，切換時只剩最後一點差異。

- **Tape Gateway**：它模擬磁帶櫃，適合以磁帶為目標的備份軟體；這裡寫的是 NFS，虛擬磁帶也無法以 S3 物件直接讀取。
- **Volume Gateway**：它提供 iSCSI 區塊儲存，資料以磁碟區與快照的形式保存，稽核程式無法以 S3 物件讀取個別檔案。
- **只做完整載入**：載入期間資料庫必須停止寫入，而要在 15 分鐘內載完 2 TB，得有約 18 Gbps 的持續速度，實際上要好幾個小時。

官方文件：[Storage Gateway 的運作方式](https://docs.aws.amazon.com/storagegateway/latest/userguide/StorageGatewayConcepts.html)、[AWS DMS 的持續複寫（CDC）](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html)

</Quiz>

---

做完了嗎？回去複習 👉 [Domain 2 重點速記 / 閃卡](/saa/domain-2/flashcards)，或前往下一個領域 👉 [Domain 3：設計高效能的架構](/saa/domain-3/)。
