---
source: "cara-membaca-confusion-matrix"
title: "How to Read a 2x2 and 3x3 Confusion Matrix"
seoTitle: "How to Read a Confusion Matrix (2x2 and 3x3 Examples)"
description: "How to read a 2x2 and 3x3 confusion matrix: compute TP, FP, FN, precision, and recall per class, with scikit-learn code and sample report sentences."
keywords: "how to read a confusion matrix, confusion matrix, 3x3 confusion matrix, multiclass confusion matrix, precision and recall, confusion matrix scikit-learn"
excerpt: "Compute TP, FP, FN, precision, and recall from a 2x2 and a 3x3 confusion matrix, with scikit-learn code and sample report sentences."
coverAlt: "A three-by-three matrix with dense lines on the diagonal and sparse lines off the diagonal"
ogImageAlt: "A three-by-three matrix with dense lines on the diagonal and sparse lines off the diagonal"
---

To read a confusion matrix, start at the diagonal. Numbers on the diagonal are correct predictions, and numbers off the diagonal are errors. In scikit-learn output, rows are the actual classes and columns are the predicted classes. The same rule holds for a 2x2 matrix, a 3x3 matrix, or anything larger. The only thing that changes is how you count TP, FP, FN, and TN, because with three or more classes you recompute those four numbers for each class.

Check the direction of the axes before you calculate anything. The [scikit-learn model evaluation guide](https://scikit-learn.org/stable/modules/model_evaluation.html) puts the actual class in the rows, but warns that Wikipedia and other references may use the opposite layout. If the axes are swapped, your precision and recall values are swapped too.

## Reading a 2x2 matrix

Say a model screens 200 customer messages. Of those, 40 really are complaints and 160 are not. These numbers are made up so you can check them by hand.

| | Predicted not a complaint | Predicted complaint |
|---|---|---|
| Actually not a complaint | 140 (TN) | 20 (FP) |
| Actually a complaint | 10 (FN) | 30 (TP) |

The class you want to find is called the positive class, here "complaint". True positives (TP) are the 30 complaints the model caught. False negatives (FN) are the 10 complaints that slipped through. False positives (FP) are the 20 ordinary messages wrongly flagged, and true negatives (TN) are the 140 ordinary messages correctly let through.

From those four numbers you can compute these metrics.

- Accuracy = (TP + TN) / all data = 170 / 200 = 0.850
- Precision = TP / (TP + FP) = 30 / 50 = 0.600
- Recall = TP / (TP + FN) = 30 / 40 = 0.750
- F1 = 2 x precision x recall / (precision + recall) = 0.667

A precision of 0.600 means that out of every 10 messages flagged as complaints, 6 really are complaints. A recall of 0.750 means that out of every 4 complaints that come in, 3 are caught.

An accuracy of 0.850 sounds high until you compare it with a model that always answers "not a complaint". That lazy model is right on 160 of 200 messages, so its accuracy is 0.800 without finding a single complaint. The gap is only 0.050. So report accuracy next to a majority-class baseline, especially when the classes are imbalanced.

## Label order, a common cause of misreading

If you do not specify the label order, scikit-learn [sorts the labels itself](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html). For text labels the order is alphabetical. The labels "bukan" (not a complaint) and "keluhan" (complaint) happen to give negative first, then positive. The labels "ada" (present) and "tidak ada" (absent) give the reverse, so the top-left cell holds TP, while many tutorials call that cell TN.

Pass the `labels` parameter explicitly so the order does not depend on spelling.

```python
from sklearn.metrics import classification_report, confusion_matrix

aktual = ["keluhan"] * 40 + ["bukan"] * 160
prediksi = (
    ["keluhan"] * 30 + ["bukan"] * 10
    + ["keluhan"] * 20 + ["bukan"] * 140
)
label = ["bukan", "keluhan"]

cm = confusion_matrix(aktual, prediksi, labels=label)
tn, fp, fn, tp = cm.ravel()
print(cm)
print("TN", tn, "FP", fp, "FN", fn, "TP", tp)
print(classification_report(aktual, prediksi, labels=label, digits=3))
```

This code prints the matrix `[[140 20] [10 30]]` and the same values as the hand calculation above. `ravel()` unrolls the matrix row by row, so the order `tn, fp, fn, tp` is only correct when the negative class comes first in `labels`.

## Reading a 3x3 matrix

For a three-class example, we use the wine dataset that ships with scikit-learn. It has [178 samples in three classes](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_wine.html), with 59, 71, and 48 samples respectively. The model is K-Nearest Neighbors, deliberately run without feature scaling so it makes enough errors to be worth reading.

```python
from sklearn.datasets import load_wine
from sklearn.metrics import classification_report, confusion_matrix
from sklearn.model_selection import StratifiedKFold, cross_val_predict
from sklearn.neighbors import KNeighborsClassifier

X, y = load_wine(return_X_y=True)
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
pred = cross_val_predict(KNeighborsClassifier(n_neighbors=5), X, y, cv=cv)

cm = confusion_matrix(y, pred)
print(cm)
for k in range(3):
    tp = cm[k, k]
    fp = cm[:, k].sum() - tp
    fn = cm[k, :].sum() - tp
    tn = cm.sum() - tp - fp - fn
    print(k, "TP", tp, "FP", fp, "FN", fn, "TN", tn)
print(classification_report(y, pred, digits=3))
```

The result, run with Python 3.13.17 and scikit-learn 1.10.0:

| | Predicted 0 | Predicted 1 | Predicted 2 | Total |
|---|---|---|---|---|
| Actual 0 | 55 | 0 | 4 | 59 |
| Actual 1 | 6 | 48 | 17 | 71 |
| Actual 2 | 6 | 24 | 18 | 48 |

### Computing TP, FP, FN, and TN per class

Pick one class, treat it as positive, and lump the other two classes together as negative. For class 2, the steps look like this.

1. TP is the diagonal cell for class 2, which is 18.
2. FN is the rest of the class 2 row, which is 6 + 24 = 30.
3. FP is the rest of the class 2 column, which is 4 + 17 = 21.
4. TN is every cell outside both the class 2 row and the class 2 column, which is 55 + 0 + 6 + 48 = 109.

Precision for class 2 is 18 / 39 = 0.462 and its recall is 18 / 48 = 0.375. Repeat the same steps for the other classes.

| Class | TP | FP | FN | TN | Precision | Recall | F1 |
|---|---|---|---|---|---|---|---|
| 0 | 55 | 12 | 4 | 107 | 0.821 | 0.932 | 0.873 |
| 1 | 48 | 24 | 23 | 83 | 0.667 | 0.676 | 0.671 |
| 2 | 18 | 21 | 30 | 109 | 0.462 | 0.375 | 0.414 |

Overall accuracy is the diagonal sum divided by all the data, 121 / 178 = 0.680. That single number hides the fact that class 2 is wrong more often than it is right.

### Finding the class pairs that get mixed up

The off-diagonal cells show where the errors go. Of the 48 class 2 samples, 24 were predicted as class 1. Another 17 samples went the other way. So this model's problem is concentrated on the boundary between classes 1 and 2, while class 0 is relatively safe.

A finding like this points to a fix. KNN works with distances, and the wine features have very different numeric ranges. After we added `StandardScaler` inside the pipeline with the same data split, the matrix changed to `[[59 0 0] [2 66 3] [0 0 48]]` and accuracy rose to 0.972. The class 2 samples predicted as class 1 disappeared.

## Choosing a macro or weighted average

The scikit-learn report shows two averages. The macro average gives every class the same weight, while the weighted average follows the number of samples per class. In the unscaled wine example, macro F1 is 0.653 and weighted F1 is 0.669.

Use macro F1 when small classes matter as much as large ones. The weighted average fits when you want a summary that reflects the same data distribution. You do not need to report the micro average separately in a case like this, because [its value is identical to accuracy](https://scikit-learn.org/stable/modules/model_evaluation.html) when all labels are included.

## Deciding which error costs more

You can rarely raise precision and recall together without improving the data or the model. First decide what each error leads to. In the complaint filter, an FN means an angry customer goes unanswered, while an FP means staff read a message they did not need to.

Put an estimated cost on each, for example IDR 50,000 for a missed complaint and IDR 2,000 for a message read unnecessarily. With 10 FN and 20 FP, the cost is 10 x IDR 50,000 + 20 x IDR 2,000 = IDR 540,000. Another model with 4 FN and 80 FP costs only IDR 360,000, even though its accuracy drops to 0.580. The rupiah figures here are examples. For a real project, ask the team that handles complaints to fill them in.

## Sample sentences for your results chapter

You can adapt the template below for an undergraduate thesis or a project report.

> The model achieved an accuracy of [value], compared with [value] when all data is predicted as the majority class. The lowest recall was for the [name] class, at [value]. Of the [count] samples in that class, [count] were predicted as the [name] class. This error is likely related to [reason checked against the data].

Include the matrix as counts, not only percentages, so your examiners can recompute it. A complete example from training to evaluation is in the article on [Random Forest classification for your thesis](/en/blog/random-forest-classification-python). If your data is text, continue with the [sentiment analysis example in Python](/en/blog/sentiment-analysis-python).

If your evaluation results are hard to explain, bring the matrix and examples of the misclassified data to a [Braincore consultation](/en/consultation). You can choose chat or a video call.
