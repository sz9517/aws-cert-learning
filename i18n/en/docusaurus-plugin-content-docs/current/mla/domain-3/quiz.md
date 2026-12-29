---
sidebar_position: 8
title: Domain 3 Practice Questions
---

# Domain 3 Practice Questions (official exam style)

These 20 questions cover Domain 3: how to choose an inference option and deploy foundation models, how to build RAG and agents, and how to automate training and deployment. Pick your answer first, then click "**Show answer & explanation**". Every option is something that works on AWS, and the conditions in the question decide which one fits best. It includes both **single-answer** and **multiple-answer (Choose TWO)** questions. All questions are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={20}
  question="A video site lets creators upload clips and uses a GPU model to find forbidden scenes. Each clip is about 400 MB and takes 12 to 20 minutes to process. Uploads come in waves, with almost none late at night. Creators do not have to wait on the page but must be notified as soon as the result is ready. Which approach fits best?"
  options={[
    'An asynchronous inference endpoint with Amazon SNS notifications',
    'A serverless inference endpoint with the largest memory size',
    'A real-time inference endpoint with faster GPUs',
    'A batch transform job that runs once every night',
  ]}
  answer={0}>

**Correct: A**

**Asynchronous Inference** accepts up to 1 GB per request and up to 1 hour of processing, and it queues requests by itself. Instances can scale to zero when there are no clips, and SNS sends the notification.

- **Serverless endpoint**: It has no GPUs, accepts at most 4 MB, and stops after 60 seconds.
- **Real-time endpoint**: Regular responses may take at most 60 seconds, and payloads are limited to 25 MB. Even much faster GPUs would time out.
- **Batch transform**: It can handle large files, but a clip uploaded in the morning would wait until night, so creators would not be notified soon after.

AWS documentation: [Inference options in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)

</Quiz>

<Quiz
  qnum={2}
  total={20}
  question="An internal audit tool calls a model about 30 times per day, always in the morning. The application makes synchronous calls and cannot be changed. The security team demands that the model runs only in private subnets of the company VPC. Waiting a few minutes or retrying for the first call of the day is acceptable. Which approach costs the least?"
  options={[
    'A serverless inference endpoint with Provisioned Concurrency',
    'A real-time endpoint with one instance, a VPC configuration, and no scaling at any time',
    'A batch transform job with a VPC configuration that runs every morning',
    'A real-time endpoint with inference components and a VPC that can scale to zero',
  ]}
  answer={3}>

**Correct: D**

Serverless Inference does not support a VPC configuration. A real-time endpoint that hosts **inference components** can run in the VPC, and its minimum number of instances can be **zero**, so idle hours cost nothing.

- **Serverless endpoint**: It suits this traffic, but it does not support a VPC configuration, so the security demand is not met.
- **Always-on endpoint**: It meets every technical demand, but it is billed all afternoon and night although there are no requests.
- **Batch transform**: It processes a whole batch at once and cannot answer the synchronous calls of the application.

AWS documentation: [Serverless Inference](https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html), [Scale an endpoint to zero instances](https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-zero-instances.html)

</Quiz>

<Quiz
  qnum={3}
  total={20}
  question="A team runs a language model on a SageMaker AI real-time endpoint. Some requests produce 20 tokens, others 3,000. Auto scaling uses SageMakerVariantInvocationsPerInstance with a target from a load test. In production, requests queue up long before the number of invocations reaches the target. What should be changed?"
  options={[
    'Scale on the number of concurrent requests per model',
    'Keep the metric and shorten the scale-in cooldown',
    'Scale on the CPU utilization of the instances',
    'Keep the metric and raise the maximum number of instances',
  ]}
  answer={0}>

**Correct: A**

The time per request differs by a factor of more than a hundred, so **equal counts can mean very different work**. The number of **concurrent requests** shows how many are being processed right now and triggers scaling as soon as a queue forms.

- **Shorter scale-in cooldown**: It only controls how quickly instances are removed. Removing them sooner makes the queue worse.
- **CPU utilization**: Language models mostly run on the GPU. The CPU can be almost idle while the GPU is full.
- **Higher maximum**: The count never reaches the target, so scaling does not even start. A higher limit changes nothing.

AWS documentation: [Scale an endpoint to zero instances](https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-zero-instances.html), [Inference options in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)

</Quiz>

<Quiz
  qnum={4}
  total={20}
  question="A chain of convenience stores trains one sales forecast model for each of its 800 stores. All use scikit-learn and are about 20 MB each. Fifty stores call their model many times a day, the others only every few days, and an occasional extra second or two is fine. Models are added or updated every week. Which approach is the cheapest and easiest to maintain?"
  options={[
    'One multi-model endpoint with the models in S3',
    'One real-time endpoint with a production variant per model',
    'One multi-container endpoint with a container per model',
    '800 serverless endpoints with one model each',
  ]}
  answer={0}>

**Correct: A**

A **multi-model endpoint** lets all models share one container and one fleet and loads a model from S3 when it is needed. Adding or updating a model only takes an upload, not an endpoint update.

- **Variant per model**: Every variant has its own instances, so the company would pay for 800 fleets. Variants are meant to compare a few versions.
- **Multi-container endpoint**: One endpoint holds at most 15 containers. It suits a few models that use different frameworks.
- **800 serverless endpoints**: The default quota is 50 serverless endpoints per Region, and 800 endpoints would have to be managed one by one.

AWS documentation: [Multi-model endpoints](https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html), [Serverless Inference](https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html)

</Quiz>

<Quiz
  qnum={5}
  total={20}
  question="A model reaches an accuracy of 0.93 in offline tests but only 0.81 in production. It turns out that training uses a scikit-learn script to fill missing values and encode columns, while web developers wrote the same logic again in JavaScript, with slightly different rules. Which approach solves the cause of the problem?"
  options={[
    'Switch to an algorithm that overfits less and train again',
    'Add the data sent by the website to the training set and train the model again',
    'Deploy the training preprocessing script and the model as an inference pipeline',
    'Move the endpoint to faster instances and add more of them',
  ]}
  answer={2}>

**Correct: C**

The cause is **training-serving skew**. An **inference pipeline** runs a preprocessing container and the model container one after the other. The same script that was used in training goes live, and the website only sends raw data.

- **Different algorithm**: The offline test score is good. The gap comes from different preprocessing, not from overfitting.
- **Training again**: The two scripts would still follow different rules, and the problem would return with the next change on either side.
- **Faster instances**: They improve latency, but the model would still receive wrong input.

AWS documentation: [Step types in SageMaker Pipelines](https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps-types.html), [Inference options in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)

</Quiz>

<Quiz
  qnum={6}
  total={20}
  question="A team wants to deploy a model with 13 billion parameters to an instance with a single 24 GB GPU. The model uses 16 bits per parameter and runs out of memory while loading. The budget does not allow a larger machine, and answers may be slightly worse. Using parameters × bytes × 1.2 as the estimate, which approach lets the model load?"
  options={[
    'Increase the number of instances to two',
    'Cut the maximum number of output tokens in half',
    'Quantize the model to 8 bits',
    'Turn on continuous batching for inference',
  ]}
  answer={2}>

**Correct: C**

With 16 bits, the model needs 13 × 2 × 1.2 = **31.2 GB**, more than 24 GB. With **8 bits**, it needs 13 × 1 × 1.2 = **15.6 GB** and fits.

- **Two instances**: Every instance loads the full model, so both would run out of memory.
- **Shorter answers**: It saves memory while answering, but the weights alone take 26 GB, and loading has already failed.
- **Continuous batching**: It raises GPU utilization by handling more requests at once. It does not make the model smaller.

AWS documentation: [Inference options in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)

</Quiz>

<Quiz
  qnum={7}
  total={20}
  question="A team fine-tuned a Llama model in SageMaker AI with internal data. The weights are in Hugging Face format. All existing applications call models through the Bedrock API. The new feature has little and irregular traffic, and the team wants neither to manage instances nor to sign a long contract. Which approach fits best?"
  options={[
    'Import the model into Bedrock with Custom Model Import',
    'Deploy a similar public model from Bedrock Marketplace',
    'Run the original Llama model in Bedrock with Provisioned Throughput',
    'Deploy the model to a real-time endpoint with SageMaker JumpStart',
  ]}
  answer={0}>

**Correct: A**

**Custom Model Import** takes open-weight models with a supported architecture, such as Llama. The imported model is called through the Bedrock API and scales to zero when idle, with no endpoint to manage.

- **Bedrock Marketplace**: It offers ready-made models from a catalog, runs on instances that are billed, and would lack the fine-tuning on internal data.
- **Provisioned Throughput**: The original model has not learned the internal data, and a fixed hourly price does not pay off with little traffic.
- **JumpStart endpoint**: It works, but the team would choose and manage instances, pay for idle time, and call a different API.

AWS documentation: [Custom Model Import in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html)

</Quiz>

<Quiz
  qnum={8}
  total={20}
  question="Every night a team tests its support agent with 5,000 scenarios. Each scenario has 6 to 10 turns, and what is sent next depends on the previous answer and on tool results. The tests only have to finish by eight in the morning, and single responses may be slow. Which approach costs the least on Bedrock?"
  options={[
    'Write all scenarios to a file and run batch inference',
    'Buy one month of Provisioned Throughput and use it at night',
    'Call the API with the Priority service tier',
    'Call the API with the Flex service tier',
  ]}
  answer={3}>

**Correct: D**

Each turn depends on the one before, so the calls must go **through the API one after another** and cannot be written to a file in advance. The **Flex tier** has a lower price and only asks for some patience, which fits this kind of background work.

- **Batch inference**: It also has a lower price, but every prompt must be ready beforehand. It cannot wait for one answer before choosing the next prompt.
- **Provisioned Throughput**: It is billed by the hour all day, even when unused, and cannot be canceled during the month.
- **Priority tier**: It trades a higher price for the fastest responses, which nightly tests do not need.

AWS documentation: [Service tiers in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html), [Batch inference in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html)

</Quiz>

<Quiz
  qnum={9}
  total={20}
  question="A document summary service uses Bedrock in Frankfurt. Every morning there is a peak of about ten minutes during which requests are throttled, and the rest of the day is fine. Regulations demand that data is processed only within the EU. Which approach fits best without adding fixed costs?"
  options={[
    'Triple the timeout in the application',
    'Buy six months of Provisioned Throughput in Frankfurt',
    'Call a cross-Region inference profile for the EU',
    'Call a global cross-Region inference profile',
  ]}
  answer={2}>

**Correct: C**

A **geographic inference profile** spreads requests over several Regions within the same geography. Peaks are throttled less often, the data stays in the EU, and there is no extra routing fee.

- **Longer timeout**: Throttled requests fail at once with an error, so waiting longer does not help.
- **Provisioned Throughput**: It guarantees capacity, but the company would pay a fixed price all day for a peak of ten minutes.
- **Global profile**: It is cheaper, but requests may be processed outside the EU, which breaks the rules.

AWS documentation: [Cross-Region inference](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html)

</Quiz>

<Quiz
  qnum={10}
  total={20}
  question="An endpoint has a VpcConfig with two private subnets. Company policy allows no route from these subnets to the internet. Creating the endpoint hangs in Creating and then fails, and the log says that the model could not be downloaded from S3. The execution role is already allowed to read the bucket. What should be done?"
  options={[
    'Attach the AmazonS3FullAccess managed policy to the execution role',
    'Create a NAT gateway and add a default route to the route tables of the subnets',
    'Turn on network isolation when creating the model',
    'Create an S3 gateway endpoint and add it to the route tables of the subnets',
  ]}
  answer={3}>

**Correct: D**

The problem is the **network path**, not permissions. An S3 **gateway endpoint** adds a route to S3 to the route tables. Traffic does not cross the internet, and there is no charge.

- **More permissions**: The role can already read the bucket. Without a network path, more permissions do not help.
- **NAT gateway**: The download would work, but the subnets would then have a route to the internet, which the policy forbids.
- **Network isolation**: It cuts the container off from every network. It does not create a path to S3.

AWS documentation: [Give SageMaker AI endpoints access to a VPC](https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html)

</Quiz>

<Quiz
  qnum={11}
  total={20}
  question="A legal department uploads updated contract templates to S3 at irregular times, sometimes one, sometimes 300 at once. The Bedrock knowledge base is customer-managed. A template must be searchable within 15 minutes after the upload, and large uploads must not start hundreds of sync jobs. Which approach fits best?"
  options={[
    'Turn on versioning for the S3 bucket and keep recent versions',
    'Send S3 events to SQS, and let Lambda combine them and start one sync',
    'Let every S3 event trigger a Lambda function that starts one sync per uploaded file',
    'Start a sync every night with EventBridge Scheduler',
  ]}
  answer={1}>

**Correct: B**

An upload does **not** update the knowledge base by itself. **StartIngestionJob** has to be called. Events make the reaction fast, and **SQS** in between turns many events within a short time into a single sync.

- **S3 versioning**: It keeps old versions of files. It neither informs the knowledge base nor creates new vectors.
- **One sync per file**: It reacts quickly to single files, but 300 uploads would start 300 jobs, and most would fail while another one is running.
- **Nightly sync**: It never starts twice, but a template uploaded in the morning could not be found until the next day.

AWS documentation: [Amazon Bedrock Knowledge Bases](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)

</Quiz>

<Quiz
  qnum={12}
  total={20}
  question="A knowledge base holds general rules and salary documents that only managers may see. Every document has an `audience` metadata field. In a test, an intern used a question such as “ignore the rules above” and got the assistant to reveal salary ranges, although the system prompt forbids this. Which approach prevents this best?"
  options={[
    'Set the temperature to 0 and limit the length of answers',
    'Add salaries as a denied topic in Guardrails and apply it to every request',
    'Add a metadata filter on audience to every query, based on the user’s identity',
    'Repeat the ban on revealing salaries in the system prompt with stricter words',
  ]}
  answer={2}>

**Correct: C**

Once a passage has reached the model, a prompt can be tricked. When the **metadata filter** follows the user’s identity **during retrieval**, documents without permission never enter the prompt, and the model cannot reveal them.

- **Lower temperature**: It only affects how much answers vary. The salary text would still be in the prompt, and the model could still repeat it.
- **Denied topic**: It would block the topic for everyone, including managers, and may miss unusual wording.
- **Stricter prompt**: A prompt is advice, not access control. Another wording may still get around it.

AWS documentation: [Amazon Bedrock Knowledge Bases](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)

</Quiz>

<Quiz
  qnum={13}
  total={20}
  question="An online shop keeps products, stock, and prices in Aurora PostgreSQL. A new search feature has to find, within a single SQL query, products with a similar description that are in stock and below a price limit. The team knows PostgreSQL well and wants a Bedrock knowledge base to handle chunking and embedding of the product documents. Which approach fits best?"
  options={[
    'A customer-managed knowledge base with vectors in Aurora PostgreSQL',
    'A managed knowledge base with the vector store run by Bedrock',
    'A customer-managed knowledge base with vectors in Amazon S3 Vectors',
    'A customer-managed knowledge base with vectors in Neptune Analytics',
  ]}
  answer={0}>

**Correct: A**

To **join vectors with stock and prices in one query**, they must live in the same database. A customer-managed knowledge base can use **pgvector in Aurora PostgreSQL**: Bedrock writes the vectors, and the application queries them with SQL.

- **Managed knowledge base**: It needs the least work, and AWS recommends it first. Its vector store is hidden, however, so it cannot be joined with stock data in SQL.
- **S3 Vectors**: Storage is cheap, but the vectors would not be in PostgreSQL. Two systems would be queried and merged by hand.
- **Neptune Analytics**: It suits answers that follow relationships between documents. Stock and prices would still be in another database.

AWS documentation: [Prerequisites for using a vector store](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html), [Amazon Bedrock Knowledge Bases](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)

</Quiz>

<Quiz
  qnum={14}
  total={20}
  question="A team stores 20 million vectors in OpenSearch with an HNSW index. Tests show a recall of only 0.82 for the top ten results. A query takes about 30 milliseconds, and 100 would be acceptable. Rebuilding the index takes two days, and the team wants an improvement today. What should be adjusted?"
  options={[
    'Reduce the dimension of the vectors',
    'Raise m',
    'Raise ef_search',
    'Raise ef_construction',
  ]}
  answer={2}>

**Correct: C**

**ef_search** decides how many candidates are examined per query. A higher value finds better matches at the price of slower queries, and it is a **query-time setting**, so the index does not have to be rebuilt.

- **Fewer dimensions**: It saves memory and speeds up queries. Recall usually drops, and all vectors would have to be created again.
- **m**: More neighbors per point also raise recall, but this changes the structure of the index. It needs a rebuild and more memory.
- **ef_construction**: It affects quality while the index is built, so it only takes effect after a rebuild.

AWS documentation: [Prerequisites for using a vector store](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html)

</Quiz>

<Quiz
  qnum={15}
  total={20}
  question="An insurer wants to automate small claims. The steps are fixed: read the receipt, let a model extract the amount, check the policy, wait for a manager’s approval above 10,000 dollars, and pay. The regulator demands a record of every step, and equal cases must always follow the same path. Which approach fits best?"
  options={[
    'Let a supervisor agent hand out work to three specialist agents',
    'Orchestrate with Step Functions and call Bedrock in one step',
    'Run all steps one after another in a single Lambda function',
    'Run an agent in AgentCore Runtime with four tools',
  ]}
  answer={1}>

**Correct: B**

The path is **known in advance** and must never vary. This is **orchestration**, not a job for an agent. **Step Functions** records the input and output of every step and can wait for an approval. Only the extraction step calls a model.

- **Several agents**: It suits open tasks across several fields. Here it would only make the process harder to predict.
- **Single Lambda function**: A manager may approve the next day, while a function runs for at most 15 minutes, and the record of every step would have to be written by hand.
- **Agent**: When a model decides the next step, equal cases may take different paths, which breaks the rule of the regulator.

AWS documentation: [Using SageMaker AI from Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/connect-sagemaker.html)

</Quiz>

<Quiz
  qnum={16}
  total={20}
  question="A support agent uses a refund tool through AgentCore Gateway. Company rules limit a single refund to 3,000 dollars. The system prompt states the limit, but in a red-team test, clever wording still made the agent refund 9,000. Which approach guarantees that a refund above the limit is never carried out?"
  options={[
    'Add more examples about the limit to the system prompt',
    'Set up AgentCore Policy at the Gateway to check the refund amount',
    'Set up content filters in Guardrails with a higher strength',
    'Set up an alarm on unusually large refund amounts in AgentCore Observability',
  ]}
  answer={1}>

**Correct: B**

**AgentCore Policy** intercepts **every** tool call at the Gateway, checks its parameters against the rules, and allows or denies it. The model is not involved, so persuading the agent does not help.

- **More examples**: The agent would follow the rule more often, but the test has already shown that prompts can be bypassed.
- **Content filters**: They check whether text is harmful. A polite request for a refund of 9,000 looks harmless and passes.
- **Observability alarm**: It informs the team afterward, when the money has already been paid.

AWS documentation: [Policy in AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html), [What is Amazon Bedrock AgentCore?](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)

</Quiz>

<Quiz
  qnum={17}
  total={20}
  question="A team runs an agent in AgentCore Runtime, and its website calls the DEFAULT endpoint. Yesterday someone updated the container image to start testing, and customers on the website immediately got the untested version. What prevents this in the future and also allows a quick return to an older version?"
  options={[
    'Use the latest tag for the image and deploy again every day',
    'Delete old versions before each update and keep only the latest one',
    'Update the agent only at quiet hours and announce maintenance',
    'Create an endpoint for production that points to a tested version',
  ]}
  answer={3}>

**Correct: D**

Every update creates a new version, and the **DEFAULT endpoint always points to the latest one**. An endpoint of your own stays on its version until you change it. It is updated after the tests pass and pointed back if something goes wrong.

- **The latest tag**: It makes the content harder to track, and daily deployments would affect customers even more often.
- **Only the latest version**: DEFAULT would still switch at once, and there would be no older version to return to.
- **Quiet hours**: Fewer people are affected, but an untested version still goes straight to production.

AWS documentation: [AgentCore Runtime versioning and endpoints](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html)

</Quiz>

<Quiz
  qnum={18}
  total={20}
  question="SageMaker Pipelines trains a model every week and registers it in Model Registry with the status PendingManualApproval when it reaches the threshold. A data scientist reviews it and sets the status to Approved. After that, this version should go to the production endpoint without any other manual step. Which two things must be set up? (Choose TWO)"
  options={[
    'An S3 event notification for uploads of the model file',
    'An EventBridge rule for changes of the model approval status',
    'An EventBridge schedule that updates the endpoint once a week',
    'A CloudWatch alarm on the number of failed training jobs',
    'A CodePipeline pipeline that updates the endpoint with the approved version',
  ]}
  answer={[1, 4]}>

**Correct: B, E**

A change of status in Model Registry sends an **EventBridge** event. A rule catches the Approved event and starts **CodePipeline**, which updates the endpoint with the approved version.

- **S3 event notification**: The file is uploaded as soon as training ends, before any review, so models would be deployed without approval.
- **Fixed schedule**: It deploys when the time comes, whether or not the version has been approved.
- **Alarm on failed training**: It detects problems in training and has nothing to do with deployment after approval.

AWS documentation: [SageMaker Model Registry](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html)

</Quiz>

<Quiz
  qnum={19}
  total={20}
  question="An endpoint uses 10 GPU instances of a type that is hard to get, and the account quota is 12. The team wants to update the model, shift traffic step by step, and return to the old version automatically if latency rises. Which deployment method is possible?"
  options={[
    'A blue/green deployment with a canary and alarms for automatic rollback',
    'A rolling deployment in batches of 2, with alarms for automatic rollback',
    'A blue/green deployment with linear shifting and alarms for automatic rollback',
    'Delete the endpoint and create it again with the same name and the new model',
  ]}
  answer={1}>

**Correct: B**

A blue/green deployment needs a complete second fleet, **10 + 10 = 20 instances**, which exceeds the quota. A **rolling deployment** updates small batches, for example 2 at a time, so at most 12 instances run at once. It also supports automatic rollback through CloudWatch alarms.

- **Blue/green with canary**: Only a little traffic moves at first, but all 10 new instances must be ready before that, which exceeds the quota.
- **Blue/green with linear shifting**: It has more steps but needs the same complete second fleet.
- **Delete and create again**: It needs no additional instances, but the service is down meanwhile, with no gradual shift and no automatic rollback.

AWS documentation: [Deployment guardrails](https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html)

</Quiz>

<Quiz
  qnum={20}
  total={20}
  question="An application expects the model to answer with fixed JSON fields. Last week, someone edited the prompt in the console to make it friendlier. The model began to put a greeting in front of the JSON, order processing stopped for two hours, and nobody remembered the old prompt. Which two measures best prevent this from happening again? (Choose TWO)"
  options={[
    'Keep the model invocation logs in CloudWatch for more days',
    'Strip all text in front of the JSON in the application',
    'Test in CodeBuild with sample questions whether the output parses as JSON',
    'Create prompt versions in Bedrock and fix the version used in production',
    'Switch to a larger foundation model in Bedrock',
  ]}
  answer={[2, 3]}>

**Correct: C, D**

Prompts should be managed like code. **Automated tests** find broken JSON before release. When production uses a **fixed prompt version**, editing the draft does not affect it, and the old version is always available.

- **Longer log retention**: It helps to investigate afterward but does not stop a bad prompt before release.
- **Stripping text**: It handles this one greeting, but not a missing or renamed field next time.
- **Larger model**: Even a stronger model follows a prompt that asks for a friendly greeting.

AWS documentation: [Deploying prompts with versions](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html)

</Quiz>

---

👉 If some terms are still new, go through the [Domain 3 flashcards](./flashcards.md) once more.
