---
sidebar_position: 3
title: 綜合模擬考（65 題）
---

# SAA-C03 綜合模擬考（65 題）

這是一份對齊真實考試規模的**完整模擬卷**：65 題、涵蓋四大領域，題型與配分比照 SAA-C03 官方。按上方「**開始作答**」會開始計時，全部做完後按「**交卷**」即顯示分數與各領域答對率；交卷後可切換「只看答錯的題」針對弱項複習。所有題目皆為**原創**、仿官方風格（情境式題幹＋限定詞＋含複選），**非真實考題**。

:::info[應試方式建議]
- **題數／時間**：65 題、建議限時 **130 分鐘**（約 2 分鐘/題），模擬真實節奏。
- **及格線**：官方為 **720 / 1000**；本卷可自抓「答對約 47 題（72%）」當通過門檻。
- **領域配分**（比照官方權重）：Domain 1 安全 1–20 題、Domain 2 彈性/高可用 21–37 題、Domain 3 高效能 38–52 題、Domain 4 成本 53–65 題。
- **複選題**會在題幹標明「選兩項 / Choose TWO」，務必選滿、不多不少。
- 先全部做完再對答案，模擬考場不能回頭查資料的情境；想針對弱項複習時，也可依上面題號區間挑單一領域練。
:::

:::tip[作答心法]
先圈出題幹的**限定詞**（最具成本效益、最少營運負擔、最高可用、最安全、即時、最低延遲…），再回頭刪選項。卡住的題先猜一個並標記，把會的分數先穩穩拿到手。需要時可先翻 [考前衝刺重點](/saa/exam-prep/cram) 把「關鍵字 → 答案」反射複習一遍。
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
  question="一家電商的訂單資料表已啟用 DynamoDB Streams。團隊新增一支 Lambda 函式，透過事件來源映射接收訂單異動，整理成稽核紀錄後寫入 CloudWatch Logs；處理時只用得到異動內容，不會再查詢資料表。資安規定只能授予實際用得到的權限。寫入日誌的權限已經設定好，要讓函式正常運作，還需要哪一項設定？"
  options={[
    '在資料表的資源型政策允許執行角色讀取項目',
    '在函式的資源型政策允許 DynamoDB 服務呼叫函式',
    '在執行角色允許讀取項目的動作，資源為資料表的 ARN',
    '在執行角色允許讀取串流的動作，資源為串流的 ARN',
  ]}
  answer={3}>

**正解：D**

DynamoDB Streams 是**輪詢式**的事件來源：由 Lambda 服務主動讀取串流，使用的是函式的**執行角色**。串流有自己的 ARN 與讀取動作（例如 `dynamodb:GetRecords`），和讀取資料表的權限分開授予，所以在執行角色開放這條串流就夠了。

- **資料表的資源型政策**：它開放的是資料表裡的項目，不包含串流，而這支函式並不需要讀取項目。
- **函式的資源型政策**：S3、SNS 這類主動呼叫函式的服務才需要它。使用事件來源映射時，是 Lambda 去讀串流，DynamoDB 不會呼叫函式。
- **執行角色讀取資料表**：`GetItem`、`Query` 這類動作作用在資料表，讀不到串流；函式也不會查詢資料表，這等於授予了用不到的權限。

官方文件：[以 DynamoDB Streams 觸發 Lambda](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html)、[Lambda 執行角色](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html)

</Quiz>

<Quiz
  qnum={2}
  total={65}
  question="稽核發現，一台 EC2 上的備份腳本多年來都使用 Root 使用者的存取金鑰，把檔案寫入一個 S3 貯體。稽核要求兩件事：腳本只能寫入這個貯體，並改用會自動過期的憑證；Root 使用者不能再有可供程式使用的長期憑證。哪兩項做法合起來能滿足這些要求？（選兩項）"
  options={[
    '為 Root 使用者註冊一個 MFA 裝置',
    '為 EC2 掛上只能寫入貯體的 IAM 角色',
    '將 Root 存取金鑰存入 Secrets Manager',
    '刪除 Root 使用者的存取金鑰',
    '在 Root 使用者登入時通知資安團隊',
  ]}
  answer={[1, 3]}>

**正解：B、D**

這支腳本有兩個問題：權限涵蓋整個帳號，憑證也不會過期。改用 **IAM 角色**後，EC2 會取得短期憑證並自動更新，權限也能限定在寫入這個貯體。再**刪除 Root 使用者的存取金鑰**，就沒有長期憑證能讓程式以 Root 身分執行操作。

- **Root 的 MFA**：它保護的是主控台登入。以存取金鑰送出的 API 請求不會要求 MFA，長期憑證也還在。
- **存入 Secrets Manager**：金鑰只是換了存放位置，仍然是長期憑證，腳本也仍擁有 Root 的完整權限。
- **Root 登入通知**：它能及早發現異常登入，但不會移除金鑰，也不會縮小腳本的權限。

官方文件：[AWS 帳號的 Root 使用者](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html)、[以 IAM 角色授權 EC2 上的應用程式](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html)

</Quiz>

<Quiz
  qnum={3}
  total={65}
  question="一家製造商有 2,000 名員工，帳號都在機房的 Microsoft Active Directory（AD），機房與 AWS 之間已有 Direct Connect 專線。公司要用 IAM Identity Center 集中管理 12 個 AWS 帳號的存取權，並讓員工沿用現有的 AD 帳號與密碼登入。公司沒有支援 SAML 的身分提供者，也不打算導入；同時不希望在 AWS 上執行任何 AD 網域控制站。IAM Identity Center 應該以哪一項作為身分來源？"
  options={[
    'Identity Center 內建目錄',
    'SAML 2.0 身分提供者',
    'AD Connector',
    'AWS Managed Microsoft AD',
  ]}
  answer={2}>

**正解：C**

**AD Connector** 會把登入驗證轉送到機房的 AD，員工沿用原本的帳號與密碼，AWS 上也不需要網域控制站。它需要 VPC 與機房之間的網路連線，這裡已經有 Direct Connect。接著以**權限集**指派員工在各帳號的存取權。

- **Identity Center 內建目錄**：員工會在這裡另外有一組帳號與密碼，無法沿用機房 AD 的登入資料。
- **SAML 2.0 身分提供者**：已經使用 AD FS 或 Microsoft Entra ID 這類服務的公司很適合，但這家公司沒有，也不打算導入。
- **AWS Managed Microsoft AD**：它會在 AWS 上執行 AD 網域控制站，公司不希望這樣做。一般的部署方式還會多出一個新網域，要與機房網域設定信任關係，員工才能沿用現有帳號。

官方文件：[AWS Directory Service 的目錄類型](https://docs.aws.amazon.com/directoryservice/latest/admin-guide/what_is.html)、[什麼是 IAM Identity Center](https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html)

</Quiz>

<Quiz
  qnum={4}
  total={65}
  question="一家線上問卷平台以 KMS 客戶託管金鑰加密資料，每家簽約企業各用一把。其中一家企業終止合約，合約規定 60 天內必須讓它的資料永久無法解讀，包括散落在歷年備份中、已經無法完整清查的副本。團隊確認過，沒有其他系統使用這把金鑰；業務部門則提醒，這家企業可能在兩週內改變主意。這把金鑰應該如何處理？"
  options={[
    '排程刪除金鑰，等待期 30 天',
    '撤銷金鑰上的所有授權（grant）',
    '停用這把金鑰，不排程刪除',
    '刪除指向金鑰的所有別名',
  ]}
  answer={0}>

**正解：A**

以這把金鑰加密的資料，在金鑰**刪除**之後就再也無法解密，不論副本散落在哪裡，所以不必先找齊備份。KMS 在刪除前有 7 到 30 天的**等待期**，期間金鑰不能使用，但隨時可以取消刪除。設為 30 天，既留下反悔的時間，也能在 60 天的期限內完成。

- **撤銷授權**：這只收回以 grant 取得的權限；金鑰政策或 IAM 政策允許的身分，仍然可以解密資料。
- **停用金鑰**：使用這把金鑰的請求會被拒絕，但金鑰仍然存在，有權限的人隨時能重新啟用並解密資料，算不上永久無法解讀。
- **刪除別名**：別名只是方便引用的名稱。沒有別名時，仍可用金鑰 ID 或 ARN 呼叫這把金鑰，既有資料照樣能解密。

官方文件：[刪除 KMS 金鑰](https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html)、[啟用與停用金鑰](https://docs.aws.amazon.com/kms/latest/developerguide/enabling-keys.html)

</Quiz>

<Quiz
  qnum={5}
  total={65}
  question="某物流公司的應用伺服器在 us-east-1 的 VPC，資料庫伺服器在 us-west-2 的另一個 VPC，兩個 VPC 以對等連線互通，路由都已設定好。應用伺服器由 Auto Scaling 管理，放在專屬的私有子網路，台數隨流量增減；同一個 VPC 裡還有其他系統的主機。資料庫的 Security Group 要開放 5432 埠給應用伺服器，但不能開放給那些主機。這條連入規則的來源應該填什麼？"
  options={[
    '應用伺服器子網路的 CIDR',
    '應用伺服器的 Security Group ID',
    '應用伺服器連外的 NAT gateway IP',
    '應用伺服器所在 VPC 的 CIDR',
  ]}
  answer={0}>

**正解：A**

Security Group 的來源可以填另一個 Security Group，但經由對等連線引用時，兩個 VPC 必須在**同一個 Region**。這裡跨了 Region，只能改填 CIDR。應用伺服器有專屬的子網路，填**子網路的 CIDR** 可以涵蓋增減中的機器，又不會放行其他主機。

- **Security Group ID**：在同一個 Region 內這是首選，台數變動也不必改規則；但跨 Region 的對等連線不支援引用對方的 Security Group。
- **NAT gateway IP**：對等連線上的流量使用私有 IP，不會經過 NAT gateway，這條規則比對不到任何應用伺服器。
- **整個 VPC 的 CIDR**：應用伺服器連得上，但同一個 VPC 裡其他系統的主機也會被放行。

官方文件：[引用對等 VPC 的 Security Group](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-security-groups.html)、[VPC 對等連線的限制](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html)

</Quiz>

<Quiz
  qnum={6}
  total={65}
  question="某銀行把核心系統的 EBS 快照複製到備援 Region，原始快照以主要 Region 的客戶託管金鑰加密。監理機關要求兩個 Region 使用各自獨立的金鑰材料，不得共用，而且金鑰政策要由銀行自行管理。主要 Region 整個失效時，備援 Region 仍要能用快照複本還原磁碟區。快照複本應該用哪一把金鑰加密？"
  options={[
    '主要 Region 現有的客戶託管金鑰',
    '多 Region 金鑰在備援 Region 的複本金鑰',
    '備援 Region 的 AWS 託管金鑰 aws/ebs',
    '在備援 Region 另外建立的客戶託管金鑰',
  ]}
  answer={3}>

**正解：D**

把快照複製到另一個 Region 時，可以指定**目的 Region 的金鑰**重新加密，所以兩邊不需要共用同一把金鑰。在備援 Region 另建一把**客戶託管金鑰**，金鑰材料各自獨立，金鑰政策由銀行管理，主要 Region 失效時也能照常解密。

- **主要 Region 的金鑰**：KMS 金鑰只能在所屬的 Region 使用，不能用來加密備援 Region 的快照；主要 Region 失效時也無法靠它解密。
- **多 Region 金鑰的複本金鑰**：它能在備援 Region 解密，但複本金鑰與主要金鑰共用相同的金鑰材料，違反各自獨立的要求。
- **AWS 託管金鑰**：它的金鑰材料是獨立的，也能用來還原，但金鑰政策由 AWS 管理，銀行不能修改。

官方文件：[加密與快照複製](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-copy-snapshot.html)、[KMS 多 Region 金鑰](https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html)

</Quiz>

<Quiz
  qnum={7}
  total={65}
  question="一家律師事務所的 S3 貯體存放了數千萬份案件文件，全部以 SSE-S3 加密。新的內規要求改用事務所自己的客戶託管金鑰，團隊已經把貯體的預設加密改為 SSE-KMS。稽核抽查後發現，新上傳的文件符合規定，原有的文件卻仍是 SSE-S3。團隊要讓原有的文件也改用這把金鑰，並盡量減少自行執行與維護的工作。哪個做法最合適？"
  options={[
    '在貯體政策拒絕沒有使用 SSE-KMS 的上傳請求',
    '以 S3 Batch Operations 作業更新既有物件的加密',
    '在 EC2 上以 AWS CLI 將原有文件逐一原地複製',
    '為貯體啟用 S3 Bucket Key，並保留目前的預設加密',
  ]}
  answer={1}>

**正解：B**

貯體的預設加密只影響**之後上傳**、而且沒有自行指定加密方式的物件，不會回頭處理既有物件。**S3 Batch Operations** 可以依清單對大量物件執行 UpdateObjectEncryption，把 SSE-S3 改成使用指定客戶託管金鑰的 SSE-KMS，並由 S3 追蹤進度、產生完成報告。

- **以貯體政策拒絕**：它能擋下之後不符規定的上傳，但不會改變既有物件的加密方式。
- **以 AWS CLI 原地複製**：原地複製也能換成新的加密方式，但數千萬份文件要由團隊自行執行、監控與重試。
- **S3 Bucket Key**：它用來減少送往 KMS 的請求次數與費用，在貯體啟用後也只套用到新物件。

官方文件：[S3 Batch Operations](https://docs.aws.amazon.com/AmazonS3/latest/userguide/batch-ops.html)、[S3 貯體的預設加密](https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html)

</Quiz>

<Quiz
  qnum={8}
  total={65}
  question="一個容器化的訂單服務要集中存放三類設定：RDS 資料庫密碼，依規定只能由 DBA 在每年一次的停機維護中更換；物流商的 API 金鑰，只能由人員在物流商的網站上更換，同樣一年一次；另外還有 60 個不含機密的功能開關，每個都不到 1 KB。密碼與 API 金鑰必須加密保存。公司希望在滿足要求的前提下，費用最低。三類設定應該如何存放？"
  options={[
    '三類設定全部放在 Secrets Manager，各自一個密鑰',
    '只有密碼放 Secrets Manager，其餘放 Parameter Store',
    '三類設定全部放在 Parameter Store，機密用 SecureString',
    '只有功能開關放 Parameter Store，其餘放 Secrets Manager',
  ]}
  answer={2}>

**正解：C**

Secrets Manager 按密鑰的數量收費，值得付費的是它內建的**自動輪替**；這裡的密碼與 API 金鑰都由人員更換，用不到這項功能。**Parameter Store** 的 SecureString 參數會以 KMS 金鑰加密，標準參數又不收儲存費，三類設定都適合放在這裡。

- **全部放 Secrets Manager**：62 項設定都要按密鑰計費，其中 60 個功能開關甚至不是機密。
- **密碼放 Secrets Manager**：可以正常運作，但密碼只由 DBA 更換，用不到自動輪替，等於多付一個密鑰的費用。
- **密碼與 API 金鑰放 Secrets Manager**：需要自動輪替時這是很好的分法，但這裡兩者都由人員更換，要多付兩個密鑰的費用。

官方文件：[Systems Manager Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html)、[Secrets Manager 的自動輪替](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html)

</Quiz>

<Quiz
  qnum={9}
  total={65}
  question="運動影音網站以 CloudFront 提供服務，來源是 ALB。依轉播合約，/live/ 路徑下的直播只能在台灣觀看，其他頁面仍要開放給全球訪客。合約也要求，不符資格的觀眾要在請求抵達來源之前就被擋下。哪個做法最合適？"
  options={[
    '在 ALB 以 AWS WAF 的地理比對規則封鎖',
    '以 Route 53 地理位置路由，只回應允許觀看的國家',
    '在散佈上啟用地理限制，以允許清單限定觀看國家',
    '在 CloudFront 以 AWS WAF 的地理比對規則封鎖',
  ]}
  answer={3}>

**正解：D**

**AWS WAF** 的一條規則可以同時檢查多個條件：路徑以 /live/ 開頭，而且來源國家不是台灣，就封鎖。關聯到 CloudFront 後，檢查會在**邊緣節點**進行，被封鎖的請求不會送到 ALB。

- **ALB 上的 AWS WAF**：請求已經抵達來源才檢查。此外，ALB 看到的連線來自 CloudFront，要另外設定才能依觀眾的 IP 判斷國家。
- **Route 53 地理位置路由**：DNS 只能依查詢的來源位置回應整個網域名稱，看不到請求的路徑。
- **CloudFront 地理限制**：它套用在整個散佈，無法只限制某個路徑，海外訪客會連其他頁面也看不到。

官方文件：[AWS WAF 的地理比對規則](https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html)、[CloudFront 地理限制](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/georestrictions.html)

</Quiz>

<Quiz
  qnum={10}
  total={65}
  question="某支付平台的網站跑在 EC2 上，以 IAM 角色讀取一個 S3 貯體，流量都經由 VPC 的 S3 Gateway 端點。使用者輸入網址後，網站會以 GET 請求代為下載圖片，再顯示內容。滲透測試時，測試人員填入一個只有執行個體本身連得到的位址，畫面上就出現了這個角色的臨時憑證。程式要兩個月後才能修正，在那之前，團隊要讓這個手法拿不到憑證。哪個做法最合適？"
  options={[
    '在 VPC 端點的端點政策只允許這個角色存取貯體',
    '在貯體政策以 aws:SourceIp 只允許 VPC 的私有網段',
    '在貯體政策以 aws:SourceVpce 拒絕端點以外的請求',
    '在所有執行個體的中繼資料設定強制使用 IMDSv2',
  ]}
  answer={3}>

**正解：D**

角色的臨時憑證由執行個體中繼資料服務提供。舊的 IMDSv1 只要一個 GET 請求就會回應，所以網站的下載功能可以被用來讀取憑證。**IMDSv2** 要求先以 PUT 請求取得**工作階段權杖**，再把權杖放進標頭才能查詢；這個下載功能只會發出 GET，使用者也只能決定網址，因此讀不到憑證。

- **端點政策**：它只檢查經過端點的請求，不影響憑證如何從執行個體取得。
- **aws:SourceIp 條件**：經由 VPC 端點的請求不帶這個值，連網站自己也會讀不到貯體，而憑證仍然拿得到。
- **aws:SourceVpce 條件**：它讓外洩的憑證無法從 VPC 以外讀取這個貯體，但這個手法仍然拿得到憑證，角色的其他權限也可能被濫用。

官方文件：[設定執行個體中繼資料服務](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html)

</Quiz>

<Quiz
  qnum={11}
  total={65}
  question="某集團以 AWS Organizations 管理 80 個成員帳號，各帳號的管理員可以自行設定 IAM 政策。上個月有一名即將離職的員工，以公司的 IAM 角色把客戶名單複製到私人 AWS 帳號的 S3 貯體。集團要求由中央統一設定：不論各帳號的 IAM 政策怎麼寫，成員帳號裡的身分都不能把物件寫入組織以外的貯體。哪個做法最合適？"
  options={[
    '在組織層級啟用 IAM Access Analyzer',
    '在組織的根附加資源控制政策（RCP）',
    '在組織的根附加服務控制政策（SCP）',
    '在組織層級啟用 S3 封鎖公開存取',
  ]}
  answer={2}>

**正解：C**

**服務控制政策（SCP）** 為成員帳號裡的身分設定權限上限，各帳號的 IAM 政策寫得再寬也無法突破。以 `aws:ResourceOrgID` 條件拒絕寫入組織外的貯體，複製到私人帳號的請求就會失敗。實作時要先盤點是否有合作夥伴或 AWS 服務的貯體需要寫入，並保留例外。

- **IAM Access Analyzer**：它找出組織內哪些資源開放給外部並提出發現，不會阻擋寫往外部貯體的請求。
- **RCP**：它限制的是組織內的資源能被誰存取。員工私人帳號的貯體不在組織內，不受它約束。
- **S3 封鎖公開存取**：它防止組織內的貯體對外公開，不會阻止身分把物件寫入其他帳號的貯體。

官方文件：[服務控制政策（SCP）](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)、[AWS 全域條件索引鍵](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html)

</Quiz>

<Quiz
  qnum={12}
  total={65}
  question="某政府的報稅網站由 CloudFront 對外服務，來源是位於公有子網路的 ALB。稽核提出兩項要求：不是來自 CloudFront 的連線，在建立之前就要擋下；其他 AWS 客戶把自己的 CloudFront 散佈指向這台 ALB 時，請求也要被拒絕。報稅季期間架構凍結，不得新建或更換負載平衡器，只能調整現有資源的設定。哪兩項變更合起來能滿足要求？（選兩項）"
  options={[
    '在 CloudFront 為 ALB 設定來源存取控制（OAC）',
    '在 CloudFront 建立 VPC origin，並指向 ALB',
    '在私有子網路建立內部 ALB，取代現有的 ALB',
    '在 CloudFront 加入自訂標頭，由 ALB 的規則驗證',
    '在 ALB 的 Security Group 只允許 CloudFront 前綴清單',
  ]}
  answer={[3, 4]}>

**正解：D、E**

**CloudFront 前綴清單**包含 CloudFront 連到來源時使用的 IP，Security Group 只允許它，其他連線就無法建立。不過其他客戶的散佈也使用這些 IP，所以還要由自己的散佈加上內容保密的**自訂標頭**，ALB 的規則只轉送值正確的請求，其餘都拒絕。

- **OAC**：它用在 S3、Lambda 函式 URL 這類來源，不支援 ALB。
- **VPC origin**：它用來連到私有子網路裡的來源，而這台 ALB 位於公有子網路，凍結期間又不能更換。
- **改用內部 ALB**：來源不再有公有 IP，是更徹底的做法，但凍結期間不得新建或更換負載平衡器。

官方文件：[AWS 託管的前綴清單](https://docs.aws.amazon.com/vpc/latest/userguide/working-with-aws-managed-prefix-lists.html)、[在來源請求加入自訂標頭](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/add-origin-custom-headers.html)

</Quiz>

<Quiz
  qnum={13}
  total={65}
  question="保險公司要接收合作醫院的檢查報告。醫院的排程程式以醫院帳號的 IAM 角色執行，報告由程式直接產生，還沒有存進任何貯體。每產生一份報告，程式要在保險公司的帳號裡完成三件事：把檔案寫入 S3 貯體、在 DynamoDB 資料表新增一筆紀錄，以及啟動 Step Functions 工作流程。保險公司希望集中在一處管理這些權限，而且不能交付長期憑證。保險公司應該如何授權？"
  options={[
    '為每個檔案產生上傳用的預簽章 URL，交給程式使用',
    '在目的貯體的貯體政策，允許醫院的角色寫入',
    '建立可寫入的 IAM 使用者，並將存取金鑰交給程式',
    '建立信任醫院帳號的 IAM 角色，供程式切換後使用',
  ]}
  answer={3}>

**正解：D**

程式要在同一個帳號裡操作三種服務，適合使用**跨帳號 IAM 角色**：保險公司把三件事的權限都放在這個角色，信任政策只允許醫院的角色切換。程式呼叫 **AssumeRole** 取得會自動到期的臨時憑證。報告由程式直接產生，切換之後不需要用到原本角色的權限。

- **預簽章 URL**：它只能用來上傳指定的檔案到 S3，無法操作 DynamoDB 與 Step Functions。
- **貯體政策**：它只涵蓋寫入 S3 這一件事，程式仍然沒有新增資料表紀錄與啟動工作流程的權限。
- **IAM 使用者**：存取金鑰屬於長期憑證，違反保險公司的規定。

官方文件：[以 IAM 角色委派跨帳號存取](https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html)、[IAM 的跨帳號資源存取](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html)

</Quiz>

<Quiz
  qnum={14}
  total={65}
  question="某人資系統以 ALB 依網址路徑把請求分送到不同的 EC2 群組，目前 ALB 以 HTTP 轉送到 EC2。新的合規要求規定，從使用者到 EC2 的每一段網路傳輸都要加密，依路徑分流的功能也要保留。EC2 上只有自行簽署的憑證可用。哪個設定最合適？"
  options={[
    'ALB 使用雙向 TLS 監聽器，目標群組使用 HTTP',
    'NLB 使用 TCP 監聽器，目標群組使用 TCP',
    'ALB 使用 HTTPS 監聽器，目標群組使用 HTTP',
    'ALB 使用 HTTPS 監聽器，目標群組使用 HTTPS',
  ]}
  answer={3}>

**正解：D**

要讓 ALB 到 EC2 這一段也加密，**目標群組的通訊協定**要改為 HTTPS：ALB 解密請求、判斷路徑之後，再以新的 TLS 連線送到 EC2。ALB **不會驗證目標上的憑證**，所以自行簽署的憑證也能使用。

- **ALB 雙向 TLS**：雙向 TLS 讓 ALB 也驗證用戶端的憑證，但 ALB 到 EC2 這一段仍是明文。
- **NLB 直通**：TLS 由 EC2 終止，流量會一路加密，但 NLB 在第 4 層轉送，看不到路徑，無法依路徑分流。
- **目標群組使用 HTTP**：使用者到 ALB 有加密，但 ALB 到 EC2 這一段仍是明文。

官方文件：[ALB 的目標群組](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html)

</Quiz>

<Quiz
  qnum={15}
  total={65}
  question="一家支付公司每季都要接受稽核。稽核人員會指定一台 EC2 主機和一個日期，詢問它當天套用了哪些 Security Group、規則內容是什麼，以及之後每次修改了哪些地方。團隊目前要翻查 API 呼叫紀錄自行拼湊，每次得花三天；他們不想撰寫查詢，也不想維運日誌分析平台。應該啟用哪一個服務，往後才能直接查到這些資訊？"
  options={[
    'AWS Config',
    'AWS Security Hub',
    'Amazon Detective',
    'Amazon Athena',
  ]}
  answer={0}>

**正解：A**

資源的設定每次變更，**AWS Config** 都會記錄一份**設定項目**，內容包含 Security Group 的規則，以及它與執行個體的關聯。在資源的時間軸上選擇日期，就能看到當時的設定與後續每次變更的差異。它從啟用之後才開始記錄，越早啟用，能回答的日期就越多。

- **AWS Security Hub**：它彙整並關聯各服務的發現，協助決定處理的優先順序，不提供某一天的設定內容。
- **Amazon Detective**：它分析角色、IP 與執行個體之間的活動，用來追查可疑行為，不會保存每個日期的 Security Group 規則。
- **Amazon Athena**：它可以查詢存放在 S3 的 CloudTrail 日誌，但要自行撰寫 SQL，再從一筆筆 API 呼叫推算當天的設定。

官方文件：[什麼是 AWS Config](https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html)、[AWS Config 的運作方式](https://docs.aws.amazon.com/config/latest/developerguide/how-does-config-work.html)

</Quiz>

<Quiz
  qnum={16}
  total={65}
  question="某零售集團在 AWS Organizations 底下有 60 個帳號，各團隊會自行建立 ALB 對外提供網站。資安團隊已寫好一組 AWS WAF 規則，要求每個 ALB 都套用，包含日後新建的 ALB，以及日後加入組織的帳號。發現沒有套用的 ALB 時必須直接補上，不能只發出通知。哪個做法最合適？"
  options={[
    '以 AWS Config 組織規則檢查 ALB，並將結果彙整到同一個帳號',
    '建立 AWS Firewall Manager 的 WAF 政策，並啟用自動修復',
    '以 CloudFormation StackSets 部署 Web ACL，並啟用自動部署',
    '以 SCP 拒絕解除 ALB 與 Web ACL 的關聯，並附加到組織的根',
  ]}
  answer={1}>

**正解：B**

**AWS Firewall Manager** 在整個組織集中管理 WAF 政策，範圍內的 ALB 會自動套用規則，日後新建的 ALB 與新加入的帳號也包含在內。啟用**自動修復**後，缺少規則的 ALB 會直接補上，不只是列為不合規。

- **AWS Config 組織規則**：它能找出沒有關聯 Web ACL 的 ALB 並標示為不合規，但這個做法不會替 ALB 套用規則。
- **StackSets**：新加入的帳號會自動得到 Web ACL，但各團隊日後自行建立的 ALB 不會因此與它建立關聯。
- **SCP**：它能防止已套用的規則被解除，但不會替還沒有套用的 ALB 建立關聯。

官方文件：[AWS Firewall Manager 開發人員指南](https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html)

</Quiz>

<Quiz
  qnum={17}
  total={65}
  question="支付公司的工程師要登入 EC2 排除問題時，得先連到一台堡壘主機，再用共用的 SSH 金鑰登入。這些 EC2 使用 Amazon Linux 2023，位於私有子網路，經由 NAT gateway 對外連線。新規定有三項：一年內都要查得到是哪個 IAM 身分、在什麼時間連到哪一台；排除問題時畫面會出現持卡人資料，所以畫面內容不得留存；Security Group 不再開放任何連入埠。哪個做法符合規定？"
  options={[
    '以 EC2 Instance Connect Endpoint 連線，並將 VPC 流量記錄存到 S3 貯體',
    '以 EC2 Instance Connect Endpoint 連線，並建立 CloudTrail 追蹤',
    '以 Session Manager 連線，並將 CloudTrail 日誌存到 S3 貯體',
    '以 Session Manager 連線，並將工作階段記錄存到 S3 貯體',
  ]}
  answer={2}>

**正解：C**

**Session Manager** 的連線由 Amazon Linux 2023 預先安裝的 SSM Agent 主動向外建立，不需要連入埠、堡壘主機或 SSH 金鑰。開啟工作階段是一次 API 呼叫，**CloudTrail** 會記下呼叫者的 IAM 身分、時間與目標執行個體，日誌可以在 S3 保留一年。它不會記錄工作階段中的指令與輸出，所以不會留下持卡人資料。

- **Instance Connect Endpoint 與流量記錄**：流量記錄只有 IP、埠與位元組數等資訊，對應不到 IAM 身分，而且連線要用到 22 埠。
- **Instance Connect Endpoint 與 CloudTrail**：追蹤查得到是誰在何時建立連線，但這種連線要用到執行個體的 22 埠，Security Group 必須開放它。
- **Session Manager 與工作階段記錄**：它會保存工作階段中的指令與畫面輸出，持卡人資料也會留在貯體裡，違反不得留存的規定。

官方文件：[設定 Session Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started.html)

</Quiz>

<Quiz
  qnum={18}
  total={65}
  question="一家信用評分公司在自己的 VPC 執行一項 TCP 查詢服務，要提供給 30 家銀行使用。每家銀行都有自己的 AWS 帳號與 VPC，其中幾家的 CIDR 與信用評分公司的 VPC 重疊。銀行只能連到這項服務，不能碰到 VPC 中的其他資源，流量也不能經過網際網路。信用評分公司應怎麼做？"
  options={[
    '將服務放在 GWLB 後方並發布為端點服務，由各銀行建立 GWLB 端點',
    '與各銀行的 VPC 建立對等連線，由各銀行在路由表加入對應的路由',
    '以 AWS RAM 分享 Transit Gateway，由各銀行把自己的 VPC 連接上來',
    '將服務放在 NLB 後方並發布為端點服務，由各銀行建立 Interface 端點',
  ]}
  answer={3}>

**正解：D**

**AWS PrivateLink** 讓銀行從自己的 VPC 以 **Interface 端點** 連到服務。端點使用銀行自己子網路的私有 IP，所以雙方的 CIDR 重疊也沒有影響，而且銀行只連得到這一項服務，流量也不會經過網際網路。

- **GWLB 端點服務**：這種端點用來把流量導向防火牆等檢查設備，在路由表中作為下一站，銀行的程式無法把它當成服務的位址來連線。
- **VPC 對等連線**：CIDR 重疊的 VPC 之間不能建立這種連線，而且它連通的是整個網路，不是只有單一服務。
- **Transit Gateway**：CIDR 重疊的 VPC 無法透過它正常互連，而且它開通的是網路層的路由，不是只有單一服務。

官方文件：[以 AWS PrivateLink 分享服務](https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-share-your-services.html)、[建立端點服務](https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html)

</Quiz>

<Quiz
  qnum={19}
  total={65}
  question="某生技公司的執行個體放在私有子網路，經由 NAT gateway 對外連線，應用程式都使用 VPC 內建的 DNS 解析服務查詢名稱。資安團隊發現，有惡意程式把研究資料編碼在幾個外部網域的子網域名稱裡，直接送往網際網路上的一台 DNS 伺服器查詢，藉此把資料夾帶出去。團隊要切斷這條途徑，又不能影響應用程式查詢名稱，還要查出是哪些執行個體送出的。應採取哪兩項做法？（選兩項）"
  options={[
    '部署 AWS Network Firewall，並以網域清單規則封鎖這些網域',
    '啟用 VPC Flow Logs，並從中篩選目的埠為 53 的流量記錄',
    '在子網路的 NACL 加入規則，拒絕目的埠為 53 的 outbound 流量',
    '建立 DNS Firewall 規則群組，封鎖這些網域並關聯到 VPC',
    '啟用 Resolver 查詢記錄，並將記錄送到 CloudWatch Logs',
  ]}
  answer={[1, 2]}>

**正解：B、C**

惡意程式直接連到外部的 DNS 伺服器，沒有經過 VPC 內建的 DNS 解析服務，所以要從網路層處理。**NACL** 可以擋下離開子網路、目的埠為 53 的流量；它對送往內建 DNS 解析服務的查詢沒有作用，應用程式不受影響。**VPC Flow Logs** 會記錄這些送往外部的流量，從來源的網路介面就能找出執行個體。

- **AWS Network Firewall**：網域清單規則比對的是連線要前往的網域，例如 HTTP 與 TLS 連線中的主機名稱，不會檢查送往 53 埠的 DNS 查詢內容。
- **DNS Firewall**：它只過濾經過內建 DNS 解析服務的查詢；惡意程式直接連到外部伺服器，不會經過它。
- **Resolver 查詢記錄**：它只記錄內建 DNS 解析服務收到的查詢，看不到直接送往外部伺服器的查詢。

官方文件：[網路 ACL 與它不處理的流量](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)、[VPC Flow Logs](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html)

</Quiz>

<Quiz
  qnum={20}
  total={65}
  question="連鎖飯店的正式環境帳號已開啟 EBS 預設加密，使用 AWS 託管金鑰 aws/ebs。現在要把一份磁碟區快照分享給同一個 Region 的資料分析帳號，由分析帳號自行還原成磁碟區，但分享時被系統拒絕。快照在整個過程中都必須維持加密。應採取哪兩項做法？（選兩項）"
  options={[
    '以客戶託管金鑰加密快照的副本，再把副本分享給分析帳號',
    '以 AWS RAM 建立資源共用，把原本的快照分享給分析帳號',
    '在客戶託管金鑰的金鑰政策中，允許分析帳號使用這把金鑰',
    '在分析帳號也開啟 EBS 預設加密，並使用該帳號的 aws/ebs 金鑰',
    '在 aws/ebs 金鑰的金鑰政策中，允許分析帳號使用這把金鑰',
  ]}
  answer={[0, 2]}>

**正解：A、C**

以 **AWS 託管金鑰** 加密的快照不能分享給其他帳號。複製快照時可以改用另一把金鑰，所以先用**客戶託管金鑰**加密副本，再分享副本。分析帳號還需要解密的權限，因此要在**金鑰政策**中授權，分析帳號也要以 IAM 政策允許自己的身分使用這把金鑰。

- **AWS RAM**：原本的快照仍以 aws/ebs 加密，不論用什麼方式分享，分析帳號都沒有權限用這把金鑰解密。
- **分析帳號的預設加密**：這項設定只影響分析帳號之後自己建立的磁碟區與快照，該帳號的 aws/ebs 是另一把金鑰，無法解密這份快照。
- **修改 aws/ebs 的金鑰政策**：AWS 託管金鑰的金鑰政策由 AWS 管理，客戶不能修改，無法在其中加入其他帳號。

官方文件：[分享 EBS 快照](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modifying-snapshot-permissions.html)、[複製快照與加密](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-copy-snapshot.html)

</Quiz>

## Domain 2 · 設計具彈性（高可用）的架構（第 21–37 題）

<Quiz
  qnum={21}
  total={65}
  question="某新聞網站由 ALB 平均分流到 Auto Scaling 群組的 EC2，每台都把熱門文章的快取放在記憶體裡。重大新聞發生時，群組擴展的時機與台數都正確，新機器也很快通過健康檢查，但接下來約 3 分鐘 CPU 滿載，許多讀者等到逾時，之後才恢復正常。壓力測試顯示，快取還沒填滿的機器，只能承受平常 20% 的請求量。團隊不想修改程式。哪一項設定最能解決這個問題？"
  options={[
    '將 Auto Scaling 群組的預設執行個體暖機設為 180 秒',
    '將目標群組的慢速啟動時間設為 180 秒',
    '將 Auto Scaling 群組的健康檢查寬限期設為 180 秒',
    '將目標群組的取消註冊延遲設為 180 秒',
  ]}
  answer={1}>

**正解：B**

目標一通過健康檢查，ALB 預設會立刻分給它和其他機器一樣多的請求，快取還是空的機器因此過載。目標群組的**慢速啟動（slow start）** 會在設定的時間內**逐步增加**送往新目標的請求，180 秒涵蓋了填滿快取所需的 3 分鐘。

- **預設執行個體暖機**：它決定新機器的指標何時納入擴展計算，讓台數的增減更準確，不會改變 ALB 分給新機器的請求量。
- **健康檢查寬限期**：它防止還在啟動的機器太早被判定為不健康而遭替換；這些機器很快就通過檢查，問題在於之後立刻分到太多請求。
- **取消註冊延遲**：它讓即將移出的機器先處理完手上的請求，與剛加入的機器無關。

官方文件：[編輯目標群組的屬性](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html)、[設定預設執行個體暖機](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-default-instance-warmup.html)

</Quiz>

<Quiz
  qnum={22}
  total={65}
  question="一家保險公司的 VPC 把所有對外流量經由路由表送到一台 EC2 執行個體，由上面的第三方防火牆檢查。上個月這台執行個體故障，對外連線中斷了兩小時。公司必須沿用這套防火牆與既有規則，並希望平時由多台共同處理流量，任何一台故障時自動略過。防火牆仍要看到封包原本的來源與目的 IP。哪個做法最合適？"
  options={[
    '將多台防火牆放在 Gateway Load Balancer 後方，路由改指向其端點',
    '改由 AWS Network Firewall 檢查流量，路由改指向其防火牆端點',
    '另外準備一台防火牆待命，故障時由 Lambda 函式更改路由',
    '將多台防火牆放在 Network Load Balancer 後方，路由改指向其網路介面',
  ]}
  answer={0}>

**正解：A**

**Gateway Load Balancer** 在第 3 層運作。路由表把流量送到它的端點後，它以 GENEVE 封裝把原始封包交給後方的防火牆，來源與目的 IP 都不變。它會對每台防火牆做**健康檢查**，並讓同一條連線的雙向流量固定由同一台處理。

- **AWS Network Firewall**：它會自動擴展與容錯，但這是 AWS 自己的防火牆服務，不能執行公司必須沿用的第三方防火牆。
- **待命防火牆**：它縮短了中斷時間，但平時仍只有一台處理流量，不是由多台共同處理。
- **Network Load Balancer**：它只接受送往自己位址的連線，並把目的位址改成後方的目標，防火牆看不到封包原本的目的 IP。

官方文件：[Gateway Load Balancer 簡介](https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html)

</Quiz>

<Quiz
  qnum={23}
  total={65}
  question="某物流公司的倉儲系統與配送系統透過 ActiveMQ 交換訊息，使用 AMQP 協定。訊息代理程式跑在單一 EC2 執行個體上，故障時兩套系統都會停擺。配送系統的開發商已經歇業，只能在設定檔中修改連線位址（可填多個）與帳號密碼。公司想改用託管服務，並要求單一 AZ 失效時仍能繼續收發訊息。哪個方案符合需求？"
  options={[
    '建立跨三個 AZ 的 Amazon MSK 叢集，兩套系統改用 Kafka 用戶端',
    '建立 Amazon SQS 標準佇列，兩套系統改用 AWS SDK 收發訊息',
    '建立 Amazon MQ for ActiveMQ 代理程式，採用主動／待命部署',
    '建立 Amazon MQ for ActiveMQ 代理程式，採用單一執行個體部署',
  ]}
  answer={2}>

**正解：C**

**Amazon MQ** 是託管的訊息代理服務，支援 ActiveMQ 原有的 AMQP 等協定，配送系統修改連線設定後就能連上。**主動／待命部署**在兩個 AZ 各有一個代理程式，共用同一份儲存；主動的一方失效時由待命的一方接手，所以設定檔要填入兩個位址。

- **Amazon MSK**：叢集能承受單一 AZ 失效，但 Kafka 的協定與 AMQP 不同，配送系統的程式無法改寫。
- **Amazon SQS**：它能承受單一 AZ 失效，但要透過 AWS 的 API 收發訊息，配送系統的程式無法改寫。
- **單一執行個體部署**：協定相容，但代理程式只在一個 AZ，該 AZ 失效時就無法收發訊息。

官方文件：[Amazon MQ 與 ActiveMQ、RabbitMQ](https://docs.aws.amazon.com/lambda/latest/dg/with-mq.html)

</Quiz>

<Quiz
  qnum={24}
  total={65}
  question="某旅行社以一支 Lambda 函式呼叫航空公司的訂位 API，函式每次執行時，同一時間只會送出一個請求。函式有兩個觸發來源：網站訂單先進入 SQS 佇列，再由事件來源映射讀取；客服人員的訂單則經由 API Gateway 直接呼叫函式。航空公司規定，旅行社同時進行中的請求不得超過 20 個，否則會封鎖一小時。額滿時，佇列中的訂單可以晚點處理，客服人員也可以稍後重試。哪個做法最合適？"
  options={[
    '將事件來源映射的最大並行設為 20',
    '將函式的保留並行設為 20',
    '將事件來源映射的批次大小設為 20',
    '將函式的佈建並行設為 20',
  ]}
  answer={1}>

**正解：B**

上限要涵蓋所有觸發來源，所以要設在函式本身。**保留並行（reserved concurrency）** 既為函式保留容量，也是它**同時執行數的上限**：設為 20 之後，不論請求來自佇列還是 API Gateway，超過的部分都會被節流。被節流的訊息會留在佇列，稍後重試。

- **事件來源映射的最大並行**：它只限制由佇列觸發的執行數，客服人員經由 API Gateway 的呼叫不計算在內，加起來仍可能超過 20 個。
- **批次大小**：它決定每次執行最多收到幾則訊息，不會限制同時有幾個執行在進行。
- **佈建並行**：它預先備妥 20 個執行環境來減少冷啟動；請求更多時，函式仍會繼續增加執行環境，不是上限。

官方文件：[設定函式的保留並行](https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html)、[以 SQS 觸發 Lambda](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html)

</Quiz>

<Quiz
  qnum={25}
  total={65}
  question="某線上問診平台在 eu-central-1、ap-northeast-1 與 us-east-1 各有一套環境，入口都是 ALB。Route 53 以地理位置路由的 Alias 記錄，把歐洲與亞洲的使用者導向所在地區的 Region，其餘由指向 us-east-1 的預設記錄處理。亞洲的環境故障時，要自動改由 us-east-1 服務；歐洲使用者的請求依法只能在歐洲處理，故障時寧可中斷服務。歐洲與亞洲這兩筆記錄的「評估目標健康狀態」（Evaluate Target Health）應如何設定？"
  options={[
    '歐洲啟用，亞洲啟用',
    '歐洲啟用，亞洲停用',
    '歐洲停用，亞洲啟用',
    '歐洲停用，亞洲停用',
  ]}
  answer={2}>

**正解：C**

地理位置記錄被判定為不健康時，Route 53 會改用**範圍更大的地區**的記錄，最後是**預設記錄**。亞洲需要這個行為，所以啟用。歐洲的流量不能離開歐洲，所以停用，讓 Route 53 一直回應歐洲的 ALB，故障時就是中斷服務。

- **兩筆都啟用**：eu-central-1 故障時，Route 53 會略過歐洲的記錄，以預設記錄把歐洲使用者送到 us-east-1，違反只能在歐洲處理的規定。
- **只有歐洲啟用**：兩邊都與需求相反：故障時歐洲使用者會被送到 us-east-1，亞洲使用者卻仍被導向故障的環境。
- **兩筆都停用**：歐洲使用者會留在歐洲，但 ap-northeast-1 故障時，亞洲使用者仍被導向故障的環境，不會改由 us-east-1 服務。

官方文件：[地理位置路由](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geo.html)、[省略健康檢查時的結果](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-complex-configs.html)

</Quiz>

<Quiz
  qnum={26}
  total={65}
  question="某連鎖藥局的 RDS for PostgreSQL 約有 200 GB，部署在 ap-northeast-1，已啟用 Multi-AZ 與自動備份。新規範要求在另一個 Region 也保存備份，過去 90 天內任何一天的資料都要能還原；整個 Region 失效時，損失一天的資料、兩天內恢復都可以接受。公司希望平時增加的費用越低越好。哪個做法最合適？"
  options={[
    '每天將一份快照複製到另一個 Region',
    '將部署方式改為 Multi-AZ 資料庫叢集',
    '在另一個 Region 建立跨 Region 唯讀複本',
    '將自動備份持續複寫到另一個 Region',
  ]}
  answer={0}>

**正解：A**

決定答案的是**保留期限**。自動備份最多保留 **35 天**；複製到另一個 Region 的快照屬於手動快照，會一直保留到被刪除為止。每天複製一份、滿 90 天再刪除，就能還原期間內的任何一天，排程與刪除都可以交給 AWS Backup。

- **Multi-AZ 資料庫叢集**：它在同一個 Region 的三個 AZ 之間提供備援，不會在另一個 Region 留下備份。
- **跨 Region 唯讀複本**：它只有最新的資料，無法回到過去的某一天，平時還要為一台持續執行的資料庫付費。
- **複寫自動備份**：它能還原到任意時間點，損失的資料更少，但自動備份最多保留 35 天，涵蓋不了 90 天。

官方文件：[複製資料庫快照](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CopySnapshot.html)、[將自動備份複寫到另一個 Region](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html)

</Quiz>

<Quiz
  qnum={27}
  total={65}
  question="一家出版社的內部排版系統使用 Aurora PostgreSQL 叢集，目前只有一個寫入執行個體。主管要求訂出 AZ 失效時的應變方式：已經提交的資料不能遺失；系統可以停擺半天，由值班人員處理；平時的費用不能增加。哪個做法最合適？"
  options={[
    '在另一個 AZ 新增讀取執行個體，供自動容錯移轉使用',
    '建立 Aurora Global Database，並在其他 Region 加入叢集',
    '維持單一執行個體，故障後才在其他 AZ 新增一個',
    '每小時建立叢集快照，AZ 失效時以最近的快照還原',
  ]}
  answer={2}>

**正解：C**

Aurora 把資料存在與執行個體分開的**叢集磁碟區**，在**三個 AZ** 共保存六份副本，所以即使只有一個執行個體，單一 AZ 失效也不會遺失已提交的資料。失去的只是運算能力，在其他 AZ 新增執行個體就能接上同一份資料。停擺半天可以接受，就不必長期為備用的執行個體付費。

- **新增讀取執行個體**：通常一分鐘內就能自動恢復，適合不能停擺的系統，但平時要多付一個執行個體的費用。
- **Aurora Global Database**：它防範的是整個 Region 失效，而且另一個 Region 的叢集平時就要付費。
- **每小時快照**：還原後只能回到建立快照的時間點，最多會遺失將近一小時已提交的資料。

官方文件：[Aurora 的高可用性](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html)、[Aurora 儲存](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html)

</Quiz>

<Quiz
  qnum={28}
  total={65}
  question="一家地方醫院的影像系統在機房執行，透過 iSCSI 使用一套 15 TB 的磁碟陣列，程式無法修改。陣列即將汰換，醫院提出兩項要求：對外網路中斷時，醫師仍要能以區域網路的速度開啟任何一年的影像；萬一機房淹水，要能用前一天的備份，在 AWS 上把磁碟區掛到 EC2 繼續使用。醫院決定在機房部署 AWS Storage Gateway，應該採用哪一種？"
  options={[
    'S3 File Gateway，採用 NFS 檔案共用',
    'Volume Gateway，採用儲存磁碟區',
    'Tape Gateway，採用虛擬磁帶櫃',
    'Volume Gateway，採用快取磁碟區',
  ]}
  answer={1}>

**正解：B**

Volume Gateway 的兩種磁碟區都提供 iSCSI，差別在**完整的資料放在哪裡**。**儲存磁碟區（stored volumes）** 把全部資料留在機房，任何影像都能在本地讀取，網路中斷也不受影響。資料會非同步備份到 AWS，成為 EBS 快照，災難時可以還原成 EBS 磁碟區掛到 EC2。

- **S3 File Gateway**：它提供 NFS 與 SMB 檔案共用，而這套系統使用 iSCSI 磁碟區，程式又無法修改。
- **Tape Gateway**：它模擬磁帶櫃，供備份軟體寫入與封存，不能當成影像系統平時讀寫的磁碟。
- **快取磁碟區**：完整的資料放在 AWS，機房只保留最近常用的部分；網路中斷時，不在本地快取裡的影像就打不開。

官方文件：[Storage Gateway 的運作方式](https://docs.aws.amazon.com/storagegateway/latest/userguide/StorageGatewayConcepts.html)、[備份磁碟區](https://docs.aws.amazon.com/storagegateway/latest/userguide/backing-up-volumes.html)

</Quiz>

<Quiz
  qnum={29}
  total={65}
  question="證券公司的災難復原採用 Pilot Light，備援 Region 平時只執行資料庫複本。最近一次演練時，備援 Region 的 Auto Scaling 群組只啟動 8 台應用伺服器就停住，活動記錄顯示 InsufficientInstanceCapacity。這個群組只指定了 m7i.2xlarge，子網路也只選了一個。正式環境在尖峰時需要 60 台，公司希望下次能在 30 分鐘內擴展到這個數量，平時的費用不能增加。應怎麼做？"
  options={[
    '在備援 Region 的群組加入更多 AZ 與同級機型',
    '在正式環境的 Region 申請提高隨需執行個體的 vCPU 配額',
    '在備援 Region 為應用伺服器建立隨需容量預留',
    '在備援 Region 申請提高隨需執行個體的 vCPU 配額',
  ]}
  answer={0}>

**正解：A**

`InsufficientInstanceCapacity` 表示 AWS 在這個 AZ 暫時沒有足夠的這種機型，不是帳號的配額用完。一個子網路只屬於一個 AZ，所以要讓群組使用**更多 AZ** 的子網路與**多種同級機型**，某個組合容量不足時就能改用其他組合，平時沒有執行個體也不會產生費用。這能大幅降低風險，但不是容量保證；要保證就得付費預留。

- **正式環境的配額**：配額依 Region 分開計算，而且這次缺的是備援 Region 的容量，不是配額。
- **隨需容量預留**：它能保證容量，但沒有使用時仍按隨需價格計費，平時的費用會增加。
- **備援 Region 的配額**：配額不足時，錯誤會是 VcpuLimitExceeded；這次是 AWS 在該 AZ 的容量不足，提高配額也不會多啟動幾台。

官方文件：[使用多種機型的 Auto Scaling 群組](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html)

</Quiz>

<Quiz
  qnum={30}
  total={65}
  question="一家食品工廠的機房以 Site-to-Site VPN 連到 AWS 上的生產管理系統。機房只有一台路由器，上面只設定了一個 AWS 端點的位址。過去半年斷線三次，每次約 20 分鐘，都發生在 AWS 維護 VPN 端點的時候；路由器與對外線路從未故障。公司今年沒有添購設備與線路的預算，但希望日後維護時不再斷線。應怎麼做？"
  options={[
    '將 VPN 連線改接到 Transit Gateway，並啟用 ECMP',
    '添購第二台路由器，並建立另一條 VPN 連線',
    '申請 Direct Connect 線路，並保留 VPN 作為備援',
    '在路由器加上同一條 VPN 連線的第二條通道',
  ]}
  answer={3}>

**正解：D**

每條 Site-to-Site VPN 連線都有**兩條通道**，在 AWS 端各有自己的端點，維護通常一次只影響其中一條。路由器只設定一條時，輪到它維護就會斷線；把**第二條通道**也設定好，流量就能改走另一條，不需要新的設備或線路。

- **Transit Gateway 與 ECMP**：ECMP 用來同時使用多條通道、增加頻寬；路由器仍然只設定了一條，維護時還是會斷線。
- **第二台路由器**：它連路由器故障都能防範，是更完整的備援，但這幾次斷線與路由器無關，公司也沒有添購設備的預算。
- **Direct Connect 專線**：維護時可以由專線繼續傳輸，但要付費新增線路，公司今年沒有這筆預算。

官方文件：[Site-to-Site VPN 的通道選項](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html)、[客戶閘道裝置](https://docs.aws.amazon.com/vpn/latest/s2svpn/your-cgw.html)

</Quiz>

<Quiz
  qnum={31}
  total={65}
  question="動畫工作室把算圖工作放進 SQS 佇列，由 Auto Scaling 群組中的 EC2 執行個體處理，台數依佇列積壓量自動增減。每個工作要 1 到 3 小時，中斷後必須從頭開始。最近每到佇列快清空、群組開始縮減時，常有還在算圖的執行個體被終止。團隊要防止這種情況，同時讓閒置的執行個體照常縮減。哪個做法最合適？"
  options={[
    '將群組的終止政策，改為優先終止啟動時間最早的執行個體',
    '在群組設定中，為所有新啟動的執行個體開啟縮減保護',
    '將佇列的可見性逾時延長，由 30 秒改為 4 小時',
    '由算圖程式在工作期間，為所在的執行個體開啟縮減保護',
  ]}
  answer={3}>

**正解：D**

**執行個體縮減保護**可以針對單一執行個體開啟或解除。算圖程式取得工作時開啟、完成後解除，群組縮減時就會略過忙碌的執行個體，只終止閒置的。它只防止自動縮減，不防止健康檢查失敗後的替換或手動終止。

- **終止政策**：它依啟動時間挑選要終止的執行個體，不會考慮哪一台正在算圖。
- **全群組的縮減保護**：算圖中的執行個體不會被終止，但閒置的也一直受到保護，群組無法照常縮減。
- **延長可見性逾時**：它只防止其他執行個體重複取得同一則訊息，不影響 Auto Scaling 終止哪些執行個體。

官方文件：[使用執行個體縮減保護](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html)

</Quiz>

<Quiz
  qnum={32}
  total={65}
  question="某銀行收到線上開戶申請後，要同時進行身分驗證、信用查詢與黑名單比對，各由一個 Lambda 函式負責，需要幾秒到 1 分鐘不等。三項都完成後，系統才能彙整結果並通知申請人；任何一項暫時失敗時，要自動重試 3 次。團隊不想自行撰寫追蹤進度的程式。哪個做法最合適？"
  options={[
    '將申請送到 EventBridge 匯流排，以三條規則各觸發一個函式',
    '將申請發布到 SNS 主題，由三個函式各自訂閱這個主題',
    '以 Step Functions 工作流程的 Parallel 狀態呼叫三個函式',
    '將申請放入 SQS 佇列，由三個函式共同輪詢這個佇列',
  ]}
  answer={2}>

**正解：C**

同時送出三項工作之後還要**等全部完成再彙整**，就需要有服務記住每筆申請的進度。**Step Functions** 的 **Parallel 狀態**會同時執行三個分支，全部完成後才把結果交給下一步；每個函式的重試次數也能在工作流程中設定。

- **EventBridge 規則**：三條規則彼此獨立，沒有任何一條會等三項都完成後再進行彙整。
- **SNS 主題**：三個函式都會收到申請，但 SNS 不會追蹤三項是否都已完成，何時彙整得自行寫程式判斷。
- **SQS 佇列**：一則訊息通常只會由其中一個函式取走，同一筆申請的另外兩項檢查不會執行。

官方文件：[Step Functions 的 Parallel 狀態](https://docs.aws.amazon.com/step-functions/latest/dg/amazon-states-language-parallel-state.html)、[Step Functions 的錯誤處理與重試](https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html)

</Quiz>

<Quiz
  qnum={33}
  total={65}
  question="某訂房平台的應用伺服器分散在三個 AZ 的私有子網路，三個子網路共用一張路由表，都經由第一個 AZ 的可用區型（zonal）NAT gateway 呼叫外部的金流 API。上週第一個 AZ 失效時，另外兩個 AZ 的伺服器雖然正常，卻也無法呼叫金流 API。團隊希望任何一個 AZ 失效時，其餘 AZ 的對外連線都不受影響。應採取哪兩項做法？（選兩項）"
  options={[
    '為每個私有子網路各用一張路由表，預設路由指向同 AZ 的 NAT gateway',
    '在另外兩個 AZ 的公有子網路，各建立一個 NAT gateway',
    '為現有的 NAT gateway 再關聯兩個 Elastic IP，每個 AZ 使用一個',
    '在另外兩個 AZ 中擇一建立 NAT gateway，供這兩個 AZ 共用',
    '在現有路由表加入三條預設路由，各指向一個 AZ 的 NAT gateway',
  ]}
  answer={[0, 1]}>

**正解：A、B**

可用區型的 **NAT gateway** 只存在於一個 AZ，所以要在**每個 AZ 各放一個**，並以各自的路由表把對外流量留在同一個 AZ。任何一個 AZ 失效時，受影響的只有該 AZ 自己。另一種做法是改用會自動跨 AZ 的區域型（regional）NAT gateway。

- **更多 Elastic IP**：這只會增加可同時建立的對外連線數，NAT gateway 仍然只在第一個 AZ。
- **兩個 AZ 共用一個**：放置它的 AZ 失效時，共用它的另一個 AZ 也會失去對外連線，仍有 AZ 受到連累。
- **三條預設路由**：一張路由表不能有多條目的地相同的靜態路由，也不會依子網路所在的 AZ 選擇 NAT gateway。

官方文件：[NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)、[會自動跨 AZ 的區域型 NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html)

</Quiz>

<Quiz
  qnum={34}
  total={65}
  question="某保險公司在 VPC 內有「保單」與「理賠」兩個微服務，共用同一個 HTTPS 網址與 443 埠，要依網址路徑把請求送到各自的目標群組。呼叫端是 30 個分公司的內部系統，經由 Site-to-Site VPN 以私有 IP 連入，並且都以網域名稱連線；各分公司的防火牆已放行負載平衡器所在子網路的整個網段。公司希望以最低的費用滿足這些需求。哪個負載平衡架構最合適？"
  options={[
    '以內部 NLB 接收連線，再交給 ALB 依路徑轉送',
    '以內部 NLB 接收連線，並由它直接轉送給微服務',
    '以內部 ALB 接收連線，並由它依路徑直接轉送',
    '以 Global Accelerator 接收連線，再交給 ALB 依路徑轉送',
  ]}
  answer={2}>

**正解：C**

**內部 ALB** 在第 7 層運作，自己就能依網址路徑，把同一個 443 埠的請求轉送到不同的目標群組。它的私有 IP 可能隨節點增減而改變，但分公司以**網域名稱**連線，防火牆又放行整個子網路的網段，IP 改變並不影響連線。

- **NLB 加 ALB**：這樣也能運作，但要為兩個負載平衡器付費。對方的防火牆只接受逐筆登記的固定 IP 時，就需要在 ALB 前面加上 NLB。
- **只用內部 NLB**：它在第 4 層運作，看不到網址路徑。兩個微服務共用同一個網址與 443 埠，它無法區分請求該送給誰。
- **Global Accelerator 加 ALB**：它提供的固定 IP 是公有位址，而分公司是經由 VPN 以私有 IP 連入。呼叫端分散在世界各地，並從網際網路連入時適合使用。

官方文件：[ALB 的接聽程式與規則](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html)、[NLB 的目標群組與目標類型（包含 ALB）](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html)

</Quiz>

<Quiz
  qnum={35}
  total={65}
  question="某影音平台把轉檔工作放進一個 SQS 標準佇列，由一群 EC2 工作節點領取，每部影片的轉檔時間從 1 小時到 3 小時不等。節點執行的是向廠商購買的轉檔程式，它在轉檔完成後才刪除訊息；團隊只能設定它要讀取哪個佇列，無法修改它處理訊息的方式。目前影片常在轉檔途中，又被另一台節點領走重做。團隊希望不再發生這種重做；節點若中途當機，工作在 12 小時內由其他節點接手即可。哪個做法最合適？"
  options={[
    '可見性逾時設為 5 分鐘，佇列改用 FIFO 並依內容去重',
    '可見性逾時設為 4 小時，節點在處理完成後刪除訊息',
    '可見性逾時設為 5 分鐘，節點在處理期間定期延長',
    '可見性逾時設為 5 分鐘，節點在領取後立即刪除訊息',
  ]}
  answer={1}>

**正解：B**

**可見性逾時**必須比最長的處理時間更長，訊息才不會在轉檔途中重新出現。節點的程式不能修改，無法自行延長逾時，所以要在佇列上直接設得夠長：4 小時能涵蓋最長 3 小時的轉檔。節點當機時，訊息最久在領取後 4 小時重新出現，符合 12 小時內接手的要求。

- **FIFO 佇列加去重**：去重處理的是重複送入佇列的訊息。可見性逾時到期後，還沒刪除的訊息仍會再被領取。
- **5 分鐘加定期延長**：處理時間長短不一時，這是常見的做法，當機後也接手得更快。但節點必須在處理期間呼叫 `ChangeMessageVisibility`，而這個程式不能修改。
- **領取後立即刪除**：不會再有重做，但節點當機時訊息已經不在佇列，這個工作就遺失了，沒有節點能接手。

官方文件：[SQS 可見性逾時](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)

</Quiz>

<Quiz
  qnum={36}
  total={65}
  question="某證券公司的下單系統部署在東京 Region。公司要求東京整個失效時，資料遺失不超過 1 分鐘，並在 10 分鐘內恢復全部的處理能力。應用伺服器從啟動到能接單約需 25 分鐘。平時訂單全部由東京處理；在符合這些要求的前提下，備援 Region 的費用要盡量低。備援 Region 應該如何準備？"
  options={[
    '持續複寫資料，應用伺服器等到災難發生時才啟動',
    '持續複寫資料，並常態運行縮小規模的應用伺服器',
    '持續複寫資料，並常態運行相同規模的應用伺服器',
    '定期複製備份，等到災難發生時才還原並建立環境',
  ]}
  answer={2}>

**正解：C**

應用伺服器要 25 分鐘才能接單，災難發生後才啟動的容量都趕不上 10 分鐘的期限，所以全部的處理能力都必須**事先運行**。這種做法稱為 **hot standby**：備援 Region 與東京規模相同，平時不接訂單，切換後立刻就能承受全部流量。

- **災難時才啟動伺服器（Pilot Light）**：資料遺失符合要求，但應用伺服器要 25 分鐘才能接單，趕不上 10 分鐘的期限。
- **縮小規模的應用伺服器（Warm Standby）**：切換後能立刻處理一部分訂單，但其餘伺服器要 25 分鐘才能接單，10 分鐘內無法恢復全部的處理能力。先恢復一部分就夠時，它才是較省的選擇。
- **定期複製備份（Backup and Restore）**：平時費用最低，但上次備份之後的資料會遺失，還原資料與重建環境也通常以小時計。

官方文件：[雲端的災難復原選項](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)

</Quiz>

<Quiz
  qnum={37}
  total={65}
  question="一套協作軟體的 API 部署在東京、法蘭克福與維吉尼亞北部三個 Region，各由一台 ALB 分流。公司要讓每位使用者連到網路延遲最低的 Region。新版 API 上線前，要先在正式環境由 200 位內部測試人員試用兩週，這段期間其他使用者的請求都必須由舊版處理。測試人員分散在世界各地，使用測試版 App，它送出的每個請求都會在 User-Agent 註明自己的版本。哪兩項做法合起來最合適？（選兩項）"
  options={[
    '在 Route 53 建立地理位置記錄，指向各 Region 的 ALB',
    '在 Route 53 建立加權記錄，指向新舊版各自的 ALB',
    '在各 Region 的 ALB 設定依標頭轉送到新版的規則',
    '在 Route 53 建立延遲記錄，指向各 Region 的 ALB',
    '在各 Region 的 ALB 設定新舊版目標群組的權重',
  ]}
  answer={[2, 3]}>

**正解：C、D**

Route 53 的**延遲記錄**會依 AWS 量測的網路延遲，把使用者導向延遲最低的 Region。新舊版則由各 Region 的 ALB 區分：測試版 App 的請求帶有可辨識的 User-Agent，用**標頭條件**的規則就能只把這些請求轉送到新版，其他請求依預設規則留在舊版。

- **Route 53 地理位置記錄**：它依使用者所在的國家或洲別決定去向，不一定是延遲最低的 Region。法規指定某國使用者要連到特定環境時適合使用。
- **Route 53 加權記錄**：它依比例回應 DNS 查詢，無法辨識測試人員，一般使用者也可能連到新版。
- **ALB 目標群組權重**：它依比例分配請求，不看請求來自誰，一般使用者也會有一部分被送到新版。要從正式流量中抽出固定比例時適合使用。

官方文件：[Route 53 延遲路由](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-latency.html)、[ALB 的接聽程式與規則](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html)

</Quiz>

## Domain 3 · 設計高效能的架構（第 38–52 題）

<Quiz
  qnum={38}
  total={65}
  question="某導航公司即將上線一支路線規劃 API，程式已打包成容器。每個請求約需 200 毫秒，流量隨通勤時段逐漸升降，凌晨也不會中斷。程式啟動時要把 40 GB 的路網資料載入記憶體，之後所有請求都查詢這份資料。團隊不想管理或修補伺服器，並希望容量隨流量自動增減。哪個做法最合適？"
  options={[
    '以 Lambda 函式執行，並由 API Gateway 接收請求',
    '以 ECS 服務在 Fargate 上自動擴展，並由 ALB 分流',
    '以 Lambda 函式執行，並掛載 EFS 檔案系統存放資料',
    '以 EC2 Auto Scaling 群組執行，並由 ALB 分流',
  ]}
  answer={1}>

**正解：B**

單次請求只有 200 毫秒，看起來適合 Lambda，但決定因素是**記憶體**：40 GB 的資料要常駐在記憶體，超過 Lambda 函式的上限。**AWS Fargate** 的單一任務最多可以配置 120 GB 記憶體，底層主機由 AWS 管理與修補；ECS 服務自動擴展會隨流量增減任務數量。

- **Lambda 加 API Gateway**：一般函式最多配置 10,240 MB 記憶體，放不下 40 GB 的資料。資料量小、流量時有時無時，它才是首選。
- **Lambda 加 EFS**：EFS 能存放這份資料，但程式仍要把它整份載入記憶體，函式的記憶體放不下。
- **EC2 Auto Scaling 群組**：記憶體可以選得夠大，也能自動擴展，但作業系統的修補與執行個體的維護都由團隊負責。

官方文件：[Amazon ECS 上的 AWS Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html)、[Lambda 配額](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)

</Quiz>

<Quiz
  qnum={39}
  total={65}
  question="每晚收到觀測資料後，某氣象公司要先執行一個切割作業，再平行執行約 200 個分析作業，全部成功後才能執行彙整作業。這些程式都已打包成容器映像檔，每個分析作業約需 3 小時，失敗時要自動重試。團隊不想管理執行個體，也不想自行撰寫追蹤進度的程式。哪個做法最合適？"
  options={[
    '以 Step Functions 編排流程，由 Lambda 函式執行映像檔',
    '提交到 AWS Batch 作業佇列，運算環境使用 Fargate',
    '以 SQS 佇列分派作業，由 ECS 的 Fargate 服務領取執行',
    '以 EventBridge Scheduler 定時啟動 ECS 的 Fargate 任務',
  ]}
  answer={1}>

**正解：B**

**AWS Batch** 可以為作業設定重試次數與**相依性**：把約 200 個分析作業以一個陣列作業提交，等切割作業成功後才開始；彙整作業再相依於這個陣列作業，全部成功後才執行。運算環境選用 **Fargate**，就不必管理執行個體。如果只是定時執行單一容器，以排程啟動 ECS 任務就足夠。

- **Step Functions 加 Lambda**：先後順序與重試都能處理，但每個分析作業要 3 小時，超過 Lambda 函式的執行時間上限。
- **SQS 加 ECS 服務**：失敗的作業可以重新領取，但佇列清空不代表每個作業都成功，何時能開始彙整仍要自行撰寫程式判斷。
- **EventBridge Scheduler 加 ECS 任務**：它依時間啟動任務，不會確認前面的作業是否都成功。分析作業一旦延誤或失敗，彙整任務仍會準時啟動。

官方文件：[AWS Batch 作業相依性](https://docs.aws.amazon.com/batch/latest/userguide/job_dependencies.html)、[AWS Batch 自動重試作業](https://docs.aws.amazon.com/batch/latest/userguide/job_retries.html)

</Quiz>

<Quiz
  qnum={40}
  total={65}
  question="一台 EC2 執行個體把基因分析的暫存檔放在執行個體儲存（instance store）的 NVMe 磁碟，使用自動指派的公有 IPv4 位址，沒有配置 Elastic IP。分析進行到一半時，維運人員為了套用核心更新，在作業系統內重新開機（reboot），兩分鐘後恢復連線。重新開機之後，暫存檔與公有 IP 會是什麼狀態？"
  options={[
    '暫存檔遺失，公有 IP 改變',
    '暫存檔遺失，公有 IP 不變',
    '暫存檔保留，公有 IP 改變',
    '暫存檔保留，公有 IP 不變',
  ]}
  answer={3}>

**正解：D**

**重新開機**時，執行個體留在同一台實體主機上，執行個體儲存的資料與公有 IP 都會保留。若是**停止後再啟動**，執行個體通常會換到另一台主機，執行個體儲存的資料會遺失，自動指派的公有 IP 也會改變。需要長期保存的資料仍應寫入 EBS 或 S3，因為主機或磁碟故障時，執行個體儲存的資料無法復原。

- **兩者都改變**：這是停止後再啟動的結果。重新開機不會把執行個體換到另一台主機。
- **只有暫存檔遺失**：公有 IP 的部分正確。執行個體儲存的資料在停止、休眠或終止時才會遺失，重新開機會保留。
- **只有公有 IP 改變**：暫存檔的部分正確。自動指派的公有 IP 在停止後再啟動時才會改變，重新開機不會。

官方文件：[EC2 執行個體的狀態變化（重新開機、停止、終止的差別）](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html)、[執行個體儲存磁碟區](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html)

</Quiz>

<Quiz
  qnum={41}
  total={65}
  question="某電信公司把滿一年的通聯紀錄集中存放在一顆 10 TiB 的磁碟區，掛載在一台 EC2 主機上，檔案都很大。每個月稽核時，程式會循序讀取其中約 2 TiB，需要連續約 6 小時維持 100 MiB/s 的吞吐量，對 IOPS 沒有特別要求；程式只能讀取掛載在主機上的磁碟區。公司希望在達到這個吞吐量的前提下，儲存費最低。應該選擇哪一種 EBS 磁碟區？"
  options={[
    'sc1',
    'gp3',
    'st1',
    'io2',
  ]}
  answer={0}>

**正解：A**

所需的吞吐量不高，**sc1**（冷儲存 HDD）就夠用。它的基準吞吐量是每 TiB 12 MiB/s，10 TiB 就有 10 × 12 = 120 MiB/s，不靠爆量也能整段維持 100 MiB/s，而每 GB 單價是這四種類型中最低的。

- **gp3（一般用途 SSD）**：預設的 125 MiB/s 就做得到，但 SSD 每 GB 的單價較高，這個作業也用不到它的 IOPS 與低延遲。
- **st1（吞吐量最佳化 HDD）**：10 TiB 的基準吞吐量有 400 MiB/s，遠超過所需的 100 MiB/s，但每 GB 單價較高。10 TiB 需要持續超過 120 MiB/s 時，才值得選它。
- **io2（佈建 IOPS SSD）**：做得到，但它是為大量隨機 IOPS 與低延遲設計，單價最高。

官方文件：[Amazon EBS 磁碟區類型](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html)

</Quiz>

<Quiz
  qnum={42}
  total={65}
  question="某動畫工作室要把共用檔案伺服器搬上 AWS。Windows 工作站以 SMB 開啟專案檔，並沿用公司 Active Directory 的權限；Linux 算圖節點則以 NFS 讀寫同一批檔案，因為算圖軟體無法使用 SMB。團隊不想維護兩份資料，也不想自行架設檔案伺服器。哪個服務最合適？"
  options={[
    'Amazon FSx for Windows File Server',
    'Amazon EFS',
    'Amazon FSx for OpenZFS',
    'Amazon FSx for NetApp ONTAP',
  ]}
  answer={3}>

**正解：D**

**FSx for NetApp ONTAP** 可以讓同一批檔案同時以 **SMB 與 NFS** 存取，也能加入現有的 Active Directory。Windows 與 Linux 都能沿用原本的存取方式，資料只需要一份。

- **FSx for Windows File Server**：SMB 與 Active Directory 都沒問題，但它不提供 NFS，Linux 算圖節點無法存取同一批檔案。
- **EFS**：它是給 Linux 使用的 NFS 檔案系統，Windows 工作站無法以 SMB 連線。
- **FSx for OpenZFS**：它以 NFS 提供檔案，不支援 SMB，Windows 工作站無法沿用現在的存取方式。

官方文件：[FSx for ONTAP 支援的用戶端與協定](https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/supported-fsx-clients.html)、[管理 FSx for ONTAP 的儲存虛擬機器（SVM）](https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-svms.html)

</Quiz>

<Quiz
  qnum={43}
  total={65}
  question="某外送平台把會員點數與優惠券存放在 DynamoDB 資料表，程式以會員編號查詢。上線兩年來，每天的流量幾乎相同：清晨每秒約 3,000 次請求，三小時內慢慢升到 9,000 次，維持到深夜才慢慢降回，從未出現突然的暴增。資料必須持久保存，讀取延遲要維持在個位數毫秒，尖峰時也不能被限流。團隊不打算修改程式，希望把費用降到最低。哪個方案最能滿足需求？"
  options={[
    'ElastiCache for Memcached，作為唯一儲存',
    'DynamoDB 資料表，採用佈建容量與自動擴展',
    'DynamoDB 資料表，採用隨需容量模式',
    'Aurora Serverless v2，搭配 RDS Proxy',
  ]}
  answer={1}>

**正解：B**

流量每天相同，變化又緩慢，所需的容量可以事先估得準，適合**佈建容量**：全天用量都高時，換算下來的單價比隨需低。**自動擴展**會依目標使用率調整容量，三小時內由每秒 3,000 次升到 9,000 次，它跟得上。

- **Memcached 作為唯一儲存**：讀取延遲更低，但 Memcached 只把資料放在記憶體，不會持久保存，節點故障時點數與優惠券就會遺失。
- **隨需容量模式**：不必估算容量，也承受得住這些流量，但每次請求的單價較高，全天用量都大時總費用更貴。流量難以預測或經常閒置時才划算。
- **Aurora Serverless v2**：它是關聯式資料庫，程式必須改用 SQL 存取，而團隊不打算修改程式。單純以鍵值查詢，也用不到關聯式資料庫的功能。

官方文件：[DynamoDB 佈建容量模式](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html)、[DynamoDB 隨需容量模式](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html)

</Quiz>

<Quiz
  qnum={44}
  total={65}
  question="某保險集團的理賠系統使用 RDS for PostgreSQL，資料量已有 45 TiB，預計兩年內會超過 100 TiB。報表服務要從複本讀取，落後主庫的時間通常要在 100 毫秒以內。應用程式必須維持 PostgreSQL 相容，團隊也不想自行拆分資料庫。哪個做法最合適？"
  options={[
    '留在 RDS for PostgreSQL，報表改連新增的唯讀複本',
    '遷移到 Aurora PostgreSQL，報表改連讀取端點',
    '遷移到 Amazon Redshift，報表改連同一個端點',
    '留在 RDS for PostgreSQL，報表改連 Multi-AZ 叢集的待命',
  ]}
  answer={1}>

**正解：B**

RDS for PostgreSQL 的單一執行個體最多只有 64 TiB，兩年內就不夠用。**Aurora PostgreSQL** 的儲存會隨資料量自動成長，上限超過 100 TiB。主庫與複本又共用同一個**叢集磁碟區**，複本落後的時間通常遠低於 100 毫秒，報表改連讀取端點即可。

- **RDS 加唯讀複本**：單一執行個體最多只有 64 TiB，兩年內就放不下。寫入量大時，非同步複本也可能落後更久。
- **Amazon Redshift**：它是分析用的資料倉儲，不適合處理理賠系統大量的小筆交易。
- **RDS Multi-AZ 資料庫叢集**：兩個待命都可以讀取，但儲存仍受 64 TiB 的上限限制，兩年內就放不下。

官方文件：[Amazon Aurora 的配額](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_Limits.html)、[Amazon RDS 執行個體儲存](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html)

</Quiz>

<Quiz
  qnum={45}
  total={65}
  question="某票務平台每天都有許多演出開賣，Lambda 函式從早到晚不斷把訂單寫入 RDS for MySQL。業務成長後，資料庫的 CPU 使用率整天都在 95% 以上，寫入也越來越慢。效能監控顯示，CPU 幾乎都花在執行寫入訂單的 SQL，這些 SQL 已經調校過；連線數則只用到上限的 20%。每筆訂單都要當下處理，團隊近期也無法拆分資料庫。哪個做法最能解決這個問題？"
  options={[
    '將資料庫升級到更大的機型',
    '將函式的保留並行設為連線上限',
    '在資料庫前方加入 RDS Proxy',
    '為資料庫建立多個唯讀複本',
  ]}
  answer={0}>

**正解：A**

瓶頸是主庫執行寫入所需的 **CPU**，不是連線數，也不是讀取。寫入只能由主庫處理，SQL 已經調校過，資料庫又無法拆分，剩下的辦法就是**垂直擴展**：換成 vCPU 更多的機型。

- **保留並行**：連線數只用到上限的 20%，這個設定不會減少目前的寫入量。設得更低又會讓函式被限流，訂單無法當下處理。
- **RDS Proxy**：它讓大量函式共用連線，但連線數只用到上限的 20%，寫入的 SQL 仍然由同一台主庫的 CPU 執行。連線數用盡時適合使用。
- **唯讀複本**：它無法接受寫入，訂單仍然全部由主庫處理。讀取量過大時適合使用。

官方文件：[修改 RDS 資料庫執行個體](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.DBInstance.Modifying.html)、[RDS 資料庫執行個體類別](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html)

</Quiz>

<Quiz
  qnum={46}
  total={65}
  question="某社群 App 的首頁由後端即時組合：先從 DynamoDB 取出貼文，再從 Aurora 取出作者資料，最後計算排序，每次約需 300 毫秒。同一份熱門首頁每分鐘會被讀取數十萬次，內容落後一分鐘可以接受。團隊希望大部分請求能在 1 毫秒左右取得組合好的結果，並減輕兩個資料庫的負擔。哪個做法最合適？"
  options={[
    '將組合好的結果寫回 DynamoDB，以 TTL 設定 60 秒後過期',
    '將組合好的結果存入 ElastiCache for Valkey，60 秒後過期',
    '在 DynamoDB 前方建立 DAX 叢集，快取項目 60 秒後過期',
    '為 Aurora 增加唯讀複本，並將 DynamoDB 改為隨需容量模式',
  ]}
  answer={1}>

**正解：B**

最花時間的是**跨兩個資料庫的查詢與排序**，所以要快取的是最後的結果。**ElastiCache** 可以存放任何來源的資料：後端先查快取，沒有命中時才重新組合並寫回。60 秒後過期，正好符合可以落後一分鐘的條件。

- **DynamoDB 加 TTL**：從 DynamoDB 讀取要數毫秒；TTL 是背景刪除，過期的結果也不會準時消失。
- **DAX**：它只快取 DynamoDB 的讀取，Aurora 的查詢與排序計算仍然每次都要重做。
- **提高兩個資料庫的容量**：能承受更多請求，但每次仍要重新查詢與計算，300 毫秒不會縮短。

官方文件：[ElastiCache 快取策略](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)、[評估是否適合使用 DAX](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/evaluate-dax-suitability.html)

</Quiz>

<Quiz
  qnum={47}
  total={65}
  question="某手機遊戲以 ElastiCache for Valkey 的一個有序集合，存放全球玩家共用的排行榜。叢集只有一個分片，包含一個主節點與兩個複本：分數寫入主節點，玩家查詢排行榜則由兩個複本回應。玩家增加後，兩個複本的 CPU 使用率長期超過 90%，主節點只有 15%，記憶體也只用了 10%。三個節點都已經是最大的節點類型，遊戲伺服器全部在同一個 Region。哪個做法最能解決瓶頸？"
  options={[
    '維持單一分片，並增加複本的數量',
    '改用 Memcached，並增加節點的數量',
    '啟用叢集模式，並將資料分到多個分片',
    '建立 Global Datastore，並增加次要叢集的數量',
  ]}
  answer={0}>

**正解：A**

瓶頸是**讀取**：負責回應查詢的兩個複本已經滿載，主節點仍有餘裕。一個分片最多可以有 5 個**複本**，由 2 個增加到 5 個，同一份排行榜的查詢就能分散到更多節點。

- **Memcached**：它沒有有序集合，排行榜要改由程式自行維護；同一個鍵也只會存放在一個節點，查詢仍然集中在那裡。
- **啟用叢集模式並分片**：整份排行榜是同一個鍵，只會存放在其中一個分片，查詢仍然集中在那個分片的節點。負載來自寫入，而且資料分屬許多不同的鍵時適合使用。
- **Global Datastore**：次要叢集位於其他 Region，而遊戲伺服器都在同一個 Region，跨 Region 查詢會增加延遲。伺服器分散在多個 Region 時適合使用。

官方文件：[擴展 ElastiCache 叢集](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Scaling.html)

</Quiz>

<Quiz
  qnum={48}
  total={65}
  question="某線上課程平台的影片存放在維吉尼亞北部的 S3 貯體，學員分布在 40 多個國家。少數熱門課程占了大部分的觀看次數，距離遠的學員常抱怨影片載入緩慢，S3 的請求量也不斷升高。團隊希望改善載入速度，同時減少 S3 收到的請求，又不想維護多份資料。哪個做法最合適？"
  options={[
    '在 S3 貯體前方建立 CloudFront 散佈',
    '改從 S3 Transfer Acceleration 端點下載',
    '在提供 S3 內容的 ALB 前方建立 Global Accelerator',
    '以 Multi-Region Access Point 讀取多個貯體',
  ]}
  answer={0}>

**正解：A**

少數影片被大量重複觀看，最適合用**快取**解決。**CloudFront** 會把影片快取在離學員較近的節點，重複的觀看直接由節點回應，載入更快，送到 S3 的請求也跟著減少。

- **S3 Transfer Acceleration**：它能縮短長途傳輸的時間，但不會快取內容，每次觀看仍會送出 S3 請求。
- **Global Accelerator**：它讓連線更早進入 AWS 骨幹網路，但不會快取內容，每次觀看仍要回到來源讀取。
- **多 Region 複寫**：學員可以讀取較近的貯體，但要維護多份資料，每次觀看也仍然是 S3 請求。

官方文件：[什麼是 Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)

</Quiz>

<Quiz
  qnum={49}
  total={65}
  question="某動畫公司的 200 位美術人員都在同一棟大樓辦公，公司要把他們的繪圖工作站改放到 EC2。操作畫面的來回延遲必須低於 10 毫秒，但從大樓連到最近的 Region，實測約需 28 毫秒，主要來自兩地的距離。片商的合約還規定，電影上映前，素材與畫面檔案都不得存放在公司大樓以外的地方。公司在大樓裡有自己的機房與管理人員，網路則是一般的有線網路。哪個做法最合適？"
  options={[
    '在附近的 Wavelength Zone 建立子網路並啟動工作站',
    '在辦公室安裝 AWS Outposts 機架並啟動工作站',
    '在最近的 Region 啟動工作站並加上 Global Accelerator',
    '在附近的 Local Zone 建立子網路並啟動工作站',
  ]}
  answer={1}>

**正解：B**

檔案只能存放在公司大樓內，運算與儲存就都要放在**自己的場地**。**AWS Outposts** 把 AWS 的機架裝進公司的機房，EC2 執行個體與它們使用的 EBS 磁碟區都在大樓內運作；工作站與美術人員之間只隔著內部網路，延遲也符合要求。

- **Wavelength Zone**：它設在電信業者的 5G 網路內，檔案會離開公司大樓；它服務的是透過行動網路連線的裝置，而大樓使用的是有線網路。
- **Global Accelerator**：它讓流量就近進入 AWS 骨幹網路，但工作站與檔案仍在遠處的 Region，既無法消除距離造成的延遲，也違反合約。
- **Local Zone**：延遲可以符合要求，但它位於 AWS 管理的場地，素材與畫面檔案會存放在公司大樓以外，違反合約。沒有存放地點的限制時，它才是較省事的選擇。

官方文件：[AWS Outposts 機架的運作方式](https://docs.aws.amazon.com/outposts/latest/userguide/how-racks-work.html)、[Local Zones 的運作方式](https://docs.aws.amazon.com/local-zones/latest/ug/how-local-zones-work.html)

</Quiz>

<Quiz
  qnum={50}
  total={65}
  question="某車廠以 Kinesis Data Streams 接收測試車的感測資料，串流有 8 個分片，以車隊代號作為分區鍵。這次路測只有 3 輛車，屬於同一個車隊；每輛車每秒送出約 1.6 MB（每筆約 10 KB），寫入不斷被節流。下游程式會各自獨立處理每一筆資料，讀取的先後順序不影響結果。串流的費用已編入固定預算，必須維持佈建模式。哪個做法最合適？"
  options={[
    '分區鍵改用隨機值，分片數量不變',
    '分區鍵維持車隊代號，分片增加到 16 個',
    '分區鍵改用車輛編號，分片數量不變',
    '分區鍵維持車隊代號，改用隨需容量模式',
  ]}
  answer={0}>

**正解：A**

每個分片每秒最多寫入 1 MB，而分區鍵相同的資料會寫入同一個分片。單獨一輛車每秒就有 1.6 MB，連一輛車的資料都必須拆開，所以要用**隨機的分區鍵**：3 輛車合計 3 × 1.6 = 4.8 MB/s，平均分到 8 個分片，每個只有 0.6 MB/s。代價是同一輛車的資料不再依序，而題目的下游程式不需要順序。

- **增加到 16 個分片**：總容量原本就夠用。3 輛車屬於同一個車隊，資料仍然只寫入一個分片，其餘分片都用不到。
- **車輛編號**：每輛車的資料仍會集中在一個分片，1.6 MB/s 超過每秒 1 MB 的上限。單車流量小、車輛很多，又要保持同一輛車的順序時適合使用。
- **隨需容量模式**：題目要求維持佈建模式。隨需串流在預設設定下也是依分區鍵決定分片，同一個車隊的資料仍然集中在一起。

官方文件：[Kinesis Data Streams 的分片與分區鍵](https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html)、[Kinesis Data Streams 的配額與限制](https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html)

</Quiz>

<Quiz
  qnum={51}
  total={65}
  question="某網路書店把兩百萬筆書目資料存放在 Aurora MySQL。讀者會輸入書名、作者或簡介中的片段來搜尋，關鍵字很少重複，也常有錯字；書店希望錯字仍找得到，並依相關程度排序。目前程式以 LIKE 比對文字，每次搜尋都超過 5 秒，就算在離峰、資料庫幾乎沒有其他負載時也一樣。書店要把搜尋時間縮短到 1 秒內。哪個做法最符合這些需求？"
  options={[
    '以 ElastiCache for Valkey 快取搜尋結果，搜尋先查快取',
    '為 Aurora 叢集新增兩個唯讀複本，搜尋改查複本',
    '將書目同步到 OpenSearch Service，搜尋改查它的索引',
    '將書目遷移到 DynamoDB，搜尋改查以書名建立的 GSI',
  ]}
  answer={2}>

**正解：C**

**OpenSearch Service** 會先把文字拆成詞並建立**反向索引**，搜尋時直接查索引，不必逐筆比對文字，兩百萬筆資料也能很快回應。它也支援容忍錯字的模糊比對（fuzzy matching），並依相關度分數排序；Aurora 仍負責保存原始的書目資料。

- **快取搜尋結果**：關鍵字很少重複，大部分搜尋不會命中快取，仍要等資料庫逐筆比對。
- **唯讀複本**：複本能分擔同時進行的查詢，但單次 LIKE 比對在沒有負載時就超過 5 秒，換到複本執行不會變快，也找不到有錯字的關鍵字。
- **DynamoDB 的 GSI**：以書名為索引鍵只能查到書名完全相同的項目，無法比對片段或錯字，也無法依相關程度排序。

官方文件：[Amazon OpenSearch Service 開發人員指南](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html)

</Quiz>

<Quiz
  qnum={52}
  total={65}
  question="一間基因體實驗室的分析叢集與 S3 貯體位於同一個 Region。每個工作開始前，要先把一個約 600 GB 的物件下載到執行個體的本機 NVMe 磁碟，每個物件只會用到一次。下載程式以 64 個連線同時讀取物件的不同區段，下載期間網路流量一直停在執行個體的上限 25 Gbps，約需 3.2 分鐘；CPU 與 NVMe 磁碟的寫入能力都只用到三分之一。實驗室希望把下載縮短到 2 分鐘以內。哪個做法最合適？"
  options={[
    '改用網路頻寬 50 Gbps 的執行個體，下載程式不變',
    '將物件分成多個位元組範圍，以多個連線同時下載',
    '為貯體啟用 S3 Transfer Acceleration，從加速端點下載',
    '在貯體前方建立 CloudFront 散佈，從散佈的網域下載',
  ]}
  answer={0}>

**正解：A**

瓶頸是執行個體的**網路頻寬**：流量已經用滿 25 Gbps，600 GB × 8 ÷ 25 Gbps = 192 秒，正好是 3.2 分鐘。改用 50 Gbps 的執行個體後，同一個程式約 96 秒就能下載完；CPU 與磁碟都還有餘裕，不會變成新的瓶頸。

- **位元組範圍與多個連線**：下載程式已經這樣做，64 個連線合起來把 25 Gbps 用滿，再增加連線也不會更快。只用單一連線、頻寬還有餘裕時才有效。
- **S3 Transfer Acceleration**：它縮短的是遠距離用戶端到 AWS 網路的路程，這裡的叢集與貯體在同一個 Region，執行個體的頻寬上限也不會改變。
- **CloudFront**：它靠重複下載時的快取命中加速，但每個物件只會用到一次，執行個體的頻寬上限也不會改變。

官方文件：[EC2 執行個體的網路頻寬](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html)、[S3 效能最佳化最佳實務](https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html)

</Quiz>

## Domain 4 · 設計成本最佳化的架構（第 53–65 題）

<Quiz
  qnum={53}
  total={65}
  question="一家記帳軟體公司在固定的一個 AZ 全年執行 60 台 m7i.2xlarge，目前以隨需計費，未來一年的機型與台數都不會改變。上個月停機維護之後，有幾台因 InsufficientInstanceCapacity 錯誤而無法重新啟動，當時帳號的 vCPU 配額還有餘裕。公司要確定今後每次停機維護後，60 台都能在這個 AZ 重新啟動，並讓整年的費用最低。哪個做法最合適？"
  options={[
    '為 60 台建立指定該 AZ 的隨需容量預留',
    '為 60 台購買一年期的 Compute Savings Plans',
    '為 60 台購買指定該 AZ 的一年期預留執行個體',
    '為帳號申請提高 60 台所需的 vCPU 配額',
  ]}
  answer={2}>

**正解：C**

**指定 AZ 的預留執行個體**（zonal Reserved Instance）同時提供兩件事：在該 AZ 為指定的機型保留容量，以及一年期承諾的折扣。這 60 台全年執行，機型與台數也不變，承諾不會浪費，停機維護後也有保留的容量可以啟動。

- **隨需容量預留**：它能確保容量，但費用仍以隨需價格計算，沒有折扣。只需要保留幾週、不想做長期承諾時適合使用。
- **Compute Savings Plans**：它有折扣，但不保留容量，停機後重新啟動時仍可能遇到上個月的錯誤。
- **提高 vCPU 配額**：配額是帳號允許使用的上限，上個月還有餘裕。錯誤的原因是該 AZ 當時沒有足夠的容量。

官方文件：[EC2 預留執行個體](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-reserved-instances.html)、[隨需容量預留](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html)

</Quiz>

<Quiz
  qnum={54}
  total={65}
  question="每個月，研究團隊都會用 Amazon EMR 跑一次大型 Spark 分析，輸入與結果直接讀寫 S3，跑完就關閉叢集。整個作業約 5 小時，當月任何一天完成都可以；就算叢集中途終止，重開一個叢集從頭再跑也沒有關係。團隊希望運算費用最低。叢集的各類節點應採用哪種計費方式？"
  options={[
    '主節點與核心節點用隨需，任務節點用 Spot',
    '主節點與核心節點用預留執行個體，任務節點用 Spot',
    '主節點、核心節點與任務節點都用隨需',
    '主節點、核心節點與任務節點都用 Spot',
  ]}
  answer={3}>

**正解：D**

**Spot** 最便宜，代價是節點可能隨時被收回。這個叢集的輸入與結果都在 S3，中途終止不會遺失資料，作業又能重跑、不趕時間，所以連主節點與核心節點都可以用 Spot。如果 HDFS 裡有要保留的資料，或必須準時完成，才需要把主節點與核心節點改成隨需。

- **主節點與核心節點用隨需**：這是保護 HDFS 資料與長時間叢集的常見配置；這裡的資料在 S3，作業也能重跑，用隨需的部分是多付的。
- **主節點與核心節點用預留**：叢集每月只跑約 5 小時，預留執行個體卻整年都在計費。
- **全部用隨需**：能穩定跑完，但題目可以接受中斷與重跑，全部用隨需就拿不到 Spot 的折扣。

官方文件：[EMR 執行個體機群：各類節點的隨需與 Spot 容量](https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-instance-fleet.html)、[Amazon EC2 Spot 執行個體](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html)

</Quiz>

<Quiz
  qnum={55}
  total={65}
  question="某影視公司每週把約 20 支母片上傳到 S3，每支約 50 GB。上傳程式使用分段上傳，經常因網路中斷而放棄，隔天再重新上傳整個檔案。貯體從未啟用版本控制，列出的物件合計 40 TB，帳單上的儲存量卻是 62 TB，而且差距逐月擴大。剪輯工作每天都會讀取這些母片，全部都要保留。公司希望降低儲存費，哪個做法最合適？"
  options={[
    '新增生命週期規則，將滿 30 天的物件轉到 S3 Standard-IA',
    '新增生命週期規則，中止超過 7 天未完成的分段上傳',
    '新增生命週期規則，將物件轉到 S3 Intelligent-Tiering',
    '新增生命週期規則，刪除超過 7 天的非目前版本',
  ]}
  answer={1}>

**正解：B**

分段上傳在完成之前，已經送出的片段會一直留在貯體並計費，但不會出現在物件清單裡，這正是 62 TB 與 40 TB 之間的差距。生命週期的 **AbortIncompleteMultipartUpload** 動作會自動中止逾期未完成的上傳，並刪除這些片段。

- **轉到 Standard-IA**：母片每天都被讀取，會不斷產生取回費；未完成的片段也不會被清除，差距仍會擴大。
- **轉到 Intelligent-Tiering**：母片每天都被讀取，會一直留在經常存取層，費用不會降低；未完成的片段仍然留著計費。
- **刪除非目前版本**：貯體從未啟用版本控制，沒有非目前版本可以刪除。

官方文件：[分段上傳與未完成片段的計費](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)、[S3 生命週期設定範例](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-configuration-examples.html)

</Quiz>

<Quiz
  qnum={56}
  total={65}
  question="一套醫療影像平台在 S3 存放兩種檔案，每個都有數十 MB，開啟時必須立即顯示。檢視影像由原始掃描檔算出，存放 30 天後刪除，期間偶爾會被開啟，遺失時半天內就能重新算出。原始掃描檔遺失就無法補救，必須保存 10 年，每個檔案平均一年開啟不到一次。哪個組合的儲存成本最低？"
  options={[
    '檢視影像用 One Zone-IA，原始掃描檔用 Glacier Deep Archive',
    '檢視影像用 One Zone-IA，原始掃描檔用 Glacier Instant Retrieval',
    '檢視影像用 Standard-IA，原始掃描檔用 Glacier Instant Retrieval',
    '檢視影像用 Standard-IA，原始掃描檔用 Glacier Deep Archive',
  ]}
  answer={1}>

**正解：B**

檢視影像可以重新算出，不需要為跨多個 AZ 的存放方式付費，用 **One Zone-IA** 單價較低，30 天的最短計費期間也剛好符合。原始掃描檔一年開啟不到一次，但開啟時要立即顯示；**Glacier Instant Retrieval** 能在毫秒內讀取，儲存單價又遠低於 Standard-IA。

- **原始掃描檔用 Deep Archive**：儲存單價更低，但取回要等上數小時，原始掃描檔無法在開啟時立即顯示。
- **檢視影像用 Standard-IA**：兩種檔案都能立即顯示，但檢視影像遺失後可以重算，不必為多個 AZ 的存放方式付較高的單價。
- **Standard-IA 加 Deep Archive**：檢視影像付了不必要的單價，原始掃描檔則要等上數小時才能取回。

官方文件：[S3 儲存類別比較](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)

</Quiz>

<Quiz
  qnum={57}
  total={65}
  question="某氣象研究所在 S3 存放 300 TB 的觀測資料，供 40 個國外合作單位下載分析。各單位都有自己的 AWS 帳號，並以自己的 IAM 角色直接讀取這個貯體。下載量逐年成長，請求與資料傳輸的費用全部由研究所支付，已經超過儲存費。研究所的經費今後只夠支付儲存費，各合作單位則有自己的下載預算。哪個做法最合適？"
  options={[
    '以預簽章 URL 提供各單位下載這些物件',
    '將物件複寫到各單位自己帳號的貯體',
    '在貯體前方建立 CloudFront 散佈供各單位下載',
    '為這個貯體啟用 Requester Pays 設定',
  ]}
  answer={3}>

**正解：D**

貯體啟用 **Requester Pays（申請者付款）** 後，請求與資料傳輸的費用會記到發出請求的 AWS 帳號，擁有者只付儲存費。合作單位都以自己的 IAM 角色讀取，S3 能判斷費用該算給哪個帳號；它們只需要在請求中加上 `x-amz-request-payer` 標頭，表示同意付費。

- **預簽章 URL**：透過預簽章 URL 的下載會以研究所的身分發出請求，費用仍算在研究所。
- **複寫到各單位的貯體**：複寫產生的請求與跨 Region 傳輸費由來源貯體的擁有者支付，研究所的負擔不會消失。
- **CloudFront**：快取可能降低單價，但散佈的傳輸與請求費用仍由擁有散佈的研究所支付。

官方文件：[使用 Requester Pays 貯體](https://docs.aws.amazon.com/AmazonS3/latest/userguide/RequesterPaysBuckets.html)

</Quiz>

<Quiz
  qnum={58}
  total={65}
  question="三個 AZ 的私有子網路裡共有數百台主機，每月透過 NAT gateway 將約 30 TB 的事件寫入同一個 Region 的 Kinesis Data Streams。這些主機幾乎沒有其他對外流量，帳單上最大的網路支出是 NAT gateway 的資料處理費。團隊希望降低這筆費用，並且不想自行維護任何轉送流量的主機。哪個做法最合適？"
  options={[
    '為 Kinesis Data Streams 建立 Interface 端點',
    '為 Kinesis Data Streams 建立 Gateway 端點',
    '只保留一個 NAT gateway，由三個 AZ 的主機共用',
    '以 NAT 執行個體取代每個 NAT gateway',
  ]}
  answer={0}>

**正解：A**

NAT gateway 的資料處理費依通過的資料量計算，要省下它，流量就得改走別的路。Kinesis Data Streams 支援 **Interface 端點**；這種端點也按 GB 收費，但單價不到 NAT gateway 的四分之一，30 TB 省下的金額遠高於端點在三個 AZ 的每小時費用。

- **Gateway 端點**：這種端點不收費，但只支援 S3 與 DynamoDB，無法用於 Kinesis Data Streams。
- **共用一個 NAT gateway**：可以減少每小時費用，但 30 TB 仍會全部通過 NAT gateway，資料處理費不變，還會多出跨 AZ 傳輸費。
- **NAT 執行個體**：它沒有按 GB 計算的處理費，但要由團隊自行維護，不符合題目的條件。

官方文件：[AWS PrivateLink 與 Interface 端點](https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html)、[Gateway 端點支援的服務](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html)

</Quiz>

<Quiz
  qnum={59}
  total={65}
  question="某集團以 AWS Organizations 管理 30 個帳號，三個月前已為所有資源貼上 Project 標籤。財務要在 Cost Explorer 依專案拆分花費，卻發現可用來分組的標籤清單裡沒有 Project。抽查時又發現，同一個專案的標籤值有 web、Web、WEB 三種寫法。集團要讓 Project 能用來拆分花費，並在今後拒絕不合規定的標籤值。哪兩項做法最合適？（選兩項）"
  options={[
    '在每個成員帳號將 Project 啟用為成本分配標籤',
    '以 AWS Config 規則標示缺少 Project 的資源',
    '以標籤政策規定 Project 的允許值並強制執行',
    '以 SCP 拒絕沒有附上 Project 的建立請求',
    '在管理帳號將 Project 啟用為成本分配標籤',
  ]}
  answer={[2, 4]}>

**正解：C、E**

使用者自訂的標籤要先由**管理帳號**啟用為**成本分配標籤**，才會出現在 Cost Explorer，啟用後最多要等約 24 小時。標籤值不一致則用**標籤政策（tag policy）** 處理：它可以規定標籤鍵的大小寫與允許值，並在支援的資源類型上拒絕不符合規定的標籤操作。

- **由成員帳號啟用**：帳號加入組織後，只有管理帳號能啟用成本分配標籤，成員帳號無法自行啟用。
- **AWS Config 規則**：所有資源都已貼上 Project，問題不在缺少標籤；這種規則也是在事後檢查，不會當場拒絕。
- **SCP**：它只要求建立資源時附上 Project，標籤值寫成 WEB 仍會通過。

官方文件：[使用成本分配標籤](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html)、[Organizations 的標籤政策](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html)

</Quiz>

<Quiz
  qnum={60}
  total={65}
  question="一家線上課程公司使用 AWS 已有兩年，每月預算為 8,000 美元。學員持續增加，花費也逐月緩慢上升，沒有突然暴增的情況。上個月到了 28 日才收到通知，當時花費已經達到預算，來不及調整。財務希望在花費達到預算之前，就知道當月可能會超支。應該如何設定通知？"
  options={[
    '在 AWS Budgets 設定成本預算，於預測花費超過預算時通知',
    '在 AWS Budgets 設定成本預算，於實際花費超過預算時通知',
    '在 CloudWatch 設定帳單警示，於累計費用超過預算時通知',
    '在 Cost Anomaly Detection 設定監控，於花費出現異常時通知',
  ]}
  answer={0}>

**正解：A**

AWS Budgets 的警示可以依**實際花費**或**預測花費**觸發。預測花費會根據過去的用量推算整個月的總額，推算結果一超過 8,000 美元就會寄出通知，不必等到錢真的花掉，團隊還有時間調整。

- **以實際花費為準**：收到通知時預算已經用完，和上個月遇到的情況相同。
- **CloudWatch 帳單警示**：它比對的是當月到目前為止的累計費用，要等真的超過 8,000 美元才會觸發，不會推算月底的總額。
- **Cost Anomaly Detection**：它找的是偏離平常模式的花費；這裡是緩慢而穩定的成長，通常不會被判定為異常。

官方文件：[以 AWS Budgets 管理成本](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)

</Quiz>

<Quiz
  qnum={61}
  total={65}
  question="支付服務背後是一個 Aurora PostgreSQL 叢集，全天負載平穩，儲存設定為 Aurora Standard。上個月這個叢集的費用是執行個體 6,000 美元、儲存 500 美元、I/O 請求 5,500 美元。團隊明年可能更換資料庫，不願意簽長期承諾，目前也無法修改應用程式。假設用量不變，哪個做法最能降低每月費用？"
  options={[
    '為叢集新增一個唯讀複本，並分流讀取查詢',
    '為叢集的執行個體購買一年期預留執行個體',
    '將叢集的儲存設定改為 Aurora I/O-Optimized',
    '將叢集的執行個體改為 Aurora Serverless v2',
  ]}
  answer={2}>

**正解：C**

**Aurora I/O-Optimized** 不收 I/O 請求費，但執行個體單價約高 30%，儲存單價約為 2.25 倍。I/O 占叢集費用超過約 25% 時通常就划算，這裡是 5,500 ÷ 12,000，約 46%。改用後每月約為 6,000 × 1.3 + 500 × 2.25 = 8,925 美元，比原本的 12,000 美元少約四分之一。

- **新增唯讀複本**：多一台執行個體就多一份費用，它讀取的仍是同一份叢集儲存；分流查詢還得修改應用程式。
- **一年期預留執行個體**：這要承諾至少一年，而團隊明年可能更換資料庫；5,500 美元的 I/O 請求費也不會減少。
- **Aurora Serverless v2**：它適合起伏大或經常閒置的負載；這裡全天平穩，按 ACU 計費通常更貴，I/O 請求費也不會減少。

官方文件：[Aurora 叢集的儲存設定：Standard 與 I/O-Optimized](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html)

</Quiz>

<Quiz
  qnum={62}
  total={65}
  question="某訂房平台在 EC2 的 r7g 執行個體上自行安裝並維護 PostgreSQL，全年不停機，目前以隨需計費。團隊預計半年後把這套資料庫遷移到另一個 Region，並改用新一代的 r8g 執行個體，仍由團隊自行維護；用量與現在相近，並會至少再維持一年。公司願意做一年期的承諾，希望從現在起就有折扣，而且遷移之後折扣仍然適用。哪個做法最合適？"
  options={[
    '遷移前購買一年期的 RDS 預留執行個體',
    '遷移前購買一年期的 Compute Savings Plans',
    '遷移前購買一年期的 Database Savings Plans',
    '遷移後購買一年期的 Aurora 預留執行個體',
  ]}
  answer={1}>

**正解：B**

資料庫自行裝在 EC2 上，帳單上就是 EC2 的運算用量。**Compute Savings Plans** 承諾的是每小時的運算花費，不綁定執行個體系列或 Region，所以現在的 r7g 與半年後另一個 Region 的 r8g，都能套用同一份承諾的折扣。

- **RDS 預留執行個體**：它只能折抵 RDS 的資料庫執行個體。這套資料庫在 EC2 上執行，遷移前後都用不到。
- **Database Savings Plans**：它適用於 RDS、Aurora 與 DynamoDB 等託管的資料庫服務，不涵蓋自行裝在 EC2 上的資料庫。
- **Aurora 預留執行個體**：遷移之後仍是自行維護的 PostgreSQL，沒有 Aurora 執行個體可以折抵；遷移前的半年也沒有折扣。

官方文件：[AWS Savings Plans 使用者指南](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html)、[Savings Plans 與預留執行個體的比較](https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-ris.html)

</Quiz>

<Quiz
  qnum={63}
  total={65}
  question="一個測試環境橫跨兩個 AZ，兩個公有子網路各有一個 NAT gateway。私有子網路的主機每天只下載少量更新，並呼叫網際網路上的一個第三方 API，整個月的流量不到 5 GB。對外連線偶爾中斷一兩個小時不影響測試，團隊也願意自己維護一台 Linux 主機。私有子網路的主機仍然不能配置公有 IP。哪個做法能把對外連線的費用降到最低？"
  options={[
    '以 Interface 端點取代兩個 NAT gateway',
    '將主機移到公有子網路，改走 internet gateway',
    '只保留一個 NAT gateway，由兩個 AZ 的主機共用',
    '以一台小型 NAT 執行個體取代兩個 NAT gateway',
  ]}
  answer={3}>

**正解：D**

流量這麼小時，NAT gateway 的費用幾乎都是**固定的每小時費用**。一台小型 EC2 擔任的 **NAT 執行個體**便宜得多，代價是要自己維護，而且那台主機故障時對外連線會中斷，這兩點題目都能接受。設定時要關閉它的來源與目的地檢查（source/destination check），並把私有子網路的預設路由指向它。

- **Interface 端點**：它只能連到 AWS 服務與透過 PrivateLink 提供的服務，連不到網際網路上的第三方 API，每個端點也按時數收費。
- **改走 internet gateway**：主機必須有公有 IP 才能透過 internet gateway 連外，題目不允許。
- **共用一個 NAT gateway**：每小時費用會減半，但仍遠高於一台小型 EC2；團隊願意自己維護，也能接受短暫中斷。

官方文件：[NAT 執行個體](https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_NAT_Instance.html)、[NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)

</Quiz>

<Quiz
  qnum={64}
  total={65}
  question="某 B2B 平台有 80 台 m7i.2xlarge，由 Auto Scaling 群組管理，台數固定不變，目前都以隨需計費。過去三個月的監控顯示，平日白天每台的 CPU 尖峰為 22%，以 CloudWatch agent 量測的記憶體尖峰為 25%；夜間與假日的流量不到平日白天的十分之一。服務不能中斷。這個平台半年後會由另一套系統取代，公司不做任何長期承諾，並希望在那之前把運算費用降到最低。哪兩項做法最合適？（選兩項）"
  options={[
    '以排程擴展在夜間與假日減少執行個體數量',
    '縮小規格之後，依新的用量購買 Savings Plans',
    '縮小規格之前，依目前的用量購買 Savings Plans',
    '將 80 台執行個體由 m7i.2xlarge 縮小為 m7i.xlarge',
    '將 80 台執行個體換成多種機型的 Spot 執行個體',
  ]}
  answer={[0, 3]}>

**正解：A、D**

m7i.xlarge 的 vCPU 與記憶體都是 m7i.2xlarge 的一半，尖峰會變成 CPU 約 44%、記憶體約 50%，仍有餘裕，所以**縮小規格**能讓每台的費用減半。夜間與假日的流量不到平日白天的十分之一，**排程擴展**可以再減少這些時段的台數。兩項做法都不需要長期承諾。

- **縮小之後購買 Savings Plans**：承諾期最短也要一年，平台半年後就會停用，剩下的承諾仍要付到期滿。負載會長期維持時才適合。
- **縮小之前購買 Savings Plans**：承諾期最短也要一年，超過平台剩下的半年；依縮小前的用量計算，承諾的金額還會超出實際需要。
- **Spot 執行個體**：AWS 隨時可能收回這些執行個體，而這個服務不能中斷。

官方文件：[變更 EC2 執行個體類型](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-resize.html)、[EC2 Auto Scaling 的排程擴展](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html)

</Quiz>

<Quiz
  qnum={65}
  total={65}
  question="新聞網站的無狀態網頁主機放在 ALB 後方的 Auto Scaling 群組，台數依流量在 10 到 40 台之間變化。離峰只剩 10 台時，每一台都不能被 AWS 收回；尖峰達到 40 台時，就算所有 Spot 執行個體同時被收回，也要有至少 25 台能繼續服務。團隊希望在這些條件下運算費用最低，準備在群組中使用混合執行個體政策。這個政策應如何設定？"
  options={[
    '隨需基準容量 0 台，其餘容量 50% 使用 Spot',
    '隨需基準容量 10 台，其餘容量 100% 使用 Spot',
    '隨需基準容量 10 台，其餘容量 50% 使用 Spot',
    '隨需基準容量 0 台，其餘容量 100% 使用 Spot',
  ]}
  answer={2}>

**正解：C**

**隨需基準容量**是群組最先以隨需執行個體滿足的台數，設為 10 台，離峰的 10 台就全部是隨需。尖峰 40 台時，超過基準的 30 台有一半用 **Spot**，隨需共有 10 + 30 × 50% = 25 台，就算 Spot 全部被收回，也剛好符合要求。

- **基準 0 台，一半 Spot**：尖峰 40 台時只有 20 台是隨需，離峰 10 台時也只有 5 台，兩個條件都不符合。
- **基準 10 台，其餘全部 Spot**：離峰的條件符合，費用也更低，但尖峰 40 台時只有 10 台是隨需，Spot 全部被收回後達不到 25 台。超過基準的部分都能接受收回時才適合。
- **基準 0 台，全部 Spot**：所有執行個體都可能被收回，離峰與尖峰的條件都不符合。

官方文件：[使用多種執行個體類型與購買選項的 Auto Scaling 群組](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html)

</Quiz>

</ExamMode>

---

🎉 做完了！對完答案後，答錯的題回去翻對應領域的文章與 [名詞對照表](/glossary) 補強，考前再把 [考前衝刺重點](/saa/exam-prep/cram) 掃一遍。穩住節奏、相信準備——祝你一次通過 SAA-C03！
