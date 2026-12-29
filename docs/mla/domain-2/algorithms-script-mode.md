---
sidebar_position: 2
title: 內建演算法、腳本模式與模型組合
---

# 內建演算法、腳本模式與模型組合

> 決定要自己訓練之後，下一個問題是「用誰的程式」。這一篇對應技能 2.2.1、2.2.2 和 2.2.6：SageMaker AI 的**內建演算法**各自解決什麼問題、什麼時候改用**腳本模式**執行自己的程式、什麼時候才需要**自己的容器**，以及怎麼把好幾個模型**組合**起來，讓結果更準或更便宜。

<Vocab title="📌 先認識這篇會出現的名詞（完全沒碰過也能懂）">

- **演算法（Algorithm）**：從資料裡學出規律的方法，例如 XGBoost。
- **容器（Container）**：把程式和它需要的套件打包在一起，放到哪裡都能執行。
- **腳本模式（Script mode）**：你只寫訓練程式，執行環境使用 AWS 準備好的容器。
- **超參數（Hyperparameter）**：訓練開始前就要決定的設定，例如樹要多深。
- **通道（Channel）**：訓練任務的資料入口，每個通道對應一個 S3 位置，例如 `train` 和 `validation`。
- **梯度提升（Gradient boosting）**：一棵接一棵地種小樹，每一棵都專門修正前面犯的錯。
- **集成（Ensemble）**：把多個模型的結果合在一起。

</Vocab>

## 為什麼需要它？先看兩位同事的訓練程式

- 小安用內建的 XGBoost，沒有寫任何訓練程式，半小時就得到第一個模型。
- 小博已經有一份用 PyTorch 寫好的程式，在自己的筆電上跑了半年，現在想搬到雲端用 GPU 訓練。

小安如果去寫容器，是浪費時間。小博如果改用內建演算法，等於把半年的心血丟掉。SageMaker AI 給了三種方法，重點是**選最省事、又放得下你的程式的那一種**。

<Analogy title="🍱 生活比喻：三種吃飯的方法">

- **內建演算法 = 便當店的套餐**：菜色固定，你只能選飯量和辣度（超參數），馬上就能吃。
- **腳本模式 = 租一間設備齊全的廚房**：鍋碗瓢盆都有，你帶食譜來煮。
- **自己的容器 = 自己蓋廚房**：需要特殊的爐子才值得，日後的維修也要自己來。

</Analogy>

## 核心一：依問題選內建演算法

| 問題 | 演算法 | 記憶點 |
| --- | --- | --- |
| **表格資料的分類與迴歸** | **XGBoost**、LightGBM、CatBoost | 首選。CatBoost 擅長處理大量的類別欄位 |
| | **Linear Learner** | 線性關係，容易解釋 |
| | **K-Nearest Neighbors（k-NN）** | 找最像的幾筆來投票，特徵要先縮放 |
| | **AutoGluon-Tabular** | 自動訓練多個模型再組合 |
| **非常稀疏的資料** | **Factorization Machines** | 點擊預測、推薦 |
| **時間序列預測** | **DeepAR** | 同時學習很多條相關的序列，例如上千種商品的銷售量 |
| **分群** | **K-Means** | 要自己決定分成幾群 |
| **異常偵測** | **Random Cut Forest（RCF）** | 沒有標籤，替每筆資料打異常分數 |
| **可疑的 IP 位址** | **IP Insights** | 學習使用者平常用哪些 IP |
| **減少特徵數量** | **PCA** | 把很多相關的欄位壓縮成少數幾個 |
| **文字分類、詞向量** | **BlazingText** | 速度非常快 |
| **找出文件主題** | **LDA**、**NTM** | 沒有標籤，自動歸納主題 |
| **翻譯、摘要** | **Sequence-to-Sequence** | 較舊的做法，現在多半改用基礎模型 |
| **圖片分類** | **Image Classification** | 整張圖給一個或多個標籤 |
| **找出物件的位置** | **Object Detection** | 用方框標出位置 |
| **每個像素的類別** | **Semantic Segmentation** | 自駕車分辨道路和人行道 |

**三個最容易搞混的影像演算法**，看題目要的答案就能分辨：「有沒有貓」是分類，「貓在哪裡」是物件偵測，「貓的輪廓」是語意分割。

:::info[🔑 內建 XGBoost 的資料格式]
使用 CSV 時，檔案**不能有標題列**，而且**第一欄必須是標籤**。忘了這件事，模型會把第一個特徵當成答案來學。預測數字的模型照樣會訓練成功，結果卻完全不對；分類模型則常常因為標籤的值不合理而失敗。這是考題和實務都很常見的錯誤。
:::

不想選演算法的時候，**SageMaker Canvas** 提供不用寫程式的介面，會自動嘗試多種模型並排出名次，適合分析師。

## 核心二：腳本模式

腳本模式的分工很清楚：**你負責訓練程式，AWS 負責環境**。PyTorch、TensorFlow、scikit-learn、Hugging Face 和 XGBoost 都有現成的容器。

SageMaker AI 和你的程式之間，靠幾個約定溝通：

| 約定 | 內容 |
| --- | --- |
| **資料從哪裡來** | 通道 `train` 會出現在環境變數 `SM_CHANNEL_TRAIN` 指的資料夾，也就是 `/opt/ml/input/data/train` |
| **超參數怎麼傳** | 變成命令列參數，例如 `--max-depth 5` |
| **模型存在哪裡** | 存到環境變數 `SM_MODEL_DIR` 指的資料夾，也就是 `/opt/ml/model`。任務結束時會自動打包成 `model.tar.gz` 上傳到 S3 |
| **分數怎麼回報** | 印在日誌裡，再用正規表示式抓出來，自動調參就能使用 |

模型沒有存到 `SM_MODEL_DIR`，任務一結束，執行個體被收回，模型就消失了。

需要額外的套件時，在程式資料夾放一份 `requirements.txt`，並在 `SourceCode` 加上 `requirements='requirements.txt'`，開始訓練前就會自動安裝。

## 核心三：什麼時候要自己的容器

| 做法 | 你要準備 | 什麼時候選 |
| --- | --- | --- |
| **內建演算法** | 資料和超參數 | 問題常見，想最快開始 |
| **腳本模式** | 訓練程式 | 已經有 PyTorch 等框架的程式，或需要自訂模型 |
| **延伸現成的容器** | 幾行 Dockerfile | 需要安裝系統層級的套件，或每次安裝都太久 |
| **完全自己的容器** | 完整的映像檔，並推送到 Amazon ECR | 使用其他語言，或現成容器沒有的框架 |

考題的關鍵字是「**最少的開發和維護工作**」。只要現成容器放得下，就不要自己做容器。

## 核心四：把模型組合起來

| 方法 | 做法 | 解決什麼 |
| --- | --- | --- |
| **裝袋法**（Bagging） | 用不同的抽樣**同時**訓練很多模型，再平均或投票。隨機森林就是這樣 | 模型不穩定、過度擬合 |
| **提升法**（Boosting） | **依序**訓練，每一個都修正前一個的錯。XGBoost 就是這樣 | 模型太簡單、不夠準 |
| **堆疊法**（Stacking） | 用另一個模型學習「該相信誰」 | 幾個模型各有強項 |
| **串接**（Cascade） | 先用便宜的模型處理，沒把握的才交給貴的模型 | **降低費用** |

前三種是為了更準，代價是訓練和推論都變慢、變貴，也更難解釋。最後一種是為了省錢，對生成式 AI 特別有用。

用上一篇的數字算算看：小模型每月 162 美元，中型模型每月 2,400 美元。每一題都先由小模型處理，其中 30% 沒把握，再交給中型模型，費用大約是 162 + 2,400 × 0.3 = **882 美元**，只比原本的三分之一多一點。

## 動手做：寫一份在筆電和雲端都能跑的訓練程式

<Scenario title="真實情境：每改一次就要等五分鐘才知道有沒有錯">

每次在雲端啟動訓練任務，都要等執行個體準備好。你希望先在自己的電腦上確認程式沒有問題，再原封不動地送上雲端。

</Scenario>

### 🛠️ 跟著做一次

先安裝套件：`pip install scikit-learn pandas joblib`，再建立 `data` 和 `source` 兩個資料夾。

把下面的程式存成 `make_data.py`，用來產生練習資料：

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split

df = load_breast_cancer(as_frame=True).frame            # 569 筆，30 個特徵，target 是標籤
train, val = train_test_split(df, test_size=0.2, stratify=df['target'], random_state=7)
train.to_csv('data/train.csv', index=False)
val.to_csv('data/validation.csv', index=False)
print(len(train), len(val))
```

再把訓練程式存成 `source/train.py`：

```python
import argparse, os, joblib
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import f1_score

p = argparse.ArgumentParser()
p.add_argument('--n-estimators', type=int, default=100)   # 超參數變成命令列參數
p.add_argument('--max-depth', type=int, default=5)
p.add_argument('--train', default=os.environ.get('SM_CHANNEL_TRAIN', 'data'))      # 資料放在哪裡
p.add_argument('--model-dir', default=os.environ.get('SM_MODEL_DIR', 'model'))     # 模型要存到哪裡
a = p.parse_args()

train = pd.read_csv(f'{a.train}/train.csv')
val = pd.read_csv(f'{a.train}/validation.csv')
model = RandomForestClassifier(n_estimators=a.n_estimators, max_depth=a.max_depth, random_state=7)
model.fit(train.drop(columns='target'), train['target'])

score = f1_score(val['target'], model.predict(val.drop(columns='target')))
print(f'validation:f1={score:.4f}')                       # 調參時就靠這一行找出分數
os.makedirs(a.model_dir, exist_ok=True)
joblib.dump(model, f'{a.model_dir}/model.joblib')
```

在自己的電腦上執行：

```bash
python3 make_data.py
python3 source/train.py --n-estimators 50
ls model
```

**預期結果：**

```
455 114
validation:f1=0.9722
model.joblib
```

分數可能因為 scikit-learn 的版本不同而有一點差異。

程式沒有問題之後，同一份 `train.py` 不用修改，就能送到 SageMaker AI。先把 `data` 資料夾**裡面**的檔案上傳到 S3：

```bash
aws s3 cp data/ s3://<你的貯體>/mla-lab/ --recursive
```

再用 SageMaker Python SDK（第 3 版）啟動任務。下面的映像檔位址屬於東京 Region（`ap-northeast-1`），所以貯體和訓練任務也要在東京：

```python
from sagemaker.train import ModelTrainer
from sagemaker.train.configs import SourceCode, Compute, InputData

trainer = ModelTrainer(
    training_image='354813040037.dkr.ecr.ap-northeast-1.amazonaws.com/sagemaker-scikit-learn:1.4-2-cpu-py3',
    source_code=SourceCode(source_dir='source', entry_script='train.py'),
    compute=Compute(instance_type='ml.m5.large', instance_count=1),
    hyperparameters={'n-estimators': 50, 'max-depth': 5},
    role='<SageMaker 執行角色的 ARN>',
)
trainer.train(input_data_config=[InputData(channel_name='train', data_source='s3://<你的貯體>/mla-lab/')])
```

`channel_name='train'` 決定了環境變數的名稱是 `SM_CHANNEL_TRAIN`，兩邊要一致。

<Cost>

- **費用**：只在電腦上執行不用錢。送到 SageMaker AI 後，依執行個體的使用秒數計費，這個練習只需要幾分鐘。
- **清理**：訓練任務結束後會自動收回執行個體，不用手動關閉。練習完請刪除 S3 裡的資料，以及 `model.tar.gz`。沒有指定輸出位置時，模型會存到 SageMaker 的預設貯體 `sagemaker-ap-northeast-1-<帳戶編號>`。

</Cost>

:::note[📌 舊教材的寫法]
網路上很多範例使用 `from sagemaker.sklearn import SKLearn` 或 `Estimator`，那是 SDK 第 2 版的寫法。第 3 版統一改用 `ModelTrainer`，觀念完全相同：一份程式、一個容器、一個通道。
:::

:::warning[🚑 常踩雷]
- **模型存在目前的資料夾**：任務結束就不見了。正解：存到 `SM_MODEL_DIR`。
- **內建 XGBoost 的 CSV 帶著標題列**，或標籤放在最後一欄：正解：去掉標題，把標籤移到第一欄。
- **為了安裝一個 Python 套件就自己做容器**：正解：先用 `requirements.txt`。
- **模型越多越好**：組合五個模型只多 0.1% 準確率，推論卻慢了五倍。正解：先確認題目要的是準確率，還是延遲和費用。
:::

:::tip[💡 考試重點：看到什麼字，選什麼答案]
- 「已經有 PyTorch 訓練程式，想用最少的修改搬到 SageMaker AI」→ 腳本模式。
- 「使用 R 或公司自製的框架」→ 自己的容器，放在 Amazon ECR。
- 「沒有標籤，要找出感測器的異常」→ Random Cut Forest。
- 「一次預測上千種商品的銷售量」→ DeepAR。
- 「標出瑕疵的精確輪廓」→ Semantic Segmentation。
- 「模型過度擬合，想用多個模型降低變動」→ 裝袋法；「想修正前一個模型的錯誤」→ 提升法。
- 「簡單的請求占大多數，要降低語言模型的費用」→ 串接小模型和大模型。
:::

## 一分鐘小結

- **三種方法**：內建演算法最快上手，腳本模式用自己的程式又不用管容器，自己做容器留給特殊需求。
- **約定**：資料在 `SM_CHANNEL_名稱`，模型存到 `SM_MODEL_DIR`，分數印在日誌裡。
- **選演算法**：看資料類型，也看答案的樣子。
- **組合模型**：裝袋、提升、堆疊讓結果更準，串接讓費用更低。

<Refs>

- [SageMaker AI 內建演算法總表](https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html)
- [支援的框架與程式語言](https://docs.aws.amazon.com/sagemaker/latest/dg/frameworks.html)
- [XGBoost 演算法](https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html)

</Refs>

## 下一步

👉 [訓練、調參與縮短時間](./training-tuning.md)
