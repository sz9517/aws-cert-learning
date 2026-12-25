---
sidebar_position: 9
title: CLF 綜合模擬考 B 卷（65 題）
---

# CLF 綜合模擬考 B 卷（65 題）

這是**第二份** CLF-C02 綜合模擬考（B 卷）：65 題全新原創、與第一份完全不同，用來加大練習量、檢驗你是否真的融會貫通。依官方四大領域權重配題：雲端概念、安全與合規、技術與服務、帳務定價與支援。按上方「**開始作答**」開始計時（約 90 分鐘），全部做完後按「**交卷**」即顯示分數與各領域答對率；含少數**複選（Choose TWO）**題，其餘為單選。所有題目皆為**原創**仿風格內容，非真實考題。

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
  question="報稅季期間，一家會計事務所要在 EC2 上執行一套只支援 Windows Server 的軟體，三個月後就不再使用。事務所沒有任何 Windows Server 授權，也不想先付一筆授權費。哪一種做法最適合？"
  options={[
    '先買斷授權，再用於 EC2 執行個體',
    '改用執行 Linux 的 EC2 執行個體',
    '把既有授權帶到 EC2（BYOL）',
    '使用內含授權的 EC2 執行個體',
  ]}
  answer={3}>

**正解：D**

這類執行個體的單價已經包含 **Windows Server 授權費**，隨執行時間計費，終止後就不再收費。原本要先付清的授權費，因此變成**變動支出**。

- **買斷授權**：買斷要先付一筆授權費，而這套軟體只用三個月。
- **改用 Linux**：這樣不需要 Windows 授權，但這套軟體只支援 Windows Server。
- **自帶授權（BYOL）**：這種做法沿用已經買下的授權，但事務所手上沒有任何授權。

官方文件：[Amazon EC2 隨需定價](https://aws.amazon.com/ec2/pricing/on-demand/)

</Quiz>

<Quiz
  qnum={2}
  total={65}
  question="一家線上課程公司把網站搬到 AWS 後，整理出四項改變。哪一項最能說明雲端的彈性（elasticity）？"
  options={[
    '新的測試環境在十分鐘內準備完成',
    '其中一台執行個體故障時，網站仍能瀏覽',
    '影片改由離學員最近的邊緣節點傳送',
    '深夜訪客變少時，執行個體自動減少',
  ]}
  answer={3}>

**正解：D**

**彈性**是指資源隨需求自動增加，也隨需求自動減少。深夜用不到的執行個體會被收回，公司就不必為閒置的容量付費。

- **快速準備測試環境**：這是速度與敏捷性：取得資源的時間縮短了，和資源數量隨需求增減無關。
- **故障時仍能瀏覽**：這是高可用性：部分元件故障時服務不中斷，資源數量並沒有隨需求增減。
- **就近傳送影片**：這是全球基礎設施帶來的低延遲，資源數量並沒有隨需求增減。

官方文件：[什麼是 Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html)、[雲端運算的六大優勢](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

</Quiz>

<Quiz
  qnum={3}
  total={65}
  question="一家公司改用 AWS 滿一年，主管想用一項數字檢查團隊的速度與敏捷性（agility）是否提升。哪一項數字最適合？"
  options={[
    '平均每位使用者每月的雲端費用',
    '從申請測試環境到可使用的天數',
    '伺服器在離峰時段的平均使用率',
    '網站每一季無法正常使用的總分鐘數',
  ]}
  answer={1}>

**正解：B**

**速度與敏捷性**來自縮短取得資源的時間，例如從幾週縮短到幾分鐘。申請的環境越早可以使用，團隊就能越早驗證新想法。

- **每位使用者的費用**：它反映成本效率，費用下降不代表取得資源變快。
- **平均使用率**：它反映容量是否符合需求，和團隊多快能開始工作無關。
- **無法使用的分鐘數**：它反映可用性，也就是服務中斷的程度，看不出團隊多快取得資源。

官方文件：[雲端運算的六大優勢](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

</Quiz>

<Quiz
  qnum={4}
  total={65}
  question="員工在辦公室透過 VPN 連線到 AWS，使用公司的各項系統。這家設計公司的所有系統都在 AWS 上執行，自己的機房已經關閉。這家公司採用的是哪一種部署模型？"
  options={[
    '地端部署（On-premises）',
    '多雲部署（Multicloud）',
    '混合部署（Hybrid）',
    '雲端部署（Cloud）',
  ]}
  answer={3}>

**正解：D**

部署模型看的是系統在哪裡執行。所有系統都在 AWS 上，所以是**雲端部署（Cloud）**；員工用哪一種網路連線，不影響部署模型。

- **地端部署**：這種模型的系統在自己的機房執行，而這家公司的機房已經關閉。
- **多雲部署**：這種模型同時使用兩家以上的雲端供應商，而這家公司的系統都在 AWS 上。
- **混合部署**：這種模型會把一部分系統留在自家機房，並與雲端相連。這裡的 VPN 只是讓員工連線，機房裡已經沒有系統。

官方文件：[什麼是 AWS Site-to-Site VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html)

</Quiz>

<Quiz
  qnum={5}
  total={65}
  question="資訊部門設計了三種標準測試環境。公司希望各部門的同事不必看懂範本，就能自行開設其中一種，而且不能建立這三種以外的資源。最適合的 AWS 服務是？"
  options={[
    'AWS Control Tower',
    'AWS Service Catalog',
    'AWS Systems Manager',
    'AWS CloudFormation',
  ]}
  answer={1}>

**正解：B**

資訊部門可以在 **AWS Service Catalog** 把這三種環境做成核准的產品。同事只有使用這些產品的權限，因此可以自行開設，但無法建立其他資源。

- **AWS Control Tower**：它用來建立並治理多個 AWS 帳戶，題目要提供的是測試環境，不是新的帳戶。
- **AWS Systems Manager**：它主要用來管理已經在執行的伺服器，例如安裝修補程式與執行指令，不是提供標準環境給同事挑選的服務。
- **AWS CloudFormation**：它依照範本建立資源，但同事得自己操作範本，通常也需要建立底層資源的權限，能建立的就不只這三種環境。

官方文件：[AWS Service Catalog 簡介](https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html)

</Quiz>

<Quiz
  qnum={6}
  total={65}
  question="一個團隊在東京 Region 建立了自己的 VPC，目前兩台 EC2 執行個體都在同一個可用區。團隊要在東京的另一個可用區再啟動兩台，並盡量沿用現有資源。哪一項必須為新的可用區另外準備？"
  options={[
    '子網路（subnet）',
    'IAM 角色',
    'Security Group',
    'VPC',
  ]}
  answer={0}>

**正解：A**

每個**子網路**只屬於一個可用區，所以新的可用區要有自己的子網路。**VPC** 涵蓋整個 Region 的可用區，不必重建。

- **IAM 角色**：IAM 是全球服務，同一個角色在任何可用區都能使用。
- **Security Group**：它屬於 VPC，不屬於某個可用區，同一個 VPC 裡的新執行個體可以直接使用。
- **VPC**：它涵蓋 Region 內的所有可用區，團隊在同一個 VPC 新增子網路就可以。

官方文件：[VPC 的子網路](https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html)

</Quiz>

<Quiz
  qnum={7}
  total={65}
  question="動畫工作室的剪輯師都在同一座城市，最近的 AWS Region 在 800 公里外，遠端操作 EC2 工作站時畫面明顯延遲。工作室沒有自己的機房。哪一種 AWS 基礎設施最能縮短這段延遲？"
  options={[
    '另一個可用區（AZ）',
    'AWS Outposts',
    'AWS Local Zones',
    '邊緣節點（Edge Location）',
  ]}
  answer={2}>

**正解：C**

**AWS Local Zones** 把運算與儲存等服務放在大城市附近。工作站改在離剪輯師較近的 Local Zone 執行，操作時的延遲就會縮短。

- **另一個可用區**：同一個 Region 的可用區彼此相距不遠，換一個可用區，離剪輯師仍然大約 800 公里。
- **AWS Outposts**：它把 AWS 的設備安裝在客戶提供的機房，而工作室沒有自己的機房。
- **邊緣節點**：它用來快取內容，或讓流量就近進入 AWS 網路，不能在上面執行 EC2 工作站。

官方文件：[AWS Local Zones 的運作方式](https://docs.aws.amazon.com/local-zones/latest/ug/how-local-zones-work.html)

</Quiz>

<Quiz
  qnum={8}
  total={65}
  question="一家旅行社改用 AWS 後，不再派人更換硬碟與維護空調；過去每三年一次付清的設備費用，也改成每月依用量付款。這兩項改變最能代表雲端的哪兩項優勢？（選兩項）"
  options={[
    '不必預先猜測所需的容量',
    '停止花錢營運與維護資料中心',
    '以變動支出取代固定支出',
    '在幾分鐘內部署到全球各地',
    '享有大規模經濟帶來的低單價',
  ]}
  answer={[1, 2]}>

**正解：B、C**

不再自己維護硬體與空調，是**停止花錢營運與維護資料中心**。把一次付清的設備費改成依用量付款，是**以變動支出取代固定支出**。

- **不必猜測容量**：這說的是資源數量可以隨時調整，題目沒有提到容量買得太多或太少。
- **快速部署到全球**：這說的是在多個 Region 快速上線，題目沒有提到地理位置。
- **大規模經濟**：這說的是 AWS 因為客戶眾多而能降低單價，題目沒有提到單價的變化。

官方文件：[雲端運算的六大優勢](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

</Quiz>

<Quiz
  qnum={9}
  total={65}
  question="一家牙醫診所想透過瀏覽器使用現成的預約系統，費用要列入現有的 AWS 帳單。診所沒有 IT 人員，無法維護伺服器，也無法自行更新軟體。哪一種做法最適合？"
  options={[
    '在 AWS Marketplace 訂閱容器產品',
    '在 AWS Marketplace 訂閱 SaaS 產品',
    '在 Amazon EC2 安裝開放原始碼軟體',
    '在 AWS Marketplace 訂閱 AMI 產品',
  ]}
  answer={1}>

**正解：B**

**SaaS** 產品由供應商執行、維護與更新，診所只要登入使用。在 AWS Marketplace 訂閱，費用會列入 AWS 帳單。

- **容器產品**：它要部署在診所自己的容器環境，後續更新也由診所處理。
- **在 EC2 安裝軟體**：作業系統與軟體都要由診所安裝與更新，而診所沒有 IT 人員。
- **AMI 產品**：它會在診所自己的 EC2 執行個體上執行，伺服器與軟體更新都要由診所處理。

官方文件：[AWS Marketplace 的 AMI 產品](https://docs.aws.amazon.com/marketplace/latest/userguide/ami-products.html)、[AWS 責任共擔模型](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={10}
  total={65}
  question="一家公司使用三種雲端服務：用瀏覽器登入就能使用的記帳軟體、由公司自行管理作業系統的虛擬伺服器，以及上傳程式碼就能讓網站上線的代管服務。依照這個順序，它們各屬於哪一種服務模型？"
  options={[
    'SaaS、IaaS、PaaS',
    'SaaS、PaaS、IaaS',
    'IaaS、PaaS、SaaS',
    'PaaS、IaaS、SaaS',
  ]}
  answer={0}>

**正解：A**

可以直接使用的軟體是 SaaS；自行管理作業系統的虛擬伺服器是 **IaaS**；客戶負責程式碼、底層由供應商管理的是 PaaS。分辨時，先看客戶**還要自己管理哪些部分**。

- **SaaS、PaaS、IaaS**：虛擬伺服器的作業系統由公司自行管理，所以屬於 IaaS；上傳程式碼的代管服務則是 PaaS。
- **IaaS、PaaS、SaaS**：記帳軟體登入後就能使用，屬於 SaaS；公司自行管理作業系統的虛擬伺服器屬於 IaaS。
- **PaaS、IaaS、SaaS**：記帳軟體不需要公司提供程式碼，屬於 SaaS；執行公司程式碼的代管服務是 PaaS。

官方文件：[AWS 責任共擔模型](https://aws.amazon.com/compliance/shared-responsibility-model/)、[什麼是 AWS Elastic Beanstalk（PaaS 的例子）](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html)

</Quiz>

<Quiz
  qnum={11}
  total={65}
  question="一家瑞士銀行與客戶約定，帳戶資料只能存放在瑞士境內。評估後，斯德哥爾摩的費用最低，法蘭克福離多數客戶最近，銀行的其他系統則在愛爾蘭。下列 Region 都有需要的服務，應該選擇哪一個？"
  options={[
    '歐洲（斯德哥爾摩）',
    '歐洲（愛爾蘭）',
    '歐洲（法蘭克福）',
    '歐洲（蘇黎世）',
  ]}
  answer={3}>

**正解：D**

選擇 Region 時，要先滿足**資料存放地點的限制**，再比較費用與延遲。四個 Region 之中，蘇黎世位於瑞士境內。

- **斯德哥爾摩**：它的費用最低，但位於瑞典，資料會離開瑞士。
- **愛爾蘭**：銀行的其他系統在這裡，但資料會存放在瑞士境外，違反與客戶的約定。
- **法蘭克福**：它離多數客戶最近，但位於德國，資料會離開瑞士。

官方文件：[AWS Region 一覽](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html)

</Quiz>

<Quiz
  qnum={12}
  total={65}
  question="一個團隊規定，每次上線只更動一小部分，出問題就能立刻退回；每週也會檢討處理過程，並更新操作手冊。這些做法主要屬於 AWS Well-Architected Framework 的哪一個支柱？"
  options={[
    '可靠性',
    '卓越營運',
    '效能效率',
    '成本最佳化',
  ]}
  answer={1}>

**正解：B**

**卓越營運（Operational Excellence）** 關注團隊如何執行變更、處理事件並持續改善流程。小幅且可退回的變更，以及定期改進操作程序，都是這個支柱的設計原則。

- **可靠性**：它關注系統能否正常運作並從故障中恢復，例如部署到多個可用區。題目談的是團隊執行變更與改善流程的方式。
- **效能效率**：它關注依需求選用合適的資源，題目沒有提到效能或資源類型。
- **成本最佳化**：它關注減少不必要的支出，題目沒有提到費用。

官方文件：[AWS Well-Architected 的六大支柱](https://aws.amazon.com/architecture/well-architected/)、[AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)

</Quiz>

<Quiz
  qnum={13}
  total={65}
  question="一個訂單系統目前只在一個可用區執行。公司希望整個可用區故障時，訂單仍能照常處理；這次不必防範整個 Region 故障，也不想多維護一個 Region。哪一種做法最適合？"
  options={[
    '在同一個 Region 的三個可用區執行系統',
    '在兩個 Region 同時執行整套系統',
    '在同一個可用區執行三倍的執行個體',
    '每晚建立快照，需要時換可用區還原',
  ]}
  answer={0}>

**正解：A**

每個可用區都有獨立的供電與網路。系統同時在**多個可用區**執行時，其中一個故障，其他可用區仍會繼續處理訂單。

- **兩個 Region**：它也能承受可用區故障，但要多維護一個 Region，而公司不需要也不想這樣做。
- **在同一個可用區加開執行個體**：它能應付單台執行個體故障，但整個可用區故障時，所有執行個體會一起停止。
- **每晚建立快照**：還原需要時間，也會遺失快照之後的訂單，系統無法照常處理。

官方文件：[Region 與可用區](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html)、[AWS Well-Architected Framework：可靠性支柱](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html)

</Quiz>

<Quiz
  qnum={14}
  total={65}
  question="一個團隊習慣在主控台手動調整正式環境，曾兩次改錯設定，事後才發現。主管要求，之後每項變更都要先經過另一位同事同意再生效，也要查得到每個舊版本的內容。哪一種做法最適合？"
  options={[
    '用 IAM 政策限制能做變更的人員',
    '把資源範本放進 Git，審查後再部署',
    '用 AWS Config 規則檢查每一項變更',
    '用 AWS CloudTrail 記錄每一項變更',
  ]}
  answer={1}>

**正解：B**

把基礎設施寫成範本並放進 Git，就是**基礎設施即程式碼（IaC）**。變更在部署之前經過審查，每個舊版本也都留在 Git 的紀錄裡。

- **IAM 政策**：它決定誰可以變更，但有權限的人仍能直接改動，也不會保留舊版本的內容。
- **AWS Config 規則**：它依照規則自動評估資源設定，不會先把變更交給同事審查。
- **AWS CloudTrail**：它記錄已經執行的操作，無法讓同事在變更生效前先審查。

官方文件：[AWS CloudFormation 最佳實務](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/best-practices.html)

</Quiz>

<Quiz
  qnum={15}
  total={65}
  question="一家公司的 12 台隨需執行個體整年不停運作，各自執行不同的系統，CPU 與記憶體使用率都只有 10% 左右。公司想降低費用，但不想簽訂長期承諾，系統也只能在排定的維護時段停機。哪一種做法最適合？"
  options={[
    '全部改用 Spot 執行個體',
    '用 Auto Scaling 在離峰減少台數',
    '購買一年期的預留執行個體',
    '換成規格較小的執行個體類型',
  ]}
  answer={3}>

**正解：D**

隨需執行個體依規格與執行時間計費，CPU 閒置時也照樣收費。使用率長期只有 10% 左右，代表規格選得太大；換成較小的規格稱為**合理調整規格（rightsizing）**，費用會直接降低。

- **Spot 執行個體**：AWS 需要容量時可能隨時收回，而這些系統只能在維護時段停機。
- **Auto Scaling**：每台執行不同的系統，減少台數會讓其中一個系統停止服務。
- **預留執行個體**：這項折扣以一年的承諾為條件，而且公司仍要為用不到的規格付費。

官方文件：[什麼是 AWS Compute Optimizer](https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html)、[變更執行個體類型](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-resize.html)

</Quiz>

<Quiz
  qnum={16}
  total={65}
  question="一位工程師的公務筆電有瀏覽器，但公司禁止安裝任何軟體。他要用圖表查看本月的 AWS 費用，也要執行同事寫好的幾行 AWS CLI 指令。應該使用哪兩項？（選兩項）"
  options={[
    'AWS CloudFormation',
    'AWS CloudShell',
    'AWS SDK',
    '本機的 AWS CLI',
    'AWS 管理主控台',
  ]}
  answer={[1, 4]}>

**正解：B、E**

**AWS 管理主控台**在瀏覽器裡用圖表顯示費用。**AWS CloudShell** 也在瀏覽器裡使用，而且已經裝好 AWS CLI，筆電上不必安裝任何軟體。

- **AWS CloudFormation**：它依照範本建立資源，不會執行 CLI 指令，也不顯示費用圖表。
- **AWS SDK**：它用來在自己寫的程式裡呼叫 AWS，不是拿來執行現成的 CLI 指令或顯示費用圖表。
- **本機的 AWS CLI**：它能執行這些指令，但要先安裝在筆電上，公司不允許。

官方文件：[AWS CloudShell 使用者指南](https://docs.aws.amazon.com/cloudshell/latest/userguide/welcome.html)

</Quiz>

## 第二部分　安全與合規

<Quiz
  qnum={17}
  total={65}
  question="EC2 的實體主機上，有一套軟體負責把一台主機分成多台虛擬機器，這套軟體需要安裝安全更新。一家公司有 30 台執行個體正在這些主機上執行。誰負責安裝這項更新？"
  options={[
    '由 AWS 單獨負責',
    '由這家公司單獨負責',
    '由 AWS 與公司共同負責',
    '由作業系統的廠商負責',
  ]}
  answer={0}>

**正解：A**

從機房、實體主機到虛擬化層，都屬於**雲端本身的安全**，由 AWS 負責維護。公司要負責的是執行個體裡的作業系統、應用程式與資料。

- **這家公司**：公司要修補的是執行個體裡的作業系統，並沒有權限登入底層的實體主機。
- **雙方共同負責**：雙方各有要修補的部分，但這項更新只涉及實體主機，完全屬於 AWS 的範圍。
- **作業系統的廠商**：廠商會為自己的作業系統發布更新，但不會維護 AWS 的實體主機。

官方文件：[AWS 責任共擔模型](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={18}
  total={65}
  question="員工昨天誤刪了一張資料表。這套資料庫是公司在 EC2 執行個體上自行安裝的，資料存放在 EBS 磁碟區，從來沒有設定過備份。公司詢問 AWS 能否救回資料表，最可能的結果是？"
  options={[
    'AWS 用資料庫的自動備份還原資料表',
    'AWS 用每日的 EBS 快照還原資料表',
    'AWS 沒有可以還原這張資料表的備份',
    'AWS 用另一個可用區的副本還原資料表',
  ]}
  answer={2}>

**正解：C**

在 EC2 上自行安裝的資料庫，**資料與備份都由客戶負責**。公司從未建立快照或其他備份，AWS 就沒有可以還原的內容。

- **資料庫的自動備份**：自動備份是 Amazon RDS 等受管資料庫的功能，而這套資料庫是公司自己安裝的。
- **每日的 EBS 快照**：快照要由公司自己建立或排程，而公司從來沒有設定過備份。
- **另一個可用區的副本**：一般的 EBS 磁碟區只在同一個可用區內保留副本，而且刪除也會同步到副本。

官方文件：[AWS 責任共擔模型](https://aws.amazon.com/compliance/shared-responsibility-model/)、[Amazon EBS 快照](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html)

</Quiz>

<Quiz
  qnum={19}
  total={65}
  question="一家新創公司的 AWS 帳戶，是用工程師小陳的私人信箱註冊的，而小陳下週離職。root 使用者已啟用 MFA，裝置由公司保管，也沒有任何存取金鑰。公司最應該先做哪一件事？"
  options={[
    '變更 root 使用者的電子郵件地址',
    '變更 root 使用者的登入密碼',
    '刪除 root 使用者的存取金鑰',
    '為 root 使用者註冊 MFA 裝置',
  ]}
  answer={0}>

**正解：A**

root 使用者以**註冊的電子郵件地址**登入，重設密碼的信與重要通知也會寄到這個信箱。改成公司管理的信箱，小陳離職後，公司仍能掌握整個帳戶。

- **變更密碼**：換密碼有幫助，但重設密碼的信仍會寄到小陳的私人信箱，公司還是無法完全掌握帳戶。
- **刪除存取金鑰**：root 使用者沒有任何存取金鑰，這個動作不會帶來改變。
- **註冊 MFA 裝置**：MFA 已經啟用，裝置也在公司手上，真正的風險在信箱。

官方文件：[更新 AWS 帳戶的主要電子郵件地址](https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-root-user-email.html)、[AWS 帳戶 root 使用者](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html)

</Quiz>

<Quiz
  qnum={20}
  total={65}
  question="一位外包設計師的 IAM 使用者屬於某個群組，群組的政策允許讀取與上傳一個 S3 貯體的檔案。合約暫停期間，管理員在這個 IAM 使用者上附加政策，明確拒絕所有 S3 動作。設計師現在對這個貯體能做什麼？"
  options={[
    '可以讀取，也可以上傳',
    '可以讀取，但不能上傳',
    '不能讀取，但可以上傳',
    '不能讀取，也不能上傳',
  ]}
  answer={3}>

**正解：D**

IAM 會一起評估使用者與群組的所有政策。只要其中一個政策**明確拒絕**某個動作，就算其他政策允許，結果仍是拒絕。

- **可以讀取，也可以上傳**：群組的允許仍然存在，但使用者政策裡的明確拒絕優先。
- **可以讀取，但不能上傳**：明確拒絕涵蓋所有 S3 動作，讀取也包含在內。
- **不能讀取，但可以上傳**：明確拒絕涵蓋所有 S3 動作，上傳也包含在內。

官方文件：[IAM 政策評估邏輯](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)、[明確拒絕與隱含拒絕的差別](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html)

</Quiz>

<Quiz
  qnum={21}
  total={65}
  question="稽核人員要求一家診所證明，存放病歷的 AWS 機房有門禁管制與監視設備。診所最適合怎麼做？"
  options={[
    '從 AWS Config 匯出資源的合規結果',
    '向 AWS 申請進入機房進行現場查核',
    '從 AWS Artifact 下載 AWS 的稽核報告',
    '從 AWS CloudTrail 匯出帳戶活動紀錄',
  ]}
  answer={2}>

**正解：C**

機房的實體安全由 AWS 負責，並由獨立的稽核單位查核。**AWS Artifact** 提供這些報告，例如 SOC 報告，診所可以下載後交給稽核人員。

- **AWS Config**：它評估診所自己的資源設定，無法證明 AWS 機房的實體安全。
- **現場查核**：AWS 機房存放許多客戶的資料，一般不開放客戶到現場查核，而是由獨立稽核單位的報告提供證明。
- **AWS CloudTrail**：它記錄帳戶裡的 API 操作，不包含機房的人員進出。

官方文件：[AWS Artifact](https://aws.amazon.com/artifact/)、[AWS 責任共擔模型](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={22}
  total={65}
  question="主管想知道，昨天是誰在主控台更改了一個 Security Group 的規則。這個 AWS 帳戶從未啟用過任何稽核或記錄功能。應該怎麼查？"
  options={[
    '查看 AWS CloudTrail 的事件歷史',
    '啟用 AWS Config 並查看資源時間軸',
    '查看 AWS Health Dashboard 的事件',
    '建立 CloudTrail 線索並查看紀錄檔',
  ]}
  answer={0}>

**正解：A**

**CloudTrail 事件歷史**預設會保留最近 90 天的管理事件，不必事先設定。更改規則的紀錄會顯示操作者的身分與時間。

- **AWS Config**：它從啟用之後開始記錄設定的變化，看不到昨天的變更。
- **AWS Health Dashboard**：它顯示影響帳戶的 AWS 服務事件與維護通知，不記錄使用者的操作。
- **建立線索（trail）**：線索從建立之後開始把事件存到 S3，不會包含昨天的操作。

官方文件：[檢視 CloudTrail 事件歷史](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html)

</Quiz>

<Quiz
  qnum={23}
  total={65}
  question="一家公司用 AWS Config 規則檢查 EBS 磁碟區是否加密，沒有設定自動修正。某天，一位工程師建立了一個未加密的磁碟區。結果會是什麼？"
  options={[
    '磁碟區建立失敗，並顯示權限不足',
    '磁碟區建立成功，並在檢查後被刪除',
    '磁碟區建立成功，並被標示為不合規',
    '磁碟區建立成功，並自動改為已加密',
  ]}
  answer={2}>

**正解：C**

**AWS Config** 規則負責檢查與標示。資源不符合規則時會被列為**不合規**，但規則不會阻止建立，也不會自行更改資源。

- **建立失敗**：規則只檢查資源的設定，不會攔下建立的動作。要事先禁止，可以用 IAM 政策或服務控制政策（SCP）。
- **檢查後刪除**：刪除資源屬於修正動作，這家公司沒有設定，所以磁碟區會繼續存在。
- **自動加密**：題目說明沒有設定自動修正。想讓新的磁碟區一律加密，可以啟用 EBS 預設加密。

官方文件：[用 AWS Config 規則評估資源](https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config.html)

</Quiz>

<Quiz
  qnum={24}
  total={65}
  question="一家連鎖飯店的 AWS Organizations 組織有 30 個帳戶，各團隊自行設定 AWS WAF，規則都不一樣。資安團隊想改用同一組規則，之後新增的帳戶也要自動套用。最適合的服務是？"
  options={[
    'AWS Firewall Manager',
    'AWS Security Hub',
    'AWS Control Tower',
    'AWS Network Firewall',
  ]}
  answer={0}>

**正解：A**

**AWS Firewall Manager** 可以從一個地方，為組織內的帳戶設定共同的防火牆規則，包含 AWS WAF 規則。之後加入的帳戶與資源也會**自動套用**。

- **AWS Security Hub**：它彙整各帳戶的資安問題並排出優先順序，不會替各帳戶部署 WAF 規則。
- **AWS Control Tower**：它用來建立和治理多帳戶環境，例如為新帳戶套用基本的控制措施，不負責管理 WAF 規則的內容。
- **AWS Network Firewall**：它過濾進出 VPC 的網路流量，不會把 WAF 規則套用到各個帳戶。

官方文件：[AWS Firewall Manager](https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html)

</Quiz>

<Quiz
  qnum={25}
  total={65}
  question="一家線上遊戲公司曾因 DDoS 攻擊停擺。它已有 Enterprise Support 方案，現在打算訂閱 AWS Shield Advanced。和原本就有的 Shield Standard 相比，會多得到哪兩項？（選兩項）"
  options={[
    '自動掃描 EC2 執行個體的漏洞',
    '攻擊時由 AWS 的應變團隊協助處理',
    '分析帳戶活動並標示可疑的行為',
    '可申請抵減因攻擊而增加的用量費用',
    '自動抵擋常見的網路層攻擊',
  ]}
  answer={[1, 3]}>

**正解：B、D**

**Shield Standard** 自動提供給所有客戶，抵擋常見的網路層與傳輸層攻擊。付費的 **Shield Advanced** 再加上應變團隊的協助，以及攻擊造成用量暴增時的費用保護。要使用應變團隊，帳戶還要有符合條件的付費支援方案，這家公司的 Enterprise Support 已經符合。

- **掃描 EC2 漏洞**：這是 Amazon Inspector 的工作，不屬於 Shield 的 DDoS 防護。
- **分析帳戶活動**：這是 Amazon GuardDuty 的工作，Shield 處理的是湧入的大量流量。
- **抵擋常見的網路層攻擊**：Shield Standard 已經為所有 AWS 客戶提供這項防護，所以不是訂閱後多出來的。

官方文件：[AWS Shield 與 Shield Advanced 的運作方式](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html)

</Quiz>

<Quiz
  qnum={26}
  total={65}
  question="一家公司開始使用 AWS Secrets Manager，並列出四項需要妥善保管的資訊。哪一項最適合存放在裡面，並設定定期自動輪替？"
  options={[
    '員工登入 AWS 主控台所用的密碼',
    '網站提供 HTTPS 連線所用的憑證',
    '應用程式連線資料庫所用的密碼',
    '公司加密 EBS 磁碟區所用的金鑰',
  ]}
  answer={2}>

**正解：C**

**Secrets Manager** 保管應用程式執行時要取用的機密，例如資料庫密碼與 API 金鑰，並能**自動輪替**。程式在執行時取得目前的值，所以更換密碼不用改程式。

- **員工的登入密碼**：員工的登入由 IAM Identity Center 或 IAM 管理，密碼也應該只有本人知道。
- **HTTPS 憑證**：網站憑證適合交給 AWS Certificate Manager（ACM），它能簽發憑證並自動續期。
- **加密金鑰**：加密磁碟區的金鑰由 AWS KMS 建立和管理，也由它負責輪替。

官方文件：[什麼是 AWS Secrets Manager](https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html)、[輪替 Secrets Manager 的機密](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html)

</Quiz>

<Quiz
  qnum={27}
  total={65}
  question="一家診所要把檢查報告存進新建立的 S3 貯體。規定只要求檔案在儲存時已加密，沒有指定金鑰由誰管理。診所希望設定工作最少，應該怎麼做？"
  options={[
    '建立 AWS CloudHSM 叢集，並存放金鑰',
    '在自己的電腦先加密檔案，再上傳到貯體',
    '沿用貯體的預設設定，並直接上傳檔案',
    '建立 KMS 客戶託管金鑰，並套用到貯體',
  ]}
  answer={2}>

**正解：C**

S3 會自動加密每一個新物件，預設使用 **S3 託管金鑰（SSE-S3）**，不必設定，也不另外收費。規定只要求**靜態加密**，預設值就已經符合。

- **AWS CloudHSM**：它提供專屬的金鑰硬體，適合規範有這種要求的情況。這裡沒有這項要求，設定工作也多出許多。
- **先在自己的電腦加密**：診所要自己處理加密與解密，還要保管金鑰，工作比使用預設值多。
- **KMS 客戶託管金鑰**：它也能加密檔案，但要多建立和管理一把金鑰。規定要求自行控管金鑰時，這是合適的做法。

官方文件：[S3 貯體的預設加密](https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html)

</Quiz>

<Quiz
  qnum={28}
  total={65}
  question="新聞報導一個常用的開放原始碼套件有嚴重漏洞。一家公司想知道自己的 EC2 執行個體和 Amazon ECR 映像檔中，哪些含有受影響的版本，以後公布的漏洞也希望自動比對。應該使用哪項服務？"
  options={[
    'Amazon GuardDuty',
    'AWS Config',
    'Amazon Macie',
    'Amazon Inspector',
  ]}
  answer={3}>

**正解：D**

**Amazon Inspector** 會盤點執行個體與容器映像檔中的軟體套件，並和已公布的漏洞比對。有新漏洞公布時，它會**自動重新評估**。

- **Amazon GuardDuty**：它從日誌與活動中找出可疑行為，例如連線到惡意網域，不會列出含有漏洞的套件版本。
- **AWS Config**：它檢查資源的設定是否符合規則，不會把套件版本和已公布的漏洞比對。
- **Amazon Macie**：它在 S3 中尋找個資等敏感資料，不檢查執行個體或映像檔裡的軟體。

官方文件：[什麼是 Amazon Inspector](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html)

</Quiz>

<Quiz
  qnum={29}
  total={65}
  question="一家公司已經使用 Amazon GuardDuty。收到警示後，資安人員想用圖表回顧相關的使用者、IP 位址與資源之間有哪些往來，找出事件從哪裡開始。最適合再加上哪項服務？"
  options={[
    'Amazon Inspector',
    'Amazon Detective',
    'AWS Security Hub',
    'AWS CloudTrail',
  ]}
  answer={1}>

**正解：B**

**Amazon Detective** 會彙整 CloudTrail、VPC Flow Logs 與 GuardDuty 的資料，把使用者、IP 位址與資源的往來做成圖表，用來**調查事件的起因**。

- **Amazon Inspector**：它掃描軟體漏洞，不分析使用者與 IP 位址的活動。
- **AWS Security Hub**：它彙整各項資安服務的發現並排出優先順序，重點是先處理哪些問題，不是還原單一事件的經過。
- **AWS CloudTrail**：它保存 API 呼叫的紀錄，但不會把使用者、IP 位址與資源的關係整理成圖表，資安人員要自己逐筆比對。

官方文件：[Amazon Detective 的調查功能](https://docs.aws.amazon.com/detective/latest/userguide/detective-investigation-about.html)

</Quiz>

<Quiz
  qnum={30}
  total={65}
  question="一個在 EC2 執行個體上執行的縮圖程式，一直用某位工程師的存取金鑰讀取 S3 貯體。這位工程師即將離職，公司也不想再讓程式使用長期金鑰。最好的做法是？"
  options={[
    '為執行個體指派可讀取該貯體的 IAM 角色',
    '為程式建立專用的 IAM 使用者和存取金鑰',
    '在 Security Group 開放對 S3 的連線',
    '把現有的存取金鑰改存到 Secrets Manager',
  ]}
  answer={0}>

**正解：A**

**IAM 角色**會提供自動更新的**臨時憑證**，程式不需要保存任何金鑰，也不受人員異動影響。

- **專用的 IAM 使用者**：專用的使用者不受工程師離職影響，但它的存取金鑰仍然是長期金鑰。
- **Security Group**：它只控制網路流量能否通過，不會給程式讀取貯體的權限。
- **改存到 Secrets Manager**：保管的位置變了，程式用的還是工程師的長期金鑰，他的 IAM 使用者刪除後就會失效。

官方文件：[用 IAM 角色授權 EC2 上的應用程式](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html)

</Quiz>

<Quiz
  qnum={31}
  total={65}
  question="一家新創公司只有一個獨立的 AWS 帳戶，沒有加入任何組織。公司要限制實習生只能使用東京 Region，其他同事的權限維持不變。最合適的做法是？"
  options={[
    '對帳戶套用限制 Region 的服務控制政策（SCP）',
    '用 AWS Config 規則檢查其他 Region 的資源',
    '用 AWS Control Tower 拒絕使用其他 Region',
    '在 IAM 群組附加限制 Region 的政策',
  ]}
  answer={3}>

**正解：D**

只想限制少數使用者時，把他們放進同一個 **IAM 群組**，再為群組附加政策就能做到。政策可以拒絕東京以外的 Region，其他同事不受影響。

- **服務控制政策（SCP）**：它要透過 AWS Organizations 使用，這個帳戶沒有加入組織。它也是為整個帳戶設定上限，不是針對幾位使用者。
- **AWS Config 規則**：它在資源建立之後檢查並標示，實習生仍然能在其他 Region 建立資源。
- **AWS Control Tower**：它用來治理組織內的多個帳戶，Region 的限制會影響整個帳戶，不是只有實習生。

官方文件：[AWS 全域條件鍵，包含 aws:RequestedRegion](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html)、[服務控制政策（SCP）](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)

</Quiz>

<Quiz
  qnum={32}
  total={65}
  question="一款健身 App 要讓會員自行註冊帳號，登入時除了密碼，還要輸入手機收到的驗證碼。會員不會直接使用 AWS。最適合用哪一項來管理這些會員？"
  options={[
    'AWS Directory Service',
    'IAM 使用者搭配 MFA',
    'AWS IAM Identity Center',
    'Amazon Cognito',
  ]}
  answer={3}>

**正解：D**

**Amazon Cognito** 為網站與行動 App 的使用者提供註冊、登入與 MFA。**IAM** 管理的則是誰能操作 AWS 資源。

- **AWS Directory Service**：它在 AWS 上提供 Microsoft Active Directory，用來管理公司內部的使用者與電腦。
- **IAM 使用者搭配 MFA**：IAM 使用者是給要操作 AWS 帳戶的人員或程式使用，不適合當成 App 的會員帳號。
- **AWS IAM Identity Center**：它讓公司的員工以單一登入使用 AWS 帳戶與公司的應用程式，不是讓一般會員自行註冊。

官方文件：[什麼是 Amazon Cognito](https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html)、[為使用者池加上 MFA](https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-mfa.html)

</Quiz>

<Quiz
  qnum={33}
  total={65}
  question="一家支付公司要準備 PCI DSS 稽核。公司想先自動檢查自己帳戶裡的資源設定，看看符合多少項 PCI DSS 要求，並取得一個分數。最適合的服務是？"
  options={[
    'AWS Trusted Advisor',
    'AWS Artifact',
    'AWS Security Hub CSPM',
    'Amazon Inspector',
  ]}
  answer={2}>

**正解：C**

合規也是共同責任：AWS 負責基礎設施，公司要檢查自己的設定。**Security Hub CSPM** 會依 PCI DSS 等標準**自動檢查帳戶內的資源**，並算出分數。

- **AWS Trusted Advisor**：它依 AWS 最佳實務提出成本、安全與效能等建議，不是依 PCI DSS 的要求計算分數。
- **AWS Artifact**：它提供 AWS 本身的稽核報告，看不出這家公司的資源設定是否符合要求。
- **Amazon Inspector**：它找出軟體漏洞與意外的網路曝露，不會依 PCI DSS 檢查帳戶內的各種設定。

官方文件：[Security Hub CSPM 的安全標準](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards.html)、[Security Hub CSPM 標準參考](https://docs.aws.amazon.com/securityhub/latest/userguide/standards-reference.html)

</Quiz>

<Quiz
  qnum={34}
  total={65}
  question="有同事認為，把訂單通知程式從 EC2 改成 AWS Lambda 函式之後，安全工作就全部由 AWS 負責。其實哪兩項仍然要由公司處理？（選兩項）"
  options={[
    '設定函式可以存取哪些資源',
    '更換故障的實體伺服器',
    '修補執行函式的作業系統',
    '更新函式使用的第三方套件',
    '隔離不同 AWS 客戶的執行環境',
  ]}
  answer={[0, 3]}>

**正解：A、D**

改用 Lambda 之後，伺服器與作業系統由 AWS 負責，但**雲端中的安全**仍有一部分屬於客戶：自己的**程式碼與套件**，以及函式的**存取權限**。

- **更換實體伺服器**：資料中心的硬體由 AWS 負責，使用 EC2 時就已經是這樣。
- **修補作業系統**：Lambda 底層的作業系統由 AWS 維護。使用 EC2 時，這項工作要由公司處理。
- **隔離執行環境**：把不同 AWS 客戶的執行環境隔開是 AWS 的責任，公司不必設定。

官方文件：[AWS 責任共擔模型](https://aws.amazon.com/compliance/shared-responsibility-model/)、[Lambda 執行角色](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html)

</Quiz>

<Quiz
  qnum={35}
  total={65}
  question="一台對外公開的 EC2 網頁伺服器，Security Group 的傳入規則允許所有人的 HTTPS 連線，傳出規則已全部刪除。子網路使用 VPC 預設的 Network ACL，規則沒有改過；網頁內容都存放在這台伺服器上。訪客開啟網頁時，結果會是什麼？"
  options={[
    '請求在抵達伺服器之前就被擋下',
    '請求抵達伺服器，網頁也正常顯示',
    '網頁能顯示，但只限 VPC 內的使用者',
    '請求抵達伺服器，但回應送不出去',
  ]}
  answer={1}>

**正解：B**

Security Group 是**有狀態**的：傳入的連線獲准之後，它的回應會自動放行，不受傳出規則限制。

- **請求被擋下**：傳入規則允許 HTTPS，預設的 Network ACL 也允許所有流量，所以請求可以抵達伺服器。
- **只限 VPC 內的使用者**：傳入規則允許所有人連線，沒有把來源限制在 VPC 內。
- **回應送不出去**：Security Group 會記住獲准的連線，並自動放行它的回應。Network ACL 沒有這種機制，傳入與傳出都要有允許的規則。

官方文件：[用 Security Group 控制 AWS 資源的流量](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html)、[Security Group 的連線追蹤](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html)

</Quiz>

## 第三部分　技術與服務

<Quiz
  qnum={36}
  total={65}
  question="每個月，一家製藥公司要模擬數千種分子。每一種都是獨立的運算，需要 5 小時。研究人員不想自己開關伺服器，也不想自己安排哪個運算先執行。最適合的服務是？"
  options={[
    'AWS Elastic Beanstalk',
    'AWS Batch',
    'AWS Step Functions',
    'AWS Lambda',
  ]}
  answer={1}>

**正解：B**

**AWS Batch** 會把送出的工作排入佇列，準備合適數量的運算資源來執行，全部完成後再釋放。它適合大量、各自獨立、執行時間長的**批次運算**。

- **AWS Elastic Beanstalk**：它用來部署和執行網站等 Web 應用程式，不是用來排程大量的運算工作。
- **AWS Step Functions**：它安排流程中各個步驟的順序，本身不提供執行模擬所需的運算資源。
- **AWS Lambda**：它也不用管理伺服器，但函式一次執行的時間上限遠低於 5 小時。

官方文件：[AWS Batch 的運算環境](https://docs.aws.amazon.com/batch/latest/userguide/compute_environments.html)

</Quiz>

<Quiz
  qnum={37}
  total={65}
  question="一家公司為 10 台 EC2 執行個體買了三年期的預留執行個體，但這 10 台多數時間閒置。公司要在 AWS 上執行幾個全天運作的容器，希望不增加運算費用。最合適的做法是？"
  options={[
    'AWS Lambda，以容器映像檔部署函式',
    'Amazon ECS，容器在 AWS Fargate 上執行',
    'Amazon ECS，容器在 EC2 執行個體上執行',
    'Amazon EKS，容器在 AWS Fargate 上執行',
  ]}
  answer={2}>

**正解：C**

ECS 可以把容器放在**公司自己的 EC2 執行個體**上執行，ECS 本身不另外收費。這些執行個體已經付費又有空閒，所以不會增加運算費用。

- **Lambda 容器映像檔**：它適合由事件觸發的短時間工作，不能讓容器全天運作，用量也會另外計費。
- **ECS 搭配 Fargate**：它省去管理執行個體的工作，但會依容器的 vCPU 與記憶體另外計費，也用不到已經付費的 EC2 執行個體。
- **EKS 搭配 Fargate**：Fargate 會另外收取運算費用，EKS 的每個叢集也要收費。

官方文件：[Amazon ECS 的啟動類型](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html)

</Quiz>

<Quiz
  qnum={38}
  total={65}
  question="一位攝影師沒有雲端經驗，想租一台虛擬伺服器架設 WordPress 作品網站，而且每個月的費用要固定，事先就能知道。最適合的服務是？"
  options={[
    'AWS Elastic Beanstalk',
    'Amazon Lightsail',
    'Amazon S3',
    'Amazon EC2',
  ]}
  answer={1}>

**正解：B**

**Lightsail** 把虛擬伺服器、儲存空間與一定的流量包成**固定月費**的方案，並提供已經裝好 WordPress 的映像檔。

- **AWS Elastic Beanstalk**：它適合部署自己開發的應用程式，費用會隨底層資源的用量變動。
- **Amazon S3**：它可以託管靜態網站，但 WordPress 要執行 PHP 程式並使用資料庫，S3 做不到。
- **Amazon EC2**：它也提供虛擬伺服器，但執行時間、磁碟區與流量分開計費，每月金額不固定，網路設定也要自己處理。

官方文件：[Amazon Lightsail 常見問題](https://docs.aws.amazon.com/lightsail/latest/userguide/amazon-lightsail-frequently-asked-questions-faq-general.html)

</Quiz>

<Quiz
  qnum={39}
  total={65}
  question="一套線上測驗系統使用 MySQL 資料庫，平常幾乎沒有人用，測驗當天的使用量卻會在幾分鐘內大增。團隊不想手動調整資料庫的規格，也不想改寫 SQL 查詢。最適合改用哪一種資料庫？"
  options={[
    'Amazon DynamoDB',
    'Amazon Redshift Serverless',
    'Amazon Aurora Serverless v2',
    'Amazon RDS for MySQL',
  ]}
  answer={2}>

**正解：C**

**Aurora Serverless v2** 與 MySQL 相容，運算容量會隨用量**自動增減**，沒有人使用時還可以自動暫停。

- **Amazon DynamoDB**：它能自動因應用量變化，但它是 NoSQL 資料庫，原本的 MySQL 查詢必須改寫。
- **Amazon Redshift Serverless**：它是用來分析大量資料的資料倉儲，不適合線上系統頻繁的小筆讀寫。
- **Amazon RDS for MySQL**：它可以沿用 SQL 查詢，但要選定執行個體的規格，用量變化時要由團隊調整。

官方文件：[使用 Aurora Serverless v2](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html)

</Quiz>

<Quiz
  qnum={40}
  total={65}
  question="一款手機遊戲的伺服器每次為玩家配對時，都要向 Amazon RDS 資料庫查詢同一份排行榜，每秒多達數千次，資料庫已接近極限。排行榜可以晚幾秒更新，團隊希望大部分的查詢不必再進資料庫。最合適的做法是？"
  options={[
    '在伺服器前面加上 Amazon CloudFront',
    '為 Amazon RDS 資料庫建立一個唯讀複本',
    '在資料庫前面加上 Amazon ElastiCache',
    '把 Amazon RDS 資料庫改成 Multi-AZ 部署',
  ]}
  answer={2}>

**正解：C**

同一份結果被反覆讀取時，適合放進**記憶體內快取**。**ElastiCache** 直接從記憶體回傳排行榜，資料庫只要偶爾提供最新的一份。

- **Amazon CloudFront**：它快取的是傳給玩家裝置的內容。配對在伺服器內部進行，查詢資料庫時不會經過它。
- **唯讀複本**：它能分擔讀取，但每次配對仍然要由資料庫執行一次查詢，只是換到複本上。
- **Multi-AZ 部署**：它的主要用途是在故障時切換到待命的資料庫，不會讓查詢繞過資料庫。

官方文件：[什麼是 Amazon ElastiCache](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html)

</Quiz>

<Quiz
  qnum={41}
  total={65}
  question="每天晚上，三套銷售系統會匯出欄位名稱與日期格式都不同的檔案。團隊要先把檔案整理成一致的格式，再載入 Amazon Redshift，而且不想管理伺服器。最適合的服務是？"
  options={[
    'AWS Glue',
    'Amazon Athena',
    'Amazon Data Firehose',
    'Amazon Quick Sight',
  ]}
  answer={0}>

**正解：A**

**AWS Glue** 是無伺服器的資料整合服務，負責**擷取、轉換與載入（ETL）**：讀取不同來源的資料，整理成一致的格式，再寫入資料倉儲。

- **Amazon Athena**：它用 SQL 查詢 S3 上的檔案，重點是查詢，不是每晚整理資料並載入 Redshift。
- **Amazon Data Firehose**：它把持續產生的串流資料送到目的地，不是用來整合每晚匯出一次的檔案。
- **Amazon Quick Sight**：它把整理好的資料做成圖表與儀表板，不負責把資料載入 Redshift。

官方文件：[什麼是 AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html)

</Quiz>

<Quiz
  qnum={42}
  total={65}
  question="外部廠商會用程式向一家氣象公司查詢天氣預報，後端是一個 Lambda 函式。公司要依合約為每家廠商設定不同的每日呼叫上限。最適合放在函式前面的服務是？"
  options={[
    'Amazon CloudFront',
    'Amazon API Gateway',
    'AWS Global Accelerator',
    'Application Load Balancer',
  ]}
  answer={1}>

**正解：B**

**API Gateway** 的**用量方案**搭配 API 金鑰，可以分辨每家廠商，並為它們設定不同的每日呼叫上限。

- **Amazon CloudFront**：它在邊緣節點快取內容以縮短回應時間，不會依廠商管理每天的呼叫次數。
- **AWS Global Accelerator**：它讓流量經由 AWS 的全球網路更快抵達應用程式，不處理呼叫次數。
- **Application Load Balancer**：它可以把請求轉給 Lambda 函式，但無法為每家廠商設定每日呼叫上限。

官方文件：[API Gateway 的用量方案與 API 金鑰](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html)

</Quiz>

<Quiz
  qnum={43}
  total={65}
  question="物流公司的新倉庫下週啟用，倉庫的辦公室網路必須和 AWS 上的 VPC 相連。資料量不大，可以經過網際網路，但傳輸過程要加密。最適合的是哪一項？"
  options={[
    'AWS Site-to-Site VPN',
    'AWS Direct Connect',
    'AWS Client VPN',
    'AWS Transit Gateway',
  ]}
  answer={0}>

**正解：A**

**Site-to-Site VPN** 經由網際網路建立加密通道，把辦公室網路和 VPC 相連。它很快就能設定完成，適合**時間緊、資料量不大**的情況。

- **AWS Direct Connect**：它是專用的實體線路，申請與安裝通常要數週以上，趕不上下週啟用。資料量大又要求穩定頻寬時比較合適。
- **AWS Client VPN**：它讓個別員工的電腦透過用戶端軟體連進 VPC，不是用來連接整個辦公室網路。
- **AWS Transit Gateway**：它是連接多個 VPC 與網路的中樞，從倉庫到 AWS 的這一段仍然要靠 VPN 或專線。

官方文件：[什麼是 AWS Site-to-Site VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html)

</Quiz>

<Quiz
  qnum={44}
  total={65}
  question="一位維運人員要在 200 台 EC2 執行個體的作業系統裡修改同一個設定檔。這些執行個體沒有開放 SSH 連接埠，公司也不想為此開放。最適合的服務是？"
  options={[
    'EC2 Instance Connect',
    'AWS Config',
    'AWS CloudFormation',
    'AWS Systems Manager',
  ]}
  answer={3}>

**正解：D**

**Systems Manager** 的 **Run Command** 可以一次對大量執行個體執行指令。指令由執行個體上的代理程式接收，所以**不必開放 SSH**。

- **EC2 Instance Connect**：它透過 SSH 連線到執行個體，而這裡的 SSH 連接埠沒有開放。它也要一台一台操作。
- **AWS Config**：它記錄並檢查 AWS 資源的設定，不會進入作業系統修改檔案。
- **AWS CloudFormation**：它依範本建立和更新 AWS 資源，不是用來修改執行中作業系統裡的檔案。

官方文件：[Systems Manager Run Command](https://docs.aws.amazon.com/systems-manager/latest/userguide/run-command.html)

</Quiz>

<Quiz
  qnum={45}
  total={65}
  question="一個團隊完成了新訂票系統的設計，但還沒有建立任何 AWS 資源。主管想在動工前找出這份設計有哪些風險，並記錄要改善的地方。最適合使用哪一項 AWS 服務？"
  options={[
    'AWS Compute Optimizer',
    'AWS Well-Architected Tool',
    'AWS Config',
    'AWS Trusted Advisor',
  ]}
  answer={1}>

**正解：B**

**AWS Well-Architected Tool** 讓團隊逐題回答架構的問題，對照 AWS 的最佳實務，整理出風險與改善計畫。它檢視的是設計本身，所以不必等資源建立。

- **AWS Compute Optimizer**：它分析運作中資源的使用紀錄並建議規格，這套系統還沒有任何使用紀錄。
- **AWS Config**：它記錄資源的設定並比對規則，不會評估一份設計有哪些風險。
- **AWS Trusted Advisor**：它自動檢查帳戶中已經存在的資源，這套系統還沒有資源可以檢查。

官方文件：[什麼是 AWS Well-Architected Tool](https://docs.aws.amazon.com/wellarchitected/latest/userguide/tool.html)

</Quiz>

<Quiz
  qnum={46}
  total={65}
  question="一家設計公司要結束自己的機房，檔案伺服器上的 40 TB 圖檔必須一次搬到 Amazon S3。公司的網路頻寬足夠，希望自動傳輸並確認檔案沒有缺漏。最適合的 AWS 服務是？"
  options={[
    'AWS Database Migration Service',
    'AWS DataSync',
    'AWS Application Migration Service',
    'AWS Storage Gateway',
  ]}
  answer={1}>

**正解：B**

**AWS DataSync** 專門在檔案伺服器與 AWS 儲存服務之間搬移大量檔案，會自動傳輸，並核對來源與目的地的資料是否一致。

- **AWS DMS**：它搬移的是資料庫的內容，檔案伺服器上的圖檔不在它的處理範圍。
- **AWS MGN**：它把整台伺服器轉成 EC2 執行個體，不會把檔案放進 S3。
- **AWS Storage Gateway**：它讓機房裡的程式長期使用雲端儲存。這家公司要結束機房，需要的是一次搬完檔案。

官方文件：[什麼是 AWS DataSync](https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html)

</Quiz>

<Quiz
  qnum={47}
  total={65}
  question="一家出版社的機房用備份軟體把資料寫到磁帶，多年來都是同一套流程。公司想停止購買磁帶，把備份改存到 AWS，但備份軟體與流程都要維持不變。最適合的 AWS 服務是？"
  options={[
    'AWS Elastic Disaster Recovery',
    'AWS DataSync',
    'AWS Storage Gateway',
    'AWS Backup',
  ]}
  answer={2}>

**正解：C**

**AWS Storage Gateway** 的磁帶閘道在機房提供虛擬磁帶，備份軟體照原本的方式寫入，資料則存放到 AWS。

- **AWS Elastic Disaster Recovery**：它持續複製整台伺服器，供災難時在 AWS 上啟動，不會接收備份軟體寫出的資料。
- **AWS DataSync**：它依排程把檔案複製到 AWS，不會提供備份軟體可以寫入的磁帶。
- **AWS Backup**：它集中管理各項 AWS 服務的備份，改用它就得換掉原本的備份軟體與流程。

官方文件：[Storage Gateway 的運作方式](https://docs.aws.amazon.com/storagegateway/latest/userguide/StorageGatewayConcepts.html)

</Quiz>

<Quiz
  qnum={48}
  total={65}
  question="訂單文件存放在 Amazon S3 的 S3 Standard 儲存類別，貯體的設定全部維持預設值。下列哪一種狀況發生後，公司仍能照常讀到原本的檔案內容？"
  options={[
    '一個可用區因停電而停止運作',
    '整個 Region 的服務停止運作',
    '程式用錯誤的內容覆寫了檔案',
    '員工不小心刪除了這些檔案',
  ]}
  answer={0}>

**正解：A**

S3 Standard 會自動把資料存放在同一個 Region 的**至少三個可用區**，失去其中一個時仍能照常讀取。

- **Region 中斷**：檔案預設只存放在一個 Region，沒有先設定跨 Region 複寫，就要等服務恢復。
- **錯誤覆寫**：S3 版本控制預設為停用，覆寫後只剩下錯誤的新內容。
- **誤刪檔案**：S3 版本控制預設為停用，檔案刪除後沒有舊版本可以取回。

官方文件：[Amazon S3 儲存類別](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)

</Quiz>

<Quiz
  qnum={49}
  total={65}
  question="多年的送貨紀錄以 CSV 檔存放在 Amazon S3。分析師只會寫 SQL，每個月大約查詢兩三次。物流公司不想為此架設資料庫，也不想在沒有查詢時支付運算費用。最適合的服務是？"
  options={[
    'Amazon RDS',
    'Amazon EMR',
    'Amazon Redshift',
    'Amazon Athena',
  ]}
  answer={3}>

**正解：D**

**Amazon Athena** 可以直接用 SQL 查詢 S3 裡的檔案，費用依每次查詢掃描的資料量計算，沒有查詢就沒有查詢費用。

- **Amazon RDS**：它是關聯式資料庫，要先匯入檔案，資料庫執行個體在沒有查詢時也會計費。
- **Amazon EMR**：它用來執行 Spark、Hadoop 等巨量資料框架的程式，不適合只會寫 SQL、每月查詢兩三次的分析師。
- **Amazon Redshift**：它是資料倉儲，要另外架設資料庫，適合經常執行的大量分析。

官方文件：[什麼是 Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/what-is.html)

</Quiz>

<Quiz
  qnum={50}
  total={65}
  question="購物網站拆成十個容器，團隊希望由 AWS 負責啟動這些容器，並在容器故障時自動補上。團隊裡沒有人學過 Kubernetes，也不打算學。最適合的服務是？"
  options={[
    'Amazon ECS',
    'AWS Batch',
    'Amazon EKS',
    'Amazon ECR',
  ]}
  answer={0}>

**正解：A**

**Amazon ECS** 負責啟動容器、維持指定的數量，並替換故障的容器。它是 AWS 自己的容器管理服務，不必具備 Kubernetes 知識。

- **AWS Batch**：它安排執行完就結束的批次工作，購物網站的容器則要持續運作。
- **Amazon EKS**：它也能管理容器，但要透過 Kubernetes 操作，團隊沒有人會，也不打算學。
- **Amazon ECR**：它用來存放容器映像檔，不會啟動容器，也不會補上故障的容器。

官方文件：[什麼是 Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html)

</Quiz>

<Quiz
  qnum={51}
  total={65}
  question="訂房網站由多個小服務組成。維運團隊希望 CPU 使用率過高時收到警示，也想找出一筆緩慢的請求把時間花在哪個服務。應使用哪兩項 AWS 服務？（選兩項）"
  options={[
    'AWS Trusted Advisor',
    'AWS CloudTrail',
    'AWS Config',
    'Amazon CloudWatch',
    'AWS X-Ray',
  ]}
  answer={[3, 4]}>

**正解：D、E**

**Amazon CloudWatch** 收集 CPU 使用率等指標，超過門檻就發出警示。**AWS X-Ray** 追蹤一筆請求經過的每個服務，顯示各自花了多少時間。

- **AWS Trusted Advisor**：它依最佳實務檢查帳戶並提出建議，不會即時發出 CPU 警示，也不會追蹤單一請求。
- **AWS CloudTrail**：它記錄誰在何時呼叫了哪個 AWS API，不會測量 CPU 使用率或請求花費的時間。
- **AWS Config**：它記錄資源的設定與變更歷史，不會反映網站目前的效能。

官方文件：[什麼是 Amazon CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html)、[什麼是 AWS X-Ray](https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html)

</Quiz>

<Quiz
  qnum={52}
  total={65}
  question="一家診所要把四種資料搬到 AWS，並為每一種選擇合適的儲存服務。其中哪一種最適合放在 Amazon EBS？"
  options={[
    '單一 EC2 執行個體上資料庫的資料檔',
    '兩個可用區的伺服器共同編輯的文件',
    '讓病患透過網址下載的衛教影片',
    '要保存十年、幾乎不讀取的舊病歷',
  ]}
  answer={0}>

**正解：A**

**Amazon EBS** 是掛載到 EC2 執行個體的區塊儲存，像一顆可以持續讀寫的硬碟，適合放資料庫的資料檔。

- **共同編輯的文件**：一般的 EBS 磁碟區只能掛載到同一個可用區的執行個體，這類共用檔案適合放在 Amazon EFS。
- **衛教影片**：用網址下載的檔案適合放在 Amazon S3；EBS 磁碟區要掛載到執行個體，沒有自己的下載網址。
- **舊病歷**：極少讀取的長期資料適合放在 S3 Glacier 儲存類別，長期放在 EBS 的費用高出許多。

官方文件：[Amazon EBS 磁碟區](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html)

</Quiz>

<Quiz
  qnum={53}
  total={65}
  question="一家公司建立了自己的 VPC，並在其中啟動一台有公有 IP 位址的網站伺服器，VPC 目前沒有任何閘道。現在世界各地的訪客都要能連到這個網站，公司必須在 VPC 加上哪一項元件？"
  options={[
    'Transit gateway',
    'Virtual private gateway',
    'Internet gateway',
    'NAT gateway',
  ]}
  answer={2}>

**正解：C**

**Internet gateway** 讓有公有 IP 位址的資源與網際網路雙向連線。附加到 VPC 之後，還要在路由表加入通往它的路由。

- **Transit gateway**：它把多個 VPC 與公司網路連在一起，不會讓 VPC 對網際網路開放。
- **Virtual private gateway**：它是 VPC 端的 VPN 或 Direct Connect 連接點，用來連接公司自己的網路。
- **NAT gateway**：它讓私有子網路的伺服器主動連到外部，外部訪客無法經由它連進來。

官方文件：[Internet gateway](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html)

</Quiz>

<Quiz
  qnum={54}
  total={65}
  question="內容網站在兩個可用區各有數台 Linux EC2 執行個體。編輯人員上傳的檔案，每一台都要能立刻讀取與修改，程式則沿用檔案路徑的存取方式。最適合的儲存服務是？"
  options={[
    'AWS Storage Gateway',
    'EC2 執行個體儲存',
    'Amazon EBS',
    'Amazon EFS',
  ]}
  answer={3}>

**正解：D**

**Amazon EFS** 是多台 Linux 執行個體可以同時掛載的共用檔案系統，也能跨可用區使用，程式照常以檔案路徑讀寫。

- **AWS Storage Gateway**：它主要讓機房裡的程式使用雲端儲存，這些執行個體本來就在 AWS 上。
- **EC2 執行個體儲存**：它是單一執行個體專屬的暫存空間，其他執行個體無法掛載來共用檔案。
- **Amazon EBS**：一般的 EBS 磁碟區只能掛載到同一個可用區的執行個體，無法供兩個可用區共用。

官方文件：[什麼是 Amazon EFS](https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html)

</Quiz>

<Quiz
  qnum={55}
  total={65}
  question="旅遊網站的訂位流程要依序查座位、扣款、開票，每一步都是幾秒就能完成的小程式。團隊不想管理伺服器，並希望看到每筆訂位進行到哪一步。應使用哪兩項服務？（選兩項）"
  options={[
    'AWS Lambda',
    'Amazon SQS',
    'AWS Step Functions',
    'Amazon EC2',
    'Amazon SNS',
  ]}
  answer={[0, 2]}>

**正解：A、C**

**AWS Lambda** 執行每一步的小程式，不必管理伺服器。**AWS Step Functions** 依序呼叫它們，並顯示每筆訂位目前的步驟。

- **Amazon SQS**：它在元件之間暫存訊息，不會安排三個步驟的順序，也不會顯示每筆訂位的進度。
- **Amazon EC2**：程式可以在上面執行，但團隊要自己管理伺服器。
- **Amazon SNS**：它把訊息同時送給多個訂閱者，不會控制扣款與開票的先後。

官方文件：[什麼是 AWS Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html)

</Quiz>

<Quiz
  qnum={56}
  total={65}
  question="工程圖要保存七年，平時幾乎不會打開。主管機關調閱時，營造公司必須在六小時內拿到檔案；在這個前提下，儲存費用越低越好。最適合的 S3 儲存類別是？"
  options={[
    'S3 Glacier Flexible Retrieval',
    'S3 Glacier Deep Archive',
    'S3 Standard-Infrequent Access',
    'S3 Glacier Instant Retrieval',
  ]}
  answer={0}>

**正解：A**

**S3 Glacier Flexible Retrieval** 的標準取回約需 3 到 5 小時，趕得上六小時的期限，儲存費用也低於可以立即讀取的類別。

- **S3 Glacier Deep Archive**：它的儲存費用更低，但標準取回最長要 12 小時，趕不上六小時的期限。
- **S3 Standard-IA**：它適合偶爾讀取、但要立即打開的檔案，保存七年的儲存費用高出許多。
- **S3 Glacier Instant Retrieval**：它可以立即讀取檔案，但儲存費用較高，六小時的期限用不到這種速度。

官方文件：[S3 Glacier 儲存類別](https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html)、[還原封存的物件](https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects.html)

</Quiz>

<Quiz
  qnum={57}
  total={65}
  question="網站已經在 20 台 EC2 執行個體上運作，這些執行個體都要繼續使用。團隊希望新版程式能自動分批安裝到每一台，更新期間網站照常服務。最適合的服務是？"
  options={[
    'AWS Elastic Beanstalk',
    'AWS CloudFormation',
    'AWS CodeDeploy',
    'AWS CodeBuild',
  ]}
  answer={2}>

**正解：C**

**AWS CodeDeploy** 把新版程式自動部署到既有的 EC2 執行個體，並可分批進行，其餘執行個體繼續服務訪客。

- **AWS Elastic Beanstalk**：它會建立並管理自己的一組執行個體，無法接手目前這 20 台。
- **AWS CloudFormation**：它依範本建立與更新 AWS 資源，這裡的執行個體已經存在，要更新的是上面的程式。
- **AWS CodeBuild**：它編譯程式碼並執行測試，不負責把新版分批安裝到執行個體上。

官方文件：[CodeDeploy 的部署組態](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html)

</Quiz>

## 第四部分　帳務、定價與支援

<Quiz
  qnum={58}
  total={65}
  question="一位學生建立新的 AWS 帳戶時選擇了免費方案（free plan）。到第四個月，抵用金已經用完，他也沒有升級為付費方案。接下來會如何？"
  options={[
    '下個月重新發放相同的抵用金',
    '後續的用量開始以隨需價格計費',
    '方案就此結束，不產生費用',
    '方案照常使用到滿六個月',
  ]}
  answer={2}>

**正解：C**

**免費方案**在滿六個月或抵用金用完時結束，以先到者為準，期間不會產生費用。想繼續使用，就要升級為付費方案。

- **重新發放抵用金**：抵用金是給新客戶的一次性優惠，不會每月重新發放。
- **以隨需價格計費**：付費方案會這樣計費。免費方案在升級之前，不會把用量轉成帳單。
- **使用到滿六個月**：六個月是上限。抵用金先用完時，免費方案就提前結束。

官方文件：[選擇 AWS Free Tier 方案](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html)

</Quiz>

<Quiz
  qnum={59}
  total={65}
  question="一家銀行規定，它的 EC2 執行個體不能和其他 AWS 客戶共用實體伺服器。銀行沒有綁定硬體的軟體授權，也不想自己管理整台主機。最適合的選項是？"
  options={[
    '專用主機',
    'Spot 執行個體',
    '預留執行個體',
    '專用執行個體',
  ]}
  answer={3}>

**正解：D**

**專用執行個體（Dedicated Instances）** 在單一 AWS 帳戶專用的硬體上運作，不會和其他客戶共用實體伺服器，主機仍由 AWS 管理。

- **專用主機（Dedicated Hosts）**：它也能與其他客戶隔離，但銀行要自己配置與管理整台主機；它適合授權依插槽或核心計算的軟體。
- **Spot 執行個體**：這是以較低價格使用閒置容量的計費方式，預設仍會共用實體伺服器，也可能被收回。
- **預留執行個體**：這是承諾一年或三年換取折扣的計費方式，執行個體預設仍會和其他客戶共用實體伺服器。

官方文件：[專用執行個體](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-instance.html)、[專用主機](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html)

</Quiz>

<Quiz
  qnum={60}
  total={65}
  question="財務部門的系統每天要匯入 AWS 的費用明細，細到每個資源每小時的花費。公司希望 AWS 定期把這些檔案放進公司自己的 S3 貯體。最適合的工具是？"
  options={[
    'AWS Pricing Calculator',
    'AWS Cost and Usage Report',
    'AWS Cost Anomaly Detection',
    'AWS Cost Explorer',
  ]}
  answer={1}>

**正解：B**

**AWS Cost and Usage Report（CUR）** 提供最細的費用明細，並定期寫入指定的 S3 貯體。現在它透過 AWS Data Exports 設定與傳送。

- **AWS Pricing Calculator**：它用來估算規劃中的費用，不會匯出實際發生的花費。
- **AWS Cost Anomaly Detection**：它在花費出現異常時通知，不會提供每個資源的明細檔案。
- **AWS Cost Explorer**：它用圖表呈現費用的趨勢與分布，不會定期把明細檔案放進 S3 貯體。

官方文件：[什麼是 AWS Data Exports](https://docs.aws.amazon.com/cur/latest/userguide/what-is-data-exports.html)、[什麼是 AWS Cost and Usage Report](https://docs.aws.amazon.com/cur/latest/userguide/what-is-cur.html)

</Quiz>

<Quiz
  qnum={61}
  total={65}
  question="測試團隊只在 AWS 上做內部實驗，遇到技術問題會自己查官方文件。他們只希望對帳單有疑問時能聯絡 AWS，而且不想增加固定支出。最適合的支援方案是？"
  options={[
    'AWS Basic Support',
    'AWS Unified Operations',
    'AWS Enterprise Support',
    'AWS Business Support+',
  ]}
  answer={0}>

**正解：A**

每個 AWS 帳戶都包含 **Basic Support**，不另外收費，也能全天候詢問帳戶與帳單問題。這個團隊不需要工程師處理技術案件，所以已經足夠。

- **Unified Operations**：它為關鍵任務系統提供專屬的專家團隊，遠超過內部實驗的需要。
- **Enterprise Support**：它提供指定的技術客戶經理，每月費用從 5,000 美元起，適合業務關鍵的系統。
- **Business Support+**：它提供全天候的工程師技術支援，每個帳戶每月從 29 美元起，這個團隊用不到，也不想增加固定支出。

官方文件：[比較 AWS Support 方案](https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html)

</Quiz>

<Quiz
  qnum={62}
  total={65}
  question="一家公司的 AWS 帳戶沒有購買任何付費的支援方案。打開 AWS Trusted Advisor 時，下列哪一項檢查可以看到結果？"
  options={[
    '磁碟區是否長時間沒有使用',
    '服務用量是否接近配額上限',
    '執行個體的 CPU 是否長期偏高',
    '負載平衡器是否長期閒置',
  ]}
  answer={1}>

**正解：B**

沒有付費方案的帳戶仍可使用 Trusted Advisor 的**服務配額檢查**，以及部分安全與容錯檢查。完整的檢查包含在 Business Support+ 以上的方案。

- **閒置的磁碟區**：這也屬於成本最佳化檢查，沒有付費方案時看不到結果。
- **偏高的 CPU 使用率**：這屬於效能檢查，沒有付費方案時看不到結果。
- **閒置的負載平衡器**：這屬於成本最佳化檢查，沒有付費方案時看不到結果。

官方文件：[AWS Trusted Advisor](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html)、[Trusted Advisor 檢查參考](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor-check-reference.html)

</Quiz>

<Quiz
  qnum={63}
  total={65}
  question="一家新創公司的網站全天運作，用量穩定。公司確定會再用一年，之後可能結束這個網站；目前現金不多，無法事先付款。哪一種 Savings Plans 購買方式最適合？"
  options={[
    '三年期、無預付',
    '三年期、全額預付',
    '一年期、全額預付',
    '一年期、無預付',
  ]}
  answer={3}>

**正解：D**

承諾的期間要配合**確定會用到的時間**，付款方式要配合現金狀況。一年期、無預付的費用按月支付，仍比隨需價格便宜。

- **三年期、無預付**：折扣較高，也不必預付，但網站一年後可能結束，後兩年仍要照承諾付款。
- **三年期、全額預付**：折扣最高，但要先付清三年的費用，也超過公司確定會使用的時間。
- **一年期、全額預付**：折扣略高，但要先付清一年的費用，公司目前做不到。

官方文件：[什麼是 Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html)

</Quiz>

<Quiz
  qnum={64}
  total={65}
  question="三家子公司各有自己的 AWS 帳戶，都在 Amazon S3 存放大量檔案。S3 的用量越大，每 GB 的單價越低。集團希望以三家加總的用量計算單價，但各家要繼續使用自己的帳戶。應該怎麼做？"
  options={[
    '為三個帳戶分別購買一年期的 Compute Savings Plans',
    '為三個帳戶的貯體加上相同的成本分配標籤',
    '把三家公司的檔案移到同一個 AWS 帳戶',
    '把三個帳戶加入同一個 AWS Organizations 組織',
  ]}
  answer={3}>

**正解：D**

AWS Organizations 的**合併帳單**會加總所有帳戶的用量來計算分級單價，因此較快達到較低的單價，各帳戶仍然分開使用。

- **Compute Savings Plans**：它的折扣用於 EC2、Fargate 與 Lambda 等運算用量，不包含 S3 的儲存費用。
- **成本分配標籤**：標籤用來在費用報表中分類，不會把不同帳戶的用量加總計價。
- **移到同一個帳戶**：這樣可以加總用量，但子公司不能再用自己的帳戶存放檔案，不符合要求。

官方文件：[AWS Organizations 合併帳單](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html)

</Quiz>

<Quiz
  qnum={65}
  total={65}
  question="主管想知道過去半年哪些 AWS 服務的花費成長最多。另外，下一季要新增的系統還沒有建立，也要先提出每月的預估費用。應使用哪兩項工具？（選兩項）"
  options={[
    'AWS Budgets',
    'AWS Compute Optimizer',
    'AWS Pricing Calculator',
    'AWS Trusted Advisor',
    'AWS Cost Explorer',
  ]}
  answer={[2, 4]}>

**正解：C、E**

**AWS Cost Explorer** 用圖表分析已經發生的費用，可以依服務比較各月的變化。**AWS Pricing Calculator** 依規劃的資源估算費用，系統還沒建立也能使用。

- **AWS Budgets**：它在費用達到設定的金額時通知，不會比較各服務過去的成長，也不會估算還沒建立的系統。
- **AWS Compute Optimizer**：它依使用紀錄建議更合適的資源規格，不提供各服務的費用趨勢。
- **AWS Trusted Advisor**：它依最佳實務檢查帳戶並提出建議，不會呈現費用趨勢，也不會估算新系統。

官方文件：[使用 AWS Cost Explorer 分析費用](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html)

</Quiz>

</ExamMode>

---

👉 回去複習：[CLF 核心名詞閃卡](./clf-flashcards.md)　·　想再練一份？回 [CLF 綜合模擬考（第一份）](./clf-mock-exam.md)
