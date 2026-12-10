---
id: java-2026-principale
subject: java
type: past-exam
kind: exam
year: 2026
session: principale (January)
duration_min: 90
lang: fr
source: ISIMM L2 Info, exam of 07/01/2026, A. Elkamel (the scan has only 4 of 8 pages, so only the first questions are here; solutions written for this app)
---

## Terms

classe abstraite :: abstract class
instanciée :: instantiated
champ commun à toutes les instances :: field shared by all instances
constructeur :: constructor
hériter :: to inherit (extend)
redéfinie :: overridden
Insérer l'instruction proposée ici :: insert the proposed statement here
Erreur (Compilation) :: compile-time error
Erreur (Exécution) :: runtime error
Affiche :: prints
réponse(s) correcte(s) :: correct answer(s)
programme principal :: main program
formes géométriques :: geometric shapes
périmètre :: perimeter
surface :: area
centre :: centre
rayon :: radius
modélisation :: model (UML diagram)

### Exercice 1 : Questions à choix (7 points)
topics: [inheritance-polymorphism, access-static-this, classes-and-objects]

**1.** Indiquer si l'affirmation est correcte ou non (2 points) :

1. Une classe abstraite peut être instanciée.
2. Un champ `static` indique que le champ est commun à toutes les instances de la classe.
3. On peut définir un ou plusieurs constructeurs dans une classe abstraite.
4. Une interface peut hériter une ou plusieurs autres interfaces.

**2.** Considérer les deux classes `Animal` et `Chien` où la méthode `manger()` a été redéfinie. Indiquer la ou les réponses correctes si l'instruction proposée est insérée à l'emplacement précisé (1 point).

```java
class Animal {
    public void manger() {
        System.out.println("L'animal mange");
    }
}

class Chien extends Animal {
    public void manger() {
        System.out.println("Le chien mange");
    }
}

class Test {
    public static void main(String[] args) {
        Animal a = new Chien();
        Chien c = new Chien();
        /* Insérer l'instruction proposée ici */
    }
}
```

Instructions proposées : `a.manger();` et `d.manger();`. Pour chacune : erreur de compilation, affiche « L'animal mange », ou affiche « Le chien mange » ?

**3.** Considérer les classes suivantes et indiquer la ou les réponses correctes (1 point).

```java
class Parent {
    public Parent() {
        System.out.print("A");
    }
}

class Enfant extends Parent {
    public Enfant(int x) {
        System.out.print("B");
    }
    public Enfant() {
        this(123);
        System.out.print("C");
    }
}

class Test {
    public static void main(String[] args) {
        new Enfant();
    }
}
```

Réponses possibles : erreur de compilation ou d'exécution ; affiche ACB ; affiche ABC ; affiche BC ; affiche AC.

**4.** Considérer les classes suivantes (1 point) :

```java
class X { void do1() { } }
class Y extends X { void do2() { } }

class Test {
    public static void main(String[] args) {
        X x = new Y();
        /* Insérer l'instruction proposée ici */
    }
}
```

Instructions proposées : `x.do2();` et `((Y) x).do2();`. Pour chacune : erreur de compilation, erreur d'exécution, ou OK ?

**5.** Considérer les classes suivantes (2 points) :

```java
class A { void m() { } }
class B extends A { void m() { } }
class C { void m() { } }

class Main {
    public static void main(String[] args) {
        A a = new A();
        B b = new B();
        C c = new C();
        /* Insérer l'instruction proposée ici */
    }
}
```

Instructions proposées : `A x = a;`, `A x = b;`, `B x = a;`, `B x = b;`, `A x = c;`, `A x = (A) b;`, `B x = (B) a;`, `C x = (C) b;`. Pour chacune : erreur de compilation, erreur d'exécution, ou OK ?

<details><summary>Solution</summary>

**1.**

1. **False.** An abstract class cannot be instantiated. Only its concrete subclasses can.
2. **True.** A `static` field has a single copy shared by all objects.
3. **True.** An abstract class can have constructors. They are called by the constructors of its subclasses with `super(...)`.
4. **True.** An interface can extend several interfaces (`interface C extends A, B`).

**2.**

- `a.manger();` prints **Le chien mange**. The variable has type `Animal`, but the real object is a `Chien`. Overriding is resolved at run time (dynamic binding).
- `d.manger();` is a **compile error** as written, because no variable `d` is declared. If the exam meant `c.manger();`, it would also print "Le chien mange".

**3.** The program prints **ABC**.

`new Enfant()` calls `Enfant()`. Its first line is `this(123)`, which calls `Enfant(int)`. That constructor has no explicit `super(...)`, so Java first calls `Parent()`, which prints A. Then `Enfant(int)` prints B. Then control returns to `Enfant()`, which prints C.

**4.**

- `x.do2();` is a **compile error**. The variable has type `X`, and the compiler only knows the methods of `X`.
- `((Y) x).do2();` is **OK**. The object really is a `Y`, so the cast succeeds.

**5.** Here `A` and `B` are related ($B$ is a subclass of $A$), and `C` is unrelated.

| Instruction | Result | Why |
| --- | --- | --- |
| `A x = a;` | OK | same type |
| `A x = b;` | OK | a `B` is an `A` (upcast, automatic) |
| `B x = a;` | Compile error | an `A` is not necessarily a `B`; a cast is needed |
| `B x = b;` | OK | same type |
| `A x = c;` | Compile error | `C` has no relation to `A` |
| `A x = (A) b;` | OK | upcast with an explicit cast |
| `B x = (B) a;` | Runtime error | the compiler accepts the cast, but the object is a real `A`, so `ClassCastException` |
| `C x = (C) b;` | Compile error | `B` and `C` are unrelated classes, so the cast is impossible |

</details>

### Exercice 2 : Formes géométriques (13 points, début)
topics: [inheritance-polymorphism, classes-and-objects, access-static-this]

On veut créer une application en Java pour manipuler des formes géométriques tout en respectant les principes de la programmation orientée objet. On commence par fournir l'interface suivante :

```java
interface FormeGeometrique {
    double perimetre();
    double surface();
}
```

La classe `Point` est implémentée conformément à la modélisation suivante : attributs privés `x` et `y` de type `double` ; constructeurs `Point()` et `Point(x, y)` ; méthodes `getX()`, `getY()`, `setX(x)`, `setY(y)` et `toString()`.

**Q1.** Écrire la classe `Cercle` qui possède un centre de type `Point` et un rayon de type `double`.

*(The rest of this exercise is on pages that are missing from the scan.)*

<details><summary>Solution</summary>

`Cercle` must implement the interface, so it must give a body to both methods. The centre is a `Point` object (composition: a circle **has a** centre).

```java
public class Cercle implements FormeGeometrique {
    private Point centre;
    private double rayon;

    public Cercle() {
        this.centre = new Point();
        this.rayon = 1;
    }

    public Cercle(Point centre, double rayon) {
        this.centre = centre;
        this.rayon = rayon;
    }

    public Point getCentre() { return centre; }
    public void setCentre(Point centre) { this.centre = centre; }
    public double getRayon() { return rayon; }
    public void setRayon(double rayon) { this.rayon = rayon; }

    @Override
    public double perimetre() { return 2 * Math.PI * rayon; }

    @Override
    public double surface() { return Math.PI * rayon * rayon; }

    @Override
    public String toString() {
        return "Cercle de centre " + centre + " et de rayon " + rayon;
    }
}
```

Points to remember:

- `implements FormeGeometrique` forces both methods to be written, with `public` visibility (interface methods are public).
- `Math.PI` comes from `java.lang`, so no import is needed.
- `toString()` uses the `toString()` of `Point` through string concatenation.

</details>
