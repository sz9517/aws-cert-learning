---
sidebar_position: 7.5
title: "CLF Practice Questions (2): Other Services"
---

# CLF Practice Questions (2): Other Services (official exam style)

These 16 questions cover services that the first set of practice questions does not test. Most of them come from [Cloud Technology & Services (2)](./more-services.md). Pick your answer first, then click "**Show answer & explanation**". You only need to **recognize a service and know when it is used**, not how it is configured. It includes both **single-answer** and **multiple-answer (Choose TWO)** questions. All questions are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={16}
  question="A ride-hailing app has more than ten thousand cars, and each car reports its position every second. Within seconds, the company must work out which areas are short of cars and show this on the dispatch map. Which service should receive the position data?"
  options={[
    'Amazon Kinesis',
    'Amazon Redshift',
    'Amazon Athena',
    'AWS Glue',
  ]}
  answer={0}>

**Correct: A**

**Kinesis** receives data that arrives **continuously and in real time**, and programs can read and process it as soon as it comes in. Positions, clicks, and sensor readings are typical examples.

- **Amazon Redshift**: It is a data warehouse for heavy statistics on data collected over years, such as comparing the number of passengers per year. It is not made for receiving positions that arrive every second.
- **Amazon Athena**: It runs SQL queries on files already stored in S3. It does not receive data as it arrives.
- **AWS Glue**: It cleans up data in different formats and loads it into a destination. Another service would first have to receive the positions.

AWS documentation: [What is Amazon Kinesis Data Streams?](https://docs.aws.amazon.com/streams/latest/dev/introduction.html)

</Quiz>

<Quiz
  qnum={2}
  total={16}
  question="An online bookstore sells 2 million books. Customers type a few words from a title or description into the search box. Books must be found even if one letter is wrong, with the most relevant ones at the top. Which service fits this search feature best?"
  options={[
    'Amazon Athena',
    'Amazon OpenSearch Service',
    'Amazon DynamoDB',
    'Amazon Redshift',
  ]}
  answer={1}>

**Correct: B**

**OpenSearch Service** is made for **full-text search**. It tolerates small typing errors and sorts results by relevance. It is also often used to search and analyze large amounts of logs.

- **Amazon Athena**: It queries files in S3 with SQL. That suits occasional analysis, not a search box that must answer customers right away.
- **Amazon DynamoDB**: It quickly reads the data of one book by its ID, but it is not made for finding relevant content in large amounts of text.
- **Amazon Redshift**: It suits statistics on large amounts of historical data, such as the yearly sales of each book category. It is not made for a text search that tolerates typing errors.

AWS documentation: [What is Amazon OpenSearch Service?](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html)

</Quiz>

<Quiz
  qnum={3}
  total={16}
  question="A travel agency wants to set up a customer service hotline. Callers choose from a voice menu and then wait in a queue, and the agents answer from home in a browser. The agency does not want to buy telephone equipment. Which service should it choose?"
  options={[
    'Amazon Connect',
    'Amazon SES',
    'Amazon Lex',
    'Amazon SNS',
  ]}
  answer={0}>

**Correct: A**

**Amazon Connect** is a **contact center** in the cloud. It provides phone numbers, voice menus, queues, and call transfers, and agents need only a browser. Its official name is now Amazon Connect Customer.

- **Amazon SES**: It sends email, such as order confirmations, and has nothing to do with phone support.
- **Amazon Lex**: It is used to build bots that hold a conversation. It has no queues and does not pass calls to agents.
- **Amazon SNS**: It sends notifications to subscribers, for example by text message or email. It cannot answer calls from customers.

AWS documentation: [What is Amazon Connect?](https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html)

</Quiz>

<Quiz
  qnum={4}
  total={16}
  question="A social network wants to move to managed AWS databases. Its posts are stored in MongoDB, and the code should not be rewritten. For friendships, it must be able to find friends of friends quickly. Which two services fit best? (Choose TWO)"
  options={[
    'Amazon RDS',
    'Amazon ElastiCache',
    'Amazon Redshift',
    'Amazon DocumentDB',
    'Amazon Neptune',
  ]}
  answer={[3, 4]}>

**Correct: D, E**

**DocumentDB** is compatible with MongoDB, so the code for the posts can stay. **Neptune** is a **graph database** that stores who is connected to whom, and it is fast at following several levels of relationships.

- **Amazon RDS**: It offers relational databases such as MySQL and PostgreSQL and is not compatible with MongoDB. Finding friends across several levels in tables gets slower with each level.
- **Amazon ElastiCache**: It keeps frequently used data in memory for faster reads. It is not compatible with MongoDB and not made for querying several levels of relationships.
- **Amazon Redshift**: It is a data warehouse for heavy statistics. It does not suit a website that constantly reads and writes posts or friendships.

AWS documentation: [What is Amazon DocumentDB?](https://docs.aws.amazon.com/documentdb/latest/devguide/what-is.html), [What is Amazon Neptune?](https://docs.aws.amazon.com/neptune/latest/userguide/intro.html)

</Quiz>

<Quiz
  qnum={5}
  total={16}
  question="A development team already has tools for building, testing, and deploying, but after each step someone has to start the next one by hand. They want the steps to run in order whenever the code changes and to stop if one fails. Which service should they use?"
  options={[
    'AWS CodeBuild',
    'AWS CloudFormation',
    'AWS CodeDeploy',
    'AWS CodePipeline',
  ]}
  answer={3}>

**Correct: D**

**CodePipeline** connects the steps into **one automated process**. They run in order after each code change, and the process stops if a step fails. The work in each step is still done by tools such as CodeBuild or CodeDeploy.

- **AWS CodeBuild**: It compiles and tests code. That is one step of the process, and it does not go on to start the deployment.
- **AWS CloudFormation**: It creates AWS resources such as networks and databases from a template. It is not made for connecting build and test steps.
- **AWS CodeDeploy**: It installs new versions on servers. That is the last step of the process, and it does not organize the steps before it.

AWS documentation: [What is AWS CodePipeline?](https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html)

</Quiz>

<Quiz
  qnum={6}
  total={16}
  question="An architecture firm has hired 30 freelance drafters who all use their own computers. The firm only wants them to use one Windows drawing program through a browser. They do not need a whole desktop, and the drawings must not be saved on their computers. Which service should the firm choose?"
  options={[
    'Amazon WorkSpaces Secure Browser',
    'Amazon WorkSpaces',
    'Amazon AppStream 2.0',
    'AWS Client VPN',
  ]}
  answer={2}>

**Correct: C**

**AppStream 2.0** runs a program on AWS and sends only the **picture of that one application** to the browser. File downloads can be turned off. It is now called WorkSpaces Applications, but the exam guide still uses the old name.

- **WorkSpaces Secure Browser**: It provides only a managed browser for opening internal websites of a company and cannot run a Windows drawing program.
- **Amazon WorkSpaces**: It provides a complete virtual desktop. That suits employees who need their own desktop every day and is more than what is asked for here.
- **AWS Client VPN**: It connects a personal computer to the network of the firm. The drawing program would still be installed on the computer of the drafter, and the drawings would be stored there.

AWS documentation: [What is WorkSpaces Applications (AppStream 2.0)?](https://docs.aws.amazon.com/appstream2/latest/developerguide/what-is-appstream.html)

</Quiz>

<Quiz
  qnum={7}
  total={16}
  question="A maker of air conditioners wants to connect the several hundred thousand units it has sold to AWS. The units regularly report the room temperature, and users can switch their own unit on or off in a mobile app. Which service fits best for the connection between the air conditioners and AWS?"
  options={[
    'AWS Amplify',
    'Amazon Kinesis',
    'Amazon SQS',
    'AWS IoT Core',
  ]}
  answer={3}>

**Correct: D**

**IoT Core** connects large numbers of devices to AWS securely and passes messages **in both directions**. Devices can report data and also receive commands. Each device has its own identity.

- **AWS Amplify**: It could be used to build the mobile app, but it does not connect the air conditioners.
- **Amazon Kinesis**: It can receive large amounts of real-time data for programs to read, but it cannot send a switch command to an air conditioner.
- **Amazon SQS**: It lets programs exchange messages through a queue. It does not manage the identities and connections of several hundred thousand devices.

AWS documentation: [What is AWS IoT?](https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html)

</Quiz>

<Quiz
  qnum={8}
  total={16}
  question="A rental company has scans of 50,000 leases in English. It wants to extract fields such as the rent and the end date automatically and store them in a database. The team knows nothing about machine learning. Which service should it use?"
  options={[
    'Amazon Translate',
    'Amazon Textract',
    'Amazon Rekognition',
    'Amazon Comprehend',
  ]}
  answer={1}>

**Correct: B**

**Textract** reads **scanned documents**. Besides plain text, it extracts form fields and tables, and it works right away without training a model.

- **Amazon Translate**: It translates text into another language. Here, fields have to be extracted and nothing has to be translated.
- **Amazon Rekognition**: It recognizes people, objects, or scenes in photos and videos. It does not sort out the fields of a document.
- **Amazon Comprehend**: It analyzes the sentiment or key phrases of a text and is not meant for reading fields from scans.

AWS documentation: [What is Amazon Textract?](https://docs.aws.amazon.com/textract/latest/dg/what-is.html)

</Quiz>

<Quiz
  qnum={9}
  total={16}
  question="An online school has 500 videos of lessons taught in English and wants to add English and Japanese subtitles automatically. Which two services should it use? (Choose TWO)"
  options={[
    'Amazon Lex',
    'Amazon Polly',
    'Amazon Transcribe',
    'Amazon Rekognition',
    'Amazon Translate',
  ]}
  answer={[2, 4]}>

**Correct: C, E**

**Transcribe** first turns what the teacher says into English text. **Translate** then turns the English text into Japanese.

- **Amazon Lex**: It is used to build bots that hold a conversation and does not create subtitles.
- **Amazon Polly**: It turns text into speech, which is the opposite direction. It would be useful for a Japanese voice-over.
- **Amazon Rekognition**: It analyzes the picture of a video, for example to recognize objects. It does not process what is being said.

AWS documentation: [What is Amazon Transcribe?](https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html), [What is Amazon Translate?](https://docs.aws.amazon.com/translate/latest/dg/what-is.html)

</Quiz>

<Quiz
  qnum={10}
  total={16}
  question="A hotel chain receives 20,000 written reviews a month and wants to sort them automatically into satisfied and dissatisfied guests. It has no data scientists and does not plan to train a model. Which service should it use?"
  options={[
    'Amazon Comprehend',
    'Amazon Lex',
    'Amazon Textract',
    'Amazon SageMaker AI',
  ]}
  answer={0}>

**Correct: A**

**Comprehend** analyzes the meaning of text. It can tell directly whether the **sentiment** of a passage is positive or negative, and it can also find key phrases.

- **Amazon Lex**: It is used to build bots that hold a conversation and does not analyze reviews that have already been written.
- **Amazon Textract**: It extracts text from scanned documents. These reviews are already text, and it does not judge sentiment.
- **Amazon SageMaker AI**: It gives data scientists an environment for training models. It could work, but this team does not have such people.

AWS documentation: [Sentiment analysis with Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html)

</Quiz>

<Quiz
  qnum={11}
  total={16}
  question="A telecom company wants customers to check their bills by typing on its website. If a customer does not mention a phone number, the system must first ask for it and then reply with the amount. The team wants a ready-made AI service to handle this conversation. Which one should it choose?"
  options={[
    'Amazon Polly',
    'Amazon Comprehend',
    'Amazon Lex',
    'Amazon Transcribe',
  ]}
  answer={2}>

**Correct: C**

**Lex** is used to build **bots that hold a conversation**. It works out what the customer wants and asks for missing details, in text or by voice.

- **Amazon Polly**: It reads text aloud and does not understand what a customer wants.
- **Amazon Comprehend**: It analyzes the sentiment or key phrases of a text. It asks no questions and gives no replies.
- **Amazon Transcribe**: It turns speech into text, but customers are already typing here.

AWS documentation: [What is Amazon Lex V2?](https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html)

</Quiz>

<Quiz
  qnum={12}
  total={16}
  question="A news website wants readers to be able to listen while commuting. After each article is published, the system must create an audio file automatically, without anyone recording it. Which service should be used?"
  options={[
    'Amazon Lex',
    'Amazon Translate',
    'Amazon Polly',
    'Amazon Transcribe',
  ]}
  answer={2}>

**Correct: C**

**Polly** turns **text into speech**. Give it an article, and it returns an audio file with a natural voice.

- **Amazon Lex**: It is used to build bots that hold a conversation. Here, readers only listen to an article.
- **Amazon Translate**: It translates an article into another language, and the result is still text.
- **Amazon Transcribe**: It turns speech into text, which is the opposite direction. It suits writing down what is said in a recording.

AWS documentation: [What is Amazon Polly?](https://docs.aws.amazon.com/polly/latest/dg/what-is.html)

</Quiz>

<Quiz
  qnum={13}
  total={16}
  question="An insurance company has a team of data scientists. They want to use the claims of the last ten years, choose the algorithm themselves, and train a model that finds suspicious claims. Which service should they choose?"
  options={[
    'Amazon Athena',
    'Amazon SageMaker AI',
    'Amazon Comprehend',
    'Amazon Rekognition',
  ]}
  answer={1}>

**Correct: B**

**SageMaker AI** provides the tools for preparing data and for **training and deploying your own models**. It is the choice when the need is special and data scientists are available.

- **Amazon Athena**: It queries data in S3 with SQL. It can help to look through the claims but does not train models.
- **Amazon Comprehend**: It analyzes text with ready-made models and does not let data scientists choose their own algorithm.
- **Amazon Rekognition**: It analyzes photos and videos and cannot find suspicious cases in claim records.

AWS documentation: [What is Amazon SageMaker AI?](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html)

</Quiz>

<Quiz
  qnum={14}
  total={16}
  question="A company has 300 servers in its data center. Before deciding whether to move to AWS, the chief financial officer wants a report that estimates the cost after the move from the actual usage of these servers today. Which service fits best?"
  options={[
    'AWS Application Migration Service',
    'AWS Cost Explorer',
    'AWS Pricing Calculator',
    'Migration Evaluator',
  ]}
  answer={3}>

**Correct: D**

**Migration Evaluator** collects the **actual usage** of the existing servers and produces a cost assessment for running them on AWS, so a company can judge before the move whether it is worthwhile.

- **AWS Application Migration Service**: It moves servers to AWS. It is used after the decision to move and does not produce a cost report. The service is now called AWS Transform MGN.
- **AWS Cost Explorer**: It analyzes costs that have already arisen on AWS, and these servers have not been moved yet.
- **AWS Pricing Calculator**: It estimates prices for the configuration that you enter yourself. It does not collect the actual usage of 300 servers.

AWS documentation: [Migration Evaluator](https://aws.amazon.com/migration-evaluator/)

</Quiz>

<Quiz
  qnum={15}
  total={16}
  question="A company wants to replace the Oracle database in its data center with Amazon Aurora PostgreSQL. The two databases use different syntax for table definitions and for code stored inside the database, and the old database must stay in use during the move. Which two tools fit best? (Choose TWO)"
  options={[
    'AWS Application Migration Service (AWS MGN)',
    'AWS Schema Conversion Tool (AWS SCT)',
    'AWS Database Migration Service (AWS DMS)',
    'AWS DataSync',
    'AWS Storage Gateway',
  ]}
  answer={[1, 2]}>

**Correct: B, C**

Changing to a different kind of database involves two tasks. **SCT** converts table definitions and code stored inside the database (stored procedures) to the syntax of the new database. **DMS** moves the data and keeps copying new changes, so the old database can stay in use.

- **AWS Application Migration Service**: It moves a whole server to EC2 unchanged, so the database would still be Oracle. The service is now called AWS Transform MGN.
- **AWS DataSync**: It moves files between storage systems and does not handle database tables.
- **AWS Storage Gateway**: It lets systems in a data center use AWS storage. It neither moves nor converts a database.

AWS documentation: [What is AWS Schema Conversion Tool?](https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Welcome.html), [What is AWS Database Migration Service?](https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html)

</Quiz>

<Quiz
  qnum={16}
  total={16}
  question="A bank runs its systems on AWS and needs a credit scoring service that another company also runs on AWS. The connection must not cross the internet. The bank wants to use only this one service and does not want the two networks to be connected. Which service should it use?"
  options={[
    'AWS Site-to-Site VPN',
    'AWS Transit Gateway',
    'AWS PrivateLink',
    'VPC peering',
  ]}
  answer={2}>

**Correct: C**

**PrivateLink** lets a VPC use **one particular service** over a private connection. The traffic does not cross the internet, and the two networks stay separate.

- **AWS Site-to-Site VPN**: It connects the network of a data center or office to AWS, and the encrypted traffic still crosses the internet.
- **AWS Transit Gateway**: It is a hub that joins many VPCs and data centers, and its very purpose is to connect networks.
- **VPC peering**: It does not cross the internet, but it connects the networks of two VPCs, which opens up more than a single service.

AWS documentation: [What is AWS PrivateLink?](https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html)

</Quiz>

---

👉 Now take the full exam: [CLF Full Mock Exam (65 questions)](./clf-mock-exam.md)
