---
id: l1-py-loops
title: Loops (for, while)
lang: en
minutes: 30
tags: [python, l1, for, while, range]
prereqs: [l1-py-conditions]
---

## Learn

### range

`range(BI, BS, pas)` produces the integers from BI up to BS, **BS excluded**, with step `pas`.

| Call | Values |
| --- | --- |
| `range(5)` | 0 1 2 3 4 |
| `range(2, 6)` | 2 3 4 5 |
| `range(1, 10, 3)` | 1 4 7 |
| `range(5, 0, -1)` | 5 4 3 2 1 |

### for

`for` runs a block once for each value of a sequence. Use it when you know how many turns you need.

```python
n = int(input("n = "))
f = 1
for i in range(2, n + 1):
    f *= i
print(n, "! =", f)
```

### while

`while` repeats as long as a condition is true. Use it when you do not know the number of turns in advance. Something in the block must change the condition, or the loop never ends.

```python
# PGCD by Euclid: 38 and 64 give 2
a, b = 38, 64
while b != 0:
    a, b = b, a % b
print(a)
```

The course also computes the PGCD by differences: while `a != b`, replace the bigger one by the difference. For 27 and 15 this gives 3.

### break, continue, pass

- `break` leaves the loop at once. In nested loops it leaves only the **inner** loop.
- `continue` skips the rest of this turn and goes to the next one.
- `pass` does nothing. It fills a block that must not be empty.

### Checking an input with while True

```python
while True:
    n = int(input("Entier positif : "))
    if n > 0:
        break
```

The loop asks again until the value is right.

### Turning a for into a while

```python
for i in range(1, 6):        # same as
    print(i)

i = 1
while i < 6:
    print(i)
    i += 1
```

### Working on digits

`n % 10` gives the last digit and `n // 10` removes it. Most digit exercises in TP 2 use this loop:

```python
n = 14276
s = 0
while n > 0:
    d = n % 10
    if d % 2 == 0:
        s += d
    n //= 10
print(s)   # 2 + 6 + 4 = 12
```

### Sequences

For Un = 2·Un−1 + 1.5, keep one variable and update it each turn. For Un = 2·Un−1 + 3·Un−2, keep the two previous values and shift them: `u0, u1 = u1, 2*u1 + 3*u0`.

## Learn (beginner)

### for counts, while waits

A `for` is like climbing a staircase with a known number of steps. A `while` is like knocking on a door until someone opens: you do not know how many knocks it will take.

### The stop value is not included

`range(1, 5)` stops before 5: 1, 2, 3, 4. To go up to n, write `range(1, n + 1)`.

### Peeling a number

Take 4586. `4586 % 10` is 6, the last digit. `4586 // 10` is 458, the number without it. Repeat until nothing is left: you have seen every digit once, and counting the turns gives the number of digits (4).

### Check yourself

What does `range(10, 0, -3)` produce?

<details><summary>Answer</summary>

10, 7, 4, 1. It goes down by 3 and stops before 0.

</details>

### Common mistakes

- Forgetting to change the variable in a `while`, so it loops forever.
- Writing `range(1, n)` when you want to include n.
- Expecting `break` in an inner loop to stop the outer loop too.

### In one sentence

`for` walks a known sequence such as `range(BI, BS, pas)`, `while` repeats while a condition holds, and `break` leaves only its own loop.

## Key points

- `range(BI, BS, pas)` excludes BS; the step can be negative.
- `for` for a known number of turns, `while` for an unknown one.
- `break` leaves the innermost loop, `continue` jumps to the next turn, `pass` does nothing.
- `while True` with `break` checks a user input.
- `n % 10` is the last digit, `n // 10` removes it.

## Cards

Q: What does `range(1, 10, 3)` produce?
A: 1, 4, 7.

Q: In two nested loops, what does `break` in the inner loop do?
A: It leaves the inner loop only. The outer loop goes on.

Q: What is the difference between `continue` and `pass`?
A: `continue` skips to the next turn; `pass` does nothing and the block goes on.

Q: How do you get and remove the last digit of n?
A: `n % 10` gives it, `n // 10` removes it.

Q: What is the PGCD of 38 and 64?
A: 2.

Q: What does Sn = 1³ + 2³ + … + n³ give for n = 4?
A: 100 (and 3025 for n = 10).

Q: What is the usual way to ask again until an input is valid?
A: `while True:` with a `break` when the value is right.

Q: Mirror of 123?
A: 321, built with `m = m * 10 + n % 10` then `n //= 10`.

## Quiz

### How many times does `for i in range(3, 9, 2)` run?
- [ ] 2
- [x] 3
- [ ] 4
> 3, 5, 7. Nine is excluded.

### Which loop fits "read numbers until the user types 0"?
- [ ] for with range
- [x] while
- [ ] match
> The number of turns is not known in advance.

### Two nested `for` loops over `range(3)`; the inner one does `break` when `j == 1`, else prints `i, j`. What is printed?
- [ ] Only `0 0`
- [x] `0 0`, `1 0`, `2 0`
- [ ] Nothing
> `break` leaves the inner loop, so the outer loop still runs three times.

## Practice

1. Read numbers until 0 and print their sum, count and average. Input 5 3 2 10 0 gives 20, 4 and 5.0 (TP 2).
   <details><summary>Solution</summary>

   ```python
   s = 0
   k = 0
   x = int(input())
   while x != 0:
       s += x
       k += 1
       x = int(input())
   if k > 0:
       print(s, k, s / k)
   ```

   </details>

2. Print the sum of the factorials of the digits of n. For 27: 2! + 7! = 5042 (TP 2).
   <details><summary>Solution</summary>

   ```python
   n = int(input("n = "))
   s = 0
   while n > 0:
       d = n % 10
       f = 1
       for i in range(2, d + 1):
           f *= i
       s += f
       n //= 10
   print(s)
   ```

   </details>

3. Guessing game: the computer picks a number between 1 and 100 with `random.randint`, and the player guesses until right, with "plus grand" or "plus petit" hints.
   <details><summary>Solution</summary>

   ```python
   import random
   secret = random.randint(1, 100)
   essais = 0
   while True:
       g = int(input("Ton nombre : "))
       essais += 1
       if g < secret:
           print("plus grand")
       elif g > secret:
           print("plus petit")
       else:
           print("Bravo en", essais, "essais")
           break
   ```

   </details>
