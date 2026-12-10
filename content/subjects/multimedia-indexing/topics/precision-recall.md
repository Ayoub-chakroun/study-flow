---
id: precision-recall
title: Evaluating retrieval (precision and recall)
lang: en
minutes: 25
tags: [evaluation, precision, recall, confusion-matrix]
---

## Learn

### Relevance as a yes or no

To evaluate a system, experts first label every document as **relevant** or **not relevant** for a query. Then the answer of the system is compared with this ideal result.

### The four sets

French names in brackets. The four sets never overlap and together they cover the whole collection.

| | System says relevant | System says not relevant |
| --- | --- | --- |
| **Really relevant** | ca: correct alarms (true positives) | fd: false starts (false negatives) |
| **Really not relevant** | fa: false alarms (false positives) | cd: correct starts (true negatives) |

- **Relevant documents** = ca + fd (chosen by experts).
- **Retrieved documents** = ca + fa (returned by the system).
- A false alarm only makes the result list longer, and the user can drop it easily.
- A false start is more dangerous, because the user cannot see what is missing.

### Precision and recall

$$P = \frac{ca}{ca+fa} \qquad R = \frac{ca}{ca+fd}$$

- **Precision:** among the documents returned, how many are relevant. Many false alarms mean low precision.
- **Recall:** among all the relevant documents, how many were returned. Many false starts mean low recall.

Both values are between 0 and 1 and only make sense together. Returning the whole collection gives perfect recall but terrible precision. Returning fewer documents usually raises precision at the cost of recall.

In real evaluation the returned set is easy to split into ca and fa, so precision is easy. Recall is hard because the whole collection must be judged. This is why standard **benchmarks** provide collections, queries and annotated results.

### Averaging over queries (macro evaluation)

| Query | fa | ca | fd | cd | P | R |
| --- | --- | --- | --- | --- | --- | --- |
| Q1 | 8 | 2 | 6 | 4 | 0.2 | 0.25 |
| Q2 | 2 | 8 | 2 | 8 | 0.8 | 0.8 |
| Average | | | | | 0.5 | 0.525 |

### The precision-recall curve

Walk down the ranked list. Each time you meet a relevant document, compute the precision and the recall at that rank, and plot them.

<visual name="precision-recall"></visual>

### Interpolated precision

For a recall level r, the **interpolated precision** is the highest precision found at any recall level greater than or equal to r. It makes the curve non increasing. Levels of recall that are never reached get precision 0.

## Learn (beginner)

### The fishing net

You throw a net to catch sardines (relevant) in a sea full of other fish.

- **Precision** asks: of everything in my net, how much is sardine? A net full of sardines is precise.
- **Recall** asks: of all the sardines in the sea, how many did I catch? A huge net catches nearly all of them but also lots of junk.

You want both to be high, and a good system finds the best balance.

### The exam example

Ten images, four are really relevant: I1, I3, I5, I7. The system returns I1, I2, I3, I8, I5.

- Good catches (ca): I1, I3, I5, so 3.
- Junk caught (fa): I2, I8, so 2.
- Missed (fd): I7, so 1.
- Rightly ignored (cd): I4, I6, I9, I10, so 4.

Check: 3 + 2 + 1 + 4 = 10, the whole collection.

Precision is 3 out of 5 returned = 0.6. Recall is 3 out of 4 relevant = 0.75.

### Check yourself

Formula of precision?

<details><summary>Answer</summary>

P = ca / (ca + fa), the share of returned documents that are relevant.

</details>

### In one sentence

Precision is the share of good answers among the returned ones, recall is the share of good answers that were found.

## Key points

- ca + fa + fd + cd = size of the collection.
- Precision = ca / (ca + fa). Recall = ca / (ca + fd).
- Relevant = ca + fd. Retrieved = ca + fa.
- Always give both values.
- Curve: compute P and R at each relevant document in the ranking.
- Interpolated precision at recall r = max precision for recall at least r.

## Cards

Q: What are ca, fa, fd and cd?
A: Correct alarms (relevant and returned), false alarms (returned but not relevant), false starts (relevant but missed), correct starts (not relevant and not returned).

Q: Formula of precision?
A: P = ca / (ca + fa), the share of returned documents that are relevant.

Q: Formula of recall?
A: R = ca / (ca + fd), the share of relevant documents that were returned.

Q: Why are false starts worse than false alarms?
A: The user can easily discard a false alarm, but cannot see what the system failed to return.

Q: How do you get perfect recall easily?
A: Return all documents. Precision then becomes very low.

Q: Why is recall hard to compute in practice?
A: The whole collection must be judged to know all relevant documents.

Q: What is a benchmark in IR evaluation?
A: A standard collection with queries and annotated relevant results.

Q: What is macro evaluation?
A: Averaging precision and recall over many queries.

Q: What is interpolated precision at recall r?
A: The maximum precision obtained at any recall greater than or equal to r.

## Quiz

### A system returns 5 documents, 3 relevant. 8 relevant documents exist. Precision and recall?
- [x] 60% and 37.5%
- [ ] 37.5% and 60%
- [ ] 60% and 60%
> P = 3/5 = 0.6 and R = 3/8 = 0.375.

### Which set holds relevant documents the system missed?
- [ ] ca
- [ ] fa
- [x] fd
- [ ] cd
> Missed relevant documents are false starts.

### Returning the whole collection gives...
- [ ] Perfect precision
- [x] Perfect recall
- [ ] Zero recall
> But precision is very low.

## Practice

1. The DS question: 10 images, relevant I1, I3, I5, I7, system returns [I1, I2, I3, I8, I5]. Find ca, fa, fd, cd, P and R, then the points of the P/R curve.
   <details><summary>Solution</summary>

   ca = 3 (I1, I3, I5), fa = 2 (I2, I8), fd = 1 (I7), cd = 4 (I4, I6, I9, I10). P = 3/5 = 0.6, R = 3/4 = 0.75.

   Curve points, at each relevant document found in the ranking:

   - rank 1 (I1): precision 1/1 = 1, recall 1/4 = 0.25;
   - rank 3 (I3): precision 2/3 = 0.67, recall 2/4 = 0.5;
   - rank 5 (I5): precision 3/5 = 0.6, recall 3/4 = 0.75.

   </details>

2. TD1 ex.2: the ranked results are relevant at ranks 1, 2, 3, 6 and 9 (ranks 4, 5, 7, 8, 10 are not), and 10 relevant documents exist in total. Give precision and recall at each relevant rank and the interpolated precision for recall 0, 0.1, ..., 1.
   <details><summary>Solution</summary>

   At the relevant ranks: rank 1 gives P 1, R 0.1. Rank 2 gives P 1, R 0.2. Rank 3 gives P 1, R 0.3. Rank 6 gives P 4/6 = 0.67, R 0.4. Rank 9 gives P 5/9 = 0.56, R 0.5.

   Interpolated precision: recall 0 to 0.3 gives 1. Recall 0.4 gives 0.67 (the maximum of 0.67 and 0.56). Recall 0.5 gives 0.56. Recall 0.6 to 1 gives 0, because those recall levels are never reached.

   </details>

3. A system returns 3 relevant and 2 non relevant documents, and 8 relevant exist. Give P and R.
   <details><summary>Solution</summary>

   P = 3/5 = 60%. R = 3/8 = 37.5%. The system is rather precise but still misses many relevant documents.

   </details>
