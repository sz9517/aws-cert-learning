---
sidebar_position: 4
title: AI agents and Bedrock AgentCore
---

# AI agents and Bedrock AgentCore: from answering questions to getting things done

> This article covers skills 3.1.6, 3.2.9, 3.2.11, and 3.3.8: when you need an **agent**, and when a fixed workflow is enough; what each part of **Bedrock AgentCore** is responsible for; how agents connect to **tools** and communicate with each other; where to keep the conversation and the progress of the work; and how to manage the **versions** of an agent and launch it safely.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **AI agent**: A program in which a model decides what to do next and which tool to call, until the task is done.
- **Tool**: A function that an agent can call, for example to look up an order or to send an email.
- **MCP (Model Context Protocol)**: The common standard for communication between agents and tools.
- **A2A (Agent-to-Agent)**: The common standard for communication between agents.
- **Session**: One continuous interaction with one user.
- **microVM**: A small virtual machine that starts quickly and is completely isolated from all others.
- **Idempotent**: Doing the same action twice gives the same result as doing it once.

</Vocab>

## Why do you need it? Look at three versions of a returns assistant

- **Version 1** has only a prompt. It can explain the return policy, but when a customer says "please return this for me", it cannot do anything.
- **Version 2** is a fixed workflow: look up the order, check the deadline, pay the refund. When a customer says "I want a different size, and by the way, where is my other order?", the workflow gets stuck.
- **Version 3** is an agent. It decides for itself which order to look up first and whether to ask the customer about the size, and then it calls the right tools.

Version 3 is the most flexible, and also the hardest to control. It might pay a refund twice, look up the order of another person, or go around in circles between two tools. So when you deploy an agent, it is not enough that it can do things. You also have to **limit it, record what it does, and be able to return to the previous version at any time**.

<Analogy title="🧑‍🔧 Analogy: hiring a capable assistant">

- **Model = the brain**: it understands the request and decides on the next step.
- **Tools = the hands**: without tools, the assistant can only talk.
- **Memory = the notebook**: what was discussed this time, and what this customer likes.
- **Policy = the work rules**: what the assistant may do alone, and what a manager has to sign.
- **Observability = the work log**: afterward, you can check what was done in each step.

</Analogy>

## Core 1: first decide whether you need an agent

| | **Fixed workflow** | **AI agent** |
| --- | --- | --- |
| Who decides on the next step | You define it in advance | The model decides on the spot |
| Good for | The steps are fixed and the results must be consistent, for example a nightly report | The steps differ from case to case, for example customer service, research, or debugging |
| Predictability and cost | High predictability, and the cost is fixed | Lower predictability, and every step calls the model |
| How to do it on AWS | Step Functions, where one of the steps can call Bedrock | An agent framework plus AgentCore |

When an exam question says "**the steps are known, and the process must be auditable**", choose Step Functions. Do not use an agent just to have one.

An agent is really a loop:

<div className="flow">
  <div className="flow-node">Read the goal and the history so far</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">The model decides on the next step</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Call a tool</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Write the result to the history, and then decide on the next step</div>
</div>

## Core 2: the parts of AgentCore

AgentCore works with any framework and any model, and you can use just some of its parts:

| Part | What problem it solves |
| --- | --- |
| **Runtime** | Where the agent runs. It is serverless, and every session has its own microVM |
| **Harness** | If you do not want to write the loop yourself, define an agent with `CreateHarness` and run it with `InvokeHarness`. Each run can also use a different model, prompt, or set of tools |
| **Gateway** | Turns existing APIs, Lambda functions, and MCP servers into tools that agents can use, all behind one entry point |
| **Identity** | Who may call the agent, and which identity the agent uses for external services such as Slack and GitHub |
| **Policy** | Checks at the Gateway whether **every single** tool call follows the rules |
| **Memory** | Remembers the current conversation, and the main points across many conversations |
| **Code Interpreter**, **Browser** | Run code and operate web pages in an isolated environment |
| **Observability** | Traces every step, and sends the data to CloudWatch |
| **Evaluations** | Scores how well the agent does its work |
| **Registry** | The catalog of agents and tools inside a company |

**Where should the agent run?**

| Option | Good for |
| --- | --- |
| **AgentCore Runtime** | Conversations must be isolated from each other, the agent may work for several hours without a break, and you do not want to manage servers |
| **AWS Lambda** | Simple agents that finish quickly, with no more than 30 minutes per run (older material often says 15) |
| **ECS or EKS** | The company already has a container platform and wants to manage everything the same way |

:::note[📌 Bedrock Agents in older material]
The **Amazon Bedrock Agents** that older material teaches are now called **Bedrock Agents Classic**. They were closed to new customers after an announcement on June 30, 2026. New projects use AgentCore together with a framework such as Strands Agents, LangGraph, or CrewAI. When a question mentions an "action group", it means the tool configuration of the old version.
:::

## Core 3: tools and communication protocols

| Protocol | Who talks to whom | Example |
| --- | --- | --- |
| **MCP** | Agent ↔ tool | A support agent calls "look up order" |
| **A2A** | Agent ↔ agent | A support agent hands a billing question to the billing agent of another team |

With **Gateway**, you do not have to rewrite old systems. You provide an OpenAPI specification or a Lambda function, and Gateway offers it as MCP tools. When there are dozens of tools, do not give all of them to the model. Use the semantic search of Gateway to pick only the few that are relevant. The answers are then more accurate, and you also save tokens.

When an agent chooses the wrong tool, the reason is usually that **the tool description is badly written**. A description must say clearly what the tool does, when to use it, when **not** to use it, and which format each parameter has.

**Tools that change data must be idempotent.** An agent may try again after a timeout. If "refund" runs twice, the customer gets the money twice. Let the tool accept a unique request ID. When it sees an ID for the second time, it returns the earlier result.

### How several agents share the work

| Pattern | How it works | Good for |
| --- | --- | --- |
| **Supervisor and specialists** | One agent hands out the work, and each specialist agent does its own part | The task covers several fields |
| **One after another** | Each agent passes its result to the next one | Research, writing, proofreading |
| **In parallel** | The agents work at the same time, and the results are combined at the end | Searching several sources at the same time |

Start with **one** agent. Split it up only when there are too many tools and their descriptions interfere with each other. The more agents there are, the higher the token cost and the latency, and the harder it is to debug.

## Core 4: where to keep the state

| State | Where to keep it | How long it stays |
| --- | --- | --- |
| Calculations in progress, temporary files | The memory and the disk of the Runtime session | By default, it is cleared after 15 minutes without activity, or after 8 hours in total |
| What was said in this conversation | The **short-term memory** of AgentCore Memory | For the number of days that you set |
| Preferences of the customer, main points from the past | The **long-term memory** of AgentCore Memory | Across many conversations |
| Business data such as orders and refunds | The original database, for example DynamoDB | According to the rules of the company |

Three things are important:

- **When a session ends, everything in it is gone by default.** Write conversations and business data to Memory or to a database. If files must stay, you can mount persistent storage into Runtime, for example Amazon EFS.
- **Long-term memory is created only when you set up a strategy**, for example to extract facts, to write summaries, or to record preferences. Without a strategy, there is only short-term memory.
- **Every user needs a separate session ID and a separate memory space.** Otherwise, users see content that belongs to someone else.

## Core 5: versions and launch

Every change in AgentCore Runtime automatically creates a **version that cannot be changed**. An endpoint decides which version is used:

| Endpoint | Points to | Used for |
| --- | --- | --- |
| **DEFAULT** | Always the **latest** version | Development and testing |
| `staging` and `prod`, which you create yourself | The version that you choose. It changes only when you update the endpoint | Tests before the release, production use |

So **do not call DEFAULT in production**: as soon as a colleague updates the agent, customers are using a version that has not been tested yet.

A safe way to launch:

<div className="flow">
  <div className="flow-node">Update the code, which creates a new version</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Run test questions and evaluations on the staging endpoint</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Point the prod endpoint to the new version only if it passes</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">If the metrics get worse, point it back to the old version</div>
</div>

The "version" of an agent is not only its code. It also includes the **prompts, the model, the list of tools, and the knowledge base**. When any of them changes, you have to test again. Define Runtime, Gateway, and Memory with AWS CDK or CloudFormation. Only then are all three environments the same.

## Hands-on: understand the agent loop with a little more than thirty lines of code

<Scenario title="Real scenario: “How does an agent know what to do next?”">

A new colleague thinks that agents are mysterious. You use a fake model to show how the loop, the limit for the amount, and the limit for the number of steps work.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources. For a real agent, you only have to replace `fake_model` with a call to Bedrock.

```python
orders = {'A1001': {'item': 'shoes', 'amount': 1800}}

def get_order(order_id):
    return orders[order_id]

def refund(order_id, amount):
    return f'refunded {amount}'

tools = {'get_order': get_order, 'refund': refund}

def fake_model(history):                      # fixed rules instead of a model: read the history, decide the next step
    kind, name, result = history[-1]
    if kind == 'user':
        return 'get_order', {'order_id': 'A1001'}
    if name == 'get_order':
        return 'refund', {'order_id': 'A1001', 'amount': result['amount']}
    return 'answer', 'Your refund is on its way.'

def run(limit, max_steps=5):
    history = [('user', None, 'I want to return order A1001.')]
    for step in range(1, max_steps + 1):
        name, args = fake_model(history)
        if name == 'answer':
            return print(step, 'answer:', args)
        if name == 'refund' and args['amount'] > limit:       # the code checks the rule, not the prompt
            return print(step, 'paused: refund of', args['amount'], 'needs approval')
        result = tools[name](**args)
        print(step, name, '->', result)
        history.append(('tool', name, result))                # the model sees this result in the next step
    print('stopped: too many steps')

for limit, max_steps in ((2000, 5), (1000, 5), (2000, 2)):
    print(f'--- limit {limit}, max steps {max_steps}')
    run(limit, max_steps)
```

**Expected result:**

```
--- limit 2000, max steps 5
1 get_order -> {'item': 'shoes', 'amount': 1800}
2 refund -> refunded 1800
3 answer: Your refund is on its way.
--- limit 1000, max steps 5
1 get_order -> {'item': 'shoes', 'amount': 1800}
2 paused: refund of 1800 needs approval
--- limit 2000, max steps 2
1 get_order -> {'item': 'shoes', 'amount': 1800}
2 refund -> refunded 1800
stopped: too many steps
```

Look at the third run: the refund **has already been paid**, but the agent stopped because it had no steps left, and it did not tell the customer. If you run it again now, the money is paid back twice. This is why tools must be idempotent, and why every step must be recorded.

:::warning[🚑 Common pitfalls]
- **Writing the limit for the amount into the prompt**. The fix: let AgentCore Policy or the tool itself check it.
- **Using the DEFAULT endpoint in production**. The fix: create a `prod` endpoint and keep it on a fixed version.
- **Keeping the state in the memory of the session**: it is gone after 15 minutes without activity. The fix: write it to Memory or to a database.
- **Setting no limits for steps, time, and cost**: the agent may keep trying again and again. The fix: set all three limits.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "Agents must be able to use existing REST APIs and Lambda functions, and nobody wants to rewrite them" → AgentCore Gateway.
- "Agents from different companies must work together" → A2A; "an agent uses standardized tools" → MCP.
- "In the next conversation, the agent must still remember the preferences of the user" → long-term memory in AgentCore Memory.
- "The environment of each user must be completely isolated, and the work may take several hours" → AgentCore Runtime.
- "A single refund above the limit must be blocked, no matter what the model says" → AgentCore Policy.
- "The new version of the agent has problems, and the service must recover immediately" → point the endpoint back to the previous version.
- "The steps are fixed, and every step must be auditable" → Step Functions, no agent needed.
:::

## One-minute summary

- **Do you need one?** Use Step Functions when the steps are fixed, and an agent only when the steps change.
- **AgentCore**: Runtime runs the agent, Gateway connects the tools, Policy enforces the rules, Memory remembers, and Observability shows what happened.
- **Protocols**: MCP connects tools, and A2A connects other agents.
- **Launch**: versions cannot be changed. The `prod` endpoint stays on a fixed version, moves on only after the tests pass, and can go back at any time.

<Refs>

- [What is Amazon Bedrock AgentCore?](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)
- [How AgentCore Runtime works](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-how-it-works.html)
- [Versions and endpoints in AgentCore Runtime](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html)
- [Memory strategies](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-strategies.html)

</Refs>

## Next step

👉 [MLOps workflows: Pipelines, Model Registry, and retraining](./mlops-pipelines.md)
