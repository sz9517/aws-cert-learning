---
sidebar_position: 8
title: CLF 綜合模擬考（65 題）
---

# CLF 綜合模擬考（65 題）

本頁是一份仿官方 CLF-C02 風格的綜合模擬考，共 **65 題**，依官方四大領域權重配題：雲端概念、安全與合規、技術與服務、帳務定價與支援。按上方「**開始作答**」開始計時（約 90 分鐘），全部做完後按「**交卷**」即顯示分數與各領域答對率；含少數**複選（Choose TWO）**題，其餘為單選。所有題目皆為**原創**仿風格內容，非真實考題。

<ExamMode time={90} pass={70} domains={[
  {name: '雲端概念', from: 1, to: 16},
  {name: '安全與合規', from: 17, to: 35},
  {name: '技術與服務', from: 36, to: 57},
  {name: '帳務、定價與支援', from: 58, to: 65},
]}>

## 第一部分　雲端概念

<Quiz
  qnum={1}
  total={65}
  question="一項新服務只打算試營運三個月，之後可能收掉。財務長要求運算費用完全隨用量變動，不做任何長期承諾；服務執行期間，運算資源也不能被 AWS 收回。最適合的 EC2 購買方式是？"
  options={[
    '預留執行個體',
    'Savings Plans',
    'Spot 執行個體',
    '隨需執行個體',
  ]}
  answer={3}>

**正解：D**

**隨需執行個體**沒有長期承諾，執行多久就付多久的運算費用，停用之後就不再產生運算費用。這筆支出因此是**變動支出**，不是固定支出。

- **預留執行個體**：這種方式要承諾一年或三年。服務三個月後收掉，合約期間的費用仍然存在，等於一筆固定支出。
- **Savings Plans**：這種方式以一年或三年的每小時消費承諾換取較低的單價，不符合不做長期承諾的要求。
- **Spot 執行個體**：這種方式不需要承諾，單價也低，但 AWS 需要容量時會收回執行個體，不符合執行期間不能被收回的要求。

官方文件：[Amazon EC2 計費與購買選項](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html)

</Quiz>

<Quiz
  qnum={2}
  total={65}
  question="一家出版社把自行維護的 MySQL 主機換成 Amazon RDS for MySQL，應用程式只改了連線位址。這屬於哪一種遷移策略？"
  options={[
    '重新購買（Repurchase）',
    '重新託管（Rehost）',
    '重構（Refactor）',
    '重新平台化（Replatform）',
  ]}
  answer={3}>

**正解：D**

應用程式的核心架構不變，只在搬遷時換用受管服務，就是**重新平台化（Replatform）**。團隊沒有改寫程式，就把修補與備份這類例行工作交給了 AWS。

- **重新購買（Repurchase）**：這種策略會換成另一套產品，通常是 SaaS。出版社仍然使用 MySQL 與自己的應用程式。
- **重新託管（Rehost）**：這種策略把原本的主機照原樣搬到 EC2，之後仍由出版社維護資料庫主機。題目中的資料庫已經改用受管服務。
- **重構（Refactor）**：這種策略會改寫應用程式的架構，例如拆成多個雲端原生元件。題目中的應用程式只改了連線位址。

官方文件：[關於遷移策略（AWS Prescriptive Guidance）](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)、[什麼是 Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html)

</Quiz>

<Quiz
  qnum={3}
  total={65}
  question="一套舊的報表程式只能在單一主機上執行，無法拆到多台同時處理。每到月底資料量大增，它所在的 EC2 執行個體就會記憶體不足。最適合的做法是？"
  options={[
    '把執行個體分散到兩個可用區',
    '改用規格更大的執行個體類型',
    '用 Auto Scaling 增加執行個體數量',
    '改用容量更大的 EBS 磁碟區',
  ]}
  answer={1}>

**正解：B**

程式無法分散到多台主機，所以要讓單一主機的規格變大，取得更多記憶體，這叫**垂直擴展**。在 AWS 上可以停止執行個體、換成較大的類型再啟動，月底過後也能換回來。

- **分散到兩個可用區**：這樣提高的是可用性。每台執行個體的記憶體還是一樣大，程式也無法分散到兩台。
- **Auto Scaling 增加數量**：它會增加主機的數量，也就是水平擴展。這套程式只能在單一主機上執行，用不到多出來的執行個體。
- **更大的 EBS 磁碟區**：這樣增加的是磁碟空間，但這台執行個體缺的是記憶體。

官方文件：[變更執行個體類型](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-resize.html)

</Quiz>

<Quiz
  qnum={4}
  total={65}
  question="一套系統的使用者幾乎都在台灣，延遲越低越好，法規也不限制資料地點。實測延遲由低到高是台北、東京、新加坡、維吉尼亞北部。團隊必須使用的一項 AWS 服務，台北 Region 還沒有提供，另外三個 Region 都有。應該選哪個 Region？"
  options={[
    '美國東部（維吉尼亞北部）',
    '亞太地區（東京）',
    '亞太地區（台北）',
    '亞太地區（新加坡）',
  ]}
  answer={1}>

**正解：B**

選擇 Region 時，要先確認**必要的服務是否提供**，再比較延遲。台北還沒有這項服務，在有提供的三個 Region 之中，東京的延遲最低。

- **美國東部（維吉尼亞北部）**：這個 Region 有團隊需要的服務，但在四個 Region 之中延遲最高。
- **亞太地區（台北）**：這個 Region 的延遲最低，但還沒有提供團隊必須使用的服務。
- **亞太地區（新加坡）**：這個 Region 有團隊需要的服務，但實測延遲比東京高。

官方文件：[AWS Region 一覽](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html)

</Quiz>

<Quiz
  qnum={5}
  total={65}
  question="一個網站的圖片放在東京 Region 的 S3 貯體，並透過 Amazon CloudFront 提供。巴黎的第一位訪客打開首頁時，圖片載入較慢；幾分鐘後，當地其他訪客打開同一頁就快很多。最可能的原因是？"
  options={[
    '圖片已經快取在巴黎附近的邊緣節點',
    '網域已經由 DNS 指向巴黎 Region',
    '網站已經在巴黎 Region 啟動主機',
    '圖片已經複寫到巴黎 Region 的貯體',
  ]}
  answer={0}>

**正解：A**

CloudFront 第一次收到某張圖片的請求時，會向東京的貯體取得圖片，並在**邊緣節點**留下快取。之後附近的訪客直接從邊緣節點取得圖片，不必再等它從東京傳來。

- **DNS 指向巴黎 Region**：題目中的圖片只存放在東京，巴黎 Region 沒有可以指向的資源。
- **在巴黎 Region 啟動主機**：圖片由 CloudFront 從 S3 取得，不是由主機提供，而且訪客瀏覽網頁不會在另一個 Region 啟動主機。
- **複寫到巴黎 Region**：複寫到另一個 Region 的貯體需要事先設定規則，訪客瀏覽網頁不會觸發複寫。

官方文件：[什麼是 Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)

</Quiz>

<Quiz
  qnum={6}
  total={65}
  question="為了把手機遊戲推到歐洲與南美，開發團隊沿用現有的設定，當天就在兩地的 Region 各部署好一套系統，兩邊的玩家都連到較近的伺服器。這最能代表雲端的哪一項優勢？"
  options={[
    '不必預先猜測所需的容量',
    '以變動支出取代固定支出',
    '享有大規模經濟帶來的低單價',
    '幾分鐘內部署到全球',
  ]}
  answer={3}>

**正解：D**

不必先在當地蓋機房，也能很快在世界各地的 Region 部署系統，這是**幾分鐘內部署到全球**的優勢。玩家連到較近的 Region，延遲也較低。

- **不必猜測容量**：這說的是資源數量可以隨需求調整，題目沒有談到用量難以預估。
- **以變動支出取代固定支出**：這說的是費用隨用量增減，不必先買設備。題目沒有談到付款方式。
- **大規模經濟**：這說的是 AWS 匯集大量客戶的用量而能降低單價，題目沒有談到價格。

官方文件：[雲端運算的六大優勢](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

</Quiz>

<Quiz
  qnum={7}
  total={65}
  question="手機銀行的前端已經搬到 AWS，核心帳務主機則依銀行的政策留在自家機房。每筆交易都會透過專線，在兩邊之間即時交換資料。這屬於哪一種部署模型？"
  options={[
    '地端部署（On-premises）',
    '雲端部署（Cloud）',
    '混合部署（Hybrid）',
    '多雲部署（Multicloud）',
  ]}
  answer={2}>

**正解：C**

一部分系統在 AWS，一部分留在自家機房，兩邊相連並一起運作，就是**混合部署**。

- **地端部署（On-premises）**：這種模型的所有系統都在自家機房執行，但手機銀行的前端已經在 AWS。
- **雲端部署（Cloud）**：這種模型的所有系統都在雲端執行，但核心帳務主機仍在銀行的機房。
- **多雲部署（Multicloud）**：這種模型使用兩家以上的雲端供應商，題目中的雲端只有 AWS。

官方文件：[什麼是 AWS Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html)

</Quiz>

<Quiz
  qnum={8}
  total={65}
  question="過去，售票公司的工程師申請一台測試主機要等六週；現在他們自己操作，幾分鐘就開好了。開賣當天的人潮無法預估，但系統會依實際流量自動增減資源。這段描述對應雲端的哪些優勢？（選兩項）"
  options={[
    '不必預先猜測所需的容量',
    '享有大規模經濟帶來的低單價',
    '幾分鐘內部署到全球',
    '提升速度與敏捷性',
    '不必再花錢維護資料中心',
  ]}
  answer={[0, 3]}>

**正解：A、D**

幾分鐘就取得主機，工程師可以更快開始測試，這是**速度與敏捷性**。人潮無法預估時，資源仍會自動增減，這是**不必預先猜測容量**。

- **大規模經濟**：這說的是 AWS 客戶眾多，因此能降低單價。題目沒有談到價格。
- **幾分鐘內部署到全球**：這說的是在世界各地的 Region 快速上線。題目只說主機開得快，沒有提到地理位置。
- **不必維護資料中心**：這說的是省下電力、空調與硬體維護的花費，題目沒有談到這些工作。

官方文件：[雲端運算的六大優勢](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

</Quiz>

<Quiz
  qnum={9}
  total={65}
  question="一家設計公司向主機商租用兩台伺服器。設備放在業者的機房並由業者維護，公司透過網路使用，每月付固定租金。想多加一台時，要重新簽約並等三週。和雲端運算相比，這種方式最缺少哪一項特性？"
  options={[
    '不必自行買斷伺服器',
    '隨時取得或釋出資源',
    '由供應商維護實體設備',
    '透過網路使用運算資源',
  ]}
  answer={1}>

**正解：B**

雲端運算是透過網路**隨需取得** IT 資源，並依用量付費。這家公司多加一台伺服器就要重新簽約並等三週，無法在需要時馬上取得資源。

- **不必買斷伺服器**：這兩台伺服器是租來的，公司本來就沒有買斷設備。
- **由供應商維護設備**：設備已經放在業者的機房，並由業者維護。
- **透過網路使用**：公司已經透過網路使用這兩台伺服器，並不缺少這項特性。

官方文件：[雲端運算的六大優勢](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

</Quiz>

<Quiz
  qnum={10}
  total={65}
  question="每次產品展示前，業務團隊都要在 AWS 上建立同一組網路、伺服器、負載平衡器與佇列。展示結束後，要能把整組資源一次刪除，不必逐項尋找。最適合用哪項服務來建立與管理這組資源？"
  options={[
    'AWS Systems Manager',
    'AWS Config',
    'AWS CloudFormation',
    'Amazon EC2 Auto Scaling',
  ]}
  answer={2}>

**正解：C**

**CloudFormation** 依照範本建立整組資源，並把它們放在同一個**堆疊（stack）** 裡管理。展示結束後刪除堆疊，裡面的資源預設會一併刪除。

- **AWS Systems Manager**：這項服務主要用來管理已經存在的伺服器，例如執行指令與安裝修補，不是用來建立網路與佇列。
- **AWS Config**：這項服務記錄資源的設定並檢查是否符合規則，不負責建立或刪除整組資源。
- **Amazon EC2 Auto Scaling**：這項服務依需求增減 EC2 執行個體，不會建立網路、負載平衡器與佇列。

官方文件：[使用堆疊管理 AWS 資源](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html)、[刪除堆疊](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html)

</Quiz>

<Quiz
  qnum={11}
  total={65}
  question="一家活動公司自己開發了報名系統，打算搬到雲端。團隊會繼續修改程式，但不想再處理作業系統與執行環境的更新。哪一種雲端服務模型最適合？"
  options={[
    '桌面即服務（DaaS）',
    '平台即服務（PaaS）',
    '軟體即服務（SaaS）',
    '基礎設施即服務（IaaS）',
  ]}
  answer={1}>

**正解：B**

團隊只負責自己的程式，底層的作業系統與執行環境由供應商維護，就是**平台即服務（PaaS）**。

- **桌面即服務（DaaS）**：這種模型提供員工使用的雲端桌面，不是用來執行報名系統。
- **軟體即服務（SaaS）**：這種模型提供廠商做好的現成軟體，不能用來執行團隊自己開發並持續修改的系統。
- **基礎設施即服務（IaaS）**：這種模型提供虛擬伺服器等基礎資源，作業系統與執行環境仍要由團隊自己更新。

官方文件：[什麼是 AWS Elastic Beanstalk（PaaS 的例子）](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html)

</Quiz>

<Quiz
  qnum={12}
  total={65}
  question="自行架設的客戶管理系統已經老舊，一家貿易公司決定不搬這套軟體，改為訂閱另一家廠商的線上客戶管理服務，再把客戶資料匯入。這屬於哪一種遷移策略？"
  options={[
    '重新購買（Repurchase）',
    '重新託管（Rehost）',
    '重新平台化（Replatform）',
    '淘汰（Retire）',
  ]}
  answer={0}>

**正解：A**

放棄原本的軟體，改用另一套產品，就是**重新購買（Repurchase）**。新的產品常常是 **SaaS**，軟體更新與伺服器都由廠商負責。

- **重新託管（Rehost）**：這種策略把原本的系統照原樣搬到雲端主機，但公司決定不搬這套軟體。
- **重新平台化（Replatform）**：這種策略會保留原本的應用程式，只把部分元件換成受管服務。公司已經不再使用原本的軟體。
- **淘汰（Retire）**：這種策略適合不再需要的系統。公司仍然需要客戶管理功能，只是改由新的服務提供。

官方文件：[關於遷移策略（AWS Prescriptive Guidance）](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)

</Quiz>

<Quiz
  qnum={13}
  total={65}
  question="團隊用 AWS Well-Architected Framework 檢視影片轉檔系統，決定把一般用途的執行個體換成配備 GPU 的類型。處理時間從 40 分鐘縮短到 5 分鐘，每支影片的費用維持不變。這項改進最符合哪一個支柱？"
  options={[
    '可靠性',
    '卓越營運',
    '效能效率',
    '成本最佳化',
  ]}
  answer={2}>

**正解：C**

為工作負載選用更合適的資源類型，在花費不變的情況下更快完成工作，屬於**效能效率**支柱。

- **可靠性**：這個支柱的重點是讓系統正確運作並能從故障中復原，題目沒有提到故障。
- **卓越營運**：這個支柱的重點是營運流程，例如自動化部署、監控與事後檢討。這裡改變的是運算資源的類型。
- **成本最佳化**：這個支柱的重點是避免不必要的花費，但每支影片的費用沒有改變。

官方文件：[AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)

</Quiz>

<Quiz
  qnum={14}
  total={65}
  question="公司的人資系統已經分散在東京 Region 的三個可用區。新的規定要求：就算整個東京 Region 都無法使用，也要能在兩天內恢復服務。公司希望平時增加的費用越低越好。最適合的做法是？"
  options={[
    '把系統分散到更多的可用區',
    '為主要資料庫啟用 Multi-AZ 部署',
    '在另一個 Region 同時執行相同系統',
    '定期把備份複製到另一個 Region',
  ]}
  answer={3}>

**正解：D**

可用區彼此獨立，但都屬於同一個 Region，所以要在**整個 Region** 無法使用時恢復服務，備份必須放在**另一個 Region**。規定允許兩天的恢復時間，因此平時只保存備份、需要時再重建系統，費用最低。

- **更多可用區**：它能承受單一可用區故障，但這些可用區都在東京 Region，整個 Region 無法使用時都會受到影響。
- **資料庫 Multi-AZ 部署**：它的待命資料庫位於同一個 Region 的另一個可用區，東京 Region 無法使用時也不能接手。
- **另一個 Region 的相同系統**：它能很快接手，但公司平時就要為第二套系統付費。規定允許兩天的恢復時間，不需要這麼快。

官方文件：[雲端的災難復原選項](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)

</Quiz>

<Quiz
  qnum={15}
  total={65}
  question="一間小工作室的 AWS 帳戶已經用了三年，每月用量很少，也沒有簽任何用量承諾。即使如此，使用 AWS 仍比自己買設備便宜，單價過去幾年還調降過。最能解釋這個現象的是？"
  options={[
    'AWS 提供新帳戶抵用金',
    'AWS 依承諾年限給予折扣',
    'AWS 依帳戶用量給予級距折扣',
    'AWS 匯集大量客戶的用量',
  ]}
  answer={3}>

**正解：D**

AWS 匯集大量客戶的用量，採購與營運的單位成本較低，也能反映在價格上。這就是**大規模經濟**，用量小、沒有承諾的客戶也能受惠。

- **新帳戶抵用金**：這是提供給新帳戶試用的額度，但這個帳戶已經用了三年。
- **依承諾年限的折扣**：Savings Plans 與預留執行個體都要承諾一年或三年，這間工作室沒有簽任何承諾。
- **依用量的級距折扣**：用量很大的帳戶可以進入單價較低的級距，但這間工作室的用量很少。

官方文件：[雲端運算的六大優勢](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)、[AWS 雲端經濟](https://aws.amazon.com/economics/)

</Quiz>

<Quiz
  qnum={16}
  total={65}
  question="一個團隊有兩項需求：Java 應用程式在執行時，要把報表存到 Amazon S3；公司伺服器上的排程腳本，要在每天下班後停止 EC2 執行個體。最適合使用哪兩種方式來存取 AWS？（選兩項）"
  options={[
    'AWS SDK',
    'AWS Management Console',
    'AWS CloudFormation',
    'AWS CloudShell',
    'AWS CLI',
  ]}
  answer={[0, 4]}>

**正解：A、E**

**AWS SDK** 讓 Java 等語言寫成的程式直接呼叫 AWS 服務。**AWS CLI** 讓腳本以指令操作 AWS，適合放進伺服器的排程。兩者都是以程式存取 AWS 的方式。

- **AWS Management Console**：它是由人操作的網頁介面，應用程式與排程腳本無法直接使用。
- **AWS CloudFormation**：它依照範本建立與更新整組資源，不是用來在程式執行時存檔，也不是用來每天停止執行個體。
- **AWS CloudShell**：它是在瀏覽器中開啟的互動式終端機，不能用來執行公司伺服器上的排程腳本。

官方文件：[什麼是 AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html)、[AWS SDK 與工具的驗證與存取](https://docs.aws.amazon.com/sdkref/latest/guide/access.html)

</Quiz>

## 第二部分　安全與合規

<Quiz
  qnum={17}
  total={65}
  question="準備稽核文件時，一家公司把控制措施分成三類：由 AWS 負責、由公司負責，以及雙方在各自的範圍內都要執行。依照責任共擔模型，哪一項屬於第三類？"
  options={[
    '員工的資安意識訓練',
    'IAM 使用者的權限指派',
    '資料中心的門禁管理',
    '公司資料的分級管理',
  ]}
  answer={0}>

**正解：A**

這類控制稱為**共同控制（shared controls）**：AWS 訓練自己的員工，客戶也要訓練自己的員工。修補管理也屬於這一類，AWS 修補基礎設施，客戶修補自己的客體作業系統。

- **IAM 權限指派**：AWS 提供 IAM 這項功能，要給誰哪些權限則由公司決定並負責。
- **資料中心門禁**：AWS 資料中心的實體與環境控制完全由 AWS 負責，公司不需要自己執行。
- **公司資料分級**：資料屬於公司，哪些內容算機密由公司自己決定，因此由公司負責。

官方文件：[AWS 責任共擔模型](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={18}
  total={65}
  question="一家公司剛建立一個新的 S3 貯體，所有設定都保留預設值，準備存放客戶的合約檔案。依照責任共擔模型，哪一項保護工作仍然要由公司自己完成？"
  options={[
    '封鎖貯體的公開存取',
    '為貯體啟用伺服器端加密',
    '把檔案複寫到多個可用區',
    '設定哪些員工能讀取檔案',
  ]}
  answer={3}>

**正解：D**

新貯體預設會加密物件並封鎖公開存取，資料也會存放在多個可用區。至於誰能使用這些檔案，AWS 無法代為決定，所以**存取權限**仍由**客戶負責**設定。

- **封鎖公開存取**：新貯體的封鎖公開存取設定預設就是開啟的。
- **啟用伺服器端加密**：新貯體預設就會以 SSE-S3 加密存入的物件，公司不必再啟用。
- **複寫到多個可用區**：預設的 S3 Standard 儲存類別本來就把資料存放在多個可用區。

官方文件：[AWS 責任共擔模型](https://aws.amazon.com/compliance/shared-responsibility-model/)、[S3 貯體的預設加密](https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html)

</Quiz>

<Quiz
  qnum={19}
  total={65}
  question="一家小公司只有一個 AWS 帳戶，也只有一位 IAM 管理員。她整理權限時，不小心移除了自己的管理員政策，現在沒有任何 IAM 身分能修改權限。公司應該怎麼處理？"
  options={[
    '以 root 使用者登入處理',
    '建立新的 IAM 管理員',
    '開立 AWS Support 案件',
    '改用存取金鑰與 AWS CLI',
  ]}
  answer={0}>

**正解：A**

**root 使用者**對帳戶有完整的存取權，不受 IAM 政策限制，可以把管理員政策重新附加給她。日常工作不該使用 root 使用者，但這是**必須由它完成**的少數工作之一。

- **新的 IAM 管理員**：建立使用者並授權也需要 IAM 權限，現在沒有任何 IAM 身分有這個權限。
- **AWS Support 案件**：帳戶內的 IAM 權限由客戶自己管理。公司可以自行恢復權限，不必等待支援案件。
- **存取金鑰與 AWS CLI**：她的存取金鑰代表同一位 IAM 使用者，權限和登入主控台時相同，因此也無法修改政策。

官方文件：[AWS 帳戶 root 使用者](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html)

</Quiz>

<Quiz
  qnum={20}
  total={65}
  question="一位外包分析師每週要從某個 S3 貯體下載銷售資料，整理後再把報表存回同一個貯體。依照最小權限原則，應該給他哪一種權限？"
  options={[
    '該貯體的讀取權限',
    '所有貯體的讀取權限',
    '該貯體的讀取與寫入權限',
    '所有貯體的讀取與寫入權限',
  ]}
  answer={2}>

**正解：C**

**最小權限**是剛好足夠完成工作的權限，不是越少越好。分析師要下載資料，也要存回報表，所以需要讀取與寫入，範圍只限這一個貯體。

- **該貯體的讀取權限**：範圍雖然最小，但分析師無法把報表存回貯體，工作無法完成。
- **所有貯體的讀取權限**：這樣開放了不需要的貯體，分析師卻仍然無法存回報表。
- **所有貯體的讀取與寫入權限**：這樣足以完成工作，但也開放了其他用不到的貯體，超出工作所需。

官方文件：[IAM 安全最佳實務](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

</Quiz>

<Quiz
  qnum={21}
  total={65}
  question="為了在 AWS 上處理美國病患的健康資料，一家醫療軟體公司必須依照 HIPAA 的要求，先和 AWS 簽訂商業夥伴增補協議（BAA）。可以用哪項服務在線上檢視並接受這份協議？"
  options={[
    'AWS Marketplace',
    'AWS License Manager',
    'AWS Support',
    'AWS Artifact',
  ]}
  answer={3}>

**正解：D**

**AWS Artifact** 除了提供 AWS 的合規報告，也能用來檢視、接受與管理和 AWS 之間的**協議**，例如 BAA。

- **AWS Marketplace**：這裡用來購買第三方廠商的軟體，條款的對象是軟體賣家，不是和 AWS 之間的法規協議。
- **AWS License Manager**：這項服務追蹤軟體授權的數量與使用情形，例如公司自備的資料庫授權，不處理和 AWS 之間的法規協議。
- **AWS Support**：這項服務用來開立帳務與技術案件。這份協議可以自助檢視並接受，不必開立案件。

官方文件：[AWS Artifact](https://aws.amazon.com/artifact/)

</Quiz>

<Quiz
  qnum={22}
  total={65}
  question="資安團隊懷疑有外部位址不斷嘗試連線到公司的 EC2 執行個體。他們想知道這些連線來自哪些 IP 位址，以及連線被接受還是被拒絕。應該使用哪一種紀錄？"
  options={[
    'AWS CloudTrail 事件',
    'S3 伺服器存取日誌',
    'VPC Flow Logs',
    'AWS Config 設定歷史',
  ]}
  answer={2}>

**正解：C**

**VPC Flow Logs** 記錄進出網路介面的 IP 流量，包含來源與目的地位址、連接埠，以及流量被接受或拒絕。

- **AWS CloudTrail 事件**：這種紀錄說明誰在帳戶內做了哪些 API 操作，例如啟動或刪除執行個體，不包含送往執行個體的網路流量。
- **S3 伺服器存取日誌**：這種紀錄說明對 S3 貯體的請求，不包含連到 EC2 執行個體的流量。
- **AWS Config 設定歷史**：這種紀錄說明資源設定的變更，例如 Security Group 規則何時改過，不包含實際的連線。

官方文件：[使用 VPC Flow Logs 記錄 IP 流量](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html)

</Quiz>

<Quiz
  qnum={23}
  total={65}
  question="稽核人員想知道某個 S3 貯體在上個月 15 日的加密與公開存取設定，並和今天的設定比對。帳戶半年前就已啟用所需的服務。最適合查詢的是哪一項服務？"
  options={[
    'AWS CloudTrail',
    'AWS Config',
    'Amazon Macie',
    'AWS Trusted Advisor',
  ]}
  answer={1}>

**正解：B**

**AWS Config** 會記錄資源設定的變更，因此可以查出某個時間點的設定內容，再和目前的設定比對。

- **AWS CloudTrail**：它記錄誰在何時呼叫了哪個 API，不會直接呈現貯體在某一天的完整設定。
- **Amazon Macie**：它用來找出 S3 物件中的敏感資料，不保留貯體過去某一天的設定。
- **AWS Trusted Advisor**：它依 AWS 的最佳實務檢查目前的狀態，查不到過去某一天的設定內容。

官方文件：[什麼是 AWS Config](https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html)

</Quiz>

<Quiz
  qnum={24}
  total={65}
  question="售票網站透過 Amazon CloudFront 提供服務。開賣時，少數幾個 IP 位址各自每分鐘對登入頁送出上千次 HTTP 請求。團隊想自動封鎖請求過於頻繁的來源，其他購票者照常使用。最適合的服務是？"
  options={[
    'AWS WAF',
    'Security Group',
    'AWS Shield Standard',
    'Amazon GuardDuty',
  ]}
  answer={0}>

**正解：A**

**AWS WAF** 會檢查送往 CloudFront 的 HTTP 請求，並可用**速率型規則**自動封鎖短時間內請求過多的來源。

- **Security Group**：它依來源位址與連接埠設定允許規則，不會計算請求的頻率，也不能套用到 CloudFront。
- **AWS Shield Standard**：它自動防護常見的網路層與傳輸層 DDoS 攻擊，無法針對登入頁設定每個來源的請求上限。
- **Amazon GuardDuty**：它分析帳戶與網路活動並發出警示，本身不會攔下送往網站的請求。

官方文件：[使用速率型規則限制請求](https://docs.aws.amazon.com/waf/latest/developerguide/waf-rate-based-rules.html)

</Quiz>

<Quiz
  qnum={25}
  total={65}
  question="地方社團的活動網站放在 Application Load Balancer 後面。團隊擔心常見的 DDoS 攻擊，但沒有額外預算，也不需要專人協助應變。最適合的選擇是？"
  options={[
    'AWS WAF',
    'AWS Shield Standard',
    'AWS Shield Advanced',
    'AWS Network Firewall',
  ]}
  answer={1}>

**正解：B**

**AWS Shield Standard** 自動保護所有 AWS 客戶，不另外收費，能抵禦常見的網路層與傳輸層 DDoS 攻擊。

- **AWS WAF**：它用規則過濾 HTTP 請求，費用依規則與請求數量計算，而社團沒有額外預算。
- **AWS Shield Advanced**：它增加進階偵測與專門的應變團隊，但要付固定的高額月費，超出這個社團的預算。
- **AWS Network Firewall**：它檢查進出 VPC 的流量，費用依端點時數與流量計算，而社團沒有額外預算。

官方文件：[AWS Shield 與 Shield Advanced 的運作方式](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html)

</Quiz>

<Quiz
  qnum={26}
  total={65}
  question="小型團隊想把應用程式的一般設定值集中存放，例如合作廠商的網址與每頁顯示的筆數，供多台 EC2 讀取。這些值不是機密，也不需要自動輪替，團隊希望費用最低。最適合的選擇是？"
  options={[
    'Parameter Store',
    'AWS KMS',
    'Secrets Manager',
    'AWS Config',
  ]}
  answer={0}>

**正解：A**

**Parameter Store** 是 AWS Systems Manager 的功能，適合集中存放一般設定值，標準參數不另外收費。這裡用不到**自動輪替**，因此不必選擇較貴的服務。

- **AWS KMS**：它建立並管理加密金鑰，不是存放應用程式設定值的地方。
- **Secrets Manager**：它適合需要自動輪替的密碼與 API 金鑰，並依存放的數量按月收費，費用不是最低。
- **AWS Config**：它記錄 AWS 資源的設定變更，不存放應用程式自己的設定值。

官方文件：[AWS Systems Manager Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html)、[什麼是 AWS Secrets Manager](https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html)

</Quiz>

<Quiz
  qnum={27}
  total={65}
  question="某國的金融規範要求銀行把加密金鑰存放在專屬硬體中，不得與其他客戶共用。一家銀行準備把系統搬到 AWS，最適合保管金鑰的服務是？"
  options={[
    'AWS KMS',
    'AWS Secrets Manager',
    'AWS Certificate Manager',
    'AWS CloudHSM',
  ]}
  answer={3}>

**正解：D**

**AWS CloudHSM** 提供單一客戶專用的**硬體安全模組（HSM）**，由客戶自己管理其中的金鑰。

- **AWS KMS**：它適合大多數的加密需求，但預設由多個客戶共用 AWS 管理的硬體安全模組，不符合專屬硬體的要求。
- **AWS Secrets Manager**：它存放並輪替密碼與 API 金鑰等機密，不提供專屬的加密硬體。
- **AWS Certificate Manager**：它簽發並更新網站使用的 TLS 憑證，不提供存放銀行金鑰的專屬硬體。

官方文件：[AWS CloudHSM 叢集](https://docs.aws.amazon.com/cloudhsm/latest/userguide/clusters.html)、[AWS KMS 金鑰存放區](https://docs.aws.amazon.com/kms/latest/developerguide/key-store-overview.html)

</Quiz>

<Quiz
  qnum={28}
  total={65}
  question="保險公司多年來在上千個 S3 貯體中累積了大量檔案。個資稽核前，團隊想知道哪些檔案含有客戶的信用卡號。最適合的服務是？"
  options={[
    'AWS Config',
    'Amazon GuardDuty',
    'Amazon Macie',
    'Amazon Inspector',
  ]}
  answer={2}>

**正解：C**

**Amazon Macie** 會分析 S3 物件的內容，找出信用卡號、姓名與地址等**敏感資料**。

- **AWS Config**：它記錄貯體的設定並評估是否合規，不會讀取檔案的內容。
- **Amazon GuardDuty**：它偵測可疑活動與惡意軟體，不會辨識檔案中有沒有信用卡號。
- **Amazon Inspector**：它掃描 EC2、容器映像檔與 Lambda 函式的軟體漏洞，不會尋找 S3 檔案中的信用卡號。

官方文件：[使用 Amazon Macie 的受管資料識別碼](https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html)

</Quiz>

<Quiz
  qnum={29}
  total={65}
  question="資安團隊剛在所有帳戶啟用 Amazon GuardDuty。下列哪一種情況最可能由它發出警示？"
  options={[
    '一個 S3 貯體的檔案含有未遮蔽的信用卡號',
    '一台 EC2 開始連線到已知的惡意網域',
    '一個 EBS 磁碟區沒有依公司規定加上標籤',
    '一台 EC2 安裝了有已知漏洞的舊版套件',
  ]}
  answer={1}>

**正解：B**

**Amazon GuardDuty** 負責**威脅偵測**：它持續分析 CloudTrail 事件、VPC Flow Logs 與 DNS 查詢，找出執行個體連線到惡意網域這類可疑活動。

- **檔案含有信用卡號**：辨識 S3 檔案中的敏感資料是 Amazon Macie 的工作。
- **缺少公司規定的標籤**：檢查資源是否符合公司規定，適合使用 AWS Config 的規則。
- **有漏洞的舊版套件**：這是軟體本身的弱點，屬於 Amazon Inspector 的掃描範圍。

官方文件：[什麼是 Amazon GuardDuty](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html)

</Quiz>

<Quiz
  qnum={30}
  total={65}
  question="公司請會計師事務所檢查 AWS 資源，為期兩週。事務所已有自己的 AWS 帳戶，公司不想發出任何密碼或長期存取金鑰。最適合的做法是？"
  options={[
    '建立 IAM 使用者，設定主控台密碼並啟用 MFA',
    '建立 IAM 角色，允許事務所的 AWS 帳戶擔任',
    '建立 IAM 使用者，產生存取金鑰並定期輪替',
    '邀請對方加入公司的 AWS Organizations 組織',
  ]}
  answer={1}>

**正解：B**

事務所的人員可以從自己的帳戶擔任這個 **IAM 角色**，取得會自動過期的**臨時憑證**。公司不必發出密碼或金鑰，檢查結束後刪除角色就好。

- **設定密碼並啟用 MFA**：MFA 加強了登入的保護，但公司仍得把密碼交給事務所。
- **產生並輪替存取金鑰**：定期輪替縮短了每把金鑰的使用期間，但交給事務所的仍是長期憑證。
- **加入 AWS Organizations**：這會把事務所的帳戶納入公司的帳單與政策管理，但不會給它檢視公司資源的權限。

官方文件：[IAM 角色](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html)、[IAM 的跨帳戶資源存取](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html)

</Quiz>

<Quiz
  qnum={31}
  total={65}
  question="公司用 AWS Organizations 管理多個帳戶，測試帳戶的服務控制政策（SCP）允許使用所有服務。管理員剛在測試帳戶替新同事建立 IAM 使用者，還沒做其他設定，新同事無法使用 Amazon S3。應該怎麼做？"
  options={[
    '為新同事的 IAM 使用者附加允許 S3 的政策',
    '把測試帳戶移到沒有限制的組織單位（OU）',
    '在測試帳戶的 SCP 加入允許 S3 的敘述',
    '在測試帳戶為新同事註冊 MFA 裝置',
  ]}
  answer={0}>

**正解：A**

**SCP** 只設定帳戶內的權限上限，本身不會授予權限。新建立的 IAM 使用者預設沒有任何權限，要再附加允許 S3 的 **IAM 政策**。

- **移到另一個 OU**：目前的 SCP 沒有擋下 S3。換到別的 OU 後，新同事的 IAM 使用者還是沒有權限。
- **在 SCP 允許 S3**：目前的 SCP 已經允許所有服務，再加一條允許也不會給新同事任何權限。
- **註冊 MFA 裝置**：MFA 加強登入時的身分驗證，不會增加 IAM 使用者的權限。

官方文件：[服務控制政策（SCP）](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)

</Quiz>

<Quiz
  qnum={32}
  total={65}
  question="一位員工遺失了手機，手機上的驗證器 App 會產生登入 AWS 主控台時要輸入的驗證碼。這位員工的密碼與存取金鑰都沒有外洩。管理員應該優先做什麼？"
  options={[
    '移除現有的 IAM 政策，並重新指派權限',
    '停用原本的 MFA 裝置，並註冊新的裝置',
    '重設主控台密碼，並要求下次登入時變更',
    '停用現有的存取金鑰，並建立新的金鑰',
  ]}
  answer={1}>

**正解：B**

**MFA** 要求密碼以外的第二項證明，這裡就是手機上的 App。先**停用遺失的裝置**，撿到手機的人就不能再用它的驗證碼；註冊新的裝置後，員工可以恢復正常登入。

- **重新指派權限**：這位員工的權限沒有問題，重新指派也不會讓遺失的裝置失效。
- **重設密碼**：密碼沒有外洩。重設之後，登入時仍會要求遺失手機上的驗證碼。
- **停用存取金鑰**：這是金鑰外洩時的處理方式，但這位員工的存取金鑰沒有外洩。

官方文件：[使用虛擬 MFA 裝置](https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html)、[停用 MFA 裝置（API）](https://docs.aws.amazon.com/IAM/latest/APIReference/API_DeactivateMFADevice.html)

</Quiz>

<Quiz
  qnum={33}
  total={65}
  question="線上商店在 AWS 上處理信用卡付款，正在接受 PCI DSS 稽核。稽核員要求證明兩件事：第一，應用程式的存取權限如何設定；第二，存放資料的機房如何銷毀報廢的硬碟。哪幾項可以引用 AWS 的稽核報告來證明？"
  options={[
    '兩項都可以',
    '只有第一項可以',
    '只有第二項可以',
    '兩項都不可以',
  ]}
  answer={2}>

**正解：C**

合規也遵循**責任共擔模型**。機房與硬體的控制措施由 AWS 負責，並記載在 **AWS 的稽核報告**中；應用程式的權限由商店設定，必須由商店自己證明。AWS 通過認證，不代表商店的應用程式也合規。

- **兩項都可以**：AWS 的稽核報告不涵蓋商店自己的應用程式，存取權限要由商店證明。
- **只有第一項**：這剛好相反。存取權限由商店自己設定，AWS 的稽核報告涵蓋的是機房與硬體。
- **兩項都不可以**：商店無法進入 AWS 的機房，銷毀硬碟的流程正是由 AWS 的稽核報告說明。

官方文件：[AWS 責任共擔模型](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={34}
  total={65}
  question="團隊原本在兩台 EC2 上自行安裝 MySQL，一台提供服務，另一台待命。現在改用 Amazon RDS for MySQL 的 Multi-AZ 部署。搬移之後，哪兩項工作會從團隊轉由 AWS 負責？（選兩項）"
  options={[
    '設定 Security Group 的規則',
    '故障時切換到待命的資料庫',
    '更換機房裡故障的硬碟',
    '安裝資料庫引擎的軟體',
    '設計資料表的欄位與索引',
  ]}
  answer={[1, 3]}>

**正解：B、D**

**AWS 負責的範圍會隨服務而改變**。改用 RDS 這類受管服務後，作業系統的修補與資料庫軟體的安裝由 AWS 處理；在 Multi-AZ 部署中，故障時也由 AWS 自動切換到待命的資料庫。誰能連線、資料如何設計，仍由團隊決定。

- **Security Group 的規則**：哪些來源可以連到資料庫，改用 RDS 後仍由團隊設定。
- **更換故障的硬碟**：使用 EC2 時就已經由 AWS 負責實體硬體，搬移前後沒有改變。
- **資料表的設計**：資料庫的內容與結構仍由團隊負責，RDS 不會代為設計。

官方文件：[什麼是 Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html)、[AWS 責任共擔模型](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={35}
  total={65}
  question="監控顯示，有一個外部 IP 位址不斷掃描公有子網路中多台 EC2 的各種連接埠。團隊想擋下這個位址的所有流量，其他訪客仍可正常連線。最適合使用哪一項？"
  options={[
    'Security Group',
    'Network ACL',
    'AWS Shield Standard',
    'AWS WAF',
  ]}
  answer={1}>

**正解：B**

**Network ACL** 套用在整個子網路，而且可以設定**拒絕規則**，因此能擋下特定 IP 位址送往這些 EC2 的所有流量。

- **Security Group**：它只有允許規則，無法在開放給其他訪客的同時，明確拒絕這一個位址。
- **AWS Shield Standard**：它自動防護常見的 DDoS 攻擊，不能由團隊指定要擋下哪個 IP 位址。
- **AWS WAF**：它過濾送往 CloudFront 或 Application Load Balancer 等資源的 HTTP 請求，不處理直接掃描 EC2 連接埠的流量。

官方文件：[使用 Network ACL 控制子網路流量](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)、[比較 Security Group 與 Network ACL](https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html)

</Quiz>

## 第三部分　技術與服務

<Quiz
  qnum={36}
  total={65}
  question="新聞網站把照片存放在 Amazon S3。每張照片全年每天都有大量讀者開啟，而且要立即顯示。哪一種儲存類別的整體費用最低？"
  options={[
    'S3 Intelligent-Tiering',
    'S3 Standard',
    'S3 Standard-IA',
    'S3 Glacier Instant Retrieval',
  ]}
  answer={1}>

**正解：B**

**S3 Standard** 的儲存單價較高，但沒有**取回費用**，因此經常讀取的物件放在這裡最划算。

- **S3 Intelligent-Tiering**：它適合存取頻率會變動或無法預測的物件。這些照片一直都很熱門，不會移到較便宜的層級，通常還要多付監控費。
- **S3 Standard-IA**：它的儲存單價較低，但每次讀取都要依資料量付取回費，適合不常存取的資料。
- **S3 Glacier Instant Retrieval**：它也能立即取回，但取回費用高，適合一季大約存取一次的封存資料。

官方文件：[Amazon S3 儲存類別](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)

</Quiz>

<Quiz
  qnum={37}
  total={65}
  question="研究團隊有一支已打包成容器的模擬程式，每天執行一次，每次要連續運算約 3 小時。團隊不想維護伺服器，也不想為閒置的時間付費。最適合的運算服務是？"
  options={[
    'AWS Fargate',
    'AWS Lambda',
    'Amazon Lightsail',
    'Amazon EC2',
  ]}
  answer={0}>

**正解：A**

**AWS Fargate** 可以執行容器而不必管理伺服器，費用依**容器執行期間**使用的資源計算，也能連續執行 3 小時。

- **AWS Lambda**：它也不必管理伺服器，但單次執行時間的上限低於 3 小時。
- **Amazon Lightsail**：它以固定月費計價，程式沒有執行的時間也要付費。
- **Amazon EC2**：它可以執行這支程式，但團隊得自己維護執行個體的作業系統。

官方文件：[Amazon ECS 上的 AWS Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html)、[AWS Lambda 配額](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)

</Quiz>

<Quiz
  qnum={38}
  total={65}
  question="工廠有一套監控機台的軟體，安裝時必須修改作業系統核心，之後也要由工廠決定何時更新系統。軟體全年不間斷執行。最適合的運算服務是？"
  options={[
    'AWS Batch',
    'AWS Fargate',
    'AWS Lambda',
    'Amazon EC2',
  ]}
  answer={3}>

**正解：D**

**Amazon EC2** 提供虛擬伺服器，由客戶**掌控作業系統**，包括核心與更新時間。相對地，修補也由客戶負責。

- **AWS Batch**：它用來排程並執行會結束的批次工作，不適合全年不間斷的軟體。
- **AWS Fargate**：它執行容器，底層主機與核心由 AWS 管理，工廠無法修改。
- **AWS Lambda**：它執行的是函式程式碼，底層作業系統由 AWS 管理，無法修改核心。

官方文件：[Amazon EC2 執行個體類型](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html)、[AWS 責任共擔模型](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={39}
  total={65}
  question="零售業者的庫存系統使用 Oracle 資料庫。團隊想把這個資料庫搬到 AWS，不更換引擎，也不想自己管理主機。最適合的服務是？"
  options={[
    'Amazon Aurora',
    'Amazon DynamoDB',
    'Amazon RDS',
    'Amazon EC2',
  ]}
  answer={2}>

**正解：C**

**Amazon RDS** 是受管的關聯式資料庫服務，支援 **Oracle**、SQL Server、MySQL 與 PostgreSQL 等引擎。主機由 AWS 管理，備份與修補也由 AWS 處理。

- **Amazon Aurora**：它也是受管的關聯式資料庫，但只相容 MySQL 與 PostgreSQL，團隊必須更換引擎。
- **Amazon DynamoDB**：它是 NoSQL 資料庫，無法執行 Oracle，庫存系統必須改寫。
- **Amazon EC2**：團隊可以在上面自行安裝 Oracle，但要自己管理主機，包括備份與修補。

官方文件：[什麼是 Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html)、[什麼是 Amazon Aurora](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html)

</Quiz>

<Quiz
  qnum={40}
  total={65}
  question="手機遊戲要長期保存每位玩家的背包。每種道具的欄位都不同，程式只用玩家編號讀寫資料，玩家人數也可能一夜暴增。團隊不想管理資料庫伺服器。最適合的服務是？"
  options={[
    'Amazon DynamoDB',
    'Amazon ElastiCache',
    'Amazon Redshift',
    'Amazon Aurora',
  ]}
  answer={0}>

**正解：A**

**Amazon DynamoDB** 是無伺服器的 **NoSQL 資料庫**。每筆資料可以有不同的欄位，以玩家編號作為主鍵就能快速讀寫，也能隨流量自動擴展。

- **Amazon ElastiCache**：它主要把熱門資料放在記憶體中加速讀取，用來長期保存所有玩家的資料並不划算。
- **Amazon Redshift**：它是分析大量歷史資料的資料倉儲，不適合遊戲中頻繁的單筆讀寫。
- **Amazon Aurora**：它是關聯式資料庫，適合欄位固定、需要跨資料表查詢的系統，這個遊戲沒有這些需求。

官方文件：[什麼是 Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html)

</Quiz>

<Quiz
  qnum={41}
  total={65}
  question="連鎖超市要把各門市十年來的銷售紀錄集中起來。分析師每天會對數十億筆資料執行複雜的彙總查詢，製作跨年度的報表。最適合的資料庫服務是？"
  options={[
    'Amazon Redshift',
    'Amazon Aurora',
    'Amazon DynamoDB',
    'Amazon ElastiCache',
  ]}
  answer={0}>

**正解：A**

**Amazon Redshift** 是**資料倉儲**，專為大量歷史資料的彙總與分析而設計。

- **Amazon Aurora**：它適合結帳這類頻繁的小筆交易，不是為數十億筆資料的複雜彙總而設計。
- **Amazon DynamoDB**：它適合依主鍵快速讀寫單筆資料，不適合跨大量資料的複雜彙總。
- **Amazon ElastiCache**：它把常用的資料放在記憶體中加速讀取，不是用來集中並分析多年的紀錄。

官方文件：[Amazon Redshift 資料庫開發人員指南](https://docs.aws.amazon.com/redshift/latest/dg/welcome.html)

</Quiz>

<Quiz
  qnum={42}
  total={65}
  question="多人連線遊戲的伺服器都在東京 Region，玩家的即時操作以 UDP 傳送。歐洲玩家抱怨延遲高，但團隊暫時不打算在歐洲增設伺服器。最適合的服務是？"
  options={[
    'Amazon Route 53',
    'Elastic Load Balancing',
    'Amazon CloudFront',
    'AWS Global Accelerator',
  ]}
  answer={3}>

**正解：D**

**AWS Global Accelerator** 支援 TCP 與 UDP。玩家的流量從最近的邊緣節點進入 **AWS 全球網路**，再送到東京的伺服器，延遲通常較低也較穩定。

- **Amazon Route 53**：它把網域名稱轉換成 IP 位址，不會改變遊戲流量經過的網路路徑。
- **Elastic Load Balancing**：它在同一個 Region 的多台伺服器之間分配流量，不會改善歐洲到東京的連線。
- **Amazon CloudFront**：它適合加速網頁與影片等 HTTP 內容，無法轉送這款遊戲的 UDP 流量。

官方文件：[AWS Global Accelerator 常見問答](https://aws.amazon.com/global-accelerator/faqs/)

</Quiz>

<Quiz
  qnum={43}
  total={65}
  question="公司的網站在東京 Region 執行，大阪 Region 有一套備用環境。東京 Region 無法使用時，使用者輸入原本的網址，也要能連到大阪的環境。最適合的服務是？"
  options={[
    'Elastic Load Balancing',
    'Amazon Route 53',
    'Amazon EC2 Auto Scaling',
    'AWS Transit Gateway',
  ]}
  answer={1}>

**正解：B**

**Amazon Route 53** 是 AWS 的 **DNS** 服務。搭配健康狀態檢查，它會在東京的環境失效時，把同一個網域名稱指向大阪。

- **Elastic Load Balancing**：它在一個 Region 內分配流量。東京 Region 無法使用時，那裡的負載平衡器也不能把使用者帶到大阪。
- **Amazon EC2 Auto Scaling**：它在一個 Region 內增減執行個體，不會改變網址指向哪個環境。
- **AWS Transit Gateway**：它連接多個 VPC 與地端網路，不負責把網站的使用者導向備用環境。

官方文件：[容錯移轉路由](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-failover.html)、[Route 53 健康狀態檢查](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html)

</Quiz>

<Quiz
  qnum={44}
  total={65}
  question="網站固定使用三台 EC2，容量很充足。但每次有一台當機，部分使用者就會看到錯誤頁面。團隊希望請求自動改送到其他正常的執行個體。最適合的服務是？"
  options={[
    'Amazon EC2 Auto Scaling',
    'Elastic Load Balancing',
    'Amazon CloudFront',
    'Amazon CloudWatch',
  ]}
  answer={1}>

**正解：B**

**Elastic Load Balancing** 會持續做**健康狀態檢查**，把請求分配給正常的執行個體，並停止送往故障的那一台。

- **Amazon EC2 Auto Scaling**：它可以補上新的執行個體，但不決定每個請求要送到哪一台。
- **Amazon CloudFront**：它把內容快取到靠近使用者的節點，不負責在三台 EC2 之間分配請求。
- **Amazon CloudWatch**：它可以在執行個體異常時發出警示，但不會改變請求的去向。

官方文件：[目標群組的健康狀態檢查](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html)

</Quiz>

<Quiz
  qnum={45}
  total={65}
  question="一場馬拉松每年開放一次線上報名，今年的時間是下週一上午 9 點。去年等到流量湧入後，Amazon EC2 執行個體才開始增加，前半小時網站幾乎無法使用。主辦單位希望這次在開放前就有足夠的執行個體，結束後自動減少，應該採用哪一種擴展方式？"
  options={[
    '依排定的時間調整執行個體數量',
    '由管理員手動調整執行個體數量',
    '依 CPU 使用率調整執行個體數量',
    '依流量預測調整執行個體數量',
  ]}
  answer={0}>

**正解：A**

尖峰的時間事先知道，就適合用**排程擴展（scheduled scaling）**：在 9 點之前增加執行個體，報名結束後再依排程減少。

- **手動調整**：開放前可以先手動增加，但報名結束後也要靠人調回來，不符合自動減少的需求。
- **依 CPU 使用率調整**：流量湧入、使用率升高之後，它才會開始增加執行個體，去年的情況會重演。
- **依流量預測調整**：預測的依據是最近流量中每天或每週重複的模式，看不出一年只有一次的報名高峰。

官方文件：[EC2 Auto Scaling 的排程擴展](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html)、[EC2 Auto Scaling 的預測擴展](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html)

</Quiz>

<Quiz
  qnum={46}
  total={65}
  question="一家網路商店用五台伺服器處理訂單，每筆訂單只需要由其中一台處理。促銷時訂單太多，來不及處理的要先保留，等有伺服器空出來再取出。網站與這些伺服器之間最適合加入哪一項服務？"
  options={[
    'Amazon EventBridge',
    'Elastic Load Balancing',
    'Amazon SNS',
    'Amazon SQS',
  ]}
  answer={3}>

**正解：D**

**Amazon SQS** 把訂單保存在**佇列**中，有空的伺服器再取出處理。訂單一時太多，也只是在佇列中多等一會兒。

- **Amazon EventBridge**：它依規則把事件推送到指定的目標，伺服器不能在空閒時自行取出訂單。
- **Elastic Load Balancing**：它會立刻把請求轉送給其中一台伺服器，不會在伺服器忙碌時保存訂單。
- **Amazon SNS**：它會立刻把每筆訂單各發送一份給所有訂閱的伺服器，不會保留下來等伺服器取用。

官方文件：[Amazon SQS 開發人員指南](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)

</Quiz>

<Quiz
  qnum={47}
  total={65}
  question="一家網路商店要在每筆訂單成立後寄出確認信。信中有商店標誌和該位顧客的購買明細，而且不能要求顧客先完成訂閱。最適合的服務是？"
  options={[
    'Amazon EventBridge',
    'Amazon SQS',
    'Amazon SES',
    'Amazon SNS',
  ]}
  answer={2}>

**正解：C**

**Amazon SES** 是寄送電子郵件的服務，可以寄出含圖片與版面的 HTML 信件，每封信的內容都能依顧客而不同。

- **Amazon EventBridge**：它能在訂單成立時觸發其他服務，但本身不會產生或寄出這封信。
- **Amazon SQS**：它保存訊息，等程式取出處理，不會寄出電子郵件。
- **Amazon SNS**：它的電子郵件只有純文字，收件人還要先確認訂閱，適合通知固定的一群人。

官方文件：[Amazon SES 開發人員指南](https://docs.aws.amazon.com/ses/latest/DeveloperGuide/Welcome.html)

</Quiz>

<Quiz
  qnum={48}
  total={65}
  question="一家訂房網站的資料存放在地端的 MySQL，現在要改用 Amazon Aurora。搬遷期間網站會持續寫入新訂單，切換時只能停機幾分鐘。最適合的服務是？"
  options={[
    'AWS Transfer Family',
    'AWS Application Migration Service',
    'AWS Database Migration Service',
    'AWS DataSync',
  ]}
  answer={2}>

**正解：C**

**AWS Database Migration Service（AWS DMS）** 會先搬移既有的資料，再持續同步搬遷期間新寫入的變更，所以切換時只需要短暫停機。

- **AWS Transfer Family**：它讓外部夥伴用 SFTP 等協定把檔案傳到 Amazon S3 或 EFS，不會把資料寫入 Aurora。
- **AWS Application Migration Service**：它把整台伺服器原樣搬到 Amazon EC2，MySQL 的資料不會因此進入 Aurora。
- **AWS DataSync**：它在儲存系統之間複製檔案，不能把持續寫入的訂單同步到 Aurora。

官方文件：[什麼是 AWS DMS](https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html)、[用 AWS DMS 持續複寫變更](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html)

</Quiz>

<Quiz
  qnum={49}
  total={65}
  question="一家連鎖餐廳的銷售資料已經整理好，存放在 Amazon S3。十位區經理想在瀏覽器中看圖表，並自行篩選分店，但他們不會寫 SQL。最適合的服務是？"
  options={[
    'Amazon Athena',
    'AWS Glue',
    'Amazon Redshift',
    'Amazon Quick Sight',
  ]}
  answer={3}>

**正解：D**

**Amazon Quick Sight** 是商業智慧服務，能把 S3 等來源的資料做成**互動式儀表板**，使用者在瀏覽器中就能查看與篩選。

- **Amazon Athena**：它用 SQL 查詢 S3 的資料並回傳表格。區經理不會寫 SQL，要看的也是圖表。
- **AWS Glue**：它負責清理與轉換資料，而這些銷售資料已經整理好了。
- **Amazon Redshift**：它是用 SQL 分析大量資料的資料倉儲，不適合讓不會寫 SQL 的區經理直接使用。

官方文件：[Amazon Quick Sight 使用者指南](https://docs.aws.amazon.com/quicksight/latest/user/welcome.html)

</Quiz>

<Quiz
  qnum={50}
  total={65}
  question="開發團隊把容器映像檔傳給維運人員時，常常弄錯版本。公司希望測試與正式環境都從同一個地方取得指定版本的映像檔，而且只限公司內部存取。最適合的服務是？"
  options={[
    'Amazon ECR',
    'Amazon ECS',
    'AWS Fargate',
    'Amazon EKS',
  ]}
  answer={0}>

**正解：A**

**Amazon ECR** 提供私有的容器映像檔**儲存庫**，每個版本用標籤區分，各個環境都能從這裡取得同一份映像檔。

- **Amazon ECS**：它決定容器在哪裡執行、執行幾份，映像檔仍要存放在別的地方。
- **AWS Fargate**：它提供執行容器的運算資源，團隊不必管理伺服器，但它不存放映像檔。
- **Amazon EKS**：它執行 Kubernetes 叢集來管理容器，不保存映像檔的各個版本。

官方文件：[什麼是 Amazon ECR](https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html)

</Quiz>

<Quiz
  qnum={51}
  total={65}
  question="一家公司用 AWS CloudTrail 長期保存帳戶的活動紀錄。維運主管提出五項工作，哪兩項可以直接用這些紀錄完成？（選兩項）"
  options={[
    '在 CPU 使用率過高時通知值班人員',
    '查出是誰終止了一台 EC2 執行個體',
    '查出某組存取金鑰建立過哪些資源',
    '得知 AWS 的維護會影響哪些資源',
    '搜尋應用程式寫出的錯誤訊息',
  ]}
  answer={[1, 2]}>

**正解：B、C**

**AWS CloudTrail** 記錄**誰在何時對哪項資源做了什麼操作**，所以能追查是誰終止執行個體，也能列出某組金鑰建立過的資源。

- **CPU 使用率通知**：這要用 Amazon CloudWatch 的指標與警示。CloudTrail 記錄的是對 AWS 的操作，不是效能數值。
- **AWS 維護的影響**：這類通知要在 AWS Health Dashboard 查看。CloudTrail 只記錄帳戶內已經發生的操作。
- **應用程式的錯誤訊息**：程式自己寫出的訊息可以送到 Amazon CloudWatch Logs 搜尋，CloudTrail 不會收集這些訊息。

官方文件：[AWS CloudTrail 使用者指南](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html)

</Quiz>

<Quiz
  qnum={52}
  total={65}
  question="一家動畫公司在 EC2 執行個體上算圖，過程中會產生大量暫存檔，讀寫速度越快越好。算完後這些檔案就沒有用處，遺失也能重新產生，公司不想為它們另外付儲存費用。暫存檔最適合放在哪裡？"
  options={[
    'Amazon EFS',
    'Amazon EBS',
    'EC2 執行個體儲存',
    'Amazon S3',
  ]}
  answer={2}>

**正解：C**

部分執行個體類型附有**執行個體儲存（instance store）**，也就是主機上的磁碟，速度快，費用已包含在執行個體的價格裡。執行個體停止或終止後資料就會消失，因此適合可以重新產生的暫存檔。

- **Amazon EFS**：它依存放量另外計費，檔案要透過網路讀寫，適合多台執行個體共用。
- **Amazon EBS**：它的磁碟區依容量另外計費，適合執行個體停止後仍要保留的資料。
- **Amazon S3**：它依存放量與請求次數另外計費，適合需要長期保存的檔案。

官方文件：[Amazon EC2 執行個體儲存](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html)

</Quiz>

<Quiz
  qnum={53}
  total={65}
  question="一家公司的網站伺服器與資料庫伺服器在同一個 VPC，只有網站對外開放。資料庫伺服器位於私有子網路，要定期從軟體原廠的網站下載更新，但不能讓外部主動連進來。最適合使用哪一項元件？"
  options={[
    'Internet gateway',
    'VPC peering',
    'NAT gateway',
    'VPC 端點',
  ]}
  answer={2}>

**正解：C**

**NAT gateway** 讓私有子網路的資源主動連到網際網路並收到回應，外部則無法透過它主動連到這些資源。

- **Internet gateway**：它供有公有 IP 的資源直接連線，外部也能透過它主動連進來，適合對外開放的網站伺服器。
- **VPC peering**：它連接兩個 VPC，不提供通往網際網路的路徑。
- **VPC 端點**：它讓 VPC 私下連到 S3 等 AWS 服務，連不到軟體原廠的網站。

官方文件：[NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)

</Quiz>

<Quiz
  qnum={54}
  total={65}
  question="一家設計公司的員工一直用 Windows 共用資料夾交換檔案。現在他們改在十台 Windows 的 EC2 執行個體上工作，希望用同樣的方式開啟共用資料夾，並沿用原本的 Windows 權限設定。最適合的儲存服務是？"
  options={[
    'Amazon EFS',
    'Amazon S3',
    'Amazon EBS',
    'Amazon FSx',
  ]}
  answer={3}>

**正解：D**

**Amazon FSx** 提供多種受管檔案系統，其中 FSx for Windows File Server 使用 Windows 原生的 **SMB** 共用協定與檔案權限，員工不必改變使用方式。

- **Amazon EFS**：它透過 NFS 協定讓多台 Linux 執行個體共用檔案，不支援 Windows 執行個體。
- **Amazon S3**：它以物件方式存放檔案，不提供 Windows 的共用資料夾與權限設定。
- **Amazon EBS**：它是執行個體使用的磁碟，本身不提供讓多台執行個體共用的資料夾。

官方文件：[開始使用 Amazon FSx for Windows File Server](https://docs.aws.amazon.com/fsx/latest/WindowsGuide/getting-started-step1.html)

</Quiz>

<Quiz
  qnum={55}
  total={65}
  question="維運團隊希望只要有 EC2 執行個體停止，值班人員就會立刻收到電子郵件。團隊不想撰寫任何程式，也不想管理伺服器。應該搭配使用哪兩項服務？（選兩項）"
  options={[
    'Amazon SNS',
    'Amazon SQS',
    'Amazon EventBridge',
    'AWS Lambda',
    'AWS Step Functions',
  ]}
  answer={[0, 2]}>

**正解：A、C**

**Amazon EventBridge** 用規則比對執行個體停止的事件，再把事件交給 **Amazon SNS** 寄出電子郵件。兩者都是無伺服器服務，只要設定，不必寫程式。

- **Amazon SQS**：它保存訊息，等程式取出處理，不會把電子郵件寄給值班人員。
- **AWS Lambda**：它可以在事件發生時寄信，但團隊要先撰寫函式的程式碼。
- **AWS Step Functions**：它協調多個步驟的流程，本身不會偵測執行個體停止，這裡也只有一個通知動作。

官方文件：[Amazon EventBridge 的目標](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-targets.html)、[Amazon SNS 開發人員指南](https://docs.aws.amazon.com/sns/latest/dg/welcome.html)

</Quiz>

<Quiz
  qnum={56}
  total={65}
  question="一家醫院的 X 光影像必須保存十年。大部分影像一年看不到一次，但病人回診時，醫師要能立刻打開。醫院希望儲存費用越低越好，最適合的 S3 儲存類別是？"
  options={[
    'S3 Standard',
    'S3 Glacier Instant Retrieval',
    'S3 Glacier Deep Archive',
    'S3 Glacier Flexible Retrieval',
  ]}
  answer={1}>

**正解：B**

並不是所有 Glacier 類別都要等待。**S3 Glacier Instant Retrieval** 的儲存單價遠低於 S3 Standard，仍能在**毫秒內**取回資料，適合很少讀取、但一讀取就要立刻看到的封存資料。

- **S3 Standard**：它能立刻打開影像，但儲存單價較高，適合經常讀取的資料。
- **S3 Glacier Deep Archive**：它的儲存單價更低，但標準取回最長要 12 小時，不符合立刻打開的需求。
- **S3 Glacier Flexible Retrieval**：取回資料要等幾分鐘到數小時，醫師無法立刻打開影像。

官方文件：[S3 Glacier 儲存類別](https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html)

</Quiz>

<Quiz
  qnum={57}
  total={65}
  question="一位開發者寫好了一個 Python 網站，希望今天就上線。他沒有時間逐一設定執行個體與負載平衡器，但之後仍要能登入底層的 EC2 執行個體查問題。最適合的服務是？"
  options={[
    'AWS Elastic Beanstalk',
    'AWS CodeDeploy',
    'AWS CloudFormation',
    'AWS Lambda',
  ]}
  answer={0}>

**正解：A**

上傳程式碼後，**AWS Elastic Beanstalk** 會自動建立執行個體、負載平衡器等資源。這些 **EC2 執行個體**仍在開發者自己的帳戶裡，需要時可以登入檢查。

- **AWS CodeDeploy**：它把程式部署到已經存在的執行個體，開發者仍要自己先設定好執行環境。
- **AWS CloudFormation**：開發者要先寫範本，逐一描述每項資源，他沒有時間這樣做。
- **AWS Lambda**：它不提供可以登入的 EC2 執行個體，不符合日後登入查問題的需求。

官方文件：[AWS Elastic Beanstalk 開發人員指南](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html)

</Quiz>

## 第四部分　帳務、定價與支援

<Quiz
  qnum={58}
  total={65}
  question="一家公司有四項工作在 Amazon EC2 上執行。財務部門打算依其中一項工作的用量，購買一年期的 Savings Plans。哪一項最適合？"
  options={[
    '每月最後一天執行的結算作業',
    '中斷後可以重跑的影像分析',
    '全年不停運作的會員登入系統',
    '為期兩週的新功能試用環境',
  ]}
  answer={2}>

**正解：C**

**Savings Plans** 以承諾一年或三年的**每小時固定支出**換取折扣，不論有沒有用到都要付費，因此適合全年穩定的用量。

- **每月結算作業**：每個月只執行一天，其他時間仍要支付承諾的金額，用隨需執行個體較合適。
- **影像分析**：這項工作能承受中斷，使用 Spot 執行個體的折扣通常更大，也不必承諾一年。
- **新功能試用環境**：兩週後就不再使用，承諾的金額卻要付滿一年，用隨需執行個體較合適。

官方文件：[什麼是 Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html)

</Quiz>

<Quiz
  qnum={59}
  total={65}
  question="一家遊戲公司下個月舉辦三天的線上比賽，比賽開始時必須確定能在指定的可用區啟動 40 台執行個體。比賽結束後就不再需要這些執行個體。最適合採用哪一種方式？"
  options={[
    '預留執行個體',
    'Spot 執行個體',
    '隨需容量預留',
    'Savings Plans',
  ]}
  answer={2}>

**正解：C**

**隨需容量預留**在指定的可用區保留執行個體的容量，沒有一年或三年的承諾，比賽結束後就能取消。保留期間不論有沒有啟動執行個體，都依隨需價格計費。

- **預留執行個體**：指定可用區的預留執行個體也能保留容量，但要承諾一年或三年，這場比賽只有三天。
- **Spot 執行個體**：它使用 AWS 的閒置容量，比賽開始時不一定能啟動，執行中也可能被收回。
- **Savings Plans**：這種方案提供價格折扣，不保證啟動時有容量，還要承諾一年或三年。

官方文件：[隨需容量預留](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html)

</Quiz>

<Quiz
  qnum={60}
  total={65}
  question="一間程式教室讓學員在 AWS 帳戶中練習。負責人希望當月費用達到 200 美元時，除了收到通知，還能自動停止教室的 EC2 執行個體。最適合的工具是？"
  options={[
    'AWS Cost Explorer',
    'AWS Trusted Advisor',
    'AWS Cost Anomaly Detection',
    'AWS Budgets',
  ]}
  answer={3}>

**正解：D**

**AWS Budgets** 能在費用達到預算金額時發出通知，也能設定**預算動作**，自動停止指定的 EC2 執行個體。

- **AWS Cost Explorer**：它用圖表呈現費用與用量，要有人主動查看，也不會停止執行個體。
- **AWS Trusted Advisor**：它檢查帳戶並提出改善建議，不會依當月費用停止執行個體。
- **AWS Cost Anomaly Detection**：它找出不尋常的支出並發出通知，不是看當月費用是否達到固定金額，也不會停止執行個體。

官方文件：[AWS Budgets 的預算動作](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-action-configure.html)

</Quiz>

<Quiz
  qnum={61}
  total={65}
  question="一家公司已經替所有資源加上專案名稱的標籤。一個月後，財務部門在 Cost Explorer 中仍無法依專案查看費用。最可能少了哪一個步驟？"
  options={[
    '在 AWS Config 建立標籤檢查規則',
    '在 Organizations 合併各帳戶帳單',
    '在 AWS 帳單主控台啟用這個專案標籤',
    '在 AWS Budgets 為各專案建立預算',
  ]}
  answer={2}>

**正解：C**

自行建立的標籤要先在帳單主控台啟用為**成本分配標籤**，Cost Explorer 才能用它篩選與分組費用。

- **標籤檢查規則**：這種規則能找出沒有標籤的資源，但這家公司的所有資源都已加上標籤。
- **合併各帳戶帳單**：它把多個帳戶的費用集中成一張帳單，不會依標籤區分專案。
- **為各專案建立預算**：預算在費用達到設定金額時發出通知，不會讓專案標籤出現在 Cost Explorer。

官方文件：[使用成本分配標籤](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html)

</Quiz>

<Quiz
  qnum={62}
  total={65}
  question="一個集團用 AWS Organizations 合併帳單，並保留預設的折扣共享。行銷帳戶買了 5 台東京 Region 的預留執行個體，自己只用到 2 台。研發帳戶在東京 Region 執行 6 台相同類型的隨需執行個體，其中幾台能享有預留價格？"
  options={[
    '0 台',
    '3 台',
    '5 台',
    '6 台',
  ]}
  answer={1}>

**正解：B**

合併帳單預設會在組織內**共享預留執行個體的折扣**。行銷帳戶先用掉 2 台，剩下 5 − 2 = 3 台的折扣會自動套用到研發帳戶。

- **0 台**：折扣不會只留在購買的帳戶，預設會共享給同一個組織的其他帳戶。
- **5 台**：這忽略了行銷帳戶自己用到的 2 台，折扣會先套用在購買的帳戶。
- **6 台**：折扣的數量以買下的預留執行個體為上限，不會套用到研發帳戶的每一台。

官方文件：[AWS Organizations 合併帳單](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html)、[預留執行個體折扣的套用方式](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts-reserved-instances-application.html)

</Quiz>

<Quiz
  qnum={63}
  total={65}
  question="一家零售集團的核心系統在 AWS 上執行。集團想要一位固定的 AWS 技術聯絡人，平時協助檢討架構，購物節前一起準備；系統中斷時，15 分鐘內有回應就足夠。符合需求且費用最低的支援方案是？"
  options={[
    'AWS Enterprise Support',
    'AWS Unified Operations',
    'AWS Basic Support',
    'AWS Business Support+',
  ]}
  answer={0}>

**正解：A**

**Enterprise Support** 會指派一位**技術客戶經理（TAM）**，熟悉客戶的環境並主動提供建議。正式環境的關鍵系統中斷時，會在 15 分鐘內回應。

- **Unified Operations**：它提供整個專家團隊與 5 分鐘內的回應，超出這個集團的需求，費用也更高。
- **Basic Support**：它協助處理帳戶與帳單問題，沒有技術聯絡人，也沒有系統中斷時的工程師支援。
- **Business Support+**：它有全年無休的工程師支援，但沒有固定的技術聯絡人，關鍵系統中斷時是在 30 分鐘內回應。

官方文件：[比較 AWS Support 方案](https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html)

</Quiz>

<Quiz
  qnum={64}
  total={65}
  question="一個團隊用 AWS Pricing Calculator 估算新系統的月費。系統有兩種流量：第一種是每晚把 S3 的備份複製到另一個 Region，第二種是使用者從網際網路上傳照片到 S3。哪些流量要計入資料傳輸費？"
  options={[
    '只有第一種',
    '只有第二種',
    '兩種都要',
    '兩種都不用',
  ]}
  answer={0}>

**正解：A**

從網際網路**傳入** AWS 的資料不收傳輸費，**傳到其他 Region** 則要收費。估算月費時，跨 Region 的備份流量很容易漏掉。

- **只有第二種**：剛好相反：使用者上傳不收傳輸費，複製到另一個 Region 則要收費。
- **兩種都要**：使用者從網際網路上傳屬於傳入流量，不收資料傳輸費。
- **兩種都不用**：備份離開原本的 Region，傳到另一個 Region 時要支付資料傳輸費。

官方文件：[AWS 資料傳輸定價總覽](https://aws.amazon.com/ec2/pricing/on-demand/)

</Quiz>

<Quiz
  qnum={65}
  total={65}
  question="一家新創公司使用免費的 Basic Support。團隊想知道 AWS 的維護作業是否會影響自己的執行個體，也想就架構問題免費向其他使用者與 AWS 專家發問。應該使用哪兩項資源？（選兩項）"
  options={[
    'AWS Health Dashboard',
    'AWS re:Post',
    'AWS Trusted Advisor',
    'AWS Professional Services',
    'AWS Support Center',
  ]}
  answer={[0, 1]}>

**正解：A、B**

**AWS Health Dashboard** 會顯示影響自己帳戶資源的事件與預定維護。**AWS re:Post** 是免費的問答社群，其他使用者與 AWS 專家都會在上面回答問題。

- **AWS Trusted Advisor**：它依最佳實務檢查帳戶並提出建議，不會公布 AWS 的維護作業，也不是發問的地方。
- **AWS Professional Services**：這是協助企業導入 AWS 的付費顧問服務，不符合免費發問的需求。
- **AWS Support Center**：使用 Basic Support 時，可以在這裡提出帳戶與帳單問題，但不能提出架構這類技術問題。

官方文件：[比較 AWS Support 方案](https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html)

</Quiz>

</ExamMode>

---

👉 回去複習：[CLF 核心名詞閃卡](./clf-flashcards.md)　·　還想練？做 [CLF 綜合模擬考 B 卷](./clf-mock-exam-2.md)
