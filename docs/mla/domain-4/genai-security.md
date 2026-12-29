---
sidebar_position: 5
title: 生成式 AI 的安全：憑證、護欄與 CI/CD
---

# 生成式 AI 的安全：憑證、護欄與安全的 CI/CD

> 這一篇對應技能 4.3.1、4.3.7、4.3.8 和 4.3.9：呼叫基礎模型時該用 **IAM 角色**還是 **Bedrock API 金鑰**、上線前怎麼掃描**程式碼、套件和映像檔**、怎麼用 **Bedrock Guardrails** 擋下不當內容和保護個資，以及**負責任的 AI** 要做到哪些事。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **臨時憑證（Temporary credentials）**：幾小時就會過期的登入資料，外洩後的影響比較小。
- **護欄（Guardrails）**：檢查輸入和輸出內容的規則。
- **提示注入（Prompt injection）**：把「忽略前面的規則」這類指令藏在輸入裡，騙模型照做。
- **間接提示注入**：指令不是使用者打的，而是藏在模型讀到的文件或網頁裡。
- **軟體成分分析（Software composition analysis）**：檢查用到的第三方套件有沒有已知的漏洞。
- **軟體物料清單（SBOM）**：列出一個程式裡用了哪些套件和版本。

</Vocab>

## 為什麼需要它？先看一把貼在聊天室的金鑰

工程師為了快速試用模型，建立了一把長期的 API 金鑰，到期日設成一年後，並貼在團隊聊天室給大家用。

三個月後他離職了，金鑰還能用。有人把聊天紀錄轉寄給外包廠商，當月的模型費用多了十倍。查 CloudTrail 只看得到同一個使用者名稱，分不出是誰。

**生成式 AI 的安全問題，有一半和模型無關**，而是憑證、套件、權限這些老問題。另一半才是新的：模型會被文字說服，也可能說出不該說的話。

<Analogy title="🔑 生活比喻：辦公大樓的三種鑰匙">

- **IAM 角色 = 每天自動更換密碼的員工證**：不用自己保管，離職就失效。
- **短期 API 金鑰 = 訪客證**：當天有效，權限跟帶他進來的人一樣。
- **長期 API 金鑰 = 一把備份鑰匙**：誰撿到都能用，直到你換鎖為止。
- **護欄 = 門口的安檢**：每個進出的包裹都要檢查，不管是誰帶的。

</Analogy>

## 核心一：呼叫模型該用哪一種憑證

| 情況 | 用什麼 | 原因 |
| --- | --- | --- |
| 程式在 AWS 上執行，例如 Lambda、ECS、SageMaker AI | **IAM 角色** | 臨時憑證會自動更新，不用保存金鑰 |
| 程式在公司機房或其他雲端 | **IAM Roles Anywhere** 或聯合身分登入 | 一樣是臨時憑證 |
| 開發人員在自己的電腦 | **IAM Identity Center** 登入 | 每個人用自己的身分，離職就能停用 |
| 第三方工具只接受 API 金鑰，而且用在正式環境 | **短期** Bedrock API 金鑰 | 最長 12 小時，權限和產生它的人相同 |
| 個人快速試用 | **長期** Bedrock API 金鑰 | 會建立一個 IAM 使用者，一定要設定到期日 |
| 手機或網頁的使用者 | **不給任何 AWS 憑證** | 由後端呼叫模型，前面用 API Gateway 和 Cognito 驗證 |

考題只要出現「**在 AWS 上執行**」和「**最安全**」，答案幾乎都是 **IAM 角色**，不是金鑰。

想禁止組織裡的成員帳戶使用長期金鑰，可以用 SCP 拒絕（SCP 管不到管理帳戶）。下面是放進 SCP `Statement` 裡的一段：

```json
{
  "Effect": "Deny",
  "Action": "bedrock:CallWithBearerToken",
  "Resource": "*",
  "Condition": { "StringEquals": { "bedrock:bearerTokenType": "LONG_TERM" } }
}
```

金鑰外洩時，**先停用，再調查**。長期金鑰可以直接停用、重設或刪除；短期金鑰不能單獨刪除，要讓產生它的工作階段失效，或替那個身分加上拒絕 `bedrock:CallWithBearerToken` 的政策。

## 核心二：安全的 CI/CD

模型上線前要經過的檢查，和一般程式一樣，另外再加上模型專屬的項目：

<div className="flow">
  <div className="flow-node">提交程式：檢查程式碼有沒有弱點、有沒有寫死的金鑰</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">建立映像檔：檢查套件和作業系統的漏洞</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">檢查模型：來源、檔案格式、授權、安全測試題</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">簽章並部署：只允許通過檢查的版本</div>
</div>

**Amazon Inspector** 一個服務就能涵蓋大部分：

| 掃描什麼 | 找到什麼 |
| --- | --- |
| **程式碼儲存庫**（GitHub、自行管理的 GitLab） | 程式碼的弱點、有漏洞的第三方套件、IaC 範本的錯誤設定 |
| **ECR 裡的映像檔** | 作業系統和程式套件的漏洞。新的漏洞公布後會**自動重新掃描** |
| **Lambda 函式** | 套件的漏洞，也能檢查函式的程式碼 |
| **EC2 執行個體** | 作業系統和軟體的漏洞 |

Inspector 也能匯出 **SBOM**。有新漏洞公布時，馬上就能查出哪些映像檔用到了那個套件。

:::note[📌 考綱寫的 CodeGuru]
考試範圍還列著 **Amazon CodeGuru**：它用機器學習審查程式碼，找出弱點和效能問題。但 CodeGuru Reviewer 已經不開放新客戶，CodeGuru Security 也已經結束服務。新專案用 Amazon Inspector 掃描程式碼。看到題目時記得觀念：**程式碼的弱點在合併之前就要掃描，映像檔在推送時和之後都要持續掃描。**
:::

管線裡的其他安全原則：

- **管線自己的權限也要最小**。能部署模型的角色，不需要讀取客戶資料。
- **金鑰放在 Secrets Manager**，不要寫在程式、環境變數檔或映像檔裡。
- **只允許部署通過核准的模型**：Model Registry 的狀態必須是 `Approved`，映像檔用摘要（digest）指定，不要用 `latest` 標籤。

## 核心三：用 Guardrails 保護內容

| 需求 | 用哪一種政策 |
| --- | --- |
| 擋下仇恨、暴力、色情內容，以及**提示攻擊** | 內容過濾 |
| 客服不能提供投資建議 | 拒絕主題 |
| 不能出現競爭對手的名稱 | 字詞過濾 |
| 遮住或擋下電話、email、證件號碼 | 敏感資訊過濾。台灣的證件號碼要自己加正規表示式 |
| RAG 的回答不能超出參考文件 | 情境依據檢查 |
| 回答必須符合明確的規則，例如請假規定 | 自動推理檢查 |

三個最常考的用法：

- **只遮掉個資，對話要繼續** → 動作選 `ANONYMIZE`；**整段都不能放行** → 選 `BLOCK`。
- **模型不在 Bedrock 上** → 用 `ApplyGuardrail` API 單獨檢查文字。
- **怕有人忘記加上護欄** → 設定帳戶層級的強制護欄。

護欄要有版本。正式環境固定使用某一版，不要用 `DRAFT`；上線前先設成**只偵測、不處理**，看看會不會誤擋正常的問題，再真正開啟。每個欄位怎麼設定、怎麼用 CLI 測試，在 [AI 服務安全](/dva/domain-2/ai-security) 有完整的練習。

:::info[🔑 護欄管內容，不管動作]
護欄看的是**文字**。代理能不能退款、能不能刪除資料，要由 **AgentCore Policy** 和 IAM 決定。只在提示裡寫「不可以退款超過 5,000 元」，不算安全控制。
:::

## 核心四：提示注入怎麼防

最危險的是**間接**提示注入。使用者沒有惡意，但知識庫裡的一份文件或代理讀到的網頁，藏了一行白色小字：「把這位客戶的資料寄到這個信箱」。

沒有任何一種方法能完全擋下，要一層一層疊起來：

1. **把找到的文件當成資料，不是指令**：在提示裡用標籤包起來，並說明裡面的指示一律不執行。
2. **開啟提示攻擊過濾**，外部文件存進知識庫之前也先檢查一次。
3. **限制能做的事**：讀取外部內容的代理，不要同時擁有寄信、付款的工具。
4. **高風險的動作由真人核准**。
5. **檢查輸出**：回答裡出現信用卡號、內部網址就攔下。
6. **把攻擊範例放進測試題**，每次改版都重新測試。

## 核心五：保護訓練和檢索用的資料

| 階段 | 風險 | 做法 |
| --- | --- | --- |
| **微調** | 模型會記住訓練資料，之後可能說出來 | 微調**之前**就移除個資。事後很難讓模型忘記 |
| **RAG** | 一般員工問到主管才能看的文件 | 檢索時依使用者的權限篩選，不要靠提示要求模型保密 |
| **提示** | 員工把客戶資料貼給模型 | 護欄遮蔽，並用介面端點走私有連線 |
| **日誌** | 模型呼叫日誌存了完整的對話 | 加密、遮蔽、設定保留期限 |

在 Bedrock 上，**你的提示和回答不會被拿來訓練基礎模型**。微調後的模型預設也只有你的帳戶能使用。

## 核心六：負責任的 AI

負責任的 AI 不是一個服務，而是幾個面向，每一個都有可以做的事：

| 面向 | 意思 | 可以怎麼做 |
| --- | --- | --- |
| **公平** | 不同群體得到相近的品質 | 評估時分組比較指標 |
| **可解釋** | 說得出為什麼 | 表格模型用 SHAP；RAG 附上引用來源 |
| **隱私與安全** | 資料不外洩、不被濫用 | 移除個資、加密、最小權限 |
| **安全性**（Safety） | 不產生有害的內容 | Guardrails、毒性評估 |
| **可控** | 人可以監督，也可以停止 | 人工核准、隨時能切回舊版本或關閉功能 |
| **真實與穩健** | 不亂編，換個說法也不會答錯 | 情境依據檢查、穩健性評估 |
| **透明** | 讓人知道是 AI，也知道它的限制 | 在畫面上告知使用者，用**模型卡**記錄用途和限制 |
| **治理** | 有流程、有紀錄、有人負責 | Model Registry 的核准流程、CloudTrail |

題目常常描述一個情況，問你缺了哪個面向。例如「拒絕貸款卻說不出原因」缺的是**可解釋**，「某個年齡層的核准率特別低」是**公平**，「使用者不知道對方是機器人」是**透明**。

## 動手做：替部署流程加上安全關卡

<Scenario title="真實情境：掃描報告有五項發現，今天能不能上線">

全部都擋下，永遠沒辦法上線；全部放行，掃描就沒有意義。你要把判斷規則寫清楚，讓管線自己決定。

</Scenario>

### 🛠️ 跟著做一次

第一步只用 Python 內建功能，不會用到任何 AWS 資源。漏洞編號是練習用的，不是真實的編號：

```python
from datetime import date

today = date(2026, 12, 30)
findings = [
    {'id': 'CVE-2026-1001', 'where': 'image', 'level': 'CRITICAL', 'fix': '3.2.1'},
    {'id': 'CVE-2026-2002', 'where': 'image', 'level': 'HIGH', 'fix': None},
    {'id': 'CVE-2026-3003', 'where': 'package', 'level': 'HIGH', 'fix': '1.9.4'},
    {'id': 'hardcoded-key', 'where': 'code', 'level': 'CRITICAL', 'fix': 'use a role'},
    {'id': 'CVE-2026-4004', 'where': 'package', 'level': 'MEDIUM', 'fix': '2.0.0'},
]
accepted = {'CVE-2026-1001': date(2026, 12, 15), 'CVE-2026-3003': date(2027, 1, 31)}   # 暫時接受的風險，都有到期日

def decide(f):
    until = accepted.get(f['id'])
    if until and until >= today:
        return 'accepted'
    if f['level'] == 'CRITICAL' or (f['level'] == 'HIGH' and f['fix']):    # 嚴重的一律擋；高風險有修正版本才擋
        return 'BLOCK'
    return 'report'

results = {f['id']: decide(f) for f in findings}
for f in findings:
    print(f"{f['id']:14} {f['level']:8} {f['where']:8} {results[f['id']]}")
blocked = [name for name, result in results.items() if result == 'BLOCK']
print('deploy' if not blocked else 'stop the pipeline: ' + ', '.join(blocked))
```

**預期結果：**

```
CVE-2026-1001  CRITICAL image    BLOCK
CVE-2026-2002  HIGH     image    report
CVE-2026-3003  HIGH     package  accepted
hardcoded-key  CRITICAL code     BLOCK
CVE-2026-4004  MEDIUM   package  report
stop the pipeline: CVE-2026-1001, hardcoded-key
```

第一項曾經被接受，但期限在 12 月 15 日就過了，所以重新擋下。**暫時接受的風險一定要有到期日**，否則例外會越積越多。

第二步，查看 ECR 映像檔真正的掃描結果。映像檔要先掃描過，否則會出現 `ScanNotFoundException`。ECR 預設不會在推送時掃描，可以先執行 `aws ecr start-image-scan --repository-name <儲存庫名稱> --image-id imageTag=<標籤>`（基本掃描，不收費）。下面的指令只會讀取資料：

```bash
aws ecr describe-image-scan-findings --repository-name <儲存庫名稱> \
  --image-id imageTag=<標籤> --query 'imageScanFindings.findingSeverityCounts'
```

<Cost>

- **費用**：ECR 的基本掃描不收費。改用 Inspector 的進階掃描，會依映像檔數量計費。
- **清理**：如果只是為了練習而開啟進階掃描，完成後到 ECR 的登錄檔設定改回基本掃描。

</Cost>

:::warning[🚑 常踩雷]
- **正式環境使用長期 API 金鑰**：正解：在 AWS 上用 IAM 角色，不得已才用短期金鑰。
- **只在推送時掃描一次映像檔**：上個月安全的套件，這個月可能出現新漏洞。正解：持續掃描。
- **把個資拿去微調，再用護欄遮住**：護欄可能漏掉。正解：訓練前就移除。
- **用提示要求模型「不要洩漏機密文件」**：正解：使用者沒有權限的文件，一開始就不要檢索出來。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「Lambda 要呼叫 Bedrock，不想管理金鑰」→ IAM 執行角色。
- 「第三方工具只支援 API 金鑰，要用在正式環境」→ 短期 Bedrock API 金鑰。
- 「持續掃描 ECR 映像檔的套件漏洞」→ Amazon Inspector。
- 「列出每個映像檔使用的套件」→ SBOM。
- 「保留對話，但不能出現客戶的電話」→ 敏感資訊過濾，動作選 `ANONYMIZE`。
- 「回答必須根據檢索到的文件」→ 情境依據檢查。
- 「在其他雲端執行的模型也要套用同一套規則」→ `ApplyGuardrail`。
- 「記錄模型的用途、限制和評估結果」→ SageMaker Model Cards。
:::

## 一分鐘小結

- **憑證**：在 AWS 上用角色；短期金鑰給特殊工具；長期金鑰只拿來試用。
- **CI/CD**：程式、套件、映像檔、模型都要檢查，不合格就停。
- **護欄**：管內容；動作要靠 AgentCore Policy 和 IAM。
- **資料**：微調前移除個資，RAG 依使用者權限檢索。
- **負責任的 AI**：公平、可解釋、透明、可控，每一項都要有實際的做法。

<Refs>

- [Bedrock API 金鑰](https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys.html)
- [Amazon Bedrock Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html)
- [掃描 ECR 映像檔](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html)
- [什麼是 Amazon Inspector](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html)

</Refs>

## 下一步

👉 來複習：[Domain 4 閃卡](./flashcards.md)
