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

- Choisir la colonne entrante dans la ligne $Z_j$ au lieu de la ligne $C_j - Z_j$.
- Prendre le plus grand rapport, ou diviser par un coefficient nul ou négatif.
- Oublier de changer $C_B$ quand une nouvelle variable entre en base.
- Lire la réponse dans la mauvaise colonne : la valeur d'une variable de base est dans **b**, toutes les autres variables valent 0.

## Learn (beginner)

### Marcher le long des arêtes

Imagine la région réalisable comme une pierre précieuse taillée. Tu pars du sommet $(0,0)$, où tu ne fabriques rien et ne gagnes rien. De là, tu regardes les sommets voisins et tu marches vers celui qui rapporte plus. Tu recommences jusqu'à ce qu'aucun voisin ne soit meilleur. Ce dernier sommet est le meilleur.

L'algorithme du simplexe, c'est cette marche, écrite comme un tableau de nombres.

### Pourquoi ajouter des variables d'écart ?

Un tableau ne sait traiter que des équations, pas des inéquations. Donc $x_1 \le 4$ devient $x_1 + x_3 = 4$. La nouvelle variable $x_3$ est « ce qui reste ». Si tu ne fabriques rien, tout reste : $x_3 = 4$. C'est pourquoi les variables d'écart forment la première base.

### Que signifient les deux lignes du bas ?

- $Z_j$ est ce que tu **perds** en fabriquant une unité de la variable $j$, parce qu'elle utilise des ressources que d'autres variables utilisaient.
- $C_j$ est ce que tu **gagnes** avec une unité de $j$.
- Donc $C_j - Z_j$ est le **gain net** d'une unité de plus de $j$.

Un gain net positif veut dire « en fabriquer plus augmente le bénéfice ». C'est pourquoi la plus grande valeur positive entre.

### Pourquoi le plus petit rapport ?

Tu augmentes la variable entrante jusqu'à ce qu'une ressource s'épuise. Pense à trois réservoirs d'eau qui se vident à des vitesses différentes : le premier à sec t'arrête. Le rapport $b / \text{coefficient}$ dit quand chaque réservoir est à sec. Le plus petit rapport s'assèche en premier, donc cette ligne sort.

### La règle du rectangle en mots simples

Pour mettre à jour une case $a$, dessine un rectangle avec $a$ et le pivot aux coins opposés. Les deux autres coins sont $b$ et $c$. La nouvelle valeur est $a - (b \times c) / \text{pivot}$.

Exemple du cours : $a = 18$, $b = 2$, $c = 12$, pivot $= 2$. Nouvelle valeur : $18 - (2 \times 12)/2 = 6$.

### Quand s'arrêter ?

Quand la ligne $C_j - Z_j$ n'a plus de nombre positif : aucune variable ne peut plus augmenter le bénéfice. On lit la réponse : chaque variable de base vaut sa valeur dans **b**, toutes les autres valent 0, et $Z$ est le $Z_j$ sous **b**.

### Erreurs des étudiants

- Oublier de mettre à jour tout le tableau après le pivotage.
- Ne pas changer $C_B$ pour la ligne dont la variable a changé.
- S'arrêter alors qu'il reste un $C_j - Z_j$ positif.

### Vérifie-toi

<details><summary>Dans le premier tableau, quelle variable entre et pourquoi ?</summary>

$x_2$, car son $C_j - Z_j = 500$ est la plus grande valeur positive.

</details>

<details><summary>Que vaut x4 à l'optimum ?</summary>

0. Elle n'est pas dans la base finale, c'est donc une variable hors base, et les variables hors base valent 0.

</details>

### En une phrase

Le plus grand $C_j - Z_j$ positif entre, le plus petit rapport positif sort, on pivote avec la règle du rectangle, et on s'arrête quand aucun $C_j - Z_j$ n'est positif.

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
