---
sidebar_position: 1
title: "Monitoring models: drift, errors, and A/B tests"
---

# Monitoring models: drift, errors, and A/B tests

> This article covers skills 4.1.1 to 4.1.4: how to know whether a model is **still healthy** after it has gone live. You will see which metrics of an endpoint to look at, how to **keep requests for later analysis**, how to decide with numbers whether the data has drifted, what to do when the true answer arrives only much later, and how to run a fair **A/B test**.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Data capture**: Keeps a copy in S3 of the requests that an endpoint receives and the predictions that it returns.
- **PSI (Population Stability Index)**: One number that shows how different two distributions are. The larger the number, the bigger the change.
- **KS test**: Another way to compare distributions. It suits continuous numbers.
- **Ground truth**: The correct result, which becomes known only later. For example, the customer really did return the item.
- **Concept drift**: The inputs have not changed, but "which input leads to which answer" has.
- **Variant weight**: The share of the traffic that an endpoint sends to each version.

</Vocab>

## Why do you need it? Look at a failure without a single error

An endpoint that predicts house prices has not had one error in three months, and its latency is normal, too. But the sales team notices that recent estimates are far too high on average.

The investigation finds the cause: the new mobile form asks for the floor area in square meters instead of *ping*, the unit that is common in Taiwan. The numbers that reach the model are now three times as large. The code is not broken, and the endpoint is not broken. **The data is broken.**

Ordinary system monitoring only tells you whether there is a response. With a model, you have to check one more thing: **whether the response is right**.

<Analogy title="🏥 Analogy: a regular health check">

- **Endpoint metrics = temperature and blood pressure**: you know right away whether there is a fever, but you cannot see a chronic disease.
- **Data drift = a change of habits**: a person starts to stay up late. They are not ill yet, but you should pay attention.
- **Model quality = the blood test**: it is the most accurate, but you wait a few days for the result.
- **Baseline = the numbers from last year**: without earlier numbers, you cannot tell whether the current ones are normal.

</Analogy>

## Core 1: is the endpoint itself healthy?

SageMaker AI endpoints send their metrics to CloudWatch:

| Metric | What it tells you | What to check first when it looks wrong |
| --- | --- | --- |
| **ModelLatency** | How long the model container takes to process a request | The model is too large, the instance is too small, or the requests have become more complex |
| **OverheadLatency** | The time that SageMaker AI itself adds | The request data is very large, or a serverless endpoint has a cold start |
| **Invocation4XXErrors** | 4xx errors returned by the model container | The data that was sent has the wrong format or the wrong fields |
| **Invocation5XXErrors** | Errors on the side of the model | An exception in the code, or not enough memory. Look at CloudWatch Logs |
| **CPU, GPU, memory, and disk utilization** | Whether there are enough resources | When they are close to full load, scale out or change the instance type |
| **InvocationsPerInstance** | How many requests each instance handles | The settings for auto scaling |

This is the distinction that exams test most often: when **ModelLatency is high**, the problem is in the model or the machine. When **OverheadLatency is high**, the problem is somewhere outside the model.

When traffic clearly rises and falls during the day, an alarm with a fixed threshold keeps going off for no reason. **CloudWatch anomaly detection** learns the normal range, and it raises an alarm only when a value is outside that range.

## Core 2: keep the requests

You cannot analyze drift without data. Turn on **data capture** when you create the endpoint configuration. The requests and predictions are then saved to S3 as JSON Lines:

- **Sampling percentage**: when there is a lot of traffic, saving 10% is enough. When there is little traffic, save 100%.
- **Sensitive data**: these files contain real user input. Encrypt them, restrict access to them, and set a retention period.
- **Merging the ground truth**: attach an ID to every request. Only then can you match each prediction with the result that becomes known later.

## Core 3: how to monitor the four kinds of drift

| Kind | How to detect it | Does it need the ground truth? |
| --- | --- | --- |
| **Data quality** | More missing values, wrong data types, or categories that have never appeared before | No |
| **Data drift** | The inputs have a different distribution than during training. Use PSI or a KS test | No |
| **Model quality** (including concept drift) | Accuracy, recall, or RMSE gets worse | **Yes** |
| **Bias drift and feature attribution drift** | The results get worse for one group, or the ranking of the important features changes a lot | It depends on the metric |

These are the usual thresholds for PSI:

| PSI | Meaning | What to do |
| --- | --- | --- |
| Below 0.1 | Almost no change | Keep watching |
| 0.1 to 0.25 | Some change | Pay attention, and look for the cause |
| Above 0.25 | A big change | Investigate. You may have to retrain |

**Which kind is the house price example from the beginning?** It is a data quality problem: the numbers for the floor area are suddenly three times as large. With just one rule that compares "the average floor area of today" with "the average of the last month", you would have noticed it on the first day.

:::info[🔑 What to do when the answer takes a long time]
Whether a loan will default is known only after a year. In this case:

1. Start by monitoring the **drift of the inputs** and the **distribution of the predicted scores**. Neither of them needs the answer.
2. Find a **proxy metric**, for example whether a payment was late in the first month.
3. Take a small sample and ask experts to judge it.

Do not wait for accuracy to drop before you act. By then, you are a year too late.
:::

### Which tools to use

**SageMaker Model Monitor** has been closed to new customers since an announcement on June 30, 2026. AWS recommends that you build the same workflow with open-source tools:

<div className="flow">
  <div className="flow-node">Data capture of the endpoint saves the requests to S3</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">An EventBridge schedule starts a processing job</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Evidently calculates PSI and other metrics</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">The results are logged to MLflow</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">A CloudWatch alarm, an SNS notification, or the start of retraining</div>
</div>

When there are only a few important columns to watch, there is a simpler way: calculate the numbers yourself, send them as **CloudWatch custom metrics**, and then set up an alarm.

## Core 4: anomalies in data processing and inference

Errors do not always happen in the model. Every stage between the data and the prediction needs its own check:

| Where | What to check | What to use |
| --- | --- | --- |
| When data arrives | Number of records, delay, format | `IteratorAgeMilliseconds` in Kinesis, Glue Data Quality |
| Transformation jobs | Failures, or a run time that is suddenly much longer | Glue job metrics, CloudWatch alarms |
| Feature store | The time of the last update | Custom metrics |
| Inference | Error rate, latency, or predictions that are all the same | Endpoint metrics, data capture |
| Requests across services | Which part is slow | AWS X-Ray |

"All predictions are the same" is a very useful signal. When a model suddenly answers 0.5 for everyone, the usual reason is that one of the features has become empty.

## Core 5: A/B tests

In an A/B test, two versions serve real users at the same time, and then you compare the **business results**. In SageMaker AI, you put two **production variants** on the same endpoint and split the traffic with weights:

```python
sm.update_endpoint_weights_and_capacities(
    EndpointName='recommend',
    DesiredWeightsAndCapacities=[{'VariantName': 'current', 'DesiredWeight': 9},
                                 {'VariantName': 'new', 'DesiredWeight': 1}])
```

Weights of 9 and 1 mean 90% and 10%. You can change the weights without creating the endpoint again.

**A fair test needs five things:**

1. **Decide on the metric and the number of days before you start.** Do not stop early because the numbers look good.
2. **Show the same version to the same user every time.** By default, the endpoint assigns each request at random. The application has to decide by user ID, and then name the variant with `TargetVariant`.
3. **Collect a large enough sample.** The smaller the difference, the more samples you need.
4. **Run at least one full cycle**, for example one week, so that the difference between weekdays and weekends does not distort the result.
5. **Set guardrail metrics.** If the new model gets more clicks but also more returns, it is not a success.

## Hands-on: use PSI to decide whether your customers have changed

<Scenario title="Real scenario: after a marketing campaign, the customers are younger">

The model was trained on last year's customers. Recently, there was a campaign for young people. You have to decide whether the age distribution of the inputs has changed so much that you need to act.

</Scenario>

### 🛠️ Follow along once

The first step uses only built-in Python features. It does not use any AWS resources:

```python
import math

# share of the five age groups: under 30, 30 to 39, 40 to 49, 50 to 59, 60 and over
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

**Expected result:**

```
week 1  PSI 0.001  stable
week 5  PSI 0.122  watch
week 9  PSI 0.426  investigate
```

The second step sends the number to CloudWatch, and an alarm goes off when it is above 0.25:

```bash
aws cloudwatch put-metric-data --namespace MLA/Drift \
  --metric-name AgePSI --dimensions Model=churn --value 0.426

aws cloudwatch put-metric-alarm --alarm-name churn-age-drift \
  --namespace MLA/Drift --metric-name AgePSI --dimensions Name=Model,Value=churn \
  --statistic Maximum --period 3600 --evaluation-periods 1 \
  --threshold 0.25 --comparison-operator GreaterThanThreshold \
  --treat-missing-data notBreaching
```

In real use, connect the alarm to SNS to notify the team, or let EventBridge start the retraining pipeline. The first step of that pipeline must check the data quality and stop if the data is bad.

<Cost>

- **Cost**: CloudWatch charges for custom metrics and alarms per item and per month. One of each costs very little.
- **Cleanup**: run `aws cloudwatch delete-alarms --alarm-names churn-age-drift`. You cannot delete a custom metric yourself. It expires automatically after you stop sending data.

</Cost>

:::warning[🚑 Common pitfalls]
- **Looking only at the error rate and latency**: when the data is wrong, the endpoint still responds normally. The fix: add range checks for the inputs, and drift metrics.
- **Retraining and deploying automatically as soon as PSI is above the threshold**: perhaps only a column upstream is broken, and training on bad data would make things worse. The fix: find the cause first.
- **Drawing a conclusion from the numbers on day two of an A/B test**. The fix: follow the number of days and the sample size that you set in advance.
- **Letting everyone read the bucket with the captured data**. The fix: treat it as personal data.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "ModelLatency is very high, and OverheadLatency is normal" → use a larger instance, or make the model smaller.
- "The distribution of the inputs has changed, and there is no ground truth yet" → data drift, use PSI or a KS test.
- "The distribution of the inputs is the same, but accuracy has dropped" → concept drift, retrain with new labels.
- "Traffic has regular peaks and lows, and a fixed threshold keeps causing false alarms" → CloudWatch anomaly detection.
- "Keep the input and output of the endpoint for later analysis" → data capture.
- "Send 10% of the traffic to a new model without replacing the endpoint" → weights of the production variants.
- "The same user must always see the same version" → the application sets `TargetVariant`.
:::

## One-minute summary

- **Endpoint**: ModelLatency is about the model, OverheadLatency is about everything outside it, 4XX points to the data that was sent, and 5XX points to the model.
- **Drift**: look at data quality first, then at the distributions, and at accuracy only once you know the answers.
- **Tools**: data capture, Evidently, MLflow, and CloudWatch together form the monitoring workflow.
- **A/B**: decide on the metric and the number of days first, keep each user on one version, and add guardrail metrics.

<Refs>

- [Alternatives now that Model Monitor is closed to new customers](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html)
- [Capture data from an endpoint](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-data-capture.html)
- [Testing models with production variants](https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html)

</Refs>

## Next step

👉 [Observability for generative AI and agents](./genai-agent-observability.md)
