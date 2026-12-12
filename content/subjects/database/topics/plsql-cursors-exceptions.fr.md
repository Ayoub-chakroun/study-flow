---
id: plsql-cursors-exceptions
title: Curseurs et exceptions en PL/SQL
lang: fr
---

## Learn

`SELECT ... INTO` ne marche que pour une seule ligne. Un **curseur** lit plusieurs lignes, une à la fois. Une **exception** est la façon dont PL/SQL gère les erreurs sans planter.

### Le curseur implicite

Oracle en ouvre un pour chaque `INSERT`, `UPDATE` et `DELETE`. Ses attributs disent ce qui s'est passé :

| Attribut | Signification |
| --- | --- |
| `SQL%ROWCOUNT` | Nombre de lignes touchées |
| `SQL%FOUND` | Vrai si au moins une ligne a été touchée |
| `SQL%NOTFOUND` | Vrai si aucune ligne n'a été touchée |

```sql
BEGIN
  UPDATE employee SET salary = salary + 100;
  DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' rows changed');
END;
/
```

### Le curseur explicite : quatre étapes

```mermaid
flowchart LR
  A["1. DECLARE<br/>CURSOR c IS SELECT ..."] --> B["2. OPEN c"] --> C["3. FETCH c INTO vars<br/>répéter"] --> D["4. CLOSE c"]
```

<p class="caption">Comme parcourir une liste avec le doigt : FETCH passe à la ligne suivante.</p>

```sql
DECLARE
  CURSOR c_emp IS SELECT name, salary FROM employee;
  v_name employee.name%TYPE;
  v_sal  employee.salary%TYPE;
BEGIN
  OPEN c_emp;
  LOOP
    FETCH c_emp INTO v_name, v_sal;
    EXIT WHEN c_emp%NOTFOUND;
    DBMS_OUTPUT.PUT_LINE(v_name || ' : ' || v_sal);
  END LOOP;
  CLOSE c_emp;
END;
/
```

`c_emp%NOTFOUND` devient vrai quand le dernier FETCH n'a plus trouvé de ligne. Teste-le toujours juste après le `FETCH`.

On peut aussi boucler avec `WHILE c_emp%FOUND`. Fais un `FETCH` avant la boucle et un autre à la fin de chaque tour.

### Les exceptions

```sql
BEGIN
  -- code normal
EXCEPTION
  WHEN exception1 THEN ...
  WHEN exception2 THEN ...
  WHEN OTHERS THEN ...
END;
/
```

Quand une erreur survient, PL/SQL arrête le déroulement normal et cherche un `WHEN` qui correspond.

| Exception | Levée quand |
| --- | --- |
| `NO_DATA_FOUND` | `SELECT INTO` ne renvoie aucune ligne |
| `TOO_MANY_ROWS` | `SELECT INTO` renvoie plus d'une ligne |
| `ZERO_DIVIDE` | Division par zéro |
| `OTHERS` | Toute autre erreur |

```sql
DECLARE
  v_name employee.name%TYPE;
BEGIN
  SELECT name INTO v_name FROM employee WHERE id = 999;
EXCEPTION
  WHEN NO_DATA_FOUND THEN DBMS_OUTPUT.PUT_LINE('No such employee');
  WHEN TOO_MANY_ROWS THEN DBMS_OUTPUT.PUT_LINE('More than one row');
END;
/
```

`RAISE;` dans un gestionnaire transmet l'erreur au bloc englobant. `SQLERRM` contient le message d'erreur.

<details><summary>Vérifie-toi : quelle exception SELECT INTO lève-t-il quand aucune ligne ne correspond ?</summary>

`NO_DATA_FOUND`.

</details>

### Erreurs fréquentes

- Oublier de fermer le curseur avec `CLOSE`.
- Tester `%NOTFOUND` avant le `FETCH`, ou après avoir utilisé les variables.
- Mettre `WHEN OTHERS` en premier. Il attraperait tout. Garde-le en dernier.

## Learn (beginner)

### Le problème d'une seule ligne

`SELECT name INTO v_name ...` a une seule boîte. Elle ne peut pas contenir dix noms. Et si tu veux afficher tous les employés ?

Il faut un moyen de les lire un par un. C'est le **curseur**.

### Un curseur est un doigt posé sur une liste

Imagine une liste de résultats imprimée. Tu poses le doigt sur la première ligne, tu la lis, tu passes à la suivante, et tu t'arrêtes quand il n'y a plus de lignes. Un curseur fonctionne comme ça.

### Deux sortes

- **Curseur implicite** : Oracle le crée pour toi à chaque `INSERT`, `UPDATE` ou `DELETE`. Tu peux lui poser des questions.
- **Curseur explicite** : tu le crées pour un `SELECT` qui renvoie plusieurs lignes.

### Le curseur implicite te dit ce qui s'est passé

Après un `UPDATE`, on veut souvent savoir combien de lignes ont changé :

```sql
BEGIN
  UPDATE employee SET salary = salary + 100;
  DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' rows changed');
END;
/
```

`SQL%ROWCOUNT` est le nombre de lignes touchées. `SQL%FOUND` est vrai s'il y en a eu au moins une. `SQL%NOTFOUND` est vrai s'il n'y en a eu aucune.

### Le curseur explicite : quatre étapes

1. Le **déclarer** : dire quelle requête il exécute.
2. L'**ouvrir** : la requête démarre.
3. **Lire** (FETCH) une ligne à la fois dans des variables.
4. Le **fermer** à la fin.

```mermaid
flowchart LR
  A["1. DECLARE<br/>CURSOR c IS SELECT ..."] --> B["2. OPEN c"] --> C["3. FETCH c INTO vars<br/>répéter"] --> D["4. CLOSE c"]
```

### Exemple complet : afficher chaque employé

```sql
DECLARE
  CURSOR c_emp IS SELECT name, salary FROM employee;
  v_name employee.name%TYPE;
  v_sal  employee.salary%TYPE;
BEGIN
  OPEN c_emp;
  LOOP
    FETCH c_emp INTO v_name, v_sal;
    EXIT WHEN c_emp%NOTFOUND;
    DBMS_OUTPUT.PUT_LINE(v_name || ' : ' || v_sal);
  END LOOP;
  CLOSE c_emp;
END;
/
```

1. Le curseur est déclaré avec la requête.
2. On déclare deux variables pour recevoir chaque ligne.
3. `OPEN` démarre la requête.
4. Dans la boucle, `FETCH` passe à la ligne suivante et remplit les variables.
5. Quand il ne reste plus de lignes, `c_emp%NOTFOUND` est vrai, et on sort de la boucle.
6. `CLOSE` libère le curseur.

<details><summary>Vérifie-toi : pourquoi teste-t-on c_emp%NOTFOUND juste après le FETCH ?</summary>

Parce que c'est le FETCH qui découvre qu'il ne reste plus de lignes. Tester avant utiliserait une information ancienne.

</details>

### Les erreurs arrivent : les exceptions

Et si l'employé n'existe pas ? Sans protection, le programme s'arrête avec une erreur peu lisible. Dans la partie `EXCEPTION`, tu dis quoi faire à la place.

```sql
DECLARE
  v_name employee.name%TYPE;
BEGIN
  SELECT name INTO v_name FROM employee WHERE id = 999;
  DBMS_OUTPUT.PUT_LINE(v_name);
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    DBMS_OUTPUT.PUT_LINE('No such employee');
  WHEN TOO_MANY_ROWS THEN
    DBMS_OUTPUT.PUT_LINE('More than one row');
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE('Error: ' || SQLERRM);
END;
/
```

Exceptions courantes :

- `NO_DATA_FOUND` : la requête n'a rien renvoyé.
- `TOO_MANY_ROWS` : la requête a renvoyé plusieurs lignes pour une seule variable.
- `ZERO_DIVIDE` : tu as divisé par zéro.
- `OTHERS` : tout le reste. Garde-la en dernier.

`SQLERRM` est le texte du message d'erreur.

### Faire remonter une erreur

Des blocs peuvent se trouver dans d'autres blocs. Un bloc interne peut traiter une partie d'une erreur, puis la transmettre au bloc externe avec `RAISE;`.

### Erreurs des étudiants

- Oublier de fermer le curseur.
- Utiliser les variables avant de vérifier `%NOTFOUND`.
- Mettre `WHEN OTHERS` avant les cas précis.
- Oublier que `SELECT INTO` doit renvoyer exactement une ligne.

### En une phrase

Un curseur lit plusieurs lignes une à la fois (déclarer, ouvrir, lire, fermer), et la partie EXCEPTION attrape les erreurs comme NO_DATA_FOUND.

## Key points

- Curseur implicite : `SQL%ROWCOUNT`, `SQL%FOUND`, `SQL%NOTFOUND` après INSERT, UPDATE, DELETE.
- Étapes du curseur explicite : déclarer avec `CURSOR c IS SELECT ...`, `OPEN`, `FETCH INTO`, `CLOSE`.
- Sors de la boucle de lecture avec `EXIT WHEN c%NOTFOUND`.
- Les exceptions vont dans la partie `EXCEPTION` : `NO_DATA_FOUND`, `TOO_MANY_ROWS`, `OTHERS`.
- `RAISE;` relance une erreur vers le bloc externe. `SQLERRM` donne le message.

## Cards

Q: Pourquoi utiliser un curseur ?
A: Pour lire, une à la fois, les lignes d'une requête qui en renvoie plusieurs.

Q: Les quatre étapes d'un curseur explicite ?
A: Déclarer, OPEN, FETCH INTO, CLOSE.

Q: Que donne `SQL%ROWCOUNT` ?
A: Le nombre de lignes touchées par le dernier INSERT, UPDATE ou DELETE.

Q: Comment arrêter une boucle de curseur ?
A: `EXIT WHEN c%NOTFOUND;` juste après le FETCH.

Q: Exception quand SELECT INTO ne trouve aucune ligne ?
A: `NO_DATA_FOUND`

Q: Exception quand SELECT INTO trouve plusieurs lignes ?
A: `TOO_MANY_ROWS`

Q: Que fait `WHEN OTHERS`, et où le place-t-on ?
A: Il traite toutes les autres erreurs. Il se place en dernier.

Q: Que fait `RAISE;` dans un gestionnaire ?
A: Transmet la même exception au bloc externe.

## Quiz

### Quelle instruction lit la ligne suivante d'un curseur ?
- [ ] OPEN
- [x] FETCH
- [ ] CLOSE
> FETCH passe à la ligne suivante et remplit les variables.

### SELECT INTO ne renvoie aucune ligne. Quelle exception est levée ?
- [x] NO_DATA_FOUND
- [ ] TOO_MANY_ROWS
- [ ] ZERO_DIVIDE
> Aucune ligne donne NO_DATA_FOUND. Plusieurs lignes donnent TOO_MANY_ROWS.

### Où placer WHEN OTHERS ?
- [ ] En premier
- [x] En dernier
- [ ] N'importe où
> Il correspond à toutes les erreurs, donc en premier il cacherait les cas précis.

### Que t'apprend SQL%ROWCOUNT après un UPDATE ?
- [ ] Le nom du curseur
- [x] Combien de lignes ont été modifiées
- [ ] Si la table existe
> Il compte les lignes touchées par la dernière commande LMD.

## Practice

1. Écris un bloc avec un curseur explicite qui affiche le nom et le salaire de chaque employé, et le signale si la table est vide.
   <details><summary>Solution</summary>

   ```sql
   DECLARE
     CURSOR c_emp IS SELECT nom, salaire FROM employe;
     v_nom employe.nom%TYPE;
     v_sal employe.salaire%TYPE;
   BEGIN
     OPEN c_emp;
     FETCH c_emp INTO v_nom, v_sal;
     IF c_emp%NOTFOUND THEN
       DBMS_OUTPUT.PUT_LINE('No employee found.');
     ELSE
       WHILE c_emp%FOUND LOOP
         DBMS_OUTPUT.PUT_LINE('Name: ' || v_nom || ' - Salary: ' || v_sal);
         FETCH c_emp INTO v_nom, v_sal;
       END LOOP;
     END IF;
     CLOSE c_emp;
   EXCEPTION
     WHEN OTHERS THEN
       DBMS_OUTPUT.PUT_LINE('Error: ' || SQLERRM);
   END;
   /
   ```

   </details>
2. Pour les employés du département Ventes, augmente de 20 % les salaires inférieurs à 1500 et de 10 % les autres.
   <details><summary>Solution</summary>

   ```sql
   DECLARE
     CURSOR c_emp IS
       SELECT id, salaire FROM employes WHERE departement = 'Ventes';
     v_id      employes.id%TYPE;
     v_salaire employes.salaire%TYPE;
   BEGIN
     OPEN c_emp;
     LOOP
       FETCH c_emp INTO v_id, v_salaire;
       EXIT WHEN c_emp%NOTFOUND;
       IF v_salaire < 1500 THEN
         UPDATE employes SET salaire = v_salaire * 1.20 WHERE id = v_id;
       ELSE
         UPDATE employes SET salaire = v_salaire * 1.10 WHERE id = v_id;
       END IF;
     END LOOP;
     CLOSE c_emp;
     COMMIT;
   END;
   /
   ```

   </details>
