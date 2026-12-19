---
id: expectation-variance
title: Espérance, variance et covariance
lang: fr
---

## Learn

Une loi est tout un tableau. Les moments la résument en quelques nombres.

- L'**espérance** dit où se situent les valeurs en moyenne.
- La **variance** dit à quel point elles sont dispersées.
- La **covariance** dit comment deux variables varient ensemble.

### L'espérance

L'espérance (la moyenne) d'une $X$ discrète est :

$$
E(X) = \sum_{k \in X(\Omega)} k\, P(X = k)
$$

C'est une moyenne pondérée des valeurs, chacune pondérée par sa chance.

**Exemples.**

- Bernoulli $\mathcal{B}(p)$ : $E(X) = 0 \cdot (1-p) + 1 \cdot p = p$.
- Indicatrice d'un événement $A$ ($X = 1$ sur $A$, 0 ailleurs) : $E(X) = P(A)$.
- Constante $X = c$ : $E(X) = c$.

**Formule de transfert.** Pour une fonction $f$, on n'a pas besoin de la loi de $f(X)$ :

$$
E(f(X)) = \sum_{k \in X(\Omega)} f(k)\, P(X = k)
$$

**Linéarité.** Pour toutes $X, Y$ et tous réels $a, b$ : $E(aX + bY) = aE(X) + bE(Y)$. Pas besoin d'indépendance.

Ainsi, pour $X \sim \mathcal{B}(n, p)$, on écrit $X = X_1 + \dots + X_n$ avec $X_i \sim \mathcal{B}(p)$. Alors $E(X) = np$.

<visual name="coin-stack"></visual>

### Variance et écart-type

$$
V(X) = E\big[(X - E(X))^2\big] = E(X^2) - E(X)^2 \ge 0
$$

L'écart-type est $\sigma(X) = \sqrt{V(X)}$. Utilise la seconde forme pour calculer.

- $V(aX + b) = a^2 V(X)$. Décaler de $b$ ne change rien ; multiplier par $a$ multiplie par $a^2$.
- $V(X) = 0$ exactement quand $X$ est constante.

**Exemple.** Bernoulli : $E(X^2) = p$, donc $V(X) = p - p^2 = p(1-p)$.

### Le tableau à connaître par cœur

| Loi | $E(X)$ | $V(X)$ |
| --- | --- | --- |
| Bernoulli $\mathcal{B}(p)$ | $p$ | $p(1-p)$ |
| Binomiale $\mathcal{B}(n, p)$ | $np$ | $np(1-p)$ |
| Géométrique $\mathcal{G}(p)$ | $\frac{1}{p}$ | $\frac{1-p}{p^2}$ |
| Poisson $\mathcal{P}(\lambda)$ | $\lambda$ | $\lambda$ |
| Uniforme $\mathcal{U}\{x_1..x_n\}$ | $\frac{1}{n}\sum x_i$ | |

L'espérance de la géométrique utilise $\sum_{k \ge 1} k x^{k-1} = \frac{1}{(1-x)^2}$ pour $|x| < 1$, avec $x = 1 - p$.

### Les inégalités de Markov et de Bienaymé-Tchebychev

- **Markov.** Si $X \ge 0$, alors pour $t > 0$ : $P(X \ge t) \le \frac{E(X)}{t}$.
- **Bienaymé-Tchebychev.** Pour $t > 0$ : $P(|X - E(X)| \ge t) \le \frac{V(X)}{t^2}$.

**Exemple complet (du cours).** On lance un dé 3600 fois. $S$ compte les 1, donc $S \sim \mathcal{B}(3600, \frac{1}{6})$, $E(S) = 600$ et $V(S) = 3600 \cdot \frac{1}{6} \cdot \frac{5}{6} = 500$.

$$
P(480 < S < 720) = 1 - P(|S - 600| \ge 120) \ge 1 - \frac{500}{120^2} \approx 0.965
$$

### La covariance

$$
\mathrm{cov}(X, Y) = E\big[(X - E(X))(Y - E(Y))\big] = E(XY) - E(X)E(Y)
$$

avec $E(XY) = \sum_{i,j} i j\, P(X = i, Y = j)$. Propriétés :

1. $\mathrm{cov}(X, Y) = \mathrm{cov}(Y, X)$ et $\mathrm{cov}(X, X) = V(X)$.
2. $\mathrm{cov}(aX + b, cY + d) = ac\, \mathrm{cov}(X, Y)$.
3. $|\mathrm{cov}(X, Y)| \le \sigma(X)\sigma(Y)$.
4. Si $X, Y$ sont indépendantes, alors $E(XY) = E(X)E(Y)$, donc $\mathrm{cov}(X, Y) = 0$.

**La réciproque de 4 est fausse.** Prends $X$ uniforme sur $\{-1, 0, 1\}$ et $Y = 1$ si $X = 0$, sinon $Y = 0$. Alors $XY = 0$ toujours, donc $\mathrm{cov}(X, Y) = 0 - 0 \cdot \frac{1}{3} = 0$. Mais $Y$ est une fonction de $X$, donc elles ne sont pas indépendantes.

### Variance d'une somme

$$
V(X + Y) = V(X) + V(Y) + 2\,\mathrm{cov}(X, Y)
$$

Si $X$ et $Y$ sont indépendantes, $V(X + Y) = V(X) + V(Y)$ et $V(aX + bY) = a^2V(X) + b^2V(Y)$. Pour la binomiale, les $n$ Bernoulli indépendantes donnent $V(X) = np(1-p)$.

<details><summary>Vérifie-toi : X uniforme sur {1, ..., 6}. Que vaut E(X) ?</summary>

$\frac{1 + 2 + \dots + 6}{6} = \frac{21}{6} = 3.5$.

</details>

### Erreurs fréquentes

- Écrire $V(X + Y) = V(X) + V(Y)$ sans indépendance (ou covariance nulle).
- Écrire $V(aX) = aV(X)$. C'est $a^2 V(X)$, et $V(-X) = V(X)$.
- Conclure à l'indépendance à partir de $\mathrm{cov}(X, Y) = 0$. L'examen de 2025 teste exactement cela.

## Learn (beginner)

### Étape 0 : les maths qu'il te faut ici

- $(a + b)^2 = a^2 + 2ab + b^2$ et $(-3)^2 = 9$ : un carré n'est jamais négatif.
- $E(X^2)$ n'est pas $E(X)^2$. Le premier fait la moyenne des carrés ; le second met la moyenne au carré.
- Avec une densité, une somme $\sum$ devient une intégrale $\int$ : $E(X) = \int x f(x)\,dx$.

<details><summary>Essaie : X vaut 0 ou 2 avec probabilité 1/2 chacun. Compare E(X²) et E(X)².</summary>

$E(X^2) = \frac{0 + 4}{2} = 2$ et $E(X)^2 = 1^2 = 1$. Ils sont différents, et $V(X) = 2 - 1 = 1$.

</details>

### La moyenne qu'on verrait à la longue

Joue à un jeu : lance un dé, gagne le nombre affiché en dinars. Que gagnes-tu en moyenne ?

Chaque face sort $\frac{1}{6}$ du temps. Sur beaucoup de parties, ta moyenne est donc :

$$
1 \cdot \tfrac{1}{6} + 2 \cdot \tfrac{1}{6} + \dots + 6 \cdot \tfrac{1}{6} = 3.5
$$

C'est l'**espérance**, $E(X)$. On multiplie chaque valeur par sa chance, puis on additionne. Tu ne gagnes jamais vraiment 3.5, mais c'est la moyenne de tes parties.

### Regarde-le se produire

Lance 10 pièces équilibrées de nombreuses fois et suis le nombre moyen de piles. Il se stabilise près de $10 \times 0.5 = 5$. Pour une binomiale, $E(X) = n \times p$.

<visual name="coin-stack"></visual>

### L'espérance est sympathique

Deux règles la rendent facile :

- **Additionne librement.** $E(X + Y) = E(X) + E(Y)$, toujours.
- **Multiplie librement.** $E(3X) = 3E(X)$, et $E(X + 5) = E(X) + 5$.

C'est pour cela que l'espérance de la binomiale vaut $np$ : $n$ essais, chacun ajoute $p$ en moyenne.

### La variance : à quelle distance de la moyenne ?

Deux étudiants ont tous les deux 10/20 de moyenne. L'un a toujours 10. L'autre a 0 ou 20. Même moyenne, risque très différent.

La **variance** mesure cette dispersion. On prend la distance à la moyenne, on l'élève au carré, et on en fait la moyenne :

$$
V(X) = E\big[(X - E(X))^2\big]
$$

En pratique, on la calcule avec le raccourci $V(X) = E(X^2) - E(X)^2$. L'**écart-type** $\sigma = \sqrt{V(X)}$ revient dans la même unité que $X$.

Pour l'étudiant qui a toujours 10, $V = 0$. Pour celui qui a 0 ou 20, chaque note est à 10 de la moyenne, donc $V = 100$ et $\sigma = 10$.

### La variance est moins sympathique

- **Multiplier élève au carré.** $V(2X) = 4V(X)$, et $V(X + 5) = V(X)$ : décaler déplace la moyenne, pas la dispersion.
- **Additionner demande de l'attention.** $V(X + Y) = V(X) + V(Y)$ seulement quand $X$ et $Y$ sont indépendantes. Sinon, on ajoute $2\,\mathrm{cov}(X, Y)$.

### La covariance : varient-elles ensemble ?

$\mathrm{cov}(X, Y)$ est positive quand $X$ et $Y$ ont tendance à être grandes ensemble, et négative quand l'une est grande pendant que l'autre est petite. On la calcule avec $E(XY) - E(X)E(Y)$.

Des variables indépendantes ont une covariance nulle. **Mais une covariance nulle ne prouve pas l'indépendance.** Un classique d'examen : $S = X + Y$ et $T = X - Y$ avec $X, Y$ des Bernoulli indépendantes. Leur covariance est nulle, mais $S = 0$ impose $T = 0$, donc elles sont liées.

### Erreurs des étudiants

- Additionner les variances de variables qui ne sont pas indépendantes.
- Dire « la covariance est nulle, donc elles sont indépendantes ».

### En une phrase

L'espérance est la moyenne à la longue, la variance est la moyenne du carré de la distance à cette moyenne, et la covariance dit si deux variables varient ensemble.

<details><summary>Vérifie-toi : E(X) = 2 et V(X) = 3. Que valent E(5X - 1) et V(5X - 1) ?</summary>

$E = 5 \cdot 2 - 1 = 9$ et $V = 25 \cdot 3 = 75$.

</details>

## Key points

- $E(X) = \sum k P(X = k)$ et $E(f(X)) = \sum f(k) P(X = k)$.
- $E$ est linéaire, toujours.
- $V(X) = E(X^2) - E(X)^2$ et $V(aX + b) = a^2V(X)$.
- $V(X + Y) = V(X) + V(Y) + 2\,\mathrm{cov}(X, Y)$.
- Indépendantes implique $\mathrm{cov} = 0$ ; la réciproque est fausse.
- Markov : $P(X \ge t) \le \frac{E(X)}{t}$. Bienaymé-Tchebychev : $P(|X - E(X)| \ge t) \le \frac{V(X)}{t^2}$.

## Cards

Q: Formule pratique de la variance ?
A: $V(X) = E(X^2) - E(X)^2$

Q: $V(aX + b)$ ?
A: $a^2 V(X)$

Q: Espérance et variance de $\mathcal{B}(n, p)$ ?
A: $np$ et $np(1-p)$

Q: Espérance et variance de $\mathcal{P}(\lambda)$ ?
A: $\lambda$ et $\lambda$

Q: Espérance et variance de $\mathcal{G}(p)$ ?
A: $\frac{1}{p}$ et $\frac{1-p}{p^2}$

Q: Inégalité de Bienaymé-Tchebychev ?
A: $P(|X - E(X)| \ge t) \le \frac{V(X)}{t^2}$

Q: $\mathrm{cov}(X, Y) = 0$ veut-il dire que X et Y sont indépendantes ?
A: Non. L'indépendance donne une covariance nulle, pas l'inverse.

écart-type :: $\sigma(X) = \sqrt{V(X)}$

## Quiz

### $V(X) = 4$. Que vaut $V(-3X + 7)$ ?
- [ ] $-12$
- [ ] 19
- [x] 36
> $(-3)^2 \cdot 4 = 36$ ; le $+7$ ne change pas la dispersion.

### $X \sim \mathcal{B}(20, 0.3)$. Que vaut $E(X)$ ?
- [x] 6
- [ ] 4.2
- [ ] 0.3
> $np = 20 \times 0.3$.

### X et Y ne sont pas indépendantes. Laquelle est toujours vraie ?
- [x] $E(X + Y) = E(X) + E(Y)$
- [ ] $V(X + Y) = V(X) + V(Y)$
- [ ] $E(XY) = E(X)E(Y)$
> La linéarité de l'espérance n'a pas besoin d'indépendance.

## Practice

1. $X$ est uniforme sur $\{-2, -1, 0, 1, 2\}$ et $Y = X^4 - X^2 + 2$. Trouve $E(Y)$.
   <details><summary>Solution</summary>

   $Y = 2$ quand $X \in \{-1, 0, 1\}$ et $Y = 14$ quand $X = \pm 2$. Donc $E(Y) = 2 \cdot \frac{3}{5} + 14 \cdot \frac{2}{5} = \frac{34}{5}$.

   </details>
2. Montre que $V(X) = E(X^2) - E(X)^2$.
   <details><summary>Solution</summary>

   Note $m = E(X)$. $E[(X - m)^2] = E(X^2) - 2mE(X) + m^2 = E(X^2) - m^2$, par linéarité.

   </details>
