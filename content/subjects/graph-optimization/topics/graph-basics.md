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

### Connected components with a breadth-first search

Exams give a graph as two lists, $V$ and $E$, then ask whether it is connected. On paper, the safe method is a **breadth-first search** (BFS). It starts at one vertex, visits all its neighbours, then their neighbours, and so on. A **queue** (first in, first out) holds the vertices waiting to be explored.

Every vertex the BFS reaches is in the same connected component as the start. If a vertex is never reached, the graph is **not** connected. Start a new BFS from that vertex to get the next component, and repeat until every vertex is placed.

The **BFS spanning tree** keeps only the edges that discovered a new vertex. A component with $k$ vertices has a tree with $k - 1$ edges. The lesson on graph traversal covers BFS in more detail.

<details><summary>Check yourself: a graph has 8 vertices, and a BFS from A reaches only 5 of them. Is it connected?</summary>

No. Three vertices cannot be reached from A, so there is no chain from A to them. The graph has at least 2 connected components.

</details>

### Finding strongly connected components by hand

For a directed graph, take a vertex $v$. List the vertices $v$ can reach by following the arrows (its **forward set**). Then list the vertices that can reach $v$ (its **backward set**). The strongly connected component of $v$ is the intersection of the two sets.

Example: successors $1: 2$; $2: 3, 4$; $3: 1$; $4: 5$; $5: 6$; $6: 4, 7$; $7$: none.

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
step: The graph. Find who can reach whom.
step: **From 1** you reach every vertex, but only 2 and 3 come back to 1. Component $\{1, 2, 3\}$.
done 1 2 3 1-2 2-3 3-1
step: **From 4** you reach 5, 6 and 7, but 7 never comes back. Component $\{4, 5, 6\}$.
good 4 5 6 4-5 5-6 6-4
step: **7** has no successor, so it is alone: $\{7\}$. The arcs 2 → 4 and 6 → 7 join components without a way back.
seen 7
dim 2-4 6-7
```
<p class="caption">Two circuits, 1-2-3 and 4-5-6, joined by the one-way arc 2 → 4.</p>

| Vertex | Forward set | Backward set | Component |
| --- | --- | --- | --- |
| 1 | $\{1, 2, 3, 4, 5, 6, 7\}$ | $\{1, 2, 3\}$ | $\{1, 2, 3\}$ |
| 4 | $\{4, 5, 6, 7\}$ | $\{1, 2, 3, 4, 5, 6\}$ | $\{4, 5, 6\}$ |
| 7 | $\{7\}$ | all 7 vertices | $\{7\}$ |

So the graph has 3 strongly connected components. It is not strongly connected: 7 has no successor, so it reaches nobody.

<details><summary>Check yourself: successors a: b, b: a, c, and c has none. What are the strongly connected components?</summary>

$\{a, b\}$ and $\{c\}$. a and b reach each other. c reaches nobody, so it is alone.

</details>

### Three proofs that come back in exams

**Sum of the degrees.** Each edge has two ends, so it adds 1 to the degree of each end. Over the $m$ edges, the sum of the degrees is $2m$, an even number. Use it to show a situation is impossible: 7 people with 3 friends each give $21$, which is odd.

**Two vertices with the same degree** (simple graph, $n \ge 2$). A degree is between $0$ and $n - 1$, so $n$ values for $n$ vertices. But $0$ and $n - 1$ cannot both appear: a vertex of degree $n - 1$ is linked to everyone, so nobody has degree 0. That leaves $n - 1$ values for $n$ vertices, so two vertices share one. This is the **pigeonhole principle**: $n$ letters in $n - 1$ boxes put two letters in one box.

**No bridge when every degree is even.** A **bridge** is an edge whose removal disconnects the graph. Suppose the graph is connected with all degrees even, and $\{u, v\}$ is a bridge. Remove it, and look at the piece containing $u$. Only $u$ has an odd degree there, so the degrees in that piece add up to an odd number. That contradicts the sum $2m$, so there is no bridge.

<details><summary>Check yourself: can a simple graph with 5 vertices have the degrees 0, 1, 2, 3, 4?</summary>

No. The vertex of degree 4 is linked to all 4 others, so no vertex can have degree 0. This is the case the pigeonhole proof rules out.

</details>

### Counting graphs and graphs of states

**Counting.** With $n$ labelled vertices and no loops, there are $n(n-1)/2$ possible edges, each present or not. So there are $2^{n(n-1)/2}$ undirected graphs. A directed graph has $n(n-1)$ possible arcs, so $2^{n(n-1)}$ graphs. For $n = 3$: 8 undirected and 64 directed.

**With loops.** If a vertex may be linked to itself, each of the $n$ loops is one more choice. That gives $2^{n^2}$ directed graphs and $2^{n(n+1)/2}$ undirected ones.

**Graphs of states.** A puzzle becomes a graph: each **state** is a vertex, and each allowed move is an arc. Solving the puzzle means finding a path from the start state to the goal. TD 4 does this with two containers of 5 and 3 litres: a state is the pair of amounts, and you look for a path from $(0, 0)$ to a state holding 4 litres.

**The ferryman (course chapter 1).** A ferryman must take a wolf, a goat and a cabbage across a river. His boat holds him and one of them. Left alone, the wolf eats the goat, and the goat eats the cabbage.

A state is the set of who stands on the start bank, ferryman included. Remove the states that leave the wolf with the goat, or the goat with the cabbage, without the ferryman.

An arc joins two states when one crossing goes from one to the other. A BFS from "all on the start bank" to "all across" finds the shortest path, which has 7 crossings.

1. Take the goat across, then come back alone.
2. Take the wolf across, then bring the goat back.
3. Take the cabbage across, then come back alone.
4. Take the goat across.

### Worked example: is the graph connected?

**Task.** $V = \{A, B, C, D, E, F, G, H, I\}$ and $E = \{AB, AD, BD, BE, CF, FG, CG, GH\}$. Draw the graph, give the degrees, say whether it is connected, run a BFS from A, and give all the connected components.

**Step 1: draw it.** Draw each vertex once, then each edge. I has no edge, but it is still a vertex.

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
step: The drawing: 9 vertices, 8 edges. I has no edge.
step: **BFS from A.** A is taken first. Its neighbours B and D are discovered.
done A
seen B D
good A-B A-D
step: **B** is taken. E is new. A and D are already seen.
done B
seen E
good B-E
step: **D, then E**: nothing new. The edge B-D stays out of the tree. The queue is empty.
done D E
dim B-D
step: C, F, G, H and I were never reached, so the graph is **not connected**. Its components: $\{A, B, D, E\}$, $\{C, F, G, H\}$, $\{I\}$.
seen C F G H I
```
<p class="caption">Two triangles, A-B-D and C-F-G, each with a hanging vertex, plus the isolated vertex I.</p>

**Step 2: degrees.** A 2, B 3, D 2, E 1, C 2, F 2, G 3, H 1, I 0. Sum: $16 = 2 \times 8$, which matches the 8 edges.

**Step 3: connected?** No. No edge joins $\{A, B, D, E\}$ to $\{C, F, G, H\}$, and I has no edge at all. For example, there is no chain from A to C.

**Step 4: BFS from A**, taking neighbours in alphabetical order.

| Step | Vertex taken from the queue | New vertices | Queue after |
| --- | --- | --- | --- |
| 1 | A | B, D | B, D |
| 2 | B | E (A and D are already seen) | D, E |
| 3 | D | none | E |
| 4 | E | none | empty |

Order of discovery: A, B, D, E. BFS tree: AB, AD, BE. The edge BD is not in the tree: it links two vertices already discovered.

**Step 5: the other components.** Start again from C: order C, F, G, H, with tree CF, CG, GH. Then I is still left: it forms a component alone.

**Check the result.** Components $\{A, B, D, E\}$, $\{C, F, G, H\}$ and $\{I\}$: three pieces that together hold all 9 vertices. Each tree has one edge fewer than its component: 3, 3 and 0 edges.

### Common mistakes

- **Calling a chain a path.** A path must follow the arcs in their direction. A chain ignores it.
- **Thinking "connected" means "strongly connected".** For a directed graph, strongly connected also needs a way back along the arrows.
- **Forgetting that Euler's theorem needs a connected graph.** Check connectivity before counting odd vertices.
- **Mixing up induced subgraph and partial graph.** Induced: fewer vertices, all their arcs. Partial: all vertices, fewer arcs.
- **Forgetting isolated vertices.** A vertex with no edge is still a vertex, and it is a connected component on its own.
- **Putting every edge in the BFS tree.** Only edges that discover a new vertex go in. A component with $k$ vertices gives $k - 1$ tree edges.
- **Skipping the key step of the same-degree proof.** Say why the degrees 0 and $n - 1$ cannot both appear. Without it, there is no proof.
- **Joining two vertices in one strongly connected component with a one-way link.** They must reach each other in both directions.

### In one sentence

A graph is vertices plus links: the degrees add up to $2m$, a BFS finds the components, and Euler needs 0 or 2 odd vertices.

## Learn (beginner)

### What you will be able to do

- Draw a graph from its lists of vertices and edges, and give every degree.
- Say whether a graph is connected, and list its connected components with a BFS.
- Find the strongly connected components of a directed graph.
- Prove the classic degree facts: the sum is $2m$, and two vertices share a degree.
- Say whether a drawing can be traced without lifting the pen.

### Step 1: dots and lines

A **graph** is a set of dots, called **vertices**, and lines between them, called **edges**. Think of towns and the roads between them. If a line is one-way, like a one-way street, it is an **arc**, and the graph is **directed**.

Exams give a graph as lists. $V = \{1, 2, 3\}$ lists the vertices. $E = \{(1,2), (2,3)\}$ lists the edges: one line from 1 to 2, one from 2 to 3. To draw it, put each vertex once, then each edge.

<details><summary>Try it: V = {1, 2, 3, 4} and E = {(1,2), (2,3)}. What is special about vertex 4?</summary>

No edge touches it. It is an **isolated** vertex. It still belongs to the graph, so you must draw it.

</details>

### Step 2: degrees and their sum

The **degree** of a vertex is the number of edges touching it. With $E = \{(1,2), (2,3)\}$: vertex 1 has degree 1, vertex 2 has degree 2, vertex 3 has degree 1.

Now add the degrees: $1 + 2 + 1 = 4$, which is twice the 2 edges. This always happens. Each edge has two ends, so it is counted twice.

So the sum of the degrees is $2m$, where $m$ is the number of edges. This is the **handshake lemma**: in a room, the handshakes counted by each person add up to twice the real number of handshakes.

<details><summary>Try it: can 9 people each have exactly 5 friends in the group?</summary>

No. The degrees would add up to $9 \times 5 = 45$, an odd number. The sum must be $2m$, which is even.

</details>

### Step 3: walking in a graph

- A **chain** is a walk along edges, ignoring the arrows.
- A **path** is a walk that follows the arrows.
- A chain that comes back to its start is a **cycle**. A path that comes back is a **circuit**.

<details><summary>Try it: there is an arc 1 → 2 and an arc 2 → 3. Is 3, 2, 1 a path?</summary>

No, because it goes against the arrows. It is a chain, since a chain ignores the direction.

</details>

### Step 4: in one piece or not? (BFS)

A graph is **connected** if there is a chain between any two vertices. Each separate piece is a **connected component**.

To find the pieces, use a **breadth-first search** (BFS). Picture a ripple on water: first the start vertex, then its neighbours, then their neighbours. A **queue** keeps the order, like a line at the bakery: first in, first out.

Example: $V = \{1, 2, 3, 4, 5\}$, $E = \{(1,2), (2,3), (4,5)\}$. BFS from 1:

| Step | Taken from the queue | New vertices | Queue after |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 2 |
| 2 | 2 | 3 | 3 |
| 3 | 3 | none | empty |

Line by line: 1 discovers 2. Then 2 discovers 3 (1 is already seen). Then 3 has no new neighbour, and the queue is empty. The BFS reached $\{1, 2, 3\}$, so that is one component. 4 was never reached, so start again from 4: you get $\{4, 5\}$. Two components, so the graph is not connected.

<details><summary>Try it: in this example, which edges form the BFS tree from 1?</summary>

$(1,2)$ and $(2,3)$: each discovered a new vertex. The component has 3 vertices, so its tree has $3 - 1 = 2$ edges.

</details>

### Step 5: with arrows, strongly connected

With one-way arcs, ask more: can you go from $u$ to $v$ **and** come back, following the arrows? If yes for every pair, the graph is **strongly connected**. A group of vertices that all reach each other is a **strongly connected component**.

To find the component of a vertex $v$: list who $v$ reaches (forward), list who reaches $v$ (backward), and keep the vertices in both lists.

<details><summary>Try it: arcs 1 → 2, 2 → 1, 2 → 3. What is the component of 1?</summary>

Forward from 1: $\{1, 2, 3\}$. Backward to 1: $\{1, 2\}$. Both lists share $\{1, 2\}$. Vertex 3 is reached but cannot come back, so it is alone.

</details>

### Step 6: two vertices with the same degree

In a simple graph (no loops, no double edges) with $n$ vertices, a degree can only be $0, 1, \dots, n - 1$. That is $n$ values for $n$ vertices, so it seems each vertex could have its own.

But $0$ and $n - 1$ cannot both appear. A vertex of degree $n - 1$ is linked to every other vertex, so nobody has degree 0. Only $n - 1$ values remain for $n$ vertices. This is the **pigeonhole principle**: 5 pigeons in 4 holes put two pigeons in one hole. So two vertices share a degree.

<details><summary>Try it: why can't a 4-vertex simple graph have degrees 0, 1, 2, 3?</summary>

The vertex of degree 3 is linked to the 3 others. So none of them has degree 0, which contradicts the 0.

</details>

### Step 7: drawing without lifting the pen (Euler)

Each time your pen passes through a vertex, it uses two edges: one to arrive, one to leave. So only the start and the end can have an odd degree. For a **connected** graph:

- 0 odd vertices: you can draw it and come back to the start.
- 2 odd vertices: you can draw it, from one odd vertex to the other.
- More: impossible.

<details><summary>Try it: a connected graph has degrees 2, 3, 3, 2. Can you draw it in one stroke?</summary>

Yes. Exactly 2 vertices are odd, so start at one degree-3 vertex and finish at the other.

</details>

### Step 8: storing a graph

- **Adjacency matrix**: a grid with a 1 in row $i$, column $j$ when there is an arc from $i$ to $j$.
- **Successor lists**: for each vertex, the list of where its arrows go. Small and quick, so programs use it most.

<details><summary>Try it: arcs 1 → 2 and 1 → 3. What is the successor list of 1?</summary>

$\{2, 3\}$. Row 1 of the adjacency matrix would be $(0, 1, 1)$.

</details>

### Exam recipe: connected or not, and the components

1. Draw every vertex, isolated ones included, then every edge.
2. Run a BFS from the first vertex. Fill a table: vertex taken, new vertices, queue.
3. Give the order of discovery and the tree edges (those that found a new vertex).
4. The reached vertices form one component. If some are left, start a new BFS from one of them.
5. Conclude: one component means connected. More means not connected, and list them all.

### Exam recipe: degree questions

1. Is a situation possible? Add the degrees. An odd sum means impossible.
2. Two vertices with the same degree? Write the pigeonhole proof: values from 0 to $n - 1$, but not 0 and $n - 1$ together, so $n - 1$ values for $n$ vertices.
3. Check a degree list: a degree of $n - 1$ forbids a degree of 0.

### Exam recipe: strongly connected components

1. Draw the arcs from the successor lists.
2. Take a vertex not yet placed. Find its forward set and its backward set.
3. Its component is the intersection. Mark those vertices as placed.
4. Repeat until every vertex is placed. One component means strongly connected.

### Exam-style exercise, solved slowly

**Exercise.** Undirected graph $G$ with $V = \{1, 2, 3, 4, 5, 6, 7\}$ and $E = \{(1,2), (1,5), (2,5), (3,4), (3,6), (4,6), (6,7)\}$.

1. Draw $G$.
2. Give the degrees and check their sum.
3. Is $G$ connected?
4. Run a BFS from 1: order of discovery and BFS tree.
5. Give all the connected components.
6. Find two vertices with the same degree, and explain why it always happens.

**1. Drawing.**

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
step: The drawing: a triangle 1-2-5, and a triangle 3-4-6 with 7 hanging from 6.
step: **BFS from 1.** 1 is taken first. Its neighbours 2 and 5 are discovered.
done 1
seen 2 5
good 1-2 1-5
step: **2, then 5**: nothing new. The edge (2,5) stays out of the tree.
done 2 5
dim 2-5
step: 3, 4, 6 and 7 were never reached: two components, $\{1, 2, 5\}$ and $\{3, 4, 6, 7\}$.
seen 3 4 6 7
```
<p class="caption">A triangle 1-2-5, and a triangle 3-4-6 with 7 hanging from 6.</p>

**2. Degrees.** 1: 2, 2: 2, 5: 2, 3: 2, 4: 2, 6: 3, 7: 1. Sum: $14 = 2 \times 7$, matching the 7 edges.

**3. Connected?** No. No edge joins $\{1, 2, 5\}$ to $\{3, 4, 6, 7\}$. For example, there is no chain from 1 to 3.

**4. BFS from 1.**

| Step | Taken from the queue | New vertices | Queue after |
| --- | --- | --- | --- |
| 1 | 1 | 2, 5 | 2, 5 |
| 2 | 2 | none (1 and 5 are seen) | 5 |
| 3 | 5 | none | empty |

Order: 1, 2, 5. Tree: $(1,2)$ and $(1,5)$. The edge $(2,5)$ is left out: both ends were already discovered.

**5. Components.** The first is $\{1, 2, 5\}$. Start again from 3: 3 discovers 4 and 6, then 6 discovers 7. Order 3, 4, 6, 7, tree $(3,4)$, $(3,6)$, $(6,7)$. The second component is $\{3, 4, 6, 7\}$. Every vertex is placed, so $G$ has exactly 2 components.

**6. Same degree.** Vertices 1 and 2 both have degree 2. It always happens in a simple graph with $n \ge 2$ vertices: degrees go from 0 to $n - 1$, but 0 and $n - 1$ cannot both appear. So $n$ vertices share at most $n - 1$ values, and two of them are equal.

### Remember this

- Sum of the degrees $= 2m$, so it is always even.
- BFS: a queue, neighbours first. Reached vertices form one component.
- A tree of a component with $k$ vertices has $k - 1$ edges.
- Strongly connected component: forward set $\cap$ backward set.
- Same degree: 0 and $n - 1$ cannot both appear, then pigeonhole.
- Euler (connected graph): 0 or 2 odd vertices.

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

Q: How does a BFS show that a graph is not connected?
A: Some vertex is never reached from the start, so the reached vertices form only one of several components.

Q: How many edges does the BFS tree of a component with $k$ vertices have?
A: $k - 1$.

Q: How do you find the strongly connected component of a vertex $v$ by hand?
A: Take the vertices $v$ reaches and the vertices that reach $v$. Their intersection is the component.

Q: Why does a simple graph with $n \ge 2$ vertices always have two vertices of the same degree?
A: Degrees go from 0 to $n - 1$, but 0 and $n - 1$ cannot both appear, so $n$ vertices share at most $n - 1$ values.

Q: How many undirected simple graphs are there on $n$ labelled vertices?
A: $2^{n(n-1)/2}$: each of the $n(n-1)/2$ pairs has an edge or not.

Q: Ferryman, wolf, goat and cabbage: what is a state, and how many crossings does the shortest solution take?
A: A state is who stands on the start bank. A BFS on the graph of allowed states gives 7 crossings.

Q: Containers of 5 L and 3 L: how many operations, at least, to get 4 litres?
A: 6, found by a BFS from $(0, 0)$: fill the 5 L, pour into the 3 L, empty the 3 L, pour again, fill the 5 L, top up the 3 L. The 5 L then holds 4 litres.

Q: How many graphs are there on $n$ labelled vertices when loops are allowed?
A: $2^{n^2}$ directed graphs and $2^{n(n+1)/2}$ undirected graphs.

Q: In a group of 20 children, can 7 have exactly 3 friends, 9 exactly 4 and 4 exactly 5?
A: No. The degrees would add up to $21 + 36 + 20 = 77$, an odd number, but the sum must be $2m$.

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

### $V = \{A, B, C, D, E, F\}$ and $E = \{AB, AC, BC, CD, EF\}$. How many connected components?
- [ ] 1
- [x] 2
- [ ] 3
> A BFS from A reaches A, B, C, D. A new BFS from E reaches E, F. Every vertex is placed.

### Arcs $1 \to 2$, $2 \to 1$, $2 \to 3$. What are the strongly connected components?
- [ ] $\{1, 2, 3\}$
- [x] $\{1, 2\}$ and $\{3\}$
- [ ] $\{1\}$, $\{2\}$ and $\{3\}$
> 1 and 2 reach each other. 3 has no successor, so it cannot come back.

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

4. $V = \{P, Q, R, S, T, U\}$ and $E = \{PQ, QR, PR, ST\}$. Run a BFS from P (alphabetical order), then give all the connected components.
   <details><summary>Solution</summary>

   P discovers Q and R. Q and R find nothing new. Order P, Q, R, tree PQ and PR. A new BFS from S gives S, T with tree ST. U has no edge, so it is alone.

   Components: $\{P, Q, R\}$, $\{S, T\}$ and $\{U\}$. The graph is not connected. Check: degrees 2, 2, 2, 1, 1, 0 add up to $8 = 2 \times 4$.

   </details>

5. Directed graph with successor lists $a: b$; $b: c$; $c: a, d$; $d: e$; $e: d$; $f: e$. Is it strongly connected? Give its strongly connected components.
   <details><summary>Solution</summary>

   Not strongly connected: from d you only reach e, so d cannot reach a.

   - a: forward $\{a, b, c, d, e\}$, backward $\{a, b, c\}$, so $\{a, b, c\}$.
   - d: forward $\{d, e\}$, backward $\{a, b, c, d, e, f\}$, so $\{d, e\}$.
   - f: nobody reaches f, so $\{f\}$.

   Three components: $\{a, b, c\}$, $\{d, e\}$ and $\{f\}$.

   </details>

6. How many undirected and directed simple graphs exist on 4 labelled vertices? Can 11 people each have exactly 3 friends in the group?
   <details><summary>Solution</summary>

   4 vertices give $4 \times 3 / 2 = 6$ pairs, so $2^6 = 64$ undirected graphs. They give $4 \times 3 = 12$ ordered pairs, so $2^{12} = 4096$ directed graphs.

   The 11 people are not possible: the degrees would add up to $11 \times 3 = 33$, an odd number, but the sum must be $2m$.

   </details>

7. TD 4, exercise 3. You want 4 litres from a barrel, with two unmarked containers of 5 L and 3 L. Model it as a graph and find the shortest way.
   <details><summary>Solution</summary>

   A state $(a, b)$ gives the litres in the 5 L container and in the 3 L one. An arc is one operation: fill a container from the barrel, empty it into the barrel, or pour one into the other until the first is empty or the second is full.

   Run a BFS from $(0, 0)$ and write each state at its distance:

   | Distance | New states |
   | --- | --- |
   | 0 | $(0, 0)$ |
   | 1 | $(5, 0)$, $(0, 3)$ |
   | 2 | $(2, 3)$, $(5, 3)$, $(3, 0)$ |
   | 3 | $(2, 0)$, $(3, 3)$ |
   | 4 | $(0, 2)$, $(5, 1)$ |
   | 5 | $(5, 2)$, $(0, 1)$ |
   | 6 | $(4, 3)$, $(1, 0)$ |

   The first state with $a = 4$ is $(4, 3)$, at distance 6. Follow it back to the start:

   - Fill the 5 L: $(5, 0)$.
   - Pour the 5 L into the 3 L: $(2, 3)$.
   - Empty the 3 L: $(2, 0)$.
   - Pour the 5 L into the 3 L: $(0, 2)$.
   - Fill the 5 L: $(5, 2)$.
   - Top up the 3 L from the 5 L, so 1 litre moves: $(4, 3)$.

   Six operations is the minimum, because a BFS gives distances. Emptying the 3 L at the end makes 7. Starting by filling the 3 L instead takes 8 operations to reach $(4, 0)$.

   </details>

8. TD 4, exercise 4. In an undirected graph $G = (X, U)$ with $m = |U|$, prove that $\sum_{x \in X} d(x) = 2m$. Then, in a group of 20 children, can 7 have exactly 3 friends, 9 exactly 4 and 4 exactly 5?
   <details><summary>Solution</summary>

   Count the pairs (vertex $x$, edge $u$) where $x$ is an end of $u$, in two ways. By vertex, $x$ is in $d(x)$ pairs, so the total is $\sum d(x)$. By edge, each edge has two ends, so the total is $2m$.

   For the children, take one vertex per child and one edge per friendship, since a friendship goes both ways. The degrees would add up to $7 \times 3 + 9 \times 4 + 4 \times 5 = 21 + 36 + 20 = 77$.

   77 is odd, but the sum must be $2m$, so the situation is impossible. Another way to see it: $7 + 4 = 11$ children would have an odd degree, and the number of odd vertices must be even.

   </details>

9. TD 4, exercise 5. Bridges join the islands of an archipelago, so you can go from any island to any other. An even number of bridges leaves each island. Translate this into graphs, then show that if one bridge closes for repairs, you can still go from any island to any other.
   <details><summary>Solution</summary>

   Islands are vertices and bridges are edges. Two islands may share several bridges, so it is a **multigraph**. The hypotheses say $G$ is connected and every degree is even. You must show that $G - e$ stays connected for every edge $e$.

   Take an edge $e = \{A, B\}$ and suppose $G - e$ is not connected. Since $G$ was connected, $G - e$ has exactly two pieces, one with $A$ and one with $B$. Call $G_1$ the piece with $A$.

   Removing $e$ lowers only the degrees of $A$ and $B$, by 1 each. In $G_1$, every degree is still even except the degree of $A$, which is now odd. So $G_1$ has exactly one odd vertex, but the handshake lemma says that number is even. This contradiction shows $G - e$ is connected.

   Second proof, with Euler: connected with all degrees even means there is an Eulerian cycle. Write it so it ends with $e$: $A, S_1, \dots, S_k, B, A$. Remove that last edge, and the chain $A, S_1, \dots, S_k, B$ still passes through every island.

   </details>

10. TD 4, exercise 6. A directed graph has 8 vertices with successor lists A: F; B: A, C, E, F, G; C: E; D: H; E: A, B, F, H; F: H; G: C, D, E; H: D. Is it strongly connected? If not, give its strongly connected components and its reduced graph.
    <details><summary>Solution</summary>

    The graph has $1 + 5 + 1 + 1 + 4 + 1 + 3 + 1 = 17$ arcs. Predecessors, for the backward sets: A: B, E; B: E; C: B, G; D: G, H; E: B, C, G; F: A, B, E; G: B; H: D, E, F.

    | Vertex | Forward set | Backward set | Component |
    | --- | --- | --- | --- |
    | B | all 8 vertices | $\{B, C, E, G\}$ | $\{B, C, E, G\}$ |
    | A | $\{A, D, F, H\}$ | $\{A, B, C, E, G\}$ | $\{A\}$ |
    | F | $\{D, F, H\}$ | $\{A, B, C, E, F, G\}$ | $\{F\}$ |
    | D | $\{D, H\}$ | all 8 vertices | $\{D, H\}$ |

    For B: B goes to A, C, E, F, G, then F to H and H to D, so it reaches everyone. Backwards, only E leads to B, then C and G lead to E, and B leads to G.

    It is not strongly connected: from A you only reach F, H and D, never B. There are 4 components, and $4 + 1 + 1 + 2 = 8$ vertices, so every vertex is placed.

    Reduced graph: BCEG $\to$ A, BCEG $\to$ F, BCEG $\to$ DH, A $\to$ F and F $\to$ DH. It has no circuit, like every reduced graph.

    </details>
