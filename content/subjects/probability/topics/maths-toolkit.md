---
id: maths-toolkit
title: The maths you need first
lang: en
minutes: 45
tags: [prerequisites, integrals, sums]
prereqs: []
---

## Learn

Almost every exam question in this course ends with an integral, a sum or a derivative. The probability idea is often one line. The marks are lost in the algebra after it.

This lesson collects the small set of calculus tools the course uses, each with one worked line. Come back to it whenever a lesson says "integrate" or "differentiate" and you are not sure how.

### Powers and fractions

- $x^a \cdot x^b = x^{a+b}$, $\frac{x^a}{x^b} = x^{a-b}$, $(x^a)^b = x^{ab}$.
- $\sqrt{x} = x^{1/2}$, $\frac{1}{x^2} = x^{-2}$, $x^{3/2} = x\sqrt{x}$.
- $e^a e^b = e^{a+b}$, $e^{-a} = \frac{1}{e^a}$, $\ln(e^a) = a$, $e^{\ln a} = a$, $\ln(ab) = \ln a + \ln b$.

### Primitives you will use

| Function | A primitive | Check by differentiating |
| --- | --- | --- |
| $x^n$ ($n \ne -1$) | $\frac{x^{n+1}}{n+1}$ | $(n+1)\frac{x^n}{n+1} = x^n$ |
| $\frac{1}{x}$ ($x > 0$) | $\ln x$ | $\frac{1}{x}$ |
| $e^{ax}$ ($a \ne 0$) | $\frac{1}{a}e^{ax}$ | $a \cdot \frac{1}{a}e^{ax}$ |
| $e^{-\lambda x}$ | $-\frac{1}{\lambda}e^{-\lambda x}$ | $e^{-\lambda x}$ |
| $\sqrt{x} = x^{1/2}$ | $\frac{2}{3}x^{3/2}$ | $x^{1/2}$ |

A constant comes out of the integral: $\int_a^b c\,g(x)\,dx = c\int_a^b g(x)\,dx$.

### The definite integral

$\int_a^b g(x)\,dx = \big[G(x)\big]_a^b = G(b) - G(a)$, where $G$ is a primitive of $g$. Example: $\int_0^3 x^2\,dx = \left[\frac{x^3}{3}\right]_0^3 = \frac{27}{3} - 0 = 9$.

Towards infinity, the bracket uses a limit: $\int_0^{+\infty} e^{-x}\,dx = \left[-e^{-x}\right]_0^{+\infty} = 0 - (-1) = 1$, because $e^{-x} \to 0$.

### Integration by parts

$$
\int_a^b u(x)\,v'(x)\,dx = \big[u(x)v(x)\big]_a^b - \int_a^b u'(x)\,v(x)\,dx
$$

Pick $u = $ the power of $x$ (it gets simpler when differentiated) and $v' = $ the exponential. That is how the course computes $\int_0^{+\infty} x\,e^{-\lambda x}\,dx = \frac{1}{\lambda^2}$. Repeating it gives the formula to learn:

$$
\int_0^{+\infty} t^n e^{-t}\,dt = n! \qquad (0! = 1,\ 1! = 1,\ 2! = 2,\ 3! = 6)
$$

### Change of variable

To compute $\int g(x)\,dx$, set $y = $ something in $x$, write $x$ and $dx$ with $y$, and change the bounds. The normal law uses $y = \frac{x - m}{\sigma}$, so $x = \sigma y + m$ and $dx = \sigma\,dy$.

### Derivatives

- $(x^n)' = n x^{n-1}$, $(e^{ax})' = a e^{ax}$, $(\ln x)' = \frac{1}{x}$.
- Chain rule: $\big(F(g(t))\big)' = g'(t)\,F'(g(t))$. Example: $\big(F(t^2)\big)' = 2t\,F'(t^2)$.
- A maximum of a smooth function is where the derivative is 0 and changes sign from $+$ to $-$.

### Indicator function

$\mathbb{1}_A(x) = 1$ if $x \in A$ and $0$ otherwise. So $f(x) = \frac{2x}{\theta^2}\mathbb{1}_{[0,\theta]}(x)$ means "$\frac{2x}{\theta^2}$ on $[0, \theta]$, and 0 everywhere else". You only integrate where the indicator is 1.

### Sums

- $\sum_{i=1}^n c = nc$ and $\sum_{i=1}^n (a_i + b_i) = \sum a_i + \sum b_i$.
- $1 + 2 + \dots + m = \frac{m(m+1)}{2}$.
- Geometric: for $|q| < 1$, $\sum_{k=0}^{+\infty} q^k = \frac{1}{1-q}$.

### Double integrals

$\iint_D g(x,y)\,dx\,dy$: draw $D$, choose the outer variable, read its bounds, then read the inner bounds as functions of it. For the triangle $0 \le y \le x \le 1$: $x$ goes from 0 to 1, and for a fixed $x$, $y$ goes from 0 to $x$.

<details><summary>Check yourself: compute $\int_0^2 3x^2\,dx$.</summary>

$3\left[\frac{x^3}{3}\right]_0^2 = 3\left(\frac{8}{3} - 0\right) = 8$.

</details>

### Worked example: one integral with every tool

**Task.** Compute $\int_0^{+\infty} x\,e^{-2x}\,dx$.

**Step 1.** By parts: $u = x$, $v' = e^{-2x}$. So $u' = 1$ and $v = -\frac{1}{2}e^{-2x}$.

**Step 2.** $\int_0^{+\infty} x e^{-2x}\,dx = \left[-\frac{x}{2}e^{-2x}\right]_0^{+\infty} + \frac{1}{2}\int_0^{+\infty} e^{-2x}\,dx$.

**Step 3.** The bracket is $0 - 0 = 0$ (an exponential beats any power). The last integral is $\left[-\frac{1}{2}e^{-2x}\right]_0^{+\infty} = \frac{1}{2}$.

**Step 4.** Total: $0 + \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$.

**Check the result.** The general formula $\int_0^{+\infty} x e^{-\lambda x}\,dx = \frac{1}{\lambda^2}$ with $\lambda = 2$ gives $\frac{1}{4}$.

### Common mistakes

- **Forgetting the $-0$ part of the bracket.** $[G]_a^b = G(b) - G(a)$; with $a = 1$, $G(1)$ is rarely 0.
- **Losing the minus sign of $e^{-\lambda x}$.** Its primitive is $-\frac{1}{\lambda}e^{-\lambda x}$, with a minus.
- **Integrating over $\mathbb{R}$ when $f$ is 0 outside an interval.** Cut the integral to where the indicator is 1.
- **Forgetting the chain rule.** The derivative of $F(t^2)$ is $2t\,F'(t^2)$, not $F'(t^2)$.
- **Writing $\sqrt{x}^3$ as $x^{3}$.** It is $x^{3/2}$.

### In one sentence

Primitives of $x^n$ and $e^{-\lambda x}$, the bracket $G(b) - G(a)$, parts with $u = x^n$ and the chain rule cover nearly every calculation of the exam.

## Learn (beginner)

### What you will be able to do

- Compute an integral like $\int_0^3 c\,x^2\,dx$ line by line, with the bracket.
- Integrate an exponential, even up to $+\infty$.
- Do an integration by parts to get a mean such as $\int_0^{+\infty} x e^{-x}\,dx$.
- Differentiate $F(t^2)$ or $\ln$ of a product, as the exams ask.
- Read an indicator $\mathbb{1}_{[0,\theta]}$ and set up a double integral on a triangle.

### Step 1: powers are just counting

$x^3$ means $x \cdot x \cdot x$. Multiplying adds the counts: $x^2 \cdot x^3 = x^5$. Dividing subtracts them: $\frac{x^5}{x^2} = x^3$.

Two notations hide powers. A square root is the power one half: $\sqrt{x} = x^{1/2}$. A fraction is a negative power: $\frac{1}{x^2} = x^{-2}$.

So $x \cdot \sqrt{x} = x^1 \cdot x^{1/2} = x^{3/2}$. You will meet exactly this in Série 5.

<details><summary>Try it: write $\frac{\sqrt{x}}{x^2}$ as one power of x.</summary>

$\frac{x^{1/2}}{x^2} = x^{1/2 - 2} = x^{-3/2}$. Subtract the counts: $\frac{1}{2} - 2 = -\frac{3}{2}$.

</details>

### Step 2: the exponential and the logarithm

$e \approx 2.718$ is a number. $e^x$ grows very fast, and $e^{-x}$ shrinks very fast to 0. The rules are the power rules: $e^a e^b = e^{a+b}$ and $e^{-a} = \frac{1}{e^a}$.

$\ln$ undoes $e$: $\ln(e^a) = a$ and $e^{\ln a} = a$. It also turns a product into a sum: $\ln(ab) = \ln a + \ln b$, and $\ln(a^n) = n \ln a$. That last rule is why statisticians take the log of a likelihood.

<details><summary>Try it: simplify $\frac{e^{-1}}{e^{-4}}$.</summary>

$e^{-1 - (-4)} = e^{3} \approx 20.1$.

</details>

### Step 3: what an integral is

$\int_a^b g(x)\,dx$ is the **area** under the curve of $g$, between $x = a$ and $x = b$. In probability, areas are chances, so this is the main tool.

To compute it, you need a **primitive** $G$ of $g$: a function whose derivative is $g$. Then

$$
\int_a^b g(x)\,dx = \big[G(x)\big]_a^b = G(b) - G(a).
$$

The bracket is only notation. It says "put $b$ in $G$, put $a$ in $G$, subtract".

<details><summary>Try it: why is the area of $g(x) = 1$ between 0 and 3 equal to 3?</summary>

It is a rectangle of width 3 and height 1. With the formula: a primitive of 1 is $x$, so $[x]_0^3 = 3 - 0 = 3$.

</details>

### Step 4: the primitive of a power

Rule: add 1 to the power, then divide by the new power.

$$
\int x^n\,dx \to \frac{x^{n+1}}{n+1}
$$

Line by line, for $\int_0^3 x^2\,dx$:

1. The power is 2. Add 1: 3. Divide by 3: the primitive is $\frac{x^3}{3}$.
2. Put in the top bound: $\frac{3^3}{3} = \frac{27}{3} = 9$.
3. Put in the bottom bound: $\frac{0^3}{3} = 0$.
4. Subtract: $9 - 0 = 9$.

It also works for roots: $\int x^{1/2}\,dx \to \frac{x^{3/2}}{3/2} = \frac{2}{3}x^{3/2}$.

A constant in front just waits outside: $\int_0^3 c\,x^2\,dx = c \times 9 = 9c$.

<details><summary>Try it: compute $\int_0^\theta \frac{2x}{\theta^2}\,dx$ (Série 3, exercise 1).</summary>

$\frac{2}{\theta^2}$ waits outside. A primitive of $x$ is $\frac{x^2}{2}$. So $\frac{2}{\theta^2}\left[\frac{x^2}{2}\right]_0^\theta = \frac{2}{\theta^2} \cdot \frac{\theta^2}{2} = 1$. It is a density.

</details>

### Step 5: the primitive of an exponential

$e^{ax}$ has the primitive $\frac{1}{a}e^{ax}$. With a minus sign: $e^{-\lambda x}$ has the primitive $-\frac{1}{\lambda}e^{-\lambda x}$.

Check it by differentiating: the derivative of $-\frac{1}{\lambda}e^{-\lambda x}$ is $-\frac{1}{\lambda} \cdot (-\lambda) e^{-\lambda x} = e^{-\lambda x}$. Good.

Up to infinity you put the limit in the bracket. Since $e^{-\lambda x} \to 0$:

$$
\int_0^{+\infty} \lambda e^{-\lambda x}\,dx = \lambda\left[-\frac{1}{\lambda}e^{-\lambda x}\right]_0^{+\infty} = \lambda\left(0 - \left(-\frac{1}{\lambda}\right)\right) = 1.
$$

That is why the exponential law is a density.

<details><summary>Try it: compute $\int_0^2 e^{-x}\,dx$.</summary>

$\left[-e^{-x}\right]_0^2 = -e^{-2} - (-e^{0}) = 1 - e^{-2} \approx 0.8647$. That is $P(X \le 2)$ for $X \sim \mathcal{E}(1)$ (Série 3, exercise 10).

</details>

### Step 6: integration by parts

When the integral is a power **times** an exponential, like $x e^{-x}$, no single rule works. You use

$$
\int_a^b u\,v' = \big[u\,v\big]_a^b - \int_a^b u'\,v.
$$

Recipe, as the teacher writes it on the board:

1. Choose $u = $ the power of $x$ and $v' = $ the exponential.
2. Write $u'$ (differentiate $u$) and $v$ (a primitive of $v'$).
3. Write the formula: bracket minus the new integral.
4. The bracket at $+\infty$ is 0: the exponential wins.
5. The new integral is easier: the power went down by one.

Example: $\int_0^{+\infty} t\,e^{-t}\,dt$.

1. $u = t$, $v' = e^{-t}$.
2. $u' = 1$, $v = -e^{-t}$.
3. $\big[-t e^{-t}\big]_0^{+\infty} - \int_0^{+\infty} 1 \cdot (-e^{-t})\,dt = \big[-t e^{-t}\big]_0^{+\infty} + \int_0^{+\infty} e^{-t}\,dt$.
4. The bracket is $0 - 0 = 0$.
5. $\int_0^{+\infty} e^{-t}\,dt = 1$. So the answer is 1.

Doing this again and again gives a shortcut you may quote: $\int_0^{+\infty} t^n e^{-t}\,dt = n!$. So $\int_0^\infty t^2 e^{-t}dt = 2$ and $\int_0^\infty t^3 e^{-t}dt = 6$.

<details><summary>Try it: with the shortcut, compute $\int_0^{+\infty} t^2 e^{-t}\,dt$ and $\int_0^{+\infty} t^3 e^{-t}\,dt$.</summary>

$2! = 2$ and $3! = 3 \times 2 \times 1 = 6$. These are $E(Y)$ and $E(Y^2)$ in Série 3, exercise 2.

</details>

### Step 7: derivatives and the chain rule

You differentiate in two places: to go from $F$ to the density ($f = F'$), and to find a maximum in Série 5.

- $(x^n)' = n\,x^{n-1}$. Example: $(x^{3/2})' = \frac{3}{2}x^{1/2}$.
- $(e^{ax})' = a\,e^{ax}$ and $(\ln x)' = \frac{1}{x}$.
- **Chain rule**: if the inside is not just $t$, multiply by the derivative of the inside. $\big(F(t^2)\big)' = 2t \cdot F'(t^2)$ and $\big(F(\ln y)\big)' = \frac{1}{y}F'(\ln y)$.

A maximum is where the derivative is 0, positive before and negative after.

<details><summary>Try it: differentiate $\ell(p) = 3\ln p + 7\ln(1-p)$ and find where it is 0.</summary>

$\ell'(p) = \frac{3}{p} - \frac{7}{1-p}$ (chain rule: the inside $1 - p$ has derivative $-1$). It is 0 when $3(1-p) = 7p$, so $p = \frac{3}{10}$.

</details>

### Step 8: change of variable

Sometimes you rename the variable to get a known integral. The normal law always uses $y = \frac{x - m}{\sigma}$.

1. Write $x$ with $y$: $x = \sigma y + m$.
2. Write $dx$ with $dy$: $dx = \sigma\,dy$.
3. Change the bounds: if $x$ goes to $\pm\infty$, so does $y$.

You need this to see why $\frac{X - m}{\sigma}$ follows $\mathcal{N}(0, 1)$. In exams you mostly just use the result.

<details><summary>Try it: with $y = \frac{x-13}{3}$, which y matches x = 15?</summary>

$y = \frac{15 - 13}{3} = \frac{2}{3} \approx 0.67$. That is the number you look up in the table for the director of Série 3, exercise 8.

</details>

### Step 9: the indicator function

$\mathbb{1}_A(x)$ is a switch: it is 1 when $x$ is in $A$, and 0 otherwise. The sheets write densities with it, like $f(t) = c\,t\,e^{-t}\,\mathbb{1}_{]0,+\infty[}(t)$.

Read it as: "$c\,t\,e^{-t}$ when $t > 0$, and 0 when $t \le 0$". Then you only integrate from 0 to $+\infty$.

<details><summary>Try it: what is $\mathbb{1}_{[0,\theta]}(x)$ for $x = 2\theta$?</summary>

0, because $2\theta$ is not in $[0, \theta]$. So $f(2\theta) = 0$: $X$ never goes above $\theta$.

</details>

### Step 10: sums

$\sum_{i=1}^n a_i$ means $a_1 + a_2 + \dots + a_n$. Three facts cover the course:

- A constant added $n$ times: $\sum_{i=1}^n c = n c$.
- $1 + 2 + \dots + m = \frac{m(m+1)}{2}$. Série 4, exercise 0.3 counts its points with it.
- Geometric series: $1 + q + q^2 + \dots = \frac{1}{1-q}$ when $-1 < q < 1$.

<details><summary>Try it: compute $1 + 2 + \dots + 9$.</summary>

$\frac{9 \times 10}{2} = 45$.

</details>

### Step 11: a double integral on a triangle

A pair $(X, Y)$ has a density $f(x, y)$, and chances are **volumes**: $\iint_D f(x,y)\,dx\,dy$.

Recipe:

1. Draw the region $D$.
2. Pick the outer variable, say $x$, and read its range on the drawing.
3. Fix one $x$: draw the vertical line, and read where $y$ enters and leaves $D$.
4. Integrate in $y$ first (treat $x$ as a number), then in $x$.

<figure class="fig">
<svg viewBox="0 0 240 200" role="img" aria-label="The triangle where y is between 0 and x, and x is between 0 and 1">
<polygon class="f-a" points="40,170 200,170 200,10"/>
<path class="f-line" d="M30,170 H220 M40,180 V0"/>
<path class="f-line-r" d="M140,170 V70"/>
<text class="f-s" x="40" y="190">0</text>
<text class="f-s" x="200" y="190">1</text>
<text class="f-s" x="215" y="165">x</text>
<text class="f-s" x="28" y="15">y</text>
<text class="f-m f-halo" x="96" y="80">y = x</text>
<text class="f-xs f-halo" x="140" y="190">fixed x</text>
<text class="f-xs f-halo" x="172" y="120">y: 0 to x</text>
</svg>
</figure>
<p class="caption">For a fixed x, the red line shows y going from 0 up to x.</p>

Example: the area of that triangle is $\int_0^1 \left(\int_0^x 1\,dy\right) dx = \int_0^1 x\,dx = \frac{1}{2}$.

<details><summary>Try it: on the same triangle, set up the integral with y outside.</summary>

$y$ goes from 0 to 1. For a fixed $y$, $x$ goes from $y$ to 1. So $\int_0^1 \left(\int_y^1 1\,dx\right) dy = \int_0^1 (1 - y)\,dy = \frac{1}{2}$. Same area.

</details>

### Exam recipe: any definite integral

1. Keep only the interval where the function is not 0 (read the indicator).
2. Pull constants out.
3. Power of $x$ alone: add 1, divide. Exponential alone: divide by the factor in front of $x$. Power times exponential: by parts, or $n!$.
4. Write the bracket, put in the top bound, then the bottom bound, and subtract.
5. Up to $+\infty$: $e^{-\lambda x}$ and $x^n e^{-\lambda x}$ go to 0.

### Exam recipe: a derivative of $F$

1. Write $F$ piece by piece, on each interval.
2. Differentiate each piece: power rule, exponential rule.
3. If the inside is not plain $t$ ($t^2$, $\ln y$, $\sqrt y$), multiply by its derivative.
4. Write the result with its interval, and "0 elsewhere".

### Exam-style exercise, solved slowly

**Exercise.** Compute (1) $\int_0^3 (9x - 3x^2)\,dx$, (2) $\int_0^{+\infty} t^2 e^{-t}\,dt$, (3) the derivative of $G(t) = 1 - e^{-t^2}$.

**Question 1.** Split the sum: $9\int_0^3 x\,dx - 3\int_0^3 x^2\,dx$.

- $\int_0^3 x\,dx = \left[\frac{x^2}{2}\right]_0^3 = \frac{9}{2}$.
- $\int_0^3 x^2\,dx = \left[\frac{x^3}{3}\right]_0^3 = 9$.
- So $9 \cdot \frac{9}{2} - 3 \cdot 9 = \frac{81}{2} - 27 = \frac{81 - 54}{2} = \frac{27}{2}$.

That is the integral of Série 3, exercise 9: $a \cdot \frac{27}{2} = 1$ gives $a = \frac{2}{27}$.

**Question 2.** It is $n!$ with $n = 2$: the answer is 2. By parts: $u = t^2$, $v' = e^{-t}$, so $u' = 2t$, $v = -e^{-t}$. The bracket $[-t^2 e^{-t}]_0^{+\infty}$ is 0. What remains is $2\int_0^{+\infty} t e^{-t}\,dt = 2 \times 1 = 2$.

**Question 3.** The derivative of the constant 1 is 0. For $-e^{-t^2}$, the inside is $-t^2$ with derivative $-2t$. So $G'(t) = 0 - (-2t)e^{-t^2} = 2t\,e^{-t^2}$.

### Remember this

- $\int x^n \to \frac{x^{n+1}}{n+1}$, $\int e^{-\lambda x} \to -\frac{1}{\lambda}e^{-\lambda x}$, $\int \frac{1}{x} \to \ln x$.
- $[G]_a^b = G(b) - G(a)$; at $+\infty$, exponentials win and give 0.
- By parts: $u = $ the power, $v' = $ the exponential. Shortcut: $\int_0^\infty t^n e^{-t}dt = n!$.
- Chain rule: multiply by the derivative of the inside.
- $\mathbb{1}_A$ is 1 on $A$, 0 elsewhere: integrate only on $A$.

## Key points

- Power rule for primitives: $\frac{x^{n+1}}{n+1}$; for $\sqrt{x}$: $\frac{2}{3}x^{3/2}$.
- $\int_0^{+\infty} \lambda e^{-\lambda x}\,dx = 1$ and $\int_0^{+\infty} t^n e^{-t}\,dt = n!$.
- Integration by parts: $\int u v' = [uv] - \int u' v$, with $u$ the power of $x$.
- Chain rule: $(F(g(t)))' = g'(t)F'(g(t))$.
- $\ln$ turns products into sums: $\ln \prod a_i = \sum \ln a_i$.
- $1 + \dots + m = \frac{m(m+1)}{2}$; $\sum_{k \ge 0} q^k = \frac{1}{1-q}$ for $|q| < 1$.
- Double integral: draw the region, outer variable first, inner bounds read on a vertical line.

## Cards

Q: A primitive of $x^n$ ($n \ne -1$)?
A: $\frac{x^{n+1}}{n+1}$

Q: A primitive of $e^{-\lambda x}$?
A: $-\frac{1}{\lambda}e^{-\lambda x}$

Q: $\int_0^{+\infty} t^n e^{-t}\,dt$?
A: $n!$

Q: Integration by parts formula?
A: $\int_a^b u\,v' = [u\,v]_a^b - \int_a^b u'\,v$, with $u$ the power of $x$

Q: Derivative of $F(t^2)$?
A: $2t\,F'(t^2)$ (chain rule)

Q: What does $\mathbb{1}_{[0,\theta]}(x)$ mean?
A: 1 when $0 \le x \le \theta$, and 0 otherwise

Q: $1 + 2 + \dots + m$?
A: $\frac{m(m+1)}{2}$

Q: $\ln(a_1 a_2 \cdots a_n)$?
A: $\ln a_1 + \ln a_2 + \dots + \ln a_n$

## Quiz

### What is $\int_0^2 x^3\,dx$?
- [ ] 8
- [x] 4
- [ ] 2
> $\left[\frac{x^4}{4}\right]_0^2 = \frac{16}{4} = 4$.

### What is $\int_0^{+\infty} 3e^{-3x}\,dx$?
- [x] 1
- [ ] 3
- [ ] $\frac{1}{3}$
> $3\left[-\frac{1}{3}e^{-3x}\right]_0^{+\infty} = 3 \cdot \frac{1}{3} = 1$.

### The derivative of $e^{-t^2}$ is...
- [ ] $e^{-t^2}$
- [ ] $-t^2 e^{-t^2}$
- [x] $-2t\,e^{-t^2}$
> Chain rule: the inside $-t^2$ has derivative $-2t$.

### On the triangle $0 \le y \le x \le 1$, with $x$ outside, the bounds of $y$ are...
- [x] from 0 to $x$
- [ ] from $x$ to 1
- [ ] from 0 to 1
> For a fixed $x$, the vertical line enters at $y = 0$ and leaves on the line $y = x$.

## Practice

1. Compute $\int_0^\theta x \cdot \frac{2x}{\theta^2}\,dx$.
   <details><summary>Solution</summary>

   $\frac{2}{\theta^2}\int_0^\theta x^2\,dx = \frac{2}{\theta^2}\left[\frac{x^3}{3}\right]_0^\theta = \frac{2}{\theta^2} \cdot \frac{\theta^3}{3} = \frac{2\theta}{3}$. This is $E(X)$ in Série 3, exercise 1.

   </details>
2. Compute $\int_0^{+\infty} x\,\lambda e^{-\lambda x}\,dx$ by parts.
   <details><summary>Solution</summary>

   $u = x$, $v' = \lambda e^{-\lambda x}$, so $u' = 1$, $v = -e^{-\lambda x}$. Then $\big[-x e^{-\lambda x}\big]_0^{+\infty} + \int_0^{+\infty} e^{-\lambda x}\,dx = 0 + \frac{1}{\lambda}$. This is the mean $\frac{1}{\lambda}$ of $\mathcal{E}(\lambda)$.

   </details>
3. Compute $\int_0^\theta \frac{3}{2}\theta^{-3/2}\sqrt{x}\,dx$.
   <details><summary>Solution</summary>

   $\frac{3}{2}\theta^{-3/2}\left[\frac{2}{3}x^{3/2}\right]_0^\theta = \frac{3}{2}\theta^{-3/2} \cdot \frac{2}{3}\theta^{3/2} = 1$. It is the density of Série 5, exercise 0.1.

   </details>
4. Differentiate $F(t) = \frac{9t^2 - 2t^3}{27}$.
   <details><summary>Solution</summary>

   $F'(t) = \frac{18t - 6t^2}{27} = \frac{2}{27}(9t - 3t^2)$. You get the density of Série 3, exercise 9 back.

   </details>
5. Compute the volume $\int_0^1 \int_0^2 x\,y\,dy\,dx$.
   <details><summary>Solution</summary>

   Inside: $x\int_0^2 y\,dy = x\left[\frac{y^2}{2}\right]_0^2 = 2x$. Outside: $\int_0^1 2x\,dx = [x^2]_0^1 = 1$. So $k = 1$ in Série 4, exercise 0.5.

   </details>
