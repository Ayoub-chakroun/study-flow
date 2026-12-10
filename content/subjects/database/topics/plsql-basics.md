---
id: plsql-basics
title: PL/SQL blocks, variables and control structures
lang: en
minutes: 30
tags: [database, chapter-5, plsql]
prereqs: [select-queries]
---

## Learn

**PL/SQL** is Oracle's programming language. It mixes SQL with variables, conditions and loops, and runs inside the database. It lets you automate tasks, store programs in the database and handle errors.

### The block

Every PL/SQL program is a block with three parts.

```sql
DECLARE
  -- optional: variables and constants
BEGIN
  -- required: the instructions
EXCEPTION
  -- optional: error handling
END;
/
```

```mermaid
flowchart LR
  D["DECLARE<br/>variables"] --> B["BEGIN<br/>instructions"] --> E["EXCEPTION<br/>errors"] --> X["END;"]
```

<p class="caption">Only BEGIN and END are required. The slash on its own line runs the block.</p>

To print, use `DBMS_OUTPUT.PUT_LINE('text')`.

```sql
BEGIN
  DBMS_OUTPUT.PUT_LINE('Hello');
END;
/
```

### Variables

```sql
DECLARE
  name VARCHAR2(20) := 'Ali';
  age  NUMBER := 21;
BEGIN
  DBMS_OUTPUT.PUT_LINE(name || ' is ' || age);
END;
/
```

`:=` assigns a value. You cannot declare several variables on one line (`i, j integer` is forbidden). `||` joins text.

Two special types copy the type of the database:

```sql
v_sal employee.salary%TYPE;   -- same type as one column
v_emp employee%ROWTYPE;       -- a whole row
```

With `%ROWTYPE`, use `v_emp.name` to read one field.

### SELECT ... INTO

Inside PL/SQL, a `SELECT` must put its result into variables.

```sql
DECLARE
  v_name employee.name%TYPE;
BEGIN
  SELECT name INTO v_name FROM employee WHERE id = 10;
  DBMS_OUTPUT.PUT_LINE('Name: ' || v_name);
END;
/
```

The query must return exactly one row. INSERT, UPDATE and DELETE are written as in SQL.

### Conditions

```sql
IF age < 18 THEN
  DBMS_OUTPUT.PUT_LINE('Minor');
ELSIF age = 18 THEN
  DBMS_OUTPUT.PUT_LINE('Just 18');
ELSE
  DBMS_OUTPUT.PUT_LINE('Adult');
END IF;
```

Write `ELSIF` (not `ELSE IF`) and close with `END IF;`.

`CASE` tests one variable against several values:

```sql
club := CASE city
          WHEN 'Grenoble' THEN 'GF38'
          WHEN 'Marseille' THEN 'OM'
          ELSE 'Unknown'
        END;
```

### Loops

```sql
FOR i IN 1..5 LOOP
  DBMS_OUTPUT.PUT_LINE('i = ' || i);
END LOOP;

WHILE x <= 5 LOOP
  x := x + 1;
END LOOP;

LOOP
  val := val + 1;
  EXIT WHEN val = 10;
END LOOP;
```

`FOR` creates its counter by itself. `WHILE` checks the condition before each turn. A plain `LOOP` runs until an `EXIT`.

<details><summary>Check yourself: print the numbers 1 to 3 with a FOR loop</summary>

```sql
BEGIN
  FOR i IN 1..3 LOOP
    DBMS_OUTPUT.PUT_LINE(i);
  END LOOP;
END;
/
```

</details>

### Common mistakes

- Writing `=` instead of `:=` to assign.
- A `SELECT` without `INTO` inside a block.
- `SELECT INTO` when zero or many rows come back. It raises an error.

## Learn (beginner)

### Why a programming language in the database?

SQL can ask for data. But it cannot say "repeat this ten times" or "if the balance is low, do something else". PL/SQL adds those abilities, and it runs next to the data, so it is fast.

### Every program is a block

A block is like a recipe with three parts.

| Part | Recipe comparison | Needed? |
| --- | --- | --- |
| `DECLARE` | Ingredients: the variables | Optional |
| `BEGIN` ... | Steps: the instructions | Required |
| `EXCEPTION` | What to do if something goes wrong | Optional |

It ends with `END;` and then `/` on its own line, which tells Oracle to run it.

```sql
BEGIN
  DBMS_OUTPUT.PUT_LINE('Hello');
END;
/
```

`DBMS_OUTPUT.PUT_LINE` prints a line, like `print` in other languages.

### Variables are labelled boxes

A variable is a box with a name and a type. You put a value in it with `:=`.

```sql
DECLARE
  name VARCHAR2(20) := 'Ali';
  age  NUMBER := 21;
BEGIN
  DBMS_OUTPUT.PUT_LINE(name || ' is ' || age);
END;
/
```

The `||` joins pieces of text. One declaration per line.

### Borrowing types from a table

What type should a salary variable have? Ask the table!

`v_sal employee.salary%TYPE;` means "same type as the column salary".

`v_emp employee%ROWTYPE;` is a box that holds a whole row. Read a field with `v_emp.name`.

### Reading from a table

A plain `SELECT` has nowhere to put its result inside a block. So you add `INTO`:

```sql
SELECT name INTO v_name FROM employee WHERE id = 10;
```

It works if the query returns exactly one row. Zero rows or two rows cause an error. We handle it in the next lesson.

### Taking decisions

```sql
IF age < 18 THEN
  DBMS_OUTPUT.PUT_LINE('Minor');
ELSIF age = 18 THEN
  DBMS_OUTPUT.PUT_LINE('Just 18');
ELSE
  DBMS_OUTPUT.PUT_LINE('Adult');
END IF;
```

Notice three things. After the condition comes `THEN`. The middle branch is spelled `ELSIF`. And you close with `END IF;`.

`CASE` is shorter when you compare one variable with many values.

### Repeating

Three loops, three situations.

1. You know how many times: `FOR i IN 1..5 LOOP ... END LOOP;` The counter `i` is created for you.
2. You repeat while something is true: `WHILE x <= 5 LOOP ... END LOOP;`
3. You stop from inside: `LOOP ... EXIT WHEN val = 10; END LOOP;`

### Worked example: raise the salary of one employee

```sql
DECLARE
  v_sal employee.salary%TYPE;
BEGIN
  SELECT salary INTO v_sal FROM employee WHERE id = 1;
  IF v_sal < 1500 THEN
    UPDATE employee SET salary = salary * 1.20 WHERE id = 1;
  ELSE
    UPDATE employee SET salary = salary * 1.10 WHERE id = 1;
  END IF;
END;
/
```

1. Declare a variable with the type of the salary column.
2. Read the salary of employee 1 into it.
3. If it is low, raise it by 20%. Otherwise raise it by 10%.

<details><summary>Check yourself: why is the SELECT written with INTO?</summary>

Inside a PL/SQL block, a query result has to be stored in variables. INTO says where.

</details>

### Mistakes students make

- Writing `=` when assigning. Use `:=`.
- Writing `ELSE IF` instead of `ELSIF`.
- Forgetting `END IF;` or `END LOOP;`.
- Forgetting the `/` after `END;`.

### In one sentence

A PL/SQL block has DECLARE, BEGIN and EXCEPTION parts, uses := for variables, SELECT INTO to read one row, and IF, CASE and loops to control the flow.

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

Q: What does `employee.salary%TYPE` mean?
A: A variable with the same type as the column salary.

Q: What does `employee%ROWTYPE` give?
A: A variable holding a whole row of the table.

Q: Why is INTO needed in a PL/SQL SELECT?
A: A query result must be stored in variables. The query must return exactly one row.

Q: Spelling of "else if" in PL/SQL?
A: `ELSIF`

Q: The three kinds of loop?
A: `FOR i IN a..b`, `WHILE condition`, and a plain `LOOP` with `EXIT WHEN`.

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
