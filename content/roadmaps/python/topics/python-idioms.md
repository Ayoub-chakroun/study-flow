---
id: python-idioms
title: Idiomatic Python
lang: en
minutes: 25
tags: [python, idioms, dataclasses, generators]
prereqs: [python-collections-functions]
---

## Learn

Python lets you write the same thing in many ways. Experienced developers pick the short, clear one that the language was built for. This lesson covers the patterns you will see in every good Python codebase.

### Loop over things, not indexes

```python
for i in range(len(names)):          # avoid
    print(i, names[i])

for i, name in enumerate(names):      # better
    print(i, name)

for name, score in zip(names, scores):  # two lists together
    print(name, score)
```

### Comprehensions

A comprehension builds a list, set or dict in one readable line.

```python
paid = [e for e in expenses if e.paid]
totals = {cat: sum(e.amount for e in expenses if e.category == cat) for cat in categories}
```

If it needs more than one condition and one loop, write a normal loop. Readable beats short.

### Generators: one item at a time

A generator yields values one by one instead of building a full list. It can read a huge file using little memory.

```python
def read_rows(path):
    with open(path, encoding="utf-8") as f:
        for line in f:
            if line.strip():
                yield line.rstrip("\n").split(",")

for row in read_rows("expenses.csv"):
    ...
```

```mermaid
flowchart LR
  F[expenses.csv, 5 GB] --> G["read_rows yields one row"]
  G --> L["the for loop handles it"]
  L -->|asks for the next| G
```

<p class="caption">A generator holds one row in memory at a time, so the file size does not matter.</p>

### Dataclasses for plain data

```python
from dataclasses import dataclass
from datetime import date

@dataclass
class Expense:
    label: str
    amount: float
    day: date
    paid: bool = False
```

You get `__init__`, a readable `__repr__` and `==` for free. Add `frozen=True` to make instances unchangeable.

### Context managers: with

`with` guarantees cleanup, even when an error happens inside the block.

```python
with open("out.txt", "w", encoding="utf-8") as f:
    f.write("done")
# the file is closed here, whatever happened
```

The same pattern closes database connections and releases locks.

### Exceptions: specific and early

```python
def parse_amount(text: str) -> float:
    try:
        return float(text)
    except ValueError:
        raise ValueError(f"Not a valid amount: {text!r}") from None
```

Catch the specific error you expect. A bare `except:` hides real bugs, including typos in your own code.

### Useful standard tools

| Tool | Use |
| --- | --- |
| `collections.Counter` | Count things: `Counter(words).most_common(3)` |
| `collections.defaultdict` | Group things: `defaultdict(list)` |
| `pathlib.Path` | Files and folders: `Path("data") / "a.csv"` |
| `f"{x:.2f}"` | Formatting numbers in strings |
| `sorted(items, key=lambda e: e.amount)` | Sorting by a field |

<details><summary>Check yourself: what does {e.category for e in expenses} build, and how is it different from a list comprehension?</summary>

A set of the distinct categories. Duplicates disappear and the order is not kept, while a list comprehension keeps every item in order.

</details>

### Common mistakes

- A mutable default argument: `def add(item, items=[])` shares one list across calls. Use `items=None` and create the list inside.
- `except Exception: pass`, which hides every error.
- Opening files without `with` or without `encoding`.

In one sentence: loop over things, use comprehensions and generators, dataclasses for data, with for cleanup, and specific exceptions.

## Key points

- Use enumerate and zip instead of indexes
- Comprehensions for simple transforms; loops when it gets complex
- Generators yield items one at a time and save memory
- Dataclasses give plain data classes for free
- with guarantees cleanup
- Catch specific exceptions; never a bare except
- Never use a mutable default argument

## Explain it back

Explain what a generator is, and when it is better than returning a list.

## Cards

Q: How do you loop with both the index and the item?
A: for i, item in enumerate(items)

Q: What does @dataclass generate?
A: __init__, __repr__ and __eq__ from the field list.

Q: What does yield do?
A: Returns one value and pauses the function until the next value is asked for.

Q: Why is def f(x, items=[]) a bug?
A: The same list is shared across all calls.

Q: What does with guarantee?
A: Cleanup, such as closing a file, even if an error happens.

Q: Which tool counts how often each item appears?
A: collections.Counter

## Quiz

### Which reads a 5 GB log file using little memory?
- [ ] lines = f.readlines()
- [x] A generator that yields one line at a time
- [ ] A list comprehension over the file

### What is wrong with `except: pass`?
- [ ] It is slow
- [x] It hides every error, including bugs in your own code
- [ ] It only works in Python 2

## Practice

1. Turn a list of `(label, amount, category)` tuples into Expense dataclasses, then print the total per category with a defaultdict.
   <details><summary>Solution</summary>`expenses = [Expense(l, a, c) for l, a, c in rows]`; `totals = defaultdict(float)`; `for e in expenses: totals[e.category] += e.amount`; then loop over `sorted(totals.items())` and print with `f"{cat}: {total:.2f}"`.</details>
