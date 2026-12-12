---
id: exceptions
title: Exceptions
lang: en
minutes: 25
tags: [java, chapter-5, exceptions]
prereqs: [inheritance-polymorphism]
sources:
  - title: Chapitre 5, les exceptions
    url: https://github.com/akilelkamel/POO-Java/blob/main/slides/chapter5.pdf
  - title: TP 8, les exceptions
    url: https://github.com/akilelkamel/POO-Java/blob/main/TPs/TP08.pdf
---

## Learn

An **exception** is an object that describes an error during execution. Handling exceptions stops the program from crashing without information.

### The classes

Exceptions are instances of classes below `Throwable`:

- `Error`: serious problems that you rarely handle, such as out of memory.
- `Exception`: problems you can expect and handle, such as a bad array index or a division by zero.

Useful methods: `getMessage()`, `toString()`, and `printStackTrace()`, which also shows where it happened.

Common ones: `ArithmeticException`, `NullPointerException`, `ArrayIndexOutOfBoundsException`, `NumberFormatException`, `ClassCastException`.

### try, catch, finally

```java
try {
    moyenne = somme / total;      // may throw
} catch (ArithmeticException e) {
    System.out.println("Division by 0");
    moyenne = 0;
} catch (Exception e) {
    System.out.println("Other error");
} finally {
    // runs whether or not there was an exception
}
```

- When an exception is thrown, the rest of the `try` block is skipped.
- Java picks the first `catch` that matches. Put specific types before general ones.
- `finally` always runs.

### Propagation: throws

If a method does not handle an exception, it must declare it with `throws`. The exception then moves up to the caller. If nobody catches it, the JVM prints the stack and stops the program.

```java
void moyenne() throws ExceptionMoyenne { ... }
```

### Throwing: throw

```java
if (total == 0) throw new ExceptionMoyenne();
```

### Your own exception

```java
public class ExceptionMoyenne extends Exception {
    public ExceptionMoyenne() { super("Problem computing the average"); }
    public ExceptionMoyenne(String msg) { super(msg); }
}
```

### Example

`Integer.parseInt("ab")` throws `NumberFormatException`. Wrap the call in `try`/`catch` to skip the bad value and keep summing the others.

### Common mistakes

- Catching `Exception` first, so the specific `catch` blocks below can never run.
- An empty `catch` block that hides the problem.

## Learn (beginner)

### A safety net

Imagine a trapeze artist. The `try` block is the act. The `catch` block is the net below. If something goes wrong, the artist falls into the net instead of the floor. The show goes on.

### throw and throws

- `throw` means: "I found a problem, here it is." It throws one exception.
- `throws` on a method name means: "careful, this method may throw one, and I will not deal with it."

### Where does the exception go?

It goes up the chain of calls. Method C fails, so Java asks method B. B does not catch it, so Java asks A. If nobody catches it, the whole program stops and Java prints the chain.

### finally is the cleanup crew

Whatever happens, even with an error, `finally` runs. Use it to close a file or a connection.

### Order of the catch blocks

Java checks them from top to bottom. Put the narrow type first, like `ArithmeticException`. Put the wide type last, like `Exception`. Otherwise the wide one catches everything.

### The sum example

The array `{"12", "55", "ab", "63", "29"}` contains "ab". `parseInt` fails on it with `NumberFormatException`. With a `try`/`catch` inside the loop, you print a message for "ab" and keep adding the rest.

### Mistakes students make

- Forgetting `throws` on a method that throws a checked exception.
- Catching an error and doing nothing.

### Check yourself

Difference between `throw` and `throws`?

<details><summary>Answer</summary>

`throw` raises an exception. `throws` declares that a method may raise one.

</details>

### In one sentence

Wrap risky code in `try`, handle it in `catch`, clean up in `finally`, and use `throw` when you find the problem.

## Key points

- `Error` is for serious problems. `Exception` is for those you can handle.
- `try` / `catch` / `finally`. The `finally` block always runs.
- Put specific `catch` blocks before general ones.
- `throws` declares, `throw` raises.
- Uncaught exceptions climb the call chain, then stop the program.
- Define your own exception by extending `Exception`.

## Cards

Q: What does `finally` do?
A: It runs after the `try` and `catch` blocks, with or without an exception.

Q: Difference between `throw` and `throws`?
A: `throw` raises an exception. `throws` declares that a method may raise one.

Q: What happens to the rest of a `try` block after an exception?
A: It is skipped.

Q: Exception for `1 / 0` with ints?
A: `ArithmeticException`.

Q: Exception for `Integer.parseInt("ab")`?
A: `NumberFormatException`.

Q: How do you define a custom exception?
A: Create a class that extends `Exception` and call `super(message)`.

Q: Order of `catch` blocks?
A: Specific types first, general types last.

Q: Which methods print details of an exception?
A: `getMessage()`, `toString()` and `printStackTrace()`.

## Quiz

### In which order should the catch blocks be written?
- [ ] `Exception` then `ArithmeticException`
- [x] `ArithmeticException` then `Exception`
- [ ] The order does not matter
> The first matching block wins, so the specific one must come first.

### What does `throws` do in a method header?
- [x] Declares an exception the method may pass on
- [ ] Throws an exception now
- [ ] Catches an exception
> `throw` raises it. `throws` only declares it.

### Does `finally` run if the `try` block succeeded?
- [x] Yes
- [ ] No
- [ ] Only with a catch
> `finally` runs in every case.

### What happens to an exception nobody catches?
- [ ] It is ignored
- [x] The JVM prints it and the program stops
- [ ] It becomes a warning
> The stack of calls is printed and execution ends.

## Practice

1. Write code that sums an array of strings and skips the values that are not numbers.
   <details><summary>Solution</summary>

   ```java
   int sum = 0;
   for (String s : tab) {
       try { sum += Integer.parseInt(s); }
       catch (NumberFormatException e) {
           System.out.println("Skipped " + s);
       }
   }
   ```

   </details>

2. Write a method `divide(int a, int b)` that throws your own exception when `b` is 0.
   <details><summary>Solution</summary>

   ```java
   class DivException extends Exception {
       DivException() { super("Division by zero"); }
   }
   static int divide(int a, int b) throws DivException {
       if (b == 0) throw new DivException();
       return a / b;
   }
   ```

   </details>
