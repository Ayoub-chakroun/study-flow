---
id: core-classes
title: Object, collections, String and Math
lang: en
minutes: 35
tags: [java, chapter-6, collections, string]
prereqs: [inheritance-polymorphism]
sources:
  - title: Chapitre 3, equals() et toString()
    url: https://github.com/akilelkamel/POO-Java/blob/main/slides/chapter3.pdf
  - title: Chapitre 3, exemple equals()
    url: https://github.com/akilelkamel/POO-Java/blob/main/ExemplesDeCours/ch3/TestMethodeEquals.java
  - title: Chapitre 3, exemple toString()
    url: https://github.com/akilelkamel/POO-Java/blob/main/ExemplesDeCours/ch3/TestMethodeToString.java
  - title: Chapitre 6, les classes de base (diapos 2025, dans l’historique du dépôt)
    url: https://github.com/akilelkamel/POO-Java/blob/c1fece8/slides/chapter6.pdf
  - title: TP 5, le dé et LocalDate
    url: https://github.com/akilelkamel/POO-Java/blob/main/TPs/TP05.pdf
---

## Learn

Java comes with thousands of ready-made classes. This lesson covers the ones every program uses: `Object`, the parent of all classes; the **collections**, which hold groups of objects; the **wrapper** classes; `String`; and `Math`.

They connect. A collection finds and removes objects with `equals`, which comes from `Object`. A collection only holds objects, so numbers go in through wrappers. Most bugs in this chapter come from a missing `equals` or from comparing strings with `==`.

### The class Object

Every class inherits from `java.lang.Object`, directly or through its parents. So every object has the methods of `Object`. Three of them matter most:

| Method | What it does by default | What you usually do |
| --- | --- | --- |
| `toString()` | returns the class name, `@`, and a hash code in hexadecimal, like `Voiture@15db9742` | override it to describe the object |
| `equals(Object o)` | compares references, exactly like `==` | override it to compare content |
| `getClass()` | returns the real class of the object | use it as is, for example inside `equals` |

### toString: describing an object

The default text, `Voiture@15db9742`, tells you almost nothing. Override `toString()` to return something readable:

```java
public class Voiture {
    private String marque;
    private String modele;

    public Voiture(String marque, String modele) {
        this.marque = marque;
        this.modele = modele;
    }

    @Override
    public String toString() {
        return "Voiture [Marque = " + marque + ", Modèle = " + modele + "]";
    }
}
```

Java then calls `toString()` for you in two places:

- when you pass the object to `System.out.println(v)`;
- when you join the object to a string with `+`: `"Ma voiture : " + v`.

Both print `Voiture [Marque = Peugeot, Modèle = 208]` for `new Voiture("Peugeot", "208")`.

### equals: comparing content

`==` on two references asks one question: do they point to the **same object**? Two objects built with the same values are still two objects.

```java
Personne p1 = new Personne("Ali", 22);
Personne p2 = new Personne("Ali", 22);
p1 == p2;          // false: two different objects
p1.equals(p2);     // false by default, true once equals is overridden
```

The course gives a standard, safe way to write `equals`, in four steps:

```java
@Override
public boolean equals(Object o) {
    if (this == o) return true;                                  // 1. same object
    if (o == null || getClass() != o.getClass()) return false;   // 2. null or another class
    Personne p = (Personne) o;                                   // 3. cast
    return age == p.age && nom.equals(p.nom);                    // 4. compare the fields
}
```

Look at the parameter: it is `Object o`, not `Personne p`. With `Personne` as the parameter type, you would write an overload, not an override, and collections would never call it. `@Override` catches this mistake for you.

Inside step 4, compare primitive fields with `==` and object fields, like a `String`, with `equals`.

<details><summary>Check yourself (course example): after <code>p1 = p3;</code>, what do <code>p1 == p3</code> and <code>p1.equals(p2)</code> give, if p1 and p2 were both Ali, 22, and p3 is Mohamed, 21?</summary>

`p1 == p3` is `true`: both variables now point to the same object. `p1.equals(p2)` is now `false`, because `p1` is Mohamed. The Ali object it used to point to is no longer reachable from `p1`.

</details>

### Collections: List and Set

A **collection** is an object that holds a group of other objects. Unlike an array, it grows and shrinks by itself. Java defines the kinds of collection as interfaces, with ready-made classes behind them, in the package `java.util`.

<figure class="fig">
<svg viewBox="0 0 340 431" role="img" aria-label="Lists and sets in java.util">
<rect class="f-box" x="0.5" y="2" width="339" height="40.75" rx="9"/>
<text class="f-c f-b f-l" x="14" y="27.6">Collection</text>
<rect class="f-a" x="24.5" y="50.75" width="315" height="62" rx="9"/>
<text class="f-c f-b f-l" x="38" y="76.4">List</text>
<text class="f-xs f-l" x="38" y="98.2">ordered, duplicates allowed</text>
<path class="f-conn" d="M12,42.75 V81.75 H24.5"/>
<rect class="f-box" x="48.5" y="120.75" width="291" height="40.75" rx="9"/>
<text class="f-c f-l" x="62" y="146.4">ArrayList</text>
<path class="f-conn" d="M36,112.75 V141.125 H48.5"/>
<rect class="f-box" x="48.5" y="169.5" width="291" height="40.75" rx="9"/>
<text class="f-c f-l" x="62" y="195.1">Vector</text>
<path class="f-conn" d="M36,112.75 V189.875 H48.5"/>
<rect class="f-box" x="48.5" y="218.25" width="291" height="40.75" rx="9"/>
<text class="f-c f-l" x="62" y="243.9">LinkedList</text>
<path class="f-conn" d="M36,112.75 V238.625 H48.5"/>
<rect class="f-g" x="24.5" y="267" width="315" height="62" rx="9"/>
<text class="f-c f-b f-l" x="38" y="292.6">Set</text>
<text class="f-xs f-l" x="38" y="314.4">no duplicates</text>
<path class="f-conn" d="M12,42.75 V298 H24.5"/>
<rect class="f-box" x="48.5" y="337" width="291" height="40.75" rx="9"/>
<text class="f-c f-l" x="62" y="362.6">HashSet</text>
<path class="f-conn" d="M36,329 V357.375 H48.5"/>
<rect class="f-box" x="48.5" y="385.75" width="291" height="40.75" rx="9"/>
<text class="f-c f-l" x="62" y="411.4">TreeSet</text>
<path class="f-conn" d="M36,329 V406.125 H48.5"/>
</svg>
</figure>
<p class="caption">Pick the interface for the behaviour, then the class for the speed.</p>

| | `List` | `Set` |
| --- | --- | --- |
| Order | kept, each element has an index | no index |
| Duplicates | allowed | refused: `add` returns `false` |
| Classes | `ArrayList`, `Vector`, `LinkedList` | `HashSet` (fast, no order), `TreeSet` (sorted) |

All collections share the same main methods: `add`, `remove`, `contains`, `size`, `isEmpty` and `clear`.

`contains` and `remove(Object)` find the element with `equals`. If your class does not override `equals`, a new object with the same values is never found: `contains` returns `false`. `HashSet` also uses a second method, `hashCode()`. The course does not cover it, but if you put your own objects in a `HashSet`, override `hashCode()` together with `equals`, for example `return nom.hashCode();`.

### ArrayList, the list you will use most

An `ArrayList` works like an array that grows by itself. Its type in angle brackets says what it holds.

```java
import java.util.ArrayList;

ArrayList<String> noms = new ArrayList<>();
noms.add("Sami");          // [Sami]
noms.add(0, "Ines");       // [Ines, Sami]: insert at index 0
noms.add("Sami");          // [Ines, Sami, Sami]: duplicates are allowed
noms.get(0);               // "Ines"
noms.indexOf("Sami");      // 1: the first match
noms.set(0, "Lina");       // [Lina, Sami, Sami]: replace
noms.remove("Sami");       // [Lina, Sami]: removes the first match only
noms.size();               // 2
```

Compared with an array: the size is `size()`, not `length`; you read with `get(i)`, not `[i]`; and adding never runs out of room.

`ArrayList` and `Vector` are fast to read by index. `LinkedList` is slower for that, but better for adding at the start or removing in the middle.

`Vector` also keeps older method names, which last year's chapter 6 slides use (the 2026 chapter 6 slides are not out yet). The same list, run for real:

```java
Vector<String> v = new Vector<>();
v.addElement("1");
v.addElement("2");
v.addElement("3");
v.insertElementAt("abc", 2);     // insert at index 2
System.out.println(v);           // [1, 2, abc, 3]
v.setElementAt("isimm", 2);      // replace index 2
System.out.println(v);           // [1, 2, isimm, 3]
v.elementAt(1);                  // "2", like get(1)

Enumeration<String> e = v.elements();
while (e.hasMoreElements()) {
    System.out.print(e.nextElement() + " ");   // 1 2 isimm 3
}
```

`Enumeration` is the old form of `Iterator`: `hasMoreElements()` plays the part of `hasNext()`, and `nextElement()` the part of `next()`. Both lists also have `lastIndexOf(x)`, the last position of `x`, next to `indexOf(x)`, the first.

### Walking through a collection

The for-each loop works on every collection:

```java
for (String n : noms) {
    System.out.println(n);
}
```

An **iterator** does the same thing step by step: `hasNext()` asks if there is another element, and `next()` returns it and moves on. Its advantage is `remove()`, which deletes the element just returned.

```java
Iterator<String> it = noms.iterator();
while (it.hasNext()) {
    if (it.next().startsWith("S")) {
        it.remove();          // safe
    }
}
```

Do not call `noms.remove(...)` inside a for-each loop over `noms`. The loop notices that the list changed under it and throws a `ConcurrentModificationException`. Use the iterator's `remove()` instead.

### Wrapper classes

A collection holds objects only, so `ArrayList<int>` does not compile. Each primitive type has an object version, its **wrapper**:

| Primitive | Wrapper |
| --- | --- |
| `int` | `Integer` |
| `double` | `Double` |
| `boolean` | `Boolean` |
| `char` | `Character` |

Java converts between the two for you. This is called autoboxing:

```java
ArrayList<Integer> notes = new ArrayList<>();
notes.add(12);               // the int 12 becomes an Integer
int n = notes.get(0) + 1;    // and back to int: n is 13
```

Wrappers also hold useful static methods and constants: `Integer.parseInt("12")` gives the `int` 12, `Double.parseDouble("2.5")` gives 2.5, and `Integer.MAX_VALUE` is 2147483647. `Integer.MIN_VALUE`, the smallest `int`, is -2147483648.

One trap: on an `ArrayList<Integer>`, `remove(1)` removes the element at **index** 1, because `remove(int)` takes an index. To remove the **value** 1, write `remove(Integer.valueOf(1))`.

<details><summary>Check yourself: <code>list</code> holds <code>[10, 20, 30]</code>. What does it hold after <code>list.remove(1)</code>?</summary>

`[10, 30]`. The `1` is read as an index, so the second element, 20, is removed.

</details>

### String

A `String` is an object, and it is **immutable**: once created, it never changes. Methods like `toUpperCase()` build and return a new string.

```java
String s = "Bonjour";
s.toUpperCase();         // returns "BONJOUR", but the result is lost
System.out.println(s);   // Bonjour
s = s.toUpperCase();     // keep the result
```

The methods you need most, with `s = "Bonjour"`:

| Call | Result | Meaning |
| --- | --- | --- |
| `s.length()` | `7` | number of characters |
| `s.charAt(0)` | `'B'` | character at an index, from 0 |
| `s.substring(3)` | `"jour"` | from index 3 to the end |
| `s.substring(0, 3)` | `"Bon"` | from 0 up to 3, without index 3 |
| `s.indexOf('j')` | `3` | first position, or `-1` if absent |
| `s.equals("Bonjour")` | `true` | same characters |
| `"abc".compareTo("abd")` | negative | alphabetical order: before |

`compareTo` returns a negative number, zero, or a positive number, depending on whether the string comes before, is equal to, or comes after the other one.

**Compare strings with `equals`, never with `==`.** `new String("oui") == "oui"` is `false`, because they are two objects. `equals` gives `true`.

Because a string never changes, `r += i` in a loop builds a new string at every turn. To build text in many steps, use `StringBuilder` (or `StringBuffer`), which changes one object in place:

```java
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 3; i++) {
    sb.append(i).append(';');
}
String resultat = sb.toString();   // "0;1;2;"
```

### Math

`Math` holds only static methods and constants, so you never create a `Math` object.

| Call | Result |
| --- | --- |
| `Math.sqrt(16)` | `4.0` |
| `Math.pow(2, 10)` | `1024.0` |
| `Math.abs(-7)` | `7` |
| `Math.max(3, 9)`, `Math.min(3, 9)` | `9`, `3` |
| `Math.round(2.5)`, `Math.floor(2.7)`, `Math.ceil(2.1)` | `3`, `2.0`, `3.0` |
| `Math.random()` | a `double` from 0.0 up to (but not including) 1.0 |
| `Math.PI` | `3.141592653589793` |

`sqrt` and `pow` return a `double`, even for whole results. `Math.sqrt(-1)` does not throw an exception: it returns `NaN`, "not a number".

**A random whole number.** `Math.random()` returns a `double` that can be 0.0 but never 1.0. To get a die from 1 to 6, stretch, cut, then shift:

```java
int de = (int) (Math.random() * 6) + 1;
```

`Math.random() * 6` lies between 0.0 and 5.999..., the cast `(int)` cuts it to 0, 1, 2, 3, 4 or 5, and `+ 1` gives 1 to 6. Check both ends: 0.0 gives 1, and 0.999 gives `(int) 5.994 + 1 = 6`.

The brackets matter. `(int) Math.random() * 6 + 1` always gives 1. The cast applies to `Math.random()` alone, which is below 1, so it becomes 0, and `0 * 6 + 1 = 1`.

The general formula for a whole number from `min` to `max` is:

```java
int n = (int) (Math.random() * (max - min + 1)) + min;
```

TP 5 (exercise 1) uses this in a class `De` whose method `jeter()` stores a new face between 1 and 6.

### Dates with LocalDate

The class `LocalDate`, in the package `java.time`, holds a date with no time of day. It handles month lengths, leap years and the change of year for you.

```java
import java.time.LocalDate;

LocalDate d = LocalDate.of(2026, 12, 28);
LocalDate retour = d.plusDays(7);
System.out.println(d);         // 2026-12-28
System.out.println(retour);    // 2027-01-04
```

| Call | Meaning |
| --- | --- |
| `LocalDate.now()` | today's date, read from the computer's clock |
| `LocalDate.of(year, month, day)` | a given date; months go from 1 to 12 |
| `d.plusDays(n)` | a **new** date, `n` days later |
| `d.getDayOfMonth()`, `d.getMonthValue()`, `d.getYear()` | the parts, as `int` |
| `d.isBefore(e)`, `d.isAfter(e)`, `d.equals(e)` | compare two dates |

Like a `String`, a `LocalDate` never changes. `d.plusDays(7);` on its own line computes a new date and throws it away. Keep the result: `d = d.plusDays(7);`.

**A correction to the TP sheet.** TP 5 writes `of(int j, int m, int a)` and `plusDay(int nbDays)`. The real Java methods are `of(year, month, day)`, with the **year first**, and `plusDays` with an "s". With the TP's order, `LocalDate.of(28, 12, 2026)` asks for day 2026 of month 12 of year 28 and throws a `DateTimeException`.

**The TP 5 Date class.** The TP asks for a class `Date` with three `int` fields, a "classic" constructor and an "automatic" one that takes today's date:

```java
import java.time.LocalDate;

public class Date {
    private int j;
    private int m;
    private int a;

    public Date(int j, int m, int a) {      // classic
        this.j = j;
        this.m = m;
        this.a = a;
    }

    public Date() {                         // automatic: today
        LocalDate aujourdhui = LocalDate.now();
        j = aujourdhui.getDayOfMonth();
        m = aujourdhui.getMonthValue();
        a = aujourdhui.getYear();
    }

    public Date ajouterJours(int n) {
        LocalDate d = LocalDate.of(a, m, j).plusDays(n);   // year first
        return new Date(d.getDayOfMonth(), d.getMonthValue(), d.getYear());
    }

    @Override
    public String toString() {
        return j + "/" + m + "/" + a;
    }
}
```

`ajouterJours` converts the three fields into a `LocalDate`, lets it do the arithmetic, then copies the answer into a new `Date`. `new Date(28, 12, 2026).ajouterJours(7)` prints `4/1/2027`, and `new Date(27, 2, 2026).ajouterJours(2)` prints `1/3/2026`.

With this class, the reader from the lesson on classes and objects can return the due date, as the TP asks:

```java
public Date emprunter(Livre l) {
    if (!l.isDisponible() || nbEmpruntes == listeLivresEmpruntes.length) {
        return null;                       // no loan, so no return date
    }
    listeLivresEmpruntes[nbEmpruntes] = l;
    nbEmpruntes++;
    l.preter(this);
    return new Date().ajouterJours(7);     // due back in 7 days
}

public Livre[] livresEmpruntes() {
    Livre[] res = new Livre[nbEmpruntes];  // exactly the filled places
    for (int i = 0; i < nbEmpruntes; i++) {
        res[i] = listeLivresEmpruntes[i];
    }
    return res;
}
```

`livresEmpruntes` copies only the filled places, so the caller gets an array with no `null` at the end.

### Worked example: a class list

**Task.** Keep the students of a class in a list. Each `Etudiant` has a name and an average. Print the list, compute the class average, check whether a student is in the list by name, then remove every student below 10.

**Step 1: the class, with `toString` and `equals`.** Two students are the same student when they have the same name.

```java
public class Etudiant {
    private String nom;
    private double moyenne;

    public Etudiant(String nom, double moyenne) {
        this.nom = nom;
        this.moyenne = moyenne;
    }

    public double getMoyenne() { return moyenne; }

    @Override
    public String toString() {
        return nom + " (" + moyenne + ")";
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Etudiant e = (Etudiant) o;
        return nom.equals(e.nom);
    }
}
```

**Step 2: fill and print the list.** `println` on the list calls each element's `toString()`.

```java
ArrayList<Etudiant> classe = new ArrayList<>();
classe.add(new Etudiant("Sami", 12.0));
classe.add(new Etudiant("Ines", 15.5));
classe.add(new Etudiant("Omar", 8.5));
System.out.println(classe);    // [Sami (12.0), Ines (15.5), Omar (8.5)]
```

**Step 3: the class average.**

```java
double somme = 0;
for (Etudiant e : classe) {
    somme += e.getMoyenne();
}
System.out.println("Moyenne : " + somme / classe.size());   // Moyenne : 12.0
```

**Step 4: search by name.** The object passed to `contains` is new, but `equals` compares names, so it is found.

```java
System.out.println(classe.contains(new Etudiant("Ines", 0)));   // true
```

Without the `equals` override, this line would print `false`.

**Step 5: remove the students below 10, safely.**

```java
Iterator<Etudiant> it = classe.iterator();
while (it.hasNext()) {
    if (it.next().getMoyenne() < 10) {
        it.remove();
    }
}
System.out.println(classe);    // [Sami (12.0), Ines (15.5)]
```

**Check the result.** (12 + 15.5 + 8.5) / 3 = 36 / 3 = 12.0, and only Omar is below 10, so two students remain.

### Common mistakes

- **Comparing strings with `==`.** It compares references. Use `equals`.
- **Not overriding `equals`.** Then `contains` and `remove` never find an equal-looking object.
- **Writing `equals(Personne p)` instead of `equals(Object o)`.** That is an overload, and collections ignore it.
- **Forgetting the result of a `String` method.** `s.trim();` alone changes nothing; write `s = s.trim();`.
- **Removing from a list inside a for-each loop over it.** Use an iterator and its `remove()`.
- **`list.remove(1)` on a list of `Integer`.** It removes index 1, not the value 1.
- **Using `length` on a list.** It is `size()` for collections, `length()` for strings, and `length` for arrays.

### In one sentence

Override `toString` and `equals` from `Object`, keep groups in an `ArrayList` or a `Set`, wrap primitives to store them, and compare strings with `equals`.

## Learn (beginner)

This version starts from zero. Java comes with ready-made classes that you use in every program: `Object`, `String`, `Math`, the wrappers like `Integer`, the lists, and the dates. You do not write these classes, you only call their methods. Each step shows one of them, with the few methods that exams and TPs use.

### What you will be able to do

After this lesson you can:

1. write `toString()` and `equals()` for your own class;
2. compare two strings correctly, and use the main `String` methods;
3. get a random whole number from 1 to 6, like the TP 5 dice;
4. store numbers and objects in an `ArrayList`, and walk through it;
5. tell a `List` from a `Set`;
6. build a date, add days to it, and read it back, like the TP 5 library.

### Step 1: Object, the parent of every class

Every class has a parent, even when you write no `extends`. At the very top is the class `Object`. So every object you create already has the methods of `Object`.

Two of them matter most:

| Method | What it does if you do not rewrite it |
| --- | --- |
| `toString()` | gives the class name, `@`, and a code, like `Voiture@15db9742` |
| `equals(Object o)` | asks "same object?", exactly like `==` |

Both defaults are almost useless. So you usually rewrite (override) them in your class.

<details><summary>Try it: class Chat has no extends. Does it have a toString() method?</summary>

Yes. With no `extends`, its parent is `Object`, and it inherits `toString()` from it.

</details>

### Step 2: toString, an object that describes itself

Override `toString()` to return a readable text:

```java
public class Voiture {
    private String marque;
    private String modele;

    public Voiture(String marque, String modele) {
        this.marque = marque;
        this.modele = modele;
    }

    @Override
    public String toString() {
        return "Voiture [Marque = " + marque + ", Modèle = " + modele + "]";
    }
}
```

You almost never call `toString()` by name. Java calls it for you in two places:

| You write | Java does |
| --- | --- |
| `System.out.println(v);` | prints `v.toString()` |
| `"Ma voiture : " + v` | glues `v.toString()` to the text |

With `v = new Voiture("Peugeot", "208")`, both show `Voiture [Marque = Peugeot, Modèle = 208]`.

<details><summary>Try it: without the toString() above, what would println(v) show?</summary>

Something like `Voiture@15db9742`: the class name, `@`, and a code that changes from run to run.

</details>

### Step 3: equals, comparing what is inside

`==` on two objects asks: "do both arrows lead to the **same object**?" Two objects built with the same values are still two objects.

```java
Personne p1 = new Personne("Ali", 22);
Personne p2 = new Personne("Ali", 22);
```

| Test | Result | Why |
| --- | --- | --- |
| `p1 == p2` | `false` | two different objects |
| `p1.equals(p2)` without an override | `false` | the default `equals` does the same as `==` |
| `p1.equals(p2)` with the override below | `true` | it compares the name and the age |

The course gives a safe recipe in four lines. Copy its shape for any class:

```java
@Override
public boolean equals(Object o) {
    if (this == o) return true;                                  // 1. the same object
    if (o == null || getClass() != o.getClass()) return false;   // 2. nothing, or another class
    Personne p = (Personne) o;                                   // 3. treat o as a Personne
    return age == p.age && nom.equals(p.nom);                    // 4. compare the fields
}
```

Line by line:

1. If it is the very same object, it is equal to itself.
2. If `o` is `null`, or a different class (a `Chien` is never equal to a `Personne`), the answer is no.
3. The parameter is an `Object`, so we cast it to `Personne` to reach its fields.
4. Compare each field: numbers with `==`, objects like `String` with `equals`.

The parameter **must** be `Object o`. If you write `equals(Personne p)`, it is a new method with the same name (overloading), and lists will never use it.

<details><summary>Try it: in line 4, why nom.equals(p.nom) and not nom == p.nom?</summary>

`nom` is a `String`, which is an object. `==` would ask "same object?". `equals` asks "same letters?", which is what we want.

</details>

### Step 4: String, text that never changes

A `String` is an object. Once created, it **never changes**. A method like `toUpperCase()` makes a **new** string and gives it back.

```java
String s = "Bonjour";
s.toUpperCase();          // makes "BONJOUR", but nobody keeps it
System.out.println(s);    // Bonjour
s = s.toUpperCase();      // keep the new string
System.out.println(s);    // BONJOUR
```

The methods you need, with `s = "Bonjour"`. Positions start at 0:

| Call | Result | Meaning |
| --- | --- | --- |
| `s.length()` | `7` | how many characters |
| `s.charAt(0)` | `'B'` | the character at position 0 |
| `s.substring(3)` | `"jour"` | from position 3 to the end |
| `s.substring(0, 3)` | `"Bon"` | from 0 up to 3, **without** position 3 |
| `s.indexOf('j')` | `3` | where `'j'` first appears; `-1` if absent |
| `s.equals("Bonjour")` | `true` | same letters |
| `"abc".compareTo("abd")` | a negative number | `"abc"` comes before `"abd"` in alphabetical order |

**Compare strings with `equals`, never with `==`.** `new String("oui") == "oui"` gives `false`: two different objects. `new String("oui").equals("oui")` gives `true`.

To build a long text bit by bit, use a `StringBuilder`. It is a string you can change in place:

```java
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 3; i++) {
    sb.append(i).append(';');
}
String resultat = sb.toString();   // "0;1;2;"
```

<details><summary>Try it: s = "Monastir". What are s.length(), s.charAt(2) and s.substring(0, 4)?</summary>

`8`, `'n'` and `"Mona"`. Positions go M=0, o=1, n=2, and `substring(0, 4)` stops before position 4.

</details>

### Step 5: Math, a toolbox of static methods

`Math` holds only `static` methods and constants. You never write `new Math()`; you call `Math.method(...)`.

| Call | Result |
| --- | --- |
| `Math.sqrt(16)` | `4.0` |
| `Math.pow(2, 10)` | `1024.0` |
| `Math.abs(-7)` | `7` |
| `Math.max(3, 9)`, `Math.min(3, 9)` | `9`, `3` |
| `Math.round(2.5)` | `3` |
| `Math.floor(2.7)`, `Math.ceil(2.1)` | `2.0`, `3.0` |
| `Math.PI` | `3.141592653589793` |

`sqrt` and `pow` always give a `double`, even for whole answers: `4.0`, not `4`.

<details><summary>Try it: what type is Math.pow(3, 2), and what does it print?</summary>

It is a `double`, so it prints `9.0`.

</details>

### Step 6: Math.random, and a die from 1 to 6

`Math.random()` gives a decimal number picked by chance, from 0.0 up to 1.0. It can be 0.0, but **never** 1.0. For example, 0.4172.

A die needs a whole number from 1 to 6. Build it in three moves:

| Move | Code | Possible values |
| --- | --- | --- |
| 1. stretch | `Math.random() * 6` | from 0.0 up to 5.999... |
| 2. cut the decimals | `(int) (Math.random() * 6)` | 0, 1, 2, 3, 4 or 5 |
| 3. shift by one | `(int) (Math.random() * 6) + 1` | 1, 2, 3, 4, 5 or 6 |

Check the two ends. The smallest random value is 0.0, giving `(int) 0.0 + 1 = 1`. The largest is just under 1, like 0.999, giving `(int) 5.994 + 1 = 5 + 1 = 6`.

**The trap is the brackets.** `(int) Math.random() * 6 + 1` always gives **1**. The cast acts first on `Math.random()` alone, which is below 1, so it becomes 0. Then 0 × 6 + 1 = 1.

The general rule: a whole number from `min` to `max` is `(int) (Math.random() * (max - min + 1)) + min`.

<details><summary>Try it: write the line for a whole number from 1 to 100.</summary>

`(int) (Math.random() * 100) + 1`. The stretch gives 0 to 99.99..., the cast gives 0 to 99, and the shift gives 1 to 100.

</details>

### Step 7: wrappers, a box around a number

Some tools, like lists, only hold **objects**. But `int` and `double` are not objects. So each simple type has an object twin, called its **wrapper**:

| Simple type | Wrapper |
| --- | --- |
| `int` | `Integer` |
| `double` | `Double` |
| `boolean` | `Boolean` |
| `char` | `Character` |

Java puts the number in its box and takes it out for you. This is called **autoboxing**:

```java
Integer boite = 12;      // the int 12 goes into an Integer
int n = boite + 1;       // and comes back out: n is 13
```

Wrappers also hold handy `static` methods:

| Call | Result |
| --- | --- |
| `Integer.parseInt("12")` | the `int` 12 |
| `Double.parseDouble("2.5")` | the `double` 2.5 |
| `Integer.MAX_VALUE` | 2147483647, the largest `int` |

`Integer.parseInt("abc")` throws a `NumberFormatException`: "abc" is not a number.

<details><summary>Try it: what does Integer.parseInt("7") + 1 give? And "7" + 1?</summary>

`8`: the text becomes the number 7, then 1 is added. `"7" + 1` gives the text `"71"`: with a `String`, `+` glues.

</details>

### Step 8: ArrayList, an array that grows by itself

An array has a fixed size. An `ArrayList` grows and shrinks as you add and remove. It lives in `java.util`, so import it. The type it holds goes in angle brackets.

```java
import java.util.ArrayList;

ArrayList<String> noms = new ArrayList<>();
noms.add("Sami");
noms.add(0, "Ines");
noms.add("Sami");
```

Follow the list after each line:

| Line | List after it |
| --- | --- |
| `noms.add("Sami");` | `[Sami]` |
| `noms.add(0, "Ines");` | `[Ines, Sami]`: inserted at position 0 |
| `noms.add("Sami");` | `[Ines, Sami, Sami]`: repeats are allowed |
| `noms.set(0, "Lina");` | `[Lina, Sami, Sami]`: replaced |
| `noms.remove("Sami");` | `[Lina, Sami]`: only the first match goes |

Reading it: `noms.get(0)` gives `"Lina"`, `noms.size()` gives `2`, `noms.indexOf("Sami")` gives `1`, and `noms.contains("Ali")` gives `false`.

Array and list side by side:

| | Array | `ArrayList` |
| --- | --- | --- |
| create | `String[] t = new String[10];` | `ArrayList<String> l = new ArrayList<>();` |
| size | `t.length` (fixed) | `l.size()` (changes) |
| read | `t[i]` | `l.get(i)` |
| write | `t[i] = x;` | `l.set(i, x);` |
| add | impossible when full | `l.add(x);` |

A list cannot hold `int`, only objects. So write `ArrayList<Integer>`, and autoboxing does the rest:

```java
ArrayList<Integer> notes = new ArrayList<>();
notes.add(12);
notes.add(15);
int total = notes.get(0) + notes.get(1);    // 27
```

**One trap:** on a list of `Integer`, `notes.remove(1)` removes the item at **position** 1, not the value 1. To remove the value 1, write `notes.remove(Integer.valueOf(1))`.

`contains` and `remove(object)` find items with `equals`. So for your own classes, they only work if you wrote `equals` (Step 3).

<details><summary>Try it: list holds [10, 20, 30]. What does it hold after list.remove(1)?</summary>

`[10, 30]`. The `1` is read as a position, so the second item, 20, is removed.

</details>

### Step 9: walking through a list

The for-each loop reads every item in order:

```java
for (String n : noms) {
    System.out.println(n);
}
```

**Never remove items inside a for-each loop over the same list.** Java notices the list changed under it and throws a `ConcurrentModificationException`.

To remove while walking, use an **iterator**. It walks the list one step at a time, and its own `remove()` is safe:

```java
Iterator<String> it = noms.iterator();
while (it.hasNext()) {
    String n = it.next();
    if (n.startsWith("S")) {
        it.remove();
    }
}
```

| Method | Meaning |
| --- | --- |
| `it.hasNext()` | is there another item? |
| `it.next()` | give me the next item, and move on |
| `it.remove()` | remove the item that `next()` just gave |

<details><summary>Try it: why does the loop use it.remove() and not noms.remove(n)?</summary>

`noms.remove(n)` would change the list behind the iterator's back, which throws a `ConcurrentModificationException`. `it.remove()` changes the list in a way the iterator knows about.

</details>

### Step 10: List or Set?

`ArrayList` is one kind of **collection**: an object that holds a group of objects. Java has two main kinds:

| | `List` | `Set` |
| --- | --- | --- |
| order | kept; each item has a position | no positions |
| repeats | allowed | refused |
| classes | `ArrayList`, `LinkedList`, `Vector` | `HashSet`, `TreeSet` (kept sorted) |

```java
HashSet<String> villes = new HashSet<>();
villes.add("Sousse");   // true: added
villes.add("Sousse");   // false: already there
villes.size();          // 1
```

All collections share `add`, `remove`, `contains`, `size`, `isEmpty` and `clear`.

Use a list when order or repeats matter, like the marks of one student. Use a set when each item must appear once, like the cities a student has visited.

If you put your own objects in a `HashSet`, override `hashCode()` together with `equals()`. The course does not cover `hashCode()`. A simple version is `return nom.hashCode();`.

<details><summary>Try it: you add 4, 7, 4, 9 to a HashSet of Integer. What is its size?</summary>

3. The second 4 is refused, because a set keeps each value once.

</details>

### Step 11: LocalDate, working with dates

TP 5 asks you to compute the return date of a borrowed book. Java's class `LocalDate`, in `java.time`, does the date arithmetic for you, including the end of months and years.

```java
import java.time.LocalDate;

LocalDate d = LocalDate.of(2026, 12, 28);
LocalDate retour = d.plusDays(7);
System.out.println(d);         // 2026-12-28
System.out.println(retour);    // 2027-01-04
```

| Call | Meaning |
| --- | --- |
| `LocalDate.now()` | today's date, from the computer's clock |
| `LocalDate.of(year, month, day)` | a given date |
| `d.plusDays(7)` | a **new** date, 7 days later |
| `d.getDayOfMonth()`, `d.getMonthValue()`, `d.getYear()` | the day, month and year as `int` |
| `d.isBefore(other)`, `d.isAfter(other)` | compare two dates |

Two warnings:

1. The TP sheet writes `of(int j, int m, int a)` and `plusDay`. Java's real names are `of(year, month, day)`, **year first**, and `plusDays` with an "s".
2. Like a `String`, a `LocalDate` never changes. `d.plusDays(7);` alone does nothing useful: keep the result.

TP 5 asks for its own `Date` class with three `int` fields, built on top of `LocalDate`:

```java
import java.time.LocalDate;

public class Date {
    private int j;
    private int m;
    private int a;

    public Date(int j, int m, int a) {
        this.j = j;
        this.m = m;
        this.a = a;
    }

    public Date() {
        LocalDate aujourdhui = LocalDate.now();
        j = aujourdhui.getDayOfMonth();
        m = aujourdhui.getMonthValue();
        a = aujourdhui.getYear();
    }

    public Date ajouterJours(int n) {
        LocalDate d = LocalDate.of(a, m, j).plusDays(n);
        return new Date(d.getDayOfMonth(), d.getMonthValue(), d.getYear());
    }

    @Override
    public String toString() {
        return j + "/" + m + "/" + a;
    }
}
```

- The first constructor is the "classic" one: you give the day, month and year.
- The second is the "automatic" one: it reads today's date.
- `ajouterJours` turns the three fields into a `LocalDate` (year first!), adds the days, and copies the result back into a new `Date`.

`new Date(28, 12, 2026).ajouterJours(7)` prints `4/1/2027`. The year changed by itself.

<details><summary>Try it: what does LocalDate.of(2026, 2, 27).plusDays(2) give?</summary>

`2026-03-01`. February 2026 has 28 days, so two days after the 27th is the 1st of March.

</details>

### Exam recipe: which "length" do I write?

| Thing | Write |
| --- | --- |
| an array `t` | `t.length` (no brackets) |
| a `String s` | `s.length()` |
| a list or set `l` | `l.size()` |

### Exam recipe: a random whole number

1. Count how many values are possible: `n = max - min + 1`.
2. Write `(int) (Math.random() * n) + min`.
3. Check the brackets: the multiplication must be **inside** the cast's brackets.
4. Check the two ends: random 0.0 gives `min`; random 0.999 gives `max`.

### Exam-style exercise, solved slowly

**Task (TP 5, exercise 1).** Write a class `De` (a die). When it is created, it already has a value. `jeter()` throws it and stores the new value, using `Math.random()`. `getValue()` returns the value. Then write a program that throws two dice as many times as the user asks, shows both values each time, and says whether the player won: they win when both dice show the same value.

**Decision 1: the field.** A die only needs to remember its current value: one `private int`.

**Decision 2: the constructor.** "When it is created, it already has a value." The easiest way: the constructor throws the die once, by calling `jeter()`.

**Decision 3: jeter.** Use the formula from Step 6, with 6 possible values starting at 1.

```java
public class De {
    private int valeur;

    public De() {
        jeter();
    }

    public void jeter() {
        valeur = (int) (Math.random() * 6) + 1;
    }

    public int getValue() {
        return valeur;
    }
}
```

**Decision 4: the number of throws.** "As many times as the user asks" means reading a number from the keyboard, with a `Scanner` (seen in the Java basics lesson).

**Decision 5: the loop.** For each turn, throw both dice, show both values, then compare them. The values are `int`, so `==` is the right comparison here. We also count the wins.

```java
import java.util.Scanner;

public class JeuDeuxDes {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Combien de lancers ? ");
        int n = sc.nextInt();

        De d1 = new De();
        De d2 = new De();
        int gagnes = 0;

        for (int i = 1; i <= n; i++) {
            d1.jeter();
            d2.jeter();
            System.out.print("Lancer " + i + " : " + d1.getValue() + " et " + d2.getValue());
            if (d1.getValue() == d2.getValue()) {
                System.out.println(" -> gagné");
                gagnes++;
            } else {
                System.out.println(" -> perdu");
            }
        }
        System.out.println("Parties gagnées : " + gagnes + " sur " + n);
    }
}
```

**Check the result.** The values come from chance, so each run is different. One real run, where the user typed 4:

```text
Combien de lancers ? 4
Lancer 1 : 4 et 4 -> gagné
Lancer 2 : 2 et 1 -> perdu
Lancer 3 : 5 et 4 -> perdu
Lancer 4 : 3 et 6 -> perdu
Parties gagnées : 1 sur 4
```

What you can check in any run:

- every value is between 1 and 6;
- "gagné" appears exactly when the two values are equal;
- the last number matches how many "gagné" lines there are.

There are 36 possible pairs and 6 of them are doubles, so a player wins about 1 time in 6.

### Remember this

- Every class inherits from `Object`. Override `toString()` to describe the object and `equals(Object o)` to compare content.
- Compare strings and objects with `equals`, numbers with `==`.
- A `String` never changes. Keep the result: `s = s.trim();`.
- `Math` methods are static. `sqrt` and `pow` give a `double`.
- A die: `(int) (Math.random() * 6) + 1`, with the multiplication inside the brackets.
- Lists hold objects: use `Integer`, not `int`. `size()`, `get(i)`, `add(x)`.
- Remove while walking a list only through an iterator.
- `LocalDate.of(year, month, day)`, year first. `plusDays` gives a new date.

## Key points

- `Object` is the root. Override `toString` and `equals`.
- `==` compares references. `equals` compares content when overridden.
- `List` allows duplicates and keeps order. `Set` forbids duplicates.
- `ArrayList` and `Vector` are fast for index access. `LinkedList` is better for inserting in the middle.
- `HashSet` is fast and unordered. `TreeSet` is sorted.
- Wrapper classes turn primitives into objects.
- `String` is immutable. Compare with `equals`.
- `println(obj)` and `"text" + obj` call `toString()` for you.
- `equals` takes an `Object` parameter: check `this == o`, then `null` and `getClass()`, cast, compare fields.
- `contains` and `remove` rely on `equals`.
- Remove while looping with an iterator's `remove()`, not the list's.
- Build text in a loop with `StringBuilder`.
- `Math` has only static methods: `sqrt`, `pow`, `abs`, `max`, `random`, `PI`.

## Cards

Q: Which class do all classes inherit from?
A: `java.lang.Object`.

Q: `==` versus `equals`?
A: `==` compares references. `equals` compares content, if it is overridden.

Q: What does `contains` use to compare?
A: The `equals` method.

Q: List versus Set?
A: A List keeps order and allows duplicates. A Set forbids duplicates.

Q: HashSet versus TreeSet?
A: `HashSet` is fast and unordered. `TreeSet` keeps the elements sorted.

Q: Why does `ArrayList` need wrapper classes?
A: It holds objects only, so `int` becomes `Integer`.

Q: What does `hasNext()` do?
A: It tells whether the iterator has another element.

Q: Is `String` mutable?
A: No, it is immutable. Methods return new strings.

Q: What does `Math.sqrt(16)` return?
A: `4.0`.

Q: What does the default `toString()` of `Object` return?
A: The class name, `@`, then a hash code in hexadecimal, like `Voiture@15db9742`.

Q: When does Java call `toString()` for you?
A: When you print the object with `println`, and when you join it to a string with `+`.

Q: What are the four steps of the course's `equals` method?
A: Return true if `this == o`; return false if `o` is null or of another class; cast `o`; compare the fields.

Q: Why use the iterator's `remove()` instead of `list.remove()` in a loop?
A: Changing the list inside a for-each loop throws a `ConcurrentModificationException`. The iterator's `remove()` is safe.

Q: `remove(1)` on an `ArrayList<Integer>`: index or value?
A: Index. To remove the value 1, write `remove(Integer.valueOf(1))`.

Q: Why use `StringBuilder` to build text in a loop?
A: Each `+=` on a `String` creates a new string. A `StringBuilder` changes one object in place.

Q: On a `Vector`, what replaces `hasNext()` and `next()` with an `Enumeration`?
A: `hasMoreElements()` and `nextElement()`, on the `Enumeration` given by `v.elements()`.

## Quiz

### `new String("a") == new String("a")` gives:
- [ ] `true`
- [x] `false`
- [ ] A compile error
> They are two different objects. Use `equals` to compare content.

### You add two equal `Cercle` objects to a `HashSet` and `Cercle` does not override `equals`. How many does it hold?
- [ ] 1
- [x] 2
- [ ] 0
> The default `equals` compares references, so they look different.

### Which collection forbids duplicates?
- [ ] `ArrayList`
- [ ] `LinkedList`
- [x] `HashSet`
> A `Set` holds each element at most once.

### `String s = "abc"; s.toUpperCase(); System.out.println(s);` prints:
- [x] `abc`
- [ ] `ABC`
- [ ] An error
> Strings are immutable. The result of `toUpperCase()` was thrown away.

### `Voiture` does not override `toString()`. What does `System.out.println(v)` print?
- [ ] Nothing
- [ ] The values of the fields
- [x] Something like `Voiture@15db9742`
> The default `toString()` of `Object` gives the class name, `@` and a hash code.

### `list` holds `[10, 20, 30]` as an `ArrayList<Integer>`. What is left after `list.remove(1)`?
- [ ] `[20, 30]`
- [x] `[10, 30]`
- [ ] `[10, 20, 30]`
> `remove(int)` takes an index, so the element at index 1 goes.

### What does `"Bonjour".substring(0, 3)` return?
- [x] `"Bon"`
- [ ] `"Bonj"`
- [ ] `"jour"`
> The end index, 3, is not included.

### You remove an element with `list.remove(x)` inside `for (String x : list)`. What happens?
- [ ] It works normally
- [ ] Compile error
- [x] Usually a `ConcurrentModificationException`
> The loop sees that the list changed under it. Use an iterator's `remove()`.

## Practice

1. Override `equals` so that two `Personne` objects with the same name are equal.
   <details><summary>Solution</summary>

   ```java
   @Override
   public boolean equals(Object o) {
       if (!(o instanceof Personne)) return false;
       return name.equals(((Personne) o).name);
   }
   ```

   </details>

2. Print all elements of an `ArrayList<String>` named `list` with an iterator.
   <details><summary>Solution</summary>

   ```java
   Iterator<String> it = list.iterator();
   while (it.hasNext()) System.out.println(it.next());
   ```

   </details>

3. Course example: write `equals` for a `Personne` with a `nom` (String) and an `age` (int), following the four steps. Then give the output of:

   ```java
   Personne p1 = new Personne("Ali", 22);
   Personne p2 = new Personne("Ali", 22);
   Personne p3 = new Personne("Mohamed", 21);
   System.out.println(p1 == p2);
   System.out.println(p1.equals(p2));
   System.out.println(p1.equals(p3));
   p1 = p3;
   System.out.println(p1 == p3);
   ```

   <details><summary>Solution</summary>

   ```java
   @Override
   public boolean equals(Object o) {
       if (this == o) return true;
       if (o == null || getClass() != o.getClass()) return false;
       Personne p = (Personne) o;
       return age == p.age && nom.equals(p.nom);
   }
   ```

   The output is `false`, `true`, `false`, `true`. `p1` and `p2` are two objects with the same content. After `p1 = p3`, both variables point to the same object.

   </details>

4. TP 6, exercise 2: give `Document` (a `titre` and an `anneePublication`) a `toString()`. Then give `Livre extends Document` (with an `auteur`) a `toString()` that reuses the parent's.
   <details><summary>Solution</summary>

   ```java
   public class Document {
       protected String titre;
       protected int anneePublication;
       public Document(String titre, int anneePublication) {
           this.titre = titre;
           this.anneePublication = anneePublication;
       }
       @Override
       public String toString() {
           return titre + " (" + anneePublication + ")";
       }
   }

   public class Livre extends Document {
       private String auteur;
       public Livre(String titre, int annee, String auteur) {
           super(titre, annee);
           this.auteur = auteur;
       }
       @Override
       public String toString() {
           return super.toString() + ", de " + auteur;
       }
   }
   ```

   In a `Document[]` loop, `System.out.println(d)` then prints each object with its own `toString()`, chosen by its real type.

   </details>

5. What does this print?

   ```java
   TreeSet<String> noms = new TreeSet<>();
   noms.add("Sami");
   noms.add("Ines");
   noms.add("Omar");
   System.out.println(noms.add("Ines"));
   System.out.println(noms + " " + noms.size());
   ```

   <details><summary>Solution</summary>

   `false`, then `[Ines, Omar, Sami] 3`. "Ines" is already in the set, so the second `add` refuses it and returns `false`. A `TreeSet` keeps its elements sorted.

   </details>

6. TP 5, exercise 1: write a class `De` for a die. A new die already has a value. `jeter()` throws the die and stores a value from 1 to 6, and `getValue()` returns it.
   <details><summary>Solution</summary>

   ```java
   public class De {
       private int valeur;

       public De() {
           jeter();                 // a new die already shows a face
       }

       public void jeter() {
           valeur = (int) (Math.random() * 6) + 1;
       }

       public int getValue() {
           return valeur;
       }
   }
   ```

   The constructor calls `jeter()`, so the "a new die has a value" rule and the dice formula live in one place. Thrown 10,000 times, the values stay between 1 and 6.

   </details>

7. What does this print? `LocalDate d = LocalDate.of(2026, 1, 31); d.plusDays(1); System.out.println(d);`
   <details><summary>Solution</summary>

   `2026-01-31`. A `LocalDate` never changes: `plusDays(1)` returns a new date, and this line throws it away. Write `d = d.plusDays(1);` to get `2026-02-01`.

   </details>
