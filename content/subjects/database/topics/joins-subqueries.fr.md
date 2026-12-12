---
id: joins-subqueries
title: Jointures et sous-requêtes
lang: fr
---

## Learn

Les vraies questions utilisent plus d'une table. Il y a deux outils : une **jointure** met côte à côte les lignes de deux tables, et une **sous-requête** est une requête à l'intérieur d'une autre requête. Les TP (TP3) utilisent les deux.

Les exemples utilisent les tables du TP3 :

```
DEPT(NumDept, NomDept, Lieu, Directeur)
EMP(Matr, NomE, Poste, DateEmb, Sup, Salaire, Comm, #NumDept)
PROJECT(CodeP, NomP)
PARTICIPATION(#Matr, #CodeP)
```

### La jointure

Une jointure associe des lignes grâce à une clé étrangère.

```sql
SELECT e.NomE, d.NomDept
FROM EMP e
JOIN DEPT d ON e.NumDept = d.NumDept;
```

`ON` dit quelles colonnes doivent correspondre. Seuls les employés qui ont un département apparaissent. L'ancienne écriture donne le même résultat :

```sql
SELECT e.NomE, d.NomDept
FROM EMP e, DEPT d
WHERE e.NumDept = d.NumDept;
```

Écris toujours la condition de correspondance. Sans elle, chaque ligne d'une table est associée à chaque ligne de l'autre.

<visual name="join-match"></visual>

### La sous-requête

Une sous-requête renvoie une valeur ou une liste, que la requête externe utilise.

```sql
-- les employés qui ne travaillent sur aucun projet
SELECT NomE FROM EMP
WHERE Matr NOT IN (SELECT Matr FROM PARTICIPATION);

-- les employés payés moins que la moyenne
SELECT NomE FROM EMP
WHERE Salaire < (SELECT AVG(Salaire) FROM EMP);
```

```mermaid
flowchart TD
  A["La requête interne s'exécute d'abord<br/>SELECT AVG(Salaire) FROM EMP"] --> B["Elle renvoie une valeur, 1450"]
  B --> C["La requête externe l'utilise<br/>WHERE Salaire < 1450"]
```

<p class="caption">Une seule valeur va avec une comparaison. Une liste va avec IN ou NOT IN.</p>

### Joindre, grouper et compter

Les départements dont les employés participent à tous les projets :

```sql
SELECT d.NumDept
FROM DEPT d
JOIN EMP e ON d.NumDept = e.NumDept
JOIN PARTICIPATION p ON p.Matr = e.Matr
GROUP BY d.NumDept
HAVING COUNT(DISTINCT p.CodeP) = (SELECT COUNT(*) FROM PROJECT);
```

L'idée : compter les projets différents atteints par le département. Si ce nombre est égal au nombre total de projets, il participe à tous.

### Extras utiles

`NVL(x, 0)` remplace une valeur absente par 0, donc `NVL(Salaire, 0) < Comm` marche même quand Salaire est vide. `SUBSTR(NomE, 2, 1) = 'E'` teste la deuxième lettre.

<details><summary>Vérifie-toi : les noms des projets sur lesquels personne ne travaille</summary>

```sql
SELECT NomP FROM PROJECT
WHERE CodeP NOT IN (SELECT CodeP FROM PARTICIPATION);
```

</details>

### Auto-jointure : une table jointe avec elle-même

Dans EMP, `mgr` contient le numéro d'employé du supérieur. Pour afficher chaque employé avec le nom de son supérieur, on ouvre EMP deux fois avec deux alias :

```sql
SELECT e.ename AS employee, m.ename AS manager
FROM EMP e JOIN EMP m ON e.mgr = m.empno;
```

Les employés dont le département diffère de celui de leur supérieur :

```sql
SELECT e.ename
FROM EMP e JOIN EMP m ON e.mgr = m.empno
WHERE e.deptno <> m.deptno;
```

### ALL et ANY

`> ALL (sous-requête)` veut dire plus grand que toutes les valeurs. `< ALL` veut dire plus petit que toutes les valeurs. `= ANY` fonctionne comme `IN`.

```sql
-- embauchés avant tous les employés du département 10
SELECT ename FROM EMP
WHERE hiredate < ALL (SELECT hiredate FROM EMP WHERE deptno = 10);
```

### Erreurs fréquentes

- Une jointure sans sa condition `ON`, ce qui multiplie les lignes.
- `NOT IN` avec une sous-requête qui peut renvoyer `NULL`. Alors rien ne correspond. Filtre avec `WHERE col IS NOT NULL` dans la sous-requête.
- Utiliser `=` quand la sous-requête renvoie plusieurs lignes. Utilise `IN`.

## Learn (beginner)

### Pourquoi plus d'une table ?

Souviens-toi des clés étrangères. Une ligne employé ne contient que le numéro du département, pas son nom. Pour afficher « Ali travaille à la Production », il faut les deux tables.

La **jointure** est l'outil : elle prend chaque employé, trouve le département qui a le même numéro, et colle les deux lignes ensemble.

### Une jointure, pas à pas

EMP :

| Matr | NomE | NumDept |
| --- | --- | --- |
| 1 | Ali | 10 |
| 2 | Sana | 20 |

DEPT :

| NumDept | NomDept |
| --- | --- |
| 10 | Production |
| 20 | Finance |

```sql
SELECT e.NomE, d.NomDept
FROM EMP e
JOIN DEPT d ON e.NumDept = d.NumDept;
```

1. Prends Ali, dont le NumDept est 10.
2. Trouve la ligne de DEPT avec NumDept 10 : Production.
3. Affiche (Ali, Production). Pareil pour Sana.

<visual name="join-match"></visual>

Les lettres `e` et `d` sont des alias de table. Elles permettent de dire de quelle table vient une colonne.

`ON` est la règle de correspondance. Ne l'oublie jamais. Sans règle, la base associe tout le monde avec tout : 2 employés fois 2 départements donnent 4 lignes, pour la plupart fausses.

### Une requête dans une requête

Parfois, il faut d'abord une réponse, puis l'utiliser. « Qui gagne moins que la moyenne ? » On trouve d'abord la moyenne, puis on compare.

```sql
SELECT NomE FROM EMP
WHERE Salaire < (SELECT AVG(Salaire) FROM EMP);
```

La partie entre parenthèses est une **sous-requête**. La base l'exécute d'abord. Elle renvoie un nombre, et la requête externe utilise ce nombre.

```mermaid
flowchart TD
  A["La requête interne s'exécute d'abord<br/>SELECT AVG(Salaire) FROM EMP"] --> B["Elle renvoie une valeur, 1450"]
  B --> C["La requête externe l'utilise<br/>WHERE Salaire < 1450"]
```

### Une sous-requête qui renvoie une liste

« Quels employés ne travaillent sur aucun projet ? » La sous-requête donne la liste de ceux qui travaillent sur un projet. On garde tous les autres.

```sql
SELECT NomE FROM EMP
WHERE Matr NOT IN (SELECT Matr FROM PARTICIPATION);
```

`IN` veut dire « fait partie de la liste ». `NOT IN` veut dire « ne fait pas partie de la liste ».

<details><summary>Vérifie-toi : quand utilise-t-on = et quand IN avec une sous-requête ?</summary>

On utilise `=` quand la sous-requête renvoie une seule valeur. On utilise `IN` quand elle peut en renvoyer plusieurs.

</details>

### La difficile : « dans tous les projets »

Les départements dont les employés participent à tous les projets. L'astuce, c'est de compter.

1. Joins DEPT, EMP et PARTICIPATION. Chaque ligne dit maintenant : département, employé, projet.
2. Groupe par département.
3. Compte les projets différents par département avec `COUNT(DISTINCT CodeP)`.
4. Garde le département si ce nombre est égal au nombre total de projets.

```sql
SELECT d.NumDept
FROM DEPT d
JOIN EMP e ON d.NumDept = e.NumDept
JOIN PARTICIPATION p ON p.Matr = e.Matr
GROUP BY d.NumDept
HAVING COUNT(DISTINCT p.CodeP) = (SELECT COUNT(*) FROM PROJECT);
```

### Erreurs des étudiants

- Oublier la condition `ON`.
- Utiliser `NOT IN` alors que la liste peut contenir `NULL`. Le résultat devient vide.
- Utiliser `=` avec une sous-requête qui renvoie plusieurs lignes.
- Oublier `DISTINCT` dans le comptage, et le même projet est compté plusieurs fois.

### En une phrase

Une jointure colle les lignes de deux tables grâce à des colonnes qui correspondent, et une sous-requête est une requête dont le résultat sert à une autre requête.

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
