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

A program runs its instructions from top to bottom. **Control structures** change that: they choose between paths, or repeat a block. **Arrays** store many values of the same type under one name. Together they solve most exercises in TP 2.

The course groups control structures into four kinds:

| Kind | Keywords |
| --- | --- |
| Decision | `if ... else`, `switch ... case` |
| Loop | `for`, `while`, `do ... while` |
| Jump | `break`, `continue`, `return`, labels |
| Exceptions | `try ... catch ... finally`, `throw` (a later lesson) |

### Decisions with if

```java
if (i == j) {
    System.out.println("i equals j");
} else if (i > j) {
    System.out.println("i is greater than j");
} else {
    System.out.println("i is smaller than j");
}
```

Java tests the conditions in order and runs only the first block whose condition is true. The condition must be a `boolean`: `if (x = 5)` does not compile, unlike in C.

Braces are optional for a single instruction, but then only that one line belongs to the `if`. Keep the braces, and the code says what it means.

### Decisions with switch

`switch` compares one value with a list of constants.

```java
switch (i) {
    case 0:
        System.out.println("Zero");
        break;
    case 1:
        System.out.println("One");
        break;
    default:
        System.out.println("Other");
}
```

Each `break` ends the `switch`. Without it, execution **falls through** into the next case and runs it too. With `i = 0` and no `break` after case 0, this code prints both "Zero" and "One".

The value tested can be a `byte`, `short`, `char`, `int`, an enum, or a `String` (since Java 7). The slides also list `boolean` and `long`, but the compiler refuses both. Use `if` for those.

### Loops

```java
for (int i = 0; i < tab.length; i++) { ... }   // known number of steps
while (condition) { ... }                      // may run 0 times
do { ... } while (condition);                  // runs at least once
```

A `for` loop runs the start (`int i = 0`) once. Then it repeats the test, the body and the step (`i++`) until the test is false.

```mermaid
flowchart TD
  A["start: int i = 0"] --> B{"test: i < tab.length?"}
  B -- yes --> C[body]
  C --> D["step: i++"]
  D --> B
  B -- no --> E[after the loop]
```

<p class="caption">The test runs before every pass. If it is false at the start, the body never runs.</p>

`do ... while` puts the test after the body, so the body runs at least once. Use it when you must act before you can check, such as reading input until it is valid.

### break, continue and labels

- `break` leaves the loop at once.
- `continue` skips the rest of this pass and goes to the next one.

```java
int x = 0;
while (x < 10) {
    x++;
    if (x == 5) continue;
    System.out.print(x + " ");
}
// prints 1 2 3 4 6 7 8 9 10
```

In nested loops, a plain `break` only leaves the inner one. Put a **label** before the outer loop to leave it from inside: `break outer;` exits both, and `continue outer;` jumps to the next pass of the outer loop.

<details><summary>Check yourself: with i = 0, what does a switch print if case 0 prints "Zero" with no break, and case 1 prints "Un" then breaks?</summary>

`Zero Un`. Case 0 matches, and without a `break` the execution falls into case 1, which prints "Un" and then stops.

</details>

### Arrays: declare, allocate, fill

An array holds elements of one type, side by side. In Java an array is an **object**, so it is built in three steps.

```java
int[] t;                 // 1. declare: t can point to an int array
t = new int[5];          // 2. allocate: 5 boxes, all set to 0
t[0] = 10;               // 3. fill, one element at a time

int[] jours = {31, 28, 31, 30};             // all three steps at once
String[] noms = {"lundi", "mardi"};
```

- Indexes run from 0 to `t.length - 1`. `length` is a field, so it has no brackets: `t.length`, not `t.length()`.
- `new` fills the array with default values: `0` for numbers, `false` for `boolean`, and `null` for objects such as `String`.
- `int tab[10];` does not compile. The size goes after `new`, never in the declaration.
- Reading outside the range stops the program with an `ArrayIndexOutOfBoundsException`.

To visit every element, use a counter, or the **for-each** loop when you do not need the index:

```java
int sum = 0;
for (int valeur : t) {   // valeur takes each element in turn
    sum += valeur;
}
```

### Arrays are references

The variable holds an arrow to the array, not the array itself. Copying the variable copies the arrow, so both names reach the same boxes.

```java
int[] a = {1, 2, 3};
int[] b = a;     // b points to the same array
b[0] = 9;
System.out.println(a[0]);   // 9
```

To get a real copy, use `a.clone()` or copy element by element. For the same reason, `a == b` tests whether two variables point to the same array, not whether the contents are equal.

### Two-dimensional arrays

`new int[2][4]` builds an array of 2 rows, where each row is an array of 4 `int`. So `m.length` is 2 (the rows) and `m[0].length` is 4 (the columns).

```java
int[][] m = new int[2][4];
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[i].length; j++) {
        m[i][j] = i + j;
    }
}
```

Rows can even have different lengths: `{{1}, {2, 3}, {4, 5, 6}}` is a valid triangle.

<details><summary>Check yourself: after int[] b = a; b[1] = 0; what is a[1]?</summary>

`0`. `a` and `b` point to the same array, so a change through one name shows through the other.

</details>

### Worked example: merge two sorted arrays

TP 2, exercise 5: one array holds the first 10 even numbers, another the first 10 odd numbers. Build one array of the 20 numbers in increasing order.

1. **Prepare.** Make a result array of size 20, and one index for each input array: `ie` for the evens, `io` for the odds. Both start at 0.
2. **Pick the smaller.** At each step, compare `odd[io]` and `even[ie]`. Copy the smaller one into the result and move that index forward.
3. **Handle the end.** When one array is used up, take the rest from the other. The test `ie >= even.length` covers that.

```java
int[] even = {2, 4, 6, 8, 10, 12, 14, 16, 18, 20};
int[] odd  = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19};
int[] res = new int[20];
int ie = 0, io = 0;
for (int k = 0; k < res.length; k++) {
    if (io < odd.length && (ie >= even.length || odd[io] < even[ie])) {
        res[k] = odd[io++];
    } else {
        res[k] = even[ie++];
    }
}
// res = 1, 2, 3, ..., 20
```

`odd[io++]` reads the element first, then moves the index, which is the post-increment from the last lesson. Merging never needs sorting, since both inputs are already in order.

### Common mistakes

- **No `break` in a `switch` case.** Execution falls into the next case.
- **`i <= t.length` in a loop.** The last valid index is `t.length - 1`, so this goes one step too far.
- **Testing the element before the index.** The slides search with `while ((tab[i] != 0) && (i < tab.length))`. If no zero exists, `tab[i]` runs past the end. Test `i < tab.length` first, because `&&` stops at the first false.
- **`int tab[10];`.** The size goes in `new`.
- **Thinking `b = a` copies an array.** It copies the reference. Use `clone()`.
- **`t.length()` for an array.** Arrays use the field `length`. `length()` is for `String`.

### In one sentence

`if` and `switch` choose, `for`, `while` and `do ... while` repeat, and an array is an object of fixed size whose indexes run from 0 to `length - 1`.

## Key points

- `if / else if / else`, and `switch` with `break`.
- `for`, `while`, and `do ... while` (runs at least once).
- `break` leaves a loop. `continue` skips to the next iteration.
- An array is an object. Create it with `new` or with `{ ... }`.
- Indexes run from 0 to `length - 1`.
- 2D arrays are arrays of arrays.
- An array variable is a reference: `b = a` shares the array, `a.clone()` copies it.
- `switch` accepts `byte`, `short`, `char`, `int`, enums and `String`, not `long` or `boolean`.
- In `a && b`, `b` is not evaluated when `a` is false, so test the index first.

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

Q: Default values in a new array?
A: `0` for numbers, `false` for `boolean`, `null` for objects.

Q: After `int[] b = a; b[0] = 9;`, what is `a[0]`?
A: `9`. Both variables point to the same array.

Q: How do you copy an array `a` into a new array?
A: `int[] b = a.clone();`, or copy element by element.

Q: For `int[][] m = new int[2][4]`, what are `m.length` and `m[0].length`?
A: 2 (rows) and 4 (columns).

Q: Write a for-each loop over `int[] t`.
A: `for (int v : t) { ... }`

Q: Can `switch` test a `String`?
A: Yes, since Java 7. It cannot test a `long` or a `boolean`.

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

### `int[] a = {1, 2, 3}; int[] b = a; b[2] = 0;` What is `a[2]`?
- [ ] 3
- [x] 0
- [ ] A compile error
> `b = a` copies the reference, so both names reach the same array.

### Which loop header can crash on an array with no zero in it?
- [ ] `while (i < t.length && t[i] != 0)`
- [x] `while (t[i] != 0 && i < t.length)`
- [ ] `for (int v : t)`
> The element is read before the index is checked.

### Which value cannot be tested by a `switch`?
- [ ] A `String`
- [ ] A `char`
- [x] A `long`
> `switch` accepts `byte`, `short`, `char`, `int`, enums and `String`.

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

3. (TP 2) For `int[] t = {5, -2, 8, -1, 3}`, count the strictly negative elements and find the largest one in a single loop.
   <details><summary>Solution</summary>

   ```java
   int neg = 0;
   int max = t[0];
   for (int v : t) {
       if (v < 0) neg++;
       if (v > max) max = v;
   }
   System.out.println(neg + " " + max);   // 2 8
   ```

   Start `max` at `t[0]`, not at 0. With only negative numbers, 0 would be a wrong answer.

   </details>

4. (TP 2) Write a static method `pgcd(int a, int b)` with Euclid's algorithm: `pgcd(a, b) = pgcd(b, a % b)`, and `pgcd(a, 0) = a`. Write it with a loop, then recursively.
   <details><summary>Solution</summary>

   ```java
   static int pgcd(int a, int b) {
       a = Math.abs(a);
       b = Math.abs(b);
       while (b != 0) {
           int r = a % b;
           a = b;
           b = r;
       }
       return a;
   }

   static int pgcdRec(int a, int b) {
       return b == 0 ? a : pgcdRec(b, a % b);
   }
   ```

   For 48 and 18: (48, 18), (18, 12), (12, 6), (6, 0), so the answer is 6.

   </details>

5. What does this print?

   ```java
   outer:
   for (int p = 0; p < 3; p++) {
       for (int q = 0; q < 3; q++) {
           if (q == 2) continue outer;
           if (p == 2) break outer;
           System.out.print(p + "" + q + " ");
       }
   }
   ```

   <details><summary>Solution</summary>

   `00 01 10 11`. Each row stops at `q == 2` and moves to the next `p`. When `p` reaches 2, the first test with `q == 0` breaks out of both loops.

   </details>
