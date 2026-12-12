---
id: random-variates
title: Générer des variables aléatoires
lang: fr
---

## Learn

### De l'uniforme à n'importe quelle loi

Les générateurs donnent des nombres `U` uniformes sur [0, 1). Mais une simulation a besoin de temps de service exponentiels, ou de comptages géométriques. Il faut **transformer** U pour obtenir la loi voulue. Le résultat s'appelle une **variable aléatoire générée** (réalisation).

### La méthode de la transformation inverse

Soit `F(x)` la fonction de répartition de la loi voulue. Elle est croissante de 0 à 1. La méthode est :

1. Tirer `U` uniforme.
2. Résoudre `F(X) = U` en `X`, c'est-à-dire `X = F^-1(U)`.

Le résultat `X` suit exactement la loi F, sans biais. C'est pourquoi cette méthode est dite **exacte**.

### Exemple : loi exponentielle

Pour un taux `lambda`, `F(x) = 1 - e^(-lambda x)`. En résolvant, on obtient `X = -ln(1 - U)/lambda`. Comme `1 - U` est aussi uniforme, on peut écrire `X = -ln(U)/lambda`.

### Exemple : loi géométrique

La loi géométrique compte le nombre d'essais jusqu'au premier succès, avec une probabilité `p`. Sa moyenne est `1/p`. La transformation inverse donne :

`X = ceil( ln(U) / ln(1 - p) )`

Avec p = 0,2, `ln(0,8) = -0,2231`. Pour U = 0,35, `ln(0,35) = -1,0498`, donc `X = ceil(4,70) = 5`.

| U | ln(U) | ln(U)/ln(0,8) | X |
| --- | --- | --- | --- |
| 0,35 | -1,0498 | 4,70 | 5 |
| 0,52 | -0,6539 | 2,93 | 3 |
| 0,08 | -2,5257 | 11,32 | 12 |
| 0,90 | -0,1054 | 0,47 | 1 |
| 0,65 | -0,4308 | 1,93 | 2 |
| 0,75 | -0,2877 | 1,29 | 2 |

La moyenne de l'échantillon est (5 + 3 + 12 + 1 + 2 + 2)/6 = 4,17, proche de la théorie 1/p = 5. Avec seulement six valeurs, un écart est normal.

### Les lois empiriques (tables de données)

Parfois, on n'a pas de formule, seulement des données mesurées. On construit une **loi empirique** à partir d'une table d'intervalles. Exemple : le temps d'attente des taxis.

| Intervalle | Effectif | Fréquence relative | Cumul c |
| --- | --- | --- | --- |
| 0 - 3 | 10 | 0,067 | 0,067 |
| 3 - 6 | 30 | 0,200 | 0,267 |
| 6 - 9 | 40 | 0,267 | 0,533 |
| 9 - 12 | 50 | 0,333 | 0,867 |
| 12 - 15 | 20 | 0,133 | 1,000 |

Ici n = 150. La colonne des cumuls est notre fonction de répartition, tracée en segments de droite entre les bornes des intervalles. Dans chaque intervalle, la pente est :

`alpha_i = (c_i - c_(i-1)) / (a_i - a_(i-1))`

où les `a` sont les bornes des intervalles. Pour générer une valeur, on tire `U`, on trouve l'intervalle où `c_(i-1) < U <= c_i`, et on calcule :

`X = a_(i-1) + (U - c_(i-1)) / alpha_i`

Pour U = 0,8, on est dans l'intervalle 9 - 12 (c de 0,533 à 0,867). La pente est `0,333/3 = 0,1111`, donc `X = 9 + (0,8 - 0,533)/0,1111 = 11,4`.

## Learn (beginner)

### L'astuce de la règle

Dessine la courbe en S de la fonction de répartition. L'axe vertical va de 0 à 1. Choisis une hauteur aléatoire U sur cet axe, va vers la droite jusqu'à toucher la courbe, puis descends et lis la valeur sur l'axe horizontal. Cette valeur est ton nombre aléatoire.

Les parties raides de la courbe, là où vivent beaucoup de valeurs, sont choisies plus souvent. C'est exactement ce qu'on veut.

### Un sac de boules colorées

Supposons que 10 % des boules soient rouges, 30 % vertes, 60 % bleues. Aligne-les sur une règle de 0 à 1 : rouge de 0 à 0,1, vert de 0,1 à 0,4, bleu de 0,4 à 1. Tire un U au hasard. Si U = 0,25, il tombe dans le vert. La méthode de la table empirique est la même idée, avec des intervalles de temps au lieu de couleurs.

### La loi géométrique comme un jeu

Tu lances une pièce truquée avec 20 % de chance de succès et tu comptes le nombre de lancers jusqu'au premier succès. La plupart du temps, tu attends quelques lancers, parfois beaucoup. La formule avec `ln` est un raccourci pour obtenir ce nombre à partir d'un seul U, sans lancer.

### Vérifie-toi

La méthode de la transformation inverse est-elle exacte ou approchée ?

<details><summary>Réponse</summary>

Exacte. Elle produit la loi visée sans biais.

</details>

### En une phrase

Transformation inverse veut dire : tirer U, inverser la fonction de répartition, et lire la valeur.

## Key points

- Transformation inverse : X = F^-1(U). Elle est exacte.
- Exponentielle : X = -ln(U)/lambda.
- Géométrique : X = ceil(ln(U)/ln(1-p)). Moyenne 1/p.
- Table empirique : fréquence relative, cumul c, pente alpha, puis X = a(i-1) + (U - c(i-1))/alpha.

## Cards

Q: Qu'est-ce que la méthode de la transformation inverse ?
A: Tirer U uniforme, puis résoudre F(X) = U, ce qui donne X = F^-1(U).

Q: La méthode de la transformation inverse est-elle exacte ou approchée ?
A: Exacte. Elle produit la loi visée sans biais.

Q: Formule pour une variable exponentielle ?
A: X = -ln(U)/lambda (ou -ln(1-U)/lambda).

Q: Formule pour une variable géométrique de probabilité de succès p ?
A: X = ceil(ln(U)/ln(1-p)).

Q: Moyenne d'une loi géométrique ?
A: 1/p.

Q: Comment obtient-on la colonne des cumuls d'une table empirique ?
A: En additionnant les fréquences relatives depuis le premier intervalle jusqu'à l'intervalle courant.

Q: Pente alpha_i d'un intervalle dans une loi empirique ?
A: (c_i - c_(i-1)) / (a_i - a_(i-1)).

Q: Générer X dans l'intervalle empirique où c(i-1) < U <= c(i).
A: X = a(i-1) + (U - c(i-1)) / alpha_i.

## Quiz

### De quelle entrée la transformation inverse a-t-elle besoin ?
- [x] Un nombre U uniforme sur [0, 1)
- [ ] Un nombre normal
- [ ] Seulement la moyenne
> U passe par l'inverse de la fonction de répartition.

### Géométrique avec p = 0,2, U = 0,08. Que vaut X ?
- [ ] 5
- [ ] 2
- [x] 12
> ln(0,08)/ln(0,8) = 11,32, et ceil donne 12.

### La moyenne attendue de la loi géométrique avec p = 0,2 est...
- [ ] 0,2
- [x] 5
- [ ] 20
> La moyenne est 1/p.

## Practice

1. Génère une variable exponentielle avec lambda = 0,5 à partir de U = 0,3.
   <details><summary>Solution</summary>

   X = -ln(0,3)/0,5 = 1,204/0,5 = 2,41.

   </details>

2. Avec la table des taxis, trouve X pour U = 0,2.
   <details><summary>Solution</summary>

   U = 0,2 est dans l'intervalle 3 - 6, puisque c va de 0,067 à 0,267. La pente est 0,2/3 = 0,0667. X = 3 + (0,2 - 0,067)/0,0667 = 3 + 2,0 = 5,0.

   </details>
