---
sidebar_position: 0.5
title: "Other Services on the Exam: AI, Monitoring, Deployment, Governance"
---

# Other Services on the Exam: AI, Monitoring, Deployment, Governance

> The lessons in the four domains covered the services that come up most. The official SAA-C03 scope also lists the ones below. The exam usually only asks you to **know what they are for and tell them apart**, and rarely asks about settings. Read this page once before you take the mock exams.

:::note[💬 How to read this page]
In each group, read the table first, then "How to tell them apart." When you meet a service name you do not recognize, come back here and look it up.
:::

## 🤖 Ready-made AI services: no model training needed

All of these work the same way: you hand over data and get a result back. First remember **what goes in and what comes out**:

| Service | What goes in → what comes out | Typical scenario |
| --- | --- | --- |
| **Rekognition** | Images, video → the objects, faces, text, or inappropriate content in them | Review the photos that users upload |
| **Textract** | Scanned documents → text, plus the **fields of tables and forms** | Pull data out of receipts and application forms |
| **Transcribe** | Speech → text | Turn support calls into transcripts |
| **Polly** | Text → speech | Let an app read articles aloud |
| **Translate** | Text in one language → another language | Translate product reviews |
| **Comprehend** | Text → sentiment, key phrases, names of people and places | Decide whether customer reviews are positive or negative |
| **Lex** | What a user says or types → its meaning, and a conversation that follows | Chatbots and automated phone services |
| **SageMaker AI** | Your own data → a model that **you train yourself** | None of the services above fit |

:::info[🔑 How to tell them apart]
- Recognize **what is in a picture** → Rekognition; read **the fields in a document** → Textract.
- A combination that comes up often: **Transcribe** turns support calls into text, then **Comprehend** analyzes the sentiment.
- The team has **no machine learning experience**, or wants the **least development work** → pick a ready-made service, not SageMaker AI.
:::

## 🔍 Monitoring and tracing: what is slow, what is broken

| Service | What it does | When to pick it |
| --- | --- | --- |
| **X-Ray** | Traces **one request** through every service and shows how long each part took | Microservices have become slow and you must find where |
| **Amazon Managed Service for Prometheus** | Managed Prometheus that collects container metrics | You already monitor Kubernetes with Prometheus |
| **Amazon Managed Grafana** | Managed Grafana that puts metrics from several sources on one **dashboard** | You want CloudWatch, Prometheus, and other sources on one screen |
| **AWS Health Dashboard** | Shows events and maintenance at **AWS itself**, and which of your resources are affected | You want a notice before hardware maintenance |

:::info[🔑 How to tell them apart]
- **Metrics, logs, alarms** → CloudWatch; **the path of one request** → X-Ray; **whether AWS has a problem** → Health Dashboard.
- The company **already uses** Prometheus or Grafana → pick the matching managed service.
:::

## 🚀 Deployment: getting applications online

| Service | What it does | When to pick it |
| --- | --- | --- |
| **CloudFormation** | Creates a whole set of resources from one template, the same in every environment | The same architecture must be deployed to several environments or Regions |
| **Service Catalog** | Administrators prepare **approved templates**, and everyone else can only create resources from that list | Teams create their own resources without breaking company rules |
| **Serverless Application Repository** | A catalog of ready-made serverless applications that you can deploy | You want to use a Lambda application that someone else has written |
| **Amplify** | Builds and launches **web and mobile apps** quickly | A front-end team does not want to build a back end |
| **Device Farm** | Tests an app on **real phones and browsers** | You must confirm that an app works on many phone models |
| **Proton** | Let platform teams offer deployment templates | **Shut down on October 7, 2026**. The official scope still lists it, so just recognize the name |

## 📋 Software licenses and compliance reports

| Service | What it does | When to pick it |
| --- | --- | --- |
| **License Manager** | Tracks how many **software licenses** you use, such as Windows Server and Oracle | Avoid using more licenses than you bought |
| **Artifact** | Lets you download **AWS compliance reports** (SOC, PCI, ISO) and sign related agreements | An auditor wants proof that AWS data centers are compliant |

:::info[🔑 Deployment and governance: how to tell them apart]
- **Deploy it yourself** from a template → CloudFormation; **let people create only approved items** → Service Catalog; **build a whole multi-account environment** → [Control Tower](/saa/domain-1/iam-advanced).
- Proof that **AWS** is compliant → Artifact; a check on whether **your own resources** follow the rules → [AWS Config](/saa/domain-1/logging-monitoring).
:::

## 📍 Where to learn the other services in the official scope

| Service you are looking for | Read this lesson |
| --- | --- |
| Inspector, Macie, Detective, Security Hub | [Auditing & Monitoring](/saa/domain-1/logging-monitoring) |
| Network Firewall, Firewall Manager | [Application-Layer Protection](/saa/domain-1/web-protection) |
| CloudHSM | [Data Encryption (KMS)](/saa/domain-1/kms) |
| Control Tower, RAM, Directory Service, Cognito | [IAM Advanced](/saa/domain-1/iam-advanced) |
| EventBridge, Step Functions, Amazon MQ, AppFlow | [Decoupling](/saa/domain-2/decoupling) |
| Application Migration Service, Application Discovery Service | [Migration & Hybrid](/saa/domain-2/migration-hybrid) |
| Client VPN | [VPC Networking](/saa/domain-2/vpc-networking) |
| Batch, Elastic Beanstalk, Outposts, Wavelength, ECS/EKS Anywhere | [Compute Selection](/saa/domain-3/compute-selection) |
| Keyspaces, DocumentDB, Neptune | [Database Selection](/saa/domain-3/database-selection) |
| MSK, Kinesis Video Streams | [Data Streaming](/saa/domain-3/streaming-decoupling) |
| Lake Formation, Data Exchange, EMR | [Analytics](/saa/domain-3/analytics) |

<Refs title="📚 Official docs & further reading">

- [Official SAA-C03 scope: AWS services on the exam](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-in-scope-services.html)
- [Choosing an AWS machine learning service](https://docs.aws.amazon.com/decision-guides/latest/machine-learning-on-aws-how-to-choose/guide.html)
- [AWS services that are closed to new customers](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html)

</Refs>

## Next

- 📝 Practice this page first: [Practice Questions: Other Services on the Exam (23 questions)](/saa/exam-prep/other-services-quiz)
- ⚡ Review before the exam: [Exam Cram Sheet](/saa/exam-prep/cram)
- ✍️ Test yourself: [Full mock exam (65 questions)](/saa/exam-prep/mock-exam)
