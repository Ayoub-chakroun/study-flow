---
id: simplex
title: The simplex algorithm
lang: en
minutes: 30
tags: [optimization, linear-programming, simplex]
prereqs: [lp-modelling, lp-graphical]
---

## Learn

The **simplex algorithm** solves an LP with any number of variables. It moves from one vertex of the feasible region to a better neighbouring vertex, until no neighbour is better.

### Setup

1. Write the LP in standard form, with slack variables.
2. Take the slack variables as the first **basic variables**. This is the vertex $(0,0)$.
3. Build the **tableau**: one row per constraint, and a last row $Z$ holding the negated objective coefficients.

### One iteration (maximisation)

1. **Entering variable**: the column with the most negative value in the $Z$ row. If none is negative, stop: the solution is optimal.
2. **Leaving variable**: for each row with a positive entry in that column, compute the ratio $\text{RHS} / \text{entry}$. The smallest ratio gives the pivot row.
3. **Pivot**: divide the pivot row by the pivot element, then use it to make the rest of the column zero.

### Worked example: the factory

The goal is $\max Z = 50x_1 + 60x_2$. The constraints are $2x_1 + 2x_2 + e_1 = 10$ and $9x_1 + 4x_2 + e_2 = 36$. The last one is $x_1 + 2x_2 + e_3 = 8$.

**Start.** The point is $(0,0)$.

| Basis | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $e_3$ | RHS |
| --- | --- | --- | --- | --- | --- | --- |
| $e_1$ | 2 | 2 | 1 | 0 | 0 | 10 |
| $e_2$ | 9 | 4 | 0 | 1 | 0 | 36 |
| $e_3$ | 1 | 2 | 0 | 0 | 1 | 8 |
| $Z$ | -50 | -60 | 0 | 0 | 0 | 0 |

The most negative value is $-60$, so $x_2$ enters. Ratios: $10/2 = 5$, $36/4 = 9$ and $8/2 = 4$. The smallest is 4, so $e_3$ leaves.

**After iteration 1.** The point is $(0, 4)$ with $Z = 240$.

| Basis | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $e_3$ | RHS |
| --- | --- | --- | --- | --- | --- | --- |
| $e_1$ | 1 | 0 | 1 | 0 | -1 | 2 |
| $e_2$ | 7 | 0 | 0 | 1 | -2 | 20 |
| $x_2$ | 1/2 | 1 | 0 | 0 | 1/2 | 4 |
| $Z$ | -20 | 0 | 0 | 0 | 30 | 240 |

Now $x_1$ enters (value $-20$). Ratios: $2/1 = 2$, $20/7 \approx 2.86$ and $4/(1/2) = 8$. The smallest is 2, so $e_1$ leaves.

**After iteration 2.** The point is $(2, 3)$ with $Z = 280$.

| Basis | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $e_3$ | RHS |
| --- | --- | --- | --- | --- | --- | --- |
| $x_1$ | 1 | 0 | 1 | 0 | -1 | 2 |
| $e_2$ | 0 | 0 | -7 | 1 | 5 | 6 |
| $x_2$ | 0 | 1 | -1/2 | 0 | 1 | 3 |
| $Z$ | 0 | 0 | 20 | 0 | 10 | 280 |

No negative value is left in the $Z$ row, so we stop. The optimum is $x_1 = 2$, $x_2 = 3$ and $Z = 280$. It matches the graphical solution. The basic variable $e_2 = 6$ is the unused part of the $q$ material: $36 - 30 = 6$.

The path was $(0,0) \to (0,4) \to (2,3)$: two moves along the edges of the region.

### Minimisation

Either maximise $-Z$, or pick the most negative value of $C_i - Z_i$ when you use the cost form of the tableau. In a minimisation you stop when every $C_i - Z_i$ is $\ge 0$.

### Constraints with ≥: the big M method

A constraint $\ge$ gets a **surplus** variable with a minus sign: $x_1 + x_2 - s_1 = 30$. With all $x = 0$ this gives $s_1 = -30$, which is not allowed. So there is no starting basis.

The fix is to add an **artificial variable** $a_i \ge 0$ to each such equation, and to give it a huge cost $M$ in the objective. The artificial variables form the first basis. The cost $M$ pushes them out during the pivots. When all of them have left, you are on a real vertex.

Example: $\min Z = 24x_1 + 20x_2$ with $x_1 + x_2 \ge 30$ and $x_1 + 2x_2 \ge 40$. Two pivots lead to $x_1 = 0$, $x_2 = 30$ and $Z = 600$. The full tableaux are in the DS 2025 exam of this course.

### Common mistakes

- Taking the largest ratio instead of the smallest.
- Dividing by a zero or negative entry in the ratio test.

## Learn (beginner)

### Walking along the edges

Picture the feasible region as a gem. Start at one corner, $(0,0)$, where you make nothing. Look at the neighbouring corners. Walk to the one that raises profit. Repeat. When no neighbour is better, you are at the top.

Simplex is that walk, done with a table of numbers.

### The table

Each row is one constraint. The bottom row $Z$ shows the price of changing things. A negative number in the $Z$ row means: "making more of this variable would increase profit".

### One step in plain words

1. **Who enters?** Pick the most negative number in the bottom row. That product pays best per unit.
2. **Who leaves?** Increase that variable until a resource runs out first. To find which one, divide each right-hand side by the number in the column. The smallest answer is the first to run out.
3. **Clean up.** Rewrite the table so the new variable is basic. This is the pivot.

### Why the smallest ratio?

Imagine filling a glass from three taps with different limits. The smallest limit stops you first. If you went beyond it, you would break that constraint.

### When do I stop?

When the bottom row has no negative number. Nothing can improve the profit any more. Read the answer: a basic variable equals its RHS, and the others equal 0.

### In the factory example

- Step 1 made 4 units of B and none of A, profit 240.
- Step 2 moved to 2 units of A and 3 of B, profit 280.
- Then the bottom row was all positive, so we stopped.

### Mistakes students make

- Forgetting to update the whole table after the pivot.
- Reading the answer from the wrong row.

### Check yourself

Which variables start in the basis?

<details><summary>Answer</summary>

The slack variables.

</details>

### In one sentence

Pick the best entering column, pick the smallest ratio row, pivot, and stop when the bottom row has no negatives.

## Key points

- Simplex moves from vertex to vertex, improving $Z$ each time.
- Start with the slack variables as the basis.
- Entering: the most negative value in the $Z$ row.
- Leaving: the smallest ratio $\text{RHS}/\text{entry}$ among positive entries.
- Pivot to update the table.
- Stop when the $Z$ row has no negative value.
- Factory: $(0,0) \to (0,4) \to (2,3)$, $Z = 280$.

## Cards

Q: What does simplex do?
A: It moves from vertex to vertex of the feasible region, improving $Z$ each time, until it is optimal.

Q: Which variables start in the basis?
A: The slack variables.

Q: How do you choose the entering variable when maximising?
A: The column with the most negative value in the $Z$ row.

Q: How do you choose the leaving variable?
A: The smallest ratio RHS / entry, among rows with a positive entry.

Q: What is a pivot?
A: Dividing the pivot row by the pivot element, then making the rest of its column zero.

Q: When does simplex stop (maximisation)?
A: When the $Z$ row has no negative value.

Q: Factory optimum by simplex?
A: $x_1 = 2$, $x_2 = 3$, $Z = 280$.

Q: Why is the smallest ratio chosen?
A: It is the first resource to run out. A larger ratio would break that constraint.

## Quiz

### In the first factory tableau, which variable enters?
- [ ] $x_1$
- [x] $x_2$
- [ ] $e_1$
> The $Z$ row has $-60$ for $x_2$, which is more negative than $-50$.

### The ratios are 5, 9 and 4. Which row leaves?
- [ ] The row with 9
- [x] The row with 4
- [ ] The row with 5
> The smallest ratio is the pivot row.

### When do you stop?
- [ ] When all RHS are zero
- [x] When the $Z$ row has no negative number
- [ ] After two iterations
> No negative value means no entering variable can improve $Z$.

### What is $Z$ after the first iteration?
- [ ] 200
- [x] 240
- [ ] 280
> The point is $(0, 4)$ and $60 \cdot 4 = 240$.

## Practice

1. Do one simplex step for $\max Z = 5x + 3y$ with $3x + 2y + e = 30$.
   <details><summary>Solution</summary>

   The $Z$ row is $-5, -3$. So $x$ enters. The ratio is $30/3 = 10$, so $e$ leaves. After the pivot, $x = 10$ and $Z = 50$. The new $Z$ row is $0, 1/3, 5/3$, with no negatives, so it is optimal.

   </details>

2. Why can a ratio not be computed for a negative entry?
   <details><summary>Solution</summary>

   A negative entry means the resource grows when the variable grows, so it never limits the variable. Only positive entries give a limit.

   </details>
