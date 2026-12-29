---
sidebar_position: 2
title: "Collecting and storing data: sources, formats, and streaming"
---

# Collecting and storing data: first put the right data in the right place

> This article covers task 1.1: where data comes from, where to store it, which **format** to use, how to ingest (take in) real-time data, how to merge several sources, and how a training job reads all of it. It ends with a **troubleshooting table for capacity and performance**, because exam questions like to start from an error message.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Data lake**: One place that holds all kinds of raw data, which you organize later when you need it. On AWS, this is usually S3.
- **Batch and streaming**: Batch means collecting data for a while and then processing it together. Streaming means sending data in as soon as it is created.
- **CSV, JSON, Parquet, ORC**: Four common file formats. You can open the first two and read them right away. The last two are designed for analyzing large amounts of data.
- **Row format and columnar format**: CSV keeps all columns of one order together. Parquet and ORC keep all values of one column together.
- **Input mode**: How a SageMaker AI training job reads its data, for example by downloading everything first, or by reading while it trains.
- **Data leakage**: Training uses information that nobody could know yet at the moment of prediction. The scores then look unrealistically good.

</Vocab>

## Why do you need it? Look at a training job that gets stuck

An online store wants to train a model that predicts returns. A data scientist exports five years of orders into one 400 GB CSV file, puts it in S3, and starts a training job. Then three things happen:

1. The job stays in the download phase, and after half an hour it shows `No space left on device`.
2. With a larger disk, GPU utilization is only 15%. The time is spent waiting for data.
3. Training finally finishes with an accuracy of 99%, but in production the model fails badly. It turns out that the data has a "refund date" column, and only returned orders have a value in it.

The first problem is the wrong **way of reading**. The second is **storage and format** that cannot keep up. The third is **data leakage**. Nothing is wrong with the model itself.

<Analogy title="🥬 Analogy: deliveries and cold storage in a restaurant">

- **Data sources = suppliers**: some deliver once a day (batch), and some bring in every catch fresh from the sea (streaming).
- **S3 = the central warehouse**: it takes everything and it is cheap, but you have to carry things out when you want to use them.
- **FSx for Lustre = the working fridge in the kitchen**: everything is within reach and fast to get, but it costs more.
- **Parquet = sorted storage boxes**: if you only need scallions, you open the scallion box and do not search through the whole crate.
- **Data leakage = peeking at the score sheet before the tasting**: the score is high, of course, but that does not mean the food is good.

</Analogy>

## Core 1: get data out of its sources

Remember one principle first: **do not let a training job query the production database directly**. Large reads slow down the system that is serving customers, so use an export or a replica instead.

| Source | Recommended approach | Why |
| --- | --- | --- |
| **Amazon RDS, Aurora** | Export a snapshot to S3 in Parquet format, or connect AWS Glue to a read replica | The primary database is not affected |
| **DynamoDB** | **Export to S3**, either as a full export or as an incremental export | It uses no read capacity of the table, but point-in-time recovery (PITR) must be turned on first |
| **OpenSearch Service** | Read the indexes you need with batched queries, then write the results to S3 | Querying too much at once affects the search service |
| **EFS, EBS** | EFS can be mounted directly for the training job or copied to S3 with DataSync; files on EBS are copied with commands from the instance the volume is attached to | DataSync cannot read EBS directly |
| **Files in your data center** | Move them on a schedule with **AWS DataSync**, or access them through Storage Gateway | It retries automatically and checks integrity |

The files that DynamoDB exports are in DynamoDB JSON or ION format. You cannot train on them yet. Convert them to Parquet or CSV with Glue first.

## Core 2: where to store it

**Unless there is a special reason, put it in S3.** It has no capacity limit, it is cheap, and almost every analytics and ML service can read from it directly. When you need something else, look at these conditions:

| Condition | Choice |
| --- | --- |
| Ordinary training data, a data lake | **S3 Standard** |
| You are not sure how often it will be read | **S3 Intelligent-Tiering** |
| Regulations require keeping it for many years, and it is hardly ever read | The **S3 Glacier** storage classes |
| Single-digit millisecond latency, a large number of small requests | **S3 Express One Zone** |
| Very large data, a large number of small files, random reads, GPUs that cannot wait | **FSx for Lustre**, which can be linked to an S3 bucket |
| Several servers and notebooks share the same files | **EFS** |
| Large amounts of SQL analysis every day | **Amazon Redshift** |
| Online predictions look up one record within milliseconds | **DynamoDB** or the online store of Feature Store |

Data compliance can also decide the answer. When an exam question says "the data must not leave a certain country", choose a bucket in that Region and restrict cross-Region replication. When it says "must not be deleted or changed", think of S3 Object Lock.

## Core 3: which format to store it in

The format depends on **how the data is read**:

| Format | Characteristics | Good for |
| --- | --- | --- |
| **CSV** | Simple, opens anywhere, no data types and no compression | Small data, tabular input for the SageMaker AI built-in algorithms |
| **JSON, JSON Lines** | Can hold nested fields; only JSON Lines has one record per line | Event records; fine-tuning data for language models uses JSON Lines |
| **Parquet, ORC** | **Columnar**, compressed, with data types | Analysis that reads only some of the columns, large amounts of tabular data |
| **RecordIO, TFRecord, WebDataset** | Pack many small files into large files, good for sequential reads | Training on a large number of images or audio files |

Why is a columnar format faster? Take a table with 100 columns where you only want the average of "order amount". With CSV, the whole file has to be read. With Parquet, only that one column is read, and the amount of data scanned may be just a few percent. Athena charges by the amount of data scanned, so this saves money at the same time.

:::info[🔑 How to store images, audio, and text]
Put the original files in S3, and use a separate list to record the location, the label, and the metadata of every file (such as the time a photo was taken, or the language). The list can be CSV or JSON Lines, or it can be registered in the AWS Glue Data Catalog. When you filter the data, you then only query the list and do not have to open every single file.
:::

## Core 4: how to ingest real-time data

| Service | In one sentence | When to choose it |
| --- | --- | --- |
| **Amazon Kinesis Data Streams** | Keeps streaming data, so that several programs can each read it, and can read it again | You write your own real-time processing code, or the same data has several uses |
| **Amazon Data Firehose** | Automatically collects data into batches and writes them to S3, Redshift, or OpenSearch Service; it can also convert the data to Parquet on the way | You just want to store the stream and do not want to write code |
| **Amazon Managed Service for Apache Flink** | Runs continuous calculations on a stream, such as the average of the last five minutes | You need time windows, or calculations across many records |
| **Amazon MSK** | Managed Apache Kafka | Your existing systems already use Kafka |
| **Amazon Kinesis Video Streams** | Receives and stores video | Cameras, videos that have to be played back |

A common combination looks like this: Data Streams takes in the data, and Flink calculates the "number of orders in the last ten minutes" and writes it to Feature Store for online predictions. At the same time, Firehose stores the raw data in S3, where it is used later for retraining.

## Core 5: merge several sources

Predicting returns needs orders, members, and customer support records, which are in three different places. These are the tools for merging them:

- **AWS Glue**: Serverless Spark, good for merging and cleaning that runs on a schedule.
- **Amazon EMR**: You control the cluster and the versions yourself, good for teams that already have Spark programs and very large data.
- **Athena**: The data is already in S3, and one SQL statement merges it and saves the result as Parquet.

What goes wrong most often in a merge is not the syntax but these three things:

1. **The keys do not match**: One side has the member ID `00123`, the other side has `123`, and after the merge some rows are gone for no obvious reason. Compare the number of rows before and after the merge.
2. **One-to-many creates duplicates**: One member has five support records, and a direct merge turns each order into five. Summarize them into a "number of support contacts" first, and then merge.
3. **The times do not line up**: You may only use information that was **already known when the order was placed**. Merging in a support record from one month later is data leakage.

## Core 6: how a training job reads the data

A SageMaker AI training job can read from S3, EFS, and FSx for Lustre. The data must be in the **same Region** as the training job. For S3, there are three input modes:

| Mode | How it reads | Good for |
| --- | --- | --- |
| **File mode** (default) | Downloads all data to the instance first, then starts training | Data below roughly 50 to 100 GB |
| **Fast file mode** | Streams from S3 during training, while the code seems to read local files | Large data in large files (50 MB or more) that is read sequentially |
| **Pipe mode** | An older way of streaming, where the code has to read from a pipe | Older code; most new projects use Fast file mode instead |

You can think through the choice in this order:

1. The data is not large → **File mode**.
2. The data is large, and the files are large too → **Fast file mode**. There is no download to wait for, and you do not need a large disk.
3. There are millions of small files → **pack them into large files** first (TFRecord, WebDataset), then use Fast file mode.
4. The small files are hard to repack, or you need random reads → **FSx for Lustre**.

When you train on several instances, set `S3DataDistributionType` to `ShardedByS3Key`, and each instance gets only part of the files. With the default, `FullyReplicated`, every instance gets all of them.

## Troubleshooting table for capacity and performance

| What you see | Possible cause | What to do |
| --- | --- | --- |
| Kinesis returns `ProvisionedThroughputExceededException` | One shard is too hot, or there are not enough shards | Use a partition key that spreads the data better, add shards, or switch to on-demand mode |
| `IteratorAge` keeps rising for a Lambda function that reads from Kinesis | Processing cannot keep up | Raise the number of batches processed in parallel per shard, shorten the run time of the function, or add shards |
| S3 returns `503 Slow Down` | Too many requests to the same prefix | Spread the objects over several prefixes, merge small files, retry with exponential backoff |
| A Glue job runs out of memory or is unusually slow | Too many small files, or far more data for one key than for the others | Merge small files while reading, use larger workers, or repartition the data |
| A training job shows `No space left on device` | In File mode, the data is larger than the disk | Switch to Fast file mode, or increase `VolumeSizeInGB`. Instance types with built-in NVMe disks, such as ml.g5 and ml.p4d, have a fixed capacity, so choose a larger instance |
| GPU utilization is very low, and disk reads are very busy | The data is fed too slowly | Pack the data into large files, or switch to Fast file mode or FSx for Lustre |

## Hands-on: how much CSV and Parquet differ for the same data

<Scenario title="Real scenario: the scan cost of a daily statistics query keeps rising">

An analyst uses Athena every day to look up the average order amount. The data is CSV, and every query scans the whole file. You want to prove that the amount of data scanned drops clearly after a switch to Parquet.

</Scenario>

### 🛠️ Follow along once

```bash
# 1) Create a bucket and generate 200,000 fake orders
BUCKET=mla-lab-$(aws sts get-caller-identity --query Account --output text)-$RANDOM
aws s3 mb "s3://$BUCKET"
python3 - <<'PY'
import csv, random
random.seed(1)
with open('orders.csv', 'w', newline='') as f:
    w = csv.writer(f)
    w.writerow(['order_id', 'member_id', 'category', 'amount', 'note'])
    for i in range(200000):
        w.writerow([i, random.randint(1, 50000), random.choice(['shoes', 'books', 'food']),
                    round(random.uniform(100, 5000), 2), 'gift wrap requested and leave at the door'])
PY
aws s3 cp orders.csv "s3://$BUCKET/raw/orders/orders.csv"

# 2) Write a small function: run an Athena query and show how many bytes were scanned
run() {
  local id state
  id=$(aws athena start-query-execution --query-string "$1" \
    --result-configuration "OutputLocation=s3://$BUCKET/athena/" --query QueryExecutionId --output text)
  while state=$(aws athena get-query-execution --query-execution-id "$id" \
    --query QueryExecution.Status.State --output text); [ "$state" = QUEUED ] || [ "$state" = RUNNING ]; do sleep 1; done
  aws athena get-query-execution --query-execution-id "$id" \
    --query 'QueryExecution.{state: Status.State, reason: Status.StateChangeReason, scannedBytes: Statistics.DataScannedInBytes}'
}

# 3) Create the CSV table, then save it as Parquet with one SQL statement
run "CREATE DATABASE IF NOT EXISTS mla_lab"
run "CREATE EXTERNAL TABLE mla_lab.orders_csv (order_id int, member_id int, category string, amount double, note string)
     ROW FORMAT DELIMITED FIELDS TERMINATED BY ',' LOCATION 's3://$BUCKET/raw/orders/'
     TBLPROPERTIES ('skip.header.line.count'='1')"
run "CREATE TABLE mla_lab.orders_parquet
     WITH (format = 'PARQUET', external_location = 's3://$BUCKET/curated/orders/')
     AS SELECT * FROM mla_lab.orders_csv"

# 4) Ask the same question in both formats
run "SELECT avg(amount) FROM mla_lab.orders_csv"
run "SELECT avg(amount) FROM mla_lab.orders_parquet"

# 5) Clean up
run "DROP TABLE mla_lab.orders_csv"; run "DROP TABLE mla_lab.orders_parquet"; run "DROP DATABASE mla_lab"
aws s3 rb "s3://$BUCKET" --force
```

**Expected result:**

- For the first query in step 4, `scannedBytes` is about the size of the whole CSV file (between 10 and 20 MB).
- The second query reads only the `amount` column, so `scannedBytes` is much smaller. The more columns there are, the bigger the difference.
- If you see `FAILED`, read `reason` in the same output. Most of the time, the problem is a bucket permission or a column format. When a query succeeds, `reason` is `null`.

<Cost title="💰 Cost note">

Athena charges by the amount of data scanned, with a minimum charge per query, so this exercise costs very little. The S3 fees for storage and requests are small too. Remember to run step 5.

</Cost>

:::warning[🚑 Common pitfalls]
- **Running large queries directly on the production database**. The fix: use a snapshot export, a DynamoDB export, or a read replica.
- **Training directly on millions of small files**: downloading and listing the files takes longer than the training itself. The fix: pack them into large files first.
- **Leaving a result column in the training data**: for example, "refund date". The fix: go through the columns one by one and ask, "is this value known at the moment of prediction?"
- **Keeping the data and the training job in different Regions**. The fix: the data must be in the same Region as the training job.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "Store streaming data in S3 without writing code" → Data Firehose; "several programs read the same data and must be able to read it again" → Kinesis Data Streams.
- "Calculate over time windows on a stream" → Managed Service for Apache Flink.
- "Only a few columns are read, and Athena costs must go down" → Parquet or ORC, plus partitions.
- "Start training without waiting for a download, and the files are large" → Fast file mode.
- "Many small files, random reads, and GPUs waiting for data" → FSx for Lustre.
- "Get a large amount of data out of DynamoDB without affecting online traffic" → export to S3.
:::

## One-minute summary

- **Sources**: use an export or a replica, and do not query the production database directly.
- **Storage**: S3 by default; FSx for Lustre when it is not fast enough, EFS for shared files.
- **Format**: Parquet for analysis; pack a large number of small files into large files first.
- **Streaming**: Data Streams when data is read again or by several readers, Firehose when you just want to store it, Flink when you need calculations.
- **Reading**: File mode for small data, Fast file mode for large files.
- **Merging**: check the number of rows, summarize first, and line up the times.

<Refs title="📚 Official docs & further reading">

- [Setting up training jobs to access datasets](https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html)
- [Choosing an input mode and a storage unit](https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data-best-practices.html)
- [DynamoDB data export to Amazon S3](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport.HowItWorks.html)
- [Convert the record format in Amazon Data Firehose](https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html)
- [CREATE TABLE AS in Athena](https://docs.aws.amazon.com/athena/latest/ug/ctas.html)

</Refs>

## Next step

👉 [Transforming and masking data: Glue, DataBrew, EMR, Data Wrangler](./transform-mask.md)
