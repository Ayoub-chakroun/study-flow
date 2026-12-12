---
id: minimax-alpha-beta
title: Jeux à deux joueurs, minimax et alpha-bêta
lang: fr
---

## Learn

### Les jeux à deux joueurs

On étudie les jeux qui ont ces propriétés :

- deux joueurs jouent à tour de rôle ;
- toute la situation est visible (information complète) ;
- il n'y a pas de hasard ;
- le gain d'un joueur est la perte de l'autre (**somme nulle**).

Exemples : morpion, dames, échecs. Les jeux à information cachée (poker, bridge) demandent des probabilités.

Un jeu est un problème de recherche en quatre parties :

- un **état initial** ;
- une **fonction de transition** (les coups légaux) ;
- un **test de fin** (positions terminales) ;
- une **fonction d'utilité** (+1 pour une victoire du premier joueur, -1 pour une défaite, 0 pour un nul).

L'adversaire choisit la moitié des coups. Une solution est donc une **stratégie**, pas un simple chemin : une réponse à chaque coup possible de l'adversaire.

### Minimax

On appelle **MAX** le joueur qu'on veut faire gagner et **MIN** l'adversaire. MAX choisit le coup qui maximise l'utilité. MIN choisit le coup qui la minimise.

L'arbre alterne des niveaux de nœuds MAX et MIN. La **valeur minimax** d'un nœud est :

- l'utilité, si le nœud est terminal ;
- le **maximum** des valeurs des fils, à un nœud MAX ;
- le **minimum** des valeurs des fils, à un nœud MIN.

La valeur de la racine est ce que MAX peut garantir face à un adversaire parfait. MAX joue le coup qui mène au fils ayant cette valeur.

### L'élagage alpha-bêta

Minimax visite tous les nœuds. Alpha-bêta donne **le même résultat** mais saute les branches qui ne peuvent pas le changer. Il transporte deux nombres :

- **α** : la meilleure valeur que MAX peut déjà garantir (commence à -∞) ;
- **β** : la meilleure valeur que MIN peut déjà garantir (commence à +∞).

On fait descendre α et β. À chaque nœud :

- À un nœud MAX, on augmente α avec la valeur de chaque fils.
- À un nœud MIN, on diminue β avec la valeur de chaque fils.
- Si **α ≥ β**, on arrête d'examiner les autres fils (**coupe**).

### Exemple détaillé (exercice 1 du cours)

La racine a est MAX. Ses fils b, c, d sont MIN, et en dessous il y a des nœuds MAX. Les feuilles, de gauche à droite, sont 4 8 | 8 3 | 7 9 | 4 1 | 0 5 | 7 8 | 1 5.

Valeurs minimax :

- b : e = max(4, 8) = 8 et f = max(8, 3) = 8, donc b = min(8, 8) = 8.
- c : g = max(7, 9) = 9, h = max(4, 1) = 4 et i = max(0, 5) = 5, donc c = min(9, 4, 5) = 4.
- d : j = max(7, 8) = 8 et k = max(1, 5) = 5, donc d = min(8, 5) = 5.
- Racine : max(8, 4, 5) = **8**. MAX joue le premier coup, vers b.

Essaie les deux algorithmes sur le même arbre :

<visual name="minimax-tree"></visual>

Coupes alpha-bêta, en visitant les fils de gauche à droite :

1. Dans f, après la première feuille 8, α = 8 et β = 8 (venant de b), donc la feuille **3 est coupée**.
2. Dans c, après h = 4, β = 4 est inférieur à α = 8, donc le nœud **i est coupé**.
3. Dans d, après j = 8, α = 8 et β = 8, donc le nœud **k est coupé**.

Seules 9 des 14 feuilles sont examinées, et la réponse reste 8. (La correction imprimée indique g = 7. Il faudrait max(7, 9) = 9, mais cela ne change ni c ni la racine.)

### L'ordre des fils compte-t-il ?

Pour minimax, non : chaque nœud est visité de toute façon. Pour alpha-bêta, **oui**.

- Avec les meilleurs coups en premier, les coupes arrivent tôt. Dans le meilleur cas, la recherche ne regarde qu'environ la racine carrée du nombre de nœuds du minimax simple.
- Dans le pire ordre, rien n'est coupé.
- Dans l'exercice 3 du TD, on reconnaît le sens du parcours (de gauche à droite ou de droite à gauche) à l'endroit où apparaissent les premières coupes.

## Learn (beginner)

### Deux joueurs, un nombre

Imagine un jeu qui se termine par un score. Tu veux un score élevé, ton adversaire veut un score bas. Tu supposes que ton adversaire est malin et choisit toujours le coup le pire pour toi. Alors tu choisis le coup qui est le meilleur face à cela. C'est le minimax : **le max des mins**.

### Le choix de la pizza

Tu choisis une porte parmi trois. Derrière chaque porte, ta sœur choisit une boîte parmi deux, et la valeur de la boîte te revient. Elle choisit la plus petite. Donc pour chaque porte, tu regardes le pire cas (le min des boîtes), et tu ouvres la porte dont le pire cas est le meilleur (le max).

### Alpha-bêta : pourquoi regarder plus loin ?

Supposons que la porte 1 te garantit 8. À la porte 2, la première boîte de ta sœur montre 4. Elle choisira 4 ou moins, donc la porte 2 est moins bonne que la porte 1. Pas besoin d'ouvrir ses autres boîtes. Les sauter, c'est une coupe.

### Vérifie-toi

Que calcule un nœud MIN ?

<details><summary>Réponse</summary>

Le minimum des valeurs de ses fils.

</details>

### En une phrase

Minimax choisit le coup dont le pire cas est le meilleur, et alpha-bêta fait le même travail en sautant les branches qui ne peuvent pas compter.

## Key points

- Les jeux à somme nulle et à information complète se cherchent comme des arbres à niveaux MAX et MIN.
- MAX prend le maximum des fils, MIN le minimum.
- Alpha-bêta : α est la valeur garantie de MAX, β celle de MIN. Coupe quand α ≥ β.
- Alpha-bêta renvoie la même valeur de racine que minimax, avec moins de nœuds.
- Un bon ordre des coups rend alpha-bêta beaucoup plus rapide.
- Arbre du cours : valeur de racine 8 et 9 feuilles examinées sur 14.

## Cards

Q: Que calcule un nœud MAX ?
A: Le maximum des valeurs de ses fils.

Q: Que calcule un nœud MIN ?
A: Le minimum des valeurs de ses fils.

Q: Qu'est-ce que la valeur minimax de la racine ?
A: L'utilité que MAX peut garantir face à un adversaire parfait.

Q: Que sont alpha et bêta ?
A: Alpha est la meilleure valeur que MAX peut déjà garantir (commence à -infini). Bêta est la meilleure valeur que MIN peut déjà garantir (commence à +infini).

Q: Quand alpha-bêta coupe-t-il ?
A: Quand alpha est supérieur ou égal à bêta.

Q: Alpha-bêta change-t-il le résultat de minimax ?
A: Non, il renvoie la même valeur mais visite moins de nœuds.

Q: L'ordre des fils compte-t-il ?
A: Pas pour minimax. Pour alpha-bêta, explorer les bons coups d'abord crée plus de coupes.

Q: Quel type de jeux minimax traite-t-il ?
A: À deux joueurs, à somme nulle, à information complète, sans hasard.

## Quiz

### Un nœud MIN a les fils 9, 4, 5. Quelle est sa valeur ?
- [ ] 9
- [x] 4
- [ ] 5
> MIN prend le minimum.

### À un nœud MIN, alpha vaut 8 et le premier fils renvoie 4. Que se passe-t-il ?
- [ ] On continue avec les autres fils
- [x] On coupe les autres fils
- [ ] On renvoie 8
> β devient 4, donc α ≥ β : rien ne peut plus faire monter la valeur au-dessus de 4, et MAX a déjà 8.

### Alpha-bêta comparé à minimax...
- [ ] Donne une meilleure valeur
- [x] Donne la même valeur avec moins de nœuds
- [ ] Ne sert qu'aux échecs
> L'élagage ne change jamais la valeur de la racine.

## Practice

1. Calcule la valeur minimax d'une racine MAX ayant les fils MIN [3, 5], [2, 9] et [4, 1] (feuilles).
   <details><summary>Solution</summary>

   Les fils MIN donnent min(3, 5) = 3, min(2, 9) = 2 et min(4, 1) = 1. La racine vaut max(3, 2, 1) = 3.

   </details>

2. Applique alpha-bêta (de gauche à droite) au même arbre. Quelles feuilles sont coupées ?
   <details><summary>Solution</summary>

   Premier fils MIN : feuilles 3 et 5, valeur 3, donc α à la racine devient 3. Deuxième fils : la première feuille est 2, donc β = 2 et α = 3 ≥ 2, la feuille 9 est coupée. Troisième fils : la première feuille 4 donne β = 4, plus grand que α, donc il faut aussi 1 : le min est 1, pas de coupe. La racine vaut 3, et une feuille (9) a été sautée.

   </details>

3. Pourquoi MAX ne peut-il pas simplement suivre un chemin comme dans A* ?
   <details><summary>Solution</summary>

   L'adversaire choisit un coup sur deux, donc MAX ne contrôle pas le chemin. Il lui faut une stratégie qui répond à tous les coups possibles de l'adversaire, ce que calcule minimax.

   </details>
