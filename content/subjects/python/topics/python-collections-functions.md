---
id: python-collections-functions
title: Python lists, dictionaries and functions
lang: en
minutes: 25
tags: [python, list, dict, functions]
prereqs: [python-basics]
---

## Learn

### Lists

A list is an ordered, changeable collection: `x = [3, 1, 2]`. Use `append`, `x[0]`, `len(x)` and slices `x[1:3]`. A slice with a step of -1 reverses: `"hello"[::-1]` is `"olleh"`.

A list comprehension builds a list in one line:

```python
[n * n for n in range(5) if n % 2 == 0]   # [0, 4, 16]
```

### Copies and references

`y = x` does not copy. Both names point to the same list.

```python
x = [3, 1, 2]
y = x
y.append(9)
print(x)      # [3, 1, 2, 9]
z = x[:]      # a real (shallow) copy
z.append(5)   # x is not changed
```

### Tuples and dictionaries

A tuple is a fixed list: `t = (1, 2)`. You can unpack it: `a, b = t`. A dictionary stores key and value pairs: `d = {"a": 1}`. Use `d.get("b", "none")` to avoid a KeyError when the key is missing.

### Functions

```python
def f(a, b=2, *args, **kw):
    return a, b, args, kw

f(1)                # (1, 2, (), {})
f(1, 3, 4, k=5)     # (1, 3, (4,), {'k': 5})
```

`b=2` is a default value, `*args` gathers extra positional values and `**kw` gathers extra named values.

### The default argument trap

A default list is created **once**, when the function is defined, and then shared.

```python
def g(l=[]):
    l.append(1)
    return l

g()   # [1]
g()   # [1, 1]  (the same list again)
```

The safe pattern is `def g(l=None):` and then `if l is None: l = []`.

## Learn (beginner)

### A shopping list

A list is a shopping list: ordered, and you can add or cross out items. A dictionary is a phone book: you look up a name (the key) to get a number (the value). A tuple is a printed ticket: you cannot change it.

### Two names, one list

`y = x` is like giving a friend a second key to your flat. Both keys open the same door, so a change by one is seen by the other. To get a separate flat you copy: `x[:]`.

### A function is a recipe

`def` writes a recipe once. You then call it with different ingredients. `return` hands back the result. A default value is an ingredient that is used when you do not give one.

### Check yourself

After `a = [1, 2]`, `b = a`, `b.append(3)`, what is `a`?

<details><summary>Answer</summary>

`[1, 2, 3]`. The names a and b point to the same list.

</details>

### Common mistakes

- Thinking `y = x` copies a list.
- Using `d["b"]` on a missing key and getting a KeyError. Use `d.get("b")`.
- Using a list as a default argument.

### In one sentence

Lists change, tuples do not, dictionaries look up by key, assignment shares instead of copying, and a default list is shared between calls.

## Key points

- `y = x` shares the list. `x[:]` makes a shallow copy.
- `d.get(key, default)` never raises a KeyError.
- Slicing: `x[start:stop:step]`, and `[::-1]` reverses.
- `*args` collects extra positional values, `**kw` extra named values.
- Never use a mutable default argument. Use `None`.

## Cards

Q: What does `y = x` do for a list?
A: It makes y point to the same list. Nothing is copied.

Q: How do you make a shallow copy of a list?
A: `x[:]` or `x.copy()`.

Q: What does `[n*n for n in range(5) if n%2==0]` give?
A: `[0, 4, 16]`.

Q: Why use `d.get("k", "none")`?
A: It returns the default instead of raising a KeyError when the key is missing.

Q: What do `*args` and `**kw` collect?
A: `*args` collects extra positional values as a tuple, `**kw` collects extra named values as a dictionary.

Q: Why is `def g(l=[])` dangerous?
A: The default list is created once and shared by every call, so it keeps growing.

Q: What does `"hello"[::-1]` give?
A: `"olleh"`.

## Quiz

### After `x = [3,1,2]`, `y = x`, `y.append(9)`, what is x?
- [ ] [3, 1, 2]
- [x] [3, 1, 2, 9]
- [ ] An error
> x and y are the same list.

### What does `d.get("b", "none")` return when b is not a key?
- [ ] A KeyError
- [x] "none"
- [ ] None
> The second argument is the default value.

### What do two calls of `g()` return for `def g(l=[]): l.append(1); return l`?
- [ ] [1] then [1]
- [x] [1] then [1, 1]
- [ ] [1, 1] then [1, 1]
> The default list is shared. The first result is shown as it was at that time, and the same list grows.

## Practice

1. Write a function that returns the sum of the squares of a list.
   <details><summary>Solution</summary>

   ```python
   def sum_squares(xs):
       return sum(x * x for x in xs)

   sum_squares([1, 2, 3])   # 14
   ```

   </details>

2. Count how many times each word appears in a list of words.
   <details><summary>Solution</summary>

   ```python
   def count(words):
       d = {}
       for w in words:
           d[w] = d.get(w, 0) + 1
       return d

   count(["a", "b", "a"])   # {'a': 2, 'b': 1}
   ```

   </details>
