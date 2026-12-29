---
sidebar_position: 5
title: "Evaluating traditional models: metrics, baselines, and explanations"
---

# Evaluating traditional models: metrics, experiment records, baselines, and explanations

> This article covers skills 2.3.1, 2.3.2, 2.3.3, 2.3.4, and the part of 2.3.6 that is about traditional models: how to choose a metric by the **cost of the errors**, how to make experiments reproducible with **MLflow**, how to set up a **baseline** to find drift, how to test a new model with a **shadow variant** without affecting users, and how to explain why a model decides the way it does.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Confusion matrix**: Counts predictions against actual results in a table with four cells, so that you see which kind of error occurs.
- **Precision**: Of all the cases that the model calls "yes", the share that really are "yes".
- **Recall**: Of all the cases that really are "yes", the share that the model finds.
- **Threshold**: How high a score must be to count as "yes".
- **Baseline**: The starting point for a comparison, such as the current rules or the previous version of the model.
- **Drift**: The data or the patterns in production are no longer the same as during training.
- **SHAP**: Takes one prediction apart and calculates how much each feature contributed.
- **Shadow variant**: A new model that receives the same requests, but its answers are not returned to the users.

</Vocab>

## Why do you need it? Look at two fraud models

| | Model A | Model B |
| --- | --- | --- |
| Precision | 95% | 60% |
| Recall | 40% | 90% |

Which one is better? **The numbers alone do not give you the answer.** If a missed fraud costs 500 US dollars and a manual review costs only 5 US dollars, you should choose B: a few more reviews are cheap, and a missed fraud is what costs money. If the model freezes customer accounts directly, misjudging a good customer is expensive, and you should choose A.

First ask "**which error costs more?**". Only then do you know which metric to look at.

<Analogy title="🔥 Analogy: a smoke alarm">

- **High recall = very sensitive**: it goes off at every fire, but it also goes off when you make toast.
- **High precision = very careful**: when it goes off, there really is a fire. But sometimes there is a real fire, and it stays silent.
- **Threshold = the sensitivity knob**: you cannot have the maximum of both. It depends on whether the alarm is in a kitchen or in an ammunition depot.

</Analogy>

## Core 1: metrics for classification

Take 10,000 transactions as an example. Of these, 100 are fraud:

| | Actually fraud | Actually normal |
| --- | --- | --- |
| **The model says fraud** | 80 (true positives, TP) | 120 (false positives, FP) |
| **The model says normal** | 20 (false negatives, FN) | 9,780 (true negatives, TN) |

| Metric | How to calculate it | In this example | When to look at it |
| --- | --- | --- | --- |
| **Accuracy** | (TP + TN) ÷ all | 98.6% | Only means something when both classes are about the same size |
| **Precision** | TP ÷ (TP + FP) | 80 ÷ 200 = 40% | **False alarms** are expensive: a normal email goes to the spam folder, the account of a good customer is frozen |
| **Recall** | TP ÷ (TP + FN) | 80 ÷ 100 = 80% | **Missed cases** are expensive: cancer screening, fraud, equipment failures |
| **F1** | Harmonic mean of precision and recall | 53% | You care about both kinds of errors, and you want one number to compare |
| **AUC-ROC** | Overall performance across all thresholds | Not affected by the threshold | Comparing how well models rank the cases |
| **PR-AUC** | Area under the precision-recall curve | Not affected by the threshold | When **the classes are very imbalanced**, it shows differences better than AUC-ROC |

:::info[🔑 How to remember precision and recall]
The denominator of **precision** is "what the model says": of all the cases it calls yes, how many are real? The denominator of **recall** is "what is really there": of all the real cases, how many did it find? When a question says "miss as few as possible", look at recall. When it says "avoid false alarms as far as possible", look at precision.
:::

## Core 2: metrics for regression

| Metric | Meaning | When to look at it |
| --- | --- | --- |
| **MAE** | How far off the predictions are on average, in the same unit as the answer | It should be easy to explain, and outliers should not have too much influence |
| **RMSE** | Square the errors, take the mean, and then take the square root | When **large errors are especially unacceptable**, because it magnifies extreme mistakes |
| **MAPE** | How many percent off the predictions are on average | Comparing products of different sizes. It cannot be used when the actual values are close to 0 |
| **R²** | How much of the variation the model explains; 1 is perfect | Comparing with "always guess the mean"; 0 means that the model is no better than that |

Take the prediction of food delivery times as an example: being 40 minutes late now and then makes customers angrier than being 5 minutes late every time, so look at RMSE.

## Core 3: make experiments reproducible

Three months later, someone asks: "Which data was the version in production trained on?" Can you answer? **MLflow** keeps a record of every training run:

| What to record | Why |
| --- | --- |
| **Hyperparameters and metrics** | To find out which combination is the best |
| **Version of the data** | For example, the S3 path plus the version, or the point in time in Feature Store |
| **Version of the code** | The Git commit |
| **Digest of the container image** | The tag `latest` changes, but the digest does not |
| **Random seed** | Only then do the same settings give the same result |
| **Model files** | To deploy or compare them directly later |

SageMaker AI offers managed MLflow, so you do not have to set up a server yourself. There are two types:

- **MLflow App**: The newer option. You do not choose a server size, and it is updated automatically to the latest supported version.
- **MLflow Tracking Server**: You choose small, medium, or large. It suits teams that need a fixed version, or teams in a Region that does not have MLflow Apps yet.

Both types store the model files in **your own S3 bucket**. Models that you register in MLflow can be **synced automatically to SageMaker Model Registry**, and then go through approval and deployment. SageMaker Experiments, which older material describes, is the previous generation of this feature. New projects use MLflow.

Generative AI uses the same tool: **tracing** in MLflow records the input, the output, and the time spent for every step.

## Core 4: you need a baseline to know whether something got worse

**Baselines for choosing a model** come in three levels, from simple to strict:

1. **The naive method**: Always guess the most common class, or use the sales of last week as the forecast for this week. If a model cannot beat this, you do not need machine learning.
2. **The current approach**: The existing rules or the previous version of the model.
3. **The business requirements**: For example, a recall of at least 0.9 and a latency below 100 milliseconds.

**The baseline for finding drift** means saving the statistics of the training data: the mean, the distribution, and the share of missing values for each column. After launch, you regularly calculate the same statistics for the new data, and then measure how far apart the two are. Common methods are **PSI** and the **KS test**.

There are four kinds of drift, and exam questions ask you to tell them apart:

| Kind | What has changed | How to find it | Do you need the correct answers? |
| --- | --- | --- | --- |
| **Data quality** | Columns have missing values, or data types have changed | Compare with the rules of the baseline | No |
| **Data drift** | The distribution of the input, for example when many young customers suddenly appear | PSI, KS test | No |
| **Model quality (concept drift)** | The relationship between the input and the answer, for example when there are new fraud methods | Accuracy and recall go down | **Yes**, and it often takes some time until the answers are known |
| **Bias drift or feature attribution drift** | How well the model works for different groups, or the ranking of the important features | Calculate CI, DPL, and SHAP again | Depends on the metric |

Domain 4 explains the actual monitoring workflow. SageMaker Model Monitor is closed to new customers. Its four monitors were data quality (including drift of the input distribution), model quality, bias drift, and feature attribution drift. They are divided differently from the table above, but the ideas are the same, and they are still tested.

## Core 5: explain a model

| Method | Which question it answers |
| --- | --- |
| **Feature importance** | Which features have the most influence overall |
| **SHAP** | Why **this one record** was rejected: how many points the income took away, and how many points the debt took away. When you add up all records, you also see the overall importance |
| **Partial dependence plot (PDP)** | How the prediction changes when one feature goes from small to large |

In the past, SageMaker Clarify was often used for this kind of analysis. Now that it is closed to new customers, you can use the open-source **SHAP** package directly, and record the results in MLflow.

One reminder: SHAP explains **how the model thinks**, not cause and effect in the real world. If the model links "often shops at midnight" with not paying back a loan, this does not mean that a ban on shopping at midnight would lead to fewer unpaid loans.

## Core 6: test a new model with a shadow variant

No matter how good the scores of an offline test are, they do not tell you whether the new model is too slow with real traffic. A **shadow test** sends **a copy** of the real requests to the new model:

<div className="flow">
  <div className="flow-node">Request from a user</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Production variant: returns the answer</div>
  <div className="flow-arrow">+</div>
  <div className="flow-node">Shadow variant: only records, returns nothing</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Compare latency, error rate, and predictions</div>
</div>

| | **Shadow test** | **A/B test** |
| --- | --- | --- |
| Do users see the answers of the new model? | No | Some users do |
| What you can measure | Latency, error rate, differences from the old model | **Business results**, such as the click-through rate and revenue |
| Risk | Lowest | If the new model is bad, some users are affected |
| Cost | Compute resources for both | Both variants run on their own instances; the one with less traffic can use fewer |

A shadow test can validate a new model, and it can also validate a new container or a new instance type. It cannot be used with serverless inference, asynchronous inference, multi-model endpoints, or multi-container endpoints.

## Hands-on: find the threshold with the lowest cost, not the highest F1

<Scenario title="Real scenario: the risk manager asks only one question: how much does this setting cost?">

Reviewing one suspicious transaction costs 5 US dollars, and one missed fraud costs 500 US dollars on average. You have to decide where to set the threshold of the model.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources.

```python
import random
random.seed(3)
# 10,000 transactions, 100 of them are fraud. The model scores each one from 0 to 1, and fraud usually has a higher score
rows = [(1, random.betavariate(6, 2)) for _ in range(100)] + \
       [(0, random.betavariate(2, 8)) for _ in range(9900)]

for t in (0.3, 0.4, 0.5, 0.6, 0.7):                   # a score that reaches the threshold counts as fraud
    tp = sum(y == 1 and s >= t for y, s in rows)      # fraud that was caught
    fp = sum(y == 0 and s >= t for y, s in rows)      # normal transactions flagged by mistake
    fn = 100 - tp                                     # fraud that was missed
    precision, recall = tp / (tp + fp), tp / 100
    f1 = 2 * precision * recall / (precision + recall)
    cost = 5 * (tp + fp) + 500 * fn                   # 5 dollars per review, 500 dollars per missed fraud
    print(f'threshold {t}  precision {precision:.2f}  recall {recall:.2f}  F1 {f1:.2f}  cost ${cost:,}')
```

**Expected result:**

```
threshold 0.3  precision 0.05  recall 1.00  F1 0.09  cost $10,330
threshold 0.4  precision 0.13  recall 1.00  F1 0.22  cost $3,990
threshold 0.5  precision 0.35  recall 0.93  F1 0.51  cost $4,835
threshold 0.6  precision 0.68  recall 0.82  F1 0.75  cost $9,600
threshold 0.7  precision 0.92  recall 0.56  F1 0.70  cost $22,305
```

- The highest F1 is at 0.6, with a total cost of 9,600 US dollars.
- The cheapest one is 0.4, with only 3,990 US dollars, because **one missed fraud costs as much as one hundred additional reviews**.

Change 500 to 20 and run it again, and the cheapest threshold moves up. The model has not changed at all. Only the cost of the errors has changed.

:::warning[🚑 Common pitfalls]
- **Looking at accuracy when the data is imbalanced**: 99% may mean that nothing was caught at all. The fix: look at recall, precision, or PR-AUC.
- **Always using a threshold of 0.5**. The fix: decide with the validation set and the cost of the errors.
- **Choosing the threshold or the model with the test set**: the score can no longer be trusted. The fix: choose with the validation set, and use the test set only once at the end.
- **Measuring revenue with a shadow test**: users never see the answers of the new model. The fix: use an A/B test to measure business results.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "Missing a patient has very serious consequences" → recall.
- "Customers leave when normal transactions are blocked by mistake" → precision.
- "Occasional large errors are especially bad" → RMSE.
- "Compare the overall ability across different thresholds, and only 0.5% of the cases are positive" → PR-AUC.
- "Record the parameters and the model of every experiment, and sync them to Model Registry" → MLflow on SageMaker AI.
- "Explain why this one applicant was rejected" → SHAP.
- "Test with real traffic, but users must not be affected" → shadow variant.
- "The distribution of the input has not changed, but the accuracy goes down" → concept drift, so the model must be retrained.
:::

## One-minute summary

- **Choosing a metric**: first ask which error costs more. If missed cases are expensive, look at recall. If false alarms are expensive, look at precision.
- **Reproducibility**: record the parameters, data, code, container, random seed, and model, and use MLflow for it.
- **Baselines**: first beat the naive method, and then beat the current approach. Keep the statistics of the training data, so that you can compare them to find drift.
- **Before launch**: a shadow test shows latency and differences, and an A/B test shows business results.

<Refs>

- [Managed MLflow on SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html)
- [Shadow tests](https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html)
- [Alternatives now that Model Monitor is closed to new customers](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html)
- [Alternatives now that Clarify is closed to new customers](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html)

</Refs>

## Next step

👉 [Evaluating generative AI: metrics, judge models, and RAG](./evaluate-genai.md)
