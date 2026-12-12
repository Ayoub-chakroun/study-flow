---
id: lp-graphical
title: Linear programming - graphical solution
lang: en
minutes: 25
tags: [optimization, linear-programming, graphical]
prereqs: [lp-modelling]
sources:
  - title: Cours Graphe & Optimisation, partie 1 (formulation, méthode graphique)
    url: https://drive.google.com/file/d/1LCUYL9u7-xiyvozoHO94cpRE4jUlCqwq/view
---

## Learn

With **two variables** an LP can be solved on a plane. It builds understanding, even though real problems use the simplex algorithm.

### The three steps

1. Draw the **feasible region**: every point that satisfies all constraints.
2. Draw the **objective line** $Z = c_1x_1 + c_2x_2$ for some value of $Z$.
3. Slide the line in the direction that improves $Z$. The last point of the region it touches is the optimum.

### Drawing a constraint

Turn the inequality into an equality and draw the line through two points. Then test the origin $(0,0)$. If it satisfies the inequality, the region is on the origin's side. Otherwise it is on the other side.

### Key fact

If the optimum exists, it is reached at a **vertex** (corner point) of the feasible region. So you can list the vertices and compare $Z$ at each one.

### Worked example (the factory)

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

### Special cases

- **No solution**: the constraints contradict each other (empty region).
- **Unbounded**: $Z$ can grow forever (possible when the region is open).
- **Many optimal solutions**: the objective line is parallel to a side of the region.

### Common mistakes

- Choosing the wrong side of a line.
- Checking only some vertices.

## Learn (beginner)

### A picture of the problem

Each constraint draws a line and says "stay on this side". The area that satisfies all of them is a shape, usually a polygon. This shape is the **feasible region**: every plan you are allowed to choose.

### Which side?

Pick a test point that is easy, like the origin $(0,0)$. Put it in the inequality. If it is true, the allowed side contains the origin. If it is false, the allowed side is the opposite one.

### Why only the corners?

Imagine the objective as a ruler that you slide across the shape. It leaves the shape at the very last point it touches. That last touch is always a corner, or a whole side if the ruler is parallel to it.

So you do not need to test every point. Test the corners.

### Finding corners

A corner is where two lines meet. Solve the two equations together.

For the factory, the lines $2x_1 + 2x_2 = 10$ and $x_1 + 2x_2 = 8$ meet at $x_1 = 2$ and $x_2 = 3$. Check this point in the third constraint. It passes, so it is a real corner.

### Reading the answer

Put each corner into $Z$ and pick the biggest (or the smallest if you minimise). In the factory, $(2,3)$ gives $50 \cdot 2 + 60 \cdot 3 = 280$. Nothing else beats it.

### Mistakes students make

- Using a corner that breaks another constraint.
- Maximising when the problem says minimise.

### Check yourself

Where is the optimum of an LP?

<details><summary>Answer</summary>

At a vertex of the feasible region.

</details>

### In one sentence

Draw the allowed area, list its corners, and choose the corner with the best $Z$.

## Key points

- Two variables can be solved graphically.
- The feasible region is where all constraints hold.
- The optimum is at a vertex (or along a side).
- Test the origin to choose the side of each line.
- Compare $Z$ at all vertices of the feasible region.
- Special cases: empty region, unbounded, several optima.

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

## Practice

1. Solve $\max Z = 5x + 3y$ with $3x + 2y \le 30$ and $x, y \ge 0$.
   <details><summary>Solution</summary>

   The vertices are $(0,0)$, $(10,0)$ and $(0,15)$. $Z$ is 0, 50 and 45. The optimum is $(10, 0)$ with $Z = 50$.

   </details>

2. Check that $(4, 8)$ is feasible for the diet and give its cost.
   <details><summary>Solution</summary>

   $2 \cdot 4 + 8 = 16 \ge 16$, $4 + 8 = 12 \ge 12$ and $4 + 24 = 28 \ge 18$. The cost is $80 + 320 = 400$, which is more than 300.

   </details>
