---
id: discrete-random-variables
title: Variables aléatoires discrètes et leurs lois
lang: fr
---

## Learn

Une variable aléatoire transforme chaque résultat d'une expérience en un nombre. Tu peux alors demander « quelle est la chance que le nombre vaille 7 ? » au lieu de lister les issues.

Cette leçon couvre la loi d'une variable et les lois usuelles. Puis elle entraîne aux questions d'examen construites dessus : une constante manquante, la queue d'une loi géométrique, une variable plafonnée $\min(X, m)$ et le deuxième succès.

### Définition

Une **variable aléatoire discrète** (v.a.) est une fonction $X : \Omega \to \mathbb{R}$ dont l'ensemble des valeurs $X(\Omega)$ est dénombrable.

**Exemple.** Lance un dé bleu et un dé rouge, et note $S$ la somme. Alors $\Omega = \{1, \dots, 6\}^2$, $S(b, r) = b + r$, et $S(\Omega) = \{2, 3, \dots, 12\}$.

### La loi de $X$

La **loi** de $X$ est la liste des $P(X = k)$ pour tout $k \in X(\Omega)$. Les événements $\{X = k\}$ forment une partition de $\Omega$, donc :

$$
\sum_{k \in X(\Omega)} P(X = k) = 1
$$

**Exemple complet.** Deux dés, $X = \min(b, r)$. $X = 1$ quand au moins un dé montre 1 : cela fait $36 - 25 = 11$ couples.

| $k$ | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| $P(X = k)$ | $\frac{11}{36}$ | $\frac{9}{36}$ | $\frac{7}{36}$ | $\frac{5}{36}$ | $\frac{3}{36}$ | $\frac{1}{36}$ |

Deux variables peuvent avoir la même loi sans être égales. Un dé bleu $X$ et un dé rouge $Y$ sont tous deux uniformes sur $\{1, \dots, 6\}$, pourtant $P(X = Y) = \frac{6}{36} = \frac{1}{6}$.

### Une loi avec une constante manquante

Les exercices donnent souvent la forme de la loi et cachent une constante. Tu la trouves avec la seule règle que toute loi respecte : les probabilités ont pour somme 1.

**Exemple (TD 3, exercice 1).** Un dé truqué donne la face $k$ avec une probabilité proportionnelle à $k$, donc $P(X = k) = c\,k$. Alors $c\,(1 + 2 + \dots + 6) = 21c = 1$, donc $c = \frac{1}{21}$ et $P(X = k) = \frac{k}{21}$.

La loi de $Y = g(X)$ s'obtient en déplaçant chaque probabilité vers sa nouvelle valeur. Ici $Y = \frac{1}{X}$ prend les valeurs $1, \frac{1}{2}, \dots, \frac{1}{6}$ avec $P(Y = \frac{1}{k}) = \frac{k}{21}$. Quand $g$ envoie deux valeurs sur le même nombre, additionne leurs probabilités.

<details><summary>Vérifie-toi : avec le dé truqué, que vaut P(X ≥ 5) ?</summary>

$\frac{5}{21} + \frac{6}{21} = \frac{11}{21}$.

</details>

### La fonction de répartition

La **fonction de répartition** est $F_X(t) = P(X \le t)$ pour tout réel $t$. Pour le minimum de deux dés, c'est un escalier : $0$ avant 1, puis $\frac{11}{36}, \frac{20}{36}, \frac{27}{36}, \frac{32}{36}, \frac{35}{36}$, puis $1$ à partir de 6.

$F_X$ est croissante, va de 0 (en $-\infty$) à 1 (en $+\infty$), et détermine la loi. Pour $a \le b$ :

$$
P(a < X \le b) = F_X(b) - F_X(a)
$$

### Les lois usuelles

| Loi | Histoire | $X(\Omega)$ | $P(X = k)$ |
| --- | --- | --- | --- |
| Uniforme $\mathcal{U}\{x_1..x_n\}$ | toutes les valeurs ont la même chance | $\{x_1, \dots, x_n\}$ | $\frac{1}{n}$ |
| Bernoulli $\mathcal{B}(p)$ | un essai, succès ou non | $\{0, 1\}$ | $P(X=1) = p$, $P(X=0) = 1-p$ |
| Binomiale $\mathcal{B}(n, p)$ | succès en $n$ essais indépendants | $\{0, \dots, n\}$ | $C_n^k\, p^k (1-p)^{n-k}$ |
| Géométrique $\mathcal{G}(p)$ | rang du premier succès | $\mathbb{N}^*$ | $(1-p)^{k-1}\, p$ |
| Poisson $\mathcal{P}(\lambda)$ | nombre d'événements rares | $\mathbb{N}$ | $e^{-\lambda} \frac{\lambda^k}{k!}$ |

**Pourquoi la formule binomiale.** Choisis lesquels des $n$ essais réussissent : $C_n^k$ façons. Chaque choix a la probabilité $p^k (1-p)^{n-k}$.

<visual name="coin-stack"></visual>

### La queue de la loi géométrique

Les deux DS (2025 et 2026) ouvrent leur exercice géométrique avec $P(X > n)$. Soit $X \sim \mathcal{G}(p)$ et $q = 1 - p$. $X > n$ veut dire que les $n$ premiers essais ont tous échoué, donc :

$$
P(X > n) = q^n \qquad P(X \ge n) = P(X > n - 1) = q^{n-1}
$$

Si la question dit « calculer », donne aussi la série. C'est une série géométrique de premier terme $p\,q^n$ et de raison $q$ :

$$
\sum_{k = n+1}^{+\infty} p\,q^{k-1} = p\,q^n \frac{1}{1 - q} = q^n
$$

La queue redonne aussi la loi : $P(X = k) = P(X > k - 1) - P(X > k) = q^{k-1} - q^k = p\,q^{k-1}$.

### Une variable plafonnée : $Y = \min(X, m)$

$Y = \min(X, m)$, c'est $X$ coupée à un plafond $m$. Pense à un téléphone qui essaie de se connecter au plus $m$ fois : sous $m$ tu gardes $X$, et tout $X \ge m$ est ramené sur $m$. Donc $Y(\Omega) = \{1, \dots, m\}$.

- Pour $k < m$ : $P(Y = k) = P(X = k) = p\,q^{k-1}$.
- Pour $k = m$ : $P(Y = m) = P(X \ge m) = q^{m-1}$.

La dernière valeur ramasse toute la queue. Vérification : $\sum_{k=1}^{m-1} p\,q^{k-1} + q^{m-1} = (1 - q^{m-1}) + q^{m-1} = 1$.

<details><summary>Vérifie-toi : X est le lancer où le premier 6 apparaît et Y = min(X, 4). Que vaut P(Y = 4) ?</summary>

$P(X \ge 4) = \left(\frac{5}{6}\right)^3 = \frac{125}{216} \approx 0.579$ : les trois premiers lancers ne donnent pas 6.

</details>

### Attendre le deuxième succès

Le TD 3 demande le rang $T$ du **deuxième** succès. $T = k$ veut dire : exactement un succès parmi les $k - 1$ premiers essais ($k - 1$ places possibles), puis un succès à l'essai $k$. Donc pour $k \ge 2$ :

$$
P(T = k) = (k - 1)\,p^2\,q^{k-2}
$$

$T > n$ veut dire au plus un succès dans les $n$ premiers essais : zéro succès, ou exactement un. Donc $P(T > n) = q^n + n\,p\,q^{n-1}$. Le TD obtient le même résultat en dérivant une série géométrique, mais cette lecture est plus rapide.

**La loi binomiale négative.** Attends le $r$-ième succès et note $Y$ le nombre d'échecs avant lui. $Y = k$ veut dire : $r - 1$ succès et $k$ échecs dans les $r + k - 1$ premiers essais, dans n'importe quel ordre, puis un succès :

$$
P(Y = k) = C_{r+k-1}^{k}\, p^r q^k, \qquad k \in \mathbb{N}
$$

C'est la **loi binomiale négative** (TD 3, exercice 4). Avec $r = 2$ et $T = Y + 2$, tu retrouves la formule de $T$.

<details><summary>Vérifie-toi : tu lances un dé jusqu'au deuxième 6. Chance qu'il faille exactement 4 lancers ?</summary>

$(4 - 1) \cdot \left(\frac{1}{6}\right)^2 \cdot \left(\frac{5}{6}\right)^2 = \frac{75}{1296} = \frac{25}{432} \approx 0.058$.

</details>

### Poisson comme limite de la binomiale

Si $n p_n \to \lambda > 0$, alors $C_n^k\, p_n^k (1 - p_n)^{n-k} \to e^{-\lambda} \frac{\lambda^k}{k!}$. En pratique : quand $n$ est grand ($n > 30$) et $np$ petit, remplace $\mathcal{B}(n, p)$ par $\mathcal{P}(np)$.

**Exemple (du cours).** Le président d'un bureau de vote est né le 1er avril. $X$ compte les personnes nées le même jour parmi les 500 premiers votants. $X \sim \mathcal{B}(500, \frac{1}{365})$, proche de $\mathcal{P}(\frac{500}{365})$.

| $k$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| Binomiale | 0.2537 | 0.3484 | 0.2388 | 0.1089 |
| Poisson | 0.2541 | 0.3481 | 0.2385 | 0.1089 |

<details><summary>Vérifie-toi : on lance 4 fois une pièce équilibrée. Chance d'avoir exactement 2 piles ?</summary>

$X \sim \mathcal{B}(4, \frac{1}{2})$, donc $C_4^2 \cdot \frac{1}{16} = \frac{6}{16} = \frac{3}{8}$.

</details>

### Exemple résolu : le DS 2026, exercice 2

**Énoncé.** $X \sim \mathcal{G}(p)$ avec $p \in \,]0, 1[$. (1) Calculer $P(X > k)$ pour $k \in \mathbb{N}$. (2) Soit $m \in \mathbb{N}^*$ et $Y = \min(X, m)$ : trouver $Y(\Omega)$ et $P(Y = k)$, en distinguant $k = m$ et $k \neq m$.

**Étape 1.** Pose $q = 1 - p$. $X > k$ veut dire que les $k$ premiers essais échouent, donc $P(X > k) = q^k$. Pour tous les points, ajoute la série : $\sum_{j > k} p\,q^{j-1} = p\,q^k \cdot \frac{1}{1-q} = q^k$.

**Étape 2.** $Y = X$ quand $X < m$ et $Y = m$ quand $X \ge m$. $X$ prend toutes les valeurs à partir de 1, donc $Y(\Omega) = \{1, 2, \dots, m\}$.

**Étape 3.** Pour $k < m$ : les événements $\{Y = k\}$ et $\{X = k\}$ sont les mêmes, donc $P(Y = k) = p\,q^{k-1}$.

**Étape 4.** Pour $k = m$ : $\{Y = m\} = \{X \ge m\} = \{X > m - 1\}$, donc d'après l'étape 1, $P(Y = m) = q^{m-1}$.

**Vérifie le résultat.** La somme vaut $p\,\frac{1 - q^{m-1}}{1 - q} + q^{m-1} = 1 - q^{m-1} + q^{m-1} = 1$. La question 3 de cet exercice (deux copies indépendantes) est dans la leçon sur les couples.

### Erreurs fréquentes

- **Oublier $C_n^k$ dans la binomiale.** $p^k(1-p)^{n-k}$ ne compte qu'un seul ordre.
- **Faire commencer la loi géométrique à 0.** Ici $X(\Omega) = \mathbb{N}^*$ : le premier succès arrive à l'essai 1 ou plus tard.
- **Confondre $P(X > n)$ et $P(X \ge n)$.** La première vaut $q^n$, la seconde $q^{n-1}$. Demande-toi combien d'essais doivent échouer.
- **Donner à la valeur $m$ de $\min(X, m)$ la probabilité $p\,q^{m-1}$.** La valeur $m$ ramasse tous les $X \ge m$, donc sa probabilité est $q^{m-1}$.
- **Écrire $p^2 q^{k-2}$ pour le deuxième succès.** Le premier succès peut être à $k - 1$ places, donc multiplie par $k - 1$.
- **Utiliser la binomiale quand les essais ne sont pas indépendants,** comme un tirage sans remise.

### En une phrase

Une loi discrète est une liste de probabilités de somme 1, et la plupart des questions d'examen demandent « quels essais échouent, et où peuvent se placer les succès ? ».

## Learn (beginner)

### Ce que tu sauras faire

- Écrire la loi d'une variable sous forme de tableau, et y trouver une constante manquante.
- Reconnaître une loi uniforme, de Bernoulli, binomiale, géométrique ou de Poisson dans une histoire.
- Calculer $P(X > n)$ pour une loi géométrique, et la loi de $\min(X, m)$.
- Trouver la loi du rang du deuxième succès.
- Remplacer une binomiale par une loi de Poisson quand les calculs sont pénibles.

### Étape 1 : un nombre pour chaque résultat

Lance deux dés. Peu importe quel couple est sorti, seul le total t'intéresse. Ce total est une **variable aléatoire** : une règle qui donne un nombre à chaque résultat.

- Le résultat (3, 5) donne 8.
- Le résultat (6, 6) donne 12.

On l'écrit avec une majuscule, comme $S$. « $S = 8$ » est alors un événement : le groupe des résultats dont le total vaut 8.

<details><summary>Essaie : tu lances 3 pièces et X compte les piles. Quelles valeurs X peut-elle prendre ?</summary>

0, 1, 2 ou 3. Tu peux n'avoir aucun pile, ou des piles partout.

</details>

### Étape 2 : la loi est une liste de prix

La **loi** de $S$ liste chaque valeur et sa probabilité. Pour le total de deux dés, sur 36 couples équiprobables :

| Total | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Couples | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |

Donc $P(S = 7) = \frac{6}{36}$. Toutes les probabilités ont pour somme 1, car le total vaut toujours une de ces valeurs.

<details><summary>Essaie : que vaut P(S ≥ 11) ?</summary>

Additionne les deux dernières colonnes : $\frac{2 + 1}{36} = \frac{3}{36} = \frac{1}{12}$.

</details>

### Étape 3 : trouver une constante manquante

Parfois la loi contient une inconnue, comme $P(X = k) = c\,k$ pour un dé truqué. « Proportionnelle à $k$ » veut dire exactement ça : $k$ fois un nombre fixe $c$.

Tu trouves $c$ avec la règle de l'étape 2 : les probabilités ont pour somme 1. Ici $c + 2c + \dots + 6c = 21c = 1$, donc $c = \frac{1}{21}$. La face 6 a alors la probabilité $\frac{6}{21}$, six fois plus que la face 1.

<details><summary>Essaie : P(X = k) = c pour k = 1, 2, 3, 4. Que vaut c ?</summary>

$4c = 1$, donc $c = \frac{1}{4}$. C'est la loi uniforme sur $\{1, 2, 3, 4\}$.

</details>

### Étape 4 : compter les succès, la loi binomiale

Lance 10 pièces et compte les piles. Chaque lancer est un **essai** avec deux issues, succès ou échec. Les essais ne s'influencent pas : ils sont **indépendants**.

Le nombre de succès en $n$ essais indépendants, chacun de probabilité $p$, suit la **loi binomiale** $\mathcal{B}(n, p)$. Pour avoir exactement $k$ succès, choisis quels essais réussissent ($C_n^k$ façons). Chaque choix a la probabilité $p^k (1-p)^{n-k}$ :

$$
P(X = k) = C_n^k \, p^k (1-p)^{n-k}
$$

Appuie plusieurs fois sur « Lancer 100 fois » et regarde la forme apparaître.

<visual name="coin-stack"></visual>

<details><summary>Essaie : 4 pièces. Chance d'avoir exactement 2 piles ?</summary>

$C_4^2 \cdot \left(\frac{1}{2}\right)^2 \left(\frac{1}{2}\right)^2 = 6 \cdot \frac{1}{16} = \frac{3}{8}$. Le $C_4^2 = 6$ compte les ordres PPFF, PFPF, et ainsi de suite.

</details>

### Étape 5 : attendre le premier succès, la loi géométrique

Lance un dé jusqu'à obtenir un 6. $X$ est le lancer où ça arrive. Note $p$ la probabilité de succès et $q = 1 - p$ celle d'échec.

Pour réussir au lancer $k$, tu échoues $k - 1$ fois, puis tu réussis. C'est la **loi géométrique** $\mathcal{G}(p)$ :

$$
P(X = k) = q^{k-1} \, p, \qquad k = 1, 2, 3, \dots
$$

La question d'examen est presque toujours « $P(X > n)$ ». Ne somme rien : $X > n$ veut juste dire que les $n$ premiers lancers ont tous échoué. Donc $P(X > n) = q^n$.

<details><summary>Essaie : chance qu'il faille plus de 3 lancers pour avoir un 6 ?</summary>

Les 3 premiers lancers ne sont pas des 6 : $\left(\frac{5}{6}\right)^3 = \frac{125}{216} \approx 0.579$. Plus d'une fois sur deux !

</details>

### Étape 6 : mettre un plafond, $\min(X, m)$

Maintenant tu t'arrêtes après 4 lancers, même sans 6. Ton compte est $Y = \min(X, 4)$ : le plus petit de $X$ et 4.

- Si le 6 arrive au lancer 1, 2 ou 3, alors $Y = X$.
- S'il arrive au lancer 4 ou plus tard, alors $Y = 4$.

Donc $Y = 4$ ramasse toute la queue : $P(Y = 4) = P(X \ge 4) = P(X > 3) = q^3$. Les autres valeurs gardent leur probabilité géométrique.

| $k$ | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| $P(Y = k)$ | $\frac{1}{6}$ | $\frac{5}{36}$ | $\frac{25}{216}$ | $\frac{125}{216}$ |

Le total vaut $\frac{36 + 30 + 25 + 125}{216} = 1$, c'est bon.

<details><summary>Essaie : avec un plafond m = 2, quelle est la loi de Y = min(X, 2) ?</summary>

$P(Y = 1) = p = \frac{1}{6}$ et $P(Y = 2) = P(X \ge 2) = q = \frac{5}{6}$. Le total vaut 1.

</details>

### Étape 7 : attendre le deuxième succès

Maintenant $T$ est le lancer où le **deuxième** 6 apparaît. Pour avoir $T = 4$, il faut un 6 quelque part dans les lancers 1 à 3, puis un 6 au lancer 4.

Le premier 6 a 3 places possibles. Chaque schéma, comme (6, non, non, 6), a la probabilité $p \cdot q \cdot q \cdot p$. Donc $P(T = 4) = 3\,p^2 q^2$. En général :

$$
P(T = k) = (k - 1)\,p^2\,q^{k-2}, \qquad k \ge 2
$$

Compter les échecs avant le $r$-ième succès donne la **loi binomiale négative** : $P(Y = k) = C_{r+k-1}^{k}\,p^r q^k$. C'est la même idée avec $r$ succès à placer.

<details><summary>Essaie : pourquoi P(T = 1) vaut-elle 0 ?</summary>

Tu ne peux pas avoir deux succès en un seul essai. La plus petite valeur possible est $T = 2$, et $P(T = 2) = p^2$.

</details>

### Étape 8 : les événements rares, la loi de Poisson

Les appels reçus par un centre d'appels en une minute, ou les fautes de frappe sur une page, suivent une **loi de Poisson** $\mathcal{P}(\lambda)$, où $\lambda$ est le nombre moyen :

$$
P(X = k) = e^{-\lambda} \frac{\lambda^k}{k!}
$$

Avec beaucoup d'essais et une toute petite probabilité, la binomiale est pénible à calculer. Poisson donne presque les mêmes nombres avec $\lambda = n \times p$. Pour 500 votants de probabilité $\frac{1}{365}$ chacun, « personne n'a ton anniversaire » vaut 0.2537 (binomiale) contre 0.2541 (Poisson).

<details><summary>Essaie : X ~ P(2). Que vaut P(X = 1) ?</summary>

$e^{-2} \cdot \frac{2^1}{1!} = 2e^{-2} \approx 0.271$.

</details>

### Comment reconnaître la loi dans un exercice

<figure class="fig">
<svg viewBox="0 0 340 452" role="img" aria-label="Choisir la bonne loi discrète">
<rect class="f-a" x="6" y="4" width="172" height="33" rx="6"/>
<text class="f-s f-ink" x="92" y="25.4">Que compte X ?</text>
<path class="f-line" d="M92.0,37.0 L92.0,68.0"/>
<polygon class="f-head" points="92.0,77.0 86.0,66.0 98.0,66.0"/>
<rect class="f-p" x="6" y="77" width="172" height="33" rx="6"/>
<text class="f-s f-ink" x="92" y="98.4">Seulement 0 ou 1 ?</text>
<rect class="f-g" x="212" y="77" width="124" height="33" rx="6"/>
<text class="f-s f-ink" x="274" y="98.4">Bernoulli</text>
<path class="f-line" d="M178.0,93.5 L203.0,93.5"/>
<polygon class="f-head" points="212.0,93.5 201.0,99.5 201.0,87.5"/>
<text class="f-xs f-halo" x="195" y="86.5">oui</text>
<path class="f-line" d="M92.0,110.0 L92.0,141.0"/>
<polygon class="f-head" points="92.0,150.0 86.0,139.0 98.0,139.0"/>
<text class="f-xs f-halo" x="100" y="135.0">non</text>
<rect class="f-p" x="6" y="150" width="172" height="84" rx="6"/>
<text class="f-s f-ink" x="92" y="171.4">Des succès sur un</text>
<text class="f-s f-ink" x="92" y="188.4">nombre fixé</text>
<text class="f-s f-ink" x="92" y="205.4">d'essais</text>
<text class="f-s f-ink" x="92" y="222.4">indépendants ?</text>
<rect class="f-g" x="212" y="150" width="124" height="33" rx="6"/>
<text class="f-s f-ink" x="274" y="171.4">Binomiale</text>
<path class="f-line" d="M178.0,166.5 L203.0,166.5"/>
<polygon class="f-head" points="212.0,166.5 201.0,172.5 201.0,160.5"/>
<text class="f-xs f-halo" x="195" y="159.5">oui</text>
<path class="f-line" d="M92.0,234.0 L92.0,265.0"/>
<polygon class="f-head" points="92.0,274.0 86.0,263.0 98.0,263.0"/>
<text class="f-xs f-halo" x="100" y="259.0">non</text>
<rect class="f-p" x="6" y="274" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="295.4">L'essai où arrive</text>
<text class="f-s f-ink" x="92" y="312.4">le premier succès ?</text>
<rect class="f-g" x="212" y="274" width="124" height="33" rx="6"/>
<text class="f-s f-ink" x="274" y="295.4">Géométrique</text>
<path class="f-line" d="M178.0,290.5 L203.0,290.5"/>
<polygon class="f-head" points="212.0,290.5 201.0,296.5 201.0,284.5"/>
<text class="f-xs f-halo" x="195" y="283.5">oui</text>
<path class="f-line" d="M92.0,324.0 L92.0,355.0"/>
<polygon class="f-head" points="92.0,364.0 86.0,353.0 98.0,353.0"/>
<text class="f-xs f-halo" x="100" y="349.0">non</text>
<rect class="f-p" x="6" y="364" width="172" height="84" rx="6"/>
<text class="f-s f-ink" x="92" y="385.4">Événements rares,</text>
<text class="f-s f-ink" x="92" y="402.4">ou beaucoup</text>
<text class="f-s f-ink" x="92" y="419.4">d'essais avec un p</text>
<text class="f-s f-ink" x="92" y="436.4">minuscule ?</text>
<rect class="f-g" x="212" y="364" width="124" height="33" rx="6"/>
<text class="f-s f-ink" x="274" y="385.4">Poisson</text>
<path class="f-line" d="M178.0,380.5 L203.0,380.5"/>
<polygon class="f-head" points="212.0,380.5 201.0,386.5 201.0,374.5"/>
<text class="f-xs f-halo" x="195" y="373.5">oui</text>
</svg>
</figure>

### Méthode pour l'examen : trouver la loi de X

1. Liste les valeurs $X(\Omega)$. Vérifie la plus petite et la plus grande.
2. Pour chaque valeur, décris l'événement avec des mots, puis calcule sa probabilité.
3. S'il y a une constante $c$, écris « la somme vaut 1 » et résous.
4. Vérifie que les probabilités ont pour somme 1.

### Méthode pour l'examen : une loi géométrique

1. Pose $q = 1 - p$.
2. $P(X > n) = q^n$, car les $n$ premiers essais échouent. Ajoute la série si on te la demande.
3. $P(X \ge n) = q^{n-1}$.
4. Pour $Y = \min(X, m)$ : $Y(\Omega) = \{1, \dots, m\}$, $P(Y = k) = p\,q^{k-1}$ pour $k < m$ et $P(Y = m) = q^{m-1}$. Vérifie que la somme vaut 1.

### Méthode pour l'examen : le rang du deuxième succès

1. $T(\Omega) = \{2, 3, \dots\}$.
2. $T = k$ : un succès parmi les $k - 1$ premiers essais, puis un succès.
3. $P(T = k) = (k-1)\,p^2 q^{k-2}$.
4. Pour $P(T > n)$ : au plus un succès en $n$ essais, donc $q^n + n\,p\,q^{n-1}$.

### Exercice type examen, résolu lentement

**Exercice.** Tu lances un dé équilibré jusqu'au premier 6. $X$ est le lancer où il apparaît.

1. Donne la loi de $X$ et $P(X > 3)$.
2. Tu t'arrêtes de toute façon après 4 lancers. Trouve la loi de $Y = \min(X, 4)$ et $E(Y)$.
3. $T$ est le lancer du deuxième 6. Calcule $P(T = 4)$.

**Question 1.** Chaque lancer est un essai de succès « 6 », donc $p = \frac{1}{6}$ et $q = \frac{5}{6}$. On attend le premier succès, donc $X \sim \mathcal{G}(\frac{1}{6})$ et $P(X = k) = \left(\frac{5}{6}\right)^{k-1} \frac{1}{6}$ pour $k \ge 1$. Alors $P(X > 3) = q^3 = \frac{125}{216}$.

**Question 2.** $Y$ prend les valeurs 1, 2, 3, 4. Sous le plafond, $Y = X$, donc $P(Y = 1) = \frac{1}{6}$, $P(Y = 2) = \frac{5}{36}$, $P(Y = 3) = \frac{25}{216}$. Le plafond prend la queue : $P(Y = 4) = P(X > 3) = \frac{125}{216}$.

Le total vaut $\frac{36 + 30 + 25 + 125}{216} = 1$, c'est bon. Alors $E(Y) = \frac{1 \cdot 36 + 2 \cdot 30 + 3 \cdot 25 + 4 \cdot 125}{216} = \frac{671}{216} \approx 3.11$.

**Question 3.** $T = 4$ veut dire un 6 parmi les lancers 1 à 3 (3 places), puis un 6. Donc $P(T = 4) = 3 \cdot \left(\frac{1}{6}\right)^2 \left(\frac{5}{6}\right)^2 = \frac{75}{1296} \approx 0.058$.

### À retenir

- Les probabilités d'une loi ont pour somme 1 : c'est comme ça qu'on trouve un $c$ manquant.
- Binomiale : $C_n^k p^k q^{n-k}$. Géométrique : $q^{k-1}p$. Poisson : $e^{-\lambda}\frac{\lambda^k}{k!}$.
- Queue géométrique : $P(X > n) = q^n$.
- $\min(X, m)$ : la valeur $m$ reçoit $q^{m-1}$, les autres gardent $p\,q^{k-1}$.
- Deuxième succès à l'essai $k$ : $(k-1)p^2q^{k-2}$.
- Beaucoup d'essais, $p$ petit : $\mathcal{B}(n, p) \approx \mathcal{P}(np)$.

## Key points

- Une variable aléatoire associe un nombre à chaque résultat ; sa loi est la liste des $P(X = k)$.
- La loi a pour somme 1, ce qui donne toute constante manquante ; $F_X(t) = P(X \le t)$ est un escalier pour $X$ discrète.
- Binomiale $C_n^k p^k (1-p)^{n-k}$, géométrique $(1-p)^{k-1}p$, Poisson $e^{-\lambda}\frac{\lambda^k}{k!}$.
- Géométrique : $P(X > n) = (1-p)^n$ et $P(X \ge n) = (1-p)^{n-1}$.
- $\min(X, m)$ : $P(Y = m) = (1-p)^{m-1}$, les autres valeurs ne changent pas.
- Deuxième succès : $(k-1)p^2(1-p)^{k-2}$ ; binomiale négative $C_{r+k-1}^k p^r (1-p)^k$.
- $n$ grand, $p$ petit : $\mathcal{B}(n, p) \approx \mathcal{P}(np)$.

## Cards

Q: Loi binomiale $\mathcal{B}(n,p)$ : $P(X = k)$ ?
A: $C_n^k\, p^k (1-p)^{n-k}$, pour $k = 0, \dots, n$

Q: Loi géométrique $\mathcal{G}(p)$ : $P(X = k)$ ?
A: $(1-p)^{k-1} p$, pour $k \ge 1$

Q: Loi de Poisson $\mathcal{P}(\lambda)$ : $P(X = k)$ ?
A: $e^{-\lambda} \frac{\lambda^k}{k!}$, pour $k \ge 0$

Q: Fonction de répartition $F_X$ ?
A: $F_X(t) = P(X \le t)$

Q: Quand peut-on remplacer $\mathcal{B}(n,p)$ par une loi de Poisson ?
A: $n$ grand ($n > 30$), $np$ petit ; on utilise $\mathcal{P}(np)$

fonction de répartition :: $F_X(t) = P(X \le t)$

Q: $X \sim \mathcal{G}(p)$, $q = 1-p$ : $P(X > n)$ et $P(X \ge n)$ ?
A: $q^n$ (les $n$ premiers essais échouent) et $q^{n-1}$

Q: $X \sim \mathcal{G}(p)$ et $Y = \min(X, m)$ : loi de $Y$ ?
A: $Y(\Omega) = \{1, \dots, m\}$ ; $P(Y = k) = p\,q^{k-1}$ pour $k < m$, $P(Y = m) = q^{m-1}$

Q: Rang $T$ du deuxième succès : $P(T = k)$ ?
A: $(k-1)\,p^2\,q^{k-2}$ pour $k \ge 2$

Q: Binomiale négative : $Y$ = échecs avant le $r$-ième succès. $P(Y = k)$ ?
A: $C_{r+k-1}^{k}\, p^r q^k$ pour $k \ge 0$

Q: $P(X = k) = c\,k$ pour $k = 1, \dots, 6$. Comment trouver $c$ ?
A: Les probabilités ont pour somme 1 : $21c = 1$, donc $c = \frac{1}{21}$

## Quiz

### Tu lances 5 pièces et tu comptes les piles. Quelle loi ?
- [ ] Géométrique
- [x] Binomiale $\mathcal{B}(5, \frac{1}{2})$
- [ ] Poisson
> Un nombre fixé d'essais indépendants, et on compte les succès.

### $X \sim \mathcal{G}(p)$. Que vaut $P(X > 3)$ ?
- [ ] $p^3$
- [x] $(1-p)^3$
- [ ] $3p$
> $X > 3$ veut dire que les trois premiers essais ont échoué.

### $X \sim \mathcal{P}(2)$. Que vaut $P(X = 0)$ ?
- [x] $e^{-2}$
- [ ] 0
- [ ] $2e^{-2}$
> $e^{-2} \frac{2^0}{0!} = e^{-2}$.

### $X \sim \mathcal{G}(p)$ et $Y = \min(X, 5)$. Que vaut $P(Y = 5)$ ?
- [ ] $p\,(1-p)^4$
- [x] $(1-p)^4$
- [ ] $(1-p)^5$
> $Y = 5$ dès que $X \ge 5$, c'est-à-dire quand les 4 premiers essais échouent.

### $T$ est le rang du deuxième succès. Que vaut $P(T = 3)$ ?
- [ ] $p^2 q$
- [x] $2p^2 q$
- [ ] $3p^2 q$
> Le premier succès est à l'essai 1 ou 2, puis un succès à l'essai 3.

## Practice

1. Un QCM a 10 questions de 4 réponses chacune. Un étudiant répond à tout au hasard. Chance d'avoir au moins une bonne réponse ?
   <details><summary>Solution</summary>

   $X \sim \mathcal{B}(10, \frac{1}{4})$. $P(X \ge 1) = 1 - \left(\frac{3}{4}\right)^{10} \approx 0.944$.

   </details>
2. Vérifie que la loi de Poisson a pour somme 1.
   <details><summary>Solution</summary>

   $\sum_{k \ge 0} e^{-\lambda} \frac{\lambda^k}{k!} = e^{-\lambda} e^{\lambda} = 1$, grâce à la série de l'exponentielle.

   </details>
3. (TD 3, exercice 1) Un dé truqué donne la face $k$ avec une probabilité proportionnelle à $k$. Trouve la loi de $X$ et $E(X)$.
   <details><summary>Solution</summary>

   $P(X = k) = c\,k$ et $21c = 1$, donc $P(X = k) = \frac{k}{21}$. Alors $E(X) = \frac{1 + 4 + 9 + 16 + 25 + 36}{21} = \frac{91}{21} = \frac{13}{3} \approx 4.33$.

   </details>
4. (TD 3, exercice 3) Un fraudeur est contrôlé à chaque trajet avec la probabilité $p$, indépendamment, et s'arrête à la deuxième amende. $T$ est le nombre de trajets. Calcule $P(T > 60)$ pour $p = \frac{1}{10}$.
   <details><summary>Solution</summary>

   $T > 60$ veut dire au plus un contrôle en 60 trajets : $P(T > 60) = q^{60} + 60\,p\,q^{59}$. Avec $q = 0.9$, cela fait environ $0.0138$, donc 1.4 %.

   </details>
5. (TD 3, exercice 5) Le nombre de rhumes par an suit $\mathcal{P}(5)$. Un médicament le ramène à $\mathcal{P}(3)$ pour 75 % des gens et ne fait rien aux autres. Quelqu'un le prend et attrape 2 rhumes. Chance que le médicament ait marché pour lui ?
   <details><summary>Solution</summary>

   $P(2 \mid \text{marche}) = e^{-3}\frac{3^2}{2} \approx 0.2240$ et $P(2 \mid \text{non}) = e^{-5}\frac{5^2}{2} \approx 0.0842$. Bayes : $\frac{0.75 \times 0.2240}{0.75 \times 0.2240 + 0.25 \times 0.0842} \approx 0.889$.

   </details>
6. (TD 3, exercice 6) 1000 raisins vont dans 100 brioches. Trouve la loi du nombre $X$ de raisins dans une brioche, puis estime $P(8 \le X \le 12)$.
   <details><summary>Solution</summary>

   Chaque raisin tombe dans cette brioche avec la probabilité $\frac{1}{100}$, indépendamment : $X \sim \mathcal{B}(1000, \frac{1}{100})$. Avec $\mathcal{P}(10)$ : $\sum_{k=8}^{12} e^{-10}\frac{10^k}{k!} \approx 0.571$ (la binomiale exacte donne 0.574).

   </details>
