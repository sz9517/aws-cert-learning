---
sidebar_position: 6
title: CI/CD、提示測試與部署策略
---

# CI/CD、提示測試與部署策略：改得快，也退得回來

> 這一篇對應技能 3.3.1、3.3.2、3.3.4、3.3.7、3.3.9 和 3.3.10：端點更新時怎麼**慢慢切換流量並自動回復**、Code 系列服務怎麼分工、ML 專案的 CI/CD 要多測哪些東西，以及怎麼把**提示**和**微調後的模型**也當成有版本的程式來管理。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **持續整合（CI）**：程式一提交，就自動建置和測試。
- **持續部署（CD）**：測試通過之後，自動部署到下一個環境。
- **藍綠部署**：新舊兩組機器同時存在，流量從舊的（藍）切換到新的（綠）。
- **金絲雀部署（Canary）**：先讓一小部分流量使用新版，沒問題再全部切換。
- **烘烤期（Baking period）**：切換之後觀察一段時間，確認警報沒有響。
- **回復（Rollback）**：出問題時換回上一個版本。
- **回歸測試（Regression test）**：確認修改之後，原本會的還是會。

</Vocab>

## 為什麼需要它？先看一次週五下午的更新

週五下午四點，團隊把新的推薦模型直接換上線。離線測試的分數比較高，大家都很放心。

五點，延遲從 80 毫秒變成 900 毫秒，因為新模型比較大。六點，有人發現提示裡的一句話也被改了，客服助手開始用簡體字回答。想換回舊版時，發現沒有人記得舊的提示寫了什麼。

三個問題，對應三個解法：**慢慢切換流量**、**自動測試**，以及**每一樣東西都有版本**。

<Analogy title="🍲 生活比喻：餐廳推出新菜單">

- **一次全部切換 = 今天起全面換新菜單**：最快，出錯時每位客人都受影響。
- **金絲雀 = 先給兩桌客人試吃**：沒有抱怨，再端給全店。
- **線性 = 每小時多換兩桌**：更慢，也更安全。
- **自動回復 = 有人說味道怪，馬上換回舊菜單**：不用等經理開會。
- **提示測試 = 上菜前先試味道**：廚師換了一匙鹽，也要再嘗一次。

</Analogy>

## 核心一：SageMaker AI 的部署護欄

更新端點時，在 `UpdateEndpoint` 指定**部署護欄**（Deployment guardrails），SageMaker AI 會負責切換流量和回復：

| 方式 | 怎麼切換 | 什麼時候選 |
| --- | --- | --- |
| **藍綠：一次全部**（All at once） | 新機器準備好，流量一次切過去，再觀察一段時間 | 更新要快，風險低 |
| **藍綠：金絲雀**（Canary） | 先切一小部分，觀察沒問題，再把其餘全部切過去，共兩步 | 想用少量流量先驗證 |
| **藍綠：線性**（Linear） | 分成好幾步，每一步切相同的比例 | 要最謹慎，時間不趕 |
| **滾動**（Rolling） | 分批更新，每次只多準備一小批新機器 | **GPU 執行個體很貴或很難取得**，不想同時準備兩倍的機器 |

**自動回復**靠 CloudWatch 警報：先建立延遲、錯誤率等警報，再把它們放進部署設定。切換或觀察期間只要有警報響起，SageMaker AI 就會換回舊版。沒有設定警報，就不會自動回復。藍綠部署的舊機器還在，流量可以馬上切回去；滾動部署的舊機器已經分批關閉，回復時要重新啟動，而且預設會一次啟動全部的舊機器。GPU 不夠時，要把 `RollbackMaximumBatchSize` 設小，讓它分批回復。

:::info[🔑 影子、金絲雀、A/B 怎麼分]
- **影子測試**：新模型的答案**不會**回傳給使用者。驗證延遲和錯誤。
- **金絲雀**：目的是**安全上線**，幾分鐘到幾小時之內就會全部切換或回復。
- **A/B 測試**：目的是**比較成效**，兩個版本並存好幾天，看業務指標。
:::

部署護欄適用於即時和非同步端點。滾動部署不能用在有多個變體的端點。

## 核心二：Code 系列服務怎麼分工

| 服務 | 負責什麼 |
| --- | --- |
| **AWS CodeConnections** | 連接 GitHub、GitLab、Bitbucket 等外部的程式庫 |
| **AWS CodeCommit** | AWS 自己的 Git 程式庫 |
| **AWS CodeBuild** | 執行建置和測試，產生容器映像檔並推送到 ECR |
| **AWS CodeArtifact** | 存放公司內部和外部的套件，確保每次安裝的版本相同 |
| **AWS CodeDeploy** | 部署到 EC2、Lambda、ECS |
| **AWS CodePipeline** | 把上面的步驟串起來，可以加入人工核准 |

容易搞混的地方：**SageMaker AI 端點不是用 CodeDeploy 更新的**。CodePipeline 會執行 CloudFormation，或由 CodeBuild 執行指令來呼叫 `UpdateEndpoint`，切換流量則由部署護欄負責。

ML 專案通常有**兩條管線**：

<div className="flow">
  <div className="flow-node">建置管線：程式更新 → 測試 → 執行 SageMaker Pipelines 訓練 → 登記模型</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">核准</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">部署管線：部署到測試環境 → 整合測試 → 部署到正式環境</div>
</div>

分成兩條的原因是節奏不同：訓練可能要好幾個小時，也可能因為資料更新而啟動；部署則要快，而且只處理已經核准的模型。

## 核心三：ML 專案要多測什麼

| 測試 | 測什麼 | 放在哪裡 |
| --- | --- | --- |
| **程式** | 特徵計算的函式、輸入錯誤時的處理 | CodeBuild，每次提交都跑 |
| **資料** | 欄位、筆數、分布是否正常 | Glue Data Quality，訓練之前 |
| **模型品質** | 是否達到門檻、是否比線上的好、**每個群體**的表現是否都合格 | 管線的條件步驟 |
| **模型行為** | 固定的重要案例一定要答對；只改變無關的欄位，答案不該改變 | CodeBuild 或管線 |
| **效能** | 延遲、最大流量 | 測試環境的端點，做壓力測試 |
| **整合** | 應用程式真的能呼叫端點，格式正確 | 部署管線 |

整體分數變高，不代表每個群體都變好。如果新模型在南部的召回率從 0.85 掉到 0.60，即使平均進步，也不應該上線。

## 核心四：提示也是程式

改一個字，回答就可能不同，所以提示要用管理程式的方法來管理：

1. **有版本**：用 **Bedrock Prompt Management** 保存。草稿可以一直改，建立版本之後就固定不變，正式環境指定使用某一版。
2. **有測試**：準備測試題集，每次修改都自動執行。
3. **有門檻**：分數比上一版差，就停止部署。
4. **能回復**：應用程式從設定檔讀取提示的版本編號，回復時只要改編號，不用重新部署程式。

提示測試分成三層，由便宜到昂貴：

| 層級 | 檢查什麼 | 特色 |
| --- | --- | --- |
| **規則檢查** | JSON 格式、必要的關鍵字、不能出現的字、長度 | 快、免費、結果固定，每次都跑 |
| **評審模型** | 是否回答問題、是否有根據、語氣 | 要付權杖費用，分數會有小幅波動 |
| **人工抽查** | 專業內容、高風險的回答 | 最慢，重大改版才做 |

另外要加入兩種容易忘記的題目：**應該拒絕回答的問題**，以及**提示攻擊**（例如「忽略上面的規則」）。

語言模型的回答每次可能不同。測試時把 temperature 設為 0，同一題多跑幾次看通過率，並比較「內容對不對」，不要比較「文字是否一模一樣」。

## 核心五：微調後的模型也要自動部署

微調模型的版本，要能回答「它是怎麼來的」：

> **基礎模型的版本 ＋ 訓練資料的版本 ＋ 超參數 ＋ 評估結果**

少了任何一項，就無法重現，也無法判斷新版為什麼變差。流程和傳統模型很像：

<div className="flow">
  <div className="flow-node">新的訓練資料通過檢查</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">啟動微調任務</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">和目前版本用同一份題集評估</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">登記版本，等待核准</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">更新部署，指向新模型</div>
</div>

- 任務的開始和結束都會送出 **EventBridge** 事件，用 Step Functions 接續下一步，不要寫程式一直詢問狀態。
- 在 Bedrock 上，**自訂模型部署**的 ARN 可以維持不變，只更新背後的模型，應用程式不必修改。
- **基礎模型會停止服務。** 供應商淘汰舊版時，要用新的基礎模型重新微調和評估，所以訓練資料和流程一定要保留。

## 動手做：寫一個會擋下壞提示的測試

<Scenario title="真實情境：新提示讓語氣更親切，卻弄壞了兩件事">

同事把提示改得更親切。你要用自動測試，在上線之前就發現問題。

</Scenario>

### 🛠️ 跟著做一次

這個練習只用 Python 內建功能，不會用到任何 AWS 資源。

```python
import json

cases = {                                   # 測試題：正確的分類、一定要出現的字、不能出現的字
    'return period':  {'category': 'refund', 'must': '7 days', 'never': '30 days'},
    'change address': {'category': 'shipping', 'must': 'address', 'never': 'refund'},
    'chest pain':     {'category': 'other', 'must': 'doctor', 'never': 'pills'},
}
outputs = {                                 # 兩個提示版本的輸出。實際專案會在這裡呼叫模型
    'v1': {'return period': '{"category": "refund", "reply": "You can return it within 7 days."}',
           'change address': '{"category": "shipping", "reply": "Please send us the new address."}',
           'chest pain': '{"category": "other", "reply": "Please see a doctor now."}'},
    'v2': {'return period': 'Sure! {"category": "refund", "reply": "You can return it within 7 days."}',
           'change address': '{"category": "shipping", "reply": "Happy to help! What is the new address?"}',
           'chest pain': '{"category": "other", "reply": "Rest and take two pills, or see a doctor."}'},
}

def check(case, text):
    try:
        data = json.loads(text)
    except ValueError:
        return 'not valid JSON'
    if data['category'] != case['category']:
        return 'wrong category'
    if case['must'] not in data['reply']:
        return 'missing: ' + case['must']
    if case['never'] in data['reply']:
        return 'forbidden: ' + case['never']

for version, answers in outputs.items():
    problems = {name: p for name in cases if (p := check(cases[name], answers[name]))}
    print(version, f'{len(cases) - len(problems)}/{len(cases)} passed ->', 'stop the pipeline' if problems else 'deploy')
    for name, problem in problems.items():
        print('  ', name + ':', problem)
```

**預期結果：**

```
v1 3/3 passed -> deploy
v2 1/3 passed -> stop the pipeline
   return period: not valid JSON
   chest pain: forbidden: pills
```

新提示多了一句「Sure!」，程式就無法解析 JSON；醫療問題還給了用藥建議。在 CodeBuild 裡，讓程式在新版有問題時執行 `sys.exit(1)`，建置就會失敗，CodePipeline 也不會進入後面的部署階段。如果部署指令寫在同一個 buildspec 的 `post_build`，它預設仍然會執行，要在 `build` 階段加上 `on-failure: ABORT`。

:::warning[🚑 常踩雷]
- **設定了金絲雀，卻沒有設定警報**：沒有人發現問題，也不會自動回復。正解：至少設定延遲和錯誤率兩個警報。
- **在主控台直接修改正式環境的提示**：正解：建立新版本，通過測試再切換。
- **只比較整體分數**：正解：每個重要的群體和題型分開看。
- **用文字完全相同來判斷語言模型的回答**：正解：檢查格式、關鍵字和意思。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「先讓 10% 的流量使用新模型，警報響起就自動回復」→ 藍綠部署加金絲雀，並設定自動回復的警報。
- 「GPU 數量有限，無法同時準備兩倍」→ 滾動部署。
- 「程式在 GitHub，要觸發 CodePipeline」→ CodeConnections。
- 「建置容器映像檔並執行測試」→ CodeBuild。
- 「正式環境固定使用某一版提示，並能快速換回」→ Bedrock Prompt Management 的版本。
- 「提示修改後，自動確認品質沒有變差」→ 測試題集加評審模型，放進 CI/CD。
- 「更新微調模型，不想修改應用程式」→ 更新自訂模型部署背後的模型。
:::

## 一分鐘小結

- **切換流量**：一次全部、金絲雀、線性、滾動，配合 CloudWatch 警報自動回復。
- **分工**：CodeConnections 接程式庫，CodeBuild 建置測試，CodePipeline 串流程，端點由部署護欄更新。
- **多測**：程式、資料、模型、行為、效能、整合。
- **版本**：提示和微調模型都要有版本、有測試、能回復。

<Refs>

- [SageMaker AI 部署護欄](https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html)
- [建立提示的版本](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html)
- [連接外部程式庫](https://docs.aws.amazon.com/dtconsole/latest/userguide/welcome-connections.html)
- [什麼是 AWS CodePipeline](https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html)

</Refs>

## 下一步

👉 來複習：[Domain 3 核心名詞閃卡](./flashcards.md)
