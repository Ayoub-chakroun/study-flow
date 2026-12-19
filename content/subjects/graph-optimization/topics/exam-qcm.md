---
id: exam-qcm
title: QCM practice - simplex, duality and graph notions
lang: en
minutes: 25
tags: [qcm, simplex, duality, graphs, exam]
prereqs: [simplex, duality, graph-basics]
sources:
  - title: Cours Graphe & Optimisation, partie 2 (simplexe)
    url: https://drive.google.com/file/d/1JmdE2OLuSQS56OMylTKEfY8OO_MyYSYg/view
  - title: Cours Graphe & Optimisation, partie 1 complète (programmation linéaire et dualité)
    url: https://drive.google.com/file/d/1Q8wqZDDvJFvq77Oi8qYkEqpA0_EadCMe/view
  - title: Partie II chapitre 1, vocabulaire et notions de base (graphes)
    url: https://drive.google.com/file/d/1dEAR9ZM6ZeJwDL1sR_yvuNuT1CirhOeT/view
---

## Learn

The exam has a QCM (multiple choice) on the simplex, duality and graph notions. Each question checks one rule from the slides, often with a trap next to the right answer. This page lists those rules in one place, then gives you 32 questions to train on.

Every question here comes from the course slides: part 2 (simplex), the full LP course (Big M, special cases, duality) and chapter 1 on graphs. The real QCM may word things differently, so learn the rule behind each answer, not the answer.

### How to answer a QCM question

1. Read the stem twice and underline the key word: max or min, $\le$ or $\ge$, directed or not, "always" or "can".
2. Before looking at the options, say the rule in your head.
3. Cross out the options that break the rule. Watch for the option that is right for the opposite case (min instead of max, chain instead of path).
4. If a number is asked, compute it on your draft. Never guess a ratio or a degree sum.

<details><summary>Check yourself: a question asks which variable enters in a minimisation. What is the trap option?</summary>

"The largest positive $C_j - Z_j$". That is the rule for a maximisation. In a minimisation, the most negative $C_j - Z_j$ enters.

</details>

### Simplex: the rules the QCM checks

| Question | Rule from the slides |
| --- | --- |
| Slack variable | The unused amount of a resource. It costs 0 in $Z$. |
| Standard form | Every constraint is an equality. |
| Entering variable (max) | Largest positive $C_j - Z_j$. |
| Leaving variable | Smallest ratio $b_i / a_{ij}$, only where $a_{ij} > 0$. |
| Rectangle rule | $a' = a - \dfrac{b \times c}{\text{pivot}}$. |
| Stop (max) | No positive $C_j - Z_j$ left. |
| Stop (min) | No negative $C_j - Z_j$ left. |
| $\ge$ constraint | Subtract a surplus variable, add an artificial one. |
| Big M | The artificial gets $-M$ in a max, $+M$ in a min. |
| Unbounded | A column could enter but has no positive entry. |
| Several optima | At the optimum, a non-basic variable has $C_j - Z_j = 0$. |

### Duality: the rules the QCM checks

| Question | Rule from the slides |
| --- | --- |
| Size | Dual variables = primal constraints, dual constraints = primal variables. |
| Direction | Max becomes min, and $c_j$ and $b_i$ swap places. |
| Signs (max primal) | $\le$ row gives $y_i \ge 0$, $=$ row gives $y_i$ free, $\ge$ row gives $y_i \le 0$. |
| Variables (max primal) | $x_j \ge 0$ gives a $\ge$ row, $x_j$ free gives an $=$ row. |
| Weak duality | For feasible points of a max primal, $Z \le W$. |
| Strong duality | At the optimum, $Z^* = W^*$. |
| Slackness | A constraint with slack $> 0$ has $y_i = 0$. An $x_j > 0$ makes its dual row an equality. |
| Final table | $y_i$ is the $Z_j$ under the slack of row $i$, so $-(C_j - Z_j)$. |

### Graph notions: the rules the QCM checks

| Question | Rule from the slides |
| --- | --- |
| Degrees | $\sum d(i) = 2m$ (undirected), $\sum d^+ = \sum d^- = m$ (directed). |
| Odd degrees | The number of vertices of odd degree is even. |
| Complete graph $K_n$ | $n(n-1)/2$ edges, the most a simple graph can have. |
| Chain or path | A chain ignores the direction. A path follows every arc's direction. |
| Elementary or simple | Elementary: all vertices distinct. Simple: all arcs distinct. |
| Cycle trap | $1 - 2 - 1$ on the same edge is not a cycle. |
| Euler (connected graph) | Eulerian cycle iff every degree is even. Eulerian chain iff 0 or 2 odd degrees. |
| Subgraphs | Induced subgraph: keep some vertices and all arcs between them. Partial graph: keep all vertices and some arcs. |
| Connectivity | Strongly connected implies connected, not the reverse. Components form a partition. |
| Memory | Matrix $\Theta(n^2)$, successor lists $\Theta(n + m)$. |
| Traversals | BFS uses a queue, DFS a stack. Both cost $O(n + m)$ with lists. |

<details><summary>Check yourself: is a graph with degrees 4, 4, 3, 2, 1 possible?</summary>

No, though the sum 14 is even. The two vertices of degree 4 are joined to all four others. So every vertex has degree at least 2, which contradicts the degree 1.

</details>

### Worked example: three QCM questions, reasoned out

**Task.** Answer and justify. (a) The entering column is $(0, 2, 2)$ and $b = (4, 12, 18)$: which row leaves? (b) A max primal has a constraint $x_1 + x_2 \ge 6$: what is the sign of its dual variable? (c) 7 people each shake exactly 3 hands: possible?

**Step 1 (a).** Ratios only where the entry is positive: $12/2 = 6$ and $18/2 = 9$. Row 1 has entry 0: no ratio. The smallest is 6, so row 2 leaves.

**Step 2 (b).** In a max, a $\ge$ row is the "unnatural" case: $y \le 0$. (Or multiply the row by $-1$ to get a $\le$ row with a variable $\ge 0$.)

**Step 3 (c).** People are vertices, handshakes are edges. The degree sum would be $7 \times 3 = 21$, which is odd. But it must be $2m$, an even number: impossible.

**Check the result.** Each answer names the rule it uses. That is what the QCM tests.

### Common mistakes

- **Taking a ratio with a negative or zero entry.** Only entries $> 0$ give a ratio.
- **Using the max rule in a min.** Entering is the most negative $C_j - Z_j$, and you stop when none is negative.
- **Giving every dual variable the sign $\ge 0$.** In a max, a $\ge$ row gives $y \le 0$, and an $=$ row gives a free $y$.
- **Calling a chain a path.** A path must follow every arc in its direction.
- **Forgetting that the degree sum counts each edge twice.** $\sum d(i) = 2m$, not $m$.
- **Answering "connected" for "strongly connected".** In a directed graph you need a path both ways between every pair.

### In one sentence

Each QCM question checks one rule from the slides, so say the rule first, then pick the option that follows it.

## Learn (beginner)

### What you will be able to do

- Answer a QCM question on the simplex table: who enters, who leaves, when to stop.
- Answer a QCM question on duality: size, signs, and the value of the dual.
- Answer a QCM question on graph vocabulary: degrees, chains and paths, connectivity.
- Spot the trap option that is right for the opposite case.

### Step 1: one question, one rule

A QCM question is short, and it tests one fact. If you know the fact, the answer takes seconds. If you guess, the trap option is built to look right.

So before reading the options, ask: "which rule is this about?". Then say the rule, then read the options.

<details><summary>Try it: "Which variable leaves the basis?" Which rule is it about?</summary>

The smallest ratio $b_i / a_{ij}$, using only the positive entries of the entering column.

</details>

### Step 2: the simplex in five rules

1. Max: the largest positive $C_j - Z_j$ enters.
2. The smallest ratio $b / \text{column}$, entries $> 0$ only, leaves.
3. Rectangle rule: $a' = a - b \times c / \text{pivot}$.
4. Max: stop when no $C_j - Z_j$ is positive. Min: stop when none is negative.
5. A column that wants to enter but has no positive entry means "unbounded".

<details><summary>Try it: a = 18, b = 2, c = 12, pivot = 2. What is a'?</summary>

$a' = 18 - 2 \times 12 / 2 = 18 - 12 = 6$.

</details>

### Step 3: duality in five rules

1. One dual variable per primal constraint.
2. Max becomes min, and the right-hand sides $b_i$ become the costs of the dual.
3. In a max: $\le$ gives $y \ge 0$, $=$ gives $y$ free, $\ge$ gives $y \le 0$.
4. At the optimum, $Z = W$.
5. A constraint with something left over has $y = 0$.

<details><summary>Try it: the primal has 3 constraints and 2 variables. How many variables does the dual have?</summary>

3, one per primal constraint. And it has 2 constraints, one per primal variable.

</details>

### Step 4: graph words that look alike

- **Chain**: any direction. **Path**: follow the arrows.
- **Cycle**: a closed chain. **Circuit**: a closed path.
- **Connected**: one piece, ignoring directions. **Strongly connected**: a path both ways between every pair.
- **Elementary**: no vertex twice. **Simple**: no arc twice.

<details><summary>Try it: in a directed graph you go 4 → 1 → 2, then 5 → 2 against the arrow. Chain or path?</summary>

A chain, not a path: one arc is taken against its direction. The slide uses this exact example, $(4, 1, 2, 5)$.

</details>

### Exam recipe: answering one QCM question

1. Underline the key words: max or min, $\le$ or $\ge$, directed or not.
2. Say the rule before reading the options.
3. Cross out the option that fits the opposite case.
4. Compute any number on your draft.
5. Choose, then check that your option follows the rule you said.

### Exam-style exercise, solved slowly

**Question.** "A connected undirected graph has degrees 2, 3, 3, 4, 4. Can you draw it without lifting the pen?" Options: (A) no, there are odd degrees; (B) yes, starting at a vertex of degree 3; (C) yes, from any vertex.

**Decision 1: which rule?** Drawing without lifting the pen, using each edge once, is an Eulerian chain. Euler: a connected graph has one iff it has 0 or 2 vertices of odd degree.

**Decision 2: count.** The odd degrees are 3 and 3: two vertices. So an Eulerian chain exists.

**Decision 3: cross out.** (A) is the trap: odd degrees are allowed when there are exactly two. (C) would need 0 odd degrees, for an Eulerian cycle.

**Answer.** (B). The chain must start at one vertex of degree 3 and end at the other. This is the course's "house" example.

### Remember this

- Say the rule before reading the options.
- Max enters the largest positive $C_j - Z_j$; min enters the most negative.
- Ratios only with entries $> 0$.
- In a max primal, a $\ge$ row gives $y \le 0$.
- $\sum d(i) = 2m$, so the number of odd degrees is even.
- Chain ignores the arrows, path follows them.

## Key points

- The QCM checks one rule per question, from the course slides.
- Simplex: largest positive $C_j - Z_j$ enters (max), smallest ratio with a positive entry leaves, stop when no $C_j - Z_j$ is positive.
- Special cases: no positive entry in the entering column means unbounded; a non-basic $C_j - Z_j = 0$ at the optimum means several optima.
- Duality: sizes swap, max becomes min, signs follow the course table, and $Z^* = W^*$.
- Graphs: $\sum d(i) = 2m$, $K_n$ has $n(n-1)/2$ edges, Euler needs 0 or 2 odd degrees.
- A chain ignores directions, a path follows them; strongly connected implies connected.

## Cards

Q: In a max primal, what sign does the dual variable of a $\ge$ constraint have?
A: $y_i \le 0$. A $\le$ row gives $y_i \ge 0$, and an $=$ row gives a free $y_i$.

Q: Which entries of the entering column give a ratio?
A: Only the strictly positive ones. Zero or negative entries give no ratio.

Q: What does a non-basic variable with $C_j - Z_j = 0$ in the final table mean?
A: There are several optimal solutions. Making it enter gives another optimum with the same $Z$.

Q: What does Euler's theorem say for a connected undirected graph?
A: An Eulerian cycle exists iff every degree is even. An Eulerian chain exists iff there are 0 or 2 vertices of odd degree.

Q: Induced subgraph or partial graph: which keeps all the vertices?
A: The partial graph keeps all the vertices and some arcs. The induced subgraph keeps some vertices and every arc between them.

Q: Why is the number of vertices of odd degree always even?
A: The degree sum is $2m$, an even number, and the even degrees add up to an even number. So the odd degrees must also add up to an even number, which needs an even count of them.

## Quiz

### In the simplex, what does a slack variable measure?
- [x] The unused amount of a resource
- [ ] The profit of one unit of product
- [ ] The amount by which a constraint is broken
> The slides define it as the quantity available but not used. It costs 0 in $Z$.

### A linear program is in standard form when:
- [ ] Every constraint is $\le$
- [x] Every constraint is an equality
- [ ] Every variable is free
> Canonical form has inequalities; standard form has only equalities, thanks to slack variables.

### In a maximisation, the first table has $C_j - Z_j = (300, 500, 0, 0, 0)$. Which variable enters?
- [ ] $x_1$
- [x] $x_2$
- [ ] $x_3$
> The largest positive $C_j - Z_j$ is 500, under $x_2$.

### The entering column is $(0, 2, 2)$ and $b = (4, 12, 18)$. Which row leaves?
- [ ] Row 1, because $4/0$ is the smallest
- [x] Row 2, ratio $12/2 = 6$
- [ ] Row 3, ratio $18/2 = 9$
> Only positive entries give a ratio. Between 6 and 9, the smallest is 6.

### Rectangle rule with $a = 18$, $b = 2$, $c = 12$ and pivot $= 2$. What is $a'$?
- [ ] 15
- [x] 6
- [ ] 30
> $a' = a - b \times c / \text{pivot} = 18 - 24/2 = 6$.

### When does a maximisation stop?
- [ ] When every $C_j - Z_j$ is positive
- [x] When no $C_j - Z_j$ is positive
- [ ] When $Z_j = 0$ everywhere
> A positive $C_j - Z_j$ would still increase $Z$.

### In a minimisation, which variable enters the basis?
- [ ] The one with the largest positive $C_j - Z_j$
- [x] The one with the most negative $C_j - Z_j$
- [ ] The one with the smallest ratio
> For a min the rules flip: the most negative $C_j - Z_j$ lowers $Z$ the fastest.

### How do you prepare the constraint $2x_1 + 2x_2 \ge 8$ for the simplex?
- [ ] Add a slack variable
- [x] Subtract a surplus variable and add an artificial variable
- [ ] Multiply it by $-1$ and stop
> The surplus gives an equality, but it can't start the basis (it would be $-8$). The artificial variable starts it.

### With the Big M method, which coefficient does an artificial variable get in a maximisation?
- [x] $-M$
- [ ] $+M$
- [ ] 0
> A large penalty pushes the artificial out of the basis. In a max that is $-M$, in a min $+M$.

### A constraint has a negative right-hand side, $x_1 - x_2 \le -2$. What do you do first?
- [ ] Add a slack variable as usual
- [x] Multiply by $-1$, which turns it into $-x_1 + x_2 \ge 2$
- [ ] Drop the constraint
> The right-hand side must be $\ge 0$. Multiplying by $-1$ flips the inequality.

### A column could enter, but all its entries are $\le 0$. What does this mean?
- [ ] There are several optimal solutions
- [x] The problem is unbounded
- [ ] The current solution is optimal
> No row limits the entering variable, so $Z$ can grow forever.

### At the optimum, a non-basic variable has $C_j - Z_j = 0$. What does this mean?
- [x] There are several optimal solutions
- [ ] The problem has no solution
- [ ] The problem is unbounded
> Making it enter changes the point but not $Z$.

### The primal is a max with 3 constraints and 2 variables. The dual has:
- [ ] 2 variables and 3 constraints
- [x] 3 variables and 2 constraints
- [ ] 3 variables and 3 constraints
> One dual variable per primal constraint, one dual constraint per primal variable.

### The dual of a maximisation is:
- [ ] Another maximisation with the same coefficients
- [x] A minimisation where the $b_i$ become the costs
- [ ] A minimisation with the same objective
> Max becomes min, and the right-hand sides and costs swap places.

### In a max primal, a constraint is an equality. Its dual variable is:
- [ ] $\ge 0$
- [ ] $\le 0$
- [x] Free (any sign)
> Course table: $=$ constraint $\leftrightarrow$ free variable.

### In a max primal, the variable $x_1$ is free. The matching dual constraint is:
- [ ] $\ge$
- [x] An equality
- [ ] $\le$
> Course table: free variable $\leftrightarrow$ $=$ constraint.

### In a max primal, a constraint is $\ge$. Its dual variable is:
- [ ] $\ge 0$
- [x] $\le 0$
- [ ] Free
> The natural case for a max is $\le$; a $\ge$ row flips the sign.

### Weak duality, for a max primal and feasible points $x$ and $y$:
- [x] $Z(x) \le W(y)$
- [ ] $Z(x) \ge W(y)$
- [ ] $Z(x) = W(y)$ always
> Any feasible dual value is an upper bound on the primal. Equality holds only at the optimum.

### At the optimum, what links $Z^*$ and $W^*$?
- [ ] $Z^* < W^*$
- [x] $Z^* = W^*$
- [ ] $Z^* = -W^*$
> Strong duality: the two optimal values are equal.

### At the optimum, a primal constraint has 2 units of slack. Its dual variable is:
- [x] 0
- [ ] 2
- [ ] Positive
> Complementary slackness: a resource that is not used up is worth nothing.

### In the course example the final table shows $C_j - Z_j = -150$ under the slack $x_4$ of row 2. What is $y_2$?
- [ ] $-150$
- [x] 150
- [ ] 0
> $y_i$ is the $Z_j$ under the slack, so minus its $C_j - Z_j$.

### At the primal optimum, $x_1 = 2 > 0$. What does it say about the dual?
- [ ] $y_1 = 0$
- [x] The dual constraint of $x_1$ is an equality
- [ ] The dual is unbounded
> Complementary slackness: a positive $x_j$ makes its dual row tight.

### What does the dual variable $y_i$ mean for a resource?
- [x] How much $Z$ would gain with one more unit of that resource
- [ ] How much of the resource is left over
- [ ] The cost of producing one unit
> It is the shadow price of the resource.

### A simple undirected graph has 5 vertices, all of degree 3. Is it possible?
- [ ] Yes, it is $K_5$ minus one edge
- [x] No, the degree sum 15 is odd
- [ ] Yes, it is a cycle
> $\sum d(i) = 2m$ must be even.

### A directed graph has 6 arcs. What is $\sum d^+(i)$?
- [ ] 12
- [x] 6
- [ ] 3
> Each arc leaves exactly one vertex: $\sum d^+ = \sum d^- = m$.

### How many edges does $K_5$ have?
- [ ] 5
- [x] 10
- [ ] 20
> $n(n-1)/2 = 5 \times 4 / 2 = 10$.

### In a directed graph you go $(4, 1, 2, 5)$, taking the arc $(5, 2)$ against its direction. This is:
- [x] A chain but not a path
- [ ] A path but not a chain
- [ ] A circuit
> A path must follow every arc in its direction. A chain ignores the direction.

### "Elementary" and "simple" mean:
- [x] Elementary: all vertices distinct. Simple: all arcs distinct.
- [ ] Elementary: all arcs distinct. Simple: all vertices distinct.
- [ ] Both mean "no loop"
> The slide defines them exactly like this. An elementary chain is always simple.

### Königsberg: degrees 3, 5, 3, 3. Can you cross each bridge once?
- [ ] Yes, starting at the vertex of degree 5
- [x] No, there are 4 vertices of odd degree
- [ ] Yes, because the graph is connected
> Euler: a chain using each edge once needs 0 or 2 vertices of odd degree.

### You keep every vertex of $G$ and only some of its arcs. You get:
- [ ] An induced subgraph
- [x] A partial graph
- [ ] A clique
> An induced subgraph keeps some vertices and all arcs between them.

### Which statement is true for a directed graph?
- [x] Strongly connected implies connected
- [ ] Connected implies strongly connected
- [ ] The two words mean the same
> The converse fails: the slide's example is connected but has no path from $d$ to $a$.

### Which representation takes $\Theta(n + m)$ memory?
- [ ] The adjacency matrix
- [ ] The incidence matrix
- [x] The successor lists
> The adjacency matrix takes $\Theta(n^2)$ and the incidence matrix $\Theta(nm)$.

## Practice

1. Why can a QCM answer "row 1 leaves, ratio $4/0$" never be right?
   <details><summary>Solution</summary>

   An entry of 0 means the entering variable does not use that resource at all. It can grow without that row ever stopping it, so the row gives no ratio. Only entries $> 0$ count.

   </details>

2. Write the dual of $\max Z = 3x_1 + 2x_2$ with $x_1 + x_2 \le 4$ (1), $x_1 - x_2 = 1$ (2), $x_1 \ge 0$ and $x_2$ free. Give the sign of each dual variable and the type of each dual constraint.
   <details><summary>Solution</summary>

   $\min W = 4y_1 + y_2$. Row (1) is $\le$ in a max, so $y_1 \ge 0$. Row (2) is $=$, so $y_2$ is free. $x_1 \ge 0$ gives a $\ge$ row: $y_1 + y_2 \ge 3$. $x_2$ free gives an equality: $y_1 - y_2 = 2$.

   </details>

3. Seven people each shook hands with exactly 3 others. Is it possible? Answer as you would justify a QCM choice.
   <details><summary>Solution</summary>

   No. People are vertices, handshakes are edges. The degree sum would be $7 \times 3 = 21$, odd. But it equals $2m$, which is even. This is the course's own example.

   </details>
