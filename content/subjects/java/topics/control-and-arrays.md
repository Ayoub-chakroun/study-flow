---
id: control-and-arrays
title: Control structures and arrays
lang: en
minutes: 25
tags: [java, chapter-2, control, arrays]
prereqs: [java-basics]
sources:
  - title: Chapitre 2, les bases du langage
    url: https://github.com/akilelkamel/POO-Java/blob/main/slides/chapter2.pdf
  - title: TP 2, les bases de programmation
    url: https://github.com/akilelkamel/POO-Java/blob/main/TPs/TP02.pdf
---

## Learn

Control structures stop the straight top-to-bottom flow of a program.

### Decisions

```java
if (i == j) { System.out.println("equal"); }
else if (i > j) { System.out.println("greater"); }
else { System.out.println("smaller"); }
```

`switch` works on integral types (`int`, `char`, `short`, `byte`, and enums). The `break` is needed, or execution falls through to the next case.

```java
switch (i) {
    case 0: System.out.println("Zero"); break;
    case 1: System.out.println("One");  break;
    default: System.out.println("Other");
}
```

### Loops

```java
for (int i = 0; i < tab.length; i++) { sum += tab[i]; }
while (cond) { ... }
do { ... } while (cond);   // runs at least once
```

- `break` leaves the loop. A labelled `break boucle_2;` leaves a named outer loop.
- `continue` skips the rest of this iteration.

### Arrays

An array stores elements of the same type. It is an object, so it is created in three steps: declare, allocate with `new`, then initialise.

```java
int[] t;                  // declare
t = new int[10];          // allocate (all zeros)
int[] days = {31, 28, 31};   // all three at once
int[][] m = new int[2][4];   // 2 rows, 4 columns
```

- Indexes start at 0 and end at `t.length - 1`.
- `int tab[10];` does not compile. The size goes in `new`.
- Going outside the range throws `ArrayIndexOutOfBoundsException`.

### Common mistakes

- Forgetting `break` in a `switch`.
- Writing `i <= t.length` in a loop, which is one step too far.

## Learn (beginner)

### Choosing a road

`if` is a fork in the road. If the condition is true you take the first road. Otherwise you take the `else` road. You can chain several forks with `else if`.

### switch is a menu

`switch` is like a menu with numbered dishes. Java jumps to the matching number. Without `break` it keeps eating the next dishes too. So end every case with `break`.

### Which loop?

- `for`: you know how many times. "Do this 10 times."
- `while`: you stop when something changes. "Keep going while there is money."
- `do ... while`: like `while`, but it always runs once before checking.

### Arrays are numbered lockers

An array is a row of lockers, all of the same kind. The first locker is number 0. A row of 5 lockers has numbers 0 to 4. `t.length` tells you how many there are.

Creating the row with `new int[5]` fills every locker with 0. The row exists, but you still choose what goes in each locker.

### Walking through an array

```java
int[] tab = {2, 5, -1, 4, 3};
float avg = 0;
for (int i = 0; i < tab.length; i++) avg += tab[i];
avg /= tab.length;   // 13 / 5 = 2.6
```

### Mistakes students make

- Starting at 1 instead of 0.
- Using `<=` with `length`.

### Check yourself

Which loop always runs at least once?

<details><summary>Answer</summary>

`do ... while`.

</details>

### In one sentence

Use `if` to choose, loops to repeat, and arrays to hold many values, counting from 0.

## Key points

- `if / else if / else`, and `switch` with `break`.
- `for`, `while`, and `do ... while` (runs at least once).
- `break` leaves a loop. `continue` skips to the next iteration.
- An array is an object. Create it with `new` or with `{ ... }`.
- Indexes run from 0 to `length - 1`.
- 2D arrays are arrays of arrays.

## Cards

Q: What happens if `break` is missing in a `switch` case?
A: Execution continues into the next case.

Q: Which loop always runs at least once?
A: `do ... while`.

Q: First and last index of an array `t`?
A: `0` and `t.length - 1`.

Q: What does `continue` do?
A: It skips the rest of the current iteration and goes to the next one.

Q: What does `new int[5]` contain?
A: Five zeros.

Q: How do you leave a nested loop from the inner one?
A: With a labelled `break`, such as `break outer;`.

Q: Exception for a bad index?
A: `ArrayIndexOutOfBoundsException`.

## Quiz

### What does this print? `for (int i = 1; i <= 10; i++) { if (i == 5) continue; if (i == 8) break; System.out.print(i + " "); }`
- [ ] `1 2 3 4 5 6 7 8`
- [x] `1 2 3 4 6 7`
- [ ] `1 2 3 4`
> 5 is skipped by `continue`. The loop stops at 8 before printing it.

### Which is a valid array creation?
- [ ] `int t[10];`
- [x] `int[] t = new int[10];`
- [ ] `int t = new int(10);`
> The size is given in `new`, never in the declaration.

### An array has 5 elements. Which index is out of range?
- [ ] 0
- [ ] 4
- [x] 5
> Valid indexes are 0 to 4.

### What is the default value of `new boolean[3]`?
- [ ] `true`
- [x] `false`
- [ ] `null`
> Boolean arrays start filled with `false`.

## Practice

1. Write a loop that prints the largest element of `int[] t`.
   <details><summary>Solution</summary>

   ```java
   int max = t[0];
   for (int i = 1; i < t.length; i++)
       if (t[i] > max) max = t[i];
   System.out.println(max);
   ```

   </details>

2. How many iterations does `int i = 0; do { i += 3; } while (i < 10);` make?
   <details><summary>Solution</summary>

   `i` takes the values 3, 6, 9, 12. The body runs 4 times.

   </details>
