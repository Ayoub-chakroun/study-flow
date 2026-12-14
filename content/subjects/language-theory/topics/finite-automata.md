---
id: finite-automata
title: Finite automata (DFA), tables and determinism
lang: en
minutes: 35
tags: [language-theory, automata, dfa, nfa, chapter-3]
prereqs: [regular-expressions]
sources:
  - title: THL chapitre 3, automates finis (partie 1)
    url: https://drive.google.com/file/d/1ZYr-yF56X-V6oN4CTdPRGSGg0I1h9KfS/view
---

## Learn

An **automaton** is an abstract machine that reads a word and answers **accept** or **reject**. A finite automaton reads left to right, one symbol at a time, and its only memory is the state it is in. That's enough for keywords, identifiers and numbers, but not for balanced brackets.

### Transition diagram

A **transition diagram** is a finite set of states (circles) and transitions (arrows):

- exactly **one initial state**, marked by a small arrow;
- **final** (accepting) states drawn as double circles, there can be several;
- each transition links two states (maybe the same one) and is labelled by a symbol of the alphabet.

Several arrows between the same two states can be merged into one arrow with stacked labels. A label can also stand for a set of symbols, like `lettre` $= \{a, \dots, z, A, \dots, Z\}$ or `chiffre` $= \{0, \dots, 9\}$.

### Transition table

When at most one arrow labelled $s$ leaves each state, you can write the diagram as a table: one row per state, one column per symbol, plus a column **FIN** (end of word). A missing arrow is written ERREUR. In FIN, a final state gets ACCEPTE and the others ERREUR.

Course example: an **identifier** is a letter followed by letters or digits. States 1 (initial), 2 (error), 3 (final).

| State | lettre | chiffre | FIN |
| --- | --- | --- | --- |
| 1 | 3 | 2 | ERREUR |
| 2 | ERREUR | ERREUR | ERREUR |
| 3 | 3 | 3 | ACCEPTE |

`x25` is accepted ($1 \to 3 \to 3 \to 3$). `2x` is rejected (it starts with a digit).

### Complete, unambiguous, deterministic

| Property | Meaning, for every state $e$ and symbol $s$ |
| --- | --- |
| **Complètement défini** (complete) | **at least one** transition labelled $s$ leaves $e$ |
| **Non ambigu** (unambiguous) | **at most one** transition labelled $s$ leaves $e$ |
| **Déterministe** | complete **and** unambiguous: **exactly one** |

To make an unambiguous diagram complete, add a **sink state** (état poubelle): a non-final state that loops to itself on every symbol, and send every missing transition to it.

<figure class="fig">
<svg viewBox="0 0 340 362" role="img" aria-label="Automaton with a trash state 4">
<path class="f-line" d="M56.0,40.0 L137.0,40.0"/>
<polygon class="f-head" points="146.0,40.0 135.0,46.0 135.0,34.0"/>
<text class="f-xs" x="60" y="32.0">start</text>
<path class="f-line" d="M155.6,59.2 L99.8,133.6"/>
<polygon class="f-head" points="94.4,140.8 96.2,128.4 105.8,135.6"/>
<text class="f-c f-acc f-halo" x="136" y="113.4">b</text>
<path class="f-line" d="M184.4,59.2 L240.2,133.6"/>
<polygon class="f-head" points="245.6,140.8 234.2,135.6 243.8,128.4"/>
<text class="f-c f-acc f-halo" x="204" y="113.4">a</text>
<path class="f-line" d="M93.7,179.7 L145.5,254.6"/>
<polygon class="f-head" points="150.6,262.0 139.5,256.4 149.3,249.6"/>
<text class="f-c f-acc f-halo" x="111" y="233.9">a, b</text>
<path class="f-line" d="M246.3,179.7 L194.5,254.6"/>
<polygon class="f-head" points="189.4,262.0 190.7,249.6 200.5,256.4"/>
<text class="f-c f-acc f-halo" x="229" y="233.9">b</text>
<path class="f-line" d="M280.0,148.0 C340.0,110.0 340.0,210.0 287.6,176.8"/>
<polygon class="f-head" points="280.0,172.0 292.5,172.8 286.1,183.0"/>
<text class="f-c f-acc f-halo" x="330" y="165.0">a</text>
<path class="f-line" d="M200.0,306.0 C260.0,350.0 80.0,350.0 132.7,311.3"/>
<polygon class="f-head" points="140.0,306.0 134.7,317.3 127.6,307.7"/>
<text class="f-c f-acc f-halo" x="170" y="352.0">a, b</text>
<circle class="f-a" cx="170" cy="40" r="24"/>
<text class="f-b" x="170" y="45.6">1</text>
<circle class="f-a" cx="80" cy="160" r="24"/>
<circle class="f-rule" cx="80" cy="160" r="19"/>
<text class="f-b" x="80" y="165.6">2</text>
<circle class="f-a" cx="260" cy="160" r="24"/>
<text class="f-b" x="260" y="165.6">3</text>
<circle class="f-r" cx="170" cy="290" r="34"/>
<text class="f-b" x="170" y="290.6">4</text>
<text class="f-xs" x="170" y="306.0">poubelle</text>
</svg>
</figure>
<p class="caption">Course exercise: ({1, 2, 3, 4}, {a, b}, δ, 1, {2}). State 4 is the sink. Only the word b is accepted.</p>

### The formal definition

A **deterministic finite automaton** (AFD) is a 5-tuple $M = (S, \Sigma, \delta, \iota, F)$:

- $S$: a finite set of states;
- $\Sigma$: the alphabet;
- $\delta : S \times \Sigma \to S$: the transition function, defined for **every** pair;
- $\iota \in S$: the initial state;
- $F \subseteq S$: the final states.

Course example: $(\{A, B, C\}, \{a, b, c\}, \delta, A, \{A, B\})$ with $\delta(A, a) = B$, $\delta(A, b) = C$, $\delta(A, c) = A$, $\delta(B, a) = A$, $\delta(B, b) = B$, $\delta(B, c) = C$, $\delta(C, a) = A$, $\delta(C, b) = B$, $\delta(C, c) = C$. You can also write $\delta$ as a set of pairs: $\{((A, a), B), ((A, b), C), \dots\}$.

### Accepting a word

Think of a **tape** holding the word, a read head that moves right, and a control that changes state. $M$ accepts $x_1 x_2 \dots x_n$ if there are states $s_0, \dots, s_n$ with $s_0 = \iota$, $\delta(s_{j-1}, x_j) = s_j$ for every $j$, and $s_n \in F$.

- The **empty word** ($n = 0$) is accepted iff the initial state is final.
- $L(M)$ is the set of words $M$ accepts: the **language recognised** by $M$.
- A language is **regular** iff some DFA recognises it.

<visual name="dfa-runner"></visual>

<details><summary>Check yourself: in the (A, B, C) example, is the word "ab" accepted?</summary>

Yes. $A \xrightarrow{a} B \xrightarrow{b} B$, and $B \in F$. Always follow $\delta$ symbol by symbol and only look at the state you end in.

</details>

### What finite automata can't do

To check balanced brackets, you must count: left brackets $g$ must stay $\ge$ right brackets $d$, and end equal. A finite automaton has a fixed number of states, so it can't count without limit. Finite automata handle reserved words, identifiers and numbers, not nested brackets or block structure.

### Non-deterministic automata (NFA)

The next part of the chapter lifts the two restrictions: an **NFA** may be incomplete and ambiguous (several arrows with the same label). It accepts a word if **some** path ends in a final state. NFAs are not more powerful: the **subset construction** turns any NFA into a DFA.

1. The DFA's initial state is $\{\iota\}$.
2. From a set $M$ with symbol $a$, go to the union of $\delta(q, a)$ for $q \in M$.
3. Repeat until no new set appears. A set is final if it contains an NFA final state.

### Common mistakes

- Calling a diagram deterministic when a transition is missing. In this course, deterministic means **complete and unambiguous**.
- Giving the sink state a final circle.
- Accepting a word because the path passes through a final state. Only the state after the **last** symbol counts.
- Forgetting the FIN column in a transition table.

## Learn (beginner)

### A machine that only says yes or no

Imagine a turnstile that reads a ticket code one character at a time. It has a few positions (states) and moves between them depending on the character it reads. When the code ends, a green light means "accepted", a red light means "rejected". That's a finite automaton.

### Reading the drawing

- Circles are **states**. The small arrow shows where you start.
- Arrows are **transitions**: "if you read this symbol, go there".
- A double circle is a **final** state: if you end there, the word is accepted.

To test a word, put your finger on the start state and follow one arrow per symbol. When the word is finished, look where your finger is.

### The table is the same drawing

A table is easier to check than a drawing. Each row is a state, each column a symbol, and the cell says where to go. The FIN column says what happens when the word ends: ACCEPTE for a final state, ERREUR otherwise.

### Exactly one arrow: deterministic

For a machine to never hesitate, every state needs **exactly one** arrow for each symbol. Zero arrows means it doesn't know what to do (not complete). Two arrows means it can't choose (ambiguous). Exactly one means **deterministic**.

If some arrows are missing, add a "trash" state (état poubelle). Every missing arrow goes there, and once you're in the trash, you stay there and the word is rejected.

### Example: "one or more b, then one a, then any b"

States $\alpha$ (start), $\beta$, $\gamma$ (final) and the trash $\delta$:

- $\alpha \xrightarrow{b} \beta$, $\beta \xrightarrow{b} \beta$: at least one $b$.
- $\beta \xrightarrow{a} \gamma$: exactly one $a$.
- $\gamma \xrightarrow{b} \gamma$: any number of $b$.
- Every other arrow goes to $\delta$.

`bbab` is accepted. `ab` is rejected: from $\alpha$, an $a$ goes straight to the trash.

### Check yourself

<details><summary>When is the empty word accepted?</summary>

When the initial state is also a final state. No symbol is read, so you stay at the start.

</details>

<details><summary>A state has two arrows labelled a. Is the automaton deterministic?</summary>

No, it's ambiguous. Deterministic needs exactly one arrow per symbol.

</details>

### In one sentence

A DFA $(S, \Sigma, \delta, \iota, F)$ has exactly one arrow per state and symbol, and accepts a word if reading it from $\iota$ ends in a final state.

## Key points

- Diagram: one initial state, any number of final states (double circles).
- Table: one row per state, one column per symbol, plus FIN (ACCEPTE / ERREUR).
- Complete: at least one transition per (state, symbol). Unambiguous: at most one. Deterministic: exactly one.
- Sink state (poubelle): non-final, loops on every symbol, receives the missing transitions.
- AFD $= (S, \Sigma, \delta, \iota, F)$ with $\delta : S \times \Sigma \to S$ total.
- A word is accepted iff its reading from $\iota$ ends in $F$; $\varepsilon$ is accepted iff $\iota \in F$.
- A language is regular iff a DFA recognises it. Balanced brackets are not regular.
- NFA $\to$ DFA by the subset construction.

## Cards

Q: The five parts of a DFA?
A: $(S, \Sigma, \delta, \iota, F)$: states, alphabet, transition function, initial state, final states.

Q: "Complètement défini" means?
A: From every state, for every symbol, at least one transition leaves.

Q: "Non ambigu" means?
A: From every state, for every symbol, at most one transition leaves.

Q: When is a transition diagram deterministic?
A: When it is complete and unambiguous: exactly one transition per state and symbol.

Q: What is a sink state (état poubelle)?
A: A non-final state that loops to itself on every symbol; missing transitions are sent to it to make the diagram complete.

Q: What does the FIN column of a transition table contain?
A: ACCEPTE for a final state, ERREUR for any other state.

Q: When does a DFA accept the empty word?
A: When its initial state is final.

Q: Definition of a regular language with automata?
A: A language recognised by some deterministic finite automaton.

Q: Why can't a finite automaton check balanced brackets?
A: It would have to count without limit, but it has only a finite number of states.

Q: How do you turn an NFA into a DFA?
A: Subset construction: each DFA state is a set of NFA states; a set is final if it contains a final NFA state.

## Quiz

### A diagram over $\{a, b\}$ has a state with no arrow labelled $b$. It is:
- [ ] Deterministic
- [x] Not complete, so not deterministic
- [ ] Ambiguous
> Missing transitions break completeness. Add a sink state to fix it.

### In the identifier table, what does row 1, column chiffre contain?
- [ ] 3
- [x] 2 (an error state)
- [ ] ACCEPTE
> An identifier can't start with a digit, so the reading goes to the error state.

### Which language does $(\{1,2,3,4\}, \{a,b\}, \delta, 1, \{2\})$ with $\delta(1,b) = 2$, $\delta(1,a) = 3$, $\delta(3,a) = 3$ recognise, all other moves going to 4?
- [ ] $b^*$
- [x] $\{b\}$
- [ ] $a^*b$
> Only $b$ reaches 2. Any symbol after it goes to the sink, and from 3 you never reach 2.

### Which language is not regular?
- [ ] Keywords of C
- [ ] Words over $\{a,b,c\}$ that start with $a$
- [x] Well-bracketed expressions
> Checking brackets needs unbounded counting.

## Practice

1. Draw a DFA over $\{a, b\}$ for the words with an even number of $b$. Give its 5-tuple.
   <details><summary>Solution</summary>

   $(\{E, O\}, \{a, b\}, \delta, E, \{E\})$ with $\delta(E, a) = E$, $\delta(E, b) = O$, $\delta(O, a) = O$, $\delta(O, b) = E$. An $a$ changes nothing; a $b$ switches the parity. It is complete and unambiguous, so it is deterministic.

   </details>

2. Write the transition table (with FIN) of the "one or more b, then one a, then any b" automaton.
   <details><summary>Solution</summary>

   | State | a | b | FIN |
   | --- | --- | --- | --- |
   | $\alpha$ | $\delta$ | $\beta$ | ERREUR |
   | $\beta$ | $\gamma$ | $\beta$ | ERREUR |
   | $\gamma$ | $\delta$ | $\gamma$ | ACCEPTE |
   | $\delta$ | $\delta$ | $\delta$ | ERREUR |

   </details>

3. Determinise the NFA with initial state 0, $F = \{2\}$, $\delta(0,a) = \{0,1\}$, $\delta(0,b) = \{0\}$, $\delta(1,b) = \{2\}$.
   <details><summary>Solution</summary>

   Start $\{0\}$: $a \to \{0,1\}$, $b \to \{0\}$. From $\{0,1\}$: $a \to \{0,1\}$, $b \to \{0,2\}$. From $\{0,2\}$: $a \to \{0,1\}$, $b \to \{0\}$. The final set is $\{0,2\}$. It recognises the words ending in $ab$.

   </details>
