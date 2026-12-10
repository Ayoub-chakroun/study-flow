---
id: pr-td5
subject: probability
type: past-exam
kind: td
year: 2025
session: TD series 5
duration_min: 150
lang: fr
source: ISIMM L2 Info, TD Série 5 "Variables aléatoires continues" 2024/2025 (questions from the printed sheet, solutions written for this app)
---

## Terms

densité :: density
loi uniforme :: uniform law
loi exponentielle :: exponential law
loi normale (gaussienne) :: normal (Gaussian) law
durée de vie :: lifetime
sans mémoire :: memoryless
embouteilleuse :: bottling machine
approximation de Gauss :: normal approximation
composant :: component
tomber en panne :: to fail

### Exercice 1 : Densité 2x / theta^2
topics: [continuous-random-variables, expectation-variance]

X a pour densité f(x) = 2x / theta^2 sur [0, theta]. (1) Calculer E(X), E(X^2) et Var(X). (2) Calculer P(X < theta/4).

<details><summary>Solution</summary>

**1.** E(X) = integral of x * 2x/theta^2 over [0, theta] = (2/theta^2)(theta^3/3) = **2 theta / 3**. E(X^2) = (2/theta^2)(theta^4/4) = **theta^2 / 2**. Var(X) = theta^2/2 - 4 theta^2/9 = **theta^2 / 18**.

**2.** P(X < theta/4) = integral of 2x/theta^2 from 0 to theta/4 = (theta/4)^2 / theta^2 = **1/16**.

</details>

### Exercice 2 : Durée de vie d'un appareil
topics: [continuous-random-variables, expectation-variance]

La durée de vie Y (en années) a pour densité f(t) = c t e^(-t) pour t > 0. (1) Calculer c. (2) E(Y) et Var(Y). (3) P(Y < 4 | Y > 1). (4) Densité de Z = racine de Y.

<details><summary>Solution</summary>

**1.** The integral of t e^(-t) over (0, infinity) is 1 (a Gamma integral), so **c = 1**.

**2.** E(Y) = integral of t^2 e^(-t) = 2! = **2**. E(Y^2) = integral of t^3 e^(-t) = 3! = 6. So Var(Y) = 6 - 4 = **2**.

**3.** The tail is P(Y > t) = (1 + t) e^(-t). So P(Y > 1) = 2/e = 0.7358 and P(Y >= 4) = 5 e^(-4) = 0.0916. Then P(Y < 4 | Y > 1) = P(1 < Y < 4) / P(Y > 1) = (0.7358 - 0.0916) / 0.7358 = **0.8755**.

**4.** Z = square root of Y, so Y = Z^2 and dY = 2z dz. The density of Z is f_Z(z) = f_Y(z^2) * 2z = **2 z^3 e^(-z^2)** for z > 0.

</details>

### Exercice 3 : Exponentielle d'une loi uniforme
topics: [continuous-random-variables]

X est uniforme sur ]-1, 1[ et Y = exp(X). (1) Déterminer une densité de Y. (2) Calculer E(Y) et Var(Y).

<details><summary>Solution</summary>

**1.** Y takes values in ]1/e, e[. For y in that interval, F_Y(y) = P(X <= ln y) = (ln y + 1)/2, so the density is the derivative: **f_Y(y) = 1/(2y)** on ]1/e, e[ and 0 elsewhere.

**2.** E(Y) = integral of y * 1/(2y) = (e - 1/e)/2 = sinh(1) = **1.1752**. E(Y^2) = integral of y/2 = (e^2 - e^(-2))/4 = 1.8134. Var(Y) = 1.8134 - 1.3811 = **0.4323**.

</details>

### Exercice 4 : Simuler une exponentielle
topics: [continuous-random-variables]

U est uniforme sur ]0, 1[ et lambda > 0. Trouver la densité de X = -(1/lambda) ln(U).

<details><summary>Solution</summary>

For x > 0: P(X > x) = P(-ln U > lambda x) = P(U < e^(-lambda x)) = e^(-lambda x). So F_X(x) = 1 - e^(-lambda x) and the density is **lambda e^(-lambda x)** for x > 0: X is **exponential with parameter lambda**. This is exactly the inverse-transform method used in simulation.

</details>

### Exercice 5 : Carré d'une variable
topics: [continuous-random-variables, normal-law]

X est continue et Y = X^2. Densité de Y si (1) X est uniforme sur [-1, 1] ; (2) X suit une loi normale de paramètres m et sigma.

<details><summary>Solution</summary>

For y > 0: F_Y(y) = P(-sqrt(y) <= X <= sqrt(y)) = F_X(sqrt y) - F_X(-sqrt y). Derivative: f_Y(y) = [f_X(sqrt y) + f_X(-sqrt y)] / (2 sqrt y).

1. X uniform on [-1, 1] has density 1/2 there, so for 0 < y <= 1: f_Y(y) = (1/2 + 1/2) / (2 sqrt y) = **1 / (2 sqrt y)**, and 0 elsewhere.
2. X normal: **f_Y(y) = [f(sqrt y) + f(-sqrt y)] / (2 sqrt y)** for y > 0, where f(x) = exp(-(x - m)^2 / (2 sigma^2)) / (sigma sqrt(2 pi)).

</details>

### Exercice 6 : Minimum de deux exponentielles
topics: [continuous-random-variables]

X et Y sont indépendantes, exponentielles de paramètres lambda et mu. Trouver la loi de U = min(X, Y).

<details><summary>Solution</summary>

For t > 0: P(U > t) = P(X > t) P(Y > t) = e^(-lambda t) e^(-mu t) = e^(-(lambda + mu) t). So **U is exponential with parameter lambda + mu**.

</details>

### Exercice 7 : Loi exponentielle, sans mémoire, systèmes
topics: [continuous-random-variables]

1. X exponentielle de paramètre lambda. (a) P(X > t) pour t <= 0 et t > 0. (b) Pour t > s >= 0, montrer P(X > t | X >= s) = P(X >= t - s). 2. Y a la même loi que X et est indépendante. Z = min(X, Y). (a) Écrire (Z >= t) avec (X >= t) et (Y >= t), calculer sa probabilité. (b) En déduire que Z est exponentielle de paramètre 2 lambda. 3. Système de deux composants indépendants de durées de vie X et Y, U la durée de vie du système. (a) Le système tombe en panne si l'un des composants tombe en panne : exprimer U, calculer P(U <= t). (b) Le système tombe en panne si les deux tombent en panne : P(U <= t).

<details><summary>Solution</summary>

**1 (a).** If t <= 0, P(X > t) = **1**. If t > 0, P(X > t) = **e^(-lambda t)**.

**1 (b).** P(X > t | X >= s) = P(X > t) / P(X >= s) = e^(-lambda t) / e^(-lambda s) = e^(-lambda (t - s)) = P(X >= t - s). This is the **memoryless property**: having already waited s does not change the remaining wait.

**2 (a).** (Z >= t) = (X >= t) and (Y >= t). By independence P(Z >= t) = e^(-lambda t) * e^(-lambda t) = e^(-2 lambda t) for t > 0.

**2 (b).** This is the tail of an exponential law, so **Z is exponential with parameter 2 lambda**.

**3 (a).** The system fails when the first component fails: U = min(X, Y). P(U <= t) = 1 - P(X > t) P(Y > t) = **1 - (1 - F_X(t))(1 - F_Y(t))**. With exponential laws of parameters lambda and mu, this is 1 - e^(-(lambda + mu) t).

**3 (b).** The system fails when both have failed: U = max(X, Y). P(U <= t) = P(X <= t) P(Y <= t) = **F_X(t) F_Y(t)**. With the exponential laws this is (1 - e^(-lambda t))(1 - e^(-mu t)).

</details>

### Exercice 8 : La mise en bouteille
topics: [normal-law]

Le contenu d'une bouteille de 1 litre est une variable X de loi normale de moyenne m et de variance (1,5)^2 cl^2. (1) La machine est réglée sur m = 101 cl : (a) P(contenu < 1 litre) ? (b) P(contenu > 103 cl) ? (2) Trouver m pour qu'au moins 95 % des bouteilles contiennent 99 cl ou plus.

<details><summary>Solution</summary>

We standardise: Z = (X - m) / 1.5 follows N(0, 1).

**1 (a).** 1 litre = 100 cl. P(X < 100) = Phi((100 - 101) / 1.5) = Phi(-0.667) = **0.2525**.

**1 (b).** P(X > 103) = 1 - Phi((103 - 101) / 1.5) = 1 - Phi(1.333) = 1 - 0.9088 = **0.0912**.

**2.** We need P(X >= 99) >= 0.95, i.e. Phi((m - 99) / 1.5) >= 0.95. The 95 % quantile is 1.645, so (m - 99) / 1.5 >= 1.645, which gives m >= 99 + 2.47 = **101.47 cl**.

</details>

### Exercice 9 : Les ballons
topics: [normal-law, discrete-random-variables]

La durée de vie d'un ballon est gaussienne, de moyenne 75 jours et de variance 10^2. (1) Probabilité qu'un ballon soit encore utilisable après 90 jours. (2) Une saison dure 90 jours, avec 100 ballons. Yi = 1 si le i-ème ballon dure plus de 90 jours, 0 sinon. (a) Loi de chaque Yi et de Y = somme des Yi. (b) Avec l'approximation de Gauss, probabilité qu'il y ait plus de 10 ballons encore utilisables à la fin de la saison.

<details><summary>Solution</summary>

**1.** P(X > 90) = 1 - Phi((90 - 75) / 10) = 1 - Phi(1.5) = 1 - 0.9332 = **0.0668**.

**2 (a).** Each Yi is a **Bernoulli** variable with parameter p = 0.0668. The balls are independent, so **Y follows Binomial(100, 0.0668)**.

**2 (b).** The mean is 100 p = 6.68 and the variance is 100 p (1 - p) = 6.23, so the standard deviation is 2.50. With the normal approximation and a continuity correction, P(Y > 10) = P(Y >= 11) is about 1 - Phi((10.5 - 6.68) / 2.50) = 1 - Phi(1.53) = **0.063**. The exact binomial value is 0.070, so the approximation is acceptable.

</details>
