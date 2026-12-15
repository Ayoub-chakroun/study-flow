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

La pente, c'est simplement la fréquence relative divisée par la largeur de l'intervalle. Dans la table des taxis, chaque intervalle a une largeur de 3, donc 0,333/3 = 0,1111.

<details><summary>Vérifie-toi : géométrique avec p = 0,25 et U = 0,15. Que vaut X ?</summary>

ln(0,75) = -0,2877 et ln(0,15) = -1,8971. Le rapport vaut 6,595, et ceil donne X = 7. Arrondis vers le haut même quand la partie décimale est petite.

</details>

### Exemple résolu : la table des taxis de l'examen 2025

**Énoncé.** Les temps d'attente de 150 clients de taxi sont groupés : 0-3 (10), 3-6 (30), 6-9 (40), 9-12 (50), 12-15 (20). Calcule les fréquences relatives et cumulées et les pentes. Trace l'histogramme. Puis génère le temps pour u = 0,8.

**Étape 1 : fréquences relatives.** Divise chaque effectif par n = 150. Pour 0-3 : 10/150 = 0,0667.

**Étape 2 : fréquences cumulées.** Additionne les fréquences relatives depuis le haut : 0,0667, puis 0,0667 + 0,2 = 0,2667, et ainsi de suite. La dernière doit valoir 1.

**Étape 3 : pentes.** Divise chaque fréquence relative par la largeur, 3.

| Intervalle | Effectif | Relative | Cumul c | Pente alpha |
| --- | --- | --- | --- | --- |
| 0 - 3 | 10 | 0,0667 | 0,0667 | 0,0222 |
| 3 - 6 | 30 | 0,2000 | 0,2667 | 0,0667 |
| 6 - 9 | 40 | 0,2667 | 0,5333 | 0,0889 |
| 9 - 12 | 50 | 0,3333 | 0,8667 | 0,1111 |
| 12 - 15 | 20 | 0,1333 | 1,0000 | 0,0444 |

**Étape 4 : l'histogramme.** Une barre par intervalle, de hauteur proportionnelle à l'effectif.

```mermaid
xychart-beta
  title "Temps d'attente des taxis (150 clients)"
  x-axis ["0-3", "3-6", "6-9", "9-12", "12-15"]
  y-axis "Clients" 0 --> 60
  bar [10, 30, 40, 50, 20]
```
<p class="caption">La barre la plus haute, 9-12, est l'intervalle où u tombe le plus souvent.</p>

**Étape 5 : trouver l'intervalle de u = 0,8.** Il faut c(i-1) < 0,8 <= c(i). Comme 0,5333 < 0,8 <= 0,8667, c'est 9-12.

**Étape 6 : calculer.** X = 9 + (0,8 - 0,5333)/0,1111 = 9 + 2,4 = 11,4 minutes.

**Vérifie le résultat.** 11,4 est bien dans 9-12. Et 0,8 est à environ 80 % du chemin entre 0,5333 et 0,8667, donc X est à environ 80 % de l'intervalle : 9 + 0,8 × 3 = 11,4.

### Erreurs fréquentes

- **Arrondir une valeur géométrique vers le bas.** La formule utilise ceil : 4,70 donne 5, et 0,47 donne 1.
- **Oublier que ln(1 - p) est négatif.** Les deux logarithmes sont négatifs, donc le rapport est positif. Garde les signes.
- **Prendre la pente comme l'effectif divisé par la largeur.** Utilise la fréquence relative, pas l'effectif brut.
- **Partir de la mauvaise borne.** X = a(i-1) + ..., la borne inférieure de l'intervalle où tombe u.
- **Attendre que la moyenne de l'échantillon égale 1/p.** Avec six valeurs, 4,17 contre 5 est normal. L'écart diminue avec plus de valeurs.

### En une phrase

Pour générer n'importe quelle loi, tire U et inverse la fonction de répartition : par une formule, ou par des segments entre les bornes d'une table de données.

## Learn (beginner)

### Ce que tu sauras faire

- Générer une valeur exponentielle à partir de U avec une formule.
- Générer des valeurs géométriques à partir d'une liste de U et comparer leur moyenne à 1/p.
- Remplir une table empirique : fréquence relative, fréquence cumulée et pente.
- Générer une valeur à partir d'une table empirique pour un u donné.

### Étape 1 : pourquoi transformer U

Un générateur donne des nombres U entre 0 et 1, tous également probables. Une simulation a besoin d'autres formes : un temps de service, ou un nombre d'essais. On **transforme** U pour obtenir la forme voulue. Le résultat est une **variable aléatoire générée**.

<details><summary>Essaie : un temps de service de 12 minutes peut-il venir directement de U ?</summary>

Non. U est toujours entre 0 et 1. Il faut le transformer pour atteindre des valeurs comme 12.

</details>

### Étape 2 : l'astuce de la règle (transformation inverse)

La **fonction de répartition** F(x) est la probabilité d'obtenir une valeur jusqu'à x. Elle monte de 0 à 1. Choisis une hauteur U au hasard, va vers la droite jusqu'à la courbe, puis lis la valeur en dessous. Cette valeur est X = F^-1(U).

Les valeurs où la courbe est raide sont choisies plus souvent, et c'est ce qu'on veut. La méthode est **exacte** : X suit la loi sans biais.

<details><summary>Essaie : la transformation inverse est-elle exacte ou approchée ?</summary>

Exacte. Elle donne exactement la loi voulue, sans biais.

</details>

### Étape 3 : la loi exponentielle

Pour un taux lambda, la formule est X = -ln(U)/lambda. Exemple : lambda = 0,5 et U = 0,3. ln(0,3) = -1,204, donc X = 1,204/0,5 = 2,41.

Le signe moins annule le moins du ln, car le ln d'un nombre inférieur à 1 est négatif.

<details><summary>Essaie : lambda = 2, U = 0,45. Que vaut X ?</summary>

ln(0,45) = -0,799, donc X = 0,799/2 = 0,40.

</details>

### Étape 4 : la loi géométrique

Une variable **géométrique** compte les essais jusqu'au premier succès, comme lancer une pièce jusqu'à pile. Avec une probabilité de succès p, la moyenne est 1/p.

La formule est X = ceil(ln(U)/ln(1 - p)). **ceil** veut dire « arrondir à l'entier supérieur » : ceil(4,70) = 5 et ceil(0,47) = 1.

| U | ln(U) | ln(U)/ln(0,8) | X |
| --- | --- | --- | --- |
| 0,35 | -1,0498 | 4,70 | 5 |
| 0,90 | -0,1054 | 0,47 | 1 |

<details><summary>Essaie : p = 0,25, U = 0,92. Que vaut X ?</summary>

ln(0,92)/ln(0,75) = -0,0834/-0,2877 = 0,29, et ceil donne 1. Un U proche de 1 donne un succès au premier essai.

</details>

### Étape 5 : la table empirique

Parfois on n'a pas de formule, seulement des données groupées en intervalles. On construit trois colonnes :

- **fréquence relative** = effectif / total ;
- **fréquence cumulée c** = la somme progressive des fréquences relatives ;
- **pente alpha** = fréquence relative / largeur de l'intervalle.

La colonne des cumuls monte jusqu'à 1. Elle joue le rôle de F, tracée en segments entre les bornes.

<details><summary>Essaie : 50 valeurs, un intervalle de largeur 2 en contient 20. Quelles sont sa fréquence relative et sa pente ?</summary>

Fréquence relative 20/50 = 0,4. Pente 0,4/2 = 0,2.

</details>

### Étape 6 : lire une valeur dans la table

Tire u. Trouve l'intervalle où c(i-1) < u <= c(i). Ensuite X = a(i-1) + (u - c(i-1))/alpha_i, où a(i-1) est la borne inférieure.

Pense à un sac de boules alignées sur une règle de 0 à 1. Chaque intervalle possède un morceau de la règle aussi long que sa fréquence relative. U tombe sur un morceau, et on lit où à l'intérieur.

<details><summary>Essaie : dans la table des taxis, u = 0,2. Quel intervalle ?</summary>

3-6, car 0,0667 < 0,2 <= 0,2667. Ensuite X = 3 + (0,2 - 0,0667)/0,0667 = 5,0.

</details>

### Méthode pour l'examen : valeurs géométriques

1. Calcule ln(1 - p) une fois.
2. Pour chaque U, calcule ln(U).
3. Divise : ln(U)/ln(1 - p). Le résultat est positif.
4. Arrondis vers le haut avec ceil.
5. Calcule la moyenne de l'échantillon et compare-la à 1/p. Dis qu'un petit écart est normal avec peu de valeurs.

### Méthode pour l'examen : table empirique

1. Total n = somme des effectifs.
2. Fréquence relative = effectif / n.
3. Cumul c = somme progressive. Vérifie que le dernier vaut 1.
4. Pente = fréquence relative / largeur.
5. Pour u, trouve l'intervalle avec c(i-1) < u <= c(i).
6. X = borne inférieure + (u - c(i-1))/pente. Vérifie que X est dans l'intervalle.

### Exercice type examen, résolu lentement

**Énoncé.** (1) Génère cinq valeurs géométriques avec p = 0,25 à partir de U = 0,60 ; 0,15 ; 0,92 ; 0,40 ; 0,05. Compare la moyenne à 1/p. (2) Durées de réparation de 50 travaux : 0-2 (8), 2-4 (20), 4-6 (12), 6-8 (10). Construis la table et génère X pour u = 0,5 et u = 0,9.

**Décision 1 : ln(1 - p).** ln(0,75) = -0,2877.

**Décision 2 : les cinq valeurs.**

| U | ln(U) | rapport | X |
| --- | --- | --- | --- |
| 0,60 | -0,5108 | 1,776 | 2 |
| 0,15 | -1,8971 | 6,595 | 7 |
| 0,92 | -0,0834 | 0,290 | 1 |
| 0,40 | -0,9163 | 3,185 | 4 |
| 0,05 | -2,9957 | 10,413 | 11 |

**Décision 3 : la moyenne.** (2 + 7 + 1 + 4 + 11)/5 = 25/5 = 5. La théorie donne 1/0,25 = 4. Avec cinq valeurs, cet écart est normal.

**Décision 4 : la table.** n = 50, et chaque intervalle a une largeur de 2.

| Intervalle | Effectif | Relative | Cumul c | Pente |
| --- | --- | --- | --- | --- |
| 0 - 2 | 8 | 0,16 | 0,16 | 0,08 |
| 2 - 4 | 20 | 0,40 | 0,56 | 0,20 |
| 4 - 6 | 12 | 0,24 | 0,80 | 0,12 |
| 6 - 8 | 10 | 0,20 | 1,00 | 0,10 |

**Décision 5 : u = 0,5.** 0,16 < 0,5 <= 0,56, donc l'intervalle est 2-4. X = 2 + (0,5 - 0,16)/0,20 = 2 + 1,7 = 3,7.

**Décision 6 : u = 0,9.** 0,80 < 0,9 <= 1,00, donc l'intervalle est 6-8. X = 6 + (0,9 - 0,80)/0,10 = 6 + 1,0 = 7,0.

### À retenir

- Transformation inverse : X = F^-1(U). Elle est exacte.
- Exponentielle : X = -ln(U)/lambda.
- Géométrique : X = ceil(ln(U)/ln(1 - p)), moyenne 1/p. Arrondis toujours vers le haut.
- Empirique : relative = effectif/n, c = somme progressive, pente = relative/largeur.
- X = borne inférieure + (u - c(i-1))/pente, dans l'intervalle où c(i-1) < u <= c(i).

## Key points

- Transformation inverse : X = F^-1(U). Elle est exacte.
- Exponentielle : X = -ln(U)/lambda.
- Géométrique : X = ceil(ln(U)/ln(1-p)). Moyenne 1/p.
- Table empirique : fréquence relative, cumul c, pente alpha, puis X = a(i-1) + (U - c(i-1))/alpha.
- Pente d'un intervalle empirique = fréquence relative / largeur. La colonne des cumuls doit finir à 1.
- Un petit écart entre la moyenne de l'échantillon et 1/p est normal avec peu de valeurs.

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

Q: Que fait ceil dans la formule géométrique ?
A: Il arrondit à l'entier supérieur : ceil(4,70) = 5 et ceil(0,47) = 1.

Q: Façon rapide d'avoir la pente d'un intervalle empirique ?
A: Divise sa fréquence relative par sa largeur.

Q: Table des taxis : 0-3 (10), 3-6 (30), 6-9 (40), 9-12 (50), 12-15 (20). Dans quel intervalle tombe u = 0,8 ?
A: 9-12, car 0,5333 < 0,8 <= 0,8667. Ensuite X = 9 + (0,8 - 0,5333)/0,1111 = 11,4.

Q: Six valeurs géométriques avec p = 0,2 ont une moyenne de 4,17. Est-ce un problème ?
A: Non. La théorie donne 1/p = 5, et un écart est normal avec si peu de valeurs.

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

### Dans la table des taxis, quelle est la pente de l'intervalle 9-12 (fréquence relative 0,3333, largeur 3) ?
- [ ] 0,3333
- [x] 0,1111
- [ ] 1,0
> Pente = fréquence relative / largeur = 0,3333/3.

### Géométrique avec p = 0,25 et U = 0,15. Le rapport ln(U)/ln(0,75) vaut 6,595. Que vaut X ?
- [ ] 6
- [x] 7
- [ ] 6,6
> ceil arrondit toujours vers le haut.

## Practice

1. Génère une variable exponentielle avec lambda = 0,5 à partir de U = 0,3.
   <details><summary>Solution</summary>

   X = -ln(0,3)/0,5 = 1,204/0,5 = 2,41.

   </details>

2. Avec la table des taxis, trouve X pour U = 0,2.
   <details><summary>Solution</summary>

   U = 0,2 est dans l'intervalle 3 - 6, puisque c va de 0,067 à 0,267. La pente est 0,2/3 = 0,0667. X = 3 + (0,2 - 0,067)/0,0667 = 3 + 2,0 = 5,0.

   </details>

3. Durées de réparation de 50 travaux : 0-2 (8), 2-4 (20), 4-6 (12), 6-8 (10). Construis la table et génère X pour u = 0,15.
   <details><summary>Solution</summary>

   Relatives : 0,16 ; 0,40 ; 0,24 ; 0,20. Cumuls : 0,16 ; 0,56 ; 0,80 ; 1,00. Pentes : 0,08 ; 0,20 ; 0,12 ; 0,10.

   u = 0,15 est au plus 0,16, donc il tombe dans 0-2. X = 0 + 0,15/0,08 = 1,875.

   </details>
