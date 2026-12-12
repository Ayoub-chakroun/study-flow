---
id: oop-idea
title: The object idea and your first program
lang: en
minutes: 20
tags: [java, chapter-1, oop]
sources:
  - title: Chapitre 1, introduction
    url: https://github.com/akilelkamel/POO-Java/blob/main/slides/chapter1.pdf
  - title: TP 1, premiers pas en Java
    url: https://github.com/akilelkamel/POO-Java/blob/main/TPs/TP01.pdf
---

## Learn

Software is hard because it gets big, costly and fragile. Good solutions are **modularity** (small parts) and **reuse** (use the same part again).

### Two ways to design

- **Procedural**: ask "what must my program do?". You write functions first, then shape the data around them.
- **Object-oriented**: ask "what is my program made of?". You find the things in the problem first, then give them behaviour.

The weakness of the procedural way is change. If the data structure changes, you must hunt down every function that touches it.

### Class and object

A **class** is a template. An **object** (an instance) is one real thing made from the template.

A class has two kinds of members:

- **attributes**: typed variables that hold the state;
- **methods**: blocks of code that give the behaviour.

```java
class BankAccount {
    String owner;
    double balance;

    double getBalance() { return balance; }
    void deposit(double v) { balance = balance + v; }
}
```

Every object has its own copy of the attributes. Objects talk to each other by calling methods, which are called **messages**.

### First program

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello the world");
    }
}
```

- The file is named `HelloWorld.java`, the same as the public class.
- `main` is where the program starts. `void` means it returns nothing.
- `public` means visible to everyone. `static` means it belongs to the class, not to an object.
- `System.out.println` prints a line on the screen.

Java is case sensitive. Class names start with a capital letter and method names with a lowercase letter.

### Common mistakes

- Naming the file differently from the public class.
- Writing `Main` instead of `main`, so nothing runs.

## Learn (beginner)

### Think in things, not in steps

Imagine a library. The procedural way writes a list of steps: "lend a book", "return a book". The object way first lists the things: books, readers, employees. Then each thing learns what it can do.

### A class is a cookie cutter

The **class** is the cookie cutter. The **objects** are the cookies. All cookies have the same shape, but each can have a different decoration.

For a class `Book` the shape says: every book has a `title` and an `author`. One object holds "Germinal" and "Zola". Another holds "The Lord of the Rings" and "Tolkien".

### Attributes and methods

- An **attribute** is a fact the object remembers, like a balance.
- A **method** is something the object can do, like deposit money.

A dog is a good picture. Its attributes are name, breed and age. Its methods are bark and fetch.

### Reading the first program

Read it line by line, from the outside in.

1. `public class HelloWorld` opens a class with that name.
2. `public static void main(String[] args)` is the door. Java always enters here.
3. `System.out.println("...")` writes the text and moves to the next line.
4. Each `}` closes the block that its `{` opened.

### Mistakes students make

- Forgetting the `;` at the end of an instruction.
- Using a lowercase `string` instead of `String`.

### Check yourself

What is a class?

<details><summary>Answer</summary>

A template that describes the attributes and methods of its objects.

</details>

### In one sentence

A class is the plan, an object is a thing built from the plan, and `main` is where Java starts.

## Key points

- Procedural: functions first. Object-oriented: things first.
- A class has attributes (state) and methods (behaviour).
- An object is an instance of a class, with its own attribute values.
- One public class per file, and the file has the same name.
- The entry point is `public static void main(String[] args)`.
- Java is case sensitive.

## Cards

Q: Procedural versus object-oriented question?
A: Procedural asks "what must the program do?". Object-oriented asks "what is it made of?".

Q: What is a class?
A: A template that describes the attributes and methods of its objects.

Q: What is an object?
A: An instance of a class, with its own attribute values.

Q: What is a message?
A: A call of a method on an object.

Q: Why is `main` declared `static`?
A: It belongs to the class, so Java can call it without creating an object.

Q: What does `void` mean?
A: The method returns no value.

Q: Naming convention for classes and methods?
A: Classes start with a capital letter. Methods, attributes and variables start with a lowercase letter.

## Quiz

### What is an object?
- [ ] A template for classes
- [x] An instance of a class
- [ ] A method of a class
> The class is the template. The object is one thing built from it.

### Which signature starts a Java program?
- [ ] `public void main()`
- [x] `public static void main(String[] args)`
- [ ] `static Main(String args)`
> Java looks for exactly this signature.

### The file contains `public class Account`. What must the file be named?
- [ ] `account.java`
- [x] `Account.java`
- [ ] Any name
> A public class and its file share the same name, with the same capitals.

### What does `void` mean?
- [x] No value is returned
- [ ] The method is empty
- [ ] The method is private
> `void` is a return type that means "nothing comes back".

## Practice

1. Write a class `Dog` with the attributes `name` and `age` and a method `bark` that prints a message.
   <details><summary>Solution</summary>

   ```java
   class Dog {
       String name;
       int age;
       void bark() { System.out.println(name + " says woof"); }
   }
   ```

   </details>

2. Write a program that prints your name.
   <details><summary>Solution</summary>

   ```java
   public class Me {
       public static void main(String[] args) {
           System.out.println("Blur");
       }
   }
   ```

   </details>
