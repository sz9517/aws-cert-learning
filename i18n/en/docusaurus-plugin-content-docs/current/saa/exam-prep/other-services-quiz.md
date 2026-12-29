---
sidebar_position: 0.6
title: "Practice Questions: Other Services on the Exam"
---

# Practice Questions: Other Services on the Exam (official exam style)

These 23 questions cover services from the [previous page](/saa/exam-prep/other-services) and the four domains that the other practice questions do not test. Pick your answer first, then click "**Show answer & explanation**". The point is to **tell similar services apart**: the conditions in each question decide which one fits. It includes both **single-answer** and **multiple-answer (Choose TWO)** questions. All questions are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={23}
  question="The US stores of a beverage chain receive about 3,000 delivery notes in English every day. Store staff photograph them with their phones and upload the photos to S3. The system must extract the supplier name, the date, and the name and quantity of each item in the table, and then write them to a database. The team has no machine learning experience and wants as little development work as possible. Which approach fits best?"
  options={[
    'Process the photos with the form and table analysis of Amazon Textract',
    'Process the photos with a text recognition model trained in Amazon SageMaker AI',
    'Process the photos with the built-in entity detection of Amazon Comprehend',
    'Process the photos with the text detection of Amazon Rekognition',
  ]}
  answer={0}>

**Correct: A**

**Textract** is built to read documents. Besides the text, it keeps the structure of **form fields** and **tables**, so each item name stays with its quantity. It does not matter that the pictures come from a phone. What matters is that they show a document.

- **A model trained in SageMaker AI**: It could work, but the team would have to label data and then train and maintain the model. This team has no machine learning experience and wants little development work.
- **Entity detection of Comprehend**: The built-in entity detection accepts only text, so another service would have to turn the photos into text first. It also does not understand the rows and columns of a table.
- **Text detection of Rekognition**: It suits small amounts of text in a picture, such as a road sign or a license plate. It detects at most 100 words per image and does not show which name and quantity belong to the same table row.

AWS documentation: [What is Amazon Textract?](https://docs.aws.amazon.com/textract/latest/dg/what-is.html), [Detecting text with Rekognition](https://docs.aws.amazon.com/rekognition/latest/dg/text-detection.html)

</Quiz>

<Quiz
  qnum={2}
  total={23}
  question="A telecom company stores the recordings of about 12,000 customer service calls in S3 every week. The service manager wants to find the calls in which the customer sounded negative so that a staff member can call back. The team does not plan to train its own models. Which two services should process these recordings? (Choose TWO)"
  options={[
    'Amazon Comprehend',
    'Amazon Transcribe',
    'Amazon Lex',
    'Amazon Polly',
    'Amazon Translate',
  ]}
  answer={[0, 1]}>

**Correct: A, B**

**Transcribe** first turns the speech into text. **Comprehend** then decides whether the sentiment of the text is positive, negative, neutral, or mixed. Both services use ready-made models, so an API call is enough to get a result.

- **Amazon Lex**: It is used to build bots that hold a conversation. It handles conversations in progress and does not analyze calls that were already recorded.
- **Amazon Polly**: It turns text into speech, while this case needs speech turned into text.
- **Amazon Translate**: It translates text into another language. It does not detect sentiment, and nothing here has to be translated.

AWS documentation: [What is Amazon Transcribe?](https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html), [Sentiment analysis with Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html)

</Quiz>

<Quiz
  qnum={3}
  total={23}
  question="A dental clinic receives more than a hundred appointment calls a day and wants a system to answer them. A patient may say 'I would like a cleaning next Wednesday' or only 'I need to change my appointment'. The system must ask for whatever is still missing and then update the booking system. The development team has only two people and wants to use a ready-made service. Which service fits best for the conversation with the patients?"
  options={[
    'Amazon Transcribe',
    'Amazon Lex',
    'Amazon Polly',
    'Amazon Comprehend',
  ]}
  answer={1}>

**Correct: B**

**Lex** combines speech recognition with language understanding. It works out the **intent** of the patient, asks for a missing date or time, and hands the complete request to the back end, which updates the booking.

- **Amazon Transcribe**: It only turns the words of the patient into text. It does not work out what the patient wants, and it does not ask questions.
- **Amazon Polly**: It only reads text aloud. It cannot understand what the patient says.
- **Amazon Comprehend**: It analyzes a piece of text, for example its sentiment and key phrases. It does not hold a conversation.

AWS documentation: [What is Amazon Lex V2?](https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html)

</Quiz>

<Quiz
  qnum={4}
  total={23}
  question="A marketplace for second-hand luxury goods wants to add two features. The first must judge from photos whether a handbag is a counterfeit. The experts of the company have already labeled 200,000 photos, and the data scientists have chosen an algorithm and want to tune its parameters themselves. The second must decide whether a written review is positive or negative and has no other special requirements. For each feature, the company wants the service that needs the least development and operations work. How should it choose?"
  options={[
    'Amazon Rekognition for the photos, Amazon SageMaker AI for the reviews',
    'Amazon Rekognition for the photos, Amazon Comprehend for the reviews',
    'Amazon SageMaker AI for the photos, SageMaker AI for the reviews too',
    'Amazon SageMaker AI for the photos, Amazon Comprehend for the reviews',
  ]}
  answer={3}>

**Correct: D**

The question is **how common the need is**. Many companies want to know the sentiment of a review, and **Comprehend** can simply be called. Spotting counterfeits depends on the photos that the company labeled itself, and the data scientists want control over the algorithm and its parameters. That calls for training a model in **SageMaker AI**.

- **Rekognition and SageMaker AI**: Rekognition can train a model with labeled photos (Custom Labels), but it does not let anyone choose the algorithm or tune its parameters. The sentiment of a review does not call for a model of its own.
- **Rekognition and Comprehend**: It works for the reviews. The ready-made features of Rekognition, however, cannot tell a real handbag from a fake one. Its Custom Labels feature can be trained with the photos that the company labeled, but the data scientists could not choose the algorithm or tune its parameters.
- **SageMaker AI for both**: It works for the photos. Sentiment, however, is covered by a ready-made service, and preparing data, training a model, and maintaining it would be more work.

AWS documentation: [What is Amazon SageMaker AI?](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html), [Sentiment analysis with Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html)

</Quiz>

<Quiz
  qnum={5}
  total={23}
  question="Ground staff at an airport often have to announce gate changes at short notice. They want to type a single text in Chinese and have the system play it over the loudspeakers in English and Japanese within seconds, without anyone recording it. Which two services should be used? (Choose TWO)"
  options={[
    'Amazon Comprehend',
    'Amazon Lex',
    'Amazon Transcribe',
    'Amazon Translate',
    'Amazon Polly',
  ]}
  answer={[3, 4]}>

**Correct: D, E**

**Translate** turns the Chinese announcement into English and Japanese text, and **Polly** turns the translated text into speech. The process starts with text, so no speech recognition is needed.

- **Amazon Comprehend**: It analyzes the sentiment or key phrases of a text. It neither translates nor produces speech.
- **Amazon Lex**: It holds conversations with users. Here the passengers only listen to an announcement and do not talk to the system.
- **Amazon Transcribe**: It turns speech into text, but the announcement is text from the start. It would be useful for adding captions to a live broadcast.

AWS documentation: [What is Amazon Translate?](https://docs.aws.amazon.com/translate/latest/dg/what-is.html), [What is Amazon Polly?](https://docs.aws.amazon.com/polly/latest/dg/what-is.html)

</Quiz>

<Quiz
  qnum={6}
  total={23}
  question="A hotel booking website consists of 9 microservices that run on Lambda and call each other through API Gateway. About 2% of the checkout requests take more than 8 seconds, yet the average latency and error rate of every service look normal in CloudWatch. The team needs to find out which call takes the time in these slow requests. Which approach fits best?"
  options={[
    'Create CloudWatch alarms on the average latency of each service',
    'Search AWS CloudTrail for the API calls made during the checkouts',
    'Enable AWS X-Ray in each service and look at the traces of the slow requests',
    'Enable VPC Flow Logs and analyze the network traffic between the services',
  ]}
  answer={2}>

**Correct: C**

**X-Ray** links every service that one request passes through into a single **trace** and shows how long each part took, so the slow call becomes visible. In an average, a few slow requests disappear among the many normal ones.

- **CloudWatch alarms on the average latency**: The average latency is normal now, so the alarms would stay silent. They also show only the overall state of a single service.
- **CloudTrail**: It records who did what with AWS resources and is meant for audits. It does not show how long a checkout request spent in each service.
- **VPC Flow Logs**: They record IP addresses, ports, and the amount of traffic. They cannot be matched to a particular checkout request.

AWS documentation: [What is AWS X-Ray?](https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html)

</Quiz>

<Quiz
  qnum={7}
  total={23}
  question="A game company runs its own Prometheus server on EC2 to collect metrics from several hundred containers in Amazon EKS. The metrics keep growing. The disk filled up twice last month, and queries are getting slower. The dashboards come from a separate Grafana installation that the operations team runs. It works well and will stay in use. The company no longer wants to maintain the servers that store the metrics. Which approach fits best?"
  options={[
    'Build all of the dashboards again in Amazon CloudWatch',
    'Create an Amazon Managed Grafana workspace and import the dashboards',
    'Create an Amazon Managed Service for Prometheus workspace and send the metrics to it',
    'Move Grafana to an Auto Scaling group that spans two Availability Zones',
  ]}
  answer={2}>

**Correct: C**

The part that causes trouble is the Prometheus server that stores the metrics. **Amazon Managed Service for Prometheus** stores, scales, and queries metrics, and a managed collector can gather them from EKS. It is compatible with the Prometheus query language, so the existing Grafana only has to connect to the new workspace.

- **CloudWatch dashboards**: The dashboards are fine and do not have to be rebuilt. The metrics would stay on the same server, whose disk would fill up again.
- **Managed Grafana**: It replaces the Grafana installation that shows the dashboards, and that part works well. The metrics would still be stored on the Prometheus server that the company maintains.
- **Auto Scaling group across two Availability Zones**: It improves the availability of Grafana. The company would still have to maintain the server that stores the metrics.

AWS documentation: [What is Amazon Managed Service for Prometheus?](https://docs.aws.amazon.com/prometheus/latest/userguide/what-is-Amazon-Managed-Service-Prometheus.html), [What is Amazon Managed Grafana?](https://docs.aws.amazon.com/grafana/latest/userguide/what-is-Amazon-Managed-Service-Grafana.html)

</Quiz>

<Quiz
  qnum={8}
  total={23}
  question="Two EC2 instances of a company suddenly restarted last week. It turned out that AWS had scheduled hardware maintenance in advance, and the notice had gone to a root mailbox that nobody reads. In future, the people on call must automatically get a text message beforehand whenever scheduled maintenance affects resources of the company. Which approach fits best?"
  options={[
    'Create a CloudTrail trail that records the API calls and publishes to SNS',
    'Create an EventBridge rule that matches AWS Health events and publishes to SNS',
    'Create an AWS Config rule that checks the instances and publishes to SNS',
    'Create a CloudWatch alarm that monitors the status checks and publishes to SNS',
  ]}
  answer={1}>

**Correct: B**

Scheduled maintenance appears on the **AWS Health Dashboard** and is also sent to **EventBridge** as an event. A rule matches these events and SNS sends the text message, so the people on call know about the maintenance before it starts.

- **CloudTrail trail**: It records the API calls in the account. Hardware maintenance that AWS has planned ahead is not among them.
- **AWS Config rule**: It checks whether the configuration of a resource meets a rule. A maintenance schedule of AWS is not part of that configuration.
- **CloudWatch alarm on the status checks**: A status check fails only when an instance already has a problem. It cannot announce maintenance in advance.

AWS documentation: [What is AWS Health?](https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html), [Monitoring AWS Health events with EventBridge](https://docs.aws.amazon.com/health/latest/ug/cloudwatch-events-health.html)

</Quiz>

<Quiz
  qnum={9}
  total={23}
  question="A group of companies is new to AWS and has to open 40 accounts for its subsidiaries within six months. Every new account needs central logs, single sign-on, and basic security limits, and the group does not want to write this configuration itself. Engineers in the subsidiaries may create databases and website environments on their own, but only from templates approved by the head office, and they must not get direct permissions for EC2 or RDS. Which two services fit best? (Choose TWO)"
  options={[
    'AWS Serverless Application Repository',
    'AWS Resource Access Manager',
    'AWS Control Tower',
    'AWS CloudFormation',
    'AWS Service Catalog',
  ]}
  answer={[2, 4]}>

**Correct: C, E**

**Control Tower** sets up a multi-account environment that follows AWS recommendations, so each new account starts with central logs, single sign-on, and controls. In **Service Catalog**, the head office offers approved products. A **launch constraint** names the role that creates the resources, so the engineers need no EC2 or RDS permissions of their own.

- **AWS Serverless Application Repository**: It is used to share and deploy serverless applications, and the person who deploys needs permission to create the resources.
- **AWS Resource Access Manager**: It shares existing resources with other accounts. It neither opens accounts nor limits which templates engineers can use.
- **AWS CloudFormation**: It creates resources from a template. By default, however, it uses the permissions of the engineer, and engineers could also use templates that they wrote themselves.

AWS documentation: [What is AWS Control Tower?](https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html), [Launch constraints in Service Catalog](https://docs.aws.amazon.com/servicecatalog/latest/adminguide/constraints-launch.html)

</Quiz>

<Quiz
  qnum={10}
  total={23}
  question="Three front-end engineers at a startup are building a member website with React and keep the code on GitHub. They want every push to be built automatically and every branch to have its own HTTPS address that customers can try. Nobody on the team knows AWS well, so there should be as little as possible to configure and maintain. Which approach fits best?"
  options={[
    'Connect the repository to AWS Amplify Hosting with automatic deployment',
    'Create an AWS Elastic Beanstalk environment and upload the built files',
    'Create an Amazon ECS service that runs web server containers on Fargate',
    'Create an S3 bucket and a CloudFront distribution, and deploy with CodePipeline',
  ]}
  answer={0}>

**Correct: A**

Once **Amplify Hosting** is connected to the Git repository, every push is built and deployed automatically, and every connected branch gets its own HTTPS address. AWS takes care of certificates and content delivery.

- **Elastic Beanstalk**: Each branch would need its own environment with running EC2 instances. That is too much to maintain for a static front end.
- **ECS and Fargate**: The team would have to build container images and configure load balancing and a service for each branch, which does not meet the wish for little configuration.
- **S3, CloudFront, and CodePipeline**: This suits a production website. Each branch, however, would need its own storage location, address, and pipeline, which means far more configuration.

AWS documentation: [Amplify Hosting User Guide](https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html)

</Quiz>

<Quiz
  qnum={11}
  total={23}
  question="A company must move a Java website to AWS within two weeks. The developers want to upload a WAR file and have AWS prepare the runtime, load balancing, and automatic scaling. An operating system driver from a vendor has to be installed on the hosts, and operators must be able to log in to a host when something goes wrong. Which approach fits best?"
  options={[
    'Create an Amazon ECS service that runs the application containers on Fargate',
    'Write a CloudFormation template that creates EC2, an ALB, and Auto Scaling',
    'Rewrite the application as AWS Lambda functions and create an API Gateway',
    'Create an AWS Elastic Beanstalk environment for Tomcat and upload the application',
  ]}
  answer={3}>

**Correct: D**

When **Elastic Beanstalk** receives the application, it creates EC2 instances, a load balancer, and an Auto Scaling group. These resources stay in the company account. **Configuration files** (`.ebextensions`) can install the driver when a host starts, and operators can log in.

- **ECS and Fargate**: The application would first have to be packaged as a container image. The Fargate hosts are managed by AWS, so nobody can log in to them or install a driver.
- **CloudFormation template**: It could work, but the company would have to write the template and the deployment process itself instead of just uploading a WAR file.
- **Lambda and API Gateway**: Rewriting the whole website within two weeks is risky, and there is no host to log in to or to install a driver on.

AWS documentation: [What is AWS Elastic Beanstalk?](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html), [Customizing environments with configuration files](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/ebextensions.html)

</Quiz>

<Quiz
  qnum={12}
  total={23}
  question="The login page of an online bank was broken for three hours in the early morning last weekend, and the bank noticed only when customers called. The testers already have a login test written with Playwright, which now runs only before a release. The bank wants it to run automatically every five minutes and to notify the people on call after several failures in a row, without maintaining servers to run the test and with as little as possible to configure. Where should this test run?"
  options={[
    'A build environment in AWS CodeBuild',
    'Physical devices in AWS Device Farm',
    'A canary in Amazon CloudWatch Synthetics',
    'A scheduled job on an Amazon EC2 instance',
  ]}
  answer={2}>

**Correct: C**

A **canary** in **CloudWatch Synthetics** runs a browser script on a schedule. It supports Playwright, and AWS manages the environment. Each result becomes a CloudWatch metric, so an alarm can notify the people on call.

- **CodeBuild**: It can run test scripts, but the bank would have to write a build specification, prepare the browser environment, and set up a schedule as well, so there is more to configure. It fits better into a deployment pipeline.
- **Device Farm**: It suits testing an app or website on many physical phones before a release. It has no schedule and sends no notification after several failures in a row.
- **Scheduled job on EC2**: The bank would have to update and maintain this server, and the test would stop whenever the server fails.

AWS documentation: [Synthetic monitoring with canaries](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html), [What is AWS Device Farm?](https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html)

</Quiz>

<Quiz
  qnum={13}
  total={23}
  question="A company bought a database software license for 64 vCPUs and launches EC2 instances from an AMI with this software. The same account also has many instances that do not use the software. The audit last quarter found that instances launched by engineers had exceeded the license. Once 64 vCPUs are in use, launching more instances from this AMI must no longer be possible. Which approach fits best?"
  options={[
    'Set the EC2 vCPU quota to 64 in Service Quotas',
    'Create a license configuration with a hard limit in AWS License Manager',
    'Create a usage budget in AWS Budgets with an action that stops instances',
    'Create a custom rule in AWS Config that checks the total number of vCPUs',
  ]}
  answer={1}>

**Correct: B**

**License Manager** tracks the usage according to the license terms, and the license configuration is attached to the AMI with the software. With a **hard limit**, an instance that would exceed the license cannot launch, and other instances are not affected.

- **EC2 vCPU quota**: The quota counts all On-Demand Instances of a category, such as the standard families, in one Region of the account, so instances that do not use the software would be blocked as well.
- **Action in AWS Budgets**: The action only stops running instances and cannot prevent new launches from this AMI. It also relies on usage data that is delayed by hours.
- **Custom rule in AWS Config**: It evaluates instances after they have been created. It can mark them as noncompliant but cannot stop the launch.

AWS documentation: [What is AWS License Manager?](https://docs.aws.amazon.com/license-manager/latest/userguide/license-manager.html)

</Quiz>

<Quiz
  qnum={14}
  total={23}
  question="A payment company is preparing for a PCI DSS audit. The auditor asks for two documents. The first must list which settings of the company's own AWS resources meet or do not meet PCI DSS. The second must prove that the physical security of the AWS data centers has been validated. Which service should provide each document?"
  options={[
    'AWS Artifact for the first, AWS Security Hub CSPM for the second',
    'AWS Artifact for the first, AWS Artifact for the second as well',
    'AWS Security Hub CSPM for the first, AWS Artifact for the second',
    'AWS Security Hub CSPM for the first, AWS Security Hub CSPM for the second as well',
  ]}
  answer={2}>

**Correct: C**

Customers are responsible for the settings of their own resources. **Security Hub CSPM** checks them continuously against the PCI DSS standard and lists the result of each control. **Artifact** offers the compliance documents of **AWS itself**, such as the PCI and SOC reports issued after audits by third parties.

- **The reverse**: Artifact does not check customer settings. Security Hub CSPM checks only resources in the customer account and knows nothing about the AWS data centers.
- **Artifact for both**: It works for the second document. Artifact, however, offers reports about AWS and does not list whether the resources of this company comply.
- **Security Hub CSPM for both**: It works for the first document. It checks only resources in the customer account, however, and cannot prove the physical security of the AWS data centers.

AWS documentation: [Standards in Security Hub CSPM](https://docs.aws.amazon.com/securityhub/latest/userguide/standards-reference.html), [What is AWS Artifact?](https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html)

</Quiz>

<Quiz
  qnum={15}
  total={23}
  question="An architecture team is responsible for 20 systems on AWS. The company has 35 rules of its own, for example that EBS volumes must be encrypted and databases must span Availability Zones. Every week, the team must know how well the resource settings meet these rules and compare the result with the week before. It does not want to question the owner of each system. Which approach fits best?"
  options={[
    'Review each system in AWS Well-Architected Tool and save a milestone',
    'Export the recommendations of AWS Compute Optimizer and compare the savings',
    'Export the check results of AWS Trusted Advisor and compare them',
    'Deploy an AWS Config conformance pack and compare the compliance scores',
  ]}
  answer={3}>

**Correct: D**

A **conformance pack in AWS Config** bundles many rules, both those provided by AWS and those written by the company, and checks resource settings continuously. It calculates a **compliance score** that can be compared from week to week.

- **Well-Architected Tool**: It reviews design and processes with questions that someone who knows the system must answer. That suits an architecture review every six months. It does not automatically check each resource against company rules.
- **Compute Optimizer**: It recommends suitable compute sizes based on usage. It does not check settings such as encryption or deployment across Availability Zones.
- **Trusted Advisor**: AWS decides which checks it contains, so the 35 rules of the company cannot be added.

AWS documentation: [Conformance packs in AWS Config](https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html), [What is AWS Well-Architected Tool?](https://docs.aws.amazon.com/wellarchitected/latest/userguide/intro.html)

</Quiz>

<Quiz
  qnum={16}
  total={23}
  question="A manufacturer has two groups of servers in its data center. The first group of 10 servers runs the production line and stays in the factory. During a power failure, AWS must take over within one hour, and the systems return to the factory when the power is back. The second group of 25 servers runs the ERP system. It must move to EC2 unchanged within three months, and the old machines are then scrapped. Each server may be down for at most one hour during the switch. Which service should each group use?"
  options={[
    'Elastic Disaster Recovery for the first group, Application Migration Service for the second',
    'Application Migration Service for the first group, AWS DataSync for the second',
    'Application Migration Service for the first group, Elastic Disaster Recovery for the second',
    'AWS Backup for the first group, Application Migration Service for the second',
  ]}
  answer={0}>

**Correct: A**

Both services replicate whole servers continuously, but for different purposes. **Elastic Disaster Recovery** is made for **long-term standby**. It keeps replicating at low cost, starts the servers within minutes when something happens, and can fail back later. **Application Migration Service** (now called AWS Transform MGN) is made for **migration**, and replication stops when the switch is complete.

- **Application Migration Service and DataSync**: Application Migration Service is made for a one-time move and has no process for returning to the factory. DataSync moves files and cannot turn a whole server with its operating system into an EC2 instance.
- **The reverse**: Application Migration Service ends once the switch is complete. It has no process for returning to the factory, so it is unsuitable as a long-term standby for the production line.
- **AWS Backup and Application Migration Service**: It works for the second group. AWS Backup, however, backs up on a schedule and starts restoring only after the failure, so AWS could hardly take over 10 servers within one hour. It also has no process for returning to the factory.

AWS documentation: [What is AWS Elastic Disaster Recovery?](https://docs.aws.amazon.com/drs/latest/userguide/what-is-drs.html), [What is AWS Transform MGN (Application Migration Service)?](https://docs.aws.amazon.com/mgn/latest/ug/what-is-mgn.html)

</Quiz>

<Quiz
  qnum={17}
  total={23}
  question="An insurance company wants to store two kinds of data in S3 for analysis. The customer data is in an Oracle database in the data center. New and changed records must reach S3 within minutes, and the database cannot be taken offline. A partner bank uploads a reconciliation file every night, but the systems of the bank support only SFTP, and the bank will not install any other software. The insurance company does not want to maintain servers. How should it choose?"
  options={[
    'AWS DMS for the customer data, AWS Transfer Family for the bank files',
    'Amazon AppFlow for the customer data, AWS DataSync for the bank files',
    'AWS DMS for the customer data, AWS DataSync for the bank files',
    'Amazon AppFlow for the customer data, AWS Transfer Family for the bank files',
  ]}
  answer={0}>

**Correct: A**

Besides migrating databases, **DMS** can continuously capture changes in Oracle and write them to S3 while the database stays in use. **Transfer Family** provides a managed SFTP endpoint. The bank uploads its files as before, and they land directly in S3.

- **AppFlow and DataSync**: AppFlow connects to SaaS applications, not to a database in a data center. DataSync has no SFTP endpoint, so the bank could not upload the way it does now.
- **DMS and DataSync**: It works for the customer data. DataSync, however, has no SFTP endpoint for the bank to upload to, and it usually needs an agent in the environment of the other side.
- **AppFlow and Transfer Family**: It works for the bank files. AppFlow, however, moves data between AWS and SaaS applications such as Salesforce. It does not capture changes from an Oracle database in a data center.

AWS documentation: [Using Amazon S3 as a target for DMS](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.S3.html), [What is AWS Transfer Family?](https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html)

</Quiz>

<Quiz
  qnum={18}
  total={23}
  question="A design company has 60 employees who work from home. Their laptops must reach an internal website and a file server in a VPC, as well as a license server in the data center, which is already connected to the VPC by Direct Connect. The employees must sign in with their company Active Directory accounts, and the IT team does not want to maintain VPN servers. Which approach fits best?"
  options={[
    'Create AWS PrivateLink endpoints with private DNS',
    'Create an AWS Client VPN endpoint with Active Directory authentication',
    'Create an AWS Site-to-Site VPN connected to a virtual private gateway',
    'Use Systems Manager Session Manager with port forwarding',
  ]}
  answer={1}>

**Correct: B**

**Client VPN** connects individual computers to a VPC with software that is compatible with OpenVPN. AWS manages the endpoint, which scales with the number of connections. It supports **Active Directory** authentication, and with routes and authorization rules in place, employees can also reach the data center through this VPC.

- **PrivateLink endpoints**: The endpoints can be reached only from the VPC or from networks already connected to it, so a laptop at home still has no way in.
- **Site-to-Site VPN**: It connects two networks. Each of the 60 homes would need its own configured VPN device, and employees could not sign in with their accounts.
- **Session Manager**: Users sign in with an IAM identity, and each session forwards a single port. That does not suit employees who use a file server every day.

AWS documentation: [What is AWS Client VPN?](https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/what-is.html)

</Quiz>

<Quiz
  qnum={19}
  total={23}
  question="An online shop wants to replace two self-managed databases with managed AWS services. The product catalog reads and writes JSON documents with a MongoDB driver. The browsing history uses Apache Cassandra. Its code queries with CQL and writes tens of thousands of records per second. The data access code of both systems must not be rewritten. How should the company choose?"
  options={[
    'Amazon DynamoDB for the catalog, Amazon DynamoDB for the browsing history too',
    'Amazon DynamoDB for the catalog, Amazon Keyspaces for the browsing history',
    'Amazon DocumentDB for the catalog, Amazon DynamoDB for the browsing history',
    'Amazon DocumentDB for the catalog, Amazon Keyspaces for the browsing history',
  ]}
  answer={3}>

**Correct: D**

When existing code must stay as it is, the new database has to be compatible. **DocumentDB** works with MongoDB drivers, and **Keyspaces** works with the CQL of Cassandra. Neither requires the company to maintain servers.

- **DynamoDB for both**: It is fast enough. It has its own API, however, and is compatible with neither MongoDB drivers nor CQL, so the code of both systems would have to be rewritten.
- **DynamoDB and Keyspaces**: It works for the browsing history. DynamoDB, however, has its own API, so a MongoDB driver cannot connect and the catalog code would have to be rewritten.
- **DocumentDB and DynamoDB**: DynamoDB can handle tens of thousands of writes per second but does not support CQL, so the code for the browsing history would have to be rewritten.

AWS documentation: [What is Amazon DocumentDB?](https://docs.aws.amazon.com/documentdb/latest/devguide/what-is.html), [What is Amazon Keyspaces?](https://docs.aws.amazon.com/keyspaces/latest/devguide/what-is-keyspaces.html)

</Quiz>

<Quiz
  qnum={20}
  total={23}
  question="A medical device company stores its order data in S3 in Parquet format and registers it in the AWS Glue Data Catalog. All departments query it with Athena. Customer service staff may query the orders but must not see the national ID and credit card number in the same table. Finance staff may see every column. The company does not want to keep a second copy of the data. Which approach fits best?"
  options={[
    'Use an AWS Glue job to create a table with selected columns for customer service every day',
    'Use AWS Lake Formation to grant the customer service role access to selected columns',
    'Use Amazon Macie to flag sensitive data and a bucket policy to deny the customer service role',
    'Use an IAM policy that limits the customer service role to selected S3 prefixes',
  ]}
  answer={1}>

**Correct: B**

**Lake Formation** can grant permissions down to the **column and the row**, and Athena applies them to each query. Customer service and finance can then see different columns of the same table without copying the data.

- **Daily Glue job**: Customer service would not see the sensitive columns, but the company would keep a second copy of the data that is up to a day old.
- **Macie and a bucket policy**: Macie only points out which objects contain sensitive data. Once the bucket policy denies access, customer service could not query any orders at all.
- **IAM policy for S3 prefixes**: All the columns are in the same files, and S3 permissions can only decide whether a whole file may be read.

AWS documentation: [What is AWS Lake Formation?](https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html)

</Quiz>

<Quiz
  qnum={21}
  total={23}
  question="A parking company has installed one camera at each of its 200 sites. The video must be sent to the cloud continuously and kept for 7 days, and when a complaint comes in, customer service must be able to play back a certain period in a browser. Whenever a car leaves, the system also sends a JSON record to the billing servers. Only one of the servers has to process each record. Records that fail five times must be moved elsewhere for a manual check and must not hold up the records behind them. The company wants to use managed services. How should it choose?"
  options={[
    'Kinesis Video Streams for the video, Kinesis Data Streams for the exit records',
    'Kinesis Data Streams for the video, Kinesis Data Streams for the exit records too',
    'Kinesis Data Streams for the video, Amazon SQS for the exit records',
    'Kinesis Video Streams for the video, Amazon SQS for the exit records',
  ]}
  answer={3}>

**Correct: D**

**Kinesis Video Streams** is made for receiving and storing video. It indexes the video by time, and a browser can play it back over HLS. The exit records are pieces of work that are handed to the servers one by one, which suits **SQS**. A message that fails too often moves to a **dead-letter queue (DLQ)** while the others are processed as usual.

- **Video Streams and Data Streams**: It works for the video. A data stream, however, suits several programs that each read the same data. The billing servers would have to divide the shards, keep track of their position, and need code to skip and move records that keep failing.
- **Data Streams for both**: The company would have to cut the video into small records and join them again, and there is no ready-made playback. For exit records that keep failing, it would also need its own code to skip and move them.
- **Data Streams and SQS**: It works for the exit records. The company, however, would have to split and rejoin the video itself and also develop the playback.

AWS documentation: [What is Kinesis Video Streams?](https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/what-is-kinesis-video.html), [Dead-letter queues in SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)

</Quiz>

<Quiz
  qnum={22}
  total={23}
  question="A pharmaceutical company wants to run containers on its existing servers at two locations. For confidentiality, the network of the research center has no connection to the outside at all. Its systems run on Kubernetes, and the team wants AWS to provide the tools for installing and upgrading the clusters. The logistics center has a stable network connection. The team there already manages its cloud containers with Amazon ECS and wants to manage the local containers from the same console. How should the company choose?"
  options={[
    'Amazon EKS Anywhere for research, Amazon ECS Anywhere for logistics',
    'Amazon ECS Anywhere for research, Amazon EKS Anywhere for logistics',
    'Amazon EKS Distro for research, Amazon EKS Anywhere for logistics',
    'Amazon EKS Distro for research, Amazon ECS Anywhere for logistics',
  ]}
  answer={0}>

**Correct: A**

With **EKS Anywhere**, the control plane also runs on your own equipment. The Kubernetes cluster can be managed without an outside network, and tools for installing and upgrading it are included. **ECS Anywhere** registers your own servers with ECS. The control plane stays in AWS, so a stable connection is needed.

- **The reverse**: The control plane of ECS Anywhere is in AWS, so the research center could not deploy containers without an outside connection. The logistics center would also have to change from ECS to a different way of managing containers.
- **EKS Distro and EKS Anywhere**: The research center would need its own tools to install and upgrade the clusters. The logistics center would have to change from ECS to Kubernetes and could not keep using the same console.
- **EKS Distro and ECS Anywhere**: It works for logistics. EKS Distro, however, provides only the Kubernetes components, and the company would have to find its own tools for installing and upgrading the clusters.

AWS documentation: [Deploying EKS in the cloud and on premises](https://docs.aws.amazon.com/eks/latest/userguide/eks-deployment-options.html), [Amazon ECS Anywhere](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-anywhere.html)

</Quiz>

<Quiz
  qnum={23}
  total={23}
  question="A bank must choose key services for two systems. Credit card reconciliation files are stored in S3. Auditors need to see who performed each decryption, and there are no requirements for the device that holds the keys. An electronic contract system on EC2 signs through the PKCS #11 interface. The regulator demands that the signing keys stay in an HSM used only by this bank and that the cloud provider cannot use them. The bank wants as little operations work as possible. How should it choose?"
  options={[
    'AWS KMS for the files, AWS KMS for the contracts too',
    'AWS CloudHSM for the files, AWS CloudHSM for the contracts too',
    'AWS KMS for the files, AWS CloudHSM for the contracts',
    'AWS CloudHSM for the files, AWS KMS for the contracts',
  ]}
  answer={2}>

**Correct: C**

**KMS** is integrated with S3, and every decryption call to KMS is recorded in CloudTrail together with the caller, which covers the audit needs of the reconciliation files. **CloudHSM** provides **single-tenant** HSMs with keys under the sole control of the customer and supports PKCS #11, as the signing system requires.

- **KMS for both**: It works for the files. The regulator, however, demands a dedicated HSM. The HSMs of KMS are shared by many customers and offer no PKCS #11 interface.
- **CloudHSM for both**: It works for the contracts. S3, however, cannot use CloudHSM directly. The bank would need a custom key store or its own encryption code, plus an HSM cluster to maintain, which is more work than KMS alone.
- **The reverse**: The HSMs of KMS are shared by many customers and offer no PKCS #11 interface, so they do not meet the rules for the signing system.

AWS documentation: [What is AWS CloudHSM?](https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html), [Key stores in KMS](https://docs.aws.amazon.com/kms/latest/developerguide/key-store-overview.html)

</Quiz>

---

👉 If you still mix up some services, go back to the tables in [Other Services on the Exam](/saa/exam-prep/other-services).

⚡ Next, review the [Exam Cram Sheet](/saa/exam-prep/cram)
