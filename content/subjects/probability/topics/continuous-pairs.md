---
id: continuous-pairs
title: Pairs with a joint density
lang: en
minutes: 45
tags: [serie-4, couples]
prereqs: [maths-toolkit, continuous-random-variables, random-vectors]
---

## Learn

A pair $(X, Y)$ of continuous variables is described by a **joint density** $f_{X,Y}(x, y)$. It plays the role of the joint table of the discrete case: sums become integrals, and chances become volumes.

Série 4 asks the same questions every time: find the constant, the marginal densities, a few probabilities, and whether $X$ and $Y$ are independent. Then the covariance, the density of a sum, and the law of a transformed pair. This lesson gives one recipe per question.

### Joint density

$f_{X,Y}$ is a joint density when $f_{X,Y}(x,y) \ge 0$ and $\iint_{\mathbb{R}^2} f_{X,Y}(x,y)\,dx\,dy = 1$. For a region $D$ of the plane:

$$
P\big((X, Y) \in D\big) = \iint_D f_{X,Y}(x,y)\,dx\,dy.
$$

When $f$ is a constant $c$ on a region $\Delta$ and 0 outside, the pair is uniform on $\Delta$. Then $c = \frac{1}{\text{area}(\Delta)}$ and $P\big((X,Y) \in D\big) = \frac{\text{area}(D \cap \Delta)}{\text{area}(\Delta)}$.

### Marginal densities

You get the density of $X$ alone by integrating out $y$, and the other way round:

$$
f_X(x) = \int_{\mathbb{R}} f_{X,Y}(x,y)\,dy, \qquad f_Y(y) = \int_{\mathbb{R}} f_{X,Y}(x,y)\,dx.
$$

Take $f_{X,Y} = 2$ on the triangle $0 \le y \le x \le 1$ (Série 4, exercise 0.4). For $x \in [0, 1]$, $f_X(x) = \int_0^x 2\,dy = 2x$. For $y \in [0,1]$, $f_Y(y) = \int_y^1 2\,dx = 2(1 - y)$.

### Independence

$X$ and $Y$ are independent when $f_{X,Y}(x,y) = f_X(x)\,f_Y(y)$ for all $(x, y)$ (except on lines, which carry no volume).

Quick tests:

- The density **factors** as $g(x)h(y)$ **and** the domain is a rectangle $[a,b] \times [c,d]$: independent (exercise 0.5).
- The domain is not a rectangle (a triangle, a disc): not independent. Find a point outside the domain where both marginals are positive (exercise 0.4).

### Expectation and covariance

$E\big(g(X,Y)\big) = \iint g(x,y) f_{X,Y}(x,y)\,dx\,dy$. In particular $E(XY) = \iint xy\,f_{X,Y}$, and

$$
\operatorname{Cov}(X,Y) = E(XY) - E(X)E(Y).
$$

Independent variables have covariance 0. The reverse is false: Série 4, exercise 0.7 has $\operatorname{Cov} = 0$ and no independence.

The rules of the discrete case still hold: $V(X \pm Y) = V(X) + V(Y) \pm 2\operatorname{Cov}(X, Y)$, and $\operatorname{Cov}(X+Y, X-Y) = V(X) - V(Y)$.

<details><summary>Check yourself: $f_{X,Y}(x,y) = xy$ on $[0,1] \times [0,2]$. Are X and Y independent?</summary>

Yes. The domain is a rectangle and $xy = (2x) \cdot \frac{y}{2}$, which are the marginals $f_X$ and $f_Y$.

</details>

### Density of a sum of independent variables

When $X$ and $Y$ are independent with densities $f_X$ and $f_Y$, $S = X + Y$ has the density (convolution)

$$
f_S(s) = \int_{\mathbb{R}} f_X(x)\,f_Y(s - x)\,dx.
$$

Keep only the $x$ where both factors are non-zero. For two independent $\mathcal{E}(\lambda)$: $x > 0$ and $s - x > 0$, so $0 < x < s$, and

$$
f_S(s) = \int_0^s \lambda e^{-\lambda x}\,\lambda e^{-\lambda(s-x)}\,dx = \lambda^2 e^{-\lambda s} \int_0^s dx = \lambda^2\,s\,e^{-\lambda s}, \quad s > 0.
$$

### Transforming a pair

For $(U, V) = \varphi(X, Y)$ with $\varphi$ one-to-one, the course method is:

1. Solve for $x$ and $y$ in terms of $u$ and $v$.
2. Compute the Jacobian $J = \det\begin{pmatrix} \partial x/\partial u & \partial x/\partial v \\ \partial y/\partial u & \partial y/\partial v \end{pmatrix}$.
3. $f_{U,V}(u,v) = f_{X,Y}\big(x(u,v), y(u,v)\big)\,|J|$.
4. The domain of $(U,V)$ is the image of the domain of $(X,Y)$: rewrite each inequality on $x, y$ with $u, v$.

For $U = X + Y$, $V = X - Y$: $x = \frac{u+v}{2}$, $y = \frac{u-v}{2}$ and $|J| = \frac{1}{2}$.

### Worked example: Série 4, exercise 0.4

**Task.** $f_{X,Y}(x,y) = c\,\mathbb{1}_{0 \le y \le x \le 1}$. Find $c$, $f_X$, $f_Y$, $P(X \le \frac{1}{2})$, $P(Y \ge \frac{1}{2})$, $P(X + Y \le 1)$, and say if $X$, $Y$ are independent.

**Step 1.** The triangle has area $\frac{1}{2}$, so $c \cdot \frac{1}{2} = 1$ and $c = 2$.

**Step 2.** $f_X(x) = \int_0^x 2\,dy = 2x$ on $[0, 1]$, and $f_Y(y) = \int_y^1 2\,dx = 2(1-y)$ on $[0, 1]$.

**Step 3.** $P(X \le \frac{1}{2}) = \int_0^{1/2} 2x\,dx = \frac{1}{4}$ and $P(Y \ge \frac{1}{2}) = \int_{1/2}^1 2(1-y)\,dy = \frac{1}{4}$.

**Step 4.** $X + Y \le 1$ inside the triangle: $y$ from 0 to $\frac{1}{2}$, and $x$ from $y$ to $1 - y$. So $P = \int_0^{1/2} 2(1 - 2y)\,dy = 2\left[y - y^2\right]_0^{1/2} = 2 \cdot \frac{1}{4} = \frac{1}{2}$.

**Step 5.** At $(x, y) = (0.2, 0.5)$: $f_{X,Y} = 0$ (since $y > x$) but $f_X(0.2) f_Y(0.5) = 0.4 \times 1 = 0.4 \ne 0$. Not independent.

**Check the result.** $\int_0^1 2x\,dx = 1$ and $\int_0^1 2(1-y)\,dy = 1$: both marginals are densities.

### Common mistakes

- **Fixed bounds on a triangle.** On $0 \le y \le x \le 1$, the inner bounds depend on the outer variable: $\int_0^x$, not $\int_0^1$.
- **Forgetting where a marginal is 0.** Write "$f_X(x) = 2x$ for $x \in [0,1]$, 0 otherwise".
- **Concluding independence from $\operatorname{Cov} = 0$.** Independence gives $\operatorname{Cov} = 0$, not the reverse.
- **Saying "it factors, so independent" on a non-rectangle.** $2 \cdot \mathbb{1}_{y \le x}$ does not factor: the indicator ties $x$ to $y$.
- **Forgetting $|J|$ in a transformation.** For $U = X+Y$, $V = X-Y$ the density is halved.

### In one sentence

Volumes give chances and integrating out one variable gives a marginal. A product of marginals means independence, a convolution gives a sum, and a Jacobian gives a transformed pair.

## Learn (beginner)

### What you will be able to do

- Find the constant $c$ or $k$ in a joint density.
- Compute the marginal densities $f_X$ and $f_Y$.
- Compute $P(X \le a)$ or $P(X + Y \le 1)$ by drawing the region.
- Say whether $X$ and $Y$ are independent, with a justification.
- Compute $E(XY)$, $\operatorname{Cov}(X, Y)$, the density of $X + Y$, and the law of $(X+Y, X-Y)$.

### Step 0: the maths you need here

- A primitive of $x^n$ is $\frac{x^{n+1}}{n+1}$, and $[G]_a^b = G(b) - G(a)$.
- In $\int_0^x 2\,dy$, the variable is $y$. The $x$ is a fixed number, so the answer is $2x$.
- A double integral is two single integrals, inside first (see **The maths you need first**, Step 11).

<details><summary>Try it: compute $\int_y^1 2\,dx$.</summary>

The variable is $x$; $y$ is a fixed number. $[2x]_y^1 = 2 - 2y = 2(1-y)$.

</details>

### Step 1: two numbers, one density

Throw a dart at a board. $X$ is how far right it lands, $Y$ how high. The pair $(X, Y)$ is a random **point**.

For one variable, chances were **areas** under a curve. For a point, the density $f_{X,Y}(x, y)$ is a height above the plane, and chances are **volumes** under that surface. The two rules stay the same: $f \ge 0$, and the total volume is 1.

When $f$ is a constant $c$ on a region and 0 outside, the volume is $c \times$ area. So $c = \frac{1}{\text{area}}$. The point is equally likely anywhere in the region: it is **uniform** there.

<details><summary>Try it: $f = c$ on the square $[0, 1] \times [0, 1]$. What is $c$?</summary>

The area is 1, so $c = 1$.

</details>

### Step 2: find the constant

Recipe "find $c$ so the joint density integrates to 1":

1. Draw the region where $f$ is not 0.
2. If $f$ is a constant, compute the area and set $c = \frac{1}{\text{area}}$.
3. Otherwise, write the double integral with the bounds read on the drawing, compute it, and set it to 1.

**Série 4, exercise 0.5.** $f_{X,Y}(x,y) = k\,xy$ on $[0,1] \times [0,2]$.

1. The region is a rectangle: $x$ from 0 to 1, $y$ from 0 to 2.
2. Inside integral (in $y$, $x$ fixed): $\int_0^2 k\,x\,y\,dy = k\,x\left[\frac{y^2}{2}\right]_0^2 = k\,x \cdot 2 = 2kx$.
3. Outside integral: $\int_0^1 2kx\,dx = 2k\left[\frac{x^2}{2}\right]_0^1 = 2k \cdot \frac{1}{2} = k$.
4. Set $k = 1$.

<details><summary>Try it: Série 4, exercise 0.4. $f = c$ on the triangle $0 \le y \le x \le 1$. What is c?</summary>

The triangle has corners $(0,0)$, $(1,0)$, $(1,1)$. Its area is $\frac{1 \times 1}{2} = \frac{1}{2}$. So $c = 2$.

</details>

### Step 3: the marginal densities

The **marginal** density of $X$ is the density of $X$ alone, forgetting $Y$. You "squash" the volume onto the $x$ axis by integrating out $y$:

$$
f_X(x) = \int f_{X,Y}(x, y)\,dy.
$$

It is the edge total of the discrete table, with an integral instead of a sum.

Recipe "marginal from a joint density":

1. Fix $x$. On the drawing, draw the vertical line at $x$.
2. Read where $y$ enters and leaves the region: those are the bounds.
3. Integrate in $y$, treating $x$ as a number.
4. Write the result with the range of $x$, and "0 otherwise".
5. Do the same for $f_Y$ with a horizontal line.

<figure class="fig">
<svg viewBox="0 0 240 200" role="img" aria-label="Triangle 0 ≤ y ≤ x ≤ 1 with a vertical line at a fixed x and a horizontal line at a fixed y">
<polygon class="f-a" points="40,170 200,170 200,10"/>
<path class="f-line" d="M30,170 H220 M40,180 V0"/>
<path class="f-line-r" d="M140,170 V70"/>
<path class="f-line-r f-dash" d="M120,90 H200"/>
<text class="f-s" x="40" y="190">0</text>
<text class="f-s" x="200" y="190">1</text>
<text class="f-s" x="215" y="165">x</text>
<text class="f-s" x="28" y="15">y</text>
<text class="f-m f-halo" x="96" y="80">y = x</text>
<text class="f-xs f-halo" x="140" y="190">x fixed: y from 0 to x</text>
<text class="f-xs f-halo" x="160" y="82">y fixed: x from y to 1</text>
</svg>
</figure>
<p class="caption">The full line gives the bounds of y for f_X; the dashed line gives the bounds of x for f_Y.</p>

**Série 4, exercise 0.4**, with $c = 2$:

- For $x \in [0, 1]$: the vertical line goes from $y = 0$ to $y = x$. So $f_X(x) = \int_0^x 2\,dy = [2y]_0^x = 2x$.
- For $y \in [0, 1]$: the horizontal line goes from $x = y$ to $x = 1$. So $f_Y(y) = \int_y^1 2\,dx = [2x]_y^1 = 2 - 2y$.

<details><summary>Try it: Série 4, exercise 0.5. Find $f_X$ and $f_Y$ for $f = xy$ on $[0,1] \times [0,2]$.</summary>

$f_X(x) = \int_0^2 xy\,dy = x \cdot 2 = 2x$ on $[0,1]$. $f_Y(y) = \int_0^1 xy\,dx = y \cdot \frac{1}{2} = \frac{y}{2}$ on $[0, 2]$.

</details>

### Step 4: chances of a region

Recipe "probability of an event on $(X, Y)$":

1. If the event is about $X$ alone, use $f_X$: $P(X \le a) = \int f_X$.
2. Otherwise, draw the event (like the line $x + y = 1$) on the region.
3. Shade the overlap and read its bounds.
4. Integrate $f_{X,Y}$ on the overlap. For a uniform pair: $\frac{\text{shaded area}}{\text{total area}}$.

**Série 4, exercise 0.4, $P(X + Y \le 1)$.** Inside the triangle, the shaded part sits below the line $x + y = 1$. It is the small triangle with corners $(0,0)$, $(1,0)$, $(\frac{1}{2}, \frac{1}{2})$.

<figure class="fig">
<svg viewBox="0 0 240 200" role="img" aria-label="The part of the triangle below the line x plus y equals 1">
<polygon class="f-a" points="40,170 200,170 200,10"/>
<polygon class="f-y" points="40,170 200,170 120,90"/>
<path class="f-line" d="M30,170 H220 M40,180 V0"/>
<path class="f-line-r f-dash" d="M40,10 L200,170"/>
<text class="f-s" x="40" y="190">0</text>
<text class="f-s" x="200" y="190">1</text>
<text class="f-s" x="120" y="190">1/2</text>
<text class="f-s" x="215" y="165">x</text>
<text class="f-s" x="28" y="15">y</text>
<text class="f-xs f-halo" x="98" y="40">x + y = 1</text>
<text class="f-xs f-halo" x="120" y="150">x + y ≤ 1</text>
</svg>
</figure>
<p class="caption">The yellow part is where x + y ≤ 1 inside the triangle.</p>

Its area: base 1, height $\frac{1}{2}$, so $\frac{1 \times 1/2}{2} = \frac{1}{4}$. The pair is uniform with total area $\frac{1}{2}$, so $P(X + Y \le 1) = \frac{1/4}{1/2} = \frac{1}{2}$.

The same with integrals: $y$ from 0 to $\frac{1}{2}$, $x$ from $y$ to $1 - y$. Then $\int_0^{1/2} 2\big((1-y) - y\big)\,dy = \int_0^{1/2} (2 - 4y)\,dy = \left[2y - 2y^2\right]_0^{1/2} = 1 - \frac{1}{2} = \frac{1}{2}$.

<details><summary>Try it: compute $P(X \le \frac{1}{2})$ in exercise 0.4.</summary>

It is about $X$ alone: $\int_0^{1/2} 2x\,dx = [x^2]_0^{1/2} = \frac{1}{4}$.

</details>

### Step 5: independent or not?

Independent means: knowing $X$ tells you nothing about $Y$. With densities, it means $f_{X,Y}(x,y) = f_X(x)\,f_Y(y)$ everywhere.

Recipe "independence":

1. Look at the domain. Not a rectangle? Then **not** independent. Prove it with one point: outside the domain, where $f_{X,Y} = 0$, but both marginals are positive.
2. A rectangle? Multiply $f_X(x) f_Y(y)$ and compare with $f_{X,Y}$. Equal means independent.

**Exercise 0.4**: the point $(0.2, 0.5)$ has $y > x$, so it is outside the triangle and $f_{X,Y} = 0$. But $f_X(0.2) = 0.4$ and $f_Y(0.5) = 1$, whose product is 0.4. Not independent. In words: if $X$ is small, $Y$ is forced to be small too.

**Exercise 0.5**: rectangle, and $f_X(x) f_Y(y) = 2x \cdot \frac{y}{2} = xy = f_{X,Y}(x,y)$. Independent.

<details><summary>Try it: why does a triangle always break independence?</summary>

Knowing $X = x$ tells you $Y \le x$. So $X$ gives information on $Y$, which independence forbids.

</details>

### Step 6: E(XY) and the covariance

$E(XY)$ is a double integral of $xy$ times the density. Then $\operatorname{Cov}(X,Y) = E(XY) - E(X)E(Y)$.

**Exercise 0.5**, line by line:

1. $E(X) = \int_0^1 x \cdot 2x\,dx = 2\left[\frac{x^3}{3}\right]_0^1 = \frac{2}{3}$.
2. $E(Y) = \int_0^2 y \cdot \frac{y}{2}\,dy = \frac{1}{2}\left[\frac{y^3}{3}\right]_0^2 = \frac{1}{2} \cdot \frac{8}{3} = \frac{4}{3}$.
3. $E(XY) = \int_0^1 \int_0^2 xy \cdot xy\,dy\,dx = \int_0^1 x^2\,dx \cdot \int_0^2 y^2\,dy = \frac{1}{3} \cdot \frac{8}{3} = \frac{8}{9}$.
4. $\operatorname{Cov}(X, Y) = \frac{8}{9} - \frac{2}{3} \cdot \frac{4}{3} = \frac{8}{9} - \frac{8}{9} = 0$.

That fits: they are independent, so the covariance must be 0.

<details><summary>Try it: in Série 4, exercise 0.6, $V(X) = 1$ and $V(Y) = 4$ with X, Y independent. What is $\operatorname{Cov}(X+Y, X-Y)$?</summary>

Expand like a product: $\operatorname{Cov}(X,X) - \operatorname{Cov}(X,Y) + \operatorname{Cov}(Y,X) - \operatorname{Cov}(Y,Y) = V(X) - V(Y) = 1 - 4 = -3$.

</details>

### Step 7: the density of a sum

$S = X + Y$ with $X$ and $Y$ independent. The idea: to reach $S = s$, $X$ takes some value $x$ and $Y$ takes the rest, $s - x$. You add up over all $x$:

$$
f_S(s) = \int f_X(x)\,f_Y(s - x)\,dx.
$$

Recipe "density of $X + Y$":

1. Write $f_X(x)$ and $f_Y(s - x)$.
2. Find the $x$ where both are non-zero: here, the bounds.
3. Integrate in $x$, treating $s$ as a number.
4. Say for which $s$ the result holds, and "0 otherwise".

**Série 4, exercise 0.8**, $X, Y \sim \mathcal{E}(\lambda)$ independent:

1. $f_X(x) = \lambda e^{-\lambda x}$ for $x > 0$, and $f_Y(s - x) = \lambda e^{-\lambda(s-x)}$ for $s - x > 0$.
2. Both non-zero when $0 < x < s$. So we need $s > 0$.
3. Multiply: $\lambda e^{-\lambda x} \cdot \lambda e^{-\lambda s + \lambda x} = \lambda^2 e^{-\lambda s}$. The $x$ disappeared. So $\int_0^s \lambda^2 e^{-\lambda s}\,dx = \lambda^2 e^{-\lambda s} \cdot s$.
4. $f_S(s) = \lambda^2\,s\,e^{-\lambda s}$ for $s > 0$, and 0 for $s \le 0$.

Then $E(X + Y) = \frac{1}{\lambda} + \frac{1}{\lambda} = \frac{2}{\lambda}$, and by independence $V(X+Y) = \frac{1}{\lambda^2} + \frac{1}{\lambda^2} = \frac{2}{\lambda^2}$.

<details><summary>Try it: check that $\lambda^2 s e^{-\lambda s}$ integrates to 1.</summary>

Substitute $t = \lambda s$, $ds = \frac{dt}{\lambda}$: $\int_0^\infty \lambda^2 \frac{t}{\lambda} e^{-t}\frac{dt}{\lambda} = \int_0^\infty t e^{-t}\,dt = 1! = 1$.

</details>

### Step 8: transforming a pair

$U = X + Y$ and $V = X - Y$, with $X$ and $Y$ independent and uniform on $[0, 1]$ (Série 4, exercise 0.9). So $(X, Y)$ is uniform on the unit square: $f_{X,Y} = 1$ there.

Recipe "law of $(U, V)$" (the Jacobian method):

1. Solve for $x, y$: add and subtract the two equations. $x = \frac{u + v}{2}$ and $y = \frac{u - v}{2}$.
2. Jacobian: $\det\begin{pmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{pmatrix} = -\frac{1}{4} - \frac{1}{4} = -\frac{1}{2}$, so $|J| = \frac{1}{2}$.
3. Density: $f_{U,V}(u,v) = f_{X,Y}(x, y) \cdot \frac{1}{2} = \frac{1}{2}$ on the new domain.
4. Domain: $0 \le x \le 1$ becomes $0 \le u + v \le 2$, and $0 \le y \le 1$ becomes $0 \le u - v \le 2$. That is a tilted square with corners $(0,0)$, $(1,1)$, $(2,0)$, $(1,-1)$.

<figure class="fig">
<svg viewBox="0 0 260 200" role="img" aria-label="The tilted square with corners (0,0), (1,1), (2,0) and (1,-1) in the (u, v) plane">
<polygon class="f-a" points="30,100 120,10 210,100 120,190"/>
<path class="f-line" d="M20,100 H245 M30,195 V5"/>
<path class="f-line-r f-dash" d="M75,55 V145"/>
<text class="f-s" x="18" y="115">0</text>
<text class="f-s" x="215" y="115">2</text>
<text class="f-s" x="135" y="18">(1, 1)</text>
<text class="f-s" x="140" y="190">(1, −1)</text>
<text class="f-s" x="250" y="95">u</text>
<text class="f-s" x="40" y="14">v</text>
<text class="f-xs f-halo" x="120" y="105">density 1/2</text>
<text class="f-xs f-halo" x="78" y="160">u fixed: v from −u to u</text>
</svg>
</figure>
<p class="caption">(U, V) is uniform on this tilted square. Its area is 2, so the density is 1/2.</p>

Check with areas: the tilted square has diagonals of length 2, so its area is $\frac{2 \times 2}{2} = 2$, and a uniform density on it is $\frac{1}{2}$. Same answer.

Marginals:

- For $u \in [0, 1]$: $v$ goes from $-u$ to $u$, so $f_U(u) = \int_{-u}^{u} \frac{1}{2}\,dv = u$.
- For $u \in [1, 2]$: $v$ goes from $-(2-u)$ to $2 - u$, so $f_U(u) = 2 - u$. A "tent" shape.
- For $v \in [-1, 1]$: $u$ goes from $|v|$ to $2 - |v|$, so $f_V(v) = \frac{1}{2}(2 - 2|v|) = 1 - |v|$.

Independent? No: the domain is not a rectangle. At $(u, v) = (0.1, 0.9)$, $f_{U,V} = 0$ but $f_U(0.1) f_V(0.9) = 0.1 \times 0.1 = 0.01$. Yet $\operatorname{Cov}(U, V) = V(X) - V(Y) = 0$: another case of zero covariance without independence.

<details><summary>Try it: what is $P(U \le \frac{1}{2})$?</summary>

$\int_0^{1/2} u\,du = \left[\frac{u^2}{2}\right]_0^{1/2} = \frac{1}{8}$.

</details>

### Exam recipe: a joint density is given

1. Draw the domain. Constant density: $c = \frac{1}{\text{area}}$. Otherwise integrate and set to 1.
2. $f_X$: fix $x$, read the $y$ bounds on a vertical line, integrate in $y$. Same for $f_Y$.
3. Check each marginal integrates to 1.
4. Probabilities: about one variable, use its marginal; otherwise shade the region and integrate.
5. Independence: not a rectangle gives "no", with one point. Rectangle: compare $f_X f_Y$ with $f_{X,Y}$.
6. $E(XY) = \iint xy\,f$, then $\operatorname{Cov} = E(XY) - E(X)E(Y)$.

### Exam recipe: sum and transformation

1. Sum of independent: $f_S(s) = \int f_X(x) f_Y(s-x)\,dx$, bounds where both are non-zero.
2. Mean and variance of a sum: add the means; add the variances only if independent.
3. Transformation: solve for $x, y$, take $|J|$, multiply, rewrite the domain.

### Exam-style exercise, solved slowly

**Exercise (Série 4, exercise 0.5).** $f_{X,Y}(x,y) = k\,xy\,\mathbb{1}_{[0,1]}(x)\,\mathbb{1}_{[0,2]}(y)$. (1) Find $k$. (2) Find $f_X$ and $f_Y$. (3) Compute $E(X)$, $E(Y)$, $E(XY)$, $\operatorname{Cov}(X,Y)$. (4) Are $X$ and $Y$ independent?

**Question 1.** The indicators say: $x$ in $[0,1]$ and $y$ in $[0,2]$. Total volume: $\int_0^1 \int_0^2 kxy\,dy\,dx$. Inside: $kx \cdot \left[\frac{y^2}{2}\right]_0^2 = kx \cdot 2$. Outside: $\int_0^1 2kx\,dx = 2k \cdot \frac{1}{2} = k$. So $k = 1$.

**Question 2.** $f_X(x) = \int_0^2 xy\,dy = 2x$ for $x \in [0, 1]$, 0 otherwise. $f_Y(y) = \int_0^1 xy\,dx = \frac{y}{2}$ for $y \in [0, 2]$, 0 otherwise.

**Question 3.** $E(X) = \frac{2}{3}$, $E(Y) = \frac{4}{3}$, $E(XY) = \frac{8}{9}$ (Step 6). So $\operatorname{Cov}(X,Y) = 0$.

**Question 4.** The domain is the rectangle $[0,1] \times [0,2]$ and $f_X(x)f_Y(y) = 2x \cdot \frac{y}{2} = xy$. So $X$ and $Y$ are independent. This is consistent with question 3.

### Remember this

- Chances are volumes: $\iint_D f$. Constant density: $c = \frac{1}{\text{area}}$.
- Marginal: $f_X(x) = \int f(x, y)\,dy$, bounds read on a vertical line.
- Independent $\iff f = f_X f_Y$. Not a rectangle means not independent.
- $\operatorname{Cov} = E(XY) - E(X)E(Y)$; 0 does not prove independence.
- Sum of independent: $\int f_X(x)f_Y(s-x)\,dx$. Two $\mathcal{E}(\lambda)$ give $\lambda^2 s e^{-\lambda s}$.
- Transformation: solve, $|J|$, multiply, new domain.

## Key points

- $f_{X,Y} \ge 0$, $\iint f_{X,Y} = 1$, $P((X,Y) \in D) = \iint_D f_{X,Y}$.
- Uniform on a region: density $\frac{1}{\text{area}}$, chance $= $ area ratio.
- $f_X(x) = \int f_{X,Y}(x,y)\,dy$, $f_Y(y) = \int f_{X,Y}(x,y)\,dx$.
- Independent $\iff f_{X,Y} = f_X f_Y$; a non-rectangular domain rules it out.
- $\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y)$, and $\operatorname{Cov}(X+Y, X-Y) = V(X) - V(Y)$.
- Independent sum: $f_{X+Y}(s) = \int f_X(x)f_Y(s-x)\,dx$; $\mathcal{E}(\lambda) + \mathcal{E}(\lambda)$ has density $\lambda^2 s e^{-\lambda s}$.
- $(U, V) = \varphi(X, Y)$: $f_{U,V} = f_{X,Y}(x(u,v), y(u,v))\,|J|$.

## Cards

Q: How do you get $f_X$ from a joint density?
A: $f_X(x) = \int f_{X,Y}(x,y)\,dy$, with the $y$ bounds read on a vertical line at $x$

Q: A pair is uniform on a region of area $A$. Its density?
A: $\frac{1}{A}$ on the region, 0 outside

Q: Condition for $X$, $Y$ with a joint density to be independent?
A: $f_{X,Y}(x,y) = f_X(x)\,f_Y(y)$ for all $(x, y)$

Q: Why is $(X,Y)$ with density $2\,\mathbb{1}_{0 \le y \le x \le 1}$ not independent?
A: The domain is a triangle: at $(0.2, 0.5)$, $f_{X,Y} = 0$ but $f_X(0.2)f_Y(0.5) = 0.4$

Q: Density of $X + Y$, with $X$ and $Y$ independent?
A: $f_{X+Y}(s) = \int f_X(x)\,f_Y(s - x)\,dx$

Q: Density of the sum of two independent $\mathcal{E}(\lambda)$?
A: $\lambda^2\,s\,e^{-\lambda s}$ for $s > 0$

Q: $\operatorname{Cov}(X+Y, X-Y)$?
A: $V(X) - V(Y)$

Q: Law of $(U,V) = \varphi(X,Y)$?
A: $f_{U,V}(u,v) = f_{X,Y}(x(u,v), y(u,v)) \cdot |J|$, on the image of the domain

## Quiz

### $f_{X,Y} = c$ on the triangle $0 \le y \le x \le 1$. What is $c$?
- [ ] 1
- [x] 2
- [ ] $\frac{1}{2}$
> The area is $\frac{1}{2}$, so $c = \frac{1}{1/2} = 2$.

### $\operatorname{Cov}(X, Y) = 0$. Then...
- [ ] X and Y are independent
- [x] nothing more can be said in general
- [ ] X and Y are equal
> Zero covariance does not imply independence (Série 4, exercises 0.7 and 0.9).

### $X, Y$ independent $\mathcal{E}(\lambda)$. $V(X + Y)$ is...
- [ ] $\frac{1}{\lambda^2}$
- [x] $\frac{2}{\lambda^2}$
- [ ] $\frac{4}{\lambda^2}$
> Independent variances add: $\frac{1}{\lambda^2} + \frac{1}{\lambda^2}$.

### For $U = X + Y$, $V = X - Y$, what is $|J|$?
- [ ] 2
- [ ] 1
- [x] $\frac{1}{2}$
> $x = \frac{u+v}{2}$, $y = \frac{u-v}{2}$, determinant $-\frac{1}{2}$.

## Practice

1. $f_{X,Y}(x,y) = 6x$ on $0 \le x \le y \le 1$. Check it is a density and find $f_X$.
   <details><summary>Solution</summary>

   For a fixed $x$, $y$ goes from $x$ to 1: $f_X(x) = \int_x^1 6x\,dy = 6x(1-x)$ on $[0,1]$. Then $\int_0^1 6x(1-x)\,dx = 6\left(\frac{1}{2} - \frac{1}{3}\right) = 1$. It is a density.

   </details>
2. (Série 4, exercise 0.4) With $f = 2$ on $0 \le y \le x \le 1$, compute $P(Y \ge \frac{1}{2})$.
   <details><summary>Solution</summary>

   $\int_{1/2}^1 2(1-y)\,dy = \left[-(1-y)^2\right]_{1/2}^1 = 0 + \frac{1}{4} = \frac{1}{4}$.

   </details>
3. (Série 4, exercise 0.6) $X, Y$ independent, $E(X) = 2$, $E(Y) = 3$, $V(X) = 1$, $V(Y) = 4$. Compute $E(X^2 Y)$ and $V(X - Y)$.
   <details><summary>Solution</summary>

   $E(X^2) = V(X) + E(X)^2 = 1 + 4 = 5$. Independence: $E(X^2Y) = E(X^2)E(Y) = 15$. $V(X - Y) = V(X) + V(Y) = 5$: variances add even for a difference.

   </details>
4. (Série 4, exercise 0.9) With $U = X + Y$, $V = X - Y$ ($X, Y$ independent uniform on $[0,1]$), find $f_V$.
   <details><summary>Solution</summary>

   For $v \in [-1, 1]$, $u$ goes from $|v|$ to $2 - |v|$: $f_V(v) = \frac{1}{2}(2 - 2|v|) = 1 - |v|$. Zero outside $[-1, 1]$.

   </details>
5. $X, Y$ independent, uniform on $[0,1]$. Find the density of $X + Y$ with the convolution.
   <details><summary>Solution</summary>

   $f_S(s) = \int \mathbb{1}_{[0,1]}(x)\,\mathbb{1}_{[0,1]}(s-x)\,dx$. Both are 1 when $\max(0, s-1) \le x \le \min(1, s)$. For $s \in [0,1]$ that length is $s$; for $s \in [1,2]$ it is $2 - s$. Same tent as $f_U$ in exercise 0.9.

   </details>
