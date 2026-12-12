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

A **database** is organised data stored permanently, so many users can read and change it at the same time, safely. A **DBMS** (database management system) is the software that looks after it. Oracle is the DBMS used in this course.

Data is raw: `20`, `Tunis`, `350.5`. Information is data with meaning: "Salim lives in Tunis and owes 350.5". A database stores data so it can be turned back into information.

### Why not just use files?

Separate files lead to repeated data, errors when one copy changes and not the other, and programs tied to one file format. A DBMS fixes this with one shared store.

| Goal of a DBMS | What it means |
| --- | --- |
| No redundancy | Each fact is stored once |
| Consistency | Rules such as `age > 0` are always respected |
| Sharing | Many users work on the same data at once |
| Safety after a crash | The database returns to a correct state |
| Security | Each user only gets the rights they need |

### Three languages in one: SQL

SQL (Structured Query Language) is the language you use to talk to a relational DBMS. It is **non-procedural**: you say what result you want, not how to compute it. Its commands fall into three groups.

```mermaid
flowchart LR
  SQL[SQL] --> DDL["DDL: define the structure<br/>CREATE, ALTER, DROP"]
  SQL --> DML["DML: handle the data<br/>SELECT, INSERT, UPDATE, DELETE"]
  SQL --> DCL["DCL: control access<br/>GRANT, REVOKE"]
```

<p class="caption">DDL builds the shelves, DML puts things on them, DCL decides who has the key.</p>

Oracle adds **PL/SQL**, a programming language with loops, conditions and error handling that runs inside the database.

<details><summary>Check yourself: which group does UPDATE belong to?</summary>

DML. It changes the data in a table, not the table's structure.

</details>

### Common mistakes

- Mixing up DDL and DML. `ALTER TABLE` changes the structure (DDL). `UPDATE` changes the rows (DML).
- Thinking data and information are the same. Information is data plus meaning.

## Learn (beginner)

### Think of a school office

Picture a school office with paper registers: one for students, one for courses. Two teachers each keep their own copy of the student list. One copy gets a new address, the other does not. Now nobody knows which is right.

A **database** fixes this. There is one list, kept in one place, and everyone uses it.

### Data and information

Data is a raw fact, like `350.5`. By itself it tells you nothing. Is it dinars, kilos or a score?

Information is data with its meaning attached: "the balance of client 1 is 350.5 dinars". We write this as: information = data + meaning.

### What is a DBMS?

The database is the stored data. The **DBMS** is the program that manages it. It lets you create the database, change what is inside, and decide who may look at what.

Examples: Oracle, MySQL, PostgreSQL, SQL Server, Access. In this course we use Oracle.

### What do we want from a DBMS?

Think of the school office again.

1. **No repeated data.** One address, stored once.
2. **Consistency.** A grade must be between 0 and 20. The DBMS refuses anything else.
3. **Sharing.** The teacher and the secretary can both work at the same time.
4. **Safety.** If the power goes out, nothing is left half-written.
5. **Security.** A student can see their own grades, but not change them.

### SQL has three jobs

SQL is the language you type to the database. You say what you want, like ordering at a restaurant. You do not explain how to cook it.

Its commands are split into three groups, one per job:

| Job | Name | Commands | School office comparison |
| --- | --- | --- | --- |
| Build the structure | DDL | CREATE, ALTER, DROP | Buy the register and rule its columns |
| Work with the data | DML | SELECT, INSERT, UPDATE, DELETE | Write, correct and read the lines |
| Control access | DCL | GRANT, REVOKE | Hand out and take back keys |

```mermaid
flowchart LR
  SQL[SQL] --> DDL["DDL<br/>CREATE, ALTER, DROP"]
  SQL --> DML["DML<br/>SELECT, INSERT, UPDATE, DELETE"]
  SQL --> DCL["DCL<br/>GRANT, REVOKE"]
```

<details><summary>Check yourself: you want to add a new column "email" to a table. DDL or DML?</summary>

DDL. You are changing the structure, so you use ALTER TABLE.

</details>

### PL/SQL

SQL alone cannot loop or take decisions. Oracle adds **PL/SQL**, a small programming language that runs inside the database. You meet it in the last two lessons.

### Mistakes students make

- Saying "DML" when they mean "DDL". Structure is DDL. Rows are DML.
- Saying data and information are the same thing.

### In one sentence

A DBMS stores data once, safely, for many users, and SQL talks to it with three groups of commands: DDL, DML and DCL.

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
