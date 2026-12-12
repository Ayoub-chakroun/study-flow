---
id: lp-modelling
title: Linear programming - modelling
lang: en
minutes: 25
tags: [optimization, linear-programming, modelling]
sources:
  - title: Cours Graphe & Optimisation, partie 1 (formulation, méthode graphique)
    url: https://drive.google.com/file/d/1LCUYL9u7-xiyvozoHO94cpRE4jUlCqwq/view
---

## Learn

**Linear programming** (LP) maximises or minimises a linear function of several variables. The variables are tied together by linear relations called **constraints**. It is a main tool of operations research.

### Three steps to model a problem

1. Identify the **decision variables**: the quantities you must choose.
2. Write the **objective function** $Z$: what you maximise (profit) or minimise (cost).
3. Write the **constraints** as linear equations or inequalities, plus the **positivity** constraints ($x \ge 0$).

### Example 1: maximisation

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

### Example 2: minimisation

An athlete needs at least 16 g of protein, 12 g of vitamins and 18 g of calcium per day. Food P has (2, 1, 1) g and costs 20 D. Food Q has (1, 1, 3) g and costs 40 D.

$$
\min Z = 20x_1 + 40x_2
$$

The constraints are:

- $2x_1 + x_2 \ge 16$ (protein)
- $x_1 + x_2 \ge 12$ (vitamins)
- $x_1 + 3x_2 \ge 18$ (calcium)
- $x_1, x_2 \ge 0$

### Slack variables and the standard form

A **slack variable** is the difference between what is available and what is used. Adding one turns an inequality into an equality.

For the factory the three equalities are:

- $2x_1 + 2x_2 + e_1 = 10$
- $9x_1 + 4x_2 + e_2 = 36$
- $x_1 + 2x_2 + e_3 = 8$

Every $e_i \ge 0$.

The **canonical form** keeps the inequalities. The **standard form** uses equalities with slack variables. The simplex algorithm works on the standard form.

### Common mistakes

- Forgetting the positivity constraints.
- Using $\le$ where the problem says "at least" (it needs $\ge$).

## Learn (beginner)

### What are we doing?

You have a limited amount of stuff, such as hours, kilos or money. You want the best result, such as the most profit or the lowest cost. LP is a recipe for turning such a story into maths.

### Step 1: what can I choose?

Ask: "What does the manager decide each day?" Here it is how many units of A and of B to make. Name them $x_1$ and $x_2$. These are the **decision variables**.

### Step 2: what do I want?

Add up the profit of each product. Each unit of A gives 50 and each unit of B gives 60. So the profit is $50x_1 + 60x_2$. This is the **objective**.

### Step 3: what limits me?

Go through each resource, one line each.

- Raw material $p$: A uses 2 kg and B uses 2 kg. Together at most 10, so $2x_1 + 2x_2 \le 10$.
- The same idea gives the lines for $q$ and for the machine.
- You cannot make a negative number of units, so $x_1 \ge 0$ and $x_2 \ge 0$.

### Max or min: which sign?

- Resources you cannot exceed use $\le$ (maximise profit).
- Needs you must reach use $\ge$ (minimise cost), like the athlete who needs at least 16 g of protein.

### What is a slack variable?

It is the leftover. If the material limit is 10 kg and you use 7 kg, the slack is 3. Adding the leftover to the left side makes both sides equal. That is all a slack variable does.

### Mistakes students make

- Mixing units, such as minutes and hours.
- Forgetting one resource line.

### Check yourself

What is the objective function?

<details><summary>Answer</summary>

The linear function to maximise (profit) or minimise (cost).

</details>

### In one sentence

Choose the unknowns, write the goal, write one line per limit, and add the leftovers to get equalities.

## Key points

- LP: optimise a linear function under linear constraints.
- Model in three steps: variables, objective, constraints.
- Do not forget positivity.
- Maximisation usually has $\le$ constraints. Minimisation with needs has $\ge$.
- A slack variable turns $\le$ into $=$.
- Standard form is equalities plus positive variables.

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

## Practice

1. A juice maker earns 5 per litre of juice A and 3 per litre of juice B. A uses 3 litres of fruit per litre and B uses 2. He has 30 litres of fruit. Write the LP.
   <details><summary>Solution</summary>

   Variables: $x$ litres of A, $y$ litres of B.

   $\max Z = 5x + 3y$ subject to $3x + 2y \le 30$ and $x, y \ge 0$.

   </details>

2. Write the standard form of $\max Z = 50x_1 + 60x_2$ with $x_1 + 2x_2 \le 8$.
   <details><summary>Solution</summary>

   $x_1 + 2x_2 + e_3 = 8$ with $e_3 \ge 0$, and the objective is unchanged.

   </details>
