---
sidebar_position: 7
title: Domain 2 flashcards
---

# Domain 2 flashcards

Click a card to flip it and read the explanation. This page puts Domain 2, "ML Model and Foundation Model Development", onto small cards. They work best as a review after you have read the six articles.

## Choosing an approach

<Flashcards>
  <Flashcard term="Order of the four approaches">First look at AWS AI services, then at foundation models on Bedrock, then at a pre-trained model plus fine-tuning, and train from scratch only as the last option. Predictions on tabular data are the exception: you can go straight to training your own model.</Flashcard>
  <Flashcard term="Textract vs. Rekognition">Use Textract for text, tables, and form fields in scanned documents. Use Rekognition for objects, faces, and inappropriate content in photos and videos.</Flashcard>
  <Flashcard term="SageMaker JumpStart">The model catalog in SageMaker AI, with foundation models and pre-trained models. The model is deployed to your own endpoint, and you can choose the instance. Solution templates can only be opened from the older Studio Classic, so new users cannot use them.</Flashcard>
  <Flashcard term="The reason for every decision must be explained">Choose a linear model or a decision tree. Rule out deep learning and language models first, even if their accuracy is a little higher.</Flashcard>
  <Flashcard term="The final rule for choosing a foundation model">Among the models that pass your thresholds for quality and latency, choose the cheapest one. Test with your own data, and do not look only at leaderboards.</Flashcard>
  <Flashcard term="Intelligent prompt routing">Bedrock automatically chooses between models of the same family, based on how difficult each request is, to lower the cost.</Flashcard>
</Flashcards>

## Algorithms and training code

<Flashcards>
  <Flashcard term="CSV format for the built-in XGBoost">There must be no header row, and the first column must be the label. If the columns are in the wrong order, a model that predicts a number still trains successfully, but the results are wrong.</Flashcard>
  <Flashcard term="Random Cut Forest">Anomaly detection without labels. It gives every record an anomaly score.</Flashcard>
  <Flashcard term="DeepAR">Time series forecasting. It learns from many related series at the same time, such as the sales of more than a thousand products.</Flashcard>
  <Flashcard term="Classification, object detection, semantic segmentation">"Is there a cat?" is classification, "where is the cat?" is object detection, and "what is the outline of the cat?" is semantic segmentation.</Flashcard>
  <Flashcard term="Script mode">You write the training script yourself, and it runs in a framework container that AWS has prepared. If you already have code for PyTorch or a similar framework, this needs the fewest changes.</Flashcard>
  <Flashcard term="SM_MODEL_DIR">The model must be saved to this folder. Only then is it packed and uploaded to S3 when the job ends. Anything that is saved somewhere else disappears.</Flashcard>
  <Flashcard term="Bagging vs. boosting">Bagging trains models at the same time and then averages them, which reduces overfitting. An example is random forest. Boosting trains models one after another, and each one corrects the mistakes of the previous one. An example is XGBoost.</Flashcard>
</Flashcards>

## Training and tuning

<Flashcards>
  <Flashcard term="Overfitting">The training score is good, and the validation score is bad. Use early stopping, regularization, more data, or a simpler model.</Flashcard>
  <Flashcard term="Underfitting">The training score and the validation score are both bad. Use a more complex model, better features, or longer training.</Flashcard>
  <Flashcard term="The loss becomes NaN or keeps growing">The learning rate is too high, or the gradients explode. Lower the learning rate, clip the gradients, and check the data for missing values.</Flashcard>
  <Flashcard term="L1 vs. L2">L1 turns the weights of useless features into 0, which is the same as selecting features. L2 makes all weights smaller, but keeps all features.</Flashcard>
  <Flashcard term="Bayesian, random, Hyperband">Bayesian optimization finds a good answer with the fewest tries. Random search can run a large number of jobs at the same time. Hyperband quickly stops the weak ones, which suits training where every job takes a long time.</Flashcard>
  <Flashcard term="Data parallelism vs. model parallelism">When there is too much data, every GPU holds the complete model and looks at different data. Split the model only when it does not fit into one GPU.</Flashcard>
  <Flashcard term="Managed Spot training">Saves up to about 90%. Use it together with checkpoints. If no Spot capacity becomes available, the job stops. It does not switch to on-demand instances.</Flashcard>
  <Flashcard term="Catastrophic forgetting">After fine-tuning, the model has forgotten what it could do before. Use LoRA and a lower learning rate, and mix in some data from the old tasks.</Flashcard>
</Flashcards>

## Customizing foundation models

<Flashcards>
  <Flashcard term="SFT, DPO, RFT">Supervised fine-tuning needs pairs with ideal answers. DPO needs two answers, with the better one marked. Reinforcement fine-tuning needs a reward function that scores the answers.</Flashcard>
  <Flashcard term="Continued pre-training">Builds a foundation with a large amount of domain text without labels, so that the model becomes familiar with the specialist terms. Afterward, it usually still needs supervised fine-tuning.</Flashcard>
  <Flashcard term="LoRA">Trains only a small set of additional parameters. It saves GPU memory, and the model is less likely to forget its old skills.</Flashcard>
  <Flashcard term="Hybrid search and reranking">Hybrid search compares keywords and meaning at the same time, which suits product codes. Reranking first retrieves a few more passages, then scores them again, and keeps only the most relevant ones.</Flashcard>
  <Flashcard term="RAG for statistical questions">When a question asks for a total, an average, or a maximum, do not use vector search. Turn the question into SQL, and query the database.</Flashcard>
</Flashcards>

## Evaluation

<Flashcards>
  <Flashcard term="Precision vs. recall">If false alarms are expensive, look at precision. If missed cases are expensive, look at recall.</Flashcard>
  <Flashcard term="PR-AUC">When the classes are very imbalanced, it shows the differences between models better than AUC-ROC.</Flashcard>
  <Flashcard term="RMSE vs. MAE">RMSE magnifies extreme mistakes. MAE is easy to explain, and it is also less affected by outliers.</Flashcard>
  <Flashcard term="SHAP">Calculates how much each feature contributed to one prediction, so it can explain why this one applicant was rejected.</Flashcard>
  <Flashcard term="Shadow variant vs. A/B test">A shadow variant receives a copy of the requests, and its answers are not returned. You look at latency and differences. An A/B test shows the new model to some of the users, and you look at business results.</Flashcard>
  <Flashcard term="BLEU, ROUGE, BERTScore">BLEU is for translation and ROUGE is for summaries. Both look at overlapping words. BERTScore compares the meaning. None of the three notices a wrong number.</Flashcard>
  <Flashcard term="Faithfulness vs. correctness">Low faithfulness means that the model makes things up, so change the prompt. High faithfulness with low correctness means that the text given to the model was the problem: improve retrieval if the wrong passages were found, and update the documents only if they are wrong or out of date.</Flashcard>
  <Flashcard term="Bias of judge models">They prefer answers that are long, that come first, or that come from their own family. Before launch, calibrate them with human ratings.</Flashcard>
</Flashcards>

👉 Next: [Domain 2 practice questions](./quiz.md)
