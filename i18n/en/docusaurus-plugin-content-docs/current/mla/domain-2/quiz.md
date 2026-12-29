---
sidebar_position: 8
title: Domain 2 Practice Questions
---

# Domain 2 Practice Questions (official exam style)

These 20 questions cover Domain 2: how to choose models and algorithms, how to train and tune them, how to customize foundation models, and how to evaluate traditional models and generative AI. Pick your answer first, then click "**Show answer & explanation**". Every option is something that works on AWS, and the conditions in the question decide which one fits best. It includes both **single-answer** and **multiple-answer (Choose TWO)** questions. All questions are **original** content (not real exam questions).

<QuizProgress />

<Quiz
  qnum={1}
  total={20}
  question="Last month, a factory installed sensors on 60 new machines. No failure has happened so far, and nobody has labeled any data. For every new reading, the team wants to find out whether it clearly differs from normal and tell a technician to check. There are about 2,000 requests per second, and each needs an answer within 20 milliseconds. Which approach fits best?"
  options={[
    'Train a classifier with XGBoost in SageMaker AI and deploy it to a real-time endpoint',
    'Group the records with K-Means in SageMaker AI and deploy it to a real-time endpoint',
    'Train a model with Random Cut Forest in SageMaker AI and deploy it to a real-time endpoint',
    'Ask a foundation model in Amazon Bedrock, with a few past records as examples',
  ]}
  answer={2}>

**Correct: C**

There are no labels, and the goal is to find readings that “differ from normal”. This is **anomaly detection**. **Random Cut Forest** needs no labels. It gives every reading an anomaly score, and a score above a threshold alerts the technician.

- **XGBoost**: A classifier learns from records labeled as “failure” and “normal”. Here, there is not a single failure yet.
- **K-Means**: It puts every reading into some group and does not directly say how unusual the reading is.
- **Foundation model**: A language model usually needs several hundred milliseconds or more, and 2,000 calls per second would be expensive.

AWS documentation: [Built-in algorithms in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html)

</Quiz>

<Quiz
  qnum={2}
  total={20}
  question="A credit union wants to use machine learning to decide on small loans. The regulator demands the complete scoring formula, and its reviewers must be able to recompute the score of any applicant in a spreadsheet. The team tested four models, and all of them exceed the internal minimum AUC of 0.80. Which one should it choose?"
  options={[
    'XGBoost with SHAP and an AUC of 0.89',
    'A random forest with feature importance and an AUC of 0.87',
    'A deep neural network with an AUC of 0.91',
    'Logistic regression with an AUC of 0.84',
  ]}
  answer={3}>

**Correct: D**

The score of logistic regression is **each feature multiplied by a coefficient and added up**. With the coefficients in a table, anyone can recompute it. All four models reach the required 0.80, so **interpretability** decides.

- **XGBoost with SHAP**: SHAP explains the contribution of each feature, but the model itself is hundreds of trees, and reviewers cannot recompute the score in a spreadsheet.
- **Random forest**: Feature importance only describes the overall trend. It does not produce the score of one applicant.
- **Deep neural network**: It has the highest score, but its many parameters and nonlinear steps cannot be written as a formula that people can check.

AWS documentation: [Clarify availability change](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html), [Built-in algorithms in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html)

</Quiz>

<Quiz
  qnum={3}
  total={20}
  question="The English support assistant of a travel website uses Nova Pro on Amazon Bedrock. The team tested 800 real questions, from opening hours to complicated travel plans. For every kind of question, the answers of Nova Lite met the quality standard and were not noticeably different from those of Nova Pro. Users must see the reply at once, and the cost should be as low as possible. Which approach fits best?"
  options={[
    'Create an intelligent prompt router with the two models',
    'Send all requests to Nova Lite',
    'Send all requests through batch inference',
    'Buy Provisioned Throughput for Nova Pro',
  ]}
  answer={1}>

**Correct: B**

The test shows that **the smaller model meets the standard for every kind of question**. With Nova Lite for everything, each request has the lowest price, and no extra decision step is needed. The team can check the quality regularly with the same questions.

- **Intelligent prompt routing**: It suits cases in which the small model can handle only some questions. Here, it can handle all of them, and every request sent to Nova Pro would only cost more.
- **Batch inference**: The price is lower, but results take a long time, and users could not see the reply at once.
- **Provisioned Throughput**: It reserves capacity, is billed by the hour, and still uses the more expensive model.

AWS documentation: [Intelligent prompt routing in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html)

</Quiz>

<Quiz
  qnum={4}
  total={20}
  question="A data analyst predicts house prices with the built-in XGBoost algorithm of SageMaker AI. The CSV files have no header, and the columns are age of the house, floor area, floor number, and sale price, in this order. Training finishes normally with a small validation error, but after deployment, the prediction for every house is between 0 and 60. What is most likely to fix this?"
  options={[
    'Move the sale price to the first column and train again',
    'Take the logarithm of the sale price and train again',
    'Standardize the columns and train again',
    'Increase the number of rounds and train again',
  ]}
  answer={0}>

**Correct: A**

The built-in XGBoost treats the **first column of a CSV file as the label**. That column is the age of the house, so the model learned to predict age, which also explains why every number is between 0 and 60.

- **Logarithm**: It helps when prices vary widely, but the model is not even using the sale price as the answer.
- **Standardization**: Tree models are not affected by scale, and the real problem is that the wrong column was learned.
- **More rounds**: The validation error is already small. More training would only make the model better at predicting age.

AWS documentation: [Built-in algorithms in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html)

</Quiz>

<Quiz
  qnum={5}
  total={20}
  question="The PyTorch training program of a researcher uses an image processing library. It needs system tools from apt-get and then 40 minutes to compile from source. The team starts dozens of GPU training jobs in SageMaker AI every day, and the security policy does not allow training jobs to reach the internet. Which approach fits best?"
  options={[
    'Switch to the built-in image classification algorithm of SageMaker AI and train again',
    'Use the PyTorch container from AWS and install the packages through requirements.txt',
    'Build a custom image with a Dockerfile and push it to Amazon ECR',
    'Install the framework on an EC2 instance with GPUs and run the script there',
  ]}
  answer={2}>

**Correct: C**

System libraries should be **built into the image in advance**. A Dockerfile based on the PyTorch container from AWS compiles the library once, and the image goes to **Amazon ECR**. Every training job then uses it directly, without downloads or another compilation.

- **Built-in algorithm**: It does not run the program of the researcher and cannot use that library.
- **requirements.txt**: It installs only Python packages, downloads them again at the start of every job, and there is no internet access here.
- **EC2 instance**: Anything can be installed, but the team would have to start, stop, and update dozens of machines itself.

AWS documentation: [Machine learning frameworks and languages](https://docs.aws.amazon.com/sagemaker/latest/dg/frameworks.html)

</Quiz>

<Quiz
  qnum={6}
  total={20}
  question="An engineer trains a scikit-learn model in script mode. The log shows a normal validation score, the script prints that the model was saved to ./model.joblib, and the job status is Completed. The output location in S3, however, holds no model file. How should this be fixed?"
  options={[
    'Change the script to save the model to the folder given by SM_MODEL_DIR',
    'Set an S3 location for checkpoints and train again',
    'Increase the volume size of the instance and train again',
    'Change the execution role to allow writes to the output bucket',
  ]}
  answer={0}>

**Correct: A**

SageMaker AI packs only the folder **`/opt/ml/model`** as the model file, which is where the environment variable `SM_MODEL_DIR` points. Files saved in the working directory disappear together with the instance.

- **Checkpoints**: The checkpoint folder is for resuming after an interruption, and the script does not write the model there either.
- **Volume size**: A full disk would cause an error while writing the file, but the log says that the file was saved.
- **Permissions of the role**: With missing permissions, the job would end as failed with an access error. This job is Completed.

AWS documentation: [Training storage paths](https://docs.aws.amazon.com/sagemaker/latest/dg/model-train-storage.html)

</Quiz>

<Quiz
  qnum={7}
  total={20}
  question="A team predicts the remaining life of machines in classes, and the business needs an accuracy above 0.90. The decision tree model uses a max_depth of 2. Accuracy is 0.71 on the training set and 0.70 on the validation set. Which change is most likely to reach the goal?"
  options={[
    'Increase the strength of L2 regularization',
    'Stop training earlier',
    'Remove half of the features',
    'Increase the maximum depth of the tree',
  ]}
  answer={3}>

**Correct: D**

The scores on both sets are **low and almost equal**. This is **underfitting**: the model is too simple to learn even the data it has seen. It needs more capacity, for example deeper trees.

- **Stronger regularization**: It makes a model simpler and is meant for overfitting. This model is already too simple.
- **Stopping earlier**: It helps when the validation score starts to fall. Here both scores are low, and stopping earlier would mean learning even less.
- **Fewer features**: With fewer clues, the classes become harder to tell apart. This is an option when too many features cause overfitting.

AWS documentation: [Best practices for hyperparameter tuning](https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-considerations.html)

</Quiz>

<Quiz
  qnum={8}
  total={20}
  question="A team trains a language model. During the first 200 steps, the loss climbs from 4.1 to 90, and at step 230 it becomes NaN. The data has been checked and contains no empty or unusual values. Which two changes are most likely to make training stable? (Choose TWO)"
  options={[
    'Train for more epochs',
    'Move to a GPU with more memory',
    'Add gradient clipping',
    'Lower the learning rate',
    'Use a smaller batch size',
  ]}
  answer={[2, 3]}>

**Correct: C, D**

A loss that keeps growing and ends in NaN means that training **diverges**: every step changes too much. A lower **learning rate** makes the steps smaller, and **gradient clipping** puts a limit on every change.

- **More epochs**: Once the loss is NaN, every later step is meaningless, and longer training does not recover.
- **Larger GPU**: Too little memory causes an error and stops the job. It does not make the loss grow.
- **Smaller batches**: Smaller batches make every step noisier, which can make it worse. They help when GPU memory runs out.

AWS documentation: [Distributed training in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training.html)

</Quiz>

<Quiz
  qnum={9}
  total={20}
  question="A team tunes four hyperparameters. Each training job takes about 4 minutes and prints its score only once, at the end. The account may run 80 jobs at the same time, and the team wants to try 200 combinations within 15 minutes. Which strategy should automatic model tuning use?"
  options={[
    'Bayesian optimization',
    'Grid search',
    'Random search',
    'Hyperband',
  ]}
  answer={2}>

**Correct: C**

With 200 combinations and 80 at a time, there are 3 rounds of about 4 minutes, or 12 minutes. With this much parallel work, **random search** fits best, because no job has to wait for the result of another.

- **Bayesian optimization**: It uses earlier results to choose the next combination. With 80 jobs at once, most of them start before there is anything to learn from.
- **Grid search**: It tries every combination, so the grid decides the number of jobs. With four hyperparameters, this quickly grows far beyond 200.
- **Hyperband**: It watches scores during training to stop weak jobs early. Here the score appears only once, at the end.

AWS documentation: [Best practices for hyperparameter tuning](https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-considerations.html)

</Quiz>

<Quiz
  qnum={10}
  total={20}
  question="A team wants to train a language model with 70 billion parameters. The script runs out of GPU memory while loading the model. The batch size is already 1, and the instance type already has the GPUs with the most memory. Which approach makes training possible?"
  options={[
    'Use gradient accumulation and combine several small batches per update',
    'Use model parallelism and split the model across several GPUs',
    'Use fast file mode and stream the data from S3',
    'Use data parallelism and split the data across several GPUs',
  ]}
  answer={1}>

**Correct: B**

The failure happens while loading, before any data is processed, so **the model itself does not fit into one GPU**. **Model parallelism** splits the model, and each GPU holds only a part of it.

- **Gradient accumulation**: It imitates a large batch with small ones and saves memory for data, but the full model still has to be loaded.
- **Fast file mode**: It shortens the wait for data and saves disk space. It has nothing to do with GPU memory.
- **Data parallelism**: Every GPU holds a full copy of the model, so loading would fail in the same way. It is meant for large amounts of data.

AWS documentation: [Distributed training in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training.html)

</Quiz>

<Quiz
  qnum={11}
  total={20}
  question="A company fully fine-tunes an open-weight language model on 50,000 court rulings. Legal questions are answered much better afterward, but translation and general writing, which employees use every day, have become clearly worse. The company wants to keep the legal skills, restore the old ones, and maintain only one model. Which approach fits best?"
  options={[
    'Start again from the original model, use LoRA, and mix in data from general tasks',
    'Start again from the original model with a higher learning rate and more epochs',
    'Continue from the current model and fully fine-tune it on more court rulings',
    'Continue with the current model and add a few translation examples to the prompt',
  ]}
  answer={0}>

**Correct: A**

This is **catastrophic forgetting**: learning something new has overwritten old skills. **LoRA** leaves the original weights alone and trains a small set of additional parameters. Mixing in some data from the old tasks helps to keep both skills.

- **Higher learning rate**: Every step changes more, so old skills disappear even faster. The learning rate should go down instead.
- **More court rulings**: The more legal data it sees, the more of its old skills it loses.
- **Adding examples**: It may help translation a little, but the other weakened skills stay weak, and every request gets longer.

AWS documentation: [Serverless model customization in SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/customize-model.html)

</Quiz>

<Quiz
  qnum={12}
  total={20}
  question="A claims department wants a language model to sort case descriptions into 180 internal codes. The definitions have not changed for three years, and the department has 20,000 records classified by experts. With the full code table in the prompt, only 72% of the answers are correct, and every request uses 6,000 additional tokens. Which approach raises accuracy and shortens the prompt the most?"
  options={[
    'Run supervised fine-tuning on the classified records',
    'Build a knowledge base from the code table and retrieve from it',
    'Run continued pre-training on the case descriptions',
    'Add 20 classified examples to the prompt',
  ]}
  answer={0}>

**Correct: A**

This is a **stable behavior**, not changing knowledge, and there are 20,000 pairs with correct answers. **Supervised fine-tuning** fits best. After that, the prompt no longer needs the full table.

- **Knowledge base**: It suits content that changes. The hard part is telling similar codes apart, and finding a definition does not teach that. The passages would still be added to every prompt.
- **Continued pre-training**: It uses unlabeled text to make a model familiar with a field, so the codes confirmed by experts would go unused.
- **More examples**: With 20 examples for 180 codes, most codes would still have none, and the prompt would get even longer.

AWS documentation: [Customize your model in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html)

</Quiz>

<Quiz
  qnum={13}
  total={20}
  question="A team wants a model to turn natural language into code for an internal query language. One request can be solved correctly in many ways, and senior engineers have no time to write model answers. The team has 400 real requests and a test tool that runs the code and decides within seconds whether the result is right. In this test, the current model solves about 40% of the requests. Which customization method fits best?"
  options={[
    'Supervised fine-tuning',
    'Direct preference optimization',
    'Continued pre-training',
    'Reinforcement fine-tuning',
  ]}
  answer={3}>

**Correct: D**

There are prompts and **an automatic way to tell right from wrong**, but no model answers. That is the case for **reinforcement fine-tuning**. The test tool can become a reward function in Lambda that scores every answer of the model. The current model already solves some requests, so the team can start right away. If the score were always 0, supervised fine-tuning would have to come first.

- **Supervised fine-tuning**: It needs pairs of requests and ideal code, and the engineers have no time to write them.
- **Direct preference optimization**: It needs two answers per request, with the better one marked by people, and this data does not exist.
- **Continued pre-training**: It needs large amounts of text from the field. 400 requests are far too few, and it gives no feedback on whether code is right.

AWS documentation: [Reinforcement fine-tuning in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/reinforcement-fine-tuning.html)

</Quiz>

<Quiz
  qnum={14}
  total={20}
  question="A machine tool maker uses a Bedrock knowledge base with OpenSearch Serverless, and the search type is set to semantic. When engineers type “how to clear E-4071”, the results describe other error codes, and the right passage is ranked below 80. Questions in ordinary sentences work well. Which change solves the problem best?"
  options={[
    'Raise the chunk size from 300 to 1,000 tokens',
    'Change the search type to hybrid',
    'Lower the temperature for the answer from 0.7 to 0',
    'Raise the number of returned passages from 5 to 20',
  ]}
  answer={1}>

**Correct: B**

A code has no meaning of its own, so vectors cannot tell E-4071 from E-4017. **Hybrid search** also compares keywords, and an exact match moves the right passage to the top.

- **Larger chunks**: One chunk would contain even more error codes and be harder to tell apart. Larger chunks help when content is cut off.
- **Lower temperature**: It only affects how the answer is written. The wrong passages were already chosen before that.
- **More passages**: The right passage is ranked below 80, so 20 passages would still miss it and cost more tokens.

AWS documentation: [Query configurations for knowledge bases](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html)

</Quiz>

<Quiz
  qnum={15}
  total={20}
  question="A pharmacy chain exported two years of sales records as text files and put them into a vector knowledge base, so that store managers can ask questions in plain language. When asked which product category had the highest return amount in the north last month, the assistant gives a different and wrong answer every time. The original data is in Amazon Redshift. Which approach fits best?"
  options={[
    'Create a knowledge base for structured data that connects to Redshift',
    'Return more passages per query from the vector knowledge base',
    'Switch to an embedding model with more dimensions and rebuild the vector knowledge base',
    'Run supervised fine-tuning of the foundation model on the sales records',
  ]}
  answer={0}>

**Correct: A**

Questions about a maximum or a total need a **calculation**, and no single passage contains the answer. A knowledge base connected to **structured data** turns the question into SQL, and Redshift computes the correct number.

- **More passages**: Last month alone may have hundreds of thousands of records. They cannot all go into a prompt, and language models are poor at adding up large lists.
- **More dimensions**: Search becomes finer, but it still returns a few similar records and does not compute a total.
- **Supervised fine-tuning**: A model does not remember every number exactly, and new sales every day would require constant retraining.

AWS documentation: [Knowledge bases for structured data](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-build-structured.html)

</Quiz>

<Quiz
  qnum={16}
  total={20}
  question="An online shop is choosing a fraud detection model. Reviewing a normal order that was flagged by mistake costs 20 dollars, and a missed fraud costs 1,000 dollars on average. Four models were tested on the same validation set. Model A: 1,500 false alarms and 4 missed frauds. Model B: 400 false alarms and 10 missed. Model C: 60 false alarms and 35 missed, with the highest F1. Model D: 20 false alarms and 60 missed, with the highest precision. Which model has the lowest total cost?"
  options={[
    'Model A',
    'Model B',
    'Model C',
    'Model D',
  ]}
  answer={1}>

**Correct: B**

Turn both kinds of errors **into money** and add them up. Model B costs 400 × 20 + 10 × 1,000 = **18,000**, the lowest of the four. F1 treats both errors alike, but here a missed fraud costs 50 times as much as a false alarm.

- **Model A**: 1,500 × 20 + 4 × 1,000 = 34,000. It misses the least but raises too many false alarms.
- **Model C**: 60 × 20 + 35 × 1,000 = 36,200. The highest F1 does not mean the lowest cost.
- **Model D**: 20 × 20 + 60 × 1,000 = 60,400. It hardly raises false alarms, but the missed frauds are the most expensive.

AWS documentation: [Model Monitor availability change](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html)

</Quiz>

<Quiz
  qnum={17}
  total={20}
  question="A video platform has trained a new recommendation model. A shadow test last week confirmed that latency and error rate meet the requirements. The product manager now wants to know whether the new model makes people watch longer and agrees to send 10% of the traffic to the new model first. What should happen next?"
  options={[
    'Repeat the offline evaluation with the viewing history of the last three months',
    'Update the endpoint to the new model and compare watch time before and after',
    'Add a new production variant to the endpoint with 10% of the weight',
    'Extend the shadow test by two weeks and record more predictions',
  ]}
  answer={2}>

**Correct: C**

Watch time only changes **after users see the recommendations**, so the answers of the new model must really be returned. An **A/B test** splits traffic by variant weights and compares the watch time of both groups. Weights split single requests. To keep each user in one group, the application also sets `TargetVariant`.

- **Offline evaluation**: The history shows how people reacted to the old recommendations, not how they would react to new ones.
- **Switching everyone**: It affects all traffic, not the agreed 10%. Holidays or new releases would also make the two periods hard to compare.
- **Longer shadow test**: Answers of a shadow variant are never shown to users, so watch time cannot change, however long it runs.

AWS documentation: [Testing models with production variants](https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html)

</Quiz>

<Quiz
  qnum={18}
  total={20}
  question="Auditors ask a team to retrain the model that went live half a year ago and to get the same result. The team used MLflow to record hyperparameters, the random seed, the Git commit, and the validation score, but retraining still gives a different result. Which two additional pieces of information are needed to reproduce the training? (Choose TWO)"
  options={[
    'The billable time and cost of the training job',
    'The digest of the training container image',
    'The name of the endpoint the model was deployed to',
    'The CPU and memory utilization of the training job',
    'The object versions of the training data in S3',
  ]}
  answer={[1, 4]}>

**Correct: B, E**

The result of training depends on code, settings, **data**, and **environment**. The first two were recorded. What is missing is the version of the data and the versions of the packages. The **digest** of an image never changes, while a tag such as `latest` can point to new content.

- **Billable time**: It is useful for budgets but does not change the result of training.
- **Endpoint name**: It says where the model is used, not how it was trained.
- **Utilization**: It helps to choose the instance size but does not change what the model learns.

AWS documentation: [Managed MLflow on SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/mlflow.html)

</Quiz>

<Quiz
  qnum={19}
  total={20}
  question="A luxury brand has to choose one of two Bedrock models for replies to customers. What matters is whether the tone matches the style the brand has used for many years. This standard is not written down and is hard to put into words. Only five senior support managers can judge it. There are 120 test questions and two weeks of time. The general manager also wants the support managers to be responsible for the final choice. Which approach fits best?"
  options={[
    'Compute ROUGE for both models in a training job and compare the averages',
    'Use programmatic evaluation in Bedrock Evaluations with BERTScore',
    'Use a judge model in Bedrock Evaluations and supply the answers of both models',
    'Use human evaluation in Bedrock Evaluations with raters of your choice',
  ]}
  answer={3}>

**Correct: D**

The standard exists only in the **judgment of experts**, and there are few questions, so **human evaluation** fits best. A human evaluation job in Bedrock can compare two models, collects the ratings of the people you choose, and summarizes the results.

- **ROUGE**: It measures how many words overlap with a reference answer, and tone cannot be measured that way.
- **BERTScore**: It compares the meaning with a reference answer and does not show whether the tone matches the brand.
- **Judge model**: It suits many questions and a standard that can be written down. Here, nothing is written, so a judge model cannot know what sounds like this brand.

AWS documentation: [Evaluate models with human workers in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-human.html)

</Quiz>

<Quiz
  qnum={20}
  total={20}
  question="An HR assistant uses a Bedrock knowledge base and retrieves 5 passages per question. The RAG evaluation shows a context relevance of 0.38, a faithfulness of 0.96, and a correctness of 0.52. A spot check finds that all documents are up to date. The right passages are usually found, but they rank between 10 and 25, and the 5 passages given to the model are often not relevant. What should be done first?"
  options={[
    'Tell the model in the prompt to answer only from the documents, and lower the temperature',
    'Switch to a larger foundation model and run the evaluation again',
    'Turn on a reranking model and return more passages',
    'Update the policy documents in the data source and sync the knowledge base again',
  ]}
  answer={2}>

**Correct: C**

A **low context relevance** means that the problem is retrieval, not the generation of the answer. The system should first retrieve more passages, for example 30, and let a **reranking model** move the most relevant ones to the top. The model then receives the right content without many more tokens.

- **Changing the prompt**: The faithfulness is already 0.96, so the model does not make things up.
- **Larger model**: The model follows the passages it receives. With the wrong passages, a larger model does not help either.
- **Updating documents**: The documents are up to date and contain the right passages, which are only ranked too low.

AWS documentation: [Metrics for RAG evaluation](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html), [Reranking in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html)

</Quiz>

---

👉 Next, read Domain 3: [the Domain 3 lessons](../domain-3/inference-endpoints.md)
