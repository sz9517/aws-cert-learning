---
sidebar_position: 6
title: 生成式 AI 的資料：嵌入、切塊與微調資料
---

# 生成式 AI 的資料：嵌入、切塊、向量資料庫與微調資料

> 這一篇對應 C02 新增的技能 1.1.7、1.2.5、1.2.6、1.2.7、1.2.9 和 1.3.6。重點有三個：文件要怎麼**切塊**並轉成**嵌入**，才搜尋得到；**向量資料庫**怎麼選；以及**微調**和**蒸餾**要準備什麼樣的資料，送出去訓練之前要先檢查什麼。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **權杖（Token）**：語言模型讀寫文字的最小單位。英文大約 4 到 6 個字元是一個權杖，中文通常一個字就用掉一個以上。
- **嵌入（Embedding）**：把一段文字或一張圖換成一長串數字，意思相近的內容，數字也會相近。
- **維度（Dimension）**：這串數字有幾個，例如 1,024。
- **切塊（Chunking）**：把長文件切成小段，每一段各自轉成嵌入。
- **向量資料庫（Vector store）**：保存嵌入，並能快速找出「最相近」的幾筆。
- **中繼資料（Metadata）**：描述資料的資料，例如部門、日期、版本。
- **蒸餾（Distillation）**：讓大模型當老師，教會又小又便宜的模型做同一件事。

</Vocab>

## 為什麼需要它？先看一個答非所問的客服機器人

團隊把 300 頁的產品手冊丟給 RAG 系統，結果：

- 問「保固多久」，它回答的是去年的舊規定。
- 問「A200 的電池怎麼換」，它找到的是 A100 的段落。
- 問表格裡的規格，它說找不到。

模型沒有問題，問題在**資料準備**：舊版文件沒有標日期，段落切塊時把型號切掉了，表格則變成一堆沒有欄位名稱的數字。RAG 系統的品質，多半在使用者提問之前就決定了。

<Analogy title="📚 生活比喻：替圖書館建立索引卡">

- **切塊 = 決定一張索引卡寫多少內容**：寫一整本書太籠統，寫一個字又看不出意思。
- **嵌入 = 依「意思」擺放卡片**：談退貨的卡片都放在附近，就算用詞不同也找得到。
- **中繼資料 = 卡片右上角的標籤**：年份、型號、適用部門，先篩選再找。
- **向量資料庫 = 卡片櫃**：有的櫃子拿取極快，有的便宜但慢一點。

</Analogy>

## 核心一：文字進模型之前

語言模型不是一個字一個字讀，而是先把文字切成**權杖**。這件事影響兩個地方：

- **費用**：輸入和輸出都依權杖數計費。
- **長度上限**：模型一次能看的權杖有上限，嵌入模型也一樣，太長的段落會被拒絕或截斷。

準備文字時的重點：

1. **去掉沒有意義的內容**：頁首、頁尾、頁碼、HTML 標籤、重複的版權聲明。
2. **保留結構**：標題、清單和表格的欄位名稱都是線索，不要壓成一整段純文字。
3. **不要過度清理**：傳統的文字分析會去掉常用字、把單字還原成原形，但現代的嵌入模型看得懂完整的句子，這樣做反而會損失資訊。
4. **補上領域用語**：公司內部的縮寫，可以在文件裡寫出全名，或加入同義的說法。這就是針對領域的**資料擴增**。

## 核心二：嵌入模型怎麼選

| 看什麼 | 為什麼重要 |
| --- | --- |
| **語言** | 中文文件要選支援多語的模型，並用自己的句子測試 |
| **資料類型** | 只有文字，或要能同時搜尋文字和圖片（多模態嵌入） |
| **維度** | 維度高比較精細，但儲存和搜尋都比較貴。Titan Text Embeddings V2 可以選 1,024、512 或 256 |
| **最大輸入長度** | 決定一塊最多能有多長 |

三條一定要記住的規則：

- **文件和問題要用同一個嵌入模型。** 不同模型產生的數字不能互相比較。
- **換了模型或維度，全部文件都要重新產生嵌入。** 不能只處理新文件。
- **向量索引的維度必須和模型一致。** 索引建好之後不能更改，選錯就得重建。

用幾行程式就能看出嵌入在做什麼：

```python
import boto3, json

bedrock = boto3.client('bedrock-runtime', region_name='us-east-1')

def embed(text):
    body = json.dumps({'inputText': text, 'dimensions': 256, 'normalize': True})
    resp = bedrock.invoke_model(modelId='amazon.titan-embed-text-v2:0', body=body)
    return json.loads(resp['body'].read())['embedding']

def similarity(a, b):  # 向量已經正規化，內積就等於餘弦相似度
    return sum(x * y for x, y in zip(embed(a), embed(b)))

print(similarity('How do I return a product?', '退貨要怎麼辦理？'))      # 分數高：意思相同
print(similarity('How do I return a product?', 'Our office is in Taipei.'))  # 分數低：無關
```

## 核心三：切塊與中繼資料

切得太大，一塊裡混了好幾個主題，搜尋不準，也浪費權杖。切得太小，意思不完整。以 Bedrock 知識庫提供的方式為例：

| 切塊方式 | 怎麼切 | 適合 |
| --- | --- | --- |
| **預設** | 每塊大約 300 個權杖，不會把句子切斷 | 一般文件，先從這裡開始 |
| **固定大小** | 自己設定每塊上限和重疊比例 | 想控制大小，內容結構單純 |
| **階層式**（Hierarchical） | 切成大塊（父）和小塊（子）。用小塊搜尋，回傳大塊 | 合約、手冊：搜尋要精準，回答又需要前後文 |
| **語意式**（Semantic） | 用模型判斷意思在哪裡轉換，再從那裡切開 | 主題常常跳換的長文。會使用模型，所以要另外付費 |
| **不切塊** | 一個檔案就是一塊 | 檔案本來就很短，例如常見問題，或已經自己切好 |

**重疊**（Overlap）讓相鄰的兩塊共用一小段文字，避免答案剛好落在切開的地方。

**掃描檔、表格和圖片**要換解析方式。預設的解析器只處理文字；內容有大量表格或圖表時，改用 Bedrock Data Automation 或基礎模型來解析，能保留欄位的對應關係。

**中繼資料**是答非所問最有效的解藥。替每份文件加上 `product`、`version`、`department`、`effective_date`，搜尋時先篩選 `product = A200`，就不會找到 A100 的段落。它也能用來控管：只搜尋提問者有權限看的部門。

:::info[🔑 現在有兩種 Bedrock 知識庫]
- **受管知識庫**（Managed Knowledge Base）：嵌入模型、切塊、向量儲存和重新排序都由 Bedrock 管理，AWS 建議優先使用。
- **客戶自行管理的知識庫**：向量資料庫、解析和切塊都自己選，需要完全控制時使用。

舊教材只會提到第二種。上面的切塊設定也屬於第二種。兩者的差別在 Domain 3 會詳細說明。
:::

## 核心四：向量資料庫怎麼選

| 選項 | 適合 | 要知道的事 |
| --- | --- | --- |
| **Amazon OpenSearch Service**（受管叢集或 Serverless） | 查詢量大、要求低延遲、需要同時比對關鍵字和語意 | 功能最完整，也比較貴 |
| **Amazon S3 Vectors** | 向量非常多，但查詢不頻繁 | 儲存成本最低，查詢在一秒以內，不必準備伺服器 |
| **Aurora 或 RDS for PostgreSQL 加上 pgvector** | 已經在用 PostgreSQL，要把向量和訂單、會員資料一起查 | 用 SQL 就能合併查詢 |
| **Amazon Neptune Analytics** | 答案需要跨文件的關係，例如供應商和零件的關聯（GraphRAG） | Bedrock 知識庫匯入文件時，會用基礎模型自動找出實體和關係，不必自己整理圖形資料 |

考題通常給兩個條件：**查詢頻率**和**現有系統**。查詢很少又要省錢，選 S3 Vectors；已經有 PostgreSQL，選 pgvector；高流量又要混合搜尋，選 OpenSearch。

**怎麼擴展：**

- 資料量變大後，不可能每次都和全部向量比對。**HNSW** 這類近似搜尋只比對一部分，速度快很多，代價是偶爾漏掉一兩筆，而且比較吃記憶體。
- **量化**（Quantization）把每個數字用更少的位元表示，例如二進位向量，可以大幅減少記憶體。Bedrock 知識庫能用的向量資料庫中，只有 OpenSearch 支援二進位向量。
- 降低維度也有效：1,024 維改成 512 維，儲存量減半，品質通常只差一點，但要自己測。

## 核心五：微調和蒸餾要準備什麼資料

| 方法 | 要準備的資料 | 用在哪裡 |
| --- | --- | --- |
| **監督式微調** | **成對**的提示和理想回答，通常從數百筆開始 | 固定的格式、語氣或分類任務 |
| **強化微調** | 提示，加上一個會打分數的**獎勵函數**（Lambda） | 正確答案很難寫，但容易判斷好壞 |
| **蒸餾** | 提示就夠了，由**老師模型**產生回答；也可以使用既有的呼叫日誌 | 讓小模型接近大模型的品質，降低費用和延遲 |
| **持續預訓練**（Continued pre-training） | 大量**沒有標籤**的領域文字，例如內部技術文件 | 讓模型熟悉專業領域的用語 |

資料存成 **JSON Lines**：每行一筆，副檔名是 `.jsonl`。單次任務用提示與回答：

```json
{"prompt": "Classify the ticket: my screen is cracked", "completion": "hardware"}
```

對話型模型使用和 Converse API 相同的格式：

```json
{"schemaVersion": "bedrock-conversation-2024", "system": [{"text": "你是退貨客服，回答不超過三句。"}], "messages": [{"role": "user", "content": [{"text": "鞋子可以退嗎？"}]}, {"role": "assistant", "content": [{"text": "可以，請在七天內申請。"}]}]}
```

（實際檔案裡，每一筆都要寫在同一行。）

**品質比數量重要。** 五百筆答案一致的資料，效果通常好過一萬筆互相矛盾的資料。要保留一部分當驗證集，而且不能和訓練集重複。

## 核心六：送出訓練之前先檢查

微調依權杖數和訓練輪數計費，資料有錯，錢就白花了。送出之前至少檢查六件事：

1. **格式**：每一行都是合法的 JSON，必要欄位都在。
2. **長度**：沒有超過模型的權杖上限。
3. **配對**：回答真的在回答那個提示，沒有空白，也沒有同一個問題卻有兩種答案。
4. **重複**：訓練集內沒有大量重複，驗證集也沒有混進訓練集的資料。
5. **敏感資料**：英文資料可以用 Comprehend 找出個資；中文資料用自己的正規表示式或 Guardrails，並先實測。
6. **內容安全**：篩掉有害、歧視或含有惡意指令的內容。有人可能故意放進壞資料，影響模型的行為，這叫**資料投毒**（Data poisoning）。

最後再由人抽查幾十筆，確認語氣和答案都符合公司的標準。

## 動手做：替微調資料寫一個檢查程式

<Scenario title="真實情境：微調工作排了一小時，結果第 7 行少一個括號">

團隊收集了客服問答要拿去微調。你要先寫一個小程式，把格式錯誤、空白、個資、重複和互相矛盾的資料都找出來。

</Scenario>

### 🛠️ 跟著做一次

這個練習只用 Python 內建功能，不會用到任何 AWS 資源。先建立一份故意有問題的資料：

```bash
cat > train.jsonl <<'EOT'
{"prompt": "How long do I have to return a product?", "completion": "You can return it within 7 days."}
{"prompt": "How long do I have to return a product?", "completion": "You can return it within 30 days."}
{"prompt": "Where is my order?", "completion": ""}
{"prompt": "Who handles refunds?", "completion": "Please write to amy@example.com."}
{"prompt": "Do you ship overseas?", "completion": "Yes, to 12 countries."}
{"prompt": "Do you ship overseas?", "completion": "Yes, to 12 countries."}
{"prompt": "Can I change the address?", "completion": "Yes, before it ships."
EOT
```

再把下面的程式存成 `check.py`，執行 `python3 check.py`：

```python
import json, re

EMAIL = re.compile(r'[\w.+-]+@[\w-]+\.[\w.]+')
seen, answers = set(), {}

for n, line in enumerate(open('train.jsonl', encoding='utf-8'), 1):
    try:
        row = json.loads(line)
        prompt, completion = row['prompt'].strip(), row['completion'].strip()
    except (ValueError, KeyError) as e:
        print(f'{n}: 格式錯誤（{type(e).__name__}）')
        continue
    if not prompt or not completion:
        print(f'{n}: 提示或回答是空的')
    if EMAIL.search(prompt + completion):
        print(f'{n}: 含有 email')
    if (prompt, completion) in seen:
        print(f'{n}: 和前面的資料完全重複')
    elif prompt in answers and answers[prompt] != completion:
        print(f'{n}: 同一個問題出現不同的答案')
    seen.add((prompt, completion))
    answers.setdefault(prompt, completion)
```

**預期結果：**

```
2: 同一個問題出現不同的答案
3: 提示或回答是空的
4: 含有 email
6: 和前面的資料完全重複
7: 格式錯誤（JSONDecodeError）
```

實際專案可以把這個檢查放進資料流程，只要有任何一行輸出，就不啟動微調工作。

:::warning[🚑 常踩雷]
- **換了嵌入模型，卻只處理新文件**：新舊向量無法比較，搜尋結果會很奇怪。正解：全部重新產生。
- **所有文件都切成一樣大**：正解：常見問題一題一塊，合約用階層式切塊，再用真實問題測試。
- **沒有中繼資料**：舊版和新版文件混在一起。正解：至少標上版本、日期和適用範圍。
- **知識會變，卻用微調來教**：下個月規定改了，就要重新訓練。正解：會變的知識用 RAG，固定的行為才用微調。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「搜尋要精準，但回答需要完整的前後文」→ 階層式切塊。
- 「找到錯誤產品或舊版本的段落」→ 加上中繼資料並篩選。
- 「向量很多、很少查詢、要最省錢」→ S3 Vectors。
- 「向量要和現有的 PostgreSQL 資料一起查」→ pgvector。
- 「同時需要關鍵字和語意搜尋，查詢量大」→ OpenSearch Service。
- 「讓便宜的小模型接近大模型的品質，手上只有提示」→ 蒸餾。
- 「大量沒有標籤的專業文件」→ 持續預訓練。
:::

## 一分鐘小結

- **嵌入**：文件和問題用同一個模型，換模型就全部重做。
- **切塊**：先用預設，再依文件類型調整，並加上中繼資料。
- **向量資料庫**：看查詢頻率、延遲和現有系統。
- **訓練資料**：微調要成對，蒸餾只要提示，持續預訓練用沒有標籤的文字。
- **檢查**：格式、長度、配對、重複、個資、安全，六項都過了再訓練。

<Refs>

- [Bedrock 知識庫](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)
- [知識庫的切塊方式](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html)
- [自行管理的向量資料庫](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html)
- [Amazon S3 Vectors](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html)
- [準備微調資料](https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html)
- [自訂模型的方法](https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html)

</Refs>

## 下一步

👉 來複習：[Domain 1 核心名詞閃卡](./flashcards.md)
