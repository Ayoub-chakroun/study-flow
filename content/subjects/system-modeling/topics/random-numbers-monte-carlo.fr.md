---
id: random-numbers-monte-carlo
title: Nombres aléatoires, Monte-Carlo et tests statistiques
lang: fr
---

## Learn

### Pourquoi des nombres aléatoires

Une simulation stochastique a besoin de hasard : temps d'arrivée, temps de service, pannes. Un ordinateur ne peut pas lancer de dés. Il utilise une formule qui produit des nombres qui **ont l'air aléatoires**. On les appelle nombres **pseudo-aléatoires**.

Un générateur est **déterministe** : avec la même valeur de départ (la **graine**), il donne la même suite à chaque fois. C'est un atout, car une expérience peut être reproduite exactement.

### Le générateur congruentiel linéaire (GCL)

La formule la plus connue est :

`X(n+1) = (a * X(n) + c) mod m`

Les paramètres ont un sens :

- `m` est le **module**. Toutes les valeurs sont entre 0 et m-1, donc la suite doit se répéter après au plus m étapes.
- `a` est le multiplicateur, `c` l'incrément, `X0` la graine.
- Pour obtenir un nombre dans [0, 1), on divise : `U = X / m`.

Si `c > 0`, le générateur est **mixte**. Si `c = 0`, il est **multiplicatif**, par exemple `x(n) = 7^5 * x(n-1) mod (2^31 - 1)`. Un autre générateur connu est le **Mersenne twister**, qui a une période extrêmement longue.

**Exemple.** X0 = 7, a = 5, c = 3, m = 9.

- X1 = (5*7 + 3) mod 9 = 38 mod 9 = 2
- X2 = (5*2 + 3) mod 9 = 13 mod 9 = 4
- X3 = (5*4 + 3) mod 9 = 23 mod 9 = 5
- X4 = 28 mod 9 = 1, X5 = 8, X6 = 43 mod 9 = 7

La suite est 7, 2, 4, 5, 1, 8, 7, ... et elle **se répète à X6**. La **période** est 6.

<visual name="lcg-steps"></visual>

<details><summary>Vérifie-toi : X0 = 4, a = 3, c = 2, m = 11. Où la suite se répète-t-elle ?</summary>

X1 = 3, X2 = 0, X3 = 2, X4 = 8, X5 = 4. X5 = X0, donc elle se répète à X5 et la période est 5. Le maximum serait 11, donc ce générateur est mal choisi.

</details>

### Ce qui fait un bon générateur

- **Uniformité** : toutes les valeurs de [0, 1) sont également probables.
- **Indépendance** : connaître un nombre ne dit rien sur le suivant.
- **Longue période** : il ne doit pas se répéter avant qu'on ait utilisé tous les nombres nécessaires.

La période dépend de `a`, `c`, `m` et de la graine. Un générateur mal choisi peut avoir une période très courte.

### La simulation de Monte-Carlo

**Monte-Carlo** veut dire estimer une quantité par échantillonnage aléatoire. L'exemple célèbre est l'estimation de pi. On lance des points aléatoires dans le carré unité. Un quart de cercle de rayon 1 couvre pi/4 de ce carré, donc :

`pi ~ 4 * (points dans le cercle) / (total des points)`

Un point (x, y) est dans le cercle quand `x^2 + y^2 <= 1`. Avec 12 points dont 10 à l'intérieur, on obtient 4 * 10/12 = 3,33, avec une erreur d'environ 0,19. Plus de points donnent une meilleure estimation.

<visual name="monte-carlo-pi"></visual>

### Tester un générateur

Il faut vérifier que les nombres ont vraiment l'air uniformes et indépendants. Le test part d'une **hypothèse nulle** H0 : « les nombres suivent la loi uniforme ». On calcule un nombre à partir de l'échantillon et on le compare à une **valeur critique** lue dans une table.

La règle est la même pour les deux tests : si la statistique est **plus grande que la valeur critique**, on rejette H0. Sinon, on ne la rejette pas.

| | Khi-deux | Kolmogorov-Smirnov (KS) |
| --- | --- | --- |
| Compare | Effectifs observés et attendus | Fonctions de répartition empirique et théorique |
| Idéal pour | Données discrètes ou groupées | Données continues, petits échantillons |
| Statistique | somme de (O - E)^2 / E | K = plus grand écart |
| La table dépend de | alpha et k - 1 degrés de liberté | alpha et n |

### Le test du khi-deux, pas à pas

Découpe [0, 1) en k intervalles égaux et compte les nombres dans chacun. Ce sont les effectifs observés `O`. Avec n nombres, l'effectif attendu est `E = n / k` dans chaque intervalle.

`khi2 = somme de (O - E)^2 / E`

Le nombre de degrés de liberté est `k - 1`. Compare ensuite `khi2` à la valeur critique pour `k - 1` et `alpha`.

**Exemple (DS 2026).** 120 nombres dans 4 intervalles égaux : 35, 28, 32, 25. Attendu : 120/4 = 30 chacun. `khi2 = (25 + 4 + 4 + 25)/30 = 58/30 = 1,93`. Avec 3 degrés de liberté et alpha = 0,05, la valeur critique est 7,815. Comme 1,93 < 7,815, on accepte l'hypothèse d'uniformité.

<details><summary>Vérifie-toi : 80 nombres dans 4 intervalles donnent 18, 26, 14, 22. Que vaut khi2 ?</summary>

E = 80/4 = 20. khi2 = (4 + 36 + 36 + 4)/20 = 80/20 = 4,0. Avec la valeur critique 7,815, on accepte l'uniformité.

</details>

### Le test KS, pas à pas

**Trie l'échantillon** d'abord : x(1) <= x(2) <= ... <= x(n). La fonction de répartition empirique `F0` monte de 1/n à chaque valeur. La fonction théorique de U[0, 1] est `Fe(x) = x`.

Le plus grand écart est toujours à l'un des sauts. Pour chaque valeur triée, on calcule donc deux écarts :

- `D+ = i/n - x(i)`, l'écart juste après le saut ;
- `D- = x(i) - (i-1)/n`, l'écart juste avant le saut.

La statistique est `K = max de tous les D+ et D-`. Si `K` est plus grand que la valeur critique, on rejette. Pour n = 10 et alpha = 0,05, la valeur critique est 0,40925.

```mermaid
flowchart LR
  A[Trier l'échantillon] --> B[Calculer i/n - x et x - i-1/n pour chaque valeur]
  B --> C[K = le plus grand de ces écarts]
  C --> D{K > valeur critique ?}
  D -- oui --> E[Rejeter l'uniformité]
  D -- non --> F[Ne pas rejeter]
```
<p class="caption">Le test KS en quatre gestes. Trier d'abord est l'étape que les étudiants oublient.</p>

### Réponses rapides que demandent les examens

- Un générateur pseudo-aléatoire est **reproductible** car il est déterministe : la même graine donne la même suite.
- La période d'un GCL dépend de **a, c, m et de la graine**.
- Un bon générateur est **uniforme, indépendant** et a une **longue période**.
- Des tests comme KS servent aussi à **valider** un modèle, en comparant données simulées et réelles.

### Exemple résolu : le test KS de l'examen 2025

**Énoncé.** Teste si X = [0,12 ; 0,35 ; 0,55 ; 0,72 ; 0,88 ; 0,42 ; 0,69 ; 0,21 ; 0,80 ; 0,61] provient de U[0, 1], avec alpha = 0,05. La valeur critique pour n = 10 est 0,40925.

**Étape 1 : trier.** 0,12 ; 0,21 ; 0,35 ; 0,42 ; 0,55 ; 0,61 ; 0,69 ; 0,72 ; 0,80 ; 0,88.

**Étape 2 : calculer les deux écarts à chaque valeur.** Ici n = 10, donc i/n vaut 0,1, 0,2, ..., 1,0.

| i | x(i) | (i-1)/n | i/n | D+ = i/n - x | D- = x - (i-1)/n |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,12 | 0,0 | 0,1 | -0,02 | 0,12 |
| 2 | 0,21 | 0,1 | 0,2 | -0,01 | 0,11 |
| 3 | 0,35 | 0,2 | 0,3 | -0,05 | 0,15 |
| 4 | 0,42 | 0,3 | 0,4 | -0,02 | 0,12 |
| 5 | 0,55 | 0,4 | 0,5 | -0,05 | 0,15 |
| 6 | 0,61 | 0,5 | 0,6 | -0,01 | 0,11 |
| 7 | 0,69 | 0,6 | 0,7 | 0,01 | 0,09 |
| 8 | 0,72 | 0,7 | 0,8 | 0,08 | 0,02 |
| 9 | 0,80 | 0,8 | 0,9 | 0,10 | 0,00 |
| 10 | 0,88 | 0,9 | 1,0 | 0,12 | -0,02 |

**Étape 3 : prendre le plus grand écart.** K = 0,15, atteint en x = 0,35 et x = 0,55.

**Étape 4 : décider.** K = 0,15 < 0,40925, donc on ne rejette pas H0. L'échantillon est compatible avec la loi uniforme.

**Vérifie le résultat.** K ne peut jamais dépasser 1, et un petit K veut dire que les points restent proches de la droite y = x. Ici chaque valeur est à moins de 0,15 de la place qu'aurait un échantillon uniforme parfait.

### Erreurs fréquentes

- **Ne pas trier l'échantillon avant KS.** La fonction empirique n'a de sens que sur des valeurs triées.
- **Calculer seulement i/n - x.** Il faut les deux écarts, i/n - x et x - (i-1)/n, sinon tu peux rater le maximum.
- **Inverser la décision.** On rejette seulement quand la statistique est plus grande que la valeur critique.
- **Prendre k au lieu de k - 1 degrés de liberté.** Pour 4 intervalles, lis la ligne 3.
- **Compter X0 comme premier nombre généré.** X0 est la graine. Le premier nombre généré est X1.
- **Dire que la période vaut m.** m n'est que le maximum. La vraie période peut être plus courte, comme avec m = 11 et une période de 5.

### En une phrase

Un générateur est une formule déterministe qui imite le hasard, et on ne lui fait confiance qu'après qu'un khi-deux ou un KS a montré que ses nombres ont l'air uniformes.

## Learn (beginner)

### Ce que tu sauras faire

- Calculer les nombres d'un GCL et dire où la suite se répète.
- Dire pourquoi un générateur pseudo-aléatoire est reproductible, et ce qui le rend bon.
- Faire un test du khi-deux sur des effectifs et décider.
- Faire un test KS sur un petit échantillon et décider.
- Expliquer l'estimation de pi par Monte-Carlo.

### Étape 1 : une recette qui ressemble au hasard

Un ordinateur ne peut pas lancer de dés. Il suit une **recette** : « prends le dernier nombre, multiplie par 5, ajoute 3, garde le reste de la division par 9 ». Pars de 7 et tu obtiens 2, 4, 5, 1, 8, 7.

Ça a l'air aléatoire, mais quiconque a la recette et le nombre de départ obtient la même liste. Ces nombres sont **pseudo-aléatoires**. Le nombre de départ est la **graine**.

<details><summary>Essaie : deux étudiants lancent le même générateur avec la même graine. Obtiennent-ils les mêmes nombres ?</summary>

Oui. La recette est **déterministe** : la même graine donne toujours la même liste. C'est pour ça qu'une expérience peut être reproduite.

</details>

### Étape 2 : ce que veut dire « mod »

`a mod m` est le reste de la division de a par m. Pour 38 mod 9 : 9 va 4 fois dans 38 (ça fait 36), et 38 - 36 = 2. Donc 38 mod 9 = 2.

Le reste est toujours entre 0 et m - 1. Avec m = 9, les seules valeurs possibles sont 0 à 8.

<details><summary>Essaie : que vaut 26 mod 11 ?</summary>

11 va 2 fois dans 26 (ça fait 22), et 26 - 22 = 4. Donc 26 mod 11 = 4.

</details>

### Étape 3 : le générateur congruentiel linéaire

La recette de l'étape 1 a un nom, le **générateur congruentiel linéaire** (GCL) :

`X(n+1) = (a * X(n) + c) mod m`

Ici `a` est le multiplicateur, `c` l'incrément et `m` le **module**. X0 est la graine, donc le premier nombre généré est X1. Pour obtenir un nombre entre 0 et 1, divise par m : `U = X / m`.

| n | X(n) | a * X(n) + c | X(n+1) |
| --- | --- | --- | --- |
| 0 | 7 | 5 * 7 + 3 = 38 | 2 |
| 1 | 2 | 5 * 2 + 3 = 13 | 4 |
| 2 | 4 | 5 * 4 + 3 = 23 | 5 |

<details><summary>Essaie : avec X0 = 7, a = 5, c = 3, m = 9, quel est le troisième nombre généré ?</summary>

X3 = 5. Compte à partir de X1 : X1 = 2, X2 = 4, X3 = 5. La graine X0 ne compte pas.

</details>

### Étape 4 : pourquoi ça se répète

Il n'y a que m valeurs possibles. Après au plus m étapes, une valeur revient, et à partir de là toute la liste se répète. Le nombre d'étapes avant la répétition est la **période**.

Avec 7, 2, 4, 5, 1, 8, 7, la valeur 7 revient à X6, donc la période est 6. La période dépend de a, c, m et de la graine. C'est pour ça que m doit être grand.

<details><summary>Essaie : un GCL avec m = 9 peut-il avoir une période de 12 ?</summary>

Non. Seules 9 valeurs existent (0 à 8), donc la période vaut au plus 9.

</details>

### Étape 5 : ce qu'il faut à un bon générateur

Un bon générateur a trois qualités :

- **uniformité** : chaque valeur est également probable ;
- **indépendance** : un nombre ne dit rien sur le suivant ;
- **une longue période** : il ne se répète pas avant qu'on ait utilisé tous les nombres nécessaires.

<details><summary>Essaie : un générateur donne 0,1 ; 0,2 ; 0,3 ; 0,4 ; 0,5... Quelle qualité manque ?</summary>

L'indépendance. Chaque nombre permet de deviner exactement le suivant, même si les valeurs sont bien réparties.

</details>

### Étape 6 : Monte-Carlo, lancer des fléchettes

**Monte-Carlo** veut dire estimer un nombre par tirage aléatoire. Lance des points (x, y) au hasard dans un carré de côté 1. Un point est dans le quart de cercle quand x² + y² <= 1. Le quart de cercle couvre pi/4 du carré, donc pi vaut environ 4 × dedans / total.

Avec 12 points dont 10 dedans, pi vaut environ 4 × 10/12 = 3,33. Plus de points donnent une meilleure estimation.

<details><summary>Essaie : 100 points, 79 dedans. Quelle est l'estimation de pi ?</summary>

4 × 79/100 = 3,16.

</details>

### Étape 7 : le test du khi-deux, compter

Lance un dé 60 fois. Tu attends 10 fois chaque face. Le **khi-deux** additionne à quel point chaque effectif s'éloigne de ce qu'on attend :

`khi2 = somme de (O - E)^2 / E`

O est l'effectif observé et E l'effectif attendu. Une table donne une **valeur critique**. Si khi2 est plus grand, le générateur n'est pas uniforme, donc on rejette. La ligne de la table est k - 1, où k est le nombre d'intervalles.

<details><summary>Essaie : effectifs 8, 12, 9, 11, 10, 10 pour un dé. Est-il équilibré (valeur critique 11,07) ?</summary>

E = 10. khi2 = (4 + 4 + 1 + 1 + 0 + 0)/10 = 1,0. Comme 1,0 < 11,07, on accepte que le dé est équilibré.

</details>

### Étape 8 : le test KS, mesurer un écart

Le **test KS** compare deux courbes. L'une est l'escalier construit à partir de l'échantillon : il monte de 1/n à chaque valeur triée. L'autre est la droite y = x de la loi uniforme.

K est le plus grand écart vertical entre elles. Un petit K veut dire que l'échantillon colle. À chaque valeur triée x(i), regarde i/n - x(i) et x(i) - (i-1)/n, et garde le plus grand nombre.

<details><summary>Essaie : n = 10 et la troisième valeur triée est 0,35. Quels sont les deux écarts ?</summary>

i/n - x = 0,3 - 0,35 = -0,05, et x - (i-1)/n = 0,35 - 0,2 = 0,15. Garde 0,15 comme candidat pour K.

</details>

### Méthode pour l'examen : questions sur un GCL

1. Écris X0 (la graine). Ne la compte pas.
2. Calcule X1 = (a X0 + c) mod m, puis X2, X3...
3. « Le k-ième nombre » est Xk.
4. Arrête-toi quand une valeur revient. Si X0 revient en Xp, la période est p.
5. Pour avoir U dans [0, 1), divise par m.

### Méthode pour l'examen : khi-deux

1. Calcule E = n / k pour chaque intervalle.
2. Pour chaque intervalle, calcule (O - E)^2 / E.
3. Additionne : c'est khi2.
4. Degrés de liberté : k - 1.
5. khi2 > valeur critique : on rejette. Sinon on accepte.

### Méthode pour l'examen : KS

1. Trie l'échantillon.
2. Fais un tableau avec i, x(i), (i-1)/n et i/n.
3. Calcule i/n - x(i) et x(i) - (i-1)/n sur chaque ligne.
4. K est le plus grand de tous ces nombres.
5. K > valeur critique : on rejette. Sinon on ne rejette pas.

### Exercice type examen, résolu lentement

**Énoncé.** (1) On considère le GCL avec X0 = 4, a = 3, c = 2, m = 11. Donne les cinq premiers nombres générés et la période. (2) Teste si [0,44 ; 0,81 ; 0,14 ; 0,05 ; 0,93 ; 0,39 ; 0,28 ; 0,61 ; 0,36 ; 0,52] est uniforme avec KS, alpha = 0,05 (valeur critique 0,40925).

**Décision 1 : le GCL.** X1 = (12 + 2) mod 11 = 3. X2 = (9 + 2) mod 11 = 0. X3 = (0 + 2) mod 11 = 2. X4 = (6 + 2) mod 11 = 8. X5 = (24 + 2) mod 11 = 4.

**Décision 2 : la période.** X5 = 4 = X0, donc la suite se répète à X5. La période est 5, bien moins que m = 11. Ce générateur est mal choisi.

**Décision 3 : trier l'échantillon.** 0,05 ; 0,14 ; 0,28 ; 0,36 ; 0,39 ; 0,44 ; 0,52 ; 0,61 ; 0,81 ; 0,93.

**Décision 4 : les écarts.**

| i | x(i) | i/n - x | x - (i-1)/n |
| --- | --- | --- | --- |
| 1 | 0,05 | 0,05 | 0,05 |
| 2 | 0,14 | 0,06 | 0,04 |
| 3 | 0,28 | 0,02 | 0,08 |
| 4 | 0,36 | 0,04 | 0,06 |
| 5 | 0,39 | 0,11 | -0,01 |
| 6 | 0,44 | 0,16 | -0,06 |
| 7 | 0,52 | 0,18 | -0,08 |
| 8 | 0,61 | 0,19 | -0,09 |
| 9 | 0,81 | 0,09 | 0,01 |
| 10 | 0,93 | 0,07 | 0,03 |

**Décision 5 : décider.** K = 0,19, en x = 0,61. Comme 0,19 < 0,40925, on ne rejette pas : l'échantillon est compatible avec U[0, 1].

### À retenir

- GCL : X(n+1) = (a X(n) + c) mod m. X0 est la graine, X1 le premier nombre.
- La période vaut au plus m, et dépend de a, c, m et de la graine.
- Bon générateur : uniforme, indépendant, longue période.
- khi2 = somme (O - E)^2 / E, avec k - 1 degrés de liberté.
- KS : trie, calcule les deux écarts, K = le plus grand.
- Statistique > valeur critique : on rejette.

## Key points

- Pseudo-aléatoire : déterministe, reproductible à partir de la graine.
- GCL : X(n+1) = (a X(n) + c) mod m. Le module m limite la période.
- Bon générateur : uniforme, indépendant, longue période.
- Monte-Carlo pour pi : 4 * dedans / total.
- Khi-deux : somme (O-E)^2/E, ddl = k-1. Rejet si plus grand que la valeur critique.
- KS : K = max |Fe - F0|. Rejet si plus grand que la valeur critique.
- KS à la main : trie, calcule i/n - x(i) et x(i) - (i-1)/n, K est le plus grand. Les valeurs critiques dépendent d'alpha et de n.
- Un générateur est reproductible car il est déterministe : même graine, même suite.

## Cards

Q: Pourquoi les nombres aléatoires d'un ordinateur sont-ils dits pseudo-aléatoires ?
A: Parce qu'ils viennent d'une formule déterministe et sont reproductibles à partir de la graine.

Q: Écris la formule du GCL.
A: X(n+1) = (a * X(n) + c) mod m.

Q: Que représente m dans un GCL ?
A: Le module. Il borne les valeurs (0 à m-1) et donc la période.

Q: Quand un GCL est-il dit multiplicatif ?
A: Quand c = 0.

Q: Cite trois propriétés d'un bon générateur.
A: Uniformité, indépendance et longue période.

Q: Quelle est l'estimation de pi par Monte-Carlo ?
A: 4 fois le nombre de points dans le quart de cercle divisé par le nombre total de points.

Q: Statistique du khi-deux ?
A: La somme de (Observé - Attendu)^2 / Attendu, avec k - 1 degrés de liberté.

Q: Quand rejette-t-on l'hypothèse dans un test du khi-deux ?
A: Quand la statistique dépasse la valeur critique pour ce nombre de degrés de liberté.

Q: Statistique de KS ?
A: K = max |Fe(x) - F0(x)|, le plus grand écart entre les fonctions de répartition théorique et empirique.

Q: Quel test est pour les données continues, khi-deux ou KS ?
A: KS (le khi-deux est pour les données discrètes ou groupées).

Q: GCL avec X0=7, a=5, c=3, m=9. Que vaut X1 ?
A: (5*7+3) mod 9 = 38 mod 9 = 2.

Q: Dans un test KS à la main, quels deux écarts calcules-tu à chaque valeur triée ?
A: i/n - x(i) et x(i) - (i-1)/n. K est le plus grand de tous.

Q: Que dois-tu faire à l'échantillon avant un test KS ?
A: Le trier par ordre croissant.

Q: De quoi dépendent les valeurs critiques du test KS ?
A: Du seuil alpha et de la taille n de l'échantillon.

Q: Pourquoi un générateur pseudo-aléatoire est-il reproductible ?
A: Parce qu'il est déterministe : la même graine donne la même suite.

Q: De quoi dépend la période d'un GCL ?
A: De a, c, m et de la graine.

Q: GCL avec X0 = 4, a = 3, c = 2, m = 11. Quelle est la période ?
A: 5. La suite est 3, 0, 2, 8, 4, et X5 = 4 = X0.

## Quiz

### Qu'est-ce qui est vrai pour un générateur pseudo-aléatoire ?
- [ ] Il est vraiment imprévisible
- [x] Il est déterministe et reproductible à partir d'une graine
- [ ] Il ne se répète jamais
> Même graine, même suite. Il doit finir par se répéter.

### Dans un GCL avec m = 9, quelle est la période maximale possible ?
- [ ] 10
- [x] 9
- [ ] Infinie
> Il n'existe que 9 valeurs différentes (0 à 8).

### Une statistique du khi-deux de 12 avec une valeur critique de 7,8 signifie...
- [ ] On accepte l'hypothèse
- [x] On rejette l'hypothèse
- [ ] Le test n'est pas valide
> La statistique dépasse la valeur critique.

### Que compare le test KS ?
- [x] Les fonctions de répartition empirique et théorique
- [ ] Deux moyennes
- [ ] Deux graines
> Le plus grand écart vertical est la statistique.

### Un test KS donne K = 0,15 avec une valeur critique de 0,409. Que décides-tu ?
- [x] Ne pas rejeter l'uniformité
- [ ] Rejeter l'uniformité
- [ ] Le test demande plus de données
> 0,15 est plus petit que la valeur critique.

### GCL avec X0 = 7, a = 5, c = 3, m = 9. Quel est le troisième nombre généré ?
- [ ] 4
- [x] 5
- [ ] 7
> X1 = 2, X2 = 4, X3 = 5. La graine ne compte pas.

### 120 nombres dans 4 intervalles. Combien de degrés de liberté a le test du khi-deux ?
- [ ] 4
- [x] 3
- [ ] 119
> k - 1 = 3.

## Practice

1. Génère les cinq premiers nombres du GCL avec X0 = 3, a = 5, c = 1, m = 8. Le générateur est-il à période pleine ?
   <details><summary>Solution</summary>

   X1 = (15 + 1) mod 8 = 0, X2 = (0 + 1) mod 8 = 1, X3 = 6 mod 8 = 6, X4 = 31 mod 8 = 7, X5 = 36 mod 8 = 4. La suite 3, 0, 1, 6, 7, 4, 5, 2, 3 passe par les 8 valeurs avant de revenir, donc la période est 8 et elle est pleine.

   </details>

2. Un dé est lancé 60 fois avec les effectifs 8, 12, 9, 11, 10, 10. Teste son honnêteté avec alpha = 0,05 (la valeur critique pour 5 degrés de liberté est 11,07).
   <details><summary>Solution</summary>

   L'effectif attendu est 10 pour chaque face. khi2 = (4 + 4 + 1 + 1 + 0 + 0)/10 = 1,0. Comme 1,0 < 11,07, on accepte que le dé est honnête.

   </details>

3. Génère le GCL avec X0 = 1, a = 4, c = 1, m = 9 jusqu'à ce qu'il se répète. Quelle est la période, et que vaut U pour X1 ?
   <details><summary>Solution</summary>

   X1 = 5, X2 = 21 mod 9 = 3, X3 = 13 mod 9 = 4, X4 = 17 mod 9 = 8, X5 = 33 mod 9 = 6, X6 = 25 mod 9 = 7, X7 = 29 mod 9 = 2, X8 = 9 mod 9 = 0, X9 = 1.

   X9 = 1 = X0, donc la période est 9, le maximum pour m = 9. U1 = 5/9 = 0,556.

   </details>

4. 80 nombres dans 4 intervalles égaux donnent 30, 14, 20, 16. Teste l'uniformité à alpha = 0,05 (valeur critique 7,815).
   <details><summary>Solution</summary>

   E = 80/4 = 20. khi2 = (100 + 36 + 0 + 16)/20 = 152/20 = 7,6. Comme 7,6 < 7,815, on accepte l'uniformité, mais de justesse.

   </details>
