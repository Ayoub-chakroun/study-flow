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
  - title: Chapitre 4, exemple ExemplePoint3D
    url: https://github.com/akilelkamel/POO-Java/blob/main/ExemplesDeCours/ch4/ExemplePoint3D.java
  - title: Chapitre 4, exemple TestInterfaces
    url: https://github.com/akilelkamel/POO-Java/blob/main/ExemplesDeCours/ch4/TestInterfaces.java
  - title: Chapitre 4, exemple HeritageEtMasquage (version 2025 du dépôt)
    url: https://github.com/akilelkamel/POO-Java/blob/754853b/ExemplesDeCours/Chapter4/HeritageEtMasquage.java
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

The course's own example keeps its French names, as on the slides:

```java
public class Personne {
    private String nom;
    private String prenom;
    private Date naissance;           // composition: a Personne has a Date

    public Personne(String nom, String prenom, int jour, int mois, int an) {
        this.nom = nom;
        this.prenom = prenom;
        naissance = new Date(jour, mois, an);
    }
}
```

The slides also give both classes an `affiche()` method. `Personne.affiche()` prints the name, then asks its `Date` to print itself with `naissance.affiche()`. Its `main` builds `new Personne("TOUNSI", "Mohamed", 12, 5, 1960)` and calls `affiche()`, which prints:

```
Identité Personne : 
TOUNSI Mohamed
12/5/1960
```

The person does not print the date's fields itself. It sends a message to the object it holds, which is the whole idea of composition.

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

With `max = 2`, three calls to `inc()` leave the value at 2. `dec()` is inherited unchanged. The course's own test, `TestCompteurControle`, builds a counter with a maximum of 6, calls `inc()` twice and `dec()` twice, and prints `valeur : 2`, then `valeur : 0`.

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

<details><summary>Check yourself (course example, slide 16, shipped last year as <code>HeritageEtMasquage.java</code>): what does <code>main</code> print?</summary>

```java
class A {
    int x = 5;
    void m() { System.out.println("méthode m() de A"); }
}

class B extends A {
    int x = 10;
    void m() { System.out.println("méthode m() de B"); }
}

class C extends B {
    int x = 15, a;
    final void m() { System.out.println("méthode m() de C"); }

    void test() {
        System.out.println("------test--------");
        a = super.x;        // 10, the x of B
        a = ((B) this).x;   // 10, the x of B
        a = ((A) this).x;   // 5, the x of A
        super.m();          // B's m()
        ((B) this).m();     // C's m(), not B's
    }
}

public class HeritageEtMasquage {
    public static void main(String[] args) {
        B b = new B();
        C c = new C();
        ((A) b).m();
        ((A) c).m();
        ((B) c).m();
        c.test();
    }
}
```

The real run prints:

```
méthode m() de B
méthode m() de C
méthode m() de C
------test--------
méthode m() de B
méthode m() de C
```

The three casts in `main` change the declared type only, so each object still runs its own `m()`. In `test()`, `super.m()` is the one call that reaches the parent's version. The field lines print nothing, but they show the other rule: `a` gets 10, 10, then 5, because a cast does change which field you read.

</details>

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

The course repository's `ExemplesDeCours/ch4/ExemplePoint3D.java` shows the run-time case. `Point3D extends Point2D`, and `main` does this:

```java
Point2D m = new Point2D(1, 2);
Point3D p = (Point3D) m;    // compiles: Point3D is a subclass of Point2D
p.getR();
```

It compiles, then the real run stops on the cast:

```
Exception in thread "main" java.lang.ClassCastException: class Point2D cannot be cast to class Point3D (Point2D and Point3D are in unnamed module of loader 'app')
	at ExemplePoint3D.main(ExemplePoint3D.java:6)
```

The object built by `new` is a plain `Point2D`. It has no `z`, so no cast can turn it into a `Point3D`. The slides make the same point with `Point` and its subclass `Polar`, which adds `getR()`:

| Code | Result |
| --- | --- |
| `Point m = new Polar(3, 4); m.getR();` | compile error: the declared type `Point` has no `getR()` |
| `Point m = new Point(3, 4); Polar p = (Polar) m;` | compiles, then `ClassCastException` at run time |
| `Point m = new Polar(3, 4); Polar p = (Polar) m; p.getR();` | OK: the object really is a `Polar` |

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

**The same method in two interfaces.** The course asks what happens when `class Z implements X, Y` and both interfaces declare a method `f`. There are three cases, all checked with the compiler:

| In `X` | In `Y` | What `Z` must do |
| --- | --- | --- |
| `int f(int i);` | `int f(int i);` | write **one** `f`, which serves both |
| `void f(char c);` | `int f(int i);` | write **two** `f`, one per parameter list (overloading) |
| `void f(int i);` | `int f(int i);` | impossible: same parameters, different return types, so `Z` does not compile |

In the third case the compiler says `f(int) in Z cannot implement f(int) in Y`. One method cannot return both `void` and `int`.

Interfaces have grown over Java versions:

| Java version | What an interface may contain |
| --- | --- |
| up to 7 | abstract methods and constants only |
| 8 | also `default` methods (with a body) and `static` methods |
| 9 and later | also `private` methods |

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

### Default, static and private methods in an interface

Up to Java 7, an interface held only abstract methods and constants. Since Java 8, it can also hold methods **with a body**. The course gives one example of each kind.

A **default** method is a ready-made version that every implementing class receives:

```java
interface Vehicule {
    default void demarrer() {
        System.out.println("Le véhicule démarre");
    }
}

class Moto implements Vehicule { }       // keeps the default

class Camion implements Vehicule {
    @Override
    public void demarrer() {              // replaces it
        System.out.println("Le camion démarre lentement");
    }
}
```

`new Moto().demarrer()` prints `Le véhicule démarre`. `new Camion().demarrer()` prints `Le camion démarre lentement`, and so does `Vehicule v = new Camion(); v.demarrer();`. Dynamic binding works exactly as with a class: the real object's version runs.

Default methods let an interface gain a new method without breaking the classes that already implement it. Those classes simply receive the default.

A **static** method belongs to the interface alone. You call it with the interface's name:

```java
interface Outils {
    static void afficherInfo() {
        System.out.println("Interface d'outils");
    }
}

Outils.afficherInfo();     // Interface d'outils
```

Unlike a static method of a class, it is **not** inherited. If a class `Marteau` implements `Outils`, both `Marteau.afficherInfo()` and `new Marteau().afficherInfo()` give `cannot find symbol`.

Since Java 9, a **private** method lets the default methods share code. Only the interface itself can call it:

```java
interface Calculatrice {
    private void log(String message) {
        System.out.println("Log: " + message);
    }

    default void addition(int a, int b) {
        log("Addition appelée");
        System.out.println(a + b);
    }
}
```

A class that implements `Calculatrice` and calls `addition(2, 3)` prints `Log: Addition appelée`, then `5`.

### Several parents: the diamond problem

**Why Java refuses two parent classes.** Picture `class Lion extends Carnivore, Animal`, where both parents write `manger()` differently. Java could not decide which body a lion runs. So a class has exactly one parent class.

**How interfaces get around it.** The course shows this shape, called a diamond because two paths lead from the bottom class up to `Personne`:

```java
interface Personne { }
interface Chercheur extends Personne { }
class Enseignant implements Personne { }
class EnseignantChercheur extends Enseignant implements Chercheur { }
```

<figure class="fig">
<svg viewBox="0 0 340 341" role="img" aria-label="EnseignantChercheur reaches Personne by two paths">
<rect class="f-a" x="85" y="2" width="170" height="65" rx="10"/>
<text class="f-c f-b" x="170" y="28.6">Personne</text>
<text class="f-xs" x="170" y="51.4">interface</text>
<rect class="f-box" x="6" y="137" width="156" height="65" rx="10"/>
<text class="f-c f-b" x="84" y="163.6">Enseignant</text>
<text class="f-xs" x="84" y="186.4">class</text>
<rect class="f-a" x="178" y="137" width="156" height="65" rx="10"/>
<text class="f-c f-b" x="256" y="163.6">Chercheur</text>
<text class="f-xs" x="256" y="186.4">interface</text>
<rect class="f-box" x="50" y="272" width="240" height="65" rx="10"/>
<text class="f-c f-b" x="170" y="298.6">EnseignantChercheur</text>
<text class="f-xs" x="170" y="321.4">class</text>
<path class="f-line f-dash" d="M84,135 L134.8,75.1"/>
<polygon class="f-head" points="140.0,69.0 137.5,81.3 128.3,73.5"/>
<path class="f-line" d="M256,135 L205.2,75.1"/>
<polygon class="f-head" points="200.0,69.0 211.7,73.5 202.5,81.3"/>
<path class="f-line" d="M130,270 L88.6,210.6"/>
<polygon class="f-head" points="84.0,204.0 95.2,209.6 85.4,216.5"/>
<path class="f-line f-dash" d="M210,270 L251.4,210.6"/>
<polygon class="f-head" points="256.0,204.0 254.6,216.5 244.8,209.6"/>
<text class="f-xs f-halo f-e" x="98" y="106.5">implements</text>
<text class="f-xs f-halo f-l" x="242" y="106.5">extends</text>
<text class="f-xs f-halo f-e" x="94" y="241.6">extends</text>
<text class="f-xs f-halo f-l" x="246" y="241.6">implements</text>
</svg>
</figure>

<p class="caption">Two paths lead from EnseignantChercheur up to Personne.</p>

The course gives two reasons there is no conflict:

- The fields of `Personne` are constants (`final`), so they are never copied twice with different values.
- The methods of `Personne` get their body in **one** place, the class `Enseignant`, and `EnseignantChercheur` may override them. `Chercheur` is an interface, so it cannot give them a body.

**When two default methods meet.** Default methods bring the old question back: two interfaces can both give a body to the same header. Java settles it with three rules. These rules come from Java itself, not from the slides, but they explain any exam trace on the subject.

1. **A class wins.** If the parent class writes the method, its version beats any default. With `class Animal { public void bouger() { ... "marche" ... } }` and `class Oiseau extends Animal implements Volant`, `new Oiseau().bouger()` prints `marche`.
2. **The more specific interface wins.** If `Rapide extends Volant` and both give `bouger()`, a class implementing both runs the `Rapide` version.
3. **Otherwise, the class must choose.** Two unrelated interfaces with the same default do not compile until the class overrides the method. Inside, `Name.super.method()` calls one of the versions:

```java
interface Volant  { default void bouger() { System.out.println("vole"); } }
interface Nageant { default void bouger() { System.out.println("nage"); } }

class Canard implements Volant, Nageant {
    @Override
    public void bouger() {
        Volant.super.bouger();
        Nageant.super.bouger();
    }
}
```

`new Canard().bouger()` prints `vole`, then `nage`. Without the override, the compiler stops with `types Volant and Nageant are incompatible`.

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

### Exam pattern: an interface, a Point and a class that stores shapes

The long exercise of the 2026 exam (13 points) gives an interface `FormeGeometrique` with `perimetre()` and `surface()`, and a class `Point`. It then asks for shapes built on them. The scan stops after the first question. So this example also covers the follow-up questions such exercises usually ask: a second shape, and a class that stores shapes in an array.

**Task.** With the exam's `FormeGeometrique` and `Point`, write `Rectangle`: a corner `Point`, a width and a height. Then write `Dessin`, which holds up to 10 shapes, with `ajouter`, `surfaceTotale()`, `plusGrande()` and `nombreDeCercles()`. Test it with a circle of centre (1, 2) and radius 3, a 4 × 2.5 rectangle at (0, 0), and a circle of centre (5, 5) and radius 0.5.

**Step 1: the shape.** `implements FormeGeometrique` is a promise: the class writes both methods, each `public`. The corner is a field of type `Point`, because a rectangle **has** a corner.

```java
class Rectangle implements FormeGeometrique {
    private Point coin;
    private double largeur;
    private double hauteur;

    public Rectangle(Point coin, double largeur, double hauteur) {
        this.coin = coin;
        this.largeur = largeur;
        this.hauteur = hauteur;
    }

    @Override
    public double perimetre() { return 2 * (largeur + hauteur); }

    @Override
    public double surface() { return largeur * hauteur; }

    @Override
    public String toString() { return "Rectangle " + coin + " " + largeur + "x" + hauteur; }
}
```

`Cercle` is written the same way, with a `Point centre` and a `double rayon`. The solution of the 2026 exam shows it.

**Step 2: the class that stores shapes.** It is the same pattern as a library of books: an array plus a counter. The array's type is the interface. An array of `FormeGeometrique` can hold any object whose class implements it.

```java
class Dessin {
    private FormeGeometrique[] formes = new FormeGeometrique[10];
    private int nb = 0;

    public void ajouter(FormeGeometrique f) {
        if (nb == formes.length) {
            System.out.println("Dessin plein");
        } else {
            formes[nb] = f;
            nb++;
        }
    }

    public double surfaceTotale() {
        double total = 0;
        for (int i = 0; i < nb; i++) {
            total += formes[i].surface();
        }
        return total;
    }

    public FormeGeometrique plusGrande() {
        if (nb == 0) return null;
        FormeGeometrique max = formes[0];
        for (int i = 1; i < nb; i++) {
            if (formes[i].surface() > max.surface()) {
                max = formes[i];
            }
        }
        return max;
    }

    public int nombreDeCercles() {
        int c = 0;
        for (int i = 0; i < nb; i++) {
            if (formes[i] instanceof Cercle) c++;
        }
        return c;
    }
}
```

`formes[i].surface()` compiles because the declared type, `FormeGeometrique`, has `surface()`. At run time, the real object's version runs: a circle's formula for a circle, a rectangle's for a rectangle. `instanceof Cercle` tests the real object.

**Step 3: the test.**

```java
Dessin d = new Dessin();
d.ajouter(new Cercle(new Point(1, 2), 3));
d.ajouter(new Rectangle(new Point(), 4, 2.5));
d.ajouter(new Cercle(new Point(5, 5), 0.5));
System.out.printf("Surface totale : %.2f%n", d.surfaceTotale());
System.out.println("Plus grande : " + d.plusGrande());
System.out.println("Cercles : " + d.nombreDeCercles());
```

```text
Surface totale : 39.06
Plus grande : Cercle (1.0, 2.0) r=3.0
Cercles : 2
```

Check it by hand. The first circle has $\pi \times 3^2 \approx 28.27$. The rectangle has $4 \times 2.5 = 10$. The small circle has $\pi \times 0.5^2 \approx 0.79$. The total is about 39.06, and the first circle is the largest.

**The shared point trap.** Give one `Point` object to two shapes, then move it:

```java
Point p = new Point(2, 2);
Rectangle r1 = new Rectangle(p, 1, 1);
Rectangle r2 = new Rectangle(p, 3, 3);
p.setX(10);
System.out.println(r1);
System.out.println(r2);
```

```text
Rectangle (10.0, 2.0) 1.0x1.0
Rectangle (10.0, 2.0) 3.0x3.0
```

Both rectangles moved, because both fields point to the same object. Give each shape its own `new Point(...)`.

**In one sentence:** a class that implements an interface writes each of its methods as `public` and keeps its `Point` as a field, and an array of the interface type lets one loop call the right `surface()` on every shape.

### Common mistakes

- **Forgetting `super(...)` when the parent has no constructor without parameters.** The hidden `super()` finds nothing, so the code does not compile.
- **Putting `super(...)` after another instruction.** It must be the first line.
- **Believing the declared type picks the overridden method.** The real object does. The declared type only decides what compiles.
- **Calling a subclass-only method through a superclass variable.** Cast first, after checking with `instanceof`.
- **Casting to an unrelated class.** That is a compile error, not a run-time one.
- **Writing `new` on an abstract class or an interface.** Instantiate a concrete subclass instead.
- **Implementing an interface method without `public`.** It would reduce access, so the compiler refuses.
- **Using inheritance for a "has a" relation.** A circle has a centre; it is not a point.
- **Writing `Math.PI * r ^ 2`.** In Java, `^` is not a power. With a `double` it does not compile, and with an `int`, `3 ^ 2` gives 1. Write `r * r` or `Math.pow(r, 2)`.
- **Declaring `Cercle[]` for an array that must hold every shape.** Use the interface type: `FormeGeometrique[]`.
- **Looping up to `formes.length` instead of the counter.** The empty cells hold `null`, and calling a method on `null` throws a `NullPointerException`.
- **Giving the same `Point` object to two shapes.** Moving the point moves both shapes. Create one `new Point(...)` for each.

### In one sentence

A subclass reuses its parent with `extends` and builds it first with `super(...)`, and the object's real type chooses which overridden method runs.

## Learn (beginner)

This version starts from zero. Inheritance and polymorphism are the chapter that exams test most, with "what does it print?" and "does it compile?" questions. Each step adds one idea, with a tiny example and its exact output. Take them in order: each one uses the step before.

### What you will be able to do

After this lesson you can:

1. decide between "is a" (`extends`) and "has a" (a field);
2. write a subclass with its constructor and `super(...)`;
3. say in which order constructors run, and when a missing `super(...)` breaks the code;
4. override a method and reuse the parent's version with `super.method()`;
5. predict which method runs when a variable's type differs from the object's type;
6. tell when a cast compiles, and when it crashes at run time;
7. write an abstract class and an interface, including `default` and `static` methods.

### Step 1: "is a" or "has a"?

There are two ways to reuse a class. To choose, say a sentence out loud.

| Sentence | True? | Java |
| --- | --- | --- |
| "A student **is a** person." | yes | `class Student extends Person` |
| "A person **is a** date." | no | |
| "A person **has a** birth date." | yes | a field `private Date birth;` in `Person` |

- "Is a" is **inheritance**. The new class is a special kind of the old one.
- "Has a" is **composition**. The new class keeps an object of the other class in a field.

<details><summary>Try it: a Car and an Engine. Is it extends or a field?</summary>

"A car is an engine" is false. "A car has an engine" is true. So `Car` gets a field of type `Engine`.

</details>

### Step 2: extends, what the child receives

The child class names its parent with `extends`. The parent is also called the **superclass**, and the child the **subclass**.

```java
class Animal {
    protected String nom;

    void manger() {
        System.out.println(nom + " mange");
    }
}

class Chien extends Animal {
    void aboyer() {
        System.out.println(nom + " aboie");
    }
}
```

A `Chien` now has:

| Member | Where it comes from |
| --- | --- |
| `nom` | inherited from `Animal` |
| `manger()` | inherited from `Animal` |
| `aboyer()` | written in `Chien` |

Four rules:

1. The child **gets** every field and method of the parent.
2. The child can **add** new ones and **rewrite** methods.
3. The child can **never remove** anything.
4. The child cannot touch the parent's `private` members directly. That is why `nom` is `protected` here.

Java allows **one** parent only. This is **single inheritance**. A class with no `extends` has `Object` as its parent. So every class ends up below `Object`.

<details><summary>Try it: can a class write class C extends A, B?</summary>

No. Java allows only one parent class. (A class can implement several interfaces, as Step 9 shows.)

</details>

### Step 3: constructors in a family

A `Chien` object contains an `Animal` part inside it. Java builds that part **first**. So every child constructor starts by calling a parent constructor.

- `super(...)` calls the parent constructor you choose. It must be the **first line**.
- If you write no `super(...)`, Java secretly adds `super();` with no values.

```java
class Vehicule {
    Vehicule() { System.out.print("1"); }
}
class Voiture extends Vehicule {
    Voiture() { System.out.print("2"); }
}
class Taxi extends Voiture {
    Taxi() { System.out.print("3"); }
}
```

`new Taxi()` prints `123`. Here is why, in order:

1. `Taxi()` starts. Its hidden first line `super();` calls `Voiture()`.
2. `Voiture()` starts. Its hidden `super();` calls `Vehicule()`.
3. `Vehicule()` prints `1`, then finishes.
4. Back in `Voiture()`, which prints `2`.
5. Back in `Taxi()`, which prints `3`.

The parent is always finished before the child. Construction goes from the top down.

**The trap.** The hidden `super();` needs a parent constructor **with no parameters**. If the parent only has one with parameters, the child does not compile:

```java
class A {
    A(int x) { }
}
class B extends A {
    B() { }      // error: hidden super() finds no A()
}
```

The fix is to call it yourself: `B() { super(5); }`.

| Parent has | Child has | Result |
| --- | --- | --- |
| no constructor | no constructor | OK |
| `A()` and `A(int)` | no constructor | OK: the hidden `super()` finds `A()` |
| only `A(int)` | no constructor, or no `super(...)` | **compile error** |
| only `A(int)` | `B() { super(5); }` | OK |

<details><summary>Try it: Personne has only Personne(String nom). Write the first line of the constructor Etudiant(String nom, int niveau).</summary>

`super(nom);`. It passes the name up to the `Personne` constructor, and it must come first.

</details>

### Step 4: overriding, rewriting a parent's method

A child can **override** a method: write it again with the **same name and the same parameters**. Then the child's version replaces the parent's for child objects.

```java
class Animal {
    void parler() {
        System.out.println("...");
    }
}

class Chien extends Animal {
    @Override
    void parler() {
        System.out.println("Ouaf");
    }
}
```

`new Animal().parler()` prints `...`. `new Chien().parler()` prints `Ouaf`.

`@Override` is a note for the compiler: "check that this really rewrites a parent method". It catches typos, like `parlr()`.

To **reuse** the parent's version inside the new one, write `super.method()`. The course's counter that never goes above a maximum:

```java
public class ControlledCounter extends Counter {
    private int max;

    public ControlledCounter(int max) {
        this.max = max;
    }

    @Override
    public void inc() {
        if (get() < max) {
            super.inc();      // the parent's inc() adds 1
        }
    }
}
```

With `max = 2`, three calls to `inc()` leave the value at **2**. The third call is refused.

Rules:

- An override **cannot be less open**: a `public` method cannot become `private` in the child.
- A `final` method cannot be overridden.

Do not confuse overriding with **overloading**:

| | Overriding | Overloading |
| --- | --- | --- |
| Where | in a child class | usually in the same class |
| Parameters | the **same** | **different** |
| Example | `parler()` in `Animal` and in `Chien` | `afficher()` and `afficher(int n)` |

<details><summary>Try it: Animal has void parler(). Chien writes void parler(String mot). Is it overriding?</summary>

No. The parameters differ, so it is overloading. A `Chien` now has both `parler()` and `parler(String)`.

</details>

### Step 5: the declared type and the real type

A variable of type `Animal` may hold a `Chien`, because a dog is an animal:

```java
Animal x = new Chien();
```

This one line has **two types**:

| Name | Here | Where you read it |
| --- | --- | --- |
| declared type | `Animal` | to the left, before the name |
| real type | `Chien` | after `new` |

Two different people look at it:

1. The **compiler** only sees the declared type. It checks that the method exists in `Animal`.
2. When the program **runs**, Java looks at the real object, a `Chien`, and runs **its** version.

```java
Animal x = new Chien();
x.parler();       // Ouaf
x.rapporter();    // compile error: Animal has no rapporter()
```

- `x.parler()` compiles, because `Animal` has `parler()`. It prints `Ouaf`, because the real object is a `Chien`.
- `x.rapporter()` does not compile, even though the object is a dog. The compiler only looks at `Animal`.

Choosing the method from the real object is called **dynamic binding**. It is the heart of **polymorphism**.

**Fields are different.** If both classes have a field with the same name, the field follows the **declared** type:

```java
class Animal { String nom = "animal"; }
class Chien extends Animal { String nom = "chien"; }

Animal x = new Chien();
System.out.println(x.nom);    // animal
```

Short rule: **methods follow the object, fields follow the variable.**

<details><summary>Try it: Animal a = new Chat(); and Chat overrides manger(). Which manger() runs? Does a.griffer() compile if only Chat has griffer()?</summary>

`Chat`'s `manger()` runs: the real object decides. `a.griffer()` does not compile: the declared type `Animal` has no `griffer()`.

</details>

### Step 6: one loop for every kind of object

Polymorphism pays off with arrays. An array of the parent type can hold every kind of child:

```java
Animal[] zoo = { new Chien(), new Chat(), new Chien() };
for (Animal a : zoo) {
    a.parler();
}
```

Each object runs its **own** `parler()`. The loop never asks "is this a dog?". If you add a `Vache` class later, the loop stays the same.

The rule for storing an object: the real type must be the declared type **or one of its children**.

| Line | Compiles? | Why |
| --- | --- | --- |
| `Animal a = new Chien();` | yes | a dog is an animal |
| `Chien c = new Animal();` | no | an animal is not always a dog |

<details><summary>Try it: Forme[] t = new Forme[3]; Can you put a Cercle and a Carre in it, if both extend Forme?</summary>

Yes. Each place holds a `Forme`, and a circle and a square are both shapes.

</details>

### Step 7: casting down, and instanceof

Going **up** (child to parent) is automatic, as in `Animal x = new Chien();`.

Going **down** (parent to child) needs a **cast**: the child type in brackets.

```java
Animal x = new Chien();
((Chien) x).rapporter();    // OK: the object really is a dog
```

A cast can go wrong in two different ways, and exams ask which one:

| Case | When it fails | Example |
| --- | --- | --- |
| the two classes are not in the same family | **compile error** | `(Chat) unChien`, where `Chat` and `Chien` are both animals but not parent and child |
| same family, but the object is not that type | **crash when it runs**: `ClassCastException` | `(Chien) new Animal()` |

To avoid the crash, test first with `instanceof`. It answers "is this object of that class, or of one of its children?":

```java
Animal x = new Chien();
System.out.println(x instanceof Chien);             // true
System.out.println(new Animal() instanceof Chien);  // false

if (x instanceof Chien) {
    ((Chien) x).rapporter();
}
```

<details><summary>Try it: B extends A, and C is unrelated. Which compile: A x = b; B x = a; B x = (B) a; C x = (C) b;</summary>

- `A x = b;` compiles and runs: going up is automatic.
- `B x = a;` does not compile: going down needs a cast.
- `B x = (B) a;` compiles. If `a` holds a real `A`, it crashes with `ClassCastException`.
- `C x = (C) b;` does not compile: `B` and `C` are not related.

</details>

### Step 8: abstract classes, a family plan with holes

Sometimes the parent cannot write a method yet. Every shape has a surface, but a general "shape" has no formula. So the parent declares the method **abstract**: a header with no body, ending with `;`.

```java
abstract class Forme2D {
    private String nom;

    public Forme2D(String nom) {
        this.nom = nom;
    }

    public abstract double surface();    // no body
}
```

Think of it as a form with blank boxes. Each child must fill the blanks:

```java
class Rectangle extends Forme2D {
    private double longueur;
    private double largeur;

    public Rectangle(String nom, double longueur, double largeur) {
        super(nom);
        this.longueur = longueur;
        this.largeur = largeur;
    }

    @Override
    public double surface() {
        return longueur * largeur;
    }
}
```

The rules:

| Rule | Example |
| --- | --- |
| a class with an abstract method must be marked `abstract` | `abstract class Forme2D` |
| you cannot create an object of an abstract class | `new Forme2D("x")` does not compile |
| it can still have fields, normal methods and constructors | children call the constructor with `super(nom)` |
| a child that does not fill every blank must be abstract too | |
| an abstract method cannot be `private`, `static` or `final` | each of these prevents overriding |

<details><summary>Try it: true or false, "an abstract class cannot have a constructor"?</summary>

False. It can, and its children call it with `super(...)`. You just cannot write `new` on the abstract class itself.

</details>

### Step 9: interfaces, a list of promises

An **interface** is a list of method headers. A class that **implements** it promises to write all of them.

```java
interface Dessinable {
    void dessiner();
}

class Cercle implements Dessinable {
    @Override
    public void dessiner() {
        System.out.println("Je dessine un cercle");
    }
}
```

Rules to know:

| Rule | Detail |
| --- | --- |
| interface methods are `public` | even without the word, so the class must write `public` too |
| interface fields are constants | they are `public static final` |
| a class can implement **several** interfaces | `class Canard extends Animal implements Volant, Nageant` |
| an interface can extend **several** interfaces | `interface Z extends X, Y` |
| no `new` on an interface | but `Dessinable d = new Cercle();` is fine |

**Abstract class or interface?** Use an abstract class when the children share code or fields: every animal has a name. Use an interface for an ability that unrelated classes can have: a duck and a plane can both fly.

<details><summary>Try it: Cercle writes void dessiner() without public. Why does it not compile?</summary>

The interface method is `public`. Without `public`, the class's version would be less open, and an override can never be less open.

</details>

### Step 10: default and static methods in an interface

Up to Java 7, an interface held only headers and constants. Since **Java 8**, it can also hold methods **with a body**.

A **default** method gives a ready-made version. A class can use it as it is, or override it:

```java
interface Vehicule {
    default void demarrer() {
        System.out.println("Le véhicule démarre");
    }
}

class Moto implements Vehicule { }       // keeps the default

class Camion implements Vehicule {
    @Override
    public void demarrer() {
        System.out.println("Le camion démarre lentement");
    }
}
```

`new Moto().demarrer()` prints `Le véhicule démarre`. `new Camion().demarrer()` prints `Le camion démarre lentement`.

A **static** method belongs to the interface itself. Call it with the interface name:

```java
interface Outils {
    static void afficherInfo() {
        System.out.println("Interface d'outils");
    }
}

Outils.afficherInfo();    // Interface d'outils
```

Since **Java 9**, an interface can also have `private` methods, which help its default methods share code.

| Java version | An interface may contain |
| --- | --- |
| 7 and before | abstract methods and constants |
| 8 | also `default` and `static` methods |
| 9 and later | also `private` methods |

<details><summary>Try it: an interface has default void saluer(). A class implements it and writes nothing. Can you call saluer() on its objects?</summary>

Yes. The class receives the default version, so `obj.saluer()` runs the interface's body.

</details>

### Step 11: the diamond problem

Why does Java refuse two parent classes? Imagine `Lion extends Carnivore, Animal`, and both parents write `manger()` differently. Which code should a lion run? Java cannot decide, so it allows one parent class only.

The course shows how interfaces solve this "diamond" shape:

```java
interface Personne { }
interface Chercheur extends Personne { }
class Enseignant implements Personne { }
class EnseignantChercheur extends Enseignant implements Chercheur { }
```

<figure class="fig">
<svg viewBox="0 0 340 341" role="img" aria-label="EnseignantChercheur reaches Personne by two paths">
<rect class="f-a" x="85" y="2" width="170" height="65" rx="10"/>
<text class="f-c f-b" x="170" y="28.6">Personne</text>
<text class="f-xs" x="170" y="51.4">interface</text>
<rect class="f-box" x="6" y="137" width="156" height="65" rx="10"/>
<text class="f-c f-b" x="84" y="163.6">Enseignant</text>
<text class="f-xs" x="84" y="186.4">class</text>
<rect class="f-a" x="178" y="137" width="156" height="65" rx="10"/>
<text class="f-c f-b" x="256" y="163.6">Chercheur</text>
<text class="f-xs" x="256" y="186.4">interface</text>
<rect class="f-box" x="50" y="272" width="240" height="65" rx="10"/>
<text class="f-c f-b" x="170" y="298.6">EnseignantChercheur</text>
<text class="f-xs" x="170" y="321.4">class</text>
<path class="f-line f-dash" d="M84,135 L134.8,75.1"/>
<polygon class="f-head" points="140.0,69.0 137.5,81.3 128.3,73.5"/>
<path class="f-line" d="M256,135 L205.2,75.1"/>
<polygon class="f-head" points="200.0,69.0 211.7,73.5 202.5,81.3"/>
<path class="f-line" d="M130,270 L88.6,210.6"/>
<polygon class="f-head" points="84.0,204.0 95.2,209.6 85.4,216.5"/>
<path class="f-line f-dash" d="M210,270 L251.4,210.6"/>
<polygon class="f-head" points="256.0,204.0 254.6,216.5 244.8,209.6"/>
<text class="f-xs f-halo f-e" x="98" y="106.5">implements</text>
<text class="f-xs f-halo f-l" x="242" y="106.5">extends</text>
<text class="f-xs f-halo f-e" x="94" y="241.6">extends</text>
<text class="f-xs f-halo f-l" x="246" y="241.6">implements</text>
</svg>
</figure>

<p class="caption">Two paths lead from EnseignantChercheur up to Personne, which draws a diamond.</p>

There is no clash, because the method bodies come from **one** place: the classes. `Enseignant` writes the methods of `Personne`, and `EnseignantChercheur` may rewrite them. `Chercheur` is an interface, so it adds no body. The fields of `Personne` are constants (`final`), so they are never copied twice.

One more rule, from Java itself. If two interfaces give a **default** method with the same header, the class must override it. Inside, it can pick a version with `Name.super.method()`:

```java
interface Volant  { default void bouger() { System.out.println("vole"); } }
interface Nageant { default void bouger() { System.out.println("nage"); } }

class Canard implements Volant, Nageant {
    @Override
    public void bouger() {
        Volant.super.bouger();
        Nageant.super.bouger();
    }
}
```

`new Canard().bouger()` prints `vole`, then `nage`. Without the override, the compiler says `types Volant and Nageant are incompatible`.

<details><summary>Try it: why does the diamond cause no trouble when Chercheur is an interface?</summary>

An interface gives no method body to `Personne`'s methods. Only the class `Enseignant` writes them, so there is just one version to run.

</details>

### Exam recipe: what does it print?

For a call `x.m()`:

1. Find the **declared** type of `x`. Does it have `m()`? If not, compile error. Stop.
2. Find the **real** type: the class after `new`.
3. Start in the real class and go **up** the family until you find `m()`. That version runs.
4. If that version calls `super.m()`, run the parent's version at that point.
5. For a **field** `x.f`, use the declared type instead.

For constructors: go to the top parent, and print from the top down. A `this(...)` line jumps to the other constructor first.

### Exam recipe: does this cast compile?

1. Up (child into parent variable): always fine, no cast needed.
2. Down without a cast: compile error.
3. Down with a cast, same family: compiles. Crashes when it runs if the real object is not that type.
4. Cast between classes of different families: compile error.

### Exam-style exercise, solved slowly

**Task (TP 5, exercise 3).** Model this hierarchy: `Forme2D` at the top, with one property `nom`. `Rectangle` and `Ellipse` extend `Forme2D`. `Carre` extends `Rectangle`, and `Cercle` extends `Ellipse`. Add constructors and `toString()`. Then store several shapes in an array of `Forme2D` and display them all.

To practise abstract methods, we add one thing the TP does not ask: a `surface()` method.

**Decision 1: is Forme2D abstract?** A general "shape" has no surface formula. So `surface()` is abstract, and so is the class.

**Decision 2: the fields of each class.** A rectangle needs a length and a width. An ellipse needs its two half-axes, `a` and `b`. A square is a rectangle whose sides are equal, so it needs **no new field**. Same for a circle: an ellipse with `a = b = r`.

**Decision 3: the constructors.** Each one calls its parent with `super(...)` on the first line. The square passes its side twice: `super(nom, cote, cote)`. The circle passes its radius twice: `super(nom, r, r)`.

**Decision 4: toString.** `Forme2D` writes the name and the surface. `Rectangle` adds its size, then reuses the parent's text with `super.toString()`.

```java
abstract class Forme2D {
    private String nom;

    public Forme2D(String nom) {
        this.nom = nom;
    }

    public String getNom() {
        return nom;
    }

    public abstract double surface();

    @Override
    public String toString() {
        return nom + " (surface " + surface() + ")";
    }
}

class Rectangle extends Forme2D {
    private double longueur;
    private double largeur;

    public Rectangle(String nom, double longueur, double largeur) {
        super(nom);
        this.longueur = longueur;
        this.largeur = largeur;
    }

    @Override
    public double surface() {
        return longueur * largeur;
    }

    @Override
    public String toString() {
        return "Rectangle " + longueur + " x " + largeur + " : " + super.toString();
    }
}

class Carre extends Rectangle {
    public Carre(String nom, double cote) {
        super(nom, cote, cote);
    }
}

class Ellipse extends Forme2D {
    private double a;
    private double b;

    public Ellipse(String nom, double a, double b) {
        super(nom);
        this.a = a;
        this.b = b;
    }

    @Override
    public double surface() {
        return Math.PI * a * b;
    }
}

class Cercle extends Ellipse {
    public Cercle(String nom, double r) {
        super(nom, r, r);
    }
}
```

**Decision 5: the main program.** One array of `Forme2D` holds every kind of shape. One loop prints them. We also count the rectangles with `instanceof`.

```java
public class Formes {
    public static void main(String[] args) {
        Forme2D[] formes = new Forme2D[4];
        formes[0] = new Rectangle("R1", 4, 2);
        formes[1] = new Carre("C1", 3);
        formes[2] = new Ellipse("E1", 2, 1);
        formes[3] = new Cercle("Ce1", 1);

        for (int i = 0; i < formes.length; i++) {
            System.out.println(formes[i]);
        }

        int nbRect = 0;
        for (Forme2D f : formes) {
            if (f instanceof Rectangle) {
                nbRect++;
            }
        }
        System.out.println(nbRect);
    }
}
```

**Check the result.** The screen shows:

```text
Rectangle 4.0 x 2.0 : R1 (surface 8.0)
Rectangle 3.0 x 3.0 : C1 (surface 9.0)
E1 (surface 6.283185307179586)
Ce1 (surface 3.141592653589793)
2
```

Follow each line with the recipe:

- `println(formes[i])` calls `toString()` by itself.
- For the square `C1`, Java looks for `toString()` in `Carre`, finds none, and goes up to `Rectangle`. That is why it says "Rectangle 3.0 x 3.0".
- For the circle, `Cercle` and `Ellipse` have no `toString()`, so `Forme2D`'s version runs. Its `surface()` call still runs the `Ellipse` formula: π × 1 × 1.
- The count is 2: the rectangle and the square. A square **is a** rectangle, so `instanceof Rectangle` is true for it.

### Exam recipe: an interface and the classes that implement it

1. **Copy the methods.** Each method of the interface goes into the class, with `public` and `@Override`.
2. **List the fields.** What is the shape made of? A point is a `Point` field (has a), never `extends Point`.
3. **Write the constructor.** One parameter per field, then `this.x = x;`.
4. **Write the formulas.** Circle: $2 \pi r$ and $\pi r^2$, written `2 * Math.PI * r` and `Math.PI * r * r`. Rectangle: $2(w + h)$ and $w \times h$. Square: $4c$ and $c^2$.
5. **Store several shapes.** Use an array of the interface type, plus a counter if cells can stay empty.
6. **Test.** In `main`, put objects of different classes in that array, then loop over it.

### Second exam-style exercise, solved slowly

**Task (2026 exam, exercise 2, continued with new questions).** Write `Cercle`, with a centre `Point` and a radius. Then write `Carre`, with a corner `Point` and a side. Then write a static method `plusGrandPerimetre(FormeGeometrique[] t)` that gives back the shape with the largest perimeter. Test it with a square of side 3 at (0, 0), a circle of radius 2 at (4, 1) and a square of side 2.5 at (1, 1).

**Decision 1: Cercle.** It implements the interface, so it writes `perimetre()` and `surface()` with `public`. Its centre is a field.

```java
class Cercle implements FormeGeometrique {
    private Point centre;
    private double rayon;

    public Cercle(Point centre, double rayon) {
        this.centre = centre;
        this.rayon = rayon;
    }

    @Override
    public double perimetre() { return 2 * Math.PI * rayon; }

    @Override
    public double surface() { return Math.PI * rayon * rayon; }

    @Override
    public String toString() { return "Cercle " + centre + " r=" + rayon; }
}
```

**Decision 2: Carre.** Same plan, with a corner and a side.

```java
class Carre implements FormeGeometrique {
    private Point coin;
    private double cote;

    public Carre(Point coin, double cote) {
        this.coin = coin;
        this.cote = cote;
    }

    @Override
    public double perimetre() { return 4 * cote; }

    @Override
    public double surface() { return cote * cote; }

    @Override
    public String toString() { return "Carre " + coin + " cote=" + cote; }
}
```

**Decision 3: the largest perimeter.** This is the usual "largest value" loop. Start with the first shape, then keep any shape that beats it. The method is `static` because it uses only its parameter, not a current object.

```java
public static FormeGeometrique plusGrandPerimetre(FormeGeometrique[] t) {
    FormeGeometrique max = t[0];
    for (int i = 1; i < t.length; i++) {
        if (t[i].perimetre() > max.perimetre()) {
            max = t[i];
        }
    }
    return max;
}
```

**Decision 4: the test.** The array is full here, so the loop can go up to `t.length`.

```java
FormeGeometrique[] t = {
    new Carre(new Point(0, 0), 3),
    new Cercle(new Point(4, 1), 2),
    new Carre(new Point(1, 1), 2.5)
};
for (FormeGeometrique f : t) {
    System.out.printf("%s : P = %.2f, S = %.2f%n", f, f.perimetre(), f.surface());
}
System.out.println("Plus grand perimetre : " + plusGrandPerimetre(t));
```

```text
Carre (0.0, 0.0) cote=3.0 : P = 12.00, S = 9.00
Cercle (4.0, 1.0) r=2.0 : P = 12.57, S = 12.57
Carre (1.0, 1.0) cote=2.5 : P = 10.00, S = 6.25
Plus grand perimetre : Cercle (4.0, 1.0) r=2.0
```

**Check by hand.** The square of side 3 has $P = 12$ and $S = 9$. The circle of radius 2 has $P = 4\pi \approx 12.57$ and $S = 4\pi \approx 12.57$. The two numbers are equal only because $r = 2$. The circle wins, since 12.57 is more than 12.

<details><summary>Try it: a Carre of side 4 and a Cercle of radius 2.5. Which has the larger surface?</summary>

The square: $4 \times 4 = 16$. The circle: $\pi \times 2.5 \times 2.5 \approx 19.63$. The circle is larger.

</details>

### Remember this

- "Is a" means `extends`. "Has a" means a field.
- One parent class only. Every class ends up below `Object`.
- A child constructor runs `super(...)` first. If you write none, Java adds `super()`, which needs a parent constructor with no parameters.
- Overriding: same name, same parameters, never less open. `super.m()` reuses the parent's version.
- The compiler checks the declared type. The real object picks the method. Fields follow the declared type.
- Casting down: compile error between unrelated classes, `ClassCastException` if the object is the wrong type. Test with `instanceof`.
- No `new` on an abstract class or an interface.
- Interfaces: `public` methods, constant fields, several per class. Since Java 8, `default` and `static` methods with a body.
- `implements` means: write every method of the interface, each `public`.
- An array of the interface type holds any class that implements it. Loop up to the counter when cells can be empty.
- `^` is not a power in Java. Write `r * r`.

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

Q: A class implements `FormeGeometrique`. Which methods must it write, and with which access?
A: Every method of the interface, here `perimetre()` and `surface()`, each declared `public`.

Q: How do you store circles and rectangles in one array?
A: Give the array the interface type, or a common parent: `FormeGeometrique[] t = new FormeGeometrique[10];`.

Q: What does `3 ^ 2` give in Java?
A: 1. `^` is the bitwise XOR, not a power. Write `3 * 3` or `Math.pow(3, 2)`.

Q: Two rectangles get the same `Point p`, then `p.setX(10)` runs. What happens?
A: Both rectangles move, because they share one `Point` object. Create a new `Point` for each shape.

Q: A `Cercle` has a `Point` centre. Is it `extends Point` or a field?
A: A field. A circle has a centre; it is not a point.

Q: `Point2D m = new Point2D(1, 2); Point3D p = (Point3D) m;` with `Point3D extends Point2D`. Compile error or run-time error?
A: It compiles, because the classes are related. At run time it throws `ClassCastException`: the object is a plain `Point2D`.

Q: Interface `X` has `void f(int i);` and `Y` has `int f(int i);`. Can one class implement both?
A: No. Same parameters with different return types cannot share one method, so the class does not compile.

Q: `X` has `void f(char c);` and `Y` has `int f(int i);`. How many `f` does `class Z implements X, Y` write?
A: Two, one per parameter list. They are overloads.

Q: `Vehicule v` holds an electric car. Why does `v.recharger()` not compile?
A: The compiler checks the declared type, `Vehicule`, which has no `recharger()`. Test with `instanceof`, then cast.

Q: A subclass declares a field `solde` that its parent already has. Which `solde` do the parent's methods use?
A: The parent's. The new field only hides it inside the subclass, where `super.solde` still reaches the parent's.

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

### `FormeGeometrique[] t = new FormeGeometrique[10];` holds 3 shapes. What does `for (int i = 0; i < t.length; i++) total += t[i].surface();` do?
- [ ] Adds the surfaces of the 3 shapes
- [ ] Compile error
- [x] Throws a `NullPointerException` at the 4th cell
> Cells 3 to 9 are still `null`. Loop up to the counter of stored shapes, not up to `t.length`.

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

6. TP 5, exercise 4: write the classes this program needs, and only the methods it uses. It must print `Je suis Paul le Menuisier`, `Je suis Jean le Plombier`, `Je suis Andrien le Menuisier`.

   ```java
   Personne[] personnes = new Personne[3];
   personnes[0] = new Menuisier("Paul");
   personnes[1] = new Plombier("Jean");
   personnes[2] = new Menuisier("Andrien");
   for (int i = 0; i < personnes.length; i++)
       personnes[i].afficher();
   ```

   <details><summary>Solution</summary>

   ```java
   public abstract class Personne {
       protected String nom;

       public Personne(String nom) {
           this.nom = nom;
       }

       public abstract String metier();     // each job gives its own name

       public void afficher() {
           System.out.println("Je suis " + nom + " le " + metier());
       }
   }
   ```

   ```java
   public class Menuisier extends Personne {
       public Menuisier(String nom) {
           super(nom);
       }

       @Override
       public String metier() {
           return "Menuisier";
       }
   }
   ```

   ```java
   public class Plombier extends Personne {
       public Plombier(String nom) {
           super(nom);
       }

       @Override
       public String metier() {
           return "Plombier";
       }
   }
   ```

   The array has type `Personne[]`, so `Menuisier` and `Plombier` must extend `Personne`, and `Personne` must have `afficher()`. The sentence is the same for every job except the job's name, so `afficher()` is written once and asks the abstract method `metier()` for the name. Dynamic binding runs the right `metier()` for each object.

   The TP sheet declares `personne` and then uses `personnes`. That copy does not compile; use one name, as above.

   </details>

7. `interface Volant { default void bouger() { System.out.println("vole"); } }`, `class Animal { public void bouger() { System.out.println("marche"); } }` and `class Oiseau extends Animal implements Volant { }`. What does `new Oiseau().bouger()` print?
   <details><summary>Solution</summary>

   `marche`. When a parent class writes the method, its version wins over an interface's default method.

   </details>

8. TP 6, exercise 3: write `Compte` (a `numero` and a `solde`, with `deposer`, `retirer` and `afficher`), `CompteEpargne` (a `tauxInteret` and `calculerInteret()`) and `CompteCourant` (a `decouvertAutorise`, the amount a client may take beyond the balance). Store one of each in a `Compte[]`, display them, withdraw 500 from each, then use `instanceof` to compute the interest of the savings accounts.

   <details><summary>Solution</summary>

   One file, `TestComptes.java`, as in the course examples: only the test class is `public`.

   ```java
   class Compte {
       private String numero;
       protected double solde;

       public Compte(String numero, double solde) {
           this.numero = numero;
           this.solde = solde;
       }

       public void deposer(double montant) {
           solde += montant;
       }

       public void retirer(double montant) {
           if (montant > solde) {
               System.out.println("Retrait refusé sur " + numero);
           } else {
               solde -= montant;
           }
       }

       public String getNumero() { return numero; }

       public void afficher() {
           System.out.println("Compte " + numero + ", solde : " + solde);
       }
   }

   class CompteEpargne extends Compte {
       private double tauxInteret;

       public CompteEpargne(String numero, double solde, double tauxInteret) {
           super(numero, solde);
           this.tauxInteret = tauxInteret;
       }

       public double calculerInteret() {
           return solde * tauxInteret;
       }

       @Override
       public void afficher() {
           super.afficher();
           System.out.println("  épargne, taux : " + tauxInteret);
       }
   }

   class CompteCourant extends Compte {
       private double decouvertAutorise;

       public CompteCourant(String numero, double solde, double decouvertAutorise) {
           super(numero, solde);
           this.decouvertAutorise = decouvertAutorise;
       }

       @Override
       public void retirer(double montant) {
           if (montant > solde + decouvertAutorise) {
               System.out.println("Retrait refusé sur " + getNumero());
           } else {
               solde -= montant;
           }
       }

       @Override
       public void afficher() {
           super.afficher();
           System.out.println("  courant, découvert autorisé : " + decouvertAutorise);
       }
   }

   public class TestComptes {
       public static void main(String[] args) {
           Compte[] comptes = {
               new Compte("C1", 300),
               new CompteEpargne("E1", 1000, 0.03),
               new CompteCourant("K1", 200, 400)
           };
           for (Compte c : comptes) {
               c.afficher();
           }
           for (Compte c : comptes) {
               c.retirer(500);
           }
           for (Compte c : comptes) {
               c.afficher();
               if (c instanceof CompteEpargne) {
                   CompteEpargne e = (CompteEpargne) c;
                   System.out.println("  intérêts : " + e.calculerInteret());
               }
           }
       }
   }
   ```

   The real run prints:

   ```
   Compte C1, solde : 300.0
   Compte E1, solde : 1000.0
     épargne, taux : 0.03
   Compte K1, solde : 200.0
     courant, découvert autorisé : 400.0
   Retrait refusé sur C1
   Compte C1, solde : 300.0
   Compte E1, solde : 500.0
     épargne, taux : 0.03
     intérêts : 15.0
   Compte K1, solde : -300.0
     courant, découvert autorisé : 400.0
   ```

   Step by step:

   1. `solde` is `protected`, so both subclasses can read and change it. With `private`, they would need a getter and a setter.
   2. `CompteCourant` overrides `retirer` with a wider limit: `solde + decouvertAutorise`. The account K1 goes to -300, which is allowed because the overdraft is 400.
   3. C1 refuses the withdrawal: 500 is more than 300. E1 has no override, so it uses the parent's `retirer`.
   4. `calculerInteret()` exists only in `CompteEpargne`. The loop variable is a `Compte`, so the call needs `instanceof`, then a cast.

   **The TP's extra question.** If `CompteCourant` declares its own `solde`, that field hides the parent's. Inside `CompteCourant`, `solde` and `this.solde` mean the new field, and `super.solde` or `((Compte) this).solde` reach the parent's. With the new field set to 7 and the parent's to 200, this test printed `7.0 200.0 200.0`:

   ```java
   class CompteCourant extends Compte {
       private double solde = 7;      // hides the solde of Compte
       ...
       void montrer() {
           System.out.println(solde + " " + super.solde + " " + ((Compte) this).solde);
       }
   }
   ```

   The methods written in `Compte` still use the parent's field. So the two balances drift apart: avoid declaring the same field twice.

   </details>

9. TP 6, exercise 4: the class diagram gives `Vehicule` (`immatriculation`, `vitesse`, `demarrer()`, `afficher()`), `Voiture` (`nombrePortes`) and `Moto` (`cylindree`), which extend it, and `VoitureElectrique` (`autonomie`, `recharger()`), which extends `Voiture`. Store at least one of each in a `Vehicule[]`, then display each one, call `demarrer()`, and call `recharger()` only on electric cars. Why is a cast needed for `recharger()`?

   <details><summary>Solution</summary>

   ```java
   class Vehicule {
       private String immatriculation;
       private int vitesse;

       public Vehicule(String immatriculation, int vitesse) {
           this.immatriculation = immatriculation;
           this.vitesse = vitesse;
       }

       public void demarrer() {
           System.out.println("Le véhicule démarre");
       }

       public void afficher() {
           System.out.println(immatriculation + ", " + vitesse + " km/h");
       }
   }

   class Voiture extends Vehicule {
       private int nombrePortes;

       public Voiture(String immatriculation, int vitesse, int nombrePortes) {
           super(immatriculation, vitesse);
           this.nombrePortes = nombrePortes;
       }

       @Override
       public void demarrer() {
           System.out.println("La voiture démarre");
       }

       @Override
       public void afficher() {
           super.afficher();
           System.out.println("  voiture, " + nombrePortes + " portes");
       }
   }

   class Moto extends Vehicule {
       private int cylindree;

       public Moto(String immatriculation, int vitesse, int cylindree) {
           super(immatriculation, vitesse);
           this.cylindree = cylindree;
       }

       @Override
       public void demarrer() {
           System.out.println("La moto démarre");
       }

       @Override
       public void afficher() {
           super.afficher();
           System.out.println("  moto, " + cylindree + " cm3");
       }
   }

   class VoitureElectrique extends Voiture {
       private int autonomie;

       public VoitureElectrique(String immatriculation, int vitesse, int nombrePortes, int autonomie) {
           super(immatriculation, vitesse, nombrePortes);
           this.autonomie = autonomie;
       }

       @Override
       public void demarrer() {
           System.out.println("La voiture électrique démarre sans bruit");
       }

       @Override
       public void afficher() {
           super.afficher();
           System.out.println("  électrique, autonomie " + autonomie + " km");
       }

       public void recharger() {
           System.out.println("Recharge en cours");
       }
   }

   public class TestParc {
       public static void main(String[] args) {
           Vehicule[] parc = {
               new Voiture("123 TU 4567", 0, 5),
               new Moto("88 TU 120", 0, 125),
               new VoitureElectrique("245 TU 1010", 0, 5, 400)
           };
           for (Vehicule v : parc) {
               v.afficher();
               v.demarrer();
               if (v instanceof VoitureElectrique) {
                   ((VoitureElectrique) v).recharger();
               }
           }
       }
   }
   ```

   The real run prints:

   ```
   123 TU 4567, 0 km/h
     voiture, 5 portes
   La voiture démarre
   88 TU 120, 0 km/h
     moto, 125 cm3
   La moto démarre
   245 TU 1010, 0 km/h
     voiture, 5 portes
     électrique, autonomie 400 km
   La voiture électrique démarre sans bruit
   Recharge en cours
   ```

   Each `afficher()` first calls `super.afficher()`, so an electric car prints three lines: the vehicle's, the car's and its own.

   **Why the cast.** The compiler only knows the declared type, `Vehicule`, and `Vehicule` has no `recharger()`. Without the cast, `v.recharger()` stops with `cannot find symbol ... location: variable v of type Vehicule`. The `instanceof` test makes the cast safe: it runs only when the real object is a `VoitureElectrique`.

   </details>

10. TP 7, exercise 3: write an abstract class `Forme` with a position `x`, `y`, a concrete `deplacer(dx, dy)` and two abstract methods `surface()` and `perimetre()`. Write `Cercle`, `Rectangle` and `Triangle`. Only `Cercle` and `Rectangle` implement the interface `Redimensionnable` (`agrandir(double facteur)` and `reduire(double facteur)`). In `main`, display every surface and perimeter, enlarge the shapes that can be resized, then display them again.

   <details><summary>Solution</summary>

   ```java
   interface Redimensionnable {
       void agrandir(double facteur);
       void reduire(double facteur);
   }

   abstract class Forme {
       protected double x, y;

       public Forme(double x, double y) {
           this.x = x;
           this.y = y;
       }

       public void deplacer(double dx, double dy) {
           x += dx;
           y += dy;
       }

       public abstract double surface();
       public abstract double perimetre();
   }

   class Cercle extends Forme implements Redimensionnable {
       private double rayon;

       public Cercle(double x, double y, double rayon) {
           super(x, y);
           this.rayon = rayon;
       }

       @Override
       public double surface() { return Math.PI * rayon * rayon; }
       @Override
       public double perimetre() { return 2 * Math.PI * rayon; }

       @Override
       public void agrandir(double facteur) { rayon *= facteur; }
       @Override
       public void reduire(double facteur) { rayon /= facteur; }

       @Override
       public String toString() { return "Cercle de rayon " + rayon; }
   }

   class Rectangle extends Forme implements Redimensionnable {
       private double longueur, largeur;

       public Rectangle(double x, double y, double longueur, double largeur) {
           super(x, y);
           this.longueur = longueur;
           this.largeur = largeur;
       }

       @Override
       public double surface() { return longueur * largeur; }
       @Override
       public double perimetre() { return 2 * (longueur + largeur); }

       @Override
       public void agrandir(double facteur) {
           longueur *= facteur;
           largeur *= facteur;
       }
       @Override
       public void reduire(double facteur) {
           longueur /= facteur;
           largeur /= facteur;
       }

       @Override
       public String toString() { return "Rectangle " + longueur + " x " + largeur; }
   }

   class Triangle extends Forme {
       private double a, b, c;     // the three sides

       public Triangle(double x, double y, double a, double b, double c) {
           super(x, y);
           this.a = a;
           this.b = b;
           this.c = c;
       }

       @Override
       public double perimetre() { return a + b + c; }

       @Override
       public double surface() {              // Heron's formula
           double p = perimetre() / 2;
           return Math.sqrt(p * (p - a) * (p - b) * (p - c));
       }

       @Override
       public String toString() { return "Triangle " + a + ", " + b + ", " + c; }
   }

   public class TestFormes {
       public static void main(String[] args) {
           Forme[] formes = {
               new Cercle(0, 0, 1),
               new Rectangle(2, 3, 4, 2),
               new Triangle(5, 5, 3, 4, 5)
           };
           for (Forme f : formes) {
               System.out.println(f + " : surface " + f.surface() + ", périmètre " + f.perimetre());
           }
           for (Forme f : formes) {
               if (f instanceof Redimensionnable) {
                   ((Redimensionnable) f).agrandir(2);
               }
           }
           System.out.println("Après agrandissement :");
           for (Forme f : formes) {
               System.out.println(f + " : surface " + f.surface() + ", périmètre " + f.perimetre());
           }
       }
   }
   ```

   The real run prints:

   ```
   Cercle de rayon 1.0 : surface 3.141592653589793, périmètre 6.283185307179586
   Rectangle 4.0 x 2.0 : surface 8.0, périmètre 12.0
   Triangle 3.0, 4.0, 5.0 : surface 6.0, périmètre 12.0
   Après agrandissement :
   Cercle de rayon 2.0 : surface 12.566370614359172, périmètre 12.566370614359172
   Rectangle 8.0 x 4.0 : surface 32.0, périmètre 24.0
   Triangle 3.0, 4.0, 5.0 : surface 6.0, périmètre 12.0
   ```

   Doubling the radius multiplies the circle's surface by 4, from π to 4π. The triangle is left unchanged because it is not `Redimensionnable`. The TP does not say how to compute a triangle's surface from its sides. This solution uses Heron's formula, which is not in the course: with half-perimeter $p$, the surface is $\sqrt{p(p-a)(p-b)(p-c)}$.

   </details>

11. TP 7, exercise 4: write an abstract class `Reservation` with a `date`, a `duree`, a `prix` and an abstract `double calculerCout()`. Write `ReservationHotel`, `ReservationRestaurant` and `ReservationTransport`. Hotel and transport implement `Confirmable` (`confirmer()`, `annuler()`, `estConfirmee()`); the restaurant does not. In `main`, display every cost, confirm the reservations that can be confirmed, then check their final state.

   <details><summary>Solution</summary>

   The TP does not fix the cost rules, so this solution chooses simple ones: nights times price for the hotel, people times menu price for the restaurant, one ticket for transport.

   ```java
   interface Confirmable {
       void confirmer();
       void annuler();
       boolean estConfirmee();
   }

   abstract class Reservation {
       protected String date;
       protected int duree;
       protected double prix;

       public Reservation(String date, int duree, double prix) {
           this.date = date;
           this.duree = duree;
           this.prix = prix;
       }

       public abstract double calculerCout();
   }

   class ReservationHotel extends Reservation implements Confirmable {
       private boolean confirmee = false;

       public ReservationHotel(String date, int nuits, double prixNuit) {
           super(date, nuits, prixNuit);
       }

       @Override
       public double calculerCout() { return duree * prix; }   // nights x price per night

       @Override
       public void confirmer() { confirmee = true; }
       @Override
       public void annuler() { confirmee = false; }
       @Override
       public boolean estConfirmee() { return confirmee; }
   }

   class ReservationRestaurant extends Reservation {
       private int nbPersonnes;

       public ReservationRestaurant(String date, int duree, double prixMenu, int nbPersonnes) {
           super(date, duree, prixMenu);
           this.nbPersonnes = nbPersonnes;
       }

       @Override
       public double calculerCout() { return nbPersonnes * prix; }
   }

   class ReservationTransport extends Reservation implements Confirmable {
       private boolean confirmee = false;

       public ReservationTransport(String date, int duree, double prixBillet) {
           super(date, duree, prixBillet);
       }

       @Override
       public double calculerCout() { return prix; }   // one ticket

       @Override
       public void confirmer() { confirmee = true; }
       @Override
       public void annuler() { confirmee = false; }
       @Override
       public boolean estConfirmee() { return confirmee; }
   }

   public class TestReservations {
       public static void main(String[] args) {
           Reservation[] tab = {
               new ReservationHotel("10/02/2027", 3, 120),
               new ReservationRestaurant("11/02/2027", 2, 35, 4),
               new ReservationTransport("12/02/2027", 5, 60)
           };
           for (Reservation r : tab) {
               System.out.println(r.getClass().getName() + " : " + r.calculerCout());
               if (r instanceof Confirmable) {
                   ((Confirmable) r).confirmer();
               }
           }
           for (Reservation r : tab) {
               if (r instanceof Confirmable) {
                   System.out.println("confirmée ? " + ((Confirmable) r).estConfirmee());
               } else {
                   System.out.println("pas de confirmation pour ce type");
               }
           }
       }
   }
   ```

   The real run prints:

   ```
   ReservationHotel : 360.0
   ReservationRestaurant : 140.0
   ReservationTransport : 60.0
   confirmée ? true
   pas de confirmation pour ce type
   confirmée ? true
   ```

   `getClass().getName()` gives the real class of each object, a method of `Object` from chapter 6. Each confirmable class keeps its own `confirmee` field, because an interface cannot hold a changing field: its fields are constants.

   </details>

12. TP 7, exercise 5: write an interface `Plugin` (`String getNom()` and `void executer()`), an abstract class `PluginBase` that implements it and holds a `nom`, a `description` and a concrete `afficherInfos()`, and three plugins: compression, statistics and encryption. A class `GestionnairePlugins` keeps a list of plugins with `ajouterPlugin(Plugin p)`, `executerTous()` and `executerParNom(String nom)`.

   <details><summary>Solution</summary>

   ```java
   interface Plugin {
       String getNom();
       void executer();
   }

   abstract class PluginBase implements Plugin {
       private String nom;
       private String description;

       public PluginBase(String nom, String description) {
           this.nom = nom;
           this.description = description;
       }

       @Override
       public String getNom() { return nom; }

       public void afficherInfos() {
           System.out.println(nom + " : " + description);
       }
   }

   class PluginCompression extends PluginBase {
       public PluginCompression() { super("compression", "réduit la taille des fichiers"); }
       @Override
       public void executer() { System.out.println("Compression des fichiers..."); }
   }

   class PluginStatistiques extends PluginBase {
       public PluginStatistiques() { super("statistiques", "calcule des moyennes"); }
       @Override
       public void executer() { System.out.println("Calcul des statistiques..."); }
   }

   class PluginChiffrement extends PluginBase {
       public PluginChiffrement() { super("chiffrement", "protège les données"); }
       @Override
       public void executer() { System.out.println("Chiffrement des données..."); }
   }

   class GestionnairePlugins {
       private Plugin[] plugins = new Plugin[10];
       private int nb = 0;

       public void ajouterPlugin(Plugin p) {
           if (nb < plugins.length) {
               plugins[nb] = p;
               nb++;
           }
       }

       public void executerTous() {
           for (int i = 0; i < nb; i++) {
               plugins[i].executer();
           }
       }

       public void executerParNom(String nom) {
           for (int i = 0; i < nb; i++) {
               if (plugins[i].getNom().equals(nom)) {
                   plugins[i].executer();
                   return;
               }
           }
           System.out.println("Aucun plugin nommé " + nom);
       }
   }

   public class TestPlugins {
       public static void main(String[] args) {
           GestionnairePlugins g = new GestionnairePlugins();
           g.ajouterPlugin(new PluginCompression());
           g.ajouterPlugin(new PluginStatistiques());
           g.ajouterPlugin(new PluginChiffrement());
           g.executerTous();
           g.executerParNom("chiffrement");
           g.executerParNom("audio");
       }
   }
   ```

   The real run prints:

   ```
   Compression des fichiers...
   Calcul des statistiques...
   Chiffrement des données...
   Chiffrement des données...
   Aucun plugin nommé audio
   ```

   `PluginBase` implements `Plugin` but writes only `getNom()`. It can leave `executer()` without a body because the class is abstract. Each concrete plugin must then write `executer()`. The manager stores `Plugin` references, so it never needs to know the concrete classes. The list is an array with a counter, as in TP 4's library; an `ArrayList` from chapter 6 works too.

   </details>
