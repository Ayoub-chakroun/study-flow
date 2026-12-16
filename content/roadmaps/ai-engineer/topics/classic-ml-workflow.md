---
id: classic-ml-workflow
title: Classic machine learning, splits, baselines and not fooling yourself
lang: en
minutes: 35
tags: [ai, machine-learning, evaluation, scikit-learn]
prereqs: [ml-math-essentials, precision-recall]
---

## Learn

Most models are easy to train and easy to judge wrongly. A score on the data a model has already seen proves almost nothing. This lesson is about the habits that make your numbers honest: splits, baselines, overfitting checks, the right metric and no leaks.

A table of data has **features**, the columns you give the model, and a **label**, the column it must predict. Each row is one example, like one student with hours studied and passed or failed.

### Three splits, three jobs

You cut the rows into three groups before you train anything. The **training set** is what the model learns from. The **validation set** is what you use to compare models and settings.

The **test set** is opened once, at the very end, to report the final score. If you look at it while choosing, you start tuning to it. Then its score is no longer a fair guess of how the model does on new data.

```mermaid
flowchart LR
  D["all rows, shuffled"] --> T["train 60%: fit models"]
  D --> V["validation 20%: pick the best"]
  D --> X["test 20%: report once"]
  T --> V
  V --> X
```

<p class="caption">Each split has one job. The test set waits until every choice is made.</p>

With little data, use **cross-validation** instead of one validation set. You cut the training rows into 5 parts, train 5 times, and validate on a different part each time. The average of the 5 scores is steadier than one score.

### Always start with a baseline

A **baseline** is the dumbest reasonable model, like "always predict the most common label". Your real model must beat it clearly, or it has learned nothing useful.

This matters most when one label is rare. If 99% of payments are honest, "always honest" scores 99% accuracy and catches zero fraud. That is why accuracy alone can be useless.

<details><summary>Check yourself: a fraud model scores 99.1% accuracy where 99% of payments are honest. Is it good?</summary>

You can't tell from accuracy. It beats "always honest" by only 0.1 points. Look at recall on the fraud class: how many real frauds does it catch?

</details>

### Overfitting: learning the noise

A model **overfits** when it learns quirks of the training rows that do not hold for new rows. The sign is a big gap: a high training score and a lower validation score.

A model **underfits** when it is too simple to capture the pattern. Then both scores are low. You look for the setting where the validation score is highest.

### Worked example: overfitting with nearest neighbours

Task: predict whether a student passes from hours studied. Use 200 made-up students, a baseline and a k-nearest-neighbours model. The k-nearest-neighbours model labels a student by a vote of the k students with the closest hours.

Step 1, make the data and split it 120 / 40 / 40.

```python
import random

random.seed(7)

def make_point():
    hours = random.uniform(0, 10)
    noise = random.gauss(0, 1.5)
    passed = 1 if hours + noise > 5 else 0
    return hours, passed

data = [make_point() for _ in range(200)]
random.shuffle(data)
train, val, test = data[:120], data[120:160], data[160:]
```

The noise means some students who studied a lot still fail. No model can be right every time.

Step 2, the model and the score.

```python
def knn_predict(train, x, k):
    near = sorted(train, key=lambda p: abs(p[0] - x))[:k]
    votes = sum(label for _, label in near)
    return 1 if votes * 2 > k else 0

def accuracy(train, rows, k):
    hits = sum(knn_predict(train, x, k) == y for x, y in rows)
    return hits / len(rows)
```

Step 3, the baseline, then four values of k. Each line shows k, training accuracy and validation accuracy.

```python
majority = round(sum(y for _, y in train) / len(train))
base = sum(y == majority for _, y in val) / len(val)
print("baseline", round(base, 2))
for k in (1, 5, 15, 51):
    print(k, round(accuracy(train, train, k), 2), round(accuracy(train, val, k), 2))
```

Output:

```
baseline 0.57
1 1.0 0.8
5 0.89 0.85
15 0.87 0.88
51 0.83 0.85
```

Step 4, read the numbers. With k = 1, each training student is its own nearest neighbour, so training accuracy is a perfect 1.0. Validation is only 0.8, so the model memorised noise.

With k = 51 the votes cover half the data, so both scores drop. k = 15 has the best validation score, so you pick it.

```mermaid
xychart-beta
  title "Training and validation accuracy by k"
  x-axis ["k=1", "k=5", "k=15", "k=51"]
  y-axis "Accuracy" 0.7 --> 1
  line [1.0, 0.89, 0.87, 0.83]
  line [0.8, 0.85, 0.88, 0.85]
```

<p class="caption">The top line is training, the lower line is validation. The gap at k=1 is overfitting.</p>

Step 5, check the result once on the test set.

```python
print("test", round(accuracy(train, test, 15), 2))
```

Output:

```
test 0.97
```

The test score is higher than validation. With only 40 rows, one student moves the score by 2.5 points, so small sets are noisy. Report the number with its size, and never go back to change k after seeing it.

### Linear models, trees and boosting

Three model families solve most table problems. A **linear model** gives each feature a weight and adds them up. It is fast, easy to explain and a strong second baseline.

A **decision tree** asks yes or no questions, like "hours > 4.5?", until it reaches a label. A deep tree overfits like k = 1 did. Limit its depth.

**Gradient boosting** builds hundreds of small trees, each fixing the errors of the ones before it. Libraries like XGBoost and LightGBM are often the best choice for tables. In scikit-learn, all three share the same `fit` and `predict` methods, so swapping them takes one line.

### Pick the metric that matches the cost

Accuracy counts every mistake the same. Often one mistake costs much more than the other. **Precision** asks how many flagged cases were real, and **recall** asks how many real cases were flagged.

Say a model flags 40 payments, 30 of them real fraud, and misses 20 other frauds.

Precision is 30 / 40 = 0.75. Recall is 30 / 50 = 0.6. F1 is their harmonic mean, useful when both matter.

- Missing a disease is worse than a false alarm: favour recall.
- Blocking a real customer's card annoys them: favour precision.
- No clear winner: look at F1 and the whole precision-recall curve.

### Data leakage

**Data leakage** is when a feature carries the answer in a way that won't exist at prediction time. The model scores great in testing and fails in real use.

Classic leaks:

- A "refund issued" column in a fraud dataset. Refunds come after fraud is found, so the model reads the answer.
- Scaling or filling missing values with statistics from all rows before the split. The test rows leaked into training.
- Rows from the same patient or the same day in both train and test. Split by patient or by time instead.

<details><summary>Check yourself: a churn model scores 0.99. One feature is "days since last login". What do you check?</summary>

Check when that feature was measured. If it was taken after the customer left, it grows huge for every churner and gives away the label.

</details>

To find a leak, look at the feature importances. If one feature is far stronger than the rest, ask how its value would be known at prediction time.

### Common mistakes

- Tuning on the test set, then reporting the test score as if it were fresh.
- Reporting accuracy on rare-class problems without a baseline.
- Shuffling time series. Train on the past and test on the future.
- Fitting a scaler on all data before splitting. Fit it on training rows only, or use a scikit-learn Pipeline.
- Trusting one run on a tiny set. Use cross-validation and report the spread.

In one sentence: split first, beat a baseline, watch the gap between training and validation, and hunt for leaks before you trust a number.

## Key points

- Train to learn, validation to choose, test to report once
- A baseline tells you whether the model learned anything
- High training and low validation scores mean overfitting
- Linear models, trees and gradient boosting cover most table problems
- Choose precision or recall by which mistake costs more
- Data leakage gives great test scores that vanish in real use

## Explain it back

Explain why the k = 1 model scored 1.0 on training data and 0.8 on validation data, and why you choose k with the validation set and not the test set.

## Cards

Q: What is the validation set for?
A: Comparing models and settings. The test set is kept for one final score.

Q: What is a baseline model?
A: The simplest reasonable predictor, like always guessing the most common label. Your model must beat it.

Q: What is the sign of overfitting?
A: A high training score with a clearly lower validation score.

Q: What is data leakage?
A: A feature or step that gives the model the answer in a way that won't exist when it predicts for real.

Q: When do you favour recall over precision?
A: When missing a real case costs more than a false alarm, like screening for a disease.

Q: Why use cross-validation?
A: With little data, one validation split is noisy. Averaging over several folds gives a steadier score.

## Quiz

### 95% of emails in your data are not spam. Your model has 95% accuracy. What do you know?
- [ ] It is a good spam filter
- [x] It may simply predict "not spam" every time
- [ ] It has perfect recall on spam
> "Always not spam" also scores 95%. Check recall and precision on the spam class.

### Training accuracy is 0.62 and validation accuracy is 0.60. What is the most likely problem?
- [ ] Overfitting
- [x] Underfitting, the model is too simple or the features are weak
- [ ] Data leakage
> Both scores are low and close together. A stronger model or better features should help.

### You predict next month's sales. How should you split the data?
- [ ] Shuffle all rows, then split 60 / 20 / 20
- [x] Train on older months and validate and test on later months
- [ ] Use the same months for training and testing
> Shuffling lets the model see the future. A split by time matches how it will be used.

## Practice

1. In the worked example, add k = 3 and k = 31 and print their scores. Which k would you pick now?
   <details><summary>Solution</summary>Add 3 and 31 to the tuple. k = 3 gives 0.92 and 0.85, and k = 31 gives 0.87 and 0.9. Pick k = 31, the best validation score. Do not look at the test score while choosing.</details>
2. A model flags 100 transactions. 20 are fraud. There were 25 frauds in total. Compute precision, recall and F1.
   <details><summary>Solution</summary>Precision = 20 / 100 = 0.2. Recall = 20 / 25 = 0.8. F1 = 2 × 0.2 × 0.8 / (0.2 + 0.8) = 0.32.</details>
3. With scikit-learn, train a logistic regression, a decision tree and a `HistGradientBoostingClassifier` on a public table dataset. Report a dummy baseline and all three with 5-fold cross-validation.
   <details><summary>Solution</summary>Use `DummyClassifier(strategy="most_frequent")` as the baseline. Wrap each model in a `Pipeline` with any scaling step, then call `cross_val_score(model, X_train, y_train, cv=5)`. Report the mean and standard deviation of each. Score only the winner on the test set, once.</details>
