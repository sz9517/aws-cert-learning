---
sidebar_position: 2
title: Observability for generative AI and agents
---

# Observability for generative AI and agents: you can only fix what you can see

> This article covers skills 4.1.5, 4.1.6, 4.2.2, 4.2.3, and 4.2.8: which **metrics, logs, and traces** to look at after a language model or an agent has gone live; how to detect and automatically handle **truncated answers**, **failed tools**, and agents that **pass the work back and forth**; how to keep scoring the quality of the answers; and how to find the cause of latency, build good dashboards, and control the resources that agents use.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Observability**: The system leaves enough records that you can tell what is happening inside it, without guessing.
- **Trace**: All the steps that one request goes through, from beginning to end.
- **Span**: One step in a trace, with a start time, an end time, and a result.
- **Time to first token**: How long you wait after sending a question until you see the first word.
- **Throttling**: The requests are above the quota, and the service rejects them for the moment.
- **OpenTelemetry**: A format for records that many vendors share. The AWS version is called ADOT.

</Vocab>

## Why do you need it? Look at a support agent where everything "succeeds"

The monitoring screen is all green: the error rate is 0%, and the endpoint is healthy. But the head of customer service hears three kinds of complaints:

1. The answer stopped in the middle.
2. It took 40 seconds to get a response.
3. Two agents transferred the customer back and forth, and in the end nobody took care of the request.

None of the three **produced an error code**. For the system, a truncated answer is a normal end. A call that succeeds only after three retries is still a success in the end. And when two agents hand a customer to each other, every single handoff succeeds.

So when you monitor generative AI, you have to look one level deeper: **what happened in each step, and whether the final result is good**.

<Analogy title="📦 Analogy: finding out where your package is">

- **Metrics = the on-time rate of the whole company**: you know whether there is a problem today, but not which package has it.
- **Trace = the complete route of one package**: from pickup, through every transfer, to delivery.
- **Span = each stop on the route**: you see at once at which stop the package was stuck for two days.
- **Logs = the contents of the package and the notes on it**: they have the most detail, but also the most private information.

</Analogy>

## Core 1: four kinds of records, and each one answers one question

| Record | Which question it answers | How to get it on Bedrock |
| --- | --- | --- |
| **Metrics** | Is there a problem? How serious is it? | CloudWatch provides them automatically, no setup needed |
| **Model invocation logs** | What did the user ask, and what did the model answer? | **Turned off by default**. Once you turn them on, they are saved to CloudWatch Logs or S3 |
| **Traces** | Which step is slow, and which step went wrong? | AgentCore Observability, or add OpenTelemetry yourself |
| **API audit** | Who called or changed what, and when? | CloudTrail |

Model invocation logs contain the full questions and answers, so they very likely include personal data. Decide on three things before you turn them on: encryption with KMS, who can read them, and how long you keep them. A **data protection policy** in CloudWatch Logs can automatically mask content such as credit card numbers.

## Core 2: how to read the metrics of Bedrock

| Metric | What it tells you | What to do first when it gets worse |
| --- | --- | --- |
| **TimeToFirstToken** | How long it takes until the first word appears. It exists only for streaming | Shorten the input, and use prompt caching |
| **InvocationLatency** | The time from sending the request to **the last word** | Ask the model for shorter answers, or switch to a smaller model |
| **InvocationThrottles** | How many requests were throttled | Lower `max_tokens`, use cross-Region inference, or request a higher quota |
| **InvocationClientErrors** | Errors on the side of the caller | Check the permissions, the parameters, and the format of the request |
| **InvocationServerErrors** | Errors on the side of the service | Retry with backoff, and have a backup model ready |
| **InputTokenCount**, **OutputTokenCount** | The token usage, which is where the cost comes from | Find the feature whose usage has suddenly increased |
| **CacheReadInputTokenCount** | Tokens that are read from the prompt cache | A very low number means that the cache is not working |

If the user interface has to feel fast, look at **TimeToFirstToken**. If a program has to wait for the complete answer, look at **InvocationLatency**.

:::info[🔑 My usage is low, so why am I still throttled?]
At the moment a request **starts**, Bedrock reserves "input tokens + `max_tokens`" from your quota per minute. It does not wait until the answer is finished.

Suppose an answer usually has only 300 tokens, but `max_tokens` is set to 8,000. Then every request first takes 8,000 tokens of the quota. **Set `max_tokens` close to the length that you really need.** This reduces throttling and costs nothing.

For some models, each output token even counts 5 or 10 times toward the quota. You can find this on the model card. It affects only the quota. Your bill is still based on the real usage.
:::

## Core 3: see every step of an agent

The records of an agent have three levels:

<div className="flow">
  <div className="flow-node">Session: the whole conversation with one customer</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Trace: one question in this conversation, up to its answer</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Span: one call to a model or a tool</div>
</div>

**AgentCore Observability** sends its data to CloudWatch in the OpenTelemetry format. This is why you can observe agents that run somewhere else in the same way. There are three things to know:

- **Basic metrics are automatic**: the number of sessions and calls, latency, errors, and CPU and memory usage are there without any setup.
- **Token usage and the steps inside the agent come from OpenTelemetry**: you see each model call and tool call, and how many tokens they used, only after you add ADOT to the code of the agent. If you deploy with the AgentCore CLI, this is set up automatically.
- **Before you use it for the first time, enable CloudWatch Transaction Search.** Otherwise, you will not see any traces.

The **generative AI observability** page in CloudWatch has two ready-made dashboards: **Model Invocations** (usage, latency, and errors of all Bedrock models) and **AgentCore agents** (how each agent, tool, and memory performs).

## Core 4: four common failures of agents, and how to handle them automatically

| Failure | What you see in the records | How to handle it automatically |
| --- | --- | --- |
| **Truncated answer** | `stopReason` is `max_tokens` | Ask the model to continue where it stopped, or raise the limit |
| **Broken stream** | Part of the content arrived, but the final `messageStop` did not | Try again, and show the user a message on the screen |
| **Tool failure** | The same tool returns errors or times out several times in a row | Retry with longer and longer waiting times. If it still fails, stop using the tool for now and tell the model "this tool is not available at the moment" |
| **Coordination failure** | Two agents keep handing the task to each other, or the same step is repeated many times | Limit the number of steps and handoffs. Above the limit, transfer the case to a person |

You can turn all of these signals into alarms, and then connect automatic actions to them:

<div className="flow">
  <div className="flow-node">CloudWatch alarm: the error rate of a tool is above 20%</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">EventBridge receives the event</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Lambda turns this tool off, or points the endpoint back to the previous version</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">SNS notifies the people on duty</div>
</div>

`stopReason` is a signal that is both cheap and useful. When your code sees `max_tokens`, let it send a custom metric to CloudWatch. The next day, you know which feature often has truncated answers.

## Core 5: keep scoring the quality

A system can be fast and free of errors, and still give bad answers. You have to measure quality separately:

| What to monitor | What to use | How it works |
| --- | --- | --- |
| Whether an **agent** completes its task and chooses the right tools | Online evaluation in **AgentCore Evaluations** | It samples real traffic, and a judge model scores it continuously |
| Whether a **model or RAG** has become worse | **Bedrock evaluations** | Schedule them with EventBridge. Every week, score the same test questions again, or a sample from the week before |
| Why one conversation went wrong | On-demand evaluation in AgentCore Evaluations | You choose the trace of that conversation, and you get a score and a reason right away |
| Changes that you can see without any scoring | CloudWatch custom metrics | The share of users who click "not helpful", of answers that say "not found", and of answers that a guardrail blocks |

You cannot change the built-in evaluators. To apply your own criteria, create a **custom evaluator**: write a scoring prompt, or check the result with code in a Lambda function.

:::note[📌 Quality can drop even when the model stays the same]
Users start to ask about new topics, documents in the knowledge base become outdated, or an upstream API changes its format. All of these make the answers worse. So score your answers regularly, even in a month when you have not changed anything.
:::

## Core 6: which tool finds the cause when latency goes up

| Situation | What to use |
| --- | --- |
| The endpoint or the model is slower overall | **CloudWatch** metrics: first find out whether the model is slow, requests are waiting in a queue, or they are being throttled |
| One request to an agent is slow, and you do not know in which step | The trace in **AgentCore Observability** |
| A request passes through API Gateway, Lambda, DynamoDB, and Bedrock, and you do not know which service is slow | The service map in **AWS X-Ray** |
| You want to see the conversation that a user had at that time | Query the model invocation logs with **CloudWatch Logs Insights** |
| Someone changed a setting yesterday afternoon | **CloudTrail** |

Averages can be misleading. An average of 1 second may mean that 95% of the users wait 0.5 seconds, and 5% wait 10 seconds. For latency, look at **P95 or P99**.

## Core 7: who needs which dashboard

| Who looks at it | What they look at | What to build it with |
| --- | --- | --- |
| **People on duty** | Errors, latency, throttling, and alarms, updated every minute | CloudWatch dashboards |
| **ML team** | Drift, evaluation scores, and a comparison of all experiments | MLflow |
| **Managers** | Usage, cost, and satisfaction for each department, updated every day | Amazon Quick Sight |

When your agents are spread over several accounts, use **cross-account observability** in CloudWatch. It brings the data together in one monitoring account.

## Core 8: why agents use so many resources

At every step, an agent sends **the whole history so far** to the model again. When the number of steps doubles, the number of input tokens more than doubles:

| Number of steps | Input sent at each step | Total input |
| --- | --- | --- |
| 3 steps | 1,000, 2,000, 3,000 | 6,000 |
| 6 steps | 1,000 to 6,000 | 21,000 |
| 12 steps | 1,000 to 12,000 | 78,000 |

This is how you keep it under control:

- **Limit the number of steps**, and also limit how many tokens each session can use.
- **Summarize the older part of the history** instead of sending the full content every time.
- **Provide only the tools that are needed**: the description of each tool takes up input tokens.
- **Use a small model for simple steps**, for example for classification. Use a large model only for difficult reasoning.
- **For system prompts and tool descriptions that never change**, use prompt caching.
- **Watch out for idle sessions**: Runtime charges for the CPU and memory that a session uses. End the session yourself when the work is done, instead of waiting for the 15 minutes of idle time.

## Hands-on: find three failures in the traces

<Scenario title="Real scenario: three customers complain, but the monitoring is all green">

You have exported the traces of four requests. You want to write a few rules that will find the same problems automatically in the future.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources. Each record contains, in this order: which agent, what it did, the result, how many seconds it took, and how many tokens it used.

```python
from collections import Counter

traces = {
    'A normal   ': [('support', 'model', 'tool_use', 1.1, 900), ('support', 'get_order', 'ok', 0.3, 0),
                    ('support', 'model', 'end_turn', 1.6, 1300)],
    'B cut off  ': [('support', 'model', 'tool_use', 1.0, 900), ('support', 'get_order', 'ok', 0.3, 0),
                    ('support', 'model', 'max_tokens', 4.2, 1700)],
    'C slow tool': [('support', 'model', 'tool_use', 1.2, 900), ('support', 'get_order', 'timeout', 10.0, 0),
                    ('support', 'get_order', 'timeout', 10.0, 0), ('support', 'get_order', 'timeout', 10.0, 0),
                    ('support', 'model', 'end_turn', 1.5, 1400)],
    'D ping-pong': [('support', 'handoff', 'ok', 1.0, 1000), ('billing', 'handoff', 'ok', 1.1, 1400)] * 4,
}

def check(spans):
    failed = Counter(action for _, action, result, _, _ in spans if result in ('error', 'timeout'))
    if failed and max(failed.values()) >= 3:              # the same tool failed three times or more
        return 'tool failure: ' + failed.most_common(1)[0][0]
    if sum(action == 'handoff' for _, action, *_ in spans) > 3:   # too many handoffs
        return 'coordination: too many handoffs'
    if spans[-1][2] == 'max_tokens':                      # the length limit cut off the last step
        return 'answer was cut off'
    return 'ok'

for name, spans in traces.items():
    seconds, tokens = sum(s[3] for s in spans), sum(s[4] for s in spans)
    print(f'{name}  {len(spans)} steps  {seconds:5.1f} s  {tokens:5} tokens  {check(spans)}')
```

**Expected result:**

```
A normal     3 steps    3.0 s   2200 tokens  ok
B cut off    3 steps    5.5 s   2600 tokens  answer was cut off
C slow tool  5 steps   32.7 s   2300 tokens  tool failure: get_order
D ping-pong  8 steps    8.4 s   9600 tokens  coordination: too many handoffs
```

B, C, and D did not produce an error code, but the record of each step makes the problem clear. D used more than four times as many tokens as the normal request. Unusual cost is often another sign of a coordination failure.

The second step needs two things: model invocation logs are already turned on, and each call carries the name of the feature in `requestMetadata`. Then you can use CloudWatch Logs Insights to find out which feature uses the most tokens:

```
fields requestMetadata.feature as feature, input.inputTokenCount as inTokens, output.outputTokenCount as outTokens
| stats count() as calls, sum(inTokens) as totalIn, sum(outTokens) as totalOut by feature
| sort totalIn desc
```

<Cost>

- **Cost**: CloudWatch Logs charges for the amount of data that you write and the amount of data that your queries scan. Model invocation logs contain the full content, so this can become expensive when there is a lot of traffic. You can save them to S3 instead.
- **Cleanup**: after the exercise, turn off model invocation logging in the settings of the Bedrock console, and delete the log group that you created.

</Cost>

:::warning[🚑 Common pitfalls]
- **Monitoring only the error rate**: truncated answers, retries, and agents that hand tasks back and forth do not produce errors. The fix: also monitor `stopReason`, the number of steps, and the number of handoffs.
- **Believing that model invocation logs exist by default**: you find out that there are no records only after something has gone wrong. The fix: turn them on before you go live, and take care of the personal data in them.
- **Setting `max_tokens` very high "just in case"**: this uses up the quota early and causes throttling. The fix: set it close to the length that you really need.
- **Looking only at the average latency**. The fix: look at P95 or P99.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "Find out how long each tool call took within one request to the agent" → the trace in AgentCore Observability.
- "Keep the complete input and output of every call to Bedrock" → model invocation logs.
- "Who deleted the knowledge base?" → CloudTrail.
- "It takes a long time until the first word appears in the chat window" → look at TimeToFirstToken, and use prompt caching or shorten the input.
- "Answers often end in the middle of a sentence" → `stopReason` is `max_tokens`, raise the limit.
- "Sample production traffic and score the agent continuously" → online evaluation in AgentCore Evaluations.
- "Find the bottleneck across several microservices" → AWS X-Ray.
:::

## One-minute summary

- **Four kinds of records**: metrics show whether there is a problem, traces show in which step, logs show the content, and CloudTrail shows who did it.
- **Agent failures**: truncated answers and coordination failures produce no error code, so watch `stopReason`, the number of steps, and the number of handoffs. Broken streams and tool failures leave traces: a missing `messageStop`, an error event in the stream, or a tool that keeps failing or timing out.
- **Quality**: online evaluation samples traffic continuously, and Bedrock evaluations repeat the test regularly.
- **Resources**: the more steps there are, the faster the tokens grow. Limit the steps, summarize the history, and use caching.

<Refs>

- [Generative AI observability in CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/GenAI-observability.html)
- [Amazon Bedrock runtime metrics](https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html)
- [Sessions, traces, and spans in AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-telemetry.html)
- [AgentCore Evaluations](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html)

</Refs>

## Next step

👉 [Cost and performance: instance types, purchasing options, and the cost of foundation models](./cost-performance.md)
