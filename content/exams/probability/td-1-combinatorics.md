---
id: pr-td1
subject: probability
type: past-exam
kind: td
year: 2025
session: TD series 1
duration_min: 90
lang: fr
source: ISIMM L2 Info, TD Série 1 "Analyse combinatoire" 2024/2025 (questions from the printed sheet, solutions written for this app)
---

## Terms

analyse combinatoire :: combinatorics (counting)
ensemble :: set
complémentaire :: complement
dé cubique :: six-sided die
jury :: jury (a committee)
tiercé dans l'ordre :: trio of winners in order
main de poker :: poker hand
au moins / exactement :: at least / exactly
tirage :: draw
grille :: grid (ticket)
numéro complémentaire :: bonus number
rang de gain :: prize rank

### Exercice 1 : Opérations sur les ensembles
topics: [probability-spaces]

Soient E un ensemble et A, B, C des parties de E. Montrer : (1) complémentaire de A∩B = complémentaire de A ∪ complémentaire de B ; (2) complémentaire de A∪B = complémentaire de A ∩ complémentaire de B ; (3) A ∪ (B∩C) = (A∪B) ∩ (A∪C) ; (4) A ∩ (B∪C) = (A∩B) ∪ (A∩C).

<details><summary>Solution</summary>

To show that two sets are equal we show that an element is in the first set **if and only if** it is in the second. Write `Ā` for the complement of A.

1. x is in the complement of A∩B, so x is not in A∩B, so x is not in A **or** x is not in B. That means x is in Ā or in B̄, which means x is in Ā ∪ B̄.
2. x is in the complement of A∪B, so x is in neither A nor B. That means x is in Ā **and** in B̄, so x is in Ā ∩ B̄.
3. If x is in A ∪ (B∩C): either x is in A, and then x is in A∪B and in A∪C. Or x is in B and C, and then again x is in A∪B and in A∪C. So x is in (A∪B) ∩ (A∪C). Conversely, if x is in both A∪B and A∪C and not in A, then x is in B and in C, so x is in B∩C.
4. Same reasoning: x is in A and (in B or in C) if and only if x is in (A and B) or in (A and C).

Rules 1 and 2 are the **De Morgan laws**, 3 and 4 are the **distributivity laws**.

</details>

### Exercice 2 : Dés
topics: [counting-arrangements]

On lance simultanément 5 dés cubiques. Quel est le nombre de résultats possibles ?

<details><summary>Solution</summary>

Each die has 6 faces, and the dice are distinguishable (we know which die gave which result), so we count 5-lists with repetition: 6^5 = **7 776** possible results.

</details>

### Exercice 3 : Jury
topics: [combinations]

Un jury est composé de 10 membres tirés au sort parmi un groupe de 8 hommes et 9 femmes. (1) Combien de jurys différents peut-on former ? (2) Combien de jurys comportent 5 hommes et 5 femmes ? (3) Monsieur X refuse de s'associer avec Madame Y. Combien de jurys peut-on former dans ces conditions ?

<details><summary>Solution</summary>

1. The order does not matter, so we choose 10 of 17 people: C(17, 10) = **19 448**.
2. 5 men among 8 and 5 women among 9: C(8, 5) * C(9, 5) = 56 * 126 = **7 056**.
3. We remove the juries that contain both X and Y. If both are in the jury, we choose the 8 other members among the 15 remaining people: C(15, 8) = 6 435. So the answer is 19 448 - 6 435 = **13 013**.

Another way: juries without X (C(16, 10) = 8 008) plus juries with X but without Y (C(15, 9) = 5 005) give the same 13 013.

</details>

### Exercice 4 : Camp de vacances
topics: [probability-spaces]

Dans un camp de vacances hébergeant 80 personnes, 55 pratiquent la natation, 33 le tennis et 16 ne pratiquent aucun de ces deux sports. Combien de personnes pratiquent à la fois le tennis et la natation ?

<details><summary>Solution</summary>

People doing at least one sport: 80 - 16 = 64. By the inclusion-exclusion rule, |N ∪ T| = |N| + |T| - |N ∩ T|, so 64 = 55 + 33 - |N ∩ T|, which gives |N ∩ T| = 88 - 64 = **24** persons.

</details>

### Exercice 5 : Dénombrements classiques
topics: [counting-arrangements, combinations]

(1) Promosport : on coche l'une des trois cases 1, X, 2 pour chacun des 13 matchs. Combien de colonnes distinctes ? (2) Combien y a-t-il de numéros de téléphone commençant par 7353... ? (3) De combien de façons peut-on répartir 7 personnes sur 7 chaises ? (4) Une course de chevaux comporte 20 partants. Combien de tiercés dans l'ordre ? (5) Au loto, on tire 6 boules parmi 49. Combien de tirages possibles ?

<details><summary>Solution</summary>

1. Three choices for each of the 13 matches: 3^13 = **1 594 323** columns.
2. We assume an 8-digit number, so 4 digits are free and each has 10 values: 10^4 = **10 000**. (If the number has another length, use 10 to the power of the number of free digits.)
3. A permutation of 7 persons: 7! = **5 040**.
4. Order matters and no horse repeats: A(20, 3) = 20 * 19 * 18 = **6 840**.
5. Order does not matter: C(49, 6) = **13 983 816**.

</details>

### Exercice 6 : Poker
topics: [combinations]

Au poker (jeu de 32 cartes), on choisit une main de 5 cartes au hasard. Déterminer : (1) le nombre de mains total ; (2) le nombre de mains qui contiennent exactement 3 as ; (3) le nombre de mains qui contiennent au moins 3 as.

<details><summary>Solution</summary>

1. C(32, 5) = **201 376** hands.
2. Choose 3 aces among 4 and the 2 other cards among the 28 non-aces: C(4, 3) * C(28, 2) = 4 * 378 = **1 512**.
3. "At least 3 aces" means 3 aces or 4 aces. With 4 aces we choose the fifth card among the 28 others: C(4, 4) * 28 = 28. Total = 1 512 + 28 = **1 540**.

</details>

### Exercice 7 : Le loto
topics: [combinations, probability-spaces]

Pour jouer au loto, il faut cocher 6 numéros sur une grille en comptant 42. Pour gagner, il faut avoir au moins 3 numéros en commun avec le tirage officiel, qui compte 7 numéros : 6 de la combinaison principale et un numéro complémentaire. Rang 1 : 6 numéros corrects. Rang 2 : 5 numéros corrects plus le complémentaire. Rangs 3, 4, 5 : 5, 4 ou 3 numéros corrects. (1) Nombre de grilles possibles de 6 numéros. (2) Pour chaque rang, le nombre de combinaisons gagnantes. (3) La probabilité de gain de chaque rang.

<details><summary>Solution</summary>

**1.** C(42, 6) = **5 245 786** grids.

**2.** The 42 numbers split into 6 main numbers, 1 bonus number and 35 other numbers. A winning grid is described by how many of its 6 numbers come from each group.

| Rank | Rule | Count |
| --- | --- | --- |
| 1 | 6 main | C(6,6) = 1 |
| 2 | 5 main + the bonus | C(6,5) * 1 = 6 |
| 3 | 5 main + 1 of the 35 others | C(6,5) * 35 = 210 |
| 4 | 4 main + 2 among the 36 non-main numbers | C(6,4) * C(36,2) = 15 * 630 = 9 450 |
| 5 | 3 main + 3 among the 36 non-main numbers | C(6,3) * C(36,3) = 20 * 7 140 = 142 800 |

**3.** Divide each count by 5 245 786:

| Rank | Probability |
| --- | --- |
| 1 | 1 / 5 245 786, about 1.9 * 10^-7 |
| 2 | 6 / 5 245 786, about 1.1 * 10^-6 |
| 3 | 210 / 5 245 786, about 4.0 * 10^-5 |
| 4 | 9 450 / 5 245 786, about 0.0018 |
| 5 | 142 800 / 5 245 786, about 0.0272 |

Rank 4 and 5 use the 36 numbers that are not in the main draw (35 others plus the bonus), because the bonus only counts at rank 2.

</details>
