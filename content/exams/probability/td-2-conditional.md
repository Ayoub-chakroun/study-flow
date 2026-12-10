---
id: pr-td2
subject: probability
type: past-exam
kind: td
year: 2025
session: TD series 2
duration_min: 120
lang: fr
source: ISIMM L2 Info, TD Série 2 "Probabilité et probabilité conditionnelle" 2024/2025 (questions from the printed sheet, solutions written for this app)
---

## Terms

urne :: urn
boule blanche / rouge / bleue / jaune :: white / red / blue / yellow ball
tirage avec remise :: draw with replacement
sachant que :: given that
événements indépendants :: independent events
partition :: partition
première obtention :: first occurrence
lancer :: throw
pile :: heads
vainqueur :: winner
bon risque :: low-risk customer

### Exercice 1 : Urne de Pólya
topics: [conditional-probability]

Une urne contient 5 boules blanches et 7 rouges. On effectue 3 tirages d'une boule : à chaque tirage on prend une boule et on la remet dans l'urne en y ajoutant une boule de même couleur. Calculer la probabilité que l'échantillon contienne : (1) aucune blanche ; (2) exactement une blanche ; (3) trois blanches ; (4) exactement deux blanches.

<details><summary>Solution</summary>

After each draw the urn grows by one ball of the drawn colour. The denominators are 12, 13 and 14. We multiply the conditional probabilities along each path.

1. **No white:** red, red, red: 7/12 * 8/13 * 9/14 = 504/2184 = **3/13** (about 0.231).
2. **Exactly one white:** there are 3 orders (WRR, RWR, RRW). Each path has the same product, for example W R R is 5/12 * 7/13 * 8/14 = 280/2184. So the total is 3 * 280/2184 = 840/2184 = **5/13** (about 0.385).
3. **Three whites:** 5/12 * 6/13 * 7/14 = 210/2184 = **5/52** (about 0.096).
4. **Exactly two whites:** 3 orders, each with product 5*6*7 = 210 over 2184, so 630/2184 = **15/52** (about 0.288).

Check: 504 + 840 + 630 + 210 = 2184, so the four probabilities add up to 1.

</details>

### Exercice 2 : Cinéma et théâtre
topics: [probability-spaces, conditional-probability]

Pendant 1 mois, 40 % des individus vont au cinéma, 25 % au théâtre et 12,5 % au cinéma et au théâtre. Calculer la probabilité qu'un individu : (1) aille au cinéma ou au théâtre ; (2) n'aille pas au cinéma ; (3) n'aille ni au cinéma ni au théâtre ; (4) aille au cinéma mais pas au théâtre ; (5) aille au théâtre sachant qu'il est allé au cinéma ; (6) n'aille pas au cinéma sachant qu'il n'est pas allé au théâtre.

<details><summary>Solution</summary>

Let C be cinema and T theatre: P(C) = 0.4, P(T) = 0.25, P(C and T) = 0.125.

1. P(C or T) = 0.4 + 0.25 - 0.125 = **0.525**.
2. P(not C) = 1 - 0.4 = **0.6**.
3. P(neither) = 1 - 0.525 = **0.475**.
4. P(C and not T) = P(C) - P(C and T) = 0.4 - 0.125 = **0.275**.
5. P(T given C) = P(C and T) / P(C) = 0.125 / 0.4 = **0.3125**.
6. P(not C given not T) = P(neither) / P(not T) = 0.475 / 0.75 = **0.6333** (19/30).

</details>

### Exercice 3 : Assurance
topics: [conditional-probability]

Une compagnie répartit ses clients en trois classes : R1 (bons risques, 20 %), R2 (risques moyens, 50 %) et R3 (mauvais risques, 30 %). Les probabilités d'avoir un accident dans l'année sont 0,05, 0,15 et 0,30. (1) Quelle est la probabilité qu'une personne choisie au hasard ait un accident ? (2) Si M. Mounir n'a pas eu d'accident cette année, quelle est la probabilité qu'il soit un bon risque ?

<details><summary>Solution</summary>

**1.** By the law of total probability: P(A) = 0.2 * 0.05 + 0.5 * 0.15 + 0.3 * 0.30 = 0.01 + 0.075 + 0.09 = **0.175**.

**2.** By Bayes: P(R1 given no accident) = P(no accident given R1) * P(R1) / P(no accident) = 0.95 * 0.2 / 0.825 = 0.19 / 0.825 = **0.2303**.

</details>

### Exercice 4 : Urnes et boule jaune
topics: [conditional-probability]

On dispose de n urnes contenant chacune 3 boules. Parmi ces 3n boules, une est jaune et toutes les autres sont bleues. On ignore dans quelle urne se trouve la boule jaune : P(la boule jaune est dans l'urne i) = 1/n.

1. On tire simultanément sans remise deux boules de l'urne 1. B1 : « les deux boules sont bleues », J1 : « la boule jaune est dans l'urne 1 ». Calculer P(B1 | J1), P(B1 | non J1), puis P(B1).
2. Quelle est la probabilité que la boule jaune soit dans l'urne 1 si le tirage a donné deux bleues ?
3. On reprend avec n personnes, chacune devant une urne. (a) Que vaut P(non Bi | Jk), cas i = k et i différent de k ? En déduire P(Bi). (b) Déterminer P(Bi et Bj | Jk) selon k = i, k = j, k hors de {i, j}. En déduire P(Bi et Bj). (c) Bi et Bj sont-ils indépendants ?

<details><summary>Solution</summary>

**1.** If the yellow ball is in urn 1, it has 2 blue and 1 yellow. Drawing 2 balls blue means leaving the yellow one: 1 pair among C(3, 2) = 3, so P(B1 | J1) = **1/3**. If the yellow ball is elsewhere, urn 1 has 3 blue balls, so P(B1 | not J1) = **1**. With P(J1) = 1/n:

P(B1) = (1/n)(1/3) + (1 - 1/n)(1) = **1 - 2/(3n)**.

**2.** By Bayes: P(J1 | B1) = P(B1 | J1) P(J1) / P(B1) = (1/(3n)) / (1 - 2/(3n)) = **1 / (3n - 2)**. For n = 1 we get 1, which makes sense because the yellow ball must be in the only urn.

**3 (a).** If k = i, P(not Bi | Jk) = 2/3. If k is different from i, urn i has only blue balls, so P(not Bi | Jk) = 0. Total probability gives P(not Bi) = (1/n)(2/3) = 2/(3n), so **P(Bi) = 1 - 2/(3n)**.

**3 (b).** The draws in different urns are independent given the position of the yellow ball. If k = i, only urn i is a problem: P(Bi and Bj | Jk) = 1/3 * 1 = **1/3**. If k = j, it is also **1/3**. If k is not in {i, j}, both urns have only blue balls: **1**. Then:

P(Bi and Bj) = (2/n)(1/3) + (1 - 2/n)(1) = **1 - 4/(3n)**.

**3 (c).** P(Bi) P(Bj) = (1 - 2/(3n))^2 = 1 - 4/(3n) + 4/(9n^2). It differs from P(Bi and Bj) by 4/(9n^2), which is not zero. So **Bi and Bj are not independent**. Knowing that one draw was blue makes it less likely that the yellow ball is in that urn, so it makes the other draw slightly more likely to be yellow.

</details>

### Exercice 5 : Indépendance
topics: [conditional-probability]

Montrer que si A, B, C sont indépendants, alors A union B et C sont indépendants. Généraliser.

<details><summary>Solution</summary>

We must show P((A union B) and C) = P(A union B) * P(C).

P((A union B) and C) = P(A and C) + P(B and C) - P(A and B and C). By independence of the three events this equals P(A)P(C) + P(B)P(C) - P(A)P(B)P(C) = P(C) * [P(A) + P(B) - P(A)P(B)].

And P(A)P(B) = P(A and B), so the bracket is P(A) + P(B) - P(A and B) = P(A union B). So the product formula holds.

**Generalisation:** if events A1, ..., An are independent, any event built from some of them with unions, intersections and complements is independent of any event built from the others (the "grouping" lemma).

</details>

### Exercice 6 : Un 9 avant un 7
topics: [conditional-probability, probability-spaces]

On lance une paire de dés et on note la somme. On calcule de deux façons la probabilité de E : la première obtention d'un 9 a lieu avant la première obtention d'un 7.

1. Probabilité de n'obtenir ni 7 ni 9 au cours d'un lancer.
2. Première méthode : Fi = {un 9 au i-ème lancer}, Hi = {ni 7 ni 9 au i-ème lancer}, En = {ni 7 ni 9 aux n-1 premiers lancers et 9 au n-ième} (E1 = F1). (a) Exprimer E avec les En, et En avec les Fi et Hi. (b) Calculer P(En). (c) Calculer P(E).
3. Deuxième méthode : G1 = {un 7 au premier lancer}. (a) Exprimer P(E) par conditionnement sur la partition {F1, G1, H1}. (b) Donner P(E | F1), P(E | G1), expliquer pourquoi P(E | H1) = P(E), en déduire P(E).

<details><summary>Solution</summary>

**1.** A sum of 7 has 6 outcomes among 36, and a sum of 9 has 4. So P(7) = 1/6, P(9) = 1/9 and P(neither) = 1 - 6/36 - 4/36 = 26/36 = **13/18**.

**2 (a).** E is the disjoint union of the En for n >= 1. And En = H1 and H2 and ... and H(n-1) and Fn.

**2 (b).** The throws are independent: P(En) = (13/18)^(n-1) * (1/9).

**2 (c).** P(E) is a geometric series: (1/9) * 1 / (1 - 13/18) = (1/9) / (5/18) = 18/45 = **2/5**.

**3 (a).** P(E) = P(E | F1) P(F1) + P(E | G1) P(G1) + P(E | H1) P(H1).

**3 (b).** If the first throw is a 9, E has happened: P(E | F1) = 1. If it is a 7, E cannot happen: P(E | G1) = 0. If it is neither, the game starts again identically (the throws have no memory): P(E | H1) = P(E). So P(E) = 1 * 1/9 + 0 + P(E) * 13/18, so P(E) * 5/18 = 1/9 and P(E) = **2/5**.

Quick check: it is the share of 9s among the throws that give a 7 or a 9: (4/36) / (4/36 + 6/36) = 4/10 = 2/5.

</details>

### Exercice 7 : Qui obtient pile en premier ?
topics: [discrete-random-variables, conditional-probability]

Trois personnes A, B, C lancent à tour de rôle (ABCABC...) la même pièce. La probabilité de pile est p (0 < p < 1). Le gagnant est le premier qui obtient pile. An (resp. Bn, Cn) : A (resp. B, C) gagne au n-ième lancer.

1. Calculer P(A1), P(B2), P(C3). A1 et B2 sont-ils indépendants ?
2. En discutant suivant n, calculer P(An), P(Bn), P(Cn).
3. Calculer la probabilité de gagner de chaque joueur.
4. Quelle est la probabilité qu'il y ait un vainqueur ?

<details><summary>Solution</summary>

Let q = 1 - p.

**1.** A1 means pile at throw 1: P(A1) = p. B2 means tails then heads: P(B2) = qp. C3 means two tails then heads: P(C3) = q^2 p. A1 and B2 cannot both happen (the game stops at throw 1), so P(A1 and B2) = 0, while P(A1) P(B2) = p * qp is not 0. So they are **not independent**: they are incompatible.

**2.** Throw n belongs to A if n = 1, 4, 7, ... (n = 1 mod 3), to B if n = 2 mod 3 and to C if n = 0 mod 3. To win at throw n, the first n-1 throws are tails and throw n is heads: probability q^(n-1) p, but only for the player whose turn it is. So P(An) = q^(n-1) p if n = 1 mod 3 and 0 otherwise. The same holds for Bn with n = 2 mod 3 and Cn with n = 0 mod 3.

**3.** A wins at throws 1, 4, 7, ...: P(A wins) = p (1 + q^3 + q^6 + ...) = **p / (1 - q^3)**. In the same way P(B wins) = **qp / (1 - q^3)** and P(C wins) = **q^2 p / (1 - q^3)**.

**4.** The sum is p (1 + q + q^2) / (1 - q^3). Since 1 - q^3 = (1 - q)(1 + q + q^2) = p (1 + q + q^2), the sum equals **1**. So the game ends with a winner with probability 1 (almost surely).

</details>
