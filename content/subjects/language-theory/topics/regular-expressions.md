---
id: regular-expressions
title: Regular languages, regular expressions and the pumping lemma
lang: en
minutes: 35
tags: [language-theory, regular-expressions, pumping-lemma, chapter-2]
prereqs: [words-and-languages]
sources:
  - title: THL chapitre 2, langages réguliers
    url: https://drive.google.com/file/d/1t7UQ_384WQn22qa2NjrQu4E2Sjlokqug/view
---

## Learn

A **regular** (or rational) language is a pattern you can recognise with a finite memory. Chapter 2 defines these languages, writes them compactly as **regular expressions** (ER), and gives a tool to prove that a language is **not** regular: the pumping lemma. Your course writes union as $+$, so this lesson does too.

### Regular languages: the recursive definition

1. $\emptyset$ and $\{\varepsilon\}$ are regular.
2. For every letter $a$, $\{a\}$ is regular.
3. If $L_1$ and $L_2$ are regular, so are $L_1 + L_2$ and $L_1 . L_2$.
4. If $L$ is regular, so is $L^*$.

Consequences: every **finite** language is regular (for example the C keywords $\{if, else, while, for\}$). Regular languages are also closed under **intersection**, **complement** and **mirror**, and the prefixes or suffixes of a regular language form a regular language.

| Regular | Not regular |
| --- | --- |
| C keywords | Well-bracketed expressions |
| Words over $\{a,b,c\}$ starting with $a$ | Words with as many $a$ as $b$ |
| $\{a^n b^m \mid n, m \in \mathbb{N}\} = L(a^*b^*)$ | $\{a^n b^n \mid n \in \mathbb{N}\}$ |
| $L(a(a^2 + b)^*)$, $L((a^3b)^*)$ | Palindromes over $\{a, b, c\}$ |

### Regular expressions

The same recursive definition, as formulas: $\emptyset$, $\varepsilon$ and each letter $a$ are ER; if $u$ and $v$ are ER, so are $u + v$, $u.v$ and $u^*$.

**Priority:** star first, then concatenation, then $+$. Brackets override it.

| Expression | Language |
| --- | --- |
| $a + bc$ | $\{a, bc\}$ |
| $(ab)^*$ | $\{\varepsilon, ab, abab, \dots\}$ |
| $ab + c^*$ | $\{ab, \varepsilon, c, cc, \dots\}$ |
| $(a+b)^*$ | every word over $\{a, b\}$ |
| $a^*b^*$ | some $a$, then some $b$ |

An ER is a **formula**; $L(e)$ is the set of words it describes. Two different ER can denote the same language: $(a^* + b^*)^* = (a+b)^*$.

### Building an expression

| Language | Expression |
| --- | --- |
| Starts with $a$, over $\{a,b,c\}$ | $a(a+b+c)^*$ |
| Ends with $ab$, over $\{a,b\}$ | $(a+b)^*ab$ |
| Contains $011$, over $\{0,1\}$ | $(0+1)^*011(0+1)^*$ |
| Exactly three $a$, over $\{a,b\}$ | $b^*ab^*ab^*ab^*$ |
| Even length, over $\{a,b\}$ | $(aa+ab+ba+bb)^*$ |

The recipe: decide what is **forced** (a prefix, a suffix, a factor, a count) and fill the free parts with $(a+b)^*$ or $b^*$.

<details><summary>Check yourself: write an ER for the words over {a, b} with at least one a.</summary>

$b^*a(a+b)^*$: some $b$, then the first $a$, then anything. $(a+b)^*a(a+b)^*$ is also correct.

</details>

### Identities

For all ER $x, y, z$:

| Identity | Identity |
| --- | --- |
| $x + y = y + x$ | $x . \varepsilon = \varepsilon . x = x$ |
| $(x + y) + z = x + (y + z)$ | $x . \emptyset = \emptyset . x = \emptyset$ |
| $(x . y) . z = x . (y . z)$ | $x + \emptyset = x$ |
| $x^* . x = x . x^*$ | $x^* = \varepsilon + x . x^*$ |
| $x^* . x^* = x^*$ | $(x^*)^* = x^*$ |
| $(x + \varepsilon)^* . y = x^* . y$ | $\emptyset^* = \varepsilon$ |
| $(x^* + y^*)^* = (x + y)^* = (x^* . y^*)^*$ | Concatenation is **not** commutative |

### The pumping lemma (lemme de l'étoile)

**Intuition.** A finite automaton has $p$ states. A word with $p$ letters or more visits $p + 1$ states, so some state repeats. The part between the two visits is a **loop**, and you can go around it any number of times.

**Theorem.** If $L$ is regular, there is $p \ge 1$ such that every $w \in L$ with $|w| \ge p$ can be written $w = xyz$ with:

- $|xy| \le p$,
- $|y| \ge 1$,
- $xy^iz \in L$ for every $i \ge 0$.

**Using it to prove $\{a^nb^n\}$ is not regular.**

1. Suppose $L$ is regular, with constant $p$.
2. Take $w = a^pb^p \in L$.
3. Since $|xy| \le p$, $y$ contains only $a$ (and at least one).
4. Pump with $i = 0$: $xz$ has fewer $a$ than $b$, so $xz \notin L$.
5. Contradiction: $L$ is not regular.

The lemma only proves **non**-regularity. To prove a language **is** regular, give an ER or an automaton.

### Later in the course: from an automaton to an ER

Kleene's theorem links the two descriptions: a language is regular iff a finite automaton recognises it. To go from an automaton to an ER, write one equation per state ($L_i = aL_j + \dots$, plus $\varepsilon$ if the state is final) and solve with **Arden's rule**: the solution of $L = aL + b$ is $L = a^*b$.

### Common mistakes

- Reading $ab^*$ as $(ab)^*$. The star only applies to the symbol or bracket just before it.
- Writing $|$ for union in the exam. Your course uses $+$.
- Choosing $w$ in the pumping lemma without using $|xy| \le p$. That condition is what forces $y$ into the $a$ block.
- Using the pumping lemma to "prove" a language is regular. It can't.

## Learn (beginner)

### What makes a language regular?

A regular language is one you can check while remembering only a **fixed** amount of information. "Starts with $a$" is regular: you only look at the first letter. "Has as many $a$ as $b$" is not: you would have to count, and the count can grow without limit.

### Three tools to build every regular language

Start from tiny languages: the empty language, $\{\varepsilon\}$, and single letters. Then combine them with three tools:

- **Choice** $+$: "this or that". $a + b$ means $a$ or $b$.
- **Gluing** (concatenation): "this then that". $ab$ means $a$ then $b$.
- **Repetition** $^*$: "zero or more times". $a^*$ means $\varepsilon, a, aa, \dots$

Every regular expression is built from these pieces.

### Reading expressions

The star binds tightest, then gluing, then choice. So $ab^*$ is "$a$, then any number of $b$", while $(ab)^*$ repeats the pair $ab$. And $ab + c^*$ is "either $ab$, or any number of $c$".

### Writing expressions

Ask "what is forced?". For "ends with $ab$", only the end is forced, so write anything, then $ab$: $(a+b)^*ab$. For "exactly three $a$", the three $a$ are forced and everything else is $b$: $b^*ab^*ab^*ab^*$.

### The pumping lemma in plain words

A finite machine reading a long word must come back to a state it has already seen. Between the two visits it read a piece $y$, and it could have read $y$ zero times, twice, or a hundred times and still ended the same way. So in a regular language, long words have a piece you can repeat or delete.

For $a^nb^n$, that piece sits inside the $a$ block. Delete it, and you get fewer $a$ than $b$, which is not in the language. So $a^nb^n$ can't be regular.

### Check yourself

<details><summary>Which words does ab + c* contain: ab, abc, cc, ε?</summary>

$ab$, $cc$ and $\varepsilon$. Not $abc$: the $+$ means "either $ab$ or some $c$", not both.

</details>

<details><summary>Is every finite language regular?</summary>

Yes. Write it as the union of its words: $\{if, else\} = if + else$.

</details>

### In one sentence

Regular languages are built from letters with $+$, concatenation and $^*$; ER write them down, and the pumping lemma proves that a language like $a^nb^n$ is not one of them.

## Key points

- Regular languages: $\emptyset$, $\{\varepsilon\}$, $\{a\}$, closed under $+$, $.$, $^*$; also under $\cap$, complement and mirror.
- Every finite language is regular.
- ER priority: $^*$ then concatenation then $+$.
- Identities: $x^* = \varepsilon + xx^*$, $x^*x^* = x^*$, $(x^*)^* = x^*$, $\emptyset^* = \varepsilon$, $(x^* + y^*)^* = (x+y)^*$.
- Pumping lemma: $w = xyz$, $|xy| \le p$, $|y| \ge 1$, $xy^iz \in L$ for all $i \ge 0$.
- $\{a^nb^n\}$, balanced brackets, equal numbers of $a$ and $b$, palindromes: not regular.
- To prove regularity: give an ER or an automaton.

## Cards

Q: Recursive definition of regular languages?
A: $\emptyset$, $\{\varepsilon\}$ and $\{a\}$ are regular; if $L_1, L_2$ are regular, so are $L_1 + L_2$, $L_1L_2$ and $L_1^*$.

Q: Is every finite language regular?
A: Yes, it is the union of its words.

Q: Priority of ER operators?
A: Star, then concatenation, then union $+$.

Q: ER for words over $\{a,b\}$ ending in $ab$?
A: $(a+b)^*ab$.

Q: ER for words over $\{a,b\}$ with exactly three $a$?
A: $b^*ab^*ab^*ab^*$.

Q: ER for even-length words over $\{a,b\}$?
A: $(aa+ab+ba+bb)^*$.

Q: Simplify $(x^* + y^*)^*$.
A: $(x + y)^*$.

Q: What is $\emptyset^*$?
A: $\varepsilon$.

Q: State the pumping lemma.
A: If $L$ is regular, there is $p \ge 1$ so that every $w \in L$ with $|w| \ge p$ splits as $xyz$ with $|xy| \le p$, $|y| \ge 1$ and $xy^iz \in L$ for all $i \ge 0$.

Q: Why is $\{a^nb^n\}$ not regular?
A: Take $w = a^pb^p$; $y$ is inside the $a$ block, so $xy^0z$ has fewer $a$ than $b$ and leaves the language.

Q: Arden's rule?
A: The solution of $L = aL + b$ is $L = a^*b$.

## Quiz

### Which language does $ab + c^*$ denote?
- [ ] $\{abc, abcc, \dots\}$
- [x] $\{ab, \varepsilon, c, cc, \dots\}$
- [ ] $\{ab, abc, \dots\}$
> Star first, then concatenation, then $+$: it is $ab$ or $c^*$.

### Which ER describes the words over $\{0,1\}$ containing $011$?
- [ ] $011(0+1)^*$
- [x] $(0+1)^*011(0+1)^*$
- [ ] $(011)^*$
> The factor $011$ can appear anywhere, with anything before and after.

### Which language is regular?
- [ ] $\{a^nb^n \mid n \ge 0\}$
- [x] $\{a^nb^m \mid n, m \ge 0\}$
- [ ] Palindromes over $\{a, b\}$
> $a^nb^m$ is $a^*b^*$: the two counts are independent, so no counting is needed.

### In the pumping lemma for $a^pb^p$, why does $y$ contain only $a$?
- [ ] Because $|y| \ge 1$
- [x] Because $|xy| \le p$ and the first $p$ letters are $a$
- [ ] Because $i = 0$
> $xy$ lies inside the first $p$ letters, which are all $a$.

### What can the pumping lemma prove?
- [ ] That a language is regular
- [x] That a language is not regular
- [ ] Both
> It gives a property every regular language has. Breaking it proves non-regularity.

## Practice

1. Write an ER over $\{a, b\}$ for: (a) words starting and ending with $b$; (b) words with no two $a$ in a row.
   <details><summary>Solution</summary>

   (a) $b + b(a+b)^*b$ (the single word $b$ counts too). (b) $(b + ab)^*(\varepsilon + a)$: every $a$ is followed by a $b$, except maybe a last one.

   </details>

2. Simplify $(a + \varepsilon)^*b + \emptyset . a$.
   <details><summary>Solution</summary>

   $\emptyset . a = \emptyset$ and $x + \emptyset = x$, so it's $(a + \varepsilon)^*b$. With $(x + \varepsilon)^*y = x^*y$, the answer is $a^*b$.

   </details>

3. Prove that $L = \{a^nba^n \mid n \ge 0\}$ is not regular.
   <details><summary>Solution</summary>

   Suppose it is, with constant $p$. Take $w = a^pba^p$. Since $|xy| \le p$, $y = a^k$ with $k \ge 1$, inside the first block. Then $xy^0z = a^{p-k}ba^p$ has different numbers of $a$ on each side, so it is not in $L$. Contradiction.

   </details>
