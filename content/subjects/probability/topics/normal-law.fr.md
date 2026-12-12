---
id: normal-law
title: La loi normale
lang: fr
---

## Learn

La loi normale (gaussienne) modélise tout ce qui est la somme de nombreux petits effets : des temps de trajet, des notes, des erreurs de mesure. À l'examen final de 2025, elle valait 11 points sur 20. Chaque question utilise le même geste : **centrer-réduire, puis lire la table**.

### Définition

$X \sim \mathcal{N}(m, \sigma^2)$, avec $m \in \mathbb{R}$ et $\sigma > 0$, quand sa densité est :

$$
f(x) = \frac{1}{\sqrt{2\pi\sigma^2}} \exp\left[-\frac{1}{2}\left(\frac{x - m}{\sigma}\right)^2\right]
$$

Alors $E(X) = m$ et $V(X) = \sigma^2$. Les preuves utilisent le changement de variable $y = \frac{x - m}{\sigma}$ et $\int_{\mathbb{R}} e^{-y^2/2}\,dy = \sqrt{2\pi}$.

Attention à la notation : le second paramètre est la **variance**. $\mathcal{N}(13, 3^2)$ a un écart-type de 3.

### La loi normale centrée réduite

$\mathcal{N}(0, 1)$ est la *loi normale centrée réduite*. Sa fonction de répartition se note $\Phi$ :

$$
\Phi(t) = P(U \le t) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{t} e^{-x^2/2}\,dx
$$

Il n'y a pas de formule pour $\Phi$ ; on la lit dans la table. Deux faits permettent à la table de couvrir tous les cas :

- **Symétrie :** $\Phi(-t) = 1 - \Phi(t)$. La table ne liste que $t \ge 0$.
- **Fractiles :** $\Phi$ est continue et strictement croissante, donc elle a une réciproque $\Phi^{-1}$ (le *fractile*). Pour $\alpha < 0.5$, $\Phi^{-1}(\alpha) = -\Phi^{-1}(1 - \alpha)$.

Les valeurs que tu utiliseras sans cesse :

| $\Phi(1)$ | $\Phi(1.645)$ | $\Phi(1.96)$ | $\Phi^{-1}(0.90)$ | $\Phi^{-1}(0.95)$ | $\Phi^{-1}(0.975)$ |
| --- | --- | --- | --- | --- | --- |
| 0.8413 | 0.95 | 0.975 | 1.2816 | 1.6449 | 1.96 |

### Centrer-réduire

La loi normale est stable par transformation affine : si $X \sim \mathcal{N}(m, \sigma^2)$ et $a \neq 0$, alors $aX + b \sim \mathcal{N}(am + b, (a\sigma)^2)$. Avec $a = \frac{1}{\sigma}$ et $b = -\frac{m}{\sigma}$ :

$$
\frac{X - m}{\sigma} \sim \mathcal{N}(0, 1)
\qquad\text{donc}\qquad
P(X \le t) = \Phi\left(\frac{t - m}{\sigma}\right)
$$

<visual name="bell-area"></visual>

### Exemple complet (du cours)

$X \sim \mathcal{N}(101, 1.5^2)$.

1. $P(X < 100) = \Phi\left(\frac{100 - 101}{1.5}\right) = \Phi(-0.67) = 1 - \Phi(0.67) \approx 0.25$.
2. $P(X > 103) = 1 - \Phi\left(\frac{2}{1.5}\right) = 1 - \Phi(1.33) \approx 0.0918$.
3. Trouver $m$ (avec $\sigma = 1.5$) pour que $P(X \ge 99) \ge 0.95$ :

$$
1 - \Phi\left(\frac{99 - m}{1.5}\right) \ge 0.95 \iff \frac{99 - m}{1.5} \le \Phi^{-1}(0.05) = -1.6449 \iff m \ge 101.47
$$

### Sommes de variables normales indépendantes

Si $X \sim \mathcal{N}(m_1, \sigma_1^2)$ et $Y \sim \mathcal{N}(m_2, \sigma_2^2)$ sont **indépendantes**, alors :

$$
aX + bY \sim \mathcal{N}\left(a m_1 + b m_2,\ a^2\sigma_1^2 + b^2\sigma_2^2\right)
$$

Les moyennes se combinent comme $E$, les variances comme $V$ pour des variables indépendantes.

**Exemple (examen 2025, ex. 3).** $X \sim \mathcal{N}(7, 1)$ et $Y \sim \mathcal{N}(6, 3)$, indépendantes : $X + Y \sim \mathcal{N}(13, 4)$.

### Le théorème central limite

Soient $X_1, \dots, X_n$ indépendantes de même loi, d'espérance $m$ et de variance $\sigma^2$. Soit $S_n = \frac{1}{n}\sum X_i$, donc $E(S_n) = m$ et $V(S_n) = \frac{\sigma^2}{n}$. Alors, pour tout $t$ :

$$
P\left(\frac{S_n - m}{\sigma / \sqrt{n}} \le t\right) \xrightarrow[n \to \infty]{} \Phi(t)
$$

Une moyenne de nombreux morceaux indépendants est approximativement normale, quelle que soit la loi de chaque morceau. C'est pour cela que la loi normale apparaît partout.

<details><summary>Vérifie-toi : X ~ N(20, 4²). Que vaut P(X ≤ 24) ?</summary>

$\Phi\left(\frac{24 - 20}{4}\right) = \Phi(1) \approx 0.8413$.

</details>

### Erreurs fréquentes

- Diviser par la variance au lieu de l'écart-type. Dans $\mathcal{N}(16, 4)$, on divise par 2.
- Chercher une valeur négative dans la table. Utilise $\Phi(-t) = 1 - \Phi(t)$.
- Additionner les écarts-types. On additionne les **variances**, et seulement pour des variables indépendantes.

## Learn (beginner)

### La cloche

Mesure le temps de trajet du même bus chaque jour pendant un an. La plupart des jours, il met environ 13 minutes. Certains jours 11 ou 15. Très rarement 5 ou 21. Dessine combien de fois chaque temps arrive et tu obtiens une **cloche**.

Cette cloche est la loi normale. Deux nombres la décrivent :

- $m$, le milieu de la cloche (la moyenne) ;
- $\sigma$, sa largeur (l'écart-type).

On écrit $\mathcal{N}(m, \sigma^2)$. Attention : le second nombre est $\sigma^2$, le carré. $\mathcal{N}(13, 9)$ veut dire un écart-type de 3.

### Les chances sont des aires sous la cloche

Comme pour toute densité, les probabilités sont des aires. « En retard » veut dire que le trajet dure plus que le temps dont tu disposes. C'est l'aire à droite de ta limite.

Joue avec. Déplace la limite et regarde l'aire colorée grandir et rétrécir.

<visual name="bell-area"></visual>

### Une seule table pour toutes les cloches

Chaque cloche d'examen a un $m$ et un $\sigma$ différents. Mais il n'y a qu'une table : celle de $\mathcal{N}(0, 1)$, la cloche centrée en 0 d'écart-type 1. Ses aires se notent $\Phi(t) = P(U \le t)$.

L'astuce est de transformer ta cloche en celle-là. Demande-toi : **à combien d'écarts-types du milieu se trouve ma limite ?**

$$
z = \frac{\text{limite} - m}{\sigma}
$$

Alors $P(X \le \text{limite}) = \Phi(z)$.

### Exemple complet, pas à pas

Un trajet dure $\mathcal{N}(13, 3^2)$ minutes. Tu pars à 8h45 et tu dois arriver avant 9h00, donc tu as 15 minutes. Chance d'être en retard ?

1. Écart-type : $\sigma = 3$.
2. À quelle distance est 15 ? $z = \frac{15 - 13}{3} \approx 0.67$ écart-type.
3. À l'heure, c'est $\Phi(0.67) \approx 0.7486$ (d'après la table).
4. En retard, c'est le reste : $1 - 0.7486 = 0.2514$, environ 25 %.

C'est l'exercice 4 de l'examen de 2025.

### z négatif ? Retourne-le

La table ne montre que les $z$ positifs. La cloche est symétrique, donc l'aire à gauche de $-z$ est égale à l'aire à droite de $+z$ :

$$
\Phi(-z) = 1 - \Phi(z)
$$

### Revenir en arrière : « avec 90 % de chance »

Parfois, on connaît la chance et on veut la limite. « À quelle heure doit-il partir pour être à l'heure 90 % du temps ? »

1. Trouve $z$ tel que $\Phi(z) = 0.90$. La seconde table donne $z = 1.2816$.
2. Annule le centrage-réduction : limite $= m + z\sigma = 13 + 1.2816 \times 3 \approx 16.84$ minutes.
3. Il doit partir environ 17 minutes avant 9h00, donc à 8h43.

### Additionner deux trajets indépendants

Train puis bus, indépendants : le total est aussi normal. On additionne les moyennes, et on additionne les **variances** (pas les écarts-types).

$\mathcal{N}(16, 4) + \mathcal{N}(9, 1) = \mathcal{N}(25, 5)$, donc l'écart-type du total vaut $\sqrt{5}$.

### Erreurs des étudiants

- Diviser par $\sigma^2$ au lieu de $\sigma$.
- Additionner les écarts-types : $2 + 1 = 3$ est faux ; c'est $\sqrt{4 + 1}$.

### En une phrase

Transforme ta limite en « combien d'écarts-types depuis le milieu », $z = \frac{t - m}{\sigma}$, et lis $\Phi(z)$ dans la table.

<details><summary>Vérifie-toi : les notes suivent N(12, 2²). Chance d'avoir plus de 14 ?</summary>

$z = \frac{14 - 12}{2} = 1$, donc $1 - \Phi(1) \approx 0.1587$, environ 16 %.

</details>

## Key points

- $X \sim \mathcal{N}(m, \sigma^2)$ : $E(X) = m$, $V(X) = \sigma^2$.
- Centrer-réduire : $\frac{X - m}{\sigma} \sim \mathcal{N}(0,1)$, donc $P(X \le t) = \Phi\left(\frac{t-m}{\sigma}\right)$.
- $\Phi(-t) = 1 - \Phi(t)$ et $\Phi^{-1}(\alpha) = -\Phi^{-1}(1-\alpha)$.
- Indépendantes : $aX + bY \sim \mathcal{N}(am_1 + bm_2, a^2\sigma_1^2 + b^2\sigma_2^2)$.
- Théorème central limite : les moyennes de nombreux morceaux indépendants sont approximativement normales.

## Cards

Q: Comment centrer-réduire $X \sim \mathcal{N}(m, \sigma^2)$ ?
A: $\frac{X - m}{\sigma} \sim \mathcal{N}(0, 1)$

Q: $\Phi(-t)$ ?
A: $1 - \Phi(t)$

Q: $\Phi^{-1}(0.95)$ et $\Phi^{-1}(0.90)$ ?
A: 1.6449 et 1.2816

Q: $\Phi(1)$ ?
A: 0.8413

Q: X, Y normales indépendantes. Loi de $X + Y$ ?
A: $\mathcal{N}(m_1 + m_2, \sigma_1^2 + \sigma_2^2)$

Q: Loi de $aX + b$ quand $X \sim \mathcal{N}(m, \sigma^2)$ ?
A: $\mathcal{N}(am + b, a^2\sigma^2)$

loi normale centrée réduite :: la loi $\mathcal{N}(0, 1)$, de fonction de répartition $\Phi$

## Quiz

### $X \sim \mathcal{N}(16, 4)$. Que vaut $P(X > 18)$ ?
- [x] $1 - \Phi(1)$
- [ ] $1 - \Phi(0.5)$
- [ ] $\Phi(1)$
> $\sigma = 2$, donc $z = \frac{18 - 16}{2} = 1$ ; « plus que » donne $1 - \Phi$.

### $\Phi(-1.5)$ est égal à...
- [ ] $-\Phi(1.5)$
- [x] $1 - \Phi(1.5)$
- [ ] $\Phi(1.5)$
> Symétrie de la cloche.

### X ~ N(7, 1) et Y ~ N(6, 3) sont indépendantes. X + Y suit...
- [ ] N(13, 2)
- [x] N(13, 4)
- [ ] N(13, 16)
> On additionne les moyennes et on additionne les variances.

## Practice

1. $X \sim \mathcal{N}(50, 10^2)$. Trouve $P(40 < X < 65)$.
   <details><summary>Solution</summary>

   $\Phi(1.5) - \Phi(-1) = 0.9332 - (1 - 0.8413) = 0.7745$.

   </details>
2. Une machine remplit des bouteilles avec $\mathcal{N}(m, 2^2)$ ml. Trouve $m$ pour que seulement 5 % contiennent moins de 500 ml.
   <details><summary>Solution</summary>

   $\Phi\left(\frac{500 - m}{2}\right) = 0.05$, donc $\frac{500 - m}{2} = -1.6449$ et $m \approx 503.3$ ml.

   </details>
