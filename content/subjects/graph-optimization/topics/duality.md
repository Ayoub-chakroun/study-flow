---
id: duality
title: Duality in linear programming
lang: en
minutes: 25
tags: [optimization, linear-programming, duality]
prereqs: [simplex]
---

## Learn

Every LP, called the **primal** (P), has a twin LP called its **dual** (D). The dual is built only from the data of the primal. The two share the same optimal value, so you can solve whichever is easier.

### Meaning of the dual

The dual looks for the best combination of the constraint right-hand sides that gives the best possible **bound** on the objective. For a maximisation (P) it gives the best upper bound.

### Rules of dualisation

| Primal (max) | Dual (min) |
| --- | --- |
| objective coefficients $c_j$ | right-hand sides of the dual constraints |
| right-hand sides $b_i$ | objective coefficients of the dual |
| constraint $i$ of type $\le$ | variable $y_i \ge 0$ |
| constraint $i$ of type $=$ | variable $y_i$ free |
| variable $x_j \ge 0$ | constraint $j$ of type $\ge$ |
| matrix $A$ | transposed matrix $A^T$ |

For a primal minimisation, the roles of max and min are swapped, and $\ge$ constraints give $y_i \ge 0$.

### Example: the factory

Primal:

- $\max Z = 50x_1 + 60x_2$
- $2x_1 + 2x_2 \le 10$
- $9x_1 + 4x_2 \le 36$
- $x_1 + 2x_2 \le 8$
- $x_1, x_2 \ge 0$

Dual, with one variable $y_i$ per primal constraint:

- $\min W = 10y_1 + 36y_2 + 8y_3$
- $2y_1 + 9y_2 + y_3 \ge 50$
- $2y_1 + 4y_2 + 2y_3 \ge 60$
- $y_1, y_2, y_3 \ge 0$

### Key properties

- **Weak duality**: for feasible points, $Z \le W$ (maximisation primal).
- **Strong duality**: if one problem has an optimum, so does the other, and the optimal values are equal.
- The variable $y_i$ is the **shadow price** of resource $i$: how much $Z$ grows for one more unit of that resource.

For the factory, the optimal dual is $y = (20, 0, 10)$ with $W = 10 \cdot 20 + 8 \cdot 10 = 280$. This equals the primal optimum $Z = 280$. These are the values in the last $Z$ row of the simplex tableau, under $e_1$, $e_2$, $e_3$.

Reading it: one more kg of material $p$ is worth 20 D. One more hour of machine $m$ is worth 10 D. One more kg of $q$ is worth 0, because $q$ is not used up.

### Complementary slackness

At the optimum, for each pair (constraint, variable):

- if a primal constraint is **not tight**, its dual variable is 0 ($q$ has slack 6, so $y_2 = 0$);
- if a dual variable is $> 0$, its primal constraint is tight ($y_1, y_3 > 0$, so $p$ and $m$ are tight);
- the same holds the other way, between primal variables and dual constraints.

This lets you find the solution of one problem from the other.

### Common mistakes

- Forgetting to swap max and min.
- Transposing the matrix wrongly.

## Learn (beginner)

### Two sides of one coin

The factory owner asks: "How many units should I make?" That is the primal.

A buyer asks: "What is the lowest price I can offer for the factory's materials and machine time?" The owner must not be worse off than by producing. That is the dual. The buyer's variables are prices.

At the best point, both questions give the same number: 280.

### How to build the dual

Follow the table, step by step.

1. Max becomes min.
2. Every primal constraint becomes one dual variable.
3. Every primal variable becomes one dual constraint.
4. The profits $50, 60$ move to the right-hand sides. The limits $10, 36, 8$ move to the objective.
5. Flip the table of numbers: rows become columns.

### Shadow prices

The dual answer $(20, 0, 10)$ tells you how valuable each resource is.

- Material $p$ is valuable: 20 D per extra kg.
- Machine time is valuable: 10 D per extra hour.
- Material $q$ is worth nothing more, because you already have 6 kg left over.

### Why the leftover has price 0

If you do not use up a resource, getting more of it changes nothing. So its price is 0. That is complementary slackness in plain words.

### Mistakes students make

- Mixing up which table row becomes which dual constraint.
- Expecting the two answers to differ. They are always equal at the optimum.

### Check yourself

What happens to $c$ and $b$ in the dual?

<details><summary>Answer</summary>

They swap roles: $b$ becomes the objective and $c$ becomes the right-hand side.

</details>

### In one sentence

The dual turns "how much to make" into "what is each resource worth", and both give the same optimal value.

## Key points

- Every LP has a dual built from the same data.
- Max becomes min. $c$ and $b$ swap roles. $A$ is transposed.
- Weak duality: $Z \le W$. Strong duality: equal at the optimum.
- Dual variables are shadow prices of the resources.
- Complementary slackness: a slack constraint has a zero dual variable.
- Factory: $y = (20, 0, 10)$, $W = 280$.

## Cards

Q: What is the dual of a maximisation with $\le$ constraints?
A: A minimisation with $\ge$ constraints and non-negative variables.

Q: What happens to $c$ and $b$ in the dual?
A: They swap roles: $b$ becomes the objective and $c$ becomes the right-hand side.

Q: What does the dual matrix equal?
A: The transpose $A^T$ of the primal matrix.

Q: Strong duality?
A: If one problem has an optimal solution, so does the other, with the same optimal value.

Q: Weak duality?
A: Any feasible dual value is an upper bound on any feasible primal value (maximisation).

Q: What is a shadow price?
A: The gain in the objective for one more unit of a resource, equal to the dual variable.

Q: Complementary slackness?
A: A constraint with slack has a zero dual variable, and a positive dual variable means a tight constraint.

Q: Factory dual optimum?
A: $y = (20, 0, 10)$ with $W = 280$.

## Quiz

### The primal is $\max$ with three $\le$ constraints and two variables. How many variables and constraints in the dual?
- [ ] 2 variables and 3 constraints
- [x] 3 variables and 2 constraints
- [ ] 3 variables and 3 constraints
> One dual variable per primal constraint, one dual constraint per primal variable.

### What is the dual objective for the factory?
- [ ] $\min 50y_1 + 60y_2$
- [x] $\min 10y_1 + 36y_2 + 8y_3$
- [ ] $\max 10y_1 + 36y_2 + 8y_3$
> The limits $b$ become the objective, and the direction becomes min.

### The material $q$ has 6 kg unused. What is its shadow price?
- [x] 0
- [ ] 6
- [ ] 36
> A resource that is not used up has no extra value.

### At the optimum, $Z$ and $W$ are:
- [ ] $Z < W$
- [x] Equal
- [ ] $Z > W$
> Strong duality: both optimal values are the same.

## Practice

1. Write the dual of $\min Z = 20x_1 + 40x_2$ with $2x_1 + x_2 \ge 16$, $x_1 + x_2 \ge 12$, $x_1 + 3x_2 \ge 18$ and $x_1, x_2 \ge 0$.
   <details><summary>Solution</summary>

   $\max W = 16y_1 + 12y_2 + 18y_3$ with $2y_1 + y_2 + y_3 \le 20$, $y_1 + y_2 + 3y_3 \le 40$ and $y \ge 0$.

   </details>

2. Check that $y = (20, 0, 10)$ is feasible for the factory dual.
   <details><summary>Solution</summary>

   First constraint: $40 + 0 + 10 = 50 \ge 50$. Second: $40 + 0 + 20 = 60 \ge 60$. Both hold with equality. $W = 200 + 0 + 80 = 280$.

   </details>
