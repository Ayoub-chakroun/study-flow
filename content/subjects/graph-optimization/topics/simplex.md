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

Add one **slack variable** to each $\le$ constraint. It is the unused amount of that resource, and it costs 0 in $Z$.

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
2. **Entering variable**: the column with the **largest positive** $C_j - Z_j$.
3. **Leaving variable**: divide each $b$ by the entry of the entering column, only where that entry is **strictly positive**. The **smallest** ratio gives the pivot row.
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

- **Choosing the entering column from the $Z_j$ row.** The choice is made on the $C_j - Z_j$ row.
- **Taking the largest ratio, or dividing by a 0 or negative entry.** Only strictly positive entries give a ratio, and the smallest one wins.
- **Forgetting to change $C_B$ when a new variable enters the basis.** The next $Z_j$ row would then be wrong.
- **Reading the answer from the wrong column.** A basic variable's value is in **b**, and every other variable is 0.

### In one sentence

Add a slack per $\le$ row. Then the largest positive $C_j - Z_j$ enters, the smallest ratio leaves, and you stop when no $C_j - Z_j$ is positive.

## Learn (beginner)

### What you will be able to do

- Put a linear program in standard form with slack variables.
- Build the first simplex table and its two bottom rows.
- Choose the entering and leaving variables, and pivot with the rectangle rule.
- Know when to stop and read the answer from the last table.

### Step 1: the idea, walking along corners

Picture the feasible region as a cut gem. You start at the corner $(0, 0)$, where you make nothing and earn nothing. You look at the neighbouring corners and walk to one that earns more. You repeat until no neighbour is better. That corner is the best one. The simplex table is this walk, written with numbers.

<details><summary>Try it: why does the walk start at (0, 0)?</summary>

Making nothing always respects $\le$ constraints with non-negative right sides, so $(0, 0)$ is a corner you are sure to have.

</details>

### Step 2: slack variables

A table handles equations, not inequalities. So each $\le$ constraint gets a **slack variable**: what is left over of that resource. $x_1 + x_2 \le 4$ becomes $x_1 + x_2 + x_3 = 4$. A slack earns nothing, so its cost in $Z$ is 0.

At $(0, 0)$ nothing is used, so each slack equals its right side. That is why the slacks form the first **basis**.

<details><summary>Try it: write x1 + 3x2 ≤ 9 with a slack x4. What is x4 at (0, 0)?</summary>

$x_1 + 3x_2 + x_4 = 9$. At $(0, 0)$, $x_4 = 9$.

</details>

### Step 3: the two bottom rows

- $C_j$ is what one unit of variable $j$ earns.
- $Z_j$ is the column multiplied by $C_B$ and added up. Under **b**, it is the current value of $Z$.
- $C_j - Z_j$ is the **net gain** of one more unit of $j$.

A positive net gain means "making more of this raises $Z$". In a maximisation, the **largest positive** $C_j - Z_j$ enters the basis.

<details><summary>Try it: the bottom row is C_j − Z_j = (3, 2, 0, 0, 0). Which variable enters?</summary>

$x_1$, with 3, the largest positive value.

</details>

### Step 4: who leaves? The smallest ratio

You grow the entering variable until one resource runs out. For each row, divide **b** by the entry in the entering column, but only if that entry is **strictly positive**. The smallest ratio runs out first, so its row leaves. The entry at that crossing is the **pivot**.

<details><summary>Try it: b = (4, 9, 3) and the entering column is (1, 1, 1). Which row leaves?</summary>

Ratios 4, 9 and 3. The smallest is 3, so the third row leaves, and the pivot is 1.

</details>

### Step 5: pivot with the rectangle rule

1. Divide the pivot row by the pivot. Change its $C_B$ and its name to the entering variable.
2. For any other cell $a$: draw a rectangle with $a$ and the pivot at opposite corners. The other two corners are $b$ (same row as $a$) and $c$ (same column as $a$). The new value is

$$a' = a - \frac{b \times c}{\text{pivot}}$$

3. Recompute $Z_j$ and $C_j - Z_j$.

A shortcut: a row with 0 in the pivot column does not change.

<details><summary>Try it: a = 9, b = 1, c = 3, pivot = 1. What is the new value?</summary>

$9 - \frac{1 \times 3}{1} = 6$.

</details>

### Step 6: stop and read the answer

Stop when no $C_j - Z_j$ is positive. Each variable in the basis equals its value in **b**. Every other variable is 0. $Z$ is the $Z_j$ under **b**. A slack that stays in the basis tells you how much of that resource is left unused.

<details><summary>Try it: at the end, x4 is in the basis with b = 3. What does that mean?</summary>

3 units of the second resource are not used at the optimum.

</details>

### Exam recipe: one simplex iteration

1. Write the standard form: one slack per $\le$ constraint, cost 0.
2. First table: slacks in the basis, $C_B = 0$, $Z = 0$.
3. Entering: largest positive $C_j - Z_j$. Write "x? enters, because ...".
4. Leaving: ratios $b / \text{entry}$ with entry $> 0$ only. Write each ratio, circle the smallest.
5. Pivot: divide the pivot row, rectangle rule elsewhere, update $C_B$.
6. Recompute $Z_j$ and $C_j - Z_j$. Check that $Z$ went up.
7. No positive $C_j - Z_j$: stop, and write the solution with every variable and $Z$.

### Exam-style exercise, solved slowly

**Exercise.** $\max Z = 3x_1 + 2x_2$ subject to $x_1 + x_2 \le 4$, $x_1 + 3x_2 \le 9$, $x_1 \le 3$, $x_1, x_2 \ge 0$.

1. Write the standard form.
2. Solve with the simplex method.
3. Give the optimal solution and say which resource is not fully used.

**1. Standard form.** One slack per constraint, each with cost 0:

$$
\max Z = 3x_1 + 2x_2 \quad \text{s.t.} \quad
\begin{cases}
x_1 + x_2 + x_3 = 4 \\
x_1 + 3x_2 + x_4 = 9 \\
x_1 + x_5 = 3 \\
x_1, \dots, x_5 \ge 0
\end{cases}
$$

**2. The tables.**

```steps
Use Next to go from one table to the next. The cell to look at is highlighted.

step: Table 0. The basis is the slacks: $x_3 = 4$, $x_4 = 9$, $x_5 = 3$, and $Z = 0$. The largest positive $C_j - Z_j$ is 3, so $x_1$ enters.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 1 | 1 | 0 | 0 |
| 0 | $x_4$ | 9 | 1 | 3 | 0 | 1 | 0 |
| 0 | $x_5$ | 3 | 1 | 0 | 0 | 0 | 1 |
|  | $Z_j$ | 0 | 0 | 0 | 0 | 0 | 0 |
|  | $C_j - Z_j$ |  | <mark>3</mark> | 2 | 0 | 0 | 0 |

step: Ratios down the $x_1$ column: $4/1 = 4$, $9/1 = 9$, $3/1 = 3$. The smallest is 3, so $x_5$ leaves. The pivot is 1.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 4 | 1 | 1 | 1 | 0 | 0 |
| 0 | $x_4$ | 9 | 1 | 3 | 0 | 1 | 0 |
| 0 | $x_5$ | 3 | <mark>1</mark> | 0 | 0 | 0 | 1 |
|  | $Z_j$ | 0 | 0 | 0 | 0 | 0 | 0 |
|  | $C_j - Z_j$ |  | 3 | 2 | 0 | 0 | 0 |

step: Table 1, after the pivot. The $x_1$ row is copied (pivot 1). Rectangle rule, for example $b$ of $x_4$: $9 - \frac{1 \times 3}{1} = 6$. Now $Z = 3 \times 3 = 9$. 2 is still positive, so $x_2$ enters.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 1 | 0 | 1 | 1 | 0 | -1 |
| 0 | $x_4$ | 6 | 0 | 3 | 0 | 1 | -1 |
| 3 | $x_1$ | 3 | 1 | 0 | 0 | 0 | 1 |
|  | $Z_j$ | <mark>9</mark> | 3 | 0 | 0 | 0 | 3 |
|  | $C_j - Z_j$ |  | 0 | <mark>2</mark> | 0 | 0 | -3 |

step: Ratios down the $x_2$ column: $1/1 = 1$, $6/3 = 2$, and the $x_1$ row has 0, so skip it. The smallest is 1: $x_3$ leaves. The pivot is 1.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $x_3$ | 1 | 0 | <mark>1</mark> | 1 | 0 | -1 |
| 0 | $x_4$ | 6 | 0 | 3 | 0 | 1 | -1 |
| 3 | $x_1$ | 3 | 1 | 0 | 0 | 0 | 1 |
|  | $Z_j$ | 9 | 3 | 0 | 0 | 0 | 3 |
|  | $C_j - Z_j$ |  | 0 | 2 | 0 | 0 | -3 |

step: Table 2. No $C_j - Z_j$ is positive: stop. $x_2 = 1$, $x_4 = 3$, $x_1 = 3$, and $Z = 2 \times 1 + 3 \times 3 = 11$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | $x_2$ | 1 | 0 | 1 | 1 | 0 | -1 |
| 0 | $x_4$ | 3 | 0 | 0 | -3 | 1 | 2 |
| 3 | $x_1$ | 3 | 1 | 0 | 0 | 0 | 1 |
|  | $Z_j$ | <mark>11</mark> | 3 | 2 | 2 | 0 | 1 |
|  | $C_j - Z_j$ |  | 0 | 0 | -2 | 0 | -1 |
```


Two iterations: $(0, 0)$ with $Z = 0$, then $(3, 0)$ with $Z = 9$, then $(3, 1)$ with $Z = 11$. $Z$ went up each time, as it should.

**3. Solution.** $x_1 = 3$, $x_2 = 1$, $Z = 11$. The slacks: $x_3 = 0$ and $x_5 = 0$, so the first and third constraints are used up. $x_4 = 3$, so the second resource has 3 units left: $3 + 3 \times 1 = 6 \le 9$.

### Remember this

- One slack per $\le$ constraint, cost 0. The slacks are the first basis.
- Max: the largest positive $C_j - Z_j$ enters.
- Smallest ratio $b / \text{entry}$, entry $> 0$ only, leaves.
- Rectangle rule: $a' = a - (b \times c) / \text{pivot}$. A row with 0 in the pivot column stays the same.
- Stop when no $C_j - Z_j$ is positive. Basic variables read in **b**, the others are 0.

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

4. TD 2, exercise 2. $\max Z = 6x_1 + 7x_2 + 8x_3$ subject to $x_1 + 2x_2 + x_3 \le 100$, $3x_1 + 4x_2 + 2x_3 \le 120$, $2x_1 + 6x_2 + 4x_3 \le 200$ and $x_1, x_2, x_3 \ge 0$. (1) Write the standard form. (2) Give the first basic feasible solution and the first table. (3) Pivot to the optimum, with the solution and $Z$ at each iteration.
   <details><summary>Solution</summary>

   **1. Standard form.** One slack per row, each with cost 0: $x_1 + 2x_2 + x_3 + s_1 = 100$, $3x_1 + 4x_2 + 2x_3 + s_2 = 120$, $2x_1 + 6x_2 + 4x_3 + s_3 = 200$, all variables $\ge 0$, and $\max Z = 6x_1 + 7x_2 + 8x_3 + 0s_1 + 0s_2 + 0s_3$.

   **2. First solution.** Basic: $s_1 = 100$, $s_2 = 120$, $s_3 = 200$. Non-basic: $x_1 = x_2 = x_3 = 0$. $Z = 0$.

   | $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $s_1$ | $s_2$ | $s_3$ |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | 0 | $s_1$ | 100 | 1 | 2 | 1 | 1 | 0 | 0 |
   | 0 | $s_2$ | 120 | 3 | 4 | 2 | 0 | 1 | 0 |
   | 0 | $s_3$ | 200 | 2 | 6 | 4 | 0 | 0 | 1 |
   | | $Z_j$ | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
   | | $C_j - Z_j$ | | 6 | 7 | 8 | 0 | 0 | 0 |

   **3. Iteration 1.** The largest $C_j - Z_j$ is 8, so $x_3$ enters. Ratios: $100/1 = 100$, $120/2 = 60$, $200/4 = 50$. The smallest is 50, so $s_3$ leaves, and the pivot is 4. Divide the $s_3$ row by 4, then use the rectangle rule. For example, $b$ of $s_2$: $120 - (2 \times 200)/4 = 20$.

   | $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $s_1$ | $s_2$ | $s_3$ |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | 0 | $s_1$ | 50 | 1/2 | 1/2 | 0 | 1 | 0 | -1/4 |
   | 0 | $s_2$ | 20 | 2 | 1 | 0 | 0 | 1 | -1/2 |
   | 8 | $x_3$ | 50 | 1/2 | 3/2 | 1 | 0 | 0 | 1/4 |
   | | $Z_j$ | 400 | 4 | 12 | 8 | 0 | 0 | 2 |
   | | $C_j - Z_j$ | | 2 | -5 | 0 | 0 | 0 | -2 |

   Solution: $(x_1, x_2, x_3) = (0, 0, 50)$, $Z = 400$.

   **Iteration 2.** Only $x_1$ has a positive $C_j - Z_j$ (2), so it enters. Ratios: $50/(1/2) = 100$, $20/2 = 10$, $50/(1/2) = 100$. The smallest is 10, so $s_2$ leaves, and the pivot is 2.

   | $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $s_1$ | $s_2$ | $s_3$ |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | 0 | $s_1$ | 45 | 0 | 1/4 | 0 | 1 | -1/4 | -1/8 |
   | 6 | $x_1$ | 10 | 1 | 1/2 | 0 | 0 | 1/2 | -1/4 |
   | 8 | $x_3$ | 45 | 0 | 5/4 | 1 | 0 | -1/4 | 3/8 |
   | | $Z_j$ | 420 | 6 | 13 | 8 | 0 | 1 | 3/2 |
   | | $C_j - Z_j$ | | 0 | -6 | 0 | 0 | -1 | -3/2 |

   No $C_j - Z_j$ is positive: stop. The optimum is $x_1 = 10$, $x_2 = 0$, $x_3 = 45$, with $Z = 60 + 360 = 420$. The slack $s_1 = 45$: the first resource has 45 units left. Check: $10 + 45 = 55 \le 100$, $30 + 90 = 120$ and $20 + 180 = 200$.

   </details>
