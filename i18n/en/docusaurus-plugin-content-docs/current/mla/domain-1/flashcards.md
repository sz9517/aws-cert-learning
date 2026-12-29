---
sidebar_position: 7
title: Domain 1 flashcards
---

# Domain 1 flashcards

Click a card to flip it and read the explanation. This page puts Domain 1, "Data Preparation for ML and AI", onto small cards. They work best as a review after you have read the six articles.

## Workflow and concepts

<Flashcards>
  <Flashcard term="Classification vs. regression">Both are supervised learning and need correct answers. If the answer is a category (returned or not), it is classification. If the answer is a number (sales for next week), it is regression.</Flashcard>
  <Flashcard term="Training set, validation set, test set">The training set is for learning, the validation set is for comparing settings, and the test set is used only once at the end. If you keep changing settings while you look at the test set, the score can no longer be trusted.</Flashcard>
  <Flashcard term="RAG vs. fine-tuning">Missing knowledge: use RAG. Missing behavior: use fine-tuning. If the content is updated often, replace the documents. Fine-tune only when prompts cannot teach the format or the tone.</Flashcard>
  <Flashcard term="Data leakage">Training uses information that nobody could know yet at the moment of prediction, such as the "refund date". The test scores look unrealistically good, and the results get worse right after launch.</Flashcard>
  <Flashcard term="Training-serving skew">Training and production use different transformations. The solution is to share the same code, or to put the features into Feature Store.</Flashcard>
</Flashcards>

## Collecting and storing

<Flashcards>
  <Flashcard term="File mode">The default input mode of SageMaker AI. It downloads all data to the instance first and then trains. It suits data below roughly 50 to 100 GB, and the data must fit on the disk.</Flashcard>
  <Flashcard term="Fast file mode">Streams from S3 during training. There is no download to wait for, and you do not need a large disk. It works best when the files are large (50 MB or more) and read sequentially.</Flashcard>
  <Flashcard term="FSx for Lustre">A high-speed file system. Use it when the data is very large, when there are many small files that are hard to repack, or when you need random reads. It needs a VPC connection.</Flashcard>
  <Flashcard term="Parquet, ORC">Columnar formats with compression and data types. When you read only some of the columns, very little data is scanned, and the cost of Athena goes down with it.</Flashcard>
  <Flashcard term="Data Streams vs. Data Firehose">Kinesis Data Streams keeps the stream, so that several programs can each read it, and can read it again. Data Firehose automatically collects data into batches and writes them to destinations such as S3, without any code.</Flashcard>
  <Flashcard term="DynamoDB export to S3">Exports from the backups of point-in-time recovery (PITR) and uses no read capacity of the table. You can choose a full export or an incremental export.</Flashcard>
</Flashcards>

## Transformation and features

<Flashcards>
  <Flashcard term="DataBrew vs. Data Wrangler">DataBrew is for analysts who clean and standardize data without writing code. Data Wrangler is for data scientists who prepare features. It can check for data leakage and export the result as a pipeline.</Flashcard>
  <Flashcard term="Glue job bookmark">Remembers how far the last run got. The next run processes only new files.</Flashcard>
  <Flashcard term="Standardization vs. normalization">Standardization converts a value into how many standard deviations it is from the mean. Normalization squeezes values into the range from 0 to 1. When there are many outliers, use robust scaling instead.</Flashcard>
  <Flashcard term="Which algorithms do not need scaling">Decision tree algorithms, such as XGBoost, LightGBM, and random forest. Only algorithms that work with distances or gradients need it.</Flashcard>
  <Flashcard term="One-hot encoding vs. ordinal encoding">Use one-hot encoding for categories without an order. Use ordinal encoding for categories with an order, such as small, medium, and large.</Flashcard>
  <Flashcard term="Use fit only on the training set">Calculate the mean, the standard deviation, the median, and the encoding tables from the training set only. Then apply them to the validation set, the test set, and the data in production.</Flashcard>
  <Flashcard term="Online store and offline store of Feature Store">The online store keeps only the latest record, is read within milliseconds, and is used for real-time predictions. The offline store keeps the full history in S3 and is used for training.</Flashcard>
  <Flashcard term="Event time">When you write an older record, it goes only to the offline store. The latest value in the online store is not overwritten.</Flashcard>
</Flashcards>

## Quality and bias

<Flashcards>
  <Flashcard term="Glue Data Quality">Checks data with DQDL rules. It can check tables, and it can also stop bad data inside an ETL job. The quality score is the percentage of all rules that passed.</Flashcard>
  <Flashcard term="CI (class imbalance between groups)">The difference between the number of records in two groups, divided by the total number of records. Close to 1 or -1 means that there is too little data for one of the groups.</Flashcard>
  <Flashcard term="DPL (difference in proportions of labels)">The share of "good outcomes" in one group minus the share in the other group. If it is not 0, you have to investigate the reason. It does not always mean that something is unfair.</Flashcard>
  <Flashcard term="Handling class imbalance">Oversampling, SMOTE, undersampling, or class weights. Split first, then change the training set. The test set keeps the real proportions.</Flashcard>
  <Flashcard term="Stratified split">Every part keeps the same proportions of the classes when the data is split. The less data you have, the more important this is. Time series must be split by time and must not be shuffled.</Flashcard>
</Flashcards>

## Data for generative AI

<Flashcards>
  <Flashcard term="Embedding">Turns text or an image into a list of numbers. When the meaning is similar, the numbers are similar. Use the same model for documents and questions, and redo everything when you change the model.</Flashcard>
  <Flashcard term="Hierarchical chunking">Searches with small chunks and returns the large chunk that contains them. Search is precise, and answers also have the full context.</Flashcard>
  <Flashcard term="Metadata filtering">Label documents with the product, the version, and the department, and filter before you search. This avoids passages from an old version or about the wrong product.</Flashcard>
  <Flashcard term="S3 Vectors vs. OpenSearch Service">Choose S3 Vectors when there are many vectors, few queries, and a small budget. Choose OpenSearch Service when you need a large number of queries, low latency, and hybrid search.</Flashcard>
  <Flashcard term="Data for fine-tuning, distillation, and continued pre-training">Fine-tuning needs pairs of prompts and answers. Distillation only needs prompts, because the teacher model writes the answers. Continued pre-training uses a large amount of text without labels.</Flashcard>
</Flashcards>

👉 Next: [Domain 1 practice questions](./quiz.md)
