---
id: random-vectors
title: Couples de variables aléatoires
lang: fr
---

## Learn

Une seule variable aléatoire ne suffit pas toujours. Un couple $(X, Y)$ permet de poser des questions qui relient deux nombres : $P(X > Y)$, la loi de $X + Y$, ou si elles varient ensemble.

C'est le chapitre qui pèse le plus aux examens. Il a rempli les deux exercices du DS 2026, l'exercice 1 de l'examen principal 2025 et l'exercice 3 du DS 2025. Presque toutes les questions partent d'un seul objet : le tableau du couple.

### La loi du couple

Un **couple aléatoire** est $\omega \mapsto (X(\omega), Y(\omega))$. Sa **loi** (loi du couple, ou loi conjointe) est donnée par :

$$
P(X = i, Y = j) \quad \text{pour tous } i \in X(\Omega),\ j \in Y(\Omega)
$$

On la met dans un tableau : les lignes pour $X$, les colonnes pour $Y$. La somme de toutes les cases vaut 1.

### Les lois marginales

Les lois de $X$ seule et de $Y$ seule sont les **lois marginales**. On additionne le long d'une ligne ou d'une colonne :

$$
P(X = i) = \sum_{j} P(X = i, Y = j), \qquad P(Y = j) = \sum_{i} P(X = i, Y = j)
$$

Cela marche parce que les événements $\{Y = j\}$ forment un système complet de $\Omega$.

La loi du couple donne les marginales, mais **pas l'inverse**. Lance un dé bleu $X$ et un dé rouge $Y$, et pose $Z = 7 - X$. $Y$ et $Z$ ont la même loi, pourtant $P(X = 6, Y = 2) = \frac{1}{36}$ alors que $P(X = 6, Z = 2) = 0$.

### Exemple complet (du cours)

Une urne contient 7 boules : 2 bleues, 3 blanches, 2 rouges. On en tire 3 à la fois. $X$ = nombre de bleues, $Y$ = nombre de blanches.

Il y a $C_7^3 = 35$ tirages équiprobables. On choisit $i$ bleues, $j$ blanches et le reste en rouges :

$$
P(X = i, Y = j) = \frac{C_2^i \, C_3^j \, C_2^{3-i-j}}{35}
$$

| | $Y=0$ | $Y=1$ | $Y=2$ | $Y=3$ | $P(X=i)$ |
| --- | --- | --- | --- | --- | --- |
| $X=0$ | 0 | $\frac{3}{35}$ | $\frac{6}{35}$ | $\frac{1}{35}$ | $\frac{10}{35}$ |
| $X=1$ | $\frac{2}{35}$ | $\frac{12}{35}$ | $\frac{6}{35}$ | 0 | $\frac{20}{35}$ |
| $X=2$ | $\frac{2}{35}$ | $\frac{3}{35}$ | 0 | 0 | $\frac{5}{35}$ |
| $P(Y=j)$ | $\frac{4}{35}$ | $\frac{18}{35}$ | $\frac{12}{35}$ | $\frac{1}{35}$ | 1 |

On lit maintenant les réponses dans le tableau :

- $P(X > Y)$ : cases (1,0), (2,0), (2,1), donc $\frac{7}{35}$.
- $P(X = Y)$ : la diagonale, donc $\frac{12}{35}$.
- Exactement 2 rouges veut dire $X + Y = 1$ : cases (0,1), (1,0), donc $\frac{5}{35}$.

### Variables aléatoires indépendantes

$X$ et $Y$ sont **indépendantes** quand $P(X \in A, Y \in B) = P(X \in A)\, P(Y \in B)$ pour tous ensembles $A, B$. Pour des variables discrètes, cela revient à :

$$
P(X = i, Y = j) = P(X = i)\, P(Y = j) \quad \text{pour chaque case}
$$

Le tableau est donc le produit de ses marges. Une seule case qui ne marche pas suffit à prouver la dépendance. Dans le tableau de l'urne, $P(X = 0, Y = 0) = 0$ mais $\frac{10}{35} \cdot \frac{4}{35} \neq 0$.

Une case nulle dont la ligne et la colonne ont des totaux non nuls prouve toujours la dépendance. Cherche-la en premier : c'est la réponse la plus rapide à l'examen.

Si $X$ et $Y$ sont indépendantes, alors $f(X)$ et $g(Y)$ le sont aussi.

<details><summary>Vérifie-toi : dans le tableau de l'urne, que vaut P(Y = 1) ?</summary>

On additionne la colonne : $\frac{3 + 12 + 3}{35} = \frac{18}{35}$.

</details>

### Loi conditionnelle de X sachant Y = y

Parfois on connaît la valeur de $Y$ et on se demande ce que cela dit sur $X$. La **loi conditionnelle de $X$ sachant $Y = y$** est :

$$
P(X = i \mid Y = y) = \frac{P(X = i, Y = y)}{P(Y = y)}
$$

Dans le tableau, on garde seulement la colonne $Y = y$ et on la divise par son total. Les nouveaux nombres font 1 au total : ils forment une loi.

Sa moyenne est l'**espérance conditionnelle** :

$$
E(X \mid Y = y) = \sum_i i \; P(X = i \mid Y = y)
$$

Dans l'urne, la colonne $Y = 1$ vaut $3, 12, 3$ sur 35, de total 18. Sachant qu'il y a une blanche, $X$ prend 0, 1, 2 avec les probabilités $\frac{3}{18} = \frac{1}{6}$, $\frac{12}{18} = \frac{2}{3}$ et $\frac{1}{6}$. Donc $E(X \mid Y = 1) = 0 + \frac{2}{3} + 2 \cdot \frac{1}{6} = 1$.

### La covariance à partir du tableau

La covariance dit si $X$ et $Y$ ont tendance à varier ensemble. On calcule $E(XY)$ case par case, puis on soustrait :

$$
E(XY) = \sum_{i,j} i \, j \; P(X = i, Y = j), \qquad \mathrm{Cov}(X, Y) = E(XY) - E(X)\,E(Y)
$$

Une case où $i = 0$ ou $j = 0$ n'ajoute rien à $E(XY)$ : tu peux la sauter.

Dans l'urne, $E(X) = \frac{20 + 2 \cdot 5}{35} = \frac{6}{7}$ et $E(Y) = \frac{18 + 2 \cdot 12 + 3 \cdot 1}{35} = \frac{9}{7}$. Les cases utiles donnent $E(XY) = \frac{12 + 2 \cdot 6 + 2 \cdot 3}{35} = \frac{6}{7}$. Donc :

$$
\mathrm{Cov}(X, Y) = \frac{6}{7} - \frac{6}{7} \cdot \frac{9}{7} = -\frac{12}{49}
$$

Elle est négative : plus il y a de bleues, moins il reste de place pour les blanches.

Deux faits que les examens testent sans arrêt :

- Indépendantes entraîne $\mathrm{Cov}(X, Y) = 0$. **La réciproque est fausse.** À l'examen 2025, $S = X + Y$ et $T = X - Y$ avaient une covariance nulle et étaient pourtant dépendantes.
- $V(X + Y) = V(X) + V(Y) + 2\,\mathrm{Cov}(X, Y)$. Le terme de covariance ne disparaît que s'il vaut 0.

<details><summary>Vérifie-toi : Cov(X, Y) = 0. Peux-tu dire que X et Y sont indépendantes ?</summary>

Non. Une covariance nulle dit seulement qu'il n'y a pas de tendance linéaire. Pour prouver l'indépendance, il faut vérifier toutes les cases. Pour prouver la dépendance, une seule mauvaise case suffit.

</details>

### Une nouvelle variable à partir du couple

Les examens construisent souvent une nouvelle variable : $X + Y$, $X - Y$, $XY$, $\min(X, Y)$. La méthode est toujours la même. On écrit la nouvelle valeur dans chaque case, puis on additionne les cases qui ont la même valeur.

Pour une somme, il y a une formule :

$$
P(X + Y = k) = \sum_{i} P(X = i, Y = k - i)
$$

**Exercice important (du cours).** $X \sim \mathcal{P}(\lambda_1)$, $Y \sim \mathcal{P}(\lambda_2)$, indépendantes. Alors :

$$
P(X + Y = k) = \sum_{i=0}^{k} e^{-\lambda_1}\frac{\lambda_1^i}{i!}\, e^{-\lambda_2}\frac{\lambda_2^{k-i}}{(k-i)!} = \frac{e^{-(\lambda_1+\lambda_2)}}{k!} \sum_{i=0}^{k} C_k^i \lambda_1^i \lambda_2^{k-i}
$$

La somme vaut $(\lambda_1 + \lambda_2)^k$ par la formule du binôme. Donc $X + Y \sim \mathcal{P}(\lambda_1 + \lambda_2)$.

### Deux variables indépendantes de même loi

Cette situation est revenue au DS 2025 et au DS 2026. $X$ et $Z$ sont indépendantes et ont la même loi.

**Valeurs égales.** On découpe selon la valeur commune $k$, puis on utilise l'indépendance :

$$
P(X = Z) = \sum_{k} P(X = k)\, P(Z = k) = \sum_k P(X = k)^2
$$

**Qui est le plus grand.** $X > Z$ et $X < Z$ ont la même probabilité, car échanger les noms ne change rien. Les trois cas $X > Z$, $X < Z$, $X = Z$ couvrent tout, donc :

$$
P(X > Z) = P(X < Z) = \frac{1 - P(X = Z)}{2}
$$

**Le minimum.** $\min(X, Z) > k$ veut dire que les deux sont au-dessus de $k$ :

$$
P(\min(X, Z) > k) = P(X > k)\, P(Z > k)
$$

Pour deux lois géométriques $\mathcal{G}(p)$, avec $q = 1 - p$, cela donne $P(X = Z) = \frac{p}{2 - p}$ et $P(\min > k) = q^{2k}$. Le minimum est donc encore géométrique, de paramètre $1 - q^2$.

<details><summary>Vérifie-toi : X et Z sont indépendantes, toutes deux uniformes sur {1, 2, 3, 4}. Que vaut P(X = Z) ? Et P(X > Z) ?</summary>

$P(X = Z) = 4 \times \left(\frac{1}{4}\right)^2 = \frac{1}{4}$. Puis $P(X > Z) = \frac{1 - \frac{1}{4}}{2} = \frac{3}{8}$.

</details>

### Exemple résolu : le DS 2026, exercice 1

**Énoncé.** $X(\Omega) = \{-2, 0, 1\}$, $Y(\Omega) = \{-1, 1, 2\}$, avec cette loi conjointe :

| X / Y | $y = -1$ | $y = 1$ | $y = 2$ |
| --- | --- | --- | --- |
| $x = -2$ | 0.2 | 0.2 | 0.05 |
| $x = 0$ | 0.1 | 0.1 | 0.05 |
| $x = 1$ | 0.2 | 0 | 0.1 |

Trouve les marginales et dis si $X$ et $Y$ sont indépendantes. Trouve la loi de $X$ sachant $Y = 1$, puis $E(X \mid Y = 1)$ et $\mathrm{Cov}(X, Y)$. Termine par la loi, l'espérance et la variance de $Z = X + Y$.

**Étape 1 : marginales.** Les lignes donnent $X$ : 0.45, 0.25, 0.3. Les colonnes donnent $Y$ : 0.5, 0.3, 0.2.

**Étape 2 : indépendance.** La case $(1, 1)$ vaut 0, mais $0.3 \times 0.3 = 0.09$. Donc $X$ et $Y$ ne sont pas indépendantes.

**Étape 3 : loi conditionnelle.** On divise la colonne $y = 1$ par 0.3 : $\frac{2}{3}$, $\frac{1}{3}$, 0. Donc $E(X \mid Y = 1) = -2 \cdot \frac{2}{3} + 0 + 0 = -\frac{4}{3}$.

**Étape 4 : covariance.** $E(X) = -0.9 + 0.3 = -0.6$ et $E(Y) = -0.5 + 0.3 + 0.4 = 0.2$. La ligne $x = 0$ n'ajoute rien à $E(XY)$ :

$$
E(XY) = 0.4 - 0.4 - 0.2 - 0.2 + 0.2 = -0.2
$$

Donc $\mathrm{Cov}(X, Y) = -0.2 - (-0.6)(0.2) = -0.08$.

**Étape 5 : loi de Z.** On écrit $x + y$ dans chaque case et on regroupe les sommes égales :

| $z$ | $-3$ | $-1$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- |
| $P(Z = z)$ | 0.2 | 0.3 | 0.25 | 0.1 | 0.05 | 0.1 |

$E(Z) = -0.6 + 0.2 = -0.4$. $E(Z^2) = 1.8 + 0.3 + 0.1 + 0.2 + 0.9 = 3.3$, donc $V(Z) = 3.3 - 0.16 = 3.14$.

**Vérifie le résultat.** La loi de $Z$ fait bien 1 au total. Et $V(X) + V(Y) + 2\,\mathrm{Cov}(X, Y) = 1.74 + 1.56 - 0.16 = 3.14$, la même valeur.

### Erreurs fréquentes

- **Multiplier les marginales pour construire le tableau.** C'est permis seulement si l'énoncé dit que les variables sont indépendantes.
- **Dire « indépendantes » après avoir vérifié une seule case.** Il faut toutes les cases. Une seule case fausse prouve la dépendance.
- **Conclure « indépendantes » parce que la covariance est nulle.** Une covariance nulle ne prouve pas l'indépendance.
- **Diviser par tout le tableau pour une loi conditionnelle.** On divise par le total de la colonne gardée, $P(Y = y)$.
- **Oublier $2\,\mathrm{Cov}$ dans $V(X + Y)$.** On ne l'enlève que si les variables sont indépendantes ou si la covariance est nulle.
- **Oublier des cases en listant les valeurs de $X + Y$.** Écris la somme dans chaque case, puis regroupe.

### En une phrase

Le tableau du couple contient tout : ses bords donnent chaque variable seule, une colonne divisée par son total donne une loi conditionnelle, et $E(XY) - E(X)E(Y)$ donne la covariance.

## Learn (beginner)

### Ce que tu sauras faire

- Construire le tableau d'un couple à partir d'une expérience.
- Trouver la loi de $X$ seule et de $Y$ seule à partir du tableau.
- Dire si $X$ et $Y$ sont indépendantes, avec une preuve d'une ligne.
- Trouver une loi conditionnelle, une espérance conditionnelle et la covariance.
- Trouver la loi d'une nouvelle variable comme $X + Y$, et comparer deux variables indépendantes avec $P(X = Z)$ et $P(X > Z)$.

### Étape 0 : les maths qu'il te faut ici

- Additionner des fractions de même dénominateur : $\frac{1}{8} + \frac{1}{8} + \frac{1}{8} = \frac{3}{8}$.
- Multiplier des fractions : haut fois haut, bas fois bas. $\frac{3}{8} \times \frac{3}{8} = \frac{9}{64}$.
- Pour comparer $\frac{1}{8}$ et $\frac{9}{64}$, mets-les sur le même dénominateur : $\frac{1}{8} = \frac{8}{64}$.
- $\sum_x x\,P(X = x)$ veut dire : multiplie chaque valeur par sa probabilité, puis additionne.

<details><summary>Essaie : est-ce que 2/8 × 2/8 vaut 1/16 ?</summary>

Oui : $\frac{4}{64} = \frac{1}{16}$.

</details>

### Étape 1 : deux nombres pour une expérience

Tire 3 boules d'une urne avec des boules bleues, blanches et rouges. Tu peux compter deux choses à la fois : $X$ = boules bleues, $Y$ = boules blanches.

Le couple $(X, Y)$ est un **couple aléatoire**. Sa loi est un tableau, comme une table de multiplication où chaque case contient une probabilité. Ce tableau s'appelle la **loi du couple**.

<details><summary>Essaie : tu lances un dé. X = le nombre obtenu, Y = 1 s'il est pair et 0 sinon. Est-ce que (X, Y) est un couple aléatoire ?</summary>

Oui. Une seule expérience, deux nombres lus sur le même résultat. Par exemple, un 4 donne $(4, 1)$.

</details>

### Étape 2 : remplir le tableau

L'urne a 2 bleues, 3 blanches et 2 rouges. Choisir 3 boules parmi 7 donne $C_7^3 = 35$ tirages, tous équiprobables.

Pour avoir 1 bleue et 1 blanche, il faut aussi 1 rouge. On compte les façons pour chaque couleur et on multiplie : $C_2^1 \times C_3^1 \times C_2^1 = 2 \times 3 \times 2 = 12$. Cette case vaut donc $\frac{12}{35}$.

En faisant toutes les cases :

| | 0 blanche | 1 blanche | 2 blanches | 3 blanches | Total ligne |
| --- | --- | --- | --- | --- | --- |
| 0 bleue | 0 | 3 | 6 | 1 | 10 |
| 1 bleue | 2 | 12 | 6 | 0 | 20 |
| 2 bleues | 2 | 3 | 0 | 0 | 5 |
| Total colonne | 4 | 18 | 12 | 1 | 35 |

(Chaque nombre est sur 35.) La case en haut à gauche vaut 0 : sans bleue ni blanche, il faudrait 3 rouges, mais il n'y en a que 2.

<details><summary>Essaie : vérifie la case « 0 bleue, 2 blanches ».</summary>

Il faut 0 bleue, 2 blanches et 1 rouge : $C_2^0 \times C_3^2 \times C_2^1 = 1 \times 3 \times 2 = 6$. Donc $\frac{6}{35}$, comme dans le tableau.

</details>

### Étape 3 : lire les bords

Les **totaux des lignes** donnent la loi de $X$ seule. Les **totaux des colonnes** donnent la loi de $Y$ seule. Ce sont les lois *marginales*, parce qu'elles sont dans les marges du tableau.

Donc $P(X = 1) = \frac{20}{35}$ et $P(Y = 1) = \frac{18}{35}$.

<details><summary>Essaie : que vaut P(X = 2) ?</summary>

On additionne la ligne : $\frac{2 + 3 + 0 + 0}{35} = \frac{5}{35} = \frac{1}{7}$.

</details>

### Étape 4 : répondre aux questions avec le tableau

Chaque question devient « quelles cases ? » :

- « Plus de bleues que de blanches » : les cases où $X > Y$. Cela fait $2 + 2 + 3 = 7$, donc $\frac{7}{35}$.
- « Autant de chaque » : la diagonale. Cela fait $0 + 12 + 0 = 12$, donc $\frac{12}{35}$.

<details><summary>Essaie : quelle est la probabilité d'avoir au moins 2 blanches ?</summary>

On prend les colonnes « 2 blanches » et « 3 blanches » : $12 + 1 = 13$, donc $\frac{13}{35}$.

</details>

### Étape 5 : indépendantes ou non ?

$X$ et $Y$ sont indépendantes quand **chaque** case vaut le total de sa ligne fois le total de sa colonne.

Regarde la case en haut à gauche. Elle vaut 0. Mais $\frac{10}{35} \times \frac{4}{35}$ n'est pas 0. Une seule case fausse suffit : $X$ et $Y$ ne sont **pas** indépendantes. C'est logique : plus il y a de bleues, moins il reste de place pour les blanches.

<details><summary>Essaie : une case vaut 0.12, le total de sa ligne vaut 0.4 et celui de sa colonne 0.3. Est-ce que cette case casse l'indépendance ?</summary>

Non. $0.4 \times 0.3 = 0.12$, donc cette case est d'accord. Mais cela seul ne prouve rien : il faut encore vérifier les autres cases.

</details>

### Étape 6 : zoomer sur une colonne

« Sachant que $Y = 1$ » veut dire que tu sais déjà qu'il y a 1 blanche. Tu gardes seulement cette colonne et tu oublies les autres.

La colonne vaut $3, 12, 3$, sur 35, et son total est 18. Divise chaque case par 18 :

| $X$ sachant $Y = 1$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| probabilité | $\frac{3}{18} = \frac{1}{6}$ | $\frac{12}{18} = \frac{2}{3}$ | $\frac{3}{18} = \frac{1}{6}$ |

C'est la **loi conditionnelle** de $X$ sachant $Y = 1$. Sa moyenne est l'**espérance conditionnelle** :

$$
E(X \mid Y = 1) = 0 \cdot \tfrac{1}{6} + 1 \cdot \tfrac{2}{3} + 2 \cdot \tfrac{1}{6} = 1
$$

<details><summary>Essaie : trouve la loi de X sachant Y = 2.</summary>

La colonne vaut $6, 6, 0$, de total 12. Donc 0 et 1 ont chacun la probabilité $\frac{6}{12} = \frac{1}{2}$, et 2 a la probabilité 0.

</details>

### Étape 7 : la covariance, est-ce qu'elles varient ensemble ?

La **covariance** est positive quand un grand $X$ va avec un grand $Y$, négative quand un grand $X$ va avec un petit $Y$. La méthode :

1. $E(X)$ et $E(Y)$ à partir des bords.
2. $E(XY)$ : dans chaque case, multiplie $x \times y \times$ la probabilité, puis additionne. Les cases avec une valeur 0 n'ajoutent rien.
3. $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$.

Dans l'urne : $E(X) = \frac{6}{7}$, $E(Y) = \frac{9}{7}$, $E(XY) = \frac{12 + 12 + 6}{35} = \frac{6}{7}$. Donc $\mathrm{Cov} = \frac{6}{7} - \frac{54}{49} = -\frac{12}{49}$. Négative, comme prévu.

Un piège : indépendantes donne une covariance nulle, mais une covariance nulle ne donne **pas** l'indépendance.

<details><summary>Essaie : E(X) = 2, E(Y) = 3 et E(XY) = 6. Que vaut la covariance ? X et Y sont-elles indépendantes ?</summary>

$\mathrm{Cov} = 6 - 2 \times 3 = 0$. Tu ne peux pas conclure : il faut vérifier les cases du tableau.

</details>

### Étape 8 : une nouvelle variable à partir du couple

Pour avoir la loi de $X + Y$, écris $x + y$ dans chaque case. Puis additionne les probabilités des cases qui affichent le même nombre. Ça marche pareil pour $X - Y$, $XY$ ou $\max(X, Y)$.

Pour deux comptages de Poisson indépendants, la somme est encore une loi de Poisson, et les moyennes s'additionnent : $\mathcal{P}(\lambda_1) + \mathcal{P}(\lambda_2) = \mathcal{P}(\lambda_1 + \lambda_2)$. Par exemple, 2 appels par minute sur la ligne A et 3 sur la ligne B donnent 5 par minute au total.

<details><summary>Essaie : dans le tableau de l'urne, que vaut P(X + Y = 3) ?</summary>

Les cases de somme 3 sont (0, 3), (1, 2) et (2, 1) : $1 + 6 + 3 = 10$, donc $\frac{10}{35}$.

</details>

### Méthode pour l'examen : on te donne un tableau de couple

1. **Marginales :** additionne chaque ligne pour $X$, chaque colonne pour $Y$. Vérifie que chaque loi fait 1.
2. **Indépendantes ?** Cherche d'abord une case nulle. Sinon, teste les cases jusqu'à en trouver une fausse. Écris : « $P(X = a, Y = b) \neq P(X = a)P(Y = b)$, donc pas indépendantes. »
3. **Loi conditionnelle sachant $Y = y$ :** divise la colonne par $P(Y = y)$. Puis $E(X \mid Y = y) = \sum x \times$ les nouvelles probabilités.
4. **Covariance :** $E(X)$, $E(Y)$, puis $E(XY)$ case par case, puis $E(XY) - E(X)E(Y)$.
5. **Loi de $Z = X + Y$ :** écris $x + y$ dans chaque case, regroupe les valeurs égales, vérifie que le total fait 1.
6. **$E(Z)$ et $V(Z)$ :** $E(Z) = E(X) + E(Y)$. Calcule $V(Z) = E(Z^2) - E(Z)^2$ avec la loi de $Z$, et vérifie avec $V(X) + V(Y) + 2\,\mathrm{Cov}$.

### Méthode pour l'examen : deux variables indépendantes de même loi

1. **$P(X = Z)$ :** $\sum_k P(X = k)^2$. Pour une loi géométrique, c'est une série géométrique.
2. **$P(X > Z)$ :** $\frac{1 - P(X = Z)}{2}$, car $P(X > Z) = P(X < Z)$.
3. **$P(\min(X, Z) = X)$ :** c'est $P(X \le Z) = P(X < Z) + P(X = Z)$.
4. **Loi de $\min(X, Z)$ :** pars de $P(\min > k) = P(X > k)P(Z > k)$.

### Exercice type examen, résolu lentement

**Exercice.** $X$ et $Y$ sont indépendantes, toutes deux uniformes sur $\{1, 2, 3\}$. On pose $M = \max(X, Y)$.

1. Donne la loi du couple $(X, Y)$.
2. Calcule $P(X = Y)$ et $P(X > Y)$.
3. Trouve la loi de $M$ et $E(M)$.

**Question 1.** Uniforme sur $\{1, 2, 3\}$ veut dire que chaque valeur a la probabilité $\frac{1}{3}$. Indépendantes veut dire que chaque case est le produit de ses bords. Chaque case vaut donc $\frac{1}{3} \times \frac{1}{3} = \frac{1}{9}$. Le tableau est de taille 3 sur 3, avec $\frac{1}{9}$ partout.

**Question 2.** $X = Y$ est la diagonale : 3 cases, donc $P(X = Y) = \frac{3}{9} = \frac{1}{3}$. Par symétrie $P(X > Y) = P(X < Y)$. Ces trois cas couvrent tout, donc $P(X > Y) = \frac{1 - \frac{1}{3}}{2} = \frac{1}{3}$.

**Question 3.** Écris $\max(x, y)$ dans chaque case :

| X / Y | 1 | 2 | 3 |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 3 |
| 2 | 2 | 2 | 3 |
| 3 | 3 | 3 | 3 |

Compte les cases : un 1, trois 2, cinq 3. Chaque case vaut $\frac{1}{9}$ :

| $m$ | 1 | 2 | 3 |
| --- | --- | --- | --- |
| $P(M = m)$ | $\frac{1}{9}$ | $\frac{3}{9}$ | $\frac{5}{9}$ |

Le total fait $\frac{9}{9} = 1$, c'est bon. Puis $E(M) = \frac{1 \cdot 1 + 2 \cdot 3 + 3 \cdot 5}{9} = \frac{22}{9} \approx 2.44$.

C'est logique : le plus grand de deux nombres est au-dessus de la valeur moyenne 2.

### À retenir

- Les lignes donnent $X$, les colonnes donnent $Y$.
- Une case avec $P(X = i, Y = j) \neq P(X = i)P(Y = j)$ prouve la dépendance.
- Loi conditionnelle : une colonne divisée par son total.
- $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$, et une covariance nulle ne veut pas dire indépendantes.
- Même loi et indépendantes : $P(X = Z) = \sum P(X = k)^2$ et $P(X > Z) = \frac{1 - P(X = Z)}{2}$.

## Key points

- Loi du couple : tous les $P(X = i, Y = j)$, dans un tableau de somme 1.
- Marginales : on additionne les lignes ou les colonnes. La loi du couple donne les marginales, pas l'inverse.
- Indépendantes : $P(X = i, Y = j) = P(X = i)P(Y = j)$ pour **chaque** case.
- Loi conditionnelle sachant $Y = y$ : on divise cette colonne par $P(Y = y)$.
- $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$. Indépendantes donne 0, mais 0 ne donne pas indépendantes.
- Nouvelle variable à partir du couple : on écrit sa valeur dans chaque case, puis on regroupe. $P(X + Y = k) = \sum_i P(X = i, Y = k - i)$.
- Des Poisson indépendantes s'additionnent : $\mathcal{P}(\lambda_1) + \mathcal{P}(\lambda_2) = \mathcal{P}(\lambda_1 + \lambda_2)$.
- Même loi et indépendantes : $P(X > Z) = \frac{1 - P(X = Z)}{2}$.

## Cards

Q: Comment obtenir $P(X = i)$ à partir de la loi du couple ?
A: $\sum_j P(X = i, Y = j)$, le total de la ligne

Q: Que veut dire X et Y discrètes indépendantes ?
A: $P(X = i, Y = j) = P(X = i)\,P(Y = j)$ pour tous $i, j$

Q: Comment prouver que X et Y ne sont PAS indépendantes ?
A: Trouver une case où $P(X=i, Y=j) \neq P(X=i)P(Y=j)$

Q: Loi de $X + Y$ avec $X \sim \mathcal{P}(\lambda_1)$, $Y \sim \mathcal{P}(\lambda_2)$ indépendantes ?
A: $\mathcal{P}(\lambda_1 + \lambda_2)$

loi du couple :: la loi conjointe du couple $(X, Y)$

Q: Loi conditionnelle de X sachant $Y = y$, à partir du tableau ?
A: Prendre la colonne $Y = y$ et diviser chaque case par $P(Y = y)$

Q: Formule de $\mathrm{Cov}(X, Y)$ ?
A: $E(XY) - E(X)\,E(Y)$, avec $E(XY) = \sum_{i,j} i\,j\,P(X = i, Y = j)$

Q: $\mathrm{Cov}(X, Y) = 0$. X et Y sont-elles indépendantes ?
A: Pas forcément. Indépendantes donne une covariance nulle, pas l'inverse

Q: $V(X + Y)$ dans le cas général ?
A: $V(X) + V(Y) + 2\,\mathrm{Cov}(X, Y)$

Q: X et Z indépendantes de même loi. $P(X > Z)$ ?
A: $\frac{1 - P(X = Z)}{2}$, avec $P(X = Z) = \sum_k P(X = k)^2$

## Quiz

### La loi du couple (X, Y) donne...
- [x] les lois de X et de Y
- [ ] rien sur X seule
- [ ] seulement E(X)
> On additionne les lignes ou les colonnes pour obtenir les marginales.

### Dans un tableau de couple, une case vaut 0 mais les totaux de sa ligne et de sa colonne sont positifs. Donc X et Y sont...
- [ ] indépendantes
- [x] non indépendantes
- [ ] impossibles à juger
> L'indépendance demande que chaque case soit égale au produit de ses totaux.

### $X \sim \mathcal{P}(1)$ et $Y \sim \mathcal{P}(4)$ sont indépendantes. $X + Y$ suit...
- [ ] $\mathcal{P}(4)$
- [x] $\mathcal{P}(5)$
- [ ] $\mathcal{B}(5, \frac{1}{2})$
> Des variables de Poisson indépendantes additionnent leurs paramètres.

### $X(\Omega) = \{0, 1, 2\}$ et la colonne $Y = 1$ contient 0.1, 0.2, 0.1. Que vaut $P(X = 1 \mid Y = 1)$ ?
- [ ] 0.2
- [x] 0.5
- [ ] 0.08
> On divise par le total de la colonne, 0.4 : 0.2 / 0.4 = 0.5.

### E(X) = 1, E(Y) = 2, E(XY) = 1.5. Que vaut Cov(X, Y) ?
- [x] −0.5
- [ ] 1.5
- [ ] 0.5
> $E(XY) - E(X)E(Y) = 1.5 - 2 = -0.5$.

## Practice

1. Avec le tableau de l'urne, trouve la loi de $X + Y$.
   <details><summary>Solution</summary>

   $X + Y$ est entre 1 et 3. Somme 1 : $3 + 2 = 5$. Somme 2 : $6 + 12 + 2 = 20$. Somme 3 : $1 + 6 + 3 = 10$. Donc $P = \frac{5}{35}, \frac{20}{35}, \frac{10}{35}$.

   </details>
2. $X$ et $Y$ sont des Bernoulli $\mathcal{B}(p)$ indépendantes. Trouve la loi de $X + Y$.
   <details><summary>Solution</summary>

   $P(0) = (1-p)^2$, $P(1) = 2p(1-p)$, $P(2) = p^2$. C'est la loi $\mathcal{B}(2, p)$.

   </details>
3. Type examen. La loi du couple $(X, Y)$ est :

   | X / Y | $y = 0$ | $y = 1$ |
   | --- | --- | --- |
   | $x = 0$ | 0.1 | 0.2 |
   | $x = 1$ | 0.2 | 0.1 |
   | $x = 2$ | 0.3 | 0.1 |

   (a) Trouve les lois marginales. (b) $X$ et $Y$ sont-elles indépendantes ? (c) Trouve la loi de $X$ sachant $Y = 1$ et $E(X \mid Y = 1)$. (d) Calcule $\mathrm{Cov}(X, Y)$. (e) Trouve la loi de $X + Y$ et vérifie $E(X + Y)$.
   <details><summary>Solution</summary>

   (a) $X$ : 0.3, 0.3, 0.4. $Y$ : 0.6, 0.4.

   (b) Non : $P(X = 0, Y = 0) = 0.1$ mais $0.3 \times 0.6 = 0.18$.

   (c) On divise la colonne $y = 1$ par 0.4 : 0.5, 0.25, 0.25. Donc $E(X \mid Y = 1) = 0 + 0.25 + 0.5 = 0.75$.

   (d) $E(X) = 0.3 + 0.8 = 1.1$, $E(Y) = 0.4$, $E(XY) = 1 \cdot 0.1 + 2 \cdot 0.1 = 0.3$. Donc $\mathrm{Cov} = 0.3 - 0.44 = -0.14$.

   (e) $P(X + Y = 0) = 0.1$, $P(1) = 0.2 + 0.2 = 0.4$, $P(2) = 0.1 + 0.3 = 0.4$, $P(3) = 0.1$. $E(X + Y) = 0.4 + 0.8 + 0.3 = 1.5 = 1.1 + 0.4$.

   </details>
4. Type examen. $X$ et $Z$ sont indépendantes, toutes deux $\mathcal{G}(\frac{1}{3})$. Calcule $P(X = Z)$, $P(X > Z)$ et $P(\min(X, Z) = X)$.
   <details><summary>Solution</summary>

   Avec $p = \frac{1}{3}$ : $P(X = Z) = \frac{p}{2 - p} = \frac{1/3}{5/3} = \frac{1}{5}$.

   $P(X > Z) = \frac{1 - \frac{1}{5}}{2} = \frac{2}{5}$.

   $P(\min(X, Z) = X) = P(X \le Z) = \frac{2}{5} + \frac{1}{5} = \frac{3}{5}$.

   </details>
5. $X$ et $Z$ sont indépendantes, toutes deux $\mathcal{G}(p)$, avec $q = 1 - p$. Trouve la loi de $T = \min(X, Z)$.
   <details><summary>Solution</summary>

   $P(T > k) = P(X > k)\,P(Z > k) = q^k \cdot q^k = (q^2)^k$. Une variable avec $P(T > k) = (q^2)^k$ est géométrique, avec une probabilité d'échec $q^2$. Donc $T \sim \mathcal{G}(1 - q^2)$.

   </details>
