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

### From a text to a class diagram

Exam questions give a short text and ask for the class diagram. You turn words into diagram parts with a fixed method.

| In the text | In the diagram |
| --- | --- |
| A noun with its own data (client, flight, stand) | a class |
| A simple value (name, date, price, surface) | an attribute |
| A verb that links two nouns (rents, owns, works on) | an association |
| "made of", "contains" | aggregation or composition |
| "is a", "there are two kinds of" | generalisation |
| "we can compute", "we can open" | an operation |

Stay inside the text. The 2026 exam says it plainly: give only the classes, associations, attributes, multiplicities, operations and constraints that the statement names.

### Reading multiplicity from a sentence

Each sentence gives one end of an association. Put yourself on one object and count the objects of the other class.

| Sentence | Multiplicity on the far end |
| --- | --- |
| "exactly one", "belongs to one" | `1` |
| "may have no ... and at most one" | `0..1` |
| "several", "zero or more" | `*` (same as `0..*`) |
| "at least one", "is made of several" | `1..*` |
| "8 forwards" | `8` |

Take "an employee may have no office and at most one". From one employee you see `0..1` office, so `0..1` goes next to `Office`. From one office you see `0..*` employees, so `0..*` goes next to `Employee`.

<details><summary>Check yourself: "a flight has one departure airport". Which multiplicity, and at which end?</summary>

`1`, written next to `Airport`. From one flight you see exactly one departure airport. At the `Flight` end write `*`, since many flights leave the same airport.

</details>

### Association class or ordinary class

Use an **association class** when the data belongs to the link between two objects, not to either object. A grade belongs to a student and a subject together.

An association class allows only **one link per pair** of objects. A person has at most one job in a given company, so `Job` can be an association class between `Person` and `Company`.

When the same pair can be linked several times, use an **ordinary class** with two associations. A client can rent the same car many times, so `Rental` is a normal class linked to `Client` and to `Car`.

```mermaid
classDiagram
  class Job {
    position
    salary
    startDate
    endDate
  }
  Person "0..*" -- "0..*" Company : employee / employer
  Job .. Person
  Job .. Company
```

<p class="caption">In UML the dashed line of an association class touches the middle of the association. Mermaid cannot draw that, so here it touches both classes.</p>

Asked for the same model "without an association class"? Make `Job` an ordinary class with `Person "1" -- "0..*" Job` and `Company "1" -- "0..*" Job`. Then add the constraint `{unique (person, company)}` to keep one job per pair.

### Reflexive associations and roles

A **reflexive** association links a class to itself. A country borders other countries, and an employee manages other employees.

Both ends are the same class, so give each end a **role** name: `manager` and `subordinate`. Write the multiplicity on each end as usual.

### Ternary or binary associations

A **ternary** (n-ary) association links three classes at once. It is drawn as a diamond joined to the three classes. Use it when a fact needs all three: "company C assigned employee E to project P".

Splitting it into binary associations loses information. "C employs E", "C runs P" and "E works on P" no longer say which company made the assignment. In the exam, say this sentence when they ask for both versions.

### Constraints the exam asks for

A **constraint** is a rule in braces, written next to the element it limits.

| Constraint | Where | Meaning |
| --- | --- | --- |
| `{ordered}` | association end | the linked objects are in order (stopovers, works of a writer) |
| `{xor}` | between two associations | an object takes part in only one of them (tenant xor owner) |
| `{overlapping}` | generalisation | an object can be in several subclasses (amphibious vehicle) |
| `{disjoint}` | generalisation | one subclass at most (the default) |
| `{complete}` | generalisation | no other subclass exists |
| `{unique (a, b)}` | class | one object per pair (a, b) |

### Shared attributes go up

When two classes share attributes, move the shared part into a parent class. In the 2026 DS, `Collaborateur` and `Gestionnaire` both had an id, name, email and password. They go into an abstract `User`, and each child keeps only its own attributes.

A class can have two parents. This is **multiple inheritance**. An amphibious vehicle is both a land vehicle and a sea vehicle, so it inherits from both.

```mermaid
classDiagram
  Vehicle <|-- LandVehicle
  Vehicle <|-- SeaVehicle
  LandVehicle <|-- Amphibious
  SeaVehicle <|-- Amphibious
```

<p class="caption">Two triangles above Amphibious: it inherits from both parents. Add {overlapping} to the first level.</p>

<details><summary>Check yourself: "an individual is either the tenant or the owner of their flat". How do you draw it?</summary>

Two associations between `Individual` and `Flat`, roles `tenant` and `owner`, joined by a dashed line marked `{xor}`. The person takes part in one of them only.

</details>

### From class diagram to relational schema

Some questions also ask for the **relational schema**: the database tables. Four rules cover the exam.

1. Each class becomes a table. Its identifier is the primary key (underlined).
2. One-to-many: put the key of the "one" side as a foreign key (`#`) in the "many" side.
3. Many-to-many: make a new table whose primary key is the pair of foreign keys. An association class adds its attributes to that table.
4. Inheritance: one table per class. The child's key is both primary key and foreign key to the parent.

Example: `Repair "*" -- "1" Mechanic` and `Mechanic "*" -- "*" Skill` give `Mechanic(idMec, name)`, `Repair(idRep, #idMec)`, `Skill(idSkill, label)` and `Has(#idMec, #idSkill)`.

### Worked example: an online shop

**Task.** A client places orders. An order has a date and a status, and it contains several products, each with a quantity. A product has a reference, a name and a price, and belongs to one category. Clients are private or business clients; a business client has a tax number. Give the class diagram, then the relational schema.

**Step 1: find the classes.** Nouns with their own data: `Client`, `Order`, `Product`, `Category`. "Private or business" gives two subclasses: `PrivateClient` and `BusinessClient`.

**Step 2: find the attributes.** `Order(date, status)`, `Product(reference, name, price)`, `Category(label)`, `BusinessClient(taxNumber)`. The shared client data (name, email) goes up into `Client`, which is abstract.

**Step 3: find the associations.** A client places zero or more orders, and an order has one client. A product belongs to one category, and a category has many products.

**Step 4: place the quantity.** The quantity belongs to the pair (order, product), and each product appears once per order. So it lives in the association class `OrderLine`.

```mermaid
classDiagram
  class Client {
    <<abstract>>
    name
    email
  }
  class BusinessClient {
    taxNumber
  }
  class Order {
    date
    status
  }
  class Product {
    reference
    name
    price
  }
  class OrderLine {
    quantity
  }
  Client <|-- PrivateClient
  Client <|-- BusinessClient
  Client "1" -- "0..*" Order : places
  Order "0..*" -- "1..*" Product : contains
  OrderLine .. Order
  OrderLine .. Product
  Product "0..*" -- "1" Category : belongs to
```

<p class="caption">An order contains 1..* products: an empty order is not an order.</p>

**Step 5: the relational schema.**

- `Client(idClient, name, email)`
- `PrivateClient(#idClient)` and `BusinessClient(#idClient, taxNumber)`
- `Category(idCat, label)`
- `Product(reference, name, price, #idCat)`
- `Order(idOrder, date, status, #idClient)`
- `OrderLine(#idOrder, #reference, quantity)`, primary key the pair

**Check the result.** Every noun of the text is a class or an attribute. Every verb is an association with both multiplicities. The many-to-many link became its own table, and the quantity sits in it.

### Common mistakes

- **Putting the quantity in `Order` or in `Product`.** It belongs to the pair, so it goes in an association class or an ordinary linking class.
- **Using an association class when the same pair repeats.** A client renting the same car twice needs an ordinary `Rental` class.
- **Writing the multiplicity at the wrong end.** The number next to class B answers "how many B for one A?".
- **Using composition when parts live alone.** A stand rented by a bookshop survives without it, so that link is a plain association.
- **Repeating parent attributes in the child.** A subclass inherits them. Write them once, in the parent.
- **Adding classes the text never names.** Model the statement, not your idea of the system.
- **Writing a linked object as an attribute.** "The client of the order" or "the plane of the flight" is an association, not an attribute. The teacher's class TD corrections always draw it as a line.
- **Using a string for a fixed list of values.** Sex, or a role that is "pilot or flight attendant", becomes an `<<enumeration>>` class with its values, used as the type of the attribute.

### In one sentence

Turn nouns into classes, values into attributes, verbs into associations with a multiplicity at each end, and put the data of a link in an association class.

## Learn (beginner)

### What you will be able to do

- Read a class box and its visibility signs.
- Write the right multiplicity at each end of an association.
- Choose between association, aggregation, composition and inheritance.
- Draw a class diagram from a short exam text, with an association class when needed.
- Turn a class diagram into a relational schema.

### Step 1: a class is a blueprint

A **class** is a blueprint for similar things. `Student` is a class. Amira and Karim are two **objects** of that class, also called **instances**.

A class is drawn as a box with three parts. Top: the name. Middle: the **attributes**, the data each object keeps. Bottom: the **operations**, what each object can do.

```mermaid
classDiagram
  class Student {
    -name : String
    -birthDate : Date
    +enrol(course)
  }
```

Line by line: the box is named `Student`. Each student keeps a name and a birth date. Each student can `enrol` in a course. The `-` means only the class itself sees the attribute; `+` means everybody can call the operation.

<details><summary>Try it: is "Tunis" a class or an attribute in "a stand has a location and a surface"?</summary>

Neither: there is no "Tunis" in the text. The class is `Stand`, and `location` and `surface` are attributes. A value like "Tunis" would be the content of an attribute for one object.

</details>

### Step 2: an association is a lasting link

An **association** is a line between two classes. It says that their objects know each other for a while, like a client and their orders. Write the verb on the line: `places`.

At each end you write a **multiplicity**: how many objects of that class are linked to one object of the other class.

| Written | Read as |
| --- | --- |
| `1` | exactly one |
| `0..1` | none or one |
| `*` | any number, zero included |
| `1..*` | at least one |

```mermaid
classDiagram
  Client "1" -- "0..*" Order : places
```

Line by line: stand on one client and look right. You see zero or more orders, so `0..*` is next to `Order`. Stand on one order and look left. You see exactly one client, so `1` is next to `Client`.

<details><summary>Try it: "a car has one owner, a person can own several cars". Where does each number go?</summary>

`1` next to `Person`, `*` next to `Car`. From one car you see one person. From one person you see many cars. The number always sits next to the class being counted.

</details>

### Step 3: data that belongs to a link

Some data belongs to neither class alone. A student's grade is for one subject. Put it in Student and you do not know which subject. Put it in Subject and you do not know which student.

The grade belongs to the pair. We draw an **association class**: a class joined by a dashed line to the association.

```mermaid
classDiagram
  class Grade {
    value
  }
  Student "0..*" -- "1..*" Subject : takes
  Grade .. Student
  Grade .. Subject
```

Line by line: students take subjects, many to many. `Grade` hangs on that link and holds the value. There is one grade per (student, subject) pair.

<details><summary>Try it: a member borrows the same book several times over the years. Can `Loan` be an association class?</summary>

No. An association class allows only one link per pair. The same (member, book) pair repeats here, so `Loan` must be an ordinary class linked to `Member` and to `Book`.

</details>

### Step 4: "made of": aggregation and composition

When one class is made of others, the line gets a **diamond** on the side of the whole.

- **Aggregation**, hollow diamond: the parts can exist alone or be shared. A team and its players.
- **Composition**, filled diamond: each part belongs to one whole and dies with it. A book fair and its stands.

```mermaid
classDiagram
  BookFair "1" *-- "1..*" Stand
  Library "1" o-- "0..*" Book
```

Line by line: the fair is made of at least one stand, and the stands disappear with the fair. The library holds books, but a book still exists if the library closes.

<details><summary>Try it: a circle and its centre point. Aggregation or composition?</summary>

Composition. The centre belongs to one circle only, and it has no meaning without that circle.

</details>

### Step 5: "is a": inheritance

When the text says "there are two kinds of", use **inheritance** (generalisation). The parent keeps what is shared. Each child adds its own data. The hollow triangle points to the parent.

```mermaid
classDiagram
  class Player {
    <<abstract>>
    name
  }
  Player <|-- Forward
  Player <|-- Back
```

Line by line: every player has a name. A forward is a player, and so is a back. `Player` is **abstract**: no player is "just a player", each one is a forward or a back.

<details><summary>Try it: a collaborator has an id, a name and an office; a manager has an id, a name and an access level. What do you draw?</summary>

An abstract parent `User(id, name)`, and two children: `Collaborator(office)` and `Manager(accessLevel)`. Writing id and name in each child is the mistake to avoid.

</details>

### Step 6: from classes to tables

The **relational schema** lists the database tables. A **primary key** identifies a row and is underlined. A **foreign key** points to another table and is marked `#`.

1. Each class gives a table.
2. One-to-many: the "many" side gets the foreign key.
3. Many-to-many: a new table whose key is the two foreign keys.

For `Client "1" -- "0..*" Order`: `Client(idClient, name)` and `Order(idOrder, date, #idClient)`. Many orders point to one client, so the key goes in `Order`.

<details><summary>Try it: tables for "a mechanic has several skills, a skill is held by several mechanics"?</summary>

`Mechanic(idMec, name)`, `Skill(idSkill, label)` and `Has(#idMec, #idSkill)`. The link is many to many, so it gets its own table, keyed by the pair.

</details>

### Exam recipe: class diagram from a text

1. Underline the nouns. Those with their own data become classes.
2. Circle the simple values. They become attributes of the class they describe.
3. For each verb between two nouns, draw an association and name it.
4. For each association, read the two sentences and write both multiplicities.
5. Data about a pair? Association class if the pair is unique, ordinary class if it repeats.
6. "Kinds of" gives inheritance; move shared attributes up. "Made of" gives a diamond.
7. Add the operations the text names, and constraints like `{ordered}` or `{xor}`.
8. Check: nothing missing from the text, nothing added that the text does not say.

### Exam recipe: with and without an association class

1. With: draw the many-to-many association and hang the class on it with a dashed line.
2. Without: make the same class ordinary, with `1` next to each old class and `0..*` next to the new class.
3. If one link per pair is allowed, add `{unique (a, b)}` to the new class.

### Exam recipe: relational schema

1. One table per class, key underlined.
2. One-to-many: foreign key on the many side.
3. Many-to-many or association class: new table, key = pair of foreign keys, plus the link's attributes.
4. Inheritance: one table per class, child key = parent key, marked `#`.

### Exam-style exercise, solved slowly

**Text.** A music school has teachers and students, who all have a name and a phone number. A teacher has a speciality. A student has a level. A course is given by one teacher, on a day and at a time, for one instrument. A student enrols in several courses; we keep the date of enrolment. An instrument has a name. Give the class diagram and the relational schema.

**Decision 1: classes.** Nouns with data: `Teacher`, `Student`, `Course`, `Instrument`. "Teachers and students, who all have a name and a phone" asks for a shared parent: `Person`, abstract.

**Decision 2: attributes.** `Person(name, phone)`, `Teacher(speciality)`, `Student(level)`, `Course(day, time)`, `Instrument(name)`.

**Decision 3: associations and multiplicities.** A course is given by one teacher; a teacher gives zero or more courses. A course is for one instrument; an instrument has zero or more courses. A student enrols in several courses; a course has several students.

**Decision 4: the enrolment date.** It belongs to the pair (student, course). A student enrols once in a given course, so `Enrolment` is an association class.

```mermaid
classDiagram
  class Person {
    <<abstract>>
    name
    phone
  }
  class Teacher {
    speciality
  }
  class Student {
    level
  }
  class Course {
    day
    time
  }
  class Instrument {
    name
  }
  class Enrolment {
    date
  }
  Person <|-- Teacher
  Person <|-- Student
  Teacher "1" -- "0..*" Course : gives
  Course "0..*" -- "1" Instrument : for
  Student "0..*" -- "1..*" Course : enrols in
  Enrolment .. Student
  Enrolment .. Course
```

<p class="caption">Read each number as "how many of this class for one object at the other end".</p>

**Decision 5: the tables.**

- `Person(idPers, name, phone)`
- `Teacher(#idPers, speciality)` and `Student(#idPers, level)`
- `Instrument(idInst, name)`
- `Course(idCourse, day, time, #idTeacher, #idInst)`: one teacher and one instrument per course, so the keys go here
- `Enrolment(#idStudent, #idCourse, date)`: the many-to-many link, keyed by the pair

**Check.** Each sentence of the text appears once in the diagram. No class was invented. The enrolment date sits on the link, not in `Student`.

### Remember this

- The multiplicity next to class B answers "how many B for one A?".
- Data of a link goes in an association class, only if each pair is linked once.
- "Is a" gives a hollow triangle to the parent; shared attributes go up.
- Filled diamond: the part dies with the whole. Hollow diamond: it survives.
- Many-to-many becomes its own table keyed by the pair.
- Model only what the text says.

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

Q: When can the data of a link NOT go in an association class?
A: When the same pair of objects can be linked several times (a client renting the same car twice). Use an ordinary class with two associations.

Q: In a one-to-many association, where does the foreign key go?
A: In the table of the "many" side.

Q: How does a many-to-many association become tables?
A: A new table whose primary key is the pair of foreign keys, plus the attributes of the link.

Q: What does `{xor}` between two associations mean?
A: An object takes part in only one of the two (tenant xor owner).

Q: What does a ternary association keep that three binary ones lose?
A: Which three objects belong together in one fact, like which company assigned which employee to which project.

Q: What is a reflexive association?
A: An association from a class to itself, with a role name at each end (manager, subordinate).

Q: How do you turn an inheritance tree into tables?
A: One table per class; the child's primary key is also a foreign key to the parent.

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

3. A hotel has rooms (number, price). A client (name, phone) books a room from one date to another. A client can book the same room again later. Give the class diagram and the relational schema.
   <details><summary>Solution</summary>

   The same (client, room) pair can repeat, so `Booking(startDate, endDate)` is an ordinary class, not an association class. `Client "1" -- "0..*" Booking` and `Room "1" -- "0..*" Booking`; `Hotel "1" *-- "1..*" Room`.

   Tables: `Hotel(idHotel, name)`, `Room(number, price, #idHotel)`, `Client(idClient, name, phone)`, `Booking(idBooking, startDate, endDate, #idClient, #number)`.

   </details>

4. An article has a title and is written by one or more authors, listed in a fixed order. An author has a name and writes several articles. Give the class diagram.
   <details><summary>Solution</summary>

   `Author "1..*" -- "0..*" Article : writes`, with `{ordered}` on the `Author` end, because the authors of an article come in a fixed order. `Article(title)`, `Author(name)`. The order could also be an attribute `rank` of an association class `Authorship`.

   </details>
