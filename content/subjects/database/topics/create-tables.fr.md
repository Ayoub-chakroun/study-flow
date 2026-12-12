---
id: create-tables
title: Créer des tables avec CREATE TABLE
lang: fr
---

## Learn

`CREATE TABLE` construit une table : son nom, ses colonnes, leurs types, et les règles que chaque colonne doit respecter.

```sql
CREATE TABLE Student (
  id    INT PRIMARY KEY,
  name  VARCHAR(50),
  age   INT,
  city  VARCHAR(50)
);
```

Chaque ligne de colonne s'écrit `nom type [DEFAULT valeur] [NULL | NOT NULL] [contrainte]`. Une virgule sépare les colonnes.

### Les principaux types

| Type | Contient | Exemple |
| --- | --- | --- |
| `INT`, `NUMBER(p)` | Des nombres entiers | 42 |
| `NUMBER(p,s)`, `DECIMAL(p,s)` | Des décimaux : p chiffres au total, s après la virgule | `NUMBER(8,3)` contient 12345.678 |
| `FLOAT` | Un nombre à virgule flottante | 3.14 |
| `CHAR(n)` | Du texte de longueur fixe n | `CHAR(1)` pour 'N' |
| `VARCHAR(n)`, `VARCHAR2(n)` | Du texte jusqu'à n caractères | 'Karim' |
| `DATE`, `TIMESTAMP` | Une date, ou une date et une heure | 2026-01-15 |
| `BLOB` | Des données binaires comme une image | une photo |

```mermaid
flowchart LR
  C["CREATE TABLE nom"] --> K1["colonne + type"] --> K2["contraintes"] --> K3["fermeture );"]
```

<p class="caption">Prévois chaque colonne ainsi : nom, type, puis ses règles.</p>

### Les contraintes

| Contrainte | Règle |
| --- | --- |
| `NOT NULL` | La valeur est obligatoire |
| `UNIQUE` | Deux lignes n'ont jamais la même valeur |
| `PRIMARY KEY` | Unique et non nulle, identifie la ligne |
| `FOREIGN KEY ... REFERENCES` | Doit correspondre à une clé d'une autre table |
| `CHECK (condition)` | La condition doit être vraie |

Une contrainte peut s'écrire sur la colonne (contrainte de colonne) ou après toutes les colonnes (contrainte de table). Donne-lui un nom avec `CONSTRAINT nom` pour pouvoir la supprimer plus tard.

```sql
CREATE TABLE Store (
  NumStore NUMBER(6) PRIMARY KEY,
  Address  VARCHAR(30),
  Surface  NUMBER(7,3)
);

CREATE TABLE Product (
  NumProd  NUMBER(6) PRIMARY KEY,
  DesProd  VARCHAR(15) UNIQUE,
  Color    CHAR,
  Weight   NUMBER(8,3),
  QtyStock NUMBER(7,3),
  QtyMin   NUMBER(7,3),
  NumStore NUMBER(6) REFERENCES Store(NumStore),
  CONSTRAINT ck_weight CHECK (Weight >= 0),
  CONSTRAINT ck_qty    CHECK (QtyStock >= QtyMin),
  CONSTRAINT ck_color  CHECK (Color IN ('N', 'G', 'B'))
);
```

Une table dont la clé primaire a plusieurs colonnes a besoin d'une contrainte de table :

```sql
CREATE TABLE OrderLine (
  NumOrder NUMBER(8),
  NumProd  NUMBER(6),
  Qty      NUMBER(7,3),
  CONSTRAINT pk_orderline PRIMARY KEY (NumOrder, NumProd)
);
```

La condition d'un CHECK peut utiliser une comparaison, `BETWEEN a AND b` ou `IN (liste)`.

<details><summary>Vérifie-toi : écris un CHECK pour qu'une quantité reste entre 0 et 1000</summary>

`CONSTRAINT ck_qty CHECK (QtyStock BETWEEN 0 AND 1000)`

</details>

### Erreurs fréquentes

- Créer la table qui a la clé étrangère avant la table vers laquelle elle pointe. Crée d'abord la table parente.
- Utiliser une contrainte de colonne pour une clé de plusieurs colonnes. Il faut une contrainte de table.
- Oublier une virgule entre deux colonnes, ou en laisser une avant la parenthèse fermante.

## Learn (beginner)

### Avant de taper : prévoir la table

Une table ressemble à un formulaire avec des cases. Avant de la construire, décide trois choses pour chaque case : son nom, le genre de valeur qu'elle contient, et les règles qui s'appliquent.

Pour un étudiant : un `id` (un nombre entier, unique), un `name` (du texte), un `age` (un nombre).

### La commande de base

```sql
CREATE TABLE Student (
  id   INT PRIMARY KEY,
  name VARCHAR(50),
  age  INT
);
```

Lis-la depuis le haut. `CREATE TABLE Student` dit ce qu'il faut construire. Entre les parenthèses, chaque ligne est une colonne. On écrit d'abord le nom, puis le type. La dernière colonne n'a pas de virgule après elle.

### Choisir un type

Le type dit à la base ce que la case peut contenir.

- Un nombre entier comme un id : `INT`.
- Un prix avec 3 décimales : `NUMBER(10,3)`. Le premier nombre est le total de chiffres, le second le nombre de chiffres après la virgule.
- Un mot court : `VARCHAR(50)`. Il contient jusqu'à 50 caractères.
- Une seule lettre : `CHAR(1)`.
- Une date de naissance : `DATE`.

`VARCHAR(50)` ressemble à une ligne de cahier qui peut contenir jusqu'à 50 lettres. `CHAR(1)` est un seul carreau pour une lettre.

### Ajouter des règles (contraintes)

Les règles empêchent les mauvaises données d'entrer.

1. `NOT NULL` : la case ne peut pas rester vide.
2. `UNIQUE` : deux lignes ne peuvent pas avoir la même valeur, comme deux produits avec le même nom.
3. `PRIMARY KEY` : unique et non vide. Elle identifie la ligne.
4. `CHECK` : la valeur doit passer un test, comme un poids au moins égal à 0.
5. `REFERENCES` : la valeur doit exister dans une autre table. C'est la clé étrangère.

### Exemple complet : un produit rangé dans un magasin

On a deux tables. Store (le magasin) vient d'abord, car Product (le produit) va pointer vers lui.

```sql
CREATE TABLE Store (
  NumStore NUMBER(6) PRIMARY KEY,
  Address  VARCHAR(30)
);

CREATE TABLE Product (
  NumProd  NUMBER(6) PRIMARY KEY,
  DesProd  VARCHAR(15),
  Weight   NUMBER(8,3),
  NumStore NUMBER(6),
  CONSTRAINT fk_product_store FOREIGN KEY (NumStore) REFERENCES Store(NumStore),
  CONSTRAINT ck_weight CHECK (Weight >= 0)
);
```

1. Store a une clé primaire `NumStore`.
2. Product a sa propre clé primaire `NumProd`.
3. `fk_product_store` dit que le `NumStore` de chaque produit doit être un magasin existant.
4. `ck_weight` refuse un poids négatif.

Remarque qu'on a donné des noms aux contraintes. Un nom permet de retrouver et de supprimer la règle plus tard.

<details><summary>Vérifie-toi : pourquoi faut-il créer Store avant Product ?</summary>

Product pointe vers Store avec une clé étrangère. Une table ne peut pas pointer vers quelque chose qui n'existe pas encore.

</details>

### Une clé faite de deux colonnes

Une ligne de commande est identifiée par la commande et le produit ensemble. Aucun des deux seul n'est unique. On les liste tous les deux dans une contrainte de table :

```sql
CREATE TABLE OrderLine (
  NumOrder NUMBER(8),
  NumProd  NUMBER(6),
  Qty      NUMBER(7,3),
  CONSTRAINT pk_orderline PRIMARY KEY (NumOrder, NumProd)
);
```

### Contrainte de colonne ou de table ?

Une **contrainte de colonne** est sur la même ligne que la colonne. Une **contrainte de table** vient après toutes les colonnes. Elles font le même travail. Seule règle : une clé de plusieurs colonnes doit être une contrainte de table.

### Erreurs des étudiants

- Créer Product avant Store.
- Oublier une virgule entre deux colonnes.
- Écrire une virgule après la dernière colonne.
- Écrire une clé de deux colonnes comme contrainte de colonne.

### En une phrase

CREATE TABLE liste chaque colonne avec son type, et ajoute des contraintes (NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK) pour garder les données valides.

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
