---
sidebar_position: 6
title: Domain 4 flashcards
---

# Domain 4 flashcards

Click a card to flip it and read the explanation. This page puts Domain 4, "Operations, Monitoring, and Security", onto small cards. They work best as a review after you have read the five articles.

## Monitoring models

<Flashcards>
  <Flashcard term="ModelLatency vs. OverheadLatency">ModelLatency is the time that the model container takes. If it is too high, change the machine or make the model smaller. OverheadLatency is the time outside the model. It goes up when a serverless endpoint has a cold start.</Flashcard>
  <Flashcard term="Data capture">Saves the requests and predictions of an endpoint to S3, so that you can analyze drift later. The files contain real data, so encrypt them and restrict access.</Flashcard>
  <Flashcard term="PSI">Shows how different two distributions are. Below 0.1 is stable, 0.1 to 0.25 needs attention, and above 0.25 needs an investigation. When it is above the threshold, first make sure that the upstream data is not broken, and only then retrain.</Flashcard>
  <Flashcard term="Data drift vs. concept drift">With data drift, the distribution of the inputs changes, and you can detect it without knowing the answers. With concept drift, the same input leads to a different answer, and you can see it only with the ground truth.</Flashcard>
  <Flashcard term="When the answer takes a long time">First monitor the distributions of the inputs and the predicted scores. Then find a proxy metric, and ask experts to judge a sample.</Flashcard>
  <Flashcard term="Groups in an A/B test">Variant weights assign each request at random. To show the same version to the same user every time, the application sets TargetVariant.</Flashcard>
</Flashcards>

## Observing generative AI and agents

<Flashcards>
  <Flashcard term="TimeToFirstToken vs. InvocationLatency">The first is the time until the first word appears, and it affects how fast the application feels. The second is the time until the last word, and it affects the programs that need the complete answer.</Flashcard>
  <Flashcard term="max_tokens and throttling">When a request starts, Bedrock already takes "input + max_tokens" from the quota. If max_tokens is too high, you are throttled even though your usage is low.</Flashcard>
  <Flashcard term="Model invocation logs">Keep the complete input and output. They are turned off by default. Set up encryption, masking, and a retention period before you turn them on.</Flashcard>
  <Flashcard term="Session, trace, span">A session is the whole conversation. A trace is one question in it, up to the answer. A span is one of the steps.</Flashcard>
  <Flashcard term="AgentCore Observability">Basic metrics are provided automatically, but they do not include token usage. To see tokens and every step inside an agent, add ADOT to the code, and enable CloudWatch Transaction Search first.</Flashcard>
  <Flashcard term="stopReason is max_tokens">The length limit cut off the answer. This does not produce an error, so you have to monitor it yourself.</Flashcard>
  <Flashcard term="Online evaluation">AgentCore Evaluations samples production traffic, and continuously scores whether the agent chooses the right tools and reaches the goal.</Flashcard>
</Flashcards>

## Cost and performance

<Flashcards>
  <Flashcard term="How to choose a machine for inference">Try a CPU first. Use a GPU only if the latency is not good enough. If the traffic is high and steady, then evaluate Inferentia. Compare the cost per million requests, not the price per hour.</Flashcard>
  <Flashcard term="SageMaker AI Savings Plans">You save up to 64% and commit to 1 or 3 years. The discount stays when you change the instance type or the Region, or switch from training to inference. Compute Savings Plans do not include SageMaker AI.</Flashcard>
  <Flashcard term="The order for prompt caching">Tool descriptions, system prompt, conversation. Put fixed content first, and changing content last. If one word changes near the beginning, everything after it becomes invalid.</Flashcard>
  <Flashcard term="Application inference profile">Create one for each application and add a tag to it. Then you can see the model costs of each application separately in Cost Explorer.</Flashcard>
  <Flashcard term="The limits of AWS Budgets">An ordinary budget is several hours late and can be filtered by tag or service. An AI cost budget is updated within minutes and can block new Bedrock requests, but it then blocks the whole account. The limit for a single task belongs in the loop of the agent.</Flashcard>
  <Flashcard term="S3 Vectors">Stores a large number of vectors that are rarely queried, at a low cost. Use OpenSearch only when there are many queries that need a response within milliseconds.</Flashcard>
</Flashcards>

## Protecting ML resources

<Flashcards>
  <Flashcard term="iam:PassRole">People who can start a job can also choose its execution role. Without a restriction, they might choose a role with more permissions and give themselves more access this way.</Flashcard>
  <Flashcard term="Network isolation vs. VpcConfig">Network isolation blocks all outgoing connections of the container. If it has to reach a database in the VPC but not the internet, use a subnet without NAT instead.</Flashcard>
  <Flashcard term="CloudTrail vs. Config">CloudTrail answers "Who did it?" Config answers "Do the settings follow the rules?"</Flashcard>
  <Flashcard term="Who called the endpoint?">InvokeEndpoint is a data event in CloudTrail. It is not recorded by default, so you have to turn it on separately. The content is saved by data capture.</Flashcard>
  <Flashcard term="S3 is allowed, but access is still denied">First check kms:Decrypt and the KMS key policy. If there is no error, only a timeout, it is usually a network problem.</Flashcard>
</Flashcards>

## Security for generative AI

<Flashcards>
  <Flashcard term="Credentials for calling Bedrock">If the code runs on AWS, use an IAM role. For tools that accept only an API key, use a short-term key, which lasts up to 12 hours. Long-term keys are only for trying something out.</Flashcard>
  <Flashcard term="Amazon Inspector">Scans code in GitHub and self-managed GitLab, images in ECR, Lambda functions, and EC2 instances. It checks again automatically when a new vulnerability is published.</Flashcard>
  <Flashcard term="ANONYMIZE vs. BLOCK">ANONYMIZE replaces only the personal data, and the rest of the text is shown as usual. BLOCK stops the whole text.</Flashcard>
  <Flashcard term="Contextual grounding check">Compares the answer with the reference documents, and blocks an answer that has no support in them. It is used to reduce hallucinations in RAG.</Flashcard>
  <Flashcard term="Indirect prompt injection">A malicious instruction is hidden in a document or a web page. Treat external content as data, limit the tools of the agent, and let a person approve high-risk actions.</Flashcard>
  <Flashcard term="Remove personal data before fine-tuning">The model memorizes training data, and it is very hard to make it forget something afterward.</Flashcard>
</Flashcards>

👉 Next: [Domain 4 practice questions](./quiz.md)
