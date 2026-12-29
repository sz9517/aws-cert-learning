---
sidebar_position: 0.5
title: 其他常考服務：AI、監看、部署與治理
---

# 其他常考服務：AI、監看、部署與治理

> 四個領域的課文教過最常考的服務了。SAA-C03 的官方範圍還列了下面這些，考試通常只要求你**知道用途、分得出差別**，很少考設定細節。做模擬考之前，先把這一頁看過一遍。

:::note[💬 怎麼讀這一頁]
每一類先看表格，再看下面「怎麼分」。看到不認識的服務名稱時，再回來這一頁查。
:::

## 🤖 現成的 AI 服務：不用自己訓練模型

這些服務都是「把資料交給它，它把結果還給你」。先記住**給它什麼、會得到什麼**：

| 服務 | 給它什麼 → 得到什麼 | 典型情境 |
| --- | --- | --- |
| **Rekognition** | 圖片、影片 → 裡面有什麼物品、人臉、文字或不當內容 | 自動審核使用者上傳的照片 |
| **Textract** | 掃描的文件 → 文字，以及**表格和表單的欄位** | 從收據、申請書取出資料 |
| **Transcribe** | 語音 → 文字 | 把客服錄音轉成逐字稿 |
| **Polly** | 文字 → 語音 | 讓 App 把文章唸出來 |
| **Translate** | 一種語言的文字 → 另一種語言 | 翻譯商品評論 |
| **Comprehend** | 文字 → 情緒、關鍵詞句、人名地名 | 判斷顧客評論是正面還是負面 |
| **Lex** | 使用者說的話或打的字 → 聽懂意思，並接著對話 | 聊天機器人、電話語音服務 |
| **SageMaker AI** | 你的資料 → **你自己訓練**的模型 | 上面的服務都不合用時 |

:::info[🔑 怎麼分]
- 認出**圖片裡有什麼** → Rekognition；讀出**文件裡的欄位** → Textract。
- 常考的組合：客服錄音用 **Transcribe** 轉成文字，再用 **Comprehend** 分析情緒。
- 題目說團隊**沒有機器學習經驗**，或要**最少的開發工作** → 選現成的服務，不選 SageMaker AI。
:::

## 🔍 監看與追蹤：哪裡慢、哪裡出問題

| 服務 | 做什麼 | 什麼時候選它 |
| --- | --- | --- |
| **X-Ray** | 追蹤**一筆請求**經過哪些服務，每一段花多久 | 微服務變慢，要找出卡在哪一段 |
| **Amazon Managed Service for Prometheus** | 託管的 Prometheus，收集容器的指標 | 已經用 Prometheus 監看 Kubernetes |
| **Amazon Managed Grafana** | 託管的 Grafana，把多個來源的指標放在同一個**儀表板** | 要在一個畫面看 CloudWatch、Prometheus 等來源 |
| **AWS Health Dashboard** | 顯示 **AWS 本身**的事件與維護，以及會影響你哪些資源 | 想在硬體維護之前收到通知 |

:::info[🔑 怎麼分]
- 看**指標、日誌、警報** → CloudWatch；看**一筆請求走過的路** → X-Ray；看 **AWS 有沒有出事** → Health Dashboard。
- 題目提到公司**已經在用** Prometheus 或 Grafana → 選對應的託管服務。
:::

## 🚀 部署：讓應用上線

| 服務 | 做什麼 | 什麼時候選它 |
| --- | --- | --- |
| **CloudFormation** | 用範本一次建立整組資源，每個環境都一樣 | 同一套架構要重複部署到多個環境或 Region |
| **Service Catalog** | 管理員準備好**核准的範本**，其他人只能從清單裡選來建立 | 讓各團隊自己開資源，又不會開出不合規定的東西 |
| **Serverless Application Repository** | 放著現成無伺服器應用的目錄，選好就能部署 | 想直接使用別人寫好的 Lambda 應用 |
| **Amplify** | 快速開發並上線**網頁和手機 App** | 前端團隊不想自己架後端 |
| **Device Farm** | 用**真實的手機和瀏覽器**測試 App | 要確認 App 在很多款手機上都正常 |
| **Proton** | 讓平台團隊提供部署範本 | **2026 年 10 月 7 日已停止服務**，官方範圍還列著，認得名字就好 |

## 📋 軟體授權與合規報告

| 服務 | 做什麼 | 什麼時候選它 |
| --- | --- | --- |
| **License Manager** | 追蹤 Windows Server、Oracle 等**軟體授權**用了幾份 | 避免超過買來的授權數量 |
| **Artifact** | 下載 **AWS 的合規報告**（SOC、PCI、ISO），簽署相關協議 | 稽核人員要看 AWS 機房的合規證明 |

:::info[🔑 部署、治理怎麼分]
- 用範本**自己部署** → CloudFormation；要**限制大家只能建立核准的項目** → Service Catalog；要**建立整套多帳號環境** → [Control Tower](/saa/domain-1/iam-advanced)。
- 要 **AWS 的**合規證明 → Artifact；要檢查**你自己的資源**合不合規定 → [AWS Config](/saa/domain-1/logging-monitoring)。
:::

## 📍 官方範圍裡的其他服務，在哪裡學？

| 你想找的服務 | 看這一篇 |
| --- | --- |
| Inspector、Macie、Detective、Security Hub | [稽核與監控](/saa/domain-1/logging-monitoring) |
| Network Firewall、Firewall Manager | [應用層防護](/saa/domain-1/web-protection) |
| CloudHSM | [資料加密（KMS）](/saa/domain-1/kms) |
| Control Tower、RAM、Directory Service、Cognito | [IAM 進階](/saa/domain-1/iam-advanced) |
| EventBridge、Step Functions、Amazon MQ、AppFlow | [解耦架構](/saa/domain-2/decoupling) |
| Application Migration Service、Application Discovery Service | [遷移與混合雲](/saa/domain-2/migration-hybrid) |
| Client VPN | [VPC 網路](/saa/domain-2/vpc-networking) |
| Batch、Elastic Beanstalk、Outposts、Wavelength、ECS／EKS Anywhere | [運算選型](/saa/domain-3/compute-selection) |
| Keyspaces、DocumentDB、Neptune | [資料庫選型](/saa/domain-3/database-selection) |
| MSK、Kinesis Video Streams | [資料串流](/saa/domain-3/streaming-decoupling) |
| Lake Formation、Data Exchange、EMR | [資料分析服務](/saa/domain-3/analytics) |

<Refs title="📚 官方資料與延伸閱讀">

- [SAA-C03 官方考試範圍：列入範圍的 AWS 服務](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-in-scope-services.html)
- [機器學習服務怎麼選](https://docs.aws.amazon.com/decision-guides/latest/machine-learning-on-aws-how-to-choose/guide.html)
- [AWS 不再開放新客戶的服務清單](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html)

</Refs>

## 下一步

- 📝 先練這一頁：[其他常考服務練習題（23 題）](/saa/exam-prep/other-services-quiz)
- ⚡ 考前複習：[考前衝刺重點](/saa/exam-prep/cram)
- ✍️ 驗收：[綜合模擬考（65 題）](/saa/exam-prep/mock-exam)
