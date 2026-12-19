---
id: continuous-random-variables
title: Continuous random variables and densities
lang: en
minutes: 40
tags: [chapter-8, chapter-9]
prereqs: [expectation-variance]
---

## Learn

Some quantities take any value in an interval: a waiting time, the lifetime of a PC, a grade out of 20. Then $P(X = k)$ is useless, because it is 0 for every single value. You work with intervals and a **density** instead.

This lesson builds the tools, then drills what TD 5 and the exams ask. That means a density with a parameter, a mean by integration by parts, the exponential law, the minimum of two lifetimes and the law of $Y = g(X)$.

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

### A density with a parameter

Exams give a density with an unknown, then ask you to find it. Use the second rule: the total integral is 1. Integrate only where $f$ is not 0.

**Example (2025 exam).** $f(x) = \lambda e^{-x}$ for $x \ge \theta$ and 0 otherwise, with $\theta > 0$:

$$
\int_\theta^{+\infty} \lambda e^{-x}\,dx = \lambda e^{-\theta} = 1 \quad\Rightarrow\quad \lambda = e^{\theta}
$$

**Example (TD 5, exercise 1).** $f(x) = \frac{2x}{\theta^2}$ on $[0, \theta]$. Here nothing is missing, but check it: $\int_0^\theta \frac{2x}{\theta^2}\,dx = \frac{\theta^2}{\theta^2} = 1$. Then $P(X < \frac{\theta}{4}) = \frac{(\theta/4)^2}{\theta^2} = \frac{1}{16}$.

A parameter can also be fixed by a fact. If the mean must be 200, write $E(X)$ with the parameter and solve $E(X) = 200$.

<details><summary>Check yourself: find c so that f(x) = c x² on [0, 3] (0 elsewhere) is a density.</summary>

$\int_0^3 c x^2\,dx = 9c = 1$, so $c = \frac{1}{9}$.

</details>

### From discrete to continuous

| | Discrete | Continuous |
| --- | --- | --- |
| $X(\Omega)$ | $\{x_1, x_2, \dots\}$ | $\mathbb{R}$ or an interval |
| $P(a < X < b)$ | $\sum_{a<k<b} P(X = k)$ | $\int_a^b f(x)\,dx$ |
| $E(X)$ | $\sum k\, P(X = k)$ | $\int_{\mathbb{R}} x f(x)\,dx$ |
| $E(g(X))$ | $\sum g(k)\, P(X = k)$ | $\int_{\mathbb{R}} g(x) f(x)\,dx$ |

$V(X) = E(X^2) - E(X)^2$ and every property of $E$ and $V$ from the discrete case still holds. $E(X)$ exists when $\int |x| f(x)\,dx$ converges.

### Computing $E(X)$ by parts

When the density holds $e^{-x}$, the mean needs an **integration by parts**: $\int_a^b u\,v' = [u\,v]_a^b - \int_a^b u'\,v$. Take $u = x$, the part that gets simpler when you differentiate, and $v' = e^{-x}$, so $v = -e^{-x}$.

**Example (2025 exam, continued).** With $f(x) = e^{\theta} e^{-x}$ on $[\theta, +\infty[$:

$$
\int_\theta^{+\infty} x e^{-x}\,dx = \big[-x e^{-x}\big]_\theta^{+\infty} + \int_\theta^{+\infty} e^{-x}\,dx = \theta e^{-\theta} + e^{-\theta}
$$

So $E(X) = e^{\theta}(\theta + 1)e^{-\theta} = \theta + 1$. The bracket vanishes at $+\infty$ because $x e^{-x} \to 0$.

Repeating the parts gives a formula worth knowing by heart (TD 5, exercise 2):

$$
\int_0^{+\infty} t^n e^{-t}\,dt = n! \qquad (1,\ 1,\ 2,\ 6 \text{ for } n = 0, 1, 2, 3)
$$

<details><summary>Check yourself: Y has density t e^(−t) for t > 0. What are E(Y) and V(Y)?</summary>

$E(Y) = \int_0^{\infty} t^2 e^{-t}\,dt = 2! = 2$ and $E(Y^2) = 3! = 6$, so $V(Y) = 6 - 4 = 2$.

</details>

### The usual laws

| Law | Density | $E(X)$ | $V(X)$ |
| --- | --- | --- | --- |
| Uniform $\mathcal{U}_{[a,b]}$ | $\frac{1}{b-a}\mathbb{1}_{[a,b]}(x)$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ |
| Exponential $\mathcal{E}(\lambda)$ | $\lambda e^{-\lambda x}\mathbb{1}_{]0,+\infty[}(x)$ | $\frac{1}{\lambda}$ | $\frac{1}{\lambda^2}$ |
| Normal $\mathcal{N}(m, \sigma^2)$ | $\frac{1}{\sqrt{2\pi\sigma^2}} e^{-\frac{1}{2}\left(\frac{x-m}{\sigma}\right)^2}$ | $m$ | $\sigma^2$ |

The normal law has its own topic.

### The exponential law and its lack of memory

For $X \sim \mathcal{E}(\lambda)$ and $t > 0$, $F_X(t) = 1 - e^{-\lambda t}$, so the **tail** is $P(X > t) = e^{-\lambda t}$. For $t \le 0$, $P(X > t) = 1$. The mean $\frac{1}{\lambda}$ comes from an integration by parts, as above.

The exponential law is **memoryless** (*sans mémoire*). If a part has already lasted $s$ hours, its remaining life has the same law as a new part. For $t > s \ge 0$, the event $\{X > t\}$ is inside $\{X > s\}$. So $P(X > t \mid X > s) = \frac{P(X > t)}{P(X > s)}$, which gives:

$$
P(X > t \mid X > s) = \frac{e^{-\lambda t}}{e^{-\lambda s}} = e^{-\lambda(t - s)} = P(X > t - s)
$$

**Example.** A bulb has mean life 1000 hours, so $\lambda = \frac{1}{1000}$. It has worked 500 hours. The chance it reaches 1500 hours is $P(X > 1000) = e^{-1} \approx 0.368$, the same as for a new bulb.

### Minimum and maximum of two lifetimes

Let $X$ and $Y$ be independent. Two tricks turn "min" and "max" into products.

- **Minimum:** $\min(X, Y) > t$ means both are above $t$. So $P(\min > t) = P(X > t)\,P(Y > t)$.
- **Maximum:** $\max(X, Y) \le t$ means both are below $t$. So $P(\max \le t) = F_X(t)\,F_Y(t)$.

With $X \sim \mathcal{E}(\lambda)$ and $Y \sim \mathcal{E}(\mu)$: $P(\min > t) = e^{-\lambda t}e^{-\mu t} = e^{-(\lambda + \mu)t}$. So **$\min(X, Y) \sim \mathcal{E}(\lambda + \mu)$** (TD 5, exercises 6 and 7). Two identical parts give $\mathcal{E}(2\lambda)$.

This is how TD 5 models a system of two parts. In **series**, it fails when the first part fails: $U = \min(X, Y)$. In **parallel**, it fails when both have failed: $U = \max(X, Y)$, so $P(U \le t) = (1 - e^{-\lambda t})(1 - e^{-\mu t})$.

<details><summary>Check yourself: two independent bulbs, each with mean life 1000 hours. What is the mean time until the first one fails?</summary>

The minimum follows $\mathcal{E}(\frac{2}{1000})$, so its mean is $\frac{1000}{2} = 500$ hours.

</details>

### Finding the law of $Y = g(X)$

This is an exam favourite. The method always goes through $F$, because $F$ is a real probability and a density is not:

1. Write $F_Y(t) = P(g(X) \le t)$.
2. Turn it into an event on $X$ and use $F_X$.
3. Differentiate: $f_Y = F_Y'$, with the chain rule.

```mermaid
flowchart LR
  A["F_Y(t) = P(g(X) ≤ t)"] --> B["Solve for X: P(X ≤ ...)"]
  B --> C["Write it with F_X"]
  C --> D["Differentiate F_Y to get f_Y"]
  D --> E["Say where f_Y is 0"]
```
<p class="caption">Never differentiate before you have an F: the chain rule lives in step D.</p>

**Increasing $g$.** For $Y = \sqrt{X}$: $F_Y(t) = P(X \le t^2) = F_X(t^2)$, so $f_Y(t) = 2t\, f_X(t^2)$. For $Y = e^X$ with $X \sim \mathcal{U}_{]-1,1[}$ (TD 5, exercise 3): $F_Y(y) = P(X \le \ln y) = \frac{\ln y + 1}{2}$, so $f_Y(y) = \frac{1}{2y}$ on $]\frac{1}{e}, e[$.

**A square has two branches.** For $Y = X^2$ and $t > 0$, $X^2 \le t$ means $-\sqrt{t} \le X \le \sqrt{t}$ (TD 5, exercise 5):

$$
F_Y(t) = F_X(\sqrt t) - F_X(-\sqrt t) \quad\Rightarrow\quad f_Y(t) = \frac{f_X(\sqrt t) + f_X(-\sqrt t)}{2\sqrt t}
$$

For $X \sim \mathcal{U}_{[-1,1]}$ this gives $f_Y(t) = \frac{1}{2\sqrt t}$ on $]0, 1]$.

### Simulating a law from a uniform

A computer only draws uniform numbers $U$ on $]0, 1[$. TD 5, exercise 4 shows how to turn them into an exponential law. Let $\lambda > 0$ and $X = -\frac{1}{\lambda}\ln U$. For $t > 0$:

$$
F_X(t) = P(-\ln U \le \lambda t) = P(U \ge e^{-\lambda t}) = 1 - e^{-\lambda t}
$$

For $t \le 0$, $F_X(t) = 0$. So $X \sim \mathcal{E}(\lambda)$. The idea behind it is to solve $u = F(x)$ for $x$, here $u = 1 - e^{-\lambda x}$. Using $U$ or $1 - U$ makes no difference, since both are uniform. With $\lambda = 2$, the draw $U = 0.5$ gives $X = \frac{\ln 2}{2} \approx 0.347$.

<details><summary>Check yourself: X is uniform on [0, 10]. What is P(2 < X < 5)?</summary>

$\int_2^5 \frac{1}{10}\,dx = \frac{3}{10}$.

</details>

### Worked example: the 2025 exam, exercise 2

**Task.** $f_X(x) = \lambda e^{-x}$ for $x \ge \theta$, 0 otherwise, with $\theta > 0$. (1) Find $\lambda$. (2) Compute $E(X)$. (3) $X$ is a lifetime in days with mean 200: find $\theta$. (4) Find the density of $Y = \sqrt{X}$.

**Step 1.** The integral must be 1: $\lambda \int_\theta^{\infty} e^{-x}\,dx = \lambda e^{-\theta} = 1$, so $\lambda = e^{\theta}$.

**Step 2.** By parts with $u = x$, $v' = e^{-x}$: $\int_\theta^\infty x e^{-x}\,dx = (\theta + 1)e^{-\theta}$. So $E(X) = e^{\theta}(\theta + 1)e^{-\theta} = \theta + 1$.

**Step 3.** $\theta + 1 = 200$, so $\theta = 199$.

**Step 4.** $X \ge \theta$, so $Y \ge \sqrt\theta$. For $y \ge \sqrt\theta$: $F_Y(y) = P(X \le y^2) = F_X(y^2)$. Differentiate with the chain rule: $f_Y(y) = 2y\, f_X(y^2) = 2y\, e^{\theta - y^2}$, and $f_Y(y) = 0$ for $y < \sqrt\theta$.

**Check the result.** Substitute $x = y^2$: $\int_{\sqrt\theta}^{\infty} 2y\, e^{\theta - y^2}\,dy = e^{\theta}\int_\theta^\infty e^{-x}\,dx = 1$. The density of $Y$ integrates to 1, as it must.

### Common mistakes

- **Reading $f(x)$ as a probability.** A density can be bigger than 1; only areas are probabilities.
- **Forgetting the indicator.** Outside its interval the density is 0, so integrate only where it is not.
- **Differentiating without the chain rule.** If $F_Y(t) = F_X(t^2)$ then $f_Y(t) = 2t\, f_X(t^2)$.
- **Forgetting the negative branch for $X^2$.** $X^2 \le t$ also allows negative $X$.
- **Leaving the bracket out of a by-parts integral.** $[-x e^{-x}]_\theta^\infty$ gives $\theta e^{-\theta}$, not 0.
- **Multiplying the densities for a minimum.** Multiply the tails $P(X > t)\,P(Y > t)$, then read the law.

### In one sentence

Probabilities are areas under the density, and every law question goes through $F$: area 1 fixes a parameter, tails give a minimum, and $F_Y'$ gives a new density.

## Learn (beginner)

### What you will be able to do

- Find the missing constant in a density, and compute a probability as an integral.
- Compute $E(X)$ and $V(X)$, including with an integration by parts.
- Use the exponential law: its tail, its mean and its lack of memory.
- Find the law of the first and the last of two lifetimes.
- Find the density of $Y = g(X)$, and turn a uniform number into an exponential one.

### Step 0: the maths you need here

You will integrate and differentiate in every question. If a line below looks new, open **The maths you need first** before going on.

- A primitive of $x^n$ is $\frac{x^{n+1}}{n+1}$. Example: $\int_0^3 x^2\,dx = \left[\frac{x^3}{3}\right]_0^3 = \frac{27}{3} - 0 = 9$.
- A primitive of $e^{-\lambda x}$ is $-\frac{1}{\lambda}e^{-\lambda x}$, and $e^{-\lambda x} \to 0$ at $+\infty$.
- $\int_0^{+\infty} t^n e^{-t}\,dt = n!$, so $\int_0^\infty t e^{-t}dt = 1$, $\int_0^\infty t^2 e^{-t}dt = 2$, $\int_0^\infty t^3 e^{-t}dt = 6$.
- $\mathbb{1}_{[0,\theta]}(x)$ is 1 on $[0, \theta]$ and 0 elsewhere: integrate only on $[0, \theta]$.
- Chain rule: the derivative of $F(t^2)$ is $2t\,F'(t^2)$, of $F(\ln y)$ is $\frac{1}{y}F'(\ln y)$.

<details><summary>Try it: compute ∫₀¹ 2x dx line by line.</summary>

A primitive of $2x$ is $x^2$. Top bound: $1^2 = 1$. Bottom bound: $0^2 = 0$. Subtract: $1 - 0 = 1$.

</details>

### Step 1: why "exactly 7" stops making sense

How long will you wait at the doctor's? 7 minutes? 7.2? 7.2381...? Time can take infinitely many values. The chance of hitting one exact value is 0.

So for continuous quantities, we never ask "exactly 7?". We ask "**between** 5 and 10?". Such a variable is called **continuous**.

<details><summary>Try it: X is a waiting time. Are P(X < 5) and P(X ≤ 5) different?</summary>

No. They differ by $P(X = 5)$, which is 0 for a continuous variable.

</details>

### Step 2: probability is an area

Picture a curve over the number line, the **density** $f$. The chance that $X$ lands between $a$ and $b$ is the **area under the curve** between $a$ and $b$:

$$
P(a < X < b) = \int_a^b f(x)\,dx
$$

Two rules make a curve a density. It is never below 0, because areas are chances. Its total area is 1, because $X$ lands somewhere.

For example, a bus comes at a random moment in the next 3 minutes. The density is flat: height $\frac{1}{3}$ on $[0, 3]$. The chance you wait at most 2 minutes is the rectangle $2 \times \frac{1}{3} = \frac{2}{3}$. This flat law is the **uniform** law on $[a, b]$, with height $\frac{1}{b-a}$.

<details><summary>Try it: f(x) = 2 on [0, 0.5] and 0 elsewhere. Is it a density, even though 2 is bigger than 1?</summary>

Yes. It is never negative and its area is $0.5 \times 2 = 1$. A height is not a probability, only an area is.

</details>

### Step 3: find the missing constant

Exams often write $f(x) = c\,x^2$ on $[0, 3]$ and ask for $c$. You use the rule "the total area is 1". Only integrate where $f$ is not 0.

Here $\int_0^3 c\,x^2\,dx = c \cdot \frac{3^3}{3} = 9c$. Set $9c = 1$, so $c = \frac{1}{9}$.

With an exponential, the integral of $e^{-x}$ from $\theta$ to $+\infty$ is $e^{-\theta}$. So $f(x) = \lambda e^{-x}$ on $[\theta, +\infty[$ needs $\lambda e^{-\theta} = 1$, that is $\lambda = e^{\theta}$.

<details><summary>Try it: f(x) = c x on [0, 2]. What is c?</summary>

$\int_0^2 c\,x\,dx = c \cdot \frac{4}{2} = 2c = 1$, so $c = \frac{1}{2}$.

</details>

### Step 4: from the density to F

The **distribution function** $F(t) = P(X \le t)$ is the area to the left of $t$. Going back, the density is the slope of $F$: $f = F'$.

For $f(x) = \frac{x}{2}$ on $[0, 2]$: when $0 \le t \le 2$, $F(t) = \int_0^t \frac{x}{2}\,dx = \frac{t^2}{4}$. Before 0, $F(t) = 0$. After 2, $F(t) = 1$.

<details><summary>Try it: with this F, what is P(X > 1)?</summary>

$1 - F(1) = 1 - \frac{1}{4} = \frac{3}{4}$.

</details>

### Step 5: the average, with an integral

The **mean** swaps the discrete sum for an integral: $E(X) = \int x\,f(x)\,dx$. The variance is still $V(X) = E(X^2) - E(X)^2$, with $E(X^2) = \int x^2 f(x)\,dx$.

When $f$ contains $e^{-x}$, you need an **integration by parts**: $\int u\,v' = [u\,v] - \int u'\,v$. Take $u = x$ (it becomes 1) and $v' = e^{-x}$ (so $v = -e^{-x}$):

$$
\int_0^{+\infty} x e^{-x}\,dx = \big[-x e^{-x}\big]_0^{+\infty} + \int_0^{+\infty} e^{-x}\,dx = 0 + 1 = 1
$$

Repeating it gives the shortcut $\int_0^{\infty} t^n e^{-t}\,dt = n!$. So $\int_0^\infty t^2 e^{-t}\,dt = 2$ and $\int_0^\infty t^3 e^{-t}\,dt = 6$.

<details><summary>Try it: f(x) = x/2 on [0, 2]. What is E(X)?</summary>

$\int_0^2 x \cdot \frac{x}{2}\,dx = \frac{2^3}{6} = \frac{4}{3}$. It is above 1, the middle, because the density is higher on the right.

</details>

### Step 6: the exponential law, a lifetime with no memory

The lifetime of a part is often **exponential** $\mathcal{E}(\lambda)$, with density $\lambda e^{-\lambda x}$ for $x > 0$. Its mean is $\frac{1}{\lambda}$. The chance it survives past $t$ is simply $P(X > t) = e^{-\lambda t}$.

It has **no memory**. A part that has already worked $s$ hours behaves like a new one: $P(X > s + t \mid X > s) = P(X > t)$. Proof: divide the tails, $\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}} = e^{-\lambda t}$.

<details><summary>Try it: a bulb lasts 1000 hours on average and has worked 500 hours. Chance it still works at 1500 hours?</summary>

$\lambda = \frac{1}{1000}$. By the lack of memory, this is $P(X > 1000) = e^{-1} \approx 0.368$.

</details>

### Step 7: the first and the last to break

Two independent parts with lifetimes $X$ and $Y$. The **first** failure is $\min(X, Y)$. It is still running at $t$ only if both are:

$$
P(\min(X, Y) > t) = P(X > t) \times P(Y > t)
$$

With $\mathcal{E}(\lambda)$ and $\mathcal{E}(\mu)$ this is $e^{-(\lambda + \mu)t}$, so the minimum is $\mathcal{E}(\lambda + \mu)$. The **last** failure is $\max(X, Y)$. It is over by $t$ only if both are: $P(\max \le t) = F_X(t) \times F_Y(t)$.

<details><summary>Try it: two parts, each E(0.001). Chance both still work at 1000 hours?</summary>

$e^{-0.002 \times 1000} = e^{-2} \approx 0.135$.

</details>

### Step 8: the density of $Y = g(X)$

"Find the density of $Y = \sqrt X$" is in almost every exam. Never attack the density directly. Go through $F$:

1. $F_Y(t) = P(Y \le t)$.
2. Replace $Y$ by its formula and solve for $X$: $P(\sqrt{X} \le t) = P(X \le t^2) = F_X(t^2)$.
3. Differentiate with the chain rule: $f_Y(t) = 2t\, f_X(t^2)$.

For $Y = X^2$, remember the negative side: $X^2 \le t$ means $-\sqrt t \le X \le \sqrt t$.

<details><summary>Try it: X is uniform on [0, 1] and Y = 2X. What is the density of Y?</summary>

$F_Y(t) = P(X \le \frac{t}{2}) = \frac{t}{2}$ for $0 \le t \le 2$. Differentiate: $f_Y(t) = \frac{1}{2}$ on $[0, 2]$. $Y$ is uniform on $[0, 2]$.

</details>

### Step 9: making an exponential from a uniform

A computer draws uniform numbers $U$ between 0 and 1. To get an exponential lifetime, use $X = -\frac{1}{\lambda}\ln U$.

Why? $X > t$ means $\ln U < -\lambda t$, that is $U < e^{-\lambda t}$. A uniform $U$ is below a number $a$ with chance $a$, so $P(X > t) = e^{-\lambda t}$. That is the exponential tail.

<details><summary>Try it: λ = 2 and the computer draws U = 0.5. What is X?</summary>

$X = -\frac{1}{2}\ln 0.5 = \frac{\ln 2}{2} \approx 0.347$.

</details>

### Exam recipe: a density with a parameter

1. Write where $f$ is not 0.
2. Integrate $f$ over that interval and set the result to 1. Solve for the constant.
3. $E(X) = \int x f(x)\,dx$. With $e^{-x}$, integrate by parts with $u = x$.
4. $V(X) = E(X^2) - E(X)^2$.
5. If a fact is given ("the mean is 200"), set your formula equal to it and solve.

### Exam recipe: the law of $Y = g(X)$

1. Find the values of $Y$ from the values of $X$.
2. For $t$ in that range, write $F_Y(t) = P(g(X) \le t)$ as an event on $X$.
3. Write it with $F_X$. For $X^2$, use both branches.
4. Differentiate with the chain rule. Write $f_Y = 0$ outside the range.

### Exam recipe: a chance "given that"

1. Write the condition as $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$.
2. Turn $A \cap B$ into one interval: "$Y < 4$ and $Y > 1$" is $1 < Y < 4$.
3. Compute $F$ once, then $P(1 < Y < 4) = F(4) - F(1)$ and $P(Y > 1) = 1 - F(1)$.
4. Divide. Keep the exponentials exact until the last line (Série 3, exercise 2: $1 - \frac{5}{2}e^{-3} \approx 0.8755$).

### Exam recipe: exponential lifetimes

1. Tail: $P(X > t) = e^{-\lambda t}$, and $P(X \le t) = 1 - e^{-\lambda t}$.
2. "Has already lasted $s$": divide the tails, or use the lack of memory.
3. First failure (series): multiply the tails, get $\mathcal{E}(\lambda + \mu)$.
4. Last failure (parallel): multiply the $F$s.

### Exam-style exercise, solved slowly

**Exercise.** $X$ has density $f(x) = c\,x^2$ on $[0, \theta]$ and 0 elsewhere, with $\theta > 0$.

1. Find $c$.
2. Compute $E(X)$ and $V(X)$.
3. The mean is 6. Find $\theta$, then $P(X < \frac{\theta}{2})$.
4. Find the density of $Y = \sqrt X$.

**Question 1.** The total area is 1: $\int_0^\theta c\,x^2\,dx = c\,\frac{\theta^3}{3} = 1$. So $c = \frac{3}{\theta^3}$.

**Question 2.** $E(X) = \int_0^\theta x \cdot \frac{3x^2}{\theta^3}\,dx = \frac{3}{\theta^3} \cdot \frac{\theta^4}{4} = \frac{3\theta}{4}$. Then $E(X^2) = \frac{3}{\theta^3} \cdot \frac{\theta^5}{5} = \frac{3\theta^2}{5}$. So $V(X) = \frac{3\theta^2}{5} - \frac{9\theta^2}{16} = \frac{48 - 45}{80}\theta^2 = \frac{3\theta^2}{80}$.

**Question 3.** $\frac{3\theta}{4} = 6$, so $\theta = 8$. Then $P(X < \frac{\theta}{2}) = \int_0^{\theta/2} \frac{3x^2}{\theta^3}\,dx = \frac{(\theta/2)^3}{\theta^3} = \frac{1}{8}$. That makes sense: the density is small near 0, so the left half holds little area.

**Question 4.** $X$ is in $[0, \theta]$, so $Y$ is in $[0, \sqrt\theta]$. For $t$ there, $F_Y(t) = P(X \le t^2) = F_X(t^2)$. Differentiate: $f_Y(t) = 2t \cdot \frac{3t^4}{\theta^3} = \frac{6t^5}{\theta^3}$ on $[0, \sqrt\theta]$, and 0 elsewhere.

Check: $\int_0^{\sqrt\theta} \frac{6t^5}{\theta^3}\,dt = \frac{(\sqrt\theta)^6}{\theta^3} = 1$, good.

### Remember this

- Probabilities are areas; a density is $\ge 0$ with total area 1.
- A missing constant: set the integral to 1.
- $E(X) = \int x f(x)\,dx$; with $e^{-x}$, integrate by parts ($u = x$). Also $\int_0^\infty t^n e^{-t}\,dt = n!$.
- Exponential: $P(X > t) = e^{-\lambda t}$, mean $\frac{1}{\lambda}$, no memory.
- Min of independent exponentials: $\mathcal{E}(\lambda + \mu)$. Max: multiply the $F$s.
- Law of $g(X)$: through $F$, then differentiate with the chain rule.

## Key points

- $P(X = a) = 0$; probabilities are $\int_a^b f(x)\,dx$.
- Density: $f \ge 0$ and $\int_{\mathbb{R}} f = 1$; $F_X' = f$. A parameter is found by setting the integral to 1.
- $E(X) = \int x f(x)\,dx$ and $E(g(X)) = \int g(x) f(x)\,dx$; by parts for $x e^{-x}$; $\int_0^\infty t^n e^{-t}dt = n!$.
- Uniform $[a,b]$: mean $\frac{a+b}{2}$, variance $\frac{(b-a)^2}{12}$.
- Exponential $\mathcal{E}(\lambda)$: $P(X > t) = e^{-\lambda t}$, mean $\frac{1}{\lambda}$, memoryless.
- Independent: $P(\min > t) = P(X > t)P(Y > t)$ and $P(\max \le t) = F_X(t)F_Y(t)$; $\min$ of $\mathcal{E}(\lambda)$, $\mathcal{E}(\mu)$ is $\mathcal{E}(\lambda + \mu)$.
- Law of $g(X)$: compute $F_Y$ first, then differentiate.
- $-\frac{1}{\lambda}\ln U$ with $U$ uniform on $]0, 1[$ follows $\mathcal{E}(\lambda)$.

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

Q: $\int_0^{+\infty} t^n e^{-t}\,dt$?
A: $n!$ (by repeated integration by parts)

Q: Memoryless property of $\mathcal{E}(\lambda)$?
A: $P(X > s + t \mid X > s) = P(X > t)$, because $\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}} = e^{-\lambda t}$

Q: $X \sim \mathcal{E}(\lambda)$, $Y \sim \mathcal{E}(\mu)$ independent: law of $\min(X, Y)$?
A: $\mathcal{E}(\lambda + \mu)$, since $P(\min > t) = e^{-\lambda t}e^{-\mu t}$

Q: $X$, $Y$ independent: $P(\max(X, Y) \le t)$?
A: $F_X(t)\,F_Y(t)$: both must be below $t$

Q: Density of $Y = X^2$ for $t > 0$?
A: $f_Y(t) = \frac{f_X(\sqrt t) + f_X(-\sqrt t)}{2\sqrt t}$

Q: $U$ uniform on $]0, 1[$. Law of $-\frac{1}{\lambda}\ln U$?
A: Exponential $\mathcal{E}(\lambda)$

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

### $X \sim \mathcal{E}(\lambda)$. What is $P(X > 5 \mid X > 2)$?
- [ ] $e^{-5\lambda}$
- [x] $e^{-3\lambda}$
- [ ] $e^{-2\lambda}$
> No memory: the part behaves as new for the remaining 3 units.

### $X \sim \mathcal{E}(1)$ and $Y \sim \mathcal{E}(3)$ are independent. $\min(X, Y)$ follows...
- [ ] $\mathcal{E}(3)$
- [ ] $\mathcal{E}(\frac{3}{4})$
- [x] $\mathcal{E}(4)$
> Multiply the tails: $e^{-t}e^{-3t} = e^{-4t}$.

## Practice

1. Find $c$ so that $f(x) = c\,x^2\,\mathbb{1}_{[0,3]}(x)$ is a density, then compute $E(X)$.
   <details><summary>Solution</summary>

   $\int_0^3 c x^2\,dx = 9c = 1$, so $c = \frac{1}{9}$. Then $E(X) = \int_0^3 \frac{x^3}{9}\,dx = \frac{81}{36} = \frac{9}{4}$.

   </details>
2. $X \sim \mathcal{E}(\lambda)$. Find the density of $Y = X^2$.
   <details><summary>Solution</summary>

   For $t > 0$: $F_Y(t) = P(X \le \sqrt{t}) = 1 - e^{-\lambda\sqrt{t}}$. So $f_Y(t) = \frac{\lambda}{2\sqrt{t}} e^{-\lambda\sqrt{t}}$ for $t > 0$, and 0 otherwise.

   </details>
3. (TD 5, exercise 1) $X$ has density $\frac{2x}{\theta^2}$ on $[0, \theta]$. Compute $E(X)$, $V(X)$ and $P(X < \frac{\theta}{4})$.
   <details><summary>Solution</summary>

   $E(X) = \frac{2}{\theta^2}\cdot\frac{\theta^3}{3} = \frac{2\theta}{3}$ and $E(X^2) = \frac{2}{\theta^2}\cdot\frac{\theta^4}{4} = \frac{\theta^2}{2}$. So $V(X) = \frac{\theta^2}{2} - \frac{4\theta^2}{9} = \frac{\theta^2}{18}$. Then $P(X < \frac{\theta}{4}) = \frac{1}{16}$.

   </details>
4. (TD 5, exercise 2) A lifetime $Y$ has density $c\,t\,e^{-t}$ for $t > 0$. Find $c$, $E(Y)$, $V(Y)$ and $P(Y < 4 \mid Y > 1)$.
   <details><summary>Solution</summary>

   $\int_0^\infty t e^{-t}\,dt = 1! = 1$, so $c = 1$. $E(Y) = 2! = 2$, $E(Y^2) = 3! = 6$, $V(Y) = 2$. By parts, $P(Y > t) = (1 + t)e^{-t}$. So $P(Y < 4 \mid Y > 1) = \frac{2e^{-1} - 5e^{-4}}{2e^{-1}} \approx 0.876$.

   </details>
5. (TD 5, exercise 3) $X$ is uniform on $]-1, 1[$ and $Y = e^X$. Find the density of $Y$ and $E(Y)$.
   <details><summary>Solution</summary>

   For $y \in \,]\frac{1}{e}, e[$: $F_Y(y) = P(X \le \ln y) = \frac{\ln y + 1}{2}$, so $f_Y(y) = \frac{1}{2y}$ there and 0 elsewhere. $E(Y) = \int_{1/e}^{e} \frac{y}{2y}\,dy = \frac{e - e^{-1}}{2} \approx 1.175$.

   </details>
6. (TD 5, exercise 7) A system has two independent parts, each $\mathcal{E}(\lambda)$. Find $P(U \le t)$ when it fails at the first failure, then when it fails only once both have failed.
   <details><summary>Solution</summary>

   Series: $U = \min(X, Y)$, $P(U \le t) = 1 - e^{-2\lambda t}$, so $U \sim \mathcal{E}(2\lambda)$. Parallel: $U = \max(X, Y)$, $P(U \le t) = (1 - e^{-\lambda t})^2$.

   </details>
