---
sidebar_position: 7
title: Domain 4 練習題
---

# Domain 4 練習題（仿官方考題風格）

這 20 題練的是 Domain 4：怎麼監控模型和代理、怎麼發現漂移、怎麼控制費用，以及怎麼保護資料、模型和端點。先自己點選答案，再按「**顯示答案與解析**」。選項都是真實可行的做法，題目裡的條件會決定哪一個最合適。包含**單選**與**複選**（Choose TWO）兩種題型。題目為**原創**內容（非真實考題）。

<QuizProgress />

<Quiz
  qnum={1}
  total={20}
  question="房屋租金預測模型的輸入分布和訓練時幾乎相同，每個特徵的 PSI 都低於 0.05，缺漏比例也沒有變化。新的租屋補助上路後，實際租金陸續回報，模型的平均誤差從 800 元增加到 2,600 元。最合適的判斷和處理是什麼？"
  options={[
    '概念漂移，以最近的資料重新訓練',
    '資料漂移，以原本的資料重新訓練',
    '訓練與服務偏差，統一前處理的程式',
    '資料品質問題，在管線加入範圍檢查',
  ]}
  answer={0}>

**正解：A**

輸入沒有變，**同樣的房子卻有了不同的租金**，這是**概念漂移**。舊資料裡沒有新的關係，要用補助上路之後的資料重新訓練。

- **資料漂移**：PSI 都很低，代表輸入的分布沒有改變。用原本的資料重新訓練，也只會得到差不多的模型。
- **訓練與服務偏差**：兩邊的前處理不一致時，模型從上線第一天就會不準。這裡是在補助上路後才變差。
- **資料品質問題**：缺漏比例和數值分布都正常，範圍檢查不會找到任何異常。

官方文件：[Model Monitor 停止開放新客戶後的替代做法](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html)

</Quiz>

<Quiz
  qnum={2}
  total={20}
  question="內部工具使用 SageMaker AI 的無伺服器端點。每天早上九點大家開始使用時，第一批請求要等 6 秒，之後都在 200 毫秒內。CloudWatch 顯示 ModelLatency 一直維持在 120 毫秒左右，只有 OverheadLatency 在早上特別高。哪個做法最能改善第一批請求？"
  options={[
    '以排程設定佈建並行',
    '將模型量化之後重新部署',
    '提高端點的最大並行數',
    '提高端點的記憶體大小',
  ]}
  answer={0}>

**正解：A**

模型本身的時間沒有改變，多出來的是**容器啟動**的時間，也就是**冷啟動**。使用時間固定，用排程提前準備好**佈建並行**，第一批請求就不用等。

- **量化模型**：量化讓計算變快、模型變小，但早上仍然要從頭啟動容器。
- **提高最大並行數**：它決定同時最多能處理幾個請求，不會提前啟動容器。
- **提高記憶體**：它可以縮短模型計算的時間，但 ModelLatency 一直很低，慢的不是計算。

官方文件：[無伺服器推論](https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html)

</Quiz>

<Quiz
  qnum={3}
  total={20}
  question="銀行的信用模型要等 12 個月，才知道客戶有沒有違約。模型上線兩個月後，景氣突然變差，風控主管想現在就知道，目前的申請人和訓練時的客戶是不是已經很不一樣。哪個做法最合適？"
  options={[
    '部署影子變體，並比較兩個模型的回應時間',
    '以最近兩個月的申請資料重新訓練模型',
    '每週計算召回率，低於門檻時發出警報',
    '以 PSI 比較目前與訓練時的輸入和預測分數',
  ]}
  answer={3}>

**正解：D**

還沒有答案時，算不出準確率，但**輸入和預測分數的分布**現在就能比較。用 **PSI 或 KS 檢定**，能在損失發生之前發現客群改變。

- **影子變體**：它可以檢查新模型跑不跑得動，但不會告訴你申請人有沒有改變。
- **重新訓練**：這些申請還沒有標籤，不能用來做監督式訓練，也沒有回答主管的問題。
- **每週計算召回率**：召回率需要知道誰真的違約，這要等一年後才有答案。

官方文件：[Model Monitor 停止開放新客戶後的替代做法](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html)

</Quiz>

<Quiz
  qnum={4}
  total={20}
  question="影音平台在同一個 SageMaker AI 端點放了兩個推薦模型，權重是 80 和 20，並比較兩組觀眾的觀看時間。分析師發現，同一位觀眾每次重新整理，都可能看到另一個模型的推薦，結果無法比較。應該怎麼修改？"
  options={[
    '將兩個變體的權重都改成 50，並延長測試天數',
    '由應用程式依觀眾編號分組，並指定 TargetVariant',
    '在應用程式的負載平衡器啟用黏性工作階段',
    '將新模型改成影子變體，並記錄它的回應',
  ]}
  answer={1}>

**正解：B**

權重是針對**每一次請求**隨機分配，不會記得是誰。要讓同一位觀眾固定在同一組，就由應用程式依**觀眾編號**分組，再用 **TargetVariant** 指定變體。

- **各一半的權重**：兩組的人數會比較平均，但每次請求仍然隨機分配，同一位觀眾還是會換來換去。
- **黏性工作階段**：它讓觀眾固定連到同一台網頁伺服器，不會影響端點怎麼選擇變體。
- **影子變體**：它的結果不會給觀眾看，無法知道新的推薦能不能增加觀看時間。

官方文件：[用正式變體測試模型](https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html)

</Quiz>

<Quiz
  qnum={5}
  total={20}
  question="連鎖超市的銷售預測模型每天計算漂移。今天，「門市面積」的 PSI 從 0.03 跳到 0.9，其他 20 個特徵都沒有變化。比對後發現，每家門市的數值都剛好是昨天的 3.3 倍，而門市系統昨晚才改版。哪個處理方式最合適？"
  options={[
    '以最近一週的資料重新訓練，再部署新模型',
    '從模型移除這個特徵，再重新訓練與部署',
    '修正上游的單位，並補算受影響的預測',
    '將這個特徵的警報門檻提高，並持續觀察一週',
  ]}
  answer={2}>

**正解：C**

門市不會一夜之間全部變大。所有數值都乘上同一個倍數，是**上游改了單位**（坪改成平方公尺），屬於**資料品質**問題。修好來源，模型就會恢復正常；拿錯誤的資料重新訓練，只會把問題學進去。

- **重新訓練**：這是真正發生漂移時的做法。這裡會把兩種單位混在一起訓練，讓模型更不準。
- **移除特徵**：門市面積仍然是有用的資訊，只是單位寫錯。移除之後預測會變差，也要重新驗證。
- **提高門檻**：警報會停止，錯誤的預測卻會繼續影響每一家門市的進貨。

官方文件：[Model Monitor 停止開放新客戶後的替代做法](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html)

</Quiz>

<Quiz
  qnum={6}
  total={20}
  question="客服系統在每分鐘開始時，同時送出 30 個摘要請求到 Amazon Bedrock。每個請求輸入 1,000 個權杖，摘要約 200 個，`max_tokens` 設為 8,000。配額是每分鐘 20 萬個權杖。實際用量不到配額的兩成，InvocationThrottles 卻持續增加。團隊希望今天就解決，而且不增加費用。哪個做法最合適？"
  options={[
    '將 max_tokens 降到接近摘要的實際長度',
    '為每個請求的系統提示開啟提示快取',
    '申請提高這個模型的每分鐘權杖配額',
    '購買這個模型的 Provisioned Throughput',
  ]}
  answer={0}>

**正解：A**

Bedrock 在請求**開始時**，就先扣除「輸入 ＋ `max_tokens`」。30 × 9,000 = **27 萬**，超過 20 萬的配額，雖然實際只用了 30 × 1,200 = 3.6 萬。把 `max_tokens` 降到 400，一開始就只需要 30 × 1,400 = 4.2 萬。

- **提示快取**：它減少輸入占用的配額。這裡占用最多的是預留給輸出的 8,000 個權杖。
- **提高配額**：配額提高後也能通過，但申請需要審核時間，今天不一定能完成，問題的原因也還在。
- **Provisioned Throughput**：它提供固定的處理量，卻要按小時付費。實際用量只有配額的兩成，不需要這筆支出。

官方文件：[Bedrock 怎麼計算權杖配額](https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html)、[Bedrock 的執行期指標](https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html)

</Quiz>

<Quiz
  qnum={7}
  total={20}
  question="法務工具用 ConverseStream 顯示合約摘要。使用者反映，長合約的摘要常常停在句子中間，短合約則正常。紀錄顯示每次都收到 `messageStop`，沒有錯誤，護欄也沒有介入。最長的合約加上摘要，只用到內容視窗的三成。最可能的原因是什麼？"
  options={[
    '瀏覽器在串流結束之前就中斷了連線',
    '摘要的長度達到 max_tokens 的上限',
    '合約的內容超過模型的內容視窗',
    '帳戶用完了每分鐘的權杖配額',
  ]}
  answer={1}>

**正解：B**

有收到 `messageStop`，代表串流**正常結束**，模型是自己停下來的。長合約需要比較長的摘要，碰到 **max_tokens** 的上限就會被截斷。檢查事件裡的 **stopReason** 就能確認。

- **連線中斷**：如果是這個原因，就不會收到結尾的 `messageStop`。
- **超過內容視窗**：題目說明只用到三成，離內容視窗的上限還很遠。
- **配額用完**：超過配額的請求會直接收到限流錯誤，不會先回傳一半的內容。

官方文件：[Bedrock 的執行期指標](https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html)、[Bedrock 怎麼計算權杖配額](https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html)

</Quiz>

<Quiz
  qnum={8}
  total={20}
  question="團隊把 LangGraph 代理部署在 AgentCore Runtime，並已經啟用 CloudWatch Transaction Search。生成式 AI 可觀測性頁面看得到工作階段數、延遲和錯誤率，卻看不到每一次模型和工具呼叫各花了多少時間。還需要做什麼？"
  options={[
    '在 Runtime 改用 Strands Agents 框架',
    '在 CloudTrail 啟用資料事件',
    '在代理的程式中加入 ADOT',
    '在 Bedrock 啟用模型呼叫日誌',
  ]}
  answer={2}>

**正解：C**

AgentCore 會自動提供**指標**，但代理內部的**追蹤和區段**，要在程式裡加上 **AWS Distro for OpenTelemetry（ADOT）** 才會產生。

- **更換框架**：AgentCore 可以搭配 LangGraph，不需要為了追蹤而重寫代理。
- **CloudTrail 資料事件**：它記錄誰呼叫了哪個 API，用在稽核，不會顯示代理內部的步驟和時間。
- **模型呼叫日誌**：它保存每次的輸入和輸出內容，不包含工具呼叫，也不會把同一次請求的步驟串起來。

官方文件：[AgentCore 的工作階段、追蹤與區段](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-telemetry.html)

</Quiz>

<Quiz
  qnum={9}
  total={20}
  question="旅遊代理上線後，每天約有五萬次對話。團隊想持續知道，代理在真實對話中有沒有選對工具、有沒有完成客人的目標。人工一天只能看幾十次，團隊也不想自己開發評分流程。哪個做法最合適？"
  options={[
    '設定 AgentCore Evaluations 的線上評估',
    '以 Bedrock 的程式化評估比較兩個基礎模型',
    '將對話紀錄匯出到 S3，並以 Athena 查詢',
    '在 CloudWatch 為錯誤率和延遲設定警報',
  ]}
  answer={0}>

**正解：A**

**AgentCore Evaluations** 的**線上評估**會從正式流量抽樣，用評審模型替工具選擇、目標達成等項目打分數，並持續更新結果。

- **Bedrock 程式化評估**：它用題庫測試模型本身，看不到代理在真實對話中選了什麼工具。
- **Athena 查詢**：它能統計次數和長度，無法判斷目標有沒有達成，評分流程還是要自己開發。
- **CloudWatch 警報**：選錯工具通常不會產生錯誤，速度也可能很快，警報不會響。

官方文件：[AgentCore Evaluations](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html)

</Quiz>

<Quiz
  qnum={10}
  total={20}
  question="影像分類模型全天穩定收到每秒 4 個請求，每個請求要在 300 毫秒內回應。壓力測試的結果：`ml.c7i.xlarge` 每小時 0.25 美元，延遲 180 毫秒，每秒最多 8 個請求；`ml.g5.xlarge` 每小時 1.40 美元，延遲 15 毫秒，每秒最多 200 個請求。任何一個可用區故障時，服務都不能中斷。符合要求而且費用最低的是哪一種？"
  options={[
    '一台 ml.g5.xlarge，並設定自動擴展',
    '兩台 ml.c7i.xlarge，分散在兩個可用區',
    '一台 ml.c7i.xlarge，並設定自動擴展',
    '兩台 ml.g5.xlarge，分散在兩個可用區',
  ]}
  answer={1}>

**正解：B**

兩種機型的延遲都合格，而且一台就能處理全部流量。要能承受可用區故障，至少要**兩台**：CPU 是 2 × 0.25 = **0.50 美元**，GPU 是 2 × 1.40 = 2.80 美元。流量這麼小，GPU 的速度用不到。

- **一台 GPU**：它所在的可用區故障時，服務會中斷，直到新的執行個體啟動。
- **一台 CPU**：費用最低，但可用區故障時服務會中斷。
- **兩台 GPU**：它符合所有要求，但每小時 2.80 美元，是 CPU 方案的五倍多。

官方文件：[SageMaker AI 的推論選項](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)

</Quiz>

<Quiz
  qnum={11}
  total={20}
  question="公司的推薦模型包成容器，全年穩定在 Amazon ECS 的 Fargate 上提供推論。團隊已經把任務大小調整到剛好，明年可能把一部分流量搬到 AWS Lambda。現在想承諾一年的用量來換取折扣。應該購買哪一種？"
  options={[
    'SageMaker AI Savings Plans',
    'EC2 Instance Savings Plans',
    'Compute Savings Plans',
    'EC2 預留執行個體',
  ]}
  answer={2}>

**正解：C**

折扣看的是**執行的地方**，不是工作內容。**Compute Savings Plans** 適用於 EC2、**Fargate 和 Lambda**，明年搬家之後，折扣仍然有效。

- **SageMaker AI Savings Plans**：它只適用於 SageMaker AI 的執行個體，這個模型並不在 SageMaker AI 上執行。
- **EC2 Instance Savings Plans**：它的折扣較高，但只限定一個 Region 裡的一種 EC2 系列，不包含 Fargate 和 Lambda。
- **EC2 預留執行個體**：它只適用於 EC2 執行個體，Fargate 的任務不會得到折扣。

官方文件：[Savings Plans 的類型](https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html)

</Quiz>

<Quiz
  qnum={12}
  total={20}
  question="團隊替 4,000 個權杖的系統提示開啟提示快取，檢查點放在系統提示的結尾。一週後，CacheReadInputTokenCount 幾乎是 0，CacheWriteInputTokenCount 卻很高。系統提示的第一行寫著目前的日期和時間（到秒），每分鐘大約有 50 個請求。這個模型至少要 1,024 個權杖才能快取。應該怎麼修改？"
  options={[
    '將快取的保留時間改成 1 小時',
    '在系統提示中間再加一個檢查點',
    '在系統提示加入更多的範例',
    '將時間移到使用者的訊息裡',
  ]}
  answer={3}>

**正解：D**

快取比對的是**從開頭到檢查點的完整內容**，差一個字就算不同。第一行的秒數每次都改變，所以每次都重新寫入。把時間移到系統提示之後，前面的內容就會**完全相同**。

- **延長保留時間**：每分鐘有 50 個請求，5 分鐘已經足夠。內容每次都不同，保留再久也不會命中。
- **再加一個檢查點**：中間的檢查點同樣包含第一行的時間，還是每次都不同。
- **加長提示**：4,000 個權杖已經超過最低長度，再加長只會讓每次寫入更貴。

官方文件：[提示快取](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html)

</Quiz>

<Quiz
  qnum={13}
  total={20}
  question="行銷和客服兩個應用程式在同一個帳戶，使用同一個 Bedrock 模型，也共用同一個 IAM 角色。財務部門要在 Cost Explorer 分別看到兩邊每個月的模型費用。開發團隊可以修改呼叫的程式。哪個做法最合適？"
  options={[
    '在每次呼叫的 requestMetadata 加上應用程式的名稱',
    '在 CloudWatch 依照模型編號各建立一個儀表板',
    '在 AWS Budgets 替兩個應用程式各建立一個預算',
    '各用一個應用程式推論設定檔，並加上標籤',
  ]}
  answer={3}>

**正解：D**

**應用程式推論設定檔**是可以加上標籤的資源。兩個應用程式各自呼叫自己的設定檔，**成本分配標籤**就會跟著進入帳單和 Cost Explorer。

- **requestMetadata**：它只會寫進模型呼叫日誌，適合分析單次請求，不會出現在 Cost Explorer。
- **CloudWatch 儀表板**：兩邊使用同一個模型編號，數字會混在一起，而且指標顯示的是權杖，不是費用。
- **AWS Budgets**：預算也要靠標籤或帳戶來區分費用。沒有標籤，就分不出是哪一個應用程式。

官方文件：[用請求的中繼資料追蹤用量](https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-request-metadata.html)

</Quiz>

<Quiz
  qnum={14}
  total={20}
  question="研究用的代理偶爾會陷入迴圈，十分鐘內就用掉上百美元的權杖。公司已經設定 AWS Budgets，但通知總是在幾小時之後才到。團隊要確保任何一次任務的模型費用都不會超過 5 美元。哪個做法最合適？"
  options={[
    '在代理的迴圈中累計權杖，到達上限時停止任務',
    '將模型的使用方式改成 Provisioned Throughput',
    '在 AWS Budgets 加上預算動作，自動套用拒絕政策',
    '開啟 Cost Anomaly Detection，並以 SNS 通知值班人員',
  ]}
  answer={0}>

**正解：A**

預算看的是**整個帳戶**累積的費用，而且有延遲，管不到單一任務。只有**執行當下**的檢查才能真的停住：每一步累計權杖並換算成費用，到達上限就**結束任務**。

- **Provisioned Throughput**：每小時的費用會固定，沒有任務時也要付錢，而且無法限制單一任務。
- **預算動作**：它的費用資料會晚幾個小時。就算改用幾分鐘就更新的 AI 費用預算，擋下的也是整個帳戶的請求，不是超過 5 美元的那一次任務。
- **Cost Anomaly Detection**：它能發現不尋常的費用，但也是在事後才通知，不會停止任務。

官方文件：[AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)、[什麼是 Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)

</Quiz>

<Quiz
  qnum={15}
  total={20}
  question="訓練任務讀取 S3 時出現 AccessDenied。執行角色的政策允許對這個貯體使用 `s3:GetObject` 和 `s3:ListBucket`，貯體政策也沒有拒絕任何存取。同一個貯體裡，用 SSE-S3 加密的檔案可以正常讀取，只有用客戶自管 KMS 金鑰加密的檔案會失敗。應該先檢查什麼？"
  options={[
    '貯體的封鎖公開存取設定和 ACL',
    '執行角色的 s3:PutObject 權限和前綴',
    '執行角色的 kms:Decrypt 權限和金鑰政策',
    'VPC 的 S3 Gateway 端點和路由表',
  ]}
  answer={2}>

**正解：C**

讀取 SSE-KMS 的物件要通過**兩道權限**：S3 允許讀取，**KMS 允許解密**。角色要有 `kms:Decrypt`，而且**金鑰政策**也要允許這個角色使用金鑰。

- **封鎖公開存取**：它只會擋下公開的存取，不影響帳戶內有權限的角色。
- **s3:PutObject**：它用來寫入物件，失敗的動作是讀取。
- **S3 Gateway 端點**：同一個貯體的其他檔案讀得到，代表網路是通的。網路不通時通常是逾時，不是 AccessDenied。

官方文件：[KMS 的 Decrypt](https://docs.aws.amazon.com/kms/latest/APIReference/API_Decrypt.html)

</Quiz>

<Quiz
  qnum={16}
  total={20}
  question="訓練容器要從 VPC 裡的 Aurora 讀取特徵，再把模型寫到 S3。資安團隊要求容器不能連到網際網路。哪個設定最合適？"
  options={[
    '以 VpcConfig 指定有 NAT 的私有子網路，並建立 S3 端點',
    '以 VpcConfig 指定沒有 NAT 的子網路，並建立 S3 端點',
    '使用預設的網路，並在 Aurora 的安全群組開放連線',
    '開啟網路隔離，並在執行角色加上 Aurora 的權限',
  ]}
  answer={1}>

**正解：B**

容器需要**連到 VPC 裡的資料庫**，所以要設定 **VpcConfig**。子網路**沒有 NAT 閘道**，就沒有通往網際網路的路；S3 則透過 VPC 端點連線。

- **有 NAT 的私有子網路**：資料庫和 S3 都連得到，但容器也能透過 NAT 閘道連到網際網路。
- **預設的網路**：它不在你的 VPC 裡，沒有私有路徑可以連到 Aurora，而且能夠上網。
- **網路隔離**：它能確保容器無法上網，但所有對外連線都會被擋下，連 VPC 裡的 Aurora 也連不到。

官方文件：[在 VPC 中執行訓練任務](https://docs.aws.amazon.com/sagemaker/latest/dg/train-vpc.html)

</Quiz>

<Quiz
  qnum={17}
  total={20}
  question="稽核人員想知道，是哪些 IAM 角色呼叫了詐騙偵測端點。團隊在 CloudTrail 的事件歷史裡，只找到 CreateEndpoint 和 UpdateEndpoint 這類紀錄。端點已經開啟資料擷取。從現在開始，怎麼做才能留下呼叫者的紀錄？"
  options={[
    '建立 CloudTrail 追蹤，並將管理事件保存一年',
    '在 CloudTrail 追蹤中，替這個端點開啟資料事件',
    '將端點的資料擷取改成保存每一筆請求',
    '在 CloudWatch 查看端點的 Invocations 指標',
  ]}
  answer={1}>

**正解：B**

`InvokeEndpoint` 屬於**資料事件**，CloudTrail **預設不記錄**。在追蹤裡替這個端點開啟之後，每次呼叫都會留下角色、時間和來源 IP。

- **保存管理事件**：它可以保存更久，但內容仍然是建立和修改端點的紀錄。
- **資料擷取**：它保存請求和預測的內容，沒有記錄呼叫者的身分。
- **Invocations 指標**：它顯示呼叫了幾次，不會說明是誰呼叫的。

官方文件：[用 CloudTrail 記錄 SageMaker AI 的 API 呼叫](https://docs.aws.amazon.com/sagemaker/latest/dg/logging-using-cloudtrail.html)

</Quiz>

<Quiz
  qnum={18}
  total={20}
  question="團隊要在 Amazon ECS 的正式環境執行一套第三方的文件工具。這套工具只能用 Bearer 權杖呼叫 Amazon Bedrock，不支援 AWS 簽章，但會在每次請求前重新讀取設定檔裡的權杖。資安政策規定，任何憑證的有效時間都不能超過 12 小時。哪個做法最合適？"
  options={[
    '將有 Bedrock 權限的 IAM 角色指定給 ECS 任務',
    '建立 IAM 使用者的存取金鑰，並設定自動輪替',
    '建立長期 Bedrock API 金鑰，並存放在 Secrets Manager',
    '以任務角色定期產生短期 Bedrock API 金鑰',
  ]}
  answer={3}>

**正解：D**

工具只接受 Bearer 權杖，所以需要 **Bedrock API 金鑰**。**短期金鑰**最長 12 小時，權限和產生它的角色相同，用任務角色定期產生並更新檔案就可以了。

- **只使用任務角色**：一般情況下這是最好的做法，但它要靠 AWS 簽章，這套工具不支援。
- **IAM 使用者的存取金鑰**：它必須搭配 AWS 簽章才能使用，沒有輪替就會一直有效。
- **長期 API 金鑰**：長期金鑰的有效時間以天計算，最短也有一天，不符合政策，AWS 也只建議用來試用。

官方文件：[Bedrock API 金鑰](https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys.html)

</Quiz>

<Quiz
  qnum={19}
  total={20}
  question="團隊的推論映像檔放在 Amazon ECR，程式碼放在 GitHub。上個月發生兩件事：映像檔部署三週後，其中一個套件公布了重大漏洞，沒有人發現；另外，有人把含有弱點的程式碼合併到主要分支。團隊想用同一個受管服務解決。應該採取哪些做法？（選兩項）"
  options={[
    '在 Amazon Macie 建立定期的敏感資料探索任務',
    '在 Amazon Inspector 啟用 ECR 映像檔的持續掃描',
    '在 Amazon ECR 啟用基本掃描，於推送映像檔時執行',
    '在 Amazon Inspector 連接 GitHub，於提取請求時掃描',
    '在 Amazon GuardDuty 啟用容器的執行期監控',
  ]}
  answer={[1, 3]}>

**正解：B、D**

**Amazon Inspector** 能涵蓋兩件事：對 ECR 映像檔**持續掃描**，新漏洞公布後會重新檢查；連接 **GitHub** 之後，在提取請求時就檢查程式碼，合併前就能發現弱點。

- **Amazon Macie**：它在 S3 裡尋找個資，和程式碼、映像檔的漏洞無關。
- **ECR 基本掃描**：它只在推送的當下檢查一次。三週後才公布的漏洞，不會自動被發現。
- **GuardDuty 執行期監控**：它找出正在發生的可疑行為，不會列出套件的漏洞，也不會檢查程式碼。

官方文件：[什麼是 Amazon Inspector](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html)、[掃描 ECR 映像檔](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html)

</Quiz>

<Quiz
  qnum={20}
  total={20}
  question="旅行社的助理以 RAG 回答退費問題。測試發現兩件事：有時會加入文件裡沒有的退費條件；有時會把旅客的電話號碼寫進回答。團隊要求：沒有文件根據的回答不能顯示；電話號碼要遮住，其他內容照常顯示。每次呼叫都已經加上 Guardrails。應該再設定哪些項目？（選兩項）"
  options={[
    '敏感資訊過濾，電話號碼的動作設為 ANONYMIZE',
    '字詞過濾，並加入常見的電話號碼開頭',
    '情境依據檢查，並設定依據分數的門檻',
    '拒絕主題，並以文字描述退費條件',
    '敏感資訊過濾，電話號碼的動作設為 BLOCK',
  ]}
  answer={[0, 2]}>

**正解：A、C**

**情境依據檢查**會比對回答和檢索到的段落，分數低於門檻就擋下。電話號碼交給**敏感資訊過濾**，動作選 **ANONYMIZE**，只替換號碼，其他文字保留。

- **字詞過濾**：它比對固定的字詞，適合競爭對手名稱這類清單，沒辦法辨認各種寫法的號碼。
- **拒絕主題**：它會擋下所有談到退費條件的回答，包括有文件根據的正確回答。
- **動作設為 BLOCK**：只要出現電話號碼，整個回答都會被擋下，旅客看不到其他內容。

官方文件：[Amazon Bedrock Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html)

</Quiz>

---

👉 最後挑戰整份模擬考：[MLA 模擬考（65 題）](../exam-prep/mock-exam.md)
