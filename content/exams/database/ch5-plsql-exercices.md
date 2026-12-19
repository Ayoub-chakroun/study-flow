---
id: db-ch5-plsql-exercices
subject: database
type: past-exam
kind: td
year: 2026
session: Chapitre 5 PL/SQL
duration_min: 90
lang: fr
source: ISIMM L2 Info, exercises 1 to 4 of the chapter 5 slides (posted on 5 Dec 2026), with the corrections of exercises 1 and 4 from the slides and the file "Correction Exercices 2 et 3 plsql". Every block was run on Oracle Database XE 21c with SET SERVEROUTPUT ON, on small test tables made for this page, and the outputs below are copied from those runs. Three posted corrections do not compile as printed; each place is shown with its fix.
---

## Terms

bloc :: block (DECLARE, BEGIN, EXCEPTION, END)
curseur :: cursor
boucle :: loop
pair :: even (2, 4, 6...)
augmenter de 10 % :: multiply by 1.10
gérer l'exception :: handle the error in the EXCEPTION part
enregistrement :: row, record
vide :: empty

### Exercice 1 : insérer puis augmenter les ID pairs
topics: [plsql-basics]

On dispose d'une table appelée EMP_TEMP :

```sql
CREATE TABLE emp_temp (
  id NUMBER,
  nom VARCHAR2(30),
  salaire NUMBER
);
```

Écrire un bloc PL/SQL qui insère dans EMP_TEMP 10 employés avec :

- id allant de 1 à 10 ;
- nom = 'Employe' + numéro ;
- salaire = 1000 + (numéro * 100).

Ensuite, mettre à jour les employés dont l'ID est pair en augmentant leur salaire de 10 %.

<details><summary>Solution</summary>

**Step 1: a FOR loop gives the numbers 1 to 10.** `i` needs no declaration: the loop creates it. "+" between text and a number is written `||` in Oracle.

**Step 2: a second loop raises the even IDs.** `MOD(i, 2)` is the remainder of `i / 2`; it is 0 for an even number.

This is the slides' correction. The slides print the two headings ("1) Insérer 10 employés..." and "2) Mise à jour...") between dashed lines but without `--` in front. As printed, the block does not compile:

```text
PLS-00103: Encountered the symbol "1" when expecting one of the following: ...
```

With `--` added in front of each heading, it runs:

```sql
DECLARE
  v_salaire NUMBER;
BEGIN
  ---------------------------------------------------------
  -- 1) Insérer 10 employés grâce à une boucle FOR
  ---------------------------------------------------------
  FOR i IN 1..10 LOOP
    -- Calculer le salaire selon la règle
    v_salaire := 1000 + (i * 100);
    INSERT INTO emp_temp (id, nom, salaire)
    VALUES (i, 'Employe' || i, v_salaire);
  END LOOP;
  ---------------------------------------------------------
  -- 2) Mise à jour des employés ayant un ID pair
  ---------------------------------------------------------
  FOR i IN 1..10 LOOP
    -- Tester si l'ID est pair (modulo = reste)
    IF MOD(i, 2) = 0 THEN
      UPDATE emp_temp
      SET salaire = salaire * 1.10   -- +10%
      WHERE id = i;
    END IF;
  END LOOP;
  COMMIT;   -- Valider les modifications
END;
/
```

**Check the result** with `SELECT * FROM emp_temp ORDER BY id;`:

```text
        ID NOM                               SALAIRE
---------- ------------------------------ ----------
         1 Employe1                             1100
         2 Employe2                             1320
         3 Employe3                             1300
         4 Employe4                             1540
         5 Employe5                             1500
         6 Employe6                             1760
         7 Employe7                             1700
         8 Employe8                             1980
         9 Employe9                             1900
        10 Employe10                            2200
```

Employe2 started at 1000 + 200 = 1200 and got 10 %: 1320. Odd IDs keep their first salary.

</details>

### Exercice 2 : afficher tous les employés avec un curseur
topics: [plsql-cursors-exceptions]

On a une table EMPLOYE(id, nom, salaire). Écrire un bloc PL/SQL qui :

1. lit tous les employés grâce à un curseur ;
2. affiche pour chaque employé : Nom — Salaire ;
3. gère l'exception si la table est vide.

<details><summary>Solution</summary>

This is the posted correction. It ran as printed.

**Step 1: declare the cursor and one variable per column it returns.** `%TYPE` copies each column's type.

**Step 2: read once before the loop.** If that first `FETCH` finds nothing, the table is empty: print a message. Otherwise print, then read the next row at the end of each turn, while rows are found.

```sql
DECLARE
  CURSOR c_emp IS
    SELECT nom, salaire FROM employe;

  v_nom employe.nom%TYPE;      -- variable pour le nom
  v_sal employe.salaire%TYPE;  -- variable pour le salaire
BEGIN
  OPEN c_emp;                      -- ouverture du curseur
  FETCH c_emp INTO v_nom, v_sal;   -- première lecture

  IF c_emp%NOTFOUND THEN
    DBMS_OUTPUT.PUT_LINE('Aucun employé trouvé.');
  ELSE
    WHILE c_emp%FOUND LOOP
      DBMS_OUTPUT.PUT_LINE('Nom : ' || v_nom || ' — Salaire : ' || v_sal);
      FETCH c_emp INTO v_nom, v_sal;   -- lecture suivante
    END LOOP;
  END IF;

  CLOSE c_emp;                     -- fermeture du curseur
EXCEPTION
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE('Erreur : ' || SQLERRM);
END;
/
```

**Check the result.** On the empty table:

```text
Aucun employé trouvé.
```

After inserting (10, 'Karim', 1200), (20, 'Sana', 1450.5) and (30, 'Ali', 900):

```text
Nom : Karim — Salaire : 1200
Nom : Sana — Salaire : 1450.5
Nom : Ali — Salaire : 900
```

**Why not `WHEN NO_DATA_FOUND` for the empty table?** A `FETCH` that finds no row raises no error; it only sets `%NOTFOUND` to true. So "the table is empty" is tested with `%NOTFOUND`, not caught as an exception. `NO_DATA_FOUND` comes from `SELECT ... INTO`, as in Exercise 4.

</details>

### Exercice 3 : augmenter les salaires du département Ventes
topics: [plsql-cursors-exceptions]

On a les tables suivantes :

```sql
CREATE TABLE employes (
  id NUMBER PRIMARY KEY,
  nom VARCHAR2(30),
  salaire NUMBER,
  departement VARCHAR2(20)
);

CREATE TABLE log_salaires (
  emp_id NUMBER,
  ancien_salaire NUMBER,
  nouveau_salaire NUMBER,
  date_modif DATE
);
```

Écrire un bloc PL/SQL qui :

1. parcourt tous les employés du département 'Ventes' en utilisant un curseur explicite et une boucle WHILE ;
2. pour chaque employé : si son salaire est < 1500, l'augmente de 20 %, sinon l'augmente de 10 % ;
3. insère dans la table LOG_SALAIRES un enregistrement décrivant la modification ;
4. gère toutes les exceptions : NO_DATA_FOUND, TOO_MANY_ROWS, OTHERS.

<details><summary>Solution</summary>

Test data for the runs: four employees in Ventes, (1, Karim, 1200), (2, Sana, 1800), (3, Ali, 1400), (4, Nadia, 2000), and (5, Hichem, 1000) in Finance.

**The posted correction, as printed, does not compile and has a second problem.**

1. The line `7) Insérer dans la table LOG--` has no `--` in front, so Oracle reads `7` as code: `PLS-00103: Encountered the symbol "7"`. No salary changes.
2. With that line fixed, it runs, but the block "8) FETCH suivant" is written **twice** inside the loop. Each turn reads two rows and treats only the first. On the test data only Karim and Ali were raised; Sana and Nadia were skipped:

```text
        ID NOM          SALAIRE
---------- ---------- ---------
         1 Karim           1440
         2 Sana            1800
         3 Ali             1680
         4 Nadia           2000
```

Below is the correction with both fixes: `--` before heading 7, and one `FETCH` per turn.

**Step 1: the cursor and the variables.** A `BOOLEAN` flag controls the `WHILE` loop.

**Step 2: read once before the loop.** If nothing comes back, set the flag so the loop never starts.

**Step 3: in the loop,** compute the new salary, update, write the log row, then read the next row and set the flag when there is none.

```sql
DECLARE
  -- 1) Déclaration du curseur pour les employés du département Ventes
  CURSOR c_emp IS
    SELECT id, salaire
    FROM employes
    WHERE departement = 'Ventes';
  -- Variables qui recevront les valeurs du curseur
  v_id       employes.id%TYPE;
  v_salaire  employes.salaire%TYPE;
  -- Pour contrôler la boucle WHILE
  v_finished BOOLEAN := FALSE;
  -- Variable pour le calcul
  v_new_sal  NUMBER;
BEGIN
  -- 2) Ouvrir le curseur
  OPEN c_emp;
  -- 3) Premier FETCH avant d'entrer dans la boucle WHILE
  FETCH c_emp INTO v_id, v_salaire;
  -- Si le curseur est vide, quitter
  IF c_emp%NOTFOUND THEN
    v_finished := TRUE;
  END IF;
  -- 4) Boucle WHILE pour parcourir le curseur
  WHILE v_finished = FALSE LOOP
    -- 5) Calcul du nouveau salaire
    IF v_salaire < 1500 THEN
      v_new_sal := v_salaire * 1.20;   -- +20%
    ELSE
      v_new_sal := v_salaire * 1.10;   -- +10%
    END IF;
    -- 6) Mise à jour du salaire
    UPDATE employes
    SET salaire = v_new_sal
    WHERE id = v_id;
    -- 7) Insérer dans la table LOG
    INSERT INTO log_salaires (emp_id, ancien_salaire, nouveau_salaire, date_modif)
    VALUES (v_id, v_salaire, v_new_sal, SYSDATE);
    -- 8) FETCH suivant (une seule fois)
    FETCH c_emp INTO v_id, v_salaire;
    IF c_emp%NOTFOUND THEN
      v_finished := TRUE;
    END IF;
  END LOOP;
  -- 9) Fermer le curseur
  CLOSE c_emp;
  COMMIT;
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    DBMS_OUTPUT.PUT_LINE('Erreur : Aucun employé trouvé.');
  WHEN TOO_MANY_ROWS THEN
    DBMS_OUTPUT.PUT_LINE('Erreur : Plusieurs lignes retournées au lieu d''une.');
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE('Erreur inconnue : ' || SQLERRM);
END;
/
```

The correction writes `au lieu d’une` with a typographic apostrophe, which Oracle accepts inside a string. If you type a plain `'`, double it (`d''une`), as above.

**Check the result.** `PL/SQL procedure successfully completed.`, then:

```text
        ID NOM          SALAIRE
---------- ---------- ---------
         1 Karim           1440
         2 Sana            1980
         3 Ali             1680
         4 Nadia           2200
         5 Hichem          1000

    EMP_ID ANCIEN_SALAIRE NOUVEAU_SALAIRE
---------- -------------- ---------------
         1           1200            1440
         2           1800            1980
         3           1400            1680
         4           2000            2200
```

1200 < 1500, so +20 %: 1440. 1800 ≥ 1500, so +10 %: 1980. Hichem is in Finance and does not move. With no employee left in Ventes, the block ends at once and changes nothing.

**About the three handlers.** The question asks for them, so they stay. Here none of them can fire from the cursor: `FETCH` never raises `NO_DATA_FOUND` or `TOO_MANY_ROWS`. They would matter for a `SELECT ... INTO` inside the block.

</details>

### Exercice 4 : chercher un employé par son ID
topics: [plsql-basics, plsql-cursors-exceptions]

Écrire un bloc PL/SQL qui :

1. demande un ID d'employé (par variable) ;
2. récupère son nom et son salaire avec SELECT ... INTO ;
3. affiche : Employé : xxx — Salaire : yyy ;
4. si l'ID n'existe pas, affiche un message personnalisé.

<details><summary>Solution</summary>

**Step 1: the ID goes in a variable** with a starting value, here 20.

**Step 2: `SELECT ... INTO`** fills `v_nom` and `v_sal`. It must find exactly one row.

**Step 3: the EXCEPTION part** catches the two other cases: no row (`NO_DATA_FOUND`) and several rows (`TOO_MANY_ROWS`).

The slides' correction writes `'Plus d'un employé possède cet ID.'` with a plain apostrophe in the middle of the text. Oracle then sees the string end after `d` and refuses the block:

```text
ORA-01756: quoted string not properly terminated
```

Inside a string, a `'` is written twice. With `d''un`, the correction runs:

```sql
DECLARE
  v_id  NUMBER := 20;
  v_nom employe.nom%TYPE;
  v_sal employe.salaire%TYPE;
BEGIN
  SELECT nom, salaire INTO v_nom, v_sal
  FROM employe
  WHERE id = v_id;

  DBMS_OUTPUT.PUT_LINE('Employé : ' || v_nom || ' — Salaire : ' || v_sal);
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    DBMS_OUTPUT.PUT_LINE('Aucun employé trouvé avec cet ID.');
  WHEN TOO_MANY_ROWS THEN
    DBMS_OUTPUT.PUT_LINE('Plus d''un employé possède cet ID.');
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE('Erreur : ' || SQLERRM);
END;
/
```

**Check the result** on the table of Exercise 2. With `v_id := 20`:

```text
Employé : Sana — Salaire : 1450.5
```

With `v_id := 99`:

```text
Aucun employé trouvé avec cet ID.
```

Without the EXCEPTION part, ID 99 stops the block with `ORA-01403: no data found`.

</details>
