---
id: continuous-random-variables
title: Continuous random variables and densities
lang: en
minutes: 30
tags: [chapter-8, chapter-9]
prereqs: [expectation-variance]
---

## Learn

Some quantities take any value in an interval: a waiting time, the lifetime of a PC, a grade out of 20. Then $P(X = k)$ is useless, because it is 0 for every single value. You work with intervals and a **density** instead.

### Continuous variables

$X$ is continuous when $X(\Omega)$ is uncountable, like $\mathbb{R}$ or an interval. Its distribution function is still $F_X(t) = P(X \le t)$. It is increasing, **continuous**, and goes from 0 to 1. For $a \le b$:

$$
P(a < X \le b) = F_X(b) - F_X(a)
$$

Two variables have the same law exactly when $F_X = F_Y$.

### Densities

A **density** (*densité de probabilité*) is a function $f : \mathbb{R} \to \mathbb{R}$ with:

- $f(t) \ge 0$ for every $t$;
- $\int_{-\infty}^{+\infty} f(t)\,dt = 1$.

$X$ has density $f$ when, for every interval $I$:

$$
P(X \in I) = \int_I f(x)\,dx
$$

Then $F_X(t) = \int_{-\infty}^{t} f(x)\,dx$, and $F_X'(t) = f(t)$ wherever $f$ is continuous. Also $P(X = a) = 0$, so $<$ and $\le$ give the same probability.

**Worked example.** $X$ has density $f(x) = \frac{1}{3}\mathbb{1}_{[0,3]}(x)$, where $\mathbb{1}_A(x)$ is 1 on $A$ and 0 elsewhere. Then:

$$
P(X \le 2) = \int_0^2 \frac{1}{3}\,dx = \frac{2}{3}
$$

### From discrete to continuous

| | Discrete | Continuous |
| --- | --- | --- |
| $X(\Omega)$ | $\{x_1, x_2, \dots\}$ | $\mathbb{R}$ or an interval |
| $P(a < X < b)$ | $\sum_{a<k<b} P(X = k)$ | $\int_a^b f(x)\,dx$ |
| $E(X)$ | $\sum k\, P(X = k)$ | $\int_{\mathbb{R}} x f(x)\,dx$ |
| $E(g(X))$ | $\sum g(k)\, P(X = k)$ | $\int_{\mathbb{R}} g(x) f(x)\,dx$ |

$V(X) = E(X^2) - E(X)^2$ and every property of $E$ and $V$ from the discrete case still holds. $E(X)$ exists when $\int |x| f(x)\,dx$ converges.

### The usual laws

| Law | Density | $E(X)$ | $V(X)$ |
| --- | --- | --- | --- |
| Uniform $\mathcal{U}_{[a,b]}$ | $\frac{1}{b-a}\mathbb{1}_{[a,b]}(x)$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ |
| Exponential $\mathcal{E}(\lambda)$ | $\lambda e^{-\lambda x}\mathbb{1}_{]0,+\infty[}(x)$ | $\frac{1}{\lambda}$ | $\frac{1}{\lambda^2}$ |
| Normal $\mathcal{N}(m, \sigma^2)$ | $\frac{1}{\sqrt{2\pi\sigma^2}} e^{-\frac{1}{2}\left(\frac{x-m}{\sigma}\right)^2}$ | $m$ | $\sigma^2$ |

The normal law has its own topic. For the exponential, $F_X(t) = 1 - e^{-\lambda t}$ for $t > 0$, so $P(X > t) = e^{-\lambda t}$. The mean $\frac{1}{\lambda}$ comes from an integration by parts.

### Finding the law of $Y = g(X)$

This is an exam favourite. The method always goes through $F$:

1. Write $F_Y(t) = P(g(X) \le t)$.
2. Turn it into an event on $X$ and use $F_X$.
3. Differentiate: $f_Y = F_Y'$.

**Worked example (from the course).** $U \sim \mathcal{U}_{]0,1[}$, $\lambda > 0$ and $X = -\frac{1}{\lambda}\ln U$. For $t > 0$:

$$
F_X(t) = P(-\ln U \le \lambda t) = P(U \ge e^{-\lambda t}) = 1 - F_U(e^{-\lambda t}) = 1 - e^{-\lambda t}
$$

For $t \le 0$, $F_X(t) = 0$. So $f_X(t) = \lambda e^{-\lambda t}\mathbb{1}_{[0,+\infty[}(t)$ and $X \sim \mathcal{E}(\lambda)$.

<details><summary>Check yourself: X is uniform on [0, 10]. What is P(2 < X < 5)?</summary>

$\int_2^5 \frac{1}{10}\,dx = \frac{3}{10}$.

</details>

### Common mistakes

- Reading $f(x)$ as a probability. A density can be bigger than 1; only areas are probabilities.
- Forgetting the indicator: outside its interval the density is 0, so integrate only where it is not.
- Differentiating without the chain rule. If $F_Y(t) = F_X(t^2)$ then $f_Y(t) = 2t\, f_X(t^2)$.

## Learn (beginner)

### Why "exactly 7" stops making sense

How long will you wait at the doctor's? 7 minutes? 7.2? 7.2381...? Time can take infinitely many values. The chance of hitting one exact value is 0.

So for continuous quantities, we never ask "exactly 7?". We ask "**between** 5 and 10?".

### Probability is an area

Picture a curve over the number line, the **density** $f$. The chance that $X$ lands between $a$ and $b$ is the **area under the curve** between $a$ and $b$:

$$
P(a < X < b) = \int_a^b f(x)\,dx
$$

Two rules make a curve a density:

- it is never below 0, because areas are chances;
- the total area is 1, because $X$ lands somewhere.

The height of the curve is not a probability. Only areas are.

### Example: a fair waiting time

A bus comes at a random moment in the next 3 minutes. Every moment is equally likely, so the density is flat: height $\frac{1}{3}$ on $[0, 3]$, and 0 elsewhere. Total area: $3 \times \frac{1}{3} = 1$.

The chance you wait at most 2 minutes is the area of a rectangle: $2 \times \frac{1}{3} = \frac{2}{3}$.

This flat law is the **uniform** law on $[a, b]$, with height $\frac{1}{b-a}$.

### Example: waiting for something rare

The lifetime of a phone part is often **exponential**. Its density starts high and falls: most parts fail early-ish, a few last very long.

$$
f(x) = \lambda e^{-\lambda x} \text{ for } x > 0
$$

Its average is $\frac{1}{\lambda}$. The chance it survives past $t$ is simply $e^{-\lambda t}$.

### Same tools as before, with integrals

Everything from the discrete chapter carries over. Swap the sum for an integral:

- Average: $E(X) = \int x f(x)\,dx$ instead of $\sum k\,P(X = k)$.
- Variance: still $E(X^2) - E(X)^2$.

### The trick for "find the density of Y"

Exams love: "here is $X$, find the density of $Y = \sqrt{X}$" (or $X^2$, or $-\ln X$). Never attack the density directly. Go through $F$, which is a real probability:

1. $F_Y(t) = P(Y \le t)$.
2. Replace $Y$ by its formula and solve for $X$: $P(\sqrt{X} \le t) = P(X \le t^2) = F_X(t^2)$.
3. Differentiate to get $f_Y$. Here $f_Y(t) = 2t\, f_X(t^2)$.

That is exactly question 4 of Exercise 2 in the 2025 exam.

### Mistakes students make

- Thinking a density value like $f(1) = 2$ is impossible. Heights can pass 1; only the total area must be 1.
- Forgetting the $2t$ from the chain rule in step 3.

### In one sentence

For continuous variables, probabilities are areas under the density, and to change variables you go through $F$ and then differentiate.

<details><summary>Check yourself: is f(x) = 2x on [0, 1] (0 elsewhere) a density?</summary>

Yes. It is never negative, and $\int_0^1 2x\,dx = 1$.

</details>

## Key points

- $P(X = a) = 0$; probabilities are $\int_a^b f(x)\,dx$.
- Density: $f \ge 0$ and $\int_{\mathbb{R}} f = 1$; $F_X' = f$.
- $E(X) = \int x f(x)\,dx$ and $E(g(X)) = \int g(x) f(x)\,dx$.
- Uniform $[a,b]$: mean $\frac{a+b}{2}$, variance $\frac{(b-a)^2}{12}$.
- Exponential $\mathcal{E}(\lambda)$: $P(X > t) = e^{-\lambda t}$, mean $\frac{1}{\lambda}$.
- Law of $g(X)$: compute $F_Y$ first, then differentiate.

## Cards

Q: Two conditions for $f$ to be a density?
A: $f \ge 0$ and $\int_{\mathbb{R}} f(x)\,dx = 1$

Q: Link between $F_X$ and the density $f_X$?
A: $F_X(t) = \int_{-\infty}^{t} f_X(x)\,dx$ and $F_X' = f_X$

Q: $P(X = a)$ for a variable with a density?
A: 0

Q: Exponential law $\mathcal{E}(\lambda)$: density, mean, $P(X > t)$?
A: $\lambda e^{-\lambda x}$ on $x > 0$; mean $\frac{1}{\lambda}$; $P(X > t) = e^{-\lambda t}$

Q: Mean and variance of $\mathcal{U}_{[a,b]}$?
A: $\frac{a+b}{2}$ and $\frac{(b-a)^2}{12}$

Q: Method to find the density of $Y = g(X)$?
A: Compute $F_Y(t) = P(g(X) \le t)$ through $F_X$, then differentiate.

densité de probabilité :: probability density function

## Quiz

### X has a density. What is $P(X = 4)$?
- [x] 0
- [ ] $f(4)$
- [ ] $F(4)$
> A single point has no area.

### $X \sim \mathcal{E}(2)$. What is $E(X)$?
- [ ] 2
- [x] 0.5
- [ ] 4
> $E(X) = \frac{1}{\lambda}$.

### $F_Y(t) = F_X(t^2)$ for $t > 0$. What is $f_Y(t)$?
- [ ] $f_X(t^2)$
- [x] $2t\, f_X(t^2)$
- [ ] $f_X(\sqrt{t})$
> Chain rule: the derivative of $t^2$ is $2t$.

## Practice

1. Find $c$ so that $f(x) = c\,x^2\,\mathbb{1}_{[0,3]}(x)$ is a density, then compute $E(X)$.
   <details><summary>Solution</summary>

   $\int_0^3 c x^2\,dx = 9c = 1$, so $c = \frac{1}{9}$. Then $E(X) = \int_0^3 \frac{x^3}{9}\,dx = \frac{81}{36} = \frac{9}{4}$.

   </details>
2. $X \sim \mathcal{E}(\lambda)$. Find the density of $Y = X^2$.
   <details><summary>Solution</summary>

   For $t > 0$: $F_Y(t) = P(X \le \sqrt{t}) = 1 - e^{-\lambda\sqrt{t}}$. So $f_Y(t) = \frac{\lambda}{2\sqrt{t}} e^{-\lambda\sqrt{t}}$ for $t > 0$, and 0 otherwise.

   </details>
