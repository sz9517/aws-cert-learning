---
sidebar_position: 5
title: Data quality, labeling, and bias
---

# Data quality, labeling, and bias: what you put in decides what comes out

> This article covers task 1.3: how to check data automatically with **Glue Data Quality** and **DataBrew**, how to get reliable labels, how to use numbers to see that data **leans toward one group of people**, and how to handle **class imbalance**, such as "only one record in a hundred is fraud".

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Data quality rule**: A clear statement of "what the data must look like to pass", for example that order IDs must not repeat.
- **Labeling**: People add the correct answers to the data, for example by circling the defects in a photo.
- **Bias**: The data or the model is systematically unfair to a group of people.
- **Class imbalance**: One kind of answer is much rarer than the other, such as fraudulent transactions.
- **Stratified split**: Splitting the data so that every part keeps the same proportions of the classes.
- **Data augmentation**: Creating new samples by changing existing data, for example by flipping a photo from left to right.

</Vocab>

## Why do you need it? Look at a model with "99% accuracy"

A bank trains a fraud detection model with an accuracy of 99%. After one month in production, it has not caught a single case of fraud.

The reason is simple: only one hundred out of ten thousand transactions are fraud. A model that always answers "normal" already has an accuracy of 99%.

A closer look shows two more problems. The training data contains three thousand duplicate transactions. The branches in the south have only a little data, so the model is especially likely to misjudge customers there. None of these three things has anything to do with the algorithm. They are all problems of the **data**, and all of them can be found before training.

<Analogy title="🧪 Analogy: inspecting ingredients before they enter the kitchen">

- **Glue Data Quality = the inspection sheet for deliveries**: every batch is checked against the same list, and what does not pass is sent back.
- **Labeling = asking people to taste and write down their opinion**: everyone has a different standard, so agree first on how to give points.
- **Bias = asking only the customers from one street**: no matter how many surveys you do, they do not show the taste of the whole city.
- **Class imbalance = looking for one bad apple among a hundred**: if you say "they are all good", you already have 99 points.

</Analogy>

## Core 1: check data quality automatically

| | **AWS Glue Data Quality** | **Glue DataBrew** |
| --- | --- | --- |
| How you work with it | With the rule language DQDL; it can also recommend rules automatically | Visual interface |
| What it checks | Tables in the Data Catalog, or data that flows through a Glue ETL job | DataBrew datasets |
| Strengths | Guards a workflow automatically, finds anomalies with machine learning | Shows distributions, missing values, and correlations; used by analysts |
| Result | A quality score, and whether each rule passed | A data profile report, and the results of the rules |

DQDL rules are easy to read:

```
Rules = [
  RowCount > 10000,
  IsComplete "order_id",
  IsUnique "order_id",
  ColumnValues "amount" between 0 and 200000,
  Completeness "member_id" > 0.98,
  ColumnValues "status" in ["paid", "refunded", "cancelled"],
  RowCount > avg(last(10)) * 0.8
]
```

The last one is a **dynamic rule**. It compares with the average of the last ten runs and fails when the amount of data suddenly drops by 20%, so you do not have to guess a fixed threshold.

**It makes a big difference where you run the check:**

- On **tables in the Data Catalog**: good for regular checks of data that is already stored. It can also recommend rules automatically.
- **Inside a Glue ETL job**: bad data is stopped before it is loaded. You can find out **which records** failed, store the bad data separately, or simply let the job fail.

The quality score is "the percentage of all rules that passed". You can send the results to CloudWatch and set an alarm, send a notification through EventBridge, or stop the training workflow that comes next.

## Core 2: get reliable labels

Supervised learning needs correct answers, and often only people can provide them. The important part is not the tool, but **how to make sure that the labels are consistent**:

1. **Write clear rules**: What counts as a "light scratch"? Add photos as examples.
2. **Label a small batch first**, see how much the answers differ, and then change the rules.
3. **Give the same item to two or three people**, and let a senior person decide when they disagree.
4. **Mix in items with known answers**, so that you always know the quality of each person's work.
5. **Let a model label the data first**, so that people only confirm and correct, which is much faster. The samples that the model is least sure about go to people first. This is called **active learning**.

| Who does the work | Good for |
| --- | --- |
| People in your own company | Confidential data, or data that needs expert knowledge, such as medical images |
| Professional labeling vendors | Large amounts of data that need steady quality; you can find vendors in AWS Marketplace |

:::note[📌 Three names from older material]
**SageMaker Ground Truth** (a service for creating labeling jobs) and **Amazon Augmented AI (A2I)** (which gives predictions with low confidence to people for review) have been closed to new customers since an announcement on June 30, 2026. **Amazon Mechanical Turk**, which offered a large online workforce, was shut down on September 29, 2026.

The idea has not changed: people review the results with low confidence, and the reviewed answers are used to improve the model. A new project can run an open-source labeling tool on ECS or EC2, and use Step Functions to add the step that "waits for a person to confirm".
:::

## Core 3: use numbers to see bias

Bias often starts when the data is collected:

- **Sampling bias**: You only get data from people who are willing to fill in a survey.
- **Historical bias**: Past decisions were unfair to begin with, and the model learns them just the same.
- **Measurement bias**: Some stores have older sensors, and their numbers are always too high.
- **Labeling bias**: The people who label have a fixed picture of a certain group in mind.

Two metrics can be calculated before training, and exam questions ask about them most often. Call the group that may have an advantage A, and the group that may be at a disadvantage D:

| Metric | How to calculate it | How to read it |
| --- | --- | --- |
| **Class imbalance (CI)** | (records of A − records of D) ÷ total records | Between -1 and 1. Close to 0 means that both groups have the same amount of data, close to 1 means that there is too little data for group D, and close to -1 means that there is too little data for group A |
| **Difference in proportions of labels (DPL)** | Share of "good outcomes" in group A − share of "good outcomes" in group D | Between -1 and 1. Close to 0 means that both groups have about the same share of good outcomes |

For example, the north has 800 applications, and 63% are approved. The south has 200, and 44% are approved.

- CI = (800 − 200) ÷ 1,000 = **0.6**. There is clearly too little data from the south.
- DPL = 0.63 − 0.44 = **0.19**. Applications from the north are approved more easily.

A DPL that is not 0 does not always mean discrimination. There may really be a good reason. The metric tells you to investigate. It does not give you the conclusion.

The name CI is easy to misunderstand. Here, it compares the amount of data for **different groups**. That is not the same as the class imbalance in the next section, where "fraud is rare". When an exam question says "facet" or "group", it means the first one.

:::info[🔑 Check the distribution of text and images too]
For multimodal data, the total number is not enough. Look at the data in groups, by attribute:

- **Images**: How many show day and how many show night, how many there are for each skin tone or each machine.
- **Text**: The proportions of the different languages, lengths, and topics.
- **Numbers**: The proportions of the regions and age groups.

If a combination is missing, collect more data for it, or use data augmentation.
:::

**How to reduce bias:**

1. **Collect more data**: This works best, and it also takes the most time.
2. **Resample or add weights**: Draw more samples from the smaller group, or give it a higher weight during training.
3. **Shuffle before you split**: If the data is sorted by date or region, a direct split leaves only one kind of data in the test set. Time series are the exception. You must not shuffle them. **Train on the earlier data and test on the later data**.
4. **Use a stratified split**: Every part keeps the same proportions.
5. **Keep each person in one part only**: If ten images of the same patient are spread over the training set and the test set, the model has already seen the answers.

## Core 4: what to do when one answer is too rare

With "one hundred fraud cases in ten thousand records", there are four ways to handle it:

| Method | How it works | Good for | Watch out |
| --- | --- | --- | --- |
| **Oversampling** | Draws samples of the minority class several times | A small amount of data | Repeated samples can easily cause overfitting |
| **SMOTE** | Creates new synthetic samples between the samples of the minority class | Tabular data with numeric columns | Not suitable for direct use on images and text |
| **Undersampling** | Drops part of the majority class | A very large amount of data | It may drop useful information |
| **Class weights** | Wrong answers for the minority class get a higher penalty | When you do not want to change the data, for example with `scale_pos_weight` in XGBoost | The weight has to be tuned on the validation set |

For images and text, use **data augmentation**. Images can be flipped, rotated, or cropped, and you can change the brightness. Text can be rephrased, or translated into another language and back again. The new samples must keep the correct meaning. For example, the digit 6 becomes a 9 when you rotate it by 180 degrees.

Two rules that you must remember:

- **Change only the training set.** The validation set and the test set must keep the proportions of the real world. Otherwise the scores mean nothing. Split first, then oversample.
- **Do not look at accuracy alone.** Look at recall, precision, F1, or the PR curve instead. For details, see evaluation in Domain 2.

## Hands-on: calculate bias and compare two ways of splitting

<Scenario title="Real scenario: the test set has only 50 records, and the result is different every time">

The loan data covers two regions, and there are only a few records from the south. A colleague used a random split. In that test set, the approval rate for the south is as high as 80%, which is completely different from reality. You want to show why a stratified split is more reliable.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources.

```python
import random
random.seed(7)
# 1,000 loan applications: the first value is the region, and 1 as the second value means approved
rows = [('north', 1 if random.random() < 0.60 else 0) for _ in range(800)] + \
       [('south', 1 if random.random() < 0.40 else 0) for _ in range(200)]

def stats(data):
    n = {g: sum(r[0] == g for r in data) for g in ('north', 'south')}
    p = {g: sum(r[1] for r in data if r[0] == g) / n[g] for g in n}
    ci = (n['north'] - n['south']) / (n['north'] + n['south'])   # difference in group size
    dpl = p['north'] - p['south']                                # difference in approval rate
    return n, {g: round(v, 2) for g, v in p.items()}, round(ci, 2), round(dpl, 2)

print('all rows   ', *stats(rows))

random.shuffle(rows)
print('random test', *stats(rows[:50]))          # 50 records drawn at random

strat = []                                       # stratified: draw 5% from every region and every outcome
for g in ('north', 'south'):
    for y in (0, 1):
        s = [r for r in rows if r == (g, y)]
        strat += s[:round(len(s) * 0.05)]
print('stratified ', *stats(strat))
```

**Expected result:**

```
all rows    {'north': 800, 'south': 200} {'north': 0.63, 'south': 0.44} 0.6 0.19
random test {'north': 40, 'south': 10} {'north': 0.6, 'south': 0.8} 0.6 -0.2
stratified  {'north': 40, 'south': 10} {'north': 0.62, 'south': 0.4} 0.6 0.22
```

- In the full data, the approval rate for the south is 0.44, but in the random test set it is 0.80. Even the sign of DPL is the opposite.
- With the stratified split, 0.40 and 0.62 are very close to the real rates. The less data you have, the more important a stratified split is.

:::warning[🚑 Common pitfalls]
- **Oversampling first and splitting afterwards**: the same fraud record is in the training set and in the test set, and the scores become unrealistically high. The fix: split first, and change only the training set.
- **Deleting every outlier you see**: in fraud detection, the outliers are often the target. The fix: first find out whether it is an error or the thing you are looking for.
- **Shuffling time series too**: this is the same as predicting the past from the future. The fix: split by time.
- **Checking the quality only once**: data changes every day. The fix: put the check into the ETL job, so that it runs every time.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "Check the data automatically in the ETL workflow, and stop when it does not pass" → AWS Glue Data Quality.
- "Compare with the average of the last few runs" → a dynamic rule in DQDL.
- "Analysts want to see distributions and missing values in charts" → a data profile in DataBrew.
- "There is too little data for one group" → CI; "two groups get good outcomes at different rates" → DPL.
- "Only 1% of the records are fraud, and the model always answers normal" → class weights, oversampling, or SMOTE, and look at recall instead.
- "The class proportions differ between the parts after the split" → stratified split.
:::

## One-minute summary

- **Quality**: write rules in DQDL and put them into the workflow, so that every run is checked.
- **Labels**: write clear rules, let several people label, and mix in known answers.
- **Bias**: CI shows the amount of data per group, and DPL shows the share of good outcomes. Find the difference first, then investigate the reason.
- **Imbalance**: change only the training set, and do not look at accuracy alone when you evaluate.

<Refs title="📚 Official docs & further reading">

- [AWS Glue Data Quality](https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html)
- [DQDL rule reference](https://docs.aws.amazon.com/glue/latest/dg/dqdl.html)
- [Pre-training bias metrics](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html)
- [Alternatives now that Clarify is closed to new customers](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html)

</Refs>

## Next step

👉 [Data for generative AI: embeddings, chunking, and fine-tuning data](./genai-data.md)
