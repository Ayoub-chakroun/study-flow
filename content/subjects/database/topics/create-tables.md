---
id: create-tables
title: Creating tables with CREATE TABLE
lang: en
minutes: 30
tags: [database, chapter-2, ddl]
prereqs: [relational-model]
sources:
  - title: TP 1, LDD
    url: https://drive.google.com/file/d/1-cRYNc2BxgB1YhYhhBuvHu1d0jc-AROp/view
  - title: TP 2, création des tables et modifications
    url: https://drive.google.com/file/d/1PWf9uHQOTE5SvN-kBdgTzzTPk27Mfz3N/view
---

## Learn

`CREATE TABLE` builds a table: its name, its columns, their types, and the rules each column must follow.

```sql
CREATE TABLE Student (
  id    INT PRIMARY KEY,
  name  VARCHAR(50),
  age   INT,
  city  VARCHAR(50)
);
```

Each column line is `name type [DEFAULT value] [NULL | NOT NULL] [constraint]`. A comma separates the columns.

### Main types

| Type | Holds | Example |
| --- | --- | --- |
| `INT`, `NUMBER(p)` | Whole numbers | 42 |
| `NUMBER(p,s)`, `DECIMAL(p,s)` | Decimals: p digits in total, s after the point | `NUMBER(8,3)` holds 12345.678 |
| `FLOAT` | Floating point number | 3.14 |
| `CHAR(n)` | Text of fixed length n | `CHAR(1)` for 'N' |
| `VARCHAR(n)`, `VARCHAR2(n)` | Text up to n characters | 'Karim' |
| `DATE`, `TIMESTAMP` | A date, or date and time | 2026-01-15 |
| `BLOB` | Binary data such as an image | a photo |

```mermaid
flowchart LR
  C["CREATE TABLE name"] --> K1["column + type"] --> K2["constraints"] --> K3["closing );"]
```

<p class="caption">Plan each column as: name, type, then its rules.</p>

### Constraints

| Constraint | Rule |
| --- | --- |
| `NOT NULL` | The value is required |
| `UNIQUE` | No two rows share the value |
| `PRIMARY KEY` | Unique and not null, identifies the row |
| `FOREIGN KEY ... REFERENCES` | Must match a key in another table |
| `CHECK (condition)` | The condition must be true |

A constraint can be written on the column (a column constraint) or after all columns (a table constraint). Give it a name with `CONSTRAINT name` so you can drop it later.

```sql
CREATE TABLE Store (
  NumStore NUMBER(6) PRIMARY KEY,
  Address  VARCHAR(30),
  Surface  NUMBER(7,3)
);

CREATE TABLE Product (
  NumProd  NUMBER(6) PRIMARY KEY,
  DesProd  VARCHAR(15) UNIQUE,
  Color    CHAR,
  Weight   NUMBER(8,3),
  QtyStock NUMBER(7,3),
  QtyMin   NUMBER(7,3),
  NumStore NUMBER(6) REFERENCES Store(NumStore),
  CONSTRAINT ck_weight CHECK (Weight >= 0),
  CONSTRAINT ck_qty    CHECK (QtyStock >= QtyMin),
  CONSTRAINT ck_color  CHECK (Color IN ('N', 'G', 'B'))
);
```

A table with a primary key of several columns needs a table constraint:

```sql
CREATE TABLE OrderLine (
  NumOrder NUMBER(8),
  NumProd  NUMBER(6),
  Qty      NUMBER(7,3),
  CONSTRAINT pk_orderline PRIMARY KEY (NumOrder, NumProd)
);
```

The CHECK condition can use a comparison, `BETWEEN a AND b` or `IN (list)`.

<details><summary>Check yourself: write a CHECK so that a quantity stays between 0 and 1000</summary>

`CONSTRAINT ck_qty CHECK (QtyStock BETWEEN 0 AND 1000)`

</details>

### Common mistakes

- Creating the table with the foreign key before the table it points to exists. Create the parent table first.
- Using a column constraint for a key of several columns. It must be a table constraint.
- Forgetting a comma between columns, or leaving one before the closing bracket.

## Learn (beginner)

### Before you type: plan the table

A table is like a form with boxes. Before you build it, decide three things for each box: its name, what kind of value goes in, and what rules apply.

For a student: an `id` (a whole number, unique), a `name` (text), an `age` (a number).

### The basic command

```sql
CREATE TABLE Student (
  id   INT PRIMARY KEY,
  name VARCHAR(50),
  age  INT
);
```

Read it from the top. `CREATE TABLE Student` says what to build. Inside the brackets, each line is one column. We write the name first, then its type. The last column has no comma after it.

### Choosing a type

The type tells the database what the box may contain.

- A whole number like an id: `INT`.
- A price with 3 decimals: `NUMBER(10,3)`. The first number is the total digits, the second is the digits after the point.
- A short word: `VARCHAR(50)`. It holds up to 50 characters.
- A single letter: `CHAR(1)`.
- A birth date: `DATE`.

`VARCHAR(50)` is like a notebook line that can hold up to 50 letters. `CHAR(1)` is a single square for one letter.

### Adding rules (constraints)

Rules stop wrong data from entering.

1. `NOT NULL`: the box cannot stay empty.
2. `UNIQUE`: no two rows can have the same value, like two products with the same name.
3. `PRIMARY KEY`: unique and not empty. It identifies the row.
4. `CHECK`: the value must pass a test, such as a weight that is at least 0.
5. `REFERENCES`: the value must exist in another table. This is the foreign key.

### Worked example: a product that lives in a store

We have two tables. Store comes first, because Product will point to it.

```sql
CREATE TABLE Store (
  NumStore NUMBER(6) PRIMARY KEY,
  Address  VARCHAR(30)
);

CREATE TABLE Product (
  NumProd  NUMBER(6) PRIMARY KEY,
  DesProd  VARCHAR(15),
  Weight   NUMBER(8,3),
  NumStore NUMBER(6),
  CONSTRAINT fk_product_store FOREIGN KEY (NumStore) REFERENCES Store(NumStore),
  CONSTRAINT ck_weight CHECK (Weight >= 0)
);
```

1. Store has a primary key `NumStore`.
2. Product has its own primary key `NumProd`.
3. `fk_product_store` says each product's `NumStore` must be an existing store.
4. `ck_weight` refuses a negative weight.

Notice that we gave names to the constraints. A name lets us find and remove the rule later.

<details><summary>Check yourself: why must Store be created before Product?</summary>

Product points to Store with a foreign key. A table cannot point to something that does not exist yet.

</details>

### A key made of two columns

An order line is identified by the order and the product together. Neither alone is unique. We list both in a table constraint:

```sql
CREATE TABLE OrderLine (
  NumOrder NUMBER(8),
  NumProd  NUMBER(6),
  Qty      NUMBER(7,3),
  CONSTRAINT pk_orderline PRIMARY KEY (NumOrder, NumProd)
);
```

### Column or table constraint?

A **column constraint** sits on the same line as the column. A **table constraint** comes after all the columns. They do the same job. The only rule: a key made of several columns must be a table constraint.

### Mistakes students make

- Creating Product before Store.
- Forgetting a comma between two columns.
- Writing a comma after the last column.
- Writing a key of two columns as a column constraint.

### In one sentence

CREATE TABLE lists each column with its type, and adds constraints (NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK) to keep the data valid.

## Key points

- `CREATE TABLE name (column type constraints, ...)`.
- Common types: `NUMBER(p,s)`, `INT`, `CHAR(n)`, `VARCHAR(n)`, `DATE`.
- `PRIMARY KEY` means unique and not null. A key with several columns is a table constraint.
- `FOREIGN KEY (col) REFERENCES table(col)` links two tables. Create the parent first.
- `CHECK` can use a comparison, `BETWEEN` or `IN`.
- Name your constraints with `CONSTRAINT name`.

## Cards

Q: Syntax to create a table?
A: `CREATE TABLE name (col1 type [constraint], col2 type, ...);`

Q: `NUMBER(8,3)` means?
A: 8 digits in total, 3 of them after the decimal point.

Q: Difference between CHAR(n) and VARCHAR(n)?
A: CHAR is a fixed length of n. VARCHAR is variable, up to n characters.

Q: Which constraint forbids empty values?
A: `NOT NULL`

Q: Which constraint forbids duplicates but is not the key?
A: `UNIQUE`

Q: Column-level foreign key syntax?
A: `col type REFERENCES other_table(col)`

Q: Table-level foreign key syntax?
A: `CONSTRAINT name FOREIGN KEY (col) REFERENCES other_table(col)`

Q: A primary key made of two columns, where is it written?
A: As a table constraint: `CONSTRAINT pk PRIMARY KEY (a, b)`

Q: Three things a CHECK condition can use?
A: A comparison operator, `BETWEEN a AND b`, or `IN (list)`.

## Quiz

### Which type stores a product price with 3 decimals, up to 10 digits?
- [ ] `CHAR(10)`
- [x] `NUMBER(10,3)`
- [ ] `DATE`
> NUMBER(p,s) has p digits in total and s after the point.

### A key made of NumOrder and NumProd must be written as:
- [ ] A column constraint on NumOrder
- [x] A table constraint `PRIMARY KEY (NumOrder, NumProd)`
- [ ] Two separate primary keys
> A table has one primary key. When it uses several columns, it goes in a table constraint.

### What does this do? `CHECK (Color IN ('N', 'G', 'B'))`
- [x] It only allows the colours N, G or B
- [ ] It creates three columns
- [ ] It deletes other colours
> CHECK refuses any value that does not satisfy the condition.

### Why create Store before Product?
- [ ] Alphabetical order
- [x] Product's foreign key points to Store
- [ ] Store is smaller
> A foreign key needs the referenced table to exist.

## Practice

1. Create `University(CodeU, NameU, AddressU, CityU)` and `Professor(CodeP, NameP, Specialty, #CodeU)`, with the constraints at column level.
   <details><summary>Solution</summary>

   ```sql
   CREATE TABLE University (
     CodeU    NUMBER(6) PRIMARY KEY,
     NameU    VARCHAR(50),
     AddressU VARCHAR(100),
     CityU    VARCHAR(50)
   );

   CREATE TABLE Professor (
     CodeP     NUMBER(6) PRIMARY KEY,
     NameP     VARCHAR(50),
     Specialty VARCHAR(50),
     CodeU     NUMBER(6) REFERENCES University(CodeU)
   );
   ```

   University comes first because Professor references it.

   </details>
2. Add a rule so that a note is between 0 and 20 in a table `Registration(idStudent, idCourse, note)`.
   <details><summary>Solution</summary>

   ```sql
   CONSTRAINT ck_note CHECK (note BETWEEN 0 AND 20)
   ```

   Put it after the columns, or add it later with ALTER TABLE.

   </details>
