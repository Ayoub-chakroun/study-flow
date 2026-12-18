---
id: lp-modelling
title: Linear programming - modelling
lang: en
minutes: 35
tags: [optimization, linear-programming, modelling]
sources:
  - title: Cours Graphe & Optimisation, partie 1 (formulation, méthode graphique)
    url: https://drive.google.com/file/d/1LCUYL9u7-xiyvozoHO94cpRE4jUlCqwq/view
---

## Learn

**Linear programming** (LP) maximises or minimises a linear function of several variables. The variables are tied together by linear relations called **constraints**. It is a main tool of operations research, used for production plans, diets, transport and staffing.

In the exam, modelling is the first exercise and it carries easy points. You read a short story and turn it into maths. Nothing is solved yet, but every later step uses this model, so one wrong coefficient costs the whole exercise.

### Three steps to model a problem

1. Identify the **decision variables**: the quantities you must choose.
2. Write the **objective function** $Z$: what you maximise (profit) or minimise (cost).
3. Write the **constraints** as linear equations or inequalities, plus the **positivity** constraints ($x \ge 0$).

"Linear" means each variable appears alone, multiplied by a number. Terms like $x_1x_2$ or $x_1^2$ are not allowed.

```mermaid
graph LR
  T[Read the story] --> V[Decision variables]
  V --> O[Objective: max or min]
  O --> C[One line per resource or need]
  C --> P[Positivity: x ≥ 0]
```
<p class="caption">The order to follow every time: variables first, then the goal, then one line per limit.</p>

### The general canonical form

The course writes a maximisation problem with $n$ variables and $m$ resources like this:

$$
\max Z = \sum_{j=1}^{n} c_j x_j
$$

$$
\sum_{j=1}^{n} a_{ij} x_j \le b_i \quad (i = 1, \dots, m), \qquad x_j \ge 0
$$

Here $c_j$ is the profit of one unit of product $j$ and $b_i$ is the amount of resource $i$ available. $a_{ij}$ is how much of resource $i$ one unit of product $j$ uses. A minimisation problem in canonical form has $\ge$ constraints instead.

<details><summary>Check yourself: in a factory LP, what does a<sub>23</sub> mean?</summary>

The amount of resource 2 used by one unit of product 3.

</details>

### Example 1: two machines, hours and minutes

This is the first example of the course. A workshop makes products A and B on two machines, $M_1$ and $M_2$. $M_1$ is available 6 hours a day and $M_2$ 8 hours a day.

- One unit of A takes 40 minutes on $M_1$ and 20 minutes on $M_2$. It earns 400.
- One unit of B takes 30 minutes on $M_1$ and 30 minutes on $M_2$. It earns 500.

The times per unit are in minutes but the availability is in hours. Convert first: 6 h = 360 min and 8 h = 480 min. With $x_1$ units of A and $x_2$ units of B per day:

$$
\max Z = 400x_1 + 500x_2
$$

- $40x_1 + 30x_2 \le 360$ (machine $M_1$, in minutes)
- $20x_1 + 30x_2 \le 480$ (machine $M_2$, in minutes)
- $x_1, x_2 \ge 0$

### Example 2: the factory

A factory makes products A and B. Each day it has 8 hours of machine $m$, 10 kg of raw material $p$ and 36 kg of $q$.

- One unit of A needs 2 kg of $p$, 9 kg of $q$ and 1 hour of $m$. It earns 50 D.
- One unit of B needs 2 kg of $p$, 4 kg of $q$ and 2 hours of $m$. It earns 60 D.

Let $x_1$ be the units of A and $x_2$ the units of B per day.

$$
\max Z = 50x_1 + 60x_2
$$

The constraints are:

- $2x_1 + 2x_2 \le 10$ (material $p$)
- $9x_1 + 4x_2 \le 36$ (material $q$)
- $x_1 + 2x_2 \le 8$ (machine $m$)
- $x_1, x_2 \ge 0$

A table makes this reading safer. Put one row per resource and one column per product, then read each row as a constraint.

| Resource | A ($x_1$) | B ($x_2$) | Available |
| --- | --- | --- | --- |
| $p$ (kg) | 2 | 2 | 10 |
| $q$ (kg) | 9 | 4 | 36 |
| $m$ (h) | 1 | 2 | 8 |
| Profit (D) | 50 | 60 | |

<details><summary>Check yourself: which row of the table gives 9x<sub>1</sub> + 4x<sub>2</sub> ≤ 36?</summary>

The row of material $q$: 9 kg per unit of A, 4 kg per unit of B, 36 kg available.

</details>

### Example 3: minimisation (the diet)

An athlete needs at least 16 g of protein, 12 g of vitamins and 18 g of calcium per day. Food P has (2, 1, 1) g and costs 20 D. Food Q has (1, 1, 3) g and costs 40 D.

$$
\min Z = 20x_1 + 40x_2
$$

The constraints are:

- $2x_1 + x_2 \ge 16$ (protein)
- $x_1 + x_2 \ge 12$ (vitamins)
- $x_1 + 3x_2 \ge 18$ (calcium)
- $x_1, x_2 \ge 0$

Here the sign is $\ge$ because each line is a need to reach, not a stock to respect. Read the words: "at least" gives $\ge$, "at most" or "available" gives $\le$, "exactly" gives $=$.

<details><summary>Check yourself: "the finishing work cannot exceed 35 hours". Which sign?</summary>

$\le$. "Cannot exceed" is an upper limit.

</details>

### Slack variables and the standard form

A **slack variable** is the difference between what is available and what is used. Adding one turns an inequality into an equality.

For the factory the three equalities are:

- $2x_1 + 2x_2 + e_1 = 10$
- $9x_1 + 4x_2 + e_2 = 36$
- $x_1 + 2x_2 + e_3 = 8$

Every $e_i \ge 0$. A slack has a meaning: $e_2$ is the number of kg of $q$ left unused.

The course often renames the slacks so that all variables share one name. After $x_1$ and $x_2$ come $x_3 = e_1$, $x_4 = e_2$ and $x_5 = e_3$. The objective gets them with a zero coefficient, $Z = 50x_1 + 60x_2 + 0x_3 + 0x_4 + 0x_5$, because leftovers earn nothing.

The **canonical form** keeps the inequalities. The **standard form** uses equalities with slack variables. The simplex algorithm works on the standard form.

<details><summary>Check yourself: at x<sub>1</sub> = 2, x<sub>2</sub> = 3, what are the three slacks of the factory?</summary>

$e_1 = 10 - 10 = 0$, $e_2 = 36 - 30 = 6$ and $e_3 = 8 - 8 = 0$. Only material $q$ has some left.

</details>

### Worked example: the artisan (DS 2025)

**Task.** An artisan makes articles A and B. A needs 1 h of machining, 3 h of heat treatment and 2 kg of material. B needs 2 h of machining, 3 h of heat treatment, 1 kg of material and 1 h of finishing. The artisan has 80 h of machining, 150 h of heat treatment, 35 h of finishing and 80 kg of material. The margin is 30 for A and 25 for B. Write the LP.

**Step 1: variables.** The artisan chooses how many of each article to make. Let $x_1$ be the number of A and $x_2$ the number of B.

**Step 2: objective.** Each A brings 30 and each B brings 25, and we want the most margin.

$$
\max Z = 30x_1 + 25x_2
$$

**Step 3: table.** Only B goes through finishing, so A gets 0 in that row.

| Resource | A | B | Available |
| --- | --- | --- | --- |
| Machining (h) | 1 | 2 | 80 |
| Heat treatment (h) | 3 | 3 | 150 |
| Finishing (h) | 0 | 1 | 35 |
| Material (kg) | 2 | 1 | 80 |

**Step 4: constraints.** One line per row, all $\le$ because these are stocks.

- $x_1 + 2x_2 \le 80$
- $3x_1 + 3x_2 \le 150$
- $x_2 \le 35$
- $2x_1 + x_2 \le 80$
- $x_1, x_2 \ge 0$

**Check the result.** Count the lines: four resources in the text, four constraints, plus positivity. Test a plan that looks possible, such as $(30, 20)$: $70 \le 80$, $150 \le 150$, $20 \le 35$ and $80 \le 80$. All pass, so the model accepts it. The graphical lesson shows that this point is the optimum, with $Z = 1400$.

### Common mistakes

- **Forgetting the positivity constraints.** They are part of the model and cost points when missing.
- **Using $\le$ where the text says "at least".** That needs $\ge$.
- **Mixing units.** Minutes per unit against hours available gives a wrong line. Convert before writing.
- **Reading the data by columns instead of rows.** Build the table and read one resource per line.
- **Giving a product a coefficient for a step it skips.** In the artisan, A has 0 in the finishing line.
- **Forgetting the zero coefficients of the slacks in $Z$.** They matter later in the simplex tableau.

### In one sentence

Name what you choose, write the goal, build a table with one row per limit, read each row as a constraint, and add positivity.

## Learn (beginner)

### What you will be able to do

- Turn a word problem into a linear program.
- Choose between $\le$, $\ge$ and $=$ from the words of the text.
- Use a table so that no number lands in the wrong place.
- Write the standard form with slack variables.

### Step 1: what can I choose?

Ask: "What does the manager decide each day?" In the factory it is how many units of A and of B to make. Name them $x_1$ and $x_2$. These are the **decision variables**.

<details><summary>Try it: an artisan sells tables and chairs. What are the decision variables?</summary>

The number of tables made ($x_1$) and the number of chairs made ($x_2$).

</details>

### Step 2: what do I want?

Add up the profit of each product. Each unit of A gives 50 and each unit of B gives 60. So the profit is $50x_1 + 60x_2$. This is the **objective**, and you write $\max$ in front because you want it as big as possible.

<details><summary>Try it: food P costs 20 and food Q costs 40. Write the objective.</summary>

$\min Z = 20x_1 + 40x_2$. It is a cost, so you minimise it.

</details>

### Step 3: put the data in a table

Make one row per resource and one column per product. Add a last column for what is available. Fill it straight from the text, one number at a time.

| Resource | A | B | Available |
| --- | --- | --- | --- |
| $p$ (kg) | 2 | 2 | 10 |
| $q$ (kg) | 9 | 4 | 36 |
| $m$ (h) | 1 | 2 | 8 |

<details><summary>Try it: B also needs 1 h of painting and 12 h of painting are available. A is not painted. Add the row.</summary>

Painting (h): A = 0, B = 1, available 12.

</details>

### Step 4: one row becomes one line

Read each row from left to right. Material $p$: A uses 2, B uses 2, at most 10. So $2x_1 + 2x_2 \le 10$. Do the same for every row, then add $x_1 \ge 0$ and $x_2 \ge 0$ because you cannot make a negative number of units.

<details><summary>Try it: write the line for the painting row.</summary>

$x_2 \le 12$. A has 0, so only $x_2$ stays.

</details>

### Step 5: pick the sign from the words

- "Available", "at most", "cannot exceed" give $\le$.
- "At least", "must contain", "needs" give $\ge$.
- "Exactly" gives $=$.

<details><summary>Try it: "the diet must contain at least 12 g of vitamins". Which sign?</summary>

$\ge$. "At least" is a lower limit.

</details>

### Step 6: check the units

If the time per unit is in minutes and the machine is available in hours, convert the hours. 6 hours is 360 minutes. Both sides of a line must use the same unit.

<details><summary>Try it: A takes 40 min on a machine open 6 h a day. B takes 30 min. Write the line.</summary>

$40x_1 + 30x_2 \le 360$.

</details>

### Step 7: slack variables

A slack is the leftover. If the material limit is 10 kg and you use 7 kg, the slack is 3. Adding the leftover to the left side makes both sides equal: $2x_1 + 2x_2 + e_1 = 10$. The course also calls the slacks $x_3$, $x_4$, $x_5$, and they get 0 in $Z$.

<details><summary>Try it: the plan uses 30 kg of q out of 36. What is the slack e<sub>2</sub>?</summary>

$36 - 30 = 6$.

</details>

### Exam recipe: model an LP

1. Write "Let $x_1$ = ..., $x_2$ = ..." in words, with the unit (units per day, kg, litres).
2. Write $\max$ or $\min$ and the objective.
3. Build the table: one row per resource or need.
4. Convert the units if they do not match.
5. Turn each row into a line, with the sign taken from the words.
6. Add $x_1, x_2 \ge 0$.
7. Count: as many lines as resources in the text.

### Exam-style exercise, solved slowly

**Exercise (DS 2025).** An artisan makes articles A and B. A needs 1 h of machining, 3 h of heat treatment and 2 kg of material. B needs 2 h of machining, 3 h of heat treatment, 1 kg of material and 1 h of finishing. Available: 80 h of machining, 150 h of heat treatment, 35 h of finishing and 80 kg of material. Margins: 30 for A and 25 for B. Write the linear program.

**1. Variables.** $x_1$ = number of A made, $x_2$ = number of B made.

**2. Objective.** Margin to make as large as possible: $\max Z = 30x_1 + 25x_2$.

**3. Table.**

| Resource | A | B | Available |
| --- | --- | --- | --- |
| Machining (h) | 1 | 2 | 80 |
| Heat treatment (h) | 3 | 3 | 150 |
| Finishing (h) | 0 | 1 | 35 |
| Material (kg) | 2 | 1 | 80 |

**4. Units.** All times are in hours on both sides, so nothing to convert.

**5. Lines.** Every resource is a stock, so every sign is $\le$.

- $x_1 + 2x_2 \le 80$
- $3x_1 + 3x_2 \le 150$
- $x_2 \le 35$
- $2x_1 + x_2 \le 80$

**6. Positivity.** $x_1, x_2 \ge 0$.

**7. Count.** Four resources, four lines. Done.

### Remember this

- Variables first, then the objective, then the constraints.
- A table with one row per resource stops most mistakes.
- The words choose the sign: "at most" is $\le$, "at least" is $\ge$.
- Same unit on both sides of every line.
- A slack is the leftover and earns 0 in $Z$.

## Key points

- LP: optimise a linear function under linear constraints.
- Model in three steps: variables, objective, constraints.
- Do not forget positivity.
- Maximisation usually has $\le$ constraints. Minimisation with needs has $\ge$.
- A slack variable turns $\le$ into $=$.
- Standard form is equalities plus positive variables.
- Convert units before writing a line, as in hours to minutes.
- Canonical max form: $\max \sum c_j x_j$ with $\sum a_{ij} x_j \le b_i$ and $x_j \ge 0$.

## Cards

Q: What is a decision variable?
A: A quantity to choose, whose best value the problem must find.

Q: What is the objective function?
A: The linear function to maximise (profit) or minimise (cost).

Q: Three steps to model an LP?
A: Identify the variables, write the objective, write the constraints.

Q: What are positivity constraints?
A: $x_i \ge 0$, which forbid negative quantities.

Q: What is a slack variable?
A: The unused part of a resource, added to make an inequality an equality.

Q: Canonical versus standard form?
A: Canonical keeps inequalities. Standard uses equalities with slack variables.

Q: Which sign for "at least 16 g of protein"?
A: $\ge$.

Q: In $\sum a_{ij} x_j \le b_i$, what are $a_{ij}$ and $b_i$?
A: $a_{ij}$ is the amount of resource $i$ used by one unit of product $j$. $b_i$ is the amount of resource $i$ available.

Q: A unit takes 40 min on a machine open 6 h a day. What goes on the right side?
A: 360, because the hours must be converted to minutes.

Q: What coefficient does a slack variable get in $Z$?
A: 0, because a leftover earns nothing.

Q: The artisan's LP (DS 2025)?
A: $\max Z = 30x_1 + 25x_2$ with $x_1 + 2x_2 \le 80$, $3x_1 + 3x_2 \le 150$, $x_2 \le 35$, $2x_1 + x_2 \le 80$, $x_1, x_2 \ge 0$.

## Quiz

### The limit is 10 kg of material and a unit of A uses 2 kg. What is the constraint term for A?
- [ ] $x_1 \ge 2$
- [x] $2x_1$ on the left of a $\le 10$ line
- [ ] $10x_1$
> Each unit uses 2 kg, so $x_1$ units use $2x_1$ kg.

### What does the slack variable $e_1$ equal if $2x_1 + 2x_2 = 7$ and the limit is 10?
- [ ] 7
- [x] 3
- [ ] 10
> It is the difference: $10 - 7 = 3$.

### Which sign fits "the diet must contain at least 12 g of vitamins"?
- [ ] $\le$
- [x] $\ge$
- [ ] $=$
> "At least" is a lower bound.

### Why add $x_i \ge 0$?
- [x] Negative quantities make no sense
- [ ] To make the problem bigger
- [ ] Because it is optional
> The model must match reality.

### A takes 40 min and B takes 30 min on $M_1$, which is open 6 h a day. Which line is right?
- [ ] $40x_1 + 30x_2 \le 6$
- [x] $40x_1 + 30x_2 \le 360$
- [ ] $40x_1 + 30x_2 \ge 360$
> 6 hours is 360 minutes, and the machine time is an upper limit.

### Only B needs finishing, 1 h per unit, with 35 h available. What is the line?
- [ ] $x_1 + x_2 \le 35$
- [x] $x_2 \le 35$
- [ ] $x_1 \le 35$
> A skips finishing, so its coefficient is 0.

### After renaming, which variable is the slack of the second constraint of the factory?
- [ ] $x_2$
- [ ] $x_3$
- [x] $x_4$
> $x_1$ and $x_2$ are the products, then $x_3$, $x_4$, $x_5$ are the slacks of lines 1, 2 and 3.

## Practice

1. A juice maker earns 5 per litre of juice A and 3 per litre of juice B. A uses 3 litres of fruit per litre and B uses 2. 30 litres of fruit are available. Write the LP.
   <details><summary>Solution</summary>

   Variables: $x$ litres of A, $y$ litres of B.

   $\max Z = 5x + 3y$ subject to $3x + 2y \le 30$ and $x, y \ge 0$.

   </details>

2. Write the standard form of $\max Z = 50x_1 + 60x_2$ with $x_1 + 2x_2 \le 8$.
   <details><summary>Solution</summary>

   $x_1 + 2x_2 + e_3 = 8$ with $e_3 \ge 0$, and the objective is unchanged.

   </details>

3. Write the full standard form of the course's first example, $\max Z = 400x_1 + 500x_2$ with $40x_1 + 30x_2 \le 360$ and $20x_1 + 30x_2 \le 480$. Name the slacks $x_3$ and $x_4$.
   <details><summary>Solution</summary>

   $\max Z = 400x_1 + 500x_2 + 0x_3 + 0x_4$ with $40x_1 + 30x_2 + x_3 = 360$, $20x_1 + 30x_2 + x_4 = 480$ and $x_1, x_2, x_3, x_4 \ge 0$.

   </details>

4. Exam style. A company makes desks and shelves. A desk needs 3 h of cutting and 2 h of assembly. A shelf needs 1 h of cutting and 2 h of assembly. Each week there are 60 h of cutting and 40 h of assembly, and at least 5 shelves must be made. A desk earns 40 and a shelf earns 20. Write the LP.
   <details><summary>Solution</summary>

   $x_1$ = desks per week, $x_2$ = shelves per week.

   $\max Z = 40x_1 + 20x_2$ with $3x_1 + x_2 \le 60$ (cutting), $2x_1 + 2x_2 \le 40$ (assembly), $x_2 \ge 5$ (minimum of shelves) and $x_1, x_2 \ge 0$.

   The minimum order is the only $\ge$ line, because "at least" is a lower limit.

   </details>

5. A breeder mixes two feeds. Feed F1 costs 3 per kg and contains 2 units of protein and 1 of fat. Feed F2 costs 2 per kg and contains 1 unit of protein and 1 of fat. The mix needs at least 8 units of protein and at least 6 of fat. Write the LP.
   <details><summary>Solution</summary>

   $x_1$ = kg of F1, $x_2$ = kg of F2.

   $\min Z = 3x_1 + 2x_2$ with $2x_1 + x_2 \ge 8$ (protein), $x_1 + x_2 \ge 6$ (fat) and $x_1, x_2 \ge 0$.

   </details>
