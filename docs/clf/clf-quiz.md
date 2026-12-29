---
sidebar_position: 7
title: CLF 原創練習題
---

# CLF 原創練習題（仿官方考題風格）

先自己點選答案，再按「**顯示答案與解析**」。本頁對齊 CLF-C02 官方題型：以**雲端概念、安全與合規、技術與服務、帳務定價與支援**四大領域為主，考的是**定義、服務用途、基本判斷與雲端好處**，不會出 SAA 那種複雜架構選型。包含**單選**與**複選**（Choose TWO）兩種題型。題目為**原創**內容（非真實考題）。

<QuizProgress />

<Quiz
  qnum={1}
  total={45}
  question="一家製造商正在盤點準備搬到 AWS 的系統。其中的品管系統每天都要使用，又必須連接廠內的專用設備，明年初就會由開發中的新系統取代，在那之前不能停用。這套品管系統最適合採用哪一種遷移策略？"
  options={[
    '淘汰（Retire）',
    '重構（Refactor）',
    '保留（Retain）',
    '重新託管（Rehost）',
  ]}
  answer={2}>

**正解：C**

遷移時不必把每套系統都搬到雲端。這套系統目前仍要使用，又即將被取代，先**保留（Retain）** 在原本的機房，等新系統上線，是最省時間與費用的做法。

- **淘汰**：這是關閉已經沒有人需要的系統，但這套系統目前每天都要使用。
- **重構**：這是重新設計並改寫程式，適合要長期使用的系統。這套系統明年初就會被取代，不值得投入改寫的成本。
- **重新託管**：這是把系統原樣搬到 AWS。這套系統明年初就會被取代，又要連接廠內的專用設備，現在搬動得不到多少效益。

官方文件：[關於遷移策略（AWS Prescriptive Guidance）](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)

</Quiz>

<Quiz
  qnum={2}
  total={45}
  question="一家物流公司準備把系統搬到 AWS，先依照 AWS Cloud Adoption Framework（AWS CAF）檢查自己是否準備好。結果發現，負責機房的工程師還不熟悉雲端技術，部分職務也需要重新分工。這些問題屬於 AWS CAF 的哪一個觀點？"
  options={[
    '人員（People）',
    '治理（Governance）',
    '營運（Operations）',
    '業務（Business）',
  ]}
  answer={0}>

**正解：A**

**人員（People）** 觀點處理組織的技能、文化與職務分工，訓練員工和調整職務都屬於這裡。AWS CAF 用六個觀點評估整個組織的上雲準備，並規劃轉型的步驟；若要檢視單一工作負載的架構，則使用 AWS Well-Architected Framework。

- **治理**：它關注風險管理與雲端費用管理等控管工作，不處理員工的技能與職務調整。
- **營運**：它關注雲端服務上線後的運作，例如監控與事件處理。題目的缺口是工程師的技能與職務分工。
- **業務**：它確認雲端投資能配合公司的業務目標。題目談的是工程師會不會用、職務如何分工。

官方文件：[AWS Cloud Adoption Framework](https://aws.amazon.com/cloud-adoption-framework/)、[AWS CAF 的基礎能力](https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html)

</Quiz>

<Quiz
  qnum={3}
  total={45}
  question="旅行社的網站只在一台 EC2 執行個體上執行。上週它所在的實體主機故障，網站停擺了一段時間。依責任共擔模型，要避免再發生這種停機，應該由誰做什麼？"
  options={[
    '由 AWS 安排更換故障的實體主機',
    '由客戶安排更換故障的實體主機',
    '由 AWS 把網站部署到多個可用區',
    '由客戶把網站部署到多個可用區',
  ]}
  answer={3}>

**正解：D**

AWS 負責維護實體主機，但**應用程式如何承受主機故障，由客戶設計**。網站部署到多個可用區後，一台主機故障時，其他執行個體仍能繼續服務。

- **由 AWS 更換主機**：這確實是 AWS 的工作，但網站仍只有一台執行個體，下一次主機故障時還是會停擺。
- **由客戶更換主機**：實體硬體由 AWS 擁有與維護，客戶無法更換。
- **由 AWS 部署到多個可用區**：AWS 提供多個可用區，但不會自動把客戶的執行個體複製到其他可用區，要由客戶自己部署。

官方文件：[AWS 責任共擔模型](https://aws.amazon.com/compliance/shared-responsibility-model/)、[Region 與可用區](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html)

</Quiz>

<Quiz
  qnum={4}
  total={45}
  question="支付公司的系統必須符合 PCI DSS。開發團隊想改用一項剛推出的 AWS 服務來處理信用卡資料，決定採用之前，應該先確認哪一件事？"
  options={[
    '這項服務是否預設加密存放在其中的資料',
    '這項服務是否在 AWS 的 PCI DSS 評估範圍內',
    '公司目前的系統是否已通過 PCI DSS 評估',
    '其他 AWS 服務是否已通過 PCI DSS 評估',
  ]}
  answer={1}>

**正解：B**

AWS 的合規評估**以個別服務為單位**，剛推出的服務不一定已經納入 PCI DSS 的範圍。AWS 會依合規計畫公布納入範圍的服務，採用前可以先查詢。

- **是否預設加密**：加密只是 PCI DSS 的要求之一，會加密資料不代表這項服務已納入評估範圍。
- **目前系統的評估結果**：現有系統的評估結果，無法說明還沒採用的新服務是否合規。
- **其他服務的評估結果**：是否納入範圍按服務分別認定，其他服務通過評估，不代表這項新服務已經包含在內。

官方文件：[AWS 合規計畫](https://aws.amazon.com/compliance/programs/)

</Quiz>

<Quiz
  qnum={5}
  total={45}
  question="新的 AWS 帳戶由外部顧問協助開通。顧問離開後，管理員發現 root 使用者有一組存取金鑰，目前沒有任何程式在使用。管理員應該如何處理這組金鑰？"
  options={[
    '把存取金鑰放進公司的離線保險箱',
    '每 90 天輪替一次這組存取金鑰',
    '從 root 使用者刪除這組存取金鑰',
    '把存取金鑰存進 Secrets Manager',
  ]}
  answer={2}>

**正解：C**

root 使用者擁有帳戶的完整權限，金鑰一旦外洩，後果非常嚴重。AWS 建議**不要保留 root 使用者的存取金鑰**；既然沒有程式在使用，就應該直接刪除。

- **離線保管**：金鑰仍然有效，而且顧問手上可能還有同一組金鑰，鎖進保險箱無法消除這個風險。
- **定期輪替**：輪替後仍然留下一組擁有完整權限的金鑰。定期輪替適合 IAM 使用者必須長期使用的金鑰。
- **存進 Secrets Manager**：這適合保管程式需要使用的密碼或金鑰。這組金鑰沒有用途，留著只會增加風險。

官方文件：[AWS 帳戶 root 使用者](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html)、[管理 AWS 存取金鑰的最佳實務](https://docs.aws.amazon.com/general/latest/gr/aws-access-keys-best-practices.html)

</Quiz>

<Quiz
  qnum={6}
  total={45}
  question="一家影音公司把原始影片保存在 S3 Standard，另外存放由原片轉出的預覽影片。預覽影片很少有人看，但點開時要能立刻播放，遺失了也可以重新轉檔。預覽影片採用哪一種 S3 儲存類別最省錢？"
  options={[
    'S3 Standard-IA',
    'S3 Standard',
    'S3 One Zone-IA',
    'S3 Glacier Flexible Retrieval',
  ]}
  answer={2}>

**正解：C**

**S3 One Zone-IA** 把資料存放在單一可用區，儲存單價比 S3 Standard-IA 低，讀取時也不必等待。預覽影片可以重新產生，適合用較低的保護換取較低的費用。

- **S3 Standard-IA**：它把資料存放在多個可用區，適合無法重新產生的檔案。預覽影片可以重新轉檔，不必為這層保護多付費。
- **S3 Standard**：它適合經常讀取的檔案，儲存單價較高。預覽影片很少有人看。
- **S3 Glacier Flexible Retrieval**：它的儲存單價更低，但檔案要先取回才能讀取，最快也要 1 到 5 分鐘，無法立刻播放。

官方文件：[Amazon S3 儲存類別](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)

</Quiz>

<Quiz
  qnum={7}
  total={45}
  question="一個相簿網站用 AWS Lambda 函式處理上傳的照片，平常每分鐘約 10 張。下週的活動預計每分鐘會有 300 張，用量仍在 Lambda 的配額內。團隊應該如何為活動準備這個流程？"
  options={[
    '沿用目前的設定，不做調整',
    '在流程前面加上負載平衡器',
    '把流程搬到一台大型 EC2 執行個體',
    '建立 EC2 Auto Scaling 群組',
  ]}
  answer={0}>

**正解：A**

**Lambda 會隨著請求增加，自動增加同時執行的函式環境**。用量在配額內時，團隊不必事先準備運算資源，活動結束後也不必自行縮減。

- **負載平衡器**：它把請求分配給多個目標，例如一組伺服器。Lambda 會自行擴展，加上它不會提高處理能力。
- **搬到大型執行個體**：這樣團隊要自行管理伺服器，處理能力也受限於這一台的規格。用量仍在配額內，沿用 Lambda 就能應付。
- **Auto Scaling 群組**：它會增減 EC2 執行個體的數量。這個流程由 Lambda 函式處理，團隊沒有執行個體要管理。

官方文件：[了解 Lambda 函式的擴展](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html)

</Quiz>

<Quiz
  qnum={8}
  total={45}
  question="一位新進工程師昨天在 EC2 主控台啟動了一台執行個體。今天她用同一個 IAM 使用者登入，執行個體清單卻是空的，而同事確認那台執行個體仍在運作。她應該先檢查什麼？"
  options={[
    'Security Group 的規則',
    '執行個體的狀態檢查結果',
    '執行個體所在的可用區',
    '主控台目前選擇的 Region',
  ]}
  answer={3}>

**正解：D**

EC2 執行個體屬於建立時所在的 **Region**，主控台的清單只顯示目前所選 Region 的執行個體。切換到昨天使用的 Region，就能看到它。

- **Security Group 規則**：它控制哪些連線能到達執行個體，不影響主控台能不能列出執行個體。
- **狀態檢查**：即使狀態檢查沒有通過，執行個體仍會出現在清單上，而且同事已確認它在運作。
- **可用區**：清單會列出所選 Region 內所有可用區的執行個體，不會因為可用區不同而漏掉。

官方文件：[Region 與可用區](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html)

</Quiz>

<Quiz
  qnum={9}
  total={45}
  question="一個小團隊剛開始使用 AWS，正在決定哪些工作用管理主控台操作，哪些寫成指令碼或範本。下列哪兩項最適合用管理主控台操作？（選兩項）"
  options={[
    '在五個 Region 部署同一套網路設定',
    '為每一位新客戶建立一套相同的環境',
    '查看 CPU 使用率圖表上的一次異常',
    '每天晚上停止所有開發用的執行個體',
    '第一次試用一項翻譯服務的功能',
  ]}
  answer={[2, 4]}>

**正解：C、E**

**管理主控台**適合偶爾進行、需要邊看邊判斷的工作。會重複執行，或每次結果都要相同的工作，寫成指令碼或範本比較省時，也不容易出錯。

- **在五個 Region 部署**：同樣的設定要做五次，同一份範本可以在每個 Region 重複使用。
- **為新客戶建立環境**：每套環境都要相同，用範本建立可以避免手動設定造成的差異。
- **每晚停止執行個體**：這項工作每天重複，寫成指令碼並排程執行，就不必每晚有人登入操作。

官方文件：[什麼是 AWS CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html)、[什麼是 AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html)

</Quiz>

<Quiz
  qnum={10}
  total={45}
  question="連鎖藥局的訂單資料庫在 Amazon RDS 上全年不停運作，未來一年規格也不會改變。公司願意承諾一年以換取折扣，哪一種購買方式能用在這個資料庫？"
  options={[
    'Compute Savings Plans',
    '預留執行個體',
    'Spot 執行個體',
    'EC2 Instance Savings Plans',
  ]}
  answer={1}>

**正解：B**

Amazon RDS 的資料庫執行個體可以購買**預留執行個體**，承諾一年或三年就能換取折扣，適合全年運作、規格固定的資料庫。

- **Compute Savings Plans**：它適用於 EC2、Fargate 與 Lambda 的運算用量，不包含 RDS。資料庫另有專用的 Database Savings Plans。
- **Spot 執行個體**：這是 EC2 的閒置容量，AWS 需要時會收回。RDS 沒有提供這種購買方式。
- **EC2 Instance Savings Plans**：它折抵指定 Region 與執行個體系列的 EC2 用量，不適用於 RDS 資料庫。

官方文件：[Amazon RDS 的預留資料庫執行個體](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithReservedDBInstances.html)、[什麼是 Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html)

</Quiz>

<Quiz
  qnum={11}
  total={45}
  question="一位學生用一台 EC2 執行個體完成了作業，上面的資料都不再需要。執行個體採用預設設定，只有一個 EBS 根磁碟區。她希望之後不再為它支付任何費用，應該怎麼做？"
  options={[
    '休眠（hibernate）執行個體',
    '停止（stop）執行個體',
    '重新啟動（reboot）執行個體',
    '終止（terminate）執行個體',
  ]}
  answer={3}>

**正解：D**

**終止**會刪除執行個體，預設也會一併刪除根磁碟區，運算與儲存費用都不再產生。資料已經不需要，可以放心刪除。

- **休眠**：記憶體內容會寫到 EBS 磁碟區並保留下來，儲存費用會繼續產生。它適合之後要接著原來狀態工作的情況。
- **停止**：運算費用不再產生，但 EBS 磁碟區仍然保留，儲存費用會繼續產生。
- **重新啟動**：執行個體會繼續執行，運算與儲存費用都照常產生。

官方文件：[執行個體終止的運作方式](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/how-ec2-instance-termination-works.html)、[終止執行個體時保留資料](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html)

</Quiz>

<Quiz
  qnum={12}
  total={45}
  question="一個社團在 AWS Budgets 建立每月 50 美元的預算，並設定超過時寄出電子郵件，沒有設定其他動作。這個月到 20 日為止，費用已經超過 50 美元。接下來會發生什麼事？"
  options={[
    '寄出電子郵件，超出的用量不再計費',
    '寄出電子郵件，帳戶暫停到下個月',
    '寄出電子郵件，並停止所有 EC2 執行個體',
    '寄出電子郵件，資源繼續運作並計費',
  ]}
  answer={3}>

**正解：D**

**AWS Budgets 是提醒工具，不是花費上限**。只設定通知時，資源會繼續運作，費用也會繼續增加，要由使用者自行停止不需要的資源。

- **超出的用量不計費**：預算金額不會改變計費方式，超過之後的用量照常收費。
- **帳戶暫停**：超過預算不會影響帳戶的狀態，服務仍可照常使用。
- **停止所有執行個體**：預算可以另外設定停止執行個體的動作，但這個社團只設定了電子郵件。

官方文件：[使用 AWS Budgets 管理費用](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/budgets-managing-costs.html)

</Quiz>

<Quiz
  qnum={13}
  total={45}
  question="一家貿易公司沒有雲端工程師，希望由外部團隊替它把內部系統搬到 AWS，並在搬遷後長期代為維運。最適合尋求哪一項資源？"
  options={[
    'AWS Partner',
    'AWS Enterprise Support',
    'AWS re:Post',
    'AWS Prescriptive Guidance',
  ]}
  answer={0}>

**正解：A**

**AWS Partner** 是加入 AWS 合作夥伴網路（AWS Partner Network）的公司，其中的系統整合商與代管服務商可以實際執行搬遷，並代客戶維運系統。

- **Enterprise Support**：它提供技術支援與技術客戶經理（TAM）的建議，但不會代替客戶搬遷或維運系統。
- **AWS re:Post**：這是由社群與 AWS 專家回答問題的網站，不會承接搬遷或維運工作。
- **AWS Prescriptive Guidance**：它提供遷移策略與實作指南，要由公司自己的工程師照著執行，而這家公司沒有雲端工程師。

官方文件：[AWS 合作夥伴](https://aws.amazon.com/partners/)

</Quiz>

<Quiz
  qnum={14}
  total={45}
  question="集團收購了一間新創公司，並把新創公司的 AWS 帳戶加入自己的 AWS Organizations 組織，其他設定都沒有變動。加入之後，這個帳戶的哪一件事會改變？"
  options={[
    '帳戶的 IAM 使用者可以登入組織其他帳戶',
    '帳戶的費用改由組織的管理帳戶支付',
    '帳戶的 VPC 與組織其他帳戶的 VPC 連通',
    '帳戶的資源移到組織的管理帳戶中',
  ]}
  answer={1}>

**正解：B**

加入組織後，**合併帳單**會把成員帳戶的費用交由管理帳戶統一支付。各帳戶的資源、權限與網路仍然各自獨立。

- **IAM 使用者可登入其他帳戶**：IAM 使用者只屬於自己的帳戶，要存取其他帳戶必須另外設定權限。
- **VPC 互相連通**：VPC 之間要另外設定連線，例如 VPC 對等連線，加入組織不會自動連通。
- **資源移到管理帳戶**：資源會留在原本的帳戶，加入組織不會搬動任何資源。

官方文件：[AWS Organizations 的合併帳單](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html)

</Quiz>

<Quiz
  qnum={15}
  total={45}
  question="新創團隊規劃網站架構時，列出了打算使用的五項 AWS 服務與功能。其中哪兩項本身不另外收費，團隊只需為它們建立的資源付費？（選兩項）"
  options={[
    'AWS CloudFormation',
    'Elastic Load Balancing',
    'Amazon Route 53',
    'NAT gateway',
    'Amazon EC2 Auto Scaling',
  ]}
  answer={[0, 4]}>

**正解：A、E**

用 **AWS CloudFormation** 建立 AWS 資源，或用 **Amazon EC2 Auto Scaling** 調整執行個體數量，服務本身都不另外收費。帳單上的費用來自它們建立的資源，例如 EC2 執行個體與磁碟區。

- **Elastic Load Balancing**：負載平衡器依運作時間與處理的流量收費，後方的執行個體另外計費。
- **Amazon Route 53**：每個託管區域都有月費，DNS 查詢也會依次數計費。
- **NAT gateway**：它依運作時間與處理的資料量收費。

官方文件：[什麼是 Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html)、[什麼是 AWS CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html)

</Quiz>

<Quiz
  qnum={16}
  total={45}
  question="銀行在自己的機房用虛擬化軟體建立了一套平台，各部門可以在網頁上自行申請虛擬機器。所有系統與資料都留在機房，沒有使用任何雲端供應商的服務。依 AWS 的分類，這屬於哪一種部署模型？"
  options={[
    '多雲部署（Multicloud）',
    '混合部署（Hybrid）',
    '地端部署（On-premises）',
    '雲端部署（Cloud）',
  ]}
  answer={2}>

**正解：C**

用虛擬化與資源管理工具，把資源部署在自己的機房，屬於**地端部署**，有時也稱為私有雲。可以自助申請虛擬機器，不會讓它變成雲端部署。

- **多雲部署**：這表示使用兩家以上雲端供應商的服務，但這家銀行一家都沒有使用。
- **混合部署**：這要把地端環境與雲端資源連接起來使用，但這家銀行沒有使用任何雲端服務。
- **雲端部署**：這表示系統在雲端供應商的環境中執行，但這家銀行的系統全部留在自己的機房。

官方文件：[雲端運算的類型（AWS 概觀白皮書）](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html)

</Quiz>

<Quiz
  qnum={17}
  total={45}
  question="一個訂位網站平日每天需要 4 台伺服器，週六與週日每天需要 10 台。搬到 AWS 後，執行個體數量每天依需求自動調整，每台執行一天的費用是 2 美元。一週的運算費用是多少？"
  options={[
    '56 美元',
    '80 美元',
    '98 美元',
    '140 美元',
  ]}
  answer={1}>

**正解：B**

**彈性**讓公司只為每天實際需要的數量付費。平日 4 台 × 5 天 × 2 美元 = 40 美元，週末 10 台 × 2 天 × 2 美元 = 40 美元，合計 80 美元。

- **56 美元**：這是整週都執行 4 台的費用（4 × 7 × 2），少算了週末增加的執行個體。
- **98 美元**：這是用 4 台與 10 台的平均值 7 台計算一整週（7 × 7 × 2）。平日有五天、週末只有兩天，不能直接平均。
- **140 美元**：這是整週都執行 10 台的費用（10 × 7 × 2），等於一直依尖峰準備固定的數量。

官方文件：[雲端運算的六大優勢](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)、[Amazon EC2 定價](https://aws.amazon.com/ec2/pricing/)

</Quiz>

<Quiz
  qnum={18}
  total={45}
  question="動畫公司要在 AWS 上執行每晚的算圖工作。素材沒有存放地點的限制，隔天上班前完成即可，候選的 Region 也都提供所需的服務。選擇 Region 時，公司最應該比較哪一項？"
  options={[
    '各 Region 提供的服務種類',
    '各 Region 的服務價格',
    '各 Region 的資料存放法規',
    '各 Region 與使用者的距離',
  ]}
  answer={1}>

**正解：B**

選擇 Region 時通常會考量法規、延遲、服務與**價格**。前三項在這裡都沒有限制，而同一項服務在不同 Region 的單價可能不同，所以比較價格最有意義。

- **提供的服務種類**：候選的 Region 都已提供所需的服務，再比較種類也分不出高下。
- **資料存放法規**：素材沒有存放地點的限制，法規不會影響這次的選擇。
- **與使用者的距離**：距離會影響延遲，對需要快速回應的系統很重要。算圖工作在隔天上班前完成即可，延遲不是重點。

官方文件：[AWS Region 一覽](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html)、[Amazon EC2 隨需定價](https://aws.amazon.com/ec2/pricing/on-demand/)

</Quiz>

<Quiz
  qnum={19}
  total={45}
  question="開發團隊要在 AWS 上架設一個內部測試網站，資料可以隨時重新產生。可用區故障時，網站停用一兩天沒有關係，費用則要盡量低。最適合的部署方式是？"
  options={[
    '在一個可用區執行兩台 EC2 執行個體',
    '在兩個 Region 各執行一台 EC2 執行個體',
    '在兩個可用區各執行一台 EC2 執行個體',
    '在一個可用區執行一台 EC2 執行個體',
  ]}
  answer={3}>

**正解：D**

**可用性要配合實際需求**，多一份備援就多一份費用。這個網站可以停用一兩天，資料也能重新產生，單一可用區的一台執行個體就足夠。

- **一個可用區兩台**：第二台會增加費用，而這個網站允許停用，不需要備援。
- **兩個 Region 各一台**：這能承受整個 Region 的問題，但費用與管理工作都更多，超過測試網站的需求。
- **兩個可用區各一台**：這能承受一個可用區故障，適合不能中斷的網站。這個網站可以停用一兩天，不必多付一台的費用。

官方文件：[Region 與可用區](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html)、[AWS Well-Architected Framework：可靠性支柱](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html)

</Quiz>

<Quiz
  qnum={20}
  total={45}
  question="線上商店的資料庫與磁碟區都已經加密，但稽核人員發現，顧客在瀏覽器填寫的個人資料是以 HTTP 傳送到網站的負載平衡器。依責任共擔模型，這要由商店自己改善，最適合使用哪一項 AWS 服務？"
  options={[
    'AWS Certificate Manager',
    'AWS KMS',
    'AWS Secrets Manager',
    'AWS WAF',
  ]}
  answer={0}>

**正解：A**

瀏覽器與網站之間改用 HTTPS，就會為**傳輸中的資料**加密。**AWS Certificate Manager** 提供 HTTPS 需要的憑證，並可直接用在負載平衡器上。保護資料的傳輸屬於客戶的責任。

- **AWS KMS**：它管理加密靜態資料所用的金鑰，而資料庫與磁碟區已經加密。這裡沒有保護的是瀏覽器到網站之間的傳輸。
- **AWS Secrets Manager**：它保管程式使用的密碼與金鑰，不會保護顧客與網站之間的連線。
- **AWS WAF**：它依規則檢查並阻擋惡意的網頁請求，不會為傳輸中的資料加密。

官方文件：[什麼是 AWS Certificate Manager](https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html)、[AWS 責任共擔模型](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={21}
  total={45}
  question="稽核人員要一份清單，列出 AWS 帳戶裡每一位 IAM 使用者是否啟用了 MFA，以及密碼上次使用的時間。管理員用哪一種方式可以直接取得？"
  options={[
    '從 AWS Artifact 下載報告',
    '查看 IAM Access Analyzer 的結果',
    '產生並下載 IAM 的憑證報告',
    '匯出 CloudTrail 的事件歷史',
  ]}
  answer={2}>

**正解：C**

**IAM 憑證報告**列出帳戶裡所有 IAM 使用者，以及密碼、存取金鑰與 MFA 的狀態，可以下載成檔案交給稽核人員。

- **AWS Artifact**：那裡提供的是 AWS 自身的合規報告，不包含這個帳戶的 IAM 使用者資訊。
- **IAM Access Analyzer**：它找出可從外部存取的資源，或沒有使用的權限，不會列出每位使用者的 MFA 狀態。
- **CloudTrail 事件歷史**：它列出最近 90 天的帳戶操作，不會整理每位使用者目前是否啟用 MFA。

官方文件：[取得 AWS 帳戶的憑證報告](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html)

</Quiz>

<Quiz
  qnum={22}
  total={45}
  question="一個應用程式在十台 EC2 執行個體上執行，錯誤訊息各自寫在本機的檔案裡。工程師希望把這些訊息集中起來搜尋，並在錯誤變多時收到通知。最適合使用哪一項？"
  options={[
    'VPC Flow Logs',
    'AWS Config',
    'Amazon CloudWatch Logs',
    'AWS CloudTrail',
  ]}
  answer={2}>

**正解：C**

**CloudWatch Logs** 收集各台執行個體的日誌檔，讓工程師在同一個地方搜尋。它可以把錯誤出現的次數轉成指標，再由 CloudWatch 警示發出通知。

- **VPC Flow Logs**：它記錄網路連線的來源、目的地與流量，看不到應用程式的訊息內容。
- **AWS Config**：它記錄資源設定的變更歷史，不收集應用程式執行時的錯誤。
- **AWS CloudTrail**：它記錄對 AWS API 的呼叫，不會收集應用程式自己寫出的錯誤訊息。

官方文件：[什麼是 Amazon CloudWatch Logs](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html)

</Quiz>

<Quiz
  qnum={23}
  total={45}
  question="交易紀錄檔每天都會存進 Amazon S3。依公司規定，檔案存放滿兩年就要刪除，團隊希望這件事自動完成。應該使用 S3 的哪一項功能？"
  options={[
    'S3 版本控制',
    'S3 Lifecycle 規則',
    'S3 Object Lock',
    'S3 Intelligent-Tiering',
  ]}
  answer={1}>

**正解：B**

**S3 Lifecycle** 規則會依物件的存放天數自動執行動作，例如轉到較便宜的儲存類別，或在期滿後刪除。

- **S3 版本控制**：它保留檔案的舊版本，方便在誤刪或覆寫後還原，不會依存放時間刪除檔案。
- **S3 Object Lock**：它在保留期間內防止檔案被刪除或覆寫，保留期滿後不會自動刪除檔案。
- **S3 Intelligent-Tiering**：它依讀取情況自動調整檔案所在的儲存層級，不會刪除檔案。

官方文件：[管理物件的生命週期](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)

</Quiz>

<Quiz
  qnum={24}
  total={45}
  question="一家書店的訂單存放在 Amazon RDS for MySQL。每天下午分析人員查詢大量報表時，結帳就會變慢；報表的資料晚幾秒更新沒有關係。哪一項做法最能解決這個問題？"
  options={[
    '為資料庫建立一個唯讀複本',
    '開啟 RDS 儲存空間自動擴展',
    '延長 RDS 自動備份的保留期間',
    '加入一個 Multi-AZ 待命執行個體',
  ]}
  answer={0}>

**正解：A**

**唯讀複本（read replica）** 是另一個可以查詢的資料庫執行個體，會持續從主庫取得更新。報表改查唯讀複本之後，主庫的資源就留給結帳使用；更新的短暫延遲也在可接受的範圍內。

- **儲存空間自動擴展**：它在磁碟空間快用完時增加容量，題目的問題則是報表查詢太多。
- **延長備份保留期間**：它讓公司可以還原到更早的時間點，報表查詢對主庫的負擔不會改變。
- **Multi-AZ 待命執行個體**：它在主庫故障時接手，平時不接受查詢，報表仍然會占用主庫的資源。

官方文件：[使用唯讀複本](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)

</Quiz>

<Quiz
  qnum={25}
  total={45}
  question="一個團隊有一支 AWS Lambda 函式，另外有一台一直開著的隨需 EC2 執行個體，兩者都使用預設設定。連假一整週沒有任何人使用，也沒有人更動設定。這一週，哪些會產生運算費用？"
  options={[
    '只有 Lambda 函式',
    '只有 EC2 執行個體',
    '函式與執行個體都會',
    '函式與執行個體都不會',
  ]}
  answer={1}>

**正解：B**

Lambda 依**請求次數與執行時間**計費，整週沒有請求，就沒有運算費用。EC2 執行個體只要處於**執行中**，就算沒有人使用也會計費。

- **只有 Lambda 函式**：這支函式整週沒有收到請求，沒有可以計費的執行時間；產生費用的是一直開著的執行個體。
- **兩者都會**：沒有人使用時，函式不會執行，因此不會產生 Lambda 的運算費用。
- **兩者都不會**：執行個體這一週沒有停止，即使沒有人連線，仍然依執行時間計費。

官方文件：[什麼是 AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html)、[Amazon EC2 隨需定價](https://aws.amazon.com/ec2/pricing/on-demand/)

</Quiz>

<Quiz
  qnum={26}
  total={45}
  question="一家台北餐廳的網站放在 AWS 台北 Region 的一台 EC2 執行個體上，客人幾乎都住在台北。午餐時段許多客人同時載入菜單圖片，伺服器忙不過來。在網站前面加上 Amazon CloudFront，最主要的改善是什麼？"
  options={[
    '伺服器的數量隨著流量自動增加',
    '請求會平均分配到多台伺服器',
    '圖片傳送到客人的距離大幅縮短',
    'EC2 要送出的圖片明顯變少',
  ]}
  answer={3}>

**正解：D**

CloudFront 會把圖片**快取**在邊緣節點，之後的請求大多直接由快取回應，不必再送到 EC2。客人本來就在伺服器附近，所以這裡主要的好處是**減輕伺服器的負擔**。

- **自動增加伺服器**：這是 EC2 Auto Scaling 的功能，加上 CloudFront 之後，執行個體仍然只有一台。
- **分配到多台伺服器**：這是 Elastic Load Balancing 的功能，而這個網站只有一台執行個體。
- **傳送距離縮短**：客人與伺服器都在台北，距離本來就很近。客人分散在世界各地時，這會是最明顯的好處。

官方文件：[什麼是 Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)

</Quiz>

<Quiz
  qnum={27}
  total={45}
  question="一家保險公司要把系統分散到十多個新的 AWS 帳戶。管理員沒有管理多帳戶的經驗，希望盡快有一套可以使用的環境，不想自行設計帳戶架構、日誌存放方式與管控規則。最適合的服務是？"
  options={[
    'AWS Config',
    'AWS Organizations',
    'AWS Control Tower',
    'AWS CloudFormation',
  ]}
  answer={2}>

**正解：C**

**AWS Control Tower** 會依最佳實務建立多帳戶環境（landing zone），包含集中存放日誌的帳戶與現成的**控制項（controls）**。它在背後會使用 AWS Organizations 等服務。

- **AWS Config**：它記錄資源的設定並檢查是否合規，不負責建立帳戶與整套環境。
- **AWS Organizations**：它可以建立帳戶並集中管理，但帳戶架構、日誌與管控規則都要由管理員自行設計。
- **AWS CloudFormation**：它依範本建立資源，而多帳戶環境的範本要由沒有經驗的管理員自己撰寫。

官方文件：[什麼是 AWS Control Tower](https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html)

</Quiz>

<Quiz
  qnum={28}
  total={45}
  question="一家設計公司有六個 AWS 帳戶，每位員工在每個帳戶都有一組 IAM 使用者與密碼。公司希望員工只登入一次，就能進入自己有權限的帳戶。最適合的服務是？"
  options={[
    'AWS Resource Access Manager',
    'AWS Organizations',
    'AWS IAM Identity Center',
    'Amazon Cognito',
  ]}
  answer={2}>

**正解：C**

**IAM Identity Center** 讓員工登入一次，就能從同一個入口進入獲准使用的各個帳戶。員工取得的是**臨時憑證**，公司也不必在每個帳戶維護 IAM 使用者。

- **AWS Resource Access Manager**：它讓多個帳戶共用同一份資源，例如子網路，不處理員工的登入。
- **AWS Organizations**：它集中管理多個帳戶並合併帳單，本身不提供員工的登入入口。
- **Amazon Cognito**：它處理 App 或網站會員的註冊與登入，這裡要登入的是使用 AWS 帳戶的員工。

官方文件：[什麼是 IAM Identity Center](https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html)

</Quiz>

<Quiz
  qnum={29}
  total={45}
  question="一位員工的主控台密碼與存取金鑰同時外洩。公司只要求登入主控台時使用 MFA，這位員工的驗證裝置仍在本人手上。在公司處理之前，外人能用哪種方式進入帳戶？"
  options={[
    '只能用密碼登入主控台',
    '只能用存取金鑰呼叫 API',
    '密碼與存取金鑰都能使用',
    '密碼與存取金鑰都不能使用',
  ]}
  answer={1}>

**正解：B**

光有密碼無法登入主控台，因為還缺少 **MFA** 驗證。**存取金鑰**用來從 AWS CLI 或程式呼叫 API，這家公司沒有在這裡要求 MFA，所以外洩的金鑰仍然有效，要立刻停用並換新。

- **只能用密碼**：登入主控台還要通過 MFA 驗證，而驗證裝置仍在員工手上。
- **兩者都能使用**：外人沒有驗證裝置，只憑密碼無法完成主控台的登入。
- **兩者都不能使用**：公司只在登入主控台時要求 MFA，外洩的存取金鑰仍能直接呼叫 API。

官方文件：[管理 IAM 使用者的存取金鑰](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html)、[IAM 的安全最佳實務](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

</Quiz>

<Quiz
  qnum={30}
  total={45}
  question="一家購物網站使用 Application Load Balancer。紀錄顯示，有人把惡意的 SQL 指令填進商品搜尋欄，想讀取資料庫。公司希望在請求到達伺服器之前就擋下。哪一項最適合？"
  options={[
    'Security Group',
    'AWS WAF',
    'Amazon Inspector',
    'AWS Shield Standard',
  ]}
  answer={1}>

**正解：B**

**AWS WAF** 會檢查送往網站的 HTTP 與 HTTPS 請求內容，封鎖帶有 **SQL injection** 特徵的請求。它可以直接與 Application Load Balancer 搭配使用。

- **Security Group**：它依來源、通訊協定與連接埠決定是否放行，看不到搜尋欄裡的 SQL 指令。
- **Amazon Inspector**：它掃描軟體漏洞並列出結果，不會攔下送往網站的請求。
- **AWS Shield Standard**：它防護的是用大量流量癱瘓網站的 DDoS 攻擊，不會檢查單一請求帶了什麼指令。

官方文件：[什麼是 AWS WAF](https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html)

</Quiz>

<Quiz
  qnum={31}
  total={45}
  question="一家公司的網站伺服器放在自家機房，目前沒有使用任何 AWS 資源。公司想借助 AWS 抵擋大量流量的 DDoS 攻擊，但伺服器暫時不會搬移。最適合的做法是？"
  options={[
    '訂閱 AWS Shield Advanced 的防護服務',
    '啟用 Amazon GuardDuty 的威脅偵測',
    '用 AWS Direct Connect 連接機房',
    '讓訪客的流量先經過 Amazon CloudFront',
  ]}
  answer={3}>

**正解：D**

CloudFront 的來源可以是 AWS 以外的伺服器。訪客改為連到 CloudFront 之後，大量的攻擊流量會先由**邊緣節點**與內建的 **AWS Shield Standard** 處理，不會直接湧向機房。

- **AWS Shield Advanced**：它保護的是加入防護的 AWS 資源，例如 CloudFront 散佈或負載平衡器，而這家公司沒有任何 AWS 資源。
- **Amazon GuardDuty**：它分析 AWS 帳戶裡的活動並提出警示，不會替機房的伺服器抵擋流量。
- **AWS Direct Connect**：它是機房與 AWS 之間的專線，訪客與攻擊流量仍然從網際網路直接連到機房。

官方文件：[AWS Shield 的運作方式](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html)、[什麼是 Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)

</Quiz>

<Quiz
  qnum={32}
  total={45}
  question="一家公司使用 AWS 已滿一年。財務主管想在同一張圖表上，看到過去每個月的花費，以及依這些紀錄推估的未來三個月費用。最適合的工具是？"
  options={[
    'AWS Budgets',
    'AWS Cost Explorer',
    'AWS Cost and Usage Report',
    'AWS Pricing Calculator',
  ]}
  answer={1}>

**正解：B**

**AWS Cost Explorer** 用圖表呈現過去的花費，並能依歷史紀錄**預測**接下來的費用。

- **AWS Budgets**：它把花費與設定的金額比較並發出通知，不會畫出未來三個月的費用走勢。
- **AWS Cost and Usage Report**：它提供過去用量與費用的明細檔案，不包含未來費用的預測。
- **AWS Pricing Calculator**：它估算一組規劃中的服務要花多少錢，不會把過去的花費與預測畫在同一張圖上。

官方文件：[使用 AWS Cost Explorer 分析成本](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html)

</Quiz>

<Quiz
  qnum={33}
  total={45}
  question="一家行銷公司每個月的 AWS 用量差異很大，訂不出合理的預算金額。團隊希望某項服務的花費突然偏離平常的模式時，能自動收到通知。最適合的工具是？"
  options={[
    'AWS Cost Anomaly Detection',
    'AWS Compute Optimizer',
    'AWS Trusted Advisor',
    'AWS Budgets',
  ]}
  answer={0}>

**正解：A**

**AWS Cost Anomaly Detection** 用機器學習認識每項服務平常的花費模式，出現**異常花費**時發出通知，不需要先訂出預算金額。

- **AWS Compute Optimizer**：它依使用情況建議合適的執行個體規格，不會留意花費是否偏離平常的模式。
- **AWS Trusted Advisor**：它依最佳實務檢查帳戶並提出建議，不會學習每項服務平常的花費模式。
- **AWS Budgets**：它在花費或預測超過設定的金額時通知，而這家公司的用量起伏太大，訂不出合適的金額。

官方文件：[使用 AWS Cost Anomaly Detection 偵測異常花費](https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html)

</Quiz>

<Quiz
  qnum={34}
  total={45}
  question="一家公司規劃使用一台 Linux EC2 執行個體，採隨需計價並全天 24 小時執行，已經用 AWS Pricing Calculator 估出月費。下列哪一項修改會讓預估的月費增加？"
  options={[
    '改用 Windows Server 作業系統',
    '改用一年期 Savings Plans 計價',
    '改放到同一個 Region 的另一個可用區',
    '改成每天只在日間執行十小時',
  ]}
  answer={0}>

**正解：A**

執行個體類型相同時，隨需的 **Windows Server** 單價已包含**作業系統授權費**，因此比 Linux 高。估算 EC2 費用時，要看作業系統、執行個體類型、執行時間、Region 與計價方式。

- **一年期 Savings Plans**：全天執行的用量很穩定，用一年的承諾換取較低的單價，月費會下降。
- **換到另一個可用區**：同一個 Region 的各個可用區，隨需單價相同，執行個體的月費不會改變。
- **每天執行十小時**：隨需執行個體依執行時間計費，從 24 小時減為 10 小時，月費會下降。

官方文件：[Amazon EC2 隨需定價](https://aws.amazon.com/ec2/pricing/on-demand/)

</Quiz>

<Quiz
  qnum={35}
  total={45}
  question="一家地圖公司每週要處理數百萬張衛星影像。每張影像各自獨立，執行個體突然停止時，那張影像會自動交給另一台重做；完成時間沒有限制，公司也不想做長期承諾。哪一種 EC2 購買方式的費用最低？"
  options={[
    '專用主機',
    '一年期 Savings Plans',
    'Spot 執行個體',
    '隨需執行個體',
  ]}
  answer={2}>

**正解：C**

**Spot 執行個體**使用 AWS 閒置的容量，折扣通常最大，代價是 AWS 可能收回執行個體。每張影像都能單獨重做，所以這項工作**可以承受中斷**。

- **專用主機**：它提供整台專用的實體伺服器，適合綁定主機的軟體授權或法規要求，這項工作沒有這種需求。
- **一年期 Savings Plans**：它用一年的承諾換取折扣，而這家公司不想做長期承諾。
- **隨需執行個體**：它也不需要承諾，但單價通常比 Spot 高出許多；這項工作可以承受中斷，不必多付這筆費用。

官方文件：[Spot 執行個體](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html)

</Quiz>

<Quiz
  qnum={36}
  total={45}
  question="一家公司的訂房網站全年都有穩定的運算用量，願意承諾一年來換取折扣。公司計畫在這一年內換用新一代的執行個體系列，並把系統移到另一個 Region。哪一種購買方式能讓折扣持續適用？"
  options={[
    'Compute Savings Plans',
    '隨需容量預留',
    '標準預留執行個體',
    'EC2 Instance Savings Plans',
  ]}
  answer={0}>

**正解：A**

**Compute Savings Plans** 承諾的是每小時的金額，**不限定執行個體系列、規格大小或 Region**。更換系列或搬到另一個 Region 之後，折扣仍會自動套用。

- **隨需容量預留**：它保留某個可用區的執行個體容量，本身不提供折扣。
- **標準預留執行個體**：它限定購買時的執行個體系列與 Region，公司換用新系列並搬移之後就用不到折扣。
- **EC2 Instance Savings Plans**：它綁定一個 Region 裡的一個執行個體系列，換了系列或搬到另一個 Region，折扣就不再適用。

官方文件：[什麼是 Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html)、[Savings Plans 與預留執行個體的比較](https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-ris.html)

</Quiz>

<Quiz
  qnum={37}
  total={45}
  question="一家線上課程公司打開 AWS Trusted Advisor，發現無法查看成本最佳化的檢查結果。公司只想解鎖全部的檢查項目，不需要專屬的技術客戶經理（TAM），費用越低越好。最適合的支援方案是？"
  options={[
    'AWS Unified Operations',
    'AWS Enterprise Support',
    'AWS Basic Support',
    'AWS Business Support+',
  ]}
  answer={3}>

**正解：D**

**Business Support+** 是提供**全部 Trusted Advisor 檢查**的方案中費用最低的，每個帳戶每月從 29 美元起。

- **Unified Operations**：它是為關鍵任務系統設計的最高等級方案，費用遠超過這家公司的需求。
- **Enterprise Support**：它也提供全部檢查，但每月從 5,000 美元起，而且包含這家公司用不到的 TAM。
- **Basic Support**：它只包含一部分核心檢查，看不到成本最佳化的檢查結果。

官方文件：[比較 AWS Support 方案](https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html)、[AWS Trusted Advisor](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html)

</Quiz>

<Quiz
  qnum={38}
  total={45}
  question="一家證券交易所的撮合系統在交易時段不能中斷。主管要求發生重大事件時，熟悉這套系統的 AWS 專家能在 5 分鐘內回應，預算也已經核准。最適合的支援方案是？"
  options={[
    'AWS Unified Operations',
    'AWS Basic Support',
    'AWS Business Support+',
    'AWS Enterprise Support',
  ]}
  answer={0}>

**正解：A**

**Unified Operations** 是為關鍵任務系統設計的方案，有專屬的專家團隊，重大事件的回應時間是 **5 分鐘**。

- **Basic Support**：它處理帳戶與帳單問題，沒有工程師協助技術案件。
- **Business Support+**：它在關鍵業務系統中斷時 30 分鐘內回應，也沒有熟悉這套系統的專屬團隊。
- **Enterprise Support**：它有專屬的技術客戶經理（TAM），但關鍵案件的回應時間最長是 15 分鐘，達不到 5 分鐘的要求。

官方文件：[比較 AWS Support 方案](https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html)

</Quiz>

<Quiz
  qnum={39}
  total={45}
  question="AWS Trusted Advisor 的檢查結果指出，一個 RDS 資料庫只部署在單一可用區，幾個 EBS 磁碟區也很久沒有建立快照。這些結果屬於哪一個檢查類別？"
  options={[
    '安全性',
    '成本最佳化',
    '容錯能力',
    '效能',
  ]}
  answer={2}>

**正解：C**

**容錯能力**類別檢查系統在發生故障時能不能繼續運作或恢復。只在單一可用區的資料庫沒有待命的執行個體可以接手；快照太舊時，磁碟區故障會遺失較多資料。

- **安全性**：它檢查可能遭到入侵的設定，例如 root 使用者沒有啟用 MFA；題目的兩項結果與存取控制無關。
- **成本最佳化**：它找出可以省下的費用，例如閒置的負載平衡器；改善題目的兩項結果反而會增加費用。
- **效能**：它檢查會拖慢系統的設定，例如使用率過高的執行個體；題目的兩項結果與速度無關。

官方文件：[Trusted Advisor 檢查參考](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor-check-reference.html)、[AWS Trusted Advisor](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html)

</Quiz>

<Quiz
  qnum={40}
  total={45}
  question="一個使用 Basic Support 的帳戶要啟動更多隨需 EC2 執行個體，卻收到錯誤訊息，表示已達到帳戶在這個 Region 的 vCPU 上限。公司應該怎麼做？"
  options={[
    '改在同一個 Region 的另一個可用區啟動',
    '為執行個體購買一年期 Savings Plans',
    '先升級到 AWS Business Support+ 方案',
    '在 Service Quotas 提出增加配額的申請',
  ]}
  answer={3}>

**正解：D**

AWS 為每個帳戶設定**服務配額**，許多配額可以在 **Service Quotas** 申請提高。不論使用哪一種支援方案，都能提出申請。

- **換到另一個可用區**：這個上限依整個 Region 計算，換到另一個可用區不會增加可用的 vCPU 數量。
- **Savings Plans**：它只降低運算的價格，不會提高帳戶可以啟動的 vCPU 數量。
- **升級支援方案**：提高配額不需要付費的支援方案，使用 Basic Support 的帳戶也能提出申請。

官方文件：[申請提高配額](https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html)

</Quiz>

<Quiz
  qnum={41}
  total={45}
  question="一家旅行社的網站訪客只會連到 Application Load Balancer，由它把請求轉給網站伺服器，伺服器再查詢資料庫。公司規定，只有訪客直接連線的元件可以放在公有子網路。網站伺服器與資料庫應該放在哪裡？"
  options={[
    '網站伺服器在公有子網路，資料庫在私有子網路',
    '網站伺服器在私有子網路，資料庫在公有子網路',
    '網站伺服器與資料庫都在公有子網路',
    '網站伺服器與資料庫都在私有子網路',
  ]}
  answer={3}>

**正解：D**

公有子網路有通往 internet gateway 的路由，**私有子網路**沒有。訪客只會直接連到**負載平衡器**，所以網站伺服器與資料庫都放在私有子網路；它們仍然可以在 VPC 內互相連線。

- **只有資料庫在私有子網路**：訪客的請求由負載平衡器轉送，不會直接連到網站伺服器，依規定它不能放在公有子網路。
- **只有網站伺服器在私有子網路**：資料庫只接受網站伺服器的查詢，訪客不會直接連到它，依規定不能放在公有子網路。
- **都在公有子網路**：訪客直接連線的只有負載平衡器，這樣放會讓兩個元件都違反公司的規定。

官方文件：[VPC 的子網路](https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html)

</Quiz>

<Quiz
  qnum={42}
  total={45}
  question="一家工廠在自己的機房使用 AWS Outposts 機架，在廠內執行 AWS 服務。依照責任共擔模型，哪兩項工作由工廠負責？（選兩項）"
  options={[
    '供應機架的電力與網路連線',
    '監控伺服器硬體的運作狀況',
    '更新機架的虛擬化軟體',
    '管制進出機房的人員',
    '更換機架裡故障的硬體',
  ]}
  answer={[0, 3]}>

**正解：A、D**

AWS Outposts 把 AWS 的硬體放進客戶的場地。**機架的硬體與底層軟體由 AWS 維護**，但場地屬於客戶，所以**實體安全、電力與網路連線**由客戶負責。

- **監控硬體狀況**：AWS 會監控機架的硬體，並在需要時安排維護。
- **更新虛擬化軟體**：執行 AWS 服務的底層軟體由 AWS 更新，與 Region 裡的做法相同。
- **更換故障的硬體**：機架的硬體由 AWS 管理，故障時由 AWS 負責更換。

官方文件：[AWS 責任共擔模型](https://aws.amazon.com/compliance/shared-responsibility-model/)、[Outposts 機架的場地需求](https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html)

</Quiz>

<Quiz
  qnum={43}
  total={45}
  question="財務主管比較五年的總成本：自建機房只計入伺服器的採購價，AWS 則計入每月的完整帳單，結論是自建比較便宜。要讓比較公平，自建機房這一邊還應該加上哪兩項？（選兩項）"
  options={[
    '客服人員的薪資支出',
    '開發系統功能的人力',
    '機房的電力與冷卻費用',
    '維修伺服器硬體的人力',
    '從 AWS 傳出資料的費用',
  ]}
  answer={[2, 3]}>

**正解：C、D**

比較時要看**總體擁有成本（TCO）**。自建機房除了買伺服器，還要負擔**電力、冷卻、場地與維護硬體的人力**；使用 AWS 時，這些成本已經反映在服務的價格裡。

- **客服薪資**：這項支出與系統放在哪裡無關，不屬於自建機房的成本。
- **開發功能的人力**：系統放在機房或 AWS 都要投入這些人力，只加在自建這一邊會讓比較失準。
- **資料傳出費用**：這是 AWS 的收費項目，已經包含在每月的完整帳單裡。

官方文件：[AWS 雲端經濟](https://aws.amazon.com/economics/)

</Quiz>

<Quiz
  qnum={44}
  total={45}
  question="一個團隊要存放使用者上傳的檔案，無法預測成長速度。團隊不想事先決定容量，也不想為還沒用到的空間付費。哪兩項服務最符合需求？（選兩項）"
  options={[
    'Amazon EBS',
    'Amazon S3',
    'Amazon FSx for Windows File Server',
    'Amazon EFS',
    'EC2 執行個體儲存',
  ]}
  answer={[1, 3]}>

**正解：B、D**

S3 與 EFS 的容量會**隨著資料自動增減**，並依**實際存放的資料量**計費，不必先設定大小。

- **Amazon EBS**：建立磁碟區時要指定大小，並依指定的大小收費，還沒用到的空間也要付費。
- **FSx for Windows File Server**：建立檔案系統時要指定儲存容量，還沒用到的空間也要付費。
- **EC2 執行個體儲存**：它的容量由執行個體類型決定，不會隨著檔案增加，執行個體停止後資料也會消失。

官方文件：[什麼是 Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html)、[什麼是 Amazon EFS](https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html)

</Quiz>

<Quiz
  qnum={45}
  total={45}
  question="一家公司的 EC2 執行個體已經運作半年。團隊想知道哪些執行個體的規格過大，以及 Savings Plans 承諾多少金額最划算。哪兩項工具會依過去的用量提出這些建議？（選兩項）"
  options={[
    'AWS Budgets',
    'AWS Cost Explorer',
    'AWS Cost and Usage Report',
    'AWS Pricing Calculator',
    'AWS Compute Optimizer',
  ]}
  answer={[1, 4]}>

**正解：B、E**

**Compute Optimizer** 分析執行個體的使用情況，建議合適的規格。**Cost Explorer** 依過去的用量，推薦 Savings Plans 的承諾金額。

- **AWS Budgets**：它在花費超過設定的金額時通知，不會建議執行個體的規格或承諾金額。
- **AWS Cost and Usage Report**：它提供用量與費用的原始明細，要自己分析，不會直接提出建議。
- **AWS Pricing Calculator**：它估算你選定的方案要花多少錢，不會主動找出規格過大的執行個體。

官方文件：[什麼是 AWS Compute Optimizer](https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html)、[Savings Plans 購買建議](https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-recommendations.html)

</Quiz>

---

👉 再練 16 題：[CLF 練習題（二）：其他常考服務](./more-services-quiz.md)

👉 接著挑戰整份模擬考：[CLF 綜合模擬考（65 題）](./clf-mock-exam.md)

🎉 CLF 基礎打好了！想進一步考架構師，接著看 👉 [SAA 考試資訊與讀書計畫](../saa/exam-info.md)
