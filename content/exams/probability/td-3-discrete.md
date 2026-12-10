---
id: pr-td3
subject: probability
type: past-exam
kind: td
year: 2025
session: TD series 3
duration_min: 120
lang: fr
source: ISIMM L2 Info, TD Série 3 "Variables aléatoires discrètes" 2024/2025 (questions from the printed sheet, solutions written for this app)
---

## Terms

dé truqué :: loaded (biased) die
loi de X :: distribution of X
épreuves répétées indépendantes :: independent repeated trials
réussite / échec :: success / failure
amende :: fine
fraudeur :: fare dodger
loi binomiale négative :: negative binomial law
loi de Poisson :: Poisson law
rhume :: cold
approximation :: approximation

### Exercice 1 : Dé truqué
topics: [discrete-random-variables]

Un dé cubique truqué a ses faces numérotées de 1 à 6 et X est le numéro obtenu. La probabilité d'obtenir une face est proportionnelle au numéro inscrit. (1) Déterminer la loi de X. (2) Déterminer la loi de Y = 1/X.

<details><summary>Solution</summary>

**1.** P(X = k) = c * k. The total must be 1: c * (1 + 2 + ... + 6) = 21c = 1, so c = 1/21 and **P(X = k) = k/21** for k = 1, ..., 6.

**2.** The map k to 1/k is one-to-one, so Y takes the values 1, 1/2, 1/3, 1/4, 1/5, 1/6 with **P(Y = 1/k) = k/21**.

</details>

### Exercice 2 : Deuxième réussite
topics: [discrete-random-variables]

Épreuves indépendantes, réussite Ri avec probabilité p, échec avec q = 1 - p. X est le numéro de l'épreuve où l'on observe la deuxième réussite. (1) Écrire {X = 2}, {X = 3}, {X = 4} avec les Ri et calculer leurs probabilités. (2) Calculer P(X = k). (3) Écrire l'événement « on n'observe jamais de deuxième succès » et montrer que sa probabilité est nulle.

<details><summary>Solution</summary>

**1.** {X = 2} = R1 and R2, so P = p^2.
{X = 3} = (R1, not R2, R3) or (not R1, R2, R3), so P = 2 p^2 q.
{X = 4} = exactly one success among the first 3 trials, then a success at trial 4: 3 p^2 q^2.

**2.** For k >= 2, the first k-1 trials contain exactly one success (k-1 places for it) and trial k is a success: **P(X = k) = (k - 1) p^2 q^(k-2)**.

**3.** "No second success ever" means at most one success among all trials. For each n, this event is contained in "at most one success among the first n trials", of probability q^n + n p q^(n-1). Both q^n and n q^(n-1) go to 0 when n goes to infinity (because 0 < q < 1), so the probability is **0**.

</details>

### Exercice 3 : Le fraudeur du métro
topics: [discrete-random-variables]

Un ticket coûte 1 D. Les amendes sont de 20 D (1re infraction), 40 D (2e) et 400 D (3e). La probabilité d'être contrôlé lors d'un trajet est p. Un fraudeur prend le métro sans payer jusqu'à la deuxième amende, puis arrête. T est le nombre de trajets jusqu'à la deuxième amende, q = 1 - p.

1. Montrer que P(T = k) = (k - 1) p^2 q^(k-2), k >= 2.
2. Pour n >= 1, calculer P(T > n) (indication : f(x) = somme de x^(k-1) pour k de n+1 à l'infini, puis dériver).
3. Calculer numériquement P(T > 60) pour p = 1/10 et p = 1/20.
4. Quel conseil donneriez-vous au fraudeur ?

<details><summary>Solution</summary>

**1.** T = k means exactly one control among the first k-1 trips (k-1 possible places) and a control at trip k: P(T = k) = (k-1) p q^(k-2) * p = (k-1) p^2 q^(k-2).

**2.** The series f(x) = x^n + x^(n+1) + ... = x^n / (1 - x). Its termwise derivative is f'(x) = sum of (k-1) x^(k-2) for k >= n+1, and

f'(x) = [n x^(n-1) (1 - x) + x^n] / (1 - x)^2.

So P(T > n) = p^2 * f'(q) = p^2 * [n q^(n-1) p + q^n] / p^2 = **n p q^(n-1) + q^n**.

This is natural: T > n means that at most one control happened in the first n trips.

**3.** The number n is hard to read on the scan. We use n = 60, which is about a month with two trips a day. P(T > 60) = 60 p q^59 + q^60.

- p = 1/10: **0.0138** (about 1.4 %).
- p = 1/20: **0.1916** (about 19 %).

This tells us the chance that the fraudster is still not caught twice after a month.

**4.** The number of trips until the second fine has the mean 2/p. The fraudster saves one ticket (1 D) per trip but pays 20 + 40 = 60 D of fines. Expected gain = 2/p - 60. For p = 1/10 this is 20 - 60 = -40 D, for p = 1/20 it is 40 - 60 = -20 D. In both cases it is a **loss**, so the advice is to **buy the ticket** (cheating pays only if p is below 1/30).

</details>

### Exercice 4 : Loi binomiale négative
topics: [discrete-random-variables]

1. Pour n fixé dans N*, donner le développement en série entière de f(q) = (1 - q)^(-n), q dans [0, 1[. On note p = 1 - q.
2. En déduire que P(X = k) = C(n+k-1, k) p^n q^k est une loi de probabilité sur N (loi binomiale négative).
3. Une urne contient n1 boules vertes et n2 rouges, p = n1/(n1 + n2). On tire avec remise jusqu'à la n-ième boule verte. Y est le nombre de boules rouges tirées. Quelle est la loi de Y ?

<details><summary>Solution</summary>

**1.** The generalised binomial series gives (1 - q)^(-n) = sum over k >= 0 of C(n+k-1, k) q^k.

**2.** All terms are non-negative. The sum is p^n * sum of C(n+k-1, k) q^k = p^n * (1 - q)^(-n) = p^n * p^(-n) = **1**. So it is a probability law.

**3.** Y = k means that among the first n+k-1 draws there were n-1 greens and k reds (in any order), and the next draw is green. So P(Y = k) = C(n+k-1, k) p^n (1-p)^k: **Y follows the negative binomial law with parameters n and p**.

</details>

### Exercice 5 : Rhumes et médicament
topics: [discrete-random-variables, conditional-probability]

Le nombre de rhumes par an est une variable de Poisson de paramètre 5. Un nouveau médicament réduit le paramètre à 3 pour 75 % de la population, et reste sans effet pour le reste. Un individu essaie le médicament pendant un an et attrape 2 rhumes. Quelle est la probabilité que le médicament lui ait été bénéfique ?

<details><summary>Solution</summary>

Let B be "the drug works for this person". P(B) = 0.75. Given B the number of colds is Poisson(3), otherwise Poisson(5). For 2 colds:

- P(2 | B) = e^-3 * 3^2 / 2 = 4.5 e^-3 = 0.2240.
- P(2 | not B) = e^-5 * 5^2 / 2 = 12.5 e^-5 = 0.0842.

Bayes: P(B | 2 colds) = 0.75 * 0.2240 / (0.75 * 0.2240 + 0.25 * 0.0842) = 0.1680 / (0.1680 + 0.0211) = **0.889** (about 89 %).

</details>

### Exercice 6 : Raisins dans les brioches
topics: [discrete-random-variables]

Un boulanger mélange 1000 raisins dans la pâte pour faire 100 brioches de même masse. (1) Quelle est la loi exacte du nombre X de raisins dans une brioche ? Précisez les hypothèses. (2) Avec une approximation classique, évaluer la probabilité que la brioche contienne 10 raisins à deux unités près (8 <= X <= 12).

<details><summary>Solution</summary>

**1.** Assumption: each raisin ends up in any brioche with the same probability 1/100, independently of the others (a well-mixed dough). Then X counts the successes among 1000 independent trials: **X follows Binomial(1000, 1/100)**.

**2.** The number of trials is large and the probability small, so we use the **Poisson approximation** with parameter lambda = n p = 10:

P(8 <= X <= 12) = sum of e^-10 10^k / k! for k = 8 to 12 = **0.571**.

The exact binomial value is 0.574, so the approximation is very good. The normal approximation (mean 10, variance 9.9) with continuity correction gives 0.573.

</details>
