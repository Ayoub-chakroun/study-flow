---
id: simplex-big-m
title: Big M method and special cases of the simplex
lang: en
minutes: 35
tags: [optimization, linear-programming, simplex, big-m]
prereqs: [simplex]
sources:
  - title: Cours Graphe & Optimisation, partie 3 (variables artificielles, Big M, cas particuliers)
    url: https://drive.google.com/file/d/1NOQ0kOhD-Q3ePuSM4HYe6qGXb-Un-YoY/view
---

## Learn

The plain simplex starts from the slack variables. That only works when every constraint is $\le$ with $b \ge 0$. With a $\ge$ or an $=$ constraint, setting $x_1 = x_2 = 0$ breaks positivity, so there is no starting basis. The fix is to add **artificial variables** and push them out with a huge penalty $M$.

### Step 1: make every $b$ positive

If a right-hand side is negative, multiply the whole constraint by $-1$ and flip the sign:

$$
-9x_1 - 3x_2 \ge -27 \;\Longrightarrow\; 9x_1 + 3x_2 \le 27
$$

### Step 2: standard form with artificial variables

| Constraint | Add | Example |
| --- | --- | --- |
| $\le b$ | $+$ slack | $9x_1 + 3x_2 + x_4 = 27$ |
| $\ge b$ | $-$ surplus $+$ artificial | $2x_1 + 2x_2 - x_3 + t_1 = 8$ |
| $= b$ | $+$ artificial | $x_2 + t_2 = 3$ |

Each artificial variable $t_i$ goes into $Z$ with a penalty that makes it very bad:

- **Max**: $-Mt_i$. Example: $\max Z = 4x_1 + 5x_2 - Mt_1 - Mt_2$.
- **Min**: $+Mt_i$. Example: $\min Z = 24x_1 + 20x_2 + Mt_1 + Mt_2$.

$M$ is a number bigger than anything else, so the simplex removes the $t_i$ first. The starting basis is made of the slacks of $\le$ rows and the $t_i$ of the other rows.

### Step 3: run the simplex with M in the numbers

$Z_j$ and $C_j - Z_j$ now contain $M$. To compare them, look at the $M$ part first: $5 + 3M$ is bigger than $4 + 2M$, because $3M > 2M$.

**Course example (max).** $\max Z = 4x_1 + 5x_2$, s.c. $2x_1 + 2x_2 \ge 8$, $x_2 = 3$, $9x_1 + 3x_2 \le 27$.

First table: basis $t_1, t_2, x_4$ with $C_B = -M, -M, 0$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $t_1$ | $t_2$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $-M$ | $t_1$ | 8 | 2 | 2 | -1 | 0 | 1 | 0 |
| $-M$ | $t_2$ | 3 | 0 | 1 | 0 | 0 | 0 | 1 |
| 0 | $x_4$ | 27 | 9 | 3 | 0 | 1 | 0 | 0 |
| | $Z_j$ | $-11M$ | $-2M$ | $-3M$ | $M$ | 0 | $-M$ | $-M$ |
| | $C_j - Z_j$ | | $4+2M$ | $5+3M$ | $-M$ | 0 | 0 | 0 |

The path of the iterations:

1. $x_2$ enters ($5 + 3M$ is largest). Ratios $8/2 = 4$, $3/1 = 3$, $27/3 = 9$: $t_2$ leaves. Point $(0, 3)$.
2. $x_1$ enters ($4 + 2M$). Ratios $2/2 = 1$, $18/9 = 2$: $t_1$ leaves. Point $(1, 3)$, $Z = 19$. Both artificial variables are gone.
3. $x_3$ enters ($C_j - Z_j = 2$). Only the $x_4$ row has a positive entry: $x_4$ leaves. Point $(2, 3)$.

Final: $x_1 = 2$, $x_2 = 3$, $x_3 = 2$, $Z = 23$, and every $C_j - Z_j \le 0$.

<details><summary>Check yourself: why is x2 = 3 handled with an artificial variable and not a slack?</summary>

An equality has no room for a slack: nothing can be "left over". But $x_2 = 0$ at the start would break $x_2 = 3$, so you need an artificial $t_2$ to start the table.

</details>

### Minimisation with Big M

Course example: $\min Z = 24x_1 + 20x_2$, s.c. $x_1 + x_2 \ge 30$, $x_1 + 2x_2 \ge 40$.

1. First $C_j - Z_j$: $24 - 2M$, $20 - 3M$, $M$, $M$. The most negative is $20 - 3M$: $x_2$ enters. Ratios $30$ and $20$: $t_2$ leaves.
2. Now $C_j - Z_j$ has $14 - M/2$ under $x_1$ and $10 - M/2$ under $x_4$. The most negative is $10 - M/2$: $x_4$ enters, $t_1$ leaves.
3. Last row: $4, 0, 20, 0$. Nothing negative: optimal.

Answer: $x_1 = 0$, $x_2 = 30$, $Z = 600$.

### Special cases

| What you see in the table | Meaning |
| --- | --- |
| An artificial variable is still in the basis with a value $> 0$ at the end | **No feasible solution** |
| A column could enter, but all its entries are $\le 0$ (no ratio) | **Unbounded**: $Z \to +\infty$ (max) |
| At the optimum, a **non-basic** variable has $C_j - Z_j = 0$ | **Multiple optimal solutions** |
| At the optimum, a **basic** variable is equal to 0 | **Degenerate solution** |

**Multiple solutions (course).** $\max Z = x_1 - x_2$ with $-2x_1 + x_2 \le 4$, $x_1 - x_2 \le 4$, $x_1 + x_2 \le 10$. The first optimum is $(4, 0)$ with $Z = 4$. The non-basic $x_2$ has $C_j - Z_j = 0$. Making it enter gives $(7, 3)$, also with $Z = 4$. Every point of the segment between them is optimal.

**No solution (course).** $\min Z = -x_1 + x_2$ with $2x_1 - x_2 \ge -2$, $x_1 - 2x_2 \le -8$, $x_1 + x_2 \le 5$. First make each $b \ge 0$: the first two rows become $-2x_1 + x_2 \le 2$ and $-x_1 + 2x_2 \ge 8$. Only the second needs an artificial $t$, and it is a min, so $Z$ gets $+Mt$.

- $x_2$ enters ($1 - 2M$). Ratios $2$, $4$ and $5$: the slack of row 1 leaves.
- $x_1$ enters ($1 - 3M$). Ratios $4/3$ and $1$: the slack of row 3 leaves.
- Now no $C_j - Z_j$ is negative, so the table is final. But $t = 1$ is still in the basis, so the problem has no feasible solution.

The course slides have two small slips. The standard form is headed "Max", but it is the same min problem: the tables say Min, and $+Mt$ is the min penalty. In the second table, the $Z_j$ under $b$ still reads $8M$. It should be $2 + 4M$.

**Unbounded (course).** $\max Z = 10x_1 + 14x_2$ with $x_1 + x_2 \ge 12$, $x_1 \ge 8$, $x_2 \le 6$. Nothing stops $x_1$ from growing. In the table, the column with $C_j - Z_j = 10$ has entries $(0, -1, -1)$: no leaving variable, so the maximum is $+\infty$.

### The two-phase method

The course plan also names the simplex in **two phases**, and part 3 shows it as a flowchart. It handles the same $\ge$ and $=$ rows, but without a symbol $M$ in the numbers.

- **Phase 1.** Keep the same standard form with artificial variables. Replace the real objective with $\min W = t_1 + t_2 + \dots$, the sum of the artificial variables. Run the simplex on $W$.
- **End of phase 1.** If the optimum gives $W > 0$, an artificial variable cannot reach 0, so the problem has **no feasible solution**. If $W = 0$, every artificial variable is 0 and the final basis is a feasible start.
- **Phase 2.** Delete the artificial columns, put the real objective back in the $C_j$ row, recompute $Z_j$ and $C_j - Z_j$, and keep pivoting as usual.

```mermaid
graph TD
  S[Standard form with artificial variables] --> P1[Phase 1: min W = sum of artificials]
  P1 --> Q{W = 0 at the optimum?}
  Q -- no --> N[No feasible solution]
  Q -- yes --> D[Drop the artificial columns]
  D --> P2[Phase 2: simplex on the real Z]
```
<p class="caption">Phase 1 only looks for a feasible corner. Phase 2 then finds the best one.</p>

Take the course example $\max Z = 4x_1 + 5x_2$ with $2x_1 + 2x_2 \ge 8$, $x_2 = 3$ and $9x_1 + 3x_2 \le 27$. Phase 1 minimises $W = t_1 + t_2$.

Phase 2 then reaches the same optimum as Big M, $(2, 3)$ with $Z = 23$. Both methods always agree: Big M does the two phases at once, with $M$ playing the role of $W$.

<details><summary>Check yourself: phase 1 ends with W = 2. What do you conclude?</summary>

An artificial variable is still positive at its best, so the constraints cannot all hold. The problem has no feasible solution, and phase 2 is not run.

</details>

### What each exam question asks

The past papers ask the same chain of questions every time. Here is what each one wants.

| Question | What to write |
| --- | --- |
| Put the problem in standard form | One equation per constraint: $+$ slack for $\le$, $-$ surplus for $\ge$, nothing for $=$. All variables $\ge 0$. |
| Can we get an initial basic solution? Why? | No, as soon as one row is $\ge$ or $=$. At the origin its surplus would equal $-b$, which is negative. |
| Introduce the artificial variables | Add $+a_i$ to every $\ge$ and $=$ row. Add $-Ma_i$ (max) or $+Ma_i$ (min) to $Z$. |
| First basic feasible solution | Basic: the slacks of the $\le$ rows and the $a_i$, equal to their $b$. Non-basic: all the others, equal to 0. Give $Z$. |
| Initial tableau | One row per basic variable, then the $Z_j$ row and the $C_j - Z_j$ row. |
| Pivot to the optimum | At each iteration: entering variable, leaving variable, the new point and its $Z$. |

The papers write the artificial variables $a_i$ and the surplus variables $e_i$. The course writes them $t_i$ and $x_3, x_4, \dots$. Both are fine.

### Computing the $Z_j$ row with $M$

$Z_j$ is the sum, down column $j$, of "$C_B$ of the row times the entry". With $M$ in $C_B$, keep the $M$ terms and the plain numbers apart.

Course example (max), first table: under $x_2$ the column is $(2, 1, 3)$ and $C_B = (-M, -M, 0)$. So $Z_2 = -2M - M + 0 = -3M$, and $C_2 - Z_2 = 5 + 3M$.

The $b$ cell of the $Z_j$ row is the current value of $Z$. While it contains $M$, an artificial variable is still in the basis, and the point is not a real solution yet.

<details><summary>Check yourself: first table of a min problem, C_B = (M, M), column of x1 = (1, 1), c1 = 24. What is C1 − Z1?</summary>

$Z_1 = M + M = 2M$, so $C_1 - Z_1 = 24 - 2M$. It is negative, so $x_1$ is a candidate to enter in a minimisation.

</details>

### Worked example: a max problem with a $\ge$ constraint

**Task.** $\max Z = 3x_1 + 4x_2$ subject to $x_1 + x_2 \le 10$ (1), $x_1 + 3x_2 \le 18$ (2), $2x_1 + x_2 \ge 8$ (3) and $x_1, x_2 \ge 0$. Solve it with the Big M method and give the quantities to produce.

**Step 1: standard form.**

- (1): $x_1 + x_2 + s_1 = 10$
- (2): $x_1 + 3x_2 + s_2 = 18$
- (3): $2x_1 + x_2 - e_3 + a_3 = 8$
- $\max Z = 3x_1 + 4x_2 - Ma_3$

**Step 2: why an artificial variable.** At the origin, row (3) without $a_3$ gives $e_3 = -8$, which is negative. So $e_3$ cannot start the basis, and $a_3$ does that job.

**Steps 3 to 6: the tables.** Use Next to go from one table to the next. The pivot and the entering $C_j - Z_j$ are highlighted.

```steps
step: **Iteration 0.** $s_1 = 10$, $s_2 = 18$, $a_3 = 8$ start the basis, and $Z = -8M$. $3 + 2M$ is the largest, because $2M > M$, so $x_1$ enters. Ratios: $10/1 = 10$, $18/1 = 18$, $8/2 = 4$. The smallest is 4, so $a_3$ leaves. Pivot 2.

| $C_B$ | B | b | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $e_3$ | $a_3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $s_1$ | 10 | 1 | 1 | 1 | 0 | 0 | 0 |
| 0 | $s_2$ | 18 | 1 | 3 | 0 | 1 | 0 | 0 |
| $-M$ | $a_3$ | 8 | <mark>2</mark> | 1 | 0 | 0 | -1 | 1 |
|  | $Z_j$ | $-8M$ | $-2M$ | $-M$ | 0 | 0 | $M$ | $-M$ |
|  | $C_j - Z_j$ |  | <mark>$3 + 2M$</mark> | $4 + M$ | 0 | 0 | $-M$ | 0 |

step: **Iteration 1.** The point is $(4, 0)$ with $Z = 12$. $a_3$ is gone, so this point is feasible. $x_2$ enters ($5/2$). Ratios: $6/(1/2) = 12$, $14/(5/2) = 5.6$, $4/(1/2) = 8$. So $s_2$ leaves. Pivot $5/2$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $e_3$ | $a_3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $s_1$ | 6 | 0 | 1/2 | 1 | 0 | 1/2 | -1/2 |
| 0 | $s_2$ | 14 | 0 | <mark>5/2</mark> | 0 | 1 | 1/2 | -1/2 |
| 3 | $x_1$ | 4 | 1 | 1/2 | 0 | 0 | -1/2 | 1/2 |
|  | $Z_j$ | 12 | 3 | 3/2 | 0 | 0 | -3/2 | 3/2 |
|  | $C_j - Z_j$ |  | 0 | <mark>5/2</mark> | 0 | 0 | 3/2 | $-3/2 - M$ |

step: **Iteration 2.** The point is $(1.2, 5.6)$ with $Z = 26$. $e_3$ enters ($C_j - Z_j = 1$). Its positive entries give $(16/5)/(2/5) = 8$ and $(28/5)/(1/5) = 28$. So $s_1$ leaves. Pivot $2/5$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $e_3$ | $a_3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $s_1$ | 16/5 | 0 | 0 | 1 | -1/5 | <mark>2/5</mark> | -2/5 |
| 4 | $x_2$ | 28/5 | 0 | 1 | 0 | 2/5 | 1/5 | -1/5 |
| 3 | $x_1$ | 6/5 | 1 | 0 | 0 | -1/5 | -3/5 | 3/5 |
|  | $Z_j$ | 26 | 3 | 4 | 0 | 1 | -1 | 1 |
|  | $C_j - Z_j$ |  | 0 | 0 | 0 | -1 | <mark>1</mark> | $-1 - M$ |

step: **Iteration 3.** Every $C_j - Z_j$ is $\le 0$: optimal. $x_1 = 6$, $x_2 = 4$, $Z = 34$, and the surplus $e_3 = 8$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $e_3$ | $a_3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $e_3$ | 8 | 0 | 0 | 5/2 | -1/2 | 1 | -1 |
| 4 | $x_2$ | 4 | 0 | 1 | -1/2 | 1/2 | 0 | 0 |
| 3 | $x_1$ | 6 | 1 | 0 | 3/2 | -1/2 | 0 | 0 |
|  | $Z_j$ | 34 | 3 | 4 | 5/2 | 1/2 | 0 | 0 |
|  | $C_j - Z_j$ |  | 0 | 0 | -5/2 | -1/2 | 0 | $-M$ |

```

| Iteration | Enters / leaves | Point $(x_1, x_2)$ | $Z$ |
| --- | --- | --- | --- |
| 0 | start | $(0, 0)$, not real yet | $-8M$ |
| 1 | $x_1$ / $a_3$ | $(4, 0)$ | 12 |
| 2 | $x_2$ / $s_2$ | $(1.2, 5.6)$ | 26 |
| 3 | $e_3$ / $s_1$ | $(6, 4)$ | **34** |

**Answer.** Produce $x_1 = 6$ and $x_2 = 4$, for $Z = 34$.

**Check the result.** (1): $6 + 4 = 10$, tight. (2): $6 + 12 = 18$, tight. (3): $12 + 4 = 16 \ge 8$, with surplus $e_3 = 8$, as in the table. $Z = 18 + 16 = 34$.

### Common mistakes

- **Writing $+Ma$ in a max problem.** The penalty must hurt: $-Ma$ in a max, $+Ma$ in a min.
- **Forgetting the surplus variable.** A $\ge$ row needs $-e$ **and** $+a$. Without $-e$, the row would force an equality.
- **Comparing $4 + 2M$ and $5 + 3M$ by the constants.** Compare the $M$ parts first. Constants only break a tie.
- **Using the max rule in a min problem.** In a min, the most negative $C_j - Z_j$ enters, and you stop when none is negative.
- **Answering "no" without a reason.** For "can we start a basis?", show the negative value: at the origin, the surplus would be $-b$.
- **Stopping as soon as the artificial variables leave.** That point is only feasible. Keep pivoting until no $C_j - Z_j$ improves $Z$.
- **Taking a ratio on a zero or negative entry.** Only strictly positive entries of the entering column give a ratio.

### In one sentence

Rows the origin does not satisfy get an artificial variable with a huge penalty $M$; the simplex pushes it out, then finds the real optimum.

## Learn (beginner)

### What you will be able to do

- Put a problem with $\ge$ or $=$ constraints in standard form, with surplus and artificial variables.
- Say why the plain simplex cannot start, and prove it in one line.
- Write the first basic feasible solution and the first table, with $M$ in it.
- Pivot to the optimum, giving the point and $Z$ at each iteration.
- Recognise the special cases: no solution, unbounded, several optima.

### Step 1: why the plain simplex gets stuck

The simplex walks from corner to corner of the feasible region. It always starts at the corner where every real variable is 0. We call that corner the **origin**, the point $(0, 0)$.

For $x_1 + x_2 \le 30$, the origin is fine: you use nothing, so 30 is left over. For $x_1 + x_2 \ge 30$, the origin breaks the rule, because $0 \ge 30$ is false. It is like a club that asks for at least 30 visits: zero visits do not count.

<details><summary>Try it: is the origin allowed for 3x1 + 2x2 ≥ 6? For x1 − x2 ≤ 4?</summary>

For $3x_1 + 2x_2 \ge 6$: no, because $0 \ge 6$ is false. For $x_1 - x_2 \le 4$: yes, because $0 \le 4$ is true. Only the first one needs the trick of this lesson.

</details>

### Step 2: three kinds of constraint, three extra variables

Each inequality becomes an equation by adding a variable that measures the gap.

- A **slack** $s$ is what is left over under a $\le$ limit: $x_1 + x_2 + s_1 = 30$.
- A **surplus** $e$ is the extra above a $\ge$ minimum. It comes with a minus sign: $x_1 + x_2 - e_1 = 30$.
- An $=$ row has no gap, so it gets no gap variable.

Now put the origin in $x_1 + x_2 - e_1 = 30$. You get $-e_1 = 30$, so $e_1 = -30$. A variable can never be negative, so the surplus cannot start the table. This is the exact answer to "can we get an initial basic solution?".

<details><summary>Try it: write 2x1 + x2 ≥ 8 as an equation. What would e be at the origin?</summary>

$2x_1 + x_2 - e = 8$. At the origin, $-e = 8$, so $e = -8$. That is not allowed, so this row cannot start the table on its own.

</details>

### Step 3: the artificial helper and its penalty

An **artificial variable** $a$ is a fake helper that fills the gap at the start: $x_1 + x_2 - e_1 + a_1 = 30$. At the origin, $a_1 = 30$, and every variable is positive. Every $\ge$ row and every $=$ row gets one. The course also writes it $t$.

The helper is fake, so it must be gone at the end. We give it a huge cost $M$, bigger than any number in the problem. Think of a parking fine of a million: you move the car as soon as you can.

- In a **max**: add $-Ma$ to $Z$, because it eats the profit.
- In a **min**: add $+Ma$ to $Z$, because it adds cost.

<details><summary>Try it: write Z for min Z = 10x1 + 15x2 with two artificial variables.</summary>

$\min Z = 10x_1 + 15x_2 + Ma_1 + Ma_2$. It is a plus sign, because a minimisation hates a big cost and will push $a_1$ and $a_2$ out.

</details>

### Step 4: the first table

The first **basis** is the list of variables that are not zero at the start. It holds the slack of each $\le$ row and the artificial variable of each other row. These are the **basic** variables. All the others are **non-basic**, and they equal 0.

Example: $\min Z = 10x_1 + 15x_2$, with $x_1 + x_2 \ge 8$ and $x_1 + 3x_2 \ge 12$. Basic: $a_1 = 8$ and $a_2 = 12$. Non-basic: $x_1 = x_2 = e_1 = e_2 = 0$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $a_1$ | $a_2$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $M$ | $a_1$ | 8 | 1 | 1 | -1 | 0 | 1 | 0 |
| $M$ | $a_2$ | 12 | 1 | 3 | 0 | -1 | 0 | 1 |
| | $Z_j$ | $20M$ | $2M$ | $4M$ | $-M$ | $-M$ | $M$ | $M$ |
| | $C_j - Z_j$ | | $10 - 2M$ | $15 - 4M$ | $M$ | $M$ | 0 | 0 |

Line by line: the $C_B$ column holds the cost of each basic variable, here $M$ and $M$. Under $x_1$, $Z_1 = M \times 1 + M \times 1 = 2M$, so $C_1 - Z_1 = 10 - 2M$. The $b$ cell of the $Z_j$ row is $8M + 12M = 20M$, the current $Z$.

<details><summary>Try it: check the x2 column. What are Z2 and C2 − Z2?</summary>

$Z_2 = M \times 1 + M \times 3 = 4M$, so $C_2 - Z_2 = 15 - 4M$. You multiply each entry by the $C_B$ of its own row.

</details>

### Step 5: who enters, comparing numbers with M

$M$ is huge, so the $M$ part decides. $15 - 4M$ is more negative than $10 - 2M$, because $-4M$ is far below $-2M$. Constants only matter when the $M$ parts are equal.

- **Max**: the largest positive $C_j - Z_j$ enters. Stop when all are $\le 0$.
- **Min**: the most negative $C_j - Z_j$ enters. Stop when all are $\ge 0$.

In the example, it is a min, so $x_2$ enters with $15 - 4M$.

<details><summary>Try it: in a max, which is larger, 6 + 3M or 8 + 2M?</summary>

$6 + 3M$, because $3M > 2M$ and $M$ is huge. The 8 does not matter here.

</details>

### Step 6: who leaves, and the new table

For each row with a **strictly positive** entry in the entering column, divide $b$ by that entry. The row with the smallest ratio leaves. Its entry in the entering column is the **pivot**.

In the example: ratios $8/1 = 8$ and $12/3 = 4$. So $a_2$ leaves, and the pivot is 3.

Divide the pivot row by the pivot. Every other cell $a$ follows the **rectangle rule**: $a' = a - (b \times c) / \text{pivot}$. Here $b$ sits in the pivot row, in the column of $a$. And $c$ sits in the pivot column, in the row of $a$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $a_1$ | $a_2$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $M$ | $a_1$ | 4 | 2/3 | 0 | -1 | 1/3 | 1 | -1/3 |
| 15 | $x_2$ | 4 | 1/3 | 1 | 0 | -1/3 | 0 | 1/3 |
| | $Z_j$ | $60 + 4M$ | $5 + \frac{2}{3}M$ | 15 | $-M$ | $-5 + \frac{1}{3}M$ | $M$ | $5 - \frac{1}{3}M$ |
| | $C_j - Z_j$ | | $5 - \frac{2}{3}M$ | 0 | $M$ | $5 - \frac{1}{3}M$ | 0 | $-5 + \frac{4}{3}M$ |

Line by line: the $x_2$ row is the old $a_2$ row divided by 3. In the $a_1$ row, under $x_1$: $1 - (1 \times 1)/3 = 2/3$. Under $b$: $8 - (12 \times 1)/3 = 4$. The $C_B$ of the new row is 15, the cost of $x_2$.

<details><summary>Try it: in the a1 row, compute the new e2 cell with the rectangle rule.</summary>

Old value 0. In the pivot row, column $e_2$: $b = -1$. In the pivot column, row $a_1$: $c = 1$. So $0 - (-1 \times 1)/3 = 1/3$, as in the table.

</details>

### Step 7: reading the end

- All artificial variables gone and no improving column: this is the **optimum**. Basic variables are read in the $b$ column. Non-basic variables are 0.
- An artificial variable still in the basis with a positive value: **no feasible solution**. The constraints contradict each other.
- A column wants to enter, but none of its entries is positive: **unbounded**. $Z$ can grow forever.
- At the optimum, a non-basic variable has $C_j - Z_j = 0$: **several optimal solutions**.

<details><summary>Try it: the last table of a max has all C_j − Z_j ≤ 0, but a2 = 2 is still basic. What do you conclude?</summary>

There is no feasible solution. The simplex cannot improve anymore, yet it still needs the fake helper to satisfy a constraint. So no real point satisfies all the constraints.

</details>

### Exam recipe: standard form and "can we start?"

1. Make every $b \ge 0$. If needed, multiply the row by $-1$ and flip the sign.
2. $\le$: add $+s$. $\ge$: add $-e + a$. $=$: add $+a$.
3. Add the penalty to $Z$: $-Ma$ in a max, $+Ma$ in a min.
4. "Can we start?" No for each $\ge$ row: at the origin its surplus equals $-b$, which is negative.

### Exam recipe: first solution and first table

1. Basic variables: the slacks of the $\le$ rows and the $a$ of the other rows. Each equals its $b$.
2. Non-basic variables: all the others, equal to 0. Give $Z$, which contains $M$.
3. Draw the table: $C_B$, B, b, then one column per variable.
4. Fill $Z_j$ (sum of $C_B$ times the column), then $C_j - Z_j$.

### Exam recipe: pivot to the optimum

1. Entering: the largest positive $C_j - Z_j$ (max) or the most negative (min). Look at the $M$ part first.
2. Leaving: the smallest ratio $b$ / entry, on strictly positive entries only.
3. Divide the pivot row by the pivot. Use the rectangle rule for every other cell.
4. After each iteration, write the point and its $Z$.
5. Stop when no column improves $Z$. Check every constraint with the final point.

### Exam-style exercise, solved slowly

**Exercise.** $\min Z = 10x_1 + 15x_2$ subject to $x_1 + x_2 \ge 8$, $x_1 + 3x_2 \ge 12$ and $x_1, x_2 \ge 0$.

1. Put the problem in standard form.
2. Can we get an initial basic solution from it? Why?
3. Add the artificial variables, give the first basic feasible solution and the first table.
4. Pivot to the optimum, with the solution and $Z$ at each iteration.

**1. Standard form.** Both rows are $\ge$, so each gets a surplus with a minus sign: $x_1 + x_2 - e_1 = 8$ and $x_1 + 3x_2 - e_2 = 12$, with $x_1, x_2, e_1, e_2 \ge 0$.

**2. No.** At the origin, $e_1 = -8$ and $e_2 = -12$, which are negative. The columns of $e_1$ and $e_2$ hold $-1$, so they cannot form the starting basis.

**3. Big M.** Add $a_1$ and $a_2$: $x_1 + x_2 - e_1 + a_1 = 8$ and $x_1 + 3x_2 - e_2 + a_2 = 12$. It is a min, so $\min Z = 10x_1 + 15x_2 + Ma_1 + Ma_2$.

First basic feasible solution: basic $a_1 = 8$ and $a_2 = 12$. Non-basic $x_1 = x_2 = e_1 = e_2 = 0$. $Z = 20M$. The first table is the one of Step 4.

**4. Iteration 1.** It is a min, so the most negative $C_j - Z_j$ enters: $15 - 4M$, so $x_2$. Ratios $8/1 = 8$ and $12/3 = 4$, so $a_2$ leaves. The new table is the one of Step 6. Point $(0, 4)$, $Z = 60 + 4M$. It still contains $M$, because $a_1 = 4$ is still basic.

**Iteration 2.** Under $x_1$: $5 - \frac{2}{3}M$. Under $e_2$: $5 - \frac{1}{3}M$. The first has the bigger negative $M$ part, so $x_1$ enters. Ratios: $4/(2/3) = 6$ and $4/(1/3) = 12$. So $a_1$ leaves, and the pivot is $2/3$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $a_1$ | $a_2$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 10 | $x_1$ | 6 | 1 | 0 | -3/2 | 1/2 | 3/2 | -1/2 |
| 15 | $x_2$ | 2 | 0 | 1 | 1/2 | -1/2 | -1/2 | 1/2 |
| | $Z_j$ | 90 | 10 | 15 | -15/2 | -5/2 | 15/2 | 5/2 |
| | $C_j - Z_j$ | | 0 | 0 | 15/2 | 5/2 | $M - 15/2$ | $M - 5/2$ |

Every $C_j - Z_j$ is $\ge 0$, so this is optimal for a min. Both artificial variables have left.

**Answer.** $x_1 = 6$, $x_2 = 2$, $Z = 60 + 30 = 90$.

| Iteration | Enters / leaves | Point | $Z$ |
| --- | --- | --- | --- |
| 0 | start | $(0, 0)$, not real | $20M$ |
| 1 | $x_2$ / $a_2$ | $(0, 4)$, not real yet | $60 + 4M$ |
| 2 | $x_1$ / $a_1$ | $(6, 2)$ | **90** |

**Check.** $6 + 2 = 8$ and $6 + 6 = 12$: both constraints are tight. On a graph, the corners are $(0, 8)$, $(6, 2)$ and $(12, 0)$, with costs 120, 90 and 120. The smallest is 90.

### Remember this

- $\le$: $+s$. $\ge$: $-e + a$. $=$: $+a$.
- Penalty: $-Ma$ in a max, $+Ma$ in a min.
- Compare the $M$ parts first.
- Max: largest positive enters. Min: most negative enters.
- Ratios only on strictly positive entries. The smallest leaves.
- An artificial variable still positive at the end means no solution.

## Key points

- $\ge$ constraint: $-$ surplus $+$ artificial; $=$ constraint: $+$ artificial; $\le$: $+$ slack.
- Make every $b \ge 0$ first (multiply by $-1$ and flip the sign).
- Penalty: $-Mt$ in a max, $+Mt$ in a min.
- Compare expressions with $M$ by the $M$ part first.
- Artificial variable still positive at the end: no feasible solution.
- No positive entry in the entering column: unbounded.
- Non-basic variable with $C_j - Z_j = 0$ at the optimum: multiple solutions.
- Course: $\max 4x_1 + 5x_2 \to (2, 3), Z = 23$; $\min 24x_1 + 20x_2 \to (0, 30), Z = 600$.

## Cards

Q: Why do $\ge$ and $=$ constraints need artificial variables?
A: With all variables at 0 they are violated, so there is no starting basis.

Q: Standard form of $2x_1 + 2x_2 \ge 8$?
A: $2x_1 + 2x_2 - x_3 + t_1 = 8$ (surplus $x_3$, artificial $t_1$).

Q: Standard form of $x_2 = 3$?
A: $x_2 + t_2 = 3$.

Q: Penalty of an artificial variable in a max problem?
A: $-Mt$ in $Z$.

Q: Penalty of an artificial variable in a min problem?
A: $+Mt$ in $Z$.

Q: Which is larger, $4 + 2M$ or $5 + 3M$?
A: $5 + 3M$, because the $M$ part is compared first.

Q: How does the table show that there is no feasible solution?
A: An artificial variable stays in the basis with a positive value at the optimum.

Q: How does the table show an unbounded problem?
A: A column can enter but has no strictly positive entry, so no variable can leave.

Q: How does the table show multiple optimal solutions?
A: A non-basic variable has $C_j - Z_j = 0$ at the optimum.

Q: Why can't the simplex start with the surplus of $x_1 + x_2 \ge 30$?
A: At the origin the surplus would be $-30$, and every variable must be $\ge 0$.

Q: In the first Big M table, which variables are basic?
A: The slack of each $\le$ row and the artificial variable of each $\ge$ or $=$ row.

Q: How do you compute $Z_j$ in a column?
A: Multiply each entry by the $C_B$ of its row and add them, keeping the $M$ terms apart.

Q: The artificial variables have just left the basis. Is the point optimal?
A: Not yet. It is only feasible. Keep pivoting until no $C_j - Z_j$ improves $Z$.

Q: What does phase 1 of the two-phase method minimise, and what does $W > 0$ at its end mean?
A: The sum of the artificial variables. $W > 0$ means there is no feasible solution.

Q: TD 3 exercise 2, as changed in class: what is the maximum, and why is the answer not unique?
A: $Z = 16$, at $(0, 1, 0, 1)$ and at $(0, 0, 0, 4)$. At the optimum the non-basic surplus $e_2$ has $C_j - Z_j = 0$.

Q: What is a degenerate solution?
A: An optimal table where a basic variable is equal to 0.

## Quiz

### What do you add to $x_1 + 2x_2 \ge 40$?
- [ ] A slack only
- [x] A surplus with $-$ and an artificial with $+$
- [ ] An artificial only
> A $\ge$ row needs both: $x_1 + 2x_2 - x_4 + t_2 = 40$.

### In a max problem, the first $C_j - Z_j$ row is $4+2M$, $5+3M$, $-M$, 0. Which variable enters?
- [ ] $x_1$
- [x] $x_2$
- [ ] $x_3$
> $3M > 2M$, so $5 + 3M$ is the largest.

### In a min problem, $C_j - Z_j$ is $14 - M/2$ under $x_1$ and $10 - M/2$ under $x_4$. Which enters?
- [ ] $x_1$
- [x] $x_4$
- [ ] Neither, it's optimal
> Same $M$ part, so compare constants: $10 - M/2$ is more negative.

### At the optimum, the non-basic $x_2$ has $C_j - Z_j = 0$. What does it mean?
- [ ] The problem is unbounded
- [x] There are several optimal solutions
- [ ] There is no feasible solution
> Bringing $x_2$ into the basis changes the point but not $Z$.

### In a min problem, the first $C_j - Z_j$ row is $10 - 2M$, $15 - 4M$, $M$, $M$. Which variable enters?
- [ ] $x_1$
- [x] $x_2$
- [ ] None, the table is optimal
> In a min, the most negative enters. $-4M$ is more negative than $-2M$.

### At the end, all $C_j - Z_j$ allow no improvement, but $a_2 = 2$ is still basic. What does it mean?
- [ ] The optimum is reached
- [ ] The problem is unbounded
- [x] There is no feasible solution
> The fake helper is still needed to satisfy a constraint, so no real point works.

## Practice

1. Write the standard form with Big M: $\min Z = 3x_1 + 2x_2$, s.c. $x_1 + x_2 \ge 4$, $x_1 \le 3$, $x_1 + 3x_2 = 6$.
   <details><summary>Solution</summary>

   $\min Z = 3x_1 + 2x_2 + Mt_1 + Mt_2$, s.c. $x_1 + x_2 - x_3 + t_1 = 4$, $x_1 + x_4 = 3$, $x_1 + 3x_2 + t_2 = 6$, all variables $\ge 0$. The first basis is $t_1, x_4, t_2$.

   </details>

2. Prepare $\max Z = 2x_1 + x_2$ with $-x_1 - x_2 \ge -5$ for the simplex.
   <details><summary>Solution</summary>

   Multiply by $-1$: $x_1 + x_2 \le 5$. It's a $\le$ row with $b \ge 0$, so a slack is enough: $x_1 + x_2 + x_3 = 5$. No artificial variable is needed.

   </details>

3. Check the course min example on a graph: $\min 24x_1 + 20x_2$, $x_1 + x_2 \ge 30$, $x_1 + 2x_2 \ge 40$.
   <details><summary>Solution</summary>

   The corners of the (unbounded) region are $(0, 30)$, $(20, 10)$ and $(40, 0)$. Costs: $600$, $680$, $960$. The minimum is $(0, 30)$ with $Z = 600$, the same as the simplex.

   </details>

4. Solve with the Big M method, giving each iteration: $\max Z = 2x_1 + 5x_2$ with $x_1 + x_2 \le 8$, $x_1 \ge 2$, $x_2 \le 5$ and $x_1, x_2 \ge 0$.
   <details><summary>Solution</summary>

   Standard form: $x_1 + x_2 + s_1 = 8$, $x_1 - e_2 + a_2 = 2$, $x_2 + s_3 = 5$, and $\max Z = 2x_1 + 5x_2 - Ma_2$. First basis: $s_1 = 8$, $a_2 = 2$, $s_3 = 5$, with $Z = -2M$.

   - Iteration 1: $C_j - Z_j$ is $2 + M$ under $x_1$ and 5 under $x_2$. $x_1$ enters, because of its $M$. Ratios 8 and 2: $a_2$ leaves. Point $(2, 0)$, $Z = 4$.
   - Iteration 2: $x_2$ enters with 5. Ratios $6/1 = 6$ and $5/1 = 5$: $s_3$ leaves. Point $(2, 5)$, $Z = 29$.
   - Iteration 3: $e_2$ enters with 2. Only the $s_1$ row has a positive entry, ratio 1: $s_1$ leaves. Point $(3, 5)$, $Z = 31$.

   The last row is $0, 0, -2, -3, 0, -M$ (under $x_1, x_2, s_1, s_3, e_2, a_2$), so it is optimal: $x_1 = 3$, $x_2 = 5$, $Z = 31$. Check: $3 + 5 = 8$, $3 \ge 2$ with surplus 1, $5 \le 5$.

   </details>

5. Show with the Big M table that $\max Z = x_1 + x_2$ with $x_1 + x_2 \le 2$, $x_1 + x_2 \ge 4$ and $x_1, x_2 \ge 0$ has no solution.
   <details><summary>Solution</summary>

   Standard form: $x_1 + x_2 + s_1 = 2$ and $x_1 + x_2 - e_2 + a_2 = 4$, with $\max Z = x_1 + x_2 - Ma_2$. First basis: $s_1 = 2$, $a_2 = 4$.

   $x_1$ enters with $1 + M$ (tied with $x_2$, take the first). Ratios $2/1 = 2$ and $4/1 = 4$: $s_1$ leaves. New basis: $x_1 = 2$, $a_2 = 2$. The last row is $0, 0, -1 - M, -M, 0$, so nothing can improve.

   The table stops with $a_2 = 2 > 0$ in the basis, so there is no feasible solution. It makes sense: $x_1 + x_2$ cannot be at most 2 and at least 4.

   </details>

6. TD 3, exercise 2, as changed in class. Solve with the Big M method: $\max Z = x_1 + 12x_2 + 15x_3 + 4x_4$, s.c. $x_1 + 3x_2 + 5x_3 + x_4 \le 4$, $4x_1 + 2x_2 - 2x_3 + x_4 \ge 3$, $2x_1 + 2x_3 - 2x_4 \le 5$, $x_2 - 4x_3 + x_4 \ge 1$, all $x_i \ge 0$.
   <details><summary>Solution</summary>

   Standard form: $x_1 + 3x_2 + 5x_3 + x_4 + s_1 = 4$, $4x_1 + 2x_2 - 2x_3 + x_4 - e_2 + a_2 = 3$, $2x_1 + 2x_3 - 2x_4 + s_3 = 5$ and $x_2 - 4x_3 + x_4 - e_4 + a_4 = 1$. The objective becomes $\max Z = x_1 + 12x_2 + 15x_3 + 4x_4 - Ma_2 - Ma_4$.

   First basis: $s_1 = 4$, $a_2 = 3$, $s_3 = 5$, $a_4 = 1$, so $Z = -4M$. The first $C_j - Z_j$ row is $1 + 4M$, $12 + 3M$, $15 - 6M$, $4 + 2M$ under $x_1$ to $x_4$, and $-M$ under $e_2$ and $e_4$.

   - Iteration 1: $x_1$ enters, because $4M$ is the largest $M$ part. Ratios $4$, $3/4$ and $5/2$: $a_2$ leaves. Point $(3/4, 0, 0, 0)$, but $a_4 = 1$ is still in the basis.
   - Iteration 2: $x_2$ enters with $23/2 + M$. Ratios $13/10$, $3/2$ and $1$: $a_4$ leaves. Point $(1/4, 1, 0, 0)$ with $Z = 49/4$. Both artificial variables are gone, so this point is feasible.
   - Iteration 3: $x_3$ enters with $123/2$. Ratios $3/62$ (row $s_1$) and $1/6$ (row $x_1$): $s_1$ leaves. $Z = 472/31$, about 15.2.
   - Iteration 4: $e_4$ enters with $49/31$. Ratios $3/10$ (row $x_3$) and $11/16$ (row $x_1$): $x_3$ leaves. Point $(1/10, 13/10, 0, 0)$ with $Z = 157/10$.
   - Iteration 5: $x_4$ enters with $3/10$. Ratios $1$ (row $x_1$) and $13/3$ (row $x_2$): $x_1$ leaves. Point $(0, 1, 0, 1)$ with $Z = 16$.

   The last row is $-3, 0, -5, 0, -4, 0, 0, 0, -M, -M$ under $x_1, x_2, x_3, x_4, s_1, e_2, s_3, e_4, a_2, a_4$. Nothing is positive, so $Z = 16$ is the maximum.

   The non-basic $e_2$ has $C_j - Z_j = 0$, so there are several optimal solutions. Let $e_2$ enter: only the $x_2$ row has a positive entry, so $x_2$ leaves. That gives $(0, 0, 0, 4)$, also with $Z = 16$, and every point between the two is optimal.

   Check without the table: 4 times the first constraint gives $4x_1 + 12x_2 + 20x_3 + 4x_4 \le 16$. Each coefficient of $Z$ is at most the matching one, and every $x_i \ge 0$, so $Z \le 16$. The point $(0, 1, 0, 1)$ gives $4$, $3$, $-2$ and $2$ in the four constraints, so it is feasible and reaches 16.

   </details>

7. TD 2, exercise 3. $\max Z = 12x_1 + 20x_2$ subject to $6x_1 + 10x_2 \ge 60$, $8x_1 + 25x_2 \ge 200$, $2x_1 + 8x_2 \le 80$ and $x_1, x_2 \ge 0$. (1) Write the standard form. (2) Can you start a basis from it? (3) Add the artificial variables, give the first basic feasible solution and the first table. (4) Pivot to the optimum, with the solution and $Z$ at each iteration.
   <details><summary>Solution</summary>

   **1. Standard form.** $6x_1 + 10x_2 - e_1 = 60$, $8x_1 + 25x_2 - e_2 = 200$, $2x_1 + 8x_2 + s_3 = 80$, all variables $\ge 0$.

   **2. No.** At the origin, $e_1 = -60$ and $e_2 = -200$, which are negative. Only $s_3 = 80$ is usable, so two rows have no starting variable.

   **3. Big M.** Add $a_1$ and $a_2$: $6x_1 + 10x_2 - e_1 + a_1 = 60$ and $8x_1 + 25x_2 - e_2 + a_2 = 200$. It is a max, so $\max Z = 12x_1 + 20x_2 - Ma_1 - Ma_2$. Basic: $a_1 = 60$, $a_2 = 200$, $s_3 = 80$. Non-basic: $x_1 = x_2 = e_1 = e_2 = 0$. $Z = -260M$.

   | $C_B$ | B | b | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $s_3$ | $a_1$ | $a_2$ |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | $-M$ | $a_1$ | 60 | 6 | 10 | -1 | 0 | 0 | 1 | 0 |
   | $-M$ | $a_2$ | 200 | 8 | 25 | 0 | -1 | 0 | 0 | 1 |
   | 0 | $s_3$ | 80 | 2 | 8 | 0 | 0 | 1 | 0 | 0 |
   | | $Z_j$ | $-260M$ | $-14M$ | $-35M$ | $M$ | $M$ | 0 | $-M$ | $-M$ |
   | | $C_j - Z_j$ | | $12 + 14M$ | $20 + 35M$ | $-M$ | $-M$ | 0 | 0 | 0 |

   **4. Iterations.**

   - Iteration 1: $x_2$ enters ($35M$ is the largest $M$ part). Ratios $60/10 = 6$, $200/25 = 8$, $80/8 = 10$: $a_1$ leaves, pivot 10. Point $(0, 6)$, $Z = 120 - 50M$. Not real yet: $a_2 = 50$.
   - Iteration 2: $C_j - Z_j$ is $-7M$ under $x_1$ and $2 + \frac{5}{2}M$ under $e_1$. $e_1$ enters. Ratios $50/(5/2) = 20$ (row $a_2$) and $32/(4/5) = 40$ (row $s_3$): $a_2$ leaves. Point $(0, 8)$, $Z = 160$. Both artificial variables are gone.
   - Iteration 3: $x_1$ enters with $28/5$. Its column is $8/25$, $-14/5$, $-14/25$, so only the $x_2$ row gives a ratio, $8/(8/25) = 25$: $x_2$ leaves. Point $(25, 0)$, $Z = 300$.
   - Iteration 4: $e_2$ enters with $3/2$. Only the $s_3$ row has a positive entry, $1/4$, ratio $30/(1/4) = 120$: $s_3$ leaves. Point $(40, 0)$, $Z = 480$.

   | $C_B$ | B | b | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $s_3$ | $a_1$ | $a_2$ |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | 12 | $x_1$ | 40 | 1 | 4 | 0 | 0 | 1/2 | 0 | 0 |
   | 0 | $e_1$ | 180 | 0 | 14 | 1 | 0 | 3 | -1 | 0 |
   | 0 | $e_2$ | 120 | 0 | 7 | 0 | 1 | 4 | 0 | -1 |
   | | $Z_j$ | 480 | 12 | 48 | 0 | 0 | 6 | 0 | 0 |
   | | $C_j - Z_j$ | | 0 | -28 | 0 | 0 | -6 | $-M$ | $-M$ |

   No $C_j - Z_j$ is positive, so this is the optimum: $x_1 = 40$, $x_2 = 0$, $Z = 480$. Check: $240 \ge 60$ (surplus 180), $320 \ge 200$ (surplus 120), $80 \le 80$ (tight). On a graph, the corners are $(0, 8)$, $(0, 10)$, $(25, 0)$ and $(40, 0)$, with $Z$ = 160, 200, 300 and 480.

   </details>
