---
sidebar_position: 2
title: "Deploying foundation models: Bedrock and SageMaker AI"
---

# Deploying foundation models: how to choose between Bedrock and SageMaker AI, and how to set them up

> This article covers skills 3.1.4, 3.1.5, 3.1.7, 3.2.4, and 3.2.5: which **deployment options** there are for foundation models, how the **four service tiers** of Bedrock differ, how to **import** a model that was trained outside AWS, **how much GPU memory** a model really needs, and how to put an endpoint into a **VPC**.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Weights**: The numbers that a model has learned. They mostly decide how large the model file is.
- **Open-weight model**: A model whose weights can be downloaded, such as Llama, Mistral, or Qwen.
- **Service tier**: The level of speed and price that you choose when you call Bedrock.
- **Provisioned Throughput**: You buy a fixed processing capacity for one model, and it is billed by the hour.
- **Inference profile**: A setting that spreads requests over several Regions. You can also use it to track costs separately.
- **Quantization**: Stores each number with fewer bits. The model becomes smaller and faster, but the accuracy may go down a little.
- **Interface endpoint**: Lets a VPC reach AWS services through private IP addresses, without going over the internet.

</Vocab>

## Why do you need it? Look at three bills for the same model

Three teams all use an open-weight model with 8 billion parameters:

- The first team has only a few hundred requests a day, but it runs the model on its own GPU endpoint. Every month, it pays a high fixed cost.
- The second team uses an API that is billed by the token. Its traffic is as high as several million tokens per minute, so it is often throttled.
- The third team has fine-tuned its model and wants to call it through the Bedrock API. It believes that the only way is to run its own endpoint.

The first team should switch to on-demand Bedrock. The second team should buy Provisioned Throughput or reserve capacity. The third team can **import its model into Bedrock**. The model is the same, but the **way it is deployed** makes a big difference to the cost and the maintenance work.

<Analogy title="🚌 Analogy: how to arrange transportation">

- **Bedrock on-demand = taking the bus**: you pay when you get on, and you do not have to look after the vehicle.
- **Provisioned Throughput = renting a whole bus**: you pay the same price whether it is full or not, but you are sure to get a seat.
- **SageMaker AI endpoint = buying your own car**: you can change everything about it, but fuel, maintenance, and parking are your job too.
- **Custom Model Import = handing your own car to a fleet company**: the car is yours, and the fleet company takes care of the maintenance.

</Analogy>

## Core 1: choose where to deploy

| Approach | Good for | What you have to manage |
| --- | --- | --- |
| **Bedrock on-demand** | The starting point in most cases. Models that Bedrock offers directly | Choosing a model, writing prompts |
| **Bedrock Marketplace** | Specialized models, for example for a certain language or industry. They are not serverless and must first be deployed to an endpoint | Choosing the type and number of instances, paying for the endpoint |
| **Bedrock custom models** | Models that you fine-tuned or distilled in Bedrock | Choosing between on-demand deployment and Provisioned Throughput |
| **Bedrock Custom Model Import** | **Open-weight** models that were fine-tuned somewhere else | Preparing the files in Hugging Face format |
| **SageMaker JumpStart** | Open-weight models, when you want to choose the hardware yourself and still deploy quickly | Instances, scaling, updates |
| **SageMaker AI endpoint with your own container** | Special architectures, or when you have to tune the inference engine | Everything |

Decide in this order. **Does Bedrock offer this model?** If so, start with on-demand. **Did you fine-tune the model yourself?** If the architecture is supported, import it into Bedrock. **Do you need specific hardware or a special architecture, or do you have to control every detail inside your own VPC?** Only then use SageMaker AI.

### Requirements for Custom Model Import

- The architecture must be on the list of supported ones, for example Llama, Mistral, Mixtral, Qwen, or GPT-OSS.
- The files must be in **Hugging Face format**, with the weights saved as `.safetensors`, and they must be in S3.
- After the import, you are billed for the time that the model is actually running, and you do not have to buy Provisioned Throughput. When there are no requests, it scales to 0. The first call after that has a cold start. Imported models also have a monthly storage fee that grows with the size of the model, so delete them when you no longer need them.
- It **does not support** embedding models, and you cannot use it with batch inference.
- It is available only in some Regions. Check the list before you choose a Region.

## Core 2: how to buy capacity in Bedrock

You can set a **service tier** for every call:

| Tier | What is special about it | Good for |
| --- | --- | --- |
| **Standard** | The default, billed by the token | Ordinary work |
| **Priority** | The fastest responses, with a higher unit price and no reservation | Customer-facing features that do not need reserved capacity all day |
| **Flex** | A lower unit price, but you may have to wait longer | Model evaluation, summaries, agents that run in the background |
| **Reserved** | Reserves a number of tokens per minute in advance, with a contract of 1 or 3 months. Anything above that automatically uses Standard | Critical systems that must not be interrupted |

There are three other options:

- **Batch inference**: Put the prompts into a JSONL file in S3. When the job is done, it writes the results back to S3. The unit price is lower than on-demand, so this suits large amounts of data when you do not need the results right away.
- **Provisioned Throughput**: Buy a fixed number of model units (MUs), without a commitment, or with a commitment of 1 month or 6 months. You are billed even if you do not use it, until you delete it. With a commitment, you cannot delete it before the term is over.
- **Cross-Region inference**: Use an inference profile to spread requests over several Regions. This makes throttling at peak times less likely, and there is no extra charge for routing.

:::info[🔑 For cross-Region inference, first check where the data may go]
- **Geographic profiles** (for example US, Europe, or Asia Pacific): requests are processed only within this geography. Choose this type when there are data residency requirements.
- **Global profiles**: requests may go to any commercial Region, and the price is about 10% lower.

If your organization restricts Regions with an SCP, you have to allow all destination Regions of a geographic profile. For a global profile, you have to allow the value `unspecified` in the `aws:RequestedRegion` condition. Otherwise, the calls are denied.
:::

## Core 3: how much GPU memory a model needs

When you choose an instance, **first check whether the model fits into the GPU memory, and only then look at the speed**. The estimate is simple:

> memory needed ≈ number of parameters × bytes per parameter × 1.2

The extra 20% is for the runtime and for the cache that holds the content of the conversation. If prompts are long, or if many requests are processed at the same time, leave more room.

| Precision | Per parameter | 8 billion parameters | 70 billion parameters |
| --- | --- | --- | --- |
| **16-bit** | 2 bytes | About 19 GB | About 168 GB |
| **8-bit** | 1 byte | About 10 GB | About 84 GB |
| **4-bit** | 0.5 bytes | About 5 GB | About 42 GB |

If the model does not fit, there are three ways to solve this:

1. **Quantization**: This is the cheapest way. First test whether the quality is still acceptable.
2. **Tensor parallelism**: Splits the model over several GPUs in the same machine.
3. **Switch to a smaller model**, or use distillation to make a small one.

When you deploy a language model on SageMaker AI, the inference engine also affects the speed. **Continuous batching** adds new requests to the running calculation as they arrive. They do not have to wait until the whole previous batch is done, so the GPU utilization is much higher. The containers that AWS offers for large model inference already have features like this built in.

## Core 4: put the endpoint into a VPC

By default, SageMaker AI containers download the model over a network that AWS manages. When the data is sensitive, you have to take care of both directions:

| Direction | What to do |
| --- | --- |
| **From the container to the outside** | Set `VpcConfig` when you create the model, with **private subnets** and a **security group**. To read files from S3, create a gateway endpoint for S3 in the VPC. To reach other AWS services, create interface endpoints |
| **From the application to the model** | Create an **interface endpoint** for `sagemaker.runtime`, so that programs in the VPC can call the model through private IP addresses |
| **No connections allowed at all** | Turn on **network isolation**. The container can then no longer connect to anything on its own, not even to S3. SageMaker AI downloads the model file outside the container first |

Choose subnets in at least two Availability Zones, and use at least two instances. Then the service is not interrupted when one of the Availability Zones fails.

The same idea applies to calls to Bedrock: create an interface endpoint for `bedrock-runtime`, and then use an endpoint policy to limit which models can be used.

## Core 5: deploy with code

Deploying a model on SageMaker AI basically takes three steps:

<div className="flow">
  <div className="flow-node">CreateModel: image, model file, role, VPC</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">CreateEndpointConfig: instance type, number of instances, variant weights</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">CreateEndpoint: starts everything</div>
</div>

To update the model, create a new model and a new endpoint configuration, and then call `UpdateEndpoint`. The name of the endpoint stays the same, so you do not have to change the application, and the service is not interrupted during the update. An endpoint with inference components needs one more step after it has started: create the inference components, which say how much GPU each model gets.

```python
import boto3
sm = boto3.client('sagemaker')

sm.create_model(
    ModelName='support-v2',
    ExecutionRoleArn='<ARN of the execution role>',
    PrimaryContainer={'Image': '<image of the inference container>', 'ModelDataUrl': 's3://<bucket>/model.tar.gz'},
    VpcConfig={'Subnets': ['<subnet A>', '<subnet B>'], 'SecurityGroupIds': ['<security group>']})

sm.create_endpoint_config(
    EndpointConfigName='support-v2',
    ProductionVariants=[{'VariantName': 'AllTraffic', 'ModelName': 'support-v2',
                         'InstanceType': 'ml.g5.xlarge', 'InitialInstanceCount': 2}])

sm.update_endpoint(EndpointName='support', EndpointConfigName='support-v2')   # the first time: create_endpoint
```

With the SageMaker Python SDK, `ModelBuilder` does these three steps for you and automatically chooses a suitable container. In Bedrock, there is nothing to deploy. You call the model directly:

```python
bedrock = boto3.client('bedrock-runtime')
resp = bedrock.converse(
    modelId='<model ID or inference profile ID>',
    messages=[{'role': 'user', 'content': [{'text': 'Explain the return policy in one sentence.'}]}],
    inferenceConfig={'maxTokens': 200, 'temperature': 0},
    serviceTier={'type': 'flex'})                       # cheaper, for work that can wait; the model must support it
print(resp['output']['message']['content'][0]['text'])
```

`Converse` uses the same format for every model that supports messages. When you switch models, you only change `modelId`. Models that you bring in with Custom Model Import and embedding models do not work with `Converse`. Call them with `InvokeModel`.

## Hands-on: estimate which machine a model needs

<Scenario title="Real scenario: the deployment fails, and the log only says “out of memory”">

A colleague put a model with 70 billion parameters on an instance with only one GPU. It spent twenty minutes starting up before it failed. You want to calculate the memory before you deploy.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources.

```python
gpus = {'1 x 24 GB': 24, '4 x 24 GB': 96, '8 x 24 GB': 192, '8 x 80 GB': 640}   # total GPU memory of common instances

for name, billions in (('8B', 8), ('70B', 70)):                                # 8 billion and 70 billion parameters
    for kind, size in (('16-bit', 2), ('8-bit', 1), ('4-bit', 0.5)):           # how many bytes each parameter takes
        need = billions * size * 1.2                  # 20% extra for the conversation content and the runtime
        fit = next(n for n, total in gpus.items() if total >= need)
        print(f'{name:>4} {kind:>6}  {need:6.1f} GB  ->  {fit}')
```

**Expected result:**

```
  8B 16-bit    19.2 GB  ->  1 x 24 GB
  8B  8-bit     9.6 GB  ->  1 x 24 GB
  8B  4-bit     4.8 GB  ->  1 x 24 GB
 70B 16-bit   168.0 GB  ->  8 x 24 GB
 70B  8-bit    84.0 GB  ->  4 x 24 GB
 70B  4-bit    42.0 GB  ->  4 x 24 GB
```

With 16 bits, the model with 70 billion parameters needs 8 GPUs. With 4 bits, two GPUs with 24 GB each are enough in theory. However, common instances have 1, 4, or 8 GPUs, so you choose 4. This is only a starting point, and you still have to run a load test before you go live.

:::warning[🚑 Common pitfalls]
- **Setting up your own GPU endpoint as soon as fine-tuning is done**. The fix: first check whether the architecture can be imported into Bedrock, which is much cheaper when there is little traffic.
- **Buying Provisioned Throughput and forgetting to delete it after the project ends**: you keep getting billed, and with a commitment you cannot delete it early. The fix: set up a budget alert, and check regularly.
- **Loading the model times out after the container moves into a private subnet**. The fix: check whether there is a gateway endpoint for S3, and check the route table and the security group.
- **Turning on network isolation although the code downloads packages when it starts**. The fix: put the packages into the image first.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "A Llama model was fine-tuned in SageMaker AI, and the team wants to use the Bedrock API without managing an endpoint" → Custom Model Import.
- "A large number of documents must be summarized, it is not urgent, and the cost must be as low as possible" → batch inference; "an API with immediate responses is needed, but waiting longer is acceptable" → Flex tier.
- "The service must not be interrupted, and the number of tokens per minute is very stable" → Reserved tier or Provisioned Throughput.
- "Requests are throttled at peak times, and the data must stay in Europe" → geographic inference profile for Europe.
- "The model does not fit into the GPU memory, and slightly lower quality is acceptable" → quantization.
- "The traffic must not go over the internet" → interface endpoint.
- "The container must not make any outbound connections" → network isolation.
:::

## One-minute summary

- **Where to deploy**: start with Bedrock on-demand. For open-weight models that you fine-tuned yourself, consider an import first. Use SageMaker AI only when you need full control.
- **How to buy**: Standard, Priority, Flex, and Reserved, plus batch inference, Provisioned Throughput, and cross-Region inference.
- **How large**: number of parameters × bytes × 1.2. If the model does not fit, quantize it or split it over several GPUs.
- **Network**: `VpcConfig` is for connections from the container to the outside, an interface endpoint is for connections from the application to the model, and network isolation cuts off everything.

<Refs>

- [Service tiers in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html)
- [Custom Model Import in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html)
- [Cross-Region inference](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html)
- [Batch inference in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html)
- [Give SageMaker AI endpoints access to a VPC](https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html)

</Refs>

## Next step

👉 [RAG and Bedrock knowledge bases](./rag-knowledge-bases.md)
