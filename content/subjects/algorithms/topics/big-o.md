---
id: big-o
title: Big-O notation (complexité)
lang: en
minutes: 15
tags: [complexity, exam]
prereqs: []
---

## Learn

Big-O describes how the running time of an algorithm grows with the input size n.
On the exam this is called **complexité temporelle** (time complexity).

> **Example:** a loop inside a loop over n items is O(n²).

```python
for i in range(n):
    for j in range(n):
        total += 1
```

## Key points

- Drop constants and smaller terms: O(3n + 5) is O(n)
- Nested loops multiply, loops one after another add
- **pire cas** = worst case, **meilleur cas** = best case

## Explain it back

Explain to a friend why binary search (recherche dichotomique) is O(log n).

## Cards

Q: What is the complexity of binary search (recherche dichotomique)?
A: O(log n)

Q: Two nested loops over n items?
A: O(n²)

pire cas :: worst case

merge sort (tri fusion) :: O(n log n) in every case

## Quiz

### What is the complexity of `for i in range(n): print(i)`?
- [ ] O(1)
- [x] O(n)
- [ ] O(n²)
> One step per item, so it grows linearly.

### What does "meilleur cas" mean?
- [x] Best case
- [ ] Average case
- [ ] Worst case

## Practice

1. Give the complexity of insertion sort (tri par insertion) in the best and worst case.
   <details><summary>Solution</summary>Best O(n) when the list is already sorted, worst O(n²).</details>
