---
id: python-basics
title: Python basics
lang: en
minutes: 20
tags: [python, variables, types, control]
---

## Learn

### Why Python

Python reads almost like English. You write less code than in Java or C. It is used for scripts, data work, AI and web back ends. You run a file with `python file.py`.

### Variables and types

A variable is created by assigning to it. No type is declared. The type belongs to the value.

| Type | Example |
| --- | --- |
| int | `7` |
| float | `3.5` |
| str | `"hello"` |
| bool | `True`, `False` |
| NoneType | `None` |

### Operators

- `/` always gives a float: `3/2` is `1.5`.
- `//` is integer division and `%` is the remainder: `7 // 2` is `3` and `7 % 3` is `1`.
- `//` rounds down: `-7 // 2` is `-4`.
- `**` is the power: `2 ** 10` is `1024`.
- `"ab" * 3` repeats the text: `"ababab"`.

### Indentation is the syntax

Python has no braces. A block is the lines indented under a line that ends with a colon.

```python
age = 20
if age >= 18:
    print("adult")
elif age > 12:
    print("teen")
else:
    print("child")
```

### Loops

```python
for i in range(2, 10, 3):   # start, stop (excluded), step
    print(i)                # 2, 5, 8

n = 3
while n > 0:
    n -= 1
```

`break` leaves the loop and `continue` skips to the next turn.

### Truthiness

Empty things count as False: `0`, `""`, `[]`, `None`. A non-empty list such as `[0]` counts as True.

## Learn (beginner)

### A labelled sticker

In Python a variable is a sticker you put on a value. `x = 5` sticks the label x on 5. Later `x = "hi"` moves the sticker to another value. This is why you never declare a type.

### Spaces matter

In other languages, braces tell the computer where a block ends. Python uses spaces instead. Think of a bullet list: the indented lines belong to the line above. Use four spaces everywhere.

### Two kinds of division

`7 / 2` gives `3.5`, the exact answer. `7 // 2` gives `3`, the whole part only. `7 % 2` gives `1`, what is left over. Picture sharing 7 sweets between 2 friends: 3 each and 1 left over.

### Check yourself

What does `"ab" * 3` give?

<details><summary>Answer</summary>

`"ababab"`. Multiplying a text repeats it.

</details>

### Common mistakes

- Mixing tabs and spaces gives an IndentationError.
- Forgetting the colon after `if`, `for` or `while`.
- Using `=` (assign) where you meant `==` (compare).

### In one sentence

Python needs no type declarations, uses indentation for blocks, and has `/` for exact division and `//` for whole division.

## Key points

- Types belong to values, not variables.
- `/` is exact, `//` rounds down, `%` is the remainder, `**` is the power.
- Blocks are made by indentation after a colon.
- `range(start, stop, step)` excludes stop.
- Empty values are falsy: `0`, `""`, `[]`, `None`.

## Cards

Q: Do you declare variable types in Python?
A: No. The type belongs to the value, and a name can point to any value.

Q: What does `7 // 2` give, and `-7 // 2`?
A: `3` and `-4`. Integer division rounds down.

Q: What does `3 / 2` give?
A: `1.5`. The `/` operator always returns a float.

Q: What does `range(2, 10, 3)` produce?
A: 2, 5, 8. The stop value 10 is excluded.

Q: How does Python mark a block of code?
A: By indentation after a line ending with a colon.

Q: What does `"ab" * 3` give?
A: `"ababab"`.

Q: Is `[0]` true or false in a condition?
A: True. Only an empty list is falsy.

## Quiz

### What is `7 % 3`?
- [ ] 2
- [x] 1
- [ ] 2.33
> 7 = 2 x 3 + 1, so the remainder is 1.

### What is `-7 // 2`?
- [ ] -3
- [x] -4
- [ ] -3.5
> Integer division rounds down, toward minus infinity.

### Which is falsy?
- [x] `""`
- [ ] `[0]`
- [ ] `"0"`
> Only empty values and zero count as False.

## Practice

1. Print the even numbers from 0 to 10.
   <details><summary>Solution</summary>

   ```python
   for i in range(0, 11, 2):
       print(i)
   ```

   </details>

2. Write code that tells if a number n is positive, negative or zero.
   <details><summary>Solution</summary>

   ```python
   if n > 0:
       print("positive")
   elif n < 0:
       print("negative")
   else:
       print("zero")
   ```

   </details>
