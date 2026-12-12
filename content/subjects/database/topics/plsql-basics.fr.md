---
id: plsql-basics
title: Blocs PL/SQL, variables et structures de contrôle
lang: fr
---

## Learn

**PL/SQL** est le langage de programmation d'Oracle. Il mélange SQL avec des variables, des conditions et des boucles, et s'exécute dans la base. Il permet d'automatiser des tâches, de stocker des programmes dans la base et de gérer les erreurs.

### Le bloc

Tout programme PL/SQL est un bloc en trois parties.

```sql
DECLARE
  -- facultatif : variables et constantes
BEGIN
  -- obligatoire : les instructions
EXCEPTION
  -- facultatif : gestion des erreurs
END;
/
```

```mermaid
flowchart LR
  D["DECLARE<br/>variables"] --> B["BEGIN<br/>instructions"] --> E["EXCEPTION<br/>erreurs"] --> X["END;"]
```

<p class="caption">Seuls BEGIN et END sont obligatoires. La barre oblique seule sur sa ligne exécute le bloc.</p>

Pour afficher, utilise `DBMS_OUTPUT.PUT_LINE('texte')`.

```sql
BEGIN
  DBMS_OUTPUT.PUT_LINE('Hello');
END;
/
```

### Les variables

```sql
DECLARE
  name VARCHAR2(20) := 'Ali';
  age  NUMBER := 21;
BEGIN
  DBMS_OUTPUT.PUT_LINE(name || ' is ' || age);
END;
/
```

`:=` affecte une valeur. On ne peut pas déclarer plusieurs variables sur une ligne (`i, j integer` est interdit). `||` concatène du texte.

Deux types spéciaux recopient le type de la base :

```sql
v_sal employee.salary%TYPE;   -- même type qu'une colonne
v_emp employee%ROWTYPE;       -- une ligne entière
```

Avec `%ROWTYPE`, utilise `v_emp.name` pour lire un champ.

### SELECT ... INTO

Dans un bloc PL/SQL, un `SELECT` doit ranger son résultat dans des variables.

```sql
DECLARE
  v_name employee.name%TYPE;
BEGIN
  SELECT name INTO v_name FROM employee WHERE id = 10;
  DBMS_OUTPUT.PUT_LINE('Name: ' || v_name);
END;
/
```

La requête doit renvoyer exactement une ligne. INSERT, UPDATE et DELETE s'écrivent comme en SQL.

### Les conditions

```sql
IF age < 18 THEN
  DBMS_OUTPUT.PUT_LINE('Minor');
ELSIF age = 18 THEN
  DBMS_OUTPUT.PUT_LINE('Just 18');
ELSE
  DBMS_OUTPUT.PUT_LINE('Adult');
END IF;
```

Écris `ELSIF` (pas `ELSE IF`) et ferme avec `END IF;`.

`CASE` teste une variable contre plusieurs valeurs :

```sql
club := CASE city
          WHEN 'Grenoble' THEN 'GF38'
          WHEN 'Marseille' THEN 'OM'
          ELSE 'Unknown'
        END;
```

### Les boucles

```sql
FOR i IN 1..5 LOOP
  DBMS_OUTPUT.PUT_LINE('i = ' || i);
END LOOP;

WHILE x <= 5 LOOP
  x := x + 1;
END LOOP;

LOOP
  val := val + 1;
  EXIT WHEN val = 10;
END LOOP;
```

`FOR` crée son compteur tout seul. `WHILE` vérifie la condition avant chaque tour. Une simple `LOOP` tourne jusqu'à un `EXIT`.

<details><summary>Vérifie-toi : affiche les nombres de 1 à 3 avec une boucle FOR</summary>

```sql
BEGIN
  FOR i IN 1..3 LOOP
    DBMS_OUTPUT.PUT_LINE(i);
  END LOOP;
END;
/
```

</details>

### Erreurs fréquentes

- Écrire `=` au lieu de `:=` pour affecter.
- Un `SELECT` sans `INTO` dans un bloc.
- Un `SELECT INTO` qui renvoie zéro ou plusieurs lignes. Cela lève une erreur.

## Learn (beginner)

### Pourquoi un langage de programmation dans la base ?

SQL sait demander des données. Mais il ne sait pas dire « répète ceci dix fois » ou « si le solde est bas, fais autre chose ». PL/SQL ajoute ces capacités, et il s'exécute à côté des données, donc il est rapide.

### Chaque programme est un bloc

Un bloc ressemble à une recette en trois parties.

| Partie | Comparaison avec une recette | Obligatoire ? |
| --- | --- | --- |
| `DECLARE` | Les ingrédients : les variables | Facultatif |
| `BEGIN` ... | Les étapes : les instructions | Obligatoire |
| `EXCEPTION` | Que faire si quelque chose tourne mal | Facultatif |

Il se termine par `END;` puis `/` seul sur sa ligne, qui dit à Oracle de l'exécuter.

```sql
BEGIN
  DBMS_OUTPUT.PUT_LINE('Hello');
END;
/
```

`DBMS_OUTPUT.PUT_LINE` affiche une ligne, comme `print` dans d'autres langages.

### Les variables sont des boîtes étiquetées

Une variable est une boîte avec un nom et un type. On y met une valeur avec `:=`.

```sql
DECLARE
  name VARCHAR2(20) := 'Ali';
  age  NUMBER := 21;
BEGIN
  DBMS_OUTPUT.PUT_LINE(name || ' is ' || age);
END;
/
```

Le `||` colle des morceaux de texte. Une déclaration par ligne.

### Emprunter les types d'une table

Quel type doit avoir une variable salaire ? Demande à la table !

`v_sal employee.salary%TYPE;` veut dire « même type que la colonne salary ».

`v_emp employee%ROWTYPE;` est une boîte qui contient une ligne entière. On lit un champ avec `v_emp.name`.

### Lire dans une table

Dans un bloc, un simple `SELECT` n'a nulle part où mettre son résultat. On ajoute donc `INTO` :

```sql
SELECT name INTO v_name FROM employee WHERE id = 10;
```

Ça marche si la requête renvoie exactement une ligne. Zéro ligne ou deux lignes provoquent une erreur. On la gère dans la leçon suivante.

### Prendre des décisions

```sql
IF age < 18 THEN
  DBMS_OUTPUT.PUT_LINE('Minor');
ELSIF age = 18 THEN
  DBMS_OUTPUT.PUT_LINE('Just 18');
ELSE
  DBMS_OUTPUT.PUT_LINE('Adult');
END IF;
```

Remarque trois choses. Après la condition vient `THEN`. La branche du milieu s'écrit `ELSIF`. Et on ferme avec `END IF;`.

`CASE` est plus court quand on compare une variable avec beaucoup de valeurs.

### Répéter

Trois boucles, trois situations.

1. Tu sais combien de fois : `FOR i IN 1..5 LOOP ... END LOOP;` Le compteur `i` est créé pour toi.
2. Tu répètes tant que quelque chose est vrai : `WHILE x <= 5 LOOP ... END LOOP;`
3. Tu t'arrêtes depuis l'intérieur : `LOOP ... EXIT WHEN val = 10; END LOOP;`

### Exemple complet : augmenter le salaire d'un employé

```sql
DECLARE
  v_sal employee.salary%TYPE;
BEGIN
  SELECT salary INTO v_sal FROM employee WHERE id = 1;
  IF v_sal < 1500 THEN
    UPDATE employee SET salary = salary * 1.20 WHERE id = 1;
  ELSE
    UPDATE employee SET salary = salary * 1.10 WHERE id = 1;
  END IF;
END;
/
```

1. Déclare une variable du type de la colonne salary.
2. Lis dedans le salaire de l'employé 1.
3. S'il est bas, augmente-le de 20 %. Sinon, augmente-le de 10 %.

<details><summary>Vérifie-toi : pourquoi le SELECT est-il écrit avec INTO ?</summary>

Dans un bloc PL/SQL, le résultat d'une requête doit être stocké dans des variables. INTO dit où.

</details>

### Erreurs des étudiants

- Écrire `=` pour affecter. Utilise `:=`.
- Écrire `ELSE IF` au lieu de `ELSIF`.
- Oublier `END IF;` ou `END LOOP;`.
- Oublier le `/` après `END;`.

### En une phrase

Un bloc PL/SQL a les parties DECLARE, BEGIN et EXCEPTION, utilise := pour les variables, SELECT INTO pour lire une ligne, et IF, CASE et les boucles pour contrôler le déroulement.

## Key points

- Un bloc a `DECLARE` (facultatif), `BEGIN` (obligatoire), `EXCEPTION` (facultatif) et `END;`.
- Affiche avec `DBMS_OUTPUT.PUT_LINE`. Concatène le texte avec `||`.
- Affecte avec `:=`. Une variable par déclaration.
- `%TYPE` recopie le type d'une colonne. `%ROWTYPE` recopie une ligne entière.
- `SELECT ... INTO` est obligatoire et doit renvoyer exactement une ligne.
- `IF ... ELSIF ... ELSE ... END IF;` et `CASE`.
- Boucles : `FOR i IN a..b`, `WHILE`, et `LOOP` avec `EXIT WHEN`.

## Cards

Q: Les trois parties d'un bloc PL/SQL ?
A: DECLARE (facultatif), BEGIN (obligatoire), EXCEPTION (facultatif), puis END;

Q: Comment afficher en PL/SQL ?
A: `DBMS_OUTPUT.PUT_LINE('texte');`

Q: Opérateur d'affectation en PL/SQL ?
A: `:=`

Q: Que signifie `employee.salary%TYPE` ?
A: Une variable du même type que la colonne salary.

Q: Que donne `employee%ROWTYPE` ?
A: Une variable qui contient une ligne entière de la table.

Q: Pourquoi INTO est-il nécessaire dans un SELECT en PL/SQL ?
A: Le résultat d'une requête doit être stocké dans des variables. La requête doit renvoyer exactement une ligne.

Q: Comment s'écrit « sinon si » en PL/SQL ?
A: `ELSIF`

Q: Les trois types de boucle ?
A: `FOR i IN a..b`, `WHILE condition`, et une simple `LOOP` avec `EXIT WHEN`.

## Quiz

### Quelle partie d'un bloc PL/SQL est obligatoire ?
- [ ] DECLARE
- [x] BEGIN ... END
- [ ] EXCEPTION
> DECLARE et EXCEPTION sont facultatifs.

### Comment affecter 21 à la variable age ?
- [ ] `age = 21;`
- [x] `age := 21;`
- [ ] `SET age 21;`
> L'affectation en PL/SQL est `:=`.

### Que déclare `v_emp employee%ROWTYPE;` ?
- [ ] Une colonne
- [x] Une variable pour une ligne entière de employee
- [ ] Une nouvelle table
> On lit les champs avec v_emp.nom_colonne.

### Quelle est la bonne syntaxe du IF ?
- [ ] `IF x > 1 { ... }`
- [x] `IF x > 1 THEN ... ELSIF ... ELSE ... END IF;`
- [ ] `IF x > 1 THEN ... ELSE IF ... END;`
> PL/SQL utilise THEN, ELSIF et END IF.

## Practice

1. Écris un bloc qui affiche les nombres de 1 à 5 avec une boucle WHILE.
   <details><summary>Solution</summary>

   ```sql
   DECLARE
     x NUMBER := 1;
   BEGIN
     WHILE x <= 5 LOOP
       DBMS_OUTPUT.PUT_LINE(x);
       x := x + 1;
     END LOOP;
   END;
   /
   ```

   </details>
2. Table `emp_temp(id NUMBER, nom VARCHAR2(30), salaire NUMBER)`. Insère 10 employés : id de 1 à 10, nom 'Employe' suivi du numéro, salaire 1000 + numéro * 100.
   <details><summary>Solution</summary>

   ```sql
   BEGIN
     FOR i IN 1..10 LOOP
       INSERT INTO emp_temp (id, nom, salaire)
       VALUES (i, 'Employe' || i, 1000 + i * 100);
     END LOOP;
   END;
   /
   ```

   </details>
