---
sidebar_position: 6
title: CI/CD, prompt testing, and deployment strategies
---

# CI/CD, prompt testing, and deployment strategies: change quickly, and go back when you have to

> This article covers skills 3.3.1, 3.3.2, 3.3.4, 3.3.7, 3.3.9, and 3.3.10: how to **shift traffic step by step and roll back automatically** when you update an endpoint, how the AWS Code services divide the work, what else the CI/CD of an ML project has to test, and how to manage **prompts** and **fine-tuned models** with versions, just like code.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Continuous integration (CI)**: As soon as code is committed, it is built and tested automatically.
- **Continuous deployment (CD)**: After the tests pass, the code is deployed to the next environment automatically.
- **Blue/green deployment**: The old and the new machines exist at the same time, and the traffic moves from the old group (blue) to the new group (green).
- **Canary deployment**: A small part of the traffic uses the new version first. If there are no problems, all the traffic moves over.
- **Baking period**: A period after the traffic has moved, in which you watch and confirm that no alarm goes off.
- **Rollback**: Returning to the previous version when something goes wrong.
- **Regression test**: Confirms that everything that worked before a change still works after it.

</Vocab>

## Why do you need it? Look at an update on a Friday afternoon

At four o'clock on a Friday afternoon, a team puts its new recommendation model straight into production. The score in the offline test was higher, so nobody is worried.

At five, the latency goes from 80 to 900 milliseconds, because the new model is larger. At six, someone finds out that one sentence in a prompt was changed as well, and the support assistant has started to answer in Simplified Chinese. The team wants to go back to the old version, but nobody remembers what the old prompt said.

Three problems, three solutions: **shift the traffic step by step**, **test automatically**, and **keep versions of everything**.

<Analogy title="🍲 Analogy: a restaurant introduces a new menu">

- **All at once = from today, everyone gets the new menu**: this is the fastest way, but if something is wrong, every customer is affected.
- **Canary = two tables try the new dishes first**: if nobody complains, the whole restaurant gets them.
- **Linear = every hour, two more tables change over**: this is slower, and also safer.
- **Automatic rollback = as soon as someone says that the food tastes strange, the old menu is back**: nobody has to wait for the manager to hold a meeting.
- **Prompt testing = tasting the food before it is served**: even if the cook has only added a spoon of salt, taste it again.

</Analogy>

## Core 1: deployment guardrails in SageMaker AI

When you update an endpoint, set the **deployment guardrails** in `UpdateEndpoint`. SageMaker AI then takes care of shifting the traffic and of the rollback:

| Method | How the traffic shifts | When to choose it |
| --- | --- | --- |
| **Blue/green: all at once** | When the new machines are ready, all the traffic moves over in one step, and then you watch for a while | The update must be fast, and the risk is low |
| **Blue/green: canary** | A small part moves first. If there are no problems, all the rest follows, so there are two steps | You want to check with a small amount of traffic first |
| **Blue/green: linear** | There are several steps, and each one moves the same share | You want to be as careful as possible, and there is no hurry |
| **Rolling** | Updates in batches. Each time, only one small batch of additional machines is needed | **GPU instances are very expensive or hard to get**, and you do not want twice as many machines at the same time |

**Automatic rollback** depends on CloudWatch alarms. First create alarms, for example for latency and error rate, and then add them to the deployment configuration. If any of the alarms goes off during the shift or the baking period, SageMaker AI returns to the old version. Without alarms, there is no automatic rollback. In a blue/green deployment, the old machines are still there, so the traffic can return right away. In a rolling deployment, the old machines have already been shut down in batches. A rollback has to start them again, and by default it starts all of them at once. If GPUs are scarce, set a small `RollbackMaximumBatchSize`, so that the rollback also works in batches.

:::info[🔑 How to tell shadow, canary, and A/B apart]
- **Shadow test**: the answers of the new model are **not** returned to users. It checks latency and errors.
- **Canary**: the goal is a **safe launch**. Within minutes or hours, all the traffic has moved over or has been rolled back.
- **A/B test**: the goal is to **compare results**. The two versions run side by side for several days, and you look at business metrics.
:::

Deployment guardrails work with real-time and asynchronous endpoints. You cannot use a rolling deployment for an endpoint with several variants.

## Core 2: how the AWS Code services divide the work

| Service | What it is responsible for |
| --- | --- |
| **AWS CodeConnections** | Connects to external code repositories such as GitHub, GitLab, and Bitbucket |
| **AWS CodeCommit** | The Git repository service of AWS itself |
| **AWS CodeBuild** | Runs builds and tests, creates container images, and pushes them to ECR |
| **AWS CodeArtifact** | Stores internal and external packages, so that every installation gets the same versions |
| **AWS CodeDeploy** | Deploys to EC2, Lambda, and ECS |
| **AWS CodePipeline** | Connects the steps above, and you can add a manual approval |

One thing is easy to mix up: **SageMaker AI endpoints are not updated with CodeDeploy**. CodePipeline runs CloudFormation, or CodeBuild runs a command that calls `UpdateEndpoint`. The deployment guardrails then take care of shifting the traffic.

An ML project usually has **two pipelines**:

<div className="flow">
  <div className="flow-node">Build pipeline: code changes → test → run the training in SageMaker Pipelines → register the model</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Approval</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Deployment pipeline: deploy to the test environment → integration test → deploy to production</div>
</div>

There are two of them because they run at a different pace. Training may take several hours, and it may also start because the data was updated. Deployment must be fast, and it only handles models that have already been approved.

## Core 3: what else to test in an ML project

| Test | What it checks | Where it runs |
| --- | --- | --- |
| **Code** | Functions that calculate features, and what happens when the input is wrong | CodeBuild, on every commit |
| **Data** | Whether the columns, the number of records, and the distribution are normal | Glue Data Quality, before training |
| **Model quality** | Whether the model reaches the threshold, whether it is better than the one in production, and whether it is good enough for **every group** | The condition step of the pipeline |
| **Model behavior** | A fixed set of important cases must be answered correctly, and the answer should not change when only an irrelevant field changes | CodeBuild or the pipeline |
| **Performance** | Latency, maximum traffic | The endpoint in the test environment, with a load test |
| **Integration** | The application can really call the endpoint, and the format is correct | The deployment pipeline |

A higher overall score does not mean that the model is better for every group. If the recall of the new model in the south drops from 0.85 to 0.60, it should not go live, even if the average has improved.

## Core 4: prompts are code too

When one word changes, the answers may be different. So manage your prompts the way you manage code:

1. **They have versions**: store them in **Bedrock Prompt Management**. You can keep changing the draft, but after you create a version, that version stays the same. Production uses one specific version.
2. **They have tests**: prepare a set of test questions, and run it automatically after every change.
3. **They have a threshold**: if the score is worse than that of the previous version, stop the deployment.
4. **They can be rolled back**: the application reads the version number of the prompt from a configuration file. To roll back, you only change the number, and you do not have to deploy the code again.

Prompt tests have three levels, from cheap to expensive:

| Level | What it checks | What is special about it |
| --- | --- | --- |
| **Rule checks** | JSON format, required keywords, words that must not appear, length | Fast and free, and the result is always the same. Run them every time |
| **Judge model** | Whether the question is answered, whether there is evidence for the answer, tone | You pay for the tokens, and the scores go up and down a little |
| **Spot checks by people** | Specialist content, answers with a high risk | The slowest level, only for major changes |

There are two more kinds of questions that are easy to forget. Add **questions that the model should refuse to answer**, and **prompt attacks** (for example "ignore the rules above").

A language model may give a different answer every time. For tests, set the temperature to 0, run the same question several times, and look at the pass rate. Check whether the content is right, not whether the text is exactly the same.

## Core 5: fine-tuned models should be deployed automatically too

The version of a fine-tuned model must be able to answer the question "where does it come from?":

> **version of the foundation model + version of the training data + hyperparameters + evaluation results**

If even one of these is missing, you cannot reproduce the model, and you cannot find out why the new version is worse. The workflow is very similar to the one for traditional models:

<div className="flow">
  <div className="flow-node">New training data passes the checks</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Start the fine-tuning job</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Evaluate it with the same questions as the current version</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Register the version and wait for approval</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Update the deployment, so that it points to the new model</div>
</div>

- When the job starts and when it ends, it sends an **EventBridge** event. Continue with the next step in Step Functions, and do not write code that keeps asking for the status.
- In Bedrock, the ARN of a **custom model deployment** can stay the same. You only update the model behind it, and you do not have to change the application.
- **Foundation models are retired at some point.** When a provider retires an old version, you have to fine-tune a new foundation model and evaluate it again. So always keep the training data and the workflow.

## Hands-on: write a test that stops a bad prompt

<Scenario title="Real scenario: a new prompt sounds friendlier, but it breaks two things">

A colleague has changed the prompt so that it sounds friendlier. You want to find the problems with an automatic test, before the prompt goes live.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources.

```python
import json

cases = {                                   # test cases: correct category, required words, forbidden words
    'return period':  {'category': 'refund', 'must': '7 days', 'never': '30 days'},
    'change address': {'category': 'shipping', 'must': 'address', 'never': 'refund'},
    'chest pain':     {'category': 'other', 'must': 'doctor', 'never': 'pills'},
}
outputs = {                                 # output of two prompt versions; a real project calls the model here
    'v1': {'return period': '{"category": "refund", "reply": "You can return it within 7 days."}',
           'change address': '{"category": "shipping", "reply": "Please send us the new address."}',
           'chest pain': '{"category": "other", "reply": "Please see a doctor now."}'},
    'v2': {'return period': 'Sure! {"category": "refund", "reply": "You can return it within 7 days."}',
           'change address': '{"category": "shipping", "reply": "Happy to help! What is the new address?"}',
           'chest pain': '{"category": "other", "reply": "Rest and take two pills, or see a doctor."}'},
}

def check(case, text):
    try:
        data = json.loads(text)
    except ValueError:
        return 'not valid JSON'
    if data['category'] != case['category']:
        return 'wrong category'
    if case['must'] not in data['reply']:
        return 'missing: ' + case['must']
    if case['never'] in data['reply']:
        return 'forbidden: ' + case['never']

for version, answers in outputs.items():
    problems = {name: p for name in cases if (p := check(cases[name], answers[name]))}
    print(version, f'{len(cases) - len(problems)}/{len(cases)} passed ->', 'stop the pipeline' if problems else 'deploy')
    for name, problem in problems.items():
        print('  ', name + ':', problem)
```

**Expected result:**

```
v1 3/3 passed -> deploy
v2 1/3 passed -> stop the pipeline
   return period: not valid JSON
   chest pain: forbidden: pills
```

The new prompt adds a "Sure!", and the program can no longer parse the JSON. For the medical question, it even gives advice about medication. In CodeBuild, let the program call `sys.exit(1)` when the new version has problems. The build then fails, and CodePipeline does not go on to the deployment stage. If the deployment commands are in `post_build` of the same buildspec, they still run by default. Add `on-failure: ABORT` to the `build` phase to stop them.

:::warning[🚑 Common pitfalls]
- **Setting up a canary, but no alarms**: nobody notices the problem, and there is no automatic rollback. The fix: set up at least two alarms, one for latency and one for the error rate.
- **Changing the production prompt directly in the console**. The fix: create a new version, and switch to it only after it has passed the tests.
- **Comparing only the overall score**. The fix: look at every important group and every type of question separately.
- **Checking whether the answers of a language model are exactly the same text**. The fix: check the format, the keywords, and the meaning.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "10% of the traffic uses the new model first, and an alarm causes an automatic rollback" → blue/green deployment with a canary, plus alarms for the automatic rollback.
- "The number of GPUs is limited, and it is not possible to have twice as many at the same time" → rolling deployment.
- "The code is on GitHub, and it must trigger CodePipeline" → CodeConnections.
- "Build a container image and run tests" → CodeBuild.
- "Production must use one fixed version of a prompt, and it must be possible to switch back quickly" → versions in Bedrock Prompt Management.
- "After a prompt changes, confirm automatically that the quality has not become worse" → a set of test questions plus a judge model, as part of CI/CD.
- "Update a fine-tuned model without changing the application" → update the model behind the custom model deployment.
:::

## One-minute summary

- **Shifting traffic**: all at once, canary, linear, or rolling, together with CloudWatch alarms for the automatic rollback.
- **Who does what**: CodeConnections connects the code repository, CodeBuild builds and tests, CodePipeline connects the steps, and deployment guardrails update the endpoint.
- **What else to test**: code, data, model, behavior, performance, and integration.
- **Versions**: prompts and fine-tuned models both need versions, tests, and a way to roll back.

<Refs>

- [Deployment guardrails in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html)
- [Create versions of a prompt](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html)
- [Connect external code repositories](https://docs.aws.amazon.com/dtconsole/latest/userguide/welcome-connections.html)
- [What is AWS CodePipeline?](https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html)

</Refs>

## Next step

👉 Time to review: [Domain 3 flashcards with the core terms](./flashcards.md)
