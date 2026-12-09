---
id: proba-2025-principale
subject: probability
type: past-exam
year: 2025
session: principale
duration_min: 90
lang: fr
source: ISIMM L2 Info, A.U. 2024/2025
---

## Terms

variable aléatoire :: random variable
loi de Bernoulli :: Bernoulli distribution (value 1 with probability p, 0 otherwise)
loi du couple :: joint distribution of a pair
loi marginale :: marginal distribution
indépendantes :: independent
espérance :: expected value, the mean
densité de probabilité :: probability density function
durée de vie :: lifetime
loi normale :: normal distribution
admis :: passes the exam
en retard :: late
à l'heure :: on time
rater le bus :: to miss the bus
fractile :: quantile, the value $u_\alpha$ with $\Phi(u_\alpha) = \alpha$

### Exercice 1 (6 points)
topics: [random-vectors, expectation-variance]

Soient $X$ et $Y$ deux variables aléatoires indépendantes de même loi de Bernoulli de paramètre $p \in \,]0,1[$. On pose $S = X + Y$ et $T = X - Y$.

1. Déterminer les valeurs possibles de $S$ et de $T$ ($S(\Omega)$ et $T(\Omega)$).
2. Déterminer la loi du couple $(S, T)$ (vous pouvez dresser un tableau illustrant la loi du couple).
3. En déduire la loi de $S$ et la loi de $T$.
4. Calculer $\mathrm{cov}(S, T)$.
5. Les variables $S$ et $T$ sont-elles indépendantes ?

<details><summary>Solution</summary>

Write $q = 1 - p$. There are only 4 cases for $(X, Y)$, so list them.

| $(X, Y)$ | probability | $S$ | $T$ |
| --- | --- | --- | --- |
| (0, 0) | $q^2$ | 0 | 0 |
| (1, 0) | $pq$ | 1 | 1 |
| (0, 1) | $pq$ | 1 | −1 |
| (1, 1) | $p^2$ | 2 | 0 |

**1.** $S(\Omega) = \{0, 1, 2\}$ and $T(\Omega) = \{-1, 0, 1\}$.

**2.** Joint law (loi du couple). Every other cell is 0.

| | $T=-1$ | $T=0$ | $T=1$ |
| --- | --- | --- | --- |
| $S=0$ | 0 | $q^2$ | 0 |
| $S=1$ | $pq$ | 0 | $pq$ |
| $S=2$ | 0 | $p^2$ | 0 |

**3.** Add each row and each column (lois marginales).

- $S$: $P(S=0) = q^2$, $P(S=1) = 2pq$, $P(S=2) = p^2$. This is the binomial law $\mathcal{B}(2, p)$.
- $T$: $P(T=-1) = pq$, $P(T=0) = p^2 + q^2$, $P(T=1) = pq$.

**4.** $\mathrm{cov}(S,T) = E[ST] - E[S]E[T]$.

- $E[T] = E[X] - E[Y] = p - p = 0$.
- $ST = (X+Y)(X-Y) = X^2 - Y^2$, so $E[ST] = E[X^2] - E[Y^2] = 0$.
- So $\mathrm{cov}(S,T) = 0$.

**5.** No, they are not independent. Take one cell: $P(S=0, T=1) = 0$. But $P(S=0) \cdot P(T=1) = q^2 \cdot pq \neq 0$.

The lesson: covariance 0 does **not** mean independent.

</details>

### Exercice 2 (5 points)
topics: [continuous-random-variables]

La densité de probabilité d'une variable $X$ est donnée par :

$$
f_X(x) = \begin{cases} \lambda e^{-x} & \text{si } x \ge \theta \\ 0 & \text{sinon} \end{cases}
$$

où $\theta$ est un paramètre réel strictement positif.

1. Déterminer le paramètre $\lambda$ en fonction de $\theta$ pour que $f_X$ soit bien une densité de probabilité.
2. Calculer l'espérance de $X$.
3. La variable $X$ modélise la durée de vie (en jours) d'un certain composant électronique. Sachant que ce composant fonctionne en moyenne 200 jours, calculer le paramètre $\theta$.
4. Déterminer la densité de la variable aléatoire $Y = \sqrt{X}$.

<details><summary>Solution</summary>

**1.** A density must integrate to 1.

$$
\int_\theta^{+\infty} \lambda e^{-x}\,dx = \lambda e^{-\theta} = 1 \quad\Rightarrow\quad \lambda = e^{\theta}
$$

**2.** Integrate by parts, with $u = x$ and $v' = e^{-x}$.

$$
E[X] = e^{\theta} \int_\theta^{+\infty} x e^{-x}\,dx = e^{\theta} \big[(\theta + 1) e^{-\theta}\big] = \theta + 1
$$

**3.** The mean lifetime (durée de vie moyenne) is 200 days, so $\theta + 1 = 200$ and $\theta = 199$.

**4.** Go through the distribution function (fonction de répartition). For $y \ge \sqrt{\theta}$:

$$
F_Y(y) = P(\sqrt{X} \le y) = P(X \le y^2) = F_X(y^2)
$$

Differentiate: $f_Y(y) = 2y\, f_X(y^2)$. So

$$
f_Y(y) = 2y\, e^{\theta - y^2} \text{ for } y \ge \sqrt{\theta}, \text{ and } 0 \text{ otherwise.}
$$

</details>

### Exercice 3 (5 points)
topics: [normal-law]

Un examen de probabilité est constitué de deux parties (discrète et continue) notées chacune sur 10 points. Un étudiant a préparé son examen de façon telle que :

- Sa note $X$ sur la partie discrète suit une loi normale $\mathcal{N}(7, 1)$.
- Sa note $Y$ sur la partie continue suit une loi normale $\mathcal{N}(6, \sqrt{3}^2)$.

L'étudiant sera admis si sa note est supérieure à 9,5. Soit $T = X + Y$ la note totale de l'étudiant.

1. Déterminer en justifiant votre réponse la loi de $T$.
2. Calculer la probabilité que l'étudiant soit admis.
3. L'étudiant a remarqué que la variance de la partie continue est trop élevée. Il cherche donc à la réduire à une valeur $\sigma^2$ de telle sorte que sa chance d'être admis soit 95 %. Trouver la valeur de $\sigma^2$.

<details><summary>Solution</summary>

**1.** We assume $X$ and $Y$ are independent. A sum of independent normal variables is normal. Add the means and add the variances.

$$
T \sim \mathcal{N}(7 + 6,\ 1 + 3) = \mathcal{N}(13, 4), \text{ so the standard deviation is } 2.
$$

**2.** Standardise (centrer et réduire) with $Z = \frac{T - 13}{2}$.

$$
P(T > 9.5) = P\!\left(Z > \frac{9.5 - 13}{2}\right) = P(Z > -1.75) = \Phi(1.75) \approx 0.9599
$$

**3.** Now $T \sim \mathcal{N}(13, 1 + \sigma^2)$. We want $P(T > 9.5) = 0.95$.

$$
\Phi\!\left(\frac{3.5}{\sqrt{1+\sigma^2}}\right) = 0.95 \Rightarrow \frac{3.5}{\sqrt{1+\sigma^2}} = 1.645 \Rightarrow \sigma^2 \approx 3.53
$$

Note: the chance in question 2 is already above 95 %. So any $\sigma^2 \le 3.53$ gives at least 95 %. Say this in the exam, it shows you checked.

</details>

### Exercice 4 (6 points)
topics: [normal-law]

Les durées des trajectoires dans cet exercice sont supposées de loi normale.

1. Un directeur de société habite dans la ville A. Il part de chez lui à 8h45 et se rend en voiture à son bureau qui ouvre à 9h. La durée de son trajet est en moyenne de 13 minutes et de variance $3^2$ minutes.
   - (a) Quelle est la probabilité que le directeur arrive en retard ?
   - (b) À quelle heure doit-il partir pour qu'avec 90 % il n'arrive pas en retard à son bureau ?
2. La secrétaire du directeur habite en A, elle va au bureau avec le train de 8h32 ; elle descend à la station B. Elle prend ensuite le bus qui part de B à 8h50 (sans attendre le train), pour aller de B à son bureau. La durée du trajet en train a pour moyenne 16 minutes, pour variance 4 minutes, et la durée du trajet en bus a pour moyenne 9 minutes et pour variance 1 minute. Les durées de trajet en train et en bus sont indépendantes.
   - (a) Quelle est la probabilité que la secrétaire rate le bus ?
   - (b) Quelle est la probabilité qu'elle arrive à l'heure ?
3. Quelle est la probabilité pour que le directeur ou la secrétaire (c'est-à-dire l'un au moins des deux) arrive à l'heure, les durées du trajet du directeur et de la secrétaire étant supposées indépendantes ?

<details><summary>Solution</summary>

**1a.** The trip $D \sim \mathcal{N}(13, 3^2)$. He has 15 minutes, so he is late (en retard) if $D > 15$.

$$
P(D > 15) = P\!\left(Z > \tfrac{2}{3}\right) = 1 - \Phi(0.67) \approx 1 - 0.7486 = 0.2514
$$

Your teacher solved this exact exercise in class (chapter 10, Ex 13) and rounded $\frac{2}{3}$ down to 0.66, giving $1 - \Phi(0.66) \approx 0.25$. Either way the answer is about 25%.

**1b.** We want a time $t$ with $P(D \le t) = 0.90$. The table gives $u_{0.90} = 1.2816$.

$$
t = 13 + 3 \times 1.2816 \approx 16.84 \text{ minutes}
$$

So he must leave about 17 minutes before 9h, at **8h43** at the latest.

**2a.** The train $R \sim \mathcal{N}(16, 4)$, so the standard deviation is 2. From 8h32 to 8h50 is 18 minutes. She misses the bus (rate le bus) if $R > 18$.

$$
P(R > 18) = P(Z > 1) = 1 - \Phi(1) \approx 0.1587
$$

**2b.** She is on time (à l'heure) if she catches the bus **and** the bus takes at most 10 minutes. The bus $B \sim \mathcal{N}(9, 1)$. The two trips are independent, so multiply.

$$
P(R \le 18) \cdot P(B \le 10) = \Phi(1) \cdot \Phi(1) \approx 0.8413^2 \approx 0.7078
$$

**3.** "At least one on time" is the opposite of "both late". Both late has probability $0.2514 \times (1 - 0.7078) = 0.2514 \times 0.2922$.

$$
P = 1 - 0.2514 \times 0.2922 \approx 0.9265
$$

</details>
