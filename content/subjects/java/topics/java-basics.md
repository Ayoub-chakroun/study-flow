---
id: java-basics
title: Types, operators and conversion
lang: en
minutes: 25
tags: [java, chapter-2, types]
prereqs: [oop-idea]
sources:
  - title: Chapitre 2, les bases du langage
    url: https://github.com/akilelkamel/POO-Java/blob/main/slides/chapter2.pdf
  - title: TP 2, les bases de programmation
    url: https://github.com/akilelkamel/POO-Java/blob/main/TPs/TP02.pdf
---

## Learn

Java checks types before your program runs. This lesson covers the types Java offers, the operators that combine values, and the conversions between types. These are the rules behind most "what does this print?" exam questions.

### The rules of writing

- Every instruction ends with `;`. A block of instructions sits between `{` and `}`.
- Comments: `// one line`, `/* several lines */`, and `/** documentation */`, which `javadoc` collects into HTML pages.
- A name (an **identifier**) starts with a letter or `_`. It cannot be a reserved word like `class` or `int`.

The naming conventions from the course: `uneVariableEntiere` for variables and methods, `MaClasse` for classes and interfaces, `LONGUEUR_MAX` for constants.

### Java is strongly typed

Every variable and every expression has a type, fixed when the code compiles. The compiler refuses `int x = "hello";` before the program ever runs.

Java types fall into two families:

```mermaid
flowchart TD
  T[Java types] --> P[Primitive types]
  T --> R[Reference types]
  P --> B[boolean]
  P --> N[numeric]
  N --> I["integers: byte, short, int, long, char"]
  N --> F["decimals: float, double"]
  R --> A[arrays]
  R --> C["classes, such as String"]
```

<p class="caption">char counts as an integer type: it stores the number of a Unicode character.</p>

### The eight primitive types

| Type | Holds | Example |
| --- | --- | --- |
| `boolean` | `true` or `false` | `boolean b = true;` |
| `byte` | integer, 8 bits (-128 to 127) | `byte x = 12;` |
| `short` | integer, 16 bits (-32768 to 32767) | `short x = 32;` |
| `int` | integer, 32 bits | `int x = 12;` |
| `long` | integer, 64 bits | `long x = 200L;` |
| `float` | decimal, 32 bits | `float f = 23.233F;` |
| `double` | decimal, 64 bits | `double d = 23.2323;` |
| `char` | one Unicode character, 16 bits | `char c = 'a';` |

The way a value is written (a **literal**) has a type too. `12` is an `int` and `23.2` is a `double`. That is why `long` needs `200L` for big values and `float` needs the `F`: `float f = 23.2;` does not compile.

Some literals look odd. `012` starts with a zero, so it is read in base 8 and equals 10. The three literals `'a'`, `'\u0061'` and `(char) 97` all give the same letter.

A value that does not fit is refused: `short x = 33000;` does not compile. Add `final` to make a **constant** that cannot be reassigned: `final double PI = 3.14159;`.

### Reference types

Arrays and classes are **reference types**. The variable does not hold the object itself. It holds a reference, a kind of arrow to an object created with `new`.

```java
String str1;                       // declared, no value yet
String str2 = null;                // points to nothing, on purpose
String pays = new String("France"); // points to a String object
String ville = "Monastir";         // shorter form for strings
```

`String` starts with a capital letter because it is a class, not a primitive type. The next lessons build your own classes, which are reference types too.

<details><summary>Check yourself: does float f = 1.5; compile?</summary>

No. `1.5` is a `double` literal, and going from `double` to `float` can lose precision. Write `1.5F` or `1.5f`.

</details>

### Operators

**Arithmetic.** `+ - * / %`, and the short forms `+= -= *= /= %=`. `x += 2` means `x = x + 2`.

The most tested rule: **dividing two integers drops the decimal part**. `7 / 2` is `3`, and `7 % 2` (the remainder) is `1`. As soon as one side is a decimal, the result is a decimal: `7 / 2.0` is `3.5`.

**Increment.** `++` and `--` add or remove 1. The place of the operator matters when the value is used in the same instruction.

```java
int j = 5;
int i = j++;   // i = 5, then j = 6   (post-increment: use, then add)
int k = ++j;   // j = 7, then k = 7   (pre-increment: add, then use)
```

**Comparison.** `== != < > <= >=` give a `boolean`. **Logic.** `!` (not), `&&` (and), `||` (or), `^` (exclusive or). `&&` and `||` stop early: in `a && b`, if `a` is false, `b` is never evaluated.

**Ternary.** `a = (v == 2) ? 1 : 0;` gives `a` the value 1 if `v` is 2, and 0 otherwise. It is an `if` that returns a value.

**Shifts.** `i >> k` divides a positive `i` by $2^k$. `i << k` multiplies by $2^k$. So `20 >> 2` is 5 and `3 << 2` is 12.

**Strings.** `+` joins strings, and Java reads it from left to right. `"1" + 2 + 3` gives `"123"`, but `1 + 2 + "3"` gives `"33"`: the numbers are added before a string appears.

<details><summary>Check yourself: what is 9 / 2 * 2.0?</summary>

`8.0`. Java works from left to right: `9 / 2` is the integer division `4`, then `4 * 2.0` is `8.0`.

</details>

### Conversion between types

Numeric types form a ladder, from poorest to richest:

`byte < short < int < long < float < double`

- **Implicit conversion** happens on its own when going up the ladder. It happens in an assignment, in a calculation and when passing an argument. `double d = 3;` stores `3.0`, and `int i = 'A';` stores 65.
- **Explicit conversion** (a **cast**) is needed to go down. Write the target type in brackets. It may lose information: `(int) 2.9` is `2`, because the decimal part is cut, not rounded.

In a calculation, Java first converts both sides to the richer type. Small types also go up to `int` before any arithmetic. That is why this fails:

```java
byte b = 10;
b = b + 1;   // compile error: b + 1 is an int
b += 1;      // fine: += casts back to byte on its own
```

### Reading the keyboard

TP 2 reads input with the `Scanner` class, from the package `java.util`.

```java
import java.util.Scanner;

public class Lecture {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Entrez un entier : ");
        int n = sc.nextInt();          // reads an int
        double note = sc.nextDouble(); // reads a double
        sc.close();
    }
}
```

`nextLine()` reads a whole line of text. Careful after `nextInt()`: the Enter key is still waiting, so the next `nextLine()` returns an empty string. Call `sc.nextLine();` once to skip it.

### Worked example: a conversion trap from TP 2

TP 2 asks to convert Celsius to Fahrenheit with $F = \frac{9}{5} \times C + 32$. The direct translation gives a wrong answer.

```java
double c = 100;
double f = (9 / 5) * c + 32;   // 132.0, wrong
```

1. **Evaluate the brackets first.** `9 / 5` has two `int` values, so it is an integer division: the result is `1`, not `1.8`.
2. **Follow the rest.** `1 * 100.0 + 32` gives `132.0`. The answer should be `212.0`.
3. **Fix it.** Make one side a decimal before dividing: `9.0 / 5`, or `(double) 9 / 5`.

```java
double f = 9.0 / 5 * c + 32;   // 212.0, right
```

The same tools split a number of seconds into days, hours, minutes and seconds (TP 2, exercise 7). Here integer division is exactly what you want.

```java
int s = 567231;
int jours = s / 86400;            // 6
int heures = (s % 86400) / 3600;  // 13
int minutes = (s % 3600) / 60;    // 33
int secondes = s % 60;            // 51
```

### Common mistakes

- **Dividing two `int` values and expecting decimals.** `(9 / 5)` is `1`. Make one operand a `double`.
- **Thinking a cast rounds.** `(int) 2.9` is `2`. Use `Math.round` to round.
- **Forgetting `F` or `L`.** `float f = 2.5;` does not compile, and a huge number needs `L` to be a `long`.
- **`b = b + 1` with a `byte` or `short`.** The sum is an `int`. Use a cast or `+=`.
- **Mixing `j++` and `++j`** when the value is used in the same line.
- **`nextLine()` right after `nextInt()`.** It returns the empty rest of the line.

### In one sentence

Every Java value has a type, integer division drops decimals, going up the type ladder is automatic, and going down needs a cast that cuts.

## Key points

- Eight primitive types: `boolean`, `byte`, `short`, `int`, `long`, `char`, `float`, `double`.
- Objects and arrays are reference types, created with `new`.
- `final` makes a constant.
- Integer division truncates.
- Widening is automatic. Narrowing needs a cast.
- `j++` uses the value then increments. `++j` increments then uses.
- A cast cuts the decimals, it does not round.
- `+` with a string joins from left to right: `1 + 2 + "3"` is `"33"`.
- Small types (`byte`, `short`, `char`) become `int` in a calculation.

## Cards

Q: Size of `int` and `long`?
A: 32 bits and 64 bits.

Q: What does `final` do on a variable?
A: It makes it a constant that cannot be reassigned.

Q: Result of `7 / 2` in Java?
A: `3`, because it is an integer division.

Q: Result of `(int) 2.9`?
A: `2`. A cast to `int` truncates the decimal part.

Q: Order of numeric types?
A: `byte < short < int < long < float < double`.

Q: Difference between `i = j++` and `i = ++j`?
A: Post-increment copies the old `j` first. Pre-increment adds one first.

Q: What does the ternary operator do?
A: `cond ? x : y` gives `x` if the condition is true, otherwise `y`.

Q: Is `String` a primitive type?
A: No, it is a class.

Q: Why does `float f = 2.5;` not compile?
A: `2.5` is a `double` literal. Write `2.5F`.

Q: Value of the literal `012`?
A: 10. A leading zero means base 8.

Q: Result of `1 + 2 + "3"` and `"1" + 2 + 3`?
A: `"33"` and `"123"`. Java reads from left to right.

Q: Why does `b = b + 1;` fail when `b` is a `byte`?
A: `b + 1` is an `int`. It needs a cast, or write `b += 1`.

Q: What is `20 >> 2`?
A: 5. Shifting right by k divides a positive number by 2 to the power k.

Q: Which class reads keyboard input, and from which package?
A: `Scanner`, from `java.util`, built with `new Scanner(System.in)`.

## Quiz

### What does `int i = 'A';` store?
- [ ] The letter A
- [x] 65
- [ ] An error
> A `char` is converted to its Unicode number.

### With `j = 5`, what are `i` and `j` after `i = j++;`?
- [ ] `i = 6`, `j = 6`
- [x] `i = 5`, `j = 6`
- [ ] `i = 5`, `j = 5`
> The old value is copied to `i`, then `j` is incremented.

### Which line needs a cast?
- [ ] `double d = 3;`
- [x] `int a = 2.5;`
- [ ] `long l = 4;`
> Going from `double` down to `int` is a narrowing conversion.

### What is `9 / 2 * 2.0`?
- [ ] 9.0
- [x] 8.0
- [ ] 4.5
> `9 / 2` is `4` first, then `4 * 2.0` is `8.0`.

### What does `System.out.println(1 + 2 + "3");` print?
- [ ] 123
- [x] 33
- [ ] 6
> `1 + 2` is computed first as numbers, then joined with "3".

### `double f = (9 / 5) * 100 + 32;` What is `f`?
- [x] 132.0
- [ ] 212.0
- [ ] 180.0
> `9 / 5` is the integer division 1.

### What is `(int) 3.99`?
- [x] 3
- [ ] 4
- [ ] A compile error
> A cast to `int` cuts the decimal part.

## Practice

1. What is printed by `int x = 10; x += 5; x %= 4; System.out.println(x);`?
   <details><summary>Solution</summary>

   `x` becomes 15, then `15 % 4 = 3`. It prints `3`.

   </details>

2. Write one line that stores the average of the `int` values `a` and `b` as a decimal.
   <details><summary>Solution</summary>

   `double avg = (a + b) / 2.0;`

   </details>

3. For each line, say whether it compiles. If it does, give the value stored.
   `short s = 33000;` / `long l = 4;` / `char c = 98;` / `int i = 'b' + 1;` / `float f = 1.0;`
   <details><summary>Solution</summary>

   - `short s = 33000;` does not compile: 33000 is past the `short` range.
   - `long l = 4;` compiles, `l` is 4 (widening).
   - `char c = 98;` compiles, `c` is `'b'`. A constant that fits is accepted.
   - `int i = 'b' + 1;` compiles, `i` is 99.
   - `float f = 1.0;` does not compile: `1.0` is a `double`.

   </details>

4. (TP 2) Read a positive integer `n` from the keyboard and print the sum of its digits. For 4521 the answer is 12.
   <details><summary>Solution</summary>

   ```java
   import java.util.Scanner;

   public class SommeChiffres {
       public static void main(String[] args) {
           Scanner sc = new Scanner(System.in);
           int n = sc.nextInt();
           int somme = 0;
           while (n > 0) {
               somme += n % 10;  // last digit
               n = n / 10;       // drop the last digit
           }
           System.out.println(somme);
           sc.close();
       }
   }
   ```

   `% 10` gives the last digit and `/ 10` removes it. This is integer division working for you.

   </details>

5. Predict the output, then check your reasoning.

   ```java
   int a = 3;
   int b = a++ + ++a;
   System.out.println(a + " " + b);
   ```

   <details><summary>Solution</summary>

   It prints `5 8`. `a++` gives 3, then `a` is 4. `++a` makes `a` 5 and gives 5. So `b = 3 + 5 = 8`.

   </details>
