---
id: shortest-path
title: Shortest paths (Dijkstra)
lang: en
minutes: 25
tags: [graphs, shortest-path, dijkstra]
prereqs: [graph-basics]
---

## Learn

In a weighted graph the **shortest path** from a source $s$ to a vertex $v$ is the path with the smallest total weight. The weights are costs, distances or times.

### Dijkstra's algorithm

It works when all weights are **non-negative**. It gives the shortest path from one source to all other vertices.

1. Set $d(s) = 0$ and $d(v) = \infty$ for the others. No vertex is fixed.
2. Take the unfixed vertex $u$ with the smallest $d(u)$ and **fix** it. Its distance is final.
3. For each unfixed neighbour $v$ of $u$: if $d(u) + w(u,v) < d(v)$, set $d(v) = d(u) + w(u,v)$ and remember $u$ as its predecessor.
4. Repeat from step 2 until all vertices are fixed.

Follow the predecessors back from $v$ to $s$ to read the path.

### Worked example

Vertices A to F with weighted edges:

| Edge | Weight |
| --- | --- |
| A-B | 7 |
| A-C | 9 |
| A-F | 14 |
| B-C | 10 |
| B-D | 15 |
| C-D | 11 |
| C-F | 2 |
| D-E | 6 |
| E-F | 9 |

Start from A.

| Step | Fixed vertex | Distances after the step |
| --- | --- | --- |
| 1 | A (0) | B = 7, C = 9, F = 14 |
| 2 | B (7) | D = 22 |
| 3 | C (9) | D = 20, F = 11 |
| 4 | F (11) | E = 20 |
| 5 | D (20) | no change |
| 6 | E (20) | no change |

The distances from A are: B = 7, C = 9, F = 11, D = 20, E = 20. The path to E is A, C, F, E, with $9 + 2 + 9 = 20$. The direct edge A-F (14) is worse than A, C, F (11).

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
note A 0
note B ∞
note C ∞
note D ∞
note E ∞
note F ∞
step: Start from A: $d(A) = 0$, every other vertex is at $\infty$. The number next to a vertex is its best distance so far.
focus A
step: **Fix A** (0). Its neighbours get B = 0 + 7 = 7, C = 9, F = 14.
done A
note B 7
note C 9
note F 14
step: **Fix B** (7), the smallest unfixed. Through B, D = 7 + 15 = 22. C would get 17, worse than 9: no change.
done B A-B
note D 22
step: **Fix C** (9). D = 9 + 11 = 20 beats 22, and F = 9 + 2 = 11 beats 14.
done C A-C
note D 20
note F 11
step: **Fix F** (11). E = 11 + 9 = 20.
done F C-F
note E 20
step: **Fix D** (20). E would get 26, worse than 20: no change.
done D C-D
step: **Fix E** (20). Every vertex is fixed. The blue lines are the shortest paths from A; to E it's A, C, F, E.
done E E-F
```

### Cost

With a simple array, Dijkstra takes $O(n^2)$ time. With a priority queue it takes $O((n + m)\log n)$.

### Negative weights

Dijkstra fails with negative weights, because a fixed vertex could later be improved. Use the Bellman-Ford algorithm instead.

### Common mistakes

- Fixing a vertex that is not the smallest unfixed one.
- Forgetting to update a neighbour that already has a larger distance.

## Learn (beginner)

### The problem

You are in town A and want to reach every other town as cheaply as possible. Roads have lengths. Which route is shortest to each town?

### The idea: spreading ripples

Throw a stone in a pond at A. The ripple reaches the nearest town first, then the next nearest, and so on. Dijkstra copies that order.

### How to do it by hand

Keep a list with every town and a number: the best distance found so far. At the start A is 0 and all others are $\infty$.

1. Pick the unfinished town with the smallest number. Circle it. Its number is now final.
2. Look at its neighbours. For each one, try the route through the circled town: circled distance plus road length.
3. If this is smaller than the neighbour's number, replace it.
4. Repeat until every town is circled.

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
note A 0
note B ∞
note C ∞
note D ∞
note E ∞
note F ∞
step: Start from A: $d(A) = 0$, every other vertex is at $\infty$. The number next to a vertex is its best distance so far.
focus A
step: **Fix A** (0). Its neighbours get B = 0 + 7 = 7, C = 9, F = 14.
done A
note B 7
note C 9
note F 14
step: **Fix B** (7), the smallest unfixed. Through B, D = 7 + 15 = 22. C would get 17, worse than 9: no change.
done B A-B
note D 22
step: **Fix C** (9). D = 9 + 11 = 20 beats 22, and F = 9 + 2 = 11 beats 14.
done C A-C
note D 20
note F 11
step: **Fix F** (11). E = 11 + 9 = 20.
done F C-F
note E 20
step: **Fix D** (20). E would get 26, worse than 20: no change.
done D C-D
step: **Fix E** (20). Every vertex is fixed. The blue lines are the shortest paths from A; to E it's A, C, F, E.
done E E-F
```


### A small check

After circling A, the neighbours show B = 7, C = 9 and F = 14. The smallest unfinished is B, so we circle B next. Later, circling C gives F = 9 + 2 = 11, which beats 14, so we replace it.

### Why circled means final

No other route can be shorter. Every other unfinished town is already at least as far away, and all roads have non-negative lengths. A detour cannot make things shorter.

### Mistakes students make

- Adding up the road lengths wrongly.
- Using the algorithm with a negative road length.

### Check yourself

What condition does Dijkstra need?

<details><summary>Answer</summary>

All weights must be non-negative.

</details>

### In one sentence

Always finish the closest unfinished town, then update its neighbours, until every town is finished.

## Key points

- Dijkstra gives shortest paths from one source, with non-negative weights.
- Fix the unfixed vertex with the smallest distance.
- Relax its neighbours: $d(v) = \min(d(v),\ d(u) + w(u,v))$.
- Keep predecessors to rebuild the paths.
- Complexity $O(n^2)$, or $O((n+m)\log n)$ with a priority queue.
- Negative weights need Bellman-Ford.
- Example: from A, $d(E) = 20$ through A, C, F, E.

## Cards

Q: What does Dijkstra compute?
A: The shortest paths from one source vertex to all the others.

Q: What condition does Dijkstra need?
A: All weights must be non-negative.

Q: Which vertex is fixed at each step?
A: The unfixed vertex with the smallest current distance.

Q: What is relaxing an edge?
A: Setting $d(v) = \min(d(v),\ d(u) + w(u,v))$.

Q: How do you recover the path itself?
A: Follow the predecessor links back from the target to the source.

Q: Complexity with a simple array?
A: $O(n^2)$.

Q: Which algorithm handles negative weights?
A: Bellman-Ford.

Q: Shortest distance A to E in the example?
A: 20, through A, C, F, E.

## Quiz

### What are the initial distances in Dijkstra?
- [ ] All 0
- [x] 0 for the source, $\infty$ for the others
- [ ] The edge weights
> Nothing is known yet except the source itself.

### In the example, what is $d(F)$ at the end?
- [ ] 14
- [x] 11
- [ ] 9
> The route A, C, F costs $9 + 2 = 11$, better than the direct edge of 14.

### Why does Dijkstra fail with a negative weight?
- [x] A fixed vertex might still be improved later
- [ ] It runs forever
- [ ] It needs a directed graph
> The proof that a fixed distance is final needs non-negative weights.

### Which vertex is fixed second in the example?
- [ ] C
- [x] B
- [ ] F
> After A, the smallest distance is B with 7.

## Practice

1. Using the example graph, give $d(D)$ and the path.
   <details><summary>Solution</summary>

   $d(D) = 20$ by A, C, D ($9 + 11$). The route A, B, D costs $7 + 15 = 22$.

   </details>

2. What does a priority queue improve?
   <details><summary>Solution</summary>

   It finds the smallest unfixed vertex faster than scanning the whole array, giving $O((n + m)\log n)$ time.

   </details>
