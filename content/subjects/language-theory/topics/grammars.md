---
id: grammars
title: Grammars and the Chomsky hierarchy
lang: en
minutes: 30
tags: [language-theory, chapter-5, grammars]
prereqs: [words-and-languages]
sources:
  - title: THL chapitre 5, grammaires formelles
    url: https://drive.google.com/file/d/1WJ28Z8UfwBCwRckrfkjHHsbkfkWzB5OB/view
---

## Learn

A **grammar** is a set of rewriting rules that generates the words of a language. You start from a special symbol and keep replacing symbols until only letters of the alphabet remain.

### Formal definition

A grammar is a 4-tuple $G = (N, T, P, S)$:

- $N$: non-terminal symbols (variables), a finite set.
- $T$: terminal symbols (the alphabet), with $N \cap T = \emptyset$.
- $P$: production rules $\alpha \to \beta$ with $\alpha \in (N \cup T)^+$ and $\beta \in (N \cup T)^*$.
- $S \in N$: the **axiom**, where every derivation starts.

$w \Rightarrow w'$ (direct derivation) means one rule was applied once. $w \Rightarrow^* w'$ means zero or more times. The language generated is:

$$
L(G) = \{ w \in T^* \mid S \Rightarrow^* w \}
$$

**Worked example.** $G = (\{S\}, \{a,b\}, \{S \to aSb,\ S \to \varepsilon\}, S)$.

1. $S \Rightarrow \varepsilon$, so $\varepsilon \in L(G)$.
2. $S \Rightarrow aSb \Rightarrow ab$.
3. $S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb$.

So $L(G) = \{a^n b^n \mid n \ge 0\}$. One grammar gives one language, but one language can have many grammars. Two grammars are **equivalent** if they generate the same language.

For example, $\{a^k b^2 \mid k \ge 1\}$ comes from $S \to aS \mid ABb$, $A \to Aa \mid a$, $B \to b$. It also comes from $S \to aS \mid aA$, $A \to aA \mid bB$, $B \to b$.

### The Chomsky hierarchy

| Type | Name | Rule form | Recognised by |
| --- | --- | --- | --- |
| 0 | Unrestricted | $\alpha \to \beta$ | Turing machine |
| 1 | Context-sensitive (monotone) | $\lvert\alpha\rvert \le \lvert\beta\rvert$ | Linear-bounded automaton |
| 2 | Context-free | $A \to \beta$, $A \in N$ | Pushdown automaton |
| 3 | Regular | $A \to wB$ or $A \to w$ (right), or $A \to Bw$ or $A \to w$ (left) | Finite automaton |

The last column is not in this year's slides. The course only studies finite automata, the machines for type 3.

Each type is included in the one below it: type 3 is inside type 2, which is inside type 1, which is inside type 0. In every type, the left side of a rule holds at least one non-terminal. Type 1 allows one exception to "never shrink": the rule $S \to \varepsilon$ on the axiom.

<figure class="fig">
<svg viewBox="0 0 340 295" role="img" aria-label="The four grammar types of the Chomsky hierarchy">
<rect class="f-a" x="50" y="4" width="240" height="35" rx="6"/>
<text class="" x="170" y="27.1">Type 0: anything</text>
<path class="f-line" d="M170.0,39.0 L170.0,60.0"/>
<polygon class="f-head" points="170.0,69.0 164.0,58.0 176.0,58.0"/>
<rect class="f-a" x="50" y="69" width="240" height="54" rx="6"/>
<text class="" x="170" y="92.1">Type 1: rules never</text>
<text class="" x="170" y="111.1">shrink</text>
<path class="f-line" d="M170.0,123.0 L170.0,144.0"/>
<polygon class="f-head" points="170.0,153.0 164.0,142.0 176.0,142.0"/>
<rect class="f-a" x="50" y="153" width="240" height="54" rx="6"/>
<text class="" x="170" y="176.1">Type 2: left side is one</text>
<text class="" x="170" y="195.1">variable</text>
<path class="f-line" d="M170.0,207.0 L170.0,228.0"/>
<polygon class="f-head" points="170.0,237.0 164.0,226.0 176.0,226.0"/>
<rect class="f-a" x="50" y="237" width="240" height="54" rx="6"/>
<text class="" x="170" y="260.1">Type 3: regular, one</text>
<text class="" x="170" y="279.1">variable at one end</text>
</svg>
</figure>

<p class="caption">Each box adds a restriction. Type 3 is the simplest and the easiest to recognise.</p>

**Which type is a grammar?** The course keeps the **highest** type whose form all the rules satisfy: try type 3 first, then 2, then 1, then 0. For a **language**, look for a type 3 grammar. If none exists, try type 2, then type 1, then type 0.

Examples:

- $S \to aSb \mid \varepsilon$ is type 2 (not type 3, because the variable is in the middle).
- $S \to 0S0 \mid 1S1 \mid 0 \mid 1 \mid \varepsilon$ generates the palindromes, type 2.
- $S \to bS \mid cc$ is a right regular grammar, type 3. Its language is $\{b^n cc \mid n \ge 0\}$.

<details><summary>Check yourself: give a grammar for {a b^n a | n ≥ 0}</summary>

$S \to aBa$, $B \to bB \mid \varepsilon$. The variable $B$ builds $b^n$, and $S$ wraps it in two a's.

</details>

### Is a word in L(G)? Write a derivation

To show that a word $w$ is in $L(G)$, give a **derivation**: a chain from $S$ to $w$, one rule per step. The derivation is the proof, so write every step.

When a line has several non-terminals, rewrite the leftmost one first. This is a **leftmost derivation**, and it is the easiest kind to check.

Example: $S \to AB$, $A \to aA \mid a$, $B \to bB \mid b$. For $aabb$:

$$
S \Rightarrow AB \Rightarrow aAB \Rightarrow aaB \Rightarrow aabB \Rightarrow aabb
$$

The rules used are $S \to AB$, $A \to aA$, $A \to a$, $B \to bB$ and $B \to b$. The last line has no non-terminal left, so the word is reached.

### Derivation trees

For a context-free grammar (type 2), a **derivation tree** (or syntax tree) draws a derivation as a tree:

- the root is the axiom;
- the inner nodes are non-terminals, and the leaves are terminals or $\varepsilon$;
- the children of a node $X$ are $Y_1 \dots Y_n$, from left to right, when the rule $X \to Y_1 \dots Y_n$ was used.

Read the leaves from left to right: they spell the word. The tree forgets the order in which the rules were applied, and keeps only which rule rewrote which symbol.

**Course example.** $T = \{a, b, 0, 1, +, *, (, )\}$, $N = \{E, I\}$, axiom $E$, and the rules $E \to I \mid E*E \mid E+E \mid (E)$ and $I \to a \mid b \mid Ia \mid Ib \mid I0 \mid I1$. Here is the tree of $a*(a+b00)$.

```graph
E0 as "E" at 2.1 0
E1 as "E" at 0 0.75
M1 as "*" at 0.7 0.75
E2 as "E" at 3.5 0.75
I1 as "I" at 0 1.5
P1 as "(" at 1.4 1.5
E3 as "E" at 3.5 1.5
P2 as ")" at 5.6 1.5
A1 as "a" at 0 2.25
E4 as "E" at 2.1 2.25
PL as "+" at 2.8 2.25
E5 as "E" at 4.2 2.25
I2 as "I" at 2.1 3
I3 as "I" at 4.2 3
A2 as "a" at 2.1 3.75
I4 as "I" at 3.85 3.75
Z1 as "0" at 4.9 3.75
I5 as "I" at 3.5 4.5
Z2 as "0" at 4.2 4.5
B1 as "b" at 3.5 5.25
E0 - E1
E0 - M1
E0 - E2
E1 - I1
I1 - A1
E2 - P1
E2 - E3
E2 - P2
E3 - E4
E3 - PL
E3 - E5
E4 - I2
I2 - A2
E5 - I3
I3 - I4
I3 - Z1
I4 - I5
I4 - Z2
I5 - B1
good A1 M1 P1 A2 PL B1 Z2 Z1 P2
```
<p class="caption">The leaves, in green, read $a * ( a + b 0 0 )$ from left to right. The chain $I \to I0 \to I00 \to b00$ builds the name $b00$.</p>

The course gives this derivation for the tree:

$$
E \Rightarrow E*E \Rightarrow I*E \Rightarrow a*E \Rightarrow a*(E) \Rightarrow a*(E+E) \Rightarrow a*(I+E) \Rightarrow a*(a+E) \Rightarrow a*(a+I) \Rightarrow a*(a+I0) \Rightarrow a*(a+I00) \Rightarrow a*(a+b00)
$$

The slide prints the second line as $1*E$. It is $I*E$: the rule $E \to I$ was applied to the left $E$.

### Leftmost and rightmost derivations

When a line has several non-terminals, you choose which one to rewrite. A **leftmost derivation** always rewrites the leftmost non-terminal. A **rightmost derivation** always rewrites the rightmost one.

Course example, the word $a*(b+a0)$:

- Leftmost: $E \Rightarrow E*E \Rightarrow I*E \Rightarrow a*E \Rightarrow a*(E) \Rightarrow a*(E+E) \Rightarrow a*(I+E) \Rightarrow a*(b+E) \Rightarrow a*(b+I) \Rightarrow a*(b+I0) \Rightarrow a*(b+a0)$.
- Rightmost: $E \Rightarrow E*E \Rightarrow E*(E) \Rightarrow E*(E+E) \Rightarrow E*(E+I) \Rightarrow E*(E+I0) \Rightarrow E*(E+a0) \Rightarrow E*(I+a0) \Rightarrow E*(b+a0) \Rightarrow I*(b+a0) \Rightarrow a*(b+a0)$.

The two derivations use the same rules in a different order, so they give the **same tree**. When every line has only one non-terminal, the leftmost and the rightmost derivations are identical.

<details><summary>Check yourself: in the rightmost derivation above, why does E*E become E*(E) and not I*E?</summary>

Both $E$ can be rewritten, and a rightmost derivation always picks the rightmost one. So the second $E$ is rewritten first, by $E \to (E)$. The left $E$ waits until the end.

</details>

### Ambiguous grammars

A grammar is **ambiguous** when some word has **two different derivation trees**. Two different leftmost derivations of the same word prove it too.

Course exercise 3: $S \to aSb \mid SS \mid \varepsilon$. The word $ab$ has two trees:

- $S \Rightarrow aSb \Rightarrow ab$;
- $S \Rightarrow SS \Rightarrow aSbS \Rightarrow abS \Rightarrow ab$.

```graph
R1 as "S" at 0.6 0
A1 as "a" at 0 1
S1 as "S" at 0.6 1
B1 as "b" at 1.2 1
N1 as "ε" at 0.6 2
R2 as "S" at 3.4 0
L2 as "S" at 2.7 1
Q2 as "S" at 4.1 1
A2 as "a" at 2.1 2
S2 as "S" at 2.7 2
B2 as "b" at 3.3 2
N2 as "ε" at 2.7 3
N3 as "ε" at 4.1 2
R1 - A1
R1 - S1
R1 - B1
S1 - N1
R2 - L2
R2 - Q2
L2 - A2
L2 - S2
L2 - B2
S2 - N2
Q2 - N3
good A1 B1 A2 B2
dim N1 N2 N3
note R1 tree 1
note R2 tree 2
```
<p class="caption">Two different trees for the same word $ab$, so the grammar is ambiguous. The $\varepsilon$ leaves add nothing to the word.</p>

One word with two trees is enough. To prove a grammar is ambiguous, give the word and draw both trees, or write both leftmost derivations.

### Is a word outside L(G)? Find what every rule keeps

Failing to find a derivation proves nothing: maybe you missed one. To prove $w \notin L(G)$, find a property that holds for $S$ and that every rule keeps. Then every word of $L(G)$ has it.

Useful properties are a count ("as many $a$ as $b$"), a shape ("all $a$ before all $b$") or the ends ("first letter equals last letter"). If $w$ breaks the property, no derivation can reach it.

Example: in $S \to aSb \mid ab$, every rule adds one $a$ and one $b$. So $aab$, with two $a$ and one $b$, is not in $L(G)$.

<details><summary>Check yourself: with S → aSbb | abb, is aabbb in L(G)?</summary>

No. Every rule adds one $a$ and two $b$, so every word has twice as many $b$ as $a$. The word $aabbb$ has 2 $a$ and 3 $b$.

</details>

### Describing L(G)

The exam often asks "describe the language generated". Follow four steps:

1. Derive the three or four smallest words.
2. Say what each rule adds to the word.
3. Write the set in set notation, with its conditions ($n \ge 0$ or $n \ge 1$).
4. Check the property in both directions: every derived word has it, and every word with it can be derived.

Example: $S \to aSbb \mid abb$ gives $abb$, $aabbbb$, $aaabbbbbb$. Each step adds one $a$ and two $b$, and the shortest word already has one $a$. So $L(G) = \{a^n b^{2n} \mid n \ge 1\}$.

### Type of a grammar, type of a language

The **type of a grammar** is the highest type that all its rules fit. Check every rule, because one rule is enough to push the grammar up a type.

The **type of a language** is the highest type of a grammar that generates it. So a type 2 grammar can still generate a regular language.

Example: $S \to aBa$, $B \to bB \mid \varepsilon$ is type 2, because $B$ sits in the middle. But its language $ab^*a$ is regular: $S \to aB$, $B \to bB \mid a$ is type 3.

To say a language is type 2 and **not** type 3, you need a reason it is not regular. Use the pumping lemma, or say the language needs unbounded counting.

### Left regular and right regular grammars

The course defines type 3 in two versions, with $A, B \in N$ and $w \in T^*$:

- **right regular**: every rule is $A \to wB$ or $A \to w$, so the non-terminal is at the right end;
- **left regular**: every rule is $A \to Bw$ or $A \to w$, so the non-terminal is at the left end.

A grammar is regular (type 3) if it is left regular **or** right regular. Mixing both sides in one grammar is not allowed.

| Grammar | Rules | Verdict |
| --- | --- | --- |
| $G_1$ | $S \to Sb \mid Ab$, $A \to Aa \mid a$ | left regular, type 3 |
| $G_2$ | $S \to aS \mid aA$, $A \to bA \mid b$ | right regular, type 3 |
| $G_3$ | $S \to aS \mid aA$, $A \to Ab \mid b$ | not regular: $aS$ is right, $Ab$ is left |

$G_1$ and $G_2$ generate the same language, $\{a^n b^m \mid n, m \ge 1\}$. $G_1$ builds its words from right to left, and $G_2$ from left to right. $G_3$ generates it too, but it is only type 2.

<details><summary>Check yourself: is S → aA, A → Ab | b regular?</summary>

No. $S \to aA$ puts the non-terminal on the right, and $A \to Ab$ puts it on the left. The grammar is neither left regular nor right regular, so it is type 2.

</details>

### Type 1 and type 0 in practice

A **type 1** (monotone) rule never shrinks: $|\alpha| \le |\beta|$. Its left side can hold several symbols, like $CB \to BC$. The axiom alone may still go to $\varepsilon$.

A rule $A \to \varepsilon$ on any other non-terminal shrinks, so it breaks type 1. This gives a trap: $S \to bA$, $A \to aA \mid \varepsilon$ is type 3 by its form, but not type 1. Its language $ba^*$ is still type 1, because $S \to bA \mid b$, $A \to aA \mid a$ generates it with no $\varepsilon$ rule. The inclusion type 3 $\subset$ type 1 always holds for languages. Last year's revision sheet asks exactly this (exercise 4 b).

A **type 0** grammar allows any rule, as long as the left side holds at least one non-terminal. A rule like $AB \to A$, which shrinks the word, makes a grammar type 0.

The classic type 1 language is $\{a^n b^n c^n \mid n \ge 1\}$: a type 2 grammar cannot match three counts. Course exercise 5 below derives $aabbcc$ with such a grammar.

### Building a grammar for a language

Two patterns cover most exam questions:

- **Matched counts** ($a^n b^n$): one rule adds both sides at once, around a variable in the middle.
- **Independent blocks** ($a^n b^m$): one variable per block, chained one after the other.

| Language | Grammar | Type |
| --- | --- | --- |
| $\{a^n b^n \mid n \ge 0\}$ | $S \to aSb \mid \varepsilon$ | 2 |
| $\{a^n b^{2n} \mid n \ge 0\}$ | $S \to aSbb \mid \varepsilon$ | 2 |
| $\{a^n b^m c^n \mid n, m \ge 0\}$ | $S \to aSc \mid B$, $B \to bB \mid \varepsilon$ | 2 |
| $\{a^n b^m \mid n, m \ge 1\}$ | $S \to aS \mid aA$, $A \to bA \mid b$ | 3 |
| Words over $\{a, b\}$ ending in $b$ | $S \to aS \mid bS \mid b$ | 3 |

<details><summary>Check yourself: give a grammar for {0^n 1 0^n | n ≥ 0}.</summary>

$S \to 0S0 \mid 1$. Each step adds one 0 on each side, and the rule $S \to 1$ ends the word. It is type 2, because the variable is in the middle.

</details>

### Worked example: a grammar with a mirror

**Task.** $G = (\{a, b, c\}, \{S\}, P, S)$ with $P$: $S \to aSa \mid bSb \mid c$.

1. Are $abcba$, $acb$, $bacab$ and $abcab$ in $L(G)$? Justify.
2. Describe $L(G)$.
3. Give the type of $G$ and of $L(G)$.

**Step 1: $abcba$.** $S \Rightarrow aSa \Rightarrow abSba \Rightarrow abcba$. The derivation reaches the word, so $abcba \in L(G)$.

**Step 2: $acb$.** Each rule puts the same letter at both ends, or is the single $c$. So every word longer than one letter starts and ends with the same letter. The word $acb$ starts with $a$ and ends with $b$, so $acb \notin L(G)$.

**Step 3: the other two.** $S \Rightarrow bSb \Rightarrow baSab \Rightarrow bacab$, so $bacab \in L(G)$. The word $abcab$ starts with $a$ and ends with $b$, so it is out, for the same reason as $acb$.

**Step 4: describe.** The smallest words are $c$, $aca$, $bcb$, $aacaa$, $abcba$. There is exactly one $c$, in the middle, and the right half is the left half read backwards. With $w^R$ for the mirror of $w$:

$$
L(G) = \{ w\,c\,w^R \mid w \in \{a, b\}^* \}
$$

**Step 5: types.** Every rule has one non-terminal on the left, so $G$ is at least type 2. The rule $S \to aSa$ puts $S$ in the middle, so $G$ is not type 3. The language is not regular either: pump $a^p c a^p$, and $y$ sits in the first block of $a$. Deleting it breaks the mirror, so $L(G)$ is type 2.

**Check the result.** Listing every word the grammar makes, up to length 7, gives exactly the words $w c w^R$. That includes the 15 words with $|w| \le 3$ and nothing else.

### Worked example: four grammars, four types (course exercise 5)

**Task.** Classify these grammars and justify. Give $L(G_1)$ and $L(G_2)$, and derive $aabbcc$ with $G_3$.

- $G_1$: $S \to aS \mid aB$, $B \to bB \mid b$.
- $G_2$: $S \to aSb \mid ab$.
- $G_3$: $S \to aSBC \mid aBC$, $CB \to BC$, $aB \to ab$, $bB \to bb$, $bC \to bc$, $cC \to cc$.
- $G_4$: $S \to AB$, $AB \to A$, $A \to a$.

**Step 1: $G_1$.** Every rule is $A \to wB$ or $A \to w$, with the non-terminal at the right end. So $G_1$ is right regular, **type 3**.

**Step 2: $G_2$.** Every left side is one non-terminal, so it is at least type 2. The rule $S \to aSb$ puts $S$ in the middle, so it is not regular. $G_2$ is **type 2**.

**Step 3: $G_3$.** Some left sides hold two symbols, like $CB$, so it is not type 2. No rule shrinks: $CB \to BC$ keeps 2 symbols, and the others go from 1 or 2 symbols to at least as many. So $G_3$ is **type 1**.

**Step 4: $G_4$.** The rule $AB \to A$ goes from 2 symbols to 1, so it shrinks and breaks type 1. $G_4$ is **type 0**.

**Step 5: the languages.** In $G_1$, $S$ makes one or more $a$, then $B$ one or more $b$: $L(G_1) = \{a^n b^m \mid n, m \ge 1\}$. In $G_2$, each $aSb$ adds one $a$ and one $b$ around the middle: $L(G_2) = \{a^n b^n \mid n \ge 1\}$.

**Step 6: derive $aabbcc$ with $G_3$.**

$$
S \Rightarrow aSBC \Rightarrow aaBCBC \Rightarrow aaBBCC \Rightarrow aabBCC \Rightarrow aabbCC \Rightarrow aabbcC \Rightarrow aabbcc
$$

The rules are $S \to aSBC$, $S \to aBC$, $CB \to BC$, $aB \to ab$, $bB \to bb$, $bC \to bc$ and $cC \to cc$. The rule $CB \to BC$ moves every $B$ before every $C$. Then each capital turns into its letter, from left to right.

**Check the result.** The hierarchy holds: type 3 $\subset$ type 2 $\subset$ type 1 $\subset$ type 0. The course also asks whether a regular language can have a type 2 grammar. Yes: $S \to SS \mid a$ is type 2 and generates $a^+$, which is regular.

The slide answers with $S \to aS \mid a$. That grammar is right regular, so it is type 3 and does not show the point. The rule $S \to SS$ is not regular, so $S \to SS \mid a$ is a true type 2 example.

### Common mistakes

- Forgetting that $S \to \varepsilon$ is a valid rule.
- Calling $S \to aSb$ regular. The variable sits in the middle, so it is type 2.
- Concluding a language is not regular only because your grammar is not type 3. Another grammar might be.
- **Saying a word is not in L(G) because one try failed.** Give a reason that holds for every derivation: a count or a shape that every rule keeps.
- **Calling a grammar ambiguous because a word has a leftmost and a rightmost derivation.** Those two can draw the same tree. Ambiguity needs two different trees.
- **Mixing left and right regular rules.** A type 3 grammar puts the non-terminal on the same side in every rule.
- **Mixing up the type of a grammar and the type of its language.** A type 2 grammar can generate a regular language.
- **Stopping a derivation too early.** A word of $L(G)$ contains only terminals, so the last line has no non-terminal.

### In one sentence

A derivation proves a word is in $L(G)$, and a property every rule keeps proves it is out. List the smallest words to describe $L(G)$, and read the rule shapes for the type.

## Learn (beginner)

### What you will be able to do

- Show that a word is in $L(G)$ with a derivation.
- Show that a word is not in $L(G)$, with a reason.
- Describe the language a grammar generates.
- Give the Chomsky type of a grammar and of its language.
- Write leftmost and rightmost derivations, draw the derivation tree, and show a grammar is ambiguous.
- Write a grammar for a language like $a^n b^n$.

### Step 1: rules that build words

Think of how an English sentence is built. A sentence is a subject, a verb and an object. A subject is an article and a noun. A grammar writes this down as **rules** that replace one thing by another.

```
Sentence → Subject Verb Object
Subject  → Article Noun
Article  → the
Noun     → dog | cat
Verb     → sees
```

Line by line: a sentence is made of three parts; a subject is made of two; and so on. The bar $\mid$ means "or". Starting from `Sentence` and replacing again and again gives "the dog sees the cat".

In language theory, the words are made of letters. A grammar has four parts, $G = (N, T, P, S)$:

1. $N$, the **non-terminals**: names for pieces, written in capitals. They never stay in the final word.
2. $T$, the **terminals**: the real letters, like $a$ and $b$.
3. $P$, the **rules**: each says "the left side can be replaced by the right side".
4. $S$, the **axiom**: the symbol where every word starts.

<details><summary>Try it: in S → aSb | ε, what are N and T?</summary>

$N = \{S\}$, because $S$ is the only name in capitals. $T = \{a, b\}$, the letters that stay in the words. $\varepsilon$ is not a letter: it is the empty word.

</details>

### Step 2: deriving a word, one rule at a time

A **derivation** applies one rule per step. The symbol $\Rightarrow$ means "becomes, by one rule". Take $S \to aSb \mid \varepsilon$:

$$
S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb
$$

1. $S$ becomes $aSb$, by the first rule.
2. The new $S$ becomes $aSb$ again, so the line is $aaSbb$.
3. The last $S$ becomes $\varepsilon$, so it disappears and $aabb$ remains.

The word has no capital left, so it is finished. This chain proves that $aabb$ is in $L(G)$. When a line has several capitals, replace the leftmost one first, so every step is easy to follow.

<details><summary>Try it: derive aba with S → aSa | b.</summary>

$S \Rightarrow aSa \Rightarrow aba$. First $S \to aSa$, then the middle $S$ becomes $b$. No capital is left, so the word is reached.

</details>

### Step 3: showing a word is not in the language

Trying and failing is not a proof. Instead, find something that **every rule keeps**, like a cashier who always adds one coin and one note together. The counts of coins and notes then always stay equal.

In $S \to aSb \mid ab$, every rule adds one $a$ and one $b$. So every word of $L(G)$ has as many $a$ as $b$. The word $aab$ has two $a$ and one $b$, so it is not in $L(G)$.

Other things a rule can keep: "all $a$ come before all $b$", "the first and last letters are equal", "the word starts with $a$".

<details><summary>Try it: with S → aS | b, is ba in L(G)?</summary>

No. Every rule either adds an $a$ in front or ends with a single $b$. So every word is some $a$ followed by exactly one $b$, at the end. The word $ba$ ends with $a$.

</details>

### Step 4: describing the language

To find $L(G)$, list the smallest words and look for the pattern. Take $S \to aSbb \mid abb$:

1. $S \Rightarrow abb$.
2. $S \Rightarrow aSbb \Rightarrow aabbbb$.
3. One more step gives $aaabbbbbb$.

Each step adds one $a$ and two $b$, and there is at least one $a$. So $L(G) = \{a^n b^{2n} \mid n \ge 1\}$. Always write the condition on $n$: here $n \ge 1$, because $abb$ is the smallest word.

<details><summary>Try it: describe the language of S → bS | cc.</summary>

The words are $cc$, $bcc$, $bbcc$, and so on. Each $bS$ adds one $b$ in front, and $cc$ ends the word. So $L(G) = \{b^n cc \mid n \ge 0\}$. Here $n \ge 0$, because $cc$ alone is a word.

</details>

### Step 5: the four types of Chomsky

Noam Chomsky sorted grammars by how strict their rules are. Stricter rules give languages that are easier to recognise.

| Type | Name | What every rule looks like |
| --- | --- | --- |
| 3 | Regular | One capital on the left. On the right: letters and at most one capital, always at the end (right regular) or always at the start (left regular) |
| 2 | Context-free | One capital on the left, anything on the right |
| 1 | Context-sensitive | The left side is never longer than the right side |
| 0 | Unrestricted | Anything |

```mermaid
flowchart TD
  A[Every rule has one capital on the left?] -- no --> B[Type 1 or 0]
  A -- yes --> C[Every right side has at most one capital, always at the same end?]
  C -- yes --> D[Type 3, regular]
  C -- no --> E[Type 2, context-free]
```

<p class="caption">Check every rule, and that the capital is always on the same side. One rule with a capital in the middle is enough to make the grammar type 2.</p>

<details><summary>Try it: what type is S → aSbb | ε?</summary>

Type 2. The left side is one capital, which is fine for type 2. But in $aSbb$ the capital is in the middle, not at the end, so it is not type 3.

</details>

<details><summary>Try it: is S → bA, A → aA | ε type 1?</summary>

No, though it is type 3. Type 1 means no rule shrinks, and only the axiom may go to $\varepsilon$. $A \to \varepsilon$ goes from 1 symbol to 0 and $A$ is not the axiom. Its language $ba^*$ is still type 1: $S \to bA \mid b$, $A \to aA \mid a$ makes the same words with no rule that shrinks.

</details>

### Step 6: the type of a grammar and the type of a language

A grammar gets the highest type that all its rules fit. A language can have many grammars. Its type is the highest type among all of them.

So $S \to aBa$, $B \to bB \mid \varepsilon$ is a type 2 grammar, because $B$ sits in the middle. Its language is $ab^*a$, and $S \to aB$, $B \to bB \mid a$ also makes it. That one is type 3, so the language is regular.

When a language needs a count that can grow without limit, like "as many $a$ as $b$", no type 3 grammar exists. Then the language is type 2.

<details><summary>Try it: is {a^n b^n | n ≥ 0} a regular language?</summary>

No. It must remember how many $a$ came, with no limit. The pumping lemma proves it. Its grammar $S \to aSb \mid \varepsilon$ is type 2, so the language is type 2.

</details>

### Step 7: writing a grammar for a language

Two patterns cover most exam questions.

- **Two counts that must match**, like $a^n b^n$: one rule adds both at once, with the capital in the middle. $S \to aSb \mid \varepsilon$.
- **Blocks that do not depend on each other**, like $a^n b^m$: one capital per block, one after the other. $S \to aS \mid B$, $B \to bB \mid \varepsilon$.

You can mix them. For $\{a^n b^m c^n\}$, the $a$ and $c$ match, and the $b$ are free in the middle: $S \to aSc \mid B$, $B \to bB \mid \varepsilon$.

<details><summary>Try it: give a grammar for {0^n 1 0^n | n ≥ 0}.</summary>

$S \to 0S0 \mid 1$. The 0 on the left and the 0 on the right must match, so one rule adds both. The single 1 ends the word in the middle.

</details>

### Step 8: drawing the derivation tree

A derivation can be drawn as a **tree**, like a family tree. The axiom is at the top. When a rule rewrites a symbol, its right side hangs under it as children, in order from left to right.

Take $S \to aSb \mid SS \mid \varepsilon$ and the derivation $S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb$:

1. The root is $S$. The rule $S \to aSb$ gives it three children: $a$, $S$, $b$.
2. The middle $S$ gets three children by $S \to aSb$ again.
3. The last $S$ gets one child, $\varepsilon$.

Read the leaves from left to right and skip the $\varepsilon$: $a\,a\,b\,b$. The leaves always spell the word.

<details><summary>Try it: in a derivation tree, which symbols can be leaves, and which are inside?</summary>

Leaves are terminals, like $a$ and $b$, or $\varepsilon$. Inside nodes are non-terminals, because each one was rewritten by a rule.

</details>

### Step 9: leftmost and rightmost derivations

When a line holds several capitals, you pick which one to rewrite. Two habits have names:

- **leftmost derivation**: always rewrite the capital furthest to the left;
- **rightmost derivation**: always rewrite the capital furthest to the right.

With $S \to aSb \mid SS \mid \varepsilon$ and the word $abab$:

- leftmost: $S \Rightarrow SS \Rightarrow aSbS \Rightarrow abS \Rightarrow abaSb \Rightarrow abab$;
- rightmost: $S \Rightarrow SS \Rightarrow SaSb \Rightarrow Sab \Rightarrow aSbab \Rightarrow abab$.

In the leftmost one, line 3 rewrites the first $S$ of $aSbS$. In the rightmost one, line 2 rewrites the second $S$ of $SS$. Both use the same rules on the same symbols, so they draw the **same tree**.

<details><summary>Try it: in the line aSbS, which S does a rightmost derivation rewrite?</summary>

The last one, after the $b$. A rightmost derivation always takes the capital furthest to the right.

</details>

### Step 10: ambiguous grammars

A grammar is **ambiguous** when one word has **two different trees**. It is like the sentence "I saw the man with the telescope": two readings for the same words.

With $S \to aSb \mid SS \mid \varepsilon$, the word $ab$ has two trees. Tree 1 uses $S \to aSb$ then $S \to \varepsilon$. Tree 2 starts with $S \to SS$: the first $S$ makes $ab$, the second makes $\varepsilon$.

```graph
R1 as "S" at 0.6 0
A1 as "a" at 0 1
S1 as "S" at 0.6 1
B1 as "b" at 1.2 1
N1 as "ε" at 0.6 2
R2 as "S" at 3.4 0
L2 as "S" at 2.7 1
Q2 as "S" at 4.1 1
A2 as "a" at 2.1 2
S2 as "S" at 2.7 2
B2 as "b" at 3.3 2
N2 as "ε" at 2.7 3
N3 as "ε" at 4.1 2
R1 - A1
R1 - S1
R1 - B1
S1 - N1
R2 - L2
R2 - Q2
L2 - A2
L2 - S2
L2 - B2
S2 - N2
Q2 - N3
good A1 B1 A2 B2
dim N1 N2 N3
note R1 tree 1
note R2 tree 2
```
<p class="caption">Same word $ab$, two different trees: the grammar is ambiguous.</p>

A leftmost and a rightmost derivation of the same tree are **not** two trees. To prove ambiguity, the trees themselves must differ, or you need two different leftmost derivations.

<details><summary>Try it: is S → aS | b ambiguous?</summary>

No. Each line has at most one capital, and from $S$ the next letter of the word decides the rule: $a$ means $S \to aS$, $b$ means $S \to b$. So every word has exactly one tree.

</details>

### Exam recipe: is the word in L(G)?

1. Count the letters of the word, and look at its first and last letters.
2. Find what every rule keeps (a count, an order, the ends).
3. If the word breaks it: write "not in $L(G)$", and give that reason.
4. Otherwise, derive it from $S$, one rule per line, leftmost capital first.
5. Stop when no capital is left, and check the line equals the word.

### Exam recipe: describe L(G)

1. Derive the three or four smallest words.
2. Say what each rule adds.
3. Write the set, like $\{a^n b^{2n} \mid n \ge 1\}$, or say it in one sentence.
4. Check the smallest word fits your condition on $n$.

### Exam recipe: give the type

1. Grammar: check every rule against type 3, then type 2, then type 1.
2. Answer with the highest type that all rules fit, and name the rule that stops the type above it.
3. Language: if another grammar of type 3 exists, the language is regular.
4. If the language needs unbounded counting, say it is not regular, so it is type 2.

### Exam recipe: build a grammar

1. Find the letters whose counts must match. They are added by the same rule.
2. Find the free blocks. Each gets its own capital with a loop rule.
3. Add the stopping rule: $\varepsilon$, or the smallest word.
4. Derive two small words to check.

### Exam recipe: tree, leftmost, rightmost, ambiguity

1. Leftmost: on each line, underline the first capital and rewrite only that one.
2. Rightmost: on each line, rewrite only the last capital.
3. Tree: put the axiom on top. Under each rewritten capital, hang the right side of its rule, in order.
4. Check: the leaves, read from left to right without $\varepsilon$, spell the word.
5. Ambiguity: find a short word, often the smallest, with two different trees. Draw both, or write two different leftmost derivations.

### Exam-style exercise, solved slowly

**Exercise (course exercise 3).** $G$: $S \to aSb \mid SS \mid \varepsilon$.

1. Give $N$, $T$, the axiom and $P$.
2. Write the leftmost derivation of $aabbab$.
3. Write its rightmost derivation.
4. Are $abab$, $aababb$ and $abbaba$ in $L(G)$?
5. Show that $G$ is ambiguous.
6. Give its type.

**1. The four parts.** $N = \{S\}$, the only capital. $T = \{a, b\}$, the letters. The axiom is $S$. $P = \{S \to aSb,\ S \to SS,\ S \to \varepsilon\}$: the bar $\mid$ wrote three rules on one line.

**2. Leftmost.** The word is $aabb$ followed by $ab$, so start with $S \to SS$: the first $S$ will make $aabb$ and the second $ab$. Always rewrite the first capital.

$$
S \Rightarrow SS \Rightarrow aSbS \Rightarrow aaSbbS \Rightarrow aabbS \Rightarrow aabbaSb \Rightarrow aabbab
$$

Lines 2 to 4 finish the first $S$: $aSb$, then $aaSbb$, then $\varepsilon$. Only then does the second $S$ become $aSb$, then $ab$.

**3. Rightmost.** Same rules, but always rewrite the last capital.

$$
S \Rightarrow SS \Rightarrow SaSb \Rightarrow Sab \Rightarrow aSbab \Rightarrow aaSbbab \Rightarrow aabbab
$$

Here the second $S$ is finished first, and the first $S$ comes last. Both derivations draw the same tree.

```graph
S0 as "S" at 2.4 0
S1 as "S" at 1 0.8
S2 as "S" at 3.8 0.8
A1 as "a" at 0 1.6
S3 as "S" at 1 1.6
B1 as "b" at 2 1.6
A2 as "a" at 0.4 2.4
S4 as "S" at 1 2.4
B2 as "b" at 1.6 2.4
N1 as "ε" at 1 3.2
A3 as "a" at 3.2 1.6
S5 as "S" at 3.8 1.6
B3 as "b" at 4.4 1.6
N2 as "ε" at 3.8 2.4
S0 - S1
S0 - S2
S1 - A1
S1 - S3
S1 - B1
S3 - A2
S3 - S4
S3 - B2
S4 - N1
S2 - A3
S2 - S5
S2 - B3
S5 - N2
good A1 A2 B2 B1 A3 B3
dim N1 N2
```
<p class="caption">The tree of $aabbab$. The green leaves, read from left to right, spell $a\,a\,b\,b\,a\,b$.</p>

**4. Three words.** Look at what the rules keep: $a$ and $b$ are always added together, with the $a$ on the left. So every word has as many $a$ as $b$, and no **prefix** (beginning of the word) has more $b$ than $a$. Think of brackets: $a$ opens, $b$ closes.

- $abab$: yes, $S \Rightarrow SS$ and each $S$ makes $ab$.
- $aababb$: yes. $S \Rightarrow aSb$, and the middle $S$ makes $abab$, as above.
- $abbaba$: no. Its prefix $abb$ has one $a$ and two $b$, which no derivation allows.

**5. Ambiguous.** The word $ab$ has two trees: $S \Rightarrow aSb \Rightarrow ab$, and $S \Rightarrow SS \Rightarrow aSbS \Rightarrow abS \Rightarrow ab$. Two different trees for one word, so $G$ is ambiguous.

**6. Type.** Every left side is the single capital $S$, so $G$ is at least type 2. The rule $S \to aSb$ puts $S$ in the middle, so it is not regular. $G$ is **type 2**.

**Check.** The leaves of the tree spell the word. The answer to question 5 gives a word and two trees, which is the whole proof.

### Remember this

- In: write a derivation, one rule per line, until no capital is left.
- Out: find a count or shape that every rule keeps, and show the word breaks it.
- Describe: list the smallest words, then write the set with its condition on $n$.
- Type 3 means one capital on the left and at most one capital at the end of the right side.
- Matching counts like $a^n b^n$ use one rule that adds both: $S \to aSb$.
- Ambiguous means one word with two different trees.

## Key points

- A grammar is $(N, T, P, S)$: non-terminals, terminals, rules, axiom.
- $L(G) = \{w \in T^* \mid S \Rightarrow^* w\}$.
- Chomsky types: 0 unrestricted, 1 monotone, 2 context-free ($A \to \beta$), 3 regular ($A \to wB$ or $A \to w$).
- Type 3 is included in type 2, then 1, then 0.
- Machines (beyond the slides): 3 finite automaton, 2 pushdown automaton, 1 linear-bounded, 0 Turing machine.
- A grammar has one language, but a language can have many grammars.

## Cards

Q: The four parts of a grammar?
A: $(N, T, P, S)$: non-terminals, terminals, production rules, axiom.

Q: Language generated by a grammar?
A: $L(G) = \{w \in T^* \mid S \Rightarrow^* w\}$

Q: Language of $S \to aSb \mid \varepsilon$?
A: $\{a^n b^n \mid n \ge 0\}$

Q: Form of type 2 (context-free) rules?
A: $A \to \beta$ with $A$ a single non-terminal.

Q: Form of type 3 (right regular) rules?
A: $A \to wB$ or $A \to w$, with $w$ a string of terminals.

Q: Type 1 condition?
A: $\lvert\alpha\rvert \le \lvert\beta\rvert$ (rules never shrink the string).

Q: Which machine recognises type 2 languages?
A: A pushdown automaton. This is beyond this year's slides.

Q: Which machine recognises type 3 languages?
A: A finite automaton.

Q: Are two grammars with the same language equivalent?
A: Yes, that is the definition: $L(G) = L(G')$.

Q: How do you prove a word is in $L(G)$?
A: Give a derivation from $S$ to the word, one rule per step, until no non-terminal is left.

Q: How do you prove a word is not in $L(G)$?
A: Find a property that $S$ has and every rule keeps (a count, an order, the end letters), and show the word breaks it.

Q: Language of $S \to aSa \mid bSb \mid c$?
A: $\{w\,c\,w^R \mid w \in \{a,b\}^*\}$: one $c$ in the middle, and the two halves are mirrors.

Q: Grammar for $\{a^n b^m c^n \mid n, m \ge 0\}$?
A: $S \to aSc \mid B$, $B \to bB \mid \varepsilon$.

Q: Type of a grammar versus type of its language?
A: Grammar: the highest type all its rules fit. Language: the highest type of a grammar that generates it.

Q: What is a leftmost derivation?
A: A derivation that always rewrites the leftmost non-terminal first.

Q: What is a derivation tree?
A: A tree with the axiom at the root, non-terminals inside and terminals or $\varepsilon$ as leaves. The children of a node are the right side of the rule used, from left to right.

Q: What is a rightmost derivation?
A: A derivation that always rewrites the rightmost non-terminal first.

Q: A leftmost and a rightmost derivation use the same rules on the same symbols. Do they give the same tree?
A: Yes. Only the order of the steps changes, not the tree.

Q: When is a grammar ambiguous?
A: When some word has two different derivation trees, or two different leftmost derivations.

Q: Why is $S \to aSb \mid SS \mid \varepsilon$ ambiguous?
A: The word $ab$ has two trees: $S \Rightarrow aSb \Rightarrow ab$, and $S \Rightarrow SS \Rightarrow aSbS \Rightarrow abS \Rightarrow ab$.

Q: Left regular versus right regular rules?
A: Left regular: $A \to Bw$ or $A \to w$. Right regular: $A \to wB$ or $A \to w$. A type 3 grammar uses only one of the two forms.

Q: Is $S \to aS \mid aA$, $A \to Ab \mid b$ regular?
A: No. $aS$ is right regular and $Ab$ is left regular, and one grammar cannot mix them. It is type 2.

Q: Which rule makes $S \to AB$, $AB \to A$, $A \to a$ type 0?
A: $AB \to A$: it goes from 2 symbols to 1, so it shrinks and breaks type 1.

Q: Derive $aabbcc$ with $S \to aSBC \mid aBC$, $CB \to BC$, $aB \to ab$, $bB \to bb$, $bC \to bc$, $cC \to cc$.
A: $S \Rightarrow aSBC \Rightarrow aaBCBC \Rightarrow aaBBCC \Rightarrow aabBCC \Rightarrow aabbCC \Rightarrow aabbcC \Rightarrow aabbcc$.

Q: Can a regular language have a type 2 grammar?
A: Yes. $S \to SS \mid a$ is type 2 and generates $a^+$, which is regular. (The slide's $S \to aS \mid a$ is type 3, so it does not show this.) The type of a language is the highest type among its grammars.

## Quiz

### What is the language of $S \to bS \mid cc$?
- [ ] $\{b^n c^n\}$
- [x] $\{b^n cc \mid n \ge 0\}$
- [ ] $\{cc\}$
> Each use of $bS$ adds one b. The rule $cc$ ends the word.

### $S \to aSb \mid \varepsilon$ has which type?
- [ ] Type 3
- [x] Type 2
- [ ] Type 0 only
> The left side is one variable, but the variable is in the middle of the right side. So it is not regular.

### What does $\alpha \to \beta$ mean?
- [x] $\alpha$ may be replaced by $\beta$
- [ ] $\beta$ may be replaced by $\alpha$
- [ ] $\alpha$ equals $\beta$
> A production rule rewrites the left side into the right side.

### Which machine recognises regular languages?
- [x] Finite automaton
- [ ] Pushdown automaton
- [ ] Turing machine
> A finite automaton only remembers its current state. Its memory is finite, which is enough for regular languages.

### In $S \to aSbb \mid abb$, is $aabbb$ in $L(G)$?
- [ ] Yes
- [x] No
> Every rule adds one $a$ and two $b$, so every word has twice as many $b$ as $a$. The word $aabbb$ has 2 $a$ and 3 $b$.

### The grammar $S \to aBa$, $B \to bB \mid \varepsilon$ is type 2. Is its language regular?
- [x] Yes, it is $ab^*a$
- [ ] No, because the grammar is not type 3
> A language is regular if some grammar for it is type 3, like $S \to aB$, $B \to bB \mid a$.

## Practice

1. Give a grammar for $\{0^n 1^n \mid n \ge 0\}$ and give its type.
   <details><summary>Solution</summary>

   $S \to 0S1 \mid \varepsilon$. It is type 2: the left side is one variable, but the variable is in the middle on the right.

   </details>
2. Give a grammar for $\{a^n b^{2n} \mid n \ge 0\}$.
   <details><summary>Solution</summary>

   $S \to aSbb \mid \varepsilon$. Each $a$ is matched by two b's. For example $S \Rightarrow aSbb \Rightarrow abb$.

   </details>
3. What type is the grammar $S \to bS \mid cc$, and what is its language?
   <details><summary>Solution</summary>

   Right regular, so type 3. Its language is $\{b^n cc \mid n \ge 0\}$.

   </details>
4. Give a grammar for $\{a^n b^m c^n \mid n, m \ge 0\}$, derive $aabcc$, and give the type.
   <details><summary>Solution</summary>

   $S \to aSc \mid B$, $B \to bB \mid \varepsilon$. Then $S \Rightarrow aSc \Rightarrow aaScc \Rightarrow aaBcc \Rightarrow aabBcc \Rightarrow aabcc$. The grammar is type 2, because $S$ sits in the middle of $aSc$. The language is not regular, because the $a$ and the $c$ must match.

   </details>
5. Take $S \to aS \mid bS \mid b$. Are $abab$ and $aba$ in $L(G)$? Describe $L(G)$ and give its type.
   <details><summary>Solution</summary>

   $abab$ is in: $S \Rightarrow aS \Rightarrow abS \Rightarrow abaS \Rightarrow abab$. $aba$ is not: the only rule that ends a word is $S \to b$, so every word ends with $b$. $L(G)$ is the set of words over $\{a, b\}$ that end with $b$, or $(a+b)^*b$. The grammar is right regular, type 3.

   </details>
6. Course exercise 2: build a grammar for $L = \{ab^na \mid n \ge 0\}$, and derive the three smallest words.
   <details><summary>Solution</summary>

   $S \to aTa$, $T \to bT \mid \varepsilon$. $S$ puts the two $a$ at the ends, and $T$ makes $b^n$ in the middle. Derivations: $S \Rightarrow aTa \Rightarrow aa$, then $S \Rightarrow aTa \Rightarrow abTa \Rightarrow aba$, then $S \Rightarrow aTa \Rightarrow abTa \Rightarrow abbTa \Rightarrow abba$. The grammar is type 2, because $T$ sits in the middle of $aTa$. The language is regular all the same: $ab^*a$.

   </details>
7. Course exercise 4: $L = \{a^n b^m c^m \mid n, m \ge 1\}$. Give three words in $L$ and three outside. Check that $G_1$: $S \to aS \mid aB$, $B \to bBc \mid bc$ and $G_2$: $S \to aS \mid aA$, $A \to bAc \mid bC$, $C \to c$ both generate $L$. Derive $aabbcc$ and give the types.
   <details><summary>Solution</summary>

   In $L$: $abc$, $aabc$, $abbcc$. Outside: $abcc$ (one $b$, two $c$), $aabbc$, $bc$ (no $a$).

   In $G_1$, $S$ makes $n \ge 1$ letters $a$, then $B$ makes $m$ nested pairs $b \dots c$. In $G_2$, $A$ makes $m - 1$ pairs with $bAc$, then $bC$ and $C \to c$ give the last pair. So $L(G_1) = L(G_2) = L$, and the grammars are equivalent.

   With $G_1$: $S \Rightarrow aS \Rightarrow aaB \Rightarrow aabBc \Rightarrow aabbcc$. Each line holds one non-terminal, so the leftmost and rightmost derivations are the same. Both grammars are type 2: one non-terminal on the left, and $B$ in the middle of $bBc$.

   </details>
8. $G$: $S \to aS \mid aA$ and $A \to bA \mid b$. Are $aab$, $aba$, $ba$ and $abbb$ in $L(G)$? Describe $L(G)$ and give the types.
   <details><summary>Solution</summary>

   Every word starts with $a$, and after the first $b$ only $b$ can follow, since $S$ never comes back. $aab$: $S \Rightarrow aS \Rightarrow aaA \Rightarrow aab$, in. $aba$: an $a$ after a $b$, out. $ba$: starts with $b$, out. $abbb$: $S \Rightarrow aA \Rightarrow abA \Rightarrow abbA \Rightarrow abbb$, in.

   $L(G) = \{a^n b^m \mid n, m \ge 1\}$, or $aa^*bb^*$. The grammar is right regular, so $G$ is type 3 and the language is regular.

   </details>
