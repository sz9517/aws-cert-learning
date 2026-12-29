---
sidebar_position: 1
title: "The big picture first: how ML and generative AI projects work"
---

# The big picture first: how ML and generative AI projects work

> This article has no settings to memorize. It draws a map first: which steps a machine learning project goes through from start to finish, how a generative AI project is different, which AWS services each step uses, and how **SageMaker AI** and **Bedrock** divide the work. Every later article comes back to one square on this map.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Model**: A program that has learned patterns from data. Give it new data, and it returns a prediction.
- **Feature**: A clue that the model looks at, such as the order amount or how long someone has been a member.
- **Label**: The correct answer, such as "was this order returned later or not".
- **Training**: The model sees a large amount of data and adjusts its internal numbers until its predictions are accurate enough.
- **Inference**: After launch, the model uses new data to make predictions.
- **Foundation model (FM)**: A large model that has already been trained on a huge amount of data. It can write text, look at images, and answer questions.
- **Token**: The smallest unit in which a language model processes text. It can be one Chinese character or half of an English word. The cost usually depends on the number of tokens.
- **RAG**: Before answering, the system looks for information in your documents and gives what it finds to the model as reference.
- **Fine-tuning**: Training a foundation model once more with your own examples, so that it learns a specific format or tone.

</Vocab>

## Why do you need it? Look at two requests

An online store has two requests at the same time:

1. **Predict returns**: As soon as an order is placed, guess whether it will be returned.
2. **Answer support questions**: Customers type a question, and the system answers according to the company's return and exchange policy.

Both are called "AI projects", but they need completely different approaches. For the first one, the store has its orders from the past five years, and **the answer is "yes" or "no"**. This suits traditional machine learning, where you train a small model yourself. The second one has to understand a question and write a fluent reply. Here **the answer is a piece of text**, so it is more practical to use a foundation model directly.

If you cannot tell these two paths apart, every later choice goes wrong. Guessing returns with a large language model is expensive and unstable. Writing support replies with a small model that you trained yourself simply does not work.

<Analogy title="🍳 Analogy: two ways to open a restaurant">

- **Traditional ML = train your own cook**: buy the ingredients (collect data), wash and cut them (prepare data), practice again and again (train), ask people to taste (evaluate), serve the dish (deploy), and then see how much the guests leave on their plates (monitor). This cook knows only a few dishes, but every one of them is reliable and cheap.
- **Foundation model = hire a chef who can already cook everything**: there is nothing to teach from scratch, and you simply say what you want (the prompt). If you want your own house style, show the chef your recipes (**RAG**), or practice together for a while (**fine-tuning**).

</Analogy>

## Core 1: the workflow of traditional ML

<div className="flow">
  <div className="flow-node">Define the problem</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Collect and prepare data</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Train and tune</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Evaluate</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Deploy</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Monitor, and retrain when needed</div>
</div>

The last box leads back to the first. Customers change their shopping habits, and a model trained last year may no longer be accurate this year. So this is a **cycle**, not a project that ends when the work is done.

### First decide which type of problem it is

Two checks are enough: **whether the data has labels**, and **whether the answer is a category or a number**.

| Problem type | Labels? | What the answer looks like | Examples |
| --- | --- | --- | --- |
| **Classification** | Yes | A category | Whether an order will be returned, whether an email is spam |
| **Regression** | Yes | A number | House prices, sales for next week |
| **Clustering** | No | Groups that are formed automatically | Dividing members into several types of shopping habits |
| **Anomaly detection** | Usually not | Normal or abnormal | The temperature of a machine suddenly looks wrong |

The first two are called **supervised learning**, because there are correct answers to compare with. The last two mostly belong to **unsupervised learning**.

### Split the data into three sets

| Set | Purpose | Comparison |
| --- | --- | --- |
| **Training set** | The model learns from it | Exercises in the textbook |
| **Validation set** | Compare different settings and decide which one to use | Practice exam |
| **Test set** | Measure the real ability once at the end | The real exam |

Use the test set only once, at the very end. If you keep changing settings while you look at the test score, you are memorizing the exam questions. In production, the model will then do much worse than its score suggests.

## Core 2: the workflow of generative AI

<div className="flow">
  <div className="flow-node">Choose a foundation model</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Write a prompt and test it</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Add RAG or fine-tuning only if that is not good enough</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Evaluate the quality of the answers</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Launch, with guardrails</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Monitor quality and cost</div>
</div>

There is a reason for this order: **try the cheapest and fastest method first**. A problem that a good prompt can solve does not need fine-tuning.

| Method | Which problem it solves | Cost and time |
| --- | --- | --- |
| **Prompt engineering** | Unclear instructions, wrong format | Lowest: you see the result right after a change |
| **RAG** | The model does not know your data, or the data is updated often | Medium: you have to prepare documents and a vector store |
| **Fine-tuning** | The model keeps failing to learn a tone, a format, or specialist terms | Higher: you have to prepare examples and train again |

:::info[🔑 The distinction that exams test most often]
**Missing knowledge: use RAG. Missing behavior: use fine-tuning.** A return policy that will change next month is "knowledge". With RAG, you simply replace the document. Replying with the same seven fields every time is "behavior". Use fine-tuning only when prompts cannot teach it.
:::

## Core 3: which services each step uses

| Step | Common services | Where to learn it on this site |
| --- | --- | --- |
| Store data | Amazon S3 and various databases | [Collecting and storing data](./collect-store.md) |
| Transform data | AWS Glue, Glue DataBrew, Amazon EMR, SageMaker Data Wrangler | [Transforming and masking data](./transform-mask.md) |
| Manage features | SageMaker Feature Store | [Feature engineering](./feature-engineering.md) |
| Check quality | Glue Data Quality, DataBrew | [Data quality and bias](./quality-bias.md) |
| Prepare data for RAG and fine-tuning | Bedrock Knowledge Bases, OpenSearch Service, S3 Vectors | [Data for generative AI](./genai-data.md) |
| Train models | SageMaker AI training jobs | Domain 2 |
| Use foundation models | Amazon Bedrock, SageMaker JumpStart | Domains 2 and 3 |
| Record experiments and versions | MLflow on SageMaker AI, Model Registry | Domains 2 and 3 |
| Deploy | SageMaker AI endpoints, Bedrock, Bedrock AgentCore | Domain 3 |
| Automate | SageMaker Pipelines, Step Functions, CodePipeline | Domain 3 |
| Monitor | CloudWatch, MLflow, AgentCore Observability | Domain 4 |

## Core 4: how SageMaker AI and Bedrock divide the work

These two services run through the whole exam, so remember first which one does what:

| | **Amazon SageMaker AI** | **Amazon Bedrock** |
| --- | --- | --- |
| In one sentence | A platform for training, deploying, and managing your own models | Use foundation models directly through an API |
| What you take care of | Algorithms, instance types, endpoints, scaling | Choosing a model, writing prompts, setting up guardrails |
| Billing | Mainly by how long the instances are used | Mainly by how many tokens are processed |
| Good for | Predicting returns, forecasting demand, models that need control over the details | Answering questions, summaries, generating text, AI agents |

You can use both together: fine-tune an open-source model in SageMaker AI first, then **import it into Bedrock** and call it with `InvokeModel`, without managing an endpoint yourself.

:::note[📌 A quick note on names: SageMaker and SageMaker AI]
In December 2024, the original machine learning service was renamed **Amazon SageMaker AI**. **Amazon SageMaker** on its own now means the integrated platform that brings data, analytics, and AI together. When older material says SageMaker, it usually means what is now SageMaker AI.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "Past data with correct answers is available, and a category or a number has to be predicted" → supervised learning, trained with SageMaker AI.
- "There are no labels, and the company wants to find customer groups" → clustering.
- "Generate text, write summaries, or answer questions" → a foundation model, so look at Bedrock first.
- "Documents are updated often, and answers must be grounded in them" → RAG.
- "The format or tone is fixed, and prompts keep failing to teach it" → fine-tuning.
- "Predictions get less and less accurate after launch" → monitor drift, then retrain.
:::

## One-minute summary

- **Traditional ML**: define the problem, prepare the data, train, evaluate, deploy, monitor, and then go around once more.
- **Problem type**: check whether there are labels, and whether the answer is a category or a number.
- **Generative AI**: start with the prompt, add RAG if that is not enough, and fine-tune last.
- **Who does what**: SageMaker AI is for managing your own models, and Bedrock is for using ready-made foundation models.

<Refs title="📚 Official docs & further reading">

- [MLA-C02 exam guide: Domain 1](https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02-domain1.html)
- [What is Amazon SageMaker AI?](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html)
- [What is Amazon Bedrock?](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html)

</Refs>

## Next step

👉 [Collecting and storing data: sources, formats, and streaming](./collect-store.md)
