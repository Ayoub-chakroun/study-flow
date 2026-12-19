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

`CREATE TABLE` builds a table: its name, its columns, the type of each column, and the rules the data must follow. It is the first DDL command of TP 1, TP 2 and TP 3.

```sql
CREATE TABLE DEPT (
  DEPTNO NUMBER(2)    CONSTRAINT pk_dept PRIMARY KEY,
  DNAME  VARCHAR2(14) NOT NULL,
  LOC    VARCHAR2(13)
);
```

The general shape is:

```text
CREATE TABLE name (
  column1 type [DEFAULT value] [column constraints],
  column2 type [DEFAULT value] [column constraints],
  ...
  [table constraints]
);
```

A comma separates the items, and there is **no comma** before the closing bracket. Oracle stores table and column names in capitals, whatever case you type. Avoid accents and spaces in names: write `Specialite`, not `Spécialité`.

### The Oracle types, and how the TPs describe them

The TP sheets describe types in French words. Translate them like this:

| TP wording | Oracle type | Holds |
| --- | --- | --- |
| numérique de taille 8 | `NUMBER(8)` | a whole number of up to 8 digits |
| numérique de taille 7 dont 3 après la virgule | `NUMBER(7,3)` | 7 digits in total, 3 of them after the point: up to 9999.999 |
| caractère de taille 15 | `CHAR(15)` | text of exactly 15 characters, padded with spaces |
| caractère variable de taille 10 | `VARCHAR2(10)` | text of up to 10 characters |
| date | `DATE` | a date (Oracle also stores a time of day in it) |

`NUMBER(p,s)` reads "p digits in total, s of them after the decimal point". The common trap: `NUMBER(7,3)` cannot hold 12345, because 5 digits before the point plus 3 after makes 8.

`CHAR` against `VARCHAR2`: a `CHAR(15)` holding `'ROBOT'` is stored as `'ROBOT'` followed by 10 spaces. A `VARCHAR2(15)` stores just the 5 letters. Use `CHAR` for codes of fixed size, like a one-letter grade `CHAR(1)`, and `VARCHAR2` for everything else.

Other types exist: `INTEGER` (a whole number), `FLOAT`, `TIMESTAMP` (date and time with fractions of seconds), and `BLOB` or `CLOB` for large binary or text content.

### The five constraints

| Constraint | Rule | As a column constraint | As a table constraint |
| --- | --- | --- | --- |
| `NOT NULL` | a value is required | `NOMEMP VARCHAR2(20) NOT NULL` | not possible |
| `UNIQUE` | no duplicates | `DESPROD VARCHAR2(10) UNIQUE` | `UNIQUE (DESPROD)` |
| `PRIMARY KEY` | unique and not null; one per table | `DEPTNO NUMBER(2) PRIMARY KEY` | `PRIMARY KEY (NOP, NOS)` |
| `FOREIGN KEY` | the value exists in the parent table | `DEPTNO NUMBER(2) REFERENCES DEPT(DEPTNO)` | `FOREIGN KEY (DEPTNO) REFERENCES DEPT(DEPTNO)` |
| `CHECK` | a condition is true | `SAL NUMBER(7,2) CHECK (SAL > 0)` | `CHECK (LOSAL <= HISAL)` |

**Column or table constraint?** A column constraint sits on one column's line. A table constraint comes after all the columns and names its columns in brackets. You **must** use a table constraint when the rule involves several columns: a composite primary key, or a `CHECK` that compares two columns. `NOT NULL` is the opposite: it only exists as a column constraint.

**Name your constraints.** Write `CONSTRAINT name` before the rule:

```sql
CONSTRAINT pk_commande PRIMARY KEY (NOP, NOS)
```

Without a name, Oracle invents one like `SYS_C007123`. Then the error messages are hard to read, and dropping the constraint later means looking the name up first. A common habit is a prefix for the kind: `pk_` primary key, `fk_` foreign key, `uq_` unique, `ck_` check, `nn_` not null.

**CHECK conditions** use the same tests as `WHERE`: comparisons (`>`, `<=`, `<>`), `BETWEEN a AND b` (both ends included), and `IN (list)`. A `CHECK` cannot look at other rows or other tables, and cannot call `SYSDATE`.

### DEFAULT, and ON DELETE CASCADE

`DEFAULT` gives the value a column takes when an `INSERT` does not mention it:

```sql
ETAT VARCHAR2(10) DEFAULT 'VALIDE'
```

`DEFAULT` comes right after the type, before the constraints. TP 2 uses it when adding a column (see the lesson on ALTER).

A foreign key can say what happens to the children when a parent row is deleted:

| Option | Effect when the parent row is deleted |
| --- | --- |
| nothing written | the delete is refused while children exist (ORA-02292) |
| `ON DELETE CASCADE` | the children are deleted too |
| `ON DELETE SET NULL` | the children's foreign key becomes NULL |

```sql
CONSTRAINT fk_emp_dept FOREIGN KEY (DEPTNO) REFERENCES DEPT(DEPTNO) ON DELETE CASCADE
```

Use `CASCADE` with care: deleting one department would silently delete all its employees.

### The order of creation

A foreign key can only point to a table that already exists, with a primary key or unique column on the target. So you create the **parents first**. For TP 3: `DEPT`, then `SALGRADE` (it points to nothing), then `EMP`.

`EMP` points to itself through `MGR`. That is fine: the table being created already counts as existing for its own foreign key.

When two tables point to each other, neither can be created first with its foreign key. Create both without it, then add it with `ALTER TABLE ... ADD CONSTRAINT`. TP 1 uses the same idea on purpose: it creates the tables bare, then adds the keys.

### Checking what you built

In SQL Developer or SQL Command Line:

```sql
DESC EMP;     -- the columns, their types and NOT NULL
SELECT constraint_name, constraint_type
FROM   user_constraints
WHERE  table_name = 'EMP';   -- the name must be in capitals here
```

In `user_constraints`, the type is a letter: `P` primary key, `R` foreign key (reference), `U` unique, `C` check (and `NOT NULL`, which Oracle stores as a check).

### The chapter 2 slides, checked in Oracle

The chapter 2 slides list these types: `INT`, `DECIMAL(p,s)`, `FLOAT`, `CHAR(n)`, `VARCHAR(n)`, `DATE`, `TIMESTAMP`, `BOOLEAN` and `BLOB`. Oracle XE 21c, the version of the TPs, accepts all of them but one, and turns them into its own types. Run with `DESC`:

| Written | `DESC` shows |
| --- | --- |
| `INT` | `NUMBER(38)` |
| `DECIMAL(6,2)` | `NUMBER(6,2)` |
| `FLOAT` | `FLOAT(126)` |
| `VARCHAR(10)` | `VARCHAR2(10)` |
| `TIMESTAMP` | `TIMESTAMP(6)` |
| `BOOLEAN` | refused: `ORA-00902: invalid datatype` |

Only Oracle 23ai accepts `BOOLEAN` as a column type. For a yes/no column on XE, write `CHAR(1)` with `CHECK (col IN ('O', 'N'))`.

The slides' `Produit` example grows one rule at a time.

The four rules are `Ck1_Produit CHECK (Poids >= 0)`, `Ck2_Produit CHECK (Qte_stk >= Qte_seuil)`, `Ck3_Produit CHECK (Qte_stk between 0 and 1000)`, `Ck4_Produit CHECK (Couleur IN ('N', 'G', 'B'))`. Four slide examples do not run as printed. Read them for the idea, but do not copy them letter by letter:

| Slide | As printed | Oracle answers | Write instead |
| --- | --- | --- | --- |
| Foreign key, solution 1 | `Foreing Key (CodMag)` | `ORA-00907: missing right parenthesis` | `Foreign Key` |
| CHECK, examples 3 and 4 | `CHECK (Qte_stk >= Qte_seuil)),` | `ORA-00922: missing or invalid option` | one `)` after the condition |
| Composite primary key | column `Num_cde`, key `(NumCde, NumProd)` | `ORA-00904: "NUMCDE": invalid identifier` | the same name in both places |
| Any example copied from the PDF | `‘Salim’` (curly quotes) | `ORA-00911: invalid character` | `'Salim'` (straight quotes) |

The full chapter 2 exercises, solved and run, are in Exams, under "TD 2026 Chapitre 2, LDD".

<details><summary>Check yourself: you declare `actif BOOLEAN` in a TP on Oracle XE. What happens, and what do you write?</summary>

Oracle refuses it with `ORA-00902: invalid datatype`: XE 21c has no BOOLEAN column type. Write `actif CHAR(1) CHECK (actif IN ('O', 'N'))`.

</details>

### Worked example: the TP 3 tables

**Task.** Create `DEPT`, `SALGRADE` and `EMP` with their primary and foreign keys and the right `NULL` and `NOT NULL`.

**Step 1: read the data to choose types.** Department numbers have 2 digits, employee numbers 4. Names are short texts. Salaries have no more than 4 digits before the point, and may have cents. `HIREDATE` is a date.

**Step 2: decide which columns may be empty.** KING has no manager, and most employees have no commission, so `MGR` and `COMM` must accept NULL. A name should always be there: `NOT NULL`.

**Step 3: write the parents, then the child.**

```sql
CREATE TABLE DEPT (
  DEPTNO NUMBER(2)    CONSTRAINT pk_dept PRIMARY KEY,
  DNAME  VARCHAR2(14) NOT NULL,
  LOC    VARCHAR2(13)
);

CREATE TABLE SALGRADE (
  GRADE NUMBER(2) CONSTRAINT pk_salgrade PRIMARY KEY,
  LOSAL NUMBER(7,2),
  HISAL NUMBER(7,2),
  CONSTRAINT ck_salgrade CHECK (LOSAL <= HISAL)
);

CREATE TABLE EMP (
  EMPNO    NUMBER(4)    CONSTRAINT pk_emp PRIMARY KEY,
  ENAME    VARCHAR2(10) NOT NULL,
  JOB      VARCHAR2(9),
  MGR      NUMBER(4),
  HIREDATE DATE,
  SAL      NUMBER(7,2),
  COMM     NUMBER(7,2),
  DEPTNO   NUMBER(2),
  CONSTRAINT fk_emp_mgr  FOREIGN KEY (MGR)    REFERENCES EMP(EMPNO),
  CONSTRAINT fk_emp_dept FOREIGN KEY (DEPTNO) REFERENCES DEPT(DEPTNO)
);
```

The `CHECK` on `SALGRADE` compares two columns, so it is a table constraint. Each foreign key column has the **same type** as the key it points to: `MGR` is `NUMBER(4)` like `EMPNO`, and `DEPTNO` is `NUMBER(2)` in both tables.

<details><summary>Check yourself: write the constraint "the surface of a workshop is between 10 and 100 square metres" (TP 2).</summary>

`CONSTRAINT ck_superficie CHECK (Superficie BETWEEN 10 AND 100)`. `BETWEEN` includes both ends, so 10 and 100 are allowed.

</details>

### Common mistakes

- Creating a child before its parent. The foreign key then points to a table that does not exist (`ORA-00942: table or view does not exist`).
- Writing a composite key as two column constraints. That declares two primary keys, which Oracle refuses (`ORA-02260: table can have only one primary key`). Write `PRIMARY KEY (a, b)` once.
- Leaving a comma before the closing bracket, or forgetting one between columns.
- Giving a foreign key a different type from the key it points to.
- Reading `NUMBER(7,3)` as "7 digits before the point".
- Copying a slide example letter by letter. Three of them have a typo (`Foreing`, an extra `)`, `Num_cde` against `NumCde`), and text pasted from a PDF can bring curly quotes. The `*` under Oracle's error points at the word it could not read.

### In one sentence

`CREATE TABLE` lists each column with its type and rules, with rules on several columns at the end. Create the parents before the tables that point to them.

## Learn (beginner)

This version starts from zero and builds a table one piece at a time. At the end you will write the whole TP 2 database yourself. Read a step, answer its question, then go on.

### What you will be able to do

- Write a `CREATE TABLE` command that Oracle accepts on the first try.
- Turn the French wording of a TP ("numérique de taille 8") into an Oracle type.
- Add each of the five constraints, and know where to write it.
- Create tables in the right order.

### Step 1: the empty frame

Every `CREATE TABLE` has the same frame. Learn it like a sentence:

```sql
CREATE TABLE ARTICLE (

);
```

- `CREATE TABLE` then the name of the table.
- An opening bracket `(`.
- The columns go inside, one per line.
- A closing bracket and a semicolon: `);`.

<details><summary>Try it: write the empty frame for a table called SERVICES.</summary>

```sql
CREATE TABLE SERVICES (

);
```

</details>

### Step 2: one column = a name and a type

Each column line is **name, space, type**. Between two columns, put a **comma**. After the last column, **no comma**.

```sql
CREATE TABLE ARTICLE (
  NOP         NUMBER(5),
  DESIGNATION VARCHAR2(20),
  COULEUR     VARCHAR2(10),
  POIDS       NUMBER(6,2)
);
```

Count the commas: there are 3 commas for 4 columns. The last line, `POIDS NUMBER(6,2)`, has none.

<details><summary>Try it: what is wrong here? CREATE TABLE T ( A NUMBER(2), B NUMBER(2), );</summary>

There is a comma after the last column `B NUMBER(2)`. Oracle expects another column after a comma, finds a bracket, and stops with an error. Remove that last comma.

</details>

### Step 3: choosing the type from the TP's words

The TP sheets describe types in French. This table is your translator:

| The TP says | You write | It means |
| --- | --- | --- |
| numérique de taille 8 | `NUMBER(8)` | a whole number, up to 8 digits |
| numérique de taille 7 dont 3 après la virgule | `NUMBER(7,3)` | 7 digits in all, 3 after the point |
| caractère variable de taille 10 | `VARCHAR2(10)` | text, up to 10 letters |
| caractère de taille 15 | `CHAR(15)` | text of exactly 15 letters |
| date | `DATE` | a date |

**`NUMBER(7,3)`, slowly.** 7 digits in total. 3 of them after the point. So 7 − 3 = 4 before the point. The biggest value is `9999.999`.

**`CHAR` or `VARCHAR2`?** `VARCHAR2` means "variable": it keeps only the letters you give. `CHAR` is fixed: it fills the rest with spaces. When the TP does not say "variable", it wants `CHAR`.

<details><summary>Try it: the TP says "Superficie : numérique de taille 7 dont 3 après la virgule". Can it hold 85.5? And 12000?</summary>

The type is `NUMBER(7,3)`, so up to 4 digits before the point. 85.5 fits. 12000 has 5 digits before the point, so it does not fit.

</details>

### Step 4: NOT NULL, "this cell must be filled"

Write `NOT NULL` after the type:

```sql
GRADE CHAR(1) NOT NULL
```

Now Oracle refuses any employee without a grade. This is TP 2's rule e.

<details><summary>Try it: write the column NomEmp, text up to 20 letters, which must always be filled.</summary>

`NomEmp VARCHAR2(20) NOT NULL`

</details>

### Step 5: PRIMARY KEY, the identifier

When **one column** is the key, write `PRIMARY KEY` after its type. Give the rule a name with `CONSTRAINT`:

```sql
NOP NUMBER(5) CONSTRAINT pk_article PRIMARY KEY
```

Read it: "column NOP, a number, and a rule called pk_article which makes it the primary key".

Why a name? If Oracle refuses a row one day, the error will say `PK_ARTICLE`, and you know at once which rule it is. Use `pk_` + the table name.

<details><summary>Try it: make DEPTNO, NUMBER(2), the primary key of DEPT, with a named constraint.</summary>

`DEPTNO NUMBER(2) CONSTRAINT pk_dept PRIMARY KEY`

</details>

### Step 6: a key of two columns goes at the bottom

When the key uses **two columns**, like `(NOP, NOS)` in COMMANDE, you cannot write it on one column's line. Write it **after the last column**, as its own line:

```sql
CREATE TABLE COMMANDE (
  NOP      NUMBER(5),
  NOS      NUMBER(5),
  QUANTITE NUMBER(6),
  CONSTRAINT pk_commande PRIMARY KEY (NOP, NOS)
);
```

Notice the comma after `QUANTITE NUMBER(6)`: the constraint line counts as one more item in the list.

A rule written at the bottom like this is a **table constraint**. A rule written on a column's line is a **column constraint**.

<details><summary>Try it: why not write PRIMARY KEY on NOP's line and again on NOS's line?</summary>

That would declare two primary keys, and a table has only one. Oracle refuses it. The pair is one key, written once at the bottom: `PRIMARY KEY (NOP, NOS)`.

</details>

### Step 7: FOREIGN KEY, the arrow to another table

A foreign key says "this value must exist in that other table". Two ways to write it:

On the column's line:

```sql
NOS NUMBER(5) CONSTRAINT fk_cmd_serv REFERENCES SERVICES(NOS)
```

Or at the bottom:

```sql
CONSTRAINT fk_cmd_serv FOREIGN KEY (NOS) REFERENCES SERVICES(NOS)
```

Read it: "NOS here must be a NOS that exists in SERVICES".

Two rules:

1. The foreign key column has the **same type** as the key it points to.
2. The table it points to must **already exist**.

<details><summary>Try it: in EMP, write the bottom line that makes DEPTNO point to DEPT.</summary>

`CONSTRAINT fk_emp_dept FOREIGN KEY (DEPTNO) REFERENCES DEPT(DEPTNO)`

</details>

### Step 8: CHECK, a test every value must pass

`CHECK` takes a condition in brackets. Three kinds of condition cover the TPs:

| The rule says | You write |
| --- | --- |
| greater than zero | `CHECK (QteStock > 0)` |
| between 10 and 100 | `CHECK (Superficie BETWEEN 10 AND 100)` |
| one of a list | `CHECK (COULEUR IN ('ROUGE', 'VERTE', 'BLEUE', 'JAUNE'))` |

`BETWEEN 10 AND 100` includes 10 and 100. Text values in the list go between single quotes.

If the test uses **two columns**, like `LOSAL <= HISAL`, it must go at the bottom as a table constraint.

<details><summary>Try it: "the categories possible are 1, 2, 3 and 4" (TP 2). Write the CHECK.</summary>

`CONSTRAINT ck_cat CHECK (NumCat IN (1, 2, 3, 4))`. Numbers in the list have no quotes.

</details>

### Step 9: UNIQUE, "no two the same"

`UNIQUE` forbids duplicates in a column that is not the key:

```sql
DesProd VARCHAR2(10) CONSTRAINT uq_desprod UNIQUE
```

Now two products cannot have the same designation. This is TP 2's rule d.

**PRIMARY KEY or UNIQUE?** A table has one primary key, but can have several `UNIQUE` columns. A `UNIQUE` column may also stay empty; a key never can.

<details><summary>Try it: a column EMAIL should never repeat, but it is not the key. Which word?</summary>

`UNIQUE`.

</details>

### Step 10: the order of creation

A foreign key can only point to a table that already exists. So:

1. First the tables that point to nothing (the parents).
2. Then the tables that point to them (the children).

For TP 3: `DEPT` and `SALGRADE` first, then `EMP`. If you start with `EMP`, Oracle answers `ORA-00942: table or view does not exist`, because `DEPT` is not there yet.

<details><summary>Try it: in what order do you create ARTICLE, COMMANDE and SERVICES?</summary>

ARTICLE and SERVICES first (in any order), then COMMANDE, because COMMANDE points to both.

</details>

### Exam recipe: write a CREATE TABLE from a description

1. Find the parents and the children, and decide the order.
2. For each table, write the frame `CREATE TABLE name ( );`.
3. One line per column: name, type from the translator table.
4. On the column's line: `NOT NULL`, a one-column `PRIMARY KEY`, `UNIQUE`, a one-column `CHECK`.
5. At the bottom: a two-column key, a `CHECK` on two columns, and the foreign keys if you prefer them there.
6. Name each rule: `pk_`, `fk_`, `uq_`, `ck_`.
7. Count the commas: one between items, none before `);`.
8. Read your keywords once more (`FOREIGN KEY`, `REFERENCES`, `CONSTRAINT`), check that the key uses the column names you wrote above, and count the brackets of each `CHECK`.

### Exam-style exercise, solved slowly

**Question (TP 2, question 1).** Create the tables of the clothing factory, with these rules: (a) the possible categories are 1, 2, 3 and 4; (b) the stock of a product is positive and not zero; (c) the surface of a workshop is between 10 and 100 m²; (d) two products cannot have the same designation; (e) an employee's grade cannot be empty. The manager of a workshop is an employee.

**Decision 1: the order.** `CATEGORIE` and `EMPLOYE` point to nothing. `PRODUIT` points to `CATEGORIE`. `ATELIER` points to `EMPLOYE` (its manager). `MACHINE` points to `ATELIER`. `TACHE` points to `EMPLOYE`, `MACHINE` and `PRODUIT`. So: CATEGORIE, EMPLOYE, PRODUIT, ATELIER, MACHINE, TACHE.

**Decision 2: the types.** Translate each TP description with the table of step 3.

**Decision 3: the key of TACHE.** "Each day, each employee is assigned to a machine": one row per employee per day. The key is `(CodEmp, DateJour)`.

**The script.**

```sql
CREATE TABLE CATEGORIE (
  NumCat NUMBER(8)    CONSTRAINT pk_categorie PRIMARY KEY,
  LibCat VARCHAR2(15),
  CONSTRAINT ck_numcat CHECK (NumCat IN (1, 2, 3, 4))            -- rule a
);

CREATE TABLE EMPLOYE (
  CodEmp  VARCHAR2(10) CONSTRAINT pk_employe PRIMARY KEY,
  NomEmp  VARCHAR2(20),
  PrenEmp VARCHAR2(20),
  Grade   CHAR(1)      NOT NULL                                  -- rule e
);

CREATE TABLE PRODUIT (
  NumPROD  NUMBER(8)    CONSTRAINT pk_produit PRIMARY KEY,
  DesProd  VARCHAR2(10) CONSTRAINT uq_desprod UNIQUE,            -- rule d
  QteStock NUMBER(8)    CONSTRAINT ck_qtestock CHECK (QteStock > 0),  -- rule b
  NumCat   NUMBER(8)    CONSTRAINT fk_prod_cat REFERENCES CATEGORIE(NumCat)
);

CREATE TABLE ATELIER (
  CodAtelier NUMBER(8)    CONSTRAINT pk_atelier PRIMARY KEY,
  CodeResp   VARCHAR2(10) CONSTRAINT fk_atel_resp REFERENCES EMPLOYE(CodEmp),
  Superficie NUMBER(7,3)  CONSTRAINT ck_superficie CHECK (Superficie BETWEEN 10 AND 100),  -- rule c
  Specialite VARCHAR2(15)
);

CREATE TABLE MACHINE (
  NumMach    NUMBER(10) CONSTRAINT pk_machine PRIMARY KEY,
  Fonction   CHAR(15),
  CodAtelier NUMBER(8)  CONSTRAINT fk_mach_atel REFERENCES ATELIER(CodAtelier)
);

CREATE TABLE TACHE (
  CodEmp    VARCHAR2(10),
  NumMach   NUMBER(10),
  NumPROD   NUMBER(8),
  DateJour  DATE,
  NbrePiece NUMBER(6),
  CONSTRAINT pk_tache PRIMARY KEY (CodEmp, DateJour),
  CONSTRAINT fk_tache_emp  FOREIGN KEY (CodEmp)  REFERENCES EMPLOYE(CodEmp),
  CONSTRAINT fk_tache_mach FOREIGN KEY (NumMach) REFERENCES MACHINE(NumMach),
  CONSTRAINT fk_tache_prod FOREIGN KEY (NumPROD) REFERENCES PRODUIT(NumPROD)
);
```

**Check each rule against the question.** (a) `ck_numcat`. (b) `ck_qtestock`, with `> 0` because "positive and not zero" excludes 0. (c) `ck_superficie`. (d) `uq_desprod`. (e) `NOT NULL` on `Grade`. Each foreign key has the same type as its target: `CodeResp` and `CodEmp` are both `VARCHAR2(10)`.

### Remember this

- Frame: `CREATE TABLE name ( col type, col type );` with no comma before `);`.
- `NUMBER(p,s)`: p digits in all, s after the point. `VARCHAR2(n)`: up to n letters. `CHAR(n)`: exactly n.
- On a column's line: `NOT NULL`, `UNIQUE`, `CHECK`, a one-column `PRIMARY KEY`, `REFERENCES`.
- At the bottom: a two-column `PRIMARY KEY`, a `CHECK` on two columns, `FOREIGN KEY (...) REFERENCES ...`.
- Name every rule with `CONSTRAINT`.
- Parents first, children after.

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

Q: Which type from the chapter 2 slides does Oracle XE 21c refuse for a column?
A: `BOOLEAN` (`ORA-00902: invalid datatype`). Use `CHAR(1)` with a `CHECK` on the allowed letters.

Q: What does `DESC` show for a column declared `INT` in Oracle?
A: `NUMBER(38)`: Oracle turns `INT` into its own number type.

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
3. TP 1, after exercise 2: write the four FABRICATION tables with all their keys, and the rule that a colour is ROUGE, VERTE, BLEUE or JAUNE.
   <details><summary>Solution</summary>

   ```sql
   CREATE TABLE ARTICLE (
     NOP         NUMBER(5)    CONSTRAINT pk_article PRIMARY KEY,
     DESIGNATION VARCHAR2(20),
     COULEUR     VARCHAR2(10),
     POIDS       NUMBER(6,2),
     CONSTRAINT ck_couleur CHECK (COULEUR IN ('ROUGE', 'VERTE', 'BLEUE', 'JAUNE'))
   );

   CREATE TABLE SERVICES (
     NOS          NUMBER(5)    CONSTRAINT pk_services PRIMARY KEY,
     INTITULE     VARCHAR2(20),
     LOCALISATION VARCHAR2(20)
   );

   CREATE TABLE COMMANDE (
     NOP      NUMBER(5),
     NOS      NUMBER(5),
     QUANTITE NUMBER(6),
     CONSTRAINT pk_commande PRIMARY KEY (NOP, NOS),
     CONSTRAINT fk_cmd_art  FOREIGN KEY (NOP) REFERENCES ARTICLE(NOP),
     CONSTRAINT fk_cmd_serv FOREIGN KEY (NOS) REFERENCES SERVICES(NOS)
   );

   CREATE TABLE FACTURATION (
     NOPA     NUMBER(5),
     NOPC     NUMBER(5),
     QUANTITE NUMBER(6),
     CONSTRAINT pk_facturation PRIMARY KEY (NOPA, NOPC),
     CONSTRAINT fk_fact_a FOREIGN KEY (NOPA) REFERENCES ARTICLE(NOP),
     CONSTRAINT fk_fact_c FOREIGN KEY (NOPC) REFERENCES ARTICLE(NOP)
   );
   ```

   ARTICLE and SERVICES come first because the other two point to them. FACTURATION has two foreign keys to the same table, each with its own name.

   </details>
