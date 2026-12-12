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

Java is **strongly typed**: every variable and every expression has a type that is known at compile time.

### Comments and names

- `// one line`, `/* several lines */` and `/** documentation */` (read by `javadoc`).
- Every instruction ends with `;`. A block is written between `{` and `}`.
- Names (identifiers) start with a letter or `_`.

Conventions: `uneVariable` for variables and methods, `MaClasse` for classes, `LONGUEUR_MAX` for constants.

### Primitive types

| Type | Size | Example |
| --- | --- | --- |
| `boolean` | true or false | `boolean b = true;` |
| `byte` | 8 bits | `byte x = 12;` |
| `short` | 16 bits | `short x = 32;` |
| `int` | 32 bits | `int x = 12;` |
| `long` | 64 bits | `long x = 200L;` |
| `float` | 32 bits | `float f = 23.2F;` |
| `double` | 64 bits | `double d = 23.23;` |
| `char` | 16 bits, Unicode | `char c = 'a';` |

Add `final` to make a constant: `final double PI = 3.14159;`.

### Reference types

Arrays and classes are **reference types**. A variable holds a reference to an object, not the object itself.

```java
String str1;              // no object yet
String str2 = null;       // explicit "points to nothing"
String pays = new String("France");
```

`String` is a class, not a primitive type.

### Operators

- Unary: `-`, `++`, `--`. In `i = j++` the old value of `j` is copied first, then `j` grows. In `i = ++j` it grows first.
- Binary: `+ - * / %` and the shortcuts `+= -= *= /= %=`.
- Comparison: `== != < > <= >=`, which give `true` or `false`.
- Logic: `!`, `&&`, `||`, `^`.
- Ternary: `a = (v == 2) ? 1 : 0;`.

Division of two integers truncates: `7 / 2` is `3`.

### Conversion

The type order is `byte < short < int < long < float < double`.

- **Implicit**: going up is automatic. `int i = 'A';` gives 65.
- **Explicit (cast)**: going down needs a cast and may lose data. `int a = (int) 2.1;` gives 2.

### Common mistakes

- Writing `short x = 33000;`, which is out of range.
- Dividing two `int` values and expecting a decimal result.

## Learn (beginner)

### A variable is a labelled box

A variable is a box with a name and a type. The type says what can go inside. An `int` box holds whole numbers only. A `double` box holds numbers with a decimal part.

### Small box, big box

Picture boxes of growing size: `byte`, `short`, `int`, `long`, then `float`, `double`. A small value fits into a bigger box without any help. That is the implicit conversion.

To put a big value into a smaller box you must say so with a cast, like `(int) x`. You are telling Java: "I know I may lose something."

### Why 7 / 2 is 3

If both numbers are integers, Java does an integer division and drops the rest. To get 3.5, make one side a decimal: `7 / 2.0`.

### i++ versus ++i

Think of `j++` as "use it, then add one". Think of `++j` as "add one, then use it".

With `j = 5`, `i = j++` gives `i = 5` and `j = 6`. With `i = ++j`, both are 6.

### Objects are addresses

A reference variable holds the address of an object, like a street address on a card. Two cards can show the same address. `null` is a blank card.

### Mistakes students make

- Comparing strings with `==`. Use `equals` instead, as the later lessons explain.
- Forgetting the `L` or `F` suffix on big or float literals.

### Check yourself

What does `final` do on a variable?

<details><summary>Answer</summary>

It makes it a constant that cannot be reassigned.

</details>

### In one sentence

Pick the right box type, remember integer division, and cast when you go down.

## Key points

- Eight primitive types: `boolean`, `byte`, `short`, `int`, `long`, `char`, `float`, `double`.
- Objects and arrays are reference types, created with `new`.
- `final` makes a constant.
- Integer division truncates.
- Widening is automatic. Narrowing needs a cast.
- `j++` uses the value then increments. `++j` increments then uses.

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

## Practice

1. What is printed by `int x = 10; x += 5; x %= 4; System.out.println(x);`?
   <details><summary>Solution</summary>

   `x` becomes 15, then `15 % 4 = 3`. It prints `3`.

   </details>

2. Write one line that stores the average of the `int` values `a` and `b` as a decimal.
   <details><summary>Solution</summary>

   `double avg = (a + b) / 2.0;`

   </details>
