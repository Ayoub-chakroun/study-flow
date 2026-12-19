---
id: plsql-cursors-exceptions
title: PL/SQL cursors and exceptions
lang: en
minutes: 30
tags: [database, chapter-5, plsql]
prereqs: [plsql-basics]
---

## Learn

`SELECT ... INTO` works only for one row. A **cursor** reads many rows, one at a time. An **exception** is how PL/SQL handles an error without crashing. The examples use the `EMP` table of TP 3.

### The implicit cursor

Oracle opens one by itself for every `INSERT`, `UPDATE`, `DELETE` and `SELECT ... INTO`. It is called `SQL`, and its attributes describe the last of these commands:

| Attribute | Meaning |
| --- | --- |
| `SQL%ROWCOUNT` | number of rows touched |
| `SQL%FOUND` | true if at least one row was touched |
| `SQL%NOTFOUND` | true if no row was touched |

```sql
BEGIN
  UPDATE EMP SET SAL = SAL + 100 WHERE DEPTNO = 30;
  DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' rows changed');      -- 6 rows changed

  UPDATE EMP SET SAL = SAL + 100 WHERE DEPTNO = 40;
  IF SQL%NOTFOUND THEN
    DBMS_OUTPUT.PUT_LINE('Nobody in department 40');
  END IF;
END;
/
```

An `UPDATE` or `DELETE` that touches no row is **not** an error: it just sets `SQL%NOTFOUND`. Only `SELECT ... INTO` raises an error when nothing is found. Read the attribute right after the command, because the next command replaces it.

### The explicit cursor: four steps

<figure class="fig">
<svg viewBox="0 0 340 320" role="img" aria-label="The four steps of an explicit cursor">
<rect class="f-box" x="10" y="2" width="296" height="62" rx="10"/>
<circle class="f-y" cx="34.0" cy="33.0" r="13"/>
<text class="f-b f-yt" x="34" y="38.6">1</text>
<text class="f-c f-b f-l" x="58" y="28.2">DECLARE</text>
<text class="f-c f-s f-l" x="58" y="49.9">CURSOR c IS SELECT ...</text>
<path class="f-line" d="M158,65 L158.0,77.0"/>
<polygon class="f-head" points="158.0,85.0 152.0,74.0 164.0,74.0"/>
<rect class="f-box" x="10" y="86" width="296" height="62" rx="10"/>
<circle class="f-y" cx="34.0" cy="117.0" r="13"/>
<text class="f-b f-yt" x="34" y="122.6">2</text>
<text class="f-c f-b f-l" x="58" y="112.2">OPEN c</text>
<text class="f-s f-l" x="58" y="133.9">runs the query</text>
<path class="f-line" d="M158,149 L158.0,161.0"/>
<polygon class="f-head" points="158.0,169.0 152.0,158.0 164.0,158.0"/>
<rect class="f-box" x="10" y="170" width="296" height="62" rx="10"/>
<circle class="f-y" cx="34.0" cy="201.0" r="13"/>
<text class="f-b f-yt" x="34" y="206.6">3</text>
<text class="f-c f-b f-l" x="58" y="196.2">FETCH c INTO ...</text>
<text class="f-s f-l" x="58" y="217.9">reads one row</text>
<path class="f-line" d="M158,233 L158.0,245.0"/>
<polygon class="f-head" points="158.0,253.0 152.0,242.0 164.0,242.0"/>
<rect class="f-box" x="10" y="254" width="296" height="62" rx="10"/>
<circle class="f-y" cx="34.0" cy="285.0" r="13"/>
<text class="f-b f-yt" x="34" y="290.6">4</text>
<text class="f-c f-b f-l" x="58" y="280.2">CLOSE c</text>
<text class="f-s f-l" x="58" y="301.9">frees the cursor</text>
<path class="f-line" d="M306,218 L326,218 L326,184 L315.0,184.0"/>
<polygon class="f-head" points="307.0,184.0 318.0,178.0 318.0,190.0"/>
<text class="f-xs f-e" x="330" y="168.6">next row</text>
</svg>
</figure>

<p class="caption">Like walking through a list with your finger: each FETCH moves to the next row.</p>

```sql
DECLARE
  CURSOR c_emp IS SELECT ENAME, SAL FROM EMP WHERE DEPTNO = 10;
  v_name EMP.ENAME%TYPE;
  v_sal  EMP.SAL%TYPE;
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

This prints CLARK, KING and MILLER with their salaries.

1. **Declare:** `CURSOR c_emp IS SELECT ...` names the query. Nothing runs yet.
2. **Open:** `OPEN c_emp` runs the query and puts the finger before the first row.
3. **Fetch:** `FETCH c_emp INTO ...` moves to the next row and fills the variables, in the order of the `SELECT` columns.
4. **Close:** `CLOSE c_emp` frees the cursor.

The attributes of an explicit cursor carry its name:

| Attribute | Meaning |
| --- | --- |
| `c_emp%FOUND` | the last `FETCH` returned a row |
| `c_emp%NOTFOUND` | the last `FETCH` found no more rows |
| `c_emp%ROWCOUNT` | number of rows fetched so far |
| `c_emp%ISOPEN` | the cursor is open |

**Test `%NOTFOUND` right after `FETCH`.** When no row is left, `FETCH` does not change the variables, so they still hold the last row. Printing before the test would print MILLER twice.

You can also loop with `WHILE c_emp%FOUND`. Do one `FETCH` before the loop, and another at the end of each turn.

You may also meet a shorter form, the **cursor `FOR` loop**. It opens, fetches and closes by itself, and creates the record `r`:

```sql
FOR r IN c_emp LOOP
  DBMS_OUTPUT.PUT_LINE(r.ENAME || ' : ' || r.SAL);
END LOOP;
```

If an exam asks for the four steps, write them in full.

### Worked example: raise the salaries of department 30

**Task.** For each employee of department 30, raise salaries under 1500 by 20% and the others by 10%. Then print how many employees were raised.

**Step 1: many rows, so a cursor.** It needs the number to identify the row to update, and the salary to choose the raise.

**Step 2: the loop.** `FETCH`, `EXIT WHEN`, then `IF` and `UPDATE ... WHERE EMPNO = v_empno`.

**Step 3: the count.** `c_emp%ROWCOUNT` before `CLOSE` gives the number of rows fetched.

```sql
DECLARE
  CURSOR c_emp IS SELECT EMPNO, SAL FROM EMP WHERE DEPTNO = 30;
  v_empno EMP.EMPNO%TYPE;
  v_sal   EMP.SAL%TYPE;
  v_nb    NUMBER;
BEGIN
  OPEN c_emp;
  LOOP
    FETCH c_emp INTO v_empno, v_sal;
    EXIT WHEN c_emp%NOTFOUND;
    IF v_sal < 1500 THEN
      UPDATE EMP SET SAL = v_sal * 1.20 WHERE EMPNO = v_empno;
    ELSE
      UPDATE EMP SET SAL = v_sal * 1.10 WHERE EMPNO = v_empno;
    END IF;
  END LOOP;
  v_nb := c_emp%ROWCOUNT;
  CLOSE c_emp;
  DBMS_OUTPUT.PUT_LINE(v_nb || ' employees raised');
END;
/
```

**Step 4: check against the data.** It prints `6 employees raised`. WARD and MARTIN go from 1250 to 1500, and JAMES from 950 to 1140. TURNER earns exactly 1500, which is not under 1500, so TURNER gets 10%: 1650. ALLEN gets 1760 and BLAKE 3135.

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

When an error happens in `BEGIN`, PL/SQL stops there, skips the rest of `BEGIN`, and jumps to the first matching `WHEN`. After the handler, the block ends normally.

| Exception | Raised when |
| --- | --- |
| `NO_DATA_FOUND` | `SELECT INTO` returns no row |
| `TOO_MANY_ROWS` | `SELECT INTO` returns more than one row |
| `ZERO_DIVIDE` | a division by zero |
| `DUP_VAL_ON_INDEX` | an `INSERT` repeats a primary key or unique value |
| `OTHERS` | any other error; keep it last |

```sql
DECLARE
  v_sal EMP.SAL%TYPE;
BEGIN
  SELECT SAL INTO v_sal FROM EMP WHERE DEPTNO = 10;
  DBMS_OUTPUT.PUT_LINE('never printed');
EXCEPTION
  WHEN NO_DATA_FOUND THEN DBMS_OUTPUT.PUT_LINE('No such employee');
  WHEN TOO_MANY_ROWS THEN DBMS_OUTPUT.PUT_LINE('More than one row');
  WHEN OTHERS        THEN DBMS_OUTPUT.PUT_LINE('Error: ' || SQLERRM);
END;
/
```

Department 10 has 3 employees, so this prints `More than one row`. `SQLERRM` holds the text of the error, which helps in `WHEN OTHERS`.

### Your own exception

You can name an error of your own, and raise it when a business rule is broken:

```sql
DECLARE
  e_negative EXCEPTION;
  v_sal EMP.SAL%TYPE := -10;
BEGIN
  IF v_sal < 0 THEN
    RAISE e_negative;
  END IF;
EXCEPTION
  WHEN e_negative THEN DBMS_OUTPUT.PUT_LINE('A salary cannot be negative');
END;
/
```

### Blocks inside blocks, and RAISE

A block can sit inside the `BEGIN` of another block. If the inner block handles its error, the outer block goes on as if nothing happened. If it does not, the error goes up to the outer block's `EXCEPTION`.

Inside a handler, `RAISE;` alone passes the same error up to the outer block, after doing something locally (printing, for example).

<details><summary>Check yourself: a FETCH loop raises an error before CLOSE, and the handler is in the same block. Is the cursor still open?</summary>

Yes. The jump to `EXCEPTION` skips `CLOSE`. Close it in the handler: `IF c_emp%ISOPEN THEN CLOSE c_emp; END IF;`.

</details>

### Common mistakes

- Forgetting `CLOSE`, or forgetting `OPEN` before the first `FETCH`.
- Testing `%NOTFOUND` before the `FETCH`, or using the variables before the test.
- Reading `SQL%ROWCOUNT` after another command has replaced it.
- Expecting an error from an `UPDATE` that matches no row. Test `SQL%NOTFOUND`.
- Putting `WHEN OTHERS` first. It catches everything, so keep it last.
- Thinking the code after the failing line still runs. It does not.
- Writing the "next `FETCH`" twice at the end of a `WHILE` loop, as the posted correction of chapter 5 Exercise 3 does. Each turn then reads two rows and treats one: every second employee is skipped.
- Waiting for `NO_DATA_FOUND` when a cursor is empty. `FETCH` raises nothing; it sets `%NOTFOUND`. `NO_DATA_FOUND` comes from `SELECT ... INTO`.

### In one sentence

The implicit cursor `SQL` reports on the last command, and an explicit cursor reads many rows with declare, `OPEN`, `FETCH` and `CLOSE`. The `EXCEPTION` part catches errors such as `NO_DATA_FOUND` instead of crashing.

## Learn (beginner)

This version starts from zero. In the last lesson, `SELECT ... INTO` put one row into a box. But department 10 has three employees, and one box cannot hold three names.

This lesson gives you two tools. A **cursor** reads many rows, one by one. An **exception** catches an error, so your program says something useful instead of crashing. The examples use the `EMP` table of TP 3.

### What you will be able to do

- Know how many rows an `UPDATE` or `DELETE` changed.
- Read every row of a query, one at a time, with the four cursor steps.
- Stop the reading at the right moment.
- Catch the errors `NO_DATA_FOUND`, `TOO_MANY_ROWS` and the others.
- Solve a "for each employee, if ..., then update" exercise.

### Step 1: the implicit cursor answers "how many?"

Each time you run `UPDATE`, `DELETE` or `INSERT` in a block, Oracle keeps a small report called `SQL`. You can read it right after:

```sql
BEGIN
  UPDATE EMP SET SAL = SAL + 100 WHERE DEPTNO = 30;
  DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' rows changed');
END;
/
```

It prints `6 rows changed`, because department 30 has 6 employees.

| You write | It means |
| --- | --- |
| `SQL%ROWCOUNT` | how many rows were touched |
| `SQL%FOUND` | at least one row was touched |
| `SQL%NOTFOUND` | no row was touched |

An `UPDATE` that touches nobody (`WHERE DEPTNO = 40`) is not an error. It just makes `SQL%NOTFOUND` true.

<details><summary>Try it: after DELETE FROM EMP WHERE JOB = 'PRESIDENT';, what is SQL%ROWCOUNT?</summary>

1. Only KING is PRESIDENT.

</details>

### Step 2: a cursor is a finger on a list

Picture the answer of a query printed on paper:

| ENAME | SAL |
| --- | --- |
| CLARK | 2450 |
| KING | 5000 |
| MILLER | 1300 |

You put your finger above the first line. You move down one line, read it, move down again, read it... When there is no line under your finger, you stop. An explicit cursor works exactly like that.

### Step 3: the four steps

```sql
DECLARE
  CURSOR c_emp IS SELECT ENAME, SAL FROM EMP WHERE DEPTNO = 10;   -- 1. declare
  v_name EMP.ENAME%TYPE;
  v_sal  EMP.SAL%TYPE;
BEGIN
  OPEN c_emp;                                  -- 2. open
  LOOP
    FETCH c_emp INTO v_name, v_sal;            -- 3. fetch one row
    EXIT WHEN c_emp%NOTFOUND;                  --    no row left? leave
    DBMS_OUTPUT.PUT_LINE(v_name || ' : ' || v_sal);
  END LOOP;
  CLOSE c_emp;                                 -- 4. close
END;
/
```

1. **Declare** in `DECLARE`: give the cursor a name and a query. Nothing runs yet.
2. **Open** in `BEGIN`: the query runs, and the finger goes above the first row.
3. **Fetch**: the finger moves down one row, and the values go into the boxes, in the order of the `SELECT`.
4. **Close**: you are done, the list is put away.

It prints `CLARK : 2450`, `KING : 5000`, `MILLER : 1300`.

<details><summary>Try it: the cursor selects ENAME, SAL. Can you write FETCH c_emp INTO v_sal, v_name;?</summary>

No. The boxes must follow the order of the `SELECT`: first the name, then the salary. Swapped, `v_sal` would receive a name and the block would fail.

</details>

### Step 4: when to stop

The 4th `FETCH` finds no row. Then two things happen:

- `c_emp%NOTFOUND` becomes true.
- The boxes are **not** changed: they still hold MILLER.

That is why `EXIT WHEN c_emp%NOTFOUND;` comes **right after** the `FETCH`, before the boxes are used. If you print first and test after, MILLER is printed twice.

<details><summary>Try it: how many times does the FETCH run for department 10?</summary>

4 times: 3 rows found, then one more that finds nothing and makes `%NOTFOUND` true.

</details>

### Step 5: errors happen

What does this block do?

```sql
DECLARE
  v_sal EMP.SAL%TYPE;
BEGIN
  SELECT SAL INTO v_sal FROM EMP WHERE ENAME = 'NOBODY';
  DBMS_OUTPUT.PUT_LINE(v_sal);
END;
/
```

Nobody is called NOBODY, so `SELECT ... INTO` finds 0 rows. Oracle stops the block with the error `NO_DATA_FOUND`. The `PUT_LINE` never runs.

To say something useful instead, add an `EXCEPTION` part before `END;`:

```sql
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    DBMS_OUTPUT.PUT_LINE('No such employee');
```

When the error happens, Oracle jumps straight to the matching `WHEN`, runs it, and the block ends calmly.

<details><summary>Try it: after the jump to EXCEPTION, does the PUT_LINE(v_sal) still run?</summary>

No. Everything after the failing line in `BEGIN` is skipped.

</details>

### Step 6: the errors to know

| Error | When |
| --- | --- |
| `NO_DATA_FOUND` | `SELECT ... INTO` found 0 rows |
| `TOO_MANY_ROWS` | `SELECT ... INTO` found 2 rows or more |
| `ZERO_DIVIDE` | you divided by 0 |
| `DUP_VAL_ON_INDEX` | you inserted a key that already exists |
| `OTHERS` | any other error |

Put `WHEN OTHERS` **last**. It catches everything, so a `WHEN` written after it would never be reached. In `WHEN OTHERS`, `SQLERRM` gives the text of the error.

<details><summary>Try it: SELECT SAL INTO v_sal FROM EMP WHERE DEPTNO = 10; which error?</summary>

`TOO_MANY_ROWS`. Department 10 has 3 employees, and one box holds one value.

</details>

### Exam recipe: "for each ..., if ..., then ..."

1. "For each employee of ..." means many rows: an explicit cursor.
2. In `DECLARE`: `CURSOR c IS SELECT` the columns you need, with the `WHERE` of the task. Then one box per column, with `%TYPE`.
3. Need to update each row? Select its key (`EMPNO`) too, to use in `UPDATE ... WHERE EMPNO = v_empno`.
4. In `BEGIN`: `OPEN`, then `LOOP`, `FETCH ... INTO`, `EXIT WHEN c%NOTFOUND;`.
5. Inside the loop: the `IF` of the task, and the `UPDATE` or `PUT_LINE`.
6. `END LOOP;`, then `CLOSE`.
7. A `SELECT ... INTO` anywhere? Add `EXCEPTION` with `NO_DATA_FOUND` and `TOO_MANY_ROWS`.
8. With `WHILE`: one `FETCH` before the loop, and exactly one at the end of each turn. Count them.

### Exam-style exercise, solved slowly

**Question.** For each employee of department 30, raise the salary by 20% if it is under 1500, otherwise by 10%. At the end, print how many employees were raised.

**1. Many rows?** Yes, 6 employees. So a cursor.

**2. What does the cursor select?** The key, to update the right row: `EMPNO`. The salary, to choose the raise: `SAL`.

**3. The boxes.** `v_empno EMP.EMPNO%TYPE`, `v_sal EMP.SAL%TYPE`, and `v_nb NUMBER := 0` to count.

**4. The loop.** Fetch, stop if nothing, choose the raise, update, add 1 to the count.

```sql
DECLARE
  CURSOR c_emp IS SELECT EMPNO, SAL FROM EMP WHERE DEPTNO = 30;
  v_empno EMP.EMPNO%TYPE;
  v_sal   EMP.SAL%TYPE;
  v_nb    NUMBER := 0;
BEGIN
  OPEN c_emp;
  LOOP
    FETCH c_emp INTO v_empno, v_sal;
    EXIT WHEN c_emp%NOTFOUND;
    IF v_sal < 1500 THEN
      UPDATE EMP SET SAL = v_sal * 1.20 WHERE EMPNO = v_empno;
    ELSE
      UPDATE EMP SET SAL = v_sal * 1.10 WHERE EMPNO = v_empno;
    END IF;
    v_nb := v_nb + 1;
  END LOOP;
  CLOSE c_emp;
  DBMS_OUTPUT.PUT_LINE(v_nb || ' employees raised');
END;
/
```

**5. Check by hand.**

| Employee | Before | Rule | After |
| --- | --- | --- | --- |
| ALLEN | 1600 | not under 1500, +10% | 1760 |
| WARD | 1250 | under 1500, +20% | 1500 |
| MARTIN | 1250 | under 1500, +20% | 1500 |
| BLAKE | 2850 | +10% | 3135 |
| TURNER | 1500 | exactly 1500 is not under 1500, +10% | 1650 |
| JAMES | 950 | +20% | 1140 |

It prints `6 employees raised`.

### Remember this

- `SQL%ROWCOUNT` right after an `UPDATE`, `DELETE` or `INSERT`: how many rows.
- Explicit cursor: declare, `OPEN`, `FETCH ... INTO` in a loop, `CLOSE`.
- `EXIT WHEN c%NOTFOUND;` comes right after the `FETCH`.
- The boxes in `INTO` follow the order of the `SELECT`.
- An error jumps to `EXCEPTION` and skips the rest of `BEGIN`.
- `NO_DATA_FOUND`: 0 rows. `TOO_MANY_ROWS`: several rows. `WHEN OTHERS` last.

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

Q: A WHILE loop over a cursor has two FETCH lines at the end of each turn. What happens?
A: Each turn reads two rows but treats only the first: every second row is skipped.

Q: Does a FETCH on an empty cursor raise NO_DATA_FOUND?
A: No. It raises nothing and sets `%NOTFOUND` to true. Test the attribute after the `FETCH`.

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
     CURSOR c_emp IS SELECT ENAME, SAL FROM EMP;
     v_name EMP.ENAME%TYPE;
     v_sal  EMP.SAL%TYPE;
   BEGIN
     OPEN c_emp;
     FETCH c_emp INTO v_name, v_sal;
     IF c_emp%NOTFOUND THEN
       DBMS_OUTPUT.PUT_LINE('No employee found.');
     ELSE
       WHILE c_emp%FOUND LOOP
         DBMS_OUTPUT.PUT_LINE('Name: ' || v_name || ' - Salary: ' || v_sal);
         FETCH c_emp INTO v_name, v_sal;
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
2. For the employees of SALES (department 30), raise salaries under 1500 by 20% and the others by 10%.
   <details><summary>Solution</summary>

   ```sql
   DECLARE
     CURSOR c_emp IS
       SELECT EMPNO, SAL FROM EMP WHERE DEPTNO = 30;
     v_empno EMP.EMPNO%TYPE;
     v_sal   EMP.SAL%TYPE;
   BEGIN
     OPEN c_emp;
     LOOP
       FETCH c_emp INTO v_empno, v_sal;
       EXIT WHEN c_emp%NOTFOUND;
       IF v_sal < 1500 THEN
         UPDATE EMP SET SAL = v_sal * 1.20 WHERE EMPNO = v_empno;
       ELSE
         UPDATE EMP SET SAL = v_sal * 1.10 WHERE EMPNO = v_empno;
       END IF;
     END LOOP;
     CLOSE c_emp;
     COMMIT;
   END;
   /
   ```

   </details>
3. Write a block that puts a job in `v_job`, reads the name of the employee with that job into `v_name`, and prints it. Handle the cases with no employee and with several. What does it print for `'PRESIDENT'`, `'ANALYST'` and `'COOK'`?
   <details><summary>Solution</summary>

   ```sql
   DECLARE
     v_job  EMP.JOB%TYPE := 'ANALYST';
     v_name EMP.ENAME%TYPE;
   BEGIN
     SELECT ENAME INTO v_name FROM EMP WHERE JOB = v_job;
     DBMS_OUTPUT.PUT_LINE(v_name);
   EXCEPTION
     WHEN NO_DATA_FOUND THEN DBMS_OUTPUT.PUT_LINE('No employee with this job');
     WHEN TOO_MANY_ROWS THEN DBMS_OUTPUT.PUT_LINE('Several employees with this job');
   END;
   /
   ```

   `'PRESIDENT'`: one row, so it prints `KING`. `'ANALYST'`: SCOTT and FORD, so `TOO_MANY_ROWS` and `Several employees with this job`. `'COOK'`: no row, so `NO_DATA_FOUND` and `No employee with this job`. To print all the analysts, use a cursor instead.

   </details>
