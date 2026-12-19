---
id: dfa-minimization
title: Minimising a DFA
lang: en
minutes: 30
tags: [language-theory, chapter-4, automata]
prereqs: [nfa-determinization]
sources:
  - title: THL chapitre 4, automates finis (partie 2)
    url: https://drive.google.com/file/d/1OunAaQbfR3PbZeJR0aPYH_fS-r6EeGZD/view
---

## Learn

A DFA can have more states than it needs. **Minimising** it builds the smallest DFA that accepts the same language, by merging equivalent states.

Two states are **equivalent** if, from either one, the same words lead to a final state.

### Step 0: remove unreachable states

Delete every state that cannot be reached from the initial state.

### The algorithm (partition refinement)

1. Make two classes: the final states $F$, and the other states $Q \setminus F$.
2. A class is **consistent** for a symbol $a$ if all its states go, on $a$, into the same class. If a class is not consistent, split it.
3. Repeat step 2 until no class can be split.

Each final class becomes one state of the minimal DFA. The initial state is the class containing the old initial state. The final states are the classes containing old final states.

**Course example.** Initial state 1, final states $\{1, 2\}$, alphabet $\{a, b\}$.

```graph
1 at 1 0
2 at 2.6 0
3 at 4.2 0
6 at 0 1
5 at 1 2
4 at 2.6 2
7 at 1 3.2
start 1
final 1 2
1 -> 2 a
1 -> 5 b
2 -> 2 a
2 -> 4 b
3 -> 3 a
3 -> 2 b
4 -> 5 a
4 -> 3 b
5 -> 4 a
5 -> 6 b
6 -> 6 a
6 -> 1 b
7 -> 5 a
7 -> 7 b
```
<p class="caption">The DFA of the course. No arrow enters state 7.</p>

**Step 0: unreachable states.** From 1 we reach 2 and 5. From 2 we reach 4, from 4 we reach 3, and from 5 we reach 6. No arrow enters 7, so 7 is unreachable and we delete it.

| State | a | b |
| --- | --- | --- |
| 1 | 2 | 5 |
| 2 | 2 | 4 |
| 3 | 3 | 2 |
| 4 | 5 | 3 |
| 5 | 4 | 6 |
| 6 | 6 | 1 |

**Iteration 1.** Start with $A = \{1, 2\}$ (final) and $B = \{3,4,5,6\}$. Next to each move, write the class it lands in, as the course does with $2 \in A$.

| State | a | b |
| --- | --- | --- |
| 1 | $2 \in A$ | $5 \in B$ |
| 2 | $2 \in A$ | $4 \in B$ |
| 3 | $3 \in B$ | $2 \in A$ |
| 4 | $5 \in B$ | $3 \in B$ |
| 5 | $4 \in B$ | $6 \in B$ |
| 6 | $6 \in B$ | $1 \in A$ |

$A$ is consistent: states 1 and 2 both give $(A, B)$. $B$ is not: 3 and 6 give $(B, A)$, but 4 and 5 give $(B, B)$. Split it into $B = \{3, 6\}$ and $C = \{4, 5\}$.

**Iteration 2.** With $A = \{1,2\}$, $B = \{3,6\}$, $C = \{4,5\}$: states 1 and 2 go to $(A, C)$, states 3 and 6 to $(B, A)$, states 4 and 5 to $(C, B)$. Every class is consistent, so we stop.

The minimal DFA has 3 states. The initial state is the class of the old initial state, $A$. The final states are the classes that hold an old final state: only $A$.

| State | a | b |
| --- | --- | --- |
| $A$ (initial, final) | $A$ | $C$ |
| $B$ | $B$ | $A$ |
| $C$ | $C$ | $B$ |

```graph
A as "A = {1,2}" at 0 1
C as "C = {4,5}" at 1.8 0
B as "B = {3,6}" at 3.6 1
start A
final A
A -> A a
C -> C a
B -> B a
A -> C b
C -> B b
B -> A b
```

<p class="caption">Seven states became three: one was unreachable, and the other six merge into three classes. The language is unchanged.</p>

<details><summary>Check yourself: in a DFA with finals {2,3}, states 2 and 3 both go to 3 on a and to 2 on b. Can they be merged?</summary>

Yes. They are both final and behave the same on every symbol, so they are equivalent.

</details>

### Exam example: an unreachable state, then two iterations

**Task.** Minimise this DFA over $\{a, b\}$. The initial state is 0 and the final states are $\{3, 4\}$. Justify each step.

| State | a | b |
| --- | --- | --- |
| 0 | 1 | 2 |
| 1 | 1 | 3 |
| 2 | 1 | 4 |
| 3 | 1 | 4 |
| 4 | 1 | 4 |
| 5 | 3 | 0 |

**Step 0, reachable states.** From 0 we reach 1 and 2. From 1 we reach 3, and from 2 we reach 4. No arrow enters 5, so 5 is unreachable and we delete it.

**Start.** $F = \{3, 4\}$ and $N = \{0, 1, 2\}$. A final state and a non-final state can never be merged, because $\varepsilon$ is accepted from one only.

**Iteration 1.** Write the class of each move.

| State | class on a | class on b |
| --- | --- | --- |
| 0 | N | N |
| 1 | N | F |
| 2 | N | F |
| 3 | N | F |
| 4 | N | F |

In $F$, states 3 and 4 give the same pair $(N, F)$, so $F$ stays. In $N$, state 0 gives $(N, N)$ but 1 and 2 give $(N, F)$. Split $N$ into $P = \{0\}$ and $Q = \{1, 2\}$.

**Iteration 2.** State 1 goes to $(Q, F)$ and state 2 goes to $(Q, F)$. States 3 and 4 both go to $(Q, F)$. No class splits, so we stop.

| State | a | b |
| --- | --- | --- |
| $P$ (initial) | $Q$ | $Q$ |
| $Q$ | $Q$ | $F$ |
| $F$ (final) | $Q$ | $F$ |

Six states became three. The language is the words of length at least 2 that end with $b$.

<details><summary>Check yourself: why can't P and Q be merged, even though neither is final?</summary>

From $Q$, the word $b$ leads to a final state. From $P$, the word $b$ leads to $Q$, which is not final. One word separates them, so they are different.

</details>

### Common mistakes

- **Forgetting the unreachable states.** Remove them first, as state 7 in the course example, and say why.
- **Starting with the wrong classes.** Always begin with finals against non-finals.
- **Checking one letter only.** A class can agree on $a$ and disagree on $b$, so check every letter.
- **Minimising an incomplete DFA.** Add the sink state first, then minimise.
- **Giving only the final table.** The exam wants each iteration and the reason for each split.

### In one sentence

Remove the unreachable states, split finals from non-finals, then keep splitting every class whose states go to different classes.

## Learn (beginner)

### What you will be able to do

- Remove the unreachable states of a DFA, and say why each one goes.
- Sort the states into classes, iteration by iteration, and justify each split.
- Build the table and the drawing of the minimal DFA.
- Complete a DFA with a sink before you minimise it.

### Step 1: why minimise?

Two automata can recognise exactly the same language with a different number of states. **Minimising** means finding the smallest one. It removes useless states and merges the states that do the same job.

Think of a company with two help desks that answer every question the same way. You can close one and send everybody to the other: nobody notices. Two such states are called **equivalent**.

The result is easier to read, to draw and to program. The language does not change.

<details><summary>Try it: two final states both go to state 3 on a and to state 2 on b. Can they be merged?</summary>

Yes. They are both final, and on every letter they go to the same place. From either one, the same words lead to a final state.

</details>

### Step 2: remove the unreachable states

A state is **unreachable** (inaccessible) when no path leads to it from the initial state. No word can ever use it, so delete it first.

To find them, start from the initial state and follow every arrow. Write down each state you reach. The states never written down are unreachable.

Here is the course automaton. The initial state is 1, and the final states are 1 and 2.

```graph
1 at 1 0
2 at 2.6 0
3 at 4.2 0
6 at 0 1
5 at 1 2
4 at 2.6 2
7 at 1 3.2
start 1
final 1 2
1 -> 2 a
1 -> 5 b
2 -> 2 a
2 -> 4 b
3 -> 3 a
3 -> 2 b
4 -> 5 a
4 -> 3 b
5 -> 4 a
5 -> 6 b
6 -> 6 a
6 -> 1 b
7 -> 5 a
7 -> 7 b
```
<p class="caption">The course DFA. State 7 has arrows going out, but none coming in.</p>

From 1 we reach 2 and 5. From 2 we reach 4, from 4 we reach 3, and from 5 we reach 6. State 7 is never reached: its arrows only leave it. So 7 goes.

<details><summary>Try it: a state has a loop on itself and one arrow to the initial state, and nothing else. Is it reachable?</summary>

No. Its loop starts from itself, and its other arrow leaves it. No arrow enters it from another state, so no path from the start can get there.

</details>

### Step 3: start with two classes

A **class** is a group of states that we think are equivalent. Start with exactly two:

- the final states: $A = \{1, 2\}$;
- the other states: $B = \{3, 4, 5, 6\}$.

Why this split? A final state accepts the empty word and a non-final state does not. So they can never do the same job.

<details><summary>Try it: can a class ever hold a final state and a non-final state?</summary>

No. The empty word already tells them apart: from the final state it is accepted, from the other it is rejected.

</details>

### Step 4: check that each class is consistent

The course calls a class **consistent** (cohérente) for a letter when all its states go, on that letter, into the **same class**.

To check, copy the table and write next to each arrival the class it belongs to. The course writes this as $2 \in A$.

| State | a | b |
| --- | --- | --- |
| 1 | $2 \in A$ | $5 \in B$ |
| 2 | $2 \in A$ | $4 \in B$ |
| 3 | $3 \in B$ | $2 \in A$ |
| 4 | $5 \in B$ | $3 \in B$ |
| 5 | $4 \in B$ | $6 \in B$ |
| 6 | $6 \in B$ | $1 \in A$ |

Read the class $A$ first: 1 and 2 both answer $(A, B)$. So $A$ is consistent. Now read $B$: 3 and 6 answer $(B, A)$, but 4 and 5 answer $(B, B)$. They disagree on $b$, so $B$ is **not** consistent.

<details><summary>Try it: why is it not enough to check only the letter a?</summary>

On $a$, all of 3, 4, 5, 6 stay in $B$, so $B$ looks fine. The disagreement only shows on $b$. Check every letter for every state.

</details>

### Step 5: split, then check again

A class that is not consistent is cut into smaller classes, one per answer. Here $B$ becomes $B = \{3, 6\}$, which answered $(B, A)$, and $C = \{4, 5\}$, which answered $(B, B)$.

Splitting changes the class names in the table, so check **every** class again. Follow the iterations on the picture.

```graph
1 at 1 0
2 at 2.6 0
3 at 4.2 0
6 at 0 1
5 at 1 2
4 at 2.6 2
7 at 1 3.2
start 1
final 1 2
1 -> 2 a
1 -> 5 b
2 -> 2 a
2 -> 4 b
3 -> 3 a
3 -> 2 b
4 -> 5 a
4 -> 3 b
5 -> 4 a
5 -> 6 b
6 -> 6 a
6 -> 1 b
7 -> 5 a
7 -> 7 b
step: Delete 7: no arrow enters it. Six states remain.
bad 7 7-5 7-7
step: **Iteration 1.** Two classes: $A$ for the finals, $B$ for the others.
dim 7 7-5 7-7
note 1 A
note 2 A
note 3 B
note 4 B
note 5 B
note 6 B
step: On $b$, states 3 and 6 go into $A$, while 4 and 5 stay in $B$. Class $B$ disagrees.
focus 3-2 6-1
step: Split $B$: $B = \{3, 6\}$ and $C = \{4, 5\}$.
plain 3-2 6-1
note 4 C
note 5 C
focus 4 5
step: **Iteration 2.** 1 and 2 go to $(A, C)$, 3 and 6 to $(B, A)$, 4 and 5 to $(C, B)$. No class disagrees: stop. One colour per class.
plain 4 5
good 1 2
done 3 6
seen 4 5
```

| State | a | b | answer |
| --- | --- | --- | --- |
| 1 | $2 \in A$ | $5 \in C$ | $(A, C)$ |
| 2 | $2 \in A$ | $4 \in C$ | $(A, C)$ |
| 3 | $3 \in B$ | $2 \in A$ | $(B, A)$ |
| 6 | $6 \in B$ | $1 \in A$ | $(B, A)$ |
| 4 | $5 \in C$ | $3 \in B$ | $(C, B)$ |
| 5 | $4 \in C$ | $6 \in B$ | $(C, B)$ |

Inside each class, every state gives the same answer. So the algorithm stops with three classes.

<details><summary>Try it: in iteration 2, state 1 goes to 5 on b. Why do we now write C and not B?</summary>

Because 5 moved to the new class $C = \{4, 5\}$ at the split. Each iteration uses the classes of the iteration before.

</details>

### Step 6: build the small automaton

Each class becomes **one state**. Its arrows are the answers of the table: class $A$ answered $(A, C)$, so $A$ goes to $A$ on $a$ and to $C$ on $b$.

- The **initial** state is the class that holds the old initial state: $A$, which holds 1.
- The **final** states are the classes that hold an old final state: only $A$.

| State | a | b |
| --- | --- | --- |
| $A$ (initial, final) | $A$ | $C$ |
| $B$ | $B$ | $A$ |
| $C$ | $C$ | $B$ |

```graph
A as "A = {1,2}" at 0 1
C as "C = {4,5}" at 1.8 0
B as "B = {3,6}" at 3.6 1
start A
final A
A -> A a
C -> C a
B -> B a
A -> C b
C -> B b
B -> A b
```
<p class="caption">The minimal DFA of the course: three states instead of seven.</p>

<details><summary>Try it: test the word bbb on the minimal DFA. Accepted?</summary>

$A \xrightarrow{b} C \xrightarrow{b} B \xrightarrow{b} A$. It ends in $A$, which is final, so $bbb$ is accepted. In the original DFA, $1 \to 5 \to 6 \to 1$ also ends on a final state.

</details>

### Exam recipe: minimise a DFA

1. Check the table is complete. If a cell is empty, add a sink state and fill the holes with it.
2. Cross out the states you cannot reach from the start, and say why.
3. Start: one class of final states, one class of the others.
4. For each state, write the class of its move on every letter, like $2 \in A$.
5. Split a class when its states give different answers. Repeat step 4 with the new classes.
6. Stop when an iteration splits nothing. Each class is one state of the new table.
7. Mark the new start (the class of the old start) and the new finals.

### Exam-style exercise, solved slowly

**Task.** Over $\{a, b\}$, a DFA has initial state 1 and final state 3. Its moves are $1 \xrightarrow{a} 2$, $2 \xrightarrow{b} 3$ and $3 \xrightarrow{a} 2$. Minimise it.

```graph
1 at 0 0
2 at 1.6 0
3 at 3.2 0
start 1
final 3
1 -> 2 a
2 -> 3 b
3 -> 2 a
```
<p class="caption">The DFA of the exercise. Three moves are missing.</p>

**Step 1, complete it.** Three moves are missing: from 1 on $b$, from 2 on $a$, from 3 on $b$. Add a sink $P$ that loops on $a$ and $b$, and send the three holes to it.

| State | a | b |
| --- | --- | --- |
| 1 | 2 | P |
| 2 | P | 3 |
| 3 | 2 | P |
| P | P | P |

**Step 2, reachable states.** From 1 we reach 2 and P. From 2 we reach 3. Every state is reachable, so we keep them all.

**Start.** Finals: $F = \{3\}$. Others: $N = \{1, 2, P\}$.

**Iteration 1.** State 1 goes to $(N, N)$. State 2 goes to $(N, F)$. State P goes to $(N, N)$. State 2 disagrees, so split: $\{1, P\}$ and $\{2\}$.

**Iteration 2.** On $a$, state 1 goes to 2, which is in $\{2\}$. On $a$, state P goes to P, which is in $\{1, P\}$. They disagree, so split: $\{1\}$ and $\{P\}$.

**Iteration 3.** Every class has one state, so nothing can split. Stop.

**Answer.** The complete DFA, with its sink, is already minimal: 4 states. That is a correct answer. Write it with the reason: no two states behave the same. The language is $(ab)^+$, so $ab$ and $abab$ are accepted, while $a$ and $aba$ are not.

### Remember this

- Complete the table with a sink before you start.
- Remove unreachable states, and name them in your answer.
- Start with finals against non-finals, never one big class.
- Write the class of every arrival, like $2 \in A$, for every letter.
- "Already minimal" is a valid result when you show the iterations.

## Key points

- Two states are equivalent if the same words lead from them to a final state.
- First remove unreachable states.
- Start with two classes: final states and the rest.
- Split a class when its states go, on some symbol, to different classes. Repeat until stable.
- Each class is one state of the minimal DFA. Initial class contains the old initial state. Final classes contain old final states.

## Cards

Q: What does minimising a DFA do?
A: It merges equivalent states to get the smallest DFA for the same language.

Q: First step of minimisation?
A: Remove the states unreachable from the initial state.

Q: Starting classes of the algorithm?
A: Final states $F$ and non-final states $Q \setminus F$.

Q: When do you split a class?
A: When, on some symbol, its states go to different classes.

Q: When does the algorithm stop?
A: When no class can be split any more.

Q: Initial state of the minimal DFA?
A: The class that contains the old initial state.

Q: Final states of the minimal DFA?
A: The classes that contain old final states.

Q: What must you do before minimising a DFA with missing transitions?
A: Make it complete. Add a non-final sink that loops on every symbol, and send every missing transition to it.

Q: How do you prove two states are not equivalent?
A: Give one word that leads to a final state from one of them and to a non-final state from the other.

Q: After a round, every class has one state. What do you conclude?
A: The DFA is already minimal. Write that, with the iterations that show it.

Q: Minimal DFA for the words of length at least 2 that end with $b$?
A: 3 states. P (start) goes to Q on a and b. From Q and from the final state F, a goes to Q and b goes to F.

Q: In the course example, which state is unreachable, and why?
A: State 7. Arrows leave it, but no arrow enters it, so no path from the initial state 1 reaches it.

Q: What is a consistent class (classe cohérente)?
A: A class whose states all go into the same class, for every letter.

Q: How does the course write the class of an arrival in the minimisation table?
A: Like $2 \in A$: the arrival is state 2, which belongs to class $A$.

Q: Minimal DFA of the course example (finals 1 and 2)?
A: $A=\{1,2\}$ initial and final: $a \to A$, $b \to C$. $B=\{3,6\}$: $a \to B$, $b \to A$. $C=\{4,5\}$: $a \to C$, $b \to B$.

## Quiz

### How does the algorithm start?
- [x] One class of finals, one class of non-finals
- [ ] One class per state
- [ ] One class with everything
> Finals and non-finals can never be equivalent.

### A class is consistent for symbol $a$ if:
- [ ] All its states are final
- [x] All its states go to the same class on $a$
- [ ] It has one state
> If they disagree, the class must be split.

### Which states of a DFA are removed first?
- [ ] Final states
- [x] Unreachable states
- [ ] The initial state
> No word can reach them, so they never matter.

## Practice

1. A DFA has states 0, 1, 2, 3 with initial 0 and finals $\{2, 3\}$. Transitions: 0: a→1, b→0. 1: a→1, b→2. 2: a→3, b→2. 3: a→3, b→2. Minimise it.
   <details><summary>Solution</summary>

   Start: $A = \{2, 3\}$ and $B = \{0, 1\}$.

   Iteration 1: states 2 and 3 both go to $A$ on a and on b. So $A$ stays together. State 0 goes to $(B, B)$ and state 1 goes to $(B, A)$. They differ, so split: $\{0\}$ and $\{1\}$.

   Iteration 2: states 2 and 3 still both go to $\{2, 3\}$ on a and on b. The other classes have one state each. Nothing splits, so stop.

   The minimal DFA has 3 states: $\{0\}$ (start), $\{1\}$ and $\{2,3\}$ (final). States 2 and 3 are merged. It recognises the words that contain $ab$.

   </details>
2. A DFA over $\{a, b\}$ has states 0 to 5, initial 0 and finals $\{0, 3\}$. From state $i$, both $a$ and $b$ go to state $i + 1$, and state 5 goes back to 0. Minimise it and give the language.
   <details><summary>Solution</summary>

   Every state is reachable, since the moves form a cycle $0 \to 1 \to \dots \to 5 \to 0$.

   Start: $F = \{0, 3\}$ and $N = \{1, 2, 4, 5\}$.

   Iteration 1: states 1 and 4 move to 2 and 5, both in $N$. States 2 and 5 move to 3 and 0, both in $F$. So split $N$ into $\{1, 4\}$ and $\{2, 5\}$. States 0 and 3 move to 1 and 4, both in $N$, so $F$ stays.

   Iteration 2: 0 and 3 go to $\{1, 4\}$. 1 and 4 go to $\{2, 5\}$. 2 and 5 go to $\{0, 3\}$. Nothing splits.

   The minimal DFA has 3 states in a cycle: $\{0, 3\} \to \{1, 4\} \to \{2, 5\} \to \{0, 3\}$, on both letters. The language is the words whose length is a multiple of 3.

   </details>
3. A DFA over $\{a, b\}$ has initial state A and finals $\{C, D\}$. Moves on $a$: A to B, B to C, C to D, D to C, E to B. Moves on $b$: A to A, B to E, C to C, D to D, E to A. Minimise it.
   <details><summary>Solution</summary>

   Reachable: A reaches B, B reaches C and E, C reaches D. All five states stay.

   Start: $F = \{C, D\}$ and $N = \{A, B, E\}$.

   Iteration 1: A goes to $(N, N)$, B goes to $(F, N)$, E goes to $(N, N)$. Split $N$ into $\{A, E\}$ and $\{B\}$. C goes to $(F, F)$ and D goes to $(F, F)$, so $F$ stays.

   Iteration 2: A and E both go to $\{B\}$ on $a$ and to $\{A, E\}$ on $b$. Nothing splits.

   The minimal DFA has 3 states: $\{A, E\}$ (start), $\{B\}$ and $\{C, D\}$ (final). It recognises the words that contain $aa$.

   </details>
4. (TD 3, exercise 4.) The subset construction for "contains $aba$" gave this DFA over $\{a, b\}$, with A initial and D, E, G final. A: a→B, b→A. B: a→B, b→C. C: a→D, b→A. D: a→D, b→E. E: a→D, b→G. G: a→D, b→G. Minimise it.
   <details><summary>Solution</summary>

   Start: $F = \{D, E, G\}$ and $N = \{A, B, C\}$.

   Iteration 1: D, E and G all go into $F$ on $a$ and on $b$, so $F$ stays. In $N$, A and B give $(N, N)$ but C gives $(F, N)$. Split off $\{C\}$.

   Iteration 2: on $b$, A goes to A (class $\{A, B\}$) but B goes to C (class $\{C\}$). Split A and B.

   Iteration 3: nothing splits. The minimal DFA has 4 states: $q_0 = \{A\}$, $q_1 = \{B\}$, $q_2 = \{C\}$ and $q_3 = \{D, E, G\}$, which is final and absorbing. This is the DFA of the teacher's correction. The whole exercise is on the TD 3 page.

   </details>
