---
id: l1-py-types-operators
title: Variables, types and operators
lang: en
minutes: 25
tags: [python, l1, variables, types, operators]
---

## Learn

### Algorithm and program

An algorithm is the list of steps that solves a problem. A program is that algorithm written in a language the machine can run. Python is interpreted. You can type lines in the shell (`>>>`) and see each result at once, or save them in a `.py` file and run it.

### Variables

A variable is a name that points to a value. The name (identifier) follows these rules:

- letters, digits and `_` only, and it cannot start with a digit;
- case matters: `age` and `Age` are two different variables;
- it cannot be a keyword such as `if`, `for` or `True`. `help("keywords")` lists them.

In Python everything is an object, and `type(x)` tells you the type of the value. Typing is dynamic: the same name can hold an `int`, then a `str`.

```python
x = 5          # int
x = 2.5        # now a float
print(type(x)) # <class 'float'>
```

### Basic types and casting

| Type | Example | Cast |
| --- | --- | --- |
| int | `7`, `0b101`, `0o17`, `0xFF` | `int("12")`, `int("ff", 16)` |
| float | `3.5`, `2e3` | `float("3.5")` |
| bool | `True`, `False` | `bool(0)` is `False` |
| complex | `2+3j` | `complex(2, 3)` |
| str | `"abc"` | `str(12)` |

`bin()`, `oct()` and `hex()` write an int in base 2, 8 and 16.

### input and print

`input()` always returns a `str`. Cast it before doing maths:

```python
n = int(input("Donner un entier : "))
print("Le double est", 2 * n)
print(1, 2, 3, sep="-", end="!\n")   # 1-2-3!
```

`print()` itself returns `None`.

### Arithmetic operators

From the highest priority to the lowest: `**`, then the sign `-x`, then `*`, `/`, `//`, `%`, then `+` and `-`.

- `/` always gives a float: `15 / 2` is `7.5`.
- `//` is the integer division and `%` the remainder: `15 // 2` is `7`, `15 % 2` is `1`.
- They also work on floats: `1.75 // 0.5` is `3.0` and `1.75 % 0.5` is `0.25`.
- `2**1/2` is `1.0`, because `**` runs before `/`.
- `divmod(15, 2)` gives both at once: `(7, 1)`.
- `pow(x, y, z)` computes `x**y % z`.

Mixing types: an `int` with a `float` gives a `float`, and a `complex` wins over both. The course calls floats "contagious".

Compound assignment: `x += 1`, `x -= 2`, `x *= 3`, `x /= 2`, `x //= 2`, `x %= 2`, `x **= 2`.

### The math module and complex numbers

```python
import math
r, h = 2, 5
v = math.pi * r**2 * h     # volume of a cylinder
z = 3 + 4j
print(z.real, z.imag, z.conjugate(), abs(z))   # 3.0 4.0 (3-4j) 5.0
```

For functions on complex numbers (square root of a negative number, for example) use `import cmath`.

### Watch out

- The course slide says `2**3` gives `8.0`. In Python it gives `8`, an int. Only a float operand, as in `2.0**3`, gives `8.0`.
- Do not compare numbers with `is`. Use `==`. `is` checks if two names point to the same object, and for numbers the answer depends on the interpreter.

## Learn (beginner)

### A name on a box

Think of `x = 5` as writing the label x on a box that holds 5. If you write `x = "hello"` next, the label moves to a new box. Python never asks you for the type: it looks at what is in the box.

### Why input needs int()

Everything you type on the keyboard arrives as text. If you type `12`, Python sees the two characters "1" and "2". `int("12")` turns that text into the number 12. Without it, `"12" + "3"` gives `"123"`, not 15.

### Two divisions

Share 15 sweets between 2 friends. Each gets `15 // 2 = 7` sweets, and `15 % 2 = 1` sweet is left. If you cut the last sweet in two, each gets `15 / 2 = 7.5`.

### Check yourself

What does `print(2**1/2)` show?

<details><summary>Answer</summary>

`1.0`. The power runs first (`2**1` is 2), then `/` gives a float.

</details>

### Common mistakes

- Forgetting `int()` around `input()`.
- Starting a variable name with a digit, such as `1x`.
- Writing `x = = 5` or `=` when you mean the comparison `==`.

### In one sentence

A variable names a value whose type Python finds alone, `input()` gives text, and `**` runs before `* / // %`, then `+ -`.

## Key points

- Identifiers: letters, digits, `_`, no digit first, no keyword, case-sensitive.
- `input()` returns a `str`; cast with `int()` or `float()`.
- Priority: `**`, sign, `* / // %`, `+ -`.
- `/` gives a float; `//` and `%` give the quotient and remainder.
- int with float gives float; complex wins over both.
- `int("ff", 16)` reads a number in another base; `bin`, `oct`, `hex` write one.

## Cards

Q: What type does `input()` return?
A: Always `str`. Cast it with `int()` or `float()` to compute.

Q: What are `15 // 2` and `15 % 2`?
A: `7` and `1`: the quotient and the remainder.

Q: What does `2**1/2` give?
A: `1.0`. `**` runs first, then `/` gives a float.

Q: What do `1.75 // 0.5` and `1.75 % 0.5` give?
A: `3.0` and `0.25`.

Q: What type is `3 + 2.0`?
A: `float`. A float in the operation makes the result a float.

Q: Which names are valid: `2x`, `_x`, `for`, `Age`?
A: `_x` and `Age`. A name cannot start with a digit or be a keyword.

Q: What does `divmod(15, 2)` return?
A: The tuple `(7, 1)`: quotient and remainder.

Q: What does `int("ff", 16)` give?
A: `255`. The second argument is the base.

Q: What does `print(1, 2, 3, sep="-")` show?
A: `1-2-3`.

Q: What does `abs(3+4j)` give?
A: `5.0`, the modulus of the complex number.

## Quiz

### What is the type of `x` after `x = input()` when you type 12?
- [ ] int
- [x] str
- [ ] float
> `input()` always gives text.

### What does `2**3` give in Python?
- [x] 8
- [ ] 8.0
- [ ] 6
> Two ints give an int. The slide's `8.0` would need a float such as `2.0**3`.

### Which operator runs first in `a + b * c ** d`?
- [ ] `+`
- [ ] `*`
- [x] `**`
> The power has the highest priority.

### What does `7 / 7` give?
- [ ] 1
- [x] 1.0
- [ ] True
> `/` always returns a float.

## Practice

1. Ask for a radius and a height, and print the volume of the cylinder (π r² h).
   <details><summary>Solution</summary>

   ```python
   import math
   r = float(input("Rayon : "))
   h = float(input("Hauteur : "))
   print("Volume :", math.pi * r**2 * h)
   ```

   </details>

2. Read two integers and print their sum and their product (TP 1).
   <details><summary>Solution</summary>

   ```python
   a = int(input("a = "))
   b = int(input("b = "))
   print("Somme :", a + b)
   print("Produit :", a * b)
   ```

   </details>

3. Read a number of seconds and print it as minutes and seconds.
   <details><summary>Solution</summary>

   ```python
   s = int(input("Secondes : "))
   m, r = divmod(s, 60)
   print(m, "min", r, "s")
   ```

   </details>
