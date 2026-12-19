---
id: pr-s4-2026
subject: probability
type: past-exam
kind: td
year: 2026
session: Série 4
duration_min: 180
lang: fr
source: ISIMM Inf L2, Série N°4 « Loi de couple, lois marginales » 2026/2027, cours de Haifa Ben Fredj (énoncés tirés des photos de blur de la feuille imprimée). Corrigés rédigés pour cette appli, chaque réponse vérifiée avec sympy et une simulation.
---

### Exercice 0.1 : lancer de deux dés
topics: [random-vectors]

On lance deux dés équilibrés. Soit $X$ le résultat du premier dé et $Y$ celui du second.

1. Donner la loi conjointe du couple $(X, Y)$.
2. En déduire les lois marginales de $X$ et de $Y$.
3. Calculer $P(X = Y)$, $P(X + Y = 7)$ et $P(X \le 3, Y \ge 4)$.
4. Les variables $X$ et $Y$ sont-elles indépendantes ? Justifier.

<details><summary>Corrigé</summary>

**1.** Les 36 issues $(i, j)$, $i, j \in \{1, \dots, 6\}$, sont équiprobables : $P(X = i, Y = j) = \frac{1}{36}$ pour tous $i, j$. La loi conjointe est un tableau $6 \times 6$ avec $\frac{1}{36}$ dans chaque case.

**2.** Totaux des lignes : $P(X = i) = \sum_{j=1}^6 \frac{1}{36} = \frac{6}{36} = \frac{1}{6}$ pour chaque $i$. Totaux des colonnes : $P(Y = j) = \frac{1}{6}$. Les deux lois marginales sont uniformes sur $\{1, \dots, 6\}$.

**3.** Tu comptes les cases, puis tu divises par 36.

- $X = Y$ : la diagonale $(1,1), \dots, (6,6)$, 6 cases, donc $\frac{6}{36} = \frac{1}{6}$.
- $X + Y = 7$ : $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$, 6 cases, donc $\frac{1}{6}$.
- $X \le 3$ et $Y \ge 4$ : 3 choix pour $X$ fois 3 pour $Y$, 9 cases, donc $\frac{9}{36} = \frac{1}{4}$.

**4.** Oui : chaque case vaut le produit de ses totaux, $\frac{1}{36} = \frac{1}{6} \times \frac{1}{6}$. (Les deux dés ne s'influencent pas.)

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

<details><summary>Corrigé</summary>

**Lecture.** Sur la photo, la case $(X = 1, Y = -1)$ a été corrigée à la main en $\frac{1}{8}$. Avec $\frac{1}{8}$, le tableau a une somme de 1 (question 1) : c'est donc cette valeur qu'on utilise.

**1.** Huit cases valent $\frac{1}{8}$ et une vaut 0 : $8 \times \frac{1}{8} + 0 = 1$.

**2.** Tu additionnes chaque ligne, puis chaque colonne.

| $x$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| $P(X = x)$ | $\frac{3}{8}$ | $\frac{3}{8}$ | $\frac{2}{8} = \frac{1}{4}$ |

| $y$ | $-1$ | 0 | 1 |
| --- | --- | --- | --- |
| $P(Y = y)$ | $\frac{2}{8} = \frac{1}{4}$ | $\frac{3}{8}$ | $\frac{3}{8}$ |

**Vérification.** $\frac{3}{8} + \frac{3}{8} + \frac{2}{8} = 1$ et $\frac{2}{8} + \frac{3}{8} + \frac{3}{8} = 1$.

**3.** $P(X = 1) = \frac{3}{8}$, $P(Y = 0) = \frac{3}{8}$, $P(X = 1, Y = 0) = \frac{1}{8}$ (lu dans le tableau).

**4.** Pour l'indépendance, il faudrait $P(X = 1, Y = 0) = P(X = 1)P(Y = 0)$. Or $\frac{1}{8} = \frac{8}{64} \ne \frac{3}{8} \times \frac{3}{8} = \frac{9}{64}$. Donc $X$ et $Y$ ne sont **pas** indépendantes. Un contre-exemple encore plus rapide : $P(X = 2, Y = -1) = 0$ alors que $P(X = 2)P(Y = -1) = \frac{1}{4} \times \frac{1}{4} = \frac{1}{16} \ne 0$.

</details>

### Exercice 0.3 : loi uniforme sur un ensemble fini
topics: [random-vectors, maths-toolkit]

Soit $n \ge 2$. On considère le couple $(X, Y)$ uniformément distribué sur l'ensemble $E = \{(i, j) \in \{1, \dots, n\}^2 : i + j \le n\}$.

1. Déterminer le cardinal de $E$ et donner la loi conjointe de $(X, Y)$.
2. Calculer les lois marginales de $X$ et de $Y$.
3. $X$ et $Y$ sont-elles indépendantes ? Justifier.

<details><summary>Corrigé</summary>

**Dessin.** Ce sont les points à coordonnées entières, $i \ge 1$, $j \ge 1$, sous la droite $i + j = n$. Pour $n = 4$ : $(1,1), (1,2), (1,3), (2,1), (2,2), (3,1)$, donc 6 points.

**1.** Tu comptes ligne par ligne. Pour un $i$ fixé, $j$ va de 1 à $n - i$ : ça fait $n - i$ points (et $i$ va de 1 à $n - 1$). Donc

$$
\begin{aligned}
|E| &= \sum_{i=1}^{n-1}(n - i) \\
&= (n-1) + (n-2) + \dots + 1 \\
&= \frac{(n-1)n}{2}.
\end{aligned}
$$

(Somme $1 + \dots + m = \frac{m(m+1)}{2}$ avec $m = n - 1$.) Pour $n = 4$ : $\frac{3 \times 4}{2} = 6$, comme sur le dessin.

Uniforme veut dire que chaque point a la même probabilité :

$$
P(X = i, Y = j) = \frac{2}{n(n-1)}
$$

pour $(i, j) \in E$, et 0 pour $(i, j)$ hors de $E$.

**2.** $P(X = i)$ = (nombre de points de la ligne $i$) $\times \frac{2}{n(n-1)}$ :

$$
P(X = i) = \frac{2(n - i)}{n(n-1)}
$$

pour $i = 1, \dots, n - 1$. L'ensemble $E$ est symétrique en $i$ et $j$, donc $P(Y = j) = \frac{2(n - j)}{n(n-1)}$, $j = 1, \dots, n - 1$.

**Vérification.** $\sum_{i=1}^{n-1} \frac{2(n-i)}{n(n-1)} = \frac{2}{n(n-1)} \cdot \frac{n(n-1)}{2} = 1$.

**3.** Pour $n \ge 3$ : prends $i = j = n - 1$. Alors $i + j = 2n - 2 > n$, donc $(n-1, n-1) \notin E$ et $P(X = n-1, Y = n-1) = 0$. Mais $P(X = n-1) = P(Y = n-1) = \frac{2}{n(n-1)} > 0$, donc leur produit n'est pas nul. **Pas indépendantes.**

Pour $n = 2$ : $E = \{(1,1)\}$, donc $X = Y = 1$ toujours. Des variables constantes sont indépendantes : $P(X = 1, Y = 1) = 1 = 1 \times 1$. La réponse est donc « indépendantes seulement quand $n = 2$ ».

</details>

### Exercice 0.4 : densité sur un triangle
topics: [continuous-pairs]

Soit $(X, Y)$ de densité conjointe $f_{X,Y}(x, y) = c\,\mathbb{1}_{0 \le y \le x \le 1}$.

1. Déterminer la constante $c$.
2. Calculer les densités marginales $f_X$ et $f_Y$.
3. Calculer $P(X \le 1/2)$, $P(Y \ge 1/2)$ et $P(X + Y \le 1)$.
4. $X$ et $Y$ sont-elles indépendantes ? Justifier.

<details><summary>Corrigé</summary>

**Dessin.** Le domaine est le triangle de sommets $(0,0)$, $(1,0)$, $(1,1)$ : sous la droite $y = x$, au-dessus de $y = 0$, à gauche de $x = 1$.

**1.** La densité est constante, donc $c \times$ aire $= 1$. Aire $= \frac{1 \times 1}{2} = \frac{1}{2}$, donc $c = 2$. Avec les intégrales : $\int_0^1 \int_0^x c\,dy\,dx = \int_0^1 c\,x\,dx = \frac{c}{2} = 1$.

**2.** Fixe $x \in [0, 1]$ : sur la verticale, $y$ va de 0 à $x$.

$$
\begin{aligned}
f_X(x) &= \int_0^x 2\,dy \\
&= 2x \quad \text{pour } x \in [0, 1]
\end{aligned}
$$

et 0 sinon. Fixe $y \in [0, 1]$ : sur l'horizontale, $x$ va de $y$ à 1.

$$
\begin{aligned}
f_Y(y) &= \int_y^1 2\,dx \\
&= 2(1 - y) \quad \text{pour } y \in [0, 1]
\end{aligned}
$$

et 0 sinon.

**3.**

- $P(X \le \frac{1}{2}) = \int_0^{1/2} 2x\,dx = \left[x^2\right]_0^{1/2} = \frac{1}{4}$.
- $P(Y \ge \frac{1}{2}) = \int_{1/2}^1 2(1 - y)\,dy = \left[2y - y^2\right]_{1/2}^1 = (2 - 1) - \left(1 - \frac{1}{4}\right) = \frac{1}{4}$.
- $P(X + Y \le 1)$ : dans le triangle, sous la droite $x + y = 1$. C'est le petit triangle $(0,0)$, $(1,0)$, $(\frac{1}{2}, \frac{1}{2})$, d'aire $\frac{1 \times \frac{1}{2}}{2} = \frac{1}{4}$. Donc $P = 2 \times \frac{1}{4} = \frac{1}{2}$. Avec les intégrales : $y$ de 0 à $\frac{1}{2}$, $x$ de $y$ à $1 - y$ : $\int_0^{1/2} 2(1 - 2y)\,dy = \left[2y - 2y^2\right]_0^{1/2} = 1 - \frac{1}{2} = \frac{1}{2}$.

**4.** Le domaine est un triangle, pas un rectangle. Contre-exemple : en $(x, y) = (0.2, 0.5)$, $y > x$ donc $f_{X,Y}(0.2, 0.5) = 0$, mais $f_X(0.2) f_Y(0.5) = 0.4 \times 1 = 0.4 \ne 0$. **Pas indépendantes.** (Savoir que $X = x$ force $Y \le x$.)

</details>

### Exercice 0.5 : densité sur un rectangle
topics: [continuous-pairs]

Soit $(X, Y)$ de densité conjointe $f_{X,Y}(x, y) = k\,xy\,\mathbb{1}_{[0,1]}(x)\,\mathbb{1}_{[0,2]}(y)$.

1. Déterminer $k$.
2. Calculer les densités marginales $f_X$ et $f_Y$.
3. Calculer $E(X)$, $E(Y)$, $E(XY)$ et $\operatorname{Cov}(X, Y)$.
4. $X$ et $Y$ sont-elles indépendantes ?

<details><summary>Corrigé</summary>

**1.** Volume total sur le rectangle $[0,1] \times [0,2]$ :

$$
\begin{aligned}
\int_0^1 \!\! \int_0^2 k\,xy\,dy\,dx &= \int_0^1 k\,x\left[\frac{y^2}{2}\right]_0^2 dx \\
&= \int_0^1 2k\,x\,dx \\
&= 2k\left[\frac{x^2}{2}\right]_0^1 \\
&= k.
\end{aligned}
$$

Donc $k = 1$ (et $xy \ge 0$ sur ce domaine).

**2.** $f_X(x) = \int_0^2 xy\,dy = x \cdot 2 = 2x$ sur $[0,1]$, 0 sinon. $f_Y(y) = \int_0^1 xy\,dx = y \cdot \frac{1}{2} = \frac{y}{2}$ sur $[0,2]$, 0 sinon.

**3.**

- $E(X) = \int_0^1 x \cdot 2x\,dx = 2\left[\frac{x^3}{3}\right]_0^1 = \frac{2}{3}$.
- $E(Y) = \int_0^2 y \cdot \frac{y}{2}\,dy = \frac{1}{2}\left[\frac{y^3}{3}\right]_0^2 = \frac{8}{6} = \frac{4}{3}$.
- $E(XY) = \int_0^1 \int_0^2 xy \cdot xy\,dy\,dx = \left(\int_0^1 x^2\,dx\right)\left(\int_0^2 y^2\,dy\right) = \frac{1}{3} \times \frac{8}{3} = \frac{8}{9}$.
- $\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y) = \frac{8}{9} - \frac{2}{3} \times \frac{4}{3} = \frac{8}{9} - \frac{8}{9} = 0$.

**4.** Oui. Le domaine est un rectangle et $f_X(x) f_Y(y) = 2x \cdot \frac{y}{2} = xy = f_{X,Y}(x, y)$ pour tout $(x,y)$. C'est cohérent avec $\operatorname{Cov} = 0$.

</details>

### Exercice 0.6 : indépendance et espérance
topics: [expectation-variance, continuous-pairs]

Soient $X$ et $Y$ deux variables aléatoires indépendantes avec $E(X) = 2$, $E(Y) = 3$, $V(X) = 1$ et $V(Y) = 4$.

1. Calculer $E(XY)$, $E(X + Y)$ et $E(X^2Y)$.
2. Calculer $V(X + Y)$ et $V(X - Y)$.
3. Calculer $\operatorname{Cov}(X, Y)$ et $\operatorname{Cov}(X + Y, X - Y)$.

<details><summary>Corrigé</summary>

**1.**

- Indépendance : $E(XY) = E(X)E(Y) = 2 \times 3 = 6$.
- Linéarité (toujours vraie) : $E(X + Y) = 2 + 3 = 5$.
- $E(X^2) = V(X) + E(X)^2 = 1 + 4 = 5$. $X^2$ et $Y$ restent indépendantes, donc $E(X^2Y) = E(X^2)E(Y) = 5 \times 3 = 15$.

**2.** Pour des variables indépendantes, les variances s'additionnent, même pour une différence (car $V(-Y) = (-1)^2V(Y) = V(Y)$) :

- $V(X + Y) = 1 + 4 = 5$.
- $V(X - Y) = 1 + 4 = 5$.

**3.**

- Indépendantes, donc $\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y) = 6 - 6 = 0$.
- Tu développes comme un produit : $\operatorname{Cov}(X+Y, X-Y) = \operatorname{Cov}(X,X) - \operatorname{Cov}(X,Y) + \operatorname{Cov}(Y,X) - \operatorname{Cov}(Y,Y) = V(X) - V(Y) = 1 - 4 = -3$.

</details>

### Exercice 0.7 : covariance nulle sans indépendance
topics: [random-vectors, expectation-variance]

Soit $X$ de loi uniforme sur $\{-1, 0, 1\}$ et soit $Y = X^2$.

1. Donner la loi conjointe de $(X, Y)$.
2. Calculer $\operatorname{Cov}(X, Y)$.
3. $X$ et $Y$ sont-elles indépendantes ? Conclure.

<details><summary>Corrigé</summary>

**1.** $X$ prend $-1, 0, 1$ avec probabilité $\frac{1}{3}$ chacun, et $Y = X^2$ prend $1, 0, 1$.

| $X \backslash Y$ | 0 | 1 | $P(X = x)$ |
| --- | --- | --- | --- |
| $-1$ | 0 | $\frac{1}{3}$ | $\frac{1}{3}$ |
| $0$ | $\frac{1}{3}$ | 0 | $\frac{1}{3}$ |
| $1$ | 0 | $\frac{1}{3}$ | $\frac{1}{3}$ |
| $P(Y = y)$ | $\frac{1}{3}$ | $\frac{2}{3}$ | 1 |

**2.** $E(X) = \frac{-1 + 0 + 1}{3} = 0$. $XY = X^3$, donc $E(XY) = \frac{(-1)^3 + 0 + 1^3}{3} = 0$. Donc $\operatorname{Cov}(X,Y) = 0 - 0 \times E(Y) = 0$.

**3.** $P(X = 0, Y = 1) = 0$ mais $P(X = 0)P(Y = 1) = \frac{1}{3} \times \frac{2}{3} = \frac{2}{9} \ne 0$. **Pas indépendantes** : $Y$ est même une fonction de $X$.

**Conclusion.** Une covariance nulle n'implique pas l'indépendance. La covariance ne mesure qu'un lien **linéaire** ; ici, le lien est un carré.

</details>

### Exercice 0.8 : somme de variables indépendantes
topics: [continuous-pairs, continuous-random-variables]

Soient $X$ et $Y$ deux variables aléatoires indépendantes de loi exponentielle de paramètre $\lambda > 0$.

1. Rappeler la densité de $X$ et de $Y$.
2. Déterminer la densité de $X + Y$.
3. Calculer $E(X + Y)$ et $V(X + Y)$.

<details><summary>Corrigé</summary>

**1.** $f_X(x) = \lambda e^{-\lambda x}\,\mathbb{1}_{]0,+\infty[}(x)$, et pareil pour $Y$.

**2. Méthode « densité d'une somme » (convolution).** $S = X + Y$ :

$$
f_S(s) = \int_{\mathbb{R}} f_X(x)\,f_Y(s - x)\,dx.
$$

Les deux facteurs sont non nuls quand $x > 0$ et $s - x > 0$, c'est-à-dire $0 < x < s$. Il faut donc $s > 0$ ; pour $s \le 0$, $f_S(s) = 0$. Pour $s > 0$ :

$$
\begin{aligned}
f_S(s) &= \int_0^s \lambda e^{-\lambda x}\,\lambda e^{-\lambda(s - x)}\,dx \\
&= \int_0^s \lambda^2 e^{-\lambda x - \lambda s + \lambda x}\,dx \\
&= \lambda^2 e^{-\lambda s}\int_0^s dx \\
&= \lambda^2\,s\,e^{-\lambda s}.
\end{aligned}
$$

Donc $f_{X+Y}(s) = \lambda^2\,s\,e^{-\lambda s}\,\mathbb{1}_{]0,+\infty[}(s)$ (une loi Gamma de paramètres 2 et $\lambda$).

**Vérification.** Avec $t = \lambda s$ : $\int_0^\infty \lambda^2 s e^{-\lambda s}ds = \int_0^\infty t e^{-t}dt = 1$.

**3.** $E(X + Y) = \frac{1}{\lambda} + \frac{1}{\lambda} = \frac{2}{\lambda}$. Indépendantes, donc $V(X + Y) = \frac{1}{\lambda^2} + \frac{1}{\lambda^2} = \frac{2}{\lambda^2}$.

</details>

### Exercice 0.9 : transformation de couple
topics: [continuous-pairs]

Soient $X$ et $Y$ deux variables aléatoires indépendantes de loi uniforme sur $[0, 1]$. On pose $U = X + Y$, $V = X - Y$.

1. Déterminer la loi conjointe de $(U, V)$.
2. En déduire les lois marginales de $U$ et de $V$.
3. $U$ et $V$ sont-elles indépendantes ?

<details><summary>Corrigé</summary>

**Départ.** Indépendantes et uniformes : $f_{X,Y}(x, y) = 1 \cdot 1 = 1$ sur le carré $[0,1]^2$, 0 en dehors.

**1. Méthode « transformation de couple ».**

1. Résoudre : en additionnant, $U + V = 2X$, et en soustrayant, $U - V = 2Y$, d'où $x = \frac{u+v}{2}$ et $y = \frac{u-v}{2}$.
2. Jacobien : $J = \det\begin{pmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & -\frac{1}{2} \end{pmatrix} = -\frac{1}{4} - \frac{1}{4} = -\frac{1}{2}$, donc $|J| = \frac{1}{2}$.
3. $f_{U,V}(u, v) = f_{X,Y}\left(\frac{u+v}{2}, \frac{u-v}{2}\right) \cdot \frac{1}{2} = \frac{1}{2}$ sur le nouveau domaine.
4. Domaine : $0 \le \frac{u+v}{2} \le 1$ et $0 \le \frac{u-v}{2} \le 1$, c'est-à-dire $|v| \le u$ et $|v| \le 2 - u$.

Donc $(U, V)$ est uniforme sur le carré penché de sommets $(0,0)$, $(1,1)$, $(2,0)$, $(1,-1)$ : $f_{U,V}(u,v) = \frac{1}{2}\,\mathbb{1}_{|v| \le \min(u, 2-u)}$. Son aire vaut 2, ce qui colle avec la densité $\frac{1}{2}$.

**2.** Fixe $u$ : $v$ va de $-\min(u, 2-u)$ à $\min(u, 2-u)$.

$$
\begin{aligned}
f_U(u) &= \int \tfrac{1}{2}\,dv = \min(u, 2 - u) \\
&= \begin{cases} u & 0 \le u \le 1 \\ 2 - u & 1 \le u \le 2 \\ 0 & \text{sinon} \end{cases}
\end{aligned}
$$

Fixe $v \in [-1, 1]$ : $u$ va de $|v|$ à $2 - |v|$.

$$
\begin{aligned}
f_V(v) &= \frac{1}{2}\big((2 - |v|) - |v|\big) \\
&= 1 - |v| \quad \text{sur } [-1, 1]
\end{aligned}
$$

et 0 sinon. Ce sont deux densités « en tente ». **Vérification.** $\int_0^1 u\,du + \int_1^2 (2-u)\,du = \frac{1}{2} + \frac{1}{2} = 1$.

**3.** Non. Le domaine est un carré penché, pas un rectangle. En $(u, v) = (0.1, 0.9)$ : $|v| > u$, donc $f_{U,V} = 0$, mais $f_U(0.1)f_V(0.9) = 0.1 \times 0.1 = 0.01 \ne 0$.

**Remarque :** $\operatorname{Cov}(U, V) = V(X) - V(Y) = 0$. Encore une covariance nulle sans indépendance.

</details>
