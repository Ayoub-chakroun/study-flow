---
id: select-queries
title: Reading data with SELECT
lang: en
minutes: 35
tags: [database, chapter-3, dml, select]
prereqs: [insert-update-delete]
sources:
  - title: TP 3, LMD et requêtes (EMP, DEPT)
    url: https://drive.google.com/file/d/1x0RwWkLzzabPpurlJdS8XTgiAd9TywXE/view
  - title: TP 4, énoncé
    url: https://drive.google.com/file/d/1fbWrWgqZdTasq8gXnuCEz1hLhxIXnOqx/view
  - title: TP 4, correction
    url: https://drive.google.com/file/d/1g2Ufv9xwHy6uT0FZFuP1KcBLyai8W6Mw/view
---

## Learn

`SELECT` reads data and shows it as a table. It changes nothing in the base. TP 3 questions 6.1 to 6.8 cover everything in this lesson on the `EMP` and `DEPT` tables. Joins and subqueries come in the next lesson.

```sql
SELECT ENAME, SAL
FROM   EMP
WHERE  SAL > 2000
ORDER  BY SAL DESC;
```

The six clauses always come in this order, and only `SELECT` and `FROM` are required:

```text
SELECT   columns or expressions        -- what to show
FROM     table                         -- where to read
WHERE    condition on rows             -- which rows to keep
GROUP BY columns                       -- make groups
HAVING   condition on groups           -- which groups to keep
ORDER BY columns [ASC | DESC]          -- in what order
```

### Columns, expressions and aliases

- `SELECT *` shows every column.
- An **expression** computes a new column: `SAL * 12`, `SAL + COMM`, `COMM / SAL`.
- An **alias** names that column in the result: `SAL * 12 AS ANNUAL`. Use double quotes for spaces or lower case: `AS "Annual salary"`.
- A table alias is written without `AS` in Oracle: `FROM EMP e`.
- `DISTINCT` removes duplicate rows: `SELECT DISTINCT JOB FROM EMP` gives 5 jobs.

An alias exists only after `SELECT` has run. So you can use it in `ORDER BY`, but not in `WHERE`, `GROUP BY` or `HAVING`, which run before.

### Conditions in WHERE

| Operator | Meaning | Example on EMP |
| --- | --- | --- |
| `= <> < > <= >=` | compare | `SAL >= 3000` |
| `BETWEEN a AND b` | from a to b, both included | `SAL BETWEEN 1000 AND 2000` |
| `IN (list)` | one of the values | `JOB IN ('CLERK', 'ANALYST')` |
| `LIKE` | a pattern: `%` any text, `_` one character | `ENAME LIKE '_A%'` (second letter A) |
| `IS NULL`, `IS NOT NULL` | the value is missing, or present | `COMM IS NULL` |
| `AND`, `OR`, `NOT` | combine | `JOB = 'SALESMAN' AND SAL > 1300` |

`AND` is evaluated before `OR`. Put brackets when you mix them: `WHERE DEPTNO = 30 AND (JOB = 'CLERK' OR SAL > 2000)`.

Text is compared with its case: `'smith'` does not match `'SMITH'`. Dates are compared as dates: `HIREDATE < TO_DATE('01-01-1982', 'DD-MM-YYYY')`.

<visual name="row-filter"></visual>

### NULL: the missing value

NULL means "unknown". It changes three things:

1. **Comparisons.** `COMM = NULL` is never true. Write `COMM IS NULL`. A test like `COMM < 500` is not true for a NULL commission either, so that row is left out.
2. **Calculations.** Anything combined with NULL gives NULL. For SMITH, `SAL + COMM` is NULL, not 800.
3. **Sorting.** In Oracle, NULLs come **last** in an ascending sort and **first** in a descending one.

`NVL(x, v)` replaces a NULL x by v. `SAL + NVL(COMM, 0)` gives 800 for SMITH.

```sql
-- TP 3, 6.1: name, salary, commission and salary + commission of the SALESMEN
SELECT ENAME, SAL, COMM, SAL + NVL(COMM, 0) AS TOTAL
FROM   EMP
WHERE  JOB = 'SALESMAN';
```

All four salesmen have a commission (TURNER's is 0), so `SAL + COMM` gives the same totals here: 1900, 1750, 2650, 1500. `NVL` is the habit that keeps the query right for any employee.

### Sorting with ORDER BY

`ORDER BY col` sorts in ascending order, `ORDER BY col DESC` in descending order. You can sort by several columns, by an expression, or by an alias.

```sql
-- TP 3, 6.2: ratio commission/salary, highest first, NULLs at the end
SELECT ENAME, COMM, SAL, COMM / SAL AS RATIO
FROM   EMP
ORDER  BY RATIO DESC NULLS LAST;
```

Result: MARTIN 1.12, WARD 0.4, ALLEN 0.1875, TURNER 0, then the ten employees without commission. Without `NULLS LAST`, those ten would come first, because a descending sort puts NULLs first.

### Aggregate functions

An **aggregate** turns many rows into one value.

| Function | Result | On EMP |
| --- | --- | --- |
| `COUNT(*)` | number of rows | 14 |
| `COUNT(col)` | number of non-NULL values | `COUNT(COMM)` = 4 |
| `COUNT(DISTINCT col)` | number of different values | `COUNT(DISTINCT JOB)` = 5 |
| `SUM(col)` | total | `SUM(SAL)` = 29025 |
| `AVG(col)` | average of the non-NULL values | `AVG(COMM)` = 550 |
| `MIN(col)`, `MAX(col)` | smallest, largest | `MAX(SAL)` = 5000 |

All of them except `COUNT(*)` **ignore NULLs**. That is why `AVG(COMM)` is 2200 / 4 = 550, not 2200 / 14. If the missing commissions should count as 0, write `AVG(NVL(COMM, 0))`.

```sql
SELECT COUNT(*) FROM EMP WHERE DEPTNO = 10;          -- 6.4: 3
SELECT COUNT(COMM) FROM EMP;                         -- 6.5: 4
SELECT COUNT(DISTINCT JOB) FROM EMP;                 -- 6.6: 5
```

For 6.5, `COUNT(COMM)` counts TURNER, whose commission is 0. If "having a commission" means more than 0, write `SELECT COUNT(*) FROM EMP WHERE COMM > 0`, which gives 3. Say which reading you chose.

### GROUP BY and HAVING

`GROUP BY` makes one group per value, and each aggregate is computed inside each group. The result has **one row per group**.

```sql
-- TP 3, 6.7: average salary per job, commissions not counted
SELECT   JOB, ROUND(AVG(SAL), 2) AS AVG_SAL
FROM     EMP
GROUP BY JOB;
```

| JOB | AVG_SAL |
| --- | --- |
| ANALYST | 3000 |
| CLERK | 1037.5 |
| MANAGER | 2758.33 |
| PRESIDENT | 5000 |
| SALESMAN | 1400 |

**The golden rule.** In a query with `GROUP BY`, every column in `SELECT` is either in the `GROUP BY` or inside an aggregate. `SELECT JOB, ENAME, AVG(SAL) ... GROUP BY JOB` is refused (`ORA-00979: not a GROUP BY expression`): a group of 4 clerks has 4 names, so which one would Oracle show?

`HAVING` keeps or drops whole groups, after they are formed. `WHERE` keeps or drops rows, before. An aggregate can only appear in `HAVING`, never in `WHERE`.

```sql
SELECT   DEPTNO, COUNT(*) AS NB
FROM     EMP
WHERE    SAL > 1000            -- rows: drop SMITH and JAMES first
GROUP BY DEPTNO
HAVING   COUNT(*) >= 4;        -- groups: keep departments with 4 or more
```

<visual name="group-count"></visual>

<figure class="fig">
<svg viewBox="0 0 340 458" role="img" aria-label="The order in which Oracle runs a SELECT">
<rect class="f-box" x="20" y="2" width="300" height="62" rx="10"/>
<circle class="f-y" cx="44.0" cy="33.0" r="13"/>
<text class="f-b f-yt" x="44" y="38.6">1</text>
<text class="f-c f-b f-l" x="68" y="28.2">FROM</text>
<text class="f-s f-l" x="68" y="49.9">takes the tables</text>
<path class="f-line" d="M170,65 L170.0,71.0"/>
<polygon class="f-head" points="170.0,79.0 164.0,68.0 176.0,68.0"/>
<rect class="f-box" x="20" y="80" width="300" height="62" rx="10"/>
<circle class="f-y" cx="44.0" cy="111.0" r="13"/>
<text class="f-b f-yt" x="44" y="116.6">2</text>
<text class="f-c f-b f-l" x="68" y="106.2">WHERE</text>
<text class="f-s f-l" x="68" y="127.9">filters rows</text>
<path class="f-line" d="M170,143 L170.0,149.0"/>
<polygon class="f-head" points="170.0,157.0 164.0,146.0 176.0,146.0"/>
<rect class="f-box" x="20" y="158" width="300" height="62" rx="10"/>
<circle class="f-y" cx="44.0" cy="189.0" r="13"/>
<text class="f-b f-yt" x="44" y="194.6">3</text>
<text class="f-c f-b f-l" x="68" y="184.2">GROUP BY</text>
<text class="f-s f-l" x="68" y="205.9">makes groups</text>
<path class="f-line" d="M170,221 L170.0,227.0"/>
<polygon class="f-head" points="170.0,235.0 164.0,224.0 176.0,224.0"/>
<rect class="f-box" x="20" y="236" width="300" height="62" rx="10"/>
<circle class="f-y" cx="44.0" cy="267.0" r="13"/>
<text class="f-b f-yt" x="44" y="272.6">4</text>
<text class="f-c f-b f-l" x="68" y="262.2">HAVING</text>
<text class="f-s f-l" x="68" y="283.9">filters groups</text>
<path class="f-line" d="M170,299 L170.0,305.0"/>
<polygon class="f-head" points="170.0,313.0 164.0,302.0 176.0,302.0"/>
<rect class="f-box" x="20" y="314" width="300" height="62" rx="10"/>
<circle class="f-y" cx="44.0" cy="345.0" r="13"/>
<text class="f-b f-yt" x="44" y="350.6">5</text>
<text class="f-c f-b f-l" x="68" y="340.2">SELECT</text>
<text class="f-s f-l" x="68" y="361.9">keeps the columns asked for</text>
<path class="f-line" d="M170,377 L170.0,383.0"/>
<polygon class="f-head" points="170.0,391.0 164.0,380.0 176.0,380.0"/>
<rect class="f-box" x="20" y="392" width="300" height="62" rx="10"/>
<circle class="f-y" cx="44.0" cy="423.0" r="13"/>
<text class="f-b f-yt" x="44" y="428.6">6</text>
<text class="f-c f-b f-l" x="68" y="418.2">ORDER BY</text>
<text class="f-s f-l" x="68" y="439.9">sorts the result</text>
</svg>
</figure>

<p class="caption">Oracle runs the clauses in this order, not in the order you write them.</p>

### Worked example: TP 3, question 6.8

**Question.** Total of the salaries of the SALES department.

**Step 1: where is each piece?** Salaries are in `EMP`. The name SALES is in `DEPT`. `EMP` only has the number `DEPTNO`.

**Step 2: find the number.** A small query inside brackets gives it:

```sql
SELECT DEPTNO FROM DEPT WHERE DNAME = 'SALES'       -- 30
```

**Step 3: add up the salaries of that department.**

```sql
SELECT SUM(SAL) AS TOTAL
FROM   EMP
WHERE  DEPTNO = (SELECT DEPTNO FROM DEPT WHERE DNAME = 'SALES');
```

Result: 1600 + 1250 + 1250 + 2850 + 1500 + 950 = **9400**. A join gives the same answer; the next lesson shows it.

<details><summary>Check yourself: TP 3, 6.3: the names of the employees whose commission is less than 25% of their salary. How many rows?</summary>

```sql
SELECT ENAME FROM EMP WHERE COMM < 0.25 * SAL;
```

Two: ALLEN (300 < 400) and TURNER (0 < 375). WARD (500 > 312.5) and MARTIN fail the test. The ten employees with a NULL commission are left out, because `NULL < x` is never true. If "no commission" should count as 0, write `NVL(COMM, 0) < 0.25 * SAL`.

</details>

### Common mistakes

- `WHERE COMM = NULL`. It is never true: write `IS NULL`.
- `SAL + COMM` when COMM can be NULL. Write `SAL + NVL(COMM, 0)`.
- `WHERE COUNT(*) > 2`. A condition on an aggregate goes in `HAVING`.
- A column in `SELECT` that is neither grouped nor aggregated (`ORA-00979`).
- Using a column alias in `WHERE`. Repeat the expression instead.
- Forgetting `NULLS LAST` in a descending sort on a column with NULLs.
- Writing `AS` before a table alias, as the chapter 3 slide does (`FROM Employe AS e`). Oracle refuses with `ORA-00933: SQL command not properly ended`. Write `FROM Employe e`; `AS` is only for column aliases.

### In one sentence

`SELECT` shows what you ask for from the rows that pass `WHERE`, `GROUP BY` and `HAVING` work on groups, and NULL is never equal to anything.

## Learn (beginner)

This version starts from zero. `SELECT` is how you ask the base a question. You build a query one clause at a time, on the `EMP` table of TP 3, and check every answer against the data.

### What you will be able to do

- Show the columns you want, with calculations and clear names.
- Keep only the rows you want with `WHERE`.
- Handle empty values (NULL) without getting wrong answers.
- Sort, count, add up and average.
- Make groups with `GROUP BY` and filter them with `HAVING`.

### Step 1: the smallest query

```sql
SELECT ENAME, SAL
FROM   EMP;
```

Two parts, always:

- `SELECT` = **which columns** you want to see.
- `FROM` = **which table** they come from.

Oracle answers with a small table: the 14 names and salaries. `SELECT *` means "all the columns".

<details><summary>Try it: show the name and the job of every employee.</summary>

```sql
SELECT ENAME, JOB FROM EMP;
```

</details>

### Step 2: WHERE keeps some rows

```sql
SELECT ENAME, SAL
FROM   EMP
WHERE  SAL > 2000;
```

`WHERE` is a test. Oracle tries it on each row and keeps only the rows where it is true. Here: JONES, BLAKE, CLARK, SCOTT, KING and FORD.

Text goes in quotes, in capitals as stored: `WHERE JOB = 'CLERK'`.

<details><summary>Try it: show the names of the employees of department 30.</summary>

```sql
SELECT ENAME FROM EMP WHERE DEPTNO = 30;
```

ALLEN, WARD, MARTIN, BLAKE, TURNER, JAMES.

</details>

### Step 3: more ways to test

| You want | You write |
| --- | --- |
| between two values (both included) | `SAL BETWEEN 1000 AND 2000` |
| one value of a list | `JOB IN ('CLERK', 'ANALYST')` |
| a name starting with S | `ENAME LIKE 'S%'` |
| two tests, both true | `JOB = 'SALESMAN' AND SAL > 1300` |
| two tests, at least one true | `JOB = 'CLERK' OR JOB = 'ANALYST'` |

In `LIKE`, `%` means "any letters, or none", and `_` means "exactly one letter".

<details><summary>Try it: which names does ENAME LIKE '_A%' find?</summary>

The names whose **second** letter is A: WARD, MARTIN, JAMES.

</details>

### Step 4: NULL, the empty box

SMITH has no commission, so SMITH's `COMM` box is empty: NULL. NULL means "unknown". Three rules follow.

**Rule 1: to find empty boxes, write `IS NULL`.**

```sql
SELECT ENAME FROM EMP WHERE COMM IS NULL;
```

`COMM = NULL` finds nothing, ever. Nothing is "equal" to an unknown.

**Rule 2: a calculation with NULL gives NULL.** For SMITH, `SAL + COMM` is not 800: it is NULL.

**Rule 3: `NVL` fills the empty box.** `NVL(COMM, 0)` means "COMM, or 0 if it is empty".

```sql
SELECT ENAME, SAL + NVL(COMM, 0) FROM EMP;
```

Now SMITH shows 800.

<details><summary>Try it: what is 1250 + NULL? And 1250 + NVL(NULL, 0)?</summary>

1250 + NULL is NULL. 1250 + NVL(NULL, 0) is 1250 + 0 = 1250.

</details>

### Step 5: calculations and names for columns

You can compute in `SELECT`:

```sql
SELECT ENAME, SAL * 12 AS ANNUAL
FROM   EMP;
```

`AS ANNUAL` gives the new column a name in the result. Without it, the column would be called `SAL*12`.

<details><summary>Try it (TP 3, 6.1): name, salary, commission and salary + commission of the SALESMEN.</summary>

```sql
SELECT ENAME, SAL, COMM, SAL + NVL(COMM, 0) AS TOTAL
FROM   EMP
WHERE  JOB = 'SALESMAN';
```

ALLEN 1900, WARD 1750, MARTIN 2650, TURNER 1500.

</details>

### Step 6: ORDER BY sorts

```sql
SELECT ENAME, SAL FROM EMP ORDER BY SAL;        -- smallest first
SELECT ENAME, SAL FROM EMP ORDER BY SAL DESC;   -- biggest first
```

`ORDER BY` always comes last. `DESC` means "descending", from big to small.

**Where do the empty values go?** Oracle puts NULLs **last** going up, and **first** going down. To push them to the end anyway, add `NULLS LAST`:

```sql
ORDER BY COMM DESC NULLS LAST
```

<details><summary>Try it: why does TP 3 question 6.2 need NULLS LAST?</summary>

It sorts by commission/salary from highest to lowest. Ten employees have no commission, so their ratio is NULL. Going down, Oracle would show those ten first. `NULLS LAST` puts them at the end, as the TP asks.

</details>

### Step 7: DISTINCT removes repeats

```sql
SELECT JOB FROM EMP;            -- 14 rows, CLERK appears 4 times
SELECT DISTINCT JOB FROM EMP;   -- 5 rows, each job once
```

<details><summary>Try it: show each department number that has employees, once.</summary>

`SELECT DISTINCT DEPTNO FROM EMP;` gives 10, 20 and 30. Department 40 has nobody.

</details>

### Step 8: counting and adding up

These functions turn many rows into **one** number:

| You want | You write | On EMP |
| --- | --- | --- |
| how many rows | `COUNT(*)` | 14 |
| how many filled boxes in a column | `COUNT(COMM)` | 4 |
| how many different values | `COUNT(DISTINCT JOB)` | 5 |
| the total | `SUM(SAL)` | 29025 |
| the average | `AVG(SAL)` | about 2073 |
| the smallest, the largest | `MIN(SAL)`, `MAX(SAL)` | 800, 5000 |

They all **skip empty boxes**, except `COUNT(*)`, which counts rows.

```sql
SELECT COUNT(*) FROM EMP WHERE DEPTNO = 10;    -- TP 3, 6.4: 3
```

<details><summary>Try it: why does COUNT(COMM) give 4 and not 14?</summary>

Only 4 employees have something in COMM: ALLEN, WARD, MARTIN and TURNER (TURNER has 0, which is a value). The other 10 boxes are empty, and `COUNT(COMM)` skips them.

</details>

### Step 9: GROUP BY, one answer per group

`AVG(SAL)` alone gives one average for everybody. To get one average **per job**, make groups:

```sql
SELECT   JOB, AVG(SAL)
FROM     EMP
GROUP BY JOB;
```

Picture it: Oracle puts the 14 rows into 5 piles, one per job. Then it computes the average of each pile. The 4 CLERKs earn 800, 1100, 950 and 1300, so their average is 4150 / 4 = 1037.5.

**The rule:** with `GROUP BY`, each column in `SELECT` must be in the `GROUP BY`, or inside a function like `AVG`. `SELECT JOB, ENAME, AVG(SAL) ... GROUP BY JOB` is refused: a pile of 4 clerks has 4 names, and Oracle cannot show one.

<details><summary>Try it: count the employees of each department.</summary>

```sql
SELECT DEPTNO, COUNT(*) FROM EMP GROUP BY DEPTNO;
```

10 → 3, 20 → 5, 30 → 6.

</details>

### Step 10: HAVING keeps some groups

`WHERE` chooses **rows**, before the piles are made. `HAVING` chooses **piles**, after.

```sql
SELECT   DEPTNO, COUNT(*)
FROM     EMP
GROUP BY DEPTNO
HAVING   COUNT(*) > 4;
```

Result: 20 (5 people) and 30 (6 people). Department 10 has only 3.

A test on `COUNT`, `SUM` or `AVG` always goes in `HAVING`. `WHERE COUNT(*) > 4` is refused, because the counting has not happened yet when `WHERE` runs.

<details><summary>Try it: the jobs whose average salary is above 2000.</summary>

```sql
SELECT JOB, AVG(SAL) FROM EMP GROUP BY JOB HAVING AVG(SAL) > 2000;
```

ANALYST 3000, MANAGER 2758.33, PRESIDENT 5000.

</details>

### Exam recipe: write any SELECT

1. Which **table**? Write `FROM`.
2. Which **rows**? Write `WHERE`.
3. "Per" or "for each"? Write `GROUP BY` that column.
4. A condition on a count, sum or average? Write `HAVING`.
5. What to **show**? Write `SELECT`, with `NVL` where a value can be empty.
6. "Sorted", "in decreasing order"? Write `ORDER BY`, and think about `NULLS LAST`.
7. Write them in the order `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`.
8. A table alias has no `AS`: `FROM Employe e`. A column alias may have one: `salaire AS salaire_annuel`.

### Exam-style exercise, solved slowly

**Question (TP 3, 6.7 and 6.5).** (a) The average salary per job, without the commissions. (b) The number of employees who have a commission.

**(a), with the recipe.**

1. Table: `EMP`.
2. Rows: all of them, so no `WHERE`.
3. "Per job": `GROUP BY JOB`.
4. No condition on the groups: no `HAVING`.
5. Show the job and the average salary. "Without the commissions" just means: use `SAL`, not `SAL + COMM`.

```sql
SELECT   JOB, AVG(SAL) AS AVG_SAL
FROM     EMP
GROUP BY JOB;
```

Check one group by hand: the 3 managers earn 2975, 2850 and 2450. Total 8275, divided by 3 gives 2758.33. That matches.

**(b), with the recipe.**

1. Table: `EMP`.
2. Rows: the employees who have a commission.
3. No "per": no `GROUP BY`.
5. Show a count.

Two honest answers exist:

```sql
SELECT COUNT(COMM) FROM EMP;              -- 4: every filled box, TURNER's 0 included
SELECT COUNT(*) FROM EMP WHERE COMM > 0;  -- 3: only commissions above 0
```

TURNER has a commission of 0. Is that "having a commission"? The question does not say. In the exam, pick one and write one line saying which reading you chose.

### Remember this

- `SELECT` columns, `FROM` table, `WHERE` rows. That order.
- Text in quotes and in capitals. `LIKE` with `%` and `_`.
- Empty is NULL: test it with `IS NULL`, fill it with `NVL(col, 0)`.
- `ORDER BY ... DESC NULLS LAST` puts the empty ones at the end.
- `COUNT(*)` counts rows; `COUNT(col)`, `SUM`, `AVG`, `MIN`, `MAX` skip empty boxes.
- "Per something" means `GROUP BY`. A test on a count or an average goes in `HAVING`.

## Key points

- `SELECT cols FROM table WHERE condition`. `*` is every column.
- `DISTINCT` removes duplicates. A column alias uses `AS`. In Oracle a table alias has no `AS`.
- Conditions: `IS NULL`, `IN`, `BETWEEN`, `LIKE` (`%` and `_`), combined with `AND`, `OR`, `NOT`.
- Aggregates: `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`.
- `ORDER BY col [ASC|DESC]` sorts. Ascending is the default.
- `GROUP BY` makes groups. `HAVING` filters groups. `WHERE` filters rows before grouping.

## Cards

Q: What is `sal + comm` when comm is NULL?
A: NULL. Use `sal + NVL(comm, 0)`.

Q: How do you put NULLs at the end of a descending sort in Oracle?
A: `ORDER BY col DESC NULLS LAST`

Q: `COUNT(*)` versus `COUNT(comm)`?
A: `COUNT(*)` counts all rows. `COUNT(comm)` skips rows where comm is NULL.


Q: Basic SELECT syntax?
A: `SELECT columns FROM table WHERE condition;`

Q: How do you test for a missing value?
A: `col IS NULL` (never `= NULL`).

Q: `LIKE '_r%'` matches?
A: Text whose second character is r. `%` is any text, `_` is one character.

Q: What does DISTINCT do?
A: Removes duplicate rows from the result.

Q: List the five aggregate functions.
A: COUNT, SUM, AVG, MIN, MAX.

Q: Sort from highest to lowest?
A: `ORDER BY col DESC`

Q: WHERE versus HAVING?
A: WHERE filters rows before grouping. HAVING filters groups after GROUP BY.

Q: Count the employees per department?
A: `SELECT DEPTNO, COUNT(*) FROM EMP GROUP BY DEPTNO;`

Q: Table alias in Oracle?
A: `FROM EMP e`, without AS.

Q: Does Oracle accept `SELECT e.nom FROM Employe AS e`?
A: No: `ORA-00933`. A table alias is written without `AS`: `FROM Employe e`.

## Quiz

### Which finds products whose colour is not entered?
- [ ] `WHERE color = NULL`
- [x] `WHERE color IS NULL`
- [ ] `WHERE color = ''`
> Comparing to NULL with = never works. Use IS NULL.

### Which clause keeps only departments with more than 2 employees?
- [ ] `WHERE COUNT(*) > 2`
- [x] `HAVING COUNT(*) > 2`
- [ ] `ORDER BY COUNT(*) > 2`
> The count exists after grouping, so the filter goes in HAVING.

### What does `desprod LIKE '_r%'` find?
- [ ] Names starting with r
- [x] Names with r as the second letter
- [ ] Names ending with r
> `_` is exactly one character, then r, then anything.

### `ORDER BY DEPTNO, SAL DESC` means:
- [x] Sort by department, then by salary from highest to lowest inside each department
- [ ] Sort only by salary
- [ ] Sort by department from highest to lowest
> DESC applies only to the column it follows.

### Which query counts the employees?
- [x] `SELECT COUNT(*) FROM EMP;`
- [ ] `SELECT COUNT FROM EMP;`
- [ ] `SELECT * COUNT EMP;`
> COUNT(*) is an aggregate function used in the SELECT list.

## Practice

Use `EMP(EMPNO, ENAME, JOB, MGR, HIREDATE, SAL, COMM, DEPTNO)`.

1. Show each department once, with the number of its employees, only if it has more than 2.
   <details><summary>Solution</summary>

   ```sql
   SELECT DEPTNO, COUNT(*) AS NB
   FROM EMP
   GROUP BY DEPTNO
   HAVING COUNT(*) > 2;
   ```

   </details>
2. Show the jobs whose average salary is above 1300.
   <details><summary>Solution</summary>

   ```sql
   SELECT JOB, AVG(SAL) AS AVG_SAL
   FROM EMP
   GROUP BY JOB
   HAVING AVG(SAL) > 1300;
   ```

   </details>
3. Count the employees who earn more than 1200, per department, keeping departments with more than 1 such employee.
   <details><summary>Solution</summary>

   ```sql
   SELECT DEPTNO, COUNT(*) AS NB
   FROM EMP
   WHERE SAL > 1200
   GROUP BY DEPTNO
   HAVING COUNT(*) > 1;
   ```

   WHERE removes low earners first, then the groups are made.

   </details>
4. TP 3, 6.2: name, commission, salary and the ratio commission/salary, from the highest ratio down, with the employees without commission at the end.
   <details><summary>Solution</summary>

   ```sql
   SELECT ENAME, COMM, SAL, COMM / SAL AS RATIO
   FROM   EMP
   ORDER  BY RATIO DESC NULLS LAST;
   ```

   MARTIN (1.12) comes first and TURNER (0) is the last one with a value. A descending sort puts NULLs first in Oracle, so `NULLS LAST` is what sends the ten employees without commission to the end.

   </details>
