---
id: class-diagram
title: Class diagrams
lang: en
minutes: 35
tags: [uml, class-diagram, association, inheritance]
prereqs: [use-case-diagram]
sources:
  - title: Conception Orientée Objet, chapitre 3 (diagramme de classes)
    url: https://drive.google.com/file/d/1nK_hvRkeM3KYW-YhVsHAuH8ND2P_eE01/view
  - title: TD 2 Diagramme de classes, correction
    url: https://drive.google.com/file/d/1fOxuWBtNLDUNN327FUNVwxMHOABkwn-M/view
---

## Learn

A **class diagram** shows the static structure of a system: its classes and the relations between them.

### Object and class

An **object** has an identity, a state (attribute values) and a behaviour (operations). A **class** describes a set of similar objects: same attributes, same operations. An object is an **instance** of a class.

### Class notation

A rectangle with compartments: name, attributes, operations. Optional compartments hold responsibilities and exceptions.

<figure class="fig">
<svg viewBox="0 0 340 215" role="img" aria-label="The Person class in UML">
<rect class="f-a" x="30" y="2" width="280" height="176" rx="4"/>
<text class="f-b" x="170" y="27.6">Person</text>
<path class="f-tree" d="M30,42 H310"/>
<text class="f-c f-l" x="42" y="68.2">- name : String</text>
<text class="f-c f-l" x="42" y="94.2">- birthDate : Date</text>
<text class="f-c f-l" x="42" y="120.2">/ age : int</text>
<path class="f-tree" d="M30,136 H310"/>
<text class="f-c f-l" x="42" y="162.2">+ getName() : String</text>
<text class="f-c f-b f-l" x="34" y="207.2">-</text>
<text class="f-s f-l" x="50" y="206.9">private</text>
<text class="f-c f-b f-l" x="132" y="207.2">+</text>
<text class="f-s f-l" x="148" y="206.9">public</text>
<text class="f-c f-b f-l" x="230" y="207.2">/</text>
<text class="f-s f-l" x="246" y="206.9">derived</text>
</svg>
</figure>

<p class="caption">The slash before age marks a derived attribute, computed from birthDate.</p>

- **Attribute**: `visibility name : type [= initial value]`.
- **Operation**: `visibility name(parameters) : result type`.
- **Visibility**: `+` public, `-` private, `#` protected, `~` package.
- A **derived** attribute is computed from others and is written `/name`.
- A **class attribute** or **class operation** belongs to the class and is underlined (it is `static` in Java).

### Association

An association is a lasting relation between two classes. It is bidirectional by default.

- **Multiplicity** at each end: `1`, `0..1`, `*` (0 or more), `1..*`, `m..n`.
- **Role**: the name of an end. It is needed when both ends are the same class.
- **Navigability**: an arrow shows the direction you can traverse.
- **Association class**: when the relation itself has attributes (a grade linking Student and Course).
- **Qualified association**: a qualifier attribute reduces "many" to "one".

<figure class="fig">
<svg viewBox="0 0 340 170" role="img" aria-label="Two associations with their multiplicities">
<rect class="f-a" x="4" y="2" width="112" height="44" rx="4"/>
<text class="f-b" x="60" y="29.6">Person</text>
<rect class="f-a" x="224" y="2" width="112" height="44" rx="4"/>
<text class="f-b" x="280" y="29.6">Car</text>
<path class="f-line" d="M116,24.0 H224"/>
<path class="f-line" d="M212,17.0 L223,24.0 L212,31.0"/>
<text class="f-c f-b f-l" x="124" y="17.2">1</text>
<text class="f-c f-b f-e" x="214" y="17.2">*</text>
<text class="f-s" x="170" y="43.9">owns</text>
<text class="f-xs" x="170" y="70.5">1 person, many cars</text>
<rect class="f-a" x="4" y="94" width="112" height="44" rx="4"/>
<text class="f-b" x="60" y="121.6">Student</text>
<rect class="f-a" x="224" y="94" width="112" height="44" rx="4"/>
<text class="f-b" x="280" y="121.6">Course</text>
<path class="f-line" d="M116,116.0 H224"/>
<text class="f-c f-b f-l" x="124" y="109.2">*</text>
<text class="f-c f-b f-e" x="214" y="109.2">*</text>
<text class="f-s" x="170" y="135.9">enrols</text>
<text class="f-xs" x="170" y="162.6">many students, many courses</text>
</svg>
</figure>

### Aggregation and composition

- **Aggregation** (hollow diamond): "contains", the parts can exist alone and can be shared. A directory contains files.
- **Composition** (filled diamond): a stronger aggregation. A part belongs to **one** composite and is destroyed with it. A room contains walls.

### Generalisation

A subclass **inherits** the attributes and operations of its superclass and may add its own.

<figure class="fig">
<svg viewBox="0 0 340 188" role="img" aria-label="Car, Boat and Plane inherit from Transport">
<rect class="f-a" x="105" y="2" width="130" height="44" rx="4"/>
<text class="f-b" x="170" y="29.6">Transport</text>
<path class="f-hol" d="M170,47 L180,64 L160,64 Z"/>
<path class="f-line" d="M170,64 V86 M57,86 H283 M57,86 V108 M170,86 V108 M283,86 V108"/>
<rect class="f-box" x="7" y="108" width="100" height="44" rx="4"/>
<text class="f-b" x="57" y="135.6">Car</text>
<rect class="f-box" x="120" y="108" width="100" height="44" rx="4"/>
<text class="f-b" x="170" y="135.6">Boat</text>
<rect class="f-box" x="233" y="108" width="100" height="44" rx="4"/>
<text class="f-b" x="283" y="135.6">Plane</text>
<text class="f-xs" x="170" y="180.6">the hollow triangle points to the parent class</text>
</svg>
</figure>

- By default, a generalisation is complete and disjoint (an object is in only one subclass).
- `{overlapping}` allows an object in several subclasses. `{incomplete}` says more subclasses may exist.

### Abstract classes and interfaces

- An **abstract class** has at least one abstract operation (name only). Subclasses must implement it. The name is in italics.
- An **interface** (`<<interface>>`) lists operations. A class **realises** it (dotted arrow with a triangle) and must implement them all.

### Dependency, n-ary association and notes

- **Dependency** (dotted arrow): a "uses" relation, often because a class appears as a method argument. It shows which classes may be affected by a change.
- **N-ary association**: one association linking three classes or more (Étudiant, Enseignant, Module), drawn with a diamond in the middle. Rarely used, because multiplicities get tricky.
- **Note**: a dog-eared box with a comment (constraints, technical choices), linked by a dotted line.
- Full attribute syntax: `visibility [/] name : type [multiplicity] {constraint} = default`, for example `+ couleur : int [3] {list}`.
- Full method syntax: `visibility name(direction param : type = default) : returnType {properties}`, for example `+ deplacer(in distance : int = 2) : void {abstract}`.

### Packages

A package groups related classes and is a **namespace**. Keep each package coherent and keep links between packages few.

### Common mistakes

- Putting an attribute on a relation that really needs an association class.
- Using composition when parts may live alone (use aggregation).

## Learn (beginner)

### Blueprints and links

A class diagram is a map of blueprints (classes) and how they are linked. It does not show a moment in time. It shows what could exist.

### Reading a class box

Top: the name, like `Person`. Middle: what it knows (attributes). Bottom: what it can do (operations). The sign before each name says who can see it: `+` everybody, `-` only the class.

### Multiplicity: count each side

Read it in both directions.

- "A person can own many cars": at the car end, write `*`.
- "A car has exactly one owner": at the person end, write `1`.

A trick: put yourself at one class and ask "how many of the other do I see?".

### Association class

Imagine students and courses. A student has a grade **for a course**. The grade does not belong to the student or the course alone, so it lives on the link. That is an association class.

### Aggregation versus composition

- A **library contains books**: if the library closes, the books still exist. Aggregation.
- A **house contains rooms**: if the house is destroyed, its rooms disappear. Composition.

### Inheritance: "is a"

A car **is a** means of transport. So `Car` inherits the name, age and speed of `Transport`, and adds a number of doors. `Boat` adds a number of sails. Write the shared things once, in the parent.

### Abstract classes and interfaces

- An abstract class says "I will not exist alone, but every child must be able to do this".
- An interface is a list of promises. Any class that signs it must keep all the promises.

### Mistakes students make

- Reading the multiplicity on the wrong end.
- Drawing a derived attribute as a normal one.

### Check yourself

Meaning of `+`, `-`, `#`, `~`?

<details><summary>Answer</summary>

Public, private, protected, package visibility.

</details>

### In one sentence

A class diagram shows the classes, what they hold, and how they are linked by association, containment and inheritance.

## Key points

- Class: name, attributes, operations. Visibility `+ - # ~`.
- Derived attribute `/x`. Class members are underlined.
- Association has multiplicity, roles, navigability.
- Association class holds the attributes of a relation.
- Aggregation: parts can live alone. Composition: parts die with the whole.
- Generalisation: subclasses inherit. Abstract classes cannot be instantiated.
- Interface: set of operations, realised by classes.

## Cards

Q: What does a class diagram show?
A: The classes of the system and the static relations between them.

Q: Meaning of `+`, `-`, `#`, `~`?
A: Public, private, protected, package visibility.

Q: What is a derived attribute?
A: An attribute computed from others, written with a leading `/`.

Q: What does the multiplicity `0..1` mean?
A: Optional: zero or one.

Q: What is an association class?
A: A class attached to an association to hold the attributes of the relation.

Q: Aggregation versus composition?
A: In aggregation the parts can exist alone. In composition they belong to one whole and are destroyed with it.

Q: What does an abstract class contain?
A: At least one abstract operation that the subclasses must implement.

Q: How is an interface shown?
A: With the stereotype `<<interface>>`, and a realisation arrow from the class that implements it.

Q: What does `{overlapping}` mean?
A: An object of the superclass may belong to several subclasses at once.

## Quiz

### A person owns several cars and each car has one owner. Which multiplicities?
- [ ] `1` on cars, `*` on persons
- [x] `*` at the car end, `1` at the person end
- [ ] `*` at both ends
> Each end says how many objects of that class are linked to one object of the other class.

### A house and its rooms. Which relation?
- [ ] Aggregation
- [x] Composition
- [ ] Generalisation
> Rooms do not outlive the house.

### Which sign marks a protected member?
- [ ] `-`
- [x] `#`
- [ ] `~`
> `+` public, `-` private, `#` protected, `~` package.

### Where do the attributes of a grade (Student, Course) go?
- [ ] In Student
- [ ] In Course
- [x] In an association class
> The grade belongs to the pair.

## Practice

1. Draw the classes for "a clinic has rooms, each room has a name and a capacity, patients are admitted normally or in an emergency".
   <details><summary>Solution</summary>

   Classes: `Clinic`, `Room` (name, capacity), `Patient` (superclass), with subclasses `NormalPatient` and `EmergencyPatient`. `Clinic` composes `Room` (1 to `*`). A `Room` holds `*` patients, limited by its capacity.

   </details>

2. Give the multiplicities of "a company has exactly one CEO, and a person may be CEO of several companies".
   <details><summary>Solution</summary>

   At the person end `1`, at the company end `*`. The role of the person is `CEO`.

   </details>
