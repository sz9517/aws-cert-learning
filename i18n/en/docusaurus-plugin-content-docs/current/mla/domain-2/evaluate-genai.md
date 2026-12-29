---
sidebar_position: 6
title: "Evaluating generative AI: metrics, judge models, and RAG"
---

# Evaluating generative AI: metrics, judge models, human evaluation, and RAG

> This article covers skills 2.3.6 to 2.3.10. The same question can be answered correctly in many different words, so it is not enough to check whether two answers are identical. You will learn how **BLEU, ROUGE, and BERTScore** differ, how to **let another model be the judge**, when you really need **human evaluation**, and how to tell whether a RAG system "found the wrong information" or "wrote the wrong answer".

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Reference answer**: An ideal answer that was written in advance and is used for comparison.
- **Hallucination**: The model presents something that does not exist as if it were real.
- **Judge model (LLM-as-a-judge)**: Another language model scores the answers and explains the reasons.
- **Faithfulness**: Whether the answer stays within the reference material, or adds things of its own.
- **Robustness**: Whether the answers still hold up when a question has typing errors or is worded differently.
- **Golden dataset**: A fixed set of questions and reference answers. You test with it again after every change.

</Vocab>

## Why do you need it? Look at two answers

The reference answer is "Shoes that have not been worn can be returned within seven days."

- First answer: "You may send unworn footwear back for up to a week." The meaning is correct, but almost all the words are different.
- Second answer: "Shoes that have been worn can be returned within thirty days." The words are almost the same, but the content is completely wrong.

If you score by "how many words are the same", the second answer wins. This is exactly what makes generative AI hard to evaluate: **whether the words are similar and whether the meaning is right are two different things**.

<Analogy title="🎤 Analogy: how to score a speech contest">

- **BLEU, ROUGE = checking against the script**: they count how many words you got right. This is fast and objective, but you lose points when you improvise.
- **BERTScore = comparing the general meaning**: different wording is fine, and you get points when the meaning is close.
- **Judge model = asking a professional judge**: the judge can look at content, logic, and tone, but judges have their own preferences too.
- **Human evaluation = a vote by the audience in the room**: it is closest to how people really feel, and it also takes the most time and money.

</Analogy>

## Core 1: metrics that are calculated automatically

| Metric | How it is calculated | Good for | Limits |
| --- | --- | --- | --- |
| **BLEU** | How many of the word groups (n-grams) in the answer appear in the reference answer (focus on precision) | **Translation** | You lose points for different wording |
| **ROUGE** | How many of the word groups in the reference answer appear in the answer (focus on recall) | **Summaries** | It only checks whether the words overlap and does not understand the meaning |
| **BERTScore** | Turns the words into vectors with a language model, and then compares the meaning | Summaries and question answering where many wordings are possible | It does not notice errors in numbers and negations |
| **Semantic similarity** | Turns the whole text into an embedding, and calculates the cosine similarity | Comparing the meaning quickly | Same as above |
| **F1 (word level)** | The share of words that an answer gets right | Question answering with very short answers | Not suitable for long answers |
| **Perplexity** | How surprised the model is by the next word; the lower, the better | Comparing the language ability of models of the same kind | It does not say whether an answer is useful |

Besides quality, there are three more things to measure: **toxicity** (whether there is hurtful content), **robustness** (how far the score drops when the question contains typing errors), and **bias** (whether the answer is different when only the name or the gender changes).

## Core 2: the four types of evaluation in Bedrock

| Type | Who gives the score | When to choose it |
| --- | --- | --- |
| **Programmatic evaluation** | Fixed formulas that calculate accuracy, robustness, and toxicity. There are built-in prompt datasets, and you can also use your own | It must be fast, objective, and repeatable |
| **Judge model** | Another language model, which gives a score **and a reason**. There are built-in metrics, and you can also define your own | Open-ended answers, and there are too many of them to read |
| **Human evaluation** | Employees of the company, or experts in the field | Brand voice, professional correctness, the final check |
| **RAG evaluation** | A judge model, with two options: "retrieval only" and "retrieval plus generation" | Evaluating a knowledge base, or a RAG system that you built yourself |

These features can evaluate more than the models on Bedrock. The judge model and the RAG evaluation both accept **answers that you have prepared yourself**, so you can also compare models that run somewhere else.

The accuracy that is calculated automatically uses a different formula for each task: BERTScore for summaries, F1 for question answering, and classification accuracy for text classification.

## Core 3: what to watch out for with judge models

A judge model is fast and cheap, but it can be biased too:

| Common bias | What to do about it |
| --- | --- |
| It prefers **longer** answers | Write in the scoring criteria that "being concise is also a strength" |
| It prefers the answer that **comes first** | Swap the order of the two answers, and judge once in each order |
| It prefers the style of models from **its own family** | Use a model from a different company as the judge |
| Its standard goes up and down | Provide a clear scoring rubric with examples, and set a low temperature |

Before launch, one step is always necessary: **calibration**. First let people rate 50 to 100 questions, and then check how well the scores of the judge model agree with their opinion. If they are far apart, change the scoring criteria, and do not simply trust the judge model.

## Core 4: how to design a human evaluation

- **Make the scoring rubric specific**: "Good or bad" is not useful. Ask instead: "Does it answer the question?", "Does it contain wrong information?", and "Is the tone appropriate?" Give 1 to 5 points for each.
- **Comparing two answers** is usually more reliable than giving points: Simply ask, "Which one is better, A or B?"
- **Do not let the reviewers know which one is the new model**, and put the answers in random order as well.
- **Give the same question to two or three people**, and then calculate how much they agree. If their opinions are very different, the criteria are not clear.
- **Find the right people**: Medical content must be rated by medical staff. Ordinary users do not notice the errors.

After launch, answers with **low confidence or high risk** must go to people for review as well. Examples are very large refunds and content about health or the law. The reviewed answers are good material for the next round of fine-tuning and testing.

:::note[📌 Amazon Augmented AI (A2I) in older material]
Older material often uses A2I to build workflows for human review. It has been closed to new customers since an announcement on June 30, 2026. A new project can use "wait for a callback" in Step Functions: the workflow pauses until a reviewer clicks "approve" in your own system.
:::

## Core 5: look at RAG in two parts

When a RAG system gives a wrong answer, first ask: **did it fail to find the information, or did it find the information and still write the wrong answer?**

| Metric | What it measures | What a low score means | What to change first |
| --- | --- | --- | --- |
| **Context relevance** | Whether the retrieved passages are related to the question | The wrong information was found | Metadata filtering, hybrid search, reranking |
| **Context coverage** | Whether all the information that is needed was found; it can only be calculated with a reference answer | Not enough was found | Raise top-k, decompose the question, check whether the documents are complete |
| **Faithfulness** | Whether everything in the answer is based on the passages | The model makes things up | Write "if you cannot find it, say that you do not know" in the prompt, lower the temperature, add the contextual grounding check of a guardrail |
| **Correctness** | Whether the answer is right | Has to be read together with the three metrics above | See the explanation below |
| **Citation precision** | Whether the cited sources are right | The sources are cited wrongly | Chunk size, prompt |

These are the two combinations that exams test most often:

- **High retrieval scores, low faithfulness**: The right information was found, but the model writes things that are not in it. Change the prompt or the model, and leave the vector store alone.
- **High faithfulness, low correctness**: The model is honest, so the mistake is in the text it was given. Look at the retrieved passages first. If they are **the wrong passages or incomplete**, improve retrieval. If they are the right passages but their content is **wrong or out of date**, update the documents.

:::info[🔑 How to keep observing RAG after launch]
For every request, record **the question, the IDs and scores of the passages that were found, and the final answer**. Look at a few numbers every day: the share of answers that say "not found", the share of users who click "not helpful", and the average of the highest similarity. Then take a small sample and let a judge model score it. Tracing in MLflow can connect these steps, so that you see them together.
:::

## Core 6: test again after every change

In generative AI, the "code" consists of the prompt, the model version, the knowledge base, and the guardrail. If you change any one of them, the results may be different.

1. Prepare a **golden dataset** that contains common questions, difficult questions, and questions that **should not be answered**.
2. Save every version of a prompt with **Bedrock Prompt Management**, and always use one fixed version in production.
3. After every change, run the same test questions and compare with the previous version. If the scores get worse, do not launch it.
4. When users report errors, fix them and then add them to the golden dataset, so that they do not happen again.

Domain 3 explains how to put this workflow into CI/CD.

## Hands-on: see for yourself how ROUGE is fooled

<Scenario title="Real scenario: your manager says that a ROUGE of 0.83 is really high">

The summary feature has a great ROUGE score, but customers keep complaining that the content is wrong. You want to show what this metric cannot see.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources.

```python
import re
from collections import Counter

def grams(text, n):                       # cut the sentence into groups of n words
    words = re.findall(r'\w+', text.lower())
    return Counter(zip(*[words[i:] for i in range(n)]))

def rouge(ref, answer, n):                # the more word groups overlap, the higher the score (F1 of precision and recall)
    r, a = grams(ref, n), grams(answer, n)
    return 2 * sum((r & a).values()) / (sum(r.values()) + sum(a.values()))

ref = 'You can return the shoes within 7 days if they are unworn.'
answers = {
    'same meaning': 'Unworn footwear may be sent back for up to a week.',
    'wrong facts ': 'You can return the shoes within 30 days if they are worn.',
}
for name, text in answers.items():
    print(f'{name}  ROUGE-1 {rouge(ref, text, 1):.2f}   ROUGE-2 {rouge(ref, text, 2):.2f}')
```

**Expected result:**

```
same meaning  ROUGE-1 0.09   ROUGE-2 0.00
wrong facts   ROUGE-1 0.83   ROUGE-2 0.73
```

The answer with the right meaning gets only 0.09, but the answer that has both key facts wrong gets 0.83. Check important numbers and conditions separately with rules, or let a judge model compare the facts.

:::warning[🚑 Common pitfalls]
- **Looking at only one total score**: correctness, readability, and safety must be measured separately. The fix: set a threshold for each of them.
- **Trusting a judge model without calibration**. The fix: first compare it with human ratings.
- **Switching to a larger model as soon as RAG gives a wrong answer**: very often, the problem is retrieval. The fix: first look at context relevance.
- **Testing only with simple questions**. The fix: add difficult questions, questions with traps, and questions that should be refused.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "Compare the quality of translations, and reference translations are available" → BLEU; "compare how many of the key points the summaries cover" → ROUGE.
- "Answers with different wording but the same meaning should also get points" → BERTScore or semantic similarity.
- "Tens of thousands of open-ended answers must be scored quickly, with a reason for each score" → judge model.
- "Evaluate the brand voice or the medical correctness" → human evaluation.
- "The right passages are found, but the answer adds content that is not in the documents" → low faithfulness: change the prompt or add a grounding check.
- "The answers follow the documents exactly, but the content is out of date" → update the documents and sync again.
- "The model does not run on Bedrock, but the team wants to use Bedrock evaluations" → bring your own answers as data.
:::

## One-minute summary

- **Metrics**: BLEU is for translation, ROUGE is for summaries, and BERTScore is for meaning. None of them notices factual errors.
- **Judge models**: they are fast and can give reasons, but first compare them with people, and guard against their bias.
- **Human evaluation**: keep it for expert content, tone, and high risk.
- **RAG**: first check whether the right information was found, and then whether the model made something up.
- **Continuous testing**: every time you change a prompt or a model, test again with the same golden dataset.

<Refs>

- [Bedrock evaluations](https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html)
- [Using another model as a judge](https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html)
- [Tasks and metrics for automatic evaluation](https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks.html)
- [Metrics for RAG evaluation](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html)

</Refs>

## Next step

👉 Time to review: [Domain 2 flashcards with the core terms](./flashcards.md)
