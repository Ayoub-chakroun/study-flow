---
id: classification-clustering
title: k-means, k-NN and DBSCAN
lang: en
minutes: 25
tags: [clustering, classification, kmeans, knn, dbscan, distance]
prereqs: [data-exploration-pandas]
---

## Learn

### Two families

- **Clustering** (unsupervised): the classes are not known. We build groups of similar individuals, then interpret them. Examples: k-means, DBSCAN.
- **Supervised classification:** the classes are known for the training data. We learn a rule to classify new individuals. Example: k-NN.

Uses in BI: customer segmentation, exploratory analysis, fraud detection, product recommendation, prediction.

### Distances

For X = (x1, ..., xp) and Y = (y1, ..., yp):

- **Euclidean:** the square root of the sum of (xj - yj)^2. The most common, best with normalised data.
- **Manhattan (L1):** the sum of |xj - yj|. Less sensitive to outliers.
- **Minkowski:** (sum of |xj - yj|^r)^(1/r). With r = 1 it is Manhattan, with r = 2 it is Euclidean.
- **Cosine:** 1 minus (X · Y) / (‖X‖ ‖Y‖). Used for text and high dimensions.

Scale variables first. A variable measured in thousands would otherwise dominate one measured in units.

### k-means

Partition the data in K clusters, each represented by a **centroid** (the mean of its points).

1. Choose K initial centroids at random.
2. **Assign** every point to the nearest centroid.
3. **Update** each centroid as the mean of its points.
4. Repeat 2 and 3 until nothing changes.

k-means is **non-deterministic**: different starts can give different partitions. K must be chosen in advance.

**Worked example (course).** Points A(1, 1), B(1, 3), C(4, 3), D(5, 4), K = 2, with initial centroids C1 = A and C2 = C.

| Point | d to C1 | d to C2 | Cluster |
| --- | --- | --- | --- |
| A | 0 | √13 ≈ 3.61 | 1 |
| B | 2 | 3 | 1 |
| C | √13 ≈ 3.61 | 0 | 2 |
| D | 5 | √2 ≈ 1.41 | 2 |

New centroids: C1 = ((1 + 1) / 2, (1 + 3) / 2) = (1, 2). C2 = ((4 + 5) / 2, (3 + 4) / 2) = (4.5, 3.5). Another round gives the same clusters ({A, B} and {C, D}), so the algorithm has converged.

<visual name="kmeans-steps"></visual>

### k-NN

To classify a new point, find its **k nearest neighbours** in the training set and take the **majority class**.

**Worked example (course).** P1(2, 2) is class A, P2(4, 4) is class A, P3(6, 6) is class B. Classify Q(5, 5) with k = 3. The distances are d(Q, P1) = √18 ≈ 4.24, d(Q, P2) = √2 and d(Q, P3) = √2. The three neighbours are P2, P3, P1, with two of class A and one of class B, so Q is **class A**.

- A small k is sensitive to noise. A large k smooths the boundaries too much.
- Pros: simple, no real training phase, works for classification and regression.
- Cons: slow on big data, sensitive to noise, k and scaling are delicate choices.

### DBSCAN

A **density-based** clustering. It needs no K. Two parameters: **eps** (neighbourhood radius) and **MinPts** (minimum number of points in a neighbourhood).

- **Core point:** has at least MinPts points in its eps-neighbourhood.
- **Border point:** not core, but in the neighbourhood of a core point.
- **Noise:** neither. Isolated points.

Steps: find the core points, create clusters from them, extend the clusters through density-connected points, and mark what is left as noise. DBSCAN finds clusters of any shape and detects outliers.

### Choosing

| Method | Needs K? | Supervised? | Finds noise? | Shape |
| --- | --- | --- | --- | --- |
| k-means | Yes | No | No | Round clusters |
| DBSCAN | No (eps, MinPts) | No | Yes | Any shape |
| k-NN | No (k neighbours) | Yes | No | Any boundary |

## Learn (beginner)

### Sorting kids at a party

k-means: you ask kids to form 2 groups by standing near the one who is the "centre" of each group. Each kid joins the closest centre. Then the centre moves to the middle of their group. Repeat until nobody changes group.

### k-NN: ask your neighbours

You move to a new street and wonder if it is noisy. You ask the 3 closest neighbours. If 2 say "yes, noisy", you decide it is noisy. That is k-NN with k = 3: majority vote of the closest ones.

### DBSCAN: crowds

A crowd is a place where many people stand close together. People alone far away are not in any crowd. DBSCAN finds crowds of any shape, and it knows who is alone (noise).

### Which one when?

If you already have labelled examples, use k-NN. If you only have unlabelled data and know how many groups you want, use k-means. If the groups can be odd shapes and there are strays, use DBSCAN.

### Check yourself

What are the four steps of k-means?

<details><summary>Answer</summary>

Random initial centroids, assign points to the nearest centroid, recompute centroids as means, repeat until convergence.

</details>

### In one sentence

k-means finds K groups around centres, k-NN copies the label of the closest neighbours, DBSCAN finds crowds and strays.

## Key points

- Clustering is unsupervised, classification is supervised.
- Distances: Euclidean, Manhattan, Minkowski, cosine. Scale the data.
- k-means: assign to nearest centroid, update centroids, repeat. Needs K, non-deterministic.
- k-NN: majority class of the k nearest neighbours. Choose k carefully.
- DBSCAN: eps and MinPts. Core, border, noise points. No K.

## Cards

Q: Clustering versus supervised classification?
A: In clustering the classes are unknown and built from the data. In supervised classification the classes are known for training data.

Q: What are the four steps of k-means?
A: Random initial centroids, assign points to the nearest centroid, recompute centroids as means, repeat until convergence.

Q: Why is k-means non-deterministic?
A: The random initial centroids can lead to different final partitions.

Q: What is the Euclidean distance between (1, 1) and (4, 3)?
A: √(9 + 4) = √13 ≈ 3.61.

Q: What does k represent in k-NN?
A: The number of nearest neighbours taken into account.

Q: What are the consequences of a very small or very large k in k-NN?
A: Too small is sensitive to noise. Too large over-smooths the boundaries.

Q: What parameters does DBSCAN need?
A: eps (radius) and MinPts (minimum number of points).

Q: What are the three kinds of points in DBSCAN?
A: Core, border and noise points.

Q: When is cosine distance used?
A: For text and high-dimensional data.

Q: Which distance is a special case of Minkowski with r = 1?
A: The Manhattan distance.

## Quiz

### In k-NN what does k stand for?
- [ ] The number of target classes
- [x] The number of neighbours taken into account
- [ ] The number of iterations
> This was a question of the exam.

### Which algorithm does not need the number of clusters in advance?
- [ ] k-means
- [x] DBSCAN
- [ ] Neither
> It uses eps and MinPts.

### The k-means centroid is...
- [ ] The first point of the cluster
- [x] The mean of the points in the cluster
- [ ] The most distant point
> It is recomputed as the mean at every round.

### Which is supervised?
- [ ] k-means
- [ ] DBSCAN
- [x] k-NN
> It uses labelled training data.

## Practice

1. Training: A(10, 15) Bon, B(5, 10) Moyen, C(2, 5) Mauvais, D(8, 13) Bon, E(3, 7) Mauvais (hours of study, final mark). Classify a student with (7, 12) using k = 3.
   <details><summary>Solution</summary>

   Distances to (7, 12): D(8, 13) is √2 ≈ 1.41, B(5, 10) is √8 ≈ 2.83, A(10, 15) is √18 ≈ 4.24, E(3, 7) is √41 ≈ 6.40 and C(2, 5) is √74 ≈ 8.60. The 3 nearest are D (Bon), B (Moyen) and A (Bon). Two Bon against one Moyen, so the student is classified **Bon**.

   </details>

2. Run k-means with K = 2 on the points 1, 2, 9, 10 (one variable) starting from centroids 1 and 2.
   <details><summary>Solution</summary>

   Round 1: 1 goes to C1 (distance 0), 2 goes to C2 (distance 0), 9 and 10 go to C2. New centroids: C1 = 1, C2 = (2 + 9 + 10) / 3 = 7. Round 2: 1 and 2 are closer to... 2 is at distance 1 from C1 and 5 from C2, so 2 moves to C1. 9 and 10 stay with C2. New centroids: C1 = 1.5 and C2 = 9.5. Round 3: no change. The clusters are {1, 2} and {9, 10}.

   </details>
