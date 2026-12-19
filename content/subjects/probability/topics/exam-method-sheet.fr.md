---
id: exam-method-sheet
title: Fiche méthode et erreurs fréquentes
lang: fr
---

## Learn

C'est la page à lire la veille et le matin de l'examen. Chaque ligne est un type de question des Séries, du DS et de l'examen de l'an dernier. À côté, tu as la méthode fixe qui y répond. La seconde moitié liste les erreurs qui coûtent des points.

### Les méthodes, une ligne chacune

| Question | Méthode |
| --- | --- |
| Trouver $c$ dans une densité | Intègre là où $f \ne 0$, égale le résultat à 1, résous en $c$. |
| $F_X(t)$ à partir de $f$ | $F(t) = 0$ avant le support, $\int_{\text{début}}^t f$ dedans, 1 après. |
| $f$ à partir de $F$ | Dérive $F$ sur chaque morceau, 0 ailleurs. |
| $P(a < X < b)$ | $\int_a^b f = F(b) - F(a)$. Strict ou large, ça ne change rien. |
| $E(X)$, $V(X)$ | $E(X) = \int x f$, $E(X^2) = \int x^2 f$, $V = E(X^2) - E(X)^2$. |
| $\int_0^\infty x^n e^{-x}\,dx$ | $n!$, ou par parties avec $u = x^n$. |
| $P(A \mid B)$ | $\frac{P(A \cap B)}{P(B)}$ ; pour « $Y < 4$ sachant $Y > 1$ » : $\frac{P(1 < Y < 4)}{P(Y > 1)}$. |
| Densité de $Y = g(X)$ | Valeurs de $Y$ ; $F_Y(y) = P(g(X) \le y)$ comme événement sur $X$ ; écris avec $F_X$ ; dérive (dérivée composée). |
| $Y = X^2$ | $F_Y(y) = F_X(\sqrt y) - F_X(-\sqrt y)$, $f_Y(y) = \frac{f_X(\sqrt y) + f_X(-\sqrt y)}{2\sqrt y}$, $y > 0$. |
| $\min$ / $\max$ de variables indépendantes | $P(\min > t) = \prod P(X_i > t)$ ; $P(\max \le t) = \prod F_i(t)$. |
| $X \sim \mathcal{N}(m, \sigma^2)$, une probabilité | $Z = \frac{X - m}{\sigma} \sim \mathcal{N}(0,1)$ ; lis $\Phi$ ; $\Phi(-z) = 1 - \Phi(z)$. |
| Loi normale, trouver $u$ à partir de $P(X \le u)$ | $u = m + \sigma z$ avec $\Phi(z) = $ la probabilité ; sous 0.5, $z = -\Phi^{-1}(1 - \text{proba})$. |
| Loi normale, trouver $m$ et $\sigma$ | Deux probabilités donnent deux $z$ : $a = m + \sigma z_1$, $b = m + \sigma z_2$ ; soustrais. |
| Somme de lois normales indépendantes | Les espérances s'ajoutent, les variances s'ajoutent : $\mathcal{N}(m_1 + m_2, \sigma_1^2 + \sigma_2^2)$. |
| Tableau de loi conjointe | Marginales = totaux des lignes et des colonnes ; indépendantes ssi chaque case = produit de ses totaux. |
| Densité conjointe | Constante : $c = \frac{1}{\text{aire}}$. Marginale : intègre l'autre variable sur une ligne. |
| Indépendance (densité) | Domaine pas rectangulaire : non, montre un point. Rectangle : $f = f_X f_Y$ ? |
| Covariance | $E(XY) - E(X)E(Y)$ ; $V(X \pm Y) = V(X) + V(Y) \pm 2\operatorname{Cov}$. |
| Densité de $X + Y$ (indépendantes) | $\int f_X(x) f_Y(s - x)\,dx$, bornes là où les deux sont $\ne 0$. |
| Loi de $(U, V) = \varphi(X, Y)$ | Exprime $x, y$ ; $\lvert J \rvert$ ; $f_{U,V} = f_{X,Y} \cdot \lvert J \rvert$ ; réécris le domaine. |
| $E(\bar X_n)$, $V(\bar X_n)$ | $E(X)$ et $\frac{V(X)}{n}$. |
| Estimateur sans biais | $E(T) = a\theta \Rightarrow \frac{T}{a}$. Risque $= V + b^2$. |
| EMV | $L = \prod f(x_i)$, $\ell = \ln L$, $\ell' = 0$, $\ell'' < 0$. Support $[0,\theta]$ : $\max X_i$. |
| Loi de $\max X_i$ | $F(t)^n$, puis dérive. |

### Les lois usuelles

| Loi | Densité ou loi | Espérance | Variance |
| --- | --- | --- | --- |
| Bernoulli $\mathcal{B}(p)$ | $P(X=1) = p$ | $p$ | $p(1-p)$ |
| Binomiale $\mathcal{B}(n, p)$ | $\binom{n}{k}p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| Géométrique $\mathcal{G}(p)$ | $p(1-p)^{k-1}$, $k \ge 1$ | $\frac{1}{p}$ | $\frac{1-p}{p^2}$ |
| Poisson $\mathcal{P}(\lambda)$ | $e^{-\lambda}\frac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ |
| Uniforme $\mathcal{U}_{[a,b]}$ | $\frac{1}{b-a}$ sur $[a,b]$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ |
| Exponentielle $\mathcal{E}(\lambda)$ | $\lambda e^{-\lambda x}$, $x > 0$ | $\frac{1}{\lambda}$ | $\frac{1}{\lambda^2}$ |
| Normale $\mathcal{N}(m, \sigma^2)$ | $\frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-m)^2}{2\sigma^2}}$ | $m$ | $\sigma^2$ |

### Les valeurs de $\mathcal{N}(0, 1)$ utilisées dans les Séries

| $z$ | $\Phi(z)$ | $z$ | $\Phi(z)$ |
| --- | --- | --- | --- |
| 0.13 | 0.5517 | 1.28 | 0.8997 |
| 0.43 | 0.6664 | 1.62 | 0.9474 |
| 0.52 | 0.6985 | 1.645 | 0.95 |
| 0.67 | 0.7486 | 1.96 | 0.975 |
| 1 | 0.8413 | 2.13 | 0.9834 |

Lire la table de la loi normale : la ligne donne les unités et la première décimale, la colonne la deuxième décimale. $\Phi(1.62)$ est à la ligne 1,6, colonne 0,02.

### Erreurs fréquentes

- **Intégrer sur $\mathbb{R}$ au lieu du support.** Lis l'indicatrice : $\mathbb{1}_{[0,\theta]}$ veut dire intégrer de 0 à $\theta$ seulement.
- **Oublier « 0 ailleurs ».** Une densité ou $F$ est définie sur tout $\mathbb{R}$ : écris chaque morceau.
- **$F$ qui n'atteint pas 1.** Après le support, $F(t) = 1$, pas la dernière formule.
- **$V(X) = E(X^2) - E(X)$.** C'est $E(X)^2$, au carré.
- **$V(aX + b) = aV(X) + b$.** C'est $a^2 V(X)$.
- **$V(X - Y) = V(X) - V(Y)$.** Pour des variables indépendantes, les variances s'ajoutent : $V(X) + V(Y)$.
- **Densité de $g(X)$ en remplaçant directement.** $f_Y(y) \ne f_X(g^{-1}(y))$ : passe par $F_Y$, la dérivée composée ajoute un facteur.
- **Oublier la branche négative pour $X^2$.** $X^2 \le y$ veut dire $-\sqrt y \le X \le \sqrt y$.
- **Centrer-réduire avec la variance.** Divise par $\sigma$, pas par $\sigma^2$ : $\mathcal{N}(13, 3^2)$ utilise 3.
- **Chercher $\Phi(-z)$ directement.** Les tables commencent à 0 : utilise $1 - \Phi(z)$.
- **Probabilité conditionnelle vue comme un produit.** $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, pas $P(A)P(B)$.
- **« Au moins un » en additionnant.** $P(A \cup B) = P(A) + P(B) - P(A)P(B)$ pour des événements indépendants.
- **Covariance nulle, donc indépendantes.** Faux : Série 4, exercices 0.7 et 0.9.
- **Bornes fixes sur un triangle.** Les bornes intérieures dépendent de la variable extérieure.
- **$V(\bar X_n) = V(X)$.** C'est $\frac{V(X)}{n}$.
- **$\ell' = 0$ quand le support dépend de $\theta$.** Pas de solution : l'EMV est $\max X_i$.

### En une phrase

Chaque question d'examen ici est l'une d'une vingtaine de méthodes : nomme la méthode, puis écris chaque ligne de l'intégrale.

## Learn (beginner)

### Ce que tu sauras faire

- Reconnaître chaque type de question d'examen en quelques secondes.
- Écrire la première ligne de la réponse sans hésiter.
- Éviter les erreurs classiques qui coûtent le plus de points.
- Lire la table de $\mathcal{N}(0, 1)$ dans les deux sens.

### Étape 1 : comment commencer n'importe quelle question

Avant tout calcul, écris trois choses :

1. **Qu'est-ce qui est aléatoire ?** Nomme-le : « $X$ = la durée de vie », « $T$ = le trajet en train ».
2. **Quelle loi ?** Densité donnée, normale, exponentielle, Bernoulli, un tableau.
3. **Quelle méthode ?** Regarde le verbe : « calculer la constante », c'est la règle de l'aire ; « densité de $Y$ », c'est la méthode par $F_Y$ ; « estimateur sans biais », c'est $E(T) = \theta$.

<details><summary>Essaie : « Quelle est la probabilité que Y soit inférieur à 4 ans sachant qu'elle dépasse 1 an ? » Quelle méthode ?</summary>

« Sachant » veut dire une probabilité conditionnelle : $P(Y < 4 \mid Y > 1) = \frac{P(1 < Y < 4)}{P(Y > 1)}$.

</details>

### Étape 2 : les cinq méthodes qui reviennent le plus

1. **Trouver une constante** : intègre la densité là où elle n'est pas nulle, égale à 1.
2. **$E$ et $V$** : $\int x f$, $\int x^2 f$, puis $E(X^2) - E(X)^2$.
3. **Densité de $g(X)$** : $F_Y(y) = P(g(X) \le y)$, réécris sur $X$, dérive.
4. **Loi normale** : soustrais $m$, divise par $\sigma$, lis $\Phi$.
5. **EMV** : produit, log, dérivée, zéro.

<details><summary>Essaie : X ~ N(13, 9). Quelle est la première ligne pour P(X > 15) ?</summary>

$P(X > 15) = P\left(\frac{X - 13}{3} > \frac{15 - 13}{3}\right) = 1 - \Phi(0.67)$. Ici $\sigma = \sqrt 9 = 3$.

</details>

### Étape 3 : lire la table dans les deux sens

**Dans le sens direct** ($z$ donné, probabilité cherchée) : coupe $z$ en ligne plus colonne. $z = 1.62$ : ligne 1,6, colonne 0,02, tu lis 0,9474.

**$z$ négatif** : la cloche est symétrique, donc $\Phi(-z) = 1 - \Phi(z)$. $\Phi(-0.52) = 1 - 0.6985 = 0.3015$.

**Dans le sens inverse** (probabilité donnée, $z$ cherché) : cherche la probabilité dans la table, puis lis sa ligne et sa colonne. $\Phi(z) = 0.9834$ est à la ligne 2,1, colonne 0,03 : $z = 2.13$. Si la probabilité est sous 0,5, $z$ est négatif : cherche $1 - $ la probabilité, puis mets un moins.

<details><summary>Essaie : trouve u tel que Φ(u) = 0.334 (Série 3, exercice 6).</summary>

$0.334 < 0.5$, donc $u < 0$. Cherche $1 - 0.334 = 0.666$ : c'est en $z = 0.43$ ($\Phi(0.43) = 0.6664$). Donc $u \approx -0.43$.

</details>

### Étape 4 : les erreurs qui coûtent le plus

1. Intégrer sur le mauvais intervalle : lis toujours l'indicatrice d'abord.
2. Oublier de mettre au carré : $E(X)^2$ dans la variance, $a^2$ dans $V(aX)$.
3. Remplacer directement dans $f_X$ au lieu de passer par $F_Y$.
4. Diviser par $\sigma^2$ au lieu de $\sigma$ quand tu centres-réduis.
5. Dire « indépendantes » parce que la covariance est nulle.

<details><summary>Essaie : qu'est-ce qui ne va pas dans « V(X − Y) = 1 − 4 = −3 » ?</summary>

Une variance n'est jamais négative. Pour des variables indépendantes, $V(X - Y) = V(X) + V(Y) = 5$. Le $-3$ est $\operatorname{Cov}(X+Y, X-Y)$, une autre question.

</details>

### Méthode pour l'examen : gérer les 90 minutes

1. Lis tout le sujet d'abord et commence par l'exercice que tu reconnais le mieux.
2. Pour chaque question, écris la ligne de méthode avant de calculer : elle rapporte des points même si le calcul dérape.
3. Garde les fractions exactes ($\frac{2}{27}$) jusqu'à la dernière ligne, puis arrondis à 4 décimales.
4. Vérifie : une densité s'intègre à 1, une probabilité est entre 0 et 1, une variance est positive.

### Exercice type examen, résolu lentement

**Exercice.** Sans calculer, nomme la méthode pour chaque question : (1) « Calculer la constante $a$ », (2) « Déterminer la densité de $Y = 3X$ », (3) « $P[X \ge 7] = 0.0166$, déterminer $m$ et $\sigma$ », (4) « Montrer que $\hat\theta_n = \max X_i$ est l'EMV ».

1. Règle de l'aire : $\int f = 1$.
2. $F_Y(y) = P(3X \le y) = F_X(\frac{y}{3})$, puis dérive : $f_Y(y) = \frac{1}{3}f_X(\frac{y}{3})$.
3. Deux probabilités donnent deux équations $m + \sigma z = $ valeur ; lis les deux $z$ en sens inverse dans la table.
4. Vraisemblance avec indicatrices : nulle sous $\max x_i$, décroissante au-dessus.

### À retenir

- Nomme la variable, la loi, la méthode, puis calcule.
- Lis l'indicatrice avant d'intégrer.
- Mets au carré dans la variance ; divise par $\sigma$, pas par $\sigma^2$.
- $\Phi(-z) = 1 - \Phi(z)$ ; sous 0,5, le $z$ est négatif.
- Covariance nulle ne veut pas dire indépendantes.

## Key points

- Chaque type de question a une méthode fixe ; écris d'abord la ligne de méthode.
- Intègre seulement sur le support donné par l'indicatrice.
- $V(X) = E(X^2) - E(X)^2$, $V(aX+b) = a^2V(X)$, indépendantes : $V(X \pm Y) = V(X) + V(Y)$.
- Densité de $g(X)$ : par $F_Y$, puis dérive.
- Loi normale : $Z = \frac{X-m}{\sigma}$, $\Phi(-z) = 1 - \Phi(z)$.
- Estimation : sans biais $E(T) = \theta$, risque $V + b^2$, EMV par $\ell' = 0$ ou $\max X_i$.

## Cards

Q: Les trois premières choses à écrire avant de calculer ?
A: La variable aléatoire, sa loi, et la méthode

Q: $\Phi(-z)$ ?
A: $1 - \Phi(z)$

Q: $\Phi(u) = 0.334$. Signe de u ?
A: Négatif, car $0.334 < 0.5$ ; $u = -\Phi^{-1}(0.666) \approx -0.43$

Q: $X, Y$ indépendantes. $V(X - Y)$ ?
A: $V(X) + V(Y)$

Q: Densité de $Y = aX$ avec $a > 0$ ?
A: $f_Y(y) = \frac{1}{a}f_X\left(\frac{y}{a}\right)$

Q: Quand « $\ell'(\theta) = 0$ » est-il la mauvaise façon de trouver l'EMV ?
A: Quand le support dépend de $\theta$ (comme $[0, \theta]$) : alors l'EMV est $\max X_i$

## Quiz

### $X \sim \mathcal{N}(13, 3^2)$. Tu centres-réduis $X$ en...
- [ ] $\frac{X - 13}{9}$
- [x] $\frac{X - 13}{3}$
- [ ] $X - 13$
> Divise par l'écart-type $\sigma = 3$.

### $V(X) = 2$. Que vaut $V(-3X + 1)$ ?
- [ ] $-5$
- [ ] $-6$
- [x] 18
> $(-3)^2 \times 2 = 18$.

### La question dit « sachant que ». La méthode est...
- [ ] un produit de probabilités
- [x] une probabilité conditionnelle, intersection sur condition
- [ ] une espérance
> $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$.

## Practice

1. Lis $\Phi(1.62)$, $\Phi(-0.52)$ et trouve z tel que $\Phi(z) = 0.5517$.
   <details><summary>Solution</summary>

   $\Phi(1.62) = 0.9474$, $\Phi(-0.52) = 1 - 0.6985 = 0.3015$, et $0.5517$ se trouve en $z = 0.13$.

   </details>
2. Un étudiant écrit $f_Y(y) = f_X(\sqrt y)$ pour $Y = X^2$. Corrige-le.
   <details><summary>Solution</summary>

   Par $F$ : $F_Y(y) = F_X(\sqrt y) - F_X(-\sqrt y)$ pour $y > 0$, donc $f_Y(y) = \frac{f_X(\sqrt y) + f_X(-\sqrt y)}{2\sqrt y}$. Deux branches et un facteur $\frac{1}{2\sqrt y}$.

   </details>
3. Un étudiant écrit $V(\bar X_n) = V(X)$. Corrige-le.
   <details><summary>Solution</summary>

   $V(\bar X_n) = \frac{1}{n^2} \cdot nV(X) = \frac{V(X)}{n}$ : faire la moyenne réduit la dispersion.

   </details>
