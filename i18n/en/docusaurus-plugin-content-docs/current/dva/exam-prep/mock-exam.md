---
sidebar_position: 2
title: DVA Full Mock Exam (65 questions)
---

# DVA-C03 Full Mock Exam (65 questions)

This is a full-length mock exam matching the real exam scale: 65 questions covering the four official domains, written from a developer point of view. Aim for 130 minutes (about 2 minutes per question) to simulate real pacing, and complete all questions before checking answers. Every question is original and mimics the DVA-C03 scenario style (scenario stem plus qualifiers, including multiple-response); none are real exam questions. Questions are arranged by the official domain weightings into sections, including several Choose TWO questions whose stems say "Choose TWO" so you select exactly two. Click Start above to begin the timer, answer every question, then hit Submit to see your score and a per-domain breakdown; after submitting, each question expands its explanation of why it is correct and why the others are wrong, and you can toggle Review wrong answers only.

<ExamMode time={130} pass={72} domains={[
  {name: 'Domain 1 Development with AWS Services', from: 1, to: 20},
  {name: 'Domain 2 Security', from: 21, to: 37},
  {name: 'Domain 3 Testing and Deployment', from: 38, to: 51},
  {name: 'Domain 4 Troubleshooting and Optimization', from: 52, to: 65},
]}>

## Part 1 · Development with AWS Services (Questions 1-20)

<Quiz
  qnum={1}
  total={65}
  question="A subscription platform processes charges with a Lambda function. Hundreds of partner stores send the requests to an SQS standard queue. Each store assigns its own chargeId values, and different stores may use the same value. The store programs send only one request for each charge, and they cannot be changed. The team recently found that the function occasionally receives the same message twice, which causes a duplicate charge. Which approach fits best?"
  options={[
    'Switch to an SQS FIFO queue, with content-based deduplication enabled on the queue',
    'Write the chargeId to DynamoDB with a conditional write, and charge only if it succeeds',
    'Switch to an SQS FIFO queue, with the chargeId as the MessageDeduplicationId',
    'Write the SQS messageId to DynamoDB with a conditional write, and charge only if it succeeds',
  ]}
  answer={3}>

**Correct: D**

The duplicates come from the **at-least-once delivery** of SQS standard queues: the same message can arrive twice, with the same messageId both times. With messageId as the **idempotency key** in a conditional write, the second write fails and the function does not charge again. In practice, also store a processing status to handle a failure between the write and the charge.

- **Content-based deduplication**: Every message to a FIFO queue must have a MessageGroupId. Content-based deduplication does not change that, and the store programs cannot be changed.
- **chargeId as the key**: Different stores may use the same value, so the charge of the second store would be treated as a duplicate and skipped. This key fits only if the values are unique across all stores.
- **FIFO queue with a deduplication ID**: A standard queue cannot be converted to a FIFO queue. The stores would have to send to a new queue and specify a MessageGroupId, but their programs cannot be changed.

AWS documentation: [DynamoDB condition expressions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html), [Using Lambda with Amazon SQS](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html)

</Quiz>

<Quiz
  qnum={2}
  total={65}
  question="A Java 21 Lambda function of a payment service mounts Amazon EFS, so SnapStart is not enabled. In a static initializer block, the function uses the current time in seconds as its node code. It builds each transaction number from the node code plus a running counter. When traffic rises suddenly, several execution environments start within the same second and produce the same transaction numbers. Which approach gets rid of the duplicate numbers?"
  options={[
    'Read the node code from an environment variable of the function version',
    'Generate the node code in a beforeCheckpoint runtime hook',
    'Generate the node code in an afterRestore runtime hook',
    'Generate the node code with SecureRandom in the static block',
  ]}
  answer={3}>

**Correct: D**

Without SnapStart, each execution environment **runs the initialization itself** when it starts. With a sufficiently long random value from `SecureRandom` in the static block, each environment gets a different node code, and the chance of a duplicate is negligible. **Runtime hooks** run only when SnapStart takes or restores a snapshot, so they have no effect in this function.

- **Environment variable**: All execution environments of one version read the same environment variable, so the numbers still collide.
- **beforeCheckpoint hook**: This hook runs before SnapStart takes a snapshot. No snapshot is taken for this function, so the code in the hook never runs.
- **afterRestore hook**: This hook runs only after SnapStart restores a snapshot. SnapStart is not enabled here, so the hook never runs and no node code is generated.

AWS documentation: [Understanding the Lambda execution environment lifecycle](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html), [Runtime hooks for Lambda SnapStart](https://docs.aws.amazon.com/lambda/latest/dg/snapstart-runtime-hooks.html)

</Quiz>

<Quiz
  qnum={3}
  total={65}
  question="The frontend of a booking website and its API Gateway REST API are on different domains. The API is protected by a Cognito user pool authorizer and uses Lambda proxy integration in the backend. After users sign in, all calls work. After a token expires, however, the browser reports only a CORS error, and the frontend code cannot read the 401 status and cannot send the user back to the sign-in page. Which approach solves this problem?"
  options={[
    'Set mode to no-cors in the frontend fetch calls, and keep the headers',
    'Add the Access-Control-Allow-Origin header to the DEFAULT_4XX gateway response',
    'Add the Access-Control-Allow-Origin header to the responses of the Lambda function',
    'Add the Access-Control-Allow-Headers header to the response of the OPTIONS method',
  ]}
  answer={1}>

**Correct: B**

When the authorizer rejects a request, API Gateway itself creates the response, which is called a **gateway response**. By default it has no CORS headers, so the browser does not let the code read the status. After `Access-Control-Allow-Origin` is added to **DEFAULT_4XX**, the frontend can read the 401.

- **no-cors mode**: This mode returns only an opaque response. The code cannot read the 401 and cannot send the Authorization header.
- **Header from the function**: Calls after sign-in work, so the function already returns this header. When the token has expired, the authorizer rejects the request and the function never runs.
- **OPTIONS response**: Calls with a token succeed after sign-in, so the preflight request already passes. The header is missing from the 401 response itself.

AWS documentation: [Gateway response types for API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html), [CORS for REST APIs in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-cors.html)

</Quiz>

<Quiz
  qnum={4}
  total={65}
  question="A food service platform is designing a new orders table with storeId as the partition key and orderId as the sort key. Each store has tens of thousands of past orders, with no more than 2 GB of data in total. A tablet in each store lists the orders of that store whose status is PENDING, usually fewer than 20. After the kitchen updates a status, the next query must reflect it immediately. Queries must also not consume capacity for reading past orders. Which design fits best?"
  options={[
    'Query the table by storeId, and filter on status with a FilterExpression',
    'Create a GSI with storeId as the partition key and status as the sort key',
    'Create an LSI with storeId as the partition key and status as the sort key',
    'Create a GSI with status as the partition key and storeId as the sort key',
  ]}
  answer={2}>

**Correct: C**

An **LSI** shares the partition key of the table, can use a different sort key, and supports **strongly consistent reads**, so the next query after an update returns the new status. It can be defined only when the table is created and allows at most 10 GB of data per partition key value. This new table meets both conditions.

- **FilterExpression**: The filter is applied after the read, so each query still reads all past orders of the store and consumes capacity for them.
- **GSI with storeId as the partition key**: A GSI supports only eventually consistent reads, so the next query after an update might still return the old status.
- **GSI with status as the partition key**: It allows only eventually consistent reads, so an update is not guaranteed to appear immediately. Status also has few distinct values, so many orders share the same partition key value.

AWS documentation: [Local secondary indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LSI.html), [DynamoDB read consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html)

</Quiz>

<Quiz
  qnum={5}
  total={65}
  question="The website of an insurance company shows the rates of 4,000 plans. The rates are stored in Aurora, and only the website's own back-office service writes them. Many rates never change again after an update. Reading one rate directly from Aurora takes about 2 seconds, but every read on the website must finish within 50 milliseconds, and an updated rate must be shown immediately. The team has already loaded all rates into ElastiCache for Valkey, which still has free memory. Which caching strategy fits best?"
  options={[
    'Write data to the cache on each database write, with a TTL on each key',
    'Write data to the cache on each database write, without any TTL',
    'Load data into the cache on a read miss, without any TTL',
    'Load data into the cache on a read miss, with a TTL on each key',
  ]}
  answer={1}>

**Correct: B**

The website's own service writes the rates, so **write-through** fits: it updates the cache together with each write to Aurora, and the next read returns the new rate. All rates are already in the cache and memory is sufficient. Without a **TTL**, no rate expires from the cache, so every read finds its data there.

- **Write-through with a TTL**: A rate that no longer changes is not written to the cache again. It disappears when its TTL expires, and the next read waits about 2 seconds for Aurora, which exceeds 50 milliseconds.
- **Read miss without a TTL**: This strategy does not update the cache when a rate changes. Without an expiry, the old rate stays in the cache.
- **Read miss with a TTL**: This strategy does not update the cache when a rate changes, so the old rate stays until the TTL expires. The first read after that also waits about 2 seconds for Aurora.

AWS documentation: [Caching strategies for ElastiCache](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)

</Quiz>

<Quiz
  qnum={6}
  total={65}
  question="A logistics company sends parcel statuses to an SQS FIFO queue, and a Lambda function processes them. The MessageGroupId is the code of the sending merchant. There are about 8,000 merchants, and all statuses of the same merchant must be processed in order. At peak times, the upstream system often receives throttling errors from SendMessage and falls behind even with retries. The queue has no backlog, and the function shows no throttling. Which approach solves this problem best?"
  options={[
    'Use the parcel number as the MessageDeduplicationId',
    'Use the parcel number as the MessageGroupId',
    'Enable high throughput mode for the queue',
    'Set a higher reserved concurrency for the function',
  ]}
  answer={2}>

**Correct: C**

The sender is throttled, because the API call quota of a FIFO queue applies to **the entire queue** by default. In **high throughput mode**, the quota applies per message group. The messages of about 8,000 merchants can be spread out, and the order for each merchant stays the same.

- **Parcel number as the deduplication ID**: Later statuses of the same parcel within 5 minutes would be treated as duplicates and not delivered, and the upstream system would still make the same number of SendMessage calls.
- **Parcel number as the group ID**: The quota applies to the entire queue, so different groups do not allow more calls. Statuses of different parcels of the same merchant would also lose their order.
- **Higher reserved concurrency**: The function shows no throttling and the queue has no backlog, so the processing side has enough capacity. The sender is the one that is throttled.

AWS documentation: [High throughput for FIFO queues in Amazon SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/high-throughput-fifo.html), [Amazon SQS message quotas](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html)

</Quiz>

<Quiz
  qnum={7}
  total={65}
  question="A backend team develops services with Kiro. In every new chat, members must explain the project rules again, such as the error response format, the test framework, and the packages that are not allowed. When someone forgets a rule, the generated code is inconsistent. The team wants to store the rules in Git together with the code and have every later chat and task use them. Which approach fits best?"
  options={[
    'Add an agent hook that is triggered when a file is saved',
    'Add an MCP server that connects to the internal document library',
    'Add steering files to the .kiro directory of the project',
    'Create a spec for each feature before generating the code',
  ]}
  answer={2}>

**Correct: C**

**Steering files** are Markdown files in the project that Kiro loads in every interaction by default, so they suit rules that apply to the whole project. They are versioned together with the code, so all members use the same rules. The generated code still needs human review.

- **Hook on file save**: It runs only after the code has been generated and saved, so it does not supply the rules when a chat starts.
- **MCP server**: It gives Kiro access to external tools and data. The rules would stay in the document library, but they must be stored in Git together with the code.
- **Spec for each feature**: A spec describes the requirements, design, and tasks of one feature. The rules would have to be repeated in each spec, and other chats would not use them.

AWS documentation: [Kiro documentation](https://kiro.dev/docs/)

</Quiz>

<Quiz
  qnum={8}
  total={65}
  question="A Lambda function of an insurance company has two triggers: real-time queries from a mobile app through API Gateway, and supplementary documents from an SQS standard queue. Only the document flow connects to a legacy host. The host can handle at most 20 connections, and each execution uses one. A flood of documents once crashed the host. The team wants to limit the document flow to 20 concurrent executions, but the app queries must not be throttled as a result. Which setting fits best?"
  options={[
    'Set the reserved concurrency of the Lambda function to 20',
    'Set the batch size of the SQS event source mapping to 20',
    'Set the provisioned concurrency of the Lambda function alias to 20',
    'Set the maximum concurrency of the SQS event source mapping to 20',
  ]}
  answer={3}>

**Correct: D**

The **maximum concurrency of the event source mapping** limits only the concurrent executions that this SQS source can invoke and does not affect other triggers. Messages above the limit wait in the queue, and the app queries can still use the remaining concurrency of the account.

- **Reserved concurrency**: It limits the whole function. App queries and documents would share the 20 executions, so queries would be throttled during a flood of documents.
- **Batch size**: It sets how many messages each invocation receives. It does not limit how many executions connect to the legacy host at the same time.
- **Provisioned concurrency**: It initializes 20 execution environments in advance but is not a limit. Above that number Lambda starts more environments, so there can still be more than 20 connections.

AWS documentation: [Using Lambda with Amazon SQS](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html), [Configuring reserved concurrency for a function](https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html)

</Quiz>

<Quiz
  qnum={9}
  total={65}
  question="The Node.js quote function of a brokerage firm has a fixed setting of 300 provisioned concurrency on its prod alias. On trading days, traffic jumps from almost zero to about 300 concurrent executions within a minute after the market opens at 09:00, and it falls below 20 after 10:00. The team wants to reduce idle provisioned concurrency, but the first requests at 09:00 must still not hit a cold start. Which approach fits best?"
  options={[
    'Replace provisioned concurrency with the same amount of reserved concurrency',
    'Adjust provisioned concurrency with Application Auto Scaling scheduled actions',
    'Adjust provisioned concurrency with Application Auto Scaling target tracking',
    'Replace provisioned concurrency with SnapStart enabled on the function',
  ]}
  answer={1}>

**Correct: B**

The peak time is fixed, so **scheduled actions** can raise the provisioned concurrency before 09:00, which gives the environments time to initialize, and lower it after 10:00. When a peak is predictable and arrives suddenly, **capacity must be ready before the traffic**.

- **Reserved concurrency**: It only sets concurrency aside and does not initialize environments in advance, so the first requests at 09:00 would still hit cold starts.
- **Target tracking**: It scales out only after utilization has been high for some time. Traffic reaches about 300 within a minute, so the first requests would still hit cold starts.
- **SnapStart**: This function is written in Node.js, while SnapStart supports Java, Python, and .NET.

AWS documentation: [Configuring provisioned concurrency for a function](https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html)

</Quiz>

<Quiz
  qnum={10}
  total={65}
  question="A recruitment website lets applicants upload resumes from the browser directly to S3, and the files do not pass through the backend. The backend issues the upload authorization and does not know the file size at that time. After launch, someone uploaded a 3 GB video file. The team wants S3 itself to reject uploads larger than 5 MB. Applicants can modify the frontend code, so the team cannot rely on frontend checks. Which type of upload authorization fits best?"
  options={[
    'A presigned PUT URL that the backend signs',
    'Temporary credentials from a Cognito identity pool',
    'A presigned POST that the backend signs',
    'A CloudFront signed URL that the backend signs',
  ]}
  answer={2}>

**Correct: C**

The policy of a **presigned POST** can include a `content-length-range` condition. S3 checks the file size when it receives the upload and rejects anything larger than 5 MB. The limit is part of the **policy that the backend signs**, so users cannot relax it by changing the frontend code.

- **Presigned PUT URL**: It authorizes an upload to a specific key, but it has no condition for a range of file sizes. The size is not known when the URL is signed, so an exact length cannot be signed either, and a 3 GB file is still accepted.
- **Cognito temporary credentials**: Their permissions come from an IAM role, and IAM policies have no condition key that limits the size of an uploaded object.
- **CloudFront signed URL**: Its policy can restrict the time period and the source IP address, but it has no condition for the file size, so it does not stop uploads larger than 5 MB.

AWS documentation: [Working with presigned URLs in Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)

</Quiz>

<Quiz
  qnum={11}
  total={65}
  question="A ticketing platform uses TransactWriteItems to reduce the remaining tickets of a show and write the order together. The condition is that the remaining tickets are greater than or equal to the number purchased. The code does not read the remaining tickets first, and it must not change the number that the customer chose. When sales open for popular shows, the code receives a TransactionCanceledException. The reason is sometimes TransactionConflict and sometimes ConditionalCheckFailed. Every order for which enough tickets are left must go through, and customers must learn quickly when there are not enough tickets. How should the code handle this?"
  options={[
    'On both a conflict and a failed condition, report a failure and do not resend the transaction',
    'On a conflict, resend after a backoff; on a failed condition, read again, recalculate, and send',
    'On both a conflict and a failed condition, resend the same transaction after a backoff',
    'On a conflict, resend after a backoff; on a failed condition, report a failure and do not resend',
  ]}
  answer={3}>

**Correct: D**

**TransactionConflict** means that another transaction is working on the same item while there may still be enough tickets, so a resend after a backoff can succeed. Here, **ConditionalCheckFailed** means that not enough tickets are left. A resend does not change that, so the customer should be told immediately. Whether a failed condition is worth a retry depends on whether it checks a data version or a business rule.

- **Failure for both**: A conflict does not mean that the tickets are sold out. If the code only reports a failure, orders for which enough tickets are left do not go through.
- **Reading again on a failed condition**: When not enough tickets are left, another read does not add any. The code must not change the number, so there is nothing to recalculate. This fits when the condition checks a data version.
- **Same transaction for both**: When not enough tickets are left, the same transaction still fails the condition, and resending only makes the customer wait longer for the result.

AWS documentation: [How DynamoDB transactions work](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html), [DynamoDB condition expressions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html)

</Quiz>

<Quiz
  qnum={12}
  total={65}
  question="The click collection service of a media website writes records to Kinesis Data Streams with PutRecords, 500 per call. At peak times, the downstream count is about 2% lower than the number of records sent. However, the service logs show no exceptions, and every call returns HTTP 200. The consumers show no errors and are not falling behind. Which approach prevents missing records?"
  options={[
    'Raise the maximum retry attempts of the SDK, with exponential backoff and jitter',
    'Check the ErrorCode of each record in the response, and resend the failed records',
    'Extend the retention period of the stream, and have the consumers read it again from the start',
    'Register the consumers for enhanced fan-out, and raise the parallelization factor',
  ]}
  answer={1}>

**Correct: B**

PutRecords processes the records individually. When some of them fail, for example because of **throttling**, the call as a whole still returns HTTP 200. The code must check **`FailedRecordCount`** and the `ErrorCode` of each result, and resend only the failed records with a backoff. If failures are frequent at peak times, also add shards or spread the partition keys.

- **More SDK retries**: The SDK retries only failed requests. Here every call returns HTTP 200, so the SDK treats it as a success and does not retry.
- **Longer retention and a second read**: The missing records were never written to the stream, so a longer retention period and a second read cannot find them.
- **Enhanced fan-out**: These settings speed up reading and processing. The consumers show no errors and are not falling behind, so the problem is on the write side.

AWS documentation: [Adding multiple records with PutRecords](https://docs.aws.amazon.com/kinesis/latest/dev/kinesis-using-sdk-java-add-data-to-stream.html), [Retry behavior of AWS SDKs](https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html)

</Quiz>

<Quiz
  qnum={13}
  total={65}
  question="The shipping rules of an e-commerce company are a JSON file of about 60 KB that contains no secrets and is shared by 6 Lambda functions. The operations team updates the rules once a week. The functions must use an update within a few minutes, without a redeployment and without any change to the function configuration. Each execution environment caches the rules for a few minutes. Where should the rules be stored?"
  options={[
    'In environment variables of each Lambda function',
    'In an object in an Amazon S3 bucket',
    'In a Lambda layer that the functions share',
    'In an advanced parameter in Parameter Store',
  ]}
  answer={1}>

**Correct: B**

To choose the place for a configuration file, first look at the **file size** and **how it is updated**. An S3 object can hold 60 KB. After the operations team overwrites the object, the functions read the new content when their cache expires, without a redeployment. If validation and gradual rollout are also needed, AWS AppConfig can manage the file.

- **Lambda environment variables**: All environment variables of a function together can hold at most 4 KB, which is too small, and each update would change the function configuration.
- **Lambda layer**: Each update needs a new layer version and a configuration change in all 6 functions to reference it, and configuration changes are not allowed.
- **Parameter Store advanced parameter**: An advanced parameter can hold at most 8 KB, which is too small for rules of about 60 KB.

AWS documentation: [Managing parameter tiers in Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html), [Lambda environment variables](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html)

</Quiz>

<Quiz
  qnum={14}
  total={65}
  question="A developer writes an environment setup tool with the AWS SDK and has two problems. First, a bucket contains 12,000 objects, but ListObjectsV2 returns only 1,000. Second, the tool writes to a new table immediately after it calls CreateTable and often receives a ResourceNotFoundException, but a write a few seconds later succeeds. Which two changes solve these problems? (Choose TWO)"
  options={[
    'Set the billing mode of CreateTable to on-demand',
    'Read the results of ListObjectsV2 with an SDK paginator',
    'Change the SDK retry mode from standard to adaptive',
    'Wait for the table with an SDK waiter after CreateTable',
    'Set the MaxKeys parameter of ListObjectsV2 to 12,000',
  ]}
  answer={[1, 3]}>

**Correct: B, D**

ListObjectsV2 returns at most 1,000 objects per request. A **paginator** uses the continuation token to read the following pages automatically, 12 pages in total here. CreateTable is an asynchronous operation, and the table accepts writes only after it becomes `ACTIVE`. A **waiter** checks the status at intervals until the table is ready.

- **On-demand mode**: The billing mode does not change how a table is created. The table is still in the `CREATING` state at first, so an immediate write still fails.
- **Adaptive retry mode**: Retry modes handle throttling and transient errors. ResourceNotFoundException is a client error that the SDK does not retry automatically.
- **Higher MaxKeys**: MaxKeys can only reduce the page size. With a value of 12,000, a request still returns at most 1,000 objects.

AWS documentation: [ListObjectsV2 API](https://docs.aws.amazon.com/AmazonS3/latest/API/API_ListObjectsV2.html), [Basic operations on DynamoDB tables](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.Basics.html)

</Quiz>

<Quiz
  qnum={15}
  total={65}
  question="A customer service team wants to show replies generated by Amazon Bedrock in a web chat. A longer reply takes 15 seconds to generate completely, and users must see the text appear while it is being generated. Every quarter, the team evaluates models from different providers. To switch models, the team wants to change only the model ID and not the code that handles requests and responses. Which API should the backend call?"
  options={[
    'InvokeModelWithResponseStream',
    'Converse',
    'ConverseStream',
    'InvokeModel',
  ]}
  answer={2}>

**Correct: C**

The **Converse APIs** use a consistent request and response format for all models that support messages, so a model switch needs only a new model ID. Of these APIs, **ConverseStream** returns the content in parts while it is being generated, so users do not wait 15 seconds to see text.

- **InvokeModelWithResponseStream**: It returns the content in parts, but each model defines its own request and response format, so a change of provider requires code changes.
- **Converse**: The format is consistent, so a model switch needs no code change. However, it returns the reply only when it is complete, so users would see no text for 15 seconds.
- **InvokeModel**: It returns the reply only when it is complete, and each model defines its own request and response format, so it meets neither requirement.

AWS documentation: [Using the Converse API](https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference-call.html), [ConverseStream API](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStream.html)

</Quiz>

<Quiz
  qnum={16}
  total={65}
  question="After users of a video platform upload videos to S3, three services for transcoding, subtitles, and moderation must all be notified, and more services will be added later. Last month the subtitle service had a bug. It produced wrong subtitles but reported success, and the original events could no longer be obtained afterward. The team requires that, after a bug is fixed, the upload events of the past 7 days can be sent again, and only to the affected service. Which approach fits best?"
  options={[
    'Send S3 events to one SQS queue, with every service polling that queue',
    'Send S3 events to EventBridge, with an archive and one rule per service',
    'Send S3 events to a Lambda function, with calls to each service in turn',
    'Send S3 events to an SNS standard topic, with one SQS queue subscribed per service',
  ]}
  answer={1}>

**Correct: B**

An EventBridge **archive** keeps the events that it receives. A later **replay** can cover a chosen time range and go only to selected rules, so the events can be sent again to the subtitle service alone. A new service later needs only one more rule, with no change to the existing services.

- **One shared SQS queue**: Each message is processed by only one of the services, so the three services are not all notified.
- **Calls from a Lambda function**: The event is not kept after the function succeeds, so the past 7 days cannot be sent again. Each new service also requires a change to the function.
- **SNS standard topic with SQS queues**: After the subtitle service reports success, the message is deleted from its queue, and a standard topic does not keep events, so the past 7 days cannot be sent again.

AWS documentation: [Using EventBridge with Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventBridge.html), [Encrypting EventBridge archives](https://docs.aws.amazon.com/eventbridge/latest/userguide/encryption-archives.html)

</Quiz>

<Quiz
  qnum={17}
  total={65}
  question="An online game stores player sessions in DynamoDB, and each item has an expiration time. Expired items must be deleted automatically. A delay of one or two days is acceptable, but the deletions must not consume write capacity of the table. When a player signs out, the application also deletes the item itself. For both kinds of deletion, a Lambda function must archive the item in full to S3. New and updated items should not invoke the function. Which two settings together meet the requirements? (Choose TWO)"
  options={[
    'Filter the event source mapping for all records whose eventName is REMOVE',
    'Enable TTL on the expiration attribute, with the stream view type OLD_IMAGE',
    'Filter the event source mapping for records whose userIdentity is the DynamoDB service',
    'Invoke another function on an EventBridge schedule to query and delete expired items',
    'Enable TTL on the expiration attribute, with the stream view type NEW_IMAGE',
  ]}
  answer={[0, 1]}>

**Correct: A, B**

**TTL** deletes expired items without consuming write capacity, and the stream view type `OLD_IMAGE` records the full content of the item from before the deletion. In DynamoDB Streams, TTL deletions and deletions by the application both have the `eventName` `REMOVE`. An **event filter** that matches this value invokes the function for both kinds of deletion, but not for new or updated items.

- **Filter for userIdentity**: Only records of TTL deletions carry this identity. Items that the application deletes at sign-out would be filtered out and not archived.
- **Scheduled deletion**: The function deletes items with DeleteItem, which consumes write capacity of the table, and that is not allowed.
- **NEW_IMAGE**: There is no new content after a deletion. The record does not have the other attributes of the item, so it cannot be archived in full.

AWS documentation: [Time to Live (TTL) in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html), [Lambda event filtering](https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html)

</Quiz>

<Quiz
  qnum={18}
  total={65}
  question="An investment advisory firm in Taipei uses AWS SAM to deploy a Lambda function that summarizes the closing data of the previous US trading day. The template uses the Schedule event type, which creates an EventBridge scheduled rule to trigger the function. The US stock market is open from Monday to Friday. The function must run at 7:30 a.m. Taipei time (UTC+8) on the day after each trading day, which is Tuesday to Saturday, and it must not run on other days. Which cron expression is correct?"
  options={[
    'cron(30 23 ? * MON-FRI *)',
    'cron(30 23 ? * SUN-THU *)',
    'cron(30 7 ? * MON-FRI *)',
    'cron(30 15 ? * MON-FRI *)',
  ]}
  answer={0}>

**Correct: A**

EventBridge scheduled rules evaluate cron expressions in **UTC**. 7:30 a.m. in Taipei minus 8 hours is 23:30 on the previous day, so Tuesday to Saturday in Taipei becomes **Monday to Friday** at 23:30 UTC. To write a schedule in local time instead, use EventBridge Scheduler, which has a time zone setting.

- **SUN-THU at 23:30**: The time is converted correctly, but the day of the week is moved back one day too many. The function runs at 7:30 a.m. Taipei time from Monday to Friday, so there is no new closing data on Monday, and the run on Saturday is missing.
- **MON-FRI at 7:30**: The rule reads 7:30 as UTC, so the function runs at 3:30 p.m. Taipei time from Monday to Friday.
- **MON-FRI at 15:30**: This adds the 8 hours instead of subtracting them. 15:30 UTC is 11:30 p.m. in Taipei.

AWS documentation: [Creating a scheduled rule in Amazon EventBridge](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-scheduled-rule-pattern.html), [Schedule types in EventBridge Scheduler](https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html)

</Quiz>

<Quiz
  qnum={19}
  total={65}
  question="An online cosmetics store enabled caching with a TTL of 300 seconds on the production stage of its REST API, and the backend load of the product catalog, GET /products, dropped sharply. Since the release, some customers who open their shopping cart, GET /cart, see the items of other customers. The team requires that the cart always shows the customer's own current content and that the backend load of the catalog stays as it is now. Which approach fits best?"
  options={[
    'Call FlushStageCache to clear the cache whenever the content of a cart changes',
    'Change the cache TTL of the whole production stage to 0 seconds in the stage settings',
    'Add the Authorization header to the cache key of the GET /cart method',
    'Override the stage settings for the GET /cart method and turn off its cache',
  ]}
  answer={3}>

**Correct: D**

The cache settings of a stage can be **overridden for a single method**. With caching turned off for `GET /cart`, every request goes to the backend and returns the current cart of that customer. `GET /products` keeps using the stage cache, so its backend load does not change.

- **Flushing the stage cache**: It clears the cache of the whole stage, so the catalog must be read from the backend again and its load rises. Between two flushes, customers can still receive the cart of another customer.
- **Stage TTL of 0**: A TTL of 0 turns off caching for the whole stage, so every catalog request goes to the backend again.
- **Authorization in the cache key**: Each customer gets a separate cache entry, but the cart can still be up to 300 seconds old, which fails the requirement to show current content.

AWS documentation: [Enabling API caching to enhance responsiveness](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html)

</Quiz>

<Quiz
  qnum={20}
  total={65}
  question="A second-hand book platform uses DynamoDB Streams to trigger a Lambda function that copies book data to OpenSearch Service. The developer writes the NewImage from the event directly to the index as the document. As a result, the title and the price are each wrapped in an extra layer with a type code (S and N), and the price value is a string, so results cannot be sorted by number. The documents in the index must be plain JSON, with the price as a number. How should the developer change the solution?"
  options={[
    'Switch the code that writes to the table to the Document Client of the SDK',
    'Set the price field to a numeric type in the mapping of the OpenSearch index',
    'Decode the content of NewImage from Base64 before the function writes it',
    'Convert NewImage with the unmarshall utility of the SDK before the function writes it',
  ]}
  answer={3}>

**Correct: D**

Items in a stream event use the **DynamoDB JSON** format. Every value is wrapped in a type descriptor, and numbers are represented as strings. The SDKs include **deserialization utilities**, such as `unmarshall` in JavaScript and `TypeDeserializer` in Python, that convert an item to a plain data structure and restore numeric types.

- **Document Client**: It simplifies the format only when an application reads or writes the table. The stream event that reaches the function is still DynamoDB JSON.
- **Index mapping**: The price in the document is still an object with a type code, so it cannot be stored in a numeric field, and the extra layer around the title remains.
- **Base64 decoding**: The title and price in the stream event are not Base64 encoded. The field that needs this decoding is the data field of a Kinesis event.

AWS documentation: [Using AWS Lambda with Amazon DynamoDB Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html), [Data types in Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.NamingRulesDataTypes.html)

</Quiz>

## Part 2 · Security (Questions 21-37)

<Quiz
  qnum={21}
  total={65}
  question="A gym chain is moving 8,000 members from its self-built sign-in system to an Amazon Cognito user pool. The old system stores passwords as bcrypt hashes, and its data can be exported. Because the lease of the data center ends, the old system will be shut down permanently on the day before the new app goes live. After the launch, members must be able to sign in to the new app directly with their existing user name and password, without a reset. Which approach should the team use?"
  options={[
    'Export members and password hashes to a CSV file, and load it with an import job',
    'Create the members in batches with AdminCreateUser and send them temporary passwords',
    'Register the old system as a SAML identity provider of the user pool',
    'Configure a user migration Lambda trigger that calls the API of the old system',
  ]}
  answer={0}>

**Correct: A**

An import job of a user pool can load **password hashes** from the CSV file, in bcrypt, scrypt, Argon2id, or PBKDF2-SHA256. All members are created before the launch and then sign in with their existing passwords, without the old system.

- **Temporary passwords**: Members receive a new temporary password and must set another one at the first sign-in, so they cannot keep their existing password.
- **SAML identity provider**: The old system is shut down before the launch, so nothing can authenticate the members and issue SAML assertions when they sign in.
- **User migration trigger**: It checks the password against the old system when a member signs in for the first time, but that system is shut down before the launch. This fits when both systems run in parallel for some time.

AWS documentation: [Importing users from a CSV file](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-using-import-tool.html), [Migrate user Lambda trigger](https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-lambda-migrate-user.html)

</Quiz>

<Quiz
  qnum={22}
  total={65}
  question="Each of the 30 field workers of a surveying company has an IAM user and runs the AWS CLI as this user every day to upload site photos to the same S3 bucket. Workers may read and write only their own prefix. For example, all photos of the IAM user lin.yu are stored under lin.yu/. The team wants to maintain a single permissions policy that is attached to the IAM group of the field workers. Which policy variable should the policy use at the prefix position in Resource?"
  options={[
    '${aws:userid}',
    '${cognito-identity.amazonaws.com:aud}',
    '${cognito-identity.amazonaws.com:sub}',
    '${aws:username}',
  ]}
  answer={3}>

**Correct: D**

When a request comes from an IAM user, the value of **`aws:username`** is the name of that user. With a **policy variable** in `Resource`, AWS inserts the value of the caller on every request, so one group policy limits each worker to their own prefix.

- **aws:userid**: For an IAM user, its value is the unique ID that AWS generates (it starts with AIDA), not the user name.
- **cognito-identity.amazonaws.com:aud**: Its value is the ID of a Cognito identity pool. The workers do not use an identity pool, so the request does not contain this value.
- **cognito-identity.amazonaws.com:sub**: This value exists only with credentials that a Cognito identity pool issues. The workers call S3 as IAM users, so the request has no such value and the policy matches no prefix.

AWS documentation: [IAM policy elements: Variables and tags](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_variables.html), [IAM identifiers](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html)

</Quiz>

<Quiz
  qnum={23}
  total={65}
  question="The claims service of an insurance company writes events to a Kinesis data stream. Three services read them separately: notification, analytics, and underwriting. All three services need the complete event, including the national ID number field. Auditors require that the data stored in the stream is encrypted and that the company manages the key itself and can disable it if necessary. The code of the writer and the readers cannot be changed. Which approach meets these requirements?"
  options={[
    'Turn on stream encryption with a customer managed key, and allow all three services to decrypt',
    'Turn on stream encryption with a customer managed key, and allow only underwriting to decrypt',
    'Encrypt the field with a KMS key before writing, and allow only underwriting to decrypt',
    'Register a separate enhanced fan-out consumer on the stream for each of the three services',
  ]}
  answer={0}>

**Correct: A**

The requirement is **encryption at rest** with a key that the company manages. No field has to be hidden from any reader, so **server-side encryption** of the stream is enough. Kinesis encrypts records before it stores them and decrypts them when they are read, so the code stays the same; the three readers need `kms:Decrypt`, and the claims service that writes needs `kms:GenerateDataKey`.

- **Stream encryption for underwriting only**: Without decrypt permission, a service cannot read any record from the encrypted stream, so notification and analytics would receive no events.
- **Encrypting the field before writing**: The code of the writer and the readers would have to change, and notification and analytics could not read the national ID number.
- **Enhanced fan-out**: It gives each consumer dedicated read throughput, but it does not encrypt the data stored in the stream.

AWS documentation: [Getting started with server-side encryption in Kinesis Data Streams](https://docs.aws.amazon.com/streams/latest/dev/getting-started-with-sse.html)

</Quiz>

<Quiz
  qnum={24}
  total={65}
  question="The Lambda function of an expense tracking app connects to Amazon RDS for PostgreSQL. The database password is currently kept in an environment variable that is encrypted with KMS. A new security policy states that no database password may be stored anywhere, not even in a managed secrets service, and that the credential used to sign in to the database must expire within 1 hour. Which approach complies with the new policy?"
  options={[
    'Store the password in Secrets Manager with automatic rotation, and read it from the function',
    'Enable IAM database authentication, and generate a sign-in token with the execution role',
    'Store the password as a SecureString in Parameter Store, and read it from the function',
    'Connect through RDS Proxy, and let the proxy read the password from Secrets Manager',
  ]}
  answer={1}>

**Correct: B**

With **IAM database authentication** enabled, the function uses its execution role to generate a sign-in token and connects with the token instead of a password. A token is valid for **15 minutes** and must then be generated again, so no database password has to be stored anywhere.

- **Secrets Manager with rotation**: The password is still stored in a managed secrets service, which the new policy forbids. Automatic rotation can also run no more often than every 4 hours, so the password does not expire within 1 hour.
- **SecureString parameter**: The password is still stored in Parameter Store in encrypted form, and it does not expire on its own.
- **RDS Proxy with Secrets Manager**: The function no longer handles the password, but the password is still stored in Secrets Manager, which violates the new policy.

AWS documentation: [IAM database authentication for MariaDB, MySQL, and PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html)

</Quiz>

<Quiz
  qnum={25}
  total={65}
  question="The Lambda function of a finance system calls two S3 APIs: ListObjectsV2 to list the objects in the bucket fin-reports, and GetObject to read an object whose key is already known. The execution role has a single statement that allows s3:ListBucket and s3:GetObject, with arn:aws:s3:::fin-reports/* as the Resource. The function and the bucket are in the same account, objects are encrypted with SSE-S3, the bucket has no bucket policy, and the account has no other restrictions. What is the result of the two API calls?"
  options={[
    'Listing succeeds, and reading succeeds',
    'Listing succeeds, and reading is denied',
    'Listing is denied, and reading succeeds',
    'Listing is denied, and reading is denied',
  ]}
  answer={2}>

**Correct: C**

`s3:ListBucket` is a **bucket-level** action, so its `Resource` must be `arn:aws:s3:::fin-reports`. `s3:GetObject` is an **object-level** action and uses `arn:aws:s3:::fin-reports/*`. This statement contains only the object ARN, so listing is denied and reading succeeds. To keep least privilege, use two statements, each with the matching ARN.

- **Both succeed**: `fin-reports/*` matches only objects and not the bucket itself, so the request to list objects is not allowed.
- **Only listing succeeds**: This is the result when `Resource` contains only the bucket ARN, but this statement contains the object ARN.
- **Both are denied**: The resource of `s3:GetObject` is the object, and an object with a known key matches `fin-reports/*`, so it can be read.

AWS documentation: [Amazon S3 resources and ARN format](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-arn-format.html), [Identity-based policy examples for Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-policies-s3.html)

</Quiz>

<Quiz
  qnum={26}
  total={65}
  question="A document management system runs on EC2 instances. The application uses an AWS SDK version that was released in 2018 and lets the SDK get the credentials of the instance role. After the security team set the instance metadata service to require IMDSv2, the application was restarted and now reports that it cannot find any credentials. On the same instance, the developer calls GetCallerIdentity with a current version of the AWS CLI, and it returns the correct role. The setting of the security team cannot be reverted. What should the developer do next?"
  options={[
    'Disassociate the instance profile, assign it to the instances again, and restart the application',
    'Raise the response hop limit of the instance metadata service to 2, and restart the application',
    'Upgrade the AWS SDK that the application uses to the latest major version, and restart the application',
    'Clear the access keys from environment variables and the shared credentials file, and restart the application',
  ]}
  answer={2}>

**Correct: C**

**IMDSv2** requires a session token first, and the role credentials are then read with that token. An SDK from 2018 sends only IMDSv1 requests without a token, which are rejected, so it finds no credentials. After an upgrade to an **SDK version** that supports IMDSv2, the SDK gets the token automatically, and no change to the role or its permissions is needed.

- **Assigning the instance profile again**: The current AWS CLI gets the correct role on the same instance, so there is no problem with the instance profile.
- **Higher hop limit**: This setting controls how many network hops the token response can travel, and applications in containers often need a value of 2. An SDK from 2018 never requests a token, so its IMDSv1 requests are still rejected.
- **Clearing access keys**: The application reports that it cannot find any credentials, so there are no access keys in environment variables or the shared credentials file, and clearing them changes nothing.

AWS documentation: [Use the Instance Metadata Service to access instance metadata](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html), [AWS SDKs and Tools standardized credential providers](https://docs.aws.amazon.com/sdkref/latest/guide/standardized-credentials.html)

</Quiz>

<Quiz
  qnum={27}
  total={65}
  question="A satellite imagery company keeps raw images of about 800 MB each in an S3 bucket in account A, encrypted with SSE-S3. A Lambda function in account B must copy each image directly to a bucket in account B with a single CopyObject call, and the content must not pass through the function. The bucket in account B accepts writes only from principals in account B, and the execution role of the function already has permission to write to it. Which two additional settings are needed? (Choose TWO)"
  options={[
    'In the bucket policy in account B, allow principals in account A to write objects',
    'In the permissions policy of the execution role, allow reading objects from the bucket in account A',
    'In the permissions policy of the execution role, allow AssumeRole on a role in account A',
    'In account A, create a role that can read the objects and that trusts the execution role',
    'In the bucket policy in account A, allow the execution role of the function to read objects',
  ]}
  answer={[1, 4]}>

**Correct: B, E**

CopyObject uses **one set of credentials**, which must be able to read the source and also write to the destination. The execution role can already write to the bucket in account B, so only read access to the source is missing. A cross-account read must be allowed on both sides: in the **bucket policy** in account A and in the permissions policy of the execution role.

- **Write access for account A**: This violates the rule that the destination accepts writes only from principals in account B, and the execution role still cannot read the source.
- **AssumeRole permission**: With the credentials of another role, the call no longer has the write permission of the execution role, so a single CopyObject call cannot both read the source and write to the destination.
- **Role in account A**: After the function assumes this role, it acts as a principal of account A, which cannot write to a destination bucket that accepts only principals in account B.

AWS documentation: [CopyObject API reference](https://docs.aws.amazon.com/AmazonS3/latest/API/API_CopyObject.html), [Bucket policy examples](https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html)

</Quiz>

<Quiz
  qnum={28}
  total={65}
  question="A B2B procurement platform uses a Cognito user pool for sign-in, and its REST API uses a Cognito authorizer to validate access tokens, which are valid for 60 minutes. An audit found that after an administrator disables an account, its owner can keep placing orders for almost an hour with a token obtained earlier. A new rule requires the API to reject all requests from an account within 15 minutes after it is disabled. The team is small and does not want to add code or tables that it has to maintain itself. Which approach fits best?"
  options={[
    'Shorten the validity of access tokens in the settings of the app client to 5 minutes',
    'Use a Lambda authorizer that looks up a list of disabled accounts in DynamoDB on every request',
    'Set the cache TTL of the Cognito authorizer to 0 seconds, and verify the token on every request',
    'Call AdminUserGlobalSignOut to revoke the tokens of an account at the time it is disabled',
  ]}
  answer={0}>

**Correct: A**

A disabled account cannot get new tokens, so only **access tokens** that were already issued can still be used. With a **validity** of 5 minutes, they expire within 5 minutes. Even with another 5 minutes for the default authorizer cache, the total is 10 minutes, which meets the 15-minute requirement.

- **Lambda authorizer with a list**: It blocks a disabled account faster, but the team would have to maintain the authorizer function and the table with the list. It fits better when the change must take effect within seconds.
- **Cognito authorizer without caching**: The token is verified again on every request, but it has not expired and its signature is correct, so the verification still passes.
- **AdminUserGlobalSignOut**: After revocation, the APIs of Cognito no longer accept the tokens. However, the authorizer does not look up whether a token was revoked. An access token that was already issued has a correct signature and still passes until its 60 minutes are over.

AWS documentation: [Application-specific settings with app clients](https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-client-apps.html), [Ending user sessions with token revocation](https://docs.aws.amazon.com/cognito/latest/developerguide/token-revocation.html)

</Quiz>

<Quiz
  qnum={29}
  total={65}
  question="The GitHub Actions workflows of a development team assume a deployment role through OIDC, and no long-term AWS keys are stored. The trust policy of the role currently accepts every repository in the company's GitHub organization. Auditors require that only the main branch of the payments-api repository can assume this role, and no other repository or branch. Which condition in the trust policy should be adjusted?"
  options={[
    'The aws:PrincipalOrgID condition key',
    'The sts:ExternalId condition key',
    'The aud claim of the OIDC token',
    'The sub claim of the OIDC token',
  ]}
  answer={3}>

**Correct: D**

The OIDC token that GitHub issues records the repository and branch of the workflow in the **`sub` claim**. When the trust policy compares the full `sub` value with `StringEquals`, STS issues temporary credentials only to the main branch of this repository.

- **aws:PrincipalOrgID**: It checks the AWS Organizations organization of the caller, but a GitHub workflow is not a principal in any AWS account.
- **sts:ExternalId**: An external ID is a parameter of AssumeRole. AssumeRoleWithWebIdentity, which OIDC uses, does not have this parameter.
- **aud claim**: It states the intended audience of the token. Workflows that connect to AWS normally all use `sts.amazonaws.com`, so it cannot tell repositories or branches apart.

AWS documentation: [Create a role for OpenID Connect federation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html)

</Quiz>

<Quiz
  qnum={30}
  total={65}
  question="A map data company stores tile files in S3 and uses a bucket policy to give the AWS accounts of 40 partners read access. The programs of the partners are already in production and send only plain GetObject requests, and their roles have only S3 permissions. Neither can be changed. A new contract requires encryption at rest for all objects, and partner reads must not be interrupted. Which encryption method should the objects use?"
  options={[
    'SSE-S3 (Amazon S3 managed keys)',
    'SSE-KMS (customer managed key)',
    'SSE-KMS (AWS managed key aws/s3)',
    'SSE-C (customer-provided keys)',
  ]}
  answer={0}>

**Correct: A**

With **SSE-S3**, S3 decrypts objects automatically when they are read. A reader needs no permission other than `s3:GetObject` and does not send a key with the request. SSE-KMS also checks whether the reader may use the **KMS key**, and the roles of the partners do not have this permission.

- **SSE-KMS with a customer managed key**: The key policy can allow external accounts, but the role of the reader also needs `kms:Decrypt`, and the partner roles cannot be changed.
- **SSE-KMS with the AWS managed key**: The key policy of this key cannot be changed to allow other accounts, so partner reads would fail.
- **SSE-C**: Every GetObject request must include the key, but the partner programs send only plain requests.

AWS documentation: [Protecting data with server-side encryption](https://docs.aws.amazon.com/AmazonS3/latest/userguide/serv-side-encryption.html), [Using server-side encryption with AWS KMS keys (SSE-KMS)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html)

</Quiz>

<Quiz
  qnum={31}
  total={65}
  question="The scheduling service of a genomics platform starts about 20 analysis jobs per month. Each job belongs to a different customer and uses its own IAM role. The files that a job produces are encrypted when they are written to S3, and other roles, such as those for quality control and reporting, also read them while the job runs. The contract requires that after a job ends, no role can decrypt the files of this job any more, and that the files of other jobs are not affected. If the customer renews within one year, it must be possible to read the files again. Which approach fits best?"
  options={[
    'Have the scheduling service create a new KMS key for each job and disable it at the end',
    'Have the scheduling service authorize the job role with CreateGrant and revoke the grant at the end',
    'Have the scheduling service decrypt the data key, pass it to the job in plaintext, and delete it at the end',
    'Have the scheduling service add the role of each job to the key policy and remove it at the end',
  ]}
  answer={0}>

**Correct: A**

When each job has **its own KMS key** and the service **disables the key** at the end of the job, no role can decrypt the files of that job, while the keys of other jobs are not affected. Disabling is reversible: when the customer renews, the key is enabled again and the files can be read.

- **Grants**: After the grant is revoked, only the role of this job loses the permission. The roles for quality control and reporting can still decrypt the files.
- **Passing a plaintext data key**: This deletes only the plaintext key that the job holds. Other roles that may use the KMS key can still decrypt the encrypted data key and read the files.
- **Changing the key policy**: This removes only the role of this job. The roles for quality control and reporting may still use the same key to decrypt the files.

AWS documentation: [Enable and disable keys](https://docs.aws.amazon.com/kms/latest/developerguide/enabling-keys.html), [Key states of AWS KMS keys](https://docs.aws.amazon.com/kms/latest/developerguide/key-state.html)

</Quiz>

<Quiz
  qnum={32}
  total={65}
  question="The assistant in a banking app uses Amazon Bedrock to answer questions about opening accounts, transfers, and account activity. The regulator does not allow it to give investment advice. Customers phrase such questions in many ways, for example 'Where should I put my year-end bonus?'. A question such as 'When will the settlement payment for my shares arrive?' is about account activity and must still be answered. Which type of policy should the team configure in Amazon Bedrock Guardrails?"
  options={[
    'Contextual grounding checks',
    'Word filters',
    'Content filters',
    'Denied topics',
  ]}
  answer={3}>

**Correct: D**

**Denied topics** describe a forbidden subject in natural language and check user input and model responses by meaning. Different wording is therefore still blocked, while questions about account activity that mention shares are answered as usual.

- **Contextual grounding checks**: They check whether a response is grounded in the reference source and relevant to the question, so investment advice that is based on a source would still pass.
- **Word filters**: They match fixed words and phrases, so questions with different wording are missed. If the word shares is blocked, account questions such as the one about the settlement payment are stopped as well.
- **Content filters**: They cover the fixed categories hate, insults, sexual content, violence, misconduct, and prompt attacks. Investment advice is not one of them.

AWS documentation: [Amazon Bedrock Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html), [How Amazon Bedrock Guardrails works](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-how.html)

</Quiz>

<Quiz
  qnum={33}
  total={65}
  question="A home appliance brand built a customer service agent with Amazon Bedrock AgentCore, and the agent calls a refund tool on its own. Company rules allow the agent to execute refunds of up to TWD 3,000 directly. Above TWD 3,000, a supervisor must approve the refund before it is executed, and the supervisor replies within 2 days at the latest. Which approach fits refunds above TWD 3,000 best?"
  options={[
    'Set a rule in AgentCore Policy that denies calls to the refund tool above the limit',
    'Tell the agent in its system prompt to get supervisor approval before it calls the refund tool',
    'Pause with a task token in a Step Functions Express workflow, and wait for the approval',
    'Pause with a task token in a Step Functions Standard workflow, and wait for the approval',
  ]}
  answer={3}>

**Correct: D**

A high-risk action needs **human approval** before it is executed. A Step Functions Standard workflow can pause with a **task token** until the supervisor approves and then continue with the refund. A single execution can last up to 1 year.

- **AgentCore Policy**: It denies these calls outright and does not wait for approval, so even a refund that the supervisor accepts could not be executed through the tool.
- **System prompt**: It only influences the model. It cannot guarantee that the agent complies every time, and it has no mechanism to wait for the supervisor.
- **Express workflow**: It can run for at most 5 minutes and does not support waiting for a callback with a task token, so it cannot wait up to 2 days for the supervisor.

AWS documentation: [Wait for a callback with a task token](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html), [Standard and Express workflows in Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/concepts-standard-vs-express.html)

</Quiz>

<Quiz
  qnum={34}
  total={65}
  question="The resource-based policy of an order function has a single Allow statement: the principal is s3.amazonaws.com, and conditions restrict the source bucket and the source account. A deployment role in the same account and an analytics role in a partner account each have an IAM policy that allows lambda:InvokeFunction on the ARN of this function. No other policy restricts these two roles. What is the result when the two roles invoke the function directly?"
  options={[
    'Both the deployment role and the analytics role can invoke the function',
    'The deployment role can invoke the function, and the analytics role is denied',
    'The deployment role is denied, and the analytics role can invoke the function',
    'Both the deployment role and the analytics role are denied',
  ]}
  answer={1}>

**Correct: B**

Within one account, an allow from **either** the identity-based policy or the resource-based policy of the function is enough, so the deployment role can invoke the function. **Cross-account** access needs an allow on both sides, and the resource-based policy of the function does not allow the analytics role, so it is denied. The Allow statement only grants permission to S3. It does not shut out identities in the same account that are already authorized.

- **Both can invoke**: The analytics role is in another account. An allow in its own IAM policy is not enough, and the resource-based policy of the function must also allow it.
- **Only the analytics role can invoke**: This reverses the two cases. The IAM policy is enough for the deployment role in the same account, while the cross-account analytics role still lacks an allow on the function side.
- **Both denied**: This treats the resource-based policy as the only allow list. It contains no Deny, so it does not block the deployment role, which its IAM policy already allows in the same account.

AWS documentation: [Working with resource-based IAM policies in Lambda](https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html), [Policy evaluation logic](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)

</Quiz>

<Quiz
  qnum={35}
  total={65}
  question="The development account of an insurance company is a member account in AWS Organizations and is shared by several teams, which all call foundation models on Amazon Bedrock through the Converse API. The security team has approved only one of these models. No role in the account may use any other model, including roles that are created later. In addition, an inventory function records the list of models every day with ListFoundationModels. It runs in private subnets without a route to a NAT gateway or an internet gateway, and its calls always time out. Which two settings meet these requirements? (Choose TWO)"
  options={[
    'Deny the InvokeModel actions on other models in an SCP for the account',
    'Create an interface endpoint for bedrock-runtime in the VPC',
    'Create a gateway endpoint for bedrock-runtime in the VPC',
    'Allow the InvokeModel actions only on this model in the execution role',
    'Create an interface endpoint for bedrock in the VPC',
  ]}
  answer={[0, 4]}>

**Correct: A, E**

`ListFoundationModels` is a management API. It is served by the **bedrock** endpoint, not by bedrock-runtime. The subnets of the function have no path out, so it needs an **interface endpoint** for bedrock. An **SCP** sets the maximum permissions for the whole member account, so roles that are created later are limited as well. `Converse` is authorized by `bedrock:InvokeModel` and is therefore covered too.

- **Interface endpoint for bedrock-runtime**: It serves inference APIs such as `InvokeModel` and `Converse`. The inventory function sends its request for the model list to bedrock, so the calls would still time out.
- **Gateway endpoint**: This endpoint type supports only S3 and DynamoDB. Bedrock needs an interface endpoint.
- **Model limit in the execution role**: It limits only the function that uses this role. The roles of other teams, and roles that are created later, could still use models that are not approved.

AWS documentation: [Protect your data using Amazon VPC and AWS PrivateLink](https://docs.aws.amazon.com/bedrock/latest/userguide/usingVPC.html), [Service control policies (SCPs)](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)

</Quiz>

<Quiz
  qnum={36}
  total={65}
  question="Two Lambda functions share one execution role. An export function writes reports to an S3 bucket in a partner account, and a reconciliation function reads files from the same bucket. The bucket policy of the partner allows only the ARN of this role and will not change before next quarter. An audit this week requires that the export function can only write objects and that the reconciliation function can only read objects. Which approach fits best?"
  options={[
    'Set a permissions boundary on the shared role that allows only reading and writing objects',
    'Allow each action in the policy of the shared role under a lambda:SourceFunctionArn condition',
    'Create one execution role for each function, and attach an IAM policy with only the required actions',
    'List the allowed S3 actions of each function in the resource-based policy of that function',
  ]}
  answer={1}>

**Correct: B**

Lambda adds the ARN of the function to the AWS requests that the function code makes. With the **`lambda:SourceFunctionArn`** condition key, the policy of the shared role can allow `s3:PutObject` only for the export function and `s3:GetObject` only for the reconciliation function. The ARN of the role stays the same, so the bucket policy of the partner does not need to change.

- **Permissions boundary**: It applies to the whole role. Both functions have the same maximum permissions and can still read and write objects.
- **One role per function**: This is usually the first choice, but the ARNs of the new roles are not in the bucket policy of the partner, which will not change before next quarter, so the functions could not access the bucket.
- **Resource-based policy of the function**: It controls who can invoke or manage the function. It cannot limit what the function code does in S3.

AWS documentation: [Defining Lambda function permissions with an execution role](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html), [Cross account resource access in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html)

</Quiz>

<Quiz
  qnum={37}
  total={65}
  question="A weather data company sells its data to other businesses through an HTTP API in API Gateway and verifies the identity of callers with a Lambda authorizer. The company plans two tiers: each Basic customer can make 100,000 calls per month, and each Pro customer can make 2,000,000 calls per month. The team wants API Gateway to apply these limits and does not want to write its own counting code. Which approach fits best?"
  options={[
    'Move to a REST API, create an API key for each customer, and add the key to the matching usage plan',
    'Keep the HTTP API, create a stage for each tier, and set throttling limits on the routes of the stage',
    'Move to a REST API, associate an AWS WAF web ACL, and set a rate-based rule limit for each source IP',
    'Keep the HTTP API, create an API key for each customer, and add the key to the matching usage plan',
  ]}
  answer={0}>

**Correct: A**

A **usage plan** sets a monthly quota and throttling limits for each **API key**, and API Gateway does the counting. **REST APIs** support usage plans, and HTTP APIs do not. The API key only identifies the customer and meters usage. The Lambda authorizer still verifies identity.

- **Stage per tier with route throttling**: Route throttling limits requests per second and is shared by all customers on the stage. It does not count the monthly calls of a single customer.
- **AWS WAF rate-based rule**: It counts requests over a few minutes and has no monthly quota. A source IP is also not the same as a customer.
- **Usage plan on the HTTP API**: HTTP APIs do not support API keys or usage plans, so monthly limits per customer cannot be applied.

AWS documentation: [Usage plans and API keys for REST APIs in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html), [Choose between REST APIs and HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html)

</Quiz>

## Part 3 · Testing and Deployment (Questions 38-51)

<Quiz
  qnum={38}
  total={65}
  question="An ECS service normally runs 4 tasks behind an Application Load Balancer. The tasks use a commercial library whose license allows at most 5 running tasks at the same time. The team always releases new task definitions in the early morning, when 3 tasks are enough to handle the traffic. Which deployment configuration should the team use?"
  options={[
    'Rolling update with minimumHealthyPercent set to 100 and maximumPercent set to 200',
    'Rolling update with minimumHealthyPercent set to 100 and maximumPercent set to 150',
    'Rolling update with minimumHealthyPercent set to 75 and maximumPercent set to 125',
    'Blue/green deployment that shifts all traffic at once, with bakeTimeInMinutes set to 10',
  ]}
  answer={2}>

**Correct: C**

During a rolling update, the number of tasks stays between a lower and an upper limit: the lower limit is 4 × 75% = **3 tasks**, and the upper limit is 4 × 125% = **5 tasks**. 3 tasks are enough in the early morning, so ECS can stop 1 old task before it starts new ones, and at most 5 tasks are RUNNING or PENDING at any time, which fits the license.

- **Maximum of 200%**: The upper limit is 4 × 200% = 8 tasks. ECS could start 4 new tasks at once, which exceeds the 5 tasks that the license allows.
- **Maximum of 150%**: The upper limit is 4 × 150% = 6 tasks. ECS could start 2 new tasks at once, which exceeds the 5 tasks that the license allows.
- **Blue/green deployment**: It starts a full set of new tasks while the old tasks are still running, so 4 + 4 = 8 tasks run at the same time, which exceeds the 5 tasks that the license allows.

AWS documentation: [Deploy Amazon ECS services by replacing tasks](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html), [Amazon ECS blue/green deployments](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-blue-green.html)

</Quiz>

<Quiz
  qnum={39}
  total={65}
  question="An engineer uses CodeDeploy to shift traffic on a Lambda alias, with a CloudWatch alarm that stops a faulty deployment. In the past, this function had a type of memory leak that triggers the alarm only after the new version has received traffic for about 8 minutes. The team requires that the new version receives at most 10% of requests before the alarm triggers and that the whole shift completes within 15 minutes. Which deployment configuration should the engineer choose?"
  options={[
    'CodeDeployDefault.LambdaCanary10Percent10Minutes',
    'CodeDeployDefault.LambdaCanary10Percent5Minutes',
    'CodeDeployDefault.LambdaLinear10PercentEvery1Minute',
    'CodeDeployDefault.LambdaLinear10PercentEvery2Minutes',
  ]}
  answer={0}>

**Correct: A**

A **canary** configuration shifts 10% of traffic first, waits for the specified time, and then shifts the remaining 90% at once. A 10-minute wait covers the problem that appears only at about minute 8, and during that time the new version receives only 10% of requests. The shift completes at minute 10, within the 15-minute limit.

- **Canary with a 5-minute wait**: The remaining 90% shifts at minute 5, so all requests already go to the new version when the alarm triggers at about minute 8.
- **Linear, 10% every minute**: Traffic grows by 10% every minute, so the new version receives about 90% of requests at minute 8.
- **Linear, 10% every 2 minutes**: The new version receives about 50% of requests at minute 8, and the shift completes only at minute 18, which exceeds 15 minutes.

AWS documentation: [Working with deployment configurations in CodeDeploy](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html)

</Quiz>

<Quiz
  qnum={40}
  total={65}
  question="The backend of a mobile game is a REST API in API Gateway, and the app calls the prod stage through a custom domain. A new API definition changes the response mapping templates and renames two fields, while the backend Lambda functions stay the same. The current app reads only the old names. The next version, which is still in development, reads only the new names, and the URL that it calls can still be changed. After each release, about 30% of players take several months to update. The team wants both versions of the app to work. Which approach fits best?"
  options={[
    'Set up a canary release on the prod stage, and deploy the new definition to the canary',
    'Publish a new function version, and split prod stage requests with weighted alias routing',
    'Deploy the new definition to the prod stage, and switch back to the earlier deployment on errors',
    'Deploy the new definition to a new stage, and add a new base path mapping to the custom domain',
  ]}
  answer={3}>

**Correct: D**

The current app will be in use for several more months, so both definitions must **exist at the same time**. Deploy the new definition to a **new stage**, and use a **base path mapping** to offer it under a new path of the same custom domain. The current app keeps calling the original path, the next version calls the new path, and neither affects the other.

- **Canary release**: It sends a percentage of the prod stage requests to the new definition and cannot tell app versions apart, so some copies of the current app would receive the renamed fields and fail to read the data.
- **Weighted alias routing**: It splits requests between two versions of a function, and the functions did not change. Mapping templates belong to the API deployment and do not switch with an alias.
- **Direct deployment to prod**: All requests use the new field names at once, so apps that are not updated can no longer read the data. After a switch back, the next version of the app cannot read it.

AWS documentation: [Custom domain name for public REST APIs in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-custom-domains.html)

</Quiz>

<Quiz
  qnum={41}
  total={65}
  question="A CodePipeline pipeline at a bank uses the default execution mode. It starts on every merge to the main branch and runs three stages in order: build, integration test, and production deployment. During the 5 days of the quarterly closing, nothing in production may change. Developers keep merging as usual, however, and still need new integration test results. After the closing, only the latest version has to be deployed. How should the team change this pipeline?"
  options={[
    'Disable the stage transition after the integration test stage',
    'Set the execution mode of the pipeline to QUEUED',
    'Set the execution mode of the pipeline to PARALLEL',
    'Add a manual approval action before the integration test stage',
  ]}
  answer={0}>

**Correct: A**

With the **stage transition disabled**, executions still complete the build and the integration tests, and then stop before the production deployment. The pipeline uses the default **SUPERSEDED** mode, in which a newer execution replaces a waiting one. When the team enables the transition again after the closing, only the latest version is deployed.

- **QUEUED mode**: Executions wait in a queue and pass through every stage one after another, so they would still deploy to production during the closing.
- **PARALLEL mode**: Executions run at the same time, and each one continues to the production deployment, so changes during the closing are not held back.
- **Manual approval**: Executions stop before the integration tests, so there would be no new test results during the closing. The approval would have to be placed between the integration tests and the production deployment.

AWS documentation: [How pipeline executions work](https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works.html), [Set or change the pipeline execution mode](https://docs.aws.amazon.com/codepipeline/latest/userguide/execution-modes.html)

</Quiz>

<Quiz
  qnum={42}
  total={65}
  question="A CodeBuild project builds an image and runs unit tests inside the container in the build phase, and then pushes the image to ECR in the post_build phase. Yesterday the unit tests failed and the build was marked as failed, but the new image still appeared in ECR. The team wants no image to be pushed when tests fail and wants to keep the current split of work between the phases. Which setting should be added to the buildspec?"
  options={[
    'on-failure: CONTINUE in the post_build phase',
    'on-failure: CONTINUE in the build phase',
    'on-failure: ABORT in the build phase',
    'on-failure: ABORT in the post_build phase',
  ]}
  answer={2}>

**Correct: C**

When the build phase fails, CodeBuild **still runs the post_build phase by default**, so the image was pushed anyway. With **`on-failure: ABORT`** on the build phase, a failed test stops the build, and the push commands in post_build do not run.

- **CONTINUE in post_build**: It decides what happens after a command in post_build fails. It does not affect whether post_build runs after the tests fail.
- **CONTINUE in build**: It moves on to the next phase after the tests fail, so the image is still pushed.
- **ABORT in post_build**: It applies only when a command in post_build itself fails. The tests fail in the build phase, so the push commands still run.

AWS documentation: [Build specification reference for CodeBuild](https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html)

</Quiz>

<Quiz
  qnum={43}
  total={65}
  question="An operations team uses CodeDeploy for in-place deployments to a group of EC2 instances. The last revision was deployed successfully, but its script for stopping the application contains a wrong path. Today, while a new revision is being deployed, every instance fails at the ApplicationStop event, and the log shows that the program to stop cannot be found. Which action allows the deployment of the new revision to complete?"
  options={[
    'Redeploy the revision with the --file-exists-behavior OVERWRITE option',
    'Fix the stop script in the new revision, and then redeploy the revision',
    'Redeploy the revision with the --ignore-application-stop-failures option',
    'Remove the ApplicationStop hook from the new revision, and then redeploy the revision',
  ]}
  answer={2}>

**Correct: C**

ApplicationStop runs before the new revision is downloaded, so the CodeDeploy agent uses the AppSpec file and scripts from the **last successful deployment**, and changes to the new revision have no effect. With **`--ignore-application-stop-failures`**, the deployment ignores this failure and continues. After it completes, the next deployment uses the stop script from this revision.

- **Overwriting existing files**: It handles files that already exist at the target location during installation, while this deployment fails before any files are copied.
- **Fixed stop script**: The script in the new revision is used for ApplicationStop only in the next deployment. This deployment still runs the script with the wrong path from the last revision.
- **Removed hook**: This event follows the AppSpec file of the last successful deployment, so it does not matter for this deployment whether the new revision has the hook.

AWS documentation: [AppSpec 'hooks' section](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html)

</Quiz>

<Quiz
  qnum={44}
  total={65}
  question="A team that builds a warehouse system uses the AWS CDK to define a DynamoDB table and a Lambda function that reduces stock. On every commit, CodeBuild must verify two things: the function returns a retryable error when the table throttles requests, and deletion protection is enabled for the table in the template. The service role of this build project has no permissions for DynamoDB or CloudFormation. Which two approaches fit best? (Choose TWO)"
  options={[
    'Deploy the stack to a test environment, and check the table properties with describe-table',
    'Check the table properties in the synthesized template with the CDK assertions module',
    'Replace the DynamoDB client with a stub in unit tests, and throw a throttling exception',
    'Create a table with very low provisioned capacity in DynamoDB Local, and run the function',
    'Run the function with sam local invoke, and connect to the table in the development environment',
  ]}
  answer={[1, 2]}>

**Correct: B, C**

Throttling is hard to reproduce in a test with a real or local table. When a **stub** replaces the SDK client and throws a throttling exception, the error handling of the function can be checked. **CDK assertions** inspect the synthesized CloudFormation template, so nothing is deployed and no AWS permissions are needed.

- **Check after deployment**: Deploying the stack and describing the table require CloudFormation and DynamoDB permissions, and this build project has neither.
- **Local database**: DynamoDB Local ignores provisioned capacity settings and does not throttle, so this error cannot be tested.
- **Connection to the development table**: The function runs locally but still needs AWS credentials to access the real table, and the service role has no DynamoDB permissions.

AWS documentation: [How to test serverless functions and applications](https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html), [AWS CDK Developer Guide](https://docs.aws.amazon.com/cdk/v2/guide/home.html)

</Quiz>

<Quiz
  qnum={45}
  total={65}
  question="A release process uploads the function package to S3 under the fixed name app.zip and then updates a stack with the same CloudFormation template. The S3Key of the Lambda function in the template is also fixed to app.zip. In the last two releases, CloudFormation reported that there was nothing to update, and the function still runs the old code. The team wants the stack to update the function on every release and to roll back to the earlier code if the update fails. Which approach fits best?"
  options={[
    'Name each package with the commit hash, and pass the new S3Key as a template parameter',
    'After each upload, update the function with the update-function-code command',
    'Enable versioning on the S3 bucket, and upload each package with the same S3Key',
    'Before each stack update, run drift detection on the function and fix any differences',
  ]}
  answer={0}>

**Correct: A**

CloudFormation compares the **template and its parameters**. It does not check the content of the S3 object. With a new **S3Key** on every release, the code property of the function changes, so the stack updates the function. If the update fails, the stack can roll back to the package under the old S3Key.

- **Direct function update**: The function would run the new code, but the change happens outside the stack, so the stack cannot roll it back if the update fails.
- **Bucket versioning**: The bucket keeps old packages, but the template and its parameters do not change, so CloudFormation still does not update the function. The template would also have to specify S3ObjectVersion.
- **Drift detection**: It compares the current configuration of a resource with the template. It does not notice that a new package is in S3.

AWS documentation: [Understand update behaviors of stack resources](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-update-behaviors.html), [CloudFormation template Parameters syntax](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html)

</Quiz>

<Quiz
  qnum={46}
  total={65}
  question="An ECR repository has 40 images with tags that start with prod-, and 12 of them were pushed in the last 30 days. It also has 25 images with tags that start with dev-, all pushed more than 30 days ago. Each image has only one tag. The lifecycle policy has two rules. The rule with priority 1 keeps the newest 20 images with tags that start with prod-. The rule with priority 2 has a tagStatus of any and expires images pushed more than 30 days ago. How many images remain in the repository after the policy runs?"
  options={[
    '12 images',
    '20 images',
    '40 images',
    '45 images',
  ]}
  answer={1}>

**Correct: B**

The rule with priority 1 keeps the newest 20 prod- images and expires the other 20. **An image that matches the tag criteria of a higher-priority rule cannot be expired by a lower-priority rule**, so the 8 kept images that are older than 30 days are not affected by priority 2. The rule with priority 2 removes only the 25 dev- images, which leaves 40 + 25 - 20 - 25 = 20 images.

- **12 images**: This lets the rule with priority 2 also remove the 8 older prod- images. They match the tag criteria of priority 1, so priority 2 cannot expire them.
- **40 images**: This treats the rule with priority 1 as protection for all prod- images. It keeps the newest 20 and also expires the other 20.
- **45 images**: This counts only the rule with priority 1 and misses that the rule with priority 2 removes the 25 dev- images.

AWS documentation: [Automate the cleanup of images by using lifecycle policies in Amazon ECR](https://docs.aws.amazon.com/AmazonECR/latest/userguide/LifecyclePolicies.html)

</Quiz>

<Quiz
  qnum={47}
  total={65}
  question="A developer created a CodePipeline pipeline. After a merge to the main branch, CodeBuild builds an image and pushes it to ECR with the commit hash as the tag. The deploy stage uses the CodeDeploy action for ECS blue/green deployments. The repository already holds the deployment specification and a task definition template, and the source artifact provides both. The image field in the template is a placeholder. In the first run, the image was pushed successfully, but the deployment action failed because it could not find the image to fill in. Which file should the output artifact of the build stage contain?"
  options={[
    'appspec.yaml with the task definition and the container port',
    'imagedefinitions.json with the container name and the image URI',
    'taskdef.json with the container settings and an image placeholder',
    'imageDetail.json with the complete URI of the pushed ECR image',
  ]}
  answer={3}>

**Correct: D**

The CodeDeploy action for ECS blue/green deployments reads the **image URI** from **imageDetail.json**, fills it into the placeholder of the task definition template, and registers a new task definition revision. In this pipeline, CodeBuild pushes the image and there is no ECR source action, so the build stage must create this file.

- **appspec.yaml**: This is the deployment specification, which the source artifact already provides. It names the task definition and the container that receives traffic, not the image URI.
- **imagedefinitions.json**: This file is for rolling updates with the ECS standard deployment action. The CodeDeploy action for ECS blue/green deployments does not read it.
- **taskdef.json**: This is the task definition template, which the source artifact already provides. What is missing is the image URI for the placeholder.

AWS documentation: [Blue/green deployment with CodeDeploy](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-bluegreen.html), [Action structure reference](https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference.html)

</Quiz>

<Quiz
  qnum={48}
  total={65}
  question="The checkout service of an online store runs on ECS behind an Application Load Balancer and is deployed with rolling updates. After a task of the new version starts, it needs about 2 minutes to load promotion rules, and the health check path returns 503 until loading is complete. During the deployment today, every new task was marked unhealthy and replaced about 1 minute after it started, so the deployment never completed, while the old tasks kept working normally. The team wants the new version to go live, and the capacity of the service must not drop during the update. Which approach fits best?"
  options={[
    'Shorten the health check interval of the target group, and raise the healthy threshold count',
    'Enable the deployment circuit breaker in the deployment configuration, and turn on rollback',
    'Add a CloudWatch alarm to the deployment configuration of the service, and turn on rollback',
    'Set minimumHealthyPercent to 100, and extend the health check grace period of the ECS service',
  ]}
  answer={3}>

**Correct: D**

The new version is not faulty. It only needs about 2 minutes to load. With a **health check grace period**, ECS ignores unhealthy results for this time after a task starts, so the task can finish loading. With **minimumHealthyPercent** at 100, ECS stops old tasks only after new tasks pass their health checks, so the capacity of the service does not drop.

- **Adjusted health checks**: With a shorter interval, new tasks are marked unhealthy even sooner. A higher healthy threshold requires more successful checks. Neither gives tasks more time to load.
- **Deployment circuit breaker**: It stops the deployment when new tasks repeatedly fail their health checks, and returns to the previous version. The new version is not faulty here, and the team wants it to go live.
- **Deployment alarm**: When the alarm triggers, ECS returns to the previous version, so the new version still does not go live. The time that new tasks have for loading also stays the same.

AWS documentation: [Deploy Amazon ECS services by replacing tasks](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html), [UpdateService](https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_UpdateService.html)

</Quiz>

<Quiz
  qnum={49}
  total={65}
  question="A hotel booking site manages feature flags with AWS AppConfig. The AppConfig Agent in each ECS task retrieves the configuration every 15 seconds. New features are normally rolled out gradually, with automatic rollback based on alarms. The team is now adding a flag that turns off a third-party payment method. When the payment provider fails, all tasks must turn off this feature within 30 seconds, without redeploying the tasks. Which deployment strategy should be used to push this flag?"
  options={[
    'AppConfig.Linear20PercentEvery6Minutes',
    'AppConfig.AllAtOnce',
    'AppConfig.Linear50PercentEvery30Seconds',
    'AppConfig.Canary10Percent20Minutes',
  ]}
  answer={1}>

**Correct: B**

This flag is meant to turn off a feature **immediately**, so a gradual rollout would only prolong the effect of the failure. **AppConfig.AllAtOnce** makes the new configuration available to all targets right away. Each task turns the feature off when it next retrieves the configuration, after at most 15 seconds, which meets the 30-second requirement.

- **Linear, 20% every 6 minutes**: It reaches 20% of targets every 6 minutes, so it takes 30 minutes to cover all tasks.
- **Linear, 50% every 30 seconds**: It reaches half of the targets every 30 seconds. For the other half, the wait plus the retrieval interval exceeds 30 seconds.
- **Canary over 20 minutes**: It reaches all targets gradually over 20 minutes, far more than 30 seconds. It suits normal feature rollouts.

AWS documentation: [Working with deployment strategies](https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-deployment-strategy.html)

</Quiz>

<Quiz
  qnum={50}
  total={65}
  question="A company requires every container to be built from an internal Debian base image that has been approved. A team adds a Python handler to this image, pushes it to ECR, and creates a Lambda function from it. The function is created successfully, but every invocation fails, and the logs show that the process ends without receiving an event. The same image runs without problems on ECS. The team wants the function to work and must follow the base image rule. Which approach fits best?"
  options={[
    'Install the Lambda runtime interface client (RIC) in the image as the ENTRYPOINT',
    'Change the Handler setting of the function to the module and function name of the handler',
    'Add the Lambda runtime interface emulator (RIE) to the image as the ENTRYPOINT',
    'Rebuild and push the image from the Lambda base image for Python that AWS provides',
  ]}
  answer={0}>

**Correct: A**

Lambda hands events to a container through the **Runtime API**. The Python base images from AWS already include a component that talks to it. With your own base image, you must add the **runtime interface client (RIC)**, which fetches events, calls the handler, and returns the results. The base image stays the same, so the company rule is still met.

- **Handler setting**: This setting is for .zip packages. A container image names the handler in CMD, and even then no component would fetch the events.
- **Runtime interface emulator**: The emulator stands in for the Lambda service during local tests. The image itself still has no component that fetches events from the Runtime API.
- **AWS base image**: This is the easiest way, but it breaks the rule that every container must use the internal Debian base image.

AWS documentation: [Create a Lambda function using a container image](https://docs.aws.amazon.com/lambda/latest/dg/images-create.html)

</Quiz>

<Quiz
  qnum={51}
  total={65}
  question="The pipeline of a ticket booking platform deploys each version to a test environment and then sends real requests to the REST API as integration tests. The Lambda function behind the API calls the payment endpoint of a partner bank. The test endpoint of the bank is open only during business hours, so pipelines that run at night often fail. The team wants to run the tests at any time and must still verify the actual integration between API Gateway, Lambda, and DynamoDB. Which approach fits best?"
  options={[
    'Add retries with exponential backoff to the payment client, and extend the function timeout',
    'Build a payment endpoint with an API Gateway mock integration for the function in the test environment to call',
    'Run the tests in the build stage with mock objects in place of the payment and DynamoDB clients',
    'Change the API methods in the test environment to mock integrations that return preset responses',
  ]}
  answer={1}>

**Correct: B**

To keep the tests independent of an external service while keeping the real integration of your own system, replace only the **external dependency**. An API Gateway **mock integration** returns configured responses without a backend. An environment variable points the function in the test environment to this endpoint, and the rest of the path is real.

- **Retries with backoff**: Retries suit short-lived errors. The endpoint of the bank is closed all night, so the calls still fail when the function reaches its timeout.
- **Mock objects**: This is how unit tests work. The tests do not go through the deployed API Gateway and do not access a real DynamoDB table.
- **Mocking the API methods**: API Gateway answers the requests itself, so they never reach Lambda and DynamoDB, and the integration that the team must verify is not tested.

AWS documentation: [Set up an integration response in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-integration-settings-integration-response.html), [Amazon API Gateway Developer Guide](https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html)

</Quiz>

## Part 4 · Troubleshooting and Optimization (Questions 52-65)

<Quiz
  qnum={52}
  total={65}
  question="A lodging website has 6 REST APIs. X-Ray tracing is enabled on API Gateway and on the Lambda functions behind it, with default sampling settings. Customer service receives a few reports of slow bookings every day. The booking API carries only 1% of all traffic, however, and the developer usually cannot find the matching traces in X-Ray. The team wants a trace for every request to the booking API, while the number of traces for the other APIs stays as it is. Which approach meets these requirements?"
  options={[
    'Create an X-Ray group with the name of the booking API in its filter expression',
    'Raise the fixed rate of the default sampling rule from 5% to 100%',
    'Add a sampling rule for the function behind the booking API, with a fixed rate of 100%',
    'Add a sampling rule for the stage of the booking API, with a fixed rate of 100%',
  ]}
  answer={3}>

**Correct: D**

X-Ray uses **sampling rules** to decide which requests to record. The default rule records the first request each second and 5% of the rest, so an API with little traffic is easily missed. Add a rule for the stage of the booking API that is evaluated first and has a fixed rate of 100%. Every request to it is then recorded, while the default rule still applies to the other APIs.

- **X-Ray group**: A group only organizes traces that were already recorded. Requests that were not sampled are still missing.
- **Higher default rate**: All requests to the other 5 APIs would be recorded as well. Their number of traces would rise sharply, although it must stay as it is.
- **Rule for the Lambda function**: The sampling decision is already made at the entry point, API Gateway. Lambda follows the upstream decision, and you cannot configure a sampling rate for a function.

AWS documentation: [Trace user requests to REST APIs using X-Ray in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-xray.html), [Visualize Lambda function invocations using AWS X-Ray](https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html)

</Quiz>

<Quiz
  qnum={53}
  total={65}
  question="After each release of a mobile game, hundreds of thousands of devices download the same asset manifest file from an S3 bucket during the same period. The file is about 200 KB, and its content does not change until the next release. At peak there are about 20,000 GET requests per second, and some of them receive 503 Slow Down. The clients already retry with exponential backoff and jitter, but it now takes players much longer to enter the game. Which approach solves the problem best?"
  options={[
    'Add a hash value to the start of the object keys to spread them over prefixes',
    'Create a CloudFront distribution in front of the bucket, and enable edge caching',
    'Switch the retry mode of the clients to adaptive, and allow more attempts',
    'Enable Transfer Acceleration on the bucket, and use the accelerate endpoint',
  ]}
  answer={1}>

**Correct: B**

S3 supports at least 5,500 GET requests per second per prefix, but here all 20,000 requests per second read the **same object**, so spreading keys over prefixes does not help. The file does not change between releases, which suits caching at the edge with **CloudFront**. Most downloads then no longer reach S3. An invalidation at each release makes the edge locations fetch the new file.

- **Spreading prefixes**: Hashed prefixes spread many different objects. Here, all requests read the same file, so they still hit a single key after it is renamed.
- **Different retry mode**: The clients slow down and wait longer. S3 still has to serve every download, and players do not enter the game any faster.
- **Transfer Acceleration**: This feature shortens long-distance transfers but does not cache content, so every GET request still reaches S3.

AWS documentation: [Best practices design patterns: optimizing Amazon S3 performance](https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html), [Manage how long content stays in the cache (expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html)

</Quiz>

<Quiz
  qnum={54}
  total={65}
  question="A fleet management system uses Lambda to process vehicle location data from a Kinesis data stream, with the vehicle ID as the partition key. The stream has 4 shards. The event source mapping uses a batch size of 100 and default values for all other settings. Since the fleet has grown, about 500 records arrive per second. The function needs 1 second for each batch, and about 0.9 seconds of that is spent waiting for a map service. CloudWatch shows that IteratorAge keeps rising, while the function has no errors and is not throttled. Data from the same vehicle must be processed in order. Which two approaches let processing keep up with the data? (Choose TWO)"
  options={[
    'Set the ParallelizationFactor of the event source mapping to 2',
    'Register an enhanced fan-out consumer for the function',
    'Double the number of shards in the data stream to 8',
    'Configure a reserved concurrency of 100 for the function',
    'Raise the memory of the function to 1,769 MB (1 vCPU)',
  ]}
  answer={[0, 2]}>

**Correct: A, C**

By default, Lambda processes one batch per shard at a time, so 4 shards handle at most 4 × 100 = 400 records per second, fewer than the 500 that arrive. A **ParallelizationFactor** of 2 or an increase to **8 shards** both allow 8 batches at the same time, which is 800 records per second. Records with the same partition key are still processed in order.

- **Enhanced fan-out**: It gives a consumer dedicated read throughput. Each shard receives only about 125 records per second here, and the bottleneck is how fast the function processes them, not how fast they are read.
- **Reserved concurrency**: The function is not throttled, so it has enough concurrency. The number of batches in progress depends on the shards and the ParallelizationFactor, and reserved concurrency does not add any.
- **More memory**: More memory brings more CPU, but about 0.9 seconds of each batch is spent waiting for the map service. Even without the other 0.1 seconds, the function handles at most 4 × 100 ÷ 0.9, about 444 records per second.

AWS documentation: [Using Lambda to process records from Amazon Kinesis Data Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html)

</Quiz>

<Quiz
  qnum={55}
  total={65}
  question="An orders table uses provisioned capacity mode with a write capacity of 3,000 WCUs, and each order is smaller than 1 KB. The table has a GSI that projects all attributes, with couponCode as the partition key and a write capacity of 500 WCUs. Only orders that use a coupon have this attribute, about 10% of all orders. Since a promotion started, 4,000 orders are added per second. Many PutItem calls receive ProvisionedThroughputExceededException and still fail after the SDK retries. Writes are spread evenly across the partition keys of both the table and the index. Which approach solves the problem best?"
  options={[
    'Raise the write capacity of the GSI to 1,500 WCUs',
    'Raise the write capacity of the table to 4,500 WCUs',
    'Add a random suffix to the partition key of the table',
    'Combine the PutItem calls into BatchWriteItem requests',
  ]}
  answer={1}>

**Correct: B**

The table has to write 4,000 orders × 1 WCU = **4,000 WCUs** per second, more than its 3,000 WCUs. A GSI contains only items that have the index key attribute, which makes it a **sparse index**: 4,000 × 10% = 400 WCUs, within its 500 WCUs. The bottleneck is the table, so its write capacity has to be raised.

- **More GSI capacity**: The index receives only about 400 orders per second and needs 400 WCUs, so its 500 WCUs are already enough. Extra index capacity is not shared with the table.
- **Partition key suffix**: This spreads the load of a hot partition key. Writes are already even here, and the table still needs the same total write capacity.
- **BatchWriteItem**: Batch writes save network round trips, but each item still consumes its own write capacity.

AWS documentation: [DynamoDB provisioned capacity mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html), [Improving data access with secondary indexes in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html)

</Quiz>

<Quiz
  qnum={56}
  total={65}
  question="The checkout backend of a retail chain runs on Lambda. Its logs are in JSON format with the fields storeId and errorType. CloudWatch Logs keeps them for only 14 days, and they are not exported anywhere else. Today a manager wants to compare how many invocations of this function failed on each day of the past 6 months, without a breakdown by store or error type. The question needs to be answered only once, and no custom metric was created before. What should the developer do?"
  options={[
    'Create a subscription filter on the log group that sends logs to OpenSearch Service',
    'Query the log group with Logs Insights, and count by date and field',
    'View the Errors metric of the function, and sum it over periods of one day',
    'Create a metric filter on the log group with the fields as dimensions',
  ]}
  answer={2}>

**Correct: C**

Lambda automatically sends the number of failed invocations to CloudWatch as the **Errors** metric, without any setup. Metrics are stored separately from logs, and data points aggregated to 1 hour are kept for **455 days (about 15 months)**. The daily counts for the past 6 months are therefore still available after the logs expire.

- **Subscription filter**: A subscription delivers only log events that arrive later, so the data of the past 6 months never reaches OpenSearch Service.
- **Logs Insights**: It can query only logs that are still in the log group. Logs older than 14 days have been deleted, so it cannot answer the question for the earlier months.
- **Metric filter**: It counts only log events that arrive after it is created. The events of the past 6 months are not counted.

AWS documentation: [Types of metrics for Lambda functions](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html), [Amazon CloudWatch concepts](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html)

</Quiz>

<Quiz
  qnum={57}
  total={65}
  question="The Lambda function of an image service has two triggers: object-created events from S3 and a proxy integration in API Gateway. Its asynchronous invocation settings allow 1 retry, and its on-failure destination is an SQS queue. A faulty version throws an exception on every run. During this time there are 10 S3 events and 10 API requests, each sent only once. How many times does the function run in total, and how many messages does the queue receive?"
  options={[
    '30 runs, and 10 messages in the queue',
    '30 runs, and 20 messages in the queue',
    '40 runs, and 10 messages in the queue',
    '40 runs, and 20 messages in the queue',
  ]}
  answer={0}>

**Correct: A**

S3 invokes the function **asynchronously**: each event runs once and is retried once, so there are 10 × 2 = 20 runs. After all attempts fail, each event sends 1 message to the destination, 10 in total. API Gateway invokes it **synchronously**: each of the 10 requests runs once, and the error goes back to the caller. The total is 20 + 10 = 30 runs, and the queue receives 10 messages.

- **30 runs, 20 messages**: API Gateway invokes the function synchronously. The error goes back to the caller and is not sent to the failure destination for asynchronous invocations.
- **40 runs, 10 messages**: The retry setting applies only to asynchronous invocations. Each of the 10 API requests runs once, and Lambda does not retry it.
- **40 runs, 20 messages**: This treats the API requests as asynchronous invocations as well. When a synchronous invocation fails, Lambda neither retries it nor sends a message to the failure destination.

AWS documentation: [Invoking a Lambda function asynchronously](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html), [Capturing records of Lambda asynchronous invocations](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html)

</Quiz>

<Quiz
  qnum={58}
  total={65}
  question="Two REST APIs run in the same account and Region. For each request to the production API, the function behind it calls an on-premises order system once. The test API is for internal use only, receives about 50 requests per second, and connects to a separate test system. Whenever a flash sale starts on the hour, about 3,000 requests per second reach the production API, while the order system handles at most 1,200 per second and goes down for several minutes when it receives more. The company accepts that some requests fail during a sale, but the order system must stay up. The throttling quota of the account is 10,000 requests per second, and neither API has custom throttling settings. Which approach fits best?"
  options={[
    'Add retries with exponential backoff and jitter to the clients of the production API',
    'Set a throttling limit of 2,000 requests per second on the stage of the test API',
    'Configure a reserved concurrency of 100 for the Lambda function behind the test API',
    'Set a throttling limit of 1,000 requests per second on the stage of the production API',
  ]}
  answer={3}>

**Correct: D**

The order system handles only 1,200 requests per second, so the excess has to be stopped before it reaches the backend. With a **throttling limit** of 1,000 requests per second on the **stage** of the production API, API Gateway answers the excess requests with 429 and does not invoke the function. In practice, lower the burst limit as well, so that the sudden rise on the hour does not reach the backend.

- **Retries with backoff**: It only sends failed requests again later and does not limit the total. When a sale starts, about 3,000 requests per second still reach the order system.
- **Limit on the test stage**: The test API receives only about 50 requests per second and connects to a separate system. The traffic of the production API is what takes the order system down.
- **Reserved concurrency for the test function**: It limits only the function behind the test API. All requests to the production API still reach the order system.

AWS documentation: [Throttle requests to your REST APIs for better throughput in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html)

</Quiz>

<Quiz
  qnum={59}
  total={65}
  question="A payment function reads the API key of a partner from Secrets Manager on every invocation, about 900 times per second at peak, and both cost and latency are too high. The key is rotated automatically every 6 hours, and the old key stops working 10 minutes after each rotation. The traffic of the function is steady all day, and a single execution environment often lives for several hours. The team wants to reduce the number of reads sharply but must not use a key that no longer works. Which approach meets these requirements?"
  options={[
    'Read the key once outside the handler, and reuse it from a global variable',
    'Read the key at deployment, and store it in an environment variable encrypted with KMS',
    'Read the key through the Parameters and Secrets Lambda Extension, with a TTL of 5 minutes',
    'Store the key as a SecureString parameter in Parameter Store, and read it on each invocation',
  ]}
  answer={2}>

**Correct: C**

The **AWS Parameters and Secrets Lambda Extension** caches secrets inside the execution environment and reads from Secrets Manager again only after the TTL expires. A TTL of 5 minutes is **shorter than the 10 minutes for which the old key still works**, so the new key is loaded before the old one stops working. Reads drop from one per invocation to about one per execution environment every 5 minutes.

- **Global variable**: An execution environment lives for several hours, so it still uses the old key 10 minutes after a rotation, and the calls then fail.
- **Environment variable**: It changes only when the function configuration is updated. After the next rotation, the function still uses the old value.
- **SecureString parameter**: Each invocation still makes one read, so the number of reads does not drop. Parameter Store also has no built-in rotation.

AWS documentation: [Use Secrets Manager secrets in AWS Lambda functions](https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets_lambda.html)

</Quiz>

<Quiz
  qnum={60}
  total={65}
  question="On Friday evening, the checkout API of a food delivery platform triggers a latency alarm. The platform has 14 microservices. Their metrics and logs are in CloudWatch, and X-Ray tracing is enabled. The developer on call has just joined the team and does not know which services the API depends on or what was deployed that day. This developer first wants a few likely causes backed by evidence and then wants to decide where to look. Which approach fits best?"
  options={[
    'Open the project of the checkout service in Kiro, and analyze possible causes of the latency',
    'Create a CloudWatch anomaly detection model for this latency metric',
    'Start an investigation from this latency alarm in CloudWatch investigations',
    'Generate a Logs Insights query in natural language, and search the logs of the checkout service',
  ]}
  answer={2}>

**Correct: C**

**CloudWatch investigations** uses generative AI to scan the metrics, logs, and deployment events of related resources and suggests likely causes with evidence. It fits when it is not yet clear where to start. The account needs an investigation group first. The suggestions are **hypotheses**, so the developer still checks them against the data before deciding what to do.

- **Kiro**: It works from the code of the project. By default, it does not see the production metrics, the state of the other services, or the deployments of that day.
- **Anomaly detection**: It determines whether a metric is outside its usual range. The alarm already shows that the latency is abnormal, and this model does not explain why.
- **Natural language log query**: The developer must already know what to ask. The query also covers only the logs of the checkout service, not the services it depends on or the deployments of that day.

AWS documentation: [How to control what data CloudWatch investigations has access to during investigations](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Investigations-Security.html)

</Quiz>

<Quiz
  qnum={61}
  total={65}
  question="An EventBridge schedule invokes the reconciliation function of a bank every 5 minutes during the day on weekdays. The function does not run at night or on weekends. A developer created a CloudWatch alarm for it: when the maximum Duration over 5 minutes is above 20 seconds for 3 periods in a row, SNS sends a notification. All other settings keep their default values. The notifications during the day are correct, but every night the alarm shows INSUFFICIENT_DATA, and the on-call dashboard marks it as a problem. The team wants the alarm to show OK whenever the function does not run. How should the alarm be changed?"
  options={[
    'Reduce the number of evaluation periods from 3 to 1',
    'Change the treatment of missing data to notBreaching',
    'Change the treatment of missing data to breaching',
    'Switch the metric to Errors, with a threshold above 0',
  ]}
  answer={1}>

**Correct: B**

Lambda sends the Duration metric only when the function is invoked, so there are no data points at night. By default, an alarm treats missing data as missing and therefore enters `INSUFFICIENT_DATA`. With **notBreaching**, periods without data count as within the threshold, and the alarm shows `OK`. During the day, the alarm still evaluates the actual duration, so the notifications stay the same.

- **Fewer evaluation periods**: There are still no data points at night, so the alarm still enters `INSUFFICIENT_DATA`. During the day, a single slow period would already cause a notification.
- **breaching**: Periods without data then count as above the threshold, so the alarm enters `ALARM` every night and sends a notification.
- **Errors metric**: It monitors function errors, so slow runs no longer cause a notification. This metric also has no data points while the function is not invoked.

AWS documentation: [Using Amazon CloudWatch alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html)

</Quiz>

<Quiz
  qnum={62}
  total={65}
  question="A team tests an image classification function with Lambda Power Tuning. The average duration for each memory setting is as follows: 6.4 seconds with 512 MB, 3.0 seconds with 1,024 MB, 1.4 seconds with 2,048 MB, and 0.9 seconds with 4,096 MB. The function runs in the background without any requirement for completion time, and the number of invocations per month is fixed. The team wants the lowest duration cost. Which setting should it choose?"
  options={[
    '512 MB',
    '1,024 MB',
    '2,048 MB',
    '4,096 MB',
  ]}
  answer={2}>

**Correct: C**

The duration cost of Lambda depends on **memory × duration (GB-seconds)**. The four settings use 3.2, 3.0, 2.8, and 3.6 GB-seconds in that order, so 2,048 MB is the lowest with 2 × 1.4 = 2.8. CPU grows in proportion to memory. For a compute-heavy function with more memory, the shorter duration can outweigh the higher price per second.

- **512 MB**: 0.5 GB × 6.4 seconds = 3.2 GB-seconds. The price per second is the lowest, but the function runs much longer, so the total cost is higher.
- **1,024 MB**: 1 GB × 3.0 seconds = 3.0 GB-seconds, more than the 2.8 GB-seconds with 2,048 MB.
- **4,096 MB**: 4 GB × 0.9 seconds = 3.6 GB-seconds. It is the fastest, but there is no time requirement that justifies the extra cost.

AWS documentation: [Configure Lambda function memory](https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html)

</Quiz>

<Quiz
  qnum={63}
  total={65}
  question="An insurance company calculates premiums with a Regional REST API and a Lambda proxy integration. Large policies take 40 to 50 seconds. The function timeout is 2 minutes, and the logs show that every invocation succeeds, but the partner receives a 504 after about 29 seconds. The system of the partner cannot be changed. It can take the result only from the same HTTP response and waits for up to 90 seconds. Which approach fits best?"
  options={[
    'Request a higher limit for the integration timeout, and set the timeout to 60 seconds',
    'Raise the function timeout to 5 minutes, and redeploy the stage of the API',
    'Invoke the function asynchronously, and provide an endpoint that returns the calculated result',
    'Switch to an HTTP API, and keep the existing settings of the Lambda proxy integration',
  ]}
  answer={0}>

**Correct: A**

The 504 comes from the **integration timeout** of API Gateway. For a REST API it is 29 seconds by default, and it is a separate setting from the function timeout. For **Regional and private REST APIs**, you can request a higher limit, possibly in exchange for a lower account throttling quota. With 60 seconds, a calculation of 50 seconds returns in the same response, and the partner does not have to change its system.

- **Longer function timeout**: The function already finishes within its current 2 minutes. API Gateway is what cuts the connection.
- **Asynchronous with polling**: This is a common pattern for long-running work, but the partner would have to poll for the result, and its system cannot be changed.
- **HTTP API**: Its integration timeout is at most 30 seconds, while large policies take up to 50 seconds.

AWS documentation: [Amazon API Gateway quotas and important notes](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html)

</Quiz>

<Quiz
  qnum={64}
  total={65}
  question="A bank uses a group of ECS tasks that take marketing text message jobs from an SQS standard queue. Each queue message covers up to 500 customers, sending one batch takes about 2 minutes, and the visibility timeout of the queue is 5 minutes. Tasks occasionally crash while they are sending. Another task then receives the same queue message and sends the batch again from the beginning, so some customers receive the text message twice. The marketing department says that after a crash, the remaining text messages may be lost, but the batch must not be sent again. Which approach fits best?"
  options={[
    'Call DeleteMessage right after receiving a message, and then start processing',
    'Change the queue to a FIFO queue, and enable ContentBasedDeduplication',
    'Call ChangeMessageVisibility at intervals during processing to extend the timeout',
    'Raise the VisibilityTimeout attribute of the queue to 4 hours',
  ]}
  answer={0}>

**Correct: A**

When a message is deleted only after processing, another task repeats the work after a crash, which is **at-least-once** processing. The requirement here is the opposite: text messages may be lost, but the work must not be repeated. The task should therefore **delete the message first and then process it**. If it crashes, the message is no longer in the queue, and no other task sends the batch from the beginning.

- **FIFO queue**: Deduplication handles messages that are sent to the queue twice. After a crash, a message in a FIFO queue still becomes visible again when its visibility timeout expires.
- **Extending the timeout**: Sending a batch takes only about 2 minutes, so the 5-minute timeout is already enough. After a crash, nothing extends the timeout, and the message becomes visible and is sent again.
- **Longer queue timeout**: It only delays the moment when the message becomes visible again. Within 4 hours after a crash, another task still receives the message and sends the batch from the beginning.

AWS documentation: [Amazon SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)

</Quiz>

<Quiz
  qnum={65}
  total={65}
  question="A development team runs its product service on Amazon EKS, and a container finishes starting in about 8 seconds. The pods currently have only a liveness probe. It runs every 10 seconds, restarts the container after 3 failures in a row, and also checks the database connection. The team has two problems. When the database is briefly unavailable, all containers are restarted, which prolongs the recovery. When a new version is deployed, old pods still need about 90 seconds to finish export requests after they receive the termination signal, but they are always stopped by force after 30 seconds. Which two changes solve these problems? (Choose TWO)"
  options={[
    'Set a PodDisruptionBudget that keeps at least half of the pods',
    'Add a startup probe that allows up to 3 minutes for startup',
    'Move the database connection check to a readiness probe',
    'Shorten the interval of the liveness probe to 5 seconds',
    'Extend terminationGracePeriodSeconds to 120 seconds',
  ]}
  answer={[2, 4]}>

**Correct: C, E**

When a **readiness probe** fails, Kubernetes only stops sending traffic to the pod and does not restart the container, so the database check belongs there. After the termination signal, a pod has only 30 seconds to finish by default. With **terminationGracePeriodSeconds** at 120 seconds, export requests of about 90 seconds have time to complete.

- **PodDisruptionBudget**: It limits only voluntary evictions, such as those during node maintenance. It does not apply to restarts after a failed probe or to pods that are replaced when a new version is deployed.
- **Startup probe**: It suits containers that start slowly. Here, a container finishes starting in about 8 seconds, and both problems occur after startup.
- **Shorter interval**: 3 failures in a row then take only 15 seconds, so containers are restarted even earlier when the database is unavailable. The time before a forced stop does not get longer either.

AWS documentation: [Amazon EKS Best Practices Guide](https://docs.aws.amazon.com/eks/latest/best-practices/introduction.html)

</Quiz>

</ExamMode>

---

👉 Review: [Cheat Sheet and Decision Guide](./cheatsheet.md)
