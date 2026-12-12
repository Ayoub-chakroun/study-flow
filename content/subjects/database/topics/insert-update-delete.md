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

Three commands change the rows of a table: `INSERT` adds, `UPDATE` changes, `DELETE` removes. They are DML, so the structure stays the same.

### INSERT

```sql
INSERT INTO Client (id_client, name, city, phone, balance)
VALUES (1, 'Salim', 'Tunis', '20112233', 350.5);
```

Text goes between single quotes. List the columns you fill, in the same order as the values. Columns you leave out become `NULL` (or their default).

```sql
INSERT INTO Client (id_client, name, balance) VALUES (3, 'Mohamed', 120);
```

Without a column list, you must give a value for every column in the table's order. It works, but it breaks if the table changes. Always list the columns.

You can also copy rows from a query:

```sql
INSERT INTO ClientArchive (id_client, name, city, phone, balance)
SELECT id_client, name, city, phone, balance
FROM Client
WHERE city = 'Tunis';
```

### UPDATE

```sql
UPDATE Employee
SET salary = salary * 1.10
WHERE dept_id = 2;
```

`SET` gives the new values. `WHERE` chooses the rows. A value can be a constant, an expression, a subquery or `NULL`.

```sql
UPDATE Client SET balance = (SELECT MAX(balance) FROM Client) WHERE id_client = 2;
UPDATE Client SET phone = '+216' || phone;
UPDATE Client SET phone = NULL WHERE id_client = 2;
```

An `UPDATE` changes only one table. To change two tables, write two commands. It must also respect the constraints: a value that breaks a `CHECK` is refused.

### DELETE

```sql
DELETE FROM Employee WHERE salary < 500;
```

### The WHERE trap

```mermaid
flowchart LR
  A["UPDATE or DELETE<br/>without WHERE"] --> B["Every row is changed or deleted"]
  C["With WHERE"] --> D["Only the matching rows"]
```

<p class="caption">Forgetting WHERE is the classic mistake. UPDATE Client SET city = 'Tunis' changes the whole table.</p>

<details><summary>Check yourself: delete the employees whose salary is below the average of department Production</summary>

```sql
DELETE FROM Employee
WHERE salary < (SELECT AVG(salary) FROM Employee WHERE department = 'Production');
```

</details>

### Common mistakes

- Forgetting `WHERE`, so the command touches every row.
- Using double quotes around text. SQL text uses single quotes.
- Trying to update two tables in one `UPDATE`.

## Learn (beginner)

### A table is a notebook

Imagine the Client table as a notebook with one line per client. Three things can happen to the lines: you add a line, you correct a line, or you cross a line out.

| Action | Command | Notebook comparison |
| --- | --- | --- |
| Add a line | `INSERT` | Write a new client at the bottom |
| Correct a line | `UPDATE` | Erase and rewrite part of a line |
| Remove a line | `DELETE` | Cross the whole line out |

### INSERT: add a row

```sql
INSERT INTO Client (id_client, name, city, phone, balance)
VALUES (1, 'Salim', 'Tunis', '20112233', 350.5);
```

Read it in two halves. The first list says which boxes to fill. The second list gives the values, in the same order. Text needs single quotes, numbers do not.

What if a client has no phone? Just leave that column out of both lists. The database writes `NULL`, which means "no value".

```sql
INSERT INTO Client (id_client, name, balance) VALUES (3, 'Mohamed', 120);
```

You may skip the column list if you give all the values in the table's order. Do not. If someone adds a column later, your command breaks.

### INSERT ... SELECT: copy rows

Sometimes the rows already exist in another table. You can copy them.

```sql
INSERT INTO ClientArchive (id_client, name, city, phone, balance)
SELECT id_client, name, city, phone, balance
FROM Client
WHERE city = 'Tunis';
```

Only the clients from Tunis are copied.

### UPDATE: correct rows

```sql
UPDATE Client
SET balance = balance + 50
WHERE name = 'Karim';
```

Read it: "in Client, set balance to balance plus 50, for the row where the name is Karim". The `WHERE` picks the rows to change.

You can change several columns, separated by commas. The new value can be:

- a constant: `SET city = 'Sousse'`
- a calculation: `SET balance = balance + 100`
- text glued together with `||`: `SET phone = '+216' || phone`
- the result of a query: `SET balance = (SELECT balance FROM Client WHERE name = 'Karim')`
- `NULL`, to empty the value.

One `UPDATE` can only change one table. For two tables, write two commands.

### DELETE: remove rows

```sql
DELETE FROM Client WHERE name = 'Sana';
```

This removes the row of Sana. It does not remove the table.

### The danger of forgetting WHERE

Without `WHERE`, the command applies to every row.

```sql
UPDATE Client SET city = 'Tunis';
```

Now every client lives in Tunis. And `DELETE FROM Client;` empties the table. Always check that your `WHERE` is there.

<details><summary>Check yourself: add 100 to the salary of every employee of department Production</summary>

```sql
UPDATE Employee
SET salary = salary + 100
WHERE department = 'Production';
```

</details>

### Mistakes students make

- Leaving out `WHERE`.
- Double quotes instead of single quotes around text.
- Updating two tables in one command.
- Inserting a value that breaks a constraint, such as a duplicate primary key.

### In one sentence

INSERT adds rows, UPDATE changes the rows chosen by WHERE, and DELETE removes them, so always check your WHERE.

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
A: `DELETE FROM employee WHERE salary < 500;`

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
