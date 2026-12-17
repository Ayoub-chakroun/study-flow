---
id: spanning-tree
title: Trees and minimum spanning tree
lang: en
minutes: 25
tags: [graphs, trees, kruskal, prim]
prereqs: [graph-basics]
---

## Learn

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

### Common mistakes

- Taking an edge that closes a cycle.
- Confusing the MST with the shortest path tree. The MST minimises total weight, not distances from a source.

## Learn (beginner)

### What is a tree?

Picture a family tree or a folder structure. Everything is connected, and there are no loops. If you could walk in a circle, it would not be a tree.

Because there are no loops, six towns need exactly five roads to be connected. One less would leave a town alone. One more would make a loop.

### The cable problem

You must link six villages with the cheapest cables. You do not need every road. You need just enough roads to connect everyone, at the lowest total cost. That is the minimum spanning tree.

### Kruskal: shop for the cheapest first

Sort all roads from cheapest to most expensive. Walk down the list. Build a road if it joins two places that are not yet connected. Skip it if the two places are already connected, because it would only make a loop.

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


### Prim: grow from one village

Start at one village. Look at all roads leaving your connected group. Build the cheapest one. Your group grows by one village. Repeat.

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


### Do they agree?

Yes. Both give a tree of total weight 33 in the example. They may pick edges in a different order, and they may choose different edges when two weights tie. The total is the same.

### Mistakes students make

- Counting edges wrongly. A tree on $n$ vertices has $n - 1$ edges.
- Taking C-D (11) after the cheaper roads already connect C and D.

### Check yourself

How many edges does a tree with $n$ vertices have?

<details><summary>Answer</summary>

$n - 1$.

</details>

### In one sentence

Build the cheapest roads that do not make a loop until everything is connected.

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

2. A connected graph has 10 vertices. How many edges must you remove from a cycle-rich version to get a spanning tree?
   <details><summary>Solution</summary>

   Remove edges until 9 remain, as long as the graph stays connected. If it has $m$ edges, remove $m - 9$.

   </details>
