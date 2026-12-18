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

The full tables, one per iteration. Use Next to go from one to the next. The pivot and the entering $C_i - Z_i$ are highlighted.

```steps
step: **Table 0.** $3M$ is the largest $M$ part, so $x_1$ enters with $6 + 3M$. Ratios: $5000/4 = 1250$, $7300/5 = 1460$, $2690/3 \approx 896.7$. The smallest is $2690/3$, so $a_3$ leaves. Pivot 3.

| $C_B$ | B | b | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $e_3$ | $a_3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $s_1$ | 5000 | 4 | 5 | 1 | 0 | 0 | 0 |
| 0 | $s_2$ | 7300 | 5 | 8 | 0 | 1 | 0 | 0 |
| $-M$ | $a_3$ | 2690 | <mark>3</mark> | 2 | 0 | 0 | -1 | 1 |
|  | $Z_i$ | $-2690M$ | $-3M$ | $-2M$ | 0 | 0 | $M$ | $-M$ |
|  | $C_i - Z_i$ |  | <mark>$6 + 3M$</mark> | $8 + 2M$ | 0 | 0 | $-M$ | 0 |

step: **Table 1.** Point $(2690/3, 0)$, $Z = 5380$. $x_2$ enters with 4. Ratios: $(4240/3)/(7/3) = 4240/7 \approx 605.7$, $(8450/3)/(14/3) = 4225/7 \approx 603.6$, $(2690/3)/(2/3) = 1345$. So $s_2$ leaves. Pivot $14/3$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $e_3$ | $a_3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $s_1$ | 4240/3 | 0 | 7/3 | 1 | 0 | 4/3 | -4/3 |
| 0 | $s_2$ | 8450/3 | 0 | <mark>14/3</mark> | 0 | 1 | 5/3 | -5/3 |
| 6 | $x_1$ | 2690/3 | 1 | 2/3 | 0 | 0 | -1/3 | 1/3 |
|  | $Z_i$ | 5380 | 6 | 4 | 0 | 0 | -2 | 2 |
|  | $C_i - Z_i$ |  | 0 | <mark>4</mark> | 0 | 0 | 2 | $-2 - M$ |

step: **Table 2.** Point $(3460/7, 4225/7) \approx (494.29, 603.57)$, $Z = 54560/7 \approx 7794.29$. $e_3$ enters with $4/7$. Ratios: $5/(1/2) = 10$ and $(4225/7)/(5/14) = 1690$. So $s_1$ leaves. Pivot $1/2$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $e_3$ | $a_3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $s_1$ | 5 | 0 | 0 | 1 | -1/2 | <mark>1/2</mark> | -1/2 |
| 8 | $x_2$ | 4225/7 | 0 | 1 | 0 | 3/14 | 5/14 | -5/14 |
| 6 | $x_1$ | 3460/7 | 1 | 0 | 0 | -1/7 | -4/7 | 4/7 |
|  | $Z_i$ | 54560/7 | 6 | 8 | 0 | 6/7 | -4/7 | 4/7 |
|  | $C_i - Z_i$ |  | 0 | 0 | 0 | -6/7 | <mark>4/7</mark> | $-4/7 - M$ |

step: **Table 3.** No $C_i - Z_i$ is positive: optimal. $x_1 = 500$, $x_2 = 600$, $e_3 = 10$, $Z = 7800$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $e_3$ | $a_3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $e_3$ | 10 | 0 | 0 | 2 | -1 | 1 | -1 |
| 8 | $x_2$ | 600 | 0 | 1 | -5/7 | 4/7 | 0 | 0 |
| 6 | $x_1$ | 500 | 1 | 0 | 8/7 | -5/7 | 0 | 0 |
|  | $Z_i$ | <mark>7800</mark> | 6 | 8 | 8/7 | 2/7 | 0 | 0 |
|  | $C_i - Z_i$ |  | 0 | 0 | -8/7 | -2/7 | 0 | $-M$ |
```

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

Soit le graphe non orienté $G = (V, E)$ avec $V = \{A, B, C, D, E, F, G, H\}$ et les arêtes $E = \{(A,B), (A,C), (B,C), (C,D),$ $(E,F), (F,G), (G,E), (G,H)\}$.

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

```graph
A at 0 0
B at 1.4 0
C at 0.7 1.2
D at 0.7 2.4
E at 2.8 0
F at 4.2 0
G at 3.5 1.2
H at 3.5 2.4
A - B
A - C
B - C
C - D
E - F
F - G
G - E
G - H
step: The drawing: 8 vertices, 8 edges, in two separate groups.
step: **BFS from A.** A is taken first. Its neighbours B and C are discovered.
done A
seen B C
good A-B A-C
step: **B** is taken: A and C are already seen, nothing new. **C** is taken: D is new.
done B C
seen D
good C-D
dim B-C
step: **D** is taken: nothing new, and the queue is empty. The tree is AB, AC, CD. E, F, G and H were never reached.
done D
step: **BFS from E** gives the second component: E discovers F and G, then G discovers H.
done E F G H
good E-F G-E G-H
dim F-G
```
<p class="caption">Two triangles with a hanging vertex each. The green edges are the two BFS trees.</p>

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

This is a pigeonhole argument. Take a graph with $n \ge 2$ vertices. Without loops and without multiple edges (a **simple** graph), the degree of a vertex is between $0$ and $n - 1$. That gives $n$ possible values for $n$ vertices.

But the values $0$ and $n - 1$ cannot both appear:

- A vertex of degree $n - 1$ is joined to **all** the others.
- Then no vertex can have degree $0$, since every vertex is joined to at least that one.

So the degrees use at most $n - 1$ different values, for $n$ vertices. By the pigeonhole principle, two vertices have the same degree. $\square$

Example: a path A-B-C has degrees 1, 2, 1. A and C share the degree 1.

Why "simple" matters: the paper only says "without loops", but the proof also needs no multiple edges. With a double edge A-B and one edge B-C, the degrees are 2, 3, 1, all different. Say in your answer that you take the graph simple.

</details>
