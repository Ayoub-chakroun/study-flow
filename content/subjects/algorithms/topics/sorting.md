---
id: sorting
title: Sorting algorithms
lang: en
minutes: 25
tags: [sorting, insertion, selection, bubble, merge, quick]
prereqs: [big-o]
---

## Learn

Sorting puts the items of a list in order. We compare algorithms by the **number of comparisons** and the **number of moves**.

### Insertion sort

Keep the left part sorted. Take the next item and **insert** it at its place by shifting bigger items to the right.

```python
def insertion_sort(a):
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
```

On `[5, 2, 4, 6, 1, 3]` the list changes like this:

- after i = 1: `[2, 5, 4, 6, 1, 3]`
- after i = 2: `[2, 4, 5, 6, 1, 3]`
- after i = 4: `[1, 2, 4, 5, 6, 3]`
- after i = 5: `[1, 2, 3, 4, 5, 6]`

It uses 12 comparisons.

- Best case (already sorted): **O(n)**.
- Worst case (reverse order): **O(n^2)**.

### Selection sort

Find the **minimum** of the unsorted part and swap it to the front. Repeat.

```python
def selection_sort(a):
    for i in range(len(a) - 1):
        m = i
        for j in range(i + 1, len(a)):
            if a[j] < a[m]:
                m = j
        a[i], a[m] = a[m], a[i]
```

It always makes n(n-1)/2 comparisons (15 for n = 6), so it is **O(n^2) in every case**, but at most n - 1 swaps.

### Bubble sort

Compare neighbours and swap them if they are in the wrong order. After each pass the largest item has "bubbled" to the end.

On `[5, 2, 4, 6, 1, 3]` the plain version does 15 comparisons and 9 swaps. It is **O(n^2)**. It is **O(n)** in the best case if we stop when a pass makes no swap.

### Merge sort

Divide and conquer:

1. Split the list in two halves.
2. Sort each half recursively.
3. **Merge** the two sorted halves by repeatedly taking the smaller front item.

The merge of two lists of total size n costs O(n). There are about log2(n) levels of splitting, so the total is **O(n log n)** in every case. It needs extra memory of size n.

### Quick sort

1. Choose a **pivot**.
2. Put smaller items on its left and bigger ones on its right (partition).
3. Sort the two sides recursively.

Average case **O(n log n)**. Worst case **O(n^2)**, for example when the pivot is always the smallest item (a sorted list with the first item as pivot). It sorts in place.

### Summary

| Algorithm | Best | Worst | Extra memory |
| --- | --- | --- | --- |
| Insertion | O(n) | O(n^2) | O(1) |
| Selection | O(n^2) | O(n^2) | O(1) |
| Bubble | O(n) with early stop | O(n^2) | O(1) |
| Merge | O(n log n) | O(n log n) | O(n) |
| Quick | O(n log n) | O(n^2) | O(log n) stack |

Any sort based only on comparisons needs at least about n log n comparisons in the worst case.

<visual name="sort-steps"></visual>

## Learn (beginner)

### Sorting cards in your hand

**Insertion sort** is how most people sort playing cards. You pick up one card at a time and slide it into the right place among the cards you already hold.

**Selection sort** is like choosing a team captain over and over. You scan the whole line for the shortest person, put them first, then scan the rest for the next shortest.

**Bubble sort** is a line of people swapping places with the neighbour when the taller one is in front. After each walk along the line, the tallest reaches the end.

### Merge sort is a zip

Split the pile in two, sort each small pile, then **zip** them together. Zipping two sorted piles is easy: always take the smaller top card. Splitting in halves again and again makes only about log n levels, which is why it is fast.

### Quick sort is a party trick

Pick a person as the pivot. Everyone shorter goes to the left, everyone taller goes to the right. Then repeat on both groups. If you keep picking the shortest person as pivot, the left group is always empty and the work does not shrink, which is the bad case.

### Check yourself

How many comparisons does selection sort make?

<details><summary>Answer</summary>

Always n(n-1)/2, so O(n^2).

</details>

### In one sentence

Simple sorts cost n squared, and merge sort and quick sort are fast because they split the problem in halves.

## Key points

- Insertion: O(n) best, O(n^2) worst. Good for nearly sorted data.
- Selection: always O(n^2), few swaps.
- Bubble: O(n^2), best O(n) with early stop.
- Merge: always O(n log n), needs O(n) extra memory.
- Quick: O(n log n) on average, O(n^2) worst, in place.

## Cards

Q: Best case of insertion sort?
A: O(n), when the list is already sorted.

Q: How many comparisons does selection sort make?
A: Always n(n-1)/2, so O(n^2).

Q: Worst case of bubble sort?
A: O(n^2).

Q: What are the two steps of merge sort?
A: Split and sort each half recursively, then merge the two sorted halves.

Q: Complexity of merge sort?
A: O(n log n) in every case, with O(n) extra memory.

Q: Complexity of quick sort?
A: O(n log n) on average and O(n^2) in the worst case.

Q: When is quick sort at its worst?
A: When the pivot is always the smallest or the largest item, for example a sorted list with the first item as pivot.

Q: Which simple sort is best on an almost sorted list?
A: Insertion sort.

## Quiz

### Which sort has O(n log n) in the worst case?
- [ ] Quick sort
- [x] Merge sort
- [ ] Insertion sort
> Quick sort can reach O(n^2).

### Insertion sort on an already sorted list takes...
- [x] O(n)
- [ ] O(n^2)
- [ ] O(log n)
> Each item is compared once with its left neighbour and stays.

### How many comparisons does selection sort make for n = 6?
- [ ] 6
- [ ] 12
- [x] 15
> 6 * 5 / 2 = 15.

## Practice

1. Apply selection sort to `[5, 2, 4, 6, 1, 3]` and give the list after each swap.
   <details><summary>Solution</summary>

   Swap 1 with the minimum 1: `[1, 2, 4, 6, 5, 3]`. Next minimum is 2, already in place: `[1, 2, 4, 6, 5, 3]`. Next minimum is 3, swap with 4: `[1, 2, 3, 6, 5, 4]`. Next minimum is 4, swap with 6: `[1, 2, 3, 4, 5, 6]`. The last two steps change nothing. 15 comparisons in total.

   </details>
