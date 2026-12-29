---
sidebar_position: 6
title: "Data for generative AI: embeddings, chunking, and fine-tuning data"
---

# Data for generative AI: embeddings, chunking, vector stores, and fine-tuning data

> This article covers the skills that are new in C02: 1.1.7, 1.2.5, 1.2.6, 1.2.7, 1.2.9, and 1.3.6. There are three main points: how **chunking** and **embeddings** make documents searchable, how to choose a **vector store**, and what kind of data you need for **fine-tuning** and **distillation**, including what to check before you send it off for training.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Token**: The smallest unit in which a language model reads and writes text. In English, one token is about 4 to 6 characters. In Chinese, a single character usually takes one token or more.
- **Embedding**: A long list of numbers that stands for a piece of text or an image. Content with a similar meaning gets similar numbers.
- **Dimension**: How many numbers are in this list, for example 1,024.
- **Chunking**: Cutting a long document into small pieces, and turning each piece into its own embedding.
- **Vector store**: Stores embeddings and can quickly find the ones that are "most similar".
- **Metadata**: Data that describes other data, such as the department, the date, or the version.
- **Distillation**: A large model acts as the teacher and teaches a small, cheap model to do the same thing.

</Vocab>

## Why do you need it? Look at a support bot that misses the question

A team puts a 300-page product manual into a RAG system. The result:

- Asked "how long is the warranty?", it answers with the old rules from last year.
- Asked "how do I replace the battery of the A200?", it finds a passage about the A100.
- Asked about a specification in a table, it says that it cannot find it.

Nothing is wrong with the AI model. The problem is the **data preparation**: the old documents have no date, the chunking cut the product name off the passages, and the tables became a pile of numbers without column names. The quality of a RAG system is mostly decided before a user asks the first question.

<Analogy title="📚 Analogy: making index cards for a library">

- **Chunking = deciding how much to write on one index card**: a whole book is too general, and a single word does not show the meaning.
- **Embedding = placing the cards by "meaning"**: all cards about returns are close together, so you can find them even if they use different words.
- **Metadata = the label in the top right corner of the card**: year, product model, department. Filter first, then search.
- **Vector store = the card cabinet**: some cabinets give you a card extremely fast, others are cheap but a little slower.

</Analogy>

## Core 1: before the text goes into the model

A language model does not read word by word. It first cuts the text into **tokens**. This affects two things:

- **Cost**: Both input and output are billed by the number of tokens.
- **Length limit**: There is a limit to how many tokens a model can look at once. The same is true for embedding models. Passages that are too long are rejected or cut off.

What matters when you prepare text:

1. **Remove content without meaning**: headers, footers, page numbers, HTML tags, repeated copyright notices.
2. **Keep the structure**: headings, lists, and the column names of tables are all clues. Do not press everything into one block of plain text.
3. **Do not clean too much**: traditional text analysis removes common words and turns words back into their base form. Modern embedding models understand full sentences, so doing this loses information instead.
4. **Add domain terms**: for abbreviations used inside the company, write the full name in the document, or add other words with the same meaning. This is **data augmentation** for a specific domain.

## Core 2: how to choose an embedding model

| What to look at | Why it matters |
| --- | --- |
| **Language** | For Chinese documents, choose a model that supports several languages, and test it with your own sentences |
| **Data type** | Text only, or search across text and images at the same time (multimodal embeddings) |
| **Dimension** | More dimensions are more precise, but storage and search both cost more. Titan Text Embeddings V2 lets you choose 1,024, 512, or 256 |
| **Maximum input length** | Decides how long a chunk can be at most |

Three rules that you must remember:

- **Use the same embedding model for documents and questions.** Numbers from different models cannot be compared with each other.
- **When you change the model or the dimension, create new embeddings for all documents.** It is not enough to process only the new ones.
- **The dimension of the vector index must match the model.** It cannot be changed after the index is created. If you choose the wrong one, you have to build the index again.

A few lines of code show what embeddings do:

```python
import boto3, json

bedrock = boto3.client('bedrock-runtime', region_name='us-east-1')

def embed(text):
    body = json.dumps({'inputText': text, 'dimensions': 256, 'normalize': True})
    resp = bedrock.invoke_model(modelId='amazon.titan-embed-text-v2:0', body=body)
    return json.loads(resp['body'].read())['embedding']

def similarity(a, b):  # the vectors are already normalized, so the dot product equals the cosine similarity
    return sum(x * y for x, y in zip(embed(a), embed(b)))

print(similarity('How do I return a product?', '退貨要怎麼辦理？'))      # high score: same meaning (Chinese for "How do I return an item?")
print(similarity('How do I return a product?', 'Our office is in Taipei.'))  # low score: not related
```

## Core 3: chunking and metadata

If the chunks are too large, several topics are mixed in one chunk, so search is not accurate and tokens are wasted. If they are too small, the meaning is incomplete. As an example, these are the options in Bedrock Knowledge Bases:

| Chunking strategy | How it cuts | Good for |
| --- | --- | --- |
| **Default** | About 300 tokens per chunk, and sentences are not cut apart | Ordinary documents, start here |
| **Fixed size** | You set the maximum size per chunk and the percentage of overlap | You want to control the size, and the content has a simple structure |
| **Hierarchical** | Cuts into large chunks (parents) and small chunks (children). Searches with the small chunks, returns the large ones | Contracts, manuals: search must be precise, and answers need the context |
| **Semantic** | Uses a model to decide where the meaning changes, and cuts there | Long texts that often switch topics. It uses a model, so it costs extra |
| **No chunking** | One file is one chunk | Files that are short to begin with, such as FAQs, or that you have already cut yourself |

**Overlap** lets two neighboring chunks share a short piece of text, so that an answer does not fall exactly on the place where the text is cut.

**Scanned files, tables, and images** need a different way of parsing. The default parser only handles text. If the content has many tables or charts, use Bedrock Data Automation or a foundation model for parsing. They keep the relationship between columns and values.

**Metadata** is the most effective cure for answers that miss the question. Add `product`, `version`, `department`, and `effective_date` to every document. When a search first filters by `product = A200`, it no longer finds passages about the A100. Metadata can also control access: search only the departments that the person who asks is allowed to see.

:::info[🔑 There are now two types of Bedrock knowledge bases]
- **Managed Knowledge Base**: Bedrock manages the embedding model, chunking, vector storage, and reranking. AWS recommends using this type first.
- **Customer-managed knowledge base**: You choose the vector store, parsing, and chunking yourself. Use it when you need full control.

Older material only mentions the second type. The chunking settings above also belong to the second type. Domain 3 explains the difference between the two in detail.
:::

## Core 4: how to choose a vector store

| Option | Good for | What to know |
| --- | --- | --- |
| **Amazon OpenSearch Service** (managed cluster or Serverless) | A large number of queries, low latency, matching keywords and meaning at the same time | It has the most complete features, and it also costs more |
| **Amazon S3 Vectors** | A very large number of vectors, but few queries | Lowest storage cost, queries take less than a second, no servers to prepare |
| **Aurora or RDS for PostgreSQL with pgvector** | You already use PostgreSQL, and want to query vectors together with order and member data | You can combine them in one query with SQL |
| **Amazon Neptune Analytics** | Answers need relationships across documents, such as the links between suppliers and parts (GraphRAG) | When Bedrock Knowledge Bases ingests the documents, a foundation model finds the entities and relationships automatically, so you do not prepare the graph data yourself |

Exam questions usually give you two conditions: **how often queries run** and **which systems are already there**. If there are few queries and the budget is small, choose S3 Vectors. If PostgreSQL is already there, choose pgvector. If there is high traffic and a need for hybrid search, choose OpenSearch.

**How to scale:**

- When the data grows, it is impossible to compare against all vectors every time. Approximate search such as **HNSW** compares only some of them and is much faster. In return, it sometimes misses one or two results, and it uses more memory.
- **Quantization** stores each number with fewer bits, for example as binary vectors, and greatly reduces the memory needed. Among the vector stores that Bedrock Knowledge Bases can use, only OpenSearch supports binary vectors.
- Fewer dimensions also help. When you go from 1,024 to 512 dimensions, storage is cut in half. The quality is usually only a little lower, but you have to test it yourself.

## Core 5: what data you need for fine-tuning and distillation

| Method | Data you need | Where it is used |
| --- | --- | --- |
| **Supervised fine-tuning** | **Pairs** of prompts and ideal answers, usually starting from a few hundred records | A fixed format, a fixed tone, or classification tasks |
| **Reinforcement fine-tuning** | Prompts, plus a **reward function** (Lambda) that gives scores | The correct answer is hard to write, but it is easy to judge what is good or bad |
| **Distillation** | Prompts are enough, because the **teacher model** writes the answers; you can also use existing invocation logs | Bringing a small model close to the quality of a large model, with lower cost and latency |
| **Continued pre-training** | A large amount of domain text **without labels**, such as internal technical documents | Making the model familiar with the terms of a specialist field |

Save the data as **JSON Lines**: one record per line, with the file extension `.jsonl`. Tasks with a single turn use a prompt and an answer:

```json
{"prompt": "Classify the ticket: my screen is cracked", "completion": "hardware"}
```

Conversational models use the same format as the Converse API:

```json
{"schemaVersion": "bedrock-conversation-2024", "system": [{"text": "You are a support agent for returns. Answer in no more than three sentences."}], "messages": [{"role": "user", "content": [{"text": "Can I return shoes?"}]}, {"role": "assistant", "content": [{"text": "Yes, please apply within seven days."}]}]}
```

(In the actual file, each record must be written on one line.)

**Quality is more important than quantity.** Five hundred records with consistent answers usually work better than ten thousand records that contradict each other. Keep part of the data as a validation set, and make sure that it does not repeat anything from the training set.

## Core 6: check the data before you send it off for training

Fine-tuning is billed by the number of tokens and the number of training epochs. If the data has errors, the money is wasted. Check at least six things before you send it:

1. **Format**: Every line is valid JSON, and the required fields are all there.
2. **Length**: Nothing is above the token limit of the model.
3. **Pairs**: The answer really answers its prompt. Nothing is empty, and the same question does not have two different answers.
4. **Duplicates**: The training set does not contain many duplicates, and the validation set does not contain data from the training set.
5. **Sensitive data**: For English data, you can find personal data with Comprehend. For Chinese data, use your own regular expressions or Guardrails, and test them first.
6. **Content safety**: Filter out content that is harmful or discriminatory, or that contains malicious instructions. Someone may put in bad data on purpose to influence the behavior of the model. This is called **data poisoning**.

At the end, let a person check a few dozen records at random, to confirm that the tone and the answers meet the standards of the company.

## Hands-on: write a checking program for fine-tuning data

<Scenario title="Real scenario: the fine-tuning job was in the queue for an hour, and then line 7 was missing a bracket">

The team has collected support questions and answers for fine-tuning. First, you write a small program that finds all the records with format errors, empty fields, personal data, duplicates, and contradictions.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources. First create a file that has problems on purpose:

```bash
cat > train.jsonl <<'EOT'
{"prompt": "How long do I have to return a product?", "completion": "You can return it within 7 days."}
{"prompt": "How long do I have to return a product?", "completion": "You can return it within 30 days."}
{"prompt": "Where is my order?", "completion": ""}
{"prompt": "Who handles refunds?", "completion": "Please write to amy@example.com."}
{"prompt": "Do you ship overseas?", "completion": "Yes, to 12 countries."}
{"prompt": "Do you ship overseas?", "completion": "Yes, to 12 countries."}
{"prompt": "Can I change the address?", "completion": "Yes, before it ships."
EOT
```

Then save the program below as `check.py`, and run `python3 check.py`:

```python
import json, re

EMAIL = re.compile(r'[\w.+-]+@[\w-]+\.[\w.]+')
seen, answers = set(), {}

for n, line in enumerate(open('train.jsonl', encoding='utf-8'), 1):
    try:
        row = json.loads(line)
        prompt, completion = row['prompt'].strip(), row['completion'].strip()
    except (ValueError, KeyError) as e:
        print(f'{n}: format error ({type(e).__name__})')
        continue
    if not prompt or not completion:
        print(f'{n}: the prompt or the answer is empty')
    if EMAIL.search(prompt + completion):
        print(f'{n}: contains an email')
    if (prompt, completion) in seen:
        print(f'{n}: exact duplicate of an earlier record')
    elif prompt in answers and answers[prompt] != completion:
        print(f'{n}: the same question has a different answer')
    seen.add((prompt, completion))
    answers.setdefault(prompt, completion)
```

**Expected result:**

```
2: the same question has a different answer
3: the prompt or the answer is empty
4: contains an email
6: exact duplicate of an earlier record
7: format error (JSONDecodeError)
```

In a real project, you can put this check into the data workflow. If it prints even one line, the fine-tuning job does not start.

:::warning[🚑 Common pitfalls]
- **Changing the embedding model but processing only the new documents**: old and new vectors cannot be compared, and the search results are strange. The fix: create all embeddings again.
- **Cutting all documents to the same size**. The fix: use one chunk per question for FAQs and hierarchical chunking for contracts, and then test with real questions.
- **Having no metadata**: old and new versions of the documents are mixed together. The fix: add at least the version, the date, and the scope.
- **Teaching knowledge that changes with fine-tuning**: when the rules change next month, you have to train again. The fix: use RAG for knowledge that changes, and use fine-tuning only for fixed behavior.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "Search must be precise, but answers need the full context" → hierarchical chunking.
- "Passages about the wrong product or from an old version are found" → add metadata and filter by it.
- "Many vectors, very few queries, lowest possible cost" → S3 Vectors.
- "Vectors must be queried together with existing PostgreSQL data" → pgvector.
- "Keyword search and semantic search are both needed, with a large number of queries" → OpenSearch Service.
- "A small, cheap model should come close to the quality of a large one, and only prompts are available" → distillation.
- "A large number of specialist documents without labels" → continued pre-training.
:::

## One-minute summary

- **Embeddings**: use the same model for documents and questions, and redo everything when you change the model.
- **Chunking**: start with the default, then adjust it to the type of document, and add metadata.
- **Vector stores**: look at how often queries run, at the latency, and at the systems you already have.
- **Training data**: fine-tuning needs pairs, distillation only needs prompts, and continued pre-training uses text without labels.
- **Checks**: format, length, pairs, duplicates, personal data, safety. Train only when all six have passed.

<Refs title="📚 Official docs & further reading">

- [Amazon Bedrock Knowledge Bases](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)
- [How content chunking works for knowledge bases](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html)
- [Vector stores that you manage yourself](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html)
- [Amazon S3 Vectors](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html)
- [Prepare your fine-tuning data](https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html)
- [Methods for customizing a model](https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html)

</Refs>

## Next step

👉 Time to review: [Domain 1 flashcards with the core terms](./flashcards.md)
