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

### Common mistakes

- Forgetting that $S \to \varepsilon$ is a valid rule.
- Calling $S \to aSb$ regular. The variable sits in the middle, so it is type 2.
- Concluding a language is not regular only because your grammar is not type 3. Another grammar might be.

## Learn (beginner)

### Rules that build sentences

Think of how an English sentence is built. A sentence is a subject, a verb and an object. A subject is an article and a noun. An article can be "the".

A grammar writes this down as rewriting rules:

```
Sentence → Subject Verb Object
Subject  → Article Noun
Article  → the
Noun     → dog | cat
Verb     → sees
```

Start with `Sentence` and keep replacing until only real words remain: "the dog sees the cat". The rules generate the language.

### The four parts of a grammar

A grammar is $G = (N, T, P, S)$.

1. $N$, **non-terminals**: names of the pieces, like `Sentence` or `Noun`. They never appear in the final word.
2. $T$, **terminals**: the real letters of the alphabet.
3. $P$, the **rules**: each one says "this can be replaced by that".
4. $S$, the **axiom**: the symbol where we start.

### Deriving a word

Take $G$ with the rules $S \to aSb$ and $S \to \varepsilon$.

Start from $S$ and apply a rule at each step:

$$
S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb
$$

1. Replace $S$ by $aSb$.
2. Replace the new $S$ by $aSb$ again.
3. Replace the last $S$ by $\varepsilon$ (nothing).

Each use of the first rule adds one $a$ on the left and one $b$ on the right. So the language is $\{a^n b^n \mid n \ge 0\}$: as many a's as b's.

The language of a grammar, $L(G)$, is the set of all words made only of terminals that you can reach from $S$.

### A language can have many grammars

Different rules can give the same language. Then the grammars are **equivalent**.

Here are two grammars. The first has $S \to aS \mid ABb$, $A \to Aa \mid a$ and $B \to b$. The second has $S \to aS \mid aA$, $A \to aA \mid bB$ and $B \to b$. Both generate $\{a^k b^2 \mid k \ge 1\}$.

### Four kinds of grammar (Chomsky)

Noam Chomsky sorted grammars by how restricted their rules are. More restriction means an easier language to recognise.

| Type | Name | What the rules look like |
| --- | --- | --- |
| 3 | Regular | One variable on the left. On the right: some letters, then at most one variable at the very end (or the very start, for the left version) |
| 2 | Context-free | One variable on the left, anything on the right |
| 1 | Context-sensitive | Left side never longer than the right side |
| 0 | Unrestricted | Anything |

<figure class="fig">
<svg viewBox="0 0 340 276" role="img" aria-label="Grammar types from most to least general">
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
<rect class="f-a" x="50" y="237" width="240" height="35" rx="6"/>
<text class="" x="170" y="260.1">Type 3: regular</text>
</svg>
</figure>

Every regular grammar is also context-free, and so on up the chain.

### Worked example: what type is S → bS | cc?

1. The rule $S \to bS$ has a letter, then a variable at the end. That is the right-regular form.
2. The rule $S \to cc$ has only letters. That is allowed too.
3. So the grammar is regular, type 3.
4. Derivations: $S \Rightarrow cc$, $S \Rightarrow bS \Rightarrow bcc$, $S \Rightarrow bbS \Rightarrow bbcc$.
5. So $L(G) = \{b^n cc \mid n \ge 0\}$.

<details><summary>Check yourself: is S → aSb a regular rule?</summary>

No. The variable $S$ is in the middle. Regular rules keep the variable at one end. This rule is context-free (type 2).

</details>

### Which machine for which type?

Each type has a machine that recognises exactly its languages.

| Type | Machine |
| --- | --- |
| 3 | Finite automaton (no memory) |
| 2 | Pushdown automaton (a stack) |
| 1 | Linear-bounded automaton |
| 0 | Turing machine (an infinite tape) |

This course focuses on type 3 and its finite automata.

### Mistakes students make

- Calling $S \to aSb$ regular.
- Forgetting that the type of a grammar is the smallest type its rules fit.
- Forgetting that $\varepsilon$ can be the right side of a rule.

### In one sentence

A grammar rewrites from its axiom to generate a language. The Chomsky hierarchy sorts grammars by how restricted their rules are.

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
