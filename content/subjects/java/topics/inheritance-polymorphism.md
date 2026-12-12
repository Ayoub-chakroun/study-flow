---
id: inheritance-polymorphism
title: Inheritance, polymorphism and interfaces
lang: en
minutes: 35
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

### Reuse by composition and by extension

- **Composition**: a class has an attribute that is another class. A `Person` has a `Date` of birth. This is a "has a" relation.
- **Inheritance**: a class extends another one. A `Student` is a `Person`. This is an "is a" relation.

### Inheritance

```java
class Person {
    protected String name;
    Person(String name) { this.name = name; }
    void display() { System.out.println(name); }
}
class Student extends Person {
    private int level;
    Student(String name, int level) {
        super(name);          // first line
        this.level = level;
    }
    @Override
    void display() { super.display(); System.out.println(level); }
}
```

- `extends` gives all the fields and methods of the superclass.
- Java has **single** inheritance: one parent only.
- Every class inherits from `Object` by default.
- A subclass cannot remove a member. It can add members and **override** methods.
- `super(...)` calls the parent constructor and must come first. `super.m()` calls the parent's version of `m`.
- `final` on a method forbids overriding. `final` on a class forbids inheriting.

### Overriding versus overloading

- **Overriding**: same signature in a subclass, new behaviour.
- **Overloading**: same name, different parameters.

### Polymorphism

A reference of type `Person` may hold a `Student`. The method that runs is chosen by the **real type of the object** at run time (dynamic binding).

```java
Person p = new Student("Sami", 2);
p.display();   // runs Student.display
```

### Abstract classes

An `abstract` class cannot be instantiated. It may contain abstract methods, which have no body. Subclasses must implement them.

```java
abstract class Shape { abstract double area(); }
class Circle extends Shape {
    double r;
    double area() { return Math.PI * r * r; }
}
```

### Interfaces

An interface lists methods without code. A class **implements** it and may implement several.

```java
interface Drawable { void draw(); }
class Circle2 implements Drawable { public void draw() { ... } }
```

Interface methods are public. This is how Java gets something like multiple inheritance.

### More rules from chapter 4

**Constructors.** A subclass constructor calls the parent's no-argument constructor by default. To call another one, write `super(...)` as the **first** statement. If the subclass has no constructor at all, its default constructor calls the parent's no-argument one.

```java
class A { public A(int n) { } }   // only A(int)
class B extends A { }              // compile error
```

`B`'s default constructor looks for `A()`, which does not exist. If `A` had no constructor at all, there would be no problem: Java would give it a default one.

**`final`.** A `final` method cannot be overridden. A `final` class cannot have subclasses, so it cannot also be `abstract`. An `abstract` method, on the other hand, **must** be overridden by any concrete subclass.

**`super` and hidden fields.** A subclass can declare a field with the same name as a parent field; the parent's one is hidden. `super.x` reaches the parent's field and `super.m()` the parent's method. `super.super.x` is a syntax error. Casting `((A)this).x` reaches a hidden field higher up, but `((B)this).m()` still runs the object's own `m()`: fields follow the declared type, methods follow the real type.

**Access when overriding.** An override keeps the same signature and cannot reduce the access level: a `public` method cannot become `private`. Private parent fields stay private; use public getters, or `protected` to open them to subclasses.

**`instanceof` and casting.** `instanceof` tells if an object is an instance of a class, including its parents. With `final class Circle extends Ellipse`:

```java
Ellipse e = new Ellipse(2.0, 4.0);
Circle c = new Circle(2.0);
e instanceof Circle;   // false
c instanceof Ellipse;  // true: a circle is an ellipse
e = c;                 // OK: upcast
e instanceof Circle;   // now true: the real object is a Circle
e.getRadius();         // compile error: Ellipse has no getRadius()
c = e;                 // compile error: needs a cast, c = (Circle) e;
```

**Multiple interfaces.** Java forbids extending two classes: which code would run if both had a method with the same name? Instead, a class extends **one** class and implements **several** interfaces, and an interface can extend several interfaces. Since interfaces only declare methods (their fields are constants, `final`), there is no conflict of definitions. Since Java 8, interfaces may also contain default and static methods.

```java
interface Personne { }
interface Chercheur extends Personne { }
class Enseignant implements Personne { }
class EnseignantChercheur extends Enseignant implements Chercheur { }
```

### Common mistakes

- Forgetting `super(...)` when the parent has no default constructor.
- Believing the declared type decides which override runs. The real type does.

## Learn (beginner)

### Is-a and has-a

Ask one question to choose. "Is a student a person?" Yes, so use inheritance. "Does a person have a birth date?" Yes, so use an attribute. A person is not a date.

### Family traits

A child inherits the family traits. A `Student` gets `name` and `display()` from `Person` for free. The student adds what is new, like a `level`.

The child may also change a trait. That is **overriding**. The student's `display` prints the level too, and it can still call the parent's version with `super.display()`.

### The constructor chain

Parents come first. Before a student is built, the person part must be built. So the first line of the student constructor calls `super(name)`.

### Polymorphism: one button, many results

Imagine a remote with one button, "draw". Point it at a circle and it draws a circle. Point it at a square and it draws a square. The button is the same. The object decides what happens.

In code: `Shape s = new Circle();` then `s.area()` runs the circle's version. Java looks at what the object really is, not at the label on the variable.

### Abstract class: an unfinished plan

A `Shape` has an area, but nobody can compute "the area of a shape" in general. So `Shape` is abstract and says "every shape must give an area". Circle and Square finish the job.

### Interface: a contract

An interface is a contract: "I promise to have these methods". A class can sign several contracts, but it can extend only one parent.

### Mistakes students make

- Trying `new Shape()` on an abstract class.
- Writing an override with a different parameter list, which makes an overload instead.

### Check yourself

Can a Java class have two parents?

<details><summary>Answer</summary>

No, only one superclass. It can implement many interfaces.

</details>

### In one sentence

Inheritance shares code, overriding changes it, and polymorphism picks the right version at run time.

## Key points

- `extends`: single inheritance. Everything inherits from `Object`.
- `super(...)` first in the constructor. `super.m()` calls the parent's method.
- Override: same signature. Overload: different parameters.
- Polymorphism: the real type of the object decides the method.
- An abstract class cannot be instantiated. Abstract methods have no body.
- A class can implement many interfaces.
- `final` blocks overriding (method) or inheriting (class).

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
