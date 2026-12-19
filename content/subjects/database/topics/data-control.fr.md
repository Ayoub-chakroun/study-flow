---
id: data-control
title: Contrôler l'accès avec GRANT et REVOKE
lang: fr
---

## Learn

Le LCD (Langage de Contrôle de Données) décide **qui peut faire quoi**. Il ne change jamais les lignes d'une table. Il change les permissions.

Pourquoi ? Pour protéger les données sensibles, limiter les dégâts d'une erreur d'un utilisateur, et donner à chaque personne seulement ce dont son travail a besoin. Le TP 5 fait tout cela sur les tables aériennes `PILOTE(idpilote, nom, ville)`, `AVION(idavion, type, capacite, marque)` et `VOL`, qui appartiennent à l'utilisateur `SYSTEM`.

### Les utilisateurs et le droit de se connecter

```sql
CREATE USER user1 IDENTIFIED BY password1;
GRANT CREATE SESSION TO user1;
```

`CREATE USER` crée le compte et son mot de passe. Seul, le compte ne peut même pas se connecter. `CREATE SESSION` est un **privilège système** : le droit de se connecter. Chaque utilisateur du TP 5 le reçoit en premier.

```sql
CONNECT user1/password1
```

`CONNECT` est une commande SQL*Plus, pas du SQL. Elle change l'utilisateur pour les commandes suivantes. C'est très important dans le TP 5 : chaque commande s'exécute avec les droits de l'utilisateur connecté à ce moment-là.

### GRANT : donner un droit sur une table

```sql
GRANT privileges ON objet TO utilisateur_ou_role;
```

Les droits sur une table sont des **privilèges objet** : `SELECT`, `INSERT`, `UPDATE`, `DELETE`, ou `ALL` pour tous.

```sql
GRANT ALL    ON SYSTEM.avion  TO user1;   -- TP 5, Ex 1, Q2
GRANT SELECT ON SYSTEM.pilote TO user1;   -- TP 5, Ex 1, Q3
GRANT INSERT, UPDATE ON SYSTEM.vol TO user2;
```

`SYSTEM.avion` veut dire « la table `avion` du schéma `SYSTEM` ». Les autres utilisateurs doivent aussi écrire le préfixe. Sans lui, Oracle cherche `avion` dans leur propre schéma, ne trouve rien, et répond `ORA-00942`.

### REVOKE : reprendre un droit

```sql
REVOKE privileges ON objet FROM utilisateur_ou_role;
```

`REVOKE` utilise `FROM`, jamais `TO`. On peut reprendre un seul droit et laisser les autres :

```sql
REVOKE INSERT ON SYSTEM.avion FROM user1;   -- TP 5, Ex 1, Q9
```

user1 garde `SELECT`, `UPDATE` et `DELETE` sur `AVION`. Seul `INSERT` a disparu.

**Qui peut reprendre un droit ?** L'utilisateur qui l'a donné, ici `SYSTEM`. user1 ne peut pas le faire, donc dans le TP 5 tu te reconnectes en `SYSTEM` pour la question 9, puis de nouveau en user1 pour la question 10.

### L'exercice 1 comme une chronologie

Suis qui est connecté, puis ce que donne chaque commande :

| Q | Connecté en tant que | Commande | Résultat |
| --- | --- | --- | --- |
| 5 | user1 | `SELECT * FROM SYSTEM.avion;` | les avions sont affichés |
| 6–8 | user1 | `INSERT`, `UPDATE`, `DELETE` de l'avion 10 | chacune marche : user1 a `ALL` |
| 9 | SYSTEM | `REVOKE INSERT ON SYSTEM.avion FROM user1;` | accepté |
| 10 | user1 | `INSERT INTO SYSTEM.avion VALUES (10, 'A321', 200, 'Airbus');` | **ORA-01031** privilèges insuffisants |
| 11 | user1 | `SELECT * FROM SYSTEM.pilote;` | les pilotes sont affichés (droit de Q3) |
| 13 | user2 | `SELECT * FROM SYSTEM.pilote;` | **ORA-00942** table ou vue inexistante |
| 14 | user2 | `DELETE FROM SYSTEM.pilote WHERE UPPER(nom) = 'DUPONT';` | **ORA-00942**, même raison |

Les `VALUES` suivent l'ordre des colonnes de `AVION` : idavion, type, capacite, marque.

### Deux erreurs à distinguer

| Erreur | Ce qu'elle veut dire | Quand |
| --- | --- | --- |
| **ORA-01031** privilèges insuffisants | Tu as un droit sur cette table, mais pas celui-là | user1 insère après le `REVOKE INSERT` |
| **ORA-00942** table ou vue inexistante | Tu n'as aucun droit dessus, donc Oracle la cache | user2 lit `SYSTEM.pilote` |

ORA-00942 ne prouve pas que la table manque. Oracle donne le même message à un utilisateur qui n'a pas le droit de la voir, pour que cet utilisateur ne puisse même pas savoir qu'elle existe.

<details><summary>Vérifie-toi : user2 lance SELECT * FROM avion; sans préfixe, et user2 a SELECT sur SYSTEM.avion. Que se passe-t-il ?</summary>

ORA-00942. Sans le préfixe, Oracle cherche `avion` dans le propre schéma de user2, où il n'y en a pas. Écris `SYSTEM.avion`, ou crée un synonyme comme au TP 2.

</details>

### Des droits sur certaines colonnes seulement

Un droit peut être limité à certaines colonnes :

```sql
GRANT UPDATE (note) ON Inscription TO profA;
```

profA peut changer `note` et rien d'autre dans cette table. Le `GRANT` d'Oracle accepte une liste de colonnes seulement pour `INSERT`, `UPDATE` et `REFERENCES`. Donc `GRANT SELECT (nom, niveau) ON ...`, que montre une diapo du chapitre 4, est refusé avec `ORA-00969: missing ON keyword`. En Oracle, une vue qui montre seulement ces colonnes fait ce travail.

Oracle n'a pas non plus de liste de colonnes dans `REVOKE`. Pour reprendre `UPDATE (note)`, reprends `UPDATE` sur toute la table : `REVOKE UPDATE ON Inscription FROM profA;`. Une liste de colonnes à cet endroit donne `ORA-01750`.

### WITH GRANT OPTION

`GRANT ... WITH GRANT OPTION` permet à l'utilisateur de transmettre le même droit à d'autres. Cela convient à un administrateur.

```sql
GRANT ALL PRIVILEGES ON Etudiant TO admin WITH GRANT OPTION;
```

<figure class="fig">
<svg viewBox="0 0 340 326" role="img" aria-label="Un privilège transmis avec WITH GRANT OPTION">
<rect class="f-a" x="70" y="2" width="200" height="66.25" rx="10"/>
<text class="f-b" x="170" y="29.6">propriétaire</text>
<text class="f-xs" x="170" y="52.7">de la table</text>
<path class="f-line" d="M170,70.25 L170.0,143.2"/>
<polygon class="f-head" points="170.0,151.2 164.0,140.2 176.0,140.2"/>
<rect class="f-y" x="40.7569" y="96.25" width="258.486" height="28" rx="14"/>
<text class="f-c f-s f-yt" x="170" y="115.2">GRANT ... WITH GRANT OPTION</text>
<rect class="f-box" x="70" y="152.25" width="200" height="42.75" rx="10"/>
<text class="f-c f-b" x="170" y="178.9">admin</text>
<path class="f-line" d="M170,197 L170.0,270.0"/>
<polygon class="f-head" points="170.0,278.0 164.0,267.0 176.0,267.0"/>
<rect class="f-y" x="77.8069" y="222" width="184.386" height="30" rx="15"/>
<text class="f-yt" x="170" y="242.6">peut le transmettre</text>
<rect class="f-box" x="70" y="279" width="200" height="42.75" rx="10"/>
<text class="f-c f-b" x="170" y="305.6">profA</text>
</svg>
</figure>

<p class="caption">Sans WITH GRANT OPTION, la chaîne s'arrête au premier utilisateur.</p>

En Oracle, reprendre un privilège objet donné `WITH GRANT OPTION` le reprend aussi à tous ceux à qui cet utilisateur l'a transmis.

### Les rôles : un paquet, beaucoup d'utilisateurs

Avec 30 utilisateurs, donner les mêmes cinq droits 30 fois est long et source d'erreurs. Un **rôle** est un paquet de droits qui porte un nom. Tu le remplis une fois, puis tu le donnes à chaque utilisateur en une ligne.

```sql
-- TP 5, Exercice 2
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

Un rôle se donne avec le même `GRANT`, sans `ON`. `IDENTIFIED BY` met un mot de passe sur le rôle. Dans le TP 5, user3 active le rôle avec ce mot de passe :

```sql
CONNECT user3/password3
SET ROLE voir_base IDENTIFIED BY pass1;
SELECT * FROM SYSTEM.avion;     -- marche : voir_base donne SELECT
```

### Exemple corrigé : TP 5, exercice 2, question 8

**Question.** Connecté en user3, supprimer le pilote MARTIN. Donner le résultat et l'expliquer.

**Étape 1 : qu'a user3 ?** `CREATE SESSION`, et le rôle `voir_base`, activé avec `SET ROLE`. `voir_base` contient `SELECT` sur `PILOTE`, `AVION` et `VOL`.

**Étape 2 : de quoi la commande a-t-elle besoin ?** `DELETE FROM SYSTEM.pilote WHERE UPPER(nom) = 'MARTIN';` demande `DELETE` sur `PILOTE`.

**Étape 3 : comparer.** `DELETE` est dans `modif_supp_base`, et ce rôle n'a jamais été donné à user3.

**Étape 4 : quelle erreur ?** user3 voit `PILOTE` (grâce à `SELECT`), donc ce n'est pas ORA-00942. C'est **ORA-01031 : privilèges insuffisants**.

**Correction, connecté en SYSTEM :** `GRANT modif_supp_base TO user3;`. Ensuite user3 l'active avec `SET ROLE modif_supp_base IDENTIFIED BY pass2;`.

`UPPER(nom)` fait marcher le test que le nom soit stocké en `Martin` ou en `MARTIN`.

### Erreurs fréquentes

- Oublier `GRANT CREATE SESSION` : le nouvel utilisateur ne peut pas se connecter.
- Écrire `REVOKE ... TO`. `REVOKE` utilise `FROM`.
- Oublier le préfixe `SYSTEM.`, ce qui donne ORA-00942 même avec le droit.
- Lancer un `REVOKE` en étant connecté avec l'utilisateur qui a reçu le droit.
- Lire ORA-00942 comme « la table n'existe pas ». Souvent, l'utilisateur n'a juste aucun droit dessus.
- Donner `ALL` quand un seul droit suffit. Donne le minimum.
- Recopier `REVOKE UPDATE (note) ON Inscription FROM profA` depuis la correction LCD. Oracle refuse une liste de colonnes dans `REVOKE` (`ORA-01750`) ; écris `REVOKE UPDATE ON Inscription FROM profA`.
- Écrire `GRANT SELECT (nom, salaire) ...`, comme une diapo du chapitre 4. Oracle répond `ORA-00969: missing ON keyword` ; donne plutôt une vue.

### En une phrase

`CREATE USER` plus `CREATE SESSION` crée un compte qui peut se connecter, `GRANT ... ON ... TO` donne des droits et `REVOKE ... ON ... FROM` les reprend. Un rôle regroupe des droits pour les donner en une fois.

## Learn (beginner)

Cette version part de zéro. Imagine la base de données comme un bâtiment, et chaque table comme une pièce. Certaines personnes peuvent seulement regarder dans une pièce. D'autres peuvent aussi déplacer des choses. La plupart ne peuvent pas entrer du tout.

Les commandes de cette leçon distribuent les clés et les reprennent. Le TP 5 le fait sur les tables aériennes `PILOTE`, `AVION` et `VOL`, qui appartiennent à l'utilisateur `SYSTEM`.

### Ce que tu sauras faire

- Créer un utilisateur qui peut se connecter.
- Donner à un utilisateur un droit sur une table, et le reprendre.
- Dire ce qui se passe, et quelle erreur apparaît, quand un utilisateur essaie quelque chose.
- Mettre des droits dans un rôle, et donner le rôle à un utilisateur.
- Répondre aux questions du TP 5 « précisez le résultat et justifiez ».

### Étape 1 : créer un utilisateur

```sql
CREATE USER user1 IDENTIFIED BY password1;
```

Cela crée un compte appelé `user1` avec le mot de passe `password1`. Mais le compte ne peut pas encore se connecter. Il n'a aucune clé, même pas celle de la porte d'entrée.

<details><summary>Essaie : crée user2 avec le mot de passe password2.</summary>

```sql
CREATE USER user2 IDENTIFIED BY password2;
```

</details>

### Étape 2 : la clé de la porte d'entrée

```sql
GRANT CREATE SESSION TO user1;
```

`CREATE SESSION` est le droit de se connecter. Sans lui, l'utilisateur ne peut pas se connecter du tout. Dans le TP 5, chaque nouvel utilisateur le reçoit juste après `CREATE USER`.

Ensuite, tu peux devenir cet utilisateur :

```sql
CONNECT user1/password1
```

À partir de là, chaque commande s'exécute **en tant que user1**, avec seulement les clés de user1. Sache toujours qui est connecté : la réponse à chaque question en dépend.

<details><summary>Essaie : user2 a été créé mais n'a jamais reçu CREATE SESSION. Que se passe-t-il avec CONNECT user2/password2 ?</summary>

La connexion est refusée. user2 n'a pas le droit de se connecter.

</details>

### Étape 3 : GRANT donne la clé d'une pièce

```sql
GRANT ALL    ON SYSTEM.avion  TO user1;
GRANT SELECT ON SYSTEM.pilote TO user1;
```

Lis-le comme : « donne ce droit, sur cette table, à cet utilisateur ».

| Droit | Permet à l'utilisateur de |
| --- | --- |
| `SELECT` | lire les lignes |
| `INSERT` | ajouter des lignes |
| `UPDATE` | modifier des lignes |
| `DELETE` | supprimer des lignes |
| `ALL` | les quatre |

`SYSTEM.avion` veut dire « la table `avion` qui appartient à `SYSTEM` ». Les tables sont à SYSTEM, donc chaque autre utilisateur doit écrire `SYSTEM.` devant.

<details><summary>Essaie : permets à user2 de lire et d'ajouter des vols, rien de plus.</summary>

```sql
GRANT SELECT, INSERT ON SYSTEM.vol TO user2;
```

</details>

### Étape 4 : REVOKE reprend une clé

```sql
REVOKE INSERT ON SYSTEM.avion FROM user1;
```

Lis-le comme : « reprends ce droit, sur cette table, à cet utilisateur ». Remarque le mot **FROM**. `GRANT` donne **TO**, `REVOKE` reprend **FROM**.

user1 avait `ALL`. Maintenant user1 a `SELECT`, `UPDATE` et `DELETE`, mais plus `INSERT`.

Seul celui qui a donné la clé peut la reprendre. Ici, c'est `SYSTEM`. Donc dans le TP 5, tu te connectes en `SYSTEM` pour lancer ce `REVOKE`, puis de nouveau en user1 pour la question suivante.

<details><summary>Essaie : écris la commande qui reprend DELETE sur SYSTEM.pilote à user2.</summary>

```sql
REVOKE DELETE ON SYSTEM.pilote FROM user2;
```

</details>

### Étape 5 : les deux erreurs

Quand un utilisateur essaie quelque chose sans la bonne clé, Oracle refuse avec l'une de deux erreurs. Apprends à les distinguer, car le TP 5 demande de justifier chaque résultat.

| Erreur | En mots simples | Exemple |
| --- | --- | --- |
| **ORA-01031** privilèges insuffisants | « Tu vois cette pièce, mais tu n'as pas cette clé. » | user1 insère un avion après avoir perdu `INSERT` |
| **ORA-00942** table ou vue inexistante | « Pour toi, cette pièce n'existe pas. » | user2, sans aucun droit sur `PILOTE`, la lit |

La deuxième est un piège : la table existe. Oracle la cache à quelqu'un qui n'a aucun droit dessus.

<details><summary>Essaie : user1 a SELECT sur SYSTEM.pilote, et rien d'autre dessus. user1 essaie DELETE FROM SYSTEM.pilote. Quelle erreur ?</summary>

ORA-01031. user1 voit `PILOTE` (grâce à `SELECT`), mais n'a pas la clé `DELETE`.

</details>

### Étape 6 : les rôles, un trousseau de clés

Donner les mêmes cinq clés à 30 utilisateurs, un par un, est long et source d'erreurs. Un **rôle** est un trousseau qui porte un nom. Tu mets les clés sur le trousseau une fois. Ensuite, tu donnes tout le trousseau à un utilisateur en une ligne.

```sql
CREATE ROLE voir_base IDENTIFIED BY pass1;      -- un trousseau vide, avec un mot de passe

GRANT SELECT ON SYSTEM.pilote TO voir_base;     -- mettre des clés sur le trousseau
GRANT SELECT ON SYSTEM.avion  TO voir_base;
GRANT SELECT ON SYSTEM.vol    TO voir_base;

CREATE USER user3 IDENTIFIED BY password3;
GRANT CREATE SESSION TO user3;
GRANT voir_base TO user3;                       -- donner le trousseau à user3
```

Donner un rôle utilise le même `GRANT`, mais sans `ON`, car un rôle n'est pas une table.

Le rôle a un mot de passe, `pass1`. Dans le TP 5, user3 active le trousseau avec :

```sql
CONNECT user3/password3
SET ROLE voir_base IDENTIFIED BY pass1;
SELECT * FROM SYSTEM.avion;    -- marche
```

<details><summary>Essaie : voir_base contient seulement SELECT. user3 peut-il changer la ville d'un pilote ?</summary>

Non. Modifier demande `UPDATE`, et le trousseau n'a que des clés `SELECT`. user3 reçoit ORA-01031.

</details>

### Méthode pour l'examen : « précisez le résultat et justifiez »

1. Qui est connecté maintenant ? Regarde le dernier `CONNECT`.
2. De quel droit la commande a-t-elle besoin ? `SELECT` pour lire, `INSERT` pour ajouter, `UPDATE` pour modifier, `DELETE` pour supprimer.
3. Liste les droits de cet utilisateur, question par question : chaque `GRANT` ajoute, chaque `REVOKE` enlève, chaque rôle ajoute ce qu'il y a sur son trousseau.
4. L'utilisateur a le droit ? La commande marche : dis ce qu'elle fait (« 1 ligne créée »).
5. Non, mais un autre droit sur cette table ? **ORA-01031**, privilèges insuffisants.
6. Aucun droit sur cette table ? **ORA-00942**, table ou vue inexistante.
7. Écris une phrase de justification qui cite la question où le droit a été donné ou repris.
8. Des colonnes entre parenthèses seulement après `UPDATE`, `INSERT` ou `REFERENCES` dans un `GRANT`. Jamais après `SELECT`, et jamais dans un `REVOKE` : utilise une vue, ou retire le droit sur toute la table.

### Exercice type examen, résolu lentement

**Question (TP 5, exercice 1, questions 10 à 13).** Après la question 9, donne le résultat de chaque commande.

- Q10, en user1 : `INSERT INTO SYSTEM.avion VALUES (10, 'A321', 200, 'Airbus');`
- Q11, en user1 : `SELECT * FROM SYSTEM.pilote;`
- Q12 et Q13 : `CONNECT user2/password2`, puis `SELECT * FROM SYSTEM.pilote;`

**Liste les droits de user1.** Q2 a donné `ALL` sur `AVION`. Q3 a donné `SELECT` sur `PILOTE`. Q9 a repris `INSERT` sur `AVION`. Donc : `AVION` avec `SELECT`, `UPDATE`, `DELETE` ; `PILOTE` avec `SELECT`.

**Q10.** Insérer demande `INSERT` sur `AVION`. user1 l'a perdu en Q9 mais a encore d'autres droits sur `AVION`. Résultat : **ORA-01031**, privilèges insuffisants, car le droit `INSERT` a été repris à la question 9.

**Q11.** Lire demande `SELECT` sur `PILOTE`. user1 l'a depuis Q3. Résultat : les pilotes sont affichés.

**Liste les droits de user2.** Q1 a donné `CREATE SESSION`. Rien d'autre.

**Q12.** user2 peut se connecter. Résultat : connecté.

**Q13.** Lire demande `SELECT` sur `PILOTE`. user2 n'a aucun droit dessus. Résultat : **ORA-00942**, table ou vue inexistante, car user2 n'a aucun droit sur `PILOTE`, donc la table est invisible pour user2.

### À retenir

- `CREATE USER ... IDENTIFIED BY ...`, puis `GRANT CREATE SESSION`, sinon l'utilisateur ne peut pas se connecter.
- `GRANT droit ON table TO utilisateur`. `REVOKE droit ON table FROM utilisateur`.
- Écris `SYSTEM.table` pour une table qui appartient à `SYSTEM`.
- Seul celui qui a donné un droit peut le reprendre : reconnecte-toi en `SYSTEM`.
- ORA-01031 : un droit sur la table, mais pas celui-là. ORA-00942 : aucun droit.
- Un rôle est un trousseau : `CREATE ROLE`, remplis-le avec `GRANT`, donne-le avec `GRANT role TO utilisateur`, active-le avec `SET ROLE`.

## Key points

- Le LCD contrôle les permissions, pas les données.
- `GRANT privilèges ON objet TO utilisateur`. Privilèges : `SELECT`, `INSERT`, `UPDATE`, `DELETE` ou `ALL`.
- `REVOKE privilèges ON objet FROM utilisateur`.
- Une liste de colonnes, comme `UPDATE (note)`, limite le droit à ces colonnes. Oracle l'accepte seulement après `INSERT`, `UPDATE` et `REFERENCES`, et jamais dans `REVOKE`.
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

Q: Comment retirer `UPDATE (note) ON Inscription` à profA en Oracle ?
A: `REVOKE UPDATE ON Inscription FROM profA;`. Une liste de colonnes dans `REVOKE` donne `ORA-01750`.

Q: Comment laisser profA voir les étudiants inscrits mais pas les notes ?
A: Crée une vue sans `note` (`CREATE VIEW InscriptionsSansNotes AS SELECT idEtu, idCours FROM Inscription;`), accorde `SELECT` sur la vue, et retire `SELECT` sur Inscription.

## Quiz

### Quelle commande retire à un utilisateur le droit de modifier une table ?
- [ ] `GRANT UPDATE ... TO user`
- [x] `REVOKE UPDATE ON table FROM user`
- [ ] `DELETE UPDATE FROM user`
> REVOKE reprend un privilège et utilise FROM.

### Que donne `GRANT UPDATE (SAL) ON EMP TO user3` ?
- [ ] Le droit de modifier toutes les colonnes d'EMP
- [x] Le droit de modifier la colonne SAL seulement
- [ ] La lecture d'EMP
> La liste de colonnes limite UPDATE à SAL. Oracle accepte une liste de colonnes pour INSERT, UPDATE et REFERENCES, pas pour SELECT.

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

   REVOKE UPDATE ON Inscription FROM profA;   -- Oracle n'accepte pas de liste de colonnes dans REVOKE
   ```

   </details>
3. Sur les tables du TP 5 qui appartiennent à `SYSTEM` : crée user4 (mot de passe `password4`), qui peut se connecter, lire `VOL` et modifier des lignes de `VOL`. Ensuite, connecté en user4, donne le résultat de `DELETE FROM SYSTEM.vol WHERE idvol = 1;` et de `SELECT * FROM SYSTEM.avion;`.
   <details><summary>Solution</summary>

   ```sql
   -- connecté en SYSTEM
   CREATE USER user4 IDENTIFIED BY password4;
   GRANT CREATE SESSION TO user4;
   GRANT SELECT, UPDATE ON SYSTEM.vol TO user4;

   CONNECT user4/password4
   DELETE FROM SYSTEM.vol WHERE idvol = 1;   -- ORA-01031
   SELECT * FROM SYSTEM.avion;               -- ORA-00942
   ```

   Le `DELETE` donne ORA-01031 : user4 a des droits sur `VOL` (`SELECT`, `UPDATE`), mais pas `DELETE`. Le `SELECT` donne ORA-00942 : user4 n'a aucun droit sur `AVION`, donc la table est invisible pour user4.

   </details>
