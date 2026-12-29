---
sidebar_position: 7
title: Domain 2 Quiz
---

# Domain 2 Practice Questions (official-exam style)

Pick your answer first, then click **Show answer & explanation**. This page mirrors the DVA-C03 exam style: **scenario-based stems from a developer security point of view**, testing the development details and trade-offs of **identity and access, encryption and secrets, signing and temporary credentials** (IAM roles and instance profiles, AssumeRole and trust-policy direction, least privilege, Cognito User Pool vs Identity Pool, JWT tokens, KMS envelope encryption and GenerateDataKey, Secrets Manager rotation vs Parameter Store, SigV4 and presigned URLs). Options are all plausible AWS approaches (distractors are never obviously wrong), and some questions use **qualifiers** like "MOST aligned with least privilege / MOST aligned with best practice / MOST secure" to force comparison. Includes both **single-answer** and **multiple-response (Choose TWO)** questions. These are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={22}
  question="A developer with AdministratorAccess used the AWS CLI to create an IAM role named image-worker. Its trust policy allows ec2.amazonaws.com, and its permissions policy allows reads from S3. The developer then runs associate-iam-instance-profile to attach image-worker to a running EC2 instance and receives InvalidParameterValue with a message that this name is invalid. There are no AWS credentials on the instance, and the company does not allow long-term keys to be stored. What gives the program on the instance the permissions of this role?"
  options={[
    'Specify the role with role_arn in the AWS config file on the instance',
    'Create an instance profile, add the role to it, and attach it to the instance',
    'Stop the instance, run the same command again, and then start the instance',
    'Grant the developer iam:PassRole for the role, and run the command again',
  ]}
  answer={1}>

**Correct: B**

What is attached to EC2 is an **instance profile**, a container that holds the role. The command expects the name of the instance profile, not the name of the role. When a role for EC2 is created in the console, an instance profile with the same name is created automatically. When the role is created with the CLI, the API or CloudFormation, the instance profile must be created separately and the role added to it. After it is attached, the SDK obtains and refreshes temporary credentials automatically.

- **role_arn setting**: Assuming a role through role_arn needs existing credentials for the AssumeRole call, and there are none on this instance.
- **Stop first**: Attaching also works on a running instance. After a stop the name is still invalid, because no instance profile with this name exists.
- **iam:PassRole**: AdministratorAccess already includes this permission. The error says that the name is invalid, not that access is denied.

AWS documentation: [Using instance profiles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html), [IAM roles for Amazon EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html)

</Quiz>

<Quiz
  qnum={2}
  total={22}
  question="A Lambda function in account A must write reports to an S3 bucket in account B. The function first calls AssumeRole with its execution role exporter to get temporary credentials for the role report-writer in account B, and then calls PutObject with these credentials. AssumeRole succeeds, but PutObject returns AccessDenied. The policy of exporter allows it to assume report-writer and also allows s3:PutObject on this bucket. The permissions policy of report-writer allows only s3:ListBucket, and the bucket has no bucket policy. How should this be fixed?"
  options={[
    'Have exporter pass a session policy that allows writes in the AssumeRole call',
    'Add exporter as a principal in the trust policy of report-writer',
    'Allow exporter to write to the bucket in the bucket policy',
    'Give report-writer write access to the bucket in its permissions policy',
  ]}
  answer={3}>

**Correct: D**

After a role has been assumed, requests use the **permissions of the target role**, and the permissions of the original execution role no longer count. Although exporter has `s3:PutObject`, the write must be allowed in the **permissions policy** of report-writer. The trust policy decides who can assume the role, and the permissions policy decides what can be done after that.

- **Session policy**: It can only reduce the permissions of a role, not add to them, and report-writer itself has no write permission.
- **Trust policy**: AssumeRole already succeeds, so the trust relationship works. A trust policy does not decide what can be done after the role has been assumed.
- **Bucket policy**: The principal of the write is the report-writer session, not exporter, so this grant has no effect. It would be the missing setting if the function wrote directly as exporter.

AWS documentation: [Cross-account resource access in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html), [Policies and permissions in IAM (including session policies)](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html)

</Quiz>

<Quiz
  qnum={3}
  total={22}
  question="The DynamoDB table Shipments of a freight company stores the names and phone numbers of recipients. It has two GSIs: by-driver projects only the delivery status and the area, and by-phone projects all attributes. A Lambda function used by a contracted fleet runs Query only on by-driver, and auditors require that its execution role has no way to read recipient data. The only Action in the policy is dynamodb:Query. How should Resource be set?"
  options={[
    'List all indexes of the table with index/*',
    'List only the ARN of the Shipments table',
    'List only the ARN of the by-driver index',
    'List the ARN of the table and of the by-driver index',
  ]}
  answer={2}>

**Correct: C**

Indexes in DynamoDB have their own ARNs. For a Query on a GSI, IAM checks the **ARN of the index**, so the function works with access to by-driver alone. A query on a GSI returns only **attributes projected into the index** and cannot fetch other attributes from the table, so the role cannot read names or phone numbers.

- **All indexes**: The wildcard also covers by-phone, which projects all attributes, so the role could read recipient data from it.
- **Table only**: A query on a GSI is checked against the ARN of the index, so the function receives AccessDenied. The role could instead query the table that stores names and phone numbers.
- **Table and index**: The function works, but the role can also run Query directly on the table and read the names and phone numbers of recipients.

AWS documentation: [Secondary indexes in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html)

</Quiz>

<Quiz
  qnum={4}
  total={22}
  question="A gym app manages its members in a Cognito user pool. New members sign up with an email address, and the account becomes active after the member enters the code from the email. As soon as the account becomes active, the system must create a points record in DynamoDB. Some members sign in for the first time only days later. Sign-ups that are never verified must not leave any record. Which user pool trigger should invoke the Lambda function that writes the record?"
  options={[
    'Post confirmation',
    'Pre token generation',
    'Pre sign-up',
    'Post authentication',
  ]}
  answer={0}>

**Correct: A**

**Post confirmation** runs after a user has confirmed the account and does not wait for a sign-in. The points record is created as soon as the code has been entered, and sign-ups that are never confirmed do not invoke the trigger. It also runs after a user resets a password with a code, so the function can check `triggerSource` to avoid creating the record twice.

- **Pre token generation**: It runs before tokens are issued, which happens at sign-in or token refresh. Members who have an active account but have not signed in yet would have no record.
- **Pre sign-up**: It runs when the user submits the sign-up, before the code has been entered. Sign-ups that are never verified would also leave a record.
- **Post authentication**: It runs after a successful sign-in. Members who sign in days later would get a points record only at that time, not when the account becomes active.

AWS documentation: [Post confirmation Lambda trigger](https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-lambda-post-confirmation.html), [Customizing user pool workflows with Lambda triggers](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html)

</Quiz>

<Quiz
  qnum={5}
  total={22}
  question="A budgeting app has 200,000 users. They sign in with a Cognito user pool, get temporary credentials from an identity pool, and read a DynamoDB table directly. The partition key of the table is the sub claim of the user pool token. An existing back end writes it, and it cannot be changed. Each user must be able to read only their own items. Which approach fits best?"
  options={[
    'Keep the default identity pool settings, and match LeadingKeys with ${cognito-identity.amazonaws.com:sub}',
    'Limit the attributes that the role can read with a dynamodb:Attributes condition, and add sub to the allowed list',
    'Set up rule-based role mapping in the identity pool, and use sub to assign a role whose LeadingKeys value is that sub',
    'Map sub to a principal tag in the identity pool, and match LeadingKeys with ${aws:PrincipalTag/sub}',
  ]}
  answer={3}>

**Correct: D**

With **attributes for access control**, an identity pool can pass claims of the user pool token as **principal tags**. The policy then compares `dynamodb:LeadingKeys` with `${aws:PrincipalTag/sub}`, so 200,000 users can share one role and still read only their own items. The similar-looking `${cognito-identity.amazonaws.com:sub}` is the identity ID of the identity pool, not the sub of the user pool.

- **Identity ID variable**: This variable is the identity ID of the user in the identity pool. It is a different value from the sub of the user pool, so it does not match the partition key. It would work if the table used the identity ID as its partition key.
- **dynamodb:Attributes**: It limits which attributes can be read, not which items, so users could still read the items of other users.
- **Rule-based role mapping**: Each identity provider can have at most 25 rules, so it cannot assign a separate role to each of 200,000 users.

AWS documentation: [IAM roles for identity pools](https://docs.aws.amazon.com/cognito/latest/developerguide/iam-roles.html), [Role-based access control in identity pools](https://docs.aws.amazon.com/cognito/latest/developerguide/role-based-access-control.html)

</Quiz>

<Quiz
  qnum={6}
  total={22}
  question="The front end of an online course site signs users in with a Cognito user pool and then calls an API Gateway REST API. The API uses a Cognito user pool authorizer, and the method has no OAuth scopes configured. The backend Lambda function must read the email and the custom attribute custom:plan of the student directly from the claims passed by the authorizer, without a separate call to Cognito. The user pool uses the default token contents and has no trigger that customizes tokens. Which token should the front end send in the Authorization header?"
  options={[
    'ID token from the user pool',
    'Session token from the identity pool',
    'Refresh token from the user pool',
    'Access token from the user pool',
  ]}
  answer={0}>

**Correct: A**

The **ID token** carries identity claims about the user, such as the email and custom attributes. After the Cognito authorizer of a REST API has validated the token, it passes the claims to the function in `requestContext.authorizer.claims`. When the method has no OAuth scopes, the authorizer also validates the token it receives as an ID token.

- **Session token**: It is part of temporary AWS credentials and is used in signed requests with IAM authorization. A user pool authorizer does not accept it.
- **Refresh token**: It is used to get new tokens from the user pool. The authorizer cannot validate it, and the function could not read any user claims.
- **Access token**: By default it carries authorization information such as the user name, groups and scopes, but not the email or custom:plan. If OAuth scopes were configured on the method, the access token would be required.

AWS documentation: [Control access to REST APIs with Cognito user pools](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-integrate-with-cognito.html), [User pool tokens](https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-tokens-with-identity-providers.html)

</Quiz>

<Quiz
  qnum={7}
  total={22}
  question="Every night, the servers of a medical center upload about 300 image files of about 4 GB each to S3. Regulations require that the files are encrypted in transit and at rest and that a customer managed key in AWS KMS controls who can decrypt them. Three diagnostic systems maintained by vendors read these files with ordinary GetObject requests, and their code cannot be changed. Which approach fits best?"
  options={[
    'Call GenerateDataKey for each file, and send the data key to S3 in the SSE-C headers of the upload',
    'Call GenerateDataKey with that key, encrypt each file locally, and upload the encrypted data key with it',
    'Call KMS Encrypt with that key for each file, and upload the ciphertext that is returned',
    'Set the bucket default encryption to SSE-KMS with that key, and upload the files to the bucket over HTTPS',
  ]}
  answer={3}>

**Correct: D**

The regulations ask for encryption **in transit and at rest**. HTTPS protects the transfer, and with **SSE-KMS**, S3 encrypts the object when it is written and decrypts it when it is read. The diagnostic systems get the original file with an ordinary `GetObject`, without a code change. Readers also need the `kms:Decrypt` permission for this customer managed key, so the key still controls who can decrypt the files.

- **SSE-C**: For objects encrypted with SSE-C, every `GetObject` must send the key in its headers, but the code of the diagnostic systems cannot be changed. In addition, SSE-C has been disabled by default on new buckets since April 2026.
- **Client-side encryption**: `GetObject` would return ciphertext. The diagnostic systems would have to decrypt the data key and then the file, but their code cannot be changed. Client-side encryption suits cases in which files must be encrypted before they leave the server.
- **KMS Encrypt**: `Encrypt` accepts at most 4,096 bytes per call, so it cannot handle a 4 GB file.

AWS documentation: [Using server-side encryption with AWS KMS keys (SSE-KMS)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html), [Setting default server-side encryption behavior for Amazon S3 buckets](https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-encryption.html)

</Quiz>

<Quiz
  qnum={8}
  total={22}
  question="When a clinic joins a medical imaging platform, the registration service prepares a dedicated data key for that clinic, immediately uses it to encrypt the contract file of the clinic locally, and then stores the key in DynamoDB with the clinic record. A few weeks later, the upload service must use the same data key to encrypt the image files of that clinic locally. The IAM role of the registration service has no permission to decrypt, and no plaintext key may be stored in DynamoDB. Which two actions meet these requirements? (Choose TWO)"
  options={[
    'The registration service calls GenerateDataKeyWithoutPlaintext and stores the returned key',
    'The upload service calls GenerateDataKey, then encrypts the image files with the plaintext key',
    'The upload service calls Decrypt on the stored key, then encrypts the image files locally',
    'The registration service calls GenerateDataKey and stores only the encrypted copy of the key',
    'The upload service calls ReEncrypt on the stored key, then encrypts the image files locally',
  ]}
  answer={[2, 3]}>

**Correct: C, D**

**GenerateDataKey** returns the data key both in plaintext and encrypted. The registration service encrypts the contract file with the plaintext key, clears it from memory after use, and stores only the encrypted copy in DynamoDB. Later, the upload service calls **Decrypt** on this copy, gets the same plaintext key, and encrypts the image files locally.

- **GenerateDataKeyWithoutPlaintext**: It returns only the encrypted key. The registration service has no permission to decrypt, so it cannot get the plaintext key to encrypt the contract file.
- **GenerateDataKey at upload**: This creates a different, new data key, so the image files are not encrypted with the dedicated key that was prepared at registration.
- **ReEncrypt**: It decrypts and encrypts again inside KMS and returns only new ciphertext, so the upload service does not get a plaintext key for local encryption.

AWS documentation: [GenerateDataKey API reference](https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKey.html), [Decrypt API reference](https://docs.aws.amazon.com/kms/latest/APIReference/API_Decrypt.html)

</Quiz>

<Quiz
  qnum={9}
  total={22}
  question="The cash registers of partner stores have no AWS account and cannot connect to AWS. The 16-digit card number of each transaction must be encrypted on the cash register before it is written to a file, which is delivered to a payment company every night. The payment company requires that only its own Lambda function can decrypt the card numbers, and that the key used for decryption never leaves AWS KMS in plaintext. What should the payment company do?"
  options={[
    'Create an RSA KMS key with ENCRYPT_DECRYPT usage, and give the stores its public key',
    'Create an RSA KMS key with SIGN_VERIFY usage, and give the stores its public key',
    'Create an HMAC KMS key, and allow the stores to use it in the key policy',
    'Create a symmetric encryption KMS key, and allow the stores to use it in the key policy',
  ]}
  answer={0}>

**Correct: A**

The **public key** of an asymmetric KMS key can be downloaded and used outside AWS, so the cash registers can encrypt card numbers without calling KMS. The **private key** never leaves KMS in plaintext, and only the function with the kms:Decrypt permission can decrypt the numbers. A card number has only 16 characters, far below the limit of 190 bytes for an RSA 2048 key with OAEP SHA-256.

- **SIGN_VERIFY usage**: The public key of such a key verifies signatures that the payment company creates. KMS does not decrypt with it, so it cannot be used to protect the card numbers.
- **HMAC key**: Its codes confirm that content was not changed, but they do not encrypt the card number. Using the key also requires a connection to KMS, which the cash registers do not have.
- **Symmetric encryption key**: Using it requires calls to KMS, but the cash registers have no AWS account and cannot connect to AWS.

AWS documentation: [Asymmetric keys in AWS KMS](https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html), [GetPublicKey API reference](https://docs.aws.amazon.com/kms/latest/APIReference/API_GetPublicKey.html)

</Quiz>

<Quiz
  qnum={10}
  total={22}
  question="A security team edits the key policy of a customer managed key. It removes the statement for the account root principal (arn:aws:iam::111122223333:root) that the console adds by default. The remaining statements let the KeyAdmin role manage the key and let the ReportRole role perform kms:Decrypt. The IAM policy of ReportRole contains no KMS permissions. BatchRole, in the same account, has an IAM policy that allows kms:Decrypt on this key. The key has no grants, and no other policies restrict the two roles. What is the result when the two roles call Decrypt with this key?"
  options={[
    'ReportRole and BatchRole can both decrypt',
    'BatchRole can decrypt, and ReportRole is denied',
    'ReportRole can decrypt, and BatchRole is denied',
    'ReportRole and BatchRole are both denied',
  ]}
  answer={2}>

**Correct: C**

Access to a KMS key is governed by its **key policy**. The statement for the account root principal lets IAM policies in the account grant access as well. Once it is removed, the IAM policy of BatchRole has no effect. ReportRole is **allowed directly** by the key policy, so within the same account it does not need an IAM policy.

- **Both roles can decrypt**: BatchRole is allowed only by an IAM policy, and the key policy no longer lets the account grant access through IAM policies, so BatchRole is denied.
- **Only BatchRole can decrypt**: This would be the result if the key policy kept the root principal statement and did not list ReportRole, which is the opposite of this setup.
- **Both roles are denied**: ReportRole is already allowed directly by the key policy. Within the same account, an additional allow in an IAM policy is not required.

AWS documentation: [Key policies in AWS KMS](https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html), [Default key policy](https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-default.html)

</Quiz>

<Quiz
  qnum={11}
  total={22}
  question="A simulation program reads a database username and password from Secrets Manager once at startup. It then runs for up to 10 days without interruption and logs in to the database again every hour with these credentials. The program comes from a vendor, cannot be changed, and may start at any time. Company policy requires that secrets in Secrets Manager rotate automatically at least every 30 days, and a rotation must not cause login failures for a running program. How should rotation be configured?"
  options={[
    'Alternating users strategy, with rotation every 7 days',
    'Alternating users strategy, with rotation every 30 days',
    'Single user strategy, with rotation every 7 days',
    'Single user strategy, with rotation every 30 days',
  ]}
  answer={1}>

**Correct: B**

The **alternating users strategy** keeps two database users. Each rotation changes only the user that is not in the secret at that time and then switches the secret to it. The credentials that the program read at startup stay valid after the next rotation and are changed at the one after that, so they last for **at least one full rotation interval**. With an interval of 30 days, at most one rotation can occur within 10 days, and logins do not fail.

- **Alternating users, every 7 days**: Two rotations can occur within 10 days. The second one changes the user that the program is using, and logins fail.
- **Single user, every 7 days**: Every rotation changes the password of the same user. A 10-day run meets at least one rotation, and the password read at startup becomes invalid.
- **Single user, every 30 days**: A rotation can still fall within a run. As soon as the password changes, the password that the program read at startup no longer works.

AWS documentation: [Lambda function rotation strategies](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets_strategies.html), [Rotation schedules](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html)

</Quiz>

<Quiz
  qnum={12}
  total={22}
  question="The IAM policy of the operations staff is managed by headquarters, and the team cannot change it. The policy allows reading all Parameter Store parameters in the account but contains no KMS permissions. The team wants to put the database password, feature flags and timeout values of a Lambda function into Parameter Store. During troubleshooting, the operations staff must be able to see the feature flags and timeout values but must not see the password. The function must be able to read all settings. Which two actions meet these requirements? (Choose TWO)"
  options={[
    'Store the password as a SecureString, encrypted with the default AWS managed key aws/ssm',
    'Store the password as a SecureString, encrypted with a customer managed key that only the function role may use',
    'Store the other settings as SecureStrings, encrypted with a customer managed key that only the function role may use',
    'Store the password as a String parameter, in a different path hierarchy from the other settings',
    'Store the feature flags and timeout values as String parameters, named in a path hierarchy',
  ]}
  answer={[1, 4]}>

**Correct: B, E**

To see the value of a **SecureString**, a principal needs permission to read the parameter and also permission to decrypt with the key that protects it. When the password is encrypted with a **customer managed key** that only the function role may use, the operations staff can read the parameter but cannot decrypt the password. The feature flags and timeout values are not secret. As String parameters, they are visible to anyone with read permission.

- **aws/ssm key**: The key policy of this key lets principals in the account that may use Parameter Store decrypt through that service, so the operations staff can see the password without any extra KMS permission.
- **Other settings as SecureStrings**: The operations staff have no permission to decrypt with this key, so they could not see the feature flags and timeout values during troubleshooting.
- **Password as a String**: The policy of the operations staff allows reading all parameters in the account, so they can see the password in any path, and this policy cannot be changed.

AWS documentation: [How Parameter Store authorizes parameter retrieval](https://docs.aws.amazon.com/systems-manager/latest/userguide/ps-retrieval-authorization.html), [Restricting access to Parameter Store parameters](https://docs.aws.amazon.com/systems-manager/latest/userguide/ps-restrict-parameter-access.html)

</Quiz>

<Quiz
  qnum={13}
  total={22}
  question="A Lambda function of a ride-hailing service reads the database password from Secrets Manager during initialization and then keeps using the cached value. The password rotates automatically early every morning, and the old password becomes invalid at that moment. Existing execution environments can then no longer open new database connections, and orders keep failing until the environments are recycled. The team requires that the first order after a rotation succeeds and that the normal number of secret reads does not increase. Which approach fits best?"
  options={[
    'Use an EventBridge rule for successful rotations to update the function configuration',
    'When a login fails, read the secret again, update the cache and retry the connection',
    'Read the secret through the Parameters and Secrets extension with a TTL of 5 minutes',
    'Move the code that reads the secret into the handler, and run it on every invocation',
  ]}
  answer={1}>

**Correct: B**

Treat a **failed login** as the signal that the cache is out of date. The function normally uses the cached value. When the database rejects the old password, it reads the secret again, updates the cache and **retries the connection**. Each execution environment makes only one extra read after a rotation, and the first order completes within the same invocation.

- **Configuration update by event**: Updating the configuration brings in new execution environments, but the event and the update take time, and orders still fail during that time.
- **Extension with a TTL**: After a rotation, the extension still returns the old password until the TTL expires, so orders can fail for up to 5 minutes.
- **Reading on every invocation**: The number of reads would grow with the number of invocations, which violates the requirement that normal reads must not increase.

AWS documentation: [Get secrets from AWS Secrets Manager](https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html), [Lambda function rotation strategies](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets_strategies.html)

</Quiz>

<Quiz
  qnum={14}
  total={22}
  question="A developer tests a program in a virtual machine on a laptop. The program does not use an AWS SDK and signs its requests to DynamoDB with its own SigV4 code. After the laptop slept overnight, every request from the virtual machine is rejected with an error message that contains Signature expired. The developer obtained new temporary credentials, but the problem remains. The same program with the same new credentials works normally when it runs directly on the laptop. How can the problem be solved?"
  options={[
    'Add the session token of the temporary credentials to the headers of the requests',
    'Obtain another set of temporary credentials with a longer session duration',
    'Change the Region in the credential scope of the signature to the Region of the table',
    'Correct the system time of the virtual machine, then sign and send the requests again',
  ]}
  answer={3}>

**Correct: D**

A SigV4 signature includes the **timestamp** of the signing, and AWS accepts a request only if it arrives within a limited time, usually about 5 minutes. The virtual machine was paused while the laptop slept, so its **system clock is behind**, and a newly signed request already looks expired. Correcting the clock solves the problem.

- **Session token**: The same program with the same credentials works on the laptop, so the token is already sent correctly.
- **Longer session duration**: The credentials are new and work on the laptop. The error refers to the time of the signature, not to the expiration of the credentials.
- **Region in the signature**: If the Region were wrong, the same program would also fail when it runs on the laptop.

AWS documentation: [AWS Signature Version 4 for API requests](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html)

</Quiz>

<Quiz
  qnum={15}
  total={22}
  question="At 09:00, the backend of an accounting system obtains temporary credentials of an IAM role for a 3-hour session. At 10:00, it uses these credentials to generate an S3 presigned URL for a private report, sets the URL to expire after 4 hours, and emails it to a customer. On that day, the permissions of the role, the bucket policy and the report do not change. By what time must the customer start the download at the latest?"
  options={[
    '11:00',
    '12:00',
    '13:00',
    '14:00',
  ]}
  answer={1}>

**Correct: B**

A presigned URL that is signed with temporary credentials stops working at the earlier of two times: the **expiration set for the URL** and the **expiration of the credentials**. The credentials expire at 09:00 + 3 hours = 12:00, and the URL is set to expire at 10:00 + 4 hours = 14:00, so the customer must start the download before 12:00.

- **11:00**: This counts the 1-hour default of the AWS CLI from 10:00, but the backend set 4 hours.
- **13:00**: This counts 3 hours from 10:00, when the URL was generated, but the session started at 09:00, when the credentials were issued.
- **14:00**: This uses only the 4 hours set for the URL and ignores that the credentials used for signing expire at 12:00.

AWS documentation: [Download and upload objects with presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)

</Quiz>

<Quiz
  qnum={16}
  total={22}
  question="The desktop application of a video post-production company uploads footage directly to S3, and one job takes up to 5 hours. Users sign in with an account system that the company built itself and that does not support OIDC. The application then requests temporary credentials from a backend on ECS, and the backend uses its task role to call AssumeRole for UploadRole, which can only upload footage. When a developer sets DurationSeconds to 5 hours, the AssumeRole call fails. Which approach lets the whole job finish successfully?"
  options={[
    'Have the application call AssumeRoleWithWebIdentity with the sign-in token instead',
    'Have the backend call GetSessionToken with the credentials of its task role instead',
    'Raise the maximum session duration of UploadRole to the highest allowed value',
    'Have the application request new credentials from the backend before the current ones expire',
  ]}
  answer={3}>

**Correct: D**

The backend uses the credentials of its task role to assume UploadRole. This is **role chaining**, which limits a session to **1 hour**, and a request for more time fails. The application gets credentials for up to 1 hour and renews them before they expire. In a multipart upload, later parts can be signed with the new credentials, so the job does not have to start again.

- **AssumeRoleWithWebIdentity**: This requires a token from an OIDC identity provider, and the account system of the company does not support OIDC.
- **GetSessionToken**: Role credentials that come from AssumeRole cannot call this API, and the backend has only the credentials of its task role.
- **Higher maximum session duration**: This setting does not apply to role chaining. The backend assumes UploadRole with its task role, so a session lasts at most 1 hour, whatever maximum is set.

AWS documentation: [AssumeRole API reference](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html), [Compare AWS STS credentials](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_sts-comparison.html)

</Quiz>

<Quiz
  qnum={17}
  total={22}
  question="After signing in with IAM Identity Center, a developer runs the code of an order function locally, and all tests pass. After deployment to Lambda, however, the function often fails because its execution role lacks permissions, since the developer has much broader permissions than the execution role. The policy of the execution role changes almost every week, and the permissions in local tests must match it at all times. The team wants to discover missing permissions when the code runs locally, without changing the code. Which approach fits best?"
  options={[
    'Create a permission set from the policy of the execution role, and have the developer sign in with it',
    'Switch to sam local invoke, and run the function in a container on the local machine',
    'Specify the execution role as role_arn in a local profile, and allow the developer to assume it',
    'Use the IAM policy simulator, and simulate the actions of the execution role one by one',
  ]}
  answer={2}>

**Correct: C**

The **role_arn** setting in a profile makes the SDK and the CLI call AssumeRole with the sign-in credentials of the developer and then run the program with **temporary credentials of the execution role**. Local tests and Lambda use the same role, so a policy change affects both, and the code stays the same.

- **Separate permission set**: The permission set is only a copy of the policy at that time. The execution role changes almost every week, so the two soon differ.
- **sam local invoke**: The SAM CLI passes the current credentials of the developer to the container. They are still broader than the execution role, so missing permissions are not discovered.
- **IAM policy simulator**: It does not run the code and evaluates only the selected actions, so a missing permission for a call that nobody selected is not discovered.

AWS documentation: [Named profiles for the AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-profiles.html), [Authentication and access using AWS SDKs and tools](https://docs.aws.amazon.com/sdkref/latest/guide/access.html)

</Quiz>

<Quiz
  qnum={18}
  total={22}
  question="The IAM role of a reporting program has a permissions boundary. The identity-based policy of the role allows all S3 and SQS actions and dynamodb:Query. The permissions boundary allows s3:GetObject, s3:PutObject, all DynamoDB actions and lambda:InvokeFunction. Both policies apply to all resources, and no other policies affect the role. Which two calls succeed when the program runs with this role? (Choose TWO)"
  options={[
    'Query on a DynamoDB table',
    'DeleteObject on an S3 bucket',
    'SendMessage on an SQS queue',
    'PutObject on an S3 bucket',
    'Invoke on a Lambda function',
  ]}
  answer={[0, 3]}>

**Correct: A, D**

The effective permissions are the **intersection** of the identity-based policy and the **permissions boundary**. PutObject is covered by the S3 actions in the identity-based policy and is listed in the boundary. Query is listed in the identity-based policy and is covered by the DynamoDB actions in the boundary. Each of the other calls is allowed by only one of the two.

- **S3 DeleteObject**: The identity-based policy allows all S3 actions, but the permissions boundary lists only GetObject and PutObject.
- **SQS SendMessage**: The identity-based policy allows all SQS actions, but the permissions boundary contains no SQS actions.
- **Lambda Invoke**: A permissions boundary only sets a limit and grants nothing. The identity-based policy does not allow lambda:InvokeFunction.

AWS documentation: [Permissions boundaries for IAM entities](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html), [Policy evaluation logic](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)

</Quiz>

<Quiz
  qnum={19}
  total={22}
  question="A startup offers a cloud cost analysis service. Customers create a role in their own AWS account that trusts the account of the startup, and the backend of the service then reads their billing data through AssumeRole. An audit finds that support engineers can also assume the customer roles with their own IAM role. All parameters that the service uses to call AssumeRole are stored in a customer settings table. Engineers query this table when they handle complaints, and this permission must stay. After the fix, the role of the engineers must no longer be able to assume the customer roles, even if it has the sts:AssumeRole permission. Which approach should the startup take?"
  options={[
    'Generate a different ExternalId for each customer, and ask customers to require it in the trust policy',
    'Have customers enter an ExternalId of their own at registration, and require it in the trust policy',
    'Publish the ARN of the backend role, and ask customers to trust only this role in the trust policy',
    'Generate one ExternalId for all customers, and ask customers to require it in the trust policy',
  ]}
  answer={2}>

**Correct: C**

When the Principal in a trust policy is **the whole account**, principals in that account with the `sts:AssumeRole` permission can assume the role. When the policy trusts only **the ARN of the backend role**, the trust policy of the customer rejects requests from all other principals, no matter which IAM permissions they have in the account of the startup.

- **ExternalId per customer**: This value is a parameter of AssumeRole and is stored in the customer settings table, where engineers can find it, pass it, and still assume the role. It protects against outsiders who use the service to read the data of another customer.
- **ExternalId chosen by customers**: The service has to pass the value that the customer entered, so it is stored in the customer settings table as well, where engineers can find and use it.
- **Shared ExternalId**: Once engineers find this single value in the customer settings table, they can assume the roles of all customers.

AWS documentation: [AWS JSON policy elements: Principal](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html), [Access to AWS accounts owned by third parties](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html)

</Quiz>

<Quiz
  qnum={20}
  total={22}
  question="A platform team prepared an execution role for an order function. Its trust policy allows only Lambda to assume it, and its permissions only allow reading the orders table. The IAM policy of a developer allows lambda:CreateFunction, but creating the function with this role is denied. The platform team requires that the developer can assign only this role to Lambda functions, cannot assign other roles, and cannot assume the role directly. Which permission should be added for the developer?"
  options={[
    'Allow iam:PassRole on this role, limited to passing it to Lambda',
    'Allow iam:PassRole on all roles, limited to passing them to Lambda',
    'Allow iam:GetRole and iam:ListRolePolicies on this role',
    'Allow sts:AssumeRole on this role, limited to a short session duration',
  ]}
  answer={0}>

**Correct: A**

Specifying an execution role when a function is created means **passing** the role to Lambda, so the developer needs **iam:PassRole**. Limiting the Resource to this role and limiting the service to Lambda with the iam:PassedToService condition meets the requirements of the platform team. When the function runs, Lambda assumes the role and gets temporary credentials, so the developer does not need permission to assume it.

- **iam:PassRole on all roles**: The developer could then assign other roles with broader permissions to functions, which violates the requirement not to assign other roles.
- **Permissions to view the role**: The developer could only view the settings of the role and still could not assign it when creating the function.
- **sts:AssumeRole**: This is the permission for assuming the role directly, which the platform team does not allow. It is also not the permission that is checked when a role is assigned to a new function.

AWS documentation: [Grant a user permissions to pass a role to an AWS service](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_passrole.html), [Defining Lambda function permissions with an execution role](https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html)

</Quiz>

<Quiz
  qnum={21}
  total={22}
  question="A team has deployed a Regional REST API in ap-northeast-1. External customers must be able to call it at https://api.example.com. The public hosted zone for example.com is in Route 53. The team is about to create a custom domain name in API Gateway. Which two other steps are needed? (Choose TWO)"
  options={[
    'Create an alias record for the custom domain endpoint in a private hosted zone',
    'Request a public certificate from ACM in us-east-1',
    'Issue a private certificate from AWS Private CA in ap-northeast-1',
    'Request a public certificate from ACM in ap-northeast-1',
    'Create an alias record for the custom domain endpoint in the public hosted zone',
  ]}
  answer={[3, 4]}>

**Correct: D, E**

A Regional endpoint needs an **ACM certificate in the same Region as the API**. Once the custom domain name exists, API Gateway provides an endpoint domain. An **alias record** in the public hosted zone points to it so that customers can find the API.

- **Private hosted zone**: Only the VPCs associated with it can look up its records, so external customers could not resolve the name.
- **Certificate in us-east-1**: A certificate in this Region is used for CloudFront and for edge-optimized API endpoints. The Regional endpoint here is in ap-northeast-1 and cannot use it.
- **Private certificate**: The computers of external customers do not trust the certificate authority of the company, so they would get a certificate error.

AWS documentation: [Setting up a custom domain name for a Regional API](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-regional-api-custom-domain-create.html), [Routing traffic to API Gateway with Route 53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-api-gateway.html)

</Quiz>

<Quiz
  qnum={22}
  total={22}
  question="A company runs 12 internal microservices that connect to each other through internal names such as orders.internal. Security policy requires both sides of a connection to present a certificate so that each can verify the other. If the certificate of one service leaks, it must be possible to revoke only that certificate. How should the team obtain the certificates?"
  options={[
    'Create a certificate authority in AWS Private CA and issue a certificate for each service',
    'Create a self-signed certificate for each service with OpenSSL and store it in Secrets Manager',
    'Create an asymmetric key for each service in AWS KMS and download the public key',
    'Request a public certificate from ACM for each service and validate the domain by DNS',
  ]}
  answer={0}>

**Correct: A**

With **AWS Private CA**, the company runs its own **certificate authority (CA)** and can issue certificates for internal names. The services only have to trust this CA to verify each other. A leaked certificate can be revoked individually, and the other services learn about it through a revocation list or OCSP.

- **Self-signed certificates**: There is no shared certificate authority. Each service would have to trust the other 11 certificates one by one, and there is no way to revoke a single one.
- **Asymmetric KMS keys**: A public key is not a certificate. It contains neither the name of the service nor an issuer, so a TLS connection cannot use it to verify the other side.
- **Public certificates from ACM**: Public certificates work only for public domains that you can prove you own. Internal names ending in `.internal` cannot be validated.

AWS documentation: [What is AWS Private CA?](https://docs.aws.amazon.com/privateca/latest/userguide/PcaWelcome.html), [Planning certificate revocation](https://docs.aws.amazon.com/privateca/latest/userguide/revocation-setup.html)

</Quiz>

Domain 2 complete! On to Domain 3.
