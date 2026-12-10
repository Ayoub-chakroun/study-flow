---
id: data-control
title: Controlling access with GRANT and REVOKE
lang: en
minutes: 15
tags: [database, chapter-4, dcl]
prereqs: [databases-basics]
---

## Learn

DCL (Data Control Language) decides who can do what. It never changes data. It changes permissions.

Why bother? To protect sensitive data, limit user mistakes, respect rights, and give each role in a company only what it needs.

### GRANT

```sql
GRANT privileges
ON object
TO user;
```

Privileges are `ALL` or a list of `SELECT`, `INSERT`, `UPDATE`, `DELETE`.

```sql
GRANT SELECT ON Employee TO user1;
GRANT INSERT, UPDATE ON Employee TO user2;
GRANT ALL PRIVILEGES ON Employee TO admin;
GRANT SELECT (name, salary) ON Employee TO user3;
GRANT UPDATE (note) ON Registration TO profA;
```

Naming columns limits the right to those columns.

### REVOKE

```sql
REVOKE UPDATE ON Employee FROM user2;
REVOKE ALL PRIVILEGES ON Employee FROM user1;
REVOKE UPDATE (note) ON Registration FROM profA;
```

### WITH GRANT OPTION

`GRANT ... WITH GRANT OPTION` lets the user pass the same privilege on to others. It suits an administrator.

```sql
GRANT ALL PRIVILEGES ON Student TO admin WITH GRANT OPTION;
```

```mermaid
flowchart LR
  A[admin] -- "GRANT ... WITH GRANT OPTION" --> B[profA]
  B -- "can pass on" --> C[etuB]
```

<p class="caption">Without WITH GRANT OPTION the chain stops at the first user.</p>

<details><summary>Check yourself: let profA read the table Student, and update only the column note in Registration</summary>

```sql
GRANT SELECT ON Student TO profA;
GRANT UPDATE (note) ON Registration TO profA;
```

</details>

### Common mistakes

- Using `TO` in a REVOKE. REVOKE uses `FROM`.
- Granting `ALL PRIVILEGES` when one right is enough. Give the minimum.

## Learn (beginner)

### Keys for a building

Think of the database as a building with many rooms. DCL is the key system. `GRANT` hands someone a key. `REVOKE` takes it back.

The data in the rooms does not change. Only who can enter does.

### Why do we need it?

In a university database, a student must see their own grades but not change them. A teacher may enter grades. The admin may do everything. Without keys, anyone could change anything.

### GRANT: give a key

```sql
GRANT SELECT ON Employee TO user1;
```

Read: "allow user1 to read the table Employee". The pattern is `GRANT what ON which table TO whom`.

What can you give?

- `SELECT`: read
- `INSERT`: add rows
- `UPDATE`: change rows
- `DELETE`: remove rows
- `ALL PRIVILEGES`: everything

You can give several at once: `GRANT INSERT, UPDATE ON Employee TO user2;`

### A key for only some columns

```sql
GRANT SELECT (name, salary) ON Employee TO user3;
```

user3 can now see names and salaries, but not the other columns.

### REVOKE: take the key back

```sql
REVOKE UPDATE ON Employee FROM user2;
```

The pattern is `REVOKE what ON which table FROM whom`. Notice `FROM`, not `TO`.

### Passing keys on

Sometimes the person with the key may give copies. Add `WITH GRANT OPTION`.

```sql
GRANT ALL PRIVILEGES ON Student TO admin WITH GRANT OPTION;
```

Now admin may grant the same rights to others.

### Worked example: a university

Users: admin, profA (teacher), etuB (student). Tables: Student, Course, Registration(idStu, idCourse, note).

1. Admin gets everything and may share it:
   `GRANT ALL PRIVILEGES ON Registration TO admin WITH GRANT OPTION;`
2. profA reads the table: `GRANT SELECT ON Registration TO profA;`
3. profA can only change the note column: `GRANT UPDATE (note) ON Registration TO profA;`
4. Later, take the update right back: `REVOKE UPDATE (note) ON Registration FROM profA;`

<details><summary>Check yourself: what is wrong with REVOKE SELECT ON Employee TO user1?</summary>

REVOKE uses FROM, not TO. The correct command is `REVOKE SELECT ON Employee FROM user1;`

</details>

### Mistakes students make

- Writing `TO` in a REVOKE.
- Giving more rights than needed.
- Forgetting that a column list restricts the right to those columns.

### In one sentence

GRANT gives rights on a table to a user, REVOKE takes them back, and neither changes the data itself.

## Key points

- DCL controls permissions, not data.
- `GRANT privileges ON object TO user`. Privileges: `SELECT`, `INSERT`, `UPDATE`, `DELETE` or `ALL`.
- `REVOKE privileges ON object FROM user`.
- A column list, like `SELECT (name, salary)`, limits the right to those columns.
- `WITH GRANT OPTION` lets the user pass the right on.

## Cards

Q: Give a user the right to read a table?
A: `GRANT SELECT ON table TO user;`

Q: Take a right back?
A: `REVOKE privilege ON table FROM user;`

Q: Give the right to change only the note column?
A: `GRANT UPDATE (note) ON Registration TO user;`

Q: What does WITH GRANT OPTION allow?
A: The user can grant the same privilege to other users.

Q: Privileges you can grant on a table?
A: SELECT, INSERT, UPDATE, DELETE, or ALL PRIVILEGES.

Q: Why use DCL?
A: To secure data, limit mistakes, respect rights and manage roles.

## Quiz

### Which command removes a user's right to modify a table?
- [ ] `GRANT UPDATE ... TO user`
- [x] `REVOKE UPDATE ON table FROM user`
- [ ] `DELETE UPDATE FROM user`
> REVOKE takes a privilege back and uses FROM.

### What does `GRANT SELECT (name, salary) ON Employee TO user3` give?
- [ ] Read access to the whole table
- [x] Read access to the columns name and salary only
- [ ] Write access
> The column list restricts the privilege.

### Does GRANT change the rows of a table?
- [ ] Yes
- [x] No, it only changes permissions
- [ ] Only for ALL PRIVILEGES
> DCL controls who may act. It never touches the data.

## Practice

Users: admin, profA, etuB. Tables: `Etudiant(idEtu, nom, niveau)`, `Cours(idCours, intitule, credit)`, `Inscription(idEtu, idCours, note)`.

1. Give admin all privileges on all tables, with the right to pass them on.
   <details><summary>Solution</summary>

   ```sql
   GRANT ALL PRIVILEGES ON Etudiant TO admin WITH GRANT OPTION;
   GRANT ALL PRIVILEGES ON Cours TO admin WITH GRANT OPTION;
   GRANT ALL PRIVILEGES ON Inscription TO admin WITH GRANT OPTION;
   ```

   </details>
2. Let profA read the three tables and update only note in Inscription. Then remove the update right.
   <details><summary>Solution</summary>

   ```sql
   GRANT SELECT ON Etudiant TO profA;
   GRANT SELECT ON Cours TO profA;
   GRANT SELECT ON Inscription TO profA;
   GRANT UPDATE (note) ON Inscription TO profA;

   REVOKE UPDATE (note) ON Inscription FROM profA;
   ```

   </details>
