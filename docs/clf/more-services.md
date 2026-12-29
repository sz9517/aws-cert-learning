---
sidebar_position: 4.5
title: 雲端技術與服務（二）：其他常考服務
---

# 雲端技術與服務（二）：其他常考服務

> 上一篇介紹的是最常見的主角。CLF-C02 官方範圍還列了其他幾十個服務，考試一樣只要求你**認得名字、說得出用途**。這一篇把它們分類整理，並說明容易搞混的要怎麼分。

<Analogy title="🏬 比喻：百貨公司的樓層導覽">

逛百貨公司時，你不用記得每個櫃位賣什麼，只要看**樓層導覽**，知道「寢具在七樓、運動用品在五樓」，就找得到。

這一篇就是 AWS 的樓層導覽。先記住每一區在解決什麼問題，看到題目時再回想是哪一個服務。

</Analogy>

:::note[💬 怎麼讀這一篇]
每一類先看表格，再看下面「怎麼分」。考題通常不會直接問某個服務是什麼，而是描述一個情況，要你選出最適合的服務，所以**分得出差別，比背定義重要**。
:::

## 📊 資料分析：從一堆資料裡找答案

| 服務 | 一句用途 |
| --- | --- |
| **Athena** | 直接用 SQL 查詢 S3 裡的檔案，不用架資料庫，有查詢才付費 |
| **Redshift** | <Term en="Data Warehouse" desc="專門用來分析的資料庫，把公司多年、多個來源的資料集中起來，方便做大量統計。">資料倉儲</Term>：集中多年的資料，經常執行大量又複雜的統計 |
| **Glue** | 無伺服器的 <Term en="Extract, Transform, Load" desc="擷取、轉換、載入：把資料從來源取出，整理成一致的格式，再放到目的地。">ETL</Term>：把格式不一的資料整理好，再載入目的地 |
| **EMR** | 用 Spark、Hadoop 等開源工具處理超大量的資料 |
| **Kinesis** | 即時接收源源不斷的資料，例如點擊紀錄、感測器數值 |
| **OpenSearch Service** | 全文搜尋與日誌分析 |
| **Amazon Quick**（內含 Quick Sight） | 把資料做成圖表與儀表板，不會寫 SQL 的人也能看 |

:::info[🔑 怎麼分]
- 檔案已經在 S3，**偶爾查一下** → Athena；**每天大量分析** → Redshift。
- 資料格式**還沒整理好** → 先用 Glue；整理好要**看圖表** → Quick Sight。
- 資料**一直即時進來** → Kinesis。
:::

## 🔗 流程整合與商業應用：串起步驟、聯絡顧客

| 服務 | 一句用途 |
| --- | --- |
| **Step Functions** | 把多個步驟串成一個流程，依序執行，還看得到進行到哪一步 |
| **SES**（Simple Email Service） | 寄電子郵件給顧客，例如訂單確認信、電子報 |
| **Amazon Connect** | 雲端客服中心，處理電話與線上客服（現在的正式名稱是 Amazon Connect Customer） |

:::info[🔑 SNS 也能寄 Email，跟 SES 怎麼分？]
**SNS** 的收件人要先確認訂閱，收到的是純文字通知，適合發警示給自己的團隊。**SES** 可以寄有版面設計的信給每一位顧客，不用先訂閱。
:::

## 🖥️ 運算與容器：上一篇以外的選擇

| 服務 | 一句用途 |
| --- | --- |
| **AWS Batch** | 自動安排大量的批次工作：幫你排隊、開機器，做完就關掉 |
| **Lightsail** | 每月費用固定的簡易虛擬主機，適合部落格、小型網站 |
| **Outposts** | 把 AWS 的硬體設備放進你自己的機房，在地端使用同一套服務 |
| **ECR**（Elastic Container Registry） | 存放<Term en="Container Image" desc="把程式和它需要的環境打包成一份檔案，用來啟動容器。">容器映像檔</Term>的倉庫 |

:::info[🔑 怎麼分]
- 幾分鐘內能做完的小工作 → Lambda；**要跑好幾個小時的大量運算** → Batch。
- 新手想要**一台費用固定的主機** → Lightsail；想完整掌控 → EC2；只想上傳程式碼 → Elastic Beanstalk。
- **ECR 存放**映像檔，**ECS、EKS 執行**容器。
:::

## 🗄️ 資料庫：兩種特殊用途

| 服務 | 一句用途 |
| --- | --- |
| **DocumentDB** | 相容 MongoDB 的文件資料庫，存放 JSON 這類欄位不固定的資料 |
| **Neptune** | <Term en="Graph Database" desc="專門記錄「誰和誰有什麼關係」的資料庫，查詢多層關係特別快。">圖形資料庫</Term>，適合查關係，例如社群好友、詐騙帳號之間的關聯 |

## 🌐 網路連線：把公司、員工和 AWS 接起來

| 服務 | 一句用途 |
| --- | --- |
| **Site-to-Site VPN** | 用加密通道，把**整個辦公室或機房**的網路經由網際網路接到 AWS |
| **Client VPN** | 讓**個別員工的電腦**安全連進 AWS 的網路 |
| **Direct Connect** | 從你的機房接到 AWS 的**專用線路**，不走公開的網際網路，速度穩定，但申請與施工比較久 |
| **Transit Gateway** | 網路的轉運站，把很多個 VPC 和地端網路接到同一個地方 |
| **PrivateLink** | 從 VPC 用私有連線使用 AWS 或其他公司的服務，不必經過公開的網際網路 |
| **Global Accelerator** | 讓使用者從最近的邊緣節點進入 AWS 的骨幹網路，降低延遲 |

:::info[🔑 怎麼分]
- **很快就要用、資料量不大** → Site-to-Site VPN；**長期大量傳輸、要穩定** → Direct Connect。
- **CloudFront 會快取內容**，適合網頁、圖片、影片；**Global Accelerator 不快取**，適合線上遊戲這類即時連線。
:::

## 💾 備份與災難復原：出事時救得回來

| 服務 | 一句用途 |
| --- | --- |
| **AWS Backup** | 在同一個地方，替 EBS、RDS、DynamoDB、EFS 等多種服務排程與管理備份 |
| **Elastic Disaster Recovery** | 持續把伺服器複製到 AWS，原本的機房出事時，在 AWS 上啟動接手 |

:::info[🔑 怎麼分]
要**保存一份資料**，需要時再還原 → Backup；要讓**整台伺服器很快接手** → Elastic Disaster Recovery。
:::

## 🛠️ 開發人員工具：從程式碼到上線

| 服務 | 一句用途 |
| --- | --- |
| **CodeBuild** | 編譯程式碼、執行測試，產出可以部署的檔案 |
| **CodePipeline** | 把建置、測試、部署串成自動流程，程式碼一更新就往下走 |
| **X-Ray** | 追蹤一筆請求經過哪些服務，找出時間花在哪裡 |

:::info[🔑 CloudWatch 和 X-Ray 怎麼分？]
**CloudWatch** 看整體指標，例如 CPU 過高時發出警示；**X-Ray** 看某一筆請求慢在哪一段。
:::

## 💻 遠端工作、前端與物聯網

| 服務 | 一句用途 |
| --- | --- |
| **WorkSpaces** | 雲端上的整套虛擬桌面，員工用各種裝置都能登入自己的桌面 |
| **AppStream 2.0**（已改名 WorkSpaces Applications） | 只把**應用程式**的畫面串流到使用者的裝置 |
| **WorkSpaces Secure Browser** | 只提供一個受管控的瀏覽器，用來安全使用公司內部網站 |
| **Amplify** | 快速開發網頁與手機 App，並讓它上線 |
| **IoT Core** | 讓大量裝置（感測器、家電）安全連上 AWS、互相傳訊息 |

:::info[🔑 三個遠端工作的服務怎麼分？]
要給員工**整套桌面** → WorkSpaces；只給**一個程式** → AppStream 2.0；只需要**瀏覽器** → WorkSpaces Secure Browser。
:::

:::note[📌 名稱與現況]
官方考試範圍目前還是寫 **AppStream 2.0**，所以新舊名稱都要認得。**WorkSpaces Secure Browser** 從 2026 年 10 月 29 日起不再開放新客戶，但還在考試範圍內。
:::

## 🤖 AI 服務：不用懂機器學習也能用

這幾個服務都是現成的，呼叫就能用，不必自己訓練模型。用「放進去什麼、拿出來什麼」來記最快：

| 服務 | 放進去 → 拿出來 |
| --- | --- |
| **Polly** | 文字 → 語音 |
| **Transcribe** | 語音 → 文字 |
| **Translate** | 一種語言的文字 → 另一種語言 |
| **Textract** | 掃描的文件、表單 → 文字與欄位 |
| **Comprehend** | 一段文字 → 情緒、關鍵詞句、人名地名 |
| **Lex** | 使用者說的話或打的字 → 聊天機器人的回應 |

:::info[🔑 Textract 和 Rekognition 怎麼分？]
**Textract** 讀**文件**，會保留表格與欄位；上一篇的 **Rekognition** 看**照片與影片**，辨識裡面有什麼人、什麼東西。
:::

## 🧭 管理與治理：帳號變多之後怎麼管

| 服務 | 一句用途 |
| --- | --- |
| **Control Tower** | 快速建好一整套多帳號環境，並套用現成的管控規則 |
| **Service Catalog** | 公司先核准一份清單，員工只能從清單裡自助開設 |
| **License Manager** | 追蹤與控管軟體授權用了多少 |
| **Service Quotas** | 查看每項服務的用量上限，不夠時申請提高 |
| **Health Dashboard** | 查看 AWS 的事件與維護會不會影響**你的**資源 |
| **Compute Optimizer** | 分析過去的用量，建議更合適的運算規格 |
| **AWS Marketplace** | 購買或訂閱其他廠商的軟體，費用列在 AWS 帳單裡 |

:::info[🔑 怎麼分]
- **Organizations** 是管理多個帳號的基礎；**Control Tower** 在它上面，幫你把整套環境**直接建好**。
- **Trusted Advisor** 檢查整個帳號，包含成本、安全、效能等面向；**Compute Optimizer** 專門看運算資源開得太大還是太小。
- **Health Dashboard** 看 **AWS 那邊**的狀況；**CloudWatch** 看**你自己系統**的狀況。
:::

## 📦 遷移到 AWS：每一步用哪個工具

<div className="flow">
  <div className="flow-node">估算費用<br/>Migration Evaluator</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">盤點伺服器<br/>Application Discovery Service</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">搬伺服器、搬資料庫<br/>MGN、SCT、DMS</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">追蹤進度<br/>Migration Hub</div>
</div>

| 服務 | 一句用途 |
| --- | --- |
| **Migration Evaluator** | 上雲之前，評估搬到 AWS 大概要花多少錢 |
| **Application Discovery Service** | 盤點地端有哪些伺服器、彼此怎麼連線 |
| **Application Migration Service**（簡稱 MGN，已改名 AWS Transform MGN） | 把整台伺服器照原樣搬到 EC2 |
| **SCT**（Schema Conversion Tool） | 換資料庫引擎時，先轉換資料表結構，再用 DMS 搬資料 |
| **Migration Hub** | 在同一個地方追蹤各項遷移的進度 |

:::note[📌 其中兩個服務即將停止]
**Application Discovery Service** 與 **Migration Hub** 從 2025 年 11 月 7 日起不再開放新客戶，2027 年會停止服務，功能由 **AWS Transform** 接手。官方考試範圍目前還列著這兩個名字，所以認得用途就好。
:::

<Refs title="📚 官方資料與延伸閱讀">

- [CLF-C02 官方考試範圍：列入範圍的 AWS 服務](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html)
- [AWS 雲端產品總覽（所有服務分類）](https://aws.amazon.com/products/)
- [從 Migration Hub 與 Application Discovery Service 改用 AWS Transform](https://aws.amazon.com/blogs/migration-and-modernization/moving-from-aws-migration-hub-and-aws-application-discovery-service-to-aws-transform/)

</Refs>

👉 練這一篇的服務：[CLF 練習題（二）：其他常考服務](./more-services-quiz.md)

👉 下一個領域：[帳務、定價與支援](./billing-pricing-support.md)
