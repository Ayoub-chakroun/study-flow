---
id: go-2026-principale
subject: graph-optimization
type: past-exam
kind: exam
year: 2026
session: principale (January)
duration_min: 90
lang: fr
source: ISIMM L2 Info, Graphes et optimisation exam (read from a scan; the cover page has no date, so the session is inferred; solutions written for this app)
---

## Terms

Maximiser :: maximise
Sous contraintes :: subject to
Résoudre le problème Primal :: solve the primal problem
quantités optimales à produire :: optimal quantities to produce
Déterminer le dual :: find the dual
En déduire la solution duale :: deduce the dual solution
graphe non orienté :: undirected graph
arêtes :: edges
sommets :: vertices
Représenter graphiquement :: draw
connexe :: connected
parcours en largeur (BFS) :: breadth-first search
ordre de découverte :: order of discovery
arbre couvrant :: spanning tree
composante connexe :: connected component
sans boucles :: without loops
degré :: degree
Montrer que :: show that

### Exercice 1 : Simplexe, dual
topics: [simplex, duality, lp-modelling]

Maximiser $Z = 6x_1 + 8x_2$ sous les contraintes :

- $4x_1 + 5x_2 \le 5000$ (1)
- $5x_1 + 8x_2 \le 7300$ (2)
- $3x_1 + 2x_2 \ge 2690$ (3)
- $x_1, x_2 \ge 0$

1. Résoudre le problème primal en utilisant la méthode du simplexe et déterminer les quantités optimales $x_1$ et $x_2$ à produire.
2. Déterminer le dual du programme linéaire.
3. En déduire la solution duale associée à ce problème.

<details><summary>Solution</summary>

**1. Simplex with the big M method.** Constraint (3) is a $\ge$ constraint, so it needs a surplus variable $e_3$ and an artificial variable $a_3$ (cost $-M$ in a maximisation).

- (1): $4x_1 + 5x_2 + s_1 = 5000$
- (2): $5x_1 + 8x_2 + s_2 = 7300$
- (3): $3x_1 + 2x_2 - e_3 + a_3 = 2690$
- $\max Z = 6x_1 + 8x_2 - Ma_3$

Start basis: $s_1 = 5000$, $s_2 = 7300$, $a_3 = 2690$. In a maximisation we enter the variable with the most **positive** $C_i - Z_i$.

| Iteration | Entering / leaving | Basis | Point | $Z$ |
| --- | --- | --- | --- | --- |
| 0 | start | $s_1, s_2, a_3$ | $(0, 0)$, not real yet | $-2690M$ |
| 1 | $x_1$ enters ($6 + 3M$), $a_3$ leaves (ratio $2690/3$ is the smallest) | $s_1, s_2, x_1$ | $(896.67,\ 0)$ | 5380 |
| 2 | $x_2$ enters ($C_i - Z_i = 4$), $s_2$ leaves | $s_1, x_2, x_1$ | $(494.29,\ 603.57)$ | 7794.29 |
| 3 | $e_3$ enters ($C_i - Z_i = 4/7$), $s_1$ leaves | $e_3, x_2, x_1$ | $(500,\ 600)$ | **7800** |

At iteration 3, all $C_i - Z_i \le 0$, so the solution is optimal. The artificial variable has left the basis for good.

**Optimal plan: $x_1 = 500$ and $x_2 = 600$, with $Z = 7800$.** Check: (1) $2000 + 3000 = 5000$ is tight. (2) $2500 + 4800 = 7300$ is tight. (3) $1500 + 1200 = 2700 \ge 2690$, with surplus $e_3 = 10$.

**2. Dual.** First write every constraint as $\le$. Constraint (3) becomes $-3x_1 - 2x_2 \le -2690$. With dual variables $y_1, y_2, y_3 \ge 0$:

$$
\min W = 5000y_1 + 7300y_2 - 2690y_3
$$

- $4y_1 + 5y_2 - 3y_3 \ge 6$
- $5y_1 + 8y_2 - 2y_3 \ge 8$
- $y_1, y_2, y_3 \ge 0$

**3. Dual solution by complementary slackness.** Constraint (3) is not tight (surplus 10), so $y_3 = 0$. Both $x_1$ and $x_2$ are positive, so both dual constraints are tight:

- $4y_1 + 5y_2 = 6$
- $5y_1 + 8y_2 = 8$

Solving gives $y_1 = 8/7 \approx 1.143$ and $y_2 = 2/7 \approx 0.286$. Check: $W = 5000 \cdot 8/7 + 7300 \cdot 2/7 = 54600/7 = 7800 = Z$. These two numbers also appear (with a minus sign) in the last $C_i - Z_i$ row, under $s_1$ and $s_2$.

Meaning: one more unit of resource (1) is worth about 1.14, and one more unit of resource (2) about 0.29. Resource (3) is a requirement already satisfied, so its price is 0.

</details>

### Exercice 2 : Graphe non orienté, parcours en largeur
topics: [graph-basics]

Soit le graphe non orienté $G = (V, E)$ avec $V = \{A, B, C, D, E, F, G, H\}$ et les arêtes $E = \{(A,B), (A,C), (B,C), (C,D), (E,F), (F,G), (G,E), (G,H)\}$.

1. Représenter graphiquement le graphe $G$ en respectant les relations entre les sommets.
2. Vérifier si le graphe $G$ est connexe. Expliquer en analysant les sommets et les arêtes.
3. Appliquer le parcours en largeur (BFS) en partant du sommet A. Donner l'ordre de découverte des sommets et l'arbre couvrant de BFS.
4. Déduire une première composante connexe à partir de ce parcours.
5. Déterminer toutes les autres composantes connexes de $G$.

<details><summary>Solution</summary>

**1. Drawing.** There are two separate groups of vertices.

- Left group: a triangle A, B, C (edges AB, AC, BC), with D hanging from C (edge CD).
- Right group: a triangle E, F, G (edges EF, FG, GE), with H hanging from G (edge GH).

No edge joins the two groups.

**2. Connected?** **No.** There are 8 vertices and 8 edges, but no edge links $\{A,B,C,D\}$ to $\{E,F,G,H\}$. For example, there is no chain from A to E. A graph is connected only if there is a chain between every two vertices.

**3. BFS from A.** BFS uses a queue. It visits the neighbours of a vertex before going deeper.

| Step | Vertex taken from the queue | New vertices discovered | Queue after |
| --- | --- | --- | --- |
| 1 | A | B, C | B, C |
| 2 | B | none (A and C are already seen) | C |
| 3 | C | D | D |
| 4 | D | none | empty |

**Order of discovery:** A, B, C, D.

**BFS spanning tree:** edges AB, AC and CD. The edge BC is not in the tree, because it joins two vertices that were already discovered.

**4. First connected component.** The vertices reached by BFS from A form a component: $\{A, B, C, D\}$.

**5. Other components.** Start BFS again from a vertex that was not reached, for example E. Order: E, F, G, H (E discovers F and G, then G discovers H). The second component is $\{E, F, G, H\}$. All vertices are now covered, so $G$ has **exactly 2 connected components**.

</details>

### Exercice 3 : Degrés
topics: [graph-basics]

Montrer que dans un graphe non orienté (sans boucles), il y a toujours deux sommets de même degré.

<details><summary>Solution</summary>

This is a pigeonhole argument. Take a graph with $n \ge 2$ vertices. Without loops (and without multiple edges), the degree of a vertex is between $0$ and $n - 1$. That gives $n$ possible values for $n$ vertices.

But the values $0$ and $n - 1$ cannot both appear:

- A vertex of degree $n - 1$ is joined to **all** the others.
- Then no vertex can have degree $0$, since every vertex is joined to at least that one.

So the degrees use at most $n - 1$ different values, for $n$ vertices. By the pigeonhole principle, two vertices have the same degree. $\square$

Example: a path A-B-C has degrees 1, 2, 1. A and C share the degree 1.

</details>
