---
id: data-control
title: Contrôler l'accès avec GRANT et REVOKE
lang: fr
---

## Learn

Le LCD (langage de contrôle des données) décide qui peut faire quoi. Il ne change jamais les données. Il change les permissions.

Pourquoi s'en soucier ? Pour protéger les données sensibles, limiter les erreurs des utilisateurs, respecter les droits, et donner à chaque rôle de l'entreprise seulement ce dont il a besoin.

### GRANT

```sql
GRANT privilèges
ON objet
TO utilisateur;
```

Les privilèges sont `ALL` ou une liste parmi `SELECT`, `INSERT`, `UPDATE`, `DELETE`.

```sql
GRANT SELECT ON Employee TO user1;
GRANT INSERT, UPDATE ON Employee TO user2;
GRANT ALL PRIVILEGES ON Employee TO admin;
GRANT SELECT (name, salary) ON Employee TO user3;
GRANT UPDATE (note) ON Registration TO profA;
```

Nommer des colonnes limite le droit à ces colonnes.

### REVOKE

```sql
REVOKE UPDATE ON Employee FROM user2;
REVOKE ALL PRIVILEGES ON Employee FROM user1;
REVOKE UPDATE (note) ON Registration FROM profA;
```

### WITH GRANT OPTION

`GRANT ... WITH GRANT OPTION` permet à l'utilisateur de transmettre le même privilège à d'autres. Cela convient à un administrateur.

```sql
GRANT ALL PRIVILEGES ON Student TO admin WITH GRANT OPTION;
```

```mermaid
flowchart LR
  A[admin] -- "GRANT ... WITH GRANT OPTION" --> B[profA]
  B -- "peut transmettre" --> C[etuB]
```

<p class="caption">Sans WITH GRANT OPTION, la chaîne s'arrête au premier utilisateur.</p>

<details><summary>Vérifie-toi : permets à profA de lire la table Student, et de modifier seulement la colonne note de Registration</summary>

```sql
GRANT SELECT ON Student TO profA;
GRANT UPDATE (note) ON Registration TO profA;
```

</details>

### Utilisateurs et rôles sous Oracle (TP 5)

Les droits sont donnés à des **utilisateurs**. Un nouvel utilisateur ne peut même pas se connecter tant qu'il n'a pas `CREATE SESSION`.

```sql
CREATE USER user1 IDENTIFIED BY password1;
GRANT CREATE SESSION TO user1;
GRANT ALL ON SYSTEM.avion TO user1;
GRANT SELECT ON SYSTEM.pilote TO user1;
CONNECT user1/password1
SELECT * FROM SYSTEM.avion;
```

La table appartient au schéma `SYSTEM`, donc les autres utilisateurs écrivent `SYSTEM.avion`.

Un **rôle** est un ensemble nommé de privilèges. On remplit le rôle une fois, puis on le donne à plusieurs utilisateurs.

```sql
CREATE ROLE voir_base IDENTIFIED BY pass1;
GRANT SELECT ON SYSTEM.pilote TO voir_base;
GRANT SELECT ON SYSTEM.avion TO voir_base;
CREATE USER user3 IDENTIFIED BY password3;
GRANT CREATE SESSION TO user3;
GRANT voir_base TO user3;
-- connecté en tant que user3 :
SET ROLE voir_base IDENTIFIED BY pass1;
```

Un rôle protégé par un mot de passe doit être activé avec `SET ROLE`.

Deux erreurs Oracle à reconnaître :

| Erreur | Signification | Exemple |
| --- | --- | --- |
| **ORA-01031** insufficient privileges | L'utilisateur voit la table mais n'a pas ce droit | user1 insère après `REVOKE INSERT` |
| **ORA-00942** table or view does not exist | L'utilisateur n'a aucun droit, donc la table est invisible | user2 fait un select sur `SYSTEM.pilote` |

### Erreurs fréquentes

- Utiliser `TO` dans un REVOKE. REVOKE utilise `FROM`.
- Accorder `ALL PRIVILEGES` quand un seul droit suffit. Donne le minimum.

## Learn (beginner)

### Les clés d'un immeuble

Imagine la base de données comme un immeuble avec beaucoup de pièces. Le LCD est le système de clés. `GRANT` donne une clé à quelqu'un. `REVOKE` la reprend.

Les données dans les pièces ne changent pas. Seul change qui peut entrer.

### Pourquoi en a-t-on besoin ?

Dans la base d'une université, un étudiant doit voir ses notes mais pas les modifier. Un enseignant peut saisir des notes. L'administrateur peut tout faire. Sans clés, n'importe qui pourrait tout modifier.

### GRANT : donner une clé

```sql
GRANT SELECT ON Employee TO user1;
```

Lis : « autorise user1 à lire la table Employee ». Le modèle est `GRANT quoi ON quelle table TO qui`.

Que peut-on donner ?

- `SELECT` : lire
- `INSERT` : ajouter des lignes
- `UPDATE` : modifier des lignes
- `DELETE` : supprimer des lignes
- `ALL PRIVILEGES` : tout

On peut en donner plusieurs à la fois : `GRANT INSERT, UPDATE ON Employee TO user2;`

### Une clé pour certaines colonnes seulement

```sql
GRANT SELECT (name, salary) ON Employee TO user3;
```

user3 peut maintenant voir les noms et les salaires, mais pas les autres colonnes.

### REVOKE : reprendre la clé

```sql
REVOKE UPDATE ON Employee FROM user2;
```

Le modèle est `REVOKE quoi ON quelle table FROM qui`. Remarque `FROM`, pas `TO`.

### Transmettre les clés

Parfois, la personne qui a la clé peut en donner des copies. Ajoute `WITH GRANT OPTION`.

```sql
GRANT ALL PRIVILEGES ON Student TO admin WITH GRANT OPTION;
```

Maintenant, admin peut accorder les mêmes droits à d'autres.

### Exemple complet : une université

Utilisateurs : admin, profA (enseignant), etuB (étudiant). Tables : Student, Course, Registration(idStu, idCourse, note).

1. Admin reçoit tout et peut le partager :
   `GRANT ALL PRIVILEGES ON Registration TO admin WITH GRANT OPTION;`
2. profA lit la table : `GRANT SELECT ON Registration TO profA;`
3. profA ne peut modifier que la colonne note : `GRANT UPDATE (note) ON Registration TO profA;`
4. Plus tard, on reprend le droit de modification : `REVOKE UPDATE (note) ON Registration FROM profA;`

<details><summary>Vérifie-toi : qu'est-ce qui ne va pas dans REVOKE SELECT ON Employee TO user1 ?</summary>

REVOKE utilise FROM, pas TO. La bonne commande est `REVOKE SELECT ON Employee FROM user1;`

</details>

### Erreurs des étudiants

- Écrire `TO` dans un REVOKE.
- Donner plus de droits que nécessaire.
- Oublier qu'une liste de colonnes limite le droit à ces colonnes.

### En une phrase

GRANT donne des droits sur une table à un utilisateur, REVOKE les reprend, et aucun des deux ne modifie les données elles-mêmes.

## Key points

- Le LCD contrôle les permissions, pas les données.
- `GRANT privilèges ON objet TO utilisateur`. Privilèges : `SELECT`, `INSERT`, `UPDATE`, `DELETE` ou `ALL`.
- `REVOKE privilèges ON objet FROM utilisateur`.
- Une liste de colonnes, comme `SELECT (name, salary)`, limite le droit à ces colonnes.
- `WITH GRANT OPTION` permet à l'utilisateur de transmettre le droit.

## Cards

Q: Quel privilège un nouvel utilisateur Oracle doit-il recevoir avant tout ?
A: `CREATE SESSION`, pour pouvoir se connecter.

Q: Qu'est-ce qu'un rôle ?
A: Un ensemble nommé de privilèges, créé avec `CREATE ROLE`, rempli avec GRANT, puis accordé aux utilisateurs.

Q: Comment un utilisateur active-t-il un rôle protégé par un mot de passe ?
A: `SET ROLE nom_role IDENTIFIED BY mot_de_passe;`

Q: ORA-01031 ou ORA-00942 ?
A: ORA-01031 : privilèges insuffisants sur une table qu'on voit. ORA-00942 : aucun droit, donc la table semble ne pas exister.

Q: Donner à un utilisateur le droit de lire une table ?
A: `GRANT SELECT ON table TO utilisateur;`

Q: Reprendre un droit ?
A: `REVOKE privilège ON table FROM utilisateur;`

Q: Donner le droit de modifier seulement la colonne note ?
A: `GRANT UPDATE (note) ON Registration TO utilisateur;`

Q: Que permet WITH GRANT OPTION ?
A: L'utilisateur peut accorder le même privilège à d'autres utilisateurs.

Q: Privilèges qu'on peut accorder sur une table ?
A: SELECT, INSERT, UPDATE, DELETE, ou ALL PRIVILEGES.

Q: Pourquoi utiliser le LCD ?
A: Pour sécuriser les données, limiter les erreurs, respecter les droits et gérer les rôles.

## Quiz

### Quelle commande retire à un utilisateur le droit de modifier une table ?
- [ ] `GRANT UPDATE ... TO user`
- [x] `REVOKE UPDATE ON table FROM user`
- [ ] `DELETE UPDATE FROM user`
> REVOKE reprend un privilège et utilise FROM.

### Que donne `GRANT SELECT (name, salary) ON Employee TO user3` ?
- [ ] La lecture de toute la table
- [x] La lecture des colonnes name et salary seulement
- [ ] Un droit d'écriture
> La liste de colonnes restreint le privilège.

### GRANT modifie-t-il les lignes d'une table ?
- [ ] Oui
- [x] Non, il ne change que les permissions
- [ ] Seulement pour ALL PRIVILEGES
> Le LCD contrôle qui peut agir. Il ne touche jamais aux données.

## Practice

Utilisateurs : admin, profA, etuB. Tables : `Etudiant(idEtu, nom, niveau)`, `Cours(idCours, intitule, credit)`, `Inscription(idEtu, idCours, note)`.

1. Donne à admin tous les privilèges sur toutes les tables, avec le droit de les transmettre.
   <details><summary>Solution</summary>

   ```sql
   GRANT ALL PRIVILEGES ON Etudiant TO admin WITH GRANT OPTION;
   GRANT ALL PRIVILEGES ON Cours TO admin WITH GRANT OPTION;
   GRANT ALL PRIVILEGES ON Inscription TO admin WITH GRANT OPTION;
   ```

   </details>
2. Permets à profA de lire les trois tables et de modifier seulement note dans Inscription. Puis retire le droit de modification.
   <details><summary>Solution</summary>

   ```sql
   GRANT SELECT ON Etudiant TO profA;
   GRANT SELECT ON Cours TO profA;
   GRANT SELECT ON Inscription TO profA;
   GRANT UPDATE (note) ON Inscription TO profA;

   REVOKE UPDATE (note) ON Inscription FROM profA;
   ```

   </details>
