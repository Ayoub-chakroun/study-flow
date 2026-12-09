---
id: big-o
title: Big-O notation
lang: en
minutes: 15
tags: [complexity]
prereqs: []
---

## Learn

Big-O tells you how fast an algorithm slows down as its input grows.

We call the input size **n**. If a list has 1,000 items, n is 1,000.

Big-O ignores the exact time. It only cares about the shape of the growth: does the work double when n doubles, or does it grow four times?

> **Example:** a loop inside a loop over n items does n × n steps. That is O(n²).

```python
for i in range(n):
    for j in range(n):
        total += 1
```

Double n and this code does four times the work. That's what O(n²) means.

## Key points

- Drop constants and smaller terms: O(3n + 5) is O(n)
- Nested loops multiply, loops one after another add
- Worst case is the slowest possible input, best case the fastest

## Explain it back

Explain to a friend why binary search is O(log n).

## Cards

Q: What is the complexity of binary search?
A: O(log n)

Q: Two nested loops over n items?
A: O(n²)

merge sort :: O(n log n) in every case

## Quiz

### What is the complexity of `for i in range(n): print(i)`?
- [ ] O(1)
- [x] O(n)
- [ ] O(n²)
> One step per item, so it grows linearly.

### What does "worst case" mean?
- [x] The input that makes the algorithm slowest
- [ ] The average running time
- [ ] The input that makes it fastest

## Practice

1. Give the complexity of insertion sort in the best and worst case.
   <details><summary>Solution</summary>Best O(n) when the list is already sorted, worst O(n²).</details>
