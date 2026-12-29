---
sidebar_position: 8
title: Domain 1 Quiz
---

# Domain 1 Practice Questions (official-exam style)

Pick your answer first, then click **Show answer & explanation**. This page mirrors the DVA-C03 exam style: **scenario-based stems from a developer point of view**, testing **development details and trade-offs** (concurrency, version aliases, retries, cold starts, integration choices, index design, consistency, event-driven flows) rather than the pure architecture selection of SAA. Options are all plausible AWS approaches (distractors are never obviously wrong), and some questions use **qualifiers** like "with the LEAST code change / MOST aligned with best practice / MOST cost-effectively" to force comparison. Includes both **single-answer** and **multiple-response (Choose TWO)** questions. These are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={22}
  question="An AWS account has a Lambda concurrency limit of 1,000 in the Tokyo Region. The order function has 300 reserved concurrency. The payment function has 200 reserved concurrency, and 100 of that is also configured as provisioned concurrency. The report function has no reserved concurrency, only 50 provisioned concurrency, and its usage never exceeds that number. The other functions have no concurrency settings. What is the maximum concurrency that these other functions can use in total at peak?"
  options={[
    '350',
    '400',
    '450',
    '500',
  ]}
  answer={2}>

**Correct: C**

Reserved concurrency is subtracted from the account limit first. When a function has **reserved concurrency**, its **provisioned concurrency** is already included in that number. For a function without reserved concurrency, provisioned concurrency takes capacity directly from the shared pool. The result is 1,000 − 300 − 200 − 50 = 450.

- **350**: This is 1,000 − 300 − 200 − 100 − 50. The 100 provisioned concurrency of the payment function is already part of its reserved concurrency and must not be subtracted again.
- **400**: This is 1,000 − 300 − 200 − 100. It subtracts the provisioned concurrency of the payment function twice and misses the 50 of the report function.
- **500**: This is 1,000 − 300 − 200. It misses the 50 provisioned concurrency of the report function, which is always allocated and not available to other functions.

AWS documentation: [Understanding Lambda function scaling](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html), [Configuring provisioned concurrency](https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html)

</Quiz>

<Quiz
  qnum={2}
  total={22}
  question="An insurance company runs its premium calculator on an API Gateway REST API with one Lambda function. Every release changes both the request model and the function code, and the API is redeployed. The company requires that when production has a problem, the on-call engineer only switches the prod stage back to an earlier API deployment and does nothing else. Both the API definition and the function code must then return to their state at that time. How should the integration of the REST API be configured?"
  options={[
    'Point to the function ARN without a qualifier, and update the function code in each release',
    'Point to the ARN of a published function version, and change it to the new version in each release',
    'Point to the ARN of the prod alias of the function, and move the alias to the new version in each release',
    'Pass the function version in a stage variable, and update the value of the variable in each release',
  ]}
  answer={1}>

**Correct: B**

An API deployment is a **snapshot** of the API definition, including the ARN that the integration points to. When the integration contains the ARN of a **published version**, switching back to an earlier deployment invokes the version of that time. The code of a published version never changes, so both parts return to their earlier state together.

- **ARN without a qualifier**: This invokes `$LATEST`, which is the most recently updated code. Switching the deployment does not change it.
- **prod alias**: The API deployment snapshot does not record which version the alias points to. After the switch, the alias still points to the new version, and the engineer would also have to move the alias.
- **Stage variable**: The value belongs to the stage, not to the deployment snapshot. After the switch, the variable still holds the new version number.

AWS documentation: [Manage Lambda function versions](https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html)

</Quiz>

<Quiz
  qnum={3}
  total={22}
  question="A Lambda function written in Node.js 24 is invoked only a few dozen times a day and has a cold start of about 4 seconds. Outside the handler it connects to four external services one after another, but a request usually needs only one of them. The unzipped deployment package is 180 MB, and most of it is packages that the code does not import. The team does not accept any approach that costs money while the function is idle. Which actions shorten the response time of a cold start? (Choose TWO)"
  options={[
    'Connect to a service when it is first used, and keep the connection in a global variable',
    'Rebuild the package with a bundler, and keep only the modules that the code imports',
    'Publish a version, create an alias for it, and set provisioned concurrency on the alias',
    'Enable SnapStart, and invoke the published version of the function through an alias',
    'Move all dependencies to a Lambda layer, and reference the layer from the function',
  ]}
  answer={[0, 1]}>

**Correct: A, B**

A cold start spends most of its time downloading the package and running the initialization code. With **lazy initialization**, most requests wait for only one connection, and later invocations in the same execution environment reuse the connection in the global variable. A **smaller deployment package** takes less time to download and unpack. Neither action costs money while the function is idle.

- **Provisioned concurrency**: It removes most cold starts, but the prepared execution environments cost money even when they are idle, which the team does not accept.
- **SnapStart**: This feature supports Java, Python, and .NET. It does not support Node.js.
- **Lambda layer**: Layer contents must still be downloaded and unpacked during a cold start. The unused packages are still there, so the total size does not change.

AWS documentation: [Best practices for working with Lambda functions](https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html), [Understanding the Lambda execution environment lifecycle](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html)

</Quiz>

<Quiz
  qnum={4}
  total={22}
  question="A team bought a Lambda code package from a vendor. The package reads its license key only from the environment variable LICENSE_KEY, and the code cannot be changed. Developers have read-only permissions on this function and regularly view its memory, timeout, and VPC settings in the console. Security rules state that developers must not see the license key in plaintext. Which approach fits best?"
  options={[
    'Encrypt the environment variables with a customer managed key, and do not allow developers to decrypt with it',
    'Store the license key as a SecureString parameter, and add the Parameters and Secrets extension',
    'Store the license key in Secrets Manager, and allow the execution role of the function to read the secret',
    'Deny read access to the configuration of this function in the IAM policy of the developers',
  ]}
  answer={0}>

**Correct: A**

When environment variables are encrypted with a **customer managed key**, people without the **`kms:Decrypt`** permission for that key can still view the other settings of the function, but not the values of the variables. Lambda provides the decrypted variables in the execution environment, so the vendor code does not change.

- **SecureString with the extension**: Code must request the value from the local HTTP endpoint of the extension. This code reads only the environment variable and cannot be changed.
- **Secrets Manager**: The vendor code does not call Secrets Manager and cannot be changed, so the function would not get the license key.
- **Denied read access**: Developers could no longer see the memory, timeout, and VPC settings, which they regularly need to view.

AWS documentation: [Working with Lambda environment variables](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html)

</Quiz>

<Quiz
  qnum={5}
  total={22}
  question="The Lambda function of an invoice system is invoked asynchronously by S3 events, and its on-failure destination is an SQS queue. The function wraps all processing in try/catch. When an error occurs, it writes one log line and then ends normally. Last week the logs showed 40 database write errors, but the queue contains only a few events from invocations that timed out. How can the events with failed writes also reach the queue?"
  options={[
    'Rethrow the original exception in the catch block after writing the log line',
    'Add the sqs:SendMessage permission for the queue to the execution role',
    'Also set the same SQS queue as the dead-letter queue (DLQ) of the function',
    'Set the number of retries for failed asynchronous invocations to the maximum of 2',
  ]}
  answer={0}>

**Correct: A**

Lambda decides between success and failure from the **invocation result**. When the function catches the exception and ends normally, the invocation counts as successful, so Lambda does not retry it or send it to the **on-failure destination**. When the exception is thrown again, the invocation fails, and the event goes to the queue after the retries are used up.

- **sqs:SendMessage permission**: Events from timed-out invocations already arrive in the queue, so the execution role has permission to send to it.
- **Dead-letter queue**: It receives only events from failed invocations. These invocations ended normally, so nothing would be sent.
- **More retries**: The function ended normally, so Lambda sees no failure and does not retry at all.

AWS documentation: [Capturing records of Lambda asynchronous invocations](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html)

</Quiz>

<Quiz
  qnum={6}
  total={22}
  question="A logistics company offers its shipping service through an API Gateway HTTP API. Employees sign in through the company's own OIDC identity system, and the front end receives only a JWT access token. The token contains the scopes that the API requires, and its lifetime is fixed at 8 hours, which the team cannot change. When an employee leaves, the HR system immediately adds the account to a blocklist in DynamoDB. The company requires that, at the latest 10 minutes after the account is added to the list, the token that this employee still holds can no longer call the API. Which authorization method fits best?"
  options={[
    'A Cognito user pool authorizer, with the scopes set on the methods',
    'A Lambda authorizer, with authorization results cached for 300 seconds',
    'IAM authorization, with the allowed routes limited in the role policies',
    'A JWT authorizer, with the required scopes set on the routes',
  ]}
  answer={1}>

**Correct: B**

When the decision depends on the company's own data, a **Lambda authorizer** can run custom checks. It validates the signature, issuer, and expiry of the JWT and then looks up the **blocklist** in DynamoDB. Authorization results are cached for 300 seconds, which is 5 minutes. The token is therefore rejected at the latest about 5 minutes after the account is added to the list, within the required 10 minutes.

- **Cognito user pool authorizer**: This type is for REST APIs and accepts only tokens issued by a user pool. Here the API is an HTTP API, and the tokens come from the company's own identity system.
- **IAM authorization**: Requests must be signed with AWS credentials, and the front end has only a token from the identity system.
- **JWT authorizer**: It checks only the token itself, such as the signature, issuer, expiry, and scopes, and does not look up the blocklist. The token of a former employee would still work until it expires, for up to 8 hours.

AWS documentation: [Working with AWS Lambda authorizers for HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html), [Control access to HTTP APIs with JWT authorizers](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html)

</Quiz>

<Quiz
  qnum={7}
  total={22}
  question="A front-end website (https://app.example.com) sends POST requests from the browser to an API Gateway REST API in another domain. The POST method uses a non-proxy Lambda integration. The function returns only the order data, and a mapping template turns it into the response body. After a developer created the OPTIONS method manually, the preflight request passes and the function runs normally, but the browser reports that the POST response lacks Access-Control-Allow-Origin. Where should this header be added?"
  options={[
    'The headers field in the object that the function returns',
    'The method response and integration response of OPTIONS',
    'The method response and integration response of POST',
    'The DEFAULT_4XX and DEFAULT_5XX gateway responses',
  ]}
  answer={2}>

**Correct: C**

With a **non-proxy integration**, API Gateway builds the HTTP response. The method response declares the header, and the **integration response** sets its value. The header is missing from the actual POST response, so it must be configured on POST.

- **Headers from the function**: A non-proxy integration treats the returned object as data, so a headers field does not become HTTP headers. With a Lambda proxy integration, this would be the right place.
- **Responses of OPTIONS**: The preflight request already passes. The header is missing from the actual POST response.
- **Gateway responses**: These apply to errors that API Gateway itself generates, such as failed authorization. This request runs the function normally, so they are not used.

AWS documentation: [Enable CORS for a REST API resource](https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-cors.html)

</Quiz>

<Quiz
  qnum={8}
  total={22}
  question="The Orders table of an e-commerce company uses userId as the partition key and orderId as the sort key. Each orderId begins with the creation time, for example 20261224T093015-7F3A, and each item also has a createdAt attribute. The table is already in production and receives thousands of new orders per second, and some business customers have several hundred thousand orders. The team wants to add a page that lists the orders of one user within a given date range. Which approach has the lowest read and write cost?"
  options={[
    'Create an LSI with userId and createdAt as its keys, and then run a Query on this new index',
    'Run a Query on the table, and limit createdAt with a FilterExpression',
    'Create a GSI with userId and createdAt as its keys, and then run a Query on this new index',
    'Run a Query on the table, and limit the sort key with a BETWEEN condition',
  ]}
  answer={3}>

**Correct: D**

Because orderId begins with the time, sorting by string is the same as sorting by time. With a **`BETWEEN`** key condition on the **sort key**, the Query reads only the items in the range, and there is no extra write or storage cost for an index.

- **New LSI**: This type of index can be created only together with the table, and this table is already in production. It would also raise the write cost.
- **FilterExpression**: Filtering happens after the read, so all orders of the user count toward the consumed read capacity, which can be several hundred thousand for a business customer.
- **New GSI**: It returns the right result, but every new order must also be written to the index, which raises the write cost.

AWS documentation: [Querying tables in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html), [Filter expressions for the Query operation](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.FilterExpression.html)

</Quiz>

<Quiz
  qnum={9}
  total={22}
  question="Before payment, a ticketing website must read the prices of 20 seats in the shopping cart from DynamoDB. The seat items are independent of each other, all have different partition keys, and are each smaller than 4 KB. The back office can change prices at any time. The prices read before payment must reflect all updates that have already succeeded, and the number of requests and the consumed read capacity must be as low as possible. Which approach fits best?"
  options={[
    'One BatchGetItem request with ConsistentRead set to true',
    'Parallel GetItem requests with ConsistentRead set to true',
    'One BatchGetItem request with ConsistentRead left at its default',
    'One TransactGetItems request that contains all seats',
  ]}
  answer={0}>

**Correct: A**

A **strongly consistent read** reflects all successful writes before the read and uses 1 read capacity unit per 4 KB. With **`ConsistentRead`** set, one BatchGetItem request reads all 20 seats for a total of 20 units.

- **Parallel GetItem**: It consumes the same read capacity as the correct approach but sends 20 requests.
- **Default consistency**: The default is an eventually consistent read. It uses only 10 units but can return a price from before the change.
- **TransactGetItems**: A transactional read uses 2 units per 4 KB, 40 in total. The seats are independent, so a snapshot from one point in time is not needed.

AWS documentation: [DynamoDB read consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html)

</Quiz>

<Quiz
  qnum={10}
  total={22}
  question="The temperature sensors of a vaccine storage company write their readings to a DynamoDB table. The number of sensors is fixed and will not grow in the coming year, so the traffic of the table is almost the same day and night: 1,450 to 1,500 writes per second, each smaller than 1 KB, spread evenly across partition keys. The team requires that writes are not throttled and wants the throughput cost to be as low as possible. Which capacity configuration fits best?"
  options={[
    'On-demand capacity mode, with throughput settings left at the default',
    'Provisioned capacity mode, with capacity adjusted by auto scaling',
    'Provisioned capacity mode, with capacity adjusted by scheduled actions',
    'Provisioned capacity mode, with capacity fixed at the peak level',
  ]}
  answer={3}>

**Correct: D**

Each write is smaller than 1 KB and consumes 1 WCU, so up to 1,500 writes per second need **1,500 WCUs**. The traffic is almost the same day and night. With the capacity fixed at this level, utilization stays above 96%, and almost nothing is idle. At such high utilization, **provisioned capacity** costs less per write than on-demand mode.

- **On-demand capacity mode**: It bills per request and suits traffic that is hard to predict or often idle. Here the capacity is almost fully used all day, so on-demand mode would cost more.
- **Auto scaling**: It keeps headroom. The target utilization can be set to at most 90%, so 1,500 writes per second lead to about 1,667 provisioned WCUs. With steady traffic, the extra capacity only adds cost.
- **Scheduled actions**: They suit traffic that rises and falls at fixed times of the day. Here the traffic is almost the same day and night, so lowering the capacity at any time could cause throttled writes.

AWS documentation: [DynamoDB provisioned capacity mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html), [DynamoDB on-demand capacity mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html)

</Quiz>

<Quiz
  qnum={11}
  total={22}
  question="A developer wrapped the DynamoDB write call in a custom loop that runs up to 5 times and always waits 100 milliseconds. The SDK is set to a maximum of 3 attempts, including the first one, and uses its built-in exponential backoff with jitter. When the table is throttled, the same write is sent up to 15 times, which makes the throttling worse. The team requires that each write is sent at most 5 times and that the waits between retries grow each time and are randomly spread. Which approach fits best?"
  options={[
    'Reduce the custom loop to 2 runs, and keep the current settings of the SDK',
    'Remove the custom loop, and set the maximum attempts of the SDK to 5',
    'Keep the custom loop, and change the retry mode of the SDK to adaptive',
    'Keep the custom loop, and set the maximum attempts of the SDK to 1',
  ]}
  answer={1}>

**Correct: B**

When two layers retry, the attempts are **multiplied**: 5 × 3 = 15. When only the SDK retries, a maximum of 5 attempts is also the total, and the built-in **exponential backoff with jitter** meets the requirement for the waits.

- **Loop with 2 runs**: The total is 2 × 3 = 6, which exceeds the limit of 5.
- **Adaptive mode**: This mode lowers the request rate when requests are throttled, but the attempts of the loop and the SDK are still multiplied, up to 15.
- **One SDK attempt**: The total is 5 × 1 = 5, but the loop always waits 100 milliseconds, so the waits neither grow nor spread out.

AWS documentation: [Retry behavior of AWS SDKs and tools](https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html)

</Quiz>

<Quiz
  qnum={12}
  total={22}
  question="A video post-production platform lets employees of partner studios upload subtitle files from the browser, and the files are stored in S3. Each file is smaller than 2 MB. The firewalls of the studios allow only the domain of the platform's API and block all other domains. No AWS credentials may appear in the browser, and the platform does not want to write or maintain code that receives files. Which approach fits best?"
  options={[
    'Have the backend get temporary credentials with AssumeRole and pass them to the SDK in the front end',
    'Have the backend create a presigned PutObject URL and give it to the front end',
    'Have API Gateway receive the file through an S3 service integration and write it to the bucket',
    'Have the backend start a multipart upload and create one presigned URL for each part',
  ]}
  answer={2}>

**Correct: C**

When the **S3 service integration** of an API Gateway REST API receives the file, and the upload path is under the domain of the platform's API, the browser connects only to this domain. API Gateway writes the object to the bucket with an IAM role, and the platform does not have to write code that receives files. Each file is smaller than 2 MB, which is also below the **10 MB** payload limit of API Gateway.

- **Temporary credentials**: They are still AWS credentials and would appear in the browser. The SDK in the front end would also connect directly to the S3 domain, which the firewalls block.
- **Presigned URL for PutObject**: With this URL, the browser connects directly to the S3 domain, but the firewalls of the studios allow only the domain of the platform's API. Without this restriction, it is a common approach.
- **Presigned URLs for a multipart upload**: These URLs point to the S3 domain, so the firewalls of the studios block the connections. Multipart upload suits files above 5 GB, or large files whose parts may have to be sent again.

AWS documentation: [Amazon API Gateway quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html), [Working with presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)

</Quiz>

<Quiz
  qnum={13}
  total={22}
  question="A travel app uses the transfer manager of an SDK to upload videos of several GB to S3. Users often close the app halfway through an upload and never resume it. Versioning was never enabled on the bucket. The bill shows 5 TB of storage, but the sizes of all listed objects add up to only 3 TB. The team wants to reduce the extra cost automatically, while completed videos must be kept permanently. Which lifecycle rule fits best?"
  options={[
    'Expire the current version of objects 90 days after they are created',
    'Abort incomplete multipart uploads 7 days after they start',
    'Transition objects to S3 Standard-IA 30 days after they are created',
    'Delete versions 7 days after they become noncurrent',
  ]}
  answer={1}>

**Correct: B**

A transfer manager sends large files with a **multipart upload**. When an upload stops halfway, the parts that were already sent stay in the bucket and are charged, but they do not appear in the object listing. This explains the extra 2 TB. The **`AbortIncompleteMultipartUpload`** lifecycle action ends these uploads and deletes the remaining parts.

- **Object expiration**: It would delete completed videos, which must be kept permanently.
- **Transition to Standard-IA**: It only lowers the storage price of completed videos. The extra 2 TB would stay in the bucket.
- **Noncurrent versions**: Versioning was never enabled on the bucket, so there are no noncurrent versions to delete.

AWS documentation: [Uploading and copying objects using multipart upload](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html), [Lifecycle configuration elements](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html)

</Quiz>

<Quiz
  qnum={14}
  total={22}
  question="A reporting program was moved from on premises to an EC2 instance that has the IAM role report-role attached. The startup script still uses the old settings and puts the access keys of the IAM user batch-user into environment variables. The default profile in ~/.aws/credentials contains the keys of the IAM user dev-user. An operations engineer signs in through Session Manager with the IAM role ops-role and runs the startup script. The program creates its client with the default credential provider chain of the SDK and calls ListBuckets. Which identity does CloudTrail record?"
  options={[
    'The IAM role ops-role',
    'The IAM role report-role',
    'The IAM user dev-user',
    'The IAM user batch-user',
  ]}
  answer={3}>

**Correct: D**

The default chain looks for credentials in a fixed order and **stops at the first match**. **Environment variables** come before the shared credentials file and the instance role, so the program uses the keys of batch-user. To make it use report-role, the team must remove the keys from the environment variables and from the credentials file.

- **ops-role**: This is the identity of the person who signs in. Session Manager does not pass its credentials to programs on the instance.
- **report-role**: The instance role comes last in the chain. Keys were already found earlier, so the SDK does not look for it.
- **dev-user**: The shared credentials file comes after environment variables. The SDK does not read it once it has found keys in the environment variables.

AWS documentation: [Standardized credential providers of AWS SDKs and tools](https://docs.aws.amazon.com/sdkref/latest/guide/standardized-credentials.html)

</Quiz>

<Quiz
  qnum={15}
  total={22}
  question="A photo printing site uses ECS tasks to process layout jobs from an SQS queue with a visibility timeout of 5 minutes. A task receives a message at 10:00. At 10:04 it finds that it needs more time and calls ChangeMessageVisibility with VisibilityTimeout set to 600 seconds. At 10:06 this task crashes, and the message has not been deleted. Based on the visibility timeout, what is the earliest time at which another task can receive this message?"
  options={[
    '10:05',
    '10:14',
    '10:15',
    '10:16',
  ]}
  answer={1}>

**Correct: B**

The new timeout **counts from the moment of the ChangeMessageVisibility call** and replaces the previous one: 10:04 plus 600 seconds (10 minutes) is 10:14. A job that needs more time can call it regularly during processing to extend the timeout, so that two tasks do not process the same message at the same time.

- **10:05**: This adds the 5 minutes set on the queue to the time of receipt. The call at 10:04 already replaced it with the new timeout.
- **10:15**: This adds 10 minutes to the original expiry at 10:05. The new timeout is not added to the old one but counts from 10:04.
- **10:16**: This adds 10 minutes to the time of the crash. SQS does not know that the consumer crashed, and the timeout has been counting down since 10:04.

AWS documentation: [Amazon SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)

</Quiz>

<Quiz
  qnum={16}
  total={22}
  question="A bank receives transfer orders through an SQS FIFO queue. The MessageGroupId is the branch code, and a Lambda function processes the messages with a batch size of 1. The queue has a dead-letter queue with a maxReceiveCount of 3. Customers X and Y belong to the same branch. Customer X first sends an order with a format error, and the function throws an exception every time it processes this order. Customers X and Y then send one valid order each. How are these two valid orders processed?"
  options={[
    'Both move to the dead-letter queue together with the faulty message',
    'The order from Y is processed at once, and X waits for the faulty message to move',
    'Both are processed at once, and the queue retries the faulty message separately',
    'Both wait until the faulty message has moved to the dead-letter queue',
  ]}
  answer={3}>

**Correct: D**

A FIFO queue processes messages in order within one **message group (MessageGroupId)**. Until an earlier message is completed or moves to the dead-letter queue, later messages in the group are not delivered to the function. The messages of X and Y are in the same branch group, so both orders wait until the faulty message has been received 3 times and moves to the dead-letter queue. To make only orders of the same customer wait for each other, the group should be the customer number.

- **Both to the dead-letter queue**: The batch size is 1, and receives are counted for each message separately. The valid orders are processed successfully and then deleted from the queue.
- **Only X waits**: The groups are formed by branch, not by customer. X and Y belong to the same branch, so the message from Y is also behind the faulty message.
- **Both at once**: This is how a standard queue behaves. In a FIFO queue, later messages of a group are not delivered to the function while an earlier one is unfinished.

AWS documentation: [Using the MessageGroupId property](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagegroupid-property.html), [FIFO queue delivery logic](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html)

</Quiz>

<Quiz
  qnum={17}
  total={22}
  question="A food delivery platform publishes order events to an SNS standard topic. The event type is in the message attribute eventType, and the message body is compressed and then Base64-encoded. A new refund program has its own SQS queue. It decodes the body of each message directly and can handle only refund events. Neither the publisher nor the refund program can be changed. Which two settings should be added to the SNS subscription of this queue? (Choose TWO)"
  options={[
    'Set a redrive policy with a dead-letter queue (RedrivePolicy)',
    'Turn on the raw message delivery setting (RawMessageDelivery)',
    'Set a filter policy scoped to the message body (MessageBody)',
    'Set a delivery policy with other retry settings (DeliveryPolicy)',
    'Set a filter policy scoped to message attributes (MessageAttributes)',
  ]}
  answer={[1, 4]}>

**Correct: B, E**

A **filter policy** lets this subscription receive only refund events. The event type is in a message attribute, so the scope is `MessageAttributes`, which is also the default. By default, SNS wraps a message in JSON with metadata before it sends the message to SQS. With **raw message delivery**, the body in the queue is the content that was published, so the refund program can decode it directly.

- **Dead-letter queue**: It keeps messages that SNS cannot deliver. It does not filter events and does not change the format that reaches the queue.
- **Message body scope**: It matches against a body in JSON format. The body here is compressed and encoded, so the event type cannot be matched in it.
- **Delivery policy**: It controls retries after failed deliveries to HTTP/S endpoints. The endpoint here is SQS, and the task concerns event types and message format.

AWS documentation: [Amazon SNS message filtering](https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html), [Amazon SNS raw message delivery](https://docs.aws.amazon.com/sns/latest/dg/sns-large-payload-raw-message-delivery.html)

</Quiz>

<Quiz
  qnum={18}
  total={22}
  question="A travel agency issues tickets for tour groups with Step Functions. The Map state of the state machine (MaxConcurrency of 1) handles about 40 group members one by one, and a Lambda function issues one ticket in each iteration. The airline accepts only complete groups. If the ticket of any member fails because of wrong data, no further tickets may be issued, and a cancel function must run that cancels the tickets already issued for the group number. At present, any failed ticket ends the whole execution as failed. Which approach fits best?"
  options={[
    'Add a Choice state after the Map state that goes to the cancel function if a ticket failed',
    'Add a Catch to the Task state in the iteration that goes to a Pass state recording the failure',
    'Add a Catch to the Map state that goes to a state calling the cancel function',
    'Add a Retry to the Task state in the iteration with a higher MaxAttempts',
  ]}
  answer={2}>

**Correct: C**

When any iteration of a Map state has an unhandled error, the whole Map state fails and the remaining iterations stop. This already matches the rule that no further tickets are issued after a failure. Only the follow-up is missing: a **Catch on the Map state** sends the failure to the cancel function, so the execution does not simply end. The `ResultPath` of the Catch can keep the original input, so that the cancel function still gets the group number.

- **Choice state afterwards**: After the Map state fails because of an unhandled error, the whole execution ends and never reaches a later state.
- **Catch in the iteration**: The error is handled inside the iteration, so the Map state keeps issuing tickets for later members, which breaks the airline rule. It would fit if the other members could still travel.
- **Retry in the iteration**: Wrong member data fails on every retry. In the end the execution still ends directly, and the issued tickets are not canceled.

AWS documentation: [Handling errors in Step Functions workflows](https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html), [Map workflow state](https://docs.aws.amazon.com/step-functions/latest/dg/amazon-states-language-map-state.html)

</Quiz>

<Quiz
  qnum={19}
  total={22}
  question="A REST API uses Lambda proxy integration, and its dev and prod stages invoke the dev and prod aliases of the same function. A company rule says that a function version that passed the tests in dev must be used in prod unchanged, and that a release may change only the version that the prod alias points to. The two stages must call different URLs of the inventory service. Which two approaches comply with the rule? (Choose TWO)"
  options={[
    'After the tests, update the environment variables and publish a new version for the prod alias',
    'Deploy one function for each stage, and store the URL in its own environment variables',
    'Set a stage variable in each API stage, and have the function read the URL from the event',
    'Have the function read the matching URL from Parameter Store, based on the invoked alias',
    'Set environment variables on each alias, and have the function read the URL from them',
  ]}
  answer={[2, 3]}>

**Correct: C, D**

A **published version** contains the code and the configuration and cannot be changed afterwards, so its environment variables are fixed as well. Values that differ by stage must live outside the version. API Gateway passes **stage variables** to the function in `stageVariables` of the event. The function can also learn the alias from `invokedFunctionArn` and then read the parameter under the matching path in Parameter Store.

- **Update and publish**: Publishing after a change to the environment variables creates another version, so prod would not use the version that was tested in dev.
- **One function per stage**: Prod would run the deployment of another function, not the version that was tested in dev. Without this rule, it is a common approach.
- **Variables on aliases**: An alias has no environment variables of its own. They belong to the function version, so two aliases that point to the same version read the same values.

AWS documentation: [Working with Lambda environment variables](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html), [Lambda proxy integrations in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html)

</Quiz>

<Quiz
  qnum={20}
  total={22}
  question="The entrance gates of an exhibition hall upload entry records through an API Gateway HTTP API. The usual rate is about 20 records per second, but at opening time it reaches 1,000 per second for 10 minutes. The records must be written to an on-premises ticketing system that accepts at most 400 records per second and cannot be scaled up in the short term. The gates only need a response that the record was received, and they do not resend rejected requests. Records may be written up to one hour late but must not be lost. Which approach fits best?"
  options={[
    'Use a service integration to write requests to an SQS queue, and have a rate-limited worker write them to the ticketing system',
    'Have a Lambda function write the requests to the ticketing system, and retry rejected writes in the function with exponential backoff',
    'Set a throttling limit on the API stage, and have a Lambda function write the requests to the ticketing system',
    'Use a service integration to send requests to EventBridge, and have a rule invoke a Lambda function that writes them to the system',
  ]}
  answer={0}>

**Correct: A**

At opening time there are 1,000 × 600 = 600,000 records. They cannot be rejected and cannot be written at once, so they must be stored first. A **service integration** of API Gateway puts requests directly into **SQS** and responds to the gates immediately. A worker that writes 400 records per second finishes in about 1,500 seconds (25 minutes), which is within the hour.

- **Retries in the function**: At opening time, 600 records per second cannot be written. Functions that wait for a retry soon use up the account concurrency, later requests are rejected, and their records are lost.
- **Stage throttling**: Requests above the limit receive a 429 response. The gates do not resend them, so these entry records are lost.
- **EventBridge rule**: The rule invokes the function as soon as an event arrives. At opening time it would still write about 1,000 records per second, above the limit of 400, and records that run out of retries are lost.

AWS documentation: [AWS service integrations for HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html)

</Quiz>

<Quiz
  qnum={21}
  total={22}
  question="A game app sends about 2,000 click events per second as JSON. Analysts query the events with Athena, and the files in S3 must be in Parquet format to reduce the amount of data scanned. A delay of five minutes is acceptable, and the development team does not want to write or maintain any code that reads or converts the data. Which approach fits best?"
  options={[
    'Send the events to Amazon Data Firehose with record format conversion and deliver them to S3',
    'Write each event to S3 with PutObject, and convert the files with a scheduled AWS Glue job',
    'Send the events to Kinesis Data Streams, and let a Lambda function convert them and write to S3',
    'Send the events to an Amazon SQS queue, and let a Lambda function convert batches and write to S3',
  ]}
  answer={0}>

**Correct: A**

**Amazon Data Firehose** collects incoming data into batches and writes them to S3. Its built-in **record format conversion** turns JSON into Parquet, using a table definition in the AWS Glue Data Catalog. The whole process is configuration, not code.

- **PutObject and a Glue job**: It would create more than 170 million small files a day, with high costs for the write requests, and the team would have to maintain the conversion script of the Glue job.
- **Kinesis Data Streams and Lambda**: It works, but the team would have to write and maintain the function that converts the data. This design suits cases where several programs read the same data in real time.
- **SQS and Lambda**: The team would have to maintain the code that converts and writes the data. Each batch of messages would also create a small file, and Athena is inefficient with many small files.

AWS documentation: [Converting the record format in Amazon Data Firehose](https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html)

</Quiz>

<Quiz
  qnum={22}
  total={22}
  question="A SaaS company wants to add usage charts to its web application, and customers must be able to filter them by date and department. Customers sign in with Amazon Cognito, have no AWS accounts, and may see only the data of their own company. The front-end team does not want to develop its own chart components. Which approach fits best?"
  options={[
    'Build a dashboard in Amazon CloudWatch and put its shared link in the web page',
    'Run queries in Amazon Athena and let the back end send the CSV results to the web page',
    'Create a workspace in Amazon Managed Grafana and an account for each customer',
    'Build a dashboard in Amazon Quick Sight and let the back end generate embed URLs',
  ]}
  answer={3}>

**Correct: D**

Dashboards from **Amazon Quick Sight** can be **embedded** in your own web page. After checking who the customer is, the back end calls an API that returns an embed URL for one-time use. It passes along the identity of the customer, and **row-level security** filters the data that this customer may see.

- **Shared CloudWatch dashboard**: Everyone with the link sees the same dashboard, so customers cannot be limited to the data of their own company. It suits showing the state of a system to people outside the team.
- **Athena query results**: They provide only the data. The front-end team would have to develop the filters and charts itself.
- **Amazon Managed Grafana**: It is mainly meant for internal teams that monitor systems. Users sign in through IAM Identity Center or SAML, so customers would need another account.

AWS documentation: [GenerateEmbedUrlForAnonymousUser (API)](https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForAnonymousUser.html)

</Quiz>

Domain 1 complete! On to Domain 2.
