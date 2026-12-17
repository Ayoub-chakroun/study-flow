---
id: dfa-minimization
title: Minimising a DFA
lang: en
minutes: 30
tags: [language-theory, chapter-1, automata]
prereqs: [finite-automata]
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

**Worked example.** Initial state 1, final states $\{1, 2\}$.

| State | a | b |
| --- | --- | --- |
| 1 | 2 | 5 |
| 2 | 2 | 4 |
| 3 | 3 | 2 |
| 4 | 5 | 3 |
| 5 | 4 | 6 |
| 6 | 6 | 1 |

1. Start: $A = \{1, 2\}$ (final) and $B = \{3,4,5,6\}$.
2. $A$ is consistent: on $a$, states 1 and 2 go to $A$. On $b$ they go to $B$.
3. $B$ is not consistent. On $a$ and $b$: state 3 goes to $(B, A)$, state 4 to $(B, B)$, state 5 to $(B, B)$ and state 6 to $(B, A)$. So split into $B = \{3, 6\}$ and $C = \{4, 5\}$.
4. Check again with $A = \{1,2\}$, $B = \{3,6\}$, $C = \{4,5\}$. State 1 goes to $(A, C)$ and 2 to $(A, C)$. State 3 goes to $(B, A)$ and 6 to $(B, A)$. State 4 goes to $(C, B)$ and 5 to $(C, B)$. All consistent. Stop.

The minimal DFA has 3 states:

| State | a | b |
| --- | --- | --- |
| $A$ (initial, final) | $A$ | $C$ |
| $B$ | $B$ | $A$ |
| $C$ | $C$ | $B$ |

<figure class="fig">
<svg viewBox="0 0 340 286" role="img" aria-label="Minimal automaton with states A, C and B">
<path class="f-line" d="M170.0,24.0 C230.0,-14.0 230.0,86.0 177.6,52.8"/>
<polygon class="f-head" points="170.0,48.0 182.5,48.8 176.1,59.0"/>
<text class="f-c f-acc f-halo" x="220" y="41.0">a</text>
<path class="f-line" d="M170.0,134.0 C230.0,96.0 230.0,196.0 177.6,162.8"/>
<polygon class="f-head" points="170.0,158.0 182.5,158.8 176.1,169.0"/>
<text class="f-c f-acc f-halo" x="220" y="151.0">a</text>
<path class="f-line" d="M170.0,244.0 C230.0,206.0 230.0,306.0 177.6,272.8"/>
<polygon class="f-head" points="170.0,268.0 182.5,268.8 176.1,279.0"/>
<text class="f-c f-acc f-halo" x="220" y="261.0">a</text>
<path class="f-line" d="M150.0,60.0 L150.0,113.0"/>
<polygon class="f-head" points="150.0,122.0 144.0,111.0 156.0,111.0"/>
<text class="f-c f-acc f-halo" x="142" y="96.0">b</text>
<path class="f-line" d="M150.0,170.0 L150.0,223.0"/>
<polygon class="f-head" points="150.0,232.0 144.0,221.0 156.0,221.0"/>
<text class="f-c f-acc f-halo" x="142" y="206.0">b</text>
<path class="f-line" d="M126.0,256.0 C40.0,256.0 40.0,36.0 117.0,36.0"/>
<polygon class="f-head" points="126.0,36.0 115.0,42.0 115.0,30.0"/>
<text class="f-c f-acc f-halo" x="70" y="151.0">b</text>
<circle class="f-a" cx="150" cy="36" r="24"/>
<text class="f-b" x="150" y="41.6">A</text>
<circle class="f-a" cx="150" cy="146" r="24"/>
<text class="f-b" x="150" y="151.6">C</text>
<circle class="f-a" cx="150" cy="256" r="24"/>
<text class="f-b" x="150" y="261.6">B</text>
</svg>
</figure>

<p class="caption">Six states became three, and the language is unchanged.</p>

<details><summary>Check yourself: in a DFA with finals {2,3}, states 2 and 3 both go to 3 on a and to 2 on b. Can they be merged?</summary>

Yes. They are both final and behave the same on every symbol, so they are equivalent.

</details>

### Exam example: an unreachable state, then two rounds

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

**Round 0.** $F = \{3, 4\}$ and $N = \{0, 1, 2\}$. A final state and a non-final state can never be merged, because $\varepsilon$ is accepted from one only.

**Round 1.** Write the class of each move.

| State | class on a | class on b |
| --- | --- | --- |
| 0 | N | N |
| 1 | N | F |
| 2 | N | F |
| 3 | N | F |
| 4 | N | F |

In $F$, states 3 and 4 give the same pair $(N, F)$, so $F$ stays. In $N$, state 0 gives $(N, N)$ but 1 and 2 give $(N, F)$. Split $N$ into $P = \{0\}$ and $Q = \{1, 2\}$.

**Round 2.** State 1 goes to $(Q, F)$ and state 2 goes to $(Q, F)$. States 3 and 4 both go to $(Q, F)$. No class splits, so we stop.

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

- Forgetting to remove unreachable states first.
- Starting with the wrong two classes. Always begin with finals versus non-finals.
- Splitting a class by looking at one symbol only. Check every symbol.
- Minimising a DFA that is not complete. Add the sink state first, then minimise.
- Giving only the final table. The exam wants each round and the reason for each split.

## Learn (beginner)

### Why minimise?

A DFA built by hand, or by determinising an NFA, often has duplicate states: states that do exactly the same job. Fewer states mean a smaller, cleaner machine. The language does not change.

### Which states are the same?

Two states are the same if nobody can tell them apart. Starting from either state, the same words end in a final state.

Easy case: two final states with identical transitions are the same. Hard case: the states look different, but their moves lead to states that are themselves the same.

### First clean up

If a state cannot be reached from the start, it is useless. Delete it.

### Sorting into groups

Think of sorting students into groups. First split them in two: those who passed (final states) and those who failed (the others). Then keep asking: "On letter $a$, which group do you go to? On letter $b$?" Students in the same group who answer differently must be split apart. Stop when everybody in a group answers the same.

**Worked example.** Take the automaton with final states $\{1,2\}$ and this table.

| State | a | b |
| --- | --- | --- |
| 1 | 2 | 5 |
| 2 | 2 | 4 |
| 3 | 3 | 2 |
| 4 | 5 | 3 |
| 5 | 4 | 6 |
| 6 | 6 | 1 |

**Round 0.** Groups: $A = \{1, 2\}$ and $B = \{3, 4, 5, 6\}$.

**Round 1.** For each state, write the group of its $a$-move and its $b$-move:

| State | goes to on a | goes to on b |
| --- | --- | --- |
| 1 | A | B |
| 2 | A | B |
| 3 | B | A |
| 4 | B | B |
| 5 | B | B |
| 6 | B | A |

In $A$, states 1 and 2 answer the same. In $B$, states 3 and 6 answer (B, A) but 4 and 5 answer (B, B). Split: $B = \{3, 6\}$, $C = \{4, 5\}$.

**Round 2.** Check again with $A$, $B$, $C$. Now 1 and 2 both go to $(A, C)$. States 3 and 6 both go to $(B, A)$. States 4 and 5 both go to $(C, B)$. Nobody disagrees, so we stop.

### Building the small automaton

Each group becomes one state. The group of the old initial state is the new initial state. A group is final if it holds an old final state.

| State | a | b |
| --- | --- | --- |
| A (initial, final) | A | C |
| B | B | A |
| C | C | B |

Six states became three.

<details><summary>Check yourself: why start with finals versus non-finals?</summary>

A final state and a non-final state are already different: the empty word is accepted from one and not the other. So they can never be merged.

</details>

### Mistakes students make

- Not removing unreachable states first.
- Mixing final and non-final states in one starting group.
- Checking only one symbol.

### In one sentence

To minimise a DFA, remove unreachable states, split finals from non-finals, and keep splitting groups whose states go to different groups until nothing changes.

### Exam recipe: minimise a DFA

1. Check the table is complete. If a cell is empty, add a sink state and fill the holes with it.
2. Cross out the states you cannot reach from the start, and say why.
3. Round 0: one group of final states, one group of the others.
4. For each state, write the group of its move on every letter.
5. Split a group when its states give different answers. Repeat step 4.
6. Stop when a round splits nothing. Each group is one state of the new table.
7. Mark the new start (the group of the old start) and the new finals.

### Exam-style exercise, solved slowly

**Task.** Over $\{a, b\}$, a DFA has initial state 1 and final state 3. Its moves are $1 \xrightarrow{a} 2$, $2 \xrightarrow{b} 3$ and $3 \xrightarrow{a} 2$. Minimise it.

**Step 1, complete it.** Three moves are missing: from 1 on $b$, from 2 on $a$, from 3 on $b$. Add a sink $P$ that loops on $a$ and $b$, and send the three holes to it.

| State | a | b |
| --- | --- | --- |
| 1 | 2 | P |
| 2 | P | 3 |
| 3 | 2 | P |
| P | P | P |

**Step 2, reachable states.** From 1 we reach 2 and P. From 2 we reach 3. Every state is reachable, so we keep them all.

**Round 0.** Finals: $F = \{3\}$. Others: $N = \{1, 2, P\}$.

**Round 1.** State 1 goes to $(N, N)$. State 2 goes to $(N, F)$. State P goes to $(N, N)$. State 2 disagrees, so split: $\{1, P\}$ and $\{2\}$.

**Round 2.** On $a$, state 1 goes to 2, which is in $\{2\}$. On $a$, state P goes to P, which is in $\{1, P\}$. They disagree, so split: $\{1\}$ and $\{P\}$.

**Round 3.** Every group has one state, so nothing can split. Stop.

**Answer.** The complete DFA, with its sink, is already minimal: 4 states. That is a correct answer. Write it with the reason: no two states behave the same. The language is $(ab)^+$, so $ab$ and $abab$ are accepted, while $a$ and $aba$ are not.

### Remember this

- Complete the table with a sink before you start.
- Remove unreachable states, and name them in your answer.
- Start with finals against non-finals, never one big group.
- Check every letter for every state in every round.
- "Already minimal" is a valid result when you show the rounds.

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
A: The DFA is already minimal. Write that, with the rounds that show it.

Q: Minimal DFA for the words of length at least 2 that end with $b$?
A: 3 states. P (start) goes to Q on a and b. From Q and from the final state F, a goes to Q and b goes to F.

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

   States 2 and 3 both go to $A$ on a and on b. So $A$ stays together.

   State 0 goes to $(B, B)$ and state 1 goes to $(B, A)$. They differ, so split: $\{0\}$ and $\{1\}$.

   The minimal DFA has 3 states: $\{0\}$, $\{1\}$ and $\{2,3\}$. States 2 and 3 are merged.

   </details>
2. A DFA over $\{a, b\}$ has states 0 to 5, initial 0 and finals $\{0, 3\}$. From state $i$, both $a$ and $b$ go to state $i + 1$, and state 5 goes back to 0. Minimise it and give the language.
   <details><summary>Solution</summary>

   Every state is reachable, since the moves form a cycle $0 \to 1 \to \dots \to 5 \to 0$.

   Round 0: $F = \{0, 3\}$ and $N = \{1, 2, 4, 5\}$.

   Round 1: states 1 and 4 move to 2 and 5, both in $N$. States 2 and 5 move to 3 and 0, both in $F$. So split $N$ into $\{1, 4\}$ and $\{2, 5\}$. States 0 and 3 move to 1 and 4, both in $N$, so $F$ stays.

   Round 2: 0 and 3 go to $\{1, 4\}$. 1 and 4 go to $\{2, 5\}$. 2 and 5 go to $\{0, 3\}$. Nothing splits.

   The minimal DFA has 3 states in a cycle: $\{0, 3\} \to \{1, 4\} \to \{2, 5\} \to \{0, 3\}$, on both letters. The language is the words whose length is a multiple of 3.

   </details>
3. A DFA over $\{a, b\}$ has initial state A and finals $\{C, D\}$. Moves on $a$: A to B, B to C, C to D, D to C, E to B. Moves on $b$: A to A, B to E, C to C, D to D, E to A. Minimise it.
   <details><summary>Solution</summary>

   Reachable: A reaches B, B reaches C and E, C reaches D. All five states stay.

   Round 0: $F = \{C, D\}$ and $N = \{A, B, E\}$.

   Round 1: A goes to $(N, N)$, B goes to $(F, N)$, E goes to $(N, N)$. Split $N$ into $\{A, E\}$ and $\{B\}$. C goes to $(F, F)$ and D goes to $(F, F)$, so $F$ stays.

   Round 2: A and E both go to $\{B\}$ on $a$ and to $\{A, E\}$ on $b$. Nothing splits.

   The minimal DFA has 3 states: $\{A, E\}$ (start), $\{B\}$ and $\{C, D\}$ (final). It recognises the words that contain $aa$.

   </details>
