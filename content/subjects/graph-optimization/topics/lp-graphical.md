---
id: lp-graphical
title: Linear programming - graphical solution
lang: en
minutes: 40
tags: [optimization, linear-programming, graphical]
prereqs: [lp-modelling]
sources:
  - title: Cours Graphe & Optimisation, partie 1 (formulation, méthode graphique)
    url: https://drive.google.com/file/d/1LCUYL9u7-xiyvozoHO94cpRE4jUlCqwq/view
---

## Learn

With **two variables** an LP can be solved on a plane. Real problems with many variables need the simplex algorithm, but the picture shows why the simplex works. In the exam the graphical method is a full exercise: draw, shade, find the corners and give the optimum.

### Feasible and optimal solutions

Exams often start with "define a solution". Give both definitions.

- A **feasible solution** (or admissible solution) is a point $(x_1, x_2)$ that satisfies every constraint, positivity included.
- An **optimal solution** is a feasible solution that gives the best value of $Z$: the largest for a max, the smallest for a min.

The set of all feasible solutions is the **feasible region**. A point outside it is not a solution at all, however good its $Z$ looks.

<details><summary>Check yourself: (5, 5) gives Z = 45 for max 5x1 + 4x2, but breaks 6x1 + 4x2 ≤ 24. Is it a solution?</summary>

No. It breaks a constraint, so it is not feasible, and only feasible points can be optimal.

</details>

### The four steps of the course

1. Draw each constraint as a line, then keep the allowed side.
2. Shade the **feasible region**, where all the allowed sides overlap.
3. Find the **vertices** (corner points) of the region.
4. Compute $Z$ at each vertex, or slide the objective line, and keep the best.

### Drawing a constraint

Turn the inequality into an equality. Find two points of the line: put $x_1 = 0$ to get one, then $x_2 = 0$ to get the other. Draw the line through them.

Then test the origin $(0,0)$ in the inequality. If it is true, the allowed side contains the origin. If it is false, the allowed side is the other one. When the line passes through the origin, test another point, such as $(1, 0)$.

<details><summary>Check yourself: draw 2x1 + x2 ≤ 22. Which two points, and which side?</summary>

$x_1 = 0$ gives $(0, 22)$. $x_2 = 0$ gives $(11, 0)$. The origin gives $0 \le 22$, true, so the allowed side contains the origin.

</details>

### Why the optimum is at a vertex

The points with the same $Z$ form a straight line, called the **iso-objective line** (iso-profit for a max, iso-cost for a min). Changing $Z$ moves this line without turning it, so all these lines are parallel.

Slide the line in the direction that improves $Z$. The last point of the region it touches is the optimum. That last touch is always a vertex, or a whole side when the line is parallel to that side.

So if an optimum exists, it is reached at a vertex of the feasible region. You can either slide the line or list every vertex and compare $Z$.

### Course example: max 300x1 + 200x2

$$
\max Z = 300x_1 + 200x_2
$$

- $x_1 + 2x_2 \le 20$ (1)
- $2x_1 + x_2 \le 22$ (2)
- $x_1 + x_2 \le 12$ (3)
- $x_1, x_2 \ge 0$

The lines cut the axes at: (1) $(0, 10)$ and $(20, 0)$, (2) $(0, 22)$ and $(11, 0)$, (3) $(0, 12)$ and $(12, 0)$. The origin satisfies all three, so the region is on the origin's side of each line.

The vertices are $O$, the two axis points closest to the origin, and the crossings of neighbouring lines.

- $A = (0, 10)$, on line (1).
- $B$: lines (1) and (3). Subtract (3) from (1): $x_2 = 8$, then $x_1 = 4$.
- $C$: lines (2) and (3). Subtract (3) from (2): $x_1 = 10$, then $x_2 = 2$.
- $D = (11, 0)$, on line (2).

| Vertex | $Z = 300x_1 + 200x_2$ |
| --- | --- |
| $O(0, 0)$ | 0 |
| $A(0, 10)$ | 2000 |
| $B(4, 8)$ | 2800 |
| $C(10, 2)$ | **3400** |
| $D(11, 0)$ | 3300 |

The optimum is $C = (10, 2)$ with $Z = 3400$. With the iso-profit line, start from $300x_1 + 200x_2 = 1200$, through $(4, 0)$ and $(0, 6)$. Push it away from the origin: the last point of the region it touches is $C$.

At $C$, lines (2) and (3) are tight. Line (1) is not: $10 + 4 = 14 < 20$.

<details><summary>Check yourself: why is (12, 0) not a vertex of this region?</summary>

It breaks line (2): $2 \times 12 = 24 > 22$. The region stops at $(11, 0)$.

</details>

### The factory

$\max Z = 50x_1 + 60x_2$ with $2x_1 + 2x_2 \le 10$, $9x_1 + 4x_2 \le 36$, $x_1 + 2x_2 \le 8$ and $x_1, x_2 \ge 0$.

The vertices of the feasible region are:

| Vertex | $Z = 50x_1 + 60x_2$ |
| --- | --- |
| $(0, 0)$ | 0 |
| $(4, 0)$ | 200 |
| $(3.2, 1.8)$ | 268 |
| $(2, 3)$ | **280** |
| $(0, 4)$ | 240 |

The optimum is $x_1 = 2$ and $x_2 = 3$, with a daily profit of 280 D. The point $(2,3)$ is where the lines $p$ and $m$ meet. Indeed $2x_1 + 2x_2 = 10$ and $x_1 + 2x_2 = 8$ give $x_1 = 2$, $x_2 = 3$.

The constraint $q$ is not tight there: $9 \cdot 2 + 4 \cdot 3 = 30 \le 36$.

<visual name="lp-region"></visual>

### Minimisation example (the diet)

$\min Z = 20x_1 + 40x_2$ with $2x_1 + x_2 \ge 16$, $x_1 + x_2 \ge 12$, $x_1 + 3x_2 \ge 18$.

The region is unbounded, so we slide the line towards the origin. The vertices are $(0,16)$, $(4,8)$, $(9,3)$ and $(18,0)$, with costs 640, 400, **300** and 360. The best diet is 9 units of P and 3 of Q, for 300 D.

### Bounded or unbounded region

The course gives a rule based on the shape of the region. It holds when the coefficients of $Z$ are positive, as in all the course examples.

- **Bounded region** (a closed polygon): an optimum always exists, at a vertex.
- **Unbounded region and max**: $Z$ can grow forever, so there is no finite optimum.
- **Unbounded region and min**: the optimum exists, at a vertex near the origin, as in the diet.

The course also lists two other cases.

- **No solution**: the constraints contradict each other, so the region is empty.
- **Many optimal solutions**: the objective line is parallel to a side of the region where the optimum sits. Every point of that side is optimal.

<details><summary>Check yourself: max Z = x1 + x2 with x1 ≥ 2 and x2 ≥ 1. What happens?</summary>

The region is unbounded and $Z$ grows as $x_1$ grows, so there is no finite optimum.

</details>

### Worked example: DS 2025, exercise 2

**Task.** $\max Z = 5x_1 + 4x_2$ with $6x_1 + 4x_2 \le 24$ (1), $x_1 + 2x_2 \le 6$ (2), $x_2 \le 2$ (3), $x_2 - x_1 \le 1$ (4) and $x_1, x_2 \ge 0$. Define a solution, then solve graphically.

**Step 1: definitions.** A feasible solution is a point that satisfies (1) to (4) and positivity. An optimal solution is a feasible one with the largest $Z$.

**Step 2: draw the lines.**

- (1): $(0, 6)$ and $(4, 0)$. The origin passes, keep the origin's side.
- (2): $(0, 3)$ and $(6, 0)$. The origin passes.
- (3): the horizontal line $x_2 = 2$. Keep below.
- (4): $(0, 1)$ and $(-1, 0)$, so draw it through $(0, 1)$ and $(1, 2)$. The origin gives $0 \le 1$, true, keep the side below the line.

**Step 3: vertices.** Walk round the region from the origin.

- $(0, 0)$, then $(4, 0)$ on line (1).
- Lines (1) and (2): from (2), $x_1 = 6 - 2x_2$. Then $36 - 12x_2 + 4x_2 = 24$, so $x_2 = 1.5$ and $x_1 = 3$.
- Lines (2) and (3): $x_2 = 2$ gives $x_1 = 2$.
- Lines (3) and (4): $x_2 = 2$ gives $x_1 = 1$.
- Line (4) meets the $x_2$ axis at $(0, 1)$.

**Step 4: compare $Z$.**

| Vertex | $Z = 5x_1 + 4x_2$ |
| --- | --- |
| $(0, 0)$ | 0 |
| $(4, 0)$ | 20 |
| $(3, 1.5)$ | **21** |
| $(2, 2)$ | 18 |
| $(1, 2)$ | 13 |
| $(0, 1)$ | 4 |

**Check the result.** Put $(3, 1.5)$ back into every line: $18 + 6 = 24 \le 24$, $3 + 3 = 6 \le 6$, $1.5 \le 2$ and $-1.5 \le 1$. It is feasible and gives the largest $Z$. The optimum is $x_1 = 3$, $x_2 = 1.5$, $Z = 21$.

### Common mistakes

- **Choosing the wrong side of a line.** Always test a point and write the test.
- **Checking only some vertices.** Walk round the whole region and list every corner.
- **Keeping a crossing that breaks another constraint.** Put each vertex back into all the lines.
- **Confusing feasible with optimal.** A point with a great $Z$ outside the region is not a solution.
- **Saying "no solution" for an unbounded min.** With positive costs, the min still has an optimum.
- **Rounding a vertex.** $(3, 1.5)$ stays $(3, 1.5)$. The model does not ask for whole numbers unless the text says so.

### In one sentence

Draw each line, keep the allowed side, find every corner of the region, and choose the corner with the best $Z$.

## Learn (beginner)

### What you will be able to do

- Draw a constraint and find its allowed side.
- Find the corners of the allowed region by solving two equations.
- Pick the best corner and check it.
- Say when there is no optimum.

### Step 1: draw one line

Take $x_1 + 2x_2 \le 20$. Forget the $\le$ for a moment and write $x_1 + 2x_2 = 20$.

Put $x_1 = 0$: then $2x_2 = 20$, so $x_2 = 10$. That gives the point $(0, 10)$. Put $x_2 = 0$: then $x_1 = 20$, which gives $(20, 0)$. Join the two points with a ruler.

<details><summary>Try it: find the two points of 2x1 + x2 = 22.</summary>

$x_1 = 0$ gives $x_2 = 22$, so $(0, 22)$. $x_2 = 0$ gives $x_1 = 11$, so $(11, 0)$.

</details>

### Step 2: keep the right side

The line cuts the page in two. Pick an easy test point, the origin $(0, 0)$, and put it in the inequality. $0 + 0 \le 20$ is true, so the side with the origin is allowed.

<details><summary>Try it: is the origin on the allowed side of x1 + x2 ≥ 12?</summary>

No. $0 \ge 12$ is false, so the allowed side is the one away from the origin.

</details>

### Step 3: the allowed region

Do steps 1 and 2 for every constraint. Also keep $x_1 \ge 0$ and $x_2 \ge 0$, which means you stay in the top-right quarter. The part allowed by every line at once is the **feasible region**. Every point in it is a plan you may choose.

<details><summary>Try it: is (4, 8) in the region of x1 + 2x2 ≤ 20, 2x1 + x2 ≤ 22, x1 + x2 ≤ 12?</summary>

Yes. $4 + 16 = 20 \le 20$, $8 + 8 = 16 \le 22$ and $4 + 8 = 12 \le 12$.

</details>

### Step 4: find the corners

A corner is where two lines cross. To get it, solve the two equations together. Subtracting one from the other often removes a variable.

Lines $x_1 + 2x_2 = 20$ and $x_1 + x_2 = 12$. Subtract: $x_2 = 8$. Put it back in the second: $x_1 = 4$. The corner is $(4, 8)$.

<details><summary>Try it: where do 2x1 + x2 = 22 and x1 + x2 = 12 cross?</summary>

Subtract: $x_1 = 10$. Then $x_2 = 12 - 10 = 2$. The corner is $(10, 2)$.

</details>

### Step 5: throw away fake corners

Two lines can cross outside the region. Put each corner into every constraint. If one fails, it is not a corner of the region, so drop it.

<details><summary>Try it: lines x1 + 2x2 = 20 and 2x1 + x2 = 22 cross at (8, 6). Is it a corner if x1 + x2 ≤ 12?</summary>

No. $8 + 6 = 14 > 12$, so this crossing is outside the region.

</details>

### Step 6: choose the best corner

Put each corner into $Z$. For a max keep the biggest, for a min keep the smallest. With $Z = 300x_1 + 200x_2$, the corner $(10, 2)$ gives $3000 + 400 = 3400$, more than any other corner.

<details><summary>Try it: compute Z = 300x1 + 200x2 at (4, 8).</summary>

$1200 + 1600 = 2800$, less than 3400.

</details>

### Step 7: when there is no optimum

If the region is closed on every side, there is always a best corner. If the region goes on forever and you maximise, $Z$ can keep growing, so there is no optimum. If it goes on forever and you minimise a cost, the best corner is near the origin.

<details><summary>Try it: the region goes on forever and you minimise 20x1 + 40x2. Is there an optimum?</summary>

Yes. Costs are positive, so the best point is a corner near the origin.

</details>

### Exam recipe: solve graphically

1. If asked, define a feasible solution and an optimal solution.
2. For each line, write its two axis points and the origin test.
3. Draw the lines with a scale, and shade the region.
4. Walk round the region and list every corner. Solve each crossing.
5. Check each corner against all the constraints.
6. Make a table of $Z$ at each corner.
7. Write the answer: $x_1 = \dots$, $x_2 = \dots$, $Z = \dots$.

### Exam-style exercise, solved slowly

**Exercise (DS 2025, the artisan).** Solve graphically $\max Z = 30x_1 + 25x_2$ with $x_1 + 2x_2 \le 80$ (1), $3x_1 + 3x_2 \le 150$ (2), $x_2 \le 35$ (3), $2x_1 + x_2 \le 80$ (4) and $x_1, x_2 \ge 0$.

**1. Axis points.**

- (1): $(0, 40)$ and $(80, 0)$.
- (2): divide by 3 to get $x_1 + x_2 \le 50$. Points $(0, 50)$ and $(50, 0)$.
- (3): the horizontal line $x_2 = 35$.
- (4): $(0, 80)$ and $(40, 0)$.

The origin passes every test, so keep the origin's side of each line.

**2. Corners.** Start at the origin and go round.

- $(0, 0)$ and $(40, 0)$, where line (4) meets the $x_1$ axis.
- (4) and (2): $2x_1 + x_2 = 80$ and $x_1 + x_2 = 50$. Subtract: $x_1 = 30$, then $x_2 = 20$.
- (2) and (1): $x_1 + 2x_2 = 80$ and $x_1 + x_2 = 50$. Subtract: $x_2 = 30$, then $x_1 = 20$.
- (1) and (3): $x_2 = 35$ gives $x_1 = 80 - 70 = 10$.
- $(0, 35)$, where line (3) meets the $x_2$ axis.

<figure class="fig">
<svg viewBox="0 0 340 340" role="img" aria-label="Allowed region of the artisan problem with its six corners; the best corner is (30, 20)">
<polygon class="f-a" points="46.0,296.0 230.0,296.0 184.0,204.0 138.0,158.0 92.0,135.0 46.0,135.0"/>
<path class="f-rule" d="M46.0,296.0 L328.0,296.0 M46.0,296.0 L46.0,14.0"/>
<text class="f-xs" x="92.0" y="314.0">10</text>
<text class="f-xs f-e" x="40.0" y="254.0">10</text>
<text class="f-xs" x="138.0" y="314.0">20</text>
<text class="f-xs f-e" x="40.0" y="208.0">20</text>
<text class="f-xs" x="184.0" y="314.0">30</text>
<text class="f-xs f-e" x="40.0" y="162.0">30</text>
<text class="f-xs" x="230.0" y="314.0">40</text>
<text class="f-xs f-e" x="40.0" y="116.0">40</text>
<text class="f-xs" x="276.0" y="314.0">50</text>
<text class="f-xs f-e" x="40.0" y="70.0">50</text>
<text class="f-xs" x="322.0" y="314.0">60</text>
<text class="f-xs f-e" x="40.0" y="24.0">60</text>
<text class="f-xs" x="38.0" y="314.0">0</text>
<text class="f-s f-e" x="330.0" y="288.0">x1</text>
<text class="f-s f-l" x="54.0" y="24.0">x2</text>
<path class="f-line" d="M46.0,112.0 L322.0,250.0"/>
<text class="f-s f-halo" x="322.0" y="244.0">(1)</text>
<path class="f-line" d="M46.0,66.0 L276.0,296.0"/>
<text class="f-s f-halo" x="73.6" y="87.6">(2)</text>
<path class="f-line" d="M46.0,135.0 L322.0,135.0"/>
<text class="f-s f-halo" x="303.6" y="129.0">(3)</text>
<path class="f-line" d="M92.0,20.0 L230.0,296.0"/>
<text class="f-s f-halo" x="105.8" y="41.6">(4)</text>
<path class="f-line-r f-dash" d="M46.0,38.4 L260.7,296.0"/>
<text class="f-xs f-bad" x="260.8" y="332.0">Z = 1400</text>
<circle cx="46.0" cy="296.0" r="4.5" class="f-ink"/>
<text class="f-xs f-halo f-l" x="54.0" y="288.0">(0, 0)</text>
<circle cx="230.0" cy="296.0" r="4.5" class="f-ink"/>
<text class="f-xs f-halo " x="230.0" y="286.0">(40, 0)</text>
<circle cx="184.0" cy="204.0" r="9" class="f-g"/>
<circle cx="184.0" cy="204.0" r="4.5" class="f-ink"/>
<text class="f-b f-halo f-l" x="194.0" y="208.0">(30, 20)</text>
<circle cx="138.0" cy="158.0" r="4.5" class="f-ink"/>
<text class="f-xs f-halo f-l" x="148.0" y="160.0">(20, 30)</text>
<circle cx="92.0" cy="135.0" r="4.5" class="f-ink"/>
<text class="f-xs f-halo f-l" x="98.0" y="125.0">(10, 35)</text>
<circle cx="46.0" cy="135.0" r="4.5" class="f-ink"/>
<text class="f-xs f-halo f-l" x="54.0" y="155.0">(0, 35)</text>
</svg>
</figure>
<p class="caption">The blue region keeps the origin side of the four lines. The red dashed line is $Z = 1400$: it touches the region only at $(30, 20)$.</p>

**3. Check.** Each corner passes all four lines. For example $(20, 30)$: $80 \le 80$, $150 \le 150$, $30 \le 35$ and $70 \le 80$.

**4. Table.**

| Corner | $Z = 30x_1 + 25x_2$ |
| --- | --- |
| $(0, 0)$ | 0 |
| $(40, 0)$ | 1200 |
| $(30, 20)$ | **1400** |
| $(20, 30)$ | 1350 |
| $(10, 35)$ | 1175 |
| $(0, 35)$ | 875 |

**5. Answer.** Make 30 articles A and 20 articles B, for a margin of 1400. Heat treatment and material are fully used. There are 10 h of machining and 15 h of finishing left.

### Remember this

- Two axis points per line, then test the origin.
- The region is where every allowed side overlaps.
- The best point is a corner, so list every corner.
- Check each corner in all the lines before using it.
- Unbounded and max: no optimum. Unbounded and min: there is one.

## Key points

- Two variables can be solved graphically.
- The feasible region is where all constraints hold.
- The optimum is at a vertex (or along a side).
- Test the origin to choose the side of each line.
- Compare $Z$ at all vertices of the feasible region.
- Special cases: empty region, unbounded, several optima.
- A feasible solution satisfies every constraint. An optimal solution is a feasible one with the best $Z$.
- Bounded region: optimum exists. Unbounded and max: none. Unbounded and min: it exists.

## Cards

Q: What is the feasible region?
A: The set of points that satisfy all the constraints.

Q: Where is the optimum of an LP?
A: At a vertex of the feasible region.

Q: How do you choose the side of a constraint line?
A: Test a point such as the origin in the inequality.

Q: Factory optimum?
A: $x_1 = 2$, $x_2 = 3$ with $Z = 280$.

Q: Diet optimum?
A: 9 units of P and 3 of Q, for a cost of 300 D.

Q: When are there several optimal solutions?
A: When the objective line is parallel to a side of the region.

Q: What does an empty feasible region mean?
A: The constraints contradict each other, so there is no solution.

Q: Define a feasible solution and an optimal solution.
A: A feasible solution satisfies every constraint, positivity included. An optimal solution is a feasible one with the best value of $Z$.

Q: What is the iso-objective line?
A: The line of points with the same $Z$. Sliding it parallel to itself shows where $Z$ is best.

Q: Unbounded region: when is there still an optimum?
A: For a min with positive costs. For a max, $Z$ can grow forever.

Q: Optimum of max $300x_1 + 200x_2$ (course example)?
A: $(10, 2)$ with $Z = 3400$, where $2x_1 + x_2 = 22$ and $x_1 + x_2 = 12$ cross.

Q: Optimum of DS 2025 exercise 2, max $5x_1 + 4x_2$?
A: $(3, 1.5)$ with $Z = 21$.

Q: Optimum of the artisan, max $30x_1 + 25x_2$?
A: $(30, 20)$ with $Z = 1400$.

Q: Course exercise on carton boxes: which plan maximises the sales?
A: 600 boxes of type 1 and 3 600 of type 2, for 19 800 dollars. The assembly time and the staples are used up; the carton is not.

## Quiz

### What is $Z$ at $(2,3)$ for $Z = 50x_1 + 60x_2$?
- [ ] 250
- [x] 280
- [ ] 310
> $100 + 180 = 280$.

### Where do you look for the optimum?
- [ ] At any interior point
- [x] At the vertices of the region
- [ ] At the origin only
> The sliding line leaves the region at a vertex.

### $(0,0)$ in $x_1 + x_2 \ge 12$ is:
- [ ] True, so the origin side is allowed
- [x] False, so the other side is allowed
- [ ] Undefined
> $0 \ge 12$ is false.

### The vertex $(3.2, 1.8)$ gives which $Z$?
- [x] 268
- [ ] 280
- [ ] 240
> $160 + 108 = 268$, less than 280.

### The lines $2x_1 + x_2 = 22$ and $x_1 + x_2 = 12$ cross at:
- [ ] $(4, 8)$
- [x] $(10, 2)$
- [ ] $(11, 0)$
> Subtracting gives $x_1 = 10$, then $x_2 = 2$.

### A max problem has an unbounded region and $Z = x_1 + x_2$. What can you say?
- [ ] The optimum is at the origin
- [x] There is no finite optimum
- [ ] There are many optimal solutions
> $Z$ keeps growing as you move out into the region.

### The point $(5, 5)$ has a big $Z$ but breaks one constraint. It is:
- [ ] An optimal solution
- [ ] A feasible solution
- [x] Not a solution
> A point that breaks a constraint is outside the feasible region.

## Practice

1. Solve $\max Z = 5x + 3y$ with $3x + 2y \le 30$ and $x, y \ge 0$.
   <details><summary>Solution</summary>

   The vertices are $(0,0)$, $(10,0)$ and $(0,15)$. $Z$ is 0, 50 and 45. The optimum is $(10, 0)$ with $Z = 50$.

   </details>

2. Check that $(4, 8)$ is feasible for the diet and give its cost.
   <details><summary>Solution</summary>

   $2 \cdot 4 + 8 = 16 \ge 16$, $4 + 8 = 12 \ge 12$ and $4 + 24 = 28 \ge 18$. The cost is $80 + 320 = 400$, which is more than 300.

   </details>

3. Solve $\max Z = 3x_1 + 2x_2$ with $x_1 + x_2 \le 4$, $x_1 + 3x_2 \le 6$ and $x_1, x_2 \ge 0$.
   <details><summary>Solution</summary>

   Axis points: $(0, 4)$, $(4, 0)$ for the first line and $(0, 2)$, $(6, 0)$ for the second. The second line's $(6, 0)$ breaks the first, so the region stops at $(4, 0)$.

   The lines cross where $x_1 + x_2 = 4$ and $x_1 + 3x_2 = 6$. Subtract: $2x_2 = 2$, so $x_2 = 1$ and $x_1 = 3$.

   Corners and $Z$: $(0,0)$ 0, $(4, 0)$ 12, $(3, 1)$ 11, $(0, 2)$ 4. The optimum is $(4, 0)$ with $Z = 12$.

   </details>

4. Exam style. Solve $\min Z = 2x_1 + 3x_2$ with $x_1 + x_2 \ge 4$, $x_1 + 3x_2 \ge 6$ and $x_1, x_2 \ge 0$. Is the region bounded?
   <details><summary>Solution</summary>

   The region is on the side away from the origin of both lines, so it is unbounded. It is a min with positive costs, so an optimum exists.

   Corners: $(0, 4)$ on the $x_2$ axis, the crossing $(3, 1)$, and $(6, 0)$ on the $x_1$ axis. $Z$ is 12, 9 and 12. The optimum is $(3, 1)$ with $Z = 9$.

   </details>

5. Show that $\max Z = 2x_1 + 4x_2$ with $x_1 + 2x_2 \le 8$, $x_1 \le 6$ and $x_1, x_2 \ge 0$ has many optimal solutions.
   <details><summary>Solution</summary>

   Corners: $(0, 0)$ 0, $(6, 0)$ 12, $(6, 1)$ 16, $(0, 4)$ 16. Two corners tie at 16.

   $Z = 2(x_1 + 2x_2)$, so the objective line is parallel to $x_1 + 2x_2 = 8$. Every point of the side from $(6, 1)$ to $(0, 4)$ gives $Z = 16$.

   </details>

6. Course exercise. A company has 10 000 m² of carton and makes two types of box. A box of type 1 or 2 needs 1 or 2 m² of carton and 2 or 3 minutes of assembly. Only 200 hours of work are available this week. A type 2 box needs four times as many staples as a type 1 box, and the staples can assemble at most 15 000 type 1 boxes. The boxes sell for 3 dollars and 5 dollars. Write the LP that maximises the sales, then solve it.
   <details><summary>Solution</summary>

   Let $x_1$ and $x_2$ be the numbers of boxes of each type. Turn the hours into minutes: $200 \times 60 = 12\,000$. Count the staples in "type 1 boxes": a type 2 box counts 4.

   $\max Z = 3x_1 + 5x_2$ with $x_1 + 2x_2 \le 10\,000$ (carton), $2x_1 + 3x_2 \le 12\,000$ (time), $x_1 + 4x_2 \le 15\,000$ (staples) and $x_1, x_2 \ge 0$.

   Corners of the region: $(0, 0)$ gives 0, $(6000, 0)$ gives 18 000, $(0, 3750)$ gives 18 750. Time and staples cross where $2x_1 + 3x_2 = 12\,000$ and $x_1 + 4x_2 = 15\,000$. Doubling the second and subtracting gives $5x_2 = 18\,000$, so $x_2 = 3600$ and $x_1 = 600$, with $Z = 1800 + 18\,000 = 19\,800$.

   The best plan is 600 boxes of type 1 and 3 600 of type 2, for 19 800 dollars. The carton line never touches the region: at the optimum only $600 + 7200 = 7800$ m² are used.

   </details>

7. TD 2, exercise 1. Solve graphically $\max Z = 20x_1 + 30x_2$ with $x_1 + 3x_2 \le 18$ (1), $x_1 + x_2 \le 8$ (2), $2x_1 + x_2 \le 14$ (3) and $x_1, x_2 \ge 0$.
   <details><summary>Solution</summary>

   **Lines.** (1) passes through $(0, 6)$ and $(18, 0)$. (2) passes through $(0, 8)$ and $(8, 0)$. (3) passes through $(0, 14)$ and $(7, 0)$. The origin gives $0 \le 18$, $0 \le 8$ and $0 \le 14$, all true, so keep the origin's side of each line.

   **Corners.** On the axes, keep the axis point closest to the origin: $(0, 6)$ on line (1) and $(7, 0)$ on line (3). Then the crossings of neighbouring lines:

   - (1) and (2): subtract to get $2x_2 = 10$, so $x_2 = 5$ and $x_1 = 3$.
   - (2) and (3): subtract to get $x_1 = 6$, so $x_2 = 2$.
   - (1) and (3) cross at $(4.8, 4.4)$, but $4.8 + 4.4 = 9.2 > 8$ breaks (2). It is not a corner.

   | Corner | $Z = 20x_1 + 30x_2$ |
   | --- | --- |
   | $(0, 0)$ | 0 |
   | $(7, 0)$ | 140 |
   | $(6, 2)$ | 180 |
   | $(3, 5)$ | **210** |
   | $(0, 6)$ | 180 |

   **Answer.** The optimum is $x_1 = 3$, $x_2 = 5$, with $Z = 210$. Check: (1) gives $3 + 15 = 18$ and (2) gives $3 + 5 = 8$, both tight. (3) gives $6 + 5 = 11 \le 14$, with 3 left over.

   </details>
