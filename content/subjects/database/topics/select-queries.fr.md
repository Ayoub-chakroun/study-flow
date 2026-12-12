---
id: select-queries
title: Lire les données avec SELECT
lang: fr
---

## Learn

`SELECT` lit les données. C'est la commande SQL la plus utilisée.

```sql
SELECT name, salary
FROM Employee
WHERE salary > 1200;
```

`SELECT` liste les colonnes, `FROM` nomme la table, `WHERE` garde les lignes qui passent un test. `SELECT *` veut dire toutes les colonnes. Pas de `WHERE` veut dire toutes les lignes.

### Alias et DISTINCT

Un **alias** renomme une colonne ou une table dans le résultat, pour le rendre lisible.

```sql
SELECT name, salary * 12 AS yearly_salary FROM Employee e;
```

Sous Oracle, un alias de colonne peut utiliser `AS`, mais un alias de table s'écrit sans : `FROM Employee e`.

`DISTINCT` supprime les lignes en double.

```sql
SELECT DISTINCT department FROM Employee;
```

### Les conditions

| Opérateur | Signification | Exemple |
| --- | --- | --- |
| `= <> < > <= >=` | Comparer | `qty > 20` |
| `IS NULL` | La valeur est absente | `color IS NULL` |
| `IN (liste)` | Égale à l'une des valeurs | `color IN ('R', 'B')` |
| `BETWEEN a AND b` | De a à b, bornes comprises | `price BETWEEN 100 AND 200` |
| `LIKE` | Motif. `%` est n'importe quel texte, `_` un seul caractère | `name LIKE 'o%'` |
| `AND OR NOT` | Combiner des conditions | `NOT IN`, `NOT LIKE` |

`LIKE '_r%'` trouve les noms dont la deuxième lettre est `r`.

<visual name="row-filter"></visual>

### Les fonctions d'agrégat

Un **agrégat** réduit plusieurs lignes à une seule valeur.

| Fonction | Résultat |
| --- | --- |
| `COUNT(*)` | Nombre de lignes |
| `SUM(col)` | Total |
| `AVG(col)` | Moyenne |
| `MIN(col)`, `MAX(col)` | Plus petit, plus grand |

### Trier, grouper

`ORDER BY col [ASC | DESC]` trie le résultat. L'ordre croissant est l'ordre par défaut.

`GROUP BY` fait un groupe par valeur, et l'agrégat travaille dans chaque groupe. `HAVING` filtre les groupes une fois formés.

```sql
SELECT department, COUNT(*) AS nb
FROM Employee
WHERE salary > 1200
GROUP BY department
HAVING COUNT(*) > 1;
```

<visual name="group-count"></visual>

```mermaid
flowchart LR
  F[FROM] --> W["WHERE<br/>filtre les lignes"] --> G[GROUP BY<br/>fait les groupes] --> H["HAVING<br/>filtre les groupes"] --> S[SELECT] --> O[ORDER BY]
```

<p class="caption">La base travaille dans cet ordre, pas dans l'ordre où tu écris SELECT en premier.</p>

<details><summary>Vérifie-toi : WHERE ou HAVING pour garder les départements de plus de 2 employés ?</summary>

HAVING. Le comptage n'existe qu'après le regroupement, et WHERE s'exécute avant.

</details>

### NULL dans les calculs et les tris

Tout calcul avec NULL donne NULL. Pour un vendeur sans commission, `sal + comm` vaut NULL, pas `sal`. `NVL(x, v)` remplace un NULL par v :

```sql
SELECT ename, sal, comm, sal + NVL(comm, 0) AS total
FROM EMP
WHERE job = 'SALESMAN';
```

Sous Oracle, les NULL viennent en premier dans un tri décroissant. `NULLS LAST` les envoie à la fin :

```sql
SELECT ename, comm, sal, comm / sal AS ratio
FROM EMP
ORDER BY ratio DESC NULLS LAST;
```

`COUNT(*)` compte les lignes. `COUNT(comm)` ne compte que les lignes où comm n'est pas NULL. `COUNT(DISTINCT job)` compte les postes différents.

### Erreurs fréquentes

- `= NULL` ne marche jamais. Écris `IS NULL`.
- Écrire `WHERE COUNT(*) > 2`. Les agrégats dans une condition sur les groupes vont dans `HAVING`.
- Sélectionner une colonne qui n'est ni dans le `GROUP BY` ni un agrégat.

## Learn (beginner)

### Poser une question à la table

`SELECT` sert à poser une question à une table. « Montre-moi les noms et salaires des employés qui gagnent plus de 1200. »

```sql
SELECT name, salary
FROM Employee
WHERE salary > 1200;
```

Trois parties, dans cet ordre :

1. `SELECT` : quelles colonnes veux-tu ?
2. `FROM` : de quelle table ?
3. `WHERE` : quelles lignes ? (facultatif)

Utilise `SELECT *` pour toutes les colonnes. Omets le `WHERE` pour toutes les lignes. La table elle-même n'est jamais modifiée. Tu regardes seulement.

### Exemple complet : une table Product

| numprod | desprod | color | qty_stk | price |
| --- | --- | --- | --- | --- |
| 1 | orange | R | 30 | 150 |
| 2 | sugar | NULL | 10 | 80 |
| 3 | salt | B | 50 | 210 |

1. Tous les noms : `SELECT desprod FROM Product;`
2. Les produits avec un stock supérieur à 20 : `SELECT numprod, desprod FROM Product WHERE qty_stk > 20;`
3. Les différentes couleurs : `SELECT DISTINCT color FROM Product;`

`DISTINCT` affiche chaque valeur une seule fois.

### Donner des noms (alias)

Un calcul a un nom de colonne peu lisible. Donne-lui un joli nom.

```sql
SELECT name, salary * 12 AS yearly_salary FROM Employee;
```

On peut aussi raccourcir un nom de table : `FROM Employee e`, puis écrire `e.name`. Sous Oracle, ne mets pas `AS` avant un alias de table.

### De meilleures conditions

Le `WHERE` a des mots pratiques.

- `IN` : « fait partie de ces valeurs ». `color IN ('R', 'B', 'G')`
- `BETWEEN` : « de ceci à cela ». `price BETWEEN 100 AND 200`
- `LIKE` : « ressemble à ceci ». `%` veut dire n'importe quel texte, `_` exactement une lettre. `desprod LIKE 'o%'` veut dire « commence par o ». `'_r%'` veut dire « la deuxième lettre est r ».
- `IS NULL` : « n'a pas de valeur ». N'écris pas `= NULL`. Ça ne marche jamais.

Combine les conditions avec `AND`, `OR` et `NOT`.

<details><summary>Vérifie-toi : les produits dont le nom commence par o ou par s</summary>

```sql
SELECT numprod, desprod FROM Product
WHERE desprod LIKE 'o%' OR desprod LIKE 's%';
```

</details>

<visual name="row-filter"></visual>

### Compter et additionner : les agrégats

Parfois, tu veux une seule réponse sur plusieurs lignes.

- `COUNT(*)` : combien de lignes.
- `SUM`, `AVG` : total et moyenne.
- `MIN`, `MAX` : plus petit et plus grand.

`SELECT COUNT(*) FROM Employee;` renvoie un seul nombre.

### Trier

```sql
SELECT name, salary FROM Employee ORDER BY salary DESC;
```

`ORDER BY` trie. Utilise `DESC` pour le plus grand en premier. Sans lui, l'ordre est croissant. On peut trier sur plusieurs colonnes : `ORDER BY department, salary DESC`.

### Les groupes

Et si tu veux un comptage pour chaque département ? Utilise `GROUP BY`. Il met les lignes qui ont la même valeur dans un même groupe, puis l'agrégat travaille groupe par groupe.

```sql
SELECT department, COUNT(*) AS nb
FROM Employee
GROUP BY department;
```

<visual name="group-count"></visual>

Pour ne garder que certains groupes, ajoute `HAVING`. Vois-le comme un `WHERE` pour les groupes.

```sql
SELECT department, COUNT(*) AS nb
FROM Employee
GROUP BY department
HAVING COUNT(*) > 2;
```

Quand les deux apparaissent, `WHERE` filtre d'abord les lignes, puis les groupes sont faits, puis `HAVING` filtre les groupes.

```mermaid
flowchart LR
  F[FROM] --> W["WHERE<br/>filtre les lignes"] --> G[GROUP BY<br/>fait les groupes] --> H["HAVING<br/>filtre les groupes"] --> S[SELECT] --> O[ORDER BY]
```

<details><summary>Vérifie-toi : le salaire moyen par poste, seulement pour les postes dont la moyenne dépasse 1300</summary>

```sql
SELECT job, AVG(salary) AS average
FROM Employee
GROUP BY job
HAVING AVG(salary) > 1300;
```

</details>

### Erreurs des étudiants

- Écrire `= NULL` au lieu de `IS NULL`.
- Utiliser un agrégat dans le `WHERE`. Utilise `HAVING`.
- Mettre dans le `SELECT` une colonne simple qui n'est pas dans le `GROUP BY`.
- Oublier que `DISTINCT` supprime les lignes en double de tout le résultat.

### En une phrase

SELECT choisit les colonnes, FROM nomme la table, WHERE filtre les lignes, GROUP BY avec HAVING travaille sur des groupes, et ORDER BY trie.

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
A: `SELECT dept, COUNT(*) FROM Employee GROUP BY dept;`

Q: Alias de table sous Oracle ?
A: `FROM Employee e`, sans AS.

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

### `ORDER BY departement, salaire DESC` signifie :
- [x] Trier par département, puis par salaire du plus grand au plus petit dans chaque département
- [ ] Trier seulement par salaire
- [ ] Trier par département du plus grand au plus petit
> DESC ne s'applique qu'à la colonne qu'il suit.

### Quelle requête compte les employés ?
- [x] `SELECT COUNT(*) FROM Employe;`
- [ ] `SELECT COUNT FROM Employe;`
- [ ] `SELECT * COUNT Employe;`
> COUNT(*) est une fonction d'agrégat utilisée dans la liste du SELECT.

## Practice

Utilise `Employe(id_emp, nom, poste, salaire, departement)`.

1. Affiche chaque département une fois, avec le nombre de ses employés, seulement s'il en a plus de 2.
   <details><summary>Solution</summary>

   ```sql
   SELECT departement, COUNT(*) AS nb
   FROM Employe
   GROUP BY departement
   HAVING COUNT(*) > 2;
   ```

   </details>
2. Affiche les postes dont le salaire moyen dépasse 1300.
   <details><summary>Solution</summary>

   ```sql
   SELECT poste, AVG(salaire) AS moyenne
   FROM Employe
   GROUP BY poste
   HAVING AVG(salaire) > 1300;
   ```

   </details>
3. Compte les employés qui gagnent plus de 1200, par département, en gardant les départements qui ont plus d'un tel employé.
   <details><summary>Solution</summary>

   ```sql
   SELECT departement, COUNT(*) AS nb
   FROM Employe
   WHERE salaire > 1200
   GROUP BY departement
   HAVING COUNT(*) > 1;
   ```

   Le WHERE retire d'abord les petits salaires, puis les groupes sont faits.

   </details>
