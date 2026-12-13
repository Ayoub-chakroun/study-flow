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

<figure class="fig">
<svg viewBox="0 0 340 533" role="img" aria-label="The family of Java exceptions">
<rect class="f-box" x="0.5" y="2" width="339" height="40.75" rx="9"/>
<text class="f-c f-b f-l" x="14" y="27.6">Throwable</text>
<rect class="f-box" x="22.5" y="50.75" width="317" height="62" rx="9"/>
<text class="f-c f-b f-l" x="36" y="76.4">Error</text>
<text class="f-xs f-l" x="36" y="98.2">serious, programs do not handle it</text>
<path class="f-conn" d="M12,42.75 V81.75 H22.5"/>
<rect class="f-p" x="22.5" y="120.75" width="317" height="62" rx="9"/>
<text class="f-c f-b f-l" x="36" y="146.4">Exception</text>
<text class="f-xs f-l" x="36" y="168.2">checked</text>
<path class="f-conn" d="M12,42.75 V151.75 H22.5"/>
<rect class="f-p" x="44.5" y="190.75" width="295" height="62" rx="9"/>
<text class="f-c f-l" x="58" y="216.4">IOException</text>
<text class="f-xs f-l" x="58" y="238.2">checked</text>
<path class="f-conn" d="M34,182.75 V221.75 H44.5"/>
<rect class="f-g" x="44.5" y="260.75" width="295" height="62" rx="9"/>
<text class="f-c f-b f-l" x="58" y="286.4">RuntimeException</text>
<text class="f-xs f-l" x="58" y="308.2">unchecked</text>
<path class="f-conn" d="M34,182.75 V291.75 H44.5"/>
<rect class="f-g" x="66.5" y="330.75" width="273" height="40.75" rx="9"/>
<text class="f-c f-l" x="80" y="356.4">ArithmeticException</text>
<path class="f-conn" d="M56,322.75 V351.125 H66.5"/>
<rect class="f-g" x="66.5" y="379.5" width="273" height="40.75" rx="9"/>
<text class="f-c f-l" x="80" y="405.1">NullPointerException</text>
<path class="f-conn" d="M56,322.75 V399.875 H66.5"/>
<rect class="f-g" x="66.5" y="428.25" width="273" height="40.75" rx="9"/>
<text class="f-c f-l" x="80" y="453.9">NumberFormatException</text>
<path class="f-conn" d="M56,322.75 V448.625 H66.5"/>
<rect class="f-p" x="2" y="487" width="22" height="16" rx="4"/>
<text class="f-xs f-l" x="32" y="499.6">checked: catch it or declare throws</text>
<rect class="f-g" x="2" y="513" width="22" height="16" rx="4"/>
<text class="f-xs f-l" x="32" y="525.5">unchecked: the compiler asks nothing</text>
</svg>
</figure>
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

<figure class="fig">
<svg viewBox="0 0 340 324" role="img" aria-label="An exception climbs back up the calls">
<rect class="f-g" x="30" y="2" width="220" height="65" rx="10"/>
<text class="f-c f-b" x="140" y="28.6">main</text>
<text class="f-xs" x="140" y="51.4">has the catch</text>
<rect class="f-box" x="30" y="101" width="220" height="42.75" rx="10"/>
<text class="f-c f-b" x="140" y="127.6">methode1</text>
<rect class="f-box" x="30" y="177.75" width="220" height="42.75" rx="10"/>
<text class="f-c f-b" x="140" y="204.4">methode2</text>
<rect class="f-r" x="30" y="254.5" width="220" height="65" rx="10"/>
<text class="f-c f-b" x="140" y="281.1">methode3</text>
<text class="f-xs" x="140" y="303.9">10 / 0 throws here</text>
<path class="f-line" d="M100,69 L100.0,92.0"/>
<polygon class="f-head" points="100.0,100.0 94.0,89.0 106.0,89.0"/>
<path class="f-line" d="M100,145.75 L100.0,168.8"/>
<polygon class="f-head" points="100.0,176.8 94.0,165.8 106.0,165.8"/>
<path class="f-line" d="M100,222.5 L100.0,245.5"/>
<polygon class="f-head" points="100.0,253.5 94.0,242.5 106.0,242.5"/>
<text class="f-xs f-e" x="88" y="88.5">calls</text>
<path class="f-line-r" d="M180,252.5 L180.0,229.5"/>
<polygon class="f-head-r" points="180.0,221.5 186.0,232.5 174.0,232.5"/>
<path class="f-line-r" d="M180,175.75 L180.0,152.8"/>
<polygon class="f-head-r" points="180.0,144.8 186.0,155.8 174.0,155.8"/>
<path class="f-line-r" d="M180,99 L180.0,76.0"/>
<polygon class="f-head-r" points="180.0,68.0 186.0,79.0 174.0,79.0"/>
<text class="f-xs f-bad f-l" x="192" y="242.1">ArithmeticException</text>
<text class="f-s f-b f-l" x="258" y="39.4">caught</text>
</svg>
</figure>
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

## Learn (beginner)

This version starts from zero. Exam questions on exceptions are nearly always "predict the exact output" or "does it compile?". Both follow a few fixed rules. Each step gives one rule, a tiny example, and the exact output, so you can follow the code line by line with a pencil.

### What you will be able to do

After this lesson you can:

1. read Java's crash message and find the line that failed;
2. catch an exception with `try` and `catch`, and put several `catch` blocks in the right order;
3. say exactly which lines run when an exception happens, `finally` included;
4. tell checked from unchecked exceptions, and say when `throws` is required;
5. throw an exception with `throw`, and write your own exception class;
6. predict the output of a TP 8 style program.

### Step 1: an error that happens while the program runs

Some mistakes stop the **compiler**: a missing `;`, a wrong type. The program never starts.

Other problems only appear **while the program runs**:

- dividing a whole number by zero;
- reading `tab[3]` in an array of 3 boxes;
- calling a method on `null`.

Java describes each of these problems with an object called an **exception**. If nobody handles it, the program stops at once. This program is from TP 8, exercise 1:

```java
public class Exercice1 {
    public static void main(String[] args) {
        int a = 10, b = 0;
        int[] tab = {10, 20, 30};
        String s = null;
        int r = a / b;
        System.out.println("r = " + r);
        System.out.println(tab[3]);
        System.out.println(s.length());
        System.out.println("Fin du programme");
    }
}
```

It prints only the crash message:

```text
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Exercice1.main(Exercice1.java:6)
```

Read it in three parts:

| Part | Meaning |
| --- | --- |
| `java.lang.ArithmeticException` | the **type** of problem |
| `/ by zero` | the **message**: what went wrong |
| `Exercice1.java:6` | the **line** where it happened |

The program stopped at line 6. The `tab[3]` and `s.length()` lines never ran, and "Fin du programme" was never printed.

<details><summary>Try it: if we fix line 6 so b is 2, which exception comes next?</summary>

`r = 5` is printed, then `tab[3]` throws an `ArrayIndexOutOfBoundsException`: the array has boxes 0, 1 and 2 only. The program stops there.

</details>

### Step 2: try and catch, a safety net

Put the risky lines inside a `try` block. Under it, a `catch` block says what to do if a given exception happens.

```java
System.out.println("A");
try {
    System.out.println("B");
    int z = 5 / 0;
    System.out.println("C");
} catch (ArithmeticException e) {
    System.out.println("D");
}
System.out.println("F");
```

The output is:

```text
A
B
D
F
```

Follow it line by line:

1. `A` is printed. It is outside the `try`, so it runs normally.
2. Inside the `try`, `B` is printed.
3. `5 / 0` throws an `ArithmeticException`.
4. The rest of the `try` is **skipped for good**. `C` is never printed.
5. Java jumps to the `catch` whose type matches, and prints `D`.
6. The program carries on after the whole `try`/`catch`, and prints `F`.

If no exception happens, the `catch` block is simply ignored.

<details><summary>Try it: same code, but with 5 / 1 instead of 5 / 0. What is printed?</summary>

`A`, `B`, `C`, `F`. No exception, so the `catch` is skipped.

</details>

### Step 3: several catch blocks, and their order

One `try` can have several `catch` blocks, one per kind of problem. This is TP 8, exercise 2:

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

`Integer.parseInt` turns text into a whole number. It throws `NumberFormatException` when the text is not a number.

| Call | What happens | Output |
| --- | --- | --- |
| `traiter("25")` | 100 / 25 = 4, no exception | `Résultat = 4` |
| `traiter("0")` | parsing works, the division throws | `Division par zéro` |
| `traiter("abc")` | parsing throws, the division never runs | `Texte non entier : For input string: "abc"` |
| `traiter(null)` | parsing throws | `Texte non entier : Cannot parse null string` |

The exact message for `null` depends on the Java version. Older versions print `null`.

**The order rule.** Java tries the `catch` blocks from top to bottom and runs the **first one that matches**. A `catch (Exception e)` matches every kind of exception. So if it comes first, the blocks under it can never run, and the compiler refuses the code:

```java
try {
    // ...
} catch (Exception e) {
    System.out.println("Erreur générale");
} catch (ArithmeticException e) {      // error: already caught above
    System.out.println("Division par zéro");
}
```

The compiler says `exception ArithmeticException has already been caught`. The fix: **specific types first, general types last.**

<details><summary>Try it: why is the order catch (ArithmeticException) then catch (Exception) correct?</summary>

A division by zero matches the first block and stops there. Any other exception does not match it, falls to the second block, and is caught there. Each block can run for some exception.

</details>

### Step 4: finally, the block that always runs

A `finally` block goes after the `catch` blocks. It runs **every time**: with an exception or without one. It is used to clean up, for example to close a file.

```java
System.out.println("A");
try {
    System.out.println("B");
    int z = 5 / 0;
    System.out.println("C");
} catch (ArithmeticException e) {
    System.out.println("D");
} finally {
    System.out.println("E");
}
System.out.println("F");
```

The output is `A`, `B`, `D`, `E`, `F`. The `finally` block runs after the `catch`.

Two cases surprise students:

| Case | What happens |
| --- | --- |
| the `try` contains a `return` | `finally` runs just before the method really returns |
| no `catch` matches | `finally` runs, then the exception leaves the method |

<details><summary>Try it: with 5 / 1 instead of 5 / 0, what does the code above print?</summary>

`A`, `B`, `C`, `E`, `F`. No exception, so no `D`. But `finally` still runs, so `E` is printed.

</details>

### Step 5: the family of exceptions, checked or not

Exceptions are classes, arranged in a family tree:

<figure class="fig">
<svg viewBox="0 0 340 533" role="img" aria-label="The family of Java exceptions">
<rect class="f-box" x="0.5" y="2" width="339" height="40.75" rx="9"/>
<text class="f-c f-b f-l" x="14" y="27.6">Throwable</text>
<rect class="f-box" x="22.5" y="50.75" width="317" height="62" rx="9"/>
<text class="f-c f-b f-l" x="36" y="76.4">Error</text>
<text class="f-xs f-l" x="36" y="98.2">serious, programs do not handle it</text>
<path class="f-conn" d="M12,42.75 V81.75 H22.5"/>
<rect class="f-p" x="22.5" y="120.75" width="317" height="62" rx="9"/>
<text class="f-c f-b f-l" x="36" y="146.4">Exception</text>
<text class="f-xs f-l" x="36" y="168.2">checked</text>
<path class="f-conn" d="M12,42.75 V151.75 H22.5"/>
<rect class="f-p" x="44.5" y="190.75" width="295" height="62" rx="9"/>
<text class="f-c f-l" x="58" y="216.4">IOException</text>
<text class="f-xs f-l" x="58" y="238.2">checked</text>
<path class="f-conn" d="M34,182.75 V221.75 H44.5"/>
<rect class="f-g" x="44.5" y="260.75" width="295" height="62" rx="9"/>
<text class="f-c f-b f-l" x="58" y="286.4">RuntimeException</text>
<text class="f-xs f-l" x="58" y="308.2">unchecked</text>
<path class="f-conn" d="M34,182.75 V291.75 H44.5"/>
<rect class="f-g" x="66.5" y="330.75" width="273" height="40.75" rx="9"/>
<text class="f-c f-l" x="80" y="356.4">ArithmeticException</text>
<path class="f-conn" d="M56,322.75 V351.125 H66.5"/>
<rect class="f-g" x="66.5" y="379.5" width="273" height="40.75" rx="9"/>
<text class="f-c f-l" x="80" y="405.1">NullPointerException</text>
<path class="f-conn" d="M56,322.75 V399.875 H66.5"/>
<rect class="f-g" x="66.5" y="428.25" width="273" height="40.75" rx="9"/>
<text class="f-c f-l" x="80" y="453.9">NumberFormatException</text>
<path class="f-conn" d="M56,322.75 V448.625 H66.5"/>
<rect class="f-p" x="2" y="487" width="22" height="16" rx="4"/>
<text class="f-xs f-l" x="32" y="499.6">checked: catch it or declare throws</text>
<rect class="f-g" x="2" y="513" width="22" height="16" rx="4"/>
<text class="f-xs f-l" x="32" y="525.5">unchecked: the compiler asks nothing</text>
</svg>
</figure>

<p class="caption">RuntimeException sits below Exception. Everything below RuntimeException is unchecked.</p>

| Branch | Meaning |
| --- | --- |
| `Error` | serious problems of Java itself, like no memory left; programs do not handle them |
| `Exception` | problems a program can expect and handle |
| `RuntimeException` | mostly programming mistakes |

Java sorts exceptions into two groups:

| Group | Which ones | What the compiler forces |
| --- | --- | --- |
| **unchecked** | `RuntimeException` and everything below it | nothing |
| **checked** | the other children of `Exception`, like `IOException` | catch it, **or** declare it with `throws` |

The ones you will meet most:

| Exception | When | Checked? |
| --- | --- | --- |
| `ArithmeticException` | whole number divided by zero | no |
| `ArrayIndexOutOfBoundsException` | `tab[3]` in an array of 3 | no |
| `NullPointerException` | a method called on `null` | no |
| `NumberFormatException` | `Integer.parseInt("abc")` | no |
| `ClassCastException` | a cast to the wrong class | no |
| `IOException` | a problem reading or writing a file | yes |

<details><summary>Try it: in TP 8 exercise 1, are the three exceptions checked or unchecked?</summary>

All three are unchecked: `ArithmeticException`, `ArrayIndexOutOfBoundsException` and `NullPointerException` are all below `RuntimeException`. That is why the program compiled without any `try`.

</details>

### Step 6: what the exception object tells you

In `catch (ArithmeticException e)`, the `e` is the exception object. Ask it questions:

```java
try {
    int x = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println(e.getMessage());
    System.out.println(e);
}
```

The output is:

```text
/ by zero
java.lang.ArithmeticException: / by zero
```

| Method | Gives |
| --- | --- |
| `e.getMessage()` | the message alone |
| `e.toString()`, or just `e` in `println` | the class name, then the message |
| `e.printStackTrace()` | the class, the message, and every line of the chain of calls |

`printStackTrace()` is the one to use when you hunt a bug.

<details><summary>Try it: Integer.parseInt("abc") is caught as e. What does e.getMessage() give?</summary>

`For input string: "abc"`.

</details>

### Step 7: how an exception climbs from method to method

If a method does not catch an exception, that method **stops**, and the exception goes up to the method that called it. It keeps climbing until a matching `catch` is found. If even `main` does not catch it, the program stops with the crash message.

```java
public static void methode3() {
    int resultat = 10 / 0;          // starts here
}
public static void methode2() {
    methode3();                     // not caught: methode2 stops
}
public static void methode1() {
    methode2();                     // not caught: methode1 stops
}
public static void main(String[] args) {
    try {
        methode1();
    } catch (ArithmeticException e) {
        System.out.println("Exception interceptée dans main.");
    }
}
```

<figure class="fig">
<svg viewBox="0 0 340 324" role="img" aria-label="An exception climbs back up the calls">
<rect class="f-g" x="30" y="2" width="220" height="65" rx="10"/>
<text class="f-c f-b" x="140" y="28.6">main</text>
<text class="f-xs" x="140" y="51.4">has the catch</text>
<rect class="f-box" x="30" y="101" width="220" height="42.75" rx="10"/>
<text class="f-c f-b" x="140" y="127.6">methode1</text>
<rect class="f-box" x="30" y="177.75" width="220" height="42.75" rx="10"/>
<text class="f-c f-b" x="140" y="204.4">methode2</text>
<rect class="f-r" x="30" y="254.5" width="220" height="65" rx="10"/>
<text class="f-c f-b" x="140" y="281.1">methode3</text>
<text class="f-xs" x="140" y="303.9">10 / 0 throws here</text>
<path class="f-line" d="M100,69 L100.0,92.0"/>
<polygon class="f-head" points="100.0,100.0 94.0,89.0 106.0,89.0"/>
<path class="f-line" d="M100,145.75 L100.0,168.8"/>
<polygon class="f-head" points="100.0,176.8 94.0,165.8 106.0,165.8"/>
<path class="f-line" d="M100,222.5 L100.0,245.5"/>
<polygon class="f-head" points="100.0,253.5 94.0,242.5 106.0,242.5"/>
<text class="f-xs f-e" x="88" y="88.5">calls</text>
<path class="f-line-r" d="M180,252.5 L180.0,229.5"/>
<polygon class="f-head-r" points="180.0,221.5 186.0,232.5 174.0,232.5"/>
<path class="f-line-r" d="M180,175.75 L180.0,152.8"/>
<polygon class="f-head-r" points="180.0,144.8 186.0,155.8 174.0,155.8"/>
<path class="f-line-r" d="M180,99 L180.0,76.0"/>
<polygon class="f-head-r" points="180.0,68.0 186.0,79.0 174.0,79.0"/>
<text class="f-xs f-bad f-l" x="192" y="242.1">ArithmeticException</text>
<text class="f-s f-b f-l" x="258" y="39.4">caught</text>
</svg>
</figure>

<p class="caption">The exception climbs back up the calls until a catch matches.</p>

The output is `Exception interceptée dans main.` Picture a ball dropped down a staircase of calls, bouncing back up step by step until someone catches it.

<details><summary>Try it: if methode2 printed "fin 2" after calling methode3(), would "fin 2" appear?</summary>

No. The exception stops `methode2` at the call to `methode3()`. The lines after it in `methode2` are skipped, just like the rest of a `try`.

</details>

### Step 8: throw, raising an exception yourself

You can throw an exception yourself when you see a situation that makes no sense. Write `throw`, then a **new** exception object:

```java
static void verifierAge(int age) {
    if (age < 0) {
        throw new IllegalArgumentException("L'âge ne peut pas être négatif.");
    }
    System.out.println("Age valide.");
}
```

| Call | Output |
| --- | --- |
| `verifierAge(20)` | `Age valide.` |
| `verifierAge(-5)` | nothing from this method: `throw` stops it at once |

The text you give to the constructor becomes the message. A caller that catches the exception gets it back with `e.getMessage()`.

<details><summary>Try it: what is wrong with throw IllegalArgumentException("Age");?</summary>

The `new` is missing. `throw` needs an object, and objects are made with `new`.

</details>

### Step 9: throws, the warning on the label

A method that can let a **checked** exception escape must say so in its header, with `throws`:

```java
static void lireFichier() throws IOException {
    // reading that may fail
}
```

Then **every caller** must do one of two things: catch it, or declare it with `throws` too. Otherwise the code does not compile:

```java
static void f() {
    lireFichier();   // error: unreported exception IOException; must be caught or declared to be thrown
}
```

`throws` throws nothing by itself. It is a warning label: "careful, this can fail".

The two words look alike, so exams love them:

| `throw` | `throws` |
| --- | --- |
| throws an exception **now** | **warns** that the method may let one escape |
| in the **body** of a method | in the **header** of a method |
| followed by one object: `throw new X(...)` | followed by one or more types: `throws X, Y` |

Unchecked exceptions never need `throws`. `verifierAge` above needs none, because `IllegalArgumentException` is a `RuntimeException`.

<details><summary>Try it: a method calls lireFichier() inside try { } catch (IOException e) { }. Does it need throws IOException?</summary>

No. It catches the exception itself, so nothing escapes. `throws` is only needed when the exception can leave the method.

</details>

### Step 10: your own exception class

When an error has a meaning in your program, such as an invalid mark, give it its own class. Make it extend `Exception` (checked) or `RuntimeException` (unchecked). Pass the message up with `super(...)`.

```java
public class NoteInvalideException extends Exception {
    public NoteInvalideException(String message) {
        super(message);
    }
}
```

That is all. It is used like a built-in exception:

```java
static void verifierNote(double note) throws NoteInvalideException {
    if (note < 0 || note > 20) {
        throw new NoteInvalideException("La note doit être comprise entre 0 et 20.");
    }
    System.out.println("Note valide.");
}
```

`throws NoteInvalideException` is needed because the class extends `Exception`, so it is checked.

Exceptions can have their own children. TP 8 adds two:

```java
public class NoteTropPetiteException extends NoteInvalideException {
    public NoteTropPetiteException(int n) {
        super("Note trop petite : " + n);
    }
}

public class NoteTropGrandeException extends NoteInvalideException {
    public NoteTropGrandeException(int n) {
        super("Note trop grande : " + n);
    }
}
```

A `catch (NoteInvalideException e)` catches all three. So the two children must be caught **before** their parent.

<details><summary>Try it: if NoteInvalideException extended RuntimeException, would verifierNote still need throws?</summary>

No. It would be unchecked, and the compiler asks nothing for unchecked exceptions.

</details>

### Exam recipe: predict the exact output

Follow the code with a pencil and these rules:

1. Run lines normally until a line throws.
2. Skip the **rest** of that `try` block (or of the method, if there is no `try`).
3. Look at the `catch` blocks from top to bottom. Run the first whose type is the exception's class **or a parent of it**.
4. Run `finally`, if there is one, whatever happened.
5. Continue after the whole `try`/`catch`/`finally`.
6. If no `catch` matched, run `finally`, then climb to the calling method and go back to rule 2 there.
7. If the exception climbs out of `main`, the program stops. Write the crash line as your last output.

### Exam recipe: does it compile?

1. Is a **checked** exception thrown, or a method with `throws` called? Then it must be caught there, or the method must declare it with `throws`.
2. Is a general `catch` above a more specific one in the same `try`? Compile error.
3. Is it `throw X(...)` without `new`? Compile error.

### Exam-style exercise, solved slowly

**Task (TP 8, exercise 4).** With the three note exceptions above, predict the exact output of this program.

```java
public class Exercice4 {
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

    public static void main(String[] args) {
        String[] notes = {"12", "abc", "25", "-3"};
        for (String s : notes) {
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
        }
    }
}
```

The loop runs four times. Take each value in turn.

**Turn 1: s = "12".**

1. `parseInt("12")` gives 12. Not below 0, not above 20.
2. `return 12` is about to happen, but `finally` runs first: `Fin de conversion de 12`.
3. Back in `main`, `convertir` gave 12: `Note = 12`.

**Turn 2: s = "abc".**

1. `parseInt("abc")` throws `NumberFormatException`. The rest of the `try` is skipped.
2. `convertir` has no `catch`, but it has a `finally`: `Fin de conversion de abc`.
3. The exception climbs to `main`. "Note = " is never printed, because `convertir` never gave a value.
4. The first `catch` matches: `Format invalide : For input string: "abc"`.

**Turn 3: s = "25".**

1. 25 is above 20, so `throw new NoteTropGrandeException(25)`. Its message is `Note trop grande : 25`.
2. `finally`: `Fin de conversion de 25`.
3. In `main`, the `catch` blocks are tried in order. `NumberFormatException`: no. `NoteTropPetiteException`: no. `NoteTropGrandeException`: yes.
4. Output: `Trop grande : Note trop grande : 25`.

**Turn 4: s = "-3".**

1. −3 is below 0, so `throw new NoteTropPetiteException(-3)`.
2. `finally`: `Fin de conversion de -3`.
3. The second `catch` matches: `Trop petite : Note trop petite : -3`.

**The full output:**

```text
Fin de conversion de 12
Note = 12
Fin de conversion de abc
Format invalide : For input string: "abc"
Fin de conversion de 25
Trop grande : Note trop grande : 25
Fin de conversion de -3
Trop petite : Note trop petite : -3
```

**The TP's questions.**

- Does `finally` run for "abc" and for "25"? Yes, both times. It runs whether an exception happened or not.
- Why do the two child `catch` blocks come before `catch (NoteInvalideException e)`? Because the parent block also matches its children. Placed first, it would catch them all, the child blocks could never run, and the compiler would refuse the code.
- Why does `convertir` declare `throws NoteInvalideException`? It throws checked exceptions and does not catch them. One `throws` with the parent type covers both children.

### Remember this

- An exception skips the rest of its `try` for good. Java never comes back.
- The first matching `catch`, from top to bottom, runs. Specific types first, `Exception` last.
- `finally` always runs, with or without an exception.
- Unchecked means `RuntimeException` and below: the compiler asks nothing.
- Checked exceptions must be caught or declared with `throws`, even by a method that only passes them on.
- `throw new X("message")` throws now. `throws X` in the header warns.
- An uncaught exception climbs to the caller, step by step, until a `catch` matches.
- Your own exception: `class MyException extends Exception { ... super(message); }`.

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
