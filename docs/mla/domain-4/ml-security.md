---
sidebar_position: 4
title: 保護 ML 資源：權限、網路、加密與稽核
---

# 保護 ML 資源：權限、網路、加密與稽核

> 這一篇對應技能 4.3.2 到 4.3.7：誰可以碰**訓練資料、模型檔和端點**，使用者和應用程式的 **IAM 角色**怎麼設計，怎麼用 **VPC** 隔離，怎麼加密，用 **CloudTrail 和 Config** 留下稽核紀錄，以及出現「**Access Denied**」時怎麼一步一步找原因。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **最小權限（Least privilege）**：只給完成工作需要的權限，多的一個都不給。
- **執行角色（Execution role）**：SageMaker AI 執行你的程式時使用的 IAM 角色。
- **網路隔離（Network isolation）**：容器完全不能連到外面。
- **管理事件與資料事件**：CloudTrail 的兩種紀錄。建立端點是管理事件，呼叫端點是資料事件。
- **資料投毒（Data poisoning）**：有人在訓練資料裡混進假資料，讓模型學壞。
- **模型竊取（Model extraction）**：大量呼叫端點，用問答的結果重建出相似的模型。

</Vocab>

## 為什麼需要它？先看一個實習生的筆記本

實習生用公司的筆記本練習，為了方便，大家共用同一個執行角色，權限是「可以讀寫所有 S3 貯體」。

某天他執行了網路上找來的一段程式，程式把整個貯體列出來，包含客戶的薪資資料。沒有人入侵，也沒有人故意做壞事，**只是權限給得太大**。

ML 專案特別容易發生這種事：資料科學家需要很多資料、需要自由安裝套件、模型又要讀取正式環境的資料。所以要在四個地方設下關卡：**權限、網路、加密、稽核**。

<Analogy title="🏨 生活比喻：飯店的四道安全措施">

- **IAM = 房卡**：清潔人員能進客房，但打不開保險箱。
- **VPC = 圍牆和大門**：外面的人根本走不進來。
- **加密 = 保險箱**：就算東西被拿走，沒有鑰匙也看不到內容。
- **CloudTrail = 監視器**：平常不會看，出事時才知道是誰。

</Analogy>

## 核心一：權限怎麼分

先把「人」和「工作」分開，每一個都有自己的角色：

| 誰 | 需要的權限 | 不應該有的 |
| --- | --- | --- |
| **資料科學家** | 啟動訓練、看實驗結果、讀取去識別化的資料 | 修改正式環境的端點 |
| **訓練任務**的執行角色 | 讀取**這個專案**的資料前綴，寫入模型的輸出位置 | 讀取其他專案的貯體 |
| **端點**的執行角色 | 讀取**這一個**模型檔、寫日誌 | 讀取訓練資料 |
| **呼叫端點的應用程式** | 只有 `sagemaker:InvokeEndpoint`，指定端點的 ARN | 其他任何 SageMaker 權限 |
| **CI/CD 管線** | 建立和更新端點 | 讀取客戶資料 |

一個給應用程式的政策範例。這是放進政策 `Statement` 裡的一段，不是完整的政策：

```json
{
  "Effect": "Allow",
  "Action": "sagemaker:InvokeEndpoint",
  "Resource": "arn:aws:sagemaker:ap-northeast-1:111122223333:endpoint/fraud-prod"
}
```

幾個常用的進階做法：

- **`iam:PassRole` 要限制**：能啟動訓練任務的人，也能指定執行角色。沒有限制的話，他可以指定一個權限更大的角色，等於自己升級權限。
- **用條件鍵強制規定**：例如 `sagemaker:VpcSubnets` 規定訓練一定要在公司的 VPC 裡執行，`sagemaker:VolumeKmsKey` 規定磁碟一定要用指定的 KMS 金鑰（內建本機 SSD 的機型不能指定金鑰，會一起被擋下）。
- **資料要管到欄位和資料列**：用 **AWS Lake Formation**，讓行銷團隊的模型讀不到身分證欄位。
- **模型也要管**：Model Registry 的模型群組可以加上資源政策，分享給正式環境的帳戶。部署管線再篩選，只取用狀態是 `Approved` 的版本。

不知道該給哪些權限時，先讓角色在測試環境執行一段時間，再用 **IAM Access Analyzer** 根據 CloudTrail 的紀錄**產生政策**，它也會指出一直沒有使用的權限。產生的政策不會包含資料事件和 `iam:PassRole`，所以讀寫 S3 物件、呼叫端點這些權限要自己補上。

:::note[📌 舊教材的 SageMaker Role Manager]
舊教材用 Role Manager 依職務建立角色，它從 2026 年 6 月 30 日公告後不再開放新客戶。現在直接建立 IAM 角色，搭配 IAM Identity Center 的權限集和 Access Analyzer。
:::

## 核心二：網路要關到什麼程度

| 資源 | 設定 | 效果 |
| --- | --- | --- |
| **Studio 網域** | 網路存取類型選 `VpcOnly` | 流量全部經過你的 VPC，不直接連到網際網路 |
| **筆記本執行個體** | 關閉直接網際網路存取（只能在建立時決定），也關閉 root 權限 | 不能隨意下載，也不能修改系統 |
| **訓練任務與模型** | 設定 `VpcConfig`，指定私有子網路和安全群組 | 可以連到 VPC 裡的資料庫 |
| **最敏感的模型** | 開啟**網路隔離** | 容器不能對外連線，資料帶不出去 |
| **連到 AWS 服務** | S3 和 DynamoDB 用 Gateway 端點，其他服務用介面端點 | 不經過網際網路，也不需要 NAT 閘道 |

設成 `VpcOnly` 之後，最常遇到的問題是「**連不上 S3**」或「**裝不了套件**」。原因是流量改走你的 VPC，而 VPC 沒有出口。解法是建立 S3 的 Gateway 端點，套件則改從 **CodeArtifact** 這類內部來源安裝。

**安全群組**管理哪些連線可以進出這個資源，**端點政策**則限制透過端點可以存取哪些貯體。要防止有人把資料複製到自己帳戶的貯體，端點政策只能允許公司的貯體，而且子網路不能有其他出口，例如 NAT 閘道。

## 核心三：加密

| 位置 | 怎麼做 |
| --- | --- |
| **S3 裡的資料和模型檔** | SSE-KMS，使用自己管理的金鑰 |
| **訓練和端點使用的磁碟** | 設定磁碟的 KMS 金鑰。內建本機 SSD 的機型（例如 `ml.g5`）例外：本機磁碟由硬體加密，不能用你的金鑰，訓練任務指定金鑰還會失敗 |
| **傳輸中** | API 一律使用 TLS |
| **分散式訓練時，機器之間的流量** | 開啟容器間流量加密。訓練會變慢，只在法規要求時使用 |

使用**自己管理的 KMS 金鑰**（Customer managed key），好處是可以決定誰能解密、查得到每次使用紀錄，也可以隨時停用。題目寫「公司要能控制金鑰、撤銷存取」，就是這個答案。

## 核心四：稽核與合規

| 問題 | 用什麼 |
| --- | --- |
| 誰刪除了端點？誰改了模型？ | **CloudTrail** 管理事件，預設就有，可查 90 天 |
| 誰**呼叫**了端點？ | CloudTrail **資料事件**，要另外開啟，也要付費 |
| 呼叫時送了什麼內容？ | 端點的**資料擷取**。CloudTrail 不會記錄內容 |
| 有沒有筆記本開放直接上網？端點有沒有加密？ | **AWS Config** 規則定期檢查，不符合就通知，或自動停止筆記本 |
| S3 裡有沒有沒處理的個資？ | **Amazon Macie** |
| 帳戶有沒有可疑的活動？ | **Amazon GuardDuty** |
| 所有安全問題集中在一個地方看 | **AWS Security Hub** |

最常考的一組：**「誰做的」選 CloudTrail，「設定合不合規」選 Config。**

要保存超過 90 天，就建立**追蹤**（Trail），把紀錄存到 S3，並開啟記錄檔完整性驗證。

## 核心五：ML 特有的風險

| 風險 | 怎麼發生 | 怎麼防 |
| --- | --- | --- |
| **資料投毒** | 有人能修改訓練資料 | 限制寫入權限、開啟 S3 版本控制、訓練前檢查資料分布 |
| **惡意的模型檔** | 從網路下載的 pickle 格式檔案，載入時會執行裡面的程式 | 改用 **safetensors** 格式，只從可信任的來源下載，並開啟網路隔離 |
| **模型竊取** | 有人用大量請求重建你的模型 | API Gateway 加上驗證和流量限制，不要回傳過多細節 |
| **從模型反推個資** | 模型記住了訓練資料裡的內容 | 訓練前先移除個資 |
| **對抗樣本** | 故意修改輸入，騙過模型 | 檢查輸入範圍，高風險的結果加上人工審核 |
| **容器的漏洞** | 套件太舊 | **Amazon Inspector** 掃描 ECR 映像檔 |

:::info[🔑 端點不要直接給外部使用]
外部使用者應該經過 **API Gateway**（驗證、限流），再由 Lambda 檢查輸入，最後才呼叫端點。這樣使用者拿不到 AWS 憑證，也不會知道模型的名稱和版本。
:::

## 核心六：出現 Access Denied 時怎麼查

一次存取要通過好幾道檢查，**任何一道拒絕就會失敗**。照順序看：

<div className="flow">
  <div className="flow-node">1. 執行角色的 IAM 政策有沒有允許</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">2. S3 貯體政策有沒有明確拒絕</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">3. KMS 金鑰政策准不准這個角色解密</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">4. VPC 端點政策有沒有擋下</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">5. 組織的 SCP 或權限界限</div>
</div>

三個最常見的情況：

- **政策明明允許 S3，還是被拒絕** → 檔案用 KMS 加密，角色卻沒有 `kms:Decrypt`。
- **自己的帳戶可以，另一個帳戶不行** → 跨帳戶存取時，**兩邊**都要允許：對方的角色政策，加上你的貯體政策和金鑰政策。
- **沒有錯誤訊息，任務一直等到逾時** → 這通常不是權限，是**網路**不通：安全群組、路由表，或少了 VPC 端點。

工具方面，**CloudTrail** 的錯誤訊息會寫明哪個角色、哪個動作被拒絕（讀取 S3 物件屬於資料事件，要先開啟才有紀錄）；**IAM Policy Simulator** 可以不用真的執行，就測試政策的結果。

## 動手做：檢查三個模型的安全設定

<Scenario title="真實情境：稽核下週要來，你有三個模型在線上">

你要先找出哪些設定不合格，並把最嚴重的排在前面。

</Scenario>

### 🛠️ 跟著做一次

第一步只用 Python 內建功能，不會用到任何 AWS 資源：

```python
models = {
    'fraud-v3': {'subnets': ['subnet-a', 'subnet-c'], 'isolation': True, 'kms': 'alias/ml-prod',
                 'policy': {'s3:GetObject': 'arn:aws:s3:::ml-prod/fraud/*'}, 'file': 'model.safetensors'},
    'recommend': {'subnets': ['subnet-a'], 'isolation': False, 'kms': None,
                  'policy': {'s3:GetObject': 'arn:aws:s3:::ml-prod/*'}, 'file': 'model.pkl'},
    'old-test': {'subnets': [], 'isolation': False, 'kms': None,
                 'policy': {'s3:*': '*', 'sagemaker:*': '*'}, 'file': 'model.pkl'},
}

def audit(m):
    if not m['subnets']:
        yield 'HIGH', 'not in your VPC'
    elif len(m['subnets']) < 2:
        yield 'LOW', 'only one subnet'
    for action, resource in m['policy'].items():
        if action.endswith('*') or resource == '*':              # 萬用字元代表權限太大
            yield 'HIGH', f'role allows {action} on {resource}'
    if not m['isolation']:
        yield 'MEDIUM', 'container can reach the network'
    if not m['kms']:
        yield 'MEDIUM', 'no customer managed key'
    if m['file'].endswith('.pkl'):                               # pickle 檔載入時會執行裡面的程式
        yield 'MEDIUM', 'pickle file: check where it came from'

for name, config in models.items():
    findings = sorted(audit(config), key=lambda f: ('HIGH', 'MEDIUM', 'LOW').index(f[0]))
    print(name, '->', 'pass' if not findings else f'{len(findings)} findings')
    for level, text in findings:
        print(f'   {level:6}  {text}')
```

**預期結果：**

```
fraud-v3 -> pass
recommend -> 4 findings
   MEDIUM  container can reach the network
   MEDIUM  no customer managed key
   MEDIUM  pickle file: check where it came from
   LOW     only one subnet
old-test -> 6 findings
   HIGH    not in your VPC
   HIGH    role allows s3:* on *
   HIGH    role allows sagemaker:* on *
   MEDIUM  container can reach the network
   MEDIUM  no customer managed key
   MEDIUM  pickle file: check where it came from
```

第二步，用 AWS CLI 查看真正的設定。這些指令只會讀取，不會修改任何東西：

```bash
aws sagemaker describe-model --model-name <模型名稱> \
  --query '{VPC:VpcConfig, Isolation:EnableNetworkIsolation, Role:ExecutionRoleArn}'

aws cloudtrail lookup-events \
  --lookup-attributes AttributeKey=EventName,AttributeValue=DeleteEndpoint \
  --query 'Events[].[EventTime,Username]' --output table
```

第二個指令會列出最近 90 天誰刪除過端點。

:::warning[🚑 常踩雷]
- **所有人共用一個執行角色**：正解：每個專案、每種工作各用一個角色。
- **以為 CloudTrail 會記錄每次推論**：呼叫端點是資料事件，預設不記錄。正解：需要時開啟資料事件，內容則用資料擷取。
- **替角色加了 S3 權限，忘了 KMS**：正解：兩個都要允許。
- **開啟 `VpcOnly` 之後才發現什麼都連不上**：正解：先建立需要的 VPC 端點。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「訓練資料不能經過網際網路」→ 私有子網路加上 S3 的 VPC 端點。
- 「容器不能對外傳送任何資料」→ 網路隔離。
- 「誰在上個月更新了端點」→ CloudTrail。
- 「定期檢查筆記本有沒有開放直接上網，不合規就自動停止」→ AWS Config。
- 「依照實際使用紀錄縮小權限」→ IAM Access Analyzer。
- 「同一張表，不同團隊只能看到不同欄位」→ Lake Formation。
- 「分散式訓練時，節點之間的流量必須加密」→ 容器間流量加密。
- 「S3 權限正確，讀取加密的物件仍然失敗」→ 補上 `kms:Decrypt`，並檢查金鑰政策。
:::

## 一分鐘小結

- **權限**：人和工作分開，每個角色只給需要的資源，並限制 `iam:PassRole`。
- **網路**：私有子網路加 VPC 端點，最敏感的再開網路隔離。
- **加密**：S3、磁碟用自己管理的 KMS 金鑰，傳輸用 TLS。
- **稽核**：CloudTrail 看是誰，Config 看設定，Macie 找個資。
- **除錯**：有拒絕訊息查五道檢查，沒有訊息只有逾時，就查網路。

<Refs>

- [用 CloudTrail 記錄 SageMaker AI 的 API 呼叫](https://docs.aws.amazon.com/sagemaker/latest/dg/logging-using-cloudtrail.html)
- [在 VPC 中執行端點](https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html)
- [保護靜態資料：加密](https://docs.aws.amazon.com/sagemaker/latest/dg/encryption-at-rest.html)
- [Role Manager 停止開放新客戶後的替代做法](https://docs.aws.amazon.com/sagemaker/latest/dg/role-manager-availability-change.html)

</Refs>

## 下一步

👉 [生成式 AI 的安全：憑證、護欄與安全的 CI/CD](./genai-security.md)
