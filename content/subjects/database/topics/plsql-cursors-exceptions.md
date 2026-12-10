---
id: plsql-cursors-exceptions
title: PL/SQL cursors and exceptions
lang: en
minutes: 30
tags: [database, chapter-5, plsql]
prereqs: [plsql-basics]
---

## Learn

`SELECT ... INTO` works only for one row. A **cursor** reads many rows, one at a time. An **exception** is how PL/SQL handles errors without crashing.

### Implicit cursor

Oracle opens one for every `INSERT`, `UPDATE` and `DELETE`. Its attributes tell you what happened:

| Attribute | Meaning |
| --- | --- |
| `SQL%ROWCOUNT` | Number of rows touched |
| `SQL%FOUND` | True if at least one row was touched |
| `SQL%NOTFOUND` | True if no row was touched |

```sql
BEGIN
  UPDATE employee SET salary = salary + 100;
  DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' rows changed');
END;
/
```

### Explicit cursor: four steps

```mermaid
flowchart LR
  A["1. DECLARE<br/>CURSOR c IS SELECT ..."] --> B["2. OPEN c"] --> C["3. FETCH c INTO vars<br/>repeat"] --> D["4. CLOSE c"]
```

<p class="caption">Like walking through a list with your finger: fetch moves to the next row.</p>

```sql
DECLARE
  CURSOR c_emp IS SELECT name, salary FROM employee;
  v_name employee.name%TYPE;
  v_sal  employee.salary%TYPE;
BEGIN
  OPEN c_emp;
  LOOP
    FETCH c_emp INTO v_name, v_sal;
    EXIT WHEN c_emp%NOTFOUND;
    DBMS_OUTPUT.PUT_LINE(v_name || ' : ' || v_sal);
  END LOOP;
  CLOSE c_emp;
END;
/
```

`c_emp%NOTFOUND` becomes true when the last fetch found no more rows. Always test it right after `FETCH`.

You can also loop with `WHILE c_emp%FOUND`. Do one `FETCH` before the loop and another at the end of each turn.

### Exceptions

```sql
BEGIN
  -- normal code
EXCEPTION
  WHEN exception1 THEN ...
  WHEN exception2 THEN ...
  WHEN OTHERS THEN ...
END;
/
```

When an error occurs, PL/SQL stops the normal flow and looks for a matching `WHEN`.

| Exception | Raised when |
| --- | --- |
| `NO_DATA_FOUND` | `SELECT INTO` returns no row |
| `TOO_MANY_ROWS` | `SELECT INTO` returns more than one row |
| `ZERO_DIVIDE` | Division by zero |
| `OTHERS` | Any other error |

```sql
DECLARE
  v_name employee.name%TYPE;
BEGIN
  SELECT name INTO v_name FROM employee WHERE id = 999;
EXCEPTION
  WHEN NO_DATA_FOUND THEN DBMS_OUTPUT.PUT_LINE('No such employee');
  WHEN TOO_MANY_ROWS THEN DBMS_OUTPUT.PUT_LINE('More than one row');
END;
/
```

`RAISE;` inside a handler passes the error to the outer block. `SQLERRM` holds the error message.

<details><summary>Check yourself: which exception does SELECT INTO raise when no row matches?</summary>

`NO_DATA_FOUND`.

</details>

### Common mistakes

- Forgetting to `CLOSE` the cursor.
- Testing `%NOTFOUND` before the `FETCH`, or after using the variables.
- Putting `WHEN OTHERS` first. It would catch everything. Keep it last.

## Learn (beginner)

### The problem with one row

`SELECT name INTO v_name ...` has one box. It cannot hold ten names. What if you want to print all employees?

You need a way to read them one by one. That is a **cursor**.

### A cursor is a finger on a list

Imagine a printed list of results. You put your finger on the first line, read it, move to the next, and stop when there are no more lines. A cursor works like that.

### Two kinds

- **Implicit cursor**: Oracle creates it for you each time you run `INSERT`, `UPDATE` or `DELETE`. You can ask it questions.
- **Explicit cursor**: you create it for a `SELECT` that returns many rows.

### The implicit cursor tells you what happened

After an `UPDATE`, you often want to know how many rows changed:

```sql
BEGIN
  UPDATE employee SET salary = salary + 100;
  DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' rows changed');
END;
/
```

`SQL%ROWCOUNT` is the number of rows touched. `SQL%FOUND` is true if there was at least one. `SQL%NOTFOUND` is true if there was none.

### The explicit cursor: four steps

1. **Declare** it: say which query it runs.
2. **Open** it: the query starts.
3. **Fetch** one row at a time into variables.
4. **Close** it when done.

```mermaid
flowchart LR
  A["1. DECLARE<br/>CURSOR c IS SELECT ..."] --> B["2. OPEN c"] --> C["3. FETCH c INTO vars<br/>repeat"] --> D["4. CLOSE c"]
```

### Worked example: print every employee

```sql
DECLARE
  CURSOR c_emp IS SELECT name, salary FROM employee;
  v_name employee.name%TYPE;
  v_sal  employee.salary%TYPE;
BEGIN
  OPEN c_emp;
  LOOP
    FETCH c_emp INTO v_name, v_sal;
    EXIT WHEN c_emp%NOTFOUND;
    DBMS_OUTPUT.PUT_LINE(v_name || ' : ' || v_sal);
  END LOOP;
  CLOSE c_emp;
END;
/
```

1. The cursor is declared with the query.
2. We declare two variables to receive each row.
3. `OPEN` starts the query.
4. Inside the loop, `FETCH` moves to the next row and fills the variables.
5. When there are no rows left, `c_emp%NOTFOUND` is true, and we leave the loop.
6. `CLOSE` frees the cursor.

<details><summary>Check yourself: why do we test c_emp%NOTFOUND right after the FETCH?</summary>

Because the fetch is what finds out there are no rows left. Testing before it would use old information.

</details>

### Errors happen: exceptions

What if the employee does not exist? Without protection, the program stops with an ugly error. In the `EXCEPTION` part you say what to do instead.

```sql
DECLARE
  v_name employee.name%TYPE;
BEGIN
  SELECT name INTO v_name FROM employee WHERE id = 999;
  DBMS_OUTPUT.PUT_LINE(v_name);
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    DBMS_OUTPUT.PUT_LINE('No such employee');
  WHEN TOO_MANY_ROWS THEN
    DBMS_OUTPUT.PUT_LINE('More than one row');
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE('Error: ' || SQLERRM);
END;
/
```

Common exceptions:

- `NO_DATA_FOUND`: the query returned nothing.
- `TOO_MANY_ROWS`: the query returned several rows for a single variable.
- `ZERO_DIVIDE`: you divided by zero.
- `OTHERS`: anything else. Keep it last.

`SQLERRM` is the text of the error message.

### Passing an error up

Blocks can sit inside blocks. An inner block can handle part of an error and then pass it to the outer block with `RAISE;`.

### Mistakes students make

- Forgetting to close the cursor.
- Using the variables before checking `%NOTFOUND`.
- Putting `WHEN OTHERS` before the specific cases.
- Forgetting that `SELECT INTO` must return exactly one row.

### In one sentence

A cursor reads many rows one at a time (declare, open, fetch, close), and the EXCEPTION part catches errors such as NO_DATA_FOUND.

## Key points

- Implicit cursor: `SQL%ROWCOUNT`, `SQL%FOUND`, `SQL%NOTFOUND` after INSERT, UPDATE, DELETE.
- Explicit cursor steps: declare with `CURSOR c IS SELECT ...`, `OPEN`, `FETCH INTO`, `CLOSE`.
- Exit the fetch loop with `EXIT WHEN c%NOTFOUND`.
- Exceptions go in the `EXCEPTION` part: `NO_DATA_FOUND`, `TOO_MANY_ROWS`, `OTHERS`.
- `RAISE;` re-raises an error to the outer block. `SQLERRM` gives the message.

## Cards

Q: Why use a cursor?
A: To read the rows of a query that returns several rows, one at a time.

Q: The four steps of an explicit cursor?
A: Declare, OPEN, FETCH INTO, CLOSE.

Q: What does `SQL%ROWCOUNT` give?
A: The number of rows touched by the last INSERT, UPDATE or DELETE.

Q: How do you stop a cursor loop?
A: `EXIT WHEN c%NOTFOUND;` right after the FETCH.

Q: Exception when SELECT INTO finds no row?
A: `NO_DATA_FOUND`

Q: Exception when SELECT INTO finds several rows?
A: `TOO_MANY_ROWS`

Q: What does `WHEN OTHERS` do, and where does it go?
A: It handles every other error. It goes last.

Q: What does `RAISE;` do in a handler?
A: Passes the same exception to the outer block.

## Quiz

### Which statement reads the next row of a cursor?
- [ ] OPEN
- [x] FETCH
- [ ] CLOSE
> FETCH moves to the next row and fills the variables.

### SELECT INTO returns no row. Which exception is raised?
- [x] NO_DATA_FOUND
- [ ] TOO_MANY_ROWS
- [ ] ZERO_DIVIDE
> No row means NO_DATA_FOUND. Several rows means TOO_MANY_ROWS.

### Where should WHEN OTHERS go?
- [ ] First
- [x] Last
- [ ] Anywhere
> It matches every error, so placing it first would hide the specific cases.

### What does SQL%ROWCOUNT tell you after an UPDATE?
- [ ] The cursor name
- [x] How many rows were changed
- [ ] Whether the table exists
> It counts the rows touched by the last DML command.

## Practice

1. Write a block with an explicit cursor that prints the name and salary of every employee, and says so if the table is empty.
   <details><summary>Solution</summary>

   ```sql
   DECLARE
     CURSOR c_emp IS SELECT nom, salaire FROM employe;
     v_nom employe.nom%TYPE;
     v_sal employe.salaire%TYPE;
   BEGIN
     OPEN c_emp;
     FETCH c_emp INTO v_nom, v_sal;
     IF c_emp%NOTFOUND THEN
       DBMS_OUTPUT.PUT_LINE('No employee found.');
     ELSE
       WHILE c_emp%FOUND LOOP
         DBMS_OUTPUT.PUT_LINE('Name: ' || v_nom || ' - Salary: ' || v_sal);
         FETCH c_emp INTO v_nom, v_sal;
       END LOOP;
     END IF;
     CLOSE c_emp;
   EXCEPTION
     WHEN OTHERS THEN
       DBMS_OUTPUT.PUT_LINE('Error: ' || SQLERRM);
   END;
   /
   ```

   </details>
2. For the Sales employees, raise salaries under 1500 by 20% and the others by 10%.
   <details><summary>Solution</summary>

   ```sql
   DECLARE
     CURSOR c_emp IS
       SELECT id, salaire FROM employes WHERE departement = 'Ventes';
     v_id      employes.id%TYPE;
     v_salaire employes.salaire%TYPE;
   BEGIN
     OPEN c_emp;
     LOOP
       FETCH c_emp INTO v_id, v_salaire;
       EXIT WHEN c_emp%NOTFOUND;
       IF v_salaire < 1500 THEN
         UPDATE employes SET salaire = v_salaire * 1.20 WHERE id = v_id;
       ELSE
         UPDATE employes SET salaire = v_salaire * 1.10 WHERE id = v_id;
       END IF;
     END LOOP;
     CLOSE c_emp;
     COMMIT;
   END;
   /
   ```

   </details>
