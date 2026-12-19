---
id: exam-method-sheet
title: Exam method sheet and common mistakes
lang: en
minutes: 20
tags: [revision, method]
prereqs: [maths-toolkit]
---

## Learn

This is the one page to read the night before and the morning of the exam. Each line is a question type from the Séries, the DS and last year's exam, with the fixed recipe that answers it. The second half lists the mistakes that cost marks.

### Recipes, one line each

| Question | Recipe |
| --- | --- |
| Find $c$ in a density | Integrate where $f \ne 0$, set the result to 1, solve for $c$. |
| $F_X(t)$ from $f$ | $F(t) = 0$ before the support, $\int_{\text{start}}^t f$ inside, 1 after. |
| $f$ from $F$ | Differentiate $F$ on each piece, 0 elsewhere. |
| $P(a < X < b)$ | $\int_a^b f = F(b) - F(a)$. Strict or not makes no difference. |
| $E(X)$, $V(X)$ | $E(X) = \int x f$, $E(X^2) = \int x^2 f$, $V = E(X^2) - E(X)^2$. |
| $\int_0^\infty x^n e^{-x}\,dx$ | $n!$, or by parts with $u = x^n$. |
| $P(A \mid B)$ | $\frac{P(A \cap B)}{P(B)}$; for "$Y < 4$ given $Y > 1$": $\frac{P(1 < Y < 4)}{P(Y > 1)}$. |
| Density of $Y = g(X)$ | Range of $Y$; $F_Y(y) = P(g(X) \le y)$ as an event on $X$; write with $F_X$; differentiate (chain rule). |
| $Y = X^2$ | $F_Y(y) = F_X(\sqrt y) - F_X(-\sqrt y)$, $f_Y(y) = \frac{f_X(\sqrt y) + f_X(-\sqrt y)}{2\sqrt y}$, $y > 0$. |
| $\min$ / $\max$ of independent | $P(\min > t) = \prod P(X_i > t)$; $P(\max \le t) = \prod F_i(t)$. |
| $X \sim \mathcal{N}(m, \sigma^2)$, a chance | $Z = \frac{X - m}{\sigma} \sim \mathcal{N}(0,1)$; read $\Phi$; $\Phi(-z) = 1 - \Phi(z)$. |
| Normal, find $u$ from $P(X \le u)$ | $u = m + \sigma z$ with $\Phi(z) = $ the chance; below 0.5, $z = -\Phi^{-1}(1 - \text{chance})$. |
| Normal, find $m$ and $\sigma$ | Two chances give two $z$'s: $a = m + \sigma z_1$, $b = m + \sigma z_2$; subtract. |
| Sum of independent normals | Means add, variances add: $\mathcal{N}(m_1 + m_2, \sigma_1^2 + \sigma_2^2)$. |
| Joint table | Marginals = row and column totals; independent iff every cell = product of its totals. |
| Joint density | Constant: $c = \frac{1}{\text{area}}$. Marginal: integrate the other variable on a line. |
| Independence (density) | Domain not a rectangle: no, show one point. Rectangle: $f = f_X f_Y$? |
| Covariance | $E(XY) - E(X)E(Y)$; $V(X \pm Y) = V(X) + V(Y) \pm 2\operatorname{Cov}$. |
| Density of $X + Y$ (independent) | $\int f_X(x) f_Y(s - x)\,dx$, bounds where both $\ne 0$. |
| Law of $(U, V) = \varphi(X, Y)$ | Solve for $x, y$; $|J|$; $f_{U,V} = f_{X,Y} \cdot |J|$; rewrite the domain. |
| $E(\bar X_n)$, $V(\bar X_n)$ | $E(X)$ and $\frac{V(X)}{n}$. |
| Unbiased estimator | $E(T) = a\theta \Rightarrow \frac{T}{a}$. Risk $= V + b^2$. |
| MLE | $L = \prod f(x_i)$, $\ell = \ln L$, $\ell' = 0$, $\ell'' < 0$. Support $[0,\theta]$: $\max X_i$. |
| Law of $\max X_i$ | $F(t)^n$, then differentiate. |

### Usual laws

| Law | Density or mass | Mean | Variance |
| --- | --- | --- | --- |
| Bernoulli $\mathcal{B}(p)$ | $P(X=1) = p$ | $p$ | $p(1-p)$ |
| Binomial $\mathcal{B}(n, p)$ | $\binom{n}{k}p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| Geometric $\mathcal{G}(p)$ | $p(1-p)^{k-1}$, $k \ge 1$ | $\frac{1}{p}$ | $\frac{1-p}{p^2}$ |
| Poisson $\mathcal{P}(\lambda)$ | $e^{-\lambda}\frac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ |
| Uniform $\mathcal{U}_{[a,b]}$ | $\frac{1}{b-a}$ on $[a,b]$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ |
| Exponential $\mathcal{E}(\lambda)$ | $\lambda e^{-\lambda x}$, $x > 0$ | $\frac{1}{\lambda}$ | $\frac{1}{\lambda^2}$ |
| Normal $\mathcal{N}(m, \sigma^2)$ | $\frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-m)^2}{2\sigma^2}}$ | $m$ | $\sigma^2$ |

### The $\mathcal{N}(0, 1)$ values the Séries use

| $z$ | $\Phi(z)$ | $z$ | $\Phi(z)$ |
| --- | --- | --- | --- |
| 0.13 | 0.5517 | 1.28 | 0.8997 |
| 0.43 | 0.6664 | 1.62 | 0.9474 |
| 0.52 | 0.6985 | 1.645 | 0.95 |
| 0.67 | 0.7486 | 1.96 | 0.975 |
| 1 | 0.8413 | 2.13 | 0.9834 |

Read the table: the row gives the units and first decimal, the column the second decimal. $\Phi(1.62)$ is row 1.6, column 0.02.

### Common mistakes

- **Integrating over $\mathbb{R}$ instead of the support.** Read the indicator: $\mathbb{1}_{[0,\theta]}$ means integrate from 0 to $\theta$ only.
- **Forgetting "0 elsewhere".** A density or $F$ is defined on all of $\mathbb{R}$: write every piece.
- **$F$ not reaching 1.** After the support, $F(t) = 1$, not the last formula.
- **$V(X) = E(X^2) - E(X)$.** It is $E(X)^2$, squared.
- **$V(aX + b) = aV(X) + b$.** It is $a^2 V(X)$.
- **$V(X - Y) = V(X) - V(Y)$.** For independent variables the variances add: $V(X) + V(Y)$.
- **Density of $g(X)$ by plugging in.** $f_Y(y) \ne f_X(g^{-1}(y))$: go through $F_Y$, the chain rule adds a factor.
- **Forgetting the negative branch for $X^2$.** $X^2 \le y$ means $-\sqrt y \le X \le \sqrt y$.
- **Standardising with the variance.** Divide by $\sigma$, not $\sigma^2$: $\mathcal{N}(13, 3^2)$ uses 3.
- **$\Phi(-z)$ looked up directly.** Tables start at 0: use $1 - \Phi(z)$.
- **Conditional chance as a product.** $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, not $P(A)P(B)$.
- **"At least one" by adding.** $P(A \cup B) = P(A) + P(B) - P(A)P(B)$ for independent events.
- **Covariance 0, so independent.** False: Série 4, exercises 0.7 and 0.9.
- **Fixed bounds on a triangle.** Inner bounds depend on the outer variable.
- **$V(\bar X_n) = V(X)$.** It is $\frac{V(X)}{n}$.
- **$\ell' = 0$ when the support depends on $\theta$.** No solution: the MLE is $\max X_i$.

### In one sentence

Every exam question here is one of about twenty recipes: name the recipe, then write every line of the integral.

## Learn (beginner)

### What you will be able to do

- Recognise each exam question type in a few seconds.
- Write the first line of the answer without hesitating.
- Avoid the classic mistakes that cost the most marks.
- Read the $\mathcal{N}(0, 1)$ table in both directions.

### Step 1: how to start any question

Before any computation, write three things:

1. **What is random?** Name it: "$X$ = the lifetime", "$T$ = the train trip".
2. **Which law?** Given density, normal, exponential, Bernoulli, a table.
3. **Which recipe?** Look at the verb: "calculer la constante" is the area rule; "densité de $Y$" is the $F_Y$ method; "estimateur sans biais" is $E(T) = \theta$.

<details><summary>Try it: "Quelle est la probabilité que Y soit inférieur à 4 ans sachant qu'elle dépasse 1 an ?" Which recipe?</summary>

"Sachant" means a conditional chance: $P(Y < 4 \mid Y > 1) = \frac{P(1 < Y < 4)}{P(Y > 1)}$.

</details>

### Step 2: the five recipes that come back most

1. **Find a constant**: integrate the density where it is not 0, set to 1.
2. **$E$ and $V$**: $\int x f$, $\int x^2 f$, then $E(X^2) - E(X)^2$.
3. **Density of $g(X)$**: $F_Y(y) = P(g(X) \le y)$, rewrite on $X$, differentiate.
4. **Normal law**: subtract $m$, divide by $\sigma$, read $\Phi$.
5. **MLE**: product, log, derivative, zero.

<details><summary>Try it: $X \sim \mathcal{N}(13, 9)$. What is the first line for $P(X > 15)$?</summary>

$P(X > 15) = P\left(\frac{X - 13}{3} > \frac{15 - 13}{3}\right) = 1 - \Phi(0.67)$. Here $\sigma = \sqrt 9 = 3$.

</details>

### Step 3: reading the table forwards and backwards

**Forwards** ($z$ given, chance wanted): split $z$ as row plus column. $z = 1.62$: row 1.6, column 0.02, read 0.9474.

**Negative $z$**: the bell is symmetric, so $\Phi(-z) = 1 - \Phi(z)$. $\Phi(-0.52) = 1 - 0.6985 = 0.3015$.

**Backwards** (chance given, $z$ wanted): look for the chance inside the table, then read its row and column. $\Phi(z) = 0.9834$ is at row 2.1, column 0.03: $z = 2.13$. If the chance is below 0.5, $z$ is negative: look for $1 - $ chance, then put a minus.

<details><summary>Try it: find u with $\Phi(u) = 0.334$ (Série 3, exercise 6).</summary>

$0.334 < 0.5$, so $u < 0$. Look for $1 - 0.334 = 0.666$: it is at $z = 0.43$ ($\Phi(0.43) = 0.6664$). So $u \approx -0.43$.

</details>

### Step 4: the mistakes that cost the most

1. Integrating on the wrong interval: always read the indicator first.
2. Forgetting to square: $E(X)^2$ in the variance, $a^2$ in $V(aX)$.
3. Plugging into $f_X$ instead of going through $F_Y$.
4. Dividing by $\sigma^2$ instead of $\sigma$ when standardising.
5. Saying "independent" because the covariance is 0.

<details><summary>Try it: what is wrong with "$V(X - Y) = 1 - 4 = -3$"?</summary>

A variance is never negative. For independent variables $V(X - Y) = V(X) + V(Y) = 5$. The $-3$ is $\operatorname{Cov}(X+Y, X-Y)$, a different question.

</details>

### Exam recipe: managing the 90 minutes

1. Read the whole paper first and start with the exercise you recognise best.
2. For each question, write the recipe line before computing: it earns marks even if the algebra slips.
3. Keep fractions exact ($\frac{2}{27}$) until the last line, then round to 4 decimals.
4. Check: a density integrates to 1, a chance is between 0 and 1, a variance is positive.

### Exam-style exercise, solved slowly

**Exercise.** Without computing, name the recipe for each question: (1) "Calculer la constante $a$", (2) "Déterminer la densité de $Y = 3X$", (3) "$P[X \ge 7] = 0.0166$, déterminer $m$ et $\sigma$", (4) "Montrer que $\hat\theta_n = \max X_i$ est l'EMV".

1. Area rule: $\int f = 1$.
2. $F_Y(y) = P(3X \le y) = F_X(\frac{y}{3})$, then differentiate: $f_Y(y) = \frac{1}{3}f_X(\frac{y}{3})$.
3. Two chances give two equations $m + \sigma z = $ value; read both $z$ backwards in the table.
4. Likelihood with indicators: 0 below $\max x_i$, decreasing above.

### Remember this

- Name the variable, the law, the recipe, then compute.
- Read the indicator before integrating.
- Square in the variance; divide by $\sigma$, not $\sigma^2$.
- $\Phi(-z) = 1 - \Phi(z)$; below 0.5, the $z$ is negative.
- Covariance 0 does not mean independent.

## Key points

- Every question type has a fixed recipe; write the recipe line first.
- Integrate only on the support given by the indicator.
- $V(X) = E(X^2) - E(X)^2$, $V(aX+b) = a^2V(X)$, independent: $V(X \pm Y) = V(X) + V(Y)$.
- Density of $g(X)$: through $F_Y$, then differentiate.
- Normal: $Z = \frac{X-m}{\sigma}$, $\Phi(-z) = 1 - \Phi(z)$.
- Estimation: unbiased $E(T) = \theta$, risk $V + b^2$, MLE by $\ell' = 0$ or $\max X_i$.

## Cards

Q: First three things to write before computing?
A: The random variable, its law, and the recipe

Q: $\Phi(-z)$?
A: $1 - \Phi(z)$

Q: $\Phi(u) = 0.334$. Sign of u?
A: Negative, since $0.334 < 0.5$; $u = -\Phi^{-1}(0.666) \approx -0.43$

Q: $X, Y$ independent. $V(X - Y)$?
A: $V(X) + V(Y)$

Q: Density of $Y = aX$ with $a > 0$?
A: $f_Y(y) = \frac{1}{a}f_X\left(\frac{y}{a}\right)$

Q: When is "$\ell'(\theta) = 0$" the wrong way to find the MLE?
A: When the support depends on $\theta$ (like $[0, \theta]$): then the MLE is $\max X_i$

## Quiz

### $X \sim \mathcal{N}(13, 3^2)$. You standardise $X$ as...
- [ ] $\frac{X - 13}{9}$
- [x] $\frac{X - 13}{3}$
- [ ] $X - 13$
> Divide by the standard deviation $\sigma = 3$.

### $V(X) = 2$. What is $V(-3X + 1)$?
- [ ] $-5$
- [ ] $-6$
- [x] 18
> $(-3)^2 \times 2 = 18$.

### The question says "sachant que". The recipe is...
- [ ] a product of chances
- [x] a conditional chance, intersection over condition
- [ ] an expectation
> $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$.

## Practice

1. Read $\Phi(1.62)$, $\Phi(-0.52)$ and find z with $\Phi(z) = 0.5517$.
   <details><summary>Solution</summary>

   $\Phi(1.62) = 0.9474$, $\Phi(-0.52) = 1 - 0.6985 = 0.3015$, and $0.5517$ sits at $z = 0.13$.

   </details>
2. A student writes $f_Y(y) = f_X(\sqrt y)$ for $Y = X^2$. Correct it.
   <details><summary>Solution</summary>

   Through $F$: $F_Y(y) = F_X(\sqrt y) - F_X(-\sqrt y)$ for $y > 0$, so $f_Y(y) = \frac{f_X(\sqrt y) + f_X(-\sqrt y)}{2\sqrt y}$. Two branches and a factor $\frac{1}{2\sqrt y}$.

   </details>
3. A student writes $V(\bar X_n) = V(X)$. Correct it.
   <details><summary>Solution</summary>

   $V(\bar X_n) = \frac{1}{n^2} \cdot nV(X) = \frac{V(X)}{n}$: averaging reduces the spread.

   </details>
