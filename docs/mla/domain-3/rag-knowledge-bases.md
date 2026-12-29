---
sidebar_position: 3
title: RAG 與 Bedrock 知識庫
---

# RAG 與 Bedrock 知識庫：從建立、檢索到自動更新

> 這一篇對應技能 3.1.8、3.2.7、3.2.8 和 3.3.11。Domain 1 教過怎麼準備文件，Domain 2 教過怎麼判斷檢索好不好，這裡把它**部署成真正能用的系統**：兩種知識庫怎麼選、向量索引怎麼設定、檢索流程有哪些步驟，以及文件改變時怎麼**自動更新**。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **資料來源（Data source）**：知識庫讀取文件的地方，例如一個 S3 前綴或 SharePoint 網站。
- **同步（Sync，也叫擷取 Ingestion）**：把新的、改過的文件切塊、轉成向量並寫入索引。
- **向量索引（Vector index）**：讓系統很快找到相近向量的資料結構。
- **HNSW**：最常用的向量索引演算法，用多層的捷徑快速找到鄰居。
- **重新排序（Reranking）**：對找到的段落重新評分，把最相關的放到前面。
- **存取控制清單（ACL）**：記錄哪些人可以看哪一份文件。

</Vocab>

## 為什麼需要它？先看一個上線三個月後失靈的助手

公司的內部助手剛上線時很準。三個月後開始出問題：

- 規定改了，它還在回答舊的，因為**沒有人記得重新同步**。
- 實習生問薪資結構，它把主管才能看的文件唸了出來，因為**檢索時沒有檢查權限**。
- 文件變成十倍，搜尋從 0.2 秒變成 3 秒，因為**索引的設定還是當初測試時的**。

這三件事都不是模型的問題，而是**系統沒有部署好**。

<Analogy title="📖 生活比喻：圖書館的日常營運">

- **知識庫 = 圖書館**：受管知識庫像是請專業公司代營運；自行管理像是書架、分類法都自己決定。
- **同步 = 新書上架、舊書下架**：沒有人上架，讀者就永遠找不到新書。
- **重新排序 = 館員再幫你挑一次**：電腦先找出三十本，館員看過之後，推薦最適合的三本。
- **文件權限 = 限閱區**：找書的時候就要檢查證件，不能等讀者把書看完才說不行。

</Analogy>

## 核心一：兩種 Bedrock 知識庫

| | **受管知識庫**（Managed Knowledge Base） | **客戶自行管理的知識庫** |
| --- | --- | --- |
| 向量資料庫 | Bedrock 管理，你看不到 | 自己選擇和付費，例如 OpenSearch、S3 Vectors、Aurora |
| 嵌入與重新排序的模型 | 預設由服務提供，也可以指定 | 自己選 |
| 解析與切塊 | 自動依檔案類型處理，包含掃描檔、聲音和影片 | 自己選方法和大小 |
| 資料來源 | S3、SharePoint、Confluence、Google Drive、OneDrive、網頁爬蟲 | 主要使用 S3 |
| 文件層級的權限 | 支援，檢索時依使用者過濾 | 要自己用中繼資料篩選來做 |
| 定期同步 | 可以設定每天、每週或每月 | 自己觸發 |
| 複雜問題 | 內建代理式檢索，會自動拆解問題 | 可以開啟問題拆解 |

**AWS 建議先用受管知識庫。** 只有在下面的情況，才選自行管理：

- 已經有 PostgreSQL 或 OpenSearch，想把向量放在一起，用同一套方式查詢。
- 要控制每一個細節，例如切塊大小、向量維度和索引參數。
- 需要圖形關係（GraphRAG），或要連接 Redshift 等**結構化資料**來產生 SQL。

:::note[📌 舊教材只有第二種]
舊教材和舊考題說的「Bedrock 知識庫」，指的都是自行管理的那一種。題目如果問向量資料庫、切塊方式或 HNSW 參數，就是在講它。
:::

## 核心二：向量索引的設定

自行管理時，建立索引要注意三件事：

1. **維度**要和嵌入模型一致，建立之後不能改。
2. **距離的算法**：文字嵌入通常用餘弦相似度。
3. **索引演算法**：資料量小可以逐筆比對；量大時用 HNSW。

HNSW 有三個常見的參數，考題只會問方向：

| 參數 | 調大會怎樣 | 代價 |
| --- | --- | --- |
| **m**（每個點連接幾個鄰居） | 找得更準 | 更吃記憶體 |
| **ef_construction**（建立索引時看多少候選） | 索引品質更好 | 建立時間變長 |
| **ef_search**（查詢時看多少候選） | 找得更準 | 查詢變慢 |

搜尋變慢時的處理順序：**先用中繼資料篩選縮小範圍**，再考慮量化或降低維度，最後才增加節點。記憶體不足時，量化的效果最明顯。

## 核心三：一次檢索會經過哪些步驟

<div className="flow">
  <div className="flow-node">改寫或拆解問題</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">依權限與中繼資料篩選</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">語意或混合搜尋，取 30 段</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">重新排序，留 5 段</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">產生回答，附上出處</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">護欄檢查</div>
</div>

用 `Retrieve` 只取得段落，回答的部分由自己的程式處理。下面的例子查詢**自行管理**的知識庫，同時使用篩選、混合搜尋和重新排序：

```python
import boto3
client = boto3.client('bedrock-agent-runtime')

resp = client.retrieve(
    knowledgeBaseId='<知識庫 ID>',
    retrievalQuery={'text': 'A200 的電池怎麼更換？'},
    retrievalConfiguration={'vectorSearchConfiguration': {
        'numberOfResults': 30,                                             # 先多取一點
        'overrideSearchType': 'HYBRID',                                    # 關鍵字加語意，向量資料庫要支援
        'filter': {'equals': {'key': 'product', 'value': 'A200'}},         # 只看這個產品
        'rerankingConfiguration': {
            'type': 'BEDROCK_RERANKING_MODEL',
            'bedrockRerankingConfiguration': {
                'numberOfRerankedResults': 5,                              # 重新排序後留下五段
                'modelConfiguration': {'modelArn': '<重新排序模型的 ARN>'}}}}})

for r in resp['retrievalResults']:
    print(round(r['score'], 2), r['content']['text'][:60])
```

受管知識庫的寫法不同，要用 `managedSearchConfiguration`。篩選和重新排序都能設定，搜尋方式則由 Bedrock 自動決定。

| API | 做什麼 | 什麼時候用 |
| --- | --- | --- |
| **Retrieve** | 只回傳段落和分數 | 想自己寫提示、選模型，或把知識庫當成代理的工具 |
| **RetrieveAndGenerate** | 檢索加上產生回答，附出處 | 想最快完成。**只能用在自行管理的知識庫** |
| **AgenticRetrieveStream** | 由模型拆解問題，多次檢索，可以跨好幾個知識庫 | 複雜的問題 |

:::info[🔑 權限要在檢索時檢查]
不要把所有段落都交給模型，再用提示要求它「不要透露機密」。提示可以被繞過，而且模型已經看過內容了。正確的做法是在**檢索時**就用 ACL 或中繼資料，把沒有權限的文件排除掉。
:::

## 核心四：文件改變時自動更新

同步是**增量**的：只處理新增、修改和刪除的文件，沒有改變的不會重做。觸發的方式有三種：

| 方式 | 做法 | 適合 |
| --- | --- | --- |
| **定期同步** | 受管知識庫設定每天、每週或每月；自行管理的用 EventBridge Scheduler | 內容固定時間更新 |
| **事件觸發** | S3 有新檔案時，由 EventBridge 觸發 Lambda，呼叫 `StartIngestionJob` | 更新時間不固定，希望很快生效 |
| **直接寫入** | 呼叫 `IngestKnowledgeBaseDocuments`，只處理指定的文件 | 只改一兩份文件，馬上要能搜尋到 |

事件觸發有一個常見的問題：一次上傳 500 個檔案，就會觸發 500 次。先把事件送進 **SQS**，等幾分鐘再合併成一次同步，比較穩定也比較省錢。

需要更多步驟時，用 **Step Functions** 串成一條流程：

<div className="flow">
  <div className="flow-node">檢查格式與個資</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">同步</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">用測試題評估檢索品質</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">合格才切換給使用者</div>
</div>

**更換嵌入模型時**，不能在原本的索引上修改。先建立第二個知識庫，把全部文件重新處理一次，評估合格之後，再把應用程式切換過去，最後刪除舊的。這就是 RAG 版本的**藍綠部署**。

## 動手做：判斷哪些文件要重新處理

<Scenario title="真實情境：每晚都把兩萬份文件重新轉成向量">

同事寫的更新程式，每晚都把全部文件重做一次，嵌入模型的費用越來越高。你要說明增量同步怎麼判斷哪些文件有改變。

</Scenario>

### 🛠️ 跟著做一次

這個練習只用 Python 內建功能，不會用到任何 AWS 資源。Bedrock 知識庫的同步也是類似的概念，不用自己寫；自己架設 RAG 時就需要這段程式。

```python
import hashlib

def digest(text):                                    # 內容只要改一個字，結果就完全不同
    return hashlib.sha256(text.encode()).hexdigest()

indexed = {                                          # 上次同步時記下的內容摘要
    'old-campaign.md': digest('週年慶活動到 11 月 30 日'),
    'returns.md': digest('退貨期限 7 天'),
    'shipping.md': digest('滿 500 元免運'),
}
current = {                                          # 現在資料來源裡的文件
    'returns.md': '退貨期限 14 天',
    'shipping.md': '滿 500 元免運',
    'warranty.md': '保固一年',
}
for name in sorted(indexed.keys() | current.keys()):
    if name not in current:
        action = 'delete its vectors'
    elif name not in indexed:
        action = 'embed (new)'
    elif digest(current[name]) != indexed[name]:
        action = 'embed again (changed)'
    else:
        action = 'skip'
    print(f'{name:16} {action}')
```

**預期結果：**

```
old-campaign.md  delete its vectors
returns.md       embed again (changed)
shipping.md      skip
warranty.md      embed (new)
```

**刪除**是最容易漏掉的一步。活動已經結束，向量卻還在索引裡，助手就會繼續告訴客人舊的優惠。

:::warning[🚑 常踩雷]
- **只新增、不刪除**：舊文件一直留在索引裡。正解：從資料來源刪除檔案後，也要重新同步。
- **上傳檔案就以為完成了**：S3 有新檔案，不代表知識庫已經知道。正解：設定定期同步或事件觸發。
- **用提示保護機密**：正解：檢索時就過濾。
- **一次取回 50 段全部交給模型**：費用高，品質也不一定好。正解：重新排序後只留幾段。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「最少的維運，資料在 SharePoint 和 Google Drive」→ 受管知識庫。
- 「不同部門只能看到自己的文件」→ 文件層級的 ACL，或中繼資料篩選。
- 「檔案上傳後幾分鐘內就要能搜尋到」→ S3 事件、EventBridge、Lambda 呼叫 `StartIngestionJob`。
- 「搜尋結果有相關段落，但排在後面」→ 重新排序。
- 「想自己控制提示和模型，只需要段落」→ `Retrieve`。
- 「提高向量搜尋的召回率，可以接受慢一點」→ 提高 `ef_search`。
- 「更換嵌入模型，不能中斷服務」→ 建立新的知識庫，評估後再切換。
:::

## 一分鐘小結

- **兩種知識庫**：受管的先用，需要完全控制、圖形或結構化資料時才自行管理。
- **索引**：維度要相符，HNSW 的參數越大越準，但更慢或更吃記憶體。
- **檢索流程**：篩選、搜尋、重新排序、產生回答、護欄。
- **更新**：增量同步，用排程、事件或直接寫入觸發，不要忘記刪除。

<Refs>

- [Bedrock 知識庫](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)
- [自行管理的向量資料庫](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html)
- [知識庫的查詢設定](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html)
- [連接結構化資料](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-structured.html)

</Refs>

## 下一步

👉 [AI 代理與 Bedrock AgentCore](./agents-agentcore.md)
