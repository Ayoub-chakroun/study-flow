---
id: graph-basics
title: "Graphes : vocabulaire, degrés et représentations"
lang: fr
---

## Learn

Un **graphe** ne garde que la structure d'un problème : qui est relié à qui, éventuellement avec un coût. Des villes et des routes, des personnes et des amitiés, des tâches et des liens « doit précéder » deviennent tous des graphes. Un seul algorithme résout alors des problèmes de domaines très différents.

### Graphes orientés et non orientés

- Un **graphe orienté** est $G = (S, A)$ : $S$ est un ensemble fini de **sommets**, $n = |S|$ est l'**ordre**, et $A \subseteq S \times S$ est l'ensemble des **arcs**, $m = |A|$.
- Dans l'arc $(i, j)$, $i$ est l'**origine** et $j$ l'**extrémité** (destination).
- Un **graphe non orienté** a des **arêtes** $\{i, j\}$, sans direction.
- Une **boucle** est un arc $(i, i)$. Un **graphe simple** n'a ni boucles ni arcs multiples. Sinon c'est un **multigraphe**.
- Un **graphe valué** $G = (S, A, c)$ donne à chaque arc un coût $c_{ij}$.

### Successeurs, prédécesseurs, degrés

- Successeurs : $\Gamma^+(i) = \{ j \mid (i, j) \in A \}$. Prédécesseurs : $\Gamma^-(i) = \{ j \mid (j, i) \in A \}$.
- Degré extérieur $d^+(i) = |\Gamma^+(i)|$, degré intérieur $d^-(i) = |\Gamma^-(i)|$, degré $d(i) = d^+(i) + d^-(i)$.
- Un sommet avec $d^- = 0$ est une **source**. Dans un graphe non orienté, $d(i)$ est le nombre d'arêtes en $i$.

**Lemme des poignées de main.** Dans un graphe orienté, $\sum d^+(i) = \sum d^-(i) = m$. Dans un graphe non orienté, $\sum d(i) = 2m$, car chaque arête est comptée à ses deux extrémités.

Donc le nombre de sommets de degré **impair** est toujours **pair**.

<details><summary>Vérifie-toi : 7 personnes peuvent-elles chacune serrer la main d'exactement 3 autres ?</summary>

Non. La somme des degrés vaudrait $7 \times 3 = 21$, qui est impair. Or $\sum d(i) = 2m$ est toujours pair.

</details>

### Graphes particuliers

| Graphe | Définition |
| --- | --- |
| Complet $K_n$ | Chaque paire de sommets est reliée : $m = n(n-1)/2$ |
| Biparti $K_{p,q}$ | $S = X \cup Y$, arêtes seulement entre $X$ et $Y$ |
| Cycle $C_n$ | 2-régulier : chaque degré vaut 2 |
| Arbre | Connexe et sans cycle |
| Symétrique (orienté) | $(i, j) \in A \Rightarrow (j, i) \in A$ |
| Complet (orienté) | Deux sommets quelconques sont reliés dans au moins un sens |

### Sous-graphe, graphe partiel

- **Sous-graphe induit** par $S' \subseteq S$ : on garde les sommets $S'$ et **tous** les arcs entre eux.
- **Graphe partiel** : on garde **tous** les sommets et seulement une partie $A' \subseteq A$ des arcs.
- **Clique** : un sous-graphe complet. **Stable** : des sommets deux à deux non adjacents.

### Chaînes, chemins, cycles, circuits

| | Sens ignoré | Sens respecté |
| --- | --- | --- |
| Ouvert | **Chaîne** | **Chemin** |
| Fermé | **Cycle** | **Circuit** |

- **Longueur** : le nombre d'arcs. Dans un graphe valué, le **coût** est la somme des $c_{ij}$.
- **Élémentaire** : tous les sommets distincts. **Simple** : tous les arcs distincts.
- Un cycle est une chaîne **simple** qui se referme. Faire 1–2–1 sur la même arête n'est pas un cycle.
- **Distance** $\text{dist}(x, y)$ : longueur de la plus courte chaîne, $+\infty$ s'il n'y en a pas. **Excentricité** $e(x) = \max_y \text{dist}(x, y)$. **Diamètre** $= \max_x e(x)$.

### Théorème d'Euler

Soit $G$ non orienté et **connexe**.

- $G$ a un **cycle eulérien** (chaque arête une fois, retour au départ) $\iff$ tous les degrés sont pairs.
- $G$ a une **chaîne eulérienne** $\iff$ il a **0 ou 2** sommets impairs. Les deux sommets impairs sont les extrémités.

Königsberg a quatre zones de terre de degrés 3, 5, 3, 3 : quatre sommets impairs, donc la promenade est impossible. Le dessin de la « maison » a les degrés 2, 3, 3, 4, 4 : deux sommets impairs, donc on peut le dessiner sans lever le crayon, en partant d'un sommet de degré 3.

### Connexité

- **Connexe** : une chaîne entre deux sommets quelconques. Un graphe orienté est connexe si sa version non orientée l'est.
- **Composante connexe** : un ensemble maximal de sommets reliés par des chaînes. Les composantes forment une **partition** de $S$.
- **Fortement connexe** (orienté) : un **chemin** de $i$ vers $j$ **et** de $j$ vers $i$, pour chaque paire.
- **Composante fortement connexe** (CFC) : un ensemble maximal de sommets mutuellement accessibles.
- Fortement connexe $\Rightarrow$ connexe, pas l'inverse. Le **graphe réduit** (un sommet par CFC) n'a jamais de circuit.

### Stocker un graphe en mémoire

| | Matrice d'adjacence | Matrice d'incidence | Listes de successeurs |
| --- | --- | --- | --- |
| Définition | $m_{ij} = 1$ si $(i,j) \in A$ | $b_{ik} = +1$ origine, $-1$ extrémité | Tableau de $n$ listes $\Gamma^+(i)$ |
| Mémoire | $\Theta(n^2)$ | $\Theta(nm)$ | $\Theta(n + m)$ |
| $(i,j)$ est-il un arc ? | $O(1)$ | $O(m)$ | $O(d^+(i))$ |
| Parcourir tout le graphe | $O(n^2)$ | $O(nm)$ | $O(n + m)$ |

- Dans la matrice d'adjacence, la ligne $i$ a pour somme $d^+(i)$ et la colonne $j$ a pour somme $d^-(j)$. Elle est symétrique pour un graphe non orienté.
- Chaque colonne de la matrice d'incidence a exactement un $+1$ et un $-1$. Elle sert en programmation linéaire (contraintes de flot).
- Les graphes réels sont en général creux ($m \ll n^2$), donc les listes de successeurs sont le choix par défaut. En Python : `G = {1: [(2,5), (3,2)], 2: [(3,1)]}`.

### Erreurs fréquentes

- Appeler une chaîne un chemin : un chemin doit suivre les arcs dans leur sens.
- Croire que « connexe » signifie « fortement connexe » pour un graphe orienté.
- Oublier que le théorème d'Euler demande un graphe **connexe**.
- Confondre sous-graphe induit (moins de sommets, tous leurs arcs) et graphe partiel (tous les sommets, moins d'arcs).

## Learn (beginner)

### Un graphe est une carte de liens

Dessine des points pour des choses et des traits pour les liens entre elles. Des villes et des routes, des amis sur un réseau social, ou des tâches d'un projet avec « faire A avant B ». Ce dessin est un graphe. Les points sont des **sommets**, les traits des **arêtes**. Si un trait a une flèche (une rue à sens unique), c'est un **arc** et le graphe est **orienté**.

### Compter les liens : les degrés

Le **degré** d'un sommet est le nombre de traits qui le touchent. Avec des flèches, on le sépare : les flèches qui partent ($d^+$, degré extérieur) et celles qui arrivent ($d^-$, degré intérieur).

Voici un fait utile à l'examen : additionne tous les degrés et tu obtiens **deux fois le nombre d'arêtes**. Chaque arête a deux extrémités, donc elle est comptée deux fois. C'est pourquoi le total est toujours pair.

### Se promener dans un graphe

- Une **chaîne** est une promenade qui ignore les flèches. Un **chemin** les suit, comme conduire avec des sens uniques.
- Si la promenade revient à son départ, une chaîne devient un **cycle** et un chemin devient un **circuit**.
- La **distance** entre deux sommets est le plus petit nombre de pas entre eux.

### Euler et les ponts

En 1736, la ville de Königsberg avait sept ponts. On se demandait : peut-on traverser chaque pont exactement une fois ? Euler a transformé les zones de terre en sommets et les ponts en arêtes. Chaque fois qu'on traverse une zone, on utilise deux ponts, un pour arriver et un pour repartir. Donc seuls le départ et l'arrivée peuvent avoir un nombre impair de ponts. Königsberg avait quatre zones impaires, donc la promenade était impossible.

La règle : **0 sommet impair** signifie qu'on peut faire une boucle ; **2 sommets impairs** signifie qu'on peut faire une promenade d'un sommet impair à l'autre ; plus, c'est impossible.

### Tout d'un seul tenant ?

Un graphe est **connexe** si on peut aller de n'importe quel sommet à n'importe quel autre (en ignorant les flèches). Avec des flèches, **fortement connexe** est plus strict : il faut pouvoir aller et revenir en suivant les flèches. Une route à sens unique de A vers B rend le graphe connexe, mais pas fortement connexe.

### Comment un ordinateur le stocke

- **Matrice d'adjacence** : une grille de $n \times n$ cases, avec un 1 là où il y a un arc. Rapide pour vérifier un arc, mais elle gaspille de la place pour les grands graphes creux.
- **Listes de successeurs** : pour chaque sommet, la liste des destinations de ses flèches. Petites et rapides à parcourir. C'est ce qu'utilisent la plupart des programmes.

### Vérifie-toi

<details><summary>Existe-t-il un graphe simple à 5 sommets de degrés 3, 3, 3, 3, 3 ?</summary>

Non. La somme vaut 15, qui est impaire, alors que la somme des degrés doit valoir $2m$.

</details>

<details><summary>Un graphe connexe a les degrés 2, 2, 4, 3, 3. Peut-on le dessiner sans lever le crayon ?</summary>

Oui, sous forme de chaîne eulérienne : il y a exactement 2 sommets impairs. On part d'un sommet de degré 3 et on termine à l'autre.

</details>

### En une phrase

Un graphe, ce sont des sommets plus des liens ; les degrés ont pour somme $2m$, Euler demande 0 ou 2 sommets impairs, et les listes de successeurs sont la façon habituelle de le stocker.

## Key points

- $G = (S, A)$, $n$ sommets (ordre), $m$ arcs ; les arcs sont orientés, les arêtes non.
- $\Gamma^+, \Gamma^-$, $d^+, d^-$, $d = d^+ + d^-$.
- Lemme des poignées de main : $\sum d(i) = 2m$ ; le nombre de sommets impairs est pair.
- Chaîne / cycle ignorent le sens ; chemin / circuit le suivent. Élémentaire = sommets distincts, simple = arcs distincts.
- Euler (graphe connexe) : cycle eulérien ssi tous les degrés pairs ; chaîne eulérienne ssi 0 ou 2 sommets impairs.
- Le sous-graphe induit garde tous les arcs entre les sommets choisis ; le graphe partiel garde tous les sommets.
- Fortement connexe implique connexe ; les composantes et les CFC forment une partition de $S$.
- Mémoire : matrice $\Theta(n^2)$, incidence $\Theta(nm)$, listes de successeurs $\Theta(n+m)$.

## Cards

Q: Qu'est-ce que l'ordre d'un graphe ?
A: Son nombre de sommets, $n = |S|$.

Q: Définis $\Gamma^+(i)$ et $d^+(i)$.
A: $\Gamma^+(i)$ est l'ensemble des successeurs de $i$ ; $d^+(i) = |\Gamma^+(i)|$ est son degré extérieur.

Q: Énonce le lemme des poignées de main pour un graphe non orienté.
A: $\sum_i d(i) = 2m$.

Q: Pourquoi le nombre de sommets de degré impair est-il toujours pair ?
A: Parce que la somme de tous les degrés, $2m$, est paire.

Q: Chaîne ou chemin ?
A: Une chaîne ignore le sens des arcs ; un chemin le suit.

Q: Cycle ou circuit ?
A: Un cycle est une chaîne simple fermée (sens ignoré) ; un circuit est un chemin fermé (sens respecté).

Q: Chaîne élémentaire ou simple ?
A: Élémentaire : tous les sommets distincts. Simple : tous les arcs distincts.

Q: Condition d'Euler pour un cycle eulérien ?
A: Le graphe est connexe et chaque sommet a un degré pair.

Q: Condition d'Euler pour une chaîne eulérienne ?
A: Le graphe est connexe et a 0 ou 2 sommets impairs (les extrémités).

Q: Sous-graphe induit ou graphe partiel ?
A: Sous-graphe induit : certains sommets avec tous les arcs entre eux. Graphe partiel : tous les sommets avec certains arcs.

Q: Fortement connexe ?
A: Pour chaque paire $i, j$, il existe un chemin de $i$ vers $j$ et un de $j$ vers $i$.

Q: Mémoire d'une matrice d'adjacence et des listes de successeurs ?
A: $\Theta(n^2)$ et $\Theta(n + m)$.

Q: Arêtes du graphe complet $K_n$ ?
A: $n(n-1)/2$.

## Quiz

### Dans $A = \{(1,2),(1,3),(2,3),(3,2),(4,4),(4,5)\}$, que vaut $d^+(1)$ ?
- [ ] 1
- [x] 2
- [ ] 3
> Le sommet 1 a deux arcs sortants : $(1,2)$ et $(1,3)$.

### Un graphe non orienté a les degrés 3, 2, 2, 1. Combien a-t-il d'arêtes ?
- [ ] 8
- [x] 4
- [ ] 2
> $\sum d = 8 = 2m$, donc $m = 4$.

### Un graphe connexe a 4 sommets de degré impair. A-t-il une chaîne eulérienne ?
- [ ] Oui
- [x] Non
- [ ] Seulement s'il est complet
> Une chaîne eulérienne demande 0 ou 2 sommets impairs. C'est le cas de Königsberg.

### Il y a une route de $a$ vers $d$ mais pas de retour. Le graphe est :
- [x] Connexe mais pas fortement connexe
- [ ] Fortement connexe
- [ ] Non connexe
> En ignorant le sens, tout est relié ; en le suivant, on ne peut pas revenir.

### Un réseau routier de 10 000 villes et 25 000 routes. Meilleure représentation ?
- [ ] Matrice d'adjacence
- [x] Listes de successeurs
- [ ] Matrice d'incidence
> Le graphe est creux : les listes prennent $\Theta(n + m)$, la matrice $10^8$ cases.

## Practice

1. Existe-t-il un graphe simple de degrés 4, 4, 3, 2, 1 ?
   <details><summary>Solution</summary>

   La somme vaut 14, paire, donc le lemme ne l'exclut pas. Mais avec 5 sommets, un sommet de degré 4 est relié aux quatre autres. Deux tels sommets donnent à chaque sommet un degré d'au moins 2, ce qui contredit le degré 1. Il n'existe donc pas.

   </details>

2. Un graphe orienté a $\Gamma^+(1) = \{2, 4\}$, $\Gamma^+(2) = \{3, 5\}$, $\Gamma^+(3) = \{6\}$, $\Gamma^+(4) = \{1\}$, $\Gamma^+(5) = \{4\}$, $\Gamma^+(6) = \{5\}$. Écris la ligne du sommet 2 dans la matrice d'adjacence et donne $d^-(4)$.
   <details><summary>Solution</summary>

   Ligne 2 : $(0, 0, 1, 0, 1, 0)$. Le sommet 4 est successeur de 1 et de 5, donc $d^-(4) = 2$.

   </details>

3. Combien d'arêtes a $K_6$, et a-t-il un cycle eulérien ?
   <details><summary>Solution</summary>

   $6 \times 5 / 2 = 15$ arêtes. Chaque sommet a le degré 5, impair, donc il n'y a pas de cycle eulérien (ni de chaîne eulérienne, puisque 6 sommets sont impairs).

   </details>
