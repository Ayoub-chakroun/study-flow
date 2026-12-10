---
id: pr-td4
subject: probability
type: past-exam
kind: td
year: 2025
session: TD series 4
duration_min: 150
lang: fr
source: ISIMM L2 Info, TD Série 4 "Couple de variables aléatoires discrètes" 2024/2025 (questions from the printed sheet, solutions written for this app)
---

## Terms

loi conjointe :: joint distribution
lois marginales :: marginal distributions
covariance :: covariance
loi conditionnelle :: conditional distribution
inégalité de Tchebychev :: Chebyshev inequality
abonnement :: subscription
campagne :: campaign
pétition :: petition
signature / refus :: signature / refusal
écran défaillant :: faulty screen

### Exercice 1 : Loi conjointe
topics: [random-vectors, expectation-variance]

La loi conjointe de (X, Y) est donnée par le tableau (les probabilités sont sur 50) :

| X \ Y | 1 | 2 | 3 |
| --- | --- | --- | --- |
| 1 | 3/50 | 1/50 | 6/50 |
| 2 | 5/50 | 3/50 | 3/50 |
| 3 | 2/50 | 4/50 | ? |
| 4 | 5/50 | 5/50 | 7/50 |

1. Compléter le tableau. 2. Lois marginales ; X et Y sont-elles indépendantes ? 3. E(X), V(X), E(Y), V(Y). 4. E(XY) puis cov(X, Y). 5. P(X <= 2, Y >= 3), P(X = Y), P(X > Y). 6. Loi de W = X - Y, E(W) et V(W).

<details><summary>Solution</summary>

**1.** The total must be 50/50. The known cells add to 44/50, so the missing cell is **6/50**.

**2.** Marginals (sum the rows and columns):

| x | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| P(X = x) | 10/50 | 11/50 | 12/50 | 17/50 |

| y | 1 | 2 | 3 |
| --- | --- | --- | --- |
| P(Y = y) | 15/50 | 13/50 | 22/50 |

Independence needs P(X = x, Y = y) = P(X = x) P(Y = y) for **every** cell. The cell (1, 1) works (10/50 * 15/50 = 3/50) but the cell (1, 2) does not: 10/50 * 13/50 = 2.6/50, not 1/50. So X and Y are **not independent**.

**3.** E(X) = (10 + 22 + 36 + 68)/50 = 136/50 = **2.72**. E(X^2) = (10 + 44 + 108 + 272)/50 = 434/50 = 8.68, so V(X) = 8.68 - 2.72^2 = **1.2816**.
E(Y) = (15 + 26 + 66)/50 = 107/50 = **2.14**. E(Y^2) = (15 + 52 + 198)/50 = 5.30, so V(Y) = 5.30 - 2.14^2 = **0.7204**.

**4.** E(XY) = sum of x * y * P = 291/50 = **5.82**. cov(X, Y) = E(XY) - E(X)E(Y) = 5.82 - 2.72 * 2.14 = 5.82 - 5.8208 = **-0.0008** (very close to 0, but the variables are still not independent).

**5.** P(X <= 2, Y >= 3) = 6/50 + 3/50 = **9/50**. P(X = Y) = 3/50 + 3/50 + 6/50 = **12/50 = 6/25**. P(X > Y) = cells (2,1), (3,1), (3,2), (4,1), (4,2), (4,3) = 5 + 2 + 4 + 5 + 5 + 7 = 28/50 = **14/25**.

**6.** W = X - Y takes the values -2 to 3:

| w | -2 | -1 | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- |
| P(W = w) | 6/50 | 4/50 | 12/50 | 16/50 | 7/50 | 5/50 |

E(W) = E(X) - E(Y) = **0.58**. V(W) = V(X) + V(Y) - 2 cov(X, Y) = 1.2816 + 0.7204 + 0.0016 = **2.0036**.

</details>

### Exercice 2 : Campagne d'abonnement
topics: [random-vectors, expectation-variance]

Un hebdomadaire envoie n lettres proposant trois abonnements : 1 an pour 50 D, 2 ans pour 90 D et 3 ans pour 125 D. Les probabilités qu'une personne s'abonne pour i années sont p1 = 0,09, p2 = 0,04, p3 = 0,02. Les personnes sont indépendantes.

1. Probabilité qu'une personne ne réponde pas ; loi du nombre Sn de lettres sans réponse ; E(Sn) et V(Sn). 2. Nombre minimal de lettres pour que, avec probabilité au moins 0,95, le pourcentage de lettres sans réponse reste sous 90 % (Tchebychev). 3. Loi de Yi, nombre d'abonnements pour i années ; Y1 et Y2 sont-elles indépendantes ? 4. E(Rn), la rentrée financière.

<details><summary>Solution</summary>

**1.** P(no reply) = 1 - 0.09 - 0.04 - 0.02 = **0.85**. Each letter is an independent trial, so **Sn follows Binomial(n, 0.85)**, with E(Sn) = 0.85 n and V(Sn) = n * 0.85 * 0.15 = **0.1275 n**.

**2.** The fraction Sn/n has mean 0.85 and variance 0.1275/n. We want P(Sn/n < 0.9) >= 0.95, that is P(Sn/n >= 0.9) <= 0.05. Since 0.9 is 0.05 above the mean, Chebyshev gives

P(Sn/n >= 0.9) <= P(|Sn/n - 0.85| >= 0.05) <= 0.1275 / (n * 0.05^2) = 51 / n.

We need 51/n <= 0.05, so n >= 1 020. The publisher should send **at least 1 020 letters**.

**3.** Each person falls in one of four classes (no reply, 1, 2 or 3 years), so Yi follows **Binomial(n, pi)**: Y1 is Binomial(n, 0.09), Y2 is Binomial(n, 0.04), Y3 is Binomial(n, 0.02). Y1 and Y2 are **not independent**, because Y1 + Y2 is at most n: for example P(Y1 = n, Y2 = n) = 0 although both P(Y1 = n) and P(Y2 = n) are positive.

**4.** E(Rn) = 50 E(Y1) + 90 E(Y2) + 125 E(Y3) = n (50 * 0.09 + 90 * 0.04 + 125 * 0.02) = n (4.5 + 3.6 + 2.5) = **10.6 n** dinars.

</details>

### Exercice 3 : Un couple avec une loi en escalier
topics: [random-vectors]

Soit a dans ]0, 1[ et (X, Y) de loi P(X = k, Y = n) = (1 - a)^2 a^n si 0 <= k <= n, et 0 si k >= n + 1.

1. Calculer P(X = Y). 2. Lois marginales de X et Y. 3. Loi conditionnelle de X sachant Y = n. 4. Loi de Z = Y - X. 5. X et Z sont-elles indépendantes ?

<details><summary>Solution</summary>

First a check: for a given n there are n + 1 values of k, so the total is the sum over n of (n + 1)(1 - a)^2 a^n = (1 - a)^2 / (1 - a)^2 = 1.

**1.** X = Y means k = n: P(X = Y) = sum over n of (1 - a)^2 a^n = (1 - a)^2 / (1 - a) = **1 - a**.

**2.** P(Y = n) = (n + 1)(1 - a)^2 a^n. For X: P(X = k) = sum over n >= k of (1 - a)^2 a^n = (1 - a)^2 a^k / (1 - a) = **(1 - a) a^k**. So X follows a geometric law starting at 0.

**3.** P(X = k | Y = n) = (1 - a)^2 a^n / [(n + 1)(1 - a)^2 a^n] = **1 / (n + 1)** for k = 0, ..., n. It is the **uniform law** on {0, ..., n}.

**4.** P(Z = m) = sum over k of P(X = k, Y = k + m) = sum of (1 - a)^2 a^(k+m) = (1 - a)^2 a^m / (1 - a) = **(1 - a) a^m**, for m >= 0. Z has the same geometric law as X.

**5.** P(X = k, Z = m) = P(X = k, Y = k + m) = (1 - a)^2 a^(k+m) = [(1 - a) a^k] * [(1 - a) a^m] = P(X = k) P(Z = m). So **X and Z are independent**, although X and Y are not.

</details>

### Exercice 4 : Minimum de deux lois géométriques
topics: [random-vectors, discrete-random-variables]

X et Y sont indépendantes, de même loi géométrique de paramètre p : P(X = k) = p (1 - p)^(k-1), k >= 1. Z = min(X, Y), q = 1 - p.

1. (a) Montrer P(X >= n) = q^(n-1). (b) Calculer P(Z >= n) et reconnaître la loi de Z. (c) X et Z sont-elles indépendantes ? 2. (a) P(X + Y = m) pour m >= 2. (b) Valeurs possibles de Z si X + Y = 2n + 1. (c) P(Z = k | X + Y = 2n + 1). (d) Loi de Z conditionnelle à {X + Y = 2n + 1}.

<details><summary>Solution</summary>

**1 (a).** P(X >= n) = sum of p q^(k-1) for k >= n = p q^(n-1) / (1 - q) = **q^(n-1)**.

**1 (b).** Z >= n means X >= n and Y >= n, so by independence P(Z >= n) = q^(n-1) * q^(n-1) = (q^2)^(n-1). This is the tail of a geometric law with ratio q^2, so **Z is geometric with parameter 1 - q^2** (= p(2 - p)). Indeed P(Z = n) = (q^2)^(n-1) (1 - q^2).

**1 (c).** Not independent: P(X = 1, Z = 2) = 0 because Z = 2 forces X >= 2, but P(X = 1) P(Z = 2) is positive.

**2 (a).** The pairs (k, m - k) with k = 1, ..., m - 1: P(X + Y = m) = (m - 1) p^2 q^(m-2).

**2 (b).** If X + Y = 2n + 1, the two numbers are different and the smaller is at most n: Z takes the values **1, 2, ..., n**.

**2 (c).** For k in {1, ..., n}, two pairs give Z = k: (k, 2n + 1 - k) and (2n + 1 - k, k). Each has probability p^2 q^(2n-1). So P(Z = k and X + Y = 2n + 1) = 2 p^2 q^(2n-1). Dividing by P(X + Y = 2n + 1) = 2n p^2 q^(2n-1) gives **1/n**.

**2 (d).** Given X + Y = 2n + 1, Z follows the **uniform law on {1, ..., n}**.

</details>

### Exercice 5 : La pétition
topics: [random-vectors, discrete-random-variables]

Le nombre X de personnes contactées est une variable de Poisson de paramètre lambda. Chaque personne signe avec probabilité p. Y est le nombre de signatures et Z le nombre de refus (X = Y + Z).

1. P(Y = j | X = k), en distinguant j > k et j <= k. 2. P(X = k, Y = j). 3. Loi de Y ; X et Y sont-elles indépendantes ? 4. Loi du couple (Y, Z). 5. Y et Z sont-elles indépendantes ? Commenter.

<details><summary>Solution</summary>

Let q = 1 - p.

**1.** Given X = k, each of the k persons signs independently: if j > k, P(Y = j | X = k) = 0; if j <= k, **P(Y = j | X = k) = C(k, j) p^j q^(k-j)** (binomial).

**2.** P(X = k, Y = j) = e^(-lambda) lambda^k / k! * C(k, j) p^j q^(k-j) for 0 <= j <= k, and 0 otherwise.

**3.** Sum over k >= j: P(Y = j) = sum of e^(-lambda) lambda^k / (j! (k-j)!) p^j q^(k-j) = e^(-lambda) (lambda p)^j / j! * sum of (lambda q)^(k-j) / (k-j)! = e^(-lambda) (lambda p)^j / j! * e^(lambda q) = e^(-lambda p) (lambda p)^j / j!. So **Y follows a Poisson law of parameter lambda p**. X and Y are **not independent**, since Y <= X (for example P(X = 0, Y = 1) = 0).

**4.** P(Y = j, Z = l) = P(X = j + l, Y = j) = e^(-lambda) lambda^(j+l) / (j! l!) p^j q^l = [e^(-lambda p) (lambda p)^j / j!] * [e^(-lambda q) (lambda q)^l / l!].

**5.** The joint probability is a product, so **Y and Z are independent**, with Poisson laws of parameters lambda p and lambda q. This is surprising because Y + Z = X is fixed by X: it works only because the total number of persons is itself Poisson. This is the "thinning" property of the Poisson law.

</details>

### Exercice 6 : Écran défaillant
topics: [random-vectors, discrete-random-variables]

X suit la loi binomiale B(n, p). Lorsqu'il doit afficher 0, l'écran affiche une valeur au hasard entre 1 et n. Sinon il affiche la valeur exacte de X. Y est le numéro affiché. (1) Donner l'ensemble A des valeurs de Y. (2) Montrer que pour tout k de A, P(Y = k) = P(Y = k | X = k) P(X = k) + P(Y = k | X = 0) P(X = 0).

<details><summary>Solution</summary>

**1.** The screen never shows 0 (when X = 0 it shows a number between 1 and n). So **A = {1, 2, ..., n}**.

**2.** By the law of total probability over the values of X: P(Y = k) = sum over j of P(Y = k | X = j) P(X = j). If j is not 0 and not k, the screen shows j, which is not k, so these terms are 0. Only j = k and j = 0 remain, which gives the formula.

Using the numbers: P(Y = k | X = k) = 1 and P(Y = k | X = 0) = 1/n, so **P(Y = k) = C(n, k) p^k (1 - p)^(n-k) + (1/n)(1 - p)^n**.

</details>
