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

```mermaid
flowchart LR
  a["a (reference)"] --> obj["BankAccount object<br/>name = Sami<br/>balance = 150"]
```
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

```mermaid
flowchart LR
  pablo["pablo (caller)"] --> arr["the array<br/>... [4] = Mougins"]
  sejour["sejour (copy inside the method)"] --> arr
```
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

**Comparing objects.** `==` on two references asks "is this the same object?", not "do they hold the same values?".

```java
Point a = new Point(1, 2);
Point b = new Point(1, 2);
Point c = a;
System.out.println(a == b);   // false: two different objects
System.out.println(a == c);   // true: the same object
```

To compare contents, a class defines `equals`. The lesson on core classes shows how.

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

### Common mistakes

- **A return type on a constructor.** `public void Point()` is a method, not a constructor. The object keeps its default values.
- **Calling `new X()` after writing only `X(int)`.** Writing one constructor removes the default one.
- **`name = name;` in a constructor.** The parameter hides the field. Write `this.name = name;`.
- **A local variable with the same name as a field.** It hides the field for the rest of the method.
- **Forgetting `new` for an object field.** The field stays `null` and the first call on it throws a `NullPointerException`.
- **Expecting a method to change an `int` you pass.** It changes a copy. Return the new value instead.
- **Comparing two objects with `==`.** That compares addresses. Two equal-looking points are still `!=`.
- **Overloading by return type only.** The compiler refuses: the method is "already defined".

### In one sentence

A class bundles private fields with constructors and methods, `new` builds an object and returns a reference to it, and every argument is copied.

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
