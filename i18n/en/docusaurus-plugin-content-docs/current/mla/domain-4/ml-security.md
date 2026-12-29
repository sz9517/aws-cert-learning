---
sidebar_position: 4
title: "Protecting ML resources: permissions, networks, encryption, and auditing"
---

# Protecting ML resources: permissions, networks, encryption, and auditing

> This article covers skills 4.3.2 to 4.3.7: who may access **training data, model files, and endpoints**; how to design **IAM roles** for users and applications; how to isolate resources with a **VPC**; how to encrypt; how to keep audit records with **CloudTrail and Config**; and how to find the cause step by step when you see "**Access Denied**".

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Least privilege**: Give only the permissions that the work needs, and not a single one more.
- **Execution role**: The IAM role that SageMaker AI uses when it runs your code.
- **Network isolation**: The container cannot connect to anything outside.
- **Management events and data events**: Two kinds of records in CloudTrail. Creating an endpoint is a management event. Calling an endpoint is a data event.
- **Data poisoning**: Someone mixes false data into the training data, so that the model learns the wrong things.
- **Model extraction**: Someone calls an endpoint a huge number of times, and uses the questions and answers to build a similar model.

</Vocab>

## Why do you need it? Look at the notebook of an intern

An intern practices in a company notebook. To make things easy, everyone shares the same execution role, and this role "can read and write all S3 buckets".

One day, the intern runs a piece of code from the internet. The code lists a whole bucket, including the salary data of customers. Nobody broke in, and nobody wanted to do any harm. **The permissions were simply too broad.**

This happens easily in ML projects. Data scientists need a lot of data, they need the freedom to install packages, and models also have to read production data. So you need controls in four places: **permissions, networks, encryption, and auditing**.

<Analogy title="🏨 Analogy: four security measures in a hotel">

- **IAM = the key card**: the cleaning staff can enter the rooms, but they cannot open the safes.
- **VPC = the wall and the gate**: people from outside cannot get in at all.
- **Encryption = the safe**: even if something is taken away, nobody can see the content without the key.
- **CloudTrail = the security camera**: normally nobody watches it, but after an incident it shows who did it.

</Analogy>

## Core 1: how to divide the permissions

First separate "people" from "jobs", and give each one its own role:

| Who | Permissions it needs | Permissions it should not have |
| --- | --- | --- |
| **Data scientists** | Start training, look at experiment results, read de-identified data | Change production endpoints |
| Execution role of a **training job** | Read the data prefix of **this project**, write to the output location of the model | Read the buckets of other projects |
| Execution role of an **endpoint** | Read **this one** model file, write logs | Read training data |
| **The application that calls the endpoint** | Only `sagemaker:InvokeEndpoint`, for the ARN of this endpoint | Any other SageMaker permission |
| **CI/CD pipeline** | Create and update endpoints | Read customer data |

Here is an example for the application. It is one statement for the `Statement` element of a policy, not a complete policy:

```json
{
  "Effect": "Allow",
  "Action": "sagemaker:InvokeEndpoint",
  "Resource": "arn:aws:sagemaker:ap-northeast-1:111122223333:endpoint/fraud-prod"
}
```

These advanced techniques are used often:

- **Restrict `iam:PassRole`**: people who can start a training job can also choose its execution role. Without a restriction, they can choose a role that has more permissions than they have. In effect, they give themselves more permissions.
- **Enforce rules with condition keys**: for example, `sagemaker:VpcSubnets` can require that training runs in the company VPC, and `sagemaker:VolumeKmsKey` can require a certain KMS key for the disk (instance types with built-in local SSDs cannot specify a key, so this rule blocks them too).
- **Control data down to columns and rows**: use **AWS Lake Formation**, so that the model of the marketing team cannot read the column with national ID numbers.
- **Control models, too**: you can add a resource policy to a model group in Model Registry to share it with the production account. The deployment pipeline then filters and uses only versions with the status `Approved`.

If you do not know which permissions a role needs, let it run in a test environment for a while. Then **IAM Access Analyzer** can **generate a policy** from the CloudTrail records. It also points out permissions that are never used. The generated policy does not cover data events or `iam:PassRole`, so you have to add permissions such as reading and writing S3 objects and invoking endpoints yourself.

:::note[📌 SageMaker Role Manager in older material]
Older material uses Role Manager to create roles for different jobs. It has been closed to new customers since an announcement on June 30, 2026. Today, you create IAM roles directly, together with permission sets in IAM Identity Center and with Access Analyzer.
:::

## Core 2: how tightly to close the network

| Resource | Setting | Effect |
| --- | --- | --- |
| **Studio domain** | Choose `VpcOnly` as the network access type | All traffic goes through your VPC, and nothing connects to the internet directly |
| **Notebook instance** | Turn off direct internet access (this can only be set at creation), and also root access | Users cannot download whatever they want, and they cannot change the system |
| **Training jobs and models** | Set `VpcConfig` with private subnets and security groups | They can reach databases inside the VPC |
| **The most sensitive models** | Turn on **network isolation** | The container cannot open outgoing connections, so data cannot be carried out |
| **Connections to AWS services** | Gateway endpoints for S3 and DynamoDB, interface endpoints for other services | The traffic does not go over the internet, and you do not need a NAT gateway |

After a change to `VpcOnly`, the most common problems are "**cannot connect to S3**" and "**cannot install packages**". The traffic now goes through your VPC, and the VPC has no way out. To solve this, create a Gateway endpoint for S3, and install packages from an internal source such as **CodeArtifact**.

A **security group** controls which connections can enter and leave a resource. An **endpoint policy** limits which buckets can be reached through the endpoint. To stop someone from copying data to a bucket in their own account, the endpoint policy must allow only the company's buckets, and the subnet must have no other way out, such as a NAT gateway.

## Core 3: encryption

| Where | How |
| --- | --- |
| **Data and model files in S3** | SSE-KMS with a key that you manage yourself |
| **Disks of training jobs and endpoints** | Set a KMS key for the disk. Instance types with built-in local SSDs, such as `ml.g5`, are an exception: the hardware encrypts the local disk, your key cannot be used for it, and a training job that specifies a key is rejected |
| **In transit** | Always use TLS for API calls |
| **Traffic between machines in distributed training** | Turn on inter-container traffic encryption. Training becomes slower, so use it only when a regulation requires it |

A **customer managed key** in KMS is a key that you manage yourself. The advantage: you decide who can decrypt, you can look up every use of the key, and you can disable it at any time. When a question says "the company must control the keys and be able to revoke access", this is the answer.

## Core 4: auditing and compliance

| Question | What to use |
| --- | --- |
| Who deleted the endpoint? Who changed the model? | **CloudTrail** management events. They are there by default, and you can look back 90 days |
| Who **called** the endpoint? | CloudTrail **data events**. You have to turn them on separately, and they cost extra |
| What content was sent with the call? | **Data capture** of the endpoint. CloudTrail does not record the content |
| Does any notebook have direct internet access? Are the endpoints encrypted? | **AWS Config** rules check this regularly. When something does not comply, they send a notification or stop the notebook automatically |
| Is there personal data in S3 that nobody has taken care of? | **Amazon Macie** |
| Is there suspicious activity in the account? | **Amazon GuardDuty** |
| How can you see all security problems in one place? | **AWS Security Hub** |

This pair is tested most often: **"Who did it?" is CloudTrail, and "Do the settings follow the rules?" is Config.**

To keep the records for more than 90 days, create a **trail** that saves them to S3, and turn on log file integrity validation.

## Core 5: risks that are specific to ML

| Risk | How it happens | How to prevent it |
| --- | --- | --- |
| **Data poisoning** | Someone is able to change the training data | Restrict write permissions, turn on S3 Versioning, and check the data distribution before training |
| **Malicious model files** | When you load a pickle file from the internet, the code inside it runs | Use the **safetensors** format instead, download only from sources that you trust, and turn on network isolation |
| **Model extraction** | Someone sends a huge number of requests to rebuild your model | Add authentication and rate limits in API Gateway, and do not return too many details |
| **Personal data leaks from the model** | The model has memorized content of the training data | Remove personal data before training |
| **Adversarial examples** | Someone changes the input on purpose to fool the model | Check the range of the inputs, and add human review for high-risk results |
| **Vulnerabilities in the container** | The packages are too old | **Amazon Inspector** scans the images in ECR |

:::info[🔑 Do not give outside users direct access to an endpoint]
Outside users should go through **API Gateway** (authentication and throttling) first. Then Lambda checks the input, and only after that does it call the endpoint. This way, users never get AWS credentials, and they do not find out the name and version of the model.
:::

## Core 6: what to check when you see Access Denied

Each access has to pass several checks, and **a single denial is enough to make it fail**. Go through them in this order:

<div className="flow">
  <div className="flow-node">1. Does the IAM policy of the execution role allow it?</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">2. Does the S3 bucket policy explicitly deny it?</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">3. Does the KMS key policy let this role decrypt?</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">4. Does the VPC endpoint policy block it?</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">5. Is there an SCP of the organization or a permissions boundary?</div>
</div>

These are the three most common cases:

- **The policy clearly allows S3, but access is still denied** → the file is encrypted with KMS, and the role does not have `kms:Decrypt`.
- **It works in your own account, but not in another account** → for cross-account access, **both sides** must allow it: the role policy in the other account, plus your bucket policy and key policy.
- **There is no error message, and the job waits until it times out** → this is usually not a permission problem. The problem is the **network**: check the security groups, the route tables, and whether a VPC endpoint is missing.

Two tools help you here. The error message in **CloudTrail** says which role was denied which action. Reading S3 objects is a data event, so it is recorded only if you have turned that on. **IAM Policy Simulator** lets you test the result of a policy without really running the action.

## Hands-on: check the security settings of three models

<Scenario title="Real scenario: the auditors are coming next week, and you have three models in production">

First you want to find the settings that do not meet the requirements, and put the most serious ones at the top.

</Scenario>

### 🛠️ Follow along once

The first step uses only built-in Python features. It does not use any AWS resources:

```python
models = {
    'fraud-v3': {'subnets': ['subnet-a', 'subnet-c'], 'isolation': True, 'kms': 'alias/ml-prod',
                 'policy': {'s3:GetObject': 'arn:aws:s3:::ml-prod/fraud/*'}, 'file': 'model.safetensors'},
    'recommend': {'subnets': ['subnet-a'], 'isolation': False, 'kms': None,
                  'policy': {'s3:GetObject': 'arn:aws:s3:::ml-prod/*'}, 'file': 'model.pkl'},
    'old-test': {'subnets': [], 'isolation': False, 'kms': None,
                 'policy': {'s3:*': '*', 'sagemaker:*': '*'}, 'file': 'model.pkl'},
}

def audit(m):
    if not m['subnets']:
        yield 'HIGH', 'not in your VPC'
    elif len(m['subnets']) < 2:
        yield 'LOW', 'only one subnet'
    for action, resource in m['policy'].items():
        if action.endswith('*') or resource == '*':              # a wildcard means that the permission is too broad
            yield 'HIGH', f'role allows {action} on {resource}'
    if not m['isolation']:
        yield 'MEDIUM', 'container can reach the network'
    if not m['kms']:
        yield 'MEDIUM', 'no customer managed key'
    if m['file'].endswith('.pkl'):                               # loading a pickle file runs the code inside it
        yield 'MEDIUM', 'pickle file: check where it came from'

for name, config in models.items():
    findings = sorted(audit(config), key=lambda f: ('HIGH', 'MEDIUM', 'LOW').index(f[0]))
    print(name, '->', 'pass' if not findings else f'{len(findings)} findings')
    for level, text in findings:
        print(f'   {level:6}  {text}')
```

**Expected result:**

```
fraud-v3 -> pass
recommend -> 4 findings
   MEDIUM  container can reach the network
   MEDIUM  no customer managed key
   MEDIUM  pickle file: check where it came from
   LOW     only one subnet
old-test -> 6 findings
   HIGH    not in your VPC
   HIGH    role allows s3:* on *
   HIGH    role allows sagemaker:* on *
   MEDIUM  container can reach the network
   MEDIUM  no customer managed key
   MEDIUM  pickle file: check where it came from
```

In the second step, look at the real settings with the AWS CLI. These commands only read. They do not change anything:

```bash
aws sagemaker describe-model --model-name <model-name> \
  --query '{VPC:VpcConfig, Isolation:EnableNetworkIsolation, Role:ExecutionRoleArn}'

aws cloudtrail lookup-events \
  --lookup-attributes AttributeKey=EventName,AttributeValue=DeleteEndpoint \
  --query 'Events[].[EventTime,Username]' --output table
```

The second command lists who has deleted endpoints in the last 90 days.

:::warning[🚑 Common pitfalls]
- **Letting everyone share one execution role**. The fix: use a separate role for each project and each kind of work.
- **Thinking that CloudTrail records every inference**: calling an endpoint is a data event, and data events are not recorded by default. The fix: turn on data events when you need them, and use data capture for the content.
- **Adding S3 permissions to a role, but forgetting KMS**. The fix: allow both.
- **Turning on `VpcOnly`, and only then noticing that nothing can be reached**. The fix: create the VPC endpoints that you need first.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "The training data must not travel over the internet" → private subnets plus a VPC endpoint for S3.
- "The container must not send any data to the outside" → network isolation.
- "Who updated the endpoint last month?" → CloudTrail.
- "Check regularly whether notebooks have direct internet access, and stop those that break the rule automatically" → AWS Config.
- "Reduce permissions based on what has really been used" → IAM Access Analyzer.
- "Different teams may see only different columns of the same table" → Lake Formation.
- "The traffic between nodes must be encrypted during distributed training" → inter-container traffic encryption.
- "The S3 permissions are correct, but reading an encrypted object still fails" → add `kms:Decrypt`, and check the key policy.
:::

## One-minute summary

- **Permissions**: separate people from jobs, give each role only the resources it needs, and restrict `iam:PassRole`.
- **Network**: use private subnets with VPC endpoints, and add network isolation for the most sensitive models.
- **Encryption**: use your own KMS keys for S3 and for disks, and TLS in transit.
- **Auditing**: CloudTrail shows who did it, Config shows the settings, and Macie finds personal data.
- **Troubleshooting**: if you get a denial message, go through the five checks. If there is no message, only a timeout, look at the network.

<Refs>

- [Logging SageMaker AI API calls with CloudTrail](https://docs.aws.amazon.com/sagemaker/latest/dg/logging-using-cloudtrail.html)
- [Run endpoints in a VPC](https://docs.aws.amazon.com/sagemaker/latest/dg/host-vpc.html)
- [Protect data at rest with encryption](https://docs.aws.amazon.com/sagemaker/latest/dg/encryption-at-rest.html)
- [Alternatives now that Role Manager is closed to new customers](https://docs.aws.amazon.com/sagemaker/latest/dg/role-manager-availability-change.html)

</Refs>

## Next step

👉 [Security for generative AI: credentials, guardrails, and secure CI/CD](./genai-security.md)
