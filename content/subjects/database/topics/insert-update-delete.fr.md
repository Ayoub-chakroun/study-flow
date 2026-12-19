---
id: insert-update-delete
title: Ajouter, modifier et supprimer des lignes
lang: fr
---

## Learn

Trois commandes changent les **lignes** d'une table : `INSERT` ajoute des lignes, `UPDATE` change des valeurs dans des lignes, `DELETE` supprime des lignes. Ce sont des commandes LMD (langage de manipulation des données) : la structure de la table ne bouge pas. Les exercices 2 à 5 du TP 3 entraînent les trois sur `EMP`, `DEPT` et `SALGRADE`.

### INSERT : une ligne à la fois

```sql
INSERT INTO DEPT (DEPTNO, DNAME, LOC)
VALUES (50, 'Computer', 'Monastir');
```

- Liste les colonnes, puis donne les valeurs **dans le même ordre**.
- Le texte et les dates vont entre apostrophes. Les nombres, non.
- Une colonne non citée reçoit NULL, ou son `DEFAULT`.
- Pour écrire « pas de valeur », écris `NULL` sans apostrophes.

Sans la liste de colonnes, tu dois donner toutes les colonnes dans l'ordre de la table. Ça marche, mais ça casse sans prévenir le jour où une colonne est ajoutée. Liste les colonnes.

Dans Oracle 11g, un `INSERT ... VALUES` ajoute **une** ligne. Remplir `EMP` dans l'exercice 2 du TP 3 demande 14 commandes.

Insère d'abord les parents : `DEPT` avant `EMP`. Dans `EMP`, chaque chef doit être inséré avant les employés de son équipe, à cause de la clé étrangère `MGR`. Le TP liste SMITH en premier, mais le chef de SMITH est FORD. Insère donc KING, puis JONES, BLAKE et CLARK, puis FORD et SCOTT, puis les autres.

**Les dates.** Le plus sûr est `TO_DATE` avec un format explicite :

```sql
INSERT INTO EMP (EMPNO, ENAME, JOB, MGR, HIREDATE, SAL, COMM, DEPTNO)
VALUES (7839, 'KING', 'PRESIDENT', NULL, TO_DATE('17-11-1981', 'DD-MM-YYYY'), 5000, NULL, 10);
```

Un simple `'17-NOV-81'` marche aussi quand Oracle est en anglais, car il correspond au format par défaut `DD-MON-RR`. Avec un réglage français, il échoue. `TO_DATE` marche partout. `SYSDATE` donne la date et l'heure du jour.

**Copier des lignes depuis une requête.** `INSERT ... SELECT` ajoute toutes les lignes renvoyées par la requête, sans `VALUES` :

```sql
INSERT INTO EMP_ARCHIVE (EMPNO, ENAME, SAL)
SELECT EMPNO, ENAME, SAL FROM EMP WHERE DEPTNO = 10;
```

### Quand un INSERT est refusé

Chaque contrainte est vérifiée sur chaque nouvelle ligne. L'exercice 3 du TP 3 montre les clés étrangères au travail :

| TP 3 | Insertion | Oracle répond | Pourquoi |
| --- | --- | --- | --- |
| 3.2 | un employé du département 80 | `ORA-02291: integrity constraint (FK_EMP_DEPT) violated - parent key not found` | aucune ligne de `DEPT` n'a `DEPTNO = 80` |
| 3.3 | un employé dont le `MGR` est 9999 | `ORA-02291 ... (FK_EMP_MGR) ...` | aucune ligne de `EMP` n'a `EMPNO = 9999` |

Les autres refus habituels : `ORA-00001: unique constraint violated` (une clé en double), `ORA-01400: cannot insert NULL` (une colonne `NOT NULL` laissée vide) et `ORA-02290: check constraint violated`. Le nom entre parenthèses est celui de la contrainte, d'où l'intérêt de les nommer.

### UPDATE

```sql
UPDATE EMP
SET    SAL = SAL * 1.05
WHERE  DEPTNO = 10;
```

Lis-le : « dans EMP, pour les lignes où DEPTNO vaut 10, le nouveau SAL est l'ancien SAL fois 1,05 ». À droite du `=`, `SAL` est l'**ancienne** valeur.

- `SET` peut changer plusieurs colonnes, séparées par des virgules.
- Une nouvelle valeur peut être une constante, un calcul, `NULL`, `SYSDATE`, ou une sous-requête entre parenthèses.
- `WHERE` choisit les lignes. **Sans `WHERE`, toutes les lignes changent.**
- Un `UPDATE` ne change qu'une seule table.

**Une sous-requête comme nouvelle valeur, ou dans le WHERE.** La question 4.4 du TP 3 transfère les employés d'Accounting vers le département de JONES. Aucun numéro n'est donné, donc deux sous-requêtes les trouvent :

```sql
UPDATE EMP
SET    DEPTNO = (SELECT DEPTNO FROM EMP  WHERE ENAME = 'JONES')
WHERE  DEPTNO = (SELECT DEPTNO FROM DEPT WHERE DNAME = 'ACCOUNTING');
```

Une sous-requête utilisée comme valeur doit renvoyer **une** ligne. Si elle en renvoie deux, Oracle s'arrête avec `ORA-01427: single-row subquery returns more than one row`. Si elle n'en renvoie aucune, la valeur devient NULL.

**Les comparaisons de texte respectent la casse.** Le TP écrit « Accounting » et « Jones », mais la table contient `'ACCOUNTING'` et `'JONES'`. `WHERE DNAME = 'Accounting'` ne trouve rien et change 0 ligne, sans erreur. Écris la valeur telle qu'elle est rangée, ou compare avec `UPPER(DNAME) = 'ACCOUNTING'`.

**Une sous-requête corrélée.** Une sous-requête peut utiliser la ligne en cours de modification, grâce à un alias. Dans la question 4.6 du TP 3, chaque employé de Chicago reçoit le salaire maximal et la commission moyenne **de son propre département** :

```sql
UPDATE EMP e
SET    SAL      = (SELECT MAX(SAL)  FROM EMP WHERE DEPTNO = e.DEPTNO),
       COMM     = (SELECT AVG(COMM) FROM EMP WHERE DEPTNO = e.DEPTNO),
       HIREDATE = SYSDATE,
       DEPTNO   = (SELECT DEPTNO FROM DEPT WHERE LOC = 'BOSTON')
WHERE  e.DEPTNO = (SELECT DEPTNO FROM DEPT WHERE LOC = 'CHICAGO');
```

Oracle calcule chaque sous-requête sur les données **telles qu'elles étaient au début de la commande**. `MAX` et `AVG` utilisent donc le département 30 avant tout transfert, même si `DEPTNO` change dans la même commande.

Sur les données du TP, cela donne `SAL = 2850` (celui de BLAKE) et `COMM = 550`. `AVG` ignore les commissions NULL : (300 + 500 + 1400 + 0) / 4 = 550.

### DELETE

```sql
DELETE FROM EMP WHERE ENAME = 'SMITH';
DELETE FROM EMP WHERE JOB = 'CLERK' AND SAL < 1000;
DELETE FROM EMP
WHERE  DEPTNO IN (SELECT DEPTNO FROM DEPT WHERE LOC = 'DALLAS');
DELETE FROM EMP WHERE HIREDATE > TO_DATE('23-01-1982', 'DD-MM-YYYY');
```

`DELETE` supprime des lignes entières ; il n'y a pas de liste de colonnes. **Sans `WHERE`, toutes les lignes partent.** Utilise `IN` avec une sous-requête quand elle peut renvoyer plusieurs valeurs.

« Après le 23 janvier 1982 » veut dire `>`, donc MILLER, embauché ce jour-là, reste. Sur les données du TP, la dernière commande supprime SCOTT et ADAMS (tous deux embauchés en 1987).

**Un parent qui a des enfants ne peut pas partir.** Si une ligne est référencée par une clé étrangère, sa suppression est refusée : `ORA-02292: integrity constraint violated - child record found`. Supprime ou déplace d'abord les enfants, ou déclare la clé étrangère avec `ON DELETE CASCADE` (voir la leçon sur CREATE TABLE).

### COMMIT et ROLLBACK

Tes changements ne sont pas définitifs tant que tu ne les enregistres pas. D'ici là, les autres sessions ne les voient pas, et tu peux les annuler.

| Commande | Effet |
| --- | --- |
| `COMMIT;` | enregistre tous les changements depuis le dernier commit |
| `ROLLBACK;` | annule tous les changements depuis le dernier commit |
| `SAVEPOINT a;` puis `ROLLBACK TO a;` | annule seulement ce qui vient après le point `a` |

Une commande LDD (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`) fait un commit automatique. Dans le TP, fais `COMMIT` après l'exercice 2. Ensuite tu peux essayer les mises à jour et suppressions, puis `ROLLBACK` pour retrouver les données d'origine.

### Les diapos du chapitre 3, vérifiées dans Oracle

Trois exemples des diapos demandent une petite correction avant qu'Oracle les exécute :

| Diapo | Tel qu'écrit | Réponse d'Oracle | Écris plutôt |
| --- | --- | --- | --- |
| Insérer le deuxième client | `VALUES (1, 'Nadia', 'Sousse')` | `ORA-00001: unique constraint (...) violated` | `VALUES (2, 'Nadia', 'Sousse')` : le client 1 existe déjà |
| Copier les lignes d'une autre table | `SELECT (colonne1, colonne2, ...)` | `ORA-00907: missing right parenthesis` | `SELECT colonne1, colonne2, ...` sans parenthèses |
| Deux tables dans un UPDATE | `UPDATE Client, Commande SET ...` | `ORA-00971: missing SET keyword` | deux commandes `UPDATE`, comme le dit la diapo |

La copie depuis une autre table, écrite à la manière d'Oracle :

```sql
INSERT INTO ClientArchive (Numclient, Nom, Ville, Telephone, Solde)
SELECT Numclient, Nom, Ville, Telephone, Solde
FROM Client
WHERE Ville = 'Tunis';
```

```text
1 row created.
```

Cette forme n'a pas de `VALUES` : c'est le `SELECT` qui donne les lignes. Il doit renvoyer autant de colonnes que la liste entre parenthèses, dans le même ordre.

<details><summary>Vérifie-toi : Client a 5 colonnes. Que donne `INSERT INTO Client VALUES (4, 'Tunis', '20112233', 350.5);` ?</summary>

`ORA-00947: not enough values`. Sans liste de colonnes, Oracle attend une valeur pour chaque colonne, dans l'ordre de la table. Ici le nom manque.

</details>

### Exemple corrigé : TP 3, exercice 4

On part des données d'origine.

```sql
-- 4.1  +5 % pour le département 10 : CLARK 2450 -> 2572.5, KING 5000 -> 5250, MILLER 1300 -> 1365
UPDATE EMP SET SAL = SAL * 1.05 WHERE DEPTNO = 10;

-- 4.2  +100 pour chaque CLERK
UPDATE EMP SET SAL = SAL + 100 WHERE JOB = 'CLERK';

-- 4.3  OPERATIONS déménage à SOUSSE
UPDATE DEPT SET LOC = 'SOUSSE' WHERE DNAME = 'OPERATIONS';

-- 4.4  les employés d'ACCOUNTING vont dans le département de JONES (20)
UPDATE EMP
SET    DEPTNO = (SELECT DEPTNO FROM EMP  WHERE ENAME = 'JONES')
WHERE  DEPTNO = (SELECT DEPTNO FROM DEPT WHERE DNAME = 'ACCOUNTING');

-- 4.5  nouvelles bornes pour les grades 4 et 5
UPDATE SALGRADE SET HISAL = 4000 WHERE GRADE = 4;
UPDATE SALGRADE SET LOSAL = 4001 WHERE GRADE = 5;
```

La question 4.6 est l'`UPDATE` corrélé montré plus haut. **Attention à l'ordre.** Après 4.3, aucun département n'est plus à BOSTON : c'était OPERATIONS, qui est maintenant à SOUSSE. La sous-requête `WHERE LOC = 'BOSTON'` ne renvoie alors aucune ligne, et les employés de Chicago recevraient `DEPTNO = NULL`.

Lance d'abord `SELECT DEPTNO FROM DEPT WHERE LOC = 'BOSTON'`. S'il ne renvoie rien, fais 4.6 avant 4.3, ou `ROLLBACK` vers les données d'origine.

La même chose arrive dans l'exercice 5. Après 4.4, KING est dans le département 20, qui est à DALLAS. La question 5.4 essaie donc de supprimer KING aussi, et elle est refusée (`ORA-02292`), car le `MGR` de BLAKE est KING. Les questions du TP s'enchaînent, donc chaque réponse dépend des précédentes. Regarde les données avec un `SELECT` avant chaque `UPDATE` ou `DELETE`.

<details><summary>Vérifie-toi : après 4.2, quels CLERK gagnent moins de 1000 (question 5.3) ?</summary>

Seulement SMITH : 800 + 100 = 900. JAMES a maintenant 950 + 100 = 1050. Si SMITH a déjà été supprimé en 5.2, la question 5.3 ne supprime aucune ligne, et c'est juste, pas une erreur.

</details>

### Erreurs fréquentes

- Oublier `WHERE` dans un `UPDATE` ou un `DELETE`. Toutes les lignes sont changées ou supprimées.
- Écrire une valeur avec la mauvaise casse : `'Jones'` ne correspond pas à `'JONES'`.
- Utiliser `=` avec une sous-requête qui renvoie plusieurs lignes. Utilise `IN`.
- Mettre du texte ou une date sans apostrophes, ou un nombre entre apostrophes dans un calcul.
- Oublier `COMMIT`. Les autres sessions ne voient pas les changements, et un `ROLLBACK` ou une panne les annule.
- Supprimer une ligne parente qui a encore des enfants.
- Mettre des parenthèses autour de la liste de colonnes du `SELECT` dans un `INSERT ... SELECT`, comme le montre la syntaxe de la diapo. Oracle refuse avec `ORA-00907`.

### En une phrase

`INSERT` ajoute des lignes, `UPDATE ... SET ... WHERE` les change, `DELETE ... WHERE` les supprime, chaque contrainte est vérifiée sur chaque ligne, et rien n'est définitif avant `COMMIT`.

## Learn (beginner)

Cette version part de zéro. Les tables existent ; maintenant tu y mets des lignes, tu changes les lignes, et tu les supprimes. On utilise les tables du TP 3 du début à la fin : `DEPT`, `EMP` et `SALGRADE`.

### Ce que tu sauras faire

- Ajouter une ligne avec `INSERT`, avec du texte, des dates et des valeurs vides.
- Changer des valeurs avec `UPDATE`, pour toutes les lignes ou seulement certaines.
- Supprimer des lignes avec `DELETE`.
- Lire le refus d'Oracle et comprendre pourquoi il a dit non.
- Enregistrer ton travail avec `COMMIT`, ou l'annuler avec `ROLLBACK`.

### Étape 1 : une table est une grille de lignes

`DEPT` a 4 lignes. Chaque ligne est un département :

| DEPTNO | DNAME | LOC |
| --- | --- | --- |
| 10 | ACCOUNTING | NEW YORK |
| 20 | RESEARCH | DALLAS |
| 30 | SALES | CHICAGO |
| 40 | OPERATIONS | BOSTON |

Trois commandes travaillent sur les lignes :

- `INSERT` ajoute une nouvelle ligne en bas.
- `UPDATE` change des valeurs dans des lignes.
- `DELETE` supprime des lignes.

Les colonnes ne changent jamais avec ces commandes. Changer les colonnes, c'était la leçon sur `ALTER TABLE`.

<details><summary>Essaie : tu veux changer la ville du département 30. Quelle commande ?</summary>

`UPDATE` : la ligne existe déjà, tu changes une valeur dedans.

</details>

### Étape 2 : INSERT, la forme

```sql
INSERT INTO DEPT (DEPTNO, DNAME, LOC)
VALUES (50, 'Computer', 'Monastir');
```

Lis-le comme un jeu d'association :

| Colonne | DEPTNO | DNAME | LOC |
| --- | --- | --- | --- |
| Valeur | 50 | 'Computer' | 'Monastir' |

Première colonne avec première valeur, deuxième avec deuxième, troisième avec troisième. Le même nombre de chaque côté.

<details><summary>Essaie : insère le département 60, appelé 'Design', à 'Sfax'.</summary>

```sql
INSERT INTO DEPT (DEPTNO, DNAME, LOC) VALUES (60, 'Design', 'Sfax');
```

</details>

### Étape 3 : des apostrophes, ou pas ?

- Le **texte** va entre apostrophes : `'Monastir'`.
- Les **nombres** n'en ont pas : `50`, `1250.5`.
- **Vide**, c'est le mot `NULL`, sans apostrophes.

`'NULL'` avec apostrophes serait le texte de 4 lettres N-U-L-L, pas une valeur vide.

<details><summary>Essaie : KING n'a ni chef ni commission. Qu'écris-tu pour MGR et COMM ?</summary>

`NULL` pour les deux, sans apostrophes.

</details>

### Étape 4 : les dates avec TO_DATE

Une date doit connaître son format. `TO_DATE` le lui donne :

```sql
TO_DATE('17-11-1981', 'DD-MM-YYYY')
```

Lis-le : « le texte `17-11-1981` est une date écrite jour-mois-année ». `DD` = jour, `MM` = mois, `YYYY` = année sur 4 chiffres.

La ligne complète de KING est donc :

```sql
INSERT INTO EMP (EMPNO, ENAME, JOB, MGR, HIREDATE, SAL, COMM, DEPTNO)
VALUES (7839, 'KING', 'PRESIDENT', NULL, TO_DATE('17-11-1981', 'DD-MM-YYYY'), 5000, NULL, 10);
```

Pour la date du jour, écris `SYSDATE`.

<details><summary>Essaie : écris la date d'embauche d'ADAMS, le 23 mai 1987, avec TO_DATE.</summary>

`TO_DATE('23-05-1987', 'DD-MM-YYYY')`

</details>

### Étape 5 : quand Oracle dit non à un INSERT

Chaque règle de la table est vérifiée sur la nouvelle ligne. Essaie la question 3.2 du TP 3 : un employé du département 80.

```sql
INSERT INTO EMP (EMPNO, ENAME, DEPTNO) VALUES (8000, 'SAMI', 80);
```

Oracle répond :

```text
ORA-02291: integrity constraint (FK_EMP_DEPT) violated - parent key not found
```

Lis-le morceau par morceau :

- `FK_EMP_DEPT` est le nom de la règle violée : la clé étrangère de EMP vers DEPT.
- `parent key not found` veut dire : le département 80 n'existe pas dans DEPT.

La question 3.3 est la même avec `MGR` : un numéro de chef absent de EMP viole `FK_EMP_MGR`.

D'autres réponses que tu rencontreras :

| Oracle dit | Ça veut dire |
| --- | --- |
| `ORA-00001: unique constraint violated` | cette clé est déjà utilisée |
| `ORA-01400: cannot insert NULL` | une colonne obligatoire est restée vide |
| `ORA-02290: check constraint violated` | une règle CHECK est violée |

<details><summary>Essaie : tu insères encore le département 10. Que dit Oracle ?</summary>

`ORA-00001: unique constraint violated`, car 10 est déjà la clé d'ACCOUNTING.

</details>

### Étape 6 : UPDATE, la forme

```sql
UPDATE DEPT
SET    LOC = 'SOUSSE'
WHERE  DNAME = 'OPERATIONS';
```

Trois parties :

1. `UPDATE` quelle table.
2. `SET` quelle colonne reçoit quelle nouvelle valeur.
3. `WHERE` quelles lignes.

C'est la question 4.3 du TP 3 : OPERATIONS déménage à SOUSSE.

<details><summary>Essaie : le département 20 déménage à 'TUNIS'. Écris l'UPDATE.</summary>

```sql
UPDATE DEPT SET LOC = 'TUNIS' WHERE DEPTNO = 20;
```

</details>

### Étape 7 : une nouvelle valeur calculée à partir de l'ancienne

```sql
UPDATE EMP
SET    SAL = SAL + 100
WHERE  JOB = 'CLERK';
```

À droite du `=`, `SAL` est l'**ancien** salaire. Donc « nouveau salaire = ancien salaire + 100 ». SMITH passe de 800 à 900.

Pour un pourcentage, multiplie : +5 % s'écrit `SAL * 1.05`. KING passe de 5000 à 5250.

<details><summary>Essaie : augmente de 5 % le département 10 (question 4.1).</summary>

```sql
UPDATE EMP SET SAL = SAL * 1.05 WHERE DEPTNO = 10;
```

</details>

### Étape 8 : le danger d'oublier WHERE

```sql
UPDATE EMP SET SAL = 0;
```

Pas de `WHERE` veut dire **toutes les lignes**. Chaque employé gagne maintenant 0. Oracle ne te prévient pas.

Bonne habitude : avant un `UPDATE` ou un `DELETE`, lance un `SELECT` avec le même `WHERE`. Tu vois exactement quelles lignes seront touchées.

```sql
SELECT * FROM EMP WHERE JOB = 'CLERK';      -- d'abord regarder
UPDATE EMP SET SAL = SAL + 100 WHERE JOB = 'CLERK';   -- ensuite changer
```

<details><summary>Essaie : que fait DELETE FROM EMP; ?</summary>

Il supprime tous les employés. La table reste, vide.

</details>

### Étape 9 : les majuscules comptent

La table contient `'JONES'` en majuscules. Ceci ne trouve rien :

```sql
WHERE ENAME = 'Jones'
```

Oracle compare le texte lettre par lettre, et `J-o-n-e-s` n'est pas `J-O-N-E-S`. Pas d'erreur : juste 0 ligne changée. Le TP écrit « Jones » et « Accounting », mais tu dois écrire `'JONES'` et `'ACCOUNTING'`.

<details><summary>Essaie : tu lances UPDATE ... WHERE DNAME = 'Sales' et Oracle dit « 0 rows updated ». Pourquoi ?</summary>

La table contient `'SALES'` en majuscules. Écris `WHERE DNAME = 'SALES'`.

</details>

### Étape 10 : une valeur que tu ne connais pas encore, trouvée par un SELECT

Question 4.4 : transférer les employés d'ACCOUNTING vers le département de JONES. Tu ne connais pas les numéros. Demande-les avec de petits `SELECT` entre parenthèses :

```sql
UPDATE EMP
SET    DEPTNO = (SELECT DEPTNO FROM EMP  WHERE ENAME = 'JONES')
WHERE  DEPTNO = (SELECT DEPTNO FROM DEPT WHERE DNAME = 'ACCOUNTING');
```

Fais-le d'abord dans ta tête :

- `(SELECT DEPTNO FROM EMP WHERE ENAME = 'JONES')` donne 20.
- `(SELECT DEPTNO FROM DEPT WHERE DNAME = 'ACCOUNTING')` donne 10.
- La commande veut donc dire : `SET DEPTNO = 20 WHERE DEPTNO = 10`.

Le `SELECT` entre parenthèses doit donner **une** valeur. S'il en donne deux, Oracle s'arrête (`ORA-01427`).

<details><summary>Essaie : remplace chaque parenthèse par sa valeur dans UPDATE EMP SET SAL = (SELECT SAL FROM EMP WHERE ENAME = 'FORD') WHERE ENAME = 'ADAMS';</summary>

FORD gagne 3000, donc cela veut dire `UPDATE EMP SET SAL = 3000 WHERE ENAME = 'ADAMS';`.

</details>

### Étape 11 : DELETE, la forme

```sql
DELETE FROM EMP
WHERE  ENAME = 'SMITH';
```

Seulement deux parties : quelle table, quelles lignes. Pas de liste de colonnes : c'est la ligne entière qui part.

Plusieurs conditions se joignent avec `AND` :

```sql
DELETE FROM EMP WHERE JOB = 'CLERK' AND SAL < 1000;
```

Quand le `WHERE` a besoin d'une liste venant d'une autre table, utilise `IN` :

```sql
DELETE FROM EMP
WHERE  DEPTNO IN (SELECT DEPTNO FROM DEPT WHERE LOC = 'DALLAS');
```

<details><summary>Essaie : supprime les employés recrutés après le 23 janvier 1982 (question 5.5).</summary>

```sql
DELETE FROM EMP WHERE HIREDATE > TO_DATE('23-01-1982', 'DD-MM-YYYY');
```

« Après » s'écrit `>`, donc MILLER, embauché ce jour-là, reste. SCOTT et ADAMS partent.

</details>

### Étape 12 : un parent qui a des enfants ne peut pas être supprimé

Le chef de BLAKE est KING. Si tu essaies de supprimer KING :

```text
ORA-02292: integrity constraint (FK_EMP_MGR) violated - child record found
```

`child record found` : quelqu'un pointe encore vers KING. Supprime ou déplace d'abord les enfants.

<details><summary>Essaie : peux-tu supprimer le département 30 de DEPT tant que des employés de SALES existent ?</summary>

Non. Les employés du département 30 sont ses enfants. Oracle répond `ORA-02292`.

</details>

### Étape 13 : COMMIT enregistre, ROLLBACK annule

Tes changements sont un brouillon tant que tu ne les enregistres pas.

- `COMMIT;` enregistre tout depuis le dernier enregistrement.
- `ROLLBACK;` jette tout depuis le dernier enregistrement.

Bon plan pour le TP 3 : insère toutes les données, puis `COMMIT`. Essaie les mises à jour et suppressions. Si quelque chose tourne mal, `ROLLBACK` ramène les données enregistrées.

<details><summary>Essaie : tu supprimes tous les employés par erreur, sans COMMIT. Que tapes-tu ?</summary>

`ROLLBACK;` Les employés reviennent tels qu'ils étaient au dernier `COMMIT`.

</details>

### Méthode pour l'examen : écrire un INSERT, UPDATE ou DELETE

1. Trouve le verbe : ajouter → `INSERT`, changer → `UPDATE`, supprimer → `DELETE`.
2. Trouve la table.
3. `INSERT` : liste les colonnes, puis les valeurs dans le même ordre. Apostrophes pour le texte et les dates, `NULL` pour le vide.
4. `UPDATE` : `SET colonne = nouvelle valeur`. L'ancienne valeur peut servir à droite.
5. Écris le `WHERE`. Si un numéro n'est pas donné, trouve-le avec un `SELECT` entre parenthèses.
6. Écris les textes en majuscules, comme ils sont rangés.
7. Avant de lancer, vérifie avec un `SELECT` qui a le même `WHERE`.
8. Pour copier les lignes d'une autre table : `INSERT INTO t (cols) SELECT cols FROM source WHERE ...;`, sans `VALUES` et sans parenthèses après `SELECT`.

### Exercice type examen, résolu lentement

**Question (TP 3, exercice 5, sur les données d'origine).** (5.1) supprime le département situé à Monastir ; (5.2) supprime SMITH ; (5.3) supprime les CLERK qui gagnent moins de 1000 ; (5.4) supprime les employés qui travaillent à DALLAS.

**5.1.** Le verbe est « supprimer », la table est `DEPT`, la ligne est celle où `LOC = 'Monastir'`. Elle a été insérée avec cette casse exacte, donc écris-la pareil. Aucun employé n'est dans le département 50, donc rien ne bloque.

```sql
DELETE FROM DEPT WHERE LOC = 'Monastir';
```

**5.2.** Table `EMP`, la ligne de SMITH. Personne n'a SMITH comme chef, donc rien ne bloque.

```sql
DELETE FROM EMP WHERE ENAME = 'SMITH';
```

**5.3.** Deux conditions, toutes deux vraies : `AND`.

```sql
DELETE FROM EMP WHERE JOB = 'CLERK' AND SAL < 1000;
```

Sur les données d'origine, les CLERK sont SMITH 800, ADAMS 1100, JAMES 950 et MILLER 1300. SMITH est déjà parti, donc seul JAMES est supprimé.

**5.4.** `EMP` n'a pas de ville. La ville est dans `DEPT`. Trouve donc d'abord les numéros de département de DALLAS, avec `IN` au cas où il y en aurait plusieurs :

```sql
DELETE FROM EMP
WHERE  DEPTNO IN (SELECT DEPTNO FROM DEPT WHERE LOC = 'DALLAS');
```

La sous-requête donne 20. JONES, SCOTT, ADAMS et FORD sont supprimés. Ils étaient chefs les uns des autres, mais ils partent tous dans la même commande, donc aucun enfant ne reste derrière.

**Attention si tu as fait l'exercice 4 avant.** Après 4.4, KING est aussi dans le département 20. La question 5.4 essaie alors de supprimer KING, et Oracle refuse (`ORA-02292`), car le chef de BLAKE est KING. Les questions du TP s'enchaînent, donc regarde toujours les données avec un `SELECT` avant de les changer.

### À retenir

- `INSERT INTO t (colonnes) VALUES (valeurs);` dans le même ordre.
- Texte et dates entre apostrophes, nombres sans, vide = `NULL`. Dates : `TO_DATE('jj-mm-aaaa', 'DD-MM-YYYY')`.
- `UPDATE t SET col = nouvelle valeur WHERE ...;` L'ancienne valeur peut servir à droite.
- `DELETE FROM t WHERE ...;`
- Pas de `WHERE` = toutes les lignes.
- Le texte est comparé avec ses majuscules.
- Un numéro manque ? Trouve-le avec un `SELECT` entre parenthèses.
- `COMMIT` enregistre, `ROLLBACK` annule.

## Key points

- `INSERT INTO t (cols) VALUES (valeurs)`. Liste les colonnes, le texte utilise des apostrophes simples.
- Les colonnes absentes valent `NULL`.
- `INSERT INTO t (cols) SELECT ... FROM ... WHERE ...` copie des lignes.
- `UPDATE t SET col = valeur WHERE condition`. Une table à la fois.
- `DELETE FROM t WHERE condition`.
- Sans `WHERE`, UPDATE et DELETE touchent toutes les lignes.

## Cards

Q: Insérer une ligne dans une table ?
A: `INSERT INTO t (c1, c2) VALUES (v1, v2);`

Q: Que met-on entre apostrophes simples dans un INSERT ?
A: Les valeurs texte (et les dates écrites comme du texte).

Q: Copier des lignes depuis une autre table ?
A: `INSERT INTO t (cols) SELECT cols FROM source WHERE cond;`

Q: Modifier les valeurs de lignes existantes ?
A: `UPDATE t SET col = valeur WHERE condition;`

Q: Un UPDATE peut-il modifier deux tables ?
A: Non. SQL modifie une seule table par commande.

Q: Et si UPDATE ou DELETE n'a pas de WHERE ?
A: La commande s'applique à toutes les lignes de la table.

Q: Ajouter le préfixe +216 à chaque téléphone ?
A: `UPDATE Client SET phone = '+216' || phone;`

Q: Supprimer les lignes avec un salaire inférieur à 500 ?
A: `DELETE FROM EMP WHERE SAL < 500;`

Q: Tu dois supprimer des lecteurs qui ont encore des emprunts. Comment ?
A: Supprime d'abord leurs lignes dans la table enfant (`DELETE FROM Emprunt WHERE idLect IN (SELECT ...)`), puis les lecteurs. Sinon Oracle refuse (`ORA-02292`).

Q: Qu'est-ce qui ne va pas dans `INSERT INTO ClientArchive (id, nom) SELECT (id, nom) FROM Client;` ?
A: Les parenthèses après `SELECT`. Oracle refuse avec `ORA-00907` ; écris `SELECT id, nom FROM Client`.

## Quiz

### Que fait `UPDATE Client SET city = 'Tunis';` ?
- [ ] Modifie seulement le premier client
- [x] Modifie la ville de tous les clients
- [ ] Rien, le WHERE est obligatoire
> Sans WHERE, la commande s'applique à toutes les lignes.

### Quelle valeur texte est bien écrite ?
- [ ] `"Karim"`
- [x] `'Karim'`
- [ ] `Karim`
> En SQL, le texte utilise des apostrophes simples.

### Peut-on modifier Client et Orders dans un seul UPDATE ?
- [ ] Oui, avec une virgule
- [x] Non, il faut deux commandes UPDATE
- [ ] Oui, avec JOIN
> UPDATE travaille sur une seule table.

### Quelle valeur reçoit une colonne omise dans un INSERT ?
- [x] NULL, ou sa valeur par défaut
- [ ] 0
- [ ] Une erreur est levée
> Une colonne absente est vide sauf si elle a un DEFAULT. (Une colonne NOT NULL sans valeur par défaut provoquerait une erreur.)

## Practice

Utilise `Client(id_client, nom, ville, tel, solde)` avec Karim (Tunis, 450.5), Sana (Sfax, 120) et Amine (Tunis, 500).

1. Insère Lina, de Sousse, téléphone 20887766, solde 300, id 4.
   <details><summary>Solution</summary>

   ```sql
   INSERT INTO Client (id_client, nom, ville, tel, solde)
   VALUES (4, 'Lina', 'Sousse', '20887766', 300);
   ```

   </details>
2. Donne à Sana la même ville qu'Amine, avec une sous-requête.
   <details><summary>Solution</summary>

   ```sql
   UPDATE Client
   SET ville = (SELECT ville FROM Client WHERE nom = 'Amine')
   WHERE nom = 'Sana';
   ```

   </details>
3. Supprime tous les clients dont le solde est inférieur à 200.
   <details><summary>Solution</summary>

   ```sql
   DELETE FROM Client WHERE solde < 200;
   ```

   </details>
4. TP 3, question 4.5 : le grade 4 doit devenir 2001 à 4000 et le grade 5 4001 à 9999. Écris les commandes, et dis quelles lignes d'EMP changent.
   <details><summary>Solution</summary>

   ```sql
   UPDATE SALGRADE SET HISAL = 4000 WHERE GRADE = 4;
   UPDATE SALGRADE SET LOSAL = 4001 WHERE GRADE = 5;
   ```

   Aucune ligne d'EMP ne change. SALGRADE est une table à part, et le grade d'un employé se trouve en comparant son salaire avec LOSAL et HISAL au moment de la requête.

   </details>
5. Dans le style du DS de 2025, sur les tables de la bibliothèque Lecteur(idLect, nom, prenom, ville), Livre(idLivre, titre, nbPages) et Emprunt(idLect, idLivre, duree), avec leurs clés. (a) Ajoute le lecteur (id=11, nom='Ben Salah', prenom='Sana', ville='Monastir') et le livre (id=501, titre='SQL facile', nbPages=250). (b) Le livre 'SQL facile' a maintenant 280 pages. (c) Le lecteur 11 emprunte le livre 501 pour 14 jours. (d) Cet emprunt passe à 21 jours. (e) Supprime les lecteurs qui habitent à Monastir.
   <details><summary>Solution</summary>

   ```sql
   INSERT INTO Lecteur (idLect, nom, prenom, ville) VALUES (11, 'Ben Salah', 'Sana', 'Monastir');
   INSERT INTO Livre (idLivre, titre, nbPages) VALUES (501, 'SQL facile', 250);

   UPDATE Livre SET nbPages = 280 WHERE titre = 'SQL facile';

   INSERT INTO Emprunt (idLect, idLivre, duree) VALUES (11, 501, 14);

   UPDATE Emprunt SET duree = 21 WHERE idLect = 11 AND idLivre = 501;

   DELETE FROM Emprunt
   WHERE idLect IN (SELECT idLect FROM Lecteur WHERE ville = 'Monastir');
   DELETE FROM Lecteur WHERE ville = 'Monastir';
   ```

   Les deux parents reçoivent leurs lignes avant l'emprunt qui pointe vers eux. Un emprunt se trouve avec les deux colonnes de la clé, donc le `WHERE` cite `idLect` et `idLivre`.

   La question (e) est le piège. Le lecteur 11 a encore un emprunt, donc supprimer d'abord le lecteur est refusé (`ORA-02292`). Supprime d'abord les enfants, puis le parent.

   </details>
