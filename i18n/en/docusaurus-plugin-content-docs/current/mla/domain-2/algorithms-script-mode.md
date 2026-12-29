---
sidebar_position: 2
title: Built-in algorithms, script mode, and combining models
---

# Built-in algorithms, script mode, and combining models

> Once you have decided to train your own model, the next question is "whose code do you use?". This article covers skills 2.2.1, 2.2.2, and 2.2.6: which problem each of the **built-in algorithms** of SageMaker AI solves, when to switch to **script mode** and run your own code, when you really need **your own container**, and how to **combine** several models to make the result more accurate or cheaper.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Algorithm**: A method that learns patterns from data, such as XGBoost.
- **Container**: Packs a program together with the packages it needs, so that it can run anywhere.
- **Script mode**: You only write the training script. It runs in a container that AWS has prepared.
- **Hyperparameter**: A setting that you have to decide before training starts, such as how deep a tree may grow.
- **Channel**: The entrance for data into a training job. Each channel stands for one location in S3, for example `train` and `validation`.
- **Gradient boosting**: Growing small trees one after another. Each tree is there to correct the mistakes of the earlier ones.
- **Ensemble**: Putting the results of several models together.

</Vocab>

## Why do you need it? Look at the training code of two colleagues

- Ann uses the built-in XGBoost. She does not write any training code, and after half an hour she has her first model.
- Ben already has a script written in PyTorch. It has been running on his laptop for half a year, and now he wants to move it to the cloud and train on GPUs.

If Ann built a container, she would waste her time. If Ben switched to a built-in algorithm, he would throw away half a year of work. SageMaker AI gives you three ways. The point is to **choose the one that takes the least effort and still has room for your code**.

<Analogy title="🍱 Analogy: three ways to have a meal">

- **Built-in algorithm = a set meal from a lunch shop**: the dishes are fixed. You only choose how much rice you want and how spicy it is (the hyperparameters), and you can eat right away.
- **Script mode = renting a fully equipped kitchen**: all the pots, pans, and plates are there. You bring your recipe and cook.
- **Your own container = building your own kitchen**: it is only worth it when you need a special stove, and later you have to do the repairs yourself as well.

</Analogy>

## Core 1: choose a built-in algorithm by the problem

| Problem | Algorithm | How to remember it |
| --- | --- | --- |
| **Classification and regression on tabular data** | **XGBoost**, LightGBM, CatBoost | First choice. CatBoost is good at handling a large number of categorical columns |
| | **Linear Learner** | Linear relationships, easy to explain |
| | **K-Nearest Neighbors (k-NN)** | Finds the most similar records and lets them vote; the features must be scaled first |
| | **AutoGluon-Tabular** | Trains several models automatically and then combines them |
| **Very sparse data** | **Factorization Machines** | Click prediction, recommendations |
| **Time series forecasting** | **DeepAR** | Learns from many related series at the same time, such as the sales of more than a thousand products |
| **Clustering** | **K-Means** | You decide yourself how many groups there are |
| **Anomaly detection** | **Random Cut Forest (RCF)** | No labels; gives every record an anomaly score |
| **Suspicious IP addresses** | **IP Insights** | Learns which IP addresses a user normally uses |
| **Reducing the number of features** | **PCA** | Compresses many related columns into just a few |
| **Text classification, word vectors** | **BlazingText** | Very fast |
| **Finding the topics of documents** | **LDA**, **NTM** | No labels; finds the topics automatically |
| **Translation, summaries** | **Sequence-to-Sequence** | An older approach; today, foundation models are used in most cases |
| **Image classification** | **Image Classification** | Gives the whole image one or more labels |
| **Finding the position of objects** | **Object Detection** | Marks the position with a bounding box |
| **The class of every pixel** | **Semantic Segmentation** | A self-driving car tells the road from the sidewalk |

**The three image algorithms are the easiest to mix up.** The answer that the question wants tells them apart: "is there a cat?" is classification, "where is the cat?" is object detection, and "what is the outline of the cat?" is semantic segmentation.

:::info[🔑 The data format for the built-in XGBoost]
When you use CSV, the file **must not have a header row**, and **the first column must be the label**. If you forget this, the model learns the first feature as if it were the answer. A model that predicts a number still trains successfully, but the results are completely wrong. A classification model often fails, because the label values are not valid. This mistake is common both in exam questions and in real work.
:::

When you do not want to choose an algorithm, **SageMaker Canvas** offers an interface without code. It automatically tries several kinds of models and ranks them, so it suits analysts.

## Core 2: script mode

In script mode, the work is clearly divided: **you take care of the training script, and AWS takes care of the environment**. There are ready-made containers for PyTorch, TensorFlow, scikit-learn, Hugging Face, and XGBoost.

SageMaker AI and your script communicate through a few conventions:

| Convention | Details |
| --- | --- |
| **Where the data comes from** | The channel `train` appears in the folder that the environment variable `SM_CHANNEL_TRAIN` points to, which is `/opt/ml/input/data/train` |
| **How hyperparameters are passed** | They become command line arguments, for example `--max-depth 5` |
| **Where the model is saved** | In the folder that the environment variable `SM_MODEL_DIR` points to, which is `/opt/ml/model`. When the job ends, this folder is automatically packed as `model.tar.gz` and uploaded to S3 |
| **How the score is reported** | It is printed in the log, and a regular expression picks it out, so that automatic model tuning can use it |

If the model is not saved to `SM_MODEL_DIR`, it is gone as soon as the job ends and the instance is taken back.

When you need additional packages, put a `requirements.txt` into the folder with your code, and add `requirements='requirements.txt'` to `SourceCode`. The packages are then installed automatically before training starts.

## Core 3: when you need your own container

| Approach | What you prepare | When to choose it |
| --- | --- | --- |
| **Built-in algorithm** | Data and hyperparameters | The problem is common, and you want to start as fast as possible |
| **Script mode** | The training script | You already have code for a framework such as PyTorch, or you need a custom model |
| **Extending a ready-made container** | A few lines of Dockerfile | You have to install packages at the system level, or installing them every time takes too long |
| **A container that is completely your own** | A complete image, pushed to Amazon ECR | You use another language, or a framework that the ready-made containers do not have |

The key phrase in exam questions is "**the least development and maintenance effort**". As long as your code fits into a ready-made container, do not build your own.

## Core 4: combine models

| Method | How it works | What it solves |
| --- | --- | --- |
| **Bagging** | Trains many models **at the same time** on different samples, and then averages their results or lets them vote. Random forest works this way | The model is unstable or overfits |
| **Boosting** | Trains models **one after another**, and each one corrects the mistakes of the previous one. XGBoost works this way | The model is too simple and not accurate enough |
| **Stacking** | Uses another model to learn "whom to trust" | Several models each have their own strengths |
| **Cascade** | A cheap model handles the request first, and only the cases it is not sure about go to an expensive model | **Lower cost** |

The first three are meant to improve accuracy. In return, both training and inference become slower and more expensive, and the result is harder to explain. The last one is meant to save money, and it is especially useful for generative AI.

Calculate it with the numbers from the previous article: the small model costs 162 US dollars per month, and the medium model costs 2,400 US dollars per month. If the small model handles every question first, and passes on the 30% that it is not sure about to the medium model, the cost is about 162 + 2,400 × 0.3 = **882 US dollars**. That is only a little more than a third of the original cost.

## Hands-on: write a training script that runs on your laptop and in the cloud

<Scenario title="Real scenario: after every change, you wait five minutes to find out whether there is an error">

Every time you start a training job in the cloud, you have to wait until the instance is ready. You want to confirm on your own computer first that the script works, and then send it to the cloud exactly as it is.

</Scenario>

### 🛠️ Follow along once

First install the packages: `pip install scikit-learn pandas joblib`. Then create two folders, `data` and `source`.

Save the program below as `make_data.py`. It creates the data for this exercise:

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split

df = load_breast_cancer(as_frame=True).frame            # 569 records, 30 features, target is the label
train, val = train_test_split(df, test_size=0.2, stratify=df['target'], random_state=7)
train.to_csv('data/train.csv', index=False)
val.to_csv('data/validation.csv', index=False)
print(len(train), len(val))
```

Then save the training script as `source/train.py`:

```python
import argparse, os, joblib
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import f1_score

p = argparse.ArgumentParser()
p.add_argument('--n-estimators', type=int, default=100)   # hyperparameters become command line arguments
p.add_argument('--max-depth', type=int, default=5)
p.add_argument('--train', default=os.environ.get('SM_CHANNEL_TRAIN', 'data'))      # where the data is
p.add_argument('--model-dir', default=os.environ.get('SM_MODEL_DIR', 'model'))     # where to save the model
a = p.parse_args()

train = pd.read_csv(f'{a.train}/train.csv')
val = pd.read_csv(f'{a.train}/validation.csv')
model = RandomForestClassifier(n_estimators=a.n_estimators, max_depth=a.max_depth, random_state=7)
model.fit(train.drop(columns='target'), train['target'])

score = f1_score(val['target'], model.predict(val.drop(columns='target')))
print(f'validation:f1={score:.4f}')                       # tuning finds the score with this line
os.makedirs(a.model_dir, exist_ok=True)
joblib.dump(model, f'{a.model_dir}/model.joblib')
```

Run it on your own computer:

```bash
python3 make_data.py
python3 source/train.py --n-estimators 50
ls model
```

**Expected result:**

```
455 114
validation:f1=0.9722
model.joblib
```

The score may be slightly different if you have another version of scikit-learn.

Once the script works, you can send the same `train.py` to SageMaker AI without any changes. First upload the files **inside** the `data` folder to S3:

```bash
aws s3 cp data/ s3://<your-bucket>/mla-lab/ --recursive
```

Then start the job with the SageMaker Python SDK (version 3). The image address below belongs to the Tokyo Region (`ap-northeast-1`), so the bucket and the training job must be in Tokyo too:

```python
from sagemaker.train import ModelTrainer
from sagemaker.train.configs import SourceCode, Compute, InputData

trainer = ModelTrainer(
    training_image='354813040037.dkr.ecr.ap-northeast-1.amazonaws.com/sagemaker-scikit-learn:1.4-2-cpu-py3',
    source_code=SourceCode(source_dir='source', entry_script='train.py'),
    compute=Compute(instance_type='ml.m5.large', instance_count=1),
    hyperparameters={'n-estimators': 50, 'max-depth': 5},
    role='<ARN of your SageMaker execution role>',
)
trainer.train(input_data_config=[InputData(channel_name='train', data_source='s3://<your-bucket>/mla-lab/')])
```

`channel_name='train'` decides that the name of the environment variable is `SM_CHANNEL_TRAIN`. The two must match.

<Cost>

- **Cost**: running the script only on your computer is free. In SageMaker AI, you pay for the seconds that the instance is in use, and this exercise needs only a few minutes.
- **Cleanup**: when the training job ends, the instance is taken back automatically, so you do not have to shut it down. After the exercise, delete the data and `model.tar.gz` in S3. If you do not set an output location, the model goes to the default SageMaker bucket, `sagemaker-ap-northeast-1-<account-id>`.

</Cost>

:::note[📌 How older material writes it]
Many examples on the internet use `from sagemaker.sklearn import SKLearn` or `Estimator`. That is the way to write it in version 2 of the SDK. Version 3 uses `ModelTrainer` for all of them, and the idea is exactly the same: one script, one container, one channel.
:::

:::warning[🚑 Common pitfalls]
- **Saving the model in the current folder**: it is gone when the job ends. The fix: save it to `SM_MODEL_DIR`.
- **A CSV file with a header row for the built-in XGBoost**, or with the label in the last column. The fix: remove the header row, and move the label to the first column.
- **Building your own container just to install one Python package**. The fix: use `requirements.txt` first.
- **Thinking that more models are always better**: combining five models adds only 0.1% accuracy, but inference becomes five times slower. The fix: first check whether the question asks for accuracy, or for latency and cost.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "There is already a PyTorch training script, and it should move to SageMaker AI with as few changes as possible" → script mode.
- "The team uses R or a framework that the company built itself" → your own container, stored in Amazon ECR.
- "There are no labels, and anomalies in sensor data must be found" → Random Cut Forest.
- "Forecast the sales of more than a thousand products at once" → DeepAR.
- "Mark the exact outline of a defect" → Semantic Segmentation.
- "The model overfits, and several models should reduce the variance" → bagging; "each model should correct the errors of the previous one" → boosting.
- "Most requests are simple, and the cost of the language model must go down" → a cascade of a small model and a large model.
:::

## One-minute summary

- **Three ways**: built-in algorithms are the fastest start, script mode runs your own code without a container to maintain, and your own container is for special needs.
- **Conventions**: the data is in `SM_CHANNEL_<name>`, the model is saved to `SM_MODEL_DIR`, and the score is printed in the log.
- **Choosing an algorithm**: look at the type of data, and also at what the answer looks like.
- **Combining models**: bagging, boosting, and stacking make the result more accurate, and a cascade makes it cheaper.

<Refs>

- [Overview of the built-in algorithms in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html)
- [Supported frameworks and languages](https://docs.aws.amazon.com/sagemaker/latest/dg/frameworks.html)
- [XGBoost algorithm](https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html)

</Refs>

## Next step

👉 [Training, tuning, and reducing training time](./training-tuning.md)
