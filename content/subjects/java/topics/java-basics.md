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

<figure class="fig">
<svg viewBox="0 0 340 454" role="img" aria-label="The two families of Java types">
<rect class="f-box" x="0.5" y="2" width="339" height="42" rx="9"/>
<text class="f-b f-l" x="14" y="28.6">Java types</text>
<rect class="f-g" x="24.5" y="54" width="315" height="42" rx="9"/>
<text class="f-b f-l" x="38" y="80.6">Primitive types</text>
<path class="f-conn" d="M12,44 V75 H24.5"/>
<rect class="f-box" x="48.5" y="106" width="291" height="40.75" rx="9"/>
<text class="f-c f-l" x="62" y="131.6">boolean</text>
<path class="f-conn" d="M36,96 V126.375 H48.5"/>
<rect class="f-box" x="48.5" y="156.75" width="291" height="63.25" rx="9"/>
<text class="f-s f-l" x="62" y="181.4">integers</text>
<text class="f-c f-l" x="62" y="204.9">byte, short, int, long, char</text>
<path class="f-conn" d="M36,96 V188.375 H48.5"/>
<rect class="f-box" x="48.5" y="230" width="291" height="63.25" rx="9"/>
<text class="f-s f-l" x="62" y="254.7">decimals</text>
<text class="f-c f-l" x="62" y="278.1">float, double</text>
<path class="f-conn" d="M36,96 V261.625 H48.5"/>
<rect class="f-a" x="24.5" y="303.25" width="315" height="42" rx="9"/>
<text class="f-b f-l" x="38" y="329.9">Reference types</text>
<path class="f-conn" d="M12,44 V324.25 H24.5"/>
<rect class="f-box" x="48.5" y="355.25" width="291" height="42" rx="9"/>
<text class="f-l" x="62" y="381.9">arrays</text>
<path class="f-conn" d="M36,345.25 V376.25 H48.5"/>
<rect class="f-box" x="48.5" y="407.25" width="291" height="42" rx="9"/>
<text class="f-l" x="62" y="433.9">classes, such as String</text>
<path class="f-conn" d="M36,345.25 V428.25 H48.5"/>
</svg>
</figure>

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

## Learn (beginner)

This version starts from zero. It explains how Java stores values and how it calculates. Most "what does this print?" exam questions come from this lesson, so take your time.

### What you will be able to do

After this lesson you can:

1. create variables of the right type;
2. say whether a line like `float f = 2.5;` compiles, and why;
3. predict the result of a calculation, including the integer division trap;
4. tell `j++` from `++j`;
5. read a number typed on the keyboard.

### Step 1: a variable is a labelled box

A program must remember values: an age, a price, a name. It keeps each value in a **variable**. Think of a box with a label on it.

```java
int age = 20;
```

Line by line:

- `int` is the **type**: what kind of value the box can hold. `int` means a whole number.
- `age` is the **name** of the box.
- `=` means "put into the box". It is not "equals" like in maths.
- `20` is the value put in.
- `;` ends the instruction.

Later you can change the value: `age = 21;`. You do not write `int` again, because the box already exists. Writing the type and the name the first time is called **declaring** the variable.

Java is **strongly typed**. Every box has one type, chosen once, and Java checks it before the program runs. `int age = "twenty";` is refused, because text does not go in a whole-number box.

<details><summary>Try it: after int x = 4; x = 9; what is in x?</summary>

`9`. The second line replaces the old value. A box holds one value at a time.

</details>

### Step 2: the kinds of boxes

Java has eight basic types, called **primitive types**. You will use four of them most.

| Type | Holds | Example |
| --- | --- | --- |
| `int` | a whole number | `int n = 12;` |
| `double` | a number with a decimal point | `double price = 5.9;` |
| `boolean` | `true` or `false` | `boolean open = true;` |
| `char` | one character, in single quotes | `char letter = 'a';` |

The other four are size variants:

| Type | Holds |
| --- | --- |
| `byte` | a small whole number, from -128 to 127 |
| `short` | a whole number from -32768 to 32767 |
| `long` | a very big whole number |
| `float` | a decimal number, less precise than `double` |

Text is not a primitive type. It uses the class `String`, with a capital S, and double quotes: `String name = "Sana";`.

A value written directly in the code also has a type. `12` is an `int`. `2.5` is a `double`. This gives two small rules:

- For a `float`, add `F`: `float f = 2.5F;`. Without the `F`, `2.5` is a `double` and the line is refused.
- For a very big `long`, add `L`: `long big = 5000000000L;`.

A value too big for its box is refused: `short s = 33000;` does not compile, because a `short` stops at 32767.

To make a box that can never change, add `final`. It becomes a **constant**: `final double PI = 3.14159;`.

<details><summary>Try it: which type for each value? 42, 3.5, false, 'z', "hello".</summary>

`int` for 42, `double` for 3.5, `boolean` for false, `char` for 'z' (single quotes, one character), `String` for "hello" (double quotes, text).

</details>

### Step 3: writing rules and names

- Each instruction ends with `;`.
- A group of instructions, called a **block**, goes between `{` and `}`.
- Comments are notes for humans. Java skips them: `// one line`, `/* several lines */`, and `/** documentation */`.
- A name starts with a letter or `_`. It cannot be a word Java uses, like `int` or `class`.

The course uses these name styles:

| Kind of name | Style | Example |
| --- | --- | --- |
| variable or method | starts small, each new word capital | `uneVariableEntiere` |
| class | starts with a capital | `MaClasse` |
| constant | all capitals, words joined by `_` | `LONGUEUR_MAX` |

<details><summary>Try it: is 2nombre a valid variable name? And nombre2?</summary>

`2nombre` is not valid: a name cannot start with a digit. `nombre2` is valid: digits are allowed after the first letter.

</details>

### Step 4: calculations and the integer division trap

Java calculates with `+` (add), `-` (subtract), `*` (multiply), `/` (divide) and `%` (remainder).

Here is the most important rule of the lesson: **when you divide two whole numbers, Java gives a whole number and drops the decimal part.**

Think of 7 sweets shared between 2 children. Each child gets 3 sweets, and 1 sweet is left over.

| Calculation | Result | Why |
| --- | --- | --- |
| `7 / 2` | `3` | two `int`: the decimal part is dropped |
| `7 % 2` | `1` | the remainder: the sweet left over |
| `7 / 2.0` | `3.5` | one side is a `double`, so the result is a `double` |
| `7.0 / 2` | `3.5` | same reason |

So before every `/`, ask: "are both sides whole numbers?" If yes, the decimals disappear.

`%` is very useful. `n % 10` gives the last digit of `n`, and `n % 2 == 0` tests if `n` is even.

There are short forms: `x += 2` means `x = x + 2`. The same works with `-=`, `*=`, `/=` and `%=`.

<details><summary>Try it: what are 10 / 4, 10 % 4 and 10 / 4.0?</summary>

`10 / 4` is `2` (two whole numbers). `10 % 4` is `2` (10 is 2 times 4, plus 2 left). `10 / 4.0` is `2.5` (one side is a decimal).

</details>

### Step 5: the order of a calculation, and text

Java follows the maths order: `*`, `/` and `%` before `+` and `-`. Brackets come first. When two operations have the same level, Java goes **from left to right**.

Watch this example step by step:

| Expression | Step | Value |
| --- | --- | --- |
| `9 / 2 * 2.0` | `9 / 2` first (left to right), two `int` | `4` |
| | then `4 * 2.0` | `8.0` |

The `+` sign also joins text. As soon as one side is a `String`, `+` glues instead of adding. Java still goes from left to right:

| Expression | Steps | Result |
| --- | --- | --- |
| `1 + 2 + "3"` | `1 + 2` is `3` (numbers), then `3 + "3"` glues | `"33"` |
| `"1" + 2 + 3` | `"1" + 2` is `"12"` (text), then `"12" + 3` | `"123"` |

<details><summary>Try it: what does System.out.println("Total: " + 5 + 5); print?</summary>

`Total: 55`. The first `+` meets text, so it glues `"Total: 5"`. The second `+` glues again.

</details>

### Step 6: adding one, with ++ and --

`i++` adds 1 to `i`. `i--` removes 1. Alone on a line, `i++` and `++i` do the same thing.

The difference appears only when the value is **used in the same instruction**:

- `j++` (after): **use** the old value, **then** add 1.
- `++j` (before): **add** 1 first, **then** use the new value.

```java
int j = 5;
int i = j++;
int k = ++j;
```

| After the line | `j` | `i` | `k` |
| --- | --- | --- | --- |
| `int j = 5;` | 5 | | |
| `int i = j++;` | 6 | 5 (old value) | |
| `int k = ++j;` | 7 | 5 | 7 (new value) |

<details><summary>Try it: int a = 3; int b = a++; What are a and b?</summary>

`b` is 3 (the old value of `a` is used first), and `a` is 4 (1 was added after).

</details>

### Step 7: comparing and combining conditions

A comparison gives a `boolean`, `true` or `false`.

| Sign | Means |
| --- | --- |
| `==` | is equal to (two signs!) |
| `!=` | is not equal to |
| `<` `>` `<=` `>=` | smaller, bigger, smaller or equal, bigger or equal |

To combine conditions:

| Sign | Means | Example, with `age = 20` |
| --- | --- | --- |
| `&&` | and: both must be true | `age > 18 && age < 30` is `true` |
| `\|\|` | or: at least one is true | `age < 10 \|\| age > 60` is `false` |
| `!` | not: turns true into false | `!(age > 18)` is `false` |

With `&&`, if the left side is false, Java does not even look at the right side. Same with `||` when the left side is true.

The **ternary** operator is a small if/else that gives a value: `condition ? valueIfTrue : valueIfFalse`.

```java
int v = 2;
int a = (v == 2) ? 1 : 0;   // a is 1
```

The course also shows **shifts**: `i >> k` divides a positive number by 2, k times, and `i << k` multiplies by 2, k times. So `20 >> 2` is 5.

<details><summary>Try it: with n = 7, what is (n % 2 == 0) ? "even" : "odd"?</summary>

`"odd"`. `7 % 2` is 1, so `n % 2 == 0` is false, and the ternary gives the second value.

</details>

### Step 8: changing a value's type

Number types go from small to big, like a ladder:

`byte < short < int < long < float < double`

**Going up is automatic.** A smaller value always fits in a bigger box. This is an **implicit conversion**.

```java
double d = 3;    // d is 3.0
int i = 'A';     // i is 65, the number of the letter A
```

**Going down needs a cast.** You write the target type in brackets. This is an **explicit conversion**, and you may lose information.

```java
int n = (int) 2.9;   // n is 2
```

A cast **cuts** the decimals. It does not round. `(int) 2.9` is 2, not 3.

One more trap. Before any calculation, Java turns `byte`, `short` and `char` into `int`:

```java
byte b = 10;
b = b + 1;   // refused: b + 1 is an int, too big for a byte box
b += 1;      // accepted: += converts back to byte by itself
```

<details><summary>Try it: does int x = 7.0; compile?</summary>

No. `7.0` is a `double`, and going down from `double` to `int` needs a cast: `int x = (int) 7.0;`.

</details>

### Step 9: reading the keyboard

To read what the user types, TP 2 uses the class `Scanner`.

```java
import java.util.Scanner;

public class Lecture {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Entrez un entier : ");
        int n = sc.nextInt();
        System.out.println("Le double est " + (n * 2));
        sc.close();
    }
}
```

Line by line:

| Line | What it does |
| --- | --- |
| `import java.util.Scanner;` | `Scanner` lives in the package `java.util`. This line lets us use it. It goes at the very top. |
| `Scanner sc = new Scanner(System.in);` | Creates a reader named `sc`, plugged into the keyboard (`System.in`). |
| `System.out.print(...)` | Shows a question. `print` stays on the same line, `println` goes to a new one. |
| `int n = sc.nextInt();` | Waits for the user to type a whole number and press Enter, then puts it in `n`. |
| `System.out.println("Le double est " + (n * 2));` | The brackets make Java multiply first, then glue. |
| `sc.close();` | Closes the reader when you are done. |

If the user types 21, the screen shows `Le double est 42`.

Other methods: `nextDouble()` reads a decimal number, and `nextLine()` reads a whole line of text.

The trap: after `nextInt()`, the Enter key is still waiting. The next `nextLine()` reads it and gives an empty text. Call `sc.nextLine();` once to throw it away.

<details><summary>Try it: with n = 21, what do "Sum: " + n + n and "Sum: " + (n + n) show?</summary>

`Sum: 2121` and `Sum: 42`. Without brackets, Java goes left to right: it glues `21`, then glues `21` again. The brackets make Java add first. A `*` would not need brackets, because `*` is always done before `+`, but brackets make the line clearer.

</details>

### Exam recipe: what does this calculation give?

1. Write the type of each value: `int`, `double`, `char` or `String`.
2. Do the brackets first, then `*` `/` `%`, then `+` `-`, each time from left to right.
3. At every `/` between two `int`, drop the decimals.
4. At every `+`, check: is one side a `String`? Then it glues, it does not add.
5. For `x++` or `++x` inside a line, write a small table of values, line by line.

### Exam recipe: does this line compile?

1. What type is the box on the left?
2. What type is the value on the right? Remember: `2.5` is a `double`, `12` is an `int`, `'a'` is a `char`.
3. If the right side is lower on the ladder, or equal, it compiles.
4. If it is higher, it needs a cast. Without one, it does not compile.
5. If the value is too big for the box (like 33000 in a `short`), it does not compile.

### Exam-style exercise, solved slowly

**Task (TP 2).** Convert a temperature from Celsius to Fahrenheit with $F = \frac{9}{5} \times C + 32$. A student writes:

```java
double c = 100;
double f = (9 / 5) * c + 32;
System.out.println(f);
```

It shows `132.0`, but 100 °C is 212 °F. Find the mistake and fix it.

**Decision 1: compute the brackets.** `9` and `5` are both `int`. So `9 / 5` is an integer division: the result is `1`, not `1.8`.

**Decision 2: compute the rest.** `1 * c` is `100.0`, because `c` is a `double`. Then `100.0 + 32` is `132.0`. That explains the wrong answer.

**Decision 3: fix it.** Make one side of the division a decimal before dividing. Write `9.0` instead of `9`.

```java
double f = 9.0 / 5 * c + 32;
```

**Check the result.** `9.0 / 5` is `1.8`. `1.8 * 100.0` is `180.0`. `180.0 + 32` is `212.0`. Correct.

**Second part (TP 2).** Split 567231 seconds into days, hours, minutes and seconds. Here integer division is exactly what we want.

```java
int s = 567231;
int jours = s / 86400;
int heures = (s % 86400) / 3600;
int minutes = (s % 3600) / 60;
int secondes = s % 60;
```

| Line | Why | Value |
| --- | --- | --- |
| `s / 86400` | a day has 86400 seconds; keep the whole days | 6 |
| `(s % 86400) / 3600` | the seconds left after the days, cut into hours of 3600 | 13 |
| `(s % 3600) / 60` | the seconds left after the hours, cut into minutes | 33 |
| `s % 60` | the seconds left after the minutes | 51 |

### Remember this

- A variable is a box with a type: `int age = 20;`.
- `2.5` is a `double`. A `float` needs `2.5F`, a big `long` needs `L`.
- Two `int` divided give an `int`: `7 / 2` is `3`. `%` gives the remainder.
- With a `String`, `+` glues, from left to right: `1 + 2 + "3"` is `"33"`.
- `j++` uses then adds. `++j` adds then uses.
- Going up the ladder is automatic. Going down needs a cast, which cuts: `(int) 2.9` is `2`.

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
