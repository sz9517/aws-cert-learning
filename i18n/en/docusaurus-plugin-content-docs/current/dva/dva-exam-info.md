---
sidebar_position: 1
title: DVA Exam Info & Study Plan
---

# DVA Exam Info & Study Plan (DVA-C03)

The **AWS Certified Developer – Associate** validates your ability to develop, test, deploy, and debug cloud applications using AWS services. It is one of the most popular Associate certs after SAA, and the two overlap heavily — if you just passed or are studying for SAA, DVA is a natural next step.

<Scenario title="Who is this for">

**Developers** who write code and wire services together with the AWS SDKs; or people who already have the architecture concepts (e.g. passed SAA) and want to strengthen the "actually build the app, deploy it, and debug it" side. AWS suggests about one year of AWS development experience, but with an SAA foundation plus this site you can prepare from scratch.

</Scenario>

## Why prepare for C03 (not C02)

AWS updated the exam in 2026: **the last day to take DVA-C02 was 2026-11-30, and DVA-C03 went live on 2026-12-01.** Anyone who registers now takes C03, so this site targets C03 directly.

The biggest change in C03 is that **AI-assisted development is built in across all domains**: using AI tools (such as Kiro) to help generate and review code, automate testing and regression testing, support CI/CD with automated deployment approvals, analyze errors and suggest fixes, and recommend performance optimizations.

The exam guide has two more AI topics: integrating managed AI services into an application (skill 1.1.10), and **task 2.3**, which is new in C03 and covers the security risks of using and integrating AI services. The AI services in scope are Amazon Bedrock, Amazon Bedrock AgentCore, Amazon Quick, and Kiro. Kiro's predecessor is Amazon Q Developer, which you will still see in older material; it has taken no new sign-ups since 2026-05-15, and its IDE plugins and subscriptions end on 2027-04-30.

:::tip[💡 How this site handles it]
Core service knowledge (Lambda, API Gateway, DynamoDB, IAM, and so on) is stable between C02 and C03, so this site builds on that backbone and weaves in the C03 AI-assisted development focus within each domain.
:::

## Exam basics

| Item | Details |
| --- | --- |
| Exam code | DVA-C03 |
| Level | Associate |
| Questions | 65 (multiple choice + multiple response), of which 50 are scored and 15 are unscored |
| Time | 130 minutes |
| Passing score | 720 / 1000 (scaled) |
| Cost | 150 USD |
| Languages | Several, including Traditional Chinese; the UI can switch between languages |
| Delivery | Test center (Pearson VUE) or online proctored (OnVUE) |

## The four exam domains (weights)

| Domain | Weight | Focus (covered here) |
| --- | --- | --- |
| **1. Development with AWS Services** | 30% | Lambda, API Gateway, DynamoDB, S3/SDK, event-driven and decoupling, [AI-assisted code generation and calling Bedrock](./domain-1/ai-assisted-dev.md) (skills 1.1.9, 1.1.10) |
| **2. Security** | 26% | IAM, Cognito user/identity pools, KMS encryption, Secrets Manager/Parameter Store, signing requests, [AI service security](./domain-2/ai-security.md) (task 2.3, new in C03) |
| **3. Testing and Deployment** | 22% | CodePipeline/CodeBuild/CodeDeploy, CloudFormation/SAM/CDK, container deployment, deployment strategies, [AI-assisted testing and CI/CD](./domain-3/testing-ai-assisted.md) (skills 3.2.5, 3.3.9) |
| **4. Troubleshooting and Optimization** | 22% | CloudWatch, X-Ray tracing, retries and exponential backoff, performance optimization, [AI-assisted debugging and optimization](./domain-4/troubleshooting-ai-assisted.md) (skills 4.1.5, 4.3.6) |

:::info[🔍 How it differs from SAA]
**SAA asks "how do you design the architecture" (selection, high availability, cost); DVA asks "how do you build the app, deploy it, and debug it when it breaks".** For the same Lambda, SAA asks whether it fits an architecture, while DVA asks about concurrency, versions/aliases, environment variables, cold starts, and error retries — the **development details**.
:::

## Study map: how this site maps to DVA

1. Read the **four domain sections** article by article (focused on development detail and hands-on).
2. After each domain, do its **flashcards** and **practice questions**.
3. When done, take the **full mock exam** to check yourself, then go back and patch weak spots.
4. For services shared with SAA (IAM, S3, DynamoDB, Lambda), you can review the basics in the [SAA section](/saa/exam-info); here the focus is the **developer view** of those services.

:::warning[🚑 Exam codes change]
This page follows the C03 exam guide published by AWS: 50 of the 65 questions are scored and 15 are unscored; the four domains weigh 30%, 26%, 22%, and 22%; and the Security domain has a new task 2.3 (security risks of using and integrating AI services). Always confirm on the [official AWS Developer certification page](https://aws.amazon.com/certification/certified-developer-associate/) before registering.
:::

<Refs title="📚 Official docs & further reading">

- [AWS Certified Developer – Associate (official page)](https://aws.amazon.com/certification/certified-developer-associate/)
- [DVA-C03 exam guide (official)](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html)
- [AWS Certification overview](https://aws.amazon.com/certification/)

</Refs>
