---
id: access-static-this
title: Access, static, this and packages
lang: en
minutes: 25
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

### Encapsulation

An object is a black box. Users see only its **interface** (the public methods). The inside is hidden. Fields are normally `private`, and methods are `public`.

This protects the data. A setter can check a value before storing it, and the inside can change without breaking other code.

### Access modifiers

| Keyword | Same class | Same package | Subclass | Everywhere |
| --- | --- | --- | --- | --- |
| `private` | yes | no | no | no |
| (none) | yes | yes | no | no |
| `protected` | yes | yes | yes | no |
| `public` | yes | yes | yes | yes |

For a class, only `public` or no keyword is allowed at top level. A class may also be `abstract` or `final`.

### static members

- A **class variable** (`static`) has one copy shared by all objects.
- A **class method** (`static`) does not need an object. Call it with `ClassName.method()`.
- A static method cannot use instance fields, because there may be no object.
- `public static final` is used for constants.

```java
class Student {
    private static int count = 0;
    Student() { count++; }
    public static int getCount() { return count; }
}
```

### this

`this` is the current object.

```java
Date(int j, int m, int a) { this.j = j; this.m = m; this.a = a; }
Date() { this(1, 1, 1900); }   // calls the other constructor
```

Use `this.x = x` when a parameter hides a field. `this(...)` must be the first line of the constructor.

### Packages

A package groups related classes in one folder. `java.util.Vector` is the file `java/util/Vector.class`.

- `package exemple;` at the top of a file puts its class in that package.
- `import java.util.*;` lets you use its classes without the full name.
- `java.lang` (with `String`, `Math`, `System`) is imported automatically.

### Common mistakes

- Making fields `public` just to avoid writing getters.
- Calling an instance method from `main` without an object.

## Learn (beginner)

### The vending machine

A vending machine shows buttons and hides the mechanism. You press a button (a public method). You cannot reach inside and grab the coins (a private field). That is **encapsulation**.

If the maker changes the mechanism, your buttons still work. That is why hiding the inside is useful.

### Who can see what

Think of rings around a house.

- `private`: only inside the house.
- no keyword: the whole street (the package).
- `protected`: the street, plus the children who inherit.
- `public`: the whole world.

### static is the shared notice board

Each student has their own name. That is an instance field. But the number of students is the same for everybody. It lives on a shared board that belongs to the class, and that is `static`.

Because a static method belongs to the board and not to a student, it cannot read one student's name.

### this means "me"

Inside a method, `this` means the object that is running the method. It helps when a parameter and a field have the same name. `this.name = name` says: "my own `name` gets the value of the parameter."

### Packages are folders

A package is a folder of classes about the same topic, like `java.io` for input and output. `import` tells Java where to look so you do not write the long name every time.

### Mistakes students make

- Writing `name = name;` in a constructor. This changes nothing, because both sides are the parameter.
- Forgetting `static` on a helper called from `main`.

### Check yourself

Visibility of a member with no modifier?

<details><summary>Answer</summary>

Visible to the classes of the same package.

</details>

### In one sentence

Hide fields, show methods, share with `static`, and use `this` to mean the current object.

## Key points

- Encapsulation: private fields, public methods.
- Access levels: `private` < none < `protected` < `public`.
- `static` members belong to the class and are shared.
- A static method cannot use instance fields.
- `this` is the current object. `this(...)` calls another constructor.
- `java.lang` is imported automatically.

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
