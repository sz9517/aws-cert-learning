---
sidebar_position: 3
title: "Cost and performance: instance types, purchasing options, and token costs"
---

# Cost and performance: instance types, purchasing options, and the cost of foundation models

> This article covers skills 4.2.1, 4.2.4 to 4.2.7, 4.2.9, and 4.2.10: which **instance family** to use for inference, how to prepare capacity without waste, how to choose between purchasing options such as **Spot and Savings Plans**, which tools to use to **see costs and set limits**, and the costs that exist only in generative AI: **tokens, embeddings, and vector storage**.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Instance family**: Machines that are made for the same purpose. For example, instances that start with `ml.c` are strong in computing, and instances that start with `ml.g` have a GPU.
- **Rightsizing**: Changing to a size that is just large enough, so that you buy neither too much nor too little.
- **Savings Plans**: You promise to spend at least a certain amount per hour for one or three years, and you get a lower price in return.
- **Cost allocation tag**: A label on a resource that lets you split the bill by project or by department.
- **Prompt caching**: Stores the part of a prompt that is the same every time, so that the next request can read it at a lower price.
- **Quantization**: Makes the numbers in a model less precise. In return, the model becomes smaller and faster.

</Vocab>

## Why do you need it? Look at a month when the bill suddenly tripled

After three days of searching, the team has not found one "big mistake". It has found three small ones:

1. A GPU endpoint for testing was left running over the weekend. Even on normal days, its utilization is only 8%.
2. Every call to the model includes the same operating manual of 6,000 tokens.
3. Every night, the knowledge base calculates the embeddings of **all** documents again, although only 1% of the documents change each day.

None of the three causes an error, and nobody complains about them. You find cost problems only when you **go and look for them**.

<Analogy title="🚗 Analogy: the cheapest way to use company cars">

- **Instance family = type of vehicle**: a scooter is enough to deliver documents. You need a truck only when you move to a new office.
- **On-demand = a taxi**: you call one whenever you need it, and you pay the highest price.
- **Savings Plans = a car lease for one year**: you pay every month, but the price is much lower.
- **Spot = a standby seat on a plane**: it is the cheapest, but you may have to give it up at any time.
- **Prompt caching = copies of common documents that stay in the car**: you do not have to print them again every time.

</Analogy>

## Core 1: which machine to use for inference

| Family | What is special | Which inference it suits |
| --- | --- | --- |
| **ml.m** (general purpose) | A balance of CPU and memory | Most models for tabular data, such as XGBoost |
| **ml.c** (compute optimized) | Strong CPU | Small models that need a lot of computation, or a lot of preprocessing |
| **ml.r** (memory optimized) | A lot of memory | Multi-model endpoints that load many models at the same time |
| **ml.g** (NVIDIA GPU) | GPUs that offer good value for money | Images, speech, and small to medium language models |
| **ml.p** (high-end NVIDIA GPU) | The fastest, and also the most expensive | Large language models, large training jobs |
| **ml.inf** (AWS Inferentia) | A chip that AWS designed for **inference**, with a low price per request at high volume | Deep learning models with high and steady traffic. You have to compile the model with AWS Neuron first |
| **ml.trn** (AWS Trainium) | A chip that AWS designed for **training**. It can also run inference | Training of large models |

A `g` after the number in the family name, as in `ml.c7g`, means that the instance uses AWS Graviton CPUs (ARM architecture). The same work is usually cheaper on them, but the container has to support ARM.

Choose in this order: **try a CPU first. Use a GPU only if the latency is not good enough. If the traffic is high and steady, then evaluate Inferentia.**

### Compare the "price per million requests", not the "price per hour"

| Machine | Per hour (assumed) | Maximum per second | Per million requests at full load |
| --- | --- | --- | --- |
| CPU | $0.20 | 20 requests | $2.78 |
| GPU | $1.40 | 300 requests | $1.30 |

At full load, the GPU costs only half as much. But when the real traffic is just 5 requests per second, both machines are mostly idle. **You pay by the hour, so the CPU is cheaper.** You have to know the traffic before you can say which one is cheaper.

Two tools help you choose a machine:

- **Before launch**: **Inference Recommender** in SageMaker AI runs real load tests on several instance types, and lists the latency, throughput, and cost of each.
- **After launch**: **AWS Compute Optimizer** looks at the real utilization, and points out endpoints that are too large or idle.

## Core 2: how much capacity is just right

| Traffic | What to do |
| --- | --- |
| Steady all day | A fixed number of instances, together with Savings Plans |
| Regular peaks and lows every day | Scheduled scaling prepares in advance, and target tracking handles unexpected changes |
| Unpredictable, with breaks in between | Serverless inference, or an asynchronous endpoint that scales to 0 |
| A test environment that is used only during working hours | Delete the endpoint automatically after work, and create it again the next day from the same configuration |
| Dozens of small models that are rarely used | Combine them in one multi-model endpoint, instead of one endpoint per model |

**Reliability is part of the calculation, too.** Production needs at least two instances in two different Availability Zones. When a question says "reduce the cost, but do not reduce availability", going from two instances to one is the wrong answer.

You also save money when the same machine gets more work done. **Quantization, compilation**, and grouping requests into batches all raise the throughput, while the quality stays about the same. **Inference optimization** in SageMaker AI can do the quantization and the compilation for you.

## Core 3: how to choose a purchasing option

| Option | How much you save | Conditions | Good for |
| --- | --- | --- | --- |
| **On-demand** | No discount | No commitment | Services that have just gone live, when the usage is not clear yet |
| **Managed spot training** | Up to 90% | It can be interrupted at any time, so you have to save checkpoints | **Training** that can wait and can be repeated |
| **SageMaker AI Savings Plans** | Up to 64% | You commit to 1 or 3 years, and you cannot change this after you buy | Training, inference, and notebooks with steady usage |
| **Training plans** | You pay in advance, and GPUs are reserved for you for a period of time | You choose the start time and the length | Large training jobs with a deadline, when you might not get GPUs otherwise |

Three details are often tested:

- **SageMaker AI Savings Plans are very flexible**: you can change the instance type, the size, or the Region, or switch from training to inference, and you still get the discount.
- **Compute Savings Plans do not include SageMaker AI.** They apply to EC2, Fargate, and Lambda, for example when you run a model on ECS.
- **Spot cannot be used for real-time endpoints.** Users are waiting for a response, so the machine must not be taken away at any moment.

:::info[🔑 Get the size right first, and then buy Savings Plans]
In the wrong order, you also lock in the waste for three years:

1. Turn off what nobody uses.
2. Change what is too large to a smaller size.
3. Watch the usage for a few weeks, and find the minimum that is **always in use**.
4. Buy Savings Plans only for this minimum, and use on-demand for everything above it.
:::

## Core 4: where the cost of foundation models comes from

> Cost = input tokens × input price + output tokens × output price

**An output token usually costs several times as much as an input token.** And the input also includes the system prompt, passages from documents, the conversation history, and tool descriptions. It is often more than a hundred times longer than what the user typed.

| Method | When to use it | What to watch out for |
| --- | --- | --- |
| **Switch to a smaller model** | Classification, extraction, simple questions | Test the quality with your own questions first |
| **Prompt caching** | Every call includes the same long content | See the explanation below |
| **Shorten the output** | You need only a category or a number | Ask for this format in the prompt, and then set `max_tokens` |
| **Reduce the input** | RAG adds too many passages, or the conversation is too long | Rerank and keep only the few most relevant passages. Summarize the older part of the conversation |
| **Batch inference** or **the Flex tier** | You do not need the answer right away | Batch inference cannot be combined with prompt caching |
| **Intelligent prompt routing** | A model family has a large and a small model, and easy and hard questions are mixed | AWS has optimized it only for prompts in English |
| **Cache the whole answer** | Many people ask the same question | When the content is updated, you have to invalidate the cache |
| **Distillation** | The usage is very high, and the task is always the same | You have to prepare data and pay for the training |

### Four rules for prompt caching

1. **Put fixed content first, and changing content last.** The order is: tool descriptions, system prompt, conversation. If one word changes near the beginning, the whole cache after it becomes invalid.
2. **The content must be long enough.** Depending on the model, the minimum is 512 to 4,096 tokens.
3. **By default, the cache lasts 5 minutes**, and every hit restarts the clock. With some models, you can choose 1 hour.
4. **Reading is cheap, but the first write may cost more than normal input.** Do not cache content that you use only once.

Tokens that are read from the cache also do not count toward the quota of tokens per minute, so caching reduces throttling as well.

## Core 5: the cost of embeddings and vector storage

RAG costs money not only when it gives an answer. Building and storing the index costs money, too:

| Source of the cost | Common waste | How to improve it |
| --- | --- | --- |
| **Calculating embeddings** | All documents are calculated again every day | Process only the documents that were added or changed |
| **Vector dimensions** | The largest number of dimensions is used without a test | Going from 1,024 to 256 reduces the storage to a quarter. Check the quality of the retrieval first |
| **Chunk overlap** | An overlap of 50% doubles the number of chunks | Usually, 10% to 20% is enough |
| **Capacity of the vector store** | There are few queries, but a high-performance cluster runs all the time | Switch to **S3 Vectors** when there are few queries. Use OpenSearch only when there are many queries that need a response within milliseconds |
| **Changing the embedding model** | With a new model, everything has to be calculated again | Compare the models on a small part of the data before you switch |

To estimate the storage: one million vectors with 1,024 dimensions each and 4 bytes per dimension need about **4 GB**. With 256 dimensions, they need about 1 GB.

## Core 6: tools to see costs and set limits

| What you want to do | What to use |
| --- | --- |
| See which service and which project the money is spent on | **Cost Explorer**, together with cost allocation tags |
| See separately how much each application spends on **models** | An **application inference profile** in Bedrock. Add a tag to it, and let the application call its ARN |
| Know **which request and which feature** used the tokens | Add `requestMetadata` to each call, and then analyze the model invocation logs |
| Get a notification when you are close to the budget, and take action automatically | **AWS Budgets**, together with budget actions. For Bedrock costs, use an **AI cost budget** |
| Notice when costs suddenly rise in an unusual way | **Cost Anomaly Detection** |
| Find resources that are too large or idle | **Compute Optimizer** |
| Limit how much one customer can use per day | Add up the tokens of each customer in the application, and reject requests at the limit. A usage plan in API Gateway only counts requests, and customers can exceed the number that you set, so it is not a cost limit |

**Add tags from the first day.** You have to activate a cost allocation tag before it appears on the bill. And if a resource had no tag for some time, you cannot add the tag to that period later.

:::note[📌 A budget is not a fuse]
An ordinary budget is updated only a few times a day, so notifications arrive several hours late. An **AI cost budget** is made for AI services such as Bedrock. It is updated within minutes, and at the limit it can even **block new Bedrock requests in an account**. Blocking has to be set up from the management account of AWS Organizations.

Still, both kinds of budget look at the **cost that adds up over a period** and cannot control a single task. You can filter an ordinary budget by service, tag, or account. An AI cost budget can cover the whole account or each user separately (a preview feature that only sends notifications), but blocking always applies to the whole account. How much one request or one agent task may cost is a limit that you set yourself: `max_tokens`, the number of steps of an agent, and the daily usage of each user.
:::

## Hands-on: which change saves the most?

<Scenario title="Real scenario: the manager says, “Cut the cost of the AI assistant in half”">

The assistant handles 200,000 requests per month, and each request includes fixed instructions of 3,000 tokens. First, you want to calculate which changes are most worth the effort.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources. The prices are assumed. For real prices, look at the official pricing page.

```python
# assumed prices for this exercise: US dollars per 1 million tokens
price = {'large': {'in': 3.00, 'out': 15.00, 'read': 0.30, 'write': 3.75},
         'small': {'in': 0.25, 'out': 1.25, 'read': 0.03, 'write': 0.30}}
requests = 200_000                      # requests per month
fixed, question = 3_000, 500            # instructions that never change; a question that is always different

def cost(model, n, answer, cache_hit=None):
    p = price[model]
    if cache_hit is None:
        prompt = fixed * p['in']
    else:                               # a hit pays the low read price; a miss writes to the cache again
        prompt = fixed * (cache_hit * p['read'] + (1 - cache_hit) * p['write'])
    return n * (prompt + question * p['in'] + answer * p['out']) / 1_000_000

plans = {
    'start: large model         ': cost('large', requests, 400),
    '+ cache the fixed part     ': cost('large', requests, 400, 0.9),
    '+ shorter answers          ': cost('large', requests, 250, 0.9),
    '+ 70% go to the small model': cost('small', requests * 0.7, 250, 0.9) + cost('large', requests * 0.3, 250, 0.9),
}
first = plans['start: large model         ']
for name, usd in plans.items():
    print(f'{name}  ${usd:6,.0f}  {usd / first:4.0%}')
```

**Expected result:**

```
start: large model           $ 3,300  100%
+ cache the fixed part       $ 1,887   57%
+ shorter answers            $ 1,437   44%
+ 70% go to the small model  $   516   16%
```

Caching does not change any answer, and this change alone saves more than 40%. The second change only asks the model for shorter answers, and the cost is already cut by more than half. The last change removes more than 60% of what is left, but you must first make sure that the answers of the small model are good enough. Change `cache_hit` from 0.9 to 0, and see how much it costs when the cache never has a hit.

:::warning[🚑 Common pitfalls]
- **Buying Savings Plans for three years right at the start**. The fix: get the size right first, and then buy them for the minimum usage.
- **Putting the time or the user name at the very beginning of the prompt**: it is different every time, so the cache never has a hit. The fix: move it to the end.
- **Running a small XGBoost model on a GPU**: a CPU is fast enough, and the GPU is idle most of the time. The fix: test with a CPU first.
- **Looking only at the cost of a single call, and not at retries**: a cheap model may often be wrong and need several tries, so the total cost can be higher. The fix: compare the cost of "each success".
:::

:::tip[💡 Exam focus: which words point to which answer]
- "High and steady traffic for deep learning inference, lowest cost per request, and the model can be compiled again" → Inferentia.
- "Compare the latency and cost of several instance types before launch" → Inference Recommender in SageMaker AI.
- "Find endpoints with low utilization" → Compute Optimizer.
- "Training can be interrupted, and the cost must be as low as possible" → managed spot training with checkpoints.
- "Usage for training and inference stays steady for a year, but the instance types may change" → SageMaker AI Savings Plans.
- "Every prompt includes the same long document" → prompt caching, with the fixed content first.
- "Two departments share the same model, and their costs must be separated" → application inference profiles with tags.
- "There are many vectors, but only a few queries per day" → S3 Vectors.
:::

## One-minute summary

- **Machines**: first CPU, then GPU, and Inferentia only when the traffic is high and steady. Compare the cost per million requests.
- **Purchasing**: first turn off what nobody uses, then reduce the size, and only then commit. Spot is for training, and Savings Plans are for steady usage.
- **Tokens**: cache the fixed content, shorten the output, and give simple questions to a small model.
- **Vectors**: calculate only the changed documents again, use only as many dimensions as you need, and choose S3 Vectors when there are few queries.
- **Limits**: A budget looks at the cost that adds up over a period. The limit for a single task belongs in your code.

<Refs>

- [Savings Plans types](https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html)
- [Reserve GPU capacity with training plans](https://docs.aws.amazon.com/sagemaker/latest/dg/reserve-capacity-with-training-plans.html)
- [Prompt caching](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html)
- [Track usage with request metadata](https://docs.aws.amazon.com/bedrock/latest/userguide/cost-mgmt-request-metadata.html)

</Refs>

## Next step

👉 [Protecting ML resources: permissions, networks, encryption, and auditing](./ml-security.md)
