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

<visual name="loop-grid"></visual>

### The common growth rates

| Big-O | Name | n = 10 | n = 1,000 | Typical code |
| --- | --- | --- | --- | --- |
| O(1) | constant | 1 | 1 | read `list[0]` |
| O(log n) | logarithmic | ~3 | ~10 | binary search |
| O(n) | linear | 10 | 1,000 | one loop |
| O(n log n) | linearithmic | ~33 | ~10,000 | merge sort |
| O(n²) | quadratic | 100 | 1,000,000 | two nested loops |

### How to find the Big-O of code

<figure class="fig">
<svg viewBox="0 0 340 401" role="img" aria-label="Finding the big O of nested and sequential loops">
<rect class="f-a" x="6" y="4" width="172" height="33" rx="6"/>
<text class="f-s f-ink" x="92" y="25.4">Look at each loop</text>
<path class="f-line" d="M92.0,37.0 L92.0,68.0"/>
<polygon class="f-head" points="92.0,77.0 86.0,66.0 98.0,66.0"/>
<rect class="f-p" x="6" y="77" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="98.4">Is a loop inside</text>
<text class="f-s f-ink" x="92" y="115.4">another loop?</text>
<rect class="f-a" x="212" y="77" width="124" height="50" rx="6"/>
<text class="f-s f-ink" x="274" y="98.4">Add: n + n =</text>
<text class="f-s f-ink" x="274" y="115.4">2n</text>
<path class="f-line" d="M178.0,102.0 L203.0,102.0"/>
<polygon class="f-head" points="212.0,102.0 201.0,108.0 201.0,96.0"/>
<text class="f-xs f-halo" x="195" y="95.0">no</text>
<path class="f-line" d="M92.0,127.0 L92.0,158.0"/>
<polygon class="f-head" points="92.0,167.0 86.0,156.0 98.0,156.0"/>
<text class="f-xs f-halo" x="100" y="152.0">yes</text>
<rect class="f-a" x="6" y="167" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="188.4">Multiply: n × n =</text>
<text class="f-s f-ink" x="92" y="205.4">n²</text>
<path class="f-line" d="M92.0,217.0 L92.0,248.0"/>
<polygon class="f-head" points="92.0,257.0 86.0,246.0 98.0,246.0"/>
<rect class="f-a" x="6" y="257" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="278.4">Keep the biggest</text>
<text class="f-s f-ink" x="92" y="295.4">term</text>
<path class="f-line" d="M92.0,307.0 L92.0,338.0"/>
<polygon class="f-head" points="92.0,347.0 86.0,336.0 98.0,336.0"/>
<rect class="f-g" x="6" y="347" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="368.4">Drop constants: 2n</text>
<text class="f-s f-ink" x="92" y="385.4">becomes n</text>
<path class="f-line" d="M274.0,127.0 L274.0,282.0 L187.0,282.0"/>
<polygon class="f-head" points="178.0,282.0 189.0,276.0 189.0,288.0"/>
</svg>
</figure>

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

Yassine and Mariem each need to find their paper in a pile of exam papers, sorted by name.

- **Yassine** looks at every paper, one by one. 1,000 papers can mean 1,000 looks.
- **Mariem** opens the middle, sees if her name comes before or after, and throws away the wrong half. Then she repeats.

Press Start. The bar is the pile they still have to search:

<visual name="paper-race"></visual>

Mariem needs about 10 looks for 1,000 papers. That's the whole idea of Big-O: Yassine's work grows with the pile, Mariem's barely grows at all.

### The word "n"

We use the letter **n** for the size of the input. In the race, n is the number of papers in the pile.

Big-O describes the number of steps as a formula of n. Yassine's way is **O(n)**: his looks grow like n. Mariem's way is **O(log n)**: her looks grow very slowly.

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

Every dot below is one step. Move the slider and press Play:

<visual name="loop-grid"></visual>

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

Q: Why do we drop constants, so O(3n + 5) is O(n)?
A: Big-O describes how the cost grows with n. Constants and smaller terms stop mattering for large n.

Q: Three loops one after another, each over n items. What is the complexity?
A: O(n). Loops one after another add: n + n + n = 3n, which is O(n).

Q: A loop over n items inside a loop over n items. What is the complexity?
A: O(n²). Nested loops multiply.

Q: Order from fastest to slowest growth: O(n²), O(log n), O(n), O(1), O(n log n).
A: O(1), O(log n), O(n), O(n log n), O(n²).

Q: What is the best case of insertion sort, and the worst?
A: Best O(n) on an already sorted list, worst O(n²) on a reverse sorted list.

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

### What is the complexity of two nested loops, each running n times?
- [ ] O(n)
- [x] O(n²)
- [ ] O(2n)
> The inner loop runs n times for each of the n turns of the outer loop, so n x n.

### What is O(5n + 100) simplified?
- [ ] O(100)
- [x] O(n)
- [ ] O(5n)
> Drop the constant factor and the constant term.

### Which grows fastest when n becomes large?
- [ ] O(n log n)
- [ ] O(n)
- [x] O(n²)
> Quadratic growth overtakes the others.

## Practice

1. Give the complexity of insertion sort in the best and worst case.
   <details><summary>Solution</summary>Best O(n) when the list is already sorted, worst O(n²).</details>
