---
id: pr-s5-2026
subject: probability
type: past-exam
kind: td
year: 2026
session: Série 5
duration_min: 120
lang: fr
source: ISIMM Inf L2, Série N°5 « Estimation ponctuelle » 2026/2027, série de Haifa Ben Fredj (énoncés tirés de la photo de la feuille imprimée prise par blur). Corrigés rédigés pour cette application, chaque formule vérifiée avec sympy et par une simulation.
---

### Exercice 0.1 : loi de puissance sur ]0, θ]
topics: [point-estimation, continuous-random-variables, maths-toolkit]

Soit $X$ une variable aléatoire de fonction de répartition

$$
F_\theta(x) = \begin{cases} 0 & \text{si } x \in\, ]-\infty, 0], \\ \left(\frac{x}{\theta}\right)^{3/2} & \text{si } x \in\, ]0, \theta], \\ 1 & \text{si } x \in [\theta, +\infty[. \end{cases}
$$

1. Vérifier que $f_\theta(x) = \frac{3}{2}\theta^{-3/2}\sqrt{x}$ si $x \in\, ]0, \theta]$ et 0 sinon.
2. Calculer $E(X)$ et $V(X)$.

Soit $X_1, \dots, X_n$ un $n$-échantillon de même loi que $X$. On note $\bar X_n = \frac{1}{n}\sum_{i=1}^n X_i$.

3. Préciser $E(\bar X_n)$ et $V(\bar X_n)$.
4. En déduire un estimateur $T_n$ sans biais de $\theta$ dont on précisera son risque quadratique.
5. Montrer que $\hat\theta_n = \max(X_1, \dots, X_n)$ est l'estimateur du maximum de vraisemblance de $\theta$.
6. Donner une densité de $\hat\theta_n$.
7. Calculer $E(\hat\theta_n)$ et $V(\hat\theta_n)$. En déduire un estimateur $T'_n$ sans biais de $\theta$.
8. Montrer que $V(T'_n) = \frac{4}{3n(3n+4)}\theta^2$. Quel estimateur choisissez-vous entre $T_n$ et $T'_n$ ? Justifier votre réponse.

<details><summary>Corrigé</summary>

**1.** Sur $]0, \theta]$, $F_\theta(x) = \frac{x^{3/2}}{\theta^{3/2}}$. Tu dérives (règle des puissances, $\theta$ est une constante) :

$$
\begin{aligned}
f_\theta(x) &= \frac{1}{\theta^{3/2}} \cdot \frac{3}{2}x^{1/2} \\
&= \frac{3}{2}\theta^{-3/2}\sqrt{x}.
\end{aligned}
$$

En dehors de $]0, \theta]$, $F$ est constante (0 ou 1), donc sa dérivée vaut 0. C'est bien la densité annoncée.

**2.** Toutes les intégrales vont de 0 à $\theta$. Utilise $x \cdot \sqrt x = x^{3/2}$ et $x^2\sqrt x = x^{5/2}$.

$$
\begin{aligned}
E(X) &= \frac{3}{2}\theta^{-3/2}\int_0^\theta x^{3/2}\,dx \\
&= \frac{3}{2}\theta^{-3/2}\left[\frac{x^{5/2}}{5/2}\right]_0^\theta \\
&= \frac{3}{2} \cdot \frac{2}{5} \cdot \theta^{-3/2}\theta^{5/2} \\
&= \frac{3}{5}\theta.
\end{aligned}
$$

$$
\begin{aligned}
E(X^2) &= \frac{3}{2}\theta^{-3/2}\int_0^\theta x^{5/2}\,dx \\
&= \frac{3}{2}\theta^{-3/2}\left[\frac{x^{7/2}}{7/2}\right]_0^\theta \\
&= \frac{3}{2} \cdot \frac{2}{7} \cdot \theta^{2} \\
&= \frac{3}{7}\theta^2.
\end{aligned}
$$

$$
\begin{aligned}
V(X) &= \frac{3}{7}\theta^2 - \frac{9}{25}\theta^2 \\
&= \frac{75 - 63}{175}\theta^2 \\
&= \frac{12}{175}\theta^2.
\end{aligned}
$$

**3.** Par linéarité et indépendance :

$$
\begin{aligned}
E(\bar X_n) &= E(X) \\
&= \frac{3}{5}\theta \\
V(\bar X_n) &= \frac{1}{n^2} \cdot n\,V(X) \\
&= \frac{V(X)}{n} \\
&= \frac{12\theta^2}{175\,n}.
\end{aligned}
$$

**4.** $E(\bar X_n) = \frac{3}{5}\theta$, donc tu divises par $\frac{3}{5}$ : $T_n = \frac{5}{3}\bar X_n$, et $E(T_n) = \frac{5}{3} \cdot \frac{3}{5}\theta = \theta$. Il est sans biais.

Risque quadratique = variance + biais², et le biais est nul :

$$
\begin{aligned}
R(T_n) &= V(T_n) \\
&= \left(\frac{5}{3}\right)^2 V(\bar X_n) \\
&= \frac{25}{9} \cdot \frac{12\theta^2}{175\,n} \\
&= \frac{300\,\theta^2}{1575\,n} \\
&= \frac{4\theta^2}{21\,n}.
\end{aligned}
$$

**5. Vraisemblance.** Pour des valeurs observées $x_1, \dots, x_n > 0$ :

$$
\begin{aligned}
L(\theta) &= \prod_{i=1}^n \frac{3}{2}\theta^{-3/2}\sqrt{x_i}\,\mathbb{1}_{x_i \le \theta} \\
&= \left(\tfrac{3}{2}\right)^n \sqrt{x_1 \cdots x_n} \\
&\quad \times \theta^{-3n/2}\;\mathbb{1}_{\theta \ge \max x_i}.
\end{aligned}
$$

Le produit des indicatrices vaut 1 seulement quand **tous** les $x_i \le \theta$, c'est-à-dire $\theta \ge \max x_i$.

- Si $\theta < \max x_i$ : $L(\theta) = 0$.
- Si $\theta \ge \max x_i$ : $L(\theta) = C\,\theta^{-3n/2}$ avec $C > 0$, qui est **décroissante** en $\theta$ (puissance négative).

Donc $L$ est maximale pour le plus petit $\theta$ permis, c'est-à-dire $\max x_i$. D'où $\hat\theta_n = \max(X_1, \dots, X_n)$. (L'équation $\ell'(\theta) = -\frac{3n}{2\theta} = 0$ n'a pas de solution : ici, le maximum est au saut de l'indicatrice.)

**6. Loi du max.** $\hat\theta_n \le t$ exactement quand tous les $X_i \le t$. Par indépendance, pour $t \in [0, \theta]$ :

$$
\begin{aligned}
F_{\hat\theta_n}(t) &= F_\theta(t)^n \\
&= \left(\frac{t}{\theta}\right)^{3n/2}.
\end{aligned}
$$

Tu dérives : $f_{\hat\theta_n}(t) = \frac{3n}{2} \cdot \frac{t^{3n/2 - 1}}{\theta^{3n/2}}$ pour $t \in\, ]0, \theta]$, et 0 sinon.

**7.** Règle des puissances avec l'exposant $\frac{3n}{2}$ :

$$
\begin{aligned}
E(\hat\theta_n) &= \frac{3n}{2\theta^{3n/2}}\int_0^\theta t^{3n/2}\,dt \\
&= \frac{3n}{2\theta^{3n/2}} \cdot \frac{\theta^{3n/2 + 1}}{\frac{3n}{2} + 1} \\
&= \frac{3n/2}{(3n + 2)/2}\,\theta \\
&= \frac{3n}{3n+2}\,\theta.
\end{aligned}
$$

$$
\begin{aligned}
E(\hat\theta_n^2) &= \frac{3n}{2\theta^{3n/2}} \cdot \frac{\theta^{3n/2 + 2}}{\frac{3n}{2} + 2} \\
&= \frac{3n}{3n + 4}\,\theta^2.
\end{aligned}
$$

$$
\begin{aligned}
V(\hat\theta_n) &= \frac{3n}{3n+4}\theta^2 - \frac{9n^2}{(3n+2)^2}\theta^2 \\
&= \frac{3n(3n+2)^2 - 9n^2(3n+4)}{(3n+4)(3n+2)^2}\,\theta^2 \\
&= \frac{12n}{(3n+4)(3n+2)^2}\,\theta^2.
\end{aligned}
$$

Le numérateur : $3n(9n^2 + 12n + 4) - 27n^3 - 36n^2 = 27n^3 + 36n^2 + 12n - 27n^3 - 36n^2 = 12n$.

$E(\hat\theta_n) = \frac{3n}{3n+2}\theta < \theta$ : il est biaisé (le max ne dépasse jamais $\theta$). Version sans biais : $T'_n = \frac{3n+2}{3n}\,\hat\theta_n = \frac{3n+2}{3n}\max(X_1, \dots, X_n)$.

**8.**

$$
\begin{aligned}
V(T'_n) &= \frac{(3n+2)^2}{9n^2} \cdot \frac{12n\,\theta^2}{(3n+4)(3n+2)^2} \\
&= \frac{12n\,\theta^2}{9n^2(3n+4)} \\
&= \frac{4\,\theta^2}{3n(3n+4)}.
\end{aligned}
$$

**Choix.** Les deux sont sans biais, donc le risque quadratique est la variance. Compare $\frac{4}{3n(3n+4)}$ avec $\frac{4}{21n}$ : le premier est plus petit quand $3n(3n+4) > 21n$, c'est-à-dire $3n + 4 > 7$, c'est-à-dire $n > 1$. Pour $n = 1$, ils sont égaux. Donc **choisis $T'_n$** : même cible, risque plus petit pour tout $n \ge 2$. Son risque décroît comme $\frac{1}{n^2}$, alors que celui de $T_n$ décroît comme $\frac{1}{n}$.

</details>

### Exercice 0.2 : loi de Bernoulli et fréquence empirique
topics: [point-estimation, discrete-random-variables]

Soit $p \in\, ]0, 1[$. On considère une variable aléatoire $X$ de loi de Bernoulli $(p)$ : $P(X = 1) = p$, $P(X = 0) = 1 - p$. Soit $X_1, \dots, X_n$ un $n$-échantillon i.i.d. de même loi que $X$, et $\bar X_n = \frac{1}{n}\sum_{i=1}^n X_i$ la fréquence empirique.

1. Rappeler $E(X)$ et $V(X)$.
2. Donner $E(\bar X_n)$ et $V(\bar X_n)$.
3. Écrire la vraisemblance $L(p)$ et la log-vraisemblance $\ell(p)$. Montrer que l'EMV de $p$ est $\hat p_n = \bar X_n$.
4. Calculer $E(\hat p_n)$ et $V(\hat p_n)$. L'EMV est-il sans biais ?
5. Montrer que, pour $k = 0, 1, \dots, n$, $P(\hat p_n = k/n) = \binom{n}{k}p^k(1-p)^{n-k}$.
6. Proposer un estimateur sans biais de la variance $V(X) = p(1-p)$, et donner son biais éventuel.

<details><summary>Corrigé</summary>

**1.** $E(X) = 1 \cdot p + 0 \cdot (1-p) = p$. $E(X^2) = 1^2 \cdot p + 0 = p$ (car $X^2 = X$). $V(X) = p - p^2 = p(1-p)$.

**2.** $E(\bar X_n) = p$ et $V(\bar X_n) = \frac{V(X)}{n} = \frac{p(1-p)}{n}$.

**3.** Une seule formule pour les deux valeurs : $P(X = x) = p^x(1-p)^{1-x}$, $x \in \{0, 1\}$. Pour des données $x_1, \dots, x_n$ avec $s = x_1 + \dots + x_n$ :

$$
\begin{aligned}
L(p) &= \prod_{i=1}^n p^{x_i}(1-p)^{1-x_i} \\
&= p^{s}(1-p)^{n-s} \\
\ell(p) &= s\ln p + (n - s)\ln(1-p).
\end{aligned}
$$

Dérivée (la dérivée composée de $\ln(1-p)$ donne $-\frac{1}{1-p}$) :

$$
\ell'(p) = \frac{s}{p} - \frac{n-s}{1-p}.
$$

$\ell'(p) = 0 \iff s(1-p) = (n-s)p \iff s - sp = np - sp \iff p = \frac{s}{n}$.

$\ell''(p) = -\frac{s}{p^2} - \frac{n-s}{(1-p)^2} < 0$, donc c'est bien un maximum. Avec des majuscules : $\hat p_n = \frac{X_1 + \dots + X_n}{n} = \bar X_n$.

(Cas limites : si $s = 0$, $L(p) = (1-p)^n$ est maximale quand $p \to 0 = \frac{s}{n}$ ; si $s = n$, quand $p \to 1$. La formule $\bar X_n$ reste valable.)

**4.** $E(\hat p_n) = p$ : il est **sans biais**. $V(\hat p_n) = \frac{p(1-p)}{n}$.

**5.** $n\hat p_n = X_1 + \dots + X_n$ compte les succès de $n$ épreuves de Bernoulli indépendantes de probabilité $p$, donc $n\hat p_n \sim \mathcal{B}(n, p)$ (loi binomiale). Pour $k = 0, \dots, n$ :

$$
\begin{aligned}
P\left(\hat p_n = \frac{k}{n}\right) &= P(n\hat p_n = k) \\
&= \binom{n}{k}p^k(1-p)^{n-k}.
\end{aligned}
$$

**6. Lecture retenue.** L'estimateur naturel, obtenu en remplaçant la probabilité inconnue par la fréquence empirique, est $W = \hat p_n(1 - \hat p_n) = \bar X_n(1 - \bar X_n)$ ; on donne son biais, puis la correction sans biais.

$$
\begin{aligned}
E(W) &= E(\bar X_n) - E(\bar X_n^2) \\
&= p - \left(V(\bar X_n) + E(\bar X_n)^2\right) \\
&= p - \frac{p(1-p)}{n} - p^2 \\
&= p(1-p) - \frac{p(1-p)}{n} \\
&= \frac{n-1}{n}\,p(1-p).
\end{aligned}
$$

Donc $\bar X_n(1 - \bar X_n)$ a un biais de $-\frac{p(1-p)}{n}$ (il sous-estime). Tu multiplies par $\frac{n}{n-1}$ ($n \ge 2$) :

$$
\begin{aligned}
S_n &= \frac{n}{n-1}\,\bar X_n(1 - \bar X_n) \\
E(S_n) &= p(1-p), \text{ biais } 0.
\end{aligned}
$$

</details>
