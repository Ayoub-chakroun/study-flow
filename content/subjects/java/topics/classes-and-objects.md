---
id: classes-and-objects
title: Classes, constructors and methods
lang: en
minutes: 30
tags: [java, chapter-3, classes]
prereqs: [oop-idea, control-and-arrays]
sources:
  - title: Chapitre 3, la POO avec Java
    url: https://github.com/akilelkamel/POO-Java/blob/main/slides/chapter3.pdf
  - title: TP 3, classes, méthodes, instanciation
    url: https://github.com/akilelkamel/POO-Java/blob/main/TPs/TP03.pdf
---

## Learn

### Anatomy of a class

```java
public class BankAccount {
    private String name;          // instance variables (fields)
    private int balance;

    public BankAccount(String n, int b) {   // constructor
        name = n;
        balance = b;
    }
    public String getName() { return name; }     // accessor
    public void setName(String n) { name = n; } // modifier
    public void deposit(int amount) { balance += amount; }
}
```

A class contains fields, constructors, accessors and modifiers (get/set), and methods.

### Creating objects

```java
BankAccount a;                      // a reference, no object yet
a = new BankAccount("Sami", 100);   // new builds the object
a.deposit(50);                      // send a message
```

### Constructors

- Same name as the class and no return type.
- Called automatically by `new`.
- A class can have several constructors with different parameters (different **signatures**).
- If you write none, Java adds a default one with no parameters. If you write any constructor, the default one disappears.

### Methods

Java passes every argument **by value**.

- For a primitive, the method gets a copy. The original is never changed.
- For an object, the method gets a copy of the **reference**. It can change the object's content, but it cannot make the caller's variable point elsewhere.

**Overloading** means several methods with the same name and different parameters. You cannot overload only by changing the return type.

### Variables

- **Instance variables** live in the object and keep their values between calls.
- **Local variables** live inside one method call.

### Garbage collector

An object with no reference left is destroyed by the garbage collector. Setting `d1 = null` removes one reference.

### Common mistakes

- Giving a constructor a return type, which turns it into an ordinary method.
- Expecting a method to swap two `int` arguments.

## Learn (beginner)

### Blueprint and house

A class is the blueprint for a house. `new` builds one house from it. You can build many houses from one blueprint, each painted differently.

### The constructor is the move-in checklist

When a house is built, the constructor sets the first values: the owner and the colour. It has the same name as the class and it never returns anything.

If you write no constructor, Java gives a blank checklist. As soon as you write your own, the blank one is gone.

### Getters and setters

Fields are private, like a locked room. The getter lets people look in through a window. The setter lets them request a change, and you can refuse a bad one, for example a negative age.

### Pass by value, with a twist

Java always hands a method a copy of what you pass.

- Pass an `int`: the method gets a copy of the number. Your number stays the same.
- Pass an array or an object: the method gets a copy of the address. Both addresses lead to the same house. So changing the house inside the method changes it for you too.

The array example in the course shows this. The method sets `sejour[4] = "Mougins"` and the caller sees `Mougins`.

### Overloading in one picture

Two methods with the same name but different parameters are like two doors with the same sign and different keys. Java picks the door that fits your arguments.

### Mistakes students make

- Declaring a local variable with the same name as a field. This hides the field.
- Forgetting `new`, then getting a `NullPointerException`.

### Check yourself

When does Java provide a default constructor?

<details><summary>Answer</summary>

Only when the class declares no constructor at all.

</details>

### In one sentence

A class is the blueprint, `new` builds an object, the constructor sets it up, and arguments are always copied.

## Key points

- A class has fields, constructors, accessors/modifiers and methods.
- A constructor has the class name and no return type.
- Writing any constructor removes the default one.
- Arguments are passed by value. For objects the reference is copied.
- Overloading: same name, different parameters. The return type alone is not enough.
- The garbage collector frees objects with no reference.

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
