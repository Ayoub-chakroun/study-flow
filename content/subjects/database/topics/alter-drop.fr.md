---
id: alter-drop
title: Modifier et supprimer des tables (ALTER, DROP)
lang: fr
---

## Learn

Une table reste rarement comme elle a été créée. `ALTER TABLE` change sa structure : colonnes, tailles, types, contraintes et son nom. `DROP TABLE` la supprime. Ce sont deux commandes LDD : elles changent la structure, pas les lignes. L'exercice 3 du TP 1 et la question 2 du TP 2 sont faits exactement de ces commandes.

### Ajouter une colonne

```sql
ALTER TABLE SERVICES ADD (DIRECTEUR VARCHAR2(20));
ALTER TABLE MACHINE  ADD (Etat VARCHAR2(10) DEFAULT 'VALIDE');
```

La nouvelle colonne s'ajoute à la fin de la table. Les lignes existantes y reçoivent NULL, ou la valeur `DEFAULT` quand il y en a une.

C'est pourquoi `ADD (col type NOT NULL)` sans `DEFAULT` échoue sur une table qui a déjà des lignes (`ORA-01758`) : les anciennes lignes violeraient la règle tout de suite. Donne un `DEFAULT`, ou ajoute d'abord la colonne, remplis-la, puis rends-la `NOT NULL`.

### Changer une colonne avec MODIFY

`MODIFY` donne à la colonne sa **nouvelle définition complète**. Il n'existe pas de forme « ajouter 10 caractères » : tu regardes la taille actuelle avec `DESC`, puis tu écris la nouvelle taille.

```sql
DESC ARTICLE;                                        -- DESIGNATION est VARCHAR2(20)
ALTER TABLE ARTICLE MODIFY (DESIGNATION VARCHAR2(30));  -- 20 + 10
ALTER TABLE EMP     MODIFY (ENAME VARCHAR2(10) NOT NULL);
```

Ce qu'Oracle accepte dépend des données déjà présentes :

| Changement | Colonne vide | Colonne avec des données |
| --- | --- | --- |
| l'agrandir | accepté | accepté |
| la réduire | accepté | accepté seulement si chaque valeur tient encore, sinon `ORA-01441` |
| ajouter `NOT NULL` | accepté | accepté seulement si aucune ligne n'est NULL, sinon `ORA-02296` |
| changer le type | accepté | refusé en général (`ORA-01439`) |

**Réduire sans risque (TP 1 : « prévoir le cas des troncatures »).** Oracle ne coupe jamais les valeurs à ta place. Coupe-les d'abord toi-même, puis réduis :

```sql
UPDATE SERVICES
SET    LOCALISATION = SUBSTR(LOCALISATION, 1, 10)
WHERE  LENGTH(LOCALISATION) > 10;

ALTER TABLE SERVICES MODIFY (LOCALISATION VARCHAR2(10));
```

`SUBSTR(texte, 1, 10)` garde les 10 premiers caractères. Le `WHERE` ne touche que les valeurs trop longues. Tu peux aussi les regarder d'abord avec `SELECT ... WHERE LENGTH(LOCALISATION) > 10` et décider au cas par cas.

**De VARCHAR2 à CHAR (TP 2, question c).** `CHAR` et `VARCHAR2` sont tous deux du texte, donc Oracle peut passer de l'un à l'autre. S'il refuse de changer le type et la taille d'un coup sur une colonne qui contient des données, fais-le en deux fois : d'abord `MODIFY (DesProd VARCHAR2(15))`, puis `MODIFY (DesProd CHAR(15))`. Les valeurs existantes sont alors complétées par des espaces jusqu'à 15.

### Supprimer et renommer

```sql
ALTER TABLE SERVICES DROP COLUMN LOCALISATION;
ALTER TABLE EMP      RENAME COLUMN COMM TO COMMISSION;
ALTER TABLE PRODUIT  RENAME TO ARTICLE;     -- ou : RENAME PRODUIT TO ARTICLE;
```

Une colonne supprimée perd ses données pour de bon. Si la colonne est une clé vers laquelle pointent d'autres tables, ajoute `CASCADE CONSTRAINTS` : `DROP COLUMN NOP CASCADE CONSTRAINTS`.

Renommer une table garde ses lignes, ses contraintes et les clés étrangères qui pointent vers elle. Seul le nom change. Les requêtes et synonymes qui utilisent l'ancien nom ne marchent plus.

### Les contraintes après la création

Pour ajouter, on utilise les mêmes mots que dans `CREATE TABLE`, après `ADD CONSTRAINT nom` :

```sql
ALTER TABLE ARTICLE  ADD CONSTRAINT pk_article PRIMARY KEY (NOP);
ALTER TABLE COMMANDE ADD CONSTRAINT fk_cmd_serv
  FOREIGN KEY (NOS) REFERENCES SERVICES(NOS);
ALTER TABLE ARTICLE  ADD CONSTRAINT ck_couleur
  CHECK (COULEUR IN ('ROUGE', 'VERTE', 'BLEUE', 'JAUNE'));
ALTER TABLE EMPLOYE  MODIFY (Grade NOT NULL);   -- NOT NULL passe par MODIFY
```

**Les lignes existantes sont vérifiées.** Si l'une viole la nouvelle règle, toute la commande est refusée. C'est le but de l'exercice 2 du TP 1 : tu insères de mauvaises lignes, tu essaies d'ajouter les clés, tu es refusé, puis tu corriges ou supprimes les mauvaises lignes et tu recommences.

| Erreur | Sens |
| --- | --- |
| `ORA-02437` | la clé primaire ne peut pas être ajoutée : il y a des doublons ou des NULL |
| `ORA-02298` | la clé étrangère ne peut pas être ajoutée : une valeur n'a pas de parent |
| `ORA-02293` | le check ne peut pas être ajouté : une ligne viole la condition |
| `ORA-02270` | la clé étrangère ne peut pas être ajoutée : la colonne visée n'est pas encore une clé primaire |

**Clés ajoutées après la création : les clés primaires d'abord.** Le DS de 2025 crée les tables sans clés, puis te demande de les ajouter. Une clé étrangère ne peut pointer que vers une colonne qui est déjà clé primaire, donc ajoute d'abord toutes les clés primaires. Dans l'autre ordre, Oracle refuse la clé étrangère avec `ORA-02270`.

```sql
ALTER TABLE Lecteur ADD CONSTRAINT pk_lecteur PRIMARY KEY (idLect);   -- d'abord la clé du parent
ALTER TABLE Emprunt ADD CONSTRAINT fk_emp_lecteur
  FOREIGN KEY (idLect) REFERENCES Lecteur(idLect);                    -- puis la flèche
```

<details><summary>Vérifie-toi : tu ajoutes la clé étrangère d'Emprunt vers Livre avant que Livre ait une clé primaire. Que se passe-t-il, et comment corriger ?</summary>

Oracle refuse (`ORA-02270`), car la flèche n'a rien sur quoi arriver. Ajoute d'abord `pk_livre` sur Livre, puis ajoute de nouveau la clé étrangère.

</details>

Supprimer une contrainte demande son **nom**, sauf la clé primaire, qui est unique par table :

```sql
ALTER TABLE ATELIER DROP CONSTRAINT fk_atel_resp;
ALTER TABLE TACHE   DROP PRIMARY KEY;
ALTER TABLE ARTICLE DROP PRIMARY KEY CASCADE;
```

Si des clés étrangères pointent vers la clé primaire, un simple `DROP PRIMARY KEY` est refusé (`ORA-02273`). `CASCADE` supprime aussi ces clés étrangères.

Si tu n'as pas nommé une contrainte, retrouve son nom :

```sql
SELECT constraint_name, constraint_type
FROM   user_constraints
WHERE  table_name = 'ATELIER';      -- R = clé étrangère
```

**Couper une règle un moment.** `DISABLE` garde la contrainte mais arrête de la vérifier, `ENABLE` la rallume et revérifie toutes les lignes :

```sql
ALTER TABLE ARTICLE DISABLE CONSTRAINT ck_couleur;
ALTER TABLE ARTICLE ENABLE  CONSTRAINT ck_couleur;
```

### Les synonymes

Un **synonyme** est un deuxième nom pour une table. Il ne copie rien : lire `P1`, c'est lire `EMPLOYE`.

```sql
CREATE SYNONYM P1 FOR EMPLOYE;
SELECT * FROM P1;
DROP SYNONYM P1;
```

### DROP TABLE, TRUNCATE et DELETE

```sql
DROP TABLE FACTURATION;
DROP TABLE COMMANDE CASCADE CONSTRAINTS;
```

Un simple `DROP TABLE` est refusé quand une autre table a une clé étrangère qui pointe vers elle (`ORA-02449`). `CASCADE CONSTRAINTS` supprime d'abord ces clés étrangères dans les autres tables, puis supprime la table. Les autres tables gardent leurs lignes ; seul le lien disparaît.

Quand rien ne pointe vers la table, `CASCADE CONSTRAINTS` ne change rien. C'est la réponse à la dernière question du TP 1 : `COMMANDE` est une fille, donc la supprimer laisse `ARTICLE` et `SERVICES` exactement comme elles étaient. Ses propres clés étrangères disparaissent avec elle.

| Commande | Lignes | Structure | Annulable par ROLLBACK |
| --- | --- | --- | --- |
| `DELETE FROM t` | supprimées (toutes, ou celles d'un `WHERE`) | gardée | oui |
| `TRUNCATE TABLE t` | toutes supprimées | gardée | non |
| `DROP TABLE t` | supprimées | supprimée | non |

### Les diapos du chapitre 2, vérifiées dans Oracle

Les diapos donnent les opérations sous la forme « ADD / ADD COLUMN » et « MODIFY / ALTER COLUMN ». Le deuxième mot de chaque paire vient d'autres SGBD. Oracle XE 21c les refuse :

```text
ALTER TABLE employes ADD COLUMN prime NUMBER
ORA-00904: : invalid identifier

ALTER TABLE employes ALTER COLUMN nom VARCHAR2(50)
ORA-01735: invalid ALTER TABLE option
```

En Oracle, écris `ADD (prime NUMBER)` et `MODIFY (nom VARCHAR2(50))`, comme dans les exemples des diapos.

La correction de l'exercice BookStore montre un deuxième piège. Son `CREATE TABLE` crée déjà les clés étrangères avec `REFERENCES`, donc Oracle leur donne lui-même un nom (`SYS_C...`). Les redemander sous les noms voulus par la feuille est refusé :

```text
ALTER TABLE livres ADD CONSTRAINT fk_livres_auteurs FOREIGN KEY (id_auteur) REFERENCES auteurs(id_auteur)
ORA-02275: such a referential constraint already exists in the table
```

Quand une étape suivante demande une clé étrangère nommée, n'écris pas `REFERENCES` dans le `CREATE TABLE`. L'exercice complet est résolu dans Examens, sous « TD 2026, Exercice récapitulatif LDD ».

<details><summary>Vérifie-toi : pourquoi `ALTER TABLE etudiants ADD COLUMN email VARCHAR2(100);` est-il faux en Oracle ?</summary>

Oracle n'a pas de `ADD COLUMN` : il lit `COLUMN` comme le nom de la nouvelle colonne et échoue avec `ORA-00904`. Écris `ALTER TABLE etudiants ADD (email VARCHAR2(100));`.

</details>

### Exemple corrigé : TP 1, exercice 3

**Point de départ.** Après l'exercice 2, les quatre tables ont leurs clés et le check sur la couleur. Supposons que `DESIGNATION` et `INTITULE` soient `VARCHAR2(20)` et `LOCALISATION` `VARCHAR2(20)`. `DESC` te donne les vraies tailles.

```sql
-- 1. DESIGNATION et INTITULE : 10 caractères de plus
ALTER TABLE ARTICLE  MODIFY (DESIGNATION VARCHAR2(30));
ALTER TABLE SERVICES MODIFY (INTITULE    VARCHAR2(30));

-- 2. LOCALISATION : 10 caractères de moins, en coupant d'abord les valeurs longues
UPDATE SERVICES SET LOCALISATION = SUBSTR(LOCALISATION, 1, 10)
WHERE  LENGTH(LOCALISATION) > 10;
ALTER TABLE SERVICES MODIFY (LOCALISATION VARCHAR2(10));

-- 3. une nouvelle colonne (le TP ne donne pas de type, on en choisit un)
ALTER TABLE SERVICES ADD (DIRECTEUR VARCHAR2(20));

-- 4. supprimer LOCALISATION
ALTER TABLE SERVICES DROP COLUMN LOCALISATION;

-- 5. supprimer la clé primaire d'ARTICLE : COMMANDE et FACTURATION pointent vers elle
ALTER TABLE ARTICLE DROP PRIMARY KEY CASCADE;

-- 6. supprimer le check sur la couleur
ALTER TABLE ARTICLE DROP CONSTRAINT ck_couleur;

-- 7. supprimer FACTURATION : rien ne pointe vers elle
DROP TABLE FACTURATION;

-- 8. supprimer COMMANDE avec CASCADE CONSTRAINTS
DROP TABLE COMMANDE CASCADE CONSTRAINTS;
```

La ligne 5 a besoin de `CASCADE` à cause des deux clés étrangères. Sans lui, Oracle répond `ORA-02273`. La ligne 8 n'a aucun effet sur `ARTICLE` et `SERVICES` : aucune table ne pointait vers `COMMANDE`.

<details><summary>Vérifie-toi : le TP 2 demande d'ajouter Etat à MACHINE avec 'VALIDE' par défaut, puis de n'autoriser que 'VALIDE' ou 'NONVALIDE'. Écris les deux commandes.</summary>

```sql
ALTER TABLE MACHINE ADD (Etat VARCHAR2(10) DEFAULT 'VALIDE');
ALTER TABLE MACHINE ADD CONSTRAINT ck_etat CHECK (Etat IN ('VALIDE', 'NONVALIDE'));
```

Les machines existantes reçoivent 'VALIDE', donc le check est accepté tout de suite.

</details>

### Erreurs fréquentes

- Écrire `MODIFY (DESIGNATION + 10)`. `MODIFY` prend le nouveau type complet, comme `VARCHAR2(30)`.
- Réduire une colonne sans couper d'abord les valeurs longues. Oracle refuse avec `ORA-01441`.
- Supprimer une clé primaire ou une table référencée sans `CASCADE` ou `CASCADE CONSTRAINTS`.
- Ajouter une contrainte alors que de mauvaises lignes sont encore dans la table. Corrige d'abord les lignes.
- Confondre `DROP TABLE` (la table disparaît) et `DELETE` (seules les lignes partent).
- Ajouter une clé étrangère avant la clé primaire qu'elle vise. Oracle refuse avec `ORA-02270`, donc ajoute d'abord la clé primaire du parent.
- Écrire `ADD COLUMN` ou `ALTER COLUMN`, comme dans la liste des opérations des diapos. Oracle veut `ADD (...)` et `MODIFY (...)`.
- Ajouter une clé étrangère nommée sur une colonne qui en a déjà une grâce à `REFERENCES`. Oracle refuse avec `ORA-02275`.

### En une phrase

`ALTER TABLE` ajoute, modifie, renomme ou supprime colonnes et contraintes, et Oracle vérifie les lignes déjà là avant d'accepter. `CASCADE` supprime les clés étrangères qui bloqueraient une suppression.

## Learn (beginner)

Cette version part de zéro. Une table est déjà construite, et maintenant tu la changes. Chaque étape enseigne un changement. À la fin, tu résoudras toute la question 2 du TP 2.

### Ce que tu sauras faire

- Ajouter, changer, renommer et supprimer une colonne.
- Ajouter et supprimer une règle (une contrainte) sur une table qui existe déjà.
- Supprimer une table entière, même quand d'autres tables pointent vers elle.
- Savoir pourquoi Oracle dit parfois non, et quoi faire alors.

### Étape 1 : le cadre de chaque changement

Chaque changement commence par les deux mêmes mots et le nom de la table :

```sql
ALTER TABLE MACHINE ... ;
```

`ALTER` veut dire « changer ». Après le nom vient **ce que** tu changes : `ADD`, `MODIFY`, `DROP`, `RENAME`.

Imagine la table comme une armoire. `CREATE TABLE` a construit l'armoire. `ALTER TABLE` ajoute une étagère, élargit une étagère, ou en enlève une. Les affaires dedans restent.

<details><summary>Essaie : quels deux mots commencent un changement de la table EMPLOYE ?</summary>

`ALTER TABLE EMPLOYE`

</details>

### Étape 2 : ADD, une nouvelle colonne

```sql
ALTER TABLE SERVICES ADD (DIRECTEUR VARCHAR2(20));
```

Lis-le : « change SERVICES, ajoute une colonne DIRECTEUR, texte de 20 lettres au plus ». La colonne va à la fin. Les lignes déjà dans la table y reçoivent une valeur **vide** (NULL).

<details><summary>Essaie : ajoute une colonne Telephone, texte de 15 lettres au plus, à EMPLOYE.</summary>

`ALTER TABLE EMPLOYE ADD (Telephone VARCHAR2(15));`

</details>

### Étape 3 : DEFAULT, une valeur donnée automatiquement

Tu peux dire à Oracle quoi mettre dans la nouvelle colonne au lieu de NULL :

```sql
ALTER TABLE MACHINE ADD (Etat VARCHAR2(10) DEFAULT 'VALIDE');
```

Maintenant chaque machine, ancienne ou nouvelle, a `Etat = 'VALIDE'`, sauf si quelqu'un écrit une autre valeur. `DEFAULT` vient juste après le type.

<details><summary>Essaie : ajoute une colonne Pays, texte de 20 lettres au plus, avec 'TUNISIE' par défaut, à SERVICES.</summary>

`ALTER TABLE SERVICES ADD (Pays VARCHAR2(20) DEFAULT 'TUNISIE');`

</details>

### Étape 4 : MODIFY, agrandir une colonne

`MODIFY` donne à la colonne son **nouveau type complet**. Tu ne peux pas écrire « +10 ». Regarde donc d'abord l'ancienne taille :

```sql
DESC ARTICLE;        -- affiche DESIGNATION VARCHAR2(20)
```

Puis écris la nouvelle taille, 20 + 10 = 30 :

```sql
ALTER TABLE ARTICLE MODIFY (DESIGNATION VARCHAR2(30));
```

Agrandir une colonne marche toujours. Rien de ce qu'elle contient n'est perdu.

<details><summary>Essaie : INTITULE est VARCHAR2(25). Agrandis-le de 10 caractères.</summary>

`ALTER TABLE SERVICES MODIFY (INTITULE VARCHAR2(35));`

</details>

### Étape 5 : MODIFY, réduire une colonne

Réduire est dangereux. Supposons que `LOCALISATION` soit `VARCHAR2(20)` et contienne `'SIDI BOUZID CENTRE'` (18 lettres). Tu veux `VARCHAR2(10)`. La valeur ne tient pas.

Oracle **refuse** de la couper à ta place (`ORA-01441`). Tu la coupes donc d'abord toi-même, puis tu réduis :

```sql
UPDATE SERVICES
SET    LOCALISATION = SUBSTR(LOCALISATION, 1, 10)
WHERE  LENGTH(LOCALISATION) > 10;

ALTER TABLE SERVICES MODIFY (LOCALISATION VARCHAR2(10));
```

- `LENGTH(x)` compte les lettres.
- `SUBSTR(x, 1, 10)` garde les lettres 1 à 10.
- Donc `'SIDI BOUZID CENTRE'` devient `'SIDI BOUZI'`.

C'est ce que le TP 1 appelle « prévoir le cas des troncatures » : penser aux valeurs qui seront coupées.

<details><summary>Essaie : pourquoi le WHERE dans l'UPDATE ?</summary>

Pour que seules les valeurs de plus de 10 lettres soient changées. Les courtes restent telles quelles. Sans le WHERE, la commande marche quand même, mais elle réécrit toutes les lignes pour rien.

</details>

### Étape 6 : DROP COLUMN, supprimer une colonne

```sql
ALTER TABLE EMPLOYE DROP COLUMN Grade;
```

La colonne et tout ce qui y était écrit disparaissent. Il n'y a pas de retour en arrière.

<details><summary>Essaie : supprime LOCALISATION de SERVICES.</summary>

`ALTER TABLE SERVICES DROP COLUMN LOCALISATION;`

</details>

### Étape 7 : RENAME, un nouveau nom

Pour une colonne :

```sql
ALTER TABLE EMP RENAME COLUMN COMM TO COMMISSION;
```

Pour la table elle-même :

```sql
ALTER TABLE PRODUIT RENAME TO ARTICLE;
```

Les lignes et les règles restent. Seul le nom change.

<details><summary>Essaie : renomme la colonne NomEmp en Nom dans EMPLOYE.</summary>

`ALTER TABLE EMPLOYE RENAME COLUMN NomEmp TO Nom;`

</details>

### Étape 8 : ADD CONSTRAINT, une nouvelle règle

Tu écris la règle exactement comme dans `CREATE TABLE`, après `ADD CONSTRAINT nom` :

```sql
ALTER TABLE MACHINE ADD CONSTRAINT ck_etat CHECK (Etat IN ('VALIDE', 'NONVALIDE'));
ALTER TABLE TACHE   ADD CONSTRAINT pk_tache PRIMARY KEY (CodEmp, DateJour);
```

**Important :** Oracle vérifie les lignes déjà dans la table. Si une ligne viole la nouvelle règle, toute la commande est refusée. Tu corriges ou supprimes alors cette ligne, et tu recommences.

`NOT NULL` est la seule exception. Il passe par `MODIFY` : `ALTER TABLE EMPLOYE MODIFY (Grade NOT NULL);`.

<details><summary>Essaie : deux articles ont tous les deux NOP = 5. Tu ajoutes la clé primaire sur NOP. Que se passe-t-il ?</summary>

Oracle refuse (`ORA-02437`), car une clé doit être unique. Supprime ou renumérote l'un des deux articles, puis ajoute la clé de nouveau.

</details>

**Quand les tables n'ont aucune clé**, ajoute d'abord toutes les clés primaires, puis les clés étrangères. Une clé étrangère est une flèche, et la flèche a besoin d'une clé à l'autre bout. Dans l'autre ordre, Oracle refuse avec `ORA-02270`.

<details><summary>Essaie : trois tables sans clés, Lecteur, Livre et Emprunt. Emprunt pointe vers les deux autres. Dans quel ordre ajoutes-tu les cinq clés ?</summary>

D'abord les trois clés primaires : Lecteur, Livre, et la clé à deux colonnes d'Emprunt. Ensuite les deux clés étrangères d'Emprunt. Ainsi, chaque clé étrangère trouve une clé primaire à l'autre bout.

</details>

### Étape 9 : DROP CONSTRAINT, supprimer une règle

Tu supprimes une règle par son **nom**. C'est pour ça qu'on nomme les règles.

```sql
ALTER TABLE ATELIER DROP CONSTRAINT fk_atel_resp;
```

La clé primaire a un raccourci, car une table n'en a qu'une :

```sql
ALTER TABLE TACHE DROP PRIMARY KEY;
```

**Quand d'autres tables pointent vers cette clé**, Oracle dit non (`ORA-02273`). Ajoute `CASCADE` : il supprime aussi les clés étrangères qui pointaient vers elle.

```sql
ALTER TABLE ARTICLE DROP PRIMARY KEY CASCADE;
```

<details><summary>Essaie : tu as oublié le nom de la clé étrangère d'ATELIER. Comment le retrouver ?</summary>

```sql
SELECT constraint_name, constraint_type
FROM   user_constraints
WHERE  table_name = 'ATELIER';
```

La clé étrangère est la ligne de type `R`. Écris le nom de la table en majuscules.

</details>

### Étape 10 : DROP TABLE, supprimer une table entière

```sql
DROP TABLE FACTURATION;
```

La table, ses lignes et ses règles disparaissent.

**Quand une autre table pointe vers elle**, Oracle dit non (`ORA-02449`). Ajoute `CASCADE CONSTRAINTS` : il coupe les flèches qui arrivent, puis supprime la table. Les autres tables gardent toutes leurs lignes.

```sql
DROP TABLE SERVICES CASCADE CONSTRAINTS;
```

**`DROP` ou `DELETE` ?** `DELETE FROM t` vide l'armoire. `DROP TABLE t` jette l'armoire.

<details><summary>Essaie : tu supprimes COMMANDE avec CASCADE CONSTRAINTS. Qu'arrive-t-il à ARTICLE et SERVICES ?</summary>

Rien. COMMANDE pointe vers elles, mais rien ne pointe vers COMMANDE, donc il n'y a aucune flèche à couper. Seules COMMANDE et ses propres clés étrangères disparaissent.

</details>

### Étape 11 : un synonyme, un surnom

```sql
CREATE SYNONYM P1 FOR EMPLOYE;
SELECT * FROM P1;      -- affiche les lignes d'EMPLOYE
```

`P1` est un deuxième nom pour la même table, comme un surnom. Rien n'est copié. Supprime-le avec `DROP SYNONYM P1;`.

<details><summary>Essaie : si tu insères une ligne par P1, dans quelle table arrive-t-elle ?</summary>

Dans EMPLOYE. P1 et EMPLOYE sont la même table.

</details>

### Méthode pour l'examen : une liste de changements

1. Lis chaque changement et trouve son mot-clé : ajouter → `ADD`, changer la taille ou le type → `MODIFY`, supprimer → `DROP`, nouveau nom → `RENAME`.
2. Commence chaque ligne par `ALTER TABLE nom`, sauf `DROP TABLE` et `CREATE SYNONYM`.
3. Pour « x caractères de plus » ou « de moins », trouve l'ancienne taille avec `DESC`, puis écris le nouveau type complet.
4. Pour « plus petit », coupe d'abord les valeurs longues avec `UPDATE ... SUBSTR`.
5. Pour une nouvelle règle, demande-toi : les lignes déjà là la respectent-elles ?
6. Pour une suppression, demande-toi : quelque chose pointe-t-il vers ça ? Si oui, ajoute `CASCADE` ou `CASCADE CONSTRAINTS`.
7. Pour « ajouter les clés primaires et étrangères » sur des tables qui n'en ont aucune : toutes les clés primaires d'abord, puis les clés étrangères.
8. Utilise seulement les mots d'Oracle : `ADD (...)`, `MODIFY (...)`, `DROP COLUMN`, `RENAME COLUMN ... TO ...`, `RENAME TO`. Jamais `ADD COLUMN` ni `ALTER COLUMN`.

### Exercice type examen, résolu lentement

**Question (TP 2, question 2).** Sur la base de confection : (a) ajoute Etat à MACHINE, texte de 10 au plus, 'VALIDE' par défaut ; (b) n'autorise que 'VALIDE' ou 'NONVALIDE' dans Etat ; (c) DesProd devient un texte d'exactement 15 ; (d) supprime la clé primaire de TACHE ; (e) remets TACHE dans son état initial ; (f) renomme PRODUIT en ARTICLE ; (g) supprime la clé étrangère d'ATELIER ; (h) crée un synonyme P1 pour EMPLOYE ; (i) supprime la colonne Grade d'EMPLOYE.

**a. Une nouvelle colonne avec un défaut.** Mot-clé `ADD`, avec `DEFAULT`.

```sql
ALTER TABLE MACHINE ADD (Etat VARCHAR2(10) DEFAULT 'VALIDE');
```

**b. Une règle sur cette colonne.** Mot-clé `ADD CONSTRAINT`. Toutes les machines ont 'VALIDE' maintenant, donc les lignes respectent la règle.

```sql
ALTER TABLE MACHINE ADD CONSTRAINT ck_etat CHECK (Etat IN ('VALIDE', 'NONVALIDE'));
```

**c. Un nouveau type.** « Texte d'exactement 15 », c'est `CHAR(15)`. Mot-clé `MODIFY`.

```sql
ALTER TABLE PRODUIT MODIFY (DesProd CHAR(15));
```

Si Oracle refuse de changer le type et la taille d'un coup, fais-le en deux fois : d'abord `MODIFY (DesProd VARCHAR2(15))`, puis `MODIFY (DesProd CHAR(15))`.

**d. Supprimer la clé de TACHE.** Rien ne pointe vers TACHE, donc pas besoin de `CASCADE`.

```sql
ALTER TABLE TACHE DROP PRIMARY KEY;
```

**e. La remettre.** « État initial » veut dire la même clé qu'avant.

```sql
ALTER TABLE TACHE ADD CONSTRAINT pk_tache PRIMARY KEY (CodEmp, DateJour);
```

**f. Un nouveau nom.** Les lignes, les règles et la clé étrangère de TACHE suivent la table.

```sql
ALTER TABLE PRODUIT RENAME TO ARTICLE;
```

**g. Supprimer une règle par son nom.** Dans la leçon 3, on l'a appelée `fk_atel_resp`. Si tu ne l'as pas nommée, cherche-la dans `user_constraints`.

```sql
ALTER TABLE ATELIER DROP CONSTRAINT fk_atel_resp;
```

**h. Un surnom.**

```sql
CREATE SYNONYM P1 FOR EMPLOYE;
```

**i. Supprimer une colonne.** Grade n'avait qu'une règle `NOT NULL`, qui part avec elle.

```sql
ALTER TABLE EMPLOYE DROP COLUMN Grade;
```

### À retenir

- Chaque changement : `ALTER TABLE nom` + `ADD`, `MODIFY`, `DROP` ou `RENAME`.
- `MODIFY` prend le nouveau type complet. Plus grand marche toujours ; plus petit demande `SUBSTR` d'abord.
- Nouvelle règle : `ADD CONSTRAINT nom ...`. Les lignes déjà là doivent la respecter.
- Supprime une règle par son nom, ou avec `DROP PRIMARY KEY`.
- Quelque chose pointe vers elle ? Ajoute `CASCADE` (pour une clé) ou `CASCADE CONSTRAINTS` (pour une table).
- `DELETE` vide une table, `DROP TABLE` la supprime.

## Key points

- `ALTER TABLE t ADD (col type)`, `MODIFY (col type)`, `DROP COLUMN col`.
- `RENAME COLUMN a TO b`, et `ALTER TABLE a RENAME TO b`.
- `ADD CONSTRAINT nom ...` et `DROP CONSTRAINT nom`.
- `DROP PRIMARY KEY CASCADE` supprime aussi les clés étrangères qui en dépendent.
- `DROP TABLE t CASCADE CONSTRAINTS` supprime les clés étrangères qui pointent vers t, puis la table.

## Cards

Q: Que fait `CREATE SYNONYM P1 FOR EMPLOYE;` ?
A: Elle donne à la table EMPLOYE un deuxième nom, P1. Aucune donnée n'est copiée.

Q: Ajouter une colonne à une table ?
A: `ALTER TABLE t ADD (col type);`

Q: Rendre une colonne plus longue ou obligatoire ?
A: `ALTER TABLE t MODIFY (col type [NOT NULL]);`

Q: Renommer une colonne sous Oracle ?
A: `ALTER TABLE t RENAME COLUMN ancien TO nouveau;`

Q: Supprimer une colonne ?
A: `ALTER TABLE t DROP COLUMN col;`

Q: Supprimer une contrainte nommée ?
A: `ALTER TABLE t DROP CONSTRAINT nom;`

Q: Rôle de CASCADE CONSTRAINTS dans DROP TABLE ?
A: Elle supprime les clés étrangères des autres tables qui pointent vers cette table, pour que la suppression réussisse.

Q: Que se passe-t-il si on supprime une table référencée sans gérer les dépendances ?
A: La commande est refusée, parce que d'autres tables dépendent encore d'elle.

Q: DROP TABLE ou DELETE ?
A: DROP TABLE supprime la structure et les lignes. DELETE supprime seulement des lignes.

Q: Tu ajoutes des clés à des tables créées sans aucune clé. Dans quel ordre ?
A: Toutes les clés primaires d'abord, puis les clés étrangères. Une clé étrangère a besoin d'une clé primaire à l'autre bout, sinon Oracle refuse (`ORA-02270`).

Q: Que répond Oracle à `ALTER TABLE employes ADD COLUMN prime NUMBER` ?
A: `ORA-00904: : invalid identifier`. Écris `ALTER TABLE employes ADD (prime NUMBER);`.

Q: Pourquoi `ADD CONSTRAINT fk_livres_auteurs FOREIGN KEY ...` peut-il échouer avec ORA-02275 ?
A: La colonne a déjà cette clé étrangère, créée par `REFERENCES` dans le `CREATE TABLE`. Une colonne ne peut pas recevoir deux fois la même clé étrangère.

## Quiz

### Quelle commande ajoute une colonne ?
- [x] `ALTER TABLE t ADD (col type)`
- [ ] `UPDATE t ADD col`
- [ ] `INSERT INTO t col`
> Ajouter une colonne change la structure, donc on utilise ALTER TABLE.

### Comment renommer la colonne comm en commission ?
- [ ] `RENAME comm TO commission`
- [x] `ALTER TABLE employees RENAME COLUMN comm TO commission`
- [ ] `UPDATE employees SET comm = commission`
> Oracle utilise ALTER TABLE ... RENAME COLUMN ... TO ...

### Pourquoi utiliser CASCADE CONSTRAINTS ?
- [ ] Pour supprimer toutes les lignes
- [x] Pour supprimer une table que d'autres tables référencent
- [ ] Pour renommer une table
> Elle supprime les clés étrangères dépendantes pour que la table puisse être supprimée.

### Pour supprimer une contrainte, il faut :
- [ ] Sa colonne
- [x] Son nom
- [ ] Rien
> `DROP CONSTRAINT nom` a besoin du nom de la contrainte.

## Practice

1. La table `Books(id_book NUMBER, title VARCHAR2(200), author VARCHAR2(100))` doit recevoir une date de publication et une colonne de langue avec la valeur par défaut 'FR'. Écris la commande.
   <details><summary>Solution</summary>

   ```sql
   ALTER TABLE Books
   ADD (publication_date DATE, language VARCHAR2(5) DEFAULT 'FR');
   ```

   </details>
2. Crée la clé étrangère `fk_orders_clients` de `Orders(id_client)` vers `Clients(id_client)`, puis montre comment la supprimer.
   <details><summary>Solution</summary>

   ```sql
   ALTER TABLE Orders ADD CONSTRAINT fk_orders_clients
     FOREIGN KEY (id_client) REFERENCES Clients(id_client);

   ALTER TABLE Orders DROP CONSTRAINT fk_orders_clients;
   ```

   </details>
3. Dans le TP 2, `PrenEmp` d'EMPLOYE est `VARCHAR2(20)`. Raccourcis-la de 5 caractères pour que la commande ne puisse pas échouer, puis rends `NomEmp` obligatoire.
   <details><summary>Solution</summary>

   ```sql
   UPDATE EMPLOYE SET PrenEmp = SUBSTR(PrenEmp, 1, 15)
   WHERE  LENGTH(PrenEmp) > 15;
   ALTER TABLE EMPLOYE MODIFY (PrenEmp VARCHAR2(15));

   UPDATE EMPLOYE SET NomEmp = 'INCONNU' WHERE NomEmp IS NULL;
   ALTER TABLE EMPLOYE MODIFY (NomEmp NOT NULL);
   ```

   Le premier `UPDATE` coupe les prénoms qui ne tiendraient pas en 15. Le deuxième `UPDATE` remplit d'abord les noms vides, sinon `NOT NULL` est refusé.

   </details>
4. Dans le style du DS de 2025. Une bibliothèque gère les lecteurs, les livres et les emprunts. (a) Crée les tables Lecteur(idLect, nom, prenom, ville), Livre(idLivre, titre, nbPages) et Emprunt(idLect, idLivre, duree), sans contraintes. (b) Ajoute les clés primaires et étrangères. (c) Un emprunt dure entre 1 et 30 jours. (d) Ajoute une colonne telephone à Lecteur. (e) Supprime la table Livre à la fin.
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

   Les clés primaires viennent avant les clés étrangères. La clé d'Emprunt a deux colonnes, une ligne par lecteur et par livre, comme Inscription dans le DS de 2025.

   La dernière question est le piège. Emprunt pointe vers Livre, donc un simple `DROP TABLE Livre` est refusé (`ORA-02449`). `CASCADE CONSTRAINTS` supprime d'abord `fk_emp_livre`, et Emprunt garde ses lignes.

   </details>
