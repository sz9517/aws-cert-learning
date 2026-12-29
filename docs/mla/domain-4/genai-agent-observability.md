---
sidebar_position: 2
title: 生成式 AI 與代理的可觀測性
---

# 生成式 AI 與代理的可觀測性：看得到，才修得好

> 這一篇對應技能 4.1.5、4.1.6、4.2.2、4.2.3 和 4.2.8：語言模型和代理上線後要看哪些**指標、日誌和追蹤**；回答**被截斷**、**工具失敗**、代理之間**互相推來推去**時，怎麼發現並自動處理；怎麼持續替回答的品質打分數；以及怎麼找出延遲的原因、做好儀表板、控制代理用掉的資源。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **可觀測性（Observability）**：系統留下足夠的紀錄，讓你不用猜，就能知道裡面發生了什麼事。
- **追蹤（Trace）**：一次請求從頭到尾經過的所有步驟。
- **區段（Span）**：追蹤裡的一個步驟，有開始時間、結束時間和結果。
- **第一個權杖的時間（Time to first token）**：送出問題後，多久看到第一個字。
- **限流（Throttling）**：請求超過配額，服務暫時拒絕。
- **OpenTelemetry**：各家共用的紀錄格式。AWS 的版本叫 ADOT。

</Vocab>

## 為什麼需要它？先看一個「全部成功」的客服代理

監控畫面一片綠色：錯誤率 0%，端點正常。客服主管卻收到三種抱怨：

1. 回答講到一半就停住了。
2. 等了 40 秒才有回應。
3. 客人被兩個代理來回轉接，最後沒有人處理。

三件事都**沒有產生任何錯誤碼**。回答被截斷，對系統來說是正常結束；重試三次才成功，最後也是成功；兩個代理互相交接，每一次交接都是成功的。

所以監控生成式 AI，要多看一層：**每一步做了什麼，以及最後的結果好不好**。

<Analogy title="📦 生活比喻：查包裹送到哪裡了">

- **指標 = 全公司的準時率**：知道今天有沒有問題，但不知道是哪一件。
- **追蹤 = 一件包裹的完整路線**：從收件、轉運到送達。
- **區段 = 路線上的每一站**：在哪一站停了兩天，一看就知道。
- **日誌 = 包裹裡的內容和備註**：最詳細，但也最多隱私。

</Analogy>

## 核心一：四種紀錄，各自回答一個問題

| 紀錄 | 回答什麼問題 | 在 Bedrock 上怎麼取得 |
| --- | --- | --- |
| **指標** | 有沒有問題？有多嚴重？ | CloudWatch 自動提供，不用設定 |
| **模型呼叫日誌** | 使用者問了什麼、模型答了什麼？ | **預設關閉**，開啟後存到 CloudWatch Logs 或 S3 |
| **追蹤** | 慢在哪一步、錯在哪一步？ | AgentCore Observability，或自己加上 OpenTelemetry |
| **API 稽核** | 誰在什麼時候呼叫、修改了什麼？ | CloudTrail |

模型呼叫日誌含有完整的問題和回答，很可能包含個資。開啟之前先決定三件事：用 KMS 加密、限制誰能讀取、設定保留期限。CloudWatch Logs 的**資料保護政策**可以自動遮住信用卡號等內容。

## 核心二：Bedrock 的指標怎麼看

| 指標 | 說明 | 數字變差時先做什麼 |
| --- | --- | --- |
| **TimeToFirstToken** | 多久出現第一個字，只有串流才有 | 縮短輸入，使用提示快取 |
| **InvocationLatency** | 從送出到**最後一個字** | 請模型回答短一點，或換較小的模型 |
| **InvocationThrottles** | 被限流的次數 | 降低 `max_tokens`、使用跨區域推論、申請提高配額 |
| **InvocationClientErrors** | 呼叫端的錯誤 | 檢查權限、參數和請求格式 |
| **InvocationServerErrors** | 服務端的錯誤 | 退避重試，準備備援模型 |
| **InputTokenCount**、**OutputTokenCount** | 權杖用量，也就是費用的來源 | 找出用量突然增加的功能 |
| **CacheReadInputTokenCount** | 從提示快取讀取的權杖 | 數字很低，代表快取沒有生效 |

畫面要讓人覺得快，看 **TimeToFirstToken**；後面的程式要等完整答案，看 **InvocationLatency**。

:::info[🔑 用量不高，為什麼還是被限流？]
Bedrock 在請求**開始時**，就會用「輸入的權杖 ＋ `max_tokens`」先預留每分鐘的配額，不是等回答結束才計算。

回答通常只有 300 個權杖，`max_tokens` 卻設成 8,000，每次請求就會先占用 8,000 的額度。**把 `max_tokens` 設成接近實際需要的長度**，不花錢就能減少限流。

有些模型的輸出權杖，還會以 5 倍或 10 倍計算配額，模型卡上會寫明。這只影響配額，帳單仍然依實際用量計算。
:::

## 核心三：看清楚代理的每一步

代理的紀錄分成三層：

<div className="flow">
  <div className="flow-node">工作階段（Session）：一位客人的整段對話</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">追蹤（Trace）：其中一次提問到回答</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">區段（Span）：呼叫一次模型或工具</div>
</div>

**AgentCore Observability** 會把資料送到 CloudWatch，使用 OpenTelemetry 格式，所以在其他地方執行的代理也能用同一套方式觀察。有三件事要知道：

- **基本指標是自動的**：工作階段數、呼叫次數、延遲、錯誤、CPU 和記憶體用量，不用設定就有。
- **權杖用量和代理內部的步驟，要靠 OpenTelemetry**：在代理程式加上 ADOT，才看得到每一次模型和工具的呼叫，以及用了多少權杖。用 AgentCore CLI 部署時，會自動設定好。
- **第一次使用要先啟用 CloudWatch Transaction Search**，否則看不到追蹤。

在 CloudWatch 的**生成式 AI 可觀測性**頁面，有兩個現成的儀表板：**模型呼叫**（所有 Bedrock 模型的用量、延遲、錯誤）和 **AgentCore 代理**（每個代理、工具和記憶的表現）。

## 核心四：代理常見的四種故障，怎麼自動處理

| 故障 | 在紀錄裡看到什麼 | 自動處理的方法 |
| --- | --- | --- |
| **回答被截斷** | `stopReason` 是 `max_tokens` | 請模型從停下來的地方繼續，或提高上限 |
| **串流中斷** | 收到一部分內容，卻沒有收到結尾的 `messageStop` | 重試，並在畫面上告訴使用者 |
| **工具失敗** | 同一個工具連續出錯或逾時 | 間隔越來越長地重試；一直失敗就暫停使用，告訴模型「這個工具目前不能用」 |
| **協調失敗** | 兩個代理互相交接，或同一步重複很多次 | 限制步數和交接次數，超過就轉給真人 |

這些訊號都可以變成警報，再接上自動化的動作：

<div className="flow">
  <div className="flow-node">CloudWatch 警報：工具錯誤率超過 20%</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">EventBridge 收到事件</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Lambda 關閉這個工具，或把端點指回上一版</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">SNS 通知值班人員</div>
</div>

`stopReason` 是很便宜又好用的訊號。在程式裡看到 `max_tokens`，就送一個自訂指標到 CloudWatch，隔天就知道哪個功能的回答常常被截斷。

## 核心五：持續替品質打分數

速度快、沒有錯誤，不代表答得好。品質要另外量：

| 要監控什麼 | 用什麼 | 做法 |
| --- | --- | --- |
| **代理**有沒有完成任務、選對工具 | **AgentCore Evaluations** 的線上評估 | 從真實流量抽樣，持續用評審模型打分數 |
| **模型或 RAG** 有沒有變差 | **Bedrock 評估** | 用 EventBridge 排程，每週用同一份測試題或前一週的抽樣重新評分 |
| 一次對話為什麼出錯 | AgentCore Evaluations 的隨需評估 | 指定那一次的追蹤，馬上得到分數和理由 |
| 不用評分就看得到的變化 | CloudWatch 自訂指標 | 使用者按「沒有幫助」的比例、回答「找不到」的比例、護欄攔截的比例 |

內建的評分項目不能修改。要用自己的標準，就建立**自訂評估器**：寫一段評分提示，或用 Lambda 函式以程式檢查。

:::note[📌 模型沒有換，品質也可能變差]
使用者開始問新的主題、知識庫的文件過期、上游 API 改了格式，都會讓回答變差。所以就算這個月什麼都沒改，也要定期評分。
:::

## 核心六：延遲變高，用哪個工具找原因

| 情況 | 用什麼 |
| --- | --- |
| 端點或模型整體變慢 | **CloudWatch** 指標：先分清楚是模型慢、排隊，還是被限流 |
| 代理的一次請求，不知道慢在哪一步 | **AgentCore Observability** 的追蹤 |
| 請求經過 API Gateway、Lambda、DynamoDB、Bedrock，不知道慢在哪個服務 | **AWS X-Ray** 的服務地圖 |
| 想看某位使用者當時的對話 | **CloudWatch Logs Insights** 查詢模型呼叫日誌 |
| 昨天下午有人改了設定 | **CloudTrail** |

平均值常常會騙人：平均 1 秒，可能是 95% 的人等 0.5 秒，5% 的人等 10 秒。延遲要看 **P95 或 P99**。

## 核心七：儀表板給誰看

| 誰看 | 看什麼 | 用什麼做 |
| --- | --- | --- |
| **值班人員** | 錯誤、延遲、限流、警報，每分鐘更新 | CloudWatch 儀表板 |
| **ML 團隊** | 漂移、評估分數、每次實驗的比較 | MLflow |
| **主管** | 每個部門的用量、費用、滿意度，每天更新 | Amazon Quick Sight |

代理分散在好幾個帳戶時，用 CloudWatch 的**跨帳戶可觀測性**，把資料集中到一個監控帳戶查看。

## 核心八：代理為什麼特別花資源

代理每走一步，都要把**之前所有的紀錄**再送給模型一次。步數變成兩倍，輸入的權杖不只變成兩倍：

| 步數 | 每一步送出的輸入 | 輸入合計 |
| --- | --- | --- |
| 3 步 | 1,000、2,000、3,000 | 6,000 |
| 6 步 | 1,000 到 6,000 | 21,000 |
| 12 步 | 1,000 到 12,000 | 78,000 |

控制的方法：

- **限制步數**，也限制每個工作階段最多使用多少權杖。
- **把舊的紀錄整理成摘要**，不要每次都送完整的內容。
- **只提供需要的工具**：每一個工具的說明都會占用輸入。
- **簡單的步驟用小模型**，例如分類；困難的推理才用大模型。
- **固定不變的系統提示和工具說明**使用提示快取。
- **注意閒置的工作階段**：Runtime 依使用的 CPU 和記憶體計費，用完就主動結束，不要等 15 分鐘的閒置時間。

## 動手做：從追蹤紀錄找出三種故障

<Scenario title="真實情境：三位客人抱怨，監控卻全部是綠色">

你匯出了四次請求的追蹤，要寫一段檢查規則，之後自動找出同樣的問題。

</Scenario>

### 🛠️ 跟著做一次

這個練習只用 Python 內建功能，不會用到任何 AWS 資源。每一筆紀錄依序是：哪個代理、做什麼、結果、幾秒、用了多少權杖。

```python
from collections import Counter

traces = {
    'A normal   ': [('support', 'model', 'tool_use', 1.1, 900), ('support', 'get_order', 'ok', 0.3, 0),
                    ('support', 'model', 'end_turn', 1.6, 1300)],
    'B cut off  ': [('support', 'model', 'tool_use', 1.0, 900), ('support', 'get_order', 'ok', 0.3, 0),
                    ('support', 'model', 'max_tokens', 4.2, 1700)],
    'C slow tool': [('support', 'model', 'tool_use', 1.2, 900), ('support', 'get_order', 'timeout', 10.0, 0),
                    ('support', 'get_order', 'timeout', 10.0, 0), ('support', 'get_order', 'timeout', 10.0, 0),
                    ('support', 'model', 'end_turn', 1.5, 1400)],
    'D ping-pong': [('support', 'handoff', 'ok', 1.0, 1000), ('billing', 'handoff', 'ok', 1.1, 1400)] * 4,
}

def check(spans):
    failed = Counter(action for _, action, result, _, _ in spans if result in ('error', 'timeout'))
    if failed and max(failed.values()) >= 3:              # 同一個工具失敗三次以上
        return 'tool failure: ' + failed.most_common(1)[0][0]
    if sum(action == 'handoff' for _, action, *_ in spans) > 3:   # 交接太多次
        return 'coordination: too many handoffs'
    if spans[-1][2] == 'max_tokens':                      # 最後一步被長度上限截斷
        return 'answer was cut off'
    return 'ok'

for name, spans in traces.items():
    seconds, tokens = sum(s[3] for s in spans), sum(s[4] for s in spans)
    print(f'{name}  {len(spans)} steps  {seconds:5.1f} s  {tokens:5} tokens  {check(spans)}')
```

**預期結果：**

```
A normal     3 steps    3.0 s   2200 tokens  ok
B cut off    3 steps    5.5 s   2600 tokens  answer was cut off
C slow tool  5 steps   32.7 s   2300 tokens  tool failure: get_order
D ping-pong  8 steps    8.4 s   9600 tokens  coordination: too many handoffs
```

B、C、D 都沒有產生錯誤碼，看每一步的紀錄卻很清楚。D 用掉的權杖是正常請求的四倍多，費用異常往往也是協調失敗的訊號。

第二步，如果你已經開啟模型呼叫日誌，並在呼叫時用 `requestMetadata` 標上功能名稱，就能用 CloudWatch Logs Insights 查出哪個功能用最多權杖：

```
fields requestMetadata.feature as feature, input.inputTokenCount as inTokens, output.outputTokenCount as outTokens
| stats count() as calls, sum(inTokens) as totalIn, sum(outTokens) as totalOut by feature
| sort totalIn desc
```

<Cost>

- **費用**：CloudWatch Logs 依寫入的資料量和查詢掃描的資料量計費。模型呼叫日誌包含完整內容，流量大時會很可觀，可以改存到 S3。
- **清理**：練習完，在 Bedrock 主控台的設定裡關閉模型呼叫日誌，並刪除建立的日誌群組。

</Cost>

:::warning[🚑 常踩雷]
- **只監控錯誤率**：截斷、重試、互相交接都不會產生錯誤。正解：加上 `stopReason`、步數和交接次數。
- **以為模型呼叫日誌預設就有**：出事才發現沒有紀錄。正解：上線前就開啟，並處理好個資。
- **`max_tokens` 設得很大「以防萬一」**：會提早用完配額，造成限流。正解：接近實際需要的長度。
- **只看平均延遲**：正解：看 P95 或 P99。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「想知道代理的一次請求中，每次工具呼叫花了多久」→ AgentCore Observability 的追蹤。
- 「保存每次呼叫 Bedrock 的完整輸入和輸出」→ 模型呼叫日誌。
- 「誰刪除了知識庫」→ CloudTrail。
- 「聊天視窗要很久才出現第一個字」→ 看 TimeToFirstToken，使用提示快取或縮短輸入。
- 「回答常常在句子中間結束」→ `stopReason` 是 `max_tokens`，提高上限。
- 「從正式流量抽樣，持續替代理打分數」→ AgentCore Evaluations 的線上評估。
- 「跨越多個微服務找出瓶頸」→ AWS X-Ray。
:::

## 一分鐘小結

- **四種紀錄**：指標看有沒有問題，追蹤看哪一步，日誌看內容，CloudTrail 看是誰。
- **代理故障**：截斷和協調失敗不會出現錯誤碼，要看 `stopReason`、步數和交接次數。串流中斷和工具失敗會留下線索：沒有收到 `messageStop`、串流裡的錯誤事件，或工具連續出錯和逾時。
- **品質**：線上評估持續抽樣，Bedrock 評估定期重測。
- **資源**：步數越多，權杖增加得越快。限制步數、整理紀錄、使用快取。

<Refs>

- [CloudWatch 生成式 AI 可觀測性](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html)
- [Bedrock 的執行期指標](https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html)
- [AgentCore 的工作階段、追蹤與區段](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-telemetry.html)
- [AgentCore Evaluations](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html)

</Refs>

## 下一步

👉 [成本與效能：機型、購買方式與基礎模型的費用](./cost-performance.md)
