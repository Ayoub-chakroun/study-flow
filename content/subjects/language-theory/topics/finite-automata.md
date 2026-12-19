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

When at most one arrow labelled $s$ leaves each state, you can write the diagram as a table. It has one row per state, one column per symbol, and a column **FIN** (end of word). A missing arrow is written ERREUR. In FIN, a final state gets ACCEPTE and the others ERREUR.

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

To make an unambiguous diagram complete, add a **sink state** (état poubelle). It is a non-final state that loops to itself on every symbol. Send every missing transition to it.

A state that no arrow leaves, except its own loops, is **absorbing** (état absorbant): once the machine is there, it stays. A sink is absorbing and not final, so it rejects for good. A final absorbing state accepts for good, like $q_3$ in the teacher's DFA for "contains $aba$".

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

Course example: $(\{A, B, C\}, \{a, b, c\}, \delta, A, \{A, B\})$. Its transitions are in this table.

| $\delta$ | a | b | c |
| --- | --- | --- | --- |
| A | B | C | A |
| B | A | B | C |
| C | A | B | C |

You can also write $\delta$ as a set of pairs: $\{((A, a), B), ((A, b), C), \dots\}$.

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

### Building a DFA from a description

To build an automaton for a language, give each state **one thing to remember** about what was read so far. Name the state by that meaning, like "nothing read yet" or "the last letter is read".

Then fill in the rest:

1. The initial state means "nothing read yet".
2. From every state, draw one arrow per letter, to the state whose meaning is now true.
3. A state is final if the word may stop there.
4. Send every move that breaks the pattern to a sink state.

Example: the words over $\{a, b\}$ that start with $ab$. State 0 means "nothing read", 1 means "read $a$", 2 means "read $ab$, anything may follow". So $0 \xrightarrow{a} 1 \xrightarrow{b} 2$, state 2 loops on $a$ and $b$, and only 2 is final. All other moves go to the sink.

<details><summary>Check yourself: build a DFA over {a, b} for the words with exactly one b.</summary>

State $q_0$ means "no $b$ yet" and loops on $a$. Reading $b$ goes to $q_1$, "one $b$", which is final and loops on $a$. A second $b$ goes from $q_1$ to the sink. This recognises $a^*ba^*$.

</details>

### The union of two languages

$L_1 \cup L_2$ holds the words that are in $L_1$, in $L_2$, or in both. If $e_1$ and $e_2$ are expressions for them, $e_1 + e_2$ is an expression for the union. The union of two regular languages is always regular.

To get one automaton, add a **new initial state** $\iota$. Copy onto $\iota$ every arrow that leaves the start of the first automaton, and every arrow that leaves the start of the second. Make $\iota$ final if either start was final.

The result can have two arrows with the same letter leaving $\iota$, so it is an NFA. The subset construction then turns it into a DFA.

<details><summary>Check yourself: which words are in both b*a*b and ab*?</summary>

Only $ab$. In $b^*a^*b$, the word must end with exactly one $b$ after the $a$ block. So $abb$ is not in it, and $ab$ is the only word of $ab^*$ that fits.

</details>

### Worked example: two automata and their union

**Task.** Over $\{a, b\}$, let $L_1 = \{ b^n a^m b \mid n, m \ge 0 \}$ and $L_2 = \{ a b^n \mid n \ge 0 \}$.

1. Build a DFA for $L_1$.
2. Build a DFA for $L_2$.
3. Describe $L_3 = L_1 \cup L_2$.

**Step 1: what $L_1$ must remember.** A word of $L_1$ is some $b$, then some $a$, then one last $b$. Four meanings are enough:

- $p_0$: nothing read yet.
- $p_1$: only $b$ so far, at least one. The last of them may be the final $b$, so $p_1$ is final.
- $p_2$: at least one $a$ read, waiting for the final $b$.
- $p_3$: the final $b$ after the $a$ block is read. It is final, and nothing may follow.

| State | on a | on b |
| --- | --- | --- |
| $p_0$ | $p_2$ | $p_1$ |
| $p_1$ (final) | $p_2$ | $p_1$ |
| $p_2$ | $p_2$ | $p_3$ |
| $p_3$ (final) | sink | sink |

The word $b$ alone is in $L_1$, with $n = m = 0$, which is why $p_1$ is final. To make the automaton complete, add the sink $p_4$, which loops on $a$ and $b$.

**Step 2: $L_2$.** State $q_0$ is the start, and $q_1$ means "the first $a$ is read". Arrows: $q_0 \xrightarrow{a} q_1$ and $q_1 \xrightarrow{b} q_1$. Only $q_1$ is final. A $b$ from $q_0$, or an $a$ from $q_1$, goes to the sink.

```mermaid
flowchart LR
  p0((p0)) -- a --> p2((p2))
  p0 -- b --> p1(((p1)))
  p1 -- b --> p1
  p1 -- a --> p2
  p2 -- a --> p2
  p2 -- b --> p3(((p3)))
  q0((q0)) -- a --> q1(((q1)))
  q1 -- b --> q1
```

<p class="caption">Double circles are final. The sink and its arrows are left out to keep the picture small.</p>

**Step 3: the union.** $L_3$ is the set of words $b^n a^m b$, together with the words $ab^n$. As an expression: $b^*a^*b + ab^*$. The word $ab$ is in both languages. $L_3$ is regular, because the union of two regular languages is regular.

**Check the result.** $bab$ goes $p_0 \to p_1 \to p_2 \to p_3$ and is accepted. $ba$ stops in $p_2$, which is not final, and it is not in $L_2$ either. Testing every word up to length 10 gives the same answer for the automata and for the expressions.

### Common mistakes

- Calling a diagram deterministic when a transition is missing. In this course, deterministic means **complete and unambiguous**.
- Giving the sink state a final circle.
- Accepting a word because the path passes through a final state. Only the state after the **last** symbol counts.
- Forgetting the FIN column in a transition table.
- **Making $p_1$ non-final in $b^*a^*b$.** The word $b$ alone is in the language, with $n = m = 0$.
- **Leaving arrows after a fixed last letter.** In $b^*a^*b$, nothing may follow the last $b$: every arrow from $p_3$ goes to the sink.
- **Drawing a union with two initial states.** An automaton has one initial state. Add a new one that copies the arrows of both starts.

### In one sentence

Build a DFA by giving each state one thing to remember, one arrow per letter, and a sink for the rest. For a union, write $e_1 + e_2$, or add a new start that copies both starts.

## Learn (beginner)

### What you will be able to do

- Test whether a word is accepted, by following the arrows.
- Say whether a diagram is complete, unambiguous and deterministic.
- Build a DFA and its table for a language like $b^*a^*b$.
- Describe the union of two languages, with its expression.

### Step 1: a machine that only says yes or no

Imagine a turnstile that reads a ticket code one character at a time. It has a few positions, called **states**, and moves between them depending on the character it reads. When the code ends, a green light means "accepted" and a red light means "rejected".

That is a **finite automaton**. Its only memory is the state it is in. It never goes back, and it never writes anything down.

<details><summary>Try it: why can't such a machine count up to any number?</summary>

It has a fixed number of states, and each state is its only memory. To remember any count, it would need a new state for every number, so infinitely many.

</details>

### Step 2: reading the drawing and testing a word

- Circles are **states**. A small arrow marks the **initial** state, where you start.
- Arrows are **transitions**: "if you read this letter, go there".
- A double circle is a **final** state: if the word ends there, it is accepted.

To test a word, put your finger on the initial state. Follow one arrow per letter. When the word is finished, look where your finger is: final means accepted.

Example: states $\alpha$ (start), $\beta$, $\gamma$ (final), with $\alpha \xrightarrow{b} \beta$, $\beta \xrightarrow{b} \beta$, $\beta \xrightarrow{a} \gamma$ and $\gamma \xrightarrow{b} \gamma$. For $bbab$: $\alpha \to \beta \to \beta \to \gamma \to \gamma$. It ends in $\gamma$, so it is accepted.

<details><summary>Try it: is bba accepted? And bb?</summary>

$bba$: $\alpha \to \beta \to \beta \to \gamma$, final, so accepted. $bb$: $\alpha \to \beta \to \beta$. The word ends in $\beta$, which is not final, so it is rejected. Passing near a final state does not count.

</details>

### Step 3: the table is the same drawing

A table is easier to check than a drawing. Each row is a state, each column a letter, and the cell says where to go. The FIN column says what happens when the word ends: ACCEPTE for a final state, ERREUR for the others.

| State | a | b | FIN |
| --- | --- | --- | --- |
| $\alpha$ | $\delta$ | $\beta$ | ERREUR |
| $\beta$ | $\gamma$ | $\beta$ | ERREUR |
| $\gamma$ | $\delta$ | $\gamma$ | ACCEPTE |
| $\delta$ | $\delta$ | $\delta$ | ERREUR |

Row $\alpha$ says: reading $a$ goes to $\delta$, reading $b$ goes to $\beta$. Here $\delta$ is a trash state, explained in the next step.

<details><summary>Try it: using the table, where does ab end?</summary>

In $\delta$. From $\alpha$, $a$ goes to $\delta$, and $\delta$ goes to itself on $b$. The FIN cell of $\delta$ is ERREUR, so $ab$ is rejected.

</details>

### Step 4: exactly one arrow per letter

For a machine that never hesitates, every state needs **exactly one** arrow for each letter.

- Zero arrows for a letter: the machine is stuck. It is **not complete**.
- Two arrows for the same letter: it cannot choose. It is **ambiguous**.
- Exactly one arrow: it is **deterministic** (complete and unambiguous).

To fill the missing arrows, add a **sink** (état poubelle). It is not final, and it loops on every letter. Every missing arrow goes to it, and once there, the word is rejected.

The teacher calls a state you can never leave **absorbing** (état absorbant). The sink is absorbing. A final state can be absorbing too: in the automaton for "contains $aba$", the last state loops on $a$ and $b$, so once $aba$ is read, the word is accepted whatever follows.

<details><summary>Try it: a state has no arrow for b, and another state has two arrows for a. What is wrong?</summary>

The first breaks completeness, and the second breaks unambiguity. So the diagram is not deterministic. A sink fixes the first problem, but the second needs the subset construction.

</details>

### Step 5: building a DFA from a description

Give each state one thing to remember. Take "exactly one $b$" over $\{a, b\}$:

1. $q_0$ means "no $b$ yet". It is the start. Reading $a$ changes nothing, so $q_0 \xrightarrow{a} q_0$.
2. Reading $b$ means "one $b$": $q_0 \xrightarrow{b} q_1$.
3. In $q_1$, more $a$ change nothing: $q_1 \xrightarrow{a} q_1$. The word may stop here, so $q_1$ is final.
4. A second $b$ breaks the rule: $q_1 \xrightarrow{b}$ sink.

```mermaid
flowchart LR
  q0((q0)) -- a --> q0
  q0 -- b --> q1(((q1)))
  q1 -- a --> q1
  q1 -- b --> s((sink))
  s -- a, b --> s
```

<p class="caption">Each state is one fact: "no b yet", "one b", or "too many b".</p>

<details><summary>Try it: build a DFA over {a, b} for the words that start with ab.</summary>

0 means "nothing read", 1 means "read $a$", 2 means "read $ab$". Arrows: $0 \xrightarrow{a} 1$, $1 \xrightarrow{b} 2$, and 2 loops on $a$ and $b$. Only 2 is final. A $b$ from 0, or an $a$ from 1, goes to the sink.

</details>

### Step 6: the union of two languages

The **union** $L_1 \cup L_2$ holds every word that is in $L_1$ or in $L_2$, or in both. With expressions, just write $e_1 + e_2$.

For example, $L_1 = ab^*a$ and $L_2 = bb^*$ give $L_1 \cup L_2 = ab^*a + bb^*$. A word of $L_1$ starts with $a$ and a word of $L_2$ starts with $b$, so no word is in both.

For one automaton, add a new start state. Copy onto it the arrows of both old starts. It is final if one of the old starts was final.

<details><summary>Try it: is the union of two regular languages always regular?</summary>

Yes. If $e_1$ and $e_2$ are regular expressions, $e_1 + e_2$ is a regular expression too.

</details>

### Exam recipe: build a DFA from a description

1. Write the language as a pattern, like $b^*a^*b$.
2. List what the machine must remember, one meaning per state.
3. Draw one arrow per letter from each state.
4. Mark as final every state where the word may stop. Check the shortest word, like $b$.
5. Send every move that breaks the pattern to a sink, then write the table.
6. Test two words that should be accepted and one that should not.

### Exam recipe: test a word, or check determinism

1. Start on the initial state, follow one arrow per letter.
2. Accept only if the last state is final.
3. For determinism, check every cell of the table: exactly one state in each.

### Exam recipe: the union $L_1 \cup L_2$

1. Describe it in words: the words of $L_1$, together with the words of $L_2$.
2. Write the expression $e_1 + e_2$.
3. Say which words are in both, if any.
4. Say it is regular, because the union of two regular languages is regular.
5. If an automaton is asked, add a new start that copies both starts.

### Exam-style exercise, solved slowly

**Task.** Over $\{a, b\}$, let $L_1 = \{ a b^n a \mid n \ge 0 \}$ and $L_2 = \{ b^n \mid n \ge 1 \}$.

1. Build a DFA for $L_1$.
2. Build a DFA for $L_2$.
3. Describe $L_1 \cup L_2$.

**Question 1, what to remember.** A word of $L_1$ is one $a$, some $b$, then one last $a$.

- State 0: nothing read. Reading $a$ goes to 1. Reading $b$ breaks the pattern, so it goes to the sink.
- State 1: the first $a$ is read. Each $b$ keeps us in 1. The last $a$ goes to 2.
- State 2: the last $a$ is read. It is final. Anything after it goes to the sink.

| State | a | b | FIN |
| --- | --- | --- | --- |
| 0 | 1 | sink | ERREUR |
| 1 | 2 | 1 | ERREUR |
| 2 (final) | sink | sink | ACCEPTE |
| sink | sink | sink | ERREUR |

Test: $abba$ goes $0 \to 1 \to 1 \to 1 \to 2$, accepted. $ab$ stops in 1, which is not final, so it is rejected.

**Question 2.** State 0 is the start. Reading $b$ goes to 3, "at least one $b$", which is final and loops on $b$. An $a$ from 0 or from 3 goes to the sink. The start is not final, because $n \ge 1$ excludes the empty word.

**Question 3.** $L_1 \cup L_2$ is the set of words $ab^na$, together with the words made of one or more $b$. As an expression: $ab^*a + bb^*$. No word is in both, because one starts with $a$ and the other with $b$. The union is regular.

One automaton for the union: states 0, 1, 2 and 3 from above, with 2 and 3 final. From the shared start 0, $a$ goes to 1 and $b$ goes to 3. Both arrows come from different letters, so the result is still deterministic.

```graph
Q0 as "0" at 0 1
Q1 as "1" at 2 0
Q2 as "2" at 4 0
Q3 as "3" at 2 2
P as "sink" at 4 2
start Q0
final Q2 Q3
Q0 -> Q1 a
Q0 -> Q3 b
Q1 -> Q1 b
Q1 -> Q2 a
Q2 -> P a,b
Q3 -> Q3 b
Q3 -> P a
P -> P a,b
step: $abba$ starts in 0.
focus Q0
step: $a$: from 0 to 1.
plain Q0
done Q0-Q1
focus Q1
step: $b$, $b$: the loop keeps the automaton in 1.
done Q1-Q1
focus Q1
step: $a$: from 1 to 2, which is final. $abba$ is **accepted**.
plain Q1
done Q1-Q2
good Q2
step: $bb$: 0 goes to 3, then the loop stays in 3, which is final. **Accepted**.
plain Q0-Q1 Q1-Q1 Q1-Q2 Q2 Q1
done Q0-Q3 Q3-Q3
good Q3
step: $abbab$: after $abba$ in 2, one more $b$ goes to the sink, and nothing leaves it. **Rejected**.
plain Q0-Q3 Q3-Q3 Q3
done Q2-P
bad P
```
<p class="caption">The union automaton. States 2 and 3 are final, and the sink catches every word that breaks both patterns.</p>

### Remember this

- Accept only if the last state is final; $\varepsilon$ is accepted when the start is final.
- Deterministic means exactly one arrow per state and per letter.
- A sink is not final and loops on every letter.
- Build a DFA with one meaning per state, and check the shortest word.
- Union: $e_1 + e_2$, and it is always regular.

## Key points

- Diagram: one initial state, any number of final states (double circles).
- Table: one row per state, one column per symbol, plus FIN (ACCEPTE / ERREUR).
- Complete: at least one transition per (state, symbol). Unambiguous: at most one. Deterministic: exactly one.
- Sink state (poubelle): non-final, loops on every symbol, receives the missing transitions.
- Absorbing state (absorbant): no arrow leaves it. A sink is absorbing and not final.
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

Q: When you build a DFA from a description, what does each state stand for?
A: One thing to remember about what was read so far, like "only $b$ so far".

Q: States of a DFA for $b^*a^*b$?
A: $p_0$ start, $p_1$ only $b$ read (final), $p_2$ some $a$ read, $p_3$ last $b$ read (final), plus a sink.

Q: Is the word $b$ in $\{b^n a^m b \mid n, m \ge 0\}$?
A: Yes, with $n = m = 0$.

Q: Expression for $L_1 \cup L_2$?
A: $e_1 + e_2$, where $e_1$ and $e_2$ describe $L_1$ and $L_2$.

Q: How do you build one automaton for $L_1 \cup L_2$?
A: Add a new initial state that copies the arrows of both starts, final if either start was final, then determinise if needed.

Q: What is an absorbing state (état absorbant)?
A: A state the automaton can never leave: all its arrows loop back to it. A sink is absorbing and not final; a final absorbing state accepts every word that reaches it.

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

### Which words are in both $b^*a^*b$ and $ab^*$?
- [x] Only $ab$
- [ ] $ab$ and $abb$
- [ ] None
> $abb$ is not in $b^*a^*b$: after the $a$ block, only one $b$ may come.

### To build an automaton for $L_1 \cup L_2$, you...
- [ ] keep two initial states
- [x] add a new initial state that copies the arrows of both starts
- [ ] link the final states of the first to the start of the second
> The third choice builds the concatenation. An automaton has exactly one initial state.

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
4. Build a DFA over $\{a, b\}$ for $\{a^n b^m \mid n \ge 1, m \ge 1\}$, with its table.
   <details><summary>Solution</summary>

   0 is the start, 1 means "at least one $a$", 2 means "at least one $b$ after the $a$". Only 2 is final.

   | State | a | b | FIN |
   | --- | --- | --- | --- |
   | 0 | 1 | sink | ERREUR |
   | 1 | 1 | 2 | ERREUR |
   | 2 (final) | sink | 2 | ACCEPTE |
   | sink | sink | sink | ERREUR |

   </details>
5. Build one DFA for $b^*a^*b + ab^*$, the union of the worked example.
   <details><summary>Solution</summary>

   Add a start $s$ that copies the arrows of $p_0$ and $q_0$: $s \xrightarrow{a} \{p_2, q_1\}$ and $s \xrightarrow{b} \{p_1\}$. Then apply the subset construction. A set is final if it holds $p_1$, $p_3$ or $q_1$.

   | Set | a | b | Final |
   | --- | --- | --- | --- |
   | $\{s\}$ | $\{p_2, q_1\}$ | $\{p_1\}$ | no |
   | $\{p_2, q_1\}$ | $\{p_2\}$ | $\{p_3, q_1\}$ | yes |
   | $\{p_1\}$ | $\{p_2\}$ | $\{p_1\}$ | yes |
   | $\{p_2\}$ | $\{p_2\}$ | $\{p_3\}$ | no |
   | $\{p_3, q_1\}$ | $\emptyset$ | $\{q_1\}$ | yes |
   | $\{p_3\}$ | $\emptyset$ | $\emptyset$ | yes |
   | $\{q_1\}$ | $\emptyset$ | $\{q_1\}$ | yes |
   | $\emptyset$ | $\emptyset$ | $\emptyset$ | no |

   The empty set is the sink. $\{p_2, q_1\}$ is final because the word $a$ is in $L_2$.

   </details>
6. (Chapter 3 slides, example.) The DFA $M$ below reads numbers. Its alphabet is $\{0, 1, \dots, 9, .\}$, and the label C stands for any digit. Its final states are 1 and 3. Run $M$ on $123.45$ and on $88.0.$, and say which word it accepts. Then describe its language in words.
   <details><summary>Solution</summary>

   ```graph
   N0 as "0" at 0 0
   N1 as "1" at 1.5 0
   N2 as "2" at 1.5 1.5
   N3 as "3" at 3 1.5
   N4 as "4" at 0 3
   start N0
   final N1 N3
   N0 -> N1 C
   N0 -> N4 .
   N1 -> N1 C
   N1 -> N2 .
   N2 -> N3 C
   N2 -> N4 .
   N3 -> N3 C
   N3 -> N4 .
   N4 -> N4 C,.
   step: Start in 0, before reading $123.45$.
   focus N0
   step: Read $1$, $2$, $3$: the arrow C goes to 1, then the loop C keeps M in 1.
   done N0-N1 N1-N1
   focus N1
   step: Read the dot: 1 goes to 2.
   done N1-N2
   focus N2
   step: Read $4$ and $5$: 2 goes to 3, then the loop keeps M in 3. The word ends in a final state, so $123.45$ is accepted.
   done N2-N3 N3-N3
   good N3
   ```

   | Word | States visited | Last state | Result |
   | --- | --- | --- | --- |
   | $123.45$ | 0, 1, 1, 1, 2, 3, 3 | 3 (final) | accepted |
   | $88.0.$ | 0, 1, 1, 2, 3, 4 | 4 (not final) | rejected |

   State 4 is a sink: every arrow from 4 comes back to 4. A dot at the start, or a second dot, leads there.

   $M$ accepts one or more digits, then possibly a dot followed by one or more digits. So $42$ and $3.14$ are accepted. The words $12.$ (ends in 2) and $.5$ (ends in 4) are rejected.

   </details>
7. (Class exercise, with the teacher's correction.) Over $\Sigma = \{0, 1\}$, an automaton has four states. A is initial, D is final. Moves: A: 0→B, 1→C. B: 0→A, 1→D. C: 0→D, 1→C. D: 0→C, 1→D. Test $01$, $001$, $101$, $1101$ and $\varepsilon$, then describe the language exactly.
   <details><summary>Solution</summary>

   | Word | States visited | Result |
   | --- | --- | --- |
   | $01$ | A, B, D | accepted |
   | $001$ | A, B, A, C | rejected |
   | $101$ | A, C, D, D | accepted |
   | $1101$ | A, C, C, D, D | accepted |
   | $\varepsilon$ | A, not final | rejected |

   Each state remembers two facts: is the number of 0 odd, and has a 1 been read? A is (even, no), B (odd, no), C (even, yes), D (odd, yes). So $L = \{ w \in \{0,1\}^* \mid \lvert w\rvert_0 \text{ is odd and } \lvert w\rvert_1 \ge 1 \}$, as in the teacher's correction. The whole exercise is on the TD 3 page.

   </details>
