---
id: random-vectors
title: Pairs of random variables
lang: en
minutes: 25
tags: [chapter-5, chapter-6]
prereqs: [discrete-random-variables]
---

## Learn

One random variable is sometimes not enough. A pair $(X, Y)$ lets you ask questions that link two numbers, like $P(X > Y)$ or the law of $X + Y$.

### Joint law

A **random pair** (*couple aléatoire*) is $\omega \mapsto (X(\omega), Y(\omega))$. Its **joint law** (*loi du couple*) is given by:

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

If $X$ and $Y$ are independent, so are $f(X)$ and $g(Y)$.

### The law of a sum

To find the law of $Z = X + Y$, list the ways to reach $k$:

$$
P(Z = k) = \sum_{i} P(X = i, Y = k - i)
$$

**Important exercise (from the course).** $X \sim \mathcal{P}(\lambda_1)$, $Y \sim \mathcal{P}(\lambda_2)$, independent. Then:

$$
P(Z = k) = \sum_{i=0}^{k} e^{-\lambda_1}\frac{\lambda_1^i}{i!}\, e^{-\lambda_2}\frac{\lambda_2^{k-i}}{(k-i)!} = \frac{e^{-(\lambda_1+\lambda_2)}}{k!} \sum_{i=0}^{k} C_k^i \lambda_1^i \lambda_2^{k-i}
$$

The sum is $(\lambda_1 + \lambda_2)^k$ by the binomial formula. So $Z \sim \mathcal{P}(\lambda_1 + \lambda_2)$.

<details><summary>Check yourself: in the urn table, what is P(Y = 1)?</summary>

Add the column: $\frac{3 + 12 + 3}{35} = \frac{18}{35}$.

</details>

### Common mistakes

- Multiplying marginals to build the joint table when nothing says the variables are independent.
- Checking independence on one cell and concluding "independent". You need **every** cell. One failing cell proves dependence.
- Forgetting the cells that are 0 when listing the values of $X + Y$.

## Learn (beginner)

### Two numbers from one experiment

Take 3 balls from an urn with blue, white and red balls. You can count two things at once: $X$ = blue balls, $Y$ = white balls.

The pair $(X, Y)$ is a **random pair**. Its law is a table, like a multiplication table where each cell holds a chance.

### Filling the table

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

### Reading the edges

The **row totals** give the law of $X$ alone. The **column totals** give the law of $Y$ alone. These are the *marginal* laws, because they sit in the margins of the table.

So $P(X = 1) = \frac{20}{35}$ and $P(Y = 1) = \frac{18}{35}$.

### Answering questions with the table

Every question becomes "which cells?":

- "More blue than white": cells where $X > Y$. That is $2 + 2 + 3 = 7$, so $\frac{7}{35}$.
- "Same number of each": the diagonal. That is $0 + 12 + 0 = 12$, so $\frac{12}{35}$.

### Independent or not?

$X$ and $Y$ are independent when **every** cell equals its row total times its column total.

Look at the top-left cell. It is 0. But $\frac{10}{35} \times \frac{4}{35}$ is not 0. One broken cell is enough: $X$ and $Y$ are **not** independent. That makes sense, because more blue balls leave less room for white ones.

### Adding two variables

To get the law of $X + Y$, collect the cells where the sum is $k$. For two independent Poisson counts, the sum is again Poisson, and the averages add:

$$
\mathcal{P}(\lambda_1) + \mathcal{P}(\lambda_2) = \mathcal{P}(\lambda_1 + \lambda_2)
$$

For example, 2 calls per minute on line A and 3 on line B give 5 per minute in total.

### Mistakes students make

- Building the table by multiplying the edges, without being told the variables are independent.
- Saying "independent" after checking a single cell. You need all of them to say yes.

### In one sentence

The joint table holds everything: its edges give each variable alone, and independence means every cell is a product of its edges.

<details><summary>Check yourself: from the table, what is P(X = 2)?</summary>

Add the row: $\frac{2 + 3 + 0 + 0}{35} = \frac{5}{35} = \frac{1}{7}$.

</details>

## Key points

- Joint law: all $P(X = i, Y = j)$, in a table that sums to 1.
- Marginals: add rows or columns. The joint law gives the marginals, not the reverse.
- Independent: $P(X = i, Y = j) = P(X = i)P(Y = j)$ for **every** cell.
- Sum: $P(X + Y = k) = \sum_i P(X = i, Y = k - i)$.
- Independent Poissons add: $\mathcal{P}(\lambda_1) + \mathcal{P}(\lambda_2) = \mathcal{P}(\lambda_1 + \lambda_2)$.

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

## Practice

1. With the urn table, find the law of $X + Y$.
   <details><summary>Solution</summary>

   $X + Y$ is between 1 and 3. Sum 1: $3 + 2 = 5$. Sum 2: $6 + 12 + 2 = 20$. Sum 3: $1 + 6 + 3 = 10$. So $P = \frac{5}{35}, \frac{20}{35}, \frac{10}{35}$.

   </details>
2. $X$ and $Y$ are independent Bernoulli $\mathcal{B}(p)$. Find the law of $X + Y$.
   <details><summary>Solution</summary>

   $P(0) = (1-p)^2$, $P(1) = 2p(1-p)$, $P(2) = p^2$. This is $\mathcal{B}(2, p)$.

   </details>
