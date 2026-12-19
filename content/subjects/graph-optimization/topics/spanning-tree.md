---
id: spanning-tree
title: Trees and minimum spanning tree
lang: en
minutes: 25
tags: [graphs, trees, kruskal, prim]
prereqs: [graph-basics]
---

## Learn

**Not on the January 2027 exam.** The list announced in class on 19 December leaves out trees and Kruskal. Keep this lesson for later, or skip it until the exam is over.

You must link every site of a network, and each possible link has a cost. The cheapest way never contains a cycle, so the answer is a tree. This lesson defines trees, then finds the cheapest spanning tree with two algorithms, Kruskal and Prim.

The course plan puts this in Part II, chapter 2 ("arbres, Kruskal"). The slides of that chapter were not among the course files used for this app. So the lesson follows the standard versions of both algorithms: check the details with your class notes.

### Trees

A **tree** is a connected graph with no cycle. For a tree with $n$ vertices:

- it has exactly $n - 1$ edges;
- there is exactly one chain between any two vertices;
- removing any edge disconnects it, and adding any edge creates a cycle.

A **spanning tree** of a connected graph $G$ is a tree that uses all the vertices of $G$ and only edges of $G$.

### Minimum spanning tree (MST)

In a weighted graph, the MST is a spanning tree with the smallest total weight. Typical use: connect all sites with the cheapest network of cables.

### Kruskal's algorithm

1. Sort the edges by increasing weight.
2. Go through them. Take an edge if it does **not** create a cycle. Otherwise skip it.
3. Stop when $n - 1$ edges are taken.

### Prim's algorithm

1. Start from any vertex.
2. Repeatedly add the cheapest edge that joins the tree to a vertex outside it.
3. Stop when all vertices are in the tree.

<details><summary>Check yourself: Kruskal has taken 4 edges on a graph with 5 vertices. What does it do next?</summary>

It stops. A spanning tree on 5 vertices has $5 - 1 = 4$ edges, so the tree is complete, even if edges remain in the list.

</details>

### Worked example

Use the same graph as for Dijkstra: A-B 7, A-C 9, A-F 14, B-C 10, B-D 15, C-D 11, C-F 2, D-E 6, E-F 9.

**Kruskal**, edges sorted by weight:

| Edge | Weight | Decision |
| --- | --- | --- |
| C-F | 2 | take |
| D-E | 6 | take |
| A-B | 7 | take |
| A-C | 9 | take |
| E-F | 9 | take (joins two groups) |
| B-C | 10 | skip (cycle) |
| C-D | 11 | skip (cycle) |
| A-F | 14 | skip (cycle) |
| B-D | 15 | skip (cycle) |

Five edges are taken for six vertices. The total weight is $2 + 6 + 7 + 9 + 9 = 33$.

```graph
A at 0 1
B at 1 0
C at 1.2 1.3
D at 2.6 0.3
E at 3.2 1.4
F at 2 2.2
A - B 7
A - C 9
A - F 14
B - C 10
B - D 15
C - D 11
C - F 2
D - E 6
E - F 9
step: Sort the edges: C-F 2, D-E 6, A-B 7, A-C 9, E-F 9, B-C 10, C-D 11, A-F 14, B-D 15. Nothing is taken yet.
step: **C-F (2)**: C and F are in different groups. Take it.
done C-F C F
step: **D-E (6)**: take it. Two groups now: {C, F} and {D, E}.
done D-E D E
step: **A-B (7)**: take it. A third group {A, B}.
done A-B A B
step: **A-C (9)**: A and C are in different groups. Take it: {A, B, C, F}.
done A-C
step: **E-F (9)**: joins {A, B, C, F} and {D, E}. Take it. That's 5 edges for 6 vertices ($n - 1$): stop.
done E-F
step: The other edges would close a cycle: both ends are already in the tree. Total $2 + 6 + 7 + 9 + 9 = 33$.
bad B-C C-D A-F B-D
```


**Prim** from A gives the same tree: A-B (7), A-C (9), C-F (2), F-E (9), E-D (6). Total 33.

```graph
A at 0 1
B at 1 0
C at 1.2 1.3
D at 2.6 0.3
E at 3.2 1.4
F at 2 2.2
A - B 7
A - C 9
A - F 14
B - C 10
B - D 15
C - D 11
C - F 2
D - E 6
E - F 9
step: **Prim from A.** A is in the tree. The grey edges leave the tree: A-B 7, A-C 9, A-F 14.
done A
seen A-B A-C A-F
step: Take the cheapest grey edge, **A-B (7)**. B joins, and B-C, B-D become candidates.
done B A-B
seen B-C B-D
step: Cheapest leaving edge: **A-C (9)**. C joins. B-C now has both ends inside: it's out.
done C A-C
dim B-C
seen C-D C-F
step: **C-F (2)**. F joins. A-F is out, E-F becomes a candidate.
done F C-F
dim A-F
seen E-F
step: **E-F (9)**, cheaper than C-D (11) and B-D (15). E joins.
done E E-F
seen D-E
step: **D-E (6)**. D joins: every vertex is in. Same tree as Kruskal, total 33.
done D D-E
dim C-D B-D
```


When several edges have the same weight, the MST may not be unique, but its weight is.

<details><summary>Check yourself: in Prim from A, why is B-C (10) never taken?</summary>

When C joins the tree, B is already in it. B-C then has both ends inside the tree, so it would close a cycle.

</details>

### Common mistakes

- **Taking an edge that closes a cycle.** Before taking an edge, check that its two ends are in different groups.
- **Forgetting to sort the edges first.** Kruskal only works if you go through the edges from the cheapest.
- **Going on after $n - 1$ edges.** The tree is complete at $n - 1$ edges. Any further edge closes a cycle.
- **Confusing the MST with the shortest path tree.** The MST minimises the total weight, not the distances from a source.

### In one sentence

Kruskal adds the cheapest edges that close no cycle, and Prim grows one tree by its cheapest leaving edge, until $n - 1$ edges link the $n$ vertices.

## Learn (beginner)

**Not on the January 2027 exam.** The list announced in class on 19 December leaves out trees and Kruskal. Keep this lesson for later, or skip it until the exam is over.

### What you will be able to do

- Say what a tree is and how many edges it has.
- Run Kruskal with a clear table: take, or skip because of a cycle.
- Run Prim from a given vertex.
- Give the weight of the minimum spanning tree and check it.

### Step 1: what is a tree?

A **tree** is a graph in one piece (connected) with **no cycle**. Think of a family tree, or of roads where you can never drive in a loop.

A tree with $n$ vertices always has $n - 1$ edges. Remove one edge and it falls into two pieces. Add one edge and a cycle appears. Between two vertices there is exactly one chain.

<details><summary>Try it: a tree has 8 vertices. How many edges does it have?</summary>

$8 - 1 = 7$ edges.

</details>

### Step 2: the cable problem

Some villages must all be linked by cable. Each possible cable has a price. You want every village reached, for the smallest total price.

You never need a cycle: in a cycle you can drop the most expensive cable and everyone stays linked. So the answer is a tree that touches every village. This is a **minimum spanning tree** (MST).

<details><summary>Try it: 5 villages must be linked. How many cables does the cheapest network use?</summary>

4. The network is a tree on 5 vertices, so it has $5 - 1 = 4$ edges.

</details>

### Step 3: Kruskal, cheapest edge first

1. Sort all edges from the cheapest to the most expensive.
2. Go down the list. Take an edge if its two ends are in **different groups**. If they are already in the same group, the edge would close a cycle: skip it.
3. Stop when you have $n - 1$ edges.

To see the groups, write each vertex with a group name. At the start every vertex is its own group. Taking an edge merges two groups.

<details><summary>Try it: groups are {A, B, C} and {D, E}. Can you take B-C? And C-D?</summary>

B-C: no, B and C are already in the same group, so it would close a cycle. C-D: yes, it joins the two groups.

</details>

### Step 4: Prim, grow from one vertex

1. Start from the given vertex. It is the tree.
2. Look at every edge with **one end in the tree and one end outside**. Take the cheapest.
3. The new vertex joins the tree. Repeat until every vertex is in.

Kruskal builds several pieces that meet at the end. Prim grows one piece. Both give a tree of the same, smallest weight.

<details><summary>Try it: the tree is {A}. Edges A-B 7, A-C 9, A-F 14. Which edge does Prim take?</summary>

A-B, with 7, the cheapest edge leaving the tree.

</details>

### Step 5: two traps

- **Ties.** When two edges have the same weight, take either one. The tree may change, but its total weight does not.
- **MST is not shortest paths.** The MST makes the total cheap. It does not give the shortest route from one vertex to another. For that, use Dijkstra.

<details><summary>Try it: in an MST, is the chain from A to E always the shortest path from A to E?</summary>

No. The MST only minimises the sum of all its edges. A route outside the tree can be shorter between two given vertices.

</details>

### Exam recipe: Kruskal

1. List the edges sorted by weight in a table: edge, weight, decision.
2. For each edge write "take" or "skip (cycle)". Next to "take", write the new group.
3. Stop at $n - 1$ edges, even if edges remain.
4. Give the tree edges and the total weight.

### Exam recipe: Prim

1. Start from the vertex the question gives.
2. Each line: vertices in the tree, candidate edges, the one you take.
3. An edge with both ends in the tree is no longer a candidate.
4. Stop when every vertex is in. Give the edges and the total, and check you have $n - 1$ edges.

### Exam-style exercise, solved slowly

**Exercise.** Graph on vertices 1 to 6 with edges 1-2 (4), 1-3 (3), 2-3 (2), 2-4 (5), 3-4 (7), 3-5 (6), 4-5 (1), 4-6 (8), 5-6 (9).

1. How many edges does a spanning tree have?
2. Find a minimum spanning tree with Kruskal. Give its weight.
3. Run Prim from vertex 1 and check that you get the same weight.

**1. Number of edges.** 6 vertices, so $6 - 1 = 5$ edges.

**2. Kruskal.** Sorted: 4-5 (1), 2-3 (2), 1-3 (3), 1-2 (4), 2-4 (5), 3-5 (6), 3-4 (7), 4-6 (8), 5-6 (9). Use Next to follow each decision.

```graph
1 at 0 1
2 at 1.2 0
3 at 1.2 2
4 at 2.6 0
5 at 2.6 2
6 at 3.9 1
1 - 2 4
1 - 3 3
2 - 3 2
2 - 4 5
3 - 4 7
3 - 5 6
4 - 5 1
4 - 6 8
5 - 6 9
step: Every vertex starts in its own group. Nothing is taken yet.
step: **4-5 (1)**: different groups. Take it. Group {4, 5}.
done 4-5 4 5
step: **2-3 (2)**: take it. Group {2, 3}.
done 2-3 2 3
step: **1-3 (3)**: 1 is alone, 3 is in {2, 3}. Take it. Group {1, 2, 3}.
done 1-3 1
step: **1-2 (4)**: 1 and 2 are both in {1, 2, 3}. It would close the cycle 1, 2, 3. Skip.
bad 1-2
step: **2-4 (5)**: joins {1, 2, 3} and {4, 5}. Take it. Group {1, 2, 3, 4, 5}.
done 2-4
step: **3-5 (6)** and **3-4 (7)**: both ends already in the same group. Skip both.
bad 3-5 3-4
step: **4-6 (8)**: 6 is still alone. Take it. That makes 5 edges: stop. 5-6 (9) is never needed.
done 4-6 6
```

| Edge | Weight | Decision |
| --- | --- | --- |
| 4-5 | 1 | take, {4, 5} |
| 2-3 | 2 | take, {2, 3} |
| 1-3 | 3 | take, {1, 2, 3} |
| 1-2 | 4 | skip (cycle 1, 2, 3) |
| 2-4 | 5 | take, {1, 2, 3, 4, 5} |
| 3-5 | 6 | skip (cycle) |
| 3-4 | 7 | skip (cycle) |
| 4-6 | 8 | take, all 6 vertices: stop |

Tree: 4-5, 2-3, 1-3, 2-4, 4-6. Weight $1 + 2 + 3 + 5 + 8 = 19$.

**3. Prim from 1.**

| In the tree | Candidate edges | Taken |
| --- | --- | --- |
| 1 | 1-2 (4), 1-3 (3) | 1-3 (3) |
| 1, 3 | 1-2 (4), 2-3 (2), 3-4 (7), 3-5 (6) | 2-3 (2) |
| 1, 2, 3 | 2-4 (5), 3-4 (7), 3-5 (6) | 2-4 (5) |
| 1, 2, 3, 4 | 3-5 (6), 4-5 (1), 4-6 (8) | 4-5 (1) |
| 1, 2, 3, 4, 5 | 4-6 (8), 5-6 (9) | 4-6 (8) |

Why 1-2 disappears in line 3: once 2 is in the tree, both its ends are inside, so it would close a cycle. Same for 3-4 and 3-5 later.

Weight $3 + 2 + 5 + 1 + 8 = 19$, the same as Kruskal. Here the two trees are even identical.

### Remember this

- A tree on $n$ vertices has $n - 1$ edges and no cycle.
- Kruskal: cheapest edge first, skip any edge whose ends are in the same group.
- Prim: from one vertex, always the cheapest edge leaving the tree.
- Stop at $n - 1$ edges.
- Ties can change the tree, never its weight. The MST does not give shortest paths.

## Key points

- A tree is connected and has no cycle. It has $n - 1$ edges.
- A spanning tree covers all vertices of the graph.
- The MST is the spanning tree of smallest total weight.
- Kruskal: sort the edges, skip those that make a cycle.
- Prim: grow one tree, always adding the cheapest edge leaving it.
- Example total weight: 33.

## Cards

Q: What is a tree?
A: A connected graph with no cycle.

Q: How many edges does a tree with $n$ vertices have?
A: $n - 1$.

Q: What is a spanning tree?
A: A tree that contains all the vertices of the graph, using edges of the graph.

Q: What is a minimum spanning tree?
A: A spanning tree with the smallest possible total weight.

Q: Kruskal in one line?
A: Sort edges by weight and take each edge that does not create a cycle.

Q: Prim in one line?
A: Grow a tree from a start vertex by adding the cheapest edge that leaves it.

Q: Is the MST always unique?
A: No, ties can give several MSTs, but they all have the same weight.

Q: MST weight of the example graph?
A: 33.

Q: In Kruskal, how do you see that an edge would close a cycle?
A: Its two ends are already in the same group.

## Quiz

### How many edges does a spanning tree of 6 vertices have?
- [ ] 6
- [x] 5
- [ ] 7
> A tree on $n$ vertices has $n - 1$ edges.

### In Kruskal, why is edge B-C (10) skipped?
- [ ] It is too heavy
- [x] It would create a cycle
- [ ] It is not sorted
> B and C are already connected through A.

### Which algorithm grows a single tree from a start vertex?
- [ ] Kruskal
- [x] Prim
- [ ] Dijkstra
> Prim adds the cheapest edge that leaves the current tree.

### Does the MST give shortest paths from A?
- [ ] Always
- [x] Not necessarily
- [ ] Never
> The MST minimises total weight, not the distance from one vertex.

## Practice

1. Find the MST of a triangle with edges AB = 1, BC = 2 and AC = 3.
   <details><summary>Solution</summary>

   Take AB (1) and BC (2). AC (3) would close a cycle. The total weight is 3.

   </details>

2. A connected graph has 10 vertices and $m$ edges. How many edges must you remove to get a spanning tree?
   <details><summary>Solution</summary>

   A spanning tree on 10 vertices has 9 edges, so remove $m - 9$ edges. Remove only edges that lie on a cycle, so the graph stays connected.

   </details>

3. Exam style. Seven sites A to G must be linked. The possible cables and their costs are A-B 4, A-C 2, B-C 5, B-D 10, C-D 3, C-E 8, D-E 6, D-F 7, E-F 1, E-G 9, F-G 5. (1) How many cables does the cheapest network use? (2) Find it with Kruskal and give its cost. (3) Check with Prim from A.
   <details><summary>Solution</summary>

   **1.** 7 sites, so a spanning tree has $7 - 1 = 6$ cables.

   **2. Kruskal.** Sorted: E-F 1, A-C 2, C-D 3, A-B 4, B-C 5, F-G 5, D-E 6, D-F 7, C-E 8, E-G 9, B-D 10.

   | Edge | Weight | Decision |
   | --- | --- | --- |
   | E-F | 1 | take, {E, F} |
   | A-C | 2 | take, {A, C} |
   | C-D | 3 | take, {A, C, D} |
   | A-B | 4 | take, {A, B, C, D} |
   | B-C | 5 | skip, B and C are in the same group |
   | F-G | 5 | take, {E, F, G} |
   | D-E | 6 | take, all 7 sites: 6 edges, stop |

   B-C and F-G tie at 5, and the order between them does not matter: B-C is skipped either way. Cost: $1 + 2 + 3 + 4 + 5 + 6 = 21$.

   **3. Prim from A.**

   | In the tree | Cheapest leaving edge |
   | --- | --- |
   | A | A-C 2 (beats A-B 4) |
   | A, C | C-D 3 (beats A-B 4, B-C 5, C-E 8) |
   | A, C, D | A-B 4 (beats D-E 6, D-F 7, C-E 8, B-D 10) |
   | A, B, C, D | D-E 6 (beats D-F 7, C-E 8) |
   | A, B, C, D, E | E-F 1 (beats D-F 7, E-G 9) |
   | A to F | F-G 5 (beats E-G 9) |

   Same 6 edges, same cost 21. All other spanning trees cost more, so here the MST is unique.

   </details>

4. Four vertices form a square: A-B 1, B-C 1, C-D 1, D-A 1. How many minimum spanning trees are there, and what is their weight?
   <details><summary>Solution</summary>

   A spanning tree has 3 edges. Any 3 of the 4 sides form a chain through all four vertices, with no cycle. So there are 4 minimum spanning trees, one per side left out. They all weigh $1 + 1 + 1 = 3$. Ties can change the tree, never its weight.

   </details>
