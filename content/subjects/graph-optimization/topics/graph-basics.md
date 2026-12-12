---
id: graph-basics
title: Graphs - vocabulary, degrees and representations
lang: en
minutes: 35
tags: [graphs, vocabulary, connectivity, euler]
sources:
  - title: Graphes et optimisation, Partie II chapitre 1 (vocabulaire et notions de base)
    url: https://drive.google.com/file/d/1dEAR9ZM6ZeJwDL1sR_yvuNuT1CirhOeT/view
---

## Learn

A **graph** keeps only the structure of a problem: who is linked to whom, maybe with a cost. Cities and roads, people and friendships, tasks and "must come before" links all become graphs. One algorithm then solves problems from very different fields.

### Directed and undirected graphs

- A **directed graph** is $G = (S, A)$: $S$ is a finite set of **vertices** (sommets), $n = |S|$ is the **order**, and $A \subseteq S \times S$ is the set of **arcs**, $m = |A|$.
- In the arc $(i, j)$, $i$ is the **origin** and $j$ the **destination**.
- An **undirected graph** has **edges** (arêtes) $\{i, j\}$, with no direction.
- A **loop** is an arc $(i, i)$. A **simple graph** has no loops and no multiple arcs. Otherwise it is a **multigraph**.
- A **weighted graph** $G = (S, A, c)$ gives each arc a cost $c_{ij}$.

### Successors, predecessors, degrees

- Successors: $\Gamma^+(i) = \{ j \mid (i, j) \in A \}$. Predecessors: $\Gamma^-(i) = \{ j \mid (j, i) \in A \}$.
- Out-degree $d^+(i) = |\Gamma^+(i)|$, in-degree $d^-(i) = |\Gamma^-(i)|$, degree $d(i) = d^+(i) + d^-(i)$.
- A vertex with $d^- = 0$ is a **source**. In an undirected graph, $d(i)$ is the number of edges at $i$.

**Handshake lemma.** In a directed graph, $\sum d^+(i) = \sum d^-(i) = m$. In an undirected graph, $\sum d(i) = 2m$, because each edge is counted at both ends.

So the number of vertices with an **odd** degree is always **even**.

<details><summary>Check yourself: can 7 people each shake hands with exactly 3 others?</summary>

No. The degrees would add up to $7 \times 3 = 21$, which is odd. But $\sum d(i) = 2m$ is always even.

</details>

### Special graphs

| Graph | Definition |
| --- | --- |
| Complete $K_n$ | Every pair of vertices is linked: $m = n(n-1)/2$ |
| Bipartite $K_{p,q}$ | $S = X \cup Y$, edges only between $X$ and $Y$ |
| Cycle $C_n$ | 2-regular: every degree is 2 |
| Tree | Connected and without a cycle |
| Symmetric (directed) | $(i, j) \in A \Rightarrow (j, i) \in A$ |
| Complete (directed) | Any two vertices are linked in at least one direction |

### Subgraph, partial graph

- **Induced subgraph** by $S' \subseteq S$: keep the vertices $S'$ and **all** the arcs between them.
- **Partial graph**: keep **all** vertices and only part $A' \subseteq A$ of the arcs.
- **Clique**: a complete subgraph. **Stable**: vertices that are pairwise not adjacent.

### Chains, paths, cycles, circuits

| | Direction ignored | Direction followed |
| --- | --- | --- |
| Open | **Chain** (chaîne) | **Path** (chemin) |
| Closed | **Cycle** | **Circuit** |

- **Length**: the number of arcs. In a weighted graph, the **cost** is the sum of the $c_{ij}$.
- **Elementary**: all vertices distinct. **Simple**: all arcs distinct.
- A cycle is a **simple** chain that closes. Going 1–2–1 on the same edge is not a cycle.
- **Distance** $\text{dist}(x, y)$: length of the shortest chain, $+\infty$ if none. **Eccentricity** $e(x) = \max_y \text{dist}(x, y)$. **Diameter** $= \max_x e(x)$.

### Euler's theorem

Let $G$ be undirected and **connected**.

- $G$ has an **Eulerian cycle** (every edge once, back to the start) $\iff$ every degree is even.
- $G$ has an **Eulerian chain** $\iff$ it has **0 or 2** odd vertices. The two odd vertices are the ends.

Königsberg has four land zones with degrees 3, 5, 3, 3: four odd vertices, so the walk is impossible. The "house" drawing has degrees 2, 3, 3, 4, 4: two odd vertices, so you can draw it without lifting the pen, starting at a degree-3 vertex.

### Connectivity

- **Connected**: a chain between every two vertices. A directed graph is connected if its undirected version is.
- **Connected component**: a maximal set of vertices linked by chains. The components form a **partition** of $S$.
- **Strongly connected** (directed): a **path** from $i$ to $j$ **and** from $j$ to $i$, for every pair.
- **Strongly connected component** (CFC): a maximal set of mutually reachable vertices.
- Strongly connected $\Rightarrow$ connected, not the other way round. The **reduced graph** (one vertex per CFC) never has a circuit.

### Storing a graph in memory

| | Adjacency matrix | Incidence matrix | Successor lists |
| --- | --- | --- | --- |
| Definition | $m_{ij} = 1$ if $(i,j) \in A$ | $b_{ik} = +1$ origin, $-1$ destination | Array of $n$ lists $\Gamma^+(i)$ |
| Memory | $\Theta(n^2)$ | $\Theta(nm)$ | $\Theta(n + m)$ |
| Is $(i,j)$ an arc? | $O(1)$ | $O(m)$ | $O(d^+(i))$ |
| Visit the whole graph | $O(n^2)$ | $O(nm)$ | $O(n + m)$ |

- In the adjacency matrix, row $i$ adds up to $d^+(i)$ and column $j$ to $d^-(j)$. It is symmetric for an undirected graph.
- Each column of the incidence matrix has exactly one $+1$ and one $-1$. It's used in linear programming (flow constraints).
- Real graphs are usually sparse ($m \ll n^2$), so successor lists are the default. In Python: `G = {1: [(2,5), (3,2)], 2: [(3,1)]}`.

### Common mistakes

- Calling a chain a path: a path must follow the arcs in their direction.
- Thinking "connected" means "strongly connected" for a directed graph.
- Forgetting that Euler's theorem needs a **connected** graph.
- Mixing up induced subgraph (fewer vertices, all their arcs) and partial graph (all vertices, fewer arcs).

## Learn (beginner)

### A graph is a map of links

Draw dots for things and lines for links between them. Cities and roads, friends on a social network, or tasks in a project with "do A before B". That drawing is a graph. The dots are **vertices**, the lines are **edges**. If a line has an arrow (a one-way street), it's an **arc** and the graph is **directed**.

### Counting links: degrees

The **degree** of a vertex is how many lines touch it. With arrows, you split it: arrows leaving ($d^+$, out-degree) and arrows arriving ($d^-$, in-degree).

Here's a fun fact you can use in exams: add all the degrees and you get **twice the number of edges**. Each edge has two ends, so it is counted twice. That's why the total is always even.

### Walking in a graph

- A **chain** is a walk that ignores the arrows. A **path** follows them, like driving with one-way streets.
- If the walk comes back to its start, a chain becomes a **cycle** and a path becomes a **circuit**.
- The **distance** between two vertices is the smallest number of steps between them.

### Euler and the bridges

In 1736, the town of Königsberg had seven bridges. People asked: can you walk across each bridge exactly once? Euler turned land zones into vertices and bridges into edges. Each time you pass through a zone, you use two bridges, one to arrive and one to leave. So only the start and the end can have an odd number of bridges. Königsberg had four odd zones, so the walk was impossible.

The rule: **0 odd vertices** means you can do a loop; **2 odd vertices** means you can do a walk from one odd vertex to the other; more means impossible.

### All in one piece?

A graph is **connected** if you can get from any vertex to any other (ignoring arrows). With arrows, **strongly connected** is stricter: you must be able to go and come back following the arrows. A one-way road from A to B makes the graph connected, but not strongly connected.

### How a computer stores it

- **Adjacency matrix**: a grid of $n \times n$ boxes, with a 1 where there's an arc. Fast to check one arc, but it wastes space on big sparse graphs.
- **Successor lists**: for each vertex, the list of where its arrows go. Small and fast to walk through. That's what most programs use.

### Check yourself

<details><summary>Is there a simple graph with 5 vertices of degrees 3, 3, 3, 3, 3?</summary>

No. The sum is 15, which is odd, but the sum of degrees must be $2m$.

</details>

<details><summary>A connected graph has degrees 2, 2, 4, 3, 3. Can you draw it without lifting the pen?</summary>

Yes, as an Eulerian chain: there are exactly 2 odd vertices. Start at one degree-3 vertex and finish at the other.

</details>

### In one sentence

A graph is vertices plus links; degrees add up to $2m$, Euler needs 0 or 2 odd vertices, and successor lists are the usual way to store it.

## Key points

- $G = (S, A)$, $n$ vertices (order), $m$ arcs; arcs are directed, edges are not.
- $\Gamma^+, \Gamma^-$, $d^+, d^-$, $d = d^+ + d^-$.
- Handshake lemma: $\sum d(i) = 2m$; the number of odd vertices is even.
- Chain / cycle ignore direction; path / circuit follow it. Elementary = distinct vertices, simple = distinct arcs.
- Euler (connected graph): Eulerian cycle iff all degrees even; Eulerian chain iff 0 or 2 odd vertices.
- Induced subgraph keeps all arcs among chosen vertices; partial graph keeps all vertices.
- Strongly connected implies connected; components and CFCs partition $S$.
- Memory: matrix $\Theta(n^2)$, incidence $\Theta(nm)$, successor lists $\Theta(n+m)$.

## Cards

Q: What is the order of a graph?
A: Its number of vertices, $n = |S|$.

Q: Define $\Gamma^+(i)$ and $d^+(i)$.
A: $\Gamma^+(i)$ is the set of successors of $i$; $d^+(i) = |\Gamma^+(i)|$ is its out-degree.

Q: State the handshake lemma for an undirected graph.
A: $\sum_i d(i) = 2m$.

Q: Why is the number of odd-degree vertices always even?
A: Because the sum of all degrees, $2m$, is even.

Q: Chain vs path?
A: A chain ignores arc directions; a path follows them.

Q: Cycle vs circuit?
A: A cycle is a closed simple chain (direction ignored); a circuit is a closed path (direction followed).

Q: Elementary vs simple chain?
A: Elementary: all vertices distinct. Simple: all arcs distinct.

Q: Euler's condition for an Eulerian cycle?
A: The graph is connected and every vertex has an even degree.

Q: Euler's condition for an Eulerian chain?
A: The graph is connected and has 0 or 2 odd vertices (the ends).

Q: Induced subgraph vs partial graph?
A: Induced subgraph: some vertices with all arcs between them. Partial graph: all vertices with some arcs.

Q: Strongly connected?
A: For every pair $i, j$ there is a path from $i$ to $j$ and one from $j$ to $i$.

Q: Memory of an adjacency matrix and of successor lists?
A: $\Theta(n^2)$ and $\Theta(n + m)$.

Q: Edges in the complete graph $K_n$?
A: $n(n-1)/2$.

## Quiz

### In $A = \{(1,2),(1,3),(2,3),(3,2),(4,4),(4,5)\}$, what is $d^+(1)$?
- [ ] 1
- [x] 2
- [ ] 3
> Vertex 1 has two outgoing arcs: $(1,2)$ and $(1,3)$.

### An undirected graph has degrees 3, 2, 2, 1. How many edges does it have?
- [ ] 8
- [x] 4
- [ ] 2
> $\sum d = 8 = 2m$, so $m = 4$.

### A connected graph has 4 vertices of odd degree. Does it have an Eulerian chain?
- [ ] Yes
- [x] No
- [ ] Only if it is complete
> An Eulerian chain needs 0 or 2 odd vertices. This is the Königsberg case.

### There is a road from $a$ to $d$ but no way back. The graph is:
- [x] Connected but not strongly connected
- [ ] Strongly connected
- [ ] Not connected
> Ignoring directions, everything is linked; following them, you can't return.

### A road network with 10 000 cities and 25 000 roads. Best representation?
- [ ] Adjacency matrix
- [x] Successor lists
- [ ] Incidence matrix
> The graph is sparse: lists take $\Theta(n + m)$, the matrix $10^8$ cells.

## Practice

1. Does a simple graph with degrees 4, 4, 3, 2, 1 exist?
   <details><summary>Solution</summary>

   The sum is 14, even, so the lemma doesn't rule it out. But with 5 vertices, a degree-4 vertex is linked to all four others. Two such vertices give every vertex a degree of at least 2, which contradicts the degree 1. So it does not exist.

   </details>

2. A directed graph has $\Gamma^+(1) = \{2, 4\}$, $\Gamma^+(2) = \{3, 5\}$, $\Gamma^+(3) = \{6\}$, $\Gamma^+(4) = \{1\}$, $\Gamma^+(5) = \{4\}$, $\Gamma^+(6) = \{5\}$. Write the adjacency matrix row of vertex 2 and give $d^-(4)$.
   <details><summary>Solution</summary>

   Row 2: $(0, 0, 1, 0, 1, 0)$. Vertex 4 is a successor of 1 and of 5, so $d^-(4) = 2$.

   </details>

3. How many edges does $K_6$ have, and does it have an Eulerian cycle?
   <details><summary>Solution</summary>

   $6 \times 5 / 2 = 15$ edges. Every vertex has degree 5, which is odd, so there is no Eulerian cycle (and no Eulerian chain either, since 6 vertices are odd).

   </details>
