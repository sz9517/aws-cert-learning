---
sidebar_position: 7
title: Domain 3 flashcards
---

# Domain 3 flashcards

Click a card to flip it and read the explanation. This page puts Domain 3, "Deployment and Orchestration", onto small cards. They work best as a review after you have read the six articles.

## Inference options and scaling

<Flashcards>
  <Flashcard term="The four inference options">Real-time: low latency and steady traffic. Serverless: irregular traffic, no GPU needed. Asynchronous: large data or long processing. Batch transform: a whole batch at once, no endpoint needed.</Flashcard>
  <Flashcard term="What serverless inference does not support">GPUs, VPC configuration, network isolation, multi-model endpoints, and several variants. It has at most 6 GB of memory, and there are cold starts.</Flashcard>
  <Flashcard term="Asynchronous inference">Up to 1 GB of data, stored in S3, and up to 1 hour of processing per request. It has a built-in queue, sends a notification with SNS when it is done, and can scale to 0 when there are no requests.</Flashcard>
  <Flashcard term="Multi-model endpoint vs. inference components">With a multi-model endpoint, hundreds of small models with the same framework share a container, and each one is loaded only when it is used. With inference components, every model has its own GPU settings and scales on its own.</Flashcard>
  <Flashcard term="Inference pipeline">The containers for preprocessing, prediction, and postprocessing run one after another. This avoids training-serving skew.</Flashcard>
  <Flashcard term="Scaling metric for language models">Use the number of concurrent requests, not CPU utilization or the number of invocations, because some requests take much longer than others.</Flashcard>
</Flashcards>

## Deploying foundation models

<Flashcards>
  <Flashcard term="The four service tiers of Bedrock">Standard is the default. Priority is the fastest and costs more. Flex is cheaper and may be slower. Reserved keeps a number of tokens per minute for you, with a contract of 1 or 3 months.</Flashcard>
  <Flashcard term="Batch inference vs. Flex">With batch inference, you put a file in S3 and collect the results when the job is done. Flex is still a real-time API call, but you may have to wait longer.</Flashcard>
  <Flashcard term="Custom Model Import">Brings an open-weight model that you fine-tuned somewhere else into Bedrock. You call it with InvokeModel (not with Converse) and do not manage an endpoint. It does not support embedding models or batch inference.</Flashcard>
  <Flashcard term="Estimating GPU memory">Number of parameters × bytes per parameter × 1.2. With 16 bits, 8 billion parameters need about 19 GB. If the model does not fit, quantize it or split it over several GPUs.</Flashcard>
  <Flashcard term="Cross-Region inference">A geographic profile keeps the data in that geography. A global profile may send requests to any commercial Region, and the price is lower.</Flashcard>
  <Flashcard term="Network isolation">The container cannot connect to anything on its own, not even to S3. The packages it needs must be put into the image first.</Flashcard>
</Flashcards>

## RAG

<Flashcards>
  <Flashcard term="Managed vs. customer-managed knowledge base">In the managed type, Bedrock takes care of the vector store, the chunking, and the permissions, and AWS recommends starting with it. Manage it yourself only when you want to control the details, or when you need a graph or SQL.</Flashcard>
  <Flashcard term="StartIngestionJob">Starts the sync of a knowledge base. It only processes documents that were added, changed, or deleted. Uploading a file to S3 does not update the knowledge base automatically.</Flashcard>
  <Flashcard term="Retrieve vs. RetrieveAndGenerate">Retrieve only returns passages, and you decide on the prompt and the model yourself. RetrieveAndGenerate directly generates an answer with its sources, and it only works with a customer-managed knowledge base.</Flashcard>
  <Flashcard term="ef_search">How many candidates HNSW checks for each query. A higher value is more accurate, but slower.</Flashcard>
</Flashcards>

## AI agents

<Flashcards>
  <Flashcard term="Agent vs. Step Functions">If the steps are fixed and must be auditable, use Step Functions. Use an agent only when the steps differ from case to case.</Flashcard>
  <Flashcard term="MCP vs. A2A">MCP is the standard for communication between agents and tools. A2A is the standard for communication between agents.</Flashcard>
  <Flashcard term="AgentCore Gateway">Turns existing APIs, Lambda functions, and MCP servers into tools for agents, all behind one entry point.</Flashcard>
  <Flashcard term="AgentCore Policy">Checks every tool call at the Gateway, and works no matter what the model says. Put limits for amounts here, not into the prompt.</Flashcard>
  <Flashcard term="Short-term vs. long-term memory">Short-term memory is the content of this conversation. Long-term memory lasts across many conversations, and it is created only after you set up a strategy.</Flashcard>
  <Flashcard term="The DEFAULT endpoint">Always points to the latest version in AgentCore Runtime. For production, create your own endpoint and keep it on a fixed version.</Flashcard>
</Flashcards>

## MLOps and CI/CD

<Flashcards>
  <Flashcard term="Pipelines, Step Functions, MWAA">Use Pipelines when the whole workflow is inside SageMaker AI. Use Step Functions across many services or when a person has to approve. Use MWAA when you already have Airflow.</Flashcard>
  <Flashcard term="Conventions for inference containers">Listen on port 8080, answer GET /ping and POST /invocations, and keep the model in /opt/ml/model.</Flashcard>
  <Flashcard term="Approval in Model Registry">When the status changes to Approved, an EventBridge event is sent, and it can trigger the deployment pipeline.</Flashcard>
  <Flashcard term="Should a retrained model go live?">It must first beat the model in production on the same recent test set. Then it takes over step by step, with a shadow test or a canary.</Flashcard>
  <Flashcard term="Canary, linear, rolling">Canary shifts the traffic in two steps. Linear uses many steps. Rolling needs only a small batch of additional machines at a time, which suits GPUs that are hard to get.</Flashcard>
  <Flashcard term="Automatic rollback">Add CloudWatch alarms to the deployment configuration. When an alarm goes off, the old version comes back. Without alarms, there is no rollback.</Flashcard>
  <Flashcard term="The three levels of prompt tests">Rule checks are the fastest and cheapest, so run them every time. A judge model looks at the content. Keep spot checks by people for major changes.</Flashcard>
</Flashcards>

👉 Next: [Domain 3 practice questions](./quiz.md)
