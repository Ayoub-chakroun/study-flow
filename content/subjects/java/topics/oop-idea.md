---
id: oop-idea
title: The object idea and your first program
lang: en
minutes: 30
tags: [java, chapter-1, oop]
sources:
  - title: Chapitre 1, introduction
    url: https://github.com/akilelkamel/POO-Java/blob/main/slides/chapter1.pdf
  - title: TP 1, premiers pas en Java
    url: https://github.com/akilelkamel/POO-Java/blob/main/TPs/TP01.pdf
---

## Learn

Programs grow, and a program that grows gets costly and fragile. One change breaks three other things. Object-oriented programming is a way to cut a big program into parts that can change on their own.

This lesson covers the idea behind objects, how a class describes them, and how a Java program goes from a text file to something that runs.

### Two ways to design a program

Take the course example: a library with books, newspapers, readers and staff. There are two ways to start designing it.

- **Procedural**: ask "what must my program do?". You write the procedures first (lend a book, return a book), then shape the data around them.
- **Object-oriented**: ask "what is my program made of?". You list the things first (books, readers, employees), then give each one its behaviour.

The weak point of the procedural way is change. Say a book now needs an ISBN. You must find every procedure that touches books, then add arguments, variables and instructions in each one.

In the object way, the data about books and the code that uses it live together, in one place. A change to books stays mostly inside that place.

### Class and object

Many things in the library look alike. Every book has a title and an author. Every reader has a name and a first name. One description can cover all of them: a **class**.

An **object** is one real thing built from the class. It is also called an **instance** of the class, and building it is called **instantiation**.

| Class | Its attributes | Two of its objects |
| --- | --- | --- |
| `Book` | title, author | "Germinal", Zola / "The Lord of the Rings", Tolkien |
| `Reader` | last name, first name | Dupont, Alice / Durand, Anne |
| `Employee` | last name, first name, status | Deschamps, Arsène, librarian |

All objects of one class share the same structure and the same methods. Each one holds its own values.

### What is inside a class

A class has members. Each member is one of two kinds:

- an **attribute**: a typed variable that holds part of the object's state;
- a **method**: a block of instructions that gives the object a behaviour.

This is the class from the course slides:

```java
class BankAccount {
    String owner;          // attribute
    double balance;        // attribute

    double getBalance() {  // method
        return balance;
    }

    void deposit(double v) {  // method
        balance = balance + v;
    }
}
```

Notice that `deposit` changes `balance` without receiving it as an argument. A method always works on the attributes of its own object.

### Objects send messages

An object has a **state** (the current values of its attributes) and a **behaviour** (its methods). Objects work together by calling each other's methods. A call like this is called a **message**.

```java
BankAccount a = new BankAccount();  // instantiation
a.owner = "Alice";
a.deposit(50);                       // a message to a
System.out.println(a.getBalance());  // prints 50.0
```

`new BankAccount()` builds the object. `a.deposit(50)` asks that one object to run its `deposit` method. A second account would keep its own separate balance.

<details><summary>Check yourself: two objects of the same class share what, and differ in what?</summary>

They share the structure (the list of attributes) and the methods. They differ in the values of their attributes, which make up each object's state.

</details>

### Your first program

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello the world");
    }
}
```

Read it from the outside in:

1. `public class HelloWorld` declares a class. The file must be named `HelloWorld.java`, with the same capitals.
2. `public static void main(String[] args)` is the entry point. Java starts every program here.
3. `public` makes the method visible from outside. `static` makes it belong to the class, so Java can call it without building an object.
4. `void` says the method returns nothing. `args` is an array of `String` that holds the command-line arguments.
5. `System.out.println` prints the text and moves to a new line.

Java is case sensitive: `Main` and `main` are different names. By convention, class names start with a capital letter, and method and variable names with a lowercase letter.

A file may hold several classes, but only one of them can be `public`. That public class gives its name to the file and usually holds `main`.

### From source code to a running program

Java does not turn your code into machine code for one processor. It goes through an in-between form called **bytecode**.

```mermaid
flowchart LR
  A["HelloWorld.java<br/>source code"] -- "javac HelloWorld.java" --> B["HelloWorld.class<br/>bytecode"]
  B -- "java HelloWorld" --> C["JVM<br/>loads, checks, runs"]
  C --> D["Windows, Linux, macOS..."]
```

<p class="caption">Compile once with javac. Any machine that has a JVM can then run the same .class file.</p>

1. `javac HelloWorld.java` compiles the source. It reports syntax errors, or writes `HelloWorld.class`.
2. `java HelloWorld` starts the **JVM** (Java Virtual Machine). Note that you give the class name, without `.class`.
3. The JVM loads the bytecode, checks it, then runs it, starting from `main`.

A C program is compiled again for each kind of machine. The same Java `.class` file runs on any machine with a JVM. This is the slogan "write once, run anywhere".

The price is speed and memory. Running bytecode through a JVM is slower than native code, and the JVM itself uses memory. In return, a **garbage collector** frees unused objects for you, so there is no `delete`.

Besides `javac` and `java`, the JDK (Java Development Kit) ships `jdb` (a debugger), `javap` (shows what is inside a `.class` file) and `javadoc` (builds HTML documentation).

<details><summary>Check yourself: what does javac produce, and what runs it?</summary>

`javac` produces a `.class` file containing bytecode. The JVM, started with the `java` command, loads and runs that bytecode.

</details>

### Reading the command line

The words you type after the class name arrive in `args`. With `java Hello Ali Sana`, `args[0]` is `"Ali"`, `args[1]` is `"Sana"` and `args.length` is 2.

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello " + args[0] + " !");
    }
}
```

The `+` joins strings. This program works with one argument, but it crashes with none. The worked example fixes that.

### Worked example: greet whoever is named

TP 1 asks for a program where `java Hello Toto` prints `Hello Toto !`, and which still works with no argument. Then it should greet every name given.

1. **Find the crash.** With no argument, `args` is empty and `args[0]` does not exist. Java stops with an `ArrayIndexOutOfBoundsException`.
2. **Guard it.** Test `args.length` before reading `args[0]`.
3. **Greet every name.** Loop over the array from index 0 to `args.length - 1`.

```java
public class Hello {
    public static void main(String[] args) {
        if (args.length == 0) {
            System.out.println("Hello World !");
        }
        for (int i = 0; i < args.length; i++) {
            System.out.println("Hello " + args[i] + " !");
        }
    }
}
```

`java Hello` prints `Hello World !`. `java Hello Ali Sana` prints two lines: `Hello Ali !` and `Hello Sana !`.

### Common mistakes

- **File and class names differ.** `public class Hello` saved in `Hello2.java` does not compile. The public class and its file must share the same name.
- **`java Hello.class`.** The `java` command takes the class name, not the file name.
- **Writing `Main` or `string`.** Java is case sensitive. It must be `main` and `String`.
- **Reading `args[0]` without checking.** With no argument it throws an exception. Test `args.length` first.
- **Mixing up class and object.** The class is the description. Objects are created from it with `new`.

### In one sentence

A class describes what its objects share, and `javac` turns a Java program into bytecode that any JVM runs, starting from `main`.

## Key points

- Procedural: functions first. Object-oriented: things first.
- A class has attributes (state) and methods (behaviour).
- An object is an instance of a class, with its own attribute values.
- One public class per file, and the file has the same name.
- The entry point is `public static void main(String[] args)`.
- Java is case sensitive.
- `javac` compiles `.java` into bytecode (`.class`). `java` starts the JVM, which runs it.
- Bytecode runs on any machine with a JVM: write once, run anywhere.
- Command-line arguments arrive in `args`, and `args.length` gives how many.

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

Q: What is instantiation?
A: Creating an object from a class with `new`. The object gets its own attribute values.

Q: What does `javac Hello.java` produce?
A: A file `Hello.class` that contains bytecode, or a list of syntax errors.

Q: What is bytecode?
A: The in-between code produced by `javac`. It is not tied to one processor, and the JVM runs it.

Q: Why is Java called portable?
A: The same `.class` file runs on any machine that has a JVM: write once, run anywhere.

Q: How do you know how many command-line arguments were given?
A: `args.length`.

Q: Main weakness of the procedural approach?
A: A change in the data structure forces changes in every procedure that uses it.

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

### Which command runs the compiled class `Hello`?
- [ ] `java Hello.class`
- [x] `java Hello`
- [ ] `javac Hello`
> `java` takes the class name. `javac` compiles, it does not run.

### `java Hello` is run with no argument, and `main` prints `args[0]`. What happens?
- [ ] It prints an empty line
- [ ] It prints `null`
- [x] It stops with an `ArrayIndexOutOfBoundsException`
> `args` is empty, so index 0 does not exist.

### What makes a Java program portable?
- [ ] It is compiled to machine code for every processor
- [x] Its bytecode runs on any machine that has a JVM
- [ ] It has no `main` method
> The JVM, not the program, is specific to each machine.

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

3. (TP 1) You save `public class Hello` in a file named `Hello2.java` and run `javac Hello2.java`. What happens, and why?
   <details><summary>Solution</summary>

   The compiler refuses it with an error like "class Hello is public, should be declared in a file named Hello.java". A public class must live in a file with exactly its name.

   </details>

4. (TP 1) Write `Occ.java`. It checks whether the first argument appears again later on the command line. `java Occ aaaa bbb AA cc` prints `Non trouvé`, and `java Occ aaaa bbb AA aaaa cc` prints `Trouvé`.
   <details><summary>Solution</summary>

   ```java
   public class Occ {
       public static void main(String[] args) {
           boolean found = false;
           for (int i = 1; i < args.length; i++) {
               if (args[0].equals(args[i])) {
                   found = true;
               }
           }
           System.out.println(found ? "Trouvé" : "Non trouvé");
       }
   }
   ```

   The loop starts at 1, so the first argument is not compared with itself. Strings are compared with `equals`, not `==`.

   </details>

5. (TP 1) Write `Somme`. A static method `public static int somme(int[] tab)` returns the sum of `{1, 23, 12, -4, 6, 89, 2}`, and `main` only calls it and prints the result. Then add a method `moyenne` that returns the average.
   <details><summary>Solution</summary>

   ```java
   public class Somme {
       public static int somme(int[] tab) {
           int s = 0;
           for (int i = 0; i < tab.length; i++) {
               s += tab[i];
           }
           return s;
       }

       public static double moyenne(int[] tab) {
           return (double) somme(tab) / tab.length;
       }

       public static void main(String[] args) {
           int[] t = {1, 23, 12, -4, 6, 89, 2};
           System.out.println(somme(t));    // 129
           System.out.println(moyenne(t));  // 18.428571428571427
       }
   }
   ```

   The cast `(double)` matters. Without it, `129 / 7` is an integer division and gives 18.

   </details>
