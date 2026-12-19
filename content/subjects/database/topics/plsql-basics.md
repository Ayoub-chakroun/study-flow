---
id: plsql-basics
title: PL/SQL blocks, variables and control structures
lang: en
minutes: 30
tags: [database, chapter-5, plsql]
prereqs: [select-queries]
---

## Learn

**PL/SQL** is Oracle's programming language. SQL alone can ask one question at a time. PL/SQL adds variables, conditions and loops around SQL, and runs inside the database. It lets you automate a task, store a program in the database and handle errors.

The examples use the `EMP` table of TP 3, so you can check every result against data you know.

### The block

Every PL/SQL program is a block with three parts.

```sql
DECLARE
  -- optional: variables and constants
BEGIN
  -- required: the instructions
EXCEPTION
  -- optional: error handling (next lesson)
END;
/
```

<figure class="fig">
<svg viewBox="0 0 340 273" role="img" aria-label="The four parts of a PL/SQL block">
<rect class="f-box f-dash" x="10" y="2" width="320" height="52" rx="8"/>
<text class="f-c f-b f-l" x="26" y="33.2">DECLARE</text>
<text class="f-l" x="142" y="33.6">variables</text>
<text class="f-xs f-e" x="316" y="32.5">optional</text>
<rect class="f-a" x="10" y="62" width="320" height="52" rx="8"/>
<text class="f-c f-b f-l" x="26" y="93.2">BEGIN</text>
<text class="f-l" x="142" y="93.6">instructions</text>
<text class="f-xs f-b f-e" x="316" y="92.5">required</text>
<rect class="f-box f-dash" x="10" y="122" width="320" height="52" rx="8"/>
<text class="f-c f-b f-l" x="26" y="153.2">EXCEPTION</text>
<text class="f-l" x="142" y="153.6">errors</text>
<text class="f-xs f-e" x="316" y="152.6">optional</text>
<rect class="f-a" x="10" y="182" width="320" height="52" rx="8"/>
<text class="f-c f-b f-l" x="26" y="213.2">END;</text>
<text class="f-xs f-b f-e" x="316" y="212.6">required</text>
<text class="f-c f-b f-l" x="26" y="265.2">/</text>
<text class="f-s f-l" x="50" y="264.9">alone on its line: runs the block</text>
</svg>
</figure>

<p class="caption">Only BEGIN and END are required. The slash on its own line runs the block.</p>

Each instruction ends with `;`. The block ends with `END;`, and the `/` alone on the next line tells SQL*Plus to run it.

### Printing

```sql
SET SERVEROUTPUT ON

BEGIN
  DBMS_OUTPUT.PUT_LINE('Hello');
END;
/
```

`DBMS_OUTPUT.PUT_LINE` prints one line. `SET SERVEROUTPUT ON` is a SQL*Plus setting, run once per session. Without it, the block runs but nothing appears on the screen.

### Variables and constants

```sql
DECLARE
  v_name   VARCHAR2(20) := 'SMITH';
  v_sal    NUMBER(7,2);
  c_raise  CONSTANT NUMBER := 0.10;
  v_count  NUMBER NOT NULL := 0;
BEGIN
  v_sal := 800;
  DBMS_OUTPUT.PUT_LINE(v_name || ' earns ' || v_sal);
END;
/
```

- `:=` puts a value in a variable, in `DECLARE` or in `BEGIN`. `=` only compares.
- A variable with no value is NULL. `v_sal + 100` is NULL until `v_sal` gets a value.
- `CONSTANT` must get its value at once and can never change.
- `NOT NULL` must also get a value at once.
- One variable per declaration: `i, j INTEGER;` is refused.
- `||` joins text. Numbers are turned into text when joined.

### Types copied from the table

```sql
v_sal EMP.SAL%TYPE;     -- the same type as the column SAL
v_emp EMP%ROWTYPE;      -- a whole row of EMP
```

`%TYPE` follows the table: if `SAL` is later changed to `NUMBER(9,2)`, the variable follows. With `%ROWTYPE`, each column becomes a field: `v_emp.ENAME`, `v_emp.SAL`.

### SELECT ... INTO

Inside a block, a `SELECT` must say where its result goes:

```sql
DECLARE
  v_emp EMP%ROWTYPE;
BEGIN
  SELECT * INTO v_emp FROM EMP WHERE ENAME = 'JONES';
  DBMS_OUTPUT.PUT_LINE(v_emp.ENAME || ', ' || v_emp.JOB || ', ' || v_emp.SAL);
END;
/
```

This prints `JONES, MANAGER, 2975`. Several columns go into several variables, in the same order: `SELECT ENAME, SAL INTO v_name, v_sal FROM ...`.

`SELECT ... INTO` must return **exactly one row**:

| The query returns | What happens |
| --- | --- |
| 1 row | the variables are filled |
| 0 rows (`WHERE ENAME = 'NOBODY'`) | error `NO_DATA_FOUND` |
| 2 rows or more (`WHERE DEPTNO = 10`) | error `TOO_MANY_ROWS` |

An aggregate without `GROUP BY` always gives one row, so `SELECT COUNT(*) INTO v_n FROM EMP WHERE DEPTNO = 40;` is safe: it puts 0 in `v_n`. The next lesson shows how to catch the two errors, and how to read many rows with a cursor.

`INSERT`, `UPDATE` and `DELETE` are written exactly as in SQL. They can use variables:

```sql
UPDATE EMP SET SAL = SAL * (1 + c_raise) WHERE ENAME = v_name;
```

### Conditions: IF

```sql
IF v_sal < 1000 THEN
  DBMS_OUTPUT.PUT_LINE('low');
ELSIF v_sal < 3000 THEN
  DBMS_OUTPUT.PUT_LINE('middle');
ELSE
  DBMS_OUTPUT.PUT_LINE('high');
END IF;
```

The tests run from top to bottom, and only the first true branch runs. With `v_sal = 800` it prints `low`. With 2975 it prints `middle`, because the first test is false and the second is true.

Write `ELSIF` (not `ELSE IF`), put `THEN` after each condition, and close with `END IF;`. If `v_sal` is NULL, both tests are unknown, so the `ELSE` branch runs.

### Conditions: CASE

`CASE` compares one value with a list:

```sql
v_label := CASE v_job
             WHEN 'PRESIDENT' THEN 'top'
             WHEN 'MANAGER'   THEN 'manager'
             ELSE 'staff'
           END;
```

A second form tests a full condition in each `WHEN`, like an `IF`:

```sql
v_label := CASE
             WHEN v_sal < 1000 THEN 'low'
             WHEN v_sal < 3000 THEN 'middle'
             ELSE 'high'
           END;
```

### Loops

```sql
FOR i IN 1..5 LOOP           -- 1, 2, 3, 4, 5
  DBMS_OUTPUT.PUT_LINE(i);
END LOOP;

FOR i IN REVERSE 1..5 LOOP   -- 5, 4, 3, 2, 1
  DBMS_OUTPUT.PUT_LINE(i);
END LOOP;

WHILE x <= 5 LOOP
  x := x + 1;
END LOOP;

LOOP
  val := val + 1;
  EXIT WHEN val = 10;
END LOOP;
```

| Loop | Use it when | Watch out |
| --- | --- | --- |
| `FOR i IN a..b` | you know how many turns | `i` is created by the loop; you cannot assign it |
| `WHILE cond` | you repeat while something is true | change the variable inside, or it never stops |
| `LOOP ... EXIT WHEN` | you stop from inside | the body runs at least once |

`FOR` counts by 1. To go through 10, 20, 30, count 1, 2, 3 and multiply by 10.

### Worked example: employees per department

**Task.** For departments 10, 20 and 30, print the department number and its number of employees.

**Step 1: what repeats?** The same count, for 3 departments. A known number of turns, so `FOR`.

**Step 2: how to get 10, 20, 30?** Loop `i` from 1 to 3, and compute `i * 10`.

**Step 3: how to count?** `SELECT COUNT(*) INTO`. `COUNT` always returns one row, so `INTO` is safe.

```sql
DECLARE
  v_dept EMP.DEPTNO%TYPE;
  v_nb   NUMBER;
BEGIN
  FOR i IN 1..3 LOOP
    v_dept := i * 10;
    SELECT COUNT(*) INTO v_nb FROM EMP WHERE DEPTNO = v_dept;
    DBMS_OUTPUT.PUT_LINE('Department ' || v_dept || ': ' || v_nb);
  END LOOP;
END;
/
```

**Step 4: check against the data.** `Department 10: 3`, `Department 20: 5`, `Department 30: 6`. These match the `GROUP BY DEPTNO` of the SELECT lesson.

<details><summary>Check yourself: replace the SELECT with SELECT ENAME INTO v_name FROM EMP WHERE DEPTNO = v_dept;. What happens?</summary>

The block stops with `TOO_MANY_ROWS` on the first turn: department 10 has 3 employees, and `INTO` takes exactly one row.

</details>

### Common mistakes

- `=` instead of `:=` to assign.
- A `SELECT` without `INTO` inside a block.
- `SELECT INTO` when zero or several rows can come back.
- `ELSE IF` instead of `ELSIF`, or a missing `END IF;` or `END LOOP;`.
- Two variables on one declaration line.
- Forgetting `SET SERVEROUTPUT ON`, then thinking the block printed nothing.
- Forgetting the `/` after `END;`, so the block never runs.
- A comment line without `--` in front, as in the chapter 5 Exercise 1 correction (`1) Insérer 10 employés...`). Oracle reads it as code: `PLS-00103: Encountered the symbol "1"`.
- A plain `'` inside a text, as in `'Plus d'un employé'`. The text ends too early (`ORA-01756: quoted string not properly terminated`). Double it: `'Plus d''un employé'`.

### In one sentence

A PL/SQL block declares variables in `DECLARE`, works in `BEGIN` with `:=`, `SELECT ... INTO` for exactly one row, `IF`, `CASE` and loops, and ends with `END;` and `/`.

## Learn (beginner)

This version starts from zero. SQL is good at asking one question. But SQL cannot say "do this 3 times" or "if the salary is low, raise it, otherwise leave it". PL/SQL can. It is Oracle's own programming language: SQL, plus boxes to keep values, decisions, and repetition. The examples use the `EMP` table of TP 3.

### What you will be able to do

- Write a block that Oracle can run, and see what it prints.
- Keep values in variables.
- Read one row of a table into variables.
- Take a decision with `IF`.
- Repeat with a loop.
- Read a PL/SQL exercise and solve it step by step.

### Step 1: the smallest program

```sql
SET SERVEROUTPUT ON

BEGIN
  DBMS_OUTPUT.PUT_LINE('Hello');
END;
/
```

Line by line:

- `SET SERVEROUTPUT ON` switches the screen on. Do it once. Without it, nothing is printed.
- `BEGIN` means "the instructions start here".
- `DBMS_OUTPUT.PUT_LINE('Hello');` prints `Hello`. Every instruction ends with `;`.
- `END;` means "the instructions stop here".
- `/` alone on its line means "run it now".

<details><summary>Try it: print your first name.</summary>

```sql
BEGIN
  DBMS_OUTPUT.PUT_LINE('Sara');
END;
/
```

Any name between the quotes works.

</details>

### Step 2: the three parts of a block

| Part | Holds | Needed? |
| --- | --- | --- |
| `DECLARE` | the boxes (variables) | only if you use variables |
| `BEGIN` | the instructions | always |
| `EXCEPTION` | what to do when an error happens | no (next lesson) |

Then `END;` and `/`. Always in that order.

<details><summary>Try it: which two words must every block have?</summary>

`BEGIN` and `END;`. `DECLARE` and `EXCEPTION` are optional.

</details>

### Step 3: variables are boxes

A variable is a box with a name and a type. You put a value in with `:=`.

```sql
DECLARE
  v_name VARCHAR2(20) := 'SMITH';
  v_sal  NUMBER := 800;
BEGIN
  DBMS_OUTPUT.PUT_LINE(v_name || ' earns ' || v_sal);
END;
/
```

It prints `SMITH earns 800`.

- `VARCHAR2(20)` is text, up to 20 letters. `NUMBER` is a number.
- `:=` means "put into". `=` is only for comparing.
- `||` glues pieces of text together.
- One box per line. `v_a, v_b NUMBER;` is refused.
- A box you never filled is empty (NULL).

<details><summary>Try it: declare v_sal = 800, then change it to v_sal + 100 and print it.</summary>

```sql
DECLARE
  v_sal NUMBER := 800;
BEGIN
  v_sal := v_sal + 100;
  DBMS_OUTPUT.PUT_LINE(v_sal);
END;
/
```

It prints 900.

</details>

### Step 4: borrow the type from the table

What type should the box for a salary have? Ask the table:

```sql
v_sal EMP.SAL%TYPE;     -- "the same type as the column SAL of EMP"
v_emp EMP%ROWTYPE;      -- a big box for a whole row of EMP
```

With the big box, each column is a small box inside: `v_emp.ENAME`, `v_emp.SAL`, `v_emp.JOB`.

<details><summary>Try it: declare a box for a department number, with the type of the table.</summary>

```sql
v_dept EMP.DEPTNO%TYPE;
```

</details>

### Step 5: read one row with SELECT ... INTO

Inside a block, a `SELECT` must say which box gets the answer. That is the job of `INTO`:

```sql
DECLARE
  v_sal EMP.SAL%TYPE;
BEGIN
  SELECT SAL INTO v_sal FROM EMP WHERE ENAME = 'JONES';
  DBMS_OUTPUT.PUT_LINE(v_sal);
END;
/
```

It prints 2975.

The rule: the `SELECT` must find **exactly one row**. One box holds one value.

- 0 rows (`WHERE ENAME = 'NOBODY'`): error `NO_DATA_FOUND`.
- 2 rows or more (`WHERE DEPTNO = 10`): error `TOO_MANY_ROWS`.
- `COUNT(*)`, `SUM`, `MAX`... without `GROUP BY` always give one row, so they are safe.

<details><summary>Try it: put the number of employees of department 30 in v_nb.</summary>

```sql
SELECT COUNT(*) INTO v_nb FROM EMP WHERE DEPTNO = 30;
```

`v_nb` gets 6.

</details>

### Step 6: decide with IF

```sql
IF v_sal < 1000 THEN
  DBMS_OUTPUT.PUT_LINE('low');
ELSIF v_sal < 3000 THEN
  DBMS_OUTPUT.PUT_LINE('middle');
ELSE
  DBMS_OUTPUT.PUT_LINE('high');
END IF;
```

Oracle tests from the top. The **first** true test wins, and the others are skipped.

- 800: the first test is true, so `low`.
- 2975: the first test is false, the second is true, so `middle`.
- 5000: both are false, so `else`: `high`.

Four spelling rules: `THEN` after each test, `ELSIF` in one word with no E in the middle, `ELSE` with no test, and `END IF;` at the end.

<details><summary>Try it: what does it print for 1250?</summary>

`middle`. 1250 is not below 1000, but it is below 3000.

</details>

### Step 7: repeat with a loop

When you know how many times, use `FOR`:

```sql
FOR i IN 1..3 LOOP
  DBMS_OUTPUT.PUT_LINE(i);
END LOOP;
```

It prints 1, then 2, then 3. The counter `i` is made by the loop. You do not declare it.

Two other loops exist:

- `WHILE x <= 5 LOOP ... END LOOP;` repeats while the test is true. Change `x` inside, or it never stops.
- `LOOP ... EXIT WHEN x = 10; END LOOP;` repeats until the `EXIT WHEN` test is true.

<details><summary>Try it: print 10, 20, 30 with a FOR loop.</summary>

```sql
FOR i IN 1..3 LOOP
  DBMS_OUTPUT.PUT_LINE(i * 10);
END LOOP;
```

`FOR` counts by 1, so multiply.

</details>

### Exam recipe: write a PL/SQL block

1. Read the task. Underline each value you must keep: one variable each, with `%TYPE` when it comes from a column.
2. Write the skeleton first: `DECLARE`, `BEGIN`, `END;`, `/`.
3. To read **one** row or one total: `SELECT ... INTO`. Check that one row comes back.
4. "If ... otherwise": `IF ... THEN ... ELSIF ... ELSE ... END IF;`.
5. "For each", "n times": `FOR i IN 1..n LOOP ... END LOOP;`.
6. To change the table: `UPDATE`, `INSERT`, `DELETE` as in SQL.
7. To show a result: `DBMS_OUTPUT.PUT_LINE`.
8. Check: every `IF` has its `END IF;`, every `LOOP` its `END LOOP;`, every assignment uses `:=`.
9. Before you hand in: every comment starts with `--`, and every `'` inside a text is written `''`.

### Exam-style exercise, solved slowly

**Question.** Read SMITH's salary. If it is below 1000, raise it by 10%. Otherwise, raise it by 5%. Print the new salary.

**1. Which boxes?** One for the salary: `v_sal EMP.SAL%TYPE`.

**2. Skeleton.**

```sql
DECLARE
  v_sal EMP.SAL%TYPE;
BEGIN
  -- steps 3 to 5 go here
END;
/
```

**3. Read the salary.** One employee called SMITH, so one row: `SELECT SAL INTO v_sal FROM EMP WHERE ENAME = 'SMITH';`.

**4. Decide and change.** Two cases: `IF`, then `ELSE`. In each case, the box gets the new value. Then one `UPDATE` writes it into the table.

**5. Print.**

```sql
DECLARE
  v_sal EMP.SAL%TYPE;
BEGIN
  SELECT SAL INTO v_sal FROM EMP WHERE ENAME = 'SMITH';
  IF v_sal < 1000 THEN
    v_sal := v_sal * 1.10;
  ELSE
    v_sal := v_sal * 1.05;
  END IF;
  UPDATE EMP SET SAL = v_sal WHERE ENAME = 'SMITH';
  DBMS_OUTPUT.PUT_LINE('New salary: ' || v_sal);
END;
/
```

**6. Check by hand.** SMITH earns 800. 800 is below 1000, so 800 × 1.10 = 880. It prints `New salary: 880`, and the table now holds 880.

### Remember this

- Block: `DECLARE` (boxes), `BEGIN` (work), `EXCEPTION` (errors), `END;` then `/`.
- `SET SERVEROUTPUT ON` once, then `DBMS_OUTPUT.PUT_LINE` prints.
- `:=` puts a value in a box. `=` compares.
- `EMP.SAL%TYPE` copies a column's type. `EMP%ROWTYPE` holds a whole row.
- `SELECT ... INTO` needs exactly one row.
- `IF ... THEN ... ELSIF ... ELSE ... END IF;`
- `FOR i IN 1..n LOOP ... END LOOP;` when you know how many times.

## Key points

- A block has `DECLARE` (optional), `BEGIN` (required), `EXCEPTION` (optional) and `END;`.
- Print with `DBMS_OUTPUT.PUT_LINE`. Join text with `||`.
- Assign with `:=`. One variable per declaration.
- `%TYPE` copies a column type. `%ROWTYPE` copies a whole row.
- `SELECT ... INTO` is mandatory and must return exactly one row.
- `IF ... ELSIF ... ELSE ... END IF;` and `CASE`.
- Loops: `FOR i IN a..b`, `WHILE`, and `LOOP` with `EXIT WHEN`.

## Cards

Q: The three parts of a PL/SQL block?
A: DECLARE (optional), BEGIN (required), EXCEPTION (optional), then END;

Q: How do you print in PL/SQL?
A: `DBMS_OUTPUT.PUT_LINE('text');`

Q: Assignment operator in PL/SQL?
A: `:=`

Q: What does `EMP.SAL%TYPE` mean?
A: A variable with the same type as the column SAL of EMP.

Q: What does `employee%ROWTYPE` give?
A: A variable holding a whole row of the table.

Q: Why is INTO needed in a PL/SQL SELECT?
A: A query result must be stored in variables. The query must return exactly one row.

Q: Spelling of "else if" in PL/SQL?
A: `ELSIF`

Q: The three kinds of loop?
A: `FOR i IN a..b`, `WHILE condition`, and a plain `LOOP` with `EXIT WHEN`.

Q: How do you print the text Plus d'un employé with DBMS_OUTPUT.PUT_LINE?
A: `DBMS_OUTPUT.PUT_LINE('Plus d''un employé');`: a `'` inside a text is doubled. A single one gives `ORA-01756`.

## Quiz

### Which part of a PL/SQL block is required?
- [ ] DECLARE
- [x] BEGIN ... END
- [ ] EXCEPTION
> DECLARE and EXCEPTION are optional.

### How do you assign 21 to the variable age?
- [ ] `age = 21;`
- [x] `age := 21;`
- [ ] `SET age 21;`
> PL/SQL assignment is `:=`.

### What does `v_emp employee%ROWTYPE;` declare?
- [ ] One column
- [x] A variable for a whole row of employee
- [ ] A new table
> You read fields with v_emp.column_name.

### Which is the correct IF syntax?
- [ ] `IF x > 1 { ... }`
- [x] `IF x > 1 THEN ... ELSIF ... ELSE ... END IF;`
- [ ] `IF x > 1 THEN ... ELSE IF ... END;`
> PL/SQL uses THEN, ELSIF and END IF.

## Practice

1. Write a block that prints the numbers from 1 to 5 using a WHILE loop.
   <details><summary>Solution</summary>

   ```sql
   DECLARE
     x NUMBER := 1;
   BEGIN
     WHILE x <= 5 LOOP
       DBMS_OUTPUT.PUT_LINE(x);
       x := x + 1;
     END LOOP;
   END;
   /
   ```

   </details>
2. Table `emp_temp(id NUMBER, nom VARCHAR2(30), salaire NUMBER)`. Insert 10 employees: id 1 to 10, name 'Employe' plus the number, salary 1000 + number * 100.
   <details><summary>Solution</summary>

   ```sql
   BEGIN
     FOR i IN 1..10 LOOP
       INSERT INTO emp_temp (id, nom, salaire)
       VALUES (i, 'Employe' || i, 1000 + i * 100);
     END LOOP;
   END;
   /
   ```

   </details>
3. Put the average salary of `EMP` in a variable. Then read JONES's salary and print `JONES is above the average` or `JONES is not above the average`.
   <details><summary>Solution</summary>

   ```sql
   DECLARE
     v_avg NUMBER;
     v_sal EMP.SAL%TYPE;
   BEGIN
     SELECT AVG(SAL) INTO v_avg FROM EMP;
     SELECT SAL INTO v_sal FROM EMP WHERE ENAME = 'JONES';
     IF v_sal > v_avg THEN
       DBMS_OUTPUT.PUT_LINE('JONES is above the average');
     ELSE
       DBMS_OUTPUT.PUT_LINE('JONES is not above the average');
     END IF;
   END;
   /
   ```

   The average is 29025 / 14, about 2073.21. JONES earns 2975, so it prints `JONES is above the average`. Both `SELECT ... INTO` return exactly one row: `AVG` without `GROUP BY` always does, and only one employee is called JONES.

   </details>
