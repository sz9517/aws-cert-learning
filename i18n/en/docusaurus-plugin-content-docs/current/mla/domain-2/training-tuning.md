---
sidebar_position: 3
title: Training, tuning, and reducing training time
---

# Training, tuning, and reducing training time: read the curves first, then decide what to change

> This article covers skills 2.2.3, 2.2.4, 2.2.5, 2.2.7, and 2.3.5: what the few numbers that you adjust for training mean, how to **read the loss curves to find the problem**, how to deal with **overfitting** and **catastrophic forgetting**, how to let **SageMaker AI tune automatically**, and how to reduce training time and cost.

<Vocab title="📌 Terms you will meet in this article (clear even if this is all new)">

- **Loss**: How far the answers of the model are from the correct answers. The smaller, the better.
- **Convergence**: The loss keeps going down and finally becomes stable.
- **Epoch**: Going through the complete training data once.
- **Batch size**: How many records the model looks at before it is updated once.
- **Step**: One update of the model is one step.
- **Learning rate**: How much is corrected in each step.
- **Overfitting**: The model has memorized the training data and fails when it sees new data.
- **Underfitting**: The model has not even learned the training data well.
- **Regularization**: Taking points away from a model that is too complex, which forces it to learn something simpler.

</Vocab>

## Why do you need it? Look at a model that was changed for three days

Tina's model does not score well. She raises the number of epochs from 10 to 50, and the result gets worse. She switches to a larger instance, and all she gets is the worse result, only faster. In the end, she has changed every setting once, and she can no longer tell which change had an effect.

She skipped one thing: **first look at the curves, find out which kind of problem it is, and then decide what to change**. Overfitting and underfitting both look like "a bad score", but their solutions are exactly the opposite.

<Analogy title="🎯 Analogy: walking down a mountain in the dark">

- **Loss = your current height**: the goal is to get to the lowest point.
- **Learning rate = the size of your steps**: if they are too small, you are still not there at sunrise. If they are too large, you step right across the valley and land at a higher point on the other side.
- **Batch size = how many people you ask for directions**: if you ask only one person, the direction keeps changing. If you ask a hundred people, it is more accurate, but you wait longer before every step.
- **Number of epochs = how many times you walk the route**: if you walk it too many times, you memorize every stone on this mountain, and on another mountain you are lost.

</Analogy>

## Core 1: how to calculate epochs, steps, and batch size

Steps per epoch = number of records ÷ batch size. If it does not divide evenly, round up.

> 10,000 records with a batch size of 32: 10,000 ÷ 32 = 312.5, so one epoch has **313 steps**. Training for 10 epochs takes **3,130 steps**.

| Setting | What happens when it goes up | What happens when it goes down |
| --- | --- | --- |
| **Learning rate** | Learns fast, but it may swing back and forth or diverge | Stable, but very slow, and it may stop at a place that is not good enough |
| **Batch size** | The direction is stable and the GPU is fully used, but it needs more memory | Saves memory, but the direction is less steady |
| **Number of epochs** | Learns more thoroughly, but too many lead to overfitting | It may not have finished learning |

When you see "GPU out of memory", **first reduce the batch size**. Training on several GPUs at the same time is the same as using a larger batch, so you usually have to raise the learning rate as well.

## Core 2: read the curves to find the problem

Look at the **training loss** and the **validation loss** together:

| What you see | What the problem is | What to do |
| --- | --- | --- |
| Both are high and do not come down | **Underfitting** | Use a more complex model, add more useful features, train longer, use less regularization |
| The training loss keeps falling, and the validation loss first falls and then rises | **Overfitting** | Early stopping, regularization, more data, a simpler model |
| The loss jumps up and down strongly | The learning rate is too high, or the batch is too small | Lower the learning rate, use a larger batch |
| The loss becomes infinite or `NaN` | Exploding gradients, or missing values in the data | Lower the learning rate, clip the gradients (gradient clipping), check the data and the scaling |
| The loss hardly moves | The learning rate is too low, or the gradients vanish | Raise the learning rate, change the activation function, add normalization layers |
| Excellent scores in both training and validation, very bad results in production | **Data leakage** or drift | Check the features and how the data was split, see [Domain 1](../domain-1/feature-engineering.md) |

**Common ways to deal with overfitting:**

- **Early stopping**: Stops when the validation loss has not improved for several epochs in a row, and keeps the best version.
- **L1 regularization**: Turns the weights of unimportant features into 0, so it also selects features along the way.
- **L2 regularization**: Makes all weights smaller, but does not turn them into 0.
- **Dropout**: Switches off some of the neurons at random during training, so that the model does not rely on only a few clues.
- **XGBoost**: Lower `max_depth`, raise `min_child_weight`, or set `subsample` below 1.
- **More data or data augmentation**: This works best, but it usually takes the most time.

:::info[🔑 How to remember L1 and L2]
When a question says "there are many features, and the team wants to know which ones are useless", choose **L1**. When a question says "keep all features, but do not let any single one have too much influence", choose **L2**.
:::

## Core 3: catastrophic forgetting, a problem specific to fine-tuning

After a language model has been fine-tuned on legal documents, it is very good at writing contracts, but it has forgotten how to answer ordinary questions. This is called **catastrophic forgetting**: learning something new has overwritten the old skills.

What to do about it:

1. **Train only a small part of the parameters**: With **LoRA**, for example, the original weights stay as they are, and a small set of trainable parameters is added.
2. **Lower the learning rate and reduce the number of epochs**: The smaller the changes, the less is forgotten.
3. **Mix in some data from the original tasks**, and train on both together.
4. **Test the old skills in the evaluation as well**, and do not look only at the score for the new task.

## Core 4: let SageMaker AI tune automatically

**Automatic model tuning (AMT)** starts many training jobs for you, each with different hyperparameters, and finally tells you which combination is the best. You give it three things: **the hyperparameters to tune and their ranges**, **the metric to maximize or minimize**, and **how many jobs to run at most, and how many at the same time**.

| Strategy | How it searches | When to use it |
| --- | --- | --- |
| **Bayesian optimization** | Uses earlier results to decide what to try next | The number of jobs is limited, and you want to find a good answer with the fewest tries. The default choice |
| **Random search** | Every combination is random and independent of the others | You want to run a large number of jobs **at the same time**, as fast as possible |
| **Hyperband** | Runs many combinations at the same time, quickly stops the weak ones, and leaves the resources to the good ones | Large training jobs that each take a long time |
| **Grid search** | Tries every combination | There are only a few combinations, or the search must be fully reproducible |

A few practical points that exams test as well:

- **Bayesian optimization is not suited to running too many jobs at the same time**: It has to see earlier results to learn anything. With 50 jobs at once, it is about the same as random search.
- **Use a logarithmic scale for parameters that span several orders of magnitude, such as the learning rate**: Only then are the values between 0.0001 and 0.1 tried evenly.
- **The fewer parameters you tune, the better**: You can tune up to 30 at the same time, but when you pick the two to five most important ones, you find the answer faster.
- **Set early stopping to `Auto`**: After each epoch, jobs that are worse than the median of the earlier jobs are stopped. Hyperband has its own mechanism, so this setting must be `Off`.
- **Warm start**: Uses earlier tuning results as the starting point. If the data and the algorithm are the same, use `IDENTICAL_DATA_AND_ALGORITHM`. If the data or the version of the algorithm has changed, use `TRANSFER_LEARNING`. In an API or CLI call, the values are written `IdenticalDataAndAlgorithm` and `TransferLearning`.

When you use your own script, AMT picks the score out of the log with a **regular expression**, so the script must print the validation score. As the objective metric, choose the score on the **validation set**. If you choose the score on the training set, you encourage overfitting.

## Core 5: reduce training time and cost

Exam questions often mix these two up, so tell them apart first:

| Approach | Saves time | Saves money | Key point |
| --- | --- | --- | --- |
| **Early stopping** | ✅ | ✅ | When there is no more improvement, do not keep running |
| **Data parallelism** | ✅ | Not always | Every GPU holds the complete model and looks at different data. Use it when **there is too much data** |
| **Model parallelism** | Makes training possible at all | ❌ | Splits the model across several GPUs. Use it when **the model does not fit into one GPU** |
| **Fast file mode or FSx for Lustre** | ✅ | ✅ | Works best when the GPU is waiting for data |
| **Managed warm pools** | ✅ Saves the startup time | ❌ You pay while the pool is kept | Repeated experiments that start similar jobs one after another |
| **Managed Spot training** | ❌ May take longer | ✅ Saves up to about 90% | The job can be interrupted; use it together with checkpoints |
| **SageMaker HyperPod** | ✅ | Depends on usage | Large models that train for weeks on dozens to thousands of accelerators; when hardware fails, it is replaced automatically and training continues |

**Three key points about managed Spot training:**

- Turn on `EnableManagedSpotTraining`, and set `MaxWaitTimeInSeconds`. It must not be shorter than the maximum training time.
- Always set up **checkpoints**: the script regularly saves its progress to a local checkpoint folder, and SageMaker AI syncs it to S3. After an interruption, training continues from there.
- **It does not switch to on-demand instances automatically**. If no Spot capacity becomes available, the job stops when the waiting time is over. Do not rely on it alone for work with a fixed deadline.

:::note[📌 SageMaker Debugger and Profiler in older material]
**Debugger** automatically checks for problems such as vanishing gradients and overfitting during training. It has been closed to new customers since an announcement on June 30, 2026. **Profiler** will be shut down on June 30, 2027. This is what to do now: record the training metrics in **MLflow**, and use the curves to judge convergence problems. For GPU utilization, look at **CloudWatch**. To find out which part of your code is slow, use the profilers that come with PyTorch or TensorFlow, together with TensorBoard.
:::

## Hands-on: see for yourself what happens when the learning rate is too high

<Scenario title="Real scenario: the loss turns into an astronomical number">

In the middle of a colleague's training run, the loss suddenly becomes `7.9e+18`. You want to show that the data is not broken. The problem is the learning rate.

</Scenario>

### 🛠️ Follow along once

This exercise uses only built-in Python features. It does not use any AWS resources.

```python
import random
random.seed(1)
xs = [i / 10 for i in range(20)]                             # 0.0 to 1.9
data = [(x, 3 * x + 2 + random.gauss(0, 0.1)) for x in xs]   # the pattern to learn: y = 3x + 2

def loss(w, b):
    return sum((w * x + b - y) ** 2 for x, y in data) / len(data)

for lr in (0.001, 0.1, 0.9):                                 # too small, just right, too large
    w = b = 0.0
    seen = []
    for epoch in range(1, 201):
        gw = sum(2 * (w * x + b - y) * x for x, y in data) / len(data)
        gb = sum(2 * (w * x + b - y) for x, y in data) / len(data)
        w, b = w - lr * gw, b - lr * gb
        if epoch in (1, 20, 200):
            seen.append(f'{loss(w, b):.2g}')
    print(f'learning rate {lr:<5}  loss after 1, 20, 200 epochs: ' + ', '.join(seen))
```

**Expected result:**

```
learning rate 0.001  loss after 1, 20, 200 epochs: 26, 22, 5.1
learning rate 0.1    loss after 1, 20, 200 epochs: 9.1, 0.02, 0.0091
learning rate 0.9    loss after 1, 20, 200 epochs: 2e+02, 7.9e+18, 1.5e+176
```

- **0.001**: The direction is right, but after 200 epochs it is still not there.
- **0.1**: It has converged after 20 epochs.
- **0.9**: Every step goes too far, and the loss keeps growing. This is called **divergence**.

Change `0.9` to `0.3` and try again. See whether it converges or diverges.

:::warning[🚑 Common pitfalls]
- **Adding epochs whenever the score is bad**: if the model already overfits, this only makes it worse. The fix: first look at how the validation loss develops.
- **Changing many settings at once**: you do not know which one had an effect. The fix: change one thing at a time, and record every experiment with MLflow.
- **Using Spot without checkpoints**: after every interruption, you have to start from the beginning. The fix: save regularly, and confirm that the checkpoint is read after a restart.
- **Switching to several instances just to be faster**: the GPUs may really be waiting for data, or the communication between the machines uses up the time you saved. The fix: first look at GPU utilization.
:::

:::tip[💡 Exam focus: which words point to which answer]
- "The training accuracy is 99%, and the validation accuracy is 75%" → overfitting: early stopping, regularization, more data.
- "The accuracy is low on both sets" → underfitting: a more complex model, better features.
- "The loss becomes NaN" → lower the learning rate, clip the gradients, check the data.
- "Features that do not help must be removed automatically" → L1 regularization.
- "Every training job takes several hours, and weak combinations should be dropped as early as possible" → Hyperband.
- "The model is too large to fit into a single GPU" → model parallelism.
- "The job can be interrupted, there is no deadline, and the cost must be as low as possible" → managed Spot training with checkpoints.
- "After fine-tuning, the model has become worse at things it could do before" → catastrophic forgetting: LoRA, a lower learning rate, mixing in old data.
:::

## One-minute summary

- **Look at the curves first**: if both are high, it is underfitting. If they move apart, it is overfitting. If the loss jumps or explodes, lower the learning rate first.
- **AMT**: choose Bayesian for the fewest tries, random to run many jobs at the same time, and Hyperband when every job takes a long time.
- **Speed**: use data parallelism for a lot of data and model parallelism for a large model. If the GPU is idle, fix the reading speed first.
- **Saving money**: use Spot with checkpoints, but it does not guarantee more speed, and it does not switch to on-demand instances.

<Refs>

- [Best practices for hyperparameter tuning](https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-considerations.html)
- [Stopping weak training jobs automatically](https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-early-stopping.html)
- [Managed Spot training](https://docs.aws.amazon.com/sagemaker/latest/dg/model-managed-spot-training.html)
- [Distributed training](https://docs.aws.amazon.com/sagemaker/latest/dg/distributed-training.html)
- [Managed warm pools](https://docs.aws.amazon.com/sagemaker/latest/dg/train-warm-pools.html)

</Refs>

## Next step

👉 [Customizing foundation models: prompts, RAG, and fine-tuning](./fm-customization.md)
