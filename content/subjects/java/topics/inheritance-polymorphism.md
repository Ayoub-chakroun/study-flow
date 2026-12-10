---
id: inheritance-polymorphism
title: Inheritance, polymorphism and interfaces
lang: en
minutes: 35
tags: [java, chapter-4, inheritance, polymorphism]
prereqs: [access-static-this]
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

## Quiz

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
