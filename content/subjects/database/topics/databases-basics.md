---
id: databases-basics
title: What a database is, and the three SQL languages
lang: en
minutes: 15
tags: [database, chapter-1, oracle]
sources:
  - title: TP 0, prise en main d’Oracle
    url: https://drive.google.com/file/d/1-NKyZyppav6mUCkTBWqNFCkDApEdQFK6/view
---

## Learn

A **database** is organised data stored permanently, so that many users can read and change it at the same time, safely. A **DBMS** (database management system, in French SGBD) is the software that looks after it. This course uses **Oracle Database Express Edition 11g Release 2** (Oracle XE), a free version of Oracle, as TP 0 explains.

Data is raw: `20`, `Tunis`, `350.5`. Information is data with its meaning: "Salim lives in Tunis and owes 350.5 dinars". A database stores the data together with its structure, so that the meaning is never lost.

### Why not just use files?

Imagine each department of a company keeping its own file of employees. The same employee appears in three files. When their address changes, someone updates one file and forgets the others. Now the company has three addresses and no way to know which is right. Each program also reads its own file format, so changing a file breaks the programs.

A DBMS replaces the scattered files with one shared store, and it guarantees a list of properties:

| Goal of a DBMS | What it means in practice |
| --- | --- |
| No redundancy | Each fact is stored once, so it cannot disagree with itself |
| Consistency (integrity) | Rules such as "a salary is positive" are checked on every change |
| Sharing | Many users work on the same data at once without overwriting each other |
| Safety after a crash | After a power cut, the database comes back in a correct state |
| Security | Each user only gets the rights they need |
| Independence | Programs ask for data by name, not by its place on the disk |

### Tables, rows and columns

In a relational database, the data lives in **tables**. Here is part of the table `EMP` from TP 0 and TP 3:

| EMPNO | ENAME | JOB | MGR | HIREDATE | SAL | COMM | DEPTNO |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 7369 | SMITH | CLERK | 7902 | 17-DEC-80 | 800 | | 20 |
| 7499 | ALLEN | SALESMAN | 7698 | 20-FEB-81 | 1600 | 300 | 30 |
| 7839 | KING | PRESIDENT | | 17-NOV-81 | 5000 | | 10 |

- A **column** is one property: the name, the salary. Each column has a type, such as a number or a date.
- A **row** is one thing described by all its columns: one employee.
- An empty cell holds **NULL**, which means "unknown" or "not applicable". It is not 0 and not an empty string. SMITH has no commission, so `COMM` is NULL.

The TPs write a table's structure on one line, called its **schema**:

```text
EMP (EMPNO, ENAME, JOB, MGR#, HIREDATE, SAL, COMM, DEPTNO#)
```

The first column, often underlined on paper, is the **primary key**: it identifies each row. A `#` marks a **foreign key**: a column that points to a row of another table. `DEPTNO#` points to a department in the table `DEPT`. The lesson on the relational model explains both.

### Three languages in one: SQL

SQL (Structured Query Language) is the language you use to talk to a relational DBMS. It is **non-procedural**: you say what result you want, not how to compute it. "Give me the names of the clerks" is enough; the DBMS decides how to search.

Its commands fall into three groups. The TPs follow them in order. TP 1 and TP 2 are about the LDD, TP 3 and TP 4 about the LMD, and TP 5 about the LCD.

| Group | English name | French name | Commands | Acts on |
| --- | --- | --- | --- | --- |
| DDL | Data Definition Language | LDD | `CREATE`, `ALTER`, `DROP` | the structure: tables, columns, constraints |
| DML | Data Manipulation Language | LMD | `SELECT`, `INSERT`, `UPDATE`, `DELETE` | the rows inside the tables |
| DCL | Data Control Language | LCD | `GRANT`, `REVOKE` | who may do what |

<figure class="fig">
<svg viewBox="0 0 340 276" role="img" aria-label="The three families of SQL commands">
<rect class="f-box" x="0.5" y="2" width="339" height="42" rx="9"/>
<text class="f-b f-l" x="14" y="28.6">SQL</text>
<rect class="f-a" x="24.5" y="54" width="315" height="65.75" rx="9"/>
<text class="f-b f-l" x="38" y="80.6">DDL: define the structure</text>
<text class="f-c f-l" x="38" y="104.6">CREATE, ALTER, DROP</text>
<path class="f-conn" d="M12,44 V86.875 H24.5"/>
<rect class="f-g" x="24.5" y="129.75" width="315" height="65.75" rx="9"/>
<text class="f-b f-l" x="38" y="156.3">DML: handle the data</text>
<text class="f-c f-l" x="38" y="180.4">SELECT, INSERT, UPDATE, DELETE</text>
<path class="f-conn" d="M12,44 V162.625 H24.5"/>
<rect class="f-p" x="24.5" y="205.5" width="315" height="65.75" rx="9"/>
<text class="f-b f-l" x="38" y="232.1">DCL: control access</text>
<text class="f-c f-l" x="38" y="256.1">GRANT, REVOKE</text>
<path class="f-conn" d="M12,44 V238.375 H24.5"/>
</svg>
</figure>

<p class="caption">DDL builds the shelves, DML puts things on them and reads them, DCL decides who has the key.</p>

The test that never fails: does the command change **what the table looks like** (DDL), **what is written in it** (DML), or **who may touch it** (DCL)?

Oracle also offers **PL/SQL**, a programming language with variables, loops, conditions and error handling that runs inside the database. The last two lessons cover it.

### Writing SQL in Oracle

A few rules hold for every command in this course:

- A command ends with a semicolon `;`.
- Keywords and table names are not case sensitive: `select`, `SELECT` and `Select` are the same.
- Text values go between **single quotes**, and they are case sensitive: `'CLERK'` is not `'clerk'`.
- A comment starts with `--` and runs to the end of the line.

```sql
-- every employee of department 20
SELECT ENAME, SAL FROM EMP WHERE DEPTNO = 20;
```

### Your tools: Oracle XE and SQL Developer (TP 0)

TP 0 installs two programs:

| Program | Role |
| --- | --- |
| Oracle Database XE 11g R2 | the DBMS itself, the server that stores the data |
| SQL Developer | a window where you type SQL and see the results |

Points from TP 0 worth remembering:

- During installation you choose one password for the two administrator accounts, **SYS** and **SYSTEM**.
- The server listens on port **1521**. Two Windows services start with the computer: `OracleServiceXE` and `OracleXETNSListener`. You can switch them to manual start to save memory.
- To check that the server works, open **Run SQL Command Line**, type `connect`, give `system` and your password. The answer `Connected` means the installation is good.
- In SQL Developer, you then create a **connection** to this server. The usual values for Oracle XE on your own computer are the user `system`, your password, the host `localhost`, the port 1521 and the SID `xe`.

<details><summary>Check yourself: which group does UPDATE belong to, and which group does ALTER TABLE belong to?</summary>

`UPDATE` is DML: it changes values inside rows. `ALTER TABLE` is DDL: it changes the structure of the table, such as adding a column.

</details>

### Common mistakes

- Mixing up DDL and DML. `ALTER TABLE` changes the structure (DDL). `UPDATE` changes the rows (DML).
- Thinking NULL means 0. NULL means "no value"; `800 + NULL` is NULL, not 800.
- Writing text with double quotes. In Oracle, `"CLERK"` is a column name; the text value is `'CLERK'`.
- Thinking data and information are the same. Information is data plus meaning.

### In one sentence

A DBMS such as Oracle stores data once, in tables, for many users. You talk to it in SQL: DDL for the structure, DML for the rows and DCL for the rights.

## Learn (beginner)

This version starts from zero. You do not need to know anything about computers or databases. Read one step, answer its small question, and only then go on.

### What you will be able to do

- Say what a database and a DBMS are, in one sentence each.
- Read a table: find a row, a column and an empty cell.
- Read a schema line such as `EMP (EMPNO, ENAME, DEPTNO#)`.
- Sort any SQL command into DDL, DML or DCL without hesitating.
- Know what TP 0 installs and how to check that it works.

### Step 1: one list instead of many copies

Picture a school with paper registers. Two teachers each keep their own list of students. A student moves house. One teacher writes the new address, the other does not. Now there are two addresses, and nobody knows which one is true.

A **database** fixes this. There is **one** list, kept in **one** place, and everybody uses that same list. Change the address once, and everybody sees the new address.

<details><summary>Try it: why is it dangerous to keep the same address in two places?</summary>

Because one copy can change while the other stays old. Then the two copies disagree, and nobody knows which one is right.

</details>

### Step 2: data and information

**Data** is a raw value: `350.5`. On its own it tells you nothing. Is it dinars? Kilos? A score?

**Information** is data with its meaning: "client 1 owes 350.5 dinars".

So: information = data + meaning. A database keeps the data and its meaning together, because each value sits in a named column.

<details><summary>Try it: is "20" data or information? And "Department 20 is RESEARCH, in Dallas"?</summary>

"20" alone is data. The sentence about department 20 is information, because it says what the 20 means.

</details>

### Step 3: the DBMS, the program that looks after the data

The **database** is the stored data. The **DBMS** (in French, SGBD) is the program that manages it. You never touch the data directly: you ask the DBMS, and it does the work.

Examples of DBMS: Oracle, MySQL, PostgreSQL, SQL Server. **This course uses Oracle.**

What we expect from a DBMS, with the school example:

| We want | School example |
| --- | --- |
| no repeated data | each address is written once |
| consistency | a grade outside 0 to 20 is refused |
| sharing | a teacher and the secretary work at the same time |
| safety | after a power cut, nothing is half-written |
| security | a student can read their grades but not change them |

<details><summary>Try it: the DBMS refuses a grade of 25. Which goal is that?</summary>

Consistency. The DBMS checks a rule ("a grade is between 0 and 20") and refuses data that breaks it.

</details>

### Step 4: a table is a grid

The data lives in **tables**. A table is a grid, like a spreadsheet. This is part of the table `EMP` (employees) used in the TPs:

| EMPNO | ENAME | JOB | SAL | COMM | DEPTNO |
| --- | --- | --- | --- | --- | --- |
| 7369 | SMITH | CLERK | 800 | | 20 |
| 7499 | ALLEN | SALESMAN | 1600 | 300 | 30 |
| 7839 | KING | PRESIDENT | 5000 | | 10 |

Three words to learn:

| Word | Meaning | In the grid |
| --- | --- | --- |
| column | one kind of information | goes **down**: all the salaries |
| row | one thing, fully described | goes **across**: everything about SMITH |
| NULL | an empty cell: "no value" | SMITH's commission |

**NULL is not zero.** It means "we do not know" or "it does not apply". SMITH earns no commission, so SMITH's `COMM` cell is empty: NULL.

<details><summary>Try it: in the grid, what is ALLEN's job, and what is KING's commission?</summary>

ALLEN is a SALESMAN. KING's commission is NULL: the cell is empty.

</details>

### Step 5: reading a schema line

On paper, the TPs do not draw the whole grid. They write one line with the table's name and its columns. This line is the **schema**:

```text
EMP (EMPNO, ENAME, JOB, MGR#, HIREDATE, SAL, COMM, DEPTNO#)
```

Read it like this:

| Piece | Meaning |
| --- | --- |
| `EMP` | the name of the table |
| inside the brackets | the columns, in order |
| the first column, often underlined | the **primary key**: a value that is different for every row, like an ID card number |
| a `#` after a name | a **foreign key**: this column points to a row of **another** table |

`DEPTNO#` means: "this number is the number of a department in the table `DEPT`". The next lesson explains keys slowly.

<details><summary>Try it: in EMP (EMPNO, ENAME, DEPTNO#), which column identifies each employee, and which one points to another table?</summary>

`EMPNO` identifies each employee (primary key). `DEPTNO#` points to the table of departments (foreign key).

</details>

### Step 6: SQL, the language you type

You talk to the DBMS in **SQL**. You say **what** you want, not **how** to get it, like ordering in a restaurant: you name the dish, you do not explain the recipe.

```sql
SELECT ENAME FROM EMP WHERE DEPTNO = 20;
```

This means "give me the names of the employees of department 20". You do not say where to look on the disk: Oracle finds them.

Four writing rules:

1. Every command ends with `;`.
2. Upper or lower case does not matter for the words of SQL: `select` = `SELECT`.
3. Text goes between **single quotes**: `'CLERK'`. Inside the quotes, case matters: `'CLERK'` is not `'clerk'`.
4. A line starting with `--` is a comment, a note for humans.

<details><summary>Try it: what is wrong in SELECT ENAME FROM EMP WHERE JOB = "CLERK"?</summary>

The text uses double quotes. In Oracle, text values need single quotes: `WHERE JOB = 'CLERK'`.

</details>

### Step 7: SQL has three families of commands

Every SQL command belongs to one of three families. Learn this table by heart:

| Family | French | What it does | Commands | School comparison |
| --- | --- | --- | --- | --- |
| DDL | LDD | builds or changes the **structure** | `CREATE`, `ALTER`, `DROP` | buy a register and draw its columns |
| DML | LMD | works with the **rows** | `SELECT`, `INSERT`, `UPDATE`, `DELETE` | read, write, correct or erase lines |
| DCL | LCD | decides **who** may do what | `GRANT`, `REVOKE` | hand out or take back keys |

One question sorts any command: does it change **the shape** of the table, **what is written in it**, or **who can use it**?

| Command | Question | Family |
| --- | --- | --- |
| `ALTER TABLE EMP ADD (EMAIL VARCHAR2(50))` | a new column: the shape changes | DDL |
| `UPDATE EMP SET SAL = 900 WHERE ENAME = 'SMITH'` | a value changes | DML |
| `GRANT SELECT ON EMP TO user1` | someone gets a right | DCL |

The TPs follow this order: TP 1 and 2 are DDL, TP 3 and 4 are DML, TP 5 is DCL.

<details><summary>Try it: DROP TABLE, DELETE, REVOKE. Which family is each?</summary>

`DROP TABLE` is DDL: the whole table disappears, structure included. `DELETE` is DML: it removes rows but the table stays. `REVOKE` is DCL: it takes a right away.

</details>

### Step 8: the tools of TP 0

TP 0 installs two programs on your computer:

| Program | What it is | Comparison |
| --- | --- | --- |
| Oracle Database XE 11g | the DBMS: it stores the data | the kitchen |
| SQL Developer | a window to type SQL and see the answers | the counter where you order |

During the installation you choose **one password** for the two administrator accounts, `SYS` and `SYSTEM`. Write it down.

To check that Oracle works:

1. Open **Run SQL Command Line**.
2. Type `connect`.
3. Give the user `system` and your password.
4. If you read `Connected`, the installation is good.

Then, in SQL Developer, you create a **connection** to this server, and you can type your commands.

<details><summary>Try it: you typed connect, system and your password, and you read Connected. What does it prove?</summary>

That the Oracle server is installed and running, and that your password is right. You can now work in SQL Developer.

</details>

### Exam recipe: DDL, DML or DCL?

1. Read the first word of the command.
2. `CREATE`, `ALTER`, `DROP`: **DDL**, the structure.
3. `SELECT`, `INSERT`, `UPDATE`, `DELETE`: **DML**, the rows.
4. `GRANT`, `REVOKE`: **DCL**, the rights.
5. If the question asks "why", add the test: shape, content or rights.

### Exam-style exercise, solved slowly

**Question.** Classify each command and say in a few words what it does: `CREATE TABLE DEPT (...)`, `INSERT INTO DEPT VALUES (50, 'Computer', 'Monastir')`, `ALTER TABLE DEPT ADD (PHONE VARCHAR2(20))`, `SELECT * FROM DEPT`, `REVOKE INSERT ON AVION FROM user1`, `DELETE FROM DEPT WHERE DEPTNO = 50`.

**Solution, one line at a time.**

| Command | First word | Family | What it does |
| --- | --- | --- | --- |
| `CREATE TABLE DEPT (...)` | CREATE | DDL | builds the new table DEPT |
| `INSERT INTO DEPT VALUES (...)` | INSERT | DML | adds the row of department 50 |
| `ALTER TABLE DEPT ADD (PHONE ...)` | ALTER | DDL | adds a column PHONE to the structure |
| `SELECT * FROM DEPT` | SELECT | DML | reads all the rows |
| `REVOKE INSERT ON AVION FROM user1` | REVOKE | DCL | takes away user1's right to insert into AVION |
| `DELETE FROM DEPT WHERE DEPTNO = 50` | DELETE | DML | removes the row of department 50; the table stays |

The trap is `DELETE` against `DROP`. `DELETE` removes rows (DML). `DROP` removes the whole table (DDL).

### Remember this

- A database is one shared store of data. The DBMS (Oracle here) is the program that manages it.
- Information = data + meaning.
- A table is a grid: columns go down, rows go across, an empty cell is NULL, and NULL is not 0.
- In a schema line, the first column is the primary key and `#` marks a foreign key.
- DDL = structure (CREATE, ALTER, DROP). DML = rows (SELECT, INSERT, UPDATE, DELETE). DCL = rights (GRANT, REVOKE).
- Text goes between single quotes, and every command ends with `;`.

## Key points

- A database is organised, permanent data shared by many users. A DBMS manages it.
- Information is data plus meaning.
- A DBMS avoids repeated data, keeps data consistent, allows sharing, survives crashes and protects access.
- SQL is non-procedural: you ask for a result, not the steps.
- DDL defines structure (CREATE, ALTER, DROP), DML handles data (SELECT, INSERT, UPDATE, DELETE), DCL controls access (GRANT, REVOKE).
- PL/SQL is Oracle's programming language inside the database.

## Cards

Q: What is a DBMS?
A: Software that creates a database, handles its data and controls access to it.

Q: Data versus information?
A: Information is data plus meaning.

Q: What does DDL stand for, and its commands?
A: Data Definition Language: CREATE, ALTER, DROP.

Q: What does DML stand for, and its commands?
A: Data Manipulation Language: SELECT, INSERT, UPDATE, DELETE.

Q: What does DCL stand for, and its commands?
A: Data Control Language: GRANT, REVOKE.

Q: Why is SQL called non-procedural?
A: You describe the result you want, not the steps to get it.

Q: Name three goals of a DBMS.
A: No repeated data, consistency, sharing between users. Also safety after crashes and security.

Q: What is PL/SQL?
A: Oracle's procedural language, with variables, loops, conditions and exceptions.

## Quiz

### Which command is part of DDL?
- [ ] SELECT
- [x] CREATE
- [ ] GRANT
> CREATE defines structure. SELECT is DML and GRANT is DCL.

### What makes data become information?
- [ ] Storing it in a database
- [x] Adding meaning to it
- [ ] Sorting it
> Information is data plus meaning.

### A rule such as "a grade must be between 0 and 20" is mainly about:
- [ ] Security
- [x] Consistency
- [ ] Sharing
> The DBMS enforces rules so the data stays correct.

### SQL is non-procedural. This means:
- [x] You describe the result, not the steps
- [ ] It cannot be used for tables
- [ ] It has no commands
> You say what you want. The DBMS decides how to get it.

## Practice

1. Classify each command as DDL, DML or DCL: DROP TABLE, DELETE, REVOKE, ALTER TABLE, SELECT.
   <details><summary>Solution</summary>

   DDL: DROP TABLE and ALTER TABLE. DML: DELETE and SELECT. DCL: REVOKE.

   </details>

2. Read this schema from TP 3 and answer: `EMP (EMPNO, ENAME, JOB, MGR#, HIREDATE, SAL, COMM, DEPTNO#)`. Which column identifies an employee? Which columns point to another row, and to which table?
   <details><summary>Solution</summary>

   `EMPNO` is the primary key: it identifies each employee. `DEPTNO#` points to a department of the table `DEPT`. `MGR#` points to another employee, the manager, in the same table `EMP`.

   </details>

3. SMITH's commission cell is empty. What does the cell hold, and what is `800 + COMM` for SMITH?
   <details><summary>Solution</summary>

   It holds NULL, "no value". Any arithmetic with NULL gives NULL, so `800 + COMM` is NULL, not 800. The lesson on SELECT shows how to replace NULL by 0 with `NVL`.

   </details>
