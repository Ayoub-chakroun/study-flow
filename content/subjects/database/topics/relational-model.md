---
id: relational-model
title: The relational model and integrity constraints
lang: en
minutes: 20
tags: [database, chapter-1, keys]
prereqs: [databases-basics]
---

## Learn

The relational model stores data in **relations**, which are tables. Edgar Codd proposed it in 1970. Oracle, MySQL, PostgreSQL and SQL Server are all built on it.

| Term | Meaning | Example |
| --- | --- | --- |
| Relation | A table | PRODUCT |
| Attribute | A column | COLOR |
| Tuple | A row, one record | (12, Chair, Red) |
| Domain | The allowed values of a column | {red, blue, grey} |
| Degree | The number of columns | 3 |

A **relation schema** names the relation and lists its attributes, like `PRODUCT(NumProd, DesProd, Color)`.

### Keys

A **primary key** is one attribute, or several, whose values identify each row uniquely. No two rows share the same key.

A **foreign key** is an attribute that holds the primary key of another table. It links the two tables. We mark it with `#`.

```
STORE(NumStore, Address, Phone)
PRODUCT(NumProd, DesProd, Color, #NumStore)
```

Here `NumStore` in PRODUCT is a foreign key. Every product must point to a store that really exists.

```mermaid
flowchart LR
  P["PRODUCT<br/>NumProd, DesProd, #NumStore"] -- "NumStore points to" --> S["STORE<br/>NumStore, Address"]
```

<p class="caption">The arrow is the foreign key. The address is stored once, in STORE.</p>

### Integrity constraints

An **integrity constraint** is a rule the DBMS checks on every change, so the data stays valid.

| Kind | What it checks | Example |
| --- | --- | --- |
| Key uniqueness | Each row has its own key | PRIMARY KEY |
| Individual | One column only | CHECK (salary BETWEEN 200 AND 10000) |
| Intra-relational | Several columns of the same table | stock at least threshold |
| Inter-relational | Columns of different tables | FOREIGN KEY |
| Dynamic | A change between old and new value | new salary at least old salary |

<details><summary>Check yourself: what is the degree of PRODUCT(NumProd, DesProd, Color, Weight)?</summary>

4, because it has four columns.

</details>

### Common mistakes

- Confusing degree (number of columns) with the number of rows.
- Forgetting that a foreign key must match an existing primary key value, or be empty.

## Learn (beginner)

### A table is a relation

Open a spreadsheet. A table has columns with names and rows with data. In database words, the whole table is a **relation**.

| NumProd | DesProd | Color |
| --- | --- | --- |
| 1 | Chair | Red |
| 2 | Table | Blue |
| 3 | Lamp | Red |

Each column is an **attribute**. Each row is a **tuple**. The number of columns is the **degree**. This table has degree 3.

A **domain** is the set of values a column may hold. For Color it could be {Red, Blue, Grey}. For a name it is any short text.

### Writing a schema

To describe a table without data, write its name and its columns: `PRODUCT(NumProd, DesProd, Color)`. This is the **schema**. The primary key is usually underlined in exam papers.

### The primary key

How do you tell two students named Ali apart? You give each student a number. That number is the **primary key**.

A primary key has two rules. Every value is different, and no value is empty. A key can use two columns together. Then the pair must be unique.

### The foreign key

Now add a second table, STORE. Each product sits in one store.

```
STORE(NumStore, Address, Phone)
PRODUCT(NumProd, DesProd, Color, #NumStore)
```

Instead of copying the store's address into every product, we only store its number. That number is a **foreign key**. It points to the primary key of STORE.

```mermaid
flowchart LR
  P["PRODUCT<br/>NumProd, DesProd, #NumStore"] -- "NumStore points to" --> S["STORE<br/>NumStore, Address"]
```

<p class="caption">The arrow shows the link. The address is stored once, in STORE.</p>

If you write a product with NumStore = 99 and no store 99 exists, the DBMS refuses it. That is the foreign key protecting you.

<details><summary>Check yourself: in the schema above, which column is the foreign key?</summary>

NumStore in PRODUCT, marked with #. It points to NumStore, the primary key of STORE.

</details>

### Integrity constraints

An **integrity constraint** is a rule written once. The DBMS then checks it on every insert and every update, so bad data cannot get in.

Some rules look at one column, like "salary between 200 and 10000". Some compare columns of one table. Some link two tables, like a foreign key. A last kind compares the old and new value during a change.

### Mistakes students make

- Mixing up degree (columns) and the number of rows.
- Thinking a foreign key may hold any number. It must match an existing key.
- Saying two rows can share a primary key.

### In one sentence

A table is a relation, its rows are tuples, a primary key identifies each row, and a foreign key links to another table's primary key.

## Key points

- A relation is a table, an attribute is a column and a tuple is a row.
- The degree of a relation is its number of columns.
- A primary key identifies each row uniquely.
- A foreign key is an attribute that refers to the primary key of another table.
- Integrity constraints are rules the DBMS enforces: key, individual, intra-relational, inter-relational and dynamic.

## Cards

Q: Relation, attribute and tuple?
A: A table, a column and a row.

Q: Degree of a relation?
A: The number of columns.

Q: Primary key?
A: One or more attributes whose values identify each row uniquely.

Q: Foreign key?
A: An attribute that refers to the primary key of another table.

Q: Integrity constraint?
A: A rule the DBMS checks on every change to keep the data valid.

Q: Which constraint type involves columns of different tables?
A: Inter-relational, such as FOREIGN KEY.

Q: Which constraint type compares old and new values?
A: Dynamic constraint, usually done with a trigger.

domain :: the set of allowed values for a column

## Quiz

### What is the degree of ETUDIANT(NumEt, Nom, DateNais, Adr)?
- [ ] 1
- [x] 4
- [ ] The number of students
> Degree is the number of columns.

### In PRODUCT(NumProd, DesProd, #NumStore), what is #NumStore?
- [ ] A primary key
- [x] A foreign key
- [ ] A domain
> The # marks an attribute that points to another table's primary key.

### Which is an inter-relational constraint?
- [ ] salary BETWEEN 200 AND 10000
- [x] a foreign key between two tables
- [ ] a primary key on one column
> Inter-relational means the rule links different tables.

## Practice

1. Write the schema for a CLIENT table (number, name, city) and an ORDER table (number, date) where each order belongs to one client. Mark the keys.
   <details><summary>Solution</summary>

   ```
   CLIENT(NumClient, Name, City)
   ORDER(NumOrder, OrderDate, #NumClient)
   ```

   NumClient and NumOrder are the primary keys. NumClient in ORDER is the foreign key.

   </details>
