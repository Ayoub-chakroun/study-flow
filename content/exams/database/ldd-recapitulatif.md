---
id: db-ldd-recapitulatif
subject: database
type: past-exam
kind: td
year: 2026
session: Exercice récapitulatif LDD
duration_min: 60
lang: fr
source: ISIMM L2 Info, "Exercice récapitulatif (avec correction)" posted on Classroom on 10 Oct 2026 (sheet dated 2025-2026). The solution follows the teacher's correction; every command was run on Oracle Database XE 21c and the outputs below are copied from those runs.
---

## Terms

exemplaire :: copy (of a book)
statut :: status
EN ATTENTE :: pending
définitivement :: for good, permanently
ventes :: sales
contrainte :: constraint
adaptée :: suitable

### Exercice récapitulatif : BookStore
topics: [create-tables, alter-drop]

Objectif : mettre en pratique toutes les commandes LDD : CREATE TABLE, ALTER TABLE, ADD, DROP, MODIFY, RENAME, ADD CONSTRAINT, DROP CONSTRAINT.

Contexte : l'entreprise BookStore gère la vente de livres en ligne. Elle souhaite créer une base de données relationnelle dans Oracle comportant trois tables principales : AUTEURS, LIVRES et COMMANDES.

**Étape 1 : création des tables.** Crée les trois tables suivantes avec les contraintes adaptées :

- Table AUTEURS : id_auteur : numéro unique (clé primaire) / nom : nom de l'auteur (obligatoire) / pays : pays d'origine
- Table LIVRES : id_livre : identifiant du livre (clé primaire) / titre : titre du livre / prix : prix du livre (doit être ≥ 0) / id_auteur : référence à l'auteur du livre
- Table COMMANDES : id_commande : identifiant unique de la commande (clé primaire) / date_commande : date de la commande / id_livre : référence au livre commandé / quantite : nombre d'exemplaires commandés (≥ 1)

**Étape 2 : modifications structurelles.**

- Ajouter à la table AUTEURS une colonne email (VARCHAR2(100)).
- Modifier la table LIVRES pour changer la taille de titre à 200 caractères et rendre la colonne prix obligatoire (NOT NULL).
- Supprimer la colonne pays de la table AUTEURS.
- Renommer la colonne quantite de la table COMMANDES en nb_exemplaires.
- Ajouter une colonne statut à la table COMMANDES avec la valeur par défaut 'EN ATTENTE'.

**Étape 3 : contraintes et relations.** Ajouter les contraintes suivantes :

- Sur LIVRES, contrainte chk_prix : le prix doit être ≥ 0.
- Sur COMMANDES, contrainte chk_nb : la quantité doit être ≥ 1.
- Clé étrangère fk_livres_auteurs reliant LIVRES(id_auteur) → AUTEURS(id_auteur).
- Clé étrangère fk_cmd_livres reliant COMMANDES(id_livre) → LIVRES(id_livre).

Supprimer la contrainte chk_nb de la table COMMANDES.

**Étape 4 : suppression et renommage.**

1. Renommer la table COMMANDES en VENTES.
2. Supprimer la table VENTES définitivement.

<details><summary>Solution</summary>

**Step 1: create the tables (teacher's correction).** Parents first: AUTEURS, then LIVRES (it points to AUTEURS), then COMMANDES (it points to LIVRES).

```sql
CREATE TABLE auteurs (
id_auteur NUMBER PRIMARY KEY,
nom VARCHAR2(50) NOT NULL,
pays VARCHAR2(30)
);
CREATE TABLE livres (
id_livre NUMBER PRIMARY KEY,
titre VARCHAR2(100),
prix NUMBER,
id_auteur NUMBER REFERENCES auteurs(id_auteur)
);
CREATE TABLE commandes (
id_commande NUMBER PRIMARY KEY,
date_commande DATE,
id_livre NUMBER REFERENCES livres(id_livre),
quantite NUMBER
);
```

Oracle answers `Table created.` three times. The two `≥` rules are left for Step 3, where the sheet asks for them by name.

**Step 2: structural changes (teacher's correction).** One command per bullet, in the sheet's order:

```sql
ALTER TABLE auteurs ADD (email VARCHAR2(100));
ALTER TABLE livres MODIFY (titre VARCHAR2(200), prix NUMBER NOT NULL);
ALTER TABLE auteurs DROP COLUMN pays;
ALTER TABLE commandes RENAME COLUMN quantite TO nb_exemplaires;
ALTER TABLE commandes ADD (statut VARCHAR2(20) DEFAULT 'EN ATTENTE');
```

All five give `Table altered.`. The second line changes two columns in one `MODIFY`: put both inside the brackets, separated by a comma. After the rename, the column is called `nb_exemplaires`, so Step 3 must use that name.

**Step 3: constraints (teacher's correction).**

```sql
ALTER TABLE livres ADD CONSTRAINT chk_prix CHECK (prix >= 0);
ALTER TABLE commandes ADD CONSTRAINT chk_nb CHECK (nb_exemplaires >= 1);
ALTER TABLE commandes DROP CONSTRAINT chk_nb;
```

**The two named foreign keys.** The correction does not write `fk_livres_auteurs` and `fk_cmd_livres`, because Step 1 already made both foreign keys with `REFERENCES`. Oracle gave them its own names. Adding them again with the asked names is refused:

```text
ALTER TABLE livres ADD CONSTRAINT fk_livres_auteurs FOREIGN KEY (id_auteur) REFERENCES auteurs(id_auteur)
ORA-02275: such a referential constraint already exists in the table
```

The list of constraints after Step 3 shows the names Oracle chose (the numbers change from one database to another):

| Table | Constraint | Type |
| --- | --- | --- |
| AUTEURS | SYS_C008328 | C (the NOT NULL on nom) |
| AUTEURS | SYS_C008329 | P |
| COMMANDES | CHK_NB | C |
| COMMANDES | SYS_C008332 | P |
| COMMANDES | SYS_C008333 | R (foreign key) |
| LIVRES | CHK_PRIX | C |
| LIVRES | SYS_C008330 | P |
| LIVRES | SYS_C008331 | R (foreign key) |
| LIVRES | SYS_C008334 | C (the NOT NULL on prix) |

So if the exam asks for named foreign keys in Step 3, leave `REFERENCES` out of Step 1 (keep `id_auteur NUMBER` and `id_livre NUMBER`), then write in Step 3:

```sql
ALTER TABLE livres ADD CONSTRAINT fk_livres_auteurs
  FOREIGN KEY (id_auteur) REFERENCES auteurs(id_auteur);
ALTER TABLE commandes ADD CONSTRAINT fk_cmd_livres
  FOREIGN KEY (id_livre) REFERENCES livres(id_livre);
```

This version was also run: both commands give `Table altered.`.

**Step 4: rename, then drop (teacher's correction).**

```sql
ALTER TABLE commandes RENAME TO ventes;
DROP TABLE ventes;
```

`Table altered.` then `Table dropped.`. No other table points to VENTES, so a plain `DROP TABLE` works. Dropping LIVRES instead would need `CASCADE CONSTRAINTS` while a table still points to it.

The correction ends with this summary of the commands:

| Command | What it does |
| --- | --- |
| `ADD` | add a column |
| `MODIFY` | change a type or NOT NULL |
| `DROP COLUMN` | remove a column |
| `RENAME COLUMN ... TO ...` | rename a column |
| `ADD CONSTRAINT` | add a constraint |
| `DROP CONSTRAINT` | remove a constraint |
| `RENAME TO` | rename a table |
| `DROP TABLE` | remove a table |

The correction's summary writes "ADD COLUMN". In an Oracle command you write only `ADD`: `ALTER TABLE auteurs ADD COLUMN email VARCHAR2(100)` is refused with `ORA-00904: : invalid identifier`.

</details>
