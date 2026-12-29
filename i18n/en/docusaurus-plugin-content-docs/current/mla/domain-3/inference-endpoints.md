---
sidebar_position: 1
title: Inference options, endpoints, and auto scaling
---

# Inference options, endpoints, and auto scaling: put a model into production the right way

> This article covers skills 3.1.1, 3.1.2, 3.1.3, 3.2.1, 3.2.6, and 3.2.10: how to choose between the **four inference options** of SageMaker AI, when to use Lambda or ECS instead, how several models can **share one endpoint**, which metric auto scaling should look at, and what is different about GPU workloads.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Endpoint**: The address of a model that has gone live. An application sends data to it and gets predictions back.
- **Payload**: The data that is sent or received in one request.
- **Production variant**: A group of instances behind an endpoint, together with the model they run. One endpoint can have several variants.
- **Inference component**: Packs a model and the CPU, GPU, and memory it needs into one unit, which is then placed on an endpoint.
- **Auto scaling**: Adds or removes instances automatically, depending on the traffic.
- **Cold start**: After a long time without requests, the first request has to wait until the machine and the model are ready.

</Vocab>

## Why do you need it? Look at four bills

A team deploys all four of its models as real-time endpoints. A month later, it opens the bill:

- The model for internal reports is used only three times a day, but its instance runs 24 hours a day.
- The video analysis model needs 12 minutes for each request, and every request times out.
- Every night, 5 million records have to be scored. The team had to write code that sends them one by one, and in the morning the job is still not finished.
- Only the fraud detection at checkout really needs an immediate response.

These four needs match four different inference options. With the right choice, the first three do not need machines that run all day.

<Analogy title="🍜 Analogy: four ways to serve food">

- **Real-time inference = a cook who is always in the shop**: your order is cooked right away, but the cook is paid even when there are no customers.
- **Serverless inference = a cook who comes in only when there is an order**: this saves money, but the first customer has to wait until the cook arrives.
- **Asynchronous inference = a large catering order**: the shop takes the order, puts it in a queue, and tells you when you can pick it up.
- **Batch transform = a central kitchen that cooks in advance**: it cooks everything for the whole day in one go and then closes. There is no shop.

</Analogy>

## Core 1: the four inference options

| | **Real-time** | **Serverless** | **Asynchronous** | **Batch transform** |
| --- | --- | --- | --- | --- |
| Good for | Steady traffic, low latency | Traffic that comes and goes, and cold starts are acceptable | Large data, long processing | Processing a whole batch at once, no endpoint needed |
| Data per request | Up to 25 MB | Up to 4 MB | Up to 1 GB, stored in S3 | Data sets of several GB |
| Processing time | 60 seconds for normal responses, 8 minutes for streaming responses | 60 seconds | Up to 1 hour | Can run for several days |
| When there are no requests | The instances are still billed | Scales to 0, no charge | Can scale to 0 | Ends when the work is done |
| GPU | ✅ | ❌ | ✅ | ✅ |

Decide in this order:

1. **All the data is already there, and nobody needs an answer right away** → batch transform.
2. **Users are waiting, and one request takes more than 60 seconds or the data is very large** → asynchronous, and SNS sends a notification when it is done.
3. **Users are waiting, the traffic is low and irregular, and no GPU is needed** → serverless.
4. **All other cases that need a fast response** → real-time.

:::info[🔑 Where you cannot use serverless inference]
It does not support GPUs, VPC configuration, network isolation, multi-model endpoints, several variants, or inference pipelines, and it has at most 6 GB of memory. As soon as a question says "**must run inside a VPC**" or "**needs a GPU**", you can rule out serverless.

When traffic rises suddenly at fixed times, you can set up **Provisioned Concurrency** for a serverless endpoint. A few copies are then prepared in advance, which reduces cold starts. In return, you pay for the time that they are kept ready.
:::

:::note[📌 Numbers in older material]
Older material says that a real-time endpoint accepts at most 6 MB of data. The official documentation now says 25 MB. Exam questions usually only ask you to tell "small", "large", and "very large" apart, so you do not have to memorize the numbers.
:::

## Core 2: it does not have to be a SageMaker AI endpoint

A model is just a file, so it can also run in other places:

| Where it runs | When to choose it |
| --- | --- |
| **SageMaker AI endpoint** | You want built-in auto scaling, variants, shadow tests, and deployment guardrails, with the least maintenance |
| **AWS Lambda** | The model is very small, there are few requests, or inference is only one small step in a workflow |
| **Amazon ECS or EKS** | The company already manages all its services with containers and wants to operate everything the same way |
| **AWS Batch** | There are many compute jobs that can wait in a queue, and you want the instances to be chosen automatically |
| **Amazon EC2** | You need full control of the operating system and the drivers, and you are willing to maintain them yourself |

When a question says "**the least operational overhead**", choose a SageMaker AI endpoint. When it says "**the team already has Kubernetes and wants to manage everything the same way**", choose EKS.

## Core 3: how to host many models

| Approach | How it works | Good for |
| --- | --- | --- |
| **Multi-model endpoint** | Many models share the same container, and each one is loaded from S3 only when it is used | Hundreds of small models with **the same framework**, for example one for each store. Models that are rarely used have a cold start |
| **Inference component** | You set the CPU, GPU, and memory for each model, and each one **scales on its own** | A few large models that share expensive GPU instances; scaling to 0 is also supported |
| **Multi-container endpoint** | One endpoint holds up to 15 different containers, and each request says which one to use | Models that use **different frameworks** |
| **Inference pipeline** | The containers run one after another, and each one passes its output to the next | Preprocessing, prediction, and postprocessing that have to run as one chain |

The biggest advantage of an inference pipeline is that you deploy the preprocessing code from training together with the model. This avoids **training-serving skew**.

To add a model to a multi-model endpoint, you only upload a file to S3. You do not have to update the endpoint. However, when one model has very high traffic or very strict latency requirements, it should get its own endpoint.

## Core 4: which metric auto scaling should look at

Auto scaling uses **Application Auto Scaling**. First set the minimum and maximum number of instances, and then choose a metric as the target:

| Metric | Meaning | Good for |
| --- | --- | --- |
| **SageMakerVariantInvocationsPerInstance** | How many requests each instance handles **per minute** on average | Ordinary models, where every request takes about the same time |
| **Concurrent requests per model** | How many requests are being processed right now | **Language models**: some requests take much longer than others, so counting requests does not tell you the real load |
| **CPU or GPU utilization** | How busy the machine is | When compute is the bottleneck |
| **Custom metrics** | For example, the length of the queue of an asynchronous endpoint | Asynchronous inference |

**How do you calculate the target value?** Run a load test first. Find out how many requests per second one instance can handle while the latency is still acceptable, and then leave some room. Suppose one instance can handle at most 25 requests per second, and you keep 30% in reserve:

> 25 × 0.7 × 60 seconds = **1,050 per minute**

There are three ways to scale: **target tracking** (keeps the metric at a certain value, choose this one first), **step scaling** (the further the metric is above the limit, the more instances are added), and **scheduled scaling** (you already know that it gets busy at nine every morning, so you prepare in advance).

**Scale in (remove instances) slowly, and scale out (add instances) quickly.** If the cooldown is too short, instances are added and removed again and again. The cooldown for scaling in is usually a little longer, for example 5 minutes.

### Scaling for GPU workloads

Foundation models and image models are harder to scale. A new instance first has to **start, download a model of tens of gigabytes, and then load it into GPU memory**. This can take several minutes, so do the following:

1. **Use the number of concurrent requests as the metric**, not CPU utilization. When the GPU is very busy, the CPU may have almost nothing to do.
2. **Set the target a little lower**, so that new instances are added before the existing ones are at full load.
3. **Use scheduled scaling for peaks that you can predict**, so that the machines are ready in advance.
4. **Choose `LEAST_OUTSTANDING_REQUESTS` as the routing strategy**. It sends each new request to the instance that is least busy, instead of choosing one at random.
5. **Scale to 0 in quiet hours**: for endpoints that use inference components, you can set the minimum number of instances to 0. However, starting again from 0 takes several minutes, and requests fail during this time. You also have to set up step scaling and an alarm. This suits development environments, or internal tools that nobody uses after working hours.

## Core 5: on-demand or provisioned

| | On-demand | Provisioned |
| --- | --- | --- |
| Examples | Serverless inference, Bedrock on-demand | Instances of a real-time endpoint, Provisioned Concurrency, Bedrock Provisioned Throughput |
| Payment | You pay for what you use | You pay for what you keep ready |
| Good for | Low or irregular traffic, or when you are still testing | Steady traffic, latency must stay the same, requests must not be throttled |

Decide by the **utilization**: if a machine is busy for only one hour a day, on-demand is cheaper. If it is busy all day, provisioned is the better deal.

## Hands-on: calculate how much auto scaling can save

<Scenario title="Real scenario: the manager asks, “Why do we not just run 12 instances?”">

You have the traffic numbers of a whole day. First calculate the difference in cost between a fixed number of instances and auto scaling, and then decide how high the target value should be.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources. The unit price is only an example.

```python
import math
# 24 hours of one day, with the average number of requests per second for each hour
traffic = [2, 1, 1, 1, 2, 5, 20, 60, 120, 150, 140, 130, 160, 150, 140, 130, 120, 140, 180, 200, 150, 80, 30, 8]
per_instance = 25            # load test: one instance handles up to 25 requests per second with acceptable latency
target = per_instance * 0.7  # the target is 70%, so that new instances have time to start
price, low, high = 0.23, 1, 20

fixed = math.ceil(max(traffic) / target)
scaled = [min(high, max(low, math.ceil(t / target))) for t in traffic]
print('fixed fleet :', fixed, 'instances,', f'${fixed * 24 * price:.2f} per day')
print('auto scaling:', min(scaled), 'to', max(scaled), 'instances,', f'${sum(scaled) * price:.2f} per day')
print('target value for SageMakerVariantInvocationsPerInstance:', round(target * 60), 'per minute')
```

**Expected result:**

```
fixed fleet : 12 instances, $66.24 per day
auto scaling: 1 to 12 instances, $30.82 per day
target value for SageMakerVariantInvocationsPerInstance: 1050 per minute
```

Auto scaling costs less than half. Once you know the target value, you can apply it to an existing endpoint with two commands:

```bash
RESOURCE=endpoint/<endpoint-name>/variant/AllTraffic

# 1) tell Application Auto Scaling the range that it may use (for production, set min-capacity to at least 2)
aws application-autoscaling register-scalable-target --service-namespace sagemaker \
  --resource-id "$RESOURCE" --scalable-dimension sagemaker:variant:DesiredInstanceCount \
  --min-capacity 1 --max-capacity 20

# 2) keep 1,050 requests per minute per instance; wait 60 seconds when adding, 300 seconds when removing
aws application-autoscaling put-scaling-policy --service-namespace sagemaker \
  --policy-name keep-1050 --policy-type TargetTrackingScaling \
  --resource-id "$RESOURCE" --scalable-dimension sagemaker:variant:DesiredInstanceCount \
  --target-tracking-scaling-policy-configuration '{"TargetValue": 1050,
    "PredefinedMetricSpecification": {"PredefinedMetricType": "SageMakerVariantInvocationsPerInstance"},
    "ScaleOutCooldown": 60, "ScaleInCooldown": 300}'
```

<Cost>

The calculation costs nothing. If you really create an endpoint for a test, you are billed for its instances from the moment the endpoint becomes `InService` until you delete the endpoint. After the exercise, run `aws sagemaker delete-endpoint --endpoint-name <endpoint-name>`.

</Cost>

:::warning[🚑 Common pitfalls]
- **Keeping a real-time endpoint for a model that is used only a few times a day**. The fix: use serverless inference, or switch to batch transform.
- **Using a real-time endpoint although processing takes more than 60 seconds**. The fix: use asynchronous inference.
- **Scaling a language model on CPU utilization**: when the GPU is at full load, the CPU may be at only 20%. The fix: look at the number of concurrent requests.
- **Forgetting to delete the endpoint after an exercise**: this is the most common reason why a SageMaker AI bill suddenly jumps.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "An 800 MB video file takes 20 minutes to process, and the user must be notified when it is done" → asynchronous inference plus SNS.
- "A whole batch of data is processed every night, and no endpoint is needed" → batch transform.
- "Traffic is irregular, cold starts are acceptable, and the cost must be as low as possible" → serverless inference.
- "More than a thousand customers each have a small model with the same framework" → multi-model endpoint.
- "A few large models share GPUs, and each one scales on its own" → inference components.
- "Preprocessing must be exactly the same as in training, and it must be deployed together with the model" → inference pipeline.
- "The time per request varies a lot, and scaling on the number of requests is not accurate" → concurrent requests.
- "It gets busy at the same time every day" → scheduled scaling.
:::

## One-minute summary

- **Four options**: ask whether the response must be immediate, how large the data is, how long processing takes, and how steady the traffic is.
- **Several models**: use a multi-model endpoint for models with the same framework, inference components for large models that share GPUs, and an inference pipeline for steps that follow each other.
- **Scaling**: for ordinary models, look at the requests per instance. For language models, look at the concurrent requests. Scale out quickly, and scale in slowly.
- **On-demand or provisioned**: the utilization decides.

<Refs>

- [Inference options in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html)
- [Serverless inference](https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html)
- [Asynchronous inference](https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html)
- [Multi-model endpoints](https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html)
- [Scale an endpoint to zero instances](https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-zero-instances.html)

</Refs>

## Next step

👉 [Deploying foundation models: Bedrock and SageMaker AI](./fm-deployment.md)
