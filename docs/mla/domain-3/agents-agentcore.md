---
sidebar_position: 4
title: AI 代理與 Bedrock AgentCore
---

# AI 代理與 Bedrock AgentCore：讓模型不只回答，還能做事

> 這一篇對應技能 3.1.6、3.2.9、3.2.11 和 3.3.8：什麼時候需要**代理**，什麼時候固定流程就夠了；**Bedrock AgentCore** 的各個部分負責什麼；代理怎麼連接**工具**、彼此怎麼溝通；對話和工作進度要存在哪裡；以及怎麼管理代理的**版本**並安全上線。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **AI 代理（AI agent）**：由模型決定下一步要做什麼、呼叫哪個工具，直到完成任務的程式。
- **工具（Tool）**：代理可以呼叫的功能，例如查詢訂單、寄信。
- **MCP（Model Context Protocol）**：代理和工具溝通的共同標準。
- **A2A（Agent-to-Agent）**：代理和代理溝通的共同標準。
- **工作階段（Session）**：一位使用者的一段連續互動。
- **微型虛擬機（microVM）**：啟動很快、彼此完全隔離的小型虛擬機。
- **等冪（Idempotent）**：同一個動作做兩次，結果和做一次相同。

</Vocab>

## 為什麼需要它？先看退貨助手的三個版本

- **第一版**只有提示：它能說明退貨規定，但客人說「幫我退」時，它什麼都做不了。
- **第二版**寫成固定流程：查訂單、檢查期限、退款。客人說「我想換尺寸，順便問另一筆訂單到哪了」，流程就卡住了。
- **第三版**是代理：它自己決定要先查哪一筆訂單、要不要問客人尺寸，再呼叫對應的工具。

第三版最靈活，也最難控制：它可能重複退款、查到別人的訂單，或在兩個工具之間繞圈子。所以部署代理時，重點不只是讓它會做事，還要**限制它、記錄它、能隨時換回上一版**。

<Analogy title="🧑‍🔧 生活比喻：請一位能幹的助理">

- **模型 = 頭腦**：理解要求，決定下一步。
- **工具 = 手**：沒有工具，就只能出一張嘴。
- **記憶 = 筆記本**：這次聊了什麼、這位客人喜歡什麼。
- **政策 = 工作守則**：哪些事可以自己做，哪些要主管簽名。
- **觀測 = 工作日誌**：事後能查到每一步做了什麼。

</Analogy>

## 核心一：先判斷需不需要代理

| | **固定流程** | **AI 代理** |
| --- | --- | --- |
| 誰決定下一步 | 你事先寫好 | 模型當下決定 |
| 適合 | 步驟固定、要求結果一致，例如每晚的報表 | 步驟會因人而異，例如客服、研究、除錯 |
| 可預測性與費用 | 高，費用固定 | 較低，每一步都要呼叫模型 |
| AWS 上的做法 | Step Functions，其中一步可以呼叫 Bedrock | 代理框架加上 AgentCore |

考題說「**步驟已知，而且必須可稽核**」，選 Step Functions，不要為了用代理而用代理。

代理的運作其實是一個迴圈：

<div className="flow">
  <div className="flow-node">讀取目標和目前的紀錄</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">模型決定下一步</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">呼叫工具</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">把結果寫回紀錄，再決定下一步</div>
</div>

## 核心二：AgentCore 的各個部分

AgentCore 不限定框架，也不限定模型，可以只使用其中幾個部分：

| 部分 | 解決什麼問題 |
| --- | --- |
| **Runtime** | 在哪裡執行代理。無伺服器，每個工作階段都有自己的微型虛擬機 |
| **Harness** | 不想自己寫迴圈時，先用 `CreateHarness` 定義代理，再用 `InvokeHarness` 執行；每次執行還能臨時更換模型、提示和工具 |
| **Gateway** | 把現有的 API、Lambda 函式和 MCP 伺服器，變成代理可以使用的工具，集中在一個入口 |
| **Identity** | 誰可以呼叫代理，代理又用什麼身分去使用 Slack、GitHub 等外部服務 |
| **Policy** | 在 Gateway 檢查**每一次**工具呼叫是否符合規則 |
| **Memory** | 記住這次對話，以及跨越多次對話的重點 |
| **Code Interpreter**、**Browser** | 在隔離的環境裡執行程式、操作網頁 |
| **Observability** | 追蹤每一步，資料送到 CloudWatch |
| **Evaluations** | 替代理的表現打分數 |
| **Registry** | 公司內部的代理和工具目錄 |

**放在哪裡執行？**

| 選項 | 適合 |
| --- | --- |
| **AgentCore Runtime** | 對話之間必須隔離、可能連續工作好幾個小時、不想管伺服器 |
| **AWS Lambda** | 很快就能完成的簡單代理，單次不超過 30 分鐘（舊教材常寫 15 分鐘） |
| **ECS 或 EKS** | 公司已經有容器平台，要用同一套方式管理 |

:::note[📌 舊教材的 Bedrock Agents]
舊教材教的 **Amazon Bedrock Agents**，現在稱為 **Bedrock Agents Classic**，從 2026 年 6 月 30 日公告後不再開放新客戶。新專案使用 AgentCore，搭配 Strands Agents、LangGraph、CrewAI 等框架。題目裡的「動作群組」（Action group）就是舊版的工具設定。
:::

## 核心三：工具和溝通協定

| 協定 | 誰和誰 | 例子 |
| --- | --- | --- |
| **MCP** | 代理 ↔ 工具 | 客服代理呼叫「查詢訂單」 |
| **A2A** | 代理 ↔ 代理 | 客服代理把帳務問題交給另一個團隊的帳務代理 |

**Gateway** 讓舊系統不用改寫：提供 OpenAPI 規格或 Lambda 函式，它就會對外提供 MCP 工具。工具有幾十個時，不要全部塞給模型，用 Gateway 的語意搜尋只挑出相關的幾個，回答會比較準，權杖也比較省。

代理選錯工具，多半是**工具說明寫得不好**。說明要寫清楚：做什麼、什麼時候用、什麼時候**不要**用、每個參數的格式。

**會改變資料的工具要做成等冪。** 代理可能因為逾時而重試，如果「退款」被執行兩次，就會多退一筆錢。讓工具接收一個唯一的請求編號，看到重複的編號就直接回傳上次的結果。

### 多個代理怎麼分工

| 模式 | 做法 | 適合 |
| --- | --- | --- |
| **主管與專家**（Supervisor） | 一個代理分派工作，專家代理各自處理 | 任務涵蓋好幾個領域 |
| **依序接力** | 前一個的結果交給下一個 | 研究、撰寫、校對 |
| **平行處理** | 同時進行，最後彙整 | 同時查詢多個來源 |

先從**一個**代理開始。工具太多、說明互相干擾時，再拆開。代理越多，權杖費用、延遲和除錯的難度都會增加。

## 核心四：狀態要存在哪裡

| 狀態 | 放在哪裡 | 會保留多久 |
| --- | --- | --- |
| 正在進行的計算、暫存檔 | Runtime 工作階段的記憶體和磁碟 | 預設閒置 15 分鐘，或滿 8 小時就會清除 |
| 這次對話說了什麼 | AgentCore Memory 的**短期記憶** | 依設定的天數 |
| 客人的偏好、過去的重點 | AgentCore Memory 的**長期記憶** | 跨越多次對話 |
| 訂單、退款等業務資料 | 原本的資料庫，例如 DynamoDB | 依公司規定 |

三個重點：

- **工作階段結束，裡面的東西預設會全部消失。** 對話和業務資料要寫到 Memory 或資料庫；需要保留檔案時，可以替 Runtime 掛載持久儲存，例如 Amazon EFS。
- **長期記憶要設定策略才會產生**，例如擷取事實、整理摘要、記錄偏好。沒有設定策略，就只有短期記憶。
- **每位使用者用自己的工作階段編號和記憶空間**，否則會看到別人的內容。

## 核心五：版本與上線

AgentCore Runtime 每次修改都會自動產生一個**不能更改的版本**，端點則決定要使用哪一個版本：

| 端點 | 指向 | 用途 |
| --- | --- | --- |
| **DEFAULT** | 永遠是**最新**的版本 | 開發測試 |
| 自己建立的 `staging`、`prod` | 你指定的版本，更新時才會改變 | 上線前測試、正式使用 |

所以**正式環境不要呼叫 DEFAULT**：同事一更新代理，客人馬上就會用到還沒測試的版本。

安全的上線流程：

<div className="flow">
  <div className="flow-node">更新程式，產生新版本</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">在 staging 端點跑測試題與評估</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">合格才把 prod 端點指向新版本</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">指標變差就指回舊版本</div>
</div>

代理的「版本」不只有程式，還包括**提示、模型、工具清單和知識庫**，任何一項改變都要重新測試。用 AWS CDK 或 CloudFormation 定義 Runtime、Gateway 和 Memory，三個環境才會一致。

## 動手做：用三十多行程式看懂代理的迴圈

<Scenario title="真實情境：「代理到底怎麼知道下一步要做什麼？」">

新同事覺得代理很神祕。你用一個假的模型，示範迴圈、金額上限和步數上限怎麼運作。

</Scenario>

### 🛠️ 跟著做一次

這個練習只用 Python 內建功能，不會用到任何 AWS 資源。真正的代理只要把 `fake_model` 換成呼叫 Bedrock 就可以了。

```python
orders = {'A1001': {'item': 'shoes', 'amount': 1800}}

def get_order(order_id):
    return orders[order_id]

def refund(order_id, amount):
    return f'refunded {amount}'

tools = {'get_order': get_order, 'refund': refund}

def fake_model(history):                      # 用固定規則假裝是模型：看目前的紀錄，決定下一步
    kind, name, result = history[-1]
    if kind == 'user':
        return 'get_order', {'order_id': 'A1001'}
    if name == 'get_order':
        return 'refund', {'order_id': 'A1001', 'amount': result['amount']}
    return 'answer', 'Your refund is on its way.'

def run(limit, max_steps=5):
    history = [('user', None, 'I want to return order A1001.')]
    for step in range(1, max_steps + 1):
        name, args = fake_model(history)
        if name == 'answer':
            return print(step, 'answer:', args)
        if name == 'refund' and args['amount'] > limit:       # 規則由程式檢查，不靠提示
            return print(step, 'paused: refund of', args['amount'], 'needs approval')
        result = tools[name](**args)
        print(step, name, '->', result)
        history.append(('tool', name, result))                # 把結果放回紀錄，模型下一步看得到
    print('stopped: too many steps')

for limit, max_steps in ((2000, 5), (1000, 5), (2000, 2)):
    print(f'--- limit {limit}, max steps {max_steps}')
    run(limit, max_steps)
```

**預期結果：**

```
--- limit 2000, max steps 5
1 get_order -> {'item': 'shoes', 'amount': 1800}
2 refund -> refunded 1800
3 answer: Your refund is on its way.
--- limit 1000, max steps 5
1 get_order -> {'item': 'shoes', 'amount': 1800}
2 paused: refund of 1800 needs approval
--- limit 2000, max steps 2
1 get_order -> {'item': 'shoes', 'amount': 1800}
2 refund -> refunded 1800
stopped: too many steps
```

看第三次執行：退款**已經完成**，代理卻因為步數用完而停下來，沒有告訴客人。這時候如果重新執行一次，就會退兩次錢。這就是為什麼工具要做成等冪，而且每一步都要留下紀錄。

:::warning[🚑 常踩雷]
- **把金額上限寫在提示裡**：正解：由 AgentCore Policy 或工具本身檢查。
- **正式環境使用 DEFAULT 端點**：正解：建立 `prod` 端點，固定版本。
- **把狀態放在工作階段的記憶體**：閒置 15 分鐘就消失。正解：寫入 Memory 或資料庫。
- **沒有設定步數、時間和費用的上限**：代理可能一直重試。正解：三種上限都要設定。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「把現有的 REST API 和 Lambda 提供給代理使用，不想改寫」→ AgentCore Gateway。
- 「不同公司的代理要互相合作」→ A2A；「代理使用標準化的工具」→ MCP。
- 「下次對話還要記得使用者的偏好」→ AgentCore Memory 的長期記憶。
- 「每位使用者的執行環境必須完全隔離，工作可能長達數小時」→ AgentCore Runtime。
- 「單筆退款超過上限時，不管模型怎麼說都要擋下」→ AgentCore Policy。
- 「新版代理出問題，要立刻恢復」→ 把端點指回上一個版本。
- 「步驟固定，要能稽核每一步」→ Step Functions，不需要代理。
:::

## 一分鐘小結

- **要不要用**：步驟固定用 Step Functions，步驟會變才用代理。
- **AgentCore**：Runtime 執行、Gateway 接工具、Policy 管規則、Memory 記事情、Observability 看過程。
- **協定**：MCP 接工具，A2A 接其他代理。
- **上線**：版本不能更改，`prod` 端點固定版本，合格才切換，隨時能切回去。

<Refs>

- [什麼是 Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)
- [AgentCore Runtime 的運作方式](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-how-it-works.html)
- [Runtime 的版本與端點](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html)
- [記憶策略](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-strategies.html)

</Refs>

## 下一步

👉 [MLOps 流程：Pipelines、Model Registry 與重新訓練](./mlops-pipelines.md)
