---
id: pr-s4-2026
subject: probability
type: past-exam
kind: td
year: 2026
session: Série 4
duration_min: 180
lang: fr
source: ISIMM Inf L2, Série N°4 "Loi de couple, lois marginales" 2026/2027, teacher Haifa Ben Fredj (questions from blur's photos of the printed sheet). Solutions written for this app, every answer checked with sympy and a simulation.
---

## Terms

couple :: pair of random variables
loi conjointe :: joint law (joint table or joint density)
lois marginales :: marginal laws
densité conjointe :: joint density
indépendantes :: independent
contre-exemple :: counterexample
covariance :: covariance
lancer de deux dés :: roll of two dice
équilibré :: fair
uniformément distribué :: uniformly distributed
cardinal :: number of elements
transformation de couple :: change of variables for a pair

### Exercice 0.1 : lancer de deux dés
topics: [random-vectors]

On lance deux dés équilibrés. Soit $X$ le résultat du premier dé et $Y$ celui du second.

1. Donner la loi conjointe du couple $(X, Y)$.
2. En déduire les lois marginales de $X$ et de $Y$.
3. Calculer $P(X = Y)$, $P(X + Y = 7)$ et $P(X \le 3, Y \ge 4)$.
4. Les variables $X$ et $Y$ sont-elles indépendantes ? Justifier.

<details><summary>Solution</summary>

**1.** The 36 outcomes $(i, j)$, $i, j \in \{1, \dots, 6\}$, are equally likely: $P(X = i, Y = j) = \frac{1}{36}$ for every $i, j$. The joint table is a $6 \times 6$ table with $\frac{1}{36}$ in each cell.

**2.** Row totals: $P(X = i) = \sum_{j=1}^6 \frac{1}{36} = \frac{6}{36} = \frac{1}{6}$ for each $i$. Column totals: $P(Y = j) = \frac{1}{6}$. Both are uniform on $\{1, \dots, 6\}$.

**3.** Count the cells, then divide by 36.

- $X = Y$: the diagonal $(1,1), \dots, (6,6)$, 6 cells, so $\frac{6}{36} = \frac{1}{6}$.
- $X + Y = 7$: $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$, 6 cells, so $\frac{1}{6}$.
- $X \le 3$ and $Y \ge 4$: 3 choices for $X$ times 3 for $Y$, 9 cells, so $\frac{9}{36} = \frac{1}{4}$.

**4.** Yes: every cell equals the product of its totals, $\frac{1}{36} = \frac{1}{6} \times \frac{1}{6}$. (The two dice do not influence each other.)

</details>

### Exercice 0.2 : loi conjointe donnée par un tableau
topics: [random-vectors]

Soit $(X, Y)$ un couple discret dont la loi conjointe est donnée par le tableau suivant :

| $X \backslash Y$ | $-1$ | $0$ | $1$ |
| --- | --- | --- | --- |
| $0$ | $1/8$ | $1/8$ | $1/8$ |
| $1$ | $1/8$ | $1/8$ | $1/8$ |
| $2$ | $0$ | $1/8$ | $1/8$ |

1. Vérifier que la somme des probabilités vaut 1.
2. Déterminer les lois marginales de $X$ et de $Y$.
3. Calculer $P(X = 1)$, $P(Y = 0)$, $P(X = 1, Y = 0)$.
4. $X$ et $Y$ sont-elles indépendantes ? Justifier par un contre-exemple si nécessaire.

<details><summary>Solution</summary>

**Reading.** On the photo, the cell $(X = 1, Y = -1)$ was corrected by hand to $\frac{1}{8}$. With $\frac{1}{8}$ the table sums to 1 (question 1), so that is the value used.

**1.** Eight cells hold $\frac{1}{8}$ and one holds 0: $8 \times \frac{1}{8} + 0 = 1$.

**2.** Add each row, then each column.

| $x$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| $P(X = x)$ | $\frac{3}{8}$ | $\frac{3}{8}$ | $\frac{2}{8} = \frac{1}{4}$ |

| $y$ | $-1$ | 0 | 1 |
| --- | --- | --- | --- |
| $P(Y = y)$ | $\frac{2}{8} = \frac{1}{4}$ | $\frac{3}{8}$ | $\frac{3}{8}$ |

Check: $\frac{3}{8} + \frac{3}{8} + \frac{2}{8} = 1$ and $\frac{2}{8} + \frac{3}{8} + \frac{3}{8} = 1$.

**3.** $P(X = 1) = \frac{3}{8}$, $P(Y = 0) = \frac{3}{8}$, $P(X = 1, Y = 0) = \frac{1}{8}$ (read in the table).

**4.** Independence would need $P(X = 1, Y = 0) = P(X = 1)P(Y = 0)$. But $\frac{1}{8} = \frac{8}{64} \ne \frac{3}{8} \times \frac{3}{8} = \frac{9}{64}$. So $X$ and $Y$ are **not** independent. An even quicker counterexample: $P(X = 2, Y = -1) = 0$ while $P(X = 2)P(Y = -1) = \frac{1}{4} \times \frac{1}{4} = \frac{1}{16} \ne 0$.

</details>

### Exercice 0.3 : loi uniforme sur un ensemble fini
topics: [random-vectors, maths-toolkit]

Soit $n \ge 2$. On considère le couple $(X, Y)$ uniformément distribué sur l'ensemble $E = \{(i, j) \in \{1, \dots, n\}^2 : i + j \le n\}$.

1. Déterminer le cardinal de $E$ et donner la loi conjointe de $(X, Y)$.
2. Calculer les lois marginales de $X$ et de $Y$.
3. $X$ et $Y$ sont-elles indépendantes ? Justifier.

<details><summary>Solution</summary>

**Picture.** Points with whole coordinates, $i \ge 1$, $j \ge 1$, below the line $i + j = n$. For $n = 4$: $(1,1), (1,2), (1,3), (2,1), (2,2), (3,1)$, so 6 points.

**1.** Count row by row. For a fixed $i$, $j$ goes from 1 to $n - i$: that is $n - i$ points (and $i$ can go from 1 to $n - 1$). So

$$
\begin{aligned}
|E| &= \sum_{i=1}^{n-1}(n - i) \\
&= (n-1) + (n-2) + \dots + 1 \\
&= \frac{(n-1)n}{2}.
\end{aligned}
$$

(Sum $1 + \dots + m = \frac{m(m+1)}{2}$ with $m = n - 1$.) For $n = 4$: $\frac{3 \times 4}{2} = 6$, as on the picture.

Uniform means every point has the same chance:

$$
P(X = i, Y = j) = \frac{2}{n(n-1)}
$$

for $(i, j) \in E$, and 0 for $(i, j)$ outside $E$.

**2.** $P(X = i)$ = (number of points in row $i$) $\times \frac{2}{n(n-1)}$:

$$
P(X = i) = \frac{2(n - i)}{n(n-1)}
$$

for $i = 1, \dots, n - 1$. The set $E$ is symmetric in $i$ and $j$, so $P(Y = j) = \frac{2(n - j)}{n(n-1)}$, $j = 1, \dots, n - 1$.

Check: $\sum_{i=1}^{n-1} \frac{2(n-i)}{n(n-1)} = \frac{2}{n(n-1)} \cdot \frac{n(n-1)}{2} = 1$.

**3.** For $n \ge 3$: take $i = j = n - 1$. Then $i + j = 2n - 2 > n$, so $(n-1, n-1) \notin E$ and $P(X = n-1, Y = n-1) = 0$. But $P(X = n-1) = P(Y = n-1) = \frac{2}{n(n-1)} > 0$, so their product is not 0. **Not independent.**

For $n = 2$: $E = \{(1,1)\}$, so $X = Y = 1$ always. Constant variables are independent: $P(X = 1, Y = 1) = 1 = 1 \times 1$. So the answer is "independent only when $n = 2$".

</details>

### Exercice 0.4 : densité sur un triangle
topics: [continuous-pairs]

Soit $(X, Y)$ de densité conjointe $f_{X,Y}(x, y) = c\,\mathbb{1}_{0 \le y \le x \le 1}$.

1. Déterminer la constante $c$.
2. Calculer les densités marginales $f_X$ et $f_Y$.
3. Calculer $P(X \le 1/2)$, $P(Y \ge 1/2)$ et $P(X + Y \le 1)$.
4. $X$ et $Y$ sont-elles indépendantes ? Justifier.

<details><summary>Solution</summary>

**Picture.** The domain is the triangle with corners $(0,0)$, $(1,0)$, $(1,1)$: below the line $y = x$, above $y = 0$, left of $x = 1$.

**1.** The density is constant, so $c \times$ area $= 1$. Area $= \frac{1 \times 1}{2} = \frac{1}{2}$, so $c = 2$. With integrals: $\int_0^1 \int_0^x c\,dy\,dx = \int_0^1 c\,x\,dx = \frac{c}{2} = 1$.

**2.** Fix $x \in [0, 1]$: on the vertical line, $y$ goes from 0 to $x$.

$$
\begin{aligned}
f_X(x) &= \int_0^x 2\,dy \\
&= 2x \quad \text{for } x \in [0, 1]
\end{aligned}
$$

and 0 otherwise. Fix $y \in [0, 1]$: on the horizontal line, $x$ goes from $y$ to 1.

$$
\begin{aligned}
f_Y(y) &= \int_y^1 2\,dx \\
&= 2(1 - y) \quad \text{for } y \in [0, 1]
\end{aligned}
$$

and 0 otherwise.

**3.**

- $P(X \le \frac{1}{2}) = \int_0^{1/2} 2x\,dx = \left[x^2\right]_0^{1/2} = \frac{1}{4}$.
- $P(Y \ge \frac{1}{2}) = \int_{1/2}^1 2(1 - y)\,dy = \left[2y - y^2\right]_{1/2}^1 = (2 - 1) - \left(1 - \frac{1}{4}\right) = \frac{1}{4}$.
- $P(X + Y \le 1)$: inside the triangle, below the line $x + y = 1$. That is the small triangle $(0,0)$, $(1,0)$, $(\frac{1}{2}, \frac{1}{2})$, of area $\frac{1 \times \frac{1}{2}}{2} = \frac{1}{4}$. So $P = 2 \times \frac{1}{4} = \frac{1}{2}$. With integrals: $y$ from 0 to $\frac{1}{2}$, $x$ from $y$ to $1 - y$: $\int_0^{1/2} 2(1 - 2y)\,dy = \left[2y - 2y^2\right]_0^{1/2} = 1 - \frac{1}{2} = \frac{1}{2}$.

**4.** The domain is a triangle, not a rectangle. Counterexample: at $(x, y) = (0.2, 0.5)$, $y > x$ so $f_{X,Y}(0.2, 0.5) = 0$, but $f_X(0.2) f_Y(0.5) = 0.4 \times 1 = 0.4 \ne 0$. **Not independent.** (Knowing $X = x$ forces $Y \le x$.)

</details>

### Exercice 0.5 : densité sur un rectangle
topics: [continuous-pairs]

Soit $(X, Y)$ de densité conjointe $f_{X,Y}(x, y) = k\,xy\,\mathbb{1}_{[0,1]}(x)\,\mathbb{1}_{[0,2]}(y)$.

1. Déterminer $k$.
2. Calculer les densités marginales $f_X$ et $f_Y$.
3. Calculer $E(X)$, $E(Y)$, $E(XY)$ et $\operatorname{Cov}(X, Y)$.
4. $X$ et $Y$ sont-elles indépendantes ?

<details><summary>Solution</summary>

**1.** Total volume on the rectangle $[0,1] \times [0,2]$:

$$
\begin{aligned}
\int_0^1 \!\! \int_0^2 k\,xy\,dy\,dx &= \int_0^1 k\,x\left[\frac{y^2}{2}\right]_0^2 dx \\
&= \int_0^1 2k\,x\,dx \\
&= 2k\left[\frac{x^2}{2}\right]_0^1 \\
&= k.
\end{aligned}
$$

So $k = 1$ (and $xy \ge 0$ there).

**2.** $f_X(x) = \int_0^2 xy\,dy = x \cdot 2 = 2x$ on $[0,1]$, 0 otherwise. $f_Y(y) = \int_0^1 xy\,dx = y \cdot \frac{1}{2} = \frac{y}{2}$ on $[0,2]$, 0 otherwise.

**3.**

- $E(X) = \int_0^1 x \cdot 2x\,dx = 2\left[\frac{x^3}{3}\right]_0^1 = \frac{2}{3}$.
- $E(Y) = \int_0^2 y \cdot \frac{y}{2}\,dy = \frac{1}{2}\left[\frac{y^3}{3}\right]_0^2 = \frac{8}{6} = \frac{4}{3}$.
- $E(XY) = \int_0^1 \int_0^2 xy \cdot xy\,dy\,dx = \left(\int_0^1 x^2\,dx\right)\left(\int_0^2 y^2\,dy\right) = \frac{1}{3} \times \frac{8}{3} = \frac{8}{9}$.
- $\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y) = \frac{8}{9} - \frac{2}{3} \times \frac{4}{3} = \frac{8}{9} - \frac{8}{9} = 0$.

**4.** Yes. The domain is a rectangle and $f_X(x) f_Y(y) = 2x \cdot \frac{y}{2} = xy = f_{X,Y}(x, y)$ for every $(x,y)$. That fits $\operatorname{Cov} = 0$.

</details>

### Exercice 0.6 : indépendance et espérance
topics: [expectation-variance, continuous-pairs]

Soient $X$ et $Y$ deux variables aléatoires indépendantes avec $E(X) = 2$, $E(Y) = 3$, $V(X) = 1$ et $V(Y) = 4$.

1. Calculer $E(XY)$, $E(X + Y)$ et $E(X^2Y)$.
2. Calculer $V(X + Y)$ et $V(X - Y)$.
3. Calculer $\operatorname{Cov}(X, Y)$ et $\operatorname{Cov}(X + Y, X - Y)$.

<details><summary>Solution</summary>

**1.**

- Independence: $E(XY) = E(X)E(Y) = 2 \times 3 = 6$.
- Linearity (always true): $E(X + Y) = 2 + 3 = 5$.
- $E(X^2) = V(X) + E(X)^2 = 1 + 4 = 5$. $X^2$ and $Y$ are still independent, so $E(X^2Y) = E(X^2)E(Y) = 5 \times 3 = 15$.

**2.** For independent variables, variances add, even for a difference (because $V(-Y) = (-1)^2V(Y) = V(Y)$):

- $V(X + Y) = 1 + 4 = 5$.
- $V(X - Y) = 1 + 4 = 5$.

**3.**

- Independent, so $\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y) = 6 - 6 = 0$.
- Expand like a product: $\operatorname{Cov}(X+Y, X-Y) = \operatorname{Cov}(X,X) - \operatorname{Cov}(X,Y) + \operatorname{Cov}(Y,X) - \operatorname{Cov}(Y,Y) = V(X) - V(Y) = 1 - 4 = -3$.

</details>

### Exercice 0.7 : covariance nulle sans indépendance
topics: [random-vectors, expectation-variance]

Soit $X$ de loi uniforme sur $\{-1, 0, 1\}$ et soit $Y = X^2$.

1. Donner la loi conjointe de $(X, Y)$.
2. Calculer $\operatorname{Cov}(X, Y)$.
3. $X$ et $Y$ sont-elles indépendantes ? Conclure.

<details><summary>Solution</summary>

**1.** $X$ takes $-1, 0, 1$ with chance $\frac{1}{3}$ each, and $Y = X^2$ takes $1, 0, 1$.

| $X \backslash Y$ | 0 | 1 | $P(X = x)$ |
| --- | --- | --- | --- |
| $-1$ | 0 | $\frac{1}{3}$ | $\frac{1}{3}$ |
| $0$ | $\frac{1}{3}$ | 0 | $\frac{1}{3}$ |
| $1$ | 0 | $\frac{1}{3}$ | $\frac{1}{3}$ |
| $P(Y = y)$ | $\frac{1}{3}$ | $\frac{2}{3}$ | 1 |

**2.** $E(X) = \frac{-1 + 0 + 1}{3} = 0$. $XY = X^3$, so $E(XY) = \frac{(-1)^3 + 0 + 1^3}{3} = 0$. So $\operatorname{Cov}(X,Y) = 0 - 0 \times E(Y) = 0$.

**3.** $P(X = 0, Y = 1) = 0$ but $P(X = 0)P(Y = 1) = \frac{1}{3} \times \frac{2}{3} = \frac{2}{9} \ne 0$. **Not independent**: $Y$ is even a function of $X$.

**Conclusion.** A covariance of 0 does not imply independence. Covariance only measures a **linear** link; here the link is a square.

</details>

### Exercice 0.8 : somme de variables indépendantes
topics: [continuous-pairs, continuous-random-variables]

Soient $X$ et $Y$ deux variables aléatoires indépendantes de loi exponentielle de paramètre $\lambda > 0$.

1. Rappeler la densité de $X$ et de $Y$.
2. Déterminer la densité de $X + Y$.
3. Calculer $E(X + Y)$ et $V(X + Y)$.

<details><summary>Solution</summary>

**1.** $f_X(x) = \lambda e^{-\lambda x}\,\mathbb{1}_{]0,+\infty[}(x)$, and the same for $Y$.

**2. Recipe "density of a sum" (convolution).** $S = X + Y$:

$$
f_S(s) = \int_{\mathbb{R}} f_X(x)\,f_Y(s - x)\,dx.
$$

Both factors are non-zero when $x > 0$ and $s - x > 0$, that is $0 < x < s$. This needs $s > 0$; for $s \le 0$, $f_S(s) = 0$. For $s > 0$:

$$
\begin{aligned}
f_S(s) &= \int_0^s \lambda e^{-\lambda x}\,\lambda e^{-\lambda(s - x)}\,dx \\
&= \int_0^s \lambda^2 e^{-\lambda x - \lambda s + \lambda x}\,dx \\
&= \lambda^2 e^{-\lambda s}\int_0^s dx \\
&= \lambda^2\,s\,e^{-\lambda s}.
\end{aligned}
$$

So $f_{X+Y}(s) = \lambda^2\,s\,e^{-\lambda s}\,\mathbb{1}_{]0,+\infty[}(s)$ (a Gamma law with parameters 2 and $\lambda$).

**Check.** With $t = \lambda s$: $\int_0^\infty \lambda^2 s e^{-\lambda s}ds = \int_0^\infty t e^{-t}dt = 1$.

**3.** $E(X + Y) = \frac{1}{\lambda} + \frac{1}{\lambda} = \frac{2}{\lambda}$. Independent, so $V(X + Y) = \frac{1}{\lambda^2} + \frac{1}{\lambda^2} = \frac{2}{\lambda^2}$.

</details>

### Exercice 0.9 : transformation de couple
topics: [continuous-pairs]

Soient $X$ et $Y$ deux variables aléatoires indépendantes de loi uniforme sur $[0, 1]$. On pose $U = X + Y$, $V = X - Y$.

1. Déterminer la loi conjointe de $(U, V)$.
2. En déduire les lois marginales de $U$ et de $V$.
3. $U$ et $V$ sont-elles indépendantes ?

<details><summary>Solution</summary>

**Start.** Independent and uniform: $f_{X,Y}(x, y) = 1 \cdot 1 = 1$ on the square $[0,1]^2$, 0 outside.

**1. Recipe "transforming a pair".**

1. Solve: adding $U + V = 2X$ and subtracting $U - V = 2Y$ give $x = \frac{u+v}{2}$ and $y = \frac{u-v}{2}$.
2. Jacobian: $J = \det\begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & -\frac{1}{2} \end{pmatrix} = -\frac{1}{4} - \frac{1}{4} = -\frac{1}{2}$, so $|J| = \frac{1}{2}$.
3. $f_{U,V}(u, v) = f_{X,Y}\left(\frac{u+v}{2}, \frac{u-v}{2}\right) \cdot \frac{1}{2} = \frac{1}{2}$ on the new domain.
4. Domain: $0 \le \frac{u+v}{2} \le 1$ and $0 \le \frac{u-v}{2} \le 1$, that is $|v| \le u$ and $|v| \le 2 - u$.

So $(U, V)$ is uniform on the tilted square with corners $(0,0)$, $(1,1)$, $(2,0)$, $(1,-1)$: $f_{U,V}(u,v) = \frac{1}{2}\,\mathbb{1}_{|v| \le \min(u, 2-u)}$. Its area is 2, consistent with the density $\frac{1}{2}$.

**2.** Fix $u$: $v$ goes from $-\min(u, 2-u)$ to $\min(u, 2-u)$.

$$
\begin{aligned}
f_U(u) &= \int \tfrac{1}{2}\,dv = \min(u, 2 - u) \\
&= \begin{cases} u & 0 \le u \le 1 \\ 2 - u & 1 \le u \le 2 \\ 0 & \text{otherwise} \end{cases}
\end{aligned}
$$

Fix $v \in [-1, 1]$: $u$ goes from $|v|$ to $2 - |v|$.

$$
\begin{aligned}
f_V(v) &= \frac{1}{2}\big((2 - |v|) - |v|\big) \\
&= 1 - |v| \quad \text{on } [-1, 1]
\end{aligned}
$$

and 0 otherwise. Both are "tent" densities. Check: $\int_0^1 u\,du + \int_1^2 (2-u)\,du = \frac{1}{2} + \frac{1}{2} = 1$.

**3.** No. The domain is a tilted square, not a rectangle. At $(u, v) = (0.1, 0.9)$: $|v| > u$, so $f_{U,V} = 0$, but $f_U(0.1)f_V(0.9) = 0.1 \times 0.1 = 0.01 \ne 0$.

Remark: $\operatorname{Cov}(U, V) = V(X) - V(Y) = 0$. Again zero covariance without independence.

</details>
