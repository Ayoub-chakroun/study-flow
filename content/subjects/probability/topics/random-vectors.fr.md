---
id: random-vectors
title: Couples de variables aléatoires
lang: fr
---

## Learn

Une seule variable aléatoire ne suffit pas toujours. Un couple $(X, Y)$ permet de poser des questions qui relient deux nombres, comme $P(X > Y)$ ou la loi de $X + Y$.

### La loi du couple

Un **couple aléatoire** est $\omega \mapsto (X(\omega), Y(\omega))$. Sa **loi** (loi conjointe) est donnée par :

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

La loi du couple donne les marginales, mais **pas l'inverse**. Lance un dé bleu $X$ et un dé rouge $Y$, et pose $Z = 7 - X$. $Y$ et $Z$ ont la même loi, et pourtant $P(X = 6, Y = 2) = \frac{1}{36}$ alors que $P(X = 6, Z = 2) = 0$.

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

Le tableau est alors le produit de ses marges. Une seule case qui ne marche pas suffit à prouver la dépendance. Dans le tableau de l'urne, $P(X = 0, Y = 0) = 0$ mais $\frac{10}{35} \cdot \frac{4}{35} \neq 0$.

Si $X$ et $Y$ sont indépendantes, $f(X)$ et $g(Y)$ le sont aussi.

### La loi d'une somme

Pour trouver la loi de $Z = X + Y$, on liste les façons d'atteindre $k$ :

$$
P(Z = k) = \sum_{i} P(X = i, Y = k - i)
$$

**Exercice important (du cours).** $X \sim \mathcal{P}(\lambda_1)$, $Y \sim \mathcal{P}(\lambda_2)$, indépendantes. Alors :

$$
P(Z = k) = \sum_{i=0}^{k} e^{-\lambda_1}\frac{\lambda_1^i}{i!}\, e^{-\lambda_2}\frac{\lambda_2^{k-i}}{(k-i)!} = \frac{e^{-(\lambda_1+\lambda_2)}}{k!} \sum_{i=0}^{k} C_k^i \lambda_1^i \lambda_2^{k-i}
$$

La somme vaut $(\lambda_1 + \lambda_2)^k$ par la formule du binôme. Donc $Z \sim \mathcal{P}(\lambda_1 + \lambda_2)$.

<details><summary>Vérifie-toi : dans le tableau de l'urne, que vaut P(Y = 1) ?</summary>

On additionne la colonne : $\frac{3 + 12 + 3}{35} = \frac{18}{35}$.

</details>

### Erreurs fréquentes

- Multiplier les marginales pour construire le tableau alors que rien ne dit que les variables sont indépendantes.
- Vérifier l'indépendance sur une seule case et conclure « indépendantes ». Il faut **toutes** les cases. Une case qui échoue prouve la dépendance.
- Oublier les cases nulles en listant les valeurs de $X + Y$.

## Learn (beginner)

### Deux nombres pour une expérience

Tire 3 boules d'une urne qui contient des boules bleues, blanches et rouges. Tu peux compter deux choses à la fois : $X$ = les boules bleues, $Y$ = les boules blanches.

Le couple $(X, Y)$ est un **couple aléatoire**. Sa loi est un tableau, comme une table de multiplication où chaque case contient une chance.

### Remplir le tableau

L'urne contient 2 bleues, 3 blanches et 2 rouges. Tirer 3 boules parmi 7 donne $C_7^3 = 35$ tirages, tous équiprobables.

Pour avoir 1 bleue et 1 blanche, il faut aussi 1 rouge. On compte les façons pour chaque couleur et on multiplie : $C_2^1 \times C_3^1 \times C_2^1 = 2 \times 3 \times 2 = 12$. Cette case vaut donc $\frac{12}{35}$.

En faisant toutes les cases, on obtient :

| | 0 blanche | 1 blanche | 2 blanches | 3 blanches | Total ligne |
| --- | --- | --- | --- | --- | --- |
| 0 bleue | 0 | 3 | 6 | 1 | 10 |
| 1 bleue | 2 | 12 | 6 | 0 | 20 |
| 2 bleues | 2 | 3 | 0 | 0 | 5 |
| Total colonne | 4 | 18 | 12 | 1 | 35 |

(Chaque nombre est sur 35.) La case en haut à gauche vaut 0 : sans bleue ni blanche, il faudrait 3 rouges, mais il n'y en a que 2.

### Lire les bords

Les **totaux des lignes** donnent la loi de $X$ seule. Les **totaux des colonnes** donnent la loi de $Y$ seule. Ce sont les lois *marginales*, parce qu'elles sont dans les marges du tableau.

Donc $P(X = 1) = \frac{20}{35}$ et $P(Y = 1) = \frac{18}{35}$.

### Répondre aux questions avec le tableau

Chaque question devient « quelles cases ? » :

- « Plus de bleues que de blanches » : les cases où $X > Y$. Cela fait $2 + 2 + 3 = 7$, donc $\frac{7}{35}$.
- « Autant de chaque » : la diagonale. Cela fait $0 + 12 + 0 = 12$, donc $\frac{12}{35}$.

### Indépendantes ou non ?

$X$ et $Y$ sont indépendantes quand **chaque** case est égale au total de sa ligne fois le total de sa colonne.

Regarde la case en haut à gauche. Elle vaut 0. Mais $\frac{10}{35} \times \frac{4}{35}$ ne vaut pas 0. Une seule case fausse suffit : $X$ et $Y$ ne sont **pas** indépendantes. C'est logique : plus il y a de bleues, moins il reste de place pour les blanches.

### Additionner deux variables

Pour obtenir la loi de $X + Y$, on regroupe les cases où la somme vaut $k$. Pour deux comptages de Poisson indépendants, la somme est encore une loi de Poisson, et les moyennes s'additionnent :

$$
\mathcal{P}(\lambda_1) + \mathcal{P}(\lambda_2) = \mathcal{P}(\lambda_1 + \lambda_2)
$$

Par exemple, 2 appels par minute sur la ligne A et 3 sur la ligne B donnent 5 par minute au total.

### Erreurs des étudiants

- Construire le tableau en multipliant les bords, sans qu'on te dise que les variables sont indépendantes.
- Dire « indépendantes » après avoir vérifié une seule case. Il faut que toutes disent oui.

### En une phrase

Le tableau du couple contient tout : ses bords donnent chaque variable seule, et l'indépendance veut dire que chaque case est le produit de ses bords.

<details><summary>Vérifie-toi : d'après le tableau, que vaut P(X = 2) ?</summary>

On additionne la ligne : $\frac{2 + 3 + 0 + 0}{35} = \frac{5}{35} = \frac{1}{7}$.

</details>

## Key points

- Loi du couple : tous les $P(X = i, Y = j)$, dans un tableau de somme 1.
- Marginales : on additionne les lignes ou les colonnes. La loi du couple donne les marginales, pas l'inverse.
- Indépendantes : $P(X = i, Y = j) = P(X = i)P(Y = j)$ pour **chaque** case.
- Somme : $P(X + Y = k) = \sum_i P(X = i, Y = k - i)$.
- Des Poisson indépendantes s'additionnent : $\mathcal{P}(\lambda_1) + \mathcal{P}(\lambda_2) = \mathcal{P}(\lambda_1 + \lambda_2)$.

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

## Practice

1. Avec le tableau de l'urne, trouve la loi de $X + Y$.
   <details><summary>Solution</summary>

   $X + Y$ est entre 1 et 3. Somme 1 : $3 + 2 = 5$. Somme 2 : $6 + 12 + 2 = 20$. Somme 3 : $1 + 6 + 3 = 10$. Donc $P = \frac{5}{35}, \frac{20}{35}, \frac{10}{35}$.

   </details>
2. $X$ et $Y$ sont des Bernoulli $\mathcal{B}(p)$ indépendantes. Trouve la loi de $X + Y$.
   <details><summary>Solution</summary>

   $P(0) = (1-p)^2$, $P(1) = 2p(1-p)$, $P(2) = p^2$. C'est la loi $\mathcal{B}(2, p)$.

   </details>
