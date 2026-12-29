---
sidebar_position: 7
title: Domain 2 練習題
---

# Domain 2 原創練習題（仿官方考題風格）

先自己點選答案，再按「**顯示答案與解析**」。本頁對齊 DVA-C03 官方題型：**情境式題幹、開發者的安全視角**，考的是**身分與存取、加密與機密管理、簽署與臨時憑證**這些開發細節與取捨（IAM 角色與 instance profile、AssumeRole 與信任政策方向、最小權限、Cognito User Pool 與 Identity Pool、JWT 權杖、KMS 信封加密與 GenerateDataKey、Secrets Manager 自動輪替與 Parameter Store、SigV4 與 presigned URL）。選項皆為合理的 AWS 做法（誘答選項不會明顯錯誤），部分題用「**最符合最小權限／最符合最佳實務／最安全**」等**限定詞**逼你比較。包含**單選**與**複選**（Choose TWO）兩種題型。題目為**原創**內容（非真實考題）。

<QuizProgress />

<Quiz
  qnum={1}
  total={22}
  question="一位擁有 AdministratorAccess 的開發者，用 AWS CLI 建立了 IAM 角色 image-worker。它的信任政策允許 ec2.amazonaws.com，權限政策允許讀取 S3。接著執行 associate-iam-instance-profile，要把 image-worker 附加到執行中的 EC2 執行個體，卻收到 InvalidParameterValue，訊息指出這個名稱無效。執行個體上沒有任何 AWS 憑證，公司也不允許存放長期金鑰。怎麼做可以讓執行個體上的程式取得這個角色的權限？"
  options={[
    '在執行個體的 AWS 設定檔中，以 role_arn 指定該角色',
    '建立執行個體設定檔，加入該角色，再附加到執行個體',
    '停止執行個體，再執行一次相同的指令，然後重新啟動',
    '授予開發者該角色的 iam:PassRole 權限，再執行一次指令',
  ]}
  answer={1}>

**正解：B**

EC2 附加的是**執行個體設定檔（instance profile）**，它是裝載角色的容器，指令要的是它的名稱，不是角色的名稱。在主控台為 EC2 建立角色時，會自動建立同名的執行個體設定檔；用 CLI、API 或 CloudFormation 建立角色時，要另外建立並加入角色。附加後，SDK 會自動取得並更新臨時憑證。

- **role_arn 設定**：以 role_arn 扮演角色時，要先有一組憑證來呼叫 AssumeRole，而這台執行個體上沒有任何憑證。
- **停止後再附加**：執行中的執行個體也能附加；停止之後名稱仍然無效，因為這個名稱的執行個體設定檔並不存在。
- **iam:PassRole**：AdministratorAccess 已經包含這項權限；錯誤訊息指出的是名稱無效，不是存取遭拒。

官方文件：[使用執行個體設定檔](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html)、[Amazon EC2 的 IAM 角色](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html)

</Quiz>

<Quiz
  qnum={2}
  total={22}
  question="帳號 A 的 Lambda 函式要把報表寫入帳號 B 的 S3 貯體。函式先以執行角色 exporter 呼叫 AssumeRole，取得帳號 B 角色 report-writer 的臨時憑證，再用這組憑證呼叫 PutObject。AssumeRole 成功，PutObject 卻回傳 AccessDenied。exporter 的政策允許扮演 report-writer，也允許對該貯體執行 s3:PutObject。report-writer 的權限政策只允許 s3:ListBucket，貯體沒有設定貯體政策。應該如何修正？"
  options={[
    '在呼叫 AssumeRole 時，傳入允許寫入的工作階段政策',
    '在 report-writer 的信任政策中，加入 exporter',
    '在該貯體的貯體政策中，允許 exporter 寫入',
    '為 report-writer 的權限政策補上該貯體的寫入權限',
  ]}
  answer={3}>

**正解：D**

扮演角色後，請求使用的是**目標角色的權限**，原本執行角色的權限不再列入判斷。所以 exporter 雖然有 `s3:PutObject`，仍要在 report-writer 的**權限政策**允許寫入。信任政策決定誰能扮演角色，權限政策決定扮演之後能做什麼。

- **工作階段政策**：它只能縮小角色原有的權限，不能增加；report-writer 本身沒有寫入權限。
- **信任政策**：AssumeRole 已經成功，代表信任關係沒有問題；信任政策不決定扮演之後能做什麼。
- **貯體政策**：寫入時的主體是 report-writer 的工作階段，不是 exporter，這項授權不會生效。如果函式直接以 exporter 寫入，缺少的就是這項設定。

官方文件：[IAM 的跨帳號資源存取](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html)、[IAM 中的政策與許可（含工作階段政策）](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html)

</Quiz>

<Quiz
  qnum={3}
  total={22}
  question="貨運公司的 DynamoDB 資料表 Shipments 存有收件人的姓名與電話。它有兩個 GSI：by-driver 只投影配送狀態與區域，by-phone 投影所有屬性。外包車隊使用的 Lambda 函式只會對 by-driver 執行 Query，稽核要求它的執行角色不能有任何途徑讀到收件人資料。政策的 Action 只有 dynamodb:Query，Resource 應該如何設定？"
  options={[
    '以 index/* 列出資料表的所有索引',
    '只列出 Shipments 資料表的 ARN',
    '只列出 by-driver 索引的 ARN',
    '列出資料表與 by-driver 索引的 ARN',
  ]}
  answer={2}>

**正解：C**

DynamoDB 的索引有自己的 ARN。對 GSI 執行 Query 時，IAM 檢查的是**索引的 ARN**，所以只授權 by-driver，函式就能運作。GSI 的查詢只能傳回**投影到索引的屬性**，不能回資料表讀取其他屬性，因此角色讀不到姓名與電話。

- **所有索引**：萬用字元也包含 by-phone，它投影了所有屬性，角色可以從中讀到收件人資料。
- **只有資料表**：查詢 GSI 時檢查的是索引的 ARN，函式會收到 AccessDenied；角色反而能直接查詢存有姓名與電話的資料表。
- **資料表與索引**：函式可以運作，但角色也能直接對資料表執行 Query，讀到收件人的姓名與電話。

官方文件：[DynamoDB 的次要索引](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html)

</Quiz>

<Quiz
  qnum={4}
  total={22}
  question="健身房的 App 以 Cognito 使用者池管理會員。新會員以電子郵件註冊，輸入信中的驗證碼後帳號就會啟用。系統要在帳號啟用時立即於 DynamoDB 建立點數紀錄，有些會員幾天後才第一次登入。沒有完成驗證的註冊不應留下任何紀錄。寫入紀錄的 Lambda 函式應該接到使用者池的哪個觸發程序？"
  options={[
    'Post confirmation',
    'Pre token generation',
    'Pre sign-up',
    'Post authentication',
  ]}
  answer={0}>

**正解：A**

**Post confirmation** 在使用者完成帳號確認後執行，不必等到登入，所以輸入驗證碼後就會立即建立點數紀錄，沒有完成確認的註冊則不會觸發。使用者以驗證碼重設密碼後，它也會執行，因此函式可以檢查 `triggerSource`，避免重複建立紀錄。

- **Pre token generation**：它在核發權杖之前執行，也就是登入或更新權杖的時候；帳號啟用後尚未登入的會員不會有紀錄。
- **Pre sign-up**：它在使用者送出註冊時執行，這時還沒有輸入驗證碼，沒有完成驗證的註冊也會留下紀錄。
- **Post authentication**：它在登入成功後執行；幾天後登入的會員，要到登入時才會有點數紀錄，不是在帳號啟用時。

官方文件：[Post confirmation Lambda 觸發程序](https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-lambda-post-confirmation.html)、[以 Lambda 觸發程序自訂使用者池工作流程](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html)

</Quiz>

<Quiz
  qnum={5}
  total={22}
  question="某記帳 App 有 200,000 名使用者，以 Cognito 使用者池登入，再由身分池換取臨時憑證，直接讀取 DynamoDB 資料表。資料表的分區鍵是使用者池權杖中的 sub 宣告，由既有的後端寫入，不能更改。每位使用者只能讀取自己的項目。哪個做法最合適？"
  options={[
    '沿用身分池的預設設定，以 LeadingKeys 比對 ${cognito-identity.amazonaws.com:sub}',
    '以 dynamodb:Attributes 條件限制角色能讀取的屬性，並將 sub 加入允許清單',
    '在身分池設定規則型角色對應，依 sub 指派 LeadingKeys 為該值的專屬角色',
    '在身分池將 sub 對應為主體標籤，以 LeadingKeys 比對 ${aws:PrincipalTag/sub}',
  ]}
  answer={3}>

**正解：D**

身分池的**存取控制屬性（attributes for access control）** 可以把使用者池權杖中的宣告對應為**主體標籤**。政策再以 `dynamodb:LeadingKeys` 比對 `${aws:PrincipalTag/sub}`，200,000 名使用者共用一個角色，也只能讀到自己的項目。名稱相近的 `${cognito-identity.amazonaws.com:sub}` 是身分池的 identity ID，不是使用者池的 sub。

- **identity ID 變數**：這個變數是使用者在身分池中的 identity ID，與使用者池的 sub 是不同的值，比對不到分區鍵。如果資料表以 identity ID 作為分區鍵，就可以這樣寫。
- **dynamodb:Attributes**：它限制能讀取哪些屬性，不限制能讀取哪些項目，使用者仍然讀得到別人的項目。
- **規則型角色對應**：每個身分提供者最多只能設定 25 條規則，無法為 200,000 名使用者各自指派角色。

官方文件：[身分池的 IAM 角色](https://docs.aws.amazon.com/cognito/latest/developerguide/iam-roles.html)、[身分池的角色型存取控制](https://docs.aws.amazon.com/cognito/latest/developerguide/role-based-access-control.html)

</Quiz>

<Quiz
  qnum={6}
  total={22}
  question="線上課程網站的前端以 Cognito 使用者池登入，再呼叫 API Gateway REST API。API 使用 Cognito 使用者池授權方，方法沒有設定 OAuth 範圍。後端 Lambda 函式要直接從授權方傳入的宣告讀取學員的 email 與自訂屬性 custom:plan，不另外呼叫 Cognito。使用者池使用預設的權杖內容，沒有自訂權杖的觸發程序。前端應該在 Authorization 標頭帶哪一種權杖？"
  options={[
    '使用者池的 ID 權杖',
    '身分池的工作階段權杖',
    '使用者池的更新權杖',
    '使用者池的存取權杖',
  ]}
  answer={0}>

**正解：A**

**ID 權杖（ID token）** 帶有使用者的身分宣告，例如 email 與自訂屬性。REST API 的 Cognito 授權方驗證後，會把宣告放在 `requestContext.authorizer.claims` 傳給函式。方法沒有設定 OAuth 範圍時，授權方也會把收到的權杖當成 ID 權杖驗證。

- **工作階段權杖**：它是 AWS 臨時憑證的一部分，用於以 IAM 授權的簽署請求，使用者池授權方不接受它。
- **更新權杖**：它用來向使用者池換取新的權杖；授權方無法驗證它，函式也讀不到使用者的宣告。
- **存取權杖**：它預設帶有使用者名稱、群組與範圍等授權資訊，沒有 email 與 custom:plan。方法若設定了 OAuth 範圍，就必須改帶存取權杖。

官方文件：[以 Cognito 使用者池控制 REST API 的存取](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-integrate-with-cognito.html)、[使用者池的權杖](https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-tokens-with-identity-providers.html)

</Quiz>

<Quiz
  qnum={7}
  total={22}
  question="醫學中心的伺服器每晚要把約 300 個影像檔上傳到 S3，每個約 4 GB。法規要求檔案在傳輸途中與儲存時都要加密，並由 AWS KMS 的客戶託管金鑰控制誰能解密。三套由廠商維護的判讀系統會以一般的 GetObject 請求讀取這些檔案，它們的程式無法修改。哪個做法最合適？"
  options={[
    '對每個檔案呼叫 GenerateDataKey，上傳到 S3 時以 SSE-C 標頭帶入該資料金鑰',
    '以該金鑰呼叫 GenerateDataKey，在本機加密檔案，並一併上傳加密的資料金鑰',
    '對每個檔案呼叫 KMS 的 Encrypt 並指定該金鑰，再上傳傳回的密文',
    '將貯體的預設加密設為 SSE-KMS 並指定該金鑰，再以 HTTPS 將檔案上傳到貯體',
  ]}
  answer={3}>

**正解：D**

法規要求的是**傳輸途中與儲存時**的加密：HTTPS 保護傳輸，**SSE-KMS** 則由 S3 在寫入時加密、讀取時解密。判讀系統以一般的 `GetObject` 就能取得原始檔案，不必修改程式。讀取者還要有這把客戶託管金鑰的 `kms:Decrypt` 權限，所以仍由金鑰控制誰能解密。

- **SSE-C**：以 SSE-C 加密的物件，每次 `GetObject` 都要在標頭帶入金鑰，但判讀系統的程式無法修改。另外，新貯體自 2026 年 4 月起預設停用 SSE-C。
- **用戶端加密**：`GetObject` 傳回的會是密文，判讀系統要自行解開資料金鑰，再解密檔案，但它們的程式無法修改。用戶端加密適合檔案離開伺服器前就必須加密的情況。
- **KMS Encrypt**：`Encrypt` 一次最多加密 4,096 個位元組，無法處理 4 GB 的檔案。

官方文件：[使用 AWS KMS 金鑰的伺服器端加密（SSE-KMS）](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html)、[設定 S3 貯體的預設加密](https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-encryption.html)

</Quiz>

<Quiz
  qnum={8}
  total={22}
  question="某醫療影像平台在診所開通時，由註冊服務為該診所準備一把專用的資料金鑰，當場用它在本機加密診所的合約檔，再把金鑰與診所資料一起存進 DynamoDB。幾週後，上傳服務要用同一把資料金鑰，在本機加密該診所的影像檔。註冊服務的 IAM 角色沒有解密權限，DynamoDB 中也不能存放明文金鑰。哪兩個做法符合這些要求？（選兩項）"
  options={[
    '註冊服務呼叫 GenerateDataKeyWithoutPlaintext，並儲存傳回的金鑰',
    '上傳服務呼叫 GenerateDataKey，再以明文金鑰加密影像檔',
    '上傳服務對儲存的金鑰呼叫 Decrypt，再於本機加密影像檔',
    '註冊服務呼叫 GenerateDataKey，並只儲存已加密的那一份金鑰',
    '上傳服務對儲存的金鑰呼叫 ReEncrypt，再於本機加密影像檔',
  ]}
  answer={[2, 3]}>

**正解：C、D**

**GenerateDataKey** 會同時傳回明文與加密的資料金鑰：註冊服務用明文金鑰加密合約檔，用完就從記憶體清除，只把已加密的那一份存進 DynamoDB。上傳服務之後對這份金鑰呼叫 **Decrypt**，取得同一把明文金鑰，再於本機加密影像檔。

- **GenerateDataKeyWithoutPlaintext**：它只傳回加密的金鑰。註冊服務沒有解密權限，拿不到明文金鑰，就無法當場加密合約檔。
- **上傳服務用 GenerateDataKey**：這會產生另一把新的資料金鑰，影像檔就不是用開通時準備的專用金鑰加密。
- **ReEncrypt**：它在 KMS 內解密後重新加密，只傳回新的密文，上傳服務拿不到能在本機加密的明文金鑰。

官方文件：[GenerateDataKey API 參考](https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKey.html)、[Decrypt API 參考](https://docs.aws.amazon.com/kms/latest/APIReference/API_Decrypt.html)

</Quiz>

<Quiz
  qnum={9}
  total={22}
  question="合作商店的收銀機沒有 AWS 帳號，也無法連線到 AWS。每筆交易的 16 位數卡號要先在收銀機上加密，再寫入檔案，每晚交給支付公司。支付公司要求只有自己的 Lambda 函式能解開卡號，而且解密用的金鑰不得以明文離開 AWS KMS。支付公司應該怎麼做？"
  options={[
    '建立用途為 ENCRYPT_DECRYPT 的 RSA KMS 金鑰，並提供公開金鑰給商店',
    '建立用途為 SIGN_VERIFY 的 RSA KMS 金鑰，並提供公開金鑰給商店',
    '建立用於 HMAC 的 KMS 金鑰，並在金鑰政策中允許商店使用這把金鑰',
    '建立對稱加密的 KMS 金鑰，並在金鑰政策中允許商店使用這把金鑰',
  ]}
  answer={0}>

**正解：A**

非對稱 KMS 金鑰的**公開金鑰**可以下載到 AWS 以外使用，收銀機不必呼叫 KMS 就能加密卡號。**私密金鑰**不會以明文離開 KMS，只有獲得 kms:Decrypt 權限的函式能解開。卡號只有 16 個字元，遠小於 RSA 2048 金鑰以 OAEP SHA-256 加密時的 190 位元組上限。

- **SIGN_VERIFY 用途**：這種金鑰的公開金鑰是用來驗證支付公司產生的簽章；KMS 不會用它解密，所以無法用來保護卡號。
- **HMAC 金鑰**：它產生的驗證碼能確認內容沒有被更動，但不會加密卡號；而且使用時必須連線到 KMS，收銀機做不到。
- **對稱加密金鑰**：使用它必須呼叫 KMS，而收銀機沒有 AWS 帳號，也連不到 AWS。

官方文件：[非對稱 KMS 金鑰](https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html)、[GetPublicKey API 參考](https://docs.aws.amazon.com/kms/latest/APIReference/API_GetPublicKey.html)

</Quiz>

<Quiz
  qnum={10}
  total={22}
  question="安全團隊修改了一把客戶託管金鑰的金鑰政策：刪除主控台預設加入、允許帳號根主體（arn:aws:iam::111122223333:root）的陳述式，只留下 KeyAdmin 角色可以管理金鑰，以及 ReportRole 角色可以執行 kms:Decrypt。ReportRole 的 IAM 政策沒有任何 KMS 權限；同帳號的 BatchRole 則有 IAM 政策，允許對這把金鑰執行 kms:Decrypt。金鑰沒有任何授權（grant），也沒有其他政策限制這兩個角色。兩個角色以這把金鑰呼叫 Decrypt 時，結果是什麼？"
  options={[
    'ReportRole 與 BatchRole 都能解密',
    'BatchRole 能解密，ReportRole 遭到拒絕',
    'ReportRole 能解密，BatchRole 遭到拒絕',
    'ReportRole 與 BatchRole 都遭到拒絕',
  ]}
  answer={2}>

**正解：C**

KMS 金鑰的存取權以**金鑰政策**為準。允許帳號根主體的陳述式，作用是讓帳號內的 IAM 政策也能授權；刪除之後，BatchRole 的 IAM 政策就沒有效果。ReportRole 由金鑰政策**直接允許**，在同一個帳號內不需要再有 IAM 政策。

- **兩個角色都能解密**：BatchRole 只有 IAM 政策的允許，而金鑰政策已經不讓帳號以 IAM 政策授權，所以它會遭到拒絕。
- **只有 BatchRole 能解密**：這是金鑰政策保留根主體陳述式、又沒有列出 ReportRole 時的結果，與題目的設定相反。
- **兩個角色都遭到拒絕**：ReportRole 已由金鑰政策直接允許；在同一個帳號內，不必同時有 IAM 政策的允許。

官方文件：[AWS KMS 的金鑰政策](https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html)、[預設金鑰政策](https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-default.html)

</Quiz>

<Quiz
  qnum={11}
  total={22}
  question="某模擬運算程式在啟動時從 Secrets Manager 讀取一次資料庫帳號密碼，之後最長連續執行 10 天，每小時都用這組帳號密碼重新登入資料庫。程式由廠商提供，無法修改，而且隨時可能啟動。公司規定 Secrets Manager 中的機密至少每 30 天要自動輪替一次，輪替也不能讓執行中的程式登入失敗。要如何設定輪替？"
  options={[
    '交替使用者策略，每 7 天輪替一次',
    '交替使用者策略，每 30 天輪替一次',
    '單一使用者策略，每 7 天輪替一次',
    '單一使用者策略，每 30 天輪替一次',
  ]}
  answer={1}>

**正解：B**

**交替使用者策略**準備兩個資料庫使用者，每次輪替只更改當時不在機密中的那一個，再把機密換成它。程式啟動時讀到的帳號密碼，在下一次輪替後仍然有效，到再下一次輪替時會被更改，所以**至少能用滿一個輪替間隔**。間隔為 30 天時，10 天內最多遇到一次輪替，登入不會失敗。

- **交替使用者，每 7 天**：10 天內可能遇到兩次輪替，第二次會更改程式正在使用的那個使用者，登入就會失敗。
- **單一使用者，每 7 天**：每次輪替都更改同一個使用者的密碼；程式執行滿 10 天時至少會遇到一次，啟動時讀到的密碼就會失效。
- **單一使用者，每 30 天**：輪替仍可能落在程式執行期間；密碼一更改，程式啟動時讀到的密碼就無法登入。

官方文件：[Lambda 函式的輪替策略](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets_strategies.html)、[Secrets Manager 的輪替排程](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html)

</Quiz>

<Quiz
  qnum={12}
  total={22}
  question="維運人員的 IAM 政策由總公司管理，團隊不能修改；它允許讀取帳號內所有 Parameter Store 參數，但沒有任何 KMS 權限。團隊要把一支 Lambda 函式的資料庫密碼、功能開關與逾時秒數放進 Parameter Store。維運人員排除問題時要看得到功能開關與逾時秒數，但不得看到密碼；函式則要能讀取全部設定。哪兩個做法符合要求？（選兩項）"
  options={[
    '密碼存成 SecureString，以預設的 AWS 託管金鑰 aws/ssm 加密',
    '密碼存成 SecureString，以只授權函式角色的客戶託管金鑰加密',
    '其他設定存成 SecureString，以只授權函式角色的客戶託管金鑰加密',
    '密碼存成 String，並與功能開關等設定放在不同的路徑階層',
    '功能開關與逾時秒數存成 String，並以路徑階層命名',
  ]}
  answer={[1, 4]}>

**正解：B、E**

要看到 **SecureString** 的值，除了參數的讀取權限，還需要加密金鑰的解密權限。以**客戶託管金鑰**加密密碼，並只授權函式的角色，維運人員就算能讀取參數，也解不開密碼。功能開關與逾時秒數不是機密，存成 String 後，有讀取權限的人就能看到。

- **aws/ssm 金鑰**：這把金鑰的金鑰政策允許帳號內有權使用 Parameter Store 的主體透過這項服務解密，維運人員不需要另外的 KMS 權限就看得到密碼。
- **其他設定存成 SecureString**：維運人員沒有這把金鑰的解密權限，排除問題時就看不到功能開關與逾時秒數。
- **密碼存成 String**：維運人員的政策允許讀取帳號內所有參數，換到別的路徑仍然看得到密碼，而這份政策不能修改。

官方文件：[Parameter Store 如何授權讀取參數](https://docs.aws.amazon.com/systems-manager/latest/userguide/ps-retrieval-authorization.html)、[限制存取 Parameter Store 參數](https://docs.aws.amazon.com/systems-manager/latest/userguide/ps-restrict-parameter-access.html)

</Quiz>

<Quiz
  qnum={13}
  total={22}
  question="某叫車服務的 Lambda 函式在初始化階段從 Secrets Manager 讀取資料庫密碼，之後一直使用快取的值。密碼每天凌晨自動輪替，舊密碼在輪替當下就失效；既有的執行環境因此無法建立新的資料庫連線，訂單持續失敗，直到環境被回收。團隊要求輪替後的第一筆訂單就能成功，平時讀取機密的次數也不能增加。哪個做法最合適？"
  options={[
    '以 EventBridge 規則接收輪替成功事件，並更新函式組態',
    '登入失敗時重新讀取機密並更新快取，再重試連線',
    '以 Parameters and Secrets 擴充功能讀取，TTL 設為 5 分鐘',
    '將讀取機密的程式移到處理常式內，每次叫用都執行',
  ]}
  answer={1}>

**正解：B**

把**登入失敗**當作快取過期的訊號：平時直接使用快取，資料庫拒絕舊密碼時再重新讀取機密、更新快取並**重試連線**。每個執行環境在輪替後只多讀取一次，第一筆訂單在同一次叫用中就能完成。

- **以事件更新函式組態**：更新組態會換上新的執行環境，但事件送達與更新都需要時間，這段期間的訂單仍會失敗。
- **擴充功能與 TTL**：輪替後，擴充功能在 TTL 到期前仍會傳回舊密碼，最多有 5 分鐘的訂單會失敗。
- **每次叫用都讀取**：讀取次數會隨叫用次數增加，違反平時次數不能增加的要求。

官方文件：[從 Secrets Manager 取得機密](https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html)、[Lambda 函式的輪替策略](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets_strategies.html)

</Quiz>

<Quiz
  qnum={14}
  total={22}
  question="開發者在筆電的虛擬機中測試一支程式，程式沒有使用 AWS SDK，而是自行以 SigV4 簽署送往 DynamoDB 的請求。筆電休眠一夜後，虛擬機送出的請求全部遭到拒絕，錯誤訊息包含 Signature expired。開發者換發了新的臨時憑證，問題依舊；同一支程式以同一組新憑證直接在筆電上執行，則一切正常。要如何解決？"
  options={[
    '在請求標頭中，加入臨時憑證的工作階段權杖',
    '以較長的工作階段時間，重新換發一組臨時憑證',
    '將簽署範圍中的 Region，改成資料表所在的 Region',
    '校正虛擬機的系統時間，再重新簽署並送出請求',
  ]}
  answer={3}>

**正解：D**

SigV4 簽章包含簽署時的**時間戳記**，AWS 只接受在一定時間內送達的請求，通常約為 5 分鐘。虛擬機在筆電休眠時暫停，恢復後**系統時鐘落後**，剛簽好的請求看起來已經過期；校正時間後就能恢復正常。

- **工作階段權杖**：同一支程式以同一組憑證在筆電上執行正常，表示權杖已經正確帶上。
- **延長工作階段時間**：憑證剛換發，在筆電上也能使用；錯誤指的是簽章的時間，不是憑證的到期時間。
- **簽署的 Region**：如果 Region 不正確，同一支程式在筆電上執行也會失敗。

官方文件：[API 請求的 AWS Signature Version 4](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html)

</Quiz>

<Quiz
  qnum={15}
  total={22}
  question="09:00，會計系統的後端取得一組 IAM 角色的臨時憑證，工作階段為 3 小時。10:00，後端用這組憑證為一份私有報表產生 S3 預簽章 URL，有效時間設為 4 小時，再以電子郵件寄給客戶。當天角色的權限、貯體政策與報表都沒有變更。客戶最晚要在幾點以前開始下載？"
  options={[
    '11:00',
    '12:00',
    '13:00',
    '14:00',
  ]}
  answer={1}>

**正解：B**

以臨時憑證簽署的預簽章 URL，會在**網址設定的期限**與**憑證到期**兩者中較早的時間失效。憑證的到期時間是 09:00 + 3 小時 = 12:00，網址設定的期限是 10:00 + 4 小時 = 14:00，所以客戶要在 12:00 以前開始下載。

- **11:00**：這是從 10:00 起算 AWS CLI 預設的 1 小時有效時間，但後端設定的是 4 小時。
- **13:00**：這是從產生網址的 10:00 起算 3 小時，但工作階段從取得憑證的 09:00 就開始計時。
- **14:00**：這是只看網址設定的 4 小時，沒有考慮簽署用的憑證在 12:00 就到期。

官方文件：[使用預簽章 URL 下載與上傳物件](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)

</Quiz>

<Quiz
  qnum={16}
  total={22}
  question="某影片後製公司的桌面程式直接把素材上傳到 S3，單次作業最長 5 小時。使用者以公司自建、不支援 OIDC 的帳號系統登入後，程式向 ECS 上的後端索取臨時憑證；後端以任務角色呼叫 AssumeRole，扮演只能上傳素材的 UploadRole。開發者把 DurationSeconds 設為 5 小時，AssumeRole 呼叫就失敗。哪個做法能讓整個作業順利完成？"
  options={[
    '改由程式以登入權杖呼叫 AssumeRoleWithWebIdentity',
    '改由後端以任務角色的憑證呼叫 GetSessionToken',
    '將 UploadRole 的工作階段時間上限調到最高',
    '由程式在憑證到期前，向後端換發下一組憑證',
  ]}
  answer={3}>

**正解：D**

後端以任務角色的憑證再扮演 UploadRole，屬於**角色鏈結（role chaining）**，工作階段最長 **1 小時**，要求更長的時間就會失敗。程式每次取得 1 小時以內的憑證，並在到期前換發；分段上傳的後續分段可以用新憑證簽署，作業不必重來。

- **AssumeRoleWithWebIdentity**：這需要 OIDC 身分提供者簽發的權杖，而公司的帳號系統不支援 OIDC。
- **GetSessionToken**：以 AssumeRole 取得的角色憑證不能呼叫這個 API，而後端只有任務角色的憑證。
- **調高工作階段時間上限**：這個上限不適用於角色鏈結；後端以任務角色扮演 UploadRole，不論上限設多高，工作階段最長仍是 1 小時。

官方文件：[AssumeRole API 參考](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html)、[比較 AWS STS 憑證](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_sts-comparison.html)

</Quiz>

<Quiz
  qnum={17}
  total={22}
  question="開發者以 IAM Identity Center 登入後，在本機執行訂單函式的程式，測試都能通過；部署到 Lambda 後，卻常因執行角色缺少權限而失敗，因為開發者的權限比執行角色大得多。執行角色的政策幾乎每週都會調整，本機測試的權限要隨時與它一致。團隊希望在本機執行程式時就能發現缺少的權限，而且不修改程式碼。哪個做法最合適？"
  options={[
    '依執行角色的政策建立一個權限集，並由開發者以它登入',
    '改以 sam local invoke，在本機的容器中執行這支函式',
    '在本機設定檔以 role_arn 指定執行角色，並允許開發者扮演它',
    '以 IAM Policy Simulator，逐一模擬執行角色的各個動作',
  ]}
  answer={2}>

**正解：C**

設定檔中的 **role_arn** 會讓 SDK 與 CLI 先以開發者的登入憑證呼叫 AssumeRole，再用**執行角色的臨時憑證**執行程式。本機測試與 Lambda 使用同一個角色，政策調整後兩邊都會跟著改變，程式碼不必修改。

- **另建權限集**：權限集只是當時政策的複本；執行角色幾乎每週調整，兩邊很快就不一致。
- **sam local invoke**：SAM CLI 會把開發者目前的憑證交給容器，權限仍然比執行角色大，缺少的權限不會被發現。
- **IAM Policy Simulator**：它不會執行程式，只評估選取的動作；沒有選到的呼叫缺少權限時，不會被發現。

官方文件：[AWS CLI 的具名設定檔](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-profiles.html)、[AWS SDK 與工具的驗證與存取](https://docs.aws.amazon.com/sdkref/latest/guide/access.html)

</Quiz>

<Quiz
  qnum={18}
  total={22}
  question="報表程式使用的 IAM 角色套用了權限邊界。角色的身分政策允許 S3 與 SQS 的所有動作，以及 dynamodb:Query；權限邊界允許 s3:GetObject、s3:PutObject、DynamoDB 的所有動作，以及 lambda:InvokeFunction。兩份政策都適用於所有資源，也沒有其他政策影響這個角色。程式以這個角色執行時，哪兩個呼叫會成功？（選兩項）"
  options={[
    '對 DynamoDB 資料表呼叫 Query',
    '對 S3 貯體呼叫 DeleteObject',
    '對 SQS 佇列呼叫 SendMessage',
    '對 S3 貯體呼叫 PutObject',
    '對 Lambda 函式呼叫 Invoke',
  ]}
  answer={[0, 3]}>

**正解：A、D**

有效權限是身分政策與**權限邊界**的**交集**。PutObject 在身分政策允許的 S3 動作之內，也列在邊界中；Query 列在身分政策中，也在邊界允許的 DynamoDB 動作之內。其他呼叫都只有其中一邊允許。

- **S3 DeleteObject**：身分政策允許所有 S3 動作，但權限邊界只列出 GetObject 與 PutObject。
- **SQS SendMessage**：身分政策允許所有 SQS 動作，但權限邊界沒有包含任何 SQS 動作。
- **Lambda Invoke**：權限邊界只設定上限，不會授予權限；身分政策並沒有允許 lambda:InvokeFunction。

官方文件：[IAM 實體的權限邊界](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)、[政策評估邏輯](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)

</Quiz>

<Quiz
  qnum={19}
  total={22}
  question="某新創公司提供雲端費用分析服務：客戶在自己的 AWS 帳號建立角色並信任這家公司的帳號，服務的後端再以 AssumeRole 讀取帳單資料。稽核發現，支援工程師用自己的 IAM 角色也能扮演客戶的角色。服務呼叫 AssumeRole 時使用的參數都存在一張客戶設定表，工程師處理客訴時要查詢這張表，這項權限必須保留。修正之後，工程師的角色即使有 sts:AssumeRole 權限，也不能再扮演客戶的角色。這家公司應該採取哪個做法？"
  options={[
    '由服務為每個客戶產生不同的 ExternalId，請客戶在信任政策中要求這個值',
    '由客戶在註冊時自行填寫 ExternalId，並在自己的信任政策中要求這個值',
    '由服務公布後端角色的 ARN，請客戶在信任政策中改為只信任這個角色',
    '由服務產生一個所有客戶共用的 ExternalId，請客戶在信任政策中要求這個值',
  ]}
  answer={2}>

**正解：C**

信任政策的 Principal 是**整個帳號**時，這個帳號中有 `sts:AssumeRole` 權限的主體都能扮演該角色。改為只信任**後端角色的 ARN** 後，其他主體的請求會被客戶的信任政策拒絕，不論它們在公司帳號中有什麼 IAM 權限。

- **每個客戶不同的 ExternalId**：這個值是 AssumeRole 的參數，會存在工程師查得到的客戶設定表，工程師帶入後仍能扮演角色。它防的是外人透過這項服務讀取別家客戶的資料。
- **客戶自行填寫 ExternalId**：服務呼叫時要帶入客戶填寫的值，所以它也存在客戶設定表，工程師查得到並能使用。
- **共用的 ExternalId**：工程師從客戶設定表查到這一個值，就能扮演所有客戶的角色。

官方文件：[AWS JSON 政策元素：Principal](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html)、[第三方存取 AWS 帳號與外部 ID](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html)

</Quiz>

<Quiz
  qnum={20}
  total={22}
  question="平台團隊為訂單函式準備了執行角色：信任政策只允許 Lambda 扮演，權限只能讀取訂單資料表。開發者的 IAM 政策允許 lambda:CreateFunction，但指定這個角色建立函式時遭到拒絕。平台團隊要求開發者只能把這個角色指派給 Lambda 函式，不能指派其他角色，也不能直接扮演它。應該為開發者加上哪個權限？"
  options={[
    '允許對這個角色執行 iam:PassRole，並限定傳遞給 Lambda',
    '允許對所有角色執行 iam:PassRole，並限定傳遞給 Lambda',
    '允許對這個角色執行 iam:GetRole 與 iam:ListRolePolicies',
    '允許對這個角色執行 sts:AssumeRole，並限定工作階段時間',
  ]}
  answer={0}>

**正解：A**

建立函式時指定執行角色，等於把角色**傳遞**給 Lambda，因此開發者需要 **iam:PassRole**。將 Resource 限定為這個角色，並以 iam:PassedToService 條件限定 Lambda，就符合平台團隊的要求。函式執行時，由 Lambda 扮演這個角色取得臨時憑證，開發者不需要扮演角色的權限。

- **對所有角色的 iam:PassRole**：開發者就能把權限更大的其他角色指派給函式，違反不能指派其他角色的要求。
- **檢視角色的權限**：開發者只能查看角色的設定，建立函式時仍然無法指派它。
- **sts:AssumeRole**：這是直接扮演角色時需要的權限，平台團隊不允許開發者這樣做；建立函式時指派角色，檢查的也不是這個權限。

官方文件：[授予使用者將角色傳遞給 AWS 服務的權限](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_passrole.html)、[以執行角色定義 Lambda 函式的權限](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html)

</Quiz>

<Quiz
  qnum={21}
  total={22}
  question="團隊在 ap-northeast-1 部署了 Regional 類型的 REST API，要讓外部客戶以 https://api.example.com 呼叫。example.com 的公開託管區域在 Route 53。團隊準備在 API Gateway 建立自訂網域名稱，還需要完成哪兩項設定？（選兩項）"
  options={[
    '在私有託管區域建立指向自訂網域端點的 Alias 記錄',
    '在 us-east-1 的 ACM 申請公有憑證',
    '在 ap-northeast-1 的 AWS Private CA 簽發私有憑證',
    '在 ap-northeast-1 的 ACM 申請公有憑證',
    '在公開託管區域建立指向自訂網域端點的 Alias 記錄',
  ]}
  answer={[3, 4]}>

**正解：D、E**

Regional 端點使用的 **ACM 憑證必須和 API 在同一個 Region**。建立自訂網域名稱後，API Gateway 會提供一個端點網域，在公開託管區域用 **Alias 記錄** 指向它，客戶才找得到。

- **私有託管區域**：只有關聯的 VPC 查得到裡面的記錄，外部客戶無法解析這個名稱。
- **us-east-1 的憑證**：這個 Region 的憑證用於 CloudFront 和邊緣最佳化的 API 端點。這裡的 Regional 端點在 ap-northeast-1，無法使用。
- **私有憑證**：外部客戶的電腦不信任公司自己的憑證授權單位，連線時會出現憑證錯誤。

官方文件：[為 Regional API 建立自訂網域名稱](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-regional-api-custom-domain-create.html)、[以 Route 53 將流量導向 API Gateway](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-api-gateway.html)

</Quiz>

<Quiz
  qnum={22}
  total={22}
  question="公司內部有 12 個微服務，彼此以 orders.internal 這類內部名稱連線。資安規定連線的雙方都要出示憑證，讓對方確認身分；某個服務的憑證外洩時，要能只撤銷那一張。團隊應該如何取得這些憑證？"
  options={[
    '以 AWS Private CA 建立憑證授權單位，為每個服務簽發憑證',
    '以 OpenSSL 為每個服務產生自簽憑證，並存放在 Secrets Manager',
    '以 AWS KMS 為每個服務建立非對稱金鑰，並下載公開金鑰',
    '以 ACM 為每個服務申請公有憑證，並使用 DNS 驗證網域',
  ]}
  answer={0}>

**正解：A**

**AWS Private CA** 讓公司擁有自己的**憑證授權單位（CA）**，可以為內部名稱簽發憑證。各服務只要信任這個 CA，就能互相驗證；某張憑證外洩時，可以單獨撤銷，並以撤銷清單或 OCSP 通知其他服務。

- **自簽憑證**：沒有共同的憑證授權單位，每個服務要逐一信任其他 11 張憑證，也沒有撤銷單一憑證的機制。
- **KMS 非對稱金鑰**：公開金鑰不是憑證，裡面沒有服務的名稱，也沒有簽發單位，TLS 連線無法用它確認對方的身分。
- **ACM 公有憑證**：公有憑證只能用在公開的網域，而且要證明自己擁有該網域，`.internal` 這類內部名稱無法通過驗證。

官方文件：[什麼是 AWS Private CA](https://docs.aws.amazon.com/privateca/latest/userguide/PcaWelcome.html)、[規劃憑證撤銷方式](https://docs.aws.amazon.com/privateca/latest/userguide/revocation-setup.html)

</Quiz>

完成 Domain 2！接著進入 Domain 3。
