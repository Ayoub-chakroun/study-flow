---
id: data-control
title: Controlling access with GRANT and REVOKE
lang: en
minutes: 15
tags: [database, chapter-4, dcl]
prereqs: [databases-basics]
sources:
  - title: TP 5 LCD, correction
    url: https://drive.google.com/file/d/1QHy9slptocn-Eh9VhTT6cmpXdLPTID3c/view
  - title: TP 5 LCD, énoncé
    url: https://drive.google.com/file/d/1ok8VnXf9QSZrPII7I4OXz9RGGc3b8eaD/view
---

## Learn

DCL (Data Control Language) decides **who can do what**. It never changes the rows of a table. It changes permissions.

Why bother? To protect sensitive data, to limit the damage of a user's mistake, and to give each person only what their job needs. TP 5 does all of it on the airline tables `PILOTE(idpilote, nom, ville)`, `AVION(idavion, type, capacite, marque)` and `VOL`, which belong to the user `SYSTEM`.

### Users and the right to connect

```sql
CREATE USER user1 IDENTIFIED BY password1;
GRANT CREATE SESSION TO user1;
```

`CREATE USER` makes the account and its password. On its own, the account cannot even log in. `CREATE SESSION` is a **system privilege**: the right to connect. Every TP 5 user gets it first.

```sql
CONNECT user1/password1
```

`CONNECT` is a SQL*Plus command, not SQL. It changes who you are for the commands that follow. That matters a lot in TP 5: each command runs with the rights of the user connected at that moment.

### GRANT: give a right on a table

```sql
GRANT privileges ON object TO user_or_role;
```

The rights on a table are **object privileges**: `SELECT`, `INSERT`, `UPDATE`, `DELETE`, or `ALL` for all of them.

```sql
GRANT ALL    ON SYSTEM.avion  TO user1;   -- TP 5, Ex 1, Q2
GRANT SELECT ON SYSTEM.pilote TO user1;   -- TP 5, Ex 1, Q3
GRANT INSERT, UPDATE ON SYSTEM.vol TO user2;
```

`SYSTEM.avion` means "the table `avion` of the schema `SYSTEM`". Other users must write the prefix too. Without it, Oracle looks for `avion` in their own schema, finds nothing, and answers `ORA-00942`.

### REVOKE: take a right back

```sql
REVOKE privileges ON object FROM user_or_role;
```

`REVOKE` uses `FROM`, never `TO`. You can take back one right and leave the others:

```sql
REVOKE INSERT ON SYSTEM.avion FROM user1;   -- TP 5, Ex 1, Q9
```

user1 keeps `SELECT`, `UPDATE` and `DELETE` on `AVION`. Only `INSERT` is gone.

**Who can revoke?** The user who gave the right, here `SYSTEM`. user1 cannot do it, so in TP 5 you reconnect as `SYSTEM` for question 9, then as user1 again for question 10.

### Exercise 1 as a timeline

Follow who is connected, then what each command gets:

| Q | Connected as | Command | Result |
| --- | --- | --- | --- |
| 5 | user1 | `SELECT * FROM SYSTEM.avion;` | the planes are shown |
| 6–8 | user1 | `INSERT`, `UPDATE`, `DELETE` the plane 10 | each one works: user1 has `ALL` |
| 9 | SYSTEM | `REVOKE INSERT ON SYSTEM.avion FROM user1;` | accepted |
| 10 | user1 | `INSERT INTO SYSTEM.avion VALUES (10, 'A321', 200, 'Airbus');` | **ORA-01031** insufficient privileges |
| 11 | user1 | `SELECT * FROM SYSTEM.pilote;` | the pilots are shown (right from Q3) |
| 13 | user2 | `SELECT * FROM SYSTEM.pilote;` | **ORA-00942** table or view does not exist |
| 14 | user2 | `DELETE FROM SYSTEM.pilote WHERE UPPER(nom) = 'DUPONT';` | **ORA-00942**, same reason |

The `VALUES` follow the column order of `AVION`: idavion, type, capacite, marque.

### Two errors to tell apart

| Error | What it means | When |
| --- | --- | --- |
| **ORA-01031** insufficient privileges | You have some right on this table, but not this one | user1 inserts after the `REVOKE INSERT` |
| **ORA-00942** table or view does not exist | You have no right at all on it, so Oracle hides it | user2 reads `SYSTEM.pilote` |

ORA-00942 does not prove the table is missing. Oracle gives the same message to a user who is not allowed to see the table, so that user cannot even learn it exists.

<details><summary>Check yourself: user2 runs SELECT * FROM avion; with no prefix, and user2 has SELECT on SYSTEM.avion. What happens?</summary>

ORA-00942. Without the prefix, Oracle looks for `avion` in user2's own schema, where there is none. Write `SYSTEM.avion`, or create a synonym as in TP 2.

</details>

### Rights on some columns only

A right can be limited to some columns:

```sql
GRANT UPDATE (note) ON Inscription TO profA;
```

profA can change `note` and nothing else in that table. Oracle's `GRANT` accepts a column list only for `INSERT`, `UPDATE` and `REFERENCES`. So `GRANT SELECT (nom, niveau) ON ...`, which a chapter 4 slide shows, is refused with `ORA-00969: missing ON keyword`. In Oracle, a view showing only those columns does that job.

Oracle also has no column list in `REVOKE`. To take back `UPDATE (note)`, revoke `UPDATE` on the whole table: `REVOKE UPDATE ON Inscription FROM profA;`. A column list there gives `ORA-01750`.

### WITH GRANT OPTION

`GRANT ... WITH GRANT OPTION` lets the user pass the same right on to others. It suits an administrator.

```sql
GRANT ALL PRIVILEGES ON Etudiant TO admin WITH GRANT OPTION;
```

<figure class="fig">
<svg viewBox="0 0 340 326" role="img" aria-label="A privilege passed on with WITH GRANT OPTION">
<rect class="f-a" x="70" y="2" width="200" height="66.25" rx="10"/>
<text class="f-b" x="170" y="29.6">owner</text>
<text class="f-xs" x="170" y="52.7">of the table</text>
<path class="f-line" d="M170,70.25 L170.0,143.2"/>
<polygon class="f-head" points="170.0,151.2 164.0,140.2 176.0,140.2"/>
<rect class="f-y" x="40.7569" y="96.25" width="258.486" height="28" rx="14"/>
<text class="f-c f-s f-yt" x="170" y="115.2">GRANT ... WITH GRANT OPTION</text>
<rect class="f-box" x="70" y="152.25" width="200" height="42.75" rx="10"/>
<text class="f-c f-b" x="170" y="178.9">admin</text>
<path class="f-line" d="M170,197 L170.0,270.0"/>
<polygon class="f-head" points="170.0,278.0 164.0,267.0 176.0,267.0"/>
<rect class="f-y" x="101.093" y="222" width="137.814" height="30" rx="15"/>
<text class="f-yt" x="170" y="242.6">can pass it on</text>
<rect class="f-box" x="70" y="279" width="200" height="42.75" rx="10"/>
<text class="f-c f-b" x="170" y="305.6">profA</text>
</svg>
</figure>

<p class="caption">Without WITH GRANT OPTION the chain stops at the first user.</p>

In Oracle, revoking an object privilege that was given `WITH GRANT OPTION` also takes it back from everyone that user passed it on to.

### Roles: one bundle, many users

With 30 users, granting the same five rights 30 times is long and easy to get wrong. A **role** is a named bundle of rights. You fill it once, then give it to each user in one line.

```sql
-- TP 5, Exercise 2
CREATE ROLE voir_base       IDENTIFIED BY pass1;
CREATE ROLE modif_supp_base IDENTIFIED BY pass2;

GRANT SELECT ON SYSTEM.pilote TO voir_base;
GRANT SELECT ON SYSTEM.avion  TO voir_base;
GRANT SELECT ON SYSTEM.vol    TO voir_base;

GRANT UPDATE, DELETE ON SYSTEM.pilote TO modif_supp_base;
GRANT UPDATE, DELETE ON SYSTEM.avion  TO modif_supp_base;
GRANT UPDATE, DELETE ON SYSTEM.vol    TO modif_supp_base;

CREATE USER user3 IDENTIFIED BY password3;
GRANT CREATE SESSION TO user3;
GRANT voir_base TO user3;
```

A role is granted with the same `GRANT`, without `ON`. `IDENTIFIED BY` puts a password on the role. In TP 5, user3 switches the role on with that password:

```sql
CONNECT user3/password3
SET ROLE voir_base IDENTIFIED BY pass1;
SELECT * FROM SYSTEM.avion;     -- works: voir_base gives SELECT
```

### Worked example: TP 5, Exercise 2, question 8

**Question.** Connected as user3, delete the pilot MARTIN. Give the result and explain it.

**Step 1: what does user3 have?** `CREATE SESSION`, and the role `voir_base`, switched on with `SET ROLE`. `voir_base` holds `SELECT` on `PILOTE`, `AVION` and `VOL`.

**Step 2: what does the command need?** `DELETE FROM SYSTEM.pilote WHERE UPPER(nom) = 'MARTIN';` needs `DELETE` on `PILOTE`.

**Step 3: compare.** `DELETE` is in `modif_supp_base`, and that role was never given to user3.

**Step 4: which error?** user3 can see `PILOTE` (through `SELECT`), so it is not ORA-00942. It is **ORA-01031: insufficient privileges**.

**Fix, connected as SYSTEM:** `GRANT modif_supp_base TO user3;`. Then user3 switches it on with `SET ROLE modif_supp_base IDENTIFIED BY pass2;`.

`UPPER(nom)` makes the test work whether the name was stored as `Martin` or `MARTIN`.

### Common mistakes

- Forgetting `GRANT CREATE SESSION`: the new user cannot log in.
- Writing `REVOKE ... TO`. `REVOKE` uses `FROM`.
- Forgetting the `SYSTEM.` prefix, which gives ORA-00942 even with the right.
- Running a `REVOKE` while connected as the user who received the right.
- Reading ORA-00942 as "the table does not exist". Often the user just has no right on it.
- Granting `ALL` when one right is enough. Give the minimum.
- Copying `REVOKE UPDATE (note) ON Inscription FROM profA` from the LCD correction. Oracle refuses a column list in `REVOKE` (`ORA-01750`); write `REVOKE UPDATE ON Inscription FROM profA`.
- Writing `GRANT SELECT (nom, salaire) ...`, as a chapter 4 slide does. Oracle answers `ORA-00969: missing ON keyword`; give a view instead.

### In one sentence

`CREATE USER` plus `CREATE SESSION` makes an account that can connect, `GRANT ... ON ... TO` gives rights and `REVOKE ... ON ... FROM` takes them back. A role bundles rights so you grant them once.

## Learn (beginner)

This version starts from zero. Think of the database as a building, and each table as a room. Some people may only look into a room. Some may also move things. Most may not enter at all.

The commands of this lesson hand out the keys and take them back. TP 5 does it on the airline tables `PILOTE`, `AVION` and `VOL`, owned by the user `SYSTEM`.

### What you will be able to do

- Create a user who can log in.
- Give a user a right on a table, and take it back.
- Say what happens, and which error appears, when a user tries something.
- Put rights in a role, and give the role to a user.
- Answer the TP 5 questions "give the result and justify it".

### Step 1: create a user

```sql
CREATE USER user1 IDENTIFIED BY password1;
```

This makes an account called `user1` with the password `password1`. But the account cannot log in yet. It has no key at all, not even the front door key.

<details><summary>Try it: create user2 with the password password2.</summary>

```sql
CREATE USER user2 IDENTIFIED BY password2;
```

</details>

### Step 2: the front door key

```sql
GRANT CREATE SESSION TO user1;
```

`CREATE SESSION` is the right to connect. Without it, the user cannot log in at all. In TP 5, every new user gets it right after `CREATE USER`.

Then you can become that user:

```sql
CONNECT user1/password1
```

From now on, every command runs **as user1**, with user1's keys only. Always know who is connected: the answer to each question depends on it.

<details><summary>Try it: user2 was created but never got CREATE SESSION. What happens on CONNECT user2/password2?</summary>

The connection is refused. user2 has no right to connect.

</details>

### Step 3: GRANT gives a key to a room

```sql
GRANT ALL    ON SYSTEM.avion  TO user1;
GRANT SELECT ON SYSTEM.pilote TO user1;
```

Read it as: "give this right, on this table, to this user".

| Right | Lets the user |
| --- | --- |
| `SELECT` | read the rows |
| `INSERT` | add rows |
| `UPDATE` | change rows |
| `DELETE` | remove rows |
| `ALL` | all four |

`SYSTEM.avion` means "the table `avion` that belongs to `SYSTEM`". The tables are SYSTEM's, so every other user must write `SYSTEM.` in front.

<details><summary>Try it: let user2 read and add flights, nothing more.</summary>

```sql
GRANT SELECT, INSERT ON SYSTEM.vol TO user2;
```

</details>

### Step 4: REVOKE takes a key back

```sql
REVOKE INSERT ON SYSTEM.avion FROM user1;
```

Read it as: "take this right, on this table, from this user". Note the word **FROM**. `GRANT` gives **TO**, `REVOKE` takes **FROM**.

user1 had `ALL`. Now user1 has `SELECT`, `UPDATE` and `DELETE`, but no more `INSERT`.

Only the one who gave the key can take it back. Here that is `SYSTEM`. So in TP 5, you connect as `SYSTEM` to run this `REVOKE`, then as user1 again for the next question.

<details><summary>Try it: write the command that takes DELETE on SYSTEM.pilote back from user2.</summary>

```sql
REVOKE DELETE ON SYSTEM.pilote FROM user2;
```

</details>

### Step 5: the two errors

When a user tries something without the right key, Oracle refuses with one of two errors. Learn to tell them apart, because TP 5 asks you to justify each result.

| Error | In plain words | Example |
| --- | --- | --- |
| **ORA-01031** insufficient privileges | "You can see this room, but you don't have this key." | user1 inserts a plane after losing `INSERT` |
| **ORA-00942** table or view does not exist | "As far as you are concerned, there is no such room." | user2, with no right on `PILOTE`, reads it |

The second one is a trick: the table exists. Oracle hides it from someone with no right on it.

<details><summary>Try it: user1 has SELECT on SYSTEM.pilote, and nothing else on it. user1 tries DELETE FROM SYSTEM.pilote. Which error?</summary>

ORA-01031. user1 can see `PILOTE` (thanks to `SELECT`), but has no `DELETE` key.

</details>

### Step 6: roles, a key ring

Giving the same five keys to 30 users, one by one, is long and easy to get wrong. A **role** is a key ring with a name. You put keys on the ring once. Then you give the whole ring to a user in one line.

```sql
CREATE ROLE voir_base IDENTIFIED BY pass1;      -- an empty key ring, with a password

GRANT SELECT ON SYSTEM.pilote TO voir_base;     -- put keys on the ring
GRANT SELECT ON SYSTEM.avion  TO voir_base;
GRANT SELECT ON SYSTEM.vol    TO voir_base;

CREATE USER user3 IDENTIFIED BY password3;
GRANT CREATE SESSION TO user3;
GRANT voir_base TO user3;                       -- give the ring to user3
```

Giving a role uses the same `GRANT`, but with no `ON`, because a role is not a table.

The role has a password, `pass1`. In TP 5, user3 switches the ring on with it:

```sql
CONNECT user3/password3
SET ROLE voir_base IDENTIFIED BY pass1;
SELECT * FROM SYSTEM.avion;    -- works
```

<details><summary>Try it: voir_base only holds SELECT. Can user3 change a pilot's city?</summary>

No. Changing needs `UPDATE`, and the ring has only `SELECT` keys. user3 gets ORA-01031.

</details>

### Exam recipe: "give the result and justify it"

1. Who is connected right now? Look at the last `CONNECT`.
2. Which right does the command need? `SELECT` to read, `INSERT` to add, `UPDATE` to change, `DELETE` to remove.
3. List the rights this user has, one question at a time: each `GRANT` adds, each `REVOKE` removes, each role adds what is on its ring.
4. Has the user the needed right? Then the command works: say what it does ("1 row created").
5. No, but some other right on that table? **ORA-01031**, insufficient privileges.
6. No right at all on that table? **ORA-00942**, table or view does not exist.
7. Write one sentence of justification that names the question where the right was given or taken.
8. Columns in brackets only after `UPDATE`, `INSERT` or `REFERENCES` in a `GRANT`. Never after `SELECT`, and never in a `REVOKE`: use a view, or revoke on the whole table.

### Exam-style exercise, solved slowly

**Question (TP 5, Exercise 1, questions 10 to 13).** After question 9, give the result of each command.

- Q10, as user1: `INSERT INTO SYSTEM.avion VALUES (10, 'A321', 200, 'Airbus');`
- Q11, as user1: `SELECT * FROM SYSTEM.pilote;`
- Q12 and Q13: `CONNECT user2/password2`, then `SELECT * FROM SYSTEM.pilote;`

**List user1's rights.** Q2 gave `ALL` on `AVION`. Q3 gave `SELECT` on `PILOTE`. Q9 took `INSERT` on `AVION` away. So: `AVION` with `SELECT`, `UPDATE`, `DELETE`; `PILOTE` with `SELECT`.

**Q10.** Inserting needs `INSERT` on `AVION`. user1 lost it at Q9 but still has other rights on `AVION`. Result: **ORA-01031**, insufficient privileges, because the `INSERT` right was removed at question 9.

**Q11.** Reading needs `SELECT` on `PILOTE`. user1 has it since Q3. Result: the pilots are shown.

**List user2's rights.** Q1 gave `CREATE SESSION`. Nothing else.

**Q12.** user2 can connect. Result: connected.

**Q13.** Reading needs `SELECT` on `PILOTE`. user2 has no right at all on it. Result: **ORA-00942**, table or view does not exist, because user2 has no right on `PILOTE`, so the table is invisible to user2.

### Remember this

- `CREATE USER ... IDENTIFIED BY ...`, then `GRANT CREATE SESSION`, or the user cannot log in.
- `GRANT right ON table TO user`. `REVOKE right ON table FROM user`.
- Write `SYSTEM.table` for a table that belongs to `SYSTEM`.
- Only the giver can take a right back: reconnect as `SYSTEM`.
- ORA-01031: some right on the table, but not this one. ORA-00942: no right at all.
- A role is a key ring: `CREATE ROLE`, fill it with `GRANT`, give it with `GRANT role TO user`, switch it on with `SET ROLE`.

## Key points

- DCL controls permissions, not data.
- `GRANT privileges ON object TO user`. Privileges: `SELECT`, `INSERT`, `UPDATE`, `DELETE` or `ALL`.
- `REVOKE privileges ON object FROM user`.
- A column list, like `UPDATE (note)`, limits the right to those columns. Oracle accepts it only after `INSERT`, `UPDATE` and `REFERENCES`, and never in `REVOKE`.
- `WITH GRANT OPTION` lets the user pass the right on.

## Cards

Q: Which privilege does a new Oracle user need before anything else?
A: `CREATE SESSION`, to be able to connect.

Q: What is a role?
A: A named set of privileges, created with `CREATE ROLE`, filled with GRANT, then granted to users.

Q: How does a user switch on a role protected by a password?
A: `SET ROLE role_name IDENTIFIED BY password;`

Q: ORA-01031 versus ORA-00942?
A: ORA-01031: insufficient privileges on a table you can see. ORA-00942: no right at all, so the table looks like it does not exist.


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

Q: How do you take back `UPDATE (note) ON Inscription` from profA in Oracle?
A: `REVOKE UPDATE ON Inscription FROM profA;`. A column list in `REVOKE` gives `ORA-01750`.

Q: How do you let profA see the enrolled students but not the marks?
A: Create a view without `note` (`CREATE VIEW InscriptionsSansNotes AS SELECT idEtu, idCours FROM Inscription;`), grant `SELECT` on the view, and revoke `SELECT` on Inscription.

## Quiz

### Which command removes a user's right to modify a table?
- [ ] `GRANT UPDATE ... TO user`
- [x] `REVOKE UPDATE ON table FROM user`
- [ ] `DELETE UPDATE FROM user`
> REVOKE takes a privilege back and uses FROM.

### What does `GRANT UPDATE (SAL) ON EMP TO user3` give?
- [ ] The right to change every column of EMP
- [x] The right to change the column SAL only
- [ ] Read access to EMP
> The column list limits UPDATE to SAL. Oracle takes a column list for INSERT, UPDATE and REFERENCES, not for SELECT.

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

   REVOKE UPDATE ON Inscription FROM profA;   -- Oracle has no column list in REVOKE
   ```

   </details>
3. On the TP 5 tables owned by `SYSTEM`: create user4 (password `password4`), able to connect, read `VOL`, and change rows of `VOL`. Then, connected as user4, give the result of `DELETE FROM SYSTEM.vol WHERE idvol = 1;` and of `SELECT * FROM SYSTEM.avion;`.
   <details><summary>Solution</summary>

   ```sql
   -- connected as SYSTEM
   CREATE USER user4 IDENTIFIED BY password4;
   GRANT CREATE SESSION TO user4;
   GRANT SELECT, UPDATE ON SYSTEM.vol TO user4;

   CONNECT user4/password4
   DELETE FROM SYSTEM.vol WHERE idvol = 1;   -- ORA-01031
   SELECT * FROM SYSTEM.avion;               -- ORA-00942
   ```

   The `DELETE` gives ORA-01031: user4 has rights on `VOL` (`SELECT`, `UPDATE`), but not `DELETE`. The `SELECT` gives ORA-00942: user4 has no right at all on `AVION`, so the table is invisible to user4.

   </details>
