---
id: relational-model
title: The relational model and integrity constraints
lang: en
minutes: 20
tags: [database, chapter-1, keys]
prereqs: [databases-basics]
---

## Learn

The relational model stores all data in **relations**, which are tables. Edgar Codd proposed it in 1970, and Oracle, MySQL, PostgreSQL and SQL Server are all built on it. Its strength is that tables are linked by values, not by hidden pointers: a department number written in an employee's row is enough to find the department.

### The vocabulary

| Term | Meaning | Example in TP 3 |
| --- | --- | --- |
| relation | a table | `DEPT` |
| attribute | a column | `LOC` |
| tuple | a row, one record | `(10, 'ACCOUNTING', 'NEW YORK')` |
| domain | the set of allowed values of a column | department numbers: whole numbers of 2 digits |
| degree | the number of columns | `DEPT` has degree 3 |
| cardinality | the number of rows | `DEPT` has cardinality 4 |

A **relation schema** gives the name and the attributes, without the data:

```text
DEPT (DEPTNO, DNAME, LOC)
SALGRADE (GRADE, LOSAL, HISAL)
EMP (EMPNO, ENAME, JOB, MGR#, HIREDATE, SAL, COMM, DEPTNO#)
```

On paper the primary key is underlined. A foreign key gets a `#`, written after the name in the TPs (`DEPTNO#`) and sometimes before it in other documents (`#DEPTNO`). Both mean the same.

Two properties follow from the definition. The order of the rows does not matter, and no two rows can be exactly the same, because a table is a **set** of tuples.

### The primary key

A **primary key** is an attribute, or a group of attributes, whose value identifies each row. Two rules, checked by the DBMS:

1. **Unique**: no two rows have the same key value.
2. **Never empty**: a key column cannot be NULL.

When one column is not enough, the key is made of several columns, a **composite key**.

In TP 1, a row of `COMMANDE (NOP, NOS, QUANTITE)` says that service `NOS` ordered a quantity of article `NOP`. One article can be ordered by several services, and one service orders several articles, so neither `NOP` nor `NOS` is unique alone. The pair `(NOP, NOS)` is.

A good key never changes and carries no meaning that could change. That is why tables use numbers such as `EMPNO` rather than names: two employees can share a name, and a name can be corrected.

### The foreign key

A **foreign key** is an attribute whose values must exist as the primary key of another table, or of the same table. It is how tables are linked.

<figure class="fig">
<svg viewBox="0 0 340 356" role="img" aria-label="EMP points to DEPT through DEPTNO">
<text class="f-c f-b f-e" x="326" y="50.2">EMP</text>
<rect class="f-box" x="14" y="58" width="312" height="120" rx="6"/>
<rect class="f-a" x="243" y="118" width="82" height="30" rx="0"/>
<rect class="f-a" x="243" y="148" width="82" height="30" rx="0"/>
<path class="f-tree" d="M14,88 H326"/>
<path class="f-tree" d="M14,118 H326"/>
<path class="f-tree" d="M14,148 H326"/>
<path class="f-tree" d="M86,58 V178"/>
<path class="f-tree" d="M170,58 V178"/>
<path class="f-tree" d="M242,58 V178"/>
<text class="f-c f-s f-b" x="50" y="77.9">EMPNO</text>
<path class="f-rule" d="M28.103125,82.0 H71.896875"/>
<text class="f-c f-s f-b" x="128" y="77.9">ENAME</text>
<text class="f-c f-s f-b" x="206" y="77.9">MGR#</text>
<text class="f-c f-s f-b" x="284" y="77.9">DEPTNO#</text>
<text class="f-c" x="50" y="108.2">7839</text>
<text class="f-c" x="128" y="108.2">KING</text>
<text class="f-c f-s" x="206" y="107.9"></text>
<text class="f-c" x="284" y="108.2">10</text>
<text class="f-c" x="50" y="138.2">7566</text>
<text class="f-c" x="128" y="138.2">JONES</text>
<text class="f-c" x="206" y="138.2">7839</text>
<text class="f-c" x="284" y="138.2">20</text>
<text class="f-c" x="50" y="168.2">7788</text>
<text class="f-c" x="128" y="168.2">SCOTT</text>
<text class="f-c" x="206" y="168.2">7566</text>
<text class="f-c" x="284" y="168.2">20</text>
<path class="f-line f-dash" d="M206,57 L206,14 L50,14 L50.0,47.0"/>
<polygon class="f-head" points="50.0,55.0 44.0,44.0 56.0,44.0"/>
<text class="f-xs f-halo" x="128" y="8.6">MGR points to EMPNO</text>
<text class="f-c f-b f-e" x="315" y="254.2">DEPT</text>
<rect class="f-box" x="25" y="262" width="290" height="90" rx="6"/>
<rect class="f-a" x="26" y="322" width="288" height="30" rx="0"/>
<path class="f-tree" d="M25,292 H315"/>
<path class="f-tree" d="M25,322 H315"/>
<path class="f-tree" d="M105,262 V352"/>
<path class="f-tree" d="M215,262 V352"/>
<text class="f-c f-s f-b" x="65" y="281.9">DEPTNO</text>
<path class="f-rule" d="M38.723749999999995,286.0 H91.27625"/>
<text class="f-c f-s f-b" x="160" y="281.9">DNAME</text>
<text class="f-c f-s f-b" x="265" y="281.9">LOC</text>
<text class="f-c" x="65" y="312.2">10</text>
<text class="f-c" x="160" y="312.2">ACCOUNTING</text>
<text class="f-c" x="265" y="312.2">NEW YORK</text>
<text class="f-c" x="65" y="342.2">20</text>
<text class="f-c" x="160" y="342.2">RESEARCH</text>
<text class="f-c" x="265" y="342.2">DALLAS</text>
<path class="f-line" d="M284,179 L284,204 L65,204 L65.0,252.0"/>
<polygon class="f-head" points="65.0,260.0 59.0,249.0 71.0,249.0"/>
<text class="f-xs f-b f-halo" x="174.5" y="195.6">foreign key</text>
</svg>
</figure>

<p class="caption">EMP points to DEPT through DEPTNO, and to itself through MGR, the employee's manager.</p>

The TPs show three shapes of foreign key:

| Shape | Example | Meaning |
| --- | --- | --- |
| to another table | `EMP.DEPTNO` → `DEPT.DEPTNO` | the employee's department |
| to the same table | `EMP.MGR` → `EMP.EMPNO` | the manager is also an employee |
| two keys to one table | `FACTURATION (NOPA, NOPC, QUANTITE)`, both → `ARTICLE.NOP` | two different articles of the same table |

The rule of **referential integrity**: a foreign key value must match an existing key, or be NULL. KING is the president and has no manager, so KING's `MGR` is NULL, which is allowed.

This rule has consequences you meet in TP 3:

| You try to | What Oracle does | Error |
| --- | --- | --- |
| insert an employee in department 80, which does not exist | refuses the row | `ORA-02291: integrity constraint violated - parent key not found` |
| insert an employee whose `MGR` is not an existing `EMPNO` | refuses the row | the same `ORA-02291` |
| delete department 10 while employees still point to it | refuses the delete | `ORA-02292: integrity constraint violated - child record found` |

The table that is pointed to is the **parent** (`DEPT`). The table that holds the foreign key is the **child** (`EMP`). So you create and fill the parent first, and you empty the child first. The lesson on CREATE TABLE shows the `ON DELETE CASCADE` option, which deletes the children with their parent.

### Integrity constraints

An **integrity constraint** is a rule written once in the database. The DBMS then checks it on every `INSERT`, `UPDATE` and `DELETE`, and refuses any change that breaks it. The 2025 test asks for this definition.

| Kind | What it checks | Oracle keyword | Example |
| --- | --- | --- | --- |
| key | each row has its own identifier | `PRIMARY KEY` | `DEPTNO` in `DEPT` |
| uniqueness | a non-key column has no duplicates | `UNIQUE` | TP 2: two products cannot have the same designation |
| required value | the column cannot be empty | `NOT NULL` | TP 2: an employee's grade cannot be empty |
| domain | the value is in an allowed set or range | `CHECK` | TP 1: colour in ROUGE, VERTE, BLEUE, JAUNE |
| inside one row | several columns of one row agree | `CHECK` | `LOSAL <= HISAL` in `SALGRADE` |
| between tables | a value exists in another table | `FOREIGN KEY ... REFERENCES` | `EMP.DEPTNO` |

Some rules compare the old and new values during a change, such as "a salary can only go up". These are called dynamic constraints. A `CHECK` cannot express them, because it sees only the new row; Oracle uses triggers for that, which are beyond this course's TPs.

### Worked example: a database without constraints (TP 1, exercise 2)

**Task.** TP 1 first creates the FABRICATION tables with no constraints, then asks you to insert bad rows and say what you notice.

```text
ARTICLE (NOP, DESIGNATION, COULEUR, POIDS)
SERVICES (NOS, INTITULE, LOCALISATION)
COMMANDE (NOP#, NOS#, QUANTITE)
FACTURATION (NOPA#, NOPC#, QUANTITE)
```

**Step 1: two articles with the same number.** Without a primary key, Oracle accepts both rows. Now "article 1" means two different things, and any order for article 1 is ambiguous.

**Step 2: two services with the same number.** Accepted too, with the same problem for `SERVICES`.

**Step 3: an order for a service that does not exist.** Without a foreign key, Oracle accepts it. The order points to nothing.

**Step 4: a FACTURATION row with an article that does not exist.** Accepted as well.

**Conclusion.** The database is **inconsistent**: it holds rows that contradict each other or point to nothing. Nothing stops a careless user. The cure, asked next by the TP, is to add the primary and foreign keys, then correct or delete the bad rows. Adding a key on a column that already holds duplicates fails, so the cleaning comes first in practice.

<details><summary>Check yourself: what are the degree and the cardinality of DEPT in TP 3?</summary>

Degree 3, because it has three columns: `DEPTNO`, `DNAME`, `LOC`. Cardinality 4, because it holds four departments.

</details>

### Common mistakes

- Confusing degree (columns) with cardinality (rows).
- Thinking a foreign key may hold any value. It must match an existing key, or be NULL.
- Making `NOP` alone the key of `COMMANDE`. One article can be ordered by several services, so the key is the pair.
- Forgetting that a foreign key can point to its own table, as `MGR` does.
- Deleting a parent row before its children.

### In one sentence

A relational database is a set of tables. A primary key identifies each row, a foreign key links to an existing key, and constraints let the DBMS refuse bad data.

## Learn (beginner)

This version starts from zero. It uses the tables of TP 1 and TP 3, so you will meet them again in the lab. Read one step, answer its question, then go on.

### What you will be able to do

- Use the words relation, attribute, tuple, degree and cardinality correctly.
- Find the primary key of a table, even when it has two columns.
- Find the foreign keys and say where each one points.
- Predict when Oracle refuses a row because of a key.
- Name the five kinds of constraints and the keyword for each.

### Step 1: a table is called a relation

In this course, a table has a second, more formal name: a **relation**. Each part of the table has a name too. Look at the table `DEPT` from TP 3:

| DEPTNO | DNAME | LOC |
| --- | --- | --- |
| 10 | ACCOUNTING | NEW YORK |
| 20 | RESEARCH | DALLAS |
| 30 | SALES | CHICAGO |
| 40 | OPERATIONS | BOSTON |

| Formal word | Everyday word | In DEPT |
| --- | --- | --- |
| relation | table | DEPT |
| attribute | column | DNAME |
| tuple | row | 20, RESEARCH, DALLAS |
| degree | how many columns | 3 |
| cardinality | how many rows | 4 |

A way to remember: the degree counts the **titles** at the top, and the cardinality counts the **lines** below them.

<details><summary>Try it: what are the degree and the cardinality of SALGRADE (GRADE, LOSAL, HISAL), which holds 6 grades?</summary>

Degree 3, because there are three columns. Cardinality 6, because there are six rows.

</details>

### Step 2: the domain, the allowed values

The **domain** of a column is the set of values it may hold.

| Column | Its domain |
| --- | --- |
| `DEPTNO` | whole numbers, like 10, 20, 30 |
| `LOC` | short texts, city names |
| `COULEUR` in TP 1 | only ROUGE, VERTE, BLEUE, JAUNE |

The DBMS can refuse a value outside the domain. TP 1 asks for exactly that rule on `COULEUR`.

<details><summary>Try it: someone inserts the colour ORANGE in TP 1, once the rule is in place. What happens?</summary>

Oracle refuses the row, because ORANGE is not in the allowed set {ROUGE, VERTE, BLEUE, JAUNE}.

</details>

### Step 3: the schema line

To describe a table without its data, write its name and its columns. This is its **schema**:

```text
DEPT (DEPTNO, DNAME, LOC)
```

You will see two marks on schema lines:

- the **primary key** is underlined (in this app we tell you in words, because underlining is hard to see);
- a **foreign key** has a `#`, like `DEPTNO#`.

<details><summary>Try it: write the schema of a table CLIENT with a number, a name and a city.</summary>

`CLIENT (NUMCLI, NOM, VILLE)`, with `NUMCLI` underlined as the primary key.

</details>

### Step 4: the primary key, an ID card for each row

How do you tell two employees both called Ali apart? You give each one a number. That number is the **primary key**.

Two rules, always:

1. **All different.** Two rows never have the same key.
2. **Never empty.** A key cell is never NULL.

In `EMP`, the key is `EMPNO`. In `DEPT`, it is `DEPTNO`.

<details><summary>Try it: why is ENAME a bad primary key for EMP?</summary>

Two employees can have the same name, and a key must be different for every row. A name can also change if someone corrects a spelling mistake.

</details>

### Step 5: a key made of two columns

Sometimes one column is not enough. Look at `COMMANDE (NOP, NOS, QUANTITE)` from TP 1: "service NOS ordered a quantity of article NOP".

| NOP (article) | NOS (service) | QUANTITE |
| --- | --- | --- |
| 1 | 10 | 5 |
| 1 | 20 | 3 |
| 2 | 10 | 7 |

- `NOP` alone repeats: article 1 appears twice.
- `NOS` alone repeats: service 10 appears twice.
- The **pair** `(NOP, NOS)` never repeats: (1, 10), (1, 20), (2, 10).

So the primary key is the pair. We call it a **composite key**.

<details><summary>Try it: could the row (1, 10, 9) be added to the table above?</summary>

No. The pair (1, 10) already exists, and a key must be unique. To change the quantity, you update the existing row instead.

</details>

### Step 6: the foreign key, an arrow to another table

`EMP` does not copy the department's name and city into every employee. It only keeps the department's **number**, `DEPTNO`. That number points to a row of `DEPT`. A column like this is a **foreign key**.

<figure class="fig">
<svg viewBox="0 0 340 322" role="img" aria-label="EMP points to DEPT through DEPTNO">
<text class="f-c f-b f-e" x="315" y="16.2">EMP</text>
<rect class="f-box" x="25" y="24" width="290" height="120" rx="6"/>
<rect class="f-a" x="216" y="54" width="98" height="30" rx="0"/>
<rect class="f-a" x="216" y="84" width="98" height="30" rx="0"/>
<path class="f-tree" d="M25,54 H315"/>
<path class="f-tree" d="M25,84 H315"/>
<path class="f-tree" d="M25,114 H315"/>
<path class="f-tree" d="M105,24 V144"/>
<path class="f-tree" d="M215,24 V144"/>
<text class="f-c f-s f-b" x="65" y="43.9">EMPNO</text>
<path class="f-rule" d="M43.103125,48.0 H86.896875"/>
<text class="f-c f-s f-b" x="160" y="43.9">ENAME</text>
<text class="f-c f-s f-b" x="265" y="43.9">DEPTNO#</text>
<text class="f-c" x="65" y="74.2">7369</text>
<text class="f-c" x="160" y="74.2">SMITH</text>
<text class="f-c" x="265" y="74.2">20</text>
<text class="f-c" x="65" y="104.2">7566</text>
<text class="f-c" x="160" y="104.2">JONES</text>
<text class="f-c" x="265" y="104.2">20</text>
<text class="f-c" x="65" y="134.2">7839</text>
<text class="f-c" x="160" y="134.2">KING</text>
<text class="f-c" x="265" y="134.2">10</text>
<text class="f-c f-b f-e" x="315" y="220.2">DEPT</text>
<rect class="f-box" x="25" y="228" width="290" height="90" rx="6"/>
<rect class="f-a" x="26" y="288" width="288" height="30" rx="0"/>
<path class="f-tree" d="M25,258 H315"/>
<path class="f-tree" d="M25,288 H315"/>
<path class="f-tree" d="M105,228 V318"/>
<path class="f-tree" d="M215,228 V318"/>
<text class="f-c f-s f-b" x="65" y="247.9">DEPTNO</text>
<path class="f-rule" d="M38.723749999999995,252.0 H91.27625"/>
<text class="f-c f-s f-b" x="160" y="247.9">DNAME</text>
<text class="f-c f-s f-b" x="265" y="247.9">LOC</text>
<text class="f-c" x="65" y="278.2">10</text>
<text class="f-c" x="160" y="278.2">ACCOUNTING</text>
<text class="f-c" x="265" y="278.2">NEW YORK</text>
<text class="f-c" x="65" y="308.2">20</text>
<text class="f-c" x="160" y="308.2">RESEARCH</text>
<text class="f-c" x="265" y="308.2">DALLAS</text>
<path class="f-line" d="M265,145 L265,170 L65,170 L65.0,218.0"/>
<polygon class="f-head" points="65.0,226.0 59.0,215.0 71.0,215.0"/>
<text class="f-xs f-b f-halo" x="165" y="161.6">foreign key</text>
</svg>
</figure>

<p class="caption">The arrow is the foreign key. The city of a department is written only once, in DEPT.</p>

The table that **is pointed to** (`DEPT`) is the **parent**. The table that **holds the arrow** (`EMP`) is the **child**.

**The rule:** a foreign key must be a key that exists in the parent, or be empty (NULL).

<details><summary>Try it: SMITH has DEPTNO 20. Where does that 20 point, and what is SMITH's city?</summary>

It points to the row of department 20 in DEPT: RESEARCH, DALLAS. So SMITH works in Dallas.

</details>

### Step 7: an arrow can point to its own table

`EMP` has a column `MGR#`: the number of the employee's manager. A manager is also an employee, so `MGR` points to `EMPNO` **in the same table**.

| EMPNO | ENAME | MGR |
| --- | --- | --- |
| 7839 | KING | |
| 7566 | JONES | 7839 |
| 7788 | SCOTT | 7566 |

Read it like a chain: SCOTT's manager is 7566, JONES. JONES's manager is 7839, KING. KING has no manager: KING's `MGR` is NULL, which the rule allows.

<details><summary>Try it: who is the manager of the manager of SCOTT?</summary>

SCOTT's manager is JONES (7566). JONES's manager is KING (7839). So the answer is KING.

</details>

### Step 8: when Oracle says no

Once the keys are declared, Oracle checks them on every change. TP 3 makes you try three bad changes:

| You try | Why it is wrong | Oracle's answer |
| --- | --- | --- |
| a new employee in department 80 | there is no department 80 in the parent | refused: `ORA-02291 ... parent key not found` |
| a new employee whose manager number does not exist | `MGR` must be an existing `EMPNO` | refused: the same `ORA-02291` |
| delete department 10 while CLARK, KING and MILLER work there | the children would point to nothing | refused: `ORA-02292 ... child record found` |

So: **create and fill the parent first, empty the child first.**

<details><summary>Try it: you want to delete department 40, which has no employees. Is it refused?</summary>

No. No employee points to department 40, so nothing would be left pointing to nothing. The delete works.

</details>

### Step 9: the five kinds of rules

A rule the DBMS checks on every change is an **integrity constraint**. Learn the five you will write in the TPs:

| Rule | Keyword | Example from the TPs |
| --- | --- | --- |
| the key is unique and never empty | `PRIMARY KEY` | `DEPTNO` in DEPT |
| no duplicates, but not the key | `UNIQUE` | two products cannot have the same designation (TP 2) |
| this cell must be filled | `NOT NULL` | an employee's grade cannot be empty (TP 2) |
| the value must pass a test | `CHECK` | the colour is ROUGE, VERTE, BLEUE or JAUNE (TP 1) |
| the value must exist in another table | `FOREIGN KEY ... REFERENCES` | `EMP.DEPTNO` points to `DEPT` |

The next lesson shows how to write each one in `CREATE TABLE`.

<details><summary>Try it: "the quantity in stock must be positive" (TP 2). Which keyword?</summary>

`CHECK`, with the test `QteStock > 0`.

</details>

### Exam recipe: find the keys of a schema

1. For each table, ask: "which column is different for every row?" That is the primary key.
2. If no single column works, try a pair of columns: that is a composite key.
3. For each other column, ask: "is this the key of another table, or of this one?" If yes, it is a foreign key. Say where it points.
4. Check the order: parents before children when you create and insert.

### Exam-style exercise, solved slowly

**Question.** TP 1 gives the FABRICATION database. Give the primary key and the foreign keys of each table, and say in which order to create the tables.

```text
ARTICLE (NOP, DESIGNATION, COULEUR, POIDS)
SERVICES (NOS, INTITULE, LOCALISATION)
COMMANDE (NOP, NOS, QUANTITE)
FACTURATION (NOPA, NOPC, QUANTITE)
```

**Table by table.**

| Table | Primary key | Foreign keys | Why |
| --- | --- | --- | --- |
| ARTICLE | `NOP` | none | one number per article |
| SERVICES | `NOS` | none | one number per service |
| COMMANDE | `(NOP, NOS)` | `NOP` → ARTICLE, `NOS` → SERVICES | one service orders several articles, and the reverse |
| FACTURATION | `(NOPA, NOPC)` | `NOPA` → ARTICLE, `NOPC` → ARTICLE | both columns are article numbers; the TP does not explain them further, so the pair is the natural key |

**Order.** ARTICLE and SERVICES are parents and point to nothing, so they come first. COMMANDE and FACTURATION come after, because their foreign keys need the parents to exist.

The TP asks you to test bad rows **before** adding the keys. Without keys, Oracle accepts two articles with number 1 and an order for a service that does not exist. The data becomes inconsistent. That is the whole point of constraints.

### Remember this

- Relation = table, attribute = column, tuple = row, degree = number of columns, cardinality = number of rows.
- A primary key is unique and never NULL. It can be a pair of columns.
- A foreign key must match an existing key in the parent, or be NULL. It can point to its own table.
- Create and fill parents first; empty children first.
- The five constraints: PRIMARY KEY, UNIQUE, NOT NULL, CHECK, FOREIGN KEY.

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

2. TP 2 describes a clothing factory: "each workshop has machines and one manager chosen among the employees; each product belongs to a category; each day, each employee is assigned to a machine to make one product". Give the primary key and the foreign keys of each table.

   ```text
   PRODUIT (NumPROD, DesProd, QteStock, NumCat)
   MACHINE (NumMach, Fonction, CodAtelier)
   ATELIER (CodAtelier, CodeResp, Superficie, Specialite)
   CATEGORIE (NumCat, LibCat)
   EMPLOYE (CodEmp, NomEmp, PrenEmp, Grade)
   TACHE (CodEmp, NumMach, NumPROD, DateJour, NbrePiece)
   ```

   <details><summary>Solution</summary>

   | Table | Primary key | Foreign keys |
   | --- | --- | --- |
   | PRODUIT | `NumPROD` | `NumCat` → CATEGORIE |
   | MACHINE | `NumMach` | `CodAtelier` → ATELIER |
   | ATELIER | `CodAtelier` | `CodeResp` → EMPLOYE (the manager is an employee) |
   | CATEGORIE | `NumCat` | none |
   | EMPLOYE | `CodEmp` | none |
   | TACHE | `(CodEmp, DateJour)` | `CodEmp` → EMPLOYE, `NumMach` → MACHINE, `NumPROD` → PRODUIT |

   For TACHE, the sentence "each day, each employee is assigned to a machine" means one row per employee per day, so the pair `(CodEmp, DateJour)` is unique. A key with more columns would still be unique, but it would let an employee have two machines on the same day, which the text forbids. If your teacher chose another key in the lab, follow theirs and give your reason.

   </details>
