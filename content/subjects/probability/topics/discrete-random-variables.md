---
id: discrete-random-variables
title: Discrete random variables and their laws
lang: en
minutes: 40
tags: [chapter-4, chapter-5]
prereqs: [conditional-probability, combinations]
---

## Learn

A random variable turns each result of an experiment into a number. Then you can ask "what is the chance the number is 7?" instead of listing outcomes.

This lesson covers the law of a variable and the usual laws. Then it drills the exam questions built on them: a missing constant, a geometric tail, a capped variable $\min(X, m)$ and the second success.

### Definition

A **discrete random variable** (*variable aléatoire*, v.a.) is a function $X : \Omega \to \mathbb{R}$ whose set of values $X(\Omega)$ is countable.

**Example.** Roll a blue and a red die and let $S$ be the sum. Then $\Omega = \{1, \dots, 6\}^2$, $S(b, r) = b + r$, and $S(\Omega) = \{2, 3, \dots, 12\}$.

### The law of $X$

The **law** (*loi*) of $X$ is the list of $P(X = k)$ for every $k \in X(\Omega)$. The events $\{X = k\}$ form a partition of $\Omega$, so:

$$
\sum_{k \in X(\Omega)} P(X = k) = 1
$$

**Worked example.** Two dice, $X = \min(b, r)$. $X = 1$ when at least one die shows 1: that is $36 - 25 = 11$ pairs.

| $k$ | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| $P(X = k)$ | $\frac{11}{36}$ | $\frac{9}{36}$ | $\frac{7}{36}$ | $\frac{5}{36}$ | $\frac{3}{36}$ | $\frac{1}{36}$ |

Two variables can have the same law without being equal. A blue die $X$ and a red die $Y$ are both uniform on $\{1, \dots, 6\}$, yet $P(X = Y) = \frac{6}{36} = \frac{1}{6}$.

### A law with a missing constant

Exercises often give the shape of the law and hide a constant. You find it with the one rule every law obeys: the chances add up to 1.

**Example (TD 3, exercise 1).** A loaded die gives face $k$ with a chance proportional to $k$, so $P(X = k) = c\,k$. Then $c\,(1 + 2 + \dots + 6) = 21c = 1$, so $c = \frac{1}{21}$ and $P(X = k) = \frac{k}{21}$.

The law of $Y = g(X)$ follows by moving each chance to its new value. Here $Y = \frac{1}{X}$ takes the values $1, \frac{1}{2}, \dots, \frac{1}{6}$ with $P(Y = \frac{1}{k}) = \frac{k}{21}$. When $g$ sends two values to the same number, add their chances.

<details><summary>Check yourself: with the loaded die, what is P(X ≥ 5)?</summary>

$\frac{5}{21} + \frac{6}{21} = \frac{11}{21}$.

</details>

### Distribution function

The **distribution function** (*fonction de répartition*) is $F_X(t) = P(X \le t)$ for every real $t$. For the minimum of two dice it is a staircase: $0$ before 1, then $\frac{11}{36}, \frac{20}{36}, \frac{27}{36}, \frac{32}{36}, \frac{35}{36}$, then $1$ from 6 on.

$F_X$ is increasing, goes from 0 (at $-\infty$) to 1 (at $+\infty$), and determines the law. For $a \le b$:

$$
P(a < X \le b) = F_X(b) - F_X(a)
$$

### The usual laws

| Law | Story | $X(\Omega)$ | $P(X = k)$ |
| --- | --- | --- | --- |
| Uniform $\mathcal{U}\{x_1..x_n\}$ | every value equally likely | $\{x_1, \dots, x_n\}$ | $\frac{1}{n}$ |
| Bernoulli $\mathcal{B}(p)$ | one try, success or not | $\{0, 1\}$ | $P(X=1) = p$, $P(X=0) = 1-p$ |
| Binomial $\mathcal{B}(n, p)$ | successes in $n$ independent tries | $\{0, \dots, n\}$ | $C_n^k\, p^k (1-p)^{n-k}$ |
| Geometric $\mathcal{G}(p)$ | rank of the first success | $\mathbb{N}^*$ | $(1-p)^{k-1}\, p$ |
| Poisson $\mathcal{P}(\lambda)$ | count of rare events | $\mathbb{N}$ | $e^{-\lambda} \frac{\lambda^k}{k!}$ |

**Why the binomial formula.** Choose which $k$ of the $n$ tries succeed: $C_n^k$ ways. Each such pattern has probability $p^k (1-p)^{n-k}$.

<visual name="coin-stack"></visual>

### The tail of the geometric law

Both DS papers (2025 and 2026) open their geometric exercise with $P(X > n)$. Let $X \sim \mathcal{G}(p)$ and $q = 1 - p$. $X > n$ means the first $n$ tries all failed, so:

$$
P(X > n) = q^n \qquad P(X \ge n) = P(X > n - 1) = q^{n-1}
$$

If the question says "compute", also give the series. It is a geometric series with first term $p\,q^n$ and ratio $q$:

$$
\sum_{k = n+1}^{+\infty} p\,q^{k-1} = p\,q^n \frac{1}{1 - q} = q^n
$$

The tail also gives the law back: $P(X = k) = P(X > k - 1) - P(X > k) = q^{k-1} - q^k = p\,q^{k-1}$.

### A capped variable: $Y = \min(X, m)$

$Y = \min(X, m)$ is $X$ cut at a ceiling $m$. Think of a phone that tries to connect at most $m$ times: below $m$ you keep $X$, and every $X \ge m$ is squashed onto $m$. So $Y(\Omega) = \{1, \dots, m\}$.

- For $k < m$: $P(Y = k) = P(X = k) = p\,q^{k-1}$.
- For $k = m$: $P(Y = m) = P(X \ge m) = q^{m-1}$.

The last value collects the whole tail. Check: $\sum_{k=1}^{m-1} p\,q^{k-1} + q^{m-1} = (1 - q^{m-1}) + q^{m-1} = 1$.

<details><summary>Check yourself: X is the roll where the first 6 appears and Y = min(X, 4). What is P(Y = 4)?</summary>

$P(X \ge 4) = \left(\frac{5}{6}\right)^3 = \frac{125}{216} \approx 0.579$: the first three rolls are not 6.

</details>

### Waiting for the second success

TD 3 asks for the rank $T$ of the **second** success. $T = k$ means: exactly one success among the first $k - 1$ tries ($k - 1$ places for it), then a success at try $k$. So for $k \ge 2$:

$$
P(T = k) = (k - 1)\,p^2\,q^{k-2}
$$

$T > n$ means at most one success in the first $n$ tries: zero successes, or exactly one. So $P(T > n) = q^n + n\,p\,q^{n-1}$. The TD gets the same result by differentiating a geometric series, but this reading is faster.

**The negative binomial law.** Wait for the $r$-th success and let $Y$ count the failures before it. $Y = k$ means $r - 1$ successes and $k$ failures in the first $r + k - 1$ tries, in any order, then a success:

$$
P(Y = k) = C_{r+k-1}^{k}\, p^r q^k, \qquad k \in \mathbb{N}
$$

This is the **negative binomial law** (TD 3, exercise 4). With $r = 2$ and $T = Y + 2$ you get back the formula for $T$.

<details><summary>Check yourself: you roll a die until the second 6. Chance it takes exactly 4 rolls?</summary>

$(4 - 1) \cdot \left(\frac{1}{6}\right)^2 \cdot \left(\frac{5}{6}\right)^2 = \frac{75}{1296} = \frac{25}{432} \approx 0.058$.

</details>

### Poisson as a limit of the binomial

If $n p_n \to \lambda > 0$, then $C_n^k\, p_n^k (1 - p_n)^{n-k} \to e^{-\lambda} \frac{\lambda^k}{k!}$. In practice: when $n$ is large ($n > 30$) and $np$ is small, replace $\mathcal{B}(n, p)$ by $\mathcal{P}(np)$.

**Example (from the course).** A polling-station president was born on 1 April. $X$ counts people among the first 500 voters with the same birthday. $X \sim \mathcal{B}(500, \frac{1}{365})$, close to $\mathcal{P}(\frac{500}{365})$.

| $k$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| Binomial | 0.2537 | 0.3484 | 0.2388 | 0.1089 |
| Poisson | 0.2541 | 0.3481 | 0.2385 | 0.1089 |

<details><summary>Check yourself: a fair coin is tossed 4 times. Chance of exactly 2 heads?</summary>

$X \sim \mathcal{B}(4, \frac{1}{2})$, so $C_4^2 \cdot \frac{1}{16} = \frac{6}{16} = \frac{3}{8}$.

</details>

### Worked example: the 2026 DS, exercise 2

**Task.** $X \sim \mathcal{G}(p)$ with $p \in \,]0, 1[$. (1) Compute $P(X > k)$ for $k \in \mathbb{N}$. (2) Let $m \in \mathbb{N}^*$ and $Y = \min(X, m)$: find $Y(\Omega)$ and $P(Y = k)$, with the cases $k = m$ and $k \neq m$.

**Step 1.** Write $q = 1 - p$. $X > k$ means the first $k$ tries fail, so $P(X > k) = q^k$. For full marks, add the series: $\sum_{j > k} p\,q^{j-1} = p\,q^k \cdot \frac{1}{1-q} = q^k$.

**Step 2.** $Y = X$ when $X < m$ and $Y = m$ when $X \ge m$. $X$ takes every value from 1 up, so $Y(\Omega) = \{1, 2, \dots, m\}$.

**Step 3.** For $k < m$: the events $\{Y = k\}$ and $\{X = k\}$ are the same, so $P(Y = k) = p\,q^{k-1}$.

**Step 4.** For $k = m$: $\{Y = m\} = \{X \ge m\} = \{X > m - 1\}$, so by step 1, $P(Y = m) = q^{m-1}$.

**Check the result.** The sum is $p\,\frac{1 - q^{m-1}}{1 - q} + q^{m-1} = 1 - q^{m-1} + q^{m-1} = 1$. Question 3 of this exercise (two independent copies) is in the lesson on pairs.

### Common mistakes

- **Forgetting $C_n^k$ in the binomial.** $p^k(1-p)^{n-k}$ is one pattern only.
- **Starting the geometric law at 0.** Here $X(\Omega) = \mathbb{N}^*$: the first success is at try 1 or later.
- **Mixing up $P(X > n)$ and $P(X \ge n)$.** The first is $q^n$, the second is $q^{n-1}$. Ask yourself how many tries must fail.
- **Giving $\min(X, m)$ the value $m$ with chance $p\,q^{m-1}$.** The value $m$ collects every $X \ge m$, so its chance is $q^{m-1}$.
- **Writing $p^2 q^{k-2}$ for the second success.** The first success can sit in any of $k - 1$ places, so multiply by $k - 1$.
- **Using the binomial when tries are not independent,** like drawing without replacement.

### In one sentence

A discrete law is a list of chances that adds up to 1, and most exam questions ask "which tries fail, and where can the successes sit?".

## Learn (beginner)

### What you will be able to do

- Write the law of a variable as a table, and find a missing constant in it.
- Spot a uniform, Bernoulli, binomial, geometric or Poisson law in a story.
- Compute $P(X > n)$ for a geometric law, and the law of $\min(X, m)$.
- Find the law of the rank of the second success.
- Replace a binomial by a Poisson law when the numbers are awkward.

### Step 1: a number for each result

Roll two dice. You don't care which pair came up, only the total. That total is a **random variable**: a rule that gives each result a number.

- Result (3, 5) gives 8.
- Result (6, 6) gives 12.

We write it with a capital letter, like $S$. "$S = 8$" is then an event: the group of results whose total is 8.

<details><summary>Try it: you toss 3 coins and X counts the heads. Which values can X take?</summary>

0, 1, 2 or 3. You can get no head at all, or heads on every coin.

</details>

### Step 2: the law is a price list

The **law** of $S$ lists every value and its chance. For the total of two dice, out of 36 equally likely pairs:

| Total | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Pairs | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |

So $P(S = 7) = \frac{6}{36}$. All the chances add up to 1, because the total is always one of these values.

<details><summary>Try it: what is P(S ≥ 11)?</summary>

Add the last two columns: $\frac{2 + 1}{36} = \frac{3}{36} = \frac{1}{12}$.

</details>

### Step 3: finding a missing constant

Sometimes the law comes with an unknown, like $P(X = k) = c\,k$ for a loaded die. "Proportional to $k$" means exactly that: $k$ times a fixed number $c$.

You find $c$ with the rule from step 2: the chances add up to 1. Here $c + 2c + \dots + 6c = 21c = 1$, so $c = \frac{1}{21}$. Face 6 then has chance $\frac{6}{21}$, six times more than face 1.

<details><summary>Try it: P(X = k) = c for k = 1, 2, 3, 4. What is c?</summary>

$4c = 1$, so $c = \frac{1}{4}$. This is the uniform law on $\{1, 2, 3, 4\}$.

</details>

### Step 4: count successes, the binomial law

Toss 10 coins and count the heads. Each toss is a **try** with two outcomes, success or failure. The tries don't influence each other: they are **independent**.

The count of successes in $n$ independent tries, each with chance $p$, follows the **binomial law** $\mathcal{B}(n, p)$. To get exactly $k$ successes, pick which tries succeed ($C_n^k$ ways). Each pick has chance $p^k (1-p)^{n-k}$:

$$
P(X = k) = C_n^k \, p^k (1-p)^{n-k}
$$

Press "Flip 100 times" a few times and watch the shape appear.

<visual name="coin-stack"></visual>

<details><summary>Try it: 4 coins. Chance of exactly 2 heads?</summary>

$C_4^2 \cdot \left(\frac{1}{2}\right)^2 \left(\frac{1}{2}\right)^2 = 6 \cdot \frac{1}{16} = \frac{3}{8}$. The $C_4^2 = 6$ counts the orders HHTT, HTHT, and so on.

</details>

### Step 5: wait for the first success, the geometric law

Roll a die until you get a 6. $X$ is the roll where it happens. Write $p$ for the chance of success and $q = 1 - p$ for the chance of failure.

To succeed at roll $k$, you fail $k - 1$ times, then succeed. That is the **geometric law** $\mathcal{G}(p)$:

$$
P(X = k) = q^{k-1} \, p, \qquad k = 1, 2, 3, \dots
$$

The exam question is almost always "$P(X > n)$". Don't sum anything: $X > n$ just means the first $n$ rolls all failed. So $P(X > n) = q^n$.

<details><summary>Try it: chance that you need more than 3 rolls to get a 6?</summary>

The first 3 rolls are not 6: $\left(\frac{5}{6}\right)^3 = \frac{125}{216} \approx 0.579$. More than half the time!

</details>

### Step 6: put a ceiling on it, $\min(X, m)$

Now you stop after 4 rolls, even without a 6. Your count is $Y = \min(X, 4)$: the smaller of $X$ and 4.

- If the 6 comes at roll 1, 2 or 3, then $Y = X$.
- If it comes at roll 4 or later (or never in time), then $Y = 4$.

So $Y = 4$ gathers the whole tail: $P(Y = 4) = P(X \ge 4) = P(X > 3) = q^3$. The other values keep their geometric chance.

| $k$ | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| $P(Y = k)$ | $\frac{1}{6}$ | $\frac{5}{36}$ | $\frac{25}{216}$ | $\frac{125}{216}$ |

The total is $\frac{36 + 30 + 25 + 125}{216} = 1$, good.

<details><summary>Try it: with a ceiling of m = 2, what is the law of Y = min(X, 2)?</summary>

$P(Y = 1) = p = \frac{1}{6}$ and $P(Y = 2) = P(X \ge 2) = q = \frac{5}{6}$. The total is 1.

</details>

### Step 7: wait for the second success

Now $T$ is the roll where the **second** 6 appears. To have $T = 4$, you need one 6 somewhere in rolls 1 to 3, then a 6 at roll 4.

The first 6 has 3 possible places. Each pattern, like (6, no, no, 6), has chance $p \cdot q \cdot q \cdot p$. So $P(T = 4) = 3\,p^2 q^2$. In general:

$$
P(T = k) = (k - 1)\,p^2\,q^{k-2}, \qquad k \ge 2
$$

Counting the failures before the $r$-th success gives the **negative binomial law**: $P(Y = k) = C_{r+k-1}^{k}\,p^r q^k$. It is the same idea with $r$ successes to place.

<details><summary>Try it: why is P(T = 1) equal to 0?</summary>

You cannot get two successes in one try. The smallest possible value is $T = 2$, and $P(T = 2) = p^2$.

</details>

### Step 8: rare events, the Poisson law

Calls to a call centre in one minute, or typos on a page, follow a **Poisson law** $\mathcal{P}(\lambda)$, where $\lambda$ is the average count:

$$
P(X = k) = e^{-\lambda} \frac{\lambda^k}{k!}
$$

With many tries and a tiny chance, the binomial is painful to compute. Poisson gives almost the same numbers with $\lambda = n \times p$. For 500 voters with chance $\frac{1}{365}$ each, "nobody shares your birthday" is 0.2537 (binomial) against 0.2541 (Poisson).

<details><summary>Try it: X ~ P(2). What is P(X = 1)?</summary>

$e^{-2} \cdot \frac{2^1}{1!} = 2e^{-2} \approx 0.271$.

</details>

### How to spot the law in an exercise

<figure class="fig">
<svg viewBox="0 0 340 435" role="img" aria-label="Choosing the right discrete distribution">
<rect class="f-a" x="6" y="4" width="172" height="33" rx="6"/>
<text class="f-s f-ink" x="92" y="25.4">What does X count?</text>
<path class="f-line" d="M92.0,37.0 L92.0,68.0"/>
<polygon class="f-head" points="92.0,77.0 86.0,66.0 98.0,66.0"/>
<rect class="f-p" x="6" y="77" width="172" height="33" rx="6"/>
<text class="f-s f-ink" x="92" y="98.4">Only 0 or 1?</text>
<rect class="f-g" x="212" y="77" width="124" height="33" rx="6"/>
<text class="f-s f-ink" x="274" y="98.4">Bernoulli</text>
<path class="f-line" d="M178.0,93.5 L203.0,93.5"/>
<polygon class="f-head" points="212.0,93.5 201.0,99.5 201.0,87.5"/>
<text class="f-xs f-halo" x="195" y="86.5">yes</text>
<path class="f-line" d="M92.0,110.0 L92.0,141.0"/>
<polygon class="f-head" points="92.0,150.0 86.0,139.0 98.0,139.0"/>
<text class="f-xs f-halo" x="100" y="135.0">no</text>
<rect class="f-p" x="6" y="150" width="172" height="67" rx="6"/>
<text class="f-s f-ink" x="92" y="171.4">Successes in a</text>
<text class="f-s f-ink" x="92" y="188.4">fixed number of</text>
<text class="f-s f-ink" x="92" y="205.4">independent tries?</text>
<rect class="f-g" x="212" y="150" width="124" height="33" rx="6"/>
<text class="f-s f-ink" x="274" y="171.4">Binomial</text>
<path class="f-line" d="M178.0,166.5 L203.0,166.5"/>
<polygon class="f-head" points="212.0,166.5 201.0,172.5 201.0,160.5"/>
<text class="f-xs f-halo" x="195" y="159.5">yes</text>
<path class="f-line" d="M92.0,217.0 L92.0,248.0"/>
<polygon class="f-head" points="92.0,257.0 86.0,246.0 98.0,246.0"/>
<text class="f-xs f-halo" x="100" y="242.0">no</text>
<rect class="f-p" x="6" y="257" width="172" height="67" rx="6"/>
<text class="f-s f-ink" x="92" y="278.4">The try where the</text>
<text class="f-s f-ink" x="92" y="295.4">first success</text>
<text class="f-s f-ink" x="92" y="312.4">happens?</text>
<rect class="f-g" x="212" y="257" width="124" height="33" rx="6"/>
<text class="f-s f-ink" x="274" y="278.4">Geometric</text>
<path class="f-line" d="M178.0,273.5 L203.0,273.5"/>
<polygon class="f-head" points="212.0,273.5 201.0,279.5 201.0,267.5"/>
<text class="f-xs f-halo" x="195" y="266.5">yes</text>
<path class="f-line" d="M92.0,324.0 L92.0,355.0"/>
<polygon class="f-head" points="92.0,364.0 86.0,353.0 98.0,353.0"/>
<text class="f-xs f-halo" x="100" y="349.0">no</text>
<rect class="f-p" x="6" y="364" width="172" height="67" rx="6"/>
<text class="f-s f-ink" x="92" y="385.4">Rare events, or</text>
<text class="f-s f-ink" x="92" y="402.4">many tries with</text>
<text class="f-s f-ink" x="92" y="419.4">tiny p?</text>
<rect class="f-g" x="212" y="364" width="124" height="33" rx="6"/>
<text class="f-s f-ink" x="274" y="385.4">Poisson</text>
<path class="f-line" d="M178.0,380.5 L203.0,380.5"/>
<polygon class="f-head" points="212.0,380.5 201.0,386.5 201.0,374.5"/>
<text class="f-xs f-halo" x="195" y="373.5">yes</text>
</svg>
</figure>

### Exam recipe: find the law of X

1. List the values $X(\Omega)$. Check the smallest and the largest.
2. For each value, describe the event in words, then compute its chance.
3. If there is a constant $c$, write "the sum is 1" and solve.
4. Check that the chances add up to 1.

### Exam recipe: a geometric law

1. Write $q = 1 - p$.
2. $P(X > n) = q^n$, because the first $n$ tries fail. Add the series if asked.
3. $P(X \ge n) = q^{n-1}$.
4. For $Y = \min(X, m)$: $Y(\Omega) = \{1, \dots, m\}$, $P(Y = k) = p\,q^{k-1}$ for $k < m$ and $P(Y = m) = q^{m-1}$. Check the sum is 1.

### Exam recipe: the rank of the second success

1. $T(\Omega) = \{2, 3, \dots\}$.
2. $T = k$: one success among the first $k - 1$ tries, then a success.
3. $P(T = k) = (k-1)\,p^2 q^{k-2}$.
4. For $P(T > n)$: at most one success in $n$ tries, so $q^n + n\,p\,q^{n-1}$.

### Exam-style exercise, solved slowly

**Exercise.** You roll a fair die until the first 6. $X$ is the roll where it appears.

1. Give the law of $X$ and $P(X > 3)$.
2. You stop after 4 rolls anyway. Find the law of $Y = \min(X, 4)$ and $E(Y)$.
3. $T$ is the roll of the second 6. Compute $P(T = 4)$.

**Question 1.** Each roll is a try with success "6", so $p = \frac{1}{6}$ and $q = \frac{5}{6}$. We wait for the first success, so $X \sim \mathcal{G}(\frac{1}{6})$ and $P(X = k) = \left(\frac{5}{6}\right)^{k-1} \frac{1}{6}$ for $k \ge 1$. Then $P(X > 3) = q^3 = \frac{125}{216}$.

**Question 2.** $Y$ takes the values 1, 2, 3, 4. Below the ceiling, $Y = X$, so $P(Y = 1) = \frac{1}{6}$, $P(Y = 2) = \frac{5}{36}$, $P(Y = 3) = \frac{25}{216}$. The ceiling takes the tail: $P(Y = 4) = P(X > 3) = \frac{125}{216}$.

The total is $\frac{36 + 30 + 25 + 125}{216} = 1$, good. Then $E(Y) = \frac{1 \cdot 36 + 2 \cdot 30 + 3 \cdot 25 + 4 \cdot 125}{216} = \frac{671}{216} \approx 3.11$.

**Question 3.** $T = 4$ means one 6 among rolls 1 to 3 (3 places), then a 6. So $P(T = 4) = 3 \cdot \left(\frac{1}{6}\right)^2 \left(\frac{5}{6}\right)^2 = \frac{75}{1296} \approx 0.058$.

### Remember this

- The chances of a law add up to 1: that is how you find a missing $c$.
- Binomial: $C_n^k p^k q^{n-k}$. Geometric: $q^{k-1}p$. Poisson: $e^{-\lambda}\frac{\lambda^k}{k!}$.
- Geometric tail: $P(X > n) = q^n$.
- $\min(X, m)$: the value $m$ gets $q^{m-1}$, the others keep $p\,q^{k-1}$.
- Second success at try $k$: $(k-1)p^2q^{k-2}$.
- Many tries, small $p$: $\mathcal{B}(n, p) \approx \mathcal{P}(np)$.

## Key points

- A random variable maps each result to a number; its law is the list of $P(X = k)$.
- The law sums to 1, which gives any missing constant; $F_X(t) = P(X \le t)$ is a staircase for discrete $X$.
- Binomial $C_n^k p^k (1-p)^{n-k}$, geometric $(1-p)^{k-1}p$, Poisson $e^{-\lambda}\frac{\lambda^k}{k!}$.
- Geometric: $P(X > n) = (1-p)^n$ and $P(X \ge n) = (1-p)^{n-1}$.
- $\min(X, m)$: $P(Y = m) = (1-p)^{m-1}$, other values unchanged.
- Second success: $(k-1)p^2(1-p)^{k-2}$; negative binomial $C_{r+k-1}^k p^r (1-p)^k$.
- Large $n$, small $p$: $\mathcal{B}(n, p) \approx \mathcal{P}(np)$.

## Cards

Q: Binomial law $\mathcal{B}(n,p)$: $P(X = k)$?
A: $C_n^k\, p^k (1-p)^{n-k}$, for $k = 0, \dots, n$

Q: Geometric law $\mathcal{G}(p)$: $P(X = k)$?
A: $(1-p)^{k-1} p$, for $k \ge 1$

Q: Poisson law $\mathcal{P}(\lambda)$: $P(X = k)$?
A: $e^{-\lambda} \frac{\lambda^k}{k!}$, for $k \ge 0$

Q: Distribution function $F_X$?
A: $F_X(t) = P(X \le t)$

Q: When can $\mathcal{B}(n,p)$ be replaced by a Poisson law?
A: $n$ large ($n > 30$), $np$ small; use $\mathcal{P}(np)$

fonction de répartition :: distribution function, $F_X(t) = P(X \le t)$

Q: $X \sim \mathcal{G}(p)$, $q = 1-p$: $P(X > n)$ and $P(X \ge n)$?
A: $q^n$ (the first $n$ tries fail) and $q^{n-1}$

Q: $X \sim \mathcal{G}(p)$ and $Y = \min(X, m)$: law of $Y$?
A: $Y(\Omega) = \{1, \dots, m\}$; $P(Y = k) = p\,q^{k-1}$ for $k < m$, $P(Y = m) = q^{m-1}$

Q: Rank $T$ of the second success: $P(T = k)$?
A: $(k-1)\,p^2\,q^{k-2}$ for $k \ge 2$

Q: Negative binomial: $Y$ = failures before the $r$-th success. $P(Y = k)$?
A: $C_{r+k-1}^{k}\, p^r q^k$ for $k \ge 0$

Q: $P(X = k) = c\,k$ for $k = 1, \dots, 6$. How do you find $c$?
A: The chances add up to 1: $21c = 1$, so $c = \frac{1}{21}$

## Quiz

### You toss 5 coins and count heads. Which law?
- [ ] Geometric
- [x] Binomial $\mathcal{B}(5, \frac{1}{2})$
- [ ] Poisson
> A fixed number of independent tries, counting successes.

### $X \sim \mathcal{G}(p)$. What is $P(X > 3)$?
- [ ] $p^3$
- [x] $(1-p)^3$
- [ ] $3p$
> $X > 3$ means the first three tries failed.

### $X \sim \mathcal{P}(2)$. What is $P(X = 0)$?
- [x] $e^{-2}$
- [ ] 0
- [ ] $2e^{-2}$
> $e^{-2} \frac{2^0}{0!} = e^{-2}$.

### $X \sim \mathcal{G}(p)$ and $Y = \min(X, 5)$. What is $P(Y = 5)$?
- [ ] $p\,(1-p)^4$
- [x] $(1-p)^4$
- [ ] $(1-p)^5$
> $Y = 5$ whenever $X \ge 5$, that is when the first 4 tries fail.

### $T$ is the rank of the second success. What is $P(T = 3)$?
- [ ] $p^2 q$
- [x] $2p^2 q$
- [ ] $3p^2 q$
> The first success is at try 1 or 2, then a success at try 3.

## Practice

1. A multiple-choice test has 10 questions with 4 answers each. A student guesses everything. Chance of at least 1 right?
   <details><summary>Solution</summary>

   $X \sim \mathcal{B}(10, \frac{1}{4})$. $P(X \ge 1) = 1 - \left(\frac{3}{4}\right)^{10} \approx 0.944$.

   </details>
2. Check that the Poisson law sums to 1.
   <details><summary>Solution</summary>

   $\sum_{k \ge 0} e^{-\lambda} \frac{\lambda^k}{k!} = e^{-\lambda} e^{\lambda} = 1$, using the series of the exponential.

   </details>
3. (TD 3, exercise 1) A loaded die gives face $k$ with a chance proportional to $k$. Find the law of $X$ and $E(X)$.
   <details><summary>Solution</summary>

   $P(X = k) = c\,k$ and $21c = 1$, so $P(X = k) = \frac{k}{21}$. Then $E(X) = \frac{1 + 4 + 9 + 16 + 25 + 36}{21} = \frac{91}{21} = \frac{13}{3} \approx 4.33$.

   </details>
4. (TD 3, exercise 3) A fare dodger is checked on each trip with chance $p$, independently, and stops at the second fine. $T$ is the number of trips. Compute $P(T > 60)$ for $p = \frac{1}{10}$.
   <details><summary>Solution</summary>

   $T > 60$ means at most one check in 60 trips: $P(T > 60) = q^{60} + 60\,p\,q^{59}$. With $q = 0.9$ this is about $0.0138$, so 1.4 %.

   </details>
5. (TD 3, exercise 5) Colds per year follow $\mathcal{P}(5)$. A drug lowers this to $\mathcal{P}(3)$ for 75 % of people and does nothing for the others. Someone takes it and catches 2 colds. Chance the drug worked for them?
   <details><summary>Solution</summary>

   $P(2 \mid \text{works}) = e^{-3}\frac{3^2}{2} \approx 0.2240$ and $P(2 \mid \text{not}) = e^{-5}\frac{5^2}{2} \approx 0.0842$. Bayes: $\frac{0.75 \times 0.2240}{0.75 \times 0.2240 + 0.25 \times 0.0842} \approx 0.889$.

   </details>
6. (TD 3, exercise 6) 1000 raisins go into 100 brioches. Find the law of the number $X$ of raisins in one brioche, then estimate $P(8 \le X \le 12)$.
   <details><summary>Solution</summary>

   Each raisin lands in this brioche with chance $\frac{1}{100}$, independently: $X \sim \mathcal{B}(1000, \frac{1}{100})$. With $\mathcal{P}(10)$: $\sum_{k=8}^{12} e^{-10}\frac{10^k}{k!} \approx 0.571$ (the exact binomial gives 0.574).

   </details>
