---
id: plsql-cursors-exceptions
title: Curseurs et exceptions en PL/SQL
lang: fr
---

## Learn

`SELECT ... INTO` ne marche que pour une ligne. Un **curseur** lit plusieurs lignes, une à la fois. Une **exception** est la façon dont PL/SQL gère une erreur sans planter. Les exemples utilisent la table `EMP` du TP 3.

### Le curseur implicite

Oracle en ouvre un tout seul pour chaque `INSERT`, `UPDATE`, `DELETE` et `SELECT ... INTO`. Il s'appelle `SQL`, et ses attributs décrivent la dernière de ces commandes :

| Attribut | Sens |
| --- | --- |
| `SQL%ROWCOUNT` | nombre de lignes touchées |
| `SQL%FOUND` | vrai si au moins une ligne a été touchée |
| `SQL%NOTFOUND` | vrai si aucune ligne n'a été touchée |

```sql
BEGIN
  UPDATE EMP SET SAL = SAL + 100 WHERE DEPTNO = 30;
  DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' lignes modifiees');   -- 6 lignes modifiees

  UPDATE EMP SET SAL = SAL + 100 WHERE DEPTNO = 40;
  IF SQL%NOTFOUND THEN
    DBMS_OUTPUT.PUT_LINE('Personne dans le departement 40');
  END IF;
END;
/
```

Un `UPDATE` ou un `DELETE` qui ne touche aucune ligne n'est **pas** une erreur : il met juste `SQL%NOTFOUND` à vrai. Seul `SELECT ... INTO` lève une erreur quand il ne trouve rien. Lis l'attribut juste après la commande, car la commande suivante le remplace.

### Le curseur explicite : quatre étapes

<figure class="fig">
<svg viewBox="0 0 340 320" role="img" aria-label="Les quatre étapes d'un curseur explicite">
<rect class="f-box" x="10" y="2" width="296" height="62" rx="10"/>
<circle class="f-y" cx="34.0" cy="33.0" r="13"/>
<text class="f-b f-yt" x="34" y="38.6">1</text>
<text class="f-c f-b f-l" x="58" y="28.2">DECLARE</text>
<text class="f-c f-s f-l" x="58" y="49.9">CURSOR c IS SELECT ...</text>
<path class="f-line" d="M158,65 L158.0,77.0"/>
<polygon class="f-head" points="158.0,85.0 152.0,74.0 164.0,74.0"/>
<rect class="f-box" x="10" y="86" width="296" height="62" rx="10"/>
<circle class="f-y" cx="34.0" cy="117.0" r="13"/>
<text class="f-b f-yt" x="34" y="122.6">2</text>
<text class="f-c f-b f-l" x="58" y="112.2">OPEN c</text>
<text class="f-s f-l" x="58" y="133.9">exécute la requête</text>
<path class="f-line" d="M158,149 L158.0,161.0"/>
<polygon class="f-head" points="158.0,169.0 152.0,158.0 164.0,158.0"/>
<rect class="f-box" x="10" y="170" width="296" height="62" rx="10"/>
<circle class="f-y" cx="34.0" cy="201.0" r="13"/>
<text class="f-b f-yt" x="34" y="206.6">3</text>
<text class="f-c f-b f-l" x="58" y="196.2">FETCH c INTO ...</text>
<text class="f-s f-l" x="58" y="217.9">lit une ligne</text>
<path class="f-line" d="M158,233 L158.0,245.0"/>
<polygon class="f-head" points="158.0,253.0 152.0,242.0 164.0,242.0"/>
<rect class="f-box" x="10" y="254" width="296" height="62" rx="10"/>
<circle class="f-y" cx="34.0" cy="285.0" r="13"/>
<text class="f-b f-yt" x="34" y="290.6">4</text>
<text class="f-c f-b f-l" x="58" y="280.2">CLOSE c</text>
<text class="f-s f-l" x="58" y="301.9">libère le curseur</text>
<path class="f-line" d="M306,218 L326,218 L326,184 L315.0,184.0"/>
<polygon class="f-head" points="307.0,184.0 318.0,178.0 318.0,190.0"/>
<text class="f-xs f-e" x="330" y="168.6">ligne suivante</text>
</svg>
</figure>

<p class="caption">Comme parcourir une liste avec le doigt : chaque FETCH passe à la ligne suivante.</p>

```sql
DECLARE
  CURSOR c_emp IS SELECT ENAME, SAL FROM EMP WHERE DEPTNO = 10;
  v_name EMP.ENAME%TYPE;
  v_sal  EMP.SAL%TYPE;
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

Cela affiche CLARK, KING et MILLER avec leur salaire.

1. **Déclarer :** `CURSOR c_emp IS SELECT ...` donne un nom à la requête. Rien ne s'exécute encore.
2. **Ouvrir :** `OPEN c_emp` exécute la requête et place le doigt avant la première ligne.
3. **Lire :** `FETCH c_emp INTO ...` passe à la ligne suivante et remplit les variables, dans l'ordre des colonnes du `SELECT`.
4. **Fermer :** `CLOSE c_emp` libère le curseur.

Les attributs d'un curseur explicite portent son nom :

| Attribut | Sens |
| --- | --- |
| `c_emp%FOUND` | le dernier `FETCH` a renvoyé une ligne |
| `c_emp%NOTFOUND` | le dernier `FETCH` n'a plus trouvé de ligne |
| `c_emp%ROWCOUNT` | nombre de lignes lues jusqu'ici |
| `c_emp%ISOPEN` | le curseur est ouvert |

**Teste `%NOTFOUND` juste après `FETCH`.** Quand il ne reste plus de ligne, `FETCH` ne change pas les variables, qui gardent donc la dernière ligne. Afficher avant le test afficherait MILLER deux fois.

Tu peux aussi boucler avec `WHILE c_emp%FOUND`. Fais un `FETCH` avant la boucle, et un autre à la fin de chaque tour.

Tu peux aussi rencontrer une forme plus courte, la **boucle `FOR` sur curseur**. Elle ouvre, lit et ferme toute seule, et crée l'enregistrement `r` :

```sql
FOR r IN c_emp LOOP
  DBMS_OUTPUT.PUT_LINE(r.ENAME || ' : ' || r.SAL);
END LOOP;
```

Si un examen demande les quatre étapes, écris-les en entier.

### Exemple corrigé : augmenter les salaires du département 30

**Tâche.** Pour chaque employé du département 30, augmente de 20 % les salaires sous 1500 et de 10 % les autres. Ensuite, affiche combien d'employés ont été augmentés.

**Étape 1 : plusieurs lignes, donc un curseur.** Il lui faut le numéro, pour savoir quelle ligne modifier, et le salaire, pour choisir l'augmentation.

**Étape 2 : la boucle.** `FETCH`, `EXIT WHEN`, puis `IF` et `UPDATE ... WHERE EMPNO = v_empno`.

**Étape 3 : le compte.** `c_emp%ROWCOUNT` avant `CLOSE` donne le nombre de lignes lues.

```sql
DECLARE
  CURSOR c_emp IS SELECT EMPNO, SAL FROM EMP WHERE DEPTNO = 30;
  v_empno EMP.EMPNO%TYPE;
  v_sal   EMP.SAL%TYPE;
  v_nb    NUMBER;
BEGIN
  OPEN c_emp;
  LOOP
    FETCH c_emp INTO v_empno, v_sal;
    EXIT WHEN c_emp%NOTFOUND;
    IF v_sal < 1500 THEN
      UPDATE EMP SET SAL = v_sal * 1.20 WHERE EMPNO = v_empno;
    ELSE
      UPDATE EMP SET SAL = v_sal * 1.10 WHERE EMPNO = v_empno;
    END IF;
  END LOOP;
  v_nb := c_emp%ROWCOUNT;
  CLOSE c_emp;
  DBMS_OUTPUT.PUT_LINE(v_nb || ' employes augmentes');
END;
/
```

**Étape 4 : vérifier sur les données.** Cela affiche `6 employes augmentes`. WARD et MARTIN passent de 1250 à 1500, et JAMES de 950 à 1140. TURNER gagne exactement 1500, ce qui n'est pas sous 1500, donc TURNER reçoit 10 % : 1650. ALLEN passe à 1760 et BLAKE à 3135.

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

Quand une erreur arrive dans `BEGIN`, PL/SQL s'arrête là, saute le reste de `BEGIN`, et va au premier `WHEN` qui correspond. Après le traitement, le bloc se termine normalement.

| Exception | Levée quand |
| --- | --- |
| `NO_DATA_FOUND` | `SELECT INTO` ne renvoie aucune ligne |
| `TOO_MANY_ROWS` | `SELECT INTO` renvoie plus d'une ligne |
| `ZERO_DIVIDE` | une division par zéro |
| `DUP_VAL_ON_INDEX` | un `INSERT` répète une valeur de clé primaire ou unique |
| `OTHERS` | toute autre erreur ; à garder en dernier |

```sql
DECLARE
  v_sal EMP.SAL%TYPE;
BEGIN
  SELECT SAL INTO v_sal FROM EMP WHERE DEPTNO = 10;
  DBMS_OUTPUT.PUT_LINE('jamais affiche');
EXCEPTION
  WHEN NO_DATA_FOUND THEN DBMS_OUTPUT.PUT_LINE('Employe inexistant');
  WHEN TOO_MANY_ROWS THEN DBMS_OUTPUT.PUT_LINE('Plus d''une ligne');
  WHEN OTHERS        THEN DBMS_OUTPUT.PUT_LINE('Erreur : ' || SQLERRM);
END;
/
```

Le département 10 a 3 employés, donc cela affiche `Plus d'une ligne`. `SQLERRM` contient le texte de l'erreur, utile dans `WHEN OTHERS`.

### Ta propre exception

Tu peux nommer une erreur à toi, et la lever quand une règle métier n'est pas respectée :

```sql
DECLARE
  e_negative EXCEPTION;
  v_sal EMP.SAL%TYPE := -10;
BEGIN
  IF v_sal < 0 THEN
    RAISE e_negative;
  END IF;
EXCEPTION
  WHEN e_negative THEN DBMS_OUTPUT.PUT_LINE('Un salaire ne peut pas etre negatif');
END;
/
```

### Des blocs dans des blocs, et RAISE

Un bloc peut se trouver dans le `BEGIN` d'un autre bloc. Si le bloc intérieur traite son erreur, le bloc extérieur continue comme si de rien n'était. Sinon, l'erreur remonte vers la partie `EXCEPTION` du bloc extérieur.

Dans un traitement d'erreur, `RAISE;` seul fait remonter la même erreur au bloc extérieur, après avoir fait quelque chose sur place (afficher, par exemple).

<details><summary>Vérifie-toi : une boucle de FETCH lève une erreur avant CLOSE, et le traitement est dans le même bloc. Le curseur est-il encore ouvert ?</summary>

Oui. Le saut vers `EXCEPTION` saute le `CLOSE`. Ferme-le dans le traitement : `IF c_emp%ISOPEN THEN CLOSE c_emp; END IF;`.

</details>

### Erreurs fréquentes

- Oublier `CLOSE`, ou oublier `OPEN` avant le premier `FETCH`.
- Tester `%NOTFOUND` avant le `FETCH`, ou utiliser les variables avant le test.
- Lire `SQL%ROWCOUNT` après qu'une autre commande l'a remplacé.
- Attendre une erreur d'un `UPDATE` qui ne trouve aucune ligne. Teste `SQL%NOTFOUND`.
- Mettre `WHEN OTHERS` en premier. Il attrape tout, donc garde-le en dernier.
- Croire que le code après la ligne en erreur s'exécute encore. Ce n'est pas le cas.
- Écrire deux fois le « `FETCH` suivant » à la fin d'une boucle `WHILE`, comme la correction publiée de l'exercice 3 du chapitre 5. Chaque tour lit alors deux lignes et en traite une : un employé sur deux est sauté.
- Attendre `NO_DATA_FOUND` quand un curseur est vide. `FETCH` ne déclenche rien ; il met `%NOTFOUND` à vrai. `NO_DATA_FOUND` vient de `SELECT ... INTO`.

### En une phrase

Le curseur implicite `SQL` décrit la dernière commande, et un curseur explicite lit plusieurs lignes avec déclaration, `OPEN`, `FETCH` et `CLOSE`. La partie `EXCEPTION` attrape les erreurs comme `NO_DATA_FOUND` au lieu de planter.

## Learn (beginner)

Cette version part de zéro. Dans la leçon précédente, `SELECT ... INTO` mettait une ligne dans une boîte. Mais le département 10 a trois employés, et une boîte ne peut pas contenir trois noms.

Cette leçon te donne deux outils. Un **curseur** lit plusieurs lignes, une par une. Une **exception** attrape une erreur, pour que ton programme dise quelque chose d'utile au lieu de planter. Les exemples utilisent la table `EMP` du TP 3.

### Ce que tu sauras faire

- Savoir combien de lignes un `UPDATE` ou un `DELETE` a modifiées.
- Lire chaque ligne d'une requête, une à la fois, avec les quatre étapes du curseur.
- Arrêter la lecture au bon moment.
- Attraper les erreurs `NO_DATA_FOUND`, `TOO_MANY_ROWS` et les autres.
- Résoudre un exercice « pour chaque employé, si ..., alors modifier ».

### Étape 1 : le curseur implicite répond à « combien ? »

Chaque fois que tu lances `UPDATE`, `DELETE` ou `INSERT` dans un bloc, Oracle garde un petit rapport appelé `SQL`. Tu peux le lire juste après :

```sql
BEGIN
  UPDATE EMP SET SAL = SAL + 100 WHERE DEPTNO = 30;
  DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' lignes modifiees');
END;
/
```

Cela affiche `6 lignes modifiees`, car le département 30 a 6 employés.

| Tu écris | Cela veut dire |
| --- | --- |
| `SQL%ROWCOUNT` | combien de lignes ont été touchées |
| `SQL%FOUND` | au moins une ligne a été touchée |
| `SQL%NOTFOUND` | aucune ligne n'a été touchée |

Un `UPDATE` qui ne touche personne (`WHERE DEPTNO = 40`) n'est pas une erreur. Il rend juste `SQL%NOTFOUND` vrai.

<details><summary>Essaie : après DELETE FROM EMP WHERE JOB = 'PRESIDENT';, que vaut SQL%ROWCOUNT ?</summary>

1. Seul KING est PRESIDENT.

</details>

### Étape 2 : un curseur est un doigt sur une liste

Imagine la réponse d'une requête imprimée sur papier :

| ENAME | SAL |
| --- | --- |
| CLARK | 2450 |
| KING | 5000 |
| MILLER | 1300 |

Tu poses ton doigt au-dessus de la première ligne. Tu descends d'une ligne, tu la lis, tu descends encore, tu la lis... Quand il n'y a plus de ligne sous ton doigt, tu t'arrêtes. Un curseur explicite marche exactement comme ça.

### Étape 3 : les quatre étapes

```sql
DECLARE
  CURSOR c_emp IS SELECT ENAME, SAL FROM EMP WHERE DEPTNO = 10;   -- 1. déclarer
  v_name EMP.ENAME%TYPE;
  v_sal  EMP.SAL%TYPE;
BEGIN
  OPEN c_emp;                                  -- 2. ouvrir
  LOOP
    FETCH c_emp INTO v_name, v_sal;            -- 3. lire une ligne
    EXIT WHEN c_emp%NOTFOUND;                  --    plus de ligne ? sortir
    DBMS_OUTPUT.PUT_LINE(v_name || ' : ' || v_sal);
  END LOOP;
  CLOSE c_emp;                                 -- 4. fermer
END;
/
```

1. **Déclarer** dans `DECLARE` : donne au curseur un nom et une requête. Rien ne s'exécute encore.
2. **Ouvrir** dans `BEGIN` : la requête s'exécute, et le doigt se place au-dessus de la première ligne.
3. **Lire** (`FETCH`) : le doigt descend d'une ligne, et les valeurs vont dans les boîtes, dans l'ordre du `SELECT`.
4. **Fermer** : tu as fini, la liste est rangée.

Cela affiche `CLARK : 2450`, `KING : 5000`, `MILLER : 1300`.

<details><summary>Essaie : le curseur sélectionne ENAME, SAL. Peux-tu écrire FETCH c_emp INTO v_sal, v_name; ?</summary>

Non. Les boîtes doivent suivre l'ordre du `SELECT` : d'abord le nom, puis le salaire. Inversées, `v_sal` recevrait un nom et le bloc échouerait.

</details>

### Étape 4 : quand s'arrêter

Le 4e `FETCH` ne trouve pas de ligne. Alors deux choses se passent :

- `c_emp%NOTFOUND` devient vrai.
- Les boîtes ne sont **pas** changées : elles contiennent encore MILLER.

C'est pour ça que `EXIT WHEN c_emp%NOTFOUND;` vient **juste après** le `FETCH`, avant d'utiliser les boîtes. Si tu affiches d'abord et testes ensuite, MILLER est affiché deux fois.

<details><summary>Essaie : combien de fois le FETCH s'exécute-t-il pour le département 10 ?</summary>

4 fois : 3 lignes trouvées, puis une de plus qui ne trouve rien et rend `%NOTFOUND` vrai.

</details>

### Étape 5 : les erreurs arrivent

Que fait ce bloc ?

```sql
DECLARE
  v_sal EMP.SAL%TYPE;
BEGIN
  SELECT SAL INTO v_sal FROM EMP WHERE ENAME = 'NOBODY';
  DBMS_OUTPUT.PUT_LINE(v_sal);
END;
/
```

Personne ne s'appelle NOBODY, donc `SELECT ... INTO` trouve 0 ligne. Oracle arrête le bloc avec l'erreur `NO_DATA_FOUND`. Le `PUT_LINE` ne s'exécute jamais.

Pour dire quelque chose d'utile à la place, ajoute une partie `EXCEPTION` avant `END;` :

```sql
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    DBMS_OUTPUT.PUT_LINE('Employe inexistant');
```

Quand l'erreur arrive, Oracle saute directement au `WHEN` qui correspond, l'exécute, et le bloc se termine calmement.

<details><summary>Essaie : après le saut vers EXCEPTION, le PUT_LINE(v_sal) s'exécute-t-il encore ?</summary>

Non. Tout ce qui suit la ligne en erreur dans `BEGIN` est sauté.

</details>

### Étape 6 : les erreurs à connaître

| Erreur | Quand |
| --- | --- |
| `NO_DATA_FOUND` | `SELECT ... INTO` a trouvé 0 ligne |
| `TOO_MANY_ROWS` | `SELECT ... INTO` a trouvé 2 lignes ou plus |
| `ZERO_DIVIDE` | tu as divisé par 0 |
| `DUP_VAL_ON_INDEX` | tu as inséré une clé qui existe déjà |
| `OTHERS` | toute autre erreur |

Mets `WHEN OTHERS` **en dernier**. Il attrape tout, donc un `WHEN` écrit après ne serait jamais atteint. Dans `WHEN OTHERS`, `SQLERRM` donne le texte de l'erreur.

<details><summary>Essaie : SELECT SAL INTO v_sal FROM EMP WHERE DEPTNO = 10; quelle erreur ?</summary>

`TOO_MANY_ROWS`. Le département 10 a 3 employés, et une boîte contient une seule valeur.

</details>

### Méthode pour l'examen : « pour chaque ..., si ..., alors ... »

1. « Pour chaque employé de ... » veut dire plusieurs lignes : un curseur explicite.
2. Dans `DECLARE` : `CURSOR c IS SELECT` les colonnes utiles, avec le `WHERE` de la tâche. Puis une boîte par colonne, avec `%TYPE`.
3. Il faut modifier chaque ligne ? Sélectionne aussi sa clé (`EMPNO`), pour `UPDATE ... WHERE EMPNO = v_empno`.
4. Dans `BEGIN` : `OPEN`, puis `LOOP`, `FETCH ... INTO`, `EXIT WHEN c%NOTFOUND;`.
5. Dans la boucle : le `IF` de la tâche, et l'`UPDATE` ou le `PUT_LINE`.
6. `END LOOP;`, puis `CLOSE`.
7. Un `SELECT ... INTO` quelque part ? Ajoute `EXCEPTION` avec `NO_DATA_FOUND` et `TOO_MANY_ROWS`.
8. Avec `WHILE` : un `FETCH` avant la boucle, et exactement un à la fin de chaque tour. Compte-les.

### Exercice type examen, résolu lentement

**Question.** Pour chaque employé du département 30, augmente le salaire de 20 % s'il est sous 1500, sinon de 10 %. À la fin, affiche combien d'employés ont été augmentés.

**1. Plusieurs lignes ?** Oui, 6 employés. Donc un curseur.

**2. Que sélectionne le curseur ?** La clé, pour modifier la bonne ligne : `EMPNO`. Le salaire, pour choisir l'augmentation : `SAL`.

**3. Les boîtes.** `v_empno EMP.EMPNO%TYPE`, `v_sal EMP.SAL%TYPE`, et `v_nb NUMBER := 0` pour compter.

**4. La boucle.** Lire, s'arrêter s'il n'y a rien, choisir l'augmentation, modifier, ajouter 1 au compte.

```sql
DECLARE
  CURSOR c_emp IS SELECT EMPNO, SAL FROM EMP WHERE DEPTNO = 30;
  v_empno EMP.EMPNO%TYPE;
  v_sal   EMP.SAL%TYPE;
  v_nb    NUMBER := 0;
BEGIN
  OPEN c_emp;
  LOOP
    FETCH c_emp INTO v_empno, v_sal;
    EXIT WHEN c_emp%NOTFOUND;
    IF v_sal < 1500 THEN
      UPDATE EMP SET SAL = v_sal * 1.20 WHERE EMPNO = v_empno;
    ELSE
      UPDATE EMP SET SAL = v_sal * 1.10 WHERE EMPNO = v_empno;
    END IF;
    v_nb := v_nb + 1;
  END LOOP;
  CLOSE c_emp;
  DBMS_OUTPUT.PUT_LINE(v_nb || ' employes augmentes');
END;
/
```

**5. Vérifie à la main.**

| Employé | Avant | Règle | Après |
| --- | --- | --- | --- |
| ALLEN | 1600 | pas sous 1500, +10 % | 1760 |
| WARD | 1250 | sous 1500, +20 % | 1500 |
| MARTIN | 1250 | sous 1500, +20 % | 1500 |
| BLAKE | 2850 | +10 % | 3135 |
| TURNER | 1500 | exactement 1500 n'est pas sous 1500, +10 % | 1650 |
| JAMES | 950 | +20 % | 1140 |

Cela affiche `6 employes augmentes`.

### À retenir

- `SQL%ROWCOUNT` juste après un `UPDATE`, `DELETE` ou `INSERT` : combien de lignes.
- Curseur explicite : déclarer, `OPEN`, `FETCH ... INTO` dans une boucle, `CLOSE`.
- `EXIT WHEN c%NOTFOUND;` vient juste après le `FETCH`.
- Les boîtes de `INTO` suivent l'ordre du `SELECT`.
- Une erreur saute vers `EXCEPTION` et saute le reste de `BEGIN`.
- `NO_DATA_FOUND` : 0 ligne. `TOO_MANY_ROWS` : plusieurs lignes. `WHEN OTHERS` en dernier.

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

Q: Une boucle WHILE sur un curseur a deux lignes FETCH à la fin de chaque tour. Que se passe-t-il ?
A: Chaque tour lit deux lignes mais ne traite que la première : une ligne sur deux est sautée.

Q: Un FETCH sur un curseur vide déclenche-t-il NO_DATA_FOUND ?
A: Non. Il ne déclenche rien et met `%NOTFOUND` à vrai. Teste l'attribut après le `FETCH`.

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
     CURSOR c_emp IS SELECT ENAME, SAL FROM EMP;
     v_name EMP.ENAME%TYPE;
     v_sal  EMP.SAL%TYPE;
   BEGIN
     OPEN c_emp;
     FETCH c_emp INTO v_name, v_sal;
     IF c_emp%NOTFOUND THEN
       DBMS_OUTPUT.PUT_LINE('No employee found.');
     ELSE
       WHILE c_emp%FOUND LOOP
         DBMS_OUTPUT.PUT_LINE('Name: ' || v_name || ' - Salary: ' || v_sal);
         FETCH c_emp INTO v_name, v_sal;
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
2. Pour les employés de SALES (département 30), augmente de 20 % les salaires inférieurs à 1500 et de 10 % les autres.
   <details><summary>Solution</summary>

   ```sql
   DECLARE
     CURSOR c_emp IS
       SELECT EMPNO, SAL FROM EMP WHERE DEPTNO = 30;
     v_empno EMP.EMPNO%TYPE;
     v_sal   EMP.SAL%TYPE;
   BEGIN
     OPEN c_emp;
     LOOP
       FETCH c_emp INTO v_empno, v_sal;
       EXIT WHEN c_emp%NOTFOUND;
       IF v_sal < 1500 THEN
         UPDATE EMP SET SAL = v_sal * 1.20 WHERE EMPNO = v_empno;
       ELSE
         UPDATE EMP SET SAL = v_sal * 1.10 WHERE EMPNO = v_empno;
       END IF;
     END LOOP;
     CLOSE c_emp;
     COMMIT;
   END;
   /
   ```

   </details>
3. Écris un bloc qui met un poste dans `v_job`, lit dans `v_name` le nom de l'employé qui a ce poste, et l'affiche. Traite les cas sans employé et avec plusieurs employés. Qu'affiche-t-il pour `'PRESIDENT'`, `'ANALYST'` et `'COOK'` ?
   <details><summary>Solution</summary>

   ```sql
   DECLARE
     v_job  EMP.JOB%TYPE := 'ANALYST';
     v_name EMP.ENAME%TYPE;
   BEGIN
     SELECT ENAME INTO v_name FROM EMP WHERE JOB = v_job;
     DBMS_OUTPUT.PUT_LINE(v_name);
   EXCEPTION
     WHEN NO_DATA_FOUND THEN DBMS_OUTPUT.PUT_LINE('Aucun employe avec ce poste');
     WHEN TOO_MANY_ROWS THEN DBMS_OUTPUT.PUT_LINE('Plusieurs employes avec ce poste');
   END;
   /
   ```

   `'PRESIDENT'` : une ligne, donc cela affiche `KING`. `'ANALYST'` : SCOTT et FORD, donc `TOO_MANY_ROWS` et `Plusieurs employes avec ce poste`. `'COOK'` : aucune ligne, donc `NO_DATA_FOUND` et `Aucun employe avec ce poste`. Pour afficher tous les analystes, utilise plutôt un curseur.

   </details>
