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

You can now write a class with fields, constructors and methods. This lesson is about **who may use what**. Access keywords decide which classes see a field or a method. `static` decides whether a member belongs to each object or to the class as a whole. `this` names the current object, and packages group classes into folders. Exams test all four, often with short "does it compile?" questions.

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

```mermaid
flowchart TB
  cls["class BankAccount<br/>totalDeposits = 150"]
  o1["c1<br/>balance = 100"] --> cls
  o2["c2<br/>balance = 50"] --> cls
```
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

### Common mistakes

- **Making fields `public` to avoid writing getters.** It breaks encapsulation: nobody can check the values any more.
- **Thinking "no keyword" means `public`.** It means visible in the same package only.
- **Using an instance field or `this` in a static method.** The compiler refuses: there is no current object.
- **Calling an instance method from `main` without an object.** Create one with `new` first.
- **Mixing up `static` and `final`.** Shared is not the same as constant.
- **Putting `this(...)` after another instruction.** It must be the first line of the constructor.
- **Reading a `protected` field through another object from another package.** `w` works in the subclass, `new A().w` does not.

### In one sentence

Fields are private and reached through public methods, `static` members belong to the class and are shared, `final` freezes a value, and `this` is the object currently running the code.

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
