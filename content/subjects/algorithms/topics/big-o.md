---
id: big-o
title: Big-O notation
lang: en
minutes: 15
tags: [complexity]
prereqs: []
---

## Learn

Big-O tells you how fast an algorithm slows down as its input grows. It lets you compare two solutions without running them.

We call the input size **n**. Big-O ignores the exact time and keeps only the shape of the growth.

### Worked example

Count the steps of this code for a list of n items:

```python
for i in range(n):        # runs n times
    for j in range(n):    # runs n times for each i
        total += 1        # 1 step
```

1. The inner loop does n steps.
2. The outer loop repeats it n times.
3. Total: n × n = n² steps, so the code is **O(n²)**.

### The common growth rates

| Big-O | Name | n = 10 | n = 1,000 | Typical code |
| --- | --- | --- | --- | --- |
| O(1) | constant | 1 | 1 | read `list[0]` |
| O(log n) | logarithmic | ~3 | ~10 | binary search |
| O(n) | linear | 10 | 1,000 | one loop |
| O(n log n) | linearithmic | ~33 | ~10,000 | merge sort |
| O(n²) | quadratic | 100 | 1,000,000 | two nested loops |

### How to find the Big-O of code

```mermaid
flowchart TD
  A[Look at each loop] --> B{Is a loop inside another loop?}
  B -- yes --> C[Multiply: n × n = n²]
  B -- no --> D[Add: n + n = 2n]
  C --> E[Keep the biggest term]
  D --> E
  E --> F[Drop constants: 2n becomes n]
```

### Rules

- Drop constants: O(3n) is O(n).
- Keep the biggest term: O(n² + n) is O(n²).
- Loops one after another add; nested loops multiply.

<details><summary>Check yourself: what is O(5n + n²)?</summary>

O(n²). Drop the constant 5, then keep the biggest term.

</details>

### Common mistake

Two loops are not always O(n²). If they run one after the other, it is n + n = 2n, which is O(n).

## Learn (beginner)

### Why this matters

Imagine two friends who both wrote code that sorts a list. Both work. Which one is better?

You could time them, but the answer changes with the computer. Big-O gives an answer that doesn't depend on the computer. It tells you how the work grows when the input gets bigger.

### Start with a real situation

You have a stack of exam papers and you want to find yours.

- **Way 1:** look at every paper, one by one. 10 papers means up to 10 looks. 1,000 papers means up to 1,000 looks.
- **Way 2:** the papers are sorted by name. Open the middle, see if your name comes before or after, throw away the wrong half. Repeat.

With Way 2, 1,000 papers take only about 10 looks. That's the whole idea of Big-O: Way 1 grows with the pile, Way 2 barely grows at all.

```mermaid
xychart-beta
  title "Looks needed to find your paper"
  x-axis "Papers in the stack" [10, 100, 250, 500, 1000]
  y-axis "Looks" 0 --> 1000
  bar [10, 100, 250, 500, 1000]
  line [4, 7, 8, 9, 10]
```

<p class="caption">Blue bars: Way 1, one by one. Pink line along the bottom: Way 2, splitting in half. It stays near 10 however big the stack gets.</p>

### The word "n"

We use the letter **n** for the size of the input. In the exam-paper story, n is the number of papers.

Big-O describes the number of steps as a formula of n. Way 1 is **O(n)**: the steps grow like n. Way 2 is **O(log n)**: the steps grow very slowly.

Here is Way 2 on 1,000 papers. Each look throws away half:

```mermaid
xychart-beta
  title "Papers left after each look"
  x-axis "Look number" [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  y-axis "Papers left" 0 --> 1000
  bar [500, 250, 125, 63, 32, 16, 8, 4, 2, 1]
```

<p class="caption">Each look halves the pile. After 10 looks only your paper is left.</p>

### Counting steps, one line at a time

Let's count the steps of a tiny program.

```python
for i in range(n):
    print(i)
```

The loop runs once per item. With n = 5 it prints 5 times; with n = 100, 100 times. The work grows exactly like n, so this is **O(n)**.

Now a loop inside a loop:

```python
for i in range(n):
    for j in range(n):
        print(i, j)
```

For each of the n values of i, the inner loop runs n times. That's n × n steps.

Picture it as a grid. With n = 4, every cell is one step:

```mermaid
block-beta
  columns 5
  space j0["j=0"] j1["j=1"] j2["j=2"] j3["j=3"]
  i0["i=0"] a1["●"] a2["●"] a3["●"] a4["●"]
  i1["i=1"] b1["●"] b2["●"] b3["●"] b4["●"]
  i2["i=2"] c1["●"] c2["●"] c3["●"] c4["●"]
  i3["i=3"] d1["●"] d2["●"] d3["●"] d4["●"]
```

<p class="caption">4 rows × 4 columns = 16 steps. A grid of n by n is n² steps.</p>

| n | steps (n × n) |
| --- | --- |
| 2 | 4 |
| 10 | 100 |
| 1,000 | 1,000,000 |

When n gets 10 times bigger, the work gets 100 times bigger. We write this as **O(n²)**.

<details><summary>Check yourself: a loop over n items, then another loop over n items, not nested. How many steps?</summary>

n + n = 2n steps. That's still **O(n)**, because Big-O ignores the 2. The loops are side by side, so they add instead of multiply.

</details>

### Why we ignore small details

Big-O only cares about what happens when n is huge. For n = 1,000,000:

- 3n is 3 million, and n² is a million million.
- The 3 barely matters next to the jump from n to n².

So we drop constants (O(3n) becomes O(n)) and keep only the biggest term (O(n² + n) becomes O(n²)).

### Mistakes beginners make

- Thinking Big-O is the time in seconds. It's the shape of the growth, not a time.
- Calling every two loops O(n²). Only nested loops multiply.
- Forgetting the input size. Always ask first: what is n here?

### In one sentence

Big-O counts how the steps grow as n grows, and keeps only the part that matters when n is huge.

<details><summary>Check yourself: why is binary search so fast?</summary>

Each look throws away half of what's left. Halving 1,000 items reaches 1 item in about 10 steps, so it's **O(log n)**.

</details>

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
