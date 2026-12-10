---
id: graph-basics
title: Graphs - vocabulary and basics
lang: en
minutes: 30
tags: [graphs, vocabulary, connectivity]
---

## Learn

A graph is a drawing of points joined by lines. It is a powerful data structure for networks, maps, circuits and many other problems. Graph theory started in 1736, when Euler solved the seven bridges of Konigsberg problem.

### Definitions

- A **directed graph** is $G = (S, A)$ with $S$ the set of vertices ($n = |S|$) and $A \subseteq S \times S$ the set of arcs ($m = |A|$).
- An **undirected graph** has edges instead of arcs.
- A **weighted graph** $G = (S, A, c)$ has a cost $c(i,j)$ on each arc.
- For an arc $(i,j)$, $i$ is the initial end and $j$ is the final end.
- An arc $(i,i)$ is a **loop**.
- A graph is **symmetric** if $(i,j) \in A$ implies $(j,i) \in A$.
- A graph is **complete** if every two vertices are joined in at least one direction.

Example: $S = \{1,2,3,4,5\}$ and $A = \{(1,2),(1,3),(2,3),(3,2),(4,4),(4,5)\}$.

### Neighbours and degrees

- $j$ is a **successor** of $i$ if $(i,j) \in A$. The set is $\Gamma^+(i)$.
- $j$ is a **predecessor** of $i$ if $(j,i) \in A$. The set is $\Gamma^-(i)$.
- Out-degree $d^+(i) = |\Gamma^+(i)|$. In-degree $d^-(i) = |\Gamma^-(i)|$.
- Degree $d(i) = d^+(i) + d^-(i)$.

### Paths and cycles

- A **chain** (undirected) or **path** (directed) is a sequence of distinct vertices where each is joined to the next.
- Its **length** is the number of arcs or edges.
- A closed path is a **circuit**. A closed chain is a **cycle**.
- The **distance** between two vertices is the length of the shortest chain between them. It is $\infty$ if none exists.
- The **order** of a graph is its number of vertices. The **diameter** is the largest distance between two vertices.

### Subgraphs

$G' = (S', A')$ is a **subgraph** of $G$ if $S' \subseteq S$ and $A'$ contains edges of $A$ between vertices of $S'$. A subgraph with no edges is **stable**.

### Connectivity

- A graph is **connected** if there is a chain between every two vertices. A directed graph is connected if its underlying undirected graph is.
- A **connected component** is a maximal set of vertices that are pairwise joined by chains.
- A directed graph is **strongly connected** if there is a **path** from every vertex to every other one.

### Breadth-first search (BFS)

BFS explores a graph level by level, using a **queue**. It is the standard way to find connected components.

1. Put the start vertex in the queue and mark it as discovered.
2. Take the first vertex from the queue. Add all its undiscovered neighbours to the queue and mark them.
3. Repeat until the queue is empty.

The edges used to discover new vertices form the **BFS spanning tree**. The vertices reached form the connected component of the start vertex. To find the other components, restart BFS from a vertex that was not reached.

Example: take the edges AB, AC, BC, CD and EF, FG, GE, GH. BFS from A discovers A, B, C, D in that order. The tree has the edges AB, AC and CD. The component $\{A,B,C,D\}$ is complete. Restarting from E gives the second component $\{E,F,G,H\}$.

### Common mistakes

- Mixing up chain (any direction) and path (arcs followed in their direction).
- Forgetting that a loop counts in the degree.

## Learn (beginner)

### A graph is a map

Think of a metro map. Stations are the **vertices**. The lines between them are the **edges** (or **arcs** if they have a direction, like one-way streets).

### Directed or not

- A friendship is mutual, so it is an undirected edge.
- Following someone on a social network is one way, so it is a directed arc.

### Counting neighbours

- **Out-degree**: how many arrows leave a vertex.
- **In-degree**: how many arrows arrive at it.
- **Degree**: both added together.

Take $A = \{(1,2),(1,3),(2,3),(3,2),(4,4),(4,5)\}$. Vertex 3 has arrows arriving from 1 and 2, so $d^-(3) = 2$. It has one arrow leaving, to 2. So $d^+(3) = 1$ and $d(3) = 3$.

### Paths, cycles and distance

A path is a walk along the arrows without visiting a vertex twice. Count the arrows to get its length.

When the walk comes back to where it started, it is a cycle (or a circuit if arrows are followed in their direction).

The distance is the length of the shortest walk. If you cannot get from one place to another, the distance is infinite.

### Connected or strongly connected?

- **Connected**: if you ignore the arrow directions, you can reach any vertex from any other.
- **Strongly connected**: you can reach any vertex by following the arrow directions.

A one-way street network can be connected but not strongly connected. You can see the other town, but you cannot drive back.

### Mistakes students make

- Calling a graph connected when it has two separate islands.
- Counting a path length by vertices instead of by arcs.

### Check yourself

Out-degree and in-degree?

<details><summary>Answer</summary>

$d^+(i)$ counts arcs leaving $i$. $d^-(i)$ counts arcs arriving at $i$.

</details>

### In one sentence

A graph is dots and links, and the basic questions are who is next to whom, how far apart, and whether everything is connected.

## Key points

- $G = (S, A)$: vertices and arcs (directed) or edges (undirected).
- $d(i) = d^+(i) + d^-(i)$.
- A chain follows edges in any direction. A path follows arcs in their direction.
- Path length is the number of arcs.
- Distance is the shortest length, or $\infty$.
- Connected: a chain between any two vertices. Strongly connected: a path both ways.
- Diameter: the largest distance in the graph.

## Cards

Q: What is a graph $G = (S, A)$?
A: A set of vertices $S$ and a set of arcs (or edges) $A$.

Q: Out-degree and in-degree?
A: $d^+(i)$ counts arcs leaving $i$. $d^-(i)$ counts arcs arriving at $i$.

Q: What is a loop?
A: An arc $(i,i)$ from a vertex to itself.

Q: Chain versus path?
A: A chain ignores directions. A path follows the arcs in their direction.

Q: Cycle versus circuit?
A: A cycle is a closed chain. A circuit is a closed path.

Q: Distance between two vertices?
A: The length of the shortest chain or path joining them, or $\infty$ if none exists.

Q: What is the diameter?
A: The largest distance between two vertices.

Q: Connected versus strongly connected?
A: Connected: a chain between any two vertices. Strongly connected: a path from any vertex to any other.

Q: How does BFS work?
A: It uses a queue. It takes a vertex, discovers all its undiscovered neighbours, and repeats until the queue is empty.

Q: What is a connected component?
A: A maximal set of vertices pairwise joined by chains.

## Quiz

### In $A = \{(1,2),(1,3),(2,3),(3,2),(4,4),(4,5)\}$, what is $d^+(1)$?
- [ ] 1
- [x] 2
- [ ] 0
> Two arcs leave vertex 1: to 2 and to 3.

### What is the successor set of 3 in the same graph?
- [ ] $\{1, 2\}$
- [x] $\{2\}$
- [ ] $\{1, 3\}$
> Only the arc $(3,2)$ leaves vertex 3.

### What is $(4,4)$?
- [ ] A cycle
- [x] A loop
- [ ] A path of length 2
> An arc from a vertex to itself is a loop.

### A graph has two separate islands. Is it connected?
- [ ] Yes
- [x] No
- [ ] Only if directed
> It has two connected components.

## Practice

1. For $A = \{(1,2),(1,3),(2,3),(3,2),(4,4),(4,5)\}$ give $d^-(2)$ and $d(2)$.
   <details><summary>Solution</summary>

   Arcs arrive at 2 from 1 and from 3, so $d^-(2) = 2$. One arc leaves 2, to 3, so $d^+(2) = 1$. Then $d(2) = 3$.

   </details>

2. How many connected components does that graph have?
   <details><summary>Solution</summary>

   Two: $\{1,2,3\}$ and $\{4,5\}$. No arc joins the two groups.

   </details>
