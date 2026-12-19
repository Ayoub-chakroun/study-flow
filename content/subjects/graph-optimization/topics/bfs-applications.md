---
id: bfs-applications
title: Applications of BFS - shortest paths, puzzles, components, bipartite graphs
lang: en
minutes: 35
tags: [graphs, bfs, shortest-path, connected-components, bipartite]
prereqs: [graph-traversal]
sources:
  - title: Graphes et optimisation, Partie II chapitre 1, section 6 (parcours en largeur et ses applications)
    url: https://drive.google.com/file/d/1dEAR9ZM6ZeJwDL1sR_yvuNuT1CirhOeT/view
  - title: Correction TD 4 (exercice 3, les récipients de 5 L et 3 L)
    url: https://drive.google.com/file/d/1QojZ4SbLc9TxjD4d0WcnZxB21yIhDgL5/view
---

## Learn

The exam asks for "the breadth-first search and its application". So you must run BFS cleanly, then use what it gives you. This lesson shows the exam table, then the four uses from the course: shortest paths, puzzles, connected components and the bipartite test.

A BFS from $s$ gives two things for each vertex $x$. **$d[x]$** is the number of arcs from $s$ to $x$, and **$\pi[x]$** is the vertex that discovered $x$ (its father). Every application below only reads $d$ or $\pi$.

### The exam table: distances, fathers and the queue

The course writes one column per vertex and two rows, $d$ and $\pi$. It also writes the queue $F$ after each step. Neighbours are taken in **alphabetical order** (or increasing order for numbers), unless the question says otherwise.

| Dequeued | New grey vertices ($d$, father) | Queue $F$ after |
| --- | --- | --- |
| (start) | $s$ (0, –) | $(s)$ |
| $s$ | $a$ (1, $s$), $b$ (1, $s$) | $(a, b)$ |
| $a$ | $c$ (2, $a$), $d$ (2, $a$) | $(b, c, d)$ |
| $b$ | $e$ (2, $b$). $d$ is grey: skipped | $(c, d, e)$ |
| $c$ | $f$ (3, $c$) | $(d, e, f)$ |
| $d$ | none ($f$ is grey) | $(e, f)$ |
| $e$ | $g$ (3, $e$) | $(f, g)$ |
| $f$, $g$ | none | $\emptyset$ |

This is the course example: edges $s$–$a$, $s$–$b$, $a$–$c$, $a$–$d$, $b$–$d$, $b$–$e$, $c$–$f$, $d$–$f$, $e$–$g$, $f$–$g$. The final table is the one on the slide.

| | $s$ | $a$ | $b$ | $c$ | $d$ | $e$ | $f$ | $g$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $d$ | 0 | 1 | 1 | 2 | 2 | 2 | 3 | 3 |
| $\pi$ | – | $s$ | $s$ | $a$ | $a$ | $b$ | $c$ | $e$ |

```graph
s at 0 1
a at 1 0.3
b at 1 1.7
c at 2 -0.1
d at 2 1
e at 2 2.1
f at 3 0.4
g at 3 2.1
s - a
s - b
a - c
a - d
b - d
b - e
c - f
d - f
e - g
f - g
done s a b c d e f g s-a s-b a-c a-d b-e c-f e-g
dim b-d d-f f-g
note s 0
note a 1
note b 1
note c 2
note d 2
note e 2
note f 3
note g 3
```
<p class="caption">The blue edges are the BFS tree (one father per vertex). The faded edges reached a vertex that was already grey.</p>

<details><summary>Check yourself: why is π[f] = c and not d?</summary>

$c$ is dequeued before $d$, so $c$ discovers $f$ first. When $d$ is dequeued, $f$ is already grey and is skipped. The first vertex to discover a vertex becomes its father.

</details>

### Application 1: shortest path without weights

$d[x]$ is the length of a **shortest path** from $s$ to $x$, counted in arcs. BFS dequeues the vertices in increasing $d$: first all of level 0, then level 1, then level 2. So the first time BFS reaches $x$ is through a shortest path.

To write the path, **climb the fathers** from the target, then read it backwards. For $g$: $\pi[g] = e$, $\pi[e] = b$, $\pi[b] = s$. So the path is $s \to b \to e \to g$, of length $d[g] = 3$.

The levels answer questions like "which vertices are at distance 2?". Here level 2 is $\{c, d, e\}$. In a social network this is the course's "degrees of separation": level 2 are the friends of your friends.

<details><summary>Check yourself: give a shortest path from s to f, and its length.</summary>

$\pi[f] = c$, $\pi[c] = a$, $\pi[a] = s$, so $s \to a \to c \to f$, length $d[f] = 3$. Other paths of length 3 exist ($s \to a \to d \to f$), but the $\pi$ table gives this one.

</details>

### Application 2: puzzles, solved as a shortest path

The course solves the ferryman puzzle this way. Each **state** of the puzzle is a vertex, and each allowed move is an edge. The fewest moves is a shortest path from the start state, so a BFS finds it.

**Ferryman.** A state is who stands on the start bank: P (ferryman), L (wolf), C (goat), X (cabbage). Unsafe states are removed: the wolf with the goat, or the goat with the cabbage, without P. BFS from PLCX gives these levels.

| Level | States |
| --- | --- |
| 0 | PLCX |
| 1 | LX (P takes the goat) |
| 2 | PLX (P comes back alone) |
| 3 | L or X (P takes the cabbage, or the wolf) |
| 4 | PLC or PCX (P brings the goat back) |
| 5 | C (P takes the wolf, or the cabbage) |
| 6 | PC (P comes back alone) |
| 7 | $\emptyset$ (P takes the goat) |

The empty bank is at level 7: the puzzle needs **7 crossings** at least, as the slide says. Level 3 has two states, so there are two shortest solutions.

**Containers (TD 4, exercise 3).** You want 4 litres with two unmarked containers of 5 L and 3 L. A state $(a, b)$ gives the litres in each. A move fills one from the barrel, empties one, or pours one into the other until the first is empty or the second is full.

| Level | States reached for the first time |
| --- | --- |
| 0 | $(0, 0)$ |
| 1 | $(5, 0)$, $(0, 3)$ |
| 2 | $(5, 3)$, $(2, 3)$, $(3, 0)$ |
| 3 | $(2, 0)$, $(3, 3)$ |
| 4 | $(0, 2)$, $(5, 1)$ |
| 5 | $(5, 2)$, $(0, 1)$ |
| 6 | $(4, 3)$, $(1, 0)$ |

$(4, 3)$ first appears at level 6, so **6 operations** is the minimum. Climbing the fathers gives: fill the 5 L, pour into the 3 L, empty the 3 L, pour again, fill the 5 L, top up the 3 L.

<details><summary>Check yourself: why can't 5 operations be enough?</summary>

BFS lists every state reachable in 5 moves or fewer at levels 0 to 5. None of them holds 4 litres. So no sequence of 5 moves works.

</details>

### Application 3: connected components

A BFS from $s$ reaches exactly the vertices joined to $s$ by a chain: its **connected component**. The course method counts the components.

1. Launch BFS from any white vertex. The vertices it reaches form one component.
2. If white vertices remain, launch BFS again from one of them.
3. The **number of launches** is the number of connected components. The total cost stays $O(n + m)$.

Course example: edges $\{1,2\}$, $\{1,3\}$, $\{2,3\}$, $\{2,4\}$, $\{5,6\}$, $\{7,8\}$, $\{7,9\}$, $\{8,9\}$.

| Launch | From | Vertices reached |
| --- | --- | --- |
| 1 | 1 | $C_1 = \{1, 2, 3, 4\}$ |
| 2 | 5 (first white) | $C_2 = \{5, 6\}$ |
| 3 | 7 (first white) | $C_3 = \{7, 8, 9\}$ |

```graph
1 at 0 0
2 at 1.5 0
3 at 0 1.3
4 at 1.5 1.3
5 at 2.9 0
6 at 4.1 0
7 at 2.9 1.1
8 at 4.1 1.1
9 at 3.5 2
1 - 2
1 - 3
2 - 3
2 - 4
5 - 6
7 - 8
7 - 9
8 - 9
step: Launch 1, BFS from 1: it reaches 1, 2, 3, 4. That's $C_1$.
done 1 2 3 4 1-2 1-3 2-4
step: 5 is still white. Launch 2, BFS from 5: $C_2 = \{5, 6\}$.
good 5 6 5-6
step: 7 is still white. Launch 3, BFS from 7: $C_3 = \{7, 8, 9\}$. No white vertex is left: 3 launches, so 3 components.
seen 7 8 9 7-8 7-9
```

Three launches, so the graph is **not connected**. It would be connected with one launch. An isolated vertex counts as a component on its own.

For a directed graph, the course defines connectivity on the undirected graph you get by ignoring the arrows. Strongly connected components need the DFS method (Kosaraju), seen in the traversal lesson.

<details><summary>Check yourself: you add the edge {4, 7}. How many components now?</summary>

Two. BFS from 1 now also reaches 7, then 8 and 9, so $\{1, 2, 3, 4, 7, 8, 9\}$. The second launch, from 5, gives $\{5, 6\}$. The slide says the same: $\{4, 7\}$ merges $C_1$ and $C_3$.

</details>

### Application 4: is the graph bipartite?

A graph is **bipartite** when its vertices split into two sets, with every edge going from one set to the other. The slide's method: run BFS and colour the **even** levels one way and the **odd** levels the other way.

In an undirected BFS, an edge joins two vertices whose levels differ by at most 1. Edges between levels $k$ and $k + 1$ always join two colours. So only one thing can break the colouring: an **edge inside one level**.

- No edge inside a level: bipartite. The two sets are the even levels and the odd levels.
- An edge inside a level: not bipartite. The graph has an odd cycle.

The "edge inside a level" rule and the odd cycle are standard results, added here to make the slide's one-line method usable. Check them with your class notes.

**Example: the cycle $C_6$** (1–2–3–4–5–6–1). BFS from 1 gives levels 0: $\{1\}$, 1: $\{2, 6\}$, 2: $\{3, 5\}$, 3: $\{4\}$. No edge joins two vertices of the same level. Even levels $\{1, 3, 5\}$, odd levels $\{2, 4, 6\}$: bipartite.

**Example: $C_1$ from the components slide.** BFS from 1 gives levels 0: $\{1\}$, 1: $\{2, 3\}$, 2: $\{4\}$. The edge $\{2, 3\}$ is inside level 1, so $C_1$ is not bipartite. The odd cycle is the triangle $1, 2, 3$.

<details><summary>Check yourself: C6 plus the edge {1, 4}. Bipartite?</summary>

Yes. With $\{1, 4\}$, BFS from 1 puts 4 at level 1 with 2 and 6, then 3 and 5 at level 2. No edge stays inside a level. Even $\{1, 3, 5\}$, odd $\{2, 4, 6\}$, and $\{1, 4\}$ joins the two sets.

</details>

### Worked example: the course exercise, directed graph from 1

**Task.** (Chapter 1, exercise 2.) $\Gamma^+(1) = \{2, 4\}$, $\Gamma^+(2) = \{3, 5\}$, $\Gamma^+(3) = \{6\}$, $\Gamma^+(4) = \{1\}$, $\Gamma^+(5) = \{4\}$, $\Gamma^+(6) = \{5\}$. Run BFS from 1 (table $d$, $\pi$), then give a shortest path from 1 to 6.

**Step 1: start.** $d[1] = 0$, $\pi[1] = -$, $F = (1)$. All others are white, with $d = \infty$.

**Step 2: dequeue 1.** Its successors 2 and 4 are white: $d = 1$, father 1. $F = (2, 4)$.

**Step 3: dequeue 2.** Successors 3 and 5 are white: $d = 2$, father 2. $F = (4, 3, 5)$.

**Step 4: dequeue 4.** Its successor 1 is already black: nothing. $F = (3, 5)$.

**Step 5: dequeue 3.** Successor 6 is white: $d[6] = 3$, father 3. $F = (5, 6)$.

**Step 6: dequeue 5, then 6.** Their successors 4 and 5 are already coloured. $F = \emptyset$, the end.

| | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| $d$ | 0 | 1 | 2 | 1 | 2 | 3 |
| $\pi$ | – | 1 | 2 | 1 | 2 | 3 |

**Step 7: the path.** $\pi[6] = 3$, $\pi[3] = 2$, $\pi[2] = 1$. So $1 \to 2 \to 3 \to 6$, length 3.

**Check the result.** The table is the one in the course correction. Each arc goes from level $k$ to a level at most $k + 1$, as it must in a BFS.

### Common mistakes

- **Writing the path in the order you climb it.** Climbing $\pi$ gives $g, e, b, s$. The path is the reverse: $s \to b \to e \to g$.
- **Changing $d$ or $\pi$ of a grey vertex.** A vertex gets its $d$ and its father once, when it turns grey. Later visits change nothing.
- **Using BFS on a graph with costs.** BFS counts arcs, not costs. With weights you need Dijkstra, which is not on this exam.
- **Forgetting the isolated vertices.** A vertex with no edge is a component by itself, and needs its own launch.
- **Calling an edge between levels 1 and 2 a problem.** Only an edge **inside** one level breaks the bipartite colouring.
- **Following an arc backwards in a directed BFS.** From $x$ you only go to $\Gamma^+(x)$. A vertex no path reaches keeps $d = \infty$.

### In one sentence

BFS gives $d$ (fewest arcs from $s$) and $\pi$ (the father), and these give shortest unweighted paths, puzzle solutions, connected components and the bipartite test.

## Learn (beginner)

### What you will be able to do

- Run a BFS by hand and fill the table $d$, $\pi$ with the queue $F$.
- Write a shortest path from $s$ to any vertex, and give its length.
- Turn a puzzle into a graph of states and find the fewest moves.
- Count the connected components of a graph.
- Say whether a graph is bipartite, and give the two sets.

### Step 1: the wave and the queue

BFS means **breadth-first search**: it explores the graph in width, level by level. Picture a stone dropped in water. The wave first touches the vertices at distance 1, then distance 2, and so on.

To do this, BFS keeps a **queue** $F$, like a line at the bakery. You add at the back and serve from the front. The vertex served first is the one that has waited longest.

Example: the queue is $(a, b)$ and you add $c$. It becomes $(a, b, c)$. The next one served is $a$.

<details><summary>Try it: the queue is (b, c, d). You serve one, then add e. What is the queue?</summary>

$(c, d, e)$. Serving takes $b$ from the front. Adding puts $e$ at the back.

</details>

### Step 2: filling the table

Every vertex starts **white** (not seen), with $d = \infty$. The start $s$ gets $d = 0$, turns grey, and enters the queue. Then repeat until the queue is empty:

1. Take the vertex $x$ at the front of the queue.
2. For each white neighbour $y$, in alphabetical order: $d[y] = d[x] + 1$, $\pi[y] = x$, colour it grey, add it at the back.
3. Colour $x$ black.

On the course graph, serving $s$ discovers $a$ and $b$ with $d = 1$ and father $s$. Serving $a$ then discovers $c$ and $d$ with $d = 2$ and father $a$.

<details><summary>Try it: when b is served, d is already grey. What do you write for d?</summary>

Nothing. $d$ already has $d[d] = 2$ and $\pi[d] = a$. Only white vertices are written.

</details>

### Step 3: reading a shortest path

$d[x]$ is how many steps the shortest path from $s$ to $x$ takes. $\pi[x]$ is the step just before $x$.

So you climb: from $g$ go to $\pi[g] = e$, then to $\pi[e] = b$, then to $\pi[b] = s$. You wrote $g, e, b, s$. Turn it around: the path is $s \to b \to e \to g$, three steps, and $d[g] = 3$ agrees.

<details><summary>Try it: π[c] = a and π[a] = s. What is the path from s to c?</summary>

$s \to a \to c$, two steps. Climb from $c$ to $a$ to $s$, then read it backwards.

</details>

### Step 4: a puzzle is a graph

Some puzzles ask for the fewest moves. Write each situation as a vertex, and draw an edge when one move goes from one situation to the other. Then the fewest moves is a shortest path, and BFS finds it.

With containers of 5 L and 3 L, the situation $(5, 0)$ means "5 litres in the big one, 0 in the small one". Pouring the big one into the small one gives $(2, 3)$. BFS from $(0, 0)$ reaches $(4, 3)$ at level 6: six operations.

<details><summary>Try it: list the situations one move away from (0, 0).</summary>

$(5, 0)$ (fill the big one) and $(0, 3)$ (fill the small one). Emptying or pouring changes nothing when both are empty.

</details>

### Step 5: counting the pieces

A graph can be in several pieces with no edge between them. Each piece is a **connected component**.

Run BFS from vertex 1. It colours exactly the piece that contains 1. If a white vertex is left, run BFS again from it. Count the runs: that is the number of pieces.

<details><summary>Try it: vertices 1 to 5, edges {1,2} and {3,4}. How many components?</summary>

Three: $\{1, 2\}$, $\{3, 4\}$ and $\{5\}$. Vertex 5 has no edge, so it is a piece on its own.

</details>

### Step 6: two colours

A graph is **bipartite** if you can paint every vertex red or blue so that each edge joins a red and a blue. Think of a dance with two groups, where each pair has one person from each group.

Run BFS and paint the even levels red and the odd levels blue. Then look for an edge whose two ends are on the **same** level. If there is none, the colouring works. If there is one, that edge joins two vertices of the same colour, and the graph is not bipartite.

<details><summary>Try it: a triangle 1, 2, 3. Bipartite?</summary>

No. BFS from 1 puts 2 and 3 on level 1, and the edge $\{2, 3\}$ is inside that level. Three vertices in a cycle can't alternate two colours.

</details>

### Exam recipe: run a BFS and fill the table

1. Write one column per vertex, rows $d$ and $\pi$. Put $d[s] = 0$, $\pi[s] = -$, $F = (s)$.
2. Dequeue the front vertex $x$.
3. For each **white** successor $y$ of $x$, in alphabetical order: $d[y] = d[x] + 1$, $\pi[y] = x$, enqueue $y$.
4. Write the queue after this step. Go back to step 2 until $F$ is empty.
5. A vertex never reached keeps $d = \infty$ and no father.

### Exam recipe: shortest path between two vertices

1. Run the BFS from $s$ (recipe above).
2. Start at $t$ and write $\pi[t]$, then its father, until you reach $s$.
3. Reverse the list. The length is $d[t]$.

### Exam recipe: connected components

1. Launch BFS from the smallest white vertex. Its reached vertices form one component.
2. Repeat from the next white vertex until none is left.
3. Answer: the list of components, and their number (the number of launches).

### Exam recipe: bipartite test

1. Run BFS from any vertex (one launch per component).
2. Look for an edge whose two ends have the same $d$.
3. None: bipartite, with sets "even $d$" and "odd $d$". One: not bipartite, and that edge closes an odd cycle.

### Exam-style exercise, solved slowly

**Task.** Undirected graph on $A$ to $H$ with edges $AB$, $AC$, $BD$, $CD$, $CE$, $DF$, $EG$, $FG$, $FH$. (1) Run BFS from $A$, with the table. (2) Give a shortest path from $A$ to $H$. (3) Is the graph bipartite?

```graph
A at 0 1
B at 1 0.3
C at 1 1.7
D at 2 0.3
E at 2 1.7
F at 3 0.3
G at 3 1.7
H at 4 0.3
A - B
A - C
B - D
C - D
C - E
D - F
E - G
F - G
F - H
```

**Step 1.** Start: $d[A] = 0$, $F = (A)$. Every other $d$ is $\infty$.

**Step 2.** Serve $A$. Its neighbours $B$ and $C$ are white: $d = 1$, father $A$. $F = (B, C)$.

**Step 3.** Serve $B$. Neighbour $D$ is white: $d[D] = 2$, $\pi[D] = B$. $F = (C, D)$. ($A$ is already black.)

**Step 4.** Serve $C$. $D$ is already grey, so skip it. $E$ is white: $d[E] = 2$, $\pi[E] = C$. $F = (D, E)$.

**Step 5.** Serve $D$. Its white neighbour is the vertex $F$: $d[F] = 3$, $\pi[F] = D$. Queue $(E, F)$. (Here the queue and the vertex share the letter F, so we write "queue".)

**Step 6.** Serve $E$. $G$ is white: $d[G] = 3$, $\pi[G] = E$. Queue $(F, G)$.

**Step 7.** Serve vertex $F$. $G$ is already grey. $H$ is white: $d[H] = 4$, $\pi[H] = F$. Queue $(G, H)$.

**Step 8.** Serve $G$, then $H$: nothing new. The queue is empty.

| | $A$ | $B$ | $C$ | $D$ | $E$ | $F$ | $G$ | $H$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $d$ | 0 | 1 | 1 | 2 | 2 | 3 | 3 | 4 |
| $\pi$ | – | $A$ | $A$ | $B$ | $C$ | $D$ | $E$ | $F$ |

**Step 9: the path.** Climb from $H$: $F$, $D$, $B$, $A$. Reverse it: $A \to B \to D \to F \to H$, length $d[H] = 4$.

**Step 10: bipartite?** Look for an edge inside one level. Level 3 is $\{F, G\}$, and $FG$ is an edge. So the graph is **not bipartite**. The odd cycle is $C, D, F, G, E$ (5 edges).

### Remember this

- BFS uses a queue: first in, first out.
- Only white vertices get a $d$ and a father, and only once.
- Shortest path: climb $\pi$ from the target, then reverse.
- Number of BFS launches = number of connected components.
- Bipartite $\iff$ no edge joins two vertices of the same level.

## Key points

- BFS from $s$ gives $d[x]$, the fewest arcs from $s$ to $x$, and $\pi[x]$, the father of $x$.
- The exam table has one column per vertex, rows $d$ and $\pi$, and the queue $F$ after each step.
- A shortest unweighted path is read by climbing $\pi$ from the target, then reversing.
- A puzzle with "fewest moves" is a shortest path in the graph of states: ferryman 7 crossings, containers 6 operations.
- Each BFS launch from a white vertex gives one connected component; the number of launches is the number of components.
- Colour even and odd levels: the graph is bipartite exactly when no edge stays inside one level.

## Cards

Q: What do $d[x]$ and $\pi[x]$ mean after a BFS from $s$?
A: $d[x]$ is the number of arcs on a shortest path from $s$ to $x$. $\pi[x]$ is the vertex that discovered $x$, its father in the BFS tree.

Q: How do you write a shortest path from $s$ to $t$ from a BFS table?
A: Climb the fathers from $t$ ($\pi[t]$, then its father...) until $s$, then reverse the list. Its length is $d[t]$.

Q: How does BFS count the connected components?
A: Launch BFS from a white vertex, then again from each vertex still white. The number of launches is the number of components.

Q: How does BFS test whether a graph is bipartite?
A: Colour even levels one way and odd levels the other. The graph is bipartite exactly when no edge joins two vertices of the same level.

Q: Ferryman, wolf, goat, cabbage: how does BFS solve it, and in how many crossings?
A: Each safe state of the start bank is a vertex, each crossing an edge. BFS from PLCX reaches the empty bank at level 7: 7 crossings.

Q: Why does BFS give shortest paths only when there are no weights?
A: It counts arcs, not costs. With costs, a path with more arcs can be cheaper.

Q: In a directed BFS, a vertex keeps $d = \infty$. What does it mean?
A: No path goes from $s$ to it, following the arrows.

Q: Why can't a grey vertex get a new father?
A: It was first reached at the smallest possible level. A later visit comes from the same level or a deeper one, so it can't be shorter.

## Quiz

### After a BFS, $\pi[g] = e$, $\pi[e] = b$ and $\pi[b] = s$. What is the shortest path from $s$ to $g$?
- [ ] $g \to e \to b \to s$
- [x] $s \to b \to e \to g$
- [ ] $s \to e \to b \to g$
> Climb the fathers from $g$, then reverse the list.

### A graph has 9 vertices. BFS has to be launched 3 times to colour every vertex. What can you say?
- [ ] It has 3 vertices of degree 0
- [x] It has 3 connected components
- [ ] It has a cycle of length 3
> Each launch colours one whole component.

### BFS from 1 gives levels $\{1\}$, $\{2, 3\}$, $\{4\}$, and $\{2, 3\}$ is an edge. Is the graph bipartite?
- [ ] Yes, because there are only 3 levels
- [x] No, because an edge joins two vertices of the same level
- [ ] We can't tell without a DFS
> An edge inside a level closes an odd cycle (here the triangle 1, 2, 3).

### Containers of 5 L and 3 L, from $(0, 0)$. BFS first reaches a state with 4 litres at level 6. What does this prove?
- [ ] There is exactly one way to get 4 litres
- [x] 6 operations is the minimum
- [ ] 6 operations is the maximum
> BFS lists every state reachable in 5 moves or fewer before level 6, and none holds 4 litres.

### Why is BFS not enough for the cheapest route on a road map with distances?
- [x] It minimises the number of roads, not the total distance
- [ ] It only works on directed graphs
- [ ] It can visit a vertex twice
> BFS counts arcs. With weights you need a weighted method (Dijkstra), which is not on this exam.

## Practice

1. Course graph from the components slide, plus the edge $\{4, 7\}$. Edges: $\{1,2\}$, $\{1,3\}$, $\{2,3\}$, $\{2,4\}$, $\{4,7\}$, $\{5,6\}$, $\{7,8\}$, $\{7,9\}$, $\{8,9\}$. (1) Run BFS from 1 with the table. (2) How many connected components?
   <details><summary>Solution</summary>

   **1.** Serve 1: discover 2, 3 ($d = 1$), $F = (2, 3)$. Serve 2: discover 4 ($d = 2$), $F = (3, 4)$. Serve 3: nothing. Serve 4: discover 7 ($d = 3$), $F = (7)$. Serve 7: discover 8, 9 ($d = 4$). Serve 8, then 9: nothing.

   | | 1 | 2 | 3 | 4 | 7 | 8 | 9 | 5 | 6 |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | $d$ | 0 | 1 | 1 | 2 | 3 | 4 | 4 | $\infty$ | $\infty$ |
   | $\pi$ | – | 1 | 1 | 2 | 4 | 7 | 7 | – | – |

   **2.** 5 and 6 are still white, so launch again from 5: it reaches $\{5, 6\}$. Two launches, so **two components**: $\{1, 2, 3, 4, 7, 8, 9\}$ and $\{5, 6\}$.

   </details>

2. Directed graph: $\Gamma^+(1) = \{2, 3\}$, $\Gamma^+(2) = \{4\}$, $\Gamma^+(3) = \{4\}$, $\Gamma^+(4) = \{5\}$, $\Gamma^+(5) = \emptyset$, $\Gamma^+(6) = \{1\}$. Run BFS from 1, give a shortest path to 5, and say what happens to 6.
   <details><summary>Solution</summary>

   Serve 1: discover 2, 3 ($d = 1$). Serve 2: discover 4 ($d = 2$, father 2). Serve 3: 4 is grey, skip it. Serve 4: discover 5 ($d = 3$). Serve 5: nothing.

   | | 1 | 2 | 3 | 4 | 5 | 6 |
   | --- | --- | --- | --- | --- | --- | --- |
   | $d$ | 0 | 1 | 1 | 2 | 3 | $\infty$ |
   | $\pi$ | – | 1 | 1 | 2 | 4 | – |

   Path: climb $5, 4, 2, 1$, so $1 \to 2 \to 4 \to 5$, length 3. Vertex 6 keeps $d = \infty$: the arc goes from 6 to 1, and BFS only follows arcs forwards, so no path goes from 1 to 6.

   </details>

3. Is the cycle $C_6$ (1–2–3–4–5–6–1) plus the edge $\{1, 3\}$ bipartite? Use BFS from 1.
   <details><summary>Solution</summary>

   Levels: 0 $\{1\}$, 1 $\{2, 3, 6\}$, 2 $\{4, 5\}$. The edge $\{2, 3\}$ is inside level 1 (and $\{4, 5\}$ inside level 2). So it is **not bipartite**. The odd cycle is the triangle 1, 2, 3.

   </details>

4. Containers of 4 L and 3 L, starting empty. What is the fewest number of operations to have exactly 2 litres in one container? Give the operations.
   <details><summary>Solution</summary>

   BFS on the states $(a, b)$, $a$ for the 4 L:

   | Level | States reached for the first time |
   | --- | --- |
   | 0 | $(0, 0)$ |
   | 1 | $(4, 0)$, $(0, 3)$ |
   | 2 | $(4, 3)$, $(1, 3)$, $(3, 0)$ |
   | 3 | $(1, 0)$, $(3, 3)$ |
   | 4 | $(0, 1)$, $(4, 2)$ |

   $(4, 2)$ appears at level 4: **4 operations**. Fill the 3 L $(0, 3)$, pour it into the 4 L $(3, 0)$, fill the 3 L $(3, 3)$, top up the 4 L $(4, 2)$. The 3 L then holds 2 litres.

   </details>

5. Ferryman puzzle: write the 8 states of one shortest solution, from PLCX to $\emptyset$ (the start bank each time).
   <details><summary>Solution</summary>

   PLCX, LX (goat across), PLX (back alone), L (cabbage across), PLC (goat back), C (wolf across), PC (back alone), $\emptyset$ (goat across). That is 7 crossings. The other shortest solution takes the wolf first: PLX, X, PCX, C.

   </details>

6. Exam style. Undirected graph with edges $\{a,b\}$, $\{a,d\}$, $\{b,c\}$, $\{b,e\}$, $\{c,f\}$, $\{d,e\}$, $\{e,f\}$, $\{g,h\}$. (1) BFS from $a$ with the table and queue. (2) A shortest path from $a$ to $f$. (3) The connected components. (4) Is the graph bipartite?
   <details><summary>Solution</summary>

   **1.** Serve $a$: discover $b$, $d$ ($d = 1$), $F = (b, d)$. Serve $b$: discover $c$, $e$ ($d = 2$, father $b$), $F = (d, c, e)$. Serve $d$: $e$ is grey. $F = (c, e)$. Serve $c$: discover $f$ ($d = 3$, father $c$), $F = (e, f)$. Serve $e$: $f$ is grey. Serve $f$: nothing.

   | | $a$ | $b$ | $c$ | $d$ | $e$ | $f$ | $g$ | $h$ |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | $d$ | 0 | 1 | 2 | 1 | 2 | 3 | $\infty$ | $\infty$ |
   | $\pi$ | – | $a$ | $b$ | $a$ | $b$ | $c$ | – | – |

   **2.** Climb $f, c, b, a$: the path is $a \to b \to c \to f$, length 3.

   **3.** A second launch from $g$ reaches $h$. Two components: $\{a, b, c, d, e, f\}$ and $\{g, h\}$.

   **4.** Levels in the first component: 0 $\{a\}$, 1 $\{b, d\}$, 2 $\{c, e\}$, 3 $\{f\}$. No edge stays inside a level ($bd$ and $ce$ are not edges). The second component is one edge. So it is **bipartite**: $\{a, c, e, g\}$ and $\{b, d, f, h\}$.

   </details>
