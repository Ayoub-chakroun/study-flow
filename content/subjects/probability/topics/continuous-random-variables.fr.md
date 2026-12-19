---
id: continuous-random-variables
title: Variables aléatoires continues et densités
lang: fr
---

## Learn

Certaines grandeurs prennent n'importe quelle valeur d'un intervalle : un temps d'attente, la durée de vie d'un PC, une note sur 20. Alors $P(X = k)$ ne sert à rien, car elle vaut 0 pour chaque valeur. On travaille plutôt avec des intervalles et une **densité**.

Cette leçon construit les outils, puis entraîne à ce que demandent le TD 5 et les examens. C'est-à-dire une densité avec un paramètre, une espérance par intégration par parties, la loi exponentielle, le minimum de deux durées de vie et la loi de $Y = g(X)$.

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

### Une densité avec un paramètre

Les examens donnent une densité avec une inconnue, puis demandent de la trouver. Utilise la deuxième règle : l'intégrale totale vaut 1. N'intègre que là où $f$ n'est pas nulle.

**Exemple (examen 2025).** $f(x) = \lambda e^{-x}$ pour $x \ge \theta$ et 0 sinon, avec $\theta > 0$ :

$$
\int_\theta^{+\infty} \lambda e^{-x}\,dx = \lambda e^{-\theta} = 1 \quad\Rightarrow\quad \lambda = e^{\theta}
$$

**Exemple (TD 5, exercice 1).** $f(x) = \frac{2x}{\theta^2}$ sur $[0, \theta]$. Ici rien ne manque, mais vérifie : $\int_0^\theta \frac{2x}{\theta^2}\,dx = \frac{\theta^2}{\theta^2} = 1$. Alors $P(X < \frac{\theta}{4}) = \frac{(\theta/4)^2}{\theta^2} = \frac{1}{16}$.

Un paramètre peut aussi être fixé par un fait. Si la moyenne doit valoir 200, écris $E(X)$ avec le paramètre et résous $E(X) = 200$.

<details><summary>Vérifie-toi : trouve c pour que f(x) = c x² sur [0, 3] (0 ailleurs) soit une densité.</summary>

$\int_0^3 c x^2\,dx = 9c = 1$, donc $c = \frac{1}{9}$.

</details>

### Du discret au continu

| | Discret | Continu |
| --- | --- | --- |
| $X(\Omega)$ | $\{x_1, x_2, \dots\}$ | $\mathbb{R}$ ou un intervalle |
| $P(a < X < b)$ | $\sum_{a<k<b} P(X = k)$ | $\int_a^b f(x)\,dx$ |
| $E(X)$ | $\sum k\, P(X = k)$ | $\int_{\mathbb{R}} x f(x)\,dx$ |
| $E(g(X))$ | $\sum g(k)\, P(X = k)$ | $\int_{\mathbb{R}} g(x) f(x)\,dx$ |

$V(X) = E(X^2) - E(X)^2$ et toutes les propriétés de $E$ et $V$ du cas discret restent vraies. $E(X)$ existe quand $\int |x| f(x)\,dx$ converge.

### Calculer $E(X)$ par parties

Quand la densité contient $e^{-x}$, l'espérance demande une **intégration par parties** : $\int_a^b u\,v' = [u\,v]_a^b - \int_a^b u'\,v$. Prends $u = x$, la partie qui se simplifie en dérivant, et $v' = e^{-x}$, donc $v = -e^{-x}$.

**Exemple (examen 2025, suite).** Avec $f(x) = e^{\theta} e^{-x}$ sur $[\theta, +\infty[$ :

$$
\int_\theta^{+\infty} x e^{-x}\,dx = \big[-x e^{-x}\big]_\theta^{+\infty} + \int_\theta^{+\infty} e^{-x}\,dx = \theta e^{-\theta} + e^{-\theta}
$$

Donc $E(X) = e^{\theta}(\theta + 1)e^{-\theta} = \theta + 1$. Le crochet s'annule en $+\infty$ car $x e^{-x} \to 0$.

En répétant les parties, on obtient une formule à connaître par cœur (TD 5, exercice 2) :

$$
\int_0^{+\infty} t^n e^{-t}\,dt = n! \qquad (1,\ 1,\ 2,\ 6 \text{ pour } n = 0, 1, 2, 3)
$$

<details><summary>Vérifie-toi : Y a pour densité t e^(−t) pour t > 0. Que valent E(Y) et V(Y) ?</summary>

$E(Y) = \int_0^{\infty} t^2 e^{-t}\,dt = 2! = 2$ et $E(Y^2) = 3! = 6$, donc $V(Y) = 6 - 4 = 2$.

</details>

### Les lois usuelles

| Loi | Densité | $E(X)$ | $V(X)$ |
| --- | --- | --- | --- |
| Uniforme $\mathcal{U}_{[a,b]}$ | $\frac{1}{b-a}\mathbb{1}_{[a,b]}(x)$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ |
| Exponentielle $\mathcal{E}(\lambda)$ | $\lambda e^{-\lambda x}\mathbb{1}_{]0,+\infty[}(x)$ | $\frac{1}{\lambda}$ | $\frac{1}{\lambda^2}$ |
| Normale $\mathcal{N}(m, \sigma^2)$ | $\frac{1}{\sqrt{2\pi\sigma^2}} e^{-\frac{1}{2}\left(\frac{x-m}{\sigma}\right)^2}$ | $m$ | $\sigma^2$ |

La loi normale a sa propre leçon.

### La loi exponentielle et son absence de mémoire

Pour $X \sim \mathcal{E}(\lambda)$ et $t > 0$, $F_X(t) = 1 - e^{-\lambda t}$, donc la **queue** est $P(X > t) = e^{-\lambda t}$. Pour $t \le 0$, $P(X > t) = 1$. La moyenne $\frac{1}{\lambda}$ vient d'une intégration par parties, comme plus haut.

La loi exponentielle est **sans mémoire**. Si une pièce a déjà duré $s$ heures, sa durée de vie restante a la même loi que celle d'une pièce neuve. Pour $t > s \ge 0$, l'événement $\{X > t\}$ est inclus dans $\{X > s\}$. Donc $P(X > t \mid X > s) = \frac{P(X > t)}{P(X > s)}$, ce qui donne :

$$
P(X > t \mid X > s) = \frac{e^{-\lambda t}}{e^{-\lambda s}} = e^{-\lambda(t - s)} = P(X > t - s)
$$

**Exemple.** Une ampoule a une durée de vie moyenne de 1000 heures, donc $\lambda = \frac{1}{1000}$. Elle a déjà marché 500 heures. La chance qu'elle atteigne 1500 heures est $P(X > 1000) = e^{-1} \approx 0.368$, la même que pour une ampoule neuve.

### Minimum et maximum de deux durées de vie

Soient $X$ et $Y$ indépendantes. Deux astuces transforment « min » et « max » en produits.

- **Minimum :** $\min(X, Y) > t$ veut dire que les deux sont au-dessus de $t$. Donc $P(\min > t) = P(X > t)\,P(Y > t)$.
- **Maximum :** $\max(X, Y) \le t$ veut dire que les deux sont en dessous de $t$. Donc $P(\max \le t) = F_X(t)\,F_Y(t)$.

Avec $X \sim \mathcal{E}(\lambda)$ et $Y \sim \mathcal{E}(\mu)$ : $P(\min > t) = e^{-\lambda t}e^{-\mu t} = e^{-(\lambda + \mu)t}$. Donc **$\min(X, Y) \sim \mathcal{E}(\lambda + \mu)$** (TD 5, exercices 6 et 7). Deux pièces identiques donnent $\mathcal{E}(2\lambda)$.

C'est ainsi que le TD 5 modélise un système de deux composants. En **série**, il tombe en panne dès que le premier composant tombe en panne : $U = \min(X, Y)$. En **parallèle**, il tombe en panne quand les deux sont en panne : $U = \max(X, Y)$, donc $P(U \le t) = (1 - e^{-\lambda t})(1 - e^{-\mu t})$.

<details><summary>Vérifie-toi : deux ampoules indépendantes, chacune de durée de vie moyenne 1000 heures. Quel est le temps moyen avant la première panne ?</summary>

Le minimum suit $\mathcal{E}(\frac{2}{1000})$, donc sa moyenne vaut $\frac{1000}{2} = 500$ heures.

</details>

### Trouver la loi de $Y = g(X)$

C'est un classique des examens. La méthode passe toujours par $F$, car $F$ est une vraie probabilité et une densité non :

1. Écris $F_Y(t) = P(g(X) \le t)$.
2. Transforme-le en un événement sur $X$ et utilise $F_X$.
3. Dérive : $f_Y = F_Y'$, avec la dérivée d'une composée.

```mermaid
flowchart LR
  A["F_Y(t) = P(g(X) ≤ t)"] --> B["Isoler X : P(X ≤ ...)"]
  B --> C["L'écrire avec F_X"]
  C --> D["Dériver F_Y pour avoir f_Y"]
  D --> E["Dire où f_Y vaut 0"]
```
<p class="caption">Ne dérive jamais avant d'avoir un F : la dérivée d'une composée intervient à l'étape D.</p>

**$g$ croissante.** Pour $Y = \sqrt{X}$ : $F_Y(t) = P(X \le t^2) = F_X(t^2)$, donc $f_Y(t) = 2t\, f_X(t^2)$. Pour $Y = e^X$ avec $X \sim \mathcal{U}_{]-1,1[}$ (TD 5, exercice 3) : $F_Y(y) = P(X \le \ln y) = \frac{\ln y + 1}{2}$, donc $f_Y(y) = \frac{1}{2y}$ sur $]\frac{1}{e}, e[$.

**Un carré a deux branches.** Pour $Y = X^2$ et $t > 0$, $X^2 \le t$ veut dire $-\sqrt{t} \le X \le \sqrt{t}$ (TD 5, exercice 5) :

$$
F_Y(t) = F_X(\sqrt t) - F_X(-\sqrt t) \quad\Rightarrow\quad f_Y(t) = \frac{f_X(\sqrt t) + f_X(-\sqrt t)}{2\sqrt t}
$$

Pour $X \sim \mathcal{U}_{[-1,1]}$, cela donne $f_Y(t) = \frac{1}{2\sqrt t}$ sur $]0, 1]$.

### Simuler une loi à partir d'une uniforme

Un ordinateur ne tire que des nombres uniformes $U$ sur $]0, 1[$. Le TD 5, exercice 4 montre comment en faire une loi exponentielle. Soit $\lambda > 0$ et $X = -\frac{1}{\lambda}\ln U$. Pour $t > 0$ :

$$
F_X(t) = P(-\ln U \le \lambda t) = P(U \ge e^{-\lambda t}) = 1 - e^{-\lambda t}
$$

Pour $t \le 0$, $F_X(t) = 0$. Donc $X \sim \mathcal{E}(\lambda)$. L'idée derrière est de résoudre $u = F(x)$ en $x$, ici $u = 1 - e^{-\lambda x}$. Prendre $U$ ou $1 - U$ ne change rien, car les deux sont uniformes. Avec $\lambda = 2$, le tirage $U = 0.5$ donne $X = \frac{\ln 2}{2} \approx 0.347$.

<details><summary>Vérifie-toi : X est uniforme sur [0, 10]. Que vaut P(2 < X < 5) ?</summary>

$\int_2^5 \frac{1}{10}\,dx = \frac{3}{10}$.

</details>

### Exemple résolu : l'examen 2025, exercice 2

**Énoncé.** $f_X(x) = \lambda e^{-x}$ pour $x \ge \theta$, 0 sinon, avec $\theta > 0$. (1) Trouver $\lambda$. (2) Calculer $E(X)$. (3) $X$ est une durée de vie en jours de moyenne 200 : trouver $\theta$. (4) Trouver la densité de $Y = \sqrt{X}$.

**Étape 1.** L'intégrale doit valoir 1 : $\lambda \int_\theta^{\infty} e^{-x}\,dx = \lambda e^{-\theta} = 1$, donc $\lambda = e^{\theta}$.

**Étape 2.** Par parties avec $u = x$, $v' = e^{-x}$ : $\int_\theta^\infty x e^{-x}\,dx = (\theta + 1)e^{-\theta}$. Donc $E(X) = e^{\theta}(\theta + 1)e^{-\theta} = \theta + 1$.

**Étape 3.** $\theta + 1 = 200$, donc $\theta = 199$.

**Étape 4.** $X \ge \theta$, donc $Y \ge \sqrt\theta$. Pour $y \ge \sqrt\theta$ : $F_Y(y) = P(X \le y^2) = F_X(y^2)$. Dérive avec la règle de la composée : $f_Y(y) = 2y\, f_X(y^2) = 2y\, e^{\theta - y^2}$, et $f_Y(y) = 0$ pour $y < \sqrt\theta$.

**Vérifie le résultat.** Pose $x = y^2$ : $\int_{\sqrt\theta}^{\infty} 2y\, e^{\theta - y^2}\,dy = e^{\theta}\int_\theta^\infty e^{-x}\,dx = 1$. La densité de $Y$ a bien une intégrale égale à 1.

### Erreurs fréquentes

- **Lire $f(x)$ comme une probabilité.** Une densité peut dépasser 1 ; seules les aires sont des probabilités.
- **Oublier l'indicatrice.** En dehors de son intervalle, la densité vaut 0, donc n'intègre que là où elle ne l'est pas.
- **Dériver sans la règle de la composée.** Si $F_Y(t) = F_X(t^2)$, alors $f_Y(t) = 2t\, f_X(t^2)$.
- **Oublier la branche négative pour $X^2$.** $X^2 \le t$ autorise aussi des $X$ négatifs.
- **Oublier le crochet dans une intégration par parties.** $[-x e^{-x}]_\theta^\infty$ donne $\theta e^{-\theta}$, pas 0.
- **Multiplier les densités pour un minimum.** Multiplie les queues $P(X > t)\,P(Y > t)$, puis lis la loi.

### En une phrase

Les probabilités sont des aires sous la densité, et toute question de loi passe par $F$ : l'aire 1 fixe un paramètre, les queues donnent un minimum, et $F_Y'$ donne une nouvelle densité.

## Learn (beginner)

### Ce que tu sauras faire

- Trouver la constante manquante d'une densité, et calculer une probabilité comme une intégrale.
- Calculer $E(X)$ et $V(X)$, y compris avec une intégration par parties.
- Utiliser la loi exponentielle : sa queue, sa moyenne et son absence de mémoire.
- Trouver la loi de la première et de la dernière de deux durées de vie.
- Trouver la densité de $Y = g(X)$, et transformer un nombre uniforme en nombre exponentiel.

### Étape 0 : les maths qu'il te faut ici

Tu vas intégrer et dériver à chaque question. Si une ligne ci-dessous te paraît nouvelle, ouvre **Les maths qu'il te faut d'abord** avant de continuer.

- Une primitive de $x^n$ est $\frac{x^{n+1}}{n+1}$. Exemple : $\int_0^3 x^2\,dx = \left[\frac{x^3}{3}\right]_0^3 = \frac{27}{3} - 0 = 9$.
- Une primitive de $e^{-\lambda x}$ est $-\frac{1}{\lambda}e^{-\lambda x}$, et $e^{-\lambda x} \to 0$ en $+\infty$.
- $\int_0^{+\infty} t^n e^{-t}\,dt = n!$, donc $\int_0^\infty t e^{-t}dt = 1$, $\int_0^\infty t^2 e^{-t}dt = 2$, $\int_0^\infty t^3 e^{-t}dt = 6$.
- $\mathbb{1}_{[0,\theta]}(x)$ vaut 1 sur $[0, \theta]$ et 0 ailleurs : on intègre seulement sur $[0, \theta]$.
- Dérivée composée : la dérivée de $F(t^2)$ est $2t\,F'(t^2)$, celle de $F(\ln y)$ est $\frac{1}{y}F'(\ln y)$.

<details><summary>Essaie : calcule ∫₀¹ 2x dx ligne par ligne.</summary>

Une primitive de $2x$ est $x^2$. Borne du haut : $1^2 = 1$. Borne du bas : $0^2 = 0$. On soustrait : $1 - 0 = 1$.

</details>

### Étape 1 : pourquoi « exactement 7 » n'a plus de sens

Combien de temps vas-tu attendre chez le médecin ? 7 minutes ? 7,2 ? 7,2381... ? Le temps peut prendre une infinité de valeurs. La chance de tomber sur une valeur exacte vaut 0.

Donc pour les grandeurs continues, on ne demande jamais « exactement 7 ? ». On demande « **entre** 5 et 10 ? ». Une telle variable est dite **continue**.

<details><summary>Essaie : X est un temps d'attente. P(X < 5) et P(X ≤ 5) sont-elles différentes ?</summary>

Non. Elles diffèrent de $P(X = 5)$, qui vaut 0 pour une variable continue.

</details>

### Étape 2 : une probabilité est une aire

Imagine une courbe au-dessus de la droite des nombres, la **densité** $f$. La chance que $X$ tombe entre $a$ et $b$ est l'**aire sous la courbe** entre $a$ et $b$ :

$$
P(a < X < b) = \int_a^b f(x)\,dx
$$

Deux règles font d'une courbe une densité. Elle n'est jamais sous 0, car les aires sont des probabilités. Son aire totale vaut 1, car $X$ tombe forcément quelque part.

Par exemple, un bus passe à un moment au hasard dans les 3 prochaines minutes. La densité est plate : hauteur $\frac{1}{3}$ sur $[0, 3]$. La chance d'attendre au plus 2 minutes est le rectangle $2 \times \frac{1}{3} = \frac{2}{3}$. Cette loi plate est la loi **uniforme** sur $[a, b]$, de hauteur $\frac{1}{b-a}$.

<details><summary>Essaie : f(x) = 2 sur [0, 0.5] et 0 ailleurs. Est-ce une densité, même si 2 dépasse 1 ?</summary>

Oui. Elle n'est jamais négative et son aire vaut $0.5 \times 2 = 1$. Une hauteur n'est pas une probabilité, seule une aire l'est.

</details>

### Étape 3 : trouver la constante manquante

Les examens écrivent souvent $f(x) = c\,x^2$ sur $[0, 3]$ et demandent $c$. Tu utilises la règle « l'aire totale vaut 1 ». N'intègre que là où $f$ n'est pas nulle.

Ici $\int_0^3 c\,x^2\,dx = c \cdot \frac{3^3}{3} = 9c$. Pose $9c = 1$, donc $c = \frac{1}{9}$.

Avec une exponentielle, l'intégrale de $e^{-x}$ de $\theta$ à $+\infty$ vaut $e^{-\theta}$. Donc $f(x) = \lambda e^{-x}$ sur $[\theta, +\infty[$ demande $\lambda e^{-\theta} = 1$, c'est-à-dire $\lambda = e^{\theta}$.

<details><summary>Essaie : f(x) = c x sur [0, 2]. Que vaut c ?</summary>

$\int_0^2 c\,x\,dx = c \cdot \frac{4}{2} = 2c = 1$, donc $c = \frac{1}{2}$.

</details>

### Étape 4 : de la densité à F

La **fonction de répartition** $F(t) = P(X \le t)$ est l'aire à gauche de $t$. Dans l'autre sens, la densité est la pente de $F$ : $f = F'$.

Pour $f(x) = \frac{x}{2}$ sur $[0, 2]$ : quand $0 \le t \le 2$, $F(t) = \int_0^t \frac{x}{2}\,dx = \frac{t^2}{4}$. Avant 0, $F(t) = 0$. Après 2, $F(t) = 1$.

<details><summary>Essaie : avec cette F, que vaut P(X > 1) ?</summary>

$1 - F(1) = 1 - \frac{1}{4} = \frac{3}{4}$.

</details>

### Étape 5 : la moyenne, avec une intégrale

La **moyenne** remplace la somme discrète par une intégrale : $E(X) = \int x\,f(x)\,dx$. La variance reste $V(X) = E(X^2) - E(X)^2$, avec $E(X^2) = \int x^2 f(x)\,dx$.

Quand $f$ contient $e^{-x}$, il faut une **intégration par parties** : $\int u\,v' = [u\,v] - \int u'\,v$. Prends $u = x$ (il devient 1) et $v' = e^{-x}$ (donc $v = -e^{-x}$) :

$$
\int_0^{+\infty} x e^{-x}\,dx = \big[-x e^{-x}\big]_0^{+\infty} + \int_0^{+\infty} e^{-x}\,dx = 0 + 1 = 1
$$

En la répétant, on obtient le raccourci $\int_0^{\infty} t^n e^{-t}\,dt = n!$. Donc $\int_0^\infty t^2 e^{-t}\,dt = 2$ et $\int_0^\infty t^3 e^{-t}\,dt = 6$.

<details><summary>Essaie : f(x) = x/2 sur [0, 2]. Que vaut E(X) ?</summary>

$\int_0^2 x \cdot \frac{x}{2}\,dx = \frac{2^3}{6} = \frac{4}{3}$. C'est au-dessus de 1, le milieu, car la densité est plus haute à droite.

</details>

### Étape 6 : la loi exponentielle, une durée de vie sans mémoire

La durée de vie d'une pièce est souvent **exponentielle** $\mathcal{E}(\lambda)$, de densité $\lambda e^{-\lambda x}$ pour $x > 0$. Sa moyenne vaut $\frac{1}{\lambda}$. La chance qu'elle dure plus de $t$ vaut simplement $P(X > t) = e^{-\lambda t}$.

Elle est **sans mémoire**. Une pièce qui a déjà marché $s$ heures se comporte comme une neuve : $P(X > s + t \mid X > s) = P(X > t)$. Preuve : divise les queues, $\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}} = e^{-\lambda t}$.

<details><summary>Essaie : une ampoule dure 1000 heures en moyenne et a déjà marché 500 heures. Chance qu'elle marche encore à 1500 heures ?</summary>

$\lambda = \frac{1}{1000}$. Par l'absence de mémoire, c'est $P(X > 1000) = e^{-1} \approx 0.368$.

</details>

### Étape 7 : la première et la dernière à casser

Deux pièces indépendantes de durées de vie $X$ et $Y$. La **première** panne est $\min(X, Y)$. Le système tourne encore à $t$ seulement si les deux tournent :

$$
P(\min(X, Y) > t) = P(X > t) \times P(Y > t)
$$

Avec $\mathcal{E}(\lambda)$ et $\mathcal{E}(\mu)$, cela vaut $e^{-(\lambda + \mu)t}$, donc le minimum suit $\mathcal{E}(\lambda + \mu)$. La **dernière** panne est $\max(X, Y)$. Elle a eu lieu avant $t$ seulement si les deux pannes ont eu lieu : $P(\max \le t) = F_X(t) \times F_Y(t)$.

<details><summary>Essaie : deux pièces, chacune E(0.001). Chance que les deux marchent encore à 1000 heures ?</summary>

$e^{-0.002 \times 1000} = e^{-2} \approx 0.135$.

</details>

### Étape 8 : la densité de $Y = g(X)$

« Trouve la densité de $Y = \sqrt X$ » tombe dans presque chaque examen. N'attaque jamais la densité directement. Passe par $F$ :

1. $F_Y(t) = P(Y \le t)$.
2. Remplace $Y$ par sa formule et isole $X$ : $P(\sqrt{X} \le t) = P(X \le t^2) = F_X(t^2)$.
3. Dérive avec la règle de la composée : $f_Y(t) = 2t\, f_X(t^2)$.

Pour $Y = X^2$, pense au côté négatif : $X^2 \le t$ veut dire $-\sqrt t \le X \le \sqrt t$.

<details><summary>Essaie : X est uniforme sur [0, 1] et Y = 2X. Quelle est la densité de Y ?</summary>

$F_Y(t) = P(X \le \frac{t}{2}) = \frac{t}{2}$ pour $0 \le t \le 2$. Dérive : $f_Y(t) = \frac{1}{2}$ sur $[0, 2]$. $Y$ est uniforme sur $[0, 2]$.

</details>

### Étape 9 : fabriquer une exponentielle à partir d'une uniforme

Un ordinateur tire des nombres uniformes $U$ entre 0 et 1. Pour obtenir une durée de vie exponentielle, utilise $X = -\frac{1}{\lambda}\ln U$.

Pourquoi ? $X > t$ veut dire $\ln U < -\lambda t$, c'est-à-dire $U < e^{-\lambda t}$. Une uniforme $U$ est sous un nombre $a$ avec la probabilité $a$, donc $P(X > t) = e^{-\lambda t}$. C'est la queue exponentielle.

<details><summary>Essaie : λ = 2 et l'ordinateur tire U = 0.5. Que vaut X ?</summary>

$X = -\frac{1}{2}\ln 0.5 = \frac{\ln 2}{2} \approx 0.347$.

</details>

### Méthode pour l'examen : une densité avec un paramètre

1. Écris où $f$ n'est pas nulle.
2. Intègre $f$ sur cet intervalle et pose le résultat égal à 1. Résous pour la constante.
3. $E(X) = \int x f(x)\,dx$. Avec $e^{-x}$, intègre par parties avec $u = x$.
4. $V(X) = E(X^2) - E(X)^2$.
5. Si un fait est donné (« la moyenne vaut 200 »), pose ta formule égale à ce fait et résous.

### Méthode pour l'examen : la loi de $Y = g(X)$

1. Trouve les valeurs de $Y$ à partir de celles de $X$.
2. Pour $t$ dans cet intervalle, écris $F_Y(t) = P(g(X) \le t)$ comme un événement sur $X$.
3. Écris-le avec $F_X$. Pour $X^2$, utilise les deux branches.
4. Dérive avec la règle de la composée. Écris $f_Y = 0$ en dehors de l'intervalle.

### Méthode pour l'examen : une probabilité « sachant que »

1. Écris la condition : $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$.
2. Transforme $A \cap B$ en un seul intervalle : « $Y < 4$ et $Y > 1$ » donne $1 < Y < 4$.
3. Calcule $F$ une fois, puis $P(1 < Y < 4) = F(4) - F(1)$ et $P(Y > 1) = 1 - F(1)$.
4. Divise. Garde les exponentielles exactes jusqu'à la dernière ligne (Série 3, exercice 2 : $1 - \frac{5}{2}e^{-3} \approx 0.8755$).

### Méthode pour l'examen : durées de vie exponentielles

1. Queue : $P(X > t) = e^{-\lambda t}$, et $P(X \le t) = 1 - e^{-\lambda t}$.
2. « A déjà duré $s$ » : divise les queues, ou utilise l'absence de mémoire.
3. Première panne (série) : multiplie les queues, tu obtiens $\mathcal{E}(\lambda + \mu)$.
4. Dernière panne (parallèle) : multiplie les $F$.

### Exercice type examen, résolu lentement

**Exercice.** $X$ a pour densité $f(x) = c\,x^2$ sur $[0, \theta]$ et 0 ailleurs, avec $\theta > 0$.

1. Trouve $c$.
2. Calcule $E(X)$ et $V(X)$.
3. La moyenne vaut 6. Trouve $\theta$, puis $P(X < \frac{\theta}{2})$.
4. Trouve la densité de $Y = \sqrt X$.

**Question 1.** L'aire totale vaut 1 : $\int_0^\theta c\,x^2\,dx = c\,\frac{\theta^3}{3} = 1$. Donc $c = \frac{3}{\theta^3}$.

**Question 2.** $E(X) = \int_0^\theta x \cdot \frac{3x^2}{\theta^3}\,dx = \frac{3}{\theta^3} \cdot \frac{\theta^4}{4} = \frac{3\theta}{4}$. Puis $E(X^2) = \frac{3}{\theta^3} \cdot \frac{\theta^5}{5} = \frac{3\theta^2}{5}$. Donc $V(X) = \frac{3\theta^2}{5} - \frac{9\theta^2}{16} = \frac{48 - 45}{80}\theta^2 = \frac{3\theta^2}{80}$.

**Question 3.** $\frac{3\theta}{4} = 6$, donc $\theta = 8$. Alors $P(X < \frac{\theta}{2}) = \int_0^{\theta/2} \frac{3x^2}{\theta^3}\,dx = \frac{(\theta/2)^3}{\theta^3} = \frac{1}{8}$. C'est logique : la densité est petite près de 0, donc la moitié gauche contient peu d'aire.

**Question 4.** $X$ est dans $[0, \theta]$, donc $Y$ est dans $[0, \sqrt\theta]$. Pour $t$ dans cet intervalle, $F_Y(t) = P(X \le t^2) = F_X(t^2)$. Dérive : $f_Y(t) = 2t \cdot \frac{3t^4}{\theta^3} = \frac{6t^5}{\theta^3}$ sur $[0, \sqrt\theta]$, et 0 ailleurs.

Vérification : $\int_0^{\sqrt\theta} \frac{6t^5}{\theta^3}\,dt = \frac{(\sqrt\theta)^6}{\theta^3} = 1$, c'est bon.

### À retenir

- Les probabilités sont des aires ; une densité est $\ge 0$ et d'aire totale 1.
- Une constante manquante : pose l'intégrale égale à 1.
- $E(X) = \int x f(x)\,dx$ ; avec $e^{-x}$, intègre par parties ($u = x$). Aussi $\int_0^\infty t^n e^{-t}\,dt = n!$.
- Exponentielle : $P(X > t) = e^{-\lambda t}$, moyenne $\frac{1}{\lambda}$, sans mémoire.
- Min d'exponentielles indépendantes : $\mathcal{E}(\lambda + \mu)$. Max : multiplie les $F$.
- Loi de $g(X)$ : passe par $F$, puis dérive avec la règle de la composée.

## Key points

- $P(X = a) = 0$ ; les probabilités sont des $\int_a^b f(x)\,dx$.
- Densité : $f \ge 0$ et $\int_{\mathbb{R}} f = 1$ ; $F_X' = f$. Un paramètre se trouve en posant l'intégrale égale à 1.
- $E(X) = \int x f(x)\,dx$ et $E(g(X)) = \int g(x) f(x)\,dx$ ; par parties pour $x e^{-x}$ ; $\int_0^\infty t^n e^{-t}dt = n!$.
- Uniforme sur $[a,b]$ : moyenne $\frac{a+b}{2}$, variance $\frac{(b-a)^2}{12}$.
- Exponentielle $\mathcal{E}(\lambda)$ : $P(X > t) = e^{-\lambda t}$, moyenne $\frac{1}{\lambda}$, sans mémoire.
- Indépendantes : $P(\min > t) = P(X > t)P(Y > t)$ et $P(\max \le t) = F_X(t)F_Y(t)$ ; le min de $\mathcal{E}(\lambda)$ et $\mathcal{E}(\mu)$ est $\mathcal{E}(\lambda + \mu)$.
- Loi de $g(X)$ : calcule d'abord $F_Y$, puis dérive.
- $-\frac{1}{\lambda}\ln U$ avec $U$ uniforme sur $]0, 1[$ suit $\mathcal{E}(\lambda)$.

## Cards

Q: Les deux conditions pour que $f$ soit une densité ?
A: $f \ge 0$ et $\int_{\mathbb{R}} f(x)\,dx = 1$

Q: Lien entre $F_X$ et la densité $f_X$ ?
A: $F_X(t) = \int_{-\infty}^{t} f_X(x)\,dx$ et $F_X' = f_X$

Q: $P(X = a)$ pour une variable à densité ?
A: 0

Q: Loi exponentielle $\mathcal{E}(\lambda)$ : densité, moyenne, $P(X > t)$ ?
A: $\lambda e^{-\lambda x}$ pour $x > 0$ ; moyenne $\frac{1}{\lambda}$ ; $P(X > t) = e^{-\lambda t}$

Q: Moyenne et variance de $\mathcal{U}_{[a,b]}$ ?
A: $\frac{a+b}{2}$ et $\frac{(b-a)^2}{12}$

Q: Méthode pour trouver la densité de $Y = g(X)$ ?
A: Calculer $F_Y(t) = P(g(X) \le t)$ grâce à $F_X$, puis dériver.

densité de probabilité :: fonction $f \ge 0$ d'intégrale 1 dont les aires donnent les probabilités

Q: $\int_0^{+\infty} t^n e^{-t}\,dt$ ?
A: $n!$ (par intégrations par parties successives)

Q: Absence de mémoire de $\mathcal{E}(\lambda)$ ?
A: $P(X > s + t \mid X > s) = P(X > t)$, car $\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}} = e^{-\lambda t}$

Q: $X \sim \mathcal{E}(\lambda)$, $Y \sim \mathcal{E}(\mu)$ indépendantes : loi de $\min(X, Y)$ ?
A: $\mathcal{E}(\lambda + \mu)$, car $P(\min > t) = e^{-\lambda t}e^{-\mu t}$

Q: $X$, $Y$ indépendantes : $P(\max(X, Y) \le t)$ ?
A: $F_X(t)\,F_Y(t)$ : les deux doivent être sous $t$

Q: Densité de $Y = X^2$ pour $t > 0$ ?
A: $f_Y(t) = \frac{f_X(\sqrt t) + f_X(-\sqrt t)}{2\sqrt t}$

Q: $U$ uniforme sur $]0, 1[$. Loi de $-\frac{1}{\lambda}\ln U$ ?
A: Exponentielle $\mathcal{E}(\lambda)$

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
> Règle de la composée : la dérivée de $t^2$ est $2t$.

### $X \sim \mathcal{E}(\lambda)$. Que vaut $P(X > 5 \mid X > 2)$ ?
- [ ] $e^{-5\lambda}$
- [x] $e^{-3\lambda}$
- [ ] $e^{-2\lambda}$
> Sans mémoire : la pièce se comporte comme neuve pour les 3 unités restantes.

### $X \sim \mathcal{E}(1)$ et $Y \sim \mathcal{E}(3)$ sont indépendantes. $\min(X, Y)$ suit...
- [ ] $\mathcal{E}(3)$
- [ ] $\mathcal{E}(\frac{3}{4})$
- [x] $\mathcal{E}(4)$
> Multiplie les queues : $e^{-t}e^{-3t} = e^{-4t}$.

## Practice

1. Trouve $c$ pour que $f(x) = c\,x^2\,\mathbb{1}_{[0,3]}(x)$ soit une densité, puis calcule $E(X)$.
   <details><summary>Solution</summary>

   $\int_0^3 c x^2\,dx = 9c = 1$, donc $c = \frac{1}{9}$. Alors $E(X) = \int_0^3 \frac{x^3}{9}\,dx = \frac{81}{36} = \frac{9}{4}$.

   </details>
2. $X \sim \mathcal{E}(\lambda)$. Trouve la densité de $Y = X^2$.
   <details><summary>Solution</summary>

   Pour $t > 0$ : $F_Y(t) = P(X \le \sqrt{t}) = 1 - e^{-\lambda\sqrt{t}}$. Donc $f_Y(t) = \frac{\lambda}{2\sqrt{t}} e^{-\lambda\sqrt{t}}$ pour $t > 0$, et 0 sinon.

   </details>
3. (TD 5, exercice 1) $X$ a pour densité $\frac{2x}{\theta^2}$ sur $[0, \theta]$. Calcule $E(X)$, $V(X)$ et $P(X < \frac{\theta}{4})$.
   <details><summary>Solution</summary>

   $E(X) = \frac{2}{\theta^2}\cdot\frac{\theta^3}{3} = \frac{2\theta}{3}$ et $E(X^2) = \frac{2}{\theta^2}\cdot\frac{\theta^4}{4} = \frac{\theta^2}{2}$. Donc $V(X) = \frac{\theta^2}{2} - \frac{4\theta^2}{9} = \frac{\theta^2}{18}$. Alors $P(X < \frac{\theta}{4}) = \frac{1}{16}$.

   </details>
4. (TD 5, exercice 2) Une durée de vie $Y$ a pour densité $c\,t\,e^{-t}$ pour $t > 0$. Trouve $c$, $E(Y)$, $V(Y)$ et $P(Y < 4 \mid Y > 1)$.
   <details><summary>Solution</summary>

   $\int_0^\infty t e^{-t}\,dt = 1! = 1$, donc $c = 1$. $E(Y) = 2! = 2$, $E(Y^2) = 3! = 6$, $V(Y) = 2$. Par parties, $P(Y > t) = (1 + t)e^{-t}$. Donc $P(Y < 4 \mid Y > 1) = \frac{2e^{-1} - 5e^{-4}}{2e^{-1}} \approx 0.876$.

   </details>
5. (TD 5, exercice 3) $X$ est uniforme sur $]-1, 1[$ et $Y = e^X$. Trouve la densité de $Y$ et $E(Y)$.
   <details><summary>Solution</summary>

   Pour $y \in \,]\frac{1}{e}, e[$ : $F_Y(y) = P(X \le \ln y) = \frac{\ln y + 1}{2}$, donc $f_Y(y) = \frac{1}{2y}$ sur cet intervalle et 0 ailleurs. $E(Y) = \int_{1/e}^{e} \frac{y}{2y}\,dy = \frac{e - e^{-1}}{2} \approx 1.175$.

   </details>
6. (TD 5, exercice 7) Un système a deux composants indépendants, chacun $\mathcal{E}(\lambda)$. Trouve $P(U \le t)$ quand il tombe en panne à la première panne, puis quand il ne tombe en panne que si les deux sont en panne.
   <details><summary>Solution</summary>

   Série : $U = \min(X, Y)$, $P(U \le t) = 1 - e^{-2\lambda t}$, donc $U \sim \mathcal{E}(2\lambda)$. Parallèle : $U = \max(X, Y)$, $P(U \le t) = (1 - e^{-\lambda t})^2$.

   </details>
