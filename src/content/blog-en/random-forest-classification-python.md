---
source: "klasifikasi-random-forest-untuk-skripsi"
title: "Random Forest Classification for an Undergraduate Thesis: A Python Example"
seoTitle: "Random Forest Classification in Python: A Thesis Example"
description: "Random Forest classification in Python for a thesis: prepare the data, run cross-validation, read the confusion matrix, and evaluate the model properly."
keywords: "random forest classification python, random forest python example, classification for thesis, scikit-learn random forest, confusion matrix python"
excerpt: "A classification example for a thesis: preparing the data, running cross-validation, reading the confusion matrix, and evaluating Random Forest in Python."
coverAlt: "Infographic of three decision trees in a Random Forest voting to decide the class"
ogImageAlt: "Random Forest for thesis classification, with an illustration of trees voting"
image:
  src: "/static/images/blog/klasifikasi-random-forest-untuk-skripsi-en.webp"
  width: 1200
  height: 630
---

Classification is a machine learning method that assigns data to predefined classes. In an undergraduate thesis, you can answer a question such as whether a record belongs to category A or B with classification, as long as you have labeled data. Random Forest can be a good first choice for tabular data because it can model non-linear relationships and gives a measure of how much each feature contributes.

This article walks through a working example of Random Forest classification for a thesis in Python. It uses a dataset that ships with scikit-learn, not your research data. Once you understand what each step means, you can swap in your own dataset.

<h2>How Random Forest works</h2>

Random Forest builds many decision trees. Each tree is trained on a bootstrap sample, which is a random sample drawn with replacement from the training data. When splitting a node, a tree considers only a random subset of the features. For classification, the final result is a majority vote across the trees.

Because each tree sees a slightly different sample and set of features, the other trees can offset the mistakes of any one tree. Random Forest usually does not need feature scaling. You still need preprocessing: check missing values, categories, duplicates, and irrelevant features before you train the model.

<h2>When is this method a good fit for a thesis?</h2>

Choose Random Forest when the labels are clearly defined, the data comes as a table, and the relationship between features and classes may not be linear. The model also helps when you need to know which features contribute most, because it reports feature importance. Feature importance is not evidence of causation, so treat it as a hint, not a cause.

If your research goal requires interpreting coefficients or the direction of an effect, logistic regression may fit better. SVM can serve as a comparison if you want to test a decision boundary with a margin. Evaluate both on the same data split so the comparison is fair.

For time series data where the question is predicting future values, forecasting is the better fit. You can read the [ARIMA forecasting example for a thesis](/en/blog/arima-forecasting-python) after you finish this classification example.

<h2>Preparing the data without leaking test data</h2>

Split the training and test data before you do feature selection, imputation, or class imbalance handling. If you compute those steps from the whole dataset, information from the test data leaks into training and the evaluation scores come out too optimistic. This is called data leakage.

Use a stratified split so the class proportions in the training and test data stay similar. This example uses an 80 percent training and 20 percent test split with a fixed random\_state. The random\_state makes the results reproducible. That proportion is not a fixed rule; on small datasets, cross-validation can give a more stable picture.

<h2>Random Forest classification code example</h2>

First, install scikit-learn in your Python environment.

<pre class="article-code" tabindex="0" role="region" aria-label="Command to install scikit-learn"><code class="language-bash">python -m pip install scikit-learn
</code></pre>

You can run the code below from start to finish. It uses the breast cancer dataset built into scikit-learn because it is already labeled and available once the package is installed. The classes are malignant and benign.

<pre class="article-code" tabindex="0" role="region" aria-label="Python code example for Random Forest classification"><code class="language-python">from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
)
from sklearn.model_selection import (
    StratifiedKFold,
    cross_val_score,
    train_test_split,
)

data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data,
    data.target,
    test_size=0.2,
    stratify=data.target,
    random_state=42,
)

model = RandomForestClassifier(
    n_estimators=200,
    class_weight="balanced",
    random_state=42,
)

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
scores = cross_val_score(
    model, X_train, y_train, cv=cv, scoring="f1_macro"
)
print(
    "CV macro F1:",
    round(scores.mean(), 3),
    "+/-",
    round(scores.std(), 3),
)

model.fit(X_train, y_train)
pred = model.predict(X_test)
print("Accuracy:", round(accuracy_score(y_test, pred), 3))
print("Confusion matrix:")
print(confusion_matrix(y_test, pred))
print(
    classification_report(
        y_test,
        pred,
        target_names=data.target_names,
        digits=3,
    )
)
</code></pre>

Here is the condensed output we got when we ran the code with Python 3.13.18 and scikit-learn 1.10.0:

<pre class="article-code article-output" tabindex="0" role="region" aria-label="Condensed output of the Random Forest classification example"><code>CV macro F1: 0.958 +/- 0.016
Accuracy: 0.947
Confusion matrix:
[[40  2]
 [ 4 68]]
</code></pre>

<h2>How to read the evaluation results</h2>

The macro F1 from cross-validation averages the balance between precision and recall for each class. A value of 0.958 with a standard deviation of 0.016 shows fairly consistent performance across the five folds of the sample training data. The test data is then used once to measure the final accuracy of 0.947.

The confusion matrix shows 40 malignant samples predicted correctly and 2 wrongly predicted as benign. Of the benign samples, 4 were wrongly predicted as malignant, while the other 68 were correct. The full report from the code also shows a precision of 0.909 and recall of 0.952 for the malignant class, and a precision of 0.971 and recall of 0.944 for the benign class.

These numbers apply to the data and the split in the example above. Do not turn them into a general claim about Random Forest performance, or use them as your thesis conclusion without running the analysis on your own research data. The results can change with library versions, data splits, and hyperparameters.

Consider which type of error hurts your research more. High accuracy can hide low recall on a minority class. Report precision, recall, F1, and the confusion matrix so readers can judge the model as a whole. Also compare against a baseline, for example a model that always predicts the majority class, so the model's score has a meaningful point of comparison.

<h2>Writing the methods for chapter 3</h2>

The methods section (chapter 3 in an Indonesian thesis) should explain the data source, label definitions, number of samples per class, features, preprocessing, data split, hyperparameters, and evaluation metrics. State why you chose Random Forest and list the library versions you used. The values n\_estimators=200, class\_weight="balanced", and random\_state=42 are decisions you need to explain, not just copy.

If you choose SVM as a comparison, remember that SVM is distance-based, so numeric features usually need to be standardized. Put the scaling inside a pipeline so it is computed only from the training data in each fold. Report the results of both models under the same validation scheme. Also discuss data limitations, class imbalance, and the risk of bias in the discussion chapter.

<h2>Data analysis and methods mentoring</h2>

Braincore provides data analysis and methods mentoring for research, including help reviewing your evaluation design and running the analysis on your research data. We do not write theses on behalf of students. If you need help reading results, drafting an evaluation design, or running the analysis on your own data, discuss what you need through a Braincore consultation.

<a class="article-cta" href="/en/consultation">Discuss thesis data analysis mentoring</a>
