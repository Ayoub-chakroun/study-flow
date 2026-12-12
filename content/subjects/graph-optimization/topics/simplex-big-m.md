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

**Multiple solutions (course).** $\max Z = x_1 - x_2$ with $-2x_1 + x_2 \le 4$, $x_1 - x_2 \le 4$, $x_1 + x_2 \le 10$. The first optimum is $(4, 0)$ with $Z = 4$. The non-basic $x_2$ has $C_j - Z_j = 0$. Making it enter gives $(7, 3)$, also with $Z = 4$. Every point of the segment between them is optimal.

**Unbounded (course).** $\max Z = 10x_1 + 14x_2$ with $x_1 + x_2 \ge 12$, $x_1 \ge 8$, $x_2 \le 6$. Nothing stops $x_1$ from growing. In the table, the column with $C_j - Z_j = 10$ has entries $(0, -1, -1)$: no leaving variable, so the maximum is $+\infty$.

### Common mistakes

- Writing $+Mt$ in a max problem (it must be $-Mt$), or $-Mt$ in a min problem.
- Forgetting the surplus variable: a $\ge$ row needs $-x_3$ **and** $+t_1$.
- Comparing $4 + 2M$ and $5 + 3M$ by the constants. Compare the $M$ part first.
- Using the max rule (largest positive) in a min problem.

## Learn (beginner)

### Why we need a trick

The simplex always starts at the corner where all real variables are 0. For $x_1 + x_2 \le 30$ that's fine: nothing is used, so the slack is 30. But for $x_1 + x_2 \ge 30$, making nothing is **not allowed**: you must reach at least 30. So the "do nothing" corner is outside the feasible region, and the simplex has no place to start.

### The trick: a fake helper

We invent a helper variable $t$ that pretends to fill the gap at the start: $x_1 + x_2 - x_3 + t = 30$. With $x_1 = x_2 = x_3 = 0$, the helper is $t = 30$, and the equation holds.

But $t$ is fake. It must disappear in the final answer. So we make it terribly expensive: a penalty $M$, a number bigger than anything else in the problem. The simplex hates paying $M$, so it kicks $t$ out of the basis as soon as it can.

### Three kinds of constraint, three recipes

- $\le$: add a slack. Done.
- $\ge$: subtract a surplus (the extra above the minimum), then add a helper $t$.
- $=$: add a helper $t$ only.

### Reading numbers with M

$M$ is huge, so $3M$ beats $2M$ whatever the constants are. When you compare $5 + 3M$ with $4 + 2M$, look at the $M$ first. The constants only break a tie.

### How to read the end

- All helpers gone and no improving column: you have the optimum.
- A helper still positive at the end: the problem has **no solution**. The constraints contradict each other.
- A column wants to enter but no row can leave: the profit can grow forever (**unbounded**).
- A zero in the last row under a variable outside the basis: there are **several** best answers.

### Check yourself

<details><summary>Which penalty goes in Z for a minimisation: +Mt or −Mt?</summary>

$+Mt$. In a minimisation a big positive cost is bad, so the simplex removes $t$.

</details>

<details><summary>What does x2 = 3 need: slack, surplus or artificial?</summary>

Only an artificial variable.

</details>

### In one sentence

Constraints that the origin doesn't satisfy get a fake variable with a huge penalty $M$, and the simplex pushes it out before finding the real optimum.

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
