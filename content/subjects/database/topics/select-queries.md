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

`SELECT` reads data. It is the most used SQL command.

```sql
SELECT name, salary
FROM Employee
WHERE salary > 1200;
```

`SELECT` lists the columns, `FROM` names the table, `WHERE` keeps the rows that pass a test. `SELECT *` means all columns. No `WHERE` means all rows.

### Aliases and DISTINCT

An **alias** renames a column or a table in the result, to make it readable.

```sql
SELECT name, salary * 12 AS yearly_salary FROM Employee e;
```

In Oracle, a column alias may use `AS`, but a table alias is written without it: `FROM Employee e`.

`DISTINCT` removes duplicate rows.

```sql
SELECT DISTINCT department FROM Employee;
```

### Conditions

| Operator | Meaning | Example |
| --- | --- | --- |
| `= <> < > <= >=` | Compare | `qty > 20` |
| `IS NULL` | The value is missing | `color IS NULL` |
| `IN (list)` | Matches one of the values | `color IN ('R', 'B')` |
| `BETWEEN a AND b` | From a to b, ends included | `price BETWEEN 100 AND 200` |
| `LIKE` | Pattern. `%` is any text, `_` is one character | `name LIKE 'o%'` |
| `AND OR NOT` | Combine conditions | `NOT IN`, `NOT LIKE` |

`LIKE '_r%'` finds names with `r` as the second letter.

<visual name="row-filter"></visual>

### Aggregate functions

An **aggregate** reduces many rows to one value.

| Function | Result |
| --- | --- |
| `COUNT(*)` | Number of rows |
| `SUM(col)` | Total |
| `AVG(col)` | Average |
| `MIN(col)`, `MAX(col)` | Smallest, largest |

### Sorting, grouping

`ORDER BY col [ASC | DESC]` sorts the result. Ascending is the default.

`GROUP BY` makes one group per value, and the aggregate works inside each group. `HAVING` filters the groups after they are formed.

```sql
SELECT department, COUNT(*) AS nb
FROM Employee
WHERE salary > 1200
GROUP BY department
HAVING COUNT(*) > 1;
```

<visual name="group-count"></visual>

```mermaid
flowchart LR
  F[FROM] --> W["WHERE<br/>filters rows"] --> G[GROUP BY<br/>makes groups] --> H["HAVING<br/>filters groups"] --> S[SELECT] --> O[ORDER BY]
```

<p class="caption">The database works in this order, not in the order you write SELECT first.</p>

<details><summary>Check yourself: WHERE or HAVING to keep departments with more than 2 employees?</summary>

HAVING. The count exists only after grouping, and WHERE runs before grouping.

</details>

### NULL in calculations and sorting

Any arithmetic with NULL gives NULL. For a salesman with no commission, `sal + comm` is NULL, not `sal`. `NVL(x, v)` replaces a NULL by v:

```sql
SELECT ename, sal, comm, sal + NVL(comm, 0) AS total
FROM EMP
WHERE job = 'SALESMAN';
```

In Oracle, NULLs come first in a descending sort. `NULLS LAST` moves them to the end:

```sql
SELECT ename, comm, sal, comm / sal AS ratio
FROM EMP
ORDER BY ratio DESC NULLS LAST;
```

`COUNT(*)` counts rows. `COUNT(comm)` counts only rows where comm is not NULL. `COUNT(DISTINCT job)` counts the different jobs.

### Common mistakes

- `= NULL` never works. Write `IS NULL`.
- Using `WHERE COUNT(*) > 2`. Aggregates in a condition on groups go in `HAVING`.
- Selecting a column that is not in `GROUP BY` and is not an aggregate.

## Learn (beginner)

### Asking the table a question

`SELECT` is how you ask a table a question. "Show me the names and salaries of the employees who earn more than 1200."

```sql
SELECT name, salary
FROM Employee
WHERE salary > 1200;
```

Three parts, in this order:

1. `SELECT`: which columns do you want?
2. `FROM`: from which table?
3. `WHERE`: which rows? (optional)

Use `SELECT *` for all columns. Skip `WHERE` for all rows. The table itself is never changed. You only look.

### Worked example: a Product table

| numprod | desprod | color | qty_stk | price |
| --- | --- | --- | --- | --- |
| 1 | orange | R | 30 | 150 |
| 2 | sugar | NULL | 10 | 80 |
| 3 | salt | B | 50 | 210 |

1. All names: `SELECT desprod FROM Product;`
2. Products with stock above 20: `SELECT numprod, desprod FROM Product WHERE qty_stk > 20;`
3. The different colours: `SELECT DISTINCT color FROM Product;`

`DISTINCT` shows each value only once.

### Giving names (aliases)

A calculation has an ugly column name. Give it a nice one.

```sql
SELECT name, salary * 12 AS yearly_salary FROM Employee;
```

You can also shorten a table name: `FROM Employee e`, then write `e.name`. In Oracle, do not put `AS` before a table alias.

### Better conditions

The `WHERE` has handy words.

- `IN`: "is one of these". `color IN ('R', 'B', 'G')`
- `BETWEEN`: "from this to that". `price BETWEEN 100 AND 200`
- `LIKE`: "looks like this". `%` means any text, `_` means exactly one letter. `desprod LIKE 'o%'` is "starts with o". `'_r%'` is "second letter is r".
- `IS NULL`: "has no value". Do not write `= NULL`. That never works.

Join conditions with `AND`, `OR` and `NOT`.

<details><summary>Check yourself: products whose name starts with o or s</summary>

```sql
SELECT numprod, desprod FROM Product
WHERE desprod LIKE 'o%' OR desprod LIKE 's%';
```

</details>

<visual name="row-filter"></visual>

### Counting and adding: aggregates

Sometimes you want one answer about many rows.

- `COUNT(*)`: how many rows.
- `SUM`, `AVG`: total and average.
- `MIN`, `MAX`: smallest and largest.

`SELECT COUNT(*) FROM Employee;` returns a single number.

### Sorting

```sql
SELECT name, salary FROM Employee ORDER BY salary DESC;
```

`ORDER BY` sorts. Use `DESC` for biggest first. Without it, the order is ascending. You can sort by several columns: `ORDER BY department, salary DESC`.

### Groups

What if you want a count for each department? Use `GROUP BY`. It puts rows with the same value in one group, then the aggregate works per group.

```sql
SELECT department, COUNT(*) AS nb
FROM Employee
GROUP BY department;
```

<visual name="group-count"></visual>

To keep only some groups, add `HAVING`. Think of it as a `WHERE` for groups.

```sql
SELECT department, COUNT(*) AS nb
FROM Employee
GROUP BY department
HAVING COUNT(*) > 2;
```

When both appear, `WHERE` filters the rows first, then the groups are made, then `HAVING` filters the groups.

```mermaid
flowchart LR
  F[FROM] --> W["WHERE<br/>filters rows"] --> G[GROUP BY<br/>makes groups] --> H["HAVING<br/>filters groups"] --> S[SELECT] --> O[ORDER BY]
```

<details><summary>Check yourself: average salary per job, only for jobs averaging more than 1300</summary>

```sql
SELECT job, AVG(salary) AS average
FROM Employee
GROUP BY job
HAVING AVG(salary) > 1300;
```

</details>

### Mistakes students make

- Writing `= NULL` instead of `IS NULL`.
- Using an aggregate in `WHERE`. Use `HAVING`.
- Putting a plain column in `SELECT` that is not in `GROUP BY`.
- Forgetting that `DISTINCT` removes duplicate rows of the whole result.

### In one sentence

SELECT picks columns, FROM names the table, WHERE filters rows, GROUP BY with HAVING works on groups, and ORDER BY sorts.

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
A: `SELECT dept, COUNT(*) FROM Employee GROUP BY dept;`

Q: Table alias in Oracle?
A: `FROM Employee e`, without AS.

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

### `ORDER BY departement, salaire DESC` means:
- [x] Sort by department, then by salary from highest to lowest inside each department
- [ ] Sort only by salary
- [ ] Sort by department from highest to lowest
> DESC applies only to the column it follows.

### Which query counts the employees?
- [x] `SELECT COUNT(*) FROM Employe;`
- [ ] `SELECT COUNT FROM Employe;`
- [ ] `SELECT * COUNT Employe;`
> COUNT(*) is an aggregate function used in the SELECT list.

## Practice

Use `Employe(id_emp, nom, poste, salaire, departement)`.

1. Show each department once, with the number of its employees, only if it has more than 2.
   <details><summary>Solution</summary>

   ```sql
   SELECT departement, COUNT(*) AS nb
   FROM Employe
   GROUP BY departement
   HAVING COUNT(*) > 2;
   ```

   </details>
2. Show the jobs whose average salary is above 1300.
   <details><summary>Solution</summary>

   ```sql
   SELECT poste, AVG(salaire) AS moyenne
   FROM Employe
   GROUP BY poste
   HAVING AVG(salaire) > 1300;
   ```

   </details>
3. Count the employees who earn more than 1200, per department, keeping departments with more than 1 such employee.
   <details><summary>Solution</summary>

   ```sql
   SELECT departement, COUNT(*) AS nb
   FROM Employe
   WHERE salaire > 1200
   GROUP BY departement
   HAVING COUNT(*) > 1;
   ```

   WHERE removes low earners first, then the groups are made.

   </details>
