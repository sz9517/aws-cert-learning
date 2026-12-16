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
  question="A startup used to set aside a large budget to buy physical servers before it could launch any new product. After moving to AWS, it now pays monthly based on actual usage and no longer needs a large upfront investment. Which cloud benefit does this best represent?"
  options={[
    'Economies of scale that lower the unit cost',
    'Trading capital expense (capex) for variable expense (opex)',
    'Stopping the need to guess capacity',
    'Going global in minutes',
  ]}
  answer={1}>

**正解：B** — The key point is that the company no longer pays a large amount upfront for servers and instead pays for what it uses, which is exactly trading capital expense for variable expense. A, economies of scale, means AWS pools demand from many customers to lower overall cost, which is not about the payment model here. C is about capacity planning, not payment. D is about global deployment and is unrelated to the form of spending.

</Quiz>

<Quiz
  qnum={2}
  total={65}
  question="A retailer sees peak-season traffic that is 10 times the normal day, and in the past it had to keep many idle servers running all year to handle the peak. On AWS, it wants resources to scale out automatically with traffic and scale in when idle, so it does not pay for capacity it does not use. Which cloud characteristic does this best match?"
  options={[
    'Agility',
    'High availability',
    'Elasticity',
    'Fault tolerance',
  ]}
  answer={2}>

**正解：C** — Elasticity means resources can automatically increase or decrease to match demand, so you provision what you actually need. A, agility, is about trying new ideas quickly and shortening time to launch. B, high availability, is about keeping the system running with minimal downtime. D, fault tolerance, is about continuing to operate when some components fail. The scenario describes scaling automatically with traffic, which maps to elasticity.

</Quiz>

<Quiz
  qnum={3}
  total={65}
  question="A team wants to validate the market response to a new feature. In the past, procuring and setting up an environment took several weeks. Now it can spin up the needed resources on AWS in minutes, and if an experiment fails it simply deletes the resources with almost no wasted cost, so it can try new ideas more often. Which cloud benefit does this best represent?"
  options={[
    'Economies of scale',
    'Stopping the need to guess capacity',
    'Increased speed and agility',
    'Trading capital expense for variable expense',
  ]}
  answer={2}>

**正解：C** — Spinning up resources in minutes and being able to experiment more often describes shorter time to obtain resources and a faster pace of innovation, which is increased speed and agility. A and D are about cost structure. B is about capacity planning. The core of the scenario is speed and the freedom to experiment, so it is speed and agility.

</Quiz>

<Quiz
  qnum={4}
  total={65}
  question="A company builds all of its workloads entirely on AWS, keeps no on-premises data center, and does not need to interconnect with any of its own data centers. Which cloud deployment model is this?"
  options={[
    'Hybrid',
    'Cloud (public)',
    'On-premises',
    'Multi-cloud',
  ]}
  answer={1}>

**正解：B** — Building everything in the cloud with no on-premises environment is the public (all-cloud) deployment model. A, hybrid, keeps both on-premises and cloud interconnected. C, on-premises, is fully self-hosted. D, multi-cloud, uses more than one cloud provider at the same time, which does not match a scenario that mentions only AWS.

</Quiz>

<Quiz
  qnum={5}
  total={65}
  question="A solutions architect wants to manage infrastructure through code so that the test and production environments can be deployed from the same template in a repeatable and consistent way, avoiding differences caused by clicking manually in the console. Which AWS service is the best fit?"
  options={[
    'AWS CloudFormation',
    'Amazon CloudWatch',
    'AWS Config',
    'Amazon CloudFront',
  ]}
  answer={0}>

**正解：A** — AWS CloudFormation describes and deploys infrastructure using templates, which is infrastructure as code (IaC), and can create the same environment repeatedly and consistently. B, CloudWatch, is for monitoring and observability. C, Config, tracks resource configuration and compliance. D, CloudFront, is a content delivery network (CDN). None of these are used to define and deploy infrastructure.

</Quiz>

<Quiz
  qnum={6}
  total={65}
  question="Which statement about Regions and Availability Zones (AZs) in the AWS global infrastructure is correct?"
  options={[
    'An Availability Zone always contains exactly one Region',
    'A Region is made up of one or more physically separated Availability Zones',
    'Availability Zones are mainly used to cache static content close to users',
    'All Availability Zones share the same data center building to reduce latency',
  ]}
  answer={1}>

**正解：B** — A Region is made up of one or more Availability Zones (AZs), and the AZs are physically separated with independent power and networking to improve fault tolerance and availability. A states the relationship backwards (a Region contains AZs). C, caching static content, is the job of edge locations. D is wrong because AZs are deliberately spread across separate facilities and do not share one building.

</Quiz>

<Quiz
  qnum={7}
  total={65}
  question="A media company wants to cache static content such as videos at a location closest to users around the world to reduce latency and speed up loading. In the AWS global infrastructure, which facility is the best fit for this need?"
  options={[
    'Availability Zone',
    'Region',
    'Edge location',
    'Local Zone',
  ]}
  answer={2}>

**正解：C** — Edge locations are distributed around the world and are designed to cache content closest to users, for example together with CloudFront, to reduce latency. A, Availability Zone, and B, Region, are core facilities for compute and storage, not designed specifically for nearby caching. D, Local Zone, extends a few services closer to a metro area, but the typical facility for caching static content nearby is the edge location.

</Quiz>

<Quiz
  qnum={8}
  total={65}
  question="A company is evaluating a migration from its own data center to the AWS public cloud. Compared with running its own data center, which benefits can using AWS provide? (Choose TWO)"
  options={[
    'AWS handles the power, cooling, and physical facilities of the data center, so the company can focus on its applications',
    'The company keeps full control and maintains the underlying physical hardware itself',
    'The company benefits from economies of scale and lower pay-as-you-go pricing',
    'The company is fully relieved of all responsibility for security and compliance',
    'The company buys all hardware once and never has any ongoing monthly charges',
  ]}
  answer={[0, 2]}>

**正解：A、C** — With the public cloud, AWS handles the power, cooling, and physical maintenance of the data center (A), so the company can focus on applications. At the same time, AWS pools demand from many customers and uses economies of scale to lower cost, so users enjoy lower pay-as-you-go pricing (C). B is backwards, because the company does not maintain physical hardware in the public cloud. D is wrong because AWS uses a shared responsibility model, so security and compliance are shared by both sides. E is wrong because the cloud charges by usage rather than a one-time purchase.

</Quiz>

<Quiz
  qnum={9}
  total={65}
  question="A company signs in through a browser and uses a ready-made email and document collaboration application, without installing or maintaining the underlying servers, operating system, or the application itself. Which cloud service model is this?"
  options={[
    'IaaS (Infrastructure as a Service)',
    'PaaS (Platform as a Service)',
    'SaaS (Software as a Service)',
    'On-premises license',
  ]}
  answer={2}>

**正解：C** — Using a ready-made, complete application without managing the underlying servers or system is SaaS (Software as a Service). A, IaaS, provides basic resources such as virtual servers, storage, and networking, and the user still manages the operating system and application. B, PaaS, provides a platform for development and deployment, and the user is responsible for their own code. D, on-premises license, means installing the software in the company data center.

</Quiz>

<Quiz
  qnum={10}
  total={65}
  question="A developer wants to rent only basic resources such as virtual servers, storage, and networking, and to install and manage the operating system, middleware, and applications himself for maximum control and flexibility. Which service model best matches this?"
  options={[
    'IaaS (Infrastructure as a Service)',
    'PaaS (Platform as a Service)',
    'SaaS (Software as a Service)',
    'FaaS (Function as a Service)',
  ]}
  answer={0}>

**正解：A** — Renting basic resources such as virtual servers, storage, and networking and managing the operating system and upper-layer software yourself is exactly IaaS (Infrastructure as a Service), which offers the most control. B, PaaS, hands the operating system and platform to the provider, and the user manages only code. C, SaaS, provides even the application. D, FaaS, runs functions triggered by events, and the user does not manage servers.

</Quiz>

<Quiz
  qnum={11}
  total={65}
  question="A multinational enterprise must store certain data within the country where its users are located due to regulations, and it also wants to reduce access latency for those users. Which design decision in the AWS global infrastructure should it prioritize?"
  options={[
    'Choose a Region located in or near that country to deploy',
    'Simply add more instances within a single Availability Zone',
    'Store all data permanently in edge locations',
    'Use a hybrid cloud and keep all data on-premises',
  ]}
  answer={0}>

**正解：A** — The key to data residency (meeting local regulations) and reducing latency is to choose a Region located in or near the target country to deploy, because the Region represents where the data physically resides. B, adding more instances within a single AZ, does not help with cross-geography residency or latency. C, edge locations, are for temporary caching, not for permanently storing primary data. D keeps everything on-premises, which contradicts the goal of using the cloud to reduce latency.

</Quiz>

<Quiz
  qnum={12}
  total={65}
  question="In the AWS Well-Architected Framework, which of the following is one of its pillars?"
  options={[
    'Cost Maximization',
    'Operational Excellence',
    'Vendor Lock-in',
    'Manual Deployment',
  ]}
  answer={1}>

**正解：B** — The pillars of the Well-Architected Framework include operational excellence, security, reliability, performance efficiency, cost optimization, and sustainability. Therefore operational excellence is a correct pillar. A should be cost optimization rather than cost maximization. C, vendor lock-in, and D, manual deployment, are not pillars and are situations to avoid.

</Quiz>

<Quiz
  qnum={13}
  total={65}
  question="A system is currently deployed in a single Availability Zone, and the team worries that if that AZ fails the whole system will go down. Following AWS architecture best practices, which approach best improves availability?"
  options={[
    'Concentrate even more instances into the same Availability Zone',
    'Deploy the workload across multiple Availability Zones within the same Region',
    'Move the system back to a single on-premises data center for control',
    'Disable auto scaling to keep a fixed capacity',
  ]}
  answer={1}>

**正解：B** — Deploying the workload across multiple Availability Zones within the same Region means that if one AZ fails, the others can still serve traffic, which effectively improves availability. A keeps everything in one AZ, so the whole system still goes down if that AZ fails. C, a single data center, is more fragile. D, disabling auto scaling, does not improve availability and reduces the ability to respond.

</Quiz>

<Quiz
  qnum={14}
  total={65}
  question="A company wants to launch a service in the cloud and wants the same infrastructure to be deployed repeatably and consistently across development, test, and production environments, with the deployment process placed under version control and review. Which approach best meets this goal?"
  options={[
    'Have engineers manually click through the console to create each environment one by one',
    'Use infrastructure as code (IaC) and deploy automatically from templates',
    'Create resources only in production and share production for the other environments',
    'Record the steps of each manual change by email',
  ]}
  answer={1}>

**正解：B** — Describing and deploying infrastructure automatically from templates is infrastructure as code (IaC, for example CloudFormation), which lets multiple environments be created repeatably and consistently and places the templates under version control and review. A and D are manual processes that are error-prone and hard to keep consistent. C shares production across environments, which violates environment isolation and is very risky.

</Quiz>

<Quiz
  qnum={15}
  total={65}
  question="Which statement about the benefit of economies of scale in the cloud is most correct?"
  options={[
    'Cost falls only because every customer must buy hardware upfront',
    'Because AWS pools the demand of many customers, it achieves lower overall cost and passes it on as lower pay-as-you-go pricing',
    'Economies of scale mean customers must sign long-term contracts to use the cloud',
    'Economies of scale mean a single customer gets cheaper prices the more hardware it buys itself',
  ]}
  answer={1}>

**正解：B** — Economies of scale means AWS pools the large aggregate demand of many customers, achieving lower overall cost in procurement and operations, and passes this on to users as lower pay-as-you-go pricing. A and D wrongly attribute the cost reduction to customers buying their own hardware. C is wrong because economies of scale have nothing to do with signing long-term contracts, and the cloud is fundamentally pay-as-you-go.

</Quiz>

<Quiz
  qnum={16}
  total={65}
  question="A team wants both a graphical interface to operate and view resources manually and a way to automate deployment with scripts or code so it can be part of CI/CD. Which methods can they use to access and operate AWS services? (Choose TWO)"
  options={[
    'AWS Management Console',
    'AWS CLI or AWS SDK',
    'Only by physically visiting the data center to operate',
    'Only by emailing AWS to request every single change',
    'Only third-party closed tools, because AWS provides no official interface',
  ]}
  answer={[0, 1]}>

**正解：A、B** — The AWS Management Console provides a graphical interface suited to manual operation and viewing (A), while the AWS CLI and SDK are suited to automation with commands or code and fit well into CI/CD (B). C, D, and E are not valid ways to access AWS, because AWS officially provides three main interfaces, the console, the CLI, and the SDK, with no need to visit the data center in person or to request each change by email.

</Quiz>

## Part 2  Security and Compliance

<Quiz
  qnum={17}
  total={65}
  question="A company deploys its applications on AWS. Under the shared responsibility model, which of the following is clearly a responsibility of AWS?"
  options={[
    'Configuring operating system security patches on EC2 instances',
    'Maintaining the physical security and power facilities of the data centers',
    'Setting the correct access policies on an S3 bucket',
    'Managing user accounts and passwords at the application layer',
  ]}
  answer={1}>

**Answer: B** — Physical facilities, hardware, and global infrastructure (physical security, power, and networking of data centers) are security OF the cloud, which AWS handles. A (OS patching), C (S3 access policies), and D (application accounts) are all security IN the cloud, which is the customer responsibility.

</Quiz>

<Quiz
  qnum={18}
  total={65}
  question="A team runs a self-installed database on Amazon EC2. Under the shared responsibility model, which of the following is a customer responsibility?"
  options={[
    'Replacing a failed physical server disk drive',
    'Applying security patches to the guest operating system on the instance',
    'Maintaining the backbone network between AWS Regions',
    'Ensuring the data center air conditioning and cooling works properly',
  ]}
  answer={1}>

**Answer: B** — On EC2 (IaaS), patching, configuring, and encrypting data on the guest operating system are customer responsibilities. A, C, and D are all underlying infrastructure and hardware operations that AWS handles.

</Quiz>

<Quiz
  qnum={19}
  total={65}
  question="An administrator currently signs in to the console every day using the AWS account root user to do routine work. To improve security, what is the most appropriate action to take?"
  options={[
    'Make the root user password longer and more complex',
    'Create an IAM user with the required permissions for daily work and lock down the root user for use only when necessary',
    'Share the root user access keys among team members',
    'Disable CloudTrail logging on the account to reduce noise',
  ]}
  answer={1}>

**Answer: B** — The best practice is to avoid using the root user for daily work and instead create an IAM user (or role) with appropriate permissions, reserving root for the few tasks that strictly require it. A does not reduce the risk of overusing root; C violates security principles; D removes audit logging, which is more dangerous.

</Quiz>

<Quiz
  qnum={20}
  total={65}
  question="A developer only needs to read objects from one specific S3 bucket. Which policy configuration best follows the principle of least privilege?"
  options={[
    'Grant the user full administrator permissions across all AWS services',
    'Grant only s3:GetObject read access to that specific bucket',
    'Grant full read, write, and delete access to all S3 buckets',
    'Add the user to a group that has PowerUser permissions',
  ]}
  answer={1}>

**Answer: B** — Least privilege means granting only the minimum permissions needed to do the job. Since this person only needs to read from one bucket, grant only `s3:GetObject` on that bucket. A, C, and D all grant far more than is required.

</Quiz>

<Quiz
  qnum={21}
  total={65}
  question="An audited company needs to self-service download AWS SOC, ISO, and PCI DSS compliance reports to provide to external auditors. Which AWS service should be used?"
  options={[
    'AWS Trusted Advisor',
    'AWS Artifact',
    'AWS CloudTrail',
    'AWS Config',
  ]}
  answer={1}>

**Answer: B** — AWS Artifact is the portal for on-demand access to AWS compliance reports and agreements (SOC, ISO, PCI DSS, and more). Trusted Advisor gives best-practice recommendations; CloudTrail records API activity; Config evaluates resource configurations.

</Quiz>

<Quiz
  qnum={22}
  total={65}
  question="A security team needs to find out which AWS APIs a particular IAM user called and at what time, for a later investigation. Which service is best suited to provide this kind of account activity audit trail?"
  options={[
    'Amazon CloudWatch',
    'AWS CloudTrail',
    'AWS Config',
    'Amazon Inspector',
  ]}
  answer={1}>

**Answer: B** — AWS CloudTrail records API calls and account activity (who did what, and when), making it central to auditing and forensics. CloudWatch focuses on metrics and log monitoring; Config tracks resource configuration changes; Inspector performs vulnerability scanning.

</Quiz>

<Quiz
  qnum={23}
  total={65}
  question="A company wants to continuously evaluate whether its AWS resource configurations meet internal standards (for example, all EBS volumes must be encrypted) and be notified when a resource is non-compliant. Which service is most appropriate?"
  options={[
    'AWS Config',
    'AWS CloudTrail',
    'Amazon Macie',
    'AWS Shield',
  ]}
  answer={0}>

**Answer: A** — AWS Config continuously records and evaluates resource configurations against defined rules, detecting non-compliance and triggering notifications. CloudTrail records API activity rather than configuration compliance; Macie focuses on sensitive data in S3; Shield defends against DDoS.

</Quiz>

<Quiz
  qnum={24}
  total={65}
  question="A website frequently faces common web application layer attacks such as SQL injection and cross-site scripting (XSS). Which AWS service is best suited to filter these malicious HTTP requests?"
  options={[
    'AWS WAF',
    'Amazon GuardDuty',
    'AWS KMS',
    'Amazon Cognito',
  ]}
  answer={0}>

**Answer: A** — AWS WAF (web application firewall) can filter common web attacks such as SQL injection and XSS based on rules. GuardDuty performs threat detection; KMS manages encryption keys; Cognito handles user authentication.

</Quiz>

<Quiz
  qnum={25}
  total={65}
  question="Which of the following statements about AWS Shield are correct? (Choose TWO)"
  options={[
    'AWS Shield is specifically designed to protect against distributed denial of service (DDoS) attacks',
    'AWS Shield Standard is automatically provided to all AWS customers at no additional charge',
    'The primary purpose of AWS Shield is to rotate database passwords',
    'AWS Shield is used to classify sensitive data in S3',
    'AWS Shield patches vulnerabilities in the EC2 operating system for you',
  ]}
  answer={[0,1]}>

**Answer: A, B** — AWS Shield is a service dedicated to defending against DDoS attacks, and Shield Standard is automatically enabled for all customers at no cost (advanced protection is the paid Shield Advanced). C is a Secrets Manager capability; D is a Macie capability; E falls under Inspector and customer responsibility.

</Quiz>

<Quiz
  qnum={26}
  total={65}
  question="A development team wants to centrally store database credentials and automatically rotate them on a schedule, avoiding hardcoding passwords in application code. Which AWS service is most appropriate?"
  options={[
    'AWS Secrets Manager',
    'AWS CloudTrail',
    'Amazon Inspector',
    'AWS Artifact',
  ]}
  answer={0}>

**Answer: A** — AWS Secrets Manager can centrally store secrets (such as database credentials and API keys) and supports automatic rotation, letting applications retrieve them at runtime instead of hardcoding passwords. None of the other options are secret management services.

</Quiz>

<Quiz
  qnum={27}
  total={65}
  question="A company needs to create, manage, and control the encryption keys used to encrypt data across various AWS services, and integrate with CloudTrail to audit key usage. Which service is most appropriate?"
  options={[
    'AWS KMS (Key Management Service)',
    'Amazon GuardDuty',
    'AWS WAF',
    'Amazon Cognito',
  ]}
  answer={0}>

**Answer: A** — AWS KMS lets you centrally create and manage encryption keys, integrates with many AWS services for encryption, and allows key usage to be audited through CloudTrail. GuardDuty, WAF, and Cognito handle threat detection, web firewalling, and authentication respectively.

</Quiz>

<Quiz
  qnum={28}
  total={65}
  question="A security team wants to automatically scan EC2 instances and container images to find known software vulnerabilities (CVEs) and unintended network exposure. Which AWS service is most appropriate?"
  options={[
    'Amazon Inspector',
    'AWS Config',
    'AWS Secrets Manager',
    'Amazon Macie',
  ]}
  answer={0}>

**Answer: A** — Amazon Inspector automatically and continuously scans EC2 instances and container images (ECR) for software vulnerabilities and network exposure. Config evaluates configuration compliance; Secrets Manager manages secrets; Macie scans S3 for sensitive data.

</Quiz>

<Quiz
  qnum={29}
  total={65}
  question="A company wants a managed service that uses machine learning to continuously analyze CloudTrail, VPC Flow Logs, and DNS logs to automatically detect anomalies and potential threats (such as a compromised instance). Which should it choose?"
  options={[
    'Amazon GuardDuty',
    'AWS Trusted Advisor',
    'AWS Artifact',
    'AWS WAF',
  ]}
  answer={0}>

**Answer: A** — Amazon GuardDuty is an intelligent threat detection service that uses machine learning to continuously analyze multiple log sources to find suspicious activity. Trusted Advisor gives best-practice recommendations; Artifact provides compliance reports; WAF filters web requests.

</Quiz>

<Quiz
  qnum={30}
  total={65}
  question="An application running on EC2 needs to access an S3 bucket. Following security best practices, how should the application be authorized?"
  options={[
    'Hardcode long-term access keys in the application configuration file',
    'Assign an IAM role to the EC2 instance so the application uses automatically rotated temporary credentials',
    'Use the root user access keys so the application can call S3',
    'Hardcode an IAM user password into the code',
  ]}
  answer={1}>

**Answer: B** — The best practice is to assign an IAM role to the EC2 instance, so the application automatically obtains temporary security credentials that are rotated regularly, without having to manage or store long-term keys. A, C, and D all involve hardcoding or misusing long-term or root credentials, which is very risky.

</Quiz>

<Quiz
  qnum={31}
  total={65}
  question="An enterprise has dozens of AWS accounts and wants to centrally restrict all member accounts so they cannot use specific Regions or specific services. Which mechanism is best suited to achieve this?"
  options={[
    'Create the same IAM user policy individually in each account',
    'Use AWS Organizations with service control policies (SCPs) to centrally set permission boundaries',
    'Enable AWS Shield Advanced for each account',
    'Manually configure security groups in each account',
  ]}
  answer={1}>

**Answer: B** — AWS Organizations centrally manages multiple accounts, and service control policies (SCPs) can set the maximum permission boundary for all member accounts at the organization level (for example, blocking certain Regions or services). A is fragmented and hard to maintain; C defends against DDoS; D controls network traffic, none of which serve this purpose.

</Quiz>

<Quiz
  qnum={32}
  total={65}
  question="What is the main security benefit of enabling multi-factor authentication (MFA) when signing in to an AWS account?"
  options={[
    'It can reduce S3 storage costs',
    'Even if the password is leaked, an attacker still cannot easily sign in without the second authentication factor',
    'It automatically encrypts all EBS volumes',
    'It improves the compute performance of EC2 instances',
  ]}
  answer={1}>

**Answer: B** — MFA requires a second factor in addition to the password (such as a one-time code generated by an authenticator app), so even if the password is stolen, an attacker lacking the second factor cannot easily sign in. The other options are unrelated to the purpose of MFA.

</Quiz>

<Quiz
  qnum={33}
  total={65}
  question="Which of the following statements about AWS compliance and regulations is correct?"
  options={[
    'The compliance certifications AWS obtains automatically make all customer-deployed applications compliant, so the customer needs to do nothing further',
    'AWS achieves and maintains many compliance programs (such as PCI DSS, ISO, SOC), and the customer is still responsible for the compliance of its own data and applications in the cloud',
    'Compliance is solely the responsibility of AWS and has nothing to do with the customer',
    'Customers cannot obtain any AWS compliance documentation',
  ]}
  answer={1}>

**Answer: B** — AWS maintains many compliance programs and passes third-party audits, but that is compliance OF the cloud; how customers handle data, configuration, and access IN the cloud is still their responsibility to ensure (shared responsibility). A and C wrongly push all compliance onto AWS; D is wrong because customers can obtain documentation through AWS Artifact.

</Quiz>

<Quiz
  qnum={34}
  total={65}
  question="Under the shared responsibility model, which of the following items are customer responsibilities? (Choose TWO)"
  options={[
    'Configuring IAM users, groups, and permission policies',
    'Maintaining the hypervisor and underlying virtualization software',
    'Encrypting customer data stored in S3 and managing access controls',
    'Replacing a failed network switch in the data center',
    'Maintaining the physical security of AWS global edge locations',
  ]}
  answer={[0,2]}>

**Answer: A, C** — Configuring IAM users and permissions, and encrypting and controlling access to customer data, are security IN the cloud, which the customer handles. B (hypervisor), D (hardware replacement), and E (physical security) are all AWS responsibilities for the cloud itself.

</Quiz>

<Quiz
  qnum={35}
  total={65}
  question="An engineer is comparing security groups and network access control lists (NACLs). Which of the following statements is correct?"
  options={[
    'Security groups are stateless and NACLs are stateful',
    'Security groups operate at the instance level and are stateful; NACLs operate at the subnet level and are stateless',
    'Both security groups and NACLs can only configure allow rules and cannot configure deny rules',
    'Security groups operate at the subnet level and NACLs operate at the instance level',
  ]}
  answer={1}>

**Answer: B** — Security groups apply at the instance (network interface) level and are stateful (response traffic is allowed automatically); NACLs apply at the subnet level and are stateless (inbound and outbound must be configured separately), and they can set both allow and deny rules. A and D reverse the characteristics of the two; C is wrong because NACLs do support deny rules.

</Quiz>

## Part 3  Technology and Services

<Quiz
  qnum={36}
  total={65}
  question="A gaming company processes millions of player settlement records at the start of each month. The work can be split into many independent batch compute jobs, and the team wants AWS to automatically provision and schedule the compute resources, then release them when done. Which service fits best?"
  options={[
    'AWS Batch',
    'Amazon Lightsail',
    'Amazon EC2 Reserved Instances',
    'AWS Elastic Beanstalk',
  ]}
  answer={0}>

**Correct: A** — AWS Batch is built for large-scale batch computing. It automatically provisions and schedules compute resources based on the job load and releases them when finished, removing the need to manage your own queues or clusters. B Lightsail offers simplified fixed-plan virtual servers and does no batch scheduling; C Reserved Instances is a billing discount option, not a scheduler; D Elastic Beanstalk targets web application deployment, not batch jobs.

</Quiz>

<Quiz
  qnum={37}
  total={65}
  question="A development team wants to run containerized microservices on AWS but does not want to manage the underlying EC2 instances, patch them, or scale the server hosts. Which option best matches this serverless container need?"
  options={[
    'Install Docker on self-managed EC2 and operate it yourself',
    'AWS Fargate',
    'Amazon EBS',
    'AWS Snowball',
  ]}
  answer={1}>

**Correct: B** — AWS Fargate is a serverless compute engine for containers that works with ECS or EKS, so the team manages only the containers and never provisions or maintains the underlying EC2 hosts. A self-managed EC2 still requires host maintenance; C EBS is block storage, not compute; D Snowball is a physical data-transfer device.

</Quiz>

<Quiz
  qnum={38}
  total={65}
  question="For a small personal blog project, a user wants a fixed, predictable monthly fee and a quick, bundled package that includes a virtual server, a static IP, and a simple management interface, without dealing with complex AWS configuration. Which service fits best?"
  options={[
    'Amazon EC2 Spot Instances',
    'AWS Lambda',
    'Amazon Lightsail',
    'Amazon Redshift',
  ]}
  answer={2}>

**Correct: C** — Amazon Lightsail provides bundled virtual server plans at a fixed monthly price, including compute, a static IP, and a simple console, which is ideal for small websites or personal projects to get started quickly. A Spot prices fluctuate and instances can be reclaimed; B Lambda is function compute and offers no full server bundle; D Redshift is a data warehouse.

</Quiz>

<Quiz
  qnum={39}
  total={65}
  question="A company needs a cloud-native relational database engine that is compatible with MySQL and PostgreSQL, offers higher performance, grows storage automatically, and is fully managed by AWS. Which option matches this description?"
  options={[
    'Amazon Aurora',
    'Amazon DynamoDB',
    'Amazon ElastiCache',
    'Amazon Neptune',
  ]}
  answer={0}>

**Correct: A** — Amazon Aurora is the AWS cloud-native relational database engine, compatible with MySQL and PostgreSQL, with higher performance and storage that scales automatically, and it is fully managed by AWS. B DynamoDB is a NoSQL key-value database; C ElastiCache is an in-memory cache; D Neptune is a graph database.

</Quiz>

<Quiz
  qnum={40}
  total={65}
  question="An e-commerce site repeatedly reads the same data from its database on hot product pages, driving high database load and slow responses. The team wants to add an in-memory cache layer (supporting Redis or Memcached) to reduce read latency. Which managed service fits best?"
  options={[
    'Amazon RDS read replica',
    'Amazon ElastiCache',
    'Amazon S3',
    'Amazon Athena',
  ]}
  answer={1}>

**Correct: B** — Amazon ElastiCache is a managed in-memory cache service supporting Redis and Memcached. It can hold hot data in memory, greatly reducing the latency of repeated reads and easing database load. A read replica spreads reads but is not an in-memory cache; C S3 is object storage; D Athena is a query service.

</Quiz>

<Quiz
  qnum={41}
  total={65}
  question="An enterprise needs to categorize, clean, and transform (ETL) raw data from many sources, then load it into a data warehouse for analysis, and it wants a data catalog built automatically. Which service best suits this serverless ETL work?"
  options={[
    'AWS Glue',
    'Amazon QuickSight',
    'AWS Direct Connect',
    'Amazon EFS',
  ]}
  answer={0}>

**Correct: A** — AWS Glue is a serverless data integration (ETL) service that discovers, cleans, and transforms data, builds a data catalog automatically, and loads data into a warehouse for analysis. B QuickSight is a business intelligence visualization tool and does no ETL; C Direct Connect is a dedicated network link; D EFS is file storage.

</Quiz>

<Quiz
  qnum={42}
  total={65}
  question="A development team wants to publish a set of RESTful APIs and have a managed service handle traffic management, authorization, throttling, and version control, with backends integrating Lambda or EC2. Which service best serves as the unified entry point for the APIs?"
  options={[
    'Amazon API Gateway',
    'Amazon CloudFront',
    'Elastic Load Balancing',
    'Amazon Route 53',
  ]}
  answer={0}>

**Correct: A** — Amazon API Gateway is a managed service for creating, publishing, and maintaining APIs, with built-in traffic management, authorization, throttling, and versioning, and backends can integrate Lambda, EC2, and more. B CloudFront is a content delivery network (CDN); C ELB handles load balancing; D Route 53 is a DNS service.

</Quiz>

<Quiz
  qnum={43}
  total={65}
  question="A company wants a stable, low-latency, consistent-bandwidth dedicated physical link between its headquarters data center and AWS that does not traverse the public internet, in order to transfer large volumes of sensitive data. Which service fits best?"
  options={[
    'AWS Site-to-Site VPN',
    'AWS Direct Connect',
    'Amazon CloudFront',
    'AWS Transit Gateway',
  ]}
  answer={1}>

**Correct: B** — AWS Direct Connect provides a dedicated physical line from the data center to AWS with consistent bandwidth, low latency, and no public-internet traversal, suitable for large or sensitive data transfers. A Site-to-Site VPN uses an encrypted tunnel but still goes over the public internet with no guaranteed bandwidth; C CloudFront is a CDN; D Transit Gateway connects multiple networks.

</Quiz>

<Quiz
  qnum={44}
  total={65}
  question="An operations team wants centralized management of a large fleet of EC2 instances: run commands securely and remotely, patch operating systems, and store configuration parameters centrally, all without opening SSH to each machine. Which service fits best?"
  options={[
    'AWS Systems Manager',
    'Amazon CloudWatch',
    'AWS Trusted Advisor',
    'Amazon Inspector',
  ]}
  answer={0}>

**Correct: A** — AWS Systems Manager provides centralized operations management: remote command execution, patch management, Parameter Store, and more, allowing secure operation of a large fleet without opening SSH. B CloudWatch focuses on monitoring and alarms; C Trusted Advisor offers best-practice recommendations; D Inspector performs security vulnerability assessments.

</Quiz>

<Quiz
  qnum={45}
  total={65}
  question="A company wants a service that continuously inspects the entire AWS account and proactively provides recommendations across cost optimization, performance, security, fault tolerance, and service limits, such as identifying idle resources. Which option matches best?"
  options={[
    'Amazon CloudWatch',
    'AWS Trusted Advisor',
    'AWS CloudTrail',
    'AWS Config',
  ]}
  answer={1}>

**Correct: B** — AWS Trusted Advisor inspects the account across cost optimization, performance, security, fault tolerance, and service limits, and proactively offers recommendations such as spotting idle or underused resources. A CloudWatch collects metrics and logs; C CloudTrail records API activity; D Config tracks resource configuration changes.

</Quiz>

<Quiz
  qnum={46}
  total={65}
  question="A media company has 50 TB of local video to move once to Amazon S3, but its internet bandwidth is limited and a network upload would take weeks. It wants to use a physical device shipped by AWS to copy the data and ship it back. Which option fits best?"
  options={[
    'AWS Snowball Edge',
    'AWS Storage Gateway',
    'Amazon S3 Transfer Acceleration',
    'AWS DataSync',
  ]}
  answer={0}>

**Correct: A** — AWS Snowball Edge is a Snow family physical transfer device; AWS ships it out, you copy data onto it, and ship it back, which suits one-time transfers of tens of TB when bandwidth is limited. B Storage Gateway is for long-term hybrid storage; C Transfer Acceleration and D DataSync both go over the network and are limited by bandwidth.

</Quiz>

<Quiz
  qnum={47}
  total={65}
  question="An on-premises application needs a hybrid storage interface that blends seamlessly with the cloud: a local cache for frequently used data while backing data up long term to Amazon S3, appearing to the application as local NFS or SMB storage. Which service fits best?"
  options={[
    'AWS Storage Gateway',
    'Amazon EFS',
    'AWS Snowmobile',
    'Amazon EBS',
  ]}
  answer={0}>

**Correct: A** — AWS Storage Gateway is a hybrid cloud storage gateway that presents NFS or SMB interfaces on premises and keeps a hot-data cache, while syncing data to S3 behind the scenes, letting existing applications connect to cloud storage seamlessly. B EFS is a cloud file system; C Snowmobile is a truck for exabyte-scale one-time transfers; D EBS is block storage for EC2.

</Quiz>

<Quiz
  qnum={48}
  total={65}
  question="A company wants to store all images, CSS, and JavaScript files for a static website in highly durable, virtually unlimited cloud object storage and serve them directly via URL. Which AWS service fits best?"
  options={[
    'Amazon EBS',
    'Amazon S3',
    'Amazon EFS',
    'Amazon FSx',
  ]}
  answer={1}>

**Correct: B** — Amazon S3 is object storage with extremely high durability and virtually unlimited capacity, and each object has a URL that can serve downloads directly, making it ideal for static website assets. A EBS must be attached to EC2 as a block disk; C EFS is a shared file system; D FSx is a managed service for specific file systems such as Windows or Lustre.

</Quiz>

<Quiz
  qnum={49}
  total={65}
  question="A data team wants to run ad hoc standard SQL queries directly against CSV and JSON log files stored in S3, without setting up or managing any servers and without loading the data into a database, paying based on the amount of data scanned per query. Which service fits best?"
  options={[
    'Amazon Athena',
    'Amazon Redshift',
    'Amazon RDS',
    'AWS Glue',
  ]}
  answer={0}>

**Correct: A** — Amazon Athena is a serverless interactive query service that queries data in S3 directly with standard SQL, with no servers to provision and no need to load data into a database, billed by the amount of data scanned per query. B Redshift requires provisioning a cluster (data warehouse); C RDS needs data loaded into a relational database first; D Glue does ETL, not ad hoc queries.

</Quiz>

<Quiz
  qnum={50}
  total={65}
  question="A team has containerized workloads written for Kubernetes and wants to run them on AWS in a managed Kubernetes environment, reusing familiar Kubernetes ecosystem tools and APIs. Which service fits best?"
  options={[
    'Amazon ECS (EC2 launch type)',
    'Amazon EKS',
    'AWS Elastic Beanstalk',
    'Amazon EC2 Auto Scaling',
  ]}
  answer={1}>

**Correct: B** — Amazon EKS (Elastic Kubernetes Service) is the AWS managed Kubernetes service, letting you run container workloads while reusing Kubernetes tools and APIs. A ECS is the AWS native container orchestrator, not Kubernetes; C Elastic Beanstalk targets web application deployment; D Auto Scaling adjusts EC2 counts and is not a container orchestrator.

</Quiz>

<Quiz
  qnum={51}
  total={65}
  question="A company wants to monitor EC2 metrics such as CPU and memory and trigger alarms based on thresholds, and also automatically increase EC2 instance counts during peak traffic and decrease them off-peak. Which two services should it combine? (Choose TWO)"
  options={[
    'Amazon CloudWatch',
    'Amazon EC2 Auto Scaling',
    'AWS CloudTrail',
    'Amazon Inspector',
    'AWS Config',
  ]}
  answer={[0,1]}>

**Correct: A, B** — CloudWatch collects EC2 metrics and can trigger alarms on thresholds, while EC2 Auto Scaling adjusts instance counts by load, and the two are commonly combined (a CloudWatch alarm can trigger scaling). C CloudTrail records API activity; D Inspector performs vulnerability assessments; E Config tracks configuration changes, none of which meet the monitoring and auto-scaling need.

</Quiz>

<Quiz
  qnum={52}
  total={65}
  question="An EC2 instance running a database needs a block storage volume that persistently retains data, supports snapshot backups, delivers steady performance, and can be attached like a physical disk. Which service fits best?"
  options={[
    'Amazon S3',
    'Amazon EBS',
    'Amazon EFS',
    'Amazon S3 Glacier',
  ]}
  answer={1}>

**Correct: B** — Amazon EBS provides persistent block storage volumes attached to a single EC2 instance, with snapshot backups and steady performance, suitable for workloads like databases that need disk-style access. A S3 is object storage; C EFS is shared file storage for many instances; D Glacier is long-term archival with retrieval latency.

</Quiz>

<Quiz
  qnum={53}
  total={65}
  question="A company wants to build a logically isolated virtual network on AWS where it can define its own IP address range, carve out public and private subnets, and set route tables and an internet gateway to control traffic. Which service best matches this need?"
  options={[
    'Amazon VPC',
    'AWS Direct Connect',
    'Amazon Route 53',
    'Amazon CloudFront',
  ]}
  answer={0}>

**Correct: A** — Amazon VPC (Virtual Private Cloud) lets you build a logically isolated virtual network on AWS, with custom IP ranges, public and private subnets, route tables, and gateways, giving full control over network traffic. B Direct Connect is a dedicated link; C Route 53 is DNS; D CloudFront is a CDN.

</Quiz>

<Quiz
  qnum={54}
  total={65}
  question="Multiple Linux EC2 instances need to mount and read or write the same shared file data concurrently, and the storage capacity must scale elastically as files grow or shrink. Which service fits best?"
  options={[
    'Amazon EBS',
    'Amazon EFS',
    'Amazon S3 Glacier',
    'Amazon RDS',
  ]}
  answer={1}>

**Correct: B** — Amazon EFS is a fully managed elastic file system that lets many Linux EC2 instances mount and share the same data concurrently, with capacity scaling automatically as files change. A EBS is usually attached to one EC2 at a time; C Glacier is archival storage; D RDS is a database, not a shared file system.

</Quiz>

<Quiz
  qnum={55}
  total={65}
  question="A team wants to adopt a serverless architecture as much as possible, letting AWS handle provisioning and scaling of the underlying servers so it can focus on application logic. Which two of the following are serverless services? (Choose TWO)"
  options={[
    'AWS Lambda',
    'Amazon EC2',
    'Amazon DynamoDB',
    'Amazon EBS',
    'Amazon Lightsail',
  ]}
  answer={[0,2]}>

**Correct: A, C** — AWS Lambda (function compute) and Amazon DynamoDB (NoSQL database) are both serverless services, with AWS handling provisioning and scaling of the underlying servers automatically. B EC2 and E Lightsail are user-managed virtual servers; D EBS is block storage attached to EC2, so none of these are serverless.

</Quiz>

<Quiz
  qnum={56}
  total={65}
  question="A company needs to archive rarely accessed regulatory compliance records for the long term, where retrieval can wait from minutes to hours, with the goal of the lowest possible storage cost. Which S3 storage class fits best?"
  options={[
    'S3 Standard',
    'S3 Glacier (archive class)',
    'S3 Standard-IA',
    'S3 Intelligent-Tiering frequent access tier',
  ]}
  answer={1}>

**Correct: B** — The S3 Glacier archive class is designed for rarely accessed long-term archival that tolerates retrieval latency (minutes to hours), with the lowest storage cost, suitable for compliance records. A Standard is costly and suited to frequent access; C Standard-IA suits occasional access with instant retrieval; D the frequent access tier is also relatively costly.

</Quiz>

<Quiz
  qnum={57}
  total={65}
  question="A developer new to the cloud has written a web application and wants to simply upload the code and have AWS handle deployment details automatically, including capacity provisioning, load balancing, auto scaling, and health monitoring, while still being able to access the underlying resources when needed. Which service fits best?"
  options={[
    'Manually install and configure all components on EC2 yourself',
    'AWS Elastic Beanstalk',
    'AWS Lambda',
    'Amazon S3 static website hosting',
  ]}
  answer={1}>

**Correct: B** — AWS Elastic Beanstalk lets you simply upload code and automatically handles provisioning, load balancing, auto scaling, and health monitoring, while still allowing access to underlying resources like EC2, making it ideal for newcomers who want quick deployment. A manual self-management contradicts the automatic requirement; C Lambda is a function, not a full web application deployment platform; D S3 only hosts static content.

</Quiz>

## Part 4  Billing, Pricing, and Support

<Quiz
  qnum={58}
  total={65}
  question="A startup team has just created an AWS account and wants to try services under the free offerings during the first 12 months, while also worrying about accidentally overusing and getting charged. What should the team do to best meet these needs?"
  options={[
    'Upgrade to the Enterprise Support plan so a TAM can monitor account usage end to end',
    'Understand that the AWS Free Tier has three types (12-month trial, always free, and short-term trials) and pair it with AWS Budgets to alert when free usage is nearly consumed',
    'Purchase a one-year Reserved Instance (RI) to lock in the lowest price',
    'Use Spot Instances, because Spot is always free of charge',
  ]}
  answer={1}>

**Correct: B** — The Free Tier is the mechanism for new accounts to try services, split into three categories: 12-month trial, always-free, and short-term trials. To avoid overage charges, the most direct approach is pairing it with the AWS Budgets zero-spend or free-tier usage alert so you are notified before exceeding limits. A costs extra and is not built for overage prevention. C involves a usage commitment for a discount and is unrelated to free trials. D is wrong because Spot is still billed at a market rate, just cheaper, not free.

</Quiz>

<Quiz
  qnum={59}
  total={65}
  question="A company runs software that must meet regulatory requirements and must bind specific operating system licenses to a physical server (with visibility into physical sockets and cores), and wants to deploy it on AWS in a bring-your-own-license (BYOL) compliant way. Which EC2 billing or deployment option fits best?"
  options={[
    'Spot Instances',
    'On-Demand Instances',
    'Dedicated Hosts',
    'Savings Plans',
  ]}
  answer={2}>

**Correct: C** — Dedicated Hosts provide an entire physical server and give you visibility into physical sockets and cores, which is exactly what satisfies needs like license-bound-to-physical-host, BYOL, and regulatory compliance. A can be reclaimed and exposes no physical host details. B is only a billing model and cannot satisfy physical-level license binding. D is a discount commitment mechanism, not a deployment isolation method.

</Quiz>

<Quiz
  qnum={60}
  total={65}
  question="A finance staffer wants a detailed monthly usage and cost report, with the finest granularity down to hourly, per-resource, and per-tag cost data, and wants it automatically delivered to Amazon S3 so it can be analyzed deeply with Amazon Athena or QuickSight. Which tool fits best?"
  options={[
    'AWS Cost and Usage Report (CUR)',
    'AWS Pricing Calculator',
    'The default charts in Cost Explorer',
    'AWS Budgets',
  ]}
  answer={0}>

**Correct: A** — The Cost and Usage Report (CUR) provides the most granular billing data, down to hourly, per-resource, and per-tag, and can be automatically delivered to S3 for further analysis with Athena, QuickSight, or Redshift, matching the deep finance-analysis need. B is for up-front estimates, not actual billing detail. C is good for visualizing trends but its granularity and raw-export capability fall short of CUR. D sets limits and alerts and does not produce detailed reports.

</Quiz>

<Quiz
  qnum={61}
  total={65}
  question="A company needs 24x7 technical support when production issues occur, and wants typical production-environment issues to get a response within one hour, but has a limited budget and does not yet need a dedicated Technical Account Manager (TAM). Which AWS Support plan fits best?"
  options={[
    'Basic Support plan',
    'Developer Support plan',
    'Business Support plan',
    'Enterprise Support plan',
  ]}
  answer={2}>

**Correct: C** — The Business Support plan provides 24x7 phone, chat, and case support, with roughly one-hour response times for production system impaired situations, and does not include a dedicated TAM, which matches needing production support on a limited budget without a TAM yet. A has no technical case support. B is business hours only and offers a single contact, not 24x7. D is the most complete but includes a TAM and costs more, beyond this scenario.

</Quiz>

<Quiz
  qnum={62}
  total={65}
  question="A user only needs a few basic Trusted Advisor checks (such as core security-related checks and service quota checks) but does not want to pay extra to upgrade the support plan. Without upgrading from the default, which statement is correct?"
  options={[
    'Without upgrading at all, you cannot use any Trusted Advisor checks',
    'The Basic and Developer plans provide a core set of Trusted Advisor checks (including some security checks and service quotas), while the full set across all seven categories requires Business or higher',
    'Only the Enterprise plan can use any Trusted Advisor checks',
    'Trusted Advisor offers only cost-optimization checks, regardless of support plan level',
  ]}
  answer={1}>

**Correct: B** — On the Basic and Developer plans, Trusted Advisor provides a core set of checks (including some security checks and service quota or service limit checks). To get the full set covering cost optimization, performance, security, fault tolerance, service limits, and operational excellence, you need Business or Enterprise. A and C are wrong to say checks are entirely unavailable. D is wrong to claim only cost checks exist, since Trusted Advisor spans multiple categories.

</Quiz>

<Quiz
  qnum={63}
  total={65}
  question="An architect needs to choose a billing method for a stable, predictable, long-running workload, wanting flexibility to apply across instance families and across Regions while earning a large discount by committing to a consistent hourly spend (for example, 10 USD per hour). Which option fits best?"
  options={[
    'On-Demand Instances',
    'Spot Instances',
    'Savings Plans',
    'Dedicated Hosts',
  ]}
  answer={2}>

**Correct: C** — Savings Plans let you commit to a consistent hourly spend over a term (for example, 10 USD per hour) in exchange for a large discount versus On-Demand, and Compute Savings Plans can even flex across instance families and Regions, matching the stable-yet-flexible need. A has no discount. B is cheap but reclaimable, unsuited to a stable long run. D is for physical isolation and licensing, not a discount commitment mechanism.

</Quiz>

<Quiz
  qnum={64}
  total={65}
  question="An enterprise group has multiple departments, each owning its own AWS account. Management wants to manage all accounts centrally, control access centrally, and apply organization-level policies (such as service control policies, SCPs) without disrupting each department running independently. Which service is best as the foundation?"
  options={[
    'AWS Cost Explorer',
    'AWS Organizations',
    'AWS Trusted Advisor',
    'AWS Pricing Calculator',
  ]}
  answer={1}>

**Correct: B** — AWS Organizations centrally manages multiple accounts, creates organizational units (OUs), applies service control policies (SCPs), and enables consolidated billing, while letting each department account keep running independently, which is the foundation for multi-account central governance. A only does cost visualization. C does best-practice checks and does not handle account governance. D is merely an up-front estimation tool.

</Quiz>

<Quiz
  qnum={65}
  total={65}
  question="Regarding AWS billing tools and support plans, which TWO statements are correct? (Choose TWO)"
  options={[
    'AWS Pricing Calculator can estimate the projected monthly cost of an architecture before actual deployment, helping plan the budget in advance',
    'AWS Budgets can set thresholds based on cost or usage and send alert notifications when nearing or exceeding a threshold',
    'The Basic Support plan includes 24x7 technical case support with a one-hour response time',
    'The Cost and Usage Report (CUR) can only show the real-time balance and cannot be exported to Amazon S3',
    'Only the Enterprise Support plan can access any AWS Trusted Advisor checks',
  ]}
  answer={[0,1]}>

**Correct: A, B** — A is correct, since Pricing Calculator is a pre-deployment estimation and planning tool. B is correct, since Budgets can set thresholds by cost or usage and alert when nearing or exceeding them. C is wrong, as Basic has no technical case support and certainly no one-hour response. D is wrong, since CUR provides the most granular billing detail and can be automatically delivered to S3 for analysis. E is wrong, since Basic and Developer already get a core set of Trusted Advisor checks, so it is not Enterprise only.

</Quiz>

</ExamMode>

---

👉 Review: [CLF Flashcards](./clf-flashcards.md) · Want another round? Go to [CLF Full Mock Exam (first one)](./clf-mock-exam.md)
