---
id: db-ch4-lcd-exercice
subject: database
type: past-exam
kind: td
year: 2026
session: Chapitre 4 LCD
duration_min: 30
lang: fr
source: ISIMM L2 Info, "Exercice_LCD" and its "Correction" posted with chapter 4 on 4 Dec 2026. The solution follows the teacher's correction. Every command was run on Oracle Database XE 21c with the three users really created (as SYSTEM, tables owned by a user univ, with two test students), and the outputs below are copied from those runs. Question 3 of the correction is refused by Oracle; the working command is given.
---

## Terms

privilège :: right, permission
accorder :: to grant
retirer :: to revoke, take back
consulter :: to read (SELECT)
inscrit :: enrolled
politique :: policy, rule
vue :: view, a saved SELECT that looks like a table

### Exercice : droits sur la base de l'université
topics: [data-control]

L'université possède déjà trois utilisateurs :

- admin : administrateur système
- profA : enseignant
- etuB : étudiant

La base de données contient les tables :

- Etudiant(idEtu, nom, niveau)
- Cours(idCours, intitule, credit)
- Inscription(idEtu, idCours, note)

Questions :

1. Donner tous les privilèges sur toutes les tables à admin, avec la possibilité d'accorder ces privilèges à d'autres utilisateurs.
2. Attribuer à profA :
   a) le droit de consulter Etudiant, Cours et Inscription ;
   b) le droit de modifier uniquement la colonne note dans Inscription.
3. Retirer à profA le droit de modifier les notes.
4. Mettre en place une politique empêchant profA de voir les notes mais permettant de voir les étudiants inscrits.

<details><summary>Solution</summary>

All commands are typed by the owner of the tables. In the run below, that owner is the user `univ`, so the other users write `univ.Inscription`.

**1. All rights for admin, passable to others.** A `GRANT` names one object, so there is one command per table. `WITH GRANT OPTION` is the "possibility to give them to others".

```sql
GRANT ALL PRIVILEGES ON Etudiant TO admin WITH GRANT OPTION;
GRANT ALL PRIVILEGES ON Cours TO admin WITH GRANT OPTION;
GRANT ALL PRIVILEGES ON Inscription TO admin WITH GRANT OPTION;
```

Each answers `Grant succeeded.`. To check the option, admin passed a right on: `GRANT SELECT ON univ.Cours TO etuB;` also gave `Grant succeeded.`.

**2a. profA may read the three tables.**

```sql
GRANT SELECT ON Etudiant TO profA;
GRANT SELECT ON Cours TO profA;
GRANT SELECT ON Inscription TO profA;
```

**2b. profA may change the column note only.** The column goes in brackets after `UPDATE`:

```sql
GRANT UPDATE (note) ON Inscription TO profA;
```

Run as profA, a change to `note` works and a change to another column is refused:

```text
UPDATE univ.Inscription SET note = 15 WHERE idEtu = 2 AND idCours = 10;
1 row updated.

UPDATE univ.Inscription SET idCours = 11 WHERE idEtu = 2;
ORA-01031: insufficient privileges
```

**3. Take back the right to change marks.** The correction writes:

```sql
REVOKE UPDATE (note) ON Inscription FROM profA;
```

Oracle refuses it. `REVOKE` takes no column list:

```text
ORA-01750: UPDATE/REFERENCES may only be REVOKEd from the whole table, not by column
```

The command that works takes `UPDATE` back on the whole table. profA only had it on `note`, so it removes exactly that right:

```sql
REVOKE UPDATE ON Inscription FROM profA;
```

```text
Revoke succeeded.
```

In the exam, write this second command. You can add one line saying that Oracle does not revoke by column.

**4. See the enrolled students, not the marks.** A view is a saved `SELECT` that looks like a table. This one keeps every column of Inscription except `note`. Give profA the view, then take away the table itself (the correction's commands):

```sql
CREATE VIEW InscriptionsSansNotes AS
SELECT idEtu, idCours FROM Inscription;

GRANT SELECT ON InscriptionsSansNotes TO profA;
REVOKE SELECT ON Inscription FROM profA;
```

The owner needs the right `CREATE VIEW` for the first command. Run as profA afterwards:

```text
SELECT * FROM univ.InscriptionsSansNotes;

     IDETU    IDCOURS
---------- ----------
         1         10
         2         10

SELECT note FROM univ.Inscription;
ORA-00942: table or view does not exist
```

profA sees who is enrolled in which course, and Inscription no longer exists for profA at all. The `REVOKE SELECT` matters: without it, profA could still read the marks in the table.

**Why not `GRANT SELECT (idEtu, idCours) ON Inscription TO profA`?** The chapter 4 slides show a column list after `SELECT` (`GRANT SELECT(nom, salaire) ON Employe TO user3`). Oracle accepts a column list only after `INSERT`, `UPDATE` and `REFERENCES`, and refuses it after `SELECT`:

```text
GRANT SELECT(nom, niveau) ON Etudiant TO etuB
ORA-00969: missing ON keyword
```

That is why question 4 uses a view.

</details>
