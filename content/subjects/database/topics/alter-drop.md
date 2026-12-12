---
id: alter-drop
title: Changing and deleting tables (ALTER, DROP)
lang: en
minutes: 20
tags: [database, chapter-2, ddl]
prereqs: [create-tables]
sources:
  - title: TP 1, LDD
    url: https://drive.google.com/file/d/1-cRYNc2BxgB1YhYhhBuvHu1d0jc-AROp/view
  - title: TP 2, création des tables et modifications
    url: https://drive.google.com/file/d/1PWf9uHQOTE5SvN-kBdgTzzTPk27Mfz3N/view
---

## Learn

A table rarely stays the same. `ALTER TABLE` changes its structure and `DROP TABLE` removes it. Both are DDL, so they change the structure, not the rows.

```mermaid
flowchart TD
  A[ALTER TABLE] --> B[ADD a column]
  A --> C[MODIFY type, size or null]
  A --> D[RENAME COLUMN or table]
  A --> E[DROP COLUMN]
  A --> F[ADD or DROP CONSTRAINT]
```

### Columns

```sql
ALTER TABLE Student ADD (birth_date DATE);
ALTER TABLE Student ADD (sex CHAR(1) DEFAULT 'F' NOT NULL);
ALTER TABLE Client  MODIFY (email VARCHAR2(100) NOT NULL);
ALTER TABLE Employee RENAME COLUMN comm TO commission;
ALTER TABLE Client  DROP COLUMN phone;
```

### Table name

```sql
ALTER TABLE client_temp RENAME TO client;
```

### Synonyms

A **synonym** is a second name for a table. It does not copy anything.

```sql
CREATE SYNONYM P1 FOR EMPLOYE;
SELECT * FROM P1;      -- reads EMPLOYE
DROP SYNONYM P1;
```

### Constraints

```sql
ALTER TABLE Employee ADD CONSTRAINT pk_employee PRIMARY KEY (id_emp);
ALTER TABLE Orders ADD CONSTRAINT fk_orders_client
  FOREIGN KEY (id_client) REFERENCES Client(id_client);
ALTER TABLE Employee ADD CONSTRAINT chk_salary CHECK (salary >= 0);

ALTER TABLE Orders DROP CONSTRAINT fk_orders_client;
ALTER TABLE Shop DROP PRIMARY KEY CASCADE;
```

### DROP TABLE and CASCADE

```sql
DROP TABLE client_tunis;
DROP TABLE client_tunis CASCADE CONSTRAINTS;
```

If another table has a foreign key to this one, a plain `DROP TABLE` fails. `CASCADE CONSTRAINTS` removes those foreign keys first, then drops the table. The other tables stay, only the link disappears.

<details><summary>Check yourself: rename the column nom_emp to full_name in Employee</summary>

`ALTER TABLE Employee RENAME COLUMN nom_emp TO full_name;`

</details>

### Common mistakes

- Dropping a table that other tables reference without `CASCADE CONSTRAINTS`. The command is refused.
- Confusing `DROP TABLE` (the table and its rows disappear) with `DELETE` (only rows).
- Forgetting the constraint name. You can only `DROP CONSTRAINT` by name, so name them when you create them.

## Learn (beginner)

### Why change a table?

You built a Student table. Later the school wants birth dates too. You do not rebuild the table and lose the data. You change it with `ALTER TABLE`.

`ALTER` means "change". It is like adding a new column to a paper register, instead of buying a new register.

### Adding a column

```sql
ALTER TABLE Student ADD (birth_date DATE);
```

Read: "in the table Student, add a column birth_date of type DATE". Existing students get an empty value in the new column.

You can give a default. Every existing row then gets it.

```sql
ALTER TABLE Student ADD (sex CHAR(1) DEFAULT 'F' NOT NULL);
```

### Changing a column

`MODIFY` changes the type, the size or the rule of an existing column.

```sql
ALTER TABLE Client MODIFY (email VARCHAR2(100) NOT NULL);
```

This makes `email` longer, up to 100 characters, and required.

### Renaming

Rename a column:

```sql
ALTER TABLE Employee RENAME COLUMN comm TO commission;
```

Rename a table:

```sql
ALTER TABLE client_temp RENAME TO client;
```

### Removing a column

```sql
ALTER TABLE Client DROP COLUMN phone;
```

The column and everything stored in it are gone.

### Adding and removing rules

Think of constraints as labelled stickers on a table. Adding one is `ADD CONSTRAINT`, with its label. Removing one is `DROP CONSTRAINT`, using the label.

```sql
ALTER TABLE Orders ADD CONSTRAINT fk_orders_client
  FOREIGN KEY (id_client) REFERENCES Client(id_client);

ALTER TABLE Orders DROP CONSTRAINT fk_orders_client;
```

That is why you should always name your constraints.

### Deleting a whole table

```sql
DROP TABLE client_tunis;
```

Everything is gone: structure and rows.

### The CASCADE option

Imagine Orders points to Client. You try to drop Client. The database refuses: "Orders still needs it".

```sql
DROP TABLE Client CASCADE CONSTRAINTS;
```

Now the database first removes the links that point to Client, then drops it. Orders still exists, but its foreign key to Client is gone.

The same idea applies to a primary key: `ALTER TABLE Shop DROP PRIMARY KEY CASCADE;` also removes the foreign keys that depend on it.

<details><summary>Check yourself: what happens if you DROP a table that is referenced by a foreign key and you do not use CASCADE CONSTRAINTS?</summary>

The database refuses the command, because another table still depends on it.

</details>

### Mistakes students make

- Mixing `DROP TABLE` (the whole table) with `DELETE` (only the rows).
- Dropping a referenced table without `CASCADE CONSTRAINTS`.
- Not naming constraints, then not being able to drop them.

### In one sentence

ALTER TABLE adds, changes, renames or removes columns and constraints, and DROP TABLE removes a table, with CASCADE CONSTRAINTS to remove the links to it.

## Key points

- `ALTER TABLE t ADD (col type)`, `MODIFY (col type)`, `DROP COLUMN col`.
- `RENAME COLUMN a TO b`, and `ALTER TABLE a RENAME TO b`.
- `ADD CONSTRAINT name ...` and `DROP CONSTRAINT name`.
- `DROP PRIMARY KEY CASCADE` also removes the foreign keys that depend on it.
- `DROP TABLE t CASCADE CONSTRAINTS` removes the foreign keys pointing at t, then the table.

## Cards

Q: What does `CREATE SYNONYM P1 FOR EMPLOYE;` do?
A: It gives the table EMPLOYE a second name, P1. No data is copied.


Q: Add a column to a table?
A: `ALTER TABLE t ADD (col type);`

Q: Make a column longer or required?
A: `ALTER TABLE t MODIFY (col type [NOT NULL]);`

Q: Rename a column in Oracle?
A: `ALTER TABLE t RENAME COLUMN old TO new;`

Q: Remove a column?
A: `ALTER TABLE t DROP COLUMN col;`

Q: Remove a named constraint?
A: `ALTER TABLE t DROP CONSTRAINT name;`

Q: Role of CASCADE CONSTRAINTS in DROP TABLE?
A: It removes the foreign keys of other tables that point to this table, so the drop succeeds.

Q: What happens if you drop a referenced table without handling dependencies?
A: The command is refused, because other tables still depend on it.

Q: DROP TABLE versus DELETE?
A: DROP TABLE removes the structure and the rows. DELETE removes only rows.

## Quiz

### Which command adds a column?
- [x] `ALTER TABLE t ADD (col type)`
- [ ] `UPDATE t ADD col`
- [ ] `INSERT INTO t col`
> Adding a column changes the structure, so it uses ALTER TABLE.

### How do you rename the column comm to commission?
- [ ] `RENAME comm TO commission`
- [x] `ALTER TABLE employees RENAME COLUMN comm TO commission`
- [ ] `UPDATE employees SET comm = commission`
> Oracle uses ALTER TABLE ... RENAME COLUMN ... TO ...

### Why would you use CASCADE CONSTRAINTS?
- [ ] To delete all rows
- [x] To drop a table that other tables reference
- [ ] To rename a table
> It removes the dependent foreign keys so the table can be dropped.

### To drop a constraint, you need:
- [ ] Its column
- [x] Its name
- [ ] Nothing
> `DROP CONSTRAINT name` needs the constraint's name.

## Practice

1. The table `Books(id_book NUMBER, title VARCHAR2(200), author VARCHAR2(100))` must get a publication date and a language column with default 'FR'. Write the command.
   <details><summary>Solution</summary>

   ```sql
   ALTER TABLE Books
   ADD (publication_date DATE, language VARCHAR2(5) DEFAULT 'FR');
   ```

   </details>
2. Create the foreign key `fk_orders_clients` from `Orders(id_client)` to `Clients(id_client)`, then show how to remove it.
   <details><summary>Solution</summary>

   ```sql
   ALTER TABLE Orders ADD CONSTRAINT fk_orders_clients
     FOREIGN KEY (id_client) REFERENCES Clients(id_client);

   ALTER TABLE Orders DROP CONSTRAINT fk_orders_clients;
   ```

   </details>
