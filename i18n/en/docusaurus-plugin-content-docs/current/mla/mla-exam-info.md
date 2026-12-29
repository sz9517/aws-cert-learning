---
sidebar_position: 1
title: MLA exam info and study plan
---

# MLA exam info and study plan (MLA-C02)

**AWS Certified Machine Learning Engineer – Associate** checks whether you can prepare data, develop models, deploy them, and keep them running reliably on AWS. The exam covers both traditional machine learning (such as predicting returns) and generative AI (such as answering questions about documents, and AI agents).

<Scenario title="Who this certification is for">

People who want to turn models into **systems that really run in production**: backend engineers, DevOps engineers, data engineers, or anyone who has passed [AIF](https://aws.amazon.com/certification/certified-ai-practitioner/) and wants to move toward hands-on work. AWS recommends one year of experience with services such as SageMaker AI and Bedrock, plus one year in a related role.

The exam does not ask you to derive mathematical formulas or to design a complete AI architecture from scratch. It asks how to prepare the data, which approach to choose, which type of endpoint to use, and where to look when something goes wrong.

</Scenario>

## Why prepare for C02 directly

AWS has published the exam guide for the new version, MLA-C02, and this site is written directly for the scope of C02. The timeline is as follows:

| Date | What happens |
| --- | --- |
| From September 29, 2026 | The C02 beta exam is open. The registration code is ME1-C02, and it is in English only |
| January 13, 2027 | Last day to take the old version, MLA-C01. Another place on the official page says that the English version ended on September 28, 2026, so check first if you want to take C01 in English |
| January 14, 2027 | The standard C02 exam opens (date announced on the AWS blog) |

The official certification page still lists the opening date of the standard C02 exam as "TBD", so check it again before you register.

### How C02 differs from the old version

**1. Generative AI is now part of every domain.** The four domains have not changed, but each of them has new skills about foundation models, RAG, and AI agents. Older material covers much less of this.

**2. Some older SageMaker AI features are no longer open to new customers.** Older material often tests the ones below. The C02 exam guide no longer names them, and the exam tests the concepts and other tools instead:

| Feature often seen in older material | What it does | What to do now |
| --- | --- | --- |
| **SageMaker Clarify** | Checks for bias and explains models | Calculate the bias metrics yourself and explain models with open-source SHAP; for foundation models, use Bedrock evaluations |
| **SageMaker Model Monitor** | Monitors data drift and model drift after launch | Open-source Evidently plus MLflow, or CloudWatch custom metrics |
| **SageMaker Ground Truth**, **A2I** | Labeling by people, review by people | Your own labeling tool or a vendor, with services such as Step Functions to connect the workflow |
| **SageMaker Debugger** | Checks for convergence problems during training | Look at the training metrics and loss curves, together with MLflow |

These features were closed to new customers after an announcement on June 30, 2026. Existing customers can keep using them. This site explains what they were made for, and the practice questions never treat them as the correct answer.

## Exam basics

| Item | Details |
| --- | --- |
| Exam code | MLA-C02 |
| Level | Associate |
| Questions | 65 (multiple choice and multiple response), of which 50 are scored and 15 are unscored |
| Passing score | 720 / 1000 (scaled score) |
| Time and cost | Not announced yet for the standard C02 exam; the old C01 takes 130 minutes and costs 150 USD |
| Languages | English, Japanese, Korean, Simplified Chinese. **Traditional Chinese is not listed at the moment** |
| Delivery | Test center (Pearson VUE) or online proctored |
| Valid for | 3 years |

:::warning[🚑 First decide which language you will take the exam in]
AWS does not list Traditional Chinese at the moment. The Chinese lessons on this site include the English terms, so learn the English words as you read. You can also switch languages in the top right corner and use the same content in English to practice English questions.
:::

## The four exam domains (weights)

| Domain | Weight | Focus |
| --- | --- | --- |
| **1. Data Preparation for ML and AI** | 28% | Collecting and storing data, transforming and masking it, feature engineering, data quality and bias, data for RAG and fine-tuning |
| **2. ML Model and Foundation Model (FM) Development** | 24% | Choosing an approach, built-in algorithms, training and tuning, customizing foundation models, evaluation |
| **3. Deployment and Orchestration of ML and AI Workflows** | 24% | Endpoint types, deploying foundation models, knowledge bases, AI agents, ML pipelines, CI/CD |
| **4. Operating, Monitoring, and Securing ML and AI Solutions** | 24% | Drift monitoring, observability for generative AI, cost, permissions and networking, guardrails |

:::info[🔍 How it differs from AIF and DVA]
**AIF** asks "what is this, and where does it fit?" **MLA** asks "how do you set this up, or fix it, in this situation?" **DVA** also calls Bedrock, but its focus is on writing applications. The focus of MLA is on the data, the models, and the whole workflow.
:::

## Study map

1. Start with [How ML and generative AI projects work](./domain-1/ml-workflow.md), and remember the whole workflow and the common terms.
2. Read the four domains in order. After each domain, do its flashcards and practice questions.
3. Finish with the full mock exam, then go back and work on your weak spots.
4. If shared services such as S3, Lambda, VPC, and IAM are still new to you, read the [SAA section](/saa/exam-info) first.

<Refs title="📚 Official docs & further reading">

- [AWS Certified Machine Learning Engineer – Associate (official certification page)](https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/)
- [MLA-C02 exam guide (official)](https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html)
- [Certification updates of September 2026 (AWS blog)](https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/)
- [Services and features that are closed to new customers](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html)

</Refs>
