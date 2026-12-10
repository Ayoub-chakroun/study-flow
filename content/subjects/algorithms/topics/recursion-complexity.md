---
id: recursion-complexity
title: Recursion and its complexity
lang: en
minutes: 20
tags: [recursion, complexity, recurrence]
prereqs: [big-o]
---

## Learn

### Recursion

A function is **recursive** when it calls itself on a smaller problem. It needs:

1. a **base case** that stops the recursion;
2. a **recursive case** that moves toward the base case.

```python
def factorial(n):
    if n == 0:          # base case
        return 1
    return n * factorial(n - 1)   # smaller problem
```

Without a base case the calls never stop (stack overflow).

### Counting the cost with a recurrence

Let T(n) be the time for an input of size n. We write T(n) as an equation using T of smaller sizes.

| Algorithm | Recurrence | Solution |
| --- | --- | --- |
| factorial, sum of a list item by item | T(n) = T(n-1) + 1 | **O(n)** |
| binary search | T(n) = T(n/2) + 1 | **O(log n)** |
| merge sort | T(n) = 2 T(n/2) + n | **O(n log n)** |
| tower of Hanoi, naive Fibonacci | T(n) = 2 T(n-1) + 1 | **O(2^n)** |
| quick sort worst case | T(n) = T(n-1) + n | **O(n^2)** |

### How to solve them

**Unrolling.** For T(n) = T(n-1) + 1: T(n) = T(n-2) + 2 = ... = T(0) + n, so it is O(n). For T(n) = T(n-1) + n: T(n) = n + (n-1) + ... + 1 = n(n+1)/2, so it is O(n^2).

**Halving.** For T(n) = T(n/2) + 1, we halve until 1, which takes log2(n) steps, each costing 1: O(log n).

**Tree of calls.** For T(n) = 2T(n/2) + n, each level of the call tree costs n in total (the sizes add up to n), and there are log2(n) levels: O(n log n).

### Master theorem (simple form)

For T(n) = a T(n/b) + n^d:

- if d > log_b(a): T(n) = O(n^d);
- if d = log_b(a): T(n) = O(n^d log n);
- if d < log_b(a): T(n) = O(n^(log_b a)).

For merge sort a = 2, b = 2, d = 1, and log_2(2) = 1 = d, so O(n log n). For binary search a = 1, b = 2, d = 0 and log_2(1) = 0 = d, so O(log n).

### Example: Fibonacci

```python
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)
```

Each call makes two calls, so the calls form a tree whose size grows about like 2^n: T(n) = T(n-1) + T(n-2) + 1, which is **exponential**. The loop version, which keeps the last two values, is O(n). Remembering results already computed (memoisation) also fixes it.

## Learn (beginner)

### Russian dolls

A recursive function is like opening Russian dolls. You open one, and inside is a smaller doll with the same problem. You stop at the tiniest doll, the **base case**. Then you close them back one by one.

### Counting the work

- One unit of work, then a problem **one smaller**: you do n units, so O(n).
- Each step **halves** the problem: you need log n steps.
- Each step makes **two** problems of size n - 1: the dolls double every level, and it explodes like 2^n.

### Check yourself

Solve T(n) = T(n-1) + 1.

<details><summary>Answer</summary>

O(n).

</details>

### In one sentence

A recurrence counts the work of a recursive function. Halving gives log n and subtracting one gives n. Two halves with a linear merge give n log n.

## Key points

- A recursive function needs a base case and a smaller problem.
- T(n) = T(n-1) + 1 gives O(n). T(n) = T(n/2) + 1 gives O(log n).
- T(n) = 2T(n/2) + n gives O(n log n).
- T(n) = 2T(n-1) + 1 or naive Fibonacci gives O(2^n).

## Cards

Q: What two parts does a recursive function need?
A: A base case and a recursive case on a smaller problem.

Q: Solve T(n) = T(n-1) + 1.
A: O(n).

Q: Solve T(n) = T(n/2) + 1.
A: O(log n).

Q: Solve T(n) = 2T(n/2) + n.
A: O(n log n).

Q: Solve T(n) = T(n-1) + n.
A: O(n^2).

Q: Why is naive Fibonacci slow?
A: It recomputes the same values again and again, giving about 2^n calls.

Q: Master theorem for T(n) = aT(n/b) + n^d when d = log_b(a)?
A: T(n) = O(n^d log n).

Q: What are the two parts every recursive function needs?
A: A base case that stops the recursion and a recursive case that calls itself on a smaller problem.

Q: What recurrence describes merge sort?
A: T(n) = 2T(n/2) + n, which gives O(n log n).

Q: What recurrence describes binary search?
A: T(n) = T(n/2) + 1, which gives O(log n).

Q: Why is a naive recursive Fibonacci slow?
A: It recomputes the same values many times, and the number of calls grows exponentially (about O(2^n)).

## Quiz

### T(n) = 2T(n/2) + n has complexity...
- [ ] O(n)
- [x] O(n log n)
- [ ] O(n^2)
> It is the merge sort recurrence.

### What happens if a recursive function has no base case?
- [ ] It returns 0
- [x] It never stops (stack overflow)
- [ ] It is faster
> The calls pile up without end.

### T(n) = T(n/2) + 1 has complexity...
- [ ] O(n)
- [x] O(log n)
- [ ] O(n log n)
> The problem halves each time and each step does constant work, like binary search.

### Why is naive recursive Fibonacci slow?
- [ ] It uses too many variables
- [x] It recomputes the same values again and again
- [ ] Recursion is always slow
> fib(n) calls fib(n-1) and fib(n-2), and those calls overlap heavily.

### What does a base case do?
- [x] Stops the recursion
- [ ] Doubles the input
- [ ] Starts the recursion
> Without it, the calls never end.

## Practice

1. Give the complexity of `def f(n): if n <= 1: return 1; return f(n // 2) + f(n // 2)`.
   <details><summary>Solution</summary>

   Two calls of size n/2 and constant work: T(n) = 2T(n/2) + 1. With the master theorem, a = 2, b = 2, d = 0 and log_2(2) = 1 is bigger than d, so T(n) = O(n^1) = **O(n)**.

   </details>
