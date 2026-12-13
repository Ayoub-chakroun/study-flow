---
id: exceptions
title: Exceptions
lang: en
minutes: 35
tags: [java, chapter-5, exceptions]
prereqs: [inheritance-polymorphism]
sources:
  - title: Chapitre 5, les exceptions
    url: https://github.com/akilelkamel/POO-Java/blob/main/slides/chapter5.pdf
  - title: TP 8, les exceptions
    url: https://github.com/akilelkamel/POO-Java/blob/main/TPs/TP08.pdf
---

## Learn

Some problems only show up while the program runs. Think of a division by zero, an index past the end of an array, or a file that does not exist. Java describes each of these problems with an object called an **exception**.

If nobody deals with the exception, the current method stops, and often the whole program with it. This lesson shows how to catch an exception, how it travels between methods, and how to throw your own. TP 8 tests all of it with "predict the exact output" questions, so the examples here show their real output.

### What an exception is

An exception is an object created at the moment of the problem. It carries its type, a message, and the chain of method calls that led there.

```java
public class Exemple {
    public static void main(String[] args) {
        try {
            int resultat = 10 / 0;
            System.out.println(resultat);
        } catch (ArithmeticException e) {
            System.out.println("Division par zéro impossible.");
        }
        System.out.println("Fin du programme.");
    }
}
```

The output is `Division par zéro impossible.` then `Fin du programme.` The integer division throws an `ArithmeticException`. The `println(resultat)` line is skipped, the `catch` block runs, and the program carries on normally.

Without the `try`/`catch`, Java prints `Exception in thread "main" java.lang.ArithmeticException: / by zero` with the line number, and the program stops. "Fin du programme." never appears.

### The family of exceptions

All exceptions are classes below `Throwable`:

```mermaid
flowchart TB
  T["Throwable"] --> E["Error"]
  T --> X["Exception"]
  X --> R["RuntimeException"]
  X --> IO["IOException"]
  R --> A["ArithmeticException"]
  R --> N["NullPointerException"]
  R --> NF["NumberFormatException"]
```
<p class="caption">RuntimeException is a subclass of Exception, not its neighbour.</p>

- `Error`: serious problems in the JVM or its environment, such as running out of memory. A program does not normally handle them.
- `Exception`: abnormal situations that a program can expect and handle.
- `RuntimeException`: mostly programming mistakes, like dividing by zero or using a `null` reference.

The exceptions you will meet most often:

| Exception | When it happens | Checked? |
| --- | --- | --- |
| `ArithmeticException` | integer division by zero | no |
| `NullPointerException` | calling a method on a `null` reference | no |
| `NumberFormatException` | `Integer.parseInt("abc")` | no |
| `ArrayIndexOutOfBoundsException` | `tab[3]` on an array of length 3 | no |
| `StringIndexOutOfBoundsException` | `"abc".charAt(5)` | no |
| `ClassCastException` | a cast to the wrong class | no |
| `IOException` | a problem while reading or writing a file | yes |
| `ClassNotFoundException` | a class that cannot be found when loaded by name | yes |

### Checked and unchecked exceptions

Java sorts exceptions into two groups by what the compiler forces you to do.

- **Checked** exceptions: the compiler makes you either catch them with `try`/`catch` or declare them with `throws`. `IOException` is the classic case: a file can always be missing, so you must plan for it.
- **Unchecked** exceptions: `RuntimeException` and its subclasses. The compiler asks nothing. They usually come from a bug, so the fix is often to correct the code, not to catch them.

The rule is about the class: an exception is unchecked if it extends `RuntimeException`, and checked if it extends `Exception` without going through `RuntimeException`.

<details><summary>Check yourself: is <code>NumberFormatException</code> checked? And <code>IOException</code>?</summary>

`NumberFormatException` is unchecked: it is a `RuntimeException`, so the compiler does not force you to catch it. `IOException` is checked: a method that can throw it must catch it or declare `throws IOException`.

</details>

### Catching an exception: try and catch

Put the risky instructions in a `try` block. Each `catch` block handles one type of exception.

```java
try {
    int n = Integer.parseInt(texte);
    int resultat = 100 / n;
    System.out.println(resultat);
} catch (NumberFormatException e) {
    System.out.println("La valeur saisie n'est pas un entier.");
} catch (ArithmeticException e) {
    System.out.println("La division par zéro est impossible.");
}
```

How Java runs it:

1. If no exception happens, every `catch` block is ignored.
2. If an exception happens, the rest of the `try` block is **skipped**. Java does not come back to it.
3. Java tries the `catch` blocks from top to bottom and runs the **first** one whose type matches. A `catch (Exception e)` matches every subclass of `Exception` too.
4. After that `catch`, the program continues after the whole `try`/`catch`.

Because of rule 3, write the **specific types first** and the general ones last. If `catch (Exception e)` comes before `catch (ArithmeticException e)`, the second block can never run, and the compiler refuses the code: `exception ArithmeticException has already been caught`.

<details><summary>Check yourself (TP 8): with the code above, what is printed for <code>texte = "25"</code>, <code>"0"</code> and <code>"abc"</code>?</summary>

- `"25"`: `4`, since 100 / 25 = 4.
- `"0"`: the parsing works, then the division throws, so `La division par zéro est impossible.`
- `"abc"`: the parsing throws, so `La valeur saisie n'est pas un entier.` The division never runs.

</details>

### The finally block

A `finally` block runs after the `try` and any `catch`, **whether an exception happened or not**. Use it for cleanup, like closing a file.

```java
try {
    System.out.println("Début du traitement.");
    int resultat = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Une erreur est survenue.");
} finally {
    System.out.println("Fin du traitement.");
}
```

The output is `Début du traitement.`, `Une erreur est survenue.`, then `Fin du traitement.`

`finally` even runs when the `try` block contains a `return`, and when no `catch` matches and the exception continues upward. In the second case, `finally` runs first, then the exception leaves the method.

For files, the course recommends **try-with-resources**: you open the resource in parentheses after `try`, and Java closes it for you at the end.

```java
try (java.io.BufferedReader lecteur =
         java.nio.file.Files.newBufferedReader(java.nio.file.Path.of("donnees.txt"))) {
    System.out.println(lecteur.readLine());
} catch (java.io.IOException e) {
    System.out.println("Erreur lors de la lecture du fichier.");
}
```

### What the exception object tells you

The variable `e` in `catch (ArithmeticException e)` is the exception object. Three methods describe it:

| Method | What it gives | For `10 / 0` |
| --- | --- | --- |
| `getMessage()` | the message alone | `/ by zero` |
| `toString()` | the class name and the message | `java.lang.ArithmeticException: / by zero` |
| `printStackTrace()` | `toString()` plus every method call that led there, with line numbers | `... at Main.main(Main.java:5)` |

`printStackTrace()` is the one to use when you are looking for where a bug comes from.

### Propagation: how an exception travels

If a method does not catch an exception, the method stops and the exception goes to the method that called it. This continues up the chain of calls until a matching `catch` is found. If even `main` does not catch it, the program stops and Java prints the stack trace.

```java
public static void methode3() {
    int resultat = 10 / 0;          // the exception starts here
}
public static void methode2() {
    methode3();                     // not caught here: methode2 stops
}
public static void methode1() {
    methode2();                     // not caught here either
}
public static void main(String[] args) {
    try {
        methode1();
    } catch (ArithmeticException e) {
        System.out.println("Exception interceptée dans main.");
    }
}
```

```mermaid
flowchart LR
  m3["methode3<br/>10 / 0"] --> m2["methode2"] --> m1["methode1"] --> main["main<br/>catch"]
```
<p class="caption">The exception climbs the calls until a catch matches.</p>

So an exception can be thrown in one method and handled in another. This is useful: the method that finds the problem often does not know what to do about it, but its caller does.

### Throwing an exception: throw

You can throw an exception yourself with `throw`, followed by an exception **object**. Do it when you detect an invalid situation and the current work cannot continue.

```java
static void verifierAge(int age) {
    if (age < 0) {
        throw new IllegalArgumentException("L'âge ne peut pas être négatif.");
    }
    System.out.println("Age valide.");
}
```

`verifierAge(-5)` never prints "Age valide.": `throw` stops the method at once, like an error would. A caller that catches the exception can print `e.getMessage()`, which is the text you passed to the constructor.

### Declaring an exception: throws

A method that can let a **checked** exception escape must say so in its header with `throws`, after the parameters:

```java
static void lireFichier() throws IOException {
    // a read operation that may throw an IOException
}
```

Then every caller must, in turn, catch that exception or declare it with `throws`. If it does neither, the code does not compile: `unreported exception IOException; must be caught or declared to be thrown`.

`throws` does not throw anything. It is a warning on the label of the method. The two words side by side:

| `throw` | `throws` |
| --- | --- |
| throws an exception now | declares exceptions the method may pass on |
| written in the body of a method | written in the header of a method |
| followed by one exception object | followed by one or more exception types |

<details><summary>Check yourself: does <code>verifierAge</code> above need <code>throws IllegalArgumentException</code>?</summary>

No. `IllegalArgumentException` is a `RuntimeException`, so it is unchecked. The compiler asks for no declaration. With `throw new Exception("...")` instead, the method would need `throws Exception`, because `Exception` is checked.

</details>

### Your own exceptions

When an error has a meaning in your application, such as an invalid mark or a balance that is too low, give it its own class. It extends `Exception` (checked) or `RuntimeException` (unchecked), and passes its message to the parent with `super(...)`.

```java
public class NoteInvalideException extends Exception {
    public NoteInvalideException(String message) {
        super(message);
    }
    public NoteInvalideException() {
        super("Note invalide!");     // a default message
    }
}
```

Using it looks exactly like using a built-in exception:

```java
static void verifierNote(double note) throws NoteInvalideException {
    if (note < 0 || note > 20) {
        throw new NoteInvalideException("La note doit être comprise entre 0 et 20.");
    }
    System.out.println("Note valide.");
}
```

Since exceptions are classes, they can form their own hierarchy. In TP 8, `NoteTropPetiteException` and `NoteTropGrandeException` both extend `NoteInvalideException`. A `catch (NoteInvalideException e)` catches all three, and the specific ones must come first.

### Worked example: a bank account (TP 8)

**Task.** Exercise 3 of TP 8: a `Compte` refuses a withdrawal that is not positive and a withdrawal larger than the balance. The second case uses a checked exception of our own. Then predict what `main` prints, and explain why each `throws` is needed.

**Step 1: the exception class.** It extends `Exception`, so it is checked.

```java
public class SoldeInsuffisantException extends Exception {
    public SoldeInsuffisantException(String message) {
        super(message);
    }
}
```

**Step 2: the account.** `retirer` throws two kinds of exception. The amount check uses `IllegalArgumentException`, which is unchecked. The balance check uses ours, which is checked, so `retirer` declares it.

```java
public class Compte {
    private int solde;

    public Compte(int solde) {
        this.solde = solde;
    }

    public void retirer(int montant) throws SoldeInsuffisantException {
        if (montant <= 0) {
            throw new IllegalArgumentException("Montant invalide");
        }
        if (montant > solde) {
            throw new SoldeInsuffisantException("Solde insuffisant : " + solde);
        }
        solde -= montant;
        System.out.println("Nouveau solde : " + solde);
    }

    public void retirerPlusieurs(int[] montants) throws SoldeInsuffisantException {
        for (int m : montants) {
            retirer(m);
        }
    }
}
```

**Step 3: trace `main`.**

```java
Compte c = new Compte(100);
try {
    c.retirerPlusieurs(new int[]{50, 80, -5});
} catch (SoldeInsuffisantException e) {
    System.out.println("Erreur : " + e.getMessage());
} catch (IllegalArgumentException e) {
    System.out.println("Erreur : " + e.getMessage());
}
```

- Withdraw 50: the balance goes from 100 to 50. It prints `Nouveau solde : 50`.
- Withdraw 80: 80 is more than 50, so `retirer` throws `SoldeInsuffisantException`. It leaves `retirer`, then `retirerPlusieurs` (the loop stops), and reaches `main`.
- The first `catch` matches. It prints `Erreur : Solde insuffisant : 50`.
- The −5 is never processed, because the loop stopped at 80.

**Step 4: answer the questions.**

- `retirer` declares `throws SoldeInsuffisantException` because it throws a checked exception that it does not catch.
- `retirerPlusieurs` contains no `throw`, but it calls `retirer` and does not catch the exception, so the exception can pass through it. It must declare it too.
- Without that `throws`, the code does not compile: `unreported exception SoldeInsuffisantException; must be caught or declared to be thrown`.
- `IllegalArgumentException` needs no `throws` anywhere: it is unchecked.

**Check the result.** With the amounts `{50, -5, 80}` instead, the output is `Nouveau solde : 50` then `Erreur : Montant invalide`. This time the unchecked exception stops the loop, and the second `catch` handles it.

### Common mistakes

- **Putting `catch (Exception e)` before a more specific `catch`.** The specific block can never run, and the compiler refuses it.
- **Writing an empty `catch` block.** The error disappears without a trace, and the bug becomes very hard to find. At least print a message.
- **Catching `Exception` everywhere.** You also catch the errors you did not expect. Catch the precise type you can handle.
- **Expecting the rest of the `try` block to run after the exception.** It is skipped for good.
- **Mixing up `throw` and `throws`.** `throw` acts in the body; `throws` declares in the header.
- **Forgetting `throws` on a method that only passes a checked exception on.** Calling a method that throws counts, even without a `throw` of your own.
- **Writing `throw NoteInvalideException("...")`.** You throw an object, so `new` is needed.

### In one sentence

Put risky code in `try`, handle it in `catch` from specific to general, clean up in `finally`, raise with `throw`, and declare checked exceptions with `throws`.

## Key points

- `Error` is for serious problems. `Exception` is for those you can handle.
- `try` / `catch` / `finally`. The `finally` block always runs.
- Put specific `catch` blocks before general ones.
- `throws` declares, `throw` raises.
- Uncaught exceptions climb the call chain, then stop the program.
- Define your own exception by extending `Exception`.
- `RuntimeException` is a subclass of `Exception`. Its subclasses are unchecked.
- A checked exception must be caught or declared with `throws`, even by a method that only passes it on.
- After an exception, the rest of the `try` block is skipped.
- `getMessage()` gives the message; `toString()` adds the class; `printStackTrace()` adds the calls.
- An exception you create extends `Exception` (checked) or `RuntimeException` (unchecked).
- Never leave a `catch` block empty.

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

Q: Checked or unchecked: how do you tell from the class?
A: A subclass of `RuntimeException` is unchecked. Any other subclass of `Exception` is checked.

Q: What does the compiler require for a checked exception?
A: Catch it with `try`/`catch`, or declare it with `throws` in the method header.

Q: Name two unchecked and one checked exception.
A: Unchecked: `ArithmeticException`, `NullPointerException`. Checked: `IOException`.

Q: Why must a method that only calls `retirer` declare `throws SoldeInsuffisantException` too?
A: The checked exception can pass through it without being caught, so it must catch it or declare it.

Q: `getMessage()` or `toString()`: what is the difference?
A: `getMessage()` gives the message alone. `toString()` gives the class name, a colon, then the message.

Q: Your exception should not be forced on callers. What do you extend?
A: `RuntimeException`, which makes it unchecked.

Q: Where do `Error`, `Exception` and `RuntimeException` sit in the hierarchy?
A: `Error` and `Exception` extend `Throwable`. `RuntimeException` extends `Exception`.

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

### A `try` has `catch (Exception e)` first and `catch (ArithmeticException e)` second. What happens?
- [ ] The second block runs for a division by zero
- [x] Compile error
- [ ] It compiles but the second block is ignored
> The compiler refuses a `catch` that can never be reached: "exception ArithmeticException has already been caught".

### Is `IllegalArgumentException` checked?
- [ ] Yes, it must be declared with `throws`
- [x] No, it is a `RuntimeException`
- [ ] Only inside a constructor
> Subclasses of `RuntimeException` are unchecked.

### A method calls `lireFichier()`, which declares `throws IOException`, with no `try` and no `throws`. What happens?
- [ ] It runs, and the exception is ignored
- [x] Compile error
- [ ] The exception is caught automatically
> `IOException` is checked: "unreported exception IOException; must be caught or declared to be thrown".

### `convertir(s)` has a `try` with `finally` but no `catch`. For `s = "abc"`, does the `finally` run?
- [x] Yes, then the exception leaves the method
- [ ] No, the exception skips it
- [ ] Only if `main` catches the exception
> `finally` runs before the exception continues up to the caller.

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

   With `{"12", "55", "ab", "63", "29"}`, it prints `Skipped ab` and the sum is 159.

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

3. TP 8, exercise 1: what happens when this runs? Is "Fin du programme" printed?

   ```java
   int a = 10, b = 0;
   int[] tab = {10, 20, 30};
   String s = null;
   int r = a / b;
   System.out.println("r = " + r);
   System.out.println(tab[3]);
   System.out.println(s.length());
   System.out.println("Fin du programme");
   ```

   <details><summary>Solution</summary>

   The first exception is `ArithmeticException: / by zero`, on `a / b`. Nothing catches it, so the program stops there and prints the stack trace. "Fin du programme" is not printed, and the next two problems are never reached.

   With one `try`/`catch` around each risky line, you get three messages and the end line. The three exceptions are `ArithmeticException`, `ArrayIndexOutOfBoundsException` (`Index 3 out of bounds for length 3`) and `NullPointerException`. All three are unchecked.

   </details>

4. TP 8, exercise 2: give the output of `traiter("25")`, `traiter("0")`, `traiter("abc")` and `traiter(null)`.

   ```java
   public static void traiter(String texte) {
       try {
           int n = Integer.parseInt(texte);
           int r = 100 / n;
           System.out.println("Résultat = " + r);
       } catch (NumberFormatException e) {
           System.out.println("Texte non entier : " + e.getMessage());
       } catch (ArithmeticException e) {
           System.out.println("Division par zéro");
       }
   }
   ```

   <details><summary>Solution</summary>

   - `traiter("25")`: `Résultat = 4`
   - `traiter("0")`: `Division par zéro`
   - `traiter("abc")`: `Texte non entier : For input string: "abc"`
   - `traiter(null)`: `Texte non entier : Cannot parse null string`

   `parseInt(null)` throws a `NumberFormatException`, not a `NullPointerException`.

   </details>

5. TP 8, exercise 4: predict the exact output.

   ```java
   static int convertir(String s) throws NoteInvalideException {
       try {
           int n = Integer.parseInt(s);
           if (n < 0) throw new NoteTropPetiteException(n);
           if (n > 20) throw new NoteTropGrandeException(n);
           return n;
       } finally {
           System.out.println("Fin de conversion de " + s);
       }
   }
   // in main, for each s in {"12", "abc", "25", "-3"}:
   try {
       System.out.println("Note = " + convertir(s));
   } catch (NumberFormatException e) {
       System.out.println("Format invalide : " + e.getMessage());
   } catch (NoteTropPetiteException e) {
       System.out.println("Trop petite : " + e.getMessage());
   } catch (NoteTropGrandeException e) {
       System.out.println("Trop grande : " + e.getMessage());
   } catch (NoteInvalideException e) {
       System.out.println("Note invalide : " + e.getMessage());
   }
   ```

   The two specific exceptions extend `NoteInvalideException`, and their constructors build the messages `"Note trop petite : " + n` and `"Note trop grande : " + n`.

   <details><summary>Solution</summary>

   ```
   Fin de conversion de 12
   Note = 12
   Fin de conversion de abc
   Format invalide : For input string: "abc"
   Fin de conversion de 25
   Trop grande : Note trop grande : 25
   Fin de conversion de -3
   Trop petite : Note trop petite : -3
   ```

   The `finally` line always comes first, even for `"abc"` and `"25"`, because it runs before the exception leaves `convertir`. The two specific `catch` blocks must come before `catch (NoteInvalideException e)`, or that general block would catch everything and the code would not compile.

   </details>
