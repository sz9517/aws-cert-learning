---
sidebar_position: 7
title: Domain 3 Quiz
---

# Domain 3 Practice Questions (official-exam style)

Pick your answer first, then click **Show answer & explanation**. This page mirrors the DVA-C03 exam style: **scenario-based stems from a developer deployment point of view**, testing the development details and trade-offs of **testing and deployment** — CI/CD (CodePipeline stages, the CodeBuild buildspec, the CodeDeploy appspec, build permissions, where to put secrets), IaC (CloudFormation change sets and DeletionPolicy, stack updates, when to use SAM vs CDK), deployment strategies (how to choose blue/green, canary, rolling, in-place, Lambda alias weighting, fast rollback), containers (ECR image tags, task definitions, Fargate vs EC2, task role vs execution role), and testing (unit vs integration, mocks, AI-assisted testing still needs human verification). Options are all plausible AWS approaches (distractors are never obviously wrong), and some questions use **qualifiers** like "MOST aligned with best practice / MOST secure / BEST for fast rollback" to force comparison. Includes both **single-answer** and **multiple-response (Choose TWO)** questions. These are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={20}
  question="The CodePipeline pipeline (V2) of a food delivery platform runs after every merge to main. Its acceptance stage deploys to the test environment with CodeDeploy and, after that succeeds, runs integration tests with CodeBuild. The whole stage takes about 20 minutes. When merges are frequent, some executions that are still waiting to enter the acceptance stage are overtaken by newer executions and do not continue, so those merges are never tested on their own. The company requires that every merge completes acceptance in order and accepts longer waiting times. Which approach fits best?"
  options={[
    'Give the integration test action a higher runOrder than the deployment action',
    'Change the execution mode of the pipeline from SUPERSEDED to QUEUED',
    'Add a fixed wait at the start of the buildspec for the integration tests',
    'Configure the acceptance stage to retry all actions automatically on failure',
  ]}
  answer={1}>

**Correct: B**

In the default **SUPERSEDED** mode, a newer execution can overtake one that is still waiting, which suits pipelines in which only the latest version matters. In **QUEUED** mode, executions wait in line in the order in which they started and go through the acceptance stage one at a time, so every merge is tested on its own.

- **Higher runOrder**: It sets the order of the actions within a stage, and the tests here already start after the deployment succeeds. Waiting executions would still be overtaken.
- **Fixed wait**: The acceptance stage would be occupied for longer, so more executions wait outside it and are even more likely to be overtaken.
- **Automatic stage retry**: The overtaken executions never entered the acceptance stage, and the stage did not fail, so no retry is triggered.

AWS documentation: [Set or change the pipeline execution mode](https://docs.aws.amazon.com/codepipeline/latest/userguide/execution-modes.html), [How pipeline executions work](https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts-how-it-works.html)

</Quiz>

<Quiz
  qnum={2}
  total={20}
  question="A pipeline first runs unit tests with CodeBuild and then uses CodeDeploy to deploy a PHP website to a group of EC2 instances. The website does not need to be compiled. The tests pass, but the deployment fails on every instance with an error saying that the agent cannot find an AppSpec file in the revision. The root of the repository contains appspec.yml, a scripts directory, and a site directory that holds all of the website code. The CodeDeploy action uses the output artifact of CodeBuild, and the artifacts section of the buildspec lists only the test report, report.xml. Which change fixes this problem?"
  options={[
    'Change the input artifact of the CodeDeploy action to SourceArtifact from the source stage',
    'Upload a revision with aws deploy push in the post_build phase of the buildspec',
    'Copy appspec.yml and the scripts directory to the application directory on every instance',
    'Add appspec.yml and the scripts directory to artifacts in the buildspec',
  ]}
  answer={0}>

**Correct: A**

The **input artifact** of the CodeDeploy action is the revision that the agent uses. Here the build artifact contains only the test report, while the AppSpec file, the scripts, and the website code are all in the repository. The action should therefore use **SourceArtifact** from the source stage. The order of the stages stays the same, so a failed test still prevents the deployment.

- **aws deploy push**: This uploads a separate revision, but the deployment action in the pipeline still uses the output artifact of CodeBuild, which still has no appspec.yml.
- **Files on the instances**: The agent reads the AppSpec file from the revision. It does not use a file in the application directory.
- **More files in artifacts**: The agent would find the AppSpec file, but the artifact still lacks the website code in the site directory, so the deployment cannot find the files to install.

AWS documentation: [CodePipeline pipeline structure reference](https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html), [CodeDeploy AppSpec file reference](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file.html)

</Quiz>

<Quiz
  qnum={3}
  total={20}
  question="A team keeps its internal npm packages, which are updated often, in CodeArtifact. A developer obtained an authorization token on a laptop and pasted it into an environment variable of the CodeBuild project. All builds worked that day, but the next morning a build received a 401 error while running npm ci. The team wants builds to keep working without anyone having to refresh a credential regularly. Which approach fits best?"
  options={[
    'Store the token in Secrets Manager and reference it in env in the buildspec',
    'Run aws codeartifact login to get a token before the packages are installed',
    'Enable an S3 cache for the CodeBuild project to keep downloaded npm packages',
    'Allow the service role to read packages in the CodeArtifact repository policy',
  ]}
  answer={1}>

**Correct: B**

A CodeArtifact authorization token is valid for **at most 12 hours**, so every build must get a new one. Running **`aws codeartifact login`** in the buildspec uses the CodeBuild service role to obtain a fresh token and writes it to the npm configuration. The team has no long-term credential to look after.

- **Token in Secrets Manager**: The stored value is still the same short-lived token, so builds receive a 401 error again after it expires. This approach suits long-lived tokens from a third-party registry.
- **S3 cache**: These packages are updated often. New versions that are not in the cache still have to be downloaded from CodeArtifact with a valid token.
- **Repository policy**: The resource policy decides who may read packages. npm still needs a valid token to authenticate.

AWS documentation: [AWS CodeArtifact authentication and tokens](https://docs.aws.amazon.com/codeartifact/latest/ug/tokens-authentication.html)

</Quiz>

<Quiz
  qnum={4}
  total={20}
  question="A manufacturer uses CodeDeploy to deploy an application to 12 on-premises servers. On every server, operators placed a conf/site.ini file by hand, with content that differs per site. The new revision includes a sample conf/site.ini for the first time, and the deployment fails because the file already exists. The team wants all other files to be updated normally, and every site must still run with its current settings after the deployment. Which approach fits best?"
  options={[
    'Set file_exists_behavior to OVERWRITE in appspec.yml',
    'Enable autoRollbackConfiguration for the deployment group',
    'Delete existing target files in a BeforeInstall hook script',
    'Set file_exists_behavior to RETAIN in appspec.yml',
  ]}
  answer={3}>

**Correct: D**

**file_exists_behavior** decides what happens when a file already exists in the target location and was not placed there by the previous deployment. **RETAIN** keeps the version on the server and continues the deployment, and all other files are updated as usual. The default, DISALLOW, makes the deployment fail, which is what the team sees now.

- **OVERWRITE**: It replaces the file on the server with the sample from the revision, so the existing settings of every site are lost.
- **Automatic rollback**: It redeploys the last successful revision after the failure. The file conflict remains, and the other files are not updated.
- **Deleting files before installation**: After the deletion, the installation places the sample file, and the existing settings of each site are gone.

AWS documentation: [CodeDeploy AppSpec file reference](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file.html), [Redeploy and roll back a deployment with CodeDeploy](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html)

</Quiz>

<Quiz
  qnum={5}
  total={20}
  question="An online course platform uses CodeDeploy for in-place deployments to EC2 instances behind an ALB and wants to add two scripts. The first script copies the report templates of the current version to a backup directory, because the new revision overwrites these templates. The second script sends test requests to the application on the local instance, and an instance that does not pass must not receive traffic again. Which two settings fit best? (Choose TWO)"
  options={[
    'Run the first script in the AfterInstall hook',
    'Run the first script in the BeforeInstall hook',
    'Run the second script in the ValidateService hook',
    'Run the second script in the AfterAllowTraffic hook',
    'Run the second script in the AfterInstall hook',
  ]}
  answer={[1, 2]}>

**Correct: B, C**

After an instance stops receiving traffic, it goes through ApplicationStop, BeforeInstall, the file copy, AfterInstall, ApplicationStart and ValidateService, and then traffic is restored. **BeforeInstall** runs before the new files overwrite the old ones, so the backup is still possible. **ValidateService** runs after the application has started and before traffic is restored, and if the script fails, the deployment on that instance stops.

- **Backup in AfterInstall**: It runs after the new files have been copied. By then, the original report templates are already overwritten.
- **Test in AfterAllowTraffic**: It runs after the instance receives traffic again. If the test does not pass, users are already connected to that instance.
- **Test in AfterInstall**: The new version has not started at this point, so the test requests cannot show whether it works.

AWS documentation: [AppSpec 'hooks' section](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html)

</Quiz>

<Quiz
  qnum={6}
  total={20}
  question="While cleaning up a CloudFormation template, a developer renames the logical ID of a DynamoDB table from Table1 to OrdersTable and changes nothing else. In the template, the table has the fixed name orders, set with TableName. It has no DeletionPolicy, and the production stack has no stack policy. The developer updates the stack directly with the new template. What is the result?"
  options={[
    'The update succeeds, and the original table uses the new logical ID',
    'The update fails, and the original table and its data stay unchanged',
    'An empty table is created, and the original table is deleted',
    'An empty table is created, and the original table stays in the account',
  ]}
  answer={1}>

**Correct: B**

CloudFormation identifies a resource by its **logical ID**, so changing it means removing one resource and adding another. During the update, the new resource is created first, but the name orders is still used by the original table. The creation therefore fails, and the original table is not affected. A **change set** shows this addition and this removal before the update.

- **Only the logical ID changes**: In a direct stack update, CloudFormation treats the two logical IDs as two different resources and does not carry over the original table.
- **Original table deleted**: This is the result without TableName: the new table gets a generated name, and the original table is then deleted.
- **Both tables exist**: This requires a table without a fixed name and with DeletionPolicy: Retain. This template meets neither condition.

AWS documentation: [Understand update behaviors of stack resources](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-update-behaviors.html), [Name type](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-properties-name.html)

</Quiz>

<Quiz
  qnum={7}
  total={20}
  question="A team is retiring an old CloudFormation stack. Three applications still use the RDS for PostgreSQL instance in this stack, and the instance will later be imported into another stack. Its subnet group and security groups already belong to the network stack. When the old stack is deleted, the database must keep serving on its current endpoint, and all other resources must be removed as well. Which change should the team make before deleting the stack?"
  options={[
    'Set DeletionProtection to true on the database resource and update the stack',
    'Turn on termination protection for the old stack in its stack settings',
    'Add DeletionPolicy: Snapshot to the database resource and update the stack',
    'Add DeletionPolicy: Retain to the database resource and update the stack',
  ]}
  answer={3}>

**Correct: D**

With **DeletionPolicy: Retain**, CloudFormation leaves this resource in place when the stack is deleted. The instance, its endpoint and its data stay as they are, and the other resources are deleted as usual. The database can later be **imported** into another stack.

- **RDS deletion protection**: RDS refuses to delete the instance, so the deletion of the stack fails and the old stack cannot be retired.
- **Termination protection**: It blocks the deletion of the whole stack, so the other resources cannot be removed either.
- **DeletionPolicy: Snapshot**: It deletes the instance after taking a snapshot, so the three applications have no database until a restore is complete.

AWS documentation: [DeletionPolicy attribute](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-deletionpolicy.html), [Protect a CloudFormation stack from being deleted](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html)

</Quiz>

<Quiz
  qnum={8}
  total={20}
  question="On a Mac with Apple silicon, a developer uses sam build and sam deploy to deploy a Node.js 24.x thumbnail function with the x86_64 architecture. Its sharp dependency contains native binaries. All local unit tests pass, but every invocation fails after deployment, and the logs show that sharp cannot be loaded in a linux-x64 environment. Which approach fits best?"
  options={[
    'Build with sam build --use-container instead, then deploy again',
    'Change the function architecture to arm64, then build and deploy again',
    'Move sharp to a Lambda layer in the template, then build and deploy again',
    'Configure esbuild bundling in the template, then build and deploy again',
  ]}
  answer={0}>

**Correct: A**

Native binaries must match the operating system and architecture on which the function runs. Running `sam build` directly on a Mac installs the macOS version of sharp. With **`--use-container`**, the build runs in a **Linux container** that resembles the Lambda execution environment, so the package contains a version that the function can load.

- **arm64 architecture**: The Mac is arm64, but the installed binaries are for macOS, so they still cannot be loaded in the Linux environment of Lambda.
- **Lambda layer**: The layer is also built on this Mac and still contains the macOS version of sharp. Layers are useful for sharing packages between functions.
- **esbuild bundling**: This only bundles JavaScript code. The native binaries of sharp are not replaced with the Linux version.

AWS documentation: [Image repositories for AWS SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-image-repositories.html)

</Quiz>

<Quiz
  qnum={9}
  total={20}
  question="A team writes a CDK application in TypeScript. The code creates a CloudWatch alarm only if the environment variable STAGE is prod. In the build stage, the pipeline sets STAGE=dev and runs cdk synth once. It then uses cdk deploy --app cdk.out to deploy this same output first to the development account and then to the production account, and the step for the production account sets STAGE=prod. The stack is not tied to an account or a Region, and both deployments succeed. Which environments have the alarm?"
  options={[
    'Both environments have the alarm',
    'Only the development environment has the alarm',
    'Only the production environment has the alarm',
    'Neither environment has the alarm',
  ]}
  answer={3}>

**Correct: D**

CDK code runs during **synthesis (synth)**. Conditions and loops are resolved at that point, and the result is a CloudFormation template with fixed content. `cdk.out` was produced with STAGE=dev and contains no alarm. `cdk deploy --app cdk.out` deploys this output directly and does not run the code again. The team can define one stack per environment in the same application, or synthesize again with STAGE=prod before deploying to the production account.

- **Both environments**: STAGE was dev during synthesis, so the condition was not met and the output contains no alarm to create.
- **Development only**: The code creates the alarm when STAGE is prod, and this output was synthesized with STAGE=dev, so the development account gets no alarm.
- **Production only**: This would be the result if the production step synthesized the application again. Here it deploys the existing `cdk.out`, so STAGE=prod does not change the template.

AWS documentation: [AWS CDK Developer Guide](https://docs.aws.amazon.com/cdk/v2/guide/home.html)

</Quiz>

<Quiz
  qnum={10}
  total={20}
  question="An insurance company uses CodeDeploy for blue/green deployments to EC2 instances behind an ALB. The last deployment succeeded, but 50 minutes after the traffic switch, the team found an error in premium calculations. The original instances had already been terminated by then, and launching new instances and installing the old version took 25 minutes. The company requires that it can return to the old version within a few minutes at any time in the first 3 hours after the switch, and it accepts the extra instance cost. Which approach fits best?"
  options={[
    'Extend the deregistration delay in the target group of the ALB',
    'Extend the wait time before CodeDeploy reroutes traffic to the new instances',
    'Enable automatic rollback in CodeDeploy for failed deployments',
    'Extend the wait time before CodeDeploy terminates the original instances',
  ]}
  answer={3}>

**Correct: D**

A blue/green deployment can be rolled back quickly because **the original instances still run the old version**. When the **wait time** before CodeDeploy terminates the original instances is extended to 3 hours, the team can route traffic back to them during that period, without launching instances or installing the old version again.

- **Deregistration delay**: It gives in-flight requests more time to finish. It does not stop CodeDeploy from terminating the original instances.
- **Later traffic rerouting**: It delays the moment when traffic is switched. After the switch, the original instances are still terminated soon.
- **Rollback on failure**: This deployment ended with the status succeeded, so a calculation error does not trigger a rollback for failed deployments.

AWS documentation: [Redeploy and roll back a deployment with CodeDeploy](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html), [What is CodeDeploy? (blue/green deployments)](https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html)

</Quiz>

<Quiz
  qnum={11}
  total={20}
  question="The recommendation service of a video platform runs on Amazon ECS behind an ALB. In the last release, the new version first received 10% of the traffic and took over the remaining 90% at once after 15 minutes. The local caches of the new tasks were not warm yet, a flood of requests reached the database, and its CPU utilization rose to 100%. Operators switched back to the old version by hand only 20 minutes later. The team requires that traffic to the new version increases smoothly, without another large jump, and that the service returns to the old version automatically when the database CPU is too high. Which two settings fit best? (Choose TWO)"
  options={[
    'Set the deployment strategy of the service to LINEAR and configure the bake time',
    'Specify CloudWatch alarms in the deployment configuration and enable rollback',
    'Set the deployment strategy of the service to CANARY and configure the bake time',
    'Turn on the deployment circuit breaker in the configuration and enable rollback',
    'Set the deployment strategy of the service to BLUE_GREEN and configure the bake time',
  ]}
  answer={[0, 1]}>

**Correct: A, B**

**LINEAR** shifts traffic in several small, equal steps with a bake time between them, so the caches can warm up gradually. With **CloudWatch alarms** and rollback in the deployment configuration, an alarm on the database CPU makes ECS mark the deployment as failed and return to the last successful deployment.

- **CANARY strategy**: After the bake time, it shifts all of the remaining traffic at once, which is another large jump like the last one.
- **Deployment circuit breaker**: It checks whether tasks start and reach a steady state, not the database CPU, and it works only with rolling updates.
- **BLUE_GREEN strategy**: It switches all production traffic to the new version at once, which is the kind of large jump that the team must avoid.

AWS documentation: [Amazon ECS deployment types](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html), [How CloudWatch alarms detect Amazon ECS deployment failures](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-alarm-failure.html)

</Quiz>

<Quiz
  qnum={12}
  total={20}
  question="The customer applications of a fintech company invoke an interest calculation function through its prod alias. After the code of a new release is written, internal auditors must validate it for one week with a separate application, and during this time customers may use only the old version. Developers will keep changing the function, but what the auditors validate must not change during that week. Which approach fits best?"
  options={[
    'Publish a new version and configure weighted routing on the prod alias',
    'Keep the new code in $LATEST and do not publish a version yet',
    'Publish a new version and create a second alias that points to it',
    'Publish a new version and shift the prod alias with CodeDeploy',
  ]}
  answer={2}>

**Correct: C**

The content of a published **version** does not change, and an **alias** is a name that points to a version. With a separate alias for the new version, the application of the auditors invokes that alias while customers keep using the old version through prod. After the validation, prod can point to the same version.

- **Weighted routing**: It distributes invocations at random according to the weights, so the new version would handle some customer requests.
- **Using $LATEST**: Every code update by the developers changes $LATEST, so what the auditors validate would not stay fixed.
- **Shift with CodeDeploy**: It shifts the prod alias that customers use, so customers reach the new version as soon as traffic starts to shift.

AWS documentation: [Lambda function aliases](https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html), [Lambda function versions](https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html)

</Quiz>

<Quiz
  qnum={13}
  total={20}
  question="A ticketing website runs on Elastic Beanstalk in an environment with 6 instances and an ALB, and orders come in all day. The new version changes the format in which orders are stored in the database, and orders are corrupted whenever the old and new versions process requests at the same time. The company accepts that the website is unavailable for a few minutes during a deployment. Which deployment policy fits best?"
  options={[
    'All at once',
    'Rolling with additional batch',
    'Rolling',
    'Immutable',
  ]}
  answer={0}>

**Correct: A**

**All at once** updates all instances at the same time. The website is unavailable for a short time, but there is no period in which both versions serve requests together, as there is with a deployment in batches. The company accepts a few minutes of downtime, so the drawback of this policy is not a problem here.

- **Rolling with additional batch**: It adds a batch of instances to keep full capacity and then updates in batches, so two versions process requests during the deployment.
- **Rolling**: It updates in batches. During the deployment, some instances run the new version and others the old one, so both process requests at the same time.
- **Immutable**: It launches a separate set of instances with the new version, and they receive traffic together with the old version until the deployment is complete.

AWS documentation: [Deploying applications to Elastic Beanstalk environments](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.deploy-existing-version.html)

</Quiz>

<Quiz
  qnum={14}
  total={20}
  question="A team pushes new images to ECR with the staging tag several times a day, and its ECS test environment is then updated automatically. This process must not change. The image from Wednesday morning passed full acceptance testing and is scheduled for production next Tuesday, and its content must be exactly the same as in the acceptance test. The base image in the Dockerfile is updated every week. Which approach fits best?"
  options={[
    'Make the tags in the ECR repository immutable and reference the image by tag',
    'Rebuild the image from the same Git commit in the production pipeline',
    'Reference the image by its digest in the production task definition',
    'Reference the image by the staging tag in the production task definition',
  ]}
  answer={2}>

**Correct: C**

A tag can be moved to another image, while a **digest** is calculated from the content of an image and always refers to that same image. When the production task definition references the image from Wednesday by its digest, production runs exactly what was accepted. After the staging tag has moved, this image no longer has a tag, so the team should also make sure that an ECR lifecycle policy does not delete it.

- **Immutable tags**: ECR would then reject every new push with the staging tag, which breaks the daily update process of the test environment.
- **Rebuild from the same commit**: The base image is updated every week, so a rebuild from the same commit can still produce an image with different content.
- **staging tag**: By next Tuesday, the staging tag has moved to a newer image, so the deployed content is not what was accepted.

AWS documentation: [Pulling an image from Amazon ECR](https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-pull-ecr-image.html), [Image tag mutability in Amazon ECR](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html)

</Quiz>

<Quiz
  qnum={15}
  total={20}
  question="An online tutoring platform has packaged its live whiteboard service as a container and is about to deploy it to AWS. A lesson lasts up to 3 hours. Teacher and student connect to the same task over WebSocket, and the whiteboard content exists only in the memory of this task, so a lesson must start over if the task is reclaimed. The team has only two developers, who do not want to choose instance types or patch operating systems. Which way to run the service fits best?"
  options={[
    'Run it as a Lambda container image with a WebSocket API',
    'Run it on ECS with an EC2 Auto Scaling group',
    'Run it on ECS with Fargate On-Demand capacity',
    'Run it on ECS with Fargate Spot capacity',
  ]}
  answer={2}>

**Correct: C**

With **Fargate**, AWS provisions and patches the underlying hosts, and the team only declares the CPU and memory of the task. **On-Demand capacity** is not reclaimed when AWS needs capacity, so connections can last until a 3-hour lesson ends.

- **WebSocket API and Lambda**: A single WebSocket API connection lasts at most 2 hours, which is shorter than the longest lesson. Each message is also a separate invocation that may run in another execution environment, so the content in memory would not be consistent.
- **EC2 Auto Scaling group**: The team would have to choose instance types, update AMIs, and patch operating systems, which is what they do not want to do. It is worth considering when the hosts need custom settings.
- **Fargate Spot**: When AWS needs the capacity back, it stops the task after a two-minute warning. The lesson in progress is interrupted, and the whiteboard content in memory is lost.

AWS documentation: [AWS Fargate on Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html), [Fargate capacity providers](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-capacity-providers.html)

</Quiz>

<Quiz
  qnum={16}
  total={20}
  question="An ECS service that runs on Fargate works well, and the standard output of its container goes to CloudWatch Logs. The new version has two changes. The task definition uses environmentFiles to point to an environment variable file in an S3 bucket. While it handles requests, the application writes audit records to another log group with the AWS SDK. Which two permissions should be added before the new version is deployed? (Choose TWO)"
  options={[
    'Allow the deployment role to read the file in S3',
    'Allow the task execution role to write to CloudWatch Logs',
    'Allow the task execution role to read the file in S3',
    'Allow the task role to write to CloudWatch Logs',
    'Allow the task role to read the file in S3',
  ]}
  answer={[2, 3]}>

**Correct: C, D**

The key is who makes the call. ECS downloads the environment variable file before the container starts and uses the **task execution role** for it. SDK calls from the running application use the **task role**, and writing to a log group is no exception.

- **Deployment role**: The deployment only registers a task definition that contains the ARN of the file. It does not read the file.
- **Task execution role writes logs**: This role covers the standard output of the container, which already works. The application writes the audit records with the SDK, and the SDK receives the credentials of the task role.
- **Task role reads S3**: ECS downloads the environment variable file before the application starts, and the application itself does not read S3. With the permission only here, the task fails to start.

AWS documentation: [Use a file to pass environment variables to a container](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/use-environment-file.html), [IAM roles for tasks](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html)

</Quiz>

<Quiz
  qnum={17}
  total={20}
  question="A team adds a feature to a Lambda function that publishes order events to an SNS topic. The function and its execution role are defined in the same SAM template. The unit tests replace the SNS client with a stub, and they all pass. A developer also runs the function on a laptop with sam local invoke, and the notification arrives. After the release, the function receives AccessDenied when it calls SNS. The team wants the pipeline to catch this kind of problem before the production deployment. Which step should be added?"
  options={[
    'Deploy the same template to a test environment, and run integration tests',
    'Check the template with sam validate --lint in the build environment',
    'Run the function with sam local invoke in the build environment',
    'Make the stub in the unit tests throw an AccessDenied exception',
  ]}
  answer={0}>

**Correct: A**

The cause of this kind of problem is a missing permission in the **execution role** of the function, such as `sns:Publish`. When the same template is deployed to a test environment, the function runs on AWS with an execution role that has the same permissions, so **integration tests** hit the same error as production.

- **sam validate**: It checks the syntax and structure of the template. It does not compare the APIs that the code calls with the actions that the execution role allows.
- **sam local invoke**: The function would call SNS with the credentials of the build environment. This tests the permissions of the build project, not those of the execution role.
- **Stub throws an exception**: This verifies how the code handles the error. The test creates the error itself, so it does not show which permission the execution role really lacks.

AWS documentation: [Testing Lambda functions](https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html), [Local testing with the AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-local.html)

</Quiz>

<Quiz
  qnum={18}
  total={20}
  question="An inventory function uses a DynamoDB condition expression to keep stock from going below zero. Last week someone broke the condition, but the unit tests still passed, because the stub in the tests always returns success. On every commit, the team wants to verify the real result of the condition expression for different stock levels. The build environment has no AWS credentials, and the company does not allow tests to access any AWS account. Which approach fits best?"
  options={[
    'Run the function with sam local invoke and pass in test events',
    'Let the stub return success or a failed condition per test case',
    'Start DynamoDB Local in the build environment for the tests',
    'Create an on-demand table in a test account for the tests',
  ]}
  answer={2}>

**Correct: C**

The database evaluates the condition expression, so the test must let an engine really run it. **DynamoDB Local** offers the DynamoDB API inside the build environment and evaluates the **condition expression** without an AWS account.

- **sam local invoke**: It runs the function locally but does not emulate DynamoDB. The function still calls the table on AWS, which fails in this environment.
- **Stub response per test case**: The test case decides what is returned, and the condition expression itself is never evaluated. The tests still pass when the condition is wrong.
- **Table in a test account**: A real table evaluates the condition correctly, but the build environment has no credentials, and tests are not allowed to access an AWS account.

AWS documentation: [DynamoDB condition expressions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html), [Testing Lambda functions](https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html)

</Quiz>

<Quiz
  qnum={19}
  total={20}
  question="An online retailer is going to refactor a shipping fee function that was written ten years ago. The requirements documents were lost long ago. More than ten sales channels have reconciled their accounts with the results of this function for years. Some of the amounts look unreasonable, but the company requires that the results after the refactoring are exactly the same as now. The function currently has only a few unit tests for ordinary amounts, and the team plans to have an AI tool complete the tests before the refactoring. Which approach fits best?"
  options={[
    'Add a pipeline step that generates the tests again on every commit',
    'Have the tool read the code, and add more tests for boundary values',
    'Generate the tests from acceptance criteria, and have developers review them',
    'Replace line coverage with branch coverage, and raise the merge threshold',
  ]}
  answer={1}>

**Correct: B**

The refactoring must not change any result, so **the behavior of the existing code** is the standard. The tool reads the code and uses the current output as the expected values. Such tests are called **characterization tests**. First confirm that all tests pass with the old code, and run the same tests again after the refactoring. If one of the tested amounts changes, a test fails.

- **New tests on every commit**: If the refactoring changes an amount, the newly generated expected value changes with it. The tests still pass, and the team does not notice the difference.
- **Tests from acceptance criteria**: The requirements documents are lost. Newly written acceptance criteria would reflect the amounts that developers consider reasonable, which may differ from the current results. For new features, the requirements are a good source of expected values.
- **Branch coverage**: It shows only which branches the tests have executed. It cannot tell whether the amounts after the refactoring are the same as now.

AWS documentation: [Kiro documentation](https://kiro.dev/docs/), [Testing Lambda functions](https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html)

</Quiz>

<Quiz
  qnum={20}
  total={20}
  question="A pipeline created a stack with a CloudFormation deploy action and specified that the cfn-deploy role creates the resources. This role can manage Lambda and DynamoDB. Later the pipeline is down, so a developer runs update-stack on a laptop. The new template adds a DynamoDB table, and the command does not specify a role. The developer is allowed to update this stack but has no DynamoDB permissions and no iam:PassRole permission. What is the result of this update?"
  options={[
    'It succeeds, and the cfn-deploy role creates the table',
    'It fails, and the iam:PassRole permission is missing',
    'It fails, and a DynamoDB permission is missing',
    'It succeeds, and the pipeline service role creates the table',
  ]}
  answer={0}>

**Correct: A**

CloudFormation remembers the **service role** of a stack and uses it for later operations. This update specifies no role, so CloudFormation keeps using cfn-deploy, which creates the table. Anyone who can update the stack uses the permissions of this role indirectly, so the service role should have only **least privilege** permissions.

- **Missing iam:PassRole**: The caller needs this permission to specify a role in the command. Here no role is specified, and CloudFormation keeps using the existing role of the stack.
- **Missing DynamoDB permission**: This would be the result for a stack without a service role, where CloudFormation uses the permissions of the caller. This stack already has cfn-deploy.
- **Pipeline service role**: It runs the pipeline and hands cfn-deploy over to CloudFormation. It does not create the resources in the stack, and this update does not go through the pipeline.

AWS documentation: [UpdateStack: the RoleARN parameter](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStack.html), [Continuous delivery with CodePipeline](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/continuous-delivery-codepipeline.html)

</Quiz>

Domain 3 complete! On to Domain 4.
