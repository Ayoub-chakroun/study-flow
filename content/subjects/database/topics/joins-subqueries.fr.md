---
id: joins-subqueries
title: Jointures et sous-requêtes
lang: fr
---

## Learn

La plupart des vraies questions demandent plus d'une table. `EMP` contient le **numéro** du département, mais son **nom** et sa **ville** sont dans `DEPT`. Deux outils les réunissent.

Une **jointure** met côte à côte les lignes correspondantes de deux tables. Une **sous-requête** est une requête à l'intérieur d'une autre, dont la réponse sert à la requête extérieure. Les questions 6.9 à 6.17 du TP 3 et tout le TP 4 reposent sur ces deux outils.

### La jointure interne

```sql
-- TP 3, 6.9 : chaque employé avec le nom de son département
SELECT e.ENAME, d.DNAME
FROM   EMP e
JOIN   DEPT d ON e.DEPTNO = d.DEPTNO;
```

Pour chaque ligne de `EMP`, Oracle cherche les lignes de `DEPT` où la condition `ON` est vraie, et les colle ensemble. SMITH a `DEPTNO = 20`, le département 20 est RESEARCH, donc le résultat contient la ligne (SMITH, RESEARCH).

- `e` et `d` sont des **alias de table** : des noms courts, écrits sans `AS` en Oracle.
- Une colonne présente dans les deux tables doit être préfixée : `e.DEPTNO`, pas `DEPTNO`. Sinon Oracle répond `ORA-00918: column ambiguously defined`.
- `JOIN` seul veut dire `INNER JOIN` : une ligne sans correspondance de l'autre côté **disparaît**. Le département 40 n'a aucun employé, donc OPERATIONS n'est pas dans le résultat.

L'ancienne écriture, avec une virgule et la condition dans `WHERE`, donne exactement le même résultat. Tu verras les deux :

```sql
SELECT e.ENAME, d.DNAME
FROM   EMP e, DEPT d
WHERE  e.DEPTNO = d.DEPTNO;
```

**N'oublie jamais la condition de jointure.** Sans elle, chaque employé est associé à chaque département : 14 × 4 = 56 lignes sans aucun sens. C'est le **produit cartésien**.

<visual name="join-match"></visual>

### Joindre trois tables, puis grouper

Après une jointure, on peut utiliser tout ce que la leçon précédente a montré : `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`. Le TP 4 utilise `AVION(idavion, type, marque, capacite)`, `PILOTE(idpilote, nom, ville)` et `VOL(idvol, idpilote, idavion, villedepart, villearrive)` ; ce sont les colonnes qu'utilise sa correction.

```sql
-- TP 4, Q10 : les pilotes qui ont volé au moins une fois sur un Boeing
SELECT DISTINCT P.idpilote, P.nom
FROM   PILOTE P
JOIN   VOL    V ON P.idpilote = V.idpilote
JOIN   AVION  A ON V.idavion  = A.idavion
WHERE  A.marque = 'Boeing';
```

`VOL` est au milieu : elle contient les deux clés étrangères. Trois tables demandent deux conditions de jointure. `DISTINCT` enlève les répétitions quand un pilote a fait plusieurs vols sur Boeing.

```sql
-- TP 4, Q4 : les pilotes qui ont plus de deux vols
SELECT   P.idpilote, P.nom, COUNT(V.idvol) AS nb_vols
FROM     PILOTE P
JOIN     VOL V ON P.idpilote = V.idpilote
GROUP BY P.idpilote, P.nom
HAVING   COUNT(V.idvol) > 2;
```

`P.nom` est dans le `GROUP BY` parce qu'il est affiché dans `SELECT` (la règle d'or de la leçon précédente).

### Joindre une table avec elle-même

Dans `EMP`, `MGR` contient le numéro d'une autre ligne de `EMP`. Pour afficher le **nom** du chef, ouvre `EMP` deux fois avec deux alias, un pour l'employé et un pour le chef :

```sql
-- TP 3, 6.16 : chaque employé avec le nom de son chef
SELECT e.ENAME AS EMPLOYE, m.ENAME AS CHEF
FROM   EMP e
JOIN   EMP m ON e.MGR = m.EMPNO;
```

Lis le `ON` lentement : le `MGR` de l'employé est égal à l'`EMPNO` du chef. Le `MGR` de SMITH vaut 7902, et 7902 est FORD, donc la ligne est (SMITH, FORD). Le résultat a 13 lignes, pas 14 : KING n'a pas de chef, donc la jointure interne enlève la ligne de KING.

### Garder les lignes sans correspondance : la jointure externe

`LEFT JOIN` garde **toutes les lignes de la table de gauche**, et met NULL de l'autre côté quand rien ne correspond :

```sql
SELECT e.ENAME AS EMPLOYE, m.ENAME AS CHEF
FROM   EMP e
LEFT JOIN EMP m ON e.MGR = m.EMPNO;        -- 14 lignes : KING, NULL
```

```sql
SELECT d.DNAME, COUNT(e.EMPNO) AS NB
FROM   DEPT d
LEFT JOIN EMP e ON e.DEPTNO = d.DEPTNO
GROUP  BY d.DNAME;                          -- OPERATIONS, 0
```

Dans la deuxième requête, `COUNT(e.EMPNO)` donne 0 pour OPERATIONS, car sa seule ligne a un `EMPNO` à NULL. `COUNT(*)` donnerait 1. L'ancien code Oracle écrit la jointure externe avec `(+)` du côté qui peut manquer : `WHERE e.MGR = m.EMPNO(+)`.

### Une jointure sur un intervalle

La condition de jointure n'est pas forcément `=`. `SALGRADE` donne un intervalle de salaires par échelon, donc l'échelon d'un employé se trouve avec `BETWEEN` :

```sql
SELECT e.ENAME, e.SAL, s.GRADE
FROM   EMP e
JOIN   SALGRADE s ON e.SAL BETWEEN s.LOSAL AND s.HISAL;
```

MILLER (1300) a l'échelon 2, CLARK (2450) l'échelon 4, KING (5000) l'échelon 5.

### Les sous-requêtes qui renvoient une valeur

Une sous-requête entre parenthèses s'exécute d'abord, et la requête extérieure utilise sa réponse. Avec `=`, `<`, `>`, elle doit renvoyer **une seule** ligne.

```sql
-- TP 3, 6.10 : l'employé qui a le plus gros salaire
SELECT ENAME, JOB, SAL FROM EMP
WHERE  SAL = (SELECT MAX(SAL) FROM EMP);            -- KING, PRESIDENT, 5000

-- TP 3, 6.11 : les employés qui gagnent plus que JONES
SELECT ENAME FROM EMP
WHERE  SAL > (SELECT SAL FROM EMP WHERE ENAME = 'JONES');   -- SCOTT, KING, FORD
```

`WHERE SAL = MAX(SAL)` est refusé : un agrégat ne peut pas être dans `WHERE`. La sous-requête est le moyen de comparer chaque ligne avec une valeur calculée sur toute la table.

**Même poste, même chef.** Pour 6.12 à 6.14, compare avec les valeurs de JONES, CLARK ou TURNER. Deux conditions demandent deux sous-requêtes :

```sql
-- TP 3, 6.14 : même poste et même chef que TURNER
SELECT ENAME, JOB FROM EMP
WHERE  JOB = (SELECT JOB FROM EMP WHERE ENAME = 'TURNER')
AND    MGR = (SELECT MGR FROM EMP WHERE ENAME = 'TURNER');
```

Le résultat est ALLEN, WARD, MARTIN et TURNER. TURNER a le même poste et le même chef que TURNER, donc cette ligne correspond toujours. Ajoute `AND ENAME <> 'TURNER'` si la question veut dire « les autres employés ». C'est pareil pour JONES en 6.12 et CLARK en 6.13.

### Les sous-requêtes qui renvoient une liste : IN, NOT IN, ANY, ALL

Quand la sous-requête peut renvoyer plusieurs lignes, utilise un opérateur fait pour les listes :

| Opérateur | Vrai quand | Exemple |
| --- | --- | --- |
| `IN (sous-requête)` | la valeur est dans la liste | `DEPTNO IN (SELECT DEPTNO FROM DEPT WHERE LOC = 'DALLAS')` |
| `NOT IN (sous-requête)` | la valeur n'est pas dans la liste | `DEPTNO NOT IN (SELECT DEPTNO FROM EMP)` |
| `> ALL (sous-requête)` | plus grand que toutes les valeurs | `SAL > ALL (SELECT SAL FROM EMP WHERE DEPTNO = 30)` |
| `< ALL (sous-requête)` | plus petit que toutes les valeurs | voir 6.15 plus bas |
| `> ANY (sous-requête)` | plus grand qu'au moins une valeur | `SAL > ANY (SELECT SAL FROM EMP WHERE DEPTNO = 30)` |

```sql
-- TP 3, 6.15 : embauchés avant tous les employés du département 10
SELECT ENAME FROM EMP
WHERE  HIREDATE < ALL (SELECT HIREDATE FROM EMP WHERE DEPTNO = 10);
```

La première embauche du département 10 est CLARK, le 9 juin 1981. La réponse est donc SMITH, ALLEN, WARD, JONES et BLAKE. `< (SELECT MIN(HIREDATE) ...)` donne le même résultat.

**Le piège de NOT IN.** Si la liste contient un NULL, `NOT IN` n'est jamais vrai, et la requête ne renvoie **aucune ligne**, sans erreur. Quand la colonne de la sous-requête peut être NULL, filtre-la : `NOT IN (SELECT idpilote FROM VOL WHERE idpilote IS NOT NULL)`, ou utilise `NOT EXISTS`.

### Sous-requêtes corrélées et EXISTS

Une sous-requête **corrélée** utilise une colonne de la ligne extérieure, donc elle s'exécute une fois par ligne extérieure :

```sql
-- les employés qui gagnent plus que la moyenne de leur propre département
SELECT e.ENAME, e.SAL, e.DEPTNO
FROM   EMP e
WHERE  e.SAL > (SELECT AVG(SAL) FROM EMP WHERE DEPTNO = e.DEPTNO);
```

`EXISTS (sous-requête)` est vrai quand la sous-requête renvoie au moins une ligne. Il ignore le contenu des lignes, donc il n'a pas le piège du NULL :

```sql
-- les départements qui ont au moins un employé
SELECT d.DNAME FROM DEPT d
WHERE  EXISTS (SELECT 1 FROM EMP e WHERE e.DEPTNO = d.DEPTNO);
```

### Les sous-requêtes dans HAVING

Une sous-requête peut donner la valeur à laquelle on compare un groupe :

```sql
-- TP 4, Q2 : les marques dont la capacité moyenne dépasse la moyenne de tous les avions
SELECT   marque, AVG(capacite) AS capacite_moyenne
FROM     AVION
GROUP BY marque
HAVING   AVG(capacite) > (SELECT AVG(capacite) FROM AVION);
```

La question 6 du TP 4 compare le nombre de vols de chaque pilote avec le nombre moyen de vols par pilote. Oracle accepte un agrégat dans un autre, mais seulement avec un `GROUP BY` :

```sql
HAVING COUNT(V.idvol) > (SELECT AVG(COUNT(idvol)) FROM VOL GROUP BY idpilote)
```

La correction du TP 4 écrit `AVG(count(V.idvol))` dans cette sous-requête. Là, `V` n'est pas défini dans le `FROM VOL` de la sous-requête, donc il désigne le `V` de la requête extérieure. Écris `COUNT(idvol)`, comme ci-dessus.

### Deux schémas classiques du TP 4

**« Au moins un X et au moins un Y ».** Une même ligne ne peut pas arriver à Paris et à Rome, donc `WHERE villearrive = 'Paris' AND villearrive = 'Rome'` ne renvoie jamais rien. Pose la question deux fois, avec deux listes :

```sql
-- TP 4, Q7
SELECT A.idavion, A.type, A.marque FROM AVION A
WHERE  A.idavion IN (SELECT idavion FROM VOL WHERE villearrive = 'Paris')
AND    A.idavion IN (SELECT idavion FROM VOL WHERE villearrive = 'Rome');
```

**« Tous » ou « seulement ».** Retourne la phrase : « tous ses vols sur Airbus » veut dire « le pilote a volé, et **aucun** vol de ce pilote n'est sur une autre marque ».

```sql
-- TP 4, Q8
SELECT P.idpilote, P.nom FROM PILOTE P
WHERE  P.idpilote IN     (SELECT idpilote FROM VOL)
AND    P.idpilote NOT IN (SELECT V.idpilote
                          FROM   VOL V JOIN AVION A ON V.idavion = A.idavion
                          WHERE  A.marque <> 'Airbus');
```

La première condition compte : sans elle, un pilote sans aucun vol passerait, puisqu'aucun de ses vols n'est sur une autre marque.

L'autre façon d'écrire « tous » est de compter, comme la question 11 du TP 4. Un avion est dans tous les vols au départ de Tunis quand son nombre de vols au départ de Tunis est égal au nombre total de vols au départ de Tunis.

```sql
-- TP 4, Q11
SELECT   A.idavion, A.type, A.marque
FROM     AVION A JOIN VOL V ON A.idavion = V.idavion
WHERE    V.villedepart = 'Tunis'
GROUP BY A.idavion, A.type, A.marque
HAVING   COUNT(DISTINCT V.idvol) = (SELECT COUNT(*) FROM VOL WHERE villedepart = 'Tunis');
```

### Exemple corrigé : TP 3, question 6.17

**Question.** Le nom des employés qui ne travaillent pas dans le même département que leur chef.

**Étape 1 : quelles tables ?** L'employé et le chef sont tous les deux des lignes de `EMP`. Donc `EMP` deux fois : `e` pour l'employé, `m` pour le chef.

**Étape 2 : relier chaque employé à son chef.** `e.MGR = m.EMPNO`.

**Étape 3 : garder les paires où les départements diffèrent.** `e.DEPTNO <> m.DEPTNO`.

```sql
SELECT e.ENAME
FROM   EMP e
JOIN   EMP m ON e.MGR = m.EMPNO
WHERE  e.DEPTNO <> m.DEPTNO;
```

**Étape 4 : vérifier à la main.** JONES (20) et BLAKE (30) ont KING (10) comme chef : les deux sont dans le résultat. CLARK a aussi KING, mais CLARK est en 10, donc CLARK n'y est pas. Tous les autres ont un chef dans le même département. KING n'a pas de chef, donc la jointure interne laisse KING de côté, ce qui est juste : il n'y a pas de chef à comparer.

<details><summary>Vérifie-toi : pourquoi SELECT e.ENAME, d.DNAME FROM EMP e, DEPT d; renvoie 56 lignes ?</summary>

Il n'y a pas de condition de jointure. Chacun des 14 employés est associé à chacun des 4 départements : 14 × 4 = 56. Ajoute `WHERE e.DEPTNO = d.DEPTNO`.

</details>

### Erreurs fréquentes

- Une jointure sans condition, qui donne le produit cartésien.
- Un nom de colonne présent dans les deux tables, sans son alias (`ORA-00918`).
- `=` avec une sous-requête qui renvoie plusieurs lignes (`ORA-01427`). Utilise `IN`.
- `NOT IN` sur une liste qui peut contenir NULL : aucune ligne ne revient.
- Une jointure interne alors que les lignes sans correspondance doivent apparaître. Utilise `LEFT JOIN`.
- `COUNT(*)` après un `LEFT JOIN`, qui compte la correspondance vide comme 1. Compte une colonne de la table de droite.
- Oublier que « même poste que JONES » inclut JONES.

### En une phrase

Une jointure colle les lignes qui correspondent grâce à une condition `ON`, et `LEFT JOIN` garde les lignes sans correspondance. Une sous-requête donne une valeur ou une liste, comparée avec `=`, `IN`, `ALL`, `ANY` ou `EXISTS`.

## Learn (beginner)

Cette version part de zéro. Dans `EMP`, la ligne de SMITH dit `DEPTNO = 20`, mais pas « RESEARCH » ni « DALLAS ». Ces mots sont dans une autre table, `DEPT`. Cette leçon montre les deux façons d'utiliser deux tables dans une même question : la **jointure** et la **sous-requête**.

### Ce que tu sauras faire

- Afficher chaque employé à côté du nom de son département.
- Éviter l'erreur classique qui donne 56 lignes au lieu de 14.
- Afficher chaque employé à côté du nom de son chef.
- Garder les lignes qui n'ont pas de partenaire, comme un département vide.
- Utiliser la réponse d'une requête dans une autre requête.
- Résoudre « même chose que JONES », « plus que JONES », « à Paris et à Rome », « seulement Airbus ».

### Étape 1 : pourquoi une table ne suffit pas

Regarde deux lignes de `EMP` et la ligne de `DEPT` qui leur correspond :

| ENAME | DEPTNO |
| --- | --- |
| SMITH | 20 |
| FORD | 20 |

| DEPTNO | DNAME | LOC |
| --- | --- | --- |
| 20 | RESEARCH | DALLAS |

`DEPTNO` est le pont. C'est une clé étrangère : le 20 de `EMP` pointe vers la ligne 20 de `DEPT`. Pour afficher « SMITH, RESEARCH », Oracle doit suivre ce pont.

<details><summary>Essaie : dans quelle ville travaille FORD ?</summary>

Le `DEPTNO` de FORD vaut 20. Dans `DEPT`, la ligne 20 dit DALLAS. FORD travaille donc à DALLAS.

</details>

### Étape 2 : la jointure

```sql
SELECT e.ENAME, d.DNAME
FROM   EMP e
JOIN   DEPT d ON e.DEPTNO = d.DEPTNO;
```

Lis-la à voix haute :

- `FROM EMP e` : prends la table `EMP`, et appelle-la `e` pour faire court.
- `JOIN DEPT d` : prends aussi `DEPT`, et appelle-la `d`.
- `ON e.DEPTNO = d.DEPTNO` : colle un employé et un département **quand leurs numéros sont égaux**.

Pour chaque employé, Oracle cherche le département qui a le même numéro, et colle les deux lignes en une seule. Le résultat a 14 lignes, une par employé.

`e.DEPTNO` veut dire « le `DEPTNO` de `e` ». Ici, tu dois écrire `e.` ou `d.`, car les deux tables ont une colonne `DEPTNO`. Sans ça, Oracle ne sait pas laquelle tu veux, et répond `ORA-00918`.

<details><summary>Essaie (TP 3, 6.9) : affiche le nom, le poste et le nom du département de chaque employé.</summary>

```sql
SELECT e.ENAME, e.JOB, d.DNAME
FROM   EMP e
JOIN   DEPT d ON e.DEPTNO = d.DEPTNO;
```

</details>

### Étape 3 : n'oublie jamais ON

Et si tu oublies la partie `ON`, comme dans `FROM EMP e, DEPT d` sans `WHERE` ? Oracle colle alors **chaque** employé avec **chaque** département, même les mauvais. 14 employés × 4 départements = **56 lignes**, presque toutes fausses. On appelle ça le produit cartésien.

Tu verras aussi l'ancienne façon d'écrire une jointure. C'est la même chose, avec le pont dans `WHERE` :

```sql
SELECT e.ENAME, d.DNAME
FROM   EMP e, DEPT d
WHERE  e.DEPTNO = d.DEPTNO;
```

<details><summary>Essaie : 5 pilotes et 3 avions, joints sans condition. Combien de lignes ?</summary>

5 × 3 = 15 lignes.

</details>

### Étape 4 : une table, utilisée deux fois

Dans `EMP`, la colonne `MGR` contient le **numéro** du chef de l'employé. Le chef est aussi une ligne de `EMP`. Pour afficher le **nom** du chef, utilise donc `EMP` deux fois, avec deux surnoms :

```sql
SELECT e.ENAME AS EMPLOYE, m.ENAME AS CHEF
FROM   EMP e
JOIN   EMP m ON e.MGR = m.EMPNO;
```

- `e` est l'employé.
- `m` est le chef.
- Le pont : le `MGR` de l'employé est égal à l'`EMPNO` du chef.

Le `MGR` de SMITH vaut 7902. La ligne dont l'`EMPNO` vaut 7902 est FORD. Le résultat affiche donc (SMITH, FORD). C'est la question 6.16 du TP 3.

<details><summary>Essaie : le résultat a 13 lignes, pas 14. Qui manque, et pourquoi ?</summary>

KING. KING n'a pas de chef : `MGR` est vide (NULL). Avec `JOIN`, une ligne qui ne trouve pas de partenaire est enlevée.

</details>

### Étape 5 : garder les lignes sans partenaire

`JOIN` enlève une ligne qui ne trouve pas de partenaire. `LEFT JOIN` garde **toutes** les lignes de la première table, et laisse l'autre côté vide (NULL) quand il n'y a pas de partenaire.

```sql
SELECT e.ENAME AS EMPLOYE, m.ENAME AS CHEF
FROM   EMP e
LEFT JOIN EMP m ON e.MGR = m.EMPNO;
```

Maintenant il y a 14 lignes. La dernière est (KING, vide).

La même idée compte les employés de chaque département, même d'un département vide :

```sql
SELECT d.DNAME, COUNT(e.EMPNO) AS NB
FROM   DEPT d
LEFT JOIN EMP e ON e.DEPTNO = d.DEPTNO
GROUP  BY d.DNAME;
```

OPERATIONS n'a personne, donc il affiche 0. Avec un simple `JOIN`, OPERATIONS n'apparaîtrait pas du tout.

<details><summary>Essaie : pourquoi COUNT(e.EMPNO) et pas COUNT(*) ici ?</summary>

Pour OPERATIONS, `LEFT JOIN` fait une ligne avec un `EMPNO` vide. `COUNT(*)` compte les lignes, donc il dirait 1. `COUNT(e.EMPNO)` saute les cases vides, donc il dit 0, ce qui est vrai.

</details>

### Étape 6 : une requête dans une requête

Question : qui gagne plus que JONES ? Tu ne connais pas le salaire de JONES. Demande-le d'abord, entre parenthèses :

```sql
SELECT ENAME
FROM   EMP
WHERE  SAL > (SELECT SAL FROM EMP WHERE ENAME = 'JONES');
```

Oracle travaille de l'intérieur vers l'extérieur :

1. La requête entre parenthèses s'exécute d'abord. Elle trouve le salaire de JONES : 2975.
2. La requête extérieure devient `WHERE SAL > 2975`.
3. La réponse : SCOTT, KING, FORD.

La requête entre parenthèses est une **sous-requête**.

<details><summary>Essaie (TP 3, 6.10) : qui a le plus gros salaire ?</summary>

```sql
SELECT ENAME FROM EMP
WHERE  SAL = (SELECT MAX(SAL) FROM EMP);
```

KING, avec 5000. Remarque que `WHERE SAL = MAX(SAL)` est refusé : `MAX` ne s'utilise pas directement dans `WHERE`.

</details>

### Étape 7 : « même chose que JONES » inclut JONES

```sql
-- TP 3, 6.12 : même poste que JONES
SELECT ENAME FROM EMP
WHERE  JOB = (SELECT JOB FROM EMP WHERE ENAME = 'JONES');
```

JONES est MANAGER, donc la réponse est JONES, BLAKE et CLARK. Oui, JONES aussi : JONES a le même poste que JONES. Si le professeur veut dire « les autres », ajoute une ligne :

```sql
AND    ENAME <> 'JONES';
```

Deux conditions (même poste **et** même chef, 6.14) utilisent simplement deux sous-requêtes reliées par `AND`.

<details><summary>Essaie (TP 3, 6.13) : écris « même chef que CLARK ».</summary>

```sql
SELECT ENAME FROM EMP
WHERE  MGR = (SELECT MGR FROM EMP WHERE ENAME = 'CLARK');
```

JONES, BLAKE, CLARK. Les trois ont KING comme chef.

</details>

### Étape 8 : quand la sous-requête donne une liste

`=` demande **une seule** valeur. Si la sous-requête peut en donner plusieurs, utilise un mot fait pour les listes :

| Tu veux | Tu écris |
| --- | --- |
| la valeur est dans la liste | `IN (sous-requête)` |
| la valeur n'est pas dans la liste | `NOT IN (sous-requête)` |
| plus petit que toutes | `< ALL (sous-requête)` |
| plus grand qu'au moins une | `> ANY (sous-requête)` |

```sql
-- TP 3, 6.15 : embauchés avant tout le département 10
SELECT ENAME FROM EMP
WHERE  HIREDATE < ALL (SELECT HIREDATE FROM EMP WHERE DEPTNO = 10);
```

Le département 10 a embauché CLARK (9 juin 1981), puis KING et MILLER plus tard. « Avant tous » veut dire « avant le 9 juin 1981 » : SMITH, ALLEN, WARD, JONES, BLAKE.

**Attention :** si la liste contient une valeur vide (NULL), `NOT IN` ne trouve **rien**, sans erreur. Si la colonne peut être vide, ajoute `WHERE col IS NOT NULL` dans la sous-requête.

<details><summary>Essaie : quel département n'a aucun employé ?</summary>

```sql
SELECT DNAME FROM DEPT
WHERE  DEPTNO NOT IN (SELECT DEPTNO FROM EMP);
```

OPERATIONS.

</details>

### Étape 9 : deux pièges du TP 4

Le TP 4 utilise trois tables : `AVION`, `PILOTE` et `VOL`. `VOL` contient `idpilote`, `idavion`, `villedepart` et `villearrive`.

**Piège 1 : « a volé vers Paris et vers Rome ».** Un même vol ne peut pas arriver à Paris **et** à Rome. Donc ceci ne trouve rien :

```sql
WHERE villearrive = 'Paris' AND villearrive = 'Rome'   -- toujours vide
```

Pose plutôt la question deux fois : « est dans la liste des avions de Paris » **et** « est dans la liste des avions de Rome ».

```sql
SELECT idavion FROM AVION
WHERE  idavion IN (SELECT idavion FROM VOL WHERE villearrive = 'Paris')
AND    idavion IN (SELECT idavion FROM VOL WHERE villearrive = 'Rome');
```

**Piège 2 : « seulement Airbus ».** Retourne la phrase : le pilote a volé, et **aucun** vol de ce pilote n'était sur une autre marque.

```sql
SELECT idpilote, nom FROM PILOTE
WHERE  idpilote IN     (SELECT idpilote FROM VOL)
AND    idpilote NOT IN (SELECT V.idpilote
                        FROM VOL V JOIN AVION A ON V.idavion = A.idavion
                        WHERE A.marque <> 'Airbus');
```

<details><summary>Essaie : pourquoi la première ligne, IN (SELECT idpilote FROM VOL) ?</summary>

Sans elle, un pilote qui n'a jamais volé passerait : ce pilote n'a pas non plus de vol sur une autre marque. La première ligne garde seulement les pilotes qui ont volé.

</details>

### Méthode pour l'examen : deux tables dans une question

1. Souligne les mots qui viennent d'une autre table (un nom de département, une ville, le nom d'un chef). Ils te disent de quelles tables tu as besoin.
2. Pour **afficher** des colonnes de deux tables, utilise une **jointure**. Écris `JOIN ... ON` avec la clé étrangère = la clé primaire.
3. Les lignes sans partenaire doivent-elles quand même apparaître (« tous les départements », « même sans employé ») ? Utilise `LEFT JOIN`.
4. La même table joue-t-elle deux rôles (employé et chef) ? Écris-la deux fois, avec deux surnoms.
5. Pour **comparer** avec une valeur que tu ne connais pas encore (« plus que JONES », « au-dessus de la moyenne »), utilise une **sous-requête** entre parenthèses.
6. Une valeur : `=`, `<`, `>`. Une liste : `IN`, `NOT IN`, `ALL`, `ANY`.
7. « Et X et Y » sur des lignes différentes : deux `IN`. « Seulement » ou « tous » : `NOT IN` le contraire, ou compter.

### Exercice type examen, résolu lentement

**Question (TP 3, 6.17).** Affiche les employés qui ne travaillent pas dans le même département que leur chef.

**1. Quelles tables ?** L'employé et le chef sont tous les deux dans `EMP`. Donc `EMP` deux fois : `e` pour l'employé, `m` pour le chef.

**2. Le pont.** Le `MGR` de l'employé est l'`EMPNO` du chef : `ON e.MGR = m.EMPNO`.

**3. Le test.** « Pas dans le même département » veut dire que les deux `DEPTNO` sont différents : `e.DEPTNO <> m.DEPTNO`.

**4. Quoi afficher ?** Le nom de l'employé : `e.ENAME`.

```sql
SELECT e.ENAME
FROM   EMP e
JOIN   EMP m ON e.MGR = m.EMPNO
WHERE  e.DEPTNO <> m.DEPTNO;
```

**5. Vérifie à la main.** KING dirige JONES, BLAKE et CLARK. KING est dans le département 10.

- JONES est en 20. Différent de 10, donc JONES est dans la réponse.
- BLAKE est en 30. Différent de 10, donc BLAKE est dans la réponse.
- CLARK est en 10. Comme KING, donc CLARK n'y est pas.

Tous les autres employés ont un chef dans le même département. La réponse est JONES et BLAKE.

### À retenir

- Une jointure colle les lignes dont les numéros correspondent : `JOIN ... ON a.col = b.col`.
- Pas de `ON`, pas de `WHERE` : chaque ligne avec chaque ligne (14 × 4 = 56).
- Une colonne présente dans les deux tables a besoin de son surnom : `e.DEPTNO`.
- Employé et chef : la même table deux fois, `e` et `m`.
- `LEFT JOIN` garde les lignes sans partenaire. Compte-les avec `COUNT(colonne)`, pas `COUNT(*)`.
- Une sous-requête entre parenthèses s'exécute d'abord. Une valeur : `=`. Une liste : `IN`.
- « Même chose que JONES » inclut JONES. `NOT IN` avec une valeur vide ne trouve rien.

## Key points

- `FROM A JOIN B ON A.col = B.col` associe des lignes grâce à une clé étrangère.
- Écris toujours la condition de correspondance, sinon chaque ligne est associée à chaque ligne.
- Une sous-requête entre parenthèses renvoie une valeur (utilise `=`, `<`) ou une liste (utilise `IN`, `NOT IN`).
- Compte des valeurs différentes avec `COUNT(DISTINCT col)`.
- `NVL(x, 0)` remplace une valeur absente.

## Cards

Q: Comment afficher chaque employé avec le nom de son supérieur dans EMP ?
A: Une auto-jointure : `FROM EMP e JOIN EMP m ON e.mgr = m.empno`.

Q: Que signifie `< ALL (sous-requête)` ?
A: Plus petit que toutes les valeurs renvoyées par la sous-requête.

Q: Joindre deux tables sur une clé étrangère ?
A: `SELECT ... FROM A JOIN B ON A.col = B.col;`

Q: Que se passe-t-il avec une jointure sans condition de correspondance ?
A: Chaque ligne d'une table est associée à chaque ligne de l'autre.

Q: Sous-requête qui renvoie une valeur, quel opérateur ?
A: Une comparaison comme `=`, `<` ou `>`.

Q: Sous-requête qui renvoie une liste, quel opérateur ?
A: `IN` ou `NOT IN`.

Q: Les employés dont le salaire est inférieur à la moyenne ?
A: `WHERE salary < (SELECT AVG(salary) FROM emp)`

Q: Pourquoi NOT IN peut-il ne rien renvoyer ?
A: Si la liste de la sous-requête contient NULL, aucune valeur ne peut être prouvée différente de lui.

Q: Compter les valeurs différentes d'une colonne ?
A: `COUNT(DISTINCT col)`

Q: Que fait NVL(x, 0) ?
A: Donne 0 quand x est NULL.

## Quiz

### Que fait une condition de jointure `ON e.NumDept = d.NumDept` ?
- [ ] Supprime les lignes sans correspondance des deux tables
- [x] Associe chaque employé au département qui a le même numéro
- [ ] Trie les lignes
> Elle définit quelles lignes vont ensemble.

### Quel opérateur de sous-requête convient à une liste de valeurs ?
- [ ] `=`
- [x] `IN`
- [ ] `LIKE`
> `=` attend une seule valeur. IN en accepte plusieurs.

### Sans condition ON, une jointure de 5 lignes et 4 lignes renvoie :
- [ ] 5 lignes
- [ ] 4 lignes
- [x] 20 lignes
> Chaque ligne est associée à chaque ligne : 5 fois 4.

### Pourquoi utiliser COUNT(DISTINCT CodeP) pour vérifier « tous les projets » ?
- [x] Pour compter chaque projet une seule fois par département
- [ ] Pour trier les projets
- [ ] Pour supprimer les doublons
> Plusieurs employés peuvent travailler sur le même projet.

## Practice

1. Affiche le nom de chaque employé avec le nom de son département, trié par nom de département.
   <details><summary>Solution</summary>

   ```sql
   SELECT e.NomE, d.NomDept
   FROM EMP e
   JOIN DEPT d ON e.NumDept = d.NumDept
   ORDER BY d.NomDept;
   ```

   </details>
2. Affiche les employés qui ont le salaire le plus élevé.
   <details><summary>Solution</summary>

   ```sql
   SELECT NomE FROM EMP
   WHERE Salaire = (SELECT MAX(Salaire) FROM EMP);
   ```

   </details>
3. Affiche les employés sans commission. Puis, séparément, les noms des employés payés entre 6000 et 10000.
   <details><summary>Solution</summary>

   ```sql
   SELECT * FROM EMP WHERE Comm IS NULL;
   SELECT NomE FROM EMP WHERE Salaire BETWEEN 6000 AND 10000;
   ```

   </details>
4. Pour chaque département, affiche son nom et le nombre de ses employés qui gagnent plus de 1500. Les départements sans personne au-dessus de 1500 doivent afficher 0.
   <details><summary>Solution</summary>

   ```sql
   SELECT d.DNAME, COUNT(e.EMPNO) AS NB
   FROM   DEPT d
   LEFT JOIN EMP e ON e.DEPTNO = d.DEPTNO AND e.SAL > 1500
   GROUP  BY d.DNAME;
   ```

   ACCOUNTING 2, OPERATIONS 0, RESEARCH 3, SALES 2. Le test sur le salaire va dans `ON`, pas dans `WHERE`. Dans `WHERE`, il enlèverait la ligne vide d'OPERATIONS après la jointure, et OPERATIONS disparaîtrait.

   </details>
