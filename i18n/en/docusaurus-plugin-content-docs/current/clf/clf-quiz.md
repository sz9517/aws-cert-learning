---
sidebar_position: 7
title: "CLF Practice Questions"
---

# CLF Practice Questions (official exam style)

Pick your answer first, then click "**Show answer & explanation**". This page mirrors the CLF-C02 official style across the four domains: **Cloud Concepts, Security and Compliance, Technology and Services, and Billing, Pricing, and Support**. It tests **definitions, service purpose, basic judgment, and cloud benefits**, not the complex architecture trade-offs of SAA. It includes both **single-answer** and **multiple-answer (Choose TWO)** questions. All questions are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={45}
  question="A manufacturer is reviewing the systems that it plans to move to AWS. Its quality control system is used every day, has to connect to special equipment in the factory, and will be replaced early next year by a new system that is already being developed; until then it must keep running. Which migration strategy fits the quality control system best?"
  options={[
    'Retire',
    'Refactor',
    'Retain',
    'Rehost',
  ]}
  answer={2}>

**Correct: C**

Not every system has to move to the cloud in a migration. This system is still needed but will soon be replaced, so it takes the least time and money to **retain** it in the current data center until the new system is ready.

- **Retire**: This shuts down systems that nobody needs anymore, but this system is still used every day.
- **Refactor**: This redesigns and rewrites an application, which suits systems that stay in use for a long time. This one will be replaced early next year, so the cost of rewriting it is not justified.
- **Rehost**: This moves a system to AWS without changes. This system will be replaced early next year and depends on equipment in the factory, so moving it now brings little benefit.

AWS documentation: [About the migration strategies (AWS Prescriptive Guidance)](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)

</Quiz>

<Quiz
  qnum={2}
  total={45}
  question="A logistics company is preparing to move its systems to AWS and first uses the AWS Cloud Adoption Framework (AWS CAF) to check whether it is ready. It finds that the engineers who run its data center do not know cloud technology well yet, and that some job roles need to be reassigned. Which AWS CAF perspective covers these issues?"
  options={[
    'People',
    'Governance',
    'Operations',
    'Business',
  ]}
  answer={0}>

**Correct: A**

The **People** perspective covers the skills, culture, and job roles of an organization, so training staff and changing roles belong here. AWS CAF uses six perspectives to evaluate the cloud readiness of a whole organization and to plan the steps of its transformation. To review the architecture of a single workload, use the AWS Well-Architected Framework instead.

- **Governance**: It covers control tasks such as risk management and cloud financial management, not the skills and job roles of staff.
- **Operations**: It covers the running of cloud services, such as monitoring and incident handling. The gap here is about skills and job roles.
- **Business**: It makes sure that cloud investments support the business goals. The question is about what the engineers can do and how roles are assigned.

AWS documentation: [AWS Cloud Adoption Framework](https://aws.amazon.com/cloud-adoption-framework/), [AWS CAF foundational capabilities](https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html)

</Quiz>

<Quiz
  qnum={3}
  total={45}
  question="A travel agency runs its website on a single EC2 instance. Last week the physical host of the instance failed, and the website was down for a while. Under the shared responsibility model, who should do what to prevent this kind of downtime from happening again?"
  options={[
    'AWS arranges for the failed physical host to be replaced',
    'The customer arranges for the failed physical host to be replaced',
    'AWS deploys the website across multiple Availability Zones',
    'The customer deploys the website across multiple Availability Zones',
  ]}
  answer={3}>

**Correct: D**

AWS maintains the physical hosts, but **the customer designs how an application withstands a host failure**. When the website is deployed across multiple Availability Zones, the other instances keep serving visitors after one host fails.

- **AWS replaces the host**: This is indeed a task of AWS, but the website still has only one instance and would go down again when the next host fails.
- **The customer replaces the host**: The physical hardware is owned and maintained by AWS. A customer cannot replace it.
- **AWS deploys across zones**: AWS provides the Availability Zones, but it does not copy a customer's instance to other zones on its own. The customer has to deploy it there.

AWS documentation: [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/), [Regions and Availability Zones](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html)

</Quiz>

<Quiz
  qnum={4}
  total={45}
  question="The systems of a payment company must comply with PCI DSS. The development team wants to switch to a newly launched AWS service for processing credit card data. What should the team confirm first, before it decides to use the service?"
  options={[
    'Whether the service encrypts the data stored in it by default',
    'Whether the service is in scope of the AWS PCI DSS assessment',
    'Whether the current system has passed a PCI DSS assessment',
    'Whether other AWS services have passed a PCI DSS assessment',
  ]}
  answer={1}>

**Correct: B**

AWS compliance assessments **cover individual services**, and a newly launched service is not necessarily in scope for PCI DSS yet. AWS publishes the services in scope for each compliance program, so the team can look this up before it adopts the service.

- **Encryption by default**: Encryption is only one of the PCI DSS requirements. A service that encrypts data is not automatically in scope of the assessment.
- **Result of the current system**: The result for the current system says nothing about a new service that is not in use yet.
- **Result of other services**: Each service is assessed separately. Other services that passed do not show that this new service is included.

AWS documentation: [AWS Compliance Programs](https://aws.amazon.com/compliance/programs/)

</Quiz>

<Quiz
  qnum={5}
  total={45}
  question="An outside consultant helped a company set up a new AWS account. After the consultant left, the administrator finds that the root user has an access key that no program currently uses. How should the administrator handle this key?"
  options={[
    'Keep the access key in an offline safe',
    'Rotate this access key every 90 days',
    'Delete the access key from the root user',
    'Store the access key in Secrets Manager',
  ]}
  answer={2}>

**Correct: C**

The root user has full access to the account, so a leaked key has very serious consequences. AWS recommends **not keeping access keys for the root user**. No program uses this one, so it should simply be deleted.

- **Offline safe**: The key stays valid, and the consultant may still have a copy of it. A safe does not remove this risk.
- **Regular rotation**: After rotation, a key with full access still exists. Regular rotation suits keys that an IAM user has to use over a long time.
- **Secrets Manager**: This suits passwords or keys that a program needs. This key has no purpose, and keeping it only adds risk.

AWS documentation: [AWS account root user](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html), [Best practices for managing AWS access keys](https://docs.aws.amazon.com/general/latest/gr/aws-access-keys-best-practices.html)

</Quiz>

<Quiz
  qnum={6}
  total={45}
  question="A video company keeps its original videos in S3 Standard and also stores preview videos that it creates from the originals. The previews are rarely watched, but they must play immediately when someone opens them, and lost previews can be created again. Which S3 storage class costs the least for the previews?"
  options={[
    'S3 Standard-IA',
    'S3 Standard',
    'S3 One Zone-IA',
    'S3 Glacier Flexible Retrieval',
  ]}
  answer={2}>

**Correct: C**

**S3 One Zone-IA** keeps data in a single Availability Zone. Its storage price is lower than that of S3 Standard-IA, and reads need no waiting time. The previews can be created again, so less protection in exchange for a lower price is a good fit.

- **S3 Standard-IA**: It stores data in multiple Availability Zones, which suits files that cannot be created again. The previews can be recreated, so there is no need to pay more for this protection.
- **S3 Standard**: It suits files that are read often, and its storage price is higher. The previews are rarely watched.
- **S3 Glacier Flexible Retrieval**: Its storage price is even lower, but files have to be restored before they can be read, which takes 1 to 5 minutes at best. The previews could not play immediately.

AWS documentation: [Amazon S3 storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)

</Quiz>

<Quiz
  qnum={7}
  total={45}
  question="A photo album website uses an AWS Lambda function to process uploaded photos, usually about 10 per minute. An event next week is expected to bring 300 per minute, which is still within the Lambda quotas. How should the team prepare this process for the event?"
  options={[
    'Keep the current configuration unchanged',
    'Put a load balancer in front of the process',
    'Move the process to one large EC2 instance',
    'Create an EC2 Auto Scaling group',
  ]}
  answer={0}>

**Correct: A**

**Lambda automatically runs more function environments at the same time as requests increase.** While usage stays within the quotas, the team does not have to prepare computing resources before the event or reduce them afterward.

- **Load balancer**: It distributes requests across several targets, such as a group of servers. Lambda scales by itself, and a load balancer would not add processing capacity.
- **Move to a large instance**: The team would have to manage a server, and the size of this one instance would limit the processing capacity. The usage stays within the quotas, so Lambda can handle it as it is.
- **Auto Scaling group**: It adds and removes EC2 instances. Here a Lambda function does the work, so the team has no instances to manage.

AWS documentation: [Understanding Lambda function scaling](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html)

</Quiz>

<Quiz
  qnum={8}
  total={45}
  question="A new engineer launched an instance in the EC2 console yesterday. Today she signs in as the same IAM user, but the instance list is empty, while a colleague confirms that the instance is still running. What should she check first?"
  options={[
    'The security group rules of the instance',
    'The status check results of the instance',
    'The Availability Zone of the instance',
    'The Region selected in the console',
  ]}
  answer={3}>

**Correct: D**

An EC2 instance belongs to the **Region** in which it was created, and the instance list in the console shows only the instances of the selected Region. When she switches to the Region that she used yesterday, the instance appears.

- **Security group rules**: They control which connections reach the instance, not whether the console lists it.
- **Status checks**: An instance stays in the list even when its status checks fail, and a colleague has confirmed that it is running.
- **Availability Zone**: The list shows the instances in all Availability Zones of the selected Region. The zone does not hide an instance.

AWS documentation: [Regions and Availability Zones](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html)

</Quiz>

<Quiz
  qnum={9}
  total={45}
  question="A small team has just started to use AWS and is deciding which tasks to do in the AWS Management Console and which to turn into scripts or templates. Which two tasks are the best fit for the console? (Choose TWO)"
  options={[
    'Deploy the same network configuration in five Regions',
    'Create an identical environment for each new customer',
    'Look into one unusual peak in a CPU usage chart',
    'Stop all development instances every evening',
    'Try the features of a translation service for the first time',
  ]}
  answer={[2, 4]}>

**Correct: C, E**

The **AWS Management Console** suits occasional tasks in which a person looks at something and decides. Tasks that are repeated, or that must give the same result every time, take less time and cause fewer errors as scripts or templates.

- **Deployment in five Regions**: The same configuration has to be set up five times, and one template can be reused in every Region.
- **Environments for new customers**: Every environment has to be identical. A template avoids the differences that manual setup causes.
- **Stopping instances every evening**: This task repeats every day. As a scheduled script, it needs nobody to sign in each evening.

AWS documentation: [What is AWS CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html), [What is the AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html)

</Quiz>

<Quiz
  qnum={10}
  total={45}
  question="The order database of a pharmacy chain runs on Amazon RDS all year without a break, and its size will not change in the coming year. The company is willing to commit to one year in exchange for a discount. Which purchasing option can it use for this database?"
  options={[
    'Compute Savings Plans',
    'Reserved Instances',
    'Spot Instances',
    'EC2 Instance Savings Plans',
  ]}
  answer={1}>

**Correct: B**

**Reserved Instances** are available for Amazon RDS database instances. A commitment of one or three years brings a discount, which suits a database that runs all year with a fixed size.

- **Compute Savings Plans**: They cover compute usage on EC2, Fargate, and Lambda, but not RDS. For databases there are separate Database Savings Plans.
- **Spot Instances**: These use spare EC2 capacity that AWS takes back when it needs it. RDS does not offer this purchasing option.
- **EC2 Instance Savings Plans**: They discount EC2 usage of a chosen instance family in a chosen Region. They do not apply to RDS databases.

AWS documentation: [Reserved DB instances for Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithReservedDBInstances.html), [What are Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html)

</Quiz>

<Quiz
  qnum={11}
  total={45}
  question="A student has finished an assignment on an EC2 instance and no longer needs any of the data on it. The instance uses the default settings and has only one EBS volume, the root volume. She does not want to pay anything for it from now on. What should she do?"
  options={[
    'Hibernate the instance',
    'Stop the instance',
    'Reboot the instance',
    'Terminate the instance',
  ]}
  answer={3}>

**Correct: D**

**Terminating** deletes the instance and, by default, its root volume as well, so neither compute nor storage charges continue. The data is no longer needed, so deleting it is fine.

- **Hibernate**: Hibernation writes the memory contents to the EBS volume and keeps it, so storage charges continue. It suits work that will later resume where it stopped.
- **Stop**: Compute charges end, but the EBS volume remains and keeps creating storage charges.
- **Reboot**: After a reboot, the instance keeps running, and compute and storage charges continue as before.

AWS documentation: [How instance termination works](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/how-ec2-instance-termination-works.html), [Preserve data when an instance is terminated](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html)

</Quiz>

<Quiz
  qnum={12}
  total={45}
  question="A club created a monthly budget of USD 50 in AWS Budgets and set it to send an email when costs exceed the budget. It configured no other actions. By the 20th of this month, costs are already above USD 50. What happens next?"
  options={[
    'An email is sent, and usage above the budget is not charged',
    'An email is sent, and the account is suspended until next month',
    'An email is sent, and all EC2 instances are stopped',
    'An email is sent, and resources keep running and being charged',
  ]}
  answer={3}>

**Correct: D**

**AWS Budgets is an alerting tool, not a spending cap.** With only a notification configured, the resources keep running and costs keep growing. Users have to stop the resources that they do not need.

- **No charge above the budget**: The budget amount does not change billing. Usage above it is charged as usual.
- **Account suspended**: Exceeding a budget does not change the status of the account. The services can be used as before.
- **All instances are stopped**: A budget can have an action that stops instances, but this club configured only an email.

AWS documentation: [Managing your costs with AWS Budgets](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/budgets-managing-costs.html)

</Quiz>

<Quiz
  qnum={13}
  total={45}
  question="A trading company has no cloud engineers. It wants an outside team to move its internal systems to AWS and to operate them for the company over the long term after the migration. Which resource is the best fit?"
  options={[
    'AWS Partners',
    'AWS Enterprise Support',
    'AWS re:Post',
    'AWS Prescriptive Guidance',
  ]}
  answer={0}>

**Correct: A**

**AWS Partners** are companies in the AWS Partner Network. Among them, system integrators and managed service providers can carry out a migration and operate systems for a customer.

- **Enterprise Support**: It offers technical support and advice from a Technical Account Manager (TAM), but it does not migrate or operate systems for the customer.
- **AWS re:Post**: This is a website where the community and AWS experts answer questions. It does not take on migration or operations work.
- **AWS Prescriptive Guidance**: It provides migration strategies and implementation guides that a company's own engineers have to follow, and this company has no cloud engineers.

AWS documentation: [AWS Partners](https://aws.amazon.com/partners/)

</Quiz>

<Quiz
  qnum={14}
  total={45}
  question="A corporate group has acquired a startup and adds the startup's AWS account to its own organization in AWS Organizations. No other settings are changed. What changes for this account after it joins?"
  options={[
    'Its IAM users can sign in to other accounts in the organization',
    'The management account of the organization pays its charges',
    'Its VPCs connect to the VPCs of other accounts in the organization',
    'Its resources move to the management account of the organization',
  ]}
  answer={1}>

**Correct: B**

After an account joins an organization, **consolidated billing** passes its charges to the management account for payment. The resources, permissions, and networks of each account remain separate.

- **IAM users sign in elsewhere**: An IAM user belongs to one account only. Access to other accounts has to be configured separately.
- **VPCs connect**: VPCs need a separately configured connection, such as VPC peering. Joining an organization does not connect them.
- **Resources move**: Resources stay in their original account. Joining an organization does not move them.

AWS documentation: [Consolidated billing for AWS Organizations](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html)

</Quiz>

<Quiz
  qnum={15}
  total={45}
  question="A startup team is planning the architecture of its website and has listed five AWS services and features that it intends to use. For which two is there no additional charge, so that the team pays only for the resources that they create? (Choose TWO)"
  options={[
    'AWS CloudFormation',
    'Elastic Load Balancing',
    'Amazon Route 53',
    'NAT gateway',
    'Amazon EC2 Auto Scaling',
  ]}
  answer={[0, 4]}>

**Correct: A, E**

There is no additional charge for using **AWS CloudFormation** to create AWS resources or **Amazon EC2 Auto Scaling** to adjust the number of instances. The costs on the bill come from the resources that they create, such as EC2 instances and volumes.

- **Elastic Load Balancing**: A load balancer is charged for its running time and the traffic that it processes. The instances behind it are charged separately.
- **Amazon Route 53**: Each hosted zone has a monthly fee, and DNS queries are charged by number.
- **NAT gateway**: It is charged for its running time and the amount of data that it processes.

AWS documentation: [What is Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html), [What is AWS CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html)

</Quiz>

<Quiz
  qnum={16}
  total={45}
  question="A bank has used virtualization software to build a platform in its own data center, and its departments can request virtual machines on a web page. All systems and data stay in the data center, and the bank uses no services of any cloud provider. Which deployment model is this, according to the AWS definitions?"
  options={[
    'Multicloud deployment',
    'Hybrid deployment',
    'On-premises deployment',
    'Cloud deployment',
  ]}
  answer={2}>

**Correct: C**

Resources that are deployed in an organization's own data center with virtualization and resource management tools are an **on-premises deployment**, sometimes also called a private cloud. Self-service virtual machines do not turn it into a cloud deployment.

- **Multicloud deployment**: This means using services of two or more cloud providers. The bank uses none.
- **Hybrid deployment**: This connects on-premises infrastructure with cloud resources, but the bank uses no cloud services at all.
- **Cloud deployment**: Here, systems run in the environment of a cloud provider. The bank keeps all of its systems in its own data center.

AWS documentation: [Types of cloud computing (Overview of AWS whitepaper)](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html)

</Quiz>

<Quiz
  qnum={17}
  total={45}
  question="A reservation website needs 4 servers on each weekday and 10 servers on each Saturday and Sunday. After the move to AWS, the number of instances is adjusted automatically to the demand of each day, and running one instance for one day costs USD 2. How much are the compute costs for one week?"
  options={[
    'USD 56',
    'USD 80',
    'USD 98',
    'USD 140',
  ]}
  answer={1}>

**Correct: B**

**Elasticity** means that the company pays only for what it needs each day. Weekdays: 4 instances × 5 days × USD 2 = USD 40. Weekend: 10 instances × 2 days × USD 2 = USD 40. The total is USD 80.

- **USD 56**: This is the cost of 4 instances for the whole week (4 × 7 × 2). It leaves out the additional instances on the weekend.
- **USD 98**: This uses 7 instances, the average of 4 and 10, for the whole week (7 × 7 × 2). There are five weekdays but only two weekend days, so a simple average is wrong.
- **USD 140**: This is the cost of 10 instances for the whole week (10 × 7 × 2), as if a fixed number for the peak were always running.

AWS documentation: [Six advantages of cloud computing](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html), [Amazon EC2 pricing](https://aws.amazon.com/ec2/pricing/)

</Quiz>

<Quiz
  qnum={18}
  total={45}
  question="An animation company wants to run its nightly rendering jobs on AWS. There are no restrictions on where the material is stored, the jobs only have to finish before work starts the next day, and all candidate Regions offer the required services. What should the company compare above all when it chooses a Region?"
  options={[
    'The range of services in each Region',
    'The service prices in each Region',
    'The data residency laws of each Region',
    'The distance of each Region from the users',
  ]}
  answer={1}>

**Correct: B**

The usual factors for choosing a Region are regulations, latency, available services, and **price**. The first three set no limits here, and the price of the same service can differ between Regions, so comparing prices matters most.

- **Range of services**: All candidate Regions already offer the required services, so this comparison does not separate them.
- **Data residency laws**: There are no restrictions on where the material is stored, so laws do not affect this choice.
- **Distance from the users**: Distance affects latency, which matters for systems that must respond quickly. The rendering only has to finish before the next workday, so latency is not the main concern.

AWS documentation: [AWS Regions](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html), [Amazon EC2 On-Demand pricing](https://aws.amazon.com/ec2/pricing/on-demand/)

</Quiz>

<Quiz
  qnum={19}
  total={45}
  question="A development team wants to set up an internal test website on AWS. Its data can be generated again at any time. If an Availability Zone fails, the website may be down for a day or two, but costs should be as low as possible. Which deployment fits best?"
  options={[
    'Run two EC2 instances in one Availability Zone',
    'Run one EC2 instance in each of two Regions',
    'Run one EC2 instance in each of two Availability Zones',
    'Run one EC2 instance in one Availability Zone',
  ]}
  answer={3}>

**Correct: D**

**Availability should match the actual need**, because every extra copy costs money. This website may be down for a day or two and its data can be generated again, so one instance in a single Availability Zone is enough.

- **Two in one zone**: The second instance adds costs, and this website may be down, so it needs no redundancy.
- **One in each of two Regions**: This even withstands problems of a whole Region, but it costs more and takes more work than a test website justifies.
- **One in each of two zones**: This withstands the failure of one Availability Zone and suits websites that must not be interrupted. This one may be down for a day or two, so paying for a second instance is unnecessary.

AWS documentation: [Regions and Availability Zones](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html), [AWS Well-Architected Framework: Reliability pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html)

</Quiz>

<Quiz
  qnum={20}
  total={45}
  question="The database and the volumes of an online store are already encrypted, but an auditor finds that the personal data that customers enter in their browsers travels over HTTP to the load balancer of the website. Under the shared responsibility model, the store has to fix this itself. Which AWS service is the best fit?"
  options={[
    'AWS Certificate Manager',
    'AWS KMS',
    'AWS Secrets Manager',
    'AWS WAF',
  ]}
  answer={0}>

**Correct: A**

When the browser and the website use HTTPS, **data in transit** is encrypted. **AWS Certificate Manager** provides the certificate that HTTPS needs, and it can be used directly on the load balancer. Protecting data during transmission is the customer's responsibility.

- **AWS KMS**: It manages the keys that encrypt data at rest, and the database and volumes are already encrypted. What lacks protection here is the path from the browser to the website.
- **AWS Secrets Manager**: It stores passwords and keys that applications use. It does not protect the connection between customers and the website.
- **AWS WAF**: It inspects web requests and blocks malicious ones based on rules. It does not encrypt data in transit.

AWS documentation: [What is AWS Certificate Manager](https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html), [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={21}
  total={45}
  question="An auditor wants a list that shows for every IAM user in an AWS account whether MFA is enabled and when the password was last used. How can the administrator get this list directly?"
  options={[
    'Download a report from AWS Artifact',
    'View the IAM Access Analyzer findings',
    'Generate and download the IAM credential report',
    'Export the CloudTrail event history',
  ]}
  answer={2}>

**Correct: C**

The **IAM credential report** lists all IAM users in the account together with the status of their passwords, access keys, and MFA. It can be downloaded as a file for the auditor.

- **AWS Artifact**: It provides the compliance reports of AWS itself, without information about the IAM users in this account.
- **IAM Access Analyzer**: It finds resources that can be accessed from outside and permissions that are not used. It does not list the MFA status of each user.
- **CloudTrail event history**: It lists the account activity of the last 90 days. It does not summarize whether each user currently has MFA enabled.

AWS documentation: [Generate credential reports for your AWS account](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html)

</Quiz>

<Quiz
  qnum={22}
  total={45}
  question="An application runs on ten EC2 instances, and each instance writes its error messages to a local file. The engineers want to collect these messages in one place, search them, and be notified when errors increase. Which option is the best fit?"
  options={[
    'VPC Flow Logs',
    'AWS Config',
    'Amazon CloudWatch Logs',
    'AWS CloudTrail',
  ]}
  answer={2}>

**Correct: C**

**CloudWatch Logs** collects the log files of all instances, so engineers can search them in one place. It can turn the number of errors into a metric, and a CloudWatch alarm then sends the notification.

- **VPC Flow Logs**: They record the source, destination, and volume of network connections, not the messages of an application.
- **AWS Config**: It records the change history of resource configurations. It does not collect errors of a running application.
- **AWS CloudTrail**: It records calls to AWS APIs. It does not collect the error messages that an application writes.

AWS documentation: [What is Amazon CloudWatch Logs](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html)

</Quiz>

<Quiz
  qnum={23}
  total={45}
  question="Transaction record files are stored in Amazon S3 every day. Under company policy, each file has to be deleted once it has been stored for two years, and the team wants this to happen automatically. Which S3 feature should it use?"
  options={[
    'S3 Versioning',
    'S3 Lifecycle rules',
    'S3 Object Lock',
    'S3 Intelligent-Tiering',
  ]}
  answer={1}>

**Correct: B**

**S3 Lifecycle** rules act on objects automatically based on their age. For example, they can move objects to a cheaper storage class or delete them when the period is over.

- **S3 Versioning**: It keeps earlier versions of files so that they can be restored after accidental deletion or overwriting. It does not delete files based on their age.
- **S3 Object Lock**: It prevents files from being deleted or overwritten during a retention period. When the period ends, it does not delete the files by itself.
- **S3 Intelligent-Tiering**: It moves files between storage tiers based on how they are read. It does not delete files.

AWS documentation: [Managing the lifecycle of objects](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)

</Quiz>

<Quiz
  qnum={24}
  total={45}
  question="A bookstore keeps its orders in Amazon RDS for MySQL. Every afternoon, checkout slows down while analysts run many report queries. It is fine if the report data is a few seconds behind. Which approach solves this problem best?"
  options={[
    'Create a read replica of the database',
    'Turn on RDS storage autoscaling',
    'Extend the RDS backup retention period',
    'Add a Multi-AZ standby instance',
  ]}
  answer={0}>

**Correct: A**

A **read replica** is another database instance that can be queried and that continuously receives updates from the primary. When the reports query the read replica, the resources of the primary are left for checkout. The short delay of the updates is acceptable here.

- **Storage autoscaling**: It adds capacity when disk space is running out. The problem here is the large number of report queries.
- **Longer backup retention**: It lets the company restore to an earlier point in time. The load that the report queries put on the primary does not change.
- **Multi-AZ standby**: It takes over when the primary fails. It does not accept queries in normal operation, so the reports would still use the resources of the primary.

AWS documentation: [Working with read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)

</Quiz>

<Quiz
  qnum={25}
  total={45}
  question="A team has an AWS Lambda function and a separate On-Demand EC2 instance that is always running, both with default settings. During a one-week holiday, nobody uses either of them and nobody changes any settings. Which of them incur compute charges during that week?"
  options={[
    'Only the Lambda function',
    'Only the EC2 instance',
    'Both function and instance',
    'Neither function nor instance',
  ]}
  answer={1}>

**Correct: B**

Lambda charges for **requests and run time**, so a week without requests has no compute cost. An EC2 instance is charged as long as it is **running**, even if nobody uses it.

- **Only the Lambda function**: The function received no requests all week, so there is no run time to charge for. The charges come from the instance that is always running.
- **Both**: When nobody uses the function, it does not run, so there is no compute cost for Lambda.
- **Neither**: The instance was not stopped during the week. It is charged for its running time even if nobody connects.

AWS documentation: [What is AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html), [Amazon EC2 On-Demand Pricing](https://aws.amazon.com/ec2/pricing/on-demand/)

</Quiz>

<Quiz
  qnum={26}
  total={45}
  question="The website of a restaurant in Taipei runs on one EC2 instance in the AWS Region in Taipei, and almost all of its customers live in Taipei. At lunchtime, many customers load the menu pictures at the same time and the server cannot keep up. What is the main improvement when Amazon CloudFront is placed in front of the website?"
  options={[
    'The number of servers grows with the traffic',
    'Requests are spread evenly across several servers',
    'The images travel a much shorter distance to customers',
    'The EC2 instance has to send far fewer images',
  ]}
  answer={3}>

**Correct: D**

CloudFront **caches** the pictures at edge locations. Most later requests are answered from the cache and no longer reach the EC2 instance. The customers are already close to the server, so the main benefit here is **less load on the server**.

- **More servers automatically**: This is what EC2 Auto Scaling does. With CloudFront added, there is still only one instance.
- **Spread across servers**: This is what Elastic Load Balancing does, and this website has only one instance.
- **Shorter distance**: The customers and the server are all in Taipei, so the distance is already short. This would be the most visible benefit if the customers were spread around the world.

AWS documentation: [What is Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)

</Quiz>

<Quiz
  qnum={27}
  total={45}
  question="An insurance company wants to spread its systems over more than ten new AWS accounts. The administrators have no experience with managing multiple accounts. They want an environment that is ready to use soon and do not want to design the account structure, the log storage, and the governance rules themselves. Which service is the best fit?"
  options={[
    'AWS Config',
    'AWS Organizations',
    'AWS Control Tower',
    'AWS CloudFormation',
  ]}
  answer={2}>

**Correct: C**

**AWS Control Tower** sets up a multi-account environment (landing zone) according to best practices, including an account for central logs and ready-made **controls**. Behind the scenes it uses AWS Organizations and other services.

- **AWS Config**: It records resource configurations and checks whether they are compliant. It does not create accounts or a whole environment.
- **AWS Organizations**: It can create accounts and manage them centrally, but the administrators would have to design the account structure, the logging, and the governance rules themselves.
- **AWS CloudFormation**: It creates resources from templates, and the inexperienced administrators would have to write the templates for a multi-account environment themselves.

AWS documentation: [What is AWS Control Tower](https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html)

</Quiz>

<Quiz
  qnum={28}
  total={45}
  question="A design company has six AWS accounts. Every employee has a separate IAM user and password in each account. The company wants employees to sign in once and then open the accounts they have permission for. Which service is the best fit?"
  options={[
    'AWS Resource Access Manager',
    'AWS Organizations',
    'AWS IAM Identity Center',
    'Amazon Cognito',
  ]}
  answer={2}>

**Correct: C**

With **IAM Identity Center**, employees sign in once and open every account they are allowed to use from one portal. They receive **temporary credentials**, and the company no longer has to maintain IAM users in each account.

- **AWS Resource Access Manager**: It lets several accounts share the same resource, such as a subnet. It does not handle employee sign-in.
- **AWS Organizations**: It manages multiple accounts centrally and consolidates their bills. It does not provide a sign-in portal for employees by itself.
- **Amazon Cognito**: It handles sign-up and sign-in for the members of an app or website. Here, employees who work in AWS accounts need to sign in.

AWS documentation: [What is IAM Identity Center](https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html)

</Quiz>

<Quiz
  qnum={29}
  total={45}
  question="The console password and the access key of an employee were leaked at the same time. The company requires MFA only for signing in to the console, and the employee still has the MFA device. Until the company reacts, how can an outsider get into the account?"
  options={[
    'Only by signing in to the console with the password',
    'Only by calling the API with the access key',
    'Both the password and the access key work',
    'Neither the password nor the access key works',
  ]}
  answer={1}>

**Correct: B**

The password alone is not enough to sign in to the console, because the **MFA** step is missing. An **access key** is used to call the API from the AWS CLI or from code. This company does not require MFA there, so the leaked key still works. It must be deactivated and replaced immediately.

- **Only the password**: Signing in to the console also requires MFA, and the employee still has the MFA device.
- **Both work**: The outsider does not have the MFA device and cannot complete the console sign-in with the password alone.
- **Neither works**: The company requires MFA only for the console sign-in. The leaked access key can still call the API directly.

AWS documentation: [Manage access keys for IAM users](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html), [Security best practices in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

</Quiz>

<Quiz
  qnum={30}
  total={45}
  question="An online store uses an Application Load Balancer. The logs show that someone enters malicious SQL commands into the product search field to read the database. The company wants to stop these requests before they reach the servers. Which choice is the best fit?"
  options={[
    'Security group',
    'AWS WAF',
    'Amazon Inspector',
    'AWS Shield Standard',
  ]}
  answer={1}>

**Correct: B**

**AWS WAF** inspects the content of HTTP and HTTPS requests to a website and blocks requests that look like **SQL injection**. It works directly with an Application Load Balancer.

- **Security group**: It allows traffic based on source, protocol, and port. It cannot see the SQL commands in the search field.
- **Amazon Inspector**: It scans for software vulnerabilities and lists the findings. It does not stop requests on their way to the website.
- **AWS Shield Standard**: It protects against DDoS attacks that overwhelm a website with traffic. It does not check which commands a single request contains.

AWS documentation: [What is AWS WAF](https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html)

</Quiz>

<Quiz
  qnum={31}
  total={45}
  question="A company runs its website on servers in its own data center and does not use any AWS resources yet. It wants AWS to help it withstand high-volume DDoS attacks, but the servers will stay where they are for now. Which approach fits best?"
  options={[
    'Subscribe to AWS Shield Advanced protection',
    'Enable threat detection with Amazon GuardDuty',
    'Connect the data center with AWS Direct Connect',
    'Route visitor traffic through Amazon CloudFront',
  ]}
  answer={3}>

**Correct: D**

The origin of CloudFront can be a server outside AWS. Once visitors connect to CloudFront, high-volume attack traffic is handled first by the **edge locations** and the built-in **AWS Shield Standard** instead of hitting the data center directly.

- **AWS Shield Advanced**: It protects AWS resources that are added to it, such as a CloudFront distribution or a load balancer, and this company has no AWS resources.
- **Amazon GuardDuty**: It analyzes activity in AWS accounts and reports findings. It does not absorb traffic for servers in a data center.
- **AWS Direct Connect**: It is a dedicated line between the data center and AWS. Visitors and attack traffic would still reach the data center directly over the internet.

AWS documentation: [How AWS Shield works](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html), [What is Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)

</Quiz>

<Quiz
  qnum={32}
  total={45}
  question="A company has used AWS for one year. The finance manager wants to see the cost of each past month and, in the same chart, the estimated cost of the next three months based on this history. Which tool is the best fit?"
  options={[
    'AWS Budgets',
    'AWS Cost Explorer',
    'AWS Cost and Usage Report',
    'AWS Pricing Calculator',
  ]}
  answer={1}>

**Correct: B**

**AWS Cost Explorer** shows past costs in charts and can **forecast** the coming costs based on the history.

- **AWS Budgets**: It compares spending with an amount that you set and sends notifications. It does not chart the costs of the next three months.
- **AWS Cost and Usage Report**: It delivers detailed files about past usage and costs and contains no forecast of future costs.
- **AWS Pricing Calculator**: It estimates what a planned set of services will cost. It does not draw past costs and a forecast in one chart.

AWS documentation: [Analyzing your costs and usage with AWS Cost Explorer](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html)

</Quiz>

<Quiz
  qnum={33}
  total={45}
  question="The AWS usage of a marketing company varies so much from month to month that the company cannot set a reasonable budget amount. The team wants to be notified automatically when the spending on a service suddenly departs from its usual pattern. Which tool is the best fit?"
  options={[
    'AWS Cost Anomaly Detection',
    'AWS Compute Optimizer',
    'AWS Trusted Advisor',
    'AWS Budgets',
  ]}
  answer={0}>

**Correct: A**

**AWS Cost Anomaly Detection** uses machine learning to learn the usual spending pattern of each service and sends a notification about **unusual spending**. No budget amount has to be set first.

- **AWS Compute Optimizer**: It recommends suitable instance sizes based on usage. It does not watch whether spending departs from the usual pattern.
- **AWS Trusted Advisor**: It checks the account against best practices and gives recommendations. It does not learn the usual spending pattern of each service.
- **AWS Budgets**: It notifies you when actual or forecast spending exceeds an amount that you set. The usage of this company varies too much to set a suitable amount.

AWS documentation: [Detecting unusual spend with AWS Cost Anomaly Detection](https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html)

</Quiz>

<Quiz
  qnum={34}
  total={45}
  question="A company plans to use one Linux EC2 instance with On-Demand pricing that runs 24 hours a day, and has estimated its monthly cost with AWS Pricing Calculator. Which change to the plan increases the estimated monthly cost?"
  options={[
    'Switch to the Windows Server operating system',
    'Switch to pricing with a one-year Savings Plan',
    'Use another Availability Zone in the same Region',
    'Run it only ten hours a day, in the daytime',
  ]}
  answer={0}>

**Correct: A**

For the same instance type, the On-Demand price for **Windows Server** includes the **operating system license**, so it is higher than for Linux. An EC2 estimate depends on the operating system, the instance type, the running time, the Region, and the pricing model.

- **One-year Savings Plan**: An instance that runs all day has steady usage. A one-year commitment gives a lower rate, so the monthly cost goes down.
- **Another Availability Zone**: The On-Demand price is the same in every Availability Zone of a Region, so the monthly cost of the instance does not change.
- **Ten hours a day**: On-Demand Instances are charged by running time. Going from 24 to 10 hours a day lowers the monthly cost.

AWS documentation: [Amazon EC2 On-Demand Pricing](https://aws.amazon.com/ec2/pricing/on-demand/)

</Quiz>

<Quiz
  qnum={35}
  total={45}
  question="A mapping company processes millions of satellite images every week. Each image is independent, and when an instance stops suddenly, its image is automatically processed again on another instance. There is no deadline, and the company does not want a long-term commitment. Which EC2 purchasing option has the lowest cost?"
  options={[
    'Dedicated Hosts',
    'One-year Savings Plans',
    'Spot Instances',
    'On-Demand Instances',
  ]}
  answer={2}>

**Correct: C**

**Spot Instances** use spare AWS capacity and usually have the largest discount. The trade-off is that AWS can take the instances back. Every image can be processed again on its own, so this job **tolerates interruptions**.

- **Dedicated Hosts**: They provide a whole physical server, which suits software licenses bound to a host or compliance rules. This job has no such need.
- **One-year Savings Plans**: They give a discount in exchange for a one-year commitment, and this company does not want a long-term commitment.
- **On-Demand Instances**: They need no commitment either, but the price is usually much higher than for Spot. This job tolerates interruptions, so there is no reason to pay more.

AWS documentation: [Spot Instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html)

</Quiz>

<Quiz
  qnum={36}
  total={45}
  question="The booking website of a company has steady compute usage all year, and the company is willing to commit to one year in exchange for a discount. Within that year, it plans to switch to a newer instance family and move the system to another Region. With which purchasing option does the discount continue to apply?"
  options={[
    'Compute Savings Plans',
    'On-Demand Capacity Reservations',
    'Standard Reserved Instances',
    'EC2 Instance Savings Plans',
  ]}
  answer={0}>

**Correct: A**

With **Compute Savings Plans**, the commitment is an hourly amount that is **not tied to an instance family, a size, or a Region**. After a change of family or a move to another Region, the discount is still applied automatically.

- **On-Demand Capacity Reservations**: They hold instance capacity in one Availability Zone and provide no discount by themselves.
- **Standard Reserved Instances**: They are limited to the instance family and Region chosen at purchase. The company could not use the discount after changing the family and moving.
- **EC2 Instance Savings Plans**: They are tied to one instance family in one Region. The discount stops applying when the family changes or the system moves to another Region.

AWS documentation: [What are Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html), [Savings Plans compared with Reserved Instances](https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-ris.html)

</Quiz>

<Quiz
  qnum={37}
  total={45}
  question="An online course company opens AWS Trusted Advisor and finds that it cannot view the results of the cost optimization checks. The company only wants to unlock all checks, does not need a designated Technical Account Manager (TAM), and wants to pay as little as possible. Which support plan is the best fit?"
  options={[
    'AWS Unified Operations',
    'AWS Enterprise Support',
    'AWS Basic Support',
    'AWS Business Support+',
  ]}
  answer={3}>

**Correct: D**

**Business Support+** is the least expensive plan that includes **all Trusted Advisor checks**. It starts at USD 29 per account per month.

- **Unified Operations**: It is the highest plan, designed for mission-critical systems, and costs far more than this company needs to spend.
- **Enterprise Support**: It also includes all checks, but it starts at USD 5,000 per month and includes a TAM that this company does not need.
- **Basic Support**: It includes only some core checks. The results of the cost optimization checks are not visible.

AWS documentation: [AWS Support Plans](https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html), [AWS Trusted Advisor](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html)

</Quiz>

<Quiz
  qnum={38}
  total={45}
  question="The order matching system of a stock exchange must not stop during trading hours. Management requires AWS experts who know this system to respond to a critical incident within 5 minutes, and the budget has been approved. Which support plan is the best fit?"
  options={[
    'AWS Unified Operations',
    'AWS Basic Support',
    'AWS Business Support+',
    'AWS Enterprise Support',
  ]}
  answer={0}>

**Correct: A**

**Unified Operations** is designed for mission-critical systems. It comes with a dedicated team of experts and a **5-minute** response for critical incidents.

- **Basic Support**: It covers account and billing questions, without engineers for technical cases.
- **Business Support+**: It responds within 30 minutes when a business-critical system is down, and it has no dedicated team that knows this system.
- **Enterprise Support**: It includes a designated Technical Account Manager (TAM), but the response to critical cases can take up to 15 minutes, which does not meet the 5-minute requirement.

AWS documentation: [AWS Support Plans](https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html)

</Quiz>

<Quiz
  qnum={39}
  total={45}
  question="The results of AWS Trusted Advisor show that an RDS database runs in a single Availability Zone only and that no snapshots of several EBS volumes have been created for a long time. To which check category do these results belong?"
  options={[
    'Security',
    'Cost optimization',
    'Fault tolerance',
    'Performance',
  ]}
  answer={2}>

**Correct: C**

The **fault tolerance** category checks whether a system can keep running or recover when something fails. A database in a single Availability Zone has no standby that can take over, and with old snapshots more data is lost when a volume fails.

- **Security**: It checks for settings that could let attackers in, such as a root user without MFA. The two results here are not about access control.
- **Cost optimization**: It finds money that can be saved, such as idle load balancers. Fixing the two results here would add cost instead.
- **Performance**: It checks for settings that slow a system down, such as instances with very high utilization. The two results here are not about speed.

AWS documentation: [Trusted Advisor check reference](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor-check-reference.html), [AWS Trusted Advisor](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html)

</Quiz>

<Quiz
  qnum={40}
  total={45}
  question="An account with Basic Support tries to launch more On-Demand EC2 instances and receives an error message saying that the account has reached its vCPU limit in this Region. What should the company do?"
  options={[
    'Use another Availability Zone in the Region',
    'Buy a one-year Savings Plan for the instances',
    'Upgrade to AWS Business Support+ first',
    'Request a quota increase in Service Quotas',
  ]}
  answer={3}>

**Correct: D**

AWS sets **service quotas** for every account, and many of them can be raised through a request in **Service Quotas**. Such a request is possible with any support plan.

- **Another Availability Zone**: This limit applies to the whole Region. Another Availability Zone does not add any available vCPUs.
- **Savings Plan**: It only lowers the price of compute. It does not raise the number of vCPUs that the account can launch.
- **Upgrade the support plan**: Raising a quota does not require a paid support plan. An account with Basic Support can submit the request too.

AWS documentation: [Requesting a quota increase](https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html)

</Quiz>

<Quiz
  qnum={41}
  total={45}
  question="Visitors to the website of a travel agency connect only to an Application Load Balancer. It forwards the requests to the web servers, which query a database. Company policy allows only components that visitors connect to directly in public subnets. Where should the web servers and the database be placed?"
  options={[
    'Web servers in a public subnet, database in a private subnet',
    'Web servers in a private subnet, database in a public subnet',
    'Web servers and database both in public subnets',
    'Web servers and database both in private subnets',
  ]}
  answer={3}>

**Correct: D**

A public subnet has a route to an internet gateway, and a **private subnet** does not. Visitors connect directly only to the **load balancer**, so the web servers and the database both belong in private subnets. They can still reach each other inside the VPC.

- **Only the database private**: The load balancer forwards the requests of the visitors, who never connect to the web servers directly. Under the policy, the web servers cannot be in a public subnet.
- **Only the web servers private**: The database only answers queries from the web servers. Visitors do not connect to it directly, so the policy does not allow it in a public subnet.
- **Both public**: Visitors connect directly only to the load balancer, so both components would violate the policy.

AWS documentation: [Subnets for your VPC](https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html)

</Quiz>

<Quiz
  qnum={42}
  total={45}
  question="A factory uses an AWS Outposts rack in its own data center to run AWS services on site. According to the shared responsibility model, which two tasks is the factory responsible for? (Choose TWO)"
  options={[
    'Supply power and network connections for the rack',
    'Monitor the health of the server hardware',
    'Update the virtualization software of the rack',
    'Control who can enter the data center',
    'Replace failed hardware in the rack',
  ]}
  answer={[0, 3]}>

**Correct: A, D**

AWS Outposts places AWS hardware at the site of the customer. **AWS maintains the hardware and the underlying software of the rack**, but the site belongs to the customer. That makes the customer responsible for **physical security, power, and network connections**.

- **Monitor hardware health**: AWS monitors the hardware of the rack and arranges maintenance when it is needed.
- **Update virtualization software**: AWS updates the underlying software that runs the AWS services, just as it does in a Region.
- **Replace failed hardware**: AWS manages the hardware of the rack and is responsible for replacing it when it fails.

AWS documentation: [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/), [Site requirements for Outposts racks](https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html)

</Quiz>

<Quiz
  qnum={43}
  total={45}
  question="A finance manager compares the total costs over five years. For the company's own data center, only the purchase price of the servers is counted. For AWS, the complete monthly bills are counted. The conclusion is that the data center is cheaper. Which two items should be added on the data center side to make the comparison fair? (Choose TWO)"
  options={[
    'Salaries of the customer service team',
    'Staff who develop system features',
    'Power and cooling for the data center',
    'Staff who repair the server hardware',
    'Charges for data transfer out of AWS',
  ]}
  answer={[2, 3]}>

**Correct: C, D**

The comparison should use the **total cost of ownership (TCO)**. Besides buying servers, a data center needs **power, cooling, space, and staff to maintain the hardware**. On AWS, these costs are already reflected in the service prices.

- **Customer service salaries**: This expense does not depend on where the system runs. It is not a cost of the data center.
- **Feature development**: These people are needed whether the system runs in the data center or on AWS. Adding them only on the data center side would distort the comparison.
- **Data transfer out**: This is an AWS charge and is already included in the complete monthly bills.

AWS documentation: [AWS Cloud Economics](https://aws.amazon.com/economics/)

</Quiz>

<Quiz
  qnum={44}
  total={45}
  question="A team has to store files that users upload and cannot predict how fast they will grow. The team does not want to decide on a capacity in advance or pay for space that is not used yet. Which two services fit best? (Choose TWO)"
  options={[
    'Amazon EBS',
    'Amazon S3',
    'Amazon FSx for Windows File Server',
    'Amazon EFS',
    'EC2 instance store',
  ]}
  answer={[1, 3]}>

**Correct: B, D**

The capacity of S3 and EFS **grows and shrinks with the data**, and you pay for the **data that is actually stored**. No size has to be set first.

- **Amazon EBS**: You set the size when you create a volume and pay for that size, including space that is not used yet.
- **FSx for Windows File Server**: You set the storage capacity when you create the file system and also pay for space that is not used yet.
- **EC2 instance store**: Its capacity is determined by the instance type and does not grow with the files. The data is also lost when the instance stops.

AWS documentation: [What is Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html), [What is Amazon Elastic File System](https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html)

</Quiz>

<Quiz
  qnum={45}
  total={45}
  question="The EC2 instances of a company have been running for six months. The team wants to know which instances are too large and which commitment for Savings Plans would pay off best. Which two tools provide these recommendations based on past usage? (Choose TWO)"
  options={[
    'AWS Budgets',
    'AWS Cost Explorer',
    'AWS Cost and Usage Report',
    'AWS Pricing Calculator',
    'AWS Compute Optimizer',
  ]}
  answer={[1, 4]}>

**Correct: B, E**

**Compute Optimizer** analyzes how the instances are used and recommends suitable sizes. **Cost Explorer** uses past usage to recommend a commitment for Savings Plans.

- **AWS Budgets**: It notifies you when spending exceeds an amount that you set. It does not recommend instance sizes or commitments.
- **AWS Cost and Usage Report**: It delivers raw usage and cost details that you have to analyze yourself. It gives no recommendations.
- **AWS Pricing Calculator**: It estimates the cost of a setup that you choose. It does not look for instances that are too large.

AWS documentation: [What is AWS Compute Optimizer](https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html), [Savings Plans recommendations](https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-recommendations.html)

</Quiz>

---

👉 16 more questions: [CLF Practice Questions (2): Other Services](./more-services-quiz.md)

👉 Now take the full exam: [CLF Full Mock Exam (65 questions)](./clf-mock-exam.md)

🎉 Your CLF foundation is set! Ready for the architect cert? Next 👉 [SAA Exam Info & Study Plan](../saa/exam-info.md)
