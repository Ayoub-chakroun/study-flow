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

A table rarely stays as it was created. `ALTER TABLE` changes its structure: columns, sizes, types, constraints and its name. `DROP TABLE` removes it. Both are DDL commands: they change the structure, not the rows. TP 1 exercise 3 and TP 2 question 2 are made of exactly these commands.

### Adding a column

```sql
ALTER TABLE SERVICES ADD (DIRECTEUR VARCHAR2(20));
ALTER TABLE MACHINE  ADD (Etat VARCHAR2(10) DEFAULT 'VALIDE');
```

The new column is added at the end of the table. Existing rows get NULL in it, or the `DEFAULT` value when there is one.

So `ADD (col type NOT NULL)` with no `DEFAULT` fails on a table that has rows (`ORA-01758`). The old rows would break the rule at once. Give a `DEFAULT`, or add the column first, fill it, then make it `NOT NULL`.

### Changing a column with MODIFY

`MODIFY` gives the column its **new full definition**. There is no "add 10 characters" form: you look up the current size with `DESC`, then write the new size.

```sql
DESC ARTICLE;                                        -- DESIGNATION is VARCHAR2(20)
ALTER TABLE ARTICLE MODIFY (DESIGNATION VARCHAR2(30));  -- 20 + 10
ALTER TABLE EMP     MODIFY (ENAME VARCHAR2(10) NOT NULL);
```

What Oracle accepts depends on the data already there:

| Change | Empty column | Column with data |
| --- | --- | --- |
| make it bigger | accepted | accepted |
| make it smaller | accepted | accepted only if every value still fits, otherwise `ORA-01441` |
| add `NOT NULL` | accepted | accepted only if no row is NULL, otherwise `ORA-02296` |
| change the type | accepted | refused in general (`ORA-01439`) |

**Shrinking safely (TP 1: "prévoir le cas des troncatures").** Oracle never cuts values for you. Cut them yourself first, then shrink:

```sql
UPDATE SERVICES
SET    LOCALISATION = SUBSTR(LOCALISATION, 1, 10)
WHERE  LENGTH(LOCALISATION) > 10;

ALTER TABLE SERVICES MODIFY (LOCALISATION VARCHAR2(10));
```

`SUBSTR(text, 1, 10)` keeps the first 10 characters. The `WHERE` only touches the values that are too long. You could also look at them first with `SELECT ... WHERE LENGTH(LOCALISATION) > 10` and decide case by case.

**From VARCHAR2 to CHAR (TP 2 question c).** `CHAR` and `VARCHAR2` are both text, so Oracle can switch between them. If it refuses to change the type and the size in one go on a column that holds data, do it in two steps: first `MODIFY (DesProd VARCHAR2(15))`, then `MODIFY (DesProd CHAR(15))`. Existing values are then padded with spaces up to 15.

### Removing and renaming

```sql
ALTER TABLE SERVICES DROP COLUMN LOCALISATION;
ALTER TABLE EMP      RENAME COLUMN COMM TO COMMISSION;
ALTER TABLE PRODUIT  RENAME TO ARTICLE;     -- or: RENAME PRODUIT TO ARTICLE;
```

A dropped column loses its data for good. If the column is a key that other tables point to, add `CASCADE CONSTRAINTS`: `DROP COLUMN NOP CASCADE CONSTRAINTS`.

Renaming a table keeps its rows, its constraints and the foreign keys that point to it. Only the name changes. Queries and synonyms that use the old name stop working.

### Constraints after creation

Adding uses the same words as in `CREATE TABLE`, after `ADD CONSTRAINT name`:

```sql
ALTER TABLE ARTICLE  ADD CONSTRAINT pk_article PRIMARY KEY (NOP);
ALTER TABLE COMMANDE ADD CONSTRAINT fk_cmd_serv
  FOREIGN KEY (NOS) REFERENCES SERVICES(NOS);
ALTER TABLE ARTICLE  ADD CONSTRAINT ck_couleur
  CHECK (COULEUR IN ('ROUGE', 'VERTE', 'BLEUE', 'JAUNE'));
ALTER TABLE EMPLOYE  MODIFY (Grade NOT NULL);   -- NOT NULL goes through MODIFY
```

**The existing rows are checked.** If one breaks the new rule, the whole command is refused. This is the point of TP 1 exercise 2: you insert bad rows, try to add the keys, get refused, then correct or delete the bad rows and try again.

| Error | Meaning |
| --- | --- |
| `ORA-02437` | the primary key cannot be added: duplicates or NULLs exist |
| `ORA-02298` | the foreign key cannot be added: a value has no parent |
| `ORA-02293` | the check cannot be added: a row breaks the condition |
| `ORA-02270` | the foreign key cannot be added: the column it points to is not a primary key yet |

**Keys added after creation: primary keys first.** The 2025 test creates the tables with no keys, then asks you to add them. A foreign key can only point to a column that is already a primary key, so add every primary key first. In the other order, Oracle refuses the foreign key with `ORA-02270`.

```sql
ALTER TABLE Lecteur ADD CONSTRAINT pk_lecteur PRIMARY KEY (idLect);   -- the parent's key first
ALTER TABLE Emprunt ADD CONSTRAINT fk_emp_lecteur
  FOREIGN KEY (idLect) REFERENCES Lecteur(idLect);                    -- then the arrow
```

<details><summary>Check yourself: you add Emprunt's foreign key to Livre before Livre has a primary key. What happens, and how do you fix it?</summary>

Oracle refuses (`ORA-02270`), because the arrow has nothing to land on. Add `pk_livre` on Livre first, then add the foreign key again.

</details>

Removing a constraint needs its **name**, except the primary key, which is unique per table:

```sql
ALTER TABLE ATELIER DROP CONSTRAINT fk_atel_resp;
ALTER TABLE TACHE   DROP PRIMARY KEY;
ALTER TABLE ARTICLE DROP PRIMARY KEY CASCADE;
```

If foreign keys point to the primary key, a plain `DROP PRIMARY KEY` is refused (`ORA-02273`). `CASCADE` drops those foreign keys too.

If you did not name a constraint, find its name:

```sql
SELECT constraint_name, constraint_type
FROM   user_constraints
WHERE  table_name = 'ATELIER';      -- R = foreign key
```

**Switching a rule off for a while.** `DISABLE` keeps the constraint but stops checking it, `ENABLE` turns it back on and checks every row again:

```sql
ALTER TABLE ARTICLE DISABLE CONSTRAINT ck_couleur;
ALTER TABLE ARTICLE ENABLE  CONSTRAINT ck_couleur;
```

### Synonyms

A **synonym** is a second name for a table. It copies nothing: reading `P1` reads `EMPLOYE`.

```sql
CREATE SYNONYM P1 FOR EMPLOYE;
SELECT * FROM P1;
DROP SYNONYM P1;
```

### DROP TABLE, TRUNCATE and DELETE

```sql
DROP TABLE FACTURATION;
DROP TABLE COMMANDE CASCADE CONSTRAINTS;
```

A plain `DROP TABLE` is refused when another table has a foreign key pointing to it (`ORA-02449`). `CASCADE CONSTRAINTS` first removes those foreign keys in the other tables, then drops the table. The other tables keep their rows; only the link disappears.

When nothing points to the table, `CASCADE CONSTRAINTS` changes nothing. That is the answer to TP 1's last question: `COMMANDE` is a child, so dropping it leaves `ARTICLE` and `SERVICES` exactly as they were. Its own foreign keys disappear with it.

| Command | Rows | Structure | Can be undone with ROLLBACK |
| --- | --- | --- | --- |
| `DELETE FROM t` | removed (all, or those of a `WHERE`) | kept | yes |
| `TRUNCATE TABLE t` | all removed | kept | no |
| `DROP TABLE t` | removed | removed | no |

### The chapter 2 slides, checked in Oracle

The slides list the operations as "ADD / ADD COLUMN" and "MODIFY / ALTER COLUMN". The second words of each pair come from other database systems. Oracle XE 21c refuses them:

```text
ALTER TABLE employes ADD COLUMN prime NUMBER
ORA-00904: : invalid identifier

ALTER TABLE employes ALTER COLUMN nom VARCHAR2(50)
ORA-01735: invalid ALTER TABLE option
```

In Oracle, write `ADD (prime NUMBER)` and `MODIFY (nom VARCHAR2(50))`, as the slides' own examples do.

The posted correction of the BookStore exercise shows a second trap. Its `CREATE TABLE` already makes the foreign keys with `REFERENCES`, so Oracle names them itself (`SYS_C...`). Asking for them again under the names the sheet wants is refused:

```text
ALTER TABLE livres ADD CONSTRAINT fk_livres_auteurs FOREIGN KEY (id_auteur) REFERENCES auteurs(id_auteur)
ORA-02275: such a referential constraint already exists in the table
```

When a later step asks for a named foreign key, leave `REFERENCES` out of the `CREATE TABLE`. The whole exercise is solved in Exams, under "TD 2026, Exercice récapitulatif LDD".

<details><summary>Check yourself: why is `ALTER TABLE etudiants ADD COLUMN email VARCHAR2(100);` wrong in Oracle?</summary>

Oracle has no `ADD COLUMN`: it reads `COLUMN` as the name of the new column and fails with `ORA-00904`. Write `ALTER TABLE etudiants ADD (email VARCHAR2(100));`.

</details>

### Worked example: TP 1, exercise 3

**Starting point.** After exercise 2, the four tables have their keys and the colour check. Suppose `DESIGNATION` and `INTITULE` are `VARCHAR2(20)` and `LOCALISATION` is `VARCHAR2(20)`. `DESC` gives you the real sizes.

```sql
-- 1. DESIGNATION and INTITULE: 10 characters more
ALTER TABLE ARTICLE  MODIFY (DESIGNATION VARCHAR2(30));
ALTER TABLE SERVICES MODIFY (INTITULE    VARCHAR2(30));

-- 2. LOCALISATION: 10 characters less, cutting long values first
UPDATE SERVICES SET LOCALISATION = SUBSTR(LOCALISATION, 1, 10)
WHERE  LENGTH(LOCALISATION) > 10;
ALTER TABLE SERVICES MODIFY (LOCALISATION VARCHAR2(10));

-- 3. a new column (the TP gives no type, so choose one)
ALTER TABLE SERVICES ADD (DIRECTEUR VARCHAR2(20));

-- 4. remove LOCALISATION
ALTER TABLE SERVICES DROP COLUMN LOCALISATION;

-- 5. remove ARTICLE's primary key: COMMANDE and FACTURATION point to it
ALTER TABLE ARTICLE DROP PRIMARY KEY CASCADE;

-- 6. remove the colour check
ALTER TABLE ARTICLE DROP CONSTRAINT ck_couleur;

-- 7. remove FACTURATION: nothing points to it
DROP TABLE FACTURATION;

-- 8. remove COMMANDE with CASCADE CONSTRAINTS
DROP TABLE COMMANDE CASCADE CONSTRAINTS;
```

Line 5 needs `CASCADE` because of the two foreign keys. Without it, Oracle answers `ORA-02273`. Line 8 has no effect on `ARTICLE` and `SERVICES`: no table pointed to `COMMANDE`.

<details><summary>Check yourself: TP 2 asks to add Etat to MACHINE with 'VALIDE' by default, then to allow only 'VALIDE' or 'NONVALIDE'. Write both commands.</summary>

```sql
ALTER TABLE MACHINE ADD (Etat VARCHAR2(10) DEFAULT 'VALIDE');
ALTER TABLE MACHINE ADD CONSTRAINT ck_etat CHECK (Etat IN ('VALIDE', 'NONVALIDE'));
```

The existing machines get 'VALIDE', so the check is accepted at once.

</details>

### Common mistakes

- Writing `MODIFY (DESIGNATION + 10)`. `MODIFY` takes the full new type, like `VARCHAR2(30)`.
- Shrinking a column without cutting the long values first. Oracle refuses with `ORA-01441`.
- Dropping a referenced primary key or table without `CASCADE` or `CASCADE CONSTRAINTS`.
- Adding a constraint while bad rows are still in the table. Correct the rows first.
- Confusing `DROP TABLE` (the table is gone) with `DELETE` (only rows go).
- Adding a foreign key before the primary key it points to. Oracle refuses with `ORA-02270`, so add the parent's primary key first.
- Writing `ADD COLUMN` or `ALTER COLUMN`, as in the slides' list of operations. Oracle wants `ADD (...)` and `MODIFY (...)`.
- Adding a named foreign key on a column that already got one from `REFERENCES`. Oracle refuses with `ORA-02275`.

### In one sentence

`ALTER TABLE` adds, modifies, renames or drops columns and constraints, and Oracle checks the rows already there before it accepts. `CASCADE` removes the foreign keys that would block a drop.

## Learn (beginner)

This version starts from zero. A table is already built, and now you change it. Each step teaches one change. At the end you will solve all of TP 2 question 2.

### What you will be able to do

- Add, change, rename and remove a column.
- Add and remove a rule (a constraint) on a table that already exists.
- Remove a table, even when other tables point to it.
- Know why Oracle sometimes says no, and what to do then.

### Step 1: the frame of every change

Every change starts with the same two words and the table's name:

```sql
ALTER TABLE MACHINE ... ;
```

`ALTER` means "change". After the name comes **what** you change: `ADD`, `MODIFY`, `DROP`, `RENAME`.

Think of the table as a cupboard. `CREATE TABLE` built the cupboard. `ALTER TABLE` adds a shelf, makes a shelf wider, or takes one out. The things inside stay.

<details><summary>Try it: which two words start a change to the table EMPLOYE?</summary>

`ALTER TABLE EMPLOYE`

</details>

### Step 2: ADD, a new column

```sql
ALTER TABLE SERVICES ADD (DIRECTEUR VARCHAR2(20));
```

Read it: "change SERVICES, add a column DIRECTEUR, text up to 20 letters". The column goes at the end. The rows already in the table get an **empty** value (NULL) in it.

<details><summary>Try it: add a column Telephone, text up to 15 letters, to EMPLOYE.</summary>

`ALTER TABLE EMPLOYE ADD (Telephone VARCHAR2(15));`

</details>

### Step 3: DEFAULT, a value given automatically

You can tell Oracle what to put in the new column instead of NULL:

```sql
ALTER TABLE MACHINE ADD (Etat VARCHAR2(10) DEFAULT 'VALIDE');
```

Now every machine, old or new, has `Etat = 'VALIDE'` unless someone writes another value. `DEFAULT` comes right after the type.

<details><summary>Try it: add a column Pays, text up to 20 letters, with 'TUNISIE' by default, to SERVICES.</summary>

`ALTER TABLE SERVICES ADD (Pays VARCHAR2(20) DEFAULT 'TUNISIE');`

</details>

### Step 4: MODIFY, make a column bigger

`MODIFY` gives the column its **whole new type**. You cannot write "+10". So first look at the old size:

```sql
DESC ARTICLE;        -- shows DESIGNATION VARCHAR2(20)
```

Then write the new size, 20 + 10 = 30:

```sql
ALTER TABLE ARTICLE MODIFY (DESIGNATION VARCHAR2(30));
```

Making a column bigger always works. Nothing in it is lost.

<details><summary>Try it: INTITULE is VARCHAR2(25). Make it 10 characters bigger.</summary>

`ALTER TABLE SERVICES MODIFY (INTITULE VARCHAR2(35));`

</details>

### Step 5: MODIFY, make a column smaller

Smaller is dangerous. Suppose `LOCALISATION` is `VARCHAR2(20)` and holds `'SIDI BOUZID CENTRE'` (18 letters). You want `VARCHAR2(10)`. The value does not fit.

Oracle **refuses** to cut it for you (`ORA-01441`). So you cut it yourself first, then shrink:

```sql
UPDATE SERVICES
SET    LOCALISATION = SUBSTR(LOCALISATION, 1, 10)
WHERE  LENGTH(LOCALISATION) > 10;

ALTER TABLE SERVICES MODIFY (LOCALISATION VARCHAR2(10));
```

- `LENGTH(x)` counts the letters.
- `SUBSTR(x, 1, 10)` keeps letters 1 to 10.
- So `'SIDI BOUZID CENTRE'` becomes `'SIDI BOUZI'`.

This is what TP 1 means by "prévoir le cas des troncatures": plan for the values that get cut.

<details><summary>Try it: why the WHERE in the UPDATE?</summary>

So that only the values longer than 10 are changed. The short ones are left alone. Without the WHERE, the command still works, but it rewrites every row for nothing.

</details>

### Step 6: DROP COLUMN, remove a column

```sql
ALTER TABLE EMPLOYE DROP COLUMN Grade;
```

The column and everything written in it are gone. There is no undo.

<details><summary>Try it: remove LOCALISATION from SERVICES.</summary>

`ALTER TABLE SERVICES DROP COLUMN LOCALISATION;`

</details>

### Step 7: RENAME, a new name

For a column:

```sql
ALTER TABLE EMP RENAME COLUMN COMM TO COMMISSION;
```

For the table itself:

```sql
ALTER TABLE PRODUIT RENAME TO ARTICLE;
```

The rows and the rules stay. Only the name changes.

<details><summary>Try it: rename the column NomEmp to Nom in EMPLOYE.</summary>

`ALTER TABLE EMPLOYE RENAME COLUMN NomEmp TO Nom;`

</details>

### Step 8: ADD CONSTRAINT, a new rule

You write the rule exactly as in `CREATE TABLE`, after `ADD CONSTRAINT name`:

```sql
ALTER TABLE MACHINE ADD CONSTRAINT ck_etat CHECK (Etat IN ('VALIDE', 'NONVALIDE'));
ALTER TABLE TACHE   ADD CONSTRAINT pk_tache PRIMARY KEY (CodEmp, DateJour);
```

**Important:** Oracle checks the rows already in the table. If one row breaks the new rule, the whole command is refused. Then you fix or delete that row, and try again.

`NOT NULL` is the one exception. It goes through `MODIFY`: `ALTER TABLE EMPLOYE MODIFY (Grade NOT NULL);`.

<details><summary>Try it: two articles both have NOP = 5. You add the primary key on NOP. What happens?</summary>

Oracle refuses (`ORA-02437`), because a key must be unique. Delete or renumber one of the two articles, then add the key again.

</details>

**When the tables have no keys at all**, add every primary key first, then the foreign keys. A foreign key is an arrow, and the arrow needs a key at the other end. In the other order, Oracle refuses with `ORA-02270`.

<details><summary>Try it: three tables with no keys, Lecteur, Livre and Emprunt. Emprunt points to the other two. In which order do you add the five keys?</summary>

First the three primary keys: Lecteur, Livre, and Emprunt's two-column key. Then Emprunt's two foreign keys. That way each foreign key finds a primary key at the other end.

</details>

### Step 9: DROP CONSTRAINT, remove a rule

You remove a rule by its **name**. That is why we name rules.

```sql
ALTER TABLE ATELIER DROP CONSTRAINT fk_atel_resp;
```

The primary key has a shortcut, because a table has only one:

```sql
ALTER TABLE TACHE DROP PRIMARY KEY;
```

**When other tables point to that key**, Oracle says no (`ORA-02273`). Add `CASCADE`: it also removes the foreign keys that pointed to it.

```sql
ALTER TABLE ARTICLE DROP PRIMARY KEY CASCADE;
```

<details><summary>Try it: you forgot the name of ATELIER's foreign key. How do you find it?</summary>

```sql
SELECT constraint_name, constraint_type
FROM   user_constraints
WHERE  table_name = 'ATELIER';
```

The foreign key is the row with type `R`. Write the table name in capitals.

</details>

### Step 10: DROP TABLE, remove a whole table

```sql
DROP TABLE FACTURATION;
```

The table, its rows and its rules are gone.

**When another table points to it**, Oracle says no (`ORA-02449`). Add `CASCADE CONSTRAINTS`: it cuts the arrows that point in, then drops the table. The other tables keep all their rows.

```sql
DROP TABLE SERVICES CASCADE CONSTRAINTS;
```

**`DROP` or `DELETE`?** `DELETE FROM t` empties the cupboard. `DROP TABLE t` throws the cupboard away.

<details><summary>Try it: you drop COMMANDE with CASCADE CONSTRAINTS. What happens to ARTICLE and SERVICES?</summary>

Nothing. COMMANDE points to them, but nothing points to COMMANDE, so there is no arrow to cut. Only COMMANDE and its own foreign keys disappear.

</details>

### Step 11: a synonym, a nickname

```sql
CREATE SYNONYM P1 FOR EMPLOYE;
SELECT * FROM P1;      -- shows the rows of EMPLOYE
```

`P1` is a second name for the same table, like a nickname. Nothing is copied. Remove it with `DROP SYNONYM P1;`.

<details><summary>Try it: if you insert a row through P1, in which table does it land?</summary>

In EMPLOYE. P1 and EMPLOYE are the same table.

</details>

### Exam recipe: a list of changes

1. Read each change and find its keyword: add → `ADD`, change size or type → `MODIFY`, remove → `DROP`, new name → `RENAME`.
2. Start each line with `ALTER TABLE name`, except `DROP TABLE` and `CREATE SYNONYM`.
3. For "x characters more" or "less", find the old size with `DESC`, then write the new full type.
4. For "smaller", cut the long values with `UPDATE ... SUBSTR` first.
5. For a new rule, think: do the rows already there obey it?
6. For a removal, think: does anything point to it? If yes, add `CASCADE` or `CASCADE CONSTRAINTS`.
7. For "add the primary and foreign keys" on tables that have none: all the primary keys first, then the foreign keys.
8. Use only Oracle's words: `ADD (...)`, `MODIFY (...)`, `DROP COLUMN`, `RENAME COLUMN ... TO ...`, `RENAME TO`. Never `ADD COLUMN` or `ALTER COLUMN`.

### Exam-style exercise, solved slowly

**Question (TP 2, question 2).** On the confection database: (a) add Etat to MACHINE, text up to 10, 'VALIDE' by default; (b) allow only 'VALIDE' or 'NONVALIDE' in Etat; (c) DesProd becomes text of exactly 15; (d) remove TACHE's primary key; (e) put TACHE back as it was; (f) rename PRODUIT to ARTICLE; (g) remove ATELIER's foreign key; (h) create a synonym P1 for EMPLOYE; (i) remove the column Grade of EMPLOYE.

**a. A new column with a default.** Keyword `ADD`, with `DEFAULT`.

```sql
ALTER TABLE MACHINE ADD (Etat VARCHAR2(10) DEFAULT 'VALIDE');
```

**b. A rule on that column.** Keyword `ADD CONSTRAINT`. Every machine has 'VALIDE' now, so the rows obey the rule.

```sql
ALTER TABLE MACHINE ADD CONSTRAINT ck_etat CHECK (Etat IN ('VALIDE', 'NONVALIDE'));
```

**c. A new type.** "Text of exactly 15" is `CHAR(15)`. Keyword `MODIFY`.

```sql
ALTER TABLE PRODUIT MODIFY (DesProd CHAR(15));
```

If Oracle refuses to change the type and the size at once, do it in two steps: first `MODIFY (DesProd VARCHAR2(15))`, then `MODIFY (DesProd CHAR(15))`.

**d. Remove the key of TACHE.** Nothing points to TACHE, so no `CASCADE` is needed.

```sql
ALTER TABLE TACHE DROP PRIMARY KEY;
```

**e. Put it back.** "Back as it was" means the same key as before.

```sql
ALTER TABLE TACHE ADD CONSTRAINT pk_tache PRIMARY KEY (CodEmp, DateJour);
```

**f. A new name.** The rows, the rules and TACHE's foreign key follow the table.

```sql
ALTER TABLE PRODUIT RENAME TO ARTICLE;
```

**g. Remove a rule by its name.** In lesson 3 we called it `fk_atel_resp`. If you did not name it, look it up in `user_constraints`.

```sql
ALTER TABLE ATELIER DROP CONSTRAINT fk_atel_resp;
```

**h. A nickname.**

```sql
CREATE SYNONYM P1 FOR EMPLOYE;
```

**i. Remove a column.** Grade only had a `NOT NULL` rule, which goes with it.

```sql
ALTER TABLE EMPLOYE DROP COLUMN Grade;
```

### Remember this

- Every change: `ALTER TABLE name` + `ADD`, `MODIFY`, `DROP` or `RENAME`.
- `MODIFY` takes the whole new type. Bigger is always fine; smaller needs `SUBSTR` first.
- New rule: `ADD CONSTRAINT name ...`. The rows already there must obey it.
- Remove a rule by its name, or `DROP PRIMARY KEY`.
- Something points to it? Add `CASCADE` (for a key) or `CASCADE CONSTRAINTS` (for a table).
- `DELETE` empties a table, `DROP TABLE` removes it.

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

Q: You add keys to tables created without any. In which order?
A: All the primary keys first, then the foreign keys. A foreign key needs a primary key at the other end, or Oracle refuses (`ORA-02270`).

Q: What does Oracle answer to `ALTER TABLE employes ADD COLUMN prime NUMBER`?
A: `ORA-00904: : invalid identifier`. Write `ALTER TABLE employes ADD (prime NUMBER);`.

Q: Why can `ADD CONSTRAINT fk_livres_auteurs FOREIGN KEY ...` fail with ORA-02275?
A: The column already has that foreign key, made by `REFERENCES` in `CREATE TABLE`. A column cannot get the same foreign key twice.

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
3. In TP 2, `PrenEmp` in EMPLOYE is `VARCHAR2(20)`. Make it 5 characters shorter so that the command cannot fail, then make `NomEmp` required.
   <details><summary>Solution</summary>

   ```sql
   UPDATE EMPLOYE SET PrenEmp = SUBSTR(PrenEmp, 1, 15)
   WHERE  LENGTH(PrenEmp) > 15;
   ALTER TABLE EMPLOYE MODIFY (PrenEmp VARCHAR2(15));

   UPDATE EMPLOYE SET NomEmp = 'INCONNU' WHERE NomEmp IS NULL;
   ALTER TABLE EMPLOYE MODIFY (NomEmp NOT NULL);
   ```

   The first `UPDATE` cuts the first names that would not fit in 15. The second `UPDATE` fills the empty names first, otherwise `NOT NULL` is refused.

   </details>
4. In the style of the 2025 test. A library manages readers, books and loans. (a) Create the tables Lecteur(idLect, nom, prenom, ville), Livre(idLivre, titre, nbPages) and Emprunt(idLect, idLivre, duree), with no constraints. (b) Add the primary and foreign keys. (c) A loan lasts between 1 and 30 days. (d) Add a telephone column to Lecteur. (e) Drop the table Livre at the end.
   <details><summary>Solution</summary>

   ```sql
   CREATE TABLE Lecteur (idLect NUMBER(6), nom VARCHAR2(30), prenom VARCHAR2(30), ville VARCHAR2(30));
   CREATE TABLE Livre   (idLivre NUMBER(6), titre VARCHAR2(60), nbPages NUMBER(5));
   CREATE TABLE Emprunt (idLect NUMBER(6), idLivre NUMBER(6), duree NUMBER(3));

   ALTER TABLE Lecteur ADD CONSTRAINT pk_lecteur PRIMARY KEY (idLect);
   ALTER TABLE Livre   ADD CONSTRAINT pk_livre   PRIMARY KEY (idLivre);
   ALTER TABLE Emprunt ADD CONSTRAINT pk_emprunt PRIMARY KEY (idLect, idLivre);
   ALTER TABLE Emprunt ADD CONSTRAINT fk_emp_lecteur FOREIGN KEY (idLect)  REFERENCES Lecteur(idLect);
   ALTER TABLE Emprunt ADD CONSTRAINT fk_emp_livre   FOREIGN KEY (idLivre) REFERENCES Livre(idLivre);

   ALTER TABLE Emprunt ADD CONSTRAINT ck_duree CHECK (duree BETWEEN 1 AND 30);
   ALTER TABLE Lecteur ADD (telephone VARCHAR2(15));
   DROP TABLE Livre CASCADE CONSTRAINTS;
   ```

   The primary keys come before the foreign keys. Emprunt's key has two columns, one row per reader and book, like Inscription in the 2025 test.

   The last question is the trap. Emprunt points to Livre, so a plain `DROP TABLE Livre` is refused (`ORA-02449`). `CASCADE CONSTRAINTS` removes `fk_emp_livre` first, and Emprunt keeps its rows.

   </details>
