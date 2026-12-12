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

Real questions use more than one table. There are two tools: a **join** puts the rows of two tables side by side, and a **subquery** is a query inside another query. The practical sessions (TP3) use both.

The examples use the tables from TP3:

```
DEPT(NumDept, NomDept, Lieu, Directeur)
EMP(Matr, NomE, Poste, DateEmb, Sup, Salaire, Comm, #NumDept)
PROJECT(CodeP, NomP)
PARTICIPATION(#Matr, #CodeP)
```

### Join

A join matches rows through a foreign key.

```sql
SELECT e.NomE, d.NomDept
FROM EMP e
JOIN DEPT d ON e.NumDept = d.NumDept;
```

`ON` says which columns must match. Only employees that have a department appear. The older style gives the same result:

```sql
SELECT e.NomE, d.NomDept
FROM EMP e, DEPT d
WHERE e.NumDept = d.NumDept;
```

Always include the match condition. Without it, every row of one table pairs with every row of the other.

<visual name="join-match"></visual>

### Subquery

A subquery returns a value or a list, which the outer query uses.

```sql
-- employees who work on no project
SELECT NomE FROM EMP
WHERE Matr NOT IN (SELECT Matr FROM PARTICIPATION);

-- employees paid below the average
SELECT NomE FROM EMP
WHERE Salaire < (SELECT AVG(Salaire) FROM EMP);
```

```mermaid
flowchart TD
  A["Inner query runs first<br/>SELECT AVG(Salaire) FROM EMP"] --> B["It returns one value, 1450"]
  B --> C["Outer query uses it<br/>WHERE Salaire < 1450"]
```

<p class="caption">One value works with a comparison. A list works with IN or NOT IN.</p>

### Join, group and count

Departments whose employees take part in every project:

```sql
SELECT d.NumDept
FROM DEPT d
JOIN EMP e ON d.NumDept = e.NumDept
JOIN PARTICIPATION p ON p.Matr = e.Matr
GROUP BY d.NumDept
HAVING COUNT(DISTINCT p.CodeP) = (SELECT COUNT(*) FROM PROJECT);
```

The idea: count the different projects the department reaches. If that equals the total number of projects, it takes part in all of them.

### Useful extras

`NVL(x, 0)` replaces a missing value with 0, so `NVL(Salaire, 0) < Comm` works even when Salaire is empty. `SUBSTR(NomE, 2, 1) = 'E'` tests the second letter.

<details><summary>Check yourself: names of projects nobody works on</summary>

```sql
SELECT NomP FROM PROJECT
WHERE CodeP NOT IN (SELECT CodeP FROM PARTICIPATION);
```

</details>

### Self-join: a table joined with itself

In EMP, `mgr` holds the employee number of the manager. To show each employee with their manager's name, open EMP twice with two aliases:

```sql
SELECT e.ename AS employee, m.ename AS manager
FROM EMP e JOIN EMP m ON e.mgr = m.empno;
```

Employees whose department differs from their manager's:

```sql
SELECT e.ename
FROM EMP e JOIN EMP m ON e.mgr = m.empno
WHERE e.deptno <> m.deptno;
```

### ALL and ANY

`> ALL (subquery)` means greater than every value. `< ALL` means smaller than every value. `= ANY` works like `IN`.

```sql
-- hired before all employees of department 10
SELECT ename FROM EMP
WHERE hiredate < ALL (SELECT hiredate FROM EMP WHERE deptno = 10);
```

### Common mistakes

- A join without its `ON` condition, which multiplies the rows.
- `NOT IN` with a subquery that can return `NULL`. Then nothing matches. Filter with `WHERE col IS NOT NULL` inside the subquery.
- Using `=` when the subquery returns several rows. Use `IN`.

## Learn (beginner)

### Why more than one table?

Remember foreign keys. An employee row holds only the number of the department, not the department name. To print "Ali works in Production" we need both tables.

A **join** is the tool: it takes each employee, finds the department with the same number, and glues the two rows together.

### A join, step by step

EMP:

| Matr | NomE | NumDept |
| --- | --- | --- |
| 1 | Ali | 10 |
| 2 | Sana | 20 |

DEPT:

| NumDept | NomDept |
| --- | --- |
| 10 | Production |
| 20 | Finance |

```sql
SELECT e.NomE, d.NomDept
FROM EMP e
JOIN DEPT d ON e.NumDept = d.NumDept;
```

1. Take Ali, whose NumDept is 10.
2. Find the DEPT row with NumDept 10: Production.
3. Output (Ali, Production). Same for Sana.

<visual name="join-match"></visual>

The letters `e` and `d` are table aliases. They let us say which table a column comes from.

`ON` is the matching rule. Never forget it. Without a rule, the database pairs everyone with everything: 2 employees times 2 departments gives 4 rows, mostly wrong.

### A query inside a query

Sometimes you need an answer first, and then use it. "Who earns less than the average?" First find the average, then compare.

```sql
SELECT NomE FROM EMP
WHERE Salaire < (SELECT AVG(Salaire) FROM EMP);
```

The part in brackets is a **subquery**. The database runs it first. It returns one number, and the outer query uses that number.

```mermaid
flowchart TD
  A["Inner query runs first<br/>SELECT AVG(Salaire) FROM EMP"] --> B["It returns one value, 1450"]
  B --> C["Outer query uses it<br/>WHERE Salaire < 1450"]
```

### A subquery that returns a list

"Which employees work on no project?" The subquery gives the list of people who do work on a project. We keep everybody else.

```sql
SELECT NomE FROM EMP
WHERE Matr NOT IN (SELECT Matr FROM PARTICIPATION);
```

`IN` means "is one of the list". `NOT IN` means "is none of the list".

<details><summary>Check yourself: when do you use = and when IN with a subquery?</summary>

Use `=` when the subquery returns one value. Use `IN` when it can return several.

</details>

### The hard one: "in all projects"

Departments whose employees take part in all the projects. The trick is counting.

1. Join DEPT, EMP and PARTICIPATION. Now each row says: department, employee, project.
2. Group by department.
3. Count the different projects per department with `COUNT(DISTINCT CodeP)`.
4. Keep the department if this equals the total number of projects.

```sql
SELECT d.NumDept
FROM DEPT d
JOIN EMP e ON d.NumDept = e.NumDept
JOIN PARTICIPATION p ON p.Matr = e.Matr
GROUP BY d.NumDept
HAVING COUNT(DISTINCT p.CodeP) = (SELECT COUNT(*) FROM PROJECT);
```

### Mistakes students make

- Forgetting the `ON` condition.
- Using `NOT IN` when the list may contain `NULL`. The result becomes empty.
- Using `=` with a subquery that returns many rows.
- Forgetting `DISTINCT` inside the count, so the same project is counted several times.

### In one sentence

A join glues rows of two tables through matching columns, and a subquery is a query whose result feeds another query.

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
