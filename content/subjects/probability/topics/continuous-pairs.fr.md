---
id: continuous-pairs
title: Couples à densité
lang: fr
---

## Learn

Un couple $(X, Y)$ de variables continues est décrit par une **densité conjointe** $f_{X,Y}(x, y)$. Elle joue le rôle du tableau de la loi conjointe du cas discret : les sommes deviennent des intégrales, et les chances deviennent des volumes.

La Série 4 pose toujours les mêmes questions : trouver la constante, les densités marginales, quelques probabilités, et dire si $X$ et $Y$ sont indépendantes. Puis la covariance, la densité d'une somme, et la loi d'un couple transformé. Cette leçon donne une méthode par question.

### Densité conjointe

$f_{X,Y}$ est une densité conjointe quand $f_{X,Y}(x,y) \ge 0$ et $\iint_{\mathbb{R}^2} f_{X,Y}(x,y)\,dx\,dy = 1$. Pour une région $D$ du plan :

$$
P\big((X, Y) \in D\big) = \iint_D f_{X,Y}(x,y)\,dx\,dy.
$$

Quand $f$ vaut une constante $c$ sur une région $\Delta$ et 0 dehors, le couple est uniforme sur $\Delta$. Alors $c = \frac{1}{\text{aire}(\Delta)}$ et $P\big((X,Y) \in D\big) = \frac{\text{aire}(D \cap \Delta)}{\text{aire}(\Delta)}$.

### Densités marginales

Tu obtiens la densité de $X$ seule en intégrant en $y$, et inversement :

$$
\begin{aligned}
f_X(x) &= \int_{\mathbb{R}} f_{X,Y}(x,y)\,dy \\
f_Y(y) &= \int_{\mathbb{R}} f_{X,Y}(x,y)\,dx.
\end{aligned}
$$

Prends $f_{X,Y} = 2$ sur le triangle $0 \le y \le x \le 1$ (Série 4, exercice 0.4). Pour $x \in [0, 1]$, $f_X(x) = \int_0^x 2\,dy = 2x$. Pour $y \in [0,1]$, $f_Y(y) = \int_y^1 2\,dx = 2(1 - y)$.

### Indépendance

$X$ et $Y$ sont indépendantes quand $f_{X,Y}(x,y) = f_X(x)\,f_Y(y)$ pour tout $(x, y)$ (sauf sur des droites, qui n'ont pas de volume).

Tests rapides :

- La densité **se factorise** en $g(x)h(y)$ **et** le domaine est un rectangle $[a,b] \times [c,d]$ : indépendantes (exercice 0.5).
- Le domaine n'est pas un rectangle (un triangle, un disque) : pas indépendantes. Trouve un point hors du domaine où les deux marginales sont positives (exercice 0.4).

### Espérance et covariance

$E\big(g(X,Y)\big) = \iint g(x,y) f_{X,Y}(x,y)\,dx\,dy$. En particulier $E(XY) = \iint xy\,f_{X,Y}$, et

$$
\operatorname{Cov}(X,Y) = E(XY) - E(X)E(Y).
$$

Des variables indépendantes ont une covariance nulle. La réciproque est fausse : la Série 4, exercice 0.7 a $\operatorname{Cov} = 0$ sans indépendance.

Les règles du cas discret restent vraies : $V(X \pm Y) = V(X) + V(Y) \pm 2\operatorname{Cov}(X, Y)$, et $\operatorname{Cov}(X+Y, X-Y) = V(X) - V(Y)$.

<details><summary>Vérifie-toi : f(x, y) = xy sur [0, 1] × [0, 2]. X et Y sont-elles indépendantes ?</summary>

Oui. Le domaine est un rectangle et $xy = (2x) \cdot \frac{y}{2}$, qui sont les marginales $f_X$ et $f_Y$.

</details>

### Densité d'une somme de variables indépendantes

Quand $X$ et $Y$ sont indépendantes de densités $f_X$ et $f_Y$, $S = X + Y$ a pour densité (convolution)

$$
f_S(s) = \int_{\mathbb{R}} f_X(x)\,f_Y(s - x)\,dx.
$$

Garde seulement les $x$ où les deux facteurs sont non nuls. Pour deux $\mathcal{E}(\lambda)$ indépendantes : $x > 0$ et $s - x > 0$, donc $0 < x < s$, et

$$
\begin{aligned}
f_S(s) &= \int_0^s \lambda e^{-\lambda x}\,\lambda e^{-\lambda(s-x)}\,dx \\
&= \lambda^2 e^{-\lambda s} \int_0^s dx \\
&= \lambda^2\,s\,e^{-\lambda s}, \quad s > 0.
\end{aligned}
$$

### Transformer un couple

Pour $(U, V) = \varphi(X, Y)$ avec $\varphi$ bijective, la méthode du cours est :

1. Exprime $x$ et $y$ en fonction de $u$ et $v$.
2. Calcule le jacobien $J = \det\begin{pmatrix} \partial x/\partial u & \partial x/\partial v \\ \partial y/\partial u & \partial y/\partial v \end{pmatrix}$.
3. $f_{U,V}(u,v) = f_{X,Y}\big(x(u,v), y(u,v)\big)\,|J|$.
4. Le domaine de $(U,V)$ est l'image du domaine de $(X,Y)$ : réécris chaque inégalité sur $x, y$ avec $u, v$.

Pour $U = X + Y$, $V = X - Y$ : $x = \frac{u+v}{2}$, $y = \frac{u-v}{2}$ et $|J| = \frac{1}{2}$.

### Exemple résolu : Série 4, exercice 0.4

**Énoncé.** $f_{X,Y}(x,y) = c\,\mathbb{1}_{0 \le y \le x \le 1}$. Trouve $c$, $f_X$, $f_Y$, $P(X \le \frac{1}{2})$, $P(Y \ge \frac{1}{2})$, $P(X + Y \le 1)$, et dis si $X$, $Y$ sont indépendantes.

**Étape 1.** Le triangle a une aire de $\frac{1}{2}$, donc $c \cdot \frac{1}{2} = 1$ et $c = 2$.

**Étape 2.** $f_X(x) = \int_0^x 2\,dy = 2x$ sur $[0, 1]$, et $f_Y(y) = \int_y^1 2\,dx = 2(1-y)$ sur $[0, 1]$.

**Étape 3.** $P(X \le \frac{1}{2}) = \int_0^{1/2} 2x\,dx = \frac{1}{4}$ et $P(Y \ge \frac{1}{2}) = \int_{1/2}^1 2(1-y)\,dy = \frac{1}{4}$.

**Étape 4.** $X + Y \le 1$ dans le triangle : $y$ de 0 à $\frac{1}{2}$, et $x$ de $y$ à $1 - y$. Donc $P = \int_0^{1/2} 2(1 - 2y)\,dy = 2\left[y - y^2\right]_0^{1/2} = 2 \cdot \frac{1}{4} = \frac{1}{2}$.

**Étape 5.** En $(x, y) = (0.2, 0.5)$ : $f_{X,Y} = 0$ (car $y > x$) mais $f_X(0.2) f_Y(0.5) = 0.4 \times 1 = 0.4 \ne 0$. Pas indépendantes.

**Vérifie le résultat.** $\int_0^1 2x\,dx = 1$ et $\int_0^1 2(1-y)\,dy = 1$ : les deux marginales sont des densités.

### Erreurs fréquentes

- **Des bornes fixes sur un triangle.** Sur $0 \le y \le x \le 1$, les bornes intérieures dépendent de la variable extérieure : $\int_0^x$, pas $\int_0^1$.
- **Oublier où une marginale vaut 0.** Écris « $f_X(x) = 2x$ pour $x \in [0,1]$, 0 sinon ».
- **Conclure à l'indépendance parce que $\operatorname{Cov} = 0$.** L'indépendance donne $\operatorname{Cov} = 0$, pas l'inverse.
- **Dire « ça se factorise, donc indépendantes » hors d'un rectangle.** $2 \cdot \mathbb{1}_{y \le x}$ ne se factorise pas : l'indicatrice lie $x$ à $y$.
- **Oublier $|J|$ dans une transformation.** Pour $U = X+Y$, $V = X-Y$, la densité est divisée par deux.

### En une phrase

Les volumes donnent les chances, et intégrer une variable donne une marginale. Un produit de marginales veut dire indépendance, une convolution donne une somme, et un jacobien donne un couple transformé.

## Learn (beginner)

### Ce que tu sauras faire

- Trouver la constante $c$ ou $k$ d'une densité conjointe.
- Calculer les densités marginales $f_X$ et $f_Y$.
- Calculer $P(X \le a)$ ou $P(X + Y \le 1)$ en dessinant la région.
- Dire si $X$ et $Y$ sont indépendantes, avec une justification.
- Calculer $E(XY)$, $\operatorname{Cov}(X, Y)$, la densité de $X + Y$, et la loi de $(X+Y, X-Y)$.

### Étape 0 : les maths qu'il te faut ici

- Une primitive de $x^n$ est $\frac{x^{n+1}}{n+1}$, et $[G]_a^b = G(b) - G(a)$.
- Dans $\int_0^x 2\,dy$, la variable est $y$. Le $x$ est un nombre fixé, donc la réponse est $2x$.
- Une intégrale double, c'est deux intégrales simples, celle de dedans d'abord (voir **Les maths qu'il te faut d'abord**, Étape 11).

<details><summary>Essaie : calcule ∫ᵧ¹ 2 dx.</summary>

La variable est $x$ ; $y$ est un nombre fixé. $[2x]_y^1 = 2 - 2y = 2(1-y)$.

</details>

### Étape 1 : deux nombres, une densité

Lance une fléchette sur une cible. $X$ dit à quelle distance à droite elle tombe, $Y$ à quelle hauteur. Le couple $(X, Y)$ est un **point** aléatoire.

Pour une variable, les chances étaient des **aires** sous une courbe. Pour un point, la densité $f_{X,Y}(x, y)$ est une hauteur au-dessus du plan. Les chances sont des **volumes** sous cette surface. Les deux règles restent les mêmes : $f \ge 0$, et le volume total vaut 1.

Quand $f$ vaut une constante $c$ sur une région et 0 dehors, le volume vaut $c \times$ aire. Donc $c = \frac{1}{\text{aire}}$. Le point a autant de chances d'être partout dans la région : il y est **uniforme**.

<details><summary>Essaie : f = c sur le carré [0, 1] × [0, 1]. Que vaut c ?</summary>

L'aire vaut 1, donc $c = 1$.

</details>

### Étape 2 : trouver la constante

Méthode « trouver $c$ pour que la densité conjointe intègre à 1 » :

1. Dessine la région où $f$ n'est pas nulle.
2. Si $f$ est une constante, calcule l'aire et pose $c = \frac{1}{\text{aire}}$.
3. Sinon, écris l'intégrale double avec les bornes lues sur le dessin, calcule-la, et pose-la égale à 1.

**Série 4, exercice 0.5.** $f_{X,Y}(x,y) = k\,xy$ sur $[0,1] \times [0,2]$.

1. La région est un rectangle : $x$ de 0 à 1, $y$ de 0 à 2.
2. Intégrale de dedans (en $y$, $x$ fixé) : $\int_0^2 k\,x\,y\,dy = k\,x\left[\frac{y^2}{2}\right]_0^2 = k\,x \cdot 2 = 2kx$.
3. Intégrale de dehors : $\int_0^1 2kx\,dx = 2k\left[\frac{x^2}{2}\right]_0^1 = 2k \cdot \frac{1}{2} = k$.
4. Pose $k = 1$.

<details><summary>Essaie : Série 4, exercice 0.4. f = c sur le triangle 0 ≤ y ≤ x ≤ 1. Que vaut c ?</summary>

Le triangle a pour sommets $(0,0)$, $(1,0)$, $(1,1)$. Son aire vaut $\frac{1 \times 1}{2} = \frac{1}{2}$. Donc $c = 2$.

</details>

### Étape 3 : les densités marginales

La densité **marginale** de $X$ est la densité de $X$ seule, en oubliant $Y$. Tu « écrases » le volume sur l'axe des $x$ en intégrant en $y$ :

$$
f_X(x) = \int f_{X,Y}(x, y)\,dy.
$$

C'est le total du bord du tableau discret, avec une intégrale au lieu d'une somme.

Méthode « marginale à partir d'une densité conjointe » :

1. Fixe $x$. Sur le dessin, trace la droite verticale en $x$.
2. Lis où $y$ entre dans la région et où il en sort : ce sont les bornes.
3. Intègre en $y$, en traitant $x$ comme un nombre.
4. Écris le résultat avec les valeurs de $x$, et « 0 sinon ».
5. Fais pareil pour $f_Y$ avec une droite horizontale.

<figure class="fig">
<svg viewBox="0 0 270 200" role="img" aria-label="Triangle 0 ≤ y ≤ x ≤ 1 avec une droite verticale en x fixé et une droite horizontale en y fixé">
<polygon class="f-a" points="40,170 200,170 200,10"/>
<path class="f-line" d="M30,170 H220 M40,180 V0"/>
<path class="f-line-r" d="M140,170 V70"/>
<path class="f-line-r f-dash" d="M120,90 H200"/>
<text class="f-s" x="40" y="190">0</text>
<text class="f-s" x="200" y="190">1</text>
<text class="f-s" x="215" y="165">x</text>
<text class="f-s" x="28" y="15">y</text>
<text class="f-m f-halo" x="82" y="72">y = x</text>
<text class="f-xs f-halo" x="140" y="190">x fixé</text>
<text class="f-xs f-l" x="206" y="94">y fixé</text>
</svg>
</figure>
<p class="caption">Ligne pleine, x fixé : y va de 0 à x (pour f_X). Ligne pointillée, y fixé : x va de y à 1 (pour f_Y).</p>

**Série 4, exercice 0.4**, avec $c = 2$ :

- Pour $x \in [0, 1]$ : la droite verticale va de $y = 0$ à $y = x$. Donc $f_X(x) = \int_0^x 2\,dy = [2y]_0^x = 2x$.
- Pour $y \in [0, 1]$ : la droite horizontale va de $x = y$ à $x = 1$. Donc $f_Y(y) = \int_y^1 2\,dx = [2x]_y^1 = 2 - 2y$.

<details><summary>Essaie : Série 4, exercice 0.5. Trouve f_X et f_Y pour f = xy sur [0, 1] × [0, 2].</summary>

$f_X(x) = \int_0^2 xy\,dy = x \cdot 2 = 2x$ sur $[0,1]$. $f_Y(y) = \int_0^1 xy\,dx = y \cdot \frac{1}{2} = \frac{y}{2}$ sur $[0, 2]$.

</details>

### Étape 4 : la chance d'une région

Méthode « probabilité d'un événement sur $(X, Y)$ » :

1. Si l'événement ne concerne que $X$, utilise $f_X$ : $P(X \le a) = \int f_X$.
2. Sinon, dessine l'événement (comme la droite $x + y = 1$) sur la région.
3. Hachure la partie commune et lis ses bornes.
4. Intègre $f_{X,Y}$ sur la partie commune. Pour un couple uniforme : $\frac{\text{aire hachurée}}{\text{aire totale}}$.

**Série 4, exercice 0.4, $P(X + Y \le 1)$.** Dans le triangle, la partie hachurée est sous la droite $x + y = 1$. C'est le petit triangle de sommets $(0,0)$, $(1,0)$, $(\frac{1}{2}, \frac{1}{2})$.

<figure class="fig">
<svg viewBox="0 0 240 200" role="img" aria-label="La partie du triangle sous la droite x plus y égale 1">
<polygon class="f-a" points="40,170 200,170 200,10"/>
<polygon class="f-y" points="40,170 200,170 120,90"/>
<path class="f-line" d="M30,170 H220 M40,180 V0"/>
<path class="f-line-r f-dash" d="M40,10 L200,170"/>
<text class="f-s" x="40" y="190">0</text>
<text class="f-s" x="200" y="190">1</text>
<text class="f-s" x="120" y="190">1/2</text>
<text class="f-s" x="215" y="165">x</text>
<text class="f-s" x="28" y="15">y</text>
<text class="f-xs f-halo" x="98" y="40">x + y = 1</text>
<text class="f-xs f-yt" x="120" y="152">x + y ≤ 1</text>
</svg>
</figure>
<p class="caption">La partie jaune est là où x + y ≤ 1 dans le triangle.</p>

Son aire : base 1, hauteur $\frac{1}{2}$, donc $\frac{1 \times 1/2}{2} = \frac{1}{4}$. Le couple est uniforme d'aire totale $\frac{1}{2}$, donc $P(X + Y \le 1) = \frac{1/4}{1/2} = \frac{1}{2}$.

Pareil avec des intégrales : $y$ de 0 à $\frac{1}{2}$, $x$ de $y$ à $1 - y$. Alors $\int_0^{1/2} 2\big((1-y) - y\big)\,dy = \int_0^{1/2} (2 - 4y)\,dy = \left[2y - 2y^2\right]_0^{1/2} = 1 - \frac{1}{2} = \frac{1}{2}$.

<details><summary>Essaie : calcule P(X ≤ 1/2) dans l'exercice 0.4.</summary>

Ça ne concerne que $X$ : $\int_0^{1/2} 2x\,dx = [x^2]_0^{1/2} = \frac{1}{4}$.

</details>

### Étape 5 : indépendantes ou pas ?

Indépendantes veut dire : connaître $X$ ne t'apprend rien sur $Y$. Avec des densités, ça veut dire $f_{X,Y}(x,y) = f_X(x)\,f_Y(y)$ partout.

Méthode « indépendance » :

1. Regarde le domaine. Pas un rectangle ? Alors **pas** indépendantes. Prouve-le avec un point : hors du domaine, où $f_{X,Y} = 0$, mais où les deux marginales sont positives.
2. Un rectangle ? Multiplie $f_X(x) f_Y(y)$ et compare avec $f_{X,Y}$. Égal veut dire indépendantes.

**Exercice 0.4** : le point $(0.2, 0.5)$ a $y > x$, donc il est hors du triangle et $f_{X,Y} = 0$. Mais $f_X(0.2) = 0.4$ et $f_Y(0.5) = 1$, dont le produit vaut 0,4. Pas indépendantes. En mots : si $X$ est petit, $Y$ est forcé d'être petit aussi.

**Exercice 0.5** : rectangle, et $f_X(x) f_Y(y) = 2x \cdot \frac{y}{2} = xy = f_{X,Y}(x,y)$. Indépendantes.

<details><summary>Essaie : pourquoi un triangle casse-t-il toujours l'indépendance ?</summary>

Savoir que $X = x$ t'apprend que $Y \le x$. Donc $X$ donne une information sur $Y$, ce que l'indépendance interdit.

</details>

### Étape 6 : E(XY) et la covariance

$E(XY)$ est une intégrale double de $xy$ fois la densité. Ensuite $\operatorname{Cov}(X,Y) = E(XY) - E(X)E(Y)$.

**Exercice 0.5**, ligne par ligne :

1. $E(X) = \int_0^1 x \cdot 2x\,dx = 2\left[\frac{x^3}{3}\right]_0^1 = \frac{2}{3}$.
2. $E(Y) = \int_0^2 y \cdot \frac{y}{2}\,dy = \frac{1}{2}\left[\frac{y^3}{3}\right]_0^2 = \frac{1}{2} \cdot \frac{8}{3} = \frac{4}{3}$.
3. $E(XY) = \int_0^1 \int_0^2 xy \cdot xy\,dy\,dx = \int_0^1 x^2\,dx \cdot \int_0^2 y^2\,dy = \frac{1}{3} \cdot \frac{8}{3} = \frac{8}{9}$.
4. $\operatorname{Cov}(X, Y) = \frac{8}{9} - \frac{2}{3} \cdot \frac{4}{3} = \frac{8}{9} - \frac{8}{9} = 0$.

Ça colle : elles sont indépendantes, donc la covariance doit être nulle.

<details><summary>Essaie : dans la Série 4, exercice 0.6, V(X) = 1 et V(Y) = 4 avec X, Y indépendantes. Que vaut Cov(X+Y, X−Y) ?</summary>

Développe comme un produit : $\operatorname{Cov}(X,X) - \operatorname{Cov}(X,Y) + \operatorname{Cov}(Y,X) - \operatorname{Cov}(Y,Y) = V(X) - V(Y) = 1 - 4 = -3$.

</details>

### Étape 7 : la densité d'une somme

$S = X + Y$ avec $X$ et $Y$ indépendantes. L'idée : pour arriver à $S = s$, $X$ prend une valeur $x$ et $Y$ prend le reste, $s - x$. Tu additionnes sur tous les $x$ :

$$
f_S(s) = \int f_X(x)\,f_Y(s - x)\,dx.
$$

Méthode « densité de $X + Y$ » :

1. Écris $f_X(x)$ et $f_Y(s - x)$.
2. Trouve les $x$ où les deux sont non nulles : ce sont les bornes.
3. Intègre en $x$, en traitant $s$ comme un nombre.
4. Dis pour quels $s$ le résultat est valable, et « 0 sinon ».

**Série 4, exercice 0.8**, $X, Y \sim \mathcal{E}(\lambda)$ indépendantes :

1. $f_X(x) = \lambda e^{-\lambda x}$ pour $x > 0$, et $f_Y(s - x) = \lambda e^{-\lambda(s-x)}$ pour $s - x > 0$.
2. Les deux sont non nulles quand $0 < x < s$. Il faut donc $s > 0$.
3. Multiplie : $\lambda e^{-\lambda x} \cdot \lambda e^{-\lambda s + \lambda x} = \lambda^2 e^{-\lambda s}$. Le $x$ a disparu. Donc $\int_0^s \lambda^2 e^{-\lambda s}\,dx = \lambda^2 e^{-\lambda s} \cdot s$.
4. $f_S(s) = \lambda^2\,s\,e^{-\lambda s}$ pour $s > 0$, et 0 pour $s \le 0$.

Ensuite $E(X + Y) = \frac{1}{\lambda} + \frac{1}{\lambda} = \frac{2}{\lambda}$, et par indépendance $V(X+Y) = \frac{1}{\lambda^2} + \frac{1}{\lambda^2} = \frac{2}{\lambda^2}$.

<details><summary>Essaie : vérifie que λ² s e^(−λs) intègre à 1.</summary>

Pose $t = \lambda s$, $ds = \frac{dt}{\lambda}$ : $\int_0^\infty \lambda^2 \frac{t}{\lambda} e^{-t}\frac{dt}{\lambda} = \int_0^\infty t e^{-t}\,dt = 1! = 1$.

</details>

### Étape 8 : transformer un couple

$U = X + Y$ et $V = X - Y$, avec $X$ et $Y$ indépendantes et uniformes sur $[0, 1]$ (Série 4, exercice 0.9). Donc $(X, Y)$ est uniforme sur le carré unité : $f_{X,Y} = 1$ dessus.

Méthode « loi de $(U, V)$ » (la méthode du jacobien) :

1. Exprime $x, y$ : additionne et soustrais les deux équations. $x = \frac{u + v}{2}$ et $y = \frac{u - v}{2}$.
2. Jacobien : $\det\begin{pmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{pmatrix} = -\frac{1}{4} - \frac{1}{4} = -\frac{1}{2}$, donc $|J| = \frac{1}{2}$.
3. Densité : $f_{U,V}(u,v) = f_{X,Y}(x, y) \cdot \frac{1}{2} = \frac{1}{2}$ sur le nouveau domaine.
4. Domaine : $0 \le x \le 1$ devient $0 \le u + v \le 2$, et $0 \le y \le 1$ devient $0 \le u - v \le 2$. C'est un carré penché de sommets $(0,0)$, $(1,1)$, $(2,0)$, $(1,-1)$.

<figure class="fig">
<svg viewBox="0 0 260 200" role="img" aria-label="Le carré penché de sommets (0,0), (1,1), (2,0) et (1,-1) dans le plan (u, v)">
<polygon class="f-a" points="30,100 120,10 210,100 120,190"/>
<path class="f-line" d="M20,100 H245 M30,195 V5"/>
<path class="f-line-r f-dash" d="M75,55 V145"/>
<text class="f-s" x="18" y="115">0</text>
<text class="f-s" x="215" y="115">2</text>
<text class="f-s" x="135" y="18">(1, 1)</text>
<text class="f-s" x="140" y="190">(1, −1)</text>
<text class="f-s" x="250" y="95">u</text>
<text class="f-s" x="40" y="14">v</text>
<text class="f-xs f-halo" x="120" y="105">densité 1/2</text>
<text class="f-xs f-halo" x="58" y="166">u fixé</text>
</svg>
</figure>
<p class="caption">(U, V) est uniforme sur ce carré penché. Son aire vaut 2, donc la densité vaut 1/2. Sur la ligne pointillée (u fixé), v va de −u à u.</p>

Vérifie avec les aires : le carré penché a des diagonales de longueur 2, donc son aire vaut $\frac{2 \times 2}{2} = 2$. Une densité uniforme dessus vaut $\frac{1}{2}$. Même réponse.

Marginales :

- Pour $u \in [0, 1]$ : $v$ va de $-u$ à $u$, donc $f_U(u) = \int_{-u}^{u} \frac{1}{2}\,dv = u$.
- Pour $u \in [1, 2]$ : $v$ va de $-(2-u)$ à $2 - u$, donc $f_U(u) = 2 - u$. Une forme de « tente ».
- Pour $v \in [-1, 1]$ : $u$ va de $|v|$ à $2 - |v|$, donc $f_V(v) = \frac{1}{2}(2 - 2|v|) = 1 - |v|$.

Indépendantes ? Non : le domaine n'est pas un rectangle. En $(u, v) = (0.1, 0.9)$, $f_{U,V} = 0$ mais $f_U(0.1) f_V(0.9) = 0.1 \times 0.1 = 0.01$. Pourtant $\operatorname{Cov}(U, V) = V(X) - V(Y) = 0$ : encore une covariance nulle sans indépendance.

<details><summary>Essaie : que vaut P(U ≤ 1/2) ?</summary>

$\int_0^{1/2} u\,du = \left[\frac{u^2}{2}\right]_0^{1/2} = \frac{1}{8}$.

</details>

### Méthode pour l'examen : une densité conjointe est donnée

1. Dessine le domaine. Densité constante : $c = \frac{1}{\text{aire}}$. Sinon, intègre et pose égal à 1.
2. $f_X$ : fixe $x$, lis les bornes de $y$ sur une droite verticale, intègre en $y$. Pareil pour $f_Y$.
3. Vérifie que chaque marginale intègre à 1.
4. Probabilités : pour une seule variable, utilise sa marginale ; sinon hachure la région et intègre.
5. Indépendance : pas un rectangle donne « non », avec un point. Rectangle : compare $f_X f_Y$ avec $f_{X,Y}$.
6. $E(XY) = \iint xy\,f$, puis $\operatorname{Cov} = E(XY) - E(X)E(Y)$.

### Méthode pour l'examen : somme et transformation

1. Somme de variables indépendantes : $f_S(s) = \int f_X(x) f_Y(s-x)\,dx$, bornes là où les deux sont non nulles.
2. Moyenne et variance d'une somme : additionne les moyennes ; additionne les variances seulement si indépendantes.
3. Transformation : exprime $x, y$, prends $|J|$, multiplie, réécris le domaine.

### Exercice type examen, résolu lentement

**Exercice (Série 4, exercice 0.5).** $f_{X,Y}(x,y) = k\,xy\,\mathbb{1}_{[0,1]}(x)\,\mathbb{1}_{[0,2]}(y)$. (1) Trouve $k$. (2) Trouve $f_X$ et $f_Y$. (3) Calcule $E(X)$, $E(Y)$, $E(XY)$, $\operatorname{Cov}(X,Y)$. (4) $X$ et $Y$ sont-elles indépendantes ?

**Question 1.** Les indicatrices disent : $x$ dans $[0,1]$ et $y$ dans $[0,2]$. Volume total : $\int_0^1 \int_0^2 kxy\,dy\,dx$. Dedans : $kx \cdot \left[\frac{y^2}{2}\right]_0^2 = kx \cdot 2$. Dehors : $\int_0^1 2kx\,dx = 2k \cdot \frac{1}{2} = k$. Donc $k = 1$.

**Question 2.** $f_X(x) = \int_0^2 xy\,dy = 2x$ pour $x \in [0, 1]$, 0 sinon. $f_Y(y) = \int_0^1 xy\,dx = \frac{y}{2}$ pour $y \in [0, 2]$, 0 sinon.

**Question 3.** $E(X) = \frac{2}{3}$, $E(Y) = \frac{4}{3}$, $E(XY) = \frac{8}{9}$ (Étape 6). Donc $\operatorname{Cov}(X,Y) = 0$.

**Question 4.** Le domaine est le rectangle $[0,1] \times [0,2]$ et $f_X(x)f_Y(y) = 2x \cdot \frac{y}{2} = xy$. Donc $X$ et $Y$ sont indépendantes. C'est cohérent avec la question 3.

### À retenir

- Les chances sont des volumes : $\iint_D f$. Densité constante : $c = \frac{1}{\text{aire}}$.
- Marginale : $f_X(x) = \int f(x, y)\,dy$, bornes lues sur une droite verticale.
- Indépendantes $\iff f = f_X f_Y$. Pas un rectangle veut dire pas indépendantes.
- $\operatorname{Cov} = E(XY) - E(X)E(Y)$ ; 0 ne prouve pas l'indépendance.
- Somme de variables indépendantes : $\int f_X(x)f_Y(s-x)\,dx$. Deux $\mathcal{E}(\lambda)$ donnent $\lambda^2 s e^{-\lambda s}$.
- Transformation : exprime, $|J|$, multiplie, nouveau domaine.

## Key points

- $f_{X,Y} \ge 0$, $\iint f_{X,Y} = 1$, $P((X,Y) \in D) = \iint_D f_{X,Y}$.
- Uniforme sur une région : densité $\frac{1}{\text{aire}}$, chance $= $ rapport d'aires.
- $f_X(x) = \int f_{X,Y}(x,y)\,dy$, $f_Y(y) = \int f_{X,Y}(x,y)\,dx$.
- Indépendantes $\iff f_{X,Y} = f_X f_Y$ ; un domaine non rectangulaire l'exclut.
- $\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y)$, et $\operatorname{Cov}(X+Y, X-Y) = V(X) - V(Y)$.
- Somme indépendante : $f_{X+Y}(s) = \int f_X(x)f_Y(s-x)\,dx$ ; $\mathcal{E}(\lambda) + \mathcal{E}(\lambda)$ a pour densité $\lambda^2 s e^{-\lambda s}$.
- $(U, V) = \varphi(X, Y)$ : $f_{U,V} = f_{X,Y}(x(u,v), y(u,v))\,|J|$.

## Cards

Q: Comment obtenir $f_X$ à partir d'une densité conjointe ?
A: $f_X(x) = \int f_{X,Y}(x,y)\,dy$, avec les bornes de $y$ lues sur une droite verticale en $x$

Q: Un couple est uniforme sur une région d'aire $A$. Sa densité ?
A: $\frac{1}{A}$ sur la région, 0 dehors

Q: Condition pour que $X$, $Y$ à densité conjointe soient indépendantes ?
A: $f_{X,Y}(x,y) = f_X(x)\,f_Y(y)$ pour tout $(x, y)$

Q: Pourquoi $(X,Y)$ de densité $2\,\mathbb{1}_{0 \le y \le x \le 1}$ n'est-il pas indépendant ?
A: Le domaine est un triangle : en $(0.2, 0.5)$, $f_{X,Y} = 0$ mais $f_X(0.2)f_Y(0.5) = 0.4$

Q: Densité de $X + Y$, avec $X$ et $Y$ indépendantes ?
A: $f_{X+Y}(s) = \int f_X(x)\,f_Y(s - x)\,dx$

Q: Densité de la somme de deux $\mathcal{E}(\lambda)$ indépendantes ?
A: $\lambda^2\,s\,e^{-\lambda s}$ pour $s > 0$

Q: $\operatorname{Cov}(X+Y, X-Y)$ ?
A: $V(X) - V(Y)$

Q: Loi de $(U,V) = \varphi(X,Y)$ ?
A: $f_{U,V}(u,v) = f_{X,Y}(x(u,v), y(u,v)) \cdot |J|$, sur l'image du domaine

## Quiz

### $f_{X,Y} = c$ sur le triangle $0 \le y \le x \le 1$. Que vaut $c$ ?
- [ ] 1
- [x] 2
- [ ] $\frac{1}{2}$
> L'aire vaut $\frac{1}{2}$, donc $c = \frac{1}{1/2} = 2$.

### $\operatorname{Cov}(X, Y) = 0$. Alors...
- [ ] X et Y sont indépendantes
- [x] on ne peut rien dire de plus en général
- [ ] X et Y sont égales
> Une covariance nulle n'implique pas l'indépendance (Série 4, exercices 0.7 et 0.9).

### $X, Y$ indépendantes de loi $\mathcal{E}(\lambda)$. $V(X + Y)$ vaut...
- [ ] $\frac{1}{\lambda^2}$
- [x] $\frac{2}{\lambda^2}$
- [ ] $\frac{4}{\lambda^2}$
> Les variances de variables indépendantes s'additionnent : $\frac{1}{\lambda^2} + \frac{1}{\lambda^2}$.

### Pour $U = X + Y$, $V = X - Y$, que vaut $|J|$ ?
- [ ] 2
- [ ] 1
- [x] $\frac{1}{2}$
> $x = \frac{u+v}{2}$, $y = \frac{u-v}{2}$, déterminant $-\frac{1}{2}$.

## Practice

1. $f_{X,Y}(x,y) = 6x$ sur $0 \le x \le y \le 1$. Vérifie que c'est une densité et trouve $f_X$.
   <details><summary>Solution</summary>

   Pour un $x$ fixé, $y$ va de $x$ à 1 : $f_X(x) = \int_x^1 6x\,dy = 6x(1-x)$ sur $[0,1]$. Puis $\int_0^1 6x(1-x)\,dx = 6\left(\frac{1}{2} - \frac{1}{3}\right) = 1$. C'est une densité.

   </details>
2. (Série 4, exercice 0.4) Avec $f = 2$ sur $0 \le y \le x \le 1$, calcule $P(Y \ge \frac{1}{2})$.
   <details><summary>Solution</summary>

   $\int_{1/2}^1 2(1-y)\,dy = \left[-(1-y)^2\right]_{1/2}^1 = 0 + \frac{1}{4} = \frac{1}{4}$.

   </details>
3. (Série 4, exercice 0.6) $X, Y$ indépendantes, $E(X) = 2$, $E(Y) = 3$, $V(X) = 1$, $V(Y) = 4$. Calcule $E(X^2 Y)$ et $V(X - Y)$.
   <details><summary>Solution</summary>

   $E(X^2) = V(X) + E(X)^2 = 1 + 4 = 5$. Indépendance : $E(X^2Y) = E(X^2)E(Y) = 15$. $V(X - Y) = V(X) + V(Y) = 5$ : les variances s'additionnent même pour une différence.

   </details>
4. (Série 4, exercice 0.9) Avec $U = X + Y$, $V = X - Y$ ($X, Y$ indépendantes uniformes sur $[0,1]$), trouve $f_V$.
   <details><summary>Solution</summary>

   Pour $v \in [-1, 1]$, $u$ va de $|v|$ à $2 - |v|$ : $f_V(v) = \frac{1}{2}(2 - 2|v|) = 1 - |v|$. Nulle hors de $[-1, 1]$.

   </details>
5. $X, Y$ indépendantes, uniformes sur $[0,1]$. Trouve la densité de $X + Y$ avec la convolution.
   <details><summary>Solution</summary>

   $f_S(s) = \int \mathbb{1}_{[0,1]}(x)\,\mathbb{1}_{[0,1]}(s-x)\,dx$. Les deux valent 1 quand $\max(0, s-1) \le x \le \min(1, s)$. Pour $s \in [0,1]$, cette longueur vaut $s$ ; pour $s \in [1,2]$, elle vaut $2 - s$. Même tente que $f_U$ dans l'exercice 0.9.

   </details>
