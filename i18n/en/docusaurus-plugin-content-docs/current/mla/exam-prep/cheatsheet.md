---
sidebar_position: 1
title: Exam cheat sheet and decision guide
---

# MLA-C02 exam cheat sheet and decision guide

> This page puts the **choices** that are tested most often in the four domains of MLA-C02 into tables. Every row says "when you see this kind of question, choose this". It is made for the last hour before the exam, and you can read it from top to bottom. When something looks unfamiliar, go back to the lesson, fill the gap, and then continue here.

:::note[💬 How to use this page]
First read the tables of each domain, and write down the rows where you often hesitate. Read "Keyword → choose it" and "Traps from older material" at the end once more just before you enter the exam room.
:::

## D1 Data preparation (28%)

This domain has the highest weight. It is about **where to put the data, how to transform it, and how to keep the model from learning the wrong things**. Lessons: [Collecting and storing data](/mla/domain-1/collect-store), [Transforming and masking data](/mla/domain-1/transform-mask), [Feature engineering](/mla/domain-1/feature-engineering), [Data quality and bias](/mla/domain-1/quality-bias), [Data for generative AI](/mla/domain-1/genai-data).

### How training data gets into a training job

| Situation | Choose this |
| --- | --- |
| The data is not large, below about 50 to 100 GB | S3 with **File** mode |
| Large files that are read in order, and you do not want to wait for the download | S3 with **FastFile** mode |
| Many small files, random reads, and the GPU keeps waiting for data | **FSx for Lustre**, or pack the small files into large ones first |
| You need single-digit millisecond latency | **S3 Express One Zone** |

### Services for processing data

| What you need | Choose this |
| --- | --- |
| Analysts clean and standardize data without writing code | **Glue DataBrew** |
| Data scientists transform features in a graphical interface | **SageMaker Data Wrangler** |
| Serverless Spark ETL that runs on a schedule | **AWS Glue** |
| Full control of Spark and the cluster | **Amazon EMR** |
| Save a stream to S3 without writing code | **Data Firehose** |
| Several programs read the same stream, and they can read it again | **Kinesis Data Streams** |
| Calculations over time windows on a stream | **Managed Service for Apache Flink** |
| Check the quality inside a workflow, and stop when it is not good enough | **Glue Data Quality** |
| Find out which files in S3 contain personal data | **Amazon Macie** |

### Features, quality, and bias

| What you see | What to do |
| --- | --- |
| Right-skewed data, such as income | Log transformation, and fill missing values with the median |
| Many outliers, but the data has to be scaled | Robust scaling |
| Categories without an order | One-hot encoding. If there are very many categories, use embeddings or target encoding |
| Features are calculated differently in training and in production | **Feature Store**: real-time predictions read the online store, and training reads the offline store |
| Very good test results, but bad results in production | First suspect **data leakage**, or training-serving skew |
| Only 1% positive cases | Class weights, oversampling, or SMOTE. Look at recall and PR-AUC instead |
| Too little data for one group | The metric **CI**. If two groups get good outcomes at different rates, look at **DPL** |

:::info[🔑 The right order for splitting data]
**Split first, and then calculate** averages, standard deviations, and encodings. If you calculate with all the data and split afterward, information from the test set has already leaked. For time series, always train on the past and test on the future.
:::

### Data for RAG and fine-tuning

| What you need | Choose this |
| --- | --- |
| Search must be precise, but answers need the full context | **Hierarchical chunking** |
| The search finds passages from an old version or for the wrong product | **Metadata filtering** |
| Many vectors, few queries | **S3 Vectors** |
| Many queries, low latency, keywords plus semantic search | **OpenSearch Service** |
| One SQL query over vectors and order data together | **Aurora PostgreSQL with pgvector** |
| You have pairs of prompts and ideal answers | **Supervised fine-tuning** |
| There is no standard answer, but you can judge good and bad | **Reinforcement fine-tuning** |
| You have only a large number of documents without labels | **Continued pre-training** |

## D2 Model development (24%)

This domain is about **meeting the requirements with the least effort**, and about using the right metric. Lessons: [Choosing an approach](/mla/domain-2/choose-approach), [Algorithms and script mode](/mla/domain-2/algorithms-script-mode), [Training and tuning](/mla/domain-2/training-tuning), [Customizing foundation models](/mla/domain-2/fm-customization), [Evaluating traditional models](/mla/domain-2/evaluate-ml), [Evaluating generative AI](/mla/domain-2/evaluate-genai).

### Start with the simplest option

| Order | When to stop at this step |
| --- | --- |
| 1. AI services (Textract, Comprehend, Transcribe…) | A ready-made feature does exactly what you need |
| 2. Foundation model with prompts | Summaries, classification, rewriting |
| 3. RAG | You need company data, or the content changes often |
| 4. Fine-tuning | The model still does not learn the format, the tone, or the expert judgment |
| 5. Training your own model | Predictions from tabular data, or you need full control |

### Built-in algorithms

| Problem | Choose this |
| --- | --- |
| Classification and regression with tabular data | **XGBoost** |
| More than a thousand related time series | **DeepAR** |
| Anomaly detection without labels | **Random Cut Forest** |
| Clustering | **K-Means** |
| Reduce the number of columns | **PCA** |
| Find topics in a large number of articles | **LDA** or **NTM** |
| Mark what every pixel in an image belongs to | **Semantic Segmentation** |

### Training and tuning

| What you see | What to do |
| --- | --- |
| Accurate in training, but bad in validation | **Overfitting**: early stopping, regularization, more data, a simpler model |
| Bad in both | **Underfitting**: a more complex model, better features |
| The loss jumps up and down or becomes NaN | Lower the learning rate |
| Find good parameters with the fewest attempts | **Bayesian**. For many parallel jobs, use **random**. If every training job takes very long, use **Hyperband** |
| The job can be interrupted, and the cost must be as low as possible | **Managed spot training** with checkpoints |
| The model does not fit into one GPU | **Model parallelism**. If there is too much data, use **data parallelism** |
| After fine-tuning, the model has lost its original abilities | LoRA, a lower learning rate, some old data mixed in |

### Choose the right metric

| Situation | Metric |
| --- | --- |
| Missing a case is expensive, for example a missed diagnosis | **Recall** |
| A false alarm is expensive, for example a normal payment that is blocked | **Precision** |
| There are very few positive cases, and you compare different thresholds | **PR-AUC** |
| Large errors are especially bad | **RMSE**. If it should be easy to explain, use **MAE** |
| Translation | **BLEU** |
| Summaries | **ROUGE**. To compare the meaning, use **BERTScore** |
| A large number of open-ended answers | A **judge model**, calibrated with human scores first |
| A RAG answer adds content that is not in the documents | Low **faithfulness** |
| The passages that RAG finds have nothing to do with the question | Low **context relevance** |

## D3 Deployment and orchestration (24%)

This domain is about **the types of endpoints, the parts of RAG and agents, and automated workflows**. Lessons: [Inference endpoints](/mla/domain-3/inference-endpoints), [Deploying foundation models](/mla/domain-3/fm-deployment), [RAG](/mla/domain-3/rag-knowledge-bases), [AI agents](/mla/domain-3/agents-agentcore), [MLOps](/mla/domain-3/mlops-pipelines), [CI/CD](/mla/domain-3/cicd-deployment-strategies).

### The four inference options

| Clue in the question | Choose this |
| --- | --- |
| Users are waiting, and the traffic is steady | **Real-time endpoint** |
| Traffic comes and goes, no GPU or VPC is needed, and cold starts are acceptable | **Serverless inference** |
| Several hundred MB per request, or several minutes of processing | **Asynchronous inference** |
| A whole batch of data, and no immediate response is needed | **Batch transform** |
| Hundreds of small models with the same framework | **Multi-model endpoint** |
| A few large models share GPUs, and each one scales on its own | **Inference components** |

### How to pay for foundation models

| What you need | Choose this |
| --- | --- |
| Normal use | Standard tier |
| Not urgent, must be cheap, but still a real-time call | **Flex** tier |
| A large number of files, and no answer is needed right away | **Batch inference** |
| Requests must not be throttled, and usage is steady | **Reserved** tier or **Provisioned Throughput** |
| Requests are throttled at peak times | **Cross-Region inference**. If the data must not leave a certain geography, choose a geographic profile |
| An open-weight model that you fine-tuned yourself, without managing an endpoint | **Custom Model Import** |

### RAG and agents

| What you need | Choose this |
| --- | --- |
| The least maintenance, and the data is in SharePoint or Google Drive | **Managed Knowledge Base** |
| Files must be searchable within a few minutes after the upload | An event triggers `StartIngestionJob` |
| Only one or two documents change, and they must be searchable right away | `IngestKnowledgeBaseDocuments` |
| The right passage is found, but it is too far down the list | **Reranking** |
| The steps are fixed and must be auditable | **Step Functions**, no agent |
| Turn existing APIs into tools for an agent | **AgentCore Gateway** |
| Rules that must always be followed, for example a maximum amount | **AgentCore Policy** |
| Remember preferences across many conversations | Long-term memory in **AgentCore Memory** |
| Agents connect to tools with **MCP**, and to other agents with **A2A** | The two often appear together in the options |

### Automation and deployment strategies

| What you need | Choose this |
| --- | --- |
| The whole workflow is inside SageMaker AI, and you need lineage records | **SageMaker Pipelines** |
| The workflow uses many services, or a person has to approve | **Step Functions** |
| You already have Airflow | **Amazon MWAA** |
| Deploy automatically after a model is approved | The status in Model Registry changes, and **EventBridge** triggers the deployment |
| Test with real traffic first, but without any effect on users | **Shadow test** |
| Start with 10%, and switch everything over if there are no problems | **Canary**, with alarms for automatic rollback |
| There are not enough GPUs to prepare twice the number of machines | **Rolling deployment** |
| Compare the business results of two versions | **A/B test** with variant weights |

## D4 Operations, monitoring, and security (24%)

This domain is about **finding the cause behind a symptom**, and about knowing what each tool is responsible for. Lessons: [Monitoring models](/mla/domain-4/model-monitoring), [Observability for generative AI](/mla/domain-4/genai-agent-observability), [Cost and performance](/mla/domain-4/cost-performance), [Protecting ML resources](/mla/domain-4/ml-security), [Security for generative AI](/mla/domain-4/genai-security).

### From symptom to cause

| What you see | Cause and what to do |
| --- | --- |
| ModelLatency is high | The model or the machine is too slow: change the instance type, or quantize the model |
| OverheadLatency is high | The cause is outside the model: a cold start, or too much data |
| The distribution of the inputs has changed | **Data drift**: check the upstream systems first, and then think about retraining |
| The inputs have not changed, but accuracy drops | **Concept drift**: retrain with new labels |
| Usage is low, but requests are throttled | `max_tokens` is set too high |
| Answers stop in the middle of a sentence | `stopReason` is `max_tokens` |
| The prompt cache never has a hit | Content that changes is at the beginning of the prompt |
| S3 is allowed, but access is still denied | `kms:Decrypt` is missing, or the key policy does not allow it |
| No error, only a timeout | The network: security groups, routes, VPC endpoints |

### Which tool to look at

| Question | Tool |
| --- | --- |
| Metrics, logs, alarms | **CloudWatch** |
| How long does each step of an agent take? | **AgentCore Observability** |
| A request goes through several services. Where is it slow? | **AWS X-Ray** |
| Who did this? | **CloudTrail**. For calls to an endpoint, turn on data events |
| Do the settings follow the rules? | **AWS Config** |
| The complete prompts and answers | **Model invocation logs** in Bedrock, turned off by default |
| Continuous scores for an agent in production | Online evaluation in **AgentCore Evaluations** |

### Saving money

| Situation | Choose this |
| --- | --- |
| Steady usage of SageMaker AI | **SageMaker AI Savings Plans** |
| The model runs on ECS, Fargate, or Lambda | **Compute Savings Plans** |
| Find endpoints that are too large or idle | **Compute Optimizer** |
| Every request includes the same long document | **Prompt caching** |
| Easy and hard questions are mixed | **Intelligent prompt routing**, or a small model first and then a large one |
| See the model costs of each application separately | **Application inference profiles** with tags |
| Get a notification when you are close to the budget | **AWS Budgets**. For Bedrock, an **AI cost budget** that is updated within minutes |

### Security

| What you need | Choose this |
| --- | --- |
| Code that runs on AWS calls Bedrock | **IAM role** |
| A tool accepts only an API key, and it is used in production | **Short-term** Bedrock API key |
| The container must not connect to anything outside | **Network isolation** |
| It has to reach a database in the VPC, but not the internet | A private subnet without NAT |
| Different teams see different columns of the same table | **Lake Formation** |
| Scan code and images for vulnerabilities | **Amazon Inspector** |
| Mask only the personal data, and show the rest as usual | **ANONYMIZE** in Guardrails |
| Answers must have support in the documents | The **contextual grounding check** in Guardrails |

## Traps from older material

Older material and older question banks often use the following as the correct answer. These services are now closed to new customers or have ended, and the exam guide for C02 no longer names most of these features:

| Old answer | Answer today |
| --- | --- |
| SageMaker **Model Monitor** | Data capture plus Evidently and MLflow, or CloudWatch custom metrics |
| SageMaker **Clarify** | Calculate bias metrics yourself, and explain with SHAP. For foundation models, use Bedrock evaluations |
| **Ground Truth**, **A2I** | Your own labeling tool or a vendor. For review workflows, use Step Functions |
| SageMaker **Debugger** | Look at training metrics and loss curves, and record them with MLflow |
| **Role Manager** | IAM roles plus IAM Access Analyzer |
| **Bedrock Agents** (now called Classic) | Bedrock AgentCore |
| **CodeGuru** | Amazon Inspector scans the code |
| Amazon **Forecast** | DeepAR in SageMaker AI, or another time series model |
| Real-time endpoints accept at most 6 MB | Now it is 25 MB |

## Keyword → choose it (one last look before you go in)

| The question says | Think of this first |
| --- | --- |
| The least development and operational overhead | Managed services, AI services, Bedrock |
| The content is updated every day | RAG, not fine-tuning |
| A fixed tone and format | Fine-tuning |
| Can be interrupted, lowest cost | Spot with checkpoints |
| Keep using existing PyTorch code | Script mode |
| Explain the reason for every decision | Linear model, decision tree, SHAP |
| Record experiments and compare every result | MLflow |
| Look up the latest features in real time | The online store of Feature Store |
| Must run inside a VPC, needs a GPU | Rule out serverless inference |
| Several GB of input, no real-time response needed | Batch transform |
| Rules that a prompt cannot guarantee | Policy, IAM, checks in code |
| The correct answer is known only much later | Monitor the distributions of the inputs and the predicted scores |
| The same user sees the same version | `TargetVariant` |
| Some requests take much longer than others | Scale on the number of concurrent requests |
| A malicious instruction is hidden in a document | Indirect prompt injection |

:::tip[💡 Exam tips]
- **Read the last sentence first.** Find out what you have to choose, and whether there is more than one correct answer. Then go back and read the scenario.
- Mark the **constraints**: "lowest cost", "least operational overhead", "without affecting users", "must not travel over the internet". Usually, this one phrase is what makes three of the options wrong.
- When two options would both work, choose the one that **fits the constraints better**.
- When an option **asks the model in a prompt** to guarantee security or a maximum amount, it is usually wrong.
- When you do not know the name of a service, first ask: does it deal with **data, models, workflows, or permissions**? If the category is wrong, rule it out.
:::

## Next step

👉 Now test yourself: [MLA Full Mock Exam (65 questions)](./mock-exam.md)
