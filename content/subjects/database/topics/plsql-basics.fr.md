---
id: plsql-basics
title: Blocs PL/SQL, variables et structures de contrôle
lang: fr
---

## Learn

**PL/SQL** est le langage de programmation d'Oracle. Le SQL seul pose une question à la fois. PL/SQL ajoute des variables, des conditions et des boucles autour du SQL, et s'exécute dans la base. Il permet d'automatiser une tâche, de stocker un programme dans la base et de gérer les erreurs.

Les exemples utilisent la table `EMP` du TP 3, pour que tu puisses vérifier chaque résultat sur des données que tu connais.

### Le bloc

Tout programme PL/SQL est un bloc en trois parties.

```sql
DECLARE
  -- facultatif : variables et constantes
BEGIN
  -- obligatoire : les instructions
EXCEPTION
  -- facultatif : gestion des erreurs (leçon suivante)
END;
/
```

<figure class="fig">
<svg viewBox="0 0 340 273" role="img" aria-label="Les quatre parties d'un bloc PL/SQL">
<rect class="f-box f-dash" x="10" y="2" width="320" height="52" rx="8"/>
<text class="f-c f-b f-l" x="26" y="33.2">DECLARE</text>
<text class="f-l" x="142" y="33.6">variables</text>
<text class="f-xs f-e" x="316" y="32.5">facultatif</text>
<rect class="f-a" x="10" y="62" width="320" height="52" rx="8"/>
<text class="f-c f-b f-l" x="26" y="93.2">BEGIN</text>
<text class="f-l" x="142" y="93.6">instructions</text>
<text class="f-xs f-b f-e" x="316" y="92.5">obligatoire</text>
<rect class="f-box f-dash" x="10" y="122" width="320" height="52" rx="8"/>
<text class="f-c f-b f-l" x="26" y="153.2">EXCEPTION</text>
<text class="f-l" x="142" y="153.6">erreurs</text>
<text class="f-xs f-e" x="316" y="152.6">facultatif</text>
<rect class="f-a" x="10" y="182" width="320" height="52" rx="8"/>
<text class="f-c f-b f-l" x="26" y="213.2">END;</text>
<text class="f-xs f-b f-e" x="316" y="212.6">obligatoire</text>
<text class="f-c f-b f-l" x="26" y="265.2">/</text>
<text class="f-s f-l" x="50" y="264.9">seule sur sa ligne : exécute le bloc</text>
</svg>
</figure>

<p class="caption">Seuls BEGIN et END sont obligatoires. La barre oblique seule sur sa ligne exécute le bloc.</p>

Chaque instruction se termine par `;`. Le bloc se termine par `END;`, et le `/` seul sur la ligne suivante dit à SQL*Plus de l'exécuter.

### Afficher

```sql
SET SERVEROUTPUT ON

BEGIN
  DBMS_OUTPUT.PUT_LINE('Bonjour');
END;
/
```

`DBMS_OUTPUT.PUT_LINE` affiche une ligne. `SET SERVEROUTPUT ON` est un réglage SQL*Plus, à lancer une fois par session. Sans lui, le bloc s'exécute mais rien n'apparaît à l'écran.

### Variables et constantes

```sql
DECLARE
  v_name   VARCHAR2(20) := 'SMITH';
  v_sal    NUMBER(7,2);
  c_raise  CONSTANT NUMBER := 0.10;
  v_count  NUMBER NOT NULL := 0;
BEGIN
  v_sal := 800;
  DBMS_OUTPUT.PUT_LINE(v_name || ' gagne ' || v_sal);
END;
/
```

- `:=` met une valeur dans une variable, dans `DECLARE` ou dans `BEGIN`. `=` sert seulement à comparer.
- Une variable sans valeur est NULL. `v_sal + 100` est NULL tant que `v_sal` n'a pas de valeur.
- `CONSTANT` doit recevoir sa valeur tout de suite et ne change jamais.
- `NOT NULL` doit aussi recevoir une valeur tout de suite.
- Une variable par déclaration : `i, j INTEGER;` est refusé.
- `||` colle du texte. Les nombres sont convertis en texte quand on les colle.

### Des types copiés de la table

```sql
v_sal EMP.SAL%TYPE;     -- le même type que la colonne SAL
v_emp EMP%ROWTYPE;      -- une ligne entière de EMP
```

`%TYPE` suit la table : si `SAL` devient plus tard `NUMBER(9,2)`, la variable suit. Avec `%ROWTYPE`, chaque colonne devient un champ : `v_emp.ENAME`, `v_emp.SAL`.

### SELECT ... INTO

Dans un bloc, un `SELECT` doit dire où va son résultat :

```sql
DECLARE
  v_emp EMP%ROWTYPE;
BEGIN
  SELECT * INTO v_emp FROM EMP WHERE ENAME = 'JONES';
  DBMS_OUTPUT.PUT_LINE(v_emp.ENAME || ', ' || v_emp.JOB || ', ' || v_emp.SAL);
END;
/
```

Cela affiche `JONES, MANAGER, 2975`. Plusieurs colonnes vont dans plusieurs variables, dans le même ordre : `SELECT ENAME, SAL INTO v_name, v_sal FROM ...`.

`SELECT ... INTO` doit renvoyer **exactement une ligne** :

| La requête renvoie | Ce qui se passe |
| --- | --- |
| 1 ligne | les variables sont remplies |
| 0 ligne (`WHERE ENAME = 'NOBODY'`) | erreur `NO_DATA_FOUND` |
| 2 lignes ou plus (`WHERE DEPTNO = 10`) | erreur `TOO_MANY_ROWS` |

Un agrégat sans `GROUP BY` donne toujours une ligne, donc `SELECT COUNT(*) INTO v_n FROM EMP WHERE DEPTNO = 40;` est sans risque : il met 0 dans `v_n`. La leçon suivante montre comment attraper ces deux erreurs, et comment lire plusieurs lignes avec un curseur.

`INSERT`, `UPDATE` et `DELETE` s'écrivent exactement comme en SQL. Ils peuvent utiliser des variables :

```sql
UPDATE EMP SET SAL = SAL * (1 + c_raise) WHERE ENAME = v_name;
```

### Conditions : IF

```sql
IF v_sal < 1000 THEN
  DBMS_OUTPUT.PUT_LINE('bas');
ELSIF v_sal < 3000 THEN
  DBMS_OUTPUT.PUT_LINE('moyen');
ELSE
  DBMS_OUTPUT.PUT_LINE('haut');
END IF;
```

Les tests se font de haut en bas, et seule la première branche vraie s'exécute. Avec `v_sal = 800`, cela affiche `bas`. Avec 2975, cela affiche `moyen`, car le premier test est faux et le deuxième est vrai.

Écris `ELSIF` (pas `ELSE IF`), mets `THEN` après chaque condition, et termine par `END IF;`. Si `v_sal` est NULL, les deux tests sont inconnus, donc c'est la branche `ELSE` qui s'exécute.

### Conditions : CASE

`CASE` compare une valeur avec une liste :

```sql
v_label := CASE v_job
             WHEN 'PRESIDENT' THEN 'sommet'
             WHEN 'MANAGER'   THEN 'chef'
             ELSE 'personnel'
           END;
```

Une deuxième forme teste une condition complète dans chaque `WHEN`, comme un `IF` :

```sql
v_label := CASE
             WHEN v_sal < 1000 THEN 'bas'
             WHEN v_sal < 3000 THEN 'moyen'
             ELSE 'haut'
           END;
```

### Les boucles

```sql
FOR i IN 1..5 LOOP           -- 1, 2, 3, 4, 5
  DBMS_OUTPUT.PUT_LINE(i);
END LOOP;

FOR i IN REVERSE 1..5 LOOP   -- 5, 4, 3, 2, 1
  DBMS_OUTPUT.PUT_LINE(i);
END LOOP;

WHILE x <= 5 LOOP
  x := x + 1;
END LOOP;

LOOP
  val := val + 1;
  EXIT WHEN val = 10;
END LOOP;
```

| Boucle | À utiliser quand | Attention |
| --- | --- | --- |
| `FOR i IN a..b` | tu connais le nombre de tours | `i` est créé par la boucle ; tu ne peux pas lui affecter de valeur |
| `WHILE cond` | tu répètes tant que quelque chose est vrai | modifie la variable dedans, sinon elle ne s'arrête jamais |
| `LOOP ... EXIT WHEN` | tu t'arrêtes de l'intérieur | le corps s'exécute au moins une fois |

`FOR` compte de 1 en 1. Pour parcourir 10, 20, 30, compte 1, 2, 3 et multiplie par 10.

### Exemple corrigé : employés par département

**Tâche.** Pour les départements 10, 20 et 30, affiche le numéro du département et son nombre d'employés.

**Étape 1 : qu'est-ce qui se répète ?** Le même comptage, pour 3 départements. Un nombre de tours connu, donc `FOR`.

**Étape 2 : comment obtenir 10, 20, 30 ?** `i` va de 1 à 3, et on calcule `i * 10`.

**Étape 3 : comment compter ?** `SELECT COUNT(*) INTO`. `COUNT` renvoie toujours une ligne, donc `INTO` est sans risque.

```sql
DECLARE
  v_dept EMP.DEPTNO%TYPE;
  v_nb   NUMBER;
BEGIN
  FOR i IN 1..3 LOOP
    v_dept := i * 10;
    SELECT COUNT(*) INTO v_nb FROM EMP WHERE DEPTNO = v_dept;
    DBMS_OUTPUT.PUT_LINE('Departement ' || v_dept || ' : ' || v_nb);
  END LOOP;
END;
/
```

**Étape 4 : vérifier sur les données.** `Departement 10 : 3`, `Departement 20 : 5`, `Departement 30 : 6`. C'est le même résultat que le `GROUP BY DEPTNO` de la leçon sur SELECT.

<details><summary>Vérifie-toi : remplace le SELECT par SELECT ENAME INTO v_name FROM EMP WHERE DEPTNO = v_dept;. Que se passe-t-il ?</summary>

Le bloc s'arrête avec `TOO_MANY_ROWS` au premier tour : le département 10 a 3 employés, et `INTO` prend exactement une ligne.

</details>

### Erreurs fréquentes

- `=` au lieu de `:=` pour affecter.
- Un `SELECT` sans `INTO` dans un bloc.
- `SELECT INTO` quand zéro ou plusieurs lignes peuvent revenir.
- `ELSE IF` au lieu de `ELSIF`, ou un `END IF;` ou `END LOOP;` oublié.
- Deux variables sur une seule ligne de déclaration.
- Oublier `SET SERVEROUTPUT ON`, puis croire que le bloc n'a rien affiché.
- Oublier le `/` après `END;`, et le bloc ne s'exécute jamais.
- Une ligne de commentaire sans `--` devant, comme dans la correction de l'exercice 1 du chapitre 5 (`1) Insérer 10 employés...`). Oracle la lit comme du code : `PLS-00103: Encountered the symbol "1"`.
- Une `'` simple dans un texte, comme `'Plus d'un employé'`. Le texte se termine trop tôt (`ORA-01756: quoted string not properly terminated`). Double-la : `'Plus d''un employé'`.

### En une phrase

Un bloc PL/SQL déclare ses variables dans `DECLARE`, travaille dans `BEGIN` avec `:=`, `SELECT ... INTO` pour exactement une ligne, `IF`, `CASE` et les boucles, et se termine par `END;` et `/`.

## Learn (beginner)

Cette version part de zéro. Le SQL sait bien poser une question. Mais le SQL ne sait pas dire « fais ça 3 fois » ou « si le salaire est bas, augmente-le, sinon ne touche à rien ». PL/SQL le sait. C'est le langage de programmation d'Oracle : du SQL, plus des boîtes pour garder des valeurs, des décisions et des répétitions. Les exemples utilisent la table `EMP` du TP 3.

### Ce que tu sauras faire

- Écrire un bloc qu'Oracle peut exécuter, et voir ce qu'il affiche.
- Garder des valeurs dans des variables.
- Lire une ligne d'une table dans des variables.
- Prendre une décision avec `IF`.
- Répéter avec une boucle.
- Lire un exercice PL/SQL et le résoudre étape par étape.

### Étape 1 : le plus petit programme

```sql
SET SERVEROUTPUT ON

BEGIN
  DBMS_OUTPUT.PUT_LINE('Bonjour');
END;
/
```

Ligne par ligne :

- `SET SERVEROUTPUT ON` allume l'écran. Fais-le une fois. Sans lui, rien ne s'affiche.
- `BEGIN` veut dire « les instructions commencent ici ».
- `DBMS_OUTPUT.PUT_LINE('Bonjour');` affiche `Bonjour`. Chaque instruction se termine par `;`.
- `END;` veut dire « les instructions s'arrêtent ici ».
- `/` seul sur sa ligne veut dire « exécute maintenant ».

<details><summary>Essaie : affiche ton prénom.</summary>

```sql
BEGIN
  DBMS_OUTPUT.PUT_LINE('Sara');
END;
/
```

N'importe quel prénom entre les apostrophes marche.

</details>

### Étape 2 : les trois parties d'un bloc

| Partie | Contient | Obligatoire ? |
| --- | --- | --- |
| `DECLARE` | les boîtes (variables) | seulement si tu utilises des variables |
| `BEGIN` | les instructions | toujours |
| `EXCEPTION` | quoi faire quand une erreur arrive | non (leçon suivante) |

Puis `END;` et `/`. Toujours dans cet ordre.

<details><summary>Essaie : quels deux mots chaque bloc doit-il avoir ?</summary>

`BEGIN` et `END;`. `DECLARE` et `EXCEPTION` sont facultatifs.

</details>

### Étape 3 : les variables sont des boîtes

Une variable est une boîte avec un nom et un type. On y met une valeur avec `:=`.

```sql
DECLARE
  v_name VARCHAR2(20) := 'SMITH';
  v_sal  NUMBER := 800;
BEGIN
  DBMS_OUTPUT.PUT_LINE(v_name || ' gagne ' || v_sal);
END;
/
```

Cela affiche `SMITH gagne 800`.

- `VARCHAR2(20)` est du texte, jusqu'à 20 lettres. `NUMBER` est un nombre.
- `:=` veut dire « mettre dans ». `=` sert seulement à comparer.
- `||` colle des morceaux de texte.
- Une boîte par ligne. `v_a, v_b NUMBER;` est refusé.
- Une boîte jamais remplie est vide (NULL).

<details><summary>Essaie : déclare v_sal = 800, puis change-la en v_sal + 100 et affiche-la.</summary>

```sql
DECLARE
  v_sal NUMBER := 800;
BEGIN
  v_sal := v_sal + 100;
  DBMS_OUTPUT.PUT_LINE(v_sal);
END;
/
```

Cela affiche 900.

</details>

### Étape 4 : emprunter le type à la table

Quel type doit avoir la boîte d'un salaire ? Demande à la table :

```sql
v_sal EMP.SAL%TYPE;     -- « le même type que la colonne SAL de EMP »
v_emp EMP%ROWTYPE;      -- une grande boîte pour une ligne entière de EMP
```

Avec la grande boîte, chaque colonne est une petite boîte à l'intérieur : `v_emp.ENAME`, `v_emp.SAL`, `v_emp.JOB`.

<details><summary>Essaie : déclare une boîte pour un numéro de département, avec le type de la table.</summary>

```sql
v_dept EMP.DEPTNO%TYPE;
```

</details>

### Étape 5 : lire une ligne avec SELECT ... INTO

Dans un bloc, un `SELECT` doit dire quelle boîte reçoit la réponse. C'est le rôle de `INTO` :

```sql
DECLARE
  v_sal EMP.SAL%TYPE;
BEGIN
  SELECT SAL INTO v_sal FROM EMP WHERE ENAME = 'JONES';
  DBMS_OUTPUT.PUT_LINE(v_sal);
END;
/
```

Cela affiche 2975.

La règle : le `SELECT` doit trouver **exactement une ligne**. Une boîte contient une valeur.

- 0 ligne (`WHERE ENAME = 'NOBODY'`) : erreur `NO_DATA_FOUND`.
- 2 lignes ou plus (`WHERE DEPTNO = 10`) : erreur `TOO_MANY_ROWS`.
- `COUNT(*)`, `SUM`, `MAX`... sans `GROUP BY` donnent toujours une ligne, donc ils sont sans risque.

<details><summary>Essaie : mets le nombre d'employés du département 30 dans v_nb.</summary>

```sql
SELECT COUNT(*) INTO v_nb FROM EMP WHERE DEPTNO = 30;
```

`v_nb` reçoit 6.

</details>

### Étape 6 : décider avec IF

```sql
IF v_sal < 1000 THEN
  DBMS_OUTPUT.PUT_LINE('bas');
ELSIF v_sal < 3000 THEN
  DBMS_OUTPUT.PUT_LINE('moyen');
ELSE
  DBMS_OUTPUT.PUT_LINE('haut');
END IF;
```

Oracle teste depuis le haut. Le **premier** test vrai gagne, et les autres sont sautés.

- 800 : le premier test est vrai, donc `bas`.
- 2975 : le premier test est faux, le deuxième est vrai, donc `moyen`.
- 5000 : les deux sont faux, donc `else` : `haut`.

Quatre règles d'écriture : `THEN` après chaque test, `ELSIF` en un mot sans E au milieu, `ELSE` sans test, et `END IF;` à la fin.

<details><summary>Essaie : qu'est-ce qui s'affiche pour 1250 ?</summary>

`moyen`. 1250 n'est pas sous 1000, mais il est sous 3000.

</details>

### Étape 7 : répéter avec une boucle

Quand tu connais le nombre de tours, utilise `FOR` :

```sql
FOR i IN 1..3 LOOP
  DBMS_OUTPUT.PUT_LINE(i);
END LOOP;
```

Cela affiche 1, puis 2, puis 3. Le compteur `i` est créé par la boucle. Tu ne le déclares pas.

Deux autres boucles existent :

- `WHILE x <= 5 LOOP ... END LOOP;` répète tant que le test est vrai. Change `x` dedans, sinon elle ne s'arrête jamais.
- `LOOP ... EXIT WHEN x = 10; END LOOP;` répète jusqu'à ce que le test du `EXIT WHEN` soit vrai.

<details><summary>Essaie : affiche 10, 20, 30 avec une boucle FOR.</summary>

```sql
FOR i IN 1..3 LOOP
  DBMS_OUTPUT.PUT_LINE(i * 10);
END LOOP;
```

`FOR` compte de 1 en 1, donc multiplie.

</details>

### Méthode pour l'examen : écrire un bloc PL/SQL

1. Lis la tâche. Souligne chaque valeur à garder : une variable chacune, avec `%TYPE` quand elle vient d'une colonne.
2. Écris d'abord le squelette : `DECLARE`, `BEGIN`, `END;`, `/`.
3. Pour lire **une** ligne ou un total : `SELECT ... INTO`. Vérifie qu'une seule ligne revient.
4. « Si ... sinon » : `IF ... THEN ... ELSIF ... ELSE ... END IF;`.
5. « Pour chaque », « n fois » : `FOR i IN 1..n LOOP ... END LOOP;`.
6. Pour changer la table : `UPDATE`, `INSERT`, `DELETE` comme en SQL.
7. Pour montrer un résultat : `DBMS_OUTPUT.PUT_LINE`.
8. Vérifie : chaque `IF` a son `END IF;`, chaque `LOOP` son `END LOOP;`, chaque affectation utilise `:=`.
9. Avant de rendre : chaque commentaire commence par `--`, et chaque `'` dans un texte s'écrit `''`.

### Exercice type examen, résolu lentement

**Question.** Lis le salaire de SMITH. S'il est sous 1000, augmente-le de 10 %. Sinon, augmente-le de 5 %. Affiche le nouveau salaire.

**1. Quelles boîtes ?** Une pour le salaire : `v_sal EMP.SAL%TYPE`.

**2. Le squelette.**

```sql
DECLARE
  v_sal EMP.SAL%TYPE;
BEGIN
  -- les étapes 3 à 5 vont ici
END;
/
```

**3. Lire le salaire.** Un seul employé s'appelle SMITH, donc une ligne : `SELECT SAL INTO v_sal FROM EMP WHERE ENAME = 'SMITH';`.

**4. Décider et changer.** Deux cas : `IF`, puis `ELSE`. Dans chaque cas, la boîte reçoit la nouvelle valeur, puis un `UPDATE` l'écrit dans la table.

**5. Afficher.**

```sql
DECLARE
  v_sal EMP.SAL%TYPE;
BEGIN
  SELECT SAL INTO v_sal FROM EMP WHERE ENAME = 'SMITH';
  IF v_sal < 1000 THEN
    v_sal := v_sal * 1.10;
  ELSE
    v_sal := v_sal * 1.05;
  END IF;
  UPDATE EMP SET SAL = v_sal WHERE ENAME = 'SMITH';
  DBMS_OUTPUT.PUT_LINE('Nouveau salaire : ' || v_sal);
END;
/
```

**6. Vérifie à la main.** SMITH gagne 800. 800 est sous 1000, donc 800 × 1,10 = 880. Cela affiche `Nouveau salaire : 880`, et la table contient maintenant 880.

### À retenir

- Bloc : `DECLARE` (boîtes), `BEGIN` (travail), `EXCEPTION` (erreurs), `END;` puis `/`.
- `SET SERVEROUTPUT ON` une fois, puis `DBMS_OUTPUT.PUT_LINE` affiche.
- `:=` met une valeur dans une boîte. `=` compare.
- `EMP.SAL%TYPE` copie le type d'une colonne. `EMP%ROWTYPE` contient une ligne entière.
- `SELECT ... INTO` demande exactement une ligne.
- `IF ... THEN ... ELSIF ... ELSE ... END IF;`
- `FOR i IN 1..n LOOP ... END LOOP;` quand tu connais le nombre de tours.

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

Q: Que signifie `EMP.SAL%TYPE` ?
A: Une variable du même type que la colonne SAL d'EMP.

Q: Que donne `employee%ROWTYPE` ?
A: Une variable qui contient une ligne entière de la table.

Q: Pourquoi INTO est-il nécessaire dans un SELECT en PL/SQL ?
A: Le résultat d'une requête doit être stocké dans des variables. La requête doit renvoyer exactement une ligne.

Q: Comment s'écrit « sinon si » en PL/SQL ?
A: `ELSIF`

Q: Les trois types de boucle ?
A: `FOR i IN a..b`, `WHILE condition`, et une simple `LOOP` avec `EXIT WHEN`.

Q: Comment afficher le texte Plus d'un employé avec DBMS_OUTPUT.PUT_LINE ?
A: `DBMS_OUTPUT.PUT_LINE('Plus d''un employé');` : une `'` dans un texte est doublée. Une seule donne `ORA-01756`.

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
3. Mets le salaire moyen de `EMP` dans une variable. Ensuite, lis le salaire de JONES et affiche `JONES est au-dessus de la moyenne` ou `JONES n'est pas au-dessus de la moyenne`.
   <details><summary>Solution</summary>

   ```sql
   DECLARE
     v_avg NUMBER;
     v_sal EMP.SAL%TYPE;
   BEGIN
     SELECT AVG(SAL) INTO v_avg FROM EMP;
     SELECT SAL INTO v_sal FROM EMP WHERE ENAME = 'JONES';
     IF v_sal > v_avg THEN
       DBMS_OUTPUT.PUT_LINE('JONES est au-dessus de la moyenne');
     ELSE
       DBMS_OUTPUT.PUT_LINE('JONES n''est pas au-dessus de la moyenne');
     END IF;
   END;
   /
   ```

   La moyenne vaut 29025 / 14, environ 2073,21. JONES gagne 2975, donc cela affiche `JONES est au-dessus de la moyenne`. Les deux `SELECT ... INTO` renvoient exactement une ligne : `AVG` sans `GROUP BY` en renvoie toujours une, et un seul employé s'appelle JONES.

   </details>
