---
id: grammars
title: Grammars and the Chomsky hierarchy
lang: en
minutes: 30
tags: [language-theory, chapter-1, grammars]
prereqs: [words-and-languages]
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

### The Chomsky hierarchy

| Type | Name | Rule form | Recognised by |
| --- | --- | --- | --- |
| 0 | Unrestricted | $\alpha \to \beta$ | Turing machine |
| 1 | Context-sensitive (monotone) | $\lvert\alpha\rvert \le \lvert\beta\rvert$ | Linear-bounded automaton |
| 2 | Context-free | $A \to \beta$, $A \in N$ | Pushdown automaton |
| 3 | Regular | $A \to wB$ or $A \to w$ (right), or $A \to Bw$ or $A \to w$ (left) | Finite automaton |

Each type is included in the one below it: type 3 is inside type 2, which is inside type 1, which is inside type 0.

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

**Which type is a grammar?** Take the smallest type whose form all the rules satisfy. For a **language**, look for a type 3 grammar. If none exists, try type 2, then type 1, then type 0.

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

The **type of a grammar** is the smallest type that all its rules fit. Check every rule, because one rule is enough to push the grammar up a type.

The **type of a language** is the smallest type of any grammar that generates it. So a type 2 grammar can still generate a regular language.

Example: $S \to aBa$, $B \to bB \mid \varepsilon$ is type 2, because $B$ sits in the middle. But its language $ab^*a$ is regular: $S \to aB$, $B \to bB \mid a$ is type 3.

To say a language is type 2 and **not** type 3, you need a reason it is not regular. Use the pumping lemma, or say the language needs unbounded counting.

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

### Common mistakes

- Forgetting that $S \to \varepsilon$ is a valid rule.
- Calling $S \to aSb$ regular. The variable sits in the middle, so it is type 2.
- Concluding a language is not regular only because your grammar is not type 3. Another grammar might be.
- **Saying a word is not in L(G) because one try failed.** Give a reason that holds for every derivation: a count or a shape that every rule keeps.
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
| 3 | Regular | One capital on the left. On the right: letters, then at most one capital at the very end |
| 2 | Context-free | One capital on the left, anything on the right |
| 1 | Context-sensitive | The left side is never longer than the right side |
| 0 | Unrestricted | Anything |

```mermaid
flowchart TD
  A[Every rule has one capital on the left?] -- no --> B[Type 1 or 0]
  A -- yes --> C[Every right side is letters then at most one capital at the end?]
  C -- yes --> D[Type 3, regular]
  C -- no --> E[Type 2, context-free]
```

<p class="caption">Check every rule. One rule with a capital in the middle is enough to make the grammar type 2.</p>

<details><summary>Try it: what type is S → aSbb | ε?</summary>

Type 2. The left side is one capital, which is fine for type 2. But in $aSbb$ the capital is in the middle, not at the end, so it is not type 3.

</details>

### Step 6: the type of a grammar and the type of a language

A grammar has the smallest type that all its rules fit. A language can have many grammars. Its type is the smallest type among all of them.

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
2. Answer with the smallest type that all rules fit, and name the rule that stops a smaller type.
3. Language: if another grammar of type 3 exists, the language is regular.
4. If the language needs unbounded counting, say it is not regular, so it is type 2.

### Exam recipe: build a grammar

1. Find the letters whose counts must match. They are added by the same rule.
2. Find the free blocks. Each gets its own capital with a loop rule.
3. Add the stopping rule: $\varepsilon$, or the smallest word.
4. Derive two small words to check.

### Exam-style exercise, solved slowly

**Task.** $G = (\{a, b\}, \{S, A\}, P, S)$ with $P$: $S \to aS \mid aA$ and $A \to bA \mid b$.

1. Are $aab$, $aba$, $ba$ and $abbb$ in $L(G)$? Justify.
2. Describe $L(G)$.
3. Give the type of $G$ and of $L(G)$.

**Question 1, first look for what the rules keep.** Both rules of $S$ start with $a$, so every word starts with $a$. Once $A$ appears, the rules only add $b$, and $S$ never comes back. So after the first $b$, no $a$ can follow.

**$aab$.** $S \Rightarrow aS \Rightarrow aaA \Rightarrow aab$. The rules used are $S \to aS$, $S \to aA$ and $A \to b$. So $aab \in L(G)$.

**$aba$.** An $a$ comes after a $b$. We just saw that this is impossible, so $aba \notin L(G)$.

**$ba$.** It starts with $b$, but every word starts with $a$. So $ba \notin L(G)$.

**$abbb$.** $S \Rightarrow aA \Rightarrow abA \Rightarrow abbA \Rightarrow abbb$. So $abbb \in L(G)$.

**Question 2.** $S$ makes one or more $a$, then $A$ makes one or more $b$. So:

$$
L(G) = \{ a^n b^m \mid n \ge 1,\ m \ge 1 \}
$$

As an expression, that is $aa^*bb^*$.

**Question 3.** Every rule has one capital on the left. On the right there is one letter, then at most one capital at the end. So $G$ is right regular, type 3, and $L(G)$ is a regular language.

### Remember this

- In: write a derivation, one rule per line, until no capital is left.
- Out: find a count or shape that every rule keeps, and show the word breaks it.
- Describe: list the smallest words, then write the set with its condition on $n$.
- Type 3 means one capital on the left and at most one capital at the end of the right side.
- Matching counts like $a^n b^n$ use one rule that adds both: $S \to aSb$.

## Key points

- A grammar is $(N, T, P, S)$: non-terminals, terminals, rules, axiom.
- $L(G) = \{w \in T^* \mid S \Rightarrow^* w\}$.
- Chomsky types: 0 unrestricted, 1 monotone, 2 context-free ($A \to \beta$), 3 regular ($A \to wB$ or $A \to w$).
- Type 3 is included in type 2, then 1, then 0.
- Machines: 3 finite automaton, 2 pushdown automaton, 1 linear-bounded, 0 Turing machine.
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
A: A pushdown automaton.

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
A: Grammar: the smallest type all its rules fit. Language: the smallest type of any grammar that generates it.

Q: What is a leftmost derivation?
A: A derivation that always rewrites the leftmost non-terminal first.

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
> Regular languages need no memory.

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
