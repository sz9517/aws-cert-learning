---
sidebar_position: 4
title: "Customizing foundation models: prompts, RAG, and fine-tuning"
---

# Customizing foundation models: how to choose between prompts, RAG, and fine-tuning

> This article covers skills 2.1.2, 2.1.5, 2.2.8, and 2.2.9: how to turn a foundation model that knows a little about everything into an assistant that **knows your company**. It starts with the cheapest method, **prompt engineering**. Then it covers the **choice of a RAG architecture** and the differences between five **fine-tuning methods**. Finally, it explains where to start when retrieval is not accurate.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **System prompt**: The role and the rules that you give the model before every conversation starts.
- **Few-shot**: Adding a few examples to the prompt, so that the model follows them.
- **Supervised fine-tuning (SFT)**: Training with pairs of questions and ideal answers.
- **LoRA**: Trains only a small set of additional parameters and leaves the original model unchanged. It saves money, it is fast, and the model does not easily forget its old skills.
- **Reward function**: A program that scores the answers of the model.
- **Hybrid search**: Searching with keywords and with meaning at the same time.
- **Reranking**: First finding a few dozen passages that may be relevant, then scoring them again with another model, and keeping only the most relevant ones.
- **top-k**: How many passages a search returns.

</Vocab>

## Why do you need it? Look at three problems of an insurance company

The support assistant of an insurance company has three problems:

1. Its answers are sometimes lists and sometimes long texts, so it is hard for other systems to process them.
2. When customers ask about a policy that was launched this year, it says that there is no such product.
3. The company has 180 internal codes for classifying claims. Even with the lookup table in the prompt, the assistant often chooses the wrong one.

The manager says: "Then let us fine-tune it." But for the first problem, it is enough to **write a clear prompt**. The second one needs **RAG** to add the new information. Only the third one really needs **fine-tuning**. Fine-tuning for all three would take several weeks, and when the policies change next year, you would have to do it all again.

<Analogy title="🧑‍💼 Analogy: getting a smart new colleague started">

- **Prompt engineering = explaining the task clearly**: add some examples, and things get better today.
- **RAG = handing over a manual that is always up to date**: there is no need to memorize it. The new colleague looks things up before answering.
- **Fine-tuning = sending the new colleague to a training course**: they learn how your company does things, but you have to prepare the teaching material, and it takes time.
- **Continued pre-training = first reading all the textbooks of the industry**: this builds a foundation, but it does not teach any single task yet.
- **Distillation = an experienced employee shows how it is done, and the newcomer learns from it**: the newcomer has a lower salary, but does this one job almost as well.

</Analogy>

## Core 1: write a good prompt first

| Technique | How to do it | Good for |
| --- | --- | --- |
| **Zero-shot** | Write only the instructions | Simple, common tasks |
| **Few-shot** | Add 3 to 5 examples | A fixed format, or special rules for classifying |
| **System prompt** | State the role, the rules, and what is not allowed | Rules that every request must follow |
| **Chain of thought** (step-by-step reasoning) | Ask for the steps first, and then for the answer | Calculations, decisions with several steps |
| **Structured output** | Specify the fields and types of the JSON | Results that are passed on to a program |
| **Prompt chaining** (several prompts in a row) | First extract, then decide, and write the reply only at the end | One prompt that contains too much work |

There are also a few **inference parameters** that you can adjust:

- **temperature**: The lower it is, the more consistent the answers are, which suits extraction and classification. The higher it is, the more they vary, which suits brainstorming.
- **top-p**: The model chooses only from the group of words with the highest probability. You usually adjust either temperature or top-p, not both.
- **max tokens** and **stop sequences**: They control the length, and with it the cost.

Manage your prompts the way you manage code. **Bedrock Prompt Management** can store prompts, compare different versions, and keep production on one fixed version. **Advanced prompt optimization** rewrites a prompt automatically, based on your test data.

## Core 2: RAG comes in several architectures

| Architecture | How it works | When to choose it |
| --- | --- | --- |
| **Basic RAG** | Turns the question into a vector, finds the most similar passages, and gives them to the model | The documents are clear and the questions are simple. Start here |
| **Hybrid search plus reranking** | Searches with keywords and meaning together, and then scores the results again | Questions contain product codes, names of people, or specialist terms |
| **Query decomposition** | Splits "compare the warranties of A and B" into two searches | One question needs several pieces of information |
| **Agentic retrieval** | The model decides what to look for, how many times, and in which knowledge base | The questions are complex, and the information is spread over several places |
| **GraphRAG** | Goes beyond similarity and also follows the relationships between people, events, and things | Several documents have to be connected to answer the question |
| **Structured data retrieval** | Turns the question into SQL, and queries data in Redshift and other sources | Statistical questions such as "which region had the most returns last month?" |

:::info[🔑 Do not use vector search for statistical questions]
For questions with "average", "total", or "most", the answer is not in any passage. It has to be calculated. Vector search can only find passages that "mention returns". It cannot work out the total. When you see this kind of requirement, choose **structured data retrieval** (it generates SQL).
:::

## Core 3: five fine-tuning methods

| Method | What you prepare | Good for | Not suitable for |
| --- | --- | --- | --- |
| **Supervised fine-tuning (SFT)** | Pairs of prompts and ideal answers | A fixed format, classification codes, a professional tone | Tasks for which nobody can write an ideal answer |
| **Direct preference optimization (DPO)** | **Two answers** to the same question, with the better one marked | Adjusting the tone, making answers less wordy, matching what people prefer | Teaching completely new knowledge |
| **Reinforcement fine-tuning (RFT)** | Prompts, plus a **reward function** or a model that acts as the judge | It is easy to check what is good or bad, but hard to write an ideal answer, for example when generating code or solving math problems | Tasks for which good and bad cannot be measured |
| **Distillation** | Prompts are enough, because the teacher model writes the answers | Making a cheap, small model good at **one** task | Quality that has to be better than the teacher model |
| **Continued pre-training (CPT)** | A large amount of domain text **without labels** | The model does not even know the terms of the industry | Learning a task directly; it still needs supervised fine-tuning afterward |

Before you start reinforcement fine-tuning, score the original model with the reward function. The official advice is as follows: if **the score is always 0**, the model does not have the basic skill yet, so do supervised fine-tuning first. If **it is already above 95%**, you do not need reinforcement fine-tuning.

**Train all parameters, or only some of them?**

| | **Full fine-tuning** | **LoRA** |
| --- | --- | --- |
| What changes | All weights | A small set of additional parameters |
| GPU memory and cost | High | Much lower |
| Risk of forgetting old skills | Higher | Lower |
| Good for | A lot of data, and behavior that must change a lot | Most cases, start here |

## Core 4: where to do the fine-tuning

| Place | What is special about it | Good for |
| --- | --- | --- |
| **Amazon Bedrock** | You upload the data and start, with no machines to manage; the methods are supervised fine-tuning, reinforcement fine-tuning, and distillation | Models that Bedrock supports, with the least effort |
| **SageMaker AI serverless model customization** | No instances to choose; the methods are SFT, DPO, and reinforcement learning, and evaluation and model lineage are built in | Open-weight models, or when you need DPO |
| **SageMaker AI training jobs or HyperPod** | You write the training code and choose the hardware yourself | Full control, continued pre-training, or your own model architecture |

You can import an open-weight model that you have trained in SageMaker AI into Bedrock with **Bedrock Custom Model Import**, and then call it with `InvokeModel`. Domain 3 explains how to deploy it.

## Core 5: where to start when retrieval is not accurate

When the answers are not good, first check **whether the right passages were found**. If the passages are wrong, even the strongest model does not help.

| Symptom | Try this first |
| --- | --- |
| The right passage is at rank 8, but only 5 passages are returned | First raise **top-k**, so that the passage is among the candidates. If there are now too many passages, use **reranking** to move it to the top |
| The question contains a code such as "A200", but the passage is not found | **Hybrid search**, so that keywords are compared as well |
| Another product or an old version is found | **Metadata filtering** |
| The passage is right, but the content is cut off | Adjust the **chunking** (size and overlap), or switch to hierarchical chunking |
| Users ask in words that are very different from the documents | Let a model **rewrite the question** first, and then search |
| You have tried all of the above, and specialist terms still do not match | Change the **embedding model**, or fine-tune an embedding model with your own data |

Start with the changes that only affect the query: top-k, reranking, and rewriting the question take effect right away. **Changing the chunking** and **changing the embedding model** both mean that all documents have to be processed again, so leave them for last. In Bedrock Knowledge Bases, the chunking settings cannot be changed after the data source is created. You have to create a new data source and sync it.

A larger top-k is not always better either. Too many passages increase the token cost and may also distract the model. A common approach is to **retrieve 20 to 50 passages first, and keep only 3 to 5 after reranking**.

## Hands-on: compare two retrieval settings with numbers

<Scenario title="Real scenario: “I feel that the results are better since we added reranking”">

"I feel" does not convince a manager. You have picked five real questions and marked the right passage for each one. Now you want to compare the two settings with numbers.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources. The two metrics mean the following:

- **recall@k**: Whether the right passage is among the top k.
- **MRR**: The mean reciprocal rank, which is the average of 1 ÷ the rank of the right passage. Rank 1 gives 1 point, rank 2 gives 0.5 points, and a passage that is not found gives 0 points.

```python
gold = {'q1': 'A3', 'q2': 'B1', 'q3': 'C7', 'q4': 'D2', 'q5': 'E5'}   # the right passage for each question
runs = {                                                              # the five passages that each setting found
    'semantic only': {
        'q1': ['A3', 'A1', 'B2', 'A9', 'C1'], 'q2': ['B4', 'B1', 'B2', 'A1', 'D2'],
        'q3': ['C1', 'C2', 'C3', 'C4', 'C7'], 'q4': ['A1', 'B1', 'C1', 'D1', 'E1'],
        'q5': ['E1', 'E2', 'E5', 'E4', 'E3']},
    'hybrid + rerank': {
        'q1': ['A3', 'A1', 'A9', 'B2', 'C1'], 'q2': ['B1', 'B4', 'B2', 'D2', 'A1'],
        'q3': ['C1', 'C7', 'C2', 'C3', 'C4'], 'q4': ['D1', 'A1', 'D2', 'B1', 'C1'],
        'q5': ['E5', 'E1', 'E2', 'E4', 'E3']},
}

def recall(run, k):
    return sum(gold[q] in run[q][:k] for q in gold) / len(gold)

def mrr(run):
    return sum(1 / (run[q].index(gold[q]) + 1) for q in gold if gold[q] in run[q]) / len(gold)

for name, run in runs.items():
    print(f'{name:16} recall@3 {recall(run, 3):.2f}   recall@5 {recall(run, 5):.2f}   MRR {mrr(run):.2f}')
```

**Expected result:**

```
semantic only    recall@3 0.60   recall@5 0.80   MRR 0.41
hybrid + rerank  recall@3 1.00   recall@5 1.00   MRR 0.77
```

If you only raise top-k from 3 to 5, the recall of the first setting goes up from 0.60 to 0.80, but the passage for question 4 is still not found. With hybrid search and reranking, the top 3 already contain all the right passages. You can send two fewer passages to the model, and the quality is even better.

For a real project, prepare at least 50 to 100 questions, and run them again every time you change a setting.

:::warning[🚑 Common pitfalls]
- **Teaching facts with fine-tuning**: the policies will change next year, and the model may also remember them wrong. The fix: use RAG for facts, and use fine-tuning for behavior.
- **Starting to fine-tune before you have measured a baseline**: afterward, you do not know whether anything has improved. The fix: first score the original model with the same set of test questions.
- **Thinking that a larger top-k is always more accurate**. The fix: first retrieve a few more, and then keep only a few passages after reranking.
- **Expecting a small model to do everything after distillation**: it has only learned the kind of prompts you gave it. The fix: one small model is responsible for one task.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "The format is wrong now and then, and this should improve with the least effort" → few-shot prompting, or structured output.
- "The content is updated every week" → RAG.
- "There are one thousand ideal answers, and the model must learn the tone of the company" → supervised fine-tuning.
- "Reviewers mark the better one of two answers" → DPO.
- "A program can check whether an answer is right, but there are no ideal answers" → reinforcement fine-tuning.
- "A large number of medical papers without labels" → continued pre-training.
- "The quality of the large model is good but it is too expensive, and the prompts are always similar" → distillation.
- "The GPU budget is limited, and the model must not forget its original skills" → LoRA.
- "Questions contain exact product codes" → hybrid search.
- "Totals and averages have to be calculated" → structured data retrieval, which generates SQL.
:::

## One-minute summary

- **Order**: prompt → RAG → fine-tuning. The later the step, the more it costs and the longer it takes.
- **RAG**: start with the basic version, add hybrid search when there are codes, use query decomposition or agentic retrieval for complex questions, and use SQL for statistical questions.
- **Fine-tuning**: look at the data you have. Use SFT for pairs with ideal answers, DPO for comparisons of better and worse, RFT when answers can be scored, and distillation when you only have prompts.
- **Retrieval**: first check whether the passages are right, and then adjust one thing after another, from cheap to expensive.

<Refs>

- [Methods for customizing a model in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html)
- [Reinforcement fine-tuning](https://docs.aws.amazon.com/bedrock/latest/userguide/reinforcement-fine-tuning.html)
- [Serverless model customization in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/customize-model.html)
- [Bedrock Knowledge Bases](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)
- [Bedrock Prompt Management](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html)

</Refs>

## Next step

👉 [Evaluating traditional models: metrics, baselines, and explanations](./evaluate-ml.md)
