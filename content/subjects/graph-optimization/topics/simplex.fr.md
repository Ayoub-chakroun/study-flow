---
id: simplex
title: L'algorithme du simplexe (tableau Cj − Zj)
lang: fr
---

## Learn

L'**algorithme du simplexe** résout un programme linéaire (PL) avec un nombre quelconque de variables. Il part du sommet $(0, 0)$ de la région réalisable et saute vers un sommet voisin meilleur, jusqu'à ce qu'aucun voisin ne soit meilleur. Le cours l'écrit dans un tableau avec deux lignes en bas, $Z_j$ et $C_j - Z_j$. Utilise exactement cette disposition à l'examen.

### Étape 0 : forme standard

On ajoute une **variable d'écart** à chaque contrainte $\le$. C'est la quantité non utilisée de cette ressource, et elle coûte 0 dans $Z$.

$$
\max Z = 300x_1 + 500x_2 \quad \text{s.c.} \quad
\begin{cases}
x_1 + x_3 = 4 \\
2x_2 + x_4 = 12 \\
3x_1 + 2x_2 + x_5 = 18 \\
x_1, \dots, x_5 \ge 0
\end{cases}
$$

Les variables d'écart $x_3, x_4, x_5$ forment la première **base** (B). En posant $x_1 = x_2 = 0$, on obtient $x_3 = 4$, $x_4 = 12$, $x_5 = 18$.

### Le tableau

| $C_j$ | | | 300 | 500 | 0 | 0 | 0 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $C_B$ | **B** | **b** | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| 0 | $x_3$ | 4 | 1 | 0 | 1 | 0 | 0 |
| 0 | $x_4$ | 12 | 0 | 2 | 0 | 1 | 0 |
| 0 | $x_5$ | 18 | 3 | 2 | 0 | 0 | 1 |
| | $Z_j$ | 0 | 0 | 0 | 0 | 0 | 0 |
| | $C_j - Z_j$ | | 300 | 500 | 0 | 0 | 0 |

- $C_j$ : le coût de chaque variable dans $Z$.
- $C_B$ : le coût de la variable en base sur cette ligne.
- $Z_j$ d'une colonne : multiplier la colonne par $C_B$ et additionner. Sous **b**, cela donne la valeur actuelle de $Z$.

### Une itération (maximisation)

1. **Test d'arrêt.** Si aucun $C_j - Z_j$ n'est positif, la solution est optimale.
2. **Variable entrante** : la colonne au **plus grand** $C_j - Z_j$ **positif**.
3. **Variable sortante** : diviser chaque $b$ par le coefficient de la colonne entrante, seulement là où ce coefficient est **strictement positif**. Le **plus petit** rapport donne la ligne du pivot.
4. **Pivotage.** Diviser la ligne du pivot par le pivot. Mettre à jour chaque autre case avec la **règle du rectangle** :

$$
a' = a - \frac{b \times c}{\text{pivot}}
$$

Ici $b$ est sur la même ligne que $a$ mais dans la colonne du pivot, et $c$ est dans la même colonne que $a$ mais sur la ligne du pivot.

5. Recalculer $Z_j$ et $C_j - Z_j$, puis revenir à l'étape 1.

### Exemple corrigé (du cours)

**Itération 1.** Le plus grand $C_j - Z_j$ est 500, donc $x_2$ entre. Rapports : la ligne $x_3$ a 0 (on l'ignore), $12/2 = 6$, $18/2 = 9$. Le plus petit est 6, donc $x_4$ sort. Le pivot vaut 2.

La ligne $x_5$ change avec la règle du rectangle. Pour $b$ : $18 - \frac{2 \times 12}{2} = 6$. Pour $x_4$ : $0 - \frac{2 \times 1}{2} = -1$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 0 | 1 | 0 | 0 |
| 500 | $x_2$ | 6 | 0 | 1 | 0 | 1/2 | 0 |
| 0 | $x_5$ | 6 | 3 | 0 | 0 | -1 | 1 |
| | $Z_j$ | 3000 | 0 | 500 | 0 | 250 | 0 |
| | $C_j - Z_j$ | | 300 | 0 | 0 | -250 | 0 |

On est en $(0, 6)$ avec $Z = 3000$. Il reste une valeur positive (300), donc on continue.

**Itération 2.** $x_1$ entre. Rapports : $4/1 = 4$, la ligne $x_2$ a 0 (on l'ignore), $6/3 = 2$. Donc $x_5$ sort et le pivot vaut 3.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 2 | 0 | 0 | 1 | 1/3 | -1/3 |
| 500 | $x_2$ | 6 | 0 | 1 | 0 | 1/2 | 0 |
| 300 | $x_1$ | 2 | 1 | 0 | 0 | -1/3 | 1/3 |
| | $Z_j$ | 3600 | 300 | 500 | 0 | 150 | 100 |
| | $C_j - Z_j$ | | 0 | 0 | 0 | -150 | -100 |

Aucun $C_j - Z_j$ n'est positif : on s'arrête. L'optimum est $x_1 = 2$, $x_2 = 6$, $Z = 3600$. L'écart $x_3 = 2$ signifie que 2 unités de la première ressource restent inutilisées.

```steps
Le même exemple, un geste à la fois.

step: On part de $(0, 0)$ avec $Z = 0$. Les écarts $x_3, x_4, x_5$ forment la base.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 0 | 1 | 0 | 0 |
| 0 | $x_4$ | 12 | 0 | 2 | 0 | 1 | 0 |
| 0 | $x_5$ | 18 | 3 | 2 | 0 | 0 | 1 |
|  | $Z_j$ | 0 | 0 | 0 | 0 | 0 | 0 |
|  | $C_j - Z_j$ |  | 300 | 500 | 0 | 0 | 0 |

step: Le plus grand $C_j - Z_j$ vaut 500, sous $x_2$. Donc $x_2$ entre.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 0 | 1 | 0 | 0 |
| 0 | $x_4$ | 12 | 0 | 2 | 0 | 1 | 0 |
| 0 | $x_5$ | 18 | 3 | 2 | 0 | 0 | 1 |
|  | $Z_j$ | 0 | 0 | 0 | 0 | 0 | 0 |
|  | $C_j - Z_j$ |  | 300 | <mark>500</mark> | 0 | 0 | 0 |

step: Rapports sur la colonne de $x_2$ : $12/2 = 6$ et $18/2 = 9$ (la ligne de $x_3$ a 0, on l'ignore). 6 est plus petit, donc $x_4$ sort, et le pivot est 2.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 0 | 1 | 0 | 0 |
| 0 | $x_4$ | 12 | 0 | <mark>2</mark> | 0 | 1 | 0 |
| 0 | $x_5$ | 18 | 3 | 2 | 0 | 0 | 1 |
|  | $Z_j$ | 0 | 0 | 0 | 0 | 0 | 0 |
|  | $C_j - Z_j$ |  | 300 | 500 | 0 | 0 | 0 |

step: Pivot : on divise la ligne de $x_2$ par 2, règle du rectangle ailleurs. On est en $(0, 6)$, $Z = 3000$. 300 est encore positif.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 0 | 1 | 0 | 0 |
| 500 | $x_2$ | 6 | 0 | 1 | 0 | 1/2 | 0 |
| 0 | $x_5$ | 6 | 3 | 0 | 0 | -1 | 1 |
|  | $Z_j$ | <mark>3000</mark> | 0 | 500 | 0 | 250 | 0 |
|  | $C_j - Z_j$ |  | 300 | 0 | 0 | -250 | 0 |

step: $x_1$ entre (300). Rapports : $4/1 = 4$ et $6/3 = 2$. Donc $x_5$ sort, et le pivot est 3.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 0 | 1 | 0 | 0 |
| 500 | $x_2$ | 6 | 0 | 1 | 0 | 1/2 | 0 |
| 0 | $x_5$ | 6 | <mark>3</mark> | 0 | 0 | -1 | 1 |
|  | $Z_j$ | 3000 | 0 | 500 | 0 | 250 | 0 |
|  | $C_j - Z_j$ |  | <mark>300</mark> | 0 | 0 | -250 | 0 |

step: Aucun $C_j - Z_j$ n'est positif : on s'arrête. L'optimum est $x_1 = 2$, $x_2 = 6$, $Z = 3600$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 2 | 0 | 0 | 1 | 1/3 | -1/3 |
| 500 | $x_2$ | 6 | 0 | 1 | 0 | 1/2 | 0 |
| 300 | $x_1$ | 2 | 1 | 0 | 0 | -1/3 | 1/3 |
|  | $Z_j$ | <mark>3600</mark> | 300 | 500 | 0 | 150 | 100 |
|  | $C_j - Z_j$ |  | 0 | 0 | 0 | -150 | -100 |
```

<figure class="fig">
<svg viewBox="0 0 340 282" role="img" aria-label="Étapes du simplexe de (0, 0) à l'optimum">
<rect class="f-a" x="6" y="4" width="180" height="54" rx="6"/>
<text class="" x="96" y="27.1">(0, 0)</text>
<text class="" x="96" y="46.1">Z = 0</text>
<path class="f-line" d="M96.0,58.0 L96.0,105.0"/>
<polygon class="f-head" points="96.0,114.0 90.0,103.0 102.0,103.0"/>
<text class="f-s f-ink f-halo" x="110" y="91.0">x2 entre, x4 sort</text>
<rect class="f-a" x="6" y="114" width="180" height="54" rx="6"/>
<text class="" x="96" y="137.1">(0, 6)</text>
<text class="" x="96" y="156.1">Z = 3000</text>
<path class="f-line" d="M96.0,168.0 L96.0,215.0"/>
<polygon class="f-head" points="96.0,224.0 90.0,213.0 102.0,213.0"/>
<text class="f-s f-ink f-halo" x="110" y="201.0">x1 entre, x5 sort</text>
<rect class="f-g" x="6" y="224" width="180" height="54" rx="6"/>
<text class="" x="96" y="247.1">(2, 6)</text>
<text class="" x="96" y="266.1">Z = 3600 ✔</text>
</svg>
</figure>
<p class="caption">Chaque itération est un saut vers un meilleur sommet de la région réalisable.</p>

<details><summary>Vérifie-toi : à l'itération 1, pourquoi ignore-t-on la ligne x3 dans le test des rapports ?</summary>

Son coefficient dans la colonne $x_2$ vaut 0. Augmenter $x_2$ n'utilise jamais cette ressource, donc elle ne limite jamais $x_2$. Seuls les coefficients strictement positifs donnent un rapport.

</details>

### Minimisation

Même tableau, mais les règles s'inversent : la variable entrante a le $C_j - Z_j$ **le plus négatif**, et on s'arrête quand tous les $C_j - Z_j \ge 0$. Les contraintes $\ge$ demandent des variables artificielles : voir la leçon suivante (méthode du grand M).

### Erreurs fréquentes

- **Choisir la colonne entrante dans la ligne $Z_j$.** Le choix se fait sur la ligne $C_j - Z_j$.
- **Prendre le plus grand rapport, ou diviser par un coefficient nul ou négatif.** Seuls les coefficients strictement positifs donnent un rapport, et le plus petit gagne.
- **Oublier de changer $C_B$ quand une nouvelle variable entre en base.** La ligne $Z_j$ suivante serait alors fausse.
- **Lire la réponse dans la mauvaise colonne.** La valeur d'une variable de base est dans **b**, et toutes les autres variables valent 0.

### En une phrase

Ajoute un écart par ligne $\le$. Ensuite le plus grand $C_j - Z_j$ positif entre, le plus petit rapport sort, et tu t'arrêtes quand aucun $C_j - Z_j$ n'est positif.

## Learn (beginner)

### Ce que tu sauras faire

- Mettre un programme linéaire sous forme standard avec des variables d'écart.
- Construire le premier tableau du simplexe et ses deux lignes du bas.
- Choisir la variable entrante et la variable sortante, et pivoter avec la règle du rectangle.
- Savoir quand s'arrêter et lire la réponse dans le dernier tableau.

### Étape 1 : l'idée, marcher de sommet en sommet

Imagine la région réalisable comme une pierre taillée. Tu pars du sommet $(0, 0)$, où tu ne produis rien et ne gagnes rien. Tu regardes les sommets voisins et tu vas vers un qui rapporte plus. Tu recommences jusqu'à ce qu'aucun voisin ne soit meilleur. Ce sommet est le meilleur. Le tableau du simplexe, c'est cette marche écrite avec des nombres.

<details><summary>Essaie : pourquoi la marche part-elle de (0, 0) ?</summary>

Ne rien produire respecte toujours des contraintes $\le$ dont les seconds membres sont positifs, donc $(0, 0)$ est un sommet qu'on est sûr d'avoir.

</details>

### Étape 2 : les variables d'écart

Un tableau traite des égalités, pas des inégalités. Chaque contrainte $\le$ reçoit donc une **variable d'écart** : ce qui reste de cette ressource. $x_1 + x_2 \le 4$ devient $x_1 + x_2 + x_3 = 4$. Un écart ne rapporte rien, son coût dans $Z$ vaut 0.

En $(0, 0)$, rien n'est utilisé, donc chaque écart vaut son second membre. C'est pour ça que les écarts forment la première **base**.

<details><summary>Essaie : écris x1 + 3x2 ≤ 9 avec un écart x4. Combien vaut x4 en (0, 0) ?</summary>

$x_1 + 3x_2 + x_4 = 9$. En $(0, 0)$, $x_4 = 9$.

</details>

### Étape 3 : les deux lignes du bas

- $C_j$ est ce que rapporte une unité de la variable $j$.
- $Z_j$ est la colonne multipliée par $C_B$, puis additionnée. Sous **b**, c'est la valeur actuelle de $Z$.
- $C_j - Z_j$ est le **gain net** d'une unité de plus de $j$.

Un gain net positif veut dire « en produire plus fait monter $Z$ ». En maximisation, le **plus grand** $C_j - Z_j$ **positif** entre dans la base.

<details><summary>Essaie : la ligne du bas est C_j − Z_j = (3, 2, 0, 0, 0). Quelle variable entre ?</summary>

$x_1$, avec 3, la plus grande valeur positive.

</details>

### Étape 4 : qui sort ? Le plus petit rapport

Tu fais grandir la variable entrante jusqu'à ce qu'une ressource soit épuisée. Pour chaque ligne, divise **b** par le coefficient de la colonne entrante, seulement si ce coefficient est **strictement positif**. Le plus petit rapport s'épuise en premier, sa ligne sort. Le coefficient à ce croisement est le **pivot**.

<details><summary>Essaie : b = (4, 9, 3) et la colonne entrante est (1, 1, 1). Quelle ligne sort ?</summary>

Rapports 4, 9 et 3. Le plus petit est 3, donc la troisième ligne sort, et le pivot vaut 1.

</details>

### Étape 5 : pivoter avec la règle du rectangle

1. Divise la ligne du pivot par le pivot. Change son $C_B$ et son nom pour la variable entrante.
2. Pour toute autre case $a$ : trace un rectangle avec $a$ et le pivot aux coins opposés. Les deux autres coins sont $b$ (même ligne que $a$) et $c$ (même colonne que $a$). La nouvelle valeur est

$$a' = a - \frac{b \times c}{\text{pivot}}$$

3. Recalcule $Z_j$ et $C_j - Z_j$.

Un raccourci : une ligne qui a 0 dans la colonne du pivot ne change pas.

<details><summary>Essaie : a = 9, b = 1, c = 3, pivot = 1. Quelle est la nouvelle valeur ?</summary>

$9 - \frac{1 \times 3}{1} = 6$.

</details>

### Étape 6 : s'arrêter et lire la réponse

Arrête-toi quand aucun $C_j - Z_j$ n'est positif. Chaque variable de la base vaut sa valeur dans **b**. Toutes les autres valent 0. $Z$ est le $Z_j$ sous **b**. Un écart qui reste dans la base dit combien de cette ressource reste inutilisé.

<details><summary>Essaie : à la fin, x4 est dans la base avec b = 3. Qu'est-ce que ça veut dire ?</summary>

3 unités de la deuxième ressource ne sont pas utilisées à l'optimum.

</details>

### Méthode pour l'examen : une itération du simplexe

1. Écris la forme standard : un écart par contrainte $\le$, coût 0.
2. Premier tableau : les écarts dans la base, $C_B = 0$, $Z = 0$.
3. Entrante : le plus grand $C_j - Z_j$ positif. Écris « x? entre, car ... ».
4. Sortante : rapports $b / \text{coefficient}$ avec coefficient $> 0$ seulement. Écris chaque rapport, entoure le plus petit.
5. Pivotage : divise la ligne du pivot, règle du rectangle ailleurs, mets à jour $C_B$.
6. Recalcule $Z_j$ et $C_j - Z_j$. Vérifie que $Z$ a augmenté.
7. Plus de $C_j - Z_j$ positif : arrête, et écris la solution avec chaque variable et $Z$.

### Exercice type examen, résolu lentement

**Exercice.** $\max Z = 3x_1 + 2x_2$ sous les contraintes $x_1 + x_2 \le 4$, $x_1 + 3x_2 \le 9$, $x_1 \le 3$, $x_1, x_2 \ge 0$.

1. Écris la forme standard.
2. Résous par la méthode du simplexe.
3. Donne la solution optimale et dis quelle ressource n'est pas entièrement utilisée.

**1. Forme standard.** Un écart par contrainte, chacun de coût 0 :

$$
\max Z = 3x_1 + 2x_2 \quad \text{s.c.} \quad
\begin{cases}
x_1 + x_2 + x_3 = 4 \\
x_1 + 3x_2 + x_4 = 9 \\
x_1 + x_5 = 3 \\
x_1, \dots, x_5 \ge 0
\end{cases}
$$

**2. Les tableaux.**

```steps
Avance avec Suivant d'un tableau au suivant. La case à regarder est surlignée.

step: Tableau 0. La base est formée des écarts : $x_3 = 4$, $x_4 = 9$, $x_5 = 3$, et $Z = 0$. Le plus grand $C_j - Z_j$ positif est 3, donc $x_1$ entre.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 1 | 1 | 0 | 0 |
| 0 | $x_4$ | 9 | 1 | 3 | 0 | 1 | 0 |
| 0 | $x_5$ | 3 | 1 | 0 | 0 | 0 | 1 |
|  | $Z_j$ | 0 | 0 | 0 | 0 | 0 | 0 |
|  | $C_j - Z_j$ |  | <mark>3</mark> | 2 | 0 | 0 | 0 |

step: Rapports dans la colonne $x_1$ : $4/1 = 4$, $9/1 = 9$, $3/1 = 3$. Le plus petit est 3, donc $x_5$ sort. Le pivot vaut 1.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 1 | 1 | 0 | 0 |
| 0 | $x_4$ | 9 | 1 | 3 | 0 | 1 | 0 |
| 0 | $x_5$ | 3 | <mark>1</mark> | 0 | 0 | 0 | 1 |
|  | $Z_j$ | 0 | 0 | 0 | 0 | 0 | 0 |
|  | $C_j - Z_j$ |  | 3 | 2 | 0 | 0 | 0 |

step: Tableau 1, après le pivotage. La ligne $x_1$ est recopiée (pivot 1). Règle du rectangle, par exemple le $b$ de $x_4$ : $9 - \frac{1 \times 3}{1} = 6$. Maintenant $Z = 3 \times 3 = 9$. 2 est encore positif, donc $x_2$ entre.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 1 | 0 | 1 | 1 | 0 | -1 |
| 0 | $x_4$ | 6 | 0 | 3 | 0 | 1 | -1 |
| 3 | $x_1$ | 3 | 1 | 0 | 0 | 0 | 1 |
|  | $Z_j$ | <mark>9</mark> | 3 | 0 | 0 | 0 | 3 |
|  | $C_j - Z_j$ |  | 0 | <mark>2</mark> | 0 | 0 | -3 |

step: Rapports dans la colonne $x_2$ : $1/1 = 1$, $6/3 = 2$, et la ligne $x_1$ a 0, on l'ignore. Le plus petit est 1 : $x_3$ sort. Le pivot vaut 1.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 1 | 0 | <mark>1</mark> | 1 | 0 | -1 |
| 0 | $x_4$ | 6 | 0 | 3 | 0 | 1 | -1 |
| 3 | $x_1$ | 3 | 1 | 0 | 0 | 0 | 1 |
|  | $Z_j$ | 9 | 3 | 0 | 0 | 0 | 3 |
|  | $C_j - Z_j$ |  | 0 | 2 | 0 | 0 | -3 |

step: Tableau 2. Aucun $C_j - Z_j$ n'est positif : on s'arrête. $x_2 = 1$, $x_4 = 3$, $x_1 = 3$, et $Z = 2 \times 1 + 3 \times 3 = 11$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | $x_2$ | 1 | 0 | 1 | 1 | 0 | -1 |
| 0 | $x_4$ | 3 | 0 | 0 | -3 | 1 | 2 |
| 3 | $x_1$ | 3 | 1 | 0 | 0 | 0 | 1 |
|  | $Z_j$ | <mark>11</mark> | 3 | 2 | 2 | 0 | 1 |
|  | $C_j - Z_j$ |  | 0 | 0 | -2 | 0 | -1 |
```


Deux itérations : $(0, 0)$ avec $Z = 0$, puis $(3, 0)$ avec $Z = 9$, puis $(3, 1)$ avec $Z = 11$. $Z$ a augmenté à chaque fois, comme il se doit.

**3. Solution.** $x_1 = 3$, $x_2 = 1$, $Z = 11$. Les écarts : $x_3 = 0$ et $x_5 = 0$, donc la première et la troisième contrainte sont saturées. $x_4 = 3$, donc il reste 3 unités de la deuxième ressource : $3 + 3 \times 1 = 6 \le 9$.

### À retenir

- Un écart par contrainte $\le$, coût 0. Les écarts sont la première base.
- Max : le plus grand $C_j - Z_j$ positif entre.
- Le plus petit rapport $b / \text{coefficient}$, coefficient $> 0$ seulement, sort.
- Règle du rectangle : $a' = a - (b \times c) / \text{pivot}$. Une ligne avec 0 dans la colonne du pivot ne change pas.
- Arrête quand aucun $C_j - Z_j$ n'est positif. Les variables de base se lisent dans **b**, les autres valent 0.

## Key points

- Forme standard : une variable d'écart (coût 0) par contrainte $\le$ ; les écarts forment la première base.
- $Z_j$ = somme de ($C_B$ × colonne) ; $C_j - Z_j$ est le gain net d'une unité de $j$.
- Max : le plus grand $C_j - Z_j$ positif entre ; arrêt quand aucun n'est positif.
- Min : le $C_j - Z_j$ le plus négatif entre ; arrêt quand tous sont $\ge 0$.
- Variable sortante : plus petit rapport $b / \text{coefficient}$, avec coefficient $> 0$ seulement.
- Règle du rectangle : $a' = a - (b \times c)/\text{pivot}$.
- Exemple du cours : $(0,0) \to (0,6) \to (2,6)$, $Z = 3600$.

## Cards

Q: Qu'est-ce qu'une variable d'écart ?
A: La quantité non utilisée d'une ressource. Elle transforme une contrainte $\le$ en équation et coûte 0 dans $Z$.

Q: Quelles variables sont en base au départ ?
A: Les variables d'écart.

Q: Comment calcule-t-on $Z_j$ ?
A: Multiplier la colonne par la colonne $C_B$ et additionner. Sous **b**, cela donne le $Z$ actuel.

Q: Variable entrante en maximisation ?
A: La colonne au plus grand $C_j - Z_j$ positif.

Q: Variable entrante en minimisation ?
A: La colonne au $C_j - Z_j$ le plus négatif.

Q: Comment choisit-on la variable sortante ?
A: Le plus petit rapport $b / \text{coefficient}$, en n'utilisant que les coefficients strictement positifs de la colonne entrante.

Q: Énonce la règle du rectangle.
A: $a' = a - (b \times c)/\text{pivot}$, avec $b$ sur la ligne de $a$ dans la colonne du pivot et $c$ dans la colonne de $a$ sur la ligne du pivot.

Q: Quand le simplexe s'arrête-t-il en maximisation ?
A: Quand aucun $C_j - Z_j$ n'est positif.

Q: Optimum de l'exemple du cours ($\max 300x_1 + 500x_2$) ?
A: $x_1 = 2$, $x_2 = 6$, $Z = 3600$.

## Quiz

### Dans le premier tableau, $C_j - Z_j = (300, 500, 0, 0, 0)$. Quelle variable entre ?
- [ ] $x_1$
- [x] $x_2$
- [ ] $x_3$
> En maximisation, le plus grand $C_j - Z_j$ positif entre : 500, donc $x_2$.

### La colonne entrante est $(0, 2, 2)$ et $b = (4, 12, 18)$. Quelle ligne sort ?
- [ ] La ligne $x_3$, rapport 4/0
- [x] La ligne $x_4$, rapport 6
- [ ] La ligne $x_5$, rapport 9
> Un coefficient nul ne donne pas de rapport. Entre 6 et 9, le plus petit l'emporte.

### Règle du rectangle : $a = 18$, $b = 2$, $c = 12$, pivot $= 2$. Que vaut $a'$ ?
- [ ] 12
- [x] 6
- [ ] 9
> $18 - (2 \times 12)/2 = 18 - 12 = 6$.

### Quand arrête-t-on une maximisation ?
- [ ] Quand tous les $Z_j$ valent 0
- [x] Quand aucun $C_j - Z_j$ n'est positif
- [ ] Après deux itérations
> Un $C_j - Z_j$ positif signifie que le bénéfice peut encore augmenter.

### En minimisation, quelle variable entre ?
- [ ] Le plus grand $C_j - Z_j$ positif
- [x] Le $C_j - Z_j$ le plus négatif
- [ ] Le plus petit $C_j$
> Les règles s'inversent : une valeur nette négative fait baisser le coût.

## Practice

1. Résous avec le tableau $C_j - Z_j$ : $\max Z = 50x_1 + 60x_2$, s.c. $x_1 + 2x_2 \le 8$, $2x_1 + 2x_2 \le 10$, $9x_1 + 4x_2 \le 36$ (exemple du cours, partie 1).
   <details><summary>Solution</summary>

   Écarts $x_3, x_4, x_5$. Premier tableau : $C_j - Z_j = (50, 60, 0, 0, 0)$, donc $x_2$ entre. Rapports $8/2 = 4$, $10/2 = 5$, $36/4 = 9$ : $x_3$ sort (pivot 2).

   Deuxième tableau : $x_2 = 4$, $x_4 = 2$, $x_5 = 20$, $Z = 240$, $C_j - Z_j = (20, 0, -30, 0, 0)$. Donc $x_1$ entre. Rapports : ligne $x_2$ $4/(1/2) = 8$, ligne $x_4$ $2/1 = 2$, ligne $x_5$ $20/7 \approx 2{,}86$ : $x_4$ sort (pivot 1).

   Troisième tableau : $x_1 = 2$, $x_2 = 3$, $x_5 = 6$, $Z = 280$, $C_j - Z_j = (0, 0, -10, -20, 0)$. Aucune valeur positive : optimal, $x_1 = 2$, $x_2 = 3$, $Z = 280$.

   </details>

2. Pourquoi ne peut-on pas calculer de rapport quand le coefficient est négatif ?
   <details><summary>Solution</summary>

   Un coefficient négatif signifie que cette ressource augmente quand la variable entrante augmente, donc elle ne s'épuise jamais. Elle ne peut pas limiter la variable. Seuls les coefficients strictement positifs donnent une limite.

   </details>

3. Dans le tableau final du cours, $C_j - Z_j$ vaut $-150$ sous $x_4$. Que signifie-t-il ?
   <details><summary>Solution</summary>

   Forcer une unité de $x_4$ (laisser une unité de la deuxième ressource inutilisée) ferait baisser $Z$ de 150. C'est aussi le prix fictif (prix dual) de cette ressource, qu'on retrouvera en dualité.

   </details>

4. TD 2, exercice 2. $\max Z = 6x_1 + 7x_2 + 8x_3$ sous les contraintes $x_1 + 2x_2 + x_3 \le 100$, $3x_1 + 4x_2 + 2x_3 \le 120$, $2x_1 + 6x_2 + 4x_3 \le 200$ et $x_1, x_2, x_3 \ge 0$. (1) Écris la forme standard. (2) Donne la première solution de base réalisable et le premier tableau. (3) Pivote jusqu'à l'optimum, avec la solution et $Z$ à chaque itération.
   <details><summary>Solution</summary>

   **1. Forme standard.** Un écart par ligne, chacun de coût 0 : $x_1 + 2x_2 + x_3 + s_1 = 100$, $3x_1 + 4x_2 + 2x_3 + s_2 = 120$, $2x_1 + 6x_2 + 4x_3 + s_3 = 200$, toutes les variables $\ge 0$, et $\max Z = 6x_1 + 7x_2 + 8x_3 + 0s_1 + 0s_2 + 0s_3$.

   **2. Première solution.** En base : $s_1 = 100$, $s_2 = 120$, $s_3 = 200$. Hors base : $x_1 = x_2 = x_3 = 0$. $Z = 0$.

   | $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $s_1$ | $s_2$ | $s_3$ |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | 0 | $s_1$ | 100 | 1 | 2 | 1 | 1 | 0 | 0 |
   | 0 | $s_2$ | 120 | 3 | 4 | 2 | 0 | 1 | 0 |
   | 0 | $s_3$ | 200 | 2 | 6 | 4 | 0 | 0 | 1 |
   | | $Z_j$ | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
   | | $C_j - Z_j$ | | 6 | 7 | 8 | 0 | 0 | 0 |

   **3. Itération 1.** Le plus grand $C_j - Z_j$ vaut 8, donc $x_3$ entre. Rapports : $100/1 = 100$, $120/2 = 60$, $200/4 = 50$. Le plus petit est 50, donc $s_3$ sort, et le pivot vaut 4. Divise la ligne de $s_3$ par 4, puis applique la règle du rectangle. Par exemple, $b$ de $s_2$ : $120 - (2 \times 200)/4 = 20$.

   | $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $s_1$ | $s_2$ | $s_3$ |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | 0 | $s_1$ | 50 | 1/2 | 1/2 | 0 | 1 | 0 | -1/4 |
   | 0 | $s_2$ | 20 | 2 | 1 | 0 | 0 | 1 | -1/2 |
   | 8 | $x_3$ | 50 | 1/2 | 3/2 | 1 | 0 | 0 | 1/4 |
   | | $Z_j$ | 400 | 4 | 12 | 8 | 0 | 0 | 2 |
   | | $C_j - Z_j$ | | 2 | -5 | 0 | 0 | 0 | -2 |

   Solution : $(x_1, x_2, x_3) = (0, 0, 50)$, $Z = 400$.

   **Itération 2.** Seul $x_1$ a un $C_j - Z_j$ positif (2), donc il entre. Rapports : $50/(1/2) = 100$, $20/2 = 10$, $50/(1/2) = 100$. Le plus petit est 10, donc $s_2$ sort, et le pivot vaut 2.

   | $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $s_1$ | $s_2$ | $s_3$ |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | 0 | $s_1$ | 45 | 0 | 1/4 | 0 | 1 | -1/4 | -1/8 |
   | 6 | $x_1$ | 10 | 1 | 1/2 | 0 | 0 | 1/2 | -1/4 |
   | 8 | $x_3$ | 45 | 0 | 5/4 | 1 | 0 | -1/4 | 3/8 |
   | | $Z_j$ | 420 | 6 | 13 | 8 | 0 | 1 | 3/2 |
   | | $C_j - Z_j$ | | 0 | -6 | 0 | 0 | -1 | -3/2 |

   Aucun $C_j - Z_j$ n'est positif : on s'arrête. L'optimum est $x_1 = 10$, $x_2 = 0$, $x_3 = 45$, avec $Z = 60 + 360 = 420$. L'écart $s_1 = 45$ : il reste 45 unités de la première ressource. Vérification : $10 + 45 = 55 \le 100$, $30 + 90 = 120$ et $20 + 180 = 200$.

   </details>
