---
sidebar_position: 4
title: Full Mock Exam B (65 questions)
---

# SAA-C03 Full Mock Exam B (65 questions)

This is the **second** full-length mock: the questions are entirely different from the first one, meant to add practice volume and test whether it has all come together. 65 questions across all four domains, with question style and weighting modeled on SAA-C03. Click Start above to begin the timer, answer every question, then hit Submit to see your score and a per-domain breakdown; after submitting you can toggle "Review wrong answers only" to study your misses. All questions are **original**, written in the official style (scenario stems + qualifiers + some multiple-answer), and are **not real exam questions**.

:::info[Suggested exam conditions]
- **Count / time**: 65 questions, suggested limit of **130 minutes** (about 2 minutes per question).
- **Passing score**: the official bar is **720 / 1000**; for this mock, treat about 47 correct (72 percent) as your pass line.
- **Domain distribution** (mirrors the official weighting): Domain 1 Security Q1-20, Domain 2 Resilience/HA Q21-37, Domain 3 High Performance Q38-52, Domain 4 Cost Q53-65.
- **Multiple-answer questions** are marked "Choose TWO"; select exactly two, no more and no less.
- It is best to finish [the first Full Mock Exam](./mock-exam.md) before taking this one.
:::

:::tip[How to answer]
Circle the **qualifier** in the stem first (most cost-effective, least operational overhead, highly available, most secure, real-time, lowest latency...), then eliminate options. Guess and flag anything you are stuck on, and bank the points you know first. Review the keyword-to-answer reflexes in the [Exam Cram Sheet](./cram.md) if needed.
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
  question="Three developers at a startup share one set of root user credentials to sign in to the console for daily deployments. A consultant asks for two changes: every action must be traceable to an individual, and each sign-in must yield temporary credentials that expire automatically. The company has no identity system of its own, will soon open two more AWS accounts, and wants to manage everyone's sign-in and permissions in one place. Which approach best meets these requirements?"
  options={[
    'Enable IAM Identity Center, and assign access to each account with permission sets',
    'Create IAM users in each account, and require MFA for every console sign-in',
    'Create IAM roles in each account, and configure federated sign-in through SAML 2.0',
    'Create an Amazon Cognito identity pool, and issue temporary credentials through IAM roles',
  ]}
  answer={0}>

**Correct: A**

**IAM Identity Center** includes its own user directory. Each person signs in once with their own identity and receives temporary credentials for the target account through a **permission set**. The role session carries the user name, so CloudTrail still traces actions to the individual. With the accounts in one AWS organization, adding another takes only one more assignment, with no users to recreate. AWS best practices also recommend temporary credentials for people, with the root user reserved for account-level tasks that require it.

- **IAM users with MFA**: Actions are traceable to individuals, but passwords and access keys are long-term credentials, and users must be recreated in every new account.
- **SAML federation**: It yields temporary credentials, but it needs an existing SAML identity provider and separate setup in every account.
- **Cognito identity pool**: It issues temporary credentials to the end users of an application. It is not meant for employee access to the AWS console.

AWS documentation: [IAM security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html), [When to use IAM users](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_users.html)

</Quiz>

<Quiz
  qnum={2}
  total={65}
  question="A company runs its own deployment tool as an ECS task on Fargate, and the tool's image is stored in a private ECR repository. After the container starts, the tool uses the AWS SDK to read a Git token from Secrets Manager and then updates a specific Lambda function. The security team requires that each IAM role be granted only the permissions it actually uses. How should the permissions for pulling the image, reading the secret, and updating the function be assigned?"
  options={[
    'Secret read and function update to the task execution role; image pull to the task role',
    'Image pull to the task execution role; secret read and function update to the task role',
    'Image pull, secret read, and function update: all three to the task role',
    'Image pull and secret read to the task execution role; function update to the task role',
  ]}
  answer={1}>

**Correct: B**

The **task execution role** is used by ECS itself: before the container starts, it pulls the image from ECR and injects any secrets that the task definition references. When code inside the container calls AWS, the SDK obtains temporary credentials from the **task role**. This tool reads the secret on its own after startup, so both the secret read and the function update belong to the task role.

- **The reverse**: The program cannot obtain credentials for the task execution role, so it can neither read the secret nor update the function. ECS also does not use the task role to pull images.
- **All three to the task role**: The program would have what it needs, but Fargate relies on the task execution role to pull from a private ECR repository, so the task cannot start.
- **Secret read to the execution role**: This fits only when the task definition references the secret and ECS injects it. Here the program calls Secrets Manager itself, and the call is denied if the task role lacks the permission.

AWS documentation: [IAM roles for tasks](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html), [Amazon ECS task execution IAM role](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html)

</Quiz>

<Quiz
  qnum={3}
  total={65}
  question="An operator belongs to an IAM group that allows ec2:StopInstances and ec2:TerminateInstances with no conditions. A manager also attaches two policies to the operator's IAM user: (1) allow ec2:TerminateInstances when the source IP is in the office range, and (2) deny ec2:StopInstances when the source IP is outside the office range. Today the operator works from a home network. What is the result?"
  options={[
    'The operator can stop instances and can also terminate them',
    'The operator can stop instances but cannot terminate them',
    'The operator cannot stop instances but can terminate them',
    'The operator can neither stop instances nor terminate them',
  ]}
  answer={2}>

**Correct: C**

**Stop:** the condition in policy (2) is met, and an **explicit deny overrides every allow**. **Terminate:** the group's allow has no condition and no policy denies the action, so the request succeeds. The condition in policy (1) is not met, which only means that this allow does not apply; it is not a denial. To protect termination, the manager should write a conditional deny instead of another conditional allow.

- **Both allowed**: This overlooks policy (2). From home its condition is met, and an explicit deny overrides the group's allow.
- **Stop only**: This reverses the two policies. Policy (1) only adds an allow, while policy (2) is the deny.
- **Neither allowed**: This treats policy (1) as a restriction. When its condition is not met, the group's allow still applies, so terminating works.

AWS documentation: [How IAM evaluates allow and deny](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html), [Example: limiting EC2 termination to an IP range](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_ec2_terminate-ip.html)

</Quiz>

<Quiz
  qnum={4}
  total={65}
  question="A software company uses an asymmetric KMS key to create digital signatures for its installers. Customers verify the signatures with the public key in their own environments, and the signing program refers to the key by its alias. A new security policy requires the key material to be replaced every year. Installers that are already released must still pass verification, and the company does not want to change the signing program each year. Which approach fits best?"
  options={[
    'Run on-demand rotation of the current key once a year, and leave the alias unchanged',
    'Enable automatic rotation of the current key once a year, and leave the alias unchanged',
    'Create a multi-Region replica key once a year, and point the alias to the replica',
    'Create a new key once a year, and point the existing alias to the new key',
  ]}
  answer={3}>

**Correct: D**

Automatic and on-demand rotation in KMS support only **symmetric encryption keys**. An asymmetric key needs **manual rotation**: create a new key of the same type and usage, then point the **alias** to it, so the signing program stays the same. Installers already released are still verified with the old public key, while customers need the new public key for new installers.

- **On-demand rotation**: It replaces the key material at once and keeps the key ID, but it works only for symmetric encryption keys.
- **Automatic rotation**: This is the easiest method for symmetric encryption keys, but KMS cannot enable automatic rotation for an asymmetric key.
- **Multi-Region replica key**: A replica has the same key material as its primary key, so pointing the alias to a replica does not replace the key material.

AWS documentation: [Rotate KMS keys manually](https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys-manually.html), [Rotate AWS KMS keys](https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html)

</Quiz>

<Quiz
  qnum={5}
  total={65}
  question="A website is served directly by several EC2 instances in a public subnet, with no load balancer in front. The operations team finds that a small, fixed set of malicious source IP addresses keeps connecting to port 443. They want to block those addresses immediately without affecting other visitors, adding new components, or changing routes. Which approach fits best?"
  options={[
    'Deny these sources with rules in the subnet\'s network ACL',
    'Block these sources with an AWS WAF rule based on an IP set',
    'Deny these sources with a rule in AWS Network Firewall',
    'Allow only other known sources with security group rules',
  ]}
  answer={0}>

**Correct: A**

A **network ACL (NACL)** works at the subnet level and supports both allow and deny rules. Each rule covers a single CIDR block, so a deny rule for each address or range takes effect right away, and the architecture stays as it is. The default quota is 20 rules per direction, so this suits a small number of addresses. Rules are evaluated **from the lowest number up**, and evaluation stops at the first match, so the deny rules need lower numbers than the existing allow rules.

- **AWS WAF**: An IP set rule can block these sources, but WAF cannot be associated directly with EC2 instances, so a component such as an ALB or CloudFront would have to be added first.
- **AWS Network Firewall**: It can also deny specific addresses, but it requires new firewall endpoints and route changes.
- **Security group**: Security groups support allow rules only, so specific addresses cannot be excluded. Allowing only known sources would block other visitors.

AWS documentation: [Control subnet traffic with network ACLs](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)

</Quiz>

<Quiz
  qnum={6}
  total={65}
  question="A payment service needs to store 30 bank connection settings in one place. Each one is a JSON document of about 6 KB that contains an authorization code issued by the bank. The program always reads a whole document, and documents are not split. Authorization codes change only when the bank gives notice, so automatic rotation is not needed. The security team requires encryption with a KMS key that the company manages itself. Which approach meets these requirements at the lowest monthly cost?"
  options={[
    'Store them as standard parameters in Parameter Store, encrypted with a customer managed key',
    'Store them as secrets in Secrets Manager, encrypted with a customer managed key',
    'Store them as advanced parameters in Parameter Store, encrypted with a customer managed key',
    'Store them as standard parameters in Parameter Store, encrypted with an AWS managed key',
  ]}
  answer={2}>

**Correct: C**

Standard parameters in Parameter Store hold up to 4 KB, while **advanced parameters** hold up to **8 KB**, enough for a 6 KB JSON document. With the **SecureString** type, you can specify a customer managed key for encryption. Advanced parameters are charged per parameter, but the monthly cost is still lower than storing the same number of secrets in Secrets Manager.

- **Standard parameters with a customer managed key**: This is the first choice for values up to 4 KB because standard parameters have no additional charge, but they cannot hold a 6 KB document.
- **Secrets Manager**: Size and encryption both fit, but each secret has a monthly charge that is higher than that of an advanced parameter. It is worth paying when automatic rotation is needed.
- **Standard parameters with an AWS managed key**: Values above 4 KB are rejected. AWS also controls the policy and rotation of an AWS managed key, so it is not a key that the company manages itself.

AWS documentation: [Managing parameter tiers](https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html)

</Quiz>

<Quiz
  qnum={7}
  total={65}
  question="A critical vulnerability has just been published in a widely used open source logging package. The head of security wants to know as soon as possible which of the company's EC2 instances, ECR images, and Lambda functions use an affected version, and wants to get results automatically when new vulnerabilities are published later. There is no sign of a compromise so far, and the company does not plan to set up its own scanning tools. Which service should be enabled?"
  options={[
    'AWS Security Hub CSPM',
    'Amazon GuardDuty',
    'AWS Systems Manager Patch Manager',
    'Amazon Inspector',
  ]}
  answer={3}>

**Correct: D**

**Amazon Inspector** inventories the software packages in EC2 instances, ECR images, and Lambda functions and compares them with published vulnerabilities (CVEs). When a new CVE is published, the resources it covers are rescanned automatically, with no tools to set up.

- **AWS Security Hub CSPM**: It checks resource configurations against security standards and collects findings from other services, but it does not scan software packages itself.
- **Amazon GuardDuty**: It analyzes logs and network activity for signs of compromise or misuse. It does not list which resources contain a vulnerable package.
- **Patch Manager**: It checks managed nodes such as EC2 instances against patch baselines and installs patches. It does not cover ECR images or Lambda functions.

AWS documentation: [What is Amazon Inspector?](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html), [Amazon Inspector finding types](https://docs.aws.amazon.com/inspector/latest/user/findings-types.html)

</Quiz>

<Quiz
  qnum={8}
  total={65}
  question="A managed service provider operates AWS for many customers. Each customer has its own AWS account, and under the contracts these accounts cannot join the provider's organization in AWS Organizations. The provider wants to collect the API activity of all these accounts in one S3 bucket in its own account and keep it for two years for audits. Customer administrators must not be able to tamper with records that have already been written. Which approach fits best?"
  options={[
    'Create a CloudTrail organization trail in the management account, and deliver it to one S3 bucket',
    'Create a CloudTrail trail in each account, and deliver all of them to the same S3 bucket',
    'Create an AWS Config aggregator in the management account that collects the records of each account',
    'Use cross-account roles from the management account to query the CloudTrail event history of each account',
  ]}
  answer={1}>

**Correct: B**

An **organization trail** covers only accounts in the same organization. These customer accounts are outside the provider's organization, so **each account needs its own trail** that delivers to one central bucket, and the **bucket policy** must allow CloudTrail to write on behalf of those accounts. The bucket belongs to the provider, so customer administrators cannot change stored records, and an S3 Lifecycle rule can handle the two-year retention.

- **Organization trail**: This is the easiest method when all accounts are in one organization, and new accounts are included automatically. These customer accounts are outside the organization, so they would not be recorded.
- **AWS Config aggregator**: It can collect data from accounts outside the organization, but that data is resource configuration and compliance status, not a record of API calls.
- **Event history**: It covers only the last 90 days of management events, which falls short of two years.

AWS documentation: [Prepare for creating a trail for your organization](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-an-organizational-trail-prepare.html), [Amazon S3 bucket policy for CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/create-s3-bucket-policy-for-cloudtrail.html)

</Quiz>

<Quiz
  qnum={9}
  total={65}
  question="A logistics company runs its warehouse system in its own data center, and the system must read and write a DynamoDB table directly. The data center already connects to the company's VPC through a Direct Connect private virtual interface. The data center firewall allows connections only to private IP addresses in the VPC, and security policy forbids traffic over the internet. The team does not want to maintain additional servers. Which solution meets all of these conditions?"
  options={[
    'Create a gateway endpoint for DynamoDB, and update the route tables',
    'Create an interface endpoint for DynamoDB, and allow port 443 to it',
    'Create EC2 proxy servers that forward requests through a gateway endpoint',
    'Create a public virtual interface to reach the public DynamoDB endpoint',
  ]}
  answer={1}>

**Correct: B**

An **interface endpoint** places a network interface with a private IP address in a subnet of the VPC. The data center can reach it directly over Direct Connect, without the internet. A **gateway endpoint** works through the VPC's route tables and serves only traffic that originates inside that VPC.

- **Gateway endpoint**: It has no additional charge and is the first choice for access from inside the same VPC, but traffic that arrives from the data center over Direct Connect cannot use it.
- **EC2 proxy servers**: This would work, but the team would have to patch the proxy servers, scale them, and keep them highly available.
- **Public virtual interface**: The traffic stays off the internet, but its destination is a public IP address of DynamoDB, which the data center firewall blocks.

AWS documentation: [Gateway endpoints](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html), [Internetwork traffic privacy in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/inter-network-traffic-privacy.html)

</Quiz>

<Quiz
  qnum={10}
  total={65}
  question="A company stores analytics logs containing personal data in an S3 bucket. Auditors set three requirements: (1) the company can determine who used the key to decrypt data and when, (2) the key can be disabled immediately when necessary, and (3) only the analytics role can decrypt, even if another identity in the account has AdministratorAccess. Which TWO measures together meet these requirements? (Choose TWO)"
  options={[
    'Encrypt with SSE-KMS, and specify a customer managed key',
    'In the key policy, allow only the analytics role to decrypt',
    'Encrypt with SSE-KMS, and specify the AWS managed key aws/s3',
    'Encrypt with SSE-S3, and allow only the analytics role in the bucket policy',
    'Enable S3 server access logging to record every object read',
  ]}
  answer={[0, 1]}>

**Correct: A, B**

You control the key policy of a **customer managed key** and can disable the key at any time, and its use is recorded in **CloudTrail**, which shows who decrypted data and when. The default key policy lets IAM policies in the account grant use of the key as well, so the **key policy** must also narrow `kms:Decrypt` to the analytics role.

- **AWS managed key**: Its use appears in CloudTrail, but you cannot edit its key policy or disable it.
- **SSE-S3 with a bucket policy**: S3 manages the key entirely, so you cannot disable it, and no key usage is recorded.
- **Server access logging**: It records requests to the bucket, not key usage, and it cannot limit who can decrypt.

AWS documentation: [Using SSE-KMS with Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html), [KMS key types and who controls them](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html)

</Quiz>

<Quiz
  qnum={11}
  total={65}
  question="A ticketing platform exposes its service through an API Gateway HTTP API. Attackers have recently been sending SQL injection code in the request body, and a few IP addresses call the API at an extremely high rate. The team wants to inspect requests with AWS managed rules and automatically block source IP addresses that exceed a rate threshold. The API cannot be rebuilt as a REST API in the short term. Which approach fits best?"
  options={[
    'Configure a Lambda authorizer on the API to check the source IP and the request',
    'Set throttling limits on the routes of the API, and turn on access logs for the stage',
    'Associate AWS WAF with the stage of the API, and enable managed rule groups',
    'Put a CloudFront distribution in front, and associate AWS WAF with the distribution',
  ]}
  answer={3}>

**Correct: D**

AWS WAF can be associated directly with a REST API, but it **does not support HTTP APIs**. With **CloudFront** in front, WAF is associated with the distribution, where managed rules inspect the requests and a **rate-based rule** blocks IP addresses that exceed the threshold. The API should also accept only requests that come through CloudFront, because attackers could otherwise call the API address directly and bypass the inspection.

- **Lambda authorizer**: The event that an HTTP API sends to an authorizer does not include the request body, so the injected code is not visible. The rules would also be custom code, not AWS managed rules.
- **Route throttling**: The limits are shared by all callers, so they cannot block a single IP address, and they do not inspect the content of requests.
- **WAF on the API stage**: This works for a REST API, but WAF cannot be associated with an HTTP API.

AWS documentation: [Use AWS WAF to protect REST APIs in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-control-access-aws-waf.html), [Choose between REST APIs and HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html)

</Quiz>

<Quiz
  qnum={12}
  total={65}
  question="A company's reporting program runs on EC2 in its application account. Every night it uses the instance role to download reports from a bucket in its own account to local disk, and then uploads them to a bucket in the security account in a separate step. The destination bucket is encrypted with a KMS customer managed key of the security account, and the key policy lets that account grant access through its own IAM policies. The security team does not allow the policies of this bucket and key to name identities from other accounts. Downloads work, but the upload receives AccessDenied. The program can be changed. Which approach solves the problem?"
  options={[
    'Allow this role in the bucket policy and the KMS key policy of the security account',
    'Enable ACLs on the destination bucket, and grant write access to the application account',
    'Allow this role to use the bucket and the KMS key in an SCP of the organization',
    'Create a role in the security account that trusts this role, and have the program assume it',
  ]}
  answer={3}>

**Correct: D**

The new role belongs to the same account as the bucket and the key, so its own IAM policy can give it the permissions, and neither the bucket policy nor the key policy has to name an outside identity. The program downloads with its original role and calls **AssumeRole** before the upload to get **temporary credentials** for the new role. The two steps run separately, so each can use its own credentials. The original role also needs permission to call sts:AssumeRole.

- **Bucket policy and key policy**: It writes the role of the application account into both policies, which the security team does not allow. Without that rule, this approach would not even require a change to the program.
- **Bucket ACL**: An ACL can grant write access, but it cannot allow use of the KMS key, so the upload is still denied.
- **SCP**: It only sets the maximum permissions for accounts in the organization and never grants access.

AWS documentation: [Cross account resource access in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html), [IAM tutorial: Delegate access across AWS accounts using IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html)

</Quiz>

<Quiz
  qnum={13}
  total={65}
  question="A company has already set the default encryption of an S3 bucket to SSE-KMS with a customer managed key. An audit nevertheless finds that some objects are still encrypted with SSE-S3 because certain upload programs specify AES256 in the request header. External partners also upload to this bucket from their own AWS accounts. From now on, any upload that specifies a different encryption method must be rejected at the time of the request. Which approach fits best?"
  options={[
    'Add a deny to the bucket policy that applies when the encryption header is not aws:kms',
    'Add a deny to the organization\'s SCP that applies when the encryption header is not aws:kms',
    'Add a deny to the KMS key policy that applies when a request does not come through S3',
    'Create an AWS Config rule that checks and automatically remediates the default encryption',
  ]}
  answer={0}>

**Correct: A**

When an upload carries its own encryption header, S3 **follows the request**, and the bucket's default encryption applies only to uploads that specify nothing. An explicit deny in the **bucket policy** applies to every upload request no matter which account it comes from, and the `s3:x-amz-server-side-encryption` condition rejects the wrong method on the spot. Uploads without the header also count as "not aws:kms" and are blocked; to let them use the default encryption, add a `Null` condition and handle SSE-C uploads separately, because they do not send this header either.

- **SCP**: The condition is the same, but an SCP governs only accounts in the company's own organization, so it cannot stop uploads from partner accounts.
- **KMS key policy**: It controls who can use the key, but uploads that specify SSE-S3 never use that key.
- **AWS Config rule**: It checks the bucket configuration, which is already correct here, and it does not block individual uploads.

AWS documentation: [Default encryption and request headers](https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html), [Bucket policy examples: requiring SSE-KMS](https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html)

</Quiz>

<Quiz
  qnum={14}
  total={65}
  question="A company's operations staff sign in to the console as IAM users, and everyone already uses codes from an authenticator app on their phone as MFA. Last month one of them followed a forged notification email and entered the password and the code on a fake sign-in page. Seconds later, the attacker used them to sign in to the real console and terminated a production EC2 instance. The company requires that even if someone is deceived in the same way again, the attacker cannot use the captured data to act on any of the company's AWS resources. Which approach fits best?"
  options={[
    'Restrict the terminate action in the IAM policy with aws:MultiFactorAuthAge',
    'Replace the MFA devices of the operations staff with FIDO2 security keys',
    'Restrict the terminate action in the IAM policy with aws:MultiFactorAuthPresent',
    'Turn on termination protection for every instance in the production environment',
  ]}
  answer={1}>

**Correct: B**

A code is only a number, so after someone enters it on a fake site, the attacker can **relay it in real time** to the real sign-in page. A **FIDO2 security key** is tied to the domain of the real site when it is registered and responds only to sign-in requests from that domain. On a fake site it produces nothing that the attacker can use, and the password alone does not pass MFA.

- **aws:MultiFactorAuthAge**: It requires MFA to have been passed within a given number of seconds, which helps when someone else uses a session left open. Here the attacker passed MFA only seconds earlier, so the condition is met and the instance can still be terminated.
- **aws:MultiFactorAuthPresent**: It only checks whether the session passed MFA, and a sign-in with the stolen code has already passed it.
- **Termination protection**: It prevents accidents, but the attacker can still sign in. If the user has the permission, the attacker can also turn the protection off and then terminate the instance.

AWS documentation: [Security best practices in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html), [AWS global condition context keys](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html)

</Quiz>

<Quiz
  qnum={15}
  total={65}
  question="A video platform lets external editors upload videos from a browser directly to a private S3 bucket without creating AWS identities for them. Each authorization is valid for only 30 minutes. A single file may be at most 2 GB, and S3 must reject larger files during the upload, not after they have been stored in the bucket. The platform's backend already has an IAM role that can write to the bucket. Which approach fits best?"
  options={[
    'The backend gets temporary credentials with AssumeRole for the browser to upload with',
    'The backend generates a presigned PUT URL for the browser to upload with',
    'The backend generates a CloudFront signed URL for the browser to upload with',
    'The backend generates presigned POST form fields for the browser to upload with',
  ]}
  answer={3}>

**Correct: D**

A **presigned POST** carries a signed policy that sets an expiration time and can define the allowed file size with **content-length-range**. S3 rejects an upload outside that range at once, so the object is never stored in the bucket.

- **Temporary credentials from AssumeRole**: They expire on their own, but IAM policies have no condition for file size, so an oversized file cannot be rejected during the upload.
- **Presigned PUT URL**: It is the simplest choice for a time-limited upload, but unlike a POST policy it cannot define an allowed size range, so a file larger than 2 GB could still be stored.
- **CloudFront signed URL**: It can limit the validity period and the source IP address, but it cannot set a limit on the size of the upload.

AWS documentation: [Download and upload objects with presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)

</Quiz>

<Quiz
  qnum={16}
  total={65}
  question="A platform team lets developers create IAM roles for their applications. The security team requires that, no matter which policies developers attach to these roles, the roles' effective permissions never exceed an approved ceiling. Roles created by the operations team in the same account must not be affected. Which approach fits best?"
  options={[
    'Require a permissions boundary on roles that developers create, enforced by an IAM condition',
    'Attach a permissions boundary with the approved ceiling to the developers\' own IAM identities',
    'Apply an SCP with the approved ceiling to the organizational unit that contains the account',
    'Require a managed policy with the approved permissions on roles that developers create',
  ]}
  answer={0}>

**Correct: A**

A **permissions boundary** sets the maximum permissions of a single identity. Effective permissions are the **intersection** of the identity's policies and the boundary, so attaching a broader policy cannot raise them above it. The developers' own policy can use the `iam:PermissionsBoundary` condition to refuse creation of any role without the designated boundary, and it should also deny removing the boundary or editing the boundary policy.

- **Boundary on the developers**: It limits what the developers themselves can do and does not carry over to the roles they create.
- **SCP**: It limits every principal in the account, so the operations team's roles would be restricted too.
- **Managed policy**: This policy only grants permissions and sets no ceiling. A developer who attaches a broader policy would exceed it.

AWS documentation: [Permissions boundaries for IAM entities](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)

</Quiz>

<Quiz
  qnum={17}
  total={65}
  question="An insurance company has more than a hundred S3 buckets with CSV and PDF files that departments have uploaded over many years. Nobody knows which files contain personal data such as customer credit card numbers. The compliance department first needs a list of the affected objects and their buckets and will then decide the order in which to move them. The team does not want to develop or maintain scanning code. Which approach fits best?"
  options={[
    'Enable IAM Access Analyzer, and review its bucket findings',
    'Call Amazon Comprehend from Lambda to analyze each object',
    'Enable GuardDuty S3 Protection, and review its findings',
    'Enable Amazon Macie, and run sensitive data discovery jobs',
  ]}
  answer={3}>

**Correct: D**

**Amazon Macie** reads the content of S3 objects, compares it with managed **data identifiers** for personal data such as credit card numbers, and reports the affected object and its bucket, with no code to write. Custom identifiers can be added for numbers in a company-specific format.

- **IAM Access Analyzer**: It analyzes policies to find buckets that allow external access. It does not check what the buckets contain.
- **Lambda with Comprehend**: Comprehend can detect personal data in text, but the team would have to build and maintain the PDF reading, the splitting, and the reporting.
- **GuardDuty S3 Protection**: It analyzes S3 access events for suspicious behavior. It does not read object content to find personal data.

AWS documentation: [Using managed data identifiers](https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html), [Supported storage classes and formats](https://docs.aws.amazon.com/macie/latest/user/discovery-supported-storage.html)

</Quiz>

<Quiz
  qnum={18}
  total={65}
  question="A travel company has its office and most of its users in Tokyo, but the ALB and EC2 instances of its website run in us-east-1, with CloudFront in front. Both connections, from visitors to CloudFront and from CloudFront to the ALB, must use HTTPS with the company's own domain. The team wants ACM to renew certificates automatically and wants as few certificates as possible. How should the public certificates be requested?"
  options={[
    'Request one in ap-northeast-1 for CloudFront and one in us-east-1 for the ALB',
    'Request one in ap-northeast-1 that CloudFront and the ALB share',
    'Request one in us-east-1 for CloudFront and one in ap-northeast-1 for the ALB',
    'Request one in us-east-1 that CloudFront and the ALB share',
  ]}
  answer={3}>

**Correct: D**

An ACM certificate for CloudFront must be in **us-east-1**, and a certificate for an ALB must be in the **same Region** as the ALB. This ALB is also in us-east-1, so one certificate can serve both. It must cover the domain name that visitors use and the domain name that CloudFront uses to reach the ALB. ACM renews certificates automatically when they are validated through DNS.

- **A Tokyo certificate for CloudFront**: CloudFront accepts ACM certificates only from us-east-1, so one in ap-northeast-1 cannot be attached to the distribution.
- **One shared certificate in Tokyo**: The location of a certificate depends on the Region of the service, not on where the users are. Neither CloudFront nor this ALB can use a certificate from ap-northeast-1.
- **A Tokyo certificate for the ALB**: This would be right for an ALB in Tokyo. This ALB is in us-east-1 and cannot use a certificate from ap-northeast-1.

AWS documentation: [Requirements for using SSL/TLS certificates with CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html), [Supported Regions](https://docs.aws.amazon.com/acm/latest/userguide/acm-regions.html)

</Quiz>

<Quiz
  qnum={19}
  total={65}
  question="A hospital must encrypt image files on its own servers before it sends the ciphertext to storage at another site. Each file is about 3 GB, and there are about 500 files per day. Security policy requires the keys to be managed by AWS KMS and forbids writing plaintext keys to any storage device. The number of KMS calls should also be as low as possible. Which TWO steps together meet these requirements? (Choose TWO)"
  options={[
    'Store the plaintext data key with the ciphertext, and restrict access with file permissions',
    'Call GenerateDataKey, and encrypt the file locally with the plaintext data key it returns',
    'Store the encrypted data key with the ciphertext, and clear the plaintext key from memory',
    'Call GenerateDataKeyWithoutPlaintext, and encrypt the file locally with the key it returns',
    'Split the file into 4 KB blocks, and call the KMS Encrypt operation for each block',
  ]}
  answer={[1, 2]}>

**Correct: B, C**

The KMS Encrypt operation handles at most 4,096 bytes at a time, so large files need **envelope encryption**: a single KMS call per file returns a **data key**, the plaintext copy encrypts the file locally, and the encrypted copy is stored with the ciphertext. To decrypt, the encrypted data key is sent back to KMS. The KMS key itself never leaves KMS.

- **Storing the plaintext data key**: Writing the plaintext key to storage violates the policy, and anyone who obtains the files could decrypt them.
- **GenerateDataKeyWithoutPlaintext**: It returns only the encrypted data key, which needs another Decrypt call before use. It suits keys that are created now and used later.
- **Encrypt calls for each block**: Each 3 GB file would need more than 700,000 calls, the opposite of keeping the number of calls low.

AWS documentation: [GenerateDataKey](https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKey.html), [Encrypt](https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html)

</Quiz>

<Quiz
  qnum={20}
  total={65}
  question="A corporate group has 40 AWS accounts in one organization, and GuardDuty is already enabled in all of them. The security team has two more requirements: (1) after a threat finding, view the activity of the related identities and IP addresses over the past months and how they are connected, to determine the scope of impact without writing log queries; (2) continuously check the AWS resource configurations of all accounts against security standards such as CIS and provide a score. Which TWO features should also be enabled? (Choose TWO)"
  options={[
    'AWS CloudTrail Insights',
    'GuardDuty Runtime Monitoring',
    'Amazon Inspector',
    'AWS Security Hub CSPM',
    'Amazon Detective',
  ]}
  answer={[3, 4]}>

**Correct: D, E**

**Amazon Detective** organizes CloudTrail logs, VPC Flow Logs, and GuardDuty findings into linked views for investigating the scope and cause of an incident, with no log queries to write. **Security Hub CSPM** continuously checks the resource configurations of each account against standards such as CIS and calculates scores.

- **CloudTrail Insights**: It detects unusual changes in API call volume or error rate. It does not connect identities with IP addresses, and it does not check resource configurations.
- **GuardDuty Runtime Monitoring**: It adds threat detection inside instances and containers and produces more findings, but it neither investigates relationships nor scores against standards.
- **Amazon Inspector**: It scans EC2 instances, container images, and Lambda functions for vulnerabilities. Its CIS scans cover the operating system of EC2 instances, not the AWS resource configurations of an account.

AWS documentation: [Detective investigations](https://docs.aws.amazon.com/detective/latest/userguide/detective-investigation-about.html), [What is AWS Security Hub CSPM?](https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html)

</Quiz>

## Domain 2 · Design Resilient (Highly Available) Architectures (Q21-37)

<Quiz
  qnum={21}
  total={65}
  question="An API needs 16 EC2 instances at peak to maintain its response time, and an ALB distributes traffic evenly across three Availability Zones. If any single Availability Zone fails completely, the remaining instances must handle peak traffic without waiting for new instances to launch. The company also wants to run as few instances as possible during normal operation. How many instances should run in each Availability Zone at all times?"
  options={[
    '6 instances (18 in total)',
    '7 instances (21 in total)',
    '8 instances (24 in total)',
    '9 instances (27 in total)',
  ]}
  answer={2}>

**Correct: C**

After one Availability Zone fails, the other two must provide 16 instances together, so **each Availability Zone needs 8**, or 24 in total, which is 50 percent more than the peak requirement. Having the capacity in place beforehand, without depending on scaling during a failure, is called **static stability**.

- **6 per Availability Zone**: The total of 18 is enough in normal operation, but losing one Availability Zone leaves only 12, which cannot carry the peak.
- **7 per Availability Zone**: Losing one Availability Zone leaves 14 instances, still fewer than 16.
- **9 per Availability Zone**: Losing one Availability Zone leaves 18 instances, which is enough, but 3 more than necessary run at all times.

AWS documentation: [Well-Architected: use static stability](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_withstand_component_failures_static_stability.html)

</Quiz>

<Quiz
  qnum={22}
  total={65}
  question="A trading system uses an NLB that is enabled in two Availability Zones, and all NLB settings are left at their defaults. One Availability Zone (AZ-a) has 2 EC2 instances and the other (AZ-b) has 8, and all of them are healthy. Client connections are spread evenly across the NLB's IP addresses in the two Availability Zones. About how much of the total traffic does each EC2 instance in AZ-a handle?"
  options={[
    '6.25%',
    '10%',
    '25%',
    '50%',
  ]}
  answer={2}>

**Correct: C**

**Cross-zone load balancing** is turned off by default on an NLB, so the node in each Availability Zone sends connections only to targets in its own Availability Zone. AZ-a receives half of the traffic for 2 instances, so each handles 50% ÷ 2 = **25%**. Only with cross-zone load balancing turned on would all 10 instances share the traffic evenly. An ALB distributes across Availability Zones by default.

- **6.25%**: This is the share of each instance in AZ-b: 50% ÷ 8.
- **10%**: This is the result when all 10 instances share the traffic evenly with cross-zone load balancing, which an NLB does not use by default.
- **50%**: This is the combined share of both instances in AZ-a and still has to be divided by 2.

AWS documentation: [How Elastic Load Balancing works](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html), [Network Load Balancers](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html)

</Quiz>

<Quiz
  qnum={23}
  total={65}
  question="A video platform uses an Auto Scaling group to process transcoding jobs from an SQS queue. Each instance handles one message at a time, and a message takes 40 seconds on average. The company accepts a wait of at most 10 minutes between the time a message enters the queue and the time processing starts. The team wants target tracking to use the number of messages in the queue divided by the number of running instances. What should the target value be?"
  options={[
    '4 messages per instance',
    '15 messages per instance',
    '400 messages per instance',
    '600 messages per instance',
  ]}
  answer={1}>

**Correct: B**

The target is the **acceptable backlog per instance**: the acceptable wait divided by the processing time per message, which is 600 seconds ÷ 40 seconds = **15 messages**. When the actual backlog is above this value, Auto Scaling adds instances, and when it is below, Auto Scaling removes them.

- **4 messages**: This comes from 40 ÷ 10, with the wrong units and the wrong direction. With only 4 messages per instance the wait is under 3 minutes, so many unneeded instances would run.
- **400 messages**: This comes from 40 × 10. A backlog of 400 messages per instance means a wait of 16,000 seconds, more than 4 hours.
- **600 messages**: 600 is the acceptable wait in seconds. It has to be divided by the processing time per message to become a number of messages.

AWS documentation: [Scaling policy based on Amazon SQS](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html)

</Quiz>

<Quiz
  qnum={24}
  total={65}
  question="An online store releases limited items every day at 12:00. Its Auto Scaling group has a minimum capacity of 4 instances and a maximum capacity of 60, and a target tracking policy keeps average CPU at 50%. The team added a scheduled action that sets the desired capacity to 40 at 11:00. CPU is low before the release, however, so the extra instances are terminated from 11:20 onward and only 12 remain at 12:00. The team wants 40 instances in place for the release, while capacity keeps following the load at other times. Which approach fits best?"
  options={[
    'Lower the CPU target value in the target tracking policy, and keep the existing scheduled action',
    'Have the scheduled action also raise the maximum capacity, and lower it again with a later scheduled action',
    'Have the scheduled action also raise the minimum capacity, and lower it again with a later scheduled action',
    'Disable scale-in in the target tracking policy, and keep the existing scheduled action as it is',
  ]}
  answer={2}>

**Correct: C**

Target tracking scales in when CPU is below the target, but never below the group's **minimum capacity**. If a scheduled action raises only the desired capacity, the scaling policy may change that number again afterwards. Raising the minimum capacity as well is what keeps the 40 instances in place. After the release, the minimum goes back to 4 and capacity follows the load as usual.

- **Lower CPU target**: The target would have to be so low that no scale-in happens before the release, and the group would then run several times more instances than needed at other times.
- **Raising the maximum capacity**: The limit of 60 is already above the 40 instances needed. The problem is that capacity is scaled in, not that it cannot scale out.
- **Disabling scale-in**: It would keep the 40 instances for the release, but the group would not shrink when the load drops afterwards, so capacity would no longer follow the load at other times.

AWS documentation: [Scheduled scaling for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html), [Target tracking scaling policies](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html)

</Quiz>

<Quiz
  qnum={25}
  total={65}
  question="An online testing platform runs on an EC2 Auto Scaling group, and 4 instances are normally enough. The software and the question bank are already built into the AMI, so a new instance can serve requests 40 seconds after launch. The group currently uses a simple scaling policy: when average CPU exceeds 60%, it adds 1 instance and then waits for a cooldown of 5 minutes. A school may start a test with more than 10,000 participants at any time, with no regular pattern. CPU then jumps to 95% at once and 20 instances are needed, but it takes more than an hour to get there. The platform wants enough capacity within 10 minutes, but does not want to pay for the compute of idle instances for long periods. Which approach fits best?"
  options={[
    'Raise the minimum capacity of the group to the number of instances that past peaks required',
    'Add a warm pool to the group, and keep the prepared instances in the stopped state',
    'Enable predictive scaling for the group, and launch instances 15 minutes ahead of the forecast',
    'Switch the policy to step scaling, and add more instances the further the threshold is exceeded',
  ]}
  answer={3}>

**Correct: D**

The bottleneck is that the group **adds only 1 instance at a time**. Growing from 4 to 20 instances takes 16 scale-outs, each followed by a 5-minute cooldown, which adds up to more than an hour. **Step scaling** sets the number of instances to add by how far the metric exceeds the threshold, so at 95% CPU it can add all 16 at once, and it does not wait for a cooldown. New instances are ready within 40 seconds, so initialization is not the problem.

- **Higher minimum capacity**: It would respond fast enough, but the platform would pay for the compute of these running instances even when no test takes place.
- **Warm pool**: It saves initialization time, but new instances are already ready within 40 seconds here, and the group would still add only 1 at a time. It suits instances that take many minutes to initialize.
- **Predictive scaling**: It forecasts from recurring patterns in past traffic. These tests follow no pattern, so there is nothing to base a forecast on.

AWS documentation: [Step and simple scaling policies](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html), [Warm pools for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html)

</Quiz>

<Quiz
  qnum={26}
  total={65}
  question="Requests to activate phone numbers arrive in a telecom company's SQS FIFO queue, with the phone number as the message group ID. Messages that fail processing are retried in the queue for 3 days before they move to a FIFO dead-letter queue (DLQ). After a message reaches the DLQ, customer service needs 7 more days to investigate the cause. Under the company's privacy rules, a message may be kept for at most 12 days after it was sent. How long should the message retention period of the DLQ be?"
  options={[
    '4 days',
    '7 days',
    '10 days',
    '14 days',
  ]}
  answer={1}>

**Correct: B**

When a message moves from a FIFO queue to its DLQ, the **enqueue timestamp is reset**, so the retention period starts again at that moment. **7 days** is exactly the time customer service needs, and the message is deleted 3 + 7 = 10 days after it was sent, within the 12-day limit. In a standard queue the timestamp is not reset, so the days of retries have to be included.

- **4 days**: The period starts when the message reaches the DLQ, so customer service has only 4 days to investigate, fewer than the 7 it needs.
- **10 days**: The message would be kept until 13 days after it was sent, beyond the 12 days allowed by the privacy rules. The 3 days of retries have to be added only for a standard queue, where the timestamp is not reset.
- **14 days**: There is enough time to investigate, but the message would be kept until 17 days after it was sent, beyond the 12 days allowed by the privacy rules.

AWS documentation: [Dead-letter queues in Amazon SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)

</Quiz>

<Quiz
  qnum={27}
  total={65}
  question="The store systems of a pharmacy chain send sales records to AWS, where several consumer programs process them at the same time and adjust the stock in an Aurora database. Within a few minutes, one transaction may send several messages, such as the sale, a change of quantity, and a void. They all carry the same transaction number, and each has its own event number. Recently some voids were processed before their sale, which left the stock wrong. The company requires that this does not happen again and that every message is processed. Which design fits best?"
  options={[
    'A standard queue, with the consumer recording the transaction number and deducting stock in one database transaction',
    'A FIFO queue, with the store systems sending the transaction number as the message group ID',
    'A FIFO queue, with the store systems sending the transaction number as the message deduplication ID',
    'A standard queue, with the consumer extending the visibility timeout of the message while it deducts stock',
  ]}
  answer={1}>

**Correct: B**

In a FIFO queue, messages **within one message group** are processed one at a time, in the order they were sent. With the transaction number as the **message group ID**, the sale comes before its quantity changes and voids. Different transactions belong to different groups, so several consumers can still work at the same time. The deduplication ID uses the event number, which is different for every message, so none of them is taken for a duplicate.

- **Standard queue with recorded numbers**: A standard queue does not guarantee order, and the second message of a transaction would be skipped because its number is already recorded. It suits transactions that send only one message but may send it more than once.
- **FIFO deduplication ID**: Quantity changes and voids sent within 5 minutes of the sale would carry the same ID, so they would be treated as duplicates and never delivered.
- **Longer visibility timeout**: It keeps other consumers from picking up a message while it is being processed, but it does not control the order of different messages.

AWS documentation: [Using the message group ID with Amazon SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagegroupid-property.html), [Using the Amazon SQS message deduplication ID](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagededuplicationid-property.html)

</Quiz>

<Quiz
  qnum={28}
  total={65}
  question="A company hosts example.com in Route 53 and needs two new records: www.example.com must point to a domain name provided by a third-party website hosting platform, and docs.example.com must point to the company's own CloudFront distribution. The team does not want to update records manually when the target IP addresses change, and wants to keep Route 53 query charges as low as possible. How should the two records be configured?"
  options={[
    'A CNAME record for www, and an alias record for docs',
    'An alias record for www, and a CNAME record for docs',
    'Alias records for both www and docs',
    'CNAME records for both www and docs',
  ]}
  answer={0}>

**Correct: A**

An **alias record** can point directly at AWS resources such as a CloudFront distribution. Route 53 answers with whichever IP addresses are current, and alias queries to AWS resources are **free of charge**. It cannot point to a domain name outside AWS, so the third-party platform needs a **CNAME**.

- **The reverse**: An alias record cannot point to a third-party domain name, so www could not be set up, and a CNAME record for docs incurs query charges.
- **Alias for both**: This works for docs, but an alias record can point only to selected AWS resources or to another record in the same hosted zone, not to a third-party platform.
- **CNAME for both**: Both would resolve and need no manual IP updates, but queries for docs would be charged, which an alias record avoids.

AWS documentation: [Choosing between alias and non-alias records](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html)

</Quiz>

<Quiz
  qnum={29}
  total={65}
  question="The membership app of a Japanese supermarket chain has one environment in the Tokyo Region and one in the Osaka Region. All users are in Japan, and Route 53 currently uses latency-based routing. The Tokyo environment is close to its load limit, while Osaka has capacity to spare. The team wants to move the users who live between the two cities to Osaka step by step, keep the users around Tokyo where they are, and be able to fine-tune the split later as the load changes. What should the team do?"
  options={[
    'Switch to weighted routing, and raise the weight of the Osaka record step by step',
    'Switch to geolocation routing, and point the prefectures of central Japan to Osaka',
    'Switch to geoproximity routing, and raise the bias for Osaka step by step',
    'Keep latency-based routing, and use a CPU alarm in Tokyo as the health check',
  ]}
  answer={2}>

**Correct: C**

**Geoproximity routing** sends users to a resource according to distance, and each record can carry a **bias**. Raising the bias for Osaka moves the boundary between the two areas toward Tokyo, so only users near that boundary switch to Osaka and users around Tokyo stay where they are. Changing this number is all it takes to fine-tune the split later.

- **Weighted routing**: It distributes users at random by ratio, so some of the users around Tokyo would also be sent to Osaka.
- **Geolocation routing**: Within Japan it works only at the level of the whole country, so individual prefectures cannot be sent to Osaka.
- **Latency routing with a health check**: When the alarm fires, the Tokyo record is taken out completely and all users move to Osaka, so it cannot move only some of them.

AWS documentation: [Geoproximity routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geoproximity.html), [Geolocation routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geo.html)

</Quiz>

<Quiz
  qnum={30}
  total={65}
  question="A quoting system currently runs in a single Region. If that entire Region fails, data loss must be measured in minutes and service must be restored within one hour. In normal operation, the company wants to keep the cost of the recovery Region as low as possible and does not want application servers sitting idle there. Which disaster recovery strategy fits best?"
  options={[
    'Pilot light',
    'Warm standby',
    'Backup and restore',
    'Multi-site active/active',
  ]}
  answer={0}>

**Correct: A**

With **pilot light**, data is replicated continuously to the recovery Region, where core infrastructure such as the database and network is already in place, and application servers are started when a disaster occurs. AWS describes this strategy as reaching an RPO in minutes and an RTO in tens of minutes, which meets the requirements, and no application servers sit idle in normal operation.

- **Warm standby**: Data loss is smaller and recovery is faster, but a scaled-down copy of the full environment runs in the recovery Region at all times, so server costs accrue in normal operation.
- **Backup and restore**: It costs the least in normal operation, but data must be restored from backups and the environment rebuilt, so data loss and recovery time are usually measured in hours.
- **Multi-site active/active**: Both Regions serve traffic at the same time. Recovery is the fastest, but the cost is also the highest.

AWS documentation: [Well-Architected: choose a recovery strategy](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html), [Disaster recovery options in the cloud](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)

</Quiz>

<Quiz
  qnum={31}
  total={65}
  question="An order system uses a single RDS for MySQL instance. Last week a faulty batch job emptied a table at 14:05, and the team could only restore a manual snapshot taken early that morning, losing most of the day's orders. If a similar incident happens again, the company must lose no more than 10 minutes of data. Which approach fits best?"
  options={[
    'Enable automated backups for the instance',
    'Convert the instance to a Multi-AZ deployment',
    'Create a cross-Region read replica of the instance',
    'Enable deletion protection for the instance',
  ]}
  answer={0}>

**Correct: A**

With **automated backups** enabled, RDS uploads transaction logs to S3 every five minutes and can **restore to a specified point in time (PITR)** within the retention period. After an incident, the team restores to a new instance as of just before the error and recovers the data.

- **Multi-AZ**: The standby is replicated synchronously, so the emptied table reaches it at once. It protects against hardware or Availability Zone failure, not against mistaken deletes.
- **Cross-Region read replica**: The operation that empties the table is usually replicated quickly, so the same table would be empty after the replica is promoted.
- **Deletion protection**: It only prevents the DB instance itself from being deleted. It does not stop SQL that empties a table.

AWS documentation: [Restoring a DB instance to a specified time](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html)

</Quiz>

<Quiz
  qnum={32}
  total={65}
  question="A food company runs its ERP system on RDS for MariaDB in the Tokyo Region, and the software vendor supports only MariaDB. If the whole Tokyo Region fails, the company must be able to write to the database in Seoul within 1 hour and lose no more than 5 minutes of data. In normal operation, report queries from the Seoul plant must also read from a local database instead of connecting back to Tokyo. Which solution meets these requirements?"
  options={[
    'Copy snapshots to Seoul every hour with AWS Backup, and restore the database from one in a disaster',
    'Migrate to an Aurora global database, and promote the secondary cluster in Seoul in a disaster',
    'Create a cross-Region read replica in Seoul, and promote it to a standalone database in a disaster',
    'Enable a Multi-AZ deployment in Tokyo, and let the standby in the other Availability Zone take over',
  ]}
  answer={2}>

**Correct: C**

A **cross-Region read replica** serves local reads in Seoul every day, and in a disaster it can be **promoted** to a standalone, writable database while the engine stays MariaDB. Replication is asynchronous. The lag is usually short, but it has to be monitored to confirm that it stays within 5 minutes. After the promotion, the application must connect to the endpoint in Seoul.

- **Cross-Region snapshots**: More than 1 hour of data could be lost, which exceeds the 5-minute limit, and Seoul would have no database to query in normal operation.
- **Aurora global database**: It meets the recovery time and data loss targets, but Aurora is compatible only with MySQL and PostgreSQL, which the vendor does not support.
- **Multi-AZ deployment**: It withstands only the failure of one Availability Zone. If the whole Tokyo Region fails, both instances are down, and Seoul has no database to read from.

AWS documentation: [Working with read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)

</Quiz>

<Quiz
  qnum={33}
  total={65}
  question="An architecture firm is building a test environment for its drawing management system, with all Windows EC2 instances in one Availability Zone. The system uses SMB to reach a shared folder, and NTFS permissions are assigned to Active Directory groups. Both must be the same as in production. The test drawings are copied from production again every night, and if this Availability Zone fails, the test environment can be down for a day or two. The firm wants a managed service to provide the shared folder, does not want to maintain a host for it, and wants the lowest possible cost. Which solution fits best?"
  options={[
    'Use an Amazon EFS file system with the Regional file system type',
    'Use FSx for Windows File Server with the Single-AZ deployment type',
    'Use FSx for Windows File Server with the Multi-AZ deployment type',
    'Use Amazon S3 File Gateway with the SMB file share type',
  ]}
  answer={1}>

**Correct: B**

All instances of the test environment are in one Availability Zone, and being down for a day or two is acceptable if that zone fails, so a **standby file server in a second Availability Zone is not needed**. A **Single-AZ** deployment provides the same SMB access, Active Directory integration, and NTFS permissions at a lower cost than Multi-AZ, and it replaces failed components automatically.

- **EFS Regional**: It uses NFS, does not support Windows instances, and has no NTFS permissions.
- **Multi-AZ deployment**: It has every required feature, but it keeps a standby file server in another Availability Zone, which costs more. It is needed when a production system must keep running if an Availability Zone fails.
- **S3 File Gateway**: It supports SMB and Active Directory, but the gateway runs on an EC2 instance that the firm has to manage, so there would still be a host to maintain.

AWS documentation: [Availability and durability: Single-AZ and Multi-AZ file systems](https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html)

</Quiz>

<Quiz
  qnum={34}
  total={65}
  question="After a claim is approved, the claims system of a property insurer must send an event to three downstream systems: payments, notifications and statistics. No event may be lost while any of them is temporarily offline. Last month the statistics system had a bug that was found only after it had processed thousands of events, and by then the original events were gone. From now on, the company wants to be able to resend events from the past 30 days to a chosen downstream system without the claims system publishing them again. Which two settings should be used together? (Choose TWO)"
  options={[
    'Publish the events to an EventBridge event bus, with rules that send them to one SQS queue per downstream system',
    'Set the message retention period of each downstream SQS queue to the maximum, and enable long polling',
    'Publish the events to an SNS standard topic, with one SQS queue subscribed to it per downstream system',
    'Configure a dead-letter queue (DLQ) for each SNS subscription to collect events that cannot be delivered',
    'Create an archive for the EventBridge event bus, and replay its events to chosen rules when needed',
  ]}
  answer={[0, 4]}>

**Correct: A, E**

With **archive and replay**, EventBridge stores the events that reach the bus. Later the company can pick a time range and replay it only to the rule of the statistics system, without any action by the claims system. Because each rule targets the downstream system's own **SQS queue**, events wait there while that system is offline.

- **Longer queue retention**: A message is deleted from the queue once it has been processed, so a longer retention period does not bring it back, and the maximum is only 14 days.
- **SNS standard topic**: Events wait in the queues while a downstream system is offline, but the topic does not keep events it has already delivered, so they cannot be sent again later.
- **DLQ on the subscriptions**: It keeps only events that could not be delivered to a subscription. The events for the statistics system were delivered successfully, so they would not be there.

AWS documentation: [Amazon EventBridge event buses](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html), [EventBridge archives](https://docs.aws.amazon.com/eventbridge/latest/userguide/encryption-archives.html)

</Quiz>

<Quiz
  qnum={35}
  total={65}
  question="In a three-tier application, all EC2 instances run in one Availability Zone, and the backend is a Single-AZ RDS for PostgreSQL database. If any Availability Zone fails, both the application tier and the data tier must recover automatically without manual intervention. Which TWO changes together meet this requirement? (Choose TWO)"
  options={[
    'Run the EC2 instances in an Auto Scaling group across Availability Zones, behind an ALB',
    'Convert the RDS database to a Multi-AZ deployment, with a standby that takes over',
    'Create an RDS read replica in another Availability Zone, with a CloudWatch alarm',
    'Configure automatic recovery for the EC2 instances, triggered by a CloudWatch alarm',
    'Use AWS Backup to take hourly backups, and copy them to another Region',
  ]}
  answer={[0, 1]}>

**Correct: A, B**

In the application tier, an **Auto Scaling group that spans Availability Zones** replaces lost instances while the ALB sends traffic only to healthy targets. In the data tier, **RDS Multi-AZ** keeps a synchronous standby and switches to it automatically. Neither tier needs manual intervention.

- **Read replica plus alarm**: RDS does not promote a read replica automatically, so someone still has to act after the alarm.
- **EC2 automatic recovery**: It handles hardware problems on a single host. When the Availability Zone fails, the instance stays in that same zone.
- **AWS Backup**: Backups preserve the data, but someone has to start rebuilding instances and restoring the database, and it takes longer.

AWS documentation: [Multi-AZ DB instance deployments](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html)

</Quiz>

<Quiz
  qnum={36}
  total={65}
  question="Six servers that deliver virus signature updates are spread across three Regions. Each has a public IP address, and Route 53 hosts the domain. The old client program can no longer be changed, and it crashes when a DNS response contains more than one IP address. The antivirus vendor wants downloads to be spread roughly evenly across the six servers, and Route 53 must not return a server that has failed. Which two settings should be used together? (Choose TWO)"
  options={[
    'Shorten the TTL of the records for these servers, and set all of them to 30 seconds',
    'Create a health check for each server, and associate it with its record',
    'Create a single simple record that lists the IP addresses of all servers',
    'Create a separate multivalue answer record for each of the servers',
    'Create a separate weighted record for each server, all with the same weight',
  ]}
  answer={[1, 4]}>

**Correct: B, E**

With **weighted records**, Route 53 answers each query with one record, which means one IP address, so the old client keeps working. Equal weights spread the downloads roughly evenly across the six servers. When each record is associated with its own **health check**, Route 53 does not pick a server that has failed.

- **Shorter TTL**: Clients query again sooner, but Route 53 can still return a server that has failed.
- **Simple record**: It returns all of the IP addresses at once, and it cannot leave out individual servers that have failed.
- **Multivalue answer records**: They return several healthy records at a time, here up to six IP addresses, which makes the old client crash. They fit clients that can try another IP address themselves.

AWS documentation: [Weighted routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html), [Route 53 health checks](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html)

</Quiz>

<Quiz
  qnum={37}
  total={65}
  question="The Aurora MySQL cluster of a news website has one writer instance, a db.r7g.4xlarge, and three healthy replicas. The replica for website reads is a db.r7g.2xlarge and the replica for search is a db.r7g.large, both with failover priority tier 1. The replica for analytics is a db.r7g.4xlarge with failover priority tier 3. What is the result if the writer instance suddenly fails?"
  options={[
    'The replica for search becomes the writer',
    'The replica for website reads becomes the writer',
    'The replica for analytics becomes the writer',
    'Aurora recreates the writer and promotes no replica',
  ]}
  answer={1}>

**Correct: B**

Aurora promotes one replica automatically. It compares the **failover priority** first, where a lower number comes first, and if a tier has several replicas it chooses the **largest** one. Tier 1 holds the replicas for website reads and for search, and the former is larger, so it takes over. If the analytics replica, which matches the writer in size, should take over instead, its priority has to be moved ahead of the others first.

- **Replica for search**: It is also in tier 1, but when a tier has several replicas, Aurora chooses the larger one, which is the replica for website reads.
- **Replica for analytics**: It matches the original writer in size, but Aurora compares the priority first, and tier 3 comes after tier 1.
- **Recreating the writer**: Aurora does this only when the cluster has no replicas, and this cluster has three that can be promoted.

AWS documentation: [Fault tolerance for an Aurora DB cluster](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html)

</Quiz>

## Domain 3 · Design High-Performing Architectures (Q38-52)

<Quiz
  qnum={38}
  total={65}
  question="A weather research institute moved its typhoon simulation to AWS. It runs in parallel with MPI on 48 EC2 instances, and the nodes constantly exchange large numbers of small messages. The instances are currently spread across three Availability Zones. Monitoring shows an average CPU utilization of only 30%, and the rest of the time is spent waiting for communication between nodes. Each simulation takes about 3 hours and can be rerun if it fails. Which approach shortens the simulation the most?"
  options={[
    'Put the nodes into a spread placement group across the three Availability Zones, and enable enhanced networking',
    'Switch the nodes to compute optimized instances with a higher clock speed, and keep the current Availability Zones',
    'Move the nodes into a cluster placement group in one Availability Zone, and enable EFA network interfaces',
    'Use Spot Fleet to add more nodes in the three Availability Zones, and mix several instance types',
  ]}
  answer={2}>

**Correct: C**

In tightly coupled computing such as MPI, the bottleneck is usually the latency between nodes. A **cluster placement group** places instances close together within one Availability Zone, and **EFA (Elastic Fabric Adapter)** lets MPI bypass the operating system kernel and use the network interface directly, so both shorten the waiting time. Because a simulation can be rerun, there is no need to spread it across Availability Zones for availability.

- **Spread placement group**: It places nodes on distinct hardware to make simultaneous failures less likely, but messages still cross Availability Zones, so latency does not drop.
- **Higher clock speed**: Only 30% of the CPU is in use, so a faster processor would just spend more of its time waiting for messages.
- **More Spot nodes**: More nodes also means more communication between them, and communication, not compute capacity, is the current bottleneck.

AWS documentation: [Placement groups](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html), [Elastic Fabric Adapter for AI/ML and HPC workloads on Amazon EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/efa.html)

</Quiz>

<Quiz
  qnum={39}
  total={65}
  question="A public API consists of API Gateway and a Java 21 Lambda function deployed as a .zip file. Traffic can surge at any time of day and cannot be predicted. A cold start takes about 6 seconds, mostly spent on framework initialization. The team wants to cut cold starts to about 1 second without paying for idle capacity. Which approach fits best?"
  options={[
    'Enable SnapStart on the function, and publish a new version of the function',
    'Set provisioned concurrency on the function alias, and adjust it on a schedule',
    'Set reserved concurrency on the function, equal to its peak concurrency',
    'Use an EventBridge schedule to invoke the function once every 5 minutes',
  ]}
  answer={0}>

**Correct: A**

**SnapStart** completes initialization when a version is published and takes a snapshot of the execution environment. Later cold starts resume from the snapshot, which typically cuts several seconds to under one second. It works only on published versions, so API Gateway must call that version or an alias that points to it, and it has **no additional charge** for Java managed runtimes. Provisioned concurrency suits traffic that is predictable and cannot tolerate any cold start.

- **Provisioned concurrency on a schedule**: It avoids cold starts, but it is billed for as long as it is configured, and a schedule cannot match surges that cannot be predicted.
- **Reserved concurrency**: It sets aside concurrency for the function and also caps it, but it does not initialize execution environments in advance.
- **Scheduled invocations**: This keeps only a few execution environments warm, so a sudden surge would still hit cold starts.

AWS documentation: [Improving startup performance with Lambda SnapStart](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html)

</Quiz>

<Quiz
  qnum={40}
  total={65}
  question="A video recognition service runs on Amazon ECS, on top of an Auto Scaling group of EC2 GPU instances. When traffic rises, service auto scaling increases the number of tasks from 10 to 30, but about 20 of them cannot be placed because the nodes do not have enough GPUs. The group currently scales on average CPU, and CPU utilization stays around 15% whether the tasks are busy or idle. The team wants the number of nodes to follow the needs of the tasks automatically. Which approach fits best?"
  options={[
    'Switch this service to the Fargate capacity provider, and keep the task definition',
    'Create a capacity provider from this group, and enable managed scaling for it',
    'Lower the average CPU target of this group, and raise its maximum capacity',
    'Raise the maximum number of tasks in service auto scaling, and shorten the cooldown',
  ]}
  answer={1}>

**Correct: B**

A **capacity provider** links the ECS cluster to the Auto Scaling group. With **managed scaling**, ECS works out how many nodes are needed from the resources, including GPUs, that the tasks waiting for placement require, and then adjusts the size of the group. It also scales in when there are fewer tasks, and the CPU metric no longer matters.

- **Fargate capacity provider**: It removes the work of managing nodes, but tasks on Fargate cannot use GPUs.
- **Lower CPU target**: CPU stays around 15% whether the tasks are busy or idle. A target above that level never triggers a scale-out, and a target below it drives the group to its maximum, so neither follows what the tasks need.
- **Higher task maximum**: It only creates more tasks. The number of GPUs on the nodes stays the same, so even more tasks could not be placed.

AWS documentation: [Amazon ECS capacity providers and managed scaling](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/asg-capacity-providers.html), [Working with GPUs on Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-gpu.html)

</Quiz>

<Quiz
  qnum={41}
  total={65}
  question="A PostgreSQL database runs on EC2 and stores its data on a 500 GiB gp2 volume. At peak it needs a sustained 9,000 IOPS with reads and writes of about 8 KiB each, which the current volume cannot deliver. The data will stay under 400 GiB for the next year. The team wants to reach the required performance at the lowest cost. Which approach fits best?"
  options={[
    'Switch to a 500 GiB gp3 volume provisioned with 9,000 IOPS and default throughput',
    'Switch to a 500 GiB gp3 volume provisioned with 9,000 IOPS and 400 MiB/s',
    'Switch to a 500 GiB io2 volume provisioned with 9,000 IOPS',
    'Keep using a gp2 volume, and enlarge it from 500 GiB to 3,000 GiB',
  ]}
  answer={0}>

**Correct: A**

9,000 IOPS at 8 KiB each is about **70 MiB/s**, below the **125 MiB/s** that gp3 includes by default, so only extra IOPS are needed. **gp3** also separates performance from capacity, so the volume does not have to grow. All four options reach the required performance, and this one costs the least.

- **gp3 with extra throughput**: Performance is sufficient, but the workload needs only about 70 MiB/s, so the added throughput is paid for and unused.
- **io2**: Performance is sufficient, but provisioned IOPS cost far more, and nothing in the question calls for its durability and latency class.
- **Larger gp2 volume**: At 3,000 GiB the baseline is exactly 9,000 IOPS, but the team would pay for capacity it does not use.

AWS documentation: [Comparing gp2 and gp3](https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-storage-compare-volume-types.html), [IOPS ranges by EBS volume type](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EbsBlockDevice.html)

</Quiz>

<Quiz
  qnum={42}
  total={65}
  question="A securities firm is moving a self-managed clustered database to AWS. Its four nodes are Nitro-based Linux EC2 instances in the same Availability Zone. The cluster software requires all nodes to attach the same block device, coordinates the writes of the nodes itself, and needs disk latency below 1 millisecond. Which approach fits best?"
  options={[
    'Create one gp3 volume with Multi-Attach enabled, and attach it to all nodes',
    'Create one EFS file system, and mount it on all nodes with the NFS client',
    'Create one io2 volume with Multi-Attach enabled, and attach it to all nodes',
    'Use the NVMe instance store of each node, and replicate data between nodes in software',
  ]}
  answer={2}>

**Correct: C**

**Multi-Attach** lets one volume attach to up to 16 Nitro instances in the same Availability Zone at the same time. Only Provisioned IOPS SSD types such as io1 and io2 support it, and **io2** also delivers latency below 1 millisecond. EBS does not coordinate writes from several instances, so the cluster software has to do it, and this database is able to.

- **gp3 with Multi-Attach**: This volume type does not support Multi-Attach, so it cannot be attached to the four nodes at the same time.
- **EFS file system**: Several nodes can read and write at the same time, but it provides a file interface, while the cluster software needs a block device.
- **Instance store**: Latency is low, but every node uses its own device, while the cluster software requires all nodes to attach the same one.

AWS documentation: [Amazon EBS Multi-Attach](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes-multi.html)

</Quiz>

<Quiz
  qnum={43}
  total={65}
  question="Several hundred EC2 instances are training a fraud detection model for a fintech company. The training program uses the S3 API to read hundreds of millions of objects of about 100 KB each, over and over. The instances are in the same Region as the bucket, and all of them are in one Availability Zone. Profiling shows that the GPUs spend most of their time waiting for S3 Standard to answer read requests, although no requests are throttled. The source data is backed up elsewhere, and the training copy can be regenerated if it is lost. The program can use a different bucket, but the way it reads data cannot be rewritten. The team wants to reduce read latency considerably. Which approach should it use?"
  options={[
    'Import the training data into an FSx for Lustre file system, and mount it on all instances',
    'Rename the training data objects, and distribute them evenly across a larger number of prefixes',
    'Keep the training data in its current bucket, and switch to the S3 Transfer Acceleration endpoint',
    'Copy the training data to an S3 Express One Zone directory bucket in the same Availability Zone',
  ]}
  answer={3}>

**Correct: D**

**S3 Express One Zone** stores data in a single Availability Zone. When it is placed together with the compute resources, read latency stays in the single-digit milliseconds, clearly lower than S3 Standard. It still uses the S3 API, so the program only has to point to the new bucket. The trade-off is that the data exists in one Availability Zone only, and this data can be regenerated.

- **FSx for Lustre**: Its latency is very low and it can be linked to S3, but data is read through file paths, and this program can only use the S3 API.
- **More prefixes**: It raises the number of requests that can be handled per second, which helps against throttling, but a single request does not return any faster.
- **S3 Transfer Acceleration**: It speeds up long-distance transfers between clients and a bucket, while these instances are in the same Region as the bucket.

AWS documentation: [Features of S3 Express One Zone](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-express-one-zone.html), [Performance guidelines and design patterns for S3 Express One Zone](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-express-optimizing-performance-guidelines-design-patterns.html)

</Quiz>

<Quiz
  qnum={44}
  total={65}
  question="An animation studio runs 200 Linux render nodes that share one EFS file system. Finished files are moved away right after rendering, so the file system always holds about 400 GiB of data. Rendering never stops, and together the nodes write 90 to 100 MiB/s continuously. The file system uses the Bursting throughput mode, and writes slow down noticeably once the burst credits are used up. The studio wants to reach the required throughput reliably at the lowest possible cost. Which approach fits best?"
  options={[
    'Keep the Bursting mode, and move cold files to the IA storage class with lifecycle management',
    'Change the throughput mode to Elastic, and keep the current performance mode',
    'Keep the Bursting mode, and recreate the file system with the Max I/O performance mode',
    'Change the throughput mode to Provisioned, sized for the peak write rate',
  ]}
  answer={3}>

**Correct: D**

The Bursting mode has a baseline of 50 KiB/s per GiB, so 400 GiB × 50 KiB/s is only about **20 MiB/s**, which cannot sustain 90 to 100 MiB/s. The load here is steady all day and the requirement is known, which suits the **Provisioned** mode with 100 MiB/s. Its cost depends on the provisioned amount and does not grow with the data transferred.

- **Moving files to IA**: It lowers the storage cost. The Bursting baseline is based on the data in the Standard storage class, so moving files out would lower it even further.
- **Elastic mode**: It reaches the required throughput, but it is billed by the amount of data transferred and suits loads that are spiky or hard to predict. With writes running all day, it would cost far more.
- **Max I/O performance mode**: The baseline throughput still depends on the amount of data, and 400 GiB provides only about 20 MiB/s, so the burst credits would still run out.

AWS documentation: [Amazon EFS performance and throughput modes](https://docs.aws.amazon.com/efs/latest/ug/performance.html)

</Quiz>

<Quiz
  qnum={45}
  total={65}
  question="The profile page of a social app lists a user's friends and the dates they became friends. Every query uses only the user ID to find direct friends and never goes on to friends of friends. The data contains billions of friend relationships that are added and removed all the time. It is stored in Aurora MySQL today, which struggles at peak. The new database must handle 500,000 queries per second at peak with latency in single-digit milliseconds, and the team does not want to manage the size or number of instances. To which service should the team move this relationship data?"
  options={[
    'Amazon Redshift',
    'Amazon DynamoDB',
    'Amazon Neptune',
    'Amazon OpenSearch Service',
  ]}
  answer={1}>

**Correct: B**

Every query reads a range of items by a **known user ID**, and there are no relationships to follow level by level. In **Amazon DynamoDB**, with the user ID as the partition key and the friend ID as the sort key, a Query returns the friend list of a user. The data is spread over many partitions, so latency stays in single-digit milliseconds at hundreds of thousands of queries per second, and there are no instances to manage.

- **Redshift**: It is a data warehouse for scanning and aggregating large amounts of data. It does not suit hundreds of thousands of online queries per second with latency in single-digit milliseconds.
- **Neptune**: It excels at following relationships level by level, such as recommending friends of friends. Here every query covers one level, so a graph adds nothing, and a cluster with at most 15 read replicas would struggle with 500,000 queries per second.
- **OpenSearch Service**: It is strong at full-text search and filtering, but it does not suit the role of a primary database that serves hundreds of thousands of lookups by ID per second.

AWS documentation: [Querying tables in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html), [Primary key in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html)

</Quiz>

<Quiz
  qnum={46}
  total={65}
  question="A manufacturing group has 40 plants with about 300 devices each. Every device uploads one reading of about 500 bytes per minute, and several devices often upload within the same second. The readings will be stored in DynamoDB and are not modified after they are written. The monitoring screen has only one query: list the readings of all devices in one plant from the last 5 minutes, sorted by time. The team wants each screen refresh to send only one Query. How should the primary key of the table be designed?"
  options={[
    'Partition key: device ID; sort key: timestamp#plant ID',
    'Partition key: plant ID; sort key: timestamp#device ID',
    'Partition key: plant ID; sort key: device ID#timestamp',
    'Partition key: timestamp; sort key: plant ID#device ID',
  ]}
  answer={1}>

**Correct: B**

A Query must name **a single partition key value**, and a range condition works only on the **sort key**. The screen always queries one plant, so the plant ID is the partition key. The sort key starts with the timestamp, which makes it possible to fetch the last 5 minutes directly in time order, and ends with the device ID, which keeps readings from the same moment from overwriting each other. Five minutes hold about 300 × 5 = 1,500 readings, or about 750 KB, below the 1 MB limit of a single Query. Each plant writes only about 5 readings per second, so no hot partition forms.

- **Device ID as the partition key**: This suits looking up the history of a single device. This screen shows a whole plant, so every refresh would need one Query for each of the 300 devices.
- **Sort key starting with the device ID**: Readings would be sorted by device first and by time second. To get all devices for a time range, the whole history of the plant would have to be read and then filtered, which soon takes more than one Query.
- **Timestamp as the partition key**: A Query accepts only one value for the partition key, not a range, so every timestamp in the 5 minutes would need its own Query. Writes from the same moment would also be concentrated on one partition key value.

AWS documentation: [Querying tables in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html), [DynamoDB primary keys and core components](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html)

</Quiz>

<Quiz
  qnum={47}
  total={65}
  question="An e-commerce company stores its data in DynamoDB, and two kinds of reads occur during flash sales. Product pages must show the latest remaining quantity with no staleness. The checkout process repeatedly reads shipping fee and tax settings in high volume; this data changes only a few times a day and can be briefly stale, but the team wants to cut its read latency from milliseconds to microseconds. Which TWO actions together meet these requirements? (Choose TWO)"
  options={[
    'Product pages use strongly consistent reads directly against DynamoDB',
    'Checkout uses eventually consistent reads through a DAX cluster',
    'Product pages use eventually consistent reads through a DAX cluster',
    'Checkout uses strongly consistent reads through a DAX cluster',
    'Switch the table to on-demand capacity mode with no maximum throughput',
  ]}
  answer={[0, 1]}>

**Correct: A, B**

The remaining quantity must be the latest value, so it needs **strongly consistent reads** directly against DynamoDB. Shipping fees and tax rates rarely change, which suits **DAX**, a cache built for DynamoDB: eventually consistent reads that hit the cache return in microseconds.

- **Eventually consistent reads for product pages**: The cache can return an outdated quantity, which violates the requirement for no staleness.
- **Strongly consistent reads for checkout**: DAX passes strongly consistent reads through to DynamoDB and does not cache the results, so latency stays in milliseconds.
- **On-demand capacity mode**: It reduces throttling caused by insufficient capacity, but each read still takes milliseconds.

AWS documentation: [DAX and DynamoDB consistency models](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.consistency.html), [Evaluating the suitability of DAX](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/evaluate-dax-suitability.html)

</Quiz>

<Quiz
  qnum={48}
  total={65}
  question="A multiplayer game receives tens of thousands of score updates per second and must return the current top 100 players at any time with latency of about 1 millisecond. Game servers also synchronize events in real time through publish/subscribe. If any Availability Zone fails, the service must fail over automatically and keep its existing data, although losing the last few updates is acceptable. The team wants a single managed service for all of this. Which option fits best?"
  options={[
    'ElastiCache (Valkey or Redis OSS) with Multi-AZ automatic failover enabled',
    'ElastiCache (Memcached) with cluster nodes spread across Availability Zones',
    'DynamoDB with a DAX cluster whose nodes are spread across Availability Zones',
    'Aurora with Aurora Replicas and automatic failover across Availability Zones',
  ]}
  answer={0}>

**Correct: A**

Valkey and Redis OSS have built-in **sorted sets**, which suit leaderboards, and support **publish/subscribe**. With Multi-AZ automatic failover, a replica in another Availability Zone takes over when the primary node fails and keeps the existing data. Replication is asynchronous by default, so the last few updates can be lost.

- **Memcached**: Spreading nodes is not replication, so data on a failed node is lost. It also lacks sorted sets and publish/subscribe.
- **DynamoDB with DAX**: DAX caches query results and can return outdated rankings after scores change, while querying DynamoDB directly takes several milliseconds. There is also no publish/subscribe.
- **Aurora**: A relational database can hardly keep ranking queries near 1 millisecond under tens of thousands of updates per second.

AWS documentation: [Comparing Valkey, Memcached, and Redis OSS](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/SelectEngine.html), [Minimizing ElastiCache downtime with Multi-AZ](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/AutoFailover.html)

</Quiz>

<Quiz
  qnum={49}
  total={65}
  question="A video platform delivers its on-demand videos through CloudFront. Video segments never change after they are published, and the origin server already sets a cache time of 30 days in Cache-Control, yet the cache hit ratio is only 9%. A segment URL looks like /1080p/seg07.ts?r=home&t=8f3c. The resolution is part of the path, r records the page from which the viewer opened the video, and the player generates t at random for each playback. Both parameters are only for the player's own statistics, and the origin returns the same file whatever their values are. The current cache policy includes all query strings. Which approach raises the hit ratio the most?"
  options={[
    'Enable Origin Shield and select the Region that is closest to the origin',
    'Extend the default and maximum TTL in the cache policy to 365 days',
    'Switch the cache behavior to the managed cache policy CachingOptimized',
    'Create a custom cache policy with only the r parameter in the cache key',
  ]}
  answer={2}>

**Correct: C**

Neither r nor t affects the file that is returned, so the cache key **needs no query strings at all**. The cache key of the managed policy **CachingOptimized** contains no query strings or cookies, so all viewers who request a segment share one cached copy, and the cache time still follows the origin's Cache-Control at 30 days. The principle is to include in the cache key only the values that affect the response.

- **Origin Shield**: It sends the origin requests of all regional caches through one extra caching layer, but t creates a new cache key for every playback, so that layer would not find a cached segment either.
- **Longer TTL**: t creates a new cache key for every playback, so earlier cached copies are never used again, no matter how long they are kept.
- **Custom policy with only r**: It leaves out t, so the hit ratio would rise sharply, but the same file would still be cached once for every value of r, so the ratio is not the highest possible. Including r would be needed only if it affected the content.

AWS documentation: [Using managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html), [Controlling the cache key](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html)

</Quiz>

<Quiz
  qnum={50}
  total={65}
  question="A brokerage's order gateway uses a custom TCP protocol and runs in the Tokyo and Singapore Regions, each behind an NLB. Client firewalls can allow only a few fixed IP addresses. The company also wants clients worldwide to enter the AWS backbone at a nearby location, and wants failover within one minute if a Region fails, regardless of client-side DNS caching. Which approach fits best?"
  options={[
    'Use AWS Global Accelerator to reach the load balancers in both Regions',
    'Use a CloudFront distribution to reach the load balancers in both Regions',
    'Use Route 53 latency routing to reach the load balancers in both Regions',
    'Use Route 53 failover routing to reach the load balancers in both Regions',
  ]}
  answer={0}>

**Correct: A**

**Global Accelerator** provides fixed anycast IP addresses. Clients enter the AWS backbone at the nearest edge location, over TCP or UDP. When the endpoints in one Region become unhealthy, traffic typically moves to the healthy Region within a minute while the IP addresses stay the same, so DNS caching does not matter.

- **CloudFront**: It handles HTTP-based traffic and cannot proxy a custom TCP protocol.
- **Route 53 latency routing**: Failover depends on DNS and is affected by client caching, and traffic crosses the public internet before it reaches the Region.
- **Route 53 failover routing**: Failover depends on DNS, and a shorter TTL does not guarantee that clients update right away. In normal operation all traffic goes to the primary Region, so clients do not connect nearby.

AWS documentation: [CloudFront compared with Global Accelerator](https://aws.amazon.com/compare/cloudfront-and-global-accelerator/), [Well-Architected: highly available public endpoints](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel_planning_network_topology_ha_conn_users.html)

</Quiz>

<Quiz
  qnum={51}
  total={65}
  question="An advertising platform receives click events with Kinesis Data Streams. The stream has 20 shards, and the amount of data written to it is about half of the limit. Since the number of consumer applications grew from two to five, each consumer reads new events about 1 second late on average and often hits read throttling. All of them read the same stream with GetRecords. The platform requires each consumer to receive new events within 200 milliseconds and to be able to reread the events of the past 24 hours at any time. Which approach fits best?"
  options={[
    'Replace the stream with an SNS topic that fans out to SQS queues',
    'Switch the stream from provisioned to on-demand capacity mode',
    'Double the number of shards in the stream with UpdateShardCount',
    'Register each consumer as an enhanced fan-out consumer',
  ]}
  answer={3}>

**Correct: D**

With GetRecords, all consumers **share the read limit of each shard**: 5 calls and 2 MB per second. Five consumers can each read only about once per second, which explains the delay of about 1 second. Each shard is written to at about 0.5 MB/s, so five copies add up to 2.5 MB/s, which is also over the limit. **Enhanced fan-out** gives every consumer its own 2 MB/s per shard and pushes the data to it, with an average delay of about 70 milliseconds. The events stay in the stream and can be reread.

- **SNS fan-out to SQS**: Each consumer gets its own copy of every message with low delay, but messages are deleted after processing, so the events of the past 24 hours cannot be reread at any time.
- **On-demand capacity mode**: It adjusts the number of shards to the traffic automatically, but the consumers still share the read limit of each shard, so the delay does not drop to 200 milliseconds.
- **More shards**: The data read from each shard would drop below the limit and throttling would decrease, but each shard still accepts only 5 GetRecords calls per second, shared by five consumers, so the delay stays at about 1 second.

AWS documentation: [Develop enhanced fan-out consumers with dedicated throughput](https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html), [Kinesis Data Streams quotas and limits](https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html)

</Quiz>

<Quiz
  qnum={52}
  total={65}
  question="A SaaS company stores two years of activity records for 300 customers in S3 as uncompressed JSON. The data adds up to 30 TB, and each record has 90 fields. When support staff query it with Athena, they always specify one customer, cover the full two years, and look at only 6 of the fields. Today every query scans all of the data and takes several minutes. Which two changes together reduce the amount of data scanned per query the most? (Choose TWO)"
  options={[
    'Partition the table by the ID of the customer',
    'Compress the existing JSON files with gzip',
    'Convert the files from JSON to Parquet format',
    'Partition the table by the date of the record',
    'Buy provisioned capacity for the workgroup',
  ]}
  answer={[0, 2]}>

**Correct: A, C**

With the table **partitioned** by customer ID, each query reads the data of only one customer, on average 30 TB ÷ 300 = 100 GB. Converting the files to Parquet, a **columnar format**, then makes it possible to read only 6 of the 90 fields, and the files are compressed as well. The partition key should be **a field that every query filters on**. Date is the most common choice, but it does not help here.

- **JSON compressed with gzip**: The files get smaller, but JSON stores whole records, so every query still reads all 90 fields. It saves less scanning than a columnar format.
- **Partitioning by date**: Every query covers the full two years, so no date can be skipped. Partitioning by date suits queries that look at only a few days or weeks.
- **Provisioned capacity**: It provides dedicated compute resources and can reduce queuing, but the amount of data scanned per query stays the same.

AWS documentation: [Using Parquet with Athena](https://docs.aws.amazon.com/athena/latest/ug/parquet.html), [Partitions and partition projection in Athena](https://docs.aws.amazon.com/athena/latest/ug/partition-projection.html)

</Quiz>

## Domain 4 · Design Cost-Optimized Architectures (Q53-65)

<Quiz
  qnum={53}
  total={65}
  question="A game company runs its servers all year on the m7i family in us-east-1, with both Linux and Windows instances. The instance family and Region will not change over the next year, but instance sizes and the mix of the two operating systems change often. The company is willing to make a one-year commitment and wants the deepest discount that still applies automatically after these changes. Which purchasing option fits best?"
  options={[
    'One-year EC2 Instance Savings Plans',
    'One-year Compute Savings Plans',
    'One-year Convertible Reserved Instances',
    'One-year Standard Reserved Instances',
  ]}
  answer={0}>

**Correct: A**

**EC2 Instance Savings Plans** commit to an hourly spend on one instance family in one Region. The discount applies automatically across that family's sizes, operating systems, and tenancy. When the family and Region stay fixed, it is deeper than with Compute Savings Plans.

- **Compute Savings Plans**: They also apply automatically and allow changes of family and Region, plus Fargate and Lambda, but the discount is lower and the question does not need that flexibility.
- **Convertible Reserved Instances**: The discount is lower, and a change of operating system requires a manual exchange.
- **Standard Reserved Instances**: The discount is comparable, but each one is tied to an operating system, and only regional Linux reservations apply across sizes automatically.

AWS documentation: [Savings Plans compared with Reserved Instances](https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-ris.html)

</Quiz>

<Quiz
  qnum={54}
  total={65}
  question="An actuarial team runs analysis software on a Linux EC2 instance with 64 GiB of memory and uses it only on weekdays from 9:00 to 18:00. After the software starts, it takes about 40 minutes to load the data into memory. The team also keeps unfinished models in memory and continues adjusting them the next day, so the instance currently runs around the clock. The company wants to save the compute cost outside working hours and wants the team to be back at the state of the previous day within a few minutes every morning. Which approach fits best?"
  options={[
    'Keep the instance running around the clock and buy a one-year EC2 Instance Savings Plan',
    'Create an AMI and terminate the instance after work, then recreate it from the AMI before work',
    'Put the existing instance on a schedule that stops it after work and starts it before work',
    'Recreate the instance with hibernation enabled, hibernate it after work, and start it before work',
  ]}
  answer={3}>

**Correct: D**

**Hibernation** saves the contents of memory to the EBS root volume and then shuts the instance down. At the next start, the contents are loaded back into memory, and the programs continue where they left off. While the instance is hibernated, there is **no charge for instance usage**, but EBS storage is still billed. The feature can be enabled only when an instance is launched, which is why the instance has to be recreated first.

- **Savings Plan**: The working state is kept and the rate is lower, but all 168 hours of the week are paid for while only 45 are used.
- **Recreating from an AMI**: An AMI captures only the disks, not the memory. After the instance is recreated, the data has to be loaded again and the unfinished models are gone.
- **Scheduled stop and start**: Stopping clears the memory, so the unfinished models would be lost and the data would take 40 minutes to load again. This suits instances whose memory state does not matter.

AWS documentation: [Hibernate your Amazon EC2 instance](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html), [Prerequisites for EC2 instance hibernation](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html)

</Quiz>

<Quiz
  qnum={55}
  total={65}
  question="A SaaS company must keep 80 TB of original customer files for five years. The files cannot be regenerated and must survive the loss of a single Availability Zone. Most files are read about once a month, and reads must begin responding within milliseconds. The company wants the lowest combined cost of storage and retrieval. Which S3 storage class should it choose?"
  options={[
    'S3 Standard-IA',
    'S3 One Zone-IA',
    'S3 Glacier Instant Retrieval',
    'S3 Glacier Flexible Retrieval',
  ]}
  answer={0}>

**Correct: A**

**S3 Standard-IA** suits data read about once a month that still needs millisecond access, and it stores data across multiple Availability Zones. Storage costs less than S3 Standard, with a separate charge per GB retrieved.

- **S3 One Zone-IA**: It costs less, but data sits in one Availability Zone and is lost if that zone is destroyed, so it does not suit files that cannot be regenerated.
- **S3 Glacier Instant Retrieval**: It also offers millisecond access and cheaper storage, but retrieval costs more. AWS recommends it for data read about once a quarter; with monthly reads, the extra retrieval charge exceeds the storage savings.
- **S3 Glacier Flexible Retrieval**: Retrieval takes minutes to hours, which misses the millisecond requirement.

AWS documentation: [Amazon S3 storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html), [S3 Glacier storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html)

</Quiz>

<Quiz
  qnum={56}
  total={65}
  question="Every month, a hospital puts a full backup of its imaging system into S3. The backups must be kept for seven years and are normally never read. The disaster recovery plan states that after a disaster is declared, the latest backup must be available for download within 6 hours. As long as this limit is met, the hospital wants the lowest storage cost for the backups. Which S3 storage class should the backups use?"
  options={[
    'S3 Glacier Instant Retrieval',
    'S3 Glacier Deep Archive',
    'S3 Glacier Flexible Retrieval',
    'S3 Standard-IA',
  ]}
  answer={2}>

**Correct: C**

Standard retrieval from **S3 Glacier Flexible Retrieval** typically finishes within **3 to 5 hours**, which meets the 6-hour limit. Among the classes that are fast enough, it has the lowest storage price. When choosing an archive class, first check **how long the data can wait**, and then compare prices.

- **S3 Glacier Instant Retrieval**: It returns data within milliseconds and meets the limit, but its storage price is higher, and these backups can wait a few hours.
- **S3 Glacier Deep Archive**: It has the lowest storage price, but standard retrieval takes up to 12 hours and bulk retrieval up to 48 hours, which misses the 6-hour limit.
- **S3 Standard-IA**: The data can be read at any time, but the storage price is far higher than that of the archive classes. It suits data that is read about once a month and needed immediately.

AWS documentation: [S3 Glacier storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html), [Restoring archived objects and retrieval options](https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects.html)

</Quiz>

<Quiz
  qnum={57}
  total={65}
  question="Couriers of a food delivery platform upload about 2 TB of proof-of-delivery photos to S3 Standard every day, at about 3 MB per photo. Customer service and billing systems read the photos repeatedly during the first 30 days after upload and do not read them after that. Under the privacy policy, a lifecycle rule deletes all photos after 40 days. The team wants the lowest total storage cost for these photos. Which approach fits best?"
  options={[
    'Move the photos to S3 Glacier Instant Retrieval after 30 days',
    'Move the photos to S3 Standard-IA after 30 days',
    'Keep the photos in S3 Standard until they are deleted',
    'Upload the photos to S3 Intelligent-Tiering from the start',
  ]}
  answer={2}>

**Correct: C**

If the photos were moved on day 30 and deleted on day 40, they would spend only 40 − 30 = 10 days in the new class, but Standard-IA has a **minimum storage duration** and charges for at least 30 days. Its price is about half that of Standard, so 30 days of it still cost more than 10 days of Standard. **Staying in S3 Standard** is therefore the cheapest choice.

- **Glacier Instant Retrieval**: Its minimum storage duration is 90 days. The photos would be deleted 10 days after the move but still be charged for the full 90 days.
- **Standard-IA**: The photos would stay for only 10 more days but be charged for at least 30, plus a transition request fee. It pays off when data stays for several months after the move.
- **Intelligent-Tiering**: Objects move to a cheaper tier only after 30 consecutive days without access. These photos are read repeatedly for 30 days and deleted on day 40, so they never reach that tier, and a monitoring fee is added.

AWS documentation: [Constraints and considerations for lifecycle transitions](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html), [S3 storage classes and minimum storage durations](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)

</Quiz>

<Quiz
  qnum={58}
  total={65}
  question="A data processing cluster in private subnets reads about 20 TB per day from S3 in the same Region. All traffic currently passes through a NAT gateway, and NAT data processing charges have become the largest item on the bill. The instances cannot have public IP addresses, and the company has no need to reach S3 from its data center. Which approach reduces cost the most?"
  options={[
    'Create a gateway endpoint for S3, and update the subnet route tables',
    'Create an interface endpoint for S3, and enable private DNS names',
    'Deploy a NAT gateway in each Availability Zone, and update the route tables',
    'Replace the NAT gateway with NAT instances, and update the route tables',
  ]}
  answer={0}>

**Correct: A**

A **gateway endpoint for S3** uses the route table to send traffic straight to S3 without passing through the NAT gateway, and the endpoint itself has **no additional charge**, so the NAT processing cost for 20 TB per day disappears.

- **Interface endpoint**: Traffic also avoids NAT, but the endpoint is billed. It suits access to S3 from a data center or from a VPC in another Region.
- **One NAT gateway per Availability Zone**: It only reduces cross-AZ transfer charges. The NAT data processing charge remains.
- **NAT instances**: This avoids the processing charge but adds instance costs, plus the work of scaling, patching, and keeping them available.

AWS documentation: [Gateway endpoints for Amazon S3](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html)

</Quiz>

<Quiz
  qnum={59}
  total={65}
  question="A property management company runs 24 small internal services on ECS. Each service has its own ALB, domain name, and HTTPS certificate, and traffic is low for all of them. On the bill, the hourly charges of these 24 ALBs are already higher than the compute cost of the containers. Users must be able to keep connecting with the existing domain names, and the code of the services will not change. Which approach reduces the cost the most?"
  options={[
    'Replace every ALB with its own NLB that forwards to the service',
    'Combine them into one ALB that forwards to each service by host name rules',
    'Combine them into one ALB that forwards to each service by path rules',
    'Keep every ALB but reduce its Availability Zones from three to two',
  ]}
  answer={1}>

**Correct: B**

The hourly charge applies **to every ALB**, so with low traffic this fixed charge makes up most of the cost. A single ALB can use **host header rules** to forward requests for different domains to their own target groups, and its listener can hold several certificates. The 24 domains can therefore share one ALB, which saves the fixed charge of the other 23.

- **NLBs**: An NLB is also charged by the hour for each load balancer. There would still be 24 of them, so the fixed charges remain.
- **One ALB with path rules**: The URLs of every service start at the root path of its own domain, so the path alone does not show which service is meant. Using paths would require changes to the URLs and the code.
- **Fewer Availability Zones**: The hourly charge of an ALB does not depend on how many Availability Zones it uses, so the cost of the 24 ALBs stays the same.

AWS documentation: [Listeners for your Application Load Balancers](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html), [SSL certificates for your Application Load Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/https-listener-certificates.html)

</Quiz>

<Quiz
  qnum={60}
  total={65}
  question="The finance team of a media group wants to load AWS costs into its own Redshift data warehouse and calculate margins together with the revenue of each channel. The team needs the hourly cost of every individual resource in all services, including the Savings Plans cost amortized to each resource, and must keep it for three years for audits. The data must be updated automatically every day, and the team wants to write as little code as possible. Which solution meets these requirements?"
  options={[
    'Create an AWS Budgets report that emails the spending of each service daily',
    'Call the Cost Explorer API from Lambda every day and write to an S3 bucket',
    'Create a CUR 2.0 export in AWS Data Exports that is delivered to an S3 bucket',
    'Activate cost allocation tags and group the costs by tag in Cost Explorer',
  ]}
  answer={2}>

**Correct: C**

**CUR 2.0** is the most detailed cost data that AWS provides. With hourly granularity and resource IDs selected, each row holds the usage and cost of one resource in one hour, and the amortized Savings Plans cost is included. After a single setup in **AWS Data Exports**, the latest data is delivered to S3 regularly and can then be loaded into Redshift. The files are in the company's own bucket, so keeping them for three years is no problem.

- **AWS Budgets report**: The report contains only a summary of budgets and spending, without details for individual resources, so it cannot be used to calculate margins in the data warehouse.
- **Cost Explorer API**: Cost Explorer offers hourly resource-level data only for EC2 instances, and daily data at best for other services. The code would also have to be written and maintained.
- **Cost allocation tags**: This shows how much each channel spends, but only as aggregated charts, without hourly details for each resource, and nothing is delivered to the data warehouse.

AWS documentation: [What is AWS Data Exports?](https://docs.aws.amazon.com/cur/latest/userguide/what-is-data-exports.html), [Data Exports table dictionary](https://docs.aws.amazon.com/cur/latest/userguide/de-table-dictionary.html)

</Quiz>

<Quiz
  qnum={61}
  total={65}
  question="A ticketing group uses AWS Organizations with consolidated billing and keeps the default discount sharing. Last year, the booking department bought three-year Standard Reserved Instances for the m5 family. This year, all of its systems moved to the Graviton-based m8g family, so the Reserved Instances sit unused, with 26 months left until they expire. No other account in the group uses m5 or plans to. Which approach reduces the waste the most?"
  options={[
    'Split them into smaller instance sizes within the m5 family',
    'Sell the remaining term in the Reserved Instance Marketplace',
    'Exchange them for Convertible Reserved Instances of the m8g family',
    'Let other accounts in the group use the discount through consolidated billing',
  ]}
  answer={1}>

**Correct: B**

A **Standard Reserved Instance** cannot be changed to another family, and the group has no m5 usage to which the discount could apply, so the rest of the term is useful only to someone else. After registering as a seller, the group can sell the remaining 26 months to another AWS customer in the **Reserved Instance Marketplace**. The buyer takes over the rest of the term, which reduces the loss from the unused commitment.

- **Splitting into smaller sizes**: Standard Reserved Instances can be split into smaller sizes, but they would still apply only to the m5 family, and the group has no m5 usage left.
- **Exchange for m8g**: Only Convertible Reserved Instances can be exchanged for another family, and the booking department bought Standard ones.
- **Use by other accounts**: Discount sharing is already on, but no other account uses m5, so there is no usage to which the remaining discount could apply.

AWS documentation: [Sell in the Reserved Instance Marketplace](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html), [Amazon EC2 Reserved Instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-reserved-instances.html)

</Quiz>

<Quiz
  qnum={62}
  total={65}
  question="A company runs two Aurora PostgreSQL databases, both on On-Demand instances. The registration database is used only during the few days each quarter when registration is open and has no connections the rest of the time; after an idle period, waiting up to about a minute for the first connection is acceptable. The analytics database ingests data and produces reports around the clock with a steady load, and its instance type will not change for the next year. The team wants to cut compute costs for both. Which TWO actions fit best? (Choose TWO)"
  options={[
    'Move the registration database to Aurora Serverless v2 with a minimum of 0 ACUs',
    'Buy one-year reserved DB instances for the analytics database',
    'Move the analytics database to Aurora Serverless v2 with a minimum of 0 ACUs',
    'Buy one-year reserved DB instances for the registration database',
    'Change the storage configuration of both databases to Aurora I/O-Optimized',
  ]}
  answer={[0, 1]}>

**Correct: A, B**

The registration database sits idle for most of the quarter. On **Aurora Serverless v2** with a minimum of **0 ACUs**, it pauses automatically when there are no connections, and compute is not billed while it is paused. After more than 24 hours paused, resuming can take 30 seconds or longer, which fits the wait of about a minute that the team accepts. The analytics database runs around the clock on a fixed instance type, so **reserved DB instances** earn a discount.

- **Serverless v2 for analytics**: It is busy around the clock and would never pause. For a steady load, paying per ACU usually costs more than reserved instances.
- **Reserved instances for registration**: That commits to paying all year for a database that is used only a few days each quarter.
- **Aurora I/O-Optimized**: It saves I/O charges for I/O-intensive workloads. Instance prices are actually higher, so it does not cut compute costs.

AWS documentation: [Auto-pause and resume in Aurora Serverless v2](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html)

</Quiz>

<Quiz
  qnum={63}
  total={65}
  question="Last month, road construction cut the Direct Connect line between a logistics company's data center and AWS, and the warehouse systems were down for six hours. This 1 Gbps line is the only connection between the data center and AWS. Management requires that if the line fails again, critical systems regain their connection automatically within a few minutes. While the backup is in use, about 200 Mbps is enough and higher latency is acceptable, but the backup connection must cost as little as possible in normal operation. Which approach fits best?"
  options={[
    'Order a second connection at the same location and form a LAG',
    'Order a second connection at a different Direct Connect location',
    'Create a Site-to-Site VPN connection with BGP dynamic routing',
    'Create a second private virtual interface on the existing connection',
  ]}
  answer={2}>

**Correct: C**

A **Site-to-Site VPN** connection runs over the internet and is charged only by the hour and for data transfer, so in normal operation it costs far less than a second line. One standard tunnel supports up to 1.25 Gbps, which is enough for 200 Mbps. When both paths advertise the same networks through **BGP**, AWS prefers Direct Connect and switches to the VPN automatically when the line fails.

- **LAG at the same location**: The second line is paid for all the time. All lines in a LAG also end at the same AWS device in the same location, so they fail together if the device or the location fails.
- **Second line at another location**: Bandwidth and latency would be more stable during a failure, but the second line and its port are paid for all the time, which does not meet the lowest-cost requirement.
- **Second virtual interface**: A virtual interface is only a logical channel on the same physical line, so it fails together with the line.

AWS documentation: [What is AWS Site-to-Site VPN?](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html), [What is AWS Direct Connect?](https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html)

</Quiz>

<Quiz
  qnum={64}
  total={65}
  question="A consulting company reviews its EBS costs and finds two large items. The first is 400 gp2 volumes on development hosts. Each volume is 500 GiB, handles mostly random reads and writes, and peaks at about 1,200 IOPS and 60 MiB/s. The second is the snapshots of finished projects. One snapshot is kept for each volume, and the original volumes have been deleted. By contract, the snapshots must be kept for five more years. They are almost never restored, and a restore can wait three days. The company wants to lower the cost without changing performance or the retention period. Which two actions fit best? (Choose TWO)"
  options={[
    'Move the project snapshots to Deep Archive with an S3 lifecycle rule',
    'Change the volumes of the development hosts from gp2 to st1',
    'Change the volumes of the development hosts from gp2 to gp3',
    'Delete snapshots older than one year with Data Lifecycle Manager',
    'Move the project snapshots to EBS Snapshots Archive',
  ]}
  answer={[2, 4]}>

**Correct: C, E**

**gp3** costs less per GiB than gp2 and includes 3,000 IOPS and 125 MiB/s by default, which covers 1,200 IOPS and 60 MiB/s. The type can be changed while a volume is in use. **EBS Snapshots Archive** has a far lower storage price than the standard tier, and a restore takes up to 72 hours, which is within the three days that the company can wait. It stores each snapshot as a full copy, so it pays off most when only one snapshot is left for each volume, as here.

- **S3 lifecycle rule**: EBS snapshots are managed by AWS and do not appear in the company's own S3 buckets, so a lifecycle rule cannot be applied to them.
- **st1**: Its price per GiB is lower, but it is an HDD type for large sequential reads and writes. A 500 GiB volume has a baseline of only about 20 MiB/s and cannot handle 1,200 random IOPS.
- **Deleting snapshots after one year**: By contract, the snapshots must be kept for five more years, so deleting them after one year would break the retention period.

AWS documentation: [Archive Amazon EBS snapshots](https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-archive.html), [Amazon EBS volume types](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html)

</Quiz>

<Quiz
  qnum={65}
  total={65}
  question="A 3 TB DynamoDB table holds the call records of a telecom company for the past two years. It uses the Standard table class and provisioned capacity. A record is written after every call, and the billing and support systems query the table all day and need a response within a few milliseconds for any record. Read and write traffic has long been steady, utilization of the provisioned capacity stays at about 70%, and no significant change is expected for at least two years. Last month, storage made up 15% of the cost of this table, and reads and writes made up 85%. Which approach lowers the cost the most?"
  options={[
    'Change the table class to DynamoDB Standard-IA',
    'Export old records to S3 and delete them from the table with TTL',
    'Change the capacity mode from provisioned to on-demand',
    'Buy one year of reserved read and write capacity',
  ]}
  answer={3}>

**Correct: D**

Reads and writes make up 85% of the cost, and the traffic is steady and will stay so for at least two years, so a one-year commitment in return for a lower rate fits. **Reserved capacity** is a discount on **provisioned capacity**. Neither the table nor the application has to change, and any capacity above the reserved amount is billed at the standard provisioned rate.

- **Standard-IA table class**: Its storage price is lower, but its read and write prices are higher, so with storage at only 15% the total cost would go up. It suits tables where storage is the main cost.
- **Export to S3 and delete with TTL**: It can save at most the 15% spent on storage, and once old records leave the table, the systems can no longer read them within a few milliseconds.
- **On-demand capacity mode**: It charges for each read and write and suits traffic that is hard to predict. With steady traffic and 70% utilization of the provisioned capacity, it would cost more.

AWS documentation: [DynamoDB provisioned capacity mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html), [DynamoDB table classes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.TableClasses.html)

</Quiz>

</ExamMode>

---

🎉 With both mock exams done, your readiness has had a full workout! Go back to the matching domain articles and the Hands-on Labs to shore up anything you missed, then skim the [Exam Cram Sheet](./cram.md) once more and check the [Exam Day guide](./exam-day.md) before the exam. Keep your pace, trust your prep — good luck passing SAA-C03 on the first try!
