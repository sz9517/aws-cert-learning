---
sidebar_position: 7
title: Domain 4 Practice Questions
---

# Domain 4 Practice Questions (official exam style)

These 20 questions cover Domain 4: how to monitor models and agents, how to detect drift, how to control cost, and how to protect data, models, and endpoints. Pick your answer first, then click "**Show answer & explanation**". Every option is something that works on AWS, and the conditions in the question decide which one fits best. It includes both **single-answer** and **multiple-answer (Choose TWO)** questions. All questions are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={20}
  question="A model predicts apartment rents. Its inputs look almost the same as during training: every feature has a PSI below 0.05, and the share of missing values has not changed. After a new rent subsidy started, actual rents came in, and the average error of the model rose from 800 to 2,600 dollars. Which diagnosis and action fit best?"
  options={[
    'Concept drift: retrain with recent data',
    'Data drift: retrain with the original data',
    'Training-serving skew: use one preprocessing script',
    'A data quality problem: add range checks to the pipeline',
  ]}
  answer={0}>

**Correct: A**

The inputs did not change, but **the same apartment now has a different rent**. This is **concept drift**. Old data does not contain the new relationship, so the model needs training data from after the start of the subsidy.

- **Data drift**: The low PSI values show that the distribution of the inputs is unchanged. Training again on the original data would produce nearly the same model.
- **Training-serving skew**: With different preprocessing, the model would have been wrong from its first day. Here the error only grew after the subsidy started.
- **Data quality problem**: Missing values and distributions are normal, so range checks would find nothing.

AWS documentation: [Alternatives after the change in Model Monitor availability](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html)

</Quiz>

<Quiz
  qnum={2}
  total={20}
  question="An internal tool uses a serverless endpoint in SageMaker AI. When people start working at 9 a.m., the first requests take 6 seconds, and later ones stay below 200 milliseconds. CloudWatch shows a steady ModelLatency of about 120 milliseconds. Only OverheadLatency is high in the morning. What improves the first requests best?"
  options={[
    'Set Provisioned Concurrency on a schedule',
    'Quantize the model and deploy it again',
    'Raise the maximum concurrency of the endpoint',
    'Give the endpoint more memory',
  ]}
  answer={0}>

**Correct: A**

The model itself is as fast as before. The extra time is the **start of the container**, a **cold start**. Because the busy time is known, a schedule can prepare **Provisioned Concurrency** in advance.

- **Quantized model**: Quantization makes the model smaller and faster, but the container would still start from zero every morning.
- **Higher maximum concurrency**: It sets how many requests can run at the same time. It does not start containers in advance.
- **More memory**: It can shorten the computation. ModelLatency is low all the time, however, so the computation is not the slow part.

AWS documentation: [Serverless inference](https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html)

</Quiz>

<Quiz
  qnum={3}
  total={20}
  question="A bank learns only after 12 months whether a customer defaults on a loan. Two months after a credit model went live, the economy turned down. The head of risk wants to know now whether current applicants already differ strongly from the customers in the training data. Which approach fits best?"
  options={[
    'Deploy a shadow variant and compare the response times of both models',
    'Retrain the model with the applications of the last two months',
    'Calculate recall every week and send an alarm when it falls below a threshold',
    'Compare current inputs and predicted scores with the training data by PSI',
  ]}
  answer={3}>

**Correct: D**

Without outcomes, no accuracy can be calculated. But the **distribution of the inputs and of the predicted scores** can be compared today. **PSI or a KS test** shows a changed population before losses appear.

- **Shadow variant**: It checks whether a new model runs well. It says nothing about a change in the applicants.
- **Retraining**: These applications have no labels yet, so they cannot be used for supervised training. The question of the manager would also stay open.
- **Weekly recall**: Recall needs to know who really defaulted, and this answer arrives only after a year.

AWS documentation: [Alternatives after the change in Model Monitor availability](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html)

</Quiz>

<Quiz
  qnum={4}
  total={20}
  question="A video platform runs two recommendation models on one SageMaker AI endpoint, with weights of 80 and 20, and compares the watch time of the two groups of viewers. An analyst notices that the same viewer may get the other model after every page refresh, so the results cannot be compared. What should be changed?"
  options={[
    'Change both weights to 50 and run the test for more days',
    'Let the application assign groups by viewer ID and set TargetVariant',
    'Turn on sticky sessions at the load balancer of the application',
    'Turn the new model into a shadow variant and record its responses',
  ]}
  answer={1}>

**Correct: B**

The weights split **every single request** at random and do not remember viewers. To keep a viewer in one group, the application assigns the group by **viewer ID** and names the variant with **TargetVariant**.

- **Equal weights**: The groups would be more balanced, but each request would still be random, and viewers would keep switching.
- **Sticky sessions**: They tie a viewer to one web server. The endpoint would still choose a variant for each request.
- **Shadow variant**: Viewers never see the results of a shadow variant, so its effect on watch time stays unknown.

AWS documentation: [Testing models with production variants](https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html)

</Quiz>

<Quiz
  qnum={5}
  total={20}
  question="A supermarket chain checks its sales forecast model for drift every day. Today the PSI of the feature “store size” jumped from 0.03 to 0.9, while the other 20 features did not change. The value of every store is exactly 3.3 times the value of yesterday, and the store system was updated last night. Which reaction fits best?"
  options={[
    'Retrain with the data of the last week and deploy the new model',
    'Remove this feature from the model, then retrain and deploy',
    'Correct the unit upstream and redo the affected predictions',
    'Raise the alarm threshold for this feature and watch it for a week',
  ]}
  answer={2}>

**Correct: C**

Stores do not all grow overnight. The same factor everywhere means that **the unit changed upstream**, which is a **data quality** problem. Once the source is corrected, the model works again. Training on the wrong values would only teach the model the mistake.

- **Retraining**: This is right for real drift. Here it would mix two units in the training data and make the model worse.
- **Removing the feature**: Store size is still useful, only its unit is wrong. Without it, forecasts would get worse, and the model would need a new validation.
- **Higher threshold**: The alarm would stop, but wrong forecasts would continue to drive the orders of every store.

AWS documentation: [Alternatives after the change in Model Monitor availability](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html)

</Quiz>

<Quiz
  qnum={6}
  total={20}
  question="At the start of every minute, a support system sends 30 summary requests to Amazon Bedrock at the same time. Each has 1,000 input tokens and produces about 200, and `max_tokens` is set to 8,000. The quota is 200,000 tokens per minute. Real usage is below 20% of the quota, yet InvocationThrottles keeps rising. The team wants a solution today without extra cost. Which approach fits best?"
  options={[
    'Lower max_tokens to about the real length of a summary',
    'Turn on prompt caching for the system prompt of each request',
    'Request a higher quota of tokens per minute for this model',
    'Buy Provisioned Throughput for this model',
  ]}
  answer={0}>

**Correct: A**

When a request **starts**, Bedrock deducts input plus `max_tokens`. That is 30 × 9,000 = **270,000**, more than the quota of 200,000, although only 30 × 1,200 = 36,000 are really used. With `max_tokens` at 400, the start needs only 30 × 1,400 = 42,000.

- **Prompt caching**: It reduces the quota used by input. Here most of the quota is taken by the 8,000 tokens reserved for output.
- **Higher quota**: A higher quota would also let the requests pass, but it has to be reviewed first and may not be ready today. The cause would remain.
- **Provisioned Throughput**: It gives a fixed capacity but is paid by the hour. With real usage below 20% of the quota, this expense is not needed.

AWS documentation: [How tokens are counted in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html), [Amazon Bedrock runtime metrics](https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html)

</Quiz>

<Quiz
  qnum={7}
  total={20}
  question="A legal tool shows contract summaries through ConverseStream. Users report that summaries of long contracts often stop in the middle of a sentence, while short contracts work. The logs show a `messageStop` event every time, no errors, and no action by a guardrail. Even the longest contract plus its summary fills only 30% of the context window. What is the most likely cause?"
  options={[
    'The browser closes the connection before the stream ends',
    'The summary reaches the max_tokens limit',
    'The contract is longer than the context window of the model',
    'The account has used up its tokens per minute',
  ]}
  answer={1}>

**Correct: B**

A `messageStop` event means that the stream **ended normally** and the model stopped by itself. Long contracts need longer summaries, and these are cut off at the **max_tokens** limit. The **stopReason** in the event confirms it.

- **Closed connection**: With a broken connection, the final `messageStop` event would not arrive.
- **Context window exceeded**: The stem says that only 30% is used, which is far from the limit of the context window.
- **Quota used up**: A request above the quota is rejected with a throttling error. It does not return half of an answer.

AWS documentation: [Amazon Bedrock runtime metrics](https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html), [How tokens are counted in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html)

</Quiz>

<Quiz
  qnum={8}
  total={20}
  question="A team runs a LangGraph agent in AgentCore Runtime and has already enabled CloudWatch Transaction Search. The generative AI observability page shows the number of sessions, latency, and error rates, but not how long each single model or tool call takes. What is still missing?"
  options={[
    'Move the agent to the Strands Agents framework',
    'Turn on data events in CloudTrail',
    'Instrument the code of the agent with ADOT',
    'Turn on model invocation logging in Bedrock',
  ]}
  answer={2}>

**Correct: C**

AgentCore provides **metrics** by itself. The **traces and spans** inside an agent only appear after the code has been instrumented with the **AWS Distro for OpenTelemetry (ADOT)**.

- **Other framework**: AgentCore works with LangGraph. The agent does not have to be rewritten to get traces.
- **CloudTrail data events**: They record who called which API, for audits. They do not show the inner steps of an agent and their duration.
- **Model invocation logging**: It stores the input and output of model calls. Tool calls are missing, and the steps of one request are not linked.

AWS documentation: [Sessions, traces, and spans in AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-telemetry.html)

</Quiz>

<Quiz
  qnum={9}
  total={20}
  question="A travel agent handles about 50,000 conversations a day. The team wants to know continuously whether the agent picks the right tools and reaches the goals of customers in real conversations. People can review only a few dozen conversations per day, and the team does not want to build its own scoring process. Which approach fits best?"
  options={[
    'Set up online evaluation in AgentCore Evaluations',
    'Compare two foundation models with programmatic evaluation in Bedrock',
    'Export the conversations to S3 and query them with Athena',
    'Create CloudWatch alarms for error rate and latency',
  ]}
  answer={0}>

**Correct: A**

**Online evaluation** in **AgentCore Evaluations** samples live traffic, lets a judge model score points such as tool selection and goal success, and keeps the results up to date.

- **Programmatic evaluation in Bedrock**: It tests a model with a fixed set of prompts. It does not see which tools the agent picks in real conversations.
- **Athena queries**: They count conversations and measure length. They cannot judge whether a goal was reached, and the scoring would have to be built.
- **CloudWatch alarms**: A wrong tool usually causes no error and may even be fast, so the alarm would stay silent.

AWS documentation: [AgentCore Evaluations](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html)

</Quiz>

<Quiz
  qnum={10}
  total={20}
  question="An image classification model receives a steady 4 requests per second all day, and each must be answered within 300 milliseconds. Load tests show: `ml.c7i.xlarge` costs 0.25 dollars per hour, answers in 180 milliseconds, and handles up to 8 requests per second. `ml.g5.xlarge` costs 1.40 dollars per hour, answers in 15 milliseconds, and handles up to 200. The service must survive the failure of any single Availability Zone. Which setup meets the requirements at the lowest cost?"
  options={[
    'One ml.g5.xlarge with auto scaling',
    'Two ml.c7i.xlarge in two Availability Zones',
    'One ml.c7i.xlarge with auto scaling',
    'Two ml.g5.xlarge in two Availability Zones',
  ]}
  answer={1}>

**Correct: B**

Both types are fast enough, and one instance of either could carry the whole load. To survive the loss of an Availability Zone, **two** instances are needed: 2 × 0.25 = **0.50 dollars** with CPUs, and 2 × 1.40 = 2.80 dollars with GPUs. At this load, the speed of the GPU is wasted.

- **One GPU instance**: If its Availability Zone fails, the service is down until a new instance has started.
- **One CPU instance**: It is the cheapest choice, but the service stops when its Availability Zone fails.
- **Two GPU instances**: This meets every requirement, but it costs 2.80 dollars per hour, more than five times as much.

AWS documentation: [Inference options in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)

</Quiz>

<Quiz
  qnum={11}
  total={20}
  question="A recommendation model runs in containers on AWS Fargate with Amazon ECS, with steady inference traffic all year. The team has already sized its tasks well and may move part of the traffic to AWS Lambda next year. It now wants to commit to one year of usage for a discount. Which option should it buy?"
  options={[
    'SageMaker AI Savings Plans',
    'EC2 Instance Savings Plans',
    'Compute Savings Plans',
    'EC2 Reserved Instances',
  ]}
  answer={2}>

**Correct: C**

What counts is **where the work runs**, not that it is machine learning. **Compute Savings Plans** cover EC2, **Fargate, and Lambda**, so the discount stays after the move.

- **SageMaker AI Savings Plans**: They only apply to SageMaker AI instances, and this model does not run on SageMaker AI.
- **EC2 Instance Savings Plans**: Their discount is higher, but they are tied to one EC2 family in one Region and do not include Fargate or Lambda.
- **EC2 Reserved Instances**: They only apply to EC2 instances. Tasks on Fargate would get no discount.

AWS documentation: [Savings Plans types](https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html)

</Quiz>

<Quiz
  qnum={12}
  total={20}
  question="A team turned on prompt caching for a system prompt of 4,000 tokens, with a checkpoint at its end. After a week, CacheReadInputTokenCount is almost 0, while CacheWriteInputTokenCount is high. The first line of the system prompt contains the current date and time to the second. About 50 requests arrive per minute, and the model needs at least 1,024 tokens to cache a prefix. What should be changed?"
  options={[
    'Change the lifetime of the cache to 1 hour',
    'Add another checkpoint in the middle of the system prompt',
    'Add more examples to the system prompt',
    'Move the time into the user message',
  ]}
  answer={3}>

**Correct: D**

The cache compares **everything from the start to the checkpoint**, and a single different character counts as a new prefix. The seconds in the first line change each time, so every request writes a new entry. When the time comes after the system prompt, the prefix stays **identical**.

- **Longer lifetime**: With 50 requests per minute, 5 minutes are enough. When each prefix is different, a longer lifetime does not create hits.
- **Another checkpoint**: A checkpoint in the middle would also include the time in the first line, so it would change with each request.
- **Longer prompt**: With 4,000 tokens, the prompt is already above the minimum. More text would only make each write more expensive.

AWS documentation: [Prompt caching](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html)

</Quiz>

<Quiz
  qnum={13}
  total={20}
  question="A marketing application and a support application use the same Bedrock model in one account and share one IAM role. The finance team wants to see the monthly model costs of each application separately in Cost Explorer. The developers can change the calling code. Which approach fits best?"
  options={[
    'Add the name of the application to requestMetadata in every call',
    'Create a CloudWatch dashboard for each model ID',
    'Create one budget per application in AWS Budgets',
    'Give each application its own tagged application inference profile',
  ]}
  answer={3}>

**Correct: D**

An **application inference profile** is a resource that can carry tags. When each application calls its own profile, the **cost allocation tag** reaches the bill and Cost Explorer.

- **requestMetadata**: It is only written to the model invocation logs. It helps to analyze single requests but does not appear in Cost Explorer.
- **CloudWatch dashboards**: Both use the same model ID, so the numbers are mixed. The metrics also show tokens, not costs.
- **AWS Budgets**: A budget also needs tags or accounts to separate costs. Without them, it cannot tell the applications apart.

AWS documentation: [Per-request metadata tagging](https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-request-metadata.html)

</Quiz>

<Quiz
  qnum={14}
  total={20}
  question="A research agent sometimes gets stuck in a loop and uses tokens worth more than a hundred dollars within ten minutes. The company has set up AWS Budgets, but the alerts always arrive hours later. The team must make sure that the model costs of any single task never exceed 5 dollars. Which approach fits best?"
  options={[
    'Add up tokens in the agent loop and stop the task at the limit',
    'Move the model to Provisioned Throughput',
    'Add a budget action in AWS Budgets that applies a deny policy',
    'Turn on Cost Anomaly Detection and notify the team through SNS',
  ]}
  answer={0}>

**Correct: A**

A budget looks at the spend of the **whole account** and does so with a delay, so it cannot control a single task. Only a check **at run time** can really stop it: add up the tokens after each step, convert them into costs, and **end the task** at the limit.

- **Provisioned Throughput**: The hourly price would be fixed and also due without any task. It does not limit a single task.
- **Budget action**: Its cost data is hours old. Even an AI cost budget, which is updated within minutes, blocks requests of the whole account, not the one task that exceeds 5 dollars.
- **Cost Anomaly Detection**: It finds unusual spending, but it also reports afterward and does not stop a task.

AWS documentation: [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html), [What is Amazon Bedrock AgentCore?](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)

</Quiz>

<Quiz
  qnum={15}
  total={20}
  question="A training job gets AccessDenied while reading from S3. The policy of its execution role allows `s3:GetObject` and `s3:ListBucket` for the bucket, and the bucket policy denies nothing. In the same bucket, files encrypted with SSE-S3 can be read, and only files encrypted with a customer managed KMS key fail. What should be checked first?"
  options={[
    'The Block Public Access settings of the bucket and its ACLs',
    'The s3:PutObject permission of the role and its prefix',
    'The kms:Decrypt permission of the role and the key policy',
    'The S3 Gateway endpoint of the VPC and its route table',
  ]}
  answer={2}>

**Correct: C**

Reading an SSE-KMS object needs **two permissions**: S3 must allow the read, and **KMS must allow the decryption**. The role needs `kms:Decrypt`, and the **key policy** must let the role use the key.

- **Block Public Access**: It only blocks public access and does not affect roles in the account that have permission.
- **s3:PutObject**: It is needed for writing objects, while the failing action is a read.
- **S3 Gateway endpoint**: Other files in the same bucket can be read, so the network works. A network problem usually causes a timeout, not AccessDenied.

AWS documentation: [Decrypt in AWS KMS](https://docs.aws.amazon.com/kms/latest/APIReference/API_Decrypt.html)

</Quiz>

<Quiz
  qnum={16}
  total={20}
  question="A training container has to read features from an Aurora database inside a VPC and write the model to S3. The security team demands that the container cannot reach the internet. Which configuration fits best?"
  options={[
    'Use VpcConfig with private subnets that have NAT, and create an S3 endpoint',
    'Use VpcConfig with subnets without NAT, and create an S3 endpoint',
    'Use the default network, and open the security group of Aurora',
    'Turn on network isolation, and give the role permission for Aurora',
  ]}
  answer={1}>

**Correct: B**

The container must **reach a database inside the VPC**, so the job needs a **VpcConfig**. In a subnet **without a NAT gateway**, there is no path to the internet, and S3 is reached through a VPC endpoint.

- **Private subnets with NAT**: The database and S3 can be reached, but the NAT gateway also gives the container a way to the internet.
- **Default network**: It is outside your VPC, has no private path to Aurora, and can reach the internet.
- **Network isolation**: It keeps the container off the internet, but it blocks every outgoing connection, including the one to Aurora in the VPC.

AWS documentation: [Give training jobs access to resources in your VPC](https://docs.aws.amazon.com/sagemaker/latest/dg/train-vpc.html)

</Quiz>

<Quiz
  qnum={17}
  total={20}
  question="An auditor wants to know which IAM roles call the fraud detection endpoint. In the CloudTrail event history, the team only finds records such as CreateEndpoint and UpdateEndpoint. Data capture is already turned on for the endpoint. What creates a record of the callers from now on?"
  options={[
    'Create a CloudTrail trail and keep management events for a year',
    'Turn on data events for the endpoint in a CloudTrail trail',
    'Change data capture of the endpoint to store every request',
    'Look at the Invocations metric of the endpoint in CloudWatch',
  ]}
  answer={1}>

**Correct: B**

`InvokeEndpoint` is a **data event**, and CloudTrail **does not record it by default**. Once it is turned on for the endpoint in a trail, each call leaves the role, the time, and the source IP address.

- **Management events**: They would be kept longer, but they still only cover the creation and change of endpoints.
- **Data capture**: It stores the content of requests and predictions, not the identity of the caller.
- **Invocations metric**: It shows the number of calls, but not who made them.

AWS documentation: [Logging SageMaker AI API calls with CloudTrail](https://docs.aws.amazon.com/sagemaker/latest/dg/logging-using-cloudtrail.html)

</Quiz>

<Quiz
  qnum={18}
  total={20}
  question="A team has to run a third-party document tool in production on Amazon ECS. The tool can call Amazon Bedrock only with a bearer token. It does not support AWS signatures, but it reads the token from a file again before every request. Company policy says that no credential may be valid for more than 12 hours. Which approach fits best?"
  options={[
    'Assign an IAM role with Bedrock permissions to the ECS task',
    'Create access keys for an IAM user and rotate them automatically',
    'Create a long-term Bedrock API key and store it in Secrets Manager',
    'Let the task role create short-term Bedrock API keys regularly',
  ]}
  answer={3}>

**Correct: D**

The tool only accepts a bearer token, so it needs a **Bedrock API key**. A **short-term key** lasts up to 12 hours and has the same permissions as the role that creates it. The task role can create keys regularly and update the file.

- **Task role alone**: This is normally the best choice, but it relies on AWS signatures, which the tool does not support.
- **Access keys of an IAM user**: They also need AWS signatures, and they stay valid until the next rotation.
- **Long-term API key**: Its lifetime is counted in days, with a minimum of one day. This breaks the policy, and AWS recommends such keys only for exploration.

AWS documentation: [Amazon Bedrock API keys](https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys.html)

</Quiz>

<Quiz
  qnum={19}
  total={20}
  question="A team keeps its inference images in Amazon ECR and its code in GitHub. Two things happened last month. Three weeks after an image was deployed, a critical vulnerability in one of its packages was published, and nobody noticed. Also, code with a security weakness was merged into the main branch. The team wants to solve both with the same managed service. What should it do? (Choose TWO)"
  options={[
    'Create regular sensitive data discovery jobs in Amazon Macie',
    'Turn on continuous scanning of ECR images in Amazon Inspector',
    'Turn on basic scanning in Amazon ECR when images are pushed',
    'Connect GitHub to Amazon Inspector and scan at pull requests',
    'Turn on runtime monitoring for containers in Amazon GuardDuty',
  ]}
  answer={[1, 3]}>

**Correct: B, D**

**Amazon Inspector** covers both. It scans ECR images **continuously** and checks them again when new vulnerabilities are published. Connected to **GitHub**, it checks code at the pull request, so a weakness is found before the merge.

- **Amazon Macie**: It looks for personal data in S3 and has nothing to do with vulnerabilities in code or images.
- **ECR basic scanning**: It checks an image once, at the push. A vulnerability that is published three weeks later is not found automatically.
- **GuardDuty runtime monitoring**: It detects suspicious behavior while it happens. It neither lists vulnerable packages nor checks source code.

AWS documentation: [What is Amazon Inspector?](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html), [Scan images in Amazon ECR](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html)

</Quiz>

<Quiz
  qnum={20}
  total={20}
  question="The assistant of a travel agency answers questions about refunds with RAG. Tests show two problems. Sometimes it adds refund conditions that are not in the documents, and sometimes it writes phone numbers of travelers into the answer. The team demands that answers without support in the documents are not shown, and that phone numbers are masked while the rest of the answer stays visible. Guardrails is already used in every call. What else should be configured? (Choose TWO)"
  options={[
    'A sensitive information filter with the action ANONYMIZE for phone numbers',
    'A word filter with common beginnings of phone numbers',
    'A contextual grounding check with a threshold for the grounding score',
    'A denied topic that describes refund conditions',
    'A sensitive information filter with the action BLOCK for phone numbers',
  ]}
  answer={[0, 2]}>

**Correct: A, C**

The **contextual grounding check** compares the answer with the retrieved passages and blocks it below a threshold. Phone numbers belong to the **sensitive information filter** with the action **ANONYMIZE**, which replaces only the number and keeps the rest.

- **Word filter**: It matches fixed words, such as names of competitors. It cannot recognize phone numbers in their many forms.
- **Denied topic**: It would block every answer about refund conditions, including correct ones with support in the documents.
- **Action BLOCK**: As soon as a phone number appears, the whole answer is blocked, and the traveler sees nothing of the rest.

AWS documentation: [Amazon Bedrock Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html)

</Quiz>

---

👉 Finally, take the full mock exam: [MLA Mock Exam (65 questions)](../exam-prep/mock-exam.md)
