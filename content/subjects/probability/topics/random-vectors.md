---
id: random-vectors
title: Pairs of random variables
lang: en
minutes: 35
tags: [chapter-5, chapter-6]
prereqs: [discrete-random-variables, expectation-variance]
---

## Learn

One random variable is sometimes not enough. A pair $(X, Y)$ lets you ask questions that link two numbers: $P(X > Y)$, the law of $X + Y$, or whether they move together.

This is the most exam-heavy chapter. It filled both exercises of the 2026 DS, Exercise 1 of the 2025 final and Exercise 3 of the 2025 DS. Almost every question works from one object: the joint table.

### Joint law

A **random pair** (*couple aléatoire*) is $\omega \mapsto (X(\omega), Y(\omega))$. Its **joint law** (*loi du couple*, *loi conjointe*) is given by:

$$
P(X = i, Y = j) \quad \text{for all } i \in X(\Omega),\ j \in Y(\Omega)
$$

Put it in a table: rows for $X$, columns for $Y$. All cells add up to 1.

### Marginal laws

The laws of $X$ and $Y$ alone are the **marginal laws** (*lois marginales*). Add along a row or a column:

$$
P(X = i) = \sum_{j} P(X = i, Y = j), \qquad P(Y = j) = \sum_{i} P(X = i, Y = j)
$$

This works because the events $\{Y = j\}$ form a partition of $\Omega$.

The joint law gives the marginals, but **not the other way round**. Throw a blue die $X$ and a red die $Y$, and set $Z = 7 - X$. $Y$ and $Z$ have the same law, yet $P(X = 6, Y = 2) = \frac{1}{36}$ while $P(X = 6, Z = 2) = 0$.

### Worked example (from the course)

An urn holds 7 balls: 2 blue, 3 white, 2 red. You take 3 at once. $X$ = number of blue, $Y$ = number of white.

There are $C_7^3 = 35$ equally likely samples. Choose $i$ blue, $j$ white and the rest red:

$$
P(X = i, Y = j) = \frac{C_2^i \, C_3^j \, C_2^{3-i-j}}{35}
$$

| | $Y=0$ | $Y=1$ | $Y=2$ | $Y=3$ | $P(X=i)$ |
| --- | --- | --- | --- | --- | --- |
| $X=0$ | 0 | $\frac{3}{35}$ | $\frac{6}{35}$ | $\frac{1}{35}$ | $\frac{10}{35}$ |
| $X=1$ | $\frac{2}{35}$ | $\frac{12}{35}$ | $\frac{6}{35}$ | 0 | $\frac{20}{35}$ |
| $X=2$ | $\frac{2}{35}$ | $\frac{3}{35}$ | 0 | 0 | $\frac{5}{35}$ |
| $P(Y=j)$ | $\frac{4}{35}$ | $\frac{18}{35}$ | $\frac{12}{35}$ | $\frac{1}{35}$ | 1 |

Now read questions off the table:

- $P(X > Y)$: cells (1,0), (2,0), (2,1), so $\frac{7}{35}$.
- $P(X = Y)$: the diagonal, so $\frac{12}{35}$.
- Exactly 2 red means $X + Y = 1$: cells (0,1), (1,0), so $\frac{5}{35}$.

### Independent random variables

$X$ and $Y$ are **independent** when $P(X \in A, Y \in B) = P(X \in A)\, P(Y \in B)$ for all sets $A, B$. For discrete variables this is the same as:

$$
P(X = i, Y = j) = P(X = i)\, P(Y = j) \quad \text{for every cell}
$$

So the table is the product of its margins. One cell that fails is enough to prove dependence. In the urn table, $P(X = 0, Y = 0) = 0$ but $\frac{10}{35} \cdot \frac{4}{35} \neq 0$.

A zero cell whose row and column totals are not zero always proves dependence. Look for one first: it is the fastest answer in an exam.

If $X$ and $Y$ are independent, so are $f(X)$ and $g(Y)$.

<details><summary>Check yourself: in the urn table, what is P(Y = 1)?</summary>

Add the column: $\frac{3 + 12 + 3}{35} = \frac{18}{35}$.

</details>

### Conditional law of X given Y = y

Sometimes you learn the value of $Y$ and ask what that says about $X$. The **conditional law of $X$ given $Y = y$** (*loi conditionnelle de $X$ sachant $Y = y$*) is:

$$
P(X = i \mid Y = y) = \frac{P(X = i, Y = y)}{P(Y = y)}
$$

In the table, keep only the column $Y = y$ and divide it by its total. The new numbers add up to 1, so they form a law.

Its mean is the **conditional expectation**:

$$
E(X \mid Y = y) = \sum_i i \; P(X = i \mid Y = y)
$$

In the urn, the column $Y = 1$ is $3, 12, 3$ out of 35, with total 18. So given one white ball, $X$ takes 0, 1, 2 with chances $\frac{3}{18} = \frac{1}{6}$, $\frac{12}{18} = \frac{2}{3}$ and $\frac{1}{6}$. Then $E(X \mid Y = 1) = 0 + \frac{2}{3} + 2 \cdot \frac{1}{6} = 1$.

### Covariance from the table

The covariance says whether $X$ and $Y$ tend to move together. Compute $E(XY)$ cell by cell, then subtract:

$$
E(XY) = \sum_{i,j} i \, j \; P(X = i, Y = j), \qquad \mathrm{Cov}(X, Y) = E(XY) - E(X)\,E(Y)
$$

A cell where $i = 0$ or $j = 0$ adds nothing to $E(XY)$, so skip it.

In the urn, $E(X) = \frac{20 + 2 \cdot 5}{35} = \frac{6}{7}$ and $E(Y) = \frac{18 + 2 \cdot 12 + 3 \cdot 1}{35} = \frac{9}{7}$. The cells that count give $E(XY) = \frac{12 + 2 \cdot 6 + 2 \cdot 3}{35} = \frac{6}{7}$. So:

$$
\mathrm{Cov}(X, Y) = \frac{6}{7} - \frac{6}{7} \cdot \frac{9}{7} = -\frac{12}{49}
$$

It is negative: more blue balls leave less room for white ones.

Two facts that exams test again and again:

- Independent implies $\mathrm{Cov}(X, Y) = 0$. **The reverse is false.** In the 2025 final, $S = X + Y$ and $T = X - Y$ had covariance 0 and were still dependent.
- $V(X + Y) = V(X) + V(Y) + 2\,\mathrm{Cov}(X, Y)$. The covariance term disappears only when it is 0.

<details><summary>Check yourself: Cov(X, Y) = 0. Can you say X and Y are independent?</summary>

No. Covariance 0 only says there is no linear trend. To prove independence you must check every cell. To prove dependence, one bad cell is enough.

</details>

### A new variable from the pair

Exams often build a new variable from the pair: $X + Y$, $X - Y$, $XY$, $\min(X, Y)$. The method is always the same. Write the new value in each cell, then add the cells that share a value.

For a sum there is a formula:

$$
P(X + Y = k) = \sum_{i} P(X = i, Y = k - i)
$$

**Important exercise (from the course).** $X \sim \mathcal{P}(\lambda_1)$, $Y \sim \mathcal{P}(\lambda_2)$, independent. Then:

$$
P(X + Y = k) = \sum_{i=0}^{k} e^{-\lambda_1}\frac{\lambda_1^i}{i!}\, e^{-\lambda_2}\frac{\lambda_2^{k-i}}{(k-i)!} = \frac{e^{-(\lambda_1+\lambda_2)}}{k!} \sum_{i=0}^{k} C_k^i \lambda_1^i \lambda_2^{k-i}
$$

The sum is $(\lambda_1 + \lambda_2)^k$ by the binomial formula. So $X + Y \sim \mathcal{P}(\lambda_1 + \lambda_2)$.

### Two independent variables with the same law

This setting came back in the 2025 DS and the 2026 DS. $X$ and $Z$ are independent and have the same law.

**Equal values.** Split on the common value $k$, then use independence:

$$
P(X = Z) = \sum_{k} P(X = k)\, P(Z = k) = \sum_k P(X = k)^2
$$

**Who is bigger.** $X > Z$ and $X < Z$ have the same chance, because swapping the names changes nothing. The three cases $X > Z$, $X < Z$, $X = Z$ cover everything, so:

$$
P(X > Z) = P(X < Z) = \frac{1 - P(X = Z)}{2}
$$

**The minimum.** $\min(X, Z) > k$ means both are above $k$:

$$
P(\min(X, Z) > k) = P(X > k)\, P(Z > k)
$$

For two geometric laws $\mathcal{G}(p)$, with $q = 1 - p$, this gives $P(X = Z) = \frac{p}{2 - p}$ and $P(\min > k) = q^{2k}$. So the minimum is again geometric, with parameter $1 - q^2$.

<details><summary>Check yourself: X and Z are independent, both uniform on {1, 2, 3, 4}. What is P(X = Z)? And P(X > Z)?</summary>

$P(X = Z) = 4 \times \left(\frac{1}{4}\right)^2 = \frac{1}{4}$. Then $P(X > Z) = \frac{1 - \frac{1}{4}}{2} = \frac{3}{8}$.

</details>

### Worked example: the 2026 DS, exercise 1

**Task.** $X(\Omega) = \{-2, 0, 1\}$, $Y(\Omega) = \{-1, 1, 2\}$, with this joint law:

| X / Y | $y = -1$ | $y = 1$ | $y = 2$ |
| --- | --- | --- | --- |
| $x = -2$ | 0.2 | 0.2 | 0.05 |
| $x = 0$ | 0.1 | 0.1 | 0.05 |
| $x = 1$ | 0.2 | 0 | 0.1 |

Find the marginals and say whether $X$ and $Y$ are independent. Find the law of $X$ given $Y = 1$, then $E(X \mid Y = 1)$ and $\mathrm{Cov}(X, Y)$. Finish with the law, mean and variance of $Z = X + Y$.

**Step 1: marginals.** Rows give $X$: 0.45, 0.25, 0.3. Columns give $Y$: 0.5, 0.3, 0.2.

**Step 2: independence.** The cell $(1, 1)$ is 0, but $0.3 \times 0.3 = 0.09$. So $X$ and $Y$ are not independent.

**Step 3: conditional law.** Divide the column $y = 1$ by 0.3: $\frac{2}{3}$, $\frac{1}{3}$, 0. So $E(X \mid Y = 1) = -2 \cdot \frac{2}{3} + 0 + 0 = -\frac{4}{3}$.

**Step 4: covariance.** $E(X) = -0.9 + 0.3 = -0.6$ and $E(Y) = -0.5 + 0.3 + 0.4 = 0.2$. The row $x = 0$ adds nothing to $E(XY)$:

$$
E(XY) = 0.4 - 0.4 - 0.2 - 0.2 + 0.2 = -0.2
$$

So $\mathrm{Cov}(X, Y) = -0.2 - (-0.6)(0.2) = -0.08$.

**Step 5: law of Z.** Write $x + y$ in each cell and group equal sums:

| $z$ | $-3$ | $-1$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- |
| $P(Z = z)$ | 0.2 | 0.3 | 0.25 | 0.1 | 0.05 | 0.1 |

$E(Z) = -0.6 + 0.2 = -0.4$. $E(Z^2) = 1.8 + 0.3 + 0.1 + 0.2 + 0.9 = 3.3$, so $V(Z) = 3.3 - 0.16 = 3.14$.

**Check the result.** The law of $Z$ adds up to 1. And $V(X) + V(Y) + 2\,\mathrm{Cov}(X, Y) = 1.74 + 1.56 - 0.16 = 3.14$, the same value.

### Common mistakes

- **Multiplying the marginals to build the joint table.** That is only allowed when the exercise says the variables are independent.
- **Saying "independent" after checking one cell.** You need every cell. One failing cell proves dependence.
- **Concluding "independent" from a covariance of 0.** Covariance 0 does not prove independence.
- **Dividing by the whole table in a conditional law.** Divide by the total of the column you keep, $P(Y = y)$.
- **Forgetting $2\,\mathrm{Cov}$ in $V(X + Y)$.** Drop it only when the variables are independent or the covariance is 0.
- **Forgetting cells when listing the values of $X + Y$.** Write the sum in every cell, then group.

### In one sentence

The joint table holds everything: its edges give each variable alone, one column divided by its total gives a conditional law, and $E(XY) - E(X)E(Y)$ gives the covariance.

## Learn (beginner)

### What you will be able to do

- Build the joint table of two variables from an experiment.
- Find the law of $X$ alone and of $Y$ alone from the table.
- Say whether $X$ and $Y$ are independent, with a one-line proof.
- Find a conditional law, a conditional mean and the covariance.
- Find the law of a new variable such as $X + Y$, and compare two independent variables with $P(X = Z)$ and $P(X > Z)$.

### Step 0: the maths you need here

- Adding fractions with the same bottom: $\frac{1}{8} + \frac{1}{8} + \frac{1}{8} = \frac{3}{8}$.
- Multiplying fractions: top times top, bottom times bottom. $\frac{3}{8} \times \frac{3}{8} = \frac{9}{64}$.
- To compare $\frac{1}{8}$ and $\frac{9}{64}$, put them on the same bottom: $\frac{1}{8} = \frac{8}{64}$.
- $\sum_x x\,P(X = x)$ means: multiply each value by its chance, then add.

<details><summary>Try it: is 2/8 × 2/8 equal to 1/16?</summary>

Yes: $\frac{4}{64} = \frac{1}{16}$.

</details>

### Step 1: two numbers from one experiment

Take 3 balls from an urn with blue, white and red balls. You can count two things at once: $X$ = blue balls, $Y$ = white balls.

The pair $(X, Y)$ is a **random pair**. Its law is a table, like a multiplication table where each cell holds a chance. This table is called the **joint law**.

<details><summary>Try it: you throw one die. X = the number shown, Y = 1 if it is even and 0 otherwise. Is (X, Y) a random pair?</summary>

Yes. One experiment, two numbers read from the same result. For example, a 4 gives $(4, 1)$.

</details>

### Step 2: filling the table

The urn has 2 blue, 3 white and 2 red balls. Picking 3 of 7 gives $C_7^3 = 35$ samples, all equally likely.

To get 1 blue and 1 white, you also need 1 red. Count the ways for each colour and multiply: $C_2^1 \times C_3^1 \times C_2^1 = 2 \times 3 \times 2 = 12$. So that cell is $\frac{12}{35}$.

Doing every cell gives:

| | 0 white | 1 white | 2 white | 3 white | Row total |
| --- | --- | --- | --- | --- | --- |
| 0 blue | 0 | 3 | 6 | 1 | 10 |
| 1 blue | 2 | 12 | 6 | 0 | 20 |
| 2 blue | 2 | 3 | 0 | 0 | 5 |
| Column total | 4 | 18 | 12 | 1 | 35 |

(Each number is out of 35.) The top-left is 0: with no blue and no white you would need 3 red, but there are only 2.

<details><summary>Try it: check the cell "0 blue, 2 white".</summary>

You need 0 blue, 2 white and 1 red: $C_2^0 \times C_3^2 \times C_2^1 = 1 \times 3 \times 2 = 6$. So $\frac{6}{35}$, as in the table.

</details>

### Step 3: reading the edges

The **row totals** give the law of $X$ alone. The **column totals** give the law of $Y$ alone. These are the *marginal* laws, because they sit in the margins of the table.

So $P(X = 1) = \frac{20}{35}$ and $P(Y = 1) = \frac{18}{35}$.

<details><summary>Try it: what is P(X = 2)?</summary>

Add the row: $\frac{2 + 3 + 0 + 0}{35} = \frac{5}{35} = \frac{1}{7}$.

</details>

### Step 4: answering questions with the table

Every question becomes "which cells?":

- "More blue than white": cells where $X > Y$. That is $2 + 2 + 3 = 7$, so $\frac{7}{35}$.
- "Same number of each": the diagonal. That is $0 + 12 + 0 = 12$, so $\frac{12}{35}$.

<details><summary>Try it: what is the chance of at least 2 white balls?</summary>

Take the columns "2 white" and "3 white": $12 + 1 = 13$, so $\frac{13}{35}$.

</details>

### Step 5: independent or not?

$X$ and $Y$ are independent when **every** cell equals its row total times its column total.

Look at the top-left cell. It is 0. But $\frac{10}{35} \times \frac{4}{35}$ is not 0. One broken cell is enough: $X$ and $Y$ are **not** independent. That makes sense, because more blue balls leave less room for white ones.

<details><summary>Try it: a cell holds 0.12, its row total is 0.4 and its column total is 0.3. Does this cell break independence?</summary>

No. $0.4 \times 0.3 = 0.12$, so this cell agrees. That alone proves nothing: you still have to check the other cells.

</details>

### Step 6: zoom into one column

"Given that $Y = 1$" means you already know there is 1 white ball. Keep only that column and forget the others.

The column is $3, 12, 3$, out of 35, and its total is 18. Divide each cell by 18:

| $X$ given $Y = 1$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| chance | $\frac{3}{18} = \frac{1}{6}$ | $\frac{12}{18} = \frac{2}{3}$ | $\frac{3}{18} = \frac{1}{6}$ |

This is the **conditional law** of $X$ given $Y = 1$. Its average is the **conditional expectation**:

$$
E(X \mid Y = 1) = 0 \cdot \tfrac{1}{6} + 1 \cdot \tfrac{2}{3} + 2 \cdot \tfrac{1}{6} = 1
$$

<details><summary>Try it: find the law of X given Y = 2.</summary>

The column is $6, 6, 0$, total 12. So 0 and 1 each have chance $\frac{6}{12} = \frac{1}{2}$, and 2 has chance 0.

</details>

### Step 7: covariance, do they move together?

The **covariance** is positive when big $X$ comes with big $Y$, negative when big $X$ comes with small $Y$. The recipe:

1. $E(X)$ and $E(Y)$ from the edges.
2. $E(XY)$: in each cell, multiply $x \times y \times$ the chance, then add. Cells with a 0 value add nothing.
3. $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$.

In the urn: $E(X) = \frac{6}{7}$, $E(Y) = \frac{9}{7}$, $E(XY) = \frac{12 + 12 + 6}{35} = \frac{6}{7}$. So $\mathrm{Cov} = \frac{6}{7} - \frac{54}{49} = -\frac{12}{49}$. Negative, as expected.

One trap: independent gives covariance 0, but covariance 0 does **not** give independent.

<details><summary>Try it: E(X) = 2, E(Y) = 3 and E(XY) = 6. What is the covariance? Are X and Y independent?</summary>

$\mathrm{Cov} = 6 - 2 \times 3 = 0$. You cannot conclude: you must check the cells of the table.

</details>

### Step 8: a new variable from the pair

To get the law of $X + Y$, write $x + y$ in every cell. Then add the chances of the cells that show the same number. The same works for $X - Y$, $XY$ or $\max(X, Y)$.

For two independent Poisson counts, the sum is again Poisson, and the averages add: $\mathcal{P}(\lambda_1) + \mathcal{P}(\lambda_2) = \mathcal{P}(\lambda_1 + \lambda_2)$. For example, 2 calls per minute on line A and 3 on line B give 5 per minute in total.

<details><summary>Try it: in the urn table, what is P(X + Y = 3)?</summary>

The cells with sum 3 are (0, 3), (1, 2) and (2, 1): $1 + 6 + 3 = 10$, so $\frac{10}{35}$.

</details>

### Exam recipe: a joint table is given

1. **Marginals:** add each row for $X$, each column for $Y$. Check that each law adds up to 1.
2. **Independent?** Look for a 0 cell first. If none, test cells until one fails. Write: "$P(X = a, Y = b) \neq P(X = a)P(Y = b)$, so not independent."
3. **Conditional law given $Y = y$:** divide the column by $P(Y = y)$. Then $E(X \mid Y = y) = \sum x \times$ the new chances.
4. **Covariance:** $E(X)$, $E(Y)$, then $E(XY)$ cell by cell, then $E(XY) - E(X)E(Y)$.
5. **Law of $Z = X + Y$:** write $x + y$ in each cell, group equal values, check the total is 1.
6. **$E(Z)$ and $V(Z)$:** $E(Z) = E(X) + E(Y)$. Get $V(Z) = E(Z^2) - E(Z)^2$ from the law of $Z$, and check it with $V(X) + V(Y) + 2\,\mathrm{Cov}$.

### Exam recipe: two independent variables with the same law

1. **$P(X = Z)$:** $\sum_k P(X = k)^2$. For a geometric law this is a geometric series.
2. **$P(X > Z)$:** $\frac{1 - P(X = Z)}{2}$, because $P(X > Z) = P(X < Z)$.
3. **$P(\min(X, Z) = X)$:** this is $P(X \le Z) = P(X < Z) + P(X = Z)$.
4. **Law of $\min(X, Z)$:** start from $P(\min > k) = P(X > k)P(Z > k)$.

### Exam-style exercise, solved slowly

**Exercise.** $X$ and $Y$ are independent, both uniform on $\{1, 2, 3\}$. Let $M = \max(X, Y)$.

1. Give the joint law of $(X, Y)$.
2. Compute $P(X = Y)$ and $P(X > Y)$.
3. Find the law of $M$ and $E(M)$.

**Question 1.** Uniform on $\{1, 2, 3\}$ means each value has chance $\frac{1}{3}$. Independent means each cell is the product of its edges. So every cell is $\frac{1}{3} \times \frac{1}{3} = \frac{1}{9}$. The table is 3 by 3, with $\frac{1}{9}$ everywhere.

**Question 2.** $X = Y$ is the diagonal: 3 cells, so $P(X = Y) = \frac{3}{9} = \frac{1}{3}$. By symmetry $P(X > Y) = P(X < Y)$. These three cases cover everything, so $P(X > Y) = \frac{1 - \frac{1}{3}}{2} = \frac{1}{3}$.

**Question 3.** Write $\max(x, y)$ in each cell:

| X / Y | 1 | 2 | 3 |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 3 |
| 2 | 2 | 2 | 3 |
| 3 | 3 | 3 | 3 |

Count the cells: one 1, three 2s, five 3s. Each cell is worth $\frac{1}{9}$:

| $m$ | 1 | 2 | 3 |
| --- | --- | --- | --- |
| $P(M = m)$ | $\frac{1}{9}$ | $\frac{3}{9}$ | $\frac{5}{9}$ |

The total is $\frac{9}{9} = 1$, good. Then $E(M) = \frac{1 \cdot 1 + 2 \cdot 3 + 3 \cdot 5}{9} = \frac{22}{9} \approx 2.44$.

That makes sense: the larger of two values sits above the average value 2.

### Remember this

- Rows give $X$, columns give $Y$.
- One cell with $P(X = i, Y = j) \neq P(X = i)P(Y = j)$ proves dependence.
- Conditional law: one column divided by its total.
- $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$, and covariance 0 does not mean independent.
- Same law and independent: $P(X = Z) = \sum P(X = k)^2$ and $P(X > Z) = \frac{1 - P(X = Z)}{2}$.

## Key points

- Joint law: all $P(X = i, Y = j)$, in a table that sums to 1.
- Marginals: add rows or columns. The joint law gives the marginals, not the reverse.
- Independent: $P(X = i, Y = j) = P(X = i)P(Y = j)$ for **every** cell.
- Conditional law given $Y = y$: divide that column by $P(Y = y)$.
- $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$. Independent gives 0, but 0 does not give independent.
- New variable from the pair: write its value in each cell, then group. $P(X + Y = k) = \sum_i P(X = i, Y = k - i)$.
- Independent Poissons add: $\mathcal{P}(\lambda_1) + \mathcal{P}(\lambda_2) = \mathcal{P}(\lambda_1 + \lambda_2)$.
- Same law and independent: $P(X > Z) = \frac{1 - P(X = Z)}{2}$.

## Cards

Q: How do you get $P(X = i)$ from the joint law?
A: $\sum_j P(X = i, Y = j)$, the row total

Q: Discrete X and Y independent means?
A: $P(X = i, Y = j) = P(X = i)\,P(Y = j)$ for every $i, j$

Q: How to prove X and Y are NOT independent?
A: Find one cell where $P(X=i, Y=j) \neq P(X=i)P(Y=j)$

Q: Law of $X + Y$ with $X \sim \mathcal{P}(\lambda_1)$, $Y \sim \mathcal{P}(\lambda_2)$ independent?
A: $\mathcal{P}(\lambda_1 + \lambda_2)$

loi du couple :: joint law of the pair $(X, Y)$

Q: Conditional law of X given $Y = y$, from the table?
A: Take the column $Y = y$ and divide each cell by $P(Y = y)$

Q: Formula for $\mathrm{Cov}(X, Y)$?
A: $E(XY) - E(X)\,E(Y)$, with $E(XY) = \sum_{i,j} i\,j\,P(X = i, Y = j)$

Q: $\mathrm{Cov}(X, Y) = 0$. Are X and Y independent?
A: Not necessarily. Independent gives covariance 0, not the other way round

Q: $V(X + Y)$ in general?
A: $V(X) + V(Y) + 2\,\mathrm{Cov}(X, Y)$

Q: X and Z independent with the same law. $P(X > Z)$?
A: $\frac{1 - P(X = Z)}{2}$, with $P(X = Z) = \sum_k P(X = k)^2$

## Quiz

### The joint law of (X, Y) gives...
- [x] the laws of X and of Y
- [ ] nothing about X alone
- [ ] only E(X)
> Add rows or columns to get the marginals.

### In a joint table, one cell is 0 but its row and column totals are both positive. So X and Y are...
- [ ] independent
- [x] not independent
- [ ] impossible to judge
> Independence needs every cell to equal the product of its totals.

### $X \sim \mathcal{P}(1)$ and $Y \sim \mathcal{P}(4)$ are independent. $X + Y$ follows...
- [ ] $\mathcal{P}(4)$
- [x] $\mathcal{P}(5)$
- [ ] $\mathcal{B}(5, \frac{1}{2})$
> Independent Poisson variables add their parameters.

### $X(\Omega) = \{0, 1, 2\}$ and the column $Y = 1$ holds 0.1, 0.2, 0.1. What is $P(X = 1 \mid Y = 1)$?
- [ ] 0.2
- [x] 0.5
- [ ] 0.08
> Divide by the column total 0.4: 0.2 / 0.4 = 0.5.

### E(X) = 1, E(Y) = 2, E(XY) = 1.5. What is Cov(X, Y)?
- [x] −0.5
- [ ] 1.5
- [ ] 0.5
> $E(XY) - E(X)E(Y) = 1.5 - 2 = -0.5$.

## Practice

1. With the urn table, find the law of $X + Y$.
   <details><summary>Solution</summary>

   $X + Y$ is between 1 and 3. Sum 1: $3 + 2 = 5$. Sum 2: $6 + 12 + 2 = 20$. Sum 3: $1 + 6 + 3 = 10$. So $P = \frac{5}{35}, \frac{20}{35}, \frac{10}{35}$.

   </details>
2. $X$ and $Y$ are independent Bernoulli $\mathcal{B}(p)$. Find the law of $X + Y$.
   <details><summary>Solution</summary>

   $P(0) = (1-p)^2$, $P(1) = 2p(1-p)$, $P(2) = p^2$. This is $\mathcal{B}(2, p)$.

   </details>
3. Exam style. The joint law of $(X, Y)$ is:

   | X / Y | $y = 0$ | $y = 1$ |
   | --- | --- | --- |
   | $x = 0$ | 0.1 | 0.2 |
   | $x = 1$ | 0.2 | 0.1 |
   | $x = 2$ | 0.3 | 0.1 |

   (a) Find the marginal laws. (b) Are $X$ and $Y$ independent? (c) Find the law of $X$ given $Y = 1$ and $E(X \mid Y = 1)$. (d) Compute $\mathrm{Cov}(X, Y)$. (e) Find the law of $X + Y$ and check $E(X + Y)$.
   <details><summary>Solution</summary>

   (a) $X$: 0.3, 0.3, 0.4. $Y$: 0.6, 0.4.

   (b) No: $P(X = 0, Y = 0) = 0.1$ but $0.3 \times 0.6 = 0.18$.

   (c) Divide the column $y = 1$ by 0.4: 0.5, 0.25, 0.25. So $E(X \mid Y = 1) = 0 + 0.25 + 0.5 = 0.75$.

   (d) $E(X) = 0.3 + 0.8 = 1.1$, $E(Y) = 0.4$, $E(XY) = 1 \cdot 0.1 + 2 \cdot 0.1 = 0.3$. So $\mathrm{Cov} = 0.3 - 0.44 = -0.14$.

   (e) $P(X + Y = 0) = 0.1$, $P(1) = 0.2 + 0.2 = 0.4$, $P(2) = 0.1 + 0.3 = 0.4$, $P(3) = 0.1$. $E(X + Y) = 0.4 + 0.8 + 0.3 = 1.5 = 1.1 + 0.4$.

   </details>
4. Exam style. $X$ and $Z$ are independent, both $\mathcal{G}(\frac{1}{3})$. Compute $P(X = Z)$, $P(X > Z)$ and $P(\min(X, Z) = X)$.
   <details><summary>Solution</summary>

   With $p = \frac{1}{3}$: $P(X = Z) = \frac{p}{2 - p} = \frac{1/3}{5/3} = \frac{1}{5}$.

   $P(X > Z) = \frac{1 - \frac{1}{5}}{2} = \frac{2}{5}$.

   $P(\min(X, Z) = X) = P(X \le Z) = \frac{2}{5} + \frac{1}{5} = \frac{3}{5}$.

   </details>
5. $X$ and $Z$ are independent, both $\mathcal{G}(p)$, with $q = 1 - p$. Find the law of $T = \min(X, Z)$.
   <details><summary>Solution</summary>

   $P(T > k) = P(X > k)\,P(Z > k) = q^k \cdot q^k = (q^2)^k$. A variable with $P(T > k) = (q^2)^k$ is geometric with failure chance $q^2$. So $T \sim \mathcal{G}(1 - q^2)$.

   </details>
