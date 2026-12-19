---
id: pr-s3-2026
subject: probability
type: past-exam
kind: td
year: 2026
session: Série 3
duration_min: 180
lang: fr
source: ISIMM Inf L2, Série N°3 2026/2027, enseignante Haifa Ben Fredj (énoncés tirés des photos de blur de la feuille imprimée ; la question 3 de l'exercice 1 a été ajoutée à la main sur la feuille). Corrigés rédigés pour cette app, chaque réponse vérifiée avec sympy, scipy et une simulation.
---

### Exercice 1 : densité 2x/θ²
topics: [continuous-random-variables, maths-toolkit]

Soit $X$ une variable aléatoire de densité $f(x) = \frac{2x}{\theta^2}\mathbb{1}_{[0,\theta]}(x)$.

1. Calculer $E(X)$, $E(X^2)$ et $\operatorname{Var}(X)$ en fonction de $\theta$.
2. Calculer $P\left(X < \frac{\theta}{4}\right)$.
3. (ajouté à la main) Donner la fonction de répartition de $X$.

<details><summary>Corrigé</summary>

**Lecture.** L'indicatrice $\mathbb{1}_{[0,\theta]}(x)$ veut dire $f(x) = \frac{2x}{\theta^2}$ pour $0 \le x \le \theta$ et $f(x) = 0$ ailleurs. Donc toutes les intégrales vont de 0 à $\theta$. ($\theta > 0$.)

**1. $E(X)$.** Méthode : $E(X) = \int x f(x)\,dx$ sur le support.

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

**2.** $\frac{\theta}{4}$ est dans $[0, \theta]$, donc

$$
\begin{aligned}
P\left(X < \tfrac{\theta}{4}\right) &= \int_0^{\theta/4} \frac{2x}{\theta^2}\,dx \\
&= \frac{2}{\theta^2}\left[\frac{x^2}{2}\right]_0^{\theta/4} \\
&= \frac{1}{\theta^2} \cdot \frac{\theta^2}{16} \\
&= \frac{1}{16}.
\end{aligned}
$$

**3.** $F(t) = P(X \le t)$, morceau par morceau :

- $t < 0$ : pas encore d'aire, $F(t) = 0$.
- $0 \le t \le \theta$ : $F(t) = \int_0^t \frac{2x}{\theta^2}\,dx = \frac{t^2}{\theta^2}$.
- $t > \theta$ : toute l'aire, $F(t) = 1$.

**Vérification.** $F(\theta) = 1$, et $F(\frac{\theta}{4}) = \frac{1}{16}$ est bien d'accord avec la question 2.

</details>

### Exercice 2 : durée de vie d'un appareil
topics: [continuous-random-variables, conditional-probability, maths-toolkit]

La durée de vie d'un appareil est une v.a. $Y$ mesurée en années dont la densité est $f(t) = c\,t\,e^{-t}\,\mathbb{1}_{]0,+\infty[}(t)$.

1. Calculer la valeur de $c$.
2. Calculer l'espérance et la variance de $Y$.
3. Quelle est la probabilité que $Y$ soit inférieur à 4 ans sachant qu'elle dépasse 1 an ?
4. Soit $Z$ la v.a.r. telle que $Z = \sqrt{Y}$. Donner la densité de $Z$.

<details><summary>Corrigé</summary>

**1. Méthode « trouver $c$ ».** L'aire totale doit valoir 1 : $c\int_0^{+\infty} t\,e^{-t}\,dt = 1$.

Par intégration par parties (IPP) : $u = t$, $v' = e^{-t}$, donc $u' = 1$, $v = -e^{-t}$.

$$
\begin{aligned}
\int_0^{+\infty} t e^{-t}\,dt &= \big[-t e^{-t}\big]_0^{+\infty} \\
&\quad + \int_0^{+\infty} e^{-t}\,dt \\
&= 0 + \big[-e^{-t}\big]_0^{+\infty} \\
&= 0 + (0 + 1) \\
&= 1.
\end{aligned}
$$

Donc $c \times 1 = 1$ et $c = 1$.

**2.** Avec le raccourci $\int_0^{+\infty} t^n e^{-t}\,dt = n!$ :

- $E(Y) = \int_0^{+\infty} t \cdot t e^{-t}\,dt = \int_0^{+\infty} t^2 e^{-t}\,dt = 2! = 2$.
- $E(Y^2) = \int_0^{+\infty} t^3 e^{-t}\,dt = 3! = 6$.
- $V(Y) = 6 - 2^2 = 2$.

(Par une IPP de plus pour $E(Y)$ : $u = t^2$, $v' = e^{-t}$ ; le crochet vaut 0 et il reste $2\int_0^\infty t e^{-t}dt = 2$.)

**3. Méthode « sachant que ».** $P(Y < 4 \mid Y > 1) = \frac{P(1 < Y < 4)}{P(Y > 1)}$.

D'abord la fonction de répartition, pour $y > 0$, par IPP comme à la question 1 :

$$
\begin{aligned}
F(y) &= \int_0^y t e^{-t}\,dt \\
&= \big[-t e^{-t}\big]_0^y + \big[-e^{-t}\big]_0^y \\
&= -y e^{-y} - e^{-y} + 1 \\
&= 1 - (1 + y)e^{-y}.
\end{aligned}
$$

Donc $P(Y > y) = (1 + y)e^{-y}$ :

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

**4. Méthode « densité de $g(Y)$ ».**

1. Valeurs prises : $Y > 0$, donc $Z = \sqrt Y > 0$.
2. Pour $z > 0$ : $F_Z(z) = P(\sqrt Y \le z) = P(Y \le z^2) = F_Y(z^2)$.
3. On dérive avec la dérivée composée : $f_Z(z) = 2z \cdot f_Y(z^2) = 2z \cdot z^2 e^{-z^2} = 2z^3 e^{-z^2}$.
4. Pour $z \le 0$ : $f_Z(z) = 0$.

Donc $f_Z(z) = 2z^3 e^{-z^2}\,\mathbb{1}_{]0,+\infty[}(z)$.

**Vérification.** Avec $u = z^2$, $du = 2z\,dz$ : $\int_0^\infty 2z^3 e^{-z^2}dz = \int_0^\infty u e^{-u}du = 1$.

</details>

### Exercice 3 : exponentielle d'une uniforme
topics: [continuous-random-variables, maths-toolkit]

Soit $X$ une variable aléatoire suivant la loi uniforme sur $]-1, 1[$, c'est-à-dire de densité $f_X(t) = \frac{1}{2}\mathbb{1}_{]-1,1[}(t)$. Soit $Y = \exp(X)$.

1. Déterminer une densité de $Y$.
2. Calculer $E(Y)$ et $\operatorname{Var}(Y)$.

<details><summary>Corrigé</summary>

**1. Méthode « densité de $g(X)$ ».**

1. Valeurs prises : $X \in\, ]-1, 1[$, et $\exp$ est croissante, donc $Y \in\, ]e^{-1}, e[$.
2. Pour $y$ dans cet intervalle : $F_Y(y) = P(e^X \le y) = P(X \le \ln y) = F_X(\ln y)$. Prendre le $\ln$ garde le sens de l'inégalité car $\ln$ est croissante.
3. $F_X(t) = \frac{t + 1}{2}$ sur $]-1,1[$ (aire d'un rectangle de hauteur $\frac{1}{2}$ de $-1$ à $t$). Donc $F_Y(y) = \frac{\ln y + 1}{2}$.
4. On dérive : $f_Y(y) = \frac{1}{2} \cdot \frac{1}{y} = \frac{1}{2y}$ sur $]e^{-1}, e[$, et 0 ailleurs.

**Vérification.** $\int_{1/e}^{e} \frac{dy}{2y} = \frac{1}{2}\big[\ln y\big]_{1/e}^{e} = \frac{1}{2}(1 - (-1)) = 1$.

**2.** Deux méthodes ; la plus courte utilise $E(g(X)) = \int g(x)f_X(x)\,dx$.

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

(Ici $(e - e^{-1})^2 = e^2 - 2 + e^{-2}$.) Avec la densité de la question 1, tu trouves la même chose : $E(Y) = \int_{1/e}^{e} y \cdot \frac{1}{2y}\,dy = \frac{e - e^{-1}}{2}$.

</details>

### Exercice 4 : densité de X²
topics: [continuous-random-variables, normal-law]

Soit $X$ une v.a.r. absolument continue et $Y = X^2$. Calculer une densité de $Y$ dans les cas suivants :

1. $X$ suit une loi uniforme sur $[-1, 1]$.
2. $X$ suit une loi normale de paramètres $m$ et $\sigma$.

<details><summary>Corrigé</summary>

**Étape générale, pour tout $X$ de densité $f_X$.** $Y = X^2 \ge 0$. Pour $y > 0$ :

$$
\begin{aligned}
F_Y(y) &= P(X^2 \le y) \\
&= P(-\sqrt y \le X \le \sqrt y) \\
&= F_X(\sqrt y) - F_X(-\sqrt y).
\end{aligned}
$$

On dérive (dérivée composée : $(\sqrt y)' = \frac{1}{2\sqrt y}$ et $(-\sqrt y)' = -\frac{1}{2\sqrt y}$) :

$$
\begin{aligned}
f_Y(y) &= \frac{1}{2\sqrt y}f_X(\sqrt y) + \frac{1}{2\sqrt y}f_X(-\sqrt y) \\
&= \frac{f_X(\sqrt y) + f_X(-\sqrt y)}{2\sqrt y}, \quad y > 0
\end{aligned}
$$

et $f_Y(y) = 0$ pour $y \le 0$.

**1. Loi uniforme sur $[-1, 1]$ :** $f_X = \frac{1}{2}$ sur $[-1, 1]$. Pour $0 < y \le 1$, $\sqrt y$ et $-\sqrt y$ sont tous les deux dans $[-1, 1]$ :

$$
\begin{aligned}
f_Y(y) &= \frac{\frac{1}{2} + \frac{1}{2}}{2\sqrt y} \\
&= \frac{1}{2\sqrt y} \quad \text{sur } ]0, 1]
\end{aligned}
$$

et 0 ailleurs (pour $y > 1$, $\pm\sqrt y$ sont hors de $[-1,1]$). Directement : $F_Y(y) = P(-\sqrt y \le X \le \sqrt y) = \frac{2\sqrt y}{2} = \sqrt y$, dont la dérivée est $\frac{1}{2\sqrt y}$.

**2. Loi normale.** Lecture retenue : « paramètres $m$ et $\sigma$ » veut dire espérance $m$ et écart-type $\sigma$, c'est-à-dire $\mathcal{N}(m, \sigma^2)$ comme dans le cours. Donc $f_X(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\left(-\frac{(x-m)^2}{2\sigma^2}\right)$. Pour $y > 0$ :

$$
\begin{aligned}
f_Y(y) &= \frac{A + B}{2\sigma\sqrt{2\pi y}}, \text{ avec} \\
A &= \exp\left(-\frac{(\sqrt y - m)^2}{2\sigma^2}\right) \\
B &= \exp\left(-\frac{(\sqrt y + m)^2}{2\sigma^2}\right)
\end{aligned}
$$

et $f_Y(y) = 0$ pour $y \le 0$. (Pour $-\sqrt y$ : $(-\sqrt y - m)^2 = (\sqrt y + m)^2$.)

**Cas particulier** $m = 0$, $\sigma = 1$ : $f_Y(y) = \frac{1}{\sqrt{2\pi y}}e^{-y/2}$ pour $y > 0$.

</details>

### Exercice 5 : minimum de deux exponentielles
topics: [continuous-random-variables]

Soient $X$ et $Y$ deux variables aléatoires indépendantes. $X$ suit la loi exponentielle de paramètre $\lambda$ ($\lambda > 0$) et $Y$ suit la loi exponentielle de paramètre $\mu$ ($\mu > 0$). Soit $U = \min(X, Y)$. Trouver la loi de $U$.

<details><summary>Corrigé</summary>

**Idée.** Le minimum dépasse $t$ exactement quand **les deux** dépassent $t$ : $\{U > t\} = \{X > t\} \cap \{Y > t\}$.

**Étapes.** Pour $t > 0$, par indépendance :

$$
\begin{aligned}
P(U > t) &= P(X > t)\,P(Y > t) \\
&= e^{-\lambda t} e^{-\mu t} \\
&= e^{-(\lambda + \mu)t}.
\end{aligned}
$$

Donc $F_U(t) = 1 - e^{-(\lambda+\mu)t}$ pour $t > 0$, et $F_U(t) = 0$ pour $t \le 0$ (les deux sont positives, donc $U > 0$). On dérive : $f_U(t) = (\lambda + \mu)e^{-(\lambda+\mu)t}\,\mathbb{1}_{]0,+\infty[}(t)$.

**Conclusion.** $U \sim \mathcal{E}(\lambda + \mu)$, d'espérance $\frac{1}{\lambda + \mu}$.

(Rappel : $P(X > t) = 1 - F_X(t) = e^{-\lambda t}$ pour $X \sim \mathcal{E}(\lambda)$.)

</details>

### Exercice 6 : lecture de la table N(0, 1)
topics: [normal-law]

Soit $X$ une variable aléatoire de loi normale $\mathcal{N}(0, 1)$. Calculer $P[X \le 1{,}62]$, $P[X \ge -0{,}52]$, $P[-1 < X < 1]$. Trouver $u$ tel que $P[X \le u] = 0{,}334$.

<details><summary>Corrigé</summary>

$\Phi$ est la fonction de répartition de $\mathcal{N}(0,1)$, lue dans la table de la loi normale (ligne = unités et première décimale, colonne = deuxième décimale).

- $P(X \le 1.62) = \Phi(1.62)$ : ligne 1,6, colonne 0,02, donc **0,9474**.
- $P(X \ge -0.52) = 1 - \Phi(-0.52) = 1 - (1 - \Phi(0.52)) = \Phi(0.52) = $ **0,6985**. (Par symétrie de la cloche.)
- $P(-1 < X < 1) = \Phi(1) - \Phi(-1) = \Phi(1) - (1 - \Phi(1)) = 2\Phi(1) - 1 = 2 \times 0.8413 - 1 = $ **0,6826**.
- $\Phi(u) = 0.334 < 0.5$, donc $u < 0$. Alors $\Phi(-u) = 1 - 0.334 = 0.666$. Dans la table, $\Phi(0.43) = 0.6664$ est la valeur la plus proche. Donc $-u \approx 0.43$ et $u \approx$ **$-0.43$** (plus précisément $-0.4289$).

</details>

### Exercice 7 : trouver la moyenne et l'écart-type
topics: [normal-law]

Soit $X$ une variable aléatoire gaussienne. On sait que $P[X \le 3] = 0{,}5517$ et $P[X \ge 7] = 0{,}0166$. Déterminer la moyenne et l'écart-type de $X$.

<details><summary>Corrigé</summary>

**Méthode « deux probabilités donnent $m$ et $\sigma$ ».** On écrit $X \sim \mathcal{N}(m, \sigma^2)$ et on centre-réduit : $Z = \frac{X - m}{\sigma} \sim \mathcal{N}(0,1)$.

**Première probabilité.** $P(X \le 3) = \Phi\left(\frac{3 - m}{\sigma}\right) = 0.5517$. Dans la table, $\Phi(0.13) = 0.5517$. Donc

$$
\frac{3 - m}{\sigma} = 0.13 \quad (1)
$$

**Deuxième probabilité.** $P(X \ge 7) = 1 - \Phi\left(\frac{7 - m}{\sigma}\right) = 0.0166$, donc $\Phi\left(\frac{7 - m}{\sigma}\right) = 0.9834$. Dans la table, $\Phi(2.13) = 0.9834$. Donc

$$
\frac{7 - m}{\sigma} = 2.13 \quad (2)
$$

**Résolution.** On multiplie par $\sigma$ : $3 - m = 0.13\sigma$ et $7 - m = 2.13\sigma$. On soustrait la première de la deuxième : $4 = 2\sigma$, donc $\sigma = 2$. Puis $m = 3 - 0.13 \times 2 = 2.74$.

**Réponse.** Moyenne $m = 2.74$, écart-type $\sigma = 2$.

**Vérification.** $P(X \le 3) = \Phi(0.13) = 0.5517$ et $P(X \ge 7) = 1 - \Phi(2.13) = 0.0166$.

</details>

### Exercice 8 : le directeur et la secrétaire
topics: [normal-law, conditional-probability]

Dans ce problème, les durées des trajets sont supposées de loi normale.

1. Un directeur de société habite dans la ville A. Il part de chez lui à 8h45 et se rend en voiture à son bureau qui ouvre à 9h. La durée de son trajet est, en moyenne, de 13 minutes, avec un écart-type de 3 minutes. Quelle est la probabilité que le directeur arrive en retard ?
2. La secrétaire du directeur habite en A, elle va au bureau avec le train de 8h32 ; elle descend à la station B. Elle prend ensuite le bus qui part de B à 8h50 (sans attendre le train), pour aller de B à son bureau. La durée du trajet en train a pour moyenne 16 minutes, pour écart-type 2 minutes, et la durée du trajet en bus a pour moyenne 9 minutes et pour écart-type 1 minute. Les durées de trajet en train et en bus sont indépendantes. Quelle est la probabilité que la secrétaire arrive à l'heure ?
3. Quelle est la probabilité pour que le directeur ou la secrétaire (c'est-à-dire l'un au moins des deux) arrive à l'heure, les durées des trajets du directeur et de la secrétaire étant supposées indépendantes ?

<details><summary>Corrigé</summary>

**1.** $X$ = durée du trajet du directeur en minutes, $X \sim \mathcal{N}(13, 3^2)$. Il part à 8h45 et le bureau ouvre à 9h, donc il a 15 minutes. En retard veut dire $X > 15$.

$$
\begin{aligned}
P(X > 15) &= P\left(\frac{X - 13}{3} > \frac{15 - 13}{3}\right) \\
&= 1 - \Phi(0.67) \\
&= 1 - 0.7486 \\
&= 0.2514.
\end{aligned}
$$

($\frac{2}{3} = 0.666\ldots$ s'arrondit à 0,67 dans la table ; avec la valeur exacte, tu trouves 0,2525.)

**2.** $T$ = durée du trajet en train, $T \sim \mathcal{N}(16, 2^2)$. $B$ = durée du trajet en bus, $B \sim \mathcal{N}(9, 1^2)$, indépendantes.

Elle est à l'heure quand deux choses arrivent :

- Elle attrape le bus. Le train part à 8h32 et le bus à 8h50 sans l'attendre : il faut $T \le 18$.
- Le bus arrive avant 9h. Il part à 8h50 : il faut $B \le 10$.

$P(T \le 18) = \Phi\left(\frac{18 - 16}{2}\right) = \Phi(1) = 0.8413$ et $P(B \le 10) = \Phi\left(\frac{10 - 9}{1}\right) = \Phi(1) = 0.8413$.

Par indépendance : $P(\text{à l'heure}) = 0.8413 \times 0.8413 \approx 0.7078$.

**3.** $D$ = « le directeur est à l'heure », $S$ = « la secrétaire est à l'heure », indépendants. $P(D) = 1 - 0.2514 = 0.7486$ et $P(S) = 0.7078$.

$$
\begin{aligned}
P(D \cup S) &= P(D) + P(S) \\
&\quad - P(D)P(S) \\
&= 0.7486 + 0.7078 \\
&\quad - 0.7486 \times 0.7078 \\
&\approx 0.9265.
\end{aligned}
$$

Même résultat avec le complémentaire : $1 - P(\bar D)P(\bar S) = 1 - 0.2514 \times 0.2922 \approx 0.9265$.

</details>

### Exercice 9 : densité a(9x − 3x²)
topics: [continuous-random-variables, maths-toolkit]

Soit $X$ une v.a. continue dont la densité est $f(x) = a(9x - 3x^2)$ pour $0 < x < 3$, et $0$ sinon.

1. Calculer la constante $a$.
2. Déterminer $P[X > 1]$ et $P[1/2 < X < 3/2]$.
3. Quelle est la fonction de répartition de $X$ ?
4. Calculer l'espérance et la variance de $X$.

<details><summary>Corrigé</summary>

**1. Méthode « trouver $a$ ».**

$$
\begin{aligned}
\int_0^3 a(9x - 3x^2)\,dx &= a\left[\frac{9x^2}{2} - x^3\right]_0^3 \\
&= a\left(\frac{81}{2} - 27\right) \\
&= a \cdot \frac{27}{2} \\
&= 1, \quad \text{donc } a \\
&= \frac{2}{27}.
\end{aligned}
$$

(Aussi, $9x - 3x^2 = 3x(3 - x) \ge 0$ sur $]0,3[$ : la densité n'est pas négative.)

**La 3 d'abord (elle rend la 2 facile).** Pour $0 \le t \le 3$ :

$$
\begin{aligned}
F(t) &= \frac{2}{27}\left[\frac{9x^2}{2} - x^3\right]_0^t \\
&= \frac{2}{27}\left(\frac{9t^2}{2} - t^3\right) \\
&= \frac{9t^2 - 2t^3}{27}.
\end{aligned}
$$

Donc $F(t) = 0$ pour $t < 0$, $F(t) = \frac{9t^2 - 2t^3}{27}$ pour $0 \le t \le 3$, et $F(t) = 1$ pour $t > 3$.

**2.**

- $F(1) = \frac{9 - 2}{27} = \frac{7}{27}$, donc $P(X > 1) = 1 - \frac{7}{27} = \frac{20}{27} \approx 0.741$.
- $F(\frac{3}{2}) = \frac{9 \cdot \frac{9}{4} - 2 \cdot \frac{27}{8}}{27} = \frac{\frac{81}{4} - \frac{27}{4}}{27} = \frac{54/4}{27} = \frac{1}{2}$ et $F(\frac{1}{2}) = \frac{\frac{9}{4} - \frac{2}{8}}{27} = \frac{2}{27}$.
- $P(\frac{1}{2} < X < \frac{3}{2}) = \frac{1}{2} - \frac{2}{27} = \frac{27 - 4}{54} = \frac{23}{54} \approx 0.426$.

**4.** La courbe $3x(3-x)$ est symétrique autour de $x = \frac{3}{2}$, donc on s'attend à $E(X) = \frac{3}{2}$. Par l'intégrale :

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

<details><summary>Corrigé</summary>

$f_X(x) = e^{-x}$ pour $x > 0$, donc $F_X(t) = 1 - e^{-t}$ pour $t > 0$.

- $P(X \le 2) = 1 - e^{-2} \approx 0.8647$.
- $P(X > 0.5) = e^{-0.5} \approx 0.6065$.

**Densité de $Y = 3X$.** $Y > 0$. Pour $y > 0$ : $F_Y(y) = P(3X \le y) = P\left(X \le \frac{y}{3}\right) = 1 - e^{-y/3}$. On dérive : $f_Y(y) = \frac{1}{3}e^{-y/3}$ pour $y > 0$, et 0 sinon.

**Loi.** C'est la loi exponentielle $\mathcal{E}\left(\frac{1}{3}\right)$, d'espérance 3. Multiplier une durée de vie par 3 divise le paramètre par 3.

</details>
