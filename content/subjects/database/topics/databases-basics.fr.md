---
id: databases-basics
title: "Qu'est-ce qu'une base de données, et les trois langages de SQL"
lang: fr
---

## Learn

Une **base de données** est un ensemble de données organisées et stockées de façon permanente, pour que plusieurs utilisateurs puissent les lire et les modifier en même temps, en toute sécurité. Un **SGBD** (système de gestion de bases de données) est le logiciel qui s'en occupe. Oracle est le SGBD utilisé dans ce cours.

Une donnée est brute : `20`, `Tunis`, `350.5`. Une information est une donnée avec un sens : « Salim habite à Tunis et doit 350.5 ». Une base de données stocke des données pour qu'on puisse les retransformer en information.

### Pourquoi ne pas simplement utiliser des fichiers ?

Des fichiers séparés entraînent des données répétées, des erreurs quand une copie change et pas l'autre, et des programmes liés à un format de fichier. Un SGBD règle cela avec un seul stockage partagé.

| Objectif d'un SGBD | Signification |
| --- | --- |
| Pas de redondance | Chaque fait est stocké une seule fois |
| Cohérence | Des règles comme `age > 0` sont toujours respectées |
| Partage | Plusieurs utilisateurs travaillent sur les mêmes données en même temps |
| Sécurité après une panne | La base revient dans un état correct |
| Confidentialité | Chaque utilisateur n'a que les droits dont il a besoin |

### Trois langages en un : SQL

SQL (Structured Query Language) est le langage qu'on utilise pour parler à un SGBD relationnel. Il est **non procédural** : on dit quel résultat on veut, pas comment le calculer. Ses commandes se répartissent en trois groupes.

```mermaid
flowchart LR
  SQL[SQL] --> DDL["LDD : définir la structure<br/>CREATE, ALTER, DROP"]
  SQL --> DML["LMD : manipuler les données<br/>SELECT, INSERT, UPDATE, DELETE"]
  SQL --> DCL["LCD : contrôler l'accès<br/>GRANT, REVOKE"]
```

<p class="caption">Le LDD construit les étagères, le LMD y range les choses, le LCD décide qui a la clé.</p>

Oracle ajoute **PL/SQL**, un langage de programmation avec boucles, conditions et gestion des erreurs, qui s'exécute dans la base.

<details><summary>Vérifie-toi : à quel groupe appartient UPDATE ?</summary>

Au LMD (DML). Il modifie les données d'une table, pas sa structure.

</details>

### Erreurs fréquentes

- Confondre LDD et LMD. `ALTER TABLE` change la structure (LDD). `UPDATE` change les lignes (LMD).
- Croire que donnée et information sont la même chose. L'information, c'est la donnée plus le sens.

## Learn (beginner)

### Pense à un bureau de scolarité

Imagine un bureau de scolarité avec des registres papier : un pour les étudiants, un pour les cours. Deux enseignants gardent chacun leur propre copie de la liste des étudiants. Une copie reçoit une nouvelle adresse, l'autre non. Maintenant personne ne sait laquelle est juste.

Une **base de données** règle ce problème. Il y a une seule liste, gardée à un seul endroit, et tout le monde l'utilise.

### Donnée et information

Une donnée est un fait brut, comme `350.5`. Seule, elle ne dit rien. Des dinars, des kilos ou une note ?

Une information est une donnée avec son sens : « le solde du client 1 est de 350.5 dinars ». On l'écrit : information = donnée + sens.

### Qu'est-ce qu'un SGBD ?

La base de données, ce sont les données stockées. Le **SGBD** est le programme qui les gère. Il permet de créer la base, de modifier son contenu, et de décider qui peut voir quoi.

Exemples : Oracle, MySQL, PostgreSQL, SQL Server, Access. Dans ce cours, on utilise Oracle.

### Qu'attend-on d'un SGBD ?

Reprends le bureau de scolarité.

1. **Pas de données répétées.** Une adresse, stockée une fois.
2. **Cohérence.** Une note doit être entre 0 et 20. Le SGBD refuse tout le reste.
3. **Partage.** L'enseignant et la secrétaire peuvent travailler en même temps.
4. **Sécurité.** Si le courant coupe, rien ne reste à moitié écrit.
5. **Confidentialité.** Un étudiant peut voir ses notes, mais pas les modifier.

### SQL a trois rôles

SQL est le langage qu'on tape pour parler à la base. On dit ce qu'on veut, comme quand on commande au restaurant. On n'explique pas comment le cuisiner.

Ses commandes sont réparties en trois groupes, un par rôle :

| Rôle | Nom | Commandes | Comparaison avec le bureau |
| --- | --- | --- | --- |
| Construire la structure | LDD (DDL) | CREATE, ALTER, DROP | Acheter le registre et tracer ses colonnes |
| Travailler sur les données | LMD (DML) | SELECT, INSERT, UPDATE, DELETE | Écrire, corriger et lire les lignes |
| Contrôler l'accès | LCD (DCL) | GRANT, REVOKE | Distribuer et reprendre les clés |

```mermaid
flowchart LR
  SQL[SQL] --> DDL["LDD<br/>CREATE, ALTER, DROP"]
  SQL --> DML["LMD<br/>SELECT, INSERT, UPDATE, DELETE"]
  SQL --> DCL["LCD<br/>GRANT, REVOKE"]
```

<details><summary>Vérifie-toi : tu veux ajouter une nouvelle colonne « email » à une table. LDD ou LMD ?</summary>

LDD. Tu changes la structure, donc tu utilises ALTER TABLE.

</details>

### PL/SQL

SQL seul ne sait ni faire de boucles ni prendre de décisions. Oracle ajoute **PL/SQL**, un petit langage de programmation qui s'exécute dans la base. Tu le rencontres dans les deux dernières leçons.

### Erreurs des étudiants

- Dire « LMD » quand on veut dire « LDD ». La structure, c'est le LDD. Les lignes, c'est le LMD.
- Dire que donnée et information sont la même chose.

### En une phrase

Un SGBD stocke les données une seule fois, en sécurité, pour plusieurs utilisateurs, et SQL lui parle avec trois groupes de commandes : LDD, LMD et LCD.

## Key points

- Une base de données est un ensemble de données organisées, permanentes et partagées. Un SGBD la gère.
- L'information, c'est la donnée plus le sens.
- Un SGBD évite les données répétées, garde les données cohérentes, permet le partage, résiste aux pannes et protège l'accès.
- SQL est non procédural : on demande un résultat, pas les étapes.
- Le LDD définit la structure (CREATE, ALTER, DROP), le LMD manipule les données (SELECT, INSERT, UPDATE, DELETE), le LCD contrôle l'accès (GRANT, REVOKE).
- PL/SQL est le langage de programmation d'Oracle dans la base.

## Cards

Q: Qu'est-ce qu'un SGBD ?
A: Un logiciel qui crée une base de données, manipule ses données et contrôle l'accès.

Q: Donnée ou information ?
A: L'information, c'est la donnée plus le sens.

Q: Que signifie LDD (DDL), et ses commandes ?
A: Langage de définition des données : CREATE, ALTER, DROP.

Q: Que signifie LMD (DML), et ses commandes ?
A: Langage de manipulation des données : SELECT, INSERT, UPDATE, DELETE.

Q: Que signifie LCD (DCL), et ses commandes ?
A: Langage de contrôle des données : GRANT, REVOKE.

Q: Pourquoi dit-on que SQL est non procédural ?
A: On décrit le résultat voulu, pas les étapes pour l'obtenir.

Q: Cite trois objectifs d'un SGBD.
A: Pas de données répétées, cohérence, partage entre utilisateurs. Aussi la sécurité après une panne et la confidentialité.

Q: Qu'est-ce que PL/SQL ?
A: Le langage procédural d'Oracle, avec variables, boucles, conditions et exceptions.

## Quiz

### Quelle commande fait partie du LDD ?
- [ ] SELECT
- [x] CREATE
- [ ] GRANT
> CREATE définit la structure. SELECT est du LMD et GRANT du LCD.

### Qu'est-ce qui transforme une donnée en information ?
- [ ] La stocker dans une base
- [x] Lui ajouter un sens
- [ ] La trier
> L'information, c'est la donnée plus le sens.

### Une règle comme « une note doit être entre 0 et 20 » concerne surtout :
- [ ] La confidentialité
- [x] La cohérence
- [ ] Le partage
> Le SGBD impose des règles pour que les données restent correctes.

### SQL est non procédural. Cela signifie :
- [x] On décrit le résultat, pas les étapes
- [ ] Il ne peut pas servir pour des tables
- [ ] Il n'a pas de commandes
> On dit ce qu'on veut. Le SGBD décide comment l'obtenir.

## Practice

1. Classe chaque commande en LDD, LMD ou LCD : DROP TABLE, DELETE, REVOKE, ALTER TABLE, SELECT.
   <details><summary>Solution</summary>

   LDD : DROP TABLE et ALTER TABLE. LMD : DELETE et SELECT. LCD : REVOKE.

   </details>
