---
sidebar_position: 8
title: Domain 1 Practice Questions
---

# Domain 1 Practice Questions (official exam style)

These 20 questions cover Domain 1: where data comes from, how to store and transform it, how to build features, how to check quality and bias, and how to prepare documents and training data for generative AI. Pick your answer first, then click "**Show answer & explanation**". Every option is something that works on AWS, and the conditions in the question decide which one fits best. It includes both **single-answer** and **multiple-answer (Choose TWO)** questions. All questions are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={20}
  question="A 3 TB set of training images is stored in S3, already packed into TFRecord files of about 200 MB each, and training reads them sequentially. Every SageMaker AI training job now spends a long time downloading the data first and needs a huge disk. The team wants training to start right away, without creating a file system or connecting to a VPC. Which approach fits best?"
  options={[
    'Import the data into FSx for Lustre and mount it for the training job',
    'Change the input mode to FastFile and leave the data in S3',
    'Keep the input mode File and use a larger disk',
    'Copy the data to Amazon EFS and mount it for the training job',
  ]}
  answer={1}>

**Correct: B**

**Fast file mode** streams the data from S3 during training while the script reads it like local files. There is no download to wait for, and the disk does not have to hold the whole dataset. Large files that are read sequentially are exactly what it handles best.

- **FSx for Lustre**: It is fast enough, but it needs a file system and a VPC connection. It suits many small files or random reads, and neither applies here.
- **File mode**: It downloads all 3 TB before training starts, so the waiting time does not get shorter.
- **Amazon EFS**: The 3 TB would first have to be copied, and a VPC connection is required. Mounting EFS makes sense when the data is already there.

AWS documentation: [Choosing an input mode and a storage unit](https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data-best-practices.html)

</Quiz>

<Quiz
  qnum={2}
  total={20}
  question="A medical imaging team keeps 9 million image tiles of about 60 KB each in S3. The training script picks images at random for every batch. GPU utilization is only 18%, and most of the time is spent waiting for data. A labeling tool from a vendor reads and writes the original files every day, so they cannot be merged into larger files. Which approach raises GPU utilization the most?"
  options={[
    'Pack the images into large WebDataset files and switch to FastFile mode',
    'Change the input mode to FastFile and stream from the original bucket',
    'Move the training job to an instance type with more GPUs',
    'Create an FSx for Lustre file system linked to the bucket and mount it',
  ]}
  answer={3}>

**Correct: D**

**FSx for Lustre** offers high throughput and low latency and is especially good at **many small files and random reads**. It can be linked to the existing S3 bucket, so the original files stay as they are.

- **Packing into large files**: This is often a good idea, but the labeling tool needs the original files every day, and merging them is ruled out.
- **Fast file mode**: It suits large files that are read sequentially. With random reads of 60 KB files, every read is a new request, and the GPU would keep waiting.
- **More GPUs**: The current GPUs are already waiting for data. Adding more would only leave more hardware idle.

AWS documentation: [Choosing an input mode and a storage unit](https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data-best-practices.html)

</Quiz>

<Quiz
  qnum={3}
  total={20}
  question="A credit card company prepares features for a real-time fraud model. Every card transaction goes into Kinesis Data Streams. The system must continuously calculate the number and total amount of transactions per card over the last ten minutes and write them to Feature Store within seconds. Which approach fits best?"
  options={[
    'Read the stream with an AWS Glue job every ten minutes, aggregate it, and write the results',
    'Read the stream with Data Firehose, collect it in S3, and aggregate it there',
    'Read the stream with a Lambda function, transform each record, and write it',
    'Read the stream with Managed Service for Apache Flink, calculate, and write the results',
  ]}
  answer={3}>

**Correct: D**

Calculating the last ten minutes means remembering earlier events. **Managed Service for Apache Flink** keeps state and continuously calculates statistics per card over **sliding windows**.

- **Glue job every ten minutes**: The result would be up to ten minutes old and not a window that moves continuously.
- **Data Firehose and S3**: The data is first collected in batches and then calculated, which takes longer than a few seconds. It suits storing raw data for later training.
- **Lambda per record**: It suits changes to single records. For totals over ten minutes, the team would have to store and clear the state of every card itself.

AWS documentation: [What is Amazon Managed Service for Apache Flink?](https://docs.aws.amazon.com/managed-flink/latest/java/what-is.html)

</Quiz>

<Quiz
  qnum={4}
  total={20}
  question="An online shop keeps its orders in a 2 TB DynamoDB table with provisioned capacity, and daytime traffic uses almost all of it. Every week, data scientists need all orders to retrain a model, and data from the day before is good enough. Point-in-time recovery (PITR) is already turned on. Which approach affects online transactions the least?"
  options={[
    'Export the table to S3 with the DynamoDB export feature',
    'Read the table through DynamoDB Accelerator (DAX) and write it to S3',
    'Read the table with AWS DataSync and write it to S3',
    'Read the table with a parallel scan and write it to S3',
  ]}
  answer={0}>

**Correct: A**

**Export to S3** reads from the PITR backup and **uses no read capacity of the table**. AWS Glue can then turn the exported files into Parquet for training.

- **DAX**: It speeds up repeated reads of a few items. When a whole table is read, most items are not in the cache and still come from the table.
- **DataSync**: It moves files and objects and cannot read a DynamoDB table.
- **Parallel scan**: It uses a lot of read capacity. With daytime capacity almost used up, online transactions could be throttled.

AWS documentation: [DynamoDB data export to Amazon S3](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport.HowItWorks.html)

</Quiz>

<Quiz
  qnum={5}
  total={20}
  question="An advertising company stores three years of click records in S3 as CSV, with 140 columns per record. Analysts use Athena every day to create training samples. They always read only 5 of the columns and always give a date range. Queries are getting slower and more expensive. Which two changes reduce the amount of data scanned the most? (Choose TWO)"
  options={[
    'Convert the files to JSON Lines',
    'Partition the data by user ID',
    'Partition the data by date',
    'Convert the files to Parquet',
    'Move the files to the S3 Standard-IA storage class',
  ]}
  answer={[2, 3]}>

**Correct: C, D**

A **columnar format** reads only the 5 columns that are needed, and **partitions by date** let a query skip every folder outside the range. Together they cut the scanned data sharply.

- **JSON Lines**: It still stores one record after another and repeats every field name, so usually even more data is scanned.
- **Partitions by user ID**: The queries filter by date, not by user ID, so no partition could be skipped. It would also create a huge number of tiny partitions.
- **S3 Standard-IA**: It changes the storage price, not the amount scanned, and daily reads would add retrieval fees.

AWS documentation: [Use columnar storage formats](https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html)

</Quiz>

<Quiz
  qnum={6}
  total={20}
  question="A marketing analyst at a retail company knows spreadsheets well but does not write code. Every month she receives sales files from the stores. She has to unify date formats, correct city names, and mask customer phone numbers before another team uses the data for reports and forecasts. She wants to set up the steps once and have them applied to new files automatically every month. Which tool fits best?"
  options={[
    'Amazon EMR',
    'AWS Glue DataBrew',
    'Amazon Athena',
    'Amazon SageMaker Data Wrangler',
  ]}
  answer={1}>

**Correct: B**

**Glue DataBrew** cleans data visually and saves the steps as a reusable **recipe**. A scheduled job applies the recipe to new files, and steps for masking personal data are built in.

- **Amazon EMR**: It suits teams that write Spark programs and need control over cluster settings.
- **Amazon Athena**: It queries data with SQL. This analyst does not write code, and there are no ready-made steps for masking personal data.
- **Data Wrangler**: It also has a visual interface, but its purpose is to prepare features for models inside SageMaker. The task here is general data cleaning.

AWS documentation: [What is AWS Glue DataBrew?](https://docs.aws.amazon.com/databrew/latest/dg/what-is.html), [DataBrew: identifying and handling PII](https://docs.aws.amazon.com/databrew/latest/dg/personal-information-protection.html)

</Quiz>

<Quiz
  qnum={7}
  total={20}
  question="An insurance company wants its data scientists to join policy data and claims data. Both use the national ID number as the key, but the data scientists must not see the real numbers. When a suspicious case is found, a few authorized investigators must be able to recover the original number. How should this column be processed?"
  options={[
    'Mask the column and keep only the last four characters',
    'Use probabilistic encryption and give only the investigators access to the key',
    'Use deterministic encryption and give only the investigators access to the key',
    'Use a hash with a salt that the security team keeps',
  ]}
  answer={2}>

**Correct: C**

**Deterministic encryption** always turns the same value into the same ciphertext, so the two datasets can still be joined. People with the key can decrypt it, and everyone else sees only meaningless characters.

- **Masking**: Many people share the same last four characters, so the join would be wrong, and the full number could not be recovered.
- **Probabilistic encryption**: The investigators could decrypt it. The same number, however, gets a different ciphertext every time, so the datasets could not be joined.
- **Salted hash**: The datasets could be joined, but a hash works in one direction only, so the investigators could not recover the number.

AWS documentation: [DataBrew: identifying and handling PII](https://docs.aws.amazon.com/databrew/latest/dg/personal-information-protection.html)

</Quiz>

<Quiz
  qnum={8}
  total={20}
  question="A team uses XGBoost to predict whether members will leave next month. The features are age, total spending, and registration date. Spending has much larger numbers than age, and the F1 score of the model is only 0.61. Which change is most likely to improve the result?"
  options={[
    'Take the logarithm of age and total spending and train again',
    'Add the days since the last order as a new feature',
    'Standardize age and total spending and train again',
    'Normalize total spending to a range from 0 to 1 and train again',
  ]}
  answer={1}>

**Correct: B**

XGBoost is based on **decision trees**. Each split only asks whether a feature is above or below a value, so the scale of the numbers hardly matters. **New clues**, such as how long ago the last order was, give the model something it did not know before.

- **Log transformation**: A logarithm does not change the order of the values, so a tree model would still form the same groups.
- **Standardization**: It helps algorithms that work with distances or gradients. In a tree model, the split points simply move along, and the result is almost the same.
- **Normalization**: It only changes the range of the numbers. It adds no information, and the splits of a tree model are not affected.

AWS documentation: [SageMaker Feature Store](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html)

</Quiz>

<Quiz
  qnum={9}
  total={20}
  question="A data scientist first calculates the mean and standard deviation over all data and standardizes every column. The data is then split at random into a training set and a test set, and a KNN model is trained. The test result is very good, but the model does noticeably worse in production, although new data is distributed like the old data. How should this be fixed?"
  options={[
    'Drop the standardization and train the KNN model on the original numbers',
    'Use a larger test set and calculate the statistics over all data again',
    'Split first, calculate the statistics on the training set only, and apply them to all other data',
    'Split first, and let each set calculate its own statistics for standardization',
  ]}
  answer={2}>

**Correct: C**

The mean and standard deviation included the test set, so **information from the test set leaked into training**. The right order is to split first, calculate the statistics on the training set only, and transform the test set and production data with **the same numbers**.

- **No standardization**: KNN works with distances, so columns with large numbers would dominate, and the result would usually get worse.
- **Larger test set**: The statistics would still include the test set, so the leak remains.
- **Separate statistics**: The two sets would be converted with different means, so the same original value would get different results, and the distances learned by the model would not match.

AWS documentation: [Preparing data with Data Wrangler in SageMaker Canvas](https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-data-prep.html)

</Quiz>

<Quiz
  qnum={10}
  total={20}
  question="A feature group has both the online and the offline store turned on. The current record of member 42 has an event time of December 20. An engineer notices that some data from November is missing and uses PutRecord to add a record for member 42 dated November 15. What happens?"
  options={[
    'Both stores are updated, and the online store now holds the values from November 15',
    'The offline store gets the record, and the online store keeps the values from December 20',
    'The write fails until the current record of member 42 is deleted',
    'The online store holds both records, and the offline store does not change',
  ]}
  answer={1}>

**Correct: B**

Feature Store compares the **event time**, not the order of writing. An older record is only added to the **offline store**, which keeps the full history. The online store still holds the latest record from December 20.

- **Both stores updated**: The online store keeps only the record with the latest event time. Older data does not replace it, even if it is written later.
- **Write fails**: PutRecord accepts older event times, and adding historical data is a normal use.
- **Two records online**: The online store has one record per identifier. The offline store is the one that keeps the history.

AWS documentation: [Feature Store concepts](https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store-concepts.html)

</Quiz>

<Quiz
  qnum={11}
  total={20}
  question="A factory has 200,000 sensor records, and only 0.5% of them are failures. An engineer first applies SMOTE to all data until half of it is failures and then splits it at random. The F1 score on the test set is 0.96. In production, F1 is only 0.35, although machines and sensors have not changed. How should the process be fixed?"
  options={[
    'Split first, and apply SMOTE to the training set and the test set separately',
    'Undersample all data first, and split it at random into two sets',
    'Split first, and apply SMOTE to the training set only',
    'Apply SMOTE to all data first, and use a stratified split instead of a random one',
  ]}
  answer={2}>

**Correct: C**

When samples are created before the split, **a synthetic sample and its source can end up on different sides**, and the test set no longer has the real 0.5%. Split first and **change only the training set**, so that the test set shows how the model will do in production.

- **SMOTE on both sets**: Half of the test set would be failures, so precision and F1 would still look much better than in production.
- **Undersampling everything**: It creates no synthetic samples, but the share of failures in the test set is still changed, so the score does not match reality.
- **Stratified split afterwards**: It only keeps the proportions equal on both sides. Synthetic samples still reach the test set, and its share of failures is not the real 0.5%.

AWS documentation: [Preparing data with Data Wrangler in SageMaker Canvas](https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-data-prep.html)

</Quiz>

<Quiz
  qnum={12}
  total={20}
  question="A bank trains a loan approval model on 1,000 applications: 900 from the north, of which 450 were approved, and 100 from the south, of which 50 were approved. Tests before launch show that the error rate for southern applicants is three times that for northern applicants. Based on these numbers, which action should come first?"
  options={[
    'Collect more applications from the south',
    'Review the labels of the southern applications again',
    'Remove the region column and train the model again',
    'Oversample the approved applications',
  ]}
  answer={0}>

**Correct: A**

Both regions have an approval rate of 50%, so **DPL = 0.5 − 0.5 = 0**, and the labels favor neither side. **CI = (900 − 100) ÷ 1,000 = 0.8**, which means that there is too little data from the south for the model to learn from.

- **Reviewing the labels**: Both regions have the same approval rate, so nothing points to biased labels. This would come first if DPL were clearly different from 0.
- **Removing the region**: There would still be only 100 samples from the south, and columns such as postal code or branch would still reveal the region.
- **Oversampling approvals**: Approved and rejected applications are half and half, so the classes are balanced. What is missing is data from the south, not approvals.

AWS documentation: [Pre-training bias metrics](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html)

</Quiz>

<Quiz
  qnum={13}
  total={20}
  question="Every night a food delivery platform loads its orders into a data lake with an AWS Glue job, and the model is retrained the next day. The number of orders grows every month. One day last week, the source sent only half of the orders. The job still reported success, and the model was trained on incomplete data. The team wants loading to stop in such cases, without adjusting a threshold from time to time. Which approach fits best?"
  options={[
    'Add a dynamic rule of Glue Data Quality to the job',
    'Monitor the number of failed jobs with a CloudWatch alarm',
    'Add a rule with a fixed row count of Glue Data Quality to the job',
    'Create a data profile report with Glue DataBrew after the job',
  ]}
  answer={0}>

**Correct: A**

A **dynamic rule** in DQDL compares the current value with the **average of recent runs**, for example `RowCount > avg(last(10)) * 0.8`. The threshold rises with the number of orders, and a rule inside the ETL job can stop the job when it fails.

- **Alarm on failed jobs**: The job reported success that day, so this alarm would not go off.
- **Fixed row count**: It can stop the job, but the number of orders grows every month, so the threshold soon becomes too low and needs constant changes.
- **DataBrew profile**: The report shows the lower number, but by then the data is loaded, and someone has to read the report first.

AWS documentation: [AWS Glue Data Quality](https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html)

</Quiz>

<Quiz
  qnum={14}
  total={20}
  question="A chip factory has 500,000 photos of wafers and has trained a first model on 5,000 labeled ones. The inspectors can label at most 500 more photos per week. The team wants the model to improve as fast as possible with the same effort. Which photos should go to the inspectors every week?"
  options={[
    'Photos with the highest confidence score of the first model',
    'Photos taken during the most recent week',
    'Photos chosen at random from the whole collection',
    'Photos with the lowest confidence score of the first model',
  ]}
  answer={3}>

**Correct: D**

Labeling photos that the model already handles with confidence teaches it nothing new. Photos with the **lowest confidence** bring the most information per label. This is called **active learning**.

- **Highest confidence**: The model mostly gets these right already. Labeling them only confirms the answers and hardly helps.
- **Most recent photos**: The date says nothing about whether the model gets a photo wrong. New photos come first when production has changed and drift is suspected.
- **Random sample**: It is the right way to build a test set. For training, most of the photos would be easy ones the model already knows, so progress is slower.

AWS documentation: [Automated labeling and active learning (Ground Truth, closed to new customers)](https://docs.aws.amazon.com/sagemaker/latest/dg/sms-automated-labeling.html)

</Quiz>

<Quiz
  qnum={15}
  total={20}
  question="A legal department searches contracts with a customer-managed Bedrock knowledge base. With chunks of 1,500 tokens, one chunk mixes several clauses, and the wrong passage is often found. With 150 tokens, search became accurate, but answers often miss the exceptions in the second half of the same clause. The department does not want to pay for a foundation model just for chunking. Which chunking strategy should it use?"
  options={[
    'Fixed-size chunking with 800 tokens',
    'No chunking, with one chunk per file',
    'Semantic chunking',
    'Hierarchical chunking',
  ]}
  answer={3}>

**Correct: D**

**Hierarchical chunking** builds two levels. Search compares the **small chunks**, so it stays accurate, and the **larger chunk** around the match is returned, so the model sees the full clause including the exceptions.

- **800 tokens per chunk**: This is only a compromise. Search is less accurate than with small chunks, and longer clauses can still be cut.
- **No chunking**: A whole contract as one chunk mixes even more clauses, and search gets worse than before. It suits files that are short to begin with.
- **Semantic chunking**: It cuts where the meaning changes, but it uses a foundation model to decide, which adds the cost the department does not want.

AWS documentation: [How content chunking works for knowledge bases](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html)

</Quiz>

<Quiz
  qnum={16}
  total={20}
  question="The support knowledge base of a network equipment company holds the manuals of 40 routers, with almost the same chapters and wording. When a customer asks how to reset one model, the system often finds passages about another model. After login, the system knows which model the customer bought. Which change solves the problem best?"
  options={[
    'Add the model name as metadata and filter by it in every query',
    'Switch to an embedding model with more dimensions and rebuild the index',
    'Return more passages per query and let the model decide',
    'Name the model in the system prompt and ask for answers about it only',
  ]}
  answer={0}>

**Correct: A**

The manuals are so similar that their embeddings are very close, and similarity alone cannot tell them apart. With **metadata** for the model, the search is **filtered first**, and the other manuals are never compared.

- **More dimensions**: The text is almost the same, so even finer vectors stay close together, and wrong models would still be found.
- **More passages**: This brings back even more passages about other models, which confuses the model and costs more tokens.
- **System prompt**: The model can only answer from the passages it receives. If they are about another model, it answers wrongly or finds nothing.

AWS documentation: [Amazon Bedrock Knowledge Bases](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)

</Quiz>

<Quiz
  qnum={17}
  total={20}
  question="A research institute wants to store vectors for the abstracts of 40 million papers. Researchers run only about 100 queries per day, can wait a second for the answer, and only need to search by meaning. The budget is small, and nobody has time to manage a cluster. Which vector store fits best?"
  options={[
    'Amazon MemoryDB',
    'Aurora PostgreSQL with pgvector',
    'Amazon OpenSearch Service managed cluster',
    'Amazon S3 Vectors',
  ]}
  answer={3}>

**Correct: D**

**S3 Vectors** needs no servers, charges for storage and queries, and has the **lowest storage cost**, with answers in under a second. Many vectors and few queries are exactly what it is made for.

- **Amazon MemoryDB**: It keeps vectors in memory and answers extremely fast. Holding 40 million of them is expensive, and that speed is not needed.
- **Aurora with pgvector**: It fits best when vectors are queried together with relational data. That is not needed here, and database capacity would have to be kept ready.
- **OpenSearch Service**: It suits systems with many queries, low latency, or hybrid search. With 100 queries per day, its nodes would still run all day and need management.

AWS documentation: [Amazon S3 Vectors](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html), [Prerequisites for using a vector store](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html)

</Quiz>

<Quiz
  qnum={18}
  total={20}
  question="A search system uses an English-only embedding model and holds vectors with 1,536 dimensions for 800,000 passages. It now has to support questions in Chinese, so the company moves to a multilingual model that returns 1,024 dimensions. What has to be done so that both old and new documents can be found correctly?"
  options={[
    'Keep the old index and use the new model for documents added from now on',
    'Keep the old index and use the new model for the questions only',
    'Create a new index and process all documents again with the new model',
    'Create a new index and import the old vectors cut to 1,024 dimensions',
  ]}
  answer={2}>

**Correct: C**

Numbers from different models **cannot be compared**, and the dimension of an index must match the model. So a new index is needed, and **all documents must be processed again** with the new model, which is also used for the questions.

- **New documents only**: Vectors with 1,024 dimensions do not fit an index with 1,536, and questions from the new model could not find the old documents.
- **Questions only**: Questions and documents would come from different models with different dimensions and could not be compared.
- **Cutting the old vectors**: The dimension would match, but the numbers still come from the old model and share no meaning with the question vectors of the new one.

AWS documentation: [Prerequisites for using a vector store](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html)

</Quiz>

<Quiz
  qnum={19}
  total={20}
  question="The English support team of an online shop fine-tunes a model on 6,000 past questions and answers, and training finishes without errors. Testing shows two problems. Asked about the return period, the model sometimes says seven days and sometimes thirty. Some answers also contain the mobile numbers of real customers. Which two checks before training would best have prevented these problems? (Choose TWO)"
  options={[
    'Detect and remove personal data with Amazon Comprehend',
    'Confirm that every line is valid JSON',
    'Confirm that no record exceeds the token limit',
    'Translate all records into one language with Amazon Translate',
    'Find records with similar prompts but different answers',
  ]}
  answer={[0, 4]}>

**Correct: A, E**

A model repeats what the data teaches. If **the same question has different answers**, it learns both, and if **answers contain personal data**, it may repeat them word for word. Both have to be checked before training starts.

- **JSON format**: Broken lines would make the training job fail. This one finished without errors, so the problem is the content.
- **Token limit**: Records that are too long are rejected or cut. That has nothing to do with conflicting answers or personal data.
- **One language**: A single language does not make conflicting answers agree, and the mobile numbers would stay in the data.

AWS documentation: [Prepare your training data](https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html)

</Quiz>

<Quiz
  qnum={20}
  total={20}
  question="In a set of loan data, 12% of the applicants did not enter their annual income. Analysis shows that these applicants default twice as often as the others. Such applicants will keep coming, and the model has to score them too. The team uses logistic regression, which does not accept empty values. How should annual income be handled?"
  options={[
    'Remove the applicants without an income from the training set',
    'Fill in 0 for every income that is missing',
    'Add a column that marks missing values, and fill in the median of the training set',
    'Predict the income from columns such as job and age, and fill in the predicted value',
  ]}
  answer={2}>

**Correct: C**

Applicants without an income default more often, so **the missing value itself is a clue**. An extra column records whether it was missing, and the median fills the gap. The algorithm can use the record without losing that clue.

- **Removing applicants**: This drops the group with the most defaults, and the model would still have to score such applicants in production.
- **Filling in 0**: The model would treat them as people with no income at all, mix them with real low incomes, and learn a distorted relationship.
- **Predicted value**: The number looks reasonable, but the model can no longer see that the applicant left it empty, and the most important clue is lost.

AWS documentation: [Preparing data with Data Wrangler in SageMaker Canvas](https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-data-prep.html)

</Quiz>

---

👉 Next, read Domain 2: [the Domain 2 lessons](../domain-2/choose-approach.md)
