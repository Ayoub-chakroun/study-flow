---
id: go-td4
subject: graph-optimization
type: past-exam
kind: td
year: 2026
session: TD 4
duration_min: 90
lang: fr
source: ISIMM L2 Info, TD 4 "Théorie des graphes" 2025/2026 (questions from the printed sheet, solutions written for this app)
---

## Terms

graphe orienté / non orienté :: directed / undirected graph
sommet :: vertex
arête / arc :: edge / arc
degré :: degree
fortement connexe :: strongly connected
composante fortement connexe :: strongly connected component
liste de successeurs :: successor list
pont :: bridge (an edge whose removal disconnects the graph)
archipel :: archipelago
tonneau :: barrel
récipient :: container

### Exercice 1 : Combien de graphes ?
topics: [graph-basics]

Combien existe-t-il de graphes orientés (resp. non orientés) à n sommets ?

<details><summary>Solution</summary>

We count graphs on n **labelled** vertices, without loops and without multiple edges (the usual convention).

- **Directed:** each ordered pair (x, y) with x different from y can carry an arc or not. There are n(n-1) ordered pairs, so **2^(n(n-1))** graphs.
- **Undirected:** each unordered pair {x, y} can carry an edge or not. There are n(n-1)/2 pairs, so **2^(n(n-1)/2)** graphs.

If loops are allowed, a directed graph has n^2 possible arcs and gives 2^(n^2) graphs. For example for n = 3 there are 2^3 = 8 undirected graphs and 2^6 = 64 directed ones.

</details>

### Exercice 2 : Deux sommets de même degré
topics: [graph-basics]

Montrer que dans un graphe non orienté, il y a toujours deux sommets de même degré.

<details><summary>Solution</summary>

We assume the graph is simple (no loops, no multiple edges) with n >= 2 vertices. A degree is an integer between 0 and n-1, so there are n possible values for n vertices.

But the values 0 and n-1 cannot both appear. A vertex of degree n-1 is linked to all the others, so no vertex has degree 0. So at most n-1 different values are really possible for n vertices. By the **pigeonhole principle**, two vertices share the same degree.

</details>

### Exercice 3 : Prélever 4 litres
topics: [graph-basics]

On souhaite prélever 4 litres de liquide dans un tonneau, avec deux récipients non gradués, l'un de 5 litres, l'autre de 3 litres. Comment faire ?

<details><summary>Solution</summary>

Let the state be (liters in the 5-L container, liters in the 3-L container). Each pour is a move from one state to another, so this is a path search in a graph of states.

```mermaid
graph LR
  A["(0,0)"] --> B["(5,0)"]
  B --> C["(2,3)"]
  C --> D["(2,0)"]
  D --> E["(0,2)"]
  E --> F["(5,2)"]
  F --> G["(4,3)"]
```

1. Fill the 5-L container from the barrel: (5, 0).
2. Pour it into the 3-L container until full: (2, 3).
3. Empty the 3-L container into the barrel: (2, 0).
4. Pour the 2 liters into the 3-L container: (0, 2).
5. Fill the 5-L container again: (5, 2).
6. Pour into the 3-L container until it is full (it needs 1 more liter): **(4, 3)**. The 5-L container now holds exactly 4 liters.

</details>

### Exercice 4 : Lemme des poignées de main
topics: [graph-basics]

Soit G = (X, U) un graphe, m = |U|. (1) Montrer que la somme des degrés d(x) pour x dans X vaut 2m. (2) Dans un groupe de vingt enfants, est-il possible que sept aient exactement trois amis, neuf exactement quatre, et quatre exactement cinq ?

<details><summary>Solution</summary>

**1.** Each edge has two endpoints, so it adds 1 to the degree of each endpoint, that is 2 in total to the sum of the degrees. Summing over the m edges gives **sum of d(x) = 2m**. In particular the sum of degrees is always even, so the number of vertices with odd degree is even.

**2.** The children are the vertices and friendship is an edge. The sum of degrees would be 7 * 3 + 9 * 4 + 4 * 5 = 21 + 36 + 20 = **77**, which is odd. By part 1 the sum must be even (it equals 2m), so this is **impossible**.

</details>

### Exercice 5 : Les ponts de l'archipel
topics: [graph-basics]

On a construit des ponts entre les îles d'un archipel de sorte qu'on puisse aller de toute île à une autre. De plus, de chaque île part un nombre pair de ponts. Lorsqu'un pont est inaccessible pour cause de travaux, on peut encore aller de toute île à une autre. (1) Traduire en théorie des graphes. (2) Prouver le résultat.

<details><summary>Solution</summary>

**1.** Islands are vertices and bridges are edges. The graph is **connected** and **every vertex has even degree**. The claim is that removing any edge leaves the graph connected, in other words **there is no bridge** (no edge whose removal disconnects the graph).

**2. Proof by contradiction.** Suppose an edge e = {u, v} is a bridge. Removing it splits the graph into two components, and let C be the one that contains u. In C:

- the vertex u lost one edge, so its degree in C is odd (even minus 1);
- every other vertex of C keeps its degree, which is even.

So C has exactly **one vertex of odd degree**, and the sum of the degrees in C is odd. But the sum of degrees in any graph equals twice its number of edges (exercise 4), so it must be even. This is a contradiction, so no bridge exists.

(Another way: a connected graph with all degrees even has an Eulerian cycle, so every edge lies on a cycle and can be avoided.)

</details>

### Exercice 6 : Composantes fortement connexes
topics: [graph-basics]

Soit G le graphe à 8 sommets donné par ses listes de successeurs : A : F ; B : A, C, E, F, G ; C : E ; D : H ; E : A, B, F, H ; F : H ; G : C, D, E ; H : D. (1) Tracer le graphe G. (2) G est-il fortement connexe ? Sinon, déterminer ses composantes fortement connexes.

<details><summary>Solution</summary>

**1. Drawing.**

```mermaid
graph LR
  A --> F
  B --> A
  B --> C
  B --> E
  B --> F
  B --> G
  C --> E
  D --> H
  E --> A
  E --> B
  E --> F
  E --> H
  F --> H
  G --> C
  G --> D
  G --> E
  H --> D
```

**2.** A graph is strongly connected if there is a path from every vertex to every other one. Here it is **not**: from D we only reach H (D to H to D), so D cannot reach A for example.

To find the components we compute which vertices each vertex reaches:

- B reaches everything: A, C, E, F, G, D, H. And C, E and G also reach B (C to E to B, G to E to B). So **{B, C, E, G}** is strongly connected.
- D and H reach only each other: **{D, H}**.
- A reaches F, H, D but nothing comes back from them to A: **{A}** alone.
- F reaches H and D only: **{F}** alone.

So the strongly connected components are **{A}, {F}, {D, H} and {B, C, E, G}**. In the condensed graph, {B, C, E, G} points to A, F and {D, H}, and A points to F, which points to {D, H}.

</details>
