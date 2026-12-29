---
sidebar_position: 7
title: Domain 2 閃卡
---

# Domain 2 閃卡

點一下卡片即可翻開說明。這頁把 Domain 2「開發 ML 模型與基礎模型」濃縮成一張張小卡，讀完六篇課文後用來複習最有效率。

## 選擇做法

<Flashcards>
  <Flashcard term="四種做法的順序">先看 AWS AI 服務，再看 Bedrock 的基礎模型，接著是預訓練模型加微調，最後才從頭訓練。表格資料的預測例外，可以直接自己訓練。</Flashcard>
  <Flashcard term="Textract vs Rekognition">掃描文件裡的文字、表格和表單欄位用 Textract；照片和影片裡的物件、人臉和不當內容用 Rekognition。</Flashcard>
  <Flashcard term="SageMaker JumpStart">SageMaker AI 的模型目錄，有基礎模型和預訓練模型。模型部署在你自己的端點，可以選執行個體。解決方案範本只能從舊版 Studio Classic 開啟，新使用者不能用。</Flashcard>
  <Flashcard term="必須說明每個決定的理由">選線性模型或決策樹。深度學習和語言模型先排除，即使準確率高一點。</Flashcard>
  <Flashcard term="選基礎模型的最後原則">在通過品質和延遲門檻的模型裡，選最便宜的。要用自己的資料測試，不要只看排行榜。</Flashcard>
  <Flashcard term="智慧提示路由">Bedrock 依每個請求的難度，在同一個系列的模型之間自動挑選，降低費用。</Flashcard>
</Flashcards>

## 演算法與訓練程式

<Flashcards>
  <Flashcard term="內建 XGBoost 的 CSV 格式">不能有標題列，第一欄必須是標籤。欄位放錯時，預測數字的模型照樣會訓練成功，結果卻是錯的。</Flashcard>
  <Flashcard term="Random Cut Forest">沒有標籤的異常偵測，替每筆資料打異常分數。</Flashcard>
  <Flashcard term="DeepAR">時間序列預測，同時學習很多條相關的序列，例如上千種商品的銷售量。</Flashcard>
  <Flashcard term="分類、物件偵測、語意分割">有沒有貓是分類，貓在哪裡是物件偵測，貓的輪廓是語意分割。</Flashcard>
  <Flashcard term="腳本模式">自己寫訓練程式，執行環境用 AWS 準備好的框架容器。已經有 PyTorch 等程式時，修改最少。</Flashcard>
  <Flashcard term="SM_MODEL_DIR">模型一定要存到這個資料夾，任務結束時才會打包上傳到 S3。存在其他地方會消失。</Flashcard>
  <Flashcard term="裝袋法 vs 提升法">裝袋法同時訓練再平均，降低過度擬合，例如隨機森林。提升法依序訓練，修正前一個的錯，例如 XGBoost。</Flashcard>
</Flashcards>

## 訓練與調參

<Flashcards>
  <Flashcard term="過度擬合">訓練成績好，驗證成績差。用早停、正則化、更多資料或比較簡單的模型。</Flashcard>
  <Flashcard term="擬合不足">訓練和驗證成績都差。用更複雜的模型、更好的特徵，或訓練更久。</Flashcard>
  <Flashcard term="損失變成 NaN 或越來越大">學習率太大或梯度爆炸。降低學習率、裁剪梯度，並檢查資料有沒有空值。</Flashcard>
  <Flashcard term="L1 vs L2">L1 會把沒有用的特徵權重變成 0，等於挑選特徵；L2 把權重都壓小，但保留全部特徵。</Flashcard>
  <Flashcard term="貝氏、隨機、Hyperband">貝氏用最少的次數找到好答案；隨機可以大量同時執行；Hyperband 很快淘汰表現差的，適合每個任務都很久的訓練。</Flashcard>
  <Flashcard term="資料平行 vs 模型平行">資料太多，每個 GPU 放完整的模型，各看不同資料；模型放不進一個 GPU，才把模型切開。</Flashcard>
  <Flashcard term="受管 Spot 訓練">最多約省九成，要搭配檢查點。等不到 Spot 容量時會停止，不會改用隨需執行個體。</Flashcard>
  <Flashcard term="災難性遺忘">微調之後忘了原本會的事。用 LoRA、較低的學習率，並混入一部分舊任務的資料。</Flashcard>
</Flashcards>

## 客製化基礎模型

<Flashcards>
  <Flashcard term="SFT、DPO、RFT">監督式微調要成對的理想回答；DPO 要標出兩個回答哪個比較好；強化微調要一個會打分數的獎勵函數。</Flashcard>
  <Flashcard term="持續預訓練">用大量沒有標籤的領域文字打底，讓模型熟悉專業用語，之後通常還要再做監督式微調。</Flashcard>
  <Flashcard term="LoRA">只訓練額外加上的一小組參數，省 GPU 記憶體，也比較不會忘記舊能力。</Flashcard>
  <Flashcard term="混合搜尋與重新排序">混合搜尋同時比對關鍵字和語意，適合產品代碼。重新排序先取多一點，再重新評分，只留最相關的幾段。</Flashcard>
  <Flashcard term="統計問題的 RAG">問總數、平均、最多時，不要用向量搜尋，要把問題轉成 SQL 去查資料庫。</Flashcard>
</Flashcards>

## 評估

<Flashcards>
  <Flashcard term="精確率 vs 召回率">誤報很貴看精確率，漏報很貴看召回率。</Flashcard>
  <Flashcard term="PR-AUC">類別非常不平衡時，比 AUC-ROC 更能看出模型的差別。</Flashcard>
  <Flashcard term="RMSE vs MAE">RMSE 會放大離譜的錯誤；MAE 容易說明，也比較不受離群值影響。</Flashcard>
  <Flashcard term="SHAP">算出每個特徵對某一次預測貢獻多少，可以說明這一位申請人為什麼被拒絕。</Flashcard>
  <Flashcard term="影子變體 vs A/B 測試">影子變體收到複製的請求，答案不回傳，看延遲和差異；A/B 測試讓部分使用者看到新模型，看業務結果。</Flashcard>
  <Flashcard term="BLEU、ROUGE、BERTScore">BLEU 用在翻譯，ROUGE 用在摘要，都看文字重疊；BERTScore 比較意思。三個都看不出數字寫錯。</Flashcard>
  <Flashcard term="忠實度 vs 正確性">忠實度低是模型自己編造，改提示。忠實度高但正確性低，是模型拿到的內容有問題：段落找錯就改檢索，文件錯誤或過期才更新文件。</Flashcard>
  <Flashcard term="評審模型的偏心">喜歡長的、排在前面的、同系列的回答。上線前先和人工評分校準。</Flashcard>
</Flashcards>

👉 接著做：[Domain 2 練習題](./quiz.md)
