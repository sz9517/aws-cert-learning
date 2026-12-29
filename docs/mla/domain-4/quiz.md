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
  question="客服系統每分鐘送出約 150 個摘要請求到 Amazon Bedrock，每個請求的內容都不同，輸入約 1,000 個權杖，摘要約 250 個，max_tokens 設為 300。配額是每分鐘 20 萬個權杖，InvocationThrottles 已經開始出現。公司下個月會有新的部門加入，請求預計增加一倍。團隊不想增加固定費用。哪個做法最合適？"
  options={[
    '申請提高這個模型的每分鐘權杖配額',
    '購買這個模型的 Provisioned Throughput',
    '將 max_tokens 降到接近摘要的實際長度',
    '為每個請求的系統提示開啟提示快取',
  ]}
  answer={0}>

**正解：A**

用量真的接近上限：150 × (1,000 + 300) = **195,000**，下個月還會加倍。設定裡已經沒有可以省的地方，就應該**申請提高配額**，隨需的單價不會改變。審核需要時間，所以要在流量增加之前提出。

- **Provisioned Throughput**：它能保證處理量，但要依時間付費，沒有請求時也一樣，會增加固定費用。
- **降低 max_tokens**：300 已經接近實際的 250，再降低只能省下很少的配額，還可能截斷摘要。
- **提示快取**：從快取讀取的權杖不計入配額，但這裡的內容都不同，沒有夠長的共同開頭可以快取。

官方文件：[Bedrock 怎麼計算權杖配額](https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html)、[Bedrock 的執行期指標](https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html)

</Quiz>

<Quiz
  qnum={7}
  total={20}
  question="法務工具用 ConverseStream 顯示合約摘要。使用者反映，長合約的摘要常常停在句子中間，短合約則正常。紀錄顯示每次都收到 messageStop，沒有錯誤，護欄也沒有介入。最長的合約加上摘要，只用到內容視窗的三成。最可能的原因是什麼？"
  options={[
    '瀏覽器在串流結束之前就中斷了連線',
    '摘要的長度達到 max_tokens 的上限',
    '合約的內容超過模型的內容視窗',
    '帳戶用完了每分鐘的權杖配額',
  ]}
  answer={1}>

**正解：B**

有收到 `messageStop`，代表串流**完整送達**，中途沒有斷線。長合約需要比較長的摘要，碰到 **max_tokens** 的上限就會被截斷。事件裡的 **stopReason** 是 `max_tokens`，就能確認。

- **連線中斷**：如果是這個原因，就不會收到結尾的 `messageStop`。
- **超過內容視窗**：題目說明只用到三成，離內容視窗的上限還很遠。
- **配額用完**：超過配額的請求會直接收到限流錯誤，不會先回傳一半的內容。

官方文件：[Bedrock 的執行期指標](https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html)、[Bedrock 怎麼計算權杖配額](https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html)

</Quiz>

<Quiz
  qnum={8}
  total={20}
  question="團隊把代理部署在 AgentCore Runtime。稽核部門要求，每一次 Bedrock 模型呼叫的完整提示和完整回應，都要保存在 S3，保留三年。目前在 CloudWatch 只看得到呼叫次數、延遲和權杖數量。團隊不想修改代理的程式。應該怎麼做？"
  options={[
    '在 Runtime 改用 Strands Agents 框架',
    '在代理的程式中加入 ADOT',
    '在 Bedrock 啟用模型呼叫日誌',
    '在 CloudTrail 啟用資料事件',
  ]}
  answer={2}>

**正解：C**

**模型呼叫日誌**是 Bedrock 的帳戶設定，開啟之後會把每次呼叫的**完整輸入和輸出**寫到 S3 或 CloudWatch Logs，不用修改程式。它預設是關閉的，所以只會從開啟之後開始記錄。檔案在 S3 會一直保留到被刪除，可以用生命週期規則在滿三年之後刪除。

- **更換框架**：要重寫代理，也不會因此把內容保存到 S3。
- **ADOT**：它記錄每一步的順序和時間，用來找出慢在哪裡，而且要修改代理的程式。
- **CloudTrail 資料事件**：CloudTrail 只記錄誰在什麼時候呼叫，不會保存提示和回應的內容。InvokeModel 和 Converse 是管理事件，預設就有紀錄，不必另外開啟資料事件。

官方文件：[監控 Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring.html)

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
  question="影像分類模型全天穩定收到每秒 60 個請求，每個請求要在 300 毫秒內回應。壓力測試的結果：ml.c7i.xlarge 每小時 0.25 美元，延遲 180 毫秒，每秒最多 8 個請求；ml.g5.xlarge 每小時 1.40 美元，延遲 15 毫秒，每秒最多 200 個請求。任何一個可用區故障時，剩下的執行個體都要能處理全部流量。符合要求而且費用最低的是哪一種？"
  options={[
    '兩台 ml.c7i.xlarge，分散在兩個可用區',
    '兩台 ml.g5.xlarge，分散在兩個可用區',
    '一台 ml.c7i.xlarge，並設定自動擴展',
    '一台 ml.g5.xlarge，並設定自動擴展',
  ]}
  answer={1}>

**正解：B**

CPU 機型每秒只能處理 8 個請求。60 ÷ 8 = 7.5，所以一個可用區就要 8 台，兩個可用區共 16 台，每小時 4.00 美元。GPU 一台就能處理全部流量，兩個可用區各一台是 2 × 1.40 = **2.80 美元**。流量夠大時，**單價高的機型反而便宜**。

- **兩台 CPU 機型**：兩台每秒合計只能處理 16 個請求，遠低於 60 個。
- **一台 CPU 機型**：流量全天都需要 8 台，擴展之後費用比兩台 GPU 低，但只要一個可用區故障，剩下的台數就不夠。
- **一台 GPU 機型**：平常處理得完，但那個可用區故障時服務會中斷，自動擴展也要好幾分鐘才能補上。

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
  question="內部助理替 4,000 個權杖的系統提示開啟提示快取，檢查點放在系統提示的結尾，保留時間使用預設值。系統提示的第一行寫著今天的日期，其他內容固定不變。使用者不多，平均每 20 分鐘才有一個請求。一週後，CacheReadInputTokenCount 幾乎是 0，CacheWriteInputTokenCount 卻很高。這個模型至少要 1,024 個權杖才能快取，也可以選擇較長的保留時間。應該怎麼修改？"
  options={[
    '將日期移到使用者的訊息裡',
    '在系統提示加入更多的範例',
    '在系統提示中間再加一個檢查點',
    '將快取的保留時間改成 1 小時',
  ]}
  answer={3}>

**正解：D**

預設的快取只要 **5 分鐘**沒有被讀取就會過期，而請求平均每 20 分鐘才來一次，所以每次都要重新寫入。改成 **1 小時**之後，每次讀取還會重新計時，大部分的請求都能用到快取。

- **移動日期**：日期一天只改變一次，一天最多讓快取失效一次，不是主要的原因。
- **加入更多範例**：4,000 個權杖已經超過最低的 1,024，更長的提示只會增加寫入的費用。
- **增加檢查點**：檢查點再多，5 分鐘沒有請求之後，快取還是會過期。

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
  question="研發帳戶有十幾個團隊，用各種工具呼叫 Amazon Bedrock，其中很多是無法修改的第三方軟體。公司希望整個帳戶每月的模型費用控制在 2,000 美元左右，達到上限時自動停止新的呼叫，不需要人員處理。晚幾個小時才生效、多花一點費用都可以接受。哪個做法最合適？"
  options={[
    '在 AWS Budgets 加上預算動作，自動套用拒絕政策',
    '將模型的使用方式改成 Provisioned Throughput',
    '在代理的迴圈中累計權杖，到達上限時停止任務',
    '開啟 Cost Anomaly Detection，並以 SNS 通知值班人員',
  ]}
  answer={0}>

**正解：A**

要控制的是**整個帳戶的每月總額**，又不能修改程式，適合用 **AWS Budgets 的預算動作**：費用達到門檻時，自動替 IAM 角色套用拒絕呼叫模型的政策。不能等幾個小時的時候，可以改用更新更快的 AI 費用預算。

- **Provisioned Throughput**：它依時間收取固定的費用，也不會阻止其他的隨需呼叫。
- **在程式中累計權杖**：它能精確控制單一任務，但每個程式都要修改，第三方軟體做不到。
- **Cost Anomaly Detection**：它找出不尋常的花費並通知人員，不會停止呼叫，也不是固定的上限。

官方文件：[AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)

</Quiz>

<Quiz
  qnum={15}
  total={20}
  question="訓練任務讀取 S3 時出現 AccessDenied。執行角色的政策允許對這個貯體使用 s3:GetObject 和 s3:ListBucket，貯體政策也沒有拒絕任何存取。同一個貯體裡，用 SSE-S3 加密的檔案可以正常讀取，只有用客戶自管 KMS 金鑰加密的檔案會失敗。應該先檢查什麼？"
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
  question="法規要求銀行保存詐騙偵測端點每一次判斷的輸入特徵和輸出分數，保留七年，供日後說明。這個 SageMaker AI 端點已經開啟資料擷取，抽樣比例是 20%。從現在開始，怎麼做才能符合要求？"
  options={[
    '建立 CloudTrail 追蹤，並將管理事件保存七年',
    '將端點的資料擷取改成保存每一筆請求',
    '在 CloudTrail 追蹤中，替這個端點開啟資料事件',
    '在 CloudWatch 保存端點的 Invocations 指標',
  ]}
  answer={1}>

**正解：B**

**資料擷取**會把請求和回應的內容寫到 S3。目前只抽樣 20%，有八成的判斷沒有留下紀錄，所以要把抽樣比例改成 **100%**。檔案在 S3 會一直保留到被刪除：用 S3 Object Lock 防止提早刪除，滿七年再由生命週期規則刪除。

- **管理事件**：它記錄端點的建立和修改，不包含每一次推論。
- **資料事件**：它記錄是哪個角色在什麼時候呼叫，不會保存特徵和分數。
- **Invocations 指標**：它只有呼叫的次數，沒有每次的內容。

官方文件：[Model Monitor 停止開放新客戶後的替代做法](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html)、[用 CloudTrail 記錄 SageMaker AI 的 API 呼叫](https://docs.aws.amazon.com/sagemaker/latest/dg/logging-using-cloudtrail.html)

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
