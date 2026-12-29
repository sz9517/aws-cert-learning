---
sidebar_position: 3
title: RAG and Bedrock knowledge bases
---

# RAG and Bedrock knowledge bases: from setup and retrieval to automatic updates

> This article covers skills 3.1.8, 3.2.7, 3.2.8, and 3.3.11. Domain 1 showed how to prepare documents, and Domain 2 showed how to judge whether retrieval is good. Here you **turn all of this into a system that people can really use**: how to choose between two types of knowledge bases, how to set up the vector index, which steps a retrieval pipeline has, and how to **update automatically** when documents change.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Data source**: The place where a knowledge base reads documents, for example an S3 prefix or a SharePoint site.
- **Sync (also called ingestion)**: Cuts new and changed documents into chunks, turns the chunks into vectors, and writes them to the index.
- **Vector index**: A data structure that lets a system find similar vectors very quickly.
- **HNSW**: The most widely used algorithm for vector indexes. It finds neighbors quickly through several layers of shortcuts.
- **Reranking**: Gives the passages from the search a new score, and puts the most relevant ones first.
- **Access control list (ACL)**: Records who may see which document.

</Vocab>

## Why do you need it? Look at an assistant that fails three months after launch

At launch, the internal assistant of a company gives very accurate answers. Three months later, the problems begin:

- The rules have changed, but it still gives the old answers, because **nobody remembered to sync again**.
- An intern asks about the salary structure, and it reads out a document that only managers may see, because **permissions are not checked during retrieval**.
- There are now ten times as many documents, and a search takes 3 seconds instead of 0.2 seconds, because **the index still has the settings from the first test**.

None of these three problems comes from the model. **The system was not deployed properly.**

<Analogy title="📖 Analogy: the daily work of a library">

- **Knowledge base = the library**: a managed knowledge base is like hiring a professional company to run the library. With a customer-managed one, you decide on the shelves and the classification system yourself.
- **Sync = new books go onto the shelves, and old books come off**: if nobody does this, readers never find the new books.
- **Reranking = a librarian makes the final selection for you**: the computer first finds thirty books. The librarian looks through them and recommends the three that fit best.
- **Document permissions = the restricted section**: the identity check happens while you look for the book. It is too late to say no after the reader has finished it.

</Analogy>

## Core 1: two types of Bedrock knowledge bases

| | **Managed Knowledge Base** | **Customer-managed knowledge base** |
| --- | --- | --- |
| Vector store | Managed by Bedrock, and you cannot see it | You choose it and pay for it, for example OpenSearch, S3 Vectors, or Aurora |
| Models for embedding and reranking | Provided by the service by default, but you can also choose them | You choose them |
| Parsing and chunking | Automatic, based on the file type, including scanned files, audio, and video | You choose the method and the size |
| Data sources | S3, SharePoint, Confluence, Google Drive, OneDrive, web crawler | Mainly S3 |
| Document-level permissions | Supported. Retrieval filters the results for each user | You have to build this yourself with metadata filters |
| Scheduled sync | You can set it to daily, weekly, or monthly | You trigger it yourself |
| Complex questions | Built-in agentic retrieval, which splits up the question automatically | You can turn on query decomposition |

**AWS recommends starting with a Managed Knowledge Base.** Choose a customer-managed one only in these cases:

- You already have PostgreSQL or OpenSearch, and you want to keep the vectors there and query everything the same way.
- You want to control every detail, such as the chunk size, the vector dimension, and the index parameters.
- You need the relationships in a graph (GraphRAG), or you want to connect to **structured data**, for example in Redshift, and generate SQL.

:::note[📌 Older material only has the second type]
When older material and older exam questions say "Bedrock knowledge base", they always mean the customer-managed type. If a question asks about the vector store, the chunking strategy, or HNSW parameters, it is about this type.
:::

## Core 2: settings for the vector index

When you manage the knowledge base yourself, pay attention to three things when you create the index:

1. The **dimension** must match the embedding model. You cannot change it after the index is created.
2. **How distance is calculated**: for text embeddings, this is usually cosine similarity.
3. **The index algorithm**: with a small amount of data, you can compare against every record. With a large amount, use HNSW.

HNSW has three common parameters. Exam questions only ask about the direction:

| Parameter | What happens when you raise it | What it costs you |
| --- | --- | --- |
| **m** (how many neighbors each point is connected to) | Results are more accurate | It uses more memory |
| **ef_construction** (how many candidates are checked while the index is built) | The index has a better quality | It takes longer to build |
| **ef_search** (how many candidates are checked for each query) | Results are more accurate | Queries are slower |

When search becomes slow, work in this order: **first use metadata filters to narrow down the search**, then consider quantization or fewer dimensions, and only then add nodes. When memory runs short, quantization helps the most.

## Core 3: the steps of one retrieval

<div className="flow">
  <div className="flow-node">Rewrite or split the question</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Filter by permissions and metadata</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Semantic or hybrid search, get 30 passages</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Rerank, keep 5 passages</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Generate the answer, with its sources</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Guardrail check</div>
</div>

`Retrieve` only gets the passages, and your own code takes care of the answer. The example below queries a **customer-managed** knowledge base and uses filtering, hybrid search, and reranking together:

```python
import boto3
client = boto3.client('bedrock-agent-runtime')

resp = client.retrieve(
    knowledgeBaseId='<knowledge base ID>',
    retrievalQuery={'text': 'How do I replace the battery of the A200?'},
    retrievalConfiguration={'vectorSearchConfiguration': {
        'numberOfResults': 30,                                             # get a few more at first
        'overrideSearchType': 'HYBRID',                                    # keywords + meaning; the store must support it
        'filter': {'equals': {'key': 'product', 'value': 'A200'}},         # only look at this product
        'rerankingConfiguration': {
            'type': 'BEDROCK_RERANKING_MODEL',
            'bedrockRerankingConfiguration': {
                'numberOfRerankedResults': 5,                              # keep five passages after reranking
                'modelConfiguration': {'modelArn': '<ARN of the reranking model>'}}}}})

for r in resp['retrievalResults']:
    print(round(r['score'], 2), r['content']['text'][:60])
```

A Managed Knowledge Base needs `managedSearchConfiguration` instead. You can still set filters and reranking, but Bedrock chooses the search strategy by itself.

| API | What it does | When to use it |
| --- | --- | --- |
| **Retrieve** | Returns only the passages and their scores | You want to write the prompt and choose the model yourself, or use the knowledge base as a tool for an agent |
| **RetrieveAndGenerate** | Retrieves passages and also generates an answer with its sources | You want to get it working as fast as possible. **It only works with a customer-managed knowledge base** |
| **AgenticRetrieveStream** | A model splits up the question and retrieves several times. It can search several knowledge bases | Complex questions |

:::info[🔑 Check permissions during retrieval]
Do not give all passages to the model and then ask it in the prompt to "keep confidential information secret". A prompt can be bypassed, and the model has already seen the content. The right way is to use the ACL or the metadata **during retrieval**, and to leave out the documents that the user is not allowed to see.
:::

## Core 4: update automatically when documents change

A sync is **incremental**: it only processes documents that were added, changed, or deleted. Documents that have not changed are not processed again. There are three ways to trigger it:

| Way | How to do it | Good for |
| --- | --- | --- |
| **Scheduled sync** | Set a Managed Knowledge Base to daily, weekly, or monthly. For a customer-managed one, use EventBridge Scheduler | The content is updated at fixed times |
| **Triggered by an event** | When there is a new file in S3, EventBridge triggers a Lambda function, which calls `StartIngestionJob` | Updates come at irregular times, and they should take effect quickly |
| **Direct ingestion** | Call `IngestKnowledgeBaseDocuments`, which only processes the documents that you name | Only one or two documents change, and they must be searchable right away |

Event triggers have a common problem: if you upload 500 files at once, you trigger 500 syncs. Send the events to **SQS** first, wait a few minutes, and then combine them into one sync. This is more stable, and it also saves money.

When you need more steps, connect them into one workflow with **Step Functions**:

<div className="flow">
  <div className="flow-node">Check the format and personal data</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Sync</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Evaluate the retrieval quality with test questions</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Switch the users over only if it passes</div>
</div>

**When you replace the embedding model**, you cannot change the existing index. First create a second knowledge base and process all documents again. When the evaluation is good enough, switch the application over, and delete the old knowledge base at the end. This is the RAG version of a **blue/green deployment**.

## Hands-on: find out which documents have to be processed again

<Scenario title="Real scenario: every night, all twenty thousand documents are turned into vectors again">

A colleague wrote the update program. It processes every document again each night, and the embedding model costs more and more. You want to explain how an incremental sync knows which documents have changed.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources. The sync of a Bedrock knowledge base is based on a similar idea, so you do not have to write this yourself. You need this code when you build your own RAG system.

```python
import hashlib

def digest(text):                                    # one changed character gives a completely different result
    return hashlib.sha256(text.encode()).hexdigest()

indexed = {                                          # digests of the content, saved during the last sync
    'old-campaign.md': digest('Anniversary sale until November 30'),
    'returns.md': digest('Return period: 7 days'),
    'shipping.md': digest('Free shipping from NT$500'),
}
current = {                                          # the documents that are in the data source now
    'returns.md': 'Return period: 14 days',
    'shipping.md': 'Free shipping from NT$500',
    'warranty.md': 'One-year warranty',
}
for name in sorted(indexed.keys() | current.keys()):
    if name not in current:
        action = 'delete its vectors'
    elif name not in indexed:
        action = 'embed (new)'
    elif digest(current[name]) != indexed[name]:
        action = 'embed again (changed)'
    else:
        action = 'skip'
    print(f'{name:16} {action}')
```

**Expected result:**

```
old-campaign.md  delete its vectors
returns.md       embed again (changed)
shipping.md      skip
warranty.md      embed (new)
```

**Deleting** is the step that is easiest to forget. If the campaign has ended but its vectors are still in the index, the assistant keeps telling customers about the old offer.

:::warning[🚑 Common pitfalls]
- **Only adding, never deleting**: old documents stay in the index. The fix: after you delete files from the data source, sync again as well.
- **Thinking that uploading a file is enough**: a new file in S3 does not mean that the knowledge base knows about it. The fix: set up a scheduled sync or an event trigger.
- **Protecting confidential information with a prompt**. The fix: filter during retrieval.
- **Giving all 50 retrieved passages to the model**: this is expensive, and the quality is not always better. The fix: keep only a few passages after reranking.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "The least operational overhead, and the data is in SharePoint and Google Drive" → Managed Knowledge Base.
- "Each department may only see its own documents" → document-level ACLs, or metadata filters.
- "Files must be searchable within a few minutes after the upload" → S3 event, EventBridge, and a Lambda function that calls `StartIngestionJob`.
- "The results contain the relevant passages, but they are far down the list" → reranking.
- "The team wants to control the prompt and the model, and only needs the passages" → `Retrieve`.
- "Improve the recall of the vector search, and slightly slower queries are acceptable" → raise `ef_search`.
- "Replace the embedding model without interrupting the service" → create a new knowledge base, evaluate it, and then switch over.
:::

## One-minute summary

- **Two types of knowledge bases**: start with the managed type. Manage it yourself only when you need full control, a graph, or structured data.
- **Index**: the dimension must match. Higher HNSW parameters are more accurate, but they are slower or use more memory.
- **Retrieval pipeline**: filter, search, rerank, generate the answer, guardrail.
- **Updates**: a sync is incremental. Trigger it with a schedule, an event, or direct ingestion, and do not forget to delete.

<Refs>

- [Bedrock Knowledge Bases](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)
- [Vector stores that you manage yourself](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html)
- [Query settings for knowledge bases](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html)
- [Connect structured data](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-structured.html)

</Refs>

## Next step

👉 [AI agents and Bedrock AgentCore](./agents-agentcore.md)
