---
id: duality
title: Duality in linear programming
lang: en
minutes: 25
tags: [optimization, linear-programming, duality]
prereqs: [simplex]
---

## Learn

Every LP, called the **primal** (P), has a twin LP called its **dual** (D). The dual is built only from the data of the primal. The two share the same optimal value, so you can solve whichever is easier.

### Meaning of the dual

The dual looks for the best combination of the constraint right-hand sides that gives the best possible **bound** on the objective. For a maximisation (P) it gives the best upper bound.

### Rules of dualisation

| Primal (max) | Dual (min) |
| --- | --- |
| objective coefficients $c_j$ | right-hand sides of the dual constraints |
| right-hand sides $b_i$ | objective coefficients of the dual |
| constraint $i$ of type $\le$ | variable $y_i \ge 0$ |
| constraint $i$ of type $=$ | variable $y_i$ free |
| variable $x_j \ge 0$ | constraint $j$ of type $\ge$ |
| matrix $A$ | transposed matrix $A^T$ |

For a primal minimisation, the roles of max and min are swapped, and $\ge$ constraints give $y_i \ge 0$.

### Example: the factory

Primal:

- $\max Z = 50x_1 + 60x_2$
- $2x_1 + 2x_2 \le 10$
- $9x_1 + 4x_2 \le 36$
- $x_1 + 2x_2 \le 8$
- $x_1, x_2 \ge 0$

Dual, with one variable $y_i$ per primal constraint:

- $\min W = 10y_1 + 36y_2 + 8y_3$
- $2y_1 + 9y_2 + y_3 \ge 50$
- $2y_1 + 4y_2 + 2y_3 \ge 60$
- $y_1, y_2, y_3 \ge 0$

### Key properties

- **Weak duality**: for feasible points, $Z \le W$ (maximisation primal).
- **Strong duality**: if one problem has an optimum, so does the other, and the optimal values are equal.
- The variable $y_i$ is the **shadow price** of resource $i$: how much $Z$ grows for one more unit of that resource.

For the factory, the optimal dual is $y = (20, 0, 10)$ with $W = 10 \cdot 20 + 8 \cdot 10 = 280$. This equals the primal optimum $Z = 280$. These are the values in the last $Z$ row of the simplex tableau, under $e_1$, $e_2$, $e_3$.

Reading it: one more kg of material $p$ is worth 20 D. One more hour of machine $m$ is worth 10 D. One more kg of $q$ is worth 0, because $q$ is not used up.

### Complementary slackness

At the optimum, for each pair (constraint, variable):

- if a primal constraint is **not tight**, its dual variable is 0 ($q$ has slack 6, so $y_2 = 0$);
- if a dual variable is $> 0$, its primal constraint is tight ($y_1, y_3 > 0$, so $p$ and $m$ are tight);
- the same holds the other way, between primal variables and dual constraints.

This lets you find the solution of one problem from the other.

### A $\ge$ constraint in a max problem

Exam problems often mix $\le$ and $\ge$ constraints. The rules table above expects a max with $\le$ rows. So first turn every $\ge$ row into a $\le$ row: multiply it by $-1$, right-hand side included.

Example from the 2026 exam: $3x_1 + 2x_2 \ge 2690$ becomes $-3x_1 - 2x_2 \le -2690$. Its dual variable $y_3 \ge 0$ then gets $-3$, $-2$ in the dual constraints and $-2690$ in $W$.

Textbooks also give a shortcut: in a max, a $\ge$ row gives a variable $y_i \le 0$. It leads to the same dual. The conversion above is safer in an exam, because you only use the course table.

<details><summary>Check yourself: max Z = 2x1 + x2 with x1 + x2 ≥ 3. What does the row become before dualising?</summary>

$-x_1 - x_2 \le -3$. Its dual variable $y \ge 0$ appears as $-3y$ in $W$, and with $-1$, $-1$ in the two dual constraints.

</details>

### Finding the dual solution from the primal optimum

Exams give or ask for the primal optimum, then ask you to "deduce" the dual solution. Complementary slackness turns this into a small system of equations.

1. Check each primal constraint at the optimum. If it has slack (or surplus) $> 0$, its $y_i = 0$.
2. For each $x_j > 0$, write dual constraint $j$ as an **equality**.
3. Solve the small system for the remaining $y_i$.
4. Check that every $y_i \ge 0$ and that $W = Z$.

You can also read the dual values in the final simplex table of a max with $\le$ rows. $y_i$ is the $Z_j$ under the slack $s_i$, so the $C_j - Z_j$ there is $-y_i$. For the factory, the $Z_j$ row shows 20, 0 and 10 under the three slacks.

<details><summary>Check yourself: at the optimum of a max, the last row shows C_j − Z_j = −3 under s1 and −1 under s2. What are y1 and y2?</summary>

$y_1 = 3$ and $y_2 = 1$. The $C_j - Z_j$ under a slack is minus the dual value.

</details>

### Worked example: dual of a mixed problem and its solution

**Task.** $\max Z = 4x_1 + 3x_2$ subject to $2x_1 + x_2 \le 20$ (1), $x_1 + 3x_2 \le 30$ (2), $x_1 + x_2 \ge 6$ (3) and $x_1, x_2 \ge 0$. The simplex gives $x_1 = 6$, $x_2 = 8$, $Z = 48$. Write the dual and deduce its solution.

**Step 1: write every row as $\le$.** Rows (1) and (2) are fine. Row (3) becomes $-x_1 - x_2 \le -6$.

**Step 2: build the dual.** One variable per row: $y_1, y_2, y_3 \ge 0$. Max becomes min, the right-hand sides go into $W$, and the columns of $x_1$ and $x_2$ become the dual rows.

$$
\min W = 20y_1 + 30y_2 - 6y_3
$$

- $2y_1 + y_2 - y_3 \ge 4$ (column of $x_1$)
- $y_1 + 3y_2 - y_3 \ge 3$ (column of $x_2$)
- $y_1, y_2, y_3 \ge 0$

**Step 3: which constraints are tight?** (1): $12 + 8 = 20$, tight. (2): $6 + 24 = 30$, tight. (3): $6 + 8 = 14 \ge 6$, surplus 8. So $y_3 = 0$.

**Step 4: the positive variables.** $x_1 = 6 > 0$ and $x_2 = 8 > 0$, so both dual constraints are equalities:

- $2y_1 + y_2 = 4$
- $y_1 + 3y_2 = 3$

From the first, $y_2 = 4 - 2y_1$. Then $y_1 + 12 - 6y_1 = 3$, so $5y_1 = 9$ and $y_1 = 9/5 = 1.8$. Then $y_2 = 4 - 3.6 = 0.4$.

**Step 5: meaning.** One more unit of resource (1) is worth 1.8. One more unit of resource (2) is worth 0.4. The minimum (3) is already passed, so its price is 0.

**Check the result.** All $y_i \ge 0$. $W = 20 \times 1.8 + 30 \times 0.4 - 0 = 36 + 12 = 48 = Z$. The final simplex table agrees: it shows $C_j - Z_j = -9/5$ under $s_1$ and $-2/5$ under $s_2$.

### Common mistakes

- **Forgetting to swap max and min.** A max primal always gives a min dual, and the reverse.
- **Transposing the matrix wrongly.** The coefficient of $x_j$ in row $i$ becomes the coefficient of $y_i$ in dual row $j$. Read the primal by columns.
- **Keeping a $\ge$ row as it is in a max.** Multiply it by $-1$ first, or the signs of the dual will be wrong.
- **Forgetting the minus sign on $b$ after converting.** $-x_1 - x_2 \le -6$ puts $-6y_3$ in $W$, not $+6y_3$.
- **Setting $y_i = 0$ for a tight constraint.** Only a constraint with slack $> 0$ forces $y_i = 0$. A tight one usually has $y_i > 0$.
- **Not checking $W = Z$.** This one-line check catches most errors.

### In one sentence

Swap max and min, swap $b$ and $c$, transpose the matrix, then find the dual solution with complementary slackness and check that $W = Z$.

## Learn (beginner)

### What you will be able to do

- Write the dual of a max or a min problem, even with a $\ge$ constraint.
- Deduce the dual solution from the primal optimum.
- Read the dual values in the final simplex table.
- Explain what a dual value means for a resource.

### Step 1: two sides of one coin

The **primal** is the problem you are given. A factory owner asks: "How many units should I make to earn the most?"

The **dual** is a twin problem built from the same numbers. A buyer wants all the factory's resources and asks for the lowest fair price. The owner must earn at least as much by selling them as by producing. The buyer's variables $y_i$ are prices.

At the best point, both questions give the same number. For the factory of the regular lesson, both give 280.

<details><summary>Try it: in the dual, what does each variable y_i stand for?</summary>

The price of one unit of resource $i$, the resource of primal constraint $i$. That is why there is one $y_i$ per primal constraint.

</details>

### Step 2: counting what you will write

- Each primal **constraint** gives one dual **variable**.
- Each primal **variable** gives one dual **constraint**.

So a primal with 3 constraints and 2 variables has a dual with 3 variables and 2 constraints. Count first: it tells you the shape of your answer.

<details><summary>Try it: a primal has 2 constraints and 4 variables. What is the shape of its dual?</summary>

2 variables ($y_1, y_2$) and 4 constraints, one per primal variable.

</details>

### Step 3: building the dual, line by line

Take $\max Z = 50x_1 + 60x_2$ with $2x_1 + 2x_2 \le 10$ and $9x_1 + 4x_2 \le 36$.

1. Max becomes min: $\min W$.
2. The right-hand sides 10 and 36 become the costs in $W$: $W = 10y_1 + 36y_2$.
3. Read the column of $x_1$ in the primal: 2 and 9. It gives the first dual row, with the profit 50 on the right: $2y_1 + 9y_2 \ge 50$.
4. Same for $x_2$: column 2 and 4, profit 60. So $2y_1 + 4y_2 \ge 60$.
5. All $y_i \ge 0$.

The signs follow a pattern: a max with $\le$ rows gives a min with $\ge$ rows.

<details><summary>Try it: write the dual of max Z = 3x1 + x2 with x1 + x2 ≤ 4 and 2x1 + x2 ≤ 6.</summary>

$\min W = 4y_1 + 6y_2$ with $y_1 + 2y_2 \ge 3$ (column of $x_1$), $y_1 + y_2 \ge 1$ (column of $x_2$) and $y_1, y_2 \ge 0$.

</details>

### Step 4: a $\ge$ row in a max

The recipe of Step 3 needs a max with $\le$ rows only. A $\ge$ row breaks it. So multiply that row by $-1$, both sides, and the sign flips.

Example: $x_1 \ge 2$ becomes $-x_1 \le -2$. Its dual variable $y_3 \ge 0$ appears as $-2y_3$ in $W$, and with coefficient $-1$ in the dual row of $x_1$.

<details><summary>Try it: what does 3x1 + 2x2 ≥ 2690 become?</summary>

$-3x_1 - 2x_2 \le -2690$. Every number changes sign, including the right-hand side.

</details>

### Step 5: the two answers are equal

For any feasible points, the primal profit $Z$ is never above the dual cost $W$ (for a max primal). This is **weak duality**: the buyer's price is a ceiling for the owner's profit.

At the optimum, the two meet: $Z = W$. This is **strong duality**. So once you have the dual solution, computing $W$ checks your work.

<details><summary>Try it: a primal max has Z = 21 at its optimum. What is the dual's optimal W?</summary>

21 as well. If you find another value, there is a mistake somewhere.

</details>

### Step 6: complementary slackness in plain words

Two simple rules link the two solutions. They are called **complementary slackness**.

- A resource that is not used up has price 0. If a constraint has slack $> 0$, its $y_i = 0$.
- A product you make is "fairly priced". If $x_j > 0$, its dual constraint holds with $=$.

These rules give you equations, and solving them gives the dual solution.

<details><summary>Try it: at the optimum, x1 + x2 ≤ 8 gives 3 + 5 = 8. Can you say y1 = 0?</summary>

No. The constraint is tight (no slack), so the first rule says nothing. Only a constraint with slack forces its $y_i$ to 0.

</details>

### Step 7: what a dual value means

$y_i$ is the **shadow price** of resource $i$: how much $Z$ would grow with one more unit of it. A price of 1.5 means one more unit of that resource adds 1.5 to the profit.

In the final simplex table of a max with $\le$ rows, you can read it directly. It is the $Z_j$ under the slack $s_i$, which is minus the $C_j - Z_j$ there.

<details><summary>Try it: the last row shows C_j − Z_j = −3/2 under s1. What is the shadow price of resource 1?</summary>

$3/2 = 1.5$. One more unit of resource 1 would add 1.5 to the profit.

</details>

### Exam recipe: write the dual

1. Max with $\ge$ rows? Multiply each $\ge$ row by $-1$. (For a min, turn every row into $\ge$ the same way.)
2. One $y_i \ge 0$ per row. Max becomes min, or min becomes max.
3. Objective: the right-hand sides $b_i$ times $y_i$.
4. One dual row per primal variable: its column of coefficients, with $c_j$ on the right.
5. Sign of the dual rows: $\ge$ for a min dual, $\le$ for a max dual.

### Exam recipe: deduce the dual solution

1. Put the primal optimum into every constraint. Note which are tight and which have slack.
2. Slack $> 0$: that $y_i = 0$.
3. $x_j > 0$: dual row $j$ becomes an equality.
4. Solve the system. Check $y_i \ge 0$ and $W = Z$.
5. Say what each $y_i$ means: the value of one more unit of resource $i$.

### Exam-style exercise, solved slowly

**Exercise.** $\max Z = 2x_1 + 3x_2$ subject to $x_1 + x_2 \le 8$ (1), $x_1 + 3x_2 \le 18$ (2), $x_1 \ge 2$ (3) and $x_1, x_2 \ge 0$. The simplex gives $x_1 = 3$, $x_2 = 5$.

1. Check the solution and give $Z$.
2. Write the dual.
3. Deduce the dual solution and explain it.

**1. Check.** (1): $3 + 5 = 8$, tight. (2): $3 + 15 = 18$, tight. (3): $3 \ge 2$, surplus 1. All constraints hold. $Z = 6 + 15 = 21$.

**2. Dual.** Row (3) is $\ge$ in a max, so it becomes $-x_1 \le -2$. Three rows give $y_1, y_2, y_3 \ge 0$. Two variables give two dual rows.

$$
\min W = 8y_1 + 18y_2 - 2y_3
$$

- Column of $x_1$ is $(1, 1, -1)$, profit 2: $y_1 + y_2 - y_3 \ge 2$.
- Column of $x_2$ is $(1, 3, 0)$, profit 3: $y_1 + 3y_2 \ge 3$.
- $y_1, y_2, y_3 \ge 0$.

**3. Dual solution.** Row (3) has surplus 1, so $y_3 = 0$. Both $x_1$ and $x_2$ are positive, so both dual rows are equalities:

- $y_1 + y_2 = 2$
- $y_1 + 3y_2 = 3$

Subtract the first from the second: $2y_2 = 1$, so $y_2 = 0.5$. Then $y_1 = 2 - 0.5 = 1.5$.

**Check.** $W = 8 \times 1.5 + 18 \times 0.5 - 0 = 12 + 9 = 21 = Z$. All $y_i \ge 0$.

**Meaning.** One more unit of resource (1) adds 1.5 to the profit, and one more unit of resource (2) adds 0.5. The minimum $x_1 \ge 2$ is already passed, so relaxing it is worth nothing.

### Remember this

- One dual variable per constraint, one dual constraint per variable.
- Max becomes min. $b$ and $c$ swap. Read the primal by columns.
- In a max, multiply each $\ge$ row by $-1$ first.
- Slack $> 0$ gives $y_i = 0$. $x_j > 0$ gives an equality.
- At the optimum, $W = Z$. Always check it.

## Key points

- Every LP has a dual built from the same data.
- Max becomes min. $c$ and $b$ swap roles. $A$ is transposed.
- Weak duality: $Z \le W$. Strong duality: equal at the optimum.
- Dual variables are shadow prices of the resources.
- Complementary slackness: a slack constraint has a zero dual variable.
- Factory: $y = (20, 0, 10)$, $W = 280$.

## Cards

Q: What is the dual of a maximisation with $\le$ constraints?
A: A minimisation with $\ge$ constraints and non-negative variables.

Q: What happens to $c$ and $b$ in the dual?
A: They swap roles: $b$ becomes the objective and $c$ becomes the right-hand side.

Q: What does the dual matrix equal?
A: The transpose $A^T$ of the primal matrix.

Q: Strong duality?
A: If one problem has an optimal solution, so does the other, with the same optimal value.

Q: Weak duality?
A: Any feasible dual value is an upper bound on any feasible primal value (maximisation).

Q: What is a shadow price?
A: The gain in the objective for one more unit of a resource, equal to the dual variable.

Q: Complementary slackness?
A: A constraint with slack has a zero dual variable, and a positive dual variable means a tight constraint.

Q: Factory dual optimum?
A: $y = (20, 0, 10)$ with $W = 280$.

Q: How do you handle a $\ge$ constraint in a max before writing the dual?
A: Multiply it by $-1$, right-hand side included, to get a $\le$ constraint.

Q: A primal variable is $> 0$ at the optimum. What does it tell you about the dual?
A: Its dual constraint is tight: it holds as an equality.

Q: How do you deduce the dual solution from the primal optimum?
A: Set $y_i = 0$ for each constraint with slack, write the dual rows of the positive $x_j$ as equalities, solve, and check $W = Z$.

Q: Where do you read $y_i$ in the final table of a max with $\le$ rows?
A: In the $Z_j$ row under the slack $s_i$. The $C_j - Z_j$ there is $-y_i$.

## Quiz

### The primal is $\max$ with three $\le$ constraints and two variables. How many variables and constraints in the dual?
- [ ] 2 variables and 3 constraints
- [x] 3 variables and 2 constraints
- [ ] 3 variables and 3 constraints
> One dual variable per primal constraint, one dual constraint per primal variable.

### What is the dual objective for the factory?
- [ ] $\min 50y_1 + 60y_2$
- [x] $\min 10y_1 + 36y_2 + 8y_3$
- [ ] $\max 10y_1 + 36y_2 + 8y_3$
> The limits $b$ become the objective, and the direction becomes min.

### The material $q$ has 6 kg unused. What is its shadow price?
- [x] 0
- [ ] 6
- [ ] 36
> A resource that is not used up has no extra value.

### At the optimum, $Z$ and $W$ are:
- [ ] $Z < W$
- [x] Equal
- [ ] $Z > W$
> Strong duality: both optimal values are the same.

### At the primal optimum $(6, 8)$, the constraint $x_1 + x_2 \ge 6$ gives 14. What is its dual variable?
- [x] 0
- [ ] 8
- [ ] It cannot be known
> The constraint has a surplus of 8, so complementary slackness gives $y_3 = 0$.

### The last row of a max shows $C_j - Z_j = -9/5$ under the slack $s_1$. What is $y_1$?
- [ ] $-9/5$
- [x] $9/5$
- [ ] 0
> Under a slack, $C_j - Z_j = -y_i$, so $y_1 = 9/5 = 1.8$.

## Practice

1. Write the dual of $\min Z = 20x_1 + 40x_2$ with $2x_1 + x_2 \ge 16$, $x_1 + x_2 \ge 12$, $x_1 + 3x_2 \ge 18$ and $x_1, x_2 \ge 0$.
   <details><summary>Solution</summary>

   $\max W = 16y_1 + 12y_2 + 18y_3$ with $2y_1 + y_2 + y_3 \le 20$, $y_1 + y_2 + 3y_3 \le 40$ and $y \ge 0$.

   </details>

2. Check that $y = (20, 0, 10)$ is feasible for the factory dual.
   <details><summary>Solution</summary>

   First constraint: $40 + 0 + 10 = 50 \ge 50$. Second: $40 + 0 + 20 = 60 \ge 60$. Both hold with equality. $W = 200 + 0 + 80 = 280$.

   </details>

3. The optimum of $\min Z = 6x_1 + 4x_2$ with $x_1 + x_2 \ge 5$, $2x_1 + x_2 \ge 6$ and $x_1, x_2 \ge 0$ is $x_1 = 1$, $x_2 = 4$. Write the dual and deduce its solution.
   <details><summary>Solution</summary>

   The primal is a min with $\ge$ rows, so the dual is a max with $\le$ rows: $\max W = 5y_1 + 6y_2$ with $y_1 + 2y_2 \le 6$, $y_1 + y_2 \le 4$ and $y_1, y_2 \ge 0$.

   $Z = 6 + 16 = 22$. Both constraints are tight ($1 + 4 = 5$ and $2 + 4 = 6$), so no $y_i$ is forced to 0. Both $x_j$ are positive, so $y_1 + 2y_2 = 6$ and $y_1 + y_2 = 4$. Subtracting gives $y_2 = 2$, then $y_1 = 2$. Check: $W = 10 + 12 = 22 = Z$.

   </details>

4. Exam style. $\max Z = 5x_1 + 4x_2$ with $x_1 + x_2 \le 10$ (1), $2x_1 + x_2 \le 16$ (2), $x_1 + 2x_2 \ge 8$ (3) and $x_1, x_2 \ge 0$. The simplex gives $x_1 = 6$, $x_2 = 4$. Write the dual, deduce its solution and explain it.
   <details><summary>Solution</summary>

   Row (3) becomes $-x_1 - 2x_2 \le -8$. Dual: $\min W = 10y_1 + 16y_2 - 8y_3$ with $y_1 + 2y_2 - y_3 \ge 5$, $y_1 + y_2 - 2y_3 \ge 4$ and $y_1, y_2, y_3 \ge 0$.

   $Z = 30 + 16 = 46$. Row (3) gives $6 + 8 = 14$, surplus 6, so $y_3 = 0$. Rows (1) and (2) are tight. Both $x_j > 0$, so $y_1 + 2y_2 = 5$ and $y_1 + y_2 = 4$. Subtracting gives $y_2 = 1$, then $y_1 = 3$.

   Check: $W = 30 + 16 - 0 = 46 = Z$. One more unit of resource (1) is worth 3, one more of resource (2) is worth 1, and the minimum (3) is worth 0.

   </details>
