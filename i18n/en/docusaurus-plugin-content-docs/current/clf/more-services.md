---
sidebar_position: 4.5
title: "Cloud Technology & Services (2): Other Services on the Exam"
---

# Cloud Technology & Services (2): Other Services on the Exam

> The previous chapter introduced the headline services. The official CLF-C02 scope lists dozens more, and the exam asks the same of them: **recognize the name and say what it is for**. This chapter sorts them into groups and shows how to tell apart the ones that are easy to confuse.

<Analogy title="🏬 Analogy: the floor guide of a department store">

In a department store you don't need to remember what every counter sells. You look at the **floor guide**, see "bedding on 7, sportswear on 5," and find your way.

This chapter is the floor guide of AWS. First remember which problem each area solves. When you read a question, work out which service fits.

</Analogy>

:::note[💬 How to read this chapter]
In each group, read the table first, then "How to tell them apart." Exam questions rarely ask what a service is. They describe a situation and ask for the best service, so **knowing the difference matters more than memorizing definitions**.
:::

## 📊 Analytics: finding answers in a pile of data

| Service | One-line purpose |
| --- | --- |
| **Athena** | Query files in S3 directly with SQL. No database to set up, and you pay only when you run queries |
| **Redshift** | A <Term en="Data Warehouse" desc="A database made for analysis. It brings together years of data from many sources so that large statistics are easy to run.">data warehouse</Term>: keeps years of data together and runs large, complex statistics often |
| **Glue** | Serverless <Term en="Extract, Transform, Load" desc="Take data out of its sources, turn it into one consistent format, and load it into its destination.">ETL</Term>: cleans up data in different formats and loads it into its destination |
| **EMR** | Processes very large amounts of data with open-source tools such as Spark and Hadoop |
| **Kinesis** | Takes in data that never stops arriving, in real time, such as clicks or sensor readings |
| **OpenSearch Service** | Full-text search and log analysis |
| **Amazon Quick** (includes Quick Sight) | Turns data into charts and dashboards that people can read without knowing SQL |

:::info[🔑 How to tell them apart]
- The files are already in S3 and you **query them now and then** → Athena; **heavy analysis every day** → Redshift.
- The data is **not cleaned up yet** → Glue first; it is ready and people want **charts** → Quick Sight.
- The data **keeps arriving in real time** → Kinesis.
:::

## 🔗 Workflows and Business Applications: connecting steps, reaching customers

| Service | One-line purpose |
| --- | --- |
| **Step Functions** | Links several steps into one workflow, runs them in order, and shows which step it has reached |
| **SES** (Simple Email Service) | Sends email to customers, such as order confirmations and newsletters |
| **Amazon Connect** | A contact center in the cloud for phone and chat support (its official name is now Amazon Connect Customer) |

:::info[🔑 SNS can send email too, so how is SES different?]
With **SNS**, recipients must first confirm a subscription, and they get a plain-text notification. That suits alerts for your own team. **SES** can send a designed email to every customer, with no subscription first.
:::

## 🖥️ Compute and Containers: choices beyond the previous chapter

| Service | One-line purpose |
| --- | --- |
| **AWS Batch** | Runs large numbers of batch jobs for you: it queues them, starts machines, and shuts them down when the work is done |
| **Lightsail** | A simple virtual server with a fixed monthly price, for blogs and small websites |
| **Outposts** | Puts AWS hardware in your own data center, so you can use the same services on premises |
| **ECR** (Elastic Container Registry) | Stores <Term en="Container Image" desc="A package that holds a program and the environment it needs. Containers are started from it.">container images</Term> |

:::info[🔑 How to tell them apart]
- Small jobs that finish within a few minutes → Lambda; **heavy computing that runs for hours** → Batch.
- A beginner who wants **one server at a fixed price** → Lightsail; full control → EC2; only want to upload code → Elastic Beanstalk.
- **ECR stores** container images; **ECS and EKS run** containers.
:::

## 🗄️ Databases: two special purposes

| Service | One-line purpose |
| --- | --- |
| **DocumentDB** | A document database compatible with MongoDB, for data such as JSON where the fields are not fixed |
| **Neptune** | A <Term en="Graph Database" desc="A database that records how things are related. It is very fast at following several levels of relationships.">graph database</Term> for questions about relationships, such as friends in a social network or links between fraud accounts |

## 🌐 Network Connections: linking your company, your staff, and AWS

| Service | One-line purpose |
| --- | --- |
| **Site-to-Site VPN** | Connects the network of **a whole office or data center** to AWS over the internet, through an encrypted tunnel |
| **Client VPN** | Lets **an employee's own computer** connect securely to your AWS network |
| **Direct Connect** | A **dedicated line** from your data center to AWS. It does not use the public internet and its speed is steady, but it takes longer to order and install |
| **Transit Gateway** | A network hub that connects many VPCs and on-premises networks in one place |
| **PrivateLink** | Lets a VPC use services of AWS or other companies over a private connection, without crossing the public internet |
| **Global Accelerator** | Brings users onto the AWS backbone at the nearest edge location, which lowers latency |

:::info[🔑 How to tell them apart]
- **Needed soon, with little data** → Site-to-Site VPN; **large transfers over a long time that must be steady** → Direct Connect.
- **CloudFront caches content**, so it suits web pages, images, and video. **Global Accelerator does not cache**, and suits real-time connections such as online games.
:::

## 💾 Backup and Disaster Recovery: getting back after something goes wrong

| Service | One-line purpose |
| --- | --- |
| **AWS Backup** | One place to schedule and manage backups for EBS, RDS, DynamoDB, EFS, and other services |
| **Elastic Disaster Recovery** | Keeps copying your servers to AWS, so they can start there and take over if the original site fails |

:::info[🔑 How to tell them apart]
You want to **keep a copy of the data** and restore it when needed → Backup. You want **whole servers to take over quickly** → Elastic Disaster Recovery.
:::

## 🛠️ Developer Tools: from code to release

| Service | One-line purpose |
| --- | --- |
| **CodeBuild** | Compiles code, runs tests, and produces files that are ready to deploy |
| **CodePipeline** | Links build, test, and deployment into an automatic flow that starts when the code changes |
| **X-Ray** | Follows one request through the services it passes and shows where the time goes |

:::info[🔑 How do CloudWatch and X-Ray differ?]
**CloudWatch** watches overall metrics, for example to alert you when CPU usage is too high. **X-Ray** shows which part of a single request is slow.
:::

## 💻 Remote Work, Front Ends, and IoT

| Service | One-line purpose |
| --- | --- |
| **WorkSpaces** | A complete virtual desktop in the cloud. Employees can sign in to their own desktop from many kinds of devices |
| **AppStream 2.0** (now called WorkSpaces Applications) | Streams only the screen of an **application** to the user's device |
| **WorkSpaces Secure Browser** | Gives users only a managed browser, for safe access to internal company websites |
| **Amplify** | Helps you build web and mobile apps quickly and put them online |
| **IoT Core** | Lets large numbers of devices (sensors, home appliances) connect securely to AWS and exchange messages |

:::info[🔑 How do the three remote work services differ?]
Employees need **a whole desktop** → WorkSpaces; only **one application** → AppStream 2.0; only **a browser** → WorkSpaces Secure Browser.
:::

:::note[📌 Names and status]
The official exam scope still says **AppStream 2.0**, so learn both names. **WorkSpaces Secure Browser** has been closed to new customers since October 29, 2026, but it is still in the exam scope.
:::

## 🤖 AI Services: no machine learning knowledge needed

These services are ready-made. You call them, with no model of your own to train. The fastest way to remember them is "what goes in, what comes out":

| Service | What goes in → what comes out |
| --- | --- |
| **Polly** | Text → speech |
| **Transcribe** | Speech → text |
| **Translate** | Text in one language → text in another |
| **Textract** | Scanned documents and forms → text and fields |
| **Comprehend** | A piece of text → its sentiment, key phrases, and names of people and places |
| **Lex** | What a user says or types → a chatbot's response |

:::info[🔑 How do Textract and Rekognition differ?]
**Textract** reads **documents** and keeps tables and fields. **Rekognition**, from the previous chapter, looks at **photos and videos** and recognizes the people and things in them.
:::

## 🧭 Management and Governance: when you have many accounts

| Service | One-line purpose |
| --- | --- |
| **Control Tower** | Quickly sets up a complete multi-account environment with ready-made rules |
| **Service Catalog** | The company approves a list first, and employees can launch only what is on it |
| **License Manager** | Tracks and controls how many software licenses are in use |
| **Service Quotas** | Shows the usage limit of each service and lets you request an increase |
| **Health Dashboard** | Shows whether AWS events and maintenance affect **your** resources |
| **Compute Optimizer** | Analyzes past usage and suggests a better size for your compute resources |
| **AWS Marketplace** | Buy or subscribe to software from other companies, with the cost on your AWS bill |

:::info[🔑 How to tell them apart]
- **Organizations** is the base for managing many accounts. **Control Tower** works on top of it and **sets up the whole environment for you**.
- **Trusted Advisor** checks your whole account, including cost, security, and performance. **Compute Optimizer** looks only at whether compute resources are too large or too small.
- **Health Dashboard** shows what is happening **on the AWS side**. **CloudWatch** shows what is happening **in your own system**.
:::

## 📦 Migrating to AWS: which tool for which step

<div className="flow">
  <div className="flow-node">Estimate the cost<br/>Migration Evaluator</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">List your servers<br/>Application Discovery Service</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Move servers and databases<br/>MGN, SCT, DMS</div>
  <div className="flow-arrow">→</div>
  <div className="flow-node">Track progress<br/>Migration Hub</div>
</div>

| Service | One-line purpose |
| --- | --- |
| **Migration Evaluator** | Estimates, before you move, what running on AWS would cost |
| **Application Discovery Service** | Lists the servers you have on premises and how they connect to each other |
| **Application Migration Service** (MGN for short, now called AWS Transform MGN) | Moves whole servers to EC2 as they are |
| **SCT** (Schema Conversion Tool) | Converts the database schema when you change database engines; DMS then moves the data |
| **Migration Hub** | Tracks the progress of all your migrations in one place |

:::note[📌 Two of these services are ending]
**Application Discovery Service** and **Migration Hub** have been closed to new customers since November 7, 2025, and will shut down in 2027. **AWS Transform** takes over what they do. The official exam scope still lists both names, so knowing what they are for is enough.
:::

<Refs title="📚 Official docs & further reading">

- [Official CLF-C02 exam scope: in-scope AWS services](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html)
- [AWS Cloud Products (all service categories)](https://aws.amazon.com/products/)
- [Moving from Migration Hub and Application Discovery Service to AWS Transform](https://aws.amazon.com/blogs/migration-and-modernization/moving-from-aws-migration-hub-and-aws-application-discovery-service-to-aws-transform/)

</Refs>

👉 Practice the services in this chapter: [CLF Practice Questions (2): Other Services](./more-services-quiz.md)

👉 Next domain: [Billing, Pricing & Support](./billing-pricing-support.md)
