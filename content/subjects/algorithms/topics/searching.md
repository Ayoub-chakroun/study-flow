---
id: searching
title: Searching, linear and binary
lang: en
minutes: 15
tags: [search, binary-search, complexity]
prereqs: [big-o]
---

## Learn

### Linear search

To find a value x in a list, check the items one by one from the start. If x is in the list, we stop when we find it. Otherwise we check all n items.

```python
def linear_search(a, x):
    for i in range(len(a)):
        if a[i] == x:
            return i
    return -1
```

- Best case: x is the first item, 1 comparison, **O(1)**.
- Worst case: x is last or missing, n comparisons, **O(n)**.

### Binary search

If the list is **sorted**, we can do much better. Compare x with the **middle** item:

- if they are equal, we found it;
- if x is smaller, keep only the left half;
- if x is bigger, keep only the right half.

Each step cuts the search zone **in half**.

```python
def binary_search(a, x):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == x:
            return mid
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
```

**Example.** Find 23 in `[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]`.

| Step | lo | hi | mid | a[mid] | Decision |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 9 | 4 | 16 | 23 > 16, go right |
| 2 | 5 | 9 | 7 | 56 | 23 < 56, go left |
| 3 | 5 | 6 | 5 | 23 | found at index 5 |

### Why it is fast

After k steps the zone has about n / 2^k items. We stop when it reaches 1, so k is about **log2(n)**. The worst case is **O(log n)**.

For one million items, linear search needs up to 1 000 000 comparisons, while binary search needs at most **20**. For 1 024 items it is at most 11.

The price: the list must be **sorted** first. Sorting costs more than one linear search, so binary search pays off when we search many times.

## Learn (beginner)

### The dictionary trick

Looking up a word in a paper dictionary, you do not read from page one. You open in the middle. If your word comes later in the alphabet, you ignore the first half. You repeat on the rest. That is binary search.

### The guessing game

Think of a number from 1 to 100. If I guess 50 and you say "higher", I have thrown away half of the numbers in one question. In about 7 questions I always find it.

### Why sorted?

The trick works only if the list is in order. In a shuffled list, "higher" tells me nothing about where the word is.

### Check yourself

What does binary search require?

<details><summary>Answer</summary>

A sorted list.

</details>

### In one sentence

Linear search checks everything, binary search halves the problem each time but needs a sorted list.

## Key points

- Linear search: O(n) worst case, works on any list.
- Binary search: O(log n) worst case, needs a sorted list.
- Each binary step halves the search zone.
- 1 million items need at most 20 comparisons with binary search.

## Cards

Q: Worst case of linear search?
A: O(n): all items are checked.

Q: What does binary search require?
A: A sorted list.

Q: Worst case of binary search?
A: O(log n).

Q: How does binary search move at each step?
A: It compares with the middle item and keeps only the left or right half.

Q: About how many comparisons for binary search on 1 000 000 items?
A: At most 20 (log2 of a million is about 20).

Q: Best case of binary search?
A: O(1): the middle item is the one we look for.

Q: What does binary search need before it can work?
A: A sorted list.

Q: How does binary search find an item?
A: It compares with the middle item and throws away the half that cannot contain the target, then repeats.

Q: Complexity of linear search, worst case?
A: O(n). It may have to look at every item.

Q: About how many steps does binary search need for 1 000 000 sorted items?
A: About 20, because log2(1 000 000) is about 20.

## Quiz

### Binary search on 1 024 sorted items needs at most about...
- [ ] 1 024 comparisons
- [ ] 512 comparisons
- [x] 11 comparisons
> log2(1 024) = 10, plus one final check.

### Which list can binary search be used on?
- [ ] Any list
- [x] A sorted list
- [ ] A list of distinct numbers only
> Order is what lets us discard half.

### Linear search on n items has worst-case complexity...
- [ ] O(1)
- [ ] O(log n)
- [x] O(n)
> In the worst case the item is last or missing, so all n items are checked.

### Binary search looks at the middle item and finds it is smaller than the target. What next?
- [ ] Search the left half
- [x] Search the right half
- [ ] Start again from the beginning
> Everything left of the middle is even smaller, so it cannot contain the target.

### About how many comparisons for 1 000 000 sorted items?
- [ ] 1 000 000
- [ ] 1 000
- [x] About 20
> log2(1 000 000) is about 20.

## Practice

1. Trace binary search for 8 in `[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]`.
   <details><summary>Solution</summary>

   Step 1: lo = 0, hi = 9, mid = 4, a[4] = 16. Since 8 < 16, hi = 3. Step 2: lo = 0, hi = 3, mid = 1, a[1] = 5. Since 8 > 5, lo = 2. Step 3: lo = 2, hi = 3, mid = 2, a[2] = 8. Found at index 2 after 3 steps.

   </details>
