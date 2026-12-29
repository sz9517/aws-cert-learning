---
sidebar_position: 8
title: 原創練習題
---

# Domain 1 原創練習題（仿官方考題風格）

先自己點選答案，再按「**顯示答案與解析**」。本頁對齊 SAA-C03 官方題型：**情境式題幹**、選項皆為合理的 AWS 服務（誘答選項不會明顯錯誤），並刻意用「**最安全／最少營運負擔／最具成本效益**」這類**限定詞**逼你比較取捨。包含**單選**與**複選**（Choose TWO）兩種題型。題目為**原創**內容（非真實考題）。

<QuizProgress />

<Quiz
  qnum={1}
  total={20}
  question="某報表程式跑在 EC2 上，每天要讀取同一個 AWS 帳號裡一個私有 S3 貯體的檔案。公司規定不得為程式建立任何長期存取金鑰。哪個做法最合適？"
  options={[
    '建立 S3 的 Gateway 端點，並在端點政策允許讀取該貯體',
    '建立可讀取該貯體的 IAM 角色，並附加到執行個體',
    '在貯體政策允許 EC2 服務主體（ec2.amazonaws.com）讀取',
    '建立可讀取該貯體的 IAM 使用者，並把金鑰存入 Secrets Manager',
  ]}
  answer={1}>

**正解：B**

附加 **IAM 角色**後，程式會從執行個體中繼資料取得**臨時憑證**，AWS 會在到期前自動換新，程式與執行個體上都不必存放金鑰。角色的權限政策則決定程式能讀取哪個貯體。

- **Gateway 端點**：它讓執行個體不經過 internet gateway 就能連到 S3，但端點政策只能限制經過端點的請求，不會授予權限，程式仍然沒有可用的憑證。
- **貯體政策允許 EC2 服務**：程式的請求不是以 EC2 服務的身分送出，所以這條允許不會生效。允許服務主體適合由 AWS 服務自行寫入貯體的情境，例如 CloudTrail 交付日誌。
- **IAM 使用者加 Secrets Manager**：存取金鑰仍然是長期憑證，違反公司規定；而且程式要先有另一組 AWS 憑證，才讀得到 Secrets Manager。

官方文件：[EC2 的 IAM 角色](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html)、[讓 EC2 上的應用程式使用角色](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html)

</Quiz>

<Quiz
  qnum={2}
  total={20}
  question="某遊戲公司在單一 AWS 帳號裡有 12 位工程師，各自以 IAM 使用者登入，分成伺服器與資料兩個小組，每組需要三條受管政策。其中兩位同時支援兩組，上個月有一位在處理伺服器時，誤刪了資料小組的資源。公司要求每個人在同一個工作階段裡，只能操作一個小組的資源，支援兩組的人可以自行換到另一組。各組需要的政策日後還會增減，公司希望每次只改一個地方。哪個做法最合適？"
  options={[
    '為每位使用者設定權限邊界，內容為所屬小組需要的權限',
    '為每組建立 IAM 群組並附加政策，再把使用者加入所屬群組',
    '把各組需要的受管政策，直接附加到組內每位使用者',
    '為每組建立 IAM 角色並附加政策，再讓使用者擔任所屬角色',
  ]}
  answer={3}>

**正解：D**

使用者擔任 **IAM 角色**後，會暫時放下自己原本的權限，工作階段裡只有那個角色的權限，所以一次只能操作一個小組的資源。支援兩組的工程師要換組時，再切換到另一個角色。政策附加在角色上，增減時只改一個地方。

- **權限邊界**：它只設定權限上限，不會授予任何權限，工程師仍然無法操作資源。
- **每組一個群組**：政策可以集中管理，但一個人所屬的各個群組，權限會同時生效；支援兩組的工程師仍可能在同一個工作階段裡，誤動另一組的資源。
- **直接附加到使用者**：支援兩組的工程師會同時擁有兩組的權限；每次增減政策，也要逐一修改組內的每位使用者。

官方文件：[IAM 角色](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html)、[IAM 使用者群組](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html)

</Quiz>

<Quiz
  qnum={3}
  total={20}
  question="團隊來了兩位新成員，都要更新同一個 Lambda 函式的程式碼。實習生的 IAM 使用者還沒有附加任何政策；外包人員的 IAM 使用者附有一條政策，內容是拒絕 lambda:UpdateFunctionCode。主管把兩人加入同一個 IAM 群組，群組的政策允許這個動作，帳號裡沒有其他限制。兩人現在各自以 AWS CLI 更新函式，結果會如何？"
  options={[
    '實習生可以更新，外包人員也可以',
    '實習生可以更新，外包人員不行',
    '實習生不能更新，外包人員可以',
    '實習生不能更新，外包人員也不行',
  ]}
  answer={1}>

**正解：B**

沒有任何政策提到的動作，IAM 預設不允許，這是**隱含拒絕**；在沒有其他限制的情況下，一條 Allow 就能放行，所以實習生加入群組後可以更新。政策裡寫明的 Deny 是**明確拒絕**，優先於任何 Allow，外包人員要等那條政策被移除或修改，才可能更新。

- **兩人都可以**：這是以為群組的允許能蓋過個人的拒絕。外包人員身上的明確拒絕仍然有效，加入再多群組也不會改變。
- **只有外包人員可以**：這是把兩種拒絕弄反了。沒有政策只代表預設不允許，補上允許就能通過；寫明的拒絕才無法靠允許解除。
- **兩人都不行**：這是把沒有權限當成被拒絕。實習生原本只是缺少允許，群組政策補上之後就能更新。

官方文件：[IAM 如何評估允許與拒絕](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html)

</Quiz>

<Quiz
  qnum={4}
  total={20}
  question="某公司把訂單檔案存放在 S3，只供同一個帳號內的程式讀取。稽核要求檔案靜態加密，並能在 CloudTrail 查到金鑰的使用紀錄，包括哪個身分在何時解密。團隊不需要自訂金鑰政策或輪替週期，也不想付金鑰月費。應選擇哪種加密方式？"
  options={[
    'SSE-C，使用客戶自行提供的金鑰',
    'SSE-KMS，使用客戶託管金鑰',
    'SSE-KMS，使用 AWS 託管金鑰 aws/s3',
    'SSE-S3，使用 S3 管理的金鑰',
  ]}
  answer={2}>

**正解：C**

使用 **SSE-KMS** 時，金鑰的使用會記錄在 CloudTrail，查得到哪個身分在何時解密。**AWS 託管金鑰**由 AWS 建立與輪替，不收月費，但不能修改金鑰政策，也不能給其他帳號使用。題目用不到這些控制，所以不必另外建立客戶託管金鑰。

- **SSE-C**：程式每次上傳與讀取都要附上金鑰，S3 不會保存；金鑰不在 KMS 裡，CloudTrail 也沒有它的使用紀錄。
- **客戶託管金鑰**：稽核要求做得到，但每把金鑰都要付月費，還要自行管理。需要自訂金鑰政策、停用金鑰或跨帳號使用時才選它。
- **SSE-S3**：檔案會加密，也不另外收費，但金鑰由 S3 在內部使用。CloudTrail 最多查到誰讀取了檔案，沒有金鑰的使用紀錄。

官方文件：[使用 SSE-KMS 加密 S3 物件](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html)、[KMS 金鑰的類型與管理權限](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html)

</Quiz>

<Quiz
  qnum={5}
  total={20}
  question="某公有子網路使用自訂 NACL，裡面唯一的允許規則是 outbound TCP 443，目的地 0.0.0.0/0。子網路內有一台配置公有 IP 的 EC2，呼叫外部銀行的 HTTPS API 時一直逾時；路由與 Security Group 都已確認正確。要讓呼叫成功，應新增哪一條規則？"
  options={[
    'Security Group inbound：允許 TCP 1024-65535，來源 0.0.0.0/0',
    'NACL inbound：允許 TCP 443，來源 0.0.0.0/0',
    'NACL outbound：允許 TCP 1024-65535，目的地 0.0.0.0/0',
    'NACL inbound：允許 TCP 1024-65535，來源 0.0.0.0/0',
  ]}
  answer={3}>

**正解：D**

連線由 EC2 發起：請求送往銀行的 443 埠，回應則送回 EC2 這次連線使用的**暫時埠**。**NACL 是無狀態的**，不會因為請求出得去就放行回應，所以要在 inbound 允許暫時埠 1024-65535。

- **Security Group 規則**：它是有狀態的，EC2 發起的連線，回應會自動放行，不需要這條規則；擋住回應的是 NACL。
- **inbound 443**：銀行的回應送到 EC2 的暫時埠，不是 443 埠。EC2 自己對外提供 HTTPS 服務時，才需要這條規則。
- **outbound 暫時埠**：這是 EC2 擔任伺服器、要把回應送給訪客時才需要的規則。這裡的請求送往 443 埠，已經放行，缺的是回程。

官方文件：[以網路 ACL 控制子網路流量](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)

</Quiz>

<Quiz
  qnum={6}
  total={20}
  question="一組資料庫密碼曾經從日誌外流，過了兩週才被發現。使用它的程式跑在 EC2 上，登入 RDS for PostgreSQL，每分鐘只建立幾條新連線。公司要求：登入資料庫的憑證若再外流，不論有沒有人發現，最晚 30 分鐘後就不能再用來登入。哪個做法最合適？"
  options={[
    '為日誌群組設定資料保護政策，遮罩日誌裡的密碼',
    '啟用 IAM 資料庫驗證，以執行個體角色產生登入權杖',
    '將密碼存入 Parameter Store，型別設為 SecureString',
    '將密碼存入 Secrets Manager，並啟用自動輪替',
  ]}
  answer={1}>

**正解：B**

啟用 **IAM 資料庫驗證**後，程式以執行個體角色的憑證產生登入權杖，代替密碼。權杖只有 **15 分鐘**有效，外流後很快就不能再用來登入，也沒有長期密碼需要保管。它適合新連線不多的程式，符合這裡的用量。

- **遮罩日誌**：它能減少密碼再從日誌外流的機會，但不會縮短密碼的有效時間。
- **Parameter Store**：密碼存放時有加密，但它沒有內建輪替，外流的密碼會一直有效，直到有人更換。
- **Secrets Manager 自動輪替**：密碼在下次輪替前都能使用，而自動輪替最密也只能每 4 小時一次，做不到 30 分鐘內失效。可以接受這個間隔時，它是保管資料庫密碼的好選擇。

官方文件：[RDS 的 IAM 資料庫驗證](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html)、[Secrets Manager 的輪替排程](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html)

</Quiz>

<Quiz
  qnum={7}
  total={20}
  question="某設計公司發現 S3 貯體裡的成品檔案不時消失，卻查不出是誰刪的。帳號從未建立 CloudTrail 追蹤，只有內建的事件歷史。團隊希望從現在起，每次有檔案被刪除，都能查到是哪個身分在什麼時間刪的。哪個做法最合適？"
  options={[
    '建立 CloudTrail 追蹤，並記錄該貯體的資料事件',
    '為該貯體啟用版本控制，並保留所有舊版本',
    '在 CloudTrail 事件歷史中，搜尋刪除物件的事件',
    '啟用 AWS Config，並記錄該貯體的設定變更',
  ]}
  answer={0}>

**正解：A**

刪除 S3 物件屬於**資料事件**，CloudTrail 預設不會記錄。建立**追蹤**並為這個貯體開啟資料事件後，每次 `DeleteObject` 都會連同身分與時間寫入日誌。資料事件要另外計費，所以只記錄需要的貯體。

- **版本控制**：被刪除的檔案可以救回來，但版本紀錄不會顯示是誰刪的。
- **事件歷史**：它只保留最近 90 天的管理事件，不包含物件層級的刪除。要查誰刪除了整個貯體時，才適合用它。
- **AWS Config**：它追蹤的是貯體的設定，例如加密與公開存取；物件的刪除不屬於設定變更。

官方文件：[記錄 CloudTrail 資料事件](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html)、[CloudTrail 事件歷史](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html)

</Quiz>

<Quiz
  qnum={8}
  total={20}
  question="某公司以 AWS Organizations 管理一個管理帳號與十多個成員帳號，並在組織的最上層（root）套用一條 SCP，拒絕使用 Amazon SageMaker AI。測試帳號是成員帳號，裡面有一位管理員；管理帳號裡也有一位管理員。兩人的 IAM 身分都擁有 AdministratorAccess，接著都嘗試建立 SageMaker AI 的資源。結果會如何？"
  options={[
    '測試帳號的管理員可以，管理帳號的管理員也可以',
    '測試帳號的管理員可以，管理帳號的管理員不行',
    '測試帳號的管理員不行，管理帳號的管理員可以',
    '測試帳號的管理員不行，管理帳號的管理員也不行',
  ]}
  answer={2}>

**正解：C**

**SCP** 為組織內的**成員帳號**設定權限上限，帳號裡的管理員也不能突破，所以測試帳號的管理員會被拒絕。它不影響**管理帳號**裡的使用者與角色，套用在組織的最上層也一樣。因此 AWS 建議管理帳號只用來管理組織，不放一般的工作負載。

- **兩人都可以**：這是以為 AdministratorAccess 能蓋過 SCP。在成員帳號裡，SCP 拒絕的動作，任何 IAM 政策都無法放行。
- **只有測試帳號可以**：這是把範圍弄反了。SCP 約束的是成員帳號，管理帳號才是例外。
- **兩人都不行**：這是以為套用在最上層就會涵蓋每個帳號。不論 SCP 套用在哪一層，管理帳號都不受它限制。

官方文件：[服務控制政策（SCP）](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)

</Quiz>

<Quiz
  qnum={9}
  total={20}
  question="某生技公司的分析主機位於私有子網路，只能透過 S3 的 Gateway 端點存取公司的貯體，沒有其他對外路徑。資安團隊擔心有人在主機上使用自己帶來的 AWS 憑證，把研究資料上傳到公司以外的貯體。哪個做法最合適？"
  options={[
    '在端點政策中，只允許存取公司擁有的貯體',
    '在主機的 Security Group 中，只允許連往 S3 前綴清單',
    '在公司的貯體政策中，只允許來自該端點的請求',
    '在組織的 SCP 中，只允許存取公司擁有的貯體',
  ]}
  answer={0}>

**正解：A**

所有經過端點的請求都要符合**端點政策**，不論使用哪個帳號的憑證。把允許的資源限定為公司擁有的貯體，上傳到其他貯體的請求就會在端點被拒絕。端點政策只負責限制，程式仍然需要 IAM 權限才能存取公司的貯體。

- **Security Group**：S3 的前綴清單涵蓋該 Region 所有貯體使用的 IP，無法分辨貯體屬於誰。
- **貯體政策限定端點**：它保護公司的貯體不被外部存取，但管不到別人的貯體，資料仍然可以上傳到那裡。
- **SCP**：它只約束組織內帳號的身分。自己帶來的憑證屬於組織外的帳號，不受它限制。

官方文件：[S3 的 Gateway 端點與端點政策](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html)

</Quiz>

<Quiz
  qnum={10}
  total={20}
  question="某保險公司的 S3 貯體沿用新貯體的預設設定，存放含有個資的理賠照片。公司要讓合作的鑑價公司以對方的 AWS 帳號長期讀取這些照片，同時要求：日後就算有人改錯權限設定，貯體也不會變成公開。哪兩項做法合起來最合適？（選兩項）"
  options={[
    '停用 Block Public Access 中與貯體政策有關的設定',
    '在每個物件的 ACL 中，允許鑑價公司的 AWS 帳號讀取',
    '在貯體政策中，允許鑑價公司的 IAM 角色讀取物件',
    '為鑑價公司產生預簽章 URL，並定期重新寄送',
    '維持 Block Public Access 的四項設定全部啟用',
  ]}
  answer={[2, 4]}>

**正解：C、E**

**Block Public Access** 只擋下對所有人公開的設定，不影響**具名授權**，所以可以維持全部啟用，再用**貯體政策**指定鑑價公司的角色。跨帳號存取需要兩邊都允許，對方也要在該角色的 IAM 政策允許讀取。

- **停用部分設定**：指定對方角色的政策不算公開，不需要停用。停用之後，寫錯的公開政策就會生效。
- **物件 ACL**：新貯體預設停用 ACL，這樣的授權設定不上去；AWS 也建議改用政策管理存取。
- **預簽章 URL**：每個 URL 只對應一個檔案，最長 7 天就會失效，不適合長期讀取整批照片。

官方文件：[封鎖對 S3 的公開存取](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)、[跨帳號存取資源](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html)

</Quiz>

<Quiz
  qnum={11}
  total={20}
  question="某藝術節的售票網站由 CloudFront 與 ALB 對外服務，4 個月後活動結束就會關站。主辦單位希望網站對常見的網路層 DDoS 攻擊有基本防護，但不接受任何一年期的訂閱或合約。弱點掃描另外發現，登入頁會把訪客輸入的帳號直接組進資料庫查詢，程式要三週後才能修好，這段期間必須先擋下利用這個弱點的請求。哪兩項做法合起來最合適？（選兩項）"
  options={[
    '在 AWS WAF 加入 SQL 資料庫規則群組，並封鎖符合的請求',
    '訂閱 AWS Shield Advanced，並保護 CloudFront 與 ALB',
    '在 ALB 子網路的 NACL 拒絕近期攻擊來源的 IP',
    '在 AWS WAF 加入速率規則，並套用到登入頁的請求',
    '沿用 AWS Shield Standard，並以 CloudWatch 監看流量',
  ]}
  answer={[0, 4]}>

**正解：A、E**

**Shield Standard** 會自動防護常見的網路層與傳輸層 DDoS 攻擊，不需要訂閱，符合基本防護、不簽長約的要求。登入頁的弱點是 SQL injection，WAF 的 **SQL 資料庫規則群組**會檢查請求裡有沒有這類語法，在程式修好之前先擋下。

- **Shield Advanced**：它要承諾訂閱一年，主辦單位不接受，網站也只再營運 4 個月。需要申請抵免攻擊造成的擴充費用時，適合使用它。
- **NACL**：流量經過 CloudFront 之後，子網路看到的來源是 CloudFront 的 IP，這些規則擋不到攻擊者。
- **速率規則**：它通常依每個 IP 的請求數量決定是否封鎖，只送少量惡意請求的攻擊者不會超過上限。

官方文件：[AWS Shield 與 Shield Advanced 的運作方式](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html)、[AWS WAF 開發人員指南](https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html)

</Quiz>

<Quiz
  qnum={12}
  total={20}
  question="某私有子網路沒有通往網際網路的路由，團隊為 SQS 建立了 Interface 端點，狀態顯示可用，EC2 上的程式卻連不上。測試發現：SQS 的預設網域名稱會解析出公有 IP；改用端點專屬的網域名稱，則解析出私有 IP，但連線逾時。程式只能使用預設網域名稱。應完成哪兩項設定？（選兩項）"
  options={[
    '在子網路的路由表加入指向該端點的路由',
    '在 EC2 的 Security Group 允許端點連入 443 埠',
    '在端點政策允許 EC2 的角色傳送訊息到佇列',
    '為 SQS 的 Interface 端點啟用私有 DNS 名稱',
    '在端點的 Security Group 允許 EC2 連入 443 埠',
  ]}
  answer={[3, 4]}>

**正解：D、E**

Interface 端點是子網路裡的網路介面，名稱解析與連線都要通才能使用。啟用**私有 DNS** 後，服務的預設網域名稱會解析到端點的私有 IP；**端點的 Security Group** 則要允許用戶端連入 443 埠，否則就會逾時。

- **路由表**：Gateway 端點是靠路由表運作；Interface 端點則有子網路內的私有 IP，VPC 的本機路由已經到得了。
- **EC2 的 Security Group**：連線由 EC2 發起，Security Group 會自動放行回應，不需要開放連入。
- **端點政策**：預設的端點政策已允許完整存取；被政策擋下時會收到拒絕存取的錯誤，而不是逾時。

官方文件：[AWS PrivateLink 概念](https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html)

</Quiz>

<Quiz
  qnum={13}
  total={20}
  question="帳號 A 的 EC2 要讀取帳號 B 的 S3 貯體。帳號 B 已建立一個角色，權限政策允許讀取該貯體，信任政策也允許帳號 A。EC2 上的程式以執行個體角色呼叫 sts:AssumeRole，要擔任帳號 B 的角色，卻收到 AccessDenied。要讓這次呼叫成功，應該調整哪一項？"
  options={[
    '帳號 A 執行個體角色的信任政策：允許帳號 B 的角色擔任',
    '帳號 B 目標角色的權限政策：允許執行 sts:AssumeRole',
    '帳號 A 執行個體角色的權限政策：允許擔任帳號 B 的角色',
    '帳號 B 貯體的貯體政策：允許帳號 A 的執行個體角色讀取',
  ]}
  answer={2}>

**正解：C**

跨帳號擔任角色需要**兩邊都允許**：目標角色的**信任政策**說明誰可以擔任它，呼叫端自己的 **IAM 政策**也要允許 `sts:AssumeRole`。帳號 B 已經信任帳號 A，缺的是執行個體角色這一邊的權限。

- **執行個體角色的信任政策**：它決定誰能擔任帳號 A 的執行個體角色，方向相反；這裡是執行個體角色要去擔任別的角色。
- **目標角色的權限政策**：它規定擔任成功之後能做什麼，對還沒擔任成功的呼叫端沒有作用。
- **貯體政策**：它控制誰能讀取貯體，而失敗的是更早的一步，也就是呼叫 STS 擔任角色。

官方文件：[教學：以 IAM 角色委派跨帳號存取](https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html)

</Quiz>

<Quiz
  qnum={14}
  total={20}
  question="某律師事務所的 S3 貯體已啟用版本控制。資安顧問提醒：具備 S3 完整權限的存取金鑰一旦外洩，攻擊者可以用它把所有舊版本永久刪除。事務所要求，只憑外洩的金鑰不能永久刪除任何版本；帳號擁有者則要能隨時刪除指定的版本。哪個做法最合適？"
  options={[
    '為貯體啟用 Block Public Access',
    '為貯體啟用 Object Lock 合規模式',
    '要求使用者登入主控台時通過 MFA',
    '為貯體的版本控制啟用 MFA Delete',
  ]}
  answer={3}>

**正解：D**

啟用 **MFA Delete** 後，永久刪除物件版本或變更版本控制狀態的請求，都必須附上**驗證裝置產生的代碼**。攻擊者只有金鑰時做不到，帳號擁有者有裝置，仍然可以刪除。這項設定只能由帳號的 Root 使用者啟用。

- **Block Public Access**：它擋下匿名的公開存取；攻擊者持有有效的金鑰，不屬於公開存取。
- **Object Lock 合規模式**：保留期限內，任何人都不能刪除受保護的版本，連帳號擁有者也不行。法規要求資料不可刪除時適合使用。
- **主控台登入 MFA**：存取金鑰直接呼叫 API，不會經過主控台登入，所以攻擊者不會被要求驗證。

官方文件：[設定 MFA Delete](https://docs.aws.amazon.com/AmazonS3/latest/userguide/MultiFactorAuthenticationDelete.html)、[S3 Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html)

</Quiz>

<Quiz
  qnum={15}
  total={20}
  question="某縣市環保局每 15 分鐘產生一份最新的空氣品質報告，以同一個檔名覆寫到 S3 貯體，資安規定貯體必須一直啟用 Block Public Access。公車站的海報印有下載用的 QR code，民眾掃描後不必登入就要能下載；海報每年只更換一次。民眾拿到的報告，最多可以比最新版晚 20 分鐘。哪個做法最合適？"
  options={[
    '為該檔案產生預簽章 URL，有效期限設為 15 分鐘',
    '建立可讀取該檔案的 IAM 角色，工作階段設為 15 分鐘',
    '以 CloudFront 提供該檔案，快取存留時間設為 15 分鐘',
    '在貯體政策允許讀取該檔案，條件限制在 15 分鐘內',
  ]}
  answer={2}>

**正解：C**

民眾從 **CloudFront** 的固定網址下載，海報上的 QR code 一整年都能使用。貯體維持私有，以 **來源存取控制（OAC）** 只允許這個散佈讀取。檔案在快取中存留 15 分鐘後，邊緣節點會再向貯體確認有沒有新版，所以落後不會超過 20 分鐘。

- **預簽章 URL**：期限一到連結就失效，印在海報上的 QR code 在 15 分鐘後便無法下載。讓登入的客戶限時下載自己的檔案時，適合使用它。
- **IAM 角色**：擔任角色要先通過身分驗證，而民眾只是掃描 QR code，不會登入。
- **貯體政策加時間條件**：民眾沒有 AWS 身分，政策只能對所有人開放，會被 Block Public Access 擋下。

官方文件：[限制只能經由 CloudFront 存取 S3 來源](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)、[管理內容在快取中的存留時間](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html)

</Quiz>

<Quiz
  qnum={16}
  total={20}
  question="開發者為報表程式建立了一個 IAM 角色，角色的 IAM 政策允許所有 S3 操作。依公司規定，角色也附加了一條權限邊界，內容是允許 s3:GetObject 與所有 DynamoDB 操作。沒有其他政策影響這個角色。程式用它上傳檔案到 S3，並查詢 DynamoDB 資料表，結果會如何？"
  options={[
    '可以上傳到 S3，也可以查詢 DynamoDB',
    '可以上傳到 S3，但不能查詢 DynamoDB',
    '不能上傳到 S3，但可以查詢 DynamoDB',
    '不能上傳到 S3，也不能查詢 DynamoDB',
  ]}
  answer={3}>

**正解：D**

實際權限是 IAM 政策與**權限邊界**的**交集**，兩邊都允許的動作才能執行。上傳檔案只有 IAM 政策允許，超出了邊界；查詢 DynamoDB 只有邊界允許，而邊界本身不授予權限。兩者都會被拒絕，這個角色只能讀取 S3 物件。

- **兩者都可以**：這是把 IAM 政策與邊界的內容相加。邊界是上限，不會增加權限。
- **只能上傳**：DynamoDB 的部分正確，但邊界對 S3 只允許 s3:GetObject，上傳超出上限，會被拒絕。
- **只能查詢**：S3 的部分正確，但 IAM 政策沒有允許 DynamoDB，寫在邊界裡並不等於授權。

官方文件：[IAM 實體的權限邊界](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)

</Quiz>

<Quiz
  qnum={17}
  total={20}
  question="一家 SaaS 公司以 AWS Organizations 管理 30 個成員帳號，各產品團隊在自己的帳號裡都有 AdministratorAccess。上個月有人把 Security Group 的 22 埠開放給所有來源，不到 5 分鐘就有主機遭到入侵。現有的規則都已清查完畢。公司要求這類規則日後一刻都不能生效，各團隊也同意把 Security Group 的變更交給資安部門辦理。哪個做法最合適？"
  options={[
    '以 EventBridge 規則比對 Security Group 的變更事件，觸發 Lambda 函式修正',
    '在 SCP 拒絕變更 Security Group，只放行一個指定的角色',
    '啟用 Security Hub CSPM 的安全標準，將發現項目送到 SNS 主題',
    '以 AWS Config 規則評估 Security Group，並設定自動修復動作',
  ]}
  answer={1}>

**正解：B**

符合 **SCP** 拒絕條件的請求，當下就會被拒絕，違規的規則沒有機會生效，成員帳號的管理員也無法突破。以條件排除資安部門的角色後，變更就由這個角色執行。這是**預防性控制**，適合連短暫違規都不能接受的情況。

- **EventBridge 加 Lambda**：事件在變更完成之後送出，Lambda 函式移除規則以前，22 埠已經開放了一段時間。
- **Security Hub CSPM 加 SNS**：它能列出不合規的 Security Group 並發出通知，但不會阻止變更，也不會移除規則。
- **AWS Config 自動修復**：它在變更完成之後評估，修復動作執行完以前，22 埠仍然是開放的。要持續檢查現有資源、又要保留各團隊的修改權限時，適合使用它。

官方文件：[服務控制政策（SCP）](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)、[SCP 的一般範例](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_examples_general.html)

</Quiz>

<Quiz
  qnum={18}
  total={20}
  question="某證券公司的交易網站由 ALB 提供 HTTPS 服務。主管機關規定，網站憑證必須由指定的外部憑證機構簽發，每次申請約需 5 個工作天。公司曾因忘記更換憑證而中斷服務，希望這次最晚從到期前 30 天起就會收到提醒，並盡量少維護自己寫的程式。哪個做法最合適？"
  options={[
    '將取得的憑證匯入 ACM 並綁定到 ALB，以 EventBridge 規則通知到期事件',
    '在 ACM 申請公有憑證並綁定到 ALB，以 DNS 的 CNAME 記錄驗證網域',
    '在 AWS Private CA 建立憑證機構，由 ACM 簽發憑證並綁定到 ALB',
    '將取得的憑證上傳到 IAM 並綁定到 ALB，以排程的 Lambda 函式檢查到期日',
  ]}
  answer={0}>

**正解：A**

憑證必須來自指定的機構，所以要**匯入 ACM**。ACM 不會替匯入的憑證續約，但預設從到期前 45 天起，每天送出一則**到期事件**到 EventBridge，早於公司要求的 30 天。拿到新憑證後，以同一個憑證 ARN 重新匯入，ALB 的設定不必更動。

- **ACM 公有憑證**：它可以自動續約，但由 Amazon 的憑證機構簽發，不是主管機關指定的機構。
- **AWS Private CA**：它適合公司內部的系統。簽發者是公司自己，不是指定的機構，客戶的瀏覽器預設也不信任。
- **IAM 伺服器憑證**：ALB 可以使用這種憑證，但檢查到期日與發出通知的程式要由公司自己寫、自己維護。

官方文件：[匯入憑證到 ACM](https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html)、[ACM 受管續約的適用條件](https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html)

</Quiz>

<Quiz
  qnum={19}
  total={20}
  question="產險公司的資安團隊要補上兩項持續偵測。第一，EC2 執行個體連線到已知的挖礦或惡意網域時要有警示。第二，S3 貯體、IAM 角色或 KMS 金鑰的政策允許組織以外的帳號存取時，也要有警示。團隊不想自行撰寫或維護偵測規則。應啟用哪兩項服務？（選兩項）"
  options={[
    'Amazon Inspector',
    'Amazon Macie',
    'IAM Access Analyzer',
    'Amazon GuardDuty',
    'AWS Config',
  ]}
  answer={[2, 3]}>

**正解：C、D**

**GuardDuty** 分析 VPC 流量、DNS 查詢與 CloudTrail 事件，以內建的威脅情報找出與挖礦或惡意網域的連線。**IAM Access Analyzer** 以組織為信任範圍，持續分析這些資源的政策，有外部帳號能存取時就產生發現項目。兩者啟用後都不必自己寫規則。

- **Amazon Inspector**：它掃描軟體漏洞與網路暴露情形，不分析執行個體連到哪些網域，也不檢查資源的政策。
- **Amazon Macie**：它找出 S3 裡的敏感資料，也能發現對外共用的貯體，但涵蓋不到 IAM 角色與 KMS 金鑰。
- **AWS Config**：它依規則評估設定。要判斷各類資源的政策是否開放給組織以外的帳號，團隊得自行挑選或撰寫規則。

官方文件：[Amazon GuardDuty 是什麼](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html)、[使用 IAM Access Analyzer](https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html)

</Quiz>

<Quiz
  qnum={20}
  total={20}
  question="某健身 App 的後端是一組 Lambda 函式，負責把訓練紀錄與照片存入 DynamoDB 與 S3，目前還沒有對外的入口。使用者要能以電子郵件註冊，或用 Google 帳號登入，登入後由 App 透過 HTTPS 呼叫後端。資安規定 App 不得取得任何 AWS 憑證，沒有登入的請求也不能觸發函式。應採取哪兩項做法？（選兩項）"
  options={[
    '建立 API Gateway API，以 Cognito 授權方驗證登入權杖',
    '建立 Cognito 身分池，以登入權杖換取臨時的 AWS 憑證',
    '建立 Cognito 使用者池，並加入 Google 作為外部身分提供者',
    '建立 Lambda 函式，為登入的使用者產生 S3 預簽章 URL',
    '啟用 IAM Identity Center，以權限集指派 S3 與 DynamoDB 權限',
  ]}
  answer={[0, 2]}>

**正解：A、C**

**使用者池**負責電子郵件註冊與 Google 登入，並在登入後發給權杖。App 呼叫 API 時附上權杖，API Gateway 的 **Cognito 授權方**會先驗證，沒有有效權杖的請求不會觸發函式。函式以自己的執行角色存取 DynamoDB 與 S3，App 不必持有 AWS 憑證。

- **Cognito 身分池**：它會把臨時的 AWS 憑證發給 App，違反資安規定。由 App 直接存取 S3 或 DynamoDB 時，適合使用它。
- **S3 預簽章 URL**：它只處理照片的上傳與下載，App 仍然沒有入口可以呼叫後端，訓練紀錄也無法存取。
- **IAM Identity Center**：它管理員工如何登入 AWS 帳號與企業應用程式，不是給自行註冊的 App 使用者使用。

官方文件：[以 Cognito 使用者池授權 REST API](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-integrate-with-cognito.html)、[Cognito 使用者池](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools.html)

</Quiz>

:::note
正式上線後，這個領域的題庫會持續擴充。建議搭配各主題頁的「動手做」一起練，效果最好。
:::
