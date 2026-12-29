---
sidebar_position: 1
title: 監控模型：漂移、錯誤與 A/B 測試
---

# 監控模型：漂移、錯誤與 A/B 測試

> 這一篇對應技能 4.1.1 到 4.1.4：模型上線之後，怎麼知道它**還健不健康**。內容包括端點該看哪些指標、怎麼把請求**留下來分析**、怎麼用數字判斷資料有沒有漂移、答案很久才知道時怎麼辦，以及怎麼做**A/B 測試**才公平。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **資料擷取（Data capture）**：把端點收到的請求和回傳的預測，存一份到 S3。
- **PSI（Population Stability Index）**：用一個數字表示兩個分布差多少，越大代表變化越大。
- **KS 檢定**：另一種比較分布的方法，適合連續的數字。
- **實際答案（Ground truth）**：後來才知道的正確結果，例如客人真的退貨了。
- **概念漂移（Concept drift）**：輸入沒變，但「什麼樣的輸入會得到什麼答案」變了。
- **變體權重（Variant weight）**：端點把多少比例的流量分給每個版本。

</Vocab>

## 為什麼需要它？先看一個「沒有任何錯誤」的故障

房價預測的端點，三個月來沒有出現任何錯誤，延遲也很正常。業務卻發現，最近的估價平均高了好幾成。

查下來才知道：新的手機版表單把「坪數」改成了「平方公尺」，送進模型的數字變成三倍大。程式沒有壞、端點沒有壞，**壞的是資料**。

一般的系統監控只會告訴你「有沒有回應」。模型還要多看一件事：**回應得對不對**。

<Analogy title="🏥 生活比喻：定期健康檢查">

- **端點指標 = 量體溫和血壓**：馬上就知道有沒有發燒，但看不出慢性病。
- **資料漂移 = 生活習慣改變**：開始熬夜了，現在還沒生病，但要留意。
- **模型品質 = 抽血報告**：最準確，可是要等幾天才有結果。
- **基準 = 去年的檢查數字**：沒有以前的數字，就不知道現在算不算正常。

</Analogy>

## 核心一：端點本身健不健康

SageMaker AI 端點會把指標送到 CloudWatch：

| 指標 | 說明什麼 | 異常時先查 |
| --- | --- | --- |
| **ModelLatency** | 模型容器處理請求的時間 | 模型太大、執行個體太小、請求變複雜 |
| **OverheadLatency** | SageMaker AI 本身增加的時間 | 請求資料很大，或無伺服器端點的冷啟動 |
| **Invocation4XXErrors** | 模型容器回應的 4xx 錯誤 | 送進來的資料格式或欄位不對 |
| **Invocation5XXErrors** | 模型端的錯誤 | 程式例外、記憶體不足，看 CloudWatch Logs |
| **CPU、GPU、記憶體、磁碟使用率** | 資源夠不夠 | 接近滿載就擴展或換機型 |
| **InvocationsPerInstance** | 每台處理多少請求 | 自動擴展的設定 |

最常考的判斷：**ModelLatency 高**，問題在模型或機器；**OverheadLatency 高**，問題在模型以外的地方。

流量有明顯的早晚變化時，固定門檻的警報會一直誤報。**CloudWatch 異常偵測**會學習正常的範圍，超出範圍才發出警報。

## 核心二：把請求留下來

要分析漂移，先要有資料。建立端點設定時開啟**資料擷取**，就會把請求和預測存成 JSON Lines 放到 S3：

- **取樣比例**：流量很大時存 10% 就夠；流量小就存 100%。
- **敏感資料**：這份檔案含有真實使用者的輸入，要加密、限制權限，並設定保留期限。
- **合併實際答案**：每次請求都附上一個編號，之後才能把「預測」和「後來的結果」配成一對。

## 核心三：四種漂移怎麼監控

| 種類 | 怎麼發現 | 需要實際答案嗎 |
| --- | --- | --- |
| **資料品質** | 缺漏變多、型別不對、出現沒看過的類別 | 不用 |
| **資料漂移** | 輸入的分布和訓練時不同，用 PSI 或 KS 檢定 | 不用 |
| **模型品質**（包含概念漂移） | 準確率、召回率、RMSE 變差 | **要** |
| **偏差與特徵貢獻漂移** | 某個群體變差，或重要特徵的排名大幅改變 | 看指標 |

PSI 常用的判斷標準：

| PSI | 意思 | 做法 |
| --- | --- | --- |
| 小於 0.1 | 幾乎沒有變化 | 繼續觀察 |
| 0.1 到 0.25 | 有一些變化 | 注意，找原因 |
| 大於 0.25 | 變化很大 | 調查，可能要重新訓練 |

**開頭的房價例子屬於哪一種？** 是資料品質的問題：坪數的數字範圍突然變成三倍。只要有一條規則，比較「今天的平均坪數」和「過去一個月的平均」，第一天就會發現。

:::info[🔑 答案要等很久才知道，怎麼辦]
貸款會不會違約，要等一年才知道。這時候：

1. 先監控**輸入的漂移**和**預測分數的分布**，這兩個不需要答案。
2. 找**代理指標**：例如第一個月有沒有遲繳。
3. 抽樣請專家判斷一小部分。

不要等到準確率下降才行動，那時候已經晚了一年。
:::

### 用什麼工具做

**SageMaker Model Monitor** 從 2026 年 6 月 30 日公告後不再開放新客戶。AWS 建議的做法，是用開源工具組成同樣的流程：

<div className="flow">
  <div className="flow-node">端點的資料擷取存到 S3</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">EventBridge 排程啟動處理任務</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Evidently 計算 PSI 等指標</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">結果記錄到 MLflow</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">CloudWatch 警報、SNS 通知，或啟動重新訓練</div>
</div>

只有幾個重要欄位要看時，更簡單的做法是自己計算數字，送到 **CloudWatch 自訂指標**，再設定警報。

## 核心四：資料處理和推論的異常

錯誤不一定發生在模型。從資料到預測，每一段都要有檢查：

| 位置 | 檢查什麼 | 用什麼 |
| --- | --- | --- |
| 資料進來時 | 筆數、延遲、格式 | Kinesis 的 `IteratorAgeMilliseconds`、Glue Data Quality |
| 轉換作業 | 失敗、執行時間突然變長 | Glue 作業指標、CloudWatch 警報 |
| 特徵存放區 | 最後更新時間 | 自訂指標 |
| 推論 | 錯誤率、延遲、預測全部相同 | 端點指標、資料擷取 |
| 跨服務的請求 | 慢在哪一段 | AWS X-Ray |

「預測全部相同」是很好用的訊號。模型突然對所有人都回答 0.5，通常是某個特徵變成了空值。

## 核心五：A/B 測試

A/B 測試讓兩個版本同時服務真實的使用者，再比較**業務結果**。在 SageMaker AI 上，是在同一個端點放兩個**正式變體**，用權重分配流量：

```python
sm.update_endpoint_weights_and_capacities(
    EndpointName='recommend',
    DesiredWeightsAndCapacities=[{'VariantName': 'current', 'DesiredWeight': 9},
                                 {'VariantName': 'new', 'DesiredWeight': 1}])
```

權重 9 和 1，就是 90% 和 10%。調整權重不用重新建立端點。

**測試要公平，注意五件事：**

1. **先決定指標和天數再開始**，不要看到數字漂亮就提早結束。
2. **同一位使用者一直看到同一個版本**。端點預設是每個請求隨機分配，要由應用程式依使用者編號決定，再用 `TargetVariant` 指定變體。
3. **樣本要夠多**。差距越小，需要的樣本越多。
4. **至少跑完一個完整的週期**，例如一週，避免平日和假日的差異。
5. **設定保護指標**：新模型的點擊率提高了，但退貨率也提高，就不算成功。

## 動手做：用 PSI 判斷客戶是不是變了

<Scenario title="真實情境：行銷活動之後，客戶變年輕了">

模型是用去年的客戶訓練的。最近有一檔針對年輕人的活動，你要判斷輸入的年齡分布，有沒有變到需要處理的程度。

</Scenario>

### 🛠️ 跟著做一次

第一步只用 Python 內建功能，不會用到任何 AWS 資源：

```python
import math

# 五個年齡層的比例：30 歲以下、30 到 39、40 到 49、50 到 59、60 以上
train = [0.20, 0.30, 0.25, 0.15, 0.10]
weeks = {
    'week 1': [0.21, 0.29, 0.25, 0.15, 0.10],
    'week 5': [0.34, 0.30, 0.19, 0.10, 0.07],
    'week 9': [0.48, 0.27, 0.13, 0.08, 0.04],
}

def psi(expected, actual):
    return sum((a - e) * math.log(a / e) for e, a in zip(expected, actual))

for name, now in weeks.items():
    value = psi(train, now)
    level = 'stable' if value < 0.1 else 'watch' if value < 0.25 else 'investigate'
    print(f'{name}  PSI {value:.3f}  {level}')
```

**預期結果：**

```
week 1  PSI 0.001  stable
week 5  PSI 0.122  watch
week 9  PSI 0.426  investigate
```

第二步把數字送到 CloudWatch，超過 0.25 就發出警報：

```bash
aws cloudwatch put-metric-data --namespace MLA/Drift \
  --metric-name AgePSI --dimensions Model=churn --value 0.426

aws cloudwatch put-metric-alarm --alarm-name churn-age-drift \
  --namespace MLA/Drift --metric-name AgePSI --dimensions Name=Model,Value=churn \
  --statistic Maximum --period 3600 --evaluation-periods 1 \
  --threshold 0.25 --comparison-operator GreaterThanThreshold \
  --treat-missing-data notBreaching
```

實際使用時，把警報接到 SNS 通知團隊，或透過 EventBridge 啟動重新訓練的管線。管線的第一步要先檢查資料品質，資料有問題就停止。

<Cost>

- **費用**：CloudWatch 自訂指標和警報都依數量按月計費，各一個的費用很低。
- **清理**：執行 `aws cloudwatch delete-alarms --alarm-names churn-age-drift`。自訂指標不能手動刪除，停止送資料之後會自動過期。

</Cost>

:::warning[🚑 常踩雷]
- **只看錯誤率和延遲**：資料錯了，端點還是會正常回應。正解：加上輸入的範圍檢查和漂移指標。
- **PSI 一超過門檻就自動重新訓練並上線**：可能只是上游的欄位壞掉，用壞資料訓練會更糟。正解：先確認原因。
- **A/B 測試看到第二天的數字就下結論**：正解：依事先決定的天數和樣本數。
- **資料擷取的貯體任何人都能讀**：正解：當成個資來管理。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「ModelLatency 很高，OverheadLatency 正常」→ 換更大的執行個體，或縮小模型。
- 「輸入的分布改變，還沒有實際答案」→ 資料漂移，用 PSI 或 KS 檢定。
- 「輸入分布相同，準確率卻下降」→ 概念漂移，用新的標籤重新訓練。
- 「流量有固定的高低峰，固定門檻一直誤報」→ CloudWatch 異常偵測。
- 「保存端點的輸入和輸出，供之後分析」→ 資料擷取。
- 「不更換端點，把 10% 流量給新模型」→ 正式變體的權重。
- 「同一位使用者要一直看到同一個版本」→ 應用程式用 `TargetVariant` 指定。
:::

## 一分鐘小結

- **端點**：ModelLatency 看模型，OverheadLatency 看外面，4XX 看送進來的資料，5XX 看模型端。
- **漂移**：先看資料品質，再看分布，有答案之後才看準確率。
- **工具**：資料擷取、Evidently、MLflow、CloudWatch 組成監控流程。
- **A/B**：先定指標和天數，固定使用者的版本，加上保護指標。

<Refs>

- [Model Monitor 停止開放新客戶後的替代做法](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html)
- [擷取端點的資料](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-data-capture.html)
- [用正式變體測試模型](https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html)

</Refs>

## 下一步

👉 [生成式 AI 與代理的可觀測性](./genai-agent-observability.md)
