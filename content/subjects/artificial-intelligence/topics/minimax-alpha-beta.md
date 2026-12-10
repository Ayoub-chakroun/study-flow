---
id: minimax-alpha-beta
title: Two-player games, minimax and alpha-beta
lang: en
minutes: 30
tags: [games, minimax, alpha-beta, ai]
prereqs: [state-space-search]
---

## Learn

### Two-player games

We study games with these properties:

- two players move in turn;
- the whole situation is visible (complete information);
- there is no chance;
- one player's gain is the other's loss (**zero sum**).

Examples: tic-tac-toe, checkers, chess. Games with hidden information (poker, bridge) need probabilities.

A game is a search problem with four parts:

- an **initial state**;
- a **transition function** (the legal moves);
- a **goal test** (terminal positions);
- a **utility function** (+1 for a win of the first player, -1 for a loss, 0 for a draw).

The opponent chooses half of the moves. So a solution is a **strategy**, not a single path: a reply to every possible opponent move.

### Minimax

Call the player we want to win **MAX** and the opponent **MIN**. MAX picks the move that maximises the utility. MIN picks the move that minimises it.

The tree alternates levels of MAX and MIN nodes. The **minimax value** of a node is:

- the utility, if the node is terminal;
- the **maximum** of the children's values, at a MAX node;
- the **minimum** of the children's values, at a MIN node.

The root's value is what MAX can guarantee against a perfect opponent. MAX plays the move leading to the child with that value.

### Alpha-beta pruning

Minimax visits every node. Alpha-beta gives **the same result** but skips branches that cannot change it. It carries two numbers:

- **α**: the best value MAX can already guarantee (starts at -∞);
- **β**: the best value MIN can already guarantee (starts at +∞).

Pass α and β down. At each node:

- At a MAX node, raise α with each child's value.
- At a MIN node, lower β with each child's value.
- If **α ≥ β**, stop examining the other children (**cut**).

### Worked example (course exercise 1)

The root a is MAX. Its children b, c, d are MIN, and below them are MAX nodes. The leaves, from left to right, are 4 8 | 8 3 | 7 9 | 4 1 | 0 5 | 7 8 | 1 5.

Minimax values:

- b: e = max(4, 8) = 8 and f = max(8, 3) = 8, so b = min(8, 8) = 8.
- c: g = max(7, 9) = 9, h = max(4, 1) = 4 and i = max(0, 5) = 5, so c = min(9, 4, 5) = 4.
- d: j = max(7, 8) = 8 and k = max(1, 5) = 5, so d = min(8, 5) = 5.
- Root: max(8, 4, 5) = **8**. MAX plays the first move towards b.

Try both algorithms on the same tree:

<visual name="minimax-tree"></visual>

Alpha-beta cuts, with children visited left to right:

1. In f, after the first leaf 8, α = 8 and β = 8 (from b), so the leaf **3 is cut**.
2. In c, after h = 4, β = 4 is below α = 8, so node **i is cut**.
3. In d, after j = 8, α = 8 and β = 8, so node **k is cut**.

Only 9 of the 14 leaves are examined, and the answer is still 8. (The printed correction shows g = 7. It should be max(7, 9) = 9, but it does not change c or the root.)

### Does the order of children matter?

For minimax, no: every node is visited anyway. For alpha-beta, **yes**.

- With the best moves first, cuts happen early. In the best case the search looks at only about the square root of the nodes of plain minimax.
- In the worst order nothing is cut.
- In the TD's exercise 3, the direction of traversal (left to right or right to left) is recognised by where the first cuts appear.

## Learn (beginner)

### Two players, one number

Imagine a game that ends with a score. You want the score high, your opponent wants it low. You assume your opponent is clever and always picks the move that is worst for you. Then you pick the move that is best against that. That is minimax: **max of the mins**.

### A pizza choice

You pick one of three doors. Behind each door, your sister picks one of two boxes, and the value of the box goes to you. She picks the smaller. So for each door you look at the worst case (the min of the boxes), and you open the door with the best worst case (the max).

### Alpha-beta: why look further?

Suppose door 1 guarantees you 8. At door 2, your sister's first box shows 4. She will pick 4 or less, so door 2 is worse than door 1. You do not need to open her other boxes. Skipping them is a cut.

### Check yourself

What does a MIN node compute?

<details><summary>Answer</summary>

The minimum of its children's values.

</details>

### In one sentence

Minimax picks the move whose worst case is best, and alpha-beta does the same work but skips the branches that cannot matter.

## Key points

- Zero-sum, complete information games are searched as trees with MAX and MIN levels.
- MAX takes the maximum of children, MIN the minimum.
- Alpha-beta: α is MAX's guaranteed value, β is MIN's. Cut when α ≥ β.
- Alpha-beta returns the same root value as minimax, with fewer nodes.
- Good move ordering makes alpha-beta much faster.
- Course tree: root value 8 and 9 of 14 leaves examined.

## Cards

Q: What does a MAX node compute?
A: The maximum of its children's values.

Q: What does a MIN node compute?
A: The minimum of its children's values.

Q: What is the minimax value of the root?
A: The utility MAX can guarantee against a perfect opponent.

Q: What are alpha and beta?
A: Alpha is the best value MAX can already guarantee (starts at -infinity). Beta is the best value MIN can already guarantee (starts at +infinity).

Q: When does alpha-beta cut?
A: When alpha is greater than or equal to beta.

Q: Does alpha-beta change the result of minimax?
A: No, it returns the same value but visits fewer nodes.

Q: Does the order of the children matter?
A: Not for minimax. For alpha-beta, exploring good moves first creates more cuts.

Q: What kind of games does minimax handle?
A: Two-player, zero-sum, complete information, no chance.

## Quiz

### A MIN node has children 9, 4, 5. What is its value?
- [ ] 9
- [x] 4
- [ ] 5
> MIN takes the minimum.

### At a MIN node, alpha is 8 and the first child returns 4. What happens?
- [ ] Continue with the other children
- [x] Cut the other children
- [ ] Return 8
> β becomes 4, so α ≥ β: nothing more can raise the value above 4, and MAX already has 8.

### Alpha-beta compared to minimax...
- [ ] Gives a better value
- [x] Gives the same value with fewer nodes
- [ ] Is only for chess
> Pruning never changes the root value.

## Practice

1. Compute the minimax value of a MAX root with MIN children [3, 5], [2, 9] and [4, 1] (leaves).
   <details><summary>Solution</summary>

   The MIN children give min(3, 5) = 3, min(2, 9) = 2 and min(4, 1) = 1. The root is max(3, 2, 1) = 3.

   </details>

2. Apply alpha-beta (left to right) to the same tree. Which leaves are cut?
   <details><summary>Solution</summary>

   First MIN child: leaves 3 and 5, value 3, so α at the root becomes 3. Second child: first leaf is 2, so β = 2 and α = 3 ≥ 2, so the leaf 9 is cut. Third child: first leaf 4 gives β = 4 which is more than α, so we also need 1: min is 1, no cut. The root value is 3, and one leaf (9) was skipped.

   </details>

3. Why can MAX not just follow a path like in A*?
   <details><summary>Solution</summary>

   The opponent chooses every second move, so MAX cannot control the path. It needs a strategy that answers all the opponent's possible moves, which minimax computes.

   </details>
