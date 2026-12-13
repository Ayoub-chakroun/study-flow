---
id: joins-subqueries
title: Joins and subqueries
lang: en
minutes: 30
tags: [database, chapter-3, dml, select, tp3]
prereqs: [select-queries]
sources:
  - title: TP 3, LMD et requêtes (EMP, DEPT)
    url: https://drive.google.com/file/d/1x0RwWkLzzabPpurlJdS8XTgiAd9TywXE/view
  - title: TP 4, énoncé
    url: https://drive.google.com/file/d/1fbWrWgqZdTasq8gXnuCEz1hLhxIXnOqx/view
  - title: TP 4, correction
    url: https://drive.google.com/file/d/1g2Ufv9xwHy6uT0FZFuP1KcBLyai8W6Mw/view
---

## Learn

Most real questions need more than one table. `EMP` holds a department **number**, but the department's **name** and **city** are in `DEPT`. Two tools bring them together.

A **join** puts matching rows of two tables side by side. A **subquery** is a query inside another query, whose answer the outer query uses. TP 3 questions 6.9 to 6.17 and all of TP 4 are built on these two tools.

### The inner join

```sql
-- TP 3, 6.9: each employee with the name of their department
SELECT e.ENAME, d.DNAME
FROM   EMP e
JOIN   DEPT d ON e.DEPTNO = d.DEPTNO;
```

For each row of `EMP`, Oracle finds the rows of `DEPT` where the `ON` condition is true, and glues them together. SMITH has `DEPTNO = 20`, the department 20 is RESEARCH, so the result has the row (SMITH, RESEARCH).

- `e` and `d` are **table aliases**: short names, written without `AS` in Oracle.
- A column that exists in both tables must be prefixed: `e.DEPTNO`, not `DEPTNO`. Otherwise Oracle answers `ORA-00918: column ambiguously defined`.
- `JOIN` alone means `INNER JOIN`: a row with no match on the other side **disappears**. Department 40 has no employee, so OPERATIONS is not in the result.

The older form, with a comma and the condition in `WHERE`, gives exactly the same result. You will see both:

```sql
SELECT e.ENAME, d.DNAME
FROM   EMP e, DEPT d
WHERE  e.DEPTNO = d.DEPTNO;
```

**Never forget the join condition.** Without it, every employee is paired with every department: 14 × 4 = 56 rows of nonsense. That is the **Cartesian product**.

<visual name="join-match"></visual>

### Joining three tables, then grouping

A join can be followed by everything from the previous lesson: `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`. TP 4 uses `AVION(idavion, type, marque, capacite)`, `PILOTE(idpilote, nom, ville)` and `VOL(idvol, idpilote, idavion, villedepart, villearrive)`; these are the columns its correction uses.

```sql
-- TP 4, Q10: the pilots who flew at least once with a Boeing
SELECT DISTINCT P.idpilote, P.nom
FROM   PILOTE P
JOIN   VOL    V ON P.idpilote = V.idpilote
JOIN   AVION  A ON V.idavion  = A.idavion
WHERE  A.marque = 'Boeing';
```

`VOL` is in the middle: it holds both foreign keys. Three tables need two join conditions. `DISTINCT` removes the repeats when a pilot flew several Boeing flights.

```sql
-- TP 4, Q4: the pilots with more than two flights
SELECT   P.idpilote, P.nom, COUNT(V.idvol) AS nb_vols
FROM     PILOTE P
JOIN     VOL V ON P.idpilote = V.idpilote
GROUP BY P.idpilote, P.nom
HAVING   COUNT(V.idvol) > 2;
```

`P.nom` is in the `GROUP BY` because it is shown in `SELECT` (the golden rule of the previous lesson).

### Joining a table with itself

`MGR` in `EMP` holds the number of another row of `EMP`. To show the manager's **name**, open `EMP` twice with two aliases, one for the employee and one for the manager:

```sql
-- TP 3, 6.16: each employee with the name of their manager
SELECT e.ENAME AS EMPLOYEE, m.ENAME AS MANAGER
FROM   EMP e
JOIN   EMP m ON e.MGR = m.EMPNO;
```

Read the `ON` slowly: the employee's `MGR` equals the manager's `EMPNO`. SMITH's `MGR` is 7902, and 7902 is FORD, so the row is (SMITH, FORD). The result has 13 rows, not 14: KING has no manager, so the inner join drops the KING row.

### Keeping the rows without a match: the outer join

`LEFT JOIN` keeps **every row of the left table**, and fills the right side with NULL when nothing matches:

```sql
SELECT e.ENAME AS EMPLOYEE, m.ENAME AS MANAGER
FROM   EMP e
LEFT JOIN EMP m ON e.MGR = m.EMPNO;        -- 14 rows: KING, NULL
```

```sql
SELECT d.DNAME, COUNT(e.EMPNO) AS NB
FROM   DEPT d
LEFT JOIN EMP e ON e.DEPTNO = d.DEPTNO
GROUP  BY d.DNAME;                          -- OPERATIONS, 0
```

In the second query, `COUNT(e.EMPNO)` gives 0 for OPERATIONS, because its only row has a NULL `EMPNO`. `COUNT(*)` would give 1. Old Oracle code writes the outer join with `(+)` on the side that may be missing: `WHERE e.MGR = m.EMPNO(+)`.

### A join on a range

The join condition does not have to be `=`. `SALGRADE` gives a range of salaries per grade, so an employee's grade is found with `BETWEEN`:

```sql
SELECT e.ENAME, e.SAL, s.GRADE
FROM   EMP e
JOIN   SALGRADE s ON e.SAL BETWEEN s.LOSAL AND s.HISAL;
```

MILLER (1300) gets grade 2, CLARK (2450) grade 4, KING (5000) grade 5.

### Subqueries that return one value

A subquery in brackets runs first, and the outer query uses its answer. With `=`, `<`, `>`, it must return **one** row.

```sql
-- TP 3, 6.10: the employee with the highest salary
SELECT ENAME, JOB, SAL FROM EMP
WHERE  SAL = (SELECT MAX(SAL) FROM EMP);            -- KING, PRESIDENT, 5000

-- TP 3, 6.11: the employees who earn more than JONES
SELECT ENAME FROM EMP
WHERE  SAL > (SELECT SAL FROM EMP WHERE ENAME = 'JONES');   -- SCOTT, KING, FORD
```

`WHERE SAL = MAX(SAL)` is refused: an aggregate cannot sit in `WHERE`. The subquery is the way to compare each row with a value computed on the whole table.

**Same job, same manager.** For 6.12 to 6.14, compare with JONES's, CLARK's or TURNER's own values. Two conditions use two subqueries:

```sql
-- TP 3, 6.14: same job and same manager as TURNER
SELECT ENAME, JOB FROM EMP
WHERE  JOB = (SELECT JOB FROM EMP WHERE ENAME = 'TURNER')
AND    MGR = (SELECT MGR FROM EMP WHERE ENAME = 'TURNER');
```

The result is ALLEN, WARD, MARTIN and TURNER. TURNER has the same job and manager as TURNER, so that row always matches. Add `AND ENAME <> 'TURNER'` if the question means "the other employees". The same goes for JONES in 6.12 and CLARK in 6.13.

### Subqueries that return a list: IN, NOT IN, ANY, ALL

When the subquery can return several rows, use an operator made for lists:

| Operator | True when | Example |
| --- | --- | --- |
| `IN (subquery)` | the value is in the list | `DEPTNO IN (SELECT DEPTNO FROM DEPT WHERE LOC = 'DALLAS')` |
| `NOT IN (subquery)` | the value is not in the list | `DEPTNO NOT IN (SELECT DEPTNO FROM EMP)` |
| `> ALL (subquery)` | greater than every value | `SAL > ALL (SELECT SAL FROM EMP WHERE DEPTNO = 30)` |
| `< ALL (subquery)` | smaller than every value | see 6.15 below |
| `> ANY (subquery)` | greater than at least one value | `SAL > ANY (SELECT SAL FROM EMP WHERE DEPTNO = 30)` |

```sql
-- TP 3, 6.15: hired before all the employees of department 10
SELECT ENAME FROM EMP
WHERE  HIREDATE < ALL (SELECT HIREDATE FROM EMP WHERE DEPTNO = 10);
```

The earliest hire of department 10 is CLARK, on 9 June 1981. So the answer is SMITH, ALLEN, WARD, JONES and BLAKE. `< (SELECT MIN(HIREDATE) ...)` gives the same result.

**The NOT IN trap.** If the list contains a NULL, `NOT IN` is never true, and the query returns **no row at all**, without an error. When the subquery's column can be NULL, filter it: `NOT IN (SELECT idpilote FROM VOL WHERE idpilote IS NOT NULL)`, or use `NOT EXISTS`.

### Correlated subqueries and EXISTS

A **correlated** subquery uses a column of the outer row, so it runs once per outer row:

```sql
-- employees who earn more than the average of their own department
SELECT e.ENAME, e.SAL, e.DEPTNO
FROM   EMP e
WHERE  e.SAL > (SELECT AVG(SAL) FROM EMP WHERE DEPTNO = e.DEPTNO);
```

`EXISTS (subquery)` is true when the subquery returns at least one row. It ignores what the rows contain, so it has no NULL trap:

```sql
-- departments that have at least one employee
SELECT d.DNAME FROM DEPT d
WHERE  EXISTS (SELECT 1 FROM EMP e WHERE e.DEPTNO = d.DEPTNO);
```

### Subqueries in HAVING

A subquery can give the value a group is compared with:

```sql
-- TP 4, Q2: makes whose average capacity is above the average of all planes
SELECT   marque, AVG(capacite) AS capacite_moyenne
FROM     AVION
GROUP BY marque
HAVING   AVG(capacite) > (SELECT AVG(capacite) FROM AVION);
```

TP 4 question 6 compares each pilot's number of flights with the average number of flights per pilot. Oracle allows one aggregate inside another, but only with a `GROUP BY`:

```sql
HAVING COUNT(V.idvol) > (SELECT AVG(COUNT(idvol)) FROM VOL GROUP BY idpilote)
```

The TP 4 correction writes `AVG(count(V.idvol))` inside this subquery. There, `V` is not defined in the subquery's own `FROM VOL`, so it points to the outer query's `V`. Write `COUNT(idvol)`, as above.

### Two classic patterns from TP 4

**"At least one X and at least one Y."** One row cannot arrive both in Paris and in Rome, so `WHERE villearrive = 'Paris' AND villearrive = 'Rome'` always returns nothing. Ask the question twice, with two lists:

```sql
-- TP 4, Q7
SELECT A.idavion, A.type, A.marque FROM AVION A
WHERE  A.idavion IN (SELECT idavion FROM VOL WHERE villearrive = 'Paris')
AND    A.idavion IN (SELECT idavion FROM VOL WHERE villearrive = 'Rome');
```

**"All" or "only".** Turn it around: "all their flights on an Airbus" means "they flew, and **none** of their flights is on another make".

```sql
-- TP 4, Q8
SELECT P.idpilote, P.nom FROM PILOTE P
WHERE  P.idpilote IN     (SELECT idpilote FROM VOL)
AND    P.idpilote NOT IN (SELECT V.idpilote
                          FROM   VOL V JOIN AVION A ON V.idavion = A.idavion
                          WHERE  A.marque <> 'Airbus');
```

The first condition matters: without it, a pilot with no flight at all would pass, since none of their flights is on another make.

The other way to write "all" is by counting, as TP 4 question 11 does. A plane is in every flight from Tunis when its number of flights from Tunis equals the total number of flights from Tunis.

```sql
-- TP 4, Q11
SELECT   A.idavion, A.type, A.marque
FROM     AVION A JOIN VOL V ON A.idavion = V.idavion
WHERE    V.villedepart = 'Tunis'
GROUP BY A.idavion, A.type, A.marque
HAVING   COUNT(DISTINCT V.idvol) = (SELECT COUNT(*) FROM VOL WHERE villedepart = 'Tunis');
```

### Worked example: TP 3, question 6.17

**Question.** The names of the employees who do not work in the same department as their manager.

**Step 1: which tables?** The employee and the manager are both rows of `EMP`. So `EMP` twice: `e` for the employee, `m` for the manager.

**Step 2: link each employee to their manager.** `e.MGR = m.EMPNO`.

**Step 3: keep the pairs where the departments differ.** `e.DEPTNO <> m.DEPTNO`.

```sql
SELECT e.ENAME
FROM   EMP e
JOIN   EMP m ON e.MGR = m.EMPNO
WHERE  e.DEPTNO <> m.DEPTNO;
```

**Step 4: check by hand.** JONES (20) and BLAKE (30) have KING (10) as manager: both are in the result. CLARK also has KING, but CLARK is in 10, so CLARK is not. Everyone else has a manager in the same department. KING has no manager, so the inner join leaves KING out, which is right: there is no manager to compare with.

<details><summary>Check yourself: why does SELECT e.ENAME, d.DNAME FROM EMP e, DEPT d; return 56 rows?</summary>

There is no join condition. Each of the 14 employees is paired with each of the 4 departments: 14 × 4 = 56. Add `WHERE e.DEPTNO = d.DEPTNO`.

</details>

### Common mistakes

- A join with no condition, which gives the Cartesian product.
- A column name in both tables without its alias (`ORA-00918`).
- `=` with a subquery that returns several rows (`ORA-01427`). Use `IN`.
- `NOT IN` on a list that can contain NULL: no row comes back.
- An inner join when the rows without a match must appear. Use `LEFT JOIN`.
- `COUNT(*)` after a `LEFT JOIN`, which counts the empty match as 1. Count a column of the right table.
- Forgetting that "same job as JONES" includes JONES.

### In one sentence

A join glues matching rows with an `ON` condition and `LEFT JOIN` keeps the rows with no match. A subquery gives a value or a list, compared with `=`, `IN`, `ALL`, `ANY` or `EXISTS`.

## Learn (beginner)

This version starts from zero. In `EMP`, SMITH's row says `DEPTNO = 20`, but not "RESEARCH" and not "DALLAS". Those words are in another table, `DEPT`. This lesson shows the two ways to use two tables in one question: the **join** and the **subquery**.

### What you will be able to do

- Show each employee next to the name of their department.
- Avoid the classic mistake that gives 56 rows instead of 14.
- Show each employee next to the name of their manager.
- Keep the rows that have no partner, like a department with nobody in it.
- Use the answer of one query inside another query.
- Solve "same as JONES", "more than JONES", "in Paris and in Rome", "only Airbus".

### Step 1: why one table is not enough

Look at two rows of `EMP` and the matching row of `DEPT`:

| ENAME | DEPTNO |
| --- | --- |
| SMITH | 20 |
| FORD | 20 |

| DEPTNO | DNAME | LOC |
| --- | --- | --- |
| 20 | RESEARCH | DALLAS |

`DEPTNO` is the bridge. It is a foreign key: the 20 in `EMP` points to the row 20 in `DEPT`. To print "SMITH, RESEARCH", Oracle must follow that bridge.

<details><summary>Try it: in which city does FORD work?</summary>

FORD's `DEPTNO` is 20. In `DEPT`, row 20 says DALLAS. So FORD works in DALLAS.

</details>

### Step 2: the join

```sql
SELECT e.ENAME, d.DNAME
FROM   EMP e
JOIN   DEPT d ON e.DEPTNO = d.DEPTNO;
```

Read it out loud:

- `FROM EMP e`: take the table `EMP`, and call it `e` for short.
- `JOIN DEPT d`: also take `DEPT`, and call it `d`.
- `ON e.DEPTNO = d.DEPTNO`: glue an employee and a department **when their numbers are equal**.

For each employee, Oracle looks for the department with the same number, and glues the two rows into one. The result has 14 rows, one per employee.

`e.DEPTNO` means "the `DEPTNO` of `e`". You must write the `e.` or `d.` here, because both tables have a column called `DEPTNO`. Without it, Oracle does not know which one you mean, and answers `ORA-00918`.

<details><summary>Try it (TP 3, 6.9): show each employee's name, job and the name of their department.</summary>

```sql
SELECT e.ENAME, e.JOB, d.DNAME
FROM   EMP e
JOIN   DEPT d ON e.DEPTNO = d.DEPTNO;
```

</details>

### Step 3: never forget ON

What if you forget the `ON` part, as in `FROM EMP e, DEPT d` with no `WHERE`? Oracle then glues **every** employee with **every** department, even the wrong ones. 14 employees × 4 departments = **56 rows**, most of them false. This is called the Cartesian product.

You will also see the old way of writing a join. It is the same thing, with the bridge in `WHERE`:

```sql
SELECT e.ENAME, d.DNAME
FROM   EMP e, DEPT d
WHERE  e.DEPTNO = d.DEPTNO;
```

<details><summary>Try it: 5 pilots and 3 planes, joined with no condition. How many rows?</summary>

5 × 3 = 15 rows.

</details>

### Step 4: one table, used twice

In `EMP`, the column `MGR` holds the **number** of the employee's manager. The manager is also a row of `EMP`. So to show the manager's **name**, use `EMP` two times, with two nicknames:

```sql
SELECT e.ENAME AS EMPLOYEE, m.ENAME AS MANAGER
FROM   EMP e
JOIN   EMP m ON e.MGR = m.EMPNO;
```

- `e` is the employee.
- `m` is the manager.
- The bridge: the employee's `MGR` equals the manager's `EMPNO`.

SMITH's `MGR` is 7902. The row with `EMPNO` 7902 is FORD. So the result shows (SMITH, FORD). This is TP 3, question 6.16.

<details><summary>Try it: the result has 13 rows, not 14. Who is missing, and why?</summary>

KING. KING has no manager: `MGR` is empty (NULL). With `JOIN`, a row that finds no partner is dropped.

</details>

### Step 5: keep the rows with no partner

`JOIN` drops a row that finds no partner. `LEFT JOIN` keeps **all** the rows of the first table, and leaves the other side empty (NULL) when there is no partner.

```sql
SELECT e.ENAME AS EMPLOYEE, m.ENAME AS MANAGER
FROM   EMP e
LEFT JOIN EMP m ON e.MGR = m.EMPNO;
```

Now there are 14 rows. The last one is (KING, empty).

The same idea counts the employees of every department, even an empty one:

```sql
SELECT d.DNAME, COUNT(e.EMPNO) AS NB
FROM   DEPT d
LEFT JOIN EMP e ON e.DEPTNO = d.DEPTNO
GROUP  BY d.DNAME;
```

OPERATIONS has nobody, so it shows 0. With a plain `JOIN`, OPERATIONS would not appear at all.

<details><summary>Try it: why COUNT(e.EMPNO) and not COUNT(*) here?</summary>

For OPERATIONS, `LEFT JOIN` makes one row with an empty `EMPNO`. `COUNT(*)` counts rows, so it would say 1. `COUNT(e.EMPNO)` skips empty boxes, so it says 0, which is the truth.

</details>

### Step 6: a query inside a query

Question: who earns more than JONES? You do not know JONES's salary. So ask for it first, inside brackets:

```sql
SELECT ENAME
FROM   EMP
WHERE  SAL > (SELECT SAL FROM EMP WHERE ENAME = 'JONES');
```

Oracle works from the inside out:

1. The query in brackets runs first. It finds JONES's salary: 2975.
2. The outer query becomes `WHERE SAL > 2975`.
3. The answer: SCOTT, KING, FORD.

The query in brackets is a **subquery**.

<details><summary>Try it (TP 3, 6.10): who has the highest salary?</summary>

```sql
SELECT ENAME FROM EMP
WHERE  SAL = (SELECT MAX(SAL) FROM EMP);
```

KING, with 5000. Note that `WHERE SAL = MAX(SAL)` is refused: `MAX` cannot be used in `WHERE` directly.

</details>

### Step 7: "same as JONES" includes JONES

```sql
-- TP 3, 6.12: same job as JONES
SELECT ENAME FROM EMP
WHERE  JOB = (SELECT JOB FROM EMP WHERE ENAME = 'JONES');
```

JONES is a MANAGER, so the answer is JONES, BLAKE and CLARK. Yes, JONES too: JONES has the same job as JONES. If the teacher means "the others", add one more line:

```sql
AND    ENAME <> 'JONES';
```

Two conditions (same job **and** same manager, 6.14) simply use two subqueries joined by `AND`.

<details><summary>Try it (TP 3, 6.13): write "same manager as CLARK".</summary>

```sql
SELECT ENAME FROM EMP
WHERE  MGR = (SELECT MGR FROM EMP WHERE ENAME = 'CLARK');
```

JONES, BLAKE, CLARK. All three have KING as manager.

</details>

### Step 8: when the subquery gives a list

`=` needs **one** value. If the subquery can give several, use a word made for lists:

| You want | You write |
| --- | --- |
| the value is in the list | `IN (subquery)` |
| the value is not in the list | `NOT IN (subquery)` |
| smaller than all of them | `< ALL (subquery)` |
| bigger than at least one | `> ANY (subquery)` |

```sql
-- TP 3, 6.15: hired before everyone in department 10
SELECT ENAME FROM EMP
WHERE  HIREDATE < ALL (SELECT HIREDATE FROM EMP WHERE DEPTNO = 10);
```

Department 10 hired CLARK (9 June 1981), KING and MILLER later. "Before all of them" means "before 9 June 1981": SMITH, ALLEN, WARD, JONES, BLAKE.

**Watch out:** if the list has an empty value (NULL) in it, `NOT IN` finds **nothing**, with no error. If the column can be empty, add `WHERE col IS NOT NULL` inside the subquery.

<details><summary>Try it: which department has no employee?</summary>

```sql
SELECT DNAME FROM DEPT
WHERE  DEPTNO NOT IN (SELECT DEPTNO FROM EMP);
```

OPERATIONS.

</details>

### Step 9: two traps from TP 4

TP 4 uses three tables: `AVION` (planes), `PILOTE` (pilots) and `VOL` (flights). `VOL` holds `idpilote`, `idavion`, `villedepart` and `villearrive`.

**Trap 1: "flew to Paris and to Rome".** One flight cannot land in Paris **and** in Rome. So this finds nothing:

```sql
WHERE villearrive = 'Paris' AND villearrive = 'Rome'   -- always empty
```

Ask twice instead: "is in the list of Paris planes" **and** "is in the list of Rome planes".

```sql
SELECT idavion FROM AVION
WHERE  idavion IN (SELECT idavion FROM VOL WHERE villearrive = 'Paris')
AND    idavion IN (SELECT idavion FROM VOL WHERE villearrive = 'Rome');
```

**Trap 2: "only Airbus".** Turn the sentence around: the pilot flew, and **no** flight of that pilot was on another make.

```sql
SELECT idpilote, nom FROM PILOTE
WHERE  idpilote IN     (SELECT idpilote FROM VOL)
AND    idpilote NOT IN (SELECT V.idpilote
                        FROM VOL V JOIN AVION A ON V.idavion = A.idavion
                        WHERE A.marque <> 'Airbus');
```

<details><summary>Try it: why the first line, IN (SELECT idpilote FROM VOL)?</summary>

Without it, a pilot who never flew would pass: that pilot has no flight on another make either. The first line keeps only the pilots who flew.

</details>

### Exam recipe: two tables in one question

1. Underline the words that come from another table (a department name, a city, a manager's name). They tell you which tables you need.
2. To **show** columns of two tables, use a **join**. Write `JOIN ... ON` with the foreign key = the primary key.
3. Must rows with no partner still appear ("all the departments", "even with no employee")? Use `LEFT JOIN`.
4. Is the same table used for two roles (employee and manager)? Write it twice, with two nicknames.
5. To **compare** with a value you do not know yet ("more than JONES", "above the average"), use a **subquery** in brackets.
6. One value: `=`, `<`, `>`. A list: `IN`, `NOT IN`, `ALL`, `ANY`.
7. "And X and Y" on different rows: two `IN`. "Only" or "all": `NOT IN` the opposite, or count.

### Exam-style exercise, solved slowly

**Question (TP 3, 6.17).** Show the employees who do not work in the same department as their manager.

**1. Which tables?** The employee and the manager are both in `EMP`. So `EMP` twice: `e` for the employee, `m` for the manager.

**2. The bridge.** The employee's `MGR` is the manager's `EMPNO`: `ON e.MGR = m.EMPNO`.

**3. The test.** "Not in the same department" means the two `DEPTNO` are different: `e.DEPTNO <> m.DEPTNO`.

**4. What to show?** The employee's name: `e.ENAME`.

```sql
SELECT e.ENAME
FROM   EMP e
JOIN   EMP m ON e.MGR = m.EMPNO
WHERE  e.DEPTNO <> m.DEPTNO;
```

**5. Check by hand.** KING manages JONES, BLAKE and CLARK. KING is in department 10.

- JONES is in 20. Different from 10, so JONES is in the answer.
- BLAKE is in 30. Different from 10, so BLAKE is in the answer.
- CLARK is in 10. Same as KING, so CLARK is not.

Every other employee has a manager in the same department. The answer is JONES and BLAKE.

### Remember this

- A join glues rows whose numbers match: `JOIN ... ON a.col = b.col`.
- No `ON`, no `WHERE`: every row with every row (14 × 4 = 56).
- A column in both tables needs its nickname: `e.DEPTNO`.
- Employee and manager: the same table twice, `e` and `m`.
- `LEFT JOIN` keeps the rows with no partner. Count them with `COUNT(column)`, not `COUNT(*)`.
- A subquery in brackets runs first. One value: `=`. A list: `IN`.
- "Same as JONES" includes JONES. `NOT IN` with an empty value finds nothing.

## Key points

- `FROM A JOIN B ON A.col = B.col` matches rows through a foreign key.
- Always write the match condition, or every row pairs with every row.
- A subquery in brackets returns one value (use `=`, `<`) or a list (use `IN`, `NOT IN`).
- Count different values with `COUNT(DISTINCT col)`.
- `NVL(x, 0)` replaces a missing value.

## Cards

Q: How do you list each employee with their manager's name in EMP?
A: A self-join: `FROM EMP e JOIN EMP m ON e.mgr = m.empno`.

Q: What does `< ALL (subquery)` mean?
A: Smaller than every value the subquery returns.


Q: Join two tables on a foreign key?
A: `SELECT ... FROM A JOIN B ON A.col = B.col;`

Q: What happens with a join and no match condition?
A: Every row of one table pairs with every row of the other.

Q: Subquery returning one value, which operator?
A: A comparison such as `=`, `<` or `>`.

Q: Subquery returning a list, which operator?
A: `IN` or `NOT IN`.

Q: Employees with a salary under the average?
A: `WHERE salary < (SELECT AVG(salary) FROM emp)`

Q: Why can NOT IN return nothing?
A: If the subquery list contains NULL, no value can be proven different from it.

Q: Count different values of a column?
A: `COUNT(DISTINCT col)`

Q: What does NVL(x, 0) do?
A: Gives 0 when x is NULL.

## Quiz

### What does a join condition `ON e.NumDept = d.NumDept` do?
- [ ] Deletes unmatched rows from both tables
- [x] Pairs each employee with the department having the same number
- [ ] Sorts the rows
> It defines which rows go together.

### Which subquery operator fits a list of values?
- [ ] `=`
- [x] `IN`
- [ ] `LIKE`
> `=` expects one value. IN accepts several.

### Without an ON condition, a join of 5 rows and 4 rows returns:
- [ ] 5 rows
- [ ] 4 rows
- [x] 20 rows
> Every row pairs with every row: 5 times 4.

### Why use COUNT(DISTINCT CodeP) when checking "all projects"?
- [x] To count each project once per department
- [ ] To sort projects
- [ ] To delete duplicates
> Several employees may work on the same project.

## Practice

1. Show the name of each employee with the name of their department, ordered by department name.
   <details><summary>Solution</summary>

   ```sql
   SELECT e.NomE, d.NomDept
   FROM EMP e
   JOIN DEPT d ON e.NumDept = d.NumDept
   ORDER BY d.NomDept;
   ```

   </details>
2. Show the employees who earn the highest salary.
   <details><summary>Solution</summary>

   ```sql
   SELECT NomE FROM EMP
   WHERE Salaire = (SELECT MAX(Salaire) FROM EMP);
   ```

   </details>
3. Show the employees with no commission. Then, separately, the names of employees paid between 6000 and 10000.
   <details><summary>Solution</summary>

   ```sql
   SELECT * FROM EMP WHERE Comm IS NULL;
   SELECT NomE FROM EMP WHERE Salaire BETWEEN 6000 AND 10000;
   ```

   </details>
4. For each department, show its name and how many of its employees earn more than 1500. Departments with nobody above 1500 must show 0.
   <details><summary>Solution</summary>

   ```sql
   SELECT d.DNAME, COUNT(e.EMPNO) AS NB
   FROM   DEPT d
   LEFT JOIN EMP e ON e.DEPTNO = d.DEPTNO AND e.SAL > 1500
   GROUP  BY d.DNAME;
   ```

   ACCOUNTING 2, OPERATIONS 0, RESEARCH 3, SALES 2. The salary test goes in `ON`, not in `WHERE`. In `WHERE`, it would remove the empty OPERATIONS row after the join, and OPERATIONS would disappear.

   </details>
