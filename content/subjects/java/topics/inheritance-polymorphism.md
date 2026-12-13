---
id: inheritance-polymorphism
title: Inheritance, polymorphism and interfaces
lang: en
minutes: 45
tags: [java, chapter-4, inheritance, polymorphism]
prereqs: [access-static-this]
sources:
  - title: Chapitre 4, concepts avancés de la POO
    url: https://github.com/akilelkamel/POO-Java/blob/main/slides/chapter4.pdf
  - title: TP 5, introduction à l’héritage
    url: https://github.com/akilelkamel/POO-Java/blob/main/TPs/TP05.pdf
  - title: TP 6, héritage et polymorphisme
    url: https://github.com/akilelkamel/POO-Java/blob/main/TPs/TP06.pdf
  - title: TP 7, classes abstraites et interfaces
    url: https://github.com/akilelkamel/POO-Java/blob/main/TPs/TP07.pdf
---

## Learn

A `Student` is a `Person` with a few more things: a level, a registration number. Writing the whole `Person` code again inside `Student` would copy every bug twice. **Inheritance** lets `Student` reuse `Person` and describe only what changes.

**Polymorphism** then lets one line of code, like `shape.perimeter()`, do the right thing for a circle, a rectangle or a triangle. This lesson goes from inheritance to polymorphism, then to abstract classes and interfaces. It is the chapter the exams test most, with "what does it print?" and "does it compile?" questions.

### Two ways to reuse a class

The course names two kinds of reuse.

| | Composition | Inheritance (extension) |
| --- | --- | --- |
| Relation | "has a" | "is a" |
| In Java | a field whose type is another class | `class B extends A` |
| Example | a `Person` has a birth `Date` | a `Student` is a `Person` |

To choose, say the sentence out loud. "A student is a person" is true, so `Student extends Person`. "A person is a date" is false, but "a person has a birth date" is true, so `Person` gets a field of type `Date`.

```java
public class Person {
    private String lastName;
    private String firstName;
    private Date birth;               // composition: Person has a Date

    public Person(String ln, String fn, int d, int m, int y) {
        lastName = ln;
        firstName = fn;
        birth = new Date(d, m, y);
    }
}
```

### Inheritance with extends

The subclass names its superclass with `extends`:

```java
class Person {
    protected String name;

    Person(String name) {
        this.name = name;
    }
    void display() {
        System.out.println(name);
    }
}

class Student extends Person {
    private int level;

    Student(String name, int level) {
        super(name);            // build the Person part first
        this.level = level;
    }
}
```

What the subclass gets and what it can do:

- It inherits every field and method of the superclass. A `Student` has a `name` and a `display()` without writing them.
- It can **add** fields and methods, and **redefine** (override) methods.
- It can **never remove** a field or a method.
- It still cannot touch the superclass's `private` members directly. It goes through public getters, or the superclass marks them `protected`.

Java has **single inheritance**: one superclass only. A class with no `extends` inherits from `java.lang.Object`, the root of every class. So `Student` extends `Person`, which extends `Object`.

### Constructors in a hierarchy

A `Student` object contains a `Person` part. Java builds that part first, so every subclass constructor starts by calling a superclass constructor.

- `super(...)` calls a chosen superclass constructor. It must be the **first** instruction.
- If you write no `super(...)`, Java inserts `super()` for you, which calls the superclass constructor with **no parameters**.

That hidden `super()` explains the course's four cases:

| Superclass `A` has | Subclass `B` has | Result |
| --- | --- | --- |
| no constructor | no constructor | OK: both defaults run |
| `A()` and `A(int)` | no constructor | OK: `B`'s default calls `A()` |
| only `A(int)` | no constructor | **compile error**: `A()` does not exist |
| only `A(int)` | `B() { super(5); }` | OK: the call is explicit |

The 2025 test used the third case. `Shape` had only `Shape(String color)`, and the subclass constructor did not call `super(...)`, so the program did not compile.

Construction always runs from the top down. With `LivreNumerique extends Livre extends Document`, `new LivreNumerique()` runs `Document()`, then `Livre()`, then `LivreNumerique()`.

<details><summary>Check yourself (2026 exam): what does <code>new Enfant()</code> print?</summary>

```java
class Parent {
    public Parent() { System.out.print("A"); }
}
class Enfant extends Parent {
    public Enfant(int x) { System.out.print("B"); }
    public Enfant() {
        this(123);
        System.out.print("C");
    }
}
```

`ABC`. `Enfant()` first calls `Enfant(int)` through `this(123)`. That constructor has no `super(...)`, so Java runs `Parent()` first, which prints A. Then `Enfant(int)` prints B, and control returns to `Enfant()`, which prints C.

</details>

### Overriding a method

A subclass **overrides** a method by writing it again with the **same signature**: same name, same parameters. Write `@Override` above it, and the compiler will check that it really overrides something.

Inside the new version, `super.method()` still calls the superclass version. The course's counter that never goes above a maximum:

```java
public class Counter {
    private int value;
    public void inc() { value++; }
    public void dec() { value--; }
    public int get() { return value; }
}

public class ControlledCounter extends Counter {
    private int max;

    public ControlledCounter(int max) {
        super();
        this.max = max;
    }

    @Override
    public void inc() {
        if (get() < max) {
            super.inc();        // reuse the parent's increment
        }
    }
}
```

With `max = 2`, three calls to `inc()` leave the value at 2. `dec()` is inherited unchanged.

Rules for overriding:

- An override **cannot reduce access**. A `public` method cannot become `private` or package-level in the subclass.
- A `final` method cannot be overridden. A `final` class cannot be extended at all.
- An `abstract` method **must** be overridden by every concrete subclass.

Do not mix up the two similar words:

| | Overriding | Overloading |
| --- | --- | --- |
| Where | in a subclass | in the same class (or a subclass) |
| Signature | the same | same name, different parameters |
| Chosen | at run time, by the object's real type | at compile time, by the arguments |

**Hidden fields.** A subclass may also declare a field with the same name as a superclass field. The superclass field is then hidden, and `super.x` reaches it. `super.super.x` is a syntax error: `super` goes up one level only. Casting `((A) this).x` reaches a field higher up. Casting never changes which method runs: `((B) this).m()` still runs the object's own `m()`. Fields follow the declared type; methods follow the real type.

### Polymorphism: declared type and real type

A variable of type `Person` may hold a `Student`, because a student is a person. Every line with objects then involves two types:

- the **declared type**, written in the code: `Person` in `Person p`;
- the **real type**, the class used with `new`: `Student`.

The compiler only knows the declared type. It checks that the method exists in `Person`. At run time, Java looks at the real object and runs **its** version of the method. This is **dynamic binding**.

```java
Person p = new Student("Sami", 2);
p.display();     // runs Student's display() if Student overrides it
```

The power of this: one loop handles every kind of object the same way.

```java
Shape[] shapes = { new Circle(2), new Rectangle(2, 3), new Circle(5) };
double sum = 0;
for (Shape s : shapes) {
    sum += s.perimeter();     // each object runs its own perimeter()
}
```

No `if` on the kind of shape is needed. Adding a `Triangle` class later does not change this loop.

The rule for assignment: the real type must be the declared type or a subclass of it.

```java
Point p1 = new Point();          // OK
Point p2 = new PointCol();       // OK: a coloured point is a point
PointCol p3 = new Point();       // compile error: a point is not always coloured
```

### Casting and instanceof

Going **up** the hierarchy (subclass to superclass) is automatic. Going **down** needs an explicit cast, and Java checks it when the program runs.

```java
class X { void do1() { } }
class Y extends X { void do2() { } }

X x = new Y();
x.do2();            // compile error: the declared type X has no do2()
((Y) x).do2();      // OK: the object really is a Y
```

A cast can fail in two different ways:

- **Compile error**: the two classes are unrelated. `(C) b`, where `B` and `C` share no line of inheritance, cannot ever work.
- **Run-time error**: the classes are related, so the compiler accepts it, but the real object is not of that type. `B x = (B) new A();` throws a `ClassCastException`.

`instanceof` asks whether an object is an instance of a class or of one of its subclasses. Test before you cast down:

```java
Ellipse e = new Ellipse(2.0, 4.0);
Circle c = new Circle(2.0);          // Circle extends Ellipse
e instanceof Circle;     // false
c instanceof Ellipse;    // true: a circle is an ellipse
e = c;                   // OK: upcast
e instanceof Circle;     // now true: the real object is a Circle
```

<details><summary>Check yourself (2026 exam): with <code>class B extends A</code> and an unrelated <code>class C</code>, which of these compile: <code>A x = b;</code>, <code>B x = a;</code>, <code>B x = (B) a;</code>, <code>C x = (C) b;</code>?</summary>

- `A x = b;` compiles and runs: upcast.
- `B x = a;` is a compile error: an `A` is not always a `B`.
- `B x = (B) a;` compiles, but throws `ClassCastException` because the object is a real `A`.
- `C x = (C) b;` is a compile error: `B` and `C` are unrelated.

</details>

### Abstract classes

Sometimes the superclass cannot write a method yet. Every shape has a perimeter, but `Shape` does not know which formula to use. It declares the method **abstract**: a signature with no body, ending with `;`.

```java
public abstract class Shape {
    private Point position;

    public Point getPosition() { return position; }   // a normal method
    public abstract double perimeter();               // no body
}

public class Circle extends Shape {
    private double r;
    public Circle(double r) { this.r = r; }

    @Override
    public double perimeter() {
        return 2 * Math.PI * r;
    }
}
```

The rules from the course:

- A class with an abstract method must be declared `abstract`.
- An abstract class **cannot be instantiated**: `new Shape()` does not compile.
- It can still have fields, normal methods and **constructors**. Subclasses call them with `super(...)`.
- A subclass that does not implement every abstract method must be abstract too.
- An abstract method cannot be `static`, `private` or `final`, since each of those prevents overriding. A class cannot be both `abstract` and `final`.

### Interfaces

An **interface** is a pure list of services: method signatures that a class promises to provide. A class **implements** it and must give a body to every method.

```java
interface Drawable {
    void draw();
}

class Circle extends Shape implements Drawable {
    // perimeter() as before
    @Override
    public void draw() { /* ... */ }
}
```

Rules to know:

- Interface methods are `public`, even if you do not write it. So the implementing method must be `public` too.
- Fields in an interface are constants: `public static final`.
- A class extends **one** class but can implement **several** interfaces: `class Canard extends Animal implements Volant, Nageant`.
- An interface can extend **several** interfaces: `interface Z extends X, Y`.
- You cannot create an interface object, but you can declare a variable of an interface type: `Drawable d = new Circle(2);`.

Interfaces have grown over Java versions:

| Java version | What an interface may contain |
| --- | --- |
| up to 7 | abstract methods and constants only |
| 8 | also `default` methods (with a body) and `static` methods |
| 9 and later | also `private` methods |

**Why not two superclasses?** If two parent classes both defined `f()`, Java could not know which code to run. Interfaces avoid the problem: a class implements several of them, and it writes the one body of `f()` itself.

TP 7's zoo shows interfaces and `instanceof` together:

```java
Animal[] zoo = { new Aigle(), new Canard(), new Dauphin() };
for (Animal a : zoo) {
    a.crier();                                  // every animal can cry
    if (a instanceof Volant) {
        ((Volant) a).voler();                   // only the flying ones
    }
    if (a instanceof Nageant) {
        ((Nageant) a).nager();                  // only the swimming ones
    }
}
```

**Abstract class or interface?** Use an abstract class when the subclasses share code or fields: every `Animal` has a name and the same `afficherInfo()`. Use an interface for an ability that unrelated classes can have: ducks and planes can both fly.

<details><summary>Check yourself (2026 exam): true or false? "An abstract class can be instantiated." "One or more constructors can be defined in an abstract class."</summary>

The first is false: `new` on an abstract class does not compile. The second is true: its constructors run when a subclass calls `super(...)`.

</details>

### Worked example: employees and managers (TP 6)

**Task.** TP 6 exercise 1: an `Employe` has a name and a salary, a method `afficher()`, and a bonus of 5 % of the salary. A `Manager` is an employee who also runs a department. Its `afficher()` reuses the employee's display, and its bonus is 15 %. Then store a `Manager` in a variable of type `Employe`, call both methods, and explain which versions run.

**Step 1: the superclass.** The fields are `protected` so that `Manager` can read the salary.

```java
public class Employe {
    protected String nom;
    protected double salaire;

    public Employe(String nom, double salaire) {
        this.nom = nom;
        this.salaire = salaire;
    }

    public void afficher() {
        System.out.println(nom + ", salaire " + salaire);
    }

    public double calculerPrime() {
        return salaire * 0.05;
    }
}
```

**Step 2: the subclass.** `Employe` has no constructor without parameters, so `Manager` must call `super(nom, salaire)` on its first line. Both methods are overridden, and `afficher()` reuses the parent's version with `super.afficher()`.

```java
public class Manager extends Employe {
    private String departement;

    public Manager(String nom, double salaire, String departement) {
        super(nom, salaire);
        this.departement = departement;
    }

    @Override
    public void afficher() {
        super.afficher();
        System.out.println("dirige " + departement);
    }

    @Override
    public double calculerPrime() {
        return salaire * 0.15;
    }
}
```

**Step 3: test through a variable of type Employe.**

```java
Employe e = new Employe("Ali", 2000);
Employe m = new Manager("Sara", 4000, "Ventes");

m.afficher();                          // Sara, salaire 4000.0
                                       // dirige Ventes
System.out.println(m.calculerPrime()); // 600.0

Employe[] equipe = { e, m };
double total = 0;
for (Employe x : equipe) {
    total += x.calculerPrime();        // 100.0 + 600.0
}
System.out.println(total);             // 700.0
```

**Step 4: answer the TP's questions.**

- Which `afficher()` runs for `m`? The `Manager` version, because the real object is a `Manager` (dynamic binding).
- Which `calculerPrime()`? Also the `Manager` version: 15 % of 4000 is 600.0.
- Why can a `Manager` go in an `Employe` variable? Because a manager **is an** employee: the subclass has everything the superclass promises.

**Check the result.** The total bonus is 100 + 600 = 700. The loop never asks what kind of employee it holds, yet each one gets the right rate.

### Common mistakes

- **Forgetting `super(...)` when the parent has no constructor without parameters.** The hidden `super()` finds nothing, so the code does not compile.
- **Putting `super(...)` after another instruction.** It must be the first line.
- **Believing the declared type picks the overridden method.** The real object does. The declared type only decides what compiles.
- **Calling a subclass-only method through a superclass variable.** Cast first, after checking with `instanceof`.
- **Casting to an unrelated class.** That is a compile error, not a run-time one.
- **Writing `new` on an abstract class or an interface.** Instantiate a concrete subclass instead.
- **Implementing an interface method without `public`.** It would reduce access, so the compiler refuses.
- **Using inheritance for a "has a" relation.** A circle has a centre; it is not a point.

### In one sentence

A subclass reuses its parent with `extends` and builds it first with `super(...)`, and the object's real type chooses which overridden method runs.

## Key points

- `extends`: single inheritance. Everything inherits from `Object`.
- `super(...)` first in the constructor. `super.m()` calls the parent's method.
- Override: same signature. Overload: different parameters.
- Polymorphism: the real type of the object decides the method.
- An abstract class cannot be instantiated. Abstract methods have no body.
- A class can implement many interfaces.
- `final` blocks overriding (method) or inheriting (class).
- "Is a" means inheritance; "has a" means a field (composition).
- Without `super(...)`, Java calls the parent constructor with no parameters.
- Objects are built from the top of the hierarchy down.
- The compiler checks the declared type; the JVM runs the real type's method.
- Upcasting is automatic; downcasting needs a cast and can throw `ClassCastException`.
- Interface methods are public; interface fields are constants.

## Cards

Q: Keyword to inherit from a class?
A: `extends`.

Q: Can a Java class have two parents?
A: No, only one superclass. It can implement many interfaces.

Q: What is the root of all classes?
A: `java.lang.Object`.

Q: What does `super(...)` do?
A: It calls a constructor of the superclass. It must be the first line.

Q: Overriding versus overloading?
A: Overriding redefines a method with the same signature in a subclass. Overloading adds a method with the same name and other parameters.

Q: What is dynamic binding?
A: The method that runs depends on the real type of the object at run time.

Q: Can you instantiate an abstract class?
A: No. You instantiate one of its concrete subclasses.

Q: What does `final class` mean?
A: No class can inherit from it.

Q: Keyword for a class that uses an interface?
A: `implements`.

Q: A has only the constructor A(int). B extends A and declares no constructor. What happens?
A: Compile error: B's default constructor tries to call A(), which does not exist.

Q: What does final mean on a method and on a class?
A: A final method cannot be overridden; a final class cannot be extended.

Q: Can an override make a public method private?
A: No. An override cannot reduce the access level.

Q: Is super.super.m() allowed?
A: No, it is a syntax error. super only reaches the direct parent.

Q: How many classes and interfaces can a Java class extend or implement?
A: One class, any number of interfaces.

Q: Composition or inheritance: how do you choose?
A: Say the sentence. "B is an A" means inheritance; "B has an A" means a field of type A.

Q: In what order do constructors run for `new C()` when `C extends B extends A`?
A: `A`, then `B`, then `C`: from the top of the hierarchy down.

Q: Declared type versus real type: which one does the compiler check, and which one picks the method?
A: The compiler checks the declared type. At run time, the real type's version of the method runs.

Q: When does a cast give a compile error, and when a `ClassCastException`?
A: Compile error when the classes are unrelated. `ClassCastException` when they are related but the real object is not of the target type.

Q: Can an abstract class have a constructor?
A: Yes. It runs when a subclass constructor calls `super(...)`.

Q: What may an interface contain since Java 8? Since Java 9?
A: Since Java 8, `default` and `static` methods with a body. Since Java 9, also `private` methods.

## Quiz

### `Ellipse e = new Circle(2.0);` then `e.getRadius();` where only Circle has getRadius(). Result?
- [ ] Runs Circle's getRadius()
- [x] Compile error
- [ ] Runtime exception
> The compiler checks the declared type, Ellipse, which has no getRadius(). A cast is needed: ((Circle) e).getRadius().


### `Person p = new Student(...)`; `p.display()` runs which version?
- [ ] `Person.display`
- [x] `Student.display`
- [ ] Neither
> Dynamic binding uses the real type, which is `Student`.

### What is wrong with `Shape s = new Shape();` when `Shape` is abstract?
- [x] An abstract class cannot be instantiated
- [ ] `s` should be `final`
- [ ] Nothing is wrong
> Create a concrete subclass instead.

### The parent has only `Person(String name)`. What must a subclass constructor do?
- [ ] Nothing
- [x] Call `super(name)` first
- [ ] Declare `name` again
> No default constructor exists, so the call must be explicit.

### How many interfaces can a class implement?
- [ ] One
- [x] Any number
- [ ] None
> That is how Java offers a form of multiple inheritance.

### With `class B extends A`, what does `A a = new A(); B x = (B) a;` do?
- [ ] Compiles and runs
- [ ] Compile error
- [x] Compiles, then throws `ClassCastException`
> The classes are related, so the compiler accepts the cast, but the object is a real `A`.

### `LivreNumerique extends Livre extends Document`, and each constructor prints its class name. What does `new LivreNumerique()` print?
- [ ] `LivreNumerique Livre Document`
- [x] `Document Livre LivreNumerique`
- [ ] `LivreNumerique`
> Each constructor first calls its parent's, so the top of the hierarchy prints first.

### A class implements `interface Drawable { void draw(); }` with `void draw() { }`. What happens?
- [ ] It compiles
- [x] Compile error
- [ ] Run-time error
> Interface methods are public, and the implementation would reduce the access level.

## Practice

1. Write `Animal` with a method `sound()` and a subclass `Dog` that overrides it.
   <details><summary>Solution</summary>

   ```java
   class Animal { void sound() { System.out.println("..."); } }
   class Dog extends Animal {
       @Override void sound() { System.out.println("Woof"); }
   }
   ```

   </details>

2. What does `Animal a = new Dog(); a.sound();` print?
   <details><summary>Solution</summary>

   It prints `Woof`. The real object is a `Dog`.

   </details>

3. Exam style (2026): `class A { void m() { } }`, `class B extends A { void m() { } }`, `class C { void m() { } }`, with `A a = new A(); B b = new B(); C c = new C();`. For each line, say compile error, run-time error or OK: `A x = a;`, `A x = b;`, `B x = a;`, `B x = b;`, `A x = c;`, `A x = (A) b;`, `B x = (B) a;`, `C x = (C) b;`.
   <details><summary>Solution</summary>

   | Line | Result | Why |
   | --- | --- | --- |
   | `A x = a;` | OK | same type |
   | `A x = b;` | OK | upcast: a `B` is an `A` |
   | `B x = a;` | compile error | an `A` is not always a `B` |
   | `B x = b;` | OK | same type |
   | `A x = c;` | compile error | `C` is unrelated to `A` |
   | `A x = (A) b;` | OK | upcast, written explicitly |
   | `B x = (B) a;` | run-time error | the object is a real `A`: `ClassCastException` |
   | `C x = (C) b;` | compile error | `B` and `C` are unrelated |

   </details>

4. Exam style (2025 test): does this compile? If not, why, and how do you fix it?

   ```java
   class Shape {
       private String color;
       public Shape(String color) { this.color = color; }
   }
   class Rectangle extends Shape {
       public Rectangle() { System.out.println("Rectangle"); }
   }
   ```

   <details><summary>Solution</summary>

   No. `Rectangle()` has no `super(...)`, so Java inserts `super()`, but `Shape` has no constructor without parameters. Fix: start with `super("red");`, or give `Rectangle` a `color` parameter and call `super(color);`.

   </details>

5. TP 7: write an abstract class `Paiement` with a `montant`, a constructor, an abstract method `effectuerPaiement()` and a concrete method `afficherMontant()`. Add an interface `Securisable` with `verifierIdentite()`, and a class `PaiementCarteBancaire` that extends `Paiement` and implements `Securisable`.
   <details><summary>Solution</summary>

   ```java
   abstract class Paiement {
       protected double montant;

       public Paiement(double montant) {
           this.montant = montant;
       }
       public abstract void effectuerPaiement();
       public void afficherMontant() {
           System.out.println("Montant : " + montant);
       }
   }

   interface Securisable {
       void verifierIdentite();
   }

   class PaiementCarteBancaire extends Paiement implements Securisable {
       public PaiementCarteBancaire(double montant) {
           super(montant);
       }
       @Override
       public void verifierIdentite() {
           System.out.println("Code PIN vérifié");
       }
       @Override
       public void effectuerPaiement() {
           System.out.println("Paiement par carte de " + montant);
       }
   }
   ```

   In the main program, loop over a `Paiement[]` and write `if (p instanceof Securisable) ((Securisable) p).verifierIdentite();` before `p.effectuerPaiement();`.

   </details>
