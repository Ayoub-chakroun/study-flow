---
id: a-star-search
title: Heuristic search and A*
lang: en
minutes: 30
tags: [search, heuristic, astar, ai]
prereqs: [state-space-search]
---

## Learn

### Why heuristics

Blind search (BFS, DFS) is systematic but explores far too many states on big problems. A **heuristic** is extra information that guides the search towards promising states. A good heuristic depends on the problem. A weak one barely helps, and a strong one can be hard to find.

### The A* evaluation

For each node n, A* uses

f(n) = g(n) + h(n)

- `g(n)` is the **real** cost from the start to n. It is known and exact.
- `h(n)` is the **estimated** cost from n to the goal.
- `f(n)` is the estimated total cost of the best path through n.

A* always expands the open node with the **smallest f**. If h(n) = 0 everywhere, A* is exactly **Dijkstra's algorithm**.

### Algorithm

Keep two sets, **Open** (nodes to expand) and **Closed** (already expanded).

1. Put the start in Open with g = 0.
2. Take the node s in Open with the smallest f. Move it to Closed. If s is the goal, stop.
3. For each neighbour v of s, compute `g' = g(s) + cost(s, v)`.
   - If v is in neither set, add it to Open with g'.
   - If v is already known with a larger g, update it to the better g' (and move it back to Open if it was in Closed).
4. Repeat.

### Admissible and consistent heuristics

- **Admissible:** h(n) ≤ h*(n) for every n, where h* is the true remaining cost. It never overestimates. With an admissible h, A* finds the **optimal** path.
- **Consistent (monotone):** h(n) ≤ cost(n, m) + h(m) for each edge. Consistency implies admissibility, but not the reverse. With a consistent h, a node is never reopened.
- **Dominance:** if h2(n) ≥ h1(n) for all n and both are admissible, h2 dominates h1 and A* expands fewer nodes. For the 8-puzzle, the Manhattan distance dominates the number of misplaced tiles.

### Worked example (course exercise)

The graph has 10 nodes. The edge costs are:

- A-B 2, A-E 3, A-C 5, B-C 4, B-D 5, C-D 4, C-E 1
- C-G 9, C-F 4, D-F 3, E-G 12, E-I 11, F-G 8
- F-H 2, G-H 2, G-I 7, G-J 6, I-J 8, J-H 9

The heuristic to H is: A 9, B 7, C 3, D 2, E 6, F 1, G 2, H 0, I 4, J 6. Find the shortest path from A to H.

Step through it below. When two nodes have the same f, we take the one with the smaller g.

<visual name="astar-steps"></visual>

The run, written as in the course (node(g, f)):

| Step | Chosen | Open after | 
| --- | --- | --- |
| 1 | A(0, 9) | B(2, 9), C(5, 8), E(3, 9) |
| 2 | C(5, 8) | B(2, 9), E(3, 9), D(9, 11), F(9, 10), G(14, 16) |
| 3 | B(2, 9) | E(3, 9), D(7, 9), F(9, 10), G(14, 16) |
| 4 | E(3, 9) | D(7, 9), F(9, 10), G(14, 16), C(4, 7), I(14, 18) |
| 5 | C(4, 7) | D(7, 9), F(8, 9), G(13, 15), I(14, 18) |
| 6 | D(7, 9) | F(8, 9), G(13, 15), I(14, 18) |
| 7 | F(8, 9) | G(13, 15), I(14, 18), H(10, 10) |
| 8 | H(10, 10) | goal reached |

At step 3, D improves from g = 9 to 7 through B. At step 4, C improves from 5 to 4 through E, so C moves from Closed back to Open. This happens because this h is admissible but **not consistent**: for the edge E to C, h(E) = 6 is more than cost 1 plus h(C) = 3.

**Answer: the shortest path is A, E, C, F, H with cost 3 + 1 + 4 + 2 = 10.** The heuristic is admissible: for example the true cost from A to H is 10 and h(A) = 9.

## Learn (beginner)

### Walking to a friend's house

You know the roads you already walked: that is g, the real distance behind you. You also guess, looking at the sky, how far the house still is: that is h. A* always continues from the place where "distance behind + guess ahead" is smallest. Dijkstra would ignore the guess, and walk equally in every direction.

### A good guess is optimistic

If your guess is never more than the real distance, A* can trust it and always finds the best road. If your guess can be too big, A* may skip the best road because it looked too long.

### A bad guess is just slow

If the guess is always 0, A* still works. It simply behaves like Dijkstra and explores a lot.

### Check yourself

Which node does A* expand next?

<details><summary>Answer</summary>

The open node with the smallest f.

</details>

### In one sentence

A* picks the node with the smallest cost so far plus guessed cost to go, and finds the best path when the guess never exaggerates.

## Key points

- f(n) = g(n) + h(n). A* expands the smallest f.
- Admissible: h never overestimates. Gives an optimal solution.
- Consistent: h(n) ≤ cost(n, m) + h(m). Consistent implies admissible.
- h = 0 gives Dijkstra. A dominant heuristic expands fewer nodes.
- With an inconsistent h, a closed node can be reopened with a better g.
- Course example: A, E, C, F, H with cost 10.

## Cards

Q: What does f(n) = g(n) + h(n) mean?
A: Estimated total cost through n: the real cost so far plus the estimated cost to the goal.

Q: Which node does A* expand next?
A: The open node with the smallest f.

Q: What is an admissible heuristic?
A: One that never overestimates the real remaining cost: h(n) ≤ h*(n).

Q: What is a consistent heuristic?
A: One with h(n) ≤ cost(n, m) + h(m) for every edge. It implies admissibility.

Q: What happens if h = 0 everywhere?
A: A* becomes Dijkstra's algorithm.

Q: What does it mean that h2 dominates h1?
A: h2(n) ≥ h1(n) for all n, both admissible. A* with h2 expands fewer nodes.

Q: Can a node be reopened in A*?
A: Yes, if h is not consistent and a better g is found for a closed node.

Q: Which is the better heuristic for the 8-puzzle, misplaced tiles or Manhattan distance?
A: Manhattan distance, which dominates misplaced tiles.

## Quiz

### What does A* do if h overestimates?
- [ ] It is still optimal
- [x] It may miss the optimal path
- [ ] It becomes BFS
> Admissibility is what guarantees optimality.

### With h = 0, A* is...
- [ ] DFS
- [x] Dijkstra
- [ ] Greedy search
> f = g, so it orders by real cost only.

### For the course graph, what is the cost of the shortest path from A to H?
- [ ] 9
- [x] 10
- [ ] 11
> A, E, C, F, H costs 3 + 1 + 4 + 2 = 10.

### Which implies the other?
- [x] Consistent implies admissible
- [ ] Admissible implies consistent
- [ ] They are equivalent
> Consistency is stronger.

## Practice

1. Given f values in Open: B(g 2, h 7), C(g 5, h 3), E(g 3, h 6). Which is expanded?
   <details><summary>Solution</summary>

   f(B) = 9, f(C) = 8, f(E) = 9. C has the smallest f, so C is expanded.

   </details>

2. A* ties: two open nodes have f = 9, with g = 2 and g = 3. Which would you choose, and does it affect correctness?
   <details><summary>Solution</summary>

   The course picks the smaller g (so B(2, 9) before E(3, 9)). Either choice is correct with an admissible heuristic, but the number of steps can change. Choosing the larger g (the node with the smaller h) often reaches the goal sooner.

   </details>

3. Is the heuristic of the example admissible? Check A and B.
   <details><summary>Solution</summary>

   True distances to H: A has 10 (A, E, C, F, H) and B has 10 (B, C, F, H = 4 + 4 + 2). Here h(A) = 9 ≤ 10 and h(B) = 7 ≤ 10. The same holds for every node, for example h(C) = 3 ≤ 6, so h is admissible.

   </details>
