---
id: l1-py-collections
title: Collections (list, tuple, set, dict)
lang: en
minutes: 30
tags: [python, l1, list, tuple, set, dict]
prereqs: [l1-py-loops]
---

## Learn

### The four collections at a glance

| | list | tuple | set | dict |
| --- | --- | --- | --- | --- |
| Syntax | `[1, 2]` | `(1, 2)` | `{1, 2}` | `{"a": 1}` |
| Ordered | yes | yes | no | yes (since Python 3.7) |
| Mutable | yes | no | yes | yes |
| Duplicates | yes | yes | no | keys no, values yes |
| Indexing | `l[0]` | `t[0]` | no | by key: `d["a"]` |

### Lists

```python
l = [10, 20, 30, 40]
l[0], l[-1]      # 10, 40
l[1:3]           # [20, 30], end excluded
l.append(50)     # adds one item at the end
l.extend([6, 7]) # adds every item of another list
l.insert(1, 15)  # inserts 15 at index 1
l.remove(20)     # removes the first 20 (error if absent)
x = l.pop()      # removes and returns the last item
del l[0]         # deletes by index
l.sort(reverse=True)
l.reverse()
30 in l          # True or False
l.clear()        # empties the list
```

Copying: `l2 = l` does **not** copy, both names point to the same list. Use `l.copy()`, `list(l)` or `l[:]`. `l1 + l2` builds a new list.

Unpacking: `a, b, c = [1, 2, 3]`.

`zip` pairs two lists, and a comprehension builds a list in one line:

```python
noms = ["Ali", "Sana"]
notes = [12, 15]
res = [f"{n}: {m}" for n, m in zip(noms, notes)]
```

### Tuples

A tuple is a list that cannot change. A one-item tuple needs a comma: `(5,)` is a tuple, `(5)` is just the int 5.

```python
t = (1, 2, 2, 3)
t.count(2)       # 2
t.index(3)       # 3
t + (4,)         # (1, 2, 2, 3, 4)
t * 2            # repeats the tuple
a, b, c, d = t   # unpacking
list(t)          # to change it, convert it to a list
```

### Sets

A set has no order and no duplicates. `{}` is an empty **dict**; write `set()` for an empty set.

```python
s = {1, 2, 2, 3}     # {1, 2, 3}
s.add(4)
s.update([5, 6])
s.discard(10)        # no error if absent
s.remove(1)          # KeyError if absent
s.pop()              # removes some item
a, b = {1, 2, 3}, {2, 3, 4}
a | b                # union {1, 2, 3, 4}
a & b                # intersection {2, 3}
a - b                # difference {1}
```

### Dictionaries

A dict maps keys to values. Keys are unique.

```python
d = {"nom": "Ali", "age": 20}
d["age"]           # 20
d["ville"] = "Monastir"   # adds a key
for k, v in d.items():
    print(k, v)
```

## Learn (beginner)

### Four boxes

- A **list** is a shopping list: in order, you can cross out or add items, and "milk" can appear twice.
- A **tuple** is a date of birth (day, month, year): in order, but you never change it.
- A **set** is the set of countries you visited: no order, and each one counts once.
- A **dict** is a phone book: you look up a name (key) to find a number (value).

### The copy trap

`l2 = l` gives the same list a second name. Change `l2` and `l` changes too. To get a real second list, write `l2 = l.copy()`.

### Check yourself

What is `type({})`?

<details><summary>Answer</summary>

`dict`. An empty set is written `set()`.

</details>

### Common mistakes

- Writing `(5)` for a one-item tuple: it is the int 5.
- Using `remove` on a set when the item may be absent: use `discard`.
- Expecting `l.sort()` to return the sorted list: it returns `None`.

### In one sentence

Lists are ordered and changeable, tuples are ordered and fixed, sets have no order and no duplicates, and dicts map unique keys to values.

## Key points

- list: ordered, mutable, duplicates allowed.
- tuple: ordered, immutable; `(5,)` needs the comma.
- set: unordered, no duplicates; `set()` for an empty set; `|`, `&`, `-`.
- dict: key to value, keys unique, ordered since 3.7.
- `append` adds one item, `extend` adds many.
- `discard` never fails; `remove` fails if the item is missing.

## Cards

Q: Which collections are mutable?
A: list, set and dict. A tuple is not.

Q: How do you write a tuple with one item?
A: `(5,)`. The comma makes it a tuple.

Q: What is `{}`?
A: An empty dict. An empty set is `set()`.

Q: Difference between `append` and `extend`?
A: `append` adds one item; `extend` adds every item of another sequence.

Q: Difference between `discard` and `remove` on a set?
A: `discard` does nothing if the item is absent; `remove` raises an error.

Q: `{1, 2, 3} & {2, 3, 4}`?
A: `{2, 3}`, the intersection.

Q: `{1, 2, 3} - {2, 3, 4}`?
A: `{1}`, the difference.

Q: Does `l2 = l` copy the list?
A: No. Both names point to the same list. Use `l.copy()` or `list(l)`.

Q: What does `l.pop()` do?
A: It removes the last item and returns it.

## Quiz

### Which collection removes duplicates by itself?
- [ ] list
- [ ] tuple
- [x] set
> A set keeps each value once.

### What is `type((5))`?
- [x] int
- [ ] tuple
- [ ] list
> Without a comma the brackets are just grouping.

### What does `[1, 2] + [3]` give?
- [x] `[1, 2, 3]`
- [ ] `[4, 2]`
- [ ] An error
> `+` joins two lists into a new one.

## Practice

1. Read 5 numbers into a list, then print the list sorted from largest to smallest and its sum.
   <details><summary>Solution</summary>

   ```python
   l = []
   for i in range(5):
       l.append(int(input()))
   l.sort(reverse=True)
   print(l, sum(l))
   ```

   </details>

2. Given two lists of course names, print the courses in both, and the courses only in the first.
   <details><summary>Solution</summary>

   ```python
   a = ["python", "algo", "maths"]
   b = ["maths", "python", "réseaux"]
   print(set(a) & set(b))
   print(set(a) - set(b))
   ```

   </details>

3. Count how many times each letter appears in a word, with a dict.
   <details><summary>Solution</summary>

   ```python
   mot = input("Mot : ")
   d = {}
   for c in mot:
       if c in d:
           d[c] += 1
       else:
           d[c] = 1
   print(d)
   ```

   </details>
