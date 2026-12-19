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

<figure class="fig">
<svg viewBox="0 0 340 444" role="img" aria-label="How a for loop runs">
<rect class="f-box" x="70" y="2" width="200" height="66.25" rx="10"/>
<text class="f-s" x="170" y="27.6">start</text>
<text class="f-c" x="170" y="52.1">int i = 0</text>
<path class="f-line" d="M170,70.25 L170.0,87.2"/>
<polygon class="f-head" points="170.0,95.2 164.0,84.2 176.0,84.2"/>
<path class="f-a" d="M170,96.25 L292,138.25 L170,180.25 L48,138.25 Z"/>
<text class="f-xs" x="170" y="123.8">test</text>
<text class="f-c" x="170" y="147.5">i &lt; tab.length ?</text>
<path class="f-line" d="M170,181.25 L170.0,201.2"/>
<polygon class="f-head" points="170.0,209.2 164.0,198.2 176.0,198.2"/>
<text class="f-xs f-b f-l" x="180" y="198.8">yes</text>
<rect class="f-box" x="70" y="210.25" width="200" height="67.5" rx="10"/>
<text class="f-b" x="170" y="237.8">body</text>
<text class="f-s" x="170" y="261.9">the code to repeat</text>
<path class="f-line" d="M170,279.75 L170.0,294.8"/>
<polygon class="f-head" points="170.0,302.8 164.0,291.8 176.0,291.8"/>
<rect class="f-box" x="70" y="303.75" width="200" height="66.25" rx="10"/>
<text class="f-s" x="170" y="329.4">step</text>
<text class="f-c" x="170" y="353.9">i++</text>
<path class="f-line" d="M70,336.875 L22,336.875 L22,138.25 L39.0,138.2"/>
<polygon class="f-head" points="47.0,138.2 36.0,144.2 36.0,132.2"/>
<path class="f-line" d="M292,138.25 L320,138.25 L320,418 L279.0,418.0"/>
<polygon class="f-head" points="271.0,418.0 282.0,412.0 282.0,424.0"/>
<text class="f-xs f-b f-l" x="298" y="130.8">no</text>
<rect class="f-g" x="70" y="396" width="200" height="44" rx="10"/>
<text x="170" y="423.6">after the loop</text>
</svg>
</figure>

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
- The brackets may go after the type or after the name: `int[] t` and `int t[]` are the same. The slides add a trap: `int[] x, y[];` declares `x` as `int[]` and `y` as `int[][]`. With `x = new int[5]; y = new int[3][2];`, the lengths are 5, 3 and 2 for `y[0]`.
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

## Learn (beginner)

This version starts from zero. It shows how a program makes choices, how it repeats work, and how it keeps many values in one place. Trace every example with a pencil: that is exactly what exam questions ask.

### What you will be able to do

After this lesson you can:

1. write a choice with `if`, `else` and `switch`;
2. write a loop with `for`, `while` and `do ... while`;
3. trace a loop, pass by pass, and say what it prints;
4. create an array, fill it, and walk through it without going past the end;
5. explain why `int[] b = a;` does not copy an array.

### Step 1: changing the normal order

Normally Java runs the lines from top to bottom, each one once. Often that is not enough:

- sometimes a line must run **only if** something is true (a choice);
- sometimes a block must run **many times** (a loop).

The tools that do this are called **control structures**. The course sorts them into four kinds:

| Kind | Words | Used for |
| --- | --- | --- |
| Decision | `if ... else`, `switch` | choose a path |
| Loop | `for`, `while`, `do ... while` | repeat a block |
| Jump | `break`, `continue`, `return` | leave or skip |
| Exceptions | `try`, `catch`, `throw` | handle errors (a later lesson) |

### Step 2: choosing with if and else

`if` means "if". The condition goes in brackets, and must be `true` or `false`.

```java
int note = 14;
if (note >= 10) {
    System.out.println("Admis");
} else {
    System.out.println("Ajourné");
}
```

Line by line:

1. `if (note >= 10)` asks: is `note` at least 10? Here 14 >= 10 is `true`.
2. Because it is true, Java runs the first block and shows `Admis`.
3. `else` means "otherwise". Its block runs only when the condition is false. Here it is skipped.

With more than two cases, chain them with `else if`. Java tests them in order and runs **only the first** true one:

```java
if (i == j) {
    System.out.println("i equals j");
} else if (i > j) {
    System.out.println("i is greater than j");
} else {
    System.out.println("i is smaller than j");
}
```

Two rules:

- Compare with `==` (two signs). `if (x = 5)` is refused, because `x = 5` puts 5 in `x`, it does not ask a question.
- Always keep the braces `{ }`. Without them, only the very next line belongs to the `if`.

<details><summary>Try it: with i = 3 and j = 8, what does the chain above show?</summary>

`i is smaller than j`. `i == j` is false, `i > j` is false, so the last `else` runs.

</details>

### Step 3: choosing with switch

`switch` compares one value with a list of fixed values, like a menu.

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

How it works:

1. Java looks at the value of `i`.
2. It jumps to the `case` with that value. With `i = 1`, it jumps to `case 1:` and shows `One`.
3. `break` means "leave the switch now".
4. `default` is used when no case matches. With `i = 7`, it shows `Other`.

**The big trap: forgetting `break`.** Without it, Java does not stop. It keeps going into the next case and runs it too. This is called **falling through**.

```java
switch (i) {
    case 0:
        System.out.println("Zero");   // no break here
    case 1:
        System.out.println("Un");
        break;
}
```

With `i = 0`, it shows `Zero` and then `Un`.

The value tested can be an `int`, `short`, `byte`, `char`, or a `String`. It cannot be a `double`, a `boolean` or a `long`: use `if` for those. (The course slides list `boolean` and `long`, but the compiler refuses them.)

<details><summary>Try it: in the code with no break, what does i = 1 show?</summary>

Only `Un`. Java jumps straight to `case 1`, shows `Un`, then meets `break` and leaves.

</details>

### Step 4: repeating with for

A **loop** repeats a block. Use `for` when you know how many times.

```java
for (int i = 1; i <= 3; i++) {
    System.out.println("Pass " + i);
}
```

The brackets have three parts, separated by `;`:

| Part | Here | When it runs |
| --- | --- | --- |
| start | `int i = 1` | once, before everything |
| test | `i <= 3` | before every pass; if false, the loop ends |
| step | `i++` | after every pass |

Let us **trace** it, which means following it by hand:

| Pass | `i` at the start | Test `i <= 3` | Shows | `i` after `i++` |
| --- | --- | --- | --- | --- |
| 1 | 1 | true | `Pass 1` | 2 |
| 2 | 2 | true | `Pass 2` | 3 |
| 3 | 3 | true | `Pass 3` | 4 |
| end | 4 | false | (nothing) | |

The output is `Pass 1`, `Pass 2`, `Pass 3`, each on its own line.

<details><summary>Try it: how many times does for (int i = 0; i < 5; i++) run, and what are the values of i?</summary>

5 times, with `i` equal to 0, 1, 2, 3 and 4. When `i` reaches 5, the test `i < 5` is false.

</details>

### Step 5: repeating with while and do ... while

Use `while` when you do not know in advance how many times. It repeats **as long as** the condition is true.

```java
int n = 4521;
int somme = 0;
while (n > 0) {
    somme = somme + n % 10;   // add the last digit
    n = n / 10;               // remove the last digit
}
System.out.println(somme);    // 12
```

Trace (this is TP 2, exercise 2: the sum of the digits):

| Pass | `n` before | `n % 10` | `somme` after | `n` after |
| --- | --- | --- | --- | --- |
| 1 | 4521 | 1 | 1 | 452 |
| 2 | 452 | 2 | 3 | 45 |
| 3 | 45 | 5 | 8 | 4 |
| 4 | 4 | 4 | 12 | 0 |
| end | 0 | `n > 0` is false | | |

`while` tests **before** the block. If the test is false at once, the block runs zero times.

`do ... while` tests **after** the block. So the block always runs at least once:

```java
do {
    // ask for a number
} while (number < 0);   // ask again while it is negative
```

Note the `;` after the `while (...)` of a `do`.

<details><summary>Try it: int x = 10; while (x < 5) { x++; } What is x after?</summary>

Still 10. The test `10 < 5` is false at the start, so the block never runs.

</details>

### Step 6: leaving or skipping with break and continue

- `break` leaves the loop **at once**.
- `continue` skips the rest of **this pass** and goes to the next pass.

```java
for (int i = 1; i <= 10; i++) {
    if (i == 5) continue;
    if (i == 8) break;
    System.out.print(i + " ");
}
```

It shows `1 2 3 4 6 7 `. At `i = 5`, `continue` skips the print. At `i = 8`, `break` stops the loop, so 8, 9 and 10 are never shown.

When one loop is inside another, a plain `break` leaves only the inner one. To leave both, put a **label** (a name followed by `:`) before the outer loop, and write `break outer;`.

<details><summary>Try it: what does the loop show if you swap continue and break, so i == 5 breaks and i == 8 continues?</summary>

`1 2 3 4 `. The loop stops at 5, so it never reaches 8.

</details>

### Step 7: an array, a row of numbered boxes

A variable holds one value. An **array** holds many values of the **same type**, in a row of boxes. Each box has a number called its **index**. Indexes start at **0**.

```java
int[] t = new int[5];
t[0] = 10;
t[1] = 20;
```

Line by line:

1. `int[] t` declares a variable `t` that can point to an array of `int`. The `[]` means "array".
2. `new int[5]` creates the row of 5 boxes. Java fills them with `0`.
3. `t[0] = 10;` puts 10 in the first box. `t[1] = 20;` puts 20 in the second.

| Index | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| Value | 10 | 20 | 0 | 0 | 0 |

Important facts:

- `t.length` gives the number of boxes, here 5. It has no brackets.
- The last index is `t.length - 1`, here 4. There is no `t[5]`.
- Using `t[5]` stops the program with an `ArrayIndexOutOfBoundsException`.
- `new` fills with default values: `0` for numbers, `false` for `boolean`, `null` (nothing) for objects like `String`.
- You can create and fill in one line: `int[] jours = {31, 28, 31, 30};`.
- `int tab[10];` is refused. The size always goes after `new`.

<details><summary>Try it: String[] s = new String[3]; What is s.length, and what is in s[0]?</summary>

`s.length` is 3. `s[0]` holds `null`, because `String` is an object type and nothing was put there yet.

</details>

### Step 8: walking through an array

To do something with every box, use a `for` loop from 0 up to, but not including, `length`:

```java
int[] t = {4, 7, 1};
int sum = 0;
for (int i = 0; i < t.length; i++) {
    sum = sum + t[i];
}
System.out.println(sum);   // 12
```

| Pass | `i` | `t[i]` | `sum` after |
| --- | --- | --- | --- |
| 1 | 0 | 4 | 4 |
| 2 | 1 | 7 | 11 |
| 3 | 2 | 1 | 12 |

The test is `i < t.length`, never `i <= t.length`. With `<=`, the last pass would use `t[3]`, which does not exist.

When you do not need the index, the **for-each** loop is shorter. Read it as "for each value in t":

```java
for (int valeur : t) {
    sum = sum + valeur;
}
```

<details><summary>Try it: why does for (int i = 1; i < t.length; i++) give the wrong sum?</summary>

It starts at index 1, so it skips the first box `t[0]`. With `{4, 7, 1}` it gives 8 instead of 12.

</details>

### Step 9: two names for the same array

An array is an **object**. The variable does not hold the boxes. It holds an arrow pointing to them, called a **reference**.

```java
int[] a = {1, 2, 3};
int[] b = a;
b[0] = 9;
System.out.println(a[0]);   // 9
```

<figure class="fig">
<svg viewBox="0 0 340 195" role="img" aria-label="a and b point to the same boxes">
<rect class="f-box" x="78" y="2" width="64" height="42.75" rx="10"/>
<text class="f-c f-b" x="110" y="28.6">a</text>
<rect class="f-box" x="198" y="2" width="64" height="42.75" rx="10"/>
<text class="f-c f-b" x="230" y="28.6">b</text>
<path class="f-line" d="M110,48 L144.4,83.3"/>
<polygon class="f-head" points="150.0,89.0 138.0,85.3 146.6,76.9"/>
<path class="f-line" d="M230,48 L195.6,83.3"/>
<polygon class="f-head" points="190.0,89.0 193.4,76.9 202.0,85.3"/>
<rect class="f-a" x="80" y="90" width="60" height="48" rx="4"/>
<text class="f-c f-b" x="110" y="119.2">9</text>
<text class="f-c f-s" x="110" y="158.9">[0]</text>
<rect class="f-a" x="140" y="90" width="60" height="48" rx="4"/>
<text class="f-c f-b" x="170" y="119.2">2</text>
<text class="f-c f-s" x="170" y="158.9">[1]</text>
<rect class="f-a" x="200" y="90" width="60" height="48" rx="4"/>
<text class="f-c f-b" x="230" y="119.2">3</text>
<text class="f-c f-s" x="230" y="158.9">[2]</text>
<text class="f-s" x="170" y="186.9">one set of boxes</text>
</svg>
</figure>

<p class="caption">int[] b = a; copies the arrow, not the boxes. a and b reach the same boxes.</p>

So changing `b[0]` also changes what `a[0]` shows. For a real, separate copy, write `int[] b = a.clone();`.

For the same reason, `a == b` asks "do they point to the same boxes?", not "do they hold the same numbers?".

<details><summary>Try it: int[] a = {5, 6}; int[] b = a.clone(); b[0] = 0; What is a[0]?</summary>

`5`. `clone()` made new boxes, so changing `b` does not touch `a`.

</details>

### Step 10: arrays with rows and columns

`new int[2][4]` builds a table of 2 rows and 4 columns. It is an array of 2 arrays.

```java
int[][] m = new int[2][4];
m[1][3] = 7;   // row 1, column 3
```

| | col 0 | col 1 | col 2 | col 3 |
| --- | --- | --- | --- | --- |
| row 0 | 0 | 0 | 0 | 0 |
| row 1 | 0 | 0 | 0 | 7 |

`m.length` is 2 (the number of rows). `m[0].length` is 4 (the length of one row). To visit every box, put one loop inside another: the outer one for rows, the inner one for columns.

<details><summary>Try it: in int[][] m = new int[3][5], what are m.length and m[2].length?</summary>

`m.length` is 3, the rows. `m[2].length` is 5, the columns of row 2.

</details>

### Exam recipe: what does this loop print?

1. Draw a table with one column per variable, plus a column "shows".
2. Write the start values.
3. For each pass: check the test, run the body line by line, write what changes, then do the step.
4. Stop when the test is false. Do not forget passes stopped by `break` or skipped by `continue`.
5. Copy the "shows" column in order. Check spaces and new lines: `print` stays on the line, `println` goes to the next.

### Exam recipe: what does this switch print?

1. Find the `case` equal to the value. If none, go to `default`.
2. Run from there, line by line.
3. Keep going through the next cases until you meet a `break` or the end of the `switch`.

### Exam recipe: is this array code safe?

1. The valid indexes are 0 to `length - 1`.
2. A loop test must be `i < t.length`, not `<=`.
3. When a test reads `t[i]`, check `i < t.length` **first**: `(i < t.length && t[i] != 0)`. `&&` stops at the first false, so `t[i]` is then never read past the end.

### Exam-style exercise, solved slowly

**Task (TP 2, exercise 4).** Take an array of integers. Count how many elements are strictly negative, and find the largest element. Use `{3, -2, 8, -5, 0}`.

**Decision 1: what must we remember while walking?** Two things: a counter of negatives, and the largest value seen so far. So we need two variables.

**Decision 2: what start values?** The counter starts at 0. For the largest, start with the first box, `t[0]`. Do not start at 0: if all numbers were negative, 0 would wrongly win.

**Decision 3: what happens for each box?** If the value is below 0, add 1 to the counter. If it is bigger than the largest so far, it becomes the new largest.

```java
public class Exercice4 {
    public static void main(String[] args) {
        int[] t = {3, -2, 8, -5, 0};
        int negatifs = 0;
        int max = t[0];
        for (int i = 0; i < t.length; i++) {
            if (t[i] < 0) {
                negatifs++;
            }
            if (t[i] > max) {
                max = t[i];
            }
        }
        System.out.println("Négatifs : " + negatifs);
        System.out.println("Plus grand : " + max);
    }
}
```

**Trace.**

| `i` | `t[i]` | `t[i] < 0`? | `negatifs` | `t[i] > max`? | `max` |
| --- | --- | --- | --- | --- | --- |
| start | | | 0 | | 3 |
| 0 | 3 | no | 0 | no | 3 |
| 1 | -2 | yes | 1 | no | 3 |
| 2 | 8 | no | 1 | yes | 8 |
| 3 | -5 | yes | 2 | no | 8 |
| 4 | 0 | no | 2 | no | 8 |

**Check the result.** The program shows `Négatifs : 2` and `Plus grand : 8`. Correct: -2 and -5 are negative, and 8 is the largest.

### Remember this

- `if (condition) { } else { }`: compare with `==`.
- In a `switch`, every case needs `break`, or it falls into the next case.
- `for (start; test; step)`: the test runs before every pass.
- `while` may run 0 times. `do ... while` runs at least once.
- Array indexes go from 0 to `length - 1`. Loop with `i < t.length`.
- `int[] b = a;` copies the arrow, not the boxes. Use `clone()` for a real copy.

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

Q: What types do `x` and `y` have after `int[] x, y[];`?
A: `x` is an `int[]` and `y` is an `int[][]`.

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
