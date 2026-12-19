---
id: maths-toolkit
title: Les maths qu'il te faut d'abord
lang: fr
---

## Learn

Presque toutes les questions d'examen de ce cours finissent par une intégrale, une somme ou une dérivée. L'idée de probabilité tient souvent en une ligne. Les points se perdent dans le calcul qui suit.

Cette leçon réunit les quelques outils de calcul que le cours utilise, chacun avec une ligne d'exemple. Reviens-y dès qu'une leçon dit « intègre » ou « dérive » et que tu hésites.

### Puissances et fractions

- $x^a \cdot x^b = x^{a+b}$, $\frac{x^a}{x^b} = x^{a-b}$, $(x^a)^b = x^{ab}$.
- $\sqrt{x} = x^{1/2}$, $\frac{1}{x^2} = x^{-2}$, $x^{3/2} = x\sqrt{x}$.
- $e^a e^b = e^{a+b}$, $e^{-a} = \frac{1}{e^a}$, $\ln(e^a) = a$, $e^{\ln a} = a$, $\ln(ab) = \ln a + \ln b$.

### Les primitives dont tu auras besoin

| Fonction | Une primitive | Vérifie en dérivant |
| --- | --- | --- |
| $x^n$ ($n \ne -1$) | $\frac{x^{n+1}}{n+1}$ | $(n+1)\frac{x^n}{n+1} = x^n$ |
| $\frac{1}{x}$ ($x > 0$) | $\ln x$ | $\frac{1}{x}$ |
| $e^{ax}$ ($a \ne 0$) | $\frac{1}{a}e^{ax}$ | $a \cdot \frac{1}{a}e^{ax}$ |
| $e^{-\lambda x}$ | $-\frac{1}{\lambda}e^{-\lambda x}$ | $e^{-\lambda x}$ |
| $\sqrt{x} = x^{1/2}$ | $\frac{2}{3}x^{3/2}$ | $x^{1/2}$ |

Une constante sort de l'intégrale : $\int_a^b c\,g(x)\,dx = c\int_a^b g(x)\,dx$.

### L'intégrale définie

$\int_a^b g(x)\,dx = \big[G(x)\big]_a^b = G(b) - G(a)$, où $G$ est une primitive de $g$. Exemple : $\int_0^3 x^2\,dx = \left[\frac{x^3}{3}\right]_0^3 = \frac{27}{3} - 0 = 9$.

Vers l'infini, le crochet utilise une limite : $\int_0^{+\infty} e^{-x}\,dx = \left[-e^{-x}\right]_0^{+\infty} = 0 - (-1) = 1$, car $e^{-x} \to 0$.

### Intégration par parties

$$
\begin{aligned}
\int_a^b u(x)\,v'(x)\,dx &= \big[u(x)v(x)\big]_a^b \\
&\quad - \int_a^b u'(x)\,v(x)\,dx
\end{aligned}
$$

Prends $u = $ la puissance de $x$ (elle se simplifie quand on la dérive) et $v' = $ l'exponentielle. C'est comme ça que le cours calcule $\int_0^{+\infty} x\,e^{-\lambda x}\,dx = \frac{1}{\lambda^2}$. En la répétant, on obtient la formule à retenir :

$$
\begin{aligned}
\int_0^{+\infty} t^n e^{-t}\,dt &= n! \\
(0! = 1,\ 1! = 1,\ 2! = 2,\ 3! = 6)
\end{aligned}
$$

### Changement de variable

Pour calculer $\int g(x)\,dx$, pose $y = $ une expression en $x$, écris $x$ et $dx$ avec $y$, et change les bornes. La loi normale utilise $y = \frac{x - m}{\sigma}$, donc $x = \sigma y + m$ et $dx = \sigma\,dy$.

### Dérivées

- $(x^n)' = n x^{n-1}$, $(e^{ax})' = a e^{ax}$, $(\ln x)' = \frac{1}{x}$.
- Dérivée d'une composée : $\big(F(g(t))\big)' = g'(t)\,F'(g(t))$. Exemple : $\big(F(t^2)\big)' = 2t\,F'(t^2)$.
- Le maximum d'une fonction lisse est là où la dérivée vaut 0 et passe de $+$ à $-$.

### Fonction indicatrice

$\mathbb{1}_A(x) = 1$ si $x \in A$ et $0$ sinon. Donc $f(x) = \frac{2x}{\theta^2}\mathbb{1}_{[0,\theta]}(x)$ veut dire « $\frac{2x}{\theta^2}$ sur $[0, \theta]$, et 0 partout ailleurs ». Tu intègres seulement là où l'indicatrice vaut 1.

### Sommes

- $\sum_{i=1}^n c = nc$ et $\sum_{i=1}^n (a_i + b_i) = \sum a_i + \sum b_i$.
- $1 + 2 + \dots + m = \frac{m(m+1)}{2}$.
- Série géométrique : pour $|q| < 1$, $\sum_{k=0}^{+\infty} q^k = \frac{1}{1-q}$.

### Intégrales doubles

$\iint_D g(x,y)\,dx\,dy$ : dessine $D$, choisis la variable extérieure et lis ses bornes. Puis lis les bornes intérieures en fonction d'elle. Pour le triangle $0 \le y \le x \le 1$ : $x$ va de 0 à 1, et pour un $x$ fixé, $y$ va de 0 à $x$.

<details><summary>Vérifie-toi : calcule ∫₀² 3x² dx.</summary>

$3\left[\frac{x^3}{3}\right]_0^2 = 3\left(\frac{8}{3} - 0\right) = 8$.

</details>

### Exemple résolu : une intégrale avec tous les outils

**Énoncé.** Calcule $\int_0^{+\infty} x\,e^{-2x}\,dx$.

**Étape 1.** Par parties : $u = x$, $v' = e^{-2x}$. Donc $u' = 1$ et $v = -\frac{1}{2}e^{-2x}$.

**Étape 2.** $\int_0^{+\infty} x e^{-2x}\,dx = \left[-\frac{x}{2}e^{-2x}\right]_0^{+\infty} + \frac{1}{2}\int_0^{+\infty} e^{-2x}\,dx$.

**Étape 3.** Le crochet vaut $0 - 0 = 0$ (une exponentielle bat toute puissance). La dernière intégrale vaut $\left[-\frac{1}{2}e^{-2x}\right]_0^{+\infty} = \frac{1}{2}$.

**Étape 4.** Total : $0 + \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$.

**Vérifie le résultat.** La formule générale $\int_0^{+\infty} x e^{-\lambda x}\,dx = \frac{1}{\lambda^2}$ avec $\lambda = 2$ donne $\frac{1}{4}$.

### Erreurs fréquentes

- **Oublier la partie $-0$ du crochet.** $[G]_a^b = G(b) - G(a)$ ; avec $a = 1$, $G(1)$ vaut rarement 0.
- **Perdre le signe moins de $e^{-\lambda x}$.** Sa primitive est $-\frac{1}{\lambda}e^{-\lambda x}$, avec un moins.
- **Intégrer sur $\mathbb{R}$ alors que $f$ vaut 0 hors d'un intervalle.** Coupe l'intégrale là où l'indicatrice vaut 1.
- **Oublier la dérivée de l'intérieur.** La dérivée de $F(t^2)$ est $2t\,F'(t^2)$, pas $F'(t^2)$.
- **Écrire $\sqrt{x}^3$ comme $x^{3}$.** C'est $x^{3/2}$.

### En une phrase

Les primitives de $x^n$ et $e^{-\lambda x}$, le crochet $G(b) - G(a)$, l'IPP avec $u = x^n$ et la dérivée d'une composée couvrent presque tous les calculs de l'examen.

## Learn (beginner)

### Ce que tu sauras faire

- Calculer une intégrale comme $\int_0^3 c\,x^2\,dx$ ligne par ligne, avec le crochet.
- Intégrer une exponentielle, même jusqu'à $+\infty$.
- Faire une intégration par parties pour obtenir une moyenne comme $\int_0^{+\infty} x e^{-x}\,dx$.
- Dériver $F(t^2)$ ou le $\ln$ d'un produit, comme le demandent les examens.
- Lire une indicatrice $\mathbb{1}_{[0,\theta]}$ et poser une intégrale double sur un triangle.

### Étape 1 : les puissances, c'est juste compter

$x^3$ veut dire $x \cdot x \cdot x$. Multiplier additionne les nombres de facteurs : $x^2 \cdot x^3 = x^5$. Diviser les soustrait : $\frac{x^5}{x^2} = x^3$.

Deux notations cachent des puissances. Une racine carrée est la puissance un demi : $\sqrt{x} = x^{1/2}$. Une fraction est une puissance négative : $\frac{1}{x^2} = x^{-2}$.

Donc $x \cdot \sqrt{x} = x^1 \cdot x^{1/2} = x^{3/2}$. Tu rencontreras exactement ça dans la Série 5.

<details><summary>Essaie : écris √x / x² comme une seule puissance de x.</summary>

$\frac{x^{1/2}}{x^2} = x^{1/2 - 2} = x^{-3/2}$. Soustrais les exposants : $\frac{1}{2} - 2 = -\frac{3}{2}$.

</details>

### Étape 2 : l'exponentielle et le logarithme

$e \approx 2.718$ est un nombre. $e^x$ grandit très vite, et $e^{-x}$ tend très vite vers 0. Les règles sont celles des puissances : $e^a e^b = e^{a+b}$ et $e^{-a} = \frac{1}{e^a}$.

$\ln$ défait $e$ : $\ln(e^a) = a$ et $e^{\ln a} = a$. Il change aussi un produit en somme : $\ln(ab) = \ln a + \ln b$, et $\ln(a^n) = n \ln a$. Cette dernière règle explique pourquoi les statisticiens prennent le log d'une vraisemblance.

<details><summary>Essaie : simplifie e⁻¹ / e⁻⁴.</summary>

$e^{-1 - (-4)} = e^{3} \approx 20.1$.

</details>

### Étape 3 : ce qu'est une intégrale

$\int_a^b g(x)\,dx$ est l'**aire** sous la courbe de $g$, entre $x = a$ et $x = b$. En probabilités, les aires sont des chances, donc c'est l'outil principal.

Pour la calculer, il te faut une **primitive** $G$ de $g$ : une fonction dont la dérivée est $g$. Alors

$$
\int_a^b g(x)\,dx = \big[G(x)\big]_a^b = G(b) - G(a).
$$

Le crochet n'est qu'une notation. Il dit « mets $b$ dans $G$, mets $a$ dans $G$, soustrais ».

<details><summary>Essaie : pourquoi l'aire de g(x) = 1 entre 0 et 3 vaut-elle 3 ?</summary>

C'est un rectangle de largeur 3 et de hauteur 1. Avec la formule : une primitive de 1 est $x$, donc $[x]_0^3 = 3 - 0 = 3$.

</details>

### Étape 4 : la primitive d'une puissance

Règle : ajoute 1 à l'exposant, puis divise par le nouvel exposant.

$$
\int x^n\,dx \to \frac{x^{n+1}}{n+1}
$$

Ligne par ligne, pour $\int_0^3 x^2\,dx$ :

1. L'exposant est 2. Ajoute 1 : 3. Divise par 3 : la primitive est $\frac{x^3}{3}$.
2. Mets la borne du haut : $\frac{3^3}{3} = \frac{27}{3} = 9$.
3. Mets la borne du bas : $\frac{0^3}{3} = 0$.
4. Soustrais : $9 - 0 = 9$.

Ça marche aussi pour les racines : $\int x^{1/2}\,dx \to \frac{x^{3/2}}{3/2} = \frac{2}{3}x^{3/2}$.

Une constante devant attend simplement dehors : $\int_0^3 c\,x^2\,dx = c \times 9 = 9c$.

<details><summary>Essaie : calcule ∫₀^θ 2x/θ² dx (Série 3, exercice 1).</summary>

$\frac{2}{\theta^2}$ attend dehors. Une primitive de $x$ est $\frac{x^2}{2}$. Donc $\frac{2}{\theta^2}\left[\frac{x^2}{2}\right]_0^\theta = \frac{2}{\theta^2} \cdot \frac{\theta^2}{2} = 1$. C'est une densité.

</details>

### Étape 5 : la primitive d'une exponentielle

$e^{ax}$ a pour primitive $\frac{1}{a}e^{ax}$. Avec un signe moins : $e^{-\lambda x}$ a pour primitive $-\frac{1}{\lambda}e^{-\lambda x}$.

Vérifie en dérivant : la dérivée de $-\frac{1}{\lambda}e^{-\lambda x}$ est $-\frac{1}{\lambda} \cdot (-\lambda) e^{-\lambda x} = e^{-\lambda x}$. C'est bon.

Jusqu'à l'infini, tu mets la limite dans le crochet. Comme $e^{-\lambda x} \to 0$ :

$$
\begin{aligned}
\int_0^{+\infty} \lambda e^{-\lambda x}\,dx &= \lambda\left[-\frac{1}{\lambda}e^{-\lambda x}\right]_0^{+\infty} \\
&= \lambda\left(0 - \left(-\frac{1}{\lambda}\right)\right) \\
&= 1.
\end{aligned}
$$

C'est pour ça que la loi exponentielle est une densité.

<details><summary>Essaie : calcule ∫₀² e⁻ˣ dx.</summary>

$\left[-e^{-x}\right]_0^2 = -e^{-2} - (-e^{0}) = 1 - e^{-2} \approx 0.8647$. C'est $P(X \le 2)$ pour $X \sim \mathcal{E}(1)$ (Série 3, exercice 10).

</details>

### Étape 6 : l'intégration par parties

Quand l'intégrale est une puissance **fois** une exponentielle, comme $x e^{-x}$, aucune règle simple ne marche. Tu utilises

$$
\int_a^b u\,v' = \big[u\,v\big]_a^b - \int_a^b u'\,v.
$$

La méthode, comme le prof l'écrit au tableau :

1. Choisis $u = $ la puissance de $x$ et $v' = $ l'exponentielle.
2. Écris $u'$ (dérive $u$) et $v$ (une primitive de $v'$).
3. Écris la formule : le crochet moins la nouvelle intégrale.
4. Le crochet en $+\infty$ vaut 0 : l'exponentielle gagne.
5. La nouvelle intégrale est plus facile : l'exposant a baissé de un.

Exemple : $\int_0^{+\infty} t\,e^{-t}\,dt$.

1. $u = t$, $v' = e^{-t}$.
2. $u' = 1$, $v = -e^{-t}$.
3. $\big[-t e^{-t}\big]_0^{+\infty} - \int_0^{+\infty} 1 \cdot (-e^{-t})\,dt = \big[-t e^{-t}\big]_0^{+\infty} + \int_0^{+\infty} e^{-t}\,dt$.
4. Le crochet vaut $0 - 0 = 0$.
5. $\int_0^{+\infty} e^{-t}\,dt = 1$. Donc la réponse est 1.

En recommençant encore et encore, on obtient un raccourci que tu peux citer : $\int_0^{+\infty} t^n e^{-t}\,dt = n!$. Donc $\int_0^\infty t^2 e^{-t}dt = 2$ et $\int_0^\infty t^3 e^{-t}dt = 6$.

<details><summary>Essaie : avec le raccourci, calcule ∫₀^∞ t² e⁻ᵗ dt et ∫₀^∞ t³ e⁻ᵗ dt.</summary>

$2! = 2$ et $3! = 3 \times 2 \times 1 = 6$. Ce sont $E(Y)$ et $E(Y^2)$ dans la Série 3, exercice 2.

</details>

### Étape 7 : les dérivées et la dérivée d'une composée

Tu dérives à deux endroits : pour passer de $F$ à la densité ($f = F'$), et pour trouver un maximum dans la Série 5.

- $(x^n)' = n\,x^{n-1}$. Exemple : $(x^{3/2})' = \frac{3}{2}x^{1/2}$.
- $(e^{ax})' = a\,e^{ax}$ et $(\ln x)' = \frac{1}{x}$.
- **Dérivée d'une composée** : si l'intérieur n'est pas juste $t$, multiplie par la dérivée de l'intérieur. $\big(F(t^2)\big)' = 2t \cdot F'(t^2)$ et $\big(F(\ln y)\big)' = \frac{1}{y}F'(\ln y)$.

Un maximum est là où la dérivée vaut 0, positive avant et négative après.

<details><summary>Essaie : dérive ℓ(p) = 3 ln p + 7 ln(1 − p) et trouve où elle vaut 0.</summary>

$\ell'(p) = \frac{3}{p} - \frac{7}{1-p}$ (composée : l'intérieur $1 - p$ a pour dérivée $-1$). Elle vaut 0 quand $3(1-p) = 7p$, donc $p = \frac{3}{10}$.

</details>

### Étape 8 : le changement de variable

Parfois, tu renommes la variable pour retomber sur une intégrale connue. La loi normale utilise toujours $y = \frac{x - m}{\sigma}$.

1. Écris $x$ avec $y$ : $x = \sigma y + m$.
2. Écris $dx$ avec $dy$ : $dx = \sigma\,dy$.
3. Change les bornes : si $x$ va vers $\pm\infty$, $y$ aussi.

Il te sert à voir pourquoi $\frac{X - m}{\sigma}$ suit $\mathcal{N}(0, 1)$. À l'examen, tu utilises surtout le résultat.

<details><summary>Essaie : avec y = (x − 13)/3, quel y correspond à x = 15 ?</summary>

$y = \frac{15 - 13}{3} = \frac{2}{3} \approx 0.67$. C'est le nombre à chercher dans la table pour le directeur de la Série 3, exercice 8.

</details>

### Étape 9 : la fonction indicatrice

$\mathbb{1}_A(x)$ est un interrupteur : elle vaut 1 quand $x$ est dans $A$, et 0 sinon. Les séries écrivent les densités avec elle, comme $f(t) = c\,t\,e^{-t}\,\mathbb{1}_{]0,+\infty[}(t)$.

Lis-la ainsi : « $c\,t\,e^{-t}$ quand $t > 0$, et 0 quand $t \le 0$ ». Tu intègres alors seulement de 0 à $+\infty$.

<details><summary>Essaie : que vaut 𝟙_[0,θ](x) pour x = 2θ ?</summary>

0, car $2\theta$ n'est pas dans $[0, \theta]$. Donc $f(2\theta) = 0$ : $X$ ne dépasse jamais $\theta$.

</details>

### Étape 10 : les sommes

$\sum_{i=1}^n a_i$ veut dire $a_1 + a_2 + \dots + a_n$. Trois faits couvrent le cours :

- Une constante ajoutée $n$ fois : $\sum_{i=1}^n c = n c$.
- $1 + 2 + \dots + m = \frac{m(m+1)}{2}$. La Série 4, exercice 0.3 compte ses points avec.
- Série géométrique : $1 + q + q^2 + \dots = \frac{1}{1-q}$ quand $-1 < q < 1$.

<details><summary>Essaie : calcule 1 + 2 + … + 9.</summary>

$\frac{9 \times 10}{2} = 45$.

</details>

### Étape 11 : une intégrale double sur un triangle

Un couple $(X, Y)$ a une densité $f(x, y)$, et les chances sont des **volumes** : $\iint_D f(x,y)\,dx\,dy$.

La méthode :

1. Dessine la région $D$.
2. Choisis la variable extérieure, disons $x$, et lis ses valeurs sur le dessin.
3. Fixe un $x$ : trace la droite verticale, et lis où $y$ entre dans $D$ et où il en sort.
4. Intègre d'abord en $y$ (traite $x$ comme un nombre), puis en $x$.

<figure class="fig">
<svg viewBox="0 0 240 200" role="img" aria-label="Le triangle où y est entre 0 et x, et x entre 0 et 1">
<polygon class="f-a" points="40,170 200,170 200,10"/>
<path class="f-line" d="M30,170 H220 M40,180 V0"/>
<path class="f-line-r" d="M140,170 V70"/>
<text class="f-s" x="40" y="190">0</text>
<text class="f-s" x="200" y="190">1</text>
<text class="f-s" x="215" y="165">x</text>
<text class="f-s" x="28" y="15">y</text>
<text class="f-m f-halo" x="96" y="80">y = x</text>
<text class="f-xs f-halo" x="140" y="190">x fixé</text>
<text class="f-xs f-halo" x="172" y="120">y : 0 à x</text>
</svg>
</figure>
<p class="caption">Pour un x fixé, la droite rouge montre y qui va de 0 jusqu'à x.</p>

Exemple : l'aire de ce triangle vaut $\int_0^1 \left(\int_0^x 1\,dy\right) dx = \int_0^1 x\,dx = \frac{1}{2}$.

<details><summary>Essaie : sur le même triangle, pose l'intégrale avec y à l'extérieur.</summary>

$y$ va de 0 à 1. Pour un $y$ fixé, $x$ va de $y$ à 1. Donc $\int_0^1 \left(\int_y^1 1\,dx\right) dy = \int_0^1 (1 - y)\,dy = \frac{1}{2}$. Même aire.

</details>

### Méthode pour l'examen : n'importe quelle intégrale définie

1. Garde seulement l'intervalle où la fonction n'est pas nulle (lis l'indicatrice).
2. Sors les constantes.
3. Puissance de $x$ seule : ajoute 1, divise. Exponentielle seule : divise par le facteur devant $x$. Puissance fois exponentielle : IPP, ou $n!$.
4. Écris le crochet, mets la borne du haut, puis celle du bas, et soustrais.
5. Jusqu'à $+\infty$ : $e^{-\lambda x}$ et $x^n e^{-\lambda x}$ tendent vers 0.

### Méthode pour l'examen : une dérivée de $F$

1. Écris $F$ morceau par morceau, sur chaque intervalle.
2. Dérive chaque morceau : règle des puissances, règle de l'exponentielle.
3. Si l'intérieur n'est pas juste $t$ ($t^2$, $\ln y$, $\sqrt y$), multiplie par sa dérivée.
4. Écris le résultat avec son intervalle, et « 0 ailleurs ».

### Exercice type examen, résolu lentement

**Exercice.** Calcule (1) $\int_0^3 (9x - 3x^2)\,dx$, (2) $\int_0^{+\infty} t^2 e^{-t}\,dt$, (3) la dérivée de $G(t) = 1 - e^{-t^2}$.

**Question 1.** Sépare la somme : $9\int_0^3 x\,dx - 3\int_0^3 x^2\,dx$.

- $\int_0^3 x\,dx = \left[\frac{x^2}{2}\right]_0^3 = \frac{9}{2}$.
- $\int_0^3 x^2\,dx = \left[\frac{x^3}{3}\right]_0^3 = 9$.
- Donc $9 \cdot \frac{9}{2} - 3 \cdot 9 = \frac{81}{2} - 27 = \frac{81 - 54}{2} = \frac{27}{2}$.

C'est l'intégrale de la Série 3, exercice 9 : $a \cdot \frac{27}{2} = 1$ donne $a = \frac{2}{27}$.

**Question 2.** C'est $n!$ avec $n = 2$ : la réponse est 2. Par parties : $u = t^2$, $v' = e^{-t}$, donc $u' = 2t$, $v = -e^{-t}$. Le crochet $[-t^2 e^{-t}]_0^{+\infty}$ vaut 0. Il reste $2\int_0^{+\infty} t e^{-t}\,dt = 2 \times 1 = 2$.

**Question 3.** La dérivée de la constante 1 est 0. Pour $-e^{-t^2}$, l'intérieur est $-t^2$, de dérivée $-2t$. Donc $G'(t) = 0 - (-2t)e^{-t^2} = 2t\,e^{-t^2}$.

### À retenir

- $\int x^n \to \frac{x^{n+1}}{n+1}$, $\int e^{-\lambda x} \to -\frac{1}{\lambda}e^{-\lambda x}$, $\int \frac{1}{x} \to \ln x$.
- $[G]_a^b = G(b) - G(a)$ ; en $+\infty$, les exponentielles gagnent et donnent 0.
- IPP : $u = $ la puissance, $v' = $ l'exponentielle. Raccourci : $\int_0^\infty t^n e^{-t}dt = n!$.
- Composée : multiplie par la dérivée de l'intérieur.
- $\mathbb{1}_A$ vaut 1 sur $A$, 0 ailleurs : intègre seulement sur $A$.

## Key points

- Règle des puissances pour les primitives : $\frac{x^{n+1}}{n+1}$ ; pour $\sqrt{x}$ : $\frac{2}{3}x^{3/2}$.
- $\int_0^{+\infty} \lambda e^{-\lambda x}\,dx = 1$ et $\int_0^{+\infty} t^n e^{-t}\,dt = n!$.
- Intégration par parties : $\int u v' = [uv] - \int u' v$, avec $u$ la puissance de $x$.
- Dérivée d'une composée : $(F(g(t)))' = g'(t)F'(g(t))$.
- $\ln$ change les produits en sommes : $\ln \prod a_i = \sum \ln a_i$.
- $1 + \dots + m = \frac{m(m+1)}{2}$ ; $\sum_{k \ge 0} q^k = \frac{1}{1-q}$ pour $|q| < 1$.
- Intégrale double : dessine la région, variable extérieure d'abord, bornes intérieures lues sur une droite verticale.

## Cards

Q: Une primitive de $x^n$ ($n \ne -1$) ?
A: $\frac{x^{n+1}}{n+1}$

Q: Une primitive de $e^{-\lambda x}$ ?
A: $-\frac{1}{\lambda}e^{-\lambda x}$

Q: $\int_0^{+\infty} t^n e^{-t}\,dt$ ?
A: $n!$

Q: Formule de l'intégration par parties ?
A: $\int_a^b u\,v' = [u\,v]_a^b - \int_a^b u'\,v$, avec $u$ la puissance de $x$

Q: Dérivée de $F(t^2)$ ?
A: $2t\,F'(t^2)$ (dérivée d'une composée)

Q: Que veut dire $\mathbb{1}_{[0,\theta]}(x)$ ?
A: 1 quand $0 \le x \le \theta$, et 0 sinon

Q: $1 + 2 + \dots + m$ ?
A: $\frac{m(m+1)}{2}$

Q: $\ln(a_1 a_2 \cdots a_n)$ ?
A: $\ln a_1 + \ln a_2 + \dots + \ln a_n$

## Quiz

### Que vaut $\int_0^2 x^3\,dx$ ?
- [ ] 8
- [x] 4
- [ ] 2
> $\left[\frac{x^4}{4}\right]_0^2 = \frac{16}{4} = 4$.

### Que vaut $\int_0^{+\infty} 3e^{-3x}\,dx$ ?
- [x] 1
- [ ] 3
- [ ] $\frac{1}{3}$
> $3\left[-\frac{1}{3}e^{-3x}\right]_0^{+\infty} = 3 \cdot \frac{1}{3} = 1$.

### La dérivée de $e^{-t^2}$ est...
- [ ] $e^{-t^2}$
- [ ] $-t^2 e^{-t^2}$
- [x] $-2t\,e^{-t^2}$
> Dérivée d'une composée : l'intérieur $-t^2$ a pour dérivée $-2t$.

### Sur le triangle $0 \le y \le x \le 1$, avec $x$ à l'extérieur, les bornes de $y$ sont...
- [x] de 0 à $x$
- [ ] de $x$ à 1
- [ ] de 0 à 1
> Pour un $x$ fixé, la droite verticale entre en $y = 0$ et sort sur la droite $y = x$.

## Practice

1. Calcule $\int_0^\theta x \cdot \frac{2x}{\theta^2}\,dx$.
   <details><summary>Solution</summary>

   $\frac{2}{\theta^2}\int_0^\theta x^2\,dx = \frac{2}{\theta^2}\left[\frac{x^3}{3}\right]_0^\theta = \frac{2}{\theta^2} \cdot \frac{\theta^3}{3} = \frac{2\theta}{3}$. C'est $E(X)$ dans la Série 3, exercice 1.

   </details>
2. Calcule $\int_0^{+\infty} x\,\lambda e^{-\lambda x}\,dx$ par parties.
   <details><summary>Solution</summary>

   $u = x$, $v' = \lambda e^{-\lambda x}$, donc $u' = 1$, $v = -e^{-\lambda x}$. Alors $\big[-x e^{-\lambda x}\big]_0^{+\infty} + \int_0^{+\infty} e^{-\lambda x}\,dx = 0 + \frac{1}{\lambda}$. C'est la moyenne $\frac{1}{\lambda}$ de $\mathcal{E}(\lambda)$.

   </details>
3. Calcule $\int_0^\theta \frac{3}{2}\theta^{-3/2}\sqrt{x}\,dx$.
   <details><summary>Solution</summary>

   $\frac{3}{2}\theta^{-3/2}\left[\frac{2}{3}x^{3/2}\right]_0^\theta = \frac{3}{2}\theta^{-3/2} \cdot \frac{2}{3}\theta^{3/2} = 1$. C'est la densité de la Série 5, exercice 0.1.

   </details>
4. Dérive $F(t) = \frac{9t^2 - 2t^3}{27}$.
   <details><summary>Solution</summary>

   $F'(t) = \frac{18t - 6t^2}{27} = \frac{2}{27}(9t - 3t^2)$. Tu retrouves la densité de la Série 3, exercice 9.

   </details>
5. Calcule le volume $\int_0^1 \int_0^2 x\,y\,dy\,dx$.
   <details><summary>Solution</summary>

   Dedans : $x\int_0^2 y\,dy = x\left[\frac{y^2}{2}\right]_0^2 = 2x$. Dehors : $\int_0^1 2x\,dx = [x^2]_0^1 = 1$. Donc $k = 1$ dans la Série 4, exercice 0.5.

   </details>
