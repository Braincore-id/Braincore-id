---
source: "k-means-clustering-jumlah-cluster"
title: "K-Means Clustering: How to Choose the Number of Clusters"
seoTitle: "K-Means: How to Choose the Number of Clusters"
description: "How to choose the number of clusters in K-Means with the elbow method, silhouette score, and a random-data baseline, with Python code and its real output."
keywords: "k-means clustering, how to choose number of clusters k-means, elbow method, silhouette score, customer segmentation python"
excerpt: "The elbow method, silhouette score, and a random-data baseline for choosing the number of K-Means clusters, with a customer segmentation example in Python."
coverAlt: "Three groups of points, each connected to its center point"
ogImageAlt: "Three groups of points, each connected to its center point"
---

To choose the number of clusters in K-Means clustering, run the algorithm for several values of k, then compare the inertia (the elbow method) and the silhouette score of each result. Pick the k with the highest silhouette that still makes sense to the people who will use the groups. But first, put every feature on the same scale, because different scales can lead both methods to the wrong number.

This article uses a segmentation example with 300 customers. The data is synthetic, built from three groups we already know, so you can tell whether each method gets the right answer.

## How K-Means clustering works

K-Means splits data into k groups. Each group is represented by its center point, called a centroid. The algorithm assigns each data point to the nearest centroid, recalculates the centers, and repeats those two steps until the positions barely change.

You have to supply the value of k up front. The final result also depends on where the centroids start, and the [scikit-learn clustering guide](https://scikit-learn.org/stable/modules/clustering.html) explains that the process can stop at a local minimum. That is why the calculation is usually repeated from several starting positions. In the code below, `n_init=10` asks for ten runs and keeps the best one.

## Two measures for choosing the number of clusters

Inertia is the sum of squared distances from each data point to the centroid of its group. It almost always gets smaller as k grows, so you cannot simply pick the k with the smallest inertia. The elbow method looks for the point where the decrease starts to level off.

The silhouette score compares two distances for each data point: the average distance to members of its own group (a) and the average distance to the nearest neighboring group (b).

The formula is s = (b - a) / the larger of a and b.

Say a data point has an average distance of 2 from its own group and 5 from the neighboring group. Its score is (5 - 2) / 5 = 0.6. The final score is the average over all data points. It falls between -1 and 1, and [values near zero indicate overlapping groups](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.silhouette_score.html).

## Python code to compare values of k

Install scikit-learn with `python -m pip install scikit-learn`, then run this code. Each customer has two features: the number of transactions per month and the average spend in rupiah (IDR).

```python
import numpy as np
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(42)
segmen = [(2, 150_000), (9, 200_000), (3, 900_000)]
X = np.vstack([
    np.column_stack([rng.normal(f, 1.0, 100), rng.normal(b, 60_000, 100)])
    for f, b in segmen
])
acak = rng.uniform(X.min(axis=0), X.max(axis=0), size=X.shape)


def skala(data):
    return StandardScaler().fit_transform(data)


for nama, data in {
    "belum diskalakan": X,
    "sudah diskalakan": skala(X),
    "data acak": skala(acak),
}.items():
    print(nama)
    for k in range(2, 8):
        km = KMeans(n_clusters=k, n_init=10, random_state=42).fit(data)
        sil = silhouette_score(data, km.labels_)
        print(f"  k={k}  inertia={km.inertia_:.4g}  silhouette={sil:.3f}")
```

In the code, "belum diskalakan" means unscaled, "sudah diskalakan" means scaled, and "data acak" means random data. The table below combines the results, run with Python 3.13.17 and scikit-learn 1.10.0.

| k | Inertia (scaled) | Silhouette (scaled) | Silhouette (unscaled) | Silhouette (random data) |
|---|---|---|---|---|
| 2 | 270.9 | 0.587 | 0.895 | 0.369 |
| 3 | 34.43 | 0.804 | 0.702 | 0.394 |
| 4 | 28.5 | 0.665 | 0.591 | 0.424 |
| 5 | 22.66 | 0.515 | 0.550 | 0.405 |
| 6 | 18.71 | 0.377 | 0.540 | 0.395 |
| 7 | 16.12 | 0.390 | 0.536 | 0.387 |

## Reading the results

### Feature scale decides the answer

On the unscaled data, the highest silhouette lands at k = 2 with a score of 0.895. The score is very high, but the answer is wrong, because this data was generated from three groups. Spending runs into the hundreds of thousands, while the transaction count is in single digits. The distance between data points is effectively determined by spending in rupiah alone, so frequent and infrequent buyers end up in the same group.

After `StandardScaler` puts both features on the same range, the highest silhouette moves to k = 3 with a score of 0.804. Do not compare scores before and after scaling, because the distances are calculated in different spaces. Only compare values of k within the same data.

### Reading the elbow method

From k = 2 to k = 3, inertia drops 87 percent. From k = 3 to k = 4, it drops only 17 percent. The elbow is clearly at 3.

Research data is rarely this clear-cut. In a 2022 paper, Erich Schubert [urged researchers to stop using the elbow method](https://arxiv.org/abs/2212.12189) because its theoretical basis is weak and it easily leads to wrong conclusions. If your supervisor still asks for an elbow chart, show it alongside the silhouette score rather than making it your only justification.

### Using random data as a baseline

K-Means always returns groups, even on data that has none. The last column of the table comes from random points spread uniformly, and its silhouette still reaches 0.424 at k = 4.

Build a baseline like this for your own data, using the same feature ranges. If the score on your real data is only slightly above the score on random data, the groups may not be real. In this example the gap is wide: 0.804 against 0.424.

## Turning clusters into descriptions people can use

A cluster number means nothing to a marketing team. Calculate the average of each group in its original units.

```python
km = KMeans(n_clusters=3, n_init=10, random_state=42).fit(skala(X))
for c in range(3):
    anggota = X[km.labels_ == c]
    f, b = anggota.mean(axis=0)
    print(f"cluster {c}: {len(anggota)} customers, {f:.1f} transactions, IDR {b:,.0f}")
```

```text
cluster 0: 100 customers, 8.9 transactions, IDR 206,149
cluster 1: 100 customers, 3.0 transactions, IDR 894,518
cluster 2: 100 customers, 1.9 transactions, IDR 149,362
```

Now each group tells a story. Cluster 0 buys often and spends little, cluster 1 buys rarely but spends a lot, and cluster 2 buys rarely and spends little. Ask the people who manage customers whether they would treat the three groups differently. If two groups would get the same treatment, a smaller k is enough even if its score is slightly lower.

## When the method and domain knowledge disagree

The iris dataset built into scikit-learn contains [three flower species](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_iris.html), but the silhouette score picks two groups.

```python
from sklearn.datasets import load_iris

iris = load_iris().data
for k in range(2, 5):
    km = KMeans(n_clusters=k, n_init=10, random_state=42).fit(iris)
    print(k, round(silhouette_score(iris, km.labels_), 3))
```

The scores are 0.681 for k = 2, 0.553 for k = 3, and 0.498 for k = 4. Two of the three species are close in size, so by distance they look like one group. If your field gives you a reason to use a particular k, write that reason down and report the scores as they are.

## When K-Means is a poor fit

K-Means relies on the distance to a center point, so elongated or curved groups often get cut apart. Outliers also pull centroids toward them. For categorical data such as gender or city, an average has no meaning, so try methods built for categorical data instead.

If every data point already has a label, you do not need clustering. Use classification instead, for example with [Random Forest for an undergraduate thesis](/en/blog/random-forest-classification-python).

## What to record in your report

- The features used and how they were scaled
- The range of k tested, the value of `n_init`, and `random_state`
- A table of inertia and silhouette for each k
- The silhouette on random data as a baseline
- The average of each group in original units and the reason for choosing k

Braincore's services include clustering on numeric and categorical data. If you want this kind of segmentation to run on your company's data, see [Braincore's machine learning services](/en/machine-learning-services) for model building and deployment options.
