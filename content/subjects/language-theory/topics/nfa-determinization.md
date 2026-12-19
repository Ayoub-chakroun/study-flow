---
id: nfa-determinization
title: Non-deterministic automata (NFA) and determinisation
lang: en
minutes: 35
tags: [language-theory, automata, nfa, chapter-4]
prereqs: [finite-automata]
sources:
  - title: THL chapitre 4, automates finis (partie 2)
    url: https://drive.google.com/file/d/1OunAaQbfR3PbZeJR0aPYH_fS-r6EeGZD/view
---

## Learn

A DFA must have exactly one arrow per state and letter. That rule makes automata tedious to draw, for example for a union or for "ends with $ab$". A **non-deterministic finite automaton** (NFA) drops the rule: a state may have no arrow for a letter, or several.

This lesson covers the definition of an NFA, how it accepts a word, and the **determinisation**, which turns any NFA into a DFA that accepts the same language.

### The formal definition

An NFA is a quintuple $(S, \Sigma, \rho, \iota, F)$:

- $S$ is a finite set of states, and $\Sigma$ is the alphabet.
- $\rho \subseteq S \times \Sigma \times S$ is the set of transitions.
- $\iota \in S$ is the initial state, and $F \subseteq S$ is the set of final states.

Only $\rho$ differs from a DFA. A transition is a triplet $(s, a, t)$: from $s$, reading $a$ can lead to $t$. Two triplets $(s, a, t)$ and $(s, a, t')$ may both exist, and a pair $(s, a)$ may have no triplet at all.

**Course example.** The automaton $M$ has states $s_0$ to $s_6$, initial state $s_0$ and final states $\{s_1, s_4, s_6\}$. Its transitions are:

$$
\rho = \{(s_0,a,s_1), (s_0,a,s_2), (s_2,a,s_1), (s_2,b,s_3), (s_2,b,s_5), (s_3,b,s_4), (s_5,a,s_6), (s_5,b,s_5), (s_6,a,s_6), (s_6,a,s_2)\}
$$

```graph
s0 at 0 1
s1 at 1.4 0
s2 at 1.4 1
s3 at 2.8 1
s4 at 4.2 1
s5 at 1.4 2.3
s6 at 2.8 2.3
start s0
final s1 s4 s6
s0 -> s1 a
s0 -> s2 a
s2 -> s1 a
s2 -> s3 b
s2 -> s5 b
s3 -> s4 b
s5 -> s6 a
s5 -> s5 b
s6 -> s6 a
s6 -> s2 a
```
<p class="caption">From $s_0$, the letter $a$ has two arrows, and $s_1$ has none at all. Both are allowed in an NFA.</p>

The first drawing of the chapter has no arrow from $s_6$ to $s_2$. The acceptance example uses $M$, with that arrow, so this lesson uses $M$ everywhere.

<details><summary>Check yourself: is (s2, b) ambiguous in M? Is (s4, a) complete?</summary>

$(s_2, b)$ is ambiguous: it leads to $s_3$ and to $s_5$. $(s_4, a)$ has no transition at all, so $M$ is not complete either. In an NFA both are allowed.

</details>

### Accepting a word: follow every path at once

The word must be read to the end, as for a DFA. An NFA **accepts** a word if **at least one** path reads the whole word and ends in a final state. Other paths may block or end elsewhere: that does not matter.

Trying the paths one by one is slow. Instead, keep the **set** of states that can be reached after each letter. Start with $\{s_0\}$. For each letter, gather every state reachable from the current set.

```graph
s0 at 0 1
s1 at 1.4 0
s2 at 1.4 1
s3 at 2.8 1
s4 at 4.2 1
s5 at 1.4 2.3
s6 at 2.8 2.3
start s0
final s1 s4 s6
s0 -> s1 a
s0 -> s2 a
s2 -> s1 a
s2 -> s3 b
s2 -> s5 b
s3 -> s4 b
s5 -> s6 a
s5 -> s5 b
s6 -> s6 a
s6 -> s2 a
step: Reading $abbbaa$. Before any letter, the set is $\{s_0\}$.
focus s0
step: $a$: from $s_0$ we can go to $s_1$ or $s_2$. Set $\{s_1, s_2\}$.
plain s0
focus s1 s2 s0-s1 s0-s2
step: $b$: $s_1$ has no $b$ arrow, that path blocks. $s_2$ goes to $s_3$ or $s_5$. Set $\{s_3, s_5\}$.
plain s1 s2 s0-s1 s0-s2
focus s3 s5 s2-s3 s2-s5
step: $b$: $s_3$ goes to $s_4$, and $s_5$ stays on $s_5$. Set $\{s_4, s_5\}$.
plain s3 s2-s3 s2-s5
focus s4 s5 s3-s4 s5-s5
step: $b$: $s_4$ blocks. $s_5$ stays on $s_5$. Set $\{s_5\}$.
plain s4 s3-s4
step: $a$: $s_5$ goes to $s_6$. Set $\{s_6\}$.
plain s5 s5-s5
focus s6 s5-s6
step: $a$: $s_6$ goes to $s_6$ or $s_2$. Set $\{s_2, s_6\}$. It contains the final state $s_6$, so $abbbaa$ is **accepted**.
plain s5-s6
focus s2 s6-s6 s6-s2
good s6
```

The course writes the whole run on one line:

$$
\{s_0\} \xrightarrow{a} \{s_1, s_2\} \xrightarrow{b} \{s_3, s_5\} \xrightarrow{b} \{s_4, s_5\} \xrightarrow{b} \{s_5\} \xrightarrow{a} \{s_6\} \xrightarrow{a} \{s_2, s_6\}
$$

One accepting path is $s_0 \xrightarrow{a} s_2 \xrightarrow{b} s_5 \xrightarrow{b} s_5 \xrightarrow{b} s_5 \xrightarrow{a} s_6 \xrightarrow{a} s_6$. Another path ends in $s_2$, which is not final, but one good path is enough.

For $abbbb$ the sets are $\{s_0\}, \{s_1, s_2\}, \{s_3, s_5\}, \{s_4, s_5\}, \{s_5\}, \{s_5\}$. The last set has no final state, so $abbbb$ is **rejected**.

<details><summary>Check yourself: is aa accepted by M? And aaa?</summary>

$aa$: $\{s_0\} \to \{s_1, s_2\} \to \{s_1\}$. $s_1$ is final, so $aa$ is accepted. $aaa$: from $\{s_1\}$, no arrow reads $a$, so the set becomes $\emptyset$. An empty set never contains a final state, so $aaa$ is rejected.

</details>

### Why determinise?

An NFA is easy to draw, but a program cannot "guess" the right path. The **determinisation** builds a DFA that accepts exactly the same language. Its key idea: **one DFA state stands for a set of NFA states**, the set you computed by hand above.

The method is called the **subset construction**:

1. The initial state of the DFA is the set of initial states of the NFA.
2. For each new set $E$ and each letter $x$, gather every destination: $\delta_{DFA}(E, x) = \bigcup_{q \in E} \delta_{NFA}(q, x)$.
3. Each new set becomes a new DFA state.
4. Repeat until no new set appears.
5. A DFA state is final if it contains at least one final NFA state.

When no transition is possible, the union is $\emptyset$. That empty set is the **sink** of the DFA: it is not final, and it goes to itself on every letter.

### Worked example: the course NFA

**Task.** Determinise this NFA over $\Sigma = \{a, b, c\}$. It has two initial states, $S_1$ and $S_2$, and one final state, $S_4$.

```graph
S1 at 0 0
S2 at 0 2
S3 at 1.6 1
S4 at 3.2 1
start S1 S2
final S4
S1 -> S1 a
S1 -> S3 a
S2 -> S2 b
S2 -> S3 b
S3 -> S3 c
S3 -> S4 c
```
<p class="caption">The course NFA. $S_1$ has two $a$ arrows, $S_2$ two $b$ arrows, $S_3$ two $c$ arrows.</p>

The definition allows one initial state, but this example has two. The method does not change: the DFA starts from the set of all initial states.

**Step 1: the initial state.** $A = \{S_1, S_2\}$.

**Step 2: rows, one new set at a time.** Use the formula on every letter. Each new set gets a letter name.

```steps
step: Start from $A = \{S_1, S_2\}$. With $a$: $\delta(S_1,a) \cup \delta(S_2,a) = \{S_1,S_3\} \cup \emptyset$. With $b$: $\emptyset \cup \{S_2,S_3\}$. With $c$: $\emptyset \cup \emptyset = \emptyset$.

| DFA state | a | b | c |
| --- | --- | --- | --- |
| $A=\{S_1,S_2\}$ | <mark>$B=\{S_1,S_3\}$</mark> | <mark>$C=\{S_2,S_3\}$</mark> | $\emptyset$ |

step: $B = \{S_1, S_3\}$: $a$ gives $\{S_1, S_3\} = B$, $b$ gives $\emptyset$, $c$ gives $\emptyset \cup \{S_3,S_4\}$, a new set $D$.

| DFA state | a | b | c |
| --- | --- | --- | --- |
| $A=\{S_1,S_2\}$ | $B$ | $C$ | $\emptyset$ |
| $B=\{S_1,S_3\}$ | $B$ | $\emptyset$ | <mark>$D=\{S_3,S_4\}$</mark> |

step: $C = \{S_2, S_3\}$: $a$ gives $\emptyset$, $b$ gives $\{S_2, S_3\} = C$, $c$ gives $\{S_3, S_4\} = D$.

| DFA state | a | b | c |
| --- | --- | --- | --- |
| $A=\{S_1,S_2\}$ | $B$ | $C$ | $\emptyset$ |
| $B=\{S_1,S_3\}$ | $B$ | $\emptyset$ | $D$ |
| $C=\{S_2,S_3\}$ | $\emptyset$ | <mark>$C$</mark> | <mark>$D$</mark> |

step: $D = \{S_3, S_4\}$: only $S_3$ reads $c$, so $c$ gives $D$ and the rest give $\emptyset$. $D$ contains $S_4$, so $D$ is final. The sink $\emptyset$ goes to itself.

| DFA state | a | b | c | Final? |
| --- | --- | --- | --- | --- |
| $\to A=\{S_1,S_2\}$ | $B$ | $C$ | $\emptyset$ | no |
| $B=\{S_1,S_3\}$ | $B$ | $\emptyset$ | $D$ | no |
| $C=\{S_2,S_3\}$ | $\emptyset$ | $C$ | $D$ | no |
| $* D=\{S_3,S_4\}$ | $\emptyset$ | $\emptyset$ | <mark>$D$</mark> | <mark>yes</mark> |
| $\emptyset$ | $\emptyset$ | $\emptyset$ | $\emptyset$ | no |
```

**Step 3: draw the DFA.** No new set appeared in the last row, so we stop.

```graph
A as "{S1,S2}" at 0 1
B as "{S1,S3}" at 1.8 0
C as "{S2,S3}" at 1.8 2
D as "{S3,S4}" at 3.6 1
start A
final D
A -> B a
A -> C b
B -> B a
C -> C b
B -> D c
C -> D c
D -> D c
```
<p class="caption">The DFA. Every missing arrow goes to the sink $\emptyset$, left out to keep the drawing light.</p>

**Check the result.** Test $aac$ on both machines. In the NFA, $S_1 \xrightarrow{a} S_1 \xrightarrow{a} S_3 \xrightarrow{c} S_4$ is an accepting path. In the DFA, $A \xrightarrow{a} B \xrightarrow{a} B \xrightarrow{c} D$, final. Both accept. The word $ab$ goes $A \to B \to \emptyset$, rejected in both.

The course does not ask for the language, but the table shows it: one or more $a$, or one or more $b$, then one or more $c$. That is $(a^+ + b^+)\,c^+$.

<details><summary>Check yourself: why is D final, and why are A, B and C not?</summary>

$D = \{S_3, S_4\}$ contains $S_4$, a final state of the NFA. $A$, $B$ and $C$ contain only $S_1$, $S_2$ and $S_3$, none of which is final.

</details>

### NFAs are not more powerful

For every NFA there is a DFA that accepts exactly the same language. So allowing non-determinism does not add power. A **regular language** is a language recognised by a finite automaton, deterministic or not.

The price is size. An NFA with $n$ states has $2^n$ subsets, so the DFA can need up to $2^n$ states. In practice, build only the sets you reach from the start, as above.

### Common mistakes

- **Forgetting a destination.** For a set $E$, take the union over every state of $E$, not only the first one.
- **Calling a set final only if all its states are final.** One final NFA state is enough.
- **Dropping the empty set.** $\emptyset$ is the sink of the DFA. Write it in the table, or say that every missing arrow goes to it.
- **Rejecting a word because one path blocks.** An NFA accepts if at least one path ends in a final state.
- **Building all $2^n$ subsets.** Start from the initial set and add only the sets that appear.

### In one sentence

An NFA accepts a word when one path ends in a final state, and its DFA uses sets of NFA states as states.

## Learn (beginner)

### What you will be able to do

- Read an NFA: say where it is ambiguous and where it is incomplete.
- Decide whether an NFA accepts a word, by tracking the set of possible states.
- Determinise an NFA with the subset construction, and write the DFA table.
- Say which DFA states are initial, final, and which one is the sink.

### Step 1: an automaton that may hesitate

In a DFA, every state has exactly one arrow per letter. A **non-deterministic automaton** (NFA, "automate fini non déterministe" in the course) relaxes this. From a state, a letter may have two arrows, or none.

Think of walking in a city with a map. A DFA is a street with one exit per sign. An NFA is a crossroads where the same sign points down two streets, or a dead end.

Example: in the course automaton $M$, from $s_0$ the letter $a$ leads to $s_1$ **and** to $s_2$. From $s_1$, no arrow leaves at all.

```graph
s0 at 0 1
s1 at 1.4 0
s2 at 1.4 1
s3 at 2.8 1
s4 at 4.2 1
s5 at 1.4 2.3
s6 at 2.8 2.3
start s0
final s1 s4 s6
s0 -> s1 a
s0 -> s2 a
s2 -> s1 a
s2 -> s3 b
s2 -> s5 b
s3 -> s4 b
s5 -> s6 a
s5 -> s5 b
s6 -> s6 a
s6 -> s2 a
```
<p class="caption">The automaton $M$ of the course. Final states have a double circle: $s_1$, $s_4$ and $s_6$.</p>

The course writes each arrow as a **triplet** $(s, a, t)$: "from $s$, reading $a$, you can go to $t$". The set of all triplets is called $\rho$. So $(s_0, a, s_1)$ and $(s_0, a, s_2)$ are both in $\rho$.

<details><summary>Try it: list the triplets that start from s2.</summary>

$(s_2, a, s_1)$, $(s_2, b, s_3)$ and $(s_2, b, s_5)$. The letter $b$ has two arrows, so $s_2$ is ambiguous on $b$.

</details>

### Step 2: when is a word accepted?

You still read the word to the end, one letter at a time. The word is **accepted** if **at least one** way of following the arrows reads every letter and stops on a final state.

A path that hits a dead end simply dies. A path that ends on a non-final state does not count. Only one good path is needed.

Example with $M$ and the word $aa$. One path is $s_0 \xrightarrow{a} s_1$, then stuck: $s_1$ has no arrow. Another path is $s_0 \xrightarrow{a} s_2 \xrightarrow{a} s_1$. It reads both letters and ends on $s_1$, which is final. So $aa$ is accepted.

<details><summary>Try it: is the single letter a accepted by M?</summary>

Yes. The path $s_0 \xrightarrow{a} s_1$ reads the whole word and ends on $s_1$, which is final. The other path, ending on $s_2$, does not change that.

</details>

### Step 3: track a set of states, not one state

Trying every path by hand gets messy. Instead, write after each letter the **set** of all the states you could be in. Each new set comes from the previous one: for each state in it, follow every arrow with the next letter.

| Read so far | Possible states | Why |
| --- | --- | --- |
| nothing | $\{s_0\}$ | the start |
| $a$ | $\{s_1, s_2\}$ | $s_0$ has two $a$ arrows |
| $ab$ | $\{s_3, s_5\}$ | $s_1$ blocks, $s_2$ has two $b$ arrows |
| $abb$ | $\{s_4, s_5\}$ | $s_3 \to s_4$, $s_5 \to s_5$ |
| $abbb$ | $\{s_5\}$ | $s_4$ blocks |
| $abbba$ | $\{s_6\}$ | $s_5 \to s_6$ |
| $abbbaa$ | $\{s_2, s_6\}$ | $s_6 \to s_6$ and $s_6 \to s_2$ |

At the end, look for a final state in the set. $\{s_2, s_6\}$ holds $s_6$, so $abbbaa$ is accepted. If the set has no final state, or is empty ($\emptyset$), the word is rejected.

<details><summary>Try it: track abbbb. Accepted?</summary>

The sets are $\{s_0\}$, $\{s_1, s_2\}$, $\{s_3, s_5\}$, $\{s_4, s_5\}$, $\{s_5\}$, $\{s_5\}$. The last set holds only $s_5$, which is not final. So $abbbb$ is rejected.

</details>

### Step 4: the idea of determinisation

Look at Step 3 again: each set of states behaves like **one** state of a DFA. From a set and a letter, there is exactly one next set. So we can build a DFA whose states are these sets. This is the **determinisation**, also called the **subset construction**.

The formula of the course says the same thing in symbols. With $E$ a set of NFA states and $x$ a letter:

$$
\delta_{DFA}(E, x) = \bigcup_{q \in E} \delta_{NFA}(q, x)
$$

Read it as: "from every state $q$ of $E$, follow the $x$ arrows, and put all the arrivals together".

<details><summary>Try it: in M, what is the DFA move from {s3, s5} on b?</summary>

From $s_3$, $b$ gives $\{s_4\}$. From $s_5$, $b$ gives $\{s_5\}$. The union is $\{s_4, s_5\}$, the same set as in the table of Step 3.

</details>

### Step 5: start, final states and the sink

Three rules finish the DFA:

- **Start.** The first DFA state is the set of initial states of the NFA. Usually one state, like $\{q_0\}$. The course example has two, so it starts from $\{S_1, S_2\}$.
- **Final.** A DFA state is final if it contains **at least one** final NFA state.
- **Sink.** When no arrow exists, the union is the empty set $\emptyset$. It is a normal DFA state: not final, and it goes to itself on every letter.

<details><summary>Try it: in an NFA with final state S4, are {S3, S4} and {S1, S3} final?</summary>

$\{S_3, S_4\}$ is final, because it contains $S_4$. $\{S_1, S_3\}$ is not, because neither $S_1$ nor $S_3$ is final.

</details>

### Step 6: the course example, row by row

The course NFA reads $\{a, b, c\}$. $S_1$ and $S_2$ are initial, $S_4$ is final. Its arrows: $S_1 \xrightarrow{a} S_1$, $S_1 \xrightarrow{a} S_3$, $S_2 \xrightarrow{b} S_2$, $S_2 \xrightarrow{b} S_3$, $S_3 \xrightarrow{c} S_3$, $S_3 \xrightarrow{c} S_4$.

Fill one row per new set. A new set goes to the bottom of the table and waits its turn.

| DFA state | a | b | c | How we got the new sets |
| --- | --- | --- | --- | --- |
| $A = \{S_1, S_2\}$ | $B$ | $C$ | $\emptyset$ | $a$: only $S_1$ reads $a$, giving $\{S_1, S_3\} = B$. $b$: only $S_2$, giving $\{S_2, S_3\} = C$ |
| $B = \{S_1, S_3\}$ | $B$ | $\emptyset$ | $D$ | $c$: only $S_3$ reads $c$, giving $\{S_3, S_4\} = D$ |
| $C = \{S_2, S_3\}$ | $\emptyset$ | $C$ | $D$ | nothing new |
| $D = \{S_3, S_4\}$ | $\emptyset$ | $\emptyset$ | $D$ | nothing new: stop |

$A$ is the start. $D$ is the only final state, since it holds $S_4$. Every $\emptyset$ cell goes to the sink.

```graph
A as "{S1,S2}" at 0 1
B as "{S1,S3}" at 1.8 0
C as "{S2,S3}" at 1.8 2
D as "{S3,S4}" at 3.6 1
start A
final D
A -> B a
A -> C b
B -> B a
C -> C b
B -> D c
C -> D c
D -> D c
step: Start with the set of initial states, $A = \{S_1, S_2\}$.
focus A
dim B C D A-B A-C B-B C-C B-D C-D D-D
step: Row $A$: $a$ leads to the new set $B$, $b$ to the new set $C$.
plain B C A-B A-C
focus B C
step: Rows $B$ and $C$: they loop on their own letter, and $c$ leads to the new set $D$.
plain D B-B C-C B-D C-D
focus D
step: Row $D$: $c$ loops on $D$. No new set appeared, so the DFA is finished. $D$ holds $S_4$, so it is final.
plain D-D
good D
```

<details><summary>Try it: which DFA state do you reach with bbc? Is the word accepted?</summary>

$A \xrightarrow{b} C \xrightarrow{b} C \xrightarrow{c} D$. $D$ is final, so $bbc$ is accepted. In the NFA, the path $S_2 \to S_2 \to S_3 \to S_4$ confirms it.

</details>

### Exam recipe: is a word accepted by an NFA?

1. Write the set of initial states.
2. For each letter, gather every state reachable from the current set with that letter. A state with no arrow adds nothing.
3. If the set becomes $\emptyset$, stop: the word is rejected.
4. At the end, the word is accepted if the set holds a final state. Name one accepting path as proof.

### Exam recipe: determinise an NFA

1. Start state: the set of initial states. Give it a name, $A$.
2. Take the next set in the list. For each letter, take the union of the arrivals from each of its states.
3. A union you have not seen yet becomes a new state at the bottom of the list. Name it.
4. Repeat until every set in the list has its row.
5. Mark the start (the first set) and the finals (sets with a final NFA state).
6. Write $\emptyset$ as the sink, or say that missing arrows go to it. Then draw the DFA.

### Exam-style exercise, solved slowly

**Exercise.** Over $\{a, b\}$, an NFA has states $q_0$ (initial), $q_1$ and $q_2$ (final). Its arrows are $q_0 \xrightarrow{a} q_0$, $q_0 \xrightarrow{b} q_0$, $q_0 \xrightarrow{a} q_1$ and $q_1 \xrightarrow{b} q_2$.

1. Why is it not deterministic?
2. Is $bab$ accepted? And $aba$?
3. Determinise it.
4. Which language does it recognise?

```graph
q0 at 0 0
q1 at 1.6 0
q2 at 3.2 0
start q0
final q2
q0 -> q0 a,b
q0 -> q1 a
q1 -> q2 b
```
<p class="caption">The NFA of the exercise. From $q_0$, the letter $a$ has two arrows.</p>

**1. Not deterministic.** From $q_0$, $a$ leads to $q_0$ and to $q_1$: it is ambiguous. Also, $q_1$ has no $a$ arrow and $q_2$ has no arrow at all: it is not complete. One reason is enough, but give both.

**2. Two words.** For $bab$: $\{q_0\} \xrightarrow{b} \{q_0\} \xrightarrow{a} \{q_0, q_1\} \xrightarrow{b} \{q_0, q_2\}$. The set holds $q_2$, so $bab$ is accepted, with the path $q_0 \to q_0 \to q_1 \to q_2$. For $aba$: $\{q_0\} \to \{q_0, q_1\} \to \{q_0, q_2\} \to \{q_0, q_1\}$. No final state, so $aba$ is rejected.

**3. Determinise.** Start with $A = \{q_0\}$, then fill the rows.

| DFA state | a | b | Why |
| --- | --- | --- | --- |
| $\to A = \{q_0\}$ | $B = \{q_0, q_1\}$ | $A$ | $q_0$ reads $a$ into $q_0$ and $q_1$, and $b$ into $q_0$ |
| $B = \{q_0, q_1\}$ | $B$ | $C = \{q_0, q_2\}$ | $b$: $q_0$ gives $q_0$, $q_1$ gives $q_2$ |
| $* C = \{q_0, q_2\}$ | $B$ | $A$ | $q_2$ has no arrow, so only $q_0$ counts |

No new set appeared in row $C$, so we stop. $C$ holds $q_2$, so it is final. No cell is $\emptyset$, so this DFA needs no sink.

```graph
A as "{q0}" at 0 1
B as "{q0,q1}" at 1.8 0
C as "{q0,q2}" at 3.6 1
start A
final C
A -> A b
A -> B a
B -> B a
B -> C b
C -> B a
C -> A b
step: The finished DFA. Test $bab$ on it: $A$, then $A$ on $b$.
focus A A-A
step: $a$ goes to $B$.
plain A A-A
focus B A-B
step: $b$ goes to $C$, which is final. Accepted, as in question 2.
plain B A-B
focus C B-C
good C
```

**4. The language.** The only way to reach $q_2$ is to read $a$ then $b$ as the last two letters, and $q_0$ reads anything before. So the NFA recognises the words that **end with $ab$**: $(a + b)^*ab$.

**Check.** $ab$ goes $A \to B \to C$, accepted. $abb$ goes on from $C$ to $A$, rejected: it ends with $bb$. Both answers fit "ends with $ab$".

### Remember this

- An NFA accepts a word if **at least one** path ends on a final state.
- Track the **set** of possible states, letter by letter.
- DFA state = set of NFA states. Start = set of initial states.
- A set is final if it holds **one** final NFA state.
- $\emptyset$ is the sink: not final, loops on every letter.
- Every NFA has an equivalent DFA, possibly with up to $2^n$ states.

## Key points

- NFA $= (S, \Sigma, \rho, \iota, F)$ with $\rho \subseteq S \times \Sigma \times S$, a set of triplets $(s, a, t)$.
- A pair (state, letter) may have zero, one or several arrows.
- A word is accepted if some path reads it entirely and ends in $F$.
- Track the set of reachable states after each letter. Accept if the last set meets $F$.
- Subset construction: $\delta_{DFA}(E, x) = \bigcup_{q \in E} \delta_{NFA}(q, x)$, starting from the set of initial states.
- A DFA state is final if it contains a final NFA state. $\emptyset$ is the sink.
- NFA and DFA recognise the same languages, the regular languages. The DFA can have up to $2^n$ states.

## Cards

Q: What does an NFA allow that a DFA does not?
A: For a state and a letter, zero arrows or several arrows.

Q: The five parts of an NFA in the course?
A: $(S, \Sigma, \rho, \iota, F)$: states, alphabet, the set of transitions $\rho \subseteq S \times \Sigma \times S$, initial state, final states.

Q: What does the triplet $(s, a, t)$ in $\rho$ mean?
A: From state $s$, reading $a$ can lead to state $t$.

Q: When does an NFA accept a word?
A: When at least one path reads the whole word and ends in a final state.

Q: How do you test a word on an NFA by hand?
A: Track the set of states reachable after each letter, then check whether the last set contains a final state.

Q: The set of possible states becomes $\emptyset$. What happens to the word?
A: It is rejected: no path can continue, and $\emptyset$ contains no final state.

Q: In the subset construction, what is one DFA state?
A: A set of NFA states.

Q: Initial state of the determinised DFA?
A: The set of the NFA's initial states, for example $\{S_1, S_2\}$ in the course example.

Q: Formula for a DFA move in the subset construction?
A: $\delta_{DFA}(E, x) = \bigcup_{q \in E} \delta_{NFA}(q, x)$: the union of the arrivals from every state of $E$.

Q: When is a set final in the determinised DFA?
A: When it contains at least one final state of the NFA.

Q: What is the role of $\emptyset$ in the determinised DFA?
A: It is the sink: not final, and it goes to itself on every letter.

Q: When does the subset construction stop?
A: When every set in the table has its row and no new set appears.

Q: Are NFAs more powerful than DFAs?
A: No. Every NFA has a DFA that accepts the same language. Both recognise exactly the regular languages.

Q: Up to how many states can the DFA of an $n$-state NFA need?
A: $2^n$, one per subset of states.

Q: Course example: DFA table of the NFA with initial $S_1, S_2$ and final $S_4$?
A: $A=\{S_1,S_2\}$: $a \to B$, $b \to C$. $B=\{S_1,S_3\}$: $a \to B$, $c \to D$. $C=\{S_2,S_3\}$: $b \to C$, $c \to D$. $D=\{S_3,S_4\}$ final: $c \to D$. Everything else goes to $\emptyset$.

Q: DFA of the NFA for "ends with $ab$" ($q_0$ loops, $q_0 \xrightarrow{a} q_1 \xrightarrow{b} q_2$)?
A: $\{q_0\}$: $a \to \{q_0,q_1\}$, $b \to \{q_0\}$. $\{q_0,q_1\}$: $a \to$ itself, $b \to \{q_0,q_2\}$. $\{q_0,q_2\}$ final: $a \to \{q_0,q_1\}$, $b \to \{q_0\}$.

## Quiz

### An NFA accepts a word when:
- [ ] Every path ends in a final state
- [x] At least one path reads the whole word and ends in a final state
- [ ] No path blocks
> One good path is enough. Paths that block or end elsewhere do not matter.

### In the subset construction, a set of NFA states is final when:
- [ ] All its states are final
- [x] It contains at least one final state
- [ ] It is the last set created
> The set means "we could be in any of these states", so one final state is enough.

### From the set $\{s_3, s_5\}$ of $M$, which set does $b$ give?
- [ ] $\{s_4\}$
- [x] $\{s_4, s_5\}$
- [ ] $\{s_5\}$
> $s_3$ goes to $s_4$ and $s_5$ goes to $s_5$. Take the union.

### What is $\emptyset$ in a determinised DFA?
- [ ] The initial state
- [ ] A final state
- [x] The sink, reached when no arrow exists
> It is not final and loops on every letter.

## Practice

1. Using the automaton $M$ of the lesson, track the sets of states for $aab$ and for $abba$. Which one is accepted?
   <details><summary>Solution</summary>

   $aab$: $\{s_0\} \to \{s_1, s_2\} \to \{s_1\} \to \emptyset$. $s_1$ has no $b$ arrow, so the set is empty: rejected.

   $abba$: $\{s_0\} \to \{s_1, s_2\} \to \{s_3, s_5\} \to \{s_4, s_5\} \to \{s_6\}$. The $a$ blocks $s_4$ and takes $s_5$ to $s_6$. $s_6$ is final: accepted, with the path $s_0 \to s_2 \to s_5 \to s_5 \to s_6$.

   </details>
2. Over $\{a, b\}$, an NFA has $q_0$ initial, $q_2$ final, and the arrows $q_0 \xrightarrow{a,b} q_0$, $q_0 \xrightarrow{a} q_1$, $q_1 \xrightarrow{a} q_2$, $q_2 \xrightarrow{a,b} q_2$. Determinise it and give its language.
   <details><summary>Solution</summary>

   | DFA state | a | b |
   | --- | --- | --- |
   | $\to A = \{q_0\}$ | $B = \{q_0, q_1\}$ | $A$ |
   | $B = \{q_0, q_1\}$ | $C = \{q_0, q_1, q_2\}$ | $A$ |
   | $* C = \{q_0, q_1, q_2\}$ | $C$ | $D = \{q_0, q_2\}$ |
   | $* D = \{q_0, q_2\}$ | $C$ | $D$ |

   Row $B$ on $b$: $q_0$ gives $q_0$ and $q_1$ has no $b$ arrow, so $\{q_0\} = A$. $C$ and $D$ hold $q_2$, so they are final. The language is the words that contain $aa$. $C$ and $D$ behave the same, so minimising would merge them into one final state.

   </details>
3. Over $\{0, 1\}$, an NFA has $p_0$ initial, $p_2$ final, and the arrows $p_0 \xrightarrow{0,1} p_0$, $p_0 \xrightarrow{1} p_1$, $p_1 \xrightarrow{0,1} p_2$. Determinise it. Which words does it accept?
   <details><summary>Solution</summary>

   | DFA state | 0 | 1 |
   | --- | --- | --- |
   | $\to A = \{p_0\}$ | $A$ | $B = \{p_0, p_1\}$ |
   | $B = \{p_0, p_1\}$ | $C = \{p_0, p_2\}$ | $D = \{p_0, p_1, p_2\}$ |
   | $* C = \{p_0, p_2\}$ | $A$ | $B$ |
   | $* D = \{p_0, p_1, p_2\}$ | $C$ | $D$ |

   $p_2$ has no arrow, so it adds nothing to a union. The finals are $C$ and $D$. The NFA accepts the words whose second letter from the end is $1$, like $10$ and $0111$.

   </details>
4. An NFA over $\{a, b\}$ has $1$ initial, $3$ final, and the arrows $1 \xrightarrow{a} 2$, $1 \xrightarrow{a} 3$, $2 \xrightarrow{b} 1$. Determinise it, with the sink.
   <details><summary>Solution</summary>

   | DFA state | a | b |
   | --- | --- | --- |
   | $\to A = \{1\}$ | $B = \{2, 3\}$ | $\emptyset$ |
   | $* B = \{2, 3\}$ | $\emptyset$ | $A$ |
   | $\emptyset$ | $\emptyset$ | $\emptyset$ |

   From $\{2, 3\}$, only 2 reads $b$, back to 1. $B$ holds 3, so it is final. The language is $(ab)^*a$: $a$, $aba$, $ababa$, and so on.

   </details>
5. (TD 3, exercise 3.) An NFA $M$ over $\{a, b\}$ has $q_0$ initial and $q_2$ final. Moves: $\delta(q_0, a) = \{q_0, q_1\}$, $\delta(q_0, b) = \{q_0\}$, $\delta(q_1, b) = \{q_2\}$, $\delta(q_2, a) = \{q_2\}$, the others empty. Compute the sets of states reached while reading $aab$, then test $bbb$.
   <details><summary>Solution</summary>

   | Read so far | Set | How |
   | --- | --- | --- |
   | $\varepsilon$ | $\{q_0\}$ | start |
   | $a$ | $\{q_0, q_1\}$ | $\delta(q_0, a)$ |
   | $aa$ | $\{q_0, q_1\}$ | $\{q_0, q_1\} \cup \emptyset$ |
   | $aab$ | $\{q_0, q_2\}$ | $\{q_0\} \cup \{q_2\}$ |

   The last set holds $q_2$, so $aab$ is accepted. For $bbb$ the set stays $\{q_0\}$, which holds no final state, so $bbb$ is rejected. $M$ recognises $(a+b)^*ab\,a^*$. The whole exercise is on the TD 3 page.

   </details>
