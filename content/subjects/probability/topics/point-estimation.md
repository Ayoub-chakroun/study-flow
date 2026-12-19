---
id: point-estimation
title: Point estimation
lang: en
minutes: 50
tags: [serie-5, statistics]
prereqs: [maths-toolkit, expectation-variance, continuous-random-variables]
---

## Learn

So far the law was known and we computed chances. Statistics goes the other way: the law has an unknown parameter ($\theta$, $p$), and we only see data. **Estimation** turns the data into a good guess of the parameter.

This lesson covers what Série 5 asks: the sample mean, unbiased estimators, the quadratic risk, the maximum likelihood estimator (MLE), and how to choose between two estimators.

### Sample, statistic, estimator

An **$n$-sample** is $X_1, \dots, X_n$: independent variables with the same law as $X$ (i.i.d.). An **estimator** $T_n$ of $\theta$ is any formula computed from the sample only, like $\bar X_n = \frac{1}{n}\sum_{i=1}^n X_i$ or $\max(X_1, \dots, X_n)$. It is a random variable.

### The sample mean

If $E(X) = m$ and $V(X) = \sigma^2$, then by linearity and independence:

$$
E(\bar X_n) = m, \qquad V(\bar X_n) = \frac{\sigma^2}{n}.
$$

The mean stays, the variance shrinks like $\frac{1}{n}$.

### Bias and quadratic risk

- **Bias**: $b(T_n) = E(T_n) - \theta$. $T_n$ is **unbiased** (sans biais) when $E(T_n) = \theta$.
- **Quadratic risk**: $R(T_n) = E\big[(T_n - \theta)^2\big] = V(T_n) + b(T_n)^2$. For an unbiased estimator, the risk is the variance.
- Between two unbiased estimators, prefer the one with the smaller variance.

**Building an unbiased estimator.** If $E(T) = a\,\theta$ with $a$ known, then $\frac{T}{a}$ is unbiased. Série 5: $E(\bar X_n) = \frac{3}{5}\theta$, so $T_n = \frac{5}{3}\bar X_n$.

### Maximum likelihood

The **likelihood** is the chance (or density) of the observed data, seen as a function of the parameter:

$$
L(\theta) = \prod_{i=1}^n f_\theta(x_i)
$$

For a discrete law, use $\prod P_\theta(X = x_i)$ instead.

The MLE $\hat\theta_n$ is the $\theta$ that makes $L$ largest. Two cases:

- **Smooth case** (Bernoulli, exponential): take $\ell = \ln L$, solve $\ell'(\theta) = 0$, check $\ell'' < 0$.
- **Support depends on $\theta$** (density 0 outside $[0, \theta]$): $L(\theta) = 0$ when $\theta < \max x_i$, and $L$ decreases after. The maximum is at $\hat\theta_n = \max(X_1, \dots, X_n)$, where $\ell' = 0$ has no solution.

### Law of the maximum

For $M = \max(X_1, \dots, X_n)$ of an i.i.d. sample with distribution function $F$:

$$
\begin{aligned}
P(M \le t) &= P(X_1 \le t, \dots, X_n \le t) \\
&= F(t)^n \\
f_M(t) &= n\,F(t)^{n-1} f(t).
\end{aligned}
$$

### Worked example: Série 5, exercise 0.2 (Bernoulli)

**Task.** $X \sim \mathcal{B}(p)$, sample $X_1, \dots, X_n$. Show that the MLE is $\hat p_n = \bar X_n$, study its bias and variance, and propose an unbiased estimator of $p(1-p)$.

**Step 1.** $P(X = x) = p^x(1-p)^{1-x}$ for $x \in \{0, 1\}$. With $s = \sum x_i$: $L(p) = p^{s}(1-p)^{n-s}$.

**Step 2.** $\ell(p) = s\ln p + (n - s)\ln(1-p)$, and $\ell'(p) = \frac{s}{p} - \frac{n-s}{1-p}$.

**Step 3.** $\ell'(p) = 0 \iff s(1-p) = (n-s)p \iff s = np \iff p = \frac{s}{n}$. And $\ell''(p) = -\frac{s}{p^2} - \frac{n-s}{(1-p)^2} < 0$: it is a maximum. So $\hat p_n = \bar X_n$.

**Step 4.** $E(\hat p_n) = p$: unbiased. $V(\hat p_n) = \frac{p(1-p)}{n}$.

**Step 5.** $n\bar X_n = \sum X_i \sim \mathcal{B}(n, p)$, so $P(\hat p_n = \frac{k}{n}) = \binom{n}{k}p^k(1-p)^{n-k}$.

**Step 6.** $E\big[\bar X_n(1 - \bar X_n)\big] = E(\bar X_n) - E(\bar X_n^2) = p - \left(\frac{p(1-p)}{n} + p^2\right) = \frac{n-1}{n}p(1-p)$. So $\bar X_n(1-\bar X_n)$ has bias $-\frac{p(1-p)}{n}$, and $\frac{n}{n-1}\bar X_n(1 - \bar X_n)$ is unbiased ($n \ge 2$).

**Check the result.** For $n = 1$, $\bar X_1(1 - \bar X_1) = X_1(1-X_1) = 0$ always: biased indeed, as the formula says.

### Common mistakes

- **Forgetting that an estimator is random.** $E(\bar X_n)$ is a number; $\bar X_n$ is not.
- **Dividing the variance by the wrong power of $n$.** $V(\bar X_n) = \frac{V(X)}{n}$, not $\frac{V(X)}{n^2}$ and not $V(X)$.
- **Writing $V(aT) = aV(T)$.** It is $a^2V(T)$.
- **Solving $\ell' = 0$ when the support depends on $\theta$.** There is no solution: look at $L$ itself, the max is $\max x_i$.
- **Forgetting the indicator in the likelihood.** $\prod \mathbb{1}_{0 < x_i \le \theta} = \mathbb{1}_{\theta \ge \max x_i}$.
- **Comparing risks of biased estimators by their variances alone.** Risk $= V + b^2$.

### In one sentence

An estimator is a formula of the sample, best when unbiased with a small risk $V + b^2$. The MLE is the parameter that makes the data most likely: solve $\ell' = 0$, or take the maximum when the support moves with $\theta$.

## Learn (beginner)

### What you will be able to do

- Compute $E(\bar X_n)$ and $V(\bar X_n)$ from $E(X)$ and $V(X)$.
- Say if an estimator is unbiased, and fix it when it is not.
- Compute a quadratic risk and choose between two estimators.
- Find a maximum likelihood estimator in four steps.
- Find the density of $\max(X_1, \dots, X_n)$ and its mean.

### Step 0: the maths you need here

- $E(aX + b) = aE(X) + b$ and $V(aX + b) = a^2 V(X)$.
- For independent variables, $E(X_1 + \dots + X_n) = $ sum of the means and $V(X_1 + \dots + X_n) = $ sum of the variances.
- $\ln(a_1 \cdots a_n) = \ln a_1 + \dots + \ln a_n$, and $\ln(a^k) = k\ln a$.
- $(\ln p)' = \frac{1}{p}$ and $(\ln(1-p))' = -\frac{1}{1-p}$.
- $\int_0^\theta x^a\,dx = \frac{\theta^{a+1}}{a+1}$, even when $a = \frac{1}{2}$ or $a = \frac{3n}{2}$.

<details><summary>Try it: V(X) = 4. What is V(5X/3)?</summary>

$\left(\frac{5}{3}\right)^2 \times 4 = \frac{25}{9} \times 4 = \frac{100}{9}$. The factor comes out squared.

</details>

### Step 1: guessing a parameter from data

A factory makes screws. The probability $p$ that a screw is faulty is unknown. You test $n$ screws: $X_i = 1$ if screw $i$ is faulty, 0 if not. The natural guess for $p$ is the share of faulty ones, $\bar X_n = \frac{X_1 + \dots + X_n}{n}$.

Vocabulary:

- The **sample** $X_1, \dots, X_n$: $n$ independent copies of $X$.
- An **estimator**: a formula that uses only the sample. $\bar X_n$ is one; $\max(X_1, \dots, X_n)$ is another.
- An estimator is **random**: another batch of screws gives another value.

<details><summary>Try it: 10 screws, 3 faulty. What does X̄₁₀ give?</summary>

$\frac{3}{10} = 0.3$. That is the estimate of $p$ for this batch.

</details>

### Step 2: the average of the sample

Recipe "$E(\bar X_n)$ and $V(\bar X_n)$":

1. Find $E(X)$ and $V(X)$ (from the law).
2. $E(\bar X_n) = \frac{1}{n}\big(E(X_1) + \dots + E(X_n)\big) = \frac{1}{n} \cdot n\,E(X) = E(X)$.
3. $V(\bar X_n) = \frac{1}{n^2}\big(V(X_1) + \dots + V(X_n)\big) = \frac{1}{n^2} \cdot n\,V(X) = \frac{V(X)}{n}$.

The $\frac{1}{n}$ comes out **squared** in the variance, which is why one $n$ stays.

**Série 5, exercise 0.1.** We will find $E(X) = \frac{3}{5}\theta$ and $V(X) = \frac{12}{175}\theta^2$ (Step 7). So $E(\bar X_n) = \frac{3}{5}\theta$ and $V(\bar X_n) = \frac{12\theta^2}{175 n}$.

<details><summary>Try it: Série 5, exercise 0.2. X ~ B(p). Give E(X̄ₙ) and V(X̄ₙ).</summary>

$E(X) = p$ and $V(X) = p(1-p)$. So $E(\bar X_n) = p$ and $V(\bar X_n) = \frac{p(1-p)}{n}$.

</details>

### Step 3: bias, and how to remove it

An estimator $T$ of $\theta$ aims well when, on average, it hits $\theta$: $E(T) = \theta$. We say **unbiased** (sans biais). Otherwise, the **bias** is $b(T) = E(T) - \theta$.

Picture a dart player. Unbiased means the darts are centred on the bullseye. The variance says how spread out they are.

Recipe "make it unbiased":

1. Compute $E(T)$. You get something like $a\theta$, with $a$ a known number.
2. Divide: $T' = \frac{T}{a}$. Then $E(T') = \frac{a\theta}{a} = \theta$.

**Série 5, exercise 0.1, question 4.** $E(\bar X_n) = \frac{3}{5}\theta$, so $a = \frac{3}{5}$ and $T_n = \frac{5}{3}\bar X_n$ is unbiased.

<details><summary>Try it: E(T) = 3n/(3n+2) · θ. Which multiple of T is unbiased?</summary>

$\frac{3n+2}{3n}T$. Its mean is $\frac{3n+2}{3n} \cdot \frac{3n}{3n+2}\theta = \theta$.

</details>

### Step 4: the quadratic risk

The **quadratic risk** measures how far $T$ falls from $\theta$, on average, in squared distance:

$$
R(T) = E\big[(T - \theta)^2\big] = V(T) + b(T)^2.
$$

For an unbiased $T$, $b = 0$, so the risk is just $V(T)$.

**Série 5, exercise 0.1.** $T_n = \frac{5}{3}\bar X_n$ is unbiased, so

$$
\begin{aligned}
R(T_n) &= V(T_n) \\
&= \left(\frac{5}{3}\right)^2 V(\bar X_n) \\
&= \frac{25}{9} \cdot \frac{12\theta^2}{175\,n} \\
&= \frac{300\,\theta^2}{1575\,n} \\
&= \frac{4\theta^2}{21\,n}.
\end{aligned}
$$

To simplify $\frac{300}{1575}$: both divide by 75, giving $\frac{4}{21}$.

<details><summary>Try it: two unbiased estimators have variances 4θ²/(21n) and 4θ²/(3n(3n+4)). Which is better for n = 5?</summary>

$\frac{4}{105} \approx 0.038$ against $\frac{4}{15 \times 19} = \frac{4}{285} \approx 0.014$. The second has the smaller risk: choose it.

</details>

### Step 5: maximum likelihood, the idea

Suppose you flipped a coin 10 times and saw 7 heads. Which $p$ makes "7 heads out of 10" most likely? $p = 0.1$ makes it very unlikely. $p = 0.7$ makes it quite likely. The **maximum likelihood estimator** picks the $p$ that makes what you saw most likely.

The **likelihood** $L(\theta)$ is the chance of the data, with the data fixed and $\theta$ moving. For independent data it is a product:

$$
L(\theta) = f_\theta(x_1) \times f_\theta(x_2) \times \dots \times f_\theta(x_n).
$$

Products are hard to differentiate. $\ln$ turns them into sums, and it keeps the same maximum. So we work with $\ell(\theta) = \ln L(\theta)$.

Recipe "MLE in 4 steps":

1. Write $L(\theta) = \prod_{i=1}^n f_\theta(x_i)$, keeping the indicators.
2. If the indicators involve $\theta$, look at them first (Step 7). Otherwise take $\ell = \ln L$.
3. Differentiate in $\theta$ and solve $\ell'(\theta) = 0$.
4. Check it is a maximum ($\ell'' < 0$, or $\ell'$ goes from $+$ to $-$). Write the answer with capital letters $X_i$.

<details><summary>Try it: why can we maximise ln L instead of L?</summary>

$\ln$ is increasing: if $L(a) > L(b)$ then $\ln L(a) > \ln L(b)$. So both reach their maximum at the same $\theta$.

</details>

### Step 6: the MLE for Bernoulli, every line

**Série 5, exercise 0.2.** $X$ takes 1 with chance $p$ and 0 with chance $1 - p$.

1. One formula for both values: $P(X = x) = p^x(1-p)^{1-x}$. Check: $x = 1$ gives $p$, $x = 0$ gives $1 - p$.
2. $L(p) = \prod_{i=1}^n p^{x_i}(1-p)^{1-x_i} = p^{x_1 + \dots + x_n}(1-p)^{n - (x_1 + \dots + x_n)}$. Call $s = x_1 + \dots + x_n$: $L(p) = p^s(1-p)^{n-s}$.
3. $\ell(p) = s\ln p + (n-s)\ln(1-p)$.
4. $\ell'(p) = \frac{s}{p} - \frac{n-s}{1-p}$.
5. $\ell'(p) = 0$: multiply by $p(1-p)$: $s(1-p) - (n-s)p = 0$, so $s - sp - np + sp = 0$, so $s = np$, so $p = \frac{s}{n}$.
6. $\ell''(p) = -\frac{s}{p^2} - \frac{n-s}{(1-p)^2} < 0$: a maximum.
7. So $\hat p_n = \frac{X_1 + \dots + X_n}{n} = \bar X_n$.

Then $E(\hat p_n) = p$: the MLE is unbiased, and $V(\hat p_n) = \frac{p(1-p)}{n}$.

Question 5: $n\hat p_n = X_1 + \dots + X_n$ counts the successes in $n$ independent trials, so it follows $\mathcal{B}(n, p)$. Hence $P(\hat p_n = \frac{k}{n}) = P(n\hat p_n = k) = \binom{n}{k}p^k(1-p)^{n-k}$.

<details><summary>Try it: 10 screws, 3 faulty. What is the MLE of p?</summary>

$\hat p = \frac{3}{10}$. The share you saw.

</details>

### Step 7: when the support moves with θ

**Série 5, exercise 0.1.** $F_\theta(x) = \left(\frac{x}{\theta}\right)^{3/2}$ on $]0, \theta]$.

**The density (question 1).** Differentiate $F$: $\left(\frac{x^{3/2}}{\theta^{3/2}}\right)' = \frac{1}{\theta^{3/2}} \cdot \frac{3}{2}x^{1/2} = \frac{3}{2}\theta^{-3/2}\sqrt{x}$ on $]0, \theta]$, and 0 elsewhere.

**The moments (question 2).**

- $E(X) = \int_0^\theta x \cdot \frac{3}{2}\theta^{-3/2}x^{1/2}\,dx = \frac{3}{2}\theta^{-3/2}\int_0^\theta x^{3/2}\,dx = \frac{3}{2}\theta^{-3/2} \cdot \frac{\theta^{5/2}}{5/2} = \frac{3}{2} \cdot \frac{2}{5}\theta = \frac{3}{5}\theta$.
- $E(X^2) = \frac{3}{2}\theta^{-3/2}\int_0^\theta x^{5/2}\,dx = \frac{3}{2}\theta^{-3/2} \cdot \frac{\theta^{7/2}}{7/2} = \frac{3}{7}\theta^2$.
- $V(X) = \frac{3}{7}\theta^2 - \frac{9}{25}\theta^2 = \frac{75 - 63}{175}\theta^2 = \frac{12}{175}\theta^2$.

**The likelihood (question 5).** Each factor is $\frac{3}{2}\theta^{-3/2}\sqrt{x_i}\,\mathbb{1}_{0 < x_i \le \theta}$. All $n$ indicators are 1 exactly when every $x_i \le \theta$, that is when $\theta \ge \max x_i$. So

$$
L(\theta) = \left(\tfrac{3}{2}\right)^n \sqrt{x_1 \cdots x_n}\;\theta^{-3n/2}\;\mathbb{1}_{\theta \ge \max x_i}.
$$

Now read it like a graph:

- For $\theta < \max x_i$: $L(\theta) = 0$. Impossible: some data point would be above $\theta$.
- For $\theta \ge \max x_i$: $L(\theta)$ is a constant times $\theta^{-3n/2}$, which **decreases** as $\theta$ grows.

So the largest value is right at the jump: $\hat\theta_n = \max(X_1, \dots, X_n)$. Solving $\ell'(\theta) = 0$ fails here: $-\frac{3n}{2\theta} = 0$ has no solution.

<details><summary>Try it: data 0.4, 1.7, 1.1. What is the MLE of θ?</summary>

$\max = 1.7$. Any $\theta < 1.7$ is impossible, and above 1.7 the likelihood only goes down.

</details>

### Step 8: the law of the maximum

$\max(X_1, \dots, X_n) \le t$ means **every** $X_i \le t$. By independence:

$$
\begin{aligned}
F_{\hat\theta_n}(t) &= F(t)^n \\
&= \left(\frac{t}{\theta}\right)^{3n/2} \text{ on } [0, \theta].
\end{aligned}
$$

Differentiate (question 6): $f_{\hat\theta_n}(t) = \frac{3n}{2}\,\frac{t^{3n/2 - 1}}{\theta^{3n/2}}$ on $[0, \theta]$, and 0 elsewhere.

Moments (question 7), with the power rule:

- $E(\hat\theta_n) = \frac{3n}{2\theta^{3n/2}}\int_0^\theta t^{3n/2}\,dt = \frac{3n}{2\theta^{3n/2}} \cdot \frac{\theta^{3n/2+1}}{3n/2 + 1} = \frac{3n/2}{(3n+2)/2}\theta = \frac{3n}{3n+2}\theta$.
- $E(\hat\theta_n^2) = \frac{3n/2}{3n/2 + 2}\theta^2 = \frac{3n}{3n+4}\theta^2$.
- $V(\hat\theta_n) = \frac{3n}{3n+4}\theta^2 - \frac{9n^2}{(3n+2)^2}\theta^2 = \frac{12n}{(3n+4)(3n+2)^2}\theta^2$.

The last line: put on the common denominator. The top is $3n(3n+2)^2 - 9n^2(3n+4) = 27n^3 + 36n^2 + 12n - 27n^3 - 36n^2 = 12n$.

$E(\hat\theta_n) < \theta$: the maximum is biased low (it never exceeds $\theta$). Fix it (Step 3): $T'_n = \frac{3n+2}{3n}\hat\theta_n$ is unbiased.

**Question 8.** $V(T'_n) = \left(\frac{3n+2}{3n}\right)^2 \cdot \frac{12n\,\theta^2}{(3n+4)(3n+2)^2} = \frac{12n\,\theta^2}{9n^2(3n+4)} = \frac{4\,\theta^2}{3n(3n+4)}$.

**Which one?** Both are unbiased, so compare variances: $\frac{4}{3n(3n+4)}$ against $\frac{4}{21n}$. The first is smaller exactly when $3(3n+4) > 21$, that is $3n + 4 > 7$, that is $n > 1$. So $T'_n$ wins for every $n \ge 2$ (equal at $n = 1$). Choose $T'_n$.

<details><summary>Try it: why does max(Xᵢ) ≤ t give a product of probabilities?</summary>

The max is below $t$ only if each $X_i$ is below $t$. These $n$ events are independent, so the chance is $P(X_1 \le t) \times \dots \times P(X_n \le t) = F(t)^n$.

</details>

### Exam recipe: is it unbiased, and what is its risk?

1. Write $T$ with the sample ($\bar X_n$, $\max$, a multiple).
2. $E(T)$: linearity for a mean; the density of the max for a max.
3. $E(T) = \theta$? Unbiased. Otherwise bias $= E(T) - \theta$, and divide by the factor to fix it.
4. $V(T)$: pull out constants **squared**; $V(\bar X_n) = \frac{V(X)}{n}$.
5. Risk $= V(T) + b^2$. Choose the smallest risk.

### Exam recipe: the MLE

1. $L(\theta) = \prod f_\theta(x_i)$ with the indicators.
2. Indicators depend on $\theta$? Then $L = 0$ below $\max x_i$ and decreasing above: $\hat\theta = \max X_i$.
3. Otherwise $\ell = \ln L$, a sum. Differentiate, set to 0, solve.
4. Check the sign of $\ell''$. Replace $x_i$ by $X_i$.

### Exam-style exercise, solved slowly

**Exercise.** $X \sim \mathcal{E}(\lambda)$ with $\lambda > 0$ unknown, sample $X_1, \dots, X_n$. (1) Find the MLE of $\lambda$. (2) Is $\bar X_n$ an unbiased estimator of $\frac{1}{\lambda}$? Give its risk.

**Question 1.**

1. $f_\lambda(x) = \lambda e^{-\lambda x}$ for $x > 0$. The indicator $x > 0$ does not involve $\lambda$.
2. $L(\lambda) = \lambda^n e^{-\lambda(x_1 + \dots + x_n)}$, so with $s = \sum x_i$: $\ell(\lambda) = n\ln\lambda - \lambda s$.
3. $\ell'(\lambda) = \frac{n}{\lambda} - s = 0 \iff \lambda = \frac{n}{s}$.
4. $\ell''(\lambda) = -\frac{n}{\lambda^2} < 0$: a maximum. So $\hat\lambda_n = \frac{n}{X_1 + \dots + X_n} = \frac{1}{\bar X_n}$.

**Question 2.** $E(\bar X_n) = E(X) = \frac{1}{\lambda}$: unbiased for $\frac{1}{\lambda}$. Its risk is its variance: $\frac{V(X)}{n} = \frac{1}{n\lambda^2}$.

### Remember this

- $E(\bar X_n) = E(X)$, $V(\bar X_n) = \frac{V(X)}{n}$.
- Unbiased: $E(T) = \theta$. If $E(T) = a\theta$, use $\frac{T}{a}$.
- Risk $= V(T) + b(T)^2$; for unbiased estimators compare variances.
- MLE: $L = \prod f(x_i)$, $\ell = \ln L$, $\ell' = 0$, check $\ell'' < 0$.
- Support $[0, \theta]$: the MLE is $\max X_i$; its law is $F(t)^n$.

## Key points

- An estimator is a statistic of the sample $X_1, \dots, X_n$ (i.i.d.); it is random.
- $E(\bar X_n) = m$ and $V(\bar X_n) = \frac{\sigma^2}{n}$.
- Bias $b = E(T) - \theta$; unbiased when $b = 0$; $E(T) = a\theta \Rightarrow \frac{T}{a}$ is unbiased.
- Quadratic risk $R(T) = E[(T-\theta)^2] = V(T) + b^2$.
- MLE: maximise $L(\theta) = \prod f_\theta(x_i)$, usually through $\ell = \ln L$ and $\ell' = 0$.
- When the support is $[0,\theta]$, the MLE is $\max X_i$; $F_{\max}(t) = F(t)^n$.
- Bernoulli: $\hat p_n = \bar X_n$, unbiased, $V = \frac{p(1-p)}{n}$; $\frac{n}{n-1}\bar X_n(1 - \bar X_n)$ is unbiased for $p(1-p)$.

## Cards

Q: $E(\bar X_n)$ and $V(\bar X_n)$ for an i.i.d. sample?
A: $E(X)$ and $\frac{V(X)}{n}$

Q: When is an estimator $T$ of $\theta$ unbiased?
A: When $E(T) = \theta$

Q: Quadratic risk of $T$?
A: $E[(T - \theta)^2] = V(T) + (E(T) - \theta)^2$

Q: $E(T) = a\theta$ with $a$ known. An unbiased estimator?
A: $\frac{T}{a}$

Q: The four steps of the MLE?
A: Write $L = \prod f(x_i)$; take $\ell = \ln L$; solve $\ell' = 0$; check $\ell'' < 0$

Q: MLE of $\theta$ when the density is 0 outside $[0, \theta]$ and decreasing in $\theta$?
A: $\max(X_1, \dots, X_n)$: $L = 0$ below it and decreasing above

Q: Distribution function of $\max(X_1, \dots, X_n)$?
A: $F(t)^n$

Q: MLE of $p$ for a Bernoulli sample?
A: $\hat p_n = \bar X_n$ (unbiased, variance $\frac{p(1-p)}{n}$)

## Quiz

### $V(X) = 9$ and n = 3. What is $V(\bar X_3)$?
- [ ] 9
- [x] 3
- [ ] 1
> $\frac{V(X)}{n} = \frac{9}{3}$.

### $E(T) = \frac{3}{5}\theta$. Which estimator is unbiased?
- [x] $\frac{5}{3}T$
- [ ] $\frac{3}{5}T$
- [ ] $T + \frac{2}{5}$
> Divide by the factor $\frac{3}{5}$.

### Data 2.1, 0.7, 3.4 from a density that is 0 outside $[0,\theta]$ and decreasing in θ. The MLE of θ is...
- [ ] 2.07 (the mean)
- [x] 3.4
- [ ] 0.7
> The likelihood is 0 below the maximum of the data and decreases above it.

### Two unbiased estimators: variances $\frac{4}{21n}\theta^2$ and $\frac{4}{3n(3n+4)}\theta^2$. For n ≥ 2 the better one is...
- [ ] the first
- [x] the second
- [ ] they are equal
> $3n(3n+4) > 21n$ as soon as $n \ge 2$.

## Practice

1. (Série 5, exercise 0.1, question 4) Give $T_n$ and its quadratic risk.
   <details><summary>Solution</summary>

   $T_n = \frac{5}{3}\bar X_n$, unbiased since $E(\bar X_n) = \frac{3}{5}\theta$. Risk $= V(T_n) = \frac{25}{9} \cdot \frac{12\theta^2}{175n} = \frac{4\theta^2}{21n}$.

   </details>
2. (Série 5, exercise 0.2, question 6) Show that $\bar X_n(1 - \bar X_n)$ is biased and fix it.
   <details><summary>Solution</summary>

   $E(\bar X_n^2) = V(\bar X_n) + E(\bar X_n)^2 = \frac{p(1-p)}{n} + p^2$. So $E[\bar X_n(1-\bar X_n)] = p - p^2 - \frac{p(1-p)}{n} = \frac{n-1}{n}p(1-p)$. Bias $-\frac{p(1-p)}{n}$. Unbiased: $\frac{n}{n-1}\bar X_n(1 - \bar X_n)$, for $n \ge 2$.

   </details>
3. $X$ is uniform on $[0, \theta]$. Find an unbiased estimator of $\theta$ built on $\bar X_n$, and its risk.
   <details><summary>Solution</summary>

   $E(X) = \frac{\theta}{2}$ and $V(X) = \frac{\theta^2}{12}$. $T = 2\bar X_n$ is unbiased, with risk $4 \cdot \frac{\theta^2}{12n} = \frac{\theta^2}{3n}$.

   </details>
4. Same uniform law: give the law of $M = \max X_i$ and $E(M)$.
   <details><summary>Solution</summary>

   $F_M(t) = \left(\frac{t}{\theta}\right)^n$ on $[0,\theta]$, so $f_M(t) = \frac{n t^{n-1}}{\theta^n}$. $E(M) = \frac{n}{\theta^n}\cdot\frac{\theta^{n+1}}{n+1} = \frac{n}{n+1}\theta$. So $\frac{n+1}{n}M$ is unbiased.

   </details>
5. $X$ has density $\theta x^{\theta - 1}$ on $]0, 1[$ with $\theta > 0$. Find the MLE of θ.
   <details><summary>Solution</summary>

   $\ell(\theta) = n\ln\theta + (\theta - 1)\sum \ln x_i$. $\ell'(\theta) = \frac{n}{\theta} + \sum\ln x_i = 0$ gives $\hat\theta = -\frac{n}{\sum \ln X_i}$ (positive, since each $\ln X_i < 0$). $\ell'' = -\frac{n}{\theta^2} < 0$.

   </details>
