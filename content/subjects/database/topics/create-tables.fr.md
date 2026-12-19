---
id: create-tables
title: Créer des tables avec CREATE TABLE
lang: fr
---

## Learn

`CREATE TABLE` construit une table : son nom, ses colonnes, le type de chaque colonne, et les règles que les données doivent respecter. C'est la première commande LDD des TP 1, 2 et 3.

```sql
CREATE TABLE DEPT (
  DEPTNO NUMBER(2)    CONSTRAINT pk_dept PRIMARY KEY,
  DNAME  VARCHAR2(14) NOT NULL,
  LOC    VARCHAR2(13)
);
```

La forme générale est :

```text
CREATE TABLE nom (
  colonne1 type [DEFAULT valeur] [contraintes de colonne],
  colonne2 type [DEFAULT valeur] [contraintes de colonne],
  ...
  [contraintes de table]
);
```

Une virgule sépare les éléments, et il n'y a **pas de virgule** avant la parenthèse fermante. Oracle range les noms de tables et de colonnes en majuscules, quelle que soit la casse tapée. Évite les accents et les espaces dans les noms : écris `Specialite`, pas `Spécialité`.

### Les types Oracle, et comment les TP les décrivent

Les fiches de TP décrivent les types avec des mots. Traduis-les ainsi :

| Le TP dit | Type Oracle | Contient |
| --- | --- | --- |
| numérique de taille 8 | `NUMBER(8)` | un entier de 8 chiffres au plus |
| numérique de taille 7 dont 3 après la virgule | `NUMBER(7,3)` | 7 chiffres en tout, dont 3 après la virgule : jusqu'à 9999,999 |
| caractère de taille 15 | `CHAR(15)` | un texte d'exactement 15 caractères, complété par des espaces |
| caractère variable de taille 10 | `VARCHAR2(10)` | un texte de 10 caractères au plus |
| date | `DATE` | une date (Oracle y range aussi une heure) |

`NUMBER(p,s)` se lit « p chiffres en tout, dont s après la virgule ». Le piège courant : `NUMBER(7,3)` ne peut pas contenir 12345, car 5 chiffres avant la virgule plus 3 après font 8.

`CHAR` contre `VARCHAR2` : un `CHAR(15)` qui contient `'ROBOT'` est rangé comme `'ROBOT'` suivi de 10 espaces. Un `VARCHAR2(15)` ne range que les 5 lettres. Utilise `CHAR` pour des codes de taille fixe, comme un grade d'une lettre `CHAR(1)`, et `VARCHAR2` pour le reste.

D'autres types existent : `INTEGER` (un entier), `FLOAT`, `TIMESTAMP` (date et heure avec fractions de seconde), et `BLOB` ou `CLOB` pour de gros contenus binaires ou texte.

### Les cinq contraintes

| Contrainte | Règle | En contrainte de colonne | En contrainte de table |
| --- | --- | --- | --- |
| `NOT NULL` | une valeur est obligatoire | `NOMEMP VARCHAR2(20) NOT NULL` | impossible |
| `UNIQUE` | pas de doublon | `DESPROD VARCHAR2(10) UNIQUE` | `UNIQUE (DESPROD)` |
| `PRIMARY KEY` | unique et non nulle ; une seule par table | `DEPTNO NUMBER(2) PRIMARY KEY` | `PRIMARY KEY (NOP, NOS)` |
| `FOREIGN KEY` | la valeur existe dans la table parente | `DEPTNO NUMBER(2) REFERENCES DEPT(DEPTNO)` | `FOREIGN KEY (DEPTNO) REFERENCES DEPT(DEPTNO)` |
| `CHECK` | une condition est vraie | `SAL NUMBER(7,2) CHECK (SAL > 0)` | `CHECK (LOSAL <= HISAL)` |

**Contrainte de colonne ou de table ?** Une contrainte de colonne se trouve sur la ligne d'une colonne. Une contrainte de table vient après toutes les colonnes et nomme ses colonnes entre parenthèses. Tu **dois** utiliser une contrainte de table quand la règle touche plusieurs colonnes : une clé primaire composée, ou un `CHECK` qui compare deux colonnes. `NOT NULL` est l'inverse : il n'existe qu'en contrainte de colonne.

**Nomme tes contraintes.** Écris `CONSTRAINT nom` avant la règle :

```sql
CONSTRAINT pk_commande PRIMARY KEY (NOP, NOS)
```

Sans nom, Oracle en invente un comme `SYS_C007123`. Les messages d'erreur deviennent alors difficiles à lire, et pour supprimer la contrainte plus tard il faut d'abord chercher son nom. L'habitude courante est un préfixe selon le genre : `pk_` clé primaire, `fk_` clé étrangère, `uq_` unicité, `ck_` vérification, `nn_` non nul.

**Les conditions CHECK** utilisent les mêmes tests que `WHERE` : comparaisons (`>`, `<=`, `<>`), `BETWEEN a AND b` (bornes comprises) et `IN (liste)`. Un `CHECK` ne peut pas regarder d'autres lignes ni d'autres tables, et ne peut pas appeler `SYSDATE`.

### DEFAULT, et ON DELETE CASCADE

`DEFAULT` donne la valeur que prend une colonne quand un `INSERT` ne la cite pas :

```sql
ETAT VARCHAR2(10) DEFAULT 'VALIDE'
```

`DEFAULT` se place juste après le type, avant les contraintes. Le TP 2 l'utilise en ajoutant une colonne (voir la leçon sur ALTER).

Une clé étrangère peut dire ce qui arrive aux lignes filles quand une ligne parente est supprimée :

| Option | Effet quand la ligne parente est supprimée |
| --- | --- |
| rien d'écrit | la suppression est refusée tant qu'il existe des filles (ORA-02292) |
| `ON DELETE CASCADE` | les filles sont supprimées aussi |
| `ON DELETE SET NULL` | la clé étrangère des filles devient NULL |

```sql
CONSTRAINT fk_emp_dept FOREIGN KEY (DEPTNO) REFERENCES DEPT(DEPTNO) ON DELETE CASCADE
```

Utilise `CASCADE` avec prudence : supprimer un département supprimerait sans prévenir tous ses employés.

### L'ordre de création

Une clé étrangère ne peut pointer que vers une table qui existe déjà, avec une clé primaire ou une colonne unique sur la cible. On crée donc les **parents d'abord**. Pour le TP 3 : `DEPT`, puis `SALGRADE` (elle ne pointe vers rien), puis `EMP`.

`EMP` pointe vers elle-même par `MGR`. C'est permis : la table en cours de création compte déjà comme existante pour sa propre clé étrangère.

Quand deux tables pointent l'une vers l'autre, aucune ne peut être créée en premier avec sa clé étrangère. Crée les deux sans elle, puis ajoute-la avec `ALTER TABLE ... ADD CONSTRAINT`. Le TP 1 utilise la même idée exprès : il crée les tables nues, puis ajoute les clés.

### Vérifier ce que tu as construit

Dans SQL Developer ou SQL Command Line :

```sql
DESC EMP;     -- les colonnes, leurs types et les NOT NULL
SELECT constraint_name, constraint_type
FROM   user_constraints
WHERE  table_name = 'EMP';   -- le nom doit être en majuscules ici
```

Dans `user_constraints`, le genre est une lettre : `P` clé primaire, `R` clé étrangère (référence), `U` unicité, `C` vérification (et `NOT NULL`, qu'Oracle range comme une vérification).

### Les diapos du chapitre 2, vérifiées dans Oracle

Les diapos du chapitre 2 donnent ces types : `INT`, `DECIMAL(p,s)`, `FLOAT`, `CHAR(n)`, `VARCHAR(n)`, `DATE`, `TIMESTAMP`, `BOOLEAN` et `BLOB`. Oracle XE 21c, la version des TP, les accepte tous sauf un, et les transforme en ses propres types. Exécuté avec `DESC` :

| Écrit | `DESC` affiche |
| --- | --- |
| `INT` | `NUMBER(38)` |
| `DECIMAL(6,2)` | `NUMBER(6,2)` |
| `FLOAT` | `FLOAT(126)` |
| `VARCHAR(10)` | `VARCHAR2(10)` |
| `TIMESTAMP` | `TIMESTAMP(6)` |
| `BOOLEAN` | refusé : `ORA-00902: invalid datatype` |

Seul Oracle 23ai accepte `BOOLEAN` comme type de colonne. Pour une colonne oui/non sur XE, écris `CHAR(1)` avec `CHECK (col IN ('O', 'N'))`.

L'exemple `Produit` des diapos grandit d'une règle à la fois.

Les quatre règles sont `Ck1_Produit CHECK (Poids >= 0)`, `Ck2_Produit CHECK (Qte_stk >= Qte_seuil)`, `Ck3_Produit CHECK (Qte_stk between 0 and 1000)`, `Ck4_Produit CHECK (Couleur IN ('N', 'G', 'B'))`. Quatre exemples des diapos ne s'exécutent pas tels quels. Lis-les pour l'idée, mais ne les recopie pas lettre par lettre :

| Diapo | Tel qu'écrit | Réponse d'Oracle | Écris plutôt |
| --- | --- | --- | --- |
| Clé étrangère, solution 1 | `Foreing Key (CodMag)` | `ORA-00907: missing right parenthesis` | `Foreign Key` |
| CHECK, exemples 3 et 4 | `CHECK (Qte_stk >= Qte_seuil)),` | `ORA-00922: missing or invalid option` | une seule `)` après la condition |
| Clé primaire multiple | colonne `Num_cde`, clé `(NumCde, NumProd)` | `ORA-00904: "NUMCDE": invalid identifier` | le même nom aux deux endroits |
| Tout exemple copié du PDF | `‘Salim’` (guillemets typographiques) | `ORA-00911: invalid character` | `'Salim'` (apostrophes droites) |

Les exercices du chapitre 2, résolus et exécutés, sont dans Examens, sous « TD 2026 Chapitre 2, LDD ».

<details><summary>Vérifie-toi : tu déclares `actif BOOLEAN` dans un TP sur Oracle XE. Que se passe-t-il, et qu'écris-tu ?</summary>

Oracle refuse avec `ORA-00902: invalid datatype` : XE 21c n'a pas de type de colonne BOOLEAN. Écris `actif CHAR(1) CHECK (actif IN ('O', 'N'))`.

</details>

### Exemple corrigé : les tables du TP 3

**Énoncé.** Crée `DEPT`, `SALGRADE` et `EMP` avec leurs clés primaires et étrangères et les bons `NULL` et `NOT NULL`.

**Étape 1 : lire les données pour choisir les types.** Les numéros de département ont 2 chiffres, ceux des employés 4. Les noms sont des textes courts. Les salaires n'ont pas plus de 4 chiffres avant la virgule, et peuvent avoir des centimes. `HIREDATE` est une date.

**Étape 2 : décider quelles colonnes peuvent être vides.** KING n'a pas de chef, et la plupart des employés n'ont pas de commission, donc `MGR` et `COMM` doivent accepter NULL. Un nom doit toujours être là : `NOT NULL`.

**Étape 3 : écrire les parents, puis la fille.**

```sql
CREATE TABLE DEPT (
  DEPTNO NUMBER(2)    CONSTRAINT pk_dept PRIMARY KEY,
  DNAME  VARCHAR2(14) NOT NULL,
  LOC    VARCHAR2(13)
);

CREATE TABLE SALGRADE (
  GRADE NUMBER(2) CONSTRAINT pk_salgrade PRIMARY KEY,
  LOSAL NUMBER(7,2),
  HISAL NUMBER(7,2),
  CONSTRAINT ck_salgrade CHECK (LOSAL <= HISAL)
);

CREATE TABLE EMP (
  EMPNO    NUMBER(4)    CONSTRAINT pk_emp PRIMARY KEY,
  ENAME    VARCHAR2(10) NOT NULL,
  JOB      VARCHAR2(9),
  MGR      NUMBER(4),
  HIREDATE DATE,
  SAL      NUMBER(7,2),
  COMM     NUMBER(7,2),
  DEPTNO   NUMBER(2),
  CONSTRAINT fk_emp_mgr  FOREIGN KEY (MGR)    REFERENCES EMP(EMPNO),
  CONSTRAINT fk_emp_dept FOREIGN KEY (DEPTNO) REFERENCES DEPT(DEPTNO)
);
```

Le `CHECK` de `SALGRADE` compare deux colonnes, c'est donc une contrainte de table. Chaque clé étrangère a le **même type** que la clé visée : `MGR` est `NUMBER(4)` comme `EMPNO`, et `DEPTNO` est `NUMBER(2)` dans les deux tables.

<details><summary>Vérifie-toi : écris la contrainte « la superficie d'un atelier est comprise entre 10 et 100 m² » (TP 2).</summary>

`CONSTRAINT ck_superficie CHECK (Superficie BETWEEN 10 AND 100)`. `BETWEEN` inclut les deux bornes, donc 10 et 100 sont permis.

</details>

### Erreurs fréquentes

- Créer une fille avant son parent. La clé étrangère vise alors une table qui n'existe pas (`ORA-00942: table or view does not exist`).
- Écrire une clé composée comme deux contraintes de colonne. Cela déclare deux clés primaires, ce qu'Oracle refuse (`ORA-02260: table can have only one primary key`). Écris `PRIMARY KEY (a, b)` une seule fois.
- Laisser une virgule avant la parenthèse fermante, ou en oublier une entre deux colonnes.
- Donner à une clé étrangère un autre type que la clé qu'elle vise.
- Lire `NUMBER(7,3)` comme « 7 chiffres avant la virgule ».
- Recopier un exemple des diapos lettre par lettre. Trois ont une faute de frappe (`Foreing`, une `)` en trop, `Num_cde` contre `NumCde`), et un texte collé depuis un PDF peut apporter des guillemets typographiques. L'`*` sous l'erreur d'Oracle montre le mot qu'il n'a pas pu lire.

### En une phrase

`CREATE TABLE` liste chaque colonne avec son type et ses règles, et place à la fin les règles sur plusieurs colonnes ; crée les parents avant les tables qui pointent vers eux.

## Learn (beginner)

Cette version part de zéro et construit une table morceau par morceau. À la fin, tu écriras toi-même toute la base du TP 2. Lis une étape, réponds à sa question, puis continue.

### Ce que tu sauras faire

- Écrire un `CREATE TABLE` qu'Oracle accepte du premier coup.
- Traduire les mots d'un TP (« numérique de taille 8 ») en type Oracle.
- Ajouter chacune des cinq contraintes, et savoir où l'écrire.
- Créer les tables dans le bon ordre.

### Étape 1 : le cadre vide

Chaque `CREATE TABLE` a le même cadre. Apprends-le comme une phrase :

```sql
CREATE TABLE ARTICLE (

);
```

- `CREATE TABLE` puis le nom de la table.
- Une parenthèse ouvrante `(`.
- Les colonnes vont dedans, une par ligne.
- Une parenthèse fermante et un point-virgule : `);`.

<details><summary>Essaie : écris le cadre vide d'une table appelée SERVICES.</summary>

```sql
CREATE TABLE SERVICES (

);
```

</details>

### Étape 2 : une colonne = un nom et un type

Chaque ligne de colonne s'écrit **nom, espace, type**. Entre deux colonnes, mets une **virgule**. Après la dernière colonne, **pas de virgule**.

```sql
CREATE TABLE ARTICLE (
  NOP         NUMBER(5),
  DESIGNATION VARCHAR2(20),
  COULEUR     VARCHAR2(10),
  POIDS       NUMBER(6,2)
);
```

Compte les virgules : il y a 3 virgules pour 4 colonnes. La dernière ligne, `POIDS NUMBER(6,2)`, n'en a pas.

<details><summary>Essaie : qu'est-ce qui ne va pas ici ? CREATE TABLE T ( A NUMBER(2), B NUMBER(2), );</summary>

Il y a une virgule après la dernière colonne `B NUMBER(2)`. Après une virgule, Oracle attend une autre colonne, trouve une parenthèse, et s'arrête sur une erreur. Enlève cette dernière virgule.

</details>

### Étape 3 : choisir le type d'après les mots du TP

Les fiches de TP décrivent les types avec des mots. Ce tableau est ton traducteur :

| Le TP dit | Tu écris | Ça veut dire |
| --- | --- | --- |
| numérique de taille 8 | `NUMBER(8)` | un entier, jusqu'à 8 chiffres |
| numérique de taille 7 dont 3 après la virgule | `NUMBER(7,3)` | 7 chiffres en tout, 3 après la virgule |
| caractère variable de taille 10 | `VARCHAR2(10)` | un texte, jusqu'à 10 lettres |
| caractère de taille 15 | `CHAR(15)` | un texte d'exactement 15 lettres |
| date | `DATE` | une date |

**`NUMBER(7,3)`, lentement.** 7 chiffres en tout. 3 d'entre eux après la virgule. Donc 7 − 3 = 4 avant la virgule. La plus grande valeur est `9999.999`.

**`CHAR` ou `VARCHAR2` ?** `VARCHAR2` veut dire « variable » : il ne garde que les lettres que tu donnes. `CHAR` est fixe : il complète avec des espaces. Quand le TP ne dit pas « variable », il veut `CHAR`.

<details><summary>Essaie : le TP dit « Superficie : numérique de taille 7 dont 3 après la virgule ». Peut-elle contenir 85.5 ? Et 12000 ?</summary>

Le type est `NUMBER(7,3)`, donc 4 chiffres au plus avant la virgule. 85.5 tient. 12000 a 5 chiffres avant la virgule, donc il ne tient pas.

</details>

### Étape 4 : NOT NULL, « cette case doit être remplie »

Écris `NOT NULL` après le type :

```sql
GRADE CHAR(1) NOT NULL
```

Maintenant Oracle refuse tout employé sans grade. C'est la règle e du TP 2.

<details><summary>Essaie : écris la colonne NomEmp, texte de 20 lettres au plus, qui doit toujours être remplie.</summary>

`NomEmp VARCHAR2(20) NOT NULL`

</details>

### Étape 5 : PRIMARY KEY, l'identifiant

Quand la clé est **une seule colonne**, écris `PRIMARY KEY` après son type. Donne un nom à la règle avec `CONSTRAINT` :

```sql
NOP NUMBER(5) CONSTRAINT pk_article PRIMARY KEY
```

Lis-le : « colonne NOP, un nombre, et une règle appelée pk_article qui en fait la clé primaire ».

Pourquoi un nom ? Si un jour Oracle refuse une ligne, l'erreur dira `PK_ARTICLE`, et tu sauras tout de suite de quelle règle il s'agit. Utilise `pk_` + le nom de la table.

<details><summary>Essaie : fais de DEPTNO, NUMBER(2), la clé primaire de DEPT, avec une contrainte nommée.</summary>

`DEPTNO NUMBER(2) CONSTRAINT pk_dept PRIMARY KEY`

</details>

### Étape 6 : une clé de deux colonnes va en bas

Quand la clé utilise **deux colonnes**, comme `(NOP, NOS)` dans COMMANDE, tu ne peux pas l'écrire sur la ligne d'une seule colonne. Écris-la **après la dernière colonne**, sur sa propre ligne :

```sql
CREATE TABLE COMMANDE (
  NOP      NUMBER(5),
  NOS      NUMBER(5),
  QUANTITE NUMBER(6),
  CONSTRAINT pk_commande PRIMARY KEY (NOP, NOS)
);
```

Remarque la virgule après `QUANTITE NUMBER(6)` : la ligne de contrainte compte comme un élément de plus dans la liste.

Une règle écrite en bas comme ça est une **contrainte de table**. Une règle écrite sur la ligne d'une colonne est une **contrainte de colonne**.

<details><summary>Essaie : pourquoi ne pas écrire PRIMARY KEY sur la ligne de NOP et encore sur celle de NOS ?</summary>

Cela déclarerait deux clés primaires, et une table n'en a qu'une. Oracle refuse. Le couple est une seule clé, écrite une fois en bas : `PRIMARY KEY (NOP, NOS)`.

</details>

### Étape 7 : FOREIGN KEY, la flèche vers une autre table

Une clé étrangère dit « cette valeur doit exister dans cette autre table ». Deux façons de l'écrire :

Sur la ligne de la colonne :

```sql
NOS NUMBER(5) CONSTRAINT fk_cmd_serv REFERENCES SERVICES(NOS)
```

Ou en bas :

```sql
CONSTRAINT fk_cmd_serv FOREIGN KEY (NOS) REFERENCES SERVICES(NOS)
```

Lis-le : « NOS ici doit être un NOS qui existe dans SERVICES ».

Deux règles :

1. La colonne de clé étrangère a le **même type** que la clé qu'elle vise.
2. La table visée doit **déjà exister**.

<details><summary>Essaie : dans EMP, écris la ligne du bas qui fait pointer DEPTNO vers DEPT.</summary>

`CONSTRAINT fk_emp_dept FOREIGN KEY (DEPTNO) REFERENCES DEPT(DEPTNO)`

</details>

### Étape 8 : CHECK, un test que chaque valeur doit passer

`CHECK` prend une condition entre parenthèses. Trois genres de conditions couvrent les TP :

| La règle dit | Tu écris |
| --- | --- |
| supérieur à zéro | `CHECK (QteStock > 0)` |
| entre 10 et 100 | `CHECK (Superficie BETWEEN 10 AND 100)` |
| une valeur d'une liste | `CHECK (COULEUR IN ('ROUGE', 'VERTE', 'BLEUE', 'JAUNE'))` |

`BETWEEN 10 AND 100` inclut 10 et 100. Les textes de la liste vont entre apostrophes.

Si le test utilise **deux colonnes**, comme `LOSAL <= HISAL`, il doit aller en bas, en contrainte de table.

<details><summary>Essaie : « les catégories possibles sont 1, 2, 3 et 4 » (TP 2). Écris le CHECK.</summary>

`CONSTRAINT ck_cat CHECK (NumCat IN (1, 2, 3, 4))`. Les nombres de la liste n'ont pas d'apostrophes.

</details>

### Étape 9 : UNIQUE, « jamais deux pareils »

`UNIQUE` interdit les doublons dans une colonne qui n'est pas la clé :

```sql
DesProd VARCHAR2(10) CONSTRAINT uq_desprod UNIQUE
```

Maintenant deux produits ne peuvent pas avoir la même désignation. C'est la règle d du TP 2.

**PRIMARY KEY ou UNIQUE ?** Une table a une seule clé primaire, mais peut avoir plusieurs colonnes `UNIQUE`. Une colonne `UNIQUE` peut aussi rester vide ; une clé, jamais.

<details><summary>Essaie : une colonne EMAIL ne doit jamais se répéter, mais ce n'est pas la clé. Quel mot ?</summary>

`UNIQUE`.

</details>

### Étape 10 : l'ordre de création

Une clé étrangère ne peut viser qu'une table qui existe déjà. Donc :

1. D'abord les tables qui ne pointent vers rien (les parents).
2. Ensuite les tables qui pointent vers elles (les filles).

Pour le TP 3 : `DEPT` et `SALGRADE` d'abord, puis `EMP`. Si tu commences par `EMP`, Oracle répond `ORA-00942: table or view does not exist`, car `DEPT` n'est pas encore là.

<details><summary>Essaie : dans quel ordre crées-tu ARTICLE, COMMANDE et SERVICES ?</summary>

ARTICLE et SERVICES d'abord (dans n'importe quel ordre), puis COMMANDE, car COMMANDE pointe vers les deux.

</details>

### Méthode pour l'examen : écrire un CREATE TABLE à partir d'une description

1. Repère les parents et les filles, et décide l'ordre.
2. Pour chaque table, écris le cadre `CREATE TABLE nom ( );`.
3. Une ligne par colonne : nom, type d'après le tableau traducteur.
4. Sur la ligne de la colonne : `NOT NULL`, une `PRIMARY KEY` d'une colonne, `UNIQUE`, un `CHECK` d'une colonne.
5. En bas : une clé de deux colonnes, un `CHECK` sur deux colonnes, et les clés étrangères si tu préfères les mettre là.
6. Nomme chaque règle : `pk_`, `fk_`, `uq_`, `ck_`.
7. Compte les virgules : une entre deux éléments, aucune avant `);`.
8. Relis tes mots-clés (`FOREIGN KEY`, `REFERENCES`, `CONSTRAINT`), vérifie que la clé utilise les noms de colonnes écrits plus haut, et compte les parenthèses de chaque `CHECK`.

### Exercice type examen, résolu lentement

**Question (TP 2, question 1).** Crée les tables de l'usine de confection, avec ces règles : (a) les catégories possibles sont 1, 2, 3 et 4 ; (b) le stock d'un produit est positif et non nul ; (c) la superficie d'un atelier est comprise entre 10 et 100 m² ; (d) deux produits ne peuvent pas avoir la même désignation ; (e) le grade d'un employé ne peut pas être vide. Le responsable d'un atelier est un employé.

**Décision 1 : l'ordre.** `CATEGORIE` et `EMPLOYE` ne pointent vers rien. `PRODUIT` pointe vers `CATEGORIE`. `ATELIER` pointe vers `EMPLOYE` (son responsable). `MACHINE` pointe vers `ATELIER`. `TACHE` pointe vers `EMPLOYE`, `MACHINE` et `PRODUIT`. Donc : CATEGORIE, EMPLOYE, PRODUIT, ATELIER, MACHINE, TACHE.

**Décision 2 : les types.** Traduis chaque description du TP avec le tableau de l'étape 3.

**Décision 3 : la clé de TACHE.** « Chaque jour, chaque employé est affecté à une machine » : une ligne par employé et par jour. La clé est `(CodEmp, DateJour)`.

**Le script.**

```sql
CREATE TABLE CATEGORIE (
  NumCat NUMBER(8)    CONSTRAINT pk_categorie PRIMARY KEY,
  LibCat VARCHAR2(15),
  CONSTRAINT ck_numcat CHECK (NumCat IN (1, 2, 3, 4))            -- règle a
);

CREATE TABLE EMPLOYE (
  CodEmp  VARCHAR2(10) CONSTRAINT pk_employe PRIMARY KEY,
  NomEmp  VARCHAR2(20),
  PrenEmp VARCHAR2(20),
  Grade   CHAR(1)      NOT NULL                                  -- règle e
);

CREATE TABLE PRODUIT (
  NumPROD  NUMBER(8)    CONSTRAINT pk_produit PRIMARY KEY,
  DesProd  VARCHAR2(10) CONSTRAINT uq_desprod UNIQUE,            -- règle d
  QteStock NUMBER(8)    CONSTRAINT ck_qtestock CHECK (QteStock > 0),  -- règle b
  NumCat   NUMBER(8)    CONSTRAINT fk_prod_cat REFERENCES CATEGORIE(NumCat)
);

CREATE TABLE ATELIER (
  CodAtelier NUMBER(8)    CONSTRAINT pk_atelier PRIMARY KEY,
  CodeResp   VARCHAR2(10) CONSTRAINT fk_atel_resp REFERENCES EMPLOYE(CodEmp),
  Superficie NUMBER(7,3)  CONSTRAINT ck_superficie CHECK (Superficie BETWEEN 10 AND 100),  -- règle c
  Specialite VARCHAR2(15)
);

CREATE TABLE MACHINE (
  NumMach    NUMBER(10) CONSTRAINT pk_machine PRIMARY KEY,
  Fonction   CHAR(15),
  CodAtelier NUMBER(8)  CONSTRAINT fk_mach_atel REFERENCES ATELIER(CodAtelier)
);

CREATE TABLE TACHE (
  CodEmp    VARCHAR2(10),
  NumMach   NUMBER(10),
  NumPROD   NUMBER(8),
  DateJour  DATE,
  NbrePiece NUMBER(6),
  CONSTRAINT pk_tache PRIMARY KEY (CodEmp, DateJour),
  CONSTRAINT fk_tache_emp  FOREIGN KEY (CodEmp)  REFERENCES EMPLOYE(CodEmp),
  CONSTRAINT fk_tache_mach FOREIGN KEY (NumMach) REFERENCES MACHINE(NumMach),
  CONSTRAINT fk_tache_prod FOREIGN KEY (NumPROD) REFERENCES PRODUIT(NumPROD)
);
```

**Vérifie chaque règle par rapport à la question.** (a) `ck_numcat`. (b) `ck_qtestock`, avec `> 0` car « positif et non nul » exclut 0. (c) `ck_superficie`. (d) `uq_desprod`. (e) `NOT NULL` sur `Grade`. Chaque clé étrangère a le même type que sa cible : `CodeResp` et `CodEmp` sont tous les deux `VARCHAR2(10)`.

### À retenir

- Cadre : `CREATE TABLE nom ( col type, col type );` sans virgule avant `);`.
- `NUMBER(p,s)` : p chiffres en tout, s après la virgule. `VARCHAR2(n)` : jusqu'à n lettres. `CHAR(n)` : exactement n.
- Sur la ligne d'une colonne : `NOT NULL`, `UNIQUE`, `CHECK`, une `PRIMARY KEY` d'une colonne, `REFERENCES`.
- En bas : une `PRIMARY KEY` de deux colonnes, un `CHECK` sur deux colonnes, `FOREIGN KEY (...) REFERENCES ...`.
- Nomme chaque règle avec `CONSTRAINT`.
- Les parents d'abord, les filles ensuite.

## Key points

- `CREATE TABLE nom (colonne type contraintes, ...)`.
- Types courants : `NUMBER(p,s)`, `INT`, `CHAR(n)`, `VARCHAR(n)`, `DATE`.
- `PRIMARY KEY` signifie unique et non nulle. Une clé de plusieurs colonnes est une contrainte de table.
- `FOREIGN KEY (col) REFERENCES table(col)` relie deux tables. Crée d'abord la table parente.
- `CHECK` peut utiliser une comparaison, `BETWEEN` ou `IN`.
- Nomme tes contraintes avec `CONSTRAINT nom`.

## Cards

Q: Syntaxe pour créer une table ?
A: `CREATE TABLE nom (col1 type [contrainte], col2 type, ...);`

Q: Que signifie `NUMBER(8,3)` ?
A: 8 chiffres au total, dont 3 après la virgule.

Q: Différence entre CHAR(n) et VARCHAR(n) ?
A: CHAR a une longueur fixe de n. VARCHAR est variable, jusqu'à n caractères.

Q: Quelle contrainte interdit les valeurs vides ?
A: `NOT NULL`

Q: Quelle contrainte interdit les doublons sans être la clé ?
A: `UNIQUE`

Q: Syntaxe d'une clé étrangère au niveau colonne ?
A: `col type REFERENCES autre_table(col)`

Q: Syntaxe d'une clé étrangère au niveau table ?
A: `CONSTRAINT nom FOREIGN KEY (col) REFERENCES autre_table(col)`

Q: Une clé primaire de deux colonnes, où l'écrit-on ?
A: En contrainte de table : `CONSTRAINT pk PRIMARY KEY (a, b)`

Q: Trois choses qu'une condition CHECK peut utiliser ?
A: Un opérateur de comparaison, `BETWEEN a AND b`, ou `IN (liste)`.

Q: Quel type des diapos du chapitre 2 Oracle XE 21c refuse-t-il pour une colonne ?
A: `BOOLEAN` (`ORA-00902: invalid datatype`). Utilise `CHAR(1)` avec un `CHECK` sur les lettres permises.

Q: Qu'affiche `DESC` pour une colonne déclarée `INT` dans Oracle ?
A: `NUMBER(38)` : Oracle transforme `INT` en son propre type nombre.

## Quiz

### Quel type stocke le prix d'un produit avec 3 décimales, jusqu'à 10 chiffres ?
- [ ] `CHAR(10)`
- [x] `NUMBER(10,3)`
- [ ] `DATE`
> NUMBER(p,s) a p chiffres au total et s après la virgule.

### Une clé faite de NumOrder et NumProd doit s'écrire :
- [ ] En contrainte de colonne sur NumOrder
- [x] En contrainte de table `PRIMARY KEY (NumOrder, NumProd)`
- [ ] En deux clés primaires séparées
> Une table a une seule clé primaire. Quand elle utilise plusieurs colonnes, elle va dans une contrainte de table.

### Que fait ceci ? `CHECK (Color IN ('N', 'G', 'B'))`
- [x] N'autorise que les couleurs N, G ou B
- [ ] Crée trois colonnes
- [ ] Supprime les autres couleurs
> CHECK refuse toute valeur qui ne vérifie pas la condition.

### Pourquoi créer Store avant Product ?
- [ ] L'ordre alphabétique
- [x] La clé étrangère de Product pointe vers Store
- [ ] Store est plus petite
> Une clé étrangère a besoin que la table référencée existe.

## Practice

1. Crée `University(CodeU, NameU, AddressU, CityU)` et `Professor(CodeP, NameP, Specialty, #CodeU)`, avec les contraintes au niveau colonne.
   <details><summary>Solution</summary>

   ```sql
   CREATE TABLE University (
     CodeU    NUMBER(6) PRIMARY KEY,
     NameU    VARCHAR(50),
     AddressU VARCHAR(100),
     CityU    VARCHAR(50)
   );

   CREATE TABLE Professor (
     CodeP     NUMBER(6) PRIMARY KEY,
     NameP     VARCHAR(50),
     Specialty VARCHAR(50),
     CodeU     NUMBER(6) REFERENCES University(CodeU)
   );
   ```

   University vient en premier parce que Professor y fait référence.

   </details>
2. Ajoute une règle pour qu'une note soit entre 0 et 20 dans une table `Registration(idStudent, idCourse, note)`.
   <details><summary>Solution</summary>

   ```sql
   CONSTRAINT ck_note CHECK (note BETWEEN 0 AND 20)
   ```

   Place-la après les colonnes, ou ajoute-la plus tard avec ALTER TABLE.

   </details>
3. TP 1, après l'exercice 2 : écris les quatre tables de FABRICATION avec toutes leurs clés, et la règle qu'une couleur est ROUGE, VERTE, BLEUE ou JAUNE.
   <details><summary>Solution</summary>

   ```sql
   CREATE TABLE ARTICLE (
     NOP         NUMBER(5)    CONSTRAINT pk_article PRIMARY KEY,
     DESIGNATION VARCHAR2(20),
     COULEUR     VARCHAR2(10),
     POIDS       NUMBER(6,2),
     CONSTRAINT ck_couleur CHECK (COULEUR IN ('ROUGE', 'VERTE', 'BLEUE', 'JAUNE'))
   );

   CREATE TABLE SERVICES (
     NOS          NUMBER(5)    CONSTRAINT pk_services PRIMARY KEY,
     INTITULE     VARCHAR2(20),
     LOCALISATION VARCHAR2(20)
   );

   CREATE TABLE COMMANDE (
     NOP      NUMBER(5),
     NOS      NUMBER(5),
     QUANTITE NUMBER(6),
     CONSTRAINT pk_commande PRIMARY KEY (NOP, NOS),
     CONSTRAINT fk_cmd_art  FOREIGN KEY (NOP) REFERENCES ARTICLE(NOP),
     CONSTRAINT fk_cmd_serv FOREIGN KEY (NOS) REFERENCES SERVICES(NOS)
   );

   CREATE TABLE FACTURATION (
     NOPA     NUMBER(5),
     NOPC     NUMBER(5),
     QUANTITE NUMBER(6),
     CONSTRAINT pk_facturation PRIMARY KEY (NOPA, NOPC),
     CONSTRAINT fk_fact_a FOREIGN KEY (NOPA) REFERENCES ARTICLE(NOP),
     CONSTRAINT fk_fact_c FOREIGN KEY (NOPC) REFERENCES ARTICLE(NOP)
   );
   ```

   ARTICLE et SERVICES viennent d'abord, car les deux autres pointent vers elles. FACTURATION a deux clés étrangères vers la même table, chacune avec son propre nom.

   </details>
