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

### Between two limits

For a chance between two values, subtract two table readings:

$$
P(a < X < b) = \Phi\left(\frac{b - m}{\sigma}\right) - \Phi\left(\frac{a - m}{\sigma}\right)
$$

With $X \sim \mathcal{N}(50, 10^2)$: $P(40 < X < 65) = \Phi(1.5) - \Phi(-1) = 0.9332 - 0.1587 = 0.7745$.

### Finding an unknown from a chance

Some questions give the chance and ask for a limit, a mean or a variance. Read the table backwards to get $z = \Phi^{-1}(\alpha)$, then solve $\frac{t - m}{\sigma} = z$ for the unknown.

- **A limit $t$:** $t = m + z\sigma$. In the 2025 final, $t = 13 + 1.2816 \times 3 \approx 16.84$ minutes.
- **A mean $m$:** see the worked example above.
- **A variance:** in the 2025 final, $T \sim \mathcal{N}(13, 1 + \sigma^2)$ and $P(T > 9.5) = 0.95$. So $\frac{3.5}{\sqrt{1 + \sigma^2}} = 1.645$, which gives $1 + \sigma^2 \approx 4.53$ and $\sigma^2 \approx 3.53$.

### Several independent events

The 2025 final also mixed normal laws with event rules. Each normal law gives the chance of one event. The usual rules then combine them.

- **Both happen:** multiply, because the trips are independent. The secretary is on time if the train is on time **and** the bus is fast enough: $\Phi(1) \times \Phi(1) \approx 0.7078$.
- **At least one happens:** go through the opposite. "At least one on time" is the opposite of "both late": $1 - 0.2514 \times 0.2922 \approx 0.9265$.

<details><summary>Check yourself: two independent trips are on time with chances 0.75 and 0.6. What is the chance that at least one is on time?</summary>

Both late has chance $0.25 \times 0.4 = 0.1$. So at least one on time is $1 - 0.1 = 0.9$.

</details>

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

- **Dividing by the variance instead of the standard deviation.** In $\mathcal{N}(16, 4)$, divide by 2.
- **Looking up a negative value.** The table has none. Use $\Phi(-t) = 1 - \Phi(t)$.
- **Adding standard deviations.** Add **variances**, and only for independent variables.
- **Forgetting the "1 −" for "more than".** The table gives $P(X \le t)$. For $P(X > t)$, take $1 - \Phi(z)$.
- **Adding chances for "at least one".** Use the opposite: $1 - P(\text{all fail})$.

### In one sentence

Turn every limit into $z = \frac{t - m}{\sigma}$, read $\Phi(z)$ in the table, and for a sum of independent normal laws add the means and the variances.

## Learn (beginner)

### What you will be able to do

- Compute the chance that a normal quantity is below, above or between limits.
- Find a limit, a mean or a variance from a given chance.
- Find the law of a sum of two independent normal quantities.
- Combine two independent events: "both" and "at least one".

### Step 0: the maths you need here

- $\sigma$ is the square root of the second number: $\mathcal{N}(13, 9)$ has $\sigma = \sqrt 9 = 3$.
- To standardise, subtract the mean, then divide by $\sigma$: $z = \frac{t - m}{\sigma}$.
- Round $z$ to two decimals before reading the table: $\frac{2}{3} = 0.666\ldots \approx 0.67$.
- Two equations with two unknowns: subtract one from the other to remove $m$.

<details><summary>Try it: solve 3 − m = 0.13σ and 7 − m = 2.13σ.</summary>

Subtract the first from the second: $4 = 2\sigma$, so $\sigma = 2$. Then $m = 3 - 0.13 \times 2 = 2.74$.

</details>

### Step 1: the bell

Measure the trip time of the same bus every day for a year. Most days it takes about 13 minutes. Some days 11 or 15. Very rarely 5 or 21. Draw how often each time happens and you get a **bell**.

That bell is the normal law. Two numbers describe it:

- $m$, the middle of the bell (the average);
- $\sigma$, how wide it is (the standard deviation).

We write $\mathcal{N}(m, \sigma^2)$. Careful: the second number is $\sigma^2$, the square. $\mathcal{N}(13, 9)$ means a spread of 3.

<details><summary>Try it: X ~ N(16, 4). What are the average and the spread?</summary>

The average is 16. The second number is the variance 4, so the spread is $\sqrt{4} = 2$.

</details>

### Step 2: chances are areas under the bell

Like any density, probabilities are areas. "Late" means the trip takes longer than the time you have. That is the area to the right of your limit.

Play with it. Move the limit and watch the pink area grow and shrink.

<visual name="bell-area"></visual>

<details><summary>Try it: the whole area under the bell is 1. What is the area to the left of the middle?</summary>

One half. The bell is symmetric around $m$, so $P(X \le m) = 0.5$.

</details>

### Step 3: one table for every bell

Every exam bell has a different $m$ and $\sigma$. But there is only one table: the one for $\mathcal{N}(0, 1)$, the bell centred at 0 with spread 1. Its areas are written $\Phi(t) = P(U \le t)$.

The trick is to turn your bell into that one. Ask: **how many spreads away from the middle is my limit?**

$$
z = \frac{\text{limit} - m}{\sigma}
$$

Then $P(X \le \text{limit}) = \Phi(z)$.

<details><summary>Try it: X ~ N(20, 4²). How many spreads from the middle is 28?</summary>

$z = \frac{28 - 20}{4} = 2$. So $P(X \le 28) = \Phi(2) \approx 0.9772$.

</details>

### Step 4: a full example

A trip takes $\mathcal{N}(13, 3^2)$ minutes. You leave at 8:45 and must arrive by 9:00, so you have 15 minutes. Chance of being late?

1. Spread: $\sigma = 3$.
2. How far is 15? $z = \frac{15 - 13}{3} \approx 0.67$ spreads.
3. On time is $\Phi(0.67) \approx 0.7486$ (from the table).
4. Late is the rest: $1 - 0.7486 = 0.2514$, about 25%.

That is Exercise 4 of the 2025 exam.

<details><summary>Try it: grades follow N(12, 2²). Chance of more than 14?</summary>

$z = \frac{14 - 12}{2} = 1$, so $1 - \Phi(1) \approx 0.1587$, about 16%.

</details>

### Step 5: negative z? Flip it

The table only shows positive $z$. The bell is symmetric, so the area left of $-z$ equals the area right of $+z$:

$$
\Phi(-z) = 1 - \Phi(z)
$$

<details><summary>Try it: what is Φ(−1)?</summary>

$1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

</details>

### Step 6: going backwards, "with 90% chance"

Sometimes you know the chance and want the limit. "When should he leave to be on time 90% of the time?"

1. Find $z$ with $\Phi(z) = 0.90$. The second table gives $z = 1.2816$.
2. Undo the standardising: limit $= m + z\sigma = 13 + 1.2816 \times 3 \approx 16.84$ minutes.
3. He must leave about 17 minutes before 9:00, so by 8:43.

<details><summary>Try it: X ~ N(100, 10²). Which value t has P(X ≤ t) = 0.95?</summary>

$\Phi(z) = 0.95$ gives $z = 1.645$. So $t = 100 + 1.645 \times 10 \approx 116.5$.

</details>

### Step 7: two independent trips

Train then bus, independent: the total is normal too. Add the averages, and add the **variances** (not the spreads).

$\mathcal{N}(16, 4) + \mathcal{N}(9, 1) = \mathcal{N}(25, 5)$, so the spread of the total is $\sqrt{5}$.

When the question is about two separate events, use the event rules. "Both" means multiply the chances. "At least one" means 1 minus the chance that all fail.

<details><summary>Try it: two independent trips are each late with chance 0.2. What is the chance that at least one is late?</summary>

Both on time: $0.8 \times 0.8 = 0.64$. At least one late: $1 - 0.64 = 0.36$.

</details>

### Mistakes students make

- Dividing by $\sigma^2$ instead of $\sigma$.
- Adding spreads: $2 + 1 = 3$ is wrong; it is $\sqrt{4 + 1}$.
- Forgetting "1 −" when the question says "more than" or "late".

### Exam recipe: a chance from a normal law

1. Write $m$ and $\sigma$. If the law says $\mathcal{N}(m, v)$, then $\sigma = \sqrt{v}$.
2. Write the event with the limit: "late" is $X > t$, "on time" is $X \le t$.
3. Compute $z = \frac{t - m}{\sigma}$, rounded to 2 decimals.
4. Read $\Phi(|z|)$ in the table. If $z < 0$, use $\Phi(z) = 1 - \Phi(-z)$.
5. For $X > t$ take $1 - \Phi(z)$. For $a < X < b$ take $\Phi(z_b) - \Phi(z_a)$.

### Exam recipe: find an unknown from a chance

1. Turn the sentence into $P(X \le t) = \alpha$. If it says $P(X > t) = \alpha$, use $1 - \alpha$.
2. Read $z = \Phi^{-1}(\alpha)$ in the second table. If $\alpha < 0.5$, $z$ is negative.
3. Write $\frac{t - m}{\sigma} = z$ and solve for the unknown $t$, $m$ or $\sigma$.

### Exam recipe: reading the $\mathcal{N}(0, 1)$ table

1. **Forwards** ($z$ given): row = units and first decimal, column = second decimal. $\Phi(1.62)$: row 1.6, column 0.02, read 0.9474.
2. **Negative $z$**: $\Phi(-z) = 1 - \Phi(z)$. So $P(X \ge -0.52) = \Phi(0.52) = 0.6985$.
3. **Between**: $P(-a < X < a) = 2\Phi(a) - 1$. So $P(-1 < X < 1) = 2 \times 0.8413 - 1 = 0.6826$.
4. **Backwards** (chance given): find the chance inside the table, read row + column. Below 0.5, look for $1 -$ chance and put a minus: $\Phi(u) = 0.334$ gives $u \approx -0.43$.

### Exam recipe: find $m$ and $\sigma$ from two chances

1. Turn each sentence into $\Phi(\text{something}) = $ a number above 0.5 if you can: $P(X \ge 7) = 0.0166$ becomes $\Phi\left(\frac{7 - m}{\sigma}\right) = 0.9834$.
2. Read each $z$ backwards in the table: 0.5517 gives 0.13, 0.9834 gives 2.13.
3. Write $\frac{a - m}{\sigma} = z_1$ and $\frac{b - m}{\sigma} = z_2$, then multiply by $\sigma$.
4. Subtract to get $\sigma$, then put it back to get $m$ (Série 3, exercise 7: $\sigma = 2$, $m = 2.74$).

### Exam recipe: two independent quantities

1. **Their sum:** $\mathcal{N}(m_1 + m_2, \sigma_1^2 + \sigma_2^2)$, then use the first recipe.
2. **Both events:** multiply the two chances.
3. **At least one event:** $1 - P(\text{first fails}) \times P(\text{second fails})$.

### Exam-style exercise, solved slowly

**Exercise.** A student takes the bus, then walks. The bus trip $B \sim \mathcal{N}(20, 3^2)$ and the walk $W \sim \mathcal{N}(8, 2^2)$, in minutes, are independent. Class starts at 8:30 and the student leaves at 8:00.

1. Give the law of the total time $T = B + W$.
2. What is the chance of being late?
3. At what time must the student leave to be on time with 95% chance?
4. Days are independent. What is the chance of being late at least once in two days?

**Question 1.** The trips are independent normal laws, so the total is normal. Add the means: $20 + 8 = 28$. Add the variances: $9 + 4 = 13$. So $T \sim \mathcal{N}(28, 13)$, and the spread is $\sqrt{13} \approx 3.606$.

**Question 2.** From 8:00 to 8:30 is 30 minutes. Late means $T > 30$. Then $z = \frac{30 - 28}{3.606} \approx 0.55$. The table gives $\Phi(0.55) = 0.7088$. Late is $1 - 0.7088 = 0.2912$, about 29%.

**Question 3.** We want $P(T \le t) = 0.95$. The table gives $z = 1.6449$. So $t = 28 + 1.6449 \times 3.606 \approx 33.93$ minutes. The student must leave 34 minutes before 8:30, so by 7:56.

**Question 4.** On time on one day has chance 0.7088. On time both days: $0.7088^2 \approx 0.5024$. Late at least once is the opposite: $1 - 0.5024 = 0.4976$, about 50%.

### Remember this

- $\mathcal{N}(m, \sigma^2)$: the second number is the variance. Divide by $\sigma$.
- $z = \frac{t - m}{\sigma}$, then $P(X \le t) = \Phi(z)$.
- $\Phi(-z) = 1 - \Phi(z)$.
- Backwards: $t = m + z\sigma$ with $z = \Phi^{-1}(\alpha)$.
- Independent sum: add the means, add the variances.
- At least one: $1 - P(\text{all fail})$.

## Key points

- $X \sim \mathcal{N}(m, \sigma^2)$: $E(X) = m$, $V(X) = \sigma^2$.
- Standardise: $\frac{X - m}{\sigma} \sim \mathcal{N}(0,1)$, so $P(X \le t) = \Phi\left(\frac{t-m}{\sigma}\right)$.
- $\Phi(-t) = 1 - \Phi(t)$ and $\Phi^{-1}(\alpha) = -\Phi^{-1}(1-\alpha)$.
- Independent: $aX + bY \sim \mathcal{N}(am_1 + bm_2, a^2\sigma_1^2 + b^2\sigma_2^2)$.
- Central limit theorem: averages of many independent pieces are approximately normal.
- Between two limits: $P(a < X < b) = \Phi(z_b) - \Phi(z_a)$.
- Backwards: $z = \Phi^{-1}(\alpha)$, then solve $\frac{t - m}{\sigma} = z$ for the unknown.
- Independent events: "both" multiplies, "at least one" is $1 - P(\text{all fail})$.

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

Q: Two independent events have chances $p_1$ and $p_2$. Chance that at least one happens?
A: $1 - (1 - p_1)(1 - p_2)$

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
3. Exam style. A trip takes $\mathcal{N}(30, 4^2)$ minutes. (a) What is the chance it takes more than 36 minutes? (b) Which time $t$ is beaten 90% of the time, so that $P(X \le t) = 0.90$? (c) Two such trips on different days are independent. What is the chance that at least one takes more than 36 minutes?
   <details><summary>Solution</summary>

   (a) $z = \frac{36 - 30}{4} = 1.5$, so $1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

   (b) $t = 30 + 1.2816 \times 4 \approx 35.13$ minutes.

   (c) Both trips at most 36 minutes: $0.9332^2 \approx 0.8709$. At least one longer: $1 - 0.8709 = 0.1291$.

   </details>
