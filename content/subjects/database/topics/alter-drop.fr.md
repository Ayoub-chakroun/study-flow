---
id: alter-drop
title: Modifier et supprimer des tables (ALTER, DROP)
lang: fr
---

## Learn

Une table reste rarement la même. `ALTER TABLE` modifie sa structure et `DROP TABLE` la supprime. Les deux font partie du LDD : ils changent la structure, pas les lignes.

```mermaid
flowchart TD
  A[ALTER TABLE] --> B[ADD une colonne]
  A --> C[MODIFY type, taille ou null]
  A --> D[RENAME COLUMN ou table]
  A --> E[DROP COLUMN]
  A --> F[ADD ou DROP CONSTRAINT]
```

### Les colonnes

```sql
ALTER TABLE Student ADD (birth_date DATE);
ALTER TABLE Student ADD (sex CHAR(1) DEFAULT 'F' NOT NULL);
ALTER TABLE Client  MODIFY (email VARCHAR2(100) NOT NULL);
ALTER TABLE Employee RENAME COLUMN comm TO commission;
ALTER TABLE Client  DROP COLUMN phone;
```

### Le nom de la table

```sql
ALTER TABLE client_temp RENAME TO client;
```

### Les synonymes

Un **synonyme** est un deuxième nom pour une table. Il ne copie rien.

```sql
CREATE SYNONYM P1 FOR EMPLOYE;
SELECT * FROM P1;      -- lit EMPLOYE
DROP SYNONYM P1;
```

### Les contraintes

```sql
ALTER TABLE Employee ADD CONSTRAINT pk_employee PRIMARY KEY (id_emp);
ALTER TABLE Orders ADD CONSTRAINT fk_orders_client
  FOREIGN KEY (id_client) REFERENCES Client(id_client);
ALTER TABLE Employee ADD CONSTRAINT chk_salary CHECK (salary >= 0);

ALTER TABLE Orders DROP CONSTRAINT fk_orders_client;
ALTER TABLE Shop DROP PRIMARY KEY CASCADE;
```

### DROP TABLE et CASCADE

```sql
DROP TABLE client_tunis;
DROP TABLE client_tunis CASCADE CONSTRAINTS;
```

Si une autre table a une clé étrangère vers celle-ci, un simple `DROP TABLE` échoue. `CASCADE CONSTRAINTS` supprime d'abord ces clés étrangères, puis la table. Les autres tables restent, seul le lien disparaît.

<details><summary>Vérifie-toi : renomme la colonne nom_emp en full_name dans Employee</summary>

`ALTER TABLE Employee RENAME COLUMN nom_emp TO full_name;`

</details>

### Erreurs fréquentes

- Supprimer une table référencée par d'autres tables sans `CASCADE CONSTRAINTS`. La commande est refusée.
- Confondre `DROP TABLE` (la table et ses lignes disparaissent) avec `DELETE` (seulement les lignes).
- Oublier le nom de la contrainte. On ne peut faire `DROP CONSTRAINT` qu'avec le nom, donc nomme-les à la création.

## Learn (beginner)

### Pourquoi modifier une table ?

Tu as construit une table Student. Plus tard, l'école veut aussi les dates de naissance. Tu ne reconstruis pas la table en perdant les données. Tu la modifies avec `ALTER TABLE`.

`ALTER` veut dire « modifier ». C'est comme ajouter une colonne à un registre papier, au lieu d'acheter un nouveau registre.

### Ajouter une colonne

```sql
ALTER TABLE Student ADD (birth_date DATE);
```

Lis : « dans la table Student, ajoute une colonne birth_date de type DATE ». Les étudiants déjà présents reçoivent une valeur vide dans la nouvelle colonne.

Tu peux donner une valeur par défaut. Chaque ligne existante la reçoit alors.

```sql
ALTER TABLE Student ADD (sex CHAR(1) DEFAULT 'F' NOT NULL);
```

### Modifier une colonne

`MODIFY` change le type, la taille ou la règle d'une colonne existante.

```sql
ALTER TABLE Client MODIFY (email VARCHAR2(100) NOT NULL);
```

Cela rend `email` plus long, jusqu'à 100 caractères, et obligatoire.

### Renommer

Renommer une colonne :

```sql
ALTER TABLE Employee RENAME COLUMN comm TO commission;
```

Renommer une table :

```sql
ALTER TABLE client_temp RENAME TO client;
```

### Supprimer une colonne

```sql
ALTER TABLE Client DROP COLUMN phone;
```

La colonne et tout ce qu'elle contenait disparaissent.

### Ajouter et retirer des règles

Imagine les contraintes comme des étiquettes nommées collées sur une table. En ajouter une, c'est `ADD CONSTRAINT`, avec son nom. En retirer une, c'est `DROP CONSTRAINT`, avec ce nom.

```sql
ALTER TABLE Orders ADD CONSTRAINT fk_orders_client
  FOREIGN KEY (id_client) REFERENCES Client(id_client);

ALTER TABLE Orders DROP CONSTRAINT fk_orders_client;
```

C'est pour cela qu'il faut toujours nommer ses contraintes.

### Supprimer une table entière

```sql
DROP TABLE client_tunis;
```

Tout disparaît : la structure et les lignes.

### L'option CASCADE

Imagine qu'Orders pointe vers Client. Tu essaies de supprimer Client. La base refuse : « Orders en a encore besoin ».

```sql
DROP TABLE Client CASCADE CONSTRAINTS;
```

Maintenant la base supprime d'abord les liens qui pointent vers Client, puis la supprime. Orders existe toujours, mais sa clé étrangère vers Client a disparu.

La même idée s'applique à une clé primaire : `ALTER TABLE Shop DROP PRIMARY KEY CASCADE;` supprime aussi les clés étrangères qui en dépendent.

<details><summary>Vérifie-toi : que se passe-t-il si tu fais DROP sur une table référencée par une clé étrangère sans CASCADE CONSTRAINTS ?</summary>

La base refuse la commande, parce qu'une autre table dépend encore d'elle.

</details>

### Erreurs des étudiants

- Confondre `DROP TABLE` (toute la table) avec `DELETE` (seulement les lignes).
- Supprimer une table référencée sans `CASCADE CONSTRAINTS`.
- Ne pas nommer les contraintes, puis ne pas pouvoir les supprimer.

### En une phrase

ALTER TABLE ajoute, modifie, renomme ou supprime des colonnes et des contraintes, et DROP TABLE supprime une table, avec CASCADE CONSTRAINTS pour supprimer les liens vers elle.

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
