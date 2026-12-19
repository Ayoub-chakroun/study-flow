---
id: shortest-path
title: Shortest paths (Dijkstra)
lang: en
minutes: 25
tags: [graphs, shortest-path, dijkstra]
prereqs: [graph-basics]
---

## Learn

**Not on the January 2027 exam.** The list announced in class on 19 December leaves out weighted shortest paths (Dijkstra, Bellman-Ford) and scheduling. The exam asks for shortest paths **without weights**, which BFS finds: see Applications of BFS.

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

At step 5, D and E are tied at 20. Either one can be fixed first: the result is the same.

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

### Negative weights: Bellman-Ford

Dijkstra fails with negative weights, because a fixed vertex could later be improved. Use the Bellman-Ford algorithm instead. It works on a directed graph with negative arcs, as long as no circuit has a negative total.

The course plan lists Dijkstra and Bellman-Ford in Part II, chapter 3. Those slides were not among the course files used for this app. So this lesson uses the standard Bellman-Ford: check the details with your class notes.

1. Set $d(s) = 0$ and $d(v) = \infty$ for the others.
2. One **round**: go through every arc $(u, v)$. If $d(u) + w(u,v) < d(v)$, set $d(v) = d(u) + w(u,v)$ and note $u$ as predecessor.
3. Repeat rounds until one round changes nothing. With $n$ vertices, at most $n - 1$ rounds are needed.
4. If round $n$ still changes a value, the graph has a **negative circuit**: no shortest path exists.

By hand, compute each round from the values of the previous row. Then after round $k$, $d(v)$ is the best path with at most $k$ arcs.

**Example.** Arcs s→a 2, s→b 5, b→a −4, a→c 3, b→c 6, c→t 1, a→t 7. Source s.

| Round | a | b | c | t |
| --- | --- | --- | --- | --- |
| 0 | ∞ | ∞ | ∞ | ∞ |
| 1 | 2 (s) | 5 (s) | ∞ | ∞ |
| 2 | 1 (b) | 5 (s) | 5 (a) | 9 (a) |
| 3 | 1 (b) | 5 (s) | 4 (a) | 6 (c) |
| 4 | 1 (b) | 5 (s) | 4 (a) | 5 (c) |
| 5 | 1 (b) | 5 (s) | 4 (a) | 5 (c) |

Round 2: $d(a) = 5 - 4 = 1$ through b beats 2. Round 5 changes nothing, so the values are final. The path to t is s, b, a, c, t, with $5 - 4 + 3 + 1 = 5$.

Dijkstra would fix a at 2 before it looks at b. It would end with $d(a) = 2$, $d(c) = 5$, $d(t) = 6$, which are all wrong.

<details><summary>Check yourself: a graph has 6 vertices. Bellman-Ford still changes a value at round 6. What do you conclude?</summary>

There is a negative circuit. Without one, 5 rounds are always enough.

</details>

### Common mistakes

- **Fixing a vertex that is not the smallest unfixed one.** Always compare all unfixed distances before you fix.
- **Forgetting to update a neighbour that already has a finite distance.** Compare and keep the smaller value.
- **Updating a vertex that is already fixed.** In Dijkstra, a fixed distance never changes.
- **Using Dijkstra with a negative weight.** Check the signs first. With a negative arc, use Bellman-Ford.

### In one sentence

Dijkstra fixes the closest unfixed vertex and relaxes its neighbours, only with non-negative weights; Bellman-Ford relaxes every arc in rounds and accepts negative arcs.

## Learn (beginner)

**Not on the January 2027 exam.** The list announced in class on 19 December leaves out weighted shortest paths (Dijkstra, Bellman-Ford) and scheduling. The exam asks for shortest paths **without weights**, which BFS finds: see Applications of BFS.

### What you will be able to do

- Run Dijkstra by hand and fill the exam table without mistakes.
- Read the shortest path back from the predecessors.
- Say why a fixed vertex never changes again.
- Spot when Dijkstra must not be used: a negative weight.

### Step 1: what "shortest" means

Each edge carries a number, its **weight**: a distance, a cost or a time. The length of a path is the sum of its weights, not its number of edges.

Example: A-B weighs 4, B-C weighs 1, A-C weighs 6. The path A, B, C has two edges but costs $4 + 1 = 5$. The direct edge costs 6. So the shortest path from A to C is A, B, C.

<details><summary>Try it: A-B 3, B-C 3, A-C 5. Which path from A to C is shortest?</summary>

The direct edge A-C, with 5. The path A, B, C costs $3 + 3 = 6$.

</details>

### Step 2: the two numbers you keep

For each vertex $v$, keep two things:

- $d(v)$: the best distance from the source found so far.
- $pred(v)$: the vertex you came from on that best route.

At the start you only know the source: $d(s) = 0$. Every other vertex gets $d(v) = \infty$, which means "no route found yet".

<details><summary>Try it: with source A and vertices A, B, C, D, what is the first row of the table?</summary>

A: 0. B: $\infty$. C: $\infty$. D: $\infty$. No predecessor yet.

</details>

### Step 3: fix the smallest

Among the vertices not fixed yet, take the one with the **smallest** $d$. Fix it: its distance is now final. In the exam table, circle it or put a star.

At the very first step this is always the source, with 0.

<details><summary>Try it: unfixed vertices have B = 7, C = 9, F = 14. Which one is fixed next?</summary>

B, with 7, the smallest.

</details>

### Step 4: update the neighbours

Take the vertex $u$ you just fixed. For each neighbour $v$ that is not fixed, try the route through $u$:

$$d(u) + w(u, v)$$

If it is **smaller** than the current $d(v)$, replace $d(v)$ and set $pred(v) = u$. If it is equal or bigger, change nothing. This is called **relaxing** the edge.

<details><summary>Try it: C is fixed with d(C) = 9. Edge C-F weighs 2, and d(F) = 14 for now. What happens?</summary>

$9 + 2 = 11 < 14$. So $d(F)$ becomes 11 and $pred(F) = C$.

</details>

### Step 5: read the path backwards

When every vertex is fixed, $d(v)$ is the shortest distance. For the path itself, start at the target and follow $pred$ back to the source, then read the list the other way round.

<details><summary>Try it: pred(E) = F, pred(F) = C, pred(C) = A. What is the path from A to E?</summary>

Backwards: E, F, C, A. So the path is A, C, F, E.

</details>

### Step 6: why a fixed vertex is final

When you fix $u$, every other unfixed vertex is already at least as far as $u$. Any other route to $u$ must pass through one of them, then add more edges. With weights $\ge 0$, adding edges never makes a route shorter. So no later route can beat $d(u)$.

That argument breaks with a **negative** weight. Arcs A → B 2, A → C 3, C → B −2: Dijkstra fixes B at 2, but A, C, B costs $3 - 2 = 1$. So with a negative weight, Dijkstra is not allowed. The course uses Bellman-Ford then.

<details><summary>Try it: every weight is a travel time in minutes. Can you use Dijkstra?</summary>

Yes. A time is never negative.

</details>

### Exam recipe: Dijkstra by hand

1. Check that every weight is $\ge 0$. Write it in one line.
2. Draw a table: one column per vertex, one row per step.
3. Row 0: 0 for the source, $\infty$ for the others.
4. Each row: fix the unfixed vertex with the smallest $d$ (star it). Relax its unfixed neighbours. Write each value as "distance (predecessor)", for example 11 (C).
5. Copy unchanged values to the next row, so nobody has to look back.
6. Stop when every vertex is fixed.
7. Answer: give each distance, then each path read back from the predecessors.

### Exam-style exercise, solved slowly

**Exercise.** Directed graph with arcs s → a 4, s → b 2, b → a 1, a → c 5, b → c 8, b → d 10, c → d 2, c → t 6, d → t 2.

1. Can Dijkstra be used?
2. Run Dijkstra from $s$ and give the table.
3. Give the shortest path from $s$ to $t$ and its length.

**1. Allowed?** Yes. Every weight is positive.

**2. The table.** Use Next to follow each row on the drawing.

```graph
s at 0 1
a at 1.3 0
b at 1.3 2
c at 2.7 0
d at 2.7 2
t at 4 1
s -> a 4
s -> b 2
b -> a 1
a -> c 5
b -> c 8
b -> d 10
c -> d 2
c -> t 6
d -> t 2
note s 0
note a ∞
note b ∞
note c ∞
note d ∞
note t ∞
step: Row 0: $d(s) = 0$, the others are at $\infty$.
focus s
step: **Fix s** (0). a gets 0 + 4 = 4, b gets 0 + 2 = 2.
done s
note a 4 (s)
note b 2 (s)
step: **Fix b** (2), the smallest. a: 2 + 1 = 3 beats 4, so a changes. c gets 10, d gets 12.
done b s-b
note a 3 (b)
note c 10 (b)
note d 12 (b)
step: **Fix a** (3). c: 3 + 5 = 8 beats 10.
done a b-a
note c 8 (a)
step: **Fix c** (8). d: 8 + 2 = 10 beats 12. t gets 8 + 6 = 14.
done c a-c
note d 10 (c)
note t 14 (c)
step: **Fix d** (10). t: 10 + 2 = 12 beats 14.
done d c-d
note t 12 (d)
step: **Fix t** (12). All fixed. The blue arcs are the shortest paths from $s$.
done t d-t
```

| Row | Fixed | s | a | b | c | d | t |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | | 0 | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ |
| 1 | s | 0* | 4 (s) | 2 (s) | $\infty$ | $\infty$ | $\infty$ |
| 2 | b | | 3 (b) | 2* | 10 (b) | 12 (b) | $\infty$ |
| 3 | a | | 3* | | 8 (a) | 12 (b) | $\infty$ |
| 4 | c | | | | 8* | 10 (c) | 14 (c) |
| 5 | d | | | | | 10* | 12 (d) |
| 6 | t | | | | | | 12* |

Why b before a in row 2: after row 1, b has 2 and a has 4, and 2 is smaller. The direct arc s → a (4) looked good, but going through b gives 3.

**3. Path to t.** Follow the predecessors back: $t \leftarrow d \leftarrow c \leftarrow a \leftarrow b \leftarrow s$. So the path is s, b, a, c, d, t, with length $2 + 1 + 5 + 2 + 2 = 12$. Check: it matches $d(t) = 12$.

### Remember this

- Start: 0 for the source, $\infty$ for the others.
- Always fix the unfixed vertex with the smallest distance.
- Relax: replace $d(v)$ only if $d(u) + w(u,v)$ is strictly smaller, and note the predecessor.
- The path is read backwards from the target.
- Negative weight: Dijkstra is not allowed.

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

Q: What does Bellman-Ford conclude if round n still changes a distance?
A: The graph has a negative circuit, so no shortest path exists.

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

3. Exam style. A directed graph has the arcs A→B 3, A→C 8, B→C 4, B→D 9, C→D 2, C→E 7, D→E 1, D→F 6, E→F 2. (1) Can Dijkstra be used? (2) Run it from A. (3) Give the shortest path from A to F.
   <details><summary>Solution</summary>

   **1.** All weights are $\ge 0$, so Dijkstra can be used.

   **2.** Each cell is "distance (predecessor)". A star marks the vertex fixed on that row.

   | Fixed | B | C | D | E | F |
   | --- | --- | --- | --- | --- | --- |
   | A (0) | 3 (A) | 8 (A) | ∞ | ∞ | ∞ |
   | B (3) | 3* | 7 (B) | 12 (B) | ∞ | ∞ |
   | C (7) | | 7* | 9 (C) | 14 (C) | ∞ |
   | D (9) | | | 9* | 10 (D) | 15 (D) |
   | E (10) | | | | 10* | 12 (E) |
   | F (12) | | | | | 12* |

   Fixing B: C gets $3 + 4 = 7$, better than 8. Fixing C: D gets $7 + 2 = 9$, better than 12. Fixing D: E gets $9 + 1 = 10$, better than 14. Fixing E: F gets $10 + 2 = 12$, better than 15.

   **3.** Read back from F: F ← E ← D ← C ← B ← A. The path is A, B, C, D, E, F, of length $3 + 4 + 2 + 1 + 2 = 12$.

   </details>

4. Exam style. Arcs s→x 4, s→y 2, y→x −1, x→z 2, y→z 5. Find the shortest distances from s with Bellman-Ford.
   <details><summary>Solution</summary>

   There is a negative arc, so use Bellman-Ford. Each round uses the previous row.

   | Round | x | y | z |
   | --- | --- | --- | --- |
   | 0 | ∞ | ∞ | ∞ |
   | 1 | 4 (s) | 2 (s) | ∞ |
   | 2 | 1 (y) | 2 (s) | 6 (x) |
   | 3 | 1 (y) | 2 (s) | 3 (x) |
   | 4 | 1 (y) | 2 (s) | 3 (x) |

   Round 2: $x = 2 - 1 = 1$ through y. For z, $4 + 2 = 6$ through x beats $2 + 5 = 7$ through y. Round 3: $z = 1 + 2 = 3$. Round 4 changes nothing: stop. The path to z is s, y, x, z, of length $2 - 1 + 2 = 3$.

   </details>
