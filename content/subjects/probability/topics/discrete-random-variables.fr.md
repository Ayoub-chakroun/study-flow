---
id: discrete-random-variables
title: Variables aléatoires discrètes et leurs lois
lang: fr
---

## Learn

Une variable aléatoire transforme chaque résultat d'une expérience en un nombre. On peut alors demander « quelle est la chance que le nombre vaille 7 ? » au lieu d'énumérer les issues. La plupart des exercices d'examen portent sur une variable aléatoire.

### Définition

Une **variable aléatoire discrète** (v.a.) est une fonction $X : \Omega \to \mathbb{R}$ dont l'ensemble des valeurs $X(\Omega)$ est dénombrable.

**Exemple.** On lance un dé bleu et un dé rouge, et $S$ est la somme. Alors $\Omega = \{1, \dots, 6\}^2$, $S(b, r) = b + r$, et $S(\Omega) = \{2, 3, \dots, 12\}$.

### La loi de $X$

La **loi** de $X$ est la liste des $P(X = k)$ pour chaque $k \in X(\Omega)$. Les événements $\{X = k\}$ forment un système complet de $\Omega$, donc :

$$
\sum_{k \in X(\Omega)} P(X = k) = 1
$$

**Exemple complet.** Deux dés, $X = \min(b, r)$. $X = 1$ quand au moins un dé montre 1 : cela fait $36 - 25 = 11$ couples.

| $k$ | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| $P(X = k)$ | $\frac{11}{36}$ | $\frac{9}{36}$ | $\frac{7}{36}$ | $\frac{5}{36}$ | $\frac{3}{36}$ | $\frac{1}{36}$ |

Deux variables peuvent avoir la même loi sans être égales. Un dé bleu $X$ et un dé rouge $Y$ sont tous deux uniformes sur $\{1, \dots, 6\}$, et pourtant $P(X = Y) = \frac{6}{36} = \frac{1}{6}$.

### La fonction de répartition

La **fonction de répartition** est $F_X(t) = P(X \le t)$ pour tout réel $t$. Pour le minimum ci-dessus, c'est un escalier : $0$ avant 1, puis $\frac{11}{36}, \frac{20}{36}, \frac{27}{36}, \frac{32}{36}, \frac{35}{36}$, puis $1$ à partir de 6.

$F_X$ est croissante, va de 0 (en $-\infty$) à 1 (en $+\infty$), et détermine la loi. Pour $a \le b$ :

$$
P(a < X \le b) = F_X(b) - F_X(a)
$$

### Les lois usuelles

| Loi | Situation | $X(\Omega)$ | $P(X = k)$ |
| --- | --- | --- | --- |
| Uniforme $\mathcal{U}\{x_1..x_n\}$ | chaque valeur équiprobable | $\{x_1, \dots, x_n\}$ | $\frac{1}{n}$ |
| Bernoulli $\mathcal{B}(p)$ | un essai, succès ou non | $\{0, 1\}$ | $P(X=1) = p$, $P(X=0) = 1-p$ |
| Binomiale $\mathcal{B}(n, p)$ | succès en $n$ essais indépendants | $\{0, \dots, n\}$ | $C_n^k\, p^k (1-p)^{n-k}$ |
| Géométrique $\mathcal{G}(p)$ | rang du premier succès | $\mathbb{N}^*$ | $(1-p)^{k-1}\, p$ |
| Poisson $\mathcal{P}(\lambda)$ | nombre d'événements rares | $\mathbb{N}$ | $e^{-\lambda} \frac{\lambda^k}{k!}$ |

**Pourquoi la formule binomiale.** On choisit lesquels des $n$ essais réussissent : $C_n^k$ façons. Chacune de ces configurations a la probabilité $p^k (1-p)^{n-k}$.

<visual name="coin-stack"></visual>

**Exemple complet (géométrique).** Soit $X \sim \mathcal{G}(p)$ et $q = 1 - p$. $X > n$ veut dire que les $n$ premiers essais ont tous échoué, donc $P(X > n) = q^n$. On peut aussi sommer la série : $\sum_{k > n} p\, q^{k-1} = q^n$.

### Poisson comme limite de la binomiale

Si $n p_n \to \lambda > 0$, alors $C_n^k\, p_n^k (1 - p_n)^{n-k} \to e^{-\lambda} \frac{\lambda^k}{k!}$. En pratique : quand $n$ est grand ($n > 30$) et $np$ petit, on remplace $\mathcal{B}(n, p)$ par $\mathcal{P}(np)$.

**Exemple (du cours).** Le président d'un bureau de vote est né le 1er avril. $X$ compte les personnes parmi les 500 premiers votants qui ont le même anniversaire. $X \sim \mathcal{B}(500, \frac{1}{365})$, proche de $\mathcal{P}(\frac{500}{365})$.

| $k$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| Binomiale | 0.2537 | 0.3484 | 0.2388 | 0.1089 |
| Poisson | 0.2541 | 0.3481 | 0.2385 | 0.1089 |

<details><summary>Vérifie-toi : on lance 4 fois une pièce équilibrée. Chance d'avoir exactement 2 piles ?</summary>

$X \sim \mathcal{B}(4, \frac{1}{2})$, donc $C_4^2 \cdot \frac{1}{16} = \frac{6}{16} = \frac{3}{8}$.

</details>

### Erreurs fréquentes

- Oublier $C_n^k$ dans la binomiale. $p^k(1-p)^{n-k}$ ne correspond qu'à une seule configuration.
- Faire commencer la loi géométrique à 0. Ici $X(\Omega) = \mathbb{N}^*$ : le premier succès arrive à l'essai 1 ou après.
- Utiliser la binomiale quand les essais ne sont pas indépendants, comme un tirage sans remise.

## Learn (beginner)

### Un nombre pour chaque résultat

Lance deux dés. Peu importe quel couple est sorti, seul le total t'intéresse. Ce total est une **variable aléatoire** : une règle qui donne un nombre à chaque résultat.

- Le résultat (3, 5) donne 8.
- Le résultat (6, 6) donne 12.

On la note avec une majuscule, comme $S$. « $S = 8$ » est alors un événement : le groupe des résultats dont le total vaut 8.

### La loi : la liste complète des prix

La **loi** de $S$ liste chaque valeur et sa chance. Pour le total de deux dés, sur 36 couples équiprobables :

| Total | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Couples | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |

Donc $P(S = 7) = \frac{6}{36}$. Toutes les chances ont pour somme 1, car le total est toujours l'une de ces valeurs.

### Cinq lois qui reviennent sans cesse

Les examens réutilisent les mêmes quelques situations. Apprends à les reconnaître.

**1. Uniforme : chaque valeur est équiprobable.** Un dé : $P(X = k) = \frac{1}{6}$ pour chaque face.

**2. Bernoulli : un essai, oui ou non.** $X = 1$ pour un succès (chance $p$), $X = 0$ pour un échec. Notée $\mathcal{B}(p)$.

**3. Binomiale : compter les succès en $n$ essais.** Lance 10 pièces et compte les piles. Notée $\mathcal{B}(n, p)$.

Pour obtenir exactement $k$ piles, on choisit quelles pièces font pile ($C_n^k$ façons). Chaque choix a la chance $p^k (1-p)^{n-k}$. Donc :

$$
P(X = k) = C_n^k \, p^k (1-p)^{n-k}
$$

Essaie avec de vrais lancers. Lance 100 fois plusieurs fois de suite et regarde la forme apparaître.

<visual name="coin-stack"></visual>

**4. Géométrique : attendre le premier succès.** Lance un dé jusqu'à obtenir un 6. $X$ est le lancer où cela arrive. Pour réussir au lancer $k$, on échoue $k - 1$ fois puis on réussit :

$$
P(X = k) = (1-p)^{k-1} \, p
$$

**5. Poisson : compter des événements rares.** Les appels reçus par un centre d'appels en une minute, ou les fautes de frappe sur une page. Notée $\mathcal{P}(\lambda)$, où $\lambda$ est le nombre moyen.

$$
P(X = k) = e^{-\lambda} \frac{\lambda^k}{k!}
$$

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

### Un raccourci : Poisson au lieu de la binomiale

Avec beaucoup d'essais et une chance minuscule, la binomiale devient pénible à calculer. Poisson donne presque les mêmes nombres. Utilise $\lambda = n \times p$.

Par exemple, 500 votants, chacun avec la chance $\frac{1}{365}$ d'avoir ton anniversaire. La binomiale donne 0.2537 pour « personne ». Poisson avec $\lambda = \frac{500}{365}$ donne 0.2541.

### Erreurs des étudiants

- Écrire $p^k(1-p)^{n-k}$ sans $C_n^k$. Cela ne correspond qu'à un seul ordre des piles.
- Utiliser la binomiale quand les boules ne sont pas remises. Alors les essais ne sont pas indépendants.

### En une phrase

Une variable aléatoire est un nombre tiré de l'expérience, et sa loi est la liste des prix de ses valeurs.

<details><summary>Vérifie-toi : tu lances un dé jusqu'à obtenir un 6. Chance qu'il faille exactement 3 lancers ?</summary>

Deux échecs puis un 6 : $\left(\frac{5}{6}\right)^2 \cdot \frac{1}{6} = \frac{25}{216}$.

</details>

## Key points

- Une variable aléatoire associe un nombre à chaque résultat ; sa loi est la liste des $P(X = k)$.
- La loi a pour somme 1 ; $F_X(t) = P(X \le t)$ est un escalier pour une $X$ discrète.
- Binomiale $C_n^k p^k (1-p)^{n-k}$, géométrique $(1-p)^{k-1}p$, Poisson $e^{-\lambda}\frac{\lambda^k}{k!}$.
- Géométrique : $P(X > n) = (1-p)^n$.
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

## Practice

1. Un QCM a 10 questions de 4 réponses chacune. Un étudiant répond à tout au hasard. Chance d'avoir au moins une bonne réponse ?
   <details><summary>Solution</summary>

   $X \sim \mathcal{B}(10, \frac{1}{4})$. $P(X \ge 1) = 1 - \left(\frac{3}{4}\right)^{10} \approx 0.944$.

   </details>
2. Vérifie que la loi de Poisson a pour somme 1.
   <details><summary>Solution</summary>

   $\sum_{k \ge 0} e^{-\lambda} \frac{\lambda^k}{k!} = e^{-\lambda} e^{\lambda} = 1$, grâce à la série de l'exponentielle.

   </details>
