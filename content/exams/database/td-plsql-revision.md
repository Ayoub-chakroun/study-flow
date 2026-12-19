---
id: db-td-plsql-revision
subject: database
type: past-exam
kind: td
year: 2026
session: TD PL/SQL de révision
duration_min: 90
lang: fr
source: ISIMM L2 Info, "td_plsql" revision exercise with its correction, posted on Classroom on 18 Dec 2026. The solutions are the teacher's correction. The sheet gives no column types and no rows, so the tables were built for this page (4 employees, 5 orders) and every block was run on Oracle Database XE 21c on 19 Dec 2026; the outputs below are copied from those runs.
---

## Terms

commission :: commission, here a percentage (0, 10, 15 or 20)
commande :: order
expédiée :: shipped
DATE_EXP :: shipping date (NULL means not shipped yet)
vendeur :: salesperson
saisir :: to type in (a value asked when the block runs)
valider la modification :: COMMIT
montant :: amount
remonte à plus de 30 jours :: was made more than 30 days ago
exception personnalisée :: your own exception, declared in DECLARE

### Les tables et les données de test
topics: [plsql-basics, plsql-cursors-exceptions]

Soit la base de données relationnelle suivante :

- DEPARTEMENTS (ID, NOM, REGION_ID)
- COMMANDES (ID, CLIENT_ID, DATE_COMM, DATE_EXP, VENDEUR_ID, TOTAL, TYPE_PAIEMENT, COMM_REMPLIE)
- EMPLOYES (ID, NOM, PRENOM, USERID, DATE_EMB, COMMENTAIRES, RESPONSABLE_ID, POSTE, DEPT_ID, SALAIRE, COMMISSION)

Hypothèse : une commande non expédiée possède une DATE_EXP égale à NULL.

**Test data used for every run below** (made for this page, the sheet has none):

| EMPLOYES.ID | NOM | PRENOM | SALAIRE |
| --- | --- | --- | --- |
| 1 | Trabelsi | Sami | 3000 |
| 2 | Gharbi | Ines | 1500 |
| 3 | Haddad | Omar | 1400 |
| 4 | Khelifi | Rania | 1300 |

| COMMANDES.ID | CLIENT_ID | DATE_COMM | DATE_EXP | VENDEUR_ID | TOTAL |
| --- | --- | --- | --- | --- | --- |
| 100 | 201 | 2026-10-02 | 2026-10-05 | 2 | 600000 |
| 101 | 202 | 2026-10-20 | 2026-10-22 | 2 | 650000 |
| 102 | 203 | 2026-11-03 | NULL | 3 | 250000 |
| 103 | 201 | 2026-12-15 | NULL | 3 | 80000 |
| 104 | 204 | 2026-12-01 | 2026-12-04 | 4 | 45000 |

COMMISSION starts empty (NULL) for everyone. Employee 1 has no order.

### Question 1 : mettre à jour la commission
topics: [plsql-basics]

Écrire un bloc PL/SQL permettant de mettre à jour le pourcentage de commission d'un employé en fonction du montant total de ses ventes.

- Saisir le numéro d'un employé.
- Calculer la somme totale des commandes traitées par cet employé.
- Mettre à jour son pourcentage de commission selon les conditions suivantes :

| Montant total des ventes | Commission |
| --- | --- |
| Aucune commande | 0 % |
| Inférieur à 100 000 | 10 % |
| Compris entre 100 000 et 1 000 000 inclus | 15 % |
| Supérieur à 1 000 000 | 20 % |

Valider la modification.

<details><summary>Solution</summary>

**Step 1: "saisir" a number.** `&id_employe` is a substitution variable: before the block runs, SQL Developer opens a small window (SQL*Plus prints `Enter value for id_employe:`) and puts what you type in its place.

**Step 2: the total.** `SUM(TOTAL)` over this employee's orders. It always returns one row, so `SELECT ... INTO` is safe here. With no order at all, `SUM` returns `NULL`, not 0: that is how "aucune commande" is detected.

**Step 3: the table, top to bottom with `ELSIF`.** The first true test wins. After `v_total < 100000` is false, the total is already at least 100 000, so the next test only needs `<= 1000000` ("inclus").

**Step 4: update, then `COMMIT`** ("valider la modification").

```sql
DECLARE
  v_id         EMPLOYES.ID%TYPE := &id_employe;
  v_total      NUMBER;
  v_commission EMPLOYES.COMMISSION%TYPE;
BEGIN
  SELECT SUM(TOTAL) INTO v_total
  FROM COMMANDES
  WHERE VENDEUR_ID = v_id;

  IF v_total IS NULL THEN
    v_commission := 0;
  ELSIF v_total < 100000 THEN
    v_commission := 10;
  ELSIF v_total <= 1000000 THEN
    v_commission := 15;
  ELSE
    v_commission := 20;
  END IF;

  UPDATE EMPLOYES
  SET COMMISSION = v_commission
  WHERE ID = v_id;
  COMMIT;
  DBMS_OUTPUT.PUT_LINE('Nouvelle commission : ' || v_commission);
END;
/
```

**Check the result.** Run once per employee:

| Typed ID | Orders | Total | Output |
| --- | --- | --- | --- |
| 2 | 100, 101 | 1 250 000 | `Nouvelle commission : 20` |
| 3 | 102, 103 | 330 000 | `Nouvelle commission : 15` |
| 4 | 104 | 45 000 | `Nouvelle commission : 10` |
| 1 | none | NULL | `Nouvelle commission : 0` |

The edges were also tested: 100 000 and 1 000 000 both give 15, and 1 000 000.01 gives 20, as the table asks.

</details>

### Question 2 : les commissions d'au moins 15 %
topics: [plsql-cursors-exceptions]

Écrire un bloc PL/SQL utilisant un curseur explicite permettant d'afficher le numéro, le nom, le prénom et la commission de tous les employés dont la commission est supérieure ou égale à 15 %.

<details><summary>Solution</summary>

**Step 1: the cursor holds the query.** **Step 2: one variable for a whole row** of the cursor: `C_EMP%ROWTYPE` has one field per column of the `SELECT` (`v_emp.ID`, `v_emp.NOM`...). **Step 3: open, loop on `FETCH`, leave when nothing more is found, close.**

```sql
DECLARE
  CURSOR C_EMP IS
    SELECT ID, NOM, PRENOM, COMMISSION
    FROM EMPLOYES
    WHERE COMMISSION >= 15;
  v_emp C_EMP%ROWTYPE;
BEGIN
  OPEN C_EMP;
  LOOP
    FETCH C_EMP INTO v_emp;
    EXIT WHEN C_EMP%NOTFOUND;
    DBMS_OUTPUT.PUT_LINE(v_emp.ID || ' ' ||
      v_emp.NOM || ' ' || v_emp.PRENOM || ' ' ||
      v_emp.COMMISSION);
  END LOOP;
  CLOSE C_EMP;
END;
/
```

**Check the result** (after Question 1):

```text
2 Gharbi Ines 20
3 Haddad Omar 15
```

`EXIT WHEN` comes right after `FETCH`: put it after the `PUT_LINE` and the last row is printed twice.

</details>

### Question 3 : +5 % pour les commissions de 20 %
topics: [plsql-cursors-exceptions]

Écrire un bloc PL/SQL permettant d'augmenter de 5 % le salaire de tous les employés ayant une commission égale à 20 %. Utiliser l'attribut SQL%ROWCOUNT pour afficher le nombre d'employés concernés et valider la modification.

<details><summary>Solution</summary>

One `UPDATE` does all the work. Right after it, the implicit cursor `SQL` tells how many rows it changed. Read `SQL%ROWCOUNT` **before** `COMMIT`, while it still describes the `UPDATE`.

```sql
BEGIN
  UPDATE EMPLOYES
  SET SALAIRE = SALAIRE * 1.05
  WHERE COMMISSION = 20;
  DBMS_OUTPUT.PUT_LINE(
    'Nombre d''employés modifiés : ' || SQL%ROWCOUNT);
  COMMIT;
END;
/
```

**Check the result:**

```text
Nombre d'employés modifiés : 1
```

Only Gharbi has 20 %; her salary goes from 1500 to 1575. The `''` in `d''employés` is how a `'` is written inside a string.

</details>

### Question 4 : « Employé inexistant »
topics: [plsql-basics, plsql-cursors-exceptions]

Écrire un bloc PL/SQL permettant de saisir le numéro d'un employé et d'afficher son nom, son prénom, son salaire et sa commission. Prévoir un traitement d'exception permettant d'afficher le message « Employé inexistant » lorsque le numéro saisi ne correspond à aucun employé.

<details><summary>Solution</summary>

`SELECT ... INTO` must find exactly one row. A number that matches nobody raises `NO_DATA_FOUND`, and the `EXCEPTION` part turns it into the message.

```sql
DECLARE
  v_id         EMPLOYES.ID%TYPE := &id_employe;
  v_nom        EMPLOYES.NOM%TYPE;
  v_prenom     EMPLOYES.PRENOM%TYPE;
  v_salaire    EMPLOYES.SALAIRE%TYPE;
  v_commission EMPLOYES.COMMISSION%TYPE;
BEGIN
  SELECT NOM, PRENOM, SALAIRE, COMMISSION
  INTO v_nom, v_prenom, v_salaire, v_commission
  FROM EMPLOYES
  WHERE ID = v_id;
  DBMS_OUTPUT.PUT_LINE('Nom : ' || v_nom);
  DBMS_OUTPUT.PUT_LINE('Prénom : ' || v_prenom);
  DBMS_OUTPUT.PUT_LINE('Salaire : ' || v_salaire);
  DBMS_OUTPUT.PUT_LINE('Commission : ' || v_commission);
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    DBMS_OUTPUT.PUT_LINE('Employé inexistant');
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE(SQLERRM);
END;
/
```

**Check the result.** With 3:

```text
Nom : Haddad
Prénom : Omar
Salaire : 1400
Commission : 15
```

With 99:

```text
Employé inexistant
```

`TOO_MANY_ROWS` cannot happen here, because `ID` is the primary key.

</details>

### Question 5 : statistiques des commandes
topics: [plsql-basics]

Écrire un bloc PL/SQL permettant de calculer et d'afficher le nombre total de commandes, la somme des montants, le montant moyen, le montant maximal et le montant minimal.

<details><summary>Solution</summary>

The five aggregate functions in one `SELECT`, with five variables after `INTO`, in the same order. A `SELECT` with only aggregates and no `GROUP BY` always returns exactly one row, so no exception is needed.

```sql
DECLARE
  v_nb    NUMBER;
  v_total NUMBER;
  v_moy   NUMBER;
  v_max   NUMBER;
  v_min   NUMBER;
BEGIN
  SELECT COUNT(*), SUM(TOTAL),
         AVG(TOTAL), MAX(TOTAL), MIN(TOTAL)
  INTO v_nb, v_total, v_moy, v_max, v_min
  FROM COMMANDES;

  DBMS_OUTPUT.PUT_LINE('Nombre : ' || v_nb);
  DBMS_OUTPUT.PUT_LINE('Total : ' || v_total);
  DBMS_OUTPUT.PUT_LINE('Moyenne : ' || v_moy);
  DBMS_OUTPUT.PUT_LINE('Maximum : ' || v_max);
  DBMS_OUTPUT.PUT_LINE('Minimum : ' || v_min);
END;
/
```

**Check the result:**

```text
Nombre : 5
Total : 1625000
Moyenne : 325000
Maximum : 650000
Minimum : 45000
```

1 625 000 / 5 = 325 000.

</details>

### Question 6 : les commandes pas encore expédiées
topics: [plsql-cursors-exceptions]

Écrire un bloc PL/SQL utilisant un curseur explicite permettant d'afficher le numéro de commande, le numéro du client, la date de commande et le montant total de toutes les commandes qui n'ont pas encore été expédiées.

<details><summary>Solution</summary>

"Not shipped" is `DATE_EXP IS NULL` (the sheet's hypothesis). Write `IS NULL`, never `= NULL`: `= NULL` is never true, so the cursor would be empty.

```sql
DECLARE
  CURSOR C_COMM IS
    SELECT ID, CLIENT_ID, DATE_COMM, TOTAL
    FROM COMMANDES
    WHERE DATE_EXP IS NULL;
  v_comm C_COMM%ROWTYPE;
BEGIN
  OPEN C_COMM;
  LOOP
    FETCH C_COMM INTO v_comm;
    EXIT WHEN C_COMM%NOTFOUND;
    DBMS_OUTPUT.PUT_LINE(
      v_comm.ID || ' ' ||
      v_comm.CLIENT_ID || ' ' ||
      v_comm.DATE_COMM || ' ' ||
      v_comm.TOTAL
    );
  END LOOP;
  CLOSE C_COMM;
END;
/
```

**Check the result:**

```text
102 203 03-NOV-26 250000
103 201 15-DEC-26 80000
```

The date is shown in Oracle's default format (`DD-MON-RR` here). `TO_CHAR(v_comm.DATE_COMM, 'DD/MM/YYYY')` would print `03/11/2026`.

</details>

### Question 7 : supprimer les vieilles commandes non expédiées
topics: [plsql-cursors-exceptions]

Écrire un bloc PL/SQL permettant de supprimer toutes les commandes non expédiées dont la date de commande remonte à plus de 30 jours. Afficher le nombre de commandes supprimées. Si aucune commande n'est supprimée, déclencher une exception personnalisée permettant d'afficher le message « Aucune commande à supprimer ».

<details><summary>Solution</summary>

**Step 1: the DELETE.** "More than 30 days ago" is `DATE_COMM < SYSDATE - 30`: subtracting a number from a date subtracts days.

**Step 2: read the implicit cursor.** `SQL%NOTFOUND` is true when the `DELETE` removed nothing; then the block raises an exception on purpose with `RAISE`. Otherwise it prints `SQL%ROWCOUNT` and commits.

This is the teacher's correction:

```sql
BEGIN
  DELETE FROM COMMANDES
  WHERE DATE_EXP IS NULL
  AND DATE_COMM < SYSDATE - 30;

  IF SQL%NOTFOUND THEN
    RAISE NO_DATA_FOUND;
  END IF;

  DBMS_OUTPUT.PUT_LINE(
    'Nombre de commandes supprimées : ' || SQL%ROWCOUNT
  );

  COMMIT;

EXCEPTION
  WHEN NO_DATA_FOUND THEN
    DBMS_OUTPUT.PUT_LINE('Aucune commande à supprimer');
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE('Erreur : ' || SQLERRM);
END;
/
```

**Check the result.** Run on 19 Dec 2026, so the limit is 19 Nov 2026. Order 102 (3 Nov, not shipped) goes; 103 (15 Dec) is too recent; the others are shipped.

```text
Nombre de commandes supprimées : 1
```

Run a second time, nothing is left to delete:

```text
Aucune commande à supprimer
```

**About "exception personnalisée".** The correction raises `NO_DATA_FOUND`, an exception Oracle already has. A personalised exception is one you declare yourself. This version does that, and gave the same two outputs:

```sql
DECLARE
  e_aucune_commande EXCEPTION;
BEGIN
  DELETE FROM COMMANDES
  WHERE DATE_EXP IS NULL
  AND DATE_COMM < SYSDATE - 30;
  IF SQL%ROWCOUNT = 0 THEN
    RAISE e_aucune_commande;
  END IF;
  DBMS_OUTPUT.PUT_LINE('Nombre de commandes supprimées : ' || SQL%ROWCOUNT);
  COMMIT;
EXCEPTION
  WHEN e_aucune_commande THEN
    DBMS_OUTPUT.PUT_LINE('Aucune commande à supprimer');
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE('Erreur : ' || SQLERRM);
END;
/
```

If the exam says "exception personnalisée", this second form matches the words better. Ask your teacher which form is expected.

</details>
