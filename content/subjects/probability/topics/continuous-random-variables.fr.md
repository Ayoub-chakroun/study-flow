---
id: continuous-random-variables
title: Variables aléatoires continues et densités
lang: fr
---

## Learn

Certaines grandeurs prennent n'importe quelle valeur d'un intervalle : un temps d'attente, la durée de vie d'un PC, une note sur 20. Alors $P(X = k)$ ne sert à rien, car elle vaut 0 pour chaque valeur. On travaille plutôt avec des intervalles et une **densité**.

### Variables continues

$X$ est continue quand $X(\Omega)$ n'est pas dénombrable, comme $\mathbb{R}$ ou un intervalle. Sa fonction de répartition est toujours $F_X(t) = P(X \le t)$. Elle est croissante, **continue**, et va de 0 à 1. Pour $a \le b$ :

$$
P(a < X \le b) = F_X(b) - F_X(a)
$$

Deux variables ont la même loi exactement quand $F_X = F_Y$.

### Les densités

Une **densité de probabilité** est une fonction $f : \mathbb{R} \to \mathbb{R}$ telle que :

- $f(t) \ge 0$ pour tout $t$ ;
- $\int_{-\infty}^{+\infty} f(t)\,dt = 1$.

$X$ a pour densité $f$ quand, pour tout intervalle $I$ :

$$
P(X \in I) = \int_I f(x)\,dx
$$

Alors $F_X(t) = \int_{-\infty}^{t} f(x)\,dx$, et $F_X'(t) = f(t)$ là où $f$ est continue. De plus $P(X = a) = 0$, donc $<$ et $\le$ donnent la même probabilité.

**Exemple complet.** $X$ a pour densité $f(x) = \frac{1}{3}\mathbb{1}_{[0,3]}(x)$, où $\mathbb{1}_A(x)$ vaut 1 sur $A$ et 0 ailleurs. Alors :

$$
P(X \le 2) = \int_0^2 \frac{1}{3}\,dx = \frac{2}{3}
$$

### Du discret au continu

| | Discret | Continu |
| --- | --- | --- |
| $X(\Omega)$ | $\{x_1, x_2, \dots\}$ | $\mathbb{R}$ ou un intervalle |
| $P(a < X < b)$ | $\sum_{a<k<b} P(X = k)$ | $\int_a^b f(x)\,dx$ |
| $E(X)$ | $\sum k\, P(X = k)$ | $\int_{\mathbb{R}} x f(x)\,dx$ |
| $E(g(X))$ | $\sum g(k)\, P(X = k)$ | $\int_{\mathbb{R}} g(x) f(x)\,dx$ |

$V(X) = E(X^2) - E(X)^2$, et toutes les propriétés de $E$ et de $V$ du cas discret restent vraies. $E(X)$ existe quand $\int |x| f(x)\,dx$ converge.

### Les lois usuelles

| Loi | Densité | $E(X)$ | $V(X)$ |
| --- | --- | --- | --- |
| Uniforme $\mathcal{U}_{[a,b]}$ | $\frac{1}{b-a}\mathbb{1}_{[a,b]}(x)$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ |
| Exponentielle $\mathcal{E}(\lambda)$ | $\lambda e^{-\lambda x}\mathbb{1}_{]0,+\infty[}(x)$ | $\frac{1}{\lambda}$ | $\frac{1}{\lambda^2}$ |
| Normale $\mathcal{N}(m, \sigma^2)$ | $\frac{1}{\sqrt{2\pi\sigma^2}} e^{-\frac{1}{2}\left(\frac{x-m}{\sigma}\right)^2}$ | $m$ | $\sigma^2$ |

La loi normale a son propre chapitre. Pour l'exponentielle, $F_X(t) = 1 - e^{-\lambda t}$ pour $t > 0$, donc $P(X > t) = e^{-\lambda t}$. L'espérance $\frac{1}{\lambda}$ vient d'une intégration par parties.

### Trouver la loi de $Y = g(X)$

C'est un classique d'examen. La méthode passe toujours par $F$ :

1. Écris $F_Y(t) = P(g(X) \le t)$.
2. Transforme-le en un événement sur $X$ et utilise $F_X$.
3. Dérive : $f_Y = F_Y'$.

**Exemple complet (du cours).** $U \sim \mathcal{U}_{]0,1[}$, $\lambda > 0$ et $X = -\frac{1}{\lambda}\ln U$. Pour $t > 0$ :

$$
F_X(t) = P(-\ln U \le \lambda t) = P(U \ge e^{-\lambda t}) = 1 - F_U(e^{-\lambda t}) = 1 - e^{-\lambda t}
$$

Pour $t \le 0$, $F_X(t) = 0$. Donc $f_X(t) = \lambda e^{-\lambda t}\mathbb{1}_{[0,+\infty[}(t)$ et $X \sim \mathcal{E}(\lambda)$.

<details><summary>Vérifie-toi : X est uniforme sur [0, 10]. Que vaut P(2 < X < 5) ?</summary>

$\int_2^5 \frac{1}{10}\,dx = \frac{3}{10}$.

</details>

### Erreurs fréquentes

- Lire $f(x)$ comme une probabilité. Une densité peut dépasser 1 ; seules les aires sont des probabilités.
- Oublier l'indicatrice : hors de son intervalle, la densité vaut 0, donc on n'intègre que là où elle ne l'est pas.
- Dériver sans la règle de la chaîne. Si $F_Y(t) = F_X(t^2)$, alors $f_Y(t) = 2t\, f_X(t^2)$.

## Learn (beginner)

### Pourquoi « exactement 7 » n'a plus de sens

Combien de temps vas-tu attendre chez le médecin ? 7 minutes ? 7,2 ? 7,2381... ? Le temps peut prendre une infinité de valeurs. La chance de tomber sur une valeur exacte vaut 0.

Pour les grandeurs continues, on ne demande donc jamais « exactement 7 ? ». On demande « **entre** 5 et 10 ? ».

### Une probabilité est une aire

Imagine une courbe au-dessus de la droite des nombres : la **densité** $f$. La chance que $X$ tombe entre $a$ et $b$ est l'**aire sous la courbe** entre $a$ et $b$ :

$$
P(a < X < b) = \int_a^b f(x)\,dx
$$

Deux règles font d'une courbe une densité :

- elle n'est jamais sous 0, car les aires sont des chances ;
- l'aire totale vaut 1, car $X$ tombe forcément quelque part.

La hauteur de la courbe n'est pas une probabilité. Seules les aires le sont.

### Exemple : une attente équitable

Un bus arrive à un instant au hasard dans les 3 prochaines minutes. Chaque instant est équiprobable, donc la densité est plate : hauteur $\frac{1}{3}$ sur $[0, 3]$, et 0 ailleurs. Aire totale : $3 \times \frac{1}{3} = 1$.

La chance d'attendre au plus 2 minutes est l'aire d'un rectangle : $2 \times \frac{1}{3} = \frac{2}{3}$.

Cette loi plate est la loi **uniforme** sur $[a, b]$, de hauteur $\frac{1}{b-a}$.

### Exemple : attendre quelque chose de rare

La durée de vie d'une pièce de téléphone est souvent **exponentielle**. Sa densité commence haut puis descend : la plupart des pièces tombent en panne assez tôt, quelques-unes durent très longtemps.

$$
f(x) = \lambda e^{-\lambda x} \text{ pour } x > 0
$$

Sa moyenne vaut $\frac{1}{\lambda}$. La chance qu'elle dure plus que $t$ vaut simplement $e^{-\lambda t}$.

### Les mêmes outils qu'avant, avec des intégrales

Tout le chapitre discret se transpose. On remplace la somme par une intégrale :

- Moyenne : $E(X) = \int x f(x)\,dx$ au lieu de $\sum k\,P(X = k)$.
- Variance : toujours $E(X^2) - E(X)^2$.

### L'astuce pour « trouver la densité de Y »

Les examens adorent : « voici $X$, trouve la densité de $Y = \sqrt{X}$ » (ou $X^2$, ou $-\ln X$). N'attaque jamais la densité directement. Passe par $F$, qui est une vraie probabilité :

1. $F_Y(t) = P(Y \le t)$.
2. Remplace $Y$ par sa formule et résous en $X$ : $P(\sqrt{X} \le t) = P(X \le t^2) = F_X(t^2)$.
3. Dérive pour obtenir $f_Y$. Ici $f_Y(t) = 2t\, f_X(t^2)$.

C'est exactement la question 4 de l'exercice 2 de l'examen de 2025.

### Erreurs des étudiants

- Croire qu'une valeur de densité comme $f(1) = 2$ est impossible. Les hauteurs peuvent dépasser 1 ; seule l'aire totale doit valoir 1.
- Oublier le $2t$ de la règle de la chaîne à l'étape 3.

### En une phrase

Pour les variables continues, les probabilités sont des aires sous la densité, et pour changer de variable on passe par $F$ puis on dérive.

<details><summary>Vérifie-toi : f(x) = 2x sur [0, 1] (0 ailleurs) est-elle une densité ?</summary>

Oui. Elle n'est jamais négative, et $\int_0^1 2x\,dx = 1$.

</details>

## Key points

- $P(X = a) = 0$ ; les probabilités sont des $\int_a^b f(x)\,dx$.
- Densité : $f \ge 0$ et $\int_{\mathbb{R}} f = 1$ ; $F_X' = f$.
- $E(X) = \int x f(x)\,dx$ et $E(g(X)) = \int g(x) f(x)\,dx$.
- Uniforme sur $[a,b]$ : espérance $\frac{a+b}{2}$, variance $\frac{(b-a)^2}{12}$.
- Exponentielle $\mathcal{E}(\lambda)$ : $P(X > t) = e^{-\lambda t}$, espérance $\frac{1}{\lambda}$.
- Loi de $g(X)$ : calcule d'abord $F_Y$, puis dérive.

## Cards

Q: Deux conditions pour que $f$ soit une densité ?
A: $f \ge 0$ et $\int_{\mathbb{R}} f(x)\,dx = 1$

Q: Lien entre $F_X$ et la densité $f_X$ ?
A: $F_X(t) = \int_{-\infty}^{t} f_X(x)\,dx$ et $F_X' = f_X$

Q: $P(X = a)$ pour une variable à densité ?
A: 0

Q: Loi exponentielle $\mathcal{E}(\lambda)$ : densité, espérance, $P(X > t)$ ?
A: $\lambda e^{-\lambda x}$ sur $x > 0$ ; espérance $\frac{1}{\lambda}$ ; $P(X > t) = e^{-\lambda t}$

Q: Espérance et variance de $\mathcal{U}_{[a,b]}$ ?
A: $\frac{a+b}{2}$ et $\frac{(b-a)^2}{12}$

Q: Méthode pour trouver la densité de $Y = g(X)$ ?
A: Calculer $F_Y(t) = P(g(X) \le t)$ à l'aide de $F_X$, puis dériver.

densité de probabilité :: fonction $f \ge 0$ d'intégrale 1 dont les aires donnent les probabilités

## Quiz

### X a une densité. Que vaut $P(X = 4)$ ?
- [x] 0
- [ ] $f(4)$
- [ ] $F(4)$
> Un seul point n'a pas d'aire.

### $X \sim \mathcal{E}(2)$. Que vaut $E(X)$ ?
- [ ] 2
- [x] 0.5
- [ ] 4
> $E(X) = \frac{1}{\lambda}$.

### $F_Y(t) = F_X(t^2)$ pour $t > 0$. Que vaut $f_Y(t)$ ?
- [ ] $f_X(t^2)$
- [x] $2t\, f_X(t^2)$
- [ ] $f_X(\sqrt{t})$
> Règle de la chaîne : la dérivée de $t^2$ est $2t$.

## Practice

1. Trouve $c$ pour que $f(x) = c\,x^2\,\mathbb{1}_{[0,3]}(x)$ soit une densité, puis calcule $E(X)$.
   <details><summary>Solution</summary>

   $\int_0^3 c x^2\,dx = 9c = 1$, donc $c = \frac{1}{9}$. Ensuite $E(X) = \int_0^3 \frac{x^3}{9}\,dx = \frac{81}{36} = \frac{9}{4}$.

   </details>
2. $X \sim \mathcal{E}(\lambda)$. Trouve la densité de $Y = X^2$.
   <details><summary>Solution</summary>

   Pour $t > 0$ : $F_Y(t) = P(X \le \sqrt{t}) = 1 - e^{-\lambda\sqrt{t}}$. Donc $f_Y(t) = \frac{\lambda}{2\sqrt{t}} e^{-\lambda\sqrt{t}}$ pour $t > 0$, et 0 sinon.

   </details>
