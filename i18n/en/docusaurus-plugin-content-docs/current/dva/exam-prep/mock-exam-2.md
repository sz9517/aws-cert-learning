---
sidebar_position: 3
title: DVA Full Mock Exam B (65 questions)
---

# DVA-C03 Full Mock Exam B (65 questions)

This is the second full-length mock exam (Exam B): 65 questions covering the four official domains, written from a developer point of view. Aim for 130 minutes (about 2 minutes per question) to simulate real pacing, and complete all questions before checking answers. Every question is original and mimics the DVA-C03 scenario style (scenario stem plus qualifiers, including multiple-response); none are real exam questions, and they do not overlap with the first mock exam, using different scenario angles where possible. Questions are arranged by the official domain weightings into sections, including several Choose TWO questions whose stems say "Choose TWO" so you select exactly two. Click Start above to begin the timer, answer every question, then hit Submit to see your score and a per-domain breakdown; after submitting, each question expands its explanation of why it is correct and why the others are wrong, and you can toggle Review wrong answers only.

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
  question="At peak, a Lambda function of a ticketing platform has 400 execution environments at the same time, which together handle 2,000 invocations per second. The function caches one Parameter Store parameter in a global variable and calls GetParameter again only on the first invocation after the TTL expires. The times of these calls are spread evenly across the environments. The function may call GetParameter at most 40 times per second, and a changed parameter must take effect as soon as possible. What is the shortest TTL that can be set?"
  options={[
    '1 second',
    '5 seconds',
    '10 seconds',
    '50 seconds',
  ]}
  answer={2}>

**Correct: C**

A cache in a global variable **belongs to a single execution environment**, and each environment calls GetParameter once per TTL. With a TTL of T seconds, 400 environments make 400 ÷ T calls per second. To stay within 40 calls, T must be at least 400 ÷ 40 = **10 seconds**. The number of invocations does not matter, because invocations within the TTL read from the cache.

- **1 second**: This assumes that all execution environments share one cache. Each environment has its own copy, so a TTL of 1 second causes 400 calls per second.
- **5 seconds**: This is the result of 2,000 ÷ 400, which is the number of invocations per second in each environment. With a TTL of 5 seconds, there are 400 ÷ 5 = 80 calls per second, which is above the limit.
- **50 seconds**: This is the result of 2,000 ÷ 40, which treats every invocation as a GetParameter call. It stays within the limit, but a changed parameter takes longer to take effect.

AWS documentation: [Lambda execution environment lifecycle](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html), [Changing Parameter Store throughput](https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-throughput.html)

</Quiz>

<Quiz
  qnum={2}
  total={65}
  question="A system writes closed orders to a new DynamoDB history table. From then on, neither the content nor the status of an order (delivered, returned, or canceled) changes. A customer service page must list the orders of one customer that are in one status within a given date range. It may read only the items that match, and an order that was just written must be found immediately. A reconciliation program also looks up single orders by orderId, and a delay of a few seconds is acceptable there. Each option lists the partition key first and then the sort key. Which design meets these requirements?"
  options={[
    'Table: orderId; GSI: customerId, createdAt#status',
    'Table: customerId, status#createdAt#orderId; GSI: orderId',
    'Table: customerId, createdAt#orderId; GSI: customerId, status',
    'Table: customerId, orderId; GSI: customerId, status#createdAt',
  ]}
  answer={1}>

**Correct: B**

Because an order that was just written must be found immediately, the query needs **strongly consistent reads**. A GSI supports only eventually consistent reads, so the keys of the table must serve this query. The status does not change after the write, so it can be part of the table sort key, and a BETWEEN condition reads only the orders in one status within the date range. The lookup by orderId may be a few seconds late, so a **GSI** is sufficient for it.

- **GSI sorted by time first**: The sort key compares the time first, so the orders in every status within the date range are read. The eventually consistent reads of a GSI can also miss an order that was just written.
- **Table sorted by time only**: A query on the table reads the orders in all statuses within the date range, and a query on the GSI reads the orders in that status for all dates. Both read items that do not match.
- **GSI for status and date**: A GSI supports only eventually consistent reads, so an order that was just written might be missing. The table and the GSI both use customerId as the partition key, so the reconciliation program cannot query by orderId alone.

AWS documentation: [Improving data access with secondary indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html), [Core components of DynamoDB: primary key](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html)

</Quiz>

<Quiz
  qnum={3}
  total={65}
  question="A video platform processes videos with a Step Functions Standard workflow: it submits an AWS Batch job for transcoding, and then a Lambda function publishes the video. Transcoding takes 20 minutes to 3 hours, but today the workflow moves to the publishing step right after it submits the job and often cannot find the file. The transcoding container comes from an external vendor and cannot be modified. Publishing must wait until the job succeeds, and a failed job must follow the existing Catch path of the state machine. Which approach fits best?"
  options={[
    'Let an EventBridge rule watch the transcoding result and invoke the publishing function',
    'Change the integration pattern of the job submission step to .waitForTaskToken',
    'Change the integration pattern of the job submission step to .sync',
    'Add a Wait state, and let it last for the longest transcoding time',
  ]}
  answer={2}>

**Correct: C**

With the **.sync (Run a Job)** integration pattern, Step Functions submits the job and waits until it ends. The workflow moves to the next state only if the job succeeds. If the job fails, the state ends with an error and the existing Catch takes over. The container needs no changes.

- **EventBridge rule**: The publishing step would leave the workflow, and a failed job would not follow the existing Catch path of the state machine.
- **.waitForTaskToken**: With this pattern, the state waits until a program calls SendTaskSuccess or SendTaskFailure with the task token. The vendor container cannot be modified and does not report its result, so the state would keep waiting.
- **Wait state**: A job that finishes in 20 minutes would still wait for 3 hours. The Wait state also does not know that a job failed, so the workflow would publish anyway.

AWS documentation: [Service integration patterns in Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html), [Run AWS Batch workloads with Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/connect-batch.html)

</Quiz>

<Quiz
  qnum={4}
  total={65}
  question="A restaurant chain receives orders as JSON through an API Gateway REST API, which calls Lambda through a non-proxy integration. Body validation is enabled for POST /orders, and an order model is assigned to application/json, so requests without required fields receive a 400 response. The developer finds that the self-service kiosks in the restaurants send their JSON with the Content-Type text/plain, and orders with missing fields still reach the function. The kiosk firmware cannot be updated, and valid orders must still be processed. Which setting should be changed?"
  options={[
    'In the method request, also assign the order model to the $default content type',
    'In the integration request, add a mapping template that handles plain text bodies',
    'In the integration request, set the passthrough behavior to NEVER',
    'In the method request, make Content-Type a required header and validate parameters',
  ]}
  answer={0}>

**Correct: A**

Body validation applies only to **content types that have a model**. If no content type matches, API Gateway skips validation. When the order model is also assigned to **`$default`**, text/plain requests are checked against the model as well. Requests without required fields receive a 400 response, and valid orders continue to the function.

- **Mapping template**: It transforms the body but does not check required fields against the model, so incomplete orders would still reach the function.
- **Passthrough behavior NEVER**: Every text/plain request without a mapping template would receive a 415 response, so valid orders from the kiosks would be rejected as well.
- **Required header**: Parameter validation checks only that the header exists and is not blank, not its value. The kiosk requests already include this header and would still pass.

AWS documentation: [Request validation for REST APIs in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html), [Data models and mapping templates for REST APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/models-mappings.html)

</Quiz>

<Quiz
  qnum={5}
  total={65}
  question="All orders of a delivery platform enter one SQS standard queue, and a Lambda function processes them through an event source mapping. A new rule requires every order to be held for 5 minutes, so that customers can cancel, before the function receives it. Orders come from the platform's own app and also from the systems of many partner restaurants. The restaurant systems call SendMessage without specifying a delay, and their code cannot be changed. Which approach fits best?"
  options={[
    'In the event source mapping, set the batching window to 300 seconds',
    'In the SendMessage calls of the app, set DelaySeconds to 300',
    'In the function, call ChangeMessageVisibility with a timeout of 300 seconds',
    'In the settings of the SQS queue, set the DelaySeconds attribute to 300',
  ]}
  answer={3}>

**Correct: D**

The **DelaySeconds attribute of the queue** applies to every new message that does not specify its own delay, no matter who sends it. A message becomes available only after 300 seconds, and only then does the function receive it. The senders need no changes, so orders from the partner restaurants are delayed as well.

- **Batching window**: It is the longest time to gather a batch, not a delay for each message. When a batch fills up early, orders reach the function in less than 5 minutes.
- **Delay per message**: Only orders from the app would be delayed. The code of the partner restaurants cannot be changed, so their orders would still go to the function immediately.
- **Visibility timeout set in the function**: The function must receive a message before it can make this call, so orders would still go to the function immediately, which breaks the rule to hold them for 5 minutes.

AWS documentation: [SendMessage: the DelaySeconds parameter](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SendMessage.html), [Amazon SQS message quotas](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html)

</Quiz>

<Quiz
  qnum={6}
  total={65}
  question="A developer attached a Lambda function to private subnets of a VPC so that it can read from an RDS database in the same VPC that is not publicly accessible. After reading the data, the new version must also call the API of an external shipping company, but every call times out. The API has both IPv4 and IPv6 addresses and does not restrict source IP addresses. The team does not want to add resources that are billed by the hour. Which approach fits best?"
  options={[
    'Remove the VPC configuration of the function, and connect from the network of the Lambda service',
    'Let the function use IPv6, and point the IPv6 default route to an egress-only internet gateway',
    'Create a NAT gateway in a public subnet, and point the IPv4 default route of the function subnets to it',
    'Attach the function to public subnets, and point their IPv4 default route to an internet gateway',
  ]}
  answer={1}>

**Correct: B**

The API supports IPv6, so the function can use IPv6 in dual-stack subnets and connect through an **egress-only internet gateway**. This gateway has no hourly charge and does not allow connections that start from outside. The function stays attached to the VPC, so it can still read from RDS.

- **Remove the VPC configuration**: The function could no longer reach the RDS database, which is accessible only inside the VPC.
- **NAT gateway**: It would let the function reach the external API, but a NAT gateway is billed by the hour and by the amount of processed data, which the team does not want.
- **Public subnets**: The network interfaces of Lambda in a VPC have only private IPv4 addresses. Even in a public subnet, they cannot reach external IPv4 addresses through an internet gateway.

AWS documentation: [Giving Lambda functions access to resources in a VPC](https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html), [Egress-only internet gateways](https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html)

</Quiz>

<Quiz
  qnum={7}
  total={65}
  question="A local TV station uploads a 50 GB program file to S3 every night and always overwrites the same key in a bucket that has versioning enabled. The software uploads the file with UploadPart in parts of 16 MB. When the network is unstable, some parts fail. After retries every upload completes, but the team wants to resend less data after each failure. In addition, the billed storage of the bucket grows by about 50 GB per day, while the team needs only the latest file. Which two actions should the team take? (Choose TWO)"
  options={[
    'Use the S3 Transfer Acceleration endpoint',
    'Increase the size of each part to 32 MB',
    'Use a lifecycle rule to abort incomplete uploads',
    'Decrease the size of each part to 8 MB',
    'Use a lifecycle rule to delete noncurrent versions',
  ]}
  answer={[3, 4]}>

**Correct: D, E**

When a part fails, only that part must be uploaded again, so **smaller parts** mean less repeated data for each failure. With 8 MB parts, 50 GB needs 50 × 1,024 ÷ 8 = 6,400 parts, which is within the limit of 10,000. With versioning enabled, every overwrite keeps the old version, which continues to be billed. A lifecycle rule can delete these **noncurrent versions**.

- **S3 Transfer Acceleration**: It lets the data enter the AWS network at a nearby edge location, but the part size stays the same, so each failure still repeats 16 MB.
- **32 MB parts**: Each failure would then repeat 32 MB, which is the opposite of the goal. The 50 GB file currently has only 3,200 parts, so the limit on the number of parts is not a problem either.
- **Abort incomplete uploads**: Every upload completes in the end, so no incomplete parts are left behind. The extra 50 GB per day are the previous versions of the overwritten file.

AWS documentation: [Uploading and copying objects using multipart upload in Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)

</Quiz>

<Quiz
  qnum={8}
  total={65}
  question="The monitoring dashboard of a trading floor receives real-time alerts through an API Gateway WebSocket API. The $connect route stores the connection ID in DynamoDB, and the backend uses it to push messages. The client sends a ping every 5 minutes, and alerts arrive continuously, but after the page has been open for 2 hours, alerts stop until the page is refreshed. The team wants alerts to arrive throughout an 8-hour shift. Which approach fits best?"
  options={[
    'Call PostToConnection in the $disconnect route, and restore the original connection',
    'Shorten the ping interval of the client to 1 minute, and reply in the $default route',
    'Request a higher quota for the WebSocket connection duration, and redeploy the stage',
    'Detect disconnects in the client, and open a new WebSocket connection automatically',
  ]}
  answer={3}>

**Correct: D**

An API Gateway WebSocket connection can last at most **2 hours**, even with constant traffic, so the client must **reconnect automatically** after a disconnect. A new connection has a new connection ID. The existing `$connect` route writes it to DynamoDB, and the backend can continue to push messages.

- **$disconnect route**: The connection is already closed, so a call with the old connection ID returns a 410 error. Only the client can open a new WebSocket connection.
- **More frequent pings**: A ping prevents a disconnect after 10 idle minutes. This connection always has traffic, and it ends because of the 2-hour limit on connection duration.
- **Higher quota**: The limit on the WebSocket connection duration is fixed and cannot be raised.

AWS documentation: [Amazon API Gateway quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html), [Use @connections commands in your backend service](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-how-to-call-websocket-api-connections.html)

</Quiz>

<Quiz
  qnum={9}
  total={65}
  question="Partners call a Lambda function of a logistics company with HTTPS POST to calculate the delivery routes for a whole week. Each calculation takes about 8 minutes, and the function then writes the result to an agreed S3 bucket. The partner system only needs confirmation that the request was received. It waits at most 10 seconds for a response and sends the request again after a timeout. The function itself verifies the HMAC signature in each request. Which approach fits best?"
  options={[
    'Create an API Gateway REST API, and invoke the backend asynchronously',
    'Create an API Gateway HTTP API, and use a Lambda proxy integration',
    'Create an Application Load Balancer, and use the Lambda function as a target',
    'Create a function URL for the Lambda function, and set AuthType to NONE',
  ]}
  answer={0}>

**Correct: A**

A non-proxy Lambda integration of a REST API can invoke the function **asynchronously**. When the integration request adds the header `X-Amz-Invocation-Type: 'Event'`, API Gateway hands the event to Lambda and responds immediately, while the 8-minute calculation finishes in the background. The result is written to S3 separately, so the response does not need to contain it.

- **HTTP API**: The proxy integration waits for the result of the function, so the partner times out after 10 seconds. The integration timeout of an HTTP API is also at most 30 seconds.
- **Application Load Balancer**: It waits for the result of the function before it responds, and the 8-minute calculation is far longer than the 10 seconds that the partner can wait.
- **Function URL**: It invokes the function synchronously and responds only after the 8-minute calculation is finished. The partner would time out after 10 seconds and send the request again.

AWS documentation: [Invoking a Lambda function asynchronously](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html)

</Quiz>

<Quiz
  qnum={10}
  total={65}
  question="A popular post in a social app receives about 3,000 likes per second, and each member may be counted only once per post. The post item in DynamoDB has a likeCount attribute that the screen shows. The team can also create a separate item for each like, with memberId as the partition key and postId as the sort key. The likeCount value may be updated a few seconds late, and small deviations are corrected by a recount every night, but like requests must not be throttled. Which way of writing fits best?"
  options={[
    'Add a like item with a conditional PutItem, and then increase likeCount by 1 with UpdateItem',
    'Increase likeCount by 1 with the ADD action of UpdateItem, and use the automatic retries of the SDK',
    'Use TransactWriteItems to add a like item conditionally, and to increase likeCount by 1 in the same transaction',
    'Add a like item with a conditional PutItem, and let a DynamoDB Streams function add batch totals to likeCount',
  ]}
  answer={3}>

**Correct: D**

All writes to one item go to the same partition, which supports at most **1,000 WCUs** per second, so 3,000 updates of likeCount per second would be throttled. The like items use memberId as the partition key, so their writes are spread out, and the conditional write rejects repeated likes. A function that is triggered by **DynamoDB Streams** adds up a batch of likes and then updates likeCount once, which greatly reduces the writes to the post item.

- **One counter update per like**: Repeated likes are rejected, but each like still updates the post item separately, so 3,000 updates per second exceed the write limit of the partition and are throttled.
- **Atomic counter**: All updates go to the same post item, so they exceed the write limit of the partition and are throttled, and retries only add load. This approach also does not record who liked the post, so the same member can be counted twice.
- **Transactional write**: Every like updates the same post item, and 3,000 updates per second exceed the write limit of the partition. A transactional write also consumes twice the capacity of a standard write.

AWS documentation: [Partition key design and partition throughput limits in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html), [Using Lambda with Amazon DynamoDB Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html)

</Quiz>

<Quiz
  qnum={11}
  total={65}
  question="The sensor records of a factory are written to Kinesis Data Streams with a retention period of 24 hours, and a Lambda function reads them through an event source mapping. The team has set a maximum of 3 retries and splits a batch when it fails, so malformed records no longer block the shard, but they are discarded when the retries are used up. Every Monday, quality engineers must review the records that were discarded during the previous week, and they need to see the original content. Which approach fits best?"
  options={[
    'Set the on-failure destination of the event source mapping to an S3 bucket',
    'Set the asynchronous on-failure destination of the function to an S3 bucket',
    'Set the dead-letter queue of the function to an SQS standard queue',
    'Set the on-failure destination of the event source mapping to an SQS queue',
  ]}
  answer={0}>

**Correct: A**

When the retries are used up, the event source mapping sends the discarded batch to its **on-failure destination**. With **S3** as the destination, the stored object contains the complete records. With SQS or SNS, the destination receives only metadata. The records stay in the bucket regardless of the 24-hour retention period of the stream.

- **Asynchronous on-failure destination**: This setting applies only to asynchronous invocations, while the event source mapping for Kinesis invokes the function synchronously.
- **Dead-letter queue**: It receives only events from failed asynchronous invocations. Records that the event source mapping discards are not sent there.
- **Event source mapping with SQS**: The queue receives only metadata such as the shard and the sequence numbers, so the content must be read from the stream. By Monday, records older than 24 hours are no longer in the stream.

AWS documentation: [Using Lambda to process records from Amazon Kinesis Data Streams](https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html)

</Quiz>

<Quiz
  qnum={12}
  total={65}
  question="Several hundred weather observation files of 2 KB each are written to S3 every second. Each file triggers a Lambda function once, and the function writes to OpenSearch Service. The cluster slows down because of too many small write requests. The team wants one invocation to process several hundred files and write them in a single bulk request. A data delay of 1 minute is acceptable, and the code that uploads the files must not change. What should the team do?"
  options={[
    'Send S3 events to an SNS topic, and subscribe the existing function to the topic',
    'Send S3 events to an SQS standard queue, and use larger event source mapping batches',
    'Send S3 events to EventBridge, and make the existing function the target of a rule',
    'Keep S3 as the direct trigger of the function, and cut its reserved concurrency in half',
  ]}
  answer={1}>

**Correct: B**

With SQS as the trigger, the event source mapping of Lambda **collects a batch of messages** before it invokes the function. For a standard queue, the batch size can be up to 10,000, and the batching window must be at least 1 second when the batch size is above 10. With a batch size of several hundred and a batching window of up to 1 minute, the function processes several hundred files at once and writes them in a single request.

- **SNS topic**: SNS invokes the function once for each notification, so each file still causes its own write request.
- **EventBridge rule**: The rule invokes the function once for each event and cannot hand several files to one invocation.
- **Lower reserved concurrency**: It limits only how many invocations run at the same time. Each invocation still processes one file, so the total number of write requests stays the same.

AWS documentation: [Using Lambda with Amazon SQS](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html), [How Lambda processes records from stream and queue-based event sources](https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventsourcemapping.html)

</Quiz>

<Quiz
  qnum={13}
  total={65}
  question="A biomedical research team has 15 Lambda functions that are deployed as .zip packages and already attached to a VPC. The functions must share a set of analysis libraries that is about 3 GB when unzipped and is updated several times a month. Each update may be published only once, and execution environments that start afterwards must use the new version, without redeploying the functions or changing their configuration. Which approach meets these requirements?"
  options={[
    'Store the libraries in EFS, and mount the same file system in every function',
    'Publish the libraries as a Lambda layer, and attach the same layer to every function',
    'Put the libraries in a shared base image, and deploy every function as a container image',
    'Publish the libraries to CodeArtifact, and install them when each function is built',
  ]}
  answer={0}>

**Correct: A**

A function can mount an **EFS** file system under /mnt and load the libraries from it at run time, outside the 250 MB limit for deployment packages. After the files in the file system are updated once, execution environments that start later load the new version, and the functions themselves need no changes. A function that uses EFS must be attached to a VPC, which is already the case here.

- **Lambda layer**: The function and all of its layers can total at most 250 MB unzipped, so 3 GB does not fit. After a new layer version is published, the configuration of every function must also be changed.
- **Container images**: An image can be up to 10 GB, so the size fits. However, every update requires rebuilding 15 images and redeploying the functions, which breaks the requirement to publish only once.
- **CodeArtifact**: The libraries become part of each deployment package at build time. 3 GB exceeds the .zip limit, and every update requires redeploying the functions.

AWS documentation: [Configuring file system access for Lambda functions](https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html), [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)

</Quiz>

<Quiz
  qnum={14}
  total={65}
  question="The reconciliation program of a bank is written in Python and packaged as a 2 GB container image. It runs once a day in the early morning for about 4 minutes and needs 3 GB of memory. The team can change the Dockerfile and must continue to deliver the program as an image. The team has no container cluster, does not want to create or maintain clusters, task definitions, or subnet settings, and wants to pay only for the time the program runs. Which approach fits best?"
  options={[
    'Call RunTask from an EventBridge schedule, and run the image on Fargate Spot',
    'Invoke a function from an EventBridge schedule, and run the image on Lambda',
    'Call RunTask from an EventBridge schedule, and run the image on Fargate',
    'Create an ECS service with a desired count of 1, and run the image on Fargate Spot',
  ]}
  answer={1}>

**Correct: B**

Lambda can run a **container image** of up to 10 GB, and 4 minutes and 3 GB of memory are within the limits of 30 minutes and 10,240 MB. An EventBridge schedule invokes the function at the right time. There are no clusters, task definitions, or subnet settings to maintain, and the cost depends on requests, run time, and memory size. The image must include the Lambda **runtime interface client** and a handler.

- **Fargate Spot task**: Spot capacity costs less, but it still needs a cluster, a task definition, and subnet settings, and a task can be interrupted while it runs.
- **Fargate task**: It can run this image, but the team would have to create and maintain an ECS cluster, a task definition, and subnet settings, which it wants to avoid.
- **ECS service**: A service keeps the desired number of tasks running. When the program ends after 4 minutes, the service starts a new task, so the program runs and is billed all day.

AWS documentation: [Create a Lambda function using a container image](https://docs.aws.amazon.com/lambda/latest/dg/images-create.html), [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)

</Quiz>

<Quiz
  qnum={15}
  total={65}
  question="The integration tests of a developer call Invoke through the boto3 Lambda client to verify what several functions of a SAM project return. Today the functions must be deployed to AWS before each test. The developer wants to run the same tests on a laptop without a deployment and wants to change only the endpoint_url of the client in the test code. Which SAM CLI command should the developer run first?"
  options={[
    'sam local start-api',
    'sam remote invoke',
    'sam local invoke',
    'sam local start-lambda',
  ]}
  answer={3}>

**Correct: D**

`sam local start-lambda` starts a **local endpoint that emulates the Lambda service**, by default at `http://127.0.0.1:3001`. When the tests point endpoint_url to it, the existing Invoke calls run the functions in local containers.

- **sam local start-api**: It emulates the HTTP routes of API Gateway on the local machine. It does not provide the Invoke API of Lambda, so the boto3 Lambda client cannot use it.
- **sam remote invoke**: It invokes functions that are already deployed to AWS, while the developer wants to test without a deployment.
- **sam local invoke**: It invokes one function once from the command line and then ends. It does not provide an endpoint that the client in the tests can connect to.

AWS documentation: [Testing locally with the AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-local.html)

</Quiz>

<Quiz
  qnum={16}
  total={65}
  question="A shopping site uses CloudFront in front of its product API. The API returns image URLs of different sizes depending on the X-Client-Type header (mobile or desktop). Accept-Language does not affect the response, because every response contains all languages, but the origin returns a 400 error when a request does not include this header. The current cache policy includes both headers, and the cache hit ratio is only 12%. The team wants to raise the hit ratio and keep the responses correct. Which configuration fits best?"
  options={[
    'Cache policy with only X-Client-Type, origin request policy with Accept-Language',
    'Cache policy with only Accept-Language, no origin request policy attached',
    'Cache policy with only Accept-Language, origin request policy with X-Client-Type',
    'Cache policy with only X-Client-Type, no origin request policy attached',
  ]}
  answer={0}>

**Correct: A**

The **cache policy** defines the cache key, which should contain only values that change the response, in this case X-Client-Type. Accept-Language has many different values, and in the cache key it splits identical responses into many copies. When the **origin request policy** forwards it instead, the origin still receives it and the hit ratio is not affected.

- **X-Client-Type not forwarded**: The origin would not receive X-Client-Type and could not return image URLs of the right size. The many language values would also continue to split the cache.
- **Accept-Language in the cache key**: Requests from mobile and desktop would share a cached object, so users could receive image URLs of the wrong size. The many language values would also continue to split the cache.
- **Accept-Language not forwarded**: On a cache miss, CloudFront would not forward Accept-Language to the origin, and the origin would return a 400 error.

AWS documentation: [Control the cache key with a policy](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html), [Control origin requests with a policy](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html)

</Quiz>

<Quiz
  qnum={17}
  total={65}
  question="The ticketing system of a small theater stores each performance as one DynamoDB item. The item contains the number of remaining seats and a map attribute that records the order number for each seat. When a seat is sold, the system must reduce the number of remaining seats and write the order number, and both changes must take effect together. If two people try to buy the same seat at the same time, only one may succeed. The team wants each sale to consume as little write capacity as possible. Which approach should the team use?"
  options={[
    'Update the two attributes with two separate Update actions in TransactWriteItems',
    'Check with a strongly consistent read that the seat is free, and then write back the whole item with PutItem',
    'Update both attributes with one UpdateItem call, on the condition that the seat is free',
    'Update both attributes with TransactWriteItems, on the condition that the seat is free',
  ]}
  answer={2}>

**Correct: C**

In DynamoDB, a write to a **single item** is already atomic. One UpdateItem call can change several attributes, and with a **condition expression** it writes only if the seat is still free, so the second request fails because the condition is not met. Transactions are for cases in which several items must succeed together, and they consume twice the write capacity.

- **Two actions in a transaction**: One transaction cannot contain two actions on the same item, so DynamoDB rejects the request.
- **Read first, then write back**: Two requests could both read that the seat is free and then write one after the other, so the later order would overwrite the earlier one.
- **Transactional write**: The result is correct, but a transactional write consumes twice the capacity of a standard write. A transaction is not needed to update a single item.

AWS documentation: [DynamoDB condition expressions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html), [Amazon DynamoDB transactions: how it works](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html)

</Quiz>

<Quiz
  qnum={18}
  total={65}
  question="The sign-in API of an online store is an API Gateway REST API that connects to a function through Lambda proxy integration. When a sign-in succeeds, the function must set two cookies, session and csrf, in the same response, but at present the browser stores only one of them. How should the function return the two cookies?"
  options={[
    'In multiValueHeaders, set Set-Cookie to an array of two strings',
    'In headers, set Set-Cookie to one string joined with a comma',
    'In headers, set Set-Cookie to an array of two strings',
    'In the cookies field, provide an array of two cookie strings',
  ]}
  answer={0}>

**Correct: A**

Lambda proxy integration for a REST API defines the response format. In `headers`, each name maps to one value. To send several values for the same header name, use **`multiValueHeaders`**, which maps a name to an array of strings. API Gateway then sends two Set-Cookie headers, and the browser stores both cookies.

- **Comma-joined string**: The response carries a single Set-Cookie header, and the browser does not split it into two cookies.
- **Array in headers**: Values in `headers` must be single strings, so an array does not match the proxy integration response format.
- **cookies field**: This is a response field of payload format 2.0 for HTTP APIs. The API here is a REST API, and its proxy integration response format has no such field.

AWS documentation: [Lambda proxy integrations in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html)

</Quiz>

<Quiz
  qnum={19}
  total={65}
  question="A food delivery platform invokes a Lambda function asynchronously to send customers a push notification when a meal is about to arrive. The push provider allows only 20 concurrent connections, so the reserved concurrency of the function is set to 20. At weekend peaks the function is throttled, and some notifications go out one or two hours later, when they no longer matter to the customer. The team wants events that have waited longer than 10 minutes to be discarded, while occasional provider errors must still be retried. Which setting should the team adjust?"
  options={[
    'Set the retry attempts for asynchronous invocation to 0',
    'Raise the reserved concurrency of the function',
    'Lower the maximum event age for asynchronous invocation',
    'Shorten the timeout for each run of the function',
  ]}
  answer={2}>

**Correct: C**

When an asynchronous invocation is throttled, Lambda returns the event to its internal queue and by default keeps retrying for up to 6 hours. The **maximum event age (MaximumEventAgeInSeconds)** sets how long an event can wait. With 600 seconds, events that have waited longer than 10 minutes are discarded, while retries after function errors still take place.

- **Retry attempts**: It controls only how often Lambda retries after a function error, so throttled events keep waiting. Occasional provider errors would also no longer be retried.
- **Reserved concurrency**: This would reduce throttling, but the concurrent connections would exceed the 20 that the provider allows.
- **Function timeout**: The timeout limits only the time after the function starts to run, while these notifications are late because they wait before the run.

AWS documentation: [Invoking a Lambda function asynchronously](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html)

</Quiz>

<Quiz
  qnum={20}
  total={65}
  question="A chain of clinics is moving its appointment system to AWS. Data about appointments, doctors, rooms and patients is related, and front desk staff combine their own search conditions, so the queries cannot be listed in advance. After the front desk submits an appointment, the very next query must show it. At peak there are about 30 transactions per second. Which design fits best?"
  options={[
    'Use Aurora PostgreSQL, and serve queries from Aurora Replicas',
    'Use DynamoDB, and serve queries from the table with strongly consistent reads',
    'Use DynamoDB, and serve queries from global secondary indexes',
    'Use Aurora PostgreSQL, and serve queries from the writer instance',
  ]}
  answer={3}>

**Correct: D**

Queries that are not known in advance and that join several kinds of data suit a **relational database**. Aurora Replicas lag slightly, usually by less than 100 milliseconds, so an appointment that was just written may not be visible there yet. The **writer instance** always returns the latest committed data, and 30 transactions per second are a light load for it.

- **Aurora Replicas**: Replicas lag slightly, so the next query after an appointment is submitted may not show it yet. This suits queries that can accept a short delay, such as reports.
- **DynamoDB with strongly consistent reads**: The table can be queried efficiently only by its primary key. Flexible conditions would scan the whole table, and the kinds of data cannot be joined.
- **DynamoDB with GSIs**: Indexes are designed for known queries, which cannot be listed here. A GSI also offers only eventually consistent reads.

AWS documentation: [Amazon Aurora endpoint connections](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.Endpoints.html)

</Quiz>

## Part 2 · Security (Questions 21-37)

<Quiz
  qnum={21}
  total={65}
  question="Employees of a manufacturer sign in to a Cognito user pool through the SAML identity provider of the company. The ID token carries a custom:level attribute with only three possible values: operator, engineer and manager. The front end uses an identity pool to get AWS credentials. The three levels may use different AWS services, and each level already has its own IAM role. Levels are maintained only in the HR system of the company, and the team does not want to manage the list again in Cognito. Which approach fits best?"
  options={[
    'Use the default role in the identity pool, and build the resource prefix from the identity ID in the role policy',
    'Configure rule-based role mapping in the identity pool, and assign IAM roles by the attribute value',
    'Create groups with IAM roles in the user pool, and let the identity pool use the role that is given in the token',
    'Map the attribute to a principal tag in the identity pool, and build the resource prefix from the tag value in the role policy',
  ]}
  answer={1}>

**Correct: B**

**Rule-based role mapping** in an identity pool compares the claims in the token with the rules in order. When `custom:level` matches the value in a rule, the user gets credentials for the role of that rule. Three levels need only three rules. When a level changes, only the data in the HR system is updated, and nothing changes in Cognito.

- **Prefix from the identity ID**: Everyone would use the same role and differ only in their own prefix, so the three levels could not use different services.
- **Roles on user pool groups**: Every employee must be added to a group, and the groups must be adjusted whenever a level changes, which means managing the list again in Cognito.
- **Principal tags**: This changes only the resource prefix within one policy, while the three levels need different services. It suits users whose permissions are the same except for the prefix.

AWS documentation: [Using role-based access control](https://docs.aws.amazon.com/cognito/latest/developerguide/role-based-access-control.html)

</Quiz>

<Quiz
  qnum={22}
  total={65}
  question="An order service runs on ECS Fargate and must call the API Gateway REST API of an inventory service in the same account. The security team requires that only the order service can call POST /reserve, and that the caller uses no long-lived passwords, keys or certificates. Which authorization method should this API use?"
  options={[
    'IAM authorization, with requests signed by the task role (SigV4)',
    'A Cognito authorizer, with access tokens that the caller gets from a user pool',
    'An API key, which the caller reads from Secrets Manager at run time',
    'Mutual TLS (mTLS), with a client certificate that the caller presents',
  ]}
  answer={0}>

**Correct: A**

**IAM authorization** checks the SigV4 signature of a request and the permissions of the caller. The order service signs its requests with the temporary credentials of its ECS **task role**. AWS renews them automatically, so there is no password to keep. Only this role is granted `execute-api:Invoke` on the method, so other services cannot call it.

- **Cognito authorizer**: Between services, a long-lived client secret is exchanged for the access token, which violates the rule against long-lived passwords.
- **API key**: It is a long-lived string. It is also meant for usage plans and quotas, not for authorization.
- **Mutual TLS**: The caller must hold a client certificate and private key that are typically valid for months or years, which violates the requirement. It is often used to authenticate partner systems.

AWS documentation: [Control and manage access to REST APIs in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-control-access-to-api.html)

</Quiz>

<Quiz
  qnum={23}
  total={65}
  question="A telecom operator stores the national ID numbers of its customers in DynamoDB. Each number has ten characters, and records are looked up by contract number. When customer service staff verify an identity, the screen must show the complete number. Security requires that no readable number appears in the table and that the key used to process the numbers never leaves KMS in plaintext. How should the application process this field before writing it?"
  options={[
    'Call GenerateMac with an HMAC KMS key, and store the code that it returns',
    'Call GenerateDataKey with a symmetric KMS key, and store the locally encrypted ciphertext',
    'Compute SHA-256 of the number in the application, and store the resulting hash value',
    'Call Encrypt with a symmetric KMS key, and store the ciphertext that it returns',
  ]}
  answer={3}>

**Correct: D**

**Encrypt** can directly encrypt data of up to 4,096 bytes. Encryption and decryption both take place inside KMS, so the key never leaves KMS in plaintext. A field of ten characters is far below the limit, and a call to **Decrypt** restores the complete number when customer service staff need it.

- **KMS HMAC**: The code cannot be turned back into the number, so the screen could not show it. This suits cases that only need to compare whether two values match.
- **Envelope encryption**: KMS returns the plaintext data key to the application, which violates the rule that the key must not leave KMS in plaintext. This suits data larger than 4 KB.
- **SHA-256 hash**: A hash cannot be turned back into the complete number. ID numbers also have a fixed format, so an attacker could hash every possible number and compare.

AWS documentation: [AWS KMS concepts](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html), [HMAC keys in AWS KMS](https://docs.aws.amazon.com/kms/latest/developerguide/hmac.html)

</Quiz>

<Quiz
  qnum={24}
  total={65}
  question="The English website of an airline answers questions about tickets. A traveler enters one question, the system retrieves the ticket rule documents, and a model on Amazon Bedrock generates the answer. A guardrail is applied. Tests before launch found two problems. Some answers state change fees that do not appear in the rule documents. Some answers contain the names of two retired membership tiers. The marketing department requires that these two names never appear, although questions about the membership program may still be answered. Which two settings should be enabled in the guardrail? (Choose TWO)"
  options={[
    'Denied topics that are defined in natural language',
    'Word filters with a custom list of words and phrases',
    'Contextual grounding checks on the model responses',
    'The personal data (PII) types of the sensitive information filters',
    'The prompt attack category of the content filters',
  ]}
  answer={[1, 2]}>

**Correct: B, C**

Fees that are not in the documents are invented by the model. The **contextual grounding check** compares an answer with the retrieved documents and blocks answers that they do not support. The two retired names are fixed words, so a custom list in the **word filters** matches them, while other answers about the membership program are not affected.

- **Denied topics**: They block a whole topic, but questions about the membership program may still be answered. Only the two names must not appear.
- **Sensitive information filters**: They detect personal data such as names and card numbers. Change fees and the names of membership tiers are not personal data.
- **Prompt attack category**: It detects user input that tries to override the system instructions, while both problems are in the answers that the model generates.

AWS documentation: [Amazon Bedrock Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html), [Guardrails content filters](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-filters.html)

</Quiz>

<Quiz
  qnum={25}
  total={65}
  question="The customer service agent of an online store runs on Amazon Bedrock AgentCore and calls two tools, order lookup and refund, through AgentCore Gateway. Company rules allow the agent to issue refunds only up to NT$2,000. Larger cases are always handled by human staff in another system, and this limit must hold no matter what a customer types in the conversation. The Lambda function behind the refund tool is maintained by another team and cannot be changed. Which approach fits best?"
  options={[
    'Add AgentCore Policy to the gateway, with Cedar rules that check the input parameters of the tool',
    'Add an IAM policy to the service role of the gateway that limits which Lambda functions it can invoke',
    'Add Bedrock Guardrails to the model calls, with denied topics that filter the conversation',
    'Add a Step Functions workflow in front of the refund tool that waits for approval with a task token',
  ]}
  answer={0}>

**Correct: A**

**AgentCore Policy** checks each tool call before the gateway runs it. Cedar rules evaluate the caller, the tool and the **input parameters**, and a refund above the limit is denied. The decision is made outside the model and the tool code, so it is deterministic and the conversation cannot change it.

- **IAM policy on the service role**: IAM can only decide whether the function can be invoked at all. It cannot decide by the refund amount in the request.
- **Guardrails denied topics**: It filters conversation text and does not check the amount in a tool call, so it cannot guarantee the limit.
- **Approval workflow**: After approval, the flow of the agent would still issue the large refund, while company rules require such cases to be handled in another system.

AWS documentation: [Policy in Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html)

</Quiz>

<Quiz
  qnum={26}
  total={65}
  question="The Lambda function of a biotech company is connected to private subnets and reads and writes genome data through an S3 gateway endpoint. The subnets have no other outbound path. The security team is worried that a compromised third-party package could switch to the attacker's own AWS credentials and upload the data to a bucket in the attacker's account. Which approach blocks such an upload?"
  options={[
    'In the security group of the function, allow outbound traffic only to the S3 prefix list',
    'In the policy of the gateway endpoint, allow access only to buckets in the company account',
    'In the policy of the function\'s execution role, allow access only to buckets in the company account',
    'In the policy of each company S3 bucket, allow only requests that come through the gateway endpoint',
  ]}
  answer={1}>

**Correct: B**

All S3 traffic from these subnets passes through the gateway endpoint, and the **endpoint policy** is evaluated for every request that passes, whoever owns the credentials. With an `aws:ResourceAccount` condition that allows only buckets of the company account, requests to write to other accounts are denied.

- **Security group with the prefix list**: The prefix list covers the whole S3 service in the Region and cannot tell which account owns a bucket.
- **Execution role policy**: The malicious code uses the attacker's own credentials, so the execution role policy does not apply to these requests.
- **Bucket policies of the company**: They protect the company buckets. This upload goes to the attacker's bucket, which they do not control.

AWS documentation: [Gateway endpoints for Amazon S3](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html)

</Quiz>

<Quiz
  qnum={27}
  total={65}
  question="An architecture firm emails clients download links to design files, one file per email. Each link must work at any time within 30 days. The files are in a private S3 bucket. Clients have no website account and open the link directly from the email to download the file. A Lambda function generates the links. How should the firm authorize the downloads?"
  options={[
    'S3 presigned URLs, signed with the access key of a dedicated IAM user',
    'CloudFront signed cookies, signed with the private key that matches a key group',
    'S3 presigned URLs, signed with the temporary credentials of the function\'s execution role',
    'CloudFront signed URLs, signed with the private key that matches a key group',
  ]}
  answer={3}>

**Correct: D**

An S3 presigned URL is valid for at most 7 days, and never longer than the credentials that signed it. A **CloudFront signed URL** is signed with the private key that matches a key group and can have any expiration time, so a recipient can open the link and download a single file. **OAC** keeps the bucket private.

- **Presigned URLs signed by an IAM user**: Even when a long-term key signs it, a presigned URL is valid for at most 7 days.
- **CloudFront signed cookies**: The browser must first receive the cookies from a website, but clients have no account there and open the link directly from the email. They suit signed-in users who access many files.
- **Presigned URLs signed by the execution role**: The links stop working when the temporary credentials of the role expire, long before 30 days have passed.

AWS documentation: [Serve private content with signed URLs and signed cookies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html), [Working with S3 presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)

</Quiz>

<Quiz
  qnum={28}
  total={65}
  question="The REST API of a travel agency uses a Lambda authorizer of the TOKEN type. It uses the token to query a permission service and returns a policy that allows only the current request (event.methodArn). The result is cached for 300 seconds. Members may view only their own orders. A member opens one of their own orders (GET /orders/1001) without a problem, but a few seconds later another of their own orders (GET /orders/1002) returns 403. The permission service can only answer whether a given member may access a given path and cannot list all paths. The order page refreshes automatically every 10 seconds, and these requests must not query the permission service each time. Which fix fits best?"
  options={[
    'Switch to a REQUEST authorizer, with the token and the path as identity sources',
    'Have the authorizer return a policy that lists all paths that the member may access',
    'Have the authorizer return a policy that allows every order path with a wildcard',
    'Set the time to live (TTL) of the cached authorizer results to 0 seconds',
  ]}
  answer={0}>

**Correct: A**

A TOKEN authorizer uses only the token as the cache key. While the policy for the first order is cached, it is applied to **every request with the same token**, so the second order is denied. With a **REQUEST authorizer** that includes the path in its **identity sources**, each path has its own cache entry. Opening a new order causes one query, and the automatic refreshes use the cached result.

- **Policy that lists every path**: This requires knowing all order paths of the member, but the permission service answers only for one path at a time and cannot list them.
- **Wildcard policy**: The 403 errors would stop, but while the policy is cached, a member could also open the orders of other people.
- **Caching turned off**: Every automatic refresh would query the permission service, which the scenario does not allow.

AWS documentation: [Use API Gateway Lambda authorizers](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-use-lambda-authorizer.html)

</Quiz>

<Quiz
  qnum={29}
  total={65}
  question="The chat service of a hospital uses a Bedrock model with a guardrail that masks personal data of patients and declines questions about diagnoses. A separate summary service uses a model that the team trained itself and deployed on a SageMaker AI endpoint. The team wants the same guardrail to control both the input and the output of the summary service, and the model must stay on its current endpoint. Which approach fits best?"
  options={[
    'Check the text with Amazon Comprehend before and after the model call, and mask personal data',
    'Restrict the model calls with the IAM condition key bedrock:GuardrailIdentifier',
    'Call the model through the Converse API, and name the guardrail in guardrailConfig',
    'Check the text with the ApplyGuardrail API before and after the model call',
  ]}
  answer={3}>

**Correct: D**

The **ApplyGuardrail** API evaluates any text on its own, without calling a model on Bedrock. The summary service checks the input before it calls the endpoint and checks the output afterwards, so it reuses **the same guardrail**.

- **Amazon Comprehend**: It can find personal data, but it does not decline questions about diagnoses and does not reuse the same guardrail.
- **IAM condition key**: It governs only model calls to Bedrock. Requests to the SageMaker AI endpoint would not be checked.
- **Converse API**: Converse works only with models that are available through Bedrock. The team trained this model itself and runs it on a SageMaker AI endpoint, so it cannot be called this way.

AWS documentation: [Amazon Bedrock Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html)

</Quiz>

<Quiz
  qnum={30}
  total={65}
  question="An insurance company requires that all objects in an S3 bucket are encrypted with key A. The default encryption of the bucket is already set to SSE-KMS with key A. The bucket policy also contains a Deny statement for PutObject requests when s3:x-amz-server-side-encryption-aws-kms-key-id is not equal (StringNotEquals) to key A. A batch program uploads without any encryption headers, and a reporting program specifies SSE-S3 (AES256). The roles of both programs have permission for s3:PutObject and permission to use key A. What is the result when the two programs upload?"
  options={[
    'The batch program succeeds, and the reporting program succeeds',
    'The batch program succeeds, and the reporting program is denied',
    'The batch program is denied, and the reporting program succeeds',
    'The batch program is denied, and the reporting program is denied',
  ]}
  answer={3}>

**Correct: D**

S3 evaluates the **bucket policy** before it applies default encryption, so the policy sees only the **headers in the request**. StringNotEquals is also true when the header is missing. The batch program sends no encryption headers, and the reporting program specifies SSE-S3 and therefore sends no KMS key header either. Both match the Deny statement and are denied.

- **Both succeed**: This would happen only if a missing key header made the Deny condition false, but StringNotEquals is also true for a missing header.
- **Only the batch program succeeds**: Default encryption would apply key A to a request without encryption headers, but the policy is evaluated first, so the batch program has already been denied.
- **Only the reporting program succeeds**: The reporting program does send an encryption header, but the policy compares the KMS key header, which an SSE-S3 request does not have.

AWS documentation: [Using server-side encryption with AWS KMS keys (SSE-KMS)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html), [Setting default server-side encryption behavior for Amazon S3 buckets](https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-encryption.html)

</Quiz>

<Quiz
  qnum={31}
  total={65}
  question="A developer uses AddPermission to let API Gateway invoke a Lambda function that connects to the production database. The /orders resource of a REST API with the ID a1b2c3d4e5 is integrated with this function through an ANY method, and the front end sends GET, POST and DELETE requests. Only the prod stage may invoke the function, not the test stage of the same API. What should SourceArn be set to?"
  options={[
    'arn:aws:execute-api:ap-northeast-1:111122223333:a1b2c3d4e5/*/*/orders',
    'arn:aws:execute-api:ap-northeast-1:111122223333:a1b2c3d4e5/prod/POST/orders',
    'arn:aws:execute-api:ap-northeast-1:111122223333:a1b2c3d4e5/prod/*/orders',
    'arn:aws:execute-api:ap-northeast-1:111122223333:a1b2c3d4e5/*/POST/orders',
  ]}
  answer={2}>

**Correct: C**

The ARN of an API method lists the **API ID, the stage, the HTTP method and the resource path**, in that order. Behind an ANY method, the actual requests are GET, POST or DELETE, so the position of the method needs a `*`. Naming prod as the stage keeps the test stage from invoking the function.

- **Every stage and method**: All three kinds of requests would work, but the test stage could also invoke this function, which connects to the production database.
- **POST in the prod stage**: GET and DELETE requests from the front end would fail because they have no permission to invoke the function.
- **POST in every stage**: It lets the test stage invoke the function, and GET and DELETE requests in the prod stage would fail.

AWS documentation: [Granting Lambda function access to AWS services](https://docs.aws.amazon.com/lambda/latest/dg/permissions-function-services.html)

</Quiz>

<Quiz
  qnum={32}
  total={65}
  question="An audit found that a KMS customer managed key of a fintech company has never been rotated in two years of use, and it requires new key material within this week. The symmetric encryption key encrypts fields in DynamoDB. Twelve services have its ARN in their configuration files and cannot be released again soon. Existing ciphertext must remain decryptable, and no re-encryption is planned. Which approach fits best?"
  options={[
    'Create a new key, and convert the existing ciphertext with ReEncrypt',
    'Enable automatic rotation on the existing key with a 90-day period',
    'Rotate the existing key with one call to RotateKeyOnDemand',
    'Create a new key, and point the existing alias to the new key',
  ]}
  answer={2}>

**Correct: C**

**On-demand rotation (RotateKeyOnDemand)** starts to create new key material immediately, and later encryption uses the new material. KMS keeps the old material to decrypt existing ciphertext, and the **ARN of the key stays the same**, so neither the services nor the data need changes.

- **New key with ReEncrypt**: The new key has a different ARN, so all twelve services would need new settings, and no re-encryption is planned.
- **Automatic rotation**: The first rotation happens only after a full period has passed. Even 90 days, the shortest period, misses the deadline of this week.
- **New key behind the alias**: The services use the ARN of the key and not an alias, so they would keep encrypting with the old key.

AWS documentation: [Perform on-demand key rotation](https://docs.aws.amazon.com/kms/latest/developerguide/rotating-keys-on-demand.html), [Rotate AWS KMS keys](https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html)

</Quiz>

<Quiz
  qnum={33}
  total={65}
  question="The services of more than ten teams share one RDS for PostgreSQL 14 database, and some reporting tools also connect directly to the database endpoint. A check found that some connections are not encrypted. Compliance requires that unencrypted connections always fail, without relying on each team to configure its clients. Which approach fits best?"
  options={[
    'Install the RDS CA certificate bundle in the environment of each service',
    'Turn on rds.force_ssl in the parameter group of the database',
    'Put an RDS Proxy in front of the database endpoint, and require TLS connections to it',
    'Set sslmode to verify-full in the connection string of each service',
  ]}
  answer={1}>

**Correct: B**

With **rds.force_ssl** set to 1 in the parameter group, the database rejects connections without TLS **on the server side**, however the client is configured. The default for PostgreSQL 14 is 0, so it must be turned on.

- **CA certificate bundle**: The bundle lets clients verify the server, but it does not force any connection to use TLS.
- **RDS Proxy that requires TLS**: It controls only connections to the proxy. Reporting tools that connect directly to the database endpoint could still skip encryption.
- **sslmode=verify-full**: It encrypts the connection and verifies the identity of the server, but every team must configure its clients, and a client that is missed may still connect without encryption.

AWS documentation: [Using SSL/TLS to encrypt a connection to a DB instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html)

</Quiz>

<Quiz
  qnum={34}
  total={65}
  question="Several Lambda functions of a tax software product share one execution role, and over the years its policy has come to allow 14 AWS services. Most functions run every day, but the annual filing function runs only in May, and it is now December. A developer wants to find the services that the role has not used in the past year and remove them from the policy, without affecting the next annual filing. Which information should the developer rely on?"
  options={[
    'The simulation results for the role in the IAM policy simulator',
    'The API calls of the role in the CloudTrail event history',
    'The policy that IAM Access Analyzer generates from CloudTrail',
    'The service last accessed information for the role in IAM',
  ]}
  answer={3}>

**Correct: D**

**Last accessed information** in IAM shows when a role last used each service. The tracking period is at least **400 days**, so it includes the run in May. Services that were not used for the whole year can be removed from the policy.

- **Policy simulator**: It tells whether a request would be allowed or denied, not which services the role has actually used.
- **CloudTrail event history**: It covers only the management events of the last 90 days, so the run in May is not visible.
- **Policy generated by Access Analyzer**: It analyzes at most 90 days of CloudTrail events. The run in May is outside that range, so the generated policy would miss the services that the annual filing needs.

AWS documentation: [Refine permissions using last accessed information](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html)

</Quiz>

<Quiz
  qnum={35}
  total={65}
  question="An online course platform serves teaching materials from an S3 bucket through CloudFront. The distribution uses origin access control (OAC), and the bucket policy allows only this distribution to read objects. Last week, the default encryption of the bucket was changed to SSE-KMS with a customer managed key. Materials uploaded since then return 403 through CloudFront, while older materials work normally. Which approach makes the new materials readable again and keeps CloudFront as the only way to access them?"
  options={[
    'Require signed URLs in the cache behavior, and verify the signatures with a trusted key group',
    'In the bucket policy, allow the CloudFront service principal to read, with the distribution ARN as a condition',
    'In the key policy, allow the CloudFront service principal to decrypt, with the distribution ARN as a condition',
    'Switch the distribution to an origin access identity (OAI), and allow that identity to read objects in the bucket policy',
  ]}
  answer={2}>

**Correct: C**

Reading an object encrypted with **SSE-KMS** requires permission to decrypt with that key, in addition to the S3 permission. OAC reads from S3 as the CloudFront service principal, so the **key policy** of the customer managed key must allow `cloudfront.amazonaws.com` to perform `kms:Decrypt`, limited to this distribution with `aws:SourceArn`.

- **Signed URLs**: They control which viewers can request content from CloudFront. They do not give CloudFront permission to decrypt the objects.
- **Bucket policy**: This permission already exists, as the working older materials show. What the new materials lack is permission to decrypt with the key.
- **Switch to OAI**: An OAI does not support objects encrypted with SSE-KMS, so the new materials would still fail.

AWS documentation: [Restrict access to an Amazon S3 origin](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)

</Quiz>

<Quiz
  qnum={36}
  total={65}
  question="The claims service of an insurance company runs on ECS with Fargate. A developer moved the database password to Secrets Manager and entered the ARN of the secret in the secrets field of the task definition, and the program reads the password from an environment variable. After the redeployment, the task does not start. The stopped reason is an AccessDeniedException while retrieving the secret. Which role needs the secretsmanager:GetSecretValue permission so that the task can start?"
  options={[
    'The deployment role',
    'The task execution role',
    'The task role',
    'The ECS service-linked role',
  ]}
  answer={1}>

**Correct: B**

For values in the `secrets` field of a task definition, ECS retrieves the secret from Secrets Manager with the **task execution role** before the container starts, and then sets the environment variable. This is the step that failed, so the permission belongs on the task execution role.

- **Deployment role**: It registers the task definition and updates the service. It does not retrieve the secret when the task starts.
- **Task role**: It is used when code inside the container calls AWS APIs. Here the code only reads an environment variable, and the failure happens before the container starts.
- **Service-linked role**: ECS uses it to manage resources such as network interfaces and load balancer registrations, not to retrieve secrets.

AWS documentation: [Amazon ECS task execution IAM role](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html), [Retrieve secrets through environment variables](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar.html)

</Quiz>

<Quiz
  qnum={37}
  total={65}
  question="A ticketing website offers a public ticket search through an API Gateway HTTP API with a Lambda backend. Recently, someone has been sending SQL injection strings in request bodies, and a few IP addresses query more than ten thousand times per minute. The team wants to stop both kinds of traffic before it reaches the API, must not throttle normal visitors, and wants to keep the existing HTTP API and function code. Which approach fits best?"
  options={[
    'Create an AWS WAF web ACL with Regional scope, and associate it with the stage of the API',
    'Create a CloudFront distribution with the API as its origin, and associate an AWS WAF web ACL with the distribution',
    'Set a throttling limit on the stage of the API, and inspect each request with a Lambda authorizer',
    'Create a CloudFront distribution with the API as its origin, and inspect requests with CloudFront Functions',
  ]}
  answer={1}>

**Correct: B**

An AWS WAF web ACL can be associated with a REST API but **not with an HTTP API**. With a CloudFront distribution in front, the web ACL can be associated with the distribution. It inspects request bodies with SQL injection rules and counts the requests of each IP address with a **rate-based rule**. The API should also be set up to accept only requests that come through CloudFront.

- **Web ACL on the API stage**: This API is an HTTP API, so a web ACL cannot be associated with its stage. For a REST API, this would be the most direct approach.
- **Stage throttling and authorizer**: All callers share the throttling limit, so normal visitors would be throttled too. A Lambda authorizer also does not receive the request body.
- **CloudFront Functions**: They cannot read request bodies and cannot keep a count of requests for each IP address.

AWS documentation: [Choose between REST APIs and HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html)

</Quiz>

## Part 3 · Testing and Deployment (Questions 38-51)

<Quiz
  qnum={38}
  total={65}
  question="A pipeline at a hotel booking platform updates the production CloudFormation stack automatically, and nobody reviews the changes. Last month, someone changed the identifier of the RDS instance in the template. CloudFormation therefore created a new database to replace it, and the application connected to an empty database. From now on, any stack update that would replace or delete this database must fail, while other resources continue to be updated as usual. Which setting meets these requirements?"
  options={[
    'A stack policy that denies Update:Replace and Update:Delete on the database',
    'UpdateReplacePolicy and DeletionPolicy attributes set to Retain on the database',
    'The DeletionProtection property turned on for the database',
    'Termination protection turned on for the production stack',
  ]}
  answer={0}>

**Correct: A**

A **stack policy** defines which changes are allowed on which resources during a stack update. When it denies `Update:Replace` and `Update:Delete` on the database, an update that needs to replace or delete it fails. The policy must also allow all other updates so that the remaining resources can change as usual.

- **UpdateReplacePolicy and DeletionPolicy**: The old database is kept after a replacement, but the update still completes and the application connects to the new, empty database.
- **Deletion protection of the database**: A replacement first creates the new database and switches to it, and deletes the old one last. This setting only keeps the old database and does not stop the replacement.
- **Termination protection**: It only prevents the whole stack from being deleted. Resources can still be replaced during an update.

AWS documentation: [Prevent updates to stack resources](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html)

</Quiz>

<Quiz
  qnum={39}
  total={65}
  question="An update of the production CloudFormation stack at a logistics company failed, and the automatic rollback did not complete either. The stack is now in UPDATE_ROLLBACK_FAILED. The events show that the rollback tried to restore an SQS queue that someone had deleted in the console earlier, and the team no longer needs the queue. All other resources are working normally. Which operation should be performed next so that the stack can be updated again?"
  options={[
    'Run RollbackStack and specify an IAM role for it',
    'Run ContinueUpdateRollback and skip the queue',
    'Run UpdateStack with a template without the queue',
    'Run CancelUpdateStack and wait for the rollback',
  ]}
  answer={1}>

**Correct: B**

**ContinueUpdateRollback** continues the rollback of a stack in UPDATE_ROLLBACK_FAILED. The queue no longer exists, so another attempt would fail as well, and the queue must be listed in `ResourcesToSkip`. Once the stack reaches UPDATE_ROLLBACK_COMPLETE, it can be updated again, and the queue can then be removed from the template.

- **RollbackStack**: It applies to stacks in CREATE_FAILED or UPDATE_FAILED, for example after a failed update with automatic rollback turned off. This stack is in neither state.
- **UpdateStack**: A stack in UPDATE_ROLLBACK_FAILED does not accept new updates. The rollback has to be completed first.
- **CancelUpdateStack**: It can cancel an update only while the stack is in UPDATE_IN_PROGRESS, and this update has already failed.

AWS documentation: [Continue rolling back an update](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html)

</Quiz>

<Quiz
  qnum={40}
  total={65}
  question="A CodeBuild project at a publishing company runs about three builds per day, several hours apart. Each build spends 6 minutes downloading npm packages. The source code is only 20 MB, and the project does not build container images. The developers want every build to reuse the packages downloaded by the previous one. Which cache setting fits best?"
  options={[
    'A local cache in source mode, with a Git clone depth set for the project',
    'A local cache in custom mode, with the package directory listed in the buildspec',
    'An Amazon S3 cache, with the package directory listed in the buildspec',
    'A local cache in Docker layer mode, with privileged mode turned on for the project',
  ]}
  answer={2}>

**Correct: C**

An **S3 cache** is stored in a bucket, so every build host can download it, and builds that are hours apart can still use it. `cache.paths` in the buildspec defines the directories to keep, and the next build restores the packages from the cache.

- **Source mode**: It keeps Git metadata. The 20 MB of source code are not the bottleneck, and the npm packages would still be downloaded again.
- **Local cache in custom mode**: The cache stays on the build host that created it. Builds that are hours apart usually get a new host and have to download the packages again.
- **Docker layer mode**: It keeps Docker image layers, and this project does not build container images.

AWS documentation: [Cache builds to improve performance](https://docs.aws.amazon.com/codebuild/latest/userguide/build-caching.html)

</Quiz>

<Quiz
  qnum={41}
  total={65}
  question="The CodePipeline pipeline of an e-commerce team deploys to production more than ten times a day. The company has this rule: while the CloudWatch alarm for the order error rate is in the ALARM state, no version may enter the production deployment stage. While the alarm is in the OK state, the whole pipeline must run to the end automatically without waiting for anyone. Which approach fits best?"
  options={[
    'Set an entry condition on the production stage, with a CloudWatchAlarm rule that checks the alarm',
    'Set a success condition on the production stage, with a CloudWatchAlarm rule that checks the alarm',
    'Set a failure condition on the production stage, with a rollback to the last successful execution as the result',
    'Add a manual approval action before the production stage, with an SNS notification to the on-call engineer',
  ]}
  answer={0}>

**Correct: A**

An **entry condition** checks its rules before a stage starts. While the alarm is in ALARM, the rule fails and the execution does not enter the production deployment stage. While the alarm is in OK, the rule passes and the pipeline continues without any manual step.

- **Success condition**: It is checked after the actions of the stage have completed. By then, the new version has already been deployed to production.
- **Failure condition**: It takes effect only after the stage has failed, so a version could still enter the stage during an alarm.
- **Manual approval**: Every deployment would wait for an approval, which breaks the rule that nothing waits for a person while the alarm is OK.

AWS documentation: [Stage conditions](https://docs.aws.amazon.com/codepipeline/latest/userguide/stage-conditions.html), [How do stage conditions work?](https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works-conditions.html)

</Quiz>

<Quiz
  qnum={42}
  total={65}
  question="A startup develops a serverless backend with AWS SAM. The functions connect to an Aurora database in a VPC, and the laptops of the developers cannot reach this VPC. Each developer has a development stack in the cloud, but after every change to a line of function code, CloudFormation takes 4 minutes to update the stack before the result is visible. The developers want to run new code in the cloud within seconds of saving a file, and they accept that a development stack temporarily differs from the template. Which approach fits best?"
  options={[
    'Run sam local start-api with a file of environment variables',
    'Run sam remote invoke for the function in the development stack',
    'Run sam sync --watch with the name of the development stack',
    'Run sam build --cached, and then update the stack with sam deploy',
  ]}
  answer={2}>

**Correct: C**

**`sam sync --watch`** watches the local files. When only function code changes, it calls the Lambda API directly to update the code and does not wait for CloudFormation to update the stack, so the new code runs in the cloud within seconds. This makes the stack differ from the template, so production should still be deployed with `sam deploy`.

- **sam local start-api**: The function would run in a container on the laptop, which cannot reach Aurora in the VPC.
- **sam remote invoke**: It invokes the function that is already deployed. The code that was just saved is not in the cloud yet.
- **sam build --cached and sam deploy**: `--cached` only shortens the build. The deployment still waits for CloudFormation to update the stack.

AWS documentation: [What is the AWS Serverless Application Model (AWS SAM)?](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html)

</Quiz>

<Quiz
  qnum={43}
  total={65}
  question="A team runs a load test of a ticket booking API backed by a Lambda function, in a test environment with the same specifications as production. During the simulated on-sale peak, requests stay at a steady 1,200 per second. The function has an average duration of 250 milliseconds and a p99 duration of 900 milliseconds. The team wants provisioned concurrency to handle all requests at the peak, with a 10% buffer on top of the estimated concurrency. What value should provisioned concurrency be set to?"
  options={[
    '300',
    '330',
    '1,188',
    '1,320',
  ]}
  answer={1}>

**Correct: B**

The required concurrency is **requests per second × average duration in seconds**: 1,200 × 0.25 = 300. With the 10% buffer, it is 300 × 1.1 = **330**.

- **300**: This is 1,200 × 0.25 without the 10% buffer that the team wants.
- **1,188**: This uses the p99 duration: 1,200 × 0.9 × 1.1. The number of concurrent executions depends on the average duration, so p99 gives 3.6 times the required value.
- **1,320**: This is 1,200 × 1.1, which assumes that each request occupies an execution environment for a full second.

AWS documentation: [Understanding Lambda function scaling](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html), [Configuring provisioned concurrency for a function](https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html)

</Quiz>

<Quiz
  qnum={44}
  total={65}
  question="The payment service of a subscription platform runs on Amazon ECS. It uses the built-in blue/green deployment of ECS and also has a test listener. The payment provider sends its callbacks only to the production URL, so whether a new version handles callbacks correctly can be seen only after it takes over production traffic. The team wrote a Lambda function that checks how callbacks were processed. If the check fails, the deployment must automatically return to the old version. For which lifecycle stage should this function be configured as a hook?"
  options={[
    'POST_TEST_TRAFFIC_SHIFT',
    'POST_SCALE_UP',
    'POST_PRODUCTION_TRAFFIC_SHIFT',
    'PRE_PRODUCTION_TRAFFIC_SHIFT',
  ]}
  answer={2}>

**Correct: C**

**POST_PRODUCTION_TRAFFIC_SHIFT** runs after all production traffic has shifted to the new version, which is when it starts to receive real callbacks. The tasks of the old version are still running at this point. If the function reports `FAILED`, ECS **rolls back** the deployment and returns production traffic to the old version.

- **POST_TEST_TRAFFIC_SHIFT**: At this stage, the new version receives only traffic from the test listener, and the callbacks still go to the old version. It fits when test requests can verify the new version.
- **POST_SCALE_UP**: At this stage, the tasks of the new version have just started, and no traffic reaches them.
- **PRE_PRODUCTION_TRAFFIC_SHIFT**: It runs before production traffic shifts, so the new version has not received any callbacks.

AWS documentation: [Lifecycle hooks for Amazon ECS service deployments](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-lifecycle-hooks.html), [Amazon ECS blue/green deployments](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-blue-green.html)

</Quiz>

<Quiz
  qnum={45}
  total={65}
  question="A development team deploys two stacks, stage and prod, from the same SAM template, and the template creates an RDS instance. The stack name, the function memory and the database password differ between the two environments, and the passwords are already stored in Secrets Manager. The team has these requirements: general settings are kept in Git, the pipeline runs the same command for both environments and changes only the environment name, and the passwords must not appear in Git or pass through the pipeline. Which two practices should be combined? (Choose TWO)"
  options={[
    'Read the password from Secrets Manager in the pipeline, and pass it to a NoEcho parameter of the template',
    'Keep only shared settings in samconfig.toml, and pass the differences with --parameter-overrides at deployment',
    'Read the password from Secrets Manager with a dynamic reference in the template',
    'Store a copy of the password as a SecureString parameter, and read it with an SSM parameter type in the template',
    'Create a section for each environment in samconfig.toml, and select it with --config-env at deployment',
  ]}
  answer={[2, 4]}>

**Correct: C, E**

`samconfig.toml` can hold a section for each environment with its stack name and template parameters, so the pipeline changes only the value of **`--config-env`**. With a **dynamic reference**, CloudFormation gets the value directly from Secrets Manager during the deployment, and only the name of the secret appears in Git and in the pipeline.

- **NoEcho parameter**: The password would pass through the pipeline, which violates the requirement. NoEcho only masks the parameter value when someone describes the stack.
- **Differences in --parameter-overrides**: The differences between the environments would sit in the pipeline command, which would then change in more than the environment name.
- **SecureString parameter**: The SSM parameter types of CloudFormation do not support SecureString, and the team would have to keep a second copy of the password in sync.

AWS documentation: [Specify values stored in other services using dynamic references](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/dynamic-references.html), [What is the AWS Serverless Application Model (AWS SAM)?](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html)

</Quiz>

<Quiz
  qnum={46}
  total={65}
  question="The network team of a corporate group manages a shared VPC with a CloudFormation stack. More than ten application stacks in the same account and Region use its subnet IDs. The subnets will now be replaced in batches, and the old subnets stay in place until all applications have switched. When the network stack starts to provide the new IDs, its update must not fail because application stacks still reference the old values. Each application must pick up the new IDs automatically at its own next stack update. Which approach fits best?"
  options={[
    'The application templates record the IDs in Mappings and look them up with Fn::FindInMap',
    'The application templates include the network template as a nested stack and read its outputs with Fn::GetAtt',
    'The network stack exports the IDs with Export, and the application templates import them with Fn::ImportValue',
    'The network stack writes the IDs to Parameter Store, and the application templates read them with an SSM parameter type',
  ]}
  answer={3}>

**Correct: D**

An exported output value **cannot be changed or removed** while another stack imports it with `Fn::ImportValue`. **Parameter Store** does not create such a lock between stacks. When an application stack is updated, a parameter of type `AWS::SSM::Parameter::Value` reads the latest value at that time.

- **Mappings**: After subnets are replaced, every team would have to edit its template. New IDs would not be picked up automatically.
- **Nested stack**: Each application stack would create its own set of network resources, so the applications would no longer share one VPC.
- **Export and Fn::ImportValue**: The network stack cannot change an exported ID while an application stack still imports it. This approach suits values that rarely change.

AWS documentation: [Get exported outputs from a deployed CloudFormation stack](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html), [Specify existing resources at runtime with CloudFormation-supplied parameter types](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-supplied-parameter-types.html)

</Quiz>

<Quiz
  qnum={47}
  total={65}
  question="A payment team deploys a Lambda function with CloudFormation. The template explicitly sets the timeout to 10 seconds but does not specify a memory size, so the function uses the default of 128 MB. During an incident last night, someone changed the timeout to 30 seconds and the memory to 512 MB in the console. Today, a developer runs drift detection on the stack. What is the result for this function?"
  options={[
    'The status is IN_SYNC, and no difference is listed',
    'The status is MODIFIED, and only the memory difference is listed',
    'The status is MODIFIED, and only the timeout difference is listed',
    'The status is MODIFIED, and both differences are listed',
  ]}
  answer={2}>

**Correct: C**

Drift detection compares only **properties that the template sets explicitly**. The timeout is 10 seconds in the template and 30 seconds in reality, so it is listed as a difference. The memory size is not in the template, so the change to 512 MB is not listed. To track the memory size, the template has to set it, even if the value is the default.

- **IN_SYNC**: The template explicitly sets the timeout to 10 seconds, and the actual value is 30 seconds, so the function is marked as MODIFIED.
- **Only the memory**: The memory size is not in the template, so it is not compared. The property that the template sets and that was changed is the timeout.
- **Both listed**: The function used the default memory size, which the template does not set explicitly, so drift detection does not list this change.

AWS documentation: [Detect unmanaged configuration changes to stacks and resources with drift detection](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html)

</Quiz>

<Quiz
  qnum={48}
  total={65}
  question="A Lambda function serves requests through the alias live and is deployed with the CodeDeploy configuration LambdaCanary10Percent10Minutes. The deployment group uses a CloudWatch alarm that starts an automatic rollback when the overall error rate of the alias live exceeds 5%. In the last release, the new version failed 30% of its requests, but the alarm did not go off during the first 10 minutes, and the remaining traffic shifted to the new version as usual. The error rate of the old version is close to 0. Which change makes an automatic rollback possible while the new version receives only 10% of the traffic?"
  options={[
    'Change the alarm to the error rate of the new version only (ExecutedVersion dimension)',
    'Change the deployment configuration to LambdaLinear10PercentEvery1Minute',
    'Keep the alarm on the overall error rate, and lower the threshold from 5% to 4%',
    'Change the deployment configuration to LambdaCanary10Percent30Minutes',
  ]}
  answer={0}>

**Correct: A**

During the canary phase, the new version receives only 10% of the traffic. The overall error rate is 10% × 30% = **3%**, below the 5% threshold, so the alarm does not go off. The Lambda metrics `Errors` and `Invocations` can be split by version with the **`ExecutedVersion`** dimension. For the new version alone, the error rate is 30%, and the alarm starts the rollback.

- **Linear deployment**: The overall error rate reaches 6% only when the new version receives 20% of the traffic, which is beyond the 10% in the requirement.
- **Lower threshold**: The overall error rate is only 3%, which is still below 4%, so the alarm would not go off.
- **Longer canary phase**: The observation time gets longer, but the traffic share does not change, so the overall error rate stays at 3%.

AWS documentation: [Using CloudWatch metrics with Lambda](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics.html)

</Quiz>

<Quiz
  qnum={49}
  total={65}
  question="The React front end of a design studio is stored in GitHub. Designers want to review the result of every pull request before it is merged, so each pull request needs its own HTTPS URL, and no idle environment may remain after it is closed. The main branch is deployed to the custom domain of the company. The team has only two people and does not want to maintain the build and deployment process itself. Which approach fits best?"
  options={[
    'Create an Elastic Beanstalk environment for each branch, and switch versions with a CNAME swap',
    'Create a staging distribution with CloudFront continuous deployment, and route requests to it with a specific header',
    'Connect the repository to AWS Amplify Hosting, and map the main branch to the custom domain',
    'Deploy the build output to S3 with CodePipeline, and attach the custom domain to CloudFront',
  ]}
  answer={2}>

**Correct: C**

Once it is connected to a Git repository, **Amplify Hosting** manages builds, deployments, the CDN and certificates. With **web previews** turned on, each pull request is deployed to its own URL, which is removed automatically when the pull request is closed or merged.

- **Elastic Beanstalk environments**: The team would have to create and terminate the environments itself, and each one runs EC2 instances to serve static files.
- **CloudFront staging distribution**: A primary distribution has only one staging distribution, so each pull request cannot have its own URL.
- **S3 and CloudFront**: The team would have to maintain the pipeline and also build the URLs and the cleanup for each pull request. This is a common approach for a single production website.

AWS documentation: [Web previews for pull requests](https://docs.aws.amazon.com/amplify/latest/userguide/pr-previews.html), [Amplify Hosting User Guide](https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html)

</Quiz>

<Quiz
  qnum={50}
  total={65}
  question="A team's CodePipeline first deploys a new version of a Lambda function with CodeDeploy. After the deployment stage succeeds, the next stage runs a smoke test function through a Lambda invoke action. The logs of the test function show that all checks passed and that it ended normally within 20 seconds without any errors. However, the action stays in progress and finally fails with a timeout. What must the test function also do before it ends?"
  options={[
    'Call SignalResource with the logical ID of the resource in the stack',
    'Call PutJobSuccessResult with the job ID from the event',
    'Call PutLifecycleEventHookExecutionStatus with the hook execution ID',
    'Call SendTaskSuccess with the task token from the event',
  ]}
  answer={1}>

**Correct: B**

The test function is run by the **Lambda invoke action of the pipeline**. CodePipeline passes a job ID in the event and waits until the function reports the result with **PutJobSuccessResult** or PutJobFailureResult. Ending normally does not count as a report, so the action stays in progress until it times out. The execution role of the function also needs permission to call these two APIs.

- **SignalResource**: It tells CloudFormation that a resource with a creation policy is ready. This action waits for the result of a pipeline job, not for a stack signal.
- **Deployment hook API**: Only a deployment hook of CodeDeploy waits for this call. Here the deployment stage has already succeeded, and a pipeline action invokes the test function.
- **SendTaskSuccess**: It reports to a Step Functions task that waits for a task token. This pipeline does not use a state machine, and the event contains no task token.

AWS documentation: [Invoke an AWS Lambda function in a pipeline in CodePipeline](https://docs.aws.amazon.com/codepipeline/latest/userguide/actions-invoke-lambda-function.html)

</Quiz>

<Quiz
  qnum={51}
  total={65}
  question="A pipeline creates a CloudFormation test stack for every pull request and deletes the stack when the tests finish. The integration tests write reports to an S3 bucket in the stack, and this bucket has no DeletionPolicy. One deletion fails because the bucket still contains reports, and the stack status is DELETE_FAILED. The pipeline then runs delete-stack again with the FORCE_DELETE_STACK deletion mode. What is the final result?"
  options={[
    'The stack is deleted, and the bucket and reports are deleted with it',
    'The stack is deleted, the reports are deleted, and an empty bucket stays',
    'The stack is deleted, and the bucket and reports stay in the account',
    'The stack stays in DELETE_FAILED, and the bucket and reports are unchanged',
  ]}
  answer={2}>

**Correct: C**

**FORCE_DELETE_STACK** deletes a stack that is stuck in DELETE_FAILED. Resources that cannot be deleted are left behind, and the stack itself is deleted. The bucket still contains reports, so it cannot be deleted, and afterwards it no longer belongs to any stack. To leave nothing behind after the tests, the pipeline should **empty the bucket first**, before it deletes the stack.

- **Bucket deleted too**: S3 does not allow a bucket that still contains objects to be deleted, and CloudFormation does not empty it. The force mode does not change this.
- **Empty bucket stays**: The force mode does not delete objects in the bucket. The pipeline can empty the bucket before it deletes the stack.
- **Still DELETE_FAILED**: This would be the result of another deletion in standard mode. The force mode skips the bucket that cannot be deleted and finishes deleting the stack.

AWS documentation: [Delete a stack from the CloudFormation console](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html), [DeletionPolicy attribute](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html)

</Quiz>

## Part 4 · Troubleshooting and Optimization (Questions 52-65)

<Quiz
  qnum={52}
  total={65}
  question="The order service and the payment service of a booking system both run on ECS and send traces to AWS X-Ray through the AWS Distro for OpenTelemetry (ADOT). The sampling rate is 100%. The order service calls the payment service with an HTTP client that the team wrote itself. Each booking now produces two traces, and each trace contains only one service. The developers want to compare the time spent in both services within a single trace. Which approach fits best?"
  options={[
    'Send the traces of both services to the same ADOT collector',
    'Create an X-Ray group with a filter expression that covers both services',
    'Add the same annotation key and value to the segments of both services',
    'Pass the X-Amzn-Trace-Id header in HTTP requests between the services',
  ]}
  answer={3}>

**Correct: D**

X-Ray uses the **trace ID** to combine the segments of all services into one trace. The request that reaches the payment service has no **trace header**, so the service creates a new trace ID. Instrumentation libraries add the header automatically for common HTTP clients. With a custom client, the code must put the current trace ID and parent segment ID into X-Amzn-Trace-Id.

- **Same collector**: The collector only receives and forwards data. The payment service still does not get the trace ID of its caller, so it starts a new trace.
- **X-Ray group**: A group collects the traces that match a filter expression. It does not change which services each trace contains.
- **Same annotation**: An annotation helps to find the two traces of one booking, but the trace IDs still differ, so the traces are not merged.

AWS documentation: [AWS X-Ray concepts: tracing header](https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html)

</Quiz>

<Quiz
  qnum={53}
  total={65}
  question="Users upload photos to the uploads/ prefix of an S3 bucket. An event notification invokes a function, which writes a thumbnail back to the same prefix. Since the launch, each uploaded photo makes the function run about 16 times in a row before it stops, and the RecursiveInvocationsDropped metric has started to show values. A partner is allowed to read only this bucket, so the thumbnails must stay in it. Which approach fits best?"
  options={[
    'Write thumbnails to a thumbs/ prefix, and filter events by uploads/',
    'Write thumbnails to another bucket, and keep the current event notification',
    'Change recursive loop detection of the function from Terminate to Allow',
    'Set the reserved concurrency to 1, and set the asynchronous retries to 0',
  ]}
  answer={0}>

**Correct: A**

Writing thumbnails back to the prefix that triggers the function creates new events and forms a **recursive loop**. By default, Lambda detects this and stops the loop after about 16 invocations. When thumbnails go to thumbs/ and the notification matches only uploads/, the output of the function no longer triggers the function. AWS recommends separate buckets for input and output. If both must stay in one bucket, separate them by **prefix or suffix**.

- **Another bucket**: This would break the loop, but the partner can read only the original bucket and would not see the thumbnails.
- **Allow recursion**: With this setting, Lambda no longer stops the loop, so the function would keep triggering itself and the cost would grow.
- **Limit concurrency and retries**: The function would handle one event at a time, but every thumbnail would still create a new event, so the loop remains.

AWS documentation: [Use Lambda recursive loop detection to prevent infinite loops](https://docs.aws.amazon.com/lambda/latest/dg/invocation-recursion.html)

</Quiz>

<Quiz
  qnum={54}
  total={65}
  question="When a customer support system changes the status of a ticket, the code reads the current status with GetItem, writes the new status with UpdateItem, and then writes the status before and after the change to an audit record. When two agents update the same ticket at almost the same time, the audit record sometimes contains a wrong status before the change. The team requires that this value is the status that the update actually replaced. Which approach fits best?"
  options={[
    'Keep GetItem, and set its ConsistentRead parameter to true',
    'Remove GetItem, and set ReturnValues of UpdateItem to UPDATED_OLD',
    'Remove GetItem, and set ReturnValues of UpdateItem to UPDATED_NEW',
    'Keep the read step, and change GetItem to TransactGetItems',
  ]}
  answer={1}>

**Correct: B**

The cause is the **gap between the read and the write**, during which another agent may update the ticket. UpdateItem is atomic for a single item. With **ReturnValues** set to UPDATED_OLD, the response contains the attribute values that this update replaced, so there is no gap, and no extra read capacity is consumed.

- **Strongly consistent read**: It reads the latest status at that moment, but another agent can still finish an update between the read and the write.
- **UPDATED_NEW**: It returns the status after the update, which the code already knows. The status before the update stays unknown.
- **Transactional read**: The transaction covers only the read. After it ends and before the write, another agent can still change the status.

AWS documentation: [Working with items and attributes in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html)

</Quiz>

<Quiz
  qnum={55}
  total={65}
  question="An account has a Lambda concurrency limit of 1,000. To keep other functions from using the capacity of the payment function, a team configures reserved concurrency of 300 for the payment function. The other functions have no reserved concurrency. At the peak of a sales event, the payment function needs 400 concurrent executions, and the other functions need 500 in total. What happens at the peak?"
  options={[
    'The payment function is throttled, but the other functions are not',
    'The other functions are throttled, but the payment function is not',
    'Both the payment function and the other functions are throttled',
    'Neither the payment function nor the other functions are throttled',
  ]}
  answer={0}>

**Correct: A**

**Reserved concurrency** is a guarantee and **also an upper limit**. The payment function can run at most 300 concurrent executions. When it needs 400, the excess is throttled, and the function cannot borrow unused capacity from the account. The other functions share the remaining 1,000 − 300 = 700, which covers the 500 they need. To fix the problem, raise the reserved concurrency of the payment function to 400 or more.

- **Only the others throttled**: After the 300 reserved, the other functions still have 700 available, which is more than the 500 they need. The payment function is the one that runs short.
- **All throttled**: Demand of the payment function above 300 is throttled and does not take shared capacity, so the 700 for the other functions are not affected.
- **No throttling**: The total need of 900 is below the account limit of 1,000, but the payment function can use only its own 300.

AWS documentation: [Configuring reserved concurrency for a function](https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html)

</Quiz>

<Quiz
  qnum={56}
  total={65}
  question="The dispatch function of a ride-hailing platform writes the wait time of each order in seconds to CloudWatch Logs in JSON format. The operations team needs an alarm when the average wait time within 5 minutes exceeds 120 seconds, and the alarm must be active tomorrow. The function is in a code freeze, and no new version can be deployed for two weeks. Which approach fits best?"
  options={[
    'Output the metric from the function in embedded metric format (EMF)',
    'Call PutMetricData in the function, and publish the metric directly',
    'Calculate the average with a Logs Insights query, and add the result to a dashboard',
    'Create a metric filter on the log group, and generate the metric from the logs',
  ]}
  answer={3}>

**Correct: D**

The wait time is already in the logs as a JSON field, so the function does not need to change. A **metric filter** matches log events and publishes the field value as a CloudWatch metric, and an **alarm** can then use the 5-minute average. The filter processes only log events written after its creation, which is enough for an alarm that starts tomorrow.

- **EMF**: This format suits functions that emit metrics in their logs, but it requires a change to the output and a new deployment, which the code freeze does not allow.
- **PutMetricData**: This requires an additional API call in the code and a new deployment, which the code freeze does not allow.
- **Logs Insights dashboard**: A dashboard only shows the query result. It does not notify anyone when the average exceeds 120 seconds.

AWS documentation: [Filter pattern syntax for metric filters](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html), [CloudWatch embedded metric format](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html)

</Quiz>

<Quiz
  qnum={57}
  total={65}
  question="An SQS standard queue in a logistics system retains messages for 4 days and has a dead-letter queue. Messages with wrong addresses are retried repeatedly during downstream maintenance and stay in the source queue for up to 3 days before they move to the dead-letter queue. The support team checks the dead-letter queue only once a week, so each message must be kept for at least 7 days after it moves there. What is the minimum retention period, in days, for the dead-letter queue?"
  options={[
    '7 days',
    '10 days',
    '11 days',
    '14 days',
  ]}
  answer={1}>

**Correct: B**

When a message from a standard queue moves to the dead-letter queue, its **retention is still counted from the time it was originally sent**. The oldest messages have already spent 3 days in the source queue and must be kept for another 7 days, so at least 3 + 7 = 10 days are needed. With FIFO queues, the clock restarts when the message moves.

- **7 days**: This counts from the move to the dead-letter queue. A standard queue does not restart the clock, so a message that spent 3 days in the source queue would be kept for only 4 more days.
- **11 days**: This adds the 4-day retention period of the source queue to the 7 days, but a message stays in the source queue for at most 3 days.
- **14 days**: This is the longest retention period that SQS allows. It would work, but it is not the minimum.

AWS documentation: [Using dead-letter queues in Amazon SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)

</Quiz>

<Quiz
  qnum={58}
  total={65}
  question="A payment function catches all exceptions, writes a warning to CloudWatch Logs, and then returns a fallback result, so the Errors metric is always 0. The logs normally contain many known warnings. After each release, a few new warnings that nobody has seen before often appear, and their wording cannot be known in advance. The team usually finds out from customer complaints days later. It wants to be notified on the day of the release and does not assign anyone to watch the logs. Which approach fits best?"
  options={[
    'Create a log anomaly detector for the log group, and set an alarm on detected anomalies',
    'Create an anomaly detection model for the Errors metric, and set an alarm that uses it',
    'Generate a Logs Insights query from natural language, and add it to a monitoring dashboard',
    'Create a metric filter for the WARN level, and set an alarm on the resulting metric',
  ]}
  answer={0}>

**Correct: A**

A **log anomaly detector** uses machine learning to learn the usual message patterns from past logs. It then regularly compares new logs with them and flags patterns that are new or unusually frequent, so no keyword has to be known in advance. With an **alarm** on the detected anomalies, the team is notified on the day of the release.

- **Anomaly detection on Errors**: The function catches all exceptions, so Errors always stays at 0 and there is no change to detect.
- **Logs Insights query**: Someone must know what to search for and must look at the dashboard. The wording of new warnings is not known in advance, and nobody is assigned to watch.
- **Metric filter for WARN**: The logs already contain many known warnings, so a few new ones hardly change the count. This approach suits strings or fields that are known in advance.

AWS documentation: [Log anomaly detection](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/LogsAnomalyDetection.html)

</Quiz>

<Quiz
  qnum={59}
  total={65}
  question="A function of a ticketing website connects to Aurora PostgreSQL through an ORM. The connection is created outside the handler and reused within the same execution environment. When ticket sales open, most of the work is writing orders, and the function scales to about 1,500 execution environments. The database reports too many connections, while its CPU utilization stays below 30%. The team does not plan to rewrite the data access code and cannot reject any requests. Which approach fits best?"
  options={[
    'Run the SQL statements through the RDS Data API',
    'Add two Aurora Replicas to the cluster',
    'Add RDS Proxy between the function and the cluster',
    'Limit the reserved concurrency of the function to 300',
  ]}
  answer={2}>

**Correct: C**

Every execution environment keeps one connection, and most of the 1,500 connections are idle, so the database runs out of **connections** before it runs out of CPU. **RDS Proxy** maintains a shared connection pool in which many client connections share a small number of database connections. The function only needs to use the proxy endpoint, and the data access code stays almost unchanged.

- **RDS Data API**: It runs SQL over HTTPS, so the function needs no database connection. However, the existing access through the ORM and its driver would have to be rewritten, which the team does not plan to do.
- **Aurora Replicas**: Replicas take over only reads. When sales open, most of the work is writes, and those connections still go to the writer instance.
- **Limit concurrency**: The number of connections drops, but requests above 300 concurrent executions are throttled, and the team cannot reject requests.

AWS documentation: [Amazon RDS Proxy for Aurora](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-proxy.html)

</Quiz>

<Quiz
  qnum={60}
  total={65}
  question="A function analyzes medical checkup images with a single thread and takes about 8 seconds per invocation. The function has 3,538 MB of memory, which corresponds to 2 vCPUs. During the run, CPU utilization is about 50%, and the memory in use stays below 1 GB. Each analysis consists of two independent images of similar size, left and right. The team wants each invocation to finish within 5 seconds, and the compute cost must not increase. Which approach fits best?"
  options={[
    'Keep the single thread, and increase the memory to 10,240 MB',
    'Keep the single thread, and configure provisioned concurrency for the alias',
    'Process in two parallel processes, and increase the memory to 10,240 MB',
    'Process in two parallel processes, and keep the current memory',
  ]}
  answer={3}>

**Correct: D**

With 2 vCPUs, a utilization of 50% means that the single thread fills only 1 of them. The two images are independent, so two processes can use both vCPUs at the same time, and the run takes about 8 ÷ 2 = 4 seconds. The memory stays the same, so the usage drops to half of the current 3,538 MB × 8 seconds, which is about 27.6 GB-seconds. **More memory adds vCPUs**, but only **code that runs in parallel** can use more than 1 vCPU.

- **More memory only**: A single thread can fill at most 1 vCPU, so it cannot use any more of them. The run time stays the same, and the cost rises.
- **Provisioned concurrency**: It shortens cold starts. These 8 seconds are spent on computation, so the run time does not change.
- **Parallel with more memory**: The time drops to about 4 seconds, but 10 GB × 4 seconds = 40 GB-seconds, which is more than the current 27.6 GB-seconds or so, and the cost rises.

AWS documentation: [Configure Lambda function memory](https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html)

</Quiz>

<Quiz
  qnum={61}
  total={65}
  question="A media platform uses an ECS service to process transcoding jobs from an SQS queue. Each task handles one job at a time. A job takes about 60 seconds, most of which is spent waiting for an external encoding service, and CPU utilization is about 15%. The nightly quota of the external service is 3,000 jobs, and when more jobs than that are waiting, the on-call staff must be notified to buy more quota. In addition, the number of tasks must follow the backlog, and new jobs should normally start within 5 minutes. Which two settings fit best? (Choose TWO)"
  options={[
    'Set an alarm for when ApproximateNumberOfMessagesVisible exceeds 3,000',
    'Create a target tracking policy on the number of in-flight messages with a target of 5',
    'Create a target tracking policy on visible messages per task with a target of 5',
    'Set an alarm for when ApproximateAgeOfOldestMessage exceeds 300 seconds',
    'Create a target tracking policy on average service CPU utilization with a target of 50%',
  ]}
  answer={[0, 2]}>

**Correct: A, C**

Whether more quota is needed depends on the **number** of waiting jobs, so the alarm uses ApproximateNumberOfMessagesVisible. Scaling depends on the **backlog per task**. A job takes 60 seconds and must start within 5 minutes, so each task can have a backlog of at most 300 ÷ 60 = 5 jobs. The number of visible messages divided by the number of running tasks falls as tasks are added, which suits target tracking.

- **In-flight messages**: Each task handles one job at a time, so this number is at most the number of tasks and does not show how many jobs are waiting.
- **Age of the oldest message**: It shows how long messages wait. It cannot tell whether more than 3,000 jobs are waiting.
- **CPU utilization**: The tasks mostly wait for the external service. CPU utilization stays at about 15% no matter how large the backlog is, so it never reaches 50% and no tasks are added.

AWS documentation: [Scaling policy based on Amazon SQS](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html), [Create a target tracking scaling policy using metric math](https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking-metric-math.html)

</Quiz>

<Quiz
  qnum={62}
  total={65}
  question="A REST API provides reconciliation files for download through a Lambda proxy integration. The function uses Node.js 24.x. Small files work. When a file is larger than about 6 MB, the client receives a 502 response, and the function log shows that the response size exceeds the limit. The largest reconciliation file is about 40 MB, and the function can generate it within a few seconds. The client is a system of a partner and cannot be changed, and the firewall of the partner allows connections only to the domain of this API. Which approach fits best?"
  options={[
    'Write the file to S3, and return a presigned URL in the response',
    'Switch the function and the API integration to response streaming',
    'Enable response compression on the REST API with a threshold of 1 MB',
    'Replace the REST API with an HTTP API, and return the file directly',
  ]}
  answer={1}>

**Correct: B**

The response of a **synchronous Lambda invocation is limited to 6 MB**. Above that, the invocation fails and API Gateway returns 502. With **response streaming**, the function sends the file in parts, and a single response can be up to 200 MB. A 40 MB file therefore fits into one response, and neither the domain nor the client has to change. Writing the file to S3 and returning a presigned URL would suit a client that can be changed and can reach S3.

- **S3 presigned URL**: This is the most common way to deliver large files, but the client cannot be changed, and the firewall does not allow connections to the domain of S3.
- **Response compression**: API Gateway compresses the response only after it receives it from the function. A response above 6 MB already fails in Lambda.
- **HTTP API**: The 6 MB limit belongs to synchronous Lambda invocation, and it remains with an HTTP API.

AWS documentation: [Configuring a Lambda function to stream responses](https://docs.aws.amazon.com/lambda/latest/dg/configuration-response-streaming.html), [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)

</Quiz>

<Quiz
  qnum={63}
  total={65}
  question="A function is attached to the private subnets 10.0.1.0/24 and 10.0.2.0/24 in two Availability Zones and queries an RDS for MySQL database in the same VPC. About half of the execution environments time out when they connect, and the others work. The security group of the database allows port 3306 only from 10.0.1.0/24. Both subnets use the default network ACL, which allows all traffic. The function must keep using both Availability Zones. Which approach fits best?"
  options={[
    'In the function security group, allow port 3306 from the database security group',
    'In the network ACL of the second subnet, allow inbound ports 1024 to 65535',
    'In the database security group, allow port 3306 from the function security group',
    'In the route table of the second subnet, add a route to a NAT gateway',
  ]}
  answer={2}>

**Correct: C**

Only execution environments in 10.0.2.0/24 time out, because the **security group of the database** does not allow this source. When the rule uses the **security group of the function** as its source, it matches every execution environment in any subnet and with any IP address. New subnets will not require a change either.

- **Inbound rule on the function**: The function starts the connection, and security groups are stateful, so responses are already allowed. The blocked traffic is the traffic into the database.
- **Network ACL rule**: The default network ACL already allows all traffic, so responses are not blocked there.
- **NAT gateway route**: The function and the database are in the same VPC, so the traffic uses the local route and does not need a NAT gateway.

AWS documentation: [Security group rules](https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html), [Giving Lambda functions access to resources in an Amazon VPC](https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html)

</Quiz>

<Quiz
  qnum={64}
  total={65}
  question="The p95 latency of a price lookup function is as high as 2.6 seconds. A developer summarized one day of logs and Lambda Insights metrics. The average Duration is 2,400 milliseconds. Only 1% of invocations show an Init Duration, which is about 500 milliseconds. The CPU time per invocation is about 90 milliseconds. The memory setting is 1,024 MB, and Max Memory Used is about 140 MB. Which conclusion fits these data best?"
  options={[
    'Most of the latency comes from the initialization phase of cold starts',
    'The function has too little memory, and garbage collection runs often',
    'The function gets too little CPU, and computation fills the run time',
    'The function spends most of its time waiting for downstream responses',
  ]}
  answer={3}>

**Correct: D**

Each run takes 2,400 milliseconds, but the CPU works for only about 90 of them. The rest of the time the function is **waiting for I/O**, such as responses from a downstream API or a database. More memory or provisioned concurrency would help little here. Use **tracing** to find the slowest downstream call, and improve that call.

- **Cold starts**: Only 1% of invocations go through initialization, and it adds only about 500 milliseconds. The other 99% have no cold start and still take about 2.4 seconds on average.
- **Too little memory**: At most about 140 of 1,024 MB are used, which is far below the limit.
- **Too little CPU**: Only about 90 of the 2,400 milliseconds are CPU time, which is less than 4%. If computation were the bottleneck, this number would be much higher.

AWS documentation: [Using Lambda Insights](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Lambda-Insights.html), [Using CloudWatch Logs with Lambda](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs.html)

</Quiz>

<Quiz
  qnum={65}
  total={65}
  question="The category pages of an online store read product lists with Query through a DAX cluster, but the cache hit rate is close to 0, and the RCU consumption of DynamoDB has not dropped. All reads set ConsistentRead=true. Each category is viewed only about once every 20 minutes on average. The TTL of both the item cache and the query cache is the default of 5 minutes. The nodes use only about 30% of their memory, and nothing has been evicted. The category pages may show data that is up to 1 hour old. Which two changes are needed together? (Choose TWO)"
  options={[
    'Increase the TTL of the query cache to 1 hour',
    'Switch the reads to eventually consistent',
    'Increase the number of cluster nodes to 5',
    'Change to a node type with more memory',
    'Increase the TTL of the item cache to 1 hour',
  ]}
  answer={[0, 1]}>

**Correct: A, B**

DAX passes **strongly consistent reads** straight to DynamoDB and does not cache the results, so the reads must first become eventually consistent. After that change, each category is still read only once every 20 minutes on average, when a TTL of 5 minutes has long expired. The TTL of the **query cache**, which Query uses, must therefore be longer too. Writes do not update the query cache, so a list can be up to 1 hour old, which is just acceptable here.

- **More nodes**: More nodes increase read throughput and availability, but lists stay in the cache for the same time and have still expired after 20 minutes.
- **Larger nodes**: Only about 30% of the memory is used and nothing has been evicted, so a lack of space is not the cause of the low hit rate.
- **Item cache TTL**: This cache holds items read with GetItem and BatchGetItem. The category pages use Query, and those results go to the query cache.

AWS documentation: [DAX and DynamoDB consistency models](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.consistency.html), [Managing DAX clusters: configuring TTL settings](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.cluster-management.html)

</Quiz>

</ExamMode>

---

👉 Review: [Cheat Sheet and Decision Guide](./cheatsheet.md)
