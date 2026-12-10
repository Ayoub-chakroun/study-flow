---
id: finite-automata
title: Finite automata, DFA and NFA
lang: en
minutes: 35
tags: [language-theory, chapter-1, automata]
prereqs: [grammars]
---

## Learn

An **automaton** is an abstract machine that reads a word and answers yes or no: does the word belong to the language? A **finite automaton** reads left to right, never writes, and has no memory except its current state.

### Definition

A finite automaton is $A = (X, Q, I, \delta, F)$:

- $X$: the alphabet.
- $Q$: a finite set of **states**.
- $I \subseteq Q$: the initial states.
- $F \subseteq Q$: the final (accepting) states.
- $\delta$: the transitions $(i, a, j)$, written $\delta(i, a) = j$: from state $i$, reading $a$, go to $j$.

It is drawn as a graph. An arrow marks the initial state, and a double circle marks a final state. A word is **accepted** if some path labelled by the word goes from an initial state to a final state. The set of accepted words is $L(A)$, and it is always a regular language.

### Deterministic or not

| | DFA (deterministic) | NFA (non-deterministic) |
| --- | --- | --- |
| Initial states | exactly one | one or more |
| From a state, on one symbol | at most one transition | possibly several |
| Reading a word of length $n$ | exactly $n$ steps | many possible paths |

**Rabin–Scott theorem.** Every language recognised by an NFA is recognised by a DFA. NFAs are not more powerful. They are only easier to write.

### Determinisation (subset construction)

Each state of the DFA is a **set** of NFA states.

1. The DFA's initial state is the set of all NFA initial states.
2. For a set $M$ and a symbol $a$, the next state is the union of $\delta(q, a)$ for every $q \in M$.
3. Add each new set found, and repeat until no new set appears.
4. A set is final if it contains a final state of the NFA.

**Worked example.** NFA with $I = \{S_1, S_2\}$, $F = \{S_4\}$ and transitions $\delta(S_1,a)=\{S_1,S_3\}$, $\delta(S_2,b)=\{S_2,S_3\}$, $\delta(S_3,c)=\{S_3,S_4\}$, $\delta(S_4,b)=\{S_4\}$.

| State | a | b | c |
| --- | --- | --- | --- |
| $\{S_1,S_2\}$ (initial) | $\{S_1,S_3\}$ | $\{S_2,S_3\}$ | none |
| $\{S_1,S_3\}$ | $\{S_1,S_3\}$ | none | $\{S_3,S_4\}$ |
| $\{S_2,S_3\}$ | none | $\{S_2,S_3\}$ | $\{S_3,S_4\}$ |
| $\{S_3,S_4\}$ (final) | none | $\{S_4\}$ | $\{S_3,S_4\}$ |
| $\{S_4\}$ (final) | none | $\{S_4\}$ | none |

The DFA has 5 states. A missing transition means the word is rejected.

```mermaid
flowchart LR
  A([NFA]) --> B["Start set<br/>of initial states"] --> C["Follow each symbol<br/>take the union"] --> D["New set?<br/>add it, repeat"] --> E([DFA])
```

<p class="caption">The DFA's states are sets, so it never has to guess.</p>

<details><summary>Check yourself: an NFA has 3 states. At most how many states can its DFA have?</summary>

$2^3 = 8$, the number of subsets of 3 states.

</details>

### Common mistakes

- Reading a path that stops in the middle as accepted. The word must be fully read, and end in a final state.
- Marking a DFA set final only when **all** its members are final. One final member is enough.
- Forgetting a state with no outgoing transition on a symbol means rejection.

## Learn (beginner)

### A machine that says yes or no

Picture a turnstile in the metro. It has a few states: locked or unlocked. A token moves it to unlocked. Pushing moves it back. It remembers nothing else, only which state it is in.

A **finite automaton** is the same idea. It reads a word one symbol at a time. After each symbol it moves to a state. At the end, if it stands on a **final state**, the answer is yes.

### Drawing one

- Each state is a circle.
- The start state has an arrow pointing to it.
- A final state has a double circle.
- An arrow labelled $a$ from state $p$ to state $q$ means: in $p$, reading $a$, go to $q$.

**Worked example.** Words over $\{a,b\}$ that end with $ab$.

```mermaid
flowchart LR
  S0((0)) -- b --> S0
  S0 -- a --> S1((1))
  S1 -- a --> S1
  S1 -- b --> S2(((2)))
  S2 -- a --> S1
  S2 -- b --> S0
```

<p class="caption">State 0: nothing useful yet. State 1: just read an a. State 2: just read ab (final).</p>

Run it on $aab$:

1. Start in 0. Read $a$: go to 1.
2. Read $a$: stay in 1.
3. Read $b$: go to 2. The word is finished and 2 is final. Accepted.

Run it on $aba$: 0, 1, 2, then $a$ sends us to 1. State 1 is not final. Rejected.

Try it yourself. Pick a machine, press the letters, and watch the state move.

<visual name="dfa-runner"></visual>

### Formal description

The five parts are $A = (X, Q, I, \delta, F)$: the alphabet, the states, the initial states, the transitions, the final states. The same automaton can be written as a table:

| State | a | b |
| --- | --- | --- |
| 0 (initial) | 1 | 0 |
| 1 | 1 | 2 |
| 2 (final) | 1 | 0 |

### Deterministic and non-deterministic

In the table above, each box holds exactly one state. This automaton is **deterministic** (a DFA): one start state, and from each state one possible move per symbol.

A **non-deterministic** automaton (NFA) may have several start states, or several moves for the same symbol. A word is accepted if at least one path works. It is like exploring a maze: you only need one path to the exit.

| | DFA | NFA |
| --- | --- | --- |
| Start states | one | one or more |
| Moves per symbol | at most one | possibly several |

### Why convert an NFA to a DFA?

A DFA reading a word of length $n$ does exactly $n$ steps. An NFA may have to explore a huge number of paths. And no power is lost: **every NFA can be turned into a DFA** (Rabin–Scott theorem).

### The trick: sets of states

The DFA keeps track of **all the places the NFA could be at once**. Each DFA state is a set of NFA states.

**Worked example.** NFA for "words ending with $ab$": state 0 is initial, state 2 is final, with $\delta(0,a) = \{0,1\}$, $\delta(0,b) = \{0\}$, $\delta(1,b) = \{2\}$.

1. Start: $\{0\}$.
2. From $\{0\}$ on $a$: $\{0,1\}$. On $b$: $\{0\}$.
3. From $\{0,1\}$ on $a$: $\{0,1\}$. On $b$: $\{0\}$ and $\{2\}$ together, so $\{0,2\}$.
4. From $\{0,2\}$ on $a$: $\{0,1\}$. On $b$: $\{0\}$.
5. Nothing new appears, so we stop. A set is final if it contains the NFA's final state 2. So $\{0,2\}$ is final.

The result is a 3-state DFA that matches the automaton drawn above.

<details><summary>Check yourself: when is a set of states final in the DFA?</summary>

When it contains at least one final state of the NFA.

</details>

### Mistakes students make

- Accepting a word without reading all of it.
- Thinking an NFA is more powerful than a DFA. It recognises the same languages.
- Making a DFA set final only if all its members are final.
- Forgetting that no transition means rejection.

### In one sentence

A finite automaton accepts a word if it ends in a final state. Any NFA can become an equivalent DFA by tracking sets of states.

## Key points

- $A = (X, Q, I, \delta, F)$. Initial arrow, double circle for final states.
- A word is accepted if a path labelled by it goes from an initial state to a final state.
- The languages accepted by finite automata are the regular languages.
- DFA: one initial state, at most one transition per state and symbol. NFA: may have several.
- Rabin–Scott: every NFA has an equivalent DFA.
- Determinisation: states become sets of NFA states. A set is final if it contains a final NFA state.

## Cards

Q: Components of a finite automaton?
A: $(X, Q, I, \delta, F)$: alphabet, states, initial states, transitions, final states.

Q: When is a word accepted?
A: When a path labelled by the word goes from an initial state to a final state.

Q: Which languages do finite automata recognise?
A: The regular languages.

Q: DFA versus NFA?
A: A DFA has one initial state and at most one transition per state and symbol. An NFA may have several.

Q: Rabin–Scott theorem?
A: Every language recognised by an NFA is recognised by a DFA.

Q: How many steps does a DFA take for a word of length n?
A: Exactly n.

Q: In determinisation, what is the DFA initial state?
A: The set of all initial states of the NFA.

Q: In determinisation, when is a set final?
A: When it contains at least one final state of the NFA.

Q: Next state of a set M on symbol a?
A: The union of $\delta(q, a)$ over all $q \in M$.

## Quiz

### In the DFA for "words ending in ab", the word $aba$ is:
- [ ] Accepted
- [x] Rejected
- [ ] Invalid
> After $aba$ the automaton is in state 1, which is not final.

### A NFA with 3 states can give a DFA with at most:
- [ ] 3 states
- [ ] 6 states
- [x] 8 states
> The DFA states are subsets of the 3 NFA states: $2^3 = 8$.

### A set of NFA states is final in the DFA when:
- [ ] All its members are final
- [x] At least one member is final
- [ ] It has one member
> One final NFA state is enough, because one path can succeed.

### Which is true?
- [ ] NFAs recognise more languages than DFAs
- [x] NFAs and DFAs recognise the same languages
- [ ] DFAs recognise more languages than NFAs
> Rabin–Scott: every NFA can be determinised.

## Practice

1. Draw a DFA over $\{a,b\}$ for the words that contain an even number of $b$.
   <details><summary>Solution</summary>

   Two states: $E$ (even number of b so far, initial and final) and $O$ (odd).

   - $\delta(E,a) = E$, $\delta(E,b) = O$.
   - $\delta(O,a) = O$, $\delta(O,b) = E$.

   Reading an $a$ changes nothing. Reading a $b$ switches between $E$ and $O$.

   </details>
2. Determinise the NFA with $I=\{0\}$, $F=\{2\}$, $\delta(0,a)=\{0,1\}$, $\delta(0,b)=\{0\}$, $\delta(1,b)=\{2\}$.
   <details><summary>Solution</summary>

   Start $\{0\}$. On $a$: $\{0,1\}$. On $b$: $\{0\}$.
   From $\{0,1\}$: $a$ gives $\{0,1\}$ and $b$ gives $\{0,2\}$.
   From $\{0,2\}$: $a$ gives $\{0,1\}$ and $b$ gives $\{0\}$.
   Final set: $\{0,2\}$ (it contains 2).

   </details>
