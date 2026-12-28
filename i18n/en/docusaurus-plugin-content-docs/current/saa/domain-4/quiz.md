---
sidebar_position: 9
title: Practice Questions
---

# Domain 4 Practice Questions (official exam style)

Pick your answer first, then click "**Show answer & explanation**". This page mirrors the SAA-C03 official style: **scenario-based stems**, options that are all plausible AWS services (distractors are not obviously wrong), and deliberate **qualifiers** like "MOST cost-effective / LEAST operational overhead / lowest cost" to force a trade-off. It includes both **single-answer** and **multiple-answer (Choose TWO)** questions. All questions are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={18}
  question="A SaaS company runs its API servers on a single EC2 instance type, and the number of instances follows the same pattern every day: 4 instances from 2 a.m. to 6 a.m., 30 instances from 12 p.m. to 8 p.m., and 14 instances the rest of the time. The company is going to buy one-year Compute Savings Plans. Assume that the plan rate is 70% of the On-Demand rate and that usage above the commitment is charged at the On-Demand rate. To reach the lowest total cost, the commitment should equal how many instances running around the clock?"
  options={[
    '4 instances',
    '14 instances',
    '18 instances',
    '30 instances',
  ]}
  answer={1}>

**Correct: B**

The commitment is **charged every hour**, and unused amounts are not refunded. Covering one instance for a full day costs as much as 24 × 70% = 16.8 On-Demand hours, so only instances that run **more than 16.8 hours** a day are worth covering. The first 4 instances run all day and instances 5 to 14 run 20 hours a day, so both groups qualify. Instances 15 to 30 run only 8 hours a day and are cheaper at the On-Demand rate. If one On-Demand instance hour counts as 1 unit, the daily total is 14 × 16.8 + 16 × 8 = 363.2, lower than with the other three commitments.

- **4 instances**: This covers only the part that runs all day. Instances 5 to 14 run 20 hours a day, and paying the On-Demand rate for them costs more than a commitment. The daily total is 395.2 units.
- **18 instances**: This is close to the daily average of 17.7 instances, but the commitment for instances 15 to 18 goes unused for 16 hours a day. The daily total is 398.4 units.
- **30 instances**: This covers the peak, so all usage is discounted, but the commitment for instances 15 to 30 goes unused for 16 hours a day. The daily total is 504 units.

AWS documentation: [What are Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html), [Savings Plans recommendations](https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-recommendations.html)

</Quiz>

<Quiz
  qnum={2}
  total={18}
  question="A water engineering consultancy runs a flood simulation once every quarter, computing for 4 days without a break on one large EC2 instance. The simulation program cannot save its progress, so any interruption means starting over, and the client requires the results within 6 days of the start. The instance is not needed at any other time. Which pricing option fits best?"
  options={[
    'Spot Instances',
    'One-year Standard Reserved Instances',
    'On-Demand Instances',
    'One-year Compute Savings Plans',
  ]}
  answer={2}>

**Correct: C**

First ask **whether the work can be interrupted**, then **how long it runs in a year**. After an interruption, the simulation needs another 4 days, but the deadline leaves only 2 days of slack, so the risk of the instance being reclaimed is not acceptable. It runs 4 times × 4 days = 16 days a year, about 4% of the time, so a full-year commitment does not pay off either. AWS does not interrupt **On-Demand Instances** to reclaim capacity, and compute is charged only while they run.

- **Spot Instances**: The price is usually the lowest, but AWS can reclaim the instance at any time with only 2 minutes of notice. If that happens after day 2, another 4 days of computing would exceed the 6-day deadline.
- **Standard Reserved Instances**: The full year is charged whether or not the instance runs. This option suits servers that run most of the year, not work that needs only about 4% of it.
- **Compute Savings Plans**: The committed amount is charged every hour of the year, but the instance is used only 16 days a year, so the discount cannot make up for the commitment that sits idle the rest of the time.

AWS documentation: [Amazon EC2 On-Demand Instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-on-demand-instances.html), [Spot Instance interruptions](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-interruptions.html)

</Quiz>

<Quiz
  qnum={3}
  total={18}
  question="A manufacturer is moving its ERP database to EC2 and will keep using software licenses that it already owns. The licenses are counted by the sockets and cores of the physical host, these figures must be provided in audits, and the licenses must stay tied to the same physical host. The system will run around the clock for the next three years, and the company wants the lowest cost that still meets the license terms. Which two actions together fit best? (Choose TWO)"
  options={[
    'Launch the instance in the form of a Dedicated Instance',
    'Create an On-Demand Capacity Reservation with dedicated tenancy',
    'Buy a three-year Standard Reserved Instance with dedicated tenancy',
    'Launch the instance on a Dedicated Host with host affinity',
    'Buy a three-year Dedicated Host Reservation for the host',
  ]}
  answer={[3, 4]}>

**Correct: D, E**

When licenses are counted by physical cores, use a **Dedicated Host**. It shows the number of sockets and cores, and **host affinity** brings the instance back to the same host after a stop and start. The host is billed as a whole. Because it will run around the clock for three years, a **Dedicated Host Reservation** provides a discount that lowers this fixed cost.

- **Dedicated Instance**: The hardware is not shared with other AWS accounts, but the sockets and cores of the host are not visible, and the instance can move to another host after a stop and start, so the license terms are not met.
- **On-Demand Capacity Reservation**: It makes sure that capacity is available when needed, but it brings no discount by itself and does not reveal the sockets and cores of a physical host.
- **Reserved Instance with dedicated tenancy**: This reservation discounts only Dedicated Instance usage and does not apply to Dedicated Host charges.

AWS documentation: [Amazon EC2 Dedicated Hosts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html), [Dedicated Host auto-placement and affinity](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/how-dedicated-hosts-work.html)

</Quiz>

<Quiz
  qnum={4}
  total={18}
  question="A satellite imagery platform stores 400 TB of historical images, and each file is about 50 MB. A news event can suddenly bring any image more than a thousand downloads a day for several weeks, and this cannot be predicted. Many images are not touched for years. Users are willing to wait one day for an image that nobody has read for more than half a year, but all other images must start downloading right after a click. The platform wants the lowest total of storage and retrieval charges. Which approach fits best?"
  options={[
    'Store the files in S3 Intelligent-Tiering with only its default access tiers',
    'Store the files in S3 Standard and move them to S3 Standard-IA after 30 days',
    'Store the files in S3 Standard and move them to S3 Glacier Instant Retrieval after 90 days',
    'Store the files in S3 Intelligent-Tiering with the Deep Archive Access tier enabled',
  ]}
  answer={3}>

**Correct: D**

**S3 Intelligent-Tiering** moves each file between tiers based on its actual access and has no retrieval charges, even when an image suddenly becomes popular. With the optional **Deep Archive Access tier** enabled, files that have not been read for 180 consecutive days or more move to the tier with the lowest storage price. Standard retrieval usually finishes within 12 hours, inside the one day that users accept, and a restored file returns to the frequent access tier.

- **Default access tiers only**: Images that are untouched for years move down only as far as the Archive Instant Access tier, where storage still costs more than in the Deep Archive Access tier. This setting suits cases where every file must open immediately.
- **Standard-IA after 30 days**: This transition depends on file age, not on actual downloads. When an old image becomes popular, every download incurs a retrieval charge, and the file does not move back to S3 Standard automatically.
- **Glacier Instant Retrieval after 90 days**: Downloads start right away, but retrieval charges add up quickly when an old image is downloaded more than a thousand times a day. Images that are untouched for years also cost more to store than in the Deep Archive Access tier.

AWS documentation: [S3 Intelligent-Tiering access tiers and how they work](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intelligent-tiering-overview.html), [Working with archived objects](https://docs.aws.amazon.com/AmazonS3/latest/userguide/archived-objects.html)

</Quiz>

<Quiz
  qnum={5}
  total={18}
  question="A payment company produces about 5 million electronic vouchers a day, each about 10 KB, and must keep them for seven years by law. The vouchers are almost never read after they are written. When the regulator requests records, it names a specific day, and the company has 48 hours to provide all vouchers from that day. The company wants the lowest total cost over the seven years. Which approach fits best?"
  options={[
    'Store each voucher as an object of its own in S3 Glacier Deep Archive',
    'Pack each day\'s vouchers into a few large archives in S3 Glacier Flexible Retrieval',
    'Pack each day\'s vouchers into a few large archives in S3 Glacier Deep Archive',
    'Store each voucher as an object of its own in S3 Glacier Flexible Retrieval',
  ]}
  answer={2}>

**Correct: C**

**Glacier Deep Archive** has the lowest storage price, and its standard retrieval finishes within 12 hours, well inside the 48-hour deadline. However, it charges for about 40 KB of index data and metadata for **each object**. The 5 million vouchers themselves are about 50 GB, while this overhead is about 200 GB, and there are 5 million write requests as well. **Packing the vouchers into large files** before the upload makes both costs almost negligible.

- **Single vouchers in Deep Archive**: The storage price is the lowest, but each object is charged for about 40 KB of additional index data and metadata, 4 times the size of a voucher, and there are 5 million write requests to pay for every day.
- **Large archives in Flexible Retrieval**: Packing saves requests and additional capacity, but the storage price is higher than in Deep Archive. The retrieval in 3 to 5 hours that this buys is not needed with a 48-hour deadline.
- **Single vouchers in Flexible Retrieval**: The storage price is higher than in Deep Archive, each object of about 10 KB is charged for about 40 KB of additional capacity, and there are 5 million write requests every day.

AWS documentation: [S3 Glacier storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html)

</Quiz>

<Quiz
  qnum={6}
  total={18}
  question="An insurance company's program writes claims reports of about 5 MB each to an S3 bucket every day. The bucket has versioning enabled, and the program often overwrites reports under the same name. The existing lifecycle rule expires objects after 90 days, and until then they are read every day. The objects listed in the bucket add up to about 2 TB, but the bill shows 11 TB of storage, and the amount grows every month. Regulations require every version of a report to be kept for five years and to open immediately during an audit, but each old version is read less than once a year on average. Which approach meets these requirements and reduces storage costs the most?"
  options={[
    'Change the rule to expire current versions after 30 days',
    'Add a rule that moves current versions to Standard-IA after 30 days',
    'Add a rule that expires noncurrent versions after 30 days',
    'Add a rule that moves noncurrent versions to Standard-IA after 30 days',
  ]}
  answer={3}>

**Correct: D**

The extra 9 TB on the bill are **noncurrent versions**, which remain after reports are overwritten or expire. Regulations require them to be kept for five years, so they cannot be deleted, but they can move to a cheaper storage class. **Standard-IA** has a lower storage price and still opens files within milliseconds, and each old version is read less than once a year, so retrieval charges stay small.

- **Earlier expiration of current versions**: Expiration only adds a delete marker, and the content becomes a noncurrent version that is still charged at the original price. The reports also have to stay readable every day until day 90.
- **Moving current versions**: It affects only the roughly 2 TB of listed objects, while the old versions that make up most of the storage keep their original price. The current versions are read every day, which would also incur retrieval charges.
- **Expiring noncurrent versions**: It saves the most storage, but it permanently deletes the old versions, which violates the five-year requirement. It suits cases where old versions do not have to be kept for long.

AWS documentation: [Lifecycle configuration elements](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html), [Examples of S3 Lifecycle configurations](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-configuration-examples.html)

</Quiz>

<Quiz
  qnum={7}
  total={18}
  question="An online course platform delivers videos to students around the world through CloudFront, and the cache time at edge locations is already set to one year. When a video segment is first requested, a group of EC2 instances converts it on the fly to the format that suits the student's device, and the result never changes afterward. This group of EC2 instances is the largest charge on the bill. Logs show that CloudFront locations around the world each request the same segment, so it is converted more than ten times. Students must still receive videos from the nearest location. Which approach reduces this charge the most?"
  options={[
    'Enable CloudFront Origin Shield for the origin',
    'Use geographic restrictions to allow only North America and Europe',
    'Change the price class of the distribution to Price Class 100',
    'Extend the cache time (TTL) of the videos at edge locations',
  ]}
  answer={0}>

**Correct: A**

The same segment is converted repeatedly because the CloudFront caches in different regions each request it from the origin. **Origin Shield** adds one **central cache layer** between these caches and the origin, and all requests to the origin go through it first, so the EC2 instances convert each segment roughly once. It has its own charge per request, but it lowers the largest item on the bill, and students still receive videos from the nearest location.

- **Geographic restrictions**: Students in other regions would be refused and could not watch. It suits cases where licensing does not allow playback in certain countries.
- **Price Class 100**: It uses only edge locations in the least expensive regions, which lowers the price of data transfer. Students elsewhere would be served from farther away, which breaks a condition of the scenario. It suits cases where data transfer dominates the bill and higher latency is acceptable.
- **Longer cache time**: The cache time is already one year, and a longer one does not change the fact that locations around the world each request the segment from the origin.

AWS documentation: [Using Amazon CloudFront Origin Shield](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html), [Choosing the price class for a CloudFront distribution](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PriceClass.html)

</Quiz>

<Quiz
  qnum={8}
  total={18}
  question="A startup is building a development environment in a new VPC, with hosts in private subnets across three Availability Zones. Each month these hosts download about 30 GB of packages from a few third-party websites that support only IPv4, and company rules do not allow the hosts to have public IP addresses. The developers can accept that downloads are temporarily unavailable when an Availability Zone fails. Which approach meets these requirements at the lowest cost?"
  options={[
    'Create a NAT gateway in one Availability Zone for the private subnets in all three Availability Zones',
    'Create an egress-only internet gateway for the private subnets in all three Availability Zones',
    'Create a NAT gateway in each Availability Zone for the private subnets in the same Availability Zone',
    'Move the hosts to public subnets in the three Availability Zones, and limit inbound traffic with a security group',
  ]}
  answer={0}>

**Correct: A**

A NAT gateway is **charged by the hour**, so every additional one adds a fixed cost. With only 30 GB of traffic a month, data transfer between Availability Zones costs far less than the hourly charges of two more NAT gateways. Temporary interruptions are acceptable when an Availability Zone fails, so **sharing one** is the cheapest choice. Placing one in each Availability Zone is worth the cost only for a production environment that must not be interrupted when one of them fails.

- **Egress-only internet gateway**: It handles only outbound IPv6 traffic, and these third-party websites support only IPv4.
- **One per Availability Zone**: This is a common highly available design for production, but it triples the fixed cost, and this development environment can accept temporary interruptions.
- **Public subnets**: Hosts in a public subnet need a public IP address to reach the internet over IPv4, which company rules do not allow.

AWS documentation: [NAT gateways](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html), [Egress-only internet gateways](https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html)

</Quiz>

<Quiz
  qnum={9}
  total={18}
  question="Data transfer costs on AWS rise every month at a retail group, mainly from two sources. Hosts in the order VPC and the analytics VPC are in the same Availability Zone and exchange 50 TB a month through a transit gateway, which the other VPCs must also keep using. A nightly batch host reads 30 TB of historical transactions a month from an RDS instance in a different Availability Zone, and this data transfer costs about USD 600 a month. The batch host shares a volume with other hosts in its Availability Zone and cannot be moved. One more database instance that is large enough costs about USD 300 a month, including storage. Which TWO actions reduce the costs the most? (Choose TWO)"
  options={[
    'Connect the order VPC and the analytics VPC with a second transit gateway',
    'Connect the order VPC and the analytics VPC with AWS PrivateLink',
    'Create an RDS read replica in the Availability Zone of the batch host',
    'Connect the order VPC and the analytics VPC with VPC peering',
    'Move the batch host to the Availability Zone of the RDS instance',
  ]}
  answer={[2, 3]}>

**Correct: C, D**

**VPC peering** has no processing charge per GB, and traffic between two ends in the same Availability Zone has no data transfer charge either, so connecting the order VPC and the analytics VPC directly is the cheapest choice. The batch host cannot be moved, but an **RDS read replica** in its Availability Zone keeps the reads there, and replication within the same Region has no data transfer charge. This saves USD 600 and adds USD 300 a month, a net saving of about USD 300.

- **Second transit gateway**: Processing is charged by traffic volume, so the 50 TB is charged through any transit gateway, and the new attachments add hourly charges.
- **AWS PrivateLink**: Its interface endpoints are still charged by the hour and per GB, and only the consumer side can start connections, which does not suit two VPCs that send data to each other.
- **Moving the batch host**: This would remove the data transfer charge without another database instance, but the host shares a volume with other hosts in its Availability Zone and cannot be moved.

AWS documentation: [What is VPC peering?](https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html), [Working with DB instance read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)

</Quiz>

<Quiz
  qnum={10}
  total={18}
  question="A game company's EC2 costs last month were 40% higher than in the month before, although the number of instances did not change. Management wants the team to find the cause this week and to show how costs changed over the past six months. The account has never had a budget, a cost monitor, or a billing export, and the team does not want to build a query environment for this. Which approach fits best?"
  options={[
    'In AWS Budgets, create a cost budget for EC2 and review the budget reports',
    'In Cost Anomaly Detection, create a monitor for EC2 and review the root causes',
    'In Cost Explorer, filter on EC2 and group by instance type and other dimensions',
    'In AWS Data Exports, create a CUR 2.0 export and query the details with Athena',
  ]}
  answer={2}>

**Correct: C**

**Cost Explorer** can look back over the past 13 months and group costs by dimensions such as instance type and purchase option. When costs rise while the number of instances stays the same, common causes are a move to larger instance types or **an expired reservation discount** that puts usage back on On-Demand rates. Grouping the costs shows which one it is.

- **AWS Budgets**: It sends notifications when costs exceed or are forecast to exceed a budget. It does not explain why last month's costs rose.
- **Cost Anomaly Detection**: A monitor detects anomalies only after it is created, so it does not analyze last month's increase.
- **CUR 2.0 and Athena**: It provides line-item billing details, but the team would first have to set up an S3 bucket and Athena tables, and it does not want to build a query environment for this.

AWS documentation: [Analyzing your costs and usage with AWS Cost Explorer](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html)

</Quiz>

<Quiz
  qnum={11}
  total={18}
  question="A SaaS company's AWS spending grows with its number of customers, so the total is different every month. Last month an engineer forgot to shut down a GPU instance used for testing. The cost was hidden in the total and was discovered only during the month-end review. Next time, the team wants to be notified within a day or two, and it does not want to keep adjusting thresholds as the business grows. Which approach meets these requirements best?"
  options={[
    'Create a fixed-threshold billing alarm in CloudWatch that covers the whole account',
    'Enable hourly data in Cost Explorer that covers each AWS service',
    'Create a fixed-amount cost budget in AWS Budgets that covers the whole account',
    'Create a Cost Anomaly Detection monitor that covers each AWS service',
  ]}
  answer={3}>

**Correct: D**

**Cost Anomaly Detection** uses machine learning to learn the normal spending of each service separately. It can tell normal growth from a sudden rise such as a forgotten GPU instance, so **no threshold has to follow the business**. It runs several times a day, and billing data is delayed by about a day at most, so the team is notified within a day or two.

- **CloudWatch billing alarm**: It watches the total accumulated during the month, so the threshold must be adjusted as the business grows, and it is often exceeded only near the end of the month.
- **Hourly data in Cost Explorer**: It offers more detailed data to look at, but it does not send notifications.
- **Fixed-amount budget**: It compares the account total with a fixed amount. The total grows every month, so the amount would need constant adjustment, and the cost of a single instance is easily hidden in the total.

AWS documentation: [Getting started with AWS Cost Anomaly Detection](https://docs.aws.amazon.com/cost-management/latest/userguide/getting-started-ad.html), [Detecting unusual spend with AWS Cost Anomaly Detection](https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html)

</Quiz>

<Quiz
  qnum={12}
  total={18}
  question="The R&D, e-commerce, and customer service accounts belong to one organization in AWS Organizations and use consolidated billing. The R&D account bought 10 regional Reserved Instances for m7g.large but runs only 6 instances. The e-commerce and customer service accounts each run 3 instances with the same instance type, operating system, and Region. The management account has turned off Reserved Instance discount sharing only for the customer service account, and all other settings are at their defaults. All instances run for the whole month. How many instances in total are billed at the On-Demand rate?"
  options={[
    '2 instances',
    '3 instances',
    '4 instances',
    '6 instances',
  ]}
  answer={1}>

**Correct: B**

A reservation discount applies first to the account that bought it. What is left goes to other accounts in the organization, but only if **both accounts have discount sharing turned on**. The R&D account uses 6, which leaves 4. All 3 e-commerce instances are covered, and 1 reservation stays unused. Sharing is turned off for the customer service account, so its **3 instances** are billed at the On-Demand rate.

- **2 instances**: This assumes that the 10 reservations cover any 10 instances in the organization. Sharing is turned off for the customer service account, so the unused reservation does not apply to its instances.
- **4 instances**: This assumes that the remaining 4 reservations are split evenly between the two accounts, so that the e-commerce account gets only 2 and pays the On-Demand rate for 1 instance, in addition to the 3 customer service instances. Sharing has no fixed quota, so all 3 e-commerce instances are covered.
- **6 instances**: This assumes that the discount works only in the account that bought it. Consolidated billing shares discounts by default, and sharing is turned off only for the customer service account.

AWS documentation: [Consolidating billing for AWS Organizations](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html)

</Quiz>

<Quiz
  qnum={13}
  total={18}
  question="An online customer service platform keeps five years of chat records, 8 TB in total, in one DynamoDB table. The table costs about USD 2,000 a month for storage and USD 300 a month for reads and writes. Agents open only the chats of the last three months, about 0.4 TB. Contracts require older chats to be kept, but only auditors query them, a few times per quarter, and waiting a few minutes is acceptable. Which approach reduces the monthly cost the most?"
  options={[
    'Change the table class to DynamoDB Standard-IA',
    'Switch to provisioned capacity mode, and buy reserved capacity',
    'Move old chats to S3, and query them with Athena',
    'Enable TTL, and delete chats that are older than one year',
  ]}
  answer={2}>

**Correct: C**

About 87% of the cost is storage (2,000 ÷ 2,300), and agents no longer use 95% of the data. When the 7.6 TB of old chats move to **S3**, where a GB costs about one tenth of the DynamoDB storage price, their share drops from about USD 1,900 to about USD 190. With 0.4 TB left in the table, the total is about 100 + 190 + 300 = USD 590. Auditors query the files in S3 directly with **Athena** and pay only when they run a query.

- **Standard-IA table class**: The storage price is about 60% lower and the read and write price about 25% higher. The total of about 800 + 375 = USD 1,175 is still more than after a move to S3. It suits tables whose old data must also be read within milliseconds.
- **Provisioned and reserved capacity**: It can lower only the read and write charges, which are USD 300 a month, while the much larger storage charge stays the same.
- **TTL**: Contracts require older chats to be kept, so nothing may be deleted by age. TTL suits data that has no use after it expires.

AWS documentation: [What is Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/what-is.html), [DynamoDB table classes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.TableClasses.html)

</Quiz>

<Quiz
  qnum={14}
  total={18}
  question="A pharmacy chain's data center retrieves about 3 TB of reports from a VPC every month. It currently uses a Site-to-Site VPN and transfers the data at night. Speed and stability meet its needs, and the traffic will not grow over the next two years. A carrier suggests switching to Direct Connect: the price for data transfer out would drop from USD 0.09 to USD 0.02 per GB, but the port and the line would cost USD 900 a month. Which approach has the lowest monthly cost?"
  options={[
    'Keep the existing Site-to-Site VPN, and do not set up Direct Connect',
    'Set up Direct Connect, and remove the existing Site-to-Site VPN',
    'Add a second Site-to-Site VPN, and spread the traffic with a transit gateway',
    'Set up Direct Connect, and keep the Site-to-Site VPN as a backup',
  ]}
  answer={0}>

**Correct: A**

Keeping the VPN costs about 3,000 GB × 0.09 = **USD 270** for data transfer out, while Direct Connect would cost 3,000 GB × 0.02 + 900 = **USD 960**. Direct Connect has a lower price per GB, but its fixed cost has to be spread over enough traffic: 900 ÷ (0.09 − 0.02) is about 12,900 GB, so it pays off only above roughly 13 TB a month. The connection fee of the VPN itself is small and does not change the result.

- **Direct Connect only**: At 3 TB a month it saves only USD 210 in data transfer out, which does not offset the fixed cost of USD 900.
- **Two VPN connections**: The current speed already meets the needs, so a second VPN connection and a transit gateway would only add hourly and processing charges.
- **Direct Connect with VPN backup**: This is a common design when bandwidth and redundancy matter, but on top of the fixed cost of USD 900 the company would keep paying the connection fee of the VPN.

AWS documentation: [What is AWS Site-to-Site VPN?](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html), [What is Direct Connect?](https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html)

</Quiz>

<Quiz
  qnum={15}
  total={18}
  question="An airline's test environment uses RDS for SQL Server in a Multi-AZ deployment that runs all year. Testers use it only from 9:00 to 18:00 on weekdays, and an occasional database outage is acceptable, but the engine version and the DB instance class must match the production environment. Which TWO actions save the most money? (Choose TWO)"
  options={[
    'Stop and start the DB instance on a schedule',
    'Change the deployment to a Single-AZ DB instance',
    'Migrate the database to Aurora Serverless v2',
    'Change to a smaller DB instance class in the same family',
    'Buy a one-year RDS Reserved Instance for the database',
  ]}
  answer={[0, 1]}>

**Correct: A, B**

The test environment can accept outages, so it does not need the standby of a Multi-AZ deployment. Changing to **Single-AZ** saves about half of the instance and storage cost. The database is used for only 45 hours a week, about 27% of 168 hours. While a DB instance is **stopped**, there is no instance charge, only storage and backup charges. A stopped DB instance starts again automatically after 7 days, so stopping it over a weekend is not affected.

- **Aurora Serverless v2**: It can scale to zero when idle, but Aurora is compatible only with MySQL and PostgreSQL, so the engine would no longer match the production environment.
- **Smaller class**: It costs less, but the DB instance class must match the production environment.
- **Reserved Instance**: The reservation is paid for whether or not it is used, and nobody uses this database about 73% of the time.

AWS documentation: [Stopping an Amazon RDS DB instance temporarily](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StopInstance.html), [Multi-AZ DB instance deployments](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html)

</Quiz>

<Quiz
  qnum={16}
  total={18}
  question="A ticketing company is planning its compute costs for the next year. The containers of its booking website run on Fargate all year with steady usage. The month-end settlement program runs on EC2 for about 6 hours each time. If it is interrupted, it must start over, and it must finish the same night. Which combination is the most cost-effective?"
  options={[
    'Compute Savings Plans for the website, and Spot Instances for the settlement',
    'EC2 Instance Savings Plans for the website, and On-Demand Instances for the settlement',
    'EC2 Instance Savings Plans for the website, and Spot Instances for the settlement',
    'Compute Savings Plans for the website, and On-Demand Instances for the settlement',
  ]}
  answer={3}>

**Correct: D**

**Compute Savings Plans** cover EC2, Fargate, and Lambda, so they discount the website on Fargate. The settlement runs only once a month, and an interruption could make it miss the deadline that night. **On-Demand Instances** suit it: they need no usage commitment, and AWS does not reclaim them midway.

- **Spot for the settlement**: This works for the website, but Spot Instances can be reclaimed after a 2-minute notice. The settlement would then start over and might not finish that night.
- **EC2 Instance Savings Plans for the website**: This works for the settlement, but these plans discount only EC2, so the website on Fargate would still pay the On-Demand price.
- **EC2 Instance Savings Plans and Spot**: Neither part fits. The discount does not apply to Fargate, and the settlement could be interrupted and miss the deadline that night.

AWS documentation: [What are Savings Plans?](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html), [Spot Instance interruptions](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-interruptions.html)

</Quiz>

<Quiz
  qnum={17}
  total={18}
  question="A transaction lookup API is served by Lambda. It receives about 400 requests per second day and night all year, and each invocation takes about 300 milliseconds, mostly waiting for the database. Because Lambda costs stay high, the team has prepared a container version with the same functions, and load tests show that 3 containers with 2 vCPUs each can handle all of the traffic. The team does not want to manage the operating system of any host. Which approach is the most cost-effective?"
  options={[
    'Keep using Lambda, and set a fixed provisioned concurrency for the function',
    'Run the containers as an ECS service on Fargate behind an ALB',
    'Keep using Lambda, and buy one-year Compute Savings Plans',
    'Run the containers in an EC2 Auto Scaling group behind an ALB',
  ]}
  answer={1}>

**Correct: B**

400 requests per second × 0.3 seconds = a **concurrency of 120**, so about 120 execution environments are billed all year, plus the charge for more than 1 billion requests a month. Lambda suits intermittent or unpredictable traffic. When **traffic is steady** and most of the time is spent waiting, 3 containers that run all the time can handle these requests together at a much lower cost. AWS manages the hosts of Fargate, which meets the team's requirement.

- **Provisioned concurrency**: Its main purpose is to reduce cold starts. The 120 execution environments would still be billed all year, at a far higher cost than 3 containers.
- **Compute Savings Plans**: They cover Lambda, but the discount is at most about 17%, so the 120 execution environments would still cost far more than 3 containers.
- **EC2 Auto Scaling group**: It would also lower the cost, but the team would have to update and patch the operating system of the instances.

AWS documentation: [AWS Fargate for Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html), [Understanding Lambda function scaling](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html)

</Quiz>

<Quiz
  qnum={18}
  total={18}
  question="Following a recommendation from AWS Compute Optimizer, an accounting software company moved an EC2 instance with low CPU utilization to a smaller instance type. It normally runs well, but during the quarter-end closing its CPU was fully loaded for two days in a row. The team still has 40 EC2 instances to adjust. It wants future recommendations, whenever they are generated, to consider the peak of the most recent quarter-end. What should the team do first?"
  options={[
    'Enable enhanced infrastructure metrics in Compute Optimizer',
    'Switch to the Trusted Advisor check for low utilization EC2 instances',
    'Enable EC2 detailed monitoring on the instances, and report metrics every minute',
    'Install the CloudWatch agent on the instances, and report system metrics',
  ]}
  answer={0}>

**Correct: A**

By default, Compute Optimizer analyzes only the usage of the **last 14 days**, which usually does not include a quarter-end peak, so the recommended instance type was too small. With **enhanced infrastructure metrics**, the analyzed period extends to up to 93 days. A quarter has at most 92 days, so the most recent quarter-end is covered. This is a paid feature, and it can be enabled only for the instances that need it.

- **Trusted Advisor**: This check finds low utilization instances by their CPU and network usage over the last 14 days, which usually does not cover a quarter-end peak.
- **Detailed monitoring**: It shortens the interval of metrics such as CPU and network to 1 minute, but it does not extend the period that Compute Optimizer analyzes.
- **CloudWatch agent**: It adds memory usage, but the bottleneck here was the CPU, which is already measured, and the analyzed period does not become longer.

AWS documentation: [Enhanced infrastructure metrics](https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html), [Metrics analyzed by AWS Compute Optimizer](https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html)

</Quiz>

---

Done? Head back to review 👉 [Domain 4 Flashcards](./flashcards.md), or check the lookup table 👉 [Domain 4 Service Comparison](./comparison.md). 🎉 Congratulations on finishing the practice questions for all four SAA domains. Next, sprint through a practice exam and get ready for test day.
