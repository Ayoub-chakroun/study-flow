---
id: discrete-random-variables
title: Discrete random variables and their laws
lang: en
minutes: 30
tags: [chapter-4, chapter-5]
prereqs: [conditional-probability, combinations]
---

## Learn

A random variable turns each result of an experiment into a number. Then you can ask "what is the chance the number is 7?" instead of listing outcomes. Most exam exercises are about one.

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

### Distribution function

The **distribution function** (*fonction de répartition*) is $F_X(t) = P(X \le t)$ for every real $t$. For the minimum above it is a staircase: $0$ before 1, then $\frac{11}{36}, \frac{20}{36}, \frac{27}{36}, \frac{32}{36}, \frac{35}{36}$, then $1$ from 6 on.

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

**Worked example (geometric).** Let $X \sim \mathcal{G}(p)$ and $q = 1 - p$. $X > n$ means the first $n$ tries all failed, so $P(X > n) = q^n$. You can also sum the series: $\sum_{k > n} p\, q^{k-1} = q^n$.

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

### Common mistakes

- Forgetting $C_n^k$ in the binomial. $p^k(1-p)^{n-k}$ is one pattern only.
- Starting the geometric law at 0. Here $X(\Omega) = \mathbb{N}^*$: the first success is at try 1 or later.
- Using the binomial when tries are not independent, like drawing without replacement.

## Learn (beginner)

### A number for each result

Roll two dice. You don't care which pair came up, only the total. That total is a **random variable**: a rule that gives each result a number.

- Result (3, 5) gives 8.
- Result (6, 6) gives 12.

We write it with a capital letter, like $S$. "$S = 8$" is then an event: the group of results whose total is 8.

### The law: the full price list

The **law** of $S$ lists every value and its chance. For the total of two dice, out of 36 equally likely pairs:

| Total | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Pairs | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |

So $P(S = 7) = \frac{6}{36}$. All the chances add up to 1, because the total is always one of these values.

### Five laws that keep coming back

Exams reuse the same few stories. Learn to spot them.

**1. Uniform: every value is equally likely.** One die: $P(X = k) = \frac{1}{6}$ for each face.

**2. Bernoulli: one try, yes or no.** $X = 1$ for success (chance $p$), $X = 0$ for failure. Written $\mathcal{B}(p)$.

**3. Binomial: count the successes in $n$ tries.** Toss 10 coins and count heads. Written $\mathcal{B}(n, p)$.

To get exactly $k$ heads, pick which coins are heads ($C_n^k$ ways). Each pick has chance $p^k (1-p)^{n-k}$. So:

$$
P(X = k) = C_n^k \, p^k (1-p)^{n-k}
$$

Try it with real flips. Press "Flip 100 times" a few times and watch the shape appear.

<visual name="coin-stack"></visual>

**4. Geometric: wait for the first success.** Keep rolling a die until you get a 6. $X$ is the roll where it happens. To succeed at roll $k$, you fail $k - 1$ times then succeed:

$$
P(X = k) = (1-p)^{k-1} \, p
$$

**5. Poisson: counting rare events.** Calls to a call centre in one minute, or typos on a page. Written $\mathcal{P}(\lambda)$, where $\lambda$ is the average count.

$$
P(X = k) = e^{-\lambda} \frac{\lambda^k}{k!}
$$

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

### A shortcut: Poisson instead of binomial

With many tries and a tiny chance, the binomial gets painful to compute. Poisson gives almost the same numbers. Use $\lambda = n \times p$.

For example, 500 voters, each with chance $\frac{1}{365}$ to share your birthday. The binomial says 0.2537 for "nobody". Poisson with $\lambda = \frac{500}{365}$ says 0.2541.

### Mistakes students make

- Writing $p^k(1-p)^{n-k}$ without $C_n^k$. That is one order of heads only.
- Using the binomial when balls are not put back. Then the tries are not independent.

### In one sentence

A random variable is a number from the experiment, and its law is the price list of its values.

<details><summary>Check yourself: you roll a die until you get a 6. Chance it takes exactly 3 rolls?</summary>

Two fails then a 6: $\left(\frac{5}{6}\right)^2 \cdot \frac{1}{6} = \frac{25}{216}$.

</details>

## Key points

- A random variable maps each result to a number; its law is the list of $P(X = k)$.
- The law sums to 1; $F_X(t) = P(X \le t)$ is a staircase for discrete $X$.
- Binomial $C_n^k p^k (1-p)^{n-k}$, geometric $(1-p)^{k-1}p$, Poisson $e^{-\lambda}\frac{\lambda^k}{k!}$.
- Geometric: $P(X > n) = (1-p)^n$.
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

## Practice

1. A multiple-choice test has 10 questions with 4 answers each. A student guesses everything. Chance of at least 1 right?
   <details><summary>Solution</summary>

   $X \sim \mathcal{B}(10, \frac{1}{4})$. $P(X \ge 1) = 1 - \left(\frac{3}{4}\right)^{10} \approx 0.944$.

   </details>
2. Check that the Poisson law sums to 1.
   <details><summary>Solution</summary>

   $\sum_{k \ge 0} e^{-\lambda} \frac{\lambda^k}{k!} = e^{-\lambda} e^{\lambda} = 1$, using the series of the exponential.

   </details>
