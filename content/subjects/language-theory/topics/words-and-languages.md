---
id: words-and-languages
title: Alphabets, words and languages
lang: en
minutes: 25
tags: [language-theory, chapter-1, sets]
sources:
  - title: THL chapitre 1, les bases de la théorie des langages
    url: https://drive.google.com/file/d/1du2O7EzBJDpRGiA-6UP9eUT6GS2JWaAR/view
---

## Learn

Language theory studies the **form** of text, not its meaning. We start with three ideas: alphabet, word, language.

- An **alphabet** $X$ is a finite set of symbols, like $\{0,1\}$ or $\{a,b,c\}$.
- A **word** over $X$ is a finite sequence of symbols of $X$. The **empty word** is written $\varepsilon$.
- $X^*$ is the set of all words over $X$, including $\varepsilon$. $X^+$ is the same without $\varepsilon$.
- A **language** is any set of words over $X$. It can be finite or infinite.

### Set theory recap (start of chapter 1)

A **set** is a collection of objects with no repetition. There are three ways to define one:

| Way | Idea | Example |
| --- | --- | --- |
| Extension | List every element | $\{0, 1, 2, 3, 4\}$ |
| Comprehension | Give a property | $\{n \in \mathbb{N} \mid n \% 2 = 0\}$ |
| Induction | Base elements plus a rule | $\mathbb{N} = \{0;\ x \in \mathbb{N} \Rightarrow x + 1 \in \mathbb{N}\}$ |

With $A = \{a, b\}$, $B = \{a, c\}$ and $\Omega = \{a, b, c\}$: $A \cap B = \{a\}$, $A - B = \{b\}$, $\overline{A} = \{c\}$, $A \times B = \{(a,a), (a,c), (b,a), (b,c)\}$. The **power set** $2^A = \{\emptyset, \{a\}, \{b\}, \{a, b\}\}$ is the set of all subsets.

Cardinality: $\text{card}(A \times B) = \text{card}(A) \cdot \text{card}(B)$ and $\text{card}(2^A) = 2^{\text{card}(A)}$. Languages can be defined in the same three ways.

### Words

| Notion | Meaning | Example, $w = abb$ |
| --- | --- | --- |
| Length $\lvert w\rvert$ | Number of symbols | 3 |
| $\lvert w\rvert_a$ | Number of occurrences of $a$ | 1 |
| Concatenation $w w'$ | Put side by side | $abb \cdot a = abba$ |
| Power $w^n$ | $w$ repeated $n$ times, $w^0 = \varepsilon$ | $w^2 = abbabb$ |
| Mirror $w^R$ | Reversed word | $bba$ |

A word $u$ is a **prefix** of $w$ if $w = uv$, and a **suffix** if $w = vu$. A prefix or suffix is **proper** if $v$ is not empty. A **palindrome** satisfies $w^R = w$.

### Operations on languages

A language is a set, so union $L_1 \cup L_2$, intersection and complement work. The new operations are:

| Operation | Definition |
| --- | --- |
| Product $L_1 . L_2$ | $\{uv \mid u \in L_1, v \in L_2\}$ |
| Power $L^n$ | $L^0 = \{\varepsilon\}$, $L^n = L . L^{n-1}$ |
| Positive closure $L^+$ | $L^1 \cup L^2 \cup \dots$ |
| Kleene star $L^*$ | $L^0 \cup L^+$ |

**Worked example.** Let $L_1 = \{00, 11, 01\}$ and $L_2 = \{01, 10\}$.

1. $L_1 \cap L_2 = \{01\}$.
2. $L_1 . L_2 = \{0001, 0010, 1101, 1110, 0101, 0110\}$.

Product is associative but **not commutative**. Its neutral element is $\{\varepsilon\}$ and its absorbing element is $\emptyset$.

<details><summary>Check yourself: how many words does X^2 have if X has 3 symbols?</summary>

Each of the 2 positions has 3 choices, so $3 \times 3 = 9$ words.

</details>

### Common mistakes

- Confusing $\varepsilon$ (the empty word) with $\emptyset$ (no word at all). $\{\varepsilon\}$ has one word, $\emptyset$ has none.
- Thinking $L_1 . L_2 = L_2 . L_1$. Order matters.

## Learn (beginner)

### Why study languages?

Compilers read your program. They must decide: is this text a valid program? To answer, we need a precise way to describe sets of valid texts. That is what language theory gives us.

It only cares about the **shape** of the text. "if x then y" is valid because of its form, not because it makes sense.

### The alphabet: the symbols you may use

An **alphabet** is a finite set of symbols. It is like the keys on a keyboard.

- Binary alphabet: $\{0, 1\}$.
- Letters: $\{a, b, c\}$.
- A programming alphabet could even use whole words: $\{if, then, else, a, b\}$.

### A word: a row of symbols

A **word** is a finite row of symbols from the alphabet. With $\{a,b,c\}$, the rows $abbac$ and $ba$ are words.

There is one special word, the **empty word** $\varepsilon$. It has no symbols at all, like an empty line.

$X^*$ is the set of all words you can build, including $\varepsilon$. It is infinite. $X^+$ is the same without $\varepsilon$.

### Playing with words

- **Length** counts symbols: $\lvert abbac\rvert = 5$, $\lvert \varepsilon\rvert = 0$.
- **Occurrences**: $\lvert ababac\rvert_a = 3$.
- **Concatenation** glues two words: $10 \cdot 00 = 1000$. But $00 \cdot 10 = 0010$. The order matters.
- **Power**: $(aba)^2 = abaaba$ and $w^0 = \varepsilon$.
- **Mirror**: $(abbc)^R = cbba$. A **palindrome** equals its mirror, like $aba$.

For $w = babb$:

| Kind | Words |
| --- | --- |
| Prefixes | b, ba, bab, babb |
| Suffixes | b, bb, abb, babb |
| Proper prefixes | b, ba, bab |
| Proper suffixes | b, bb, abb |

A prefix is the start of the word. A suffix is the end. "Proper" means: not the whole word.

### A language: a set of words

A **language** is just a set of words over one alphabet. It can be small or infinite.

- $\{aa, ab, ba, bb\}$: all words of length 2 over $\{a,b\}$.
- $\{a^n \mid n > 0\}$: $a, aa, aaa, \dots$
- $\emptyset$: the empty language, with no word.
- $\{\varepsilon\}$: a language with exactly one word, the empty word. It is **not** the same as $\emptyset$.

Think of a language as a club. The alphabet gives the possible members. The language lists who is actually in.

### Building new languages

Languages are sets, so you can take unions and intersections. Two new tools exist:

1. **Product** $L_1 . L_2$: take a word from the first and glue a word from the second, in all possible ways.
2. **Kleene star** $L^*$: glue any number of words of $L$ together, even zero.

**Worked example.** $L_1 = \{00, 11, 01\}$, $L_2 = \{01, 10\}$.

1. Pair each word of $L_1$ with each word of $L_2$.
2. $00 . 01 = 0001$, $00 . 10 = 0010$, $11 . 01 = 1101$, and so on.
3. $L_1 . L_2 = \{0001, 0010, 1101, 1110, 0101, 0110\}$.

<details><summary>Check yourself: is the product of languages commutative?</summary>

No. For example $\{a\}.\{b\} = \{ab\}$ but $\{b\}.\{a\} = \{ba\}$.

</details>

### Mistakes students make

- Mixing up $\varepsilon$ and $\emptyset$.
- Forgetting that concatenation is not commutative.
- Forgetting that $L^*$ always contains $\varepsilon$.

### In one sentence

An alphabet gives symbols, a word is a finite row of them, and a language is a set of words. Languages combine by union, product and star.

## Key points

- Alphabet: finite set of symbols. Word: finite sequence of symbols. $\varepsilon$ is the empty word.
- $X^*$ is every word over $X$. $X^+$ is $X^*$ without $\varepsilon$.
- $\lvert w\rvert$ is length. $w^n$ is repetition. $w^R$ is the mirror. A palindrome has $w^R = w$.
- A language is a set of words. $\emptyset \neq \{\varepsilon\}$.
- Product $L_1 . L_2$ is associative, not commutative, with neutral $\{\varepsilon\}$ and absorbing $\emptyset$.
- $L^* = \{\varepsilon\} \cup L \cup L.L \cup \dots$ and $L^+$ is the same without $\varepsilon$.

## Cards

Q: Three ways to define a set (or a language)?
A: By extension (list), by comprehension (property), by induction (base elements plus rules).

Q: $\text{card}(2^A)$ when $A$ has 3 elements?
A: $2^3 = 8$ subsets.

Q: What is an alphabet?
A: A finite set of symbols.

Q: What is the empty word?
A: $\varepsilon$, the word with no symbols. $\lvert\varepsilon\rvert = 0$.

Q: $X^*$ versus $X^+$?
A: $X^*$ is all words including $\varepsilon$. $X^+$ is all words except $\varepsilon$.

Q: What is a language?
A: Any set of words over an alphabet, finite or infinite.

Q: Mirror of $abbc$?
A: $cbba$

Q: Is the product of languages commutative?
A: No. It is associative, with neutral element $\{\varepsilon\}$ and absorbing element $\emptyset$.

Q: Kleene star of $L$?
A: $L^* = L^0 \cup L^1 \cup L^2 \cup \dots$ with $L^0 = \{\varepsilon\}$.

Q: $\emptyset$ versus $\{\varepsilon\}$?
A: $\emptyset$ has no word. $\{\varepsilon\}$ has exactly one word, the empty word.

Q: Proper prefixes of $babb$?
A: b, ba, bab (every prefix except the whole word).

## Quiz

### What is $\lvert ababac\rvert_a$?
- [ ] 6
- [x] 3
- [ ] 2
> The word has three a's.

### Which language has exactly one word?
- [ ] $\emptyset$
- [x] $\{\varepsilon\}$
- [ ] $X^*$
> $\{\varepsilon\}$ contains only the empty word. $\emptyset$ has none, $X^*$ has infinitely many.

### $\{a\}.\{b\}$ and $\{b\}.\{a\}$ show that product is:
- [ ] Commutative
- [x] Not commutative
- [ ] Undefined
> One gives $ab$, the other $ba$.

### Which is a proper suffix of $babb$?
- [ ] $babb$
- [x] $abb$
- [ ] $ba$
> A proper suffix is a suffix other than the whole word. $ba$ is a prefix.

## Practice

1. Let $L_1 = \{00, 11, 01\}$ and $L_2 = \{01, 10\}$. Compute $L_1 \cup L_2$ and $L_1 \cap L_2$.
   <details><summary>Solution</summary>

   $L_1 \cup L_2 = \{00, 11, 01, 10\}$ and $L_1 \cap L_2 = \{01\}$.

   </details>
2. Find the prefixes, suffixes and mirror of $w = abc$.
   <details><summary>Solution</summary>

   Prefixes: a, ab, abc. Suffixes: c, bc, abc. Mirror: $cba$.

   </details>
