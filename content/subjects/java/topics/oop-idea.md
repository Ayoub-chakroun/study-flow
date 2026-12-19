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

<figure class="fig">
<svg viewBox="0 0 340 442" role="img" aria-label="One class, two objects">
<rect class="f-a" x="16" y="2" width="308" height="116" rx="10"/>
<text class="f-c f-b f-l" x="26" y="25.2">class Book</text>
<text class="f-xs f-l" x="28" y="59.5">title</text>
<rect class="f-box f-dash" x="76" y="40" width="238" height="30" rx="6"/>
<text class="f-xs f-l" x="28" y="99.5">author</text>
<rect class="f-box f-dash" x="76" y="80" width="238" height="30" rx="6"/>
<text class="f-xs f-l" x="129.925" y="24.6">the empty form</text>
<path class="f-line" d="M170,120 L170.0,181.0"/>
<polygon class="f-head" points="170.0,189.0 164.0,178.0 176.0,178.0"/>
<rect class="f-y" x="144.911" y="139.5" width="50.1775" height="29" rx="14.5"/>
<text class="f-c f-yt" x="170" y="159.2">new</text>
<rect class="f-box" x="16" y="190" width="308" height="116" rx="10"/>
<text class="f-xs f-b f-l" x="26" y="212.6">object 1</text>
<text class="f-xs f-l" x="28" y="247.6">title</text>
<rect class="f-box" x="76" y="228" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="248.6">Germinal</text>
<text class="f-xs f-l" x="28" y="287.6">author</text>
<rect class="f-box" x="76" y="268" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="288.6">Zola</text>
<rect class="f-box" x="16" y="322" width="308" height="116" rx="10"/>
<text class="f-xs f-b f-l" x="26" y="344.6">object 2</text>
<text class="f-xs f-l" x="28" y="379.6">title</text>
<rect class="f-box" x="76" y="360" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="380.6">The Lord of the Rings</text>
<text class="f-xs f-l" x="28" y="419.6">author</text>
<rect class="f-box" x="76" y="400" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="420.6">Tolkien</text>
<path class="f-line" d="M324,98 L334,98 L334,340 L333.0,340.0"/>
<polygon class="f-head" points="325.0,340.0 336.0,334.0 336.0,346.0"/>
</svg>
</figure>

<p class="caption">One class, two objects: the same boxes, each with its own values.</p>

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

<figure class="fig">
<svg viewBox="0 0 340 495" role="img" aria-label="From HelloWorld.java to a running program">
<rect class="f-box" x="25" y="2" width="290" height="66.25" rx="10"/>
<text class="f-c f-b" x="170" y="28.6">HelloWorld.java</text>
<text class="f-s" x="170" y="52.4">the source code you write</text>
<path class="f-line" d="M170,70.25 L170.0,143.2"/>
<polygon class="f-head" points="170.0,151.2 164.0,140.2 176.0,140.2"/>
<rect class="f-y" x="60.3787" y="95.75" width="219.243" height="29" rx="14.5"/>
<text class="f-c f-yt" x="170" y="115.5">javac HelloWorld.java</text>
<rect class="f-box" x="25" y="152.25" width="290" height="66.25" rx="10"/>
<text class="f-c f-b" x="170" y="178.9">HelloWorld.class</text>
<text class="f-s" x="170" y="202.7">bytecode, the same everywhere</text>
<path class="f-line" d="M170,220.5 L170.0,293.5"/>
<polygon class="f-head" points="170.0,301.5 164.0,290.5 176.0,290.5"/>
<rect class="f-y" x="88.5562" y="246" width="162.888" height="29" rx="14.5"/>
<text class="f-c f-yt" x="170" y="265.8">java HelloWorld</text>
<rect class="f-a" x="25" y="302.5" width="290" height="67.5" rx="10"/>
<text class="f-b" x="170" y="330.1">JVM</text>
<text class="f-s" x="170" y="354.1">loads it, checks it, runs it</text>
<path class="f-line" d="M170,372 L64.5,412.2"/>
<polygon class="f-head" points="57.0,415.0 65.1,405.5 69.4,416.7"/>
<rect class="f-box" x="5" y="416" width="104" height="44" rx="10"/>
<text x="57" y="443.6">Windows</text>
<path class="f-line" d="M170,372 L170.0,407.0"/>
<polygon class="f-head" points="170.0,415.0 164.0,404.0 176.0,404.0"/>
<rect class="f-box" x="118" y="416" width="104" height="44" rx="10"/>
<text x="170" y="443.6">Linux</text>
<path class="f-line" d="M170,372 L275.5,412.2"/>
<polygon class="f-head" points="283.0,415.0 270.6,416.7 274.9,405.5"/>
<rect class="f-box" x="231" y="416" width="104" height="44" rx="10"/>
<text x="283" y="443.6">macOS</text>
<text class="f-s" x="170" y="486.9">any machine that has a JVM</text>
</svg>
</figure>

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

### Where Java comes from

The slides add a little history, which can come up as a course question:

- Sun Microsystems built Java in the early 1990s, led by James Gosling, as a small, portable language for electronic devices. Its first name, Oak, was already taken.
- Java went public in 1995, and Netscape ran it inside its web browser.
- Java 5 (2004) brought generics, `enum`, the for-each loop and autoboxing.
- Since Java 9, a new version comes out every six months. Only the **LTS** versions (Long Term Support), such as 11, 17 and 21, are maintained for years.

The JVM itself does three jobs, which match the figure above: the **class loader** loads the bytecode, the **bytecode verifier** checks it, and the **interpreter** runs it.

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

## Learn (beginner)

This version starts from zero. You do not need to know anything about programming. Go step by step, and do every "Try it" before you move on.

### What you will be able to do

After this lesson you can:

1. explain the words **class**, **object**, **instance** and **instantiation**, with an example;
2. point at the **attributes** and the **methods** in a class;
3. write, compile and run a first Java program;
4. say what `javac` does, what `java` does, and what the JVM is;
5. read the words typed after `java Hello`, without crashing the program.

### Step 1: what a program is

A **program** is a list of instructions for the computer. The computer does them one after the other, from top to bottom, like a cooking recipe.

The computer only understands very precise instructions. So we write them in a **programming language**, with strict rules. Java is one of these languages.

A Java program is written in a plain text file. Its name ends with `.java`, for example `Hello.java`. That text is called the **source code**.

<details><summary>Try it: is a program something the computer guesses, or something it follows exactly?</summary>

It follows it exactly, instruction by instruction. If one instruction is wrong, the computer does not fix it for you. That is why the rules of Java matter so much.

</details>

### Step 2: why we cut programs into objects

Small programs are easy. Big programs are hard, because one change can break other parts.

Think about a program for a library. It handles books, newspapers, readers and staff. There are two ways to start.

| Way | First question you ask | What you write first |
| --- | --- | --- |
| **Procedural** | "What must the program do?" | the actions: lend a book, return a book |
| **Object-oriented** | "What is the program made of?" | the things: books, readers, employees |

Now imagine that every book needs a new number, the ISBN.

- In the procedural way, you hunt for every action that uses books, and you change each one.
- In the object way, everything about books is kept in one place. You change that place, and the rest stays the same.

That is the whole reason for **object-oriented programming** (OOP in English, POO in French): keep each thing and its code together, so a change stays small.

<details><summary>Try it: in the object way, where do you add the ISBN?</summary>

In the one place that describes books. The other parts of the program do not need to change.

</details>

### Step 3: class and object

Look at two books: "Germinal" by Zola, and "The Lord of the Rings" by Tolkien. They are different books, but they have the same kind of information: a title and an author.

So we write the description once. That description is a **class**. Think of it as an empty form with boxes to fill.

Each real book is an **object**. It is one filled copy of the form. Another word for object is **instance**. Making a new object from a class is called **instantiation**.

| Word | Meaning | Library example |
| --- | --- | --- |
| class | the description, the empty form | `Book`: has a title and an author |
| object (instance) | one real thing made from the class | "Germinal", Zola |
| instantiation | the act of making an object | making the "Germinal" object |

One class can give many objects. They all have the same boxes. Each one has its own values in the boxes.

<figure class="fig">
<svg viewBox="0 0 340 442" role="img" aria-label="One class, two objects">
<rect class="f-a" x="16" y="2" width="308" height="116" rx="10"/>
<text class="f-c f-b f-l" x="26" y="25.2">class Book</text>
<text class="f-xs f-l" x="28" y="59.5">title</text>
<rect class="f-box f-dash" x="76" y="40" width="238" height="30" rx="6"/>
<text class="f-xs f-l" x="28" y="99.5">author</text>
<rect class="f-box f-dash" x="76" y="80" width="238" height="30" rx="6"/>
<text class="f-xs f-l" x="129.925" y="24.6">the empty form</text>
<path class="f-line" d="M170,120 L170.0,181.0"/>
<polygon class="f-head" points="170.0,189.0 164.0,178.0 176.0,178.0"/>
<rect class="f-y" x="144.911" y="139.5" width="50.1775" height="29" rx="14.5"/>
<text class="f-c f-yt" x="170" y="159.2">new</text>
<rect class="f-box" x="16" y="190" width="308" height="116" rx="10"/>
<text class="f-xs f-b f-l" x="26" y="212.6">object 1</text>
<text class="f-xs f-l" x="28" y="247.6">title</text>
<rect class="f-box" x="76" y="228" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="248.6">Germinal</text>
<text class="f-xs f-l" x="28" y="287.6">author</text>
<rect class="f-box" x="76" y="268" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="288.6">Zola</text>
<rect class="f-box" x="16" y="322" width="308" height="116" rx="10"/>
<text class="f-xs f-b f-l" x="26" y="344.6">object 2</text>
<text class="f-xs f-l" x="28" y="379.6">title</text>
<rect class="f-box" x="76" y="360" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="380.6">The Lord of the Rings</text>
<text class="f-xs f-l" x="28" y="419.6">author</text>
<rect class="f-box" x="76" y="400" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="420.6">Tolkien</text>
<path class="f-line" d="M324,98 L334,98 L334,340 L333.0,340.0"/>
<polygon class="f-head" points="325.0,340.0 336.0,334.0 336.0,346.0"/>
</svg>
</figure>

<p class="caption">One class, two objects: the same boxes, each with its own values.</p>

<details><summary>Try it: "Reader" with a last name and a first name. Is "Reader" a class or an object? And "Dupont, Alice"?</summary>

`Reader` is the class: the description. "Dupont, Alice" is an object of that class: one real reader with its own values.

</details>

### Step 4: what is inside a class

A class contains two kinds of things. Together they are called its **members**.

- An **attribute** is a box that holds one piece of information. A book's title is an attribute.
- A **method** is an action the object can do. It is a small list of instructions with a name.

Here is the class from the course slides. The text after `//` is a comment: Java ignores it, it is only for humans.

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

Line by line:

| Line | What it means |
| --- | --- |
| `class BankAccount {` | We describe a class named `BankAccount`. Its content is between `{` and the last `}`. |
| `String owner;` | An attribute named `owner`. `String` means it holds text. |
| `double balance;` | An attribute named `balance`. `double` means it holds a number with a decimal point. |
| `double getBalance() {` | A method named `getBalance`. The `double` in front says it gives back a number. |
| `return balance;` | It gives back the value of `balance`. |
| `void deposit(double v) {` | A method named `deposit`. It receives a number `v`. `void` means it gives nothing back. |
| `balance = balance + v;` | The new balance is the old balance plus `v`. |

How to tell them apart: a method has round brackets `( )` and a block `{ }`. An attribute does not.

<details><summary>Try it: how many attributes and how many methods does BankAccount have?</summary>

Two attributes, `owner` and `balance`. Two methods, `getBalance` and `deposit`. The methods have brackets `( )`, the attributes do not.

</details>

### Step 5: making an object and talking to it

A class alone does nothing. You must make an object with the word `new`.

```java
BankAccount a = new BankAccount();   // instantiation
a.owner = "Alice";
a.deposit(50);                        // a message to a
System.out.println(a.getBalance());   // prints 50.0
```

Line by line:

1. `new BankAccount()` makes a new account object. `BankAccount a =` gives it the name `a`, so we can use it.
2. `a.owner = "Alice";` writes "Alice" in the `owner` box of this object. The dot `.` means "inside `a`".
3. `a.deposit(50);` asks the object `a` to run its `deposit` method with `v` equal to 50. Its balance goes from 0.0 to 50.0.
4. `System.out.println(...)` shows a line on the screen. Here it shows the result of `a.getBalance()`, so the screen shows `50.0`.

Asking an object to run one of its methods is called **sending a message**. Objects work together by sending messages to each other.

The values in an object's boxes, at a given moment, are its **state**. Its methods are its **behaviour**.

| Object `a`, after these lines | |
| --- | --- |
| `owner` | `"Alice"` |
| `balance` | `50.0` |

A second account, `b`, would have its own boxes. Depositing into `a` does not change `b`.

<details><summary>Try it: after a.deposit(50) and then a.deposit(20), what does a.getBalance() give?</summary>

`70.0`. The first call adds 50 to 0.0, the second adds 20 to 50.0. The balance keeps its value between the two calls because it is stored in the object.

</details>

### Step 6: your first complete program

Every Java program needs a starting point. Java always starts at a method named `main`.

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello the world");
    }
}
```

When you run it, the screen shows:

```text
Hello the world
```

Line by line:

| Piece | What it means |
| --- | --- |
| `public class HelloWorld` | A class named `HelloWorld`. The file **must** be called `HelloWorld.java`, with the same capital letters. |
| `public static void main(String[] args)` | The starting point. Learn this line by heart: Java looks for exactly this. |
| `public` | Visible from outside, so Java can call it. |
| `static` | Belongs to the class itself, so Java can call it without making an object first. |
| `void` | Gives nothing back. |
| `String[] args` | Receives the words typed after the program's name (Step 8). |
| `System.out.println("...");` | Shows the text between quotes, then goes to a new line. |
| `;` | Ends an instruction, like a full stop ends a sentence. |

Three rules that catch beginners:

- Java sees capitals as different letters. `Main` is not `main`, and `string` is not `String`.
- A file can contain several classes, but only one `public` class. The file has that class's name.
- Class names start with a capital (`HelloWorld`). Method and variable names start with a small letter (`main`, `balance`).

<details><summary>Try it: you save public class Hello in a file named hello.java. Will it compile?</summary>

No. The file must have exactly the name of the public class: `Hello.java`, with a capital H.

</details>

### Step 7: from your text file to a running program

The computer cannot run your `.java` text directly. Two commands are needed.

<figure class="fig">
<svg viewBox="0 0 340 374" role="img" aria-label="From HelloWorld.java to a running program">
<rect class="f-box" x="25" y="2" width="290" height="66.25" rx="10"/>
<text class="f-c f-b" x="170" y="28.6">HelloWorld.java</text>
<text class="f-s" x="170" y="52.4">your text</text>
<path class="f-line" d="M170,70.25 L170.0,143.2"/>
<polygon class="f-head" points="170.0,151.2 164.0,140.2 176.0,140.2"/>
<rect class="f-y" x="135.519" y="95.75" width="68.9625" height="29" rx="14.5"/>
<text class="f-c f-yt" x="170" y="115.5">javac</text>
<rect class="f-box" x="25" y="152.25" width="290" height="66.25" rx="10"/>
<text class="f-c f-b" x="170" y="178.9">HelloWorld.class</text>
<text class="f-s" x="170" y="202.7">the translation: bytecode</text>
<path class="f-line" d="M170,220.5 L170.0,293.5"/>
<polygon class="f-head" points="170.0,301.5 164.0,290.5 176.0,290.5"/>
<rect class="f-y" x="140.215" y="246" width="59.57" height="29" rx="14.5"/>
<text class="f-c f-yt" x="170" y="265.8">java</text>
<rect class="f-a" x="25" y="302.5" width="290" height="67.5" rx="10"/>
<text class="f-b" x="170" y="330.1">JVM</text>
<text class="f-s" x="170" y="354.1">runs the translation</text>
</svg>
</figure>

<p class="caption">javac translates your text. java starts the JVM, which runs the translation.</p>

1. **`javac HelloWorld.java`** is the **compiler**. It checks your text. If there is a mistake, it shows an error and stops. If all is fine, it writes a new file, `HelloWorld.class`. That file contains **bytecode**, a form the computer can run but humans do not read.
2. **`java HelloWorld`** starts the **JVM** (Java Virtual Machine). The JVM reads the bytecode and runs it, starting at `main`. Notice: you write the class name, **without** `.class`.

Why this middle step? The same `.class` file runs on Windows, Linux or macOS, as long as a JVM is installed. The course slogan is "write once, run anywhere". With C, you must compile again for each kind of machine.

Java pays for this with some speed and memory. In return, Java cleans memory by itself. A part of the JVM called the **garbage collector** removes objects nobody uses anymore.

The JDK (Java Development Kit) is the set of tools you install. Besides `javac` and `java`, it has `jdb` (to find bugs), `javap` (to look inside a `.class` file) and `javadoc` (to make documentation pages).

<details><summary>Try it: put these in order: java Hello, writing Hello.java, javac Hello.java.</summary>

First you write `Hello.java`. Then `javac Hello.java` makes `Hello.class`. Then `java Hello` runs it.

</details>

### Step 8: words typed after the program's name

You can type words after `java Hello`. They are called **command-line arguments**. Java puts them in `args`, which is an **array**: a numbered row of boxes. Numbering starts at **0**.

With `java Hello Ali Sana`:

| | |
| --- | --- |
| `args[0]` | `"Ali"` |
| `args[1]` | `"Sana"` |
| `args.length` | `2` (how many words) |

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello " + args[0] + " !");
    }
}
```

The `+` glues pieces of text together. `java Hello Ali` shows `Hello Ali !`.

But `java Hello`, with no word, crashes. `args` is empty, so `args[0]` does not exist. Java stops with an error named `ArrayIndexOutOfBoundsException`. The exercise at the end fixes this.

<details><summary>Try it: with java Hello A B C, what is args.length, and what is args[2]?</summary>

`args.length` is 3. `args[2]` is `"C"`, because counting starts at 0: `args[0]` is A, `args[1]` is B, `args[2]` is C.

</details>

### Exam recipe: explain a term

Questions like "Expliquer le terme Instanciation" come up in the exams. Answer in three parts:

1. **Definition** in one sentence, with the key word: "Instantiation is creating an object from a class."
2. **How in Java**: "It is done with `new`, which calls the constructor."
3. **Example**: "`BankAccount a = new BankAccount();` creates one account object."

### Exam recipe: does this program start?

Check these four things, in order:

1. Is the file named exactly like the `public class`, plus `.java`?
2. Is there a method written exactly `public static void main(String[] args)`?
3. Is it run with `java ClassName`, without `.class`?
4. If it reads `args[0]`, was a word typed? If not, it crashes.

### Exam-style exercise, solved slowly

**Task (TP 1).** Write a program `Hello`. `java Hello Toto` must show `Hello Toto !`. With no word, it must show `Hello World !` instead of crashing. With several words, it must greet each one.

**Decision 1: where does the code go?** Every program starts in `main`, inside a public class. The class is `Hello`, so the file is `Hello.java`.

**Decision 2: how to avoid the crash?** Before reading `args[0]`, check how many words there are. `args.length == 0` means "no word". `==` asks "is it equal?".

**Decision 3: how to greet every word?** Use a **loop**: a block that repeats. `for (int i = 0; i < args.length; i++)` repeats with `i` equal to 0, then 1, then 2, and stops before `args.length`.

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

Line by line:

| Line | What it does |
| --- | --- |
| `if (args.length == 0) {` | Only if no word was typed... |
| `System.out.println("Hello World !");` | ...show `Hello World !`. |
| `for (int i = 0; i < args.length; i++) {` | Repeat once for each word. `i` is the box number. |
| `System.out.println("Hello " + args[i] + " !");` | Greet the word in box `i`. |

**Check the result.**

- `java Hello` shows `Hello World !`. The loop runs 0 times, because `args.length` is 0.
- `java Hello Ali Sana` shows `Hello Ali !` then `Hello Sana !`. The `if` is false, so nothing else.

### Remember this

- A **class** is the description. An **object** (instance) is one real thing made from it with `new`. Making it is **instantiation**.
- A class has **attributes** (information) and **methods** (actions, with `( )`).
- The file is named like the public class: `public class Hello` goes in `Hello.java`.
- Java starts at `public static void main(String[] args)`.
- `javac Hello.java` makes `Hello.class` (bytecode). `java Hello` runs it on the JVM.
- `args[0]` is the first word typed after the class name. Check `args.length` first.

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

Q: What does LTS mean for a Java version, and which ones are LTS?
A: Long Term Support: maintained for years. For example 11, 17 and 21.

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
