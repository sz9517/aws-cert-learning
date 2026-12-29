---
sidebar_position: 5
title: MLOps 流程：Pipelines、容器與 Model Registry
---

# MLOps 流程：Pipelines、容器、Model Registry 與重新訓練

> 這一篇對應技能 3.2.2、3.2.3、3.3.3、3.3.5 和 3.3.6：怎麼把「整理資料、訓練、評估、登記、部署」串成一條**自動執行的流程**、怎麼準備和維護**容器**、怎麼用 **Model Registry** 管理版本和核准，以及什麼時候該**重新訓練**。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **MLOps**：把軟體開發的自動化和版本管理，套用到機器學習。
- **編排（Orchestration）**：安排好幾個工作的先後順序，並處理失敗和重試。
- **管線（Pipeline）**：定義好的一連串步驟，前一步的結果交給下一步。
- **模型群組（Model group）**：同一個用途的所有模型版本，放在同一組。
- **血緣（Lineage）**：記錄一個模型是用哪份資料、哪個程式、哪個任務產生的。
- **Amazon ECR**：存放容器映像檔的地方。
- **基礎設施即程式碼（IaC）**：用檔案描述要建立哪些資源，例如 CloudFormation 和 AWS CDK。

</Vocab>

## 為什麼需要它？先看一個只有小美會的流程

公司的需求預測模型，每個月由小美手動更新：下載資料、開筆記本、執行 14 個儲存格、把模型檔傳到 S3、在主控台建立端點。

小美休假那個月，沒有人更新。她回來之後，有人問「現在線上的是哪一版」，她也答不出來，因為檔名都叫 `model_final_v3_new.tar.gz`。

把流程自動化，解決的不只是「省時間」，而是三個問題：**每次都用同樣的方法做**、**知道線上是哪一版**、**出問題能換回上一版**。

<Analogy title="🏭 生活比喻：從手工餅乾到生產線">

- **管線 = 生產線**：攪拌、烘烤、品管、包裝，每一站固定做一件事。
- **條件步驟 = 品管站**：不合格就下架，不會送到店裡。
- **容器 = 標準化的烤箱**：在哪一間工廠烤，溫度都一樣。
- **Model Registry = 批號登記簿**：每一批用了什麼原料、誰核准出貨，都查得到。

</Analogy>

## 核心一：用什麼來編排

| 工具 | 強項 | 什麼時候選 |
| --- | --- | --- |
| **SageMaker Pipelines** | 專為 ML 設計：直接支援處理、訓練、調參、登記模型；自動記錄血緣；沒有改變的步驟可以使用快取 | 流程大多在 SageMaker AI 內 |
| **AWS Step Functions** | 可以串接兩百多種 AWS 服務，支援人工核准、錯誤處理和平行 | 流程包含很多非 ML 的服務 |
| **Amazon MWAA**（代管的 Apache Airflow） | 用 Python 定義複雜的排程和相依性 | 團隊已經在用 Airflow |
| **Amazon EventBridge** | 收到事件或時間到，就啟動上面任何一種 | 負責**觸發**，不負責步驟 |

一條典型的 SageMaker Pipelines 流程：

<div className="flow">
  <div className="flow-node">處理：清理與切分</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">訓練或調參</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">處理：用測試集評估</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">條件：F1 達到 0.85 嗎？</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">登記到 Model Registry</div>
</div>

常用的步驟類型：**Processing**（處理資料、評估）、**Training**、**Tuning**、**Transform**（批次推論）、**Condition**（判斷要走哪一條路）、**Model**（建立或登記模型）、**Lambda**（做一件小事）、**Callback**（等外部系統回報）、**EMR** 和 **Athena**（大量資料）、**Fail**（條件不符就停止並說明原因）。

已經有 Python 函式時，加上 `@step` 裝飾器就能變成管線的一個步驟，不需要重寫。

:::info[🔑 快取和參數]
- **快取**：替步驟開啟快取之後，只要輸入和設定都沒有改變，就直接使用上次的結果。改了評估程式，就不必重新訓練三小時。它只比對步驟的參數，例如 S3 路徑：同一個路徑裡換了新資料時，快取不會發現，所以新資料要放在新的路徑，或把快取的有效期限設短一點。
- **參數**：把資料位置、執行個體類型、門檻設成參數，同一條管線就能用在開發和正式環境。
:::

## 核心二：容器的準備與維護

SageMaker AI 的訓練和推論都在容器裡執行。大多數情況使用 AWS 的容器就好；自己做的時候，要遵守幾個約定：

| | 訓練容器 | 推論容器 |
| --- | --- | --- |
| 資料和模型放在哪裡 | 資料在 `/opt/ml/input/data/<通道>`，模型寫到 `/opt/ml/model` | 模型在 `/opt/ml/model` |
| 怎麼溝通 | 執行 `train`，結束代碼 0 代表成功 | 監聽 **8080** 埠，回應 `GET /ping` 和 `POST /invocations` |

維護容器時，考題常問的重點：

- **Amazon ECR 映像檔掃描**：找出套件的漏洞。進階掃描由 Amazon Inspector 執行，新漏洞公布時會再掃一次。
- **標籤不可變更**（Tag immutability）：防止有人用同一個標籤蓋掉舊映像檔。正式環境用**摘要**指定版本。
- **生命週期政策**：自動刪除舊的映像檔，節省儲存費用。
- **多階段建置**：編譯工具不要放進最後的映像檔，檔案小，啟動也比較快。
- **用 CodeBuild 自動建置**：程式一更新，就建置並推送到 ECR，再由 ECR 掃描。推送時自動掃描要先開啟，預設只能手動掃描。

## 核心三：Model Registry 管理版本

每次管線成功，就把模型登記到**模型群組**，成為新的版本。每一版都帶著：評估分數、訓練任務、資料位置、容器映像檔，以及**核准狀態**。

| 狀態 | 意思 |
| --- | --- |
| **PendingManualApproval** | 等人審核 |
| **Approved** | 可以部署 |
| **Rejected** | 不使用 |

**狀態一改變，就會送出 EventBridge 事件。** 所以最常見的設計是：資料科學家在 Model Registry 按下核准，EventBridge 觸發 CodePipeline，自動把這個版本部署到正式環境。人只負責判斷，不用動手部署。

| | **Model Registry** | **MLflow** |
| --- | --- | --- |
| 記錄什麼 | 準備上線的模型版本、核准狀態、部署 | 每一次實驗的參數、指標和過程 |
| 什麼時候用 | 選出好模型之後 | 還在嘗試的時候 |

兩者可以接在一起：在 SageMaker AI 的 MLflow 開啟**自動登記**之後，新登記的模型會同步到 Model Registry。這個設定預設是關閉的。開發帳號訓練的模型，也可以分享給正式環境的帳號使用。

要稽核時，用 **ML Lineage Tracking** 可以從端點一路往回查：這個端點用了哪一版模型、由哪個任務訓練、用的是哪份資料。

## 核心四：什麼時候重新訓練

| 觸發方式 | 做法 | 適合 |
| --- | --- | --- |
| **固定排程** | EventBridge Scheduler 每週啟動管線 | 資料穩定增加，變化可以預期 |
| **有新資料** | S3 新檔案的事件啟動管線 | 資料一批一批進來 |
| **表現變差** | 監控發現漂移，CloudWatch 警報透過 EventBridge 啟動管線；先確認資料沒有壞掉，再訓練 | 變化不規則，不想浪費訓練費用 |
| **人工啟動** | 有人審查後才啟動 | 高風險或受監管的模型 |

重新訓練不等於自動上線。新模型要先通過兩道關卡：

1. 在**同一份、最新的測試集**上，和線上的模型比較，要更好才有資格取代。
2. 再用影子測試或金絲雀部署，慢慢接手流量。

答案要很久才會知道的情況（例如貸款會不會違約，要等一年），不能等準確率下降才發現，要改為監控**輸入資料的漂移**。

## 核心五：資源之間怎麼互相溝通

ML 系統常分成好幾個 CloudFormation 堆疊：網路一個、資料一個、訓練管線一個、端點一個。後面的堆疊需要前面的資訊，例如子網路編號或貯體名稱：

| 做法 | 怎麼運作 | 適合 |
| --- | --- | --- |
| **堆疊輸出與匯入**（`Export`、`Fn::ImportValue`） | 一個堆疊輸出值，另一個匯入 | 同一個帳號和 Region。被匯入的值不能任意刪除或修改 |
| **SSM Parameter Store** | 把值寫進參數，需要的人自己讀 | 希望堆疊之間鬆散一點，或跨工具使用 |
| **巢狀堆疊** | 一個父堆疊管理好幾個子堆疊 | 永遠一起部署的資源 |
| **CDK 跨堆疊參考** | 直接在程式裡傳遞物件，由 CDK 產生輸出和匯入 | 使用 CDK 的團隊 |

部署完成之後，才讓編排服務使用這些資源。例如把端點名稱寫進 Parameter Store，Step Functions 執行時再讀取，更換端點就不必修改流程。

## 動手做：自己寫一個推論容器的最小伺服器

<Scenario title="真實情境：端點一直停在 Creating，最後變成 Failed">

同事自己做的推論容器，在電腦上能跑，放到 SageMaker AI 卻永遠無法啟動。日誌寫著健康檢查失敗。你要先在自己的電腦上，確認容器有遵守約定。

</Scenario>

### 🛠️ 跟著做一次

這個練習只用 Python 內建功能，不會用到任何 AWS 資源。把下面的程式存成 `serve.py`：

```python
import json
from http.server import BaseHTTPRequestHandler, HTTPServer

class Handler(BaseHTTPRequestHandler):
    def reply(self, code, body=b''):
        self.send_response(code)
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):                                  # SageMaker AI 會定期呼叫 /ping，回傳 200 代表健康
        self.reply(200 if self.path == '/ping' else 404)

    def do_POST(self):                                 # 推論請求送到 /invocations
        if self.path != '/invocations':
            return self.reply(404)
        rows = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        scores = [round(min(1, r['amount'] / 10000), 2) for r in rows]    # 實際使用時，換成載入好的模型
        self.reply(200, json.dumps(scores).encode())

HTTPServer(('', 8080), Handler).serve_forever()        # 一定要是 8080
```

執行 `python3 serve.py`，再打開另一個終端機測試：

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8080/ping
curl -s -X POST http://localhost:8080/invocations -d '[{"amount": 2500}, {"amount": 9000}]'
```

**預期結果：**

```
200
[0.25, 0.9]
```

兩個路徑都有回應，才值得包成容器。`Dockerfile` 只需要幾行：

```dockerfile
FROM public.ecr.aws/docker/library/python:3.13-slim
COPY serve.py /serve.py
ENTRYPOINT ["python3", "/serve.py"]
```

常見的失敗原因：監聽了別的埠、只監聽 `127.0.0.1`、`/ping` 要等模型載入完才回應卻花了太久，或是映像檔的 CPU 架構和執行個體不同。

測試完在執行伺服器的終端機按 `Ctrl + C` 停止。

:::warning[🚑 常踩雷]
- **管線只有訓練，沒有條件判斷**：變差的模型也會被登記。正解：加上 Condition 步驟和門檻。
- **用 `latest` 標籤**：重跑管線時，環境已經偷偷改變。正解：用固定版本或摘要。
- **重新訓練後直接取代線上模型**：正解：先和線上的模型比較，再慢慢切換流量。
- **把帳號、貯體名稱寫死在程式裡**：正解：用參數或 Parameter Store。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「在 SageMaker AI 內編排，並自動記錄血緣」→ SageMaker Pipelines。
- 「流程要串接很多 AWS 服務，還要等人核准」→ Step Functions。
- 「現有的 Airflow DAG 要搬到 AWS」→ Amazon MWAA。
- 「核准模型之後自動部署」→ Model Registry 的狀態改變，由 EventBridge 觸發 CodePipeline。
- 「前處理沒有改變，不要重跑」→ 管線的步驟快取。
- 「正確答案要好幾個月才知道，仍要及早發現問題」→ 監控輸入資料的漂移，再觸發重新訓練。
- 「端點建立失敗，容器沒有通過健康檢查」→ 檢查 8080 埠和 `/ping`。
:::

## 一分鐘小結

- **編排**：ML 流程用 Pipelines，跨很多服務用 Step Functions，已有 Airflow 用 MWAA，觸發交給 EventBridge。
- **容器**：能用現成的就用；自己做要遵守路徑和 8080 埠的約定，並持續掃描漏洞。
- **版本**：Model Registry 管理準備上線的模型，核准後觸發部署。
- **重新訓練**：排程、新資料或漂移都能觸發，但新模型要先贏過線上的才會取代它。

<Refs>

- [SageMaker Pipelines 的步驟類型](https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps-types.html)
- [SageMaker Model Registry](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html)
- [推論容器的約定](https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html)
- [從 Step Functions 使用 SageMaker AI](https://docs.aws.amazon.com/step-functions/latest/dg/connect-sagemaker.html)

</Refs>

## 下一步

👉 [CI/CD 與部署策略](./cicd-deployment-strategies.md)
