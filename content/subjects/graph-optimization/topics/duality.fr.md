---
id: duality
title: La dualité en programmation linéaire
lang: fr
---

## Learn

Chaque PL, appelé le **primal** (P), a un jumeau appelé son **dual** (D). Le dual est construit uniquement à partir des données du primal. Les deux ont la même valeur optimale, donc on peut résoudre celui qui est le plus facile.

### Signification du dual

Le dual cherche la meilleure combinaison des seconds membres des contraintes qui donne la meilleure **borne** possible sur l'objectif. Pour un primal de maximisation, il donne la meilleure borne supérieure.

### D'où vient le dual : construire une borne

Le cours part de $\min Z = 5x_1 + 6x_2$ avec $2x_1 + 3x_2 \ge 10$ $(C_1)$, $x_1 + x_2 \ge 5$ $(C_2)$ et $x_1, x_2 \ge 0$. Le point $(2, 3)$ est réalisable et donne $Z = 28$. Dans un min, un point réalisable donne une borne **supérieure** : $Z^* \le 28$.

Pour savoir combien on peut espérer gagner, on veut une borne **inférieure**. Combine les contraintes pour que chaque coefficient reste au plus égal à celui de $Z$ :

- $C_1$ seule : $5x_1 + 6x_2 \ge 2x_1 + 3x_2 \ge 10$, donc $Z^* \ge 10$.
- $C_1 + C_2$ : $5x_1 + 6x_2 \ge 3x_1 + 4x_2 \ge 15$, donc $Z^* \ge 15$.
- $C_1 + 3C_2$ : $5x_1 + 6x_2 = 5x_1 + 6x_2 \ge 10 + 15 = 25$, donc $Z^* \ge 25$.

L'optimum est entre 25 et 28. Le dual, c'est exactement cette recherche. Il trouve les multiplicateurs $y_1, y_2 \ge 0$ qui donnent la **meilleure** borne $10y_1 + 5y_2$, avec $2y_1 + y_2 \le 5$ et $3y_1 + y_2 \le 6$.

Ici, la borne 25 est même atteinte. Le point $(5, 0)$ est réalisable ($10 \ge 10$ et $5 \ge 5$) et donne $Z = 25$, donc $Z^* = 25$. Les diapos du cours s'arrêtent à la borne, donc cette dernière vérification est en plus.

<details><summary>Vérifie-toi : pourquoi chaque coefficient de la combinaison doit-il rester au plus égal à celui de Z ?</summary>

Parce que $x_1, x_2 \ge 0$. Si $2y_1 + y_2 \le 5$, alors $(2y_1 + y_2)x_1 \le 5x_1$. En ajoutant les deux colonnes, la combinaison reste $\le Z$, donc son second membre aussi.

</details>

### Règles de dualisation

Trois règles valent toujours. Le max devient un min et le min devient un max. Les coefficients $c_j$ de l'objectif deviennent les seconds membres du dual, et les $b_i$ deviennent l'objectif dual. La matrice est transposée : tu lis le primal par colonnes.

Le tableau du cours donne les signes. Lis-le de gauche à droite quand le primal est un max, et de droite à gauche quand c'est un min.

| Maximisation | Minimisation |
| --- | --- |
| nombre de contraintes | nombre de variables |
| nombre de variables | nombre de contraintes |
| contrainte $=$ | variable quelconque (libre) |
| contrainte $\le$ | variable $\ge 0$ |
| contrainte $\ge$ | variable $\le 0$ |
| variable quelconque | contrainte $=$ |
| variable $\ge 0$ | contrainte $\ge$ |
| variable $\le 0$ | contrainte $\le$ |

Donc dans un max, une ligne $\le$ donne $y_i \ge 0$. Dans un min, une ligne $\ge$ donne $y_i \ge 0$. Ce sont les cas « naturels », et les autres signes suivent le tableau.

### Exemple : l'usine

Primal :

- $\max Z = 50x_1 + 60x_2$
- $2x_1 + 2x_2 \le 10$
- $9x_1 + 4x_2 \le 36$
- $x_1 + 2x_2 \le 8$
- $x_1, x_2 \ge 0$

Dual, avec une variable $y_i$ par contrainte du primal :

- $\min W = 10y_1 + 36y_2 + 8y_3$
- $2y_1 + 9y_2 + y_3 \ge 50$
- $2y_1 + 4y_2 + 2y_3 \ge 60$
- $y_1, y_2, y_3 \ge 0$

### Propriétés clés

- **Dualité faible** : pour des points réalisables, $Z \le W$ (primal de maximisation).
- **Dualité forte** : si un problème a un optimum, l'autre aussi, et les valeurs optimales sont égales.
- La variable $y_i$ est le **prix fictif** (prix dual) de la ressource $i$ : de combien $Z$ augmente pour une unité de plus de cette ressource.

Pour l'usine, le dual optimal est $y = (20, 0, 10)$ avec $W = 10 \cdot 20 + 8 \cdot 10 = 280$. C'est égal à l'optimum du primal $Z = 280$. Ce sont les valeurs de la dernière ligne $Z$ du tableau du simplexe, sous $e_1$, $e_2$, $e_3$.

Lecture : un kg de plus de matière $p$ vaut 20 D. Une heure de plus de machine $m$ vaut 10 D. Un kg de plus de $q$ vaut 0, car $q$ n'est pas épuisée.

### Écarts complémentaires

À l'optimum, pour chaque couple (contrainte, variable) :

- si une contrainte du primal n'est **pas saturée**, sa variable duale vaut 0 ($q$ a un écart de 6, donc $y_2 = 0$) ;
- si une variable duale est $> 0$, sa contrainte du primal est saturée ($y_1, y_3 > 0$, donc $p$ et $m$ sont saturées) ;
- la même chose vaut dans l'autre sens, entre variables du primal et contraintes du dual.

Cela permet de trouver la solution d'un problème à partir de l'autre.

**Exemple du cours.** $\max Z = 15x_1 + 25x_2$ avec $x_1 + 3x_2 \le 96$ (1), $x_1 + x_2 \le 40$ (2), $7x_1 + 4x_2 \le 238$ (3) et $x_1, x_2 \ge 0$. L'optimum est $x_1 = 12$, $x_2 = 28$. Le dual est $\min W = 96y_1 + 40y_2 + 238y_3$ avec $y_1 + y_2 + 7y_3 \ge 15$, $3y_1 + y_2 + 4y_3 \ge 25$ et $y \ge 0$.

- (1) donne $12 + 84 = 96$ et (2) donne $40$ : les deux sont saturées.
- (3) donne $84 + 112 = 196 < 238$ : pas saturée, donc $y_3 = 0$.
- $x_1 > 0$ et $x_2 > 0$, donc les deux contraintes duales sont des égalités : $y_1 + y_2 = 15$ et $3y_1 + y_2 = 25$.

En soustrayant, $2y_1 = 10$, donc $y_1 = 5$ et $y_2 = 10$. Vérification : $W = 480 + 400 = 880$ et $Z = 180 + 700 = 880$.

### Exemples du cours : une variable libre et une égalité

**Primal max.** $\max Z = 3x_1 + x_2 - 2x_3$ avec $x_1 + 2x_2 \ge 10$, $3x_1 - x_2 + x_3 = 7$, $x_1 + 3x_3 \le 8$, $x_1$ quelconque, $x_2, x_3 \ge 0$. Lis le tableau de gauche à droite :

- Les trois lignes $\ge$, $=$, $\le$ donnent $y_1 \le 0$, $y_2$ libre, $y_3 \ge 0$.
- $x_1$ libre donne une égalité : $y_1 + 3y_2 + y_3 = 3$.
- $x_2 \ge 0$ et $x_3 \ge 0$ donnent des lignes $\ge$ : $2y_1 - y_2 \ge 1$ et $y_2 + 3y_3 \ge -2$.
- L'objectif est $\min W = 10y_1 + 7y_2 + 8y_3$.

**Primal min.** Mêmes données avec $\min Z$. Lis le tableau de droite à gauche, et le dual est un max avec le même objectif et les mêmes membres de gauche :

- Les lignes $\ge$, $=$, $\le$ d'un min donnent $y_1 \ge 0$, $y_2$ libre, $y_3 \le 0$.
- $x_1$ libre donne toujours $y_1 + 3y_2 + y_3 = 3$.
- $x_2, x_3 \ge 0$ donnent maintenant des lignes $\le$ : $2y_1 - y_2 \le 1$ et $y_2 + 3y_3 \le -2$.

Sur la diapositive du cours pour cet exemple min, la dernière ligne de signes indique $y_1 = 0$, $y_2 \ge 0$, $y_3 \ge 0$. Le tableau donne $y_1 \ge 0$, $y_2$ libre, $y_3 \le 0$, donc vérifie cette ligne avec le tableau.

<details><summary>Vérifie-toi : dans un primal min, une variable x ≤ 0. Quelle contrainte duale donne-t-elle ?</summary>

Lis le tableau de droite à gauche : variable $\le 0$ côté min correspond à une contrainte $\ge$ côté max. La ligne duale de cette variable est donc $\ge c_j$.

</details>

### Une contrainte $\ge$ dans un max

Les problèmes d'examen mélangent souvent des contraintes $\le$ et $\ge$. Le tableau des règles plus haut attend un max avec des lignes $\le$. Commence donc par transformer chaque ligne $\ge$ en ligne $\le$ : multiplie-la par $-1$, second membre compris.

Exemple de l'examen 2026 : $3x_1 + 2x_2 \ge 2690$ devient $-3x_1 - 2x_2 \le -2690$. Sa variable duale $y_3 \ge 0$ reçoit alors $-3$, $-2$ dans les contraintes duales et $-2690$ dans $W$.

Le tableau du cours donne aussi une règle directe : dans un max, une ligne $\ge$ donne une variable $y_i \le 0$. Les deux façons mènent au même dual, avec $y_i$ remplacé par $-y_i$. Utilise celle qu'attend ton examen, sans les mélanger dans une même réponse.

<details><summary>Vérifie-toi : max Z = 2x1 + x2 avec x1 + x2 ≥ 3. Que devient la ligne avant de passer au dual ?</summary>

$-x_1 - x_2 \le -3$. Sa variable duale $y \ge 0$ apparaît en $-3y$ dans $W$, et avec $-1$, $-1$ dans les deux contraintes duales.

</details>

### Trouver la solution duale à partir de l'optimum primal

Les sujets donnent ou demandent l'optimum primal, puis demandent d'« en déduire » la solution duale. Les écarts complémentaires transforment cela en un petit système d'équations.

1. Vérifie chaque contrainte primale à l'optimum. Si elle a un écart (ou un surplus) $> 0$, son $y_i = 0$.
2. Pour chaque $x_j > 0$, écris la contrainte duale $j$ comme une **égalité**.
3. Résous le petit système pour les $y_i$ restants.
4. Vérifie que chaque $y_i \ge 0$ et que $W = Z$.

Tu peux aussi lire les valeurs duales dans le tableau final du simplexe d'un max avec des lignes $\le$. $y_i$ est le $Z_j$ sous l'écart $s_i$, donc le $C_j - Z_j$ à cet endroit vaut $-y_i$. Pour l'usine, la ligne $Z_j$ montre 20, 0 et 10 sous les trois écarts.

<details><summary>Vérifie-toi : à l'optimum d'un max, la dernière ligne montre C_j − Z_j = −3 sous s1 et −1 sous s2. Que valent y1 et y2 ?</summary>

$y_1 = 3$ et $y_2 = 1$. Le $C_j - Z_j$ sous un écart est l'opposé de la valeur duale.

</details>

### Exemple résolu : dual d'un problème mixte et sa solution

**Énoncé.** $\max Z = 4x_1 + 3x_2$ sous les contraintes $2x_1 + x_2 \le 20$ (1), $x_1 + 3x_2 \le 30$ (2), $x_1 + x_2 \ge 6$ (3) et $x_1, x_2 \ge 0$. Le simplexe donne $x_1 = 6$, $x_2 = 8$, $Z = 48$. Écrire le dual et en déduire sa solution.

**Étape 1 : écrire chaque ligne en $\le$.** Les lignes (1) et (2) conviennent. La ligne (3) devient $-x_1 - x_2 \le -6$.

**Étape 2 : construire le dual.** Une variable par ligne : $y_1, y_2, y_3 \ge 0$. Le max devient un min, les seconds membres vont dans $W$, et les colonnes de $x_1$ et $x_2$ deviennent les lignes duales.

$$
\min W = 20y_1 + 30y_2 - 6y_3
$$

- $2y_1 + y_2 - y_3 \ge 4$ (colonne de $x_1$)
- $y_1 + 3y_2 - y_3 \ge 3$ (colonne de $x_2$)
- $y_1, y_2, y_3 \ge 0$

Suis les étapes 3 et 4 sur le tableau ci-dessous, un geste à la fois.

```steps
Optimum primal : $x_1 = 6$, $x_2 = 8$, $Z = 48$.

step: Associe chaque ligne primale à sa variable duale, et chaque variable primale à sa ligne duale.

| Ligne primale | Valeur en $(6, 8)$ | Écart | Variable duale |
| --- | --- | --- | --- |
| (1) $2x_1 + x_2 \le 20$ | ? | ? | $y_1$ |
| (2) $x_1 + 3x_2 \le 30$ | ? | ? | $y_2$ |
| (3) $x_1 + x_2 \ge 6$ | ? | ? | $y_3$ |

| Variable primale | Valeur | Ligne duale |
| --- | --- | --- |
| $x_1$ | 6 | $2y_1 + y_2 - y_3 \ge 4$ |
| $x_2$ | 8 | $y_1 + 3y_2 - y_3 \ge 3$ |

step: Remplace $(6, 8)$ dans chaque ligne. (1) et (2) sont saturées. (3) donne 14, un surplus de 8.

| Ligne primale | Valeur en $(6, 8)$ | Écart | Variable duale |
| --- | --- | --- | --- |
| (1) $2x_1 + x_2 \le 20$ | 20 | 0, saturée | $y_1$ |
| (2) $x_1 + 3x_2 \le 30$ | 30 | 0, saturée | $y_2$ |
| (3) $x_1 + x_2 \ge 6$ | 14 | <mark>8</mark> | $y_3$ |

| Variable primale | Valeur | Ligne duale |
| --- | --- | --- |
| $x_1$ | 6 | $2y_1 + y_2 - y_3 \ge 4$ |
| $x_2$ | 8 | $y_1 + 3y_2 - y_3 \ge 3$ |

step: Une ligne avec un écart a une valeur duale nulle. Donc $y_3 = 0$.

| Ligne primale | Valeur en $(6, 8)$ | Écart | Variable duale |
| --- | --- | --- | --- |
| (1) $2x_1 + x_2 \le 20$ | 20 | 0, saturée | $y_1$ |
| (2) $x_1 + 3x_2 \le 30$ | 30 | 0, saturée | $y_2$ |
| (3) $x_1 + x_2 \ge 6$ | 14 | 8 | <mark>$y_3 = 0$</mark> |

| Variable primale | Valeur | Ligne duale |
| --- | --- | --- |
| $x_1$ | 6 | $2y_1 + y_2 - y_3 \ge 4$ |
| $x_2$ | 8 | $y_1 + 3y_2 - y_3 \ge 3$ |

step: $x_1 > 0$ et $x_2 > 0$, donc les deux lignes duales deviennent des égalités. Avec $y_3 = 0$, elles perdent leur dernier terme.

| Ligne primale | Valeur en $(6, 8)$ | Écart | Variable duale |
| --- | --- | --- | --- |
| (1) $2x_1 + x_2 \le 20$ | 20 | 0, saturée | $y_1$ |
| (2) $x_1 + 3x_2 \le 30$ | 30 | 0, saturée | $y_2$ |
| (3) $x_1 + x_2 \ge 6$ | 14 | 8 | $y_3 = 0$ |

| Variable primale | Valeur | Ligne duale |
| --- | --- | --- |
| $x_1$ | 6 | <mark>$2y_1 + y_2 = 4$</mark> |
| $x_2$ | 8 | <mark>$y_1 + 3y_2 = 3$</mark> |

step: Résous : $y_2 = 4 - 2y_1$, donc $y_1 + 12 - 6y_1 = 3$ et $y_1 = 9/5$. Puis $y_2 = 2/5$. Vérifie : $W = 36 + 12 = 48 = Z$.

| Ligne primale | Valeur en $(6, 8)$ | Écart | Variable duale |
| --- | --- | --- | --- |
| (1) $2x_1 + x_2 \le 20$ | 20 | 0, saturée | <mark>$y_1 = 9/5$</mark> |
| (2) $x_1 + 3x_2 \le 30$ | 30 | 0, saturée | <mark>$y_2 = 2/5$</mark> |
| (3) $x_1 + x_2 \ge 6$ | 14 | 8 | $y_3 = 0$ |

| Variable primale | Valeur | Ligne duale |
| --- | --- | --- |
| $x_1$ | 6 | $2y_1 + y_2 = 4$ |
| $x_2$ | 8 | $y_1 + 3y_2 = 3$ |
```

**Étape 3 : quelles contraintes sont saturées ?** (1) : $12 + 8 = 20$, saturée. (2) : $6 + 24 = 30$, saturée. (3) : $6 + 8 = 14 \ge 6$, surplus 8. Donc $y_3 = 0$.

**Étape 4 : les variables positives.** $x_1 = 6 > 0$ et $x_2 = 8 > 0$, donc les deux contraintes duales sont des égalités :

- $2y_1 + y_2 = 4$
- $y_1 + 3y_2 = 3$

La première donne $y_2 = 4 - 2y_1$. Alors $y_1 + 12 - 6y_1 = 3$, donc $5y_1 = 9$ et $y_1 = 9/5 = 1{,}8$. Puis $y_2 = 4 - 3{,}6 = 0{,}4$.

**Étape 5 : sens.** Une unité de plus de la ressource (1) vaut 1,8. Une unité de plus de la ressource (2) vaut 0,4. Le minimum (3) est déjà dépassé, donc son prix est 0.

**Vérifie le résultat.** Tous les $y_i \ge 0$. $W = 20 \times 1{,}8 + 30 \times 0{,}4 - 0 = 36 + 12 = 48 = Z$. Le tableau final du simplexe est d'accord : il montre $C_j - Z_j = -9/5$ sous $s_1$ et $-2/5$ sous $s_2$.

### Erreurs fréquentes

- **Oublier d'échanger max et min.** Un primal max donne toujours un dual min, et inversement.
- **Mal transposer la matrice.** Le coefficient de $x_j$ dans la ligne $i$ devient le coefficient de $y_i$ dans la ligne duale $j$. Lis le primal par colonnes.
- **Garder une ligne $\ge$ telle quelle dans un max avec $y_i \ge 0$.** Multiplie-la d'abord par $-1$, ou donne-lui $y_i \le 0$ comme le dit le tableau du cours.
- **Oublier le signe moins sur $b$ après la transformation.** $-x_1 - x_2 \le -6$ met $-6y_3$ dans $W$, pas $+6y_3$.
- **Poser $y_i = 0$ pour une contrainte saturée.** Seule une contrainte avec un écart $> 0$ impose $y_i = 0$. Une contrainte saturée a souvent $y_i > 0$.
- **Ne pas vérifier $W = Z$.** Cette vérification d'une ligne attrape la plupart des erreurs.

### En une phrase

Échange max et min, échange $b$ et $c$, transpose la matrice, puis trouve la solution duale avec les écarts complémentaires et vérifie que $W = Z$.

## Learn (beginner)

### Ce que tu sauras faire

- Écrire le dual d'un max ou d'un min, même avec une contrainte $\ge$.
- Déduire la solution duale de l'optimum primal.
- Lire les valeurs duales dans le tableau final du simplexe.
- Expliquer ce qu'une valeur duale veut dire pour une ressource.

### Étape 1 : les deux faces d'une même pièce

Le **primal** est le problème qu'on te donne. Le patron d'une usine se demande : « Combien d'unités dois-je fabriquer pour gagner le plus ? »

Le **dual** est un problème jumeau, construit avec les mêmes nombres. Un acheteur veut toutes les ressources de l'usine et cherche le prix juste le plus bas. Le patron doit gagner au moins autant en les vendant qu'en produisant. Les variables $y_i$ de l'acheteur sont des prix.

Au meilleur point, les deux questions donnent le même nombre. Pour l'usine de la leçon normale, les deux donnent 280.

<details><summary>Essaie : dans le dual, que représente chaque variable y_i ?</summary>

Le prix d'une unité de la ressource $i$, celle de la contrainte primale $i$. C'est pour cela qu'il y a un $y_i$ par contrainte primale.

</details>

### Étape 2 : compter ce que tu vas écrire

- Chaque **contrainte** primale donne une **variable** duale.
- Chaque **variable** primale donne une **contrainte** duale.

Donc un primal avec 3 contraintes et 2 variables a un dual avec 3 variables et 2 contraintes. Compte d'abord : cela te donne la forme de ta réponse.

<details><summary>Essaie : un primal a 2 contraintes et 4 variables. Quelle est la forme de son dual ?</summary>

2 variables ($y_1, y_2$) et 4 contraintes, une par variable primale.

</details>

### Étape 3 : construire le dual, ligne par ligne

Prends $\max Z = 50x_1 + 60x_2$ avec $2x_1 + 2x_2 \le 10$ et $9x_1 + 4x_2 \le 36$.

1. Le max devient un min : $\min W$.
2. Les seconds membres 10 et 36 deviennent les coûts de $W$ : $W = 10y_1 + 36y_2$.
3. Lis la colonne de $x_1$ dans le primal : 2 et 9. Elle donne la première ligne duale, avec le profit 50 à droite : $2y_1 + 9y_2 \ge 50$.
4. Pareil pour $x_2$ : colonne 2 et 4, profit 60. Donc $2y_1 + 4y_2 \ge 60$.
5. Tous les $y_i \ge 0$.

Les signes suivent un motif : un max avec des lignes $\le$ donne un min avec des lignes $\ge$.

<details><summary>Essaie : écris le dual de max Z = 3x1 + x2 avec x1 + x2 ≤ 4 et 2x1 + x2 ≤ 6.</summary>

$\min W = 4y_1 + 6y_2$ avec $y_1 + 2y_2 \ge 3$ (colonne de $x_1$), $y_1 + y_2 \ge 1$ (colonne de $x_2$) et $y_1, y_2 \ge 0$.

</details>

### Étape 4 : une ligne $\ge$ dans un max

La recette de l'étape 3 demande un max avec seulement des lignes $\le$. Une ligne $\ge$ la casse. Multiplie donc cette ligne par $-1$, des deux côtés, et le signe s'inverse.

Exemple : $x_1 \ge 2$ devient $-x_1 \le -2$. Sa variable duale $y_3 \ge 0$ apparaît en $-2y_3$ dans $W$, et avec le coefficient $-1$ dans la ligne duale de $x_1$.

<details><summary>Essaie : que devient 3x1 + 2x2 ≥ 2690 ?</summary>

$-3x_1 - 2x_2 \le -2690$. Chaque nombre change de signe, second membre compris.

</details>

### Étape 5 : les deux réponses sont égales

Pour des points réalisables, le profit primal $Z$ n'est jamais au-dessus du coût dual $W$ (pour un primal max). C'est la **dualité faible** : le prix de l'acheteur est un plafond pour le profit du patron.

À l'optimum, les deux se rejoignent : $Z = W$. C'est la **dualité forte**. Donc une fois la solution duale trouvée, calculer $W$ vérifie ton travail.

<details><summary>Essaie : un primal max a Z = 21 à l'optimum. Que vaut le W optimal du dual ?</summary>

21 aussi. Si tu trouves une autre valeur, il y a une erreur quelque part.

</details>

### Étape 6 : les écarts complémentaires en mots simples

Deux règles simples relient les deux solutions. On les appelle les **écarts complémentaires**.

- Une ressource qui n'est pas épuisée a un prix 0. Si une contrainte a un écart $> 0$, son $y_i = 0$.
- Un produit que tu fabriques est « payé au juste prix ». Si $x_j > 0$, sa contrainte duale est une égalité.

Ces règles te donnent des équations, et les résoudre donne la solution duale.

<details><summary>Essaie : à l'optimum, x1 + x2 ≤ 8 donne 3 + 5 = 8. Peux-tu dire y1 = 0 ?</summary>

Non. La contrainte est saturée (pas d'écart), donc la première règle ne dit rien. Seule une contrainte avec un écart impose son $y_i$ à 0.

</details>

### Étape 7 : ce que veut dire une valeur duale

$y_i$ est le **prix fictif** de la ressource $i$ : de combien $Z$ grandirait avec une unité de plus de cette ressource. Un prix de 1,5 veut dire qu'une unité de plus ajoute 1,5 au profit.

Dans le tableau final du simplexe d'un max avec des lignes $\le$, tu peux le lire directement. C'est le $Z_j$ sous l'écart $s_i$, qui est l'opposé du $C_j - Z_j$ à cet endroit.

<details><summary>Essaie : la dernière ligne montre C_j − Z_j = −3/2 sous s1. Quel est le prix fictif de la ressource 1 ?</summary>

$3/2 = 1{,}5$. Une unité de plus de la ressource 1 ajouterait 1,5 au profit.

</details>

### Méthode pour l'examen : écrire le dual

1. Un max avec des lignes $\ge$ ? Multiplie chaque ligne $\ge$ par $-1$. (Pour un min, mets de la même façon toutes les lignes en $\ge$.)
2. Un $y_i \ge 0$ par ligne. Le max devient un min, ou le min devient un max.
3. Objectif : les seconds membres $b_i$ fois $y_i$.
4. Une ligne duale par variable primale : sa colonne de coefficients, avec $c_j$ à droite.
5. Signe des lignes duales : $\ge$ pour un dual min, $\le$ pour un dual max.

### Méthode pour l'examen : déduire la solution duale

1. Mets l'optimum primal dans chaque contrainte. Note lesquelles sont saturées et lesquelles ont un écart.
2. Écart $> 0$ : ce $y_i = 0$.
3. $x_j > 0$ : la ligne duale $j$ devient une égalité.
4. Résous le système. Vérifie $y_i \ge 0$ et $W = Z$.
5. Dis ce que veut dire chaque $y_i$ : la valeur d'une unité de plus de la ressource $i$.

### Exercice type examen, résolu lentement

**Exercice.** $\max Z = 2x_1 + 3x_2$ sous les contraintes $x_1 + x_2 \le 8$ (1), $x_1 + 3x_2 \le 18$ (2), $x_1 \ge 2$ (3) et $x_1, x_2 \ge 0$. Le simplexe donne $x_1 = 3$, $x_2 = 5$.

1. Vérifier la solution et donner $Z$.
2. Écrire le dual.
3. En déduire la solution duale et l'expliquer.

**1. Vérification.** (1) : $3 + 5 = 8$, saturée. (2) : $3 + 15 = 18$, saturée. (3) : $3 \ge 2$, surplus 1. Toutes les contraintes sont respectées. $Z = 6 + 15 = 21$.

**2. Dual.** La ligne (3) est $\ge$ dans un max, donc elle devient $-x_1 \le -2$. Trois lignes donnent $y_1, y_2, y_3 \ge 0$. Deux variables donnent deux lignes duales.

$$
\min W = 8y_1 + 18y_2 - 2y_3
$$

- La colonne de $x_1$ est $(1, 1, -1)$, profit 2 : $y_1 + y_2 - y_3 \ge 2$.
- La colonne de $x_2$ est $(1, 3, 0)$, profit 3 : $y_1 + 3y_2 \ge 3$.
- $y_1, y_2, y_3 \ge 0$.

**3. Solution duale.** La ligne (3) a un surplus de 1, donc $y_3 = 0$. $x_1$ et $x_2$ sont tous deux positifs, donc les deux lignes duales sont des égalités :

- $y_1 + y_2 = 2$
- $y_1 + 3y_2 = 3$

Soustrais la première de la seconde : $2y_2 = 1$, donc $y_2 = 0{,}5$. Puis $y_1 = 2 - 0{,}5 = 1{,}5$.

**Vérification.** $W = 8 \times 1{,}5 + 18 \times 0{,}5 - 0 = 12 + 9 = 21 = Z$. Tous les $y_i \ge 0$.

**Sens.** Une unité de plus de la ressource (1) ajoute 1,5 au profit, et une unité de plus de la ressource (2) ajoute 0,5. Le minimum $x_1 \ge 2$ est déjà dépassé, donc l'assouplir ne vaut rien.

### À retenir

- Une variable duale par contrainte, une contrainte duale par variable.
- Le max devient un min. $b$ et $c$ s'échangent. Lis le primal par colonnes.
- Dans un max, multiplie d'abord chaque ligne $\ge$ par $-1$.
- Écart $> 0$ donne $y_i = 0$. $x_j > 0$ donne une égalité.
- À l'optimum, $W = Z$. Vérifie-le toujours.

## Key points

- Chaque PL a un dual construit à partir des mêmes données.
- Max devient min. $c$ et $b$ échangent leurs rôles. $A$ est transposée.
- Dualité faible : $Z \le W$. Dualité forte : égalité à l'optimum.
- Les variables duales sont les prix fictifs des ressources.
- Écarts complémentaires : une contrainte non saturée a une variable duale nulle.
- Usine : $y = (20, 0, 10)$, $W = 280$.

## Cards

Q: Quel est le dual d'une maximisation avec des contraintes $\le$ ?
A: Une minimisation avec des contraintes $\ge$ et des variables positives.

Q: Que deviennent $c$ et $b$ dans le dual ?
A: Ils échangent leurs rôles : $b$ devient l'objectif et $c$ devient le second membre.

Q: À quoi est égale la matrice du dual ?
A: À la transposée $A^T$ de la matrice du primal.

Q: Dualité forte ?
A: Si un problème a une solution optimale, l'autre aussi, avec la même valeur optimale.

Q: Dualité faible ?
A: Toute valeur réalisable du dual est une borne supérieure de toute valeur réalisable du primal (maximisation).

Q: Qu'est-ce qu'un prix fictif ?
A: Le gain sur l'objectif pour une unité de plus d'une ressource, égal à la variable duale.

Q: Écarts complémentaires ?
A: Une contrainte non saturée a une variable duale nulle, et une variable duale positive signifie une contrainte saturée.

Q: Optimum du dual de l'usine ?
A: $y = (20, 0, 10)$ avec $W = 280$.

Q: Que fais-tu d'une contrainte $\ge$ dans un max avant d'écrire le dual ?
A: Tu la multiplies par $-1$, second membre compris, pour obtenir une contrainte $\le$.

Q: Une variable primale est $> 0$ à l'optimum. Que t'apprend-elle sur le dual ?
A: Sa contrainte duale est saturée : c'est une égalité.

Q: Comment déduire la solution duale de l'optimum primal ?
A: Pose $y_i = 0$ pour chaque contrainte avec un écart, écris les lignes duales des $x_j$ positifs en égalités, résous, et vérifie $W = Z$.

Q: Où lis-tu $y_i$ dans le tableau final d'un max avec des lignes $\le$ ?
A: Dans la ligne $Z_j$ sous l'écart $s_i$. Le $C_j - Z_j$ à cet endroit vaut $-y_i$.

Q: Dans le tableau du cours, que donne une contrainte $\ge$ d'un max dans le dual ?
A: Une variable duale $y_i \le 0$. Tu peux aussi multiplier la ligne par $-1$ d'abord et garder $y_i \ge 0$.

Q: Que donne une variable libre du primal dans le dual ?
A: Une contrainte d'égalité dans le dual.

Q: Comment le cours construit-il une borne inférieure pour $\min Z = 5x_1 + 6x_2$ avec $2x_1 + 3x_2 \ge 10$ et $x_1 + x_2 \ge 5$ ?
A: On combine les lignes pour que chaque coefficient reste au plus égal à celui de $Z$ : $C_1 + 3C_2$ donne $Z \ge 25$. Le dual cherche la meilleure combinaison de ce type.

Q: Exemple du cours : $\max 15x_1 + 25x_2$ a son optimum en $(12, 28)$ et la ligne (3) n'est pas saturée. Quelle est la solution duale ?
A: $y_3 = 0$, puis $y_1 + y_2 = 15$ et $3y_1 + y_2 = 25$, donc $y = (5, 10, 0)$ et $W = 880 = Z$.

## Quiz

### Le primal est un $\max$ avec trois contraintes $\le$ et deux variables. Combien de variables et de contraintes dans le dual ?
- [ ] 2 variables et 3 contraintes
- [x] 3 variables et 2 contraintes
- [ ] 3 variables et 3 contraintes
> Une variable duale par contrainte du primal, une contrainte duale par variable du primal.

### Quel est l'objectif dual pour l'usine ?
- [ ] $\min 50y_1 + 60y_2$
- [x] $\min 10y_1 + 36y_2 + 8y_3$
- [ ] $\max 10y_1 + 36y_2 + 8y_3$
> Les limites $b$ deviennent l'objectif, et le sens devient min.

### La matière $q$ a 6 kg inutilisés. Quel est son prix fictif ?
- [x] 0
- [ ] 6
- [ ] 36
> Une ressource non épuisée n'a pas de valeur supplémentaire.

### À l'optimum, $Z$ et $W$ sont :
- [ ] $Z < W$
- [x] Égaux
- [ ] $Z > W$
> Dualité forte : les deux valeurs optimales sont les mêmes.

### À l'optimum primal $(6, 8)$, la contrainte $x_1 + x_2 \ge 6$ donne 14. Que vaut sa variable duale ?
- [x] 0
- [ ] 8
- [ ] On ne peut pas savoir
> La contrainte a un surplus de 8, donc les écarts complémentaires donnent $y_3 = 0$.

### La dernière ligne d'un max montre $C_j - Z_j = -9/5$ sous l'écart $s_1$. Que vaut $y_1$ ?
- [ ] $-9/5$
- [x] $9/5$
- [ ] 0
> Sous un écart, $C_j - Z_j = -y_i$, donc $y_1 = 9/5 = 1{,}8$.

## Practice

1. Écris le dual de $\min Z = 20x_1 + 40x_2$ avec $2x_1 + x_2 \ge 16$, $x_1 + x_2 \ge 12$, $x_1 + 3x_2 \ge 18$ et $x_1, x_2 \ge 0$.
   <details><summary>Solution</summary>

   $\max W = 16y_1 + 12y_2 + 18y_3$ avec $2y_1 + y_2 + y_3 \le 20$, $y_1 + y_2 + 3y_3 \le 40$ et $y \ge 0$.

   </details>

2. Vérifie que $y = (20, 0, 10)$ est réalisable pour le dual de l'usine.
   <details><summary>Solution</summary>

   Première contrainte : $40 + 0 + 10 = 50 \ge 50$. Deuxième : $40 + 0 + 20 = 60 \ge 60$. Les deux sont vérifiées avec égalité. $W = 200 + 0 + 80 = 280$.

   </details>

3. L'optimum de $\min Z = 6x_1 + 4x_2$ avec $x_1 + x_2 \ge 5$, $2x_1 + x_2 \ge 6$ et $x_1, x_2 \ge 0$ est $x_1 = 1$, $x_2 = 4$. Écris le dual et déduis sa solution.
   <details><summary>Solution</summary>

   Le primal est un min avec des lignes $\ge$, donc le dual est un max avec des lignes $\le$ : $\max W = 5y_1 + 6y_2$ avec $y_1 + 2y_2 \le 6$, $y_1 + y_2 \le 4$ et $y_1, y_2 \ge 0$.

   $Z = 6 + 16 = 22$. Les deux contraintes sont saturées ($1 + 4 = 5$ et $2 + 4 = 6$), donc aucun $y_i$ n'est forcé à 0. Les deux $x_j$ sont positifs, donc $y_1 + 2y_2 = 6$ et $y_1 + y_2 = 4$. La soustraction donne $y_2 = 2$, puis $y_1 = 2$. Vérification : $W = 10 + 12 = 22 = Z$.

   </details>

4. Type examen. $\max Z = 5x_1 + 4x_2$ avec $x_1 + x_2 \le 10$ (1), $2x_1 + x_2 \le 16$ (2), $x_1 + 2x_2 \ge 8$ (3) et $x_1, x_2 \ge 0$. Le simplexe donne $x_1 = 6$, $x_2 = 4$. Écris le dual, déduis sa solution et explique-la.
   <details><summary>Solution</summary>

   La ligne (3) devient $-x_1 - 2x_2 \le -8$. Dual : $\min W = 10y_1 + 16y_2 - 8y_3$ avec $y_1 + 2y_2 - y_3 \ge 5$, $y_1 + y_2 - 2y_3 \ge 4$ et $y_1, y_2, y_3 \ge 0$.

   $Z = 30 + 16 = 46$. La ligne (3) donne $6 + 8 = 14$, surplus 6, donc $y_3 = 0$. Les lignes (1) et (2) sont saturées. Les deux $x_j > 0$, donc $y_1 + 2y_2 = 5$ et $y_1 + y_2 = 4$. La soustraction donne $y_2 = 1$, puis $y_1 = 3$.

   Vérification : $W = 30 + 16 - 0 = 46 = Z$. Une unité de plus de la ressource (1) vaut 3, une de plus de la ressource (2) vaut 1, et le minimum (3) vaut 0.

   </details>

5. Exercice du cours. $\min Z = 2x_1 + 5x_2 + 3x_3$ avec $x_1 \ge 10$ (1), $x_2 \ge 15$ (2), $x_1 + 2x_2 + x_3 \ge 60$ (3), $2x_1 + x_2 + 2x_3 \ge 95$ (4) et $x_1, x_2, x_3 \ge 0$. Donne le dual (D), résous-le par le simplexe, puis déduis l'optimum de (P).
   <details><summary>Solution</summary>

   Un min avec des lignes $\ge$ donne un max avec des lignes $\le$ et $y \ge 0$. Lis les colonnes de $x_1$, $x_2$, $x_3$ : $\max W = 10y_1 + 15y_2 + 60y_3 + 95y_4$ avec $y_1 + y_3 + 2y_4 \le 2$, $y_2 + 2y_3 + y_4 \le 5$, $y_3 + 2y_4 \le 3$ et $y \ge 0$.

   Ajoute les écarts $s_1, s_2, s_3$. La première base est $s_1 = 2$, $s_2 = 5$, $s_3 = 3$, et $C_j - Z_j$ vaut $10, 15, 60, 95$ sous $y_1$ à $y_4$.

   - Itération 1 : $y_4$ entre avec 95. Rapports $2/2 = 1$, $5/1 = 5$, $3/2 = 1{,}5$ : $s_1$ sort. $y_4 = 1$, $W = 95$.
   - Itération 2 : $C_j - Z_j$ vaut $-75/2$, $15$, $25/2$, $0$. $y_2$ entre avec 15. Seule la ligne $s_2$ a un coefficient positif, rapport $4/1$ : $s_2$ sort. $y_2 = 4$, $W = 155$.

   La dernière ligne vaut $-30, 0, -10, 0$ sous $y_1$ à $y_4$ et $-40, -15, 0$ sous $s_1, s_2, s_3$. Rien n'est positif, donc $y = (0, 4, 0, 1)$ avec $W = 155$.

   Les valeurs du primal se lisent sous les écarts, comme moins $C_j - Z_j$ : $x_1 = 40$, $x_2 = 15$, $x_3 = 0$. Vérification : $Z = 80 + 75 = 155 = W$. Les lignes (2) et (4) sont saturées ($15$ et $80 + 15 = 95$), ce qui colle avec $y_2, y_4 > 0$.

   </details>

6. Type examen, simplexe puis dual (exemple du cours, partie 2). $\max Z = 300x_1 + 500x_2$ avec $x_1 \le 4$ (1), $2x_2 \le 12$ (2), $3x_1 + 2x_2 \le 18$ (3) et $x_1, x_2 \ge 0$. Les variables d'écart sont $x_3, x_4, x_5$. Le tableau final du simplexe du cours a $Z_j = (300, 500, 0, 150, 100)$ et $C_j - Z_j = (0, 0, 0, -150, -100)$ sous $x_1$ à $x_5$, avec $x_1 = 2$, $x_2 = 6$, $x_3 = 2$. (1) Écris le dual. (2) Lis sa solution dans le tableau. (3) Vérifie-la avec les écarts complémentaires et $W = Z$.
   <details><summary>Solution</summary>

   **1. Le dual.** Un max avec trois lignes $\le$ donne un min avec trois variables $y_1, y_2, y_3 \ge 0$. Lis les colonnes de $x_1$ et $x_2$ : $\min W = 4y_1 + 12y_2 + 18y_3$ avec $y_1 + 3y_3 \ge 300$, $2y_2 + 2y_3 \ge 500$ et $y_1, y_2, y_3 \ge 0$.

   **2. Dans le tableau.** $y_i$ est le $Z_j$ sous l'écart de la ligne $i$, donc moins son $C_j - Z_j$. Sous $x_3, x_4, x_5$ : $y_1 = 0$, $y_2 = 150$, $y_3 = 100$.

   **3. Vérification.** La ligne (1) donne $x_1 = 2 < 4$, écart 2, donc $y_1 = 0$ est imposé. Les lignes (2) et (3) sont saturées ($12$ et $6 + 12 = 18$). Les deux $x_j > 0$, donc les deux lignes du dual sont des égalités : $0 + 3 \times 100 = 300$ et $2 \times 150 + 2 \times 100 = 500$. Et $W = 0 + 1800 + 1800 = 3600 = Z$.

   Sens : une unité de plus de la ressource (2) ajouterait 150 à $Z$, une de plus de la ressource (3) ajouterait 100, et la ressource (1) vaut 0 parce qu'il en reste 2 unités.

   </details>
