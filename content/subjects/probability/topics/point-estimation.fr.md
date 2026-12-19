---
id: point-estimation
title: Estimation ponctuelle
lang: fr
---

## Learn

Jusqu'ici, la loi était connue et on calculait des probabilités. La statistique fait le chemin inverse : la loi a un paramètre inconnu ($\theta$, $p$), et on ne voit que des données. L'**estimation** transforme les données en une bonne valeur approchée du paramètre.

Cette leçon couvre ce que demande la Série 5 : la moyenne empirique, les estimateurs sans biais, le risque quadratique, l'estimateur du maximum de vraisemblance (EMV), et comment choisir entre deux estimateurs.

### Échantillon, statistique, estimateur

Un **$n$-échantillon** est $X_1, \dots, X_n$ : des variables indépendantes de même loi que $X$ (i.i.d.). Un **estimateur** $T_n$ de $\theta$ est une formule calculée uniquement à partir de l'échantillon, comme $\bar X_n = \frac{1}{n}\sum_{i=1}^n X_i$ ou $\max(X_1, \dots, X_n)$. C'est une variable aléatoire.

### La moyenne empirique

Si $E(X) = m$ et $V(X) = \sigma^2$, alors par linéarité et indépendance :

$$
E(\bar X_n) = m, \qquad V(\bar X_n) = \frac{\sigma^2}{n}.
$$

L'espérance reste la même, la variance diminue comme $\frac{1}{n}$.

### Biais et risque quadratique

- **Biais** : $b(T_n) = E(T_n) - \theta$. $T_n$ est **sans biais** quand $E(T_n) = \theta$.
- **Risque quadratique** : $R(T_n) = E\big[(T_n - \theta)^2\big] = V(T_n) + b(T_n)^2$. Pour un estimateur sans biais, le risque est la variance.
- Entre deux estimateurs sans biais, préfère celui qui a la plus petite variance.

**Construire un estimateur sans biais.** Si $E(T) = a\,\theta$ avec $a$ connu, alors $\frac{T}{a}$ est sans biais. Série 5 : $E(\bar X_n) = \frac{3}{5}\theta$, donc $T_n = \frac{5}{3}\bar X_n$.

### Maximum de vraisemblance

La **vraisemblance** est la probabilité (ou la densité) des données observées, vue comme une fonction du paramètre :

$$
L(\theta) = \prod_{i=1}^n f_\theta(x_i)
$$

Pour une loi discrète, prends $\prod P_\theta(X = x_i)$ à la place.

L'EMV $\hat\theta_n$ est le $\theta$ qui rend $L$ le plus grand. Deux cas :

- **Cas régulier** (Bernoulli, exponentielle) : prends la log-vraisemblance $\ell = \ln L$, résous $\ell'(\theta) = 0$, vérifie $\ell'' < 0$.
- **Le support dépend de $\theta$** (densité nulle hors de $[0, \theta]$) : $L(\theta) = 0$ quand $\theta < \max x_i$, et $L$ décroît après. Le maximum est en $\hat\theta_n = \max(X_1, \dots, X_n)$, et $\ell' = 0$ n'a pas de solution.

### Loi du maximum

Pour $M = \max(X_1, \dots, X_n)$ d'un échantillon i.i.d. de fonction de répartition $F$ :

$$
\begin{aligned}
P(M \le t) &= P(X_1 \le t, \dots, X_n \le t) \\
&= F(t)^n \\
f_M(t) &= n\,F(t)^{n-1} f(t).
\end{aligned}
$$

### Exemple résolu : Série 5, exercice 0.2 (Bernoulli)

**Énoncé.** $X \sim \mathcal{B}(p)$, échantillon $X_1, \dots, X_n$. Montre que l'EMV est $\hat p_n = \bar X_n$. Étudie son biais et sa variance. Propose un estimateur sans biais de $p(1-p)$.

**Étape 1.** $P(X = x) = p^x(1-p)^{1-x}$ pour $x \in \{0, 1\}$. Avec $s = \sum x_i$ : $L(p) = p^{s}(1-p)^{n-s}$.

**Étape 2.** $\ell(p) = s\ln p + (n - s)\ln(1-p)$, et $\ell'(p) = \frac{s}{p} - \frac{n-s}{1-p}$.

**Étape 3.** $\ell'(p) = 0 \iff s(1-p) = (n-s)p \iff s = np \iff p = \frac{s}{n}$. Et $\ell''(p) = -\frac{s}{p^2} - \frac{n-s}{(1-p)^2} < 0$ : c'est un maximum. Donc $\hat p_n = \bar X_n$.

**Étape 4.** $E(\hat p_n) = p$ : sans biais. $V(\hat p_n) = \frac{p(1-p)}{n}$.

**Étape 5.** $n\bar X_n = \sum X_i \sim \mathcal{B}(n, p)$, donc $P(\hat p_n = \frac{k}{n}) = \binom{n}{k}p^k(1-p)^{n-k}$.

**Étape 6.** $E\big[\bar X_n(1 - \bar X_n)\big] = E(\bar X_n) - E(\bar X_n^2) = p - \left(\frac{p(1-p)}{n} + p^2\right) = \frac{n-1}{n}p(1-p)$. Donc $\bar X_n(1-\bar X_n)$ a un biais $-\frac{p(1-p)}{n}$. Et $\frac{n}{n-1}\bar X_n(1 - \bar X_n)$ est sans biais ($n \ge 2$).

**Vérifie le résultat.** Pour $n = 1$, $\bar X_1(1 - \bar X_1) = X_1(1-X_1) = 0$ toujours : il est bien biaisé, comme le dit la formule.

### Erreurs fréquentes

- **Oublier qu'un estimateur est aléatoire.** $E(\bar X_n)$ est un nombre ; $\bar X_n$ ne l'est pas.
- **Se tromper dans la division par $n$.** $V(\bar X_n) = \frac{V(X)}{n}$, pas $\frac{V(X)}{n^2}$ et pas $V(X)$.
- **Écrire $V(aT) = aV(T)$.** C'est $a^2V(T)$.
- **Résoudre $\ell' = 0$ quand le support dépend de $\theta$.** Il n'y a pas de solution : regarde $L$ elle-même, le max est $\max x_i$.
- **Oublier l'indicatrice dans la vraisemblance.** $\prod \mathbb{1}_{0 < x_i \le \theta} = \mathbb{1}_{\theta \ge \max x_i}$.
- **Comparer les risques d'estimateurs biaisés par leurs variances seules.** Risque $= V + b^2$.

### En une phrase

Un estimateur est une formule de l'échantillon, meilleur s'il est sans biais avec un petit risque $V + b^2$. L'EMV est le paramètre qui rend les données les plus probables : résous $\ell' = 0$, ou prends le maximum quand le support bouge avec $\theta$.

## Learn (beginner)

### Ce que tu sauras faire

- Calculer $E(\bar X_n)$ et $V(\bar X_n)$ à partir de $E(X)$ et $V(X)$.
- Dire si un estimateur est sans biais, et le corriger s'il ne l'est pas.
- Calculer un risque quadratique et choisir entre deux estimateurs.
- Trouver un estimateur du maximum de vraisemblance en quatre étapes.
- Trouver la densité de $\max(X_1, \dots, X_n)$ et son espérance.

### Étape 0 : les maths qu'il te faut ici

- $E(aX + b) = aE(X) + b$ et $V(aX + b) = a^2 V(X)$.
- Pour des variables indépendantes, $E(X_1 + \dots + X_n) = $ somme des espérances et $V(X_1 + \dots + X_n) = $ somme des variances.
- $\ln(a_1 \cdots a_n) = \ln a_1 + \dots + \ln a_n$, et $\ln(a^k) = k\ln a$.
- $(\ln p)' = \frac{1}{p}$ et $(\ln(1-p))' = -\frac{1}{1-p}$.
- $\int_0^\theta x^a\,dx = \frac{\theta^{a+1}}{a+1}$, même quand $a = \frac{1}{2}$ ou $a = \frac{3n}{2}$.

<details><summary>Essaie : V(X) = 4. Que vaut V(5X/3) ?</summary>

$\left(\frac{5}{3}\right)^2 \times 4 = \frac{25}{9} \times 4 = \frac{100}{9}$. Le facteur sort au carré.

</details>

### Étape 1 : deviner un paramètre à partir des données

Une usine fabrique des vis. La probabilité $p$ qu'une vis soit défectueuse est inconnue. Tu testes $n$ vis : $X_i = 1$ si la vis $i$ est défectueuse, 0 sinon. La valeur naturelle pour $p$ est la part de vis défectueuses, $\bar X_n = \frac{X_1 + \dots + X_n}{n}$.

Vocabulaire :

- L'**échantillon** $X_1, \dots, X_n$ : $n$ copies indépendantes de $X$.
- Un **estimateur** : une formule qui n'utilise que l'échantillon. $\bar X_n$ en est un ; $\max(X_1, \dots, X_n)$ en est un autre.
- Un estimateur est **aléatoire** : un autre lot de vis donne une autre valeur.

<details><summary>Essaie : 10 vis, 3 défectueuses. Que donne X̄₁₀ ?</summary>

$\frac{3}{10} = 0.3$. C'est l'estimation de $p$ pour ce lot.

</details>

### Étape 2 : la moyenne de l'échantillon

Méthode « $E(\bar X_n)$ et $V(\bar X_n)$ » :

1. Trouve $E(X)$ et $V(X)$ (à partir de la loi).
2. $E(\bar X_n) = \frac{1}{n}\big(E(X_1) + \dots + E(X_n)\big) = \frac{1}{n} \cdot n\,E(X) = E(X)$.
3. $V(\bar X_n) = \frac{1}{n^2}\big(V(X_1) + \dots + V(X_n)\big) = \frac{1}{n^2} \cdot n\,V(X) = \frac{V(X)}{n}$.

Le $\frac{1}{n}$ sort **au carré** dans la variance. C'est pour ça qu'il reste un $n$.

**Série 5, exercice 0.1.** On trouvera $E(X) = \frac{3}{5}\theta$ et $V(X) = \frac{12}{175}\theta^2$ (étape 7). Donc $E(\bar X_n) = \frac{3}{5}\theta$ et $V(\bar X_n) = \frac{12\theta^2}{175 n}$.

<details><summary>Essaie : Série 5, exercice 0.2. X ~ B(p). Donne E(X̄ₙ) et V(X̄ₙ).</summary>

$E(X) = p$ et $V(X) = p(1-p)$. Donc $E(\bar X_n) = p$ et $V(\bar X_n) = \frac{p(1-p)}{n}$.

</details>

### Étape 3 : le biais, et comment l'enlever

Un estimateur $T$ de $\theta$ vise bien quand, en moyenne, il tombe sur $\theta$ : $E(T) = \theta$. On dit qu'il est **sans biais**. Sinon, le **biais** est $b(T) = E(T) - \theta$.

Imagine un joueur de fléchettes. Sans biais veut dire que les fléchettes sont centrées sur la cible. La variance dit à quel point elles sont dispersées.

Méthode « rendre sans biais » :

1. Calcule $E(T)$. Tu obtiens quelque chose comme $a\theta$, avec $a$ un nombre connu.
2. Divise : $T' = \frac{T}{a}$. Alors $E(T') = \frac{a\theta}{a} = \theta$.

**Série 5, exercice 0.1, question 4.** $E(\bar X_n) = \frac{3}{5}\theta$, donc $a = \frac{3}{5}$ et $T_n = \frac{5}{3}\bar X_n$ est sans biais.

<details><summary>Essaie : E(T) = 3n/(3n+2) · θ. Quel multiple de T est sans biais ?</summary>

$\frac{3n+2}{3n}T$. Son espérance vaut $\frac{3n+2}{3n} \cdot \frac{3n}{3n+2}\theta = \theta$.

</details>

### Étape 4 : le risque quadratique

Le **risque quadratique** mesure à quelle distance $T$ tombe de $\theta$, en moyenne, en distance au carré :

$$
R(T) = E\big[(T - \theta)^2\big] = V(T) + b(T)^2.
$$

Pour un $T$ sans biais, $b = 0$, donc le risque est juste $V(T)$.

**Série 5, exercice 0.1.** $T_n = \frac{5}{3}\bar X_n$ est sans biais, donc

$$
\begin{aligned}
R(T_n) &= V(T_n) \\
&= \left(\frac{5}{3}\right)^2 V(\bar X_n) \\
&= \frac{25}{9} \cdot \frac{12\theta^2}{175\,n} \\
&= \frac{300\,\theta^2}{1575\,n} \\
&= \frac{4\theta^2}{21\,n}.
\end{aligned}
$$

Pour simplifier $\frac{300}{1575}$ : les deux se divisent par 75, ce qui donne $\frac{4}{21}$.

<details><summary>Essaie : deux estimateurs sans biais ont pour variances 4θ²/(21n) et 4θ²/(3n(3n+4)). Lequel est meilleur pour n = 5 ?</summary>

$\frac{4}{105} \approx 0.038$ contre $\frac{4}{15 \times 19} = \frac{4}{285} \approx 0.014$. Le second a le plus petit risque : choisis-le.

</details>

### Étape 5 : le maximum de vraisemblance, l'idée

Tu as lancé une pièce 10 fois et vu 7 piles. Quel $p$ rend « 7 piles sur 10 » le plus probable ? Avec $p = 0.1$, c'est très peu probable. Avec $p = 0.7$, c'est assez probable. L'**estimateur du maximum de vraisemblance** choisit le $p$ qui rend ce que tu as vu le plus probable.

La **vraisemblance** $L(\theta)$ est la probabilité des données, avec les données fixées et $\theta$ qui bouge. Pour des données indépendantes, c'est un produit :

$$
L(\theta) = f_\theta(x_1) \times f_\theta(x_2) \times \dots \times f_\theta(x_n).
$$

Un produit est dur à dériver. $\ln$ le transforme en somme, et garde le même maximum. Donc on travaille avec la log-vraisemblance $\ell(\theta) = \ln L(\theta)$.

Méthode « EMV en 4 étapes » :

1. Écris $L(\theta) = \prod_{i=1}^n f_\theta(x_i)$, en gardant les indicatrices.
2. Si les indicatrices contiennent $\theta$, regarde-les d'abord (étape 7). Sinon, prends $\ell = \ln L$.
3. Dérive en $\theta$ et résous $\ell'(\theta) = 0$.
4. Vérifie que c'est un maximum ($\ell'' < 0$, ou $\ell'$ passe de $+$ à $-$). Écris la réponse avec des majuscules $X_i$.

<details><summary>Essaie : pourquoi peut-on maximiser ln L au lieu de L ?</summary>

$\ln$ est croissante : si $L(a) > L(b)$, alors $\ln L(a) > \ln L(b)$. Donc les deux atteignent leur maximum au même $\theta$.

</details>

### Étape 6 : l'EMV pour Bernoulli, ligne par ligne

**Série 5, exercice 0.2.** $X$ vaut 1 avec la probabilité $p$ et 0 avec la probabilité $1 - p$.

1. Une seule formule pour les deux valeurs : $P(X = x) = p^x(1-p)^{1-x}$. Vérifie : $x = 1$ donne $p$, $x = 0$ donne $1 - p$.
2. $L(p) = \prod_{i=1}^n p^{x_i}(1-p)^{1-x_i} = p^{x_1 + \dots + x_n}(1-p)^{n - (x_1 + \dots + x_n)}$. Pose $s = x_1 + \dots + x_n$ : $L(p) = p^s(1-p)^{n-s}$.
3. $\ell(p) = s\ln p + (n-s)\ln(1-p)$.
4. $\ell'(p) = \frac{s}{p} - \frac{n-s}{1-p}$.
5. $\ell'(p) = 0$ : multiplie par $p(1-p)$ : $s(1-p) - (n-s)p = 0$, donc $s - sp - np + sp = 0$, donc $s = np$, donc $p = \frac{s}{n}$.
6. $\ell''(p) = -\frac{s}{p^2} - \frac{n-s}{(1-p)^2} < 0$ : un maximum.
7. Donc $\hat p_n = \frac{X_1 + \dots + X_n}{n} = \bar X_n$.

Ensuite, $E(\hat p_n) = p$ : l'EMV est sans biais, et $V(\hat p_n) = \frac{p(1-p)}{n}$.

Question 5 : $n\hat p_n = X_1 + \dots + X_n$ compte les succès en $n$ essais indépendants. Il suit donc $\mathcal{B}(n, p)$. D'où $P(\hat p_n = \frac{k}{n}) = P(n\hat p_n = k) = \binom{n}{k}p^k(1-p)^{n-k}$.

<details><summary>Essaie : 10 vis, 3 défectueuses. Quel est l'EMV de p ?</summary>

$\hat p = \frac{3}{10}$. La part que tu as observée.

</details>

### Étape 7 : quand le support bouge avec θ

**Série 5, exercice 0.1.** $F_\theta(x) = \left(\frac{x}{\theta}\right)^{3/2}$ sur $]0, \theta]$.

**La densité (question 1).** Dérive $F$ : $\left(\frac{x^{3/2}}{\theta^{3/2}}\right)' = \frac{1}{\theta^{3/2}} \cdot \frac{3}{2}x^{1/2} = \frac{3}{2}\theta^{-3/2}\sqrt{x}$ sur $]0, \theta]$, et 0 ailleurs.

**Les moments (question 2).**

- $E(X) = \int_0^\theta x \cdot \frac{3}{2}\theta^{-3/2}x^{1/2}\,dx = \frac{3}{2}\theta^{-3/2}\int_0^\theta x^{3/2}\,dx = \frac{3}{2}\theta^{-3/2} \cdot \frac{\theta^{5/2}}{5/2} = \frac{3}{2} \cdot \frac{2}{5}\theta = \frac{3}{5}\theta$.
- $E(X^2) = \frac{3}{2}\theta^{-3/2}\int_0^\theta x^{5/2}\,dx = \frac{3}{2}\theta^{-3/2} \cdot \frac{\theta^{7/2}}{7/2} = \frac{3}{7}\theta^2$.
- $V(X) = \frac{3}{7}\theta^2 - \frac{9}{25}\theta^2 = \frac{75 - 63}{175}\theta^2 = \frac{12}{175}\theta^2$.

**La vraisemblance (question 5).** Chaque facteur vaut $\frac{3}{2}\theta^{-3/2}\sqrt{x_i}\,\mathbb{1}_{0 < x_i \le \theta}$. Les $n$ indicatrices valent toutes 1 exactement quand chaque $x_i \le \theta$, c'est-à-dire quand $\theta \ge \max x_i$. Donc

$$
L(\theta) = \left(\tfrac{3}{2}\right)^n \sqrt{x_1 \cdots x_n}\;\theta^{-3n/2}\;\mathbb{1}_{\theta \ge \max x_i}.
$$

Maintenant, lis-la comme un graphique :

- Pour $\theta < \max x_i$ : $L(\theta) = 0$. Impossible : une donnée serait au-dessus de $\theta$.
- Pour $\theta \ge \max x_i$ : $L(\theta)$ est une constante fois $\theta^{-3n/2}$, qui **décroît** quand $\theta$ grandit.

Donc la plus grande valeur est pile au saut : $\hat\theta_n = \max(X_1, \dots, X_n)$. Résoudre $\ell'(\theta) = 0$ échoue ici : $-\frac{3n}{2\theta} = 0$ n'a pas de solution.

<details><summary>Essaie : données 0,4 ; 1,7 ; 1,1. Quel est l'EMV de θ ?</summary>

$\max = 1.7$. Tout $\theta < 1.7$ est impossible, et au-dessus de 1,7 la vraisemblance ne fait que baisser.

</details>

### Étape 8 : la loi du maximum

$\max(X_1, \dots, X_n) \le t$ veut dire que **chaque** $X_i \le t$. Par indépendance :

$$
\begin{aligned}
F_{\hat\theta_n}(t) &= F(t)^n \\
&= \left(\frac{t}{\theta}\right)^{3n/2} \text{ sur } [0, \theta].
\end{aligned}
$$

Dérive (question 6) : $f_{\hat\theta_n}(t) = \frac{3n}{2}\,\frac{t^{3n/2 - 1}}{\theta^{3n/2}}$ sur $[0, \theta]$, et 0 ailleurs.

Les moments (question 7), avec la règle des puissances :

- $E(\hat\theta_n) = \frac{3n}{2\theta^{3n/2}}\int_0^\theta t^{3n/2}\,dt = \frac{3n}{2\theta^{3n/2}} \cdot \frac{\theta^{3n/2+1}}{3n/2 + 1} = \frac{3n/2}{(3n+2)/2}\theta = \frac{3n}{3n+2}\theta$.
- $E(\hat\theta_n^2) = \frac{3n/2}{3n/2 + 2}\theta^2 = \frac{3n}{3n+4}\theta^2$.
- $V(\hat\theta_n) = \frac{3n}{3n+4}\theta^2 - \frac{9n^2}{(3n+2)^2}\theta^2 = \frac{12n}{(3n+4)(3n+2)^2}\theta^2$.

La dernière ligne : mets au même dénominateur. Le numérateur vaut $3n(3n+2)^2 - 9n^2(3n+4) = 27n^3 + 36n^2 + 12n - 27n^3 - 36n^2 = 12n$.

$E(\hat\theta_n) < \theta$ : le maximum est biaisé vers le bas (il ne dépasse jamais $\theta$). Corrige-le (étape 3) : $T'_n = \frac{3n+2}{3n}\hat\theta_n$ est sans biais.

**Question 8.** $V(T'_n) = \left(\frac{3n+2}{3n}\right)^2 \cdot \frac{12n\,\theta^2}{(3n+4)(3n+2)^2} = \frac{12n\,\theta^2}{9n^2(3n+4)} = \frac{4\,\theta^2}{3n(3n+4)}$.

**Lequel choisir ?** Les deux sont sans biais, donc compare les variances : $\frac{4}{3n(3n+4)}$ contre $\frac{4}{21n}$. La première est plus petite exactement quand $3(3n+4) > 21$. C'est-à-dire $3n + 4 > 7$, donc $n > 1$. Donc $T'_n$ gagne pour tout $n \ge 2$ (égalité en $n = 1$). Choisis $T'_n$.

<details><summary>Essaie : pourquoi max(Xᵢ) ≤ t donne-t-il un produit de probabilités ?</summary>

Le max est sous $t$ seulement si chaque $X_i$ est sous $t$. Ces $n$ événements sont indépendants. Donc la probabilité vaut $P(X_1 \le t) \times \dots \times P(X_n \le t) = F(t)^n$.

</details>

### Méthode pour l'examen : est-il sans biais, et quel est son risque ?

1. Écris $T$ avec l'échantillon ($\bar X_n$, $\max$, un multiple).
2. $E(T)$ : la linéarité pour une moyenne ; la densité du max pour un max.
3. $E(T) = \theta$ ? Sans biais. Sinon, biais $= E(T) - \theta$, et divise par le facteur pour corriger.
4. $V(T)$ : sors les constantes **au carré** ; $V(\bar X_n) = \frac{V(X)}{n}$.
5. Risque $= V(T) + b^2$. Choisis le plus petit risque.

### Méthode pour l'examen : l'EMV

1. $L(\theta) = \prod f_\theta(x_i)$ avec les indicatrices.
2. Les indicatrices dépendent de $\theta$ ? Alors $L = 0$ sous $\max x_i$ et décroissante au-dessus : $\hat\theta = \max X_i$.
3. Sinon, $\ell = \ln L$, une somme. Dérive, égale à 0, résous.
4. Vérifie le signe de $\ell''$. Remplace $x_i$ par $X_i$.

### Exercice type examen, résolu lentement

**Exercice.** $X \sim \mathcal{E}(\lambda)$ avec $\lambda > 0$ inconnu, échantillon $X_1, \dots, X_n$. (1) Trouve l'EMV de $\lambda$. (2) $\bar X_n$ est-il un estimateur sans biais de $\frac{1}{\lambda}$ ? Donne son risque.

**Question 1.**

1. $f_\lambda(x) = \lambda e^{-\lambda x}$ pour $x > 0$. L'indicatrice $x > 0$ ne contient pas $\lambda$.
2. $L(\lambda) = \lambda^n e^{-\lambda(x_1 + \dots + x_n)}$, donc avec $s = \sum x_i$ : $\ell(\lambda) = n\ln\lambda - \lambda s$.
3. $\ell'(\lambda) = \frac{n}{\lambda} - s = 0 \iff \lambda = \frac{n}{s}$.
4. $\ell''(\lambda) = -\frac{n}{\lambda^2} < 0$ : un maximum. Donc $\hat\lambda_n = \frac{n}{X_1 + \dots + X_n} = \frac{1}{\bar X_n}$.

**Question 2.** $E(\bar X_n) = E(X) = \frac{1}{\lambda}$ : sans biais pour $\frac{1}{\lambda}$. Son risque est sa variance : $\frac{V(X)}{n} = \frac{1}{n\lambda^2}$.

### À retenir

- $E(\bar X_n) = E(X)$, $V(\bar X_n) = \frac{V(X)}{n}$.
- Sans biais : $E(T) = \theta$. Si $E(T) = a\theta$, prends $\frac{T}{a}$.
- Risque $= V(T) + b(T)^2$ ; pour des estimateurs sans biais, compare les variances.
- EMV : $L = \prod f(x_i)$, $\ell = \ln L$, $\ell' = 0$, vérifie $\ell'' < 0$.
- Support $[0, \theta]$ : l'EMV est $\max X_i$ ; sa loi est $F(t)^n$.

## Key points

- Un estimateur est une statistique de l'échantillon $X_1, \dots, X_n$ (i.i.d.) ; il est aléatoire.
- $E(\bar X_n) = m$ et $V(\bar X_n) = \frac{\sigma^2}{n}$.
- Biais $b = E(T) - \theta$ ; sans biais quand $b = 0$ ; $E(T) = a\theta \Rightarrow \frac{T}{a}$ est sans biais.
- Risque quadratique $R(T) = E[(T-\theta)^2] = V(T) + b^2$.
- EMV : maximise $L(\theta) = \prod f_\theta(x_i)$, en général via $\ell = \ln L$ et $\ell' = 0$.
- Quand le support est $[0,\theta]$, l'EMV est $\max X_i$ ; $F_{\max}(t) = F(t)^n$.
- Bernoulli : $\hat p_n = \bar X_n$, sans biais, $V = \frac{p(1-p)}{n}$ ; $\frac{n}{n-1}\bar X_n(1 - \bar X_n)$ est sans biais pour $p(1-p)$.

## Cards

Q: $E(\bar X_n)$ et $V(\bar X_n)$ pour un échantillon i.i.d. ?
A: $E(X)$ et $\frac{V(X)}{n}$

Q: Quand un estimateur $T$ de $\theta$ est-il sans biais ?
A: Quand $E(T) = \theta$

Q: Risque quadratique de $T$ ?
A: $E[(T - \theta)^2] = V(T) + (E(T) - \theta)^2$

Q: $E(T) = a\theta$ avec $a$ connu. Un estimateur sans biais ?
A: $\frac{T}{a}$

Q: Les quatre étapes de l'EMV ?
A: Écrire $L = \prod f(x_i)$ ; prendre $\ell = \ln L$ ; résoudre $\ell' = 0$ ; vérifier $\ell'' < 0$

Q: EMV de $\theta$ quand la densité est nulle hors de $[0, \theta]$ et décroissante en $\theta$ ?
A: $\max(X_1, \dots, X_n)$ : $L = 0$ en dessous et décroissante au-dessus

Q: Fonction de répartition de $\max(X_1, \dots, X_n)$ ?
A: $F(t)^n$

Q: EMV de $p$ pour un échantillon de Bernoulli ?
A: $\hat p_n = \bar X_n$ (sans biais, variance $\frac{p(1-p)}{n}$)

## Quiz

### $V(X) = 9$ et n = 3. Que vaut $V(\bar X_3)$ ?
- [ ] 9
- [x] 3
- [ ] 1
> $\frac{V(X)}{n} = \frac{9}{3}$.

### $E(T) = \frac{3}{5}\theta$. Quel estimateur est sans biais ?
- [x] $\frac{5}{3}T$
- [ ] $\frac{3}{5}T$
- [ ] $T + \frac{2}{5}$
> Divise par le facteur $\frac{3}{5}$.

### Données 2,1 ; 0,7 ; 3,4, issues d'une densité nulle hors de $[0,\theta]$ et décroissante en θ. L'EMV de θ est...
- [ ] 2,07 (la moyenne)
- [x] 3,4
- [ ] 0,7
> La vraisemblance est nulle sous le maximum des données et décroît au-dessus.

### Deux estimateurs sans biais : variances $\frac{4}{21n}\theta^2$ et $\frac{4}{3n(3n+4)}\theta^2$. Pour n ≥ 2, le meilleur est...
- [ ] le premier
- [x] le second
- [ ] ils sont égaux
> $3n(3n+4) > 21n$ dès que $n \ge 2$.

## Practice

1. (Série 5, exercice 0.1, question 4) Donne $T_n$ et son risque quadratique.
   <details><summary>Solution</summary>

   $T_n = \frac{5}{3}\bar X_n$, sans biais car $E(\bar X_n) = \frac{3}{5}\theta$. Risque $= V(T_n) = \frac{25}{9} \cdot \frac{12\theta^2}{175n} = \frac{4\theta^2}{21n}$.

   </details>
2. (Série 5, exercice 0.2, question 6) Montre que $\bar X_n(1 - \bar X_n)$ est biaisé et corrige-le.
   <details><summary>Solution</summary>

   $E(\bar X_n^2) = V(\bar X_n) + E(\bar X_n)^2 = \frac{p(1-p)}{n} + p^2$. Donc $E[\bar X_n(1-\bar X_n)] = p - p^2 - \frac{p(1-p)}{n} = \frac{n-1}{n}p(1-p)$. Biais $-\frac{p(1-p)}{n}$. Sans biais : $\frac{n}{n-1}\bar X_n(1 - \bar X_n)$, pour $n \ge 2$.

   </details>
3. $X$ suit la loi uniforme sur $[0, \theta]$. Trouve un estimateur sans biais de $\theta$ construit sur $\bar X_n$, et son risque.
   <details><summary>Solution</summary>

   $E(X) = \frac{\theta}{2}$ et $V(X) = \frac{\theta^2}{12}$. $T = 2\bar X_n$ est sans biais, de risque $4 \cdot \frac{\theta^2}{12n} = \frac{\theta^2}{3n}$.

   </details>
4. Même loi uniforme : donne la loi de $M = \max X_i$ et $E(M)$.
   <details><summary>Solution</summary>

   $F_M(t) = \left(\frac{t}{\theta}\right)^n$ sur $[0,\theta]$, donc $f_M(t) = \frac{n t^{n-1}}{\theta^n}$. $E(M) = \frac{n}{\theta^n}\cdot\frac{\theta^{n+1}}{n+1} = \frac{n}{n+1}\theta$. Donc $\frac{n+1}{n}M$ est sans biais.

   </details>
5. $X$ a pour densité $\theta x^{\theta - 1}$ sur $]0, 1[$ avec $\theta > 0$. Trouve l'EMV de θ.
   <details><summary>Solution</summary>

   $\ell(\theta) = n\ln\theta + (\theta - 1)\sum \ln x_i$. $\ell'(\theta) = \frac{n}{\theta} + \sum\ln x_i = 0$ donne $\hat\theta = -\frac{n}{\sum \ln X_i}$ (positif, car chaque $\ln X_i < 0$). $\ell'' = -\frac{n}{\theta^2} < 0$.

   </details>
