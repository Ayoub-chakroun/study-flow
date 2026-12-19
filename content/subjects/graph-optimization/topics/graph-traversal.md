---
id: graph-traversal
title: Graph traversal - BFS, DFS, circuits and topological order
lang: en
minutes: 35
tags: [graphs, bfs, dfs, topological-sort, scc]
prereqs: [graph-basics]
sources:
  - title: Graphes et optimisation, Partie II chapitre 1, section 6 (parcours de graphes)
    url: https://drive.google.com/file/d/1dEAR9ZM6ZeJwDL1sR_yvuNuT1CirhOeT/view
---

## Learn

A **traversal** visits every vertex reachable from a start vertex $s$, each exactly once. There are two strategies, and almost every graph algorithm in the next chapters is built on one of them.

| | BFS (breadth-first) | DFS (depth-first) |
| --- | --- | --- |
| Idea | Level by level, like a wave | Go as deep as possible, then back up |
| Structure | **Queue** (FIFO) | **Stack** (LIFO) or recursion |
| Records | $d[x]$ distance, $\pi[x]$ father | $dec[x]$, $fin[x]$ dates, $\pi[x]$ |
| Cost | $O(n + m)$ with lists | $O(n + m)$ with lists |

Both use three colours: **white** (not discovered), **grey** (in progress), **black** (finished). The fathers $\pi$ form a **traversal tree** rooted at $s$.

### BFS step by step

```
BFS(G, s):
  every x: colour white, d[x] = ∞, π[x] = nil
  colour[s] = grey; d[s] = 0; F = (s)
  while F not empty:
    x = dequeue(F)
    for each y in Γ+(x):
      if colour[y] = white:
        colour[y] = grey; d[y] = d[x] + 1; π[y] = x
        enqueue(F, y)
    colour[x] = black
```

Course example, with neighbours in alphabetical order. Edges: $s$–$a$, $s$–$b$, $a$–$c$, $a$–$d$, $b$–$d$, $b$–$e$, $c$–$f$, $d$–$f$, $e$–$g$, $f$–$g$.

| Dequeue | Discovered | Queue after |
| --- | --- | --- |
| $s$ | $a, b$ ($d = 1$) | $a, b$ |
| $a$ | $c, d$ ($d = 2$) | $b, c, d$ |
| $b$ | $e$ ($d = 2$); $d$ is already grey | $c, d, e$ |
| $c$ | $f$ ($d = 3$) | $d, e, f$ |
| $d$ | nothing new | $e, f$ |
| $e$ | $g$ ($d = 3$) | $f, g$ |
| $f$, $g$ | nothing new | empty |

Result: $d = (s{:}0, a{:}1, b{:}1, c{:}2, d{:}2, e{:}2, f{:}3, g{:}3)$. To get a shortest path to $g$, climb the fathers: $g \to e \to b \to s$, so $s \to b \to e \to g$, length 3.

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
step: Start: $s$ is grey, $d[s] = 0$. Queue: ($s$). The number next to a vertex is $d$.
seen s
note s 0
step: Dequeue $s$. White neighbours $a$, $b$ get $d = 1$, father $s$. Queue: $a, b$. $s$ is black.
done s s-a s-b
seen a b
note a 1
note b 1
step: Dequeue $a$. Discover $c$, $d$ ($d = 2$). Queue: $b, c, d$.
done a a-c a-d
seen c d
note c 2
note d 2
step: Dequeue $b$. Discover $e$ ($d = 2$). $d$ is already grey: ignore it. Queue: $c, d, e$.
done b b-e
seen e
note e 2
dim b-d
step: Dequeue $c$. Discover $f$ ($d = 3$). Queue: $d, e, f$.
done c c-f
seen f
note f 3
step: Dequeue $d$. Its neighbour $f$ is already grey: nothing new. Queue: $e, f$.
done d
dim d-f
step: Dequeue $e$. Discover $g$ ($d = 3$). Queue: $f, g$.
done e e-g
seen g
note g 3
step: Dequeue $f$, then $g$: nothing new. The queue is empty. Climb the fathers from $g$: $s \to b \to e \to g$, length 3.
done f g
dim f-g
good s-b b-e e-g
```


**Uses of BFS:** shortest paths when arcs have no cost, connected components (restart BFS from each white vertex: number of restarts = number of components), testing if a graph is bipartite. The exam asks for BFS "and its application", so each use has its own worked examples in the next lesson, Applications of BFS.

<details><summary>Check yourself: why is d already grey when b is dequeued?</summary>

$a$ was dequeued before $b$ and discovered $d$ first. A grey vertex is already in the queue, so it is ignored. That's what keeps $d[d] = 2$ and $\pi[d] = a$.

</details>

### DFS step by step

```
Visit(x):
  t = t + 1; dec[x] = t; colour[x] = grey
  for each y in Γ+(x):
    if colour[y] = white: π[y] = x; Visit(y)
  t = t + 1; fin[x] = t; colour[x] = black
```

Course example, start at $a$, lists sorted. Arcs: $a\to b$, $b \to c$, $b \to d$, $c \to a$, $c \to e$, $d \to e$, $e \to f$, $f \to d$.

| Vertex | $a$ | $b$ | $c$ | $d$ | $e$ | $f$ |
| --- | --- | --- | --- | --- | --- | --- |
| $\pi$ | nil | $a$ | $b$ | $f$ | $c$ | $e$ |
| $dec$ | 1 | 2 | 3 | 6 | 4 | 5 |
| $fin$ | 12 | 11 | 10 | 7 | 9 | 8 |

The visit goes $a \to b \to c \to e \to f \to d$, then backs up. The intervals $[dec, fin]$ are either **nested** or **disjoint** (parenthesis property). Nested means one vertex is a descendant of the other.

```graph
a at 0 1
b at 1.2 0
c at 1.2 2
d at 2.6 0
e at 2.6 2
f at 3.6 1
a -> b
b -> c
b -> d
c -> a
c -> e
d -> e
e -> f
f -> d
step: Visit $a$: $dec[a] = 1$, $a$ is grey. The note is $dec/fin$.
seen a
note a 1/–
step: $a \to b$, $b$ is white: visit $b$, $dec = 2$.
seen b
done a-b
note b 2/–
step: $b \to c$, white: visit $c$, $dec = 3$.
seen c
done b-c
note c 3/–
step: $c \to a$, but $a$ is **grey**: a back arc. $a$ is an ancestor of $c$, so the graph has a circuit $a \to b \to c \to a$.
bad c-a
step: $c \to e$, white: visit $e$, $dec = 4$.
seen e
done c-e
note e 4/–
step: $e \to f$: visit $f$, $dec = 5$. Then $f \to d$: visit $d$, $dec = 6$.
seen f d
done e-f f-d
note f 5/–
note d 6/–
step: $d \to e$: $e$ is grey, another back arc. $d$ has nothing left: $fin[d] = 7$, $d$ turns black.
bad d-e
done d
note d 6/7
step: Back up: $fin[f] = 8$, $fin[e] = 9$, $fin[c] = 10$.
done f e c
note f 5/8
note e 4/9
note c 3/10
step: $b \to d$: $d$ is already black, a forward arc. $fin[b] = 11$, then $fin[a] = 12$. The blue arcs are the DFS tree.
dim b-d
done b a
note b 2/11
note a 1/12
```


<figure class="fig">
<svg viewBox="0 0 340 433" role="img" aria-label="Depth-first search tree with back and forward arcs">
<path class="f-line" d="M160.0,57.0 L160.0,72.0"/>
<polygon class="f-head" points="160.0,81.0 154.0,70.0 166.0,70.0"/>
<path class="f-line" d="M160.0,131.0 L160.0,146.0"/>
<polygon class="f-head" points="160.0,155.0 154.0,144.0 166.0,144.0"/>
<path class="f-line" d="M160.0,205.0 L160.0,220.0"/>
<polygon class="f-head" points="160.0,229.0 154.0,218.0 166.0,218.0"/>
<path class="f-line" d="M160.0,279.0 L160.0,294.0"/>
<polygon class="f-head" points="160.0,303.0 154.0,292.0 166.0,292.0"/>
<path class="f-line" d="M160.0,353.0 L160.0,368.0"/>
<polygon class="f-head" points="160.0,377.0 154.0,366.0 166.0,366.0"/>
<path class="f-line f-dash" d="M135.0,180.0 C40.0,180.0 40.0,32.0 126.0,32.0"/>
<polygon class="f-head" points="135.0,32.0 124.0,38.0 124.0,26.0"/>
<path class="f-line f-dash" d="M135.0,402.0 C40.0,402.0 40.0,254.0 126.0,254.0"/>
<polygon class="f-head" points="135.0,254.0 124.0,260.0 124.0,248.0"/>
<path class="f-line f-dash" d="M185.0,106.0 C290.0,106.0 290.0,402.0 194.0,402.0"/>
<polygon class="f-head" points="185.0,402.0 196.0,396.0 196.0,408.0"/>
<text class="f-xs f-halo" x="62" y="111.0">back arc</text>
<text class="f-xs f-halo" x="62" y="333.0">back arc</text>
<text class="f-xs f-halo" x="246" y="259.0">forward arc</text>
<circle class="f-a" cx="160" cy="32" r="25"/>
<text class="f-b" x="160" y="32.6">a</text>
<text class="f-xs" x="160" y="48.0">1/12</text>
<circle class="f-a" cx="160" cy="106" r="25"/>
<text class="f-b" x="160" y="106.6">b</text>
<text class="f-xs" x="160" y="122.0">2/11</text>
<circle class="f-a" cx="160" cy="180" r="25"/>
<text class="f-b" x="160" y="180.6">c</text>
<text class="f-xs" x="160" y="196.0">3/10</text>
<circle class="f-a" cx="160" cy="254" r="25"/>
<text class="f-b" x="160" y="254.6">e</text>
<text class="f-xs" x="160" y="270.0">4/9</text>
<circle class="f-a" cx="160" cy="328" r="25"/>
<text class="f-b" x="160" y="328.6">f</text>
<text class="f-xs" x="160" y="344.0">5/8</text>
<circle class="f-a" cx="160" cy="402" r="25"/>
<text class="f-b" x="160" y="402.6">d</text>
<text class="f-xs" x="160" y="418.0">6/7</text>
</svg>
</figure>
<p class="caption">Solid arrows are the DFS tree. Dotted arrows are the arcs that reach an already discovered vertex.</p>

**Arc types during a DFS:** tree arc (to a white vertex), **back arc** (to a **grey** vertex, an ancestor), forward or cross arc (to a black vertex, like $b \to d$).

### The exam's basic DFS question

The exam announces "one basic question on DFS". Expect this: run DFS from a given vertex, write $dec$ and $fin$, give the DFS tree (the fathers), and maybe say whether there is a circuit. The course writes the run with the **call stack**: the vertices entered and not yet finished.

| $t$ | What happens | Call stack after |
| --- | --- | --- |
| 1 | Visit $a$: $dec[a] = 1$ | $a$ |
| 2 | $b$ is the first white successor of $a$: $dec[b] = 2$ | $a, b$ |
| 3 | Visit $c$: $dec[c] = 3$ | $a, b, c$ |
| | $c \to a$: $a$ is grey, a back arc | $a, b, c$ |
| 4 | Visit $e$: $dec[e] = 4$ | $a, b, c, e$ |
| 5 | Visit $f$: $dec[f] = 5$ | $a, b, c, e, f$ |
| 6 | Visit $d$: $dec[d] = 6$ | $a, b, c, e, f, d$ |
| | $d \to e$: $e$ is grey, a back arc | $a, b, c, e, f, d$ |
| 7 | $d$ has nothing left: $fin[d] = 7$ | $a, b, c, e, f$ |
| 8 | $fin[f] = 8$ | $a, b, c, e$ |
| 9 | $fin[e] = 9$ | $a, b, c$ |
| 10 | $fin[c] = 10$ | $a, b$ |
| | $b \to d$: $d$ is black, a forward arc | $a, b$ |
| 11 | $fin[b] = 11$ | $a$ |
| 12 | $fin[a] = 12$ | $\emptyset$ |

The course then sums it up in one table, with the colour at the end (N stands for black on the slide).

| Vertex | $a$ | $b$ | $c$ | $d$ | $e$ | $f$ |
| --- | --- | --- | --- | --- | --- | --- |
| $\pi$ | nil | $a$ | $b$ | $f$ | $c$ | $e$ |
| $dec$ | 1 | 2 | 3 | 6 | 4 | 5 |
| $fin$ | 12 | 11 | 10 | 7 | 9 | 8 |
| colour | N | N | N | N | N | N |

What to write in a basic DFS answer:

1. The order of the visit, with the call stack, as in the first table.
2. The summary table: $\pi$, $dec$, $fin$ for every vertex. The clock ends at $2n$ (here 12).
3. The DFS tree: the arcs $\pi[x] \to x$.
4. If asked: each back arc found, and the circuit it closes.

Detecting circuits is part of the course's DFS chapter. Topological order and Kosaraju (below) come from the same slides, but they go beyond a basic question.

<details><summary>Check yourself: when t = 6, which vertices are grey?</summary>

The ones in the call stack: $a, b, c, e, f, d$. A vertex is grey from its $dec$ to its $fin$, which is exactly while it sits in the stack.

</details>

### Application 1: detecting a circuit

A directed graph has a circuit $\iff$ a DFS meets a **back arc**: an arc $(x, y)$ with $y$ grey. Here $c \to a$ gives the circuit $a \to b \to c \to a$. For an undirected graph, a cycle exists as soon as you meet a grey neighbour that is not the father $\pi[x]$.

### Application 2: topological sort

A **topological order** numbers the vertices so that every arc goes from an earlier vertex to a later one. It exists $\iff$ the graph has **no circuit**. To get it, sort the vertices by **decreasing $fin$** from a DFS. It is the base of project scheduling (chapter 3).

### Application 3: strongly connected components (Kosaraju)

1. Run DFS on $G$ and note the $fin$ dates.
2. Build the transposed graph $G^t$ (reverse every arc).
3. Run DFS on $G^t$, taking the start vertices by **decreasing $fin$**.
4. Each tree of this second DFS is one **strongly connected component** (SCC).

Course example: order $a, b, c, e, f, d$ (fins 12 to 7). In $G^t$, DFS from $a$ reaches $c$ and $b$: SCC $\{a, b, c\}$. The next white vertex is $e$: SCC $\{d, e, f\}$.

### Common mistakes

- **Using a stack for BFS or a queue for DFS.** BFS takes the oldest vertex (queue), DFS the newest (stack).
- **Discovering a vertex twice.** Only **white** vertices are discovered.
- **Forgetting to increase $t$ at the end of a visit.** It shifts every $fin$.
- **Topological order by increasing $fin$.** Sort by decreasing $fin$.
- **In Kosaraju, running the second DFS on $G$.** The second DFS runs on $G^t$.

### In one sentence

BFS (queue) explores level by level and gives unweighted distances; DFS (stack) dates each vertex, and its back arcs reveal circuits.

## Learn (beginner)

### What you will be able to do

- Run a BFS with a queue and give each vertex's distance and father.
- Run a DFS and fill the $dec/fin$ dates without shifting the clock.
- Say whether a directed graph has a circuit, by spotting a back arc.
- Give a topological order from the $fin$ dates.

### Step 1: three colours

Both traversals paint the vertices:

- **White**: not discovered yet.
- **Grey**: discovered, still being worked on.
- **Black**: finished.

Only a white vertex can be discovered. That rule alone stops you from visiting a vertex twice.

<details><summary>Try it: you look at a neighbour that is already grey. What do you do?</summary>

Nothing. It is already discovered, so you skip it.

</details>

### Step 2: BFS, a queue at the bakery

BFS explores in waves: the start, then all its neighbours, then their neighbours. It keeps a **queue**: the first vertex in is the first one out, like a line at the bakery.

Each round: take the vertex at the front of the queue. Each **white** neighbour turns grey, gets $d = d(\text{front}) + 1$, gets the front as its father $\pi$, and goes to the back of the queue. Then the front vertex turns black.

<details><summary>Try it: the queue is (b, c) and you take b. b has white neighbours d and e. What is the queue now?</summary>

(c, d, e). New vertices go to the back.

</details>

### Step 3: what BFS gives you

$d[x]$ is the smallest number of edges from the start to $x$. Climb the fathers from $x$ to get that path backwards. If some vertices stay white, they cannot be reached from the start.

<details><summary>Try it: π[g] = e, π[e] = b, π[b] = s. What is the shortest path from s to g?</summary>

Backwards: g, e, b, s. So the path is s, b, e, g, with 3 edges.

</details>

### Step 4: DFS, a pile of plates

DFS goes as deep as it can, then comes back. Think of a maze: follow one corridor to the end, then return to the last crossing and try the next corridor.

A clock $t$ starts at 0. Each time you **enter** a vertex, add 1 to $t$ and write it as $dec$. Each time you **leave** it (no white neighbour left), add 1 to $t$ and write it as $fin$. So every vertex gets two dates, and the clock ends at $2n$.

<details><summary>Try it: a DFS on 5 vertices. What is the largest date?</summary>

$2 \times 5 = 10$. Each vertex uses two ticks of the clock.

</details>

### Step 5: the back arc means a circuit

During a DFS, look at each arc $x \to y$ when you meet it:

- $y$ white: **tree arc**. You go into $y$.
- $y$ grey: **back arc**. $y$ is an ancestor still open, so you have found a circuit.
- $y$ black: forward or cross arc. Nothing special.

So a directed graph has a circuit exactly when a DFS finds a back arc.

<details><summary>Try it: you are in c, and a is grey. You meet the arc c → a. What does it mean?</summary>

A back arc. a is an ancestor of c, so there is a circuit from a down to c and back to a.

</details>

### Step 6: topological order

A **topological order** lists the vertices so that every arc goes from left to right. It is a valid order for tasks with "must come before" rules. It exists only when there is no circuit.

Recipe: run a DFS, then list the vertices by **decreasing** $fin$.

<details><summary>Try it: fin dates are a 12, b 7, c 11. In what order do they come?</summary>

a (12), c (11), b (7).

</details>

### Exam recipe: BFS

1. Write the neighbour lists, in the order the question uses (often alphabetical).
2. Table with three columns: vertex taken from the queue, vertices discovered with their $d$, queue after.
3. Discover only white vertices. Note the father of each new vertex.
4. Answer with the course's summary table: one column per vertex, rows $d$ and $\pi$. Add a path read back from the fathers if asked.

### Exam recipe: DFS, circuit and topological order

1. Start the clock at 0. Enter a vertex: $t + 1$ is its $dec$. Leave it: $t + 1$ is its $fin$.
2. Always try the neighbours in the given order. Restart from the next white vertex if some are left.
3. Name each arc: tree, back (to grey), forward or cross (to black).
4. A back arc means a circuit, so no topological order. No back arc: list the vertices by decreasing $fin$.
5. Check the order: every arc must go left to right.

### Exam-style exercise, solved slowly

**Exercise.** Directed graph with arcs a → b, a → c, b → d, c → d, c → e, d → f, e → f. Neighbours are taken in alphabetical order.

1. Run a BFS from $a$. Give $d$ and $\pi$.
2. Run a DFS from $a$. Give $dec$ and $fin$, and name each arc.
3. Does the graph have a circuit? If not, give a topological order.
4. The arc f → a is added. What changes?

**1. BFS from a.**

| Taken | Discovered | Queue after |
| --- | --- | --- |
| a | b, c ($d = 1$, father a) | b, c |
| b | d ($d = 2$, father b) | c, d |
| c | e ($d = 2$, father c); d is already grey | d, e |
| d | f ($d = 3$, father d) | e, f |
| e | nothing new, f is grey | f |
| f | nothing | empty |

So $d$: a 0, b 1, c 1, d 2, e 2, f 3. Fathers: b and c from a, d from b, e from c, f from d.

**2. DFS from a.** Use Next to follow the clock. The note is $dec/fin$.

```graph
a at 0 1
b at 1.2 0
c at 1.2 2
d at 2.6 0
e at 2.6 2
f at 3.8 1
a -> b
a -> c
b -> d
c -> d
c -> e
d -> f
e -> f
step: The clock starts at 0. Every vertex is white.
step: Enter **a**: $dec[a] = 1$. Its first neighbour is b.
seen a
note a 1/–
step: Enter **b** ($dec = 2$), then **d** ($dec = 3$), then **f** ($dec = 4$). Each arc goes to a white vertex: tree arcs.
seen b d f
done a-b b-d d-f
note b 2/–
note d 3/–
note f 4/–
step: f has no neighbour: $fin[f] = 5$. Back in d, nothing left: $fin[d] = 6$. Back in b: $fin[b] = 7$.
done f d b
note f 4/5
note d 3/6
note b 2/7
step: Back in a, next neighbour c is white: enter **c**, $dec = 8$. Its arc c → d meets a **black** vertex: a cross arc.
seen c
done a-c
dim c-d
note c 8/–
step: Enter **e** ($dec = 9$). e → f meets black f: a cross arc. $fin[e] = 10$.
done e c-e
dim e-f
note e 9/10
step: $fin[c] = 11$, then $fin[a] = 12$. No arc ever met a grey vertex: no back arc.
done c a
note c 8/11
note a 1/12
```

| Vertex | a | b | c | d | e | f |
| --- | --- | --- | --- | --- | --- | --- |
| $dec$ | 1 | 2 | 8 | 3 | 9 | 4 |
| $fin$ | 12 | 7 | 11 | 6 | 10 | 5 |

Tree arcs: a → b, b → d, d → f, a → c, c → e. Cross arcs: c → d and e → f, both towards a black vertex.

**3. Circuit?** No back arc appeared, so there is no circuit. Topological order, by decreasing $fin$: a (12), c (11), e (10), b (7), d (6), f (5). Check each arc: a → b, a → c, b → d, c → d, c → e, d → f, e → f all go from left to right.

**4. With f → a.** When the DFS reaches f, $a$ is still grey (it is open until the end). So f → a is a back arc, and a, b, d, f, a is a circuit. There is no topological order anymore.

### Remember this

- White, grey, black: only white vertices are discovered.
- BFS uses a queue and gives distances in number of edges.
- DFS: one tick of the clock to enter, one to leave. The last date is $2n$.
- Back arc (towards a grey vertex) means a circuit.
- Topological order: decreasing $fin$, only without a circuit.

## Key points

- BFS: queue (FIFO), level by level; $d[y] = d[x] + 1$; fathers give shortest unweighted paths.
- DFS: stack or recursion; $dec[x]$ when grey, $fin[x]$ when black; intervals nested or disjoint.
- Both cost $O(n + m)$ with successor lists.
- Colours: white = not discovered, grey = in progress, black = finished.
- Circuit $\iff$ DFS finds a back arc (to a grey vertex).
- Topological order exists $\iff$ no circuit; sort by decreasing $fin$.
- Kosaraju: DFS on $G$, then DFS on $G^t$ by decreasing $fin$; each tree is an SCC.

## Cards

Q: Which data structure does BFS use?
A: A queue (FIFO).

Q: Which data structure does DFS use?
A: A stack (LIFO), or recursion.

Q: What does $d[y]$ mean after a BFS from $s$?
A: The distance (number of arcs) from $s$ to $y$.

Q: How do you rebuild a shortest path after BFS?
A: Climb the fathers $\pi$ from the target back to $s$.

Q: Complexity of BFS and DFS with successor lists?
A: $O(n + m)$.

Q: What are $dec[x]$ and $fin[x]$?
A: The time $x$ turns grey (discovered) and the time it turns black (finished).

Q: State the parenthesis property.
A: For two vertices, the intervals $[dec, fin]$ are either disjoint or nested; nested means one is a descendant of the other.

Q: How does DFS detect a circuit?
A: It meets a back arc: an arc to a grey vertex.

Q: When does a topological order exist, and how do you get it?
A: When the graph has no circuit; sort the vertices by decreasing $fin$ of a DFS.

Q: Kosaraju's algorithm in short?
A: DFS on $G$ for the $fin$ dates, then DFS on the transposed graph by decreasing $fin$; each tree is a strongly connected component.

Q: How do you count connected components with BFS?
A: Restart BFS from each white vertex; the number of restarts is the number of components.

## Quiz

### BFS from $s$ dequeues $s$, then $a$. What happens to a neighbour of $a$ that is already grey?
- [ ] It is added to the queue again
- [x] It is ignored
- [ ] Its distance is updated
> Only white vertices are discovered, which keeps each vertex in the queue once.

### In the course DFS, $dec[e] = 4$ and $fin[e] = 9$. Which interval can belong to a descendant of $e$?
- [x] $[5, 8]$
- [ ] $[3, 10]$
- [ ] $[2, 11]$
> A descendant's interval is nested inside $[4, 9]$. The other two contain it, so they are ancestors.

### DFS finds the arc $c \to a$ while $a$ is grey. What can you conclude?
- [ ] The graph is a tree
- [x] The graph has a circuit
- [ ] $a$ is a source
> An arc to a grey vertex is a back arc: $a \leadsto c \to a$ is a circuit.

### How do you get a topological order from a DFS?
- [ ] By increasing $dec$
- [ ] By increasing $fin$
- [x] By decreasing $fin$
> The vertex that finishes last has no unfinished successors, so it can go first.

### Which traversal finds the shortest path in an unweighted graph?
- [x] BFS
- [ ] DFS
- [ ] Both, always
> BFS explores by distance; DFS may reach the target by a long detour first.

## Practice

1. Run BFS from 1 on $\Gamma^+(1) = \{2, 4\}$, $\Gamma^+(2) = \{3, 5\}$, $\Gamma^+(3) = \{6\}$, $\Gamma^+(4) = \{1\}$, $\Gamma^+(5) = \{4\}$, $\Gamma^+(6) = \{5\}$. Give $d$ and $\pi$.
   <details><summary>Solution</summary>

   | | 1 | 2 | 3 | 4 | 5 | 6 |
   | --- | --- | --- | --- | --- | --- | --- |
   | $d$ | 0 | 1 | 2 | 1 | 2 | 3 |
   | $\pi$ | – | 1 | 2 | 1 | 2 | 3 |

   </details>

2. Run DFS from 1 on the same graph. Is there a circuit? Is the graph strongly connected?
   <details><summary>Solution</summary>

   The visit goes $1 \to 2 \to 3 \to 6 \to 5 \to 4$. Dates: $dec = (1, 2, 3, 6, 5, 4)$ and $fin = (12, 11, 10, 7, 8, 9)$ for vertices 1 to 6. The arc $4 \to 1$ reaches a grey vertex: circuit $1 \to 2 \to 3 \to 6 \to 5 \to 4 \to 1$. This circuit goes through all six vertices, so the graph is strongly connected (one SCC).

   </details>

3. Give a topological order of: Maths → LP, Maths → Graphs, Algo 1 → Algo 2, Algo 2 → Graphs, LP → Optim, Graphs → Optim.
   <details><summary>Solution</summary>

   One valid order: Algo 1, Algo 2, Maths, Graphs, LP, Optim. Check: every arrow goes to the right. (Other orders work too, for example Maths, Algo 1, Algo 2, LP, Graphs, Optim.)

   </details>

4. Exam style. Find the strongly connected components with Kosaraju. $\Gamma^+(1) = \{2\}$, $\Gamma^+(2) = \{3, 4\}$, $\Gamma^+(3) = \{1\}$, $\Gamma^+(4) = \{5\}$, $\Gamma^+(5) = \{6\}$, $\Gamma^+(6) = \{4, 7\}$, $\Gamma^+(7) = \emptyset$. Start the first DFS at 1 and take neighbours in increasing order.
   <details><summary>Solution</summary>

   **Step 1: DFS on $G$.** The visit goes 1, 2, 3, then back to 2, then 4, 5, 6, 7.

   | Vertex | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
   | --- | --- | --- | --- | --- | --- | --- | --- |
   | $dec$ | 1 | 2 | 3 | 5 | 6 | 7 | 8 |
   | $fin$ | 14 | 13 | 4 | 12 | 11 | 10 | 9 |

   3 finishes at 4, because its only arc goes to 1, which is grey. By decreasing $fin$, the order is 1, 2, 4, 5, 6, 7, 3.

   **Step 2: reverse every arc.** $G^t$ has $\Gamma^+(1) = \{3\}$, $\Gamma^+(2) = \{1\}$, $\Gamma^+(3) = \{2\}$, $\Gamma^+(4) = \{2, 6\}$, $\Gamma^+(5) = \{4\}$, $\Gamma^+(6) = \{5\}$, $\Gamma^+(7) = \{6\}$.

   **Step 3: DFS on $G^t$ in that order.** From 1: 1, 3, 2. Tree $\{1, 2, 3\}$. Next white vertex is 4: 4 sees 2 (black), then 6, then 5. Tree $\{4, 5, 6\}$. Next white vertex is 7: 7 sees 6 (black). Tree $\{7\}$.

   **Answer:** three SCCs, $\{1, 2, 3\}$, $\{4, 5, 6\}$ and $\{7\}$.

   </details>
