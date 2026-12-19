---
id: insert-update-delete
title: Adding, changing and deleting rows
lang: en
minutes: 25
tags: [database, chapter-3, dml]
prereqs: [create-tables]
sources:
  - title: TP 3, LMD et requêtes (EMP, DEPT)
    url: https://drive.google.com/file/d/1x0RwWkLzzabPpurlJdS8XTgiAd9TywXE/view
---

## Learn

Three commands change the **rows** of a table: `INSERT` adds rows, `UPDATE` changes values in rows, `DELETE` removes rows. They are DML (data manipulation language): the structure of the table stays as it is. TP 3 exercises 2 to 5 practise all three on `EMP`, `DEPT` and `SALGRADE`.

### INSERT: one row at a time

```sql
INSERT INTO DEPT (DEPTNO, DNAME, LOC)
VALUES (50, 'Computer', 'Monastir');
```

- List the columns, then give the values **in the same order**.
- Text and dates go between single quotes. Numbers do not.
- A column you leave out gets NULL, or its `DEFAULT`.
- To write "no value", write `NULL` without quotes.

Without the column list, you must give every column in the table's order. It works, but it breaks silently the day a column is added. List the columns.

In Oracle 11g, one `INSERT ... VALUES` adds **one** row. Filling `EMP` in TP 3 exercise 2 takes 14 commands.

Insert the parents first: `DEPT` before `EMP`. Inside `EMP`, each manager must come before the employees they manage, because of the `MGR` foreign key. The TP lists SMITH first, but SMITH's manager is FORD. So insert KING, then JONES, BLAKE and CLARK, then FORD and SCOTT, then the others.

**Dates.** The safest way is `TO_DATE` with an explicit format:

```sql
INSERT INTO EMP (EMPNO, ENAME, JOB, MGR, HIREDATE, SAL, COMM, DEPTNO)
VALUES (7839, 'KING', 'PRESIDENT', NULL, TO_DATE('17-11-1981', 'DD-MM-YYYY'), 5000, NULL, 10);
```

A plain `'17-NOV-81'` also works when Oracle's language is English, because it matches the default format `DD-MON-RR`. With a French setting it fails. `TO_DATE` works everywhere. `SYSDATE` gives today's date and time.

**Copying rows from a query.** `INSERT ... SELECT` adds every row the query returns, with no `VALUES`:

```sql
INSERT INTO EMP_ARCHIVE (EMPNO, ENAME, SAL)
SELECT EMPNO, ENAME, SAL FROM EMP WHERE DEPTNO = 10;
```

### When an INSERT is refused

Every constraint is checked on every new row. TP 3 exercise 3 shows the foreign keys at work:

| TP 3 | Insert | Oracle says | Why |
| --- | --- | --- | --- |
| 3.2 | an employee in department 80 | `ORA-02291: integrity constraint (FK_EMP_DEPT) violated - parent key not found` | no row of `DEPT` has `DEPTNO = 80` |
| 3.3 | an employee whose `MGR` is 9999 | `ORA-02291 ... (FK_EMP_MGR) ...` | no row of `EMP` has `EMPNO = 9999` |

The other usual refusals: `ORA-00001: unique constraint violated` (a duplicate key), `ORA-01400: cannot insert NULL` (a `NOT NULL` column left empty), and `ORA-02290: check constraint violated`. The name in brackets is the constraint's name, which is why we name them.

### UPDATE

```sql
UPDATE EMP
SET    SAL = SAL * 1.05
WHERE  DEPTNO = 10;
```

Read it: "in EMP, for the rows where DEPTNO is 10, the new SAL is the old SAL times 1.05". On the right of `=`, `SAL` is the **old** value.

- `SET` can change several columns, separated by commas.
- A new value can be a constant, a calculation, `NULL`, `SYSDATE`, or a subquery in brackets.
- `WHERE` chooses the rows. **Without `WHERE`, every row changes.**
- One `UPDATE` changes one table only.

**A subquery as the new value, or in the WHERE.** TP 3 question 4.4 moves the Accounting employees to JONES's department. Neither number is given, so two subqueries find them:

```sql
UPDATE EMP
SET    DEPTNO = (SELECT DEPTNO FROM EMP  WHERE ENAME = 'JONES')
WHERE  DEPTNO = (SELECT DEPTNO FROM DEPT WHERE DNAME = 'ACCOUNTING');
```

A subquery used as a value must return **one** row. If it returns two, Oracle stops with `ORA-01427: single-row subquery returns more than one row`. If it returns none, the value becomes NULL.

**Text comparisons are case-sensitive.** The TP writes "Accounting" and "Jones", but the table holds `'ACCOUNTING'` and `'JONES'`. `WHERE DNAME = 'Accounting'` finds nothing and changes 0 rows, with no error. Write the value as it is stored, or compare with `UPPER(DNAME) = 'ACCOUNTING'`.

**A correlated subquery.** A subquery can use the row being updated, through an alias. In TP 3 question 4.6 each Chicago employee gets the highest salary and the average commission **of their own department**:

```sql
UPDATE EMP e
SET    SAL      = (SELECT MAX(SAL)  FROM EMP WHERE DEPTNO = e.DEPTNO),
       COMM     = (SELECT AVG(COMM) FROM EMP WHERE DEPTNO = e.DEPTNO),
       HIREDATE = SYSDATE,
       DEPTNO   = (SELECT DEPTNO FROM DEPT WHERE LOC = 'BOSTON')
WHERE  e.DEPTNO = (SELECT DEPTNO FROM DEPT WHERE LOC = 'CHICAGO');
```

Oracle computes every subquery on the data **as it was when the command started**. So `MAX` and `AVG` use department 30 before anyone moves, even though `DEPTNO` changes in the same command.

On the TP data that gives `SAL = 2850` (BLAKE's) and `COMM = 550`. `AVG` ignores the NULL commissions: (300 + 500 + 1400 + 0) / 4 = 550.

### DELETE

```sql
DELETE FROM EMP WHERE ENAME = 'SMITH';
DELETE FROM EMP WHERE JOB = 'CLERK' AND SAL < 1000;
DELETE FROM EMP
WHERE  DEPTNO IN (SELECT DEPTNO FROM DEPT WHERE LOC = 'DALLAS');
DELETE FROM EMP WHERE HIREDATE > TO_DATE('23-01-1982', 'DD-MM-YYYY');
```

`DELETE` removes whole rows; there is no column list. **Without `WHERE`, every row goes.** Use `IN` with a subquery when it may return several values.

"After 23 January 1982" means `>`, so MILLER, hired on that day, stays. On the TP data, the last command removes SCOTT and ADAMS (both hired in 1987).

**A parent with children cannot go.** If a row is referenced by a foreign key, deleting it is refused: `ORA-02292: integrity constraint violated - child record found`. Delete or move the children first, or declare the foreign key with `ON DELETE CASCADE` (see the CREATE TABLE lesson).

### COMMIT and ROLLBACK

Your changes are not final until you save them. Until then, other sessions do not see them, and you can cancel them.

| Command | Effect |
| --- | --- |
| `COMMIT;` | saves every change since the last commit |
| `ROLLBACK;` | cancels every change since the last commit |
| `SAVEPOINT a;` then `ROLLBACK TO a;` | cancels only what came after the point `a` |

A DDL command (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`) commits automatically. In the TP, `COMMIT` after exercise 2. Then you can try the updates and deletes, and `ROLLBACK` to get the original data back.

### The chapter 3 slides, checked in Oracle

Three slide examples need a small fix before Oracle runs them:

| Slide | As printed | Oracle answers | Write instead |
| --- | --- | --- | --- |
| Insert the second client | `VALUES (1, 'Nadia', 'Sousse')` | `ORA-00001: unique constraint (...) violated` | `VALUES (2, 'Nadia', 'Sousse')`: client 1 already exists |
| Copy rows from another table | `SELECT (colonne1, colonne2, ...)` | `ORA-00907: missing right parenthesis` | `SELECT colonne1, colonne2, ...` with no brackets |
| Two tables in one UPDATE | `UPDATE Client, Commande SET ...` | `ORA-00971: missing SET keyword` | two `UPDATE` commands, as the slide says |

The copy from another table, written the Oracle way:

```sql
INSERT INTO ClientArchive (Numclient, Nom, Ville, Telephone, Solde)
SELECT Numclient, Nom, Ville, Telephone, Solde
FROM Client
WHERE Ville = 'Tunis';
```

```text
1 row created.
```

There is no `VALUES` in this form: the `SELECT` gives the rows. It must return as many columns as the list in brackets, in the same order.

<details><summary>Check yourself: Client has 5 columns. What does `INSERT INTO Client VALUES (4, 'Tunis', '20112233', 350.5);` give?</summary>

`ORA-00947: not enough values`. Without a column list, Oracle expects one value for every column, in the table's order. Here the name is missing.

</details>

### Worked example: TP 3, exercise 4

Start from the original data.

```sql
-- 4.1  +5% for department 10: CLARK 2450 -> 2572.5, KING 5000 -> 5250, MILLER 1300 -> 1365
UPDATE EMP SET SAL = SAL * 1.05 WHERE DEPTNO = 10;

-- 4.2  +100 for every CLERK
UPDATE EMP SET SAL = SAL + 100 WHERE JOB = 'CLERK';

-- 4.3  OPERATIONS moves to SOUSSE
UPDATE DEPT SET LOC = 'SOUSSE' WHERE DNAME = 'OPERATIONS';

-- 4.4  the ACCOUNTING employees move to JONES's department (20)
UPDATE EMP
SET    DEPTNO = (SELECT DEPTNO FROM EMP  WHERE ENAME = 'JONES')
WHERE  DEPTNO = (SELECT DEPTNO FROM DEPT WHERE DNAME = 'ACCOUNTING');

-- 4.5  new limits for grades 4 and 5
UPDATE SALGRADE SET HISAL = 4000 WHERE GRADE = 4;
UPDATE SALGRADE SET LOSAL = 4001 WHERE GRADE = 5;
```

Question 4.6 is the correlated `UPDATE` shown above. **Watch the order.** After 4.3, no department is in BOSTON any more: OPERATIONS was the one, and it is now in SOUSSE. The subquery `WHERE LOC = 'BOSTON'` then returns no row, and the Chicago employees would get `DEPTNO = NULL`.

Run `SELECT DEPTNO FROM DEPT WHERE LOC = 'BOSTON'` first. If it returns nothing, run 4.6 before 4.3, or `ROLLBACK` to the original data.

The same thing happens in exercise 5. After 4.4, KING is in department 20, which is in DALLAS. So 5.4 tries to delete KING too, and is refused (`ORA-02292`), because BLAKE's `MGR` is KING. The TP questions run in order, so each answer depends on the ones before it. Check the data with a `SELECT` before every `UPDATE` or `DELETE`.

<details><summary>Check yourself: after 4.2, which CLERKs earn less than 1000 (question 5.3)?</summary>

Only SMITH: 800 + 100 = 900. JAMES now has 950 + 100 = 1050. If SMITH was already deleted in 5.2, question 5.3 deletes no row, and that is correct, not an error.

</details>

### Common mistakes

- Forgetting `WHERE` in an `UPDATE` or `DELETE`. Every row is changed or deleted.
- Writing a value with the wrong case: `'Jones'` does not match `'JONES'`.
- Using `=` with a subquery that returns several rows. Use `IN`.
- Putting text or a date without quotes, or a number with quotes into a calculation.
- Forgetting `COMMIT`. Other sessions do not see the changes, and a `ROLLBACK` or a crash cancels them.
- Deleting a parent row that still has children.
- Putting brackets around the column list of `SELECT` in an `INSERT ... SELECT`, as the slide's syntax shows. Oracle refuses with `ORA-00907`.

### In one sentence

`INSERT` adds rows, `UPDATE ... SET ... WHERE` changes them, `DELETE ... WHERE` removes them, every constraint is checked on each row, and nothing is final until `COMMIT`.

## Learn (beginner)

This version starts from zero. The tables exist; now you put rows in them, change the rows, and remove them. We use the TP 3 tables all the way: `DEPT`, `EMP` and `SALGRADE`.

### What you will be able to do

- Add a row with `INSERT`, including text, dates and empty values.
- Change values with `UPDATE`, for all rows or only some.
- Remove rows with `DELETE`.
- Read Oracle's refusal and know why it said no.
- Save your work with `COMMIT`, or cancel it with `ROLLBACK`.

### Step 1: a table is a grid of rows

`DEPT` has 4 rows. Each row is one department:

| DEPTNO | DNAME | LOC |
| --- | --- | --- |
| 10 | ACCOUNTING | NEW YORK |
| 20 | RESEARCH | DALLAS |
| 30 | SALES | CHICAGO |
| 40 | OPERATIONS | BOSTON |

Three commands work on the rows:

- `INSERT` adds a new row at the bottom.
- `UPDATE` changes values inside rows.
- `DELETE` removes rows.

The columns never change with these commands. Changing columns was the `ALTER TABLE` lesson.

<details><summary>Try it: you want to change the city of department 30. Which command?</summary>

`UPDATE`: the row already exists, you change a value in it.

</details>

### Step 2: INSERT, the shape

```sql
INSERT INTO DEPT (DEPTNO, DNAME, LOC)
VALUES (50, 'Computer', 'Monastir');
```

Read it as a matching game:

| Column | DEPTNO | DNAME | LOC |
| --- | --- | --- | --- |
| Value | 50 | 'Computer' | 'Monastir' |

First column with first value, second with second, third with third. Same number of each.

<details><summary>Try it: insert department 60, called 'Design', in 'Sfax'.</summary>

```sql
INSERT INTO DEPT (DEPTNO, DNAME, LOC) VALUES (60, 'Design', 'Sfax');
```

</details>

### Step 3: quotes, or no quotes?

- **Text** goes between single quotes: `'Monastir'`.
- **Numbers** have no quotes: `50`, `1250.5`.
- **Empty** is the word `NULL`, with no quotes.

`'NULL'` with quotes would be the 4-letter text N-U-L-L, not an empty value.

<details><summary>Try it: KING has no manager and no commission. What do you write for MGR and COMM?</summary>

`NULL` for both, without quotes.

</details>

### Step 4: dates with TO_DATE

A date needs to be told its format. `TO_DATE` does that:

```sql
TO_DATE('17-11-1981', 'DD-MM-YYYY')
```

Read it: "the text `17-11-1981` is a date written as day-month-year". `DD` = day, `MM` = month, `YYYY` = year with 4 digits.

So the full row of KING is:

```sql
INSERT INTO EMP (EMPNO, ENAME, JOB, MGR, HIREDATE, SAL, COMM, DEPTNO)
VALUES (7839, 'KING', 'PRESIDENT', NULL, TO_DATE('17-11-1981', 'DD-MM-YYYY'), 5000, NULL, 10);
```

For today's date, write `SYSDATE`.

<details><summary>Try it: write ADAMS's hire date, 23 May 1987, with TO_DATE.</summary>

`TO_DATE('23-05-1987', 'DD-MM-YYYY')`

</details>

### Step 5: when Oracle says no to an INSERT

Every rule of the table is checked on the new row. Try TP 3 question 3.2: an employee in department 80.

```sql
INSERT INTO EMP (EMPNO, ENAME, DEPTNO) VALUES (8000, 'SAMI', 80);
```

Oracle answers:

```text
ORA-02291: integrity constraint (FK_EMP_DEPT) violated - parent key not found
```

Read it piece by piece:

- `FK_EMP_DEPT` is the name of the rule that was broken: the foreign key from EMP to DEPT.
- `parent key not found` means: the department 80 does not exist in DEPT.

Question 3.3 is the same with `MGR`: a manager number that is not in EMP breaks `FK_EMP_MGR`.

Other answers you will meet:

| Oracle says | It means |
| --- | --- |
| `ORA-00001: unique constraint violated` | this key is already used |
| `ORA-01400: cannot insert NULL` | a required column was left empty |
| `ORA-02290: check constraint violated` | a CHECK rule is broken |

<details><summary>Try it: you insert department 10 again. What does Oracle say?</summary>

`ORA-00001: unique constraint violated`, because 10 is already the key of ACCOUNTING.

</details>

### Step 6: UPDATE, the shape

```sql
UPDATE DEPT
SET    LOC = 'SOUSSE'
WHERE  DNAME = 'OPERATIONS';
```

Three parts:

1. `UPDATE` which table.
2. `SET` which column gets which new value.
3. `WHERE` which rows.

This is TP 3 question 4.3: OPERATIONS moves to SOUSSE.

<details><summary>Try it: department 20 moves to 'TUNIS'. Write the UPDATE.</summary>

```sql
UPDATE DEPT SET LOC = 'TUNIS' WHERE DEPTNO = 20;
```

</details>

### Step 7: a new value calculated from the old one

```sql
UPDATE EMP
SET    SAL = SAL + 100
WHERE  JOB = 'CLERK';
```

On the right of `=`, `SAL` is the **old** salary. So "new salary = old salary + 100". SMITH goes from 800 to 900.

For a percentage, multiply: +5% is `SAL * 1.05`. KING goes from 5000 to 5250.

<details><summary>Try it: give department 10 a 5% raise (question 4.1).</summary>

```sql
UPDATE EMP SET SAL = SAL * 1.05 WHERE DEPTNO = 10;
```

</details>

### Step 8: the danger of forgetting WHERE

```sql
UPDATE EMP SET SAL = 0;
```

No `WHERE` means **all rows**. Every employee now earns 0. Oracle does not warn you.

Habit to keep: before an `UPDATE` or a `DELETE`, run a `SELECT` with the same `WHERE`. You see exactly which rows will be touched.

```sql
SELECT * FROM EMP WHERE JOB = 'CLERK';      -- look first
UPDATE EMP SET SAL = SAL + 100 WHERE JOB = 'CLERK';   -- then change
```

<details><summary>Try it: what does DELETE FROM EMP; do?</summary>

It deletes every employee. The table stays, empty.

</details>

### Step 9: capitals matter

The table holds `'JONES'` in capitals. This finds nothing:

```sql
WHERE ENAME = 'Jones'
```

Oracle compares text letter by letter, and `J-o-n-e-s` is not `J-O-N-E-S`. There is no error: just 0 rows changed. The TP writes "Jones" and "Accounting", but you must write `'JONES'` and `'ACCOUNTING'`.

<details><summary>Try it: you run UPDATE ... WHERE DNAME = 'Sales' and Oracle says "0 rows updated". Why?</summary>

The table holds `'SALES'` in capitals. Write `WHERE DNAME = 'SALES'`.

</details>

### Step 10: a value you don't know yet, found by a SELECT

Question 4.4: move the ACCOUNTING employees to JONES's department. You don't know the numbers. Ask with small `SELECT`s in brackets:

```sql
UPDATE EMP
SET    DEPTNO = (SELECT DEPTNO FROM EMP  WHERE ENAME = 'JONES')
WHERE  DEPTNO = (SELECT DEPTNO FROM DEPT WHERE DNAME = 'ACCOUNTING');
```

Do it in your head first:

- `(SELECT DEPTNO FROM EMP WHERE ENAME = 'JONES')` gives 20.
- `(SELECT DEPTNO FROM DEPT WHERE DNAME = 'ACCOUNTING')` gives 10.
- So the command means: `SET DEPTNO = 20 WHERE DEPTNO = 10`.

The `SELECT` in brackets must give **one** value. If it gives two, Oracle stops (`ORA-01427`).

<details><summary>Try it: replace each bracket by its value in UPDATE EMP SET SAL = (SELECT SAL FROM EMP WHERE ENAME = 'FORD') WHERE ENAME = 'ADAMS';</summary>

FORD earns 3000, so it means `UPDATE EMP SET SAL = 3000 WHERE ENAME = 'ADAMS';`.

</details>

### Step 11: DELETE, the shape

```sql
DELETE FROM EMP
WHERE  ENAME = 'SMITH';
```

Only two parts: which table, which rows. There is no column list: a whole row goes.

Several conditions join with `AND`:

```sql
DELETE FROM EMP WHERE JOB = 'CLERK' AND SAL < 1000;
```

When the `WHERE` needs a list from another table, use `IN`:

```sql
DELETE FROM EMP
WHERE  DEPTNO IN (SELECT DEPTNO FROM DEPT WHERE LOC = 'DALLAS');
```

<details><summary>Try it: delete the employees hired after 23 January 1982 (question 5.5).</summary>

```sql
DELETE FROM EMP WHERE HIREDATE > TO_DATE('23-01-1982', 'DD-MM-YYYY');
```

"After" is `>`, so MILLER, hired on that very day, stays. SCOTT and ADAMS go.

</details>

### Step 12: a parent with children cannot be deleted

BLAKE's manager is KING. If you try to delete KING:

```text
ORA-02292: integrity constraint (FK_EMP_MGR) violated - child record found
```

`child record found`: someone still points to KING. Delete or move the children first.

<details><summary>Try it: can you delete department 30 from DEPT while SALES employees exist?</summary>

No. The employees of department 30 are its children. Oracle answers `ORA-02292`.

</details>

### Step 13: COMMIT saves, ROLLBACK cancels

Your changes are a draft until you save them.

- `COMMIT;` saves everything since the last save.
- `ROLLBACK;` throws away everything since the last save.

Good plan for TP 3: insert all the data, then `COMMIT`. Try the updates and deletes. If something goes wrong, `ROLLBACK` brings the saved data back.

<details><summary>Try it: you delete all employees by mistake, without COMMIT. What do you type?</summary>

`ROLLBACK;` The employees come back as they were at the last `COMMIT`.

</details>

### Exam recipe: write an INSERT, UPDATE or DELETE

1. Find the verb: add → `INSERT`, change → `UPDATE`, remove → `DELETE`.
2. Find the table.
3. `INSERT`: list the columns, then the values in the same order. Quotes for text and dates, `NULL` for empty.
4. `UPDATE`: `SET column = new value`. The old value can be used on the right.
5. Write the `WHERE`. If a number is not given, find it with a `SELECT` in brackets.
6. Write text values in capitals, as they are stored.
7. Before running, check with a `SELECT` that uses the same `WHERE`.
8. To copy rows from another table: `INSERT INTO t (cols) SELECT cols FROM source WHERE ...;`, with no `VALUES` and no brackets after `SELECT`.

### Exam-style exercise, solved slowly

**Question (TP 3, exercise 5, on the original data).** (5.1) delete the department in Monastir; (5.2) delete SMITH; (5.3) delete the CLERKs who earn less than 1000; (5.4) delete the employees who work in DALLAS.

**5.1.** The verb is "delete", the table is `DEPT`, the row is the one with `LOC = 'Monastir'`. It was inserted with that exact case, so write it the same way. No employee is in department 50, so nothing blocks it.

```sql
DELETE FROM DEPT WHERE LOC = 'Monastir';
```

**5.2.** Table `EMP`, the row of SMITH. Nobody has SMITH as manager, so nothing blocks it.

```sql
DELETE FROM EMP WHERE ENAME = 'SMITH';
```

**5.3.** Two conditions, both must be true: `AND`.

```sql
DELETE FROM EMP WHERE JOB = 'CLERK' AND SAL < 1000;
```

On the original data the CLERKs are SMITH 800, ADAMS 1100, JAMES 950 and MILLER 1300. SMITH is already gone, so only JAMES is deleted.

**5.4.** `EMP` has no city. The city is in `DEPT`. So find the department numbers in DALLAS first, with `IN` in case there are several:

```sql
DELETE FROM EMP
WHERE  DEPTNO IN (SELECT DEPTNO FROM DEPT WHERE LOC = 'DALLAS');
```

The subquery gives 20. JONES, SCOTT, ADAMS and FORD are deleted. They managed each other, but they all go in the same command, so no child is left behind.

**Watch out if you ran exercise 4 first.** After 4.4, KING is in department 20 too. Then 5.4 tries to delete KING, and Oracle refuses (`ORA-02292`), because BLAKE's manager is KING. The TP questions follow each other, so always look at the data with a `SELECT` before you change it.

### Remember this

- `INSERT INTO t (columns) VALUES (values);` in the same order.
- Text and dates in quotes, numbers without, empty is `NULL`. Dates: `TO_DATE('dd-mm-yyyy', 'DD-MM-YYYY')`.
- `UPDATE t SET col = new value WHERE ...;` The old value can be used on the right.
- `DELETE FROM t WHERE ...;`
- No `WHERE` = every row.
- Text is compared with its capitals.
- A missing number? Find it with a `SELECT` in brackets.
- `COMMIT` saves, `ROLLBACK` cancels.

## Key points

- `INSERT INTO t (cols) VALUES (values)`. List the columns, text uses single quotes.
- Missing columns become `NULL`.
- `INSERT INTO t (cols) SELECT ... FROM ... WHERE ...` copies rows.
- `UPDATE t SET col = value WHERE condition`. One table at a time.
- `DELETE FROM t WHERE condition`.
- Without `WHERE`, UPDATE and DELETE affect every row.

## Cards

Q: Insert a row in a table?
A: `INSERT INTO t (c1, c2) VALUES (v1, v2);`

Q: What goes between single quotes in an INSERT?
A: Text values (and dates written as text).

Q: Copy rows from another table?
A: `INSERT INTO t (cols) SELECT cols FROM source WHERE cond;`

Q: Change values in existing rows?
A: `UPDATE t SET col = value WHERE condition;`

Q: Can one UPDATE change two tables?
A: No. SQL updates one table per command.

Q: What if UPDATE or DELETE has no WHERE?
A: It applies to every row of the table.

Q: Add the prefix +216 to every phone?
A: `UPDATE Client SET phone = '+216' || phone;`

Q: Remove rows with a salary under 500?
A: `DELETE FROM EMP WHERE SAL < 500;`

Q: You must delete readers who still have loans. How?
A: Delete their rows in the child table first (`DELETE FROM Emprunt WHERE idLect IN (SELECT ...)`), then the readers. Otherwise Oracle refuses (`ORA-02292`).

Q: What is wrong with `INSERT INTO ClientArchive (id, nom) SELECT (id, nom) FROM Client;`?
A: The brackets after `SELECT`. Oracle refuses with `ORA-00907`; write `SELECT id, nom FROM Client`.

## Quiz

### What does `UPDATE Client SET city = 'Tunis';` do?
- [ ] Changes only the first client
- [x] Changes the city of every client
- [ ] Nothing, WHERE is required
> Without WHERE, the command applies to every row.

### Which text value is written correctly?
- [ ] `"Karim"`
- [x] `'Karim'`
- [ ] `Karim`
> SQL text uses single quotes.

### Can you update Client and Orders in a single UPDATE?
- [ ] Yes, with a comma
- [x] No, use two UPDATE commands
- [ ] Yes, with JOIN
> UPDATE works on one table.

### What value does a skipped column get in an INSERT?
- [x] NULL, or its default value
- [ ] 0
- [ ] An error is raised
> A missing column is empty unless the column has a DEFAULT. (A NOT NULL column without a default would cause an error.)

## Practice

Use `Client(id_client, nom, ville, tel, solde)` with Karim (Tunis, 450.5), Sana (Sfax, 120) and Amine (Tunis, 500).

1. Insert Lina, from Sousse, phone 20887766, balance 300, id 4.
   <details><summary>Solution</summary>

   ```sql
   INSERT INTO Client (id_client, nom, ville, tel, solde)
   VALUES (4, 'Lina', 'Sousse', '20887766', 300);
   ```

   </details>
2. Make Sana's city the same as Amine's, using a subquery.
   <details><summary>Solution</summary>

   ```sql
   UPDATE Client
   SET ville = (SELECT ville FROM Client WHERE nom = 'Amine')
   WHERE nom = 'Sana';
   ```

   </details>
3. Delete all clients with a balance below 200.
   <details><summary>Solution</summary>

   ```sql
   DELETE FROM Client WHERE solde < 200;
   ```

   </details>
4. TP 3, question 4.5: grade 4 must become 2001 to 4000 and grade 5 4001 to 9999. Write the commands, and say which rows of EMP change.
   <details><summary>Solution</summary>

   ```sql
   UPDATE SALGRADE SET HISAL = 4000 WHERE GRADE = 4;
   UPDATE SALGRADE SET LOSAL = 4001 WHERE GRADE = 5;
   ```

   No row of EMP changes. SALGRADE is a separate table, and an employee's grade is found by comparing the salary with LOSAL and HISAL when you query.

   </details>
5. In the style of the 2025 test, on the library tables Lecteur(idLect, nom, prenom, ville), Livre(idLivre, titre, nbPages) and Emprunt(idLect, idLivre, duree), with their keys. (a) Add the reader (id=11, nom='Ben Salah', prenom='Sana', ville='Monastir') and the book (id=501, titre='SQL facile', nbPages=250). (b) The book 'SQL facile' now has 280 pages. (c) Reader 11 borrows book 501 for 14 days. (d) This loan becomes 21 days. (e) Delete the readers who live in Monastir.
   <details><summary>Solution</summary>

   ```sql
   INSERT INTO Lecteur (idLect, nom, prenom, ville) VALUES (11, 'Ben Salah', 'Sana', 'Monastir');
   INSERT INTO Livre (idLivre, titre, nbPages) VALUES (501, 'SQL facile', 250);

   UPDATE Livre SET nbPages = 280 WHERE titre = 'SQL facile';

   INSERT INTO Emprunt (idLect, idLivre, duree) VALUES (11, 501, 14);

   UPDATE Emprunt SET duree = 21 WHERE idLect = 11 AND idLivre = 501;

   DELETE FROM Emprunt
   WHERE idLect IN (SELECT idLect FROM Lecteur WHERE ville = 'Monastir');
   DELETE FROM Lecteur WHERE ville = 'Monastir';
   ```

   The two parents get their rows before the loan that points to them. One loan is found with both key columns, so the `WHERE` names `idLect` and `idLivre`.

   Question (e) is the trap. Reader 11 still has a loan, so deleting the reader first is refused (`ORA-02292`). Delete the children first, then the parent.

   </details>
