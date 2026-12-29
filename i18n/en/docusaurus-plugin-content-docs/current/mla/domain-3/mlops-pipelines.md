---
sidebar_position: 5
title: "MLOps workflows: Pipelines, containers, and Model Registry"
---

# MLOps workflows: Pipelines, containers, Model Registry, and retraining

> This article covers skills 3.2.2, 3.2.3, 3.3.3, 3.3.5, and 3.3.6: how to connect "prepare the data, train, evaluate, register, deploy" into one **workflow that runs automatically**, how to prepare and maintain **containers**, how to manage versions and approvals with **Model Registry**, and when to **retrain**.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **MLOps**: Using the automation and version control of software development for machine learning.
- **Orchestration**: Putting several jobs into the right order, and handling failures and retries.
- **Pipeline**: A defined series of steps. The result of each step is passed on to the next one.
- **Model group**: All model versions for the same purpose, kept together in one group.
- **Lineage**: A record of which data, which code, and which job produced a model.
- **Amazon ECR**: The place where container images are stored.
- **Infrastructure as code (IaC)**: Describing in files which resources to create, for example with CloudFormation or AWS CDK.

</Vocab>

## Why do you need it? Look at a workflow that only Mei knows

Every month, Mei updates the demand forecasting model of her company by hand: she downloads the data, opens a notebook, runs 14 cells, uploads the model file to S3, and creates an endpoint in the console.

In the month when Mei was on vacation, nobody updated the model. When she came back, someone asked her which version was in production. She could not answer either, because all the files were called `model_final_v3_new.tar.gz`.

Automating the workflow does more than save time. It solves three problems: **the work is done the same way every time**, **you know which version is in production**, and **you can go back to the previous version when something goes wrong**.

<Analogy title="🏭 Analogy: from handmade cookies to a production line">

- **Pipeline = the production line**: mixing, baking, quality control, and packing. Every station always does the same job.
- **Condition step = the quality control station**: cookies that do not pass are removed and never reach the shops.
- **Container = a standardized oven**: the temperature is the same in every factory.
- **Model Registry = the batch record book**: for every batch, you can look up which ingredients were used and who approved the delivery.

</Analogy>

## Core 1: what to use for orchestration

| Tool | Strengths | When to choose it |
| --- | --- | --- |
| **SageMaker Pipelines** | Made for ML: it directly supports processing, training, tuning, and registering models. It records lineage automatically, and steps that have not changed can use the cache | Most of the workflow is inside SageMaker AI |
| **AWS Step Functions** | It connects more than two hundred AWS services, and supports human approval, error handling, and parallel steps | The workflow includes many services that have nothing to do with ML |
| **Amazon MWAA** (managed Apache Airflow) | It uses Python to define complex schedules and dependencies | The team already uses Airflow |
| **Amazon EventBridge** | It starts any of the tools above when an event arrives or at a set time | It is responsible for the **trigger**, not for the steps |

A typical workflow in SageMaker Pipelines:

<div className="flow">
  <div className="flow-node">Processing: clean and split the data</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Training or tuning</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Processing: evaluate with the test set</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Condition: does F1 reach 0.85?</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Register in Model Registry</div>
</div>

Common step types: **Processing** (processes data, evaluates), **Training**, **Tuning**, **Transform** (batch inference), **Condition** (decides which path to take), **Model** (creates or registers a model), **Lambda** (does one small thing), **Callback** (waits for an answer from an external system), **EMR** and **Athena** (large amounts of data), and **Fail** (stops when a condition is not met, and explains why).

If you already have a Python function, add the `@step` decorator, and it becomes a step in the pipeline. You do not have to rewrite it.

:::info[🔑 Caching and parameters]
- **Caching**: after you turn on caching for a step, it uses the result of the last run directly as long as its input and settings have not changed. If you change the evaluation code, you do not have to spend three hours on training again. The cache only compares the arguments of a step, such as an S3 path. It does not notice new data behind the same path, so put new data in a new path or let the cache expire sooner.
- **Parameters**: make the location of the data, the instance type, and the threshold into parameters. You can then use the same pipeline for development and for production.
:::

## Core 2: preparing and maintaining containers

In SageMaker AI, both training and inference run in containers. In most cases, the containers from AWS are enough. If you build your own, you have to follow a few conventions:

| | Training container | Inference container |
| --- | --- | --- |
| Where the data and the model are | The data is in `/opt/ml/input/data/<channel>`, and the model is written to `/opt/ml/model` | The model is in `/opt/ml/model` |
| How it communicates | It runs `train`, and exit code 0 means success | It listens on port **8080**, and answers `GET /ping` and `POST /invocations` |

These are the points about maintaining containers that exam questions often ask about:

- **Image scanning in Amazon ECR**: finds vulnerabilities in the packages. Enhanced scanning is done by Amazon Inspector, which scans again when a new vulnerability is published.
- **Tag immutability**: prevents anyone from overwriting an old image with the same tag. In production, use the **digest** to specify the version.
- **Lifecycle policies**: delete old images automatically, which saves storage costs.
- **Multi-stage builds**: keep the build tools out of the final image. The image is smaller, and it also starts faster.
- **Automatic builds with CodeBuild**: whenever the code changes, it builds the image and pushes it to ECR, and ECR then scans it. You have to turn on scanning at push first. By default, images are scanned only when you start a scan yourself.

## Core 3: managing versions with Model Registry

Every time the pipeline succeeds, it registers the model in a **model group**, where it becomes a new version. Every version comes with its evaluation scores, its training job, the location of its data, its container image, and its **approval status**.

| Status | Meaning |
| --- | --- |
| **PendingManualApproval** | Waiting for someone to review it |
| **Approved** | Can be deployed |
| **Rejected** | Not used |

**Every change of the status sends an EventBridge event.** This is why the most common design looks like this: a data scientist approves the version in Model Registry, EventBridge triggers CodePipeline, and this version is deployed to production automatically. People only make the decision, and nobody has to deploy anything by hand.

| | **Model Registry** | **MLflow** |
| --- | --- | --- |
| What it records | Model versions that are meant for production, their approval status, and their deployment | The parameters, the metrics, and the progress of every experiment |
| When to use it | After you have chosen a good model | While you are still trying things out |

You can connect the two: once **automatic registration** is turned on in MLflow on SageMaker AI, newly registered models are synced to Model Registry. This setting is off by default. You can also share a model that was trained in the development account with the production account.

When you need an audit, **ML Lineage Tracking** lets you trace everything back from the endpoint: which model version this endpoint uses, which job trained it, and which data the job used.

## Core 4: when to retrain

| Trigger | How to do it | Good for |
| --- | --- | --- |
| **Fixed schedule** | EventBridge Scheduler starts the pipeline every week | The data grows steadily, and you can predict how it changes |
| **New data** | The event for a new file in S3 starts the pipeline | The data arrives batch by batch |
| **Worse performance** | Monitoring finds drift, and a CloudWatch alarm starts the pipeline through EventBridge. The pipeline first checks that the data is not broken, and then trains | The changes are irregular, and you do not want to waste money on training |
| **Started by a person** | It starts only after someone has reviewed the case | Models with a high risk, or models that are regulated |

Retraining does not mean that the new model goes live automatically. It first has to pass two checks:

1. Compare it with the model in production on the **same, most recent test set**. It may replace the old model only if it is better.
2. Then use a shadow test or a canary deployment, and let it take over the traffic step by step.

Sometimes the correct answers are known only much later. For example, it takes a year to find out whether a loan is paid back. In such cases, you cannot wait until you see the accuracy go down. Monitor the **drift of the input data** instead.

## Core 5: how resources share information

An ML system is often split into several CloudFormation stacks: one for the network, one for the data, one for the training pipeline, and one for the endpoint. Later stacks need information from the earlier ones, such as subnet IDs or bucket names:

| Approach | How it works | Good for |
| --- | --- | --- |
| **Stack outputs and imports** (`Export`, `Fn::ImportValue`) | One stack exports a value, and another stack imports it | The same account and Region. A value that has been imported cannot be deleted or changed freely |
| **SSM Parameter Store** | You write a value to a parameter, and whoever needs it reads it | Stacks that should depend less on each other, or values that several tools use |
| **Nested stacks** | One parent stack manages several child stacks | Resources that are always deployed together |
| **CDK cross-stack references** | You pass objects directly in the code, and CDK creates the outputs and imports | Teams that use CDK |

The orchestration service should use these resources only after the deployment is complete. For example, write the name of the endpoint to Parameter Store, and let Step Functions read it when it runs. If you then replace the endpoint, you do not have to change the workflow.

## Hands-on: write the smallest possible server for an inference container

<Scenario title="Real scenario: the endpoint stays in Creating for a long time, and then changes to Failed">

A colleague has built an inference container. It works on the laptop, but in SageMaker AI it never starts. The log says that the health check failed. You first want to confirm on your own computer that the container follows the conventions.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources. Save the program below as `serve.py`:

```python
import json
from http.server import BaseHTTPRequestHandler, HTTPServer

class Handler(BaseHTTPRequestHandler):
    def reply(self, code, body=b''):
        self.send_response(code)
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):                                  # SageMaker AI calls /ping regularly; 200 means healthy
        self.reply(200 if self.path == '/ping' else 404)

    def do_POST(self):                                 # inference requests are sent to /invocations
        if self.path != '/invocations':
            return self.reply(404)
        rows = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        scores = [round(min(1, r['amount'] / 10000), 2) for r in rows]    # real project: call your loaded model
        self.reply(200, json.dumps(scores).encode())

HTTPServer(('', 8080), Handler).serve_forever()        # this must be 8080
```

Run `python3 serve.py`, and then open a second terminal to test it:

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8080/ping
curl -s -X POST http://localhost:8080/invocations -d '[{"amount": 2500}, {"amount": 9000}]'
```

**Expected result:**

```
200
[0.25, 0.9]
```

It is worth building a container only when both paths answer. The `Dockerfile` needs just a few lines:

```dockerfile
FROM public.ecr.aws/docker/library/python:3.13-slim
COPY serve.py /serve.py
ENTRYPOINT ["python3", "/serve.py"]
```

Common reasons for a failure: the server listens on a different port, it only listens on `127.0.0.1`, `/ping` does not answer until the model is loaded and this takes too long, or the image was built for a different CPU architecture than the instance has.

When you are done, press `Ctrl + C` in the terminal that runs the server to stop it.

:::warning[🚑 Common pitfalls]
- **A pipeline that only trains and has no condition**: a model that has become worse is registered as well. The fix: add a Condition step with a threshold.
- **Using the `latest` tag**: when you run the pipeline again, the environment has changed and nobody has noticed. The fix: use a fixed version or the digest.
- **Replacing the model in production right after retraining**. The fix: compare it with the model in production first, and then shift the traffic step by step.
- **Writing account IDs and bucket names directly into the code**. The fix: use parameters or Parameter Store.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "Orchestrate inside SageMaker AI, and record lineage automatically" → SageMaker Pipelines.
- "The workflow must connect many AWS services and wait for someone to approve" → Step Functions.
- "Existing Airflow DAGs must be moved to AWS" → Amazon MWAA.
- "Deploy automatically after a model is approved" → the status change in Model Registry, with EventBridge triggering CodePipeline.
- "The preprocessing has not changed, so do not run it again" → step caching in the pipeline.
- "The correct answers are only known after several months, but problems must still be found early" → monitor the drift of the input data, and then trigger retraining.
- "The endpoint cannot be created, because the container did not pass the health check" → check port 8080 and `/ping`.
:::

## One-minute summary

- **Orchestration**: use Pipelines for ML workflows, Step Functions across many services, and MWAA if you already have Airflow. Leave the trigger to EventBridge.
- **Containers**: use a ready-made one if you can. If you build your own, follow the conventions for the paths and for port 8080, and keep scanning for vulnerabilities.
- **Versions**: Model Registry manages the models that are meant for production, and an approval triggers the deployment.
- **Retraining**: a schedule, new data, or drift can trigger it. However, a new model must first beat the one in production before it replaces it.

<Refs>

- [Step types in SageMaker Pipelines](https://docs.aws.amazon.com/sagemaker/latest/dg/build-and-manage-steps-types.html)
- [SageMaker Model Registry](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html)
- [Conventions for inference containers](https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html)
- [Using SageMaker AI from Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/connect-sagemaker.html)

</Refs>

## Next step

👉 [CI/CD and deployment strategies](./cicd-deployment-strategies.md)
