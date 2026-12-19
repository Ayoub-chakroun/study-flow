---
id: pr-s3-2026
subject: probability
type: past-exam
kind: td
year: 2026
session: Série 3
duration_min: 180
lang: fr
source: ISIMM Inf L2, Série N°3 2026/2027, teacher Haifa Ben Fredj (questions from blur's photos of the printed sheet; exercise 1 question 3 was added by hand on the sheet). Solutions written for this app, every answer checked with sympy, scipy and a simulation.
---

## Terms

densité :: density
fonction de répartition :: distribution function, F(t) = P(X ≤ t)
espérance :: expectation (mean)
écart-type :: standard deviation
durée de vie :: lifetime
sachant que :: given that (a conditional probability)
loi uniforme :: uniform law
loi exponentielle :: exponential law
loi normale (gaussienne) :: normal (Gaussian) law
v.a.r. absolument continue :: real random variable with a density
en retard / à l'heure :: late / on time

### Exercice 1 : densité 2x/θ²
topics: [continuous-random-variables, maths-toolkit]

Soit $X$ une variable aléatoire de densité $f(x) = \frac{2x}{\theta^2}\mathbb{1}_{[0,\theta]}(x)$.

1. Calculer $E(X)$, $E(X^2)$ et $\operatorname{Var}(X)$ en fonction de $\theta$.
2. Calculer $P\left(X < \frac{\theta}{4}\right)$.
3. (ajouté à la main) Donner la fonction de répartition de $X$.

<details><summary>Solution</summary>

**Reading.** $\mathbb{1}_{[0,\theta]}(x)$ means $f(x) = \frac{2x}{\theta^2}$ for $0 \le x \le \theta$ and $f(x) = 0$ elsewhere. So every integral runs from 0 to $\theta$. ($\theta > 0$.)

**1. $E(X)$.** Recipe: $E(X) = \int x f(x)\,dx$ on the support.

$$
\begin{aligned}
E(X) &= \int_0^\theta x \cdot \frac{2x}{\theta^2}\,dx \\
&= \frac{2}{\theta^2}\int_0^\theta x^2\,dx \\
&= \frac{2}{\theta^2}\left[\frac{x^3}{3}\right]_0^\theta \\
&= \frac{2}{\theta^2}\left(\frac{\theta^3}{3} - 0\right) \\
&= \frac{2\theta}{3}.
\end{aligned}
$$

**$E(X^2)$.**

$$
\begin{aligned}
E(X^2) &= \int_0^\theta x^2 \cdot \frac{2x}{\theta^2}\,dx \\
&= \frac{2}{\theta^2}\left[\frac{x^4}{4}\right]_0^\theta \\
&= \frac{2}{\theta^2} \cdot \frac{\theta^4}{4} \\
&= \frac{\theta^2}{2}.
\end{aligned}
$$

**$\operatorname{Var}(X)$.** $\operatorname{Var}(X) = E(X^2) - E(X)^2 = \frac{\theta^2}{2} - \frac{4\theta^2}{9} = \frac{9\theta^2 - 8\theta^2}{18} = \frac{\theta^2}{18}$.

**2.** $\frac{\theta}{4}$ is inside $[0, \theta]$, so

$$
\begin{aligned}
P\left(X < \tfrac{\theta}{4}\right) &= \int_0^{\theta/4} \frac{2x}{\theta^2}\,dx \\
&= \frac{2}{\theta^2}\left[\frac{x^2}{2}\right]_0^{\theta/4} \\
&= \frac{1}{\theta^2} \cdot \frac{\theta^2}{16} \\
&= \frac{1}{16}.
\end{aligned}
$$

**3.** $F(t) = P(X \le t)$, piece by piece:

- $t < 0$: no area yet, $F(t) = 0$.
- $0 \le t \le \theta$: $F(t) = \int_0^t \frac{2x}{\theta^2}\,dx = \frac{t^2}{\theta^2}$.
- $t > \theta$: all the area, $F(t) = 1$.

**Check.** $F(\theta) = 1$, and $F(\frac{\theta}{4}) = \frac{1}{16}$ agrees with question 2.

</details>

### Exercice 2 : durée de vie d'un appareil
topics: [continuous-random-variables, conditional-probability, maths-toolkit]

La durée de vie d'un appareil est une v.a. $Y$ mesurée en années dont la densité est $f(t) = c\,t\,e^{-t}\,\mathbb{1}_{]0,+\infty[}(t)$.

1. Calculer la valeur de $c$.
2. Calculer l'espérance et la variance de $Y$.
3. Quelle est la probabilité que $Y$ soit inférieur à 4 ans sachant qu'elle dépasse 1 an ?
4. Soit $Z$ la v.a.r. telle que $Z = \sqrt{Y}$. Donner la densité de $Z$.

<details><summary>Solution</summary>

**1. Recipe "find $c$".** The total area must be 1: $c\int_0^{+\infty} t\,e^{-t}\,dt = 1$.

By parts: $u = t$, $v' = e^{-t}$, so $u' = 1$, $v = -e^{-t}$.

$$
\begin{aligned}
\int_0^{+\infty} t e^{-t}\,dt &= \big[-t e^{-t}\big]_0^{+\infty} \\
&\quad + \int_0^{+\infty} e^{-t}\,dt \\
&= 0 + \big[-e^{-t}\big]_0^{+\infty} \\
&= 0 + (0 + 1) \\
&= 1.
\end{aligned}
$$

So $c \times 1 = 1$ and $c = 1$.

**2.** With the shortcut $\int_0^{+\infty} t^n e^{-t}\,dt = n!$:

- $E(Y) = \int_0^{+\infty} t \cdot t e^{-t}\,dt = \int_0^{+\infty} t^2 e^{-t}\,dt = 2! = 2$.
- $E(Y^2) = \int_0^{+\infty} t^3 e^{-t}\,dt = 3! = 6$.
- $V(Y) = 6 - 2^2 = 2$.

(By parts once more for $E(Y)$: $u = t^2$, $v' = e^{-t}$; the bracket is 0 and what is left is $2\int_0^\infty t e^{-t}dt = 2$.)

**3. Recipe "given that".** $P(Y < 4 \mid Y > 1) = \frac{P(1 < Y < 4)}{P(Y > 1)}$.

First the distribution function, for $y > 0$, by parts as in question 1:

$$
\begin{aligned}
F(y) &= \int_0^y t e^{-t}\,dt \\
&= \big[-t e^{-t}\big]_0^y + \big[-e^{-t}\big]_0^y \\
&= -y e^{-y} - e^{-y} + 1 \\
&= 1 - (1 + y)e^{-y}.
\end{aligned}
$$

So $P(Y > y) = (1 + y)e^{-y}$:

- $P(Y > 1) = 2e^{-1}$.
- $P(1 < Y < 4) = F(4) - F(1) = 2e^{-1} - 5e^{-4}$.

$$
\begin{aligned}
P(Y < 4 \mid Y > 1) &= \frac{2e^{-1} - 5e^{-4}}{2e^{-1}} \\
&= 1 - \frac{5}{2}e^{-3} \\
&\approx 1 - 2.5 \times 0.0498 \\
&\approx 0.8755.
\end{aligned}
$$

**4. Recipe "density of $g(Y)$".**

1. Range: $Y > 0$, so $Z = \sqrt Y > 0$.
2. For $z > 0$: $F_Z(z) = P(\sqrt Y \le z) = P(Y \le z^2) = F_Y(z^2)$.
3. Differentiate with the chain rule: $f_Z(z) = 2z \cdot f_Y(z^2) = 2z \cdot z^2 e^{-z^2} = 2z^3 e^{-z^2}$.
4. For $z \le 0$: $f_Z(z) = 0$.

So $f_Z(z) = 2z^3 e^{-z^2}\,\mathbb{1}_{]0,+\infty[}(z)$.

**Check.** With $u = z^2$, $du = 2z\,dz$: $\int_0^\infty 2z^3 e^{-z^2}dz = \int_0^\infty u e^{-u}du = 1$.

</details>

### Exercice 3 : exponentielle d'une uniforme
topics: [continuous-random-variables, maths-toolkit]

Soit $X$ une variable aléatoire suivant la loi uniforme sur $]-1, 1[$, c'est-à-dire de densité $f_X(t) = \frac{1}{2}\mathbb{1}_{]-1,1[}(t)$. Soit $Y = \exp(X)$.

1. Déterminer une densité de $Y$.
2. Calculer $E(Y)$ et $\operatorname{Var}(Y)$.

<details><summary>Solution</summary>

**1. Recipe "density of $g(X)$".**

1. Range: $X \in\, ]-1, 1[$, and $\exp$ is increasing, so $Y \in\, ]e^{-1}, e[$.
2. For $y$ in that range: $F_Y(y) = P(e^X \le y) = P(X \le \ln y) = F_X(\ln y)$. Taking $\ln$ keeps the direction since $\ln$ is increasing.
3. $F_X(t) = \frac{t + 1}{2}$ on $]-1,1[$ (area of a rectangle of height $\frac{1}{2}$ from $-1$ to $t$). So $F_Y(y) = \frac{\ln y + 1}{2}$.
4. Differentiate: $f_Y(y) = \frac{1}{2} \cdot \frac{1}{y} = \frac{1}{2y}$ on $]e^{-1}, e[$, and 0 elsewhere.

**Check.** $\int_{1/e}^{e} \frac{dy}{2y} = \frac{1}{2}\big[\ln y\big]_{1/e}^{e} = \frac{1}{2}(1 - (-1)) = 1$.

**2.** Two ways; the shortest uses $E(g(X)) = \int g(x)f_X(x)\,dx$.

$$
\begin{aligned}
E(Y) &= E(e^X) \\
&= \int_{-1}^{1} e^x \cdot \frac{1}{2}\,dx \\
&= \frac{1}{2}\big[e^x\big]_{-1}^{1} \\
&= \frac{e - e^{-1}}{2} \approx 1.1752.
\end{aligned}
$$

$$
\begin{aligned}
E(Y^2) &= E(e^{2X}) \\
&= \frac{1}{2}\int_{-1}^{1} e^{2x}\,dx \\
&= \frac{1}{2}\left[\frac{e^{2x}}{2}\right]_{-1}^{1} \\
&= \frac{e^2 - e^{-2}}{4}.
\end{aligned}
$$

$$
\begin{aligned}
\operatorname{Var}(Y) &= \frac{e^2 - e^{-2}}{4} - \frac{(e - e^{-1})^2}{4} \\
&= \frac{e^2 - e^{-2} - e^2 + 2 - e^{-2}}{4} \\
&= \frac{1 - e^{-2}}{2} \approx 0.4323.
\end{aligned}
$$

(Here $(e - e^{-1})^2 = e^2 - 2 + e^{-2}$.) With the density of question 1 you get the same: $E(Y) = \int_{1/e}^{e} y \cdot \frac{1}{2y}\,dy = \frac{e - e^{-1}}{2}$.

</details>

### Exercice 4 : densité de X²
topics: [continuous-random-variables, normal-law]

Soit $X$ une v.a.r. absolument continue et $Y = X^2$. Calculer une densité de $Y$ dans les cas suivants :

1. $X$ suit une loi uniforme sur $[-1, 1]$.
2. $X$ suit une loi normale de paramètres $m$ et $\sigma$.

<details><summary>Solution</summary>

**General step, for any $X$ with density $f_X$.** $Y = X^2 \ge 0$. For $y > 0$:

$$
\begin{aligned}
F_Y(y) &= P(X^2 \le y) \\
&= P(-\sqrt y \le X \le \sqrt y) \\
&= F_X(\sqrt y) - F_X(-\sqrt y).
\end{aligned}
$$

Differentiate (chain rule: $(\sqrt y)' = \frac{1}{2\sqrt y}$ and $(-\sqrt y)' = -\frac{1}{2\sqrt y}$):

$$
\begin{aligned}
f_Y(y) &= \frac{1}{2\sqrt y}f_X(\sqrt y) + \frac{1}{2\sqrt y}f_X(-\sqrt y) \\
&= \frac{f_X(\sqrt y) + f_X(-\sqrt y)}{2\sqrt y}, \quad y > 0
\end{aligned}
$$

and $f_Y(y) = 0$ for $y \le 0$.

**1. Uniform on $[-1, 1]$:** $f_X = \frac{1}{2}$ on $[-1, 1]$. For $0 < y \le 1$, both $\sqrt y$ and $-\sqrt y$ are in $[-1, 1]$:

$$
\begin{aligned}
f_Y(y) &= \frac{\frac{1}{2} + \frac{1}{2}}{2\sqrt y} \\
&= \frac{1}{2\sqrt y} \quad \text{on } ]0, 1]
\end{aligned}
$$

and 0 elsewhere (for $y > 1$, $\pm\sqrt y$ are outside $[-1,1]$). Directly: $F_Y(y) = P(-\sqrt y \le X \le \sqrt y) = \frac{2\sqrt y}{2} = \sqrt y$, whose derivative is $\frac{1}{2\sqrt y}$.

**2. Normal.** Reading used: "paramètres $m$ et $\sigma$" means mean $m$ and standard deviation $\sigma$, that is $\mathcal{N}(m, \sigma^2)$ as in the course. So $f_X(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\left(-\frac{(x-m)^2}{2\sigma^2}\right)$. For $y > 0$:

$$
\begin{aligned}
f_Y(y) &= \frac{A + B}{2\sigma\sqrt{2\pi y}}, \text{ with} \\
A &= \exp\left(-\frac{(\sqrt y - m)^2}{2\sigma^2}\right) \\
B &= \exp\left(-\frac{(\sqrt y + m)^2}{2\sigma^2}\right)
\end{aligned}
$$

and $f_Y(y) = 0$ for $y \le 0$. (For $-\sqrt y$: $(-\sqrt y - m)^2 = (\sqrt y + m)^2$.)

**Special case** $m = 0$, $\sigma = 1$: $f_Y(y) = \frac{1}{\sqrt{2\pi y}}e^{-y/2}$ for $y > 0$.

</details>

### Exercice 5 : minimum de deux exponentielles
topics: [continuous-random-variables]

Soient $X$ et $Y$ deux variables aléatoires indépendantes. $X$ suit la loi exponentielle de paramètre $\lambda$ ($\lambda > 0$) et $Y$ suit la loi exponentielle de paramètre $\mu$ ($\mu > 0$). Soit $U = \min(X, Y)$. Trouver la loi de $U$.

<details><summary>Solution</summary>

**Idea.** The minimum is bigger than $t$ exactly when **both** are bigger than $t$: $\{U > t\} = \{X > t\} \cap \{Y > t\}$.

**Steps.** For $t > 0$, by independence:

$$
\begin{aligned}
P(U > t) &= P(X > t)\,P(Y > t) \\
&= e^{-\lambda t} e^{-\mu t} \\
&= e^{-(\lambda + \mu)t}.
\end{aligned}
$$

So $F_U(t) = 1 - e^{-(\lambda+\mu)t}$ for $t > 0$, and $F_U(t) = 0$ for $t \le 0$ (both are positive, so $U > 0$). Differentiate: $f_U(t) = (\lambda + \mu)e^{-(\lambda+\mu)t}\,\mathbb{1}_{]0,+\infty[}(t)$.

**Conclusion.** $U \sim \mathcal{E}(\lambda + \mu)$, with mean $\frac{1}{\lambda + \mu}$.

(Reminder: $P(X > t) = 1 - F_X(t) = e^{-\lambda t}$ for $X \sim \mathcal{E}(\lambda)$.)

</details>

### Exercice 6 : lecture de la table N(0, 1)
topics: [normal-law]

Soit $X$ une variable aléatoire de loi normale $\mathcal{N}(0, 1)$. Calculer $P[X \le 1{,}62]$, $P[X \ge -0{,}52]$, $P[-1 < X < 1]$. Trouver $u$ tel que $P[X \le u] = 0{,}334$.

<details><summary>Solution</summary>

$\Phi$ is the distribution function of $\mathcal{N}(0,1)$, read in the table (row = units and first decimal, column = second decimal).

- $P(X \le 1.62) = \Phi(1.62)$: row 1.6, column 0.02, so **0.9474**.
- $P(X \ge -0.52) = 1 - \Phi(-0.52) = 1 - (1 - \Phi(0.52)) = \Phi(0.52) = $ **0.6985**. (By symmetry of the bell.)
- $P(-1 < X < 1) = \Phi(1) - \Phi(-1) = \Phi(1) - (1 - \Phi(1)) = 2\Phi(1) - 1 = 2 \times 0.8413 - 1 = $ **0.6826**.
- $\Phi(u) = 0.334 < 0.5$, so $u < 0$. Then $\Phi(-u) = 1 - 0.334 = 0.666$. In the table, $\Phi(0.43) = 0.6664$ is the closest. So $-u \approx 0.43$ and $u \approx$ **$-0.43$** (more precisely $-0.4289$).

</details>

### Exercice 7 : trouver la moyenne et l'écart-type
topics: [normal-law]

Soit $X$ une variable aléatoire gaussienne. On sait que $P[X \le 3] = 0{,}5517$ et $P[X \ge 7] = 0{,}0166$. Déterminer la moyenne et l'écart-type de $X$.

<details><summary>Solution</summary>

**Recipe "two chances give $m$ and $\sigma$".** Write $X \sim \mathcal{N}(m, \sigma^2)$ and $Z = \frac{X - m}{\sigma} \sim \mathcal{N}(0,1)$.

**First chance.** $P(X \le 3) = \Phi\left(\frac{3 - m}{\sigma}\right) = 0.5517$. In the table, $\Phi(0.13) = 0.5517$. So

$$
\frac{3 - m}{\sigma} = 0.13 \quad (1)
$$

**Second chance.** $P(X \ge 7) = 1 - \Phi\left(\frac{7 - m}{\sigma}\right) = 0.0166$, so $\Phi\left(\frac{7 - m}{\sigma}\right) = 0.9834$. In the table, $\Phi(2.13) = 0.9834$. So

$$
\frac{7 - m}{\sigma} = 2.13 \quad (2)
$$

**Solve.** Multiply by $\sigma$: $3 - m = 0.13\sigma$ and $7 - m = 2.13\sigma$. Subtract the first from the second: $4 = 2\sigma$, so $\sigma = 2$. Then $m = 3 - 0.13 \times 2 = 2.74$.

**Answer.** Mean $m = 2.74$, standard deviation $\sigma = 2$.

**Check.** $P(X \le 3) = \Phi(0.13) = 0.5517$ and $P(X \ge 7) = 1 - \Phi(2.13) = 0.0166$.

</details>

### Exercice 8 : le directeur et la secrétaire
topics: [normal-law, conditional-probability]

Dans ce problème, les durées des trajets sont supposées de loi normale.

1. Un directeur de société habite dans la ville A. Il part de chez lui à 8h45 et se rend en voiture à son bureau qui ouvre à 9h. La durée de son trajet est, en moyenne, de 13 minutes, avec un écart-type de 3 minutes. Quelle est la probabilité que le directeur arrive en retard ?
2. La secrétaire du directeur habite en A, elle va au bureau avec le train de 8h32 ; elle descend à la station B. Elle prend ensuite le bus qui part de B à 8h50 (sans attendre le train), pour aller de B à son bureau. La durée du trajet en train a pour moyenne 16 minutes, pour écart-type 2 minutes, et la durée du trajet en bus a pour moyenne 9 minutes et pour écart-type 1 minute. Les durées de trajet en train et en bus sont indépendantes. Quelle est la probabilité que la secrétaire arrive à l'heure ?
3. Quelle est la probabilité pour que le directeur ou la secrétaire (c'est-à-dire l'un au moins des deux) arrive à l'heure, les durées des trajets du directeur et de la secrétaire étant supposées indépendantes ?

<details><summary>Solution</summary>

**1.** $X$ = the director's trip in minutes, $X \sim \mathcal{N}(13, 3^2)$. He leaves at 8:45 and the office opens at 9:00, so he has 15 minutes. Late means $X > 15$.

$$
\begin{aligned}
P(X > 15) &= P\left(\frac{X - 13}{3} > \frac{15 - 13}{3}\right) \\
&= 1 - \Phi(0.67) \\
&= 1 - 0.7486 \\
&= 0.2514.
\end{aligned}
$$

($\frac{2}{3} = 0.666\ldots$ rounds to 0.67 in the table; with the exact value you get 0.2525.)

**2.** $T$ = train trip, $T \sim \mathcal{N}(16, 2^2)$. $B$ = bus trip, $B \sim \mathcal{N}(9, 1^2)$, independent.

She is on time when two things happen:

- She catches the bus. The train leaves at 8:32 and the bus at 8:50 without waiting: she needs $T \le 18$.
- The bus gets there by 9:00. It leaves at 8:50: she needs $B \le 10$.

$P(T \le 18) = \Phi\left(\frac{18 - 16}{2}\right) = \Phi(1) = 0.8413$ and $P(B \le 10) = \Phi\left(\frac{10 - 9}{1}\right) = \Phi(1) = 0.8413$.

By independence: $P(\text{on time}) = 0.8413 \times 0.8413 \approx 0.7078$.

**3.** $D$ = "the director is on time", $S$ = "the secretary is on time", independent. $P(D) = 1 - 0.2514 = 0.7486$ and $P(S) = 0.7078$.

$$
\begin{aligned}
P(D \cup S) &= P(D) + P(S) \\
&\quad - P(D)P(S) \\
&= 0.7486 + 0.7078 \\
&\quad - 0.7486 \times 0.7078 \\
&\approx 0.9265.
\end{aligned}
$$

Same with the complement: $1 - P(\bar D)P(\bar S) = 1 - 0.2514 \times 0.2922 \approx 0.9265$.

</details>

### Exercice 9 : densité a(9x − 3x²)
topics: [continuous-random-variables, maths-toolkit]

Soit $X$ une v.a. continue dont la densité est $f(x) = a(9x - 3x^2)$ pour $0 < x < 3$, et $0$ sinon.

1. Calculer la constante $a$.
2. Déterminer $P[X > 1]$ et $P[1/2 < X < 3/2]$.
3. Quelle est la fonction de répartition de $X$ ?
4. Calculer l'espérance et la variance de $X$.

<details><summary>Solution</summary>

**1. Recipe "find $a$".**

$$
\begin{aligned}
\int_0^3 a(9x - 3x^2)\,dx &= a\left[\frac{9x^2}{2} - x^3\right]_0^3 \\
&= a\left(\frac{81}{2} - 27\right) \\
&= a \cdot \frac{27}{2} \\
&= 1, \quad \text{so } a \\
&= \frac{2}{27}.
\end{aligned}
$$

(Also $9x - 3x^2 = 3x(3 - x) \ge 0$ on $]0,3[$: the density is not negative.)

**3 first (it makes 2 easy).** For $0 \le t \le 3$:

$$
\begin{aligned}
F(t) &= \frac{2}{27}\left[\frac{9x^2}{2} - x^3\right]_0^t \\
&= \frac{2}{27}\left(\frac{9t^2}{2} - t^3\right) \\
&= \frac{9t^2 - 2t^3}{27}.
\end{aligned}
$$

So $F(t) = 0$ for $t < 0$, $F(t) = \frac{9t^2 - 2t^3}{27}$ for $0 \le t \le 3$, and $F(t) = 1$ for $t > 3$.

**2.**

- $F(1) = \frac{9 - 2}{27} = \frac{7}{27}$, so $P(X > 1) = 1 - \frac{7}{27} = \frac{20}{27} \approx 0.741$.
- $F(\frac{3}{2}) = \frac{9 \cdot \frac{9}{4} - 2 \cdot \frac{27}{8}}{27} = \frac{\frac{81}{4} - \frac{27}{4}}{27} = \frac{54/4}{27} = \frac{1}{2}$ and $F(\frac{1}{2}) = \frac{\frac{9}{4} - \frac{2}{8}}{27} = \frac{2}{27}$.
- $P(\frac{1}{2} < X < \frac{3}{2}) = \frac{1}{2} - \frac{2}{27} = \frac{27 - 4}{54} = \frac{23}{54} \approx 0.426$.

**4.** The curve $3x(3-x)$ is symmetric around $x = \frac{3}{2}$, so expect $E(X) = \frac{3}{2}$. By the integral:

$$
\begin{aligned}
E(X) &= \frac{2}{27}\int_0^3 (9x^2 - 3x^3)\,dx \\
&= \frac{2}{27}\left[3x^3 - \frac{3x^4}{4}\right]_0^3 \\
&= \frac{2}{27}\left(81 - \frac{243}{4}\right) \\
&= \frac{2}{27} \cdot \frac{81}{4} \\
&= \frac{3}{2}.
\end{aligned}
$$

$$
\begin{aligned}
E(X^2) &= \frac{2}{27}\int_0^3 (9x^3 - 3x^4)\,dx \\
&= \frac{2}{27}\left[\frac{9x^4}{4} - \frac{3x^5}{5}\right]_0^3 \\
&= \frac{2}{27}\left(\frac{729}{4} - \frac{729}{5}\right) \\
&= \frac{2}{27} \cdot \frac{729}{20} \\
&= \frac{27}{10}.
\end{aligned}
$$

$V(X) = \frac{27}{10} - \frac{9}{4} = \frac{54 - 45}{20} = \frac{9}{20} = 0.45$.

</details>

### Exercice 10 : loi exponentielle E(1) et Y = 3X
topics: [continuous-random-variables]

Soit $X$ une v.a. de loi exponentielle $\mathcal{E}(1)$. Calculer $P[X \le 2]$ et $P[X > 0{,}5]$. Déterminer la densité de $Y = 3X$. De quelle loi s'agit-il ?

<details><summary>Solution</summary>

$f_X(x) = e^{-x}$ for $x > 0$, so $F_X(t) = 1 - e^{-t}$ for $t > 0$.

- $P(X \le 2) = 1 - e^{-2} \approx 0.8647$.
- $P(X > 0.5) = e^{-0.5} \approx 0.6065$.

**Density of $Y = 3X$.** $Y > 0$. For $y > 0$: $F_Y(y) = P(3X \le y) = P\left(X \le \frac{y}{3}\right) = 1 - e^{-y/3}$. Differentiate: $f_Y(y) = \frac{1}{3}e^{-y/3}$ for $y > 0$, and 0 otherwise.

**Law.** That is the exponential law $\mathcal{E}\left(\frac{1}{3}\right)$, with mean 3. Multiplying a lifetime by 3 divides the parameter by 3.

</details>
