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

```mermaid
flowchart TB
  C["Collection"] --> L["List: ordered, duplicates allowed"]
  C --> S["Set: no duplicates"]
  L --> AL["ArrayList"]
  L --> V["Vector"]
  L --> LL["LinkedList"]
  S --> HS["HashSet"]
  S --> TS["TreeSet"]
```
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

Wrappers also hold useful static methods and constants: `Integer.parseInt("12")` gives the `int` 12, `Double.parseDouble("2.5")` gives 2.5, and `Integer.MAX_VALUE` is 2147483647.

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
