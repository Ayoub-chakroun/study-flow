---
id: normal-law
title: The normal law
lang: en
minutes: 30
tags: [chapter-9, chapter-10, chapter-11]
prereqs: [continuous-random-variables]
---

## Learn

The normal (Gaussian) law models anything that is the sum of many small effects: trip times, grades, measurement errors. In the 2025 final it was worth 11 points out of 20. Every question uses the same move: **standardise, then read the table**.

### Definition

$X \sim \mathcal{N}(m, \sigma^2)$, with $m \in \mathbb{R}$ and $\sigma > 0$, when its density is:

$$
f(x) = \frac{1}{\sqrt{2\pi\sigma^2}} \exp\left[-\frac{1}{2}\left(\frac{x - m}{\sigma}\right)^2\right]
$$

Then $E(X) = m$ and $V(X) = \sigma^2$. The proofs use the substitution $y = \frac{x - m}{\sigma}$ and $\int_{\mathbb{R}} e^{-y^2/2}\,dy = \sqrt{2\pi}$.

Watch the notation: the second parameter is the **variance**. $\mathcal{N}(13, 3^2)$ has standard deviation 3.

### The standard normal law

$\mathcal{N}(0, 1)$ is the *centred reduced* law (*loi normale centrée réduite*). Its distribution function is written $\Phi$:

$$
\Phi(t) = P(U \le t) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{t} e^{-x^2/2}\,dx
$$

There is no formula for $\Phi$; you read it in the table. Two facts let the table cover every case:

- **Symmetry:** $\Phi(-t) = 1 - \Phi(t)$. The table only lists $t \ge 0$.
- **Quantiles:** $\Phi$ is continuous and strictly increasing, so it has an inverse $\Phi^{-1}$ (the *fractile*). For $\alpha < 0.5$, $\Phi^{-1}(\alpha) = -\Phi^{-1}(1 - \alpha)$.

Values you will use again and again:

| $\Phi(1)$ | $\Phi(1.645)$ | $\Phi(1.96)$ | $\Phi^{-1}(0.90)$ | $\Phi^{-1}(0.95)$ | $\Phi^{-1}(0.975)$ |
| --- | --- | --- | --- | --- | --- |
| 0.8413 | 0.95 | 0.975 | 1.2816 | 1.6449 | 1.96 |

### Standardising

The normal law is stable under affine maps: if $X \sim \mathcal{N}(m, \sigma^2)$ and $a \neq 0$, then $aX + b \sim \mathcal{N}(am + b, (a\sigma)^2)$. With $a = \frac{1}{\sigma}$ and $b = -\frac{m}{\sigma}$:

$$
\frac{X - m}{\sigma} \sim \mathcal{N}(0, 1)
\qquad\text{so}\qquad
P(X \le t) = \Phi\left(\frac{t - m}{\sigma}\right)
$$

<visual name="bell-area"></visual>

### Worked example (from the course)

$X \sim \mathcal{N}(101, 1.5^2)$.

1. $P(X < 100) = \Phi\left(\frac{100 - 101}{1.5}\right) = \Phi(-0.67) = 1 - \Phi(0.67) \approx 0.25$.
2. $P(X > 103) = 1 - \Phi\left(\frac{2}{1.5}\right) = 1 - \Phi(1.33) \approx 0.0918$.
3. Find $m$ (with $\sigma = 1.5$) so that $P(X \ge 99) \ge 0.95$:

$$
1 - \Phi\left(\frac{99 - m}{1.5}\right) \ge 0.95 \iff \frac{99 - m}{1.5} \le \Phi^{-1}(0.05) = -1.6449 \iff m \ge 101.47
$$

### Sums of independent normal variables

If $X \sim \mathcal{N}(m_1, \sigma_1^2)$ and $Y \sim \mathcal{N}(m_2, \sigma_2^2)$ are **independent**, then:

$$
aX + bY \sim \mathcal{N}\left(a m_1 + b m_2,\ a^2\sigma_1^2 + b^2\sigma_2^2\right)
$$

Means combine like $E$, variances like $V$ for independent variables.

**Example (2025 exam, Ex. 3).** $X \sim \mathcal{N}(7, 1)$ and $Y \sim \mathcal{N}(6, 3)$, independent: $X + Y \sim \mathcal{N}(13, 4)$.

### Central limit theorem

Let $X_1, \dots, X_n$ be independent with the same law, mean $m$ and variance $\sigma^2$. Let $S_n = \frac{1}{n}\sum X_i$, so $E(S_n) = m$ and $V(S_n) = \frac{\sigma^2}{n}$. Then for every $t$:

$$
P\left(\frac{S_n - m}{\sigma / \sqrt{n}} \le t\right) \xrightarrow[n \to \infty]{} \Phi(t)
$$

An average of many independent pieces is approximately normal, whatever the law of each piece. That is why the normal law appears everywhere.

<details><summary>Check yourself: X ~ N(20, 4²). What is P(X ≤ 24)?</summary>

$\Phi\left(\frac{24 - 20}{4}\right) = \Phi(1) \approx 0.8413$.

</details>

### Common mistakes

- Dividing by the variance instead of the standard deviation. In $\mathcal{N}(16, 4)$, divide by 2.
- Looking up a negative value. Use $\Phi(-t) = 1 - \Phi(t)$.
- Adding standard deviations. Add **variances**, and only for independent variables.

## Learn (beginner)

### The bell

Measure the trip time of the same bus every day for a year. Most days it takes about 13 minutes. Some days 11 or 15. Very rarely 5 or 21. Draw how often each time happens and you get a **bell**.

That bell is the normal law. Two numbers describe it:

- $m$, the middle of the bell (the average);
- $\sigma$, how wide it is (the standard deviation).

We write $\mathcal{N}(m, \sigma^2)$. Careful: the second number is $\sigma^2$, the square. $\mathcal{N}(13, 9)$ means a spread of 3.

### Chances are areas under the bell

Like any density, probabilities are areas. "Late" means the trip takes longer than the time you have. That is the area to the right of your limit.

Play with it. Move the limit and watch the pink area grow and shrink.

<visual name="bell-area"></visual>

### One table for every bell

Every exam bell has a different $m$ and $\sigma$. But there is only one table: the one for $\mathcal{N}(0, 1)$, the bell centred at 0 with spread 1. Its areas are written $\Phi(t) = P(U \le t)$.

The trick is to turn your bell into that one. Ask: **how many spreads away from the middle is my limit?**

$$
z = \frac{\text{limit} - m}{\sigma}
$$

Then $P(X \le \text{limit}) = \Phi(z)$.

### Worked example, step by step

A trip takes $\mathcal{N}(13, 3^2)$ minutes. You leave at 8:45 and must arrive by 9:00, so you have 15 minutes. Chance of being late?

1. Spread: $\sigma = 3$.
2. How far is 15? $z = \frac{15 - 13}{3} \approx 0.67$ spreads.
3. On time is $\Phi(0.67) \approx 0.7486$ (from the table).
4. Late is the rest: $1 - 0.7486 = 0.2514$, about 25%.

That is Exercise 4 of the 2025 exam.

### Negative z? Flip it

The table only shows positive $z$. The bell is symmetric, so the area left of $-z$ equals the area right of $+z$:

$$
\Phi(-z) = 1 - \Phi(z)
$$

### Going backwards: "with 90% chance"

Sometimes you know the chance and want the limit. "When should he leave to be on time 90% of the time?"

1. Find $z$ with $\Phi(z) = 0.90$. The second table gives $z = 1.2816$.
2. Undo the standardising: limit $= m + z\sigma = 13 + 1.2816 \times 3 \approx 16.84$ minutes.
3. He must leave about 17 minutes before 9:00, so by 8:43.

### Adding two independent trips

Train then bus, independent: the total is normal too. Add the averages, and add the **variances** (not the spreads).

$\mathcal{N}(16, 4) + \mathcal{N}(9, 1) = \mathcal{N}(25, 5)$, so the spread of the total is $\sqrt{5}$.

### Mistakes students make

- Dividing by $\sigma^2$ instead of $\sigma$.
- Adding spreads: $2 + 1 = 3$ is wrong; it is $\sqrt{4 + 1}$.

### In one sentence

Turn your limit into "how many spreads from the middle", $z = \frac{t - m}{\sigma}$, and read $\Phi(z)$ in the table.

<details><summary>Check yourself: grades follow N(12, 2²). Chance of more than 14?</summary>

$z = \frac{14 - 12}{2} = 1$, so $1 - \Phi(1) \approx 0.1587$, about 16%.

</details>

## Key points

- $X \sim \mathcal{N}(m, \sigma^2)$: $E(X) = m$, $V(X) = \sigma^2$.
- Standardise: $\frac{X - m}{\sigma} \sim \mathcal{N}(0,1)$, so $P(X \le t) = \Phi\left(\frac{t-m}{\sigma}\right)$.
- $\Phi(-t) = 1 - \Phi(t)$ and $\Phi^{-1}(\alpha) = -\Phi^{-1}(1-\alpha)$.
- Independent: $aX + bY \sim \mathcal{N}(am_1 + bm_2, a^2\sigma_1^2 + b^2\sigma_2^2)$.
- Central limit theorem: averages of many independent pieces are approximately normal.

## Cards

Q: How do you standardise $X \sim \mathcal{N}(m, \sigma^2)$?
A: $\frac{X - m}{\sigma} \sim \mathcal{N}(0, 1)$

Q: $\Phi(-t)$?
A: $1 - \Phi(t)$

Q: $\Phi^{-1}(0.95)$ and $\Phi^{-1}(0.90)$?
A: 1.6449 and 1.2816

Q: $\Phi(1)$?
A: 0.8413

Q: X, Y independent normals. Law of $X + Y$?
A: $\mathcal{N}(m_1 + m_2, \sigma_1^2 + \sigma_2^2)$

Q: Law of $aX + b$ when $X \sim \mathcal{N}(m, \sigma^2)$?
A: $\mathcal{N}(am + b, a^2\sigma^2)$

loi normale centrée réduite :: standard normal law $\mathcal{N}(0, 1)$, distribution function $\Phi$

## Quiz

### $X \sim \mathcal{N}(16, 4)$. What is $P(X > 18)$?
- [x] $1 - \Phi(1)$
- [ ] $1 - \Phi(0.5)$
- [ ] $\Phi(1)$
> $\sigma = 2$, so $z = \frac{18 - 16}{2} = 1$; "more than" is $1 - \Phi$.

### $\Phi(-1.5)$ equals...
- [ ] $-\Phi(1.5)$
- [x] $1 - \Phi(1.5)$
- [ ] $\Phi(1.5)$
> Symmetry of the bell.

### X ~ N(7, 1) and Y ~ N(6, 3) are independent. X + Y follows...
- [ ] N(13, 2)
- [x] N(13, 4)
- [ ] N(13, 16)
> Add the means and add the variances.

## Practice

1. $X \sim \mathcal{N}(50, 10^2)$. Find $P(40 < X < 65)$.
   <details><summary>Solution</summary>

   $\Phi(1.5) - \Phi(-1) = 0.9332 - (1 - 0.8413) = 0.7745$.

   </details>
2. A machine fills bottles with $\mathcal{N}(m, 2^2)$ ml. Find $m$ so that only 5% hold less than 500 ml.
   <details><summary>Solution</summary>

   $\Phi\left(\frac{500 - m}{2}\right) = 0.05$, so $\frac{500 - m}{2} = -1.6449$ and $m \approx 503.3$ ml.

   </details>
