---
id: expectation-variance
title: Expectation, variance and covariance
lang: en
minutes: 30
tags: [chapter-7]
prereqs: [random-vectors]
---

## Learn

A law is a whole table. Moments squeeze it into a few numbers.

- The **expectation** says where the values sit on average.
- The **variance** says how spread out they are.
- The **covariance** says how two variables move together.

### Expectation

The expectation (*espérance*, the mean) of a discrete $X$ is:

$$
E(X) = \sum_{k \in X(\Omega)} k\, P(X = k)
$$

It is a weighted average of the values, each weighted by its chance.

**Examples.**

- Bernoulli $\mathcal{B}(p)$: $E(X) = 0 \cdot (1-p) + 1 \cdot p = p$.
- Indicator of an event $A$ ($X = 1$ on $A$, 0 elsewhere): $E(X) = P(A)$.
- Constant $X = c$: $E(X) = c$.

**Transfer formula.** For a function $f$, you do not need the law of $f(X)$:

$$
E(f(X)) = \sum_{k \in X(\Omega)} f(k)\, P(X = k)
$$

**Linearity.** For any $X, Y$ and reals $a, b$: $E(aX + bY) = aE(X) + bE(Y)$. No independence needed.

So for $X \sim \mathcal{B}(n, p)$, write $X = X_1 + \dots + X_n$ with $X_i \sim \mathcal{B}(p)$. Then $E(X) = np$.

<visual name="coin-stack"></visual>

### Variance and standard deviation

$$
V(X) = E\big[(X - E(X))^2\big] = E(X^2) - E(X)^2 \ge 0
$$

The standard deviation (*écart-type*) is $\sigma(X) = \sqrt{V(X)}$. Use the second form to compute.

- $V(aX + b) = a^2 V(X)$. Shifting by $b$ changes nothing; scaling by $a$ multiplies by $a^2$.
- $V(X) = 0$ exactly when $X$ is constant.

**Example.** Bernoulli: $E(X^2) = p$, so $V(X) = p - p^2 = p(1-p)$.

### The table to know by heart

| Law | $E(X)$ | $V(X)$ |
| --- | --- | --- |
| Bernoulli $\mathcal{B}(p)$ | $p$ | $p(1-p)$ |
| Binomial $\mathcal{B}(n, p)$ | $np$ | $np(1-p)$ |
| Geometric $\mathcal{G}(p)$ | $\frac{1}{p}$ | $\frac{1-p}{p^2}$ |
| Poisson $\mathcal{P}(\lambda)$ | $\lambda$ | $\lambda$ |
| Uniform $\mathcal{U}\{x_1..x_n\}$ | $\frac{1}{n}\sum x_i$ | |

The geometric mean uses $\sum_{k \ge 1} k x^{k-1} = \frac{1}{(1-x)^2}$ for $|x| < 1$, with $x = 1 - p$.

### Markov and Chebyshev inequalities

- **Markov.** If $X \ge 0$, then for $t > 0$: $P(X \ge t) \le \frac{E(X)}{t}$.
- **Chebyshev** (*Bienaymé-Tchebychev*). For $t > 0$: $P(|X - E(X)| \ge t) \le \frac{V(X)}{t^2}$.

**Worked example (from the course).** Roll a die 3600 times. $S$ counts the 1s, so $S \sim \mathcal{B}(3600, \frac{1}{6})$, $E(S) = 600$ and $V(S) = 3600 \cdot \frac{1}{6} \cdot \frac{5}{6} = 500$.

$$
P(480 < S < 720) = 1 - P(|S - 600| \ge 120) \ge 1 - \frac{500}{120^2} \approx 0.965
$$

### Covariance

$$
\mathrm{cov}(X, Y) = E\big[(X - E(X))(Y - E(Y))\big] = E(XY) - E(X)E(Y)
$$

with $E(XY) = \sum_{i,j} i j\, P(X = i, Y = j)$. Properties:

1. $\mathrm{cov}(X, Y) = \mathrm{cov}(Y, X)$ and $\mathrm{cov}(X, X) = V(X)$.
2. $\mathrm{cov}(aX + b, cY + d) = ac\, \mathrm{cov}(X, Y)$.
3. $|\mathrm{cov}(X, Y)| \le \sigma(X)\sigma(Y)$.
4. If $X, Y$ are independent then $E(XY) = E(X)E(Y)$, so $\mathrm{cov}(X, Y) = 0$.

**The converse of 4 is false.** Take $X$ uniform on $\{-1, 0, 1\}$ and $Y = 1$ if $X = 0$, else $Y = 0$. Then $XY = 0$ always, so $\mathrm{cov}(X, Y) = 0 - 0 \cdot \frac{1}{3} = 0$. But $Y$ is a function of $X$, so they are not independent.

### Variance of a sum

$$
V(X + Y) = V(X) + V(Y) + 2\,\mathrm{cov}(X, Y)
$$

If $X$ and $Y$ are independent, $V(X + Y) = V(X) + V(Y)$ and $V(aX + bY) = a^2V(X) + b^2V(Y)$. For the binomial, the $n$ independent Bernoullis give $V(X) = np(1-p)$.

<details><summary>Check yourself: X uniform on {1, ..., 6}. What is E(X)?</summary>

$\frac{1 + 2 + \dots + 6}{6} = \frac{21}{6} = 3.5$.

</details>

### Common mistakes

- Writing $V(X + Y) = V(X) + V(Y)$ without independence (or zero covariance).
- Writing $V(aX) = aV(X)$. It is $a^2 V(X)$, and $V(-X) = V(X)$.
- Concluding independence from $\mathrm{cov}(X, Y) = 0$. The 2025 exam tests exactly this.

## Learn (beginner)

### Step 0: the maths you need here

- $(a + b)^2 = a^2 + 2ab + b^2$ and $(-3)^2 = 9$: a square is never negative.
- $E(X^2)$ is not $E(X)^2$. The first averages the squares; the second squares the average.
- With a density, a sum $\sum$ becomes an integral $\int$: $E(X) = \int x f(x)\,dx$.

<details><summary>Try it: X is 0 or 2 with chance 1/2 each. Compare E(X²) and E(X)².</summary>

$E(X^2) = \frac{0 + 4}{2} = 2$ and $E(X)^2 = 1^2 = 1$. They differ, and $V(X) = 2 - 1 = 1$.

</details>

### The average you would see in the long run

Play a game: roll a die, win the number shown in dinars. What do you win on average?

Each face comes up $\frac{1}{6}$ of the time. So over many games your average is:

$$
1 \cdot \tfrac{1}{6} + 2 \cdot \tfrac{1}{6} + \dots + 6 \cdot \tfrac{1}{6} = 3.5
$$

That is the **expectation**, $E(X)$. Multiply each value by its chance, then add. You never actually win 3.5, but it is what your games average to.

### Watch it happen

Flip 10 fair coins many times and track the average number of heads. It settles near $10 \times 0.5 = 5$. For a binomial, $E(X) = n \times p$.

<visual name="coin-stack"></visual>

### Expectation is friendly

Two rules make it easy:

- **Add freely.** $E(X + Y) = E(X) + E(Y)$, always.
- **Scale freely.** $E(3X) = 3E(X)$, and $E(X + 5) = E(X) + 5$.

That is why the binomial mean is $np$: $n$ tries, each adds $p$ on average.

### Variance: how far from the average?

Two students both average 10/20. One always gets 10. The other gets 0 or 20. Same average, very different risk.

The **variance** measures that spread. Take the distance to the average, square it, and average that:

$$
V(X) = E\big[(X - E(X))^2\big]
$$

In practice, compute it with the shortcut $V(X) = E(X^2) - E(X)^2$. The **standard deviation** $\sigma = \sqrt{V(X)}$ is back in the same units as $X$.

For the student who always gets 10, $V = 0$. For the 0-or-20 student, every grade is 10 away, so $V = 100$ and $\sigma = 10$.

### Variance is less friendly

- **Scaling squares.** $V(2X) = 4V(X)$, and $V(X + 5) = V(X)$: shifting moves the average, not the spread.
- **Adding needs care.** $V(X + Y) = V(X) + V(Y)$ only when $X$ and $Y$ are independent. Otherwise add $2\,\mathrm{cov}(X, Y)$.

### Covariance: do they move together?

$\mathrm{cov}(X, Y)$ is positive when $X$ and $Y$ tend to be big together, and negative when one is big while the other is small. Compute it with $E(XY) - E(X)E(Y)$.

Independent variables have covariance 0. **But covariance 0 does not prove independence.** Exam favourite: $S = X + Y$ and $T = X - Y$ with $X, Y$ independent Bernoulli. Their covariance is 0, but $S = 0$ forces $T = 0$, so they are linked.

### Mistakes students make

- Adding variances of variables that are not independent.
- Saying "covariance is 0, so they are independent".

### In one sentence

Expectation is the long-run average, variance is the average squared distance from it, and covariance tells you whether two variables move together.

<details><summary>Check yourself: E(X) = 2 and V(X) = 3. What are E(5X - 1) and V(5X - 1)?</summary>

$E = 5 \cdot 2 - 1 = 9$ and $V = 25 \cdot 3 = 75$.

</details>

## Key points

- $E(X) = \sum k P(X = k)$ and $E(f(X)) = \sum f(k) P(X = k)$.
- $E$ is linear, always.
- $V(X) = E(X^2) - E(X)^2$ and $V(aX + b) = a^2V(X)$.
- $V(X + Y) = V(X) + V(Y) + 2\,\mathrm{cov}(X, Y)$.
- Independent implies $\mathrm{cov} = 0$; the converse is false.
- Markov: $P(X \ge t) \le \frac{E(X)}{t}$. Chebyshev: $P(|X - E(X)| \ge t) \le \frac{V(X)}{t^2}$.

## Cards

Q: Shortcut formula for the variance?
A: $V(X) = E(X^2) - E(X)^2$

Q: $V(aX + b)$?
A: $a^2 V(X)$

Q: Mean and variance of $\mathcal{B}(n, p)$?
A: $np$ and $np(1-p)$

Q: Mean and variance of $\mathcal{P}(\lambda)$?
A: $\lambda$ and $\lambda$

Q: Mean and variance of $\mathcal{G}(p)$?
A: $\frac{1}{p}$ and $\frac{1-p}{p^2}$

Q: Chebyshev's inequality?
A: $P(|X - E(X)| \ge t) \le \frac{V(X)}{t^2}$

Q: Does $\mathrm{cov}(X, Y) = 0$ mean X and Y are independent?
A: No. Independent gives covariance 0, not the reverse.

écart-type :: standard deviation, $\sigma(X) = \sqrt{V(X)}$

## Quiz

### $V(X) = 4$. What is $V(-3X + 7)$?
- [ ] $-12$
- [ ] 19
- [x] 36
> $(-3)^2 \cdot 4 = 36$; the $+7$ does not change the spread.

### $X \sim \mathcal{B}(20, 0.3)$. What is $E(X)$?
- [x] 6
- [ ] 4.2
- [ ] 0.3
> $np = 20 \times 0.3$.

### X and Y are not independent. Which is always true?
- [x] $E(X + Y) = E(X) + E(Y)$
- [ ] $V(X + Y) = V(X) + V(Y)$
- [ ] $E(XY) = E(X)E(Y)$
> Linearity of expectation needs no independence.

## Practice

1. $X$ is uniform on $\{-2, -1, 0, 1, 2\}$ and $Y = X^4 - X^2 + 2$. Find $E(Y)$.
   <details><summary>Solution</summary>

   $Y = 2$ when $X \in \{-1, 0, 1\}$ and $Y = 14$ when $X = \pm 2$. So $E(Y) = 2 \cdot \frac{3}{5} + 14 \cdot \frac{2}{5} = \frac{34}{5}$.

   </details>
2. Show that $V(X) = E(X^2) - E(X)^2$.
   <details><summary>Solution</summary>

   Write $m = E(X)$. $E[(X - m)^2] = E(X^2) - 2mE(X) + m^2 = E(X^2) - m^2$, by linearity.

   </details>
