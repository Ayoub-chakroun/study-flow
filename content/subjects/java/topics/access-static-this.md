---
id: access-static-this
title: Access, static, this and packages
lang: en
minutes: 35
tags: [java, chapter-3, encapsulation, static]
prereqs: [classes-and-objects]
sources:
  - title: Chapitre 3, la POO avec Java
    url: https://github.com/akilelkamel/POO-Java/blob/main/slides/chapter3.pdf
  - title: Chapitre 4, paquetages
    url: https://github.com/akilelkamel/POO-Java/blob/main/slides/chapter4.pdf
  - title: TP 4, constructeurs et visibilité
    url: https://github.com/akilelkamel/POO-Java/blob/main/TPs/TP04.pdf
---

## Learn

You can now write a class with fields, constructors and methods. This lesson is about **who may use what**. Access keywords decide which classes see a field or a method. `static` decides whether a member belongs to each object or to the class as a whole. `this` names the current object, and packages group classes into folders.

Exams test all four, often with short "does it compile?" questions.

### Encapsulation: the black box

The course describes an object as a black box. Other classes talk to it only through messages, its **public methods**. Together, those methods are the object's **interface**. What is inside, the fields and the helper methods, stays hidden.

So the usual rule is: **fields `private`, methods `public`**. The course gives three reasons:

1. **Security.** Private data cannot be read or changed from outside.
2. **Integrity.** Every change goes through a method, which can check the value first. A setter can refuse a negative age.
3. **Teamwork.** Other developers only need the method signatures. You can change the inside of your class without breaking their code.

```java
public class Account {
    private double balance;              // hidden

    public void deposit(double amount) { // the interface
        if (amount > 0) {
            balance += amount;
        }
    }
    public double getBalance() {
        return balance;
    }
}
```

Nobody outside can write `acc.balance = -1000;`. The only way in is `deposit`, and it refuses a negative amount.

### The four access levels

Java has four levels, from the most closed to the most open. "No keyword" is a level of its own, often called **package** access.

| Keyword | Same class | Other class, same package | Subclass, other package | Any class, other package |
| --- | --- | --- | --- | --- |
| `private` | yes | no | no | no |
| (none) | yes | yes | no | no |
| `protected` | yes | yes | yes, through inheritance | no |
| `public` | yes | yes | yes | yes |

Read the table row by row:

- `private`: only the class itself. Even its subclasses cannot see it.
- no keyword: every class of the same package, nobody outside it.
- `protected`: like no keyword, plus the subclasses in other packages.
- `public`: everyone.

**The protected detail.** A subclass in another package sees a protected field `w` as its own inherited field, so it can write `w`. It still cannot write `a.w` on some other object `new A()`, because that object is not "itself". TP 4 exercise 5 tests exactly this.

**Access to a class is separate from access to its members.** A top-level class is either `public` (usable everywhere, with an `import`) or has no keyword (usable only in its package). The course's example:

```java
package pckg1;
public class A {            // the class is visible everywhere
    void f1() { }           // but f1 only inside pckg1
    public void f2() { }
}

package pckg2;
import pckg1.A;
class B {
    public void g() {
        A a = new A();      // OK: A is public
        a.f1();             // error: f1 is not public in A
        a.f2();             // OK
    }
}
```

<details><summary>Check yourself: in the 2025 test, is it true that "a class whose fields are all private cannot be declared public"?</summary>

False. The class's own access and its members' access are independent. A `public` class with only `private` fields is the normal, encapsulated case.

</details>

### static fields: one copy for the whole class

A normal field is an **instance variable**: each object has its own copy. A field marked `static` is a **class variable**: there is one copy, stored with the class and shared by every object.

The course's example uses both kinds in one class:

```java
class BankAccount {
    int balance;              // one per account
    static int totalDeposits; // one for all accounts

    void deposit(int amount) {
        balance += amount;
        totalDeposits += amount;
    }
}

BankAccount c1 = new BankAccount();
BankAccount c2 = new BankAccount();
c1.deposit(100);
c2.deposit(50);
// c1.balance = 100, c2.balance = 50, BankAccount.totalDeposits = 150
```

<figure class="fig">
<svg viewBox="0 0 340 221" role="img" aria-label="Two objects share one static field">
<rect class="f-a" x="20" y="2" width="300" height="91" rx="10"/>
<text class="f-c f-b" x="170" y="28.6">class BankAccount</text>
<text class="f-c" x="170" y="53.4">static totalDeposits = 150</text>
<text class="f-s" x="170" y="77.2">one copy for all accounts</text>
<rect class="f-box" x="6" y="149" width="160" height="67.5" rx="10"/>
<text class="f-c f-b" x="86" y="175.6">c1</text>
<text class="f-c" x="86" y="200.4">balance = 100</text>
<path class="f-line f-dash" d="M86,147 L119.1,101.5"/>
<polygon class="f-head" points="123.8,95.0 122.2,107.4 112.5,100.4"/>
<rect class="f-box" x="174" y="149" width="160" height="67.5" rx="10"/>
<text class="f-c f-b" x="254" y="175.6">c2</text>
<text class="f-c" x="254" y="200.4">balance = 50</text>
<path class="f-line f-dash" d="M254,147 L220.9,101.5"/>
<polygon class="f-head" points="216.2,95.0 227.5,100.4 217.8,107.4"/>
</svg>
</figure>
<p class="caption">Each object has its own balance. Both share the one static total.</p>

A static field is created and initialised **once**, when Java loads the class, before any object exists. Refer to it with the class name, `BankAccount.totalDeposits`. Java also accepts `c1.totalDeposits`, but that hides the fact that the value is shared, so avoid it.

The classic use is a counter of created objects:

```java
public class Student {
    private static int count = 0;

    public Student() {
        count++;                 // every new Student adds one
    }
    public static int getCount() {
        return count;
    }
}
```

### static methods: no object needed

A **class method** is marked `static` and runs without any object. Call it with the class name: `Student.getCount()`, `Math.sqrt(16)`, `Math.max(3, 7)`.

Because there may be no object, a static method has no `this`. So it cannot touch instance fields or call instance methods directly. The compiler refuses:

```java
public class S {
    int x = 5;
    void hello() { }

    static int f() {
        return x;    // error: non-static variable x cannot be referenced from a static context
    }
}
```

The course's rule: make a method static only when its work does not depend on one particular object. Counting all students fits. Changing one student's name does not.

This explains a common surprise. `main` is static, so inside `main` you cannot call an instance method of the same class directly. Create an object first, then call the method on it.

### Constants and the keyword final

`final` means "cannot change any more". It works at three levels:

| `final` on | Meaning |
| --- | --- |
| a variable | a constant: it can be assigned once only |
| a method | subclasses cannot override it |
| a class | nobody can extend it (`String` is final) |

A shared constant combines both keywords: `static` for one copy, `final` so it never changes. By convention its name is in capitals.

```java
public static final String LE_NOM = "inconnu";

String s = Student.LE_NOM;   // used from another class
```

**`static` is not `final`.** Exams test this confusion. A `static` field is shared, but it can change, like the counter above. A `final` field cannot change, but without `static` each object has its own copy.

<details><summary>Check yourself: true or false, "a field is marked static when its value must not change during the program"?</summary>

False. That describes `final`. `static` means one copy shared by the whole class, and its value can change.

</details>

### The order of modifiers

The slides give one pattern for each kind of declaration. Square brackets mean "optional", and the order shown is the usual one:

```
[public | abstract | final] class Name [extends Parent] [implements Interface]
[access] [static] [final] [transient] [volatile] Type field
[access] [static] [abstract] [final] [native] [synchronized] ReturnType method(params)
```

| Keyword | On | Meaning |
| --- | --- | --- |
| `transient` | a field | not saved when the object is written to a file |
| `volatile` | a field | can be changed by several threads at once |
| `native` | a method | written in another language than Java |
| `synchronized` | a method | one thread at a time runs it |

These four keywords are named on the slides only, without examples, and use threads or files that the course does not cover. Know the meaning in one line.

Some combinations never compile, and the compiler says `illegal combination of modifiers`:

- `abstract` with `static`, `private` or `final` on a method: an abstract method must be overridden, and none of these three can be.
- `abstract` with `final` on a class: an abstract class must be extended, and a final class cannot be.

<details><summary>Check yourself: does <code>abstract class A { private abstract void f(); }</code> compile?</summary>

No: `illegal combination of modifiers: abstract and private`. A private method is invisible to subclasses, so no subclass could ever give it a body.

</details>

### this: the current object

Inside an instance method or a constructor, `this` is a reference to the object that is running the code. It has two main uses.

**1. Lifting an ambiguity.** When a parameter has the same name as a field, the plain name means the parameter. `this.` reaches the field:

```java
public Date(int j, int m, int a) {
    this.j = j;
    this.m = m;
    this.a = a;
}
```

**2. Calling another constructor.** `this(...)` runs another constructor of the same class. It must be the **first** instruction:

```java
public Date() {
    this(1, 1, 1900);    // the default date
}
```

If anything comes before it, the compiler says "call to this must be first statement in constructor". And since a static method has no current object, `this` cannot appear in it.

### Packages

A **package** groups classes that deal with the same kind of work, like a library. `java.io` holds input and output, `java.util` holds collections.

- Each package is a folder, and each class is a file in it. `java.awt.Point` is the file `java/awt/Point.class`.
- The line `package exemple;` at the top of a file puts its class in the package `exemple`.
- A file with no `package` line belongs to the **default package**, the current folder.
- Packages nest: `pack.souspack.exemple` is the folder `pack/souspack/exemple`.

To use a class from another package, write its full name, or import it once:

```java
pckg1.Point p = new pckg1.Point(2, 5);   // full name every time

import pckg1.Point;                      // or import one class
import pckg1.*;                          // or every class of the package
```

The package `java.lang` is imported automatically. That is why you can use `String`, `Math`, `System` and `Integer` without any `import`.

### Worked example: the robot (TP 4)

**Task.** TP 4 exercise 1 asks for a class `Robot` with a position `(x, y)` and an orientation among north, east, south and west, coded 1 to 4. The robot turns right or left and moves forward by `d` steps. We also count how many robots were created.

**Step 1: constants for the orientation.** Writing `orientation == 3` in the code says nothing. Named constants say what they mean. They are the same for every robot and never change, so they are `public static final`.

**Step 2: fields.** Position and orientation belong to each robot, so they are private instance fields. The counter belongs to the class, so it is `private static`.

**Step 3: constructors.** One full constructor, and one with no parameters that reuses it through `this(...)`.

**Step 4: turning.** Turning right goes 1 → 2 → 3 → 4 → 1, which is `orientation % 4 + 1`. Turning left goes 1 → 4 → 3 → 2 → 1, which is `(orientation + 2) % 4 + 1`. Try each value to check.

```java
public class Robot {
    public static final int NORD = 1;
    public static final int EST = 2;
    public static final int SUD = 3;
    public static final int OUEST = 4;

    private static int nbRobots = 0;

    private int x;
    private int y;
    private int orientation;

    public Robot(int x, int y, int orientation) {
        this.x = x;
        this.y = y;
        this.orientation = orientation;
        nbRobots++;
    }

    public Robot() {
        this(0, 0, NORD);
    }

    public void tournerADroite() {
        orientation = orientation % 4 + 1;
    }

    public void tournerAGauche() {
        orientation = (orientation + 2) % 4 + 1;
    }

    public void avancer(int d) {
        switch (orientation) {
            case NORD:  y += d; break;
            case EST:   x += d; break;
            case SUD:   y -= d; break;
            case OUEST: x -= d; break;
        }
    }

    public static int getNbRobots() {
        return nbRobots;
    }

    public void afficher() {
        String[] noms = {"", "Nord", "Est", "Sud", "Ouest"};
        System.out.println("(" + x + ", " + y + ") " + noms[orientation]);
    }
}
```

**Step 5: test it.**

```java
Robot r = new Robot();      // (0, 0), facing north
r.avancer(3);               // (0, 3)
r.tournerADroite();         // facing east
r.avancer(2);               // (2, 3)
r.tournerAGauche();
r.tournerAGauche();         // facing west
r.avancer(5);               // (-3, 3)
r.afficher();               // (-3, 3) Ouest

Robot r2 = new Robot(1, 1, Robot.SUD);
System.out.println(Robot.getNbRobots());   // 2
```

**Check the design.** Outside code uses `Robot.SUD`, never the raw number 3. The constructor with no parameters adds to the counter too, because it goes through `this(...)`. Nobody outside can teleport the robot, since `x` and `y` are private.

The TP sheet lists the codes with a typo ("3 pour Est"). The intended order is north 1, east 2, south 3, west 4.

### Exam pattern: true or false on keywords

Both papers open with "true or false" statements on `static`, `final`, access and `Object`. The trap is almost always a swap: `static` for `final`, subclass for superclass, the access of a class for the access of its fields. Each answer below was checked with the compiler.

| Statement | Answer | Why |
| --- | --- | --- |
| A field is `static` when its value must not change. | False | `static` means shared by the class. Unchanging is `final`. |
| A `static` field is shared by all instances. | True | One copy for the whole class. |
| A `final` method cannot be overridden. | True | The compiler says "cannot override". |
| A class whose fields are all `private` cannot be `public`. | False | Class access and field access are independent. |
| `Object` is a subclass of every class. | False | It is the superclass of every class. |
| A `static` method can use `this`. | False | There is no current object in a static method. |
| A `final` class can be extended. | False | "cannot inherit from final". |
| A `final` field must get its value exactly once. | True | At its declaration, or in every constructor. |
| `final Point p` means the point's `x` can never change. | False | Only the reference is frozen. `p.setX(5)` still works. |
| A member with no access keyword is visible everywhere. | False | Only in the same package. |
| A constructor can be `private`. | True | Then only the class itself can call `new`. |
| A class can be `abstract` and `final`. | False | "illegal combination of modifiers". |

**How to answer.** Underline the keyword. Say its real meaning in a few words. Compare with the statement. If it is false, write the correct version: the reason earns the marks.

### Worked example: a unique id for every object

The 2025 test asks for "an integer that is the room's unique identifier". Here is a way to make such an id automatic.

**Task.** Each `Ticket` gets a unique id on its own: 1 for the first ticket created, then 2, and so on. The id never changes. The class also tells how many tickets were created. Test: print the count, create three tickets (Dune, Coco, Dune), print them, print the count.

**Decision 1: the counter.** It belongs to no single ticket and must survive between `new` calls. So it is `private static int compteur = 0;`.

**Decision 2: the id.** Each ticket has its own, and it never changes. So it is `private final int id;`, with a getter and no setter.

**Decision 3: the constructor.** Add 1 to the shared counter, then copy it into this ticket's id.

**Decision 4: reading the count.** `getCompteur()` uses only the static field, so it is `static` too. It can be called with the class name, even before any ticket exists.

```java
public class Ticket {
    private static int compteur = 0;
    private final int id;
    private String film;

    public Ticket(String film) {
        compteur++;
        this.id = compteur;
        this.film = film;
    }

    public int getId() { return id; }
    public static int getCompteur() { return compteur; }

    @Override
    public String toString() { return "Ticket " + id + " (" + film + ")"; }
}
```

```java
public class TestTicket {
    public static void main(String[] args) {
        System.out.println(Ticket.getCompteur());
        Ticket a = new Ticket("Dune");
        Ticket b = new Ticket("Coco");
        Ticket c = new Ticket("Dune");
        System.out.println(a + " / " + b + " / " + c);
        System.out.println(Ticket.getCompteur());
    }
}
```

```text
0
Ticket 1 (Dune) / Ticket 2 (Coco) / Ticket 3 (Dune)
3
```

**The trap: a static id.** Write `private static int id;` instead, and run the same three `new` calls. Every ticket shows the id 3. There is one `id` for the whole class, and each new ticket overwrites it.

**In one sentence:** a `static` counter shared by the class, plus a `final` id set once in the constructor, gives each object its own number that never changes.

### Common mistakes

- **Making fields `public` to avoid writing getters.** It breaks encapsulation: nobody can check the values any more.
- **Thinking "no keyword" means `public`.** It means visible in the same package only.
- **Using an instance field or `this` in a static method.** The compiler refuses: there is no current object.
- **Calling an instance method from `main` without an object.** Create one with `new` first.
- **Mixing up `static` and `final`.** Shared is not the same as constant.
- **Putting `this(...)` after another instruction.** It must be the first line of the constructor.
- **Reading a `protected` field through another object from another package.** `w` works in the subclass, `new A().w` does not.
- **Making the id `static`.** All objects then share one id and show the last value given.
- **Writing `this.id = compteur++;` and expecting 1 first.** `compteur++` gives the old value, so ids start at 0. Write `++compteur`, or add 1 on the line before.
- **A `final` field that one constructor forgets to set.** Compile error: "variable id might not have been initialized".
- **Thinking `final Point p` freezes the point.** Only the reference is frozen. `p = new Point();` is refused, but `p.setX(5);` works.

### In one sentence

Fields are private behind public methods, `static` members are shared by the class, `final` freezes a value, and `this` is the object running the code.

## Learn (beginner)

This version starts from zero. It answers three questions that exams ask again and again. Who may use this field or method? Does it belong to each object, or to the whole class? Can it still change? Each step answers one small part.

### What you will be able to do

After this lesson you can:

1. say whether a line that uses a field or method of another class compiles;
2. choose between `private`, no keyword, `protected` and `public`;
3. tell when a field or method should be `static`;
4. tell `static` and `final` apart, which exams test often;
5. put a class in a package and use a class from another package;
6. write the TP 4 robot, with constants and a counter.

### Step 1: the object as a black box

Think of a coffee machine. You press buttons: "espresso", "add water". You never open it to move the gears by hand. If you did, you could break it.

An object works the same way:

| Coffee machine | Java object |
| --- | --- |
| the buttons | its `public` methods |
| the gears inside | its `private` fields |

The list of buttons is the object's **interface**. Hiding the inside is called **encapsulation**. The course gives three reasons for it:

1. **Security:** nobody outside can read or change the hidden data.
2. **Integrity:** every change goes through a method, which can check the value first.
3. **Teamwork:** others only need the method headers. You can change the inside without breaking their code.

```java
public class Account {
    private double balance;

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public double getBalance() {
        return balance;
    }
}
```

From another class, `acc.balance = -1000;` is refused by the compiler. `acc.deposit(-1000)` compiles, but the method ignores the bad amount. The money stays safe.

<details><summary>Try it: why is a setter that checks its value safer than a public field?</summary>

A public field can receive any value from anywhere, even nonsense. A setter runs your check first and can refuse a bad value.

</details>

### Step 2: packages, the folders of classes

A **package** is a folder of classes that belong together. Java's own classes live in packages: `java.util` holds lists and dates, `java.io` holds files.

| You write | It means |
| --- | --- |
| `package pckg1;` at the top of a file | this class goes in the folder `pckg1` |
| no `package` line | the class is in the **default package**: the current folder |
| `pack.souspack.exemple` | the folder `pack/souspack/exemple` |

To use a class from another package, import it once at the top of the file:

```java
import pckg1.Point;    // one class
import pckg1.*;        // every class of pckg1
```

Without `import`, you must write the full name each time: `pckg1.Point p = new pckg1.Point(2, 5);`.

One package is imported automatically: `java.lang`. That is why `String`, `Math` and `System` need no `import`.

<details><summary>Try it: a file starts with package geo; and declares class Cercle. In which folder is the file?</summary>

In the folder `geo`, as `geo/Cercle.java`.

</details>

### Step 3: the four access levels

Every field and method has an access level. It says **who** can use it. There are four, from the most closed to the most open:

| Keyword | Who can use it |
| --- | --- |
| `private` | only the class itself |
| no keyword | every class in the **same package** |
| `protected` | the same package, **plus** subclasses in other packages |
| `public` | everyone |

The course shows the same thing as a table of yes and no:

| Keyword | Same class | Same package | Subclass, other package | Other package |
| --- | --- | --- | --- | --- |
| `private` | yes | no | no | no |
| (none) | yes | yes | no | no |
| `protected` | yes | yes | yes | no |
| `public` | yes | yes | yes | yes |

The trap: **no keyword does not mean public**. It means "only my package".

The class itself also has a level, separate from its members. A `public class` can be used everywhere (with an `import`). A class with no keyword can only be used in its own package.

```java
package pckg1;
public class A {
    void f1() { }           // no keyword: only inside pckg1
    public void f2() { }    // everyone
}
```

```java
package pckg2;
import pckg1.A;

class B {
    void g() {
        A a = new A();      // OK: class A is public
        a.f2();             // OK: f2 is public
        a.f1();             // error: f1 has no keyword, and B is in another package
    }
}
```

<details><summary>Try it: true or false, "a class whose fields are all private cannot be public"?</summary>

False. The class's level and its fields' levels are separate. A `public` class with `private` fields is the normal case.

</details>

### Step 4: the protected detail

`protected` is for inheritance, which has its own lesson. Here is the one detail exams test.

Say class `A` in package `p1` has `protected int w;`. Class `C` in package `p2` extends `A`.

| Line inside C | Compiles? | Why |
| --- | --- | --- |
| `w = 5;` | yes | `C` uses its own inherited `w` |
| `this.w = 5;` | yes | same thing |
| `new A().w = 5;` | no | another object's `w`, seen from another package |

So a subclass in another package can touch the protected field **of itself**, not of some other `A` object.

<details><summary>Try it: in the same situation, does new C().w = 5; written inside C compile?</summary>

Yes. The object is a `C`, the same kind as the class that holds the code, so it counts as access through inheritance.

</details>

### Step 5: static fields, one copy for everybody

Picture a classroom. Every student has their own notebook. But there is only one board on the wall, and everybody sees the same board.

| Classroom | Java |
| --- | --- |
| each student's notebook | a normal field: one per object |
| the board on the wall | a `static` field: one for the whole class |

A normal field is an **instance variable**. A `static` field is a **class variable**. The course's example puts both in one class:

```java
class BankAccount {
    int solde;               // one per account
    static int soldePrim;    // one for all accounts

    void deposit(int amount) {
        solde += amount;
        soldePrim += amount;
    }
}
```

```java
BankAccount c1 = new BankAccount();
BankAccount c2 = new BankAccount();
c1.deposit(100);
c2.deposit(50);
```

After these lines:

| Variable | Value | Why |
| --- | --- | --- |
| `c1.solde` | 100 | only `c1` received 100 |
| `c2.solde` | 50 | only `c2` received 50 |
| `BankAccount.soldePrim` | 150 | both deposits went to the same shared box |

Use a static field with the **class name**: `BankAccount.soldePrim`. It exists as soon as Java loads the class, even before any object is created.

The most common use is a counter of objects:

```java
public class Etudiant {
    private static int leNombreEtudiants = 0;

    public Etudiant() {
        leNombreEtudiants++;
    }
}
```

Each `new Etudiant()` runs the constructor, which adds 1 to the one shared counter.

<details><summary>Try it: three Etudiant objects are created. What is leNombreEtudiants? What would it be without static?</summary>

With `static`, it is 3: one shared counter, raised three times. Without `static`, each student has its own counter, raised once, so each one holds 1.

</details>

### Step 6: static methods, no object needed

A method marked `static` is a **class method**. You call it with the class name, without creating any object:

```java
public static int nombreEtudiants() {
    return leNombreEtudiants;
}

int n = Etudiant.nombreEtudiants();
```

You already know some: `Math.sqrt(16)` gives 4.0, and `Math.max(3, 7)` gives 7. Nobody writes `new Math()`.

Because there may be no object at all, a static method has **no `this`**. So it cannot use a normal field or call a normal method directly:

```java
public class S {
    int x = 5;

    static int f() {
        return x;   // error: non-static variable x cannot be referenced from a static context
    }
}
```

The course's rule: make a method `static` only when its work does not depend on one particular object. "How many students exist?" fits. "Change this student's name" does not.

This explains a common surprise: `main` is `static`. So inside `main`, create an object first, then call its methods.

<details><summary>Try it: should a method that computes the average of two numbers given as parameters be static? And a method that returns one student's average?</summary>

The first can be static: it needs only its parameters. The second cannot: it reads the marks of one particular student, so it needs an object.

</details>

### Step 7: final, the value that cannot change

`final` means "fixed for good". It works in three places:

| `final` on | Meaning |
| --- | --- |
| a variable | it gets a value once, then never changes |
| a method | subclasses cannot rewrite it |
| a class | nobody can extend it (`String` is final) |

A shared constant uses **both** words: `static` for one copy, `final` so it never changes. Its name is written in capitals by habit.

```java
public static final String LE_NOM = "inconnu";

String s = Etudiant.LE_NOM;    // from another class
```

Now the confusion that exams love:

| Word | Question it answers | Can the value change? |
| --- | --- | --- |
| `static` | one copy or one per object? | yes |
| `final` | fixed or not? | no |

The student counter is `static` but not `final`: it is shared, and it grows.

<details><summary>Try it: true or false, "a field is marked static when its value must not change"?</summary>

False. That is `final`. `static` means one copy shared by the whole class, and its value can change.

</details>

### Step 8: this, a short reminder

`this` means "the object running this code". It has two uses, already seen in the lesson on classes:

```java
public Date(int j, int m, int a) {
    this.j = j;        // 1. field j = parameter j
    this.m = m;
    this.a = a;
}

public Date() {
    this(1, 1, 1900);  // 2. call the other constructor, on the first line only
}
```

Two rules:

1. `this(...)` must be the **first** line of a constructor. (Java 25 relaxed this, but the course and its exams use this rule.)
2. `this` cannot appear in a `static` method: there may be no current object.

<details><summary>Try it: a constructor first prints a message, then calls this(0, 0). Does it compile?</summary>

No. `this(...)` must be the first instruction. The compiler says the call to `this` must be the first statement.

</details>

### Exam recipe: does this access compile?

For a line like `obj.member` written in class `K`:

1. Find where `member` is declared, and its keyword.
2. `public`: yes.
3. `private`: only if `K` is that same class.
4. No keyword: only if `K` is in the same package.
5. `protected`: if same package, yes. If not, only when `K` is a subclass using its own inherited member.
6. Also check the class: if the class itself has no keyword, other packages cannot even name it.

### Exam recipe: static or not?

Ask, for each field or method: "Does it depend on one particular object?"

| Answer | Choose |
| --- | --- |
| yes: each object has its own value | normal (no `static`) |
| no: one value for all, or a counter | `static` |
| no, and it must never change | `static final`, name in capitals |

### Exam-style exercise, solved slowly

**Task (TP 4, exercise 1).** A robot has a position `x, y` (whole numbers) and an orientation from 1 to 4: 1 north, 2 east, 3 south, 4 west. It can turn right, turn left, and move forward by `d` steps. It can display itself. Also count how many robots were created.

The TP sheet prints "3 pour Est" by mistake. The intended order is north 1, east 2, south 3, west 4.

**Decision 1: constants for the four directions.** Writing `orientation == 3` tells a reader nothing. `orientation == SUD` does. These values are the same for every robot and never change, so they are `public static final`.

**Decision 2: the fields.** Each robot has its own position and orientation: normal `private` fields. The counter is one for all robots: `private static`.

**Decision 3: two constructors.** A full one, which also adds 1 to the counter. One with no parameters, which calls the full one with `this(0, 0, NORD)`. Because it goes through the full one, it adds to the counter too.

**Decision 4: turning right.** North → east → south → west → north means 1 → 2 → 3 → 4 → 1. The formula `orientation % 4 + 1` does it. Check every value:

| orientation | `% 4` | `+ 1` |
| --- | --- | --- |
| 1 | 1 | 2 |
| 2 | 2 | 3 |
| 3 | 3 | 4 |
| 4 | 0 | 1 |

**Decision 5: turning left.** 1 → 4 → 3 → 2 → 1. The formula `(orientation + 2) % 4 + 1` does it:

| orientation | `+ 2` | `% 4` | `+ 1` |
| --- | --- | --- | --- |
| 1 | 3 | 3 | 4 |
| 2 | 4 | 0 | 1 |
| 3 | 5 | 1 | 2 |
| 4 | 6 | 2 | 3 |

If formulas scare you, a `switch` with four cases is also correct.

**Decision 6: moving.** North adds to `y`, south removes from `y`, east adds to `x`, west removes from `x`.

```java
public class Robot {
    public static final int NORD = 1;
    public static final int EST = 2;
    public static final int SUD = 3;
    public static final int OUEST = 4;

    private static int nbRobots = 0;

    private int x;
    private int y;
    private int orientation;

    public Robot(int x, int y, int orientation) {
        this.x = x;
        this.y = y;
        this.orientation = orientation;
        nbRobots++;
    }

    public Robot() {
        this(0, 0, NORD);
    }

    public void tournerADroite() {
        orientation = orientation % 4 + 1;
    }

    public void tournerAGauche() {
        orientation = (orientation + 2) % 4 + 1;
    }

    public void avancer(int d) {
        switch (orientation) {
            case NORD:  y += d; break;
            case EST:   x += d; break;
            case SUD:   y -= d; break;
            case OUEST: x -= d; break;
        }
    }

    public static int getNbRobots() {
        return nbRobots;
    }

    public int getX() {
        return x;
    }

    public int getY() {
        return y;
    }

    public void afficher() {
        String[] noms = {"", "Nord", "Est", "Sud", "Ouest"};
        System.out.println("(" + x + ", " + y + ") " + noms[orientation]);
    }
}
```

**Decision 7: test it, and follow it by hand.**

```java
public class TestRobot {
    public static void main(String[] args) {
        Robot r = new Robot();
        r.avancer(3);
        r.tournerADroite();
        r.avancer(2);
        r.tournerAGauche();
        r.tournerAGauche();
        r.avancer(5);
        r.afficher();

        Robot r2 = new Robot(1, 1, Robot.SUD);
        r2.afficher();
        System.out.println(Robot.getNbRobots());
    }
}
```

| Line | x | y | facing |
| --- | --- | --- | --- |
| `new Robot()` | 0 | 0 | Nord |
| `avancer(3)` | 0 | 3 | Nord |
| `tournerADroite()` | 0 | 3 | Est |
| `avancer(2)` | 2 | 3 | Est |
| `tournerAGauche()` twice | 2 | 3 | Ouest |
| `avancer(5)` | -3 | 3 | Ouest |

The screen shows:

```text
(-3, 3) Ouest
(1, 1) Sud
2
```

The last line is 2 because each `new Robot` added 1 to the one shared counter.

### Exam recipe: true or false on a keyword

1. **Underline the keyword** in the statement.
2. **Say its real meaning.** `static`: shared by the class. `final`: cannot change (a value), cannot be overridden (a method), cannot be extended (a class). `private`: this class only. No keyword: same package. `abstract`: no `new`. `Object`: the parent of every class.
3. **Look for a swap.** `static` for `final`, subclass for superclass, class access for field access.
4. **Answer, then correct.** If the statement is false, write the true version in one line.

<details><summary>Try it: true or false? (a) "A static method can read an instance field directly." (b) "A constructor can be private." (c) "final int[] t = {1, 2}; t[0] = 9; does not compile."</summary>

(a) False: a static method has no current object, so it cannot use `this` or instance fields directly. (b) True: then only the class itself calls `new`. (c) False: `final` freezes the reference `t`, not the cells, so `t[0] = 9;` compiles. Only `t = new int[3];` is refused.

</details>

### Remember this

- Fields `private`, methods others need `public`.
- No keyword means "same package only", not public.
- `protected` adds subclasses in other packages, through their own inherited member.
- `static` means one copy for the whole class. Call it with the class name.
- A `static` method has no `this` and cannot use normal fields directly.
- `final` means it cannot change. A constant is `public static final`, in capitals.
- `this(...)` must be the first line of a constructor.
- Unique id: `private static int compteur` plus `private final int id`, set in the constructor with `this.id = ++compteur;`.
- `final` on an object variable freezes the reference, not the object.
- `abstract` and `final` never go together.

## Key points

- Encapsulation: private fields, public methods.
- Access levels: `private` < none < `protected` < `public`.
- `static` members belong to the class and are shared.
- A static method cannot use instance fields.
- `this` is the current object. `this(...)` calls another constructor.
- `java.lang` is imported automatically.
- No keyword means package access: same package only.
- A static field is initialised once, when the class is loaded. Refer to it as `ClassName.field`.
- `final` variable: constant. `final` method: no override. `final` class: no subclass.
- Shared constants are `public static final`, with names in capitals.
- A package is a folder; `package x;` puts a class in it; `import` avoids the full name.

## Cards

Q: What is encapsulation?
A: Hiding the data and exposing only the public methods (the interface).

Q: Visibility of a member with no modifier?
A: Visible to the classes of the same package.

Q: What does `protected` allow?
A: Access from the same package and from subclasses.

Q: What is a static variable?
A: A variable with one copy shared by all objects of the class.

Q: How do you call a static method?
A: With the class name, like `Student.getCount()`.

Q: Why can a static method not use instance fields?
A: It runs without any object, so there is no instance to read from.

Q: What does `this(...)` do in a constructor?
A: It calls another constructor of the same class. It must be the first line.

Q: Which package is imported automatically?
A: `java.lang`.

Q: Give the three reasons the course gives for private fields.
A: Security of the data, integrity (every change goes through a method that can check it), and independence between developers' code.

Q: What is the difference between `static` and `final` on a field?
A: `static` means one copy shared by the class, and it can still change. `final` means the value cannot change after it is set.

Q: What does `final` mean on a method? On a class?
A: A `final` method cannot be overridden. A `final` class cannot be extended.

Q: When is a static field initialised?
A: Once, when Java loads the class, before any object is created.

Q: Can a subclass in another package write `new A().w` for a protected field `w` of `A`?
A: No. It can use `w` as its own inherited field, but not through another `A` object.

Q: Where does the class `pack.util.Tool` live on disk?
A: In the file `pack/util/Tool.class`: each package is a folder.

Q: How do you give each object a unique number automatically?
A: A shared `private static int compteur = 0;`, a `private final int id;`, and `this.id = ++compteur;` in the constructor.

Q: `int k = 0; int x = k++;` What is x? And with `++k`?
A: `k++` gives the old value, so x is 0. `++k` adds first, so it would give 1.

Q: `final Point p = new Point(); p.setX(5);` Does it compile?
A: Yes. `final` freezes the reference: `p = new Point();` is refused, but the object itself can change.

Q: Can a class be `abstract` and `final`?
A: No. An abstract class must be extended and a final class cannot be: "illegal combination of modifiers".

Q: True or false: "a constructor can be private".
A: True. Then only the class itself can call `new`, for example from a static method.

Q: Which modifiers can never go with `abstract` on a method?
A: `static`, `private` and `final`. The compiler says "illegal combination of modifiers".

Q: What do `native` and `synchronized` mean on a method?
A: `native`: written in another language. `synchronized`: one thread at a time runs it.

## Quiz

### Which modifier makes a field visible only inside its class?
- [ ] `protected`
- [x] `private`
- [ ] no modifier
> `private` is the strictest level.

### A class has `private static int count`. How many copies exist for 100 objects?
- [ ] 100
- [x] 1
- [ ] 0
> A static field belongs to the class, not to objects.

### What is wrong with `Student(String name) { name = name; }`?
- [x] The field is never assigned
- [ ] The constructor has no return type
- [ ] `name` is private
> The parameter hides the field. Write `this.name = name`.

### Which class can use a `protected` member of `A`?
- [ ] Only `A`
- [x] A subclass of `A`
- [ ] Nobody
> Subclasses and the same package can use it.

### `class S { int x; static int f() { return x; } }` does what?
- [ ] Returns 0
- [x] Does not compile
- [ ] Returns `null`
> A static method has no object, so it cannot read the instance field `x`.

### After `c1.deposit(100); c2.deposit(50);`, what is the static field `totalDeposits`?
- [ ] 100
- [ ] 50
- [x] 150
> Both objects add to the one shared copy.

### Which statement is true?
- [ ] A `static` field can never change
- [ ] A class with only private fields cannot be `public`
- [x] A `final` method cannot be overridden in a subclass
- [ ] A member with no keyword is visible everywhere
> `final` on a method blocks overriding. The other three are common exam traps.

### A class has `private static int compteur = 0;` and `private static int id;`. Its constructor does `compteur++; id = compteur;`. Three objects are created. What id does each one show?
- [ ] 1, 2 and 3
- [x] 3, 3 and 3
- [ ] 0, 1 and 2
> `id` is static, so there is one copy for the whole class. Each new object overwrites it, and all three read the last value, 3.

## Practice

1. Add a counter to a class `Car` so you know how many cars were created.
   <details><summary>Solution</summary>

   ```java
   class Car {
       private static int count = 0;
       Car() { count++; }
       static int getCount() { return count; }
   }
   ```

   </details>

2. Make `setAge` refuse negative values.
   <details><summary>Solution</summary>

   ```java
   public void setAge(int age) {
       if (age >= 0) this.age = age;
   }
   ```

   </details>

3. TP 4 exercise 5: class `A` in package `p1` has `private int x`, `public int y`, `protected int w` and `int z`. Which of the four can each class read directly: `A` itself, a subclass `B` in `p1`, a non-subclass `C` in `p1`, a subclass `D` in `p2`, and a non-subclass `E` in `p2`?
   <details><summary>Solution</summary>

   - `A`: `x`, `y`, `w`, `z`.
   - `B` (subclass, same package): `y`, `w`, `z`. Never `x`.
   - `C` (same package, through `new A()`): `y`, `w`, `z`.
   - `D` (subclass, other package): `y` and its inherited `w`. Not `z`, and not `new A().w`.
   - `E` (other package): only `y`.

   </details>

4. Exam style (2025 test): explain the difference between `static` and `final`, with an example of each.
   <details><summary>Solution</summary>

   `static` makes a member belong to the class: one copy shared by all objects, used without an object, for example `private static int count` counting students. `final` forbids change: a `final` variable is a constant, a `final` method cannot be overridden, a `final` class cannot be extended. Example: `public static final double TVA = 0.19;` is a shared constant that uses both.

   </details>

5. Does this compile? If not, give each error.

   ```java
   public class Counter {
       private int n;
       public static void main(String[] args) {
           n = 5;
           increment();
       }
       void increment() { n++; }
   }
   ```

   <details><summary>Solution</summary>

   No. `main` is static, so it cannot use the instance field `n` or call the instance method `increment()` directly. Fix it with an object: `Counter c = new Counter(); c.n = 5; c.increment();`. Inside `Counter`, `c.n` is allowed even though `n` is private.

   </details>
