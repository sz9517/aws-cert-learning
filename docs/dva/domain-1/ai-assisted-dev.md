---
sidebar_position: 6
title: AI 輔助開發（C03 新重點）
---

# AI 輔助開發：Kiro 與 Amazon Bedrock（C03 新重點）

DVA-C03 和舊版 C02 最大的差別，就是**正式把「AI 輔助開發」寫進考綱**。這不是行銷話術，而是在反映**開發者現在真正的工作方式**：打開 IDE、一邊寫程式一邊有 AI 助理幫你補程式、解釋別人寫的程式、挑出可能的 bug、產生單元測試。AWS 想確認你除了會用 SDK 串服務，也懂得**把 AI 工具納入開發流程、而且會負責任地使用它**。

本篇對應考綱的兩個技能：**1.1.9** 是用 AI 工具產生、審查、最佳化程式碼，工具以 **Kiro** 為例；**1.1.10** 是把受管 AI 服務整合進應用程式，服務以 **Amazon Bedrock** 為例。

<Scenario title="真實情境：你平常就在做的事">

你接到需求，要寫一個 <Term en="Lambda">AWS Lambda</Term> 函式去處理 <Term en="Simple Queue Service">SQS</Term> 訊息、寫進 <Term en="DynamoDB">DynamoDB</Term>。以前你得翻文件、複製貼上樣板、自己慢慢湊。現在你在 IDE 裡用自然語言描述需求，AI 就先幫你把骨架、SDK 呼叫、錯誤處理產出來，你再逐行審查、修正、補上測試。寫得更快，但**判斷對不對的責任還是在你身上**——這正是 C03 想考的重點。

</Scenario>

## 為什麼 C03 要納入 AI 輔助開發

<Analogy title="🏢 生活比喻：資淺同事 vs. 萬能保母">

把 AI 助理想成一個**很勤快、讀過海量程式碼的資淺同事**：它出手快、樣板熟、常常給你不錯的起點；但它**不保證每次都對**，也不懂你專案的商業規則與安全要求。你是資深的那個，負責**審查、把關、負責**。考試會站在「資深開發者」的角度問你：AI 給的東西，你怎麼判斷能不能用。

</Analogy>

開發現場早就在用 AI 補程式，AWS 把這件事納入認證，是要你具備三種能力：

- **會用**：知道 AI 工具能幫你做什麼、在哪個環節省時間。
- **會看**：看得懂 AI 產出的程式在做什麼，能解釋、能挑錯。
- **會把關**：知道哪些地方不能盲信（安全、正確性、成本），該人工審查就審查。

## 為什麼開發者要用它？好處與優缺點

先講白話的「好處」——為什麼大家搶著用：

- **快**：樣板、SDK 呼叫、設定格式不用再翻文件慢慢湊，描述一句話就先有骨架，開發速度明顯變快。
- **少樣板**：重複性高、沒什麼思考含量的程式（例如標準的錯誤處理、分頁迴圈、建立 client），交給它產，你省力氣專注在商業邏輯。
- **幫你找 bug / 解釋程式**：貼上出錯的片段或看不懂的舊程式，它能指出可能的問題、用白話解釋，接手別人的程式特別有用。
- **補測試**：單元測試的樣板最煩，讓它先產一批含邊界條件的案例，你再補專案特有情境。

但好處背後都有對應的代價，考試與實務都要能講清楚這組對照：

| 優點（好在哪） | 缺點 / 風險（要當心的） |
| --- | --- |
| 快、省時間，起步門檻低 | 可能產生**看似正確但其實錯**的程式（幻覺、商業規則不符） |
| 幫你補樣板、少打重複碼 | 可能給**過寬的 IAM 權限**（例如 `*`），埋下安全洞 |
| 能解釋程式、加速接手 | 有**安全疑慮**：把金鑰寫死、漏掉輸入驗證、用過時寫法 |
| 自動產測試、提高覆蓋率 | 它**不懂你的專案脈絡**（商業規則、法遵、成本上限） |

:::info[🔑 一句話抓重點]
AI 的價值是**把你從樣板和查文件裡解放出來**，讓你專注在判斷與設計；但「快」不等於「對」，省下的時間有一部分要**還回去做審查**。
:::

## 什麼時候要特別小心 / 不能全交給它

不是每種程式都適合「生成了就用」。**越牽涉金流、權限、安全、個資的地方，越不能全交給 AI**，一定要人工審查、甚至重寫：

- **金流 / 計費邏輯**：扣款、退款、對帳、冪等性（同一筆交易重試不能重複扣款）。這類錯誤直接變成金錢損失，AI 不懂你的對帳規則。
- **權限設定（IAM）**：AI 很愛圖方便給 `Action: "*"` 或 `Resource: "*"`。正式環境必須收斂到**最小權限**，由你判斷到底需要哪幾個動作、哪些資源。
- **安全與機敏資料**：加解密、金鑰與祕密的處理、輸入驗證與注入防護、驗證 / 授權流程——錯了就是資安事故。
- **合規 / 法遵**：個資、稽核紀錄、資料保留政策，這些規則只有你（和你的公司）知道。

:::tip[💡 判斷原則]
問自己一句話：**「這段程式錯了，最糟會怎樣？」** 只是版面跑掉，可以大膽用 AI 起草；但只要可能造成**金錢損失、資料外洩、權限過大**，就把 AI 產出當「草稿」，逐行審查後再上。
:::

## Kiro：先寫規格、再寫程式的 AI 開發工具（技能 1.1.9）

<Vocab title="📌 先認識這些名詞">

- **Kiro**：AWS 的 AI 開發環境（IDE），也有命令列版本（CLI）。可以對話、產程式、解釋程式、審查、重構。
- **規格（Spec）**：動手寫程式之前先寫好的三份文件：需求、設計、任務清單。
- **引導檔（Steering）**：寫給 Kiro 看的專案規則，例如命名方式、用哪個測試框架、IAM 權限不准用 `*`，產碼時會照著做。
- **Hook（自動觸發）**：某個事件發生時自動執行的動作，例如存檔後請 AI 更新對應的測試。
- **MCP 伺服器**：用共通的協定，把文件、資料庫、內部系統這類外部工具接給 Kiro 用。

</Vocab>

**Kiro** 是 AWS 目前的 AI 開發工具。它的前身是 Amazon Q Developer：2026/5/15 起不再接受新註冊，IDE 外掛與訂閱在 2027/4/30 終止。舊教材寫到它時，對應到 Kiro 就好。

Kiro 最大的特色是**規格驅動開發**（spec-driven development）：不是丟一句話就直接產出整包程式，而是先把要做什麼寫清楚，再一步步往下走。

<div className="flow">
<div className="flow-node">需求：要做到什麼</div>
<div className="flow-arrow">→</div>
<div className="flow-node">設計：打算怎麼做</div>
<div className="flow-arrow">→</div>
<div className="flow-node">任務：拆成小步驟</div>
<div className="flow-arrow">→</div>
<div className="flow-node">程式碼：一項一項完成</div>
</div>

每一步都先看過、改好，再進下一步。好處是**錯得早、改得便宜**：「同一則訊息不能寫入兩次」這種要求，在需求裡只要改一行；等程式都寫完才發現漏了，就得重做。

對 DVA-C03 來說，記住它涵蓋的這幾類能力就夠了：

| 能力 | 它幫你做什麼 | 開發時的用法 |
| --- | --- | --- |
| **規格驅動生成** | 依需求、設計與任務清單產生程式碼、樣板 | 「幫我寫一個讀 S3 物件的 Lambda」先變成規格，再給骨架 |
| **解釋既有程式** | 用白話說明一段程式在做什麼 | 接手別人的程式、看不懂時問它 |
| **自動審查** | 掃描找出潛在 bug、品質與安全問題 | 送審前先讓它掃一遍 |
| **安全掃描** | 找出寫死的金鑰、過寬的 IAM 權限、漏掉的輸入驗證 | 合併前的固定步驟，結果由人判斷 |
| **重構** | 不改變行為，只整理程式結構 | 拆開太長的函式、抽出重複的程式碼 |
| **產生單元測試** | 針對函式產生測試案例 | 補測試覆蓋率，省掉手寫樣板 |

:::tip[💡 考試重點]
考試不會考你「Kiro 的按鈕在哪」，而是考**概念與定位**：它是 **AI 開發工具（IDE 與 CLI）**，先寫規格再寫程式，能**產碼、解釋、審查、重構、產測試**。另外分清楚三個名詞：專案規則寫在 **steering**，事件觸發的自動動作是 **hook**，接外部工具用 **MCP**。重點永遠是「**AI 加速、但人仍需把關**」。
:::

## 在實際開發流程怎麼用

把一個典型的 Lambda 開發流程走一遍，看 AI 在每一步怎麼幫忙：

<div className="flow">
<div className="flow-node">描述需求</div>
<div className="flow-arrow">→</div>
<div className="flow-node">生成骨架 / 樣板</div>
<div className="flow-arrow">→</div>
<div className="flow-node">人工審查修正</div>
<div className="flow-arrow">→</div>
<div className="flow-node">產生單元測試</div>
<div className="flow-arrow">→</div>
<div className="flow-node">找 bug / 最佳化建議</div>
</div>

1. **寫 Lambda、生成樣板**：用自然語言描述（「處理 SQS 事件、寫入 DynamoDB、含重試」），讓它先給出函式骨架、SDK 呼叫、基本錯誤處理。你省掉翻文件與打樣板的時間。
2. **解釋既有程式**：接手別人寫的程式看不懂時，請它逐段說明，快速進入狀況。
3. **找 bug**：貼上出錯的程式或錯誤訊息，請它分析可能原因、給修正方向。
4. **寫測試**：請它針對函式產生單元測試案例（含邊界條件），你再補上專案特有的情境。
5. **最佳化建議**：請它看一段程式，建議更有效率或更符合最佳實務的寫法（例如用批次寫入取代逐筆呼叫）。

<Scenario title="真實情境：把它當起點，不是終點">

AI 給你的 Lambda 骨架可能**漏了冪等性處理**、**用了過寬的 IAM 權限**、或**沒處理部分批次失敗**。這些正是 DVA 很愛考的開發細節。AI 幫你起步，但這些「對不對」的判斷，考試要的是**你**會做。

</Scenario>

## 負責任使用：人仍需把關

這是 C03 在 AI 這塊**最想強調的觀念**，也是最容易出考題的角度：**AI 是助理，不是最終決策者。**

:::warning[🚑 別盲信 AI 產出]
AI 生成的程式**不保證正確、不保證安全、不保證最佳**。常見風險：

- **正確性**：邏輯看似合理但有隱藏 bug，或不符合你的商業規則。
- **安全性**：可能給出過寬的 IAM 權限、把金鑰寫死在程式裡、忽略輸入驗證。
- **最佳實務**：可能用了過時或低效的寫法。

**每一段 AI 產出都要人工審查**，就像審查資淺同事的 Pull Request 一樣。
:::

:::info[🔑 一句話記住]
**AI 負責加速，人負責負責。** 產出要經過你的理解、審查與測試，才算數。考試問到 AI 時，選項裡 **「仍需人工審查 / 驗證」那個方向通常是對的**。
:::

:::warning[🚑 常踩雷]
以下幾個是 AI 輔助開發最容易出事的地方，也是考試愛設計的陷阱選項：

- **盲信產出直接上**：看起來跑得動就當作對的，沒逐行理解、沒測試就送上正式環境。
- **把金鑰 / 祕密貼進提示**：為了讓 AI「看懂」，直接把 access key、密碼、連線字串、正式資料貼進對話框——等於把機敏資料送出去。要用**佔位符**（如 `<YOUR_API_KEY>`）代替。
- **未審查就上正式**：AI 產出只當「草稿」，一定要經過 code review、測試、安全檢查才併入主幹。
- **忽略最小權限**：直接採用 AI 給的 `"*"` 權限圖方便，沒收斂到真正需要的動作與資源。
- **讓它亂動你不懂的程式**：請它「升級 / 重構」一大段你看不懂的程式卻不驗證，出事時連哪裡壞了都不知道。
- **忽略成本影響**：AI 可能給出「能跑但很貴」的寫法（逐筆呼叫、沒分頁、沒快取），正式流量一上帳單爆增。
:::

## 具體例子：請 Kiro 產一個 Lambda handler，你該檢查什麼

假設你請 Kiro：「幫我寫一個處理 SQS 訊息、寫入 DynamoDB 的 Node.js Lambda handler」。它很快給你一段看起來完整的程式。**先別急著用**——照下面這張清單逐點把關：

<div className="flow">
<div className="flow-node">AI 產出骨架</div>
<div className="flow-arrow">→</div>
<div className="flow-node">檢查權限與祕密</div>
<div className="flow-arrow">→</div>
<div className="flow-node">檢查正確性與重試</div>
<div className="flow-arrow">→</div>
<div className="flow-node">補測試 → 送審</div>
</div>

| 檢查點 | 你要問自己 / 要修的地方 |
| --- | --- |
| **IAM 權限** | 它給的執行角色是不是 `dynamodb:*`、`Resource: "*"`？收斂成只有需要的動作（如 `dynamodb:PutItem`）與**那一張表**的 ARN。 |
| **金鑰 / 祕密** | 有沒有把金鑰、連線字串**寫死在程式裡**？改用**環境變數**，機敏值用 Secrets Manager / Parameter Store。 |
| **冪等性** | SQS 可能**重送同一則訊息**。寫入 DynamoDB 有沒有做冪等（條件寫入、用訊息 ID 當鍵）？不然會重複寫、金流情境會重複扣款。 |
| **部分批次失敗** | 一批多則訊息處理到一半失敗，有沒有回報 `batchItemFailures`？否則整批重試、已成功的被重做。 |
| **錯誤處理** | 例外有沒有被吞掉？失敗訊息會不會進 DLQ？還是默默消失。 |
| **輸入驗證** | 直接信任 `event` 內容？惡意或畸形訊息要先驗證再處理。 |
| **成本 / 效率** | 是逐筆 `PutItem` 還是用 `BatchWriteItem`？量大時逐筆呼叫又慢又貴。 |

:::tip[💡 重點不是產碼，是把關]
AI 產的那段骨架幫你省了翻文件的時間，但上面這張清單裡的判斷——**權限收斂、冪等、重試、成本**——正是 DVA-C03 Domain 1 最愛考的開發細節，也是 AI **代替不了你**的部分。把 AI 當成「交草稿的資淺同事」，你負責 review。
:::

## 把 AI 服務接進應用程式：呼叫 Amazon Bedrock（技能 1.1.10）

前面講的是讓 AI 幫你寫程式，這一段換個方向：**讓你的程式去呼叫 AI**。例如客服系統收到一則很長的客訴，先請模型摘要成一句話，再存進資料庫。模型不必自己架，**Amazon Bedrock** 是受管服務，用 AWS SDK 就能呼叫，和呼叫 DynamoDB 差不多。

先選對 API：

| API | 特色 | 什麼時候用 |
| --- | --- | --- |
| **`Converse`** | 支援訊息的模型都用**同一種格式**，換模型時程式幾乎不用改 | 對話、摘要、分類，先考慮它 |
| **`InvokeModel`** | 請求內容要照**各模型自己的格式**寫 | 產生圖片或嵌入向量，或需要模型專屬的格式 |
| **`ConverseStream`**、**`InvokeModelWithResponseStream`** | 上面兩個的**串流版**，邊產生邊回傳 | 聊天畫面，讓使用者先看到開頭 |

```js
// summarize.mjs：請模型把客訴摘要成一句話
import { BedrockRuntimeClient, ConverseCommand } from '@aws-sdk/client-bedrock-runtime';

// client 建在 handler 外面，重複使用；maxAttempts 含第一次呼叫
const client = new BedrockRuntimeClient({ maxAttempts: 5 });

export const handler = async (event) => {
  const resp = await client.send(new ConverseCommand({
    modelId: process.env.MODEL_ID, // 放環境變數，換模型不必改程式
    system: [{ text: '把客訴內容摘要成一句話。' }],
    messages: [{ role: 'user', content: [{ text: event.complaint }] }],
    inferenceConfig: { maxTokens: 300 }, // 限制回應長度
  }));
  if (resp.stopReason === 'max_tokens') console.warn('回應被截斷，請調高 maxTokens');
  const block = resp.output.message.content.find((item) => item.text);
  return { summary: block?.text };
};
```

程式本身很短，考試在意的是它周圍的四件事：

- **IAM 權限**：Lambda 的執行角色要有 `bedrock:InvokeModel`（`Converse` 檢查的也是這個動作），用串流版就再加 `bedrock:InvokeModelWithResponseStream`。`Resource` 只列核准的模型，政策寫法見 [AI 服務安全](../domain-2/ai-security.md)。少了權限會收到 `AccessDeniedException`。
- **節流與重試**：超過帳號的配額時，Bedrock 會回 `ThrottlingException`（HTTP 429）。SDK 會自動用**指數退避**重試，`maxAttempts` 決定最多試幾次。試完還是失敗，就先回一段預設訊息，或把工作放進 SQS 稍後再做。`ValidationException` 和 `AccessDeniedException` 重試幾次都一樣，要改的是請求內容或權限。
- **串流**：模型寫一大段文字可能要好幾秒。`ConverseStream` 會把回應拆成許多小塊（`contentBlockDelta`）陸續送回，使用者不用盯著空白畫面。中間隔著 Lambda 時也要一路串流：函式網址的 `InvokeMode` 設成 `RESPONSE_STREAM`，handler 也改用串流寫法；預設的 `BUFFERED` 會等整段完成才回傳。
- **逾時**：Lambda 預設逾時只有 **3 秒**，等模型回應通常不夠；前面有 API Gateway 時，REST API 的整合逾時預設是 **29 秒**。更久的工作改成非同步：先回「處理中」，完成後再通知。

這篇的主線在這裡一樣適用：**模型的回應也要檢查過才能用**。要它輸出 JSON，就先驗證格式再往下傳；不要把回應直接當成 SQL 或指令執行。內容過濾、個資遮蔽與代理的權限控制，寫在 [AI 服務安全](../domain-2/ai-security.md)。

:::tip[💡 考試重點：四個 AI 服務怎麼分]
- **Amazon Bedrock**：讓你的應用程式呼叫模型。
- **Amazon Bedrock AgentCore**：執行與管控會動手做事的 AI 代理。
- **Kiro**：幫你寫、審查、測試程式碼。
- **Amazon Quick**：分析資料、看儀表板，Quick Sight 是其中一部分。
:::

## AI 如何貫穿 DVA 四大領域

C03 不是把 AI 塞在某一章，而是讓它**融進四大領域**。用一條線串起來看：

<div className="flow">
<div className="flow-node">Domain 1 產碼</div>
<div className="flow-arrow">→</div>
<div className="flow-node">Domain 3 產測試</div>
<div className="flow-arrow">→</div>
<div className="flow-node">Domain 3 CI/CD 核准</div>
<div className="flow-arrow">→</div>
<div className="flow-node">Domain 4 除錯</div>
<div className="flow-arrow">→</div>
<div className="flow-node">Domain 4 效能建議</div>
</div>

| 領域 | 考綱技能 | AI 輔助的切入點 |
| --- | --- | --- |
| **1. 用 AWS 服務開發（30%）** | 1.1.9、1.1.10 | 生成 Lambda / SDK 樣板、解釋既有程式、自動審查；在應用程式裡呼叫 Bedrock |
| **2. 安全（26%）** | 2.3.1～2.3.5 | 使用與整合 AI 服務的安全風險：模型存取、資料隱私、內容過濾、代理權限、日誌保護 |
| **3. 測試與部署（22%）** | 3.2.5、3.3.9 | 產生單元 / 回歸測試；CI/CD 流程裡的自動化部署核准、資源佈建與驗證 |
| **4. 疑難排解與最佳化（22%）** | 4.1.5、4.3.6 | 錯誤分析與除錯建議、效能最佳化建議 |

（Domain 2 還有另一面——AI 產出本身也要通過**安全審查**，權限與金鑰別交給它亂給。）

:::tip[💡 本站做法]
AI 的共通觀念集中在這一篇，各領域的做法另有專文：[AI 服務安全](../domain-2/ai-security.md)、[測試與 AI 輔助測試](../domain-3/testing-ai-assisted.md)、[疑難排解與 AI 輔助除錯](../domain-4/troubleshooting-ai-assisted.md)。你只要記住「AI 幫手在每個環節都能出現、但人要把關」這條主線即可。
:::

<Refs title="📚 官方資料與延伸閱讀">

- [Kiro 官方文件](https://kiro.dev/docs/)
- [Amazon Bedrock：使用 Converse API](https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference-call.html)
- [InvokeModel（API 參考）](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_InvokeModel.html)
- [Bedrock API 錯誤碼與處理方式](https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html)
- [AWS SDK 的重試行為](https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html)

</Refs>

👉 來複習：[Domain 1 核心名詞閃卡](./flashcards.md)
