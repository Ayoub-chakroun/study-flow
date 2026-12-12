---
id: state-space-search
title: Recherche dans un espace d'états, BFS et DFS
lang: fr
---

## Learn

### Formuler un problème

Pour résoudre un problème par la recherche, on le décrit comme un **espace d'états** :

- l'**état initial** ;
- le **test de but** (ou les états finaux) ;
- une **forme générale** d'un état (à quoi ressemble un état et quelles valeurs sont permises) ;
- les **opérateurs** (fonction successeur) : les actions, chacune donnant un nouvel état ;
- une **fonction de coût** (souvent 1 par action).

Les états et les opérateurs forment un **graphe d'états** (ou un arbre si on le déplie). Une **solution** est un chemin de l'état initial à un état but.

### La recherche non informée

- La **recherche en largeur (BFS)** développe d'abord les nœuds les moins profonds, niveau par niveau, avec une **file**. Elle trouve une solution avec le moins d'étapes (optimale quand chaque action coûte 1), mais elle stocke un niveau entier, donc la mémoire est importante.
- La **recherche en profondeur (DFS)** descend une branche aussi loin que possible, puis revient en arrière, avec une **pile** (ou la récursivité). Elle utilise peu de mémoire et convient quand les solutions sont des feuilles profondes, mais elle peut boucler à l'infini sans liste des visités et ne donne pas le plus court chemin.

Il faut toujours garder une liste des états visités pour éviter les cycles.

### Exemple : missionnaires et cannibales

Trois missionnaires et trois cannibales doivent traverser une rivière dans un bateau de deux places. Sur chaque rive où il y a des missionnaires, les cannibales ne doivent pas être plus nombreux.

- **État :** (c, m, côté) avec c cannibales et m missionnaires sur la rive gauche, et le bateau à gauche ou à droite.
- **Initial :** (3, 3, gauche). **But :** (0, 0, droite).
- **Opérateurs :** transporter 1 ou 2 personnes : (1c), (2c), (1m), (2m), (1c + 1m).
- **État légal :** m = 0 ou c ≤ m à gauche, et la même condition à droite (3 - c, 3 - m).

La BFS sur cet espace donne **16 états légaux atteignables** et la plus courte solution compte **11 traversées**. Il existe exactement quatre solutions différentes en 11 étapes. L'espace d'états est petit, donc n'importe quelle recherche fonctionne.

### Autres formulations (TD 2)

**Coloriage de carte avec quatre couleurs.** État initial : aucune région coloriée. But : toutes les régions coloriées et deux voisines n'ont jamais la même couleur. Successeur : colorier une région non coloriée avec une couleur non utilisée par ses voisines. Coût : un par affectation.

**Trouver l'enregistrement fautif dans un fichier.** État initial : tous les enregistrements. But : un seul enregistrement qui provoque l'erreur. Successeur : tester la première moitié des enregistrements, et si elle passe, aller à la seconde moitié (recherche dichotomique). Coût : nombre d'exécutions.

**Jeu des allumettes (deux tas de 3, on retire 1 ou 2 allumettes d'un tas, celui qui prend la dernière perd).** État : (a, b). État initial : (3, 3). Opérateurs : (a - 1, b), (a - 2, b), (a, b - 1), (a, b - 2). Le joueur qui arrive à (0, 0) perd. En explorant tout le graphe, on voit que le premier joueur gagne en retirant 2 allumettes d'un tas, ce qui laisse (1, 3), position d'où le joueur qui doit jouer perd toujours.

**8 reines.** Formulation 1 : l'état est n'importe quelle disposition de reines, on commence sans reine, on ajoute une reine sur n'importe quelle case, but quand 8 reines ne s'attaquent pas. La formulation 2 commence avec toutes les reines dans la colonne 1 et déplace une reine à la fois. Une meilleure formulation ajoute une reine par colonne sur une case non attaquée, ce qui réduit énormément l'espace.

**Comparaison.** La BFS est complète et optimale pour des coûts unitaires mais utilise beaucoup de mémoire. La DFS utilise peu de mémoire. Quand la solution est dans les feuilles, comme pour les cannibales et les reines, la DFS l'atteint avec moins d'effort.

## Learn (beginner)

### Un labyrinthe

Imagine un labyrinthe. Un état, c'est l'endroit où tu te trouves. Une action, c'est un pas vers une case voisine. Le but, c'est la sortie. Chercher, c'est juste essayer des pas dans un ordre malin.

### BFS : les ronds dans l'eau

Lâche une pierre dans l'eau. Les ronds s'étendent de la même façon dans toutes les directions, un anneau à la fois. La BFS fait pareil : d'abord toutes les cases à distance 1, puis à distance 2, et ainsi de suite. La première fois qu'elle touche la sortie, tu as le chemin le plus court.

### DFS : l'explorateur

Avance dans un couloir jusqu'à une impasse, puis reviens au dernier carrefour et essaie un autre chemin. Tu utilises peu de mémoire, tu ne retiens pas les anneaux, mais tu peux prendre un long chemin vers la sortie.

### Pourquoi une liste des visités ?

Sans noter où tu es déjà passé, tu risques de tourner en rond pour toujours.

### Vérifie-toi

Quelle structure de données la DFS utilise-t-elle ?

<details><summary>Réponse</summary>

Une pile, ou la récursivité.

</details>

### En une phrase

Un problème de recherche, ce sont des états plus des actions ; la BFS regarde d'abord tout ce qui est proche, la DFS plonge d'abord en profondeur.

## Key points

- Un problème : état initial, test de but, forme des états, opérateurs, coût.
- La BFS utilise une file, trouve le plus court chemin (coûts unitaires), demande beaucoup de mémoire.
- La DFS utilise une pile, peu de mémoire, pas de garantie de plus court chemin, peut boucler.
- Garder une liste des visités.
- Missionnaires et cannibales : 16 états légaux, 11 traversées, 4 solutions.

## Cards

Q: Quelle structure de données la BFS utilise-t-elle ?
A: Une file (premier entré, premier sorti).

Q: Quelle structure de données la DFS utilise-t-elle ?
A: Une pile, ou la récursivité.

Q: La BFS est-elle optimale ?
A: Oui quand chaque action a le même coût : elle trouve la solution avec le moins d'étapes.

Q: Pourquoi la DFS est-elle risquée ?
A: Elle peut boucler à l'infini sur les cycles et ne garantit pas la plus courte solution.

Q: Éléments d'une formulation en espace d'états ?
A: État initial, test de but, forme générale des états, opérateurs et fonction de coût.

Q: Combien de traversées faut-il au minimum pour le problème des 3 missionnaires et 3 cannibales ?
A: 11 traversées.

Q: Pourquoi garder une liste des visités ?
A: Pour éviter d'explorer de nouveau le même état et de boucler.

Q: Pourquoi la meilleure formulation des 8 reines est-elle plus rapide ?
A: Elle ajoute une reine par colonne seulement sur des cases non attaquées, donc beaucoup moins d'états sont générés.

## Quiz

### Quelle recherche trouve le chemin avec le moins d'étapes ?
- [x] BFS
- [ ] DFS
- [ ] Aucune
> La BFS explore niveau par niveau.

### Laquelle utilise le moins de mémoire ?
- [ ] BFS
- [x] DFS
- [ ] Les deux pareil
> La DFS ne garde que la branche courante.

### Missionnaires et cannibales : quel état est illégal ?
- [ ] (1 cannibale, 3 missionnaires) sur une rive
- [x] (2 cannibales, 1 missionnaire) sur une rive
- [ ] (2 cannibales, 0 missionnaire) sur une rive
> S'il y a un missionnaire, les cannibales ne doivent pas être plus nombreux. Sans missionnaire, c'est correct.

## Practice

1. Formule le problème des quatre reines comme un espace d'états.
   <details><summary>Solution</summary>

   État : un placement de reines dans les k premières colonnes, une par colonne, aucune n'en attaquant une autre. État initial : aucune reine. Opérateur : placer une reine dans la colonne suivante sur une ligne non attaquée par les reines précédentes. But : 4 reines placées. Coût : 1 par placement. Il existe deux solutions : lignes (2, 4, 1, 3) et (3, 1, 4, 2).

   </details>

2. En BFS sur un arbre de facteur de branchement 2, combien de nœuds y a-t-il au niveau 5 ?
   <details><summary>Solution</summary>

   Le niveau d a 2^d nœuds, donc le niveau 5 a 32 nœuds. La file peut tous les contenir, c'est pourquoi la BFS demande autant de mémoire.

   </details>
