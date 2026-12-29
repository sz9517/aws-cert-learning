---
sidebar_position: 7
title: Domain 4 Quiz
---

# Domain 4 Practice Questions (official-exam style)

Pick your answer first, then click **Show answer & explanation**. This page mirrors the DVA-C03 exam style: **scenario-based stems from a developer operations and optimization point of view**, testing the development details and trade-offs of **troubleshooting and optimization** — observability (CloudWatch custom metrics/alarms, Logs Insights queries, log retention, CloudWatch vs CloudTrail), distributed tracing (X-Ray annotation vs metadata, using the service map to find the slow segment, how to enable tracing), error handling (exponential backoff with jitter, idempotency, what to do about 429/Throttling, DLQ, Lambda partial batch failure reporting, retryable vs non-retryable), performance optimization (Lambda memory tuning, placing connections outside the handler, cold starts, choosing a caching layer, avoiding DynamoDB Scan), and debugging (403 permission issue vs code bug, IAM policy simulator, AI-assisted debugging still needs human verification). Options are all plausible AWS approaches (distractors are never obviously wrong), and some questions use **qualifiers** like "MOST aligned with best practice / MOST effective / MOST likely cause" to force comparison. Includes both **single-answer** and **multiple-response (Choose TWO)** questions. These are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={24}
  question="The order function of a food delivery platform writes the number of successful orders in the embedded metric format (EMF), and its logs go to CloudWatch Logs. The team needs only one alarm, on the total number of orders of the whole platform. Customer service occasionally looks up how many orders a certain member placed on a given day with each payment method. The platform has 4 payment methods, about 50,000 members place orders every day, and the team wants the cost of custom metrics to be as low as possible. How should the two fields, payment method and member ID, be written?"
  options={[
    'Payment method and member ID both only as log fields',
    'Payment method and member ID both as dimensions',
    'Member ID as a dimension, payment method only as a log field',
    'Payment method as a dimension, member ID only as a log field',
  ]}
  answer={0}>

**Correct: A**

Every combination of **dimension** values is a separate custom metric. The alarm looks only at the total number of orders, so the metric does not need to be split by these two fields. When both are written only as log fields, there is still just 1 metric, at the lowest cost. When customer service looks up a member and a payment method, it can filter the logs with **Logs Insights**.

- **Both as dimensions**: The combinations can reach 4 × 50,000 = 200,000 metrics, which costs far more than the 1 metric that is needed.
- **Member ID as a dimension**: This creates about 50,000 metrics at a high cost, and each of them counts only the orders of one member, not the total of the whole platform.
- **Payment method as a dimension**: This creates 4 metrics, which is more than needed, and none of them is the total of the whole platform. It suits cases in which each payment method has its own alarm.

AWS documentation: [Embedding metrics within logs (EMF)](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html), [CloudWatch concepts: dimensions](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html)

</Quiz>

<Quiz
  qnum={2}
  total={24}
  question="The payment machines of a parking garage look up fees through API Gateway. If any single response takes longer than 10 seconds, the machine crashes and someone must restart it on site. At peak times the API receives about 2,000 requests every 5 minutes, and normal responses take less than 300 milliseconds. The team monitors the Latency metric with a period of 5 minutes and must notify the maintenance staff even if only one crash happens. Which statistic should the alarm use?"
  options={[
    'Average',
    'Maximum',
    '99.9th percentile (p99.9)',
    '99th percentile (p99)',
  ]}
  answer={1}>

**Correct: B**

A single slow response is only 0.05% of 2,000 requests. **Maximum** takes the slowest request in the period, so one occurrence is enough to exceed the threshold of 10 seconds. **Percentiles** are useful to observe the experience of most users, but they leave out the slowest small share.

- **Average**: One response of 10 seconds spread over 2,000 requests raises the average by only about 5 milliseconds, far below the threshold.
- **p99.9**: It leaves out the slowest 0.1%, which is 2 requests. With only one slow response, the value stays below 300 milliseconds.
- **p99**: It leaves out the slowest 1%, which is 20 requests, so a single slow response does not show up in the value.

AWS documentation: [CloudWatch statistics definitions](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html), [API Gateway metrics and dimensions](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html)

</Quiz>

<Quiz
  qnum={3}
  total={24}
  question="One Lambda function handles all 12 routes of a ticket booking API. Its logs go to CloudWatch Logs in JSON format, with fields such as level, route, and durationMs. An alarm shows that errors have increased in the past 30 minutes. The developer on call first wants to know which routes have the most errors, and then decide where to look. Which query should run first in Logs Insights?"
  options={[
    'filter level = \'ERROR\' | stats max(durationMs) by bin(5m)',
    'filter level = \'ERROR\' | sort @timestamp desc | limit 50',
    'filter level = \'ERROR\' | stats count(*) by route',
    'filter level = \'ERROR\' | stats count(*) by bin(5m)',
  ]}
  answer={2}>

**Correct: C**

`filter` keeps only the error logs, and `stats count(*) by route` then counts them per **route**, which shows where the errors are concentrated. The **field used for grouping** must match the question to be answered, and here the question is about routes, not about time.

- **Longest duration per time slot**: It lists the slowest failed request for every 5 minutes. This helps when timeouts are suspected, but it gives no error count per route.
- **Latest 50 entries**: It lists only the latest 50 error entries. This helps to look at details, but it does not count the errors per route.
- **Count per time slot**: It lists the number of errors for every 5 minutes. This helps to find out when the errors started, but not which routes are affected.

AWS documentation: [CloudWatch Logs Insights query syntax](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html), [Analyzing log data with CloudWatch Logs Insights](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html)

</Quiz>

<Quiz
  qnum={4}
  total={24}
  question="A Node.js Lambda function has its log format set to JSON, and the log group has a retention of 90 days. Of the cost of this log group, 90% is log ingestion and only 10% is storage. A sample shows that most of the content is messages that the code writes with console.info, but the staff on call only look at WARN and ERROR. The team wants to reduce the cost without changing the code. Which approach is most effective?"
  options={[
    'Shorten the retention of the log group to 7 days',
    'Set the system log level of the function to WARN',
    'Export the logs to S3 every day, and delete them from the log group',
    'Set the application log level of the function to WARN',
  ]}
  answer={3}>

**Correct: D**

Ingestion is charged by the **amount of data** written to CloudWatch Logs, so the function must send less. With the **application log level** set to WARN, Lambda no longer sends DEBUG and INFO messages, while WARN and ERROR messages are kept as before.

- **Shorter retention**: This affects only the storage cost and saves 10% at most. The ingestion cost, which is 90%, stays the same.
- **System log level**: It affects only the records of the Lambda platform itself, such as the start and end of each invocation. The INFO messages from the code are still sent.
- **Export to S3**: The logs must be written to the log group before they can be exported, so the ingestion cost remains. Only the storage cost, which is 10%, goes down.

AWS documentation: [Using CloudWatch Logs with Lambda](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs.html)

</Quiz>

<Quiz
  qnum={5}
  total={24}
  question="An account has only one CloudTrail trail. It was created one year ago, records only the write data events of all S3 buckets, and its log files have been kept in S3 ever since. The auditors can use only CloudTrail data. For which two of these operations can they still find out who performed them? (Choose TWO)"
  options={[
    'Four months ago: deletion of a DynamoDB table',
    'Yesterday: download of an object from an S3 bucket',
    'Four months ago: deletion of an object in an S3 bucket',
    'Last week: change of an inbound security group rule',
    'Yesterday: invocation of a Lambda function',
  ]}
  answer={[2, 3]}>

**Correct: C, D**

**Management events** appear in the event history automatically for 90 days and need no trail, so the security group change of last week can be found. **Data events** are not recorded by default. This trail has recorded the write events of S3 for one year, so the object deletion of four months ago can be found as well.

- **Deletion of a DynamoDB table**: Deleting a table is a management event. This trail does not record it, and the event history covers only 90 days.
- **Download of an S3 object**: Downloading an object (GetObject) is a read data event, and this trail records only write events.
- **Invocation of a Lambda function**: Invoking a function (Invoke) is a data event of Lambda. It is not recorded by default, and this trail covers only S3.

AWS documentation: [Logging data events](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html), [Working with CloudTrail event history](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html)

</Quiz>

<Quiz
  qnum={6}
  total={24}
  question="The quote API of a travel website takes 1.3 seconds to respond on average. The timeline of the X-Ray traces shows that the Lambda function has no Initialization subsegment and calls three external APIs one after another. It first gets a region code for the name of the city (700 milliseconds), then looks up flights with this code (250 milliseconds), and finally looks up fares for these flights (250 milliseconds). The remaining processing takes about 100 milliseconds. Users search for about 50 cities, the region codes rarely change, and flights and fares are updated all the time. Which change shortens the response time the most?"
  options={[
    'Set up provisioned concurrency for the function',
    'Cache the responses of the slowest external API',
    'Double the memory allocated to the function',
    'Send the external calls in parallel in the function',
  ]}
  answer={1}>

**Correct: B**

Getting the region code is **the slowest step**. Its result rarely changes, and users search for only about 50 cities, so it is a good fit for a **cache**. A cache hit saves about 700 milliseconds, and the response takes about 250 + 250 + 100 = 600 milliseconds.

- **Provisioned concurrency**: It solves cold starts, but the traces have no Initialization subsegment, so these requests did not spend time on initialization.
- **Double memory**: More memory brings more CPU, but the function spends most of its time waiting for external APIs. Only the processing of about 100 milliseconds is affected.
- **Parallel calls**: The flight lookup needs the region code, and the fare lookup needs the flights that were found, so these calls must be sent one after another. It works very well when the three calls do not depend on each other.

AWS documentation: [X-Ray concepts](https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html), [Best practices for working with AWS Lambda functions](https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html)

</Quiz>

<Quiz
  qnum={7}
  total={24}
  question="An insurance quote service records traces with the X-Ray SDK. Developers can already find slow traces by service name and response time, but the traces do not show the conditions that were sent to the pricing engine. These conditions are a deeply nested JSON document of about 10 KB, which is different for every quote. The team wants to see the full content in the trace details. Which approach fits best?"
  options={[
    'Add metadata to the subsegment in the code',
    'Add annotations to the subsegment in the code',
    'Create an X-Ray group with a filter expression',
    'Add a sampling rule with a higher fixed rate',
  ]}
  answer={0}>

**Correct: A**

**Metadata** can hold data of any type, including nested JSON objects. It is visible in the trace details but is not **indexed**. The developers can already find the traces by other conditions and do not need to filter by this content, so metadata is enough.

- **Annotations**: Their values can only be short strings, numbers, or Boolean values, so a nested JSON document of about 10 KB does not fit. They are the right choice for filtering traces by a simple value such as the customer tier.
- **X-Ray group**: A group collects existing traces that match a filter expression. It does not add the quote conditions to the traces.
- **Sampling rule**: This keeps more traces, but each trace still does not contain the quote conditions.

AWS documentation: [Adding annotations and metadata with the X-Ray SDK](https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-nodejs-segment.html), [X-Ray concepts](https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html)

</Quiz>

<Quiz
  qnum={8}
  total={24}
  question="A Lambda function written in Python already has X-Ray active tracing enabled. The traces show how long the function itself runs, but not how long each of its calls to DynamoDB and Amazon S3 takes. An external vendor delivers the code, and the team cannot modify it, but the team can change the function configuration. The team wants the traces to show the duration of these downstream calls. Which approach fits best?"
  options={[
    'Add the ADOT Lambda layer, and set the AWS_LAMBDA_EXEC_WRAPPER environment variable',
    'Enable CloudWatch Lambda Insights, and add its extension layer to the function',
    'Add an X-Ray sampling rule, and set the fixed rate for this function to 100%',
    'Add the X-Ray SDK to the deployment package, and wrap the AWS SDK clients in the code',
  ]}
  answer={0}>

**Correct: A**

Active tracing records only the run of the function itself. Downstream calls become subsegments in the trace only after **instrumentation**. The **ADOT layer** uses a wrapper script to instrument the AWS SDK automatically when the function starts, so only the function configuration changes.

- **Lambda Insights**: It collects system metrics such as CPU, memory, and network usage for each invocation. It does not add individual downstream calls to the traces.
- **Sampling rule**: More requests would be traced, but the content of each trace stays the same, still without the duration of the downstream calls.
- **X-Ray SDK**: This requires code changes and a new package, but the team cannot modify the vendor code. The X-Ray SDK is also in maintenance mode.

AWS documentation: [Using AWS X-Ray with Lambda](https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html), [OpenTelemetry in CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OpenTelemetry-Sections.html)

</Quiz>

<Quiz
  qnum={9}
  total={24}
  question="A shipping cost API uses an API Gateway REST API that invokes a Lambda function synchronously. The integration timeout is the default 29 seconds, and the function timeout is 60 seconds. Each call from the function to the carrier's API waits at most 5 seconds. After a failed call, the function retries with exponential backoff and jitter. It waits at most 1 second before the first retry, and the wait limit then doubles each time, up to 8 seconds. All other processing takes 1 second. If the carrier never responds, the function must return its own error before the integration times out. What is the highest total number of attempts, including the first one, that can be configured?"
  options={[
    '3 attempts',
    '4 attempts',
    '5 attempts',
    '6 attempts',
  ]}
  answer={1}>

**Correct: B**

In the worst case, every call takes the full 5 seconds and every wait reaches its limit. Four attempts need 4 × 5 + (1 + 2 + 4) + 1 = 28 seconds, which is within 29 seconds. Five attempts need 5 × 5 + (1 + 2 + 4 + 8) + 1 = 41 seconds. **Jitter** spreads out the retries of different clients, but the **longest possible time** must be calculated with the wait limits.

- **3 attempts**: This adds one more wait after the last attempt. Four attempts would then seem to take 20 + 15 + 1 = 36 seconds, so one attempt too few is configured.
- **5 attempts**: This counts only the calls and the other processing, 5 × 5 + 1 = 26 seconds, and leaves out up to 15 seconds of waits between the attempts.
- **6 attempts**: This counts only the waits and the other processing, (1 + 2 + 4 + 8 + 8) + 1 = 24 seconds, and leaves out up to 5 seconds for each call.

AWS documentation: [Amazon API Gateway quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html), [Error retries and exponential backoff in AWS](https://docs.aws.amazon.com/general/latest/gr/api-retries.html)

</Quiz>

<Quiz
  qnum={10}
  total={24}
  question="A weather API is offered through an API Gateway REST API. The API key of one partner belongs to a usage plan that allows 50 requests per second, a burst of 100 requests, and 300,000 requests per month. The partner sends about 15,000 requests per day, and the first 20 days of this month went well. Since day 21, every request receives HTTP 429, even at night when the partner sends only 1 request per minute. Which action lets this partner call the API again this month?"
  options={[
    'Raise the monthly request quota of the usage plan',
    'Raise the rate and burst limits of the usage plan',
    'Raise the default throttling limits of the API stage',
    'Add exponential backoff with jitter to the partner client',
  ]}
  answer={0}>

**Correct: A**

In 20 days the partner sent about 15,000 × 20 = 300,000 requests and used up the **monthly quota** of the usage plan. API Gateway returns 429 both for **throttling** and for an **exhausted quota**. A throttled request succeeds when it is sent again a little later. An exhausted quota lasts until the count starts again next month or the API owner raises the quota.

- **Rate and burst limits**: One request per minute is far below 50 per second and is still rejected, so the rate is not what blocks the requests.
- **Stage throttling limits**: They limit requests per second and bursts on the stage, but the partner is rejected even at very low traffic.
- **Exponential backoff with jitter**: Backoff gets a client through brief throttling. Here the monthly quota is used up, so further requests this month still receive 429.

AWS documentation: [Usage plans and API keys for REST APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html), [Gateway response types for API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html)

</Quiz>

<Quiz
  qnum={11}
  total={24}
  question="Payment orders reach a Lambda function through an SQS standard queue. The function calls the API of a payment provider to charge the customer and then writes the returned transaction number to a database. Occasionally the charge succeeds, but the function times out before it writes to the database. When the message reappears, the customer is charged again. The API of the provider accepts an idempotency key: when a request is sent again with the same key, the customer is not charged again and the first result is returned. The team wants retries that do not charge twice and that still write the transaction number to the database in the end. Which approach fits best?"
  options={[
    'Record the order number with a conditional write before the charge, and skip existing ones',
    'Send the Lambda request ID as the idempotency key with every charge request',
    'Send the payment order number as the idempotency key with every charge request',
    'Record the order number in a table after the charge, and check the table before each charge',
  ]}
  answer={2}>

**Correct: C**

The charge happens in an external system and cannot share a transaction with the database write. When a business identifier that stays the same on every retry is sent to the provider as the **idempotency key**, the retry receives the result of the first charge, and the function can go on to write the transaction number.

- **Record before the charge**: An order that timed out after the charge already has a record, so the retry skips it and the transaction number is never written to the database.
- **Lambda request ID**: When the message reappears, it causes a new invocation with a different request ID, so the provider treats it as another payment.
- **Record after the charge**: If the function times out between the charge and the record, the retry finds no record and charges again.

AWS documentation: [Error handling and automatic retries in Lambda](https://docs.aws.amazon.com/lambda/latest/dg/invocation-retries.html), [Using Lambda with Amazon SQS](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html)

</Quiz>

<Quiz
  qnum={12}
  total={24}
  question="A developer rewrote a Lambda function that uses an SQS standard queue as its event source. The function now processes the messages one by one, catches exceptions, and finally lists the IDs of the failed messages under batchItemFailures in its response. A batch has up to 10 messages, and the queue has a dead-letter queue. Since the deployment, everything works when a whole batch succeeds. As soon as one message fails, all messages of the same batch reappear and are processed several times, and some messages that were already processed successfully end up in the dead-letter queue. The function always finishes normally within a few seconds. What is the most likely cause?"
  options={[
    'The maxReceiveCount value in the redrive policy of the queue is set to 1',
    'The visibility timeout of the queue is shorter than the function timeout',
    'The itemIdentifier field name is misspelled in the function response',
    'ReportBatchItemFailures is not enabled on the event source mapping',
  ]}
  answer={2}>

**Correct: C**

The function finishes normally, yet messages reappear. This shows that Lambda reads the list of failures in the response, so **ReportBatchItemFailures** is enabled. When the field name `itemIdentifier` in this list is misspelled, Lambda cannot tell which message failed and treats **the whole batch as failed**, so messages that already succeeded are processed again as well. When a whole batch succeeds, the list is empty, and everything works.

- **maxReceiveCount of 1**: Messages would then move to the dead-letter queue after one failed attempt and would not be processed several times.
- **Short visibility timeout**: This makes messages reappear while they are still being processed, whether or not the batch contains a failed message. Here the function finishes within a few seconds, and everything works when a whole batch succeeds.
- **ReportBatchItemFailures not enabled**: Without it, Lambda ignores the list in the response. The function finishes normally, so the whole batch is deleted from the queue and does not reappear.

AWS documentation: [Handling errors for an SQS event source in Lambda](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html)

</Quiz>

<Quiz
  qnum={13}
  total={24}
  question="An EventBridge rule invokes an invoice function asynchronously. A few events still fail after two retries and then disappear. The team wants failed events to go to an SQS queue, and a single message must contain the original event, the error type, and the stack trace so that the event can be analyzed and sent again. Events that were processed successfully must not appear in the queue. Which configuration fits best?"
  options={[
    'Set a dead-letter queue on the rule target that points to the SQS queue',
    'Set a dead-letter queue on the function that points to the SQS queue',
    'Create an archive on the event bus, and replay it to the SQS queue',
    'Set an on-failure destination on the function that points to the SQS queue',
  ]}
  answer={3}>

**Correct: D**

An **on-failure destination** for asynchronous invocations receives a JSON record with the original event (`requestPayload`) and the error that the function returned (`responsePayload`), such as the error type, message, and stack trace. Events that were processed successfully are not sent there.

- **Rule target dead-letter queue**: It collects events that EventBridge could not deliver. Here the events reached the function, and the function itself failed.
- **Function dead-letter queue**: The message body is the original event, and the attributes hold only the request ID, an error code, and part of the error message. There is no stack trace.
- **Archive and replay**: A replay sends every event from the period, including the ones that were processed successfully, and the messages carry no error information.

AWS documentation: [Capturing records of Lambda asynchronous invocations](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html)

</Quiz>

<Quiz
  qnum={14}
  total={24}
  question="A Step Functions workflow uses a Task state to invoke a Lambda function that creates a shipment for an order. When the address format is wrong, the function throws InvalidAddress. When the carrier is temporarily busy, it throws CarrierBusy. An address error must not be retried and must go straight to the manual handling state. When the carrier is busy, the call must be retried up to 4 times with growing intervals, and if it still fails, it must also go to the manual handling state. Which settings should the Task state include? (Choose TWO)"
  options={[
    'In Retry, match CarrierBusy with a MaxAttempts of 4 and a BackoffRate of 2',
    'In Retry, match States.Timeout with a MaxAttempts of 4 and a BackoffRate of 2',
    'In Retry, match States.ALL with a MaxAttempts of 4 and a BackoffRate of 2',
    'In Catch, match InvalidAddress with Next set to the manual handling state',
    'In Catch, match States.ALL with Next set to the manual handling state',
  ]}
  answer={[0, 4]}>

**Correct: A, E**

Retry lists only the **transient error**: CarrierBusy is retried up to 4 times, and the backoff rate makes the intervals grow. **Catch** with `States.ALL` covers both cases: InvalidAddress, which is not retried, and CarrierBusy after its retries are used up. Step Functions applies Retry first and then Catch.

- **Retry with States.Timeout**: It matches a timeout of the state. When the function throws CarrierBusy, there would be no retry.
- **Retry with States.ALL**: States.ALL also covers InvalidAddress, so an address error would be retried 4 times first, although it must not be retried.
- **Catch with InvalidAddress**: After the retries are used up, the error name is CarrierBusy. This rule does not match it, and the whole execution fails.

AWS documentation: [Handling errors in Step Functions workflows](https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html)

</Quiz>

<Quiz
  qnum={15}
  total={24}
  question="An operations engineer examines a Lambda function that is configured with 512 MB of memory and processes one file of about 80 MB in each invocation. In one log stream, the REPORT lines of five consecutive invocations show Max Memory Used values of 160, 245, 330, 415, and 500 MB, and the next invocation is terminated because it runs out of memory. In a new execution environment, the value starts at 160 MB again and grows by the same amounts. Which change fixes the root cause?"
  options={[
    'Move the variable that stores file content from global scope into the handler',
    'Move the code that creates the SDK client from the handler to global scope',
    'Raise the memory setting of the function from 512 MB to 1,024 MB',
    'Raise the ephemeral storage setting of the function from 512 MB to 1,024 MB',
  ]}
  answer={0}>

**Correct: A**

Lambda reuses an **execution environment**, and global variables keep their content between invocations. Usage grows by about 85 MB each time, close to the size of one file, and starts over in a new environment. This shows that the code keeps the content of every file in a **global variable**. A variable that is declared in the handler can be released when the invocation ends.

- **Client in global scope**: This saves the time to create the client on each invocation, but the accumulated file content stays in memory.
- **More memory**: Usage grows by about 85 MB per invocation, so 1,024 MB only delays the failure. The 11th invocation reaches about 1,010 MB, and the 12th runs out of memory again.
- **More ephemeral storage**: This is the size of `/tmp`, which is configured separately from memory. The log lines show that memory is what runs out.

AWS documentation: [Lambda execution environment](https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html), [Configure Lambda function memory](https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html)

</Quiz>

<Quiz
  qnum={16}
  total={24}
  question="A PostgreSQL database installed on Amazon EC2 accepts at most 500 connections and starts to refuse new ones at peak. All connections come from one Lambda function. It creates a connection pool outside the handler, the pool always opens 10 connections, and each invocation runs three queries one after another. At peak, 80 execution environments run at the same time. All requests at peak must be processed, and the database host cannot be upgraded. Which approach fits best?"
  options={[
    'Set the reserved concurrency of the function to 50',
    'Set the size of each connection pool to 1 connection',
    'Add RDS Proxy between the function and the database',
    'Move the code that creates the connection pool into the handler',
  ]}
  answer={1}>

**Correct: B**

In the default concurrency mode, a Lambda **execution environment** processes one request at a time, and the queries run one after another, so 1 connection is enough. The total drops from 80 × 10 = 800 connections to 80 × 1 = 80, which is below the limit of 500, and the benefit of **connection reuse** remains.

- **Reserved concurrency of 50**: Connections drop to 50 × 10 = 500, but requests beyond 50 concurrent executions are throttled, and all requests at peak must be processed.
- **RDS Proxy**: It supports Amazon RDS and Aurora databases and cannot proxy a PostgreSQL database that is installed on EC2.
- **Pool in the handler**: Each invocation would still open 10 connections, so 80 at the same time still make 800, and every invocation spends time on creating them.

AWS documentation: [Understanding Lambda function scaling](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html), [Amazon RDS Proxy](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html)

</Quiz>

<Quiz
  qnum={17}
  total={24}
  question="A Lambda function written in Java mounts Amazon EFS to read dictionary files, and the API Gateway integration currently invokes $LATEST directly. A new execution environment takes 7 seconds to initialize. About 30 requests run concurrently during office hours, and users complain every morning that the service is slow. The team accepts a fixed cost during office hours, wants requests in that period to run without waiting for initialization, and will keep using EFS. Which actions should the team take? (Choose TWO)"
  options={[
    'Configure reserved concurrency above the usual usage of the function',
    'Point the API Gateway integration to an alias of the function',
    'Create an alias for the function, and configure provisioned concurrency on it',
    'Enable SnapStart on the function, and publish a new version',
    'Invoke the function once every 5 minutes with a scheduled rule',
  ]}
  answer={[1, 2]}>

**Correct: B, C**

**Provisioned concurrency** initializes execution environments in advance. It must be configured on a **version or alias** of the function, not on `$LATEST`. The API Gateway integration must also point to the same alias, so that requests use these environments.

- **Reserved concurrency**: It reserves part of the concurrency limit for the function, but the environments still start to initialize when requests arrive.
- **SnapStart**: It does not support functions that mount EFS, and this function will keep using EFS.
- **Periodic invocation**: One invocation usually keeps only one environment available, so the other concurrent requests still wait for initialization.

AWS documentation: [Configuring provisioned concurrency for a function](https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html), [Improving startup performance with Lambda SnapStart](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html)

</Quiz>

<Quiz
  qnum={18}
  total={24}
  question="A shopping website caches product data in ElastiCache for Valkey. Every day at 08:00, a scheduled job loads 20,000 products at once, and every key has a TTL of 1 hour. After a key expires, the next request for that product reloads it from the database. From 09:00 on, about once an hour, the database CPU jumps from 20% to 95% and returns to normal after a few minutes. Product data may be at most 1 hour old, and the team does not want to add resources. Which approach fits best?"
  options={[
    'Write to the cache on every database update, and keep the TTL at 1 hour',
    'Add one more read replica node to each shard of the Valkey cluster',
    'Set the TTL of each key to a random value between 30 and 60 minutes',
    'Extend the TTL of every key from 1 hour to a uniform 4 hours',
  ]}
  answer={2}>

**Correct: C**

The 20,000 keys are written at the same time with the same TTL, so they also expire at the same time, and many requests reach the database together. A **random difference (jitter)** in the TTL spreads out the expirations. The maximum stays at 60 minutes, so the data is never more than 1 hour old.

- **Write-through**: Only updated products get a new TTL. The other keys still expire at the same time, so the spikes remain.
- **More replica nodes**: Expired keys are missing on the replicas too, so the requests still reach the database, and this adds resources.
- **Longer TTL**: Product data could be up to 4 hours old, which exceeds the 1-hour limit, and all keys would still expire together.

AWS documentation: [Caching strategies for ElastiCache](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)

</Quiz>

<Quiz
  qnum={19}
  total={24}
  question="A retail chain keeps the settings of its 400 stores in a DynamoDB table. Each item is about 500 bytes, the partition key is storeId, and there is no sort key. A scheduled function reads the settings of all stores once an hour and accepts eventually consistent reads. The team does not want to change the table design and wants to consume as little read capacity as possible. Which approach fits best?"
  options={[
    'Create a GSI, and read all items from it with Query',
    'Read each item with parallel GetItem requests',
    'Read all items with several BatchGetItem requests',
    'Read the whole table with a Scan operation',
  ]}
  answer={3}>

**Correct: D**

A Scan **adds up** the size of the data that it reads and then rounds up to units of 4 KB. 400 × 500 bytes is about 195 KB, which rounds up to 49 units, so an eventually consistent Scan uses only 49 × 0.5 = 24.5 RCUs and stays within the 1 MB limit of a single request. When the data of a whole **small table** is needed every time, a Scan reads no unnecessary items.

- **GSI and Query**: All items would first need an attribute with the same value so that one Query can read them. This changes the table design and adds write and storage costs for the index.
- **Parallel GetItem**: Parallel requests save time, but each item still uses 0.5 RCU, which makes 200 RCUs in total.
- **BatchGetItem**: Each item is rounded up to 4 KB separately and uses 0.5 RCU, so 400 items need 200 RCUs.

AWS documentation: [Capacity unit consumption for read operations](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html), [Scanning tables in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html)

</Quiz>

<Quiz
  qnum={20}
  total={24}
  question="A reporting function runs in private subnets of a VPC and reads objects from an S3 bucket in the same account through an S3 gateway endpoint. Every request receives AccessDenied. On a laptop, a developer assumes the same execution role and uses the same code to read the same object, and the request succeeds. Which setting is the most likely cause?"
  options={[
    'The service control policy of the organization does not let this account read from S3',
    'The identity policy of the execution role does not allow reads from this bucket',
    'The key policy of the KMS key for this bucket does not let the execution role decrypt',
    'The endpoint policy of the gateway endpoint does not allow access to this bucket',
  ]}
  answer={3}>

**Correct: D**

The role, the object, and the code are the same in both requests. Only the **network path** differs. Requests from the function go through the gateway endpoint and must also pass its **endpoint policy**. The laptop does not use this endpoint, so the policy does not affect it.

- **Service control policy (SCP)**: It limits the roles in this account, so a read with the same role from the laptop would be denied too.
- **Identity policy of the role**: The developer assumed the same role and the read succeeded, so the role itself has the permission.
- **KMS key policy**: If the role could not decrypt, reading the same object from the laptop would fail too.

AWS documentation: [Gateway endpoints for Amazon S3](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html), [Gateway endpoints](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html)

</Quiz>

<Quiz
  qnum={21}
  total={24}
  question="The access logs of the ALB of a website are stored only in S3. A customer reports 502 errors on the afternoon of the 12th of last month. The developers must find out which URLs were affected and which target each request was sent to. The team does this kind of search only a few times a year. Which approach fits best?"
  options={[
    'Create a table for the logs in Amazon Athena and filter them with SQL',
    'Create a domain in Amazon OpenSearch Service, import the logs, and search them',
    'Open the event history in AWS CloudTrail and filter it by time',
    'Select the log group in CloudWatch Logs Insights and filter it with a query',
  ]}
  answer={0}>

**Correct: A**

**Athena** queries log files directly in S3 with SQL. The developers create a table for the ALB log format and then filter by time and status code. It charges for the **data scanned by each query**, so there are no servers to maintain or pay for in between.

- **OpenSearch Service**: It works, but the logs would first have to be imported, and the domain costs money all the time. It pays off when logs are searched every day.
- **CloudTrail event history**: It records who did what with AWS resources. It does not contain the requests of visitors to a website or the responses.
- **CloudWatch Logs Insights**: It queries log groups in CloudWatch Logs, and these access logs are stored only in S3.

AWS documentation: [Querying Application Load Balancer logs with Athena](https://docs.aws.amazon.com/athena/latest/ug/application-load-balancer-logs.html)

</Quiz>

<Quiz
  qnum={22}
  total={24}
  question="A developer needs to look up one order. The data is in an RDS for PostgreSQL database in a private subnet. The VPC has no EC2 instances, and the team does not want to create a server or a VPN for a single query. The developer is already signed in to the AWS Management Console and may change the security group of the database. Which approach is the fastest?"
  options={[
    'Forward a port with Systems Manager Session Manager and run psql locally',
    'Connect to a bastion host in a public subnet and run psql there',
    'Create a VPC environment in AWS CloudShell and run psql there',
    'Connect to the VPC with AWS Client VPN and run psql locally',
  ]}
  answer={2}>

**Correct: C**

**CloudShell** can start inside a VPC and subnet that you choose, which gives you a terminal within the VPC. `psql` is already installed. Once the security group of the database allows port 5432 from the security group of the CloudShell environment, the developer can query it, and no server is left to maintain afterwards.

- **Port forwarding with Session Manager**: The traffic has to pass through an instance with the SSM Agent. This VPC has none, and the team does not want to create one. It suits a VPC that already contains a managed instance.
- **Bastion host**: The team would have to create and maintain a server and keep the keys for logging in to it.
- **Client VPN**: Certificates, an endpoint, and authorization rules would have to be prepared first, which is too much for a single query. It suits many people who connect to the VPC every day.

AWS documentation: [Using AWS CloudShell in Amazon VPC](https://docs.aws.amazon.com/cloudshell/latest/userguide/using-cshell-in-vpc.html), [Software installed in CloudShell](https://docs.aws.amazon.com/cloudshell/latest/userguide/vm-specs.html)

</Quiz>

<Quiz
  qnum={23}
  total={24}
  question="A document website uses a lifecycle rule to move contracts to S3 Glacier Flexible Retrieval after one year. Now, when users download an old contract, GetObject returns the error InvalidObjectState. Users can wait a few hours for the download. How should the application be changed?"
  options={[
    'Extend the validity of the presigned URL and ask the user to download later',
    'Retry GetObject with exponential backoff and notify the user when it succeeds',
    'Call GetObject in parts with the Range header and join the parts',
    'Call RestoreObject and notify the user after the restore completion event',
  ]}
  answer={3}>

**Correct: D**

Objects archived in Glacier Flexible Retrieval cannot be read directly. **RestoreObject** first creates a temporary copy, which usually takes 3 to 5 hours with a standard retrieval. When the copy is ready, S3 sends the event **`s3:ObjectRestore:Completed`**, and the application can tell the user to download the file.

- **Longer presigned URL**: The validity of the URL has nothing to do with the archive. Without a restore request, the object stays unreadable no matter how long the user waits.
- **Retries with exponential backoff**: This is not a temporary error. Until a restore is requested, every retry fails.
- **Reading parts with Range**: Reading in parts speeds up downloads of large objects, but not even a small part of an archived object can be read.

AWS documentation: [Restoring an archived object](https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects.html)

</Quiz>

<Quiz
  qnum={24}
  total={24}
  question="A system where users submit applications stores the uploaded attachments on the EBS volume of its EC2 instance. As traffic grew, the team moved to an ALB with four identical instances. Since then, users sometimes get a file not found message when they open an attachment they have just uploaded, and reviewers often cannot open attachments either. How should this be fixed?"
  options={[
    'Turn on sticky sessions for the ALB target group',
    'Store the attachments in Amazon S3 and let every instance read them there',
    'Take a snapshot of the EBS volumes every hour and restore it to each instance',
    'Change the EBS volumes to io2 and provision more IOPS',
  ]}
  answer={1}>

**Correct: B**

Each instance has its own EBS volume, so an attachment exists only on the instance that handled the upload. A request that goes to another instance cannot find it. With **shared storage (S3)** that every instance can read, it no longer matters which instance gets the request.

- **Sticky sessions**: They only keep the same user on the same instance. Reviewers can still reach a different one, and the attachments can no longer be read once that instance is replaced.
- **Hourly snapshots**: New attachments would reach the other instances only with the next restore, and each restore would replace the files that an instance received itself.
- **Faster EBS volumes**: Speed is not the problem. The file is simply not on the disk of that instance, no matter how fast it can be read.

AWS documentation: [Amazon EBS volumes](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html), [What is Amazon S3?](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html)

</Quiz>

Domain 4 complete! You have finished all four DVA domains. Next, take the full mock exam.
