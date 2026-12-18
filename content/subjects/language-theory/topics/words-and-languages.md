---
id: words-and-languages
title: Alphabets, words and languages
lang: en
minutes: 35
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

Take $A = \{a, b\}$, $B = \{a, c\}$ and $\Omega = \{a, b, c\}$. Then $A \cap B = \{a\}$, $A - B = \{b\}$ and $\overline{A} = \{c\}$. Also $A \times B = \{(a,a), (a,c), (b,a), (b,c)\}$. The **power set** $2^A = \{\emptyset, \{a\}, \{b\}, \{a, b\}\}$ is the set of all subsets.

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

### Useful identities

| Identity | Why |
| --- | --- |
| $\emptyset . L = L . \emptyset = \emptyset$ | No word to glue on the left or on the right |
| $\{\varepsilon\} . L = L$ | Gluing the empty word changes nothing |
| $\emptyset^* = \{\varepsilon\}$ | $L^0 = \{\varepsilon\}$ is always in the star |
| $\{\varepsilon\}^* = \{\varepsilon\}$ | Gluing empty words gives the empty word |
| $L^+ = L . L^*$ | At least one word of $L$, then any number |
| $\varepsilon \in L^+$ iff $\varepsilon \in L$ | The only way to glue to $\varepsilon$ is from $\varepsilon$ |

### Exam example: product, power and star

**Task.** Let $L = \{a, ab\}$ over $X = \{a, b\}$. Compute $L^2$, list the words of $L^*$ of length at most 3, then say if $ba$ and $abb$ are in $L^*$.

1. $L^2 = L . L$. Glue each word to each word: $a.a = aa$, $a.ab = aab$, $ab.a = aba$, $ab.ab = abab$. So $L^2 = \{aa, aab, aba, abab\}$.
2. $L^*$ up to length 3. Length 0 gives $\varepsilon$. Then $a$ and $ab$ from $L$, $aa$ from $L^2$, and $aaa$, $aab$, $aba$ by gluing a third block. The list is $\varepsilon, a, aa, ab, aaa, aab, aba$.
3. $ba \notin L^*$. Every word of $L$ starts with $a$, so every non-empty word of $L^*$ starts with $a$.
4. $abb \notin L^*$. Each $b$ comes from a block $ab$, so a $b$ always follows an $a$. The second $b$ follows a $b$.

To prove a word **is** in $L^*$, cut it into blocks of $L$. To prove it is **not**, find a property that every block keeps.

<details><summary>Check yourself: how many words does {a, aa}^2 have?</summary>

Three: $aa$, $aaa$ and $aaaa$. Both $a.aa$ and $aa.a$ give $aaa$, so the count is not $2 \times 2$.

</details>

### Common mistakes

- Confusing $\varepsilon$ (the empty word) with $\emptyset$ (no word at all). $\{\varepsilon\}$ has one word, $\emptyset$ has none.
- Thinking $L_1 . L_2 = L_2 . L_1$. Order matters.
- Taking $\text{card}(L_1 . L_2) = \text{card}(L_1) \times \text{card}(L_2)$ every time. Two pairs can glue to the same word.
- Writing $\emptyset^* = \emptyset$. In fact $\emptyset^* = \{\varepsilon\}$.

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

### Exam recipe: compute a product, a power or a star

1. Product $L_1 . L_2$: make a grid, words of $L_1$ on the left and words of $L_2$ on top. Fill each cell with left word then top word.
2. Remove repeated words. The answer is a set.
3. Power $L^2$: the product $L . L$. $L^3$ is $L^2 . L$.
4. Star $L^*$: write $\varepsilon$ first, then the words of $L$, then $L^2$, and stop at the length asked.

### Exam recipe: is a word in $L^*$?

1. Try to cut the word into pieces that are all words of $L$. If it works, write the cut, like $ba \mid a$.
2. If no cut works, find what every word of $L$ keeps, like "starts with $a$" or "ends with $a$".
3. Show the word breaks that rule. That is your proof.

### Exam-style exercise, solved slowly

**Task.** Over $X = \{a, b\}$, let $L_1 = \{a, ba\}$ and $L_2 = \{\varepsilon, a\}$.

1. Compute $L_1 \cup L_2$ and $L_1 \cap L_2$.
2. Compute $L_1 . L_2$ and $L_2 . L_1$. Are they equal?
3. Compute $L_1^2$.
4. Are $baa$, $aab$ and $bba$ in $L_1^*$?

**Question 1.** Put both lists together: $L_1 \cup L_2 = \{\varepsilon, a, ba\}$. Only $a$ is in both: $L_1 \cap L_2 = \{a\}$.

**Question 2.** Grid for $L_1 . L_2$: $a.\varepsilon = a$, $a.a = aa$, $ba.\varepsilon = ba$, $ba.a = baa$. So $L_1 . L_2 = \{a, aa, ba, baa\}$.

Grid for $L_2 . L_1$: $\varepsilon.a = a$, $\varepsilon.ba = ba$, $a.a = aa$, $a.ba = aba$. So $L_2 . L_1 = \{a, aa, ba, aba\}$.

They are not equal: $baa$ is in the first, $aba$ in the second. The product is not commutative.

**Question 3.** $L_1^2 = L_1 . L_1$: $a.a = aa$, $a.ba = aba$, $ba.a = baa$, $ba.ba = baba$. So $L_1^2 = \{aa, aba, baa, baba\}$.

**Question 4.**

- $baa$: cut it as $ba \mid a$. Both pieces are in $L_1$, so yes.
- $aab$: both words of $L_1$ end with $a$, so every non-empty word of $L_1^*$ ends with $a$. $aab$ ends with $b$, so no.
- $bba$: in $L_1$, each $b$ is directly followed by $a$. Here the first $b$ is followed by $b$, so no.

```steps
step: $baa$: a piece of $L_1$ must start the word. $ba$ fits, so cut it off.

| Word | Pieces so far | Left to cut |
| --- | --- | --- |
| $baa$ | <mark>$ba$</mark> | $a$ |

step: The rest, $a$, is in $L_1$ too. Nothing is left, so $baa \in L_1^*$.

| Word | Pieces so far | Left to cut |
| --- | --- | --- |
| $baa$ | $ba \mid$ <mark>$a$</mark> | $\varepsilon$ |

step: $bba$: a piece starting with $b$ can only be $ba$, but the second letter is $b$. No piece fits, so $bba \notin L_1^*$.

| Word | Pieces so far | Left to cut |
| --- | --- | --- |
| $bba$ | none fits <mark>$bb$</mark> | $bba$ |
```

### Remember this

- A language is a set: no repeats, order of listing does not matter.
- $L_1 . L_2$ glues left word then right word. Swapping them can change the result.
- $L^*$ always contains $\varepsilon$, even when $L$ does not.
- $\emptyset^* = \{\varepsilon\}$, but $\emptyset . L = \emptyset$.
- To show a word is in $L^*$, give the cut. To show it is not, give the rule it breaks.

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

Q: What is $\emptyset^*$?
A: $\{\varepsilon\}$, because $L^0 = \{\varepsilon\}$ is always in the star.

Q: $L^+$ written with $L^*$? When is $\varepsilon \in L^+$?
A: $L^+ = L . L^*$. $\varepsilon \in L^+$ only if $\varepsilon \in L$.

Q: How many words does $\{a, aa\}^2$ have?
A: Three: $aa$, $aaa$, $aaaa$. Two different pairs give $aaa$.

Q: Is $ba$ in $\{a, ab\}^*$?
A: No. Every word of $\{a, ab\}$ starts with $a$, so every non-empty word of the star does too.

Q: Palindromes of length 3 over $\{a, b\}$?
A: $aaa$, $aba$, $bab$, $bbb$.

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
3. Let $L = \{a, bb\}$. List the words of $L^*$ of length at most 4.
   <details><summary>Solution</summary>

   Length 0: $\varepsilon$. Length 1: $a$. Length 2: $aa$, $bb$. Length 3: $aaa$, $abb$, $bba$. Length 4: $aaaa$, $aabb$, $abba$, $bbaa$, $bbbb$.

   Check: in every word, the $b$'s come in pairs, because $bb$ is the only block with a $b$.

   </details>
4. Over $X = \{a, b\}$, how many words have length exactly 3? How many have length at most 2?
   <details><summary>Solution</summary>

   Length 3: each of the 3 positions has 2 choices, so $2^3 = 8$ words.

   Length at most 2: $1 + 2 + 4 = 7$ words, namely $\varepsilon$, $a$, $b$, $aa$, $ab$, $ba$, $bb$.

   </details>
5. Let $L_1 = \{a, b\}$, $L_2 = \{ab\}$ and $L_3 = \{\varepsilon, b\}$. Compute $(L_1 \cup L_2) . L_3$ and $L_3 . (L_1 \cup L_2)$.
   <details><summary>Solution</summary>

   $L_1 \cup L_2 = \{a, b, ab\}$.

   $(L_1 \cup L_2) . L_3 = \{a, b, ab, ab, bb, abb\} = \{a, b, ab, bb, abb\}$. The word $ab$ appears twice in the grid but once in the set.

   $L_3 . (L_1 \cup L_2) = \{a, b, ab, ba, bb, bab\}$.

   The two results differ ($ba$, $bab$ against $abb$), so the order of the product matters.

   </details>
6. Write by comprehension the language of words over $\{a, b\}$ with as many $a$ as $b$. Give four of its words.
   <details><summary>Solution</summary>

   $L = \{w \in \{a, b\}^* \mid \lvert w\rvert_a = \lvert w\rvert_b\}$.

   Four words: $\varepsilon$, $ab$, $ba$, $aabb$. Note that $\varepsilon$ belongs to $L$: it has zero $a$ and zero $b$.

   </details>
