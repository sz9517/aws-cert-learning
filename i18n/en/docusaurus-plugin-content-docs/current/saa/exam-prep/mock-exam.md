---
sidebar_position: 3
title: Full Mock Exam (65 questions)
---

# SAA-C03 Full Mock Exam (65 questions)

This is a **full-length mock** that matches the real exam scale: 65 questions across all four domains, with question style and weighting modeled on SAA-C03. Click Start above to begin the timer, answer every question, then hit Submit to see your score and a per-domain breakdown; after submitting you can toggle "Review wrong answers only" to study your misses. All questions are **original**, written in the official style (scenario stems + qualifiers + some multiple-answer), and are **not real exam questions**.

:::info[Suggested exam conditions]
- **Count / time**: 65 questions, suggested limit of **130 minutes** (about 2 minutes per question) to simulate the real pace.
- **Passing score**: the official bar is **720 / 1000**; for this mock, treat about 47 correct (72 percent) as your pass line.
- **Domain distribution** (mirrors the official weighting): Domain 1 Security Q1-20, Domain 2 Resilience/HA Q21-37, Domain 3 High Performance Q38-52, Domain 4 Cost Q53-65.
- **Multiple-answer questions** are marked "Choose TWO / 選兩項" in the stem; select exactly two, no more and no less.
- Finish all questions before checking answers to simulate not looking things up mid-exam; for targeted review, you can also practice a single domain using the question ranges above.
:::

:::tip[How to answer]
Circle the **qualifier** in the stem first (most cost-effective, least operational overhead, highly available, most secure, real-time, lowest latency...), then eliminate options. Guess and flag anything you are stuck on, and bank the points you know first. If needed, review the keyword-to-answer reflexes in the [Exam Cram Sheet](/saa/exam-prep/cram) first.
:::

<ExamMode time={130} pass={72} domains={[
  {name: 'Domain 1 Secure Architectures', from: 1, to: 20},
  {name: 'Domain 2 Resilient Architectures', from: 21, to: 37},
  {name: 'Domain 3 High-Performing Architectures', from: 38, to: 52},
  {name: 'Domain 4 Cost-Optimized Architectures', from: 53, to: 65},
]}>

## Domain 1 · Design Secure Architectures (Q1-20)

<Quiz
  qnum={1}
  total={65}
  question="An e-commerce company has enabled DynamoDB Streams on its orders table. The team is adding a Lambda function that receives order changes through an event source mapping, turns them into audit records, and writes those to CloudWatch Logs. The processing uses only the content of the changes and never queries the table. Security policy allows only permissions that are actually used. The permission to write logs is already in place. Which additional configuration does the function need in order to work?"
  options={[
    'In the table\'s resource-based policy, allow the execution role to read items',
    'In the function\'s resource-based policy, allow DynamoDB to invoke the function',
    'In the execution role, allow the item read actions on the table ARN',
    'In the execution role, allow the stream read actions on the stream ARN',
  ]}
  answer={3}>

**Correct: D**

DynamoDB Streams is a **poll-based** event source: the Lambda service reads the stream itself, using the function's **execution role**. A stream has its own ARN and its own read actions (such as `dynamodb:GetRecords`), granted separately from access to the table, so opening this stream in the execution role is enough.

- **Resource-based policy of the table**: It opens the items in the table, not the stream, and this function does not need to read items.
- **Resource-based policy of the function**: Services that invoke the function themselves, such as S3 and SNS, need this. With an event source mapping, Lambda reads the stream and DynamoDB never invokes the function.
- **Table access in the execution role**: Actions such as `GetItem` and `Query` work on the table and cannot read the stream. The function never queries the table, so this also grants permissions that are not used.

AWS documentation: [Using AWS Lambda with Amazon DynamoDB](https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html), [Lambda execution role](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html)

</Quiz>

<Quiz
  qnum={2}
  total={65}
  question="An audit finds that a backup script on an EC2 instance has used the root user's access keys for years to write files to an S3 bucket. The audit sets two requirements: the script may only write to this bucket and must use credentials that expire automatically, and the root user must no longer have long-term credentials that a program can use. Which TWO actions together meet these requirements? (Choose TWO)"
  options={[
    'Register an MFA device for the root user',
    'Give the instance a role that can only write to the bucket',
    'Store the root user\'s access keys in Secrets Manager',
    'Delete the existing access keys of the root user',
    'Notify the security team when the root user signs in',
  ]}
  answer={[1, 3]}>

**Correct: B, D**

The script has two problems: its permissions cover the whole account, and its credentials never expire. With an **IAM role**, the EC2 instance receives short-term credentials that are refreshed automatically, and the permissions can be limited to writing to this bucket. After **deleting the root user's access keys**, no long-term credentials are left that let a program act as the root user.

- **MFA for the root user**: It protects console sign-in. API requests signed with the access keys are not asked for MFA, and the long-term credentials remain.
- **Secrets Manager**: The keys are only stored elsewhere. They are still long-term credentials, and the script still has the full permissions of the root user.
- **Alert on root user sign-in**: It helps to spot unusual sign-ins early, but it neither removes the keys nor narrows what the script can do.

AWS documentation: [AWS account root user](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html), [Using IAM roles for applications on Amazon EC2](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html)

</Quiz>

<Quiz
  qnum={3}
  total={65}
  question="A manufacturer has 2,000 employees whose accounts are all in an on-premises Microsoft Active Directory (AD), and the data center is already connected to AWS through Direct Connect. The company wants to use IAM Identity Center to manage access to 12 AWS accounts in one place, and employees must sign in with their existing AD user names and passwords. The company has no identity provider that supports SAML and does not plan to introduce one. It also does not want to run any AD domain controllers in AWS. What should IAM Identity Center use as its identity source?"
  options={[
    'Identity Center directory',
    'SAML 2.0 identity provider',
    'AD Connector',
    'AWS Managed Microsoft AD',
  ]}
  answer={2}>

**Correct: C**

**AD Connector** forwards sign-in requests to the on-premises AD, so employees keep their user names and passwords and no domain controllers are needed in AWS. It needs a network connection between the VPC and the data center, which Direct Connect already provides. **Permission sets** then assign employees their access to each account.

- **Identity Center directory**: Employees would have separate user names and passwords here and could not use their existing AD sign-in details.
- **SAML 2.0 identity provider**: This suits companies that already use a service such as AD FS or Microsoft Entra ID, but this company has none and does not plan to introduce one.
- **AWS Managed Microsoft AD**: It runs AD domain controllers in AWS, which the company does not want. The usual setup also adds a new domain, which needs a trust relationship with the on-premises domain before employees can use their existing accounts.

AWS documentation: [What is AWS Directory Service?](https://docs.aws.amazon.com/directoryservice/latest/admin-guide/what_is.html), [What is IAM Identity Center?](https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html)

</Quiz>

<Quiz
  qnum={4}
  total={65}
  question="An online survey platform encrypts its data with KMS customer managed keys, one for each company under contract. One of these companies is ending its contract, which states that its data must become permanently unreadable within 60 days, including copies scattered across years of backups that can no longer be fully traced. The team has confirmed that no other system uses this key, while the sales department points out that the company might change its mind within two weeks. How should this key be handled?"
  options={[
    'Schedule key deletion with a 30-day waiting period',
    'Revoke all grants that exist on the key',
    'Disable the key, without scheduling its deletion',
    'Delete all aliases that point to the key',
  ]}
  answer={0}>

**Correct: A**

Once a key has been **deleted**, data encrypted with it can never be decrypted again, wherever the copies are, so the backups do not have to be traced first. KMS enforces a **waiting period** of 7 to 30 days before deletion. The key cannot be used during that time, but the deletion can still be canceled. A period of 30 days leaves time for a change of mind and still ends within the 60-day limit.

- **Revoking grants**: This withdraws only permissions that were given through grants. Identities allowed by the key policy or by IAM policies can still decrypt the data.
- **Disabling the key**: Requests that use the key are rejected, but the key still exists. Anyone with the right permission can enable it again and decrypt the data, so the data is not permanently unreadable.
- **Deleting the aliases**: An alias is only a convenient name. Without it, the key can still be called by its key ID or ARN, and existing data can still be decrypted.

AWS documentation: [Delete an AWS KMS key](https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html), [Enable and disable keys](https://docs.aws.amazon.com/kms/latest/developerguide/enabling-keys.html)

</Quiz>

<Quiz
  qnum={5}
  total={65}
  question="A logistics company runs its application servers in a VPC in us-east-1 and its database servers in another VPC in us-west-2. The two VPCs are connected by VPC peering, and routing is already in place. Auto Scaling manages the application servers, which sit in dedicated private subnets and vary in number with traffic. The same VPC also contains hosts that belong to other systems. The database security group must open port 5432 to the application servers but not to those hosts. What should be the source of this inbound rule?"
  options={[
    'The CIDR blocks of the application server subnets',
    'The security group ID of the application servers',
    'The NAT gateway IP address of the application servers',
    'The CIDR block of the application servers\' VPC',
  ]}
  answer={0}>

**Correct: A**

A security group rule can use another security group as its source, but across a peering connection this works only when both VPCs are in the **same Region**. These VPCs are in different Regions, so the rule needs CIDR blocks instead. The application servers have dedicated subnets, so the **subnet CIDR blocks** cover the changing set of servers without admitting other hosts.

- **Security group ID**: Within one Region this is the preferred choice, and it follows the servers as they scale. A peering connection between Regions does not support references to the peer security group.
- **NAT gateway IP address**: Traffic over the peering connection uses private IP addresses and does not pass through the NAT gateway, so this rule would match none of the application servers.
- **CIDR block of the whole VPC**: The application servers could connect, but the hosts of other systems in the same VPC would also be allowed.

AWS documentation: [Update your security groups to reference peer security groups](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-security-groups.html), [VPC peering limitations](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html)

</Quiz>

<Quiz
  qnum={6}
  total={65}
  question="A bank copies the EBS snapshots of its core system to a backup Region. The original snapshots are encrypted with a customer managed key in the primary Region. The regulator requires the two Regions to use independent key material that is not shared, and the bank must manage the key policy itself. If the whole primary Region fails, the backup Region must still be able to restore volumes from the snapshot copies. Which key should encrypt the snapshot copies?"
  options={[
    'The existing customer managed key in the primary Region',
    'The replica key of a multi-Region key in the backup Region',
    'The AWS managed key aws/ebs in the backup Region',
    'A separate customer managed key in the backup Region',
  ]}
  answer={3}>

**Correct: D**

When a snapshot is copied to another Region, the copy can be encrypted again with a key in the **destination Region**, so the two Regions do not have to share a key. A separate **customer managed key** in the backup Region has its own key material, its key policy is managed by the bank, and it can still decrypt when the primary Region is down.

- **Key in the primary Region**: A KMS key can be used only in its own Region, so it cannot encrypt snapshots in the backup Region, and it could not be used to decrypt while the primary Region is down.
- **Replica of a multi-Region key**: It can decrypt in the backup Region, but a replica key shares its key material with the primary key, which violates the requirement for independent key material.
- **AWS managed key**: Its key material is independent and it would allow the restore, but AWS manages its key policy and the bank cannot change it.

AWS documentation: [Encryption and snapshot copying](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-copy-snapshot.html), [Multi-Region keys in AWS KMS](https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html)

</Quiz>

<Quiz
  qnum={7}
  total={65}
  question="A law firm keeps tens of millions of case documents in an S3 bucket, all encrypted with SSE-S3. New internal rules require the firm's own customer managed key, and the team has already changed the bucket's default encryption to SSE-KMS. A spot check by the auditors shows that newly uploaded documents comply, while the existing ones are still encrypted with SSE-S3. The team wants the existing documents to use this key as well, with as little work as possible to run and maintain on its own. Which approach fits best?"
  options={[
    'Deny upload requests that do not use SSE-KMS in the bucket policy',
    'Update the existing objects with an S3 Batch Operations job',
    'Copy every document in place with the AWS CLI on an EC2 instance',
    'Enable an S3 Bucket Key, and keep the current default encryption',
  ]}
  answer={1}>

**Correct: B**

A bucket's default encryption applies only to objects that are **uploaded later** without an encryption setting of their own. It does not go back to existing objects. **S3 Batch Operations** can run UpdateObjectEncryption on a large list of objects, which changes SSE-S3 to SSE-KMS with the chosen customer managed key, while S3 tracks the progress and produces a completion report.

- **Deny in the bucket policy**: It blocks future uploads that do not comply, but it does not change how existing objects are encrypted.
- **In-place copy with the AWS CLI**: An in-place copy also applies the new encryption, but the team would have to run, monitor, and retry the job for tens of millions of documents itself.
- **S3 Bucket Key**: It reduces the number and cost of requests to KMS, and once enabled on the bucket it applies only to new objects.

AWS documentation: [Performing object operations in bulk with S3 Batch Operations](https://docs.aws.amazon.com/AmazonS3/latest/userguide/batch-ops.html), [Setting default server-side encryption behavior](https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html)

</Quiz>

<Quiz
  qnum={8}
  total={65}
  question="A containerized order service needs central storage for three types of settings: the RDS database password, which by policy only a DBA may replace during a maintenance window once a year; the API key of a logistics provider, which staff can replace only on the provider's website, also once a year; and 60 feature flags that contain no sensitive data, each smaller than 1 KB. The password and the API key must be encrypted at rest. The company wants to meet these requirements at the lowest cost. How should the three types of settings be stored?"
  options={[
    'All three types in Secrets Manager, with one secret for each setting',
    'Only the password in Secrets Manager, the rest in Parameter Store',
    'All three types in Parameter Store, with SecureString for sensitive ones',
    'Only the feature flags in Parameter Store, the rest in Secrets Manager',
  ]}
  answer={2}>

**Correct: C**

Secrets Manager charges for every secret, and what justifies the price is its built-in **automatic rotation**. Here staff replace both the password and the API key, so that feature would go unused. SecureString parameters in **Parameter Store** are encrypted with a KMS key, and standard parameters have no storage charge, so all three types of settings fit there.

- **Everything in Secrets Manager**: All 62 settings would be charged as secrets, and 60 of them are feature flags that are not even sensitive.
- **Password in Secrets Manager**: This works, but only a DBA replaces the password, so the company would pay for a secret without using automatic rotation.
- **Password and API key in Secrets Manager**: This split works well when secrets have to rotate automatically, but staff replace both of them here, so the company would pay for two secrets it does not need.

AWS documentation: [AWS Systems Manager Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html), [Rotate AWS Secrets Manager secrets](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html)

</Quiz>

<Quiz
  qnum={9}
  total={65}
  question="A sports video website is served through CloudFront with an ALB as the origin. Under the broadcasting contract, live streams under the /live/ path may be watched only in Taiwan, while all other pages must stay open to visitors worldwide. The contract also requires that viewers who are not entitled are blocked before their requests reach the origin. Which approach fits best?"
  options={[
    'Block with an AWS WAF geographic match rule on the ALB',
    'Set up Route 53 geolocation routing that answers only allowed countries',
    'Enable geographic restrictions with an allow list on the distribution',
    'Block with an AWS WAF geographic match rule on CloudFront',
  ]}
  answer={3}>

**Correct: D**

One rule in **AWS WAF** can check several conditions together: block the request if its path starts with /live/ and its country of origin is not Taiwan. When AWS WAF is associated with CloudFront, the check runs at the **edge location**, and blocked requests never reach the ALB.

- **AWS WAF on the ALB**: The check happens only after the request has reached the origin. The ALB also sees connections from CloudFront, so extra settings are needed to judge the country from the viewer's IP address.
- **Route 53 geolocation routing**: DNS can only answer for the whole domain name based on where the query comes from. It cannot see the path of a request.
- **CloudFront geographic restrictions**: They apply to the whole distribution and cannot be limited to one path, so visitors abroad would lose access to all other pages as well.

AWS documentation: [Geographic match rule statement](https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html), [Restrict the geographic distribution of your content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/georestrictions.html)

</Quiz>

<Quiz
  qnum={10}
  total={65}
  question="The website of a payment platform runs on EC2 and uses an IAM role to read an S3 bucket, with all of this traffic going through an S3 gateway endpoint in the VPC. When a user enters a web address, the website downloads the image with a GET request and shows the content. During a penetration test, the testers entered an address that only the instance itself can reach, and the temporary credentials of the role appeared on the screen. The code cannot be fixed for another two months. Until then, the team must make sure that this method does not obtain the credentials. Which approach fits best?"
  options={[
    'Allow only this role to access the bucket in the policy of the VPC endpoint',
    'Allow only the private VPC range with aws:SourceIp in the bucket policy',
    'Deny requests outside the endpoint by aws:SourceVpce in the bucket policy',
    'Require IMDSv2 in the instance metadata settings of all instances',
  ]}
  answer={3}>

**Correct: D**

The temporary credentials of the role are served by the instance metadata service. The older IMDSv1 answers a plain GET request, which is why the download feature could be abused to read them. **IMDSv2** first requires a PUT request for a **session token**, which must then be sent in a header. The download feature sends only GET requests, and users control nothing but the address, so it cannot read the credentials.

- **Endpoint policy**: It checks only requests that pass through the endpoint and has no effect on how the credentials are obtained from the instance.
- **aws:SourceIp condition**: Requests through a VPC endpoint do not carry this value, so even the website would lose access to the bucket, while the credentials could still be obtained.
- **aws:SourceVpce condition**: It stops leaked credentials from reading this bucket from outside the VPC, but this method would still obtain the credentials, and other permissions of the role could be abused.

AWS documentation: [Configure the instance metadata service](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html)

</Quiz>

<Quiz
  qnum={11}
  total={65}
  question="A corporate group manages 80 member accounts with AWS Organizations, and the administrators of each account can write IAM policies themselves. Last month, an employee who was about to leave used a company IAM role to copy a customer list to an S3 bucket in a personal AWS account. The group requires a central setting: no matter what the IAM policies in the accounts say, identities in the member accounts must not be able to write objects to buckets outside the organization. Which approach fits best?"
  options={[
    'Enable IAM Access Analyzer at the organization level',
    'Attach a resource control policy (RCP) to the organization root',
    'Attach a service control policy (SCP) to the organization root',
    'Enable S3 Block Public Access at the organization level',
  ]}
  answer={2}>

**Correct: C**

A **service control policy (SCP)** sets the maximum permissions for identities in the member accounts, and no IAM policy in those accounts can exceed it. With an `aws:ResourceOrgID` condition, it denies writes to buckets outside the organization, so copying to a personal account fails. In practice, first check whether any bucket of a partner or an AWS service has to be written to, and keep an exception for it.

- **IAM Access Analyzer**: It finds resources in the organization that are shared externally and reports them, but it does not block requests that write to outside buckets.
- **RCP**: It limits who can access resources in the organization. The bucket in the employee's personal account is outside the organization, so the policy does not apply to it.
- **S3 Block Public Access**: It keeps buckets in the organization from becoming public, but it does not stop identities from writing objects to buckets in other accounts.

AWS documentation: [Service control policies (SCPs)](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html), [AWS global condition context keys](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html)

</Quiz>

<Quiz
  qnum={12}
  total={65}
  question="A government tax filing website is served through CloudFront, and its origin is an ALB in public subnets. An audit sets two requirements: connections that do not come from CloudFront must be blocked before they are established, and requests must also be rejected when another AWS customer points its own CloudFront distribution at this ALB. The architecture is frozen during the tax season: no load balancer may be created or replaced, and only the settings of existing resources can be adjusted. Which TWO changes together meet these requirements? (Choose TWO)"
  options={[
    'Configure origin access control (OAC) for the ALB in CloudFront',
    'Create a VPC origin in CloudFront that points to the ALB',
    'Replace the ALB with an internal ALB in private subnets',
    'Add a custom header in CloudFront, and verify it in the ALB rules',
    'Allow only the CloudFront prefix list in the ALB security group',
  ]}
  answer={[3, 4]}>

**Correct: D, E**

The **CloudFront prefix list** contains the IP addresses that CloudFront uses to reach origins, so a security group that allows only this list blocks every other connection. Distributions of other customers use the same addresses, though, so the company's own distribution also adds a **custom header** with a secret value, and the ALB rules forward only requests with the right value and reject the rest.

- **OAC**: It works with origins such as S3 and Lambda function URLs, not with an ALB.
- **VPC origin**: It connects to origins in private subnets. This ALB is in public subnets and cannot be replaced during the freeze.
- **Internal ALB**: The origin would no longer have public IP addresses, which is more thorough, but no load balancer may be created or replaced during the freeze.

AWS documentation: [AWS-managed prefix lists](https://docs.aws.amazon.com/vpc/latest/userguide/working-with-aws-managed-prefix-lists.html), [Add custom headers to origin requests](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/add-origin-custom-headers.html)

</Quiz>

<Quiz
  qnum={13}
  total={65}
  question="An insurer needs to receive examination reports from a partner hospital. The hospital's scheduled program runs with an IAM role in the hospital's account and generates the reports itself, so they are not yet stored in any bucket. For each report, the program has to do three things in the insurer's account: write the file to an S3 bucket, add a record to a DynamoDB table, and start a Step Functions workflow. The insurer wants to manage these permissions in one place and must not hand out long-term credentials. How should the insurer grant access?"
  options={[
    'Generate a presigned URL for uploading each file, and pass it to the program',
    'Allow the hospital\'s role to write in the policy of the destination bucket',
    'Create an IAM user with write access, and give its access keys to the program',
    'Create an IAM role that trusts the hospital\'s account for the program to assume',
  ]}
  answer={3}>

**Correct: D**

The program has to work with three services in one account, which suits a **cross-account IAM role**: the insurer puts the permissions for all three tasks in this role, and its trust policy lets only the hospital's role assume it. The program calls **AssumeRole** and receives temporary credentials that expire on their own. It generates the reports itself, so after switching it does not need the permissions of its original role.

- **Presigned URL**: It can be used only to upload the specified file to S3, not to work with DynamoDB or Step Functions.
- **Bucket policy**: It covers only the write to S3. The program would still lack permission to add the table record and to start the workflow.
- **IAM user**: Access keys are long-term credentials, which the insurer must not hand out.

AWS documentation: [IAM tutorial: Delegate access across AWS accounts using IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html), [Cross account resource access in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html)

</Quiz>

<Quiz
  qnum={14}
  total={65}
  question="A human resources system uses an ALB that sends requests to different groups of EC2 instances based on the URL path. The ALB currently forwards requests to EC2 over HTTP. A new compliance rule requires every network leg from the user to EC2 to be encrypted, and path-based routing must be kept. Only self-signed certificates are available on the EC2 instances. Which configuration fits best?"
  options={[
    'An ALB with a mutual TLS listener and an HTTP target group',
    'An NLB with a TCP listener and a TCP target group',
    'An ALB with an HTTPS listener and an HTTP target group',
    'An ALB with an HTTPS listener and an HTTPS target group',
  ]}
  answer={3}>

**Correct: D**

To encrypt the leg between the ALB and EC2 as well, the **target group protocol** has to change to HTTPS: the ALB decrypts the request, evaluates the path, and then opens a new TLS connection to the instance. The ALB **does not validate the certificate on the target**, so a self-signed certificate works.

- **Mutual TLS on the ALB**: Mutual TLS lets the ALB verify client certificates as well, but the leg from the ALB to EC2 is still in plain text.
- **NLB passthrough**: TLS ends on EC2 and traffic stays encrypted all the way, but an NLB forwards at layer 4 and cannot see the path, so path-based routing is lost.
- **HTTP target group**: Traffic from users to the ALB is encrypted, but the leg from the ALB to EC2 is still in plain text.

AWS documentation: [Target groups for your Application Load Balancers](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html)

</Quiz>

<Quiz
  qnum={15}
  total={65}
  question="A payment company is audited every quarter. The auditors name an EC2 instance and a date, and ask which security groups it used on that day, what their rules were, and what each later change altered. Today the team pieces the answer together from API call records, which takes three days each time. It does not want to write queries or run a log analytics platform. Which service should it enable so that this information can be looked up directly from then on?"
  options={[
    'AWS Config',
    'AWS Security Hub',
    'Amazon Detective',
    'Amazon Athena',
  ]}
  answer={0}>

**Correct: A**

Whenever the configuration of a resource changes, **AWS Config** records a **configuration item**, which includes the rules of a security group and its relationship to instances. Choosing a date on the timeline of the resource shows the configuration at that time and what each later change altered. It records only from the moment it is enabled, so the earlier it is turned on, the more dates it can answer for.

- **AWS Security Hub**: It collects and correlates findings from several services and helps to prioritize them, but it does not show the configuration of a given day.
- **Amazon Detective**: It analyzes activity among roles, IP addresses, and instances to investigate suspicious behavior. It does not keep the security group rules of each date.
- **Amazon Athena**: It can query CloudTrail logs stored in S3, but the team would have to write SQL and work out the configuration of that day from individual API calls.

AWS documentation: [What Is AWS Config?](https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html), [How AWS Config works](https://docs.aws.amazon.com/config/latest/developerguide/how-does-config-work.html)

</Quiz>

<Quiz
  qnum={16}
  total={65}
  question="A retail group has 60 accounts in AWS Organizations, and each team creates its own ALBs for public websites. The security team has written a set of AWS WAF rules that every ALB must use, including ALBs that are created later and accounts that join the organization later. When an ALB without the rules is found, the rules must be applied directly; sending a notification is not enough. Which approach fits best?"
  options={[
    'Check ALBs with an AWS Config organization rule, and aggregate the results in one account',
    'Create an AWS WAF policy in AWS Firewall Manager, and turn on automatic remediation',
    'Deploy a web ACL with CloudFormation StackSets, and turn on automatic deployment',
    'Deny removing a web ACL from an ALB with an SCP, and attach the SCP to the organization root',
  ]}
  answer={1}>

**Correct: B**

**AWS Firewall Manager** manages WAF policies centrally for the whole organization. ALBs in scope receive the rules automatically, including ALBs created later and accounts that join later. With **automatic remediation** turned on, an ALB that lacks the rules is fixed directly instead of only being reported as noncompliant.

- **AWS Config organization rule**: It finds ALBs that have no web ACL and marks them noncompliant, but this approach does not apply the rules to them.
- **StackSets**: New accounts receive the web ACL automatically, but ALBs that teams create later are not associated with it.
- **SCP**: It prevents the rules from being removed once they are applied, but it does not associate a web ACL with ALBs that lack one.

AWS documentation: [AWS Firewall Manager](https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html)

</Quiz>

<Quiz
  qnum={17}
  total={65}
  question="At a payment company, engineers who need to troubleshoot EC2 instances first connect to a bastion host and then log in with a shared SSH key. The instances run Amazon Linux 2023 in private subnets and reach the internet through a NAT gateway. New rules set three requirements: it must be possible to look up for one year which IAM identity connected to which instance and when; cardholder data appears on the screen during troubleshooting, so screen content must not be kept; and the security groups must no longer open any inbound port. Which approach meets these rules?"
  options={[
    'Connect through an EC2 Instance Connect Endpoint, and store the VPC flow logs in an S3 bucket',
    'Connect through an EC2 Instance Connect Endpoint, and create a CloudTrail trail',
    'Connect with Session Manager, and store the CloudTrail logs in an S3 bucket',
    'Connect with Session Manager, and store the session logs in an S3 bucket',
  ]}
  answer={2}>

**Correct: C**

With **Session Manager**, the SSM Agent that is preinstalled on Amazon Linux 2023 opens the connection outbound, so no inbound port, bastion host, or SSH key is needed. Opening a session is an API call, and **CloudTrail** records the IAM identity of the caller, the time, and the target instance; the logs can be kept in S3 for one year. It does not record the commands or output of the session, so no cardholder data is left behind.

- **Instance Connect Endpoint with Flow Logs**: Flow logs contain only details such as IP addresses, ports, and byte counts. They do not show the IAM identity, and the connection uses port 22.
- **Instance Connect Endpoint with CloudTrail**: The trail shows who opened the connection and when, but the connection uses port 22 on the instance, which the security group would have to open.
- **Session Manager with session logs**: It keeps the commands and the screen output of each session, so cardholder data would also remain in the bucket, which the rules forbid.

AWS documentation: [Setting up Session Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started.html)

</Quiz>

<Quiz
  qnum={18}
  total={65}
  question="A credit scoring company runs a TCP lookup service in its own VPC and wants to offer it to 30 banks. Each bank has its own AWS account and VPC, and the CIDR ranges of several banks overlap with the company's VPC. The banks must be able to reach only this service and no other resources in the VPC, and the traffic must not cross the internet. What should the company do?"
  options={[
    'Put the service behind a GWLB as an endpoint service, and have each bank create a GWLB endpoint',
    'Create a peering connection with each bank\'s VPC, and have each bank add the matching routes',
    'Share a transit gateway through AWS RAM, and have each bank attach its own VPC to it',
    'Put the service behind an NLB as an endpoint service, and have each bank create an interface endpoint',
  ]}
  answer={3}>

**Correct: D**

With **AWS PrivateLink**, each bank reaches the service from its own VPC through an **interface endpoint**. The endpoint uses a private IP address from the bank's own subnet, so overlapping CIDR ranges do not matter. The bank can reach only this one service, and the traffic does not cross the internet.

- **GWLB endpoint service**: Its endpoints steer traffic to inspection appliances such as firewalls and act as a next hop in a route table, so a bank's application cannot connect to one as the address of a service.
- **VPC peering**: It cannot be created between VPCs with overlapping CIDR ranges, and it connects whole networks rather than a single service.
- **Transit gateway**: VPCs with overlapping CIDR ranges cannot route to each other through it, and it opens network-level routing rather than access to a single service.

AWS documentation: [Share your services through AWS PrivateLink](https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-share-your-services.html), [Create an endpoint service](https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html)

</Quiz>

<Quiz
  qnum={19}
  total={65}
  question="A biotech company runs its instances in private subnets that reach the internet through a NAT gateway, and all applications look up names with the VPC's built-in DNS resolver. The security team finds that malware encodes research data into subdomain names of several external domains and sends the lookups directly to a DNS server on the internet, which carries the data out. The team must cut off this path without affecting name lookups by the applications, and find out which instances send the data. Which two actions should the team take? (Choose TWO)"
  options={[
    'Deploy AWS Network Firewall, and block these domains with a domain list rule',
    'Turn on VPC Flow Logs, and filter the records for destination port 53',
    'Add a rule to the subnet network ACLs that denies outbound traffic to port 53',
    'Create a DNS Firewall rule group that blocks these domains, and associate it with the VPC',
    'Turn on Resolver query logging, and send the logs to CloudWatch Logs',
  ]}
  answer={[1, 2]}>

**Correct: B, C**

The malware contacts an external DNS server directly and never uses the VPC's built-in DNS resolver, so it has to be handled at the network layer. A **network ACL** can block traffic that leaves the subnet for port 53. It has no effect on queries to the built-in resolver, so the applications keep working. **VPC Flow Logs** record this outbound traffic, and the source network interface identifies the instance.

- **AWS Network Firewall**: Domain list rules match the domain that a connection goes to, such as the host name in HTTP and TLS connections. They do not inspect the content of DNS queries sent to port 53.
- **DNS Firewall**: It filters only queries that go through the built-in DNS resolver. The malware contacts an external server directly and bypasses it.
- **Resolver query logging**: It records only queries that the built-in resolver receives, not those sent directly to an external server.

AWS documentation: [Network ACLs](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html), [VPC Flow Logs](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html)

</Quiz>

<Quiz
  qnum={20}
  total={65}
  question="The production account of a hotel chain has turned on EBS encryption by default with the AWS managed key aws/ebs. One volume snapshot must now be shared with a data analytics account in the same Region, which will restore it to a volume itself, but the sharing request is rejected. The snapshot must stay encrypted throughout the process. Which two actions should be taken? (Choose TWO)"
  options={[
    'Copy the snapshot with a customer managed key, and share the copy with the analytics account',
    'Create a resource share in AWS RAM, and share the original snapshot with the analytics account',
    'In the key policy of the customer managed key, allow the analytics account to use the key',
    'Turn on EBS encryption by default in the analytics account, with that account\'s aws/ebs key',
    'In the key policy of the aws/ebs key, allow the analytics account to use the key',
  ]}
  answer={[0, 2]}>

**Correct: A, C**

Snapshots encrypted with an **AWS managed key** cannot be shared with other accounts. A copy can use a different key, so the snapshot is first copied with a **customer managed key**, and the copy is shared. The analytics account also needs permission to decrypt, so the **key policy** must allow it, and that account must also allow its own identities to use the key through IAM policies.

- **AWS RAM**: The original snapshot is still encrypted with aws/ebs, and however it is shared, the analytics account has no permission to decrypt with that key.
- **Encryption by default in the analytics account**: This setting affects only volumes and snapshots that the analytics account creates later, and its aws/ebs key is a different key that cannot decrypt this snapshot.
- **Changing the aws/ebs key policy**: AWS manages the key policies of AWS managed keys, and customers cannot edit them to add another account.

AWS documentation: [Share a snapshot](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modifying-snapshot-permissions.html), [Encryption and snapshot copying](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-copy-snapshot.html)

</Quiz>

## Domain 2 · Design Resilient (Highly Available) Architectures (Q21-37)

<Quiz
  qnum={21}
  total={65}
  question="A news website uses an ALB to spread traffic evenly across the EC2 instances of an Auto Scaling group. Each instance keeps a cache of popular articles in memory. When major news breaks, the group scales at the right time and by the right number, and the new instances pass their health checks quickly. For about the next 3 minutes, however, their CPU is saturated and many readers run into timeouts before performance returns to normal. A load test shows that an instance whose cache is not yet filled can handle only 20% of the usual number of requests. The team does not want to change the application. Which setting solves this problem best?"
  options={[
    'Set the default instance warmup of the Auto Scaling group to 180 seconds',
    'Set the slow start duration of the target group to 180 seconds',
    'Set the health check grace period of the Auto Scaling group to 180 seconds',
    'Set the deregistration delay of the target group to 180 seconds',
  ]}
  answer={1}>

**Correct: B**

As soon as a target passes its health checks, an ALB by default sends it the same share of requests as every other target, which overloads an instance whose cache is still empty. **Slow start** on the target group **gradually increases** the requests sent to a new target over the configured period, and 180 seconds covers the 3 minutes that the cache needs to fill.

- **Default instance warmup**: It decides when the metrics of new instances count toward scaling, which makes scaling more accurate. It does not change how many requests the ALB sends to them.
- **Health check grace period**: It keeps instances that are still starting from being judged unhealthy and replaced too early. These instances pass their checks quickly, and the problem is that they receive too many requests right afterward.
- **Deregistration delay**: It lets an instance that is being removed finish its open requests and has nothing to do with instances that have just been added.

AWS documentation: [Edit target group attributes for your Application Load Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html), [Set the default instance warmup for an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-default-instance-warmup.html)

</Quiz>

<Quiz
  qnum={22}
  total={65}
  question="In the VPC of an insurance company, route tables send all outbound traffic to a single EC2 instance, where a third-party firewall inspects it. Last month this instance failed, and outbound connectivity was down for two hours. The company must keep this firewall product and its existing rules. It wants several firewalls to share the traffic in normal operation, and a failed one to be skipped automatically. The firewalls must still see the original source and destination IP addresses of each packet. Which approach fits best?"
  options={[
    'Put several firewalls behind a Gateway Load Balancer, and point the route to its endpoint',
    'Have AWS Network Firewall inspect the traffic instead, and point the route to its firewall endpoint',
    'Keep a second firewall on standby, and have a Lambda function change the route on failure',
    'Put several firewalls behind a Network Load Balancer, and point the route to its network interface',
  ]}
  answer={0}>

**Correct: A**

A **Gateway Load Balancer** works at layer 3. The route table sends traffic to its endpoint, and it passes the original packets to the firewalls in GENEVE encapsulation, so the source and destination IP addresses do not change. It runs **health checks** on every firewall and has the same firewall handle both directions of a connection.

- **AWS Network Firewall**: It scales and recovers automatically, but it is AWS's own firewall service and cannot run the third-party firewall that the company must keep.
- **Standby firewall**: It shortens the outage, but only one firewall handles traffic in normal operation instead of several sharing it.
- **Network Load Balancer**: It accepts only connections sent to its own address and changes the destination to one of its targets, so the firewalls would not see the original destination IP address.

AWS documentation: [What is a Gateway Load Balancer?](https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html)

</Quiz>

<Quiz
  qnum={23}
  total={65}
  question="The warehouse system and the delivery system of a logistics company exchange messages through ActiveMQ over the AMQP protocol. The message broker runs on a single EC2 instance, and both systems stop when it fails. The developer of the delivery system has gone out of business, so only the connection addresses (several can be entered) and the credentials in its configuration file can be changed. The company wants to move to a managed service and requires that messages can still be sent and received when one Availability Zone fails. Which solution meets these requirements?"
  options={[
    'Create an Amazon MSK cluster across three Availability Zones, and switch both systems to Kafka clients',
    'Create an Amazon SQS standard queue, and switch both systems to the AWS SDK for messaging',
    'Create an Amazon MQ for ActiveMQ broker with an active/standby deployment',
    'Create an Amazon MQ for ActiveMQ broker with a single-instance deployment',
  ]}
  answer={2}>

**Correct: C**

**Amazon MQ** is a managed message broker service that supports the protocols ActiveMQ already uses, such as AMQP, so the delivery system can connect once its connection settings are changed. An **active/standby deployment** has one broker in each of two Availability Zones with shared storage. If the active broker fails, the standby takes over, which is why both addresses go into the configuration file.

- **Amazon MSK**: The cluster withstands the failure of one Availability Zone, but the Kafka protocol differs from AMQP, and the delivery system's code cannot be rewritten.
- **Amazon SQS**: It withstands the failure of one Availability Zone, but messages are sent and received through AWS APIs, and the delivery system's code cannot be rewritten.
- **Single-instance deployment**: The protocol is compatible, but the broker exists in only one Availability Zone, so messages cannot be sent or received when that zone fails.

AWS documentation: [Amazon MQ and RabbitMQ](https://docs.aws.amazon.com/lambda/latest/dg/with-mq.html)

</Quiz>

<Quiz
  qnum={24}
  total={65}
  question="A travel agency uses a Lambda function to call the booking API of an airline, and each invocation sends only one request at a time. The function has two triggers: website orders first go to an SQS queue and are read through an event source mapping, while orders from call center agents invoke the function directly through API Gateway. The airline allows the agency no more than 20 requests in progress at the same time and otherwise blocks it for an hour. When the limit is reached, orders in the queue can be processed later, and agents can try again. Which approach fits best?"
  options={[
    'Set the maximum concurrency of the event source mapping to 20',
    'Set the reserved concurrency of the function to 20',
    'Set the batch size of the event source mapping to 20',
    'Set the provisioned concurrency of the function to 20',
  ]}
  answer={1}>

**Correct: B**

The limit has to cover every trigger, so it belongs on the function itself. **Reserved concurrency** sets capacity aside for a function and is also the **upper limit on its simultaneous executions**. With a value of 20, anything above that is throttled, whether it comes from the queue or from API Gateway. Throttled messages stay in the queue and are retried later.

- **Maximum concurrency of the event source mapping**: It limits only executions triggered by the queue. Calls from agents through API Gateway are not counted, so the total could still exceed 20.
- **Batch size**: It decides how many messages one invocation receives at most, not how many invocations run at the same time.
- **Provisioned concurrency**: It keeps 20 execution environments ready to reduce cold starts. When more requests arrive, the function still adds environments, so it is not a limit.

AWS documentation: [Configuring reserved concurrency for a function](https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html), [Using Lambda with Amazon SQS](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html)

</Quiz>

<Quiz
  qnum={25}
  total={65}
  question="An online medical consultation platform runs an environment in each of eu-central-1, ap-northeast-1, and us-east-1, each behind an ALB. Route 53 uses alias records with geolocation routing to send users in Europe and Asia to the Region in their own area, and a default record that points to us-east-1 handles everyone else. When the environment in Asia fails, us-east-1 must take over automatically. By law, requests from users in Europe may be processed only in Europe, and an outage is preferred if that environment fails. How should Evaluate Target Health be set on the Europe record and the Asia record?"
  options={[
    'Enabled for Europe, enabled for Asia',
    'Enabled for Europe, disabled for Asia',
    'Disabled for Europe, enabled for Asia',
    'Disabled for Europe, disabled for Asia',
  ]}
  answer={2}>

**Correct: C**

When a geolocation record is considered unhealthy, Route 53 falls back to the record for the **larger geographic area** and finally to the **default record**. Asia needs this behavior, so the setting is enabled there. Traffic from Europe must not leave Europe, so the setting is disabled, and Route 53 keeps answering with the ALB in Europe, which means an outage if that environment fails.

- **Enabled for both**: If eu-central-1 fails, Route 53 skips the Europe record and uses the default record to send users in Europe to us-east-1, which breaks the rule that their requests stay in Europe.
- **Enabled for Europe only**: Both settings are the opposite of what is needed. After a failure, users in Europe would be sent to us-east-1, while users in Asia would still be directed to the failed environment.
- **Disabled for both**: Users in Europe stay in Europe, but if ap-northeast-1 fails, users in Asia are still directed to the failed environment instead of us-east-1.

AWS documentation: [Geolocation routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geo.html), [What happens when you omit health checks?](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-complex-configs.html)

</Quiz>

<Quiz
  qnum={26}
  total={65}
  question="A pharmacy chain runs an RDS for PostgreSQL database of about 200 GB in ap-northeast-1, with Multi-AZ and automated backups already enabled. A new rule requires backups to be kept in another Region as well, and it must be possible to restore the data of any day in the past 90 days. If the whole Region fails, losing one day of data and recovering within two days are both acceptable. The company wants the added cost in normal operation to be as low as possible. Which approach fits best?"
  options={[
    'Copy one snapshot to another Region every day',
    'Change the deployment to a Multi-AZ DB cluster',
    'Create a cross-Region read replica in another Region',
    'Replicate the automated backups to another Region',
  ]}
  answer={0}>

**Correct: A**

The **retention period** decides this question. Automated backups are kept for at most **35 days**, whereas a snapshot copied to another Region is a manual snapshot that stays until it is deleted. Copying one every day and deleting it after 90 days makes every day in that period recoverable, and AWS Backup can handle both the schedule and the deletion.

- **Multi-AZ DB cluster**: It provides redundancy across three Availability Zones in the same Region and leaves no backup in another Region.
- **Cross-Region read replica**: It holds only the latest data and cannot return to an earlier day, and the company would also pay for a database that runs all the time.
- **Replicated automated backups**: They allow point-in-time recovery and lose less data, but automated backups are kept for at most 35 days, which does not cover 90 days.

AWS documentation: [Copying a DB snapshot](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CopySnapshot.html), [Replicating automated backups to another AWS Region](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html)

</Quiz>

<Quiz
  qnum={27}
  total={65}
  question="The internal typesetting system of a publisher uses an Aurora PostgreSQL cluster that currently has only one instance, the writer. Management wants a plan for the failure of an Availability Zone: committed data must not be lost, the system may be down for half a day while the staff on duty deal with it, and the cost in normal operation must not increase. Which approach fits best?"
  options={[
    'Add a reader instance in another Availability Zone, as a target for automatic failover',
    'Create an Aurora global database, and add a cluster in another Region',
    'Keep one instance, and create one in another Availability Zone after a failure',
    'Take a cluster snapshot every hour, and restore the latest one after a failure',
  ]}
  answer={2}>

**Correct: C**

Aurora keeps data in a **cluster volume** that is separate from the instances, with six copies across **three Availability Zones**. Even with a single instance, the failure of one Availability Zone does not lose committed data. Only the compute capacity is gone, and an instance added in another Availability Zone attaches to the same data. Because half a day of downtime is acceptable, there is no need to pay for a spare instance all the time.

- **Additional reader instance**: Recovery is automatic and usually takes less than a minute, which suits systems that cannot stop, but the company would pay for a second instance all the time.
- **Aurora global database**: It protects against the failure of a whole Region, and the cluster in the other Region costs money all the time.
- **Hourly snapshots**: A restore returns only to the time of the snapshot, so nearly an hour of committed data could be lost.

AWS documentation: [High availability for Amazon Aurora](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html), [Amazon Aurora storage](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html)

</Quiz>

<Quiz
  qnum={28}
  total={65}
  question="The imaging system of a local hospital runs in its own data center and uses a 15 TB disk array over iSCSI. Its program cannot be changed. The array is due to be replaced, and the hospital sets two requirements: when the external network is down, doctors must still be able to open images from any year at local network speed, and if the data center is flooded, it must be possible to attach the volumes to EC2 in AWS from the backup of the previous day. The hospital has decided to deploy AWS Storage Gateway in its data center. Which type should it use?"
  options={[
    'S3 File Gateway with NFS file shares',
    'Volume Gateway with stored volumes',
    'Tape Gateway with a virtual tape library',
    'Volume Gateway with cached volumes',
  ]}
  answer={1}>

**Correct: B**

Both kinds of Volume Gateway volumes offer iSCSI. The difference is **where the complete data set is kept**. **Stored volumes** keep all data in the data center, so every image can be read locally, even when the network is down. The data is backed up asynchronously to AWS as EBS snapshots, which can be restored to EBS volumes and attached to EC2 after a disaster.

- **S3 File Gateway**: It offers NFS and SMB file shares, but this system uses iSCSI volumes, and its program cannot be changed.
- **Tape Gateway**: It emulates a tape library that backup software writes to and archives. It cannot serve as the disk that the imaging system reads and writes every day.
- **Cached volumes**: The complete data set is kept in AWS, and the data center holds only recently used data, so images that are not in the local cache could not be opened during a network outage.

AWS documentation: [How Storage Gateway works (architecture)](https://docs.aws.amazon.com/storagegateway/latest/userguide/StorageGatewayConcepts.html), [Backing up your volumes](https://docs.aws.amazon.com/storagegateway/latest/userguide/backing-up-volumes.html)

</Quiz>

<Quiz
  qnum={29}
  total={65}
  question="A securities firm uses a pilot light strategy for disaster recovery, and its standby Region normally runs only a database replica. In the latest drill, the Auto Scaling group in the standby Region stopped after launching 8 application servers, and its activity log shows InsufficientInstanceCapacity. The group specifies only m7i.2xlarge and a single subnet. Production needs 60 instances at peak. The firm wants to be able to scale to this number within 30 minutes next time, and its costs in normal operation must not increase. What should the firm do?"
  options={[
    'Add more Availability Zones and similar instance types to the standby Region\'s group',
    'Request a higher vCPU quota for On-Demand Instances in the production Region',
    'Create On-Demand Capacity Reservations for the application servers in the standby Region',
    'Request a higher vCPU quota for On-Demand Instances in the standby Region',
  ]}
  answer={0}>

**Correct: A**

`InsufficientInstanceCapacity` means that AWS temporarily does not have enough of this instance type in this Availability Zone, not that the account has used up a quota. A subnet belongs to a single Availability Zone, so the group needs subnets in **more Availability Zones** and **several similar instance types**. It can then use another combination when one runs short, and nothing is charged while no instances run. This lowers the risk considerably but does not guarantee capacity; a guarantee requires paying for a reservation.

- **Quota in the production Region**: Quotas are counted separately for each Region, and what is missing here is capacity in the standby Region, not a quota.
- **On-Demand Capacity Reservations**: They guarantee capacity, but reserved capacity is billed at On-Demand rates even while it is unused, so costs in normal operation would rise.
- **Quota in the standby Region**: If the quota were the problem, the error would be VcpuLimitExceeded. Here AWS lacks capacity in that Availability Zone, and a higher quota would not start more instances.

AWS documentation: [Auto Scaling groups with multiple instance types and purchase options](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html)

</Quiz>

<Quiz
  qnum={30}
  total={65}
  question="The data center of a food factory connects to its production management system on AWS through a Site-to-Site VPN connection. It has a single router, which is configured with the address of only one AWS endpoint. In the past six months the connection was down three times for about 20 minutes each, always while AWS was maintaining its VPN endpoint. The router and the internet line have never failed. The company has no budget for new equipment or lines this year, but it wants to avoid outages during future maintenance. What should it do?"
  options={[
    'Move the VPN connection to a transit gateway, and turn on ECMP',
    'Buy a second router, and create another VPN connection for it',
    'Order a Direct Connect line, and keep the VPN connection as a backup',
    'Configure the second tunnel of the VPN connection on the router',
  ]}
  answer={3}>

**Correct: D**

Every Site-to-Site VPN connection has **two tunnels**, each with its own endpoint on the AWS side, and maintenance normally affects only one of them at a time. If the router has only one tunnel configured, the connection drops whenever that one is maintained. With the **second tunnel** configured as well, traffic can move to the other tunnel, without new equipment or lines.

- **Transit gateway with ECMP**: ECMP uses several tunnels at once for more bandwidth. The router would still have only one tunnel configured, so maintenance would still interrupt the connection.
- **Second router**: It also protects against a router failure and is the more complete setup, but the router did not cause these outages, and there is no budget for new equipment.
- **Direct Connect line**: Traffic could continue over the new line during maintenance, but the line has to be paid for, and there is no budget for it this year.

AWS documentation: [Tunnel options for your Site-to-Site VPN connection](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html), [Your customer gateway device](https://docs.aws.amazon.com/vpn/latest/s2svpn/your-cgw.html)

</Quiz>

<Quiz
  qnum={31}
  total={65}
  question="An animation studio puts rendering jobs into an SQS queue, and EC2 instances in an Auto Scaling group process them. The number of instances follows the queue backlog. Each job takes 1 to 3 hours and has to start over if it is interrupted. Lately, whenever the queue is almost empty and the group begins to scale in, instances that are still rendering are often terminated. The team wants to prevent this while idle instances continue to be removed as usual. Which approach fits best?"
  options={[
    'Change the group\'s termination policy to terminate the oldest instances first',
    'Turn on scale-in protection for all newly launched instances in the group settings',
    'Extend the visibility timeout of the SQS queue from 30 seconds to 4 hours',
    'Have the rendering program turn on scale-in protection for its own instance during a job',
  ]}
  answer={3}>

**Correct: D**

**Instance scale-in protection** can be turned on or off for a single instance. If the rendering program turns it on when it receives a job and off when the job is finished, the group skips busy instances when it scales in and terminates only idle ones. It prevents only automatic scale-in, not replacement after a failed health check or manual termination.

- **Termination policy**: It selects instances to terminate by launch time and does not consider which ones are rendering.
- **Scale-in protection for the whole group**: Instances that are rendering are not terminated, but idle ones stay protected as well, so the group cannot scale in as usual.
- **Longer visibility timeout**: It only prevents other instances from receiving the same message, and it does not affect which instances Auto Scaling terminates.

AWS documentation: [Use instance scale-in protection](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html)

</Quiz>

<Quiz
  qnum={32}
  total={65}
  question="When a bank receives an online account application, it must run an identity check, a credit check, and a blocklist check at the same time. Each is handled by one Lambda function and takes from a few seconds to 1 minute. Only after all three are complete can the system combine the results and notify the applicant. A check that fails temporarily must be retried automatically 3 times. The team does not want to write its own code to track progress. Which approach fits best?"
  options={[
    'Send each application to an EventBridge bus, with one rule for each of the three functions',
    'Publish each application to an SNS topic, and subscribe the three functions to it',
    'Call the three functions from a Parallel state in a Step Functions workflow',
    'Put each application into an SQS queue, and have the three functions poll that queue',
  ]}
  answer={2}>

**Correct: C**

After the three tasks are started together, something has to **wait until all of them are complete** before the results are combined, so a service must remember the progress of each application. The **Parallel state** in **Step Functions** runs three branches at the same time and passes the results to the next step only after all of them finish. The number of retries for each function can also be set in the workflow.

- **EventBridge rules**: The three rules are independent of each other, and none of them waits for all three checks to finish before the results are combined.
- **SNS topic**: All three functions receive the application, but SNS does not track whether all three checks are complete, so the team would have to write code that decides when to combine the results.
- **SQS queue**: A message is normally taken by only one of the functions, so the other two checks for the same application would not run.

AWS documentation: [Parallel state](https://docs.aws.amazon.com/step-functions/latest/dg/amazon-states-language-parallel-state.html), [Error handling in Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html)

</Quiz>

<Quiz
  qnum={33}
  total={65}
  question="A hotel booking platform runs its application servers in private subnets in three Availability Zones. The three subnets share one route table and call an external payment API through a zonal NAT gateway in the first Availability Zone. When the first Availability Zone failed last week, the servers in the other two were healthy but could not call the payment API either. The team wants outbound connectivity in the remaining Availability Zones to be unaffected when any one Availability Zone fails. Which two actions should the team take? (Choose TWO)"
  options={[
    'Give each private subnet its own route table, with a default route to the NAT gateway in the same Availability Zone',
    'Create one NAT gateway in a public subnet in each of the other two Availability Zones',
    'Associate two more Elastic IP addresses with the existing NAT gateway, one for each Availability Zone',
    'Create one NAT gateway in one of the other two Availability Zones, shared by both of them',
    'Add three default routes to the existing route table, each to a NAT gateway in a different Availability Zone',
  ]}
  answer={[0, 1]}>

**Correct: A, B**

A zonal **NAT gateway** exists in a single Availability Zone, so **each Availability Zone needs its own**, and separate route tables keep outbound traffic within the same zone. When one Availability Zone fails, only that zone is affected. An alternative is a regional NAT gateway, which spans Availability Zones automatically.

- **More Elastic IP addresses**: This only raises the number of simultaneous outbound connections, and the NAT gateway itself is still only in the first Availability Zone.
- **One shared by two Availability Zones**: When the Availability Zone that contains it fails, the other one that shares it also loses outbound connectivity, so a healthy zone is still affected.
- **Three default routes**: A route table cannot contain several static routes with the same destination, and it does not choose a NAT gateway by the Availability Zone of the subnet.

AWS documentation: [NAT gateways](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html), [Regional NAT gateways for automatic multi-AZ expansion](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html)

</Quiz>

<Quiz
  qnum={34}
  total={65}
  question="An insurance company runs two microservices in a VPC, one for policies and one for claims. They share a single HTTPS URL on port 443, and requests must be sent to the right target group based on the URL path. The callers are internal systems in 30 branch offices. They connect with private IP addresses over Site-to-Site VPN and always use the domain name. The firewalls of the branch offices already allow the entire address range of the load balancer subnets. The company wants to meet these needs at the lowest cost. Which load balancing architecture fits best?"
  options={[
    'Receive connections on an internal NLB, which passes them to an ALB for path-based routing',
    'Receive connections on an internal NLB, which passes them directly to the two services',
    'Receive connections on an internal ALB, which routes them directly to the services by path',
    'Receive connections on AWS Global Accelerator, which passes them to an ALB for path-based routing',
  ]}
  answer={2}>

**Correct: C**

An **internal ALB** works at layer 7, so on its own it can route requests on the same port 443 to different target groups by URL path. Its private IP addresses can change as its nodes scale, but the branch offices connect by **domain name** and their firewalls allow the whole range of the subnets, so a changed address does not affect the connection.

- **NLB in front of an ALB**: It would work, but the company would pay for two load balancers. An NLB in front of the ALB is needed when the firewalls of the callers accept only fixed IP addresses that are registered one by one.
- **Internal NLB only**: It works at layer 4 and cannot see the URL path. The two services share one URL and port 443, so it cannot tell which of them a request is for.
- **Global Accelerator with an ALB**: Its fixed IP addresses are public, while the branch offices connect with private addresses over a VPN. It suits callers around the world that come from the internet.

AWS documentation: [Listeners for your Application Load Balancers](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html), [Target groups for your Network Load Balancers](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html)

</Quiz>

<Quiz
  qnum={35}
  total={65}
  question="A video platform puts transcoding jobs into an SQS standard queue, and a fleet of EC2 workers picks them up. Transcoding takes between 1 hour and 3 hours per video. The workers run a transcoding program that was bought from a vendor and that deletes a message only after transcoding is finished. The team can only set which queue it reads and cannot change how it handles messages. Videos are often picked up again by another worker while they are still being transcoded. The team wants to stop this rework, and if a worker crashes midway, it is enough that another worker takes over the job within 12 hours. Which approach fits best?"
  options={[
    'Set the visibility timeout to 5 minutes, and use a FIFO queue with content-based deduplication',
    'Set the visibility timeout to 4 hours, and have workers delete each message after processing',
    'Set the visibility timeout to 5 minutes, and have workers extend it periodically while processing',
    'Set the visibility timeout to 5 minutes, and have workers delete each message on receipt',
  ]}
  answer={1}>

**Correct: B**

The **visibility timeout** must be longer than the longest processing time, so that a message does not reappear while its video is still being transcoded. The program on the workers cannot be changed to extend the timeout itself, so the queue needs a value that is long enough from the start: 4 hours covers the longest transcoding time of 3 hours. After a crash, the message reappears at most 4 hours after it was received, which meets the 12-hour requirement.

- **FIFO queue with deduplication**: Deduplication handles messages that are sent to the queue twice. Once the visibility timeout expires, a message that has not been deleted can still be received again.
- **5 minutes with periodic extension**: This is a common approach when processing times vary, and it also hands over faster after a crash. But the workers would have to call `ChangeMessageVisibility` while they process, and this program cannot be changed.
- **Delete on receipt**: Rework stops, but when a worker crashes the message is no longer in the queue, so the job is lost and no worker can take over.

AWS documentation: [Amazon SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)

</Quiz>

<Quiz
  qnum={36}
  total={65}
  question="A securities firm runs its order system in the Tokyo Region. If Tokyo fails completely, data loss must not exceed 1 minute, and full processing capacity must be restored within 10 minutes. An application server takes about 25 minutes from launch until it can accept orders. In normal operation Tokyo handles all orders, and the recovery Region must cost as little as possible while meeting these requirements. How should the recovery Region be prepared?"
  options={[
    'Replicate data continuously, and launch the application servers only when a disaster occurs',
    'Replicate data continuously, and keep a scaled-down fleet of application servers running',
    'Replicate data continuously, and keep a full-size fleet of application servers running',
    'Copy backups on a schedule, and restore data and build the environment only after a disaster',
  ]}
  answer={2}>

**Correct: C**

An application server needs 25 minutes before it can accept orders, so any capacity that is launched after the disaster misses the 10-minute limit, and the full capacity must **already be running**. This approach is called **hot standby**: the recovery Region has the same size as Tokyo, takes no orders in normal operation, and can handle all traffic as soon as it takes over.

- **Servers launched on demand (pilot light)**: Data loss is acceptable, but the servers need 25 minutes before they can accept orders, which misses the 10-minute limit.
- **Scaled-down fleet (warm standby)**: It can handle part of the orders right after failover, but the remaining servers need 25 minutes before they can accept orders, so full capacity is not restored within 10 minutes. It is the cheaper choice when partial capacity is enough at first.
- **Scheduled backups (backup and restore)**: It costs the least in normal operation, but data written since the last backup is lost, and restoring data and rebuilding the environment usually takes hours.

AWS documentation: [Disaster recovery options in the cloud](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)

</Quiz>

<Quiz
  qnum={37}
  total={65}
  question="The API of a collaboration tool runs in three Regions, Tokyo, Frankfurt, and N. Virginia, each behind an ALB. Every user must be connected to the Region with the lowest network latency. Before a new API version is released, 200 internal testers will use it in production for two weeks, and during that time the requests of all other users must be handled by the old version. The testers are spread around the world and use a test build of the app, which states its own version in the User-Agent of every request. Which TWO actions together fit best? (Choose TWO)"
  options={[
    'Create geolocation records in Route 53 that point to the ALB in each Region',
    'Create weighted records in Route 53 that point to separate ALBs for each version',
    'Create a rule on the ALB in each Region that forwards to the new version by header',
    'Create latency records in Route 53 that point to the ALB in each Region',
    'Set weights for the old and new target groups on the ALB in each Region',
  ]}
  answer={[2, 3]}>

**Correct: C, D**

Route 53 **latency records** direct each user to the Region with the lowest network latency, based on latency that AWS measures. The ALB in each Region separates the versions: requests from the test build carry a recognizable User-Agent, so a rule with a **header condition** can forward only those requests to the new version, while all other requests follow the default rule to the old version.

- **Route 53 geolocation records**: They choose a destination by the user's country or continent, which is not always the Region with the lowest latency. They suit rules that tie users in a country to a specific environment.
- **Route 53 weighted records**: They answer DNS queries by proportion and cannot recognize testers, so regular users could also reach the new version.
- **ALB target group weights**: They divide requests by proportion and do not consider who sends them, so part of the regular users would also reach the new version. They suit a release that takes a fixed share of production traffic.

AWS documentation: [Latency-based routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-latency.html), [Listeners for your Application Load Balancers](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html)

</Quiz>

## Domain 3 · Design High-Performing Architectures (Q38-52)

<Quiz
  qnum={38}
  total={65}
  question="A navigation company is about to launch a route planning API that is already packaged as a container. Each request takes about 200 milliseconds, and traffic rises and falls gradually with commuting hours and never stops, even at night. At startup the program must load 40 GB of road network data into memory, and every request then queries this data. The team does not want to manage or patch servers, and wants capacity to follow traffic automatically. Which approach fits best?"
  options={[
    'Run a Lambda function that receives requests through Amazon API Gateway',
    'Run an auto scaling ECS service on Fargate behind an Application Load Balancer',
    'Run a Lambda function that mounts an Amazon EFS file system for its data',
    'Run an EC2 Auto Scaling group behind an Application Load Balancer',
  ]}
  answer={1}>

**Correct: B**

A 200-millisecond request looks like a fit for Lambda, but the deciding factor is **memory**: 40 GB of data must stay in memory, which exceeds the limit of a Lambda function. A single **AWS Fargate** task can have up to 120 GB of memory, and AWS manages and patches the underlying hosts. ECS service auto scaling adds and removes tasks as traffic changes.

- **Lambda with API Gateway**: A standard function can have at most 10,240 MB of memory, which cannot hold 40 GB of data. It would be the first choice for a small data set and intermittent traffic.
- **Lambda with EFS**: EFS can store the data, but the program must still load all of it into memory, and the function does not have enough memory.
- **EC2 Auto Scaling group**: Instances with enough memory are available and the group scales automatically, but the team remains responsible for patching the operating system and maintaining the instances.

AWS documentation: [AWS Fargate on Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html), [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)

</Quiz>

<Quiz
  qnum={39}
  total={65}
  question="Every night after observation data arrives, a weather company must run one splitting job, then about 200 analysis jobs in parallel, and then an aggregation job, which may start only after all analysis jobs succeed. All programs are packaged as container images. Each analysis job takes about 3 hours and must be retried automatically if it fails. The team does not want to manage instances or write its own code to track progress. Which approach fits best?"
  options={[
    'Orchestrate the jobs with Step Functions, and run the images as Lambda functions',
    'Submit the jobs to an AWS Batch job queue with a Fargate compute environment',
    'Distribute the jobs through an SQS queue to an ECS service on Fargate',
    'Start ECS tasks on Fargate at set times with Amazon EventBridge Scheduler',
  ]}
  answer={1}>

**Correct: B**

**AWS Batch** lets you set retry attempts and **dependencies** for jobs. The roughly 200 analysis jobs are submitted as one array job that starts after the splitting job succeeds, and the aggregation job depends on that array job, so it runs only after all of them succeed. With a **Fargate** compute environment there are no instances to manage. For a single container that only needs to run on a schedule, a scheduled ECS task is enough.

- **Step Functions with Lambda**: It can handle ordering and retries, but each analysis job takes 3 hours, which exceeds the maximum run time of a Lambda function.
- **SQS with an ECS service**: Failed jobs can be received again, but an empty queue does not prove that every job succeeded, so the team would still write code to decide when aggregation can start.
- **EventBridge Scheduler with ECS tasks**: It starts tasks by time and does not check whether the earlier jobs succeeded. If an analysis job is late or fails, the aggregation task still starts on schedule.

AWS documentation: [Job dependencies](https://docs.aws.amazon.com/batch/latest/userguide/job_dependencies.html), [Automated job retries](https://docs.aws.amazon.com/batch/latest/userguide/job_retries.html)

</Quiz>

<Quiz
  qnum={40}
  total={65}
  question="An EC2 instance keeps temporary files of a genomics analysis on the NVMe disks of its instance store. It uses an automatically assigned public IPv4 address and has no Elastic IP address. Partway through the analysis, an operator reboots the instance from within the operating system to apply a kernel update, and the connection is back two minutes later. What is the state of the temporary files and the public IP address after the reboot?"
  options={[
    'The temporary files are lost, and the public IP address changes',
    'The temporary files are lost, and the public IP address stays the same',
    'The temporary files are kept, and the public IP address changes',
    'The temporary files are kept, and the public IP address stays the same',
  ]}
  answer={3}>

**Correct: D**

During a **reboot**, the instance stays on the same physical host, so both the instance store data and the public IP address are kept. After a **stop and start**, the instance usually moves to another host: instance store data is lost, and an automatically assigned public IP address changes. Data that must last still belongs on EBS or S3, because instance store data cannot be recovered if the host or a disk fails.

- **Both change**: This is the result of stopping and starting the instance. A reboot does not move it to another host.
- **Only the files are lost**: The public IP address is right. Instance store data is lost when the instance stops, hibernates, or terminates, but a reboot keeps it.
- **Only the IP address changes**: The temporary files are right. An automatically assigned public IP address changes after a stop and start, but not after a reboot.

AWS documentation: [Amazon EC2 instance state changes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html), [Instance store volumes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html)

</Quiz>

<Quiz
  qnum={41}
  total={65}
  question="A telecom company keeps call records that are at least one year old on a single 10 TiB volume attached to an EC2 instance, and the files are large. During the monthly audit, a program reads about 2 TiB of them sequentially and must sustain 100 MiB/s for about 6 hours in a row, with no particular IOPS requirement. The program can read only volumes that are attached to the instance. The company wants the lowest storage cost that still reaches this throughput. Which type of EBS volume should it choose?"
  options={[
    'sc1',
    'gp3',
    'st1',
    'io2',
  ]}
  answer={0}>

**Correct: A**

The required throughput is modest, so **sc1** (Cold HDD) is enough. Its baseline throughput is 12 MiB/s per TiB, so 10 TiB provides 10 × 12 = 120 MiB/s. It can hold 100 MiB/s for the whole run without relying on burst, and its price per GB is the lowest of the four types.

- **gp3 (General Purpose SSD)**: Its default 125 MiB/s would be enough, but SSD storage costs more per GB, and the job does not use its IOPS or low latency.
- **st1 (Throughput Optimized HDD)**: Its baseline at 10 TiB is 400 MiB/s, far above the required 100 MiB/s, but its price per GB is higher. It is worth choosing when 10 TiB has to sustain more than 120 MiB/s.
- **io2 (Provisioned IOPS SSD)**: It can reach this, but it is designed for heavy random IOPS and low latency, at the highest price.

AWS documentation: [Amazon EBS volume types](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html)

</Quiz>

<Quiz
  qnum={42}
  total={65}
  question="An animation studio is moving its shared file server to AWS. Windows workstations open project files over SMB and keep using permissions from the company's Active Directory, while Linux rendering nodes read and write the same files over NFS, because the rendering software cannot use SMB. The team does not want to maintain two copies of the data or run its own file servers. Which service is the best fit?"
  options={[
    'Amazon FSx for Windows File Server',
    'Amazon EFS',
    'Amazon FSx for OpenZFS',
    'Amazon FSx for NetApp ONTAP',
  ]}
  answer={3}>

**Correct: D**

**FSx for NetApp ONTAP** can serve the same files over both **SMB and NFS** at the same time, and it can join an existing Active Directory. Windows and Linux clients keep their current way of accessing files, and only one copy of the data is needed.

- **FSx for Windows File Server**: It supports SMB and Active Directory but does not offer NFS, so the Linux rendering nodes cannot access the same files.
- **EFS**: It is an NFS file system for Linux, so the Windows workstations cannot connect to it over SMB.
- **FSx for OpenZFS**: It serves files over NFS and does not support SMB, so the Windows workstations cannot keep their current way of accessing files.

AWS documentation: [Supported clients for FSx for ONTAP](https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/supported-fsx-clients.html), [Managing FSx for ONTAP storage virtual machines](https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-svms.html)

</Quiz>

<Quiz
  qnum={43}
  total={65}
  question="A food delivery platform stores member points and coupons in a DynamoDB table, and its application looks them up by member ID. In the two years since launch, traffic has been almost the same every day: about 3,000 requests per second in the early morning, a slow rise to 9,000 over three hours, and a slow decline late at night, with no sudden surges. The data must be stored durably, read latency must stay in single-digit milliseconds, and requests must not be throttled at the peak. The team does not plan to change the application and wants the lowest cost. Which option best meets these requirements?"
  options={[
    'ElastiCache for Memcached as the only data store',
    'DynamoDB table in provisioned mode with auto scaling',
    'DynamoDB table in on-demand capacity mode',
    'Aurora Serverless v2 cluster with RDS Proxy',
  ]}
  answer={1}>

**Correct: B**

Traffic is the same every day and changes slowly, so the required capacity is easy to predict, which suits **provisioned capacity**: with high usage all day, the effective price per request is lower than in on-demand mode. **Auto scaling** adjusts capacity toward a target utilization and can keep up with a rise from 3,000 to 9,000 requests per second over three hours.

- **Memcached as the only store**: Read latency is even lower, but Memcached holds the data only in memory and does not persist it, so points and coupons would be lost when a node fails.
- **On-demand capacity mode**: It needs no capacity planning and can serve this traffic, but its price per request is higher, so the total is more expensive when usage is high all day. It pays off when traffic is hard to predict or often idle.
- **Aurora Serverless v2**: It is a relational database, so the application would have to be rewritten to use SQL, which the team does not plan to do. Simple key lookups also do not need relational features.

AWS documentation: [DynamoDB provisioned capacity mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html), [DynamoDB on-demand capacity mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html)

</Quiz>

<Quiz
  qnum={44}
  total={65}
  question="The claims system of an insurance group runs on RDS for PostgreSQL. It already holds 45 TiB of data and is expected to exceed 100 TiB within two years. A reporting service must read from replicas that usually lag the primary by less than 100 milliseconds. The application must stay compatible with PostgreSQL, and the team does not want to split the database itself. Which approach fits best?"
  options={[
    'Stay on RDS for PostgreSQL, and point reports at additional read replicas',
    'Migrate to Aurora PostgreSQL, and point reports at the reader endpoint',
    'Migrate to Amazon Redshift, and point reports at the same endpoint',
    'Stay on RDS for PostgreSQL, and point reports at Multi-AZ cluster standbys',
  ]}
  answer={1}>

**Correct: B**

A single RDS for PostgreSQL instance can hold at most 64 TiB, which will not be enough within two years. **Aurora PostgreSQL** storage grows automatically with the data, and its limit is above 100 TiB. The primary and its replicas also share one **cluster volume**, so replica lag is usually far below 100 milliseconds, and reports only need to use the reader endpoint.

- **RDS with read replicas**: A single instance can hold at most 64 TiB, which will not be enough within two years. Asynchronous replicas can also fall further behind under heavy writes.
- **Amazon Redshift**: It is a data warehouse for analytics and does not suit the many small transactions of a claims system.
- **RDS Multi-AZ DB cluster**: Both standbys can serve reads, but storage is still limited to 64 TiB, which will not be enough within two years.

AWS documentation: [Quotas for Amazon Aurora](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_Limits.html), [Amazon RDS DB instance storage](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html)

</Quiz>

<Quiz
  qnum={45}
  total={65}
  question="A ticketing platform opens sales for many events every day, and a Lambda function writes orders to RDS for MySQL from morning to night. As the business has grown, CPU utilization of the database has stayed above 95% all day, and writes keep getting slower. Performance monitoring shows that almost all of the CPU time goes into the SQL statements that write orders, and these statements have already been tuned. Only 20% of the connection limit is in use. Every order must be processed as it arrives, and the team cannot split the database in the near future. Which approach best solves this problem?"
  options={[
    'Upgrade the database to a larger instance class',
    'Set reserved concurrency to the connection limit',
    'Place RDS Proxy in front of the database',
    'Create several read replicas of the database',
  ]}
  answer={0}>

**Correct: A**

The bottleneck is the **CPU** that the primary database needs for writes, not the number of connections and not reads. Only the primary can process writes, the SQL has already been tuned, and the database cannot be split, so what remains is **vertical scaling**: an instance class with more vCPUs.

- **Reserved concurrency**: Only 20% of the connection limit is in use, so this setting would not reduce the current writes. A much lower value would throttle the function, and orders would no longer be processed as they arrive.
- **RDS Proxy**: It lets many executions share connections, but only 20% of the connection limit is in use, and the same SQL would still run on the CPU of the same primary. It suits a database that runs out of connections.
- **Read replicas**: A read replica cannot accept writes, so the primary would still process every order. It would suit a database overloaded by reads.

AWS documentation: [Modifying an Amazon RDS DB instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.DBInstance.Modifying.html), [DB instance classes](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html)

</Quiz>

<Quiz
  qnum={46}
  total={65}
  question="The backend of a social app assembles its home page on each request: it reads posts from DynamoDB, reads author data from Aurora, and then computes the ranking, which takes about 300 milliseconds. The same popular page is read hundreds of thousands of times per minute, and content that is one minute old is acceptable. The team wants most requests to receive the assembled result in about 1 millisecond, with less load on both databases. Which approach fits best?"
  options={[
    'Write the assembled result back to DynamoDB with a TTL of 60 seconds',
    'Store the assembled result in ElastiCache for Valkey with a 60-second expiry',
    'Create a DAX cluster in front of DynamoDB with a 60-second item expiry',
    'Add Aurora read replicas, and switch DynamoDB to on-demand capacity mode',
  ]}
  answer={1}>

**Correct: B**

Most of the time goes into **querying two databases and ranking the results**, so the final result is what should be cached. **ElastiCache** can store data from any source: the backend checks the cache first, and assembles and stores the result only on a miss. A 60-second expiry matches the acceptable age of one minute.

- **DynamoDB with TTL**: A read from DynamoDB takes several milliseconds, and TTL deletion runs in the background, so expired results do not disappear on time.
- **DAX**: It caches only DynamoDB reads, so the Aurora query and the ranking would still run for every request.
- **More database capacity**: Both databases could serve more requests, but each request would still query and compute again, so the 300 milliseconds would not shrink.

AWS documentation: [Caching strategies for ElastiCache](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html), [Evaluating the suitability of DAX](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/evaluate-dax-suitability.html)

</Quiz>

<Quiz
  qnum={47}
  total={65}
  question="A mobile game keeps the leaderboard that players around the world share in one sorted set in ElastiCache for Valkey. The cluster has a single shard with one primary node and two replicas: scores are written to the primary node, and the two replicas answer leaderboard queries. As the number of players has grown, CPU utilization on both replicas stays above 90%, while the primary node is at only 15% and only 10% of the memory is in use. All three nodes already use the largest node type, and all game servers are in the same Region. Which approach best removes the bottleneck?"
  options={[
    'Keep the single shard, and increase the number of replicas',
    'Switch to Memcached, and increase the number of nodes',
    'Enable cluster mode, and split the data across several shards',
    'Create a global datastore, and increase the number of secondary clusters',
  ]}
  answer={0}>

**Correct: A**

The bottleneck is **reads**: the two replicas that answer the queries are fully loaded, while the primary node has room to spare. A shard can have up to 5 **replicas**, so growing from 2 to 5 spreads the queries for the same leaderboard across more nodes.

- **Memcached**: It has no sorted sets, so the application would have to maintain the leaderboard itself. A single key is also stored on only one node, so queries would still go there.
- **Cluster mode with more shards**: The whole leaderboard is a single key, which is stored in only one shard, so queries would still go to the nodes of that shard. It suits write load on data that is spread over many different keys.
- **Global datastore**: Secondary clusters are in other Regions, but all game servers are in the same Region, so queries across Regions would add latency. It suits game servers that run in several Regions.

AWS documentation: [Scaling self-designed clusters](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Scaling.html)

</Quiz>

<Quiz
  qnum={48}
  total={65}
  question="An online course platform stores its videos in an S3 bucket in N. Virginia, and its students are spread across more than 40 countries. A few popular courses account for most of the views. Students far away often complain that videos load slowly, and the number of requests to S3 keeps growing. The team wants to improve loading speed and reduce the requests that reach S3, without maintaining several copies of the data. Which approach fits best?"
  options={[
    'Create a CloudFront distribution in front of the S3 bucket',
    'Enable the S3 Transfer Acceleration endpoint for downloads',
    'Create a Global Accelerator in front of an ALB that serves the S3 files',
    'Use an S3 Multi-Region Access Point with replicated buckets',
  ]}
  answer={0}>

**Correct: A**

A few videos are watched again and again, which is best solved with **caching**. **CloudFront** caches videos at locations close to the students and serves repeated views from there, so videos load faster and fewer requests reach S3.

- **S3 Transfer Acceleration**: It shortens long-distance transfers but does not cache content, so every view still sends requests to S3.
- **Global Accelerator**: Connections enter the AWS backbone sooner, but content is not cached, so every view still goes back to the source.
- **Replication to several Regions**: Students would read from a closer bucket, but the team would maintain several copies, and every view would still be an S3 request.

AWS documentation: [What is Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)

</Quiz>

<Quiz
  qnum={49}
  total={65}
  question="All 200 artists of an animation company work in the same office building, and the company wants to move their drawing workstations to EC2. The round-trip latency for the screen must be below 10 milliseconds, but the nearest Region measures about 28 milliseconds from the office, mainly because of the distance between the two places. The contracts with the film studios also state that, until a film is released, source material and image files must not be stored anywhere outside the building. The company has its own server room and staff in the building, and the office uses an ordinary wired network. Which approach fits best?"
  options={[
    'Create a subnet in a nearby Wavelength Zone and start the workstations there',
    'Install an AWS Outposts rack in the office and start the workstations there',
    'Start the workstations in the nearest Region and add Global Accelerator',
    'Create a subnet in a nearby Local Zone and start the workstations there',
  ]}
  answer={1}>

**Correct: B**

The files may be stored only inside the building, so both compute and storage have to run **on premises**. **AWS Outposts** places a rack from AWS in the server room of the company, and the EC2 instances and the EBS volumes they use run inside the building. Only the internal network lies between the workstations and the artists, so latency also meets the requirement.

- **Wavelength Zone**: It sits inside the 5G network of a telecom carrier, so the files would leave the building. It serves devices that connect over the mobile network, while the office uses a wired network.
- **Global Accelerator**: It brings traffic onto the AWS backbone close to the user, but the workstations and files would still be in a distant Region. That does not remove latency caused by distance, and it breaks the contracts.
- **Local Zone**: Latency could meet the requirement, but it is located at a site that AWS manages, so the files would be stored outside the building, which breaks the contracts. Without the limit on storage location, it would be the simpler choice.

AWS documentation: [How AWS Outposts racks work](https://docs.aws.amazon.com/outposts/latest/userguide/how-racks-work.html), [How Local Zones work](https://docs.aws.amazon.com/local-zones/latest/ug/how-local-zones-work.html)

</Quiz>

<Quiz
  qnum={50}
  total={65}
  question="A car manufacturer receives sensor data from test vehicles through a Kinesis data stream with 8 shards and uses the fleet code as the partition key. The current road test has only 3 vehicles, all in the same fleet. Each vehicle sends about 1.6 MB per second, in records of about 10 KB each, and writes are constantly throttled. Downstream programs process every record independently, and the order in which records are read does not affect the result. The cost of the stream is part of a fixed budget, so the stream must stay in provisioned mode. Which approach fits best?"
  options={[
    'Use a random value as the partition key, and keep the number of shards',
    'Keep the fleet code as the partition key, and increase the stream to 16 shards',
    'Use the vehicle number as the partition key, and keep the number of shards',
    'Keep the fleet code as the partition key, and switch to on-demand mode',
  ]}
  answer={0}>

**Correct: A**

Each shard accepts at most 1 MB of writes per second, and records with the same partition key go to the same shard. One vehicle alone sends 1.6 MB per second, so even its data has to be split with a **random partition key**: the 3 vehicles send 3 × 1.6 = 4.8 MB/s in total, which is only 0.6 MB/s for each of the 8 shards. The price is that the data of one vehicle is no longer in order, which these downstream programs do not need.

- **16 shards**: Total capacity was already sufficient. The 3 vehicles belong to the same fleet, so all data would still go to one shard, and the other shards would stay unused.
- **Vehicle number**: The data of each vehicle would still go to one shard, and 1.6 MB/s exceeds its limit of 1 MB per second. It suits many vehicles with little traffic each when the data of one vehicle must stay in order.
- **On-demand mode**: The stream must stay in provisioned mode. By default, an on-demand stream also uses the partition key to choose the shard, so the data of one fleet would still be concentrated.

AWS documentation: [Kinesis Data Streams key concepts](https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html), [Kinesis Data Streams quotas and limits](https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html)

</Quiz>

<Quiz
  qnum={51}
  total={65}
  question="An online bookstore keeps data about two million books in Aurora MySQL. Readers search by typing fragments of a title, an author name, or a description. Search terms are rarely repeated and often contain typos. The bookstore wants searches to find matches despite typos and to sort them by relevance. The program currently compares text with LIKE, and every search takes more than 5 seconds, even at off-peak times when the database has almost no other load. Search time has to drop below 1 second. Which approach meets these requirements best?"
  options={[
    'Cache search results in ElastiCache for Valkey and search the cache first',
    'Add two Aurora Replicas to the cluster and search the replicas',
    'Sync the book data to OpenSearch Service and send searches to its index',
    'Migrate the book data to DynamoDB and search a GSI on the title',
  ]}
  answer={2}>

**Correct: C**

**OpenSearch Service** breaks text into terms and builds an **inverted index** in advance. A search looks up the index instead of comparing the text of every record, so responses stay fast even with two million books. It also supports fuzzy matching, which tolerates typos, and sorts results by a relevance score. Aurora continues to hold the original book data.

- **Cached search results**: Search terms are rarely repeated, so most searches would miss the cache and still wait for the database to compare every record.
- **Aurora Replicas**: Replicas can share queries that run at the same time, but a single LIKE search already takes more than 5 seconds without other load. Running it on a replica would not make it faster or find terms with typos.
- **DynamoDB GSI**: An index on the title finds only items with exactly the same title. It cannot match fragments or typos, and it cannot sort by relevance.

AWS documentation: [What is Amazon OpenSearch Service](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html)

</Quiz>

<Quiz
  qnum={52}
  total={65}
  question="The analysis cluster of a genomics lab is in the same Region as its S3 bucket. Before each job starts, an object of about 600 GB has to be downloaded to the local NVMe disks of an instance, and each object is used only once. The download program reads different sections of the object over 64 connections at the same time. During a download, network traffic stays at the instance limit of 25 Gbps, and the download takes about 3.2 minutes, while only a third of the CPU and of the NVMe write capacity is in use. The lab wants the download to take less than 2 minutes. Which approach fits best?"
  options={[
    'Move to an instance with 50 Gbps of network bandwidth and keep the download program',
    'Split the object into byte ranges and download them over several connections at once',
    'Enable S3 Transfer Acceleration for the bucket and download from the accelerated endpoint',
    'Create a CloudFront distribution in front of the bucket and download from its domain name',
  ]}
  answer={0}>

**Correct: A**

The bottleneck is the **network bandwidth** of the instance: traffic already fills the 25 Gbps, and 600 GB × 8 ÷ 25 Gbps = 192 seconds, which is exactly 3.2 minutes. On an instance with 50 Gbps, the same program needs about 96 seconds. The CPU and the disks still have room, so they do not become the next bottleneck.

- **Byte ranges over several connections**: The program already does this, and its 64 connections together fill the 25 Gbps, so more connections would not make it faster. It helps when a single connection leaves most of the bandwidth unused.
- **S3 Transfer Acceleration**: It shortens the path from distant clients to the AWS network. Here the cluster and the bucket are in the same Region, and the bandwidth limit of the instance would not change.
- **CloudFront**: It speeds up repeated downloads through cache hits, but each object is used only once, and the bandwidth limit of the instance would not change.

AWS documentation: [Amazon EC2 instance network bandwidth](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html), [Best practices for optimizing S3 performance](https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html)

</Quiz>

## Domain 4 · Design Cost-Optimized Architectures (Q53-65)

<Quiz
  qnum={53}
  total={65}
  question="An accounting software company runs 60 m7i.2xlarge instances all year in one specific Availability Zone at On-Demand prices, and neither the instance type nor the number will change over the next year. After a maintenance shutdown last month, some of the instances failed to start again with an InsufficientInstanceCapacity error, although the vCPU quota of the account still had room. The company must be certain that all 60 instances can start again in this Availability Zone after every future maintenance shutdown, at the lowest cost for the whole year. Which approach fits best?"
  options={[
    'Create On-Demand Capacity Reservations in that Availability Zone for 60 instances',
    'Buy a one-year Compute Savings Plan that covers the usage of 60 instances',
    'Buy one-year Reserved Instances scoped to that Availability Zone for 60 instances',
    'Request a higher vCPU quota for the account that covers all 60 instances',
  ]}
  answer={2}>

**Correct: C**

**Zonal Reserved Instances** provide two things at once: capacity that is reserved for a specific instance type in that Availability Zone, and the discount of a one-year commitment. The 60 instances run all year, and their type and number do not change, so the commitment is not wasted, and reserved capacity is there after every maintenance shutdown.

- **On-Demand Capacity Reservations**: They guarantee the capacity, but they are billed at the On-Demand price without a discount. They suit a need of only a few weeks without a long-term commitment.
- **Compute Savings Plan**: It provides a discount but reserves no capacity, so the error of last month could happen again after a shutdown.
- **Higher vCPU quota**: A quota is the maximum that the account may use, and it still had room last month. The error occurred when the Availability Zone did not have enough capacity at that time.

AWS documentation: [Reserved Instances for Amazon EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-reserved-instances.html), [On-Demand Capacity Reservations](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html)

</Quiz>

<Quiz
  qnum={54}
  total={65}
  question="Every month a research team runs one large Spark analysis on Amazon EMR. Input and results are read from and written to S3 directly, and the cluster is shut down when the job ends. The job takes about 5 hours and may finish on any day of the month. If the cluster terminates partway through, the team can simply start a new cluster and run the job again from the beginning. The team wants the lowest compute cost. Which purchasing option should each type of node use?"
  options={[
    'On-Demand for the primary and core nodes, and Spot for the task nodes',
    'Reserved Instances for the primary and core nodes, and Spot for the task nodes',
    'On-Demand for the primary node, the core nodes, and the task nodes',
    'Spot for the primary node, the core nodes, and the task nodes',
  ]}
  answer={3}>

**Correct: D**

**Spot** is the cheapest option, and the trade-off is that nodes can be reclaimed at any time. The input and results of this cluster are in S3, so no data is lost if it terminates, and the job can be run again without time pressure. Even the primary and core nodes can therefore use Spot. On-Demand primary and core nodes are needed only when HDFS holds data that must be kept, or when the job has to finish on time.

- **On-Demand primary and core nodes**: This is a common setup that protects HDFS data and long-running clusters. Here the data is in S3 and the job can be run again, so the On-Demand part is an unnecessary expense.
- **Reserved primary and core nodes**: The cluster runs for only about 5 hours a month, but Reserved Instances are billed for the whole year.
- **On-Demand for all nodes**: The job would finish reliably, but interruptions and reruns are acceptable here, and On-Demand for all nodes gives up the Spot discount.

AWS documentation: [EMR instance fleets: On-Demand and Spot capacity by node type](https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-instance-fleet.html), [Amazon EC2 Spot Instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html)

</Quiz>

<Quiz
  qnum={55}
  total={65}
  question="Every week a film company uploads about 20 master files of about 50 GB each to S3. The upload program uses multipart upload. It often gives up when the network connection drops, and it uploads the whole file again the next day. Versioning has never been enabled on the bucket. The listed objects add up to 40 TB, but the bill shows 62 TB of storage, and the gap grows every month. Editing jobs read the master files every day, and all of them must be kept. The company wants to lower its storage cost. Which approach fits best?"
  options={[
    'Add a lifecycle rule that moves objects to S3 Standard-IA after 30 days',
    'Add a lifecycle rule that aborts incomplete multipart uploads after 7 days',
    'Add a lifecycle rule that moves objects to S3 Intelligent-Tiering',
    'Add a lifecycle rule that deletes noncurrent versions after 7 days',
  ]}
  answer={1}>

**Correct: B**

Until a multipart upload is completed, the parts already sent stay in the bucket and are billed, but they do not appear in the object list. That is the gap between 62 TB and 40 TB. The lifecycle action **AbortIncompleteMultipartUpload** automatically stops uploads that remain incomplete for too long and deletes their parts.

- **Move to Standard-IA**: The master files are read every day, which would keep adding retrieval fees. The incomplete parts would not be removed either, so the gap would keep growing.
- **Move to Intelligent-Tiering**: The master files are read every day, so they would stay in the frequent access tier and cost no less. The incomplete parts would remain and still be billed.
- **Delete noncurrent versions**: Versioning has never been enabled on the bucket, so there are no noncurrent versions to delete.

AWS documentation: [Multipart upload overview](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html), [S3 Lifecycle configuration examples](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-configuration-examples.html)

</Quiz>

<Quiz
  qnum={56}
  total={65}
  question="A medical imaging platform stores two kinds of files in S3. Each file is tens of megabytes in size and must be displayed immediately when it is opened. Viewing images are computed from the original scans and deleted after 30 days. They are opened occasionally during that time and can be computed again within half a day if they are lost. The original scans cannot be recovered if they are lost, must be kept for 10 years, and are opened less than once a year per file on average. Which combination has the lowest storage cost?"
  options={[
    'One Zone-IA for the viewing images, and Glacier Deep Archive for the original scans',
    'One Zone-IA for the viewing images, and Glacier Instant Retrieval for the original scans',
    'Standard-IA for the viewing images, and Glacier Instant Retrieval for the original scans',
    'Standard-IA for the viewing images, and Glacier Deep Archive for the original scans',
  ]}
  answer={1}>

**Correct: B**

Viewing images can be computed again, so there is no need to pay for storage across several Availability Zones. **One Zone-IA** has a lower price, and its minimum storage duration of 30 days matches exactly. The original scans are opened less than once a year but must be displayed immediately. **Glacier Instant Retrieval** returns them within milliseconds, at a storage price far below that of Standard-IA.

- **Deep Archive for the scans**: The storage price is even lower, but a retrieval takes hours, so the original scans could not be displayed immediately.
- **Standard-IA for the viewing images**: Both kinds of files could be displayed immediately, but lost viewing images can be computed again, so the higher price for storage in several Availability Zones is unnecessary.
- **Standard-IA and Deep Archive**: The viewing images would cost more than necessary, and the original scans would take hours to retrieve.

AWS documentation: [Comparing S3 storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)

</Quiz>

<Quiz
  qnum={57}
  total={65}
  question="A meteorological institute stores 300 TB of observation data in S3, and 40 partner organizations in other countries download it for analysis. Each partner has its own AWS account and reads the bucket directly with its own IAM role. Downloads grow every year. The institute pays all charges for requests and data transfer, and they now exceed the storage charges. From now on, the budget of the institute covers only storage, while each partner has its own budget for downloads. Which approach fits best?"
  options={[
    'Give the partners presigned URLs for the objects they download',
    'Replicate the objects to buckets in the partners\' own accounts',
    'Put a CloudFront distribution in front of the bucket for downloads',
    'Enable Requester Pays on the bucket that the partners read',
  ]}
  answer={3}>

**Correct: D**

After **Requester Pays** is enabled on a bucket, the charges for requests and data transfer go to the AWS account that sends the request, and the owner pays only for storage. The partners read with their own IAM roles, so S3 can tell which account to charge. They only have to add the `x-amz-request-payer` header to their requests to show that they agree to pay.

- **Presigned URLs**: Downloads through presigned URLs use the identity of the institute, so the charges would still go to the institute.
- **Replication to partner buckets**: The owner of the source bucket pays for replication requests and transfer between Regions, so the institute would still carry these costs.
- **CloudFront**: Caching may lower the price, but the institute owns the distribution and would still pay its transfer and request charges.

AWS documentation: [Using Requester Pays buckets](https://docs.aws.amazon.com/AmazonS3/latest/userguide/RequesterPaysBuckets.html)

</Quiz>

<Quiz
  qnum={58}
  total={65}
  question="Several hundred hosts in private subnets across three Availability Zones write about 30 TB of events per month through NAT gateways to Kinesis Data Streams in the same Region. The hosts have almost no other outbound traffic, and the largest network expense on the bill is the data processing charge of the NAT gateways. The team wants to reduce this charge and does not want to maintain any hosts that forward traffic. Which approach fits best?"
  options={[
    'Create an interface endpoint for Kinesis Data Streams',
    'Create a gateway endpoint for Kinesis Data Streams',
    'Keep one NAT gateway for all three Availability Zones',
    'Replace each of the NAT gateways with a NAT instance',
  ]}
  answer={0}>

**Correct: A**

The data processing charge of a NAT gateway depends on the amount of data that passes through it, so the traffic has to take another path. Kinesis Data Streams supports **interface endpoints**. They are also charged per GB, but at less than a quarter of the NAT gateway price, and for 30 TB the savings far exceed the hourly charge of the endpoint in three Availability Zones.

- **Gateway endpoint**: It has no charge, but it supports only S3 and DynamoDB and cannot be used for Kinesis Data Streams.
- **One shared NAT gateway**: It would lower the hourly charges, but all 30 TB would still pass through a NAT gateway. The data processing charge stays the same, and transfer charges between Availability Zones would be added.
- **NAT instances**: They have no processing charge per GB, but the team would have to maintain them, which it does not want.

AWS documentation: [What is AWS PrivateLink](https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html), [Gateway endpoints](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html)

</Quiz>

<Quiz
  qnum={59}
  total={65}
  question="A group manages 30 accounts with AWS Organizations and put a Project tag on all of its resources three months ago. Finance wants to break down spending by project in Cost Explorer, but Project is missing from the list of tags available for grouping. A spot check also finds three spellings of the tag value for the same project: web, Web, and WEB. The group wants to use Project to break down spending and to reject tag values that do not follow the rules from now on. Which two actions fit best? (Choose TWO)"
  options={[
    'Activate Project as a cost allocation tag in every member account',
    'Flag resources that lack the Project tag with an AWS Config rule',
    'Define and enforce the allowed values of Project with a tag policy',
    'Deny creation requests that have no Project tag with an SCP',
    'Activate Project as a cost allocation tag in the management account',
  ]}
  answer={[2, 4]}>

**Correct: C, E**

A user-defined tag appears in Cost Explorer only after the **management account** activates it as a **cost allocation tag**, which can take up to about 24 hours. A **tag policy** solves the inconsistent values: it can define the capitalization of tag keys and the allowed values, and it rejects tagging operations that do not comply on supported resource types.

- **Activation in member accounts**: In an organization, only the management account can activate cost allocation tags. Member accounts cannot do it themselves.
- **AWS Config rule**: All resources already have the Project tag, so missing tags are not the problem. The rule also checks resources afterward and does not reject anything at the time of the request.
- **SCP**: It only requires that a Project tag is present when a resource is created, so a value such as WEB would still be accepted.

AWS documentation: [Using cost allocation tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html), [Tag policies in AWS Organizations](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html)

</Quiz>

<Quiz
  qnum={60}
  total={65}
  question="An online course company has used AWS for two years and has a monthly budget of 8,000 USD. The number of students keeps growing, so spending also rises slowly every month, without sudden jumps. Last month, the notification arrived only on the 28th, when spending had already reached the budget and it was too late to make changes. Finance wants to know that the month is likely to go over budget before spending reaches it. How should the notification be set up?"
  options={[
    'Create a cost budget in AWS Budgets that alerts on forecasted spending above the budget',
    'Create a cost budget in AWS Budgets that alerts on actual spending above the budget',
    'Create a billing alarm in CloudWatch that alerts on accumulated charges above the budget',
    'Create a monitor in Cost Anomaly Detection that alerts on unusual spending',
  ]}
  answer={0}>

**Correct: A**

An alert in AWS Budgets can be based on **actual** or **forecasted** spending. The forecast uses past usage to estimate the total for the whole month. As soon as that estimate exceeds 8,000 USD, a notification is sent, before the money is actually spent, so the team still has time to make changes.

- **Actual spending**: By the time the notification arrives, the budget is used up, which is exactly what happened last month.
- **CloudWatch billing alarm**: It compares the charges accumulated so far this month, so it triggers only when they actually exceed 8,000 USD and does not estimate the total at the end of the month.
- **Cost Anomaly Detection**: It looks for spending that departs from the usual pattern. Slow and steady growth like this is normally not treated as an anomaly.

AWS documentation: [Managing your costs with AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)

</Quiz>

<Quiz
  qnum={61}
  total={65}
  question="A payment service runs on an Aurora PostgreSQL cluster with a steady load all day. Its storage configuration is Aurora Standard. Last month the cluster cost 6,000 USD for instances, 500 USD for storage, and 5,500 USD for I/O requests. The team may replace the database next year, so it does not want a long-term commitment, and it cannot change the application at the moment. Assuming that usage stays the same, which approach reduces the monthly cost the most?"
  options={[
    'Add an Aurora Replica to the cluster and send read queries to it',
    'Buy one-year Reserved Instances for the instances of the cluster',
    'Switch the cluster storage configuration to Aurora I/O-Optimized',
    'Convert the instances of the cluster to Aurora Serverless v2',
  ]}
  answer={2}>

**Correct: C**

**Aurora I/O-Optimized** has no charge for I/O requests, but its instance price is about 30% higher and its storage price is about 2.25 times as high. It usually pays off when I/O makes up more than about 25% of the cluster cost, and here it is 5,500 ÷ 12,000, or about 46%. After the change, the monthly cost is about 6,000 × 1.3 + 500 × 2.25 = 8,925 USD, roughly a quarter less than the current 12,000 USD.

- **Additional replica**: One more instance adds one more charge, and it reads from the same cluster storage. Sending queries to it would also require a change to the application.
- **One-year Reserved Instances**: They require a commitment of at least one year, but the team may replace the database next year. The 5,500 USD of I/O request charges would not go down either.
- **Aurora Serverless v2**: It suits loads that vary a lot or are often idle. With a steady load all day, billing by ACU is usually more expensive, and the I/O request charges would not go down.

AWS documentation: [Storage configurations for Amazon Aurora DB clusters](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html)

</Quiz>

<Quiz
  qnum={62}
  total={65}
  question="A hotel booking platform runs PostgreSQL that its team installed and maintains itself on EC2 r7g instances. The database runs all year and is billed at On-Demand prices. In about six months the team will migrate it to another Region and to newer r8g instances, and will still maintain it itself. Usage will be similar to today and will continue for at least another year. The company accepts a one-year commitment. It wants a discount starting now, and the discount must still apply after the migration. Which approach fits best?"
  options={[
    'Buy one-year Reserved Instances for RDS before the migration',
    'Buy a one-year Compute Savings Plan before the migration',
    'Buy a one-year Database Savings Plan before the migration',
    'Buy one-year Reserved Instances for Aurora after the migration',
  ]}
  answer={1}>

**Correct: B**

A database that the team installs on EC2 itself appears on the bill as EC2 compute usage. **Compute Savings Plans** are a commitment to an hourly amount of compute spending. They are not tied to an instance family or a Region, so the discount from the same commitment applies to r7g today and to r8g in another Region in six months.

- **RDS Reserved Instances**: They apply only to RDS database instances. This database runs on EC2, so they could not be used before or after the migration.
- **Database Savings Plan**: It applies to managed database services such as RDS, Aurora, and DynamoDB, and does not cover a database that the team installs on EC2 itself.
- **Aurora Reserved Instances**: After the migration the team still runs its own PostgreSQL, so there are no Aurora instances for them to apply to. There would also be no discount for the six months before it.

AWS documentation: [What are Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html), [Savings Plans compared with Reserved Instances](https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-ris.html)

</Quiz>

<Quiz
  qnum={63}
  total={65}
  question="A test environment spans two Availability Zones, and each of its two public subnets has a NAT gateway. Hosts in the private subnets download only a few updates a day and call one third-party API on the internet, for less than 5 GB of traffic in a whole month. An occasional loss of outbound connectivity for an hour or two does not affect testing, and the team is willing to maintain one Linux host itself. Hosts in the private subnets still must not have public IP addresses. Which approach brings the cost of outbound connectivity to its lowest level?"
  options={[
    'Replace both NAT gateways with interface VPC endpoints',
    'Move the hosts to public subnets and use the internet gateway',
    'Keep one NAT gateway and share it between both Availability Zones',
    'Replace both NAT gateways with one small NAT instance',
  ]}
  answer={3}>

**Correct: D**

With so little traffic, almost the entire cost of a NAT gateway is its **fixed hourly charge**. A small EC2 instance acting as a **NAT instance** costs far less. The trade-off is that the team maintains it and loses outbound connectivity when that host fails, and both are acceptable here. The source/destination check must be disabled on the instance, and the default route of the private subnets must point to it.

- **Interface endpoints**: They reach only AWS services and services offered through PrivateLink, not a third-party API on the internet, and each endpoint is also billed by the hour.
- **Internet gateway**: Hosts need public IP addresses to reach the internet through an internet gateway, which is not allowed here.
- **One shared NAT gateway**: The hourly charge would be cut in half but would still be far higher than that of a small EC2 instance. The team is willing to maintain a host and can accept short interruptions.

AWS documentation: [NAT instances](https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_NAT_Instance.html), [NAT gateways](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)

</Quiz>

<Quiz
  qnum={64}
  total={65}
  question="A B2B platform runs 80 m7i.2xlarge instances in an Auto Scaling group. Their number is fixed, and all of them are billed at On-Demand prices. Monitoring over the past three months shows that during the day on weekdays each instance peaks at 22% for CPU and at 25% for memory, which was measured with the CloudWatch agent. At night and on holidays, including weekends, traffic is less than a tenth of that. The service must not be interrupted. Another system will replace the platform in six months, so the company will not make any long-term commitment, and it wants the lowest compute cost until then. Which two actions fit best? (Choose TWO)"
  options={[
    'Run fewer instances at night and on holidays with scheduled scaling',
    'Buy Savings Plans based on the new usage after the resize',
    'Buy Savings Plans based on current usage before the resize',
    'Change the 80 instances from m7i.2xlarge to m7i.xlarge',
    'Replace the 80 instances with Spot Instances of several types',
  ]}
  answer={[0, 3]}>

**Correct: A, D**

An m7i.xlarge has half the vCPUs and half the memory of an m7i.2xlarge. Peaks would become about 44% for CPU and about 50% for memory, which still leaves room, so the **smaller size** cuts the cost of each instance in half. Traffic at night and on holidays is less than a tenth of the weekday level, so **scheduled scaling** can also reduce the number of instances in those periods, and neither action needs a long-term commitment.

- **Savings Plans after the resize**: The shortest term is one year, but the platform will be gone in six months, and the rest of the commitment would still have to be paid. It suits a load that continues for a long time.
- **Savings Plans before the resize**: The shortest term is one year, longer than the six months that the platform will still run. An amount based on usage before the resize would also exceed what is needed.
- **Spot Instances**: AWS can reclaim them at any time, but this service must not be interrupted.

AWS documentation: [Change the instance type](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-resize.html), [Scheduled scaling for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html)

</Quiz>

<Quiz
  qnum={65}
  total={65}
  question="The stateless web servers of a news site run in an Auto Scaling group behind an ALB, and their number varies between 10 and 40 with traffic. When only 10 instances are left at off-peak times, none of them may be ones that AWS can reclaim. At a peak of 40 instances, at least 25 must be able to keep serving even if all Spot Instances are reclaimed at the same time. The team wants the lowest compute cost under these conditions and plans to use a mixed instances policy in the group. How should this policy be configured?"
  options={[
    'On-Demand base capacity of 0, and 50% Spot for the remaining capacity',
    'On-Demand base capacity of 10, and 100% Spot for the remaining capacity',
    'On-Demand base capacity of 10, and 50% Spot for the remaining capacity',
    'On-Demand base capacity of 0, and 100% Spot for the remaining capacity',
  ]}
  answer={2}>

**Correct: C**

The **On-Demand base capacity** is the number of instances that the group fills with On-Demand Instances first. With a base of 10, all 10 off-peak instances are On-Demand. At a peak of 40, half of the 30 instances above the base run on **Spot**, so there are 10 + 30 × 50% = 25 On-Demand Instances, which exactly meets the requirement even if all Spot Instances are reclaimed.

- **Base of 0, half Spot**: Only 20 of 40 instances would be On-Demand at the peak and only 5 of 10 at off-peak times, so neither condition is met.
- **Base of 10, all Spot above it**: It meets the off-peak condition and costs less, but at a peak of 40 only 10 instances are On-Demand, fewer than 25 if all Spot Instances are reclaimed. It suits a group in which everything above the base may be reclaimed.
- **Base of 0, all Spot**: Every instance could be reclaimed, so neither the off-peak nor the peak condition is met.

AWS documentation: [Auto Scaling groups with multiple instance types and purchase options](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html)

</Quiz>

</ExamMode>

---

🎉 Done! After checking your answers, go back to the matching domain articles and the [Glossary](/glossary) to shore up anything you missed, and skim the [Exam Cram Sheet](/saa/exam-prep/cram) once more before the exam. Keep your pace, trust your prep — good luck passing SAA-C03 on the first try!
