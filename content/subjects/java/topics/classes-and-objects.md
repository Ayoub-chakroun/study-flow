---
id: classes-and-objects
title: Classes, constructors and methods
lang: en
minutes: 35
tags: [java, chapter-3, classes]
prereqs: [oop-idea, control-and-arrays]
sources:
  - title: Chapitre 3, la POO avec Java
    url: https://github.com/akilelkamel/POO-Java/blob/main/slides/chapter3.pdf
  - title: TP 3, classes, méthodes, instanciation
    url: https://github.com/akilelkamel/POO-Java/blob/main/TPs/TP03.pdf
  - title: Chapitre 3, exemple finalize()
    url: https://github.com/akilelkamel/POO-Java/blob/main/ExemplesDeCours/ch3/TestMethodeFinalize.java
  - title: TP 4, constructeurs et visibilité
    url: https://github.com/akilelkamel/POO-Java/blob/main/TPs/TP04.pdf
---

## Learn

The first lesson said that a class describes what its objects share. This lesson shows how to write one in Java, line by line.

You will see what goes inside a class, how `new` builds an object and how constructors set it up. You will also see what really happens when you pass an object to a method. These are the tools for every exercise in TP 3 and TP 4.

### What a class is made of

Start from the thing you want to model and list two things: what it **knows** (its state) and what it **does** (its behaviour). The course gives these examples:

| Class | State (fields) | Behaviour (methods) |
| --- | --- | --- |
| Dog | name, breed, age, colour | bark, fetch the stick, bite |
| Account | number, type, balance, credit line | withdraw, transfer, deposit, check the balance |
| Phone | number, brand, ringtone, contacts | call, answer, send an SMS |
| Car | plate, brand, colour, speed | turn, speed up, stop, honk |

In Java, a class has four kinds of members:

1. **Fields** (also called attributes or instance variables): the state of each object.
2. **Constructors**: they build and set up a new object.
3. **Accessors and modifiers** (getters and setters): they read and change the fields from outside.
4. **Methods**: the messages an object understands.

```java
public class BankAccount {
    private String name;            // fields
    private int balance;

    public BankAccount(String n, int b) {   // constructor
        name = n;
        balance = b;
    }

    public String getName() { return name; }        // accessor
    public void setName(String n) { name = n; }     // modifier

    public void deposit(int amount) {               // methods
        balance += amount;
    }
    public void withdraw(int amount) {
        balance -= amount;
    }
}
```

The fields are `private` and the methods are `public`. That is **encapsulation**: other classes use the object only through its methods. The lesson on access and `static` explains each keyword.

### Creating an object with new

A variable of a class type does not hold an object. It holds a **reference**, the address of an object somewhere in memory.

```java
BankAccount a;                      // a reference, no object yet
a = new BankAccount("Sami", 100);   // new builds the object, a points to it
a.deposit(50);                      // send the message deposit to that object
```

`new` does three things. It reserves memory for the object, it gives every field its starting value, and it calls the matching constructor. Then it returns the reference, which you store in `a`.

<figure class="fig">
<svg viewBox="0 0 340 123" role="img" aria-label="Variable a holds an arrow to the object">
<rect class="f-a" x="132" y="4" width="200" height="114.5" rx="10"/>
<text class="f-xs" x="232" y="28.7">object</text>
<text class="f-c f-b" x="232" y="52.9">BankAccount</text>
<text class="f-c" x="232" y="77.6">name = "Sami"</text>
<text class="f-c" x="232" y="102.4">balance = 150</text>
<text class="f-c f-b" x="40" y="24.5">a</text>
<rect class="f-box" x="12" y="35.25" width="56" height="52" rx="10"/>
<circle class="f-ink" cx="40" cy="61.25" r="5"/>
<path class="f-line" d="M40,61.25 L123.0,61.2"/>
<polygon class="f-head" points="131.0,61.2 120.0,67.2 120.0,55.2"/>
<text class="f-xs" x="40" y="107.8">reference</text>
</svg>
</figure>
<p class="caption">The variable holds an arrow to the object, not the object itself.</p>

If you forget `new`, there is no object. A field of a class type then holds `null`, and calling a method on it stops the program with a `NullPointerException`.

<details><summary>Check yourself: how many objects exist after <code>BankAccount a, b; a = new BankAccount("Ali", 0); b = a;</code>?</summary>

One. `new` ran once. `b = a` copies the reference, so `a` and `b` point to the same account.

</details>

### Fields and local variables

A class has two kinds of variables, and they behave differently.

| | Field (instance variable) | Local variable |
| --- | --- | --- |
| Declared | in the class, outside any method | inside a method, or as a parameter |
| Lives | as long as its object | during one method call |
| One copy | per object | per call |
| Starting value | automatic: `0`, `0.0`, `false` or `null` | none: you must assign it before use |

A field keeps its value from one method call to the next. That is how an account remembers its balance between two deposits.

A local variable must be given a value before you read it. `int n; System.out.println(n);` does not compile: the compiler says "variable n might not have been initialized".

**The name clash.** The course warns: never give a local variable the same name as a field.

```java
class Car {
    double length = 4.2;

    void start() {
        double length = 1.5;   // a new local variable hides the field
        System.out.println(length);       // 1.5
        System.out.println(this.length);  // 4.2, the field
    }
}
```

Inside `start`, the plain name `length` now means the local variable. `this.length` still reaches the field, because `this` means "the current object". A parameter with the same name as a field causes the same clash, and `this` fixes it:

```java
Car(double length) {
    this.length = length;   // field = parameter
}
```

Without `this`, the line `length = length;` copies the parameter into itself and the field never changes.

### Constructors

A constructor is a special method that `new` calls automatically, once, when the object is created. Its job is to put the object in a correct starting state.

Its rules:

- It has **exactly the name of the class**.
- It has **no return type**, not even `void`.
- A class can have several constructors, as long as their parameter lists differ (different **signatures**).
- `new` picks the constructor whose parameters match the arguments, by number and type.

```java
public class Person {
    private String lastName;
    private String firstName;
    private int age;

    public Person() {                     // no parameters
        lastName = null;
        firstName = null;
        age = 0;
    }

    public Person(String ln, String fn, int a) {   // three parameters
        lastName = ln;
        firstName = fn;
        age = a;
    }
}

Person p1 = new Person();                     // calls the first one
Person p2 = new Person("Brun", "Anne", 36);   // calls the second one
```

**The default constructor.** Every class has at least one constructor. If you write none, Java adds one with no parameters and an empty body. As soon as you write any constructor yourself, that free one disappears.

```java
class Pt {
    int x;
    Pt(int x) { this.x = x; }
}

Pt p = new Pt();   // error: constructor Pt in class Pt cannot be applied to given types
```

If you still want `new Pt()`, write a constructor with no parameters yourself.

**One constructor can call another.** Write `this(...)` as the first line. The TP 3 `Score` class starts a player at 0 points by reusing the full constructor:

```java
public Score(String name, int score) {
    this.name = name;
    this.score = score;
}
public Score(String name) {
    this(name, 0);       // calls the constructor above
}
```

<details><summary>Check yourself: what is wrong with <code>public void Point() { x = 5; }</code> inside class <code>Point</code>?</summary>

The `void` makes it an ordinary method that happens to be called `Point`, not a constructor. It compiles, but `new Point()` uses the default constructor and `x` stays 0. The method runs only if you call it yourself.

</details>

### Getters and setters

Fields are private, so other classes need methods to read or change them. By convention:

- a **getter** `getX()` returns the field;
- a **setter** `setX(value)` changes it.

```java
public int getAge() {
    return age;
}

public void setAge(int a) {
    if (a >= 0) {
        age = a;
    } else {
        System.out.println("Refused: " + a);
    }
}
```

The setter is where encapsulation pays off. Nobody can write `p.age = -3` from outside, and the setter can refuse a bad value. Write a getter or setter only for the fields that other classes really need.

### Methods and how arguments travel

A method is written like `main`, without `static` when it works on one object:

```java
public double average(double[] marks) {   // return type, name, parameters
    double sum = 0;
    for (double m : marks) {
        sum += m;
    }
    return sum / marks.length;
}
```

Public methods form the object's interface. A `private` method is a helper that only the class itself calls.

**Java passes every argument by value.** The method receives a copy of what you pass. What that copy means depends on the type.

For a **primitive**, the method gets a copy of the number. Changing the copy never changes the caller's variable. This swap does nothing for the caller:

```java
static void swap(int a, int b) {
    int t = a; a = b; b = t;    // swaps the copies only
}

int x = 1, y = 2;
swap(x, y);
System.out.println(x + " " + y);   // 1 2
```

For an **object or an array**, the method gets a copy of the **reference**. Both references lead to the same object, so the method can change its content. The course's example:

```java
static void artiste(String[] sejour) {
    sejour[4] = "Mougins";
}

String[] pablo = {"Malaga", "La Corogne", "Barcelone", "Vallauris", "Cannes"};
System.out.println(pablo[4]);   // Cannes
artiste(pablo);
System.out.println(pablo[4]);   // Mougins
```

<figure class="fig">
<svg viewBox="0 0 340 340" role="img" aria-label="Two references, one array">
<rect class="f-box" x="6" y="2" width="160" height="87.25" rx="10"/>
<text class="f-c f-b" x="86" y="28.6">pablo</text>
<text class="f-xs" x="86" y="51.4">the caller</text>
<rect class="f-box" x="174" y="2" width="160" height="87.25" rx="10"/>
<text class="f-c f-b" x="254" y="28.6">sejour</text>
<text class="f-xs" x="254" y="51.4">copy inside the</text>
<text class="f-xs" x="254" y="73.7">method</text>
<path class="f-line" d="M86,91.25 L143.5,131.6"/>
<polygon class="f-head" points="150.0,136.2 137.6,134.8 144.5,125.0"/>
<path class="f-line" d="M254,91.25 L196.5,131.6"/>
<polygon class="f-head" points="190.0,136.2 195.5,125.0 202.4,134.8"/>
<rect class="f-box" x="70" y="137.25" width="200" height="170" rx="6"/>
<text class="f-c f-s" x="94" y="159.2">[0]</text>
<text class="f-l" x="130" y="159.8">Malaga</text>
<path class="f-tree" d="M70,171.25 H270"/>
<text class="f-c f-s" x="94" y="193.2">[1]</text>
<text class="f-l" x="130" y="193.8">La Corogne</text>
<path class="f-tree" d="M70,205.25 H270"/>
<text class="f-c f-s" x="94" y="227.2">[2]</text>
<text class="f-l" x="130" y="227.8">Barcelone</text>
<path class="f-tree" d="M70,239.25 H270"/>
<text class="f-c f-s" x="94" y="261.1">[3]</text>
<text class="f-l" x="130" y="261.9">Vallauris</text>
<rect class="f-y" x="118" y="273.25" width="152" height="34" rx="0"/>
<path class="f-tree" d="M70,273.25 H270"/>
<text class="f-c f-s" x="94" y="295.1">[4]</text>
<text class="f-yt f-l" x="130" y="295.9">Mougins</text>
<path class="f-tree" d="M118,137.25 V307.25"/>
<text class="f-xs" x="170" y="331.8">[4] held "Cannes" before the call</text>
</svg>
</figure>
<p class="caption">Two references, one array: a change through one is seen through the other.</p>

But the method cannot make the caller's variable point to another object. If it writes `sejour = new String[5];`, only its copy moves, and `pablo` still points to the old array. If you do not want a method to change your object, give it a copy, for example `pablo.clone()`.

### Overloading

**Overloading** means writing several methods with the same name and different parameter lists in one class. The course's example:

```java
public double computeAverage()
public double computeAverage(double[] marks)
```

Java picks the version whose parameters match the arguments. You already use this: `System.out.println` has one version for `int`, one for `double`, one for `String`, and more.

You **cannot** overload by changing only the return type:

```java
int computeAverage()
double computeAverage()   // error: method computeAverage() is already defined
```

A call like `computeAverage()` would match both, and the return type does not help Java choose, because you can call a method and ignore its result.

<details><summary>Check yourself: a class has <code>f(int a)</code> and <code>f(double a)</code>. Which one does <code>f('a')</code> call?</summary>

`f(int a)`. There is no `f(char)`, and a `char` widens to `int` before `double`, so the `int` version is the closest match.

</details>

### References, == and the garbage collector

Assigning one reference to another copies the address, never the object. Follow this example from the course step by step:

```java
Point start = new Point(4, 3);
Point end = new Point(23, 32);
Point p = end;     // p and end share the second point
p.x = 12;          // so end.x is now 12 as well
start = p;         // start leaves (4, 3) and points to the second point too
System.out.println(start.x + " " + start.y + " " + end.x);   // 12 32 12
```

After the last line, no reference points to the point `(4, 3)` any more. Java's **garbage collector** frees the memory of such objects by itself, at a time it chooses. Setting a reference to `null` removes one arrow, so the object may become collectable.

The course also shows `finalize()`, a method the garbage collector called before destroying an object. Recent Java versions mark it as deprecated and planned for removal, so know what it is for the exam, but do not rely on it in new code.

<details><summary>Check yourself (course example, <code>ExemplesDeCours/ch3/TestMethodeFinalize.java</code>): how many times can the message of <code>finalize()</code> appear?</summary>

```java
Point p1 = new Point(5, 3);
Point p2 = new Point(1, 2);
Point p3 = new Point(4, 4);
p1 = p3;          // nothing points to (5, 3) any more
System.gc();      // ask the garbage collector to run
```

At most once. Only the point `(5, 3)` has lost its last reference, so only that object can be finalized. On Java 21, five runs of the repository file printed the message 3 times out of 5. `System.gc()` is a request, not an order, and the program may end before the collector gets there. The compiler also warns that `finalize()` is "deprecated and marked for removal".

</details>

**Comparing objects.** `==` on two references asks "is this the same object?", not "do they hold the same values?".

```java
Point a = new Point(1, 2);
Point b = new Point(1, 2);
Point c = a;
System.out.println(a == b);   // false: two different objects
System.out.println(a == c);   // true: the same object
```

To compare contents, a class defines `equals`. The lesson on core classes shows how.

### Objects that hold other objects

A field can have a class as its type. Then the object does not contain the other object: it holds a **reference** to it, an arrow. The course calls this **composition** or association: a circle **has a** centre, an invoice **has** lines.

Two facts follow from the arrow:

- A field of a class type starts at `null`. Until you assign it with `new` or with a parameter, any call on it throws a `NullPointerException`.
- If you store an object received as a parameter, the caller still has an arrow to it. A change made through one arrow is seen through the other.

**An array of objects with a counter.** To hold "up to 10 lines", a class keeps an array and an `int` that counts the filled places. TP 4 (exercise 4) builds an invoice this way. A product knows its name, unit price and stock:

```java
public class Produit {
    private String nom;
    private double prixUnitaire;
    private int quantite;

    public Produit(String nom, double prixUnitaire, int quantite) {
        this.nom = nom;
        this.prixUnitaire = prixUnitaire;
        this.quantite = quantite;
    }

    public String getNom() { return nom; }
    public double getPrixUnitaire() { return prixUnitaire; }
    public int getQuantite() { return quantite; }

    public boolean retirerQuantite(int qte) {
        if (qte <= quantite) {
            quantite -= qte;
            return true;
        }
        System.out.println("Stock insuffisant pour " + nom);
        return false;
    }
}
```

An invoice line points to one product and remembers how many were sold. The TP asks that a sale lowers the stock, so the constructor does it:

```java
public class LigneDeFacture {
    private Produit produit;          // the line points to a product
    private int quantiteVendue;

    public LigneDeFacture(Produit produit, int quantiteVendue) {
        this.produit = produit;
        this.quantiteVendue = quantiteVendue;
        produit.retirerQuantite(quantiteVendue);   // update the stock
    }

    public double sousTotal() {
        return produit.getPrixUnitaire() * quantiteVendue;
    }

    public void afficher() {
        System.out.println(produit.getNom() + " " + produit.getPrixUnitaire()
            + " x " + quantiteVendue + " = " + sousTotal());
    }
}
```

The invoice holds an array of lines and a counter:

```java
public class Facture {
    private String codeFacture;
    private LigneDeFacture[] lignes;
    private int nbLigneDeFactures;

    public Facture(String codeFacture, int taille) {
        this.codeFacture = codeFacture;
        lignes = new LigneDeFacture[taille];   // taille empty places, all null
        nbLigneDeFactures = 0;
    }

    public void ajouterLigneDeFacture(LigneDeFacture ldf) {
        if (nbLigneDeFactures < lignes.length) {
            lignes[nbLigneDeFactures] = ldf;
            nbLigneDeFactures++;
        } else {
            System.out.println("Facture pleine");
        }
    }

    public double total() {
        double t = 0;
        for (int i = 0; i < nbLigneDeFactures; i++) {   // not lignes.length
            t += lignes[i].sousTotal();
        }
        return t;
    }

    public void afficher() {
        System.out.println("Facture " + codeFacture);
        for (int i = 0; i < nbLigneDeFactures; i++) {
            lignes[i].afficher();
        }
        System.out.println("Total : " + total());
    }
}
```

A short test:

```java
Produit stylo = new Produit("Stylo", 1.5, 100);
Produit cahier = new Produit("Cahier", 4.0, 20);

Facture f = new Facture("F001", 10);
f.ajouterLigneDeFacture(new LigneDeFacture(stylo, 10));
f.ajouterLigneDeFacture(new LigneDeFacture(cahier, 3));
f.afficher();
System.out.println(stylo.getQuantite());
```

It prints:

```text
Facture F001
Stylo 1.5 x 10 = 15.0
Cahier 4.0 x 3 = 12.0
Total : 27.0
90
```

The last line shows the shared arrow at work. The line changed the stock of `stylo`, and the test sees it through its own variable.

Remember the three rules of the counter:

1. `new LigneDeFacture[taille]` makes the places, not the lines. Each place starts at `null`.
2. To add, write at index `nb`, then add 1 to `nb`. Check `nb < tableau.length` first.
3. To walk through, loop up to `nb`. Looping to `tableau.length` reaches a `null` place and crashes on the first method call.

**Links in both directions.** TP 5 (exercise 2) asks that a reader knows the books they borrowed, and a book knows whether it is available and who borrowed it. Each class then has a field of the other's type, and one method must update both sides:

```java
class Livre {
    private String titre;
    private boolean disponible = true;
    private Lecteur emprunteur;     // null while the book is on the shelf

    public boolean isDisponible() { return disponible; }

    public void preter(Lecteur l) {     // set both fields together
        disponible = false;
        emprunteur = l;
    }
}

class Lecteur {
    private String nom;
    private Livre[] listeLivresEmpruntes = new Livre[5];
    private int nbEmpruntes = 0;

    public boolean emprunter(Livre l) {
        if (!l.isDisponible() || nbEmpruntes == listeLivresEmpruntes.length) {
            return false;
        }
        listeLivresEmpruntes[nbEmpruntes] = l;
        nbEmpruntes++;
        l.preter(this);             // the book now knows its reader
        return true;
    }
}
```

`this` passes the current reader to the book. If you update only one side, the two objects disagree, and a second reader could borrow a book that is already out.

The TP makes `emprunter` return the date the book is due back, and asks for a method `livresEmpruntes()` that returns the borrowed books. The lesson on core classes finishes this exercise with a `Date` class built on `LocalDate`.

### From a UML class diagram to Java

TPs and exams often give the classes as a **UML class diagram**. Each class is a box in three parts: the name, then the fields, then the methods. Translate it line by line.

| UML sign | Java word |
| --- | --- |
| `-` | `private` |
| `+` | `public` |
| `#` | `protected` |
| `~` or no sign | nothing (package access) |

In UML the type comes **after** a colon. In Java it comes **before** the name.

| UML | Java |
| --- | --- |
| `- nom : String` | `private String nom;` |
| `+ Produit(nom : String, prix : double, qte : int)` | `public Produit(String nom, double prix, int qte)` |
| `+ total() : double` | `public double total()` |
| `+ afficher()` | `public void afficher()` (no type means `void`) |
| an underlined member | `static` |
| a name in italics | `abstract` |

The lines between boxes become `extends`, `implements` or fields:

| Line between boxes | Meaning | Java |
| --- | --- | --- |
| solid line, empty triangle at the parent | inheritance, "is a" | `class Carre extends Rectangle` |
| dashed line, empty triangle at the interface | realisation | `class X implements I` |
| plain line or arrow, maybe a diamond | association or composition, "has a" | a field of the other class |

When an association line carries a number at the far end, it says how many objects are held. `1` gives one field, as in `private Produit produit;`. `*` or `0..10` gives an array with a counter, as in `Facture` above.

Then write the class in a fixed order: fields, constructors, getters and setters, then the other methods. Add `toString` or `afficher` if the TP asks for a display.

### Worked example: Point and Circle (TP 3)

**Task.** TP 3 asks for a class `Point` with two real coordinates, getters and setters, a `distance` method and a display method. Then a class `Cercle` with a centre of type `Point` and a radius. It needs two constructors: one with a point and a radius, and one with no parameters for the circle of centre (0, 0) and radius 1. Add `surface()` and `perimetre()`.

**Step 1: the fields.** A point knows `x` and `y`, both `double`, both private.

**Step 2: the constructors.** We want `new Point()` for the origin and `new Point(3, 4)`. Writing the second one removes the default constructor, so we write the first one ourselves.

**Step 3: distance.** The distance between the current point and `p` is √((x − p.x)² + (y − p.y)²). Inside `Point`, you may read `p.x` even though it is private, because private means "private to the class", not to one object.

```java
public class Point {
    private double x;
    private double y;

    public Point() { }                      // the origin: x and y start at 0.0
    public Point(double x, double y) {
        this.x = x;
        this.y = y;
    }

    public double getX() { return x; }
    public double getY() { return y; }
    public void setX(double x) { this.x = x; }
    public void setY(double y) { this.y = y; }

    public double distance(Point p) {
        double dx = x - p.x;
        double dy = y - p.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    public void afficher() {
        System.out.println("(" + x + ", " + y + ")");
    }
}
```

**Step 4: the circle.** A field can be an object. The centre is a `Point`, so the no-parameter constructor must build one with `new`; otherwise `centre` stays `null`.

```java
public class Cercle {
    private Point centre;
    private double rayon;

    public Cercle(Point centre, double rayon) {
        this.centre = centre;
        this.rayon = rayon;
    }
    public Cercle() {
        centre = new Point(0, 0);
        rayon = 1;
    }

    public double surface()   { return Math.PI * rayon * rayon; }
    public double perimetre() { return 2 * Math.PI * rayon; }

    public void afficher() {
        System.out.print("Cercle de centre ");
        centre.afficher();
        System.out.println("rayon " + rayon + ", surface " + surface());
    }
}
```

**Step 5: test it, with an array of objects.**

```java
Point a = new Point(0, 0);
Point b = new Point(3, 4);
System.out.println(a.distance(b));   // 5.0

Cercle c1 = new Cercle();            // centre (0, 0), rayon 1
c1.afficher();                       // ... surface 3.141592653589793

Point[] points = { a, b, new Point(-1, 2) };
for (Point p : points) {
    p.afficher();
}
```

**Check the result.** The 3-4-5 triangle gives a distance of exactly 5.0, and a radius of 1 gives a surface of π.

One detail matters: `new Cercle(b, 2)` stores the reference `b`, not a copy. If you later call `b.setX(10)`, the circle's centre moves too.

### Exam pattern: a class that sells within a limit

The 12-point exercise of the 2025 test, `SalleCinema`, is a class with a capacity, a price and a counter of what was sold. Practice question 5 solves it. Here is the same pattern on a new example, with one more method and a full trace of the test program.

**Task.** Write `Bus` with `numero` (int), `destination` (String), `nbPlaces` (int), `prixBillet` (double) and `nbBilletsVendus` (int). The first four are fixed at creation, and the tickets sold start at 0. Add getters for the destination and the price, and these methods:

- `placesLibres()`: the seats still free.
- `reserver(int n)`: refuses with a message if `n` is more than the free seats. Otherwise it counts the tickets and prints the amount to pay.
- `reserver()`: books one seat.
- `annuler(int n)`: gives back `n` tickets, refused if fewer were sold.
- `recette()`: returns the money taken so far.

Test: bus 7 to Sousse, 45 seats, 2.3 DT a ticket. Book 12, book 1, print the takings, cancel 4, book 40, book 36, then print the takings with 2 decimals.

**Decision 1: fields and types.** Counts are `int`, the price is `double`, the destination is `String`. All `private`.

**Decision 2: the constructor.** "Fixed at creation" means four parameters. "Start at 0" means `nbBilletsVendus = 0` in the constructor.

**Decision 3: free seats are computed, not stored.** A second field would have to be updated in three places, and one day it would be wrong. `nbPlaces - nbBilletsVendus` is always right.

**Decision 4: test first, then change.** Every method that changes the counter checks its limit first. The change goes only in the `else`.

**Decision 5: one rule, written once.** `reserver()` calls `reserver(1)`. The two methods have the same name and different parameters: that is overloading.

**Decision 6: `recette()` returns.** The text says "returns", so it gives back a `double` and prints nothing.

```java
public class Bus {
    private int numero;
    private String destination;
    private int nbPlaces;
    private double prixBillet;
    private int nbBilletsVendus;

    public Bus(int numero, String destination, int nbPlaces, double prixBillet) {
        this.numero = numero;
        this.destination = destination;
        this.nbPlaces = nbPlaces;
        this.prixBillet = prixBillet;
        this.nbBilletsVendus = 0;
    }

    public String getDestination() { return destination; }
    public double getPrixBillet() { return prixBillet; }

    public int placesLibres() {
        return nbPlaces - nbBilletsVendus;
    }

    public void reserver(int n) {
        if (n <= 0 || n > placesLibres()) {
            System.out.println("Reservation refusee : " + placesLibres() + " places libres.");
        } else {
            nbBilletsVendus += n;
            System.out.println("A payer : " + n * prixBillet + " DT");
        }
    }

    public void reserver() {
        reserver(1);
    }

    public void annuler(int n) {
        if (n <= 0 || n > nbBilletsVendus) {
            System.out.println("Annulation refusee.");
        } else {
            nbBilletsVendus -= n;
            System.out.println("Rembourse : " + n * prixBillet + " DT");
        }
    }

    public double recette() {
        return nbBilletsVendus * prixBillet;
    }
}
```

```java
public class TestBus {
    public static void main(String[] args) {
        Bus b = new Bus(7, "Sousse", 45, 2.3);
        b.reserver(12);
        b.reserver();
        System.out.println(b.recette());
        b.annuler(4);
        b.reserver(40);
        b.reserver(36);
        System.out.printf("%.2f%n", b.recette());
    }
}
```

```text
A payer : 27.599999999999998 DT
A payer : 2.3 DT
29.9
Rembourse : 9.2 DT
Reservation refusee : 36 places libres.
A payer : 82.8 DT
103.50
```

**The trace, line by line.**

| Call | Free before | Sold after | Printed |
| --- | --- | --- | --- |
| `reserver(12)` | 45 | 12 | A payer : 27.599999999999998 DT |
| `reserver()` | 33 | 13 | A payer : 2.3 DT |
| `recette()` | 32 | 13 | 29.9 |
| `annuler(4)` | 32 | 9 | Rembourse : 9.2 DT |
| `reserver(40)` | 36 | 9 | refused, 36 free seats |
| `reserver(36)` | 36 | 45 | A payer : 82.8 DT |
| `recette()` | 0 | 45 | 103.50 |

Why 27.599999999999998 and not 27.6? The number 2.3 cannot be stored exactly in binary, so $12 \times 2.3$ carries a tiny error. The code is right. On paper, write 27.6 and say it is a rounding effect. To print a clean amount, use `printf("%.2f", ...)`.

**In one sentence:** a counter class takes its fixed values in the constructor, starts its counter at 0, checks the limit before every change, and computes values like free seats instead of storing them.

### Common mistakes

- **A return type on a constructor.** `public void Point()` is a method, not a constructor. The object keeps its default values.
- **Calling `new X()` after writing only `X(int)`.** Writing one constructor removes the default one.
- **`name = name;` in a constructor.** The parameter hides the field. Write `this.name = name;`.
- **A local variable with the same name as a field.** It hides the field for the rest of the method.
- **Forgetting `new` for an object field.** The field stays `null` and the first call on it throws a `NullPointerException`.
- **Expecting a method to change an `int` you pass.** It changes a copy. Return the new value instead.
- **Comparing two objects with `==`.** That compares addresses. Two equal-looking points are still `!=`.
- **Overloading by return type only.** The compiler refuses: the method is "already defined".
- **Updating the counter before checking the limit.** A refused sale would still be counted. Test first, change in the `else`.
- **Storing the free seats in a second field.** It drifts out of step. Compute it from the capacity and the seats sold.
- **Printing inside a method that must return.** "Returns the revenue" means `return` a `double`.
- **Copying the sale rule into the one-seat method.** Call `reserver(1)`, so the rule lives in one place.

### In one sentence

A class bundles private fields with constructors and methods, `new` builds an object and returns a reference to it, and every argument is copied.

## Learn (beginner)

This version starts from zero. It teaches you to write your own classes, which is the biggest exercise in every Java exam. Each step adds one piece. At the end, you write a whole class and a test program, like in TP 3 and TP 4.

### What you will be able to do

After this lesson you can:

1. write a class with private fields, constructors, getters, setters and methods;
2. say whether `new X()` compiles, by looking at the constructors;
3. explain what `this` means in `this.name = name;`;
4. predict what a method can and cannot change in the caller;
5. write a class that keeps an array of other objects, with a counter, like the TP 4 library;
6. turn a UML class diagram into Java code.

### Step 1: what a class must describe

Before writing code, list two things about the thing you model:

- what it **knows**: its information, called its **state**;
- what it **does**: its actions, called its **behaviour**.

| Thing | What it knows | What it does |
| --- | --- | --- |
| Dog | name, breed, age | bark, fetch the stick |
| Account | number, balance | deposit, withdraw |
| Car | plate, brand, speed | speed up, stop |

In Java, what it knows becomes **fields** (also called attributes). What it does becomes **methods**.

<details><summary>Try it: for a Book in a library, give two things it knows and two things it does.</summary>

It knows its title and its number of available copies. It can be borrowed and be returned. (Other good answers: author, number of pages; display itself.)

</details>

### Step 2: the fields

Start the class with its fields. Each field has a type and a name. Put `private` in front.

```java
public class Livre {
    private String titre;
    private String auteur;
    private int nbPages;
}
```

Line by line:

- `public class Livre {` starts the class. The file is `Livre.java`.
- `private String titre;` is a field holding text. `private` means only the code of `Livre` can touch it.
- `private int nbPages;` is a field holding a whole number.

Why `private`? So that nobody outside can write nonsense, like a book with -50 pages. Other classes must go through the methods of `Livre`. This rule is called **encapsulation**.

Fields get a starting value automatically: `0` for numbers, `0.0` for `double`, `false` for `boolean`, and `null` (meaning "nothing") for objects like `String`.

<details><summary>Try it: a Livre is created and nothing is put in its fields. What are titre and nbPages?</summary>

`titre` is `null`, because `String` is an object type. `nbPages` is `0`, because it is an `int`.

</details>

### Step 3: the constructor, which sets up a new object

A **constructor** is a special block that runs **once**, automatically, when an object is created with `new`. Its job is to put good values in the fields.

```java
public Livre(String t, String a, int n) {
    titre = t;
    auteur = a;
    nbPages = n;
}
```

Two rules make it a constructor:

1. Its name is **exactly** the class name: `Livre`.
2. It has **no return type**. Not even `void`.

Now we can create a book:

```java
Livre l = new Livre("Germinal", "Zola", 592);
```

What happens, in order:

1. `new` reserves memory for a new `Livre` object.
2. It calls the constructor with `t = "Germinal"`, `a = "Zola"`, `n = 592`.
3. The constructor copies them into the fields.
4. `new` gives back an arrow to the object, stored in `l`.

<details><summary>Try it: public void Livre() { nbPages = 1; } is written inside class Livre. Is it a constructor?</summary>

No. The `void` makes it an ordinary method that happens to be named `Livre`. A constructor never has a return type.

</details>

### Step 4: several constructors, and the free one that disappears

A class can have several constructors if their parameters differ. `new` picks the one that matches the values you give, by number and by type.

```java
public Livre() {                                // no parameter
    titre = "Sans titre";
}
public Livre(String t, String a, int n) {       // three parameters
    titre = t;
    auteur = a;
    nbPages = n;
}
```

`new Livre()` uses the first one. `new Livre("Germinal", "Zola", 592)` uses the second.

**The free constructor.** If you write no constructor at all, Java gives you one for free, with no parameters. But as soon as you write **any** constructor, the free one disappears.

```java
class Pt {
    int x;
    Pt(int x) { this.x = x; }
}
Pt p = new Pt();   // refused: Pt only has Pt(int)
```

The compiler says: `constructor Pt in class Pt cannot be applied to given types`. To allow `new Pt()`, write a constructor with no parameters yourself.

<details><summary>Try it: a class has only Point(double x, double y). Does new Point() compile? And new Point(1, 2)?</summary>

`new Point()` does not compile: writing a constructor removed the free one. `new Point(1, 2)` compiles: the `int` values 1 and 2 go up to `double` automatically.

</details>

### Step 5: this, the current object

Programmers like to give parameters the same name as the fields. Then there is a clash:

```java
public Livre(String titre) {
    titre = titre;        // does nothing useful!
}
```

Inside the constructor, the name `titre` now means the **parameter**. So `titre = titre;` copies the parameter into itself. The field stays `null`.

The fix is `this`. The word `this` means "the object being built" or "the object running this method". `this.titre` is the field of that object.

```java
public Livre(String titre) {
    this.titre = titre;   // field = parameter
}
```

| Written | Means |
| --- | --- |
| `this.titre` | the field `titre` of the current object |
| `titre` | the parameter (when a parameter has that name) |

One constructor can also call another, with `this(...)` on its **first line**:

```java
public Livre(String titre) {
    this(titre, "Inconnu", 0);   // calls the three-parameter constructor
}
```

<details><summary>Try it: why does Car(double length) { length = length; } leave the field at 0.0?</summary>

Inside the constructor, `length` means the parameter. The line copies the parameter into itself, and the field is never touched. Write `this.length = length;`.

</details>

### Step 6: getters and setters

The fields are private. So how does another class read the title? With a small public method.

- A **getter** gives the value of a field. Its name is `get` plus the field name.
- A **setter** changes the value. Its name is `set` plus the field name.

```java
public String getTitre() {
    return titre;
}

public void setNbPages(int nbPages) {
    if (nbPages > 0) {
        this.nbPages = nbPages;
    } else {
        System.out.println("Nombre de pages refusé : " + nbPages);
    }
}
```

Line by line:

| Line | Meaning |
| --- | --- |
| `public String getTitre()` | gives back a `String`, takes nothing |
| `return titre;` | sends the value of the field back to the caller |
| `public void setNbPages(int nbPages)` | gives back nothing (`void`), takes the new value |
| `if (nbPages > 0)` | only accept a sensible value |
| `this.nbPages = nbPages;` | store it in the field |

This is the point of encapsulation: the setter can **refuse** a bad value. `l.nbPages = -50;` from another class is refused by the compiler, because the field is private.

<details><summary>Try it: write the getter for a private double field named prix.</summary>

`public double getPrix() { return prix; }`. The return type is the field's type, `double`.

</details>

### Step 7: methods that do the work

A method is a named action. Its first line, the **header**, has four parts:

```java
public double valeurStock() {
    return prixUnitaire * quantite;
}
```

| Part | Here | Meaning |
| --- | --- | --- |
| visibility | `public` | other classes may call it |
| return type | `double` | what it gives back; `void` if nothing |
| name | `valeurStock` | starts with a small letter |
| parameters | `()` | what it needs; empty here |

A method can use the fields of its object directly. Here, `prixUnitaire` and `quantite` are the fields of the product that runs the method.

You call a method on an object with a dot: `p.valeurStock()`. Each object answers with its own fields.

A method with a `void` return type does not use `return value;`. A method with another return type **must** reach a `return` with a value of that type.

<details><summary>Try it: write the header of a method retirerQuantite that takes an int qte and gives back nothing.</summary>

`public void retirerQuantite(int qte)`. Nothing comes back, so the return type is `void`.

</details>

### Step 8: what a method can change in the caller

When you call a method, Java gives it a **copy** of each value you pass. This is called **passing by value**. What the copy means depends on the type.

**Case 1: a primitive (int, double, ...).** The method gets a copy of the number. Changing the copy does not change your variable.

```java
static void doubler(int n) {
    n = n * 2;
}

int x = 5;
doubler(x);
System.out.println(x);   // 5
```

**Case 2: an object or an array.** The method gets a copy of the **arrow**. Both arrows lead to the same object. So the method can change what is inside the object.

```java
static void artiste(String[] sejour) {
    sejour[4] = "Mougins";
}

String[] pablo = {"Malaga", "La Corogne", "Barcelone", "Vallauris", "Cannes"};
artiste(pablo);
System.out.println(pablo[4]);   // Mougins
```

<figure class="fig">
<svg viewBox="0 0 340 317" role="img" aria-label="Two references, one array">
<rect class="f-box" x="6" y="2" width="160" height="65" rx="10"/>
<text class="f-c f-b" x="86" y="28.6">pablo</text>
<text class="f-xs" x="86" y="51.4">your arrow</text>
<rect class="f-box" x="174" y="2" width="160" height="65" rx="10"/>
<text class="f-c f-b" x="254" y="28.6">sejour</text>
<text class="f-xs" x="254" y="51.4">the method's copy</text>
<path class="f-line" d="M86,69 L143.5,109.4"/>
<polygon class="f-head" points="150.0,114.0 137.6,112.6 144.5,102.8"/>
<path class="f-line" d="M254,69 L196.5,109.4"/>
<polygon class="f-head" points="190.0,114.0 195.5,102.8 202.4,112.6"/>
<rect class="f-box" x="70" y="115" width="200" height="170" rx="6"/>
<text class="f-c f-s" x="94" y="136.9">[0]</text>
<text class="f-l" x="130" y="137.6">Malaga</text>
<path class="f-tree" d="M70,149.0 H270"/>
<text class="f-c f-s" x="94" y="170.9">[1]</text>
<text class="f-l" x="130" y="171.6">La Corogne</text>
<path class="f-tree" d="M70,183.0 H270"/>
<text class="f-c f-s" x="94" y="204.9">[2]</text>
<text class="f-l" x="130" y="205.6">Barcelone</text>
<path class="f-tree" d="M70,217.0 H270"/>
<text class="f-c f-s" x="94" y="238.9">[3]</text>
<text class="f-l" x="130" y="239.6">Vallauris</text>
<rect class="f-y" x="118" y="251" width="152" height="34" rx="0"/>
<path class="f-tree" d="M70,251.0 H270"/>
<text class="f-c f-s" x="94" y="272.9">[4]</text>
<text class="f-yt f-l" x="130" y="273.6">Mougins</text>
<path class="f-tree" d="M118,115.0 V285.0"/>
<text class="f-xs" x="170" y="309.6">[4] held "Cannes" before the call</text>
</svg>
</figure>

<p class="caption">Two arrows, one array. A change through one is seen through the other.</p>

But if the method points its copy to a **new** object, with `sejour = new String[5];`, only its copy moves. Your `pablo` still points to the old array.

<details><summary>Try it: a method receives int[] t and does t[0] = 99. Then another receives int n and does n = 99. What does the caller see each time?</summary>

With the array, the caller sees `99` in its first box: both arrows reach the same array. With the `int`, the caller sees no change: the method only changed its own copy.

</details>

### Step 9: two methods with the same name

A class may have several methods with the **same name** if their **parameters differ**. This is called **overloading**.

```java
public double calculerMoyenne()
public double calculerMoyenne(double[] notes)
```

Java picks the one whose parameters match the call. `System.out.println` is overloaded: there is one for `int`, one for `String`, and more.

You **cannot** overload by changing only the return type. `int f()` and `double f()` in the same class are refused, because a call `f()` would not tell Java which one you mean.

<details><summary>Try it: can a class have void f(int a) and void f(int b)?</summary>

No. The parameter names do not count, only their types and number. Both are `f(int)`, so the second is refused.

</details>

### Step 10: arrows, ==, and lost objects

A variable of a class type holds an arrow, not the object. So `=` copies the arrow:

```java
Point a = new Point(1, 2);
Point b = a;          // b points to the same point
Point c = new Point(1, 2);
```

| Test | Result | Why |
| --- | --- | --- |
| `a == b` | `true` | same object |
| `a == c` | `false` | two different objects, even with equal values |

So `==` on objects asks "same object?", not "same values?". Comparing values is done with a method `equals`, in the lesson on core classes.

A variable that points to no object holds `null`. Calling a method on it, like `p.afficher()` with `p == null`, stops the program with a `NullPointerException`.

When no arrow points to an object anymore, Java's **garbage collector** frees its memory by itself, later. You never delete objects in Java.

<details><summary>Try it: Point s = new Point(4, 3); Point e = new Point(23, 32); Point p = e; p.x = 12; s = p; What is e.x? Is the point (4, 3) still reachable?</summary>

`e.x` is 12: `p` and `e` point to the same object. The point (4, 3) is not reachable anymore, because `s` now points elsewhere. The garbage collector can free it.

</details>

### Step 11: an object that holds other objects

A field can be an object. A circle has a centre, and the centre is a `Point`:

```java
public class Cercle {
    private Point centre;
    private double rayon;

    public Cercle() {
        centre = new Point(0, 0);   // build the centre, or it stays null
        rayon = 1;
    }
}
```

The course calls this **composition**: a circle **has a** point. The trap is forgetting `new` for the field: it stays `null`, and the first call on it crashes.

A field can also be an **array of objects**. This is how TP 4 builds a library that holds many books:

```java
public class Bibliotheque {
    private Livre[] livres = new Livre[10];   // 10 empty places
    private int nbLivres = 0;                 // how many are really used
}
```

Two fields work together:

| Field | Meaning |
| --- | --- |
| `livres` | the shelf: 10 places, each starting at `null` |
| `nbLivres` | how many places are filled; it is also the index of the next free place |

| | `livres[0]` | `livres[1]` | `livres[2]` | ... | `nbLivres` |
| --- | --- | --- | --- | --- | --- |
| empty library | null | null | null | ... | 0 |
| after adding 2 books | Germinal | Candide | null | ... | 2 |

To add a book, put it at index `nbLivres`, then add 1 to `nbLivres`. Before that, check the shelf is not full: `nbLivres < livres.length`.

To walk through the books, loop up to `nbLivres`, **not** `livres.length`. The places after `nbLivres` hold `null`.

<details><summary>Try it: with 3 books stored, at which index does the 4th book go, and what is nbLivres after?</summary>

At index 3, which is the old value of `nbLivres`. After adding it, `nbLivres` is 4.

</details>

### Step 12: reading a UML class diagram

Exams and TPs often describe classes with a **UML class diagram**. Each class is a box with three parts:

| Part of the box | Content | Example |
| --- | --- | --- |
| top | the class name | `Point` |
| middle | the fields | `- x : double` |
| bottom | the methods | `+ getX() : double` |

The sign in front gives the visibility:

| Sign | Java word |
| --- | --- |
| `-` | `private` |
| `+` | `public` |
| `#` | `protected` |
| `~` | no word (package access) |

The type comes **after** the colon in UML, and **before** the name in Java. So:

| UML | Java |
| --- | --- |
| `- x : double` | `private double x;` |
| `+ Point(x : double, y : double)` | `public Point(double x, double y)` |
| `+ getX() : double` | `public double getX()` |
| `+ setX(x : double)` | `public void setX(double x)` (nothing after the colon means `void`) |

Lines between boxes:

| Line | Meaning | Java |
| --- | --- | --- |
| solid line ending in an empty triangle | inheritance ("is a") | `extends`, a later lesson |
| dashed line ending in an empty triangle | implements an interface | `implements`, a later lesson |
| plain line, sometimes with a diamond | one class holds another ("has a") | a field of that type |

<details><summary>Try it: translate - rayon : double and + surface() : double to Java.</summary>

`private double rayon;` and `public double surface()`. The minus means private, the plus means public, and the type moves in front of the name.

</details>

### Exam recipe: write a class from a description

Follow these steps in order, and you will not forget a part:

1. **Header.** `public class Name {`. The file is `Name.java`.
2. **Fields.** One `private` line per piece of information. Choose the type: whole number `int`, decimal `double`, text `String`, yes/no `boolean`, another object its class name, many objects an array.
3. **Constructor(s).** As described. "Fixed at creation" means a constructor parameter. "Starts at zero" means set it to 0 in the constructor. Use `this.x = x;`.
4. **Getters and setters.** Only those asked for. Getter: same type as the field, `return`. Setter: `void`, one parameter.
5. **Each method.** Copy its header from the text. Ask: what does it give back? What does it need? Then write the body.
6. **Test class.** `public class TestName` with `main`. Create the objects with `new`, then call the methods in the order of the text.

### Exam recipe: does new X(...) compile?

1. List the constructors written in class `X`.
2. If there is none, only `new X()` works (the free one).
3. If there is at least one, the free one is gone. `new X(...)` must match one written constructor, by number of values and by types.

### Exam-style exercise, solved slowly

**Task (TP 4, exercise 3).** Write a class `Livre` with a title, an author, a number of pages and a number of available copies. Add `emprunter()`, which removes one copy or shows an error if none is left; `retourner()`, which adds one copy; and `afficher()`. Then write a class `Bibliotheque` holding an array of 10 books and a counter `nbLivres`, with `ajouterUnLivre(Livre l)` (only if the array is not full), `afficherTous()` and `chercherParTitre(String t)`, which gives back the book or `null`.

**Decision 1: the fields of Livre.** Title and author are text: `String`. Pages and copies are whole numbers: `int`. All `private`.

**Decision 2: the constructor of Livre.** The text says nothing special, so take one value for each field.

**Decision 3: emprunter.** "If the book is not available, show an error." So test `nbExemplairesDisponibles > 0` first.

```java
public class Livre {
    private String titre;
    private String auteur;
    private int nbPages;
    private int nbExemplairesDisponibles;

    public Livre(String titre, String auteur, int nbPages, int nbExemplaires) {
        this.titre = titre;
        this.auteur = auteur;
        this.nbPages = nbPages;
        this.nbExemplairesDisponibles = nbExemplaires;
    }

    public String getTitre() {
        return titre;
    }

    public void emprunter() {
        if (nbExemplairesDisponibles > 0) {
            nbExemplairesDisponibles--;
        } else {
            System.out.println("Erreur : " + titre + " n'est pas disponible");
        }
    }

    public void retourner() {
        nbExemplairesDisponibles++;
    }

    public void afficher() {
        System.out.println(titre + ", " + auteur + ", " + nbPages
            + " pages, " + nbExemplairesDisponibles + " disponible(s)");
    }
}
```

**Decision 4: the fields of Bibliotheque.** An array of `Livre` with 10 places, and the counter `nbLivres` starting at 0.

**Decision 5: ajouterUnLivre.** Check the array is not full (`nbLivres < livres.length`). Then put the book at index `nbLivres` and add 1.

**Decision 6: chercherParTitre.** Walk through the stored books only (up to `nbLivres`). Compare titles with `equals`, because `==` compares arrows, not text. If nothing matches, give back `null`.

```java
public class Bibliotheque {
    private Livre[] livres = new Livre[10];
    private int nbLivres = 0;

    public void ajouterUnLivre(Livre l) {
        if (nbLivres < livres.length) {
            livres[nbLivres] = l;
            nbLivres++;
        } else {
            System.out.println("La bibliothèque est pleine");
        }
    }

    public void afficherTous() {
        for (int i = 0; i < nbLivres; i++) {
            livres[i].afficher();
        }
    }

    public Livre chercherParTitre(String t) {
        for (int i = 0; i < nbLivres; i++) {
            if (livres[i].getTitre().equals(t)) {
                return livres[i];
            }
        }
        return null;
    }
}
```

**Decision 7: the test program.**

```java
public class TestBibliotheque {
    public static void main(String[] args) {
        Bibliotheque b = new Bibliotheque();
        b.ajouterUnLivre(new Livre("Germinal", "Zola", 592, 1));
        b.ajouterUnLivre(new Livre("Candide", "Voltaire", 160, 2));

        Livre g = b.chercherParTitre("Germinal");
        g.emprunter();
        g.emprunter();
        g.retourner();
        b.afficherTous();
        System.out.println(b.chercherParTitre("Nana"));
    }
}
```

**Check the result.** The screen shows:

```text
Erreur : Germinal n'est pas disponible
Germinal, Zola, 592 pages, 1 disponible(s)
Candide, Voltaire, 160 pages, 2 disponible(s)
null
```

The first `emprunter()` takes the only copy (1 becomes 0). The second finds 0 and shows the error. `retourner()` brings it back to 1. "Nana" is not in the library, so the search gives `null`.

### Exam recipe: trace a test program by hand

Exams often end with "write the main program" and expect you to know what it prints.

1. **Draw a table.** One row per call. Columns: the counter before, the counter after, what is printed.
2. **Start from the constructor.** The counter begins at its first value, often 0.
3. **For each sale,** compute what is free, compare with the request, and change the counter only if the request fits.
4. **A refused call** prints its message and changes nothing.
5. **Money is count × price.** With a price like 2.3 or 5.9, Java may print a long decimal such as 27.599999999999998. On paper, write 27.6 and say why.

<details><summary>Try it: a Bus with 10 seats at 2 DT. reserver(4); reserver(7); annuler(2); reserver(7); What is printed, and what does recette() return?</summary>

- `reserver(4)`: 10 free, accepted, "A payer : 8.0 DT". Sold: 4.
- `reserver(7)`: 6 free, refused, "Reservation refusee : 6 places libres." Sold: still 4.
- `annuler(2)`: "Rembourse : 4.0 DT". Sold: 2.
- `reserver(7)`: 8 free, accepted, "A payer : 14.0 DT". Sold: 9.

`recette()` returns $9 \times 2 = 18.0$.

</details>

### Remember this

- Fields are `private`. Methods that others use are `public`.
- A constructor has the class name and **no return type**. `new` calls it once.
- Writing any constructor removes the free one with no parameters.
- `this.x = x;` puts the parameter `x` into the field `x`.
- A method gets copies: a primitive cannot be changed for the caller, but an object's content can.
- An array of objects plus a counter: add at index `counter`, loop up to `counter`.
- UML: `-` private, `+` public, type after the colon.
- "Fixed at creation" means a constructor parameter. "Starts at zero" means set it to 0 in the constructor.
- Check the limit first, then change the counter.
- A value you can compute, like free seats or revenue, is a method, not a field.

## Key points

- A class has fields, constructors, accessors/modifiers and methods.
- A constructor has the class name and no return type.
- Writing any constructor removes the default one.
- Arguments are passed by value. For objects the reference is copied.
- Overloading: same name, different parameters. The return type alone is not enough.
- The garbage collector frees objects with no reference.
- A variable of a class type holds a reference; `b = a` shares the object, it does not copy it.
- Fields get `0`, `0.0`, `false` or `null` automatically; local variables must be assigned first.
- `this.x = x` sets the field when a parameter has the same name.
- `this(...)` on the first line of a constructor calls another constructor.
- `==` on objects tests "same object", not "same values".

## Cards

Q: What is a constructor?
A: A special method with the class name and no return type, called by `new` to initialise the object.

Q: When does Java provide a default constructor?
A: Only when the class declares no constructor at all.

Q: How does Java pass parameters?
A: Always by value. For objects, the reference is copied.

Q: Can a method change an object passed as argument?
A: Yes, its content. It cannot change the caller's reference.

Q: What is overloading?
A: Several methods with the same name and different parameter lists.

Q: Why is overloading by return type only forbidden?
A: Two methods would have the same signature, so Java cannot choose one.

Q: What does the garbage collector do?
A: It destroys objects that no reference points to.

Q: Instance variable versus local variable?
A: An instance variable lives in the object. A local variable lives only during one method call.

Q: What are the four kinds of members of a Java class?
A: Fields, constructors, accessors and modifiers (getters and setters), and methods.

Q: What three things does `new` do?
A: It reserves memory, gives the fields their starting values, and calls the matching constructor. Then it returns the reference.

Q: What starting value does a field of type `int`, `boolean` or `String` get?
A: `0`, `false` and `null`. A local variable gets none and must be assigned before use.

Q: What does `this.name = name;` do in a constructor?
A: It copies the parameter `name` into the field `name`. Without `this`, the parameter is copied into itself.

Q: How does one constructor call another?
A: With `this(...)` as its first instruction.

Q: What does `p1 == p2` test for two objects?
A: Whether they are the same object in memory, not whether their fields are equal.

Q: Why write a setter instead of a public field?
A: The setter can check the new value and refuse a bad one, and the field stays private.

Q: A method must refuse a sale larger than the free seats. In which order do you write it?
A: First test `n > placesLibres()` and print the refusal. Only in the `else`, add `n` to the counter and print the amount.

Q: Why write `placesLibres()` as a method instead of a field?
A: It is computed from the capacity and the seats sold, so it can never be out of date.

Q: Java prints `27.599999999999998` for `12 * 2.3`. Is the code wrong?
A: No. 2.3 cannot be stored exactly in binary. `System.out.printf("%.2f", x)` prints 27.60.

Q: How do you write `vendreUnePlace()` without copying the sale rule?
A: Call the other method: `vendreDesPlaces(1);`.

Q: After `System.gc()`, is `finalize()` sure to run?
A: No. `System.gc()` only asks the garbage collector to run, and `finalize()` is deprecated.

## Quiz

### A class declares only `Point(int x, int y)`. Is `new Point()` allowed?
- [ ] Yes, the default constructor exists
- [x] No
- [ ] Yes, with zeros
> Writing one constructor removes the default one.

### A method receives an `int[] t` and does `t[0] = 99;`. What does the caller see?
- [ ] No change
- [x] `t[0]` is 99
- [ ] A compile error
> The reference is copied, but both copies lead to the same array.

### A method receives an `int n` and does `n = 99;`. What does the caller see?
- [x] No change
- [ ] `n` is 99
- [ ] A compile error
> A primitive is copied. Only the copy changes.

### Which pair can be overloads in one class?
- [ ] `int f(int a)` and `double f(int a)`
- [x] `int f(int a)` and `int f(int a, int b)`
- [ ] `void f()` and `int f()`
> The parameter lists must differ.

### What does this print? `Point s = new Point(4, 3); Point e = new Point(23, 32); Point p = e; p.x = 12; s = p; System.out.println(s.x + " " + e.x);`
- [ ] `4 23`
- [ ] `4 12`
- [x] `12 12`
- [ ] `12 23`
> `p`, `e` and finally `s` all point to the second point, whose `x` became 12.

### A method does `t = new int[] {0, 0};` on its parameter `int[] t`. What does the caller's array hold afterwards?
- [x] Its old values
- [ ] `{0, 0}`
- [ ] `null`
> Only the method's copy of the reference moved to the new array.

### Inside class `Car`, what is `public void Car() { speed = 10; }`?
- [ ] A constructor
- [x] An ordinary method named `Car`
- [ ] A compile error
> A constructor has no return type. With `void`, it is a method, and `new Car()` does not run it.

### A bus has 12 seats at 1.5 DT. After `reserver(5); reserver(8); reserver(); annuler(3); reserver(8);` what does `recette()` return?
- [x] 16.5
- [ ] 24.0
- [ ] 12.0
> `reserver(8)` is refused (7 free). Then 6 are sold, `annuler(3)` leaves 3, and the last `reserver(8)` fits (9 free). That makes 11 tickets: $11 \times 1.5 = 16.5$.

## Practice

1. Write a class `Student` with a private `name`, a constructor, and a getter.
   <details><summary>Solution</summary>

   ```java
   public class Student {
       private String name;
       public Student(String name) { this.name = name; }
       public String getName() { return name; }
   }
   ```

   </details>

2. Why does `Person p; p.setAge(3);` fail?
   <details><summary>Solution</summary>

   `p` is declared but no object was created with `new`. It holds no reference, so the call fails with a `NullPointerException` (the compiler also refuses an uninitialised local variable).

   </details>

3. TP 3: write a class `Score` with a player's name and score. Give it a constructor with a name and a score, a second constructor with only a name that starts the score at 0, a method `ajouterPoints(int nbPoints)` and a method `afficher()`.
   <details><summary>Solution</summary>

   ```java
   public class Score {
       private String nom;
       private int score;

       public Score(String nom, int score) {
           this.nom = nom;
           this.score = score;
       }
       public Score(String nom) {
           this(nom, 0);
       }

       public void ajouterPoints(int nbPoints) {
           score += nbPoints;
       }
       public void afficher() {
           System.out.println(nom + " : " + score);
       }
   }
   ```

   `Score s = new Score("Lina"); s.ajouterPoints(15); s.ajouterPoints(5); s.afficher();` prints `Lina : 20`.

   </details>

4. Find the bug: the program prints `0.0` instead of `4.5`.

   ```java
   class Box {
       double width;
       Box(double width) { width = width; }
   }
   // new Box(4.5).width
   ```

   <details><summary>Solution</summary>

   Inside the constructor, `width` means the parameter, so `width = width;` copies the parameter into itself. The field keeps its default `0.0`. Write `this.width = width;`.

   </details>

5. Exam style (2025 test, exercise 2, shortened): write the class `SalleCinema` with `id`, `titreFilm`, `maxPlaces`, `prixTicket` and `nbrPlacesVendues`. The constructor sets the first four, and the number of seats sold starts at 0. Add `nbPlacesDisponibles()`, `vendreDesPlaces(int nbre)` which refuses a sale larger than the free seats, and `chiffreAffaires()`.
   <details><summary>Solution</summary>

   ```java
   public class SalleCinema {
       private int id;
       private String titreFilm;
       private int maxPlaces;
       private double prixTicket;
       private int nbrPlacesVendues;

       public SalleCinema(int id, String titreFilm, int maxPlaces, double prixTicket) {
           this.id = id;
           this.titreFilm = titreFilm;
           this.maxPlaces = maxPlaces;
           this.prixTicket = prixTicket;
           this.nbrPlacesVendues = 0;
       }

       public int nbPlacesDisponibles() {
           return maxPlaces - nbrPlacesVendues;
       }

       public void vendreDesPlaces(int nbre) {
           if (nbre > nbPlacesDisponibles()) {
               System.out.println("Vente impossible");
           } else {
               nbrPlacesVendues += nbre;
               System.out.println("Montant à payer : " + nbre * prixTicket);
           }
       }

       public void vendreUnePlace() {
           vendreDesPlaces(1);
       }

       public double chiffreAffaires() {
           return nbrPlacesVendues * prixTicket;
       }
   }
   ```

   The one-seat sale reuses the many-seat sale, so the rule is written once. The full exam with its test program is in the past exams.

   </details>

6. TP 3, exercise 3: write a class `Etudiant` with `matricule`, `nom`, `prenom` and `moyenne` (a `double`). Give it a constructor for all four fields, getters and setters, `afficher()`, and `admis()`, which returns `true` when the average is 10 or more. Then write `TestEtudiant`, which stores students in an array, displays them and says for each whether they passed.
   <details><summary>Solution</summary>

   ```java
   public class Etudiant {
       private String matricule;
       private String nom;
       private String prenom;
       private double moyenne;

       public Etudiant(String matricule, String nom, String prenom, double moyenne) {
           this.matricule = matricule;
           this.nom = nom;
           this.prenom = prenom;
           this.moyenne = moyenne;
       }

       public String getMatricule() { return matricule; }
       public void setMatricule(String matricule) { this.matricule = matricule; }
       public String getNom() { return nom; }
       public void setNom(String nom) { this.nom = nom; }
       public String getPrenom() { return prenom; }
       public void setPrenom(String prenom) { this.prenom = prenom; }
       public double getMoyenne() { return moyenne; }
       public void setMoyenne(double moyenne) { this.moyenne = moyenne; }

       public boolean admis() {
           return moyenne >= 10;
       }

       public void afficher() {
           System.out.println(matricule + " " + nom + " " + prenom + " " + moyenne);
       }
   }
   ```

   ```java
   public class TestEtudiant {
       public static void main(String[] args) {
           Etudiant[] classe = {
               new Etudiant("E01", "Ben Ali", "Sami", 12.5),
               new Etudiant("E02", "Trabelsi", "Ines", 9.75)
           };
           for (int i = 0; i < classe.length; i++) {
               classe[i].afficher();
               if (classe[i].admis()) {
                   System.out.println("Admis");
               } else {
                   System.out.println("Non admis");
               }
           }
       }
   }
   ```

   It prints each student, then `Admis` for 12.5 and `Non admis` for 9.75. `admis()` returns the comparison directly: `moyenne >= 10` is already a `boolean`, so no `if` is needed.

   </details>

7. TP 3, exercise 7, given here as a UML box. Write the class and a test that stores two accounts in an array, makes a deposit and two withdrawals, then displays the accounts.

   ```text
   CompteBancaire
   - numero : String
   - proprietaire : String
   - solde : double
   + CompteBancaire(numero : String, proprietaire : String, solde : double)
   + deposer(montant : double)
   + retirer(montant : double) : boolean
   + afficher()
   ```

   <details><summary>Solution</summary>

   ```java
   public class CompteBancaire {
       private String numero;
       private String proprietaire;
       private double solde;

       public CompteBancaire(String numero, String proprietaire, double solde) {
           this.numero = numero;
           this.proprietaire = proprietaire;
           this.solde = solde;
       }

       public void deposer(double montant) {
           solde += montant;
       }

       public boolean retirer(double montant) {
           if (montant <= solde) {
               solde -= montant;
               return true;
           }
           System.out.println("Solde insuffisant");
           return false;
       }

       public void afficher() {
           System.out.println(numero + " " + proprietaire + " " + solde);
       }
   }
   ```

   ```java
   public class TestCompteBancaire {
       public static void main(String[] args) {
           CompteBancaire[] comptes = {
               new CompteBancaire("C1", "Sami", 100),
               new CompteBancaire("C2", "Ines", 50)
           };
           comptes[0].deposer(20);
           comptes[1].retirer(80);
           comptes[1].retirer(30);
           for (int i = 0; i < comptes.length; i++) {
               comptes[i].afficher();
           }
       }
   }
   ```

   It prints `Solde insuffisant` once, then `C1 Sami 120.0` and `C2 Ines 20.0`. The withdrawal of 80 from 50 is refused, and the withdrawal of 30 goes through. `deposer` has no type after the colon in UML, so it is `void`.

   </details>

8. TP 4, exercise 2: write a class `Rectangle` whose fields are `sommet`, a `Point` for the top-left corner, and two `double`s, `longueur` and `largeur`. Add two constructors, `surface()`, `perimetre()`, `afficher()` and `appartient(Point p)`, which says whether `p` lies inside the rectangle. Use the `Point` class from TP 3 with getters `getX()` and `getY()`.
   <details><summary>Solution</summary>

   ```java
   public class Rectangle {
       private Point sommet;        // top-left corner
       private double longueur;     // along x
       private double largeur;      // along y

       public Rectangle(Point sommet, double longueur, double largeur) {
           this.sommet = sommet;
           this.longueur = longueur;
           this.largeur = largeur;
       }

       public Rectangle() {
           this(new Point(0, 0), 1, 1);
       }

       public double surface() {
           return longueur * largeur;
       }

       public double perimetre() {
           return 2 * (longueur + largeur);
       }

       public boolean appartient(Point p) {
           double x0 = sommet.getX();
           double y0 = sommet.getY();
           return p.getX() >= x0 && p.getX() <= x0 + longueur
               && p.getY() >= y0 && p.getY() <= y0 + largeur;
       }

       public void afficher() {
           System.out.println("Sommet (" + sommet.getX() + ", " + sommet.getY() + "), "
               + longueur + " x " + largeur + ", surface " + surface()
               + ", perimetre " + perimetre());
       }
   }
   ```

   The TP does not say which way the axes go. This solution assumes `longueur` runs along x, `largeur` along y, and y grows downwards, as on a screen, since the corner is the top-left one. State your assumption in an exam answer.

   With `new Rectangle(new Point(1, 2), 4, 3)`, x goes from 1 to 5 and y from 2 to 5. So `appartient(new Point(3, 4))` is `true` and `appartient(new Point(6, 4))` is `false`. The second constructor calls the first with `this(...)`, so the fields are set in one place.

   </details>
