---
id: state-space-search
title: State space search, BFS and DFS
lang: en
minutes: 25
tags: [search, state-space, bfs, dfs, ai]
prereqs: [ai-foundations]
---

## Learn

### Formulating a problem

To solve a problem by search we describe it as a **state space**:

- the **initial state**;
- the **goal test** (or final states);
- a **general form** of a state (what a state looks like and which values are allowed);
- the **operators** (successor function): the actions, each giving a new state;
- a **cost function** (often 1 per action).

The states and operators form a **state graph** (or a tree if we unfold it). A **solution** is a path from the initial state to a goal state.

### Uninformed search

- **Breadth-first search (BFS)** expands the shallowest nodes first, level by level, using a **queue**. It finds a solution with the fewest steps (optimal when each action costs 1), but it stores a whole level, so memory is large.
- **Depth-first search (DFS)** goes down one branch as far as possible, then backtracks, using a **stack** (or recursion). It uses little memory and is good when solutions are deep leaves, but it can loop forever without a visited list and does not give the shortest path.

Always keep a list of visited states to avoid cycles.

### Example: missionaries and cannibals

Three missionaries and three cannibals must cross a river in a boat holding two people. On each bank that has missionaries, cannibals must not outnumber them.

- **State:** (c, m, side) with c cannibals and m missionaries on the left bank and the boat on the left or right.
- **Initial:** (3, 3, left). **Goal:** (0, 0, right).
- **Operators:** carry 1 or 2 people across: (1c), (2c), (1m), (2m), (1c + 1m).
- **Legal state:** m = 0 or c ≤ m on the left, and the same condition on the right (3 - c, 3 - m).

Running BFS on this space gives **16 reachable legal states** and the shortest solution has **11 crossings**. There are exactly four different 11-step solutions. The state space is small, so any search works.

### Other formulations (TD 2)

**Map colouring with four colours.** Initial state: no region coloured. Goal: all regions coloured and no two neighbours share a colour. Successor: colour one uncoloured region with a colour not used by its neighbours. Cost: one per assignment.

**Finding the bad record in a file.** Initial state: all records. Goal: a single record that triggers the error. Successor: test the first half of the records, and if it passes go to the second half (binary search). Cost: number of runs.

**Matchstick game (two piles of 3, remove 1 or 2 matches from one pile, whoever takes the last match loses).** State: (a, b). Initial state: (3, 3). Operators: (a - 1, b), (a - 2, b), (a, b - 1), (a, b - 2). The player who moves to (0, 0) loses. Searching the whole graph shows that the first player wins by removing 2 matches from one pile, leaving (1, 3), from which the player to move always loses.

**8 queens.** Formulation 1: state is any arrangement of queens, start with none, add a queen to any square, goal when 8 queens are not attacking each other. Formulation 2 starts with all queens in column 1 and moves one queen at a time. A better formulation adds one queen per column in a non-attacked square, which shrinks the space dramatically.

**Comparison.** BFS is complete and optimal for unit costs but uses a lot of memory. DFS uses little memory. When the solution is in the leaves, as for the cannibals and the queens, DFS reaches it with less effort.

## Learn (beginner)

### A maze

Imagine a maze. A state is where you are standing. An action is a step to a neighbouring cell. The goal is the exit. Search is just trying steps in a clever order.

### BFS: the ripple

Drop a stone in water. The ripple spreads equally in all directions, one ring at a time. BFS is the same: first all cells at distance 1, then at distance 2, and so on. The first time it touches the exit, you have the shortest way.

### DFS: the explorer

Walk down one corridor until you hit a dead end, then go back to the last crossroads and try another. You use little memory, you do not remember rings, but you may take a long road to the exit.

### Why a visited list?

Without a note of where you have been, you may walk in circles forever.

### Check yourself

Which data structure does DFS use?

<details><summary>Answer</summary>

A stack, or recursion.

</details>

### In one sentence

A search problem is states plus actions, BFS looks at everything close first, DFS dives deep first.

## Key points

- A problem: initial state, goal test, state form, operators, cost.
- BFS uses a queue, finds the shortest path (unit costs), needs lots of memory.
- DFS uses a stack, little memory, no shortest-path guarantee, can loop.
- Keep a visited list.
- Missionaries and cannibals: 16 legal states, 11 crossings, 4 solutions.

## Cards

Q: Which data structure does BFS use?
A: A queue (first in, first out).

Q: Which data structure does DFS use?
A: A stack, or recursion.

Q: Is BFS optimal?
A: Yes when every action has the same cost: it finds the solution with the fewest steps.

Q: Why is DFS risky?
A: It may loop forever on cycles and it does not guarantee the shortest solution.

Q: Components of a state space formulation?
A: Initial state, goal test, general form of states, operators and a cost function.

Q: How many crossings does the 3 missionaries, 3 cannibals problem need at least?
A: 11 crossings.

Q: Why keep a visited list?
A: To avoid exploring the same state again and looping.

Q: Why is the better 8 queens formulation faster?
A: It adds one queen per column only in non-attacked squares, so far fewer states are generated.

## Quiz

### Which search finds the path with the fewest steps?
- [x] BFS
- [ ] DFS
- [ ] Neither
> BFS explores level by level.

### Which has the lower memory use?
- [ ] BFS
- [x] DFS
- [ ] Both are the same
> DFS keeps only the current branch.

### Missionaries and cannibals: which state is illegal?
- [ ] (1 cannibal, 3 missionaries) on a bank
- [x] (2 cannibals, 1 missionary) on a bank
- [ ] (2 cannibals, 0 missionaries) on a bank
> If there is a missionary, cannibals must not outnumber them. With no missionaries it is fine.

## Practice

1. Formulate the four-queens problem as a state space.
   <details><summary>Solution</summary>

   State: a placement of queens in the first k columns, one per column, none attacking another. Initial state: no queens. Operator: place a queen in the next column in a row not attacked by earlier queens. Goal: 4 queens placed. Cost: 1 per placement. Two solutions exist: rows (2, 4, 1, 3) and (3, 1, 4, 2).

   </details>

2. In BFS on a tree with branching factor 2, how many nodes are in level 5?
   <details><summary>Solution</summary>

   Level d has 2^d nodes, so level 5 has 32 nodes. The queue may hold all of them, which is why BFS needs so much memory.

   </details>
