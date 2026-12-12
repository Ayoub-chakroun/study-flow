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

Il faut vérifier que les nombres ont vraiment l'air uniformes et indépendants. Deux tests classiques :

**Test du khi-deux** (fréquences). On découpe [0, 1) en k intervalles égaux. On compare les effectifs observés `O` aux effectifs attendus `E` :

`khi2 = somme de (O - E)^2 / E`

Le nombre de degrés de liberté est `k - 1`. Si `khi2` est **plus grand que la valeur critique**, on rejette l'hypothèse. Sinon, on l'accepte.

**Test de Kolmogorov-Smirnov (KS)** (fonction de répartition). On trie l'échantillon. On compare la fonction de répartition empirique `F0(x)` à la théorique `Fe(x)` et on prend le plus grand écart :

`K = max |Fe(x) - F0(x)|`

Si `K` est **plus grand que la valeur critique** (lue dans une table à partir de `alpha` et `n`), on rejette. Pour n = 10 et alpha = 0,05, la valeur critique est environ 0,409.

On utilise le khi-deux pour des données **discrètes** ou groupées, et KS pour des données **continues**. Les deux servent pour tester les générateurs et pour la validation.

**Exemple.** 120 nombres dans 4 intervalles égaux : 35, 28, 32, 25. Attendu : 30 chacun. `khi2 = (25 + 4 + 4 + 25)/30 = 1,93`. Avec 3 degrés de liberté et alpha = 0,05, la valeur critique est 7,815. Comme 1,93 < 7,815, l'hypothèse d'uniformité est acceptée.

## Learn (beginner)

### Une recette qui ressemble au hasard

Imagine une recette : « prends le dernier nombre, multiplie par 5, ajoute 3, garde le reste de la division par 9 ». En partant de 7, tu obtiens 2, 4, 5, 1, 8, 7. Cela a l'air aléatoire, mais quiconque a la recette et le nombre de départ obtient la même liste. C'est un générateur pseudo-aléatoire.

### Pourquoi ça se répète ?

Le reste de la division par 9 ne peut valoir que 0 à 8. Il n'y a que 9 valeurs possibles, donc après au plus 9 étapes on doit revoir une valeur, et alors toute la liste se répète. C'est pourquoi **m doit être grand**.

### Lancer des fléchettes pour pi

Dessine un carré et un quart de cercle à l'intérieur. Lance des fléchettes au hasard. La proportion de fléchettes dans le cercle te donne l'aire du cercle, et de l'aire tu tires pi. Quelques fléchettes donnent une réponse grossière, des milliers en donnent une bonne. Cette idée, « estimer en lançant beaucoup de choses au hasard », c'est Monte-Carlo.

### Mon dé est-il honnête ?

Tu lances un dé 60 fois. Tu t'attends à environ 10 fois chaque face. Si tu vois 10, 9, 11, 10, 12, 8, ça a l'air correct. Si tu vois 25 six, il y a un problème. Le nombre du khi-deux additionne à quel point chaque effectif s'éloigne de 10. Une table te dit ensuite si le total est trop grand pour être dû à la chance.

### Vérifie-toi

Écris la formule du GCL.

<details><summary>Réponse</summary>

X(n+1) = (a * X(n) + c) mod m.

</details>

### En une phrase

Un générateur est une formule déterministe qui imite le hasard, et on le contrôle avec des tests statistiques avant de lui faire confiance.

## Key points

- Pseudo-aléatoire : déterministe, reproductible à partir de la graine.
- GCL : X(n+1) = (a X(n) + c) mod m. Le module m limite la période.
- Bon générateur : uniforme, indépendant, longue période.
- Monte-Carlo pour pi : 4 * dedans / total.
- Khi-deux : somme (O-E)^2/E, ddl = k-1. Rejet si plus grand que la valeur critique.
- KS : K = max |Fe - F0|. Rejet si plus grand que la valeur critique.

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

## Practice

1. Génère les cinq premiers nombres du GCL avec X0 = 3, a = 5, c = 1, m = 8. Le générateur est-il à période pleine ?
   <details><summary>Solution</summary>

   X1 = (15 + 1) mod 8 = 0, X2 = (0 + 1) mod 8 = 1, X3 = 6 mod 8 = 6, X4 = 31 mod 8 = 7, X5 = 36 mod 8 = 4. La suite 3, 0, 1, 6, 7, 4, 5, 2, 3 passe par les 8 valeurs avant de revenir, donc la période est 8 et elle est pleine.

   </details>

2. Un dé est lancé 60 fois avec les effectifs 8, 12, 9, 11, 10, 10. Teste son honnêteté avec alpha = 0,05 (la valeur critique pour 5 degrés de liberté est 11,07).
   <details><summary>Solution</summary>

   L'effectif attendu est 10 pour chaque face. khi2 = (4 + 4 + 1 + 1 + 0 + 0)/10 = 1,0. Comme 1,0 < 11,07, on accepte que le dé est honnête.

   </details>
