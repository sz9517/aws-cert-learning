---
sidebar_position: 9
title: CLF Full Mock Exam B (65 questions)
---

# CLF Full Mock Exam B (65 questions)

This is the **second** CLF-C02 full mock exam (Exam B): 65 brand-new original questions, entirely different from the first one, to add practice volume and test whether it has all come together. Questions are weighted across the four official domains: Cloud Concepts, Security and Compliance, Technology and Services, and Billing, Pricing, and Support. Click Start above to begin the timer (about 90 minutes), answer everything, then hit Submit to see your score and a per-domain breakdown. A few questions are **multiple-answer (Choose TWO)**; the rest are single-answer. All questions are **original** style-matched content, not real exam questions.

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
  question="During tax season, an accounting firm needs to run software on Amazon EC2 that supports only Windows Server. After three months, the software will no longer be needed. The firm has no Windows Server licenses and does not want to pay a license fee in advance. Which approach fits best?"
  options={[
    'Buy perpetual licenses and use them on EC2',
    'Use EC2 instances that run Linux instead',
    'Bring existing licenses to EC2 (BYOL)',
    'Use EC2 instances with the license included',
  ]}
  answer={3}>

**Correct: D**

The price of these instances already includes the **Windows Server license**. It is charged for the time that the instances run and ends when they are terminated. A license fee that would have been paid in advance becomes a **variable expense**.

- **Buying perpetual licenses**: This requires a license fee in advance, and the software is needed for only three months.
- **Linux instances**: They need no Windows license, but the software supports only Windows Server.
- **Bring your own license (BYOL)**: This approach reuses licenses that have already been bought, but the firm has none.

AWS documentation: [Amazon EC2 On-Demand Pricing](https://aws.amazon.com/ec2/pricing/on-demand/)

</Quiz>

<Quiz
  qnum={2}
  total={65}
  question="After an online course company moved its website to AWS, it listed four changes. Which change is the best example of cloud elasticity?"
  options={[
    'A new test environment is ready for use within ten minutes',
    'The website stays available when one of the instances fails',
    'Videos are now delivered from the edge location closest to each student',
    'When visitors are few at night, instances are removed automatically',
  ]}
  answer={3}>

**Correct: D**

**Elasticity** means that resources grow automatically with demand and also shrink automatically with demand. Instances that are not needed late at night are removed, so the company does not pay for idle capacity.

- **Fast test environment**: This is speed and agility: it takes less time to get resources. It is not about the amount of resources following demand.
- **Available during a failure**: This is high availability: the service continues when a component fails. The amount of resources does not follow demand.
- **Delivery from a nearby location**: This is lower latency through the global infrastructure. The amount of resources does not follow demand.

AWS documentation: [What is Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html), [Six advantages of cloud computing](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

</Quiz>

<Quiz
  qnum={3}
  total={65}
  question="A company has used AWS for one year. A manager wants to use one figure to check whether the speed and agility of the teams have improved. Which figure is the most suitable?"
  options={[
    'Average monthly cloud cost for each user',
    'Days from requesting a test environment to using it',
    'Average server utilization during off-peak hours',
    'Total minutes per quarter when the website is down',
  ]}
  answer={1}>

**Correct: B**

**Speed and agility** come from shortening the time needed to get resources, for example from weeks to minutes. The sooner a requested environment is ready, the sooner a team can test a new idea.

- **Cost for each user**: This shows cost efficiency. A lower cost does not mean that resources are available sooner.
- **Average utilization**: This shows whether capacity matches demand. It says nothing about how quickly a team can start its work.
- **Minutes of downtime**: This shows availability, that is, how long the service is interrupted. It does not show how quickly teams get resources.

AWS documentation: [Six advantages of cloud computing](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

</Quiz>

<Quiz
  qnum={4}
  total={65}
  question="Employees in the office connect to AWS over a VPN to use the systems of their company. All systems of this design company run on AWS, and its own data center is closed. Which deployment model does the company use?"
  options={[
    'On-premises deployment',
    'Multicloud deployment',
    'Hybrid deployment',
    'Cloud deployment',
  ]}
  answer={3}>

**Correct: D**

A deployment model describes where the systems run. All of them run on AWS, so this is a **cloud deployment**. The type of network connection that employees use does not change the model.

- **On-premises deployment**: In this model, the systems run in the company's own data center, but the data center of this company is closed.
- **Multicloud deployment**: This model uses two or more cloud providers at the same time, but all systems of this company run on AWS.
- **Hybrid deployment**: This model keeps part of the systems in the company's own data center and connects them to the cloud. Here the VPN only connects employees, and no system is left on premises.

AWS documentation: [What is AWS Site-to-Site VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html)

</Quiz>

<Quiz
  qnum={5}
  total={65}
  question="An IT department has designed three standard test environments. The company wants employees in every department to launch one of them on their own without having to understand templates. Employees must not be able to create resources outside these three environments. Which AWS service is the best fit?"
  options={[
    'AWS Control Tower',
    'AWS Service Catalog',
    'AWS Systems Manager',
    'AWS CloudFormation',
  ]}
  answer={1}>

**Correct: B**

In **AWS Service Catalog**, the IT department can offer the three environments as approved products. Employees only have permission to use these products, so they can launch them on their own and cannot create anything else.

- **AWS Control Tower**: It is used to set up and govern multiple AWS accounts. The question is about test environments, not new accounts.
- **AWS Systems Manager**: It is mainly used to manage servers that are already running, for example to install patches and run commands. It is not a service from which employees choose standard environments.
- **AWS CloudFormation**: It creates resources from templates. Employees would have to work with the templates themselves and would usually need permission to create the underlying resources, so they would not be limited to the three environments.

AWS documentation: [What is AWS Service Catalog](https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html)

</Quiz>

<Quiz
  qnum={6}
  total={65}
  question="A team created its own VPC in the Tokyo Region, and its two EC2 instances are in the same Availability Zone. The team wants to launch two more instances in another Availability Zone in Tokyo and reuse existing resources as far as possible. Which resource does the team have to provide separately for the new Availability Zone?"
  options={[
    'Subnet',
    'IAM role',
    'Security group',
    'VPC',
  ]}
  answer={0}>

**Correct: A**

Each **subnet** belongs to exactly one Availability Zone, so the new Availability Zone needs its own subnet. A **VPC** covers the Availability Zones of the whole Region and does not have to be created again.

- **IAM role**: IAM is a global service. The same role can be used in any Availability Zone.
- **Security group**: It belongs to the VPC, not to an Availability Zone. New instances in the same VPC can use it.
- **VPC**: It covers all Availability Zones in the Region. The team can add a subnet to the same VPC.

AWS documentation: [Subnets for your VPC](https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html)

</Quiz>

<Quiz
  qnum={7}
  total={65}
  question="All editors of an animation studio work in the same city. The nearest AWS Region is 800 km away, and the picture lags noticeably when they work remotely on EC2 workstations. The studio has no data center of its own. Which type of AWS infrastructure can reduce this delay the most?"
  options={[
    'Another Availability Zone',
    'AWS Outposts',
    'AWS Local Zones',
    'Edge locations',
  ]}
  answer={2}>

**Correct: C**

**AWS Local Zones** place services such as compute and storage near large cities. When the workstations run in a Local Zone close to the editors, the delay becomes shorter.

- **Another Availability Zone**: The Availability Zones of a Region are not far from each other. Another one would still be about 800 km away from the editors.
- **AWS Outposts**: It installs AWS equipment in a data center that the customer provides, and the studio has none.
- **Edge locations**: They cache content or let traffic enter the AWS network nearby. EC2 workstations cannot run there.

AWS documentation: [How Local Zones work](https://docs.aws.amazon.com/local-zones/latest/ug/how-local-zones-work.html)

</Quiz>

<Quiz
  qnum={8}
  total={65}
  question="After a travel agency moved to AWS, its staff no longer replace disks or maintain the cooling system. Equipment that used to be paid for in full every three years is now a monthly payment based on usage. Which two advantages of the cloud do these two changes represent best? (Choose TWO)"
  options={[
    'Stop guessing how much capacity is needed',
    'Stop running and maintaining data centers',
    'Trade fixed expense for variable expense',
    'Deploy applications globally in minutes',
    'Benefit from massive economies of scale',
  ]}
  answer={[1, 2]}>

**Correct: B, C**

No longer maintaining hardware and cooling means that the agency can **stop spending money on running and maintaining data centers**. Replacing one large payment for equipment with payments based on usage means **trading fixed expense for variable expense**.

- **Stop guessing capacity**: This is about adjusting the amount of resources at any time. The question does not mention buying too much or too little capacity.
- **Go global in minutes**: This is about launching quickly in several Regions. The question does not mention geography.
- **Economies of scale**: This is about AWS lowering unit prices because it serves many customers. The question does not mention a change in unit prices.

AWS documentation: [Six advantages of cloud computing](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

</Quiz>

<Quiz
  qnum={9}
  total={65}
  question="A dental clinic wants to use a ready-made appointment system in a web browser and have the cost added to its existing AWS bill. The clinic has no IT staff, so it cannot maintain servers or update software. Which approach fits best?"
  options={[
    'Subscribe to a container product in AWS Marketplace',
    'Subscribe to a SaaS product in AWS Marketplace',
    'Install open-source software on Amazon EC2',
    'Subscribe to an AMI product in AWS Marketplace',
  ]}
  answer={1}>

**Correct: B**

The vendor runs, maintains, and updates a **SaaS** product. The clinic only signs in and uses it. With a subscription in AWS Marketplace, the cost is added to the AWS bill.

- **Container product**: It has to be deployed in the clinic's own container environment, and the clinic would have to handle later updates.
- **Software on Amazon EC2**: The clinic would have to install and update the operating system and the software, but it has no IT staff.
- **AMI product**: It runs on the clinic's own EC2 instances, so the clinic would have to handle the server and the software updates.

AWS documentation: [AMI-based products in AWS Marketplace](https://docs.aws.amazon.com/marketplace/latest/userguide/ami-products.html), [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={10}
  total={65}
  question="A company uses three cloud services: accounting software that is ready to use after signing in with a web browser, virtual servers whose operating system the company manages itself, and a managed service that puts a website online after the code is uploaded. In this order, to which service models do they belong?"
  options={[
    'SaaS, IaaS, PaaS',
    'SaaS, PaaS, IaaS',
    'IaaS, PaaS, SaaS',
    'PaaS, IaaS, SaaS',
  ]}
  answer={0}>

**Correct: A**

Software that is ready to use is SaaS. Virtual servers whose operating system the customer manages are **IaaS**. A service where the customer takes care of the code and the provider manages what is underneath is PaaS. To tell them apart, first ask **which parts the customer still has to manage**.

- **SaaS, PaaS, IaaS**: The company manages the operating system of the virtual servers itself, so they are IaaS. The managed service for uploaded code is PaaS.
- **IaaS, PaaS, SaaS**: The accounting software is ready to use after signing in, so it is SaaS. Virtual servers whose operating system the company manages itself are IaaS.
- **PaaS, IaaS, SaaS**: The accounting software does not need any code from the company, so it is SaaS. The managed service that runs the company's code is PaaS.

AWS documentation: [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/), [What is AWS Elastic Beanstalk (an example of PaaS)](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html)

</Quiz>

<Quiz
  qnum={11}
  total={65}
  question="A bank in Switzerland has agreed with its customers that account data may be stored only in Switzerland. In the evaluation, Stockholm has the lowest cost, Frankfurt is closest to most customers, and the other systems of the bank run in Ireland. All Regions below offer the services that the bank needs. Which Region should the bank choose?"
  options={[
    'Europe (Stockholm)',
    'Europe (Ireland)',
    'Europe (Frankfurt)',
    'Europe (Zurich)',
  ]}
  answer={3}>

**Correct: D**

When a company chooses a Region, it must first meet the **limits on where data may be stored** and then compare cost and latency. Of the four Regions, Zurich is the one in Switzerland.

- **Stockholm**: It has the lowest cost, but it is in Sweden, so the data would leave Switzerland.
- **Ireland**: The other systems of the bank run here, but the data would be stored outside Switzerland, which breaks the agreement with the customers.
- **Frankfurt**: It is closest to most customers, but it is in Germany, so the data would leave Switzerland.

AWS documentation: [AWS Regions](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html)

</Quiz>

<Quiz
  qnum={12}
  total={65}
  question="A team has a rule that each release changes only a small part and can be rolled back immediately if something goes wrong. Every week, the team also reviews how it handled problems and updates its runbooks. To which pillar of the AWS Well-Architected Framework do these practices mainly belong?"
  options={[
    'Reliability',
    'Operational Excellence',
    'Performance Efficiency',
    'Cost Optimization',
  ]}
  answer={1}>

**Correct: B**

The **Operational Excellence** pillar is about how a team makes changes, handles events, and keeps improving its procedures. Small, reversible changes and regular improvement of procedures are design principles of this pillar.

- **Reliability**: It is about whether a system works correctly and recovers from failures, for example by running in several Availability Zones. The question is about how the team makes changes and improves its procedures.
- **Performance Efficiency**: It is about choosing suitable resources for the requirements. The question does not mention performance or resource types.
- **Cost Optimization**: It is about avoiding unnecessary spending. The question does not mention cost.

AWS documentation: [The six pillars of AWS Well-Architected](https://aws.amazon.com/architecture/well-architected/), [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)

</Quiz>

<Quiz
  qnum={13}
  total={65}
  question="An order system currently runs in a single Availability Zone. The company wants orders to be processed as usual even if an entire Availability Zone fails. It does not need protection against the failure of a whole Region, and it does not want to maintain a second Region. Which approach fits best?"
  options={[
    'Run the system in three Availability Zones of the same Region',
    'Run the whole system in two Regions at the same time',
    'Run three times as many instances in the same Availability Zone',
    'Take nightly snapshots to restore in another Availability Zone',
  ]}
  answer={0}>

**Correct: A**

Each Availability Zone has its own power and networking. When the system runs in **multiple Availability Zones** at the same time and one of them fails, the others continue to process orders.

- **Two Regions**: This also survives the failure of an Availability Zone, but the company would have to maintain a second Region, which it neither needs nor wants.
- **More instances in one Availability Zone**: This helps when a single instance fails. When the whole Availability Zone fails, all instances stop together.
- **Nightly snapshots**: Restoring takes time, and orders placed after the last snapshot would be lost, so processing would not continue as usual.

AWS documentation: [Regions and Availability Zones](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html), [AWS Well-Architected Framework: Reliability pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html)

</Quiz>

<Quiz
  qnum={14}
  total={65}
  question="A team usually adjusts its production environment by hand in the console, and twice a wrong setting was noticed only after the change. The manager now requires that a colleague approves every change before it takes effect and that the content of every earlier version can be looked up. Which approach fits best?"
  options={[
    'Use IAM policies to limit who can make changes',
    'Keep resource templates in Git and deploy them after review',
    'Check every change to the resources with AWS Config rules',
    'Record every change to the resources with AWS CloudTrail',
  ]}
  answer={1}>

**Correct: B**

Writing infrastructure as templates and keeping them in Git is **infrastructure as code (IaC)**. Changes are reviewed before they are deployed, and every earlier version stays in the Git history.

- **IAM policies**: They decide who can make changes, but people with permission could still change settings directly, and earlier versions would not be kept.
- **AWS Config rules**: They evaluate resource settings automatically. They do not pass a change to a colleague for review first.
- **AWS CloudTrail**: It records actions that have already been taken. It does not let a colleague review a change before it takes effect.

AWS documentation: [AWS CloudFormation best practices](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/best-practices.html)

</Quiz>

<Quiz
  qnum={15}
  total={65}
  question="A company runs 12 On-Demand Instances all year round, each for a different system, and their CPU and memory utilization is only about 10%. The company wants to lower the cost but does not want a long-term commitment, and the systems may be stopped only during scheduled maintenance windows. Which approach fits best?"
  options={[
    'Move everything to Spot Instances',
    'Scale in at off-peak times with Auto Scaling',
    'Buy one-year Reserved Instances',
    'Change to smaller instance types',
  ]}
  answer={3}>

**Correct: D**

On-Demand Instances are billed by size and running time, even while the CPU is mostly idle. A long-term utilization of about 10% shows that the instances are too large. Changing to a smaller size is called **rightsizing**, and it lowers the cost directly.

- **Spot Instances**: AWS can take them back at any time when it needs the capacity, but these systems may be stopped only during maintenance windows.
- **Auto Scaling**: Each instance runs a different system, so removing an instance would stop one of the systems.
- **Reserved Instances**: This discount requires a one-year commitment, and the company would still pay for capacity that it does not use.

AWS documentation: [What is AWS Compute Optimizer](https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html), [Change the instance type](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-resize.html)

</Quiz>

<Quiz
  qnum={16}
  total={65}
  question="An engineer has a company laptop with a web browser, but the company does not allow any software to be installed on it. The engineer needs to view charts of the AWS costs for this month and also run a few AWS CLI commands that a colleague has written. Which two options should the engineer use? (Choose TWO)"
  options={[
    'AWS CloudFormation',
    'AWS CloudShell',
    'AWS SDK',
    'AWS CLI on the local computer',
    'AWS Management Console',
  ]}
  answer={[1, 4]}>

**Correct: B, E**

The **AWS Management Console** shows costs as charts in the browser. **AWS CloudShell** is also used in the browser and already has the AWS CLI installed, so no software has to be installed on the laptop.

- **AWS CloudFormation**: It creates resources from templates. It does not run CLI commands or show cost charts.
- **AWS SDK**: It is used to call AWS from program code. It is not meant for running existing CLI commands or showing cost charts.
- **AWS CLI on the local computer**: It can run the commands, but it has to be installed on the laptop first, which the company does not allow.

AWS documentation: [AWS CloudShell User Guide](https://docs.aws.amazon.com/cloudshell/latest/userguide/welcome.html)

</Quiz>

## Part 2  Security and Compliance

<Quiz
  qnum={17}
  total={65}
  question="On the physical hosts of Amazon EC2, the software that divides one host into several virtual machines needs a security update. A company has 30 instances running on these hosts. Who is responsible for installing this update?"
  options={[
    'AWS alone',
    'The company alone',
    'AWS and the company together',
    'The operating system vendor',
  ]}
  answer={0}>

**Correct: A**

The data centers, the physical hosts, and the virtualization layer are part of **security of the cloud**, which AWS takes care of. The company is responsible for the operating system, the applications, and the data inside its instances.

- **The company**: The company patches the operating system inside its instances. It has no access to the physical hosts underneath.
- **Both together**: Each side has its own parts to patch, but this update concerns only the physical hosts, which are entirely on the AWS side.
- **Operating system vendor**: The vendor releases updates for its own operating system, but it does not maintain the physical hosts of AWS.

AWS documentation: [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={18}
  total={65}
  question="An employee deleted a database table by mistake yesterday. The company installed this database itself on an EC2 instance, the data is stored on an EBS volume, and no backup has ever been set up. The company asks AWS whether the table can be recovered. What is the most likely result?"
  options={[
    'AWS restores the table from an automated database backup',
    'AWS restores the table from a daily EBS snapshot',
    'AWS has no backup that could restore the table',
    'AWS restores the table from a copy in another Availability Zone',
  ]}
  answer={2}>

**Correct: C**

When a customer installs a database on EC2, **the customer is responsible for the data and its backups**. The company never created a snapshot or any other backup, so AWS has nothing to restore.

- **Automated database backup**: Automated backups are a feature of managed databases such as Amazon RDS, but the company installed this database itself.
- **Daily EBS snapshot**: The company has to create or schedule snapshots itself, and it has never set up any backup.
- **Copy in another Availability Zone**: A standard EBS volume keeps its copies within one Availability Zone, and the deletion is applied to these copies as well.

AWS documentation: [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/), [Amazon EBS snapshots](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html)

</Quiz>

<Quiz
  qnum={19}
  total={65}
  question="A startup registered its AWS account with the private email address of one of its engineers, who leaves the company next week. The root user already has MFA enabled, the company keeps the MFA device, and the root user has no access keys. What should the company do first?"
  options={[
    'Change the email address of the root user',
    'Change the sign-in password of the root user',
    'Delete the access keys of the root user',
    'Register an MFA device for the root user',
  ]}
  answer={0}>

**Correct: A**

The root user signs in with the **registered email address**, and password reset messages and important notices go to this mailbox. With a mailbox that the company manages, the company keeps control of the account after the engineer has left.

- **Changing the password**: A new password helps, but password reset messages would still go to the engineer's private mailbox, so the company would not have full control of the account.
- **Deleting access keys**: The root user has no access keys, so this action would change nothing.
- **Registering an MFA device**: MFA is already enabled and the company has the device. The real risk is the mailbox.

AWS documentation: [Update the primary email address for your AWS account](https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-root-user-email.html), [AWS account root user](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html)

</Quiz>

<Quiz
  qnum={20}
  total={65}
  question="The IAM user of an external designer belongs to a group whose policy allows reading files from an S3 bucket and uploading files to it. While the contract is on hold, an administrator attaches a policy to this IAM user that explicitly denies all S3 actions. What can the designer do with this bucket now?"
  options={[
    'Read files and upload files',
    'Read files but not upload files',
    'Upload files but not read files',
    'Neither read nor upload files',
  ]}
  answer={3}>

**Correct: D**

IAM evaluates all policies of the user and of the group together. If one of them contains an **explicit deny** for an action, the action is denied, even if another policy allows it.

- **Read and upload**: The allow from the group still exists, but the explicit deny in the user policy takes priority.
- **Read only**: The explicit deny covers all S3 actions, and that includes reading.
- **Upload only**: The explicit deny covers all S3 actions, and that includes uploading.

AWS documentation: [Policy evaluation logic](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html), [The difference between explicit and implicit denies](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html)

</Quiz>

<Quiz
  qnum={21}
  total={65}
  question="An auditor asks a clinic to prove that the AWS data centers where its patient records are stored have access control and camera surveillance. What is the best way for the clinic to do this?"
  options={[
    'Export the compliance results from AWS Config',
    'Ask AWS for an on-site inspection of the data center',
    'Download AWS audit reports from AWS Artifact',
    'Export the account activity from AWS CloudTrail',
  ]}
  answer={2}>

**Correct: C**

AWS is responsible for the physical security of its data centers, and independent auditors examine it. **AWS Artifact** offers their reports, such as the SOC reports, and the clinic can download them for its auditor.

- **AWS Config**: It evaluates the settings of the clinic's own resources. It cannot prove the physical security of AWS data centers.
- **On-site inspection**: AWS data centers hold the data of many customers and are generally not open to on-site inspections by customers. Reports from independent auditors provide the proof instead.
- **AWS CloudTrail**: It records API activity in the account. It does not cover who enters a data center.

AWS documentation: [AWS Artifact](https://aws.amazon.com/artifact/), [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/)

</Quiz>

<Quiz
  qnum={22}
  total={65}
  question="A manager wants to know who changed the rules of a security group in the console yesterday. No audit or logging feature has ever been enabled in this AWS account. How can the manager find out?"
  options={[
    'Check the event history in AWS CloudTrail',
    'Enable AWS Config and check the resource timeline',
    'Check the events in the AWS Health Dashboard',
    'Create a CloudTrail trail and check its log files',
  ]}
  answer={0}>

**Correct: A**

The **CloudTrail event history** keeps the management events of the past 90 days by default, without any setup. The record of the rule change shows who made it and when.

- **AWS Config**: It starts to record configuration changes after it is enabled, so yesterday's change is not visible.
- **AWS Health Dashboard**: It shows AWS service events and maintenance notices that affect the account. It does not record what users do.
- **Creating a trail**: A trail starts to store events in S3 after it is created. It does not include yesterday's actions.

AWS documentation: [Working with CloudTrail event history](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html)

</Quiz>

<Quiz
  qnum={23}
  total={65}
  question="A company uses an AWS Config rule to check whether EBS volumes are encrypted. No automatic remediation is configured. One day, an engineer creates an unencrypted volume. What is the result?"
  options={[
    'The volume is not created and a permission error is shown',
    'The volume is created and then deleted after the check',
    'The volume is created and flagged as noncompliant',
    'The volume is created and then encrypted automatically',
  ]}
  answer={2}>

**Correct: C**

An **AWS Config** rule checks and flags. A resource that violates the rule is listed as **noncompliant**, but the rule does not stop its creation and does not change the resource.

- **Creation fails**: The rule only checks the configuration of resources and does not block the creation. To prohibit it in advance, use an IAM policy or a service control policy (SCP).
- **Deleted after the check**: Deleting a resource is a remediation action. The company has not configured one, so the volume stays.
- **Encrypted automatically**: The question states that no automatic remediation is configured. To have every new volume encrypted, enable EBS encryption by default.

AWS documentation: [Evaluating Resources with AWS Config Rules](https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config.html)

</Quiz>

<Quiz
  qnum={24}
  total={65}
  question="A hotel chain has 30 accounts in its organization in AWS Organizations. Each team configures AWS WAF on its own, and the rules all differ. The security team wants to use one common set of rules that is also applied automatically to accounts added later. Which service is the best fit?"
  options={[
    'AWS Firewall Manager',
    'AWS Security Hub',
    'AWS Control Tower',
    'AWS Network Firewall',
  ]}
  answer={0}>

**Correct: A**

**AWS Firewall Manager** sets common firewall rules, including AWS WAF rules, for the accounts of an organization from one place. Accounts and resources that are added later are **covered automatically**.

- **AWS Security Hub**: It brings together security findings from many accounts and prioritizes them. It does not deploy WAF rules to the accounts.
- **AWS Control Tower**: It sets up and governs a multi-account environment, for example by applying baseline controls to new accounts. It does not manage the content of WAF rules.
- **AWS Network Firewall**: It filters network traffic that enters and leaves a VPC. It does not apply WAF rules to accounts.

AWS documentation: [AWS Firewall Manager](https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html)

</Quiz>

<Quiz
  qnum={25}
  total={65}
  question="An online game company once went down because of a DDoS attack. It has an Enterprise Support plan and now plans to subscribe to AWS Shield Advanced. Compared with Shield Standard, which it already has, which two things does it gain? (Choose TWO)"
  options={[
    'Automatic scans of EC2 instances for software flaws',
    'Help from an AWS response team during an attack',
    'Analysis of account activity that flags unusual behavior',
    'Credits on request for extra usage caused by an attack',
    'Automatic protection against common network layer attacks',
  ]}
  answer={[1, 3]}>

**Correct: B, D**

**Shield Standard** is provided to all customers automatically and protects against common network and transport layer attacks. The paid **Shield Advanced** adds help from the response team and cost protection when an attack drives usage up. To use the response team, an account also needs an eligible paid support plan, and the Enterprise Support plan of this company qualifies.

- **Scans of EC2 instances**: This is what Amazon Inspector does. It is not part of the DDoS protection in Shield.
- **Analysis of account activity**: This is what Amazon GuardDuty does. Shield deals with floods of incoming traffic.
- **Protection against common attacks**: Shield Standard already provides this protection to all AWS customers, so the subscription does not add it.

AWS documentation: [How AWS Shield and Shield Advanced work](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html)

</Quiz>

<Quiz
  qnum={26}
  total={65}
  question="A company starts to use AWS Secrets Manager and lists four pieces of information that need careful protection. Which one is the best candidate to store there and rotate automatically on a schedule?"
  options={[
    'The password an employee uses to sign in to the AWS console',
    'The certificate a website uses for HTTPS connections',
    'The password an application uses to connect to a database',
    'The key a company uses to encrypt its EBS volumes',
  ]}
  answer={2}>

**Correct: C**

**Secrets Manager** stores secrets that applications need at run time, such as database passwords and API keys, and can **rotate them automatically**. The application fetches the current value at run time, so a new password does not require a code change.

- **Employee password**: Employee sign-in is managed by IAM Identity Center or IAM, and only the employee should know the password.
- **HTTPS certificate**: Website certificates belong in AWS Certificate Manager (ACM), which can issue certificates and renew them automatically.
- **Encryption key**: Keys that encrypt volumes are created, managed, and rotated in AWS KMS.

AWS documentation: [What is AWS Secrets Manager](https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html), [Rotate AWS Secrets Manager secrets](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html)

</Quiz>

<Quiz
  qnum={27}
  total={65}
  question="A clinic is about to store examination reports in a newly created S3 bucket. The rules only require that files are encrypted at rest and do not say who must manage the keys. The clinic wants the least setup work. What should it do?"
  options={[
    'Create an AWS CloudHSM cluster and store the keys in it',
    'Encrypt the files on local computers before uploading them',
    'Keep the default bucket settings and upload the files',
    'Create a customer managed key in AWS KMS and apply it to the bucket',
  ]}
  answer={2}>

**Correct: C**

S3 encrypts every new object automatically. By default it uses **S3 managed keys (SSE-S3)**, with no setup and no extra charge. The rules only require **encryption at rest**, so the default is enough.

- **AWS CloudHSM**: It provides dedicated hardware for keys, which fits rules that demand it. There is no such demand here, and it takes far more setup work.
- **Encrypt on local computers**: The clinic would have to handle encryption, decryption, and key storage itself, which is more work than using the default.
- **Customer managed key in KMS**: It also encrypts the files, but the clinic would have to create and manage a key. It fits when the rules require control over the key.

AWS documentation: [Setting default server-side encryption behavior for Amazon S3 buckets](https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html)

</Quiz>

<Quiz
  qnum={28}
  total={65}
  question="The news reports a serious vulnerability in a widely used open source package. A company wants to know which of its EC2 instances and Amazon ECR images contain the affected version, and wants vulnerabilities published later to be checked automatically as well. Which service should it use?"
  options={[
    'Amazon GuardDuty',
    'AWS Config',
    'Amazon Macie',
    'Amazon Inspector',
  ]}
  answer={3}>

**Correct: D**

**Amazon Inspector** takes stock of the software packages in instances and container images and compares them with published vulnerabilities. When a new vulnerability is published, it **reassesses them automatically**.

- **Amazon GuardDuty**: It finds suspicious behavior in logs and activity, such as connections to malicious domains. It does not list package versions with vulnerabilities.
- **AWS Config**: It checks whether resource configurations follow rules. It does not compare package versions with published vulnerabilities.
- **Amazon Macie**: It looks for sensitive data, such as personal information, in S3. It does not check the software in instances or images.

AWS documentation: [What is Amazon Inspector](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html)

</Quiz>

<Quiz
  qnum={29}
  total={65}
  question="A company already uses Amazon GuardDuty. After an alert, the security staff want to review in charts how the users, IP addresses, and resources involved interacted, and find out where the incident began. Which service is the best addition?"
  options={[
    'Amazon Inspector',
    'Amazon Detective',
    'AWS Security Hub',
    'AWS CloudTrail',
  ]}
  answer={1}>

**Correct: B**

**Amazon Detective** combines data from CloudTrail, VPC Flow Logs, and GuardDuty and shows in charts how users, IP addresses, and resources interacted. It is used to **investigate the cause of an incident**.

- **Amazon Inspector**: It scans for software vulnerabilities and does not analyze the activity of users and IP addresses.
- **AWS Security Hub**: It collects findings from security services and prioritizes them. It focuses on what to handle first, not on reconstructing how one incident unfolded.
- **AWS CloudTrail**: It keeps records of API calls, but it does not turn the relationships among users, IP addresses, and resources into charts. The staff would have to match the records themselves.

AWS documentation: [Detective investigations](https://docs.aws.amazon.com/detective/latest/userguide/detective-investigation-about.html)

</Quiz>

<Quiz
  qnum={30}
  total={65}
  question="A thumbnail program on an EC2 instance has been using an engineer's access key to read an S3 bucket. The engineer is about to leave, and the company no longer wants the program to use long-term keys. What is the best approach?"
  options={[
    'Assign the instance an IAM role that can read the bucket',
    'Create a dedicated IAM user and access key for the program',
    'Allow connections to S3 in the security group',
    'Move the existing access key to AWS Secrets Manager',
  ]}
  answer={0}>

**Correct: A**

An **IAM role** provides **temporary credentials** that are renewed automatically. The program does not have to store any keys and is not affected when people leave.

- **Dedicated IAM user**: A dedicated user is not affected when the engineer leaves, but its access key is still a long-term key.
- **Security group**: It only controls whether network traffic may pass. It does not give the program permission to read the bucket.
- **Move the key to Secrets Manager**: The key is stored elsewhere, but the program still uses the long-term key of the engineer, which stops working when that IAM user is deleted.

AWS documentation: [Use an IAM role to grant permissions to applications running on Amazon EC2 instances](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html)

</Quiz>

<Quiz
  qnum={31}
  total={65}
  question="A startup has a single standalone AWS account that does not belong to any organization. The company wants to limit interns to the Tokyo Region, while the permissions of all other staff stay the same. Which approach fits best?"
  options={[
    'Restrict Regions with a service control policy (SCP) on the account',
    'Use an AWS Config rule to check resources in other Regions',
    'Use AWS Control Tower to deny the use of all other Regions',
    'Restrict Regions with a policy attached to an IAM group',
  ]}
  answer={3}>

**Correct: D**

To restrict only a few users, put them in one **IAM group** and attach a policy to that group. The policy can deny Regions other than Tokyo, and the other staff are not affected.

- **Service control policy (SCP)**: It works through AWS Organizations, and this account does not belong to an organization. It also sets a limit for a whole account, not for a few users.
- **AWS Config rule**: It checks and flags resources after they have been created. The interns could still create resources in other Regions.
- **AWS Control Tower**: It governs the accounts of an organization, and its Region restriction affects whole accounts, not only the interns.

AWS documentation: [AWS global condition context keys](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html), [Service control policies (SCPs)](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)

</Quiz>

<Quiz
  qnum={32}
  total={65}
  question="A fitness app lets members register their own accounts. At sign-in, they must enter a password and also a code sent to their phone. The members do not use AWS directly. Which option is the best fit to manage these members?"
  options={[
    'AWS Directory Service',
    'IAM users with MFA',
    'AWS IAM Identity Center',
    'Amazon Cognito',
  ]}
  answer={3}>

**Correct: D**

**Amazon Cognito** provides registration, sign-in, and MFA for the users of websites and mobile apps. **IAM**, in contrast, controls who can work with AWS resources.

- **AWS Directory Service**: It provides Microsoft Active Directory on AWS for managing the users and computers inside a company.
- **IAM users with MFA**: IAM users are for people or programs that work in an AWS account. They are not meant to be member accounts of an app.
- **AWS IAM Identity Center**: It gives the employees of a company single sign-on to AWS accounts and business applications. It is not made for self-registration by members of the public.

AWS documentation: [What is Amazon Cognito](https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html), [Adding MFA to a user pool](https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-mfa.html)

</Quiz>

<Quiz
  qnum={33}
  total={65}
  question="A payment company is preparing for a PCI DSS audit. It first wants to check the resource settings in its own account automatically, see how many PCI DSS requirements they meet, and get a score. Which service is the best fit?"
  options={[
    'AWS Trusted Advisor',
    'AWS Artifact',
    'AWS Security Hub CSPM',
    'Amazon Inspector',
  ]}
  answer={2}>

**Correct: C**

Compliance is also a shared responsibility: AWS takes care of the infrastructure, and the company has to check its own settings. **Security Hub CSPM** **automatically checks the resources in the account** against standards such as PCI DSS and calculates a score.

- **AWS Trusted Advisor**: It gives recommendations on cost, security, performance, and other areas based on AWS best practices. It does not calculate a score against PCI DSS requirements.
- **AWS Artifact**: It provides audit reports about AWS itself. They do not show whether the resource settings of this company meet the requirements.
- **Amazon Inspector**: It finds software vulnerabilities and unintended network exposure. It does not check the various settings in an account against PCI DSS.

AWS documentation: [Security standards in Security Hub CSPM](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards.html), [Standards reference for Security Hub CSPM](https://docs.aws.amazon.com/securityhub/latest/userguide/standards-reference.html)

</Quiz>

<Quiz
  qnum={34}
  total={65}
  question="A colleague believes that AWS takes care of all security work once the order notification program moves from EC2 to an AWS Lambda function. Which two tasks does the company actually still have to handle? (Choose TWO)"
  options={[
    'Define which resources the function can access',
    'Replace physical servers that have failed',
    'Patch the operating system that runs the function',
    'Update the third-party packages the function uses',
    'Isolate the execution environments of AWS customers',
  ]}
  answer={[0, 3]}>

**Correct: A, D**

With Lambda, AWS is responsible for the servers and the operating system, but part of the **security in the cloud** stays with the customer: its own **code and packages** and the **access permissions** of the function.

- **Replace physical servers**: AWS is responsible for the hardware in its data centers. This was already the case with EC2.
- **Patch the operating system**: AWS maintains the operating system under Lambda. With EC2, this task belongs to the company.
- **Isolate execution environments**: Keeping the execution environments of different AWS customers apart is the responsibility of AWS. The company does not configure it.

AWS documentation: [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/), [Lambda execution role](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html)

</Quiz>

<Quiz
  qnum={35}
  total={65}
  question="A public EC2 web server has a security group whose inbound rules allow HTTPS connections from everyone and whose outbound rules have all been deleted. The subnet uses the default network ACL of the VPC with unchanged rules, and all page content is stored on this server. What is the result when a visitor opens a page?"
  options={[
    'The request is blocked before it can reach the server',
    'The request reaches the server, and the page appears as usual',
    'The page appears, but only for users inside the same VPC',
    'The request reaches the server, but the response cannot leave',
  ]}
  answer={1}>

**Correct: B**

A security group is **stateful**: once an inbound connection is allowed, its response is let out automatically, regardless of the outbound rules.

- **The request is blocked**: The inbound rules allow HTTPS, and the default network ACL also allows all traffic, so the request reaches the server.
- **Only users inside the VPC**: The inbound rules allow connections from everyone and do not limit the source to the VPC.
- **The response cannot leave**: The security group remembers an allowed connection and lets its response out automatically. A network ACL does not do this and needs rules that allow both directions.

AWS documentation: [Control traffic to your AWS resources using security groups](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html), [Amazon EC2 security group connection tracking](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html)

</Quiz>

## Part 3  Technology and Services

<Quiz
  qnum={36}
  total={65}
  question="Every month, a pharmaceutical company simulates thousands of molecules. Each one is an independent computation that takes 5 hours. The researchers do not want to start and stop servers themselves or arrange which computation runs first. Which service is the best fit?"
  options={[
    'AWS Elastic Beanstalk',
    'AWS Batch',
    'AWS Step Functions',
    'AWS Lambda',
  ]}
  answer={1}>

**Correct: B**

**AWS Batch** places submitted jobs in a queue, provides a suitable amount of compute resources to run them, and releases the resources when everything is done. It suits large numbers of independent, long-running **batch computations**.

- **AWS Elastic Beanstalk**: It deploys and runs web applications such as websites. It is not meant for scheduling large numbers of computations.
- **AWS Step Functions**: It arranges the order of the steps in a process. It does not provide the compute resources that run the simulations.
- **AWS Lambda**: It also needs no server management, but the time limit for one function invocation is far below 5 hours.

AWS documentation: [Compute environments for AWS Batch](https://docs.aws.amazon.com/batch/latest/userguide/compute_environments.html)

</Quiz>

<Quiz
  qnum={37}
  total={65}
  question="A company bought three-year Reserved Instances for 10 EC2 instances, but these 10 instances are idle most of the time. The company wants to run several containers around the clock on AWS without adding compute costs. Which approach fits best?"
  options={[
    'AWS Lambda, with functions deployed as container images',
    'Amazon ECS, with the containers on AWS Fargate',
    'Amazon ECS, with the containers on EC2 instances',
    'Amazon EKS, with the containers on AWS Fargate',
  ]}
  answer={2}>

**Correct: C**

ECS can run containers on **your own EC2 instances**, and ECS itself adds no charge. These instances are already paid for and have spare capacity, so compute costs do not rise.

- **Lambda container images**: It suits short tasks that are triggered by events. It cannot keep containers running around the clock, and its usage is billed separately.
- **ECS with Fargate**: It removes the work of managing instances, but it charges separately for the vCPU and memory of the containers and does not use the EC2 instances that are already paid for.
- **EKS with Fargate**: Fargate adds compute charges, and EKS also charges for each cluster.

AWS documentation: [Amazon ECS launch types](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html)

</Quiz>

<Quiz
  qnum={38}
  total={65}
  question="A photographer with no cloud experience wants to rent a virtual server for a WordPress portfolio site. The cost has to be the same every month and known in advance. Which service is the best fit?"
  options={[
    'AWS Elastic Beanstalk',
    'Amazon Lightsail',
    'Amazon S3',
    'Amazon EC2',
  ]}
  answer={1}>

**Correct: B**

**Lightsail** bundles a virtual server, storage, and a data transfer allowance into plans with a **fixed monthly price**, and it offers images with WordPress already installed.

- **AWS Elastic Beanstalk**: It suits the deployment of applications you develop yourself, and the cost varies with the use of the underlying resources.
- **Amazon S3**: It can host static websites, but WordPress has to run PHP code and use a database, which S3 cannot do.
- **Amazon EC2**: It also provides virtual servers, but running time, volumes, and data transfer are billed separately, so the monthly amount is not fixed. The user also has to handle the network settings.

AWS documentation: [Amazon Lightsail FAQ](https://docs.aws.amazon.com/lightsail/latest/userguide/amazon-lightsail-frequently-asked-questions-faq-general.html)

</Quiz>

<Quiz
  qnum={39}
  total={65}
  question="An online exam system uses a MySQL database that is almost idle on most days, but usage surges within minutes on exam days. The team wants neither to adjust the size of the database by hand nor to rewrite its SQL queries. Which database is the best choice to move to?"
  options={[
    'Amazon DynamoDB',
    'Amazon Redshift Serverless',
    'Amazon Aurora Serverless v2',
    'Amazon RDS for MySQL',
  ]}
  answer={2}>

**Correct: C**

**Aurora Serverless v2** is compatible with MySQL. Its compute capacity **grows and shrinks automatically** with usage, and it can even pause automatically when nobody uses it.

- **Amazon DynamoDB**: It adapts to changes in usage automatically, but it is a NoSQL database, so the existing MySQL queries would have to be rewritten.
- **Amazon Redshift Serverless**: It is a data warehouse for analyzing large amounts of data. It is not suited to the frequent small reads and writes of an online system.
- **Amazon RDS for MySQL**: The SQL queries can stay the same, but the team has to choose an instance size and adjust it when usage changes.

AWS documentation: [Using Aurora Serverless v2](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html)

</Quiz>

<Quiz
  qnum={40}
  total={65}
  question="Each time the servers of a mobile game match players, they query the same leaderboard in an Amazon RDS database, thousands of times per second, and the database is close to its limit. The leaderboard may be a few seconds out of date, and the team wants most of these queries to no longer reach the database. Which approach fits best?"
  options={[
    'Add Amazon CloudFront in front of the servers',
    'Create a read replica of the Amazon RDS database',
    'Add Amazon ElastiCache in front of the database',
    'Change the RDS database to a Multi-AZ deployment',
  ]}
  answer={2}>

**Correct: C**

A result that is read over and over belongs in an **in-memory cache**. **ElastiCache** returns the leaderboard straight from memory, and the database only has to supply a fresh copy from time to time.

- **Amazon CloudFront**: It caches content that is sent to the devices of players. The matching happens inside the servers, and their database queries do not pass through it.
- **Read replica**: It takes over part of the reads, but a database still has to run a query for every match, just on the replica.
- **Multi-AZ deployment**: Its main purpose is to switch to a standby database after a failure. The queries still go to the database.

AWS documentation: [What is Amazon ElastiCache](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html)

</Quiz>

<Quiz
  qnum={41}
  total={65}
  question="Every night, three sales systems export files with different column names and date formats. The team has to convert the files to one consistent format and then load them into Amazon Redshift, without managing servers. Which service is the best fit?"
  options={[
    'AWS Glue',
    'Amazon Athena',
    'Amazon Data Firehose',
    'Amazon Quick Sight',
  ]}
  answer={0}>

**Correct: A**

**AWS Glue** is a serverless data integration service for **extract, transform, and load (ETL)** work: it reads data from different sources, converts it to a consistent format, and writes it to the data warehouse.

- **Amazon Athena**: It queries files in S3 with SQL. Its focus is on queries, not on converting data every night and loading it into Redshift.
- **Amazon Data Firehose**: It delivers continuously generated streaming data to a destination. It is not meant for combining files that are exported once a night.
- **Amazon Quick Sight**: It turns prepared data into charts and dashboards. It does not load data into Redshift.

AWS documentation: [What is AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html)

</Quiz>

<Quiz
  qnum={42}
  total={65}
  question="Outside vendors use their own programs to query weather forecasts from a weather company, and the back end is a Lambda function. The company has to set a different daily call limit for each vendor, as agreed in the contracts. Which service is the best fit to put in front of the function?"
  options={[
    'Amazon CloudFront',
    'Amazon API Gateway',
    'AWS Global Accelerator',
    'Application Load Balancer',
  ]}
  answer={1}>

**Correct: B**

With **usage plans** and API keys, **API Gateway** can tell the vendors apart and set a different daily call limit for each of them.

- **Amazon CloudFront**: It caches content at edge locations to shorten response times. It does not manage the number of daily calls per vendor.
- **AWS Global Accelerator**: It brings traffic to an application faster over the AWS global network. It does not deal with the number of calls.
- **Application Load Balancer**: It can forward requests to a Lambda function, but it cannot set a daily call limit for each vendor.

AWS documentation: [Usage plans and API keys for REST APIs in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html)

</Quiz>

<Quiz
  qnum={43}
  total={65}
  question="The new warehouse of a logistics company opens next week, and its office network has to be connected to a VPC on AWS. The amount of data is small, and the connection may use the internet, but the data has to be encrypted in transit. Which option is the best fit?"
  options={[
    'AWS Site-to-Site VPN',
    'AWS Direct Connect',
    'AWS Client VPN',
    'AWS Transit Gateway',
  ]}
  answer={0}>

**Correct: A**

**Site-to-Site VPN** builds encrypted tunnels over the internet between the office network and the VPC. It can be set up quickly, so it suits cases with **little time and little data**.

- **AWS Direct Connect**: It is a dedicated physical line. Ordering and installing it usually takes weeks or longer, which is too late for next week. It fits better when there is a lot of data and the bandwidth has to be steady.
- **AWS Client VPN**: It lets the computers of individual employees connect to a VPC with client software. It is not meant to connect a whole office network.
- **AWS Transit Gateway**: It is a hub that connects many VPCs and networks. The link from the warehouse to AWS still has to be a VPN or a dedicated line.

AWS documentation: [What is AWS Site-to-Site VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html)

</Quiz>

<Quiz
  qnum={44}
  total={65}
  question="An operations engineer has to change the same configuration file in the operating system of 200 EC2 instances. The SSH port of these instances is closed, and the company does not want to open it for this task. Which service is the best fit?"
  options={[
    'EC2 Instance Connect',
    'AWS Config',
    'AWS CloudFormation',
    'AWS Systems Manager',
  ]}
  answer={3}>

**Correct: D**

**Run Command** in **Systems Manager** runs a command on many instances at once. An agent on the instances receives the command, so **SSH does not have to be open**.

- **EC2 Instance Connect**: It connects to instances over SSH, but the SSH port is closed here. The engineer would also have to work on one instance at a time.
- **AWS Config**: It records and checks the configuration of AWS resources. It does not change files inside the operating system.
- **AWS CloudFormation**: It creates and updates AWS resources from templates. It is not meant for changing files inside running operating systems.

AWS documentation: [AWS Systems Manager Run Command](https://docs.aws.amazon.com/systems-manager/latest/userguide/run-command.html)

</Quiz>

<Quiz
  qnum={45}
  total={65}
  question="A team has finished the design of a new ticketing system but has not created any AWS resources yet. Before building starts, the manager wants to find the risks in this design and record what should be improved. Which AWS service is the best fit?"
  options={[
    'AWS Compute Optimizer',
    'AWS Well-Architected Tool',
    'AWS Config',
    'AWS Trusted Advisor',
  ]}
  answer={1}>

**Correct: B**

With the **AWS Well-Architected Tool**, the team answers questions about its architecture, compares it with AWS best practices, and gets a list of risks and an improvement plan. It reviews the design itself, so no resources have to exist yet.

- **AWS Compute Optimizer**: It analyzes the usage history of running resources and recommends sizes. This system has no usage history yet.
- **AWS Config**: It records resource configurations and compares them with rules. It does not assess the risks of a design.
- **AWS Trusted Advisor**: It automatically checks resources that already exist in the account. This system has no resources to check yet.

AWS documentation: [What is AWS Well-Architected Tool](https://docs.aws.amazon.com/wellarchitected/latest/userguide/tool.html)

</Quiz>

<Quiz
  qnum={46}
  total={65}
  question="A design company is closing its own data center, and 40 TB of image files on a file server must be moved to Amazon S3 in a one-time transfer. The network bandwidth is sufficient, and the company wants the transfer to run automatically and to confirm that no files are missing. Which AWS service is the best fit?"
  options={[
    'AWS Database Migration Service',
    'AWS DataSync',
    'AWS Application Migration Service',
    'AWS Storage Gateway',
  ]}
  answer={1}>

**Correct: B**

**AWS DataSync** is made for moving large numbers of files between file servers and AWS storage services. It transfers the files automatically and verifies that the data at the source and the destination match.

- **AWS DMS**: It migrates the contents of databases. Image files on a file server are outside its scope.
- **AWS MGN**: It turns whole servers into EC2 instances. It does not place files in Amazon S3.
- **AWS Storage Gateway**: It lets programs in a data center use cloud storage over the long term. This company is closing its data center and needs to move the files once.

AWS documentation: [What is AWS DataSync](https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html)

</Quiz>

<Quiz
  qnum={47}
  total={65}
  question="In the data center of a publishing house, backup software writes data to tapes and has followed the same process for years. The company wants to stop buying tapes and store the backups on AWS, but the backup software and the process must stay the same. Which AWS service is the best fit?"
  options={[
    'AWS Elastic Disaster Recovery',
    'AWS DataSync',
    'AWS Storage Gateway',
    'AWS Backup',
  ]}
  answer={2}>

**Correct: C**

The Tape Gateway of **AWS Storage Gateway** provides virtual tapes in the data center. The backup software writes to them as before, and the data is stored on AWS.

- **AWS Elastic Disaster Recovery**: It continuously replicates whole servers so that they can be started on AWS after a disaster. It does not take in the data written by backup software.
- **AWS DataSync**: It copies files to AWS on a schedule. It does not provide tapes that the backup software can write to.
- **AWS Backup**: It centrally manages backups of AWS services. Using it would mean replacing the existing backup software and process.

AWS documentation: [How Storage Gateway works](https://docs.aws.amazon.com/storagegateway/latest/userguide/StorageGatewayConcepts.html)

</Quiz>

<Quiz
  qnum={48}
  total={65}
  question="Order documents are stored in Amazon S3 with the S3 Standard storage class, and all bucket settings are left at their defaults. After which of the following events can the company still read the original file contents as usual?"
  options={[
    'A power outage stops one Availability Zone',
    'The services of the whole Region stop working',
    'A program overwrites the files with wrong content',
    'An employee deletes these files by mistake',
  ]}
  answer={0}>

**Correct: A**

S3 Standard automatically stores data in **at least three Availability Zones** of a Region, so the files can still be read as usual when one of them is lost.

- **Region outage**: By default, the files are stored in one Region only. Without cross-Region replication set up in advance, the company has to wait until the service recovers.
- **Wrong overwrite**: S3 Versioning is off by default, so only the wrong new content remains after the overwrite.
- **Accidental deletion**: S3 Versioning is off by default, so there is no earlier version to get back after a deletion.

AWS documentation: [Amazon S3 storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)

</Quiz>

<Quiz
  qnum={49}
  total={65}
  question="Several years of delivery records are stored as CSV files in Amazon S3. The analyst knows only SQL and queries the files about two or three times a month. The logistics company does not want to set up a database for this, and does not want to pay for compute when no query is running. Which service is the best fit?"
  options={[
    'Amazon RDS',
    'Amazon EMR',
    'Amazon Redshift',
    'Amazon Athena',
  ]}
  answer={3}>

**Correct: D**

**Amazon Athena** queries files in Amazon S3 directly with SQL. The price depends on the amount of data each query scans, so there is no query charge when nobody runs a query.

- **Amazon RDS**: It is a relational database. The files would have to be imported first, and the database instance is billed even when no query is running.
- **Amazon EMR**: It runs programs based on big data frameworks such as Spark and Hadoop, which does not suit an analyst who knows only SQL and runs two or three queries a month.
- **Amazon Redshift**: It is a data warehouse that requires a separate database, and it suits heavy analysis that runs often.

AWS documentation: [What is Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/what-is.html)

</Quiz>

<Quiz
  qnum={50}
  total={65}
  question="A shopping website has been split into ten containers. The team wants AWS to start these containers and to replace them automatically when they fail. Nobody on the team has learned Kubernetes, and nobody plans to. Which service is the best fit?"
  options={[
    'Amazon ECS',
    'AWS Batch',
    'Amazon EKS',
    'Amazon ECR',
  ]}
  answer={0}>

**Correct: A**

**Amazon ECS** starts containers, keeps the specified number running, and replaces failed ones. It is a container management service made by AWS, so no Kubernetes knowledge is required.

- **AWS Batch**: It schedules batch jobs that end when they are done. The containers of a shopping website have to keep running.
- **Amazon EKS**: It can also manage containers, but it is operated through Kubernetes, which nobody on the team knows or plans to learn.
- **Amazon ECR**: It stores container images. It does not start containers or replace failed ones.

AWS documentation: [What is Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html)

</Quiz>

<Quiz
  qnum={51}
  total={65}
  question="A hotel booking website consists of several small services. The operations team wants to receive an alert when CPU utilization is too high, and also wants to find out in which service a slow request spends its time. Which two AWS services should the team use? (Choose TWO)"
  options={[
    'AWS Trusted Advisor',
    'AWS CloudTrail',
    'AWS Config',
    'Amazon CloudWatch',
    'AWS X-Ray',
  ]}
  answer={[3, 4]}>

**Correct: D, E**

**Amazon CloudWatch** collects metrics such as CPU utilization and raises an alarm when a threshold is exceeded. **AWS X-Ray** traces a request through every service and shows how much time each one took.

- **AWS Trusted Advisor**: It checks the account against best practices and gives recommendations. It does not raise real-time CPU alarms or trace a single request.
- **AWS CloudTrail**: It records who called which AWS API and when. It does not measure CPU utilization or the time a request takes.
- **AWS Config**: It records resource configurations and their change history. It does not show the current performance of the website.

AWS documentation: [What is Amazon CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html), [What is AWS X-Ray](https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html)

</Quiz>

<Quiz
  qnum={52}
  total={65}
  question="A clinic is moving four kinds of data to AWS and is choosing a suitable storage service for each of them. Which kind is the best fit for Amazon EBS?"
  options={[
    'The data files of a database on a single EC2 instance',
    'Documents edited jointly by servers in two Availability Zones',
    'Health education videos that patients download by URL',
    'Old medical records kept for ten years and hardly read',
  ]}
  answer={0}>

**Correct: A**

**Amazon EBS** is block storage that is attached to an EC2 instance. It works like a disk that can be read and written continuously, which suits the data files of a database.

- **Shared documents**: A standard EBS volume can be attached only to instances in the same Availability Zone. Amazon EFS suits shared files like these.
- **Education videos**: Files that are downloaded by URL belong in Amazon S3. An EBS volume has to be attached to an instance and has no download URL of its own.
- **Old medical records**: The S3 Glacier storage classes suit long-term data that is hardly read. Keeping it on Amazon EBS for years would cost far more.

AWS documentation: [Amazon EBS volumes](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html)

</Quiz>

<Quiz
  qnum={53}
  total={65}
  question="A company created its own VPC and started a web server with a public IP address in it. The VPC does not have any gateway yet. Visitors from all over the world should now be able to reach the website. Which component must the company add to the VPC?"
  options={[
    'Transit gateway',
    'Virtual private gateway',
    'Internet gateway',
    'NAT gateway',
  ]}
  answer={2}>

**Correct: C**

An **internet gateway** lets resources with public IP addresses communicate with the internet in both directions. After it is attached to the VPC, a route to it must also be added to the route table.

- **Transit gateway**: It connects several VPCs and company networks with each other. It does not open a VPC to the internet.
- **Virtual private gateway**: It is the VPC side of a VPN or Direct Connect connection and links the VPC to the company's own network.
- **NAT gateway**: It lets servers in private subnets start connections to the outside. Visitors from outside cannot connect in through it.

AWS documentation: [Internet gateways](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html)

</Quiz>

<Quiz
  qnum={54}
  total={65}
  question="A content website runs several Linux EC2 instances in each of two Availability Zones. Every instance must be able to read and change the files that editors upload right away, and the program keeps using file paths to access them. Which storage service is the best fit?"
  options={[
    'AWS Storage Gateway',
    'EC2 instance store',
    'Amazon EBS',
    'Amazon EFS',
  ]}
  answer={3}>

**Correct: D**

**Amazon EFS** is a shared file system that many Linux instances can mount at the same time, also across Availability Zones. The program reads and writes through file paths as before.

- **AWS Storage Gateway**: It mainly lets programs in a data center use cloud storage. These instances already run on AWS.
- **EC2 instance store**: It is temporary space that belongs to a single instance. Other instances cannot mount it to share files.
- **Amazon EBS**: A standard EBS volume can be attached only to instances in the same Availability Zone, so two zones cannot share it.

AWS documentation: [What is Amazon Elastic File System](https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html)

</Quiz>

<Quiz
  qnum={55}
  total={65}
  question="The booking process of a travel website must check seats, charge the customer, and issue the ticket in this order, and every step is a small program that finishes in seconds. The team does not want to manage servers and wants to see which step each booking has reached. Which two services should the team use? (Choose TWO)"
  options={[
    'AWS Lambda',
    'Amazon SQS',
    'AWS Step Functions',
    'Amazon EC2',
    'Amazon SNS',
  ]}
  answer={[0, 2]}>

**Correct: A, C**

**AWS Lambda** runs the small program of each step without servers to manage. **AWS Step Functions** calls them in order and shows the current step of each booking.

- **Amazon SQS**: It holds messages between components. It does not arrange the order of the three steps or show the progress of each booking.
- **Amazon EC2**: The programs could run on it, but the team would have to manage the servers itself.
- **Amazon SNS**: It sends a message to many subscribers at the same time. It does not control whether charging comes before ticketing.

AWS documentation: [What is AWS Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html)

</Quiz>

<Quiz
  qnum={56}
  total={65}
  question="Construction drawings must be kept for seven years and are hardly ever opened. When the authorities ask for them, the construction company must have the files within six hours. Within this limit, the storage cost should be as low as possible. Which S3 storage class is the best fit?"
  options={[
    'S3 Glacier Flexible Retrieval',
    'S3 Glacier Deep Archive',
    'S3 Standard-Infrequent Access',
    'S3 Glacier Instant Retrieval',
  ]}
  answer={0}>

**Correct: A**

A standard retrieval from **S3 Glacier Flexible Retrieval** takes about 3 to 5 hours, which meets the six-hour limit, and its storage cost is lower than that of the classes with immediate access.

- **S3 Glacier Deep Archive**: Its storage cost is even lower, but a standard retrieval can take up to 12 hours, which misses the six-hour limit.
- **S3 Standard-IA**: It suits files that are read now and then but must open immediately. Seven years of storage would cost far more.
- **S3 Glacier Instant Retrieval**: It gives immediate access, but its storage cost is higher, and a six-hour limit does not need that speed.

AWS documentation: [S3 Glacier storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html), [Restoring an archived object](https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects.html)

</Quiz>

<Quiz
  qnum={57}
  total={65}
  question="A website already runs on 20 EC2 instances, and all of these instances must stay in use. The team wants new versions of the program to be installed on them automatically in batches, while the website keeps serving visitors. Which service is the best fit?"
  options={[
    'AWS Elastic Beanstalk',
    'AWS CloudFormation',
    'AWS CodeDeploy',
    'AWS CodeBuild',
  ]}
  answer={2}>

**Correct: C**

**AWS CodeDeploy** automatically deploys new versions to existing EC2 instances and can do so in batches, while the other instances keep serving visitors.

- **AWS Elastic Beanstalk**: It creates and manages its own set of instances and cannot take over the current 20.
- **AWS CloudFormation**: It creates and updates AWS resources from templates. Here the instances already exist, and it is the program on them that has to be updated.
- **AWS CodeBuild**: It compiles code and runs tests. It is not responsible for installing new versions on instances in batches.

AWS documentation: [Working with deployment configurations in CodeDeploy](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html)

</Quiz>

## Part 4  Billing, Pricing, and Support

<Quiz
  qnum={58}
  total={65}
  question="A student chose the free plan when creating a new AWS account. In the fourth month the credits are used up, and the student has not upgraded to the paid plan. What happens next?"
  options={[
    'The same amount of credits is issued next month',
    'Further usage is billed at On-Demand prices',
    'The plan ends, and there are no charges',
    'The plan continues until six months are over',
  ]}
  answer={2}>

**Correct: C**

The **free plan** ends after six months or when the credits are used up, whichever comes first, and it does not cause charges. To keep using AWS, the student has to upgrade to the paid plan.

- **New credits**: The credits are a one-time offer for new customers and are not issued again every month.
- **On-Demand billing**: This is how the paid plan works. The free plan does not turn usage into a bill before the upgrade.
- **Continuing for six months**: Six months is the maximum. When the credits run out earlier, the free plan ends earlier.

AWS documentation: [Choosing an AWS Free Tier plan](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html)

</Quiz>

<Quiz
  qnum={59}
  total={65}
  question="A bank requires that its EC2 instances do not share physical servers with other AWS customers. The bank has no software licenses that are tied to hardware, and it does not want to manage whole hosts itself. Which option is the best fit?"
  options={[
    'Dedicated Hosts',
    'Spot Instances',
    'Reserved Instances',
    'Dedicated Instances',
  ]}
  answer={3}>

**Correct: D**

**Dedicated Instances** run on hardware that is dedicated to a single AWS account. They do not share physical servers with other customers, and AWS still manages the hosts.

- **Dedicated Hosts**: They also isolate the bank from other customers, but the bank would have to allocate and manage whole hosts itself. They suit software that is licensed per socket or core.
- **Spot Instances**: This is a pricing model for spare capacity at a lower price. By default, the instances still share physical servers, and they can be interrupted.
- **Reserved Instances**: This is a pricing model that gives a discount for a one-year or three-year commitment. By default, the instances still share physical servers with other customers.

AWS documentation: [Dedicated Instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-instance.html), [Dedicated Hosts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html)

</Quiz>

<Quiz
  qnum={60}
  total={65}
  question="A system of the finance department imports AWS cost details every day, down to the cost of each resource per hour. The company wants AWS to deliver these files to the company's own S3 bucket on a regular basis. Which tool is the best fit?"
  options={[
    'AWS Pricing Calculator',
    'AWS Cost and Usage Report',
    'AWS Cost Anomaly Detection',
    'AWS Cost Explorer',
  ]}
  answer={1}>

**Correct: B**

The **AWS Cost and Usage Report (CUR)** offers the most detailed cost data and is delivered regularly to a chosen S3 bucket. It is now set up and delivered through AWS Data Exports.

- **AWS Pricing Calculator**: It estimates the cost of planned usage. It does not export the costs that actually occurred.
- **AWS Cost Anomaly Detection**: It sends a notification when spending looks unusual. It does not provide files with details for each resource.
- **AWS Cost Explorer**: It shows cost trends and breakdowns in charts. It does not deliver detailed files to an S3 bucket on a regular basis.

AWS documentation: [What is AWS Data Exports](https://docs.aws.amazon.com/cur/latest/userguide/what-is-data-exports.html), [What are AWS Cost and Usage Reports](https://docs.aws.amazon.com/cur/latest/userguide/what-is-cur.html)

</Quiz>

<Quiz
  qnum={61}
  total={65}
  question="A test team uses AWS only for internal experiments and looks up technical questions in the official documentation. The team only wants to be able to contact AWS with questions about the bill, and does not want to add any fixed costs. Which support plan is the best fit?"
  options={[
    'AWS Basic Support',
    'AWS Unified Operations',
    'AWS Enterprise Support',
    'AWS Business Support+',
  ]}
  answer={0}>

**Correct: A**

Every AWS account includes **Basic Support** at no extra charge, with help for account and billing questions around the clock. This team does not need engineers for technical cases, so it is enough.

- **Unified Operations**: It provides a dedicated team of experts for mission-critical systems, far beyond what internal experiments need.
- **Enterprise Support**: It provides a designated Technical Account Manager and starts at USD 5,000 per month. It is meant for business-critical systems.
- **Business Support+**: It provides round-the-clock technical support from engineers, starting at USD 29 per account per month. This team does not need it and does not want added fixed costs.

AWS documentation: [AWS Support Plans](https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html)

</Quiz>

<Quiz
  qnum={62}
  total={65}
  question="A company's AWS account has no paid support plan. When the company opens AWS Trusted Advisor, for which of the following checks can it see the result?"
  options={[
    'Whether volumes have gone unused for a long time',
    'Whether service usage is getting close to the quotas',
    'Whether the CPU load of instances is permanently high',
    'Whether load balancers have been idle for a long time',
  ]}
  answer={1}>

**Correct: B**

An account without a paid plan can still use Trusted Advisor's **service quota checks**, plus some of the security and fault tolerance checks. The full set comes with Business Support+ and higher plans.

- **Unused volumes**: This is also a cost optimization check, and its result is not visible without a paid plan.
- **High CPU load**: This is a performance check. Its result is not visible without a paid plan.
- **Idle load balancers**: This is a cost optimization check. Its result is not visible without a paid plan.

AWS documentation: [AWS Trusted Advisor](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html), [Trusted Advisor check reference](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor-check-reference.html)

</Quiz>

<Quiz
  qnum={63}
  total={65}
  question="A startup's website runs around the clock with steady usage. The company is certain that it will use the website for one more year, but may shut it down after that. Cash is short, so nothing can be paid in advance. Which way of buying Savings Plans is the best fit?"
  options={[
    'Three-year term, No Upfront',
    'Three-year term, All Upfront',
    'One-year term, All Upfront',
    'One-year term, No Upfront',
  ]}
  answer={3}>

**Correct: D**

The term should match **the time for which usage is certain**, and the payment option should match the cash situation. A one-year term with No Upfront is paid monthly and is still cheaper than On-Demand prices.

- **Three-year term, No Upfront**: The discount is higher and nothing is paid in advance, but the website may be shut down after one year, and the commitment would still have to be paid for two more years.
- **Three-year term, All Upfront**: The discount is the highest, but all three years must be paid in advance, and the term exceeds the time for which the company is certain.
- **One-year term, All Upfront**: The discount is slightly higher, but the whole year must be paid in advance, which the company cannot do now.

AWS documentation: [What are Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html)

</Quiz>

<Quiz
  qnum={64}
  total={65}
  question="Three subsidiaries each have their own AWS account and store large amounts of files in Amazon S3. The price per GB in Amazon S3 goes down as usage goes up. The group wants the price to be based on the combined usage of all three, but each subsidiary must keep using its own account. What should the group do?"
  options={[
    'Buy one-year Compute Savings Plans separately for each account',
    'Add the same cost allocation tags to the buckets in all accounts',
    'Move the files of the three companies to one AWS account',
    'Add the three accounts to one organization in AWS Organizations',
  ]}
  answer={3}>

**Correct: D**

With **consolidated billing** in AWS Organizations, the usage of all accounts is added up for tiered prices. The group reaches the lower price sooner, and the accounts stay separate.

- **Compute Savings Plans**: Their discount applies to compute usage such as EC2, Fargate, and Lambda. It does not cover S3 storage.
- **Cost allocation tags**: Tags sort costs in reports. They do not combine the usage of separate accounts for pricing.
- **Moving to one account**: This would combine the usage, but the subsidiaries could no longer keep their files in their own accounts, which breaks the requirement.

AWS documentation: [Consolidated billing for AWS Organizations](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html)

</Quiz>

<Quiz
  qnum={65}
  total={65}
  question="A manager wants to know which AWS services had the largest increase in spending over the past six months. In addition, a system planned for next quarter has not been built yet, and an estimate of its monthly cost is needed in advance. Which two tools should be used? (Choose TWO)"
  options={[
    'AWS Budgets',
    'AWS Compute Optimizer',
    'AWS Pricing Calculator',
    'AWS Trusted Advisor',
    'AWS Cost Explorer',
  ]}
  answer={[2, 4]}>

**Correct: C, E**

**AWS Cost Explorer** analyzes past costs in charts and can compare the months by service. **AWS Pricing Calculator** estimates costs from planned resources, even before the system exists.

- **AWS Budgets**: It sends a notification when costs reach a set amount. It does not compare the past growth of services or estimate a system that does not exist yet.
- **AWS Compute Optimizer**: It recommends better resource sizes based on usage history. It does not provide cost trends by service.
- **AWS Trusted Advisor**: It checks the account against best practices and gives recommendations. It does not show cost trends or estimate a new system.

AWS documentation: [Analyzing your costs and usage with AWS Cost Explorer](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html)

</Quiz>

</ExamMode>

---

👉 Review: [CLF Flashcards](./clf-flashcards.md) · Want another round? Go to [CLF Full Mock Exam (first one)](./clf-mock-exam.md)
