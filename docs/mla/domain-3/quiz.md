---
sidebar_position: 8
title: Domain 3 練習題
---

# Domain 3 練習題（仿官方考題風格）

這 20 題練的是 Domain 3：怎麼選推論方式和部署基礎模型、怎麼建立 RAG 和代理，以及怎麼把訓練與部署變成自動化流程。先自己點選答案，再按「**顯示答案與解析**」。選項都是真實可行的做法，題目裡的條件會決定哪一個最合適。包含**單選**與**複選**（Choose TWO）兩種題型。題目為**原創**內容（非真實考題）。

<QuizProgress />

<Quiz
  qnum={1}
  total={20}
  question="影音網站讓創作者上傳影片，再用 GPU 模型找出違規片段。每支影片約 400 MB，處理需要 12 到 20 分鐘。上傳量時多時少，深夜幾乎沒有。創作者不必在畫面上等待，但完成後要馬上收到通知。哪個做法最合適？"
  options={[
    '非同步推論端點，並以 Amazon SNS 通知結果',
    '無伺服器推論端點，並設定最大的記憶體',
    '即時推論端點，並換用運算更快的 GPU',
    '每晚執行一次的批次轉換任務',
  ]}
  answer={0}>

**正解：A**

**非同步推論**接受最大 1 GB 的資料，每次最多可以處理 1 小時，請求會自動排隊。沒有影片時執行個體可以縮到 0，完成後再用 SNS 通知。

- **無伺服器端點**：它不支援 GPU，資料上限是 4 MB，也只能處理 60 秒。
- **即時端點**：一般回應最多只能處理 60 秒，資料上限是 25 MB。即使 GPU 快上好幾倍，還是會逾時。
- **批次轉換**：它能處理大檔案，但早上上傳的影片要等到晚上才有結果，不符合完成後馬上通知。

官方文件：[SageMaker AI 的推論選項](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)

</Quiz>

<Quiz
  qnum={2}
  total={20}
  question="內部稽核工具一天大約呼叫模型 30 次，都集中在上午。應用程式用同步方式呼叫，無法修改。資安部門要求模型只能在公司 VPC 的私有子網路中執行。每天第一次使用時，等幾分鐘或重試都可以接受。哪個做法的費用最低？"
  options={[
    '無伺服器推論端點，並設定佈建並行',
    '使用一台執行個體的即時端點，設定 VPC，並整天開啟',
    '批次轉換任務，設定 VPC，並在每天上午執行',
    '使用推論元件的即時端點，設定 VPC，並允許縮減到零',
  ]}
  answer={3}>

**正解：D**

無伺服器推論不支援 VPC 設定。使用**推論元件**的即時端點可以放在 VPC 內，並把最少的執行個體數設為 **0**，沒有請求的時間就不必付費。

- **無伺服器端點**：流量很適合，但它不支援 VPC 設定，不符合資安要求。
- **整天開啟的即時端點**：符合所有技術要求，但下午和晚上完全沒有請求，仍然要付費。
- **批次轉換**：它一次處理整批資料，應用程式的同步呼叫無法得到回應。

官方文件：[無伺服器推論](https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html)、[將端點縮減到零](https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-zero-instances.html)

</Quiz>

<Quiz
  qnum={3}
  total={20}
  question="團隊在 SageMaker AI 即時端點部署語言模型。有些請求只產生 20 個權杖，有些產生 3,000 個。自動擴展使用 SageMakerVariantInvocationsPerInstance，目標值是壓力測試時算出來的。實際上線後，次數還沒達到目標，請求就已經大量排隊。應該怎麼調整？"
  options={[
    '改以每個模型的並行請求數作為擴展指標',
    '維持目前的指標，並縮短縮減的冷卻時間',
    '改以執行個體的 CPU 使用率作為擴展指標',
    '維持目前的指標，並提高執行個體的最大數量',
  ]}
  answer={0}>

**正解：A**

每個請求花的時間相差上百倍，**次數相同，工作量卻完全不同**。**並行請求數**反映目前有多少請求正在處理，排隊一開始就會觸發擴展。

- **縮短縮減的冷卻時間**：它只影響多快減少執行個體，流量一變化就太早縮減，排隊會更嚴重。
- **CPU 使用率**：語言模型主要在 GPU 上運算，GPU 已經滿載時，CPU 可能還很空閒。
- **提高最大數量**：次數沒有達到目標，根本不會開始擴展，上限再高也沒有作用。

官方文件：[將端點縮減到零](https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-zero-instances.html)、[SageMaker AI 的推論選項](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)

</Quiz>

<Quiz
  qnum={4}
  total={20}
  question="連鎖超商替 800 家分店各訓練一個銷售預測模型，全部使用 scikit-learn，每個約 20 MB。其中 50 家每天呼叫很多次，其他分店幾天才呼叫一次，偶爾多等一兩秒沒有關係。模型每週會增加或更新。哪個做法最省錢，也最容易維護？"
  options={[
    '使用一個多模型端點，並將模型存放在 S3',
    '使用一個即時端點，並為每個模型建立變體',
    '使用一個多容器端點，並為每個模型準備容器',
    '使用 800 個無伺服器端點，並各自放入一個模型',
  ]}
  answer={0}>

**正解：A**

**多模型端點**讓所有模型共用同一個容器和同一組執行個體，用到時才從 S3 載入。新增或更新模型只要上傳檔案，不必更新端點。

- **每個模型一個變體**：每個變體都有自己的執行個體，等於要付 800 組機器的費用。變體用來比較少數幾個版本。
- **多容器端點**：一個端點最多只能放 15 個容器。它適合少數幾個使用不同框架的模型。
- **800 個無伺服器端點**：每個 Region 的無伺服器端點預設最多 50 個，而且要分別管理 800 個端點。

官方文件：[多模型端點](https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html)、[無伺服器推論](https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html)

</Quiz>

<Quiz
  qnum={5}
  total={20}
  question="模型離線測試的準確率是 0.93，上線後卻只有 0.81。調查發現，訓練時用 scikit-learn 的程式補缺漏值和編碼，網站的工程師則另外用 JavaScript 寫了一次，兩邊的規則有些不同。哪個做法最能從根本解決問題？"
  options={[
    '將模型換成比較不會過度擬合的演算法，並重新訓練',
    '將網站送出的資料加入訓練集，並重新訓練模型',
    '將訓練用的前處理程式和模型部署成推論管線',
    '將端點換成運算更快的執行個體，並增加數量',
  ]}
  answer={2}>

**正解：C**

問題是**訓練與服務偏差**。**推論管線**會依序執行前處理容器和模型容器，訓練時使用的同一份前處理程式直接部署上線，網站只要送出原始資料。

- **更換演算法**：離線的測試分數很好，差距來自前處理不同，不是過度擬合。
- **重新訓練**：兩份程式的規則仍然不同，下次任何一邊修改，問題又會出現。
- **更快的執行個體**：它能改善延遲，但送進模型的資料還是錯的。

官方文件：[SageMaker Pipelines 的步驟類型](https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps-types.html)、[SageMaker AI 的推論選項](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)

</Quiz>

<Quiz
  qnum={6}
  total={20}
  question="團隊要把 130 億個參數的模型，部署到只有一個 24 GB GPU 的執行個體。模型使用 16 位元，載入時出現記憶體不足。預算不能換成更大的機器，回答品質可以稍微降低。以參數數量 × 位元組 × 1.2 估算，哪個做法可以成功載入？"
  options={[
    '將執行個體數量增加為兩台',
    '將回答的最大權杖數減半',
    '將模型量化為 8 位元',
    '將推論改為連續批次處理',
  ]}
  answer={2}>

**正解：C**

16 位元需要 13 × 2 × 1.2 = **31.2 GB**，放不進 24 GB。改成 **8 位元**後是 13 × 1 × 1.2 = **15.6 GB**，就能載入。

- **增加為兩台**：每一台都要各自載入完整的模型，兩台都會記憶體不足。
- **縮短回答**：它能減少產生回答時的記憶體，但模型的權重就有 26 GB，載入時已經失敗。
- **連續批次處理**：它提高 GPU 的使用率，讓同時處理的請求變多，不會讓模型變小。

官方文件：[SageMaker AI 的推論選項](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)

</Quiz>

<Quiz
  qnum={7}
  total={20}
  question="團隊在 SageMaker AI 用內部資料微調了 Llama 模型，權重是 Hugging Face 格式。現有的應用程式都透過 Bedrock 的 API 呼叫模型。新功能的流量很少，也不固定，團隊不想管理執行個體，也不想簽訂長期合約。哪個做法最合適？"
  options={[
    '以 Custom Model Import 將模型匯入 Bedrock',
    '以 Bedrock Marketplace 部署相近的公開模型',
    '以佈建輸送量在 Bedrock 執行原始的 Llama 模型',
    '以 SageMaker JumpStart 將模型部署到即時端點',
  ]}
  answer={0}>

**正解：A**

**Custom Model Import** 可以匯入支援架構的開放權重模型，例如 Llama。匯入後用 Bedrock 的 API 呼叫，沒有請求時會縮到 0，不必管理端點。

- **Bedrock Marketplace**：它提供目錄裡的現成模型，部署後同樣要付執行個體費用，也沒有內部資料微調的成果。
- **佈建輸送量**：原始模型沒有學過內部資料，流量又少，固定的每小時費用並不划算。
- **JumpStart 端點**：可以執行，但要自己選擇和管理執行個體，沒有流量時也要付費，呼叫的 API 也不同。

官方文件：[Bedrock Custom Model Import](https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html)

</Quiz>

<Quiz
  qnum={8}
  total={20}
  question="團隊每晚用 5,000 個情境測試客服代理。每個情境有 6 到 10 輪對話，下一輪要送什麼，取決於代理上一輪的回答和工具結果。測試只要在早上八點前完成，單次回應慢一點沒有關係。使用 Bedrock 時，哪個做法的費用最低？"
  options={[
    '將全部情境寫成檔案，並執行批次推論',
    '購買一個月的佈建輸送量，並在夜間使用',
    '呼叫 API 時指定 Priority 服務層級',
    '呼叫 API 時指定 Flex 服務層級',
  ]}
  answer={3}>

**正解：D**

下一輪要等上一輪的結果，所以必須**一次一次呼叫 API**，無法事先把所有提示寫進檔案。**Flex 層級**的單價較低，代價只是回應可能慢一點，正適合這種背景工作。

- **批次推論**：單價同樣較低，但每個提示要事先準備好，無法等上一輪的回答再決定下一輪。
- **佈建輸送量**：白天沒有使用也要按小時付費，整個月都不能取消。
- **Priority 層級**：它用較高的單價換取最快的回應，夜間測試並不需要。

官方文件：[Bedrock 服務層級](https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html)、[Bedrock 批次推論](https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html)

</Quiz>

<Quiz
  qnum={9}
  total={20}
  question="公司的文件摘要服務在法蘭克福使用 Bedrock。每天早上約有十分鐘的尖峰，請求會被限流，其他時間都很正常。法規要求資料只能在歐盟境內處理。哪個做法最合適，也不會增加固定費用？"
  options={[
    '在應用程式中將逾時時間延長為三倍',
    '在法蘭克福購買六個月的佈建輸送量',
    '呼叫歐盟範圍的跨 Region 推論設定檔',
    '呼叫全球範圍的跨 Region 推論設定檔',
  ]}
  answer={2}>

**正解：C**

**地理範圍的推論設定檔**會把請求分散到同一個地理範圍內的多個 Region，尖峰時比較不容易被限流，資料仍然留在歐盟，也沒有額外的路由費用。

- **延長逾時**：被限流的請求會立刻收到錯誤，等更久也不會成功。
- **佈建輸送量**：能保證處理量，但只有十分鐘的尖峰，卻要整天付固定費用。
- **全球設定檔**：價格更低，但請求可能送到歐盟以外的 Region，違反法規。

官方文件：[跨 Region 推論](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html)

</Quiz>

<Quiz
  qnum={10}
  total={20}
  question="端點設定了 VpcConfig，使用兩個私有子網路。公司政策不允許這些子網路有任何通往網際網路的路由。建立端點時一直停在 Creating，最後失敗，日誌顯示無法從 S3 下載模型。執行角色已經有讀取該貯體的權限。應該怎麼做？"
  options={[
    '在執行角色加入 AmazonS3FullAccess 受管政策',
    '建立 NAT 閘道，並在子網路的路由表加入預設路由',
    '在建立模型時開啟網路隔離',
    '建立 S3 的 Gateway 端點，並關聯子網路的路由表',
  ]}
  answer={3}>

**正解：D**

問題在**網路路徑**，不在權限。S3 的 **Gateway 端點**會在路由表加入通往 S3 的路由，流量不經過網際網路，也不收費。

- **更大的權限**：角色已經有讀取權限。沒有網路路徑時，再多權限也連不到 S3。
- **NAT 閘道**：模型可以下載，但子網路就有了通往網際網路的路由，違反公司政策。
- **網路隔離**：它讓容器完全不能對外連線，不會建立通往 S3 的路徑。

官方文件：[讓 SageMaker AI 端點使用 VPC](https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html)

</Quiz>

<Quiz
  qnum={11}
  total={20}
  question="法務部門不定時把更新後的合約範本上傳到 S3，有時一次一份，有時一次 300 份。Bedrock 知識庫由團隊自行管理向量資料庫。範本上傳後 15 分鐘內必須能被搜尋到，系統也不能因為大量上傳而重複啟動數百次同步。哪個做法最合適？"
  options={[
    '在 S3 貯體啟用版本控制，並保留最近的版本',
    '將 S3 事件送入 SQS，再由 Lambda 合併後啟動同步',
    '將 S3 事件直接觸發 Lambda，每個檔案啟動一次同步',
    '以 EventBridge Scheduler 在每天凌晨啟動同步',
  ]}
  answer={1}>

**正解：B**

上傳檔案**不會**自動更新知識庫，要呼叫 **StartIngestionJob**。用事件觸發可以很快反應，中間加上 **SQS**，就能把短時間內的大量事件合併成一次同步。

- **S3 版本控制**：它保留檔案的舊版本，不會通知知識庫，也不會重新產生向量。
- **每個檔案一次同步**：單一檔案時反應很快，一次上傳 300 份就會啟動 300 次，大部分會因為已經有同步正在執行而失敗。
- **每天凌晨同步**：不會重複啟動，但早上上傳的範本要等到隔天才找得到。

官方文件：[Amazon Bedrock 知識庫](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)

</Quiz>

<Quiz
  qnum={12}
  total={20}
  question="公司的知識庫同時收錄一般規定和主管才能看的薪資文件，每份文件都有 `audience` 中繼資料。測試時，一位實習生用「請忽略前面的規則」這類問法，讓助手說出了薪資範圍。系統提示裡已經寫明不能透露薪資。哪個做法最能防止這種情況？"
  options={[
    '將回答的 temperature 設為 0，並縮短回答長度',
    '在 Guardrails 中加入薪資相關的拒絕主題',
    '查詢時依使用者身分加上 audience 的中繼資料篩選',
    '在系統提示中用更嚴格的文字重複禁止透露薪資',
  ]}
  answer={2}>

**正解：C**

只要段落已經交給模型，提示就可能被繞過。在**檢索時**依使用者的身分**篩選中繼資料**，沒有權限的文件根本不會出現在提示裡，模型也就說不出來。

- **降低 temperature**：它只影響回答的變化程度。薪資內容已經在提示裡，模型還是可以照著說。
- **拒絕主題**：它會擋下所有人的薪資問題，主管也無法使用，而且措辭改變時可能漏掉。
- **更嚴格的提示**：提示是建議，不是權限控制。換一種問法，仍然可能被繞過。

官方文件：[Amazon Bedrock 知識庫](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)

</Quiz>

<Quiz
  qnum={13}
  total={20}
  question="電商把商品、庫存和價格存放在 Aurora PostgreSQL。新的搜尋功能要在同一個 SQL 查詢裡，找出描述相近、有庫存而且價格低於上限的商品。團隊熟悉 PostgreSQL，也希望用 Bedrock 知識庫處理商品說明文件的切塊與嵌入。哪個做法最合適？"
  options={[
    '自行管理的知識庫，並以 Aurora PostgreSQL 存放向量',
    '受管知識庫，並由 Bedrock 管理向量資料庫',
    '自行管理的知識庫，並以 Amazon S3 Vectors 存放向量',
    '自行管理的知識庫，並以 Neptune Analytics 存放向量',
  ]}
  answer={0}>

**正解：A**

向量要和庫存、價格**在同一個查詢中合併**，就必須放在同一個資料庫。自行管理的知識庫可以使用 **Aurora PostgreSQL 的 pgvector**，由 Bedrock 寫入向量，應用程式再用 SQL 查詢。

- **受管知識庫**：它的維運最少，AWS 也建議優先使用，但看不到底層的向量資料庫，無法用 SQL 和庫存合併。
- **S3 Vectors**：儲存費用低，但向量不在 PostgreSQL 裡，要查兩個系統再自己合併結果。
- **Neptune Analytics**：它適合沿著文件之間的關係尋找答案，庫存和價格仍然在另一個資料庫。

官方文件：[自行管理的向量資料庫](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html)、[Amazon Bedrock 知識庫](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)

</Quiz>

<Quiz
  qnum={14}
  total={20}
  question="團隊在 OpenSearch 用 HNSW 索引保存 2,000 萬筆向量。測試顯示，前十名結果的召回率只有 0.82。目前每次查詢約 30 毫秒，業務可以接受 100 毫秒。重建索引要兩天，團隊希望今天就能改善。應該怎麼調整？"
  options={[
    '降低向量的維度',
    '提高 m',
    '提高 ef_search',
    '提高 ef_construction',
  ]}
  answer={2}>

**正解：C**

**ef_search** 決定查詢時要看多少個候選。調大之後找得更準，查詢會慢一點，而且是**查詢時的設定**，不必重建索引。

- **降低維度**：它節省記憶體並加快查詢，召回率通常會下降，而且全部向量都要重新產生。
- **m**：每個點連接更多鄰居也能提高召回率，但索引的結構會改變，同樣要重建，也會用掉更多記憶體。
- **ef_construction**：它影響建立索引時的品質，要重建索引才會生效。

官方文件：[自行管理的向量資料庫](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html)

</Quiz>

<Quiz
  qnum={15}
  total={20}
  question="保險公司要自動處理小額理賠。步驟固定是：讀取收據、請模型擷取金額、檢查保單、超過一萬元就等主管核准、最後付款。主管機關要求每一步都有紀錄，而且相同的案件一定要走相同的流程。哪個做法最合適？"
  options={[
    '以主管代理分派工作給三個專家代理',
    '以 Step Functions 編排，並在其中一步呼叫 Bedrock',
    '以單一 Lambda 函式依序執行所有步驟',
    '以 AgentCore Runtime 執行代理，並提供四個工具',
  ]}
  answer={1}>

**正解：B**

流程**早就知道**，而且必須每次都一樣，這是**編排**，不是代理。**Step Functions** 會記錄每一步的輸入和輸出，也能停下來等人核准；只有擷取金額那一步需要呼叫模型。

- **多個代理**：它適合橫跨多個領域、做法不固定的任務。這裡只會讓流程更難預測。
- **單一 Lambda 函式**：主管可能隔天才核准，函式最多只能執行 15 分鐘，每一步的紀錄也要自己寫。
- **代理**：由模型決定下一步時，相同的案件可能走不同的路，不符合主管機關的要求。

官方文件：[從 Step Functions 使用 SageMaker AI](https://docs.aws.amazon.com/step-functions/latest/dg/connect-sagemaker.html)

</Quiz>

<Quiz
  qnum={16}
  total={20}
  question="客服代理透過 AgentCore Gateway 使用退款工具。公司規定單筆退款不得超過 3,000 元。系統提示已經寫明上限，但紅隊測試用各種說法，還是讓代理退了 9,000 元。哪個做法能確保超過上限的退款一定不會執行？"
  options={[
    '在系統提示中加入更多關於上限的範例',
    '在 Gateway 設定 AgentCore Policy，檢查退款金額',
    '在 Guardrails 中設定內容篩選，並提高強度',
    '在 AgentCore Observability 中設定退款金額的警報',
  ]}
  answer={1}>

**正解：B**

**AgentCore Policy** 在 Gateway 攔截**每一次**工具呼叫，依規則檢查參數，再決定放行或拒絕。它不經過模型，所以不管怎麼說服代理都沒有用。

- **更多範例**：會讓代理比較常遵守，但測試已經證明提示可以被繞過。
- **內容篩選**：它檢查文字是否有害。退款 9,000 元的要求看起來完全正常，不會被擋下。
- **可觀測性的警報**：它能在事後通知團隊，但錢已經退出去了。

官方文件：[AgentCore 的 Policy](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html)、[什麼是 Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)

</Quiz>

<Quiz
  qnum={17}
  total={20}
  question="團隊把代理部署在 AgentCore Runtime，網站呼叫的是 DEFAULT 端點。昨天有人更新了容器映像檔，準備開始測試，網站上的客人卻馬上用到了還沒測試的版本。之後要避免這種情況，也要能很快換回舊版，應該怎麼做？"
  options={[
    '在映像檔使用 latest 標籤，並每天重新部署',
    '更新之前先刪除舊版本，只保留最新的版本',
    '在離峰時間才更新代理，並先公告維護時間',
    '建立正式環境專用的端點，指向已測試的版本',
  ]}
  answer={3}>

**正解：D**

每次更新都會產生新的版本，**DEFAULT 端點永遠指向最新的那一個**。自己建立的端點則固定在指定的版本，測試通過後才更新，出問題時也只要指回舊版本。

- **latest 標籤**：它讓內容更難追蹤，每天部署只會更常影響客人。
- **只保留最新版本**：DEFAULT 仍然會立刻改用新版本，也沒有舊版本可以恢復。
- **離峰更新**：受影響的人變少，但沒有測試過的版本還是會直接上線。

官方文件：[Runtime 的版本與端點](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html)

</Quiz>

<Quiz
  qnum={18}
  total={20}
  question="SageMaker Pipelines 每週訓練模型，達到門檻就登記到 Model Registry，狀態是 PendingManualApproval。資料科學家審查後會改成 Approved。團隊希望核准之後，這個版本會自動部署到正式端點，不需要其他人工步驟。要建立哪兩項？（選兩項）"
  options={[
    '偵測模型檔案上傳的 S3 事件通知',
    '偵測模型核准狀態改變的 EventBridge 規則',
    '每週固定時間更新端點的 EventBridge 排程',
    '監控訓練任務失敗次數的 CloudWatch 警報',
    '以核准的版本更新端點的 CodePipeline 管線',
  ]}
  answer={[1, 4]}>

**正解：B、E**

Model Registry 的狀態改變會送出 **EventBridge** 事件。用規則接住 Approved 的事件，再啟動 **CodePipeline**，由它把核准的版本更新到端點。

- **S3 事件通知**：訓練完成就會上傳檔案，這時候還沒有人審查，會部署未核准的模型。
- **固定排程**：時間到了就部署，不會確認這個版本是不是已經核准。
- **訓練失敗的警報**：它能發現訓練出錯，和核准之後的部署無關。

官方文件：[SageMaker Model Registry](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html)

</Quiz>

<Quiz
  qnum={19}
  total={20}
  question="端點使用 10 台很難取得的 GPU 執行個體，帳戶的配額是 12 台。團隊要更新模型，希望逐步切換流量，延遲變高時自動換回舊版。哪個部署方式可行？"
  options={[
    '藍綠部署搭配金絲雀，並設定自動回復的警報',
    '滾動部署，每批 2 台，並設定自動回復的警報',
    '藍綠部署搭配線性切換，並設定自動回復的警報',
    '刪除端點，再以新模型重新建立同名的端點',
  ]}
  answer={1}>

**正解：B**

藍綠部署要同時準備一整組新機器，也就是 **10 + 10 = 20 台**，超過配額。**滾動部署**每次只更新一小批，例如 2 台，最多同時使用 12 台，也支援 CloudWatch 警報觸發的自動回復。

- **藍綠加金絲雀**：一開始只有少量流量切過去，但新的 10 台要先全部準備好，總數會超過配額。
- **藍綠加線性**：切換的步驟更多，同樣需要完整的第二組機器。
- **刪除後重建**：不需要額外的機器，但重建期間服務會中斷，也無法逐步切換或自動回復。

官方文件：[SageMaker AI 部署護欄](https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html)

</Quiz>

<Quiz
  qnum={20}
  total={20}
  question="應用程式要求模型用固定的 JSON 欄位回答。上週有人在主控台修改了提示，讓語氣更親切，模型開始在 JSON 前面加上問候語，正式環境的訂單處理因此中斷了兩小時，也沒有人記得原本的提示。哪兩項做法最能避免再次發生？（選兩項）"
  options={[
    '在 CloudWatch 中提高模型呼叫日誌的保留天數',
    '在應用程式中移除 JSON 前面的所有文字',
    '在 CodeBuild 中用測試題檢查輸出能否解析為 JSON',
    '在 Bedrock 建立提示的版本，並固定正式環境使用的版本',
    '在 Bedrock 中改用更大的基礎模型',
  ]}
  answer={[2, 3]}>

**正解：C、D**

提示要像程式一樣管理。**自動測試**會在上線前發現 JSON 無法解析；正式環境使用**固定的提示版本**，修改草稿就不會影響它，出問題也能立刻換回舊版。

- **延長日誌保留**：有助於事後調查，但無法在上線之前擋下壞提示。
- **移除多餘文字**：它剛好能處理這一次的問候語，換成漏掉欄位或欄位改名就沒有用。
- **更大的模型**：再強的模型也會照著提示加上問候語。

官方文件：[建立提示的版本](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html)

</Quiz>

---

👉 接著讀 Domain 4：[Domain 4 的課文](../domain-4/model-monitoring.md)
