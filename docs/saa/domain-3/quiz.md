---
sidebar_position: 9
title: 原創練習題
---

# Domain 3 原創練習題（仿官方考題風格）

先自己點選答案，再按「**顯示答案與解析**」。本頁對齊 SAA-C03 官方題型：**情境式題幹**、選項皆為合理的 AWS 服務（誘答選項不會明顯錯誤），並刻意用「**最高效能／最低延遲／最少營運負擔／最具成本效益**」這類**限定詞**逼你比較取捨。包含**單選**與**複選（Choose TWO）**兩種題型。題目為**原創**內容（非真實考題）。

<QuizProgress />

<Quiz
  qnum={1}
  total={24}
  question="某測繪公司有兩種工作，都要在檔案上傳到 S3 後自動執行。影片轉檔處理的是 15 秒的空拍短片，每支約需 20 秒；影像縮圖處理的是大型衛星影像，每張約需 3 小時，而且無法拆成小步驟。上傳時間不固定，有時整天都沒有；團隊不想管理伺服器，也不想為閒置時段付費。哪個組合最合適？"
  options={[
    '影片轉檔與影像縮圖都用 EC2 Auto Scaling 群組',
    '影片轉檔用 ECS Fargate 任務，影像縮圖用 Lambda',
    '影片轉檔用 Lambda，影像縮圖用 ECS Fargate 任務',
    '影片轉檔用 Lambda，影像縮圖也用 Lambda',
  ]}
  answer={2}>

**正解：C**

關鍵是**單次執行時間**。一般的 **Lambda** 函式一次最多執行 30 分鐘，20 秒的轉檔由 S3 事件直接觸發即可，沒有檔案就沒有運算費用。縮圖要 3 小時，適合用 **Fargate** 執行 ECS 任務：S3 事件經由 EventBridge 啟動任務，跑完就停止計費，也沒有主機要維護。

- **EC2 Auto Scaling 群組**：兩種工作都跑得完，沒有工作時也能縮減到 0 台，但作業系統的更新與修補仍由團隊負責。
- **兩者對調**：20 秒的轉檔放在 Fargate 可行，但 3 小時的縮圖會因為超過 Lambda 的執行時間上限而中止。
- **都用 Lambda**：轉檔沒有問題，但縮圖需要 3 小時，還沒完成就會達到 Lambda 的執行時間上限。

官方文件：[Lambda 配額](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)、[在 Amazon ECS 使用 Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html)

</Quiz>

<Quiz
  qnum={2}
  total={24}
  question="一支封包分析程式已經容器化，必須全年不間斷執行。容器啟動之前，主機的 Linux 核心要先載入廠商提供的封包擷取模組。維運團隊沒有 Kubernetes 經驗，也不打算導入。哪個做法最合適？"
  options={[
    '以 Amazon ECS 執行容器，並使用 Fargate',
    '以 Amazon ECS 執行容器，並使用 EC2 執行個體',
    '以 Amazon EKS 執行容器，並使用 Fargate',
    '以 Lambda 執行容器映像檔，並設定佈建並行',
  ]}
  answer={1}>

**正解：B**

要控制**主機核心**，就得把容器放在自己管理的 **EC2 執行個體**上：以自訂 AMI 或啟動指令碼先載入模組，再由 ECS 放上容器，過程用不到 Kubernetes。代價是主機的修補與擴充由團隊負責；不需要控制主機時，改用 Fargate 會更省事。

- **ECS 搭配 Fargate**：省去維護主機的工作，但主機由 AWS 管理，團隊無法在上面載入自己的核心模組。
- **EKS 搭配 Fargate**：主機由 AWS 管理，無法載入核心模組；團隊還得導入 Kubernetes，與題目的條件不符。
- **Lambda 容器映像檔**：函式碰不到主機核心，單次執行也有時間上限，無法承載全年不間斷的程式。

官方文件：[Amazon ECS 的啟動類型](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html)

</Quiz>

<Quiz
  qnum={3}
  total={24}
  question="線上教育平台的十幾個無狀態 API 服務，目前跑在機房自建的 Kubernetes 上，部署設定都是 YAML 檔與 Helm chart。團隊要把這些服務搬到 AWS，希望沿用現有設定，不改寫成另一套格式；日後也不想再修補或擴充主機。應該如何部署？"
  options={[
    '以 Amazon ECS 部署，容器跑在 Fargate 上',
    '以 Amazon ECS 部署，容器跑在自管的 EC2 主機上',
    '以 Amazon EKS 部署，容器跑在 Fargate 上',
    '以 Amazon EKS 部署，容器跑在自管的 EC2 節點上',
  ]}
  answer={2}>

**正解：C**

**Amazon EKS** 提供標準的 Kubernetes API，現有的 YAML 檔與 Helm chart 可以沿用。容器交給 **Fargate** 執行後，底層主機由 AWS 準備與修補，容量也依各個工作負載配置，團隊不必再管理主機。

- **ECS 搭配 Fargate**：主機交給 AWS 維護，但 ECS 使用自己的任務定義，YAML 檔與 Helm chart 都要改寫。沒有 Kubernetes 設定要沿用時，它通常更簡單。
- **ECS 搭配自管主機**：設定要改寫成 ECS 的任務定義，主機的修補與擴充也仍由團隊負責。
- **EKS 搭配自管節點**：現有設定可以沿用，但節點的修補與擴充仍由團隊負責。

官方文件：[以 Fargate 執行 Amazon EKS 的容器](https://docs.aws.amazon.com/eks/latest/userguide/fargate.html)

</Quiz>

<Quiz
  qnum={4}
  total={24}
  question="氣象公司的觀測資料庫跑在單台採用 Nitro 系統的 EC2 執行個體上，資料量約 2 TB，執行個體的 EBS 效能上限足夠。尖峰需要 120,000 IOPS，讀寫延遲在 10 毫秒以內即可；執行個體停止後再啟動，資料必須還在。萬一磁碟區故障，團隊可以還原快照，再從原始檔重新匯入缺少的資料。哪個方案符合需求，而且儲存費用最低？"
  options={[
    '使用一顆 gp3 磁碟區，並把 IOPS 調到上限',
    '使用一顆 io2 磁碟區，並指定要佈建的 IOPS',
    '使用兩顆 IOPS 調到上限的 gp3，組成 RAID 0',
    '使用執行個體儲存，並每小時把資料備份到 S3',
  ]}
  answer={2}>

**正解：C**

單顆 gp3 最高 80,000 IOPS，兩顆組成 **RAID 0** 後，合計可達 160,000 IOPS，超過需要的 120,000。gp3 的延遲屬於個位數毫秒等級，符合 10 毫秒以內的要求，容量與 IOPS 的單價也都比 io2 低。代價是**任何一顆故障，整組資料都會遺失**；這裡可以還原快照再補匯資料，所以能夠接受。

- **一顆 gp3**：單價較低，但單顆最高只有 80,000 IOPS，約為尖峰需求的三分之二。
- **一顆 io2**：它最高可佈建 256,000 IOPS，效能也符合需求，但容量與 IOPS 的單價都較高，不是最省的方案。延遲要穩定低於 1 毫秒時，適合用它。
- **執行個體儲存**：IOPS 與延遲通常都能達標，但執行個體一停止，上面的資料就會消失，必須從備份還原。

官方文件：[EBS 磁碟區類型](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html)、[執行個體儲存](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html)

</Quiz>

<Quiz
  qnum={5}
  total={24}
  question="新聞網站的內容管理系統由 30 台 Linux EC2 組成，分散在三個 AZ。所有主機要透過一般檔案路徑，同時讀寫同一批檔案；任何一個 AZ 失效時，其餘主機仍要能存取全部檔案。檔案量難以預估，團隊不想事先指定容量。哪個儲存方案符合需求？"
  options={[
    '建立 FSx for Lustre 檔案系統，供所有主機掛載',
    '建立 EFS Regional 檔案系統，供所有主機掛載',
    '建立 io2 磁碟區，啟用 Multi-Attach 供主機掛載',
    '建立 EFS One Zone 檔案系統，供所有主機掛載',
  ]}
  answer={1}>

**正解：B**

**Amazon EFS** 可以讓多台 Linux 主機以 NFS 同時掛載同一份檔案，容量會隨檔案增減自動調整。**Regional** 類型把資料存放在多個 AZ，主機透過自己所在 AZ 的掛載目標存取，因此某個 AZ 失效時，其他 AZ 仍能讀寫。

- **FSx for Lustre**：每個檔案系統都位於單一 AZ，該 AZ 失效時所有主機都無法存取。它適合需要極高吞吐量的 HPC 與模型訓練。
- **io2 Multi-Attach**：一顆磁碟區最多只能掛到同一個 AZ 內的 16 台執行個體，容量也必須事先指定。
- **EFS One Zone**：掛載方式與自動擴展都符合需求，但資料只存放在一個 AZ，該 AZ 失效時，其餘主機就讀不到檔案。

官方文件：[EFS 檔案系統類型](https://docs.aws.amazon.com/efs/latest/ug/availability-durability.html)

</Quiz>

<Quiz
  qnum={6}
  total={24}
  question="歐洲與南美的車輛持續把行車資料檔上傳到東京 Region 的 S3 貯體。每個檔案約 200 KB，合計每秒約 8,000 個，全部寫入 uploads/ 這個前綴。車隊管理公司發現每個檔案都傳得很慢，還經常收到 503 Slow Down。哪兩項做法合起來最能改善？（選兩項）"
  options={[
    '啟用 S3 Transfer Acceleration，並從加速端點上傳',
    '改寫入多個前綴，每輛車的檔案使用各自的前綴',
    '改用分段上傳，並平行傳送每個檔案的各個分段',
    '設定跨 Region 複寫，把物件複寫到歐洲的貯體',
    '改寫入多個前綴，每一天的檔案使用各自的前綴',
  ]}
  answer={[0, 1]}>

**正解：A、B**

檔案傳得慢是因為**距離**：**Transfer Acceleration** 讓車輛先連到最近的邊緣節點，再經由 AWS 骨幹網路送到東京。503 則來自**單一前綴的請求率**：每個前綴每秒至少可處理 3,500 次寫入，8,000 ÷ 3,500 約為 2.3，流量至少要平均分散到 3 個前綴，每輛車使用各自的前綴就能做到。

- **分段上傳**：每個分段至少要 5 MB（最後一段除外），200 KB 的檔案切不開，每個檔案還會多出建立與完成的請求。它適合 100 MB 以上的大檔。
- **跨 Region 複寫**：物件要先寫入東京的貯體，之後才會複寫，上傳的距離與前綴的請求率都沒有改變。
- **依日期分前綴**：同一天的檔案仍然集中在同一個前綴，當下的請求率還是每秒 8,000 次，503 不會減少。

官方文件：[S3 效能最佳化設計模式](https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html)、[S3 Transfer Acceleration](https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html)

</Quiz>

<Quiz
  qnum={7}
  total={24}
  question="某藥廠的分子模擬會連續執行六週，由 400 個 Linux 運算節點平行讀寫同一個檔案系統，合計需要每秒 300 GB 的吞吐量。中間結果只存放在這個檔案系統，任何一台檔案伺服器故障時都不能遺失。哪個儲存方案最合適？"
  options={[
    '使用 FSx for Lustre，部署類型選 Persistent',
    '使用 FSx for Lustre，部署類型選 Scratch',
    '使用 Amazon EFS，吞吐量模式選 Elastic',
    '使用各節點的執行個體儲存，並每小時互相同步檔案',
  ]}
  answer={0}>

**正解：A**

**FSx for Lustre** 專為大量節點平行讀寫而設計，合計吞吐量可以達到每秒數百 GB 以上。**Persistent** 部署會在同一個 AZ 內複寫資料，檔案伺服器故障時會自動更換，適合執行數週、中間結果又不能遺失的工作。

- **Scratch 部署**：吞吐量足夠，但這種部署不會複寫資料，檔案伺服器故障時資料就會遺失。它適合短期、可以重新產生的資料。
- **Amazon EFS**：資料保存的條件沒有問題，但單一檔案系統的吞吐量上限遠低於每秒 300 GB。它適合一般的共享檔案。
- **執行個體儲存**：每個節點只看得到自己的磁碟，無法平行讀寫同一個檔案系統；節點停止時，上面的資料也會消失。

官方文件：[FSx for Lustre 的部署類型與儲存類別](https://docs.aws.amazon.com/fsx/latest/LustreGuide/using-fsx-lustre.html)

</Quiz>

<Quiz
  qnum={8}
  total={24}
  question="建築事務所要把檔案伺服器搬到 AWS。Linux 算圖主機只支援 NFS，Windows 工作站則以 SMB 開啟同一批專案檔，並沿用現有的 Active Directory 權限。團隊只想維護一份檔案，也不想自行管理檔案伺服器。應該選擇哪個方案？"
  options={[
    '建立 FSx for OpenZFS 檔案系統',
    '建立 Amazon EFS Regional 檔案系統',
    '建立 FSx for Windows File Server 檔案系統',
    '建立 FSx for NetApp ONTAP 檔案系統',
  ]}
  answer={3}>

**正解：D**

**FSx for NetApp ONTAP** 可以讓同一個磁碟區同時以 **NFS 與 SMB** 存取，並加入現有的 Active Directory。一份檔案就能同時服務 Linux 與 Windows，檔案伺服器則由 AWS 管理。

- **FSx for OpenZFS**：它以 NFS 提供檔案，不支援 SMB，Windows 工作站無法照原本的方式開啟檔案。
- **Amazon EFS**：它提供 NFS 給 Linux 掛載，但不支援 SMB，也不支援 Windows 用戶端。
- **FSx for Windows File Server**：它支援 SMB 與 Active Directory，但不提供 NFS，題目的 Linux 主機無法掛載。只有 SMB 用戶端時才適合。

官方文件：[存取 FSx for ONTAP 的資料：支援的用戶端與協定](https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/supported-fsx-clients.html)

</Quiz>

<Quiz
  qnum={9}
  total={24}
  question="手機遊戲公司要新建道具交易系統。每筆交易都要同時更新買家、賣家與道具的資料，而且必須全部成功或全部取消。客服與營運團隊會不斷提出新的查詢條件，把這三類資料交叉比對。尖峰約每秒 500 筆交易。哪個資料庫最合適？"
  options={[
    'Amazon Aurora，使用 MySQL 相容版本',
    'Amazon Redshift，搭配多節點叢集',
    'Amazon DynamoDB，搭配全域次要索引',
    'Amazon OpenSearch Service，搭配多個索引',
  ]}
  answer={0}>

**正解：A**

查詢條件會一直變動，又要交叉比對多種資料，適合用**關聯式資料庫**：SQL 可以隨時組合條件並 JOIN 多張資料表，同一筆交易的多個更新也能放進一個 **ACID 交易**。每秒 500 筆交易對 Aurora 來說並不高。

- **Redshift**：它適合掃描大量歷史資料做彙總分析，不適合每秒數百筆的小型交易寫入。
- **DynamoDB**：它支援多個項目的交易寫入，但沒有 JOIN，每出現一種新的查詢條件，就可能要新增索引或重新設計主鍵。適合查詢方式固定、以鍵取值的資料。
- **OpenSearch Service**：它適合全文搜尋與日誌分析，但無法保證多筆更新全部成功或全部取消。

官方文件：[選擇 AWS 資料庫服務](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/databases-on-aws-how-to-choose.html)

</Quiz>

<Quiz
  qnum={10}
  total={24}
  question="某預約平台的 RDS for PostgreSQL 是單一 AZ 的執行個體，尖峰時大量查詢讓 CPU 滿載。公司另外要求，資料庫所在的 AZ 失效時，寫入要在一分鐘內自動恢復。團隊希望以一種部署方式同時解決這兩件事。哪個做法最合適？"
  options={[
    '換成 CPU 更多的執行個體，查詢連到原端點',
    '改為 Multi-AZ 資料庫叢集，查詢連到讀取端點',
    '在另一個 AZ 建立唯讀複本，查詢連到該複本',
    '改為 Multi-AZ 執行個體部署，查詢連到待命端',
  ]}
  answer={1}>

**正解：B**

**Multi-AZ 資料庫叢集**有一個寫入者和兩個**可讀取的待命執行個體**，分布在三個 AZ。查詢連到讀取端點，就能減輕寫入者的負載；寫入者失效時，其中一個待命會自動接手，通常在 35 秒內完成。

- **更大的執行個體**：能暫時紓解 CPU，但資料庫仍只在一個 AZ，該 AZ 失效時無法自動恢復。
- **唯讀複本**：它能分擔查詢，但 RDS 不會自動把唯讀複本提升為主庫，AZ 失效時要人工處理。
- **Multi-AZ 執行個體部署**：AZ 失效時會自動切換，但這種部署的待命執行個體不接受連線，無法分擔查詢。

官方文件：[Multi-AZ 資料庫叢集部署](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html)

</Quiz>

<Quiz
  qnum={11}
  total={24}
  question="某票務公司以 Lambda 處理購票，每個執行環境都直接連到 Aurora MySQL 的寫入端點。開賣時有數千個函式並行執行，資料庫不斷回報連線數已滿，但 CPU 只有 30%。所有購票請求都要即時處理，公司也不想只為了連線數放大資料庫。哪個做法最合適？"
  options={[
    '換成更大的執行個體類別，函式維持直接連線',
    '為函式設定保留並行，上限低於資料庫連線數',
    '加入 RDS Proxy，函式改連到 Proxy 的端點',
    '新增 Aurora 複本，函式改連到讀取端點',
  ]}
  answer={2}>

**正解：C**

**RDS Proxy** 會維持一個通往資料庫的**連線集區**，讓大量短暫的 Lambda 連線共用少數的資料庫連線。這裡的瓶頸是連線數，不是運算能力；程式只要把連線位址改成 Proxy 的端點。

- **更大的執行個體類別**：連線上限會隨記憶體增加，但 CPU 本來就有餘裕，等於只為了連線數付更多錢，違反題目的條件。
- **保留並行**：它能壓低連線數，但超出上限的購票請求會被限流，無法即時處理。
- **Aurora 複本**：購票需要寫入，讀取端點只處理唯讀查詢，寫入端點的連線數不會因此減少。

官方文件：[以 RDS Proxy 管理 Aurora 的連線](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-proxy.html)

</Quiz>

<Quiz
  qnum={12}
  total={24}
  question="訂房網站把 Aurora 的房價快取在 ElastiCache：快取沒有資料時，網站查詢資料庫，再寫入快取並設定 1 小時的 TTL。旅館使用第三方的套裝軟體調整房價，這套軟體直接寫入 Aurora，無法修改，因此旅客常會看到舊價格。公司可以接受舊價格最多停留兩分鐘，資料庫也能承受更多查詢，開發團隊只能調整網站這一端。哪個做法最合適？"
  options={[
    '把快取項目的 TTL 縮短為 1 分鐘',
    '把 ElastiCache 換成 DAX 叢集',
    '為 ElastiCache 叢集的分片增加複本節點',
    '每次寫入資料庫時，同時更新快取中的項目',
  ]}
  answer={0}>

**正解：A**

房價由無法修改的套裝軟體寫入，價格改變時不會通知網站，最簡單的做法是讓**快取項目更快過期**。**TTL 縮短為 1 分鐘** 後，舊價格最多停留約 1 分鐘，在可以接受的兩分鐘之內；代價是資料庫的查詢變多，而它還有餘裕。

- **DAX**：它只能快取 DynamoDB 的資料，無法放在 Aurora 前面。
- **增加複本節點**：複本能分擔讀取量，但內容來自主節點；主節點上是舊價格，複本也會是舊價格。
- **寫入時更新快取**：這要由寫入資料庫的程式同時更新快取，而寫入房價的套裝軟體無法修改。能修改寫入端，又要求下一次查詢就看到新價格時，它最合適。

官方文件：[ElastiCache 的快取策略](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)

</Quiz>

<Quiz
  qnum={13}
  total={24}
  question="某社群 App 使用 ElastiCache 的 Valkey 引擎，已啟用叢集模式，目前有 1 個分片與 2 個複本。尖峰時主節點因大量寫入而 CPU 滿載，記憶體也用到 95%；複本的 CPU 只有 20%。現有資料都還在使用，不能淘汰。哪個擴充方式最有效？"
  options={[
    '啟用 Multi-AZ，並設定自動容錯移轉',
    '縮短所有項目的 TTL，並啟用 LRU 淘汰政策',
    '增加分片數量，並重新分配各分片的資料',
    '增加複本數量，並把讀取導向這些複本',
  ]}
  answer={2}>

**正解：C**

每個**分片**都有自己的主節點，各自負責一部分的鍵。**增加分片**後，寫入與資料會分散到更多主節點，CPU 與記憶體兩個瓶頸同時緩解；增加複本只能擴充讀取能力。

- **Multi-AZ**：它提高可用性，但不會增加寫入能力或記憶體容量。
- **TTL 與淘汰政策**：可以騰出記憶體，但會刪掉還在使用的資料，寫入造成的 CPU 負載也不會下降。
- **增加複本**：複本只能分擔讀取，而且每個複本都保存同一份資料；寫入仍集中在原本的主節點。

官方文件：[擴展啟用叢集模式的 Valkey 或 Redis OSS](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/scaling-redis-cluster-mode-enabled.html)

</Quiz>

<Quiz
  qnum={14}
  total={24}
  question="客服軟體公司提供聊天小工具，上千家客戶已經把 JS 與 CSS 的固定網址寫進自己的網頁，無法逐一請他們修改。檔案由 CloudFront 提供，在邊緣節點快取一天；瀏覽器每次使用前，都會向 CloudFront 確認檔案是否有更新。公司每月更新兩三次，每次都要盡快讓所有訪客用到新版，平時送到來源的請求也不能增加。哪個做法最合適？"
  options={[
    '停用 JS 與 CSS 在邊緣節點的快取，每次都向來源取得',
    '把 JS 與 CSS 在邊緣與瀏覽器的快取時間改為 5 分鐘',
    '每次部署都更換 JS 與 CSS 的檔名與 HTML 的引用',
    '每次部署後，都對 JS 與 CSS 的路徑建立快取失效',
  ]}
  answer={3}>

**正解：D**

網址寫在客戶的網頁裡，檔名不能更換，因此要讓**同一個網址**提供新內容。**快取失效（invalidation）** 會清除各邊緣節點上的舊檔，下一次請求就從來源取得新版；瀏覽器每次都會確認更新，也會跟著換新。每月只有兩三次更新，其他時間檔案仍快取一天，送到來源的請求不會增加。

- **停用邊緣快取**：訪客的每次請求都會送到來源，平時的請求量會大幅增加。
- **縮短快取時間**：各邊緣節點平時每隔 5 分鐘就要向來源確認一次，送到來源的請求會大幅增加；更新後，舊檔最多還會再用 5 分鐘。
- **更換檔名**：新檔名要寫進引用它的網頁，而這些網頁屬於上千家客戶，無法逐一修改。網站能自行更新 HTML 時，通常優先採用這種做法。

官方文件：[CloudFront 快取失效與版本化檔名](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html)

</Quiz>

<Quiz
  qnum={15}
  total={24}
  question="一款多人連線遊戲使用自訂的 UDP 協定，伺服器是同一個 Region 內的多台 EC2，玩家也都在這個 Region 所在的國家。合作網咖的防火牆只能放行固定 IP。團隊要把流量分散到各台伺服器，並以最低成本提供固定 IP。哪個做法最合適？"
  options={[
    '建立 ALB，並在前方加上 Global Accelerator',
    '建立 NLB，並為每個 AZ 指定一個 Elastic IP',
    '建立 NLB，並在前方加上 Global Accelerator',
    '建立 NLB，並在前方加上 CloudFront 散佈',
  ]}
  answer={1}>

**正解：B**

**NLB** 支援 UDP，並可以為每個 AZ 指定一個 **Elastic IP**，防火牆只要放行這幾個位址。玩家與伺服器在同一個國家，不需要全球加速，單用 NLB 的成本最低。

- **ALB 加 Global Accelerator**：固定 IP 沒有問題，但 ALB 只處理 HTTP、HTTPS 與 gRPC，無法接收自訂的 UDP 協定。
- **NLB 加 Global Accelerator**：它能提供固定 IP，也支援 UDP，但加速器要另外付費；玩家都在附近，用不到從各地就近進入 AWS 網路的好處。
- **NLB 加 CloudFront**：CloudFront 只處理 HTTP 類型的流量，無法轉送自訂的 UDP 協定。

官方文件：[Network Load Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html)、[什麼是 AWS Global Accelerator](https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html)

</Quiz>

<Quiz
  qnum={16}
  total={24}
  question="某物流公司在機房自建 Apache Kafka，十多個 Java 應用程式都用 Kafka 的用戶端函式庫收發包裹狀態事件。公司要把這套事件串流搬到 AWS，應用程式只能調整連線與驗證設定，不能改寫程式碼。流量在購物節會突然暴增數倍，團隊不想預估或調整叢集容量。哪個方案最合適？"
  options={[
    'Amazon MSK，使用 MSK Serverless 叢集',
    'Kinesis Data Streams，使用隨需模式',
    'Kinesis Data Streams，使用佈建模式',
    'Amazon MSK，使用 MSK Provisioned 叢集',
  ]}
  answer={0}>

**正解：A**

**Amazon MSK** 是受管的 Apache Kafka，現有的用戶端函式庫可以沿用，只要把連線位址與驗證方式改成新叢集的設定。**MSK Serverless** 會依流量自動調整運算與儲存容量，團隊不必選擇 broker 規格，也不必在購物節前預先擴充。

- **Kinesis 隨需模式**：容量會自動調整，但它使用自己的 API，不支援 Kafka 的用戶端函式庫，十多個應用程式都得改寫。沒有既有的 Kafka 程式時很適合。
- **Kinesis 佈建模式**：應用程式要改寫成 Kinesis 的 API，團隊還要自行估算並調整分片數量，兩項條件都不符合。
- **MSK Provisioned**：應用程式可以沿用，但 broker 的規格與數量要由團隊決定，購物節前也得自行擴充，與不想預估或調整容量的條件不符。

官方文件：[什麼是 Amazon MSK](https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html)

</Quiz>

<Quiz
  qnum={17}
  total={24}
  question="旅遊平台的 App 把點擊事件以 JSON 送出，經由 Amazon Data Firehose 每 5 分鐘寫入 S3 一次，再由分析師用 Athena 查詢。連線不穩時 App 會重送，同一筆事件可能相隔半小時出現在不同的檔案裡；每次查詢還要關聯 S3 上的行程資料，才看得到目的地。團隊希望查詢用的檔案已經去除重複、補上目的地，並採用欄式格式，資料晚兩小時也沒關係。哪個做法最合適？"
  options={[
    '在 Firehose 設定 Lambda 資料轉換，輸出 CSV 檔',
    '在 Firehose 啟用 GZIP 壓縮，輸出壓縮的 JSON 檔',
    '在 Firehose 啟用記錄格式轉換，輸出 Parquet 檔',
    '以 Glue 作業每小時轉換 S3 的 JSON，輸出 Parquet 檔',
  ]}
  answer={3}>

**正解：D**

去除重複要**比對多個檔案**，補上目的地要**關聯另一份資料**，**AWS Glue** 作業兩者都能處理。它每小時讀入新的 JSON，連同上個小時的事件比對重複，再關聯行程資料，寫成欄式的 Parquet。資料可以晚兩小時，所以每小時執行一次就來得及。

- **Lambda 轉成 CSV**：函式每次只收到一批記錄，看不到其他檔案裡的重複事件，而且 CSV 不是欄式格式。
- **GZIP 壓縮的 JSON**：它只會縮小檔案，重複的事件仍然存在，也沒有補上目的地，而且 JSON 不是欄式格式。
- **Firehose 記錄格式轉換**：它能把 JSON 直接寫成 Parquet，也不必寫程式，但它逐筆轉換格式，不會比對其他檔案裡的重複事件，也不能關聯行程資料。

官方文件：[什麼是 AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html)、[Firehose 記錄格式轉換](https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html)

</Quiz>

<Quiz
  qnum={18}
  total={24}
  question="歌唱比賽的投票 App 以 DynamoDB 存放資料。每一票各存成一個項目，分區鍵是觀眾 ID，票數由後台每分鐘統計一次。投票量隨節目內容起伏，無法預測；今晚每秒約有 6,000 票，超過資料表佈建的 4,000 個寫入單位。觀眾的手機也不斷讀取 4 位參賽者的簡介，每份每秒約 20,000 次，簡介幾乎不會變動。讀取與寫入都被節流，哪兩項做法合起來最能解決問題？（選兩項）"
  options={[
    '將簡介的讀取改為經由 DAX 叢集',
    '將投票的寫入改為經由 DAX 叢集',
    '將票數拆成多個項目，分區鍵加上隨機後綴',
    '將票數與簡介分別存放在兩張資料表',
    '將資料表由佈建容量改為隨需容量',
  ]}
  answer={[0, 4]}>

**正解：A、E**

投票已經依觀眾 ID 分散，被節流是因為**總容量不足**：每票 1 KB 以內要用 1 個寫入單位，每秒 6,000 票超過佈建的 4,000 個；改用隨需容量後，容量會跟著流量調整，不必預估。簡介則是**熱分區**：每份每秒 20,000 次的最終一致性讀取，在項目不超過 4 KB 時約需 10,000 個讀取單位，超過單一分區每秒 3,000 個的上限，所以由 **DAX** 從快取回應。

- **投票經由 DAX 寫入**：它採用寫穿（write-through），每一票仍會立即寫入 DynamoDB，需要的寫入單位沒有減少。
- **拆分票數項目**：每一票已經是獨立的項目，並依觀眾 ID 分散，票數每分鐘只統計一次，拆開票數不會減少每秒 6,000 次的寫入。大量寫入集中在同一個計數項目時，適合用它。
- **拆成兩張資料表**：容量可以分開管理，但仍要事先佈建，而投票量無法預測；每份簡介的讀取也仍集中在單一分區。

官方文件：[DynamoDB 分區鍵的設計與分區上限](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html)、[評估工作負載是否適合 DAX](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/evaluate-dax-suitability.html)

</Quiz>

<Quiz
  qnum={19}
  total={24}
  question="連鎖藥局的 RDS for MySQL 在早上尖峰因讀取過多而 CPU 滿載，負載主要來自兩類查詢。會員推薦依每位會員當下的條件計算，幾乎沒有兩次查詢相同，結果晚幾秒更新也無妨。業績報表則是 3,000 位店長在開店時，各自打開同一份前一天的彙總，每次計算約 8 秒，店長希望 1 秒內就能看到。哪兩項做法合起來最合適？（選兩項）"
  options={[
    '將會員推薦的查詢導向新增的唯讀複本',
    '將會員推薦的查詢導向 Multi-AZ 執行個體部署的待命',
    '將業績報表的結果存入 ElastiCache 快取',
    '將會員推薦的結果存入 ElastiCache 快取',
    '將業績報表的查詢導向新增的唯讀複本',
  ]}
  answer={[0, 2]}>

**正解：A、C**

先看**查詢結果能不能重複使用**。每位店長看到的業績報表都相同，內容也不會再變，只要計算一次並存入 **ElastiCache**，之後的讀取約 1 毫秒就能完成，主庫也不用重算 3,000 次。會員推薦幾乎每次都不同，快取很少命中，適合導向**唯讀複本**，以複本的運算能力分擔主庫的負載。

- **Multi-AZ 的待命**：這種部署的待命執行個體不接受連線，只在容錯移轉時接手，無法分擔查詢。需要可讀取的待命時，要改用 Multi-AZ 資料庫叢集。
- **快取會員推薦**：幾乎沒有兩次查詢相同，存入的結果很少再被用到，查詢仍會回到主庫計算。
- **以複本執行業績報表**：主庫的負載會下降，但複本仍要為每位店長各算一次，每次約 8 秒，達不到 1 秒內看到的要求。

官方文件：[RDS 唯讀複本](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)、[ElastiCache 快取策略](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)

</Quiz>

<Quiz
  qnum={20}
  total={24}
  question="車隊管理公司把車輛的遙測資料寫入 Kinesis Data Streams，串流採用佈建模式，目前有 5 個分片。車輛增加後，每秒約有 9,000 筆、每筆約 300 bytes，每筆各自成為一筆記錄，並平均分散在所有分片。寫入端開始收到 ProvisionedThroughputExceededException，兩個消費端程式的讀取則沒有延遲。哪個做法能解決問題？"
  options={[
    '將串流的分片數量由 5 個增加到 10 個',
    '改用 PutRecords，每次送出 500 筆記錄',
    '將消費端程式改用 enhanced fan-out 讀取',
    '將分區鍵改為隨機產生的字串',
  ]}
  answer={0}>

**正解：A**

每個分片每秒最多寫入 **1,000 筆記錄或 1 MB**，先達到哪一項就受限於哪一項。這裡的資料量是 9,000 × 300 bytes，約 2.7 MB/s，5 個分片足以容納；但依筆數計算，9,000 ÷ 1,000 = 9，至少需要 9 個分片。**增加到 10 個分片**後，每秒可以寫入 10,000 筆。

- **PutRecords 批次寫入**：批次寫入會減少請求次數，但上限是依記錄筆數計算，每秒仍有 9,000 筆記錄要寫入。
- **Enhanced fan-out**：它為每個消費端程式提供專屬的讀取吞吐量，但這裡的讀取沒有延遲，被節流的是寫入。
- **隨機的分區鍵**：它能解決資料集中在少數分片的問題，但這裡已經平均分散，每個分片每秒仍有 1,800 筆，超過 1,000 筆的上限。

官方文件：[Kinesis Data Streams 的配額與上限](https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html)

</Quiz>

<Quiz
  qnum={21}
  total={24}
  question="線上券商的 API 日誌寫入 CloudWatch Logs 並保留 30 天，每天凌晨再把前一天的日誌匯出到 S3，依日期分資料夾保存兩年。今天上午 10 點起，部分客戶無法下單；值班工程師要立刻統計 10 點以後各種錯誤代碼的次數，並找出受影響的帳戶。團隊不想維護叢集，也不想先把日誌載入其他地方。應該如何查詢？"
  options={[
    '將日誌載入 OpenSearch Service 網域後搜尋',
    '以 CloudWatch Logs Insights 查詢日誌群組',
    '將日誌載入 Redshift 叢集後執行 SQL 查詢',
    '在 Athena 定義資料表，以 SQL 查詢 S3 上的日誌',
  ]}
  answer={1}>

**正解：B**

今天的日誌要到明天凌晨才會匯出到 S3，目前只存在於 **CloudWatch Logs**。**CloudWatch Logs Insights** 直接查詢日誌群組，可以篩選 10 點以後的日誌、解析欄位，再依錯誤代碼計數，不必載入資料，也沒有叢集要維護。

- **OpenSearch Service**：日誌要先載入，網域也要持續運行與維護，兩個條件都不符合。它適合每天都要全文搜尋或即時監看的日誌。
- **Redshift 叢集**：日誌要先載入，無法立刻開始統計，叢集也要維護。它適合持續執行的大量複雜分析。
- **Athena 查詢 S3**：S3 上只有到昨天為止的日誌，查不到今天上午的錯誤。要查的日誌已經超過 30 天時，適合用它。

官方文件：[以 CloudWatch Logs Insights 分析日誌資料](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html)、[CloudWatch Logs 的日誌群組與保留期限](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html)

</Quiz>

<Quiz
  qnum={22}
  total={24}
  question="零售電商的訂單存放在 Aurora MySQL。商業智慧團隊要對近五年的訂單做多表彙總，在 Aurora 複本上試跑，一份報表就要 40 分鐘，目標是縮短到 1 分鐘左右。報表必須包含幾分鐘前的新訂單，團隊也不想建立或維護資料管線。哪個做法最合適？"
  options={[
    '以 Glue 作業每晚將訂單載入 Redshift，在 Redshift 執行報表',
    '以 DMS 任務持續將訂單複寫到 Redshift，在 Redshift 執行報表',
    '為 Aurora 增加多個複本，將報表分散到各個複本執行',
    '建立 Aurora 與 Redshift 的 zero-ETL 整合，在 Redshift 執行報表',
  ]}
  answer={3}>

**正解：D**

跨五年訂單的多表彙總屬於**分析型**工作（OLAP），適合採用**欄式儲存**與平行運算的 Redshift；Aurora 則是為一筆筆的交易而設計。**zero-ETL 整合**會自動把 Aurora 的新資料與變更近即時複寫到 Redshift，團隊不必自行建立載入或複寫作業。

- **每晚以 Glue 載入**：Redshift 適合這類彙總，但每晚載入會讓資料最多落後一天，報表看不到幾分鐘前的新訂單；載入作業也要由團隊維護。
- **以 DMS 持續複寫**：新訂單可以持續送到 Redshift，但複寫任務要由團隊建立、監控與調整，等於維護一條資料管線。
- **增加 Aurora 複本**：這能同時執行更多報表，但單一報表仍在一個複本上逐列掃描，還是需要約 40 分鐘。

官方文件：[Aurora 與 Redshift 的 zero-ETL 整合：資料篩選](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/zero-etl.filtering.html)、[Amazon Redshift 管理指南](https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html)

</Quiz>

<Quiz
  qnum={23}
  total={24}
  question="每天凌晨 1 點，醫學檢驗所用 AWS Glue 作業讀取 S3 上前一天日期資料夾裡的 JSON 檢驗結果，轉成 Parquet 後寫入另一個貯體，醫師早上 6 點開始查詢。併購多家分院後，每天的檔案增加為 8 倍，作業由 1 小時拉長到 8 小時，醫師開始查詢時還沒有完成。執行指標顯示作業的運算資源從頭到尾都滿載，這些檔案也能平行處理。哪個做法最能讓資料在 6 點前備妥？"
  options={[
    '將 Glue 作業改用 Flex 執行類別',
    '為 Glue 作業啟用作業書籤功能',
    '為 Glue 作業增加 worker 的數量',
    '加入 Glue 爬蟲程式，只掃描新增的資料夾',
  ]}
  answer={2}>

**正解：C**

作業每次只讀取一天份的資料夾，沒有重讀舊檔案；時間變長，是因為**每天的資料量變成 8 倍**，而現有的 worker 已經滿載。檔案可以平行處理，**增加 worker** 就能分攤工作：凌晨 1 點到早上 6 點有 5 小時，worker 加倍後，8 小時的作業約 4 小時就能完成。

- **Flex 執行類別**：它的單價較低，但使用閒置容量，開始與完成的時間不固定，無法保證在 6 點前完成。它適合不趕時間的作業。
- **作業書籤**：它讓作業略過已經處理過的檔案，但這個作業每次原本就只讀取一天份的資料夾，要讀的檔案不會減少。作業每次都重讀全部舊檔案時，適合用它。
- **Glue 爬蟲程式**：它會更新資料目錄中的資料表與分區，但不會加快作業的轉換速度。

官方文件：[設定 AWS Glue 作業的屬性](https://docs.aws.amazon.com/glue/latest/dg/add-job.html)、[以作業書籤追蹤已處理的資料](https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html)

</Quiz>

<Quiz
  qnum={24}
  total={24}
  question="連鎖超商用 Amazon Quick Sight 製作了兩個儀表板，銷售資料都持續寫入同一個 Redshift 叢集。主管儀表板只有 5 位主管使用，必須看得到最近一分鐘的銷售。店長儀表板顯示前一天的業績，每天早上 8 點有 2,000 位店長同時打開，目前要等 20 秒以上，Redshift 也跟著變慢。兩個儀表板的資料集應如何設定？"
  options={[
    '主管儀表板匯入 SPICE，店長儀表板使用直接查詢',
    '主管儀表板與店長儀表板都匯入 SPICE',
    '主管儀表板與店長儀表板都使用直接查詢',
    '主管儀表板使用直接查詢，店長儀表板匯入 SPICE',
  ]}
  answer={3}>

**正解：D**

**SPICE** 是 Quick Sight 的記憶體內引擎，資料匯入後，打開儀表板就不必再查詢來源。店長看的是昨天的業績，每天早上 8 點前重新整理一次即可，2,000 人同時打開也不會增加 Redshift 的負載。主管要看到最近一分鐘的銷售，就要用**直接查詢**，每次載入都向 Redshift 取得最新資料；使用者只有 5 位，增加的查詢很少。

- **兩者對調**：SPICE 的排程重新整理最快每 15 分鐘一次，主管看不到最近一分鐘的銷售；2,000 位店長同時直接查詢，也會繼續拖慢 Redshift。
- **都匯入 SPICE**：店長的部分沒有問題，但主管的資料只會在重新整理時更新，排程最快每 15 分鐘一次，看不到最近一分鐘的銷售。
- **都用直接查詢**：主管的部分沒有問題，但每位店長打開儀表板都會向 Redshift 送出查詢，等待時間與叢集的負載都不會改善。

官方文件：[重新整理 SPICE 資料](https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html)

</Quiz>

---

做完了嗎？回去複習 👉 [Domain 3 重點速記 / 閃卡](/saa/domain-3/flashcards)，或前往下一個領域 👉 [Domain 4：設計成本最佳化的架構](/saa/domain-4/)。
