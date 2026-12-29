---
sidebar_position: 4
title: Feature engineering and Feature Store
---

# Feature engineering: turn raw data into clues that the model can understand

> This article covers skills 1.1.9, 1.2.2, and 1.2.4, plus the missing values, outliers, and duplicate data of skill 1.3.7. First you learn how to handle three kinds of columns: **numbers, categories, and times**. Then you see why these calculations may only use the statistics of the training set. Finally, you store the finished features in **SageMaker Feature Store**, so that training and production use the same ones.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Feature engineering**: Turning raw columns into clues that help with the prediction, for example calculating "age" from "date of birth".
- **Standardization**: Converting a number into "how many standard deviations it is from the mean".
- **Normalization**: Squeezing numbers into a fixed range, usually 0 to 1.
- **One-hot encoding**: Splitting one categorical column into several columns that contain 0 or 1.
- **Outlier**: A number that is very different from the rest of the data. It may be a typing error, or it may really be special.
- **Feature group**: A table in Feature Store. Each column is one feature.
- **Event time**: The time at which these feature values occurred. You provide it yourself.

</Vocab>

## Why do you need it? Look at one order through the eyes of a model

The raw data looks like this:

| Order amount | Membership length (days) | Product category | Order time |
| --- | --- | --- | --- |
| 38,000 | 12 | Shoes | 2026-12-24 23:41 |

A model sees only numbers and symbols, so there are three problems:

1. **The scales are too different**: Amounts often go above ten thousand, while the membership length has only two digits. An algorithm that works with distances will think the amount matters most, only because its numbers are larger.
2. **It cannot read text**: "Shoes" means nothing to the model.
3. **The clues are hidden**: What really helps is "ordered late at night on Christmas Eve", but a timestamp does not tell the model this by itself.

Feature engineering digs out these clues and turns them into a form that the model can use. When the data is well prepared, even a simple model can perform well.

<Analogy title="🕵️ Analogy: sorting clues for a detective">

- **Standardization = converting to the same unit**: one person says meters and another says miles, so you have to agree on one unit before you can compare.
- **One-hot encoding = a checklist**: you do not write "red", you tick one of three boxes for red, blue, and green.
- **Splitting up the time = labeling security footage as "late at night" or "holiday"**: the detective sees at a glance that something is unusual.
- **Feature Store = a shared filing cabinet for clues**: every detective uses the same sorted clues and does not have to look everything up again.

</Analogy>

## Core 1: numeric columns

| Method | What it does | When to use it |
| --- | --- | --- |
| **Standardization** (Z-score) | (value − mean) ÷ standard deviation | The default choice, especially for linear models, neural networks, and PCA |
| **Normalization** (min-max) | (value − minimum) ÷ (maximum − minimum), with a result between 0 and 1 | You need a fixed range, and there are no extreme outliers |
| **Robust scaling** | (value − median) ÷ interquartile range | There are many outliers |
| **Log transformation** | Takes the logarithm | Right-skewed data, such as income or amounts: most values are small, and a few are very large |
| **Binning** | Cuts continuous numbers into ranges, such as age groups | The relationship is not a straight line, or you want to reduce the effect of noise |

Calculate it once, and it becomes clear. The mean of the order amounts is NT$2,000, and the standard deviation is NT$500:

- After standardization, NT$3,000 becomes (3,000 − 2,000) ÷ 500 = **2**, which means two standard deviations above the mean.
- If the minimum is NT$100 and the maximum is NT$5,100, NT$3,000 becomes (3,000 − 100) ÷ 5,000 = **0.58** after normalization.

**Which algorithms need scaling?** All algorithms that work with distances or gradients need it: KNN, K-means, PCA, linear models, and neural networks. **Decision tree algorithms** (XGBoost, LightGBM, random forest) only look at "above or below a certain value", so scaling makes almost no difference.

## Core 2: categorical columns

| Method | What it does | Good for | Watch out |
| --- | --- | --- | --- |
| **One-hot encoding** | Each category becomes a column with 0 or 1 | A small number of categories without an order, such as payment methods | With too many categories, the number of columns explodes |
| **Ordinal encoding** | Small, medium, and large become 1, 2, and 3 | Categories with an order | Do not use it for categories without an order, because the model will think that 3 is greater than 1 |
| **Target encoding** | Replaces the category with its average result, such as a return rate of 0.21 for "shoes" | Many categories, such as postal codes | It can easily leak the answer, so calculate it on the training set only |
| **Embedding** | Turns the category into a list of numbers that can express similarity | A very large number of categories, such as product IDs | It has to be trained |

## Core 3: time, text, and combined features

- **Feature splitting**: `2026-12-24 23:41` can be split into the month, the day of the week, the hour, and whether it is a holiday.
- **Cycles**: Hour 23 and hour 0 are really only one hour apart, but as plain numbers the difference is 23. Convert the hour into two columns, sine and cosine, and the circular relationship is kept.
- **Intervals**: Days since the last order, days since registration.
- **Combinations**: Unit price times quantity, number of returns divided by number of orders. A ratio is often more useful than a single number.
- **Text**: The simple way is to count how often words appear, or to use TF-IDF. To capture the meaning, use embeddings: see [Data for generative AI](./genai-data.md).

## Core 4: missing values, outliers, and duplicate data

For **missing values**, first ask "why is it missing?", and then decide how to fill the gap:

| Approach | Good for |
| --- | --- |
| Delete the whole row | Very little is missing, and it is missing at random |
| Delete the whole column | Most of it is missing, and it is not important |
| Fill in the mean | The distribution is symmetric and has no outliers |
| Fill in the **median** | There are outliers, or the data is right-skewed, such as income |
| Fill in the mode | Categorical columns |
| Predict the value from other columns, for example with KNN | The columns are related, and the data is worth the extra time |
| Add another column, "is it missing?" | The gap itself is a clue, such as people who did not enter their income |

In a time series, you usually fill in the **value from the previous point in time**. You cannot use a later value, because it is not known yet at the moment of prediction.

There are two common ways to find **outliers**: values more than three standard deviations from the mean, or values beyond 1.5 times the interquartile range. When you find one, look for the reason first. Correct or delete typing errors. Real extreme values can be cut off at an upper limit (capping), or you can take the logarithm. In **fraud detection**, outliers are often exactly what you are looking for, so you must not delete them.

**Duplicate data** makes the model think that some cases are especially important. Rows that are exactly the same can simply be removed. Near duplicates such as "Amy Chen, 0912-345-678" and "Amy Chen, 0912345678" need a common format before you compare them. `FindMatches` in AWS Glue can help you find them with machine learning.

## Core 5: use only the statistics of the training set

This is the mistake that exams test most often, and also the one that people make most often. Standardization needs the mean and the standard deviation. If you calculate them from **all data**, information from the test set gets mixed into training. That is data leakage.

The correct order:

1. **Split first** into a training set, a validation set, and a test set.
2. Use **only the training set** to calculate the mean, the standard deviation, the median, and the encoding tables.
3. Use **the same numbers** to transform the validation set, the test set, and the data in production.

```python
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=1)

scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)  # calculate the mean and standard deviation on the training set only
X_test = scaler.transform(X_test)        # only apply them to the test set, do not calculate again
```

`fit` may only be used on the training set. When you go live, you also have to deploy this `scaler` with the model. Otherwise you get training-serving skew.

## Core 6: share features with Feature Store

As the number of features grows, a new problem appears: every team calculates "number of orders in the last 30 days" for itself, and each one does it in a different way. **SageMaker Feature Store** is a shared warehouse for features.

| | **Online store** | **Offline store** |
| --- | --- | --- |
| What it keeps | The **latest** record for each identifier | **The full history**, which only grows and is never overwritten |
| Speed | Milliseconds | Seconds to minutes |
| Where it is | Managed by the service | In your S3 bucket, in Parquet format, and you can query it with Athena |
| Used for | Real-time predictions | Training, batch predictions, analysis |

When you create a feature group, you can turn on only one of them, or both. Every record needs two required fields:

- **Record identifier**: for example, the member ID.
- **Event time**: the time at which this value was valid.

When a record is written, Feature Store compares the event times:

- **Newer** than the current record → written to both the online and the offline store.
- **Older** than the current record → written only to the offline store. The online store keeps its current value.

So when you add historical data later, it does not overwrite the latest value in the online store.

:::info[🔑 Point-in-time correct training data]
For training, you need the feature values "at the time of the order", not the values of today. The offline store keeps the full history with event times. For every order, you can look up the latest features **before that point in time**. This way, you never use information from the future.
:::

**How to write records:**

- **Streaming**: Your program or a Lambda function calls `PutRecord`. This suits real-time updates, such as "number of clicks in the last ten minutes".
- **Batch**: Use a SageMaker processing job or Spark, or export from Data Wrangler. This suits features that are updated once a day.

`PutRecord` overwrites the **whole** record. If you only want to update one of the features, choose an online store of the type `Standard_V2` or `InMemory`, and update some of the fields with `UpdateRecord`. `InMemory` has the lowest latency and suits real-time predictions with especially strict requirements.

## Hands-on: write two records and see which one stays

<Scenario title="Real scenario: if you import old data later, will online predictions go back to old values?">

You have to import last month's member features after the fact, and a colleague worries that the old data will overwrite the latest values in the online store. With a small experiment, you prove that Feature Store looks at the event time.

</Scenario>

### 🛠️ Follow along once

```bash
# 1) Create a feature group that has only an online store
aws sagemaker create-feature-group --feature-group-name mla-lab-members \
  --record-identifier-feature-name member_id --event-time-feature-name event_time \
  --feature-definitions FeatureName=member_id,FeatureType=String \
    FeatureName=event_time,FeatureType=String FeatureName=orders_30d,FeatureType=Integral \
  --online-store-config EnableOnlineStore=true

# 2) Wait until the status is Created
while [ "$(aws sagemaker describe-feature-group --feature-group-name mla-lab-members \
  --query FeatureGroupStatus --output text)" = Creating ]; do sleep 5; done

put() {
  aws sagemaker-featurestore-runtime put-record --feature-group-name mla-lab-members --record "[
    {\"FeatureName\":\"member_id\",\"ValueAsString\":\"42\"},
    {\"FeatureName\":\"event_time\",\"ValueAsString\":\"$1\"},
    {\"FeatureName\":\"orders_30d\",\"ValueAsString\":\"$2\"}]"
}

# 3) Write the value from December first, then add the older value from November
put 2026-12-20T00:00:00Z 7
put 2026-11-20T00:00:00Z 3

# 4) Read the value from the online store
aws sagemaker-featurestore-runtime get-record --feature-group-name mla-lab-members \
  --record-identifier-value-as-string 42 --query 'Record[].[FeatureName, ValueAsString]' --output text

# 5) Clean up
aws sagemaker delete-feature-group --feature-group-name mla-lab-members
```

**Expected result:**

- Step 4 shows that `orders_30d` is `7`, with an event time of December 20. The November data was written later, but it did not overwrite this value.
- Before you delete the resources, change the second line of step 3 to `2026-12-25T00:00:00Z`, run that line and step 4 again, and you will see the new value.

<Cost title="💰 Cost note">

The online store charges by the number of reads and writes and by the amount of storage. This exercise makes only a few requests, so it costs very little. Remember to run step 5.

</Cost>

:::warning[🚑 Common pitfalls]
- **Standardizing first and splitting the data afterwards**: information from the test set is already mixed in. The fix: split first, then calculate on the training set.
- **Spending a lot of time on scaling for XGBoost**: tree models are hardly affected. The fix: spend the time on new features.
- **Using postal codes directly as numbers**: the model will think that 900 is greater than 100. The fix: treat them as categories.
- **Writing personal data into the name or description of a feature group**: AWS clearly warns against this. The fix: use names that only describe the content, such as `member-activity`.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "Right-skewed data such as income" → log transformation; fill missing values with the median.
- "There are many outliers, and the data still has to be scaled" → robust scaling.
- "A small number of categories without an order" → one-hot encoding; "with an order" → ordinal encoding.
- "Several teams share features, and training and production must stay consistent" → Feature Store.
- "Real-time predictions need reads within milliseconds" → online store; "build a training dataset and look up past values" → offline store.
- "Test scores are very good, but production results are poor" → suspect data leakage first, or training-serving skew.
:::

## One-minute summary

- **Numbers**: standardization is the default, take the logarithm of right-skewed data, and use robust scaling when there are many outliers.
- **Categories**: one-hot encoding without an order, ordinal encoding with an order.
- **Missing values and outliers**: ask for the reason first, then decide whether to fill, cap, or keep them.
- **Order of steps**: split first, and take statistics only from the training set.
- **Feature Store**: the online store keeps the latest value, the offline store keeps the full history, and the event time decides which record is newer.

<Refs title="📚 Official docs & further reading">

- [SageMaker Feature Store](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html)
- [Feature Store concepts](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-concepts.html)
- [PutRecord API](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_feature_store_PutRecord.html)
- [Preparing data with Data Wrangler in SageMaker Canvas](https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-data-prep.html)

</Refs>

## Next step

👉 [Data quality, labeling, and bias](./quality-bias.md)
