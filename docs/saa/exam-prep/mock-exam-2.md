---
sidebar_position: 4
title: 綜合模擬考 B 卷（65 題）
---

# SAA-C03 綜合模擬考 B 卷（65 題）

這是**第二份**完整模擬卷：題目與第一份完全不同，用來加大練習量、檢驗你是否真的融會貫通。65 題、涵蓋四大領域，題型與配分比照 SAA-C03。按上方「**開始作答**」會開始計時，全部做完後按「**交卷**」即顯示分數與各領域答對率；交卷後可切換「只看答錯的題」針對弱項複習。所有題目皆為**原創**、仿官方風格（情境式題幹＋限定詞＋含複選），**非真實考題**。

:::info[應考方式建議]
- **題數／時間**：65 題、建議限時 **130 分鐘**（約 2 分鐘/題）。
- **及格線**：官方 **720 / 1000**；本卷可自抓「答對約 47 題（72%）」當通過門檻。
- **領域配分**（比照官方權重）：Domain 1 安全 1–20 題、Domain 2 彈性/高可用 21–37 題、Domain 3 高效能 38–52 題、Domain 4 成本 53–65 題。
- **複選題**會標明「選兩項 / Choose TWO」，務必選滿、不多不少。
- 建議先做完 [第一份模擬考](./mock-exam.md) 再來挑戰這份。
:::

:::tip[作答心法]
先圈出題幹的**限定詞**（最具成本效益、最少營運負擔、最高可用、最安全、即時、最低延遲…），再回頭刪選項。卡住的題先猜一個並標記，把會的分數先穩穩拿到手。需要時可先翻 [考前衝刺重點](./cram.md) 複習「關鍵字 → 答案」的反射。
:::

<ExamMode time={130} pass={72} domains={[
  {name: '領域一 設計安全的架構', from: 1, to: 20},
  {name: '領域二 設計具彈性的架構', from: 21, to: 37},
  {name: '領域三 設計高效能的架構', from: 38, to: 52},
  {name: '領域四 設計成本最佳化的架構', from: 53, to: 65},
]}>

## Domain 1 · 設計安全的架構（第 1–20 題）

<Quiz
  qnum={1}
  total={65}
  question="某新創公司的三位開發者共用同一組 Root 憑證登入主控台做日常部署。顧問要求改成：每個操作都能追溯到個人，登入後取得的是會自動過期的臨時憑證。公司沒有自己的身分系統，接下來還會再開兩個 AWS 帳號，希望在同一個地方管理所有人的登入與權限。哪個做法最符合需求？"
  options={[
    '啟用 IAM Identity Center，並以權限集指派各帳號的存取權',
    '在各帳號建立 IAM 使用者，並要求登入時通過 MFA 驗證',
    '在各帳號建立 IAM 角色，並以 SAML 2.0 設定聯合登入',
    '建立 Amazon Cognito 身分池，並以 IAM 角色發放臨時憑證',
  ]}
  answer={0}>

**正解：A**

**IAM Identity Center** 內建使用者目錄，每個人用自己的身分登入一次，再依**權限集（Permission Set）** 取得目標帳號的臨時憑證；角色工作階段會帶上使用者名稱，在 CloudTrail 裡仍能追溯到個人。帳號都納入同一個 AWS Organizations 後，新增帳號只要多指派一次，不必重建使用者。AWS 的最佳實務也建議人員改用臨時憑證，Root 只留給必須由它執行的帳號層級操作。

- **IAM 使用者加 MFA**：可以追溯到個人，但密碼與存取金鑰屬於長期憑證，而且每多一個帳號就要重建一次使用者。
- **SAML 聯合登入**：能取得臨時憑證，但前提是公司已有支援 SAML 的身分提供者，而且每個帳號都要各自設定。
- **Cognito 身分池**：它發放臨時憑證給應用程式的終端使用者，不是讓員工登入 AWS 主控台的工具。

官方文件：[IAM 安全最佳實務](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)、[IAM 使用者的適用情境](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_users.html)

</Quiz>

<Quiz
  qnum={2}
  total={65}
  question="某公司以 ECS Fargate 任務執行自製的部署工具，工具的映像檔放在私有的 ECR 儲存庫。容器啟動後，工具會用 AWS SDK 向 Secrets Manager 讀取 Git 權杖，再更新指定的 Lambda 函式。安全團隊要求每個 IAM 角色只授予實際會用到的權限。拉取映像檔、讀取機密與更新函式這三項權限，應如何分配？"
  options={[
    '讀取機密與更新函式給任務執行角色，拉取映像檔給任務角色',
    '拉取映像檔給任務執行角色，讀取機密與更新函式給任務角色',
    '拉取映像檔、讀取機密與更新函式，三項都給任務角色',
    '拉取映像檔與讀取機密給任務執行角色，更新函式給任務角色',
  ]}
  answer={1}>

**正解：B**

**任務執行角色**由 ECS 使用：在容器啟動前從 ECR 拉取映像檔，並注入任務定義所引用的機密。容器裡的程式呼叫 AWS 時，SDK 取得的是**任務角色**的臨時憑證。這個工具在啟動後才自行讀取機密，所以讀取機密與更新函式都要授予任務角色。

- **兩個角色對調**：程式拿不到任務執行角色的憑證，無法讀取機密或更新函式；ECS 拉取映像檔時用的也不是任務角色。
- **三項都給任務角色**：程式需要的權限都有了，但 Fargate 要靠任務執行角色才能從私有的 ECR 儲存庫拉取映像檔，任務會無法啟動。
- **機密給任務執行角色**：只有在任務定義引用機密、由 ECS 注入容器時才需要這樣授權。這裡是程式自己呼叫 Secrets Manager，任務角色沒有權限就會被拒絕。

官方文件：[任務的 IAM 角色](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html)、[ECS 任務執行 IAM 角色](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html)

</Quiz>

<Quiz
  qnum={3}
  total={65}
  question="某維運人員所屬的 IAM 群組允許 ec2:StopInstances 與 ec2:TerminateInstances，沒有附加任何條件。主管另外在這位維運人員的 IAM 使用者上附加兩條政策：(1) 來源 IP 屬於辦公室網段時，允許 ec2:TerminateInstances；(2) 來源 IP 不屬於辦公室網段時，拒絕 ec2:StopInstances。這位人員今天從家中的網路操作，結果會如何？"
  options={[
    '可以停止執行個體，也可以終止',
    '可以停止執行個體，但不能終止',
    '不能停止執行個體，但可以終止',
    '不能停止執行個體，也不能終止',
  ]}
  answer={2}>

**正解：C**

**停止**：第 (2) 條的條件成立，**明確拒絕（Deny）會覆蓋所有 Allow**。**終止**：群組的允許沒有條件，也沒有任何政策拒絕，所以請求會通過。第 (1) 條的條件不成立，只代表這條允許不適用，並不等於拒絕。主管若想保護終止動作，應該寫成帶條件的 Deny，而不是再加一條帶條件的 Allow。

- **兩者都可以**：這是忽略了第 (2) 條。人在家中時條件成立，明確拒絕會覆蓋群組的允許。
- **只能停止**：這是把兩條政策的效果弄反了。第 (1) 條只是多給一次允許，第 (2) 條才是拒絕。
- **兩者都不行**：這是把第 (1) 條當成限制。條件不成立時，群組的允許仍然有效，所以可以終止。

官方文件：[IAM 如何評估允許與拒絕](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html)、[範例：限制從特定 IP 範圍終止 EC2](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_ec2_terminate-ip.html)

</Quiz>

<Quiz
  qnum={4}
  total={65}
  question="一家軟體公司用 KMS 非對稱金鑰為安裝檔產生數位簽章，客戶在自己的環境以公鑰驗證，簽署程式則以別名指定金鑰。新的資安規範要求每年更換一次金鑰材料；已發布的安裝檔仍要能通過驗證，公司也不想每年修改簽署程式。哪個做法最合適？"
  options={[
    '每年為現有的金鑰執行一次隨需輪替，別名維持不變',
    '為現有的金鑰啟用每年一次的自動輪替，別名維持不變',
    '每年建立一把多區域複本金鑰，並將別名改指向複本',
    '每年建立一把新的金鑰，並將現有別名改指向新金鑰',
  ]}
  answer={3}>

**正解：D**

KMS 的自動輪替與隨需輪替都只支援**對稱加密金鑰**。非對稱金鑰要**手動輪替**：建立類型與用途相同的新金鑰，再把**別名**改指向它，簽署程式不必修改。已發布的安裝檔仍用舊公鑰驗證，新的安裝檔則要提供新公鑰給客戶。

- **隨需輪替**：它可以立即更換金鑰材料並保留金鑰 ID，但只適用於對稱加密金鑰。
- **自動輪替**：這是對稱加密金鑰最省事的做法，但 KMS 無法為非對稱金鑰啟用自動輪替。
- **多區域複本金鑰**：複本與主要金鑰使用相同的金鑰材料，把別名改指向複本，金鑰材料並沒有更換。

官方文件：[手動輪替 KMS 金鑰](https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys-manually.html)、[輪替 KMS 金鑰](https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html)

</Quiz>

<Quiz
  qnum={5}
  total={65}
  question="某網站由公有子網路內的多台 EC2 直接對外服務，前方沒有負載平衡器。維運團隊發現少數幾個固定的惡意來源 IP 持續連入 443 埠，希望立刻阻擋這些 IP，其他訪客不受影響，而且不新增元件，也不調整路由。哪個做法最合適？"
  options={[
    '以子網路的 NACL 規則拒絕這些來源',
    '以 AWS WAF 的 IP 集合規則封鎖這些來源',
    '以 AWS Network Firewall 規則拒絕這些來源',
    '以 Security Group 規則只允許其他已知來源',
  ]}
  answer={0}>

**正解：A**

**NACL** 作用在子網路層，同時支援 Allow 與 Deny。每條規則只能填一個 CIDR，為這些 IP 逐一加上 Deny 規則就會立即生效，不必更動架構；每個方向預設最多 20 條規則，所以適合封鎖少量 IP。規則**依編號由小到大**比對，一旦符合就停止，Deny 的編號必須小於現有的允許規則。

- **AWS WAF**：IP 集合規則可以封鎖這些來源，但 WAF 不能直接關聯到 EC2，必須先加入 ALB 或 CloudFront 等元件。
- **AWS Network Firewall**：同樣能拒絕特定 IP，但要新增防火牆端點並修改路由。
- **Security Group**：Security Group 只有允許規則，無法單獨排除特定 IP；改成只允許已知來源，會擋掉其他訪客。

官方文件：[以網路 ACL 控制子網路流量](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)

</Quiz>

<Quiz
  qnum={6}
  total={65}
  question="某支付服務要集中存放 30 份銀行連線設定。每份是約 6 KB 的 JSON，內含銀行核發的授權碼；程式每次讀取整份內容，不會拆開存放。授權碼只在銀行通知時更換，不需要自動輪替。安全團隊要求以公司自己管理的 KMS 金鑰加密。在符合要求的前提下，哪個做法的每月費用最低？"
  options={[
    '存為 Parameter Store 標準參數，以客戶託管金鑰加密',
    '存為 Secrets Manager 機密，以客戶託管金鑰加密',
    '存為 Parameter Store 進階參數，以客戶託管金鑰加密',
    '存為 Parameter Store 標準參數，以 AWS 託管金鑰加密',
  ]}
  answer={2}>

**正解：C**

Parameter Store 的標準參數上限是 4 KB，**進階參數**可以放到 **8 KB**，足以存放 6 KB 的 JSON。型別設為 **SecureString** 時，可以指定以客戶託管金鑰加密。進階參數按數量收費，但每月費用仍低於把同樣的份數存進 Secrets Manager。

- **標準參數加客戶託管金鑰**：內容不超過 4 KB 時這是首選，因為標準參數不另外收費，但它放不下 6 KB 的 JSON。
- **Secrets Manager**：大小與加密都符合，但每份機密都要付月費，單價高於進階參數；需要自動輪替時才值得多付。
- **標準參數加 AWS 託管金鑰**：內容超過 4 KB 就存不進去；AWS 託管金鑰的政策與輪替也由 AWS 決定，不算公司自己管理的金鑰。

官方文件：[管理 Parameter Store 的參數層級](https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html)

</Quiz>

<Quiz
  qnum={7}
  total={65}
  question="一個常用的開源日誌套件剛公布重大漏洞。資安主管想盡快知道，公司有哪些 EC2、ECR 映像檔與 Lambda 函式正在使用受影響的版本；之後再有新漏洞公布時，也要自動得到結果。目前沒有任何遭到入侵的跡象，公司也不打算自行架設掃描工具。應該啟用哪個服務？"
  options={[
    'AWS Security Hub CSPM',
    'Amazon GuardDuty',
    'AWS Systems Manager Patch Manager',
    'Amazon Inspector',
  ]}
  answer={3}>

**正解：D**

**Amazon Inspector** 會盤點 EC2、ECR 映像檔與 Lambda 函式裡的軟體套件，並與已公布的漏洞（CVE）比對；有新的 CVE 公布時，涵蓋範圍內的資源會自動重新掃描，不必自行架設工具。

- **AWS Security Hub CSPM**：它依安全標準檢查資源設定，並彙整其他服務的發現項目，本身不掃描軟體套件。
- **Amazon GuardDuty**：它分析日誌與網路活動，找出遭入侵或濫用的跡象，不會列出哪些資源安裝了有漏洞的套件。
- **Patch Manager**：它依修補基準檢查 EC2 等受管節點並安裝修補程式，不涵蓋 ECR 映像檔與 Lambda 函式。

官方文件：[什麼是 Amazon Inspector](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html)、[Amazon Inspector 的發現項目類型](https://docs.aws.amazon.com/inspector/latest/user/findings-types.html)

</Quiz>

<Quiz
  qnum={8}
  total={65}
  question="一家代管服務商替多家客戶維運 AWS。每家客戶各有一個自己的 AWS 帳號，依合約不能加入服務商的 AWS Organizations。服務商要把這些帳號的 API 活動集中到自己帳號內的一個 S3 貯體，保存兩年供稽核；客戶的管理員不能竄改已經寫入的紀錄。哪個做法最合適？"
  options={[
    '在管理帳號建立一條 CloudTrail 組織追蹤，寫入同一個 S3 貯體',
    '在每個帳號各建立一條 CloudTrail 追蹤，寫入同一個 S3 貯體',
    '在管理帳號建立 AWS Config 彙整工具，收集各帳號的紀錄',
    '在管理帳號以跨帳號角色，查詢各帳號的 CloudTrail 事件歷史',
  ]}
  answer={1}>

**正解：B**

**組織追蹤**只涵蓋同一個 AWS Organizations 內的帳號。這些客戶帳號都在服務商的組織之外，所以要**在每個帳號各自建立追蹤**，寫入同一個集中的貯體，並在**貯體政策**允許 CloudTrail 替這些帳號寫入。貯體屬於服務商，客戶的管理員改不了已寫入的紀錄；保存兩年可以用 S3 生命週期規則控制。

- **組織追蹤**：所有帳號都在同一個組織時，這是最省事的做法，新帳號也會自動納入。這裡的客戶帳號不在組織內，不會被記錄。
- **AWS Config 彙整工具**：它可以收集組織外帳號的資料，但內容是資源設定與合規狀態，不是 API 呼叫紀錄。
- **事件歷史**：它只能查詢最近 90 天的管理事件，達不到保存兩年的要求。

官方文件：[建立組織追蹤前的準備](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-an-organizational-trail-prepare.html)、[CloudTrail 的 S3 貯體政策](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create-s3-bucket-policy-for-cloudtrail.html)

</Quiz>

<Quiz
  qnum={9}
  total={65}
  question="某物流公司的倉儲系統位於自家機房，要直接讀寫 DynamoDB 資料表。機房已用 Direct Connect 的私有虛擬介面連到公司的 VPC；機房防火牆只允許連往 VPC 的私有 IP，資安規範也禁止流量經過網際網路。團隊不想自行維護額外的伺服器。哪個方案符合所有條件？"
  options={[
    '建立 DynamoDB 的 Gateway 端點，並更新路由表',
    '建立 DynamoDB 的 Interface 端點，並放行 443 埠',
    '建立 EC2 代理伺服器，經由 Gateway 端點轉送',
    '建立公有虛擬介面，連往 DynamoDB 的公有端點',
  ]}
  answer={1}>

**正解：B**

**Interface 端點**會在 VPC 的子網路放一張帶有私有 IP 的網路介面，機房可以經由 Direct Connect 直接連到它，不必經過網際網路。**Gateway 端點**靠 VPC 的路由表運作，只服務從這個 VPC 內部發出的流量。

- **Gateway 端點**：它不另外收費，是從同一個 VPC 內部連到 DynamoDB 的首選，但從機房經 Direct Connect 進來的流量無法使用。
- **EC2 代理伺服器**：這樣可以連通，但代理伺服器的更新、擴充與高可用性都要由團隊維護。
- **公有虛擬介面**：流量不經過網際網路，但目的地是 DynamoDB 的公有 IP，會被機房防火牆擋下。

官方文件：[Gateway 端點](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html)、[DynamoDB 的網路流量隱私](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/inter-network-traffic-privacy.html)

</Quiz>

<Quiz
  qnum={10}
  total={65}
  question="某公司在 S3 貯體存放含有個資的分析日誌，稽核提出三項要求：(1) 能查出誰在何時用金鑰解密過資料；(2) 必要時能立即停用金鑰；(3) 只有分析角色能解密，帳號內其他身分即使擁有 AdministratorAccess 也不行。哪兩項措施合起來能滿足需求？（選兩項）"
  options={[
    '以 SSE-KMS 加密，並指定一把客戶託管金鑰',
    '在金鑰政策只授權分析角色使用金鑰解密',
    '以 SSE-KMS 加密，並指定 AWS 託管金鑰 aws/s3',
    '以 SSE-S3 加密，並在貯體政策只授權分析角色',
    '啟用 S3 伺服器存取日誌，記錄每次物件讀取',
  ]}
  answer={[0, 1]}>

**正解：A、B**

**客戶託管金鑰**的金鑰政策由你管理，也可以隨時停用；使用紀錄會寫入 **CloudTrail**，查得到誰在何時解密。預設的金鑰政策會讓帳號內的 IAM 政策也能授權使用金鑰，所以還要在**金鑰政策**裡把 `kms:Decrypt` 限縮到分析角色。

- **AWS 託管金鑰**：CloudTrail 查得到使用紀錄，但它的金鑰政策不能修改，也不能自行停用。
- **SSE-S3 加貯體政策**：金鑰由 S3 全權管理，無法自行停用，也不會留下金鑰使用紀錄。
- **伺服器存取日誌**：它記錄的是對貯體的請求，不是金鑰的使用紀錄，也無法限制誰能解密。

官方文件：[使用 SSE-KMS 加密 S3 物件](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html)、[KMS 金鑰的類型與管理權限](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html)

</Quiz>

<Quiz
  qnum={11}
  total={65}
  question="某訂票平台以 API Gateway 的 HTTP API 對外提供服務。最近有攻擊者在請求本文夾帶 SQL 注入語法，另有少數 IP 以極高的頻率呼叫。團隊要用 AWS 的受管規則檢查請求，並自動封鎖超過速率門檻的來源 IP；短期內無法把 API 改寫成 REST API。哪個做法最合適？"
  options={[
    '為 API 設定 Lambda 授權方，檢查來源 IP 與請求內容',
    '為 API 的路由設定節流上限，並啟用階段的存取日誌',
    '將 AWS WAF 關聯到 API 的階段，並啟用受管規則群組',
    '在前方加上 CloudFront 散佈，並將 AWS WAF 關聯到散佈',
  ]}
  answer={3}>

**正解：D**

AWS WAF 可以直接關聯到 REST API，但**不支援 HTTP API**。在前方加上 **CloudFront** 後，WAF 就能關聯到散佈，以受管規則檢查請求內容，並以**速率型規則**封鎖超過門檻的 IP。另外要限制 API 只接受經由 CloudFront 的請求，否則攻擊者可以直接呼叫 API 的網址，繞過檢查。

- **Lambda 授權方**：HTTP API 傳給授權方的事件不包含請求本文，看不到夾帶在本文裡的語法；判斷規則也要自行撰寫，不是 AWS 的受管規則。
- **路由節流**：節流上限由所有呼叫者共用，無法只封鎖特定 IP，也不會檢查請求內容。
- **WAF 關聯到 API 的階段**：REST API 可以這樣做，但這個 API 的類型是 HTTP API，WAF 無法關聯。

官方文件：[以 AWS WAF 保護 REST API](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-control-access-aws-waf.html)、[REST API 與 HTTP API 的差別](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html)

</Quiz>

<Quiz
  qnum={12}
  total={65}
  question="某公司的報表程式跑在應用程式帳號的 EC2 上，每晚以執行個體角色把報表從自己帳號的貯體下載到本機磁碟，再另外上傳到安全帳號的貯體。目的地貯體以安全帳號的 KMS 客戶託管金鑰加密，金鑰政策允許該帳號以自己的 IAM 政策授權。安全團隊規定，這個貯體與金鑰的政策都不得列入其他帳號的身分。目前下載正常，上傳卻收到 AccessDenied；程式可以修改。哪個做法可以解決問題？"
  options={[
    '在安全帳號的貯體政策與 KMS 金鑰政策，允許這個角色',
    '在目的地貯體啟用 ACL，並授權應用程式帳號寫入物件',
    '在組織的 SCP，允許這個角色存取該貯體與 KMS 金鑰',
    '在安全帳號建立信任此角色的新角色，並由程式切換過去',
  ]}
  answer={3}>

**正解：D**

新角色和貯體、金鑰屬於同一個帳號，靠自己的 IAM 政策就能取得權限，貯體政策與金鑰政策都不必列入外部身分。程式用原本的角色下載，上傳前再以 **AssumeRole** 取得新角色的**臨時憑證**；兩個步驟分開執行，可以各用一組憑證。原本的角色也要有呼叫 sts:AssumeRole 的權限。

- **貯體政策與金鑰政策**：它要把應用程式帳號的角色寫進這兩份政策，違反安全團隊的規定。沒有這項限制時，這樣做連程式都不必修改。
- **貯體 ACL**：ACL 可以授予寫入權限，但不能允許使用 KMS 金鑰，上傳仍會被拒絕。
- **SCP**：它只能限制組織內帳號的權限上限，不會授予任何存取權。

官方文件：[IAM 的跨帳號資源存取](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html)、[IAM 教學：以角色委派跨帳號存取](https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html)

</Quiz>

<Quiz
  qnum={13}
  total={65}
  question="某公司已將一個 S3 貯體的預設加密設為 SSE-KMS，並使用客戶託管金鑰。稽核卻發現仍有部分物件以 SSE-S3 加密，原因是某些上傳程式在請求標頭中自行指定了 AES256。這個貯體也開放給外部合作夥伴的 AWS 帳號上傳。公司要求今後凡是指定其他加密方式的上傳，都要當場被拒絕。哪個做法最合適？"
  options={[
    '在貯體政策加入 Deny，條件是加密標頭的值不是 aws:kms',
    '在組織的 SCP 加入 Deny，條件是加密標頭的值不是 aws:kms',
    '在 KMS 金鑰政策加入 Deny，條件是請求並非經由 S3 發出',
    '建立 AWS Config 規則，檢查並自動修復貯體的預設加密',
  ]}
  answer={0}>

**正解：A**

上傳請求若自行帶了加密標頭，S3 會以**請求的設定為準**，貯體的預設加密只套用在沒有指定加密方式的上傳。**貯體政策**裡的明確 Deny 會套用到每個上傳請求，不論對方來自哪個帳號，搭配 `s3:x-amz-server-side-encryption` 條件就能當場拒絕。沒帶標頭的上傳也會符合「不是 aws:kms」而被擋下；若要讓它們沿用預設加密，得再加上 `Null` 條件，並另外處理同樣不帶這個標頭的 SSE-C 上傳。

- **SCP**：條件相同，但 SCP 只約束自家組織內的帳號，管不到外部合作夥伴的上傳。
- **KMS 金鑰政策**：它控制誰能使用這把金鑰，但指定 SSE-S3 的上傳根本不會用到這把金鑰。
- **AWS Config 規則**：它檢查的是貯體設定，而這個貯體的預設加密本來就正確；它也不會攔下單次上傳。

官方文件：[預設加密與請求標頭的優先順序](https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html)、[貯體政策範例：強制 SSE-KMS](https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html)

</Quiz>

<Quiz
  qnum={14}
  total={65}
  question="某公司的維運人員以 IAM 使用者登入主控台，每個人都已用手機驗證器 App 的驗證碼作為 MFA。上個月有人點了偽造的通知信，在假的登入頁輸入密碼與驗證碼；幾秒後，攻擊者就用這些資料登入真正的主控台，終止了正式環境的 EC2。公司要求往後即使有人再次上當，攻擊者也無法用騙到的資料操作公司的 AWS 資源。哪個做法最合適？"
  options={[
    '在 IAM 政策以 aws:MultiFactorAuthAge 限制終止動作',
    '將維運人員使用的 MFA 裝置，全數更換為 FIDO2 安全金鑰',
    '在 IAM 政策以 aws:MultiFactorAuthPresent 限制終止動作',
    '為正式環境的每一台執行個體，啟用 EC2 的終止保護設定',
  ]}
  answer={1}>

**正解：B**

驗證碼只是一串數字，在假網站輸入後，攻擊者可以**即時轉送**到真正的登入頁。**FIDO2 安全金鑰**在註冊時就綁定真正網站的網域，只會回應這個網域的登入要求；在假網站上不會產生攻擊者能用的回應，只拿到密碼也無法通過 MFA。

- **aws:MultiFactorAuthAge**：它要求 MFA 必須在指定的秒數內通過，適合防範離開座位後被他人操作的工作階段。這裡的攻擊者幾秒前才通過 MFA，條件會成立，仍然可以終止執行個體。
- **aws:MultiFactorAuthPresent**：它只檢查工作階段有沒有通過 MFA，而攻擊者用騙來的驗證碼登入，就已經通過了。
- **終止保護**：它能防止誤觸，但攻擊者仍然可以登入；如果這位使用者有權限，還能先關閉保護再終止執行個體。

官方文件：[IAM 的安全最佳實務](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)、[AWS 全域條件鍵](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html)

</Quiz>

<Quiz
  qnum={15}
  total={65}
  question="某影音平台讓外部剪輯師從瀏覽器直接上傳影片到私有的 S3 貯體，不替他們建立 AWS 身分。每次授權只在 30 分鐘內有效；單一檔案最大 2 GB，過大的檔案要由 S3 在上傳當下拒絕，不能等存進貯體後才檢查。平台的後端已有可寫入該貯體的 IAM 角色。哪個做法最合適？"
  options={[
    '由後端以 AssumeRole 取得臨時憑證，供瀏覽器上傳',
    '由後端產生預簽章 PUT 的 URL，供瀏覽器上傳',
    '由後端產生 CloudFront 簽章 URL，供瀏覽器上傳',
    '由後端產生預簽章 POST 的表單欄位，供瀏覽器上傳',
  ]}
  answer={3}>

**正解：D**

**預簽章 POST** 附帶一份簽署過的政策，可以設定有效期限，也可以用 **content-length-range** 規定檔案大小的範圍。超出範圍時，S3 會直接拒絕上傳，物件不會存進貯體。

- **AssumeRole 臨時憑證**：臨時憑證會自動過期，但 IAM 政策沒有檔案大小的條件，無法在上傳當下拒絕過大的檔案。
- **預簽章 PUT URL**：單純限時上傳時用它最簡單，但它不像 POST 政策能規定大小範圍，超過 2 GB 的檔案仍可能存進貯體。
- **CloudFront 簽章 URL**：它可以限制有效時間與來源 IP，但不能規定上傳檔案的大小。

官方文件：[使用 S3 預簽章 URL](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)

</Quiz>

<Quiz
  qnum={16}
  total={65}
  question="某平台團隊讓開發者自行建立 IAM 角色，給應用程式使用。資安團隊要求：不論開發者在這些角色上附加什麼政策，角色的實際權限都不能超過核定的上限；同一帳號內由維運團隊建立的角色則不能受影響。哪個做法最合適？"
  options={[
    '要求開發者建立的角色附加權限邊界，並以 IAM 條件強制執行',
    '為開發者自己的 IAM 身分附加權限邊界，內容為核定的上限',
    '在帳號所屬的 OU 套用 SCP，內容為核定的權限上限',
    '要求開發者建立的角色附加同一份受管政策，內容為核定的權限',
  ]}
  answer={0}>

**正解：A**

**權限邊界（permissions boundary）** 決定單一身分的權限上限。實際權限是身分政策與邊界的**交集**，附加再寬的政策也不會超出。開發者自己的政策可以用 `iam:PermissionsBoundary` 條件限制：建立角色時沒有附上指定的邊界，就不允許建立。同時也要拒絕開發者移除邊界，或修改邊界政策。

- **開發者身分的權限邊界**：它限制的是開發者本人能做什麼，不會自動套用到他建立的角色。
- **SCP**：它會限制帳號內的所有主體，維運團隊的角色也會一起受到限制。
- **受管政策**：這份受管政策只會給予權限，不會設定上限；開發者再附加更寬的政策，就會超過。

官方文件：[IAM 實體的權限邊界](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)

</Quiz>

<Quiz
  qnum={17}
  total={65}
  question="某保險公司有上百個 S3 貯體，存放各部門多年來上傳的 CSV 與 PDF，沒有人清楚哪些檔案含有客戶的信用卡號等個人資料。法遵部門要先列出是哪些貯體裡的哪些物件，再決定搬移的順序；團隊不想開發或維護掃描程式。哪個做法最合適？"
  options={[
    '啟用 IAM Access Analyzer，檢視貯體的發現項目',
    '以 Lambda 呼叫 Amazon Comprehend，分析每個物件',
    '啟用 GuardDuty S3 Protection，檢視發現項目',
    '啟用 Amazon Macie，執行敏感資料探索工作',
  ]}
  answer={3}>

**正解：D**

**Amazon Macie** 會讀取 S3 物件的內容，以受管的**資料識別碼**比對信用卡號等個人資料，並指出是哪個貯體的哪個物件，不必自行開發程式。公司自訂格式的編號，則可以另外加上自訂的識別碼。

- **IAM Access Analyzer**：它分析政策，找出允許外部存取的貯體，不會檢查貯體裡存了什麼。
- **Lambda 加 Comprehend**：Comprehend 可以辨識文字中的個人資料，但讀取 PDF、分段與彙整結果都要自行開發與維護。
- **GuardDuty S3 Protection**：它分析 S3 的存取事件，找出可疑的存取行為，不會讀取物件內容來判斷是否含有個人資料。

官方文件：[Macie 的受管資料識別碼](https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html)、[Macie 支援的儲存類別與檔案格式](https://docs.aws.amazon.com/macie/latest/user/discovery-supported-storage.html)

</Quiz>

<Quiz
  qnum={18}
  total={65}
  question="某旅遊公司的辦公室與多數使用者都在東京，網站的 ALB 與 EC2 則部署在 us-east-1，前方使用 CloudFront。訪客連到 CloudFront，以及 CloudFront 連到 ALB，兩段都要使用公司網域的 HTTPS。團隊希望由 ACM 自動續約，並盡量減少憑證的數量。公有憑證應如何申請？"
  options={[
    '在 ap-northeast-1 申請一張給 CloudFront，在 us-east-1 申請一張給 ALB',
    '在 ap-northeast-1 申請一張，由 CloudFront 與 ALB 共用',
    '在 us-east-1 申請一張給 CloudFront，在 ap-northeast-1 申請一張給 ALB',
    '在 us-east-1 申請一張，由 CloudFront 與 ALB 共用',
  ]}
  answer={3}>

**正解：D**

CloudFront 使用的 ACM 憑證必須位於 **us-east-1**，ALB 使用的憑證必須與 ALB 在**同一個 Region**。這個 ALB 剛好也在 us-east-1，所以一張憑證就能同時用於兩者；憑證要涵蓋訪客使用的網域名稱，以及 CloudFront 連到 ALB 時使用的網域名稱。以 DNS 驗證的憑證，ACM 會自動續約。

- **CloudFront 使用東京的憑證**：CloudFront 只接受 us-east-1 的 ACM 憑證，放在 ap-northeast-1 就無法關聯到散佈。
- **在東京申請一張共用**：憑證的位置取決於服務所在的 Region，與使用者在哪裡無關；CloudFront 與這個 ALB 都不能使用 ap-northeast-1 的憑證。
- **ALB 使用東京的憑證**：ALB 位於東京時才應該這樣申請。這個 ALB 在 us-east-1，不能使用 ap-northeast-1 的憑證。

官方文件：[CloudFront 使用 SSL/TLS 憑證的要求](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html)、[ACM 支援的 Region](https://docs.aws.amazon.com/acm/latest/userguide/acm-regions.html)

</Quiz>

<Quiz
  qnum={19}
  total={65}
  question="某醫院要在地端伺服器先加密影像檔，再把密文傳到異地的儲存設備。每個檔案約 3 GB，一天約 500 個。資安規範要求金鑰由 AWS KMS 管理，明文金鑰不得寫入任何儲存裝置，同時要盡量減少呼叫 KMS 的次數。哪兩個步驟合起來能滿足需求？（選兩項）"
  options={[
    '將明文資料金鑰與密文一起存放，並以檔案權限限制誰能讀取',
    '呼叫 GenerateDataKey，用傳回的明文資料金鑰在本機加密檔案',
    '將加密過的資料金鑰與密文一起存放，並清除記憶體中的明文金鑰',
    '呼叫 GenerateDataKeyWithoutPlaintext，用傳回的金鑰在本機加密檔案',
    '將檔案切成 4 KB 的區塊，並對每個區塊呼叫 KMS 的 Encrypt',
  ]}
  answer={[1, 2]}>

**正解：B、C**

KMS 的 Encrypt 一次最多只能處理 4,096 位元組，大檔案要用**信封加密**：每個檔案只呼叫一次 KMS 取得**資料金鑰**，在本機以明文版本加密檔案，再把加密過的版本與密文放在一起。解密時把加密過的資料金鑰送回 KMS 解開即可，KMS 金鑰本身始終留在 KMS 內。

- **存放明文資料金鑰**：把明文金鑰寫入儲存裝置就違反規範，拿到這些檔案的人也能直接解密。
- **GenerateDataKeyWithoutPlaintext**：它只傳回加密過的資料金鑰，要再呼叫一次 Decrypt 才能使用；適合先產生金鑰、之後才加密的情境。
- **切塊後呼叫 Encrypt**：每個 3 GB 的檔案都要呼叫超過 70 萬次，與減少呼叫次數的要求相反。

官方文件：[GenerateDataKey API 參考](https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKey.html)、[Encrypt API 參考](https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html)

</Quiz>

<Quiz
  qnum={20}
  total={65}
  question="某集團的 40 個 AWS 帳號都在同一個組織，並已全部啟用 GuardDuty。資安團隊還有兩項需求：(1) 收到威脅的發現項目後，要能查看相關身分與 IP 過去幾個月的活動和彼此的關聯，找出影響範圍，不想自行撰寫日誌查詢；(2) 依 CIS 等安全標準持續檢查所有帳號的 AWS 資源設定，並給出分數。還要啟用哪兩項功能？（選兩項）"
  options={[
    'AWS CloudTrail Insights',
    'GuardDuty 執行時期監控',
    'Amazon Inspector',
    'AWS Security Hub CSPM',
    'Amazon Detective',
  ]}
  answer={[3, 4]}>

**正解：D、E**

**Amazon Detective** 會把 CloudTrail、VPC Flow Logs 與 GuardDuty 的發現項目整理成可以瀏覽的關聯圖，用來調查事件的範圍與成因，不必自行查詢日誌。**Security Hub CSPM** 依 CIS 等安全標準持續檢查各帳號的資源設定，並計算分數。

- **CloudTrail Insights**：它找出 API 呼叫量或錯誤率的異常變化，不會整理身分與 IP 的關聯，也不檢查資源設定。
- **GuardDuty 執行時期監控**：它增加執行個體與容器內部的威脅偵測，會產生更多發現項目，但不負責調查關聯，也不依標準評分。
- **Amazon Inspector**：它掃描 EC2、容器映像檔與 Lambda 的漏洞。它的 CIS 掃描針對 EC2 的作業系統，不是帳號裡的 AWS 資源設定。

官方文件：[以 Detective 進行調查](https://docs.aws.amazon.com/detective/latest/userguide/detective-investigation-about.html)、[什麼是 Security Hub CSPM](https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html)

</Quiz>

## Domain 2 · 設計具彈性（高可用）的架構（第 21–37 題）

<Quiz
  qnum={21}
  total={65}
  question="某 API 在尖峰時需要 16 台 EC2 才能維持回應時間，由 ALB 平均分流到三個 AZ。公司要求：任何一個 AZ 整個失效時，不必等待新的執行個體啟動，剩下的機器就要能承受尖峰流量；同時平時運行的台數要盡量少。每個 AZ 應該常態運行幾台？"
  options={[
    '6 台（總共 18 台）',
    '7 台（總共 21 台）',
    '8 台（總共 24 台）',
    '9 台（總共 27 台）',
  ]}
  answer={2}>

**正解：C**

一個 AZ 失效後只剩兩個 AZ，兩個 AZ 合計要有 16 台，所以**每個 AZ 要有 8 台**，總共 24 台，也就是比尖峰需求多準備 50%。事先備妥容量、故障當下不依賴臨時擴充，這種設計稱為**靜態穩定（static stability）**。

- **每個 AZ 6 台**：平時合計 18 台夠用，但失去一個 AZ 後只剩 12 台，撐不住尖峰。
- **每個 AZ 7 台**：失去一個 AZ 後剩 14 台，仍然少於 16 台。
- **每個 AZ 9 台**：失去一個 AZ 後剩 18 台，足以承受尖峰，但平時多養了 3 台。

官方文件：[Well-Architected：以靜態穩定避免雙模式行為](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_withstand_component_failures_static_stability.html)

</Quiz>

<Quiz
  qnum={22}
  total={65}
  question="某交易系統以 NLB 分流，啟用了兩個 AZ，NLB 的設定都維持預設值。AZ-a 有 2 台 EC2，AZ-b 有 8 台，全部健康；用戶端的連線平均分配到 NLB 在兩個 AZ 的 IP。AZ-a 的每台 EC2 大約承受總流量的多少？"
  options={[
    '6.25%',
    '10%',
    '25%',
    '50%',
  ]}
  answer={2}>

**正解：C**

NLB 的**跨 AZ 負載平衡（cross-zone load balancing）** 預設是關閉的，每個 AZ 的節點只會把連線分給同一個 AZ 的目標。AZ-a 收到一半的流量，由 2 台分擔，每台是 50% ÷ 2 ＝ **25%**。啟用跨 AZ 負載平衡後，10 台才會平均分擔；ALB 則預設就會跨 AZ 分流。

- **6.25%**：這是 AZ-b 每台承受的比例：50% ÷ 8。
- **10%**：這是啟用跨 AZ 負載平衡後，10 台平均分擔的結果，但 NLB 預設沒有啟用。
- **50%**：這是 AZ-a 的兩台合計承受的比例，還要再除以 2。

官方文件：[Elastic Load Balancing 的運作方式](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)、[Network Load Balancer 的屬性](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html)

</Quiz>

<Quiz
  qnum={23}
  total={65}
  question="某影音平台以 Auto Scaling 群組處理 SQS 佇列中的轉檔工作，每台執行個體一次處理一則訊息，平均需要 40 秒。訊息從進入佇列到開始處理，公司可以接受最多等待 10 分鐘。團隊要以「佇列中的訊息數 ÷ 執行中的台數」作為目標追蹤的指標，目標值應該設為多少？"
  options={[
    '每台 4 則',
    '每台 15 則',
    '每台 400 則',
    '每台 600 則',
  ]}
  answer={1}>

**正解：B**

目標值就是**每台可以接受的積壓數**：可接受的等待時間 ÷ 每則訊息的處理時間，也就是 600 秒 ÷ 40 秒 ＝ **15 則**。實際積壓超過這個值時，Auto Scaling 會增加執行個體；低於這個值時則會減少。

- **4 則**：這是用 40 ÷ 10 算出來的，單位與方向都不對。每台只積壓 4 則時，等待不到 3 分鐘，會多開許多不需要的執行個體。
- **400 則**：這是用 40 × 10 算出來的。每台積壓 400 則要等 16,000 秒，超過 4 小時。
- **600 則**：600 是可接受等待的秒數，還要除以每則訊息的處理時間，才會變成訊息數。

官方文件：[依 SQS 佇列擴展 Auto Scaling 群組](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html)

</Quiz>

<Quiz
  qnum={24}
  total={65}
  question="某電商每天 12:00 開賣限量商品。Auto Scaling 群組的最小容量是 4 台、最大容量是 60 台，並以目標追蹤將平均 CPU 維持在 50%。團隊加了一個 11:00 的排程動作，把期望容量（desired capacity）調到 40 台。但開賣前的 CPU 很低，多出來的執行個體從 11:20 起陸續被終止，到 12:00 只剩 12 台。團隊希望開賣時維持 40 台，其他時段仍依負載增減。哪個做法最合適？"
  options={[
    '在目標追蹤政策中調低 CPU 目標值，並保留現有的排程動作',
    '在排程動作中一併調高最大容量，稍後再由另一個排程動作調回',
    '在排程動作中一併調高最小容量，稍後再由另一個排程動作調回',
    '在目標追蹤政策中停用縮減（scale-in），並保留現有的排程動作',
  ]}
  answer={2}>

**正解：C**

目標追蹤看到 CPU 低於目標值就會縮減，但不會低於群組的**最小容量**。排程動作只調高期望容量時，這個數字隨後可能被擴展政策改掉；連最小容量一起調高，40 台才守得住。開賣後再把最小容量調回 4 台，其他時段就照常依負載增減。

- **調低 CPU 目標值**：目標值要低到開賣前也不觸發縮減，其他時段就會跟著多開好幾倍的執行個體。
- **調高最大容量**：上限 60 台已高於所需的 40 台，問題是容量被縮減，不是擴展不上去。
- **停用縮減**：開賣時能留住 40 台，但之後負載下降也不會縮小，其他時段就無法依負載增減。

官方文件：[Auto Scaling 的排程擴展](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html)、[目標追蹤擴展政策](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html)

</Quiz>

<Quiz
  qnum={25}
  total={65}
  question="一家線上測驗平台以 EC2 Auto Scaling 群組提供服務，平時 4 台就夠用。軟體與題庫都已包進 AMI，新機啟動後 40 秒就能接受請求。群組目前採用簡單擴展政策：平均 CPU 超過 60% 時增加 1 台，再等待 5 分鐘的冷卻時間。學校隨時可能舉行超過 10,000 人的測驗，時間沒有規律；這時 CPU 會立刻衝到 95%，要有 20 台才夠，卻要一個多小時才補得上。平台希望 10 分鐘內就能補足，但不願意長時間支付閒置執行個體的運算費用。哪個做法最合適？"
  options={[
    '將群組的最小容量，提高到歷來測驗尖峰時所需要的台數',
    '為群組加入暖集區（warm pool），備妥的執行個體保持停止狀態',
    '為群組啟用預測性擴展，並設定提前 15 分鐘啟動執行個體',
    '將擴展政策改為步進擴展，並在超出門檻越多時增加越多台',
  ]}
  answer={3}>

**正解：D**

瓶頸是**每次只增加 1 台**：從 4 台到 20 台要擴展 16 次，每次都要再等 5 分鐘的冷卻時間，所以超過一小時。**步進擴展**依超出門檻的幅度決定增加的台數，CPU 衝到 95% 時可以一次增加 16 台，也不必等待冷卻時間。新機 40 秒就能上線，初始化並不是問題。

- **提高最小容量**：反應夠快，但沒有測驗時，也要一直支付這些執行中執行個體的運算費用。
- **暖集區**：它省下新機的初始化時間，但這裡的新機 40 秒就能上線，每次仍然只增加 1 台。初始化要花好幾分鐘時才適合使用。
- **預測性擴展**：它依歷史流量的週期來預測，而這裡的測驗時間沒有規律，無從預測。

官方文件：[步進與簡單擴展政策](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html)、[Auto Scaling 的暖集區](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html)

</Quiz>

<Quiz
  qnum={26}
  total={65}
  question="門號開通申請會先送進某電信公司的 SQS FIFO 佇列，並以門號作為訊息群組 ID。處理失敗的訊息會在佇列中重試 3 天，之後才移入 FIFO 死信佇列（DLQ）。客服需要在訊息移入 DLQ 後，還有 7 天可以調查原因。依公司的個資規定，每則訊息從送出起最多只能保存 12 天。DLQ 的訊息保留期間應該設為多久？"
  options={[
    '4 天',
    '7 天',
    '10 天',
    '14 天',
  ]}
  answer={1}>

**正解：B**

FIFO 佇列的訊息移入 DLQ 時，**送出時間（enqueue timestamp）會重設**，保留期間從移入的那一刻重新起算。設為 **7 天**剛好是客服需要的時間，訊息在送出後第 3 ＋ 7 ＝ 10 天刪除，沒有超過 12 天的上限。標準佇列則不會重設，必須把重試的天數一併算進去。

- **4 天**：保留期間從移入 DLQ 時起算，客服只有 4 天可以調查，不到需要的 7 天。
- **10 天**：訊息會留到送出後第 13 天，超過個資規定的 12 天。只有標準佇列不會重設送出時間，才需要加上重試的 3 天。
- **14 天**：調查時間足夠，但訊息會留到送出後第 17 天，超過個資規定的 12 天。

官方文件：[SQS 死信佇列與保留期間](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)

</Quiz>

<Quiz
  qnum={27}
  total={65}
  question="連鎖藥局的門市系統把銷售紀錄送到 AWS，由多個消費者程式同時處理，並調整 Aurora 資料庫中的庫存。一筆交易在幾分鐘內可能陸續送出結帳、改量、作廢等訊息，每則都帶有同一個交易編號，以及各自不同的事件編號。最近有些作廢比結帳先被處理，庫存因此出錯。公司要求不再發生這種情況，而且每則訊息都要處理到。哪個設計最合適？"
  options={[
    '標準佇列，消費者在同一個資料庫交易中登記交易編號並扣減庫存',
    'FIFO 佇列，門市系統以交易編號作為每則訊息的訊息群組 ID',
    'FIFO 佇列，門市系統以交易編號作為每則訊息的重複資料刪除 ID',
    '標準佇列，消費者在扣減庫存期間持續延長訊息的可見性逾時',
  ]}
  answer={1}>

**正解：B**

FIFO 佇列讓**同一個訊息群組**裡的訊息依送出順序逐一處理。以交易編號作為**訊息群組 ID**，結帳就會先於改量與作廢；不同交易屬於不同群組，仍可由多個消費者同時處理。重複資料刪除 ID 則使用每則都不同的事件編號，訊息才不會被當成重複。

- **標準佇列加上登記交易編號**：標準佇列不保證順序，而且同一筆交易的第二則訊息會因編號已登記而被略過。每筆交易只有一則訊息、但可能重送時，才適合這樣做。
- **FIFO 的重複資料刪除 ID**：結帳之後 5 分鐘內送出的改量與作廢會帶有相同的 ID，被當成重複而不會交付。
- **延長可見性逾時**：它讓處理中的訊息不會被其他消費者取走，但不會決定不同訊息之間的先後順序。

官方文件：[使用 SQS 的訊息群組 ID](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagegroupid-property.html)、[SQS 的訊息重複資料刪除 ID](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagededuplicationid-property.html)

</Quiz>

<Quiz
  qnum={28}
  total={65}
  question="某公司用 Route 53 代管 example.com，要新增兩筆記錄：www.example.com 指向第三方網站代管平台提供的網域名稱，docs.example.com 指向公司自己的 CloudFront 散佈。團隊希望目標的 IP 變動時都不需要人工更新記錄，並盡量減少 Route 53 的查詢費用。兩筆記錄應如何設定？"
  options={[
    'www 使用 CNAME 記錄，docs 使用 Alias 記錄',
    'www 使用 Alias 記錄，docs 使用 CNAME 記錄',
    'www 與 docs 都使用 Alias 記錄',
    'www 與 docs 都使用 CNAME 記錄',
  ]}
  answer={0}>

**正解：A**

**Alias 記錄**可以直接指向 CloudFront 散佈等 AWS 資源，Route 53 會自動回應目前有效的 IP，而且對 AWS 資源的 Alias 查詢**不收費**。它不能指向 AWS 以外的網域名稱，所以第三方平台要用 **CNAME**。

- **兩筆對調**：Alias 無法指向第三方的網域名稱，www 會設定不了；docs 用 CNAME 則會產生查詢費用。
- **都用 Alias**：docs 沒問題，但 Alias 只能指向特定的 AWS 資源，或同一個託管區域內的記錄，無法指向第三方平台。
- **都用 CNAME**：兩筆都能解析，IP 變動也不用處理，但 docs 的查詢會收費，改用 Alias 就能省下。

官方文件：[Alias 與非 Alias 記錄的比較](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html)

</Quiz>

<Quiz
  qnum={29}
  total={65}
  question="某日本連鎖超市的會員 App 在東京與大阪兩個 Region 各有一套環境，使用者都在日本，Route 53 目前採用延遲路由。東京環境的負載已接近上限，大阪還有餘裕。團隊希望把住在兩地之間的使用者逐步改由大阪服務，東京周邊的使用者維持不變，日後也能視負載微調。團隊應該怎麼做？"
  options={[
    '改用加權路由（Weighted），並逐步調高大阪那筆記錄的權重',
    '改用地理位置路由（Geolocation），並將中部各縣指向大阪',
    '改用地理鄰近路由（Geoproximity），並逐步調高大阪的偏差值',
    '維持延遲路由（Latency），並以東京的 CPU 警示作為健康檢查',
  ]}
  answer={2}>

**正解：C**

**地理鄰近路由**依使用者與資源的距離分流，每筆記錄都可以設定**偏差值（bias）**。調高大阪的偏差值，兩地的分界就往東京方向移動，只有分界附近的使用者會改連大阪，東京周邊不變。日後改這個數字就能微調。

- **加權路由**：它依比例隨機分配使用者，東京周邊的人也會被分到大阪。
- **地理位置路由**：它在日本只能以整個國家為單位，無法把個別的縣分給大阪。
- **延遲路由加健康檢查**：警示觸發時，東京的記錄會整筆停用，所有使用者都轉到大阪，無法只移動一部分。

官方文件：[Route 53 地理鄰近路由](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geoproximity.html)、[Route 53 地理位置路由](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geo.html)

</Quiz>

<Quiz
  qnum={30}
  total={65}
  question="某報價系統目前只部署在一個 Region。公司要求主要 Region 整個失效時，資料遺失以分鐘計，服務在一小時內恢復；平時則要盡量壓低備援 Region 的費用，不希望有應用伺服器長時間閒置。哪一種災難復原策略最合適？"
  options={[
    'Pilot Light',
    'Warm Standby',
    'Backup and Restore',
    'Multi-Site Active/Active',
  ]}
  answer={0}>

**正解：A**

**Pilot Light** 平時在備援 Region 持續複寫資料，並先備妥資料庫、網路等核心基礎設施，應用伺服器等到災難時才啟動。AWS 對這個策略的參考值是資料遺失（RPO）以分鐘計、復原時間（RTO）以數十分鐘計，符合題目的要求，平時也沒有閒置的應用伺服器。

- **Warm Standby**：資料遺失更少，復原時間也更短，但備援 Region 要一直運行縮小規模的完整環境，平時就有伺服器費用。
- **Backup and Restore**：平時費用最低，但要從備份還原資料並重建環境，資料遺失與復原時間通常以小時計。
- **Multi-Site Active/Active**：兩個 Region 同時對外服務，復原最快，費用也最高。

官方文件：[Well-Architected：依復原目標選擇災難復原策略](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html)、[雲端的災難復原選項](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)

</Quiz>

<Quiz
  qnum={31}
  total={65}
  question="某訂單系統使用單一的 RDS for MySQL 執行個體。上週有一支批次程式出錯，在 14:05 清空了一張資料表，團隊只能還原到當天凌晨的手動快照，遺失了大半天的訂單。公司要求日後發生同類事故時，最多遺失 10 分鐘的資料。哪個做法最合適？"
  options={[
    '為執行個體啟用自動備份',
    '將執行個體改為 Multi-AZ 部署',
    '為執行個體建立跨 Region 唯讀複本',
    '為執行個體啟用刪除保護',
  ]}
  answer={0}>

**正解：A**

開啟**自動備份**後，RDS 每 5 分鐘把交易日誌上傳到 S3，保留期內可以**還原到指定的時間點（PITR）**。事故發生時，選擇出錯之前的時間點還原成新的執行個體，再把資料取回即可。

- **Multi-AZ**：待命執行個體是同步複寫，清空資料表的動作會立刻同步過去。它防的是硬體或 AZ 故障，不是誤刪資料。
- **跨 Region 唯讀複本**：清空資料表的動作通常很快就會複寫到複本，提升為主庫後，同一張資料表一樣是空的。
- **刪除保護**：它只防止整個資料庫執行個體被刪除，擋不住 SQL 清空資料表。

官方文件：[將 RDS 執行個體還原到指定時間](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html)

</Quiz>

<Quiz
  qnum={32}
  total={65}
  question="某食品公司的 ERP 使用東京 Region 的 RDS for MariaDB，而且軟體廠商只支援 MariaDB。公司要求東京整個 Region 失效時，能在 1 小時內於首爾恢復寫入，遺失的資料不超過 5 分鐘。平時首爾工廠的報表查詢也要讀取當地的資料庫，不必連回東京。哪個方案符合這些需求？"
  options={[
    '以 AWS Backup 每小時將快照複製到首爾，災難時用快照還原資料庫',
    '遷移到 Aurora 全球資料庫，災難時將首爾的次要叢集升級為主叢集',
    '在首爾建立跨 Region 唯讀複本，災難時將它升級為獨立資料庫',
    '在東京啟用 Multi-AZ 部署，災難時由另一個 AZ 的待命執行個體接手',
  ]}
  answer={2}>

**正解：C**

**跨 Region 唯讀複本**平時就在首爾提供讀取，災難時可以**升級（promote）** 為可寫入的獨立資料庫，引擎仍是 MariaDB。複寫是非同步的，延遲通常很短，但要持續監控複本落後時間，確認沒有超過 5 分鐘。升級後，應用程式要改連首爾的端點。

- **跨 Region 快照**：可能遺失 1 小時以上的資料，超過 5 分鐘的上限；平時首爾也沒有資料庫可供查詢。
- **Aurora 全球資料庫**：復原時間與資料遺失量都符合，但 Aurora 只相容 MySQL 與 PostgreSQL，廠商不支援。
- **Multi-AZ 部署**：它只能承受單一 AZ 失效，整個東京 Region 失效時兩台都會停擺，首爾也沒有可以讀取的資料庫。

官方文件：[RDS 唯讀複本](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)

</Quiz>

<Quiz
  qnum={33}
  total={65}
  question="某建築師事務所要為圖檔系統建立一套測試環境，所有 Windows EC2 都放在同一個 AZ。系統透過 SMB 存取共用資料夾，並以 Active Directory 群組設定 NTFS 權限，這兩點都必須和正式環境相同。測試用的圖檔每晚會從正式環境重新複製；這個 AZ 失效時，測試環境停用一兩天也沒有關係。事務所希望共用資料夾由受管服務提供，不必自行維護主機，而且費用越低越好。哪個方案最合適？"
  options={[
    '使用 Amazon EFS 檔案系統，檔案系統類型選 Regional',
    '使用 FSx for Windows File Server，部署類型選 Single-AZ',
    '使用 FSx for Windows File Server，部署類型選 Multi-AZ',
    '使用 Amazon S3 File Gateway，檔案共用類型選 SMB',
  ]}
  answer={1}>

**正解：B**

測試環境的執行個體都在同一個 AZ，這個 AZ 失效時停用一兩天也可以接受，所以**不需要第二個 AZ 的待命檔案伺服器**。**Single-AZ** 部署提供相同的 SMB、Active Directory 整合與 NTFS 權限，費用比 Multi-AZ 低，元件故障時也會自動更換。

- **EFS Regional**：它使用 NFS，不支援 Windows 執行個體，也沒有 NTFS 權限。
- **Multi-AZ 部署**：功能都符合，但它在另一個 AZ 多維持一台待命檔案伺服器，費用較高。正式環境不能因單一 AZ 失效而停擺時，才需要它。
- **S3 File Gateway**：它支援 SMB 與 Active Directory，但閘道要跑在事務所自己管理的 EC2 執行個體上，仍然要維護主機。

官方文件：[FSx for Windows 的 Single-AZ 與 Multi-AZ](https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html)

</Quiz>

<Quiz
  qnum={34}
  total={65}
  question="理賠案件核准後，某產險公司的理賠系統要把事件送給付款、通知、統計三個下游系統，任一下游暫時離線時都不能漏掉事件。上個月統計系統的程式有錯，處理完數千筆事件後才發現，原始事件卻已經不在了。公司希望往後能把過去 30 天內的事件重新送給指定的下游，理賠系統不必再次發布。哪兩項設定應一併採用？（選兩項）"
  options={[
    '將事件發布到 EventBridge 事件匯流排，由規則送到各下游的 SQS 佇列',
    '將各下游 SQS 佇列的訊息保留期間調到上限，並為佇列啟用長輪詢',
    '將事件發布到 SNS 標準主題，各下游以自己的 SQS 佇列訂閱這個主題',
    '為 SNS 標準主題的每個訂閱設定死信佇列（DLQ），收集投遞失敗的事件',
    '為 EventBridge 事件匯流排建立封存（archive），需要時依規則重播',
  ]}
  answer={[0, 4]}>

**正解：A、E**

**封存與重播（archive and replay）** 讓 EventBridge 保存匯流排收到的事件，日後可以指定時間範圍，並只重播到統計系統的規則，理賠系統不必動作。每條規則的目標都是下游自己的 **SQS 佇列**，下游離線期間，事件會先留在佇列中。

- **延長佇列的保留期間**：訊息處理完就會從佇列刪除，保留期間再長也找不回來，而且上限只有 14 天。
- **SNS 標準主題**：下游離線時事件會留在佇列中，但主題不會保存已經送出的事件，事後無法重新送出。
- **訂閱的 DLQ**：它只留下送不到訂閱端點的事件，而統計系統的事件都已成功送達，不會出現在這裡。

官方文件：[EventBridge 事件匯流排](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html)、[EventBridge 的事件封存](https://docs.aws.amazon.com/eventbridge/latest/userguide/encryption-archives.html)

</Quiz>

<Quiz
  qnum={35}
  total={65}
  question="某三層式架構的應用程式，EC2 全部位於同一個 AZ，後端是單一 AZ 的 RDS for PostgreSQL。公司要求任何一個 AZ 失效時，應用層與資料層都能自動恢復服務，不需要人工介入。哪兩項變更合起來能滿足需求？（選兩項）"
  options={[
    '將 EC2 放入橫跨多個 AZ 的 Auto Scaling 群組，並由 ALB 分流',
    '將 RDS 改為 Multi-AZ 部署，由待命執行個體接手',
    '在另一個 AZ 建立 RDS 唯讀複本，並設定 CloudWatch 警示',
    '為 EC2 設定自動復原，並以 CloudWatch 警示觸發',
    '以 AWS Backup 每小時備份，並複製到另一個 Region',
  ]}
  answer={[0, 1]}>

**正解：A、B**

應用層由**橫跨多個 AZ 的 Auto Scaling 群組**補足執行個體，ALB 只把流量送到健康的目標；資料層由 **RDS Multi-AZ** 維持一個同步複寫的待命執行個體，故障時自動切換。兩層都不需要人工介入。

- **唯讀複本加警示**：RDS 不會自動把唯讀複本提升為主庫，收到警示後仍要有人操作。
- **EC2 自動復原**：它處理的是單一主機的硬體問題。AZ 失效時，執行個體仍然留在同一個 AZ。
- **AWS Backup**：備份能保住資料，但重建執行個體與還原資料庫都要有人啟動，也需要較長的時間。

官方文件：[RDS Multi-AZ 資料庫執行個體部署](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html)

</Quiz>

<Quiz
  qnum={36}
  total={65}
  question="六台病毒碼更新伺服器分布在三個 Region，各有一個公有 IP，網域由 Route 53 代管。舊版用戶端程式已無法修改，DNS 回應只要包含多個 IP，程式就會當掉。防毒公司希望下載流量大致平均分散到六台伺服器，而且 Route 53 不會回應已經故障的伺服器。哪兩項設定應一併採用？（選兩項）"
  options={[
    '將這些伺服器的記錄 TTL 縮短，並統一設定為 30 秒',
    '為每台伺服器各建立一個健康檢查，並關聯到它的記錄',
    '建立一筆簡單路由（Simple）記錄，並列出所有伺服器的 IP',
    '為每台伺服器各建立一筆多值回應（Multivalue answer）記錄',
    '為每台伺服器各建立一筆加權（Weighted）記錄，權重都相同',
  ]}
  answer={[1, 4]}>

**正解：B、E**

**加權記錄**在每次查詢時只挑一筆回應，也就是一個 IP，舊版程式才能正常運作；六筆的權重相同，流量就會大致平均。每筆記錄再關聯各自的**健康檢查**，Route 53 就不會挑到故障的伺服器。

- **縮短 TTL**：用戶端會較快重新查詢，但 Route 53 仍可能回應故障的伺服器。
- **簡單路由記錄**：它會一次回應全部的 IP，也無法個別排除故障的伺服器。
- **多值回應記錄**：它每次會回應多筆健康的記錄，這裡最多有六個 IP，舊版程式會當掉。用戶端能自行改試其他 IP 時，它才合適。

官方文件：[Route 53 加權路由](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html)、[Route 53 健康檢查](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html)

</Quiz>

<Quiz
  qnum={37}
  total={65}
  question="新聞網站的 Aurora MySQL 叢集有一個寫入節點，規格是 db.r7g.4xlarge，另有三個狀態正常的複本。網站讀取用的複本是 db.r7g.2xlarge，搜尋用的是 db.r7g.large，兩者的容錯移轉優先順序都是 tier 1。分析用的複本是 db.r7g.4xlarge，優先順序是 tier 3。寫入節點突然故障時，結果是什麼？"
  options={[
    '搜尋用的複本升級為寫入節點',
    '網站讀取用的複本升級為寫入節點',
    '分析用的複本升級為寫入節點',
    'Aurora 重建寫入節點，複本都不升級',
  ]}
  answer={1}>

**正解：B**

Aurora 會自動升級一個複本。它先比較**容錯移轉優先順序**，數字越小越優先；同一級有多個複本時，選**規格最大**的。tier 1 有網站讀取用與搜尋用兩個複本，前者較大，所以由它接手。若希望由規格與寫入節點相同的分析用複本接手，要先把它的優先順序調到最前面。

- **搜尋用的複本**：它的優先順序也是 tier 1，但同一級有多個複本時，Aurora 會選規格較大的網站讀取用複本。
- **分析用的複本**：規格雖然和原本的寫入節點相同，但 Aurora 會先比優先順序，tier 3 排在 tier 1 之後。
- **重建寫入節點**：叢集沒有任何複本時才會這樣處理，這裡有三個可以升級的複本。

官方文件：[Aurora 叢集的容錯能力](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html)

</Quiz>

## Domain 3 · 設計高效能的架構（第 38–52 題）

<Quiz
  qnum={38}
  total={65}
  question="某氣象研究單位把颱風模擬搬到 AWS，由 48 台 EC2 以 MPI 平行計算，節點之間不斷交換大量的小訊息。執行個體目前分散在三個 AZ。監控顯示平均 CPU 使用率只有 30%，其餘時間都在等待節點之間的通訊。每次模擬約需 3 小時，中途失敗可以重跑。哪個做法最能縮短模擬時間？"
  options={[
    '將節點放進橫跨三個 AZ 的分散置放群組，並啟用增強型聯網',
    '將節點換成時脈更高的運算最佳化機型，並維持現有的 AZ 配置',
    '將節點集中到同一個 AZ 的叢集置放群組，並啟用 EFA 網路介面',
    '以 Spot Fleet 在三個 AZ 增加更多節點，並混用多種執行個體類型',
  ]}
  answer={2}>

**正解：C**

MPI 這類緊密耦合的運算，瓶頸通常是節點之間的延遲。**叢集置放群組**把執行個體放在同一個 AZ 內彼此靠近的位置，**EFA（Elastic Fabric Adapter）** 讓 MPI 繞過作業系統核心，直接使用網路介面，兩者都能縮短等待時間。模擬可以重跑，所以不需要為了可用性分散到多個 AZ。

- **分散置放群組**：它把節點放在不同的硬體上，降低同時故障的機會，但訊息仍要跨 AZ 傳送，延遲不會縮短。
- **時脈更高的機型**：CPU 只用了 30%，處理器再快，也只是花更多時間等待訊息。
- **增加 Spot 節點**：節點越多，彼此的通訊也越多，而現在的瓶頸是通訊，不是運算能力。

官方文件：[EC2 置放群組](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html)、[Elastic Fabric Adapter](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/efa.html)

</Quiz>

<Quiz
  qnum={39}
  total={65}
  question="某對外 API 由 API Gateway 與 Java 21 的 Lambda 函式（以 zip 部署）組成。流量整天都可能突然暴增，時間無法預測。冷啟動約需 6 秒，主要花在框架初始化；團隊希望把冷啟動縮短到 1 秒左右，又不想為閒置容量付費。哪個做法最合適？"
  options={[
    '為函式啟用 SnapStart，並發布新的函式版本',
    '為函式別名設定佈建並行，並以排程調整數量',
    '為函式設定保留並行，數值等於尖峰並行數',
    '以 EventBridge 排程，每 5 分鐘呼叫函式一次',
  ]}
  answer={0}>

**正解：A**

**SnapStart** 會在發布版本時先完成初始化，並為執行環境建立快照，之後的冷啟動直接從快照恢復，通常能從數秒縮短到一秒以內。它只對已發布的版本生效，所以 API Gateway 要呼叫該版本，或指向它的別名；用在 Java 受管執行環境**不另外收費**。流量可以預測、又不能容忍任何冷啟動時，較適合用佈建並行。

- **佈建並行加排程**：能避免冷啟動，但只要設定了就要持續付費；流量無法預測時，排程也對不上尖峰。
- **保留並行**：它替函式預留一份並行額度，同時也是上限，但不會預先初始化執行環境。
- **定時呼叫**：只能讓少數執行環境保持待命，突然湧入的大量請求仍會遇到冷啟動。

官方文件：[Lambda SnapStart 的運作方式與限制](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html)

</Quiz>

<Quiz
  qnum={40}
  total={65}
  question="影片辨識服務跑在 Amazon ECS 上，底層是由 EC2 GPU 執行個體組成的 Auto Scaling 群組。流量上升時，服務自動擴展會把任務數從 10 個加到 30 個，但其中約 20 個因為節點的 GPU 不足而無法放置。群組目前依平均 CPU 擴展，而這些任務不論忙閒，CPU 使用率都在 15% 左右。團隊希望節點數能跟著任務的需求自動增減。哪個做法最合適？"
  options={[
    '將這個服務改用 Fargate 容量提供者，並沿用原本的任務定義',
    '以這個群組建立容量提供者（capacity provider），並啟用受管擴縮',
    '將這個群組的平均 CPU 目標值調低，並提高群組的最大容量',
    '將服務自動擴展的任務數上限調高，並縮短擴展的冷卻時間',
  ]}
  answer={1}>

**正解：B**

**容量提供者**把 ECS 叢集和 Auto Scaling 群組連在一起。啟用**受管擴縮（managed scaling）** 後，ECS 會依等待放置的任務所需的資源（包含 GPU），算出需要幾台節點，再調整群組的台數。任務減少時也會縮減，不再受 CPU 指標影響。

- **Fargate 容量提供者**：它省去管理節點的工作，但 Fargate 上的任務無法使用 GPU。
- **調低 CPU 目標值**：CPU 不論忙閒都在 15% 左右，目標值比它高就不會擴展，比它低就會一路擴展到最大容量，都和任務的需求無關。
- **提高任務數上限**：它只會產生更多任務，節點的 GPU 數量不變，無法放置的任務反而更多。

官方文件：[ECS 的 Auto Scaling 群組容量提供者](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/asg-capacity-providers.html)、[在 ECS 上使用 GPU](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-gpu.html)

</Quiz>

<Quiz
  qnum={41}
  total={65}
  question="某 PostgreSQL 資料庫跑在 EC2 上，資料放在一顆 500 GiB 的 gp2 磁碟區。尖峰時需要持續 9,000 IOPS，每次讀寫約 8 KiB，目前明顯不足；資料量在一年內不會超過 400 GiB。團隊希望以最低成本達到所需效能。哪個做法最合適？"
  options={[
    '改用 500 GiB 的 gp3，佈建 9,000 IOPS，吞吐量用預設值',
    '改用 500 GiB 的 gp3，佈建 9,000 IOPS 與 400 MiB/s',
    '改用 500 GiB 的 io2，並佈建 9,000 IOPS',
    '維持使用 gp2，並把容量擴大到 3,000 GiB',
  ]}
  answer={0}>

**正解：A**

9,000 IOPS × 8 KiB 約為 **70 MiB/s**，低於 gp3 預設的 **125 MiB/s**，所以只要加購 IOPS 就夠了。**gp3** 的效能與容量脫鉤，也不必加大磁碟區。四個選項都達得到所需效能，這個做法的成本最低。

- **gp3 加購吞吐量**：效能足夠，但這個工作負載只需要約 70 MiB/s，多付的吞吐量用不到。
- **io2**：效能足夠，但佈建 IOPS 的單價高出許多，題目也沒有要求它的耐久度與延遲等級。
- **擴大 gp2**：3,000 GiB 的基準效能剛好是 9,000 IOPS，但要為用不到的容量付費。

官方文件：[gp2 與 gp3 的效能與價格比較](https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-storage-compare-volume-types.html)、[EBS 各類磁碟區的 IOPS 範圍](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html)

</Quiz>

<Quiz
  qnum={42}
  total={65}
  question="某券商要把一套自建的叢集資料庫搬到 AWS，四個節點都是 Nitro 架構的 Linux EC2，部署在同一個 AZ。叢集軟體要求所有節點連接同一個區塊裝置（block device），由軟體自行協調各節點的寫入，磁碟延遲必須低於 1 毫秒。哪個做法最合適？"
  options={[
    '建立一顆 gp3 磁碟區，啟用 Multi-Attach 後連接到所有節點',
    '建立一個 EFS 檔案系統，以 NFS 用戶端掛載到所有節點',
    '建立一顆 io2 磁碟區，啟用 Multi-Attach 後連接到所有節點',
    '使用各節點的 NVMe 執行個體儲存，由軟體在節點之間複寫',
  ]}
  answer={2}>

**正解：C**

**Multi-Attach** 讓同一顆磁碟區同時連接到同一個 AZ 內最多 16 台 Nitro 執行個體，只有 io1、io2 等 Provisioned IOPS SSD 類型支援，而 **io2** 的延遲也低於 1 毫秒。EBS 不會協調多台同時寫入，必須由叢集軟體處理，這套資料庫正好具備這項能力。

- **gp3 加上 Multi-Attach**：這種磁碟區不支援 Multi-Attach，無法同時連接到四個節點。
- **EFS 檔案系統**：多個節點可以同時讀寫，但它提供的是檔案介面，而叢集軟體要的是區塊裝置。
- **執行個體儲存**：延遲很低，但每個節點各用自己的裝置，不符合叢集軟體要連接同一個裝置的要求。

官方文件：[EBS Multi-Attach](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes-multi.html)

</Quiz>

<Quiz
  qnum={43}
  total={65}
  question="數百台 EC2 正在為一家金融科技公司訓練詐騙偵測模型，訓練程式透過 S3 API 反覆讀取數億個約 100 KB 的物件。這些 EC2 與貯體在同一個 Region，而且都位於同一個 AZ。效能分析顯示，GPU 大半時間都在等 S3 Standard 回應讀取請求，但沒有任何請求被節流。原始資料另有備份，訓練用的這一份遺失時可以重新產生。程式可以換貯體，但不能改寫讀取方式。團隊希望大幅縮短讀取延遲，應該採用哪個做法？"
  options={[
    '將訓練資料匯入 FSx for Lustre 檔案系統，並掛載到所有執行個體',
    '將訓練資料的物件重新命名，平均分散到更多前綴（prefix）之下',
    '將訓練資料留在原貯體，並改用 S3 Transfer Acceleration 端點',
    '將訓練資料複製到同一個 AZ 的 S3 Express One Zone 目錄貯體',
  ]}
  answer={3}>

**正解：D**

**S3 Express One Zone** 把資料放在單一 AZ，和運算資源放在一起時，讀取延遲穩定維持在個位數毫秒，明顯低於 S3 Standard。它仍然使用 S3 API，程式換成新的貯體就行。代價是資料只存在一個 AZ，而這份資料可以重新產生。

- **FSx for Lustre**：它的延遲很低，也能連結 S3，但資料要以檔案路徑讀取，而這支程式只能使用 S3 API。
- **分散到更多前綴**：它提高的是每秒可處理的請求數，適合遇到節流的時候，單次請求的延遲不會縮短。
- **S3 Transfer Acceleration**：它加速的是用戶端與貯體之間的長距離傳輸，而這些 EC2 與貯體在同一個 Region。

官方文件：[S3 Express One Zone 的特點](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-express-one-zone.html)、[S3 Express One Zone 的效能設計建議](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-express-optimizing-performance-guidelines-design-patterns.html)

</Quiz>

<Quiz
  qnum={44}
  total={65}
  question="200 台 Linux 算圖節點共用一個 EFS 檔案系統。完成的檔案會隨即移走，所以檔案系統中的資料一直維持在 400 GiB 左右。算圖全天不停，所有節點合計持續寫入 90 到 100 MiB/s。檔案系統目前使用 Bursting 吞吐量模式，爆量額度用完後，寫入速度就明顯下降。這家動畫公司希望穩定達到所需的吞吐量，並盡量降低成本。哪個做法最合適？"
  options={[
    '維持 Bursting 模式，並以生命週期管理將冷檔移到 IA 類別',
    '將吞吐量模式改為 Elastic，並維持現有的效能模式',
    '維持 Bursting 模式，並以 Max I/O 效能模式重建檔案系統',
    '將吞吐量模式改為 Provisioned，並依尖峰寫入量佈建',
  ]}
  answer={3}>

**正解：D**

Bursting 模式的基準是每 GiB 50 KiB/s，400 GiB × 50 KiB/s 約為 **20 MiB/s**，撐不住持續的 90 到 100 MiB/s。這裡的負載全天穩定，需要多少也很清楚，適合用 **Provisioned** 模式佈建 100 MiB/s，費用依佈建量計算，不隨傳輸量增加。

- **移到 IA 類別**：它降低的是儲存費用。Bursting 的基準依 Standard 類別中的資料量計算，檔案移走後反而更低。
- **Elastic 模式**：它達得到所需的吞吐量，但依實際傳輸量計費，適合起伏大或難以預測的負載。這裡全天持續寫入，費用會高出許多。
- **Max I/O 效能模式**：基準吞吐量仍由資料量決定，400 GiB 只有約 20 MiB/s，爆量額度一樣會用完。

官方文件：[EFS 的效能與吞吐量模式](https://docs.aws.amazon.com/efs/latest/ug/performance.html)

</Quiz>

<Quiz
  qnum={45}
  total={65}
  question="某社群 App 的個人頁要列出使用者的好友與成為好友的日期，每次都只用使用者 ID 查出直接好友，不需要再往外找朋友的朋友。好友關係共有數十億筆，隨時都在增減；目前存放在 Aurora MySQL，尖峰時已難以負荷。新資料庫在尖峰時每秒要應付 500,000 次查詢，延遲必須維持在個位數毫秒，團隊也不想管理執行個體的規格與數量。團隊應將這份關係資料移到哪個服務？"
  options={[
    'Amazon Redshift',
    'Amazon DynamoDB',
    'Amazon Neptune',
    'Amazon OpenSearch Service',
  ]}
  answer={1}>

**正解：B**

每次查詢都只用**已知的使用者 ID** 讀取一段資料，不必沿著關係逐層往外找。**Amazon DynamoDB** 以使用者 ID 為分區鍵、好友 ID 為排序鍵，用 Query 就能取得這個人的好友清單。資料會分散到許多分區，每秒數十萬次查詢時，延遲仍能維持在個位數毫秒，也沒有執行個體要管理。

- **Redshift**：它是資料倉儲，適合掃描大量資料做彙總分析，不適合每秒數十萬次、延遲要在個位數毫秒的線上查詢。
- **Neptune**：它擅長沿著關係逐層往外找，例如推薦朋友的朋友。這裡每次只查一層，用不到圖形查詢；一個叢集最多 15 個讀取複本，也難以應付每秒 500,000 次查詢。
- **OpenSearch Service**：它擅長全文檢索與條件篩選，不適合作為每秒數十萬次、只用 ID 取出清單的主要資料庫。

官方文件：[DynamoDB 的 Query 操作](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html)、[DynamoDB 的主索引鍵](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html)

</Quiz>

<Quiz
  qnum={46}
  total={65}
  question="某製造集團有 40 個廠區，每個廠區約有 300 台裝置。每台裝置每分鐘上傳一筆約 500 bytes 的讀數，同一秒常有多台裝置上傳。讀數要存進 DynamoDB，寫入後不再修改。監控畫面只有一種查詢：列出某個廠區最近 5 分鐘內所有裝置的讀數，並依時間排序；團隊希望每次更新畫面只發出一次 Query。資料表的主鍵應如何設計？"
  options={[
    '分區鍵：裝置 ID；排序鍵：時間戳#廠區 ID',
    '分區鍵：廠區 ID；排序鍵：時間戳#裝置 ID',
    '分區鍵：廠區 ID；排序鍵：裝置 ID#時間戳',
    '分區鍵：時間戳；排序鍵：廠區 ID#裝置 ID',
  ]}
  answer={1}>

**正解：B**

Query 必須指定**單一的分區鍵值**，範圍條件只能用在**排序鍵**。畫面固定查詢一個廠區，所以用廠區 ID 當分區鍵；排序鍵以時間戳開頭，才能直接取出最近 5 分鐘並依時間排好，後面接上裝置 ID，同一時刻的讀數才不會互相覆寫。5 分鐘約有 300 × 5 = 1,500 筆，合計約 750 KB，低於單次 Query 的 1 MB 上限；每個廠區每秒只寫入約 5 筆，也不會形成熱分區。

- **以裝置 ID 為分區鍵**：它適合查詢單一裝置的歷史紀錄。這個畫面要看整個廠區，每次更新就得對 300 台裝置各發一次 Query。
- **排序鍵以裝置 ID 開頭**：讀數會先依裝置排列，再依時間排列。要取出某段時間內的所有裝置，只能讀出整個廠區的歷史資料再篩選，資料一多就不是一次 Query 能完成。
- **以時間戳為分區鍵**：Query 的分區鍵只能指定一個值，不能指定範圍，5 分鐘內的每個時間戳都要各查一次；同一時刻的寫入也會集中在同一個分區鍵值。

官方文件：[DynamoDB 的 Query 操作](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html)、[DynamoDB 的主鍵與核心元件](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html)

</Quiz>

<Quiz
  qnum={47}
  total={65}
  question="某電商把資料放在 DynamoDB，搶購活動期間有兩類讀取。商品頁必須顯示最新的剩餘數量，不能落後。結帳流程會大量重複讀取運費與稅率設定；這些資料一天只更新幾次，可以接受短暫落後，但團隊要把讀取延遲從毫秒降到微秒。哪兩項做法合起來能滿足需求？（選兩項）"
  options={[
    '商品頁直接向 DynamoDB 執行強一致性讀取',
    '結帳流程透過 DAX 叢集，執行最終一致性讀取',
    '商品頁透過 DAX 叢集，執行最終一致性讀取',
    '結帳流程透過 DAX 叢集，執行強一致性讀取',
    '將資料表改為隨需容量模式，不設吞吐量上限',
  ]}
  answer={[0, 1]}>

**正解：A、B**

剩餘數量要讀到最新值，應使用**強一致性讀取**，直接向 DynamoDB 查詢。運費與稅率很少變動，適合放進 **DAX**：它是 DynamoDB 專用的快取，最終一致性讀取命中快取時是微秒級延遲。

- **商品頁用最終一致性讀取**：快取可能回傳舊的剩餘數量，不符合「不能落後」。
- **結帳用強一致性讀取**：DAX 會把強一致性讀取直接轉給 DynamoDB，結果也不會進快取，延遲仍是毫秒級。
- **隨需容量模式**：它能減少容量不足造成的限流，但單次讀取的延遲仍是毫秒級。

官方文件：[DAX 與 DynamoDB 的一致性模型](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.consistency.html)、[評估是否適合使用 DAX](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/evaluate-dax-suitability.html)

</Quiz>

<Quiz
  qnum={48}
  total={65}
  question="某多人遊戲每秒有數萬次分數更新，隨時要取出最新的前 100 名，延遲要在 1 毫秒左右；遊戲伺服器之間還要以發布／訂閱即時同步事件。任何一個 AZ 失效時，服務要能自動切換並保留既有資料，可以接受遺失最後幾筆更新。團隊希望用單一受管服務完成。哪個方案最合適？"
  options={[
    'ElastiCache（Valkey 或 Redis OSS），啟用 Multi-AZ 自動容錯移轉',
    'ElastiCache（Memcached），將叢集節點分散到多個 AZ',
    'DynamoDB 搭配 DAX 叢集，將 DAX 節點分散到多個 AZ',
    'Aurora 搭配 Aurora 複本，啟用跨 AZ 自動容錯移轉',
  ]}
  answer={0}>

**正解：A**

Valkey 與 Redis OSS 內建**有序集合（Sorted Set）**，適合維護排行榜，也支援**發布／訂閱**。啟用 Multi-AZ 自動容錯移轉後，主節點失效時會由另一個 AZ 的複本接手，既有資料會保留；複寫預設是非同步的，最後幾筆更新可能遺失。

- **Memcached**：節點分散不等於複寫，某個節點失效時，上面的資料就會遺失；它也沒有有序集合與發布／訂閱。
- **DynamoDB 搭配 DAX**：DAX 會快取查詢結果，分數變動後可能回傳舊的排名；直接查 DynamoDB 則要數毫秒。這個組合也沒有發布／訂閱功能。
- **Aurora**：關聯式資料庫在每秒數萬次更新下持續查詢排名，難以維持 1 毫秒的延遲。

官方文件：[比較 Valkey、Memcached 與 Redis OSS](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/SelectEngine.html)、[以 Multi-AZ 縮短 ElastiCache 停機時間](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/AutoFailover.html)

</Quiz>

<Quiz
  qnum={49}
  total={65}
  question="影音平台的隨選影片透過 CloudFront 提供。影片片段上架後不會再變動，來源伺服器也已在 Cache-Control 把快取時間設為 30 天，命中率卻只有 9%。片段的網址形如 /1080p/seg07.ts?r=home&t=8f3c：解析度寫在路徑裡；r 記錄觀眾從哪個頁面點進影片，t 由播放器在每次播放時隨機產生，兩者都只供播放器自己統計，來源不論收到什麼值都回傳相同的檔案。目前的快取政策納入所有查詢字串。哪個做法最能提高命中率？"
  options={[
    '啟用 Origin Shield，並選擇離來源最近的 Region',
    '將快取政策的預設與最長 TTL 延長到 365 天',
    '改用受管快取政策 CachingOptimized',
    '建立自訂快取政策，快取鍵只納入參數 r',
  ]}
  answer={2}>

**正解：C**

r 與 t 都不影響回傳的檔案，快取鍵就**不需要任何查詢字串**。受管政策 **CachingOptimized** 的快取鍵不含查詢字串與 Cookie，所有觀眾請求同一個片段時都能共用一份快取；快取時間仍依來源的 Cache-Control，維持 30 天。原則是快取鍵只納入會影響回應內容的值。

- **Origin Shield**：它把各地區的回源請求集中到同一層快取，但 t 讓每次播放都產生新的快取鍵，這一層也找不到已快取的片段。
- **延長 TTL**：t 讓每次播放都產生新的快取鍵，舊的快取不會再被用到，保存再久也不會增加命中。
- **只納入參數 r 的自訂政策**：它排除了 t，命中率會大幅提高，但同一個片段仍會依 r 的每個值各存一份相同的檔案，命中率不是最高。r 會影響檔案內容時，才需要納入。

官方文件：[使用受管快取政策](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html)、[控制快取鍵](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html)

</Quiz>

<Quiz
  qnum={50}
  total={65}
  question="某券商的下單閘道使用自訂的 TCP 協定，部署在東京與新加坡兩個 Region，前方各有一台 NLB。客戶的防火牆只能放行少數固定 IP；公司也希望全球客戶就近進入 AWS 骨幹網路，並在單一 Region 失效時於一分鐘內切換，不受用戶端 DNS 快取影響。哪個做法最合適？"
  options={[
    '建立 Global Accelerator，指向兩個 Region 的負載平衡器',
    '建立 CloudFront 散佈，指向兩個 Region 的負載平衡器',
    '建立 Route 53 延遲路由，指向兩個 Region 的負載平衡器',
    '建立 Route 53 容錯移轉路由，指向兩個 Region 的負載平衡器',
  ]}
  answer={0}>

**正解：A**

**Global Accelerator** 提供固定的 anycast IP，客戶會從最近的邊緣節點進入 AWS 骨幹網路，支援 TCP 與 UDP。某個 Region 的端點不健康時，流量通常會在一分鐘內自動改送到健康的 Region，IP 不變，因此不受 DNS 快取影響。

- **CloudFront**：它處理的是 HTTP 類型的流量，無法代理自訂的 TCP 協定。
- **Route 53 延遲路由**：切換要靠 DNS，會受用戶端快取影響；流量也要先經過公開網際網路，才能抵達該 Region。
- **Route 53 容錯移轉路由**：切換要靠 DNS，縮短 TTL 也無法保證用戶端立刻更新；平時所有流量只會進入主要 Region，無法就近進入 AWS 網路。

官方文件：[CloudFront 與 Global Accelerator 的差別](https://aws.amazon.com/compare/cloudfront-and-global-accelerator/)、[Well-Architected：高可用的公開端點](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel_planning_network_topology_ha_conn_users.html)

</Quiz>

<Quiz
  qnum={51}
  total={65}
  question="某廣告平台以 Kinesis Data Streams 接收點擊事件，共有 20 個分片，寫入的資料量約為上限的一半。消費端應用程式從兩個增加到五個之後，每個消費端平均要晚 1 秒左右才讀到新事件，並經常遇到讀取節流；它們都以 GetRecords 讀取同一條串流。平台要求每個消費端在 200 毫秒內收到新事件，並能隨時重新讀取過去 24 小時的事件。哪個做法最合適？"
  options={[
    '改用 SNS 主題，扇出到各消費端的 SQS 佇列',
    '將串流由佈建容量模式改為隨需容量模式',
    '以 UpdateShardCount 將串流的分片數量增加一倍',
    '將每個消費端註冊為 enhanced fan-out 消費端',
  ]}
  answer={3}>

**正解：D**

以 GetRecords 讀取時，所有消費端**共用每個分片的讀取上限**：每秒 5 次呼叫、2 MB。五個消費端平均每秒各只能讀一次，所以延遲約 1 秒；每個分片寫入約 0.5 MB/s，五份就是 2.5 MB/s，也超過了上限。**Enhanced fan-out** 為每個消費端在每個分片提供專屬的 2 MB/s，並由串流主動推送資料，平均延遲約 70 毫秒；事件仍留在串流中，可以重新讀取。

- **SNS 扇出到 SQS**：每個消費端各有一份訊息，延遲也低，但訊息處理完就會刪除，無法隨時重新讀取過去 24 小時的事件。
- **隨需容量模式**：它會依流量自動調整分片數量，但消費端仍然共用每個分片的讀取上限，延遲不會縮短到 200 毫秒。
- **增加分片**：各分片的讀取量會降到上限以內，節流會減少，但每個分片每秒仍只接受 5 次 GetRecords，由五個消費端分攤，延遲還是約 1 秒。

官方文件：[以專屬吞吐量開發 enhanced fan-out 消費端](https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html)、[Kinesis Data Streams 的配額與限制](https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html)

</Quiz>

<Quiz
  qnum={52}
  total={65}
  question="某 SaaS 公司把 300 家客戶兩年來的操作紀錄以未壓縮的 JSON 存放在 S3，共 30 TB，每筆有 90 個欄位。客服人員用 Athena 查詢時，每次都指定一家客戶，時間範圍涵蓋完整的兩年，而且只看其中 6 個欄位。目前每次查詢都會掃描全部資料，要等好幾分鐘。哪兩項做法合起來，最能減少每次查詢的掃描量？（選兩項）"
  options={[
    '依客戶代號分割（partition）資料表',
    '以 gzip 壓縮現有的 JSON 檔案',
    '將檔案由 JSON 轉換成 Parquet 格式',
    '依紀錄日期分割（partition）資料表',
    '為 Athena 工作群組購買佈建容量',
  ]}
  answer={[0, 2]}>

**正解：A、C**

依客戶代號**分割**後，每次查詢只需讀取一家客戶的資料，平均 30 TB ÷ 300 = 100 GB。再轉成**欄式格式** Parquet，就能只讀 90 個欄位中的 6 個，檔案本身也會壓縮。分割欄位要選**查詢時一定會篩選的欄位**；日期雖然最常見，在這裡卻沒有作用。

- **gzip 壓縮 JSON**：檔案會變小，但 JSON 是逐筆存放，每次仍要讀取全部 90 個欄位，減少的掃描量不如欄式格式。
- **依日期分割**：每次查詢都涵蓋完整的兩年，沒有任何一天可以略過。查詢只看幾天或幾週時，才適合依日期分割。
- **佈建容量**：它提供專用的運算資源，可以減少排隊，但每次查詢掃描的資料量不變。

官方文件：[Athena 使用 Parquet 格式](https://docs.aws.amazon.com/athena/latest/ug/parquet.html)、[Athena 的分割與分割投影](https://docs.aws.amazon.com/athena/latest/ug/partition-projection.html)

</Quiz>

## Domain 4 · 設計成本最佳化的架構（第 53–65 題）

<Quiz
  qnum={53}
  total={65}
  question="某遊戲公司的伺服器全年運行在 us-east-1 的 m7i 系列，同時有 Linux 與 Windows 執行個體。未來一年不會更換執行個體系列或 Region，但執行個體的大小，以及兩種作業系統的比例，會經常調整。公司願意做一年期的承諾，希望折扣最高，而且調整之後折扣仍會自動套用。哪種購買方式最合適？"
  options={[
    '一年期的 EC2 Instance Savings Plans',
    '一年期的 Compute Savings Plans',
    '一年期的可轉換預留執行個體',
    '一年期的標準預留執行個體',
  ]}
  answer={0}>

**正解：A**

**EC2 Instance Savings Plans** 承諾的是特定 Region 內某個執行個體系列的每小時花費，折扣會自動套用到該系列的任何大小、作業系統與租用方式。系列與 Region 都固定時，它的折扣比 Compute Savings Plans 高。

- **Compute Savings Plans**：同樣會自動套用，還能換系列、換 Region，也涵蓋 Fargate 與 Lambda，但折扣較低，而且題目用不到這些彈性。
- **可轉換預留執行個體**：折扣較低，而且改變作業系統時要人工交換。
- **標準預留執行個體**：折扣幅度相近，但購買時就綁定作業系統；能跨大小自動套用的，也只有 Linux 的區域性預留執行個體。

官方文件：[Savings Plans 與預留執行個體的比較](https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-ris.html)

</Quiz>

<Quiz
  qnum={54}
  total={65}
  question="精算團隊在一台記憶體 64 GiB 的 Linux EC2 執行個體上使用分析軟體，只有平日 9:00 到 18:00 會用到。軟體啟動後，要花約 40 分鐘把資料載入記憶體；團隊也會把未完成的模型留在記憶體中，隔天接著調整，所以這台主機目前全天候運行。公司希望省下非上班時間的運算費用，並讓團隊每天早上在幾分鐘內回到前一天的工作狀態。哪個做法最合適？"
  options={[
    '維持全天候運行，並購買一年期 EC2 Instance Savings Plans',
    '每天下班後建立 AMI 並終止執行個體，上班前重建',
    '以排程管理現有執行個體，下班後停止、上班前啟動',
    '重建為啟用休眠的執行個體，下班後休眠、上班前啟動',
  ]}
  answer={3}>

**正解：D**

**休眠（hibernation）** 會先把記憶體內容存到 EBS 根磁碟區，再關閉執行個體；下次啟動時內容會載回記憶體，程式從原本的狀態繼續。休眠期間**不收執行個體的運算費用**，EBS 儲存費則照付。這項功能只能在建立執行個體時啟用，所以要先重建。

- **Savings Plans**：工作狀態會保留，單價也較低，但每週 168 小時都要付費，實際只用到 45 小時。
- **以 AMI 重建**：AMI 只保存磁碟的內容，不包含記憶體，重建後要重新載入資料，未完成的模型也不會留下。
- **排程停止與啟動**：停止後記憶體內容會清空，未完成的模型會遺失，資料也要重新載入 40 分鐘。不需要保留記憶體狀態的主機才適合這樣做。

官方文件：[讓 EC2 執行個體休眠](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html)、[EC2 休眠的先決條件](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html)

</Quiz>

<Quiz
  qnum={55}
  total={65}
  question="某 SaaS 公司要把 80 TB 的客戶原始檔保存五年。這些檔案無法重新產生，必須能承受單一 AZ 損毀。多數檔案大約每個月會被讀取一次，而且讀取時要在毫秒內開始回應。公司希望儲存費與取回費的總和最低。應選擇哪個 S3 儲存類別？"
  options={[
    'S3 Standard-IA',
    'S3 One Zone-IA',
    'S3 Glacier Instant Retrieval',
    'S3 Glacier Flexible Retrieval',
  ]}
  answer={0}>

**正解：A**

**S3 Standard-IA** 適合約每月讀取一次、又需要毫秒級回應的資料，而且會把資料存放在多個 AZ。儲存單價低於 S3 Standard，取回時另外按量收費。

- **S3 One Zone-IA**：單價更低，但資料只存在一個 AZ，該 AZ 損毀時資料會遺失，不適合無法重新產生的檔案。
- **S3 Glacier Instant Retrieval**：同樣是毫秒級，儲存單價也更低，但取回費較高，AWS 建議用在約每季讀取一次的資料；每月讀取一次時，多付的取回費會超過省下的儲存費。
- **S3 Glacier Flexible Retrieval**：取回需要數分鐘到數小時，不符合毫秒級回應。

官方文件：[S3 儲存類別總覽](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)、[S3 Glacier 各類別的建議讀取頻率](https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html)

</Quiz>

<Quiz
  qnum={56}
  total={65}
  question="某醫院每月把影像系統的完整備份放進 S3，依規定保存七年，平時完全不會讀取。災難復原計畫寫明，宣布災難之後，最近一份備份必須在 6 小時內可以下載。在符合這個時限的前提下，醫院希望備份的儲存費最低。這些備份應使用哪個 S3 儲存類別？"
  options={[
    'S3 Glacier Instant Retrieval',
    'S3 Glacier Deep Archive',
    'S3 Glacier Flexible Retrieval',
    'S3 Standard-IA',
  ]}
  answer={2}>

**正解：C**

**S3 Glacier Flexible Retrieval** 的標準取回通常在 **3 到 5 小時**內完成，符合 6 小時的時限；在來得及的類別之中，它的儲存單價最低。選擇封存類別時，先看資料**可以等多久**，再比較單價。

- **S3 Glacier Instant Retrieval**：它在毫秒內就能讀取，符合時限，但儲存單價較高，而這些備份可以等上幾個小時。
- **S3 Glacier Deep Archive**：儲存單價最低，但標準取回最多要 12 小時，大量取回（Bulk）最多要 48 小時，趕不上 6 小時的時限。
- **S3 Standard-IA**：隨時可以讀取，但儲存單價遠高於封存類別。它適合大約每月讀取一次，又要立即取得的資料。

官方文件：[S3 Glacier 儲存類別](https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html)、[還原封存物件與取回選項](https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects.html)

</Quiz>

<Quiz
  qnum={57}
  total={65}
  question="某外送平台的外送員每天上傳約 2 TB 的送達照片到 S3 Standard，每張約 3 MB。照片在上傳後的 30 天內會被客服與對帳系統反覆讀取，之後就不再讀取；依隱私政策，所有照片滿 40 天都由生命週期規則刪除。團隊希望這批照片的儲存總費用最低。哪個做法最合適？"
  options={[
    '滿 30 天後轉換到 Glacier Instant Retrieval',
    '滿 30 天後轉換到 S3 Standard-IA',
    '維持原本的 S3 Standard，直到刪除為止',
    '從上傳起就使用 S3 Intelligent-Tiering',
  ]}
  answer={2}>

**正解：C**

照片若在第 30 天轉換、第 40 天刪除，在新的類別只存放 40 − 30 = 10 天，但 Standard-IA 有**最短儲存天數**，至少要付 30 天的費用。它的單價大約是 Standard 的一半，30 天份仍比 Standard 的 10 天份貴，所以**維持 S3 Standard** 最省。

- **Glacier Instant Retrieval**：它的最短儲存天數是 90 天，照片轉換後 10 天就刪除，仍要付滿 90 天的儲存費。
- **Standard-IA**：轉換後只再存放 10 天，卻至少要付 30 天的儲存費，另外還有轉換請求費。資料轉換後還會存放好幾個月時，它才划算。
- **Intelligent-Tiering**：物件要連續 30 天沒有讀取，才會移到較便宜的層級。照片在前 30 天反覆讀取，第 40 天就刪除，來不及降層，還要多付監控費。

官方文件：[生命週期轉換的限制與注意事項](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html)、[S3 儲存類別與最短儲存天數](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)

</Quiz>

<Quiz
  qnum={58}
  total={65}
  question="某資料處理叢集位於私有子網路，每天從同一個 Region 的 S3 讀取約 20 TB。目前流量都經過 NAT 閘道，NAT 的資料處理費成了帳單的最大宗。執行個體不能配置公有 IP，公司也沒有從機房連到 S3 的需求。哪個做法最能降低成本？"
  options={[
    '建立 S3 的 Gateway 端點，並更新子網路的路由表',
    '建立 S3 的 Interface 端點，並啟用私有 DNS 名稱',
    '在每個 AZ 各部署一個 NAT 閘道，並更新路由表',
    '以 NAT 執行個體取代 NAT 閘道，並更新路由表',
  ]}
  answer={0}>

**正解：A**

**S3 的 Gateway 端點**透過路由表把流量直接導向 S3，不經過 NAT 閘道，而且端點**不另外收費**，每天 20 TB 的 NAT 資料處理費就能省下來。

- **Interface 端點**：流量同樣不經過 NAT，但端點要另外收費；它適合從機房或其他 Region 的 VPC 連到 S3 的情境。
- **每個 AZ 一個 NAT 閘道**：只能減少跨 AZ 的傳輸費，NAT 的資料處理費仍然照付。
- **NAT 執行個體**：省下了處理費，但要付執行個體費用，還要自行負責擴充、更新與高可用性。

官方文件：[Amazon S3 的 Gateway 端點](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html)

</Quiz>

<Quiz
  qnum={59}
  total={65}
  question="某物業管理公司在 ECS 上運行 24 個內部小型服務，每個服務都有自己的 ALB、網域名稱與 HTTPS 憑證，流量都很低。帳單上，這 24 台 ALB 的每小時費用已經高於容器本身的運算費。使用者必須能繼續以原本的網域名稱連線，各服務的程式也不會修改。哪個做法最能降低費用？"
  options={[
    '將每台 ALB 各自換成 NLB，再轉送到各服務',
    '合併為一台 ALB，以主機名稱規則轉送到各服務',
    '合併為一台 ALB，以路徑規則轉送到各服務',
    '保留每台 ALB，將啟用的 AZ 由三個減為兩個',
  ]}
  answer={1}>

**正解：B**

ALB 的每小時費用**按台數計算**，流量低時，這筆固定費用就占了大部分。一台 ALB 可以用**主機名稱（host header）規則**把不同網域的請求轉送到各自的目標群組，監聽器也能掛上多張憑證，所以 24 個網域可以共用一台，省下其餘 23 台的固定費用。

- **換成 NLB**：NLB 也按台數收取每小時費用，24 台的數量沒有減少，固定費用就省不下來。
- **以路徑規則合併**：各服務的網址都從自己網域的根路徑開始，只看路徑分不出是哪個服務；要用路徑區分，就得更動網址與程式。
- **減少 AZ**：ALB 的每小時費用按台數計算，與啟用幾個 AZ 無關，24 台的費用不會改變。

官方文件：[ALB 的監聽器與規則](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html)、[ALB 的 HTTPS 憑證清單](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/https-listener-certificates.html)

</Quiz>

<Quiz
  qnum={60}
  total={65}
  question="媒體集團的財務團隊要把 AWS 費用匯入自家的 Redshift 資料倉儲，與各頻道的營收一起計算毛利。他們需要所有服務每小時、細到個別資源的費用，包含 Savings Plans 攤提到各資源的金額，並保存三年供查核。資料要每天自動更新，團隊也希望盡量少寫程式。哪個做法最符合需求？"
  options={[
    '建立 AWS Budgets 報告，每天寄送各服務的花費',
    '以 Lambda 每天呼叫 Cost Explorer API，寫入 S3 貯體',
    '在 AWS Data Exports 建立 CUR 2.0 匯出，送到 S3 貯體',
    '啟用成本分配標籤，並在 Cost Explorer 依標籤分組',
  ]}
  answer={2}>

**正解：C**

**CUR 2.0** 是 AWS 最細的費用資料：選擇每小時並納入資源 ID 後，每一列就是某項資源在一個小時內的用量與費用，也包含 Savings Plans 攤提後的金額。在 **AWS Data Exports** 設定一次，最新資料就會定期送到 S3，再載入 Redshift；檔案放在自己的貯體，保存三年也沒有問題。

- **AWS Budgets 報告**：報告只有預算與花費的摘要，沒有個別資源的明細，無法在資料倉儲中計算毛利。
- **Cost Explorer API**：Cost Explorer 只有 EC2 執行個體提供每小時的資源層級資料，其他服務最細只到每天；程式也要自行撰寫與維護。
- **成本分配標籤**：它能看出各頻道花了多少錢，但只有彙總後的圖表，沒有每個資源每小時的明細，也不會送進資料倉儲。

官方文件：[什麼是 AWS Data Exports](https://docs.aws.amazon.com/cur/latest/userguide/what-is-data-exports.html)、[Data Exports 的資料表與欄位](https://docs.aws.amazon.com/cur/latest/userguide/de-table-dictionary.html)

</Quiz>

<Quiz
  qnum={61}
  total={65}
  question="某票務集團用 AWS Organizations 合併帳單，並維持預設的折扣共用。訂位部門去年為 m5 系列買了三年期的標準型預留執行個體，今年系統全部改用 Graviton 的 m8g 系列，這些預留執行個體因此閒置，還剩 26 個月才到期。集團其他帳號都沒有使用 m5，往後也沒有這樣的計畫。哪個做法最能減少浪費？"
  options={[
    '將它們拆分成 m5 系列中較小的執行個體大小',
    '在 Reserved Instance Marketplace 出售剩餘期間',
    '將它們交換成 m8g 系列的可轉換預留執行個體',
    '透過合併帳單，由集團其他帳號使用剩餘的折扣',
  ]}
  answer={1}>

**正解：B**

**標準型預留執行個體**不能換成其他系列，集團也沒有 m5 的用量可以套用折扣，剩餘的期間只能轉給用得到的人。註冊為賣家後，可以在 **Reserved Instance Marketplace** 把剩餘的 26 個月賣給其他 AWS 客戶，由買家承接，減少閒置承諾的損失。

- **拆分成較小的大小**：標準型可以調整大小，但調整後仍只適用於 m5 系列，而集團已經沒有 m5 的用量。
- **交換成 m8g 系列**：只有可轉換預留執行個體才能交換成其他系列，訂位部門買的是標準型。
- **由其他帳號使用**：折扣共用原本就已開啟，但其他帳號都沒有使用 m5，剩餘的折扣沒有用量可以套用。

官方文件：[預留執行個體市集：只能出售標準型](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html)、[Amazon EC2 預留執行個體](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-reserved-instances.html)

</Quiz>

<Quiz
  qnum={62}
  total={65}
  question="某公司有兩套 Aurora PostgreSQL，目前都使用隨需執行個體。報名資料庫只在每季開放報名的幾天內使用，其餘時間完全沒有連線，閒置後的第一次連線等待一分鐘左右可以接受；分析資料庫則全天候接收資料並產出報表，負載穩定，未來一年的機型不變。團隊要降低兩者的運算成本。哪兩項做法合起來最合適？（選兩項）"
  options={[
    '將報名資料庫改為 Aurora Serverless v2，最小容量設為 0 ACU',
    '為分析資料庫購買一年期的預留資料庫執行個體',
    '將分析資料庫改為 Aurora Serverless v2，最小容量設為 0 ACU',
    '為報名資料庫購買一年期的預留資料庫執行個體',
    '將兩套資料庫的儲存設定都改為 Aurora I/O-Optimized',
  ]}
  answer={[0, 1]}>

**正解：A、B**

報名資料庫幾乎整季閒置，改用 **Aurora Serverless v2** 並把最小容量設為 **0 ACU**，沒有連線時會自動暫停，暫停期間不收運算費用；暫停超過 24 小時後，恢復可能需要 30 秒以上，題目已說明可以等待一分鐘左右。分析資料庫全天候運行、機型固定，適合用**預留資料庫執行個體**換取折扣。

- **分析資料庫改用 Serverless v2**：它全天候有負載，不會暫停；負載穩定時，按 ACU 計費通常比預留執行個體貴。
- **報名資料庫買預留**：等於承諾整年都付費，但這套資料庫一季只用幾天。
- **Aurora I/O-Optimized**：它省的是 I/O 費用，適合 I/O 量很大的工作負載；執行個體的單價反而較高，不會降低運算成本。

官方文件：[Aurora Serverless v2 自動暫停與恢復](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html)

</Quiz>

<Quiz
  qnum={63}
  total={65}
  question="上個月的道路施工挖斷了某物流公司機房到 AWS 的 Direct Connect 專線，倉儲系統停擺六小時。這條 1 Gbps 的專線是機房與 AWS 之間唯一的連線。管理層要求日後專線中斷時，關鍵系統能在幾分鐘內自動恢復連線；備援期間只要維持約 200 Mbps，延遲較高也可以接受，但備援線路平時的費用要最低。哪個做法最合適？"
  options={[
    '在同一個據點申請第二條專線，並組成 LAG',
    '在另一個 Direct Connect 據點申請第二條專線',
    '建立 Site-to-Site VPN，並使用 BGP 動態路由',
    '在現有的專線上建立第二個私有虛擬介面',
  ]}
  answer={2}>

**正解：C**

**Site-to-Site VPN** 經由網際網路連線，只收每小時的連線費與傳輸費，平時的費用遠低於第二條專線；一條標準通道最高 1.25 Gbps，足以承載 200 Mbps。兩條路徑都以 **BGP** 通告相同的網段時，AWS 會優先使用 Direct Connect，專線中斷後自動改走 VPN。

- **同一據點的 LAG**：第二條專線平時就要付費；LAG 的線路又都接到同一個據點的同一台 AWS 設備，設備或據點故障時會一起中斷。
- **另一個據點的第二條專線**：備援期間的頻寬與延遲會更穩定，但平時就要支付第二條線路與連接埠的費用，不符合費用最低的要求。
- **第二個虛擬介面**：虛擬介面只是同一條實體線路上的邏輯通道，線路被挖斷時會一起失效。

官方文件：[什麼是 AWS Site-to-Site VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html)、[什麼是 AWS Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html)

</Quiz>

<Quiz
  qnum={64}
  total={65}
  question="某顧問公司盤點 EBS 費用，找出兩個大宗。第一是開發主機的 400 顆 gp2 磁碟區，每顆 500 GiB，以隨機讀寫為主，尖峰約 1,200 IOPS、60 MiB/s。第二是已結案專案的快照，每顆磁碟區只留一份，原本的磁碟區都已刪除；依合約還要保存五年，幾乎不會還原，需要時可以等三天。公司希望在效能與保存期限不變的前提下降低費用。哪兩項做法最合適？（選兩項）"
  options={[
    '以 S3 生命週期規則將專案快照轉到 Deep Archive',
    '將開發主機的磁碟區由 gp2 改為 st1',
    '將開發主機的磁碟區由 gp2 改為 gp3',
    '以 Data Lifecycle Manager 刪除滿一年的快照',
    '將專案快照移到 EBS Snapshots Archive',
  ]}
  answer={[2, 4]}>

**正解：C、E**

**gp3** 的每 GiB 單價低於 gp2，預設就有 3,000 IOPS 與 125 MiB/s，足以應付 1,200 IOPS 與 60 MiB/s，而且使用中就能變更類型。**EBS Snapshots Archive** 的儲存單價遠低於標準層，還原最多需要 72 小時，在可以等待的三天之內。它會把快照存成完整的一份，像這樣每顆磁碟區只剩一份快照時最划算。

- **S3 生命週期規則**：EBS 快照由 AWS 代管，不會出現在公司自己的 S3 貯體中，無法套用生命週期規則。
- **改為 st1**：每 GiB 單價更低，但它是 HDD，適合大型循序讀寫；500 GiB 的基準吞吐量只有約 20 MiB/s，撐不住 1,200 IOPS 的隨機讀寫。
- **刪除滿一年的快照**：依合約這些快照還要保存五年，滿一年就刪除會違反保存期限。

官方文件：[封存 Amazon EBS 快照](https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-archive.html)、[Amazon EBS 磁碟區類型](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html)

</Quiz>

<Quiz
  qnum={65}
  total={65}
  question="一張 3 TB 的 DynamoDB 資料表存放了某電信公司近兩年的通話明細，使用 Standard 資料表類別與佈建容量。每通電話結束就寫入一筆，帳務與客服系統全天持續查詢，任何一筆都要在數毫秒內回應。讀寫量長期穩定，佈建容量的使用率維持在 70% 左右，預計至少兩年不會有明顯變化。上個月這張資料表的費用中，儲存占 15%，讀寫占 85%。哪個做法最能降低費用？"
  options={[
    '將資料表類別改為 DynamoDB Standard-IA',
    '將舊紀錄匯出到 S3，並以 TTL 從資料表刪除',
    '將資料表的容量模式由佈建改為隨需',
    '為資料表的讀寫購買一年期預留容量',
  ]}
  answer={3}>

**正解：D**

費用有 85% 來自讀寫，用量又穩定，而且至少會維持兩年，適合承諾一年來換取較低的單價。**預留容量**是**佈建容量**的折扣，資料表與程式都不必更動；超出預留量的部分，仍依一般的佈建單價計費。

- **Standard-IA 資料表類別**：它的儲存單價較低，讀寫單價卻較高；儲存只占 15%，改過去之後總費用反而會增加。儲存費占大宗時才適合使用。
- **匯出到 S3 並以 TTL 刪除**：它最多只能省下占 15% 的儲存費，而且舊紀錄離開資料表後，系統就無法在數毫秒內查到。
- **隨需容量模式**：它依每次讀寫計費，適合難以預測的流量。流量穩定、佈建容量的使用率又有 70% 時，改用它反而更貴。

官方文件：[DynamoDB 佈建容量模式](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html)、[DynamoDB 資料表類別](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.TableClasses.html)

</Quiz>

</ExamMode>

---

🎉 兩份模擬考都做完，你的實力已經過一輪完整檢驗！答錯的題回去翻對應領域的文章與「動手做實驗室」補強，考前再把 [考前衝刺重點](./cram.md) 掃一遍、看看 [考試當天須知](./exam-day.md)。穩住節奏、相信準備——祝你一次通過 SAA-C03！
