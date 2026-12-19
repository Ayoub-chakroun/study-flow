---
id: db-cours-ch2-ldd
subject: database
type: past-exam
kind: td
year: 2026
session: Chapitre 2 LDD
duration_min: 60
lang: fr
source: ISIMM L2 Info, "Ingénierie des bases de données" 2026/2027, exercises from the chapter 2 slides (Ing_BD_Partie2.pdf and Ing_BD_partie3.pdf). Solutions follow the slides where the slides give one; the Université exercise had no solution and its answer was written for this app. Every command was run on Oracle Database XE 21c, the version used in the TPs, and the outputs below are copied from those runs.
---

## Terms

contrainte au niveau table :: table constraint, written after the last column
contrainte au niveau colonne :: column constraint, written on the column's own line
clé étrangère :: foreign key
heures de vol (NbHvol) :: flying hours
Travail demandé :: what you have to do
renommer :: to rename
obligatoire :: required (NOT NULL)

### Exercice 1 : Compagnie et Pilote (contraintes au niveau table)
topics: [create-tables]

Compagnie(NComp, NomComp, AdrComp, Ville)

Pilote(NPil, Nom, NbHvol, #Compa)

Travail demandé : créer les deux tables avec les contraintes nécessaires. Les contraintes doivent être créées au niveau table.

<details><summary>Solution</summary>

This is the slides' own solution.

**Step 1: order.** Pilote points to Compagnie (`#Compa`), so Compagnie is created first.

**Step 2: Compagnie.** Every column first, then the key at the bottom with a name.

```sql
CREATE Table Compagnie
 (NComp char(4),
 NomComp varchar2(15),
 AdrComp varchar2(20),
 Ville varchar2(15),
 Constraint pk_Compagnie PRIMARY KEY (NComp));
```

**Step 3: Pilote.** The slides add three rules besides the keys: a name is required and unique, and flying hours stay between 0 and 2000. `NOT NULL` is the one rule that stays on its column: Oracle has no table-level form for it.

```sql
CREATE Table Pilote
 (NPil CHAR(6),
 Nom CHAR(15) NOT NULL,
 NbHvol NUMBER(7,2),
 Compa CHAR (4),
 Constraint pk_Pilote PRIMARY KEY (NPil),
 Constraint ck_NbHvol CHECK (NbHvol BETWEEN 0 And 2000),
 Constraint un_nom UNIQUE (nom),
 Constraint FK_Pil_Compa FOREIGN KEY (Compa) REFERENCES Compagnie (NComp));
```

**Check the result.** Both tables are created. Then each rule refuses a bad row, and the error names the constraint, which is why naming them helps:

```sql
INSERT INTO Compagnie VALUES ('TU', 'Tunisair', 'Bd 7 Novembre', 'Tunis');
INSERT INTO Pilote VALUES ('P1', 'Salah', 1500, 'TU');   -- 1 row created.
INSERT INTO Pilote VALUES ('P2', 'Salah', 300, 'TU');
INSERT INTO Pilote VALUES ('P3', 'Amel', 2500, 'TU');
INSERT INTO Pilote VALUES ('P4', 'Amel', 250, 'AF');
```

```text
ORA-00001: unique constraint (ETUD.UN_NOM) violated
ORA-02290: check constraint (ETUD.CK_NBHVOL) violated
ORA-02291: integrity constraint (ETUD.FK_PIL_COMPA) violated - parent key not found
```

</details>

### Exercice 2 : Université et Professeur (contraintes au niveau colonne)
topics: [create-tables]

Université(CodeU, NomU, AdresseU, VilleU)

Professeur(CodeP, NomP, Spécialité, #CodeU)

Travail demandé : créer les deux tables avec les contraintes nécessaires. Les contraintes doivent être créées au niveau colonne.

<details><summary>Solution</summary>

The slides give no solution for this one. This answer was written for the app, in the same style as Exercise 1.

**Step 1: names without accents.** Write `Universite` and `Specialite`. Oracle accepts accented letters in names, but they are easy to mistype and some keyboards in the exam room make them hard.

**Step 2: Universite first,** because Professeur points to it. "Column level" means each rule sits on its own column's line.

```sql
CREATE TABLE Universite (
  CodeU    NUMBER(4)    PRIMARY KEY,
  NomU     VARCHAR2(40) NOT NULL,
  AdresseU VARCHAR2(60),
  VilleU   VARCHAR2(30)
);
```

**Step 3: Professeur.** At column level, a foreign key is only `REFERENCES table(column)`, with no `FOREIGN KEY` words in front.

```sql
CREATE TABLE Professeur (
  CodeP      NUMBER(6)    PRIMARY KEY,
  NomP       VARCHAR2(30) NOT NULL,
  Specialite VARCHAR2(30),
  CodeU      NUMBER(4)    REFERENCES Universite(CodeU)
);
```

**Check the result.** Both tables are created. A professor of a university that does not exist is refused:

```text
INSERT INTO Professeur VALUES (11, 'Mansour', 'Bases de donnees', 2)
ORA-02291: integrity constraint (ETUD.SYS_C008409) violated - parent key not found
```

The constraint has a name chosen by Oracle (`SYS_C...`), because column-level rules here have no `CONSTRAINT name`. You may write `CodeU NUMBER(4) CONSTRAINT fk_prof_univ REFERENCES Universite(CodeU)` to choose it.

</details>

### Exercice 3 : livres (ajouter des colonnes)
topics: [alter-drop]

Soit la table livres suivante : livres(id_livre NUMBER, titre VARCHAR2(200), auteur VARCHAR2(100))

Travail demandé : ajouter la colonne date_publication (DATE).

<details><summary>Solution</summary>

The slides' solution adds the asked column and, in the same command, a second one, `langue`, with a default value. Both go in one pair of brackets, separated by a comma.

```sql
ALTER TABLE livres
ADD (date_publication DATE, langue VARCHAR2(5) DEFAULT 'FR');
```

**Check the result** with `DESC livres`:

```text
 Name                Null?    Type
 ------------------- -------- -------------
 ID_LIVRE                     NUMBER
 TITRE                        VARCHAR2(200)
 AUTEUR                       VARCHAR2(100)
 DATE_PUBLICATION             DATE
 LANGUE                       VARCHAR2(5)
```

Only `date_publication` was asked, so `ALTER TABLE livres ADD (date_publication DATE);` is also a full answer.

</details>

### Exercice 4 : clients (modifier une colonne)
topics: [alter-drop]

Soit la table clients suivante : clients(id_client NUMBER, nom VARCHAR2(50), email VARCHAR2(50))

Travail demandé : modifier email pour qu'il accepte 100 caractères et ne soit pas NULL.

<details><summary>Solution</summary>

Both changes touch the same column, so one `MODIFY` does both (the slides' solution):

```sql
ALTER TABLE clients
MODIFY (email VARCHAR2(100) NOT NULL);
```

**Check the result.** `DESC clients` now shows `EMAIL NOT NULL VARCHAR2(100)`, and a client without an email is refused:

```text
INSERT INTO clients VALUES (1, 'Sana', NULL)
ORA-01400: cannot insert NULL into ("ETUD"."CLIENTS"."EMAIL")
```

`NOT NULL` only works this way if no row already has an empty email. Otherwise Oracle refuses the `MODIFY` with `ORA-02296: cannot enable (ETUD.) - null values found` until you fill those rows.

</details>

### Exercice 5 : commandes (ajouter puis supprimer une clé étrangère)
topics: [alter-drop]

Soit la table commandes suivante : commandes(id_commande NUMBER, id_client NUMBER)

Travail demandé : créer la contrainte de clé étrangère fk_commandes_clients référant clients(id_client). Puis montrer la commande pour la supprimer.

<details><summary>Solution</summary>

The slides' solution:

```sql
ALTER TABLE commandes ADD CONSTRAINT fk_commandes_clients FOREIGN KEY (id_client)
REFERENCES clients(id_client);

ALTER TABLE commandes DROP CONSTRAINT fk_commandes_clients;
```

**One thing to check first.** A foreign key can only point to a primary key or a `UNIQUE` column. The `clients` table of Exercise 4 has no primary key, and run on that table the first command is refused:

```text
ORA-02270: no matching unique or primary key for this column-list
```

So give `clients` its key first, then the slides' two commands both run (`Table altered.` twice):

```sql
ALTER TABLE clients ADD CONSTRAINT pk_clients PRIMARY KEY (id_client);
```

</details>

### Exercice 6 : employes (renommer une colonne)
topics: [alter-drop]

Une table « employes » possède une colonne « comm » que l'on veut renommer en « commission ». Donner la commande Oracle.

<details><summary>Solution</summary>

```sql
ALTER TABLE employes
RENAME COLUMN comm TO commission;
```

`DESC employes` then lists `COMMISSION NUMBER(7,2)`: the type and the data stay, only the name changes. To rename a whole table, the command is different: `ALTER TABLE employes RENAME TO personnel;`.

</details>
