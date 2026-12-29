---
sidebar_position: 1
title: "Choosing an approach: ready-made service, foundation model, or your own model"
---

# Choosing an approach: ready-made service, foundation model, or your own model

> This article covers task 2.1: when a new requirement comes in, first decide whether to use an **AWS AI service**, a **foundation model**, or a **pre-trained model**, or to **train your own from scratch**. Then choose a model by accuracy, interpretability, latency, and cost. Exam questions like to set traps here: many approaches would work, but only one meets the conditions in the question.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **AI service**: A feature that AWS has already trained. You only call an API to use it, for example to recognize images or to translate text.
- **Pre-trained model**: A model that someone else has trained on a large amount of data. You can use it as it is, or teach it more with your own data.
- **Transfer learning**: Starting from a pre-trained model and teaching it a new task with a small amount of data.
- **Interpretability**: Whether you can clearly explain why the model made a decision.
- **Latency**: How long it takes from sending a request to receiving the response.
- **Time to first token (TTFT)**: How long you wait before a language model starts to return its first word.
- **Context window**: How many tokens a language model can handle at once, including your prompt and its answer.

</Vocab>

## Why do you need it? Look at three teams that took the wrong path

- **The invoice team**: They spent three months collecting photos and training an image model, because they wanted to get the amounts out of invoices. In fact, Amazon Textract can do this today.
- **The support team**: They use the largest language model to decide which department an email goes to, and the monthly bill is shocking. For the same job, a small model is enough.
- **The loan team**: They use the deep learning model with the highest accuracy to review loans. The regulator asks for the reasons behind each rejection. They have no answer, and they have to redo everything.

Nothing is wrong with the technical work of these three teams. Their mistake is that they **did not ask the right questions before they started**.

<Analogy title="🚗 Analogy: how to get to your destination">

- **AI service = taking a taxi**: you only say where you want to go. You do not need to know how to drive, but you cannot change the route yourself.
- **Foundation model = hiring a driver who knows every road**: you can change the trip just by talking, and the more you use it, the higher the fare.
- **Pre-trained model plus your own data = renting a car and adding your own navigation system**: you save the time it takes to build a car, and it still fits your needs.
- **Training from scratch = building your own car**: everything is exactly as you want it, but you need parts, time, and skills.

None of these is the most advanced one. If you only want to go to the end of the street, a taxi is enough.

</Analogy>

## Core 1: start with the approach that takes the least effort

Ask the four questions below in order. The first one that you can answer with "yes" is your starting point:

| Order | Ask yourself | Approach | What you prepare | Trade-off |
| --- | --- | --- | --- | --- |
| 1 | Is this a standard need that many companies have? | **AI service** (Textract, Transcribe, and so on) | Only the API call | There is very little you can adjust |
| 2 | Does it have to understand or generate text or images? | **Foundation model on Bedrock** | A prompt, plus documents when needed | Billed by tokens, and the answer is not always the same |
| 3 | Is the task common, but your data special in its own way? | **Pre-trained model plus fine-tuning** (SageMaker JumpStart) | A few hundred to tens of thousands of examples | You have to set up the endpoint yourself |
| 4 | Does none of the above fit, or do you need full control? | **Train your own in SageMaker AI** | A large amount of data, time, and expertise | Highest cost for development and maintenance |

**Traditional tabular data is the exception.** When you predict returns from past orders, or failures from sensor data, it is best to go straight to option 4. These models are small and cheap to train, their latency is only a few milliseconds, and you already have the correct answers. A large language model is slow and expensive for this kind of prediction, and it is not more accurate either.

:::info[🔑 What SageMaker JumpStart offers]
JumpStart is the model catalog in SageMaker AI. It contains publicly available foundation models, pre-trained models for images and text, and **solution templates**. A solution template prepares the model, the code, and the resources for a common scenario in one step. After you deploy it, you replace the data with your own. Today the templates can only be opened from the older Studio Classic, which new users can no longer create, so new projects mainly use the model catalog. The difference from Bedrock is that the model is deployed to **your own endpoint**. You can choose the instance, and you also pay for the endpoint.
:::

## Core 2: a lookup table for AWS AI services

Exam questions describe a need and ask you to choose a service. First remember "what goes in and what comes out":

| Service | Input → output | Typical need |
| --- | --- | --- |
| **Amazon Textract** | Scanned documents → text, tables, form fields | Read invoices and application forms |
| **Amazon Rekognition** | Images, videos → objects, faces, text, inappropriate content | Review photos that users upload |
| **Amazon Comprehend** | Text → sentiment, names of people and places, language, personal data | Analyze the sentiment of reviews |
| **Amazon Comprehend Medical** | Medical text → drug names, diagnoses, dosages | Organize medical records |
| **Amazon Transcribe** | Speech → text | Create transcripts of support calls |
| **Amazon Polly** | Text → speech | Read articles aloud |
| **Amazon Translate** | Text → another language | Translate product descriptions |
| **Amazon Lex** | Speech or text → what the user wants (the intent) | A chatbot for booking a table or checking an account balance |
| **Amazon Personalize** | User behavior → a list of recommendations | "Recommended for you" |

**A common combination**: first turn support calls into text with Transcribe, then use Comprehend to find the sentiment, or let Bedrock write a summary.

:::note[📌 Services in older material that are now closed to new customers]
**Amazon Forecast** (demand forecasting), **Amazon Fraud Detector** (fraud detection), and **Amazon Kendra** (enterprise search) are now all closed to new customers. This is what to do instead: for demand forecasting, use SageMaker Canvas or the DeepAR algorithm. For fraud detection, train XGBoost yourself. For document search, use a Bedrock knowledge base. Three features of Comprehend are closed as well: topic modeling, event detection, and prompt safety classification. Its other features work as usual.
:::

## Core 3: accuracy is only one of the criteria for choosing a model

| Model | Interpretability | Amount of data needed | Cost of training and inference | Good for |
| --- | --- | --- | --- | --- |
| **Linear models, logistic regression** | Highest: the coefficients show the effect | Small | Lowest | Explaining the reason for every decision |
| **Single decision tree** | High: you can draw it as a flow chart | Small | Low | Rules that ordinary people must understand |
| **XGBoost, LightGBM** | Medium: SHAP can help to explain it | Medium | Low | First choice for most tabular data |
| **Deep learning** | Low | Large | High, usually needs a GPU | Images, audio, text |
| **Foundation models** | Lowest | You can start without training data | Billed by tokens or by endpoint | Understanding and generating content |

When a question says "**the reasons must be explained to customers or to the regulator**", first rule out deep learning and language models, even if their accuracy is a little higher.

**Look at performance, training time, and cost together.** Suppose model A has an F1 of 0.912 and trains in 20 minutes. Model B has an F1 of 0.915, needs 8 GPUs for 9 hours, and has to be retrained every day. Whether the extra 0.003 is worth it depends on how much revenue it brings. If the question only asks for "an F1 of at least 0.9", the answer is A.

## Core 4: choose a foundation model on Bedrock

Bedrock offers models from many companies. Do not start with "which one is the strongest". Filter them step by step with your conditions:

1. **Can it do the job?** Does it have to look at images? Does it support Traditional Chinese? If your documents are long, is the context window large enough? Does it have to call tools?
2. **Can you use it?** Is it available in your Region? Does the license allow commercial use? If you need fine-tuning later, does it support that?
3. **Is it good enough?** Test it with **your own data**, and do not look only at public leaderboards. Bedrock evaluations can compare different models with the same set of questions (see [Evaluating generative AI](./evaluate-genai.md)).
4. **Is it fast enough?** For a chat interface, look at the time to first token, and turn on streaming responses. For batch processing, you do not have to care about latency.
5. **How much does it cost?** Input and output have different prices, and output is usually much more expensive.

**The final rule: among the models that pass your thresholds for quality and latency, choose the cheapest one.** For simple classification, extraction, and rewriting, a small model is often enough. Only complex reasoning needs a large model.

When some requests are simple and others are difficult, you do not have to choose just one model. **Intelligent prompt routing** in Bedrock automatically chooses between two models of the same family, based on how difficult each request is. At the moment, it is optimized only for **English prompts**. For Chinese content, test the results yourself first, or route the requests with your own rules.

## Hands-on: calculate the monthly cost of three models and choose the cheapest one that qualifies

<Scenario title="Real scenario: your manager asks why you do not use the best model">

A feature that summarizes support conversations makes 1 million calls per month. You have tested three models, and you want to show with numbers which one to choose.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources. The prices, scores, and latencies are example numbers. For real use, replace them with the numbers from the pricing page and from your own tests.

```python
# price per million tokens (US dollars), evaluation score, and how many seconds 95% of the requests need at most
models = {
    'large':  {'in': 3.00, 'out': 15.00, 'score': 0.94, 'p95': 3.8},
    'medium': {'in': 0.80, 'out': 4.00,  'score': 0.91, 'p95': 1.6},
    'small':  {'in': 0.06, 'out': 0.24,  'score': 0.78, 'p95': 0.7},
}
calls, tokens_in, tokens_out = 1_000_000, 1_500, 300   # calls per month, input and output tokens per call
need = {'score': 0.90, 'p95': 2.0}                     # thresholds: a score of at least 0.90, done within 2 seconds

passed = []
for name, m in models.items():
    cost = calls * (tokens_in * m['in'] + tokens_out * m['out']) / 1_000_000
    ok = m['score'] >= need['score'] and m['p95'] <= need['p95']
    print(f"{name:7}${cost:>6,.0f} / month   score {m['score']}   p95 {m['p95']}s   {'OK' if ok else 'no'}")
    if ok:
        passed.append((cost, name))

print('choose:', min(passed)[1] if passed else 'none')
```

**Expected result:**

```
large  $ 9,000 / month   score 0.94   p95 3.8s   no
medium $ 2,400 / month   score 0.91   p95 1.6s   OK
small  $   162 / month   score 0.78   p95 0.7s   no
choose: medium
```

The strongest model fails because it is too slow, and the cheapest model fails because its score is too low. If all three fail, first improve the prompt or add RAG, and then consider fine-tuning a small model. Do not simply relax the thresholds.

:::warning[🚑 Common pitfalls]
- **Using a large language model for everything**: for predicting numbers and classifying tabular data, a small model is more accurate and also cheaper. The fix: first look at what the answer looks like: a category, a number, or a piece of text.
- **Comparing only the accuracy**: you miss phrases in the question such as "explain the reasons", "within 50 milliseconds", or "limited budget". The fix: first use these conditions to remove the options that do not qualify.
- **Trusting public leaderboards**: the tasks on a leaderboard are different from your work. The fix: test with your own data.
- **Forgetting that output costs more than input**: asking the model to "explain in detail" multiplies the cost. The fix: limit the length of the answer, and ask only for the fields you need.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "No ML experience, and fields must be extracted from scanned forms" → Textract.
- "Analyze customer sentiment in voice calls" → Transcribe plus Comprehend.
- "Every rejection must be explained to the regulator" → a linear model or a decision tree.
- "Tabular data with labels, and the model must be accurate and cheap" → XGBoost.
- "Generate summaries with the least development effort" → a foundation model on Bedrock.
- "Control the instances and use an open-source model" → SageMaker JumpStart.
- "Both simple and complex questions come in, and the cost must go down" → intelligent prompt routing.
:::

## One-minute summary

- **Order**: AI service, foundation model, pre-trained model plus fine-tuning, your own training. For predictions on tabular data, you can go straight to training your own model.
- **Conditions**: interpretability, latency, the amount of data, and cost are often more important than the highest accuracy.
- **Foundation models**: first check whether the model can do the job and whether you can use it, then test it with your own data, and finally choose the cheapest one that qualifies.

<Refs>

- [Foundation models in SageMaker JumpStart](https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models.html)
- [Supported foundation models in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html)
- [Intelligent prompt routing in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html)
- [Services and features that are closed to new customers](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html)

</Refs>

## Next step

👉 [Built-in algorithms, script mode, and combining models](./algorithms-script-mode.md)
