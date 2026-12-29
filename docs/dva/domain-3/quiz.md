---
sidebar_position: 7
title: Domain 3 練習題
---

# Domain 3 原創練習題（仿官方考題風格）

先自己點選答案，再按「**顯示答案與解析**」。本頁對齊 DVA-C03 官方題型：**情境式題幹、開發者的部署視角**，考的是**測試與部署**這塊的開發細節與取捨——CI/CD（CodePipeline 階段、CodeBuild 的 buildspec、CodeDeploy 的 appspec、建置權限、機密該放哪）、IaC（CloudFormation 變更集與 DeletionPolicy、堆疊更新、SAM 與 CDK 何時用）、部署策略（藍綠／金絲雀／滾動／就地怎麼選、Lambda 別名加權、快速回復）、容器（ECR 映像標籤、任務定義、Fargate vs EC2、任務角色 vs 執行角色）、測試（單元 vs 整合、mock、AI 輔助測試仍需人工驗證）。選項皆為合理的 AWS 做法（誘答選項不會明顯錯誤），部分題用「**最符合最佳實務／最安全／最能快速回復**」等**限定詞**逼你比較。包含**單選**與**複選**（Choose TWO）兩種題型。題目為**原創**內容（非真實考題）。

<QuizProgress />

<Quiz
  qnum={1}
  total={20}
  question="某外送平台的 CodePipeline 管線（V2）在每次合併到 main 後執行。驗收階段先以 CodeDeploy 部署到測試環境，成功後再以 CodeBuild 執行整合測試，整個階段約需 20 分鐘。合併頻繁時，有些執行還在等待進入驗收階段，就被較新的執行越過而不再繼續，那幾次合併因此沒有單獨測試過。公司要求每次合併都依先後順序完成驗收，並接受等待時間變長。哪個做法最合適？"
  options={[
    '將整合測試動作的 runOrder 設得比部署動作大',
    '將管線的執行模式從 SUPERSEDED 改為 QUEUED',
    '在整合測試的 buildspec 開頭加入固定的等待時間',
    '為驗收階段設定失敗時的自動重試，並重試所有動作',
  ]}
  answer={1}>

**正解：B**

預設的 **SUPERSEDED** 模式會讓較新的執行越過還在等待的執行，適合只在意最新版本的管線。改為 **QUEUED** 後，各次執行會依開始的先後排隊，逐一通過驗收階段，每次合併都會單獨測試。

- **調整 runOrder**：它決定同一階段中各動作的先後，而這裡的測試本來就在部署成功後開始；等待中的執行還是會被越過。
- **固定等待時間**：驗收階段會被占用更久，更多執行要在階段外等待，也就更容易被較新的執行越過。
- **階段自動重試**：被越過的執行沒有進入驗收階段，階段也沒有失敗，所以不會觸發重試。

官方文件：[設定或變更管線的執行模式](https://docs.aws.amazon.com/codepipeline/latest/userguide/execution-modes.html)、[管線執行的運作方式](https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works.html)

</Quiz>

<Quiz
  qnum={2}
  total={20}
  question="某管線先以 CodeBuild 執行單元測試，再由 CodeDeploy 將 PHP 網站部署到一組 EC2 執行個體；網站不需要編譯。測試通過，但部署在每台執行個體上都失敗，錯誤訊息指出代理程式在修訂版中找不到 AppSpec 檔案。儲存庫的根目錄有 appspec.yml、scripts 目錄，以及存放所有網頁程式的 site 目錄。CodeDeploy 動作使用 CodeBuild 輸出的成品，而 buildspec 的 artifacts 只列出測試報告 report.xml。哪個做法可以修正這個問題？"
  options={[
    '將 CodeDeploy 動作的輸入成品，改為來源階段輸出的 SourceArtifact',
    '在 buildspec 的 post_build 階段以 aws deploy push 上傳修訂版',
    '將 appspec.yml 與 scripts 目錄放到每台執行個體的應用程式目錄',
    '在 buildspec 的 artifacts 加入 appspec.yml 與 scripts 目錄',
  ]}
  answer={0}>

**正解：A**

CodeDeploy 動作的**輸入成品**就是代理程式使用的修訂版。這裡的建置成品只有測試報告，而 AppSpec 檔案、腳本與網頁程式都在儲存庫中，所以要改用來源階段的 **SourceArtifact**。各階段的順序不變，測試失敗時仍然不會部署。

- **aws deploy push**：這會另外上傳一份修訂版，但管線的部署動作使用的仍是 CodeBuild 輸出的成品，裡面還是沒有 appspec.yml。
- **放到執行個體上**：代理程式讀的是修訂版裡的 AppSpec 檔案，不會使用應用程式目錄中的檔案。
- **在 artifacts 加入檔案**：代理程式會找到 AppSpec 檔案，但成品中仍然沒有 site 目錄的網頁程式，部署時會找不到要安裝的檔案。

官方文件：[CodePipeline 管線結構參考](https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html)、[CodeDeploy AppSpec 檔案參考](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file.html)

</Quiz>

<Quiz
  qnum={3}
  total={20}
  question="某團隊把經常更新的內部 npm 套件放在 CodeArtifact。一位開發者在自己的筆電取得授權權杖，貼進 CodeBuild 專案的環境變數，當天的建置都正常；隔天早上，建置卻在執行 npm ci 時收到 401 錯誤。團隊希望建置持續運作，不必有人定期更新憑證。哪個做法最合適？"
  options={[
    '將權杖存入 Secrets Manager，由 buildspec 的 env 引用',
    '安裝套件前先執行 aws codeartifact login 取得權杖',
    '為 CodeBuild 專案啟用 S3 快取，保留下載過的 npm 套件',
    '在 CodeArtifact 儲存庫的資源政策中，允許服務角色讀取套件',
  ]}
  answer={1}>

**正解：B**

CodeArtifact 的授權權杖**最長只有 12 小時**有效，所以每次建置都要重新取得。在 buildspec 執行 **`aws codeartifact login`**，會以 CodeBuild 的服務角色換取新的權杖並寫入 npm 的設定，團隊不需要保管任何長期憑證。

- **存入 Secrets Manager**：存進去的仍是同一個短期權杖，過期後建置還是會收到 401；這種做法適合第三方儲存庫核發的長期權杖。
- **S3 快取**：這些套件經常更新，快取裡沒有的新版本仍要以有效的權杖向 CodeArtifact 下載。
- **儲存庫資源政策**：資源政策決定誰有權限讀取套件，npm 仍要帶著有效的權杖才能通過驗證。

官方文件：[CodeArtifact 身分驗證與權杖](https://docs.aws.amazon.com/codeartifact/latest/ug/tokens-authentication.html)

</Quiz>

<Quiz
  qnum={4}
  total={20}
  question="某製造商以 CodeDeploy 將應用程式部署到 12 台地端伺服器。每台伺服器上都有維運人員手動放入的 conf/site.ini，內容依廠區而不同。新的修訂版第一次附上 conf/site.ini 範例檔，部署因為該檔案已經存在而失敗。團隊希望其他檔案正常更新，部署後各廠區仍以現有的設定運作。哪個做法最合適？"
  options={[
    '在 appspec.yml 將 file_exists_behavior 設為 OVERWRITE',
    '在 CodeDeploy 部署群組的 autoRollbackConfiguration 開啟自動回復',
    '在 BeforeInstall 掛鉤的腳本中，刪除目標目錄已存在的檔案',
    '在 appspec.yml 將 file_exists_behavior 設為 RETAIN',
  ]}
  answer={3}>

**正解：D**

**file_exists_behavior** 決定目標位置已有檔案、而且該檔案不是由上一次部署放入時要怎麼處理。設為 **RETAIN** 會保留伺服器上的版本並繼續部署，其他檔案照常更新。預設值 DISALLOW 會讓部署失敗，也就是團隊目前遇到的情況。

- **OVERWRITE**：它會用修訂版的範例檔取代伺服器上的檔案，每個廠區原本的設定都會遺失。
- **自動回復**：它會在失敗後重新部署上一個成功的修訂版，檔案衝突沒有解決，其他檔案也得不到更新。
- **安裝前刪除檔案**：刪除後，安裝階段會放入範例檔，各廠區原本的設定就不見了。

官方文件：[CodeDeploy AppSpec 檔案參考](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file.html)、[以 CodeDeploy 重新部署與回復](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html)

</Quiz>

<Quiz
  qnum={5}
  total={20}
  question="某線上課程平台以 CodeDeploy 就地部署到 ALB 後方的 EC2 執行個體，要加入兩支腳本。第一支把目前版本的報表樣板複製到備份目錄，因為新的修訂版會覆蓋這些樣板。第二支對執行個體本機的應用程式送出測試請求，沒有通過的執行個體不能重新接收流量。哪兩項設定最合適？（選兩項）"
  options={[
    '將第一支腳本放在 AfterInstall 掛鉤',
    '將第一支腳本放在 BeforeInstall 掛鉤',
    '將第二支腳本放在 ValidateService 掛鉤',
    '將第二支腳本放在 AfterAllowTraffic 掛鉤',
    '將第二支腳本放在 AfterInstall 掛鉤',
  ]}
  answer={[1, 2]}>

**正解：B、C**

執行個體停止接收流量後，會依序經過 ApplicationStop、BeforeInstall、複製檔案、AfterInstall、ApplicationStart、ValidateService，最後恢復流量。**BeforeInstall** 在新檔案覆蓋之前執行，來得及備份；**ValidateService** 在應用程式啟動後、恢復流量之前執行，腳本失敗時，該執行個體的部署就會停止。

- **在 AfterInstall 備份**：它在新檔案複製完成後執行，這時原本的報表樣板已經被覆蓋。
- **在 AfterAllowTraffic 測試**：它在執行個體恢復接收流量之後執行，測試沒有通過時，使用者已經連到這台執行個體。
- **在 AfterInstall 測試**：這時新版還沒有啟動，測試請求無法驗證它是否正常。

官方文件：[AppSpec 的 hooks 區段](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html)

</Quiz>

<Quiz
  qnum={6}
  total={20}
  question="開發者整理 CloudFormation 範本時，把一個 DynamoDB 資料表的邏輯 ID 從 Table1 改為 OrdersTable，其他內容都沒有變動。這個資料表在範本中以 TableName 固定命名為 orders，沒有設定 DeletionPolicy，正式環境的堆疊也沒有堆疊政策。開發者直接以新範本更新堆疊，結果是什麼？"
  options={[
    '更新成功，原本的資料表改用新的邏輯 ID',
    '更新失敗，原本的資料表與資料維持不變',
    '建立空的資料表，並刪除原本的資料表',
    '建立空的資料表，原本的資料表留在帳號中',
  ]}
  answer={1}>

**正解：B**

CloudFormation 以**邏輯 ID** 辨識資源，更改邏輯 ID 等於移除一個資源，再新增另一個資源。更新時會先建立新的資源，但 orders 這個名稱仍由原本的資料表使用，建立因此失敗，原本的資料表不受影響。先建立**變更集**，就能在更新前看到這一筆新增與一筆移除。

- **只更改邏輯 ID**：直接更新堆疊時，CloudFormation 會把兩個邏輯 ID 視為兩個不同的資源，不會沿用原本的資料表。
- **刪除原本的資料表**：這是沒有指定 TableName 時的結果：新資料表會得到自動產生的名稱，原本的資料表隨後被刪除。
- **兩個資料表並存**：這需要資料表沒有固定名稱，並設定 DeletionPolicy: Retain；這個範本兩項都不符合。

官方文件：[堆疊資源的更新行為](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-update-behaviors.html)、[資源名稱類型](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-properties-name.html)

</Quiz>

<Quiz
  qnum={7}
  total={20}
  question="某團隊要淘汰一個舊的 CloudFormation 堆疊，其中的 RDS for PostgreSQL 執行個體仍有三個應用程式在使用，之後會匯入另一個堆疊管理；它的子網路群組與安全群組原本就屬於網路堆疊。刪除舊堆疊時，資料庫必須以原本的端點持續服務，其餘資源要一併清除。刪除之前應該先完成哪一項變更？"
  options={[
    '將資料庫資源的 DeletionProtection 設為 true，並更新堆疊',
    '在堆疊設定中啟用終止保護（termination protection）',
    '在資料庫資源加上 DeletionPolicy: Snapshot，並更新堆疊',
    '在資料庫資源加上 DeletionPolicy: Retain，並更新堆疊',
  ]}
  answer={3}>

**正解：D**

**DeletionPolicy: Retain** 讓 CloudFormation 在刪除堆疊時留下這個資源，執行個體、端點與資料都維持原狀，其餘資源照常刪除。留下來的資料庫之後可以**匯入**另一個堆疊。

- **RDS 刪除保護**：RDS 會拒絕刪除執行個體，堆疊的刪除因此失敗，舊堆疊無法淘汰。
- **堆疊終止保護**：它會擋下整個堆疊的刪除，其餘資源也無法清除。
- **DeletionPolicy: Snapshot**：它會在建立快照後刪除執行個體，三個應用程式在還原完成之前都沒有資料庫可用。

官方文件：[DeletionPolicy 屬性](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html)、[防止堆疊遭到刪除](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html)

</Quiz>

<Quiz
  qnum={8}
  total={20}
  question="開發者在 Mac（Apple 晶片）上以 sam build 與 sam deploy 部署一支 Node.js 24.x 的縮圖函式，函式架構為 x86_64，相依套件 sharp 含有原生二進位檔。本機單元測試全部通過，部署後每次叫用卻都失敗，日誌顯示無法在 linux-x64 環境載入 sharp。哪個做法最合適？"
  options={[
    '改以 sam build --use-container 建置，再重新部署',
    '將函式的架構改為 arm64，再重新建置與部署',
    '將 sharp 移到範本中的 Lambda 層，再重新建置與部署',
    '在範本設定以 esbuild 打包函式，再重新建置與部署',
  ]}
  answer={0}>

**正解：A**

原生二進位檔必須符合函式執行的作業系統與架構。在 Mac 上直接執行 `sam build`，安裝到的是 macOS 版本的 sharp；加上 **`--use-container`** 後，建置會在類似 Lambda 執行環境的 **Linux 容器**中進行，打包進去的就是函式可以載入的版本。

- **改用 arm64 架構**：這台 Mac 雖然是 arm64，安裝到的卻是 macOS 的二進位檔，在 Lambda 的 Linux 環境還是無法載入。
- **Lambda 層**：層的內容也是在這台 Mac 上建置，裡面仍是 macOS 版本的 sharp；層適合讓多個函式共用套件。
- **以 esbuild 打包**：這只會把 JavaScript 程式碼打包在一起，sharp 的原生二進位檔不會換成 Linux 版本。

官方文件：[AWS SAM 建置映像儲存庫](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-image-repositories.html)

</Quiz>

<Quiz
  qnum={9}
  total={20}
  question="某團隊以 TypeScript 撰寫 CDK 應用程式，程式在環境變數 STAGE 為 prod 時才會建立 CloudWatch 警報。管線在建置階段設定 STAGE=dev，執行一次 cdk synth；接著以 cdk deploy --app cdk.out 把同一份輸出先後部署到開發帳號與正式帳號，其中部署正式帳號的步驟設定 STAGE=prod。堆疊沒有綁定帳號或 Region，兩次部署都成功。哪些環境會有警報？"
  options={[
    '兩個環境都有警報',
    '只有開發環境有警報',
    '只有正式環境有警報',
    '兩個環境都沒有警報',
  ]}
  answer={3}>

**正解：D**

CDK 程式碼在**合成（synth）** 時執行，條件與迴圈在這時就有結果，產生的是內容固定的 CloudFormation 範本。`cdk.out` 以 STAGE=dev 產生，裡面沒有警報；`cdk deploy --app cdk.out` 直接部署這份輸出，不會重新執行程式碼。團隊可以在同一個應用程式中為兩個環境各定義一個堆疊，或在部署正式帳號前以 STAGE=prod 重新合成。

- **兩個環境都有**：合成時 STAGE 是 dev，條件不成立，這份輸出裡沒有警報可以建立。
- **只有開發環境**：程式在 STAGE 為 prod 時建立警報，而這份輸出是以 STAGE=dev 合成的，開發帳號不會得到警報。
- **只有正式環境**：如果在部署正式帳號時重新合成，就會是這個結果；這裡部署的是既有的 `cdk.out`，STAGE=prod 不會改變範本。

官方文件：[AWS CDK 開發人員指南](https://docs.aws.amazon.com/cdk/v2/guide/home.html)

</Quiz>

<Quiz
  qnum={10}
  total={20}
  question="某保險公司以 CodeDeploy 對 ALB 後方的 EC2 執行個體進行藍綠部署。上次部署成功，但在流量切換 50 分鐘後，團隊發現保費計算錯誤；原有的執行個體當時已經終止，啟動新的執行個體並安裝舊版花了 25 分鐘。公司要求在切換後的 3 小時內，都能在數分鐘內回到舊版，並接受額外的執行個體費用。哪個做法最合適？"
  options={[
    '延長 ALB 目標群組中取消註冊延遲的秒數',
    '延長 CodeDeploy 重新路由流量前的等待時間',
    '開啟 CodeDeploy 部署失敗時的自動回復',
    '延長 CodeDeploy 終止原有執行個體前的等待時間',
  ]}
  answer={3}>

**正解：D**

藍綠部署能快速回復，是因為**原有的執行個體仍在執行舊版**。將 CodeDeploy 終止原有執行個體前的**等待時間**延長為 3 小時，這段期間發現問題時，把流量切回這些執行個體就能回到舊版，不必重新啟動與安裝。

- **取消註冊延遲**：它讓進行中的請求有更多時間完成，不會阻止 CodeDeploy 終止原有的執行個體。
- **延後重新路由流量**：它延後的是切換流量的時間點；切換之後，原有的執行個體還是很快就會終止。
- **失敗時自動回復**：這次部署的狀態是成功，計算錯誤不會觸發部署失敗時的回復。

官方文件：[以 CodeDeploy 重新部署與回復](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html)、[CodeDeploy 藍綠部署概觀](https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html)

</Quiz>

<Quiz
  qnum={11}
  total={20}
  question="某影音平台的推薦服務在 Amazon ECS 上執行，前面是 ALB。上次發布時，新版先接 10% 的流量，15 分鐘後一次接手其餘的 90%；新任務的本機快取還沒暖好，大量請求湧向資料庫，CPU 使用率升到 100%，維運人員 20 分鐘後才手動切回舊版。團隊要求新版的流量平緩增加，不能再一次大幅增加，並在資料庫 CPU 過高時自動回到舊版。哪兩項設定最合適？（選兩項）"
  options={[
    '將服務的部署策略設為 LINEAR，並設定觀察時間',
    '在部署組態指定 CloudWatch 警報，並開啟回復',
    '將服務的部署策略設為 CANARY，並設定觀察時間',
    '在部署組態開啟部署斷路器，並開啟回復',
    '將服務的部署策略設為 BLUE_GREEN，並設定觀察時間',
  ]}
  answer={[0, 1]}>

**正解：A、B**

**LINEAR** 把流量分成多個相同的小步驟移轉，步驟之間都有觀察時間，快取可以逐漸暖起來。在部署組態指定 **CloudWatch 警報**並開啟回復，資料庫 CPU 的警報一觸發，ECS 就會將部署視為失敗，並回到上一個成功的部署。

- **CANARY 策略**：觀察時間結束後，它會一次移轉其餘的全部流量，又會出現上次那樣的大幅增加。
- **部署斷路器**：它判斷的是任務能否啟動並達到穩定狀態，不會參考資料庫的 CPU，而且只適用於滾動更新。
- **BLUE_GREEN 策略**：它會一次把全部正式流量切到新版，正是團隊要避免的大幅增加。

官方文件：[Amazon ECS 部署類型](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html)、[以 CloudWatch 警報偵測 ECS 部署失敗](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-alarm-failure.html)

</Quiz>

<Quiz
  qnum={12}
  total={20}
  question="某金融科技公司的客戶端應用程式透過 prod 別名叫用一支利率試算函式。新版的程式碼寫好後，內部稽核人員要以另一個應用程式驗證一週，這段期間客戶只能使用舊版。開發者會繼續修改這支函式，但稽核人員驗證的內容在這一週內不能變動。哪個做法最合適？"
  options={[
    '發布新版本，並在 prod 別名設定加權路由',
    '將新的程式碼保留在 $LATEST，暫不發布版本',
    '發布新版本，並建立第二個別名指向它',
    '發布新版本，並以 CodeDeploy 移轉 prod 別名',
  ]}
  answer={2}>

**正解：C**

已發布的**版本**內容不會再變動，**別名**則是指向某個版本的名稱。為新版本另外建立一個別名，由稽核人員的應用程式叫用，客戶仍透過 prod 使用舊版。驗證通過後，再讓 prod 指向同一個版本。

- **加權路由**：它依比例隨機分配叫用，部分客戶的請求會由新版處理。
- **使用 $LATEST**：開發者每次更新程式碼都會改變 $LATEST，稽核人員驗證的內容就無法固定。
- **以 CodeDeploy 移轉**：它移轉的是客戶使用的 prod 別名，流量開始移轉後，客戶就會用到新版。

官方文件：[Lambda 函式別名](https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html)、[Lambda 函式版本](https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html)

</Quiz>

<Quiz
  qnum={13}
  total={20}
  question="某票務網站在 Elastic Beanstalk 上執行，環境有 6 個執行個體與一個 ALB，整天都有人下單。新版改變了訂單在資料庫中的儲存格式，只要新舊兩版同時處理請求，就會有訂單寫壞。公司可以接受部署時網站中斷幾分鐘。哪個部署政策最合適？"
  options={[
    'All at once',
    'Rolling with additional batch',
    'Rolling',
    'Immutable',
  ]}
  answer={0}>

**正解：A**

**All at once** 會同時更新所有執行個體，網站短暫中斷，但不會像分批部署那樣，有一段時間由新舊兩版一起服務。公司接受幾分鐘的中斷，所以這個政策的缺點在這裡不是問題。

- **Rolling with additional batch**：它先增加一批執行個體來維持容量，再分批更新，部署途中會有兩個版本在處理請求。
- **Rolling**：它分批更新，部署途中有些執行個體是新版，有些仍是舊版，兩版會同時處理請求。
- **Immutable**：它會另外啟動一組新版執行個體，在部署完成之前與舊版一起接收流量。

官方文件：[部署應用程式到 Elastic Beanstalk 環境](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.deploy-existing-version.html)

</Quiz>

<Quiz
  qnum={14}
  total={20}
  question="某團隊每天以 staging 標籤推送數次新映像到 ECR，ECS 測試環境隨即自動更新，這個流程不能改變。週三上午的映像通過了完整驗收，預定下週二部署到正式環境，內容必須與驗收時完全相同。Dockerfile 的基底映像每週都會更新。哪個做法最合適？"
  options={[
    '將 ECR 儲存庫的標籤設為不可變，再以標籤指定映像',
    '在正式環境的管線中，以相同的 Git 提交重新建置映像',
    '在正式環境的任務定義中，以摘要（digest）指定映像',
    '在正式環境的任務定義中，以 staging 標籤指定映像',
  ]}
  answer={2}>

**正解：C**

標籤可以移到別的映像，**摘要（digest）** 則由映像內容算出，永遠對應同一個映像。正式環境的任務定義以摘要指定週三的映像，下週二執行的內容就與驗收時完全相同。staging 標籤移走後，這個映像不再有標籤，所以也要確認 ECR 的生命週期政策不會把它刪除。

- **標籤不可變**：設定後，再以 staging 標籤推送新映像會被 ECR 拒絕，測試環境每天的更新流程就會中斷。
- **以相同提交重新建置**：基底映像每週都會更新，用相同的提交重新建置，仍可能得到內容不同的映像。
- **使用 staging 標籤**：到了下週二，staging 標籤已經移到更新的映像，部署的就不是驗收過的內容。

官方文件：[從 Amazon ECR 提取映像](https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-pull-ecr-image.html)、[ECR 映像標籤可變性](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html)

</Quiz>

<Quiz
  qnum={15}
  total={20}
  question="一家線上家教平台把即時白板服務包成容器，準備部署到 AWS。每堂課最長 3 小時，師生以 WebSocket 連到同一個任務，白板內容只存在這個任務的記憶體中，任務一旦被收回，課程就得重來。團隊只有兩位開發者，不想挑選執行個體類型，也不想修補作業系統。哪種執行方式最合適？"
  options={[
    '以 WebSocket API 搭配 Lambda 容器映像執行',
    '在 ECS 上以 EC2 Auto Scaling 群組執行',
    '在 ECS 上以 Fargate 隨需容量執行',
    '在 ECS 上以 Fargate Spot 容量執行',
  ]}
  answer={2}>

**正解：C**

**Fargate** 由 AWS 配置與修補底層主機，團隊只需宣告任務的 CPU 與記憶體。**隨需容量**不會因為 AWS 需要容量而被收回，連線可以維持到 3 小時的課程結束。

- **WebSocket API 與 Lambda**：WebSocket API 的單一連線最長 2 小時，比最長的課程短；每則訊息又是獨立的叫用，不保證由同一個執行環境處理，記憶體中的內容會對不上。
- **EC2 Auto Scaling 群組**：團隊要自己選擇執行個體類型、更新 AMI 與修補作業系統，這正是他們不想做的事。需要自訂主機設定時，可以考慮它。
- **Fargate Spot**：AWS 需要容量時，會先發出兩分鐘的警告再停止任務，進行中的課程會中斷，記憶體中的白板內容也會遺失。

官方文件：[Amazon ECS 上的 AWS Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html)、[Fargate 容量提供者](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-capacity-providers.html)

</Quiz>

<Quiz
  qnum={16}
  total={20}
  question="一個在 Fargate 上執行的 ECS 服務運作正常，容器的標準輸出會送到 CloudWatch Logs。新版有兩項變更：任務定義以 environmentFiles 指定 S3 貯體中的環境變數檔；程式在處理請求時，以 AWS SDK 將稽核紀錄寫入另一個日誌群組。部署新版之前，應該加入哪兩項權限？（選兩項）"
  options={[
    '允許部署使用的角色讀取 S3 中的檔案',
    '允許任務執行角色寫入 CloudWatch Logs',
    '允許任務執行角色讀取 S3 中的檔案',
    '允許任務角色寫入 CloudWatch Logs',
    '允許任務角色讀取 S3 中的檔案',
  ]}
  answer={[2, 3]}>

**正解：C、D**

關鍵是由誰發出呼叫。環境變數檔由 ECS 在容器啟動前下載，使用的是**任務執行角色**；程式執行時的 SDK 呼叫使用的是**任務角色**，寫入日誌群組也不例外。

- **部署使用的角色**：部署時只會註冊含有檔案 ARN 的任務定義，不會讀取檔案內容。
- **任務執行角色寫入日誌**：這個角色負責傳送容器的標準輸出，這部分已經正常。稽核紀錄由程式以 SDK 寫入，SDK 取得的是任務角色的憑證。
- **任務角色讀取 S3**：環境變數檔在程式啟動前就由 ECS 下載，程式本身不會讀取 S3。權限只加在這裡時，任務會在啟動階段失敗。

官方文件：[以檔案將環境變數傳給容器](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/use-environment-file.html)、[ECS 任務的 IAM 角色](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html)

</Quiz>

<Quiz
  qnum={17}
  total={20}
  question="團隊為一個 Lambda 函式加入新功能，把訂單事件發布到 SNS 主題；函式與執行角色都定義在同一份 SAM 範本。單元測試以 stub 取代 SNS 用戶端，全部通過；開發者在筆電上以 sam local invoke 執行，也收到了通知。上線後，函式呼叫 SNS 時卻收到 AccessDenied。團隊希望管線在正式部署前就抓到這類問題，應該加入哪個步驟？"
  options={[
    '以同一份範本部署到測試環境，再執行整合測試',
    '在建置環境以 sam validate --lint 檢查範本',
    '在建置環境以 sam local invoke 執行函式',
    '在單元測試中，讓 stub 擲出 AccessDenied 例外',
  ]}
  answer={0}>

**正解：A**

這類問題出在函式的**執行角色**缺少權限，例如 `sns:Publish`。以同一份範本部署到測試環境後，函式會以相同權限的執行角色在 AWS 上執行，**整合測試**就會遇到和正式環境一樣的錯誤。

- **sam validate**：它檢查範本的語法與結構，不會比對程式呼叫了哪些 API，以及執行角色允許哪些動作。
- **sam local invoke**：函式會以建置環境的憑證呼叫 SNS，測到的是建置專案的權限，不是函式執行角色的權限。
- **stub 擲出例外**：這能驗證程式如何處理錯誤，但錯誤是測試自己製造的，看不出執行角色實際上缺少什麼權限。

官方文件：[測試 Lambda 函式](https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html)、[以 SAM CLI 在本機測試](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-local.html)

</Quiz>

<Quiz
  qnum={18}
  total={20}
  question="庫存函式以 DynamoDB 的條件運算式防止庫存扣成負數。上週有人改錯了條件，單元測試卻照樣通過，因為測試中的 stub 固定傳回成功。團隊希望每次提交時，都能驗證條件運算式對不同庫存量的實際結果。建置環境沒有 AWS 憑證，公司也不允許測試存取任何 AWS 帳號。哪個做法最合適？"
  options={[
    '以 sam local invoke 執行函式，並傳入測試事件',
    '讓 stub 依測試案例傳回成功或條件檢查失敗',
    '在建置環境啟動 DynamoDB Local，供測試連線',
    '在測試帳號建立隨需容量的資料表，供測試連線',
  ]}
  answer={2}>

**正解：C**

條件運算式由資料庫計算，所以測試要讓引擎實際執行它。**DynamoDB Local** 在建置環境中提供 DynamoDB 的 API，會真的計算**條件運算式**，而且不需要 AWS 帳號。

- **sam local invoke**：它在本機執行函式，但不會模擬 DynamoDB；函式仍會呼叫 AWS 上的資料表，在這個環境中會失敗。
- **stub 依案例回應**：傳回什麼由測試案例決定，條件運算式本身從未被計算，所以條件寫錯時測試仍會通過。
- **測試帳號的資料表**：真實的資料表能算出正確結果，但建置環境沒有憑證，公司也不允許測試存取 AWS 帳號。

官方文件：[DynamoDB 條件運算式](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html)、[測試 Lambda 函式](https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html)

</Quiz>

<Quiz
  qnum={19}
  total={20}
  question="某電商要重構十年前寫的運費函式。需求文件早已遺失，十幾家通路多年來都依這個函式的計算結果對帳，其中有些金額看起來並不合理，但公司要求重構後的結果必須與現在完全相同。這個函式目前只有幾個一般金額的單元測試，團隊打算在重構之前，請 AI 工具補足測試。哪個做法最合適？"
  options={[
    '在管線中加入步驟，每次提交都重新產生測試',
    '請工具讀取程式碼，補上更多邊界值的測試',
    '以需求的驗收條件產生測試，再由開發者審查',
    '以分支覆蓋率取代行覆蓋率，並提高合併門檻',
  ]}
  answer={1}>

**正解：B**

重構不能改變任何結果，所以**現有程式的行為**就是標準。工具讀取程式碼，並以目前的輸出作為預期值，這類測試稱為**特徵測試（characterization test）**。先確認測試在舊程式上全部通過，重構後再執行同一組測試，受測的金額只要改變，測試就會失敗。

- **每次提交重新產生**：重構改變了某個金額時，重新產生的預期值也會跟著改變，測試仍會通過，團隊不會發現差異。
- **依驗收條件產生測試**：需求文件已經遺失，重新撰寫的驗收條件只會反映開發者認為合理的金額，與現在的結果未必相同。開發新功能時，適合以需求作為預期值的來源。
- **分支覆蓋率**：它只說明測試執行過哪些分支，無法判斷重構後的金額是否與現在相同。

官方文件：[Kiro 文件](https://kiro.dev/docs/)、[測試 Lambda 函式](https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html)

</Quiz>

<Quiz
  qnum={20}
  total={20}
  question="管線以 CloudFormation 部署動作建立了一個堆疊，並指定由 cfn-deploy 角色建立資源，這個角色可以管理 Lambda 與 DynamoDB。後來管線故障，一位開發者在筆電上執行 update-stack，新範本多了一個 DynamoDB 資料表，指令中沒有指定角色。這位開發者可以更新這個堆疊，但沒有 DynamoDB 的權限，也沒有 iam:PassRole。這次更新的結果是什麼？"
  options={[
    '成功，以 cfn-deploy 角色建立資料表',
    '失敗，缺少 iam:PassRole 的權限',
    '失敗，缺少 DynamoDB 的權限',
    '成功，以管線的服務角色建立資料表',
  ]}
  answer={0}>

**正解：A**

CloudFormation 會記住堆疊的**服務角色**，之後的操作都以它執行。這次更新沒有指定角色，所以沿用 cfn-deploy，資料表也由它建立。能更新堆疊的人會間接使用這個角色的權限，因此服務角色應該只授予**最小權限**。

- **缺少 iam:PassRole**：在指令中指定角色時，呼叫者需要這項權限。這次沒有指定角色，CloudFormation 沿用堆疊原有的角色。
- **缺少 DynamoDB 的權限**：堆疊沒有服務角色時，CloudFormation 會改用呼叫者的權限，結果就會是這樣。這個堆疊已經有 cfn-deploy。
- **管線的服務角色**：它負責執行管線，並把 cfn-deploy 交給 CloudFormation，不會用來建立堆疊中的資源。這次更新也沒有經過管線。

官方文件：[UpdateStack 的 RoleARN 參數](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStack.html)、[以 CodePipeline 持續交付 CloudFormation 堆疊](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/continuous-delivery-codepipeline.html)

</Quiz>

完成 Domain 3！接著進入 Domain 4。
