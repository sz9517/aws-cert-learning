---
sidebar_position: 8
title: "CLF Full Mock Exam (65 questions)"
---

# CLF Full Mock Exam (65 questions)

This is a full mock exam in the official CLF-C02 style, with **65 questions** weighted across the four official domains: Cloud Concepts, Security and Compliance, Technology and Services, and Billing, Pricing, and Support. Click Start above to begin the timer (about 90 minutes), answer everything, then hit Submit to see your score and a per-domain breakdown. A few questions are **multiple-answer (Choose TWO)**; the rest are single-answer. All questions are **original** style-matched content, not real exam questions.

<ExamMode time={90} pass={70} domains={[
  {name: 'Cloud Concepts', from: 1, to: 16},
  {name: 'Security and Compliance', from: 17, to: 35},
  {name: 'Technology and Services', from: 36, to: 57},
  {name: 'Billing Pricing and Support', from: 58, to: 65},
]}>

## Part 1  Cloud Concepts

<Quiz
  qnum={1}
  total={65}
  question="A new service is planned as a three-month trial and may be shut down afterward. The CFO requires that compute costs vary entirely with usage, without any long-term commitment. While the service is running, AWS must not reclaim its compute resources. Which EC2 purchasing option fits best?"
  options={[
    'Reserved Instances',
    'Savings Plans',
    'Spot Instances',
    'On-Demand Instances',
  ]}
  answer={3}>

**Correct: D**

**On-Demand Instances** have no long-term commitment. The company pays for compute only for as long as the instances run, and compute charges end when they are shut down. This makes the cost a **variable expense** instead of a fixed one.

- **Reserved Instances**: This option requires a commitment of one or three years. If the service is shut down after three months, the cost for the rest of the term remains, which makes it a fixed expense.
- **Savings Plans**: This option offers lower prices in exchange for an hourly spend commitment of one or three years, which does not meet the requirement of no long-term commitment.
- **Spot Instances**: This option needs no commitment and has a low price, but AWS reclaims the instances when it needs the capacity back, which violates the requirement that resources must not be reclaimed.

AWS documentation: [Amazon EC2 billing and purchasing options](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html)

</Quiz>

<Quiz
  qnum={2}
  total={65}
  question="A publisher replaces the MySQL server that it maintained itself with Amazon RDS for MySQL. Only the connection address in the application changes. Which migration strategy is this?"
  options={[
    'Repurchase',
    'Rehost',
    'Refactor',
    'Replatform',
  ]}
  answer={3}>

**Correct: D**

When the core architecture of the application stays the same and only a managed service is adopted during the move, the strategy is **replatforming**. The team did not rewrite the application, yet it handed routine work such as patching and backups over to AWS.

- **Repurchase**: This strategy replaces the software with a different product, usually SaaS. The publisher still uses MySQL and its own application.
- **Rehost**: This strategy moves the original server to EC2 as it is, and the publisher would still maintain the database server. Here the database now runs on a managed service.
- **Refactor**: This strategy changes the architecture of the application, for example by splitting it into several cloud-native components. Here only the connection address changed.

AWS documentation: [About the migration strategies (AWS Prescriptive Guidance)](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html), [What is Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html)

</Quiz>

<Quiz
  qnum={3}
  total={65}
  question="An old reporting program can run only on a single server and cannot be split across several servers. At the end of every month, the amount of data grows sharply, and the EC2 instance that runs the program runs out of memory. Which approach fits best?"
  options={[
    'Distribute instances across two Availability Zones',
    'Change to a larger EC2 instance type',
    'Use Auto Scaling to add more instances',
    'Change to an EBS volume with more capacity',
  ]}
  answer={1}>

**Correct: B**

The program cannot be spread across servers, so the single server must become larger and get more memory. This is called **vertical scaling**. On AWS, the team can stop the instance, change it to a larger type, start it again, and change it back after the end of the month.

- **Two Availability Zones**: This improves availability. Each instance would still have the same amount of memory, and the program cannot be split across two of them.
- **Auto Scaling**: It increases the number of servers, which is horizontal scaling. This program runs only on a single server and cannot use the additional instances.
- **Larger EBS volume**: This adds disk space, but what this instance lacks is memory.

AWS documentation: [Change the instance type](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-resize.html)

</Quiz>

<Quiz
  qnum={4}
  total={65}
  question="Almost all users of a system are in Taiwan. Latency should be as low as possible, and no regulation restricts the location of the data. Measured latency, from lowest to highest, is Taipei, Tokyo, Singapore, and N. Virginia. One AWS service that the team must use is not yet available in the Taipei Region but is available in the other three Regions. Which Region should the team choose?"
  options={[
    'US East (N. Virginia)',
    'Asia Pacific (Tokyo)',
    'Asia Pacific (Taipei)',
    'Asia Pacific (Singapore)',
  ]}
  answer={1}>

**Correct: B**

When choosing a Region, first check **whether the required services are available**, and then compare latency. Taipei does not offer the service yet, and Tokyo has the lowest latency of the three Regions that do.

- **US East (N. Virginia)**: This Region offers the service that the team needs, but it has the highest latency of the four Regions.
- **Asia Pacific (Taipei)**: This Region has the lowest latency but does not yet offer the service that the team must use.
- **Asia Pacific (Singapore)**: This Region offers the service that the team needs, but its measured latency is higher than that of Tokyo.

AWS documentation: [AWS Regions](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html)

</Quiz>

<Quiz
  qnum={5}
  total={65}
  question="The images of a website are stored in an S3 bucket in the Tokyo Region and are delivered through Amazon CloudFront. When the first visitor in Paris opens the home page, the images load rather slowly. A few minutes later, the same page opens much faster for other visitors there. What is the most likely reason?"
  options={[
    'The images are now cached at an edge location near Paris',
    'The domain name now points to the Paris Region in DNS',
    'The website has now launched servers in the Paris Region',
    'The images are now replicated to a bucket in the Paris Region',
  ]}
  answer={0}>

**Correct: A**

When CloudFront receives the first request for an image, it fetches the image from the bucket in Tokyo and keeps a cached copy at the **edge location**. Nearby visitors then get the image directly from the edge location and no longer wait for it to travel from Tokyo.

- **DNS points to the Paris Region**: The images in this scenario are stored only in Tokyo, so there is no resource in the Paris Region to point to.
- **Servers in the Paris Region**: CloudFront gets the images from S3, not from servers, and visitors opening a page do not launch servers in another Region.
- **Replication to the Paris Region**: Replication to a bucket in another Region has to be configured beforehand. Visitors opening a page do not trigger it.

AWS documentation: [What is Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)

</Quiz>

<Quiz
  qnum={6}
  total={65}
  question="To bring its mobile game to Europe and South America, a development team reuses its existing configuration and deploys one system in a Region on each continent on the same day. Players on both continents connect to servers that are closer to them. Which advantage of the cloud does this describe best?"
  options={[
    'Stop guessing capacity',
    'Trade fixed expense for variable expense',
    'Benefit from massive economies of scale',
    'Go global in minutes',
  ]}
  answer={3}>

**Correct: D**

Deploying a system quickly in Regions around the world, without building local data centers first, is the advantage to **go global in minutes**. Players who connect to a closer Region also get lower latency.

- **Stop guessing capacity**: This is about adjusting the amount of resources to demand. The question does not mention usage that is hard to predict.
- **Trade fixed expense for variable expense**: This is about costs that follow usage instead of buying equipment first. The question does not mention how the company pays.
- **Economies of scale**: This is about AWS lowering unit prices through the combined usage of many customers. The question does not mention prices.

AWS documentation: [Six advantages of cloud computing](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

</Quiz>

<Quiz
  qnum={7}
  total={65}
  question="The front end of a mobile banking app has been moved to AWS, while the core accounting servers stay in the bank's own data center under the bank's policy. Every transaction exchanges data between the two sides in real time over a dedicated connection. Which deployment model is this?"
  options={[
    'On-premises deployment',
    'Cloud deployment',
    'Hybrid deployment',
    'Multicloud deployment',
  ]}
  answer={2}>

**Correct: C**

When some systems run on AWS and others stay in the company's own data center, and both sides are connected and work together, this is a **hybrid deployment**.

- **On-premises deployment**: In this model, all systems run in the company's own data center, but the front end of the app already runs on AWS.
- **Cloud deployment**: In this model, all systems run in the cloud, but the core accounting servers are still in the bank's data center.
- **Multicloud deployment**: This model uses two or more cloud providers. AWS is the only cloud in this scenario.

AWS documentation: [What is AWS Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html)

</Quiz>

<Quiz
  qnum={8}
  total={65}
  question="In the past, engineers at a ticketing company waited six weeks for a test server. Now they set one up themselves in a few minutes. The number of visitors on the first day of sales cannot be predicted, but the system adds and removes resources automatically according to actual traffic. Which advantages of the cloud does this describe? (Choose TWO)"
  options={[
    'Stop guessing capacity',
    'Benefit from massive economies of scale',
    'Go global in minutes',
    'Increase speed and agility',
    'Stop spending money on data centers',
  ]}
  answer={[0, 3]}>

**Correct: A, D**

Getting a server in a few minutes lets engineers start testing sooner, which is **speed and agility**. When the number of visitors cannot be predicted, resources are still added and removed automatically, which means that the company can **stop guessing capacity**.

- **Economies of scale**: This is about AWS lowering unit prices because it serves many customers. The question does not mention prices.
- **Go global in minutes**: This is about launching quickly in Regions around the world. The question only says that a server is ready quickly and does not mention geography.
- **Stop spending money on data centers**: This is about saving the cost of power, cooling, and hardware maintenance. The question does not mention these tasks.

AWS documentation: [Six advantages of cloud computing](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

</Quiz>

<Quiz
  qnum={9}
  total={65}
  question="A design company rents two servers from a hosting provider. The equipment is in the provider's data center and is maintained by the provider. The company uses the servers over the network and pays a fixed monthly rent. Adding another server requires a new contract and a wait of three weeks. Compared with cloud computing, which characteristic does this arrangement lack most?"
  options={[
    'Using servers without purchasing them',
    'Obtaining or releasing resources at any time',
    'Having the provider maintain the equipment',
    'Using computing resources over the network',
  ]}
  answer={1}>

**Correct: B**

Cloud computing is the **on-demand** delivery of IT resources over the network, with pay-as-you-go pricing. This company must sign a new contract and wait three weeks for one more server, so it cannot get resources right away when it needs them.

- **No purchase of servers**: The two servers are rented, so the company has not purchased any equipment.
- **Maintenance by the provider**: The equipment is already in the provider's data center and maintained by the provider.
- **Use over the network**: The company already uses the two servers over the network, so this characteristic is not missing.

AWS documentation: [Six advantages of cloud computing](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

</Quiz>

<Quiz
  qnum={10}
  total={65}
  question="Before every product demo, a sales team has to create the same set of networks, servers, load balancers, and queues on AWS. After the demo, the team wants to delete the whole set at once, without searching for each resource. Which service is the best fit for creating and managing this set of resources?"
  options={[
    'AWS Systems Manager',
    'AWS Config',
    'AWS CloudFormation',
    'Amazon EC2 Auto Scaling',
  ]}
  answer={2}>

**Correct: C**

**CloudFormation** creates the whole set of resources from a template and manages them together in one **stack**. When the stack is deleted after the demo, its resources are deleted with it by default.

- **AWS Systems Manager**: This service is mainly used to manage servers that already exist, for example to run commands and install patches, not to create networks and queues.
- **AWS Config**: This service records resource configurations and checks them against rules. It does not create or delete whole sets of resources.
- **Amazon EC2 Auto Scaling**: This service adds and removes EC2 instances according to demand. It does not create networks, load balancers, or queues.

AWS documentation: [Managing AWS resources as stacks](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html), [Delete a stack](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html)

</Quiz>

<Quiz
  qnum={11}
  total={65}
  question="An event company developed its own registration system and plans to move it to the cloud. The team will keep changing the code but no longer wants to deal with updates to the operating system and the runtime environment. Which cloud service model fits best?"
  options={[
    'Desktop as a service (DaaS)',
    'Platform as a service (PaaS)',
    'Software as a service (SaaS)',
    'Infrastructure as a service (IaaS)',
  ]}
  answer={1}>

**Correct: B**

The team takes care of its own code only, while the provider maintains the underlying operating system and runtime environment. This is **platform as a service (PaaS)**.

- **Desktop as a service (DaaS)**: This model provides cloud desktops for employees and is not meant for running a registration system.
- **Software as a service (SaaS)**: This model provides finished software from a vendor and cannot run a system that the team develops and keeps changing itself.
- **Infrastructure as a service (IaaS)**: This model provides basic resources such as virtual servers. The team would still update the operating system and the runtime environment itself.

AWS documentation: [What is AWS Elastic Beanstalk (an example of PaaS)](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html)

</Quiz>

<Quiz
  qnum={12}
  total={65}
  question="The self-hosted customer management system of a trading company is outdated. The company decides not to move this software. Instead, it subscribes to an online customer management service from another vendor and imports its customer data. Which migration strategy is this?"
  options={[
    'Repurchase',
    'Rehost',
    'Replatform',
    'Retire',
  ]}
  answer={0}>

**Correct: A**

Giving up the existing software and switching to a different product is **repurchasing**. The new product is often **SaaS**, where the vendor takes care of software updates and servers.

- **Rehost**: This strategy moves the original system to cloud servers as it is, but the company decided not to move this software.
- **Replatform**: This strategy keeps the existing application and replaces only some components with managed services. The company no longer uses the original software.
- **Retire**: This strategy suits systems that are no longer needed. The company still needs customer management, which the new service now provides.

AWS documentation: [About the migration strategies (AWS Prescriptive Guidance)](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)

</Quiz>

<Quiz
  qnum={13}
  total={65}
  question="A team reviews its video transcoding system with the AWS Well-Architected Framework and decides to replace its general purpose instances with a type that has GPUs. Processing time drops from 40 minutes to 5 minutes, and the cost per video stays the same. Which pillar does this improvement match best?"
  options={[
    'Reliability',
    'Operational Excellence',
    'Performance Efficiency',
    'Cost Optimization',
  ]}
  answer={2}>

**Correct: C**

Choosing a better suited resource type for the workload, and finishing the work faster at the same cost, belongs to the **performance efficiency** pillar.

- **Reliability**: This pillar focuses on systems that work correctly and recover from failures. The question does not mention any failure.
- **Operational Excellence**: This pillar focuses on operational processes such as automated deployments, monitoring, and reviews after incidents. What changed here is the type of compute resource.
- **Cost Optimization**: This pillar focuses on avoiding unnecessary spending, but the cost per video did not change.

AWS documentation: [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)

</Quiz>

<Quiz
  qnum={14}
  total={65}
  question="A company's HR system is already spread across three Availability Zones in the Tokyo Region. A new rule requires that the service can be restored within two days, even if the entire Tokyo Region becomes unavailable. The company wants the additional ongoing cost to be as low as possible. Which approach fits best?"
  options={[
    'Spread the system across more Availability Zones',
    'Enable Multi-AZ deployment for the main database',
    'Keep an identical system running in another Region',
    'Copy backups to another Region regularly',
  ]}
  answer={3}>

**Correct: D**

Availability Zones are independent of each other but belong to the same Region. To restore the service when an **entire Region** is unavailable, the backups must be kept in **another Region**. The rule allows two days for recovery, so storing only backups and rebuilding the system when needed costs the least.

- **More Availability Zones**: It protects against the failure of a single Availability Zone, but all of these zones are in the Tokyo Region and are affected when the entire Region is unavailable.
- **Multi-AZ database**: Its standby database is in another Availability Zone of the same Region and cannot take over when the Tokyo Region is unavailable.
- **Identical system in another Region**: It can take over quickly, but the company would pay for a second system all the time. The rule allows two days for recovery, so this speed is not needed.

AWS documentation: [Disaster recovery options in the cloud](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)

</Quiz>

<Quiz
  qnum={15}
  total={65}
  question="The AWS account of a small studio is already three years old. Its monthly usage is very low, and it has not signed any usage commitment. Even so, using AWS is cheaper than buying its own equipment, and unit prices were even reduced in recent years. What explains this best?"
  options={[
    'AWS gives credits to newly created accounts',
    'AWS gives discounts based on the length of a commitment',
    'AWS gives tiered discounts based on account usage',
    'AWS combines the usage of a large number of customers',
  ]}
  answer={3}>

**Correct: D**

AWS combines the usage of a large number of customers, which lowers the unit cost of purchasing and operations and can be reflected in prices. This is **economies of scale**, and customers with low usage and no commitment benefit as well.

- **Credits for new accounts**: These credits are for new accounts that try out AWS, but this account is already three years old.
- **Commitment discounts**: Savings Plans and Reserved Instances require a commitment of one or three years. This studio has not signed any commitment.
- **Tiered discounts**: Accounts with very high usage reach price tiers with lower unit prices, but the usage of this studio is very low.

AWS documentation: [Six advantages of cloud computing](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html), [AWS Cloud Economics](https://aws.amazon.com/economics/)

</Quiz>

<Quiz
  qnum={16}
  total={65}
  question="A team has two requirements. While a Java application is running, it must save reports to Amazon S3. A scheduled script on a company server must stop EC2 instances every day after work. Which two ways of accessing AWS fit best? (Choose TWO)"
  options={[
    'AWS SDK',
    'AWS Management Console',
    'AWS CloudFormation',
    'AWS CloudShell',
    'AWS CLI',
  ]}
  answer={[0, 4]}>

**Correct: A, E**

The **AWS SDK** lets code in languages such as Java call AWS services directly. The **AWS CLI** lets scripts control AWS with commands, which suits scheduled jobs on a server. Both are ways to access AWS programmatically.

- **AWS Management Console**: It is a web interface operated by people. Applications and scheduled scripts cannot use it directly.
- **AWS CloudFormation**: It creates and updates sets of resources from templates. It is not meant for saving files while an application runs or for stopping instances every day.
- **AWS CloudShell**: It is an interactive terminal that opens in the browser. It cannot run a scheduled script on a company server.

AWS documentation: [What is the AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html), [Authentication and access using AWS SDKs and tools](https://docs.aws.amazon.com/sdkref/latest/guide/access.html)

</Quiz>

## Part 2  Security and Compliance

<Quiz
  qnum={17}
  total={65}
  question="While preparing audit documents, a company sorts controls into three groups: those that AWS is responsible for, those that the company is responsible for, and those that both must carry out within their own scope. According to the shared responsibility model, which item belongs to the third group?"
  options={[
    'Security awareness training for employees',
    'Assignment of permissions to IAM users',
    'Physical access control at data centers',
    'Classification of the company\'s data',
  ]}
  answer={0}>

**Correct: A**

These are called **shared controls**: AWS trains its own employees, and customers must train theirs. Patch management also belongs to this group: AWS patches the infrastructure, and customers patch their own guest operating systems.

- **IAM permission assignment**: AWS provides IAM as a feature, but the company decides who gets which permissions and is responsible for that.
- **Data center access control**: Physical and environmental controls at AWS data centers are entirely the responsibility of AWS. The company does not carry them out.
- **Data classification**: The data belongs to the company, which decides for itself what is confidential, so the company is responsible.

AWS documentation: [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={18}
  total={65}
  question="A company has just created a new S3 bucket, has kept all default settings, and is about to store customer contract files in it. According to the shared responsibility model, which protection task must the company still take care of itself?"
  options={[
    'Block public access to the bucket',
    'Enable server-side encryption for the bucket',
    'Replicate the files across Availability Zones',
    'Define which employees can read the files',
  ]}
  answer={3}>

**Correct: D**

By default, a new bucket encrypts objects and blocks public access, and the data is stored across several Availability Zones. AWS cannot decide who may use the files, so configuring **access permissions** remains **the customer's responsibility**.

- **Block public access**: The Block Public Access settings are turned on by default for a new bucket.
- **Enable server-side encryption**: A new bucket encrypts stored objects with SSE-S3 by default, so the company does not have to enable it.
- **Replicate across Availability Zones**: The default storage class, S3 Standard, already stores data across several Availability Zones.

AWS documentation: [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/), [Default encryption for S3 buckets](https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html)

</Quiz>

<Quiz
  qnum={19}
  total={65}
  question="A small company has only one AWS account and only one IAM administrator. While cleaning up permissions, she accidentally removed her own administrator policy, and now no IAM identity can change permissions. What should the company do?"
  options={[
    'Sign in as the root user',
    'Create a new IAM administrator',
    'Open an AWS Support case',
    'Use access keys and the AWS CLI',
  ]}
  answer={0}>

**Correct: A**

The **root user** has complete access to the account, is not limited by IAM policies, and can attach the administrator policy to her again. The root user should not be used for everyday work, but this is one of the few tasks that **require it**.

- **New IAM administrator**: Creating a user and granting it permissions also requires IAM permissions, which no IAM identity has now.
- **AWS Support case**: Customers manage the IAM permissions in their own account. The company can restore them itself and does not need to wait for a support case.
- **Access keys and the AWS CLI**: Her access keys represent the same IAM user and have the same permissions as her console sign-in, so they cannot change policies either.

AWS documentation: [AWS account root user](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html)

</Quiz>

<Quiz
  qnum={20}
  total={65}
  question="Every week, an external analyst downloads sales data from an S3 bucket, processes it, and saves a report back to the same bucket. According to the principle of least privilege, which permission should the analyst receive?"
  options={[
    'Read access to this bucket',
    'Read access to all buckets',
    'Read and write access to this bucket',
    'Read and write access to all buckets',
  ]}
  answer={2}>

**Correct: C**

**Least privilege** means exactly the permissions that the work requires, not as few as possible. The analyst downloads data and also saves a report, so read and write access is needed, limited to this one bucket.

- **Read access to this bucket**: The scope is the narrowest, but the analyst could not save the report back to the bucket, so the work could not be done.
- **Read access to all buckets**: This opens buckets that are not needed, and the analyst still could not save the report.
- **Read and write access to all buckets**: This is enough for the work, but it also opens other buckets that are not used and goes beyond what the work requires.

AWS documentation: [Security best practices in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

</Quiz>

<Quiz
  qnum={21}
  total={65}
  question="To process health data of patients in the United States on AWS, a healthcare software company must first enter into a Business Associate Addendum (BAA) with AWS, as required by HIPAA. Which service lets the company review and accept this agreement online?"
  options={[
    'AWS Marketplace',
    'AWS License Manager',
    'AWS Support',
    'AWS Artifact',
  ]}
  answer={3}>

**Correct: D**

Besides providing AWS compliance reports, **AWS Artifact** is also used to review, accept, and manage **agreements** with AWS, such as the BAA.

- **AWS Marketplace**: This is where customers buy software from third-party vendors. Its terms are with the software sellers and are not regulatory agreements with AWS.
- **AWS License Manager**: This service tracks the number and use of software licenses, such as database licenses that a company already owns. It does not handle regulatory agreements with AWS.
- **AWS Support**: This service is used to open billing and technical cases. The company can review and accept this agreement by itself, without opening a case.

AWS documentation: [AWS Artifact](https://aws.amazon.com/artifact/)

</Quiz>

<Quiz
  qnum={22}
  total={65}
  question="A security team suspects that external addresses keep trying to connect to the company's EC2 instances. The team wants to know which IP addresses these connections come from and whether they are accepted or rejected. Which type of record should the team use?"
  options={[
    'AWS CloudTrail events',
    'S3 server access logs',
    'VPC Flow Logs',
    'AWS Config configuration history',
  ]}
  answer={2}>

**Correct: C**

**VPC Flow Logs** record IP traffic to and from network interfaces, including source and destination addresses, ports, and whether the traffic was accepted or rejected.

- **AWS CloudTrail events**: These records show who performed which API actions in the account, such as launching or deleting an instance. They do not include the network traffic sent to instances.
- **S3 server access logs**: These records show requests to S3 buckets and do not include traffic to EC2 instances.
- **AWS Config configuration history**: These records show changes to resource configurations, such as when security group rules were changed. They do not include actual connections.

AWS documentation: [Logging IP traffic using VPC Flow Logs](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html)

</Quiz>

<Quiz
  qnum={23}
  total={65}
  question="An auditor wants to know which encryption and public access settings an S3 bucket had on the 15th of last month, and wants to compare them with the current settings. The required services were enabled in the account six months ago. Which service is the best place to look this up?"
  options={[
    'AWS CloudTrail',
    'AWS Config',
    'Amazon Macie',
    'AWS Trusted Advisor',
  ]}
  answer={1}>

**Correct: B**

**AWS Config** records changes to the configuration of resources, so the auditor can look up the settings at a point in time and compare them with the current ones.

- **AWS CloudTrail**: It records who called which API and when. It does not directly show the complete settings of the bucket on a given day.
- **Amazon Macie**: It finds sensitive data in S3 objects. It does not keep the settings that the bucket had on a past day.
- **AWS Trusted Advisor**: It checks the current state against AWS best practices. It cannot show the settings of a past day.

AWS documentation: [What is AWS Config](https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html)

</Quiz>

<Quiz
  qnum={24}
  total={65}
  question="A ticketing website is delivered through Amazon CloudFront. When ticket sales open, a few IP addresses each send more than a thousand HTTP requests per minute to the login page. The team wants to block sources that send too many requests automatically, while other buyers continue as usual. Which service is the best fit?"
  options={[
    'AWS WAF',
    'Security group',
    'AWS Shield Standard',
    'Amazon GuardDuty',
  ]}
  answer={0}>

**Correct: A**

**AWS WAF** inspects the HTTP requests sent to CloudFront and can use a **rate-based rule** to block sources automatically when they send too many requests in a short time.

- **Security group**: It has allow rules based on source address and port. It does not count requests, and it cannot be attached to CloudFront.
- **AWS Shield Standard**: It protects automatically against common network and transport layer DDoS attacks. It cannot set a request limit per source for the login page.
- **Amazon GuardDuty**: It analyzes account and network activity and raises alerts. It does not stop requests to the website itself.

AWS documentation: [Using rate-based rule statements in AWS WAF](https://docs.aws.amazon.com/waf/latest/developerguide/waf-rate-based-rules.html)

</Quiz>

<Quiz
  qnum={25}
  total={65}
  question="A local club runs its event website behind an Application Load Balancer. The team is worried about common DDoS attacks, but it has no extra budget and does not need experts to help it respond. Which choice is the best fit?"
  options={[
    'AWS WAF',
    'AWS Shield Standard',
    'AWS Shield Advanced',
    'AWS Network Firewall',
  ]}
  answer={1}>

**Correct: B**

**AWS Shield Standard** protects all AWS customers automatically at no additional charge and defends against common network and transport layer DDoS attacks.

- **AWS WAF**: It filters HTTP requests with rules and charges for rules and requests, while the club has no extra budget.
- **AWS Shield Advanced**: It adds advanced detection and a specialized response team, but it has a high fixed monthly fee, beyond the budget of this club.
- **AWS Network Firewall**: It inspects traffic that enters and leaves a VPC and charges for endpoint hours and traffic, while the club has no extra budget.

AWS documentation: [How AWS Shield and Shield Advanced work](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html)

</Quiz>

<Quiz
  qnum={26}
  total={65}
  question="A small team wants to keep ordinary application settings in one central place, such as a partner's web address and the number of items shown per page, for several EC2 instances to read. These values are not confidential and do not need automatic rotation, and the team wants the lowest cost. Which choice is the best fit?"
  options={[
    'Parameter Store',
    'AWS KMS',
    'Secrets Manager',
    'AWS Config',
  ]}
  answer={0}>

**Correct: A**

**Parameter Store** is a capability of AWS Systems Manager. It is a good place for ordinary settings, and standard parameters have no additional charge. **Automatic rotation** is not needed here, so there is no reason to choose a more expensive service.

- **AWS KMS**: It creates and manages encryption keys. It is not a place to store application settings.
- **Secrets Manager**: It suits passwords and API keys that need automatic rotation, and it charges per secret each month, so it does not have the lowest cost.
- **AWS Config**: It records configuration changes of AWS resources. It does not store an application's own settings.

AWS documentation: [AWS Systems Manager Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html), [What is AWS Secrets Manager](https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html)

</Quiz>

<Quiz
  qnum={27}
  total={65}
  question="Financial regulations in one country require banks to keep their encryption keys in dedicated hardware that is not shared with other customers. A bank is preparing to move its systems to AWS. Which service is the best fit for keeping the keys?"
  options={[
    'AWS KMS',
    'AWS Secrets Manager',
    'AWS Certificate Manager',
    'AWS CloudHSM',
  ]}
  answer={3}>

**Correct: D**

**AWS CloudHSM** provides **hardware security modules (HSMs)** that are dedicated to a single customer, who manages the keys inside them.

- **AWS KMS**: It suits most encryption needs, but by default customers share hardware security modules that AWS manages, which does not meet the requirement for dedicated hardware.
- **AWS Secrets Manager**: It stores and rotates secrets such as passwords and API keys. It does not offer dedicated cryptographic hardware.
- **AWS Certificate Manager**: It issues and renews TLS certificates for websites. It does not offer dedicated hardware for the bank's keys.

AWS documentation: [AWS CloudHSM clusters](https://docs.aws.amazon.com/cloudhsm/latest/userguide/clusters.html), [AWS KMS key stores](https://docs.aws.amazon.com/kms/latest/developerguide/key-store-overview.html)

</Quiz>

<Quiz
  qnum={28}
  total={65}
  question="Over the years, an insurance company has collected a large number of files in more than a thousand S3 buckets. Before a privacy audit, the team wants to know which files contain customers' credit card numbers. Which service is the best fit?"
  options={[
    'AWS Config',
    'Amazon GuardDuty',
    'Amazon Macie',
    'Amazon Inspector',
  ]}
  answer={2}>

**Correct: C**

**Amazon Macie** analyzes the content of S3 objects and finds **sensitive data** such as credit card numbers, names, and addresses.

- **AWS Config**: It records the configuration of the buckets and evaluates compliance. It does not read the content of files.
- **Amazon GuardDuty**: It detects suspicious activity and malware. It does not identify credit card numbers in files.
- **Amazon Inspector**: It scans EC2 instances, container images, and Lambda functions for software vulnerabilities. It does not look for credit card numbers in S3 files.

AWS documentation: [Using managed data identifiers in Amazon Macie](https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html)

</Quiz>

<Quiz
  qnum={29}
  total={65}
  question="A security team has just enabled Amazon GuardDuty in all accounts. Which of the following situations is it most likely to raise an alert about?"
  options={[
    'An S3 bucket has files that contain unmasked credit card numbers',
    'An EC2 instance starts connecting to a known malicious domain',
    'An EBS volume does not have the tags required by company policy',
    'An EC2 instance runs an old package with known vulnerabilities',
  ]}
  answer={1}>

**Correct: B**

**Amazon GuardDuty** provides **threat detection**. It continuously analyzes CloudTrail events, VPC Flow Logs, and DNS queries to find suspicious activity, such as an instance that connects to a malicious domain.

- **Credit card numbers in files**: Identifying sensitive data in S3 files is the job of Amazon Macie.
- **Missing required tags**: AWS Config rules are the right tool for checking whether resources follow company policy.
- **Old package with vulnerabilities**: This is a weakness in the software itself, which Amazon Inspector scans for.

AWS documentation: [What is Amazon GuardDuty](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html)

</Quiz>

<Quiz
  qnum={30}
  total={65}
  question="A company asks an accounting firm to review its AWS resources for two weeks. The firm already has its own AWS account, and the company does not want to hand out any passwords or long-term access keys. Which approach fits best?"
  options={[
    'Create an IAM user with a console password and enable MFA',
    'Create an IAM role that the firm\'s AWS account can assume',
    'Create an IAM user with access keys and rotate them regularly',
    'Invite the firm to join the company\'s organization in AWS Organizations',
  ]}
  answer={1}>

**Correct: B**

People at the firm can assume this **IAM role** from their own account and receive **temporary credentials** that expire automatically. The company hands out no passwords or keys, and it can simply delete the role after the review.

- **Password with MFA**: MFA makes signing in safer, but the company still has to hand a password to the firm.
- **Rotated access keys**: Rotation shortens the life of each key, but the firm still receives long-term credentials.
- **Join AWS Organizations**: This brings the firm's account under the billing and policies of the company, but it gives the firm no permission to view the company's resources.

AWS documentation: [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html), [Cross account resource access in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html)

</Quiz>

<Quiz
  qnum={31}
  total={65}
  question="A company manages several accounts with AWS Organizations, and the service control policy (SCP) of the test account allows all services. An administrator has just created an IAM user for a new colleague in the test account and has not configured anything else. The new colleague cannot use Amazon S3. What should be done?"
  options={[
    'Attach a policy that allows S3 to the colleague\'s IAM user',
    'Move the test account to an organizational unit (OU) without limits',
    'Add a statement that allows S3 to the SCP of the test account',
    'Register an MFA device for the colleague in the test account',
  ]}
  answer={0}>

**Correct: A**

An **SCP** only sets the upper limit of permissions in an account and does not grant any. A new IAM user has no permissions by default, so an **IAM policy** that allows S3 must be attached as well.

- **Move to another OU**: The current SCP does not block S3. In another OU, the colleague's IAM user still has no permissions.
- **Allow S3 in the SCP**: The current SCP already allows all services. One more allow statement gives the colleague no permissions.
- **Register an MFA device**: MFA strengthens authentication at sign-in. It does not add permissions to an IAM user.

AWS documentation: [Service control policies (SCPs)](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)

</Quiz>

<Quiz
  qnum={32}
  total={65}
  question="An employee lost a phone with an authenticator app that generates the codes needed to sign in to the AWS console. The employee's password and access keys have not been leaked. What should the administrator do first?"
  options={[
    'Remove the current IAM policies and assign permissions again',
    'Deactivate the old MFA device and register a new device',
    'Reset the console password and require a change at sign-in',
    'Deactivate the current access keys and create new ones',
  ]}
  answer={1}>

**Correct: B**

**MFA** asks for a second proof besides the password, which is the app on the phone in this case. After the administrator **deactivates the lost device**, whoever finds the phone can no longer use its codes. With a new device registered, the employee can sign in normally again.

- **Assign permissions again**: The employee's permissions are not the problem, and assigning them again does not disable the lost device.
- **Reset the password**: The password has not leaked. After a reset, signing in still requires a code from the lost phone.
- **Deactivate access keys**: This is the response to a leaked key, but this employee's access keys have not been leaked.

AWS documentation: [Using a virtual MFA device](https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html), [DeactivateMFADevice](https://docs.aws.amazon.com/IAM/latest/APIReference/API_DeactivateMFADevice.html)

</Quiz>

<Quiz
  qnum={33}
  total={65}
  question="An online store processes credit card payments on AWS and is going through a PCI DSS audit. The auditor asks for proof of two things: first, how access permissions are set in the application; second, how the data center that holds the data destroys retired hard drives. For which of them can the store rely on the audit reports of AWS?"
  options={[
    'For both of them',
    'Only for the first one',
    'Only for the second one',
    'For neither of them',
  ]}
  answer={2}>

**Correct: C**

Compliance also follows the **shared responsibility model**. AWS is responsible for the controls of data centers and hardware, and the **audit reports of AWS** describe them. The store sets the permissions in its application and must prove them itself. The certification of AWS does not make the store's application compliant.

- **For both**: The audit reports of AWS do not cover the store's own application, so the store must prove its access permissions.
- **Only for the first**: This is the wrong way around. The store sets the access permissions itself, and the audit reports of AWS cover data centers and hardware.
- **For neither**: The store has no access to AWS data centers, and the audit reports of AWS are what describes how hard drives are destroyed.

AWS documentation: [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={34}
  total={65}
  question="A team installed MySQL itself on two EC2 instances, one serving requests and the other on standby. It now moves to a Multi-AZ deployment of Amazon RDS for MySQL. Which two tasks move from the team to AWS after the migration? (Choose TWO)"
  options={[
    'Configuring the security group rules',
    'Failing over to the standby database',
    'Replacing failed disks in the data center',
    'Installing the database engine software',
    'Designing table columns and indexes',
  ]}
  answer={[1, 3]}>

**Correct: B, D**

**What AWS is responsible for depends on the service.** With a managed service such as RDS, AWS takes care of patching the operating system and installing the database software, and in a Multi-AZ deployment it also switches to the standby database automatically after a failure. The team still decides who can connect and how the data is designed.

- **Security group rules**: On RDS, the team still configures which sources can connect to the database.
- **Replacing failed disks**: AWS was already responsible for the physical hardware when the team used EC2, so nothing changes.
- **Table design**: The team remains responsible for the content and structure of the database. RDS does not design them.

AWS documentation: [What is Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html), [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={35}
  total={65}
  question="Monitoring shows that one external IP address keeps scanning many ports on several EC2 instances in a public subnet. The team wants to block all traffic from this address while other visitors can still connect normally. Which one is the best fit?"
  options={[
    'Security group',
    'Network ACL',
    'AWS Shield Standard',
    'AWS WAF',
  ]}
  answer={1}>

**Correct: B**

A **network ACL** applies to the whole subnet and supports **deny rules**, so it can block all traffic from a specific IP address to these EC2 instances.

- **Security group**: It has only allow rules, so it cannot explicitly deny this one address while it stays open to other visitors.
- **AWS Shield Standard**: It protects against common DDoS attacks automatically. The team cannot tell it which IP address to block.
- **AWS WAF**: It filters HTTP requests to resources such as CloudFront or an Application Load Balancer. It does not handle traffic that scans the ports of EC2 instances directly.

AWS documentation: [Control subnet traffic with network access control lists](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html), [Compare security groups and network ACLs](https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html)

</Quiz>

## Part 3  Technology and Services

<Quiz
  qnum={36}
  total={65}
  question="A news website stores its photos in Amazon S3. Many readers open every photo on every day of the year, and the photos must appear immediately. Which storage class has the lowest overall cost?"
  options={[
    'S3 Intelligent-Tiering',
    'S3 Standard',
    'S3 Standard-IA',
    'S3 Glacier Instant Retrieval',
  ]}
  answer={1}>

**Correct: B**

**S3 Standard** has a higher storage price but no **retrieval fee**, so it is the most economical choice for objects that are read often.

- **S3 Intelligent-Tiering**: It suits objects whose access frequency changes or cannot be predicted. These photos stay popular, so they do not move to a cheaper tier, and there is usually an extra monitoring fee.
- **S3 Standard-IA**: Its storage price is lower, but every read adds a retrieval fee based on the amount of data. It suits data that is not accessed often.
- **S3 Glacier Instant Retrieval**: It also returns data immediately, but its retrieval fee is high. It suits archived data that is accessed about once a quarter.

AWS documentation: [Understanding and managing Amazon S3 storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)

</Quiz>

<Quiz
  qnum={37}
  total={65}
  question="A research team has a simulation program that is already packaged as a container. It runs once a day and computes continuously for about 3 hours each time. The team does not want to maintain servers or pay for idle time. Which compute service is the best fit?"
  options={[
    'AWS Fargate',
    'AWS Lambda',
    'Amazon Lightsail',
    'Amazon EC2',
  ]}
  answer={0}>

**Correct: A**

**AWS Fargate** runs containers without servers to manage. It charges for the resources used **while the container runs**, and it can run for 3 hours without a break.

- **AWS Lambda**: It also needs no server management, but the maximum duration of a single run is shorter than 3 hours.
- **Amazon Lightsail**: It has a fixed monthly price, so the team would also pay for the time when the program is not running.
- **Amazon EC2**: It can run the program, but the team would have to maintain the operating system of the instances.

AWS documentation: [AWS Fargate for Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html), [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)

</Quiz>

<Quiz
  qnum={38}
  total={65}
  question="A factory has software that monitors its machines. Installing it requires changes to the operating system kernel, and the factory must also decide when the system is updated. The software runs all year without interruption. Which compute service is the best fit?"
  options={[
    'AWS Batch',
    'AWS Fargate',
    'AWS Lambda',
    'Amazon EC2',
  ]}
  answer={3}>

**Correct: D**

**Amazon EC2** provides virtual servers on which the customer **controls the operating system**, including the kernel and the time of updates. In return, the customer is also responsible for patching.

- **AWS Batch**: It schedules and runs batch jobs that come to an end. It does not suit software that runs all year without interruption.
- **AWS Fargate**: It runs containers. AWS manages the underlying host and its kernel, and the factory cannot change them.
- **AWS Lambda**: It runs function code. AWS manages the underlying operating system, and the kernel cannot be changed.

AWS documentation: [Amazon EC2 instance types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html), [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={39}
  total={65}
  question="The inventory system of a retailer uses an Oracle database. The team wants to move this database to AWS without changing the engine and does not want to manage the server on its own. Which service is the best fit?"
  options={[
    'Amazon Aurora',
    'Amazon DynamoDB',
    'Amazon RDS',
    'Amazon EC2',
  ]}
  answer={2}>

**Correct: C**

**Amazon RDS** is a managed relational database service. It supports engines such as **Oracle**, SQL Server, MySQL, and PostgreSQL. AWS manages the server and takes care of backups and patching.

- **Amazon Aurora**: It is also a managed relational database, but it is compatible only with MySQL and PostgreSQL, so the team would have to change the engine.
- **Amazon DynamoDB**: It is a NoSQL database and cannot run Oracle, so the inventory system would have to be rewritten.
- **Amazon EC2**: The team could install Oracle on it, but would have to manage the server on its own, including backups and patching.

AWS documentation: [What is Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html), [What is Amazon Aurora?](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html)

</Quiz>

<Quiz
  qnum={40}
  total={65}
  question="A mobile game has to store the inventory of every player for the long term. Each type of item has different fields, the program reads and writes data only by player ID, and the number of players may jump overnight. The team does not want to manage database servers. Which service is the best fit?"
  options={[
    'Amazon DynamoDB',
    'Amazon ElastiCache',
    'Amazon Redshift',
    'Amazon Aurora',
  ]}
  answer={0}>

**Correct: A**

**Amazon DynamoDB** is a serverless **NoSQL database**. Every record can have different fields, reads and writes are fast when the player ID is the key, and it can scale automatically with traffic.

- **Amazon ElastiCache**: It mainly keeps popular data in memory to speed up reads. Using it to store the data of all players for the long term is not economical.
- **Amazon Redshift**: It is a data warehouse for analyzing large amounts of historical data. It does not suit the frequent single reads and writes of a game.
- **Amazon Aurora**: It is a relational database that suits systems with fixed columns and queries across tables. This game has neither need.

AWS documentation: [What is Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html)

</Quiz>

<Quiz
  qnum={41}
  total={65}
  question="A supermarket chain wants to bring together ten years of sales records from all its stores. Every day, analysts run complex aggregate queries over billions of records to create reports that span several years. Which database service is the best fit?"
  options={[
    'Amazon Redshift',
    'Amazon Aurora',
    'Amazon DynamoDB',
    'Amazon ElastiCache',
  ]}
  answer={0}>

**Correct: A**

**Amazon Redshift** is a **data warehouse** designed for aggregating and analyzing large amounts of historical data.

- **Amazon Aurora**: It suits frequent small transactions such as checkouts. It is not designed for complex aggregation over billions of records.
- **Amazon DynamoDB**: It suits fast reads and writes of single records by key. It does not suit complex aggregation over large amounts of data.
- **Amazon ElastiCache**: It keeps frequently used data in memory to speed up reads. It is not meant for collecting and analyzing years of records.

AWS documentation: [Amazon Redshift Database Developer Guide](https://docs.aws.amazon.com/redshift/latest/dg/welcome.html)

</Quiz>

<Quiz
  qnum={42}
  total={65}
  question="All servers of a multiplayer game are in the Tokyo Region, and the real-time actions of the players are sent over UDP. Players in Europe complain about high latency, but the team does not plan to add servers in Europe for now. Which service is the best fit?"
  options={[
    'Amazon Route 53',
    'Elastic Load Balancing',
    'Amazon CloudFront',
    'AWS Global Accelerator',
  ]}
  answer={3}>

**Correct: D**

**AWS Global Accelerator** supports TCP and UDP. Traffic enters the **AWS global network** at the edge location closest to the player and travels to the servers in Tokyo, usually with lower and more stable latency.

- **Amazon Route 53**: It translates domain names into IP addresses. It does not change the network path that the game traffic takes.
- **Elastic Load Balancing**: It distributes traffic among servers in one Region. It does not improve the connection from Europe to Tokyo.
- **Amazon CloudFront**: It suits HTTP content such as web pages and videos. It cannot forward the UDP traffic of this game.

AWS documentation: [AWS Global Accelerator FAQs](https://aws.amazon.com/global-accelerator/faqs/)

</Quiz>

<Quiz
  qnum={43}
  total={65}
  question="A company runs its website in the Tokyo Region and has a standby environment in the Osaka Region. When the Tokyo Region is unavailable, users who enter the same web address must reach the environment in Osaka. Which service is the best fit?"
  options={[
    'Elastic Load Balancing',
    'Amazon Route 53',
    'Amazon EC2 Auto Scaling',
    'AWS Transit Gateway',
  ]}
  answer={1}>

**Correct: B**

**Amazon Route 53** is the **DNS** service of AWS. Combined with health checks, it points the same domain name to Osaka when the environment in Tokyo fails.

- **Elastic Load Balancing**: It distributes traffic within one Region. When the Tokyo Region is unavailable, the load balancer there cannot take users to Osaka.
- **Amazon EC2 Auto Scaling**: It adds and removes instances within one Region. It does not change which environment the web address points to.
- **AWS Transit Gateway**: It connects VPCs and on-premises networks. It does not direct the users of a website to a standby environment.

AWS documentation: [Failover routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-failover.html), [Creating Amazon Route 53 health checks](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html)

</Quiz>

<Quiz
  qnum={44}
  total={65}
  question="A website always uses three EC2 instances, which offer plenty of capacity. However, whenever one of them fails, some users see an error page. The team wants requests to go to the other healthy instances automatically. Which service is the best fit?"
  options={[
    'Amazon EC2 Auto Scaling',
    'Elastic Load Balancing',
    'Amazon CloudFront',
    'Amazon CloudWatch',
  ]}
  answer={1}>

**Correct: B**

**Elastic Load Balancing** performs **health checks** continuously. It distributes requests to healthy instances and stops sending them to the one that failed.

- **Amazon EC2 Auto Scaling**: It can add a new instance to replace the failed one, but it does not decide which instance receives each request.
- **Amazon CloudFront**: It caches content close to the users. It does not distribute requests among the three EC2 instances.
- **Amazon CloudWatch**: It can raise an alarm when an instance has a problem, but it does not change where requests go.

AWS documentation: [Health checks for your target groups](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html)

</Quiz>

<Quiz
  qnum={45}
  total={65}
  question="A marathon opens online registration once a year. This year it opens next Monday at 9 a.m. Last year the number of Amazon EC2 instances began to increase only after the traffic had arrived, and the website was almost unusable for the first half hour. This time the organizer wants enough instances to be ready before registration opens and wants them to be reduced automatically afterward. Which scaling method should be used?"
  options={[
    'Adjust the instance count at scheduled times',
    'Have an administrator adjust the instance count',
    'Adjust the instance count by CPU utilization',
    'Adjust the instance count by a traffic forecast',
  ]}
  answer={0}>

**Correct: A**

When the time of a peak is known in advance, **scheduled scaling** is a good fit. It adds instances before 9 a.m. and removes them on schedule after registration ends.

- **Manual adjustment**: The count could be raised by hand before the opening, but someone would also have to lower it afterward, which does not meet the need for automatic reduction.
- **Adjusting by CPU utilization**: It starts to add instances only after traffic arrives and utilization rises, so the problem of last year would happen again.
- **Adjusting by a traffic forecast**: The forecast is based on patterns that repeat daily or weekly in recent traffic. It cannot foresee a peak that occurs once a year.

AWS documentation: [Scheduled scaling for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html), [Predictive scaling for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html)

</Quiz>

<Quiz
  qnum={46}
  total={65}
  question="An online store uses five servers to process orders, and each order needs to be processed by only one of them. During a sale there are too many orders, so those that cannot be processed in time must be kept until a server becomes free and fetches them. Which service is the best fit to place between the website and these servers?"
  options={[
    'Amazon EventBridge',
    'Elastic Load Balancing',
    'Amazon SNS',
    'Amazon SQS',
  ]}
  answer={3}>

**Correct: D**

**Amazon SQS** keeps the orders in a **queue**, and servers fetch and process them when they are free. When too many orders arrive at once, they simply wait in the queue a little longer.

- **Amazon EventBridge**: It pushes events to the targets that its rules specify. The servers cannot fetch orders from it when they are free.
- **Elastic Load Balancing**: It immediately forwards each request to one of the servers and does not store orders while the servers are busy.
- **Amazon SNS**: It immediately sends a copy of every order to all subscribed servers and does not keep orders until a server fetches them.

AWS documentation: [Amazon SQS Developer Guide](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)

</Quiz>

<Quiz
  qnum={47}
  total={65}
  question="An online store wants to send a confirmation email after each order is placed. The email contains the store logo and the purchase details of that customer, and customers must not be required to subscribe first. Which service is the best fit?"
  options={[
    'Amazon EventBridge',
    'Amazon SQS',
    'Amazon SES',
    'Amazon SNS',
  ]}
  answer={2}>

**Correct: C**

**Amazon SES** is a service for sending email. It can send HTML emails with images and layout, and the content of each email can be different for each customer.

- **Amazon EventBridge**: It can trigger other services when an order is placed, but it does not create or send the email itself.
- **Amazon SQS**: It stores messages until a program fetches them. It does not send email.
- **Amazon SNS**: Its emails are plain text only, and recipients must confirm a subscription first. It suits notifying a fixed group of people.

AWS documentation: [Amazon SES Developer Guide](https://docs.aws.amazon.com/ses/latest/DeveloperGuide/Welcome.html)

</Quiz>

<Quiz
  qnum={48}
  total={65}
  question="A hotel booking website keeps its data in MySQL on premises and is now moving to Amazon Aurora. The website will keep writing new bookings during the move, and it can be down for only a few minutes at the switchover. Which service is the best fit?"
  options={[
    'AWS Transfer Family',
    'AWS Application Migration Service',
    'AWS Database Migration Service',
    'AWS DataSync',
  ]}
  answer={2}>

**Correct: C**

**AWS Database Migration Service (AWS DMS)** first moves the existing data and then keeps copying the changes that are written during the move, so the switchover needs only a short downtime.

- **AWS Transfer Family**: It lets partners transfer files to Amazon S3 or Amazon EFS over protocols such as SFTP. It does not write data to Aurora.
- **AWS Application Migration Service**: It moves entire servers unchanged to Amazon EC2. That does not bring the data from MySQL into Aurora.
- **AWS DataSync**: It copies files between storage systems. It cannot keep Aurora in sync with bookings that are still being written.

AWS documentation: [What is AWS Database Migration Service](https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html), [Creating tasks for ongoing replication using AWS DMS](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html)

</Quiz>

<Quiz
  qnum={49}
  total={65}
  question="The sales data of a restaurant chain has already been cleaned and is stored in Amazon S3. Ten area managers want to view charts in a browser and filter by branch themselves, but they cannot write SQL. Which service is the best fit?"
  options={[
    'Amazon Athena',
    'AWS Glue',
    'Amazon Redshift',
    'Amazon Quick Sight',
  ]}
  answer={3}>

**Correct: D**

**Amazon Quick Sight** is a business intelligence service. It turns data from sources such as S3 into **interactive dashboards** that users can view and filter in a browser.

- **Amazon Athena**: It queries data in S3 with SQL and returns tables. The managers cannot write SQL, and they want charts.
- **AWS Glue**: It cleans and transforms data, and this sales data has already been cleaned.
- **Amazon Redshift**: It is a data warehouse for analyzing large amounts of data with SQL, so it does not suit managers who cannot write SQL.

AWS documentation: [Amazon Quick Sight User Guide](https://docs.aws.amazon.com/quicksight/latest/user/welcome.html)

</Quiz>

<Quiz
  qnum={50}
  total={65}
  question="When a development team hands container images to the operations staff, the versions are often mixed up. The company wants the test and production environments to get a specified version of an image from the same place, with access limited to the company. Which service is the best fit?"
  options={[
    'Amazon ECR',
    'Amazon ECS',
    'AWS Fargate',
    'Amazon EKS',
  ]}
  answer={0}>

**Correct: A**

**Amazon ECR** provides private **repositories** for container images. Each version is identified by a tag, and every environment can get the same image from there.

- **Amazon ECS**: It decides where containers run and how many copies run. The images still have to be stored somewhere else.
- **AWS Fargate**: It provides the compute to run containers without servers for the team to manage, but it does not store images.
- **Amazon EKS**: It runs Kubernetes clusters that manage containers. It does not store the versions of an image.

AWS documentation: [What is Amazon ECR](https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html)

</Quiz>

<Quiz
  qnum={51}
  total={65}
  question="A company uses AWS CloudTrail to keep a long-term record of the activity in its account. The operations manager lists five tasks. Which two can be done directly with these records? (Choose TWO)"
  options={[
    'Notify on-duty staff when CPU utilization is too high',
    'Find out who terminated an Amazon EC2 instance',
    'Find out which resources an access key has created',
    'Learn which resources AWS maintenance will affect',
    'Search the error messages written by an application',
  ]}
  answer={[1, 2]}>

**Correct: B, C**

**AWS CloudTrail** records **who performed which action on which resource, and when**. It can therefore show who terminated an instance and list the resources that an access key has created.

- **CPU utilization notification**: This calls for Amazon CloudWatch metrics and alarms. CloudTrail records actions taken in AWS, not performance figures.
- **Effect of AWS maintenance**: Such notices appear in the AWS Health Dashboard. CloudTrail records only actions that have already taken place in the account.
- **Application error messages**: Messages that a program writes can be sent to Amazon CloudWatch Logs and searched there. CloudTrail does not collect them.

AWS documentation: [AWS CloudTrail User Guide](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html)

</Quiz>

<Quiz
  qnum={52}
  total={65}
  question="An animation studio renders images on EC2 instances. Rendering creates many temporary files, and the faster they can be read and written, the better. After rendering, the files are of no use and can be recreated if lost, and the studio does not want to pay separately for storing them. Where should the temporary files be placed?"
  options={[
    'Amazon EFS',
    'Amazon EBS',
    'EC2 instance store',
    'Amazon S3',
  ]}
  answer={2}>

**Correct: C**

Some instance types come with an **instance store**, which consists of disks on the host machine. It is fast, and its cost is included in the price of the instance. The data is lost when the instance is stopped or terminated, so it suits temporary files that can be recreated.

- **Amazon EFS**: It is billed separately by the amount stored, and files are read and written over the network. It suits files that several instances share.
- **Amazon EBS**: Its volumes are billed separately by size. It suits data that must remain after the instance is stopped.
- **Amazon S3**: It is billed separately by the amount stored and the number of requests. It suits files that must be kept for a long time.

AWS documentation: [Amazon EC2 instance store](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html)

</Quiz>

<Quiz
  qnum={53}
  total={65}
  question="The web servers and database servers of a company are in the same VPC, and only the website is open to the public. The database servers are in a private subnet. They must regularly download updates from the website of the software vendor, but connections started from outside must not reach them. Which component is the best fit?"
  options={[
    'Internet gateway',
    'VPC peering',
    'NAT gateway',
    'VPC endpoint',
  ]}
  answer={2}>

**Correct: C**

A **NAT gateway** lets resources in a private subnet start connections to the internet and receive the responses. Outside parties cannot use it to start connections to those resources.

- **Internet gateway**: It gives resources with public IP addresses a direct connection, and connections started from outside can also come in through it. It suits the web servers that are open to the public.
- **VPC peering**: It connects two VPCs and does not provide a path to the internet.
- **VPC endpoint**: It connects a VPC privately to AWS services such as S3. It does not reach the website of the software vendor.

AWS documentation: [NAT gateways](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)

</Quiz>

<Quiz
  qnum={54}
  total={65}
  question="Employees of a design company have always exchanged files through a Windows shared folder. They now work on ten Windows EC2 instances and want to open the shared folder in the same way and keep their existing Windows permissions. Which storage service is the best fit?"
  options={[
    'Amazon EFS',
    'Amazon S3',
    'Amazon EBS',
    'Amazon FSx',
  ]}
  answer={3}>

**Correct: D**

**Amazon FSx** offers several managed file systems. One of them, FSx for Windows File Server, uses the native Windows **SMB** file sharing protocol and file permissions, so employees do not have to change how they work.

- **Amazon EFS**: It lets several Linux instances share files over the NFS protocol and does not support Windows instances.
- **Amazon S3**: It stores files as objects and does not provide Windows shared folders or Windows permissions.
- **Amazon EBS**: It is a disk for an instance. By itself it does not provide a folder that several instances can share.

AWS documentation: [Getting started with Amazon FSx for Windows File Server](https://docs.aws.amazon.com/fsx/latest/WindowsGuide/getting-started-step1.html)

</Quiz>

<Quiz
  qnum={55}
  total={65}
  question="An operations team wants the person on duty to receive an email as soon as an EC2 instance stops. The team does not want to write any code or manage any servers. Which two services should be used together? (Choose TWO)"
  options={[
    'Amazon SNS',
    'Amazon SQS',
    'Amazon EventBridge',
    'AWS Lambda',
    'AWS Step Functions',
  ]}
  answer={[0, 2]}>

**Correct: A, C**

**Amazon EventBridge** uses a rule to match the event that an instance has stopped and passes it to **Amazon SNS**, which sends the email. Both are serverless services that need only configuration, not code.

- **Amazon SQS**: It stores messages until a program fetches them. It does not send email to the person on duty.
- **AWS Lambda**: It could send an email when the event occurs, but the team would first have to write the code of the function.
- **AWS Step Functions**: It coordinates workflows with several steps. By itself it does not detect that an instance has stopped, and here there is only one notification to send.

AWS documentation: [Amazon EventBridge targets](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-targets.html), [Amazon SNS Developer Guide](https://docs.aws.amazon.com/sns/latest/dg/welcome.html)

</Quiz>

<Quiz
  qnum={56}
  total={65}
  question="A hospital must keep X-ray images for ten years. Most images are viewed less than once a year, but when a patient returns, the doctor must be able to open them immediately. The hospital wants the storage cost to be as low as possible. Which S3 storage class is the best fit?"
  options={[
    'S3 Standard',
    'S3 Glacier Instant Retrieval',
    'S3 Glacier Deep Archive',
    'S3 Glacier Flexible Retrieval',
  ]}
  answer={1}>

**Correct: B**

Not every Glacier class requires waiting. **S3 Glacier Instant Retrieval** has a far lower storage price than S3 Standard and still returns data within **milliseconds**. It suits archives that are rarely read but must be available at once.

- **S3 Standard**: It opens images immediately, but its storage price is higher. It suits data that is read often.
- **S3 Glacier Deep Archive**: Its storage price is even lower, but a standard retrieval can take up to 12 hours, which does not meet the need to open images immediately.
- **S3 Glacier Flexible Retrieval**: Retrieving data takes minutes to hours, so the doctor cannot open the images immediately.

AWS documentation: [S3 Glacier storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html)

</Quiz>

<Quiz
  qnum={57}
  total={65}
  question="A developer has finished a Python website and wants it online today. There is no time to configure the instances and the load balancer one by one, but the developer must still be able to log in to the underlying EC2 instances later to investigate problems. Which service is the best fit?"
  options={[
    'AWS Elastic Beanstalk',
    'AWS CodeDeploy',
    'AWS CloudFormation',
    'AWS Lambda',
  ]}
  answer={0}>

**Correct: A**

After the code is uploaded, **AWS Elastic Beanstalk** creates the instances, the load balancer, and other resources automatically. The **EC2 instances** remain in the developer's own account and can be logged in to when needed.

- **AWS CodeDeploy**: It deploys code to instances that already exist, so the developer would still have to set up the environment first.
- **AWS CloudFormation**: The developer would first have to write a template that describes each resource, and there is no time for that.
- **AWS Lambda**: It offers no EC2 instances to log in to, so it does not meet the need to log in later and investigate problems.

AWS documentation: [AWS Elastic Beanstalk Developer Guide](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html)

</Quiz>

## Part 4  Billing, Pricing, and Support

<Quiz
  qnum={58}
  total={65}
  question="A company runs four workloads on Amazon EC2. The finance department plans to buy a one-year Savings Plan based on the usage of one of them. Which workload is the best fit?"
  options={[
    'A closing job that runs on the last day of each month',
    'An image analysis job that can be rerun if interrupted',
    'A member sign-in system that runs all year',
    'A trial environment for a new feature for two weeks',
  ]}
  answer={2}>

**Correct: C**

**Savings Plans** give a discount in return for a commitment to a **fixed spend per hour** for one or three years. The commitment is charged whether or not it is used, so it suits usage that is steady all year.

- **Monthly closing job**: It runs only one day a month, yet the committed amount must be paid for the rest of the time too. On-Demand Instances fit better.
- **Image analysis job**: This job can tolerate interruptions, so Spot Instances usually give a larger discount without a one-year commitment.
- **Trial environment**: It is no longer used after two weeks, yet the committed amount must be paid for the full year. On-Demand Instances fit better.

AWS documentation: [What are Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html)

</Quiz>

<Quiz
  qnum={59}
  total={65}
  question="A game company is holding a three-day online tournament next month. When the tournament begins, it must be certain that it can start 40 instances in a specific Availability Zone. After the tournament, the instances are no longer needed. Which option is the best fit?"
  options={[
    'Reserved Instances',
    'Spot Instances',
    'On-Demand Capacity Reservations',
    'Savings Plans',
  ]}
  answer={2}>

**Correct: C**

**On-Demand Capacity Reservations** hold instance capacity in a specific Availability Zone without a one-year or three-year commitment and can be canceled after the tournament. While a reservation exists, it is billed at the On-Demand price whether or not the instances are running.

- **Reserved Instances**: Reserved Instances for a specific Availability Zone also reserve capacity, but they require a commitment of one or three years. This tournament lasts three days.
- **Spot Instances**: They use spare AWS capacity. They may not be available when the tournament begins and can be reclaimed while running.
- **Savings Plans**: These plans provide a price discount. They do not guarantee capacity at launch, and they require a commitment of one or three years.

AWS documentation: [On-Demand Capacity Reservations](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html)

</Quiz>

<Quiz
  qnum={60}
  total={65}
  question="A coding school lets students practice in an AWS account. When the cost for the month reaches USD 200, the owner wants to receive a notification and also have the EC2 instances of the school stopped automatically. Which tool is the best fit?"
  options={[
    'AWS Cost Explorer',
    'AWS Trusted Advisor',
    'AWS Cost Anomaly Detection',
    'AWS Budgets',
  ]}
  answer={3}>

**Correct: D**

**AWS Budgets** can send a notification when the cost reaches the budgeted amount. It can also run a **budget action** that automatically stops specified EC2 instances.

- **AWS Cost Explorer**: It shows cost and usage in charts. Someone has to look at them, and it does not stop instances.
- **AWS Trusted Advisor**: It checks the account and recommends improvements. It does not stop instances based on the cost for the month.
- **AWS Cost Anomaly Detection**: It finds unusual spending and sends alerts. It does not check whether the monthly cost has reached a fixed amount, and it does not stop instances.

AWS documentation: [AWS Budgets actions](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-action-configure.html)

</Quiz>

<Quiz
  qnum={61}
  total={65}
  question="A company has added a tag with the project name to all of its resources. One month later, the finance department still cannot view costs by project in Cost Explorer. Which step is most likely missing?"
  options={[
    'Create a rule in AWS Config that checks the tags',
    'Combine the account bills in AWS Organizations',
    'Activate the project tag in the AWS Billing console',
    'Create a budget for each project in AWS Budgets',
  ]}
  answer={2}>

**Correct: C**

A tag that you create must first be activated as a **cost allocation tag** in the Billing console before Cost Explorer can use it to filter and group costs.

- **Rule that checks tags**: Such a rule can find resources without tags, but all resources of this company are already tagged.
- **Combining account bills**: It puts the costs of several accounts on one bill. It does not separate projects by tag.
- **Budget for each project**: A budget sends a notification when the cost reaches a set amount. It does not make the project tag appear in Cost Explorer.

AWS documentation: [Using cost allocation tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html)

</Quiz>

<Quiz
  qnum={62}
  total={65}
  question="A corporate group uses consolidated billing in AWS Organizations and has kept the default discount sharing. The marketing account bought 5 Reserved Instances for the Tokyo Region but uses only 2 of them itself. The research account runs 6 On-Demand Instances of the same type in the Tokyo Region. How many of these 6 instances get the reserved price?"
  options={[
    '0 instances',
    '3 instances',
    '5 instances',
    '6 instances',
  ]}
  answer={1}>

**Correct: B**

With consolidated billing, the **Reserved Instance discount is shared** within the organization by default. The marketing account uses 2 first, so the discount for the remaining 5 − 2 = 3 is applied automatically to the research account.

- **0 instances**: The discount does not stay only in the account that bought it. By default it is shared with the other accounts in the organization.
- **5 instances**: This ignores the 2 that the marketing account uses itself. The discount applies to the purchasing account first.
- **6 instances**: The discount is limited to the number of Reserved Instances bought. It does not cover every instance in the research account.

AWS documentation: [Consolidated billing for AWS Organizations](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html), [How Reserved Instance discounts are applied](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts-reserved-instances-application.html)

</Quiz>

<Quiz
  qnum={63}
  total={65}
  question="The core systems of a retail group run on AWS. The group wants a designated technical contact at AWS who regularly helps review the architecture and helps prepare for shopping events. When a system goes down, a response within 15 minutes is enough. Which Support plan meets these needs at the lowest cost?"
  options={[
    'AWS Enterprise Support',
    'AWS Unified Operations',
    'AWS Basic Support',
    'AWS Business Support+',
  ]}
  answer={0}>

**Correct: A**

**Enterprise Support** assigns a **Technical Account Manager (TAM)** who knows the environment of the customer and gives proactive advice. When a critical production system goes down, AWS responds within 15 minutes.

- **Unified Operations**: It provides a whole team of experts and a response within 5 minutes. That is more than this group needs and costs more.
- **Basic Support**: It helps with account and billing questions. It has no technical contact and no engineers to help when a system goes down.
- **Business Support+**: It offers 24/7 access to engineers but no designated technical contact, and it responds within 30 minutes when a critical system goes down.

AWS documentation: [AWS Support Plans](https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html)

</Quiz>

<Quiz
  qnum={64}
  total={65}
  question="A team uses AWS Pricing Calculator to estimate the monthly cost of a new system. The system has two kinds of traffic. The first is copying backups in S3 to another Region every night. The second is users uploading photos to S3 from the internet. Which traffic must be included as a data transfer charge?"
  options={[
    'Only the first',
    'Only the second',
    'Both',
    'Neither',
  ]}
  answer={0}>

**Correct: A**

Data that comes **in** to AWS from the internet has no data transfer charge, while data **sent to another Region** does. Backup traffic between Regions is easy to forget when estimating a monthly cost.

- **Only the second**: It is the other way around. User uploads have no data transfer charge, while copying to another Region does.
- **Both**: Uploads by users from the internet are inbound traffic, which has no data transfer charge.
- **Neither**: The backups leave their Region, and sending them to another Region has a data transfer charge.

AWS documentation: [AWS data transfer pricing overview](https://aws.amazon.com/ec2/pricing/on-demand/)

</Quiz>

<Quiz
  qnum={65}
  total={65}
  question="A startup uses the free Basic Support plan. The team wants to know whether AWS maintenance will affect its own instances. It also wants to ask other users and AWS experts questions about its architecture at no charge. Which two resources should the team use? (Choose TWO)"
  options={[
    'AWS Health Dashboard',
    'AWS re:Post',
    'AWS Trusted Advisor',
    'AWS Professional Services',
    'AWS Support Center',
  ]}
  answer={[0, 1]}>

**Correct: A, B**

The **AWS Health Dashboard** shows events and scheduled maintenance that affect the resources in the account. **AWS re:Post** is a free question and answer community where other users and AWS experts reply.

- **AWS Trusted Advisor**: It checks the account against best practices and makes recommendations. It does not announce AWS maintenance and is not a place to ask questions.
- **AWS Professional Services**: This is a paid consulting service that helps organizations adopt AWS, so it does not meet the need to ask questions at no charge.
- **AWS Support Center**: With Basic Support, account and billing questions can be submitted here, but not technical questions such as architecture.

AWS documentation: [AWS Support Plans](https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html)

</Quiz>

</ExamMode>

---

👉 Review: [CLF Flashcards](./clf-flashcards.md) · Want more practice? Try [CLF Full Mock Exam B](./clf-mock-exam-2.md)
