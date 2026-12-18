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

### Composantes connexes avec un parcours en largeur

Les sujets donnent un graphe sous forme de deux listes, $V$ et $E$, puis demandent s'il est connexe. Sur papier, la méthode sûre est le **parcours en largeur** (BFS). Il part d'un sommet, visite tous ses voisins, puis les voisins de ceux-ci, et ainsi de suite. Une **file** (premier entré, premier sorti) garde les sommets qui attendent d'être explorés.

Tous les sommets atteints par le BFS sont dans la même composante connexe que le départ. Si un sommet n'est jamais atteint, le graphe n'est **pas** connexe. Relance un BFS depuis ce sommet pour obtenir la composante suivante, et recommence jusqu'à ce que chaque sommet soit placé.

L'**arbre couvrant du BFS** garde seulement les arêtes qui ont découvert un nouveau sommet. Une composante de $k$ sommets a un arbre de $k - 1$ arêtes. La leçon sur les parcours de graphes détaille le BFS.

<details><summary>Vérifie-toi : un graphe a 8 sommets, et un BFS depuis A n'en atteint que 5. Est-il connexe ?</summary>

Non. Trois sommets ne sont pas atteignables depuis A, donc il n'y a pas de chaîne de A vers eux. Le graphe a au moins 2 composantes connexes.

</details>

### Trouver les composantes fortement connexes à la main

Pour un graphe orienté, prends un sommet $v$. Liste les sommets que $v$ atteint en suivant les flèches (ses **descendants**). Puis liste les sommets qui atteignent $v$ (ses **ascendants**). La composante fortement connexe de $v$ est l'intersection des deux listes.

Exemple : successeurs $1 : 2$ ; $2 : 3, 4$ ; $3 : 1$ ; $4 : 5$ ; $5 : 6$ ; $6 : 4, 7$ ; $7$ : aucun.

```graph
1 at 0 0
2 at 1.4 0
3 at 0.7 1.2
4 at 2.8 0
5 at 4.2 0
6 at 3.5 1.2
7 at 4.9 1.2
1 -> 2
2 -> 3
3 -> 1
2 -> 4
4 -> 5
5 -> 6
6 -> 4
6 -> 7
step: Le graphe. Cherche qui atteint qui.
step: **Depuis 1** on atteint tous les sommets, mais seuls 2 et 3 reviennent à 1. Composante $\{1, 2, 3\}$.
done 1 2 3 1-2 2-3 3-1
step: **Depuis 4** on atteint 5, 6 et 7, mais 7 ne revient jamais. Composante $\{4, 5, 6\}$.
good 4 5 6 4-5 5-6 6-4
step: **7** n'a aucun successeur, il est seul : $\{7\}$. Les arcs 2 → 4 et 6 → 7 relient des composantes sans chemin retour.
seen 7
dim 2-4 6-7
```
<p class="caption">Deux circuits, 1-2-3 et 4-5-6, reliés par l'arc à sens unique 2 → 4.</p>

| Sommet | Descendants | Ascendants | Composante |
| --- | --- | --- | --- |
| 1 | $\{1, 2, 3, 4, 5, 6, 7\}$ | $\{1, 2, 3\}$ | $\{1, 2, 3\}$ |
| 4 | $\{4, 5, 6, 7\}$ | $\{1, 2, 3, 4, 5, 6\}$ | $\{4, 5, 6\}$ |
| 7 | $\{7\}$ | les 7 sommets | $\{7\}$ |

Le graphe a donc 3 composantes fortement connexes. Il n'est pas fortement connexe : 7 n'a pas de successeur, donc il n'atteint personne.

<details><summary>Vérifie-toi : successeurs a : b, b : a, c, et c n'en a aucun. Quelles sont les composantes fortement connexes ?</summary>

$\{a, b\}$ et $\{c\}$. a et b s'atteignent mutuellement. c n'atteint personne, donc il est seul.

</details>

### Trois preuves qui reviennent aux examens

**Somme des degrés.** Chaque arête a deux bouts, donc elle ajoute 1 au degré de chaque bout. Sur les $m$ arêtes, la somme des degrés vaut $2m$, un nombre pair. Sers-t'en pour montrer qu'une situation est impossible : 7 personnes avec 3 amis chacune donnent $21$, qui est impair.

**Deux sommets de même degré** (graphe simple, $n \ge 2$). Un degré est entre $0$ et $n - 1$, donc $n$ valeurs pour $n$ sommets. Mais $0$ et $n - 1$ ne peuvent pas apparaître ensemble : un sommet de degré $n - 1$ est relié à tous, donc personne n'a le degré 0. Il reste $n - 1$ valeurs pour $n$ sommets, donc deux sommets en partagent une. C'est le **principe des tiroirs** : $n$ lettres dans $n - 1$ tiroirs mettent deux lettres dans un même tiroir.

**Pas de pont quand tous les degrés sont pairs.** Un **pont** est une arête dont la suppression déconnecte le graphe. Suppose le graphe connexe avec tous les degrés pairs, et $\{u, v\}$ un pont. Enlève-le, et regarde le morceau qui contient $u$. Seul $u$ y a un degré impair, donc les degrés de ce morceau ont une somme impaire. Cela contredit la somme $2m$, donc il n'y a pas de pont.

<details><summary>Vérifie-toi : un graphe simple à 5 sommets peut-il avoir les degrés 0, 1, 2, 3, 4 ?</summary>

Non. Le sommet de degré 4 est relié aux 4 autres, donc aucun sommet ne peut avoir le degré 0. C'est exactement le cas que la preuve des tiroirs exclut.

</details>

### Compter les graphes et graphes d'états

**Compter.** Avec $n$ sommets numérotés et sans boucles, il y a $n(n-1)/2$ arêtes possibles, chacune présente ou non. Il y a donc $2^{n(n-1)/2}$ graphes non orientés. Un graphe orienté a $n(n-1)$ arcs possibles, donc $2^{n(n-1)}$ graphes. Pour $n = 3$ : 8 non orientés et 64 orientés.

**Avec des boucles.** Si un sommet peut être relié à lui-même, chacune des $n$ boucles est un choix de plus. Cela donne $2^{n^2}$ graphes orientés et $2^{n(n+1)/2}$ graphes non orientés.

**Graphes d'états.** Une énigme devient un graphe : chaque **état** est un sommet, et chaque mouvement permis est un arc. Résoudre l'énigme, c'est trouver un chemin de l'état de départ à l'état voulu. Le TD 4 le fait avec deux récipients de 5 et 3 litres : un état est le couple des quantités, et on cherche un chemin de $(0, 0)$ vers un état qui contient 4 litres.

**Le passeur (chapitre 1 du cours).** Un passeur doit faire traverser une rivière à un loup, une chèvre et un chou. Sa barque porte lui et un seul des trois. Laissés seuls, le loup mange la chèvre, et la chèvre mange le chou.

Un état est l'ensemble de ceux qui sont sur la rive de départ, passeur compris. On enlève les états qui laissent le loup avec la chèvre, ou la chèvre avec le chou, sans le passeur.

Un arc relie deux états quand une traversée mène de l'un à l'autre. Un BFS de « tous sur la rive de départ » vers « tous de l'autre côté » trouve le plus court chemin, qui compte 7 traversées.

1. Faire passer la chèvre, puis revenir seul.
2. Faire passer le loup, puis ramener la chèvre.
3. Faire passer le chou, puis revenir seul.
4. Faire passer la chèvre.

### Exemple résolu : le graphe est-il connexe ?

**Énoncé.** $V = \{A, B, C, D, E, F, G, H, I\}$ et $E = \{AB, AD, BD, BE, CF, FG, CG, GH\}$. Dessiner le graphe, donner les degrés, dire s'il est connexe, appliquer un BFS depuis A, et donner toutes les composantes connexes.

**Étape 1 : le dessiner.** Dessine chaque sommet une fois, puis chaque arête. I n'a aucune arête, mais c'est quand même un sommet.

```graph
A at 0 0
B at 1.2 0
D at 0.6 1
E at 1.8 1
C at 2.8 0
F at 4 0
G at 3.4 1
H at 4.6 1
I at 2.3 1.8
A - B
A - D
B - D
B - E
C - F
F - G
C - G
G - H
step: Le dessin : 9 sommets, 8 arêtes. I n'a aucune arête.
step: **BFS depuis A.** On prend A en premier. Ses voisins B et D sont découverts.
done A
seen B D
good A-B A-D
step: On prend **B**. E est nouveau. A et D sont déjà vus.
done B
seen E
good B-E
step: **D, puis E** : rien de nouveau. L'arête B-D reste hors de l'arbre. La file est vide.
done D E
dim B-D
step: C, F, G, H et I ne sont jamais atteints, donc le graphe **n'est pas connexe**. Ses composantes : $\{A, B, D, E\}$, $\{C, F, G, H\}$, $\{I\}$.
seen C F G H I
```
<p class="caption">Deux triangles, A-B-D et C-F-G, chacun avec un sommet pendant, plus le sommet isolé I.</p>

**Étape 2 : degrés.** A 2, B 3, D 2, E 1, C 2, F 2, G 3, H 1, I 0. Somme : $16 = 2 \times 8$, ce qui correspond aux 8 arêtes.

**Étape 3 : connexe ?** Non. Aucune arête ne relie $\{A, B, D, E\}$ à $\{C, F, G, H\}$, et I n'a aucune arête. Par exemple, il n'y a pas de chaîne de A à C.

**Étape 4 : BFS depuis A**, en prenant les voisins dans l'ordre alphabétique.

| Étape | Sommet sorti de la file | Nouveaux sommets | File après |
| --- | --- | --- | --- |
| 1 | A | B, D | B, D |
| 2 | B | E (A et D sont déjà vus) | D, E |
| 3 | D | aucun | E |
| 4 | E | aucun | vide |

Ordre de découverte : A, B, D, E. Arbre du BFS : AB, AD, BE. L'arête BD n'est pas dans l'arbre : elle relie deux sommets déjà découverts.

**Étape 5 : les autres composantes.** Recommence depuis C : ordre C, F, G, H, avec l'arbre CF, CG, GH. Puis il reste I : il forme une composante à lui seul.

**Vérifie le résultat.** Composantes $\{A, B, D, E\}$, $\{C, F, G, H\}$ et $\{I\}$ : trois morceaux qui contiennent ensemble les 9 sommets. Chaque arbre a une arête de moins que sa composante : 3, 3 et 0 arêtes.

### Erreurs fréquentes

- **Appeler chemin une chaîne.** Un chemin doit suivre les arcs dans leur sens. Une chaîne l'ignore.
- **Croire que « connexe » veut dire « fortement connexe ».** Pour un graphe orienté, fortement connexe demande aussi un retour possible en suivant les flèches.
- **Oublier que le théorème d'Euler demande un graphe connexe.** Vérifie la connexité avant de compter les sommets impairs.
- **Confondre sous-graphe induit et graphe partiel.** Induit : moins de sommets, tous leurs arcs. Partiel : tous les sommets, moins d'arcs.
- **Oublier les sommets isolés.** Un sommet sans arête reste un sommet, et c'est une composante connexe à lui seul.
- **Mettre toutes les arêtes dans l'arbre du BFS.** Seules les arêtes qui découvrent un nouveau sommet y entrent. Une composante de $k$ sommets donne $k - 1$ arêtes d'arbre.
- **Sauter l'étape clé de la preuve des degrés égaux.** Dis pourquoi les degrés 0 et $n - 1$ ne peuvent pas apparaître ensemble. Sans cela, il n'y a pas de preuve.
- **Mettre deux sommets dans une même composante fortement connexe avec un lien à sens unique.** Ils doivent s'atteindre dans les deux sens.

### En une phrase

Un graphe, ce sont des sommets et des liens : les degrés ont pour somme $2m$, un BFS trouve les composantes, et Euler demande 0 ou 2 sommets impairs.

## Learn (beginner)

### Ce que tu sauras faire

- Dessiner un graphe à partir de ses listes de sommets et d'arêtes, et donner chaque degré.
- Dire si un graphe est connexe, et lister ses composantes connexes avec un BFS.
- Trouver les composantes fortement connexes d'un graphe orienté.
- Prouver les résultats classiques sur les degrés : la somme vaut $2m$, et deux sommets ont le même degré.
- Dire si un dessin peut se tracer sans lever le crayon.

### Étape 1 : des points et des traits

Un **graphe** est un ensemble de points, appelés **sommets**, et de traits entre eux, appelés **arêtes**. Pense à des villes et aux routes entre elles. Si un trait est à sens unique, comme une rue à sens unique, c'est un **arc**, et le graphe est **orienté**.

Les sujets donnent un graphe sous forme de listes. $V = \{1, 2, 3\}$ liste les sommets. $E = \{(1,2), (2,3)\}$ liste les arêtes : un trait de 1 à 2, un trait de 2 à 3. Pour le dessiner, place chaque sommet une fois, puis chaque arête.

<details><summary>Essaie : V = {1, 2, 3, 4} et E = {(1,2), (2,3)}. Qu'a de spécial le sommet 4 ?</summary>

Aucune arête ne le touche. C'est un sommet **isolé**. Il fait quand même partie du graphe, donc tu dois le dessiner.

</details>

### Étape 2 : les degrés et leur somme

Le **degré** d'un sommet est le nombre d'arêtes qui le touchent. Avec $E = \{(1,2), (2,3)\}$ : le sommet 1 a le degré 1, le sommet 2 le degré 2, le sommet 3 le degré 1.

Additionne maintenant les degrés : $1 + 2 + 1 = 4$, soit deux fois les 2 arêtes. Cela arrive toujours. Chaque arête a deux bouts, donc elle est comptée deux fois.

La somme des degrés vaut donc $2m$, où $m$ est le nombre d'arêtes. C'est le **lemme des poignées de main** : dans une salle, les poignées de main comptées par chaque personne font deux fois le vrai nombre de poignées de main.

<details><summary>Essaie : 9 personnes peuvent-elles avoir chacune exactement 5 amis dans le groupe ?</summary>

Non. Les degrés auraient pour somme $9 \times 5 = 45$, un nombre impair. La somme doit valoir $2m$, qui est pair.

</details>

### Étape 3 : se promener dans un graphe

- Une **chaîne** est une promenade le long des arêtes, sans tenir compte des flèches.
- Un **chemin** est une promenade qui suit les flèches.
- Une chaîne qui revient à son départ est un **cycle**. Un chemin qui revient est un **circuit**.

<details><summary>Essaie : il y a un arc 1 → 2 et un arc 2 → 3. Est-ce que 3, 2, 1 est un chemin ?</summary>

Non, car il va contre les flèches. C'est une chaîne, puisqu'une chaîne ignore le sens.

</details>

### Étape 4 : d'un seul morceau ou pas ? (BFS)

Un graphe est **connexe** s'il y a une chaîne entre deux sommets quelconques. Chaque morceau séparé est une **composante connexe**.

Pour trouver les morceaux, utilise un **parcours en largeur** (BFS). Imagine une onde sur l'eau : d'abord le sommet de départ, puis ses voisins, puis leurs voisins. Une **file** garde l'ordre, comme la queue à la boulangerie : premier arrivé, premier servi.

Exemple : $V = \{1, 2, 3, 4, 5\}$, $E = \{(1,2), (2,3), (4,5)\}$. BFS depuis 1 :

| Étape | Sorti de la file | Nouveaux sommets | File après |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 2 |
| 2 | 2 | 3 | 3 |
| 3 | 3 | aucun | vide |

Ligne par ligne : 1 découvre 2. Puis 2 découvre 3 (1 est déjà vu). Puis 3 n'a pas de nouveau voisin, et la file est vide. Le BFS a atteint $\{1, 2, 3\}$, c'est donc une composante. 4 n'a jamais été atteint, donc recommence depuis 4 : tu obtiens $\{4, 5\}$. Deux composantes, donc le graphe n'est pas connexe.

<details><summary>Essaie : dans cet exemple, quelles arêtes forment l'arbre du BFS depuis 1 ?</summary>

$(1,2)$ et $(2,3)$ : chacune a découvert un nouveau sommet. La composante a 3 sommets, donc son arbre a $3 - 1 = 2$ arêtes.

</details>

### Étape 5 : avec des flèches, fortement connexe

Avec des arcs à sens unique, on demande plus : peux-tu aller de $u$ à $v$ **et** revenir, en suivant les flèches ? Si oui pour chaque paire, le graphe est **fortement connexe**. Un groupe de sommets qui s'atteignent tous mutuellement est une **composante fortement connexe**.

Pour trouver la composante d'un sommet $v$ : liste ceux que $v$ atteint (descendants), liste ceux qui atteignent $v$ (ascendants), et garde les sommets présents dans les deux listes.

<details><summary>Essaie : arcs 1 → 2, 2 → 1, 2 → 3. Quelle est la composante de 1 ?</summary>

Descendants de 1 : $\{1, 2, 3\}$. Ascendants de 1 : $\{1, 2\}$. Les deux listes ont en commun $\{1, 2\}$. Le sommet 3 est atteint mais ne peut pas revenir, donc il est seul.

</details>

### Étape 6 : deux sommets de même degré

Dans un graphe simple (sans boucles, sans arêtes doubles) à $n$ sommets, un degré ne peut valoir que $0, 1, \dots, n - 1$. Cela fait $n$ valeurs pour $n$ sommets, donc on pourrait croire que chacun a la sienne.

Mais $0$ et $n - 1$ ne peuvent pas apparaître ensemble. Un sommet de degré $n - 1$ est relié à tous les autres, donc personne n'a le degré 0. Il ne reste que $n - 1$ valeurs pour $n$ sommets. C'est le **principe des tiroirs** : 5 chaussettes dans 4 tiroirs en mettent deux dans un même tiroir. Donc deux sommets ont le même degré.

<details><summary>Essaie : pourquoi un graphe simple à 4 sommets ne peut-il pas avoir les degrés 0, 1, 2, 3 ?</summary>

Le sommet de degré 3 est relié aux 3 autres. Donc aucun d'eux n'a le degré 0, ce qui contredit le 0.

</details>

### Étape 7 : dessiner sans lever le crayon (Euler)

Chaque fois que ton crayon traverse un sommet, il utilise deux arêtes : une pour arriver, une pour repartir. Donc seuls le départ et l'arrivée peuvent avoir un degré impair. Pour un graphe **connexe** :

- 0 sommet impair : tu peux le dessiner et revenir au départ.
- 2 sommets impairs : tu peux le dessiner, d'un sommet impair à l'autre.
- Plus : impossible.

<details><summary>Essaie : un graphe connexe a les degrés 2, 3, 3, 2. Peut-on le dessiner d'un seul trait ?</summary>

Oui. Exactement 2 sommets sont impairs, donc pars d'un sommet de degré 3 et finis sur l'autre.

</details>

### Étape 8 : ranger un graphe en mémoire

- **Matrice d'adjacence** : une grille avec un 1 en ligne $i$, colonne $j$ quand il y a un arc de $i$ vers $j$.
- **Listes de successeurs** : pour chaque sommet, la liste des sommets où vont ses flèches. C'est petit et rapide, donc les programmes l'utilisent le plus.

<details><summary>Essaie : arcs 1 → 2 et 1 → 3. Quelle est la liste de successeurs de 1 ?</summary>

$\{2, 3\}$. La ligne 1 de la matrice d'adjacence serait $(0, 1, 1)$.

</details>

### Méthode pour l'examen : connexe ou pas, et les composantes

1. Dessine chaque sommet, isolés compris, puis chaque arête.
2. Lance un BFS depuis le premier sommet. Remplis un tableau : sommet sorti, nouveaux sommets, file.
3. Donne l'ordre de découverte et les arêtes de l'arbre (celles qui ont trouvé un nouveau sommet).
4. Les sommets atteints forment une composante. S'il en reste, relance un BFS depuis l'un d'eux.
5. Conclus : une composante veut dire connexe. Plus veut dire non connexe, et liste-les toutes.

### Méthode pour l'examen : questions sur les degrés

1. Une situation est-elle possible ? Additionne les degrés. Une somme impaire veut dire impossible.
2. Deux sommets de même degré ? Écris la preuve des tiroirs : valeurs de 0 à $n - 1$, mais pas 0 et $n - 1$ ensemble, donc $n - 1$ valeurs pour $n$ sommets.
3. Vérifie une liste de degrés : un degré $n - 1$ interdit un degré 0.

### Méthode pour l'examen : composantes fortement connexes

1. Dessine les arcs à partir des listes de successeurs.
2. Prends un sommet pas encore placé. Trouve ses descendants et ses ascendants.
3. Sa composante est l'intersection. Marque ces sommets comme placés.
4. Recommence jusqu'à ce que chaque sommet soit placé. Une seule composante veut dire fortement connexe.

### Exercice type examen, résolu lentement

**Exercice.** Graphe non orienté $G$ avec $V = \{1, 2, 3, 4, 5, 6, 7\}$ et $E = \{(1,2), (1,5), (2,5), (3,4), (3,6), (4,6), (6,7)\}$.

1. Dessiner $G$.
2. Donner les degrés et vérifier leur somme.
3. $G$ est-il connexe ?
4. Appliquer un BFS depuis 1 : ordre de découverte et arbre du BFS.
5. Donner toutes les composantes connexes.
6. Trouver deux sommets de même degré, et expliquer pourquoi cela arrive toujours.

**1. Dessin.**

```graph
1 at 0 0
2 at 1.4 0
5 at 0.7 1.2
3 at 2.8 0
4 at 4.2 0
6 at 3.5 1.2
7 at 4.9 1.2
1 - 2
1 - 5
2 - 5
3 - 4
3 - 6
4 - 6
6 - 7
step: Le dessin : un triangle 1-2-5, et un triangle 3-4-6 avec 7 accroché à 6.
step: **BFS depuis 1.** On prend 1 en premier. Ses voisins 2 et 5 sont découverts.
done 1
seen 2 5
good 1-2 1-5
step: **2, puis 5** : rien de nouveau. L'arête (2,5) reste hors de l'arbre.
done 2 5
dim 2-5
step: 3, 4, 6 et 7 ne sont jamais atteints : deux composantes, $\{1, 2, 5\}$ et $\{3, 4, 6, 7\}$.
seen 3 4 6 7
```
<p class="caption">Un triangle 1-2-5, et un triangle 3-4-6 avec 7 accroché à 6.</p>

**2. Degrés.** 1 : 2, 2 : 2, 5 : 2, 3 : 2, 4 : 2, 6 : 3, 7 : 1. Somme : $14 = 2 \times 7$, ce qui correspond aux 7 arêtes.

**3. Connexe ?** Non. Aucune arête ne relie $\{1, 2, 5\}$ à $\{3, 4, 6, 7\}$. Par exemple, il n'y a pas de chaîne de 1 à 3.

**4. BFS depuis 1.**

| Étape | Sorti de la file | Nouveaux sommets | File après |
| --- | --- | --- | --- |
| 1 | 1 | 2, 5 | 2, 5 |
| 2 | 2 | aucun (1 et 5 sont vus) | 5 |
| 3 | 5 | aucun | vide |

Ordre : 1, 2, 5. Arbre : $(1,2)$ et $(1,5)$. L'arête $(2,5)$ est laissée de côté : ses deux bouts étaient déjà découverts.

**5. Composantes.** La première est $\{1, 2, 5\}$. Recommence depuis 3 : 3 découvre 4 et 6, puis 6 découvre 7. Ordre 3, 4, 6, 7, arbre $(3,4)$, $(3,6)$, $(6,7)$. La seconde composante est $\{3, 4, 6, 7\}$. Tous les sommets sont placés, donc $G$ a exactement 2 composantes.

**6. Même degré.** Les sommets 1 et 2 ont tous deux le degré 2. Cela arrive toujours dans un graphe simple à $n \ge 2$ sommets : les degrés vont de 0 à $n - 1$, mais 0 et $n - 1$ ne peuvent pas apparaître ensemble. Donc $n$ sommets se partagent au plus $n - 1$ valeurs, et deux d'entre elles sont égales.

### À retenir

- Somme des degrés $= 2m$, donc elle est toujours paire.
- BFS : une file, les voisins d'abord. Les sommets atteints forment une composante.
- L'arbre d'une composante de $k$ sommets a $k - 1$ arêtes.
- Composante fortement connexe : descendants $\cap$ ascendants.
- Même degré : 0 et $n - 1$ ne vont pas ensemble, puis principe des tiroirs.
- Euler (graphe connexe) : 0 ou 2 sommets impairs.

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

Q: Comment un BFS montre-t-il qu'un graphe n'est pas connexe ?
A: Un sommet n'est jamais atteint depuis le départ, donc les sommets atteints ne forment qu'une composante parmi plusieurs.

Q: Combien d'arêtes a l'arbre du BFS d'une composante de $k$ sommets ?
A: $k - 1$.

Q: Comment trouver à la main la composante fortement connexe d'un sommet $v$ ?
A: Prends les sommets que $v$ atteint et ceux qui atteignent $v$. Leur intersection est la composante.

Q: Pourquoi un graphe simple à $n \ge 2$ sommets a-t-il toujours deux sommets de même degré ?
A: Les degrés vont de 0 à $n - 1$, mais 0 et $n - 1$ ne peuvent pas apparaître ensemble, donc $n$ sommets se partagent au plus $n - 1$ valeurs.

Q: Combien y a-t-il de graphes simples non orientés sur $n$ sommets numérotés ?
A: $2^{n(n-1)/2}$ : chacune des $n(n-1)/2$ paires a une arête ou non.

Q: Passeur, loup, chèvre et chou : qu'est-ce qu'un état, et combien de traversées faut-il au minimum ?
A: Un état est l'ensemble de ceux qui sont sur la rive de départ. Un BFS sur le graphe des états permis donne 7 traversées.

Q: Récipients de 5 L et de 3 L : combien d'opérations, au minimum, pour obtenir 4 litres ?
A: 6, trouvées par un BFS depuis $(0, 0)$ : remplir le 5 L, verser dans le 3 L, vider le 3 L, verser encore, remplir le 5 L, compléter le 3 L. Le 5 L contient alors 4 litres.

Q: Combien y a-t-il de graphes sur $n$ sommets numérotés quand les boucles sont permises ?
A: $2^{n^2}$ graphes orientés et $2^{n(n+1)/2}$ graphes non orientés.

Q: Dans un groupe de 20 enfants, 7 peuvent-ils avoir exactement 3 amis, 9 exactement 4 et 4 exactement 5 ?
A: Non. Les degrés auraient pour somme $21 + 36 + 20 = 77$, un nombre impair, alors que la somme doit valoir $2m$.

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

### $V = \{A, B, C, D, E, F\}$ et $E = \{AB, AC, BC, CD, EF\}$. Combien de composantes connexes ?
- [ ] 1
- [x] 2
- [ ] 3
> Un BFS depuis A atteint A, B, C, D. Un nouveau BFS depuis E atteint E, F. Chaque sommet est placé.

### Arcs $1 \to 2$, $2 \to 1$, $2 \to 3$. Quelles sont les composantes fortement connexes ?
- [ ] $\{1, 2, 3\}$
- [x] $\{1, 2\}$ et $\{3\}$
- [ ] $\{1\}$, $\{2\}$ et $\{3\}$
> 1 et 2 s'atteignent mutuellement. 3 n'a pas de successeur, donc il ne peut pas revenir.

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

4. $V = \{P, Q, R, S, T, U\}$ et $E = \{PQ, QR, PR, ST\}$. Applique un BFS depuis P (ordre alphabétique), puis donne toutes les composantes connexes.
   <details><summary>Solution</summary>

   P découvre Q et R. Q et R ne trouvent rien de nouveau. Ordre P, Q, R, arbre PQ et PR. Un nouveau BFS depuis S donne S, T avec l'arbre ST. U n'a aucune arête, donc il est seul.

   Composantes : $\{P, Q, R\}$, $\{S, T\}$ et $\{U\}$. Le graphe n'est pas connexe. Vérification : les degrés 2, 2, 2, 1, 1, 0 ont pour somme $8 = 2 \times 4$.

   </details>

5. Graphe orienté avec les listes de successeurs $a : b$ ; $b : c$ ; $c : a, d$ ; $d : e$ ; $e : d$ ; $f : e$. Est-il fortement connexe ? Donne ses composantes fortement connexes.
   <details><summary>Solution</summary>

   Il n'est pas fortement connexe : depuis d on n'atteint que e, donc d ne peut pas atteindre a.

   - a : descendants $\{a, b, c, d, e\}$, ascendants $\{a, b, c\}$, donc $\{a, b, c\}$.
   - d : descendants $\{d, e\}$, ascendants $\{a, b, c, d, e, f\}$, donc $\{d, e\}$.
   - f : personne n'atteint f, donc $\{f\}$.

   Trois composantes : $\{a, b, c\}$, $\{d, e\}$ et $\{f\}$.

   </details>

6. Combien existe-t-il de graphes simples non orientés et orientés sur 4 sommets numérotés ? 11 personnes peuvent-elles avoir chacune exactement 3 amis dans le groupe ?
   <details><summary>Solution</summary>

   4 sommets donnent $4 \times 3 / 2 = 6$ paires, donc $2^6 = 64$ graphes non orientés. Ils donnent $4 \times 3 = 12$ couples ordonnés, donc $2^{12} = 4096$ graphes orientés.

   Les 11 personnes, c'est impossible : les degrés auraient pour somme $11 \times 3 = 33$, un nombre impair, alors que la somme doit valoir $2m$.

   </details>

7. TD 4, exercice 3. On veut prélever 4 litres dans un tonneau avec deux récipients non gradués de 5 L et de 3 L. Modélise par un graphe et trouve la méthode la plus courte.
   <details><summary>Solution</summary>

   Un état $(a, b)$ donne les litres dans le récipient de 5 L et dans celui de 3 L. Un arc est une opération : remplir un récipient au tonneau, le vider dans le tonneau, ou transvaser l'un dans l'autre jusqu'à ce que le premier soit vide ou le second plein.

   Fais un BFS depuis $(0, 0)$ et note chaque état à sa distance :

   | Distance | Nouveaux états |
   | --- | --- |
   | 0 | $(0, 0)$ |
   | 1 | $(5, 0)$, $(0, 3)$ |
   | 2 | $(2, 3)$, $(5, 3)$, $(3, 0)$ |
   | 3 | $(2, 0)$, $(3, 3)$ |
   | 4 | $(0, 2)$, $(5, 1)$ |
   | 5 | $(5, 2)$, $(0, 1)$ |
   | 6 | $(4, 3)$, $(1, 0)$ |

   Le premier état avec $a = 4$ est $(4, 3)$, à distance 6. Remonte jusqu'au départ :

   - Remplir le 5 L : $(5, 0)$.
   - Verser le 5 L dans le 3 L : $(2, 3)$.
   - Vider le 3 L : $(2, 0)$.
   - Verser le 5 L dans le 3 L : $(0, 2)$.
   - Remplir le 5 L : $(5, 2)$.
   - Compléter le 3 L avec le 5 L, donc 1 litre passe : $(4, 3)$.

   Six opérations, c'est le minimum, car un BFS donne les distances. Vider le 3 L à la fin en fait 7. Commencer par remplir le 3 L demande 8 opérations pour arriver à $(4, 0)$.

   </details>

8. TD 4, exercice 4. Dans un graphe non orienté $G = (X, U)$ avec $m = |U|$, montre que $\sum_{x \in X} d(x) = 2m$. Ensuite, dans un groupe de 20 enfants, 7 peuvent-ils avoir exactement 3 amis, 9 exactement 4 et 4 exactement 5 ?
   <details><summary>Solution</summary>

   Compte de deux façons les couples (sommet $x$, arête $u$) où $x$ est une extrémité de $u$. Par sommet, $x$ est dans $d(x)$ couples, donc le total vaut $\sum d(x)$. Par arête, chaque arête a deux extrémités, donc le total vaut $2m$.

   Pour les enfants, prends un sommet par enfant et une arête par amitié, car une amitié marche dans les deux sens. Les degrés auraient pour somme $7 \times 3 + 9 \times 4 + 4 \times 5 = 21 + 36 + 20 = 77$.

   77 est impair, alors que la somme doit valoir $2m$, donc la situation est impossible. Autre façon de le voir : $7 + 4 = 11$ enfants auraient un degré impair, et le nombre de sommets impairs doit être pair.

   </details>

9. TD 4, exercice 5. Des ponts relient les îles d'un archipel, de sorte qu'on peut aller de toute île à toute autre. De chaque île part un nombre pair de ponts. Traduis le problème en graphes, puis montre que si un pont est fermé pour travaux, on peut encore aller de toute île à toute autre.
   <details><summary>Solution</summary>

   Les îles sont les sommets et les ponts sont les arêtes. Deux îles peuvent avoir plusieurs ponts entre elles, c'est donc un **multigraphe**. Les hypothèses disent que $G$ est connexe et que tous ses degrés sont pairs. Il faut montrer que $G - e$ reste connexe pour toute arête $e$.

   Prends une arête $e = \{A, B\}$ et suppose $G - e$ non connexe. Comme $G$ était connexe, $G - e$ a exactement deux morceaux, l'un avec $A$ et l'autre avec $B$. Appelle $G_1$ le morceau qui contient $A$.

   Enlever $e$ ne baisse que les degrés de $A$ et de $B$, de 1 chacun. Dans $G_1$, tous les degrés restent pairs sauf celui de $A$, devenu impair. Donc $G_1$ a exactement un sommet impair, alors que le lemme des poignées de main dit que ce nombre est pair. Cette contradiction montre que $G - e$ est connexe.

   Deuxième preuve, avec Euler : connexe avec tous les degrés pairs, le graphe a un cycle eulérien. Écris-le pour qu'il finisse par $e$ : $A, S_1, \dots, S_k, B, A$. Enlève cette dernière arête, et la chaîne $A, S_1, \dots, S_k, B$ passe encore par toutes les îles.

   </details>

10. TD 4, exercice 6. Un graphe orienté a 8 sommets, avec les listes de successeurs A : F ; B : A, C, E, F, G ; C : E ; D : H ; E : A, B, F, H ; F : H ; G : C, D, E ; H : D. Est-il fortement connexe ? Sinon, donne ses composantes fortement connexes et son graphe réduit.
    <details><summary>Solution</summary>

    Le graphe a $1 + 5 + 1 + 1 + 4 + 1 + 3 + 1 = 17$ arcs. Prédécesseurs, pour les ascendants : A : B, E ; B : E ; C : B, G ; D : G, H ; E : B, C, G ; F : A, B, E ; G : B ; H : D, E, F.

    | Sommet | Descendants | Ascendants | Composante |
    | --- | --- | --- | --- |
    | B | les 8 sommets | $\{B, C, E, G\}$ | $\{B, C, E, G\}$ |
    | A | $\{A, D, F, H\}$ | $\{A, B, C, E, G\}$ | $\{A\}$ |
    | F | $\{D, F, H\}$ | $\{A, B, C, E, F, G\}$ | $\{F\}$ |
    | D | $\{D, H\}$ | les 8 sommets | $\{D, H\}$ |

    Pour B : B va vers A, C, E, F, G, puis F vers H et H vers D, donc il atteint tout le monde. En remontant, seul E mène à B, puis C et G mènent à E, et B mène à G.

    Il n'est pas fortement connexe : depuis A, on n'atteint que F, H et D, jamais B. Il y a 4 composantes, et $4 + 1 + 1 + 2 = 8$ sommets, donc chaque sommet est placé.

    Graphe réduit : BCEG $\to$ A, BCEG $\to$ F, BCEG $\to$ DH, A $\to$ F et F $\to$ DH. Il n'a pas de circuit, comme tout graphe réduit.

    </details>
