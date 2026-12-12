---
id: core-classes
title: Object, collections, String and Math
lang: en
minutes: 30
tags: [java, chapter-6, collections, string]
prereqs: [inheritance-polymorphism]
sources:
  - title: Chapitre 3, exemple equals()
    url: https://github.com/akilelkamel/POO-Java/blob/main/ExemplesDeCours/ch3/TestMethodeEquals.java
---

## Learn

### The class Object

Every class inherits from `Object`. Three methods matter most:

- `toString()`: a text description of the object. Override it to print nicely.
- `equals(Object o)`: compares content. By default it only compares references, like `==`. Override it.
- `getClass()`: the real type of the object.

```java
Personne p1 = new Personne("Ahmed");
Personne p2 = new Personne("Ahmed");
p1 == p2        // false: two different objects
p1.equals(p2)   // true, once equals compares the names
```

### Collections

A **collection** is an object that holds a group of objects. Java gives interfaces and ready-made classes.

- `List`: keeps order, allows duplicates. Classes: `ArrayList`, `Vector`, `LinkedList`.
- `Set`: no duplicates. Classes: `HashSet` (fast, no order), `TreeSet` (sorted).

Main methods: `add`, `remove`, `contains`, `isEmpty`, `size`, `clear`.

`contains` and `remove` use `equals`. If your class does not override `equals`, two equal-looking objects are treated as different.

An **iterator** walks a collection: `hasNext()`, `next()`, `remove()`.

### ArrayList

It behaves like an array that grows by itself. It holds objects, not primitives.

```java
ArrayList<String> names = new ArrayList<>();
names.add("Sami");
names.add(0, "Ines");     // insert at index 0
String first = names.get(0);
```

`LinkedList` is slower for index access but better for adding at the start or removing in the middle.

### Wrapper classes

Primitives have object versions: `Integer`, `Double`, `Boolean`, `Character`, and so on. They let you store numbers in collections and parse text: `Integer.parseInt("12")`.

### String

`String` objects are **immutable**: a method like `toUpperCase()` returns a new string. Use `equals` to compare content. Use `StringBuffer` or `StringBuilder` when you build text in many steps.

Useful methods: `length`, `charAt`, `substring`, `indexOf`, `equals`, `compareTo`, `toUpperCase`.

### Math

Static methods and constants, no object needed: `Math.sqrt(x)`, `Math.pow(a, b)`, `Math.abs(x)`, `Math.max(a, b)`, `Math.random()`, `Math.PI`.

### Common mistakes

- Comparing strings with `==`.
- Not overriding `equals`, then wondering why `contains` returns false.

## Learn (beginner)

### Object is the grandparent

All classes come from `Object`, so all objects can answer `toString()` and `equals()`. The built-in answers are not very useful, so we override them.

### Two ways to say "equal"

`==` asks: "are these the same box?"

`equals` asks: "do these boxes hold the same thing?" Two sheets of paper with the same text are `equals` but not `==`.

Without an override, `equals` behaves like `==`. That is why `contains` fails on objects you wrote yourself.

### Collections are bags

- A **List** is a numbered line of people. Order matters, and the same person can stand twice.
- A **Set** is a club membership list. Nobody can join twice.

`ArrayList` is the default list. `HashSet` is the default set.

### Iterator: a finger on the list

An iterator is a finger moving along the collection. Ask `hasNext()` to see if there is another one. Ask `next()` to take it and move on.

### Wrappers

A list cannot hold a raw `int`. So Java wraps it in an `Integer` object, like putting a coin in an envelope. Java does this wrapping for you most of the time.

### Strings do not change

A `String` is like text carved in stone. `s.toUpperCase()` does not change `s`. It gives you a new stone. Save the result: `s = s.toUpperCase();`.

### Mistakes students make

- Writing `if (a == "yes")`. Write `a.equals("yes")`.
- Calling `Math.sqrt` on a negative number, which gives `NaN`.

### Check yourself

`==` versus `equals`?

<details><summary>Answer</summary>

`==` compares references. `equals` compares content, if it is overridden.

</details>

### In one sentence

Override `equals` and `toString`, use `ArrayList` and `HashSet` for groups, and compare strings with `equals`.

## Key points

- `Object` is the root. Override `toString` and `equals`.
- `==` compares references. `equals` compares content when overridden.
- `List` allows duplicates and keeps order. `Set` forbids duplicates.
- `ArrayList` and `Vector` are fast for index access. `LinkedList` is better for inserting in the middle.
- `HashSet` is fast and unordered. `TreeSet` is sorted.
- Wrapper classes turn primitives into objects.
- `String` is immutable. Compare with `equals`.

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
