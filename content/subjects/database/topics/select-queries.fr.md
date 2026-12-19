---
id: select-queries
title: Lire les données avec SELECT
lang: fr
---

## Learn

`SELECT` lit des données et les affiche sous forme de table. Il ne change rien dans la base. Les questions 6.1 à 6.8 du TP 3 couvrent tout ce qu'il y a dans cette leçon, sur les tables `EMP` et `DEPT`. Les jointures et les sous-requêtes viennent dans la leçon suivante.

```sql
SELECT ENAME, SAL
FROM   EMP
WHERE  SAL > 2000
ORDER  BY SAL DESC;
```

Les six clauses viennent toujours dans cet ordre, et seules `SELECT` et `FROM` sont obligatoires :

```text
SELECT   colonnes ou expressions       -- quoi afficher
FROM     table                         -- où lire
WHERE    condition sur les lignes      -- quelles lignes garder
GROUP BY colonnes                      -- faire des groupes
HAVING   condition sur les groupes     -- quels groupes garder
ORDER BY colonnes [ASC | DESC]         -- dans quel ordre
```

### Colonnes, expressions et alias

- `SELECT *` affiche toutes les colonnes.
- Une **expression** calcule une nouvelle colonne : `SAL * 12`, `SAL + COMM`, `COMM / SAL`.
- Un **alias** nomme cette colonne dans le résultat : `SAL * 12 AS ANNUEL`. Mets des guillemets doubles pour des espaces ou des minuscules : `AS "Salaire annuel"`.
- Un alias de table s'écrit sans `AS` en Oracle : `FROM EMP e`.
- `DISTINCT` enlève les lignes en double : `SELECT DISTINCT JOB FROM EMP` donne 5 fonctions.

Un alias n'existe qu'une fois `SELECT` exécuté. Tu peux donc l'utiliser dans `ORDER BY`, mais pas dans `WHERE`, `GROUP BY` ou `HAVING`, qui s'exécutent avant.

### Les conditions dans WHERE

| Opérateur | Sens | Exemple sur EMP |
| --- | --- | --- |
| `= <> < > <= >=` | comparer | `SAL >= 3000` |
| `BETWEEN a AND b` | de a à b, bornes comprises | `SAL BETWEEN 1000 AND 2000` |
| `IN (liste)` | une des valeurs | `JOB IN ('CLERK', 'ANALYST')` |
| `LIKE` | un motif : `%` n'importe quel texte, `_` un caractère | `ENAME LIKE '_A%'` (deuxième lettre A) |
| `IS NULL`, `IS NOT NULL` | la valeur manque, ou est présente | `COMM IS NULL` |
| `AND`, `OR`, `NOT` | combiner | `JOB = 'SALESMAN' AND SAL > 1300` |

`AND` est évalué avant `OR`. Mets des parenthèses quand tu les mélanges : `WHERE DEPTNO = 30 AND (JOB = 'CLERK' OR SAL > 2000)`.

Le texte est comparé avec sa casse : `'smith'` ne correspond pas à `'SMITH'`. Les dates sont comparées comme des dates : `HIREDATE < TO_DATE('01-01-1982', 'DD-MM-YYYY')`.

<visual name="row-filter"></visual>

### NULL : la valeur manquante

NULL veut dire « inconnu ». Cela change trois choses :

1. **Les comparaisons.** `COMM = NULL` n'est jamais vrai. Écris `COMM IS NULL`. Un test comme `COMM < 500` n'est pas vrai non plus pour une commission NULL, donc la ligne est écartée.
2. **Les calculs.** Tout ce qui est combiné avec NULL donne NULL. Pour SMITH, `SAL + COMM` vaut NULL, pas 800.
3. **Le tri.** En Oracle, les NULL viennent **en dernier** dans un tri croissant et **en premier** dans un tri décroissant.

`NVL(x, v)` remplace un x NULL par v. `SAL + NVL(COMM, 0)` donne 800 pour SMITH.

```sql
-- TP 3, 6.1 : nom, salaire, commission et salaire + commission des SALESMAN
SELECT ENAME, SAL, COMM, SAL + NVL(COMM, 0) AS TOTAL
FROM   EMP
WHERE  JOB = 'SALESMAN';
```

Les quatre vendeurs ont une commission (celle de TURNER vaut 0), donc `SAL + COMM` donne ici les mêmes totaux : 1900, 1750, 2650, 1500. `NVL` est l'habitude qui garde la requête juste pour n'importe quel employé.

### Trier avec ORDER BY

`ORDER BY col` trie par ordre croissant, `ORDER BY col DESC` par ordre décroissant. Tu peux trier sur plusieurs colonnes, sur une expression ou sur un alias.

```sql
-- TP 3, 6.2 : ratio commission/salaire, le plus grand d'abord, les NULL à la fin
SELECT ENAME, COMM, SAL, COMM / SAL AS RATIO
FROM   EMP
ORDER  BY RATIO DESC NULLS LAST;
```

Résultat : MARTIN 1.12, WARD 0.4, ALLEN 0.1875, TURNER 0, puis les dix employés sans commission. Sans `NULLS LAST`, ces dix viendraient en premier, car un tri décroissant met les NULL en tête.

### Les fonctions d'agrégation

Une **fonction d'agrégation** transforme beaucoup de lignes en une seule valeur.

| Fonction | Résultat | Sur EMP |
| --- | --- | --- |
| `COUNT(*)` | nombre de lignes | 14 |
| `COUNT(col)` | nombre de valeurs non NULL | `COUNT(COMM)` = 4 |
| `COUNT(DISTINCT col)` | nombre de valeurs différentes | `COUNT(DISTINCT JOB)` = 5 |
| `SUM(col)` | total | `SUM(SAL)` = 29025 |
| `AVG(col)` | moyenne des valeurs non NULL | `AVG(COMM)` = 550 |
| `MIN(col)`, `MAX(col)` | plus petite, plus grande | `MAX(SAL)` = 5000 |

Toutes sauf `COUNT(*)` **ignorent les NULL**. C'est pourquoi `AVG(COMM)` vaut 2200 / 4 = 550, pas 2200 / 14. Si les commissions manquantes doivent compter comme 0, écris `AVG(NVL(COMM, 0))`.

```sql
SELECT COUNT(*) FROM EMP WHERE DEPTNO = 10;          -- 6.4 : 3
SELECT COUNT(COMM) FROM EMP;                         -- 6.5 : 4
SELECT COUNT(DISTINCT JOB) FROM EMP;                 -- 6.6 : 5
```

Pour 6.5, `COUNT(COMM)` compte TURNER, dont la commission vaut 0. Si « avoir une commission » veut dire plus de 0, écris `SELECT COUNT(*) FROM EMP WHERE COMM > 0`, qui donne 3. Dis quelle lecture tu as choisie.

### GROUP BY et HAVING

`GROUP BY` fait un groupe par valeur, et chaque fonction d'agrégation est calculée dans chaque groupe. Le résultat a **une ligne par groupe**.

```sql
-- TP 3, 6.7 : salaire moyen par fonction, sans les commissions
SELECT   JOB, ROUND(AVG(SAL), 2) AS SAL_MOY
FROM     EMP
GROUP BY JOB;
```

| JOB | SAL_MOY |
| --- | --- |
| ANALYST | 3000 |
| CLERK | 1037.5 |
| MANAGER | 2758.33 |
| PRESIDENT | 5000 |
| SALESMAN | 1400 |

**La règle d'or.** Dans une requête avec `GROUP BY`, chaque colonne du `SELECT` est soit dans le `GROUP BY`, soit dans une fonction d'agrégation. `SELECT JOB, ENAME, AVG(SAL) ... GROUP BY JOB` est refusé (`ORA-00979: not a GROUP BY expression`) : un groupe de 4 clerks a 4 noms, lequel Oracle afficherait-il ?

`HAVING` garde ou écarte des groupes entiers, après leur formation. `WHERE` garde ou écarte des lignes, avant. Une fonction d'agrégation ne peut apparaître que dans `HAVING`, jamais dans `WHERE`.

```sql
SELECT   DEPTNO, COUNT(*) AS NB
FROM     EMP
WHERE    SAL > 1000            -- lignes : on écarte d'abord SMITH et JAMES
GROUP BY DEPTNO
HAVING   COUNT(*) >= 4;        -- groupes : on garde les départements de 4 ou plus
```

<visual name="group-count"></visual>

<figure class="fig">
<svg viewBox="0 0 340 458" role="img" aria-label="L'ordre dans lequel Oracle exécute un SELECT">
<rect class="f-box" x="20" y="2" width="300" height="62" rx="10"/>
<circle class="f-y" cx="44.0" cy="33.0" r="13"/>
<text class="f-b f-yt" x="44" y="38.6">1</text>
<text class="f-c f-b f-l" x="68" y="28.2">FROM</text>
<text class="f-s f-l" x="68" y="49.9">prend les tables</text>
<path class="f-line" d="M170,65 L170.0,71.0"/>
<polygon class="f-head" points="170.0,79.0 164.0,68.0 176.0,68.0"/>
<rect class="f-box" x="20" y="80" width="300" height="62" rx="10"/>
<circle class="f-y" cx="44.0" cy="111.0" r="13"/>
<text class="f-b f-yt" x="44" y="116.6">2</text>
<text class="f-c f-b f-l" x="68" y="106.2">WHERE</text>
<text class="f-s f-l" x="68" y="127.9">filtre les lignes</text>
<path class="f-line" d="M170,143 L170.0,149.0"/>
<polygon class="f-head" points="170.0,157.0 164.0,146.0 176.0,146.0"/>
<rect class="f-box" x="20" y="158" width="300" height="62" rx="10"/>
<circle class="f-y" cx="44.0" cy="189.0" r="13"/>
<text class="f-b f-yt" x="44" y="194.6">3</text>
<text class="f-c f-b f-l" x="68" y="184.2">GROUP BY</text>
<text class="f-s f-l" x="68" y="205.9">fait les groupes</text>
<path class="f-line" d="M170,221 L170.0,227.0"/>
<polygon class="f-head" points="170.0,235.0 164.0,224.0 176.0,224.0"/>
<rect class="f-box" x="20" y="236" width="300" height="62" rx="10"/>
<circle class="f-y" cx="44.0" cy="267.0" r="13"/>
<text class="f-b f-yt" x="44" y="272.6">4</text>
<text class="f-c f-b f-l" x="68" y="262.2">HAVING</text>
<text class="f-s f-l" x="68" y="283.9">filtre les groupes</text>
<path class="f-line" d="M170,299 L170.0,305.0"/>
<polygon class="f-head" points="170.0,313.0 164.0,302.0 176.0,302.0"/>
<rect class="f-box" x="20" y="314" width="300" height="62" rx="10"/>
<circle class="f-y" cx="44.0" cy="345.0" r="13"/>
<text class="f-b f-yt" x="44" y="350.6">5</text>
<text class="f-c f-b f-l" x="68" y="340.2">SELECT</text>
<text class="f-s f-l" x="68" y="361.9">garde les colonnes demandées</text>
<path class="f-line" d="M170,377 L170.0,383.0"/>
<polygon class="f-head" points="170.0,391.0 164.0,380.0 176.0,380.0"/>
<rect class="f-box" x="20" y="392" width="300" height="62" rx="10"/>
<circle class="f-y" cx="44.0" cy="423.0" r="13"/>
<text class="f-b f-yt" x="44" y="428.6">6</text>
<text class="f-c f-b f-l" x="68" y="418.2">ORDER BY</text>
<text class="f-s f-l" x="68" y="439.9">trie le résultat</text>
</svg>
</figure>

<p class="caption">Oracle exécute les clauses dans cet ordre, pas dans l'ordre où tu les écris.</p>

### Exemple corrigé : TP 3, question 6.8

**Question.** Total des salaires du département SALES.

**Étape 1 : où est chaque morceau ?** Les salaires sont dans `EMP`. Le nom SALES est dans `DEPT`. `EMP` n'a que le numéro `DEPTNO`.

**Étape 2 : trouver le numéro.** Une petite requête entre parenthèses le donne :

```sql
SELECT DEPTNO FROM DEPT WHERE DNAME = 'SALES'       -- 30
```

**Étape 3 : additionner les salaires de ce département.**

```sql
SELECT SUM(SAL) AS TOTAL
FROM   EMP
WHERE  DEPTNO = (SELECT DEPTNO FROM DEPT WHERE DNAME = 'SALES');
```

Résultat : 1600 + 1250 + 1250 + 2850 + 1500 + 950 = **9400**. Une jointure donne la même réponse ; la leçon suivante la montre.

<details><summary>Vérifie-toi : TP 3, 6.3 : le nom des employés dont la commission est inférieure à 25 % de leur salaire. Combien de lignes ?</summary>

```sql
SELECT ENAME FROM EMP WHERE COMM < 0.25 * SAL;
```

Deux : ALLEN (300 < 400) et TURNER (0 < 375). WARD (500 > 312,5) et MARTIN échouent au test. Les dix employés avec une commission NULL sont écartés, car `NULL < x` n'est jamais vrai. Si « pas de commission » doit compter comme 0, écris `NVL(COMM, 0) < 0.25 * SAL`.

</details>

### Erreurs fréquentes

- `WHERE COMM = NULL`. Ce n'est jamais vrai : écris `IS NULL`.
- `SAL + COMM` quand COMM peut être NULL. Écris `SAL + NVL(COMM, 0)`.
- `WHERE COUNT(*) > 2`. Une condition sur une agrégation va dans `HAVING`.
- Une colonne du `SELECT` ni groupée ni agrégée (`ORA-00979`).
- Utiliser un alias de colonne dans `WHERE`. Répète plutôt l'expression.
- Oublier `NULLS LAST` dans un tri décroissant sur une colonne qui a des NULL.
- Écrire `AS` devant un alias de table, comme la diapo du chapitre 3 (`FROM Employe AS e`). Oracle refuse avec `ORA-00933: SQL command not properly ended`. Écris `FROM Employe e` ; `AS` sert seulement aux alias de colonnes.

### En une phrase

`SELECT` affiche ce que tu demandes sur les lignes qui passent le `WHERE`, `GROUP BY` et `HAVING` travaillent sur des groupes, et NULL n'est jamais égal à rien.

## Learn (beginner)

Cette version part de zéro. `SELECT`, c'est la façon de poser une question à la base. Tu construis une requête clause par clause, sur la table `EMP` du TP 3, et tu vérifies chaque réponse sur les données.

### Ce que tu sauras faire

- Afficher les colonnes voulues, avec des calculs et des noms clairs.
- Ne garder que les lignes voulues avec `WHERE`.
- Gérer les valeurs vides (NULL) sans obtenir de fausses réponses.
- Trier, compter, additionner et faire des moyennes.
- Faire des groupes avec `GROUP BY` et les filtrer avec `HAVING`.

### Étape 1 : la plus petite requête

```sql
SELECT ENAME, SAL
FROM   EMP;
```

Deux parties, toujours :

- `SELECT` = **quelles colonnes** tu veux voir.
- `FROM` = **de quelle table** elles viennent.

Oracle répond avec une petite table : les 14 noms et salaires. `SELECT *` veut dire « toutes les colonnes ».

<details><summary>Essaie : affiche le nom et la fonction de chaque employé.</summary>

```sql
SELECT ENAME, JOB FROM EMP;
```

</details>

### Étape 2 : WHERE garde certaines lignes

```sql
SELECT ENAME, SAL
FROM   EMP
WHERE  SAL > 2000;
```

`WHERE` est un test. Oracle l'essaie sur chaque ligne et ne garde que celles où il est vrai. Ici : JONES, BLAKE, CLARK, SCOTT, KING et FORD.

Le texte va entre apostrophes, en majuscules comme il est rangé : `WHERE JOB = 'CLERK'`.

<details><summary>Essaie : affiche le nom des employés du département 30.</summary>

```sql
SELECT ENAME FROM EMP WHERE DEPTNO = 30;
```

ALLEN, WARD, MARTIN, BLAKE, TURNER, JAMES.

</details>

### Étape 3 : d'autres façons de tester

| Tu veux | Tu écris |
| --- | --- |
| entre deux valeurs (comprises) | `SAL BETWEEN 1000 AND 2000` |
| une valeur d'une liste | `JOB IN ('CLERK', 'ANALYST')` |
| un nom qui commence par S | `ENAME LIKE 'S%'` |
| deux tests, tous deux vrais | `JOB = 'SALESMAN' AND SAL > 1300` |
| deux tests, au moins un vrai | `JOB = 'CLERK' OR JOB = 'ANALYST'` |

Dans `LIKE`, `%` veut dire « n'importe quelles lettres, ou aucune », et `_` veut dire « exactement une lettre ».

<details><summary>Essaie : quels noms trouve ENAME LIKE '_A%' ?</summary>

Les noms dont la **deuxième** lettre est A : WARD, MARTIN, JAMES.

</details>

### Étape 4 : NULL, la case vide

SMITH n'a pas de commission, donc la case `COMM` de SMITH est vide : NULL. NULL veut dire « inconnu ». Trois règles en découlent.

**Règle 1 : pour trouver les cases vides, écris `IS NULL`.**

```sql
SELECT ENAME FROM EMP WHERE COMM IS NULL;
```

`COMM = NULL` ne trouve jamais rien. Rien n'est « égal » à un inconnu.

**Règle 2 : un calcul avec NULL donne NULL.** Pour SMITH, `SAL + COMM` ne vaut pas 800 : il vaut NULL.

**Règle 3 : `NVL` remplit la case vide.** `NVL(COMM, 0)` veut dire « COMM, ou 0 si elle est vide ».

```sql
SELECT ENAME, SAL + NVL(COMM, 0) FROM EMP;
```

Maintenant SMITH affiche 800.

<details><summary>Essaie : combien vaut 1250 + NULL ? Et 1250 + NVL(NULL, 0) ?</summary>

1250 + NULL vaut NULL. 1250 + NVL(NULL, 0) vaut 1250 + 0 = 1250.

</details>

### Étape 5 : des calculs et des noms de colonnes

Tu peux calculer dans `SELECT` :

```sql
SELECT ENAME, SAL * 12 AS ANNUEL
FROM   EMP;
```

`AS ANNUEL` donne un nom à la nouvelle colonne dans le résultat. Sans lui, la colonne s'appellerait `SAL*12`.

<details><summary>Essaie (TP 3, 6.1) : nom, salaire, commission et salaire + commission des SALESMAN.</summary>

```sql
SELECT ENAME, SAL, COMM, SAL + NVL(COMM, 0) AS TOTAL
FROM   EMP
WHERE  JOB = 'SALESMAN';
```

ALLEN 1900, WARD 1750, MARTIN 2650, TURNER 1500.

</details>

### Étape 6 : ORDER BY trie

```sql
SELECT ENAME, SAL FROM EMP ORDER BY SAL;        -- le plus petit d'abord
SELECT ENAME, SAL FROM EMP ORDER BY SAL DESC;   -- le plus grand d'abord
```

`ORDER BY` vient toujours en dernier. `DESC` veut dire « décroissant », du grand au petit.

**Où vont les valeurs vides ?** Oracle met les NULL **en dernier** en montant, et **en premier** en descendant. Pour les pousser quand même à la fin, ajoute `NULLS LAST` :

```sql
ORDER BY COMM DESC NULLS LAST
```

<details><summary>Essaie : pourquoi la question 6.2 du TP 3 a-t-elle besoin de NULLS LAST ?</summary>

Elle trie par commission/salaire du plus grand au plus petit. Dix employés n'ont pas de commission, donc leur ratio est NULL. En descendant, Oracle afficherait ces dix en premier. `NULLS LAST` les met à la fin, comme le demande le TP.

</details>

### Étape 7 : DISTINCT enlève les répétitions

```sql
SELECT JOB FROM EMP;            -- 14 lignes, CLERK apparaît 4 fois
SELECT DISTINCT JOB FROM EMP;   -- 5 lignes, chaque fonction une fois
```

<details><summary>Essaie : affiche une fois chaque numéro de département qui a des employés.</summary>

`SELECT DISTINCT DEPTNO FROM EMP;` donne 10, 20 et 30. Le département 40 n'a personne.

</details>

### Étape 8 : compter et additionner

Ces fonctions transforment beaucoup de lignes en **un seul** nombre :

| Tu veux | Tu écris | Sur EMP |
| --- | --- | --- |
| combien de lignes | `COUNT(*)` | 14 |
| combien de cases remplies dans une colonne | `COUNT(COMM)` | 4 |
| combien de valeurs différentes | `COUNT(DISTINCT JOB)` | 5 |
| le total | `SUM(SAL)` | 29025 |
| la moyenne | `AVG(SAL)` | environ 2073 |
| le plus petit, le plus grand | `MIN(SAL)`, `MAX(SAL)` | 800, 5000 |

Toutes **sautent les cases vides**, sauf `COUNT(*)`, qui compte les lignes.

```sql
SELECT COUNT(*) FROM EMP WHERE DEPTNO = 10;    -- TP 3, 6.4 : 3
```

<details><summary>Essaie : pourquoi COUNT(COMM) donne-t-il 4 et pas 14 ?</summary>

Seuls 4 employés ont quelque chose dans COMM : ALLEN, WARD, MARTIN et TURNER (TURNER a 0, qui est une valeur). Les 10 autres cases sont vides, et `COUNT(COMM)` les saute.

</details>

### Étape 9 : GROUP BY, une réponse par groupe

`AVG(SAL)` seul donne une moyenne pour tout le monde. Pour avoir une moyenne **par fonction**, fais des groupes :

```sql
SELECT   JOB, AVG(SAL)
FROM     EMP
GROUP BY JOB;
```

Imagine-le : Oracle range les 14 lignes en 5 tas, un par fonction. Puis il calcule la moyenne de chaque tas. Les 4 CLERK gagnent 800, 1100, 950 et 1300, donc leur moyenne est 4150 / 4 = 1037,5.

**La règle :** avec `GROUP BY`, chaque colonne du `SELECT` doit être dans le `GROUP BY`, ou dans une fonction comme `AVG`. `SELECT JOB, ENAME, AVG(SAL) ... GROUP BY JOB` est refusé : un tas de 4 clerks a 4 noms, et Oracle ne peut pas en afficher un seul.

<details><summary>Essaie : compte les employés de chaque département.</summary>

```sql
SELECT DEPTNO, COUNT(*) FROM EMP GROUP BY DEPTNO;
```

10 → 3, 20 → 5, 30 → 6.

</details>

### Étape 10 : HAVING garde certains groupes

`WHERE` choisit des **lignes**, avant que les tas soient faits. `HAVING` choisit des **tas**, après.

```sql
SELECT   DEPTNO, COUNT(*)
FROM     EMP
GROUP BY DEPTNO
HAVING   COUNT(*) > 4;
```

Résultat : 20 (5 personnes) et 30 (6 personnes). Le département 10 n'en a que 3.

Un test sur `COUNT`, `SUM` ou `AVG` va toujours dans `HAVING`. `WHERE COUNT(*) > 4` est refusé, car le comptage n'a pas encore eu lieu quand `WHERE` s'exécute.

<details><summary>Essaie : les fonctions dont le salaire moyen dépasse 2000.</summary>

```sql
SELECT JOB, AVG(SAL) FROM EMP GROUP BY JOB HAVING AVG(SAL) > 2000;
```

ANALYST 3000, MANAGER 2758,33, PRESIDENT 5000.

</details>

### Méthode pour l'examen : écrire n'importe quel SELECT

1. Quelle **table** ? Écris `FROM`.
2. Quelles **lignes** ? Écris `WHERE`.
3. « Par » ou « pour chaque » ? Écris `GROUP BY` sur cette colonne.
4. Une condition sur un nombre, une somme ou une moyenne ? Écris `HAVING`.
5. Quoi **afficher** ? Écris `SELECT`, avec `NVL` là où une valeur peut être vide.
6. « Trié », « par ordre décroissant » ? Écris `ORDER BY`, et pense à `NULLS LAST`.
7. Écris-les dans l'ordre `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`.
8. Un alias de table n'a pas de `AS` : `FROM Employe e`. Un alias de colonne peut en avoir un : `salaire AS salaire_annuel`.

### Exercice type examen, résolu lentement

**Question (TP 3, 6.7 et 6.5).** (a) Le salaire moyen par fonction, sans tenir compte des commissions. (b) Le nombre d'employés ayant une commission.

**(a), avec la méthode.**

1. Table : `EMP`.
2. Lignes : toutes, donc pas de `WHERE`.
3. « Par fonction » : `GROUP BY JOB`.
4. Pas de condition sur les groupes : pas de `HAVING`.
5. Afficher la fonction et le salaire moyen. « Sans les commissions » veut juste dire : utilise `SAL`, pas `SAL + COMM`.

```sql
SELECT   JOB, AVG(SAL) AS SAL_MOY
FROM     EMP
GROUP BY JOB;
```

Vérifie un groupe à la main : les 3 managers gagnent 2975, 2850 et 2450. Total 8275, divisé par 3 donne 2758,33. Ça correspond.

**(b), avec la méthode.**

1. Table : `EMP`.
2. Lignes : les employés qui ont une commission.
3. Pas de « par » : pas de `GROUP BY`.
5. Afficher un nombre.

Deux réponses honnêtes existent :

```sql
SELECT COUNT(COMM) FROM EMP;              -- 4 : toutes les cases remplies, le 0 de TURNER compris
SELECT COUNT(*) FROM EMP WHERE COMM > 0;  -- 3 : seulement les commissions au-dessus de 0
```

TURNER a une commission de 0. Est-ce « avoir une commission » ? La question ne le dit pas. À l'examen, choisis-en une et écris une ligne pour dire quelle lecture tu as choisie.

### À retenir

- `SELECT` colonnes, `FROM` table, `WHERE` lignes. Dans cet ordre.
- Le texte entre apostrophes et en majuscules. `LIKE` avec `%` et `_`.
- Vide = NULL : teste-le avec `IS NULL`, remplis-le avec `NVL(col, 0)`.
- `ORDER BY ... DESC NULLS LAST` met les vides à la fin.
- `COUNT(*)` compte les lignes ; `COUNT(col)`, `SUM`, `AVG`, `MIN`, `MAX` sautent les cases vides.
- « Par quelque chose » veut dire `GROUP BY`. Un test sur un nombre ou une moyenne va dans `HAVING`.

## Key points

- `SELECT cols FROM table WHERE condition`. `*` désigne toutes les colonnes.
- `DISTINCT` supprime les doublons. Un alias de colonne utilise `AS`. Sous Oracle, un alias de table n'a pas de `AS`.
- Conditions : `IS NULL`, `IN`, `BETWEEN`, `LIKE` (`%` et `_`), combinées avec `AND`, `OR`, `NOT`.
- Agrégats : `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`.
- `ORDER BY col [ASC|DESC]` trie. L'ordre croissant est l'ordre par défaut.
- `GROUP BY` fait des groupes. `HAVING` filtre les groupes. `WHERE` filtre les lignes avant le regroupement.

## Cards

Q: Que vaut `sal + comm` quand comm est NULL ?
A: NULL. Utilise `sal + NVL(comm, 0)`.

Q: Comment mettre les NULL à la fin d'un tri décroissant sous Oracle ?
A: `ORDER BY col DESC NULLS LAST`

Q: `COUNT(*)` ou `COUNT(comm)` ?
A: `COUNT(*)` compte toutes les lignes. `COUNT(comm)` ignore les lignes où comm est NULL.

Q: Syntaxe de base de SELECT ?
A: `SELECT colonnes FROM table WHERE condition;`

Q: Comment tester une valeur absente ?
A: `col IS NULL` (jamais `= NULL`).

Q: Que trouve `LIKE '_r%'` ?
A: Le texte dont le deuxième caractère est r. `%` est n'importe quel texte, `_` un seul caractère.

Q: Que fait DISTINCT ?
A: Supprime les lignes en double du résultat.

Q: Cite les cinq fonctions d'agrégat.
A: COUNT, SUM, AVG, MIN, MAX.

Q: Trier du plus grand au plus petit ?
A: `ORDER BY col DESC`

Q: WHERE ou HAVING ?
A: WHERE filtre les lignes avant le regroupement. HAVING filtre les groupes après le GROUP BY.

Q: Compter les employés par département ?
A: `SELECT DEPTNO, COUNT(*) FROM EMP GROUP BY DEPTNO;`

Q: Alias de table sous Oracle ?
A: `FROM EMP e`, sans AS.

Q: Oracle accepte-t-il `SELECT e.nom FROM Employe AS e` ?
A: Non : `ORA-00933`. Un alias de table s'écrit sans `AS` : `FROM Employe e`.

## Quiz

### Laquelle trouve les produits dont la couleur n'est pas saisie ?
- [ ] `WHERE color = NULL`
- [x] `WHERE color IS NULL`
- [ ] `WHERE color = ''`
> Comparer à NULL avec = ne marche jamais. Utilise IS NULL.

### Quelle clause garde seulement les départements de plus de 2 employés ?
- [ ] `WHERE COUNT(*) > 2`
- [x] `HAVING COUNT(*) > 2`
- [ ] `ORDER BY COUNT(*) > 2`
> Le comptage existe après le regroupement, donc le filtre va dans HAVING.

### Que trouve `desprod LIKE '_r%'` ?
- [ ] Les noms qui commencent par r
- [x] Les noms dont la deuxième lettre est r
- [ ] Les noms qui finissent par r
> `_` est exactement un caractère, puis r, puis n'importe quoi.

### `ORDER BY DEPTNO, SAL DESC` signifie :
- [x] Trier par département, puis par salaire du plus grand au plus petit dans chaque département
- [ ] Trier seulement par salaire
- [ ] Trier par département du plus grand au plus petit
> DESC ne s'applique qu'à la colonne qu'il suit.

### Quelle requête compte les employés ?
- [x] `SELECT COUNT(*) FROM EMP;`
- [ ] `SELECT COUNT FROM EMP;`
- [ ] `SELECT * COUNT EMP;`
> COUNT(*) est une fonction d'agrégat utilisée dans la liste du SELECT.

## Practice

Utilise `EMP(EMPNO, ENAME, JOB, MGR, HIREDATE, SAL, COMM, DEPTNO)`.

1. Affiche chaque département une fois, avec le nombre de ses employés, seulement s'il en a plus de 2.
   <details><summary>Solution</summary>

   ```sql
   SELECT DEPTNO, COUNT(*) AS NB
   FROM EMP
   GROUP BY DEPTNO
   HAVING COUNT(*) > 2;
   ```

   </details>
2. Affiche les postes dont le salaire moyen dépasse 1300.
   <details><summary>Solution</summary>

   ```sql
   SELECT JOB, AVG(SAL) AS AVG_SAL
   FROM EMP
   GROUP BY JOB
   HAVING AVG(SAL) > 1300;
   ```

   </details>
3. Compte les employés qui gagnent plus de 1200, par département, en gardant les départements qui ont plus d'un tel employé.
   <details><summary>Solution</summary>

   ```sql
   SELECT DEPTNO, COUNT(*) AS NB
   FROM EMP
   WHERE SAL > 1200
   GROUP BY DEPTNO
   HAVING COUNT(*) > 1;
   ```

   Le WHERE retire d'abord les petits salaires, puis les groupes sont faits.

   </details>
4. TP 3, 6.2 : nom, commission, salaire et ratio commission/salaire, du plus grand ratio au plus petit, avec les employés sans commission à la fin.
   <details><summary>Solution</summary>

   ```sql
   SELECT ENAME, COMM, SAL, COMM / SAL AS RATIO
   FROM   EMP
   ORDER  BY RATIO DESC NULLS LAST;
   ```

   MARTIN (1.12) vient en premier et TURNER (0) est le dernier qui a une valeur. Un tri décroissant met les NULL en tête en Oracle, donc c'est `NULLS LAST` qui envoie à la fin les dix employés sans commission.

   </details>
