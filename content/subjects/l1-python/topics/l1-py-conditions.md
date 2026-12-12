---
id: l1-py-conditions
title: Comparisons, logic and conditions
lang: en
minutes: 25
tags: [python, l1, bool, if, match]
prereqs: [l1-py-types-operators]
---

## Learn

### Comparison operators

`==`, `!=`, `<`, `<=`, `>`, `>=` give a `bool`. Comparisons can be chained: `a <= b != c` means `a <= b and b != c`, and `0 < x < 10` reads like maths.

Strings are compared letter by letter with their codes (`ord`). `ord('a')` is 97 and `ord('A')` is 65, so `'abc' < 'ABC'` is `False`.

Complex numbers have no order: `(1+2j) >= (2+1j)` raises a `TypeError`. Only `==` and `!=` work on them.

`is` and `is not` check if two names point to the same object. Use them with `None` (`x is None`), not to compare numbers.

### Logical operators

Priority: `not`, then `and`, then `or`.

```python
print(True or True and False)   # True: and runs first
print(not 0 or 0)               # True
```

### None and truth values

`None` is the only value of type `NoneType`. It means "nothing". Functions that change a list in place, such as `list.sort()` or `list.append()`, return `None`, and so does `print()`.

`bool(x)` is `False` for `0`, `0.0`, `0j`, `""`, `[]`, `()`, `{}`, `set()` and `None`. Everything else is `True`.

### if, elif, else

```python
moy = float(input("Moyenne : "))
if moy >= 16:
    print("Très bien")
elif moy >= 14:
    print("Bien")
elif moy >= 12:
    print("Assez bien")
elif moy >= 10:
    print("Passable")
else:
    print("Ajourné")
```

The block under each line ending with `:` is indented. Python checks the conditions from top to bottom and runs only the first true one.

### match / case

`match` compares one value with several patterns. `|` means "or", and `_` catches everything else.

```python
c = input("Initiale de la saison : ")
match c:
    case "a" | "A":
        print("Automne")
    case "h" | "H":
        print("Hiver")
    case "p" | "P":
        print("Printemps")
    case "e" | "E":
        print("Été")
    case _:
        print("Pas de saison")
```

### Second-degree equation (TP 1)

For a x² + b x + c = 0 with a ≠ 0, compute Δ = b² − 4ac.

- Δ > 0: two real roots (−b ± √Δ) / 2a.
- Δ = 0: one double root −b / 2a.
- Δ < 0: no real root, but two complex roots (−b ± i√−Δ) / 2a. `cmath.sqrt(delta)` gives them directly.

## Learn (beginner)

### A fork in the road

An `if` is a fork: if the sign says yes, go left, otherwise go right. `elif` adds more roads. Python takes the first road whose sign says yes and ignores the others.

### and, or, not in daily life

"I go out if it is sunny **and** I am free": both must be true. "I take an umbrella if it rains **or** it might rain": one is enough. `not` flips the answer.

### Why 'abc' < 'ABC' is False

Each character has a number. Capital letters come first (A is 65), small letters later (a is 97). Python compares the first letters: 97 < 65 is false, so the answer is `False`.

### Check yourself

What does `True or True and False` give?

<details><summary>Answer</summary>

`True`. `and` runs first (`True and False` is `False`), then `True or False` is `True`.

</details>

### Common mistakes

- Writing `=` instead of `==` in a condition.
- Forgetting the `:` after `if`, `elif`, `else` or `case`.
- Writing `x == 1 or 2`. It is always true; write `x == 1 or x == 2`.

### In one sentence

Conditions give a bool, `not` comes before `and` which comes before `or`, and Python runs only the first true branch of an `if` or `match`.

## Key points

- Comparisons chain: `a <= b != c` is `a <= b and b != c`.
- Strings compare by character code; capitals are smaller than small letters.
- Complex numbers cannot be ordered (TypeError).
- Priority: `not`, `and`, `or`.
- `None` is falsy, and so are zero and empty containers.
- `match` uses `|` for several values and `_` for the default case.

## Cards

Q: What does `'abc' < 'ABC'` give, and why?
A: `False`. `ord('a')` is 97 and `ord('A')` is 65.

Q: What does `a <= b != c` mean?
A: `a <= b and b != c`.

Q: What happens with `(1+2j) >= (2+1j)`?
A: A `TypeError`. Complex numbers have no order.

Q: In what order do `not`, `and`, `or` run?
A: `not` first, then `and`, then `or`.

Q: What does `[3, 1, 2].sort()` return?
A: `None`. It sorts the list in place.

Q: Name four falsy values.
A: `0`, `""`, `[]` and `None` (also `0.0`, `()`, `{}`, `set()`).

Q: In `match`, what do `|` and `_` mean?
A: `|` joins several patterns ("or"); `_` matches anything else.

Q: What is Δ and what does Δ < 0 mean for a x² + b x + c = 0?
A: Δ = b² − 4ac. If Δ < 0 there is no real root, only two complex roots.

## Quiz

### What does `not 0 or 0` give?
- [x] True
- [ ] False
- [ ] 0
> `not 0` is `True`, and `True or 0` is `True`.

### Which test is right to check for None?
- [ ] `x == "None"`
- [x] `x is None`
- [ ] `x = None`
> `None` is a single object, so `is` is the usual test.

### What is printed for c = "k" in the season program?
- [ ] Automne
- [ ] An error
- [x] Pas de saison
> No case matches, so `_` runs.

## Practice

1. Read an integer and say if it is even or odd (TP 1).
   <details><summary>Solution</summary>

   ```python
   n = int(input("n = "))
   if n % 2 == 0:
       print("pair")
   else:
       print("impair")
   ```

   </details>

2. Write a small calculator: read two numbers and an operator (+, -, *, /) and print the result. Refuse a division by zero (TP 1).
   <details><summary>Solution</summary>

   ```python
   a = float(input("a = "))
   b = float(input("b = "))
   op = input("Opérateur : ")
   match op:
       case "+":
           print(a + b)
       case "-":
           print(a - b)
       case "*":
           print(a * b)
       case "/":
           if b == 0:
               print("Division par zéro impossible")
           else:
               print(a / b)
       case _:
           print("Opérateur inconnu")
   ```

   </details>

3. Solve a x² + b x + c = 0 in R, then in C (TP 1).
   <details><summary>Solution</summary>

   ```python
   import math
   a = float(input("a = "))
   b = float(input("b = "))
   c = float(input("c = "))
   d = b**2 - 4*a*c
   if d > 0:
       print((-b - math.sqrt(d)) / (2*a), (-b + math.sqrt(d)) / (2*a))
   elif d == 0:
       print(-b / (2*a))
   else:
       r = math.sqrt(-d) / (2*a)
       print(complex(-b / (2*a), -r), complex(-b / (2*a), r))
   ```

   </details>
