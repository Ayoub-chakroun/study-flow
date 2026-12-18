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

### Beyond the slides: from an automaton to an ER

The slides announce Kleene's theorem: a language is regular iff a finite automaton recognises it. They do not show how to turn an automaton into an ER.

One common method, not in this year's slides, writes one equation per state: $L_i = aL_j + \dots$, plus $\varepsilon$ if the state is final. It then solves them with **Arden's rule**: the solution of $L = aL + b$ is $L = a^*b$.

### Counting with expressions

Exams often ask for words with "exactly", "at most" or "at least" some number of one letter. The method: write the counted letter that many times, then fill the gaps around it.

Over $\{a, b\}$, counting the letter $b$:

| Language | Expression | What fills the gaps |
| --- | --- | --- |
| Exactly two $b$ | $a^*ba^*ba^*$ | only $a$ |
| At most two $b$ | $a^*(b+\varepsilon)a^*(b+\varepsilon)a^*$ | only $a$, and each $b$ is optional |
| At least two $b$ | $(a+b)^*b(a+b)^*b(a+b)^*$ | anything |
| Even number of $b$ | $a^*(ba^*ba^*)^*$ | one block of two $b$, repeated |
| Number of $b$ a multiple of 3 | $a^*(ba^*ba^*ba^*)^*$ | one block of three $b$, repeated |

For "exactly", the gaps hold only the other letter, so no extra $b$ can sneak in. For "at least", the gaps hold anything. For "at most", $(b + \varepsilon)$ means "a $b$, or nothing".

For "a multiple of $k$", group $k$ copies into one block and star the block. Zero blocks gives zero $b$, and zero is a multiple of every $k$.

```mermaid
flowchart TD
  A[What does the question say about the letter?] --> B[Exactly k]
  A --> C[At least k]
  A --> D[At most k]
  A --> E[A multiple of k]
  B --> B2[k copies, gaps hold only the other letter]
  C --> C2[k copies, gaps hold anything]
  D --> D2[k optional copies, gaps hold only the other letter]
  E --> E2[One block of k copies, starred]
```

<p class="caption">Read the counting word first. It decides what goes in the gaps.</p>

<details><summary>Check yourself: write an ER for the words over {a, b} with at most one a.</summary>

$b^*(a+\varepsilon)b^*$. The $a$ is optional, and the gaps hold only $b$, so a second $a$ is impossible.

</details>

### "Every x is followed by y": build from blocks

Some languages restrict where a letter may stand. Build the word from the only blocks allowed, then star them.

Over $\{a, b\}$, "every $b$ is immediately followed by $a$" allows two blocks: a lone $a$, or the pair $ba$. So the expression is $(a+ba)^*$. A $b$ can only appear inside $ba$, so it can never end the word.

In the same way, "every $a$ is immediately followed by $b$" gives $(b+ab)^*$. "No two $a$ in a row" gives $(b+ab)^*(\varepsilon+a)$, because one last $a$ may end the word.

<details><summary>Check yourself: is the word bab in (a + ba)*?</summary>

No. It splits as $ba$ then $b$, and the last $b$ is not followed by $a$. No split into the blocks $a$ and $ba$ exists.

</details>

### Reading an expression: which language?

To describe the language of an expression, find the **forced** parts (a first letter, a last letter, a factor) and the **free** parts. Then give the set in words, two short words in it and one word that is not.

| Expression | Language | In | Not in |
| --- | --- | --- | --- |
| $b(a+b)^*a$ | starts with $b$, ends with $a$ | $ba$, $bba$ | $ab$ |
| $(a+b)^*bb(a+b)^*$ | contains the factor $bb$ | $bb$, $abba$ | $bab$ |
| $a(aa)^*$ | an odd number of $a$ | $a$, $aaa$ | $aa$ |
| $(a+ab)(b+bb)$ | the finite set $\{ab, abb, abbb\}$ | $abb$ | $a$ |

In the last line, the product gives four pairs. But $a.bb$ and $ab.b$ both give $abb$, so the set has three words.

### Worked example: five languages over {a, b}

**Task.** Give a regular expression for each language over $\{a, b\}$:

1. The words with exactly two $b$.
2. The words with at most one $a$.
3. The words where every $b$ is immediately followed by $a$.
4. The words with at least two $a$.
5. The words with an even number of $b$.

**Step 1: exactly two $b$.** Place the two $b$ and fill the three gaps with $a$ only: $a^*ba^*ba^*$.

**Step 2: at most one $a$.** Make the $a$ optional, and fill the gaps with $b$: $b^*(a+\varepsilon)b^*$.

**Step 3: every $b$ followed by $a$.** The allowed blocks are $a$ and $ba$: $(a+ba)^*$.

**Step 4: at least two $a$.** Place two $a$, and let the gaps hold anything: $(a+b)^*a(a+b)^*a(a+b)^*$.

**Step 5: even number of $b$.** A block is two $b$ with $a$ around them, repeated any number of times: $a^*(ba^*ba^*)^*$.

**Check the result.** Test small words by hand. For 3, $abaa$ is in and $bab$ is out. For 5, $\varepsilon$ and $abab$ are in, and $abbb$ is out. Testing every word up to length 10 against each description gives no difference.

### Common mistakes

- Reading $ab^*$ as $(ab)^*$. The star only applies to the symbol or bracket just before it.
- Writing $|$ for union in the exam. Your course uses $+$.
- Choosing $w$ in the pumping lemma without using $|xy| \le p$. That condition is what forces $y$ into the $a$ block.
- Using the pumping lemma to "prove" a language is regular. It can't.
- **Writing $a^*ba^*ba^*$ for "at least two $b$".** The gaps hold only $a$, so a third $b$ is impossible. For "at least", the gaps are $(a+b)^*$.
- **Forgetting the zero case.** "An even number of $b$" includes the words with no $b$, so the star must allow zero blocks.
- **Letting a $b$ end the word in "every $b$ is followed by $a$".** Build the word from the blocks $a$ and $ba$ only.

### In one sentence

Place the forced letters, then fill the gaps: only the other letter for "exactly", and anything for "at least". Use $(x + \varepsilon)$ for "at most", and a starred block for "a multiple of $k$".

## Learn (beginner)

### What you will be able to do

- Read a regular expression and list the words it describes.
- Write an expression for "exactly", "at most" or "at least" $k$ copies of a letter.
- Write an expression for "every $x$ is followed by $y$" and "the count is a multiple of $k$".
- Explain why $a^nb^n$ is not regular, with the pumping lemma.

### Step 1: three tools that build words

A **regular expression** (ER) is a short formula for a set of words. It is like a pattern on a ticket machine: it says which codes are valid. It uses letters and three tools:

- **Choice** $+$: "this or that". $a + b$ is the set $\{a, b\}$.
- **Gluing**: "this, then that". $ab$ is the single word $ab$.
- **Star** $^*$: "zero or more times". $a^*$ is $\{\varepsilon, a, aa, aaa, \dots\}$.

Here $\varepsilon$ is the **empty word**, the word with no letter. The star always allows it, because zero times is allowed.

<details><summary>Try it: list the words of (a + b)a.</summary>

$aa$ and $ba$. First choose $a$ or $b$, then glue an $a$ after it. Two choices give two words.

</details>

### Step 2: which tool goes first

Like $\times$ before $+$ in arithmetic, the tools have a priority. The star goes first, then gluing, then choice. Brackets change the order.

- $ab^*$ is "$a$, then any number of $b$": $a$, $ab$, $abb$.
- $(ab)^*$ repeats the pair: $\varepsilon$, $ab$, $abab$.
- $ab + c^*$ is "either $ab$, or some $c$": $ab$, $\varepsilon$, $c$, $cc$.

<details><summary>Try it: is abab in ab*?</summary>

No. In $ab^*$ the star only touches $b$, so the words are one $a$ followed by $b$ only. $abab$ has a second $a$. It is in $(ab)^*$.

</details>

### Step 3: reading an expression

Split the expression into **forced** parts and **free** parts. A forced part must appear. A free part, like $(a+b)^*$, can be anything, even empty.

Take $b(a+b)^*a$:

1. $b$ is forced at the start.
2. $(a+b)^*$ is free in the middle.
3. $a$ is forced at the end.

So the language is "words that start with $b$ and end with $a$". The shortest is $ba$. The word $ab$ is not in it.

<details><summary>Try it: is babab in (a + b)*bb(a + b)*?</summary>

No. The factor $bb$ is forced: two $b$ side by side. In $babab$, every $b$ is next to an $a$.

</details>

### Step 4: exactly k copies of a letter

To get exactly two $b$ over $\{a, b\}$, write the two $b$. Then fill each gap with $a^*$, so the gaps hold only $a$:

$$
a^*\,b\,a^*\,b\,a^*
$$

There are three gaps: before, between and after. Each $a^*$ may be empty, so $bb$ is in the language. A third $b$ is impossible, because the gaps contain no $b$.

<details><summary>Try it: write an ER for exactly one a, over {a, b}.</summary>

$b^*ab^*$. One forced $a$, and the two gaps hold only $b$.

</details>

### Step 5: at least, at most

**At least two $b$**: write the two $b$, and let the gaps hold anything: $(a+b)^*b(a+b)^*b(a+b)^*$. More $b$ can appear in the gaps, which is what "at least" allows.

**At most two $b$**: each $b$ becomes optional, with $(b + \varepsilon)$, "a $b$ or nothing". The gaps hold only $a$: $a^*(b+\varepsilon)a^*(b+\varepsilon)a^*$. Choosing nothing twice gives zero $b$, which counts as "at most two".

<details><summary>Try it: write an ER for at least one a, over {a, b}.</summary>

$(a+b)^*a(a+b)^*$. One forced $a$, and the gaps hold anything. $b^*a(a+b)^*$ is also correct: it places the first $a$.

</details>

### Step 6: blocks you repeat

Some languages are easier as blocks. Find the blocks that are allowed, then star them.

- **Every $b$ immediately followed by $a$**: the blocks are $a$ and $ba$, so $(a+ba)^*$. A $b$ only appears inside $ba$.
- **An even number of $b$**: one block is two $b$ with some $a$, $ba^*ba^*$. Put $a^*$ in front and star the block: $a^*(ba^*ba^*)^*$.

For "a multiple of 3", use three $b$ in the block: $a^*(ba^*ba^*ba^*)^*$. Zero blocks gives zero $b$, and zero is a multiple of 3.

<details><summary>Try it: write an ER for "every a is immediately followed by b", over {a, b}.</summary>

$(b+ab)^*$. The allowed blocks are a lone $b$, or the pair $ab$. An $a$ alone can never end the word.

</details>

### Step 7: languages that are not regular

A regular language can be checked with a **fixed** memory. "Starts with $a$" needs one look. "As many $a$ as $b$" needs a count that can grow without limit, so it is not regular.

The **pumping lemma** turns this into a proof. A machine with $p$ states that reads $p$ letters must visit some state twice. The piece $y$ read between the two visits forms a loop. You can skip the loop or go around it again, and the machine ends the same way.

For $a^pb^p$, the loop sits in the first $p$ letters, all $a$. Skip it, and you get fewer $a$ than $b$, which is not in the language. So $a^nb^n$ is not regular.

<details><summary>Try it: can the pumping lemma prove that a*b* is regular?</summary>

No. It only proves that a language is **not** regular. To prove $a^*b^*$ is regular, give its expression or an automaton.

</details>

### Exam recipe: write the ER of a described language

1. Find the alphabet and the letter the condition is about.
2. Pick the pattern: exactly, at most, at least, blocks, or a multiple of $k$.
3. Write the forced letters, then the gaps: $a^*$ for "only the other letter", $(a+b)^*$ for "anything".
4. Make optional letters $(x + \varepsilon)$, and star repeated blocks.
5. Test two words that should be in, one that should not, and $\varepsilon$.

### Exam recipe: say which language an ER describes

1. Mark the forced parts and the free parts.
2. Say the language in one sentence ("starts with $b$ and ends with $a$").
3. Give the shortest word, another word, and one word that is not in it.
4. For a finite expression, list every word, and count duplicates once.

### Exam recipe: prove a language is not regular

1. Suppose $L$ is regular, with constant $p$.
2. Choose a word of $L$ with length at least $p$, like $a^pb^p$.
3. Use $|xy| \le p$ to say $y$ contains only the first letter.
4. Pump with $i = 0$ or $i = 2$, and show the result leaves $L$.
5. Conclude: contradiction, so $L$ is not regular.

### Exam-style exercise, solved slowly

**Task.** Give a regular expression for each language over $\{0, 1\}$:

1. The words with exactly one 1.
2. The words with at most two 0.
3. The words where every 0 is immediately followed by 1.
4. The words that contain a 0 and end with 1.
5. The words whose length is a multiple of 3.

**1. Exactly one 1.** The counted letter is 1, and it appears once. The two gaps hold only 0: $0^*10^*$.

**2. At most two 0.** The counted letter is 0. Each copy becomes optional, $(0+\varepsilon)$, and the gaps hold only 1: $1^*(0+\varepsilon)1^*(0+\varepsilon)1^*$.

**3. Every 0 followed by 1.** The allowed blocks are a lone 1, and the pair 01. Star them: $(1+01)^*$. A 0 cannot end the word, because it only appears inside 01.

**4. Contains a 0 and ends with 1.** Two things are forced: a 0 somewhere, and a 1 at the very end. Free parts go around the 0: $(0+1)^*0(0+1)^*1$. The shortest word is $01$.

**5. Length a multiple of 3.** One block is any three letters, $(0+1)(0+1)(0+1)$. Star it: $((0+1)(0+1)(0+1))^*$. The empty word has length 0, which is a multiple of 3.

**Check.** For 3, $1011$ is in and $0110$ is out, because the last 0 has nothing after it. For 4, $001$ is in, and $111$ is out because it has no 0.

```steps
step: Check answer 3 on $1011$: cut it into blocks of $(1+01)^*$. The first block is $1$.

| Word | Blocks | Left |
| --- | --- | --- |
| $1011$ | <mark>$1$</mark> | $011$ |

step: A 0 must start the block $01$. The next letter is 1, so it fits.

| Word | Blocks | Left |
| --- | --- | --- |
| $1011$ | $1 \mid$ <mark>$01$</mark> | $1$ |

step: The last $1$ is a block. Nothing is left, so $1011$ is in the language.

| Word | Blocks | Left |
| --- | --- | --- |
| $1011$ | $1 \mid 01 \mid$ <mark>$1$</mark> | $\varepsilon$ |

step: Now $0110$: $01$, then $1$, then a lone $0$ with nothing after it. No block fits, so $0110$ is out.

| Word | Blocks | Left |
| --- | --- | --- |
| $0110$ | $01 \mid 1 \mid$ | <mark>$0$</mark> |
```

### Remember this

- Priority: star, then gluing, then $+$.
- Exactly $k$: the $k$ letters with only the other letter in the gaps.
- At least $k$: the $k$ letters with $(a+b)^*$ in the gaps. At most $k$: each letter becomes $(x + \varepsilon)$.
- Restricted positions: star the allowed blocks, like $(a+ba)^*$.
- Multiple of $k$: star a block of $k$ copies; zero blocks counts.
- The pumping lemma only proves that a language is not regular.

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
A: The solution of $L = aL + b$ is $L = a^*b$. It is not in this year's slides.

Q: ER for "at most two $b$" over $\{a,b\}$?
A: $a^*(b+\varepsilon)a^*(b+\varepsilon)a^*$.

Q: ER for "at least two $b$" over $\{a,b\}$?
A: $(a+b)^*b(a+b)^*b(a+b)^*$.

Q: ER for "every $b$ is immediately followed by $a$" over $\{a,b\}$?
A: $(a+ba)^*$.

Q: ER for "the number of $b$ is a multiple of 3" over $\{a,b\}$?
A: $a^*(ba^*ba^*ba^*)^*$.

Q: Which words does $(a+ab)(b+bb)$ contain?
A: $ab$, $abb$, $abbb$. The word $abb$ comes from two pairs but counts once.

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

### Which ER means "exactly two $b$" over $\{a, b\}$?
- [x] $a^*ba^*ba^*$
- [ ] $(a+b)^*b(a+b)^*b(a+b)^*$
- [ ] $(bb)^*$
> The gaps hold only $a$, so no third $b$ can appear. The second choice means at least two $b$.

### Is the word $bab$ in $(a+ba)^*$?
- [ ] Yes
- [x] No
> The last $b$ is not followed by $a$. Every $b$ must sit inside a block $ba$.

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
4. Write an ER over $\{x, y\}$ for: (a) every $y$ is immediately preceded by $x$; (b) the number of $x$ is a multiple of 3; (c) at most three $y$.
   <details><summary>Solution</summary>

   (a) $(x+xy)^*$: the blocks are a lone $x$, or $xy$. (b) $y^*(xy^*xy^*xy^*)^*$: zero blocks gives zero $x$. (c) $x^*(y+\varepsilon)x^*(y+\varepsilon)x^*(y+\varepsilon)x^*$.

   </details>
5. Describe the languages of $b(a+b)^*a$ and $(a+b)^*bb(a+b)^*$. Give two words in each, and one word that is not.
   <details><summary>Solution</summary>

   $b(a+b)^*a$: the words that start with $b$ and end with $a$, such as $ba$ and $bba$. The word $ab$ is not in it. $(a+b)^*bb(a+b)^*$: the words that contain the factor $bb$, such as $bb$ and $abba$. The word $bab$ is not in it.

   </details>
6. (Chapter 2 slides, exercise 2.) Over $\{a, b\}$, give an ER for the words that: (1) start with $b$; (2) contain exactly three $a$; (3) contain at least three $a$; (4) contain at most three $a$; (5) do not contain the factor $ab$.
   <details><summary>Solution</summary>

   1. $b(a+b)^*$. The first letter is fixed. After it, any word is allowed.
   2. $b^*ab^*ab^*ab^*$. Write the three $a$. Between them and around them, only $b$ may appear.
   3. $(a+b)^*a(a+b)^*a(a+b)^*a(a+b)^*$. Write three $a$, and allow anything around them, more $a$ included.
   4. $b^*(a+\varepsilon)b^*(a+\varepsilon)b^*(a+\varepsilon)b^*$. Each $(a+\varepsilon)$ gives one $a$ or nothing, so there are 0 to 3 $a$.
   5. $b^*a^*$. Once an $a$ appears, no $b$ may come after it, or $ab$ would appear somewhere. So all the $b$ come first.

   Check (5): $ba$ and $bbaa$ are in it, $aba$ is not.

   </details>
7. (Chapter 2 slides, exercise 3.) Over $\Sigma = \{a, b\}$, give a formal representation of: (1) the palindromes; (2) the words of even length; (3) the words with an odd number of $b$; (4) the words of length less than 8 with an even number of $a$.
   <details><summary>Solution</summary>

   1. $\{w \in \Sigma^* \mid w^R = w\}$. No ER exists: this language is not regular. Take $w = a^pba^p$ in the pumping lemma. Pumping $y$ inside the first block gives $a^{p-k}ba^p$, which is not a palindrome.
   2. $\{w \in \Sigma^* \mid \lvert w\rvert \% 2 = 0\}$, or the ER $((a+b)(a+b))^*$. Each block adds two letters.
   3. $\{w \in \Sigma^* \mid \lvert w\rvert_b \% 2 = 1\}$, or the ER $a^*ba^*(ba^*ba^*)^*$. One $b$ first, then the $b$ come in pairs.
   4. $\{w \in \Sigma^* \mid \lvert w\rvert < 8 \text{ and } \lvert w\rvert_a \% 2 = 0\}$. This language is finite (128 words), so it is regular. An ER would list all of them with $+$, so the comprehension form is the useful answer.

   </details>
