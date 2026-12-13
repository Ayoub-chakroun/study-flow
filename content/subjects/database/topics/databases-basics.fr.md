---
id: databases-basics
title: "Qu'est-ce qu'une base de données, et les trois langages de SQL"
lang: fr
---

## Learn

Une **base de données** est un ensemble de données organisées et stockées de façon permanente, pour que plusieurs utilisateurs puissent les lire et les modifier en même temps, en toute sécurité. Un **SGBD** (système de gestion de bases de données) est le logiciel qui s'en occupe. Ce cours utilise **Oracle Database Express Edition 11g Release 2** (Oracle XE), une version gratuite d'Oracle, comme l'explique le TP 0.

Une donnée est brute : `20`, `Tunis`, `350.5`. Une information est une donnée avec son sens : « Salim habite à Tunis et doit 350.5 dinars ». Une base de données garde les données avec leur structure, pour que le sens ne se perde jamais.

### Pourquoi ne pas simplement utiliser des fichiers ?

Imagine que chaque service d'une entreprise garde son propre fichier d'employés. Le même employé apparaît dans trois fichiers. Quand son adresse change, quelqu'un met à jour un fichier et oublie les autres. L'entreprise a alors trois adresses et aucun moyen de savoir laquelle est juste. Chaque programme lit aussi son propre format de fichier, donc changer un fichier casse les programmes.

Un SGBD remplace ces fichiers dispersés par un seul stockage partagé, et il garantit une liste de propriétés :

| Objectif d'un SGBD | Ce que cela veut dire en pratique |
| --- | --- |
| Pas de redondance | Chaque fait est stocké une fois, donc il ne peut pas se contredire |
| Cohérence (intégrité) | Des règles comme « un salaire est positif » sont vérifiées à chaque modification |
| Partage | Plusieurs utilisateurs travaillent sur les mêmes données sans s'écraser |
| Sécurité après une panne | Après une coupure de courant, la base revient dans un état correct |
| Confidentialité | Chaque utilisateur n'a que les droits dont il a besoin |
| Indépendance | Les programmes demandent les données par leur nom, pas par leur place sur le disque |

### Tables, lignes et colonnes

Dans une base relationnelle, les données vivent dans des **tables**. Voici une partie de la table `EMP` du TP 0 et du TP 3 :

| EMPNO | ENAME | JOB | MGR | HIREDATE | SAL | COMM | DEPTNO |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 7369 | SMITH | CLERK | 7902 | 17-DEC-80 | 800 | | 20 |
| 7499 | ALLEN | SALESMAN | 7698 | 20-FEB-81 | 1600 | 300 | 30 |
| 7839 | KING | PRESIDENT | | 17-NOV-81 | 5000 | | 10 |

- Une **colonne** est une propriété : le nom, le salaire. Chaque colonne a un type, comme un nombre ou une date.
- Une **ligne** est une chose décrite par toutes ses colonnes : un employé.
- Une case vide contient **NULL**, qui veut dire « inconnu » ou « sans objet ». Ce n'est ni 0 ni une chaîne vide. SMITH n'a pas de commission, donc `COMM` vaut NULL.

Les TP écrivent la structure d'une table sur une ligne, appelée son **schéma** :

```text
EMP (EMPNO, ENAME, JOB, MGR#, HIREDATE, SAL, COMM, DEPTNO#)
```

La première colonne, souvent soulignée sur papier, est la **clé primaire** : elle identifie chaque ligne. Un `#` marque une **clé étrangère** : une colonne qui pointe vers une ligne d'une autre table. `DEPTNO#` pointe vers un département de la table `DEPT`. La leçon sur le modèle relationnel explique les deux.

### Trois langages en un : SQL

SQL (Structured Query Language) est le langage pour parler à un SGBD relationnel. Il est **non procédural** : tu dis quel résultat tu veux, pas comment le calculer. « Donne-moi les noms des CLERK » suffit ; le SGBD décide comment chercher.

Ses commandes se rangent en trois groupes. Les TP les suivent dans l'ordre. Le TP 1 et le TP 2 portent sur le LDD, le TP 3 et le TP 4 sur le LMD, et le TP 5 sur le LCD.

| Groupe | Nom anglais | Nom français | Commandes | Agit sur |
| --- | --- | --- | --- | --- |
| LDD | Data Definition Language (DDL) | Langage de définition de données | `CREATE`, `ALTER`, `DROP` | la structure : tables, colonnes, contraintes |
| LMD | Data Manipulation Language (DML) | Langage de manipulation de données | `SELECT`, `INSERT`, `UPDATE`, `DELETE` | les lignes dans les tables |
| LCD | Data Control Language (DCL) | Langage de contrôle de données | `GRANT`, `REVOKE` | qui a le droit de faire quoi |

<figure class="fig">
<svg viewBox="0 0 340 276" role="img" aria-label="Les trois familles de commandes SQL">
<rect class="f-box" x="0.5" y="2" width="339" height="42" rx="9"/>
<text class="f-b f-l" x="14" y="28.6">SQL</text>
<rect class="f-a" x="24.5" y="54" width="315" height="65.75" rx="9"/>
<text class="f-b f-l" x="38" y="80.6">LDD : définir la structure</text>
<text class="f-c f-l" x="38" y="104.6">CREATE, ALTER, DROP</text>
<path class="f-conn" d="M12,44 V86.875 H24.5"/>
<rect class="f-g" x="24.5" y="129.75" width="315" height="65.75" rx="9"/>
<text class="f-b f-l" x="38" y="156.3">LMD : manipuler les données</text>
<text class="f-c f-l" x="38" y="180.4">SELECT, INSERT, UPDATE, DELETE</text>
<path class="f-conn" d="M12,44 V162.625 H24.5"/>
<rect class="f-p" x="24.5" y="205.5" width="315" height="65.75" rx="9"/>
<text class="f-b f-l" x="38" y="232.1">LCD : contrôler l'accès</text>
<text class="f-c f-l" x="38" y="256.1">GRANT, REVOKE</text>
<path class="f-conn" d="M12,44 V238.375 H24.5"/>
</svg>
</figure>

<p class="caption">Le LDD construit les étagères, le LMD y range et y lit les objets, le LCD décide qui a la clé.</p>

Le test qui ne rate jamais : la commande change-t-elle **la forme de la table** (LDD), **ce qui est écrit dedans** (LMD), ou **qui peut y toucher** (LCD) ?

Oracle propose aussi **PL/SQL**, un langage de programmation avec variables, boucles, conditions et gestion des erreurs, qui s'exécute dans la base. Les deux dernières leçons le présentent.

### Écrire du SQL dans Oracle

Quelques règles valent pour toutes les commandes du cours :

- Une commande se termine par un point-virgule `;`.
- Les mots-clés et les noms de tables ne sont pas sensibles à la casse : `select`, `SELECT` et `Select` sont identiques.
- Les valeurs texte s'écrivent entre **apostrophes simples**, et elles sont sensibles à la casse : `'CLERK'` n'est pas `'clerk'`.
- Un commentaire commence par `--` et va jusqu'à la fin de la ligne.

```sql
-- tous les employés du département 20
SELECT ENAME, SAL FROM EMP WHERE DEPTNO = 20;
```

### Tes outils : Oracle XE et SQL Developer (TP 0)

Le TP 0 installe deux programmes :

| Programme | Rôle |
| --- | --- |
| Oracle Database XE 11g R2 | le SGBD lui-même, le serveur qui garde les données |
| SQL Developer | une fenêtre où tu tapes du SQL et vois les résultats |

Les points du TP 0 à retenir :

- Pendant l'installation, tu choisis un seul mot de passe pour les deux comptes administrateurs, **SYS** et **SYSTEM**.
- Le serveur écoute sur le port **1521**. Deux services Windows démarrent avec l'ordinateur : `OracleServiceXE` et `OracleXETNSListener`. Tu peux les passer en démarrage manuel pour économiser la mémoire.
- Pour vérifier que le serveur marche, ouvre **Run SQL Command Line**, tape `connect`, puis donne `system` et ton mot de passe. La réponse `Connected` veut dire que l'installation est bonne.
- Dans SQL Developer, tu crées ensuite une **connexion** à ce serveur. Les valeurs habituelles pour Oracle XE sur ton propre ordinateur sont l'utilisateur `system`, ton mot de passe, l'hôte `localhost`, le port 1521 et le SID `xe`.

<details><summary>Vérifie-toi : à quel groupe appartient UPDATE, et à quel groupe appartient ALTER TABLE ?</summary>

`UPDATE` est du LMD : il change des valeurs dans les lignes. `ALTER TABLE` est du LDD : il change la structure de la table, par exemple en ajoutant une colonne.

</details>

### Erreurs fréquentes

- Confondre LDD et LMD. `ALTER TABLE` change la structure (LDD). `UPDATE` change les lignes (LMD).
- Croire que NULL vaut 0. NULL veut dire « pas de valeur » ; `800 + NULL` vaut NULL, pas 800.
- Écrire du texte entre guillemets doubles. Dans Oracle, `"CLERK"` est un nom de colonne ; la valeur texte est `'CLERK'`.
- Croire que donnée et information sont la même chose. Une information est une donnée plus un sens.

### En une phrase

Un SGBD comme Oracle stocke les données une seule fois, dans des tables, pour plusieurs utilisateurs. On lui parle en SQL : le LDD pour la structure, le LMD pour les lignes et le LCD pour les droits.

## Learn (beginner)

Cette version part de zéro. Tu n'as besoin de rien savoir sur les ordinateurs ni sur les bases de données. Lis une étape, réponds à sa petite question, et seulement ensuite passe à la suivante.

### Ce que tu sauras faire

- Dire ce que sont une base de données et un SGBD, en une phrase chacun.
- Lire une table : trouver une ligne, une colonne et une case vide.
- Lire une ligne de schéma comme `EMP (EMPNO, ENAME, DEPTNO#)`.
- Ranger n'importe quelle commande SQL dans le LDD, le LMD ou le LCD sans hésiter.
- Savoir ce que le TP 0 installe et comment vérifier que ça marche.

### Étape 1 : une seule liste au lieu de plusieurs copies

Imagine une école avec des registres papier. Deux enseignants gardent chacun leur propre liste d'élèves. Un élève déménage. Un enseignant note la nouvelle adresse, l'autre non. Il y a maintenant deux adresses, et personne ne sait laquelle est vraie.

Une **base de données** règle ce problème. Il y a **une** liste, gardée à **un** endroit, et tout le monde utilise cette même liste. Change l'adresse une fois, et tout le monde voit la nouvelle adresse.

<details><summary>Essaie : pourquoi est-ce dangereux de garder la même adresse à deux endroits ?</summary>

Parce qu'une copie peut changer pendant que l'autre reste ancienne. Les deux copies ne sont alors plus d'accord, et personne ne sait laquelle est juste.

</details>

### Étape 2 : donnée et information

Une **donnée** est une valeur brute : `350.5`. Seule, elle ne dit rien. Des dinars ? Des kilos ? Une note ?

Une **information** est une donnée avec son sens : « le client 1 doit 350.5 dinars ».

Donc : information = donnée + sens. Une base de données garde la donnée et son sens ensemble, car chaque valeur est rangée dans une colonne qui a un nom.

<details><summary>Essaie : « 20 » est-il une donnée ou une information ? Et « Le département 20 est RESEARCH, à Dallas » ?</summary>

« 20 » seul est une donnée. La phrase sur le département 20 est une information, car elle dit ce que veut dire le 20.

</details>

### Étape 3 : le SGBD, le programme qui garde les données

La **base de données**, ce sont les données stockées. Le **SGBD** est le programme qui les gère. Tu ne touches jamais les données directement : tu demandes au SGBD, et il fait le travail.

Exemples de SGBD : Oracle, MySQL, PostgreSQL, SQL Server. **Ce cours utilise Oracle.**

Ce qu'on attend d'un SGBD, avec l'exemple de l'école :

| On veut | Exemple de l'école |
| --- | --- |
| pas de données répétées | chaque adresse est écrite une fois |
| la cohérence | une note hors de 0 à 20 est refusée |
| le partage | un enseignant et la secrétaire travaillent en même temps |
| la sécurité | après une coupure de courant, rien n'est à moitié écrit |
| la confidentialité | un élève peut lire ses notes mais pas les changer |

<details><summary>Essaie : le SGBD refuse une note de 25. Quel objectif est-ce ?</summary>

La cohérence. Le SGBD vérifie une règle (« une note est entre 0 et 20 ») et refuse les données qui la cassent.

</details>

### Étape 4 : une table est une grille

Les données vivent dans des **tables**. Une table est une grille, comme un tableur. Voici une partie de la table `EMP` (employés) utilisée dans les TP :

| EMPNO | ENAME | JOB | SAL | COMM | DEPTNO |
| --- | --- | --- | --- | --- | --- |
| 7369 | SMITH | CLERK | 800 | | 20 |
| 7499 | ALLEN | SALESMAN | 1600 | 300 | 30 |
| 7839 | KING | PRESIDENT | 5000 | | 10 |

Trois mots à apprendre :

| Mot | Sens | Dans la grille |
| --- | --- | --- |
| colonne | une sorte d'information | va **vers le bas** : tous les salaires |
| ligne | une chose, décrite en entier | va **de gauche à droite** : tout sur SMITH |
| NULL | une case vide : « pas de valeur » | la commission de SMITH |

**NULL n'est pas zéro.** Il veut dire « on ne sait pas » ou « ça ne s'applique pas ». SMITH ne touche pas de commission, donc sa case `COMM` est vide : NULL.

<details><summary>Essaie : dans la grille, quel est le métier d'ALLEN, et quelle est la commission de KING ?</summary>

ALLEN est SALESMAN. La commission de KING est NULL : la case est vide.

</details>

### Étape 5 : lire une ligne de schéma

Sur papier, les TP ne dessinent pas toute la grille. Ils écrivent une ligne avec le nom de la table et ses colonnes. Cette ligne est le **schéma** :

```text
EMP (EMPNO, ENAME, JOB, MGR#, HIREDATE, SAL, COMM, DEPTNO#)
```

Lis-la ainsi :

| Morceau | Sens |
| --- | --- |
| `EMP` | le nom de la table |
| entre les parenthèses | les colonnes, dans l'ordre |
| la première colonne, souvent soulignée | la **clé primaire** : une valeur différente pour chaque ligne, comme un numéro de carte d'identité |
| un `#` après un nom | une **clé étrangère** : cette colonne pointe vers une ligne d'une **autre** table |

`DEPTNO#` veut dire : « ce nombre est le numéro d'un département de la table `DEPT` ». La leçon suivante explique les clés lentement.

<details><summary>Essaie : dans EMP (EMPNO, ENAME, DEPTNO#), quelle colonne identifie chaque employé, et laquelle pointe vers une autre table ?</summary>

`EMPNO` identifie chaque employé (clé primaire). `DEPTNO#` pointe vers la table des départements (clé étrangère).

</details>

### Étape 6 : SQL, la langue que tu tapes

Tu parles au SGBD en **SQL**. Tu dis **ce que** tu veux, pas **comment** l'obtenir, comme au restaurant : tu donnes le nom du plat, tu n'expliques pas la recette.

```sql
SELECT ENAME FROM EMP WHERE DEPTNO = 20;
```

Cela veut dire « donne-moi les noms des employés du département 20 ». Tu ne dis pas où chercher sur le disque : Oracle les trouve.

Quatre règles d'écriture :

1. Chaque commande finit par `;`.
2. Majuscules ou minuscules, peu importe pour les mots de SQL : `select` = `SELECT`.
3. Le texte s'écrit entre **apostrophes simples** : `'CLERK'`. Entre les apostrophes, la casse compte : `'CLERK'` n'est pas `'clerk'`.
4. Une ligne qui commence par `--` est un commentaire, une note pour les humains.

<details><summary>Essaie : qu'est-ce qui ne va pas dans SELECT ENAME FROM EMP WHERE JOB = "CLERK" ?</summary>

Le texte est entre guillemets doubles. Dans Oracle, les valeurs texte demandent des apostrophes simples : `WHERE JOB = 'CLERK'`.

</details>

### Étape 7 : SQL a trois familles de commandes

Chaque commande SQL appartient à une des trois familles. Apprends ce tableau par cœur :

| Famille | Anglais | Ce qu'elle fait | Commandes | Comparaison avec l'école |
| --- | --- | --- | --- | --- |
| LDD | DDL | construit ou change la **structure** | `CREATE`, `ALTER`, `DROP` | acheter un registre et tracer ses colonnes |
| LMD | DML | travaille avec les **lignes** | `SELECT`, `INSERT`, `UPDATE`, `DELETE` | lire, écrire, corriger ou effacer des lignes |
| LCD | DCL | décide **qui** a le droit de faire quoi | `GRANT`, `REVOKE` | donner ou reprendre des clés |

Une question range n'importe quelle commande : change-t-elle **la forme** de la table, **ce qui est écrit dedans**, ou **qui peut s'en servir** ?

| Commande | Question | Famille |
| --- | --- | --- |
| `ALTER TABLE EMP ADD (EMAIL VARCHAR2(50))` | une nouvelle colonne : la forme change | LDD |
| `UPDATE EMP SET SAL = 900 WHERE ENAME = 'SMITH'` | une valeur change | LMD |
| `GRANT SELECT ON EMP TO user1` | quelqu'un reçoit un droit | LCD |

Les TP suivent cet ordre : les TP 1 et 2 sont du LDD, les TP 3 et 4 du LMD, le TP 5 du LCD.

<details><summary>Essaie : DROP TABLE, DELETE, REVOKE. Quelle famille pour chacun ?</summary>

`DROP TABLE` est du LDD : toute la table disparaît, structure comprise. `DELETE` est du LMD : il enlève des lignes mais la table reste. `REVOKE` est du LCD : il retire un droit.

</details>

### Étape 8 : les outils du TP 0

Le TP 0 installe deux programmes sur ton ordinateur :

| Programme | Ce que c'est | Comparaison |
| --- | --- | --- |
| Oracle Database XE 11g | le SGBD : il garde les données | la cuisine |
| SQL Developer | une fenêtre pour taper du SQL et voir les réponses | le comptoir où tu commandes |

Pendant l'installation, tu choisis **un seul mot de passe** pour les deux comptes administrateurs, `SYS` et `SYSTEM`. Note-le.

Pour vérifier qu'Oracle marche :

1. Ouvre **Run SQL Command Line**.
2. Tape `connect`.
3. Donne l'utilisateur `system` et ton mot de passe.
4. Si tu lis `Connected`, l'installation est bonne.

Ensuite, dans SQL Developer, tu crées une **connexion** à ce serveur, et tu peux taper tes commandes.

<details><summary>Essaie : tu as tapé connect, system et ton mot de passe, et tu lis Connected. Qu'est-ce que ça prouve ?</summary>

Que le serveur Oracle est installé et tourne, et que ton mot de passe est bon. Tu peux maintenant travailler dans SQL Developer.

</details>

### Méthode pour l'examen : LDD, LMD ou LCD ?

1. Lis le premier mot de la commande.
2. `CREATE`, `ALTER`, `DROP` : **LDD**, la structure.
3. `SELECT`, `INSERT`, `UPDATE`, `DELETE` : **LMD**, les lignes.
4. `GRANT`, `REVOKE` : **LCD**, les droits.
5. Si la question demande « pourquoi », ajoute le test : forme, contenu ou droits.

### Exercice type examen, résolu lentement

**Question.** Range chaque commande et dis en quelques mots ce qu'elle fait : `CREATE TABLE DEPT (...)`, `INSERT INTO DEPT VALUES (50, 'Computer', 'Monastir')`, `ALTER TABLE DEPT ADD (PHONE VARCHAR2(20))`, `SELECT * FROM DEPT`, `REVOKE INSERT ON AVION FROM user1`, `DELETE FROM DEPT WHERE DEPTNO = 50`.

**Solution, une ligne à la fois.**

| Commande | Premier mot | Famille | Ce qu'elle fait |
| --- | --- | --- | --- |
| `CREATE TABLE DEPT (...)` | CREATE | LDD | construit la nouvelle table DEPT |
| `INSERT INTO DEPT VALUES (...)` | INSERT | LMD | ajoute la ligne du département 50 |
| `ALTER TABLE DEPT ADD (PHONE ...)` | ALTER | LDD | ajoute une colonne PHONE à la structure |
| `SELECT * FROM DEPT` | SELECT | LMD | lit toutes les lignes |
| `REVOKE INSERT ON AVION FROM user1` | REVOKE | LCD | retire à user1 le droit d'insérer dans AVION |
| `DELETE FROM DEPT WHERE DEPTNO = 50` | DELETE | LMD | enlève la ligne du département 50 ; la table reste |

Le piège est `DELETE` contre `DROP`. `DELETE` enlève des lignes (LMD). `DROP` enlève toute la table (LDD).

### À retenir

- Une base de données est un stockage unique et partagé. Le SGBD (ici Oracle) est le programme qui la gère.
- Information = donnée + sens.
- Une table est une grille : les colonnes vont vers le bas, les lignes de gauche à droite, une case vide vaut NULL, et NULL n'est pas 0.
- Dans une ligne de schéma, la première colonne est la clé primaire et `#` marque une clé étrangère.
- LDD = structure (CREATE, ALTER, DROP). LMD = lignes (SELECT, INSERT, UPDATE, DELETE). LCD = droits (GRANT, REVOKE).
- Le texte s'écrit entre apostrophes simples, et chaque commande finit par `;`.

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

2. Lis ce schéma du TP 3 et réponds : `EMP (EMPNO, ENAME, JOB, MGR#, HIREDATE, SAL, COMM, DEPTNO#)`. Quelle colonne identifie un employé ? Quelles colonnes pointent vers une autre ligne, et vers quelle table ?
   <details><summary>Solution</summary>

   `EMPNO` est la clé primaire : elle identifie chaque employé. `DEPTNO#` pointe vers un département de la table `DEPT`. `MGR#` pointe vers un autre employé, le chef, dans la même table `EMP`.

   </details>

3. La case commission de SMITH est vide. Que contient-elle, et que vaut `800 + COMM` pour SMITH ?
   <details><summary>Solution</summary>

   Elle contient NULL, « pas de valeur ». Tout calcul avec NULL donne NULL, donc `800 + COMM` vaut NULL, pas 800. La leçon sur SELECT montre comment remplacer NULL par 0 avec `NVL`.

   </details>
