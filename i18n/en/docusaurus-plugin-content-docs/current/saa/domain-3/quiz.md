---
sidebar_position: 9
title: Practice Questions
---

# Domain 3 Practice Questions (official exam style)

Pick your answer first, then click "**Show answer & explanation**". This page mirrors the SAA-C03 official style: **scenario-based stems**, options that are all plausible AWS services (distractors are not obviously wrong), and deliberate **qualifiers** like "highest performance / lowest latency / least operational overhead / most cost-effective" to force a trade-off. It includes both **single-answer** and **multiple-answer (Choose TWO)** questions. All questions are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={24}
  question="A mapping company has two kinds of jobs that must run automatically after a file is uploaded to S3. Video transcoding handles 15-second drone clips and takes about 20 seconds per clip. Thumbnail generation handles large satellite images, takes about 3 hours per image, and cannot be split into smaller steps. Uploads are irregular, and some days there are none. The team does not want to manage servers or pay for idle time. Which combination fits best?"
  options={[
    'An EC2 Auto Scaling group for both transcoding and thumbnails',
    'ECS tasks on Fargate for transcoding, and Lambda for thumbnails',
    'Lambda for transcoding, and ECS tasks on Fargate for thumbnails',
    'Lambda for transcoding, and Lambda for thumbnails as well',
  ]}
  answer={2}>

**Correct: C**

The deciding factor is **run time per job**. A standard **Lambda** function can run for at most 30 minutes, so an S3 event can trigger the 20-second transcoding directly, and there is no compute charge when no files arrive. A thumbnail job needs 3 hours, which suits an ECS task on **Fargate**: the S3 event starts the task through EventBridge, charges stop when it finishes, and there are no hosts to maintain.

- **EC2 Auto Scaling group**: Both jobs can finish, and the group can scale in to zero, but the team would still have to update and patch the operating system.
- **The reverse**: Fargate can run the 20-second transcoding, but the 3-hour thumbnail job would exceed Lambda's maximum run time and be stopped.
- **Lambda for both**: Transcoding is fine, but a thumbnail job needs 3 hours and would reach Lambda's maximum run time before it finishes.

AWS documentation: [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html), [AWS Fargate for Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html)

</Quiz>

<Quiz
  qnum={2}
  total={24}
  question="A packet analysis program has been containerized and must run without interruption all year. Before the containers start, the Linux kernel of the host must load a packet capture module supplied by a vendor. The operations team has no Kubernetes experience and does not plan to adopt it. Which approach fits best?"
  options={[
    'Run the containers with Amazon ECS on Fargate',
    'Run the containers with Amazon ECS on EC2 instances',
    'Run the containers with Amazon EKS on Fargate',
    'Run the container image on Lambda with provisioned concurrency',
  ]}
  answer={1}>

**Correct: B**

Control over the **host kernel** requires running the containers on **EC2 instances** that the team manages: a custom AMI or a startup script loads the module first, and ECS then places the containers, with no Kubernetes involved. In return, the team patches and scales the hosts. When host control is not needed, Fargate is less work.

- **ECS on Fargate**: It removes host maintenance, but AWS controls the hosts, so the team cannot load its own kernel module on them.
- **EKS on Fargate**: AWS controls the hosts, so the module cannot be loaded, and the team would also have to adopt Kubernetes, which it does not plan to do.
- **Lambda container image**: A function has no access to the host kernel, and each invocation has a maximum run time, so it cannot host a program that never stops.

AWS documentation: [Amazon ECS launch types](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/launch_types.html)

</Quiz>

<Quiz
  qnum={3}
  total={24}
  question="An online education platform runs more than a dozen stateless API services on a self-built Kubernetes cluster in its data center, and all deployment settings are YAML files and Helm charts. The team is moving the services to AWS and wants to keep using the existing settings instead of rewriting them in another format. It also no longer wants to patch or scale hosts. How should the services be deployed?"
  options={[
    'Deploy on Amazon ECS, with the containers on Fargate',
    'Deploy on Amazon ECS, with the containers on self-managed EC2 hosts',
    'Deploy on Amazon EKS, with the containers on Fargate',
    'Deploy on Amazon EKS, with the containers on self-managed EC2 nodes',
  ]}
  answer={2}>

**Correct: C**

**Amazon EKS** provides the standard Kubernetes API, so the existing YAML files and Helm charts can be reused. When the containers run on **Fargate**, AWS supplies and patches the underlying hosts and allocates capacity to each workload, so the team no longer manages hosts.

- **ECS on Fargate**: AWS maintains the hosts, but ECS uses its own task definitions, so the YAML files and Helm charts would have to be rewritten. It is usually simpler when there are no Kubernetes settings to keep.
- **ECS on self-managed hosts**: The settings would have to be rewritten as ECS task definitions, and the team would still patch and scale the hosts.
- **EKS on self-managed nodes**: The existing settings still work, but the team would keep patching and scaling the nodes.

AWS documentation: [AWS Fargate for Amazon EKS](https://docs.aws.amazon.com/eks/latest/userguide/fargate.html)

</Quiz>

<Quiz
  qnum={4}
  total={24}
  question="A weather company runs its observation database on a single EC2 instance built on the Nitro System. The database holds about 2 TB, and the EBS performance limit of the instance is high enough. At peak, it needs 120,000 IOPS, and read and write latency of up to 10 milliseconds is acceptable. After the instance is stopped and started again, the data must still be there. If a volume fails, the team can restore a snapshot and import the missing data again from the source files. Which solution meets these requirements at the lowest storage cost?"
  options={[
    'One gp3 volume with provisioned IOPS set to the maximum',
    'One io2 volume with a specified number of provisioned IOPS',
    'Two gp3 volumes at maximum IOPS, combined in a RAID 0 array',
    'Instance store volumes, with the data backed up to S3 every hour',
  ]}
  answer={2}>

**Correct: C**

A single gp3 volume tops out at 80,000 IOPS, but two of them in a **RAID 0** array reach up to 160,000 IOPS, above the required 120,000. gp3 latency is in the single-digit millisecond range, which meets the limit of 10 milliseconds, and both storage and IOPS cost less than with io2. The trade-off is that **all data is lost if either volume fails**, which is acceptable here because the team can restore a snapshot and import the missing data again.

- **One gp3 volume**: The price is low, but a single volume tops out at 80,000 IOPS, about two thirds of the peak demand.
- **One io2 volume**: It can be provisioned with up to 256,000 IOPS and also meets the performance needs, but both its storage and its IOPS cost more, so it is not the cheapest solution. It suits workloads that need latency consistently below 1 millisecond.
- **Instance store**: IOPS and latency are usually sufficient, but the data is gone once the instance stops and has to be restored from a backup.

AWS documentation: [Amazon EBS volume types](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html), [Instance store volumes](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html)

</Quiz>

<Quiz
  qnum={5}
  total={24}
  question="The content management system of a news website runs on 30 Linux EC2 instances spread across three Availability Zones. All instances must read and write the same files at the same time through ordinary file paths. If any Availability Zone fails, the remaining instances must still be able to access every file. The amount of data is hard to predict, and the team does not want to specify capacity in advance. Which storage solution meets these requirements?"
  options={[
    'An FSx for Lustre file system mounted on all instances',
    'An EFS Regional file system mounted on all instances',
    'An io2 volume with Multi-Attach, attached to the instances',
    'An EFS One Zone file system mounted on all instances',
  ]}
  answer={1}>

**Correct: B**

**Amazon EFS** lets many Linux instances mount the same files at the same time over NFS, and its capacity grows and shrinks automatically with the files. The **Regional** type stores data in multiple Availability Zones, and instances use the mount target in their own Availability Zone, so the others can still read and write when one Availability Zone fails.

- **FSx for Lustre**: Each file system resides in a single Availability Zone, so every instance loses access if that Availability Zone fails. It suits HPC and model training that need very high throughput.
- **io2 Multi-Attach**: A volume can be attached to at most 16 instances in the same Availability Zone, and its capacity must be specified in advance.
- **EFS One Zone**: Mounting and automatic growth both fit, but the data is kept in a single Availability Zone, so the remaining instances lose access if that Availability Zone fails.

AWS documentation: [EFS file system types](https://docs.aws.amazon.com/efs/latest/ug/availability-durability.html)

</Quiz>

<Quiz
  qnum={6}
  total={24}
  question="Vehicles in Europe and South America continuously upload driving data files to an S3 bucket in the Tokyo Region. Each file is about 200 KB, and about 8,000 files arrive per second in total, all under the uploads/ prefix. The fleet management company finds that every file takes a long time to upload and that 503 Slow Down errors are frequent. Which TWO actions together bring the most improvement? (Choose TWO)"
  options={[
    'Enable S3 Transfer Acceleration, and upload through its endpoint',
    'Write to multiple prefixes, with a separate prefix for each vehicle',
    'Use multipart upload, and send the parts of each file in parallel',
    'Set up cross-Region replication to copy objects to a bucket in Europe',
    'Write to multiple prefixes, with a separate prefix for each day',
  ]}
  answer={[0, 1]}>

**Correct: A, B**

The uploads are slow because of **distance**: with **Transfer Acceleration**, vehicles connect to the nearest edge location, and the data then travels to Tokyo over the AWS backbone. The 503 errors come from the **request rate on a single prefix**: S3 supports at least 3,500 writes per second per prefix, and 8,000 ÷ 3,500 is about 2.3, so the traffic must be spread evenly over at least 3 prefixes, which a prefix per vehicle achieves.

- **Multipart upload**: Each part must be at least 5 MB except the last one, so a 200 KB file cannot be split, and every file adds create and complete requests. It suits files of 100 MB or more.
- **Cross-Region replication**: Objects are written to the bucket in Tokyo first and replicated afterwards, so neither the upload distance nor the request rate on the prefix changes.
- **A prefix per day**: All files of the same day still go to one prefix, so the request rate on it remains 8,000 per second and the 503 errors continue.

AWS documentation: [Best practices design patterns: optimizing Amazon S3 performance](https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html), [S3 Transfer Acceleration](https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html)

</Quiz>

<Quiz
  qnum={7}
  total={24}
  question="A pharmaceutical company runs molecular simulations for six weeks at a time. The job uses 400 Linux compute nodes that read and write the same file system in parallel and need 300 GB per second of aggregate throughput. Intermediate results exist only on this file system and must not be lost if any file server fails. Which storage solution fits best?"
  options={[
    'FSx for Lustre with the Persistent deployment type',
    'FSx for Lustre with the Scratch deployment type',
    'Amazon EFS with the Elastic throughput mode',
    'Instance store on each node, synchronized every hour',
  ]}
  answer={0}>

**Correct: A**

**FSx for Lustre** is designed for parallel access by many nodes and can reach hundreds of gigabytes per second or more in aggregate. The **Persistent** deployment type replicates data within its Availability Zone and replaces a failed file server automatically, which suits jobs that run for weeks and cannot lose intermediate results.

- **Scratch deployment**: Throughput is sufficient, but this deployment type does not replicate data, so data is lost when a file server fails. It suits short-term data that can be regenerated.
- **Amazon EFS**: Durability is not a problem, but the throughput limit of a single file system is far below 300 GB per second. It suits general file sharing.
- **Instance store**: Each node sees only its own disks, so the nodes cannot work on one file system in parallel, and the data on a node disappears when the node stops.

AWS documentation: [Deployment and storage class options for FSx for Lustre file systems](https://docs.aws.amazon.com/fsx/latest/LustreGuide/using-fsx-lustre.html)

</Quiz>

<Quiz
  qnum={8}
  total={24}
  question="An architecture firm is moving its file server to AWS. Its Linux rendering hosts support only NFS, while Windows workstations open the same project files over SMB and keep using the existing Active Directory permissions. The team wants to maintain a single copy of the files and does not want to manage file servers. Which solution should the firm choose?"
  options={[
    'An FSx for OpenZFS file system',
    'An Amazon EFS Regional file system',
    'An FSx for Windows File Server file system',
    'An FSx for NetApp ONTAP file system',
  ]}
  answer={3}>

**Correct: D**

**FSx for NetApp ONTAP** can serve the same volume over **NFS and SMB** at the same time and can join the existing Active Directory. One copy of the files serves both Linux and Windows, and AWS manages the file servers.

- **FSx for OpenZFS**: It serves files over NFS and does not support SMB, so the Windows workstations cannot open files the way they do now.
- **Amazon EFS**: Linux hosts can mount it over NFS, but it supports neither SMB nor Windows clients.
- **FSx for Windows File Server**: It supports SMB and Active Directory but does not offer NFS, so the Linux hosts in this scenario cannot mount it. It fits when all clients use SMB.

AWS documentation: [Accessing FSx for ONTAP data: supported clients and protocols](https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/supported-fsx-clients.html)

</Quiz>

<Quiz
  qnum={9}
  total={24}
  question="A mobile game company is building an item trading system. Each trade must update buyer, seller, and item data together, and either all updates succeed or none do. The support and operations teams keep asking for new query conditions that combine these three kinds of data. The peak load is about 500 trades per second. Which database fits best?"
  options={[
    'Amazon Aurora MySQL-Compatible Edition',
    'Amazon Redshift with a multi-node cluster',
    'Amazon DynamoDB with global secondary indexes',
    'Amazon OpenSearch Service with multiple indexes',
  ]}
  answer={0}>

**Correct: A**

Query conditions that keep changing and combine several kinds of data suit a **relational database**: SQL can combine conditions and join tables at any time, and all updates of one trade fit in a single **ACID transaction**. For Aurora, 500 trades per second is a modest load.

- **Redshift**: It suits aggregate analysis over large historical data, not hundreds of small transactional writes per second.
- **DynamoDB**: It supports transactional writes across items, but it has no joins, and each new query condition may require another index or a redesigned primary key. It suits data that is always looked up by known keys.
- **OpenSearch Service**: It suits full-text search and log analytics, but it cannot guarantee that several updates all succeed or are all rolled back.

AWS documentation: [Choosing an AWS database service](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/databases-on-aws-how-to-choose.html)

</Quiz>

<Quiz
  qnum={10}
  total={24}
  question="A booking platform runs RDS for PostgreSQL as a Single-AZ instance, and heavy query traffic saturates its CPU at peak. The company also requires writes to recover automatically within one minute if the Availability Zone of the database fails. The team wants one deployment option that solves both problems. Which approach fits best?"
  options={[
    'Move to an instance class with more CPUs, and keep the existing endpoint',
    'Convert to a Multi-AZ DB cluster, and send queries to its reader endpoint',
    'Create a read replica in another Availability Zone, and send queries to it',
    'Convert to a Multi-AZ instance deployment, and send queries to the standby',
  ]}
  answer={1}>

**Correct: B**

A **Multi-AZ DB cluster** has one writer and two **readable standby instances** in three Availability Zones. Sending queries to the reader endpoint takes load off the writer. If the writer fails, one of the standbys takes over automatically, typically in under 35 seconds.

- **Larger instance class**: It relieves the CPU for a while, but the database still runs in one Availability Zone and cannot recover automatically if that Availability Zone fails.
- **Read replica**: It offloads queries, but RDS does not promote a read replica automatically, so someone has to act when the Availability Zone fails.
- **Multi-AZ instance deployment**: It fails over automatically, but the standby in this deployment does not accept connections, so it cannot serve queries.

AWS documentation: [Multi-AZ DB cluster deployments](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html)

</Quiz>

<Quiz
  qnum={11}
  total={24}
  question="A ticketing company processes purchases with Lambda, and every execution environment connects directly to the writer endpoint of an Aurora MySQL database. When sales open, thousands of functions run concurrently and the database keeps reporting that it has run out of connections, although its CPU is only at 30%. All purchase requests must be processed immediately, and the company does not want a larger database just for the connections. Which approach fits best?"
  options={[
    'Move to a larger instance class, and keep the direct connections',
    'Set reserved concurrency on the function, below the connection limit',
    'Add RDS Proxy, and connect the functions to the proxy endpoint instead',
    'Add Aurora Replicas, and connect the functions to the reader endpoint',
  ]}
  answer={2}>

**Correct: C**

**RDS Proxy** keeps a **connection pool** to the database and lets many short-lived Lambda connections share a small number of database connections. The bottleneck here is the number of connections, not compute capacity, and the code only has to switch to the proxy endpoint.

- **Larger instance class**: The connection limit grows with memory, but the CPU already has headroom, so the company would pay more just for connections, which it does not want.
- **Reserved concurrency**: It keeps connections low, but purchase requests above the limit are throttled and cannot be processed immediately.
- **Aurora Replicas**: Purchases are writes, and the reader endpoint handles only read-only queries, so the number of connections to the writer does not drop.

AWS documentation: [Using Amazon RDS Proxy for Aurora](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-proxy.html)

</Quiz>

<Quiz
  qnum={12}
  total={24}
  question="A hotel booking site caches room prices from Aurora in ElastiCache. When the cache has no entry, the site queries the database, then writes the result to the cache with a TTL of 1 hour. Hotels change prices in a third-party software package that writes directly to Aurora and cannot be modified, so travelers often see old prices. The company accepts that an old price remains for up to two minutes, the database can handle more queries, and the development team can change only the site. Which approach fits best?"
  options={[
    'Shorten the TTL of the cached entries to 1 minute',
    'Replace ElastiCache with an Amazon DAX cluster',
    'Add replica nodes to the shards of the ElastiCache cluster',
    'Update the cached entry with every write to the database',
  ]}
  answer={0}>

**Correct: A**

Prices are written by a software package that cannot be modified and does not notify the site of changes, so the simplest approach is to let **cache entries expire sooner**. With a **TTL of 1 minute**, an old price remains for about 1 minute at most, within the two minutes that the company accepts. The trade-off is more database queries, which the database can handle.

- **DAX**: It caches only DynamoDB data and cannot sit in front of Aurora.
- **More replica nodes**: Replicas share the read load, but they copy the primary node, so an old price on the primary is also old on the replicas.
- **Updating the cache on every write**: The program that writes to the database would have to update the cache as well, and the software package that writes the prices cannot be modified. It fits best when the writing side can be changed and the very next query must show the new price.

AWS documentation: [Caching strategies for ElastiCache](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)

</Quiz>

<Quiz
  qnum={13}
  total={24}
  question="A social app uses ElastiCache with the Valkey engine. Cluster mode is enabled, and there is currently 1 shard with 2 replicas. At peak, heavy write traffic saturates the CPU of the primary node, and its memory is 95% full, while the replicas use only 20% CPU. All existing data is still in use and must not be evicted. Which way of scaling is most effective?"
  options={[
    'Enable Multi-AZ, and turn on automatic failover',
    'Shorten the item TTL, and use an LRU eviction policy',
    'Add shards, and rebalance the keys and data across them',
    'Add replicas to the shard, and direct reads to them',
  ]}
  answer={2}>

**Correct: C**

Each **shard** has its own primary node and owns part of the keys. **Adding shards** spreads both writes and data over more primary nodes, which relieves the CPU and the memory at the same time. Adding replicas scales only reads.

- **Multi-AZ**: It improves availability but adds neither write capacity nor memory.
- **TTL and eviction policy**: It frees memory but removes data that is still in use, and the CPU load from writes does not drop.
- **More replicas**: Replicas take on only reads, and each one holds the same data. Writes still go to the same primary node.

AWS documentation: [Scaling for Valkey or Redis OSS (cluster mode enabled)](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/scaling-redis-cluster-mode-enabled.html)

</Quiz>

<Quiz
  qnum={14}
  total={24}
  question="A customer service software company provides a chat widget. More than a thousand customers have already written the fixed URLs of its JS and CSS files into their own web pages, and they cannot all be asked to change them. CloudFront serves the files and caches them at edge locations for one day. Before each use, browsers check with CloudFront whether the files have changed. The company releases two or three updates a month. Each update must reach all visitors as soon as possible, and the number of requests to the origin must not increase at other times. Which approach fits best?"
  options={[
    'Disable edge caching for JS and CSS, and fetch them from the origin each time',
    'Reduce the cache time of JS and CSS to 5 minutes at the edge and in browsers',
    'Rename the JS and CSS files in each deployment, and update the HTML to match',
    'Create a CloudFront invalidation for the JS and CSS paths after each deployment',
  ]}
  answer={3}>

**Correct: D**

The URLs are in the customers' web pages, so the file names cannot change, and the **same URL** has to deliver new content. A CloudFront **invalidation** removes the old files from all edge locations, so the next request fetches the new version from the origin, and browsers switch as well because they check for changes each time. There are only two or three updates a month, and at other times the files stay cached for one day, so requests to the origin do not increase.

- **No edge caching**: Every visitor request would go to the origin, which greatly increases the number of requests at normal times.
- **Shorter cache time**: Edge locations would check with the origin every 5 minutes at normal times, which greatly increases the requests to the origin, and old files could still be used for up to 5 minutes after an update.
- **New file names**: The new names would have to be written into the pages that use the files, but these pages belong to more than a thousand customers and cannot all be changed. For a site that controls its own HTML, this is usually the preferred method.

AWS documentation: [Invalidating files and using versioned file names in CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html)

</Quiz>

<Quiz
  qnum={15}
  total={24}
  question="A multiplayer game uses a custom UDP protocol. Its servers are several EC2 instances in one Region, and all players are in the same country as that Region. The firewalls of partner internet cafes can allow only fixed IP addresses. The team needs to distribute traffic across the servers and provide fixed IP addresses at the lowest cost. Which approach fits best?"
  options={[
    'Create an ALB, and place AWS Global Accelerator in front of it',
    'Create an NLB with an Elastic IP address per Availability Zone',
    'Create an NLB, and place AWS Global Accelerator in front of it',
    'Create an NLB, and place a CloudFront distribution in front of it',
  ]}
  answer={1}>

**Correct: B**

An **NLB** supports UDP and can use one **Elastic IP address** per Availability Zone, so the firewalls only need to allow those few addresses. Players and servers are in the same country, so global acceleration is unnecessary, and the NLB alone costs the least.

- **ALB with Global Accelerator**: Fixed IP addresses are not a problem, but an ALB handles only HTTP, HTTPS, and gRPC, so it cannot receive a custom UDP protocol.
- **NLB with Global Accelerator**: It provides fixed IP addresses and supports UDP, but the accelerator costs extra, and players who are all near the Region gain little from entering the AWS network at the closest edge location.
- **NLB with CloudFront**: CloudFront handles only HTTP-based traffic and cannot forward a custom UDP protocol.

AWS documentation: [Network Load Balancers](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html), [What is AWS Global Accelerator?](https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html)

</Quiz>

<Quiz
  qnum={16}
  total={24}
  question="A logistics company runs Apache Kafka in its own data center. More than ten Java applications use Kafka client libraries to publish and consume parcel status events. The company is moving this event stream to AWS. Only the connection and authentication settings of the applications may change, and their code must not be rewritten. During shopping festivals, traffic suddenly grows several times over, and the team does not want to estimate or adjust cluster capacity. Which option fits best?"
  options={[
    'Amazon MSK with an MSK Serverless cluster',
    'Kinesis Data Streams in on-demand mode',
    'Kinesis Data Streams in provisioned mode',
    'Amazon MSK with an MSK Provisioned cluster',
  ]}
  answer={0}>

**Correct: A**

**Amazon MSK** is managed Apache Kafka, so the existing client libraries keep working once the connection address and authentication method are set for the new cluster. **MSK Serverless** adjusts compute and storage capacity to the traffic automatically, so the team does not choose broker sizes or scale out ahead of a shopping festival.

- **Kinesis in on-demand mode**: Capacity adjusts automatically, but the service has its own API and does not support Kafka client libraries, so more than ten applications would have to be rewritten. It is a good fit when there is no existing Kafka code.
- **Kinesis in provisioned mode**: The applications would have to be rewritten for the Kinesis API, and the team would also have to estimate and adjust the number of shards, so neither condition is met.
- **MSK Provisioned**: The applications would keep working, but the team has to choose the size and number of brokers and scale them before each festival, which conflicts with not estimating or adjusting capacity.

AWS documentation: [What is Amazon MSK](https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html)

</Quiz>

<Quiz
  qnum={17}
  total={24}
  question="A travel platform's app sends click events in JSON. Amazon Data Firehose writes them to S3 every 5 minutes, and analysts query them with Athena. When the connection is unstable, the app sends events again, so the same event can appear in different files half an hour apart. Each query also has to join the trip data in S3 to show the destination. The team wants the files used for queries to contain no duplicates, to include the destination, and to use a columnar format. The data may be up to two hours late. Which approach fits best?"
  options={[
    'Set up a Lambda data transformation in Firehose and output CSV files',
    'Enable GZIP compression in Firehose and output compressed JSON files',
    'Enable record format conversion in Firehose and output Parquet files',
    'Run a Glue job every hour on the JSON in S3 and output Parquet files',
  ]}
  answer={3}>

**Correct: D**

Removing duplicates means **comparing several files**, and adding the destination means **joining a second data set**. An **AWS Glue** job can do both. Every hour, the job reads the new JSON, compares it with the events of the previous hour to find duplicates, joins the trip data, and writes columnar Parquet. The data may be up to two hours late, so an hourly run is frequent enough.

- **Lambda conversion to CSV**: Each invocation receives only one batch of records and does not see duplicates in other files, and CSV is not a columnar format.
- **GZIP-compressed JSON**: It only makes the files smaller. Duplicates remain, the destination is still missing, and JSON is not a columnar format.
- **Record format conversion**: It writes JSON directly as Parquet without code, but it converts record by record. It does not find duplicates in other files and cannot join the trip data.

AWS documentation: [What is AWS Glue?](https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html), [Firehose record format conversion](https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html)

</Quiz>

<Quiz
  qnum={18}
  total={24}
  question="A voting app for a singing contest stores its data in DynamoDB. Every vote is stored as an item of its own with the viewer ID as the partition key, and a back-end process counts the votes once a minute. The number of votes depends on the show and cannot be predicted. Tonight there are about 6,000 votes per second, which exceeds the 4,000 write capacity units provisioned for the table. Viewers' phones also keep reading the profiles of the 4 contestants, about 20,000 times per second for each, and the profiles hardly ever change. Both reads and writes are throttled. Which two actions together solve the problem best? (Choose TWO)"
  options={[
    'Route the reads of the profiles through a DAX cluster',
    'Route the writes of the votes through a DAX cluster',
    'Split each count into several items with random partition key suffixes',
    'Keep the vote counts and the profiles in two separate tables',
    'Change the table from provisioned to on-demand capacity',
  ]}
  answer={[0, 4]}>

**Correct: A, E**

The votes are already spread across viewer IDs and are throttled because the **total capacity is too small**: a vote of up to 1 KB uses 1 write capacity unit, and 6,000 votes per second exceed the provisioned 4,000. On-demand capacity follows the traffic, so no forecast is needed. The profiles are a **hot partition** problem: 20,000 eventually consistent reads per second of one item need about 10,000 read capacity units if the item is no larger than 4 KB, above the limit of 3,000 per second for a single partition, so **DAX** should answer them from its cache.

- **Votes written through DAX**: It is a write-through cache, so every vote is still written to DynamoDB immediately, and the number of write capacity units needed stays the same.
- **Splitting the count items**: Every vote is already an item of its own, spread by viewer ID, and the counts are produced only once a minute, so splitting them does not reduce the 6,000 writes per second. It suits heavy writes to one counter item.
- **Two separate tables**: Capacity can then be managed separately, but it still has to be provisioned in advance although the number of votes cannot be predicted, and the reads of each profile still hit a single partition.

AWS documentation: [Designing partition keys and partition limits in DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html), [Evaluating the suitability of DAX](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/evaluate-dax-suitability.html)

</Quiz>

<Quiz
  qnum={19}
  total={24}
  question="At a pharmacy chain, heavy reads push the CPU of an RDS for MySQL database to its limit during the morning peak. Most of the load comes from two types of queries. Member recommendations are computed from each member's current conditions, so hardly any two queries are the same, and it does not matter if the results are a few seconds behind. For the sales report, 3,000 store managers each open the same summary of the previous day when their stores open. Each computation takes about 8 seconds, and the managers want to see the report within 1 second. Which two actions together fit best? (Choose TWO)"
  options={[
    'Send the member recommendation queries to a new read replica',
    'Send the member recommendation queries to a Multi-AZ instance standby',
    'Store the sales report results in an ElastiCache cache',
    'Store the member recommendation results in an ElastiCache cache',
    'Send the sales report queries to a new read replica',
  ]}
  answer={[0, 2]}>

**Correct: A, C**

First ask **whether a query result can be reused**. Every store manager sees the same sales report, and its content no longer changes, so it only has to be computed once and stored in **ElastiCache**. Later reads take about 1 millisecond, and the primary database does not repeat the computation 3,000 times. Member recommendations differ almost every time, so a cache would rarely hit. They belong on a **read replica**, whose compute capacity takes load off the primary database.

- **Multi-AZ standby**: In a Multi-AZ DB instance deployment, the standby accepts no connections and takes over only in a failover, so it cannot share the query load. Readable standbys require a Multi-AZ DB cluster.
- **Caching the recommendations**: Hardly any two queries are the same, so stored results are rarely used again and the queries still run on the primary database.
- **Sales report on a replica**: The load on the primary database drops, but the replica still computes the report once for every store manager at about 8 seconds each, which misses the 1-second target.

AWS documentation: [Working with read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html), [ElastiCache caching strategies](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)

</Quiz>

<Quiz
  qnum={20}
  total={24}
  question="A fleet management company writes vehicle telemetry to Kinesis Data Streams. The stream uses provisioned mode and currently has 5 shards. After more vehicles were added, about 9,000 readings of roughly 300 bytes each arrive every second. Each reading becomes its own record, and the records are spread evenly across all shards. The producers have started to receive ProvisionedThroughputExceededException, while reads by the two consumer programs show no delay. Which action solves the problem?"
  options={[
    'Increase the number of shards in the stream from 5 to 10',
    'Switch to PutRecords and send 500 records per request',
    'Switch the consumer programs to enhanced fan-out reads',
    'Change the partition key to a randomly generated string',
  ]}
  answer={0}>

**Correct: A**

For writes, each shard accepts at most **1,000 records or 1 MB per second**, whichever is reached first. The data volume here is 9,000 × 300 bytes, about 2.7 MB per second, which 5 shards can hold. By record count, however, 9,000 ÷ 1,000 = 9, so at least 9 shards are needed. After **an increase to 10 shards**, the stream accepts 10,000 records per second.

- **Batching with PutRecords**: Batching reduces the number of requests, but the limit counts records, and there are still 9,000 records to write every second.
- **Enhanced fan-out**: It gives each consumer program its own read throughput, but reads show no delay here. The writes are what is being throttled.
- **Random partition key**: It fixes data that concentrates on a few shards, but here the records are already spread evenly. Each shard still receives 1,800 records per second, above the limit of 1,000.

AWS documentation: [Kinesis Data Streams quotas and limits](https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html)

</Quiz>

<Quiz
  qnum={21}
  total={24}
  question="An online brokerage writes its API logs to CloudWatch Logs, which keeps them for 30 days. Early every morning, the logs of the previous day are exported to S3, where they are stored in folders by date for two years. Since 10 a.m. today, some customers have not been able to place orders. The engineer on duty must immediately count each error code since 10 a.m. and find the affected accounts. The team does not want to maintain a cluster or load the logs elsewhere first. How should the logs be queried?"
  options={[
    'Load the logs into an OpenSearch Service domain and search',
    'Query the log group with CloudWatch Logs Insights',
    'Load the logs into a Redshift cluster and run SQL queries',
    'Define a table in Athena and query the logs in S3 with SQL',
  ]}
  answer={1}>

**Correct: B**

The logs of today are not exported to S3 until early tomorrow morning, so for now they exist only in **CloudWatch Logs**. **CloudWatch Logs Insights** queries the log group directly. It can filter the logs since 10 a.m., parse fields, and count by error code, with nothing to load and no cluster to maintain.

- **OpenSearch Service**: The logs must be loaded first, and the domain has to be kept running and maintained, so it fails both conditions. It suits logs that need full-text search or live monitoring every day.
- **Redshift cluster**: The logs must be loaded first, so counting cannot start immediately, and the cluster needs maintenance. It suits large, complex analytics that run continuously.
- **Athena on S3**: S3 holds only the logs up to yesterday, so the errors of this morning cannot be found there. It suits searches in logs that are older than 30 days.

AWS documentation: [Analyzing log data with CloudWatch Logs Insights](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html), [Log groups and retention in CloudWatch Logs](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html)

</Quiz>

<Quiz
  qnum={22}
  total={24}
  question="An online retailer stores its orders in Aurora MySQL. The business intelligence team needs multi-table aggregations over the last five years of orders. In a test on an Aurora replica, a single report took 40 minutes, and the goal is about 1 minute. Reports must include orders placed a few minutes ago, and the team does not want to build or maintain a data pipeline. Which approach fits best?"
  options={[
    'Load the orders into Redshift nightly with a Glue job and run the reports in Redshift',
    'Replicate the orders to Redshift with a DMS task and run the reports in Redshift',
    'Add several Aurora replicas and spread the reports across these replicas',
    'Create an Aurora zero-ETL integration with Redshift and run the reports in Redshift',
  ]}
  answer={3}>

**Correct: D**

Multi-table aggregations over five years of orders are **analytical** work (OLAP), which suits Redshift with its **columnar storage** and parallel processing. Aurora is designed for individual transactions. A **zero-ETL integration** automatically replicates new and changed data from Aurora to Redshift in near real time, so the team does not have to build load or replication jobs.

- **Nightly load with Glue**: Redshift suits these aggregations, but a nightly load leaves the data up to a day behind, so reports would miss orders from a few minutes ago. The team would also have to maintain the load job.
- **Continuous replication with DMS**: New orders would reach Redshift continuously, but the team would have to create, monitor, and tune the replication task, which amounts to maintaining a data pipeline.
- **More Aurora replicas**: This lets more reports run at the same time, but a single report still scans rows on one replica and still takes about 40 minutes.

AWS documentation: [Data filtering for Aurora zero-ETL integrations with Amazon Redshift](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/zero-etl.filtering.html), [Amazon Redshift Management Guide](https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html)

</Quiz>

<Quiz
  qnum={23}
  total={24}
  question="At 1 a.m. every day, a medical laboratory runs an AWS Glue job that reads test results in JSON from the S3 folder of the previous day, converts them to Parquet, and writes them to another bucket. Doctors start querying the data at 6 a.m. After the laboratory acquired several branches, the daily files grew to 8 times the volume, and the job went from 1 hour to 8 hours, so it is not finished when the doctors start. The run metrics show that the compute capacity of the job is fully used from start to end, and the files can be processed in parallel. Which action best ensures that the data is ready by 6 a.m.?"
  options={[
    'Switch the Glue job to the Flex execution class',
    'Enable the job bookmark feature for the Glue job',
    'Increase the number of workers for the Glue job',
    'Add a Glue crawler that scans only newly added folders',
  ]}
  answer={2}>

**Correct: C**

Each run reads only the folder of one day, so the job does not reread old files. It takes longer because **the daily volume is now 8 times as large** and the existing workers are already fully loaded. The files can be processed in parallel, so **adding workers** spreads the work: there are 5 hours between 1 a.m. and 6 a.m., and with twice as many workers the job drops from 8 hours to about 4.

- **Flex execution class**: It has a lower price, but it runs on spare capacity, and start and finish times vary, so finishing by 6 a.m. is not assured. It suits jobs that are not urgent.
- **Job bookmark**: It lets a job skip files that were already processed, but each run of this job reads only the folder of one day anyway, so there are just as many files to read. It suits jobs that reread all old files in every run.
- **Glue crawler**: It updates the tables and partitions in the Data Catalog, but it does not speed up the conversion in the job.

AWS documentation: [Configuring job properties for Spark jobs in AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/add-job.html), [Tracking processed data using job bookmarks](https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html)

</Quiz>

<Quiz
  qnum={24}
  total={24}
  question="A convenience store chain has built two dashboards in Amazon Quick Sight, and all sales data is continuously written to the same Redshift cluster. The executive dashboard is used by only 5 executives and must show sales from the last minute. The store manager dashboard shows the results of the previous day. At 8 a.m. every day, 2,000 store managers open it at the same time. They currently wait more than 20 seconds, and Redshift slows down as well. How should the datasets of the two dashboards be configured?"
  options={[
    'SPICE for the executive dashboard, and direct query for the store manager dashboard',
    'SPICE for both the executive dashboard and the store manager dashboard',
    'Direct query for both the executive dashboard and the store manager dashboard',
    'Direct query for the executive dashboard, and SPICE for the store manager dashboard',
  ]}
  answer={3}>

**Correct: D**

**SPICE** is the in-memory engine of Quick Sight. Once data has been imported, opening a dashboard no longer queries the source. The store managers look at the results of the previous day, so one refresh before 8 a.m. each day is enough, and 2,000 people opening the dashboard at once add no load to Redshift. The executives need sales from the last minute, which calls for a **direct query** that gets current data from Redshift on each load. With only 5 users, this adds very few queries.

- **The reverse**: Scheduled SPICE refreshes run at most every 15 minutes, so the executives would miss sales from the last minute. Direct queries from 2,000 store managers at once would also keep slowing down Redshift.
- **SPICE for both**: This works for the store managers, but the data of the executives would change only at each refresh. Scheduled refreshes run at most every 15 minutes, so sales from the last minute would be missing.
- **Direct query for both**: This works for the executives, but every store manager who opens the dashboard sends queries to Redshift, so neither the waiting time nor the load on the cluster improves.

AWS documentation: [Refreshing SPICE data](https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html)

</Quiz>

---

Done? Head back to review 👉 [Domain 3 Flashcards](./flashcards.md), or move on to the next domain 👉 [Domain 4: Design Cost-Optimized Architectures](../domain-4/).
