---
sidebar_position: 9
title: Practice Questions
---

# Domain 2 Practice Questions (official-exam style)

Pick your answer first, then click **Show answer & explanation**. This page mirrors the SAA-C03 exam style: **scenario-based stems**, options that are all plausible AWS services (distractors are never obviously wrong), and deliberate **qualifiers** like "MOST cost-effectively / with the LEAST operational overhead / MOST highly available" to force trade-off comparisons. Includes both **single-answer** and **multiple-response (Choose TWO)** questions. These are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={26}
  question="A warehouse operator runs its inventory system on a single EC2 instance. Warehouse staff connect through an ALB, and the data is stored in an RDS database with Multi-AZ enabled. Under the vendor's license, only one server may run the system at any time. If the instance or its entire Availability Zone fails, the system must recover automatically within 15 minutes. The system is available as an AMI and is ready about 3 minutes after an instance starts. Which approach fits best?"
  options={[
    'Create an Auto Scaling group across two Availability Zones, with minimum and maximum capacity set to 1',
    'Keep a stopped instance in another Availability Zone, and have on-call staff start it after a failure',
    'Create an Auto Scaling group across two Availability Zones, with minimum and maximum capacity set to 2',
    'Keep the current instance, and use a CloudWatch alarm to trigger the instance recovery action',
  ]}
  answer={0}>

**Correct: A**

High availability does not always require several running instances. An **Auto Scaling group** replaces a failed instance automatically, and with **minimum and maximum capacity set to 1** it keeps only one running, which respects the license. Because the group spans two Availability Zones, it launches a new instance from the AMI in the other zone when the original zone fails. The data is in RDS and is not affected by the replacement.

- **Stopped spare instance**: It respects the license and can move the system to another Availability Zone, but people have to notice the failure and start the instance, so recovery is not automatic.
- **Two running instances**: One instance in each Availability Zone would shorten the interruption, but both would run the system at the same time, which violates the license.
- **Instance recovery**: It handles failures of the underlying hardware, but the instance stays in its original Availability Zone, so the system cannot recover when that zone fails.

AWS documentation: [Health checks for instances in an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html), [Automatic instance recovery](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html)

</Quiz>

<Quiz
  qnum={2}
  total={26}
  question="An online course platform runs its grade analysis service behind an ALB, on instances from an Auto Scaling group. A full analysis report takes 8 to 10 minutes to produce. During this time the instance returns no data, and it sends the whole file only when the calculation is complete. Teachers report that, at any time of day, a 504 error appears about 1 minute after they click the button, while small reports that finish within 30 seconds work. The logs on the instances show that every report is eventually completed. Which setting should be adjusted?"
  options={[
    'Raise the deregistration delay of the target group to 900 seconds',
    'Raise the cooldown period of the Auto Scaling group to 900 seconds',
    'Raise the connection idle timeout of the ALB to 900 seconds',
    'Raise the stickiness duration of the target group to 900 seconds',
  ]}
  answer={2}>

**Correct: C**

The **idle timeout** of an ALB is 60 seconds by default. When no data passes over a connection for longer than that, the ALB stops waiting and returns a 504 error. A full report takes up to 600 seconds without any data, so the request fails after about 1 minute. With 900 seconds, the ALB waits until the instance sends the file.

- **Deregistration delay**: It lets an instance that is leaving the target group finish its in-flight requests. These errors happen at any time of day and are not related to instances leaving the group.
- **Cooldown period**: It sets how long to wait between two scaling activities and does not affect how long the ALB waits for a response.
- **Sticky sessions**: It decides which instance receives the later requests of the same user and does not extend how long a single request can wait.

AWS documentation: [Application Load Balancers](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html), [Target group attributes for your Application Load Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html)

</Quiz>

<Quiz
  qnum={3}
  total={26}
  question="The search service of a flight comparison website runs in an Auto Scaling group behind an ALB. Each request spends most of its time waiting for responses from airline APIs. A load test shows that response times rise clearly once an instance receives more than 600 requests per minute, while CPU utilization is only 25% at that point. Traffic rises and falls with promotions and news and follows no fixed pattern. The team wants to add instances before response times rise, and to scale in automatically when traffic drops. Which scaling configuration fits best?"
  options={[
    'Target tracking scaling that keeps the average CPU utilization of the group at 50%',
    'Target tracking scaling that keeps the ALB request count per target at 500 per minute',
    'Predictive scaling that plans capacity from the average CPU utilization of the past 14 days',
    'Step scaling that adds instances when the ALB target response time exceeds 2 seconds',
  ]}
  answer={1}>

**Correct: B**

The metric for **target tracking** has to reflect the bottleneck and change in proportion to the number of instances. What reaches its limit first in this service is the number of requests waiting for external responses, not CPU, so the group should track the **request count per target**. The target of 500 is below the critical point of 600, so the group scales out before response times rise, and it also scales in automatically when traffic drops.

- **Tracking average CPU**: CPU is only at 25% with 600 requests per minute. By the time it reaches 50%, each instance handles about 1,200 requests, and response times have long since risen.
- **Predictive scaling**: It suits traffic that repeats daily or weekly. Here traffic follows no fixed pattern, and CPU does not reflect the bottleneck.
- **Step scaling on response time**: It reacts only after response times have already risen, which is too late here, and it does not scale in.

AWS documentation: [Target tracking scaling policies for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html)

</Quiz>

<Quiz
  qnum={4}
  total={26}
  question="An online retailer's order service sends orders to an SQS standard queue, and a warehouse vendor's system reads them and arranges shipping. All queue settings are at their defaults. Once a year the vendor shuts down for 7 days of maintenance and does not read the queue during that time. After it returns, it needs about 1 day to work through the backlog. After last year's maintenance, the orders that had entered the queue first were gone, and the vendor had never received them. How should the queue be adjusted this year so that this does not happen again?"
  options={[
    'Set the receive message wait time to 20 seconds',
    'Extend the message visibility timeout to 12 hours',
    'Configure a dead-letter queue with a maximum receive count of 5',
    'Extend the message retention period to 14 days',
  ]}
  answer={3}>

**Correct: D**

SQS deletes a message once it has been in the queue longer than the **retention period**, whether or not anyone has received it. The default is **4 days**, so during a 7-day shutdown the earliest orders expire before the vendor returns. The shutdown plus the backlog takes about 8 days, and the maximum of 14 days is enough to cover that.

- **Long polling**: It reduces empty responses and therefore the number of requests, but it does not affect how long messages are kept.
- **Visibility timeout**: It starts only after a message has been received. The vendor receives nothing during the shutdown, so messages still expire and are deleted.
- **Dead-letter queue**: A message moves there only after it has been received several times without being processed. These orders were never received even once.

AWS documentation: [Amazon SQS message quotas: retention](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html)

</Quiz>

<Quiz
  qnum={5}
  total={26}
  question="A ticketing platform runs its full website in the Tokyo Region. The Singapore Region has a reduced version that can only look up event schedules. While Tokyo is healthy, every visitor must reach the full website, wherever they connect from. When the health check for Tokyo fails, visitors must be sent to the reduced version automatically, and they must be sent back automatically after Tokyo recovers. How should the Route 53 records be configured?"
  options={[
    'Weighted records, with weight 90 for Tokyo and 10 for Singapore, and health checks',
    'Geolocation records, with Singapore visitors sent to Singapore and others to Tokyo, and health checks',
    'Failover records, with Tokyo as primary and Singapore as secondary, and health checks',
    'Latency records, with one each for Tokyo and Singapore, and health checks',
  ]}
  answer={2}>

**Correct: C**

**Failover routing** is an active-passive setup. While the primary record is healthy, Route 53 answers only with Tokyo. It answers with Singapore only when the health check fails, and it switches back automatically after recovery. Latency, weighted, and geolocation routing can also use health checks to avoid a failed endpoint, but while both sides are healthy they split traffic between them by their own rules.

- **Weighted routing**: While Tokyo is healthy, about one in ten DNS queries would still be answered with the Singapore address.
- **Geolocation routing**: While Tokyo is healthy, visitors located in Singapore would still reach the reduced version.
- **Latency routing**: While Tokyo is healthy, visitors with lower latency to Singapore would still reach the reduced version.

AWS documentation: [Failover routing in Route 53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-failover.html), [Active-active and active-passive failover options](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-configuring-options.html)

</Quiz>

<Quiz
  qnum={6}
  total={26}
  question="A manufacturer's document management system runs on two EC2 instances with its files on EBS, all in the same Availability Zone. If a volume is damaged or this Availability Zone fails, management accepts a loss of at most 3 hours of data (RPO) and recovery within 24 hours (RTO). The CloudFormation templates for rebuilding the environment are ready, and a drill took about 6 hours to complete the restore. Backups of the company's other systems are sent to a recovery Region. Under a customer contract, however, neither the files of this system nor any of its backups may leave the original Region. Which approach fits best?"
  options={[
    'Back up every hour with AWS Backup, and keep the backups in a vault in the original Region',
    'Back up every 4 hours with AWS Backup, and copy the backups to the recovery Region',
    'Back up every 12 hours with AWS Backup, and keep the backups in a vault in the original Region',
    'Replicate continuously to the recovery Region with AWS Elastic Disaster Recovery',
  ]}
  answer={0}>

**Correct: A**

The contract requires the backups to stay in the original Region as well, so they belong in a **vault in the same Region**. EBS snapshots are not tied to one Availability Zone, so they can still be restored in another Availability Zone of the Region when the original one fails. With a backup every hour, the loss stays within the **RPO** of 3 hours, and a restore of about 6 hours fits the **RTO** of 24 hours.

- **Every 4 hours, copied across Regions**: The backups would leave the original Region, which the contract forbids. In the worst case, about 4 hours of data would also be lost, more than the limit of 3 hours.
- **Every 12 hours**: The backups stay in the original Region, but in the worst case about 12 hours of data would be lost, far more than the limit of 3 hours.
- **Elastic Disaster Recovery**: Its RPO is measured in seconds, but the volume contents would be replicated continuously to the recovery Region, which the contract forbids. It fits systems whose data may leave the Region and that can lose only a few seconds of data.

AWS documentation: [Amazon EBS snapshots](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html), [Disaster recovery options in the cloud](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)

</Quiz>

<Quiz
  qnum={7}
  total={26}
  question="A hospital's registration system uses RDS for Oracle in a Single-AZ deployment. If the primary database or its Availability Zone fails, the database must resume service automatically within a few minutes, committed data must not be lost, and the application's connection settings must not need any change. The standby does not need to serve queries. Which approach fits best?"
  options={[
    'Enable automated backups, and restore to another Availability Zone on failure',
    'Convert the database to a Multi-AZ DB instance deployment',
    'Convert the database to a Multi-AZ DB cluster deployment',
    'Add a read replica in another Availability Zone, and promote it on failure',
  ]}
  answer={1}>

**Correct: B**

A **Multi-AZ DB instance deployment** replicates data **synchronously** to a standby instance in another Availability Zone. When the primary fails, RDS fails over automatically, usually within one to two minutes. The endpoint name stays the same, so the connection settings do not change. The standby cannot serve reads, but that is not required here.

- **Restoring from a backup**: A restore creates a new DB instance with a different endpoint, does not happen automatically, and can miss the last few minutes of data.
- **Multi-AZ DB cluster**: It has two standby instances that can serve reads, but it supports only MySQL and PostgreSQL, not Oracle.
- **Promoting a read replica**: A read replica is updated asynchronously, RDS does not promote it automatically, and the application would have to connect to a different endpoint.

AWS documentation: [Multi-AZ DB instance deployments for Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html), [Multi-AZ DB cluster deployments for Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html)

</Quiz>

<Quiz
  qnum={8}
  total={26}
  question="A food delivery platform's Aurora MySQL cluster has one writer and five replicas. Both the app and the finance reports run their queries through the reader endpoint. Whenever the hourly reports run, the app's queries slow down as well. The company wants the reports to use only the two larger replicas and the app to use only the other three. If any one replica fails, both must be able to keep querying, without switching logic in the applications. How should the connections be configured?"
  options={[
    'Connect the app to the reader endpoint, and the reports to a custom endpoint with the two larger replicas',
    'Connect the app to the reader endpoint, and the reports to the instance endpoints of the two larger replicas',
    'Keep both the app and the reports on the reader endpoint, and add two more large replicas',
    'Connect the app and the reports to separate custom endpoints, with three and two replicas as members',
  ]}
  answer={3}>

**Correct: D**

The **reader endpoint** spreads connections across all replicas in the cluster and cannot be limited to some of them. A **custom endpoint** has a defined set of members, so with one endpoint each, the app and the reports no longer share replicas. If a member fails, Aurora directs new connections to the other members of the same endpoint, and the applications do not have to switch.

- **Custom endpoint for the reports only**: The reader endpoint still covers all five replicas, so the app's queries would continue to land on the two that the reports use.
- **Instance endpoints**: An instance endpoint points to a single replica, so the reports would have to switch by themselves after a failure. The app would also still use these two replicas.
- **More replicas**: Capacity grows, but both kinds of queries still share the same replicas, so the reports would continue to affect the app.

AWS documentation: [Amazon Aurora endpoint connections](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.Endpoints.html)

</Quiz>

<Quiz
  qnum={9}
  total={26}
  question="A genomics institute runs its own HDFS cluster on 30 EC2 instances in one Availability Zone, and each data block has three replicas. Last month a rack failed and several instances went down together. For some blocks, all three replicas happened to be on those instances. If HDFS knows which rack each node belongs to, it can place replicas on different racks. The cluster must stay in one Availability Zone, and the number of nodes cannot be reduced. How should the instances be placed?"
  options={[
    'In a single partition placement group, divided evenly among 6 partitions',
    'In a single spread placement group, with the spread level set to rack',
    'In a single cluster placement group, all with the same instance type',
    'In a single Auto Scaling group, with EC2 health checks enabled',
  ]}
  answer={0}>

**Correct: A**

A **partition placement group** divides the instances into partitions that do not share racks with one another. With 30 instances in 6 partitions, each partition holds 5. Once HDFS knows the partition of each node, it can place the three replicas in different partitions, so a single rack failure affects at most one replica.

- **Spread placement group**: It puts every instance on a different rack, but a group allows at most 7 running instances per Availability Zone, so 30 do not fit.
- **Cluster placement group**: It packs instances onto nearby hardware, which suits computing that needs very low latency. A rack failure would be even more likely to take several of them down together.
- **Auto Scaling group**: It replaces failed instances, but it does not control which rack they run on, so all three replicas could still fail together.

AWS documentation: [Placement groups for Amazon EC2 instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html)

</Quiz>

<Quiz
  qnum={10}
  total={26}
  question="A university's attendance system is packaged vendor software that runs on Linux, and its code cannot be modified. It keeps sign-in sessions only in the memory of the application server, and it can write attachments only to a local directory. Today there is one application server, and the database is RDS with Multi-AZ enabled. The university wants to add a second server in another Availability Zone, with an ALB distributing traffic between them. If either Availability Zone fails, the system must remain usable, and affected users may sign in again. Which two actions should be taken? (Choose TWO)"
  options={[
    'Create an EFS file system, and mount it as the attachment directory on both servers',
    'Enable sticky sessions on the ALB target group that contains both servers',
    'Create an ElastiCache for Valkey cache, and store all sign-in sessions in it',
    'Create an io2 volume, and use Multi-Attach to mount it as the attachment directory',
    'Create an S3 bucket, and use the AWS SDK to upload and read attachments',
  ]}
  answer={[0, 1]}>

**Correct: A, B**

Because the code cannot change, the infrastructure has to adapt. A sign-in session exists only in the memory of one server, so **sticky sessions** keep sending each user to the same server. The attachments move to **EFS**, mounted at the original directory, so servers in both Availability Zones read and write the same files. If one Availability Zone fails, its users are sent to the other server and only have to sign in again.

- **ElastiCache**: This is usually the better design when the code can be changed. This software keeps sessions only in the memory of the server.
- **EBS Multi-Attach**: Multi-Attach works only for instances in the same Availability Zone, and these two servers are in different ones.
- **S3 with the AWS SDK**: Access through the SDK requires code changes, and this software can write only to a local directory.

AWS documentation: [Sticky sessions for your Application Load Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/sticky-sessions.html), [Mounting EFS file systems](https://docs.aws.amazon.com/efs/latest/ug/mounting-fs.html)

</Quiz>

<Quiz
  qnum={11}
  total={26}
  question="When a video is published, a video platform sends an event to an SNS standard topic, and three services receive it through SQS queues. The transcoding service has 8 instances, each of which handles one fixed resolution, and all 8 resolutions must be produced for every video. The search index service has 3 instances and the notification service has 1. In each of these two services, the instances share the work, and it is enough for one of them to process each event. No events may be missed if any instance is down for a few hours. How many SQS queues should subscribe to this topic?"
  options={[
    '1',
    '3',
    '10',
    '12',
  ]}
  answer={2}>

**Correct: C**

The number of queues in a **fan-out** depends on how many parties must each process every event. The 8 transcoding instances handle different resolutions, so each of them must receive every event and **needs its own queue**. The instances of the search index service and of the notification service can share the work, so each of these services uses one shared queue. 8 + 1 + 1 = 10 queues. If an instance is down, the events wait in the queue until it recovers.

- **1 queue**: All 12 instances would compete for the messages in one queue, and each event would normally reach only one of them.
- **3 queues**: With one queue per service, the 8 transcoding instances would share a queue. Only one of them would take each event, so each video would get only one resolution. This number is enough when the instances of a service are interchangeable.
- **12 queues**: With one queue per instance, all 3 search index instances would process the same event instead of sharing the work.

AWS documentation: [Common Amazon SNS scenarios: fanout](https://docs.aws.amazon.com/sns/latest/dg/sns-common-scenarios.html), [Amazon SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)

</Quiz>

<Quiz
  qnum={12}
  total={26}
  question="The EC2 instances of an online course site run in an Auto Scaling group behind an ALB, and the group keeps all of its default settings. Lately the web process sometimes hangs. The ALB has already stopped sending requests to that instance, yet it stays in the group until someone terminates it by hand. New instances also need about 6 minutes after boot to load course data before they can respond. The team wants hung instances to be replaced automatically and new instances to come into service without trouble. Which two changes should be made? (Choose TWO)"
  options={[
    'Shorten the target group\'s health check interval to 10 seconds',
    'Turn on ELB health checks for the Auto Scaling group',
    'Use a CloudWatch alarm action to recover the instances',
    'Set the group\'s health check grace period to 10 minutes',
    'Set the group\'s default cooldown to 10 minutes',
  ]}
  answer={[1, 3]}>

**Correct: B, D**

By default the group uses only **EC2 status checks**, which still pass when the instance is fine but the web process hangs, so nothing is replaced. With **ELB health checks** turned on, instances that the ALB reports as unhealthy are terminated and replaced as well. Loading takes 6 minutes, longer than the console default of 300 seconds, so the **health check grace period** must also be extended. Otherwise new instances are marked unhealthy before they finish loading and are replaced again and again.

- **Shorter check interval**: The ALB already detects the problem and stops sending traffic, but the group does not act on that result, so faster detection replaces nothing.
- **CloudWatch recovery action**: It handles failed system status checks caused by the underlying hardware. Here the web process hangs while the system status check still passes.
- **Default cooldown**: It sets how long a simple scaling policy waits after one scaling activity before the next, and has nothing to do with when health checks start to count for a new instance.

AWS documentation: [Health checks for instances in an Auto Scaling group](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html), [Set the health check grace period](https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html)

</Quiz>

<Quiz
  qnum={13}
  total={26}
  question="A payment platform sends debit instructions through an SQS FIFO queue and uses the member number as the message group ID. When a network timeout occurs, the sender resends the same debit within 1 minute, with the send time field in the message body changed to the time of the retry. As a result, some debits have been executed twice. The team wants each debit to be processed only once, with the debits of each member still handled in order. Which approach fits best?"
  options={[
    'Use the debit number as the message group ID',
    'Extend the queue\'s visibility timeout to 10 minutes',
    'Use the debit number as the message deduplication ID',
    'Turn on content-based message deduplication for the queue',
  ]}
  answer={2}>

**Correct: C**

When a FIFO queue receives messages with the same **deduplication ID** within 5 minutes, it delivers only one of them. With the debit number as that ID, a resent debit counts as the same message even though its body differs. The **message group ID** is still the member number, so the order is not affected.

- **Debit number as the group ID**: The group ID only decides which messages are handled in order and removes no duplicates. With the debit number, the order of one member's debits would no longer be guaranteed either.
- **Longer visibility timeout**: It keeps a message that is being processed away from other consumers, but a resent debit is a separate message and is processed anyway.
- **Content-based deduplication**: It uses a SHA-256 hash of the body as the ID. The send time changes on each retry, so the hash differs and both messages are delivered.

AWS documentation: [Exactly-once processing in FIFO queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html), [Using the message deduplication ID](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagededuplicationid-property.html)

</Quiz>

<Quiz
  qnum={14}
  total={26}
  question="A logistics platform pushes shipment updates through an SNS topic directly to the HTTPS endpoints of 8 partners. The topic and its subscriptions use the default settings. Some partners restart their servers every week, their endpoints cannot be reached for about 10 minutes, and the updates from that period never arrive. The platform wants these updates to be delivered automatically to the same endpoints after the partners recover, and it does not want to write or run any program for resending them. Which approach fits best?"
  options={[
    'Configure a DLQ on each SNS subscription that points to an SQS queue',
    'Switch to an SNS FIFO topic with message archiving and replay',
    'Turn on delivery status logging for the SNS topic to CloudWatch Logs',
    'Adjust the SNS retry policy for HTTPS and raise the number of retries',
  ]}
  answer={3}>

**Correct: D**

When an endpoint cannot be reached, SNS tries again according to its **retry policy**. By default it gives up after a few retries, which does not cover an outage of 10 minutes. For HTTPS endpoints, the number of retries and the delay between them can be customized, up to 1 hour in total. For example, 60 retries at intervals of 20 seconds cover 20 minutes, so the messages are delivered automatically after the partner recovers.

- **DLQ on the subscriptions**: It stores undelivered messages in a queue but does not send them again. The platform would have to write a program that takes them out and resends them. It fits when messages must be kept through an outage of several hours.
- **FIFO topic with archive and replay**: It can replay past messages, but a FIFO topic does not support HTTPS endpoints, so the updates could not reach the current endpoints of the partners.
- **Delivery status logging**: The logs contain details such as the message ID and the status code. They show which messages were not delivered, but they do not send anything again.

AWS documentation: [Amazon SNS message delivery retries](https://docs.aws.amazon.com/sns/latest/dg/sns-message-delivery-retries.html), [Configuring a dead-letter queue for an SNS subscription](https://docs.aws.amazon.com/sns/latest/dg/sns-configure-dead-letter-queue.html)

</Quiz>

<Quiz
  qnum={15}
  total={26}
  question="A biotech company connects its data center and its VPC with Direct Connect. The applications in the VPC use names in app.example.net, a Route 53 private hosted zone whose records change often, while the DNS servers in the data center manage corp.example.net. Workstations in the data center must now be able to reach the applications in the VPC by name and must still be able to resolve corp.example.net. Hosts in the VPC do not need to look up names of the data center. Which approach fits best?"
  options={[
    'Point the VPC to the data center DNS servers with a DHCP option set',
    'Create a Route 53 Resolver inbound endpoint and set up forwarding on the data center DNS',
    'Create a Route 53 Resolver outbound endpoint and a forwarding rule for the data center\'s domain',
    'Create a Route 53 private hosted zone for the data center\'s domain and import the current records',
  ]}
  answer={1}>

**Correct: B**

The queries come from the data center and must be answered by Route 53 Resolver in the VPC. The direction is inward, so an **inbound endpoint** is needed. It provides private IP addresses in the VPC. The DNS servers in the data center **forward** queries for app.example.net to them and receive the current records of the private hosted zone, while they still answer corp.example.net themselves.

- **DHCP option set**: It changes only the DNS servers that hosts in the VPC use and does nothing for the workstations. The hosts in the VPC would even lose access to the names in the private hosted zone.
- **Outbound endpoint**: The direction is reversed. It sends queries from hosts in the VPC to the data center, and the workstations still could not look up names in the private hosted zone.
- **Imported data center records**: It gives hosts in the VPC a copy of the data center's names, but the workstations still could not look up app.example.net.

AWS documentation: [Forwarding DNS queries between VPCs and your network](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html), [DHCP option sets in Amazon VPC](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_DHCP_Options.html)

</Quiz>

<Quiz
  qnum={16}
  total={26}
  question="A hotel chain runs its booking application in both Tokyo and Frankfurt. Room availability, bookings, and payments are kept in several tables, and most queries join some of them. Nearly all writes come from Tokyo. Frankfurt mainly runs queries, which must be answered by a local database. Its occasional writes may be a little slower, but the application cannot be changed to open a separate connection to Tokyo. If Tokyo fails completely, Frankfurt must be able to take over within a few minutes and lose at most a few seconds of data. Which design fits best?"
  options={[
    'Use ElastiCache for Valkey with a Global Datastore across both Regions',
    'Use Aurora Global Database with write forwarding in the secondary Region',
    'Use DynamoDB with global table replicas in both Regions',
    'Use RDS for MySQL with a read replica in the other Region',
  ]}
  answer={1}>

**Correct: B**

**Aurora Global Database** replicates the data to a cluster in the secondary Region, usually in less than 1 second, so Frankfurt can run its join queries locally. With **write forwarding**, the application still connects only to its local cluster, and Aurora forwards the writes to Tokyo, which only makes them a little slower. If Tokyo fails, the cluster in Frankfurt can be promoted to primary, usually within minutes.

- **ElastiCache Global Datastore**: It is an in-memory key-value store that cannot run join queries, and the cluster in the secondary Region does not accept writes.
- **DynamoDB global table**: Both Regions could write directly, but DynamoDB does not support joins, so the data model and the queries would have to be redesigned. It fits systems that read and write single items by primary key.
- **RDS cross-Region read replica**: The replica is read-only. Writes from Frankfurt would need a separate connection to the primary database in Tokyo, and the application cannot be changed that way.

AWS documentation: [Using Amazon Aurora Global Database](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html), [Switchover and failover in Amazon Aurora Global Database](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html)

</Quiz>

<Quiz
  qnum={17}
  total={26}
  question="The Auto Scaling group of a news website uses target tracking to keep average CPU utilization at 80%, and new instances need 8 minutes before they can serve traffic. Nobody can predict when major news breaks. Traffic then grows by 60% within a few minutes, the existing instances are overloaded at once, and pages take very long to load until the new instances are in service. The team wants the site to respond normally even while it waits for new instances, and it accepts a somewhat higher compute cost at all times for this. Which approach fits best?"
  options={[
    'Switch to step scaling and add more instances at each step',
    'Add a predictive scaling policy and keep target tracking',
    'Add scheduled actions for each peak and keep target tracking',
    'Lower the target value of target tracking as the only policy',
  ]}
  answer={3}>

**Correct: D**

At a target of 80%, traffic that grows by 60% needs 80% × 1.6 = 128% of the CPU, which is more than the existing instances can provide. With a **lower target value** such as 50%, the group always keeps some extra instances. A surge then reaches only about 50% × 1.6 = 80%, which gets the site through the 8 minutes of **startup time**. The price is a higher compute cost at all times, which the team accepts.

- **Step scaling**: It adds instances after an alarm. However many it adds at once, they need 8 minutes before they can serve traffic, and the existing instances would still be overloaded during that time.
- **Predictive scaling**: It forecasts capacity from daily and weekly patterns in past metrics, and major news follows no pattern. It fits traffic that largely repeats.
- **Scheduled actions**: They need a date and time that are set in advance, and nobody knows when major news will break.

AWS documentation: [Target tracking scaling policies for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html), [Predictive scaling for Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html)

</Quiz>

<Quiz
  qnum={18}
  total={26}
  question="A stock photo website keeps its images in an S3 bucket in its primary Region and shows only the images that the bucket currently lists. The company wants the same collection in a bucket in the standby Region, so that the website can read from it directly if the primary Region fails. The standby bucket must contain both the images collected over the past 5 years and all images added in the future. When an image is withdrawn and deleted from the primary bucket, the standby bucket must automatically stop listing it as well. It does not matter if replication takes a few hours. Versioning is already enabled on both buckets. Which two actions should be taken? (Choose TWO)"
  options={[
    'Create an S3 Multi-Region Access Point that includes both buckets',
    'Create a replication rule to the standby bucket with S3 Replication Time Control',
    'Create a replication rule to the standby bucket with delete marker replication',
    'Back up the bucket daily with AWS Backup and copy the backups to the standby Region',
    'Run a one-time S3 Batch Replication job for the existing objects',
  ]}
  answer={[2, 4]}>

**Correct: C, E**

In a bucket with versioning, deleting an image only adds a **delete marker**. A replication rule does not carry it over to the standby bucket by default, so this has to be enabled for both buckets to list the same images. A replication rule also handles only objects that are uploaded after it takes effect, so the images from the past 5 years are added with **S3 Batch Replication**.

- **S3 Multi-Region Access Point**: It provides one global endpoint that routes requests to one of the buckets. By itself it copies neither objects nor delete markers to the standby Region.
- **Replication rule with RTC**: It aims to replicate new objects within 15 minutes, which is not needed here. The rule does not include delete markers, so withdrawn images would still be listed in the standby bucket.
- **Daily AWS Backup**: A backup must be restored before it can be read, so the website could not read from it directly when the primary Region fails.

AWS documentation: [Replicating delete markers between buckets](https://docs.aws.amazon.com/AmazonS3/latest/userguide/delete-marker-replication.html), [Replicating existing objects with S3 Batch Replication](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-batch-replication-batch.html)

</Quiz>

<Quiz
  qnum={19}
  total={26}
  question="A publisher is moving its website from its data center to AWS. Each environment has its own public domain name, and the www record is hosted in Route 53. The team first wants about 10% of visitors to use the new environment on AWS, while the rest still go to the data center. If the new environment fails, DNS must automatically stop directing visitors to it. How should the records be configured?"
  options={[
    'Weighted records with proportional weights and associated health checks',
    'Weighted records with proportional weights and a TTL of 30 seconds',
    'Failover records with the AWS environment as the primary and associated health checks',
    'Failover records with the AWS environment as the primary and a TTL of 30 seconds',
  ]}
  answer={0}>

**Correct: A**

**Weighted records** answer in proportion to their weights, so 10 for AWS and 90 for the data center sends about 10% of queries to AWS. With **health checks** associated, Route 53 picks only from healthy records. When the new environment fails, every query is answered with the data center, and no additional failover records are needed.

- **Weighted records with a short TTL**: The split is right, but Route 53 does not know that the new environment has failed and keeps sending about 10% of queries to it. A short TTL only makes clients ask again sooner.
- **Failover records with health checks**: It switches automatically on failure, but while AWS is healthy, all visitors go to the new environment instead of about 10%.
- **Failover records with a short TTL**: It has no proportions, so all visitors are directed to AWS, and without a health check nothing switches when the new environment fails.

AWS documentation: [Active-active and active-passive failover options](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-configuring-options.html), [Weighted routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html)

</Quiz>

<Quiz
  qnum={20}
  total={26}
  question="A brokerage needs every order status change to reach both its accounting system and its marketing analytics system, and the publisher wants to publish only once. Accounting must process the changes of each customer in the order they were sent, and a message that is published twice must not be booked twice. Marketing analytics does not care about order or duplicates and must keep using the SQS standard queue that is already in production. Which design meets the requirements?"
  options={[
    'SNS FIFO topic; SQS FIFO queue for accounting and standard queue for analytics',
    'SNS standard topic; SQS FIFO queue for accounting and standard queue for analytics',
    'SNS FIFO topic; SQS FIFO queues for both accounting and analytics',
    'SNS standard topic; SQS standard queues for both accounting and analytics',
  ]}
  answer={0}>

**Correct: A**

An **SNS FIFO topic** keeps messages of the same message group in order and removes duplicates that are published within 5 minutes of each other, and an **SQS FIFO queue** carries both guarantees through to accounting. A FIFO topic can also deliver to a **standard queue**. That side guarantees neither order nor the absence of duplicates, which does not matter to marketing analytics.

- **Standard topic with a FIFO queue**: An SQS FIFO queue cannot subscribe to a standard topic, so this combination cannot be set up.
- **FIFO queues on both sides**: It provides order and deduplication, but marketing analytics would have to give up the standard queue that is already in production.
- **Standard types throughout**: Standard topics and queues offer only best-effort ordering and can deliver a message twice, so accounting could process changes out of order or book them twice.

AWS documentation: [Amazon SNS FIFO topics](https://docs.aws.amazon.com/sns/latest/dg/sns-fifo-topics.html), [Amazon SQS FIFO queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues.html)

</Quiz>

<Quiz
  qnum={21}
  total={26}
  question="The back-end hosts of a sensor data platform run in IPv6-only private subnets and need to connect out to a vendor's update servers, which also have IPv6 addresses. Security policy requires that hosts on the internet cannot open connections to them, even if someone changes a security group by mistake. The team also does not want to maintain any forwarding hosts of its own. Which approach fits best?"
  options={[
    'Launch a NAT instance in a public subnet and route ::/0 to it',
    'Create a NAT gateway in a public subnet and route ::/0 to it',
    'Attach an internet gateway to the VPC and route ::/0 to it',
    'Create an egress-only internet gateway and route ::/0 to it',
  ]}
  answer={3}>

**Correct: D**

IPv6 addresses are globally unique, so outbound connections need no address translation. An **egress-only internet gateway** allows only IPv6 connections that are opened from inside the VPC. It blocks connections that are initiated from outside, however the security groups are configured, and AWS manages it.

- **NAT instance**: The team would have to patch it, monitor it, and handle its failures, which is exactly the kind of forwarding host it does not want to maintain.
- **NAT gateway**: It suits outbound traffic from IPv4 hosts. For IPv6 hosts it only translates traffic to IPv4 destinations (NAT64) and does not forward traffic to IPv6 destinations.
- **Internet gateway**: It passes IPv6 traffic in both directions, so blocking inbound connections depends on other settings such as security groups. One mistaken security group change could let outside hosts connect.

AWS documentation: [Egress-only internet gateways](https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html), [DNS64 and NAT64 for NAT gateways](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-nat64-dns64.html)

</Quiz>

<Quiz
  qnum={22}
  total={26}
  question="A corporate group has 20 department accounts in one AWS Organizations organization. Each account has its own VPC that runs only a few hosts yet still takes up a CIDR range, and the private address space available to the company is almost used up. The company wants far fewer VPCs, but each department must still create and manage resources in its own account, with the costs charged to that account. Which approach fits best?"
  options={[
    'Move all resources to a VPC in the central account and grant access with IAM roles',
    'Create a transit gateway and attach the VPCs of all the departments to it',
    'Share the subnets of a central VPC with the department accounts through AWS RAM',
    'Publish services in a central VPC through PrivateLink for the department VPCs to use',
  ]}
  answer={2}>

**Correct: C**

**VPC sharing** uses **AWS RAM** to share the subnets of one VPC with other accounts in the same organization. Each department creates resources directly in the shared subnets and no longer needs its own VPC or address range. The resources still belong to the account that created them, which also keeps control of their permissions and pays for them, while the central account manages route tables and gateways.

- **Everything in one account**: There would be fewer VPCs, but the resources and their costs would sit in the central account instead of in each department's own account.
- **Transit gateway**: It connects the 20 VPCs to one another, but neither the number of VPCs nor the address space they take up goes down.
- **PrivateLink**: It gives other VPCs private access to a single service, so the hosts of each department still need their own VPC and address range.

AWS documentation: [Share your VPC subnets with other accounts](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing.html), [What is AWS Resource Access Manager?](https://docs.aws.amazon.com/ram/latest/userguide/what-is.html)

</Quiz>

<Quiz
  qnum={23}
  total={26}
  question="An exchange runs its matching system in a colocation building, and a Direct Connect location is in the same building. A single 10 Gbps connection currently links the system to AWS. If this connection or a single device on the AWS side fails, traffic must switch to a backup automatically. The latency of the backup path must be just as steady, and the traffic must not cross the internet. If the whole building fails, a data center in another city takes over, which already has its own connection. The company does not plan to rent any circuits that lead out of this building. Which approach fits best?"
  options={[
    'Set up a Site-to-Site VPN connection as the backup for the Direct Connect line',
    'Add a connection at the current location and combine both into a LAG',
    'Set up a second connection at the same location on a different AWS device',
    'Set up a second connection at a different Direct Connect location',
  ]}
  answer={2}>

**Correct: C**

Where the second connection ends depends on which failure it must survive. Here that is the loss of a connection or of a **single AWS device**, so a second connection to **another AWS device** at the same location is enough. Both lines stay inside the building with steady latency, and BGP automatically moves the traffic to the other line when one fails. If the whole building fails, the data center in the other city takes over.

- **Site-to-Site VPN**: It can take over automatically, but the traffic would cross the internet and the latency would vary. It fits when both are acceptable and the backup should cost less.
- **LAG**: All of its members must end on the same AWS device, so they fail together with that device. It fits when several connections are to be used as one.
- **Connection at a different location**: It survives the failure of an entire location, but it needs a circuit that leads out of the building, which the company does not plan to rent. The data center in the other city already covers a failure of the building.

AWS documentation: [What is AWS Direct Connect?](https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html), [Requesting cross connects at Direct Connect locations](https://docs.aws.amazon.com/directconnect/latest/UserGuide/Colocation.html)

</Quiz>

<Quiz
  qnum={24}
  total={26}
  question="A data center connects to VPC B over a Site-to-Site VPN, and VPC B has a peering connection with VPC A. The data center can reach VPC B, and VPC A and VPC B can reach each other, but the data center cannot reach the hosts in VPC A, although the security groups and network ACLs have been confirmed to allow the traffic. The company plans to add one VPC every quarter and wants the data center to reach all of them without creating a new VPN connection each time. Which approach fits best?"
  options={[
    'Add routes for one another\'s ranges in the data center, VPC A, and VPC B',
    'Create a transit gateway and attach the VPN and all of the VPCs to it',
    'Create a virtual private gateway for VPC A and a second VPN connection to it',
    'Enable private DNS name resolution on both sides of the peering connection',
  ]}
  answer={1}>

**Correct: B**

VPC peering is **not transitive**: the VPN of VPC B serves only VPC B, and traffic from the data center is not forwarded across the peering connection to VPC A. A **transit gateway** is a hub that forwards traffic between the VPN and all attached VPCs, and each new VPC needs only one more attachment.

- **Added routes**: However complete the routes are, a peering connection does not forward traffic that comes from a VPN, so it gets no further than VPC B.
- **Second VPN connection**: The data center would reach VPC A, but every additional VPC would need another VPN connection.
- **DNS resolution over peering**: It only affects whether host names resolve to private IP addresses. The problem here is that traffic is not forwarded, so connecting by IP address fails too.

AWS documentation: [VPC peering limitations](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html), [What is AWS Transit Gateway?](https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html)

</Quiz>

<Quiz
  qnum={25}
  total={26}
  question="A TV station that has just started using AWS must move 90 TB of archive footage from a NAS in its data center to S3 within 3 weeks, and the NAS will be retired afterward. Tests show that the existing internet line can spare 1 Gbps around the clock for this move. The team needs to verify that the copied content matches the source, but does not want to write its own transfer and verification programs. Which approach fits best?"
  options={[
    'Order Snowball Edge devices, load the data, and ship them back for import to S3',
    'Order a 10 Gbps Direct Connect line and transfer to S3 over it with DataSync',
    'Deploy an S3 File Gateway on premises and copy the footage to its file share',
    'Deploy a DataSync agent on premises and transfer to S3 over the existing line',
  ]}
  answer={3}>

**Correct: D**

90 TB is 720,000 Gb, which takes about **8.3 days** at 1 Gbps. Even at 80% efficiency it takes about 10.4 days, still within 3 weeks. With enough bandwidth, neither offline devices nor a dedicated line are needed. **DataSync** handles the transfer and then compares checksums between the source and the destination.

- **Snowball Edge**: It has been closed to new customers since November 2025, so a TV station that has just started using AWS cannot order it, and the available bandwidth makes offline transfer unnecessary.
- **New Direct Connect line**: A new line usually takes weeks to provision and could miss the deadline, and a one-time move does not justify a long-term line.
- **S3 File Gateway**: It suits on-premises applications that keep using S3 through a file interface. Here the NAS will be retired after the move, and the team would still have to handle copying and comparison itself.

AWS documentation: [What is AWS DataSync?](https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html), [DataSync data verification options](https://docs.aws.amazon.com/datasync/latest/userguide/configure-data-verification-options.html)

</Quiz>

<Quiz
  qnum={26}
  total={26}
  question="A manufacturer is working on two tasks at once. First, its on-premises backup software writes backup files to an NFS share on an aging NAS, and from now on the files must be stored in S3. Only the write path in the backup software can be changed, and an audit program in the cloud must be able to read the files directly as S3 objects. Second, a 2 TB on-premises Oracle database must be migrated to Aurora PostgreSQL. The schema has already been converted, and the cutover may cause at most 15 minutes of downtime. Which two actions should be taken? (Choose TWO)"
  options={[
    'Run a full load with AWS DMS and replicate changes until cutover',
    'Deploy a Tape Gateway from Storage Gateway in the data center',
    'Deploy an S3 File Gateway from Storage Gateway in the data center',
    'Deploy a Volume Gateway from Storage Gateway in the data center',
    'Run a single full load with AWS DMS during the cutover window',
  ]}
  answer={[0, 2]}>

**Correct: A, C**

The gateway type depends on **the interface that the backup software writes to**. It writes to an NFS share, and **S3 File Gateway** offers the same interface and stores each file as one S3 object that the audit program can read directly. A full load of 2 TB usually takes hours, so keeping downtime within 15 minutes requires DMS to **replicate changes continuously (CDC)**, which leaves only the last few changes for the cutover.

- **Tape Gateway**: It emulates a tape library for software that backs up to tape. This software writes to NFS, and virtual tapes cannot be read directly as S3 objects.
- **Volume Gateway**: It provides iSCSI block storage and keeps data as volumes and snapshots, so the audit program cannot read individual files as S3 objects.
- **Full load only**: Writes to the database must stop during the load, and loading 2 TB in 15 minutes would need a sustained rate of about 18 Gbps. In practice it takes hours.

AWS documentation: [How Storage Gateway works](https://docs.aws.amazon.com/storagegateway/latest/userguide/StorageGatewayConcepts.html), [Ongoing replication (CDC) with AWS DMS](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html)

</Quiz>

---

Done already? Review again 👉 [Domain 2 Key Points / Flashcards](/saa/domain-2/flashcards), or move on to the next domain 👉 [Domain 3: Design High-Performing Architectures](/saa/domain-3/).
