---
sidebar_position: 8
title: Practice Questions
---

# Domain 1 Practice Questions (official-exam style)

Pick your answer first, then click **Show answer & explanation**. This page mirrors the SAA-C03 exam style: **scenario-based stems**, options that are all plausible AWS services (distractors are never obviously wrong), and deliberate **qualifiers** like "MOST securely / with the LEAST operational overhead / MOST cost-effectively" to force trade-off comparisons. Includes both **single-answer** and **multiple-response (Choose TWO)** questions. These are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={20}
  question="A reporting program runs on EC2 and reads files every day from a private S3 bucket in the same AWS account. Company policy does not allow any long-term access keys to be created for programs. Which approach fits best?"
  options={[
    'Create a gateway endpoint for S3, and allow reads of the bucket in its endpoint policy',
    'Create an IAM role that can read the bucket, and attach it to the instance',
    'Allow the EC2 service principal (ec2.amazonaws.com) to read in the bucket policy',
    'Create an IAM user that can read the bucket, and store its key in Secrets Manager',
  ]}
  answer={1}>

**Correct: B**

Once an **IAM role** is attached, the program gets **temporary credentials** from the instance metadata. AWS renews them before they expire, so no keys are stored in the program or on the instance. The role's permissions policy determines which bucket the program can read.

- **Gateway endpoint**: It lets the instance reach S3 without an internet gateway, but an endpoint policy only limits the requests that pass through it and grants nothing, so the program still has no credentials.
- **EC2 service in the bucket policy**: The program does not send its requests as the EC2 service, so this allow never applies. Allowing a service principal suits AWS services that write to a bucket themselves, such as CloudTrail delivering logs.
- **IAM user with Secrets Manager**: The access key is still a long-term credential, which company policy does not allow, and the program would first need other AWS credentials just to read Secrets Manager.

AWS documentation: [IAM roles for Amazon EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html), [Using roles for applications on Amazon EC2](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html)

</Quiz>

<Quiz
  qnum={2}
  total={20}
  question="A game company has 12 engineers in a single AWS account, each signing in as an IAM user. They are split into a server team and a data team, and each team needs three managed policies. Two of the engineers support both teams, and last month one of them deleted a resource of the data team by mistake while working on a server. The company now requires that, within one session, a person can work with the resources of only one team. Those who support both teams may switch to the other team on their own. The set of policies that each team needs will change over time, and the company wants to make every change in only one place. Which approach fits best?"
  options={[
    'Set a permissions boundary on every user, covering what the user\'s team needs',
    'Create an IAM group with the policies for each team, and add users to their groups',
    'Attach the managed policies that each team needs directly to every user in the team',
    'Create an IAM role with the policies for each team, and let users assume their roles',
  ]}
  answer={3}>

**Correct: D**

When a user assumes an **IAM role**, the user's own permissions are set aside for that session, and only the permissions of the role apply. A session can therefore work with the resources of only one team. The engineers who support both teams switch to the other role when they change tasks. The policies are attached to the roles, so every change is made in only one place.

- **Permissions boundary**: It only caps permissions and grants none, so the engineers still could not work with the resources.
- **One group per team**: Policies can be managed in one place, but the permissions of all the groups that a user belongs to apply at the same time. The engineers who support both teams could still affect the other team's resources in the same session.
- **Direct attachment to users**: The engineers who support both teams would hold both sets of permissions at once, and every policy change would have to be repeated on each user in the team.

AWS documentation: [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html), [IAM user groups](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html)

</Quiz>

<Quiz
  qnum={3}
  total={20}
  question="Two new members join a team, and both need to update the code of the same Lambda function. The intern's IAM user has no policies attached yet. The contractor's IAM user has one policy, which denies lambda:UpdateFunctionCode. The manager adds both users to the same IAM group, whose policy allows this action, and nothing else in the account restricts them. Each of them now updates the function with the AWS CLI. What is the result?"
  options={[
    'The intern can update it, and so can the contractor',
    'The intern can update it, but the contractor cannot',
    'The intern cannot update it, but the contractor can',
    'The intern cannot update it, and neither can the contractor',
  ]}
  answer={1}>

**Correct: B**

An action that no policy mentions is not allowed by default, which is an **implicit deny**. With no other restrictions in place, a single allow lifts it, so the intern can update the function after joining the group. A deny written in a policy is an **explicit deny** and overrides every allow, so the contractor cannot update the function until that policy is removed or changed.

- **Both can**: This assumes that the group's allow overrides the deny on the user. The explicit deny on the contractor still applies, no matter how many groups the user joins.
- **Only the contractor can**: This swaps the two kinds of deny. Having no policy only means that nothing is allowed by default, which an allow can change. A written deny cannot be lifted by an allow.
- **Neither can**: This treats missing permission as a denial. The intern only lacked an allow, and the group's policy now provides it.

AWS documentation: [How IAM evaluates allow and deny](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html)

</Quiz>

<Quiz
  qnum={4}
  total={20}
  question="A company stores order files in S3, and only programs in the same account read them. Auditors require encryption at rest and want CloudTrail to show the usage records of the key, including which identity decrypted files and when. The team does not need to customize the key policy or the rotation period, and does not want to pay a monthly fee for the key. Which encryption option should the company choose?"
  options={[
    'SSE-C with keys provided by the customer',
    'SSE-KMS with a customer managed key',
    'SSE-KMS with the AWS managed key aws/s3',
    'SSE-S3 with keys managed by S3',
  ]}
  answer={2}>

**Correct: C**

With **SSE-KMS**, use of the key is recorded in CloudTrail, which shows which identity decrypted data and when. AWS creates and rotates the **AWS managed key** and charges no monthly fee for it, but its key policy cannot be changed and other accounts cannot use it. This scenario needs none of that control, so there is no reason to create a customer managed key.

- **SSE-C**: Programs must send the key with every upload and read, and S3 does not keep it. The key is not in KMS, so CloudTrail has no record of its use.
- **Customer managed key**: It meets the audit requirement, but each key has a monthly fee and must be managed by the team. Choose it for a custom key policy, the ability to disable the key, or cross-account use.
- **SSE-S3**: Files are encrypted at no additional charge, but S3 uses the keys internally. CloudTrail can at most show who read a file, not any use of the key.

AWS documentation: [Using SSE-KMS with Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html), [KMS key types and who controls them](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html)

</Quiz>

<Quiz
  qnum={5}
  total={20}
  question="A public subnet uses a custom network ACL whose only allow rule is outbound TCP 443 to 0.0.0.0/0. An EC2 instance in the subnet has a public IP address, and its calls to a bank's external HTTPS API always time out. The routes and the security group have been verified as correct. Which rule must be added for the calls to succeed?"
  options={[
    'Security group inbound: allow TCP 1024-65535 from 0.0.0.0/0',
    'Network ACL inbound: allow TCP 443 from 0.0.0.0/0',
    'Network ACL outbound: allow TCP 1024-65535 to 0.0.0.0/0',
    'Network ACL inbound: allow TCP 1024-65535 from 0.0.0.0/0',
  ]}
  answer={3}>

**Correct: D**

The EC2 instance starts the connection. The request goes to port 443 at the bank, and the response returns to the **ephemeral port** that the instance used for this connection. A **network ACL is stateless** and does not let the response in just because the request went out, so inbound traffic to ephemeral ports 1024-65535 must be allowed.

- **Security group rule**: It is stateful, so responses to connections that the instance starts are allowed automatically. The network ACL is what blocks the response.
- **Inbound 443**: The bank's response arrives at an ephemeral port on the instance, not at port 443. This rule is needed when the instance itself serves HTTPS to outside clients.
- **Outbound ephemeral ports**: This rule is needed when the instance is the server and returns responses to visitors. Here the request goes to port 443, which is already allowed, and the return path is what is missing.

AWS documentation: [Control subnet traffic with network ACLs](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)

</Quiz>

<Quiz
  qnum={6}
  total={20}
  question="A database password once leaked through a log, and nobody noticed for two weeks. The program that uses it runs on EC2, signs in to RDS for PostgreSQL, and opens only a few new connections per minute. The company now requires that, if a credential for signing in to the database leaks again, it can no longer be used to sign in after 30 minutes at the latest, whether or not anyone notices. Which approach fits best?"
  options={[
    'Set a data protection policy on the log group, and mask passwords in the logs',
    'Enable IAM database authentication, and generate sign-in tokens with the instance role',
    'Store the password in Parameter Store, and set its type to SecureString',
    'Store the password in Secrets Manager, and enable automatic rotation',
  ]}
  answer={1}>

**Correct: B**

With **IAM database authentication**, the program uses the instance role's credentials to generate a sign-in token in place of a password. A token is valid for only **15 minutes**, so a leaked one soon stops working for sign-in, and there is no long-term password to protect. It suits programs that open few new connections, as in this case.

- **Log masking**: It makes another leak through the logs less likely, but it does not shorten how long a password stays valid.
- **Parameter Store**: The password is encrypted at rest, but there is no built-in rotation, so a leaked password stays valid until someone changes it.
- **Rotation in Secrets Manager**: The password works until the next rotation, and automatic rotation can run at most once every 4 hours, so it cannot expire within 30 minutes. When that interval is acceptable, this is a good way to keep database passwords.

AWS documentation: [IAM database authentication for RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html), [Rotation schedules in Secrets Manager](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html)

</Quiz>

<Quiz
  qnum={7}
  total={20}
  question="A design company finds that finished files disappear from an S3 bucket from time to time, and nobody can tell who deleted them. The account has never had a CloudTrail trail and relies only on the built-in event history. From now on, whenever a file is deleted, the team wants to be able to find out which identity deleted it and when. Which approach fits best?"
  options={[
    'Create a CloudTrail trail that includes the bucket\'s data events',
    'Enable versioning on the bucket, and keep all previous versions',
    'Search the CloudTrail event history for deletions in the bucket',
    'Enable AWS Config, and record configuration changes of the bucket',
  ]}
  answer={0}>

**Correct: A**

Deleting an S3 object is a **data event**, which CloudTrail does not record by default. Once a **trail** records data events for this bucket, every `DeleteObject` call is logged with the identity and the time. Data events are charged separately, so record them only for the buckets that need it.

- **Versioning**: Deleted files can be recovered, but the version history does not show who deleted them.
- **Event history**: It keeps only the management events of the last 90 days and does not include deletions of individual objects. It suits questions such as who deleted an entire bucket.
- **AWS Config**: It tracks the bucket's configuration, such as encryption and public access. Deleting an object is not a configuration change.

AWS documentation: [Logging data events with CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html), [Working with CloudTrail event history](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html)

</Quiz>

<Quiz
  qnum={8}
  total={20}
  question="A company uses AWS Organizations with one management account and more than ten member accounts. An SCP that denies Amazon SageMaker AI is attached to the top level (root) of the organization. The test account is a member account with one administrator, and the management account also has one administrator. The IAM identities of both administrators have AdministratorAccess, and both now try to create resources in SageMaker AI. What is the result?"
  options={[
    'The test account administrator can, and so can the management account administrator',
    'The test account administrator can, but the management account administrator cannot',
    'The test account administrator cannot, but the management account administrator can',
    'The test account administrator cannot, and neither can the management account administrator',
  ]}
  answer={2}>

**Correct: C**

An **SCP** sets the maximum permissions for the **member accounts** of an organization. Even administrators in those accounts cannot exceed it, so the administrator of the test account is denied. It does not affect users and roles in the **management account**, even when it is attached at the top level of the organization. This is why AWS recommends using the management account only to manage the organization, not for regular workloads.

- **Both can**: This assumes that AdministratorAccess overrides the SCP. In a member account, no IAM policy can allow an action that an SCP denies.
- **Only the test account can**: This reverses the scope. An SCP restricts the member accounts, and the management account is the exception.
- **Neither can**: This assumes that attaching the SCP at the top level covers every account. The management account is not restricted by SCPs, wherever they are attached.

AWS documentation: [Service control policies (SCPs)](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)

</Quiz>

<Quiz
  qnum={9}
  total={20}
  question="The analysis hosts of a biotech company are in a private subnet. They reach the company's buckets only through a gateway endpoint for S3 and have no other path out. The security team is worried that someone on a host could use AWS credentials of their own to upload research data to a bucket that does not belong to the company. Which approach fits best?"
  options={[
    'In the endpoint policy, allow access only to buckets that the company owns',
    'In the hosts\' security group, allow outbound traffic only to the S3 prefix list',
    'In the company\'s bucket policies, allow only requests that come through the endpoint',
    'In the organization\'s SCP, allow access only to buckets that the company owns',
  ]}
  answer={0}>

**Correct: A**

Every request that passes through the endpoint must satisfy the **endpoint policy**, no matter which account's credentials it uses. When the policy allows only buckets that the company owns, uploads to any other bucket are rejected at the endpoint. An endpoint policy only restricts, so programs still need IAM permissions to use the company's buckets.

- **Security group**: The S3 prefix list covers the IP addresses that all buckets in the Region use, so it cannot tell who owns the bucket in a request.
- **Bucket policy limited to the endpoint**: It keeps the company's own buckets from being reached from elsewhere, but it has no effect on buckets that others own, so data could still be uploaded there.
- **SCP**: It restricts only identities in the organization's accounts. Credentials that someone brings along belong to an account outside the organization and are not restricted by it.

AWS documentation: [Gateway endpoints for Amazon S3](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html)

</Quiz>

<Quiz
  qnum={10}
  total={20}
  question="An insurance company stores claim photos that contain personal data in an S3 bucket that uses the default settings of new buckets. A partner appraisal company needs long-term read access to the photos from its own AWS account. The bucket must also never become public, even if someone later makes a mistake in its permission settings. Which TWO actions together fit best? (Choose TWO)"
  options={[
    'Turn off the Block Public Access settings that apply to bucket policies',
    'In the ACL of every object, allow the appraisal company\'s AWS account to read',
    'In the bucket policy, allow the appraisal company\'s IAM role to read objects',
    'Generate presigned URLs for the appraisal company, and send new ones regularly',
    'Keep all four Block Public Access settings of the bucket turned on',
  ]}
  answer={[2, 4]}>

**Correct: C, E**

**Block Public Access** blocks only settings that open a bucket to everyone. It does not affect access **granted to a named principal**, so all of its settings can stay on while the **bucket policy** names the appraisal company's role. Cross-account access needs permission on both sides, so the partner must also allow the reads in that role's IAM policy.

- **Turning off some settings**: A policy that names the partner's role is not public, so nothing has to be turned off. With these settings off, a public policy written by mistake would take effect.
- **Object ACLs**: ACLs are disabled by default in new buckets, so such a grant cannot be set, and AWS recommends managing access with policies instead.
- **Presigned URLs**: Each URL covers one file and expires after 7 days at most, which does not suit long-term access to a whole set of photos.

AWS documentation: [Blocking public access to your Amazon S3 storage](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html), [Cross-account resource access in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html)

</Quiz>

<Quiz
  qnum={11}
  total={20}
  question="The ticket website of an arts festival is served through CloudFront and an ALB, and it will be shut down in 4 months, when the festival ends. The organizer wants basic protection against common network-layer DDoS attacks but does not accept any one-year subscription or contract. A vulnerability scan also found that the sign-in page builds the account name that a visitor enters directly into a database query. The code cannot be fixed for another three weeks, and until then, requests that exploit this weakness must be blocked. Which TWO actions together fit best? (Choose TWO)"
  options={[
    'Add the SQL database managed rule group to AWS WAF, and block matches',
    'Subscribe to AWS Shield Advanced, and protect CloudFront and the ALB',
    'Deny the source IP addresses of recent attacks in the ALB subnets\' network ACL',
    'Add a rate-based rule to AWS WAF, and apply it to sign-in page requests',
    'Stay on AWS Shield Standard, and monitor the traffic with CloudWatch',
  ]}
  answer={[0, 4]}>

**Correct: A, E**

**Shield Standard** automatically protects against common network-layer and transport-layer DDoS attacks without a subscription, which fits the need for basic protection without a long commitment. The weakness on the sign-in page is SQL injection. The **SQL database rule group** of WAF checks requests for such patterns and blocks them until the code is fixed.

- **Shield Advanced**: It requires a one-year subscription commitment, which the organizer does not accept, and the site will run for only 4 more months. It fits when a company wants to request credits for scaling charges caused by attacks.
- **Network ACL**: After traffic has passed through CloudFront, the subnets see the IP addresses of CloudFront as the source, so these rules do not stop the attackers.
- **Rate-based rule**: It usually blocks an IP address based on the number of its requests, so an attacker who sends only a few malicious requests stays below the limit.

AWS documentation: [How AWS Shield and Shield Advanced work](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html), [AWS WAF Developer Guide](https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html)

</Quiz>

<Quiz
  qnum={12}
  total={20}
  question="A private subnet has no route to the internet. The team created an interface endpoint for SQS, and its status is available, but a program on EC2 cannot connect. Tests show that the default SQS domain name resolves to a public IP address, while the endpoint-specific domain name resolves to a private IP address but the connection times out. The program can use only the default domain name. Which TWO settings must be completed? (Choose TWO)"
  options={[
    'In the subnet\'s route table, add a route that points to the endpoint',
    'In the EC2 instance\'s security group, allow the endpoint to reach port 443',
    'In the endpoint policy, allow the EC2 instance\'s role to send messages to the queue',
    'In the settings of the SQS endpoint, enable private DNS names',
    'In the endpoint\'s security group, allow the EC2 instance to reach port 443',
  ]}
  answer={[3, 4]}>

**Correct: D, E**

An interface endpoint is a network interface in the subnet, so both name resolution and the connection must work. With **private DNS** enabled, the default domain name of the service resolves to the private IP address of the endpoint. The **endpoint's security group** must also allow clients to reach port 443, or connections time out.

- **Route table**: Gateway endpoints work through the route table. An interface endpoint has private IP addresses in the subnet, which the local route of the VPC already reaches.
- **Security group of the instance**: The instance starts the connection, and its security group allows the response automatically, so no inbound rule is needed.
- **Endpoint policy**: The default endpoint policy already allows full access. A request blocked by a policy returns an access denied error, not a timeout.

AWS documentation: [AWS PrivateLink concepts](https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html)

</Quiz>

<Quiz
  qnum={13}
  total={20}
  question="An EC2 instance in account A needs to read an S3 bucket in account B. Account B has created a role whose permissions policy allows reading the bucket and whose trust policy allows account A. When a program on the instance uses the instance role to call sts:AssumeRole for the role in account B, it receives AccessDenied. Which change makes this call succeed?"
  options={[
    'Trust policy of the instance role in account A: allow the role in account B to assume it',
    'Permissions policy of the target role in account B: allow the sts:AssumeRole action',
    'Permissions policy of the instance role in account A: allow assuming the role in account B',
    'Bucket policy of the bucket in account B: allow the instance role in account A to read',
  ]}
  answer={2}>

**Correct: C**

Assuming a role across accounts needs **permission on both sides**. The **trust policy** of the target role states who may assume it, and the caller's own **IAM policy** must also allow `sts:AssumeRole`. Account B already trusts account A, so what is missing is the permission on the side of the instance role.

- **Trust policy of the instance role**: It decides who may assume the instance role in account A, which is the opposite direction. Here the instance role needs to assume another role.
- **Permissions policy of the target role**: It defines what can be done after the role has been assumed and has no effect on a caller that has not assumed it yet.
- **Bucket policy**: It controls who can read the bucket, but the failure happens one step earlier, when the program calls STS to assume the role.

AWS documentation: [Tutorial: delegate access across AWS accounts using IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html)

</Quiz>

<Quiz
  qnum={14}
  total={20}
  question="A law firm has enabled versioning on an S3 bucket. A security consultant points out that, if an access key with full S3 permissions leaks, an attacker could use it to permanently delete every previous version. The firm requires that a leaked key alone must not be enough to permanently delete any version, while the account owner must be able to delete a specified version at any time. Which approach fits best?"
  options={[
    'Enable Block Public Access on the bucket',
    'Enable Object Lock in compliance mode on the bucket',
    'Require MFA whenever users sign in to the console',
    'Enable MFA Delete for bucket versioning',
  ]}
  answer={3}>

**Correct: D**

With **MFA Delete** enabled, every request that permanently deletes an object version or changes the versioning state must include a **code from an authentication device**. An attacker who has only the key cannot provide it, while the account owner, who has the device, can still delete versions. Only the root user of the account can enable this setting.

- **Block Public Access**: It blocks anonymous public access. An attacker with a valid key is not making an anonymous request.
- **Object Lock in compliance mode**: During the retention period nobody can delete a protected version, not even the account owner. It suits regulations that forbid deletion.
- **MFA for console sign-in**: An access key calls the API directly and never goes through console sign-in, so the attacker would not be asked for a code.

AWS documentation: [Configuring MFA delete](https://docs.aws.amazon.com/AmazonS3/latest/userguide/MultiFactorAuthenticationDelete.html), [Amazon S3 Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html)

</Quiz>

<Quiz
  qnum={15}
  total={20}
  question="Every 15 minutes, the environmental bureau of a county produces a new air quality report and overwrites the same file in an S3 bucket. Security policy requires Block Public Access to stay enabled on the bucket. Posters at bus stops show a QR code for downloading the report, and people who scan it must be able to download the file without signing in. The posters are replaced only once a year. The report that people receive may be at most 20 minutes behind the latest version. Which approach fits best?"
  options={[
    'Generate a presigned URL for the file that is valid for 15 minutes',
    'Create an IAM role that can read the file with a session duration of 15 minutes',
    'Serve the file through CloudFront with a cache time to live of 15 minutes',
    'Allow reads of the file in the bucket policy with a condition limited to 15 minutes',
  ]}
  answer={2}>

**Correct: C**

People download the file from a fixed **CloudFront** address, so the QR code on the posters works all year. The bucket stays private, and **origin access control (OAC)** allows only this distribution to read it. After 15 minutes in the cache, an edge location checks the bucket for a newer version, so the file does not fall more than 20 minutes behind.

- **Presigned URL**: The link stops working when it expires, so a QR code printed on a poster would fail after 15 minutes. It fits when signed-in customers get time-limited access to their own files.
- **IAM role**: Assuming a role requires an authenticated identity, but people who only scan a QR code do not sign in.
- **Bucket policy with a time condition**: The public has no AWS identity, so the policy would have to allow everyone, and Block Public Access would reject it.

AWS documentation: [Restricting access to an Amazon S3 origin](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html), [Managing how long content stays in the cache](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html)

</Quiz>

<Quiz
  qnum={16}
  total={20}
  question="A developer creates an IAM role for a reporting program, and the role's IAM policy allows all S3 actions. As company policy requires, the role also has a permissions boundary that allows s3:GetObject and all DynamoDB actions. No other policies affect the role. The program uses the role to upload a file to S3 and to query a DynamoDB table. What is the result?"
  options={[
    'It can upload to S3 and can query DynamoDB',
    'It can upload to S3 but cannot query DynamoDB',
    'It cannot upload to S3 but can query DynamoDB',
    'It can neither upload to S3 nor query DynamoDB',
  ]}
  answer={3}>

**Correct: D**

Effective permissions are the **intersection** of the IAM policy and the **permissions boundary**, so only actions that both allow can be performed. Only the IAM policy allows the upload, which exceeds the boundary. Only the boundary allows the DynamoDB query, and a boundary grants nothing by itself. Both requests are denied, and the role can only read S3 objects.

- **Both succeed**: This adds the contents of the IAM policy and the boundary together. A boundary is a ceiling and never adds permissions.
- **Upload only**: The DynamoDB part is correct, but the boundary allows only s3:GetObject for S3, so the upload exceeds the ceiling and is denied.
- **Query only**: The S3 part is correct, but the IAM policy does not allow DynamoDB, and listing it in the boundary does not grant it.

AWS documentation: [Permissions boundaries for IAM entities](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)

</Quiz>

<Quiz
  qnum={17}
  total={20}
  question="A SaaS company manages 30 member accounts with AWS Organizations, and every product team has AdministratorAccess in its own account. Last month someone opened port 22 of a security group to all sources, and a host was compromised in less than 5 minutes. All existing rules have since been reviewed and cleaned up. The company requires that such a rule never takes effect again, not even for a moment, and the teams have agreed to hand over security group changes to the security department. Which approach fits best?"
  options={[
    'Match security group change events with an EventBridge rule, and invoke a Lambda function to fix them',
    'Deny security group changes in an SCP, with an exception for one designated role',
    'Enable a Security Hub CSPM security standard, and send its findings to an SNS topic',
    'Evaluate the security groups with an AWS Config rule, and set an automatic remediation action',
  ]}
  answer={1}>

**Correct: B**

A request that matches a deny in an **SCP** is rejected at once, so a forbidden rule has no chance to take effect, and even administrators in the member accounts cannot override it. A condition exempts the role of the security department, which then makes the changes. This is a **preventive control**, which fits when even a short violation is not acceptable.

- **EventBridge with Lambda**: The event is sent after the change is complete, so port 22 has already been open for some time before the Lambda function removes the rule.
- **Security Hub CSPM with SNS**: It can list noncompliant security groups and send notifications, but it neither prevents the change nor removes the rule.
- **AWS Config with remediation**: It evaluates a security group after the change is complete, and port 22 stays open until the remediation action has run. It fits when existing resources must be checked continuously and the teams keep their permission to make changes.

AWS documentation: [Service control policies (SCPs)](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html), [General SCP examples](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_examples_general.html)

</Quiz>

<Quiz
  qnum={18}
  total={20}
  question="A securities firm's trading website is served over HTTPS by an ALB. The regulator requires the website's certificate to be issued by a designated external certificate authority, and each application takes about 5 business days. The firm once had an outage because someone forgot to replace the certificate. This time it wants reminders to start no later than 30 days before expiration, and it wants to maintain as little code of its own as possible. Which approach fits best?"
  options={[
    'Import the certificate into ACM, attach it to the ALB, and use an EventBridge rule to report expiration events',
    'Request a public certificate in ACM, attach it to the ALB, and validate the domain with a CNAME record in DNS',
    'Create a certificate authority in AWS Private CA, issue a certificate through ACM, and attach it to the ALB',
    'Upload the certificate to IAM, attach it to the ALB, and check its expiration date with a scheduled Lambda function',
  ]}
  answer={0}>

**Correct: A**

The certificate has to come from the designated authority, so it must be **imported into ACM**. ACM does not renew imported certificates, but by default it sends one **expiration event** per day to EventBridge starting 45 days before expiration, which is earlier than the 30 days the firm asks for. When the new certificate arrives, it can be re-imported under the same certificate ARN, and the ALB configuration does not change.

- **ACM public certificate**: It can renew automatically, but it is issued by Amazon's certificate authority, not by the one the regulator designated.
- **AWS Private CA**: It suits internal systems. The issuer would be the firm itself rather than the designated authority, and customers' browsers do not trust it by default.
- **IAM server certificate**: An ALB can use such a certificate, but the firm would have to write and maintain the code that checks the expiration date and sends the notification.

AWS documentation: [Importing certificates into ACM](https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html), [Managed certificate renewal in ACM](https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html)

</Quiz>

<Quiz
  qnum={19}
  total={20}
  question="The security team of a property insurance company needs to add two kinds of continuous detection. First, there must be an alert when an EC2 instance connects to a known cryptomining or malicious domain. Second, there must be an alert when the policy of an S3 bucket, an IAM role, or a KMS key allows access from an account outside the organization. The team does not want to write or maintain detection rules. Which two services should it enable? (Choose TWO)"
  options={[
    'Amazon Inspector',
    'Amazon Macie',
    'IAM Access Analyzer',
    'Amazon GuardDuty',
    'AWS Config',
  ]}
  answer={[2, 3]}>

**Correct: C, D**

**GuardDuty** analyzes VPC traffic, DNS queries, and CloudTrail events, and uses built-in threat intelligence to find connections to cryptomining or malicious domains. **IAM Access Analyzer**, with the organization as its zone of trust, continuously analyzes the policies of these resources and creates a finding when an outside account has access. Neither one requires the team to write rules.

- **Amazon Inspector**: It scans for software vulnerabilities and network exposure. It does not analyze which domains an instance connects to, and it does not review resource policies.
- **Amazon Macie**: It finds sensitive data in S3 and can also flag buckets that are shared externally, but it does not cover IAM roles or KMS keys.
- **AWS Config**: It evaluates configurations against rules. To tell whether the policies of each resource type are open to accounts outside the organization, the team would have to select or write rules.

AWS documentation: [What is Amazon GuardDuty?](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html), [Using AWS IAM Access Analyzer](https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html)

</Quiz>

<Quiz
  qnum={20}
  total={20}
  question="The back end of a fitness app is a set of Lambda functions that store training records in DynamoDB and photos in S3. It does not have a public entry point yet. Users must be able to register with an email address or sign in with a Google account, and after that the app calls the back end over HTTPS. Security policy states that the app must not obtain any AWS credentials, and that requests from users who have not signed in must not invoke the functions. Which two actions should be taken? (Choose TWO)"
  options={[
    'Create an API Gateway API, and verify the sign-in token with a Cognito authorizer',
    'Create a Cognito identity pool, and exchange the sign-in token for temporary AWS credentials',
    'Create a Cognito user pool, and add Google as an external identity provider',
    'Create a Lambda function that generates S3 presigned URLs for signed-in users',
    'Enable IAM Identity Center, and assign S3 and DynamoDB permissions with permission sets',
  ]}
  answer={[0, 2]}>

**Correct: A, C**

The **user pool** handles email registration and Google sign-in, and it issues tokens after sign-in. The app sends a token with each API call. The **Cognito authorizer** of API Gateway validates it first, so a request without a valid token does not invoke a function. The functions use their own execution roles to access DynamoDB and S3, so the app needs no AWS credentials.

- **Cognito identity pool**: It would hand temporary AWS credentials to the app, which security policy forbids. It fits when an app accesses S3 or DynamoDB directly.
- **S3 presigned URLs**: It covers only uploading and downloading photos. The app would still have no entry point for calling the back end and could not reach the training records.
- **IAM Identity Center**: It manages how employees sign in to AWS accounts and business applications. It is not meant for app users who register themselves.

AWS documentation: [Control access to REST APIs using Amazon Cognito user pools](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-integrate-with-cognito.html), [Amazon Cognito user pools](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools.html)

</Quiz>

:::note
This domain's question bank will keep expanding after launch. Practicing alongside the "Hands-on" section of each topic page works best.
:::
