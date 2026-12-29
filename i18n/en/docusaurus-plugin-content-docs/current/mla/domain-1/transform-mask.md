---
sidebar_position: 3
title: "Transforming and masking data: Glue, DataBrew, EMR, Data Wrangler"
---

# Transforming and masking data: choose the right tool, and deal with personal data first

> This article covers skills 1.2.1, 1.2.3, and 1.2.8: how to choose among four transformation tools (**Glue, DataBrew, EMR, Data Wrangler**), how to transform streaming data while it comes in, and how to **find, mask, and anonymize** personal data before it enters the training workflow.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **ETL**: Extract, transform, load. Take the data out, put it in order, and place it at its destination.
- **Apache Spark**: An open-source engine that splits large amounts of data across many machines, which process it at the same time.
- **Data Catalog**: The catalog inside AWS Glue. It records where each dataset is stored and which columns it has.
- **PII**: Personally identifiable information, such as names, phone numbers, and national ID numbers.
- **Masking**: Covering up the content, for example `0912***678`.
- **Anonymization and pseudonymization**: After anonymization, the data can never be traced back to the person. Pseudonymization replaces values with codes, and people who have the lookup table or the key can still restore them.

</Vocab>

## Why do you need it? Look at a dataset that "seems clean"

The data team gives you customer support records to train a model. When you open them, you see at least four problems:

1. Dates are written in three ways: `2026/1/5`, `05-01-2026`, and `Jan 5`.
2. The same city appears as "Taipei", "Taipei City", and "TPE".
3. The amount column has text mixed in: `1,200 NTD`.
4. The notes column simply contains customers' mobile numbers and addresses.

The first three teach the model the wrong things. The fourth is more serious: once personal data is in the training data, it can show up in the model's output, in logs, and in everyone's notebooks. **Transformation** and **masking** must both be finished before the data enters the training workflow.

<Analogy title="🔪 Analogy: the prep area of a kitchen">

- **DataBrew = a food processor**: press a button to dice or shred, with no knife skills needed.
- **Data Wrangler = the prep table for this one dish**: while you cut, you check whether the ingredients suit the dish.
- **Glue = the automatic production line of a central kitchen**: it processes large amounts of ingredients at a fixed time every day.
- **EMR = renting a whole kitchen yourself**: you arrange the equipment and the staff. This gives you the most flexibility and takes the most effort.
- **Masking personal data = tearing the name and phone number off the order**: the cook only needs to know which dish to make.

</Analogy>

## Core 1: how to choose among the four transformation tools

| | **Glue DataBrew** | **SageMaker Data Wrangler** | **AWS Glue** | **Amazon EMR** |
| --- | --- | --- | --- | --- |
| How you work with it | Visually, without code | Visually, and you can add Python | Write Spark programs, or use the visual editor | Write your own programs in Spark, Hive, and so on |
| Main users | Analysts | Data scientists | Data engineers | Teams with big data experience |
| Strengths | Cleaning, standardizing, data profiling, masking personal data | Transforming features, checking for data leakage, trying out a model quickly | Large ETL jobs that run on a schedule | Full control over versions, clusters, and cost |
| Servers to manage? | No | No | No | Yes with EMR on EC2; no with EMR Serverless |
| Output | A reusable recipe | A data flow, which can be exported as a pipeline or Python, or written to Feature Store | A job | Any result you can program |

Three questions are enough to decide:

1. **Can the user write code?** No, and the goal is to clean data → **DataBrew**.
2. **Are you preparing features for a model?** Yes, and you want to see charts while you work → **Data Wrangler**.
3. **Do you need control over the Spark version and the cluster, or do you want to keep existing Hadoop programs?** Yes → **EMR**; no → **Glue**.

:::note[📌 Where Data Wrangler is now]
Data Wrangler used to be in SageMaker Studio Classic. With the new version of Studio, you open Data Wrangler from **SageMaker Canvas**, and updates are released there as well.
:::

### Three settings to know when you use Glue

- **Job bookmark**: Remembers how far the last run got. The next run processes only new files, so nothing is calculated twice.
- **Flexible execution (`FLEX`)**: Uses spare capacity. Start and finish times vary, so it suits jobs that only have to finish at some point during the night, and it costs less.
- **Auto scaling**: Adds and removes workers according to the workload of each stage, so you do not have to guess the number at the start.

## Core 2: transform streaming data while it comes in

| Need | Approach |
| --- | --- |
| Each record is processed on its own, for example to rename a field or mask a phone number | **Lambda**, which can be attached directly to Data Firehose, so that the data is transformed before it is written to S3 |
| Calculations across many records, such as the average of the last five minutes | **Managed Service for Apache Flink** |
| The team already knows Spark and wants to use the same code for batch and streaming | **Glue streaming jobs**, or Spark Structured Streaming on EMR |

The key question is **whether earlier data must be remembered**. If you only look at the current record, Lambda is the simplest choice. For statistics over a period of time, you need Flink or Spark, which can keep state.

:::info[🔑 Training and inference must use the same transformations]
If you take the logarithm of the amount during training but forget to do it in production, the model sees completely different numbers. This difference is called **training-serving skew**. To prevent it, write the transformation logic as shared code, or put the finished features into [Feature Store](./feature-engineering.md), so that both sides take them from the same place.
:::

## Core 3: first find out where the personal data is

You cannot mask personal data when you do not know where it is. Choose the tool by what the data looks like:

| What the data looks like | Tool | What it does |
| --- | --- | --- |
| A large number of files in S3 with unknown content | **Amazon Macie** | Scans buckets and reports which objects contain sensitive data. It only finds the data and does not change it for you |
| Tabular data, processed in an ETL workflow | **PII detection transform in Glue** | Finds the columns or cells that contain personal data, and removes or masks them |
| Tabular data, handled by an analyst | **DataBrew** | Lists the columns with personal data during profiling, and then processes them with recipe steps |
| A piece of text, such as a support conversation | PII detection in **Amazon Comprehend** | Returns the type and position of the personal data, and can also output the masked text directly. It supports only English and Spanish |
| Prompts and responses of a foundation model | **Bedrock Guardrails** | Blocks the content or replaces the data with an identifying label at the moment of the call |

Every tool has its own list of built-in types. **Glue includes the Taiwanese national ID number and passport number**, but for phone numbers it only knows the formats of the United States, Canada, the United Kingdom, and China. **The lists of Comprehend and Guardrails have no Taiwanese documents.** Check the list, test with your own data, and add the missing rules with regular expressions.

## Core 4: methods for masking and anonymizing

| Method | What it does | Can it be restored? | Good for |
| --- | --- | --- | --- |
| **Deleting or clearing** | Removes the whole column | No | Columns that the model does not need; this is the safest approach |
| **Masking** | Covers some of the characters | No | When only the format has to be visible, such as the last four digits of a credit card |
| **Hashing** | Turns the value into a meaningless string of fixed length; the same input gives the same result | Not directly | When you need the member ID to join data but do not want to see the original value |
| **Deterministic encryption** | The same value always gives the same result after encryption | Yes, with the key | When you need to join data and may have to restore the value later |
| **Probabilistic encryption** | The same value gives a different result every time it is encrypted | Yes, with the key | When you need to restore the value but do not need it for a join |
| **Generalization** | Age 34 becomes "30 to 39" | No | Keeping a useful signal while making it less likely that a person is recognized |
| **Replacing or shuffling** | Swaps in fake data that looks real | No | Test environments, teaching demos |

Two traps that are often tested:

- **Hashing alone is not always safe.** There are only a few hundred million possible mobile numbers, so anyone can hash all of them and look up the match. Add a random value that only you know (a salt), or use encryption instead. If you still need the column for joins, use **the same** salt for all the data. With a different salt for every record, the values no longer match.
- **Removing the name does not make data anonymous.** A postal code together with birthday and gender is often enough to recognize a person. Columns that can be generalized must be processed as well.

## Hands-on: mask a support conversation with Comprehend

<Scenario title="Real scenario: support conversations are needed for training, but no personal data may stay in them">

You want to train a classification model on a set of English support conversations. The legal department requires that phone numbers and emails do not enter the training data, but the sentences must stay readable.

</Scenario>

### 🛠️ Follow along once

```bash
TEXT='Hi, this is Amy Chen. My number is 202-555-0147 and my email is amy@example.com. My order arrived broken.'

# 1) Find the type, position, and confidence score of the personal data
aws comprehend detect-pii-entities --language-code en --text "$TEXT" \
  --query 'Entities[].{type: Type, start: BeginOffset, end: EndOffset, score: Score}'

# 2) Use the positions to replace the personal data with the name of its type
python3 - "$TEXT" <<'PY'
import json, subprocess, sys
text = sys.argv[1]
out = subprocess.run(['aws', 'comprehend', 'detect-pii-entities', '--language-code', 'en', '--text', text],
                     capture_output=True, text=True, check=True).stdout
# Replace from back to front, so that the earlier positions do not shift
for e in sorted(json.loads(out)['Entities'], key=lambda e: -e['BeginOffset']):
    if e['Score'] >= 0.8:
        text = text[:e['BeginOffset']] + f"[{e['Type']}]" + text[e['EndOffset']:]
print(text)
PY
```

**Expected result:**

- Step 1 lists `NAME`, `PHONE`, and `EMAIL`, each with a start and an end position.
- Step 2 prints a sentence like this one: `Hi, this is [NAME]. My number is [PHONE] and my email is [EMAIL]. My order arrived broken.`
- The confidence score of 0.8 is only an example. If the threshold is too high, personal data is missed. If it is too low, ordinary text is replaced as well. Test it with your own data.

For a large number of files, you do not have to make the calls one by one. `aws comprehend start-pii-entities-detection-job` can process a whole S3 prefix. When you set `Mode` to `ONLY_REDACTION`, it outputs the masked files directly.

<Cost title="💰 Cost note">

Comprehend charges by the number of characters it processes. This exercise has only one short text, so it costs very little. It does not create any resources, so there is nothing to clean up.

</Cost>

:::warning[🚑 Common pitfalls]
- **Training first and thinking about masking later**: the personal data is already in the model and the logs. The fix: put masking at the very beginning of the workflow.
- **Assuming that Macie masks data automatically**: it only reports where the sensitive data is. The fix: process the data afterwards with Glue, DataBrew, or code.
- **Forgetting the original files after masking**: the original data is still in the same bucket. The fix: keep the original data in a separate bucket, restrict the permissions, and set a retention period.
- **Writing separate transformation code for training and for production**: the results soon stop matching. The fix: share the same code, or use Feature Store.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "Analysts who do not write code need to clean and standardize data" → Glue DataBrew.
- "Data scientists want to transform features visually and export the result as a pipeline" → SageMaker Data Wrangler.
- "Serverless Spark ETL that runs on a schedule" → AWS Glue; "process only new files" → job bookmarks.
- "Custom Spark settings, or existing Hadoop programs must be kept" → Amazon EMR.
- "Nobody knows which S3 objects contain personal data" → Macie; "personal data inside text" → Comprehend.
- "The data must still be joined on the same key after masking" → deterministic encryption, or hashing with the same salt for all the data.
:::

## One-minute summary

- **Tools**: DataBrew if you do not write code, Data Wrangler for preparing features, Glue for scheduled ETL, EMR for full control.
- **Streaming**: Lambda for single records, Flink or Spark for calculations over time.
- **Personal data**: find it first, then delete, mask, hash, or encrypt it as needed.
- **Consistency**: training and inference use the same transformations.

<Refs title="📚 Official docs & further reading">

- [Preparing data with Data Wrangler in SageMaker Canvas](https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-data-prep.html)
- [DataBrew: identifying and handling PII](https://docs.aws.amazon.com/databrew/latest/dg/personal-information-protection.html)
- [Glue: detecting and processing sensitive data](https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html)
- [Glue job bookmarks](https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html)
- [PII detection in Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html)

</Refs>

## Next step

👉 [Feature engineering and Feature Store](./feature-engineering.md)
