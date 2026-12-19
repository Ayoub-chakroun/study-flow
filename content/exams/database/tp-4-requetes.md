---
id: db-tp-4-requetes
subject: database
type: past-exam
kind: td
year: 2026
session: TP 4 requêtes SQL
duration_min: 90
lang: fr
source: ISIMM L2 Info, TP N° 4 "Langage de requêtes SQL" 2026/2027 (statement tp4.pdf, data script tp4.txt) and its correction correctiontp4.pdf posted on 8 Dec 2026. Solutions are the posted correction. The data script was loaded and every query was run on Oracle Database XE 21c; the results below are copied from those runs.
---

## Terms

marque :: brand (Airbus, Boeing...)
capacité :: number of seats
ville de destination (villearrive) :: arrival city
au moins deux :: two or more (>= 2)
plus de deux :: more than two (> 2)
tous leurs vols :: every one of their flights
n'ayant jamais :: that never

### Les tables et les données
topics: [joins-subqueries, select-queries]

- PILOTE (idpilote, nom, ville)
- AVION (idavion, type, capacite, marque)
- VOL (idvol, #idavion, #idpilote, villedepart, villearrive, heuredepart, heurearrive)

| idpilote | nom | ville |
| --- | --- | --- |
| 1 | Ben Ali | Tunis |
| 2 | Trabelsi | Tunis |
| 3 | Gharbi | Sfax |
| 4 | Dupont | Paris |
| 5 | Rossi | Rome |
| 6 | Khelifi | Sfax |
| 7 | Martin | Paris |
| 8 | Haddad | Sousse |

| idavion | type | capacite | marque |
| --- | --- | --- | --- |
| 1 | A320 | 180 | Airbus |
| 2 | A330 | 290 | Airbus |
| 3 | A350 | 320 | Airbus |
| 4 | B737 | 160 | Boeing |
| 5 | B777 | 360 | Boeing |
| 6 | B787 | 250 | Boeing |
| 7 | ATR72 | 70 | ATR |
| 8 | E190 | 100 | Embraer |
| 9 | ATR42 | 48 | ATR |

| idvol | idavion | idpilote | départ | arrivée |
| --- | --- | --- | --- | --- |
| 1 | 2 | 1 | Tunis | Paris |
| 2 | 2 | 2 | Tunis | Rome |
| 3 | 2 | 2 | Tunis | Paris |
| 4 | 4 | 1 | Paris | Tunis |
| 5 | 5 | 1 | Rome | Tunis |
| 6 | 6 | 1 | Paris | Rome |
| 7 | 1 | 3 | Paris | Rome |
| 8 | 3 | 3 | Rome | Paris |
| 9 | 2 | 3 | Lyon | Tunis |
| 10 | 7 | 4 | Paris | Lyon |
| 11 | 8 | 5 | Rome | Milan |
| 12 | 4 | 5 | Rome | Paris |
| 13 | 9 | 6 | Sfax | Tunis |
| 14 | 6 | 4 | Lyon | Tunis |
| 15 | 1 | 1 | Rome | Lyon |

The flights run from 1 to 15 Nov 2026; the times are left out here because no question uses them.

### Questions 1 à 3 : regrouper une seule table
topics: [select-queries]

1. Afficher pour chaque marque le nombre d'avions et leur capacité moyenne, en considérant uniquement les marques possédant au moins deux avions.
2. Afficher les marques dont la capacité moyenne est supérieure à la capacité moyenne de l'ensemble des avions.
3. Afficher les villes dans lesquelles résident au moins deux pilotes.

<details><summary>Solution</summary>

**Pattern.** "Pour chaque X" means `GROUP BY X`. A condition on a count or an average is written in `HAVING`, after the grouping, never in `WHERE`.

**1.** Group the planes by brand, keep the groups of 2 or more.

```sql
SELECT marque,
       COUNT(*) AS nb_avions,
       AVG(capacite) AS capacite_moyenne
FROM AVION
GROUP BY marque
HAVING COUNT(*) >= 2;
```

```text
MARQUE      NB_AVIONS CAPACITE_MOYENNE
---------- ---------- ----------------
Airbus              3       263.333333
Boeing              3       256.666667
ATR                 2               59
```

Embraer has one plane, so it is left out.

**2.** The average of all planes is one number, given by a subquery inside `HAVING`.

```sql
SELECT marque,
       AVG(capacite) AS capacite_moyenne
FROM AVION
GROUP BY marque
HAVING AVG(capacite) > (
    SELECT AVG(capacite)
    FROM AVION
);
```

```text
MARQUE     CAPACITE_MOYENNE
---------- ----------------
Airbus           263.333333
Boeing           256.666667
```

The subquery alone gives 197.555556 (1778 seats / 9 planes). ATR (59) and Embraer (100) are below.

**3.** Same pattern on PILOTE.

```sql
SELECT ville,
       COUNT(*) AS nb_pilotes
FROM PILOTE
GROUP BY ville
HAVING COUNT(*) >= 2;
```

```text
VILLE    NB_PILOTES
-------- ----------
Tunis             2
Sfax              2
Paris             2
```

Rome and Sousse have one pilot each.

</details>

### Questions 4 à 6 : compter les vols de chaque pilote
topics: [joins-subqueries]

4. Afficher les pilotes ayant effectué plus de deux vols.
5. Afficher les noms des pilotes ayant effectué des vols vers au moins deux villes de destination différentes.
6. Afficher les pilotes ayant effectué plus de vols que la moyenne du nombre de vols effectués par pilote.

<details><summary>Solution</summary>

**Pattern.** Join PILOTE and VOL so each flight row carries the pilot's name, then group by pilot. Every non-aggregated column of the `SELECT` (here `P.idpilote` and `P.nom`) must be in the `GROUP BY`.

**4.** "Plus de deux" is `> 2`.

```sql
SELECT P.idpilote,
       P.nom,
       COUNT(V.idvol) AS nb_vols
FROM PILOTE P
INNER JOIN VOL V ON P.idpilote = V.idpilote
GROUP BY P.idpilote, P.nom
HAVING COUNT(V.idvol) > 2;
```

```text
  IDPILOTE NOM           NB_VOLS
---------- ---------- ----------
         1 Ben Ali             5
         3 Gharbi              3
```

**5.** Count the *different* destinations: `COUNT(DISTINCT V.villearrive)`. A plain `COUNT` counts flights: Ben Ali has 5 flights but 4 destinations, because two of his flights land in Tunis.

```sql
SELECT P.idpilote,
       P.nom,
       COUNT(DISTINCT V.villearrive) AS nb_destinations
FROM PILOTE P
INNER JOIN VOL V ON P.idpilote = V.idpilote
GROUP BY P.idpilote, P.nom
HAVING COUNT(DISTINCT V.villearrive) >= 2;
```

```text
  IDPILOTE NOM        NB_DESTINATIONS
---------- ---------- ---------------
         1 Ben Ali                  4
         2 Trabelsi                 2
         3 Gharbi                   3
         4 Dupont                   2
         5 Rossi                    2
```

Khelifi (one flight) and the two pilots with no flight are not there.

**6.** The average number of flights per pilot needs two levels: `COUNT` per pilot, then `AVG` of those counts. Oracle allows one aggregate inside another, `AVG(COUNT(...))`, with a `GROUP BY` in the subquery. The posted correction:

```sql
SELECT P.idpilote,
       P.nom,
       COUNT(V.idvol) AS nb_vols
FROM PILOTE P
INNER JOIN VOL V ON P.idpilote = V.idpilote
GROUP BY P.idpilote, P.nom
HAVING COUNT(V.idvol) > (
    SELECT AVG(count(V.idvol))
        FROM VOL
        GROUP BY idpilote
);
```

```text
  IDPILOTE NOM           NB_VOLS
---------- ---------- ----------
         1 Ben Ali             5
         3 Gharbi              3
```

The flights per pilot are 5, 2, 3, 2, 2, 1, so the subquery gives 15 / 6 = 2.5. Only 5 and 3 are above.

In the subquery, `V.idvol` uses the alias `V` of the outer query, because the inner `FROM VOL` has no alias. It ran and gave the same result as the clearer `SELECT AVG(COUNT(idvol)) FROM VOL GROUP BY idpilote`. Prefer that clearer form in the exam. The average counts only pilots who flew; pilots 7 and 8 would make it 15 / 8 if they were counted.

</details>

### Questions 7 à 9 : au moins un, tous, jamais
topics: [joins-subqueries]

7. Afficher les avions ayant effectué au moins un vol à destination de Paris et au moins un vol à destination de Rome.
8. Afficher les pilotes ayant effectué tous leurs vols avec des avions de marque Airbus.
9. Afficher les avions n'ayant jamais été utilisés pour effectuer un vol à destination de Paris.

<details><summary>Solution</summary>

**7. Two separate lists.** One flight cannot arrive both in Paris and in Rome, so `WHERE villearrive = 'Paris' AND villearrive = 'Rome'` returns nothing. Ask twice with `IN`:

```sql
SELECT A.idavion,
       A.type,
       A.marque
FROM AVION A
WHERE A.idavion IN (
    SELECT V.idavion
    FROM VOL V
    WHERE V.villearrive = 'Paris'
)
AND A.idavion IN (
    SELECT V.idavion
    FROM VOL V
    WHERE V.villearrive = 'Rome'
);
```

```text
   IDAVION TYPE   MARQUE
---------- ------ ----------
         2 A330   Airbus
```

Plane 2 flew to Paris (flights 1, 3) and to Rome (flight 2).

**8. "All" = "flew, and never anything else".** Keep the pilots who have flights, then remove those who flew at least once on a non-Airbus plane:

```sql
SELECT P.idpilote,
       P.nom
FROM PILOTE P
WHERE P.idpilote IN (
    SELECT V.idpilote
    FROM VOL V
)
AND P.idpilote NOT IN (
    SELECT V.idpilote
    FROM VOL V
    JOIN AVION A
        ON V.idavion = A.idavion
    WHERE A.marque <> 'Airbus'
);
```

```text
  IDPILOTE NOM
---------- ----------
         2 Trabelsi
         3 Gharbi
```

Trabelsi flew plane 2 only; Gharbi flew planes 1, 2 and 3: all Airbus. The first `IN` matters: without it, Martin and Haddad, who never flew, would also pass the `NOT IN` test.

**9. "Never" = `NOT IN` the list of planes that went to Paris** (planes 2, 3 and 4).

```sql
SELECT A.idavion,
       A.type,
       A.marque
FROM AVION A
WHERE A.idavion NOT IN (
    SELECT V.idavion
    FROM VOL V
    WHERE V.villearrive = 'Paris'
);
```

```text
   IDAVION TYPE   MARQUE
---------- ------ ----------
         6 B787   Boeing
         1 A320   Airbus
         7 ATR72  ATR
         8 E190   Embraer
         5 B777   Boeing
         9 ATR42  ATR
```

Six planes, in no particular order: add `ORDER BY A.idavion` if you want them sorted. `NOT IN` is safe here because `idavion` is `NOT NULL` in VOL. If the list could hold a `NULL`, `NOT IN` would return no row at all.

</details>

### Questions 10 à 12 : jointures sur trois tables
topics: [joins-subqueries]

10. Afficher les pilotes ayant effectué au moins un vol avec un avion de marque Boeing.
11. Afficher les avions utilisés dans tous les vols au départ de Tunis.
12. Afficher les pilotes ayant effectué au moins un vol avec un avion dont la capacité est supérieure à la capacité moyenne de tous les avions.

<details><summary>Solution</summary>

**10.** PILOTE → VOL → AVION, two `ON` conditions. A pilot with two Boeing flights would appear twice, so `DISTINCT`.

```sql
SELECT DISTINCT P.idpilote,
       P.nom
FROM PILOTE P
INNER JOIN VOL V
    ON P.idpilote = V.idpilote
INNER JOIN AVION A
    ON V.idavion = A.idavion
WHERE A.marque = 'Boeing';
```

```text
  IDPILOTE NOM
---------- ----------
         1 Ben Ali
         4 Dupont
         5 Rossi
```

Ben Ali flew planes 4, 5 and 6 (all Boeing): without `DISTINCT` he appears 3 times.

**11.** "Used in all the flights leaving Tunis": the plane's number of Tunis flights must equal the total number of Tunis flights.

```sql
SELECT A.idavion, A.type, A.marque
FROM AVION A
JOIN VOL V ON A.idavion = V.idavion
WHERE V.villedepart = 'Tunis'
GROUP BY A.idavion, A.type, A.marque
HAVING COUNT(DISTINCT V.idvol) = (
    SELECT COUNT(*)
    FROM VOL
    WHERE villedepart = 'Tunis'
);
```

```text
   IDAVION TYPE   MARQUE
---------- ------ ----------
         2 A330   Airbus
```

The three flights from Tunis (1, 2, 3) all used plane 2, so it is the only answer. With any second plane on a Tunis flight, the result would be empty.

**12.** The average capacity (197.56) comes from a subquery in `WHERE`. Planes above it: 2 (290), 3 (320), 5 (360), 6 (250).

```sql
SELECT DISTINCT P.idpilote,
       P.nom
FROM PILOTE P
INNER JOIN VOL V ON P.idpilote = V.idpilote
INNER JOIN AVION A ON V.idavion = A.idavion
WHERE A.capacite > (
    SELECT AVG(capacite)
    FROM AVION
);
```

```text
  IDPILOTE NOM
---------- ----------
         1 Ben Ali
         2 Trabelsi
         3 Gharbi
         4 Dupont
```

Rossi flew planes 8 (100) and 4 (160), both below the average, and Khelifi flew plane 9 (48).

</details>
