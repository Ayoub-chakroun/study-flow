---
id: simplex
title: The simplex algorithm (Cj − Zj tableau)
lang: en
minutes: 35
tags: [optimization, linear-programming, simplex]
prereqs: [lp-modelling, lp-graphical]
sources:
  - title: Cours Graphe & Optimisation, partie 2 (forme standard, simplexe)
    url: https://drive.google.com/file/d/1JmdE2OLuSQS56OMylTKEfY8OO_MyYSYg/view
  - title: Cours Graphe & Optimisation, partie 1 (formulation, variables d'écart)
    url: https://drive.google.com/file/d/1LCUYL9u7-xiyvozoHO94cpRE4jUlCqwq/view
---

## Learn

The **simplex algorithm** solves a linear program (LP) with any number of variables. It starts at the corner $(0, 0)$ of the feasible region and jumps to a better neighbouring corner, until no neighbour is better. Your course writes it in a table with two bottom rows, $Z_j$ and $C_j - Z_j$. Use exactly this layout in the exam.

### Step 0: standard form

Add one **slack variable** (variable d'écart) to each $\le$ constraint. It is the unused amount of that resource, and it costs 0 in $Z$.

$$
\max Z = 300x_1 + 500x_2 \quad \text{s.c.} \quad
\begin{cases}
x_1 + x_3 = 4 \\
2x_2 + x_4 = 12 \\
3x_1 + 2x_2 + x_5 = 18 \\
x_1, \dots, x_5 \ge 0
\end{cases}
$$

The slack variables $x_3, x_4, x_5$ form the first **basis** (B). Setting $x_1 = x_2 = 0$ gives $x_3 = 4$, $x_4 = 12$, $x_5 = 18$.

### The tableau

| $C_j$ | | | 300 | 500 | 0 | 0 | 0 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $C_B$ | **B** | **b** | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| 0 | $x_3$ | 4 | 1 | 0 | 1 | 0 | 0 |
| 0 | $x_4$ | 12 | 0 | 2 | 0 | 1 | 0 |
| 0 | $x_5$ | 18 | 3 | 2 | 0 | 0 | 1 |
| | $Z_j$ | 0 | 0 | 0 | 0 | 0 | 0 |
| | $C_j - Z_j$ | | 300 | 500 | 0 | 0 | 0 |

- $C_j$: the cost of each variable in $Z$.
- $C_B$: the cost of the variable that is in the basis on that row.
- $Z_j$ of a column: multiply the column by $C_B$ and add. Under **b** this gives the current value of $Z$.

### One iteration (maximisation)

1. **Stop test.** If no $C_j - Z_j$ is positive, the solution is optimal.
2. **Entering variable** (variable entrante): the column with the **largest positive** $C_j - Z_j$.
3. **Leaving variable** (variable sortante): divide each $b$ by the entry of the entering column, only where that entry is **strictly positive**. The **smallest** ratio gives the pivot row.
4. **Pivot.** Divide the pivot row by the pivot. Update every other cell with the **rectangle rule**:

$$
a' = a - \frac{b \times c}{\text{pivot}}
$$

Here $b$ is on the same row as $a$ but in the pivot column, and $c$ is in the same column as $a$ but on the pivot row.

5. Recompute $Z_j$ and $C_j - Z_j$, then go back to step 1.

### Worked example (from the course)

**Iteration 1.** The largest $C_j - Z_j$ is 500, so $x_2$ enters. Ratios: $x_3$ row has 0 (skip), $12/2 = 6$, $18/2 = 9$. The smallest is 6, so $x_4$ leaves. The pivot is 2.

The $x_5$ row changes with the rectangle rule. For $b$: $18 - \frac{2 \times 12}{2} = 6$. For $x_4$: $0 - \frac{2 \times 1}{2} = -1$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 0 | 1 | 0 | 0 |
| 500 | $x_2$ | 6 | 0 | 1 | 0 | 1/2 | 0 |
| 0 | $x_5$ | 6 | 3 | 0 | 0 | -1 | 1 |
| | $Z_j$ | 3000 | 0 | 500 | 0 | 250 | 0 |
| | $C_j - Z_j$ | | 300 | 0 | 0 | -250 | 0 |

We are at $(0, 6)$ with $Z = 3000$. There is still a positive value (300), so we go on.

**Iteration 2.** $x_1$ enters. Ratios: $4/1 = 4$, $x_2$ row has 0 (skip), $6/3 = 2$. So $x_5$ leaves and the pivot is 3.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 2 | 0 | 0 | 1 | 1/3 | -1/3 |
| 500 | $x_2$ | 6 | 0 | 1 | 0 | 1/2 | 0 |
| 300 | $x_1$ | 2 | 1 | 0 | 0 | -1/3 | 1/3 |
| | $Z_j$ | 3600 | 300 | 500 | 0 | 150 | 100 |
| | $C_j - Z_j$ | | 0 | 0 | 0 | -150 | -100 |

No $C_j - Z_j$ is positive: stop. The optimum is $x_1 = 2$, $x_2 = 6$, $Z = 3600$. The slack $x_3 = 2$ means 2 units of the first resource stay unused.

```steps
Go through the same example one move at a time.

step: Start at $(0, 0)$ with $Z = 0$. The slacks $x_3, x_4, x_5$ are the basis.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 0 | 1 | 0 | 0 |
| 0 | $x_4$ | 12 | 0 | 2 | 0 | 1 | 0 |
| 0 | $x_5$ | 18 | 3 | 2 | 0 | 0 | 1 |
|  | $Z_j$ | 0 | 0 | 0 | 0 | 0 | 0 |
|  | $C_j - Z_j$ |  | 300 | 500 | 0 | 0 | 0 |

step: The largest $C_j - Z_j$ is 500, under $x_2$. So $x_2$ enters.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 0 | 1 | 0 | 0 |
| 0 | $x_4$ | 12 | 0 | 2 | 0 | 1 | 0 |
| 0 | $x_5$ | 18 | 3 | 2 | 0 | 0 | 1 |
|  | $Z_j$ | 0 | 0 | 0 | 0 | 0 | 0 |
|  | $C_j - Z_j$ |  | 300 | <mark>500</mark> | 0 | 0 | 0 |

step: Ratios down the $x_2$ column: $12/2 = 6$ and $18/2 = 9$ (the $x_3$ row has 0, skip it). 6 is smaller, so $x_4$ leaves, and the pivot is 2.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 0 | 1 | 0 | 0 |
| 0 | $x_4$ | 12 | 0 | <mark>2</mark> | 0 | 1 | 0 |
| 0 | $x_5$ | 18 | 3 | 2 | 0 | 0 | 1 |
|  | $Z_j$ | 0 | 0 | 0 | 0 | 0 | 0 |
|  | $C_j - Z_j$ |  | 300 | 500 | 0 | 0 | 0 |

step: Pivot: divide the $x_2$ row by 2, use the rectangle rule elsewhere. Now $(0, 6)$, $Z = 3000$. 300 is still positive.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 0 | 1 | 0 | 0 |
| 500 | $x_2$ | 6 | 0 | 1 | 0 | 1/2 | 0 |
| 0 | $x_5$ | 6 | 3 | 0 | 0 | -1 | 1 |
|  | $Z_j$ | <mark>3000</mark> | 0 | 500 | 0 | 250 | 0 |
|  | $C_j - Z_j$ |  | 300 | 0 | 0 | -250 | 0 |

step: $x_1$ enters (300). Ratios: $4/1 = 4$ and $6/3 = 2$. So $x_5$ leaves, and the pivot is 3.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 0 | 1 | 0 | 0 |
| 500 | $x_2$ | 6 | 0 | 1 | 0 | 1/2 | 0 |
| 0 | $x_5$ | 6 | <mark>3</mark> | 0 | 0 | -1 | 1 |
|  | $Z_j$ | 3000 | 0 | 500 | 0 | 250 | 0 |
|  | $C_j - Z_j$ |  | <mark>300</mark> | 0 | 0 | -250 | 0 |

step: No $C_j - Z_j$ is positive: stop. The optimum is $x_1 = 2$, $x_2 = 6$, $Z = 3600$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 2 | 0 | 0 | 1 | 1/3 | -1/3 |
| 500 | $x_2$ | 6 | 0 | 1 | 0 | 1/2 | 0 |
| 300 | $x_1$ | 2 | 1 | 0 | 0 | -1/3 | 1/3 |
|  | $Z_j$ | <mark>3600</mark> | 300 | 500 | 0 | 150 | 100 |
|  | $C_j - Z_j$ |  | 0 | 0 | 0 | -150 | -100 |
```

<figure class="fig">
<svg viewBox="0 0 340 282" role="img" aria-label="Simplex steps from (0, 0) to the optimum">
<rect class="f-a" x="6" y="4" width="180" height="54" rx="6"/>
<text class="" x="96" y="27.1">(0, 0)</text>
<text class="" x="96" y="46.1">Z = 0</text>
<path class="f-line" d="M96.0,58.0 L96.0,105.0"/>
<polygon class="f-head" points="96.0,114.0 90.0,103.0 102.0,103.0"/>
<text class="f-s f-ink f-halo" x="110" y="91.0">x2 enters, x4 leaves</text>
<rect class="f-a" x="6" y="114" width="180" height="54" rx="6"/>
<text class="" x="96" y="137.1">(0, 6)</text>
<text class="" x="96" y="156.1">Z = 3000</text>
<path class="f-line" d="M96.0,168.0 L96.0,215.0"/>
<polygon class="f-head" points="96.0,224.0 90.0,213.0 102.0,213.0"/>
<text class="f-s f-ink f-halo" x="110" y="201.0">x1 enters, x5 leaves</text>
<rect class="f-g" x="6" y="224" width="180" height="54" rx="6"/>
<text class="" x="96" y="247.1">(2, 6)</text>
<text class="" x="96" y="266.1">Z = 3600 ✔</text>
</svg>
</figure>
<p class="caption">Each iteration is one jump to a better corner of the feasible region.</p>

<details><summary>Check yourself: in iteration 1, why is the x3 row skipped in the ratio test?</summary>

Its entry in the $x_2$ column is 0. Growing $x_2$ never uses that resource, so it never limits $x_2$. Only strictly positive entries give a ratio.

</details>

### Minimisation

Same table, but the rules flip: the entering variable has the **most negative** $C_j - Z_j$, and you stop when every $C_j - Z_j \ge 0$. Constraints with $\ge$ need artificial variables: see the next lesson (Big M method).

### Common mistakes

- Choosing the entering column from the $Z_j$ row instead of the $C_j - Z_j$ row.
- Taking the largest ratio, or dividing by a 0 or negative entry.
- Forgetting to change $C_B$ when a new variable enters the basis.
- Reading the answer from the wrong column: a basic variable's value is in **b**, every other variable is 0.

## Learn (beginner)

### Walking along the edges

Picture the feasible region as a cut gem. You start at the corner $(0,0)$, where you make nothing and earn nothing. From there you look at the neighbouring corners and walk to one that earns more. You repeat until no neighbour is better. That last corner is the best one.

The simplex algorithm is this walk, written as a table of numbers.

### Why add slack variables?

A table can only handle equations, not inequalities. So $x_1 \le 4$ becomes $x_1 + x_3 = 4$. The new variable $x_3$ is "what is left over". If you make nothing, everything is left over: $x_3 = 4$. That's why the slack variables are the first basis.

### What do the two bottom rows mean?

- $Z_j$ is what you **lose** by making one unit of variable $j$, because it uses resources that other variables were using.
- $C_j$ is what you **earn** with one unit of $j$.
- So $C_j - Z_j$ is the **net gain** of one more unit of $j$.

A positive net gain means "making more of this raises the profit". That's why the biggest positive value enters.

### Why the smallest ratio?

You grow the entering variable until one resource runs out. Think of three water tanks emptying at different speeds: the first one to run dry stops you. The ratio $b / \text{entry}$ tells you when each tank runs dry. The smallest ratio runs dry first, so that row leaves.

### The rectangle rule in plain words

To update a cell $a$, draw a rectangle with $a$ and the pivot at opposite corners. The other two corners are $b$ and $c$. The new value is $a - (b \times c) / \text{pivot}$.

Example from the course: $a = 18$, $b = 2$, $c = 12$, pivot $= 2$. New value: $18 - (2 \times 12)/2 = 6$.

### When do I stop?

When the $C_j - Z_j$ row has no positive number: no variable can raise the profit any more. Read the answer: each basic variable equals its value in **b**, every other variable is 0, and $Z$ is the $Z_j$ under **b**.

### Mistakes students make

- Forgetting to update the whole table after the pivot.
- Not changing $C_B$ for the row whose variable changed.
- Stopping when there is still a positive $C_j - Z_j$.

### Check yourself

<details><summary>In the first table, which variable enters and why?</summary>

$x_2$, because its $C_j - Z_j = 500$ is the largest positive value.

</details>

<details><summary>What is the value of x4 at the optimum?</summary>

0. It is not in the final basis, so it is a non-basic variable, and non-basic variables are 0.

</details>

### In one sentence

Largest positive $C_j - Z_j$ enters, smallest positive ratio leaves, pivot with the rectangle rule, and stop when no $C_j - Z_j$ is positive.

## Key points

- Standard form: one slack variable (cost 0) per $\le$ constraint; the slacks are the first basis.
- $Z_j$ = sum of ($C_B$ × column); $C_j - Z_j$ is the net gain of one unit of $j$.
- Max: the largest positive $C_j - Z_j$ enters; stop when none is positive.
- Min: the most negative $C_j - Z_j$ enters; stop when all are $\ge 0$.
- Leaving variable: smallest ratio $b / \text{entry}$, with entry $> 0$ only.
- Rectangle rule: $a' = a - (b \times c)/\text{pivot}$.
- Course example: $(0,0) \to (0,6) \to (2,6)$, $Z = 3600$.

## Cards

Q: What is a slack variable (variable d'écart)?
A: The unused amount of a resource. It turns a $\le$ constraint into an equation and costs 0 in $Z$.

Q: Which variables start in the basis?
A: The slack variables.

Q: How do you compute $Z_j$?
A: Multiply the column by the $C_B$ column and add. Under **b** it gives the current $Z$.

Q: Entering variable in a maximisation?
A: The column with the largest positive $C_j - Z_j$.

Q: Entering variable in a minimisation?
A: The column with the most negative $C_j - Z_j$.

Q: How do you choose the leaving variable?
A: The smallest ratio $b / \text{entry}$, using only strictly positive entries of the entering column.

Q: State the rectangle rule.
A: $a' = a - (b \times c)/\text{pivot}$, with $b$ on $a$'s row in the pivot column and $c$ in $a$'s column on the pivot row.

Q: When does simplex stop when maximising?
A: When no $C_j - Z_j$ is positive.

Q: Course example optimum ($\max 300x_1 + 500x_2$)?
A: $x_1 = 2$, $x_2 = 6$, $Z = 3600$.

## Quiz

### In the first table, $C_j - Z_j = (300, 500, 0, 0, 0)$. Which variable enters?
- [ ] $x_1$
- [x] $x_2$
- [ ] $x_3$
> When maximising, the largest positive $C_j - Z_j$ enters: 500, so $x_2$.

### The entering column is $(0, 2, 2)$ and $b = (4, 12, 18)$. Which row leaves?
- [ ] The $x_3$ row, ratio 4/0
- [x] The $x_4$ row, ratio 6
- [ ] The $x_5$ row, ratio 9
> A 0 entry gives no ratio. Between 6 and 9, the smallest wins.

### Rectangle rule: $a = 18$, $b = 2$, $c = 12$, pivot $= 2$. What is $a'$?
- [ ] 12
- [x] 6
- [ ] 9
> $18 - (2 \times 12)/2 = 18 - 12 = 6$.

### When do you stop a maximisation?
- [ ] When every $Z_j$ is 0
- [x] When no $C_j - Z_j$ is positive
- [ ] After two iterations
> A positive $C_j - Z_j$ means profit can still grow.

### In a minimisation, which variable enters?
- [ ] The largest positive $C_j - Z_j$
- [x] The most negative $C_j - Z_j$
- [ ] The smallest $C_j$
> The rules flip: a negative net value lowers the cost.

## Practice

1. Solve with the $C_j - Z_j$ table: $\max Z = 50x_1 + 60x_2$, s.c. $x_1 + 2x_2 \le 8$, $2x_1 + 2x_2 \le 10$, $9x_1 + 4x_2 \le 36$ (course example from part 1).
   <details><summary>Solution</summary>

   Slacks $x_3, x_4, x_5$. First table: $C_j - Z_j = (50, 60, 0, 0, 0)$, so $x_2$ enters. Ratios $8/2 = 4$, $10/2 = 5$, $36/4 = 9$: $x_3$ leaves (pivot 2).

   Second table: $x_2 = 4$, $x_4 = 2$, $x_5 = 20$, $Z = 240$, $C_j - Z_j = (20, 0, -30, 0, 0)$. So $x_1$ enters. Ratios: $x_2$ row $4/(1/2) = 8$, $x_4$ row $2/1 = 2$, $x_5$ row $20/7 \approx 2.86$: $x_4$ leaves (pivot 1).

   Third table: $x_1 = 2$, $x_2 = 3$, $x_5 = 6$, $Z = 280$, $C_j - Z_j = (0, 0, -10, -20, 0)$. No positive value: optimal, $x_1 = 2$, $x_2 = 3$, $Z = 280$.

   </details>

2. Why can't you compute a ratio when the entry is negative?
   <details><summary>Solution</summary>

   A negative entry means that resource grows when the entering variable grows, so it never runs out. It can't limit the variable. Only strictly positive entries give a limit.

   </details>

3. In the final course table, $C_j - Z_j$ is $-150$ under $x_4$. What does it mean?
   <details><summary>Solution</summary>

   Forcing one unit of $x_4$ (leaving one unit of the second resource unused) would lower $Z$ by 150. It is also the shadow price of that resource, which you will meet again in duality.

   </details>
