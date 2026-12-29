---
sidebar_position: 6
title: Domain 4 閃卡
---

# Domain 4 閃卡

點一下卡片即可翻開說明。這頁把 Domain 4「維運、監控與安全」濃縮成一張張小卡，讀完五篇課文後用來複習最有效率。

## 監控模型

<Flashcards>
  <Flashcard term="ModelLatency vs OverheadLatency">ModelLatency 是模型容器花的時間，太高就換機器或縮小模型。OverheadLatency 是模型以外的時間，無伺服器端點的冷啟動會讓它變高。</Flashcard>
  <Flashcard term="資料擷取">把端點收到的請求和預測存到 S3，供之後分析漂移。內容含有真實資料，要加密並限制權限。</Flashcard>
  <Flashcard term="PSI">比較兩個分布差多少。小於 0.1 穩定，0.1 到 0.25 要注意，大於 0.25 要調查。超過門檻先確認不是上游資料壞掉，再重新訓練。</Flashcard>
  <Flashcard term="資料漂移 vs 概念漂移">資料漂移是輸入的分布改變，不需要答案就能發現。概念漂移是同樣的輸入對應到不同的答案，要有實際答案才看得出來。</Flashcard>
  <Flashcard term="答案很久才知道">先監控輸入和預測分數的分布，再找代理指標，並抽樣請專家判斷。</Flashcard>
  <Flashcard term="A/B 測試的分組">變體權重是每次請求隨機分配。要讓同一位使用者固定看到同一版，由應用程式指定 TargetVariant。</Flashcard>
</Flashcards>

## 生成式 AI 與代理的觀測

<Flashcards>
  <Flashcard term="TimeToFirstToken vs InvocationLatency">前者是看到第一個字的時間，影響使用者的感受；後者是到最後一個字的時間，影響後續的程式。</Flashcard>
  <Flashcard term="max_tokens 與限流">請求開始時，Bedrock 就先扣除「輸入 ＋ max_tokens」的配額。設得太大，用量不高也會被限流。</Flashcard>
  <Flashcard term="模型呼叫日誌">保存完整的輸入和輸出，預設關閉。開啟前先設定加密、遮蔽和保留期限。</Flashcard>
  <Flashcard term="工作階段、追蹤、區段">工作階段是整段對話，追蹤是其中一次提問到回答，區段是其中一個步驟。</Flashcard>
  <Flashcard term="AgentCore Observability">基本指標自動提供，但不包含權杖用量。要看到權杖和代理內部的每一步，程式要加上 ADOT，並先啟用 CloudWatch Transaction Search。</Flashcard>
  <Flashcard term="stopReason 是 max_tokens">回答被長度上限截斷。它不會產生錯誤，要自己監控。</Flashcard>
  <Flashcard term="線上評估">AgentCore Evaluations 從正式流量抽樣，持續替工具選擇和目標達成打分數。</Flashcard>
</Flashcards>

## 成本與效能

<Flashcards>
  <Flashcard term="推論機型的選擇順序">先試 CPU，延遲不合格才用 GPU，流量大又穩定再評估 Inferentia。比較每一百萬次的費用，不是每小時的價格。</Flashcard>
  <Flashcard term="SageMaker AI Savings Plans">最多省 64%，承諾 1 或 3 年。換機型、換 Region，或從訓練改成推論都適用。Compute Savings Plans 不包含 SageMaker AI。</Flashcard>
  <Flashcard term="提示快取的順序">工具說明、系統提示、對話內容。固定的放前面，會變的放後面。前面改一個字，後面全部失效。</Flashcard>
  <Flashcard term="應用程式推論設定檔">替每個應用程式建立一個並加上標籤，就能在 Cost Explorer 分開看模型費用。</Flashcard>
  <Flashcard term="AWS Budgets 的限制">一般預算會晚幾個小時，可以用標籤或服務篩選。AI 費用預算幾分鐘內更新，也能擋下新的 Bedrock 請求，但會擋下整個帳戶。單一任務的上限要寫在代理的迴圈裡。</Flashcard>
  <Flashcard term="S3 Vectors">儲存大量、很少查詢的向量，費用低。查詢頻繁、要毫秒回應時才用 OpenSearch。</Flashcard>
</Flashcards>

## 保護 ML 資源

<Flashcards>
  <Flashcard term="iam:PassRole">能啟動任務的人也能指定執行角色。沒有限制，就可能指定權限更大的角色來升級權限。</Flashcard>
  <Flashcard term="網路隔離 vs VpcConfig">網路隔離擋下容器所有的對外連線。要連到 VPC 裡的資料庫、又不能上網，就用沒有 NAT 的子網路。</Flashcard>
  <Flashcard term="CloudTrail vs Config">CloudTrail 回答「誰做的」，Config 回答「設定合不合規」。</Flashcard>
  <Flashcard term="誰呼叫了端點">InvokeEndpoint 是 CloudTrail 的資料事件，預設不記錄，要另外開啟。內容則由資料擷取保存。</Flashcard>
  <Flashcard term="S3 有權限仍然被拒絕">先檢查 kms:Decrypt 和 KMS 金鑰政策。沒有錯誤只有逾時，通常是網路問題。</Flashcard>
</Flashcards>

## 生成式 AI 的安全

<Flashcards>
  <Flashcard term="呼叫 Bedrock 的憑證">在 AWS 上執行就用 IAM 角色。只接受 API 金鑰的工具用短期金鑰，最長 12 小時。長期金鑰只拿來試用。</Flashcard>
  <Flashcard term="Amazon Inspector">掃描 GitHub 和自行管理的 GitLab 裡的程式碼、ECR 映像檔、Lambda 和 EC2，並在新漏洞公布後自動重新檢查。</Flashcard>
  <Flashcard term="ANONYMIZE vs BLOCK">ANONYMIZE 只換掉個資，其他內容照常顯示；BLOCK 整段都不放行。</Flashcard>
  <Flashcard term="情境依據檢查">比對回答和參考文件，沒有根據的回答就擋下，用來減少 RAG 的幻覺。</Flashcard>
  <Flashcard term="間接提示注入">惡意指令藏在文件或網頁裡。把外部內容當成資料，限制代理的工具，高風險動作由真人核准。</Flashcard>
  <Flashcard term="微調前先移除個資">模型會記住訓練資料，事後很難讓它忘記。</Flashcard>
</Flashcards>

👉 接著做：[Domain 4 練習題](./quiz.md)
