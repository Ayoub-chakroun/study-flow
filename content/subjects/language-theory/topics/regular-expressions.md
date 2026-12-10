---
id: regular-expressions
title: Regular languages and regular expressions
lang: en
minutes: 35
tags: [language-theory, chapter-1, regex]
prereqs: [finite-automata, grammars]
---

## Learn

A language is **regular** if it can be built from the basic languages $\emptyset$, $\{\varepsilon\}$ and $\{a\}$ (for $a \in X$). You may only use union, product and Kleene star, a finite number of times. A **regular expression** (RE) is a short way to write such a language.

### Writing regular expressions

| Expression $E$ | Language $L(E)$ |
| --- | --- |
| $\emptyset$ | no word |
| $\varepsilon$ | $\{\varepsilon\}$ |
| $a$ | $\{a\}$ |
| $E_1 \mid E_2$ | $L(E_1) \cup L(E_2)$ |
| $E_1 . E_2$ or $E_1E_2$ | $L(E_1) . L(E_2)$ |
| $E^*$ | $L(E)^*$, zero or more times |
| $E^+$ | one or more times |

Priority, highest first: star, then concatenation, then $\mid$. Brackets override it.

| Expression | Language |
| --- | --- |
| $a^*$ | $\varepsilon, a, aa, \dots$ |
| $(a \mid b)^*$ | all words over $\{a,b\}$ |
| $(a \mid b)^* ab (a \mid b)^*$ | words containing $ab$ |
| $a^* bb c^*$ | $\{a^n bb c^m\}$ |
| $(ab)^*$ | $\{(ab)^n \mid n \ge 0\}$ |

**Key theorem (Kleene).** Finite automata, regular grammars and regular expressions describe exactly the same languages: the regular languages. Regular languages are closed under union, intersection, concatenation, star and mirror.

```mermaid
flowchart LR
  A["Finite automaton"] <--> B["Regular expression"]
  B <--> C["Regular grammar"]
  A <--> C
```

<p class="caption">Three descriptions of the same languages. You can convert between any two.</p>

### From an automaton to an expression

**Method 1: paths.** Each accepted word follows a path from the initial to a final state. Write the expression for each path (loops become stars) and join the paths with $\mid$.

**Method 2: Arden's lemma.** Let $L_i$ be the language accepted if the automaton started in state $q_i$.

1. If $\delta(q_i, a) = q_j$, write $L_i = a L_j$. Several transitions are joined with $\mid$.
2. If $q_i$ is final, add $\varepsilon$ to $L_i$.
3. Solve by substitution, using **Arden's rule**: the solution of $L = aL \mid b$ is $L = a^* b$.

**Worked example.** DFA with states 0 (initial, final) and 1. $\delta(0,a)=0$, $\delta(0,b)=1$, $\delta(1,a)=1$, $\delta(1,b)=0$.

1. $L_0 = aL_0 \mid bL_1 \mid \varepsilon$ and $L_1 = aL_1 \mid bL_0$.
2. Arden on $L_1$: $L_1 = a^* b L_0$.
3. Substitute: $L_0 = aL_0 \mid b a^* b L_0 \mid \varepsilon = (a \mid ba^*b) L_0 \mid \varepsilon$.
4. Arden again: $L_0 = (a \mid ba^*b)^*$.

This is the language of words with an even number of $b$.

### Regular grammar to automaton

For a right-regular grammar, make each non-terminal a state. A rule $A \to aB$ becomes a transition $A \xrightarrow{a} B$. A rule $A \to a$ becomes a transition from $A$ to a new final state. The start state is the axiom.

### Other notations

| Notation | Meaning |
| --- | --- |
| `*` in shell, `ls a*b?` | Any text, then one character (wildcards) |
| `[abc]`, `[^abc]`, `[a-e]` | One of, none of, a range |
| `a?`, `a+`, `a{2,5}` | Zero or one, one or more, 2 to 5 times |
| `.` | Any character |

Wildcards work in shells and in SQL `LIKE`. POSIX expressions are used by `grep`, `find` and most programming languages.

### Limits of regular languages

$\{a^n b^n \mid n \ge 0\}$ is **not regular**. A finite automaton has finitely many states, so it cannot count an unbounded number of $a$'s to compare with the $b$'s. This language needs a pushdown automaton (type 2).

<details><summary>Check yourself: give an expression for words over {a,b} that start with a and end with b</summary>

$a (a \mid b)^* b$

</details>

### Common mistakes

- Reading $(a \mid b)^*$ as "$a^*$ or $b^*$". It allows mixing, like $abba$.
- Forgetting $\varepsilon$ in the $L_i$ equation of a final state.
- Writing $a^* b^*$ for $\{a^n b^n\}$. It allows any number of each.

## Learn (beginner)

### Describing a language in one line

A language can be infinite. We need a short recipe that describes it. A **regular expression** is such a recipe. It uses three tools:

1. **Choice** $E_1 \mid E_2$: one or the other.
2. **Gluing** $E_1 E_2$: one after the other.
3. **Repetition** $E^*$: zero or more times. And $E^+$: one or more times.

Think of a recipe with options: "an $a$, then any number of $b$, then a $c$ or a $d$" becomes $a b^* (c \mid d)$.

### Reading expressions

- $a^*$: $\varepsilon$, $a$, $aa$, $aaa$, and so on.
- $b^+$: $b$, $bb$, $bbb$, but not the empty word.
- $(ab)^*$: $\varepsilon$, $ab$, $abab$. The brackets repeat the whole pair.
- $(a \mid b)^*$: every word made of $a$ and $b$, in any order.
- $(a \mid b)^* ab (a \mid b)^*$: words that contain $ab$ somewhere.

Order of priority: star first, then gluing, then choice. So $ab^*$ means $a$ followed by $b^*$, while $(ab)^*$ repeats the pair.

### Worked examples (from the TD)

| Expression | Language |
| --- | --- |
| $a(a \mid b)^* b$ | Words starting with $a$ and ending with $b$. Examples: $ab$, $aab$, $abb$. |
| $(aa)^* a$ | Odd numbers of $a$: $a$, $aaa$, $aaaaa$. |
| $(a \mid b)^* (c \mid d)^*$ | A block of $a$ and $b$, then a block of $c$ and $d$. $aabccd$ is in, $cab$ is out. |
| $(a \mid ab)(c \mid bc)$ | Only $ac$, $abc$, $abbc$. Four combinations, but $a \cdot bc$ and $ab \cdot c$ are the same word. |
| $aab(a \mid b)^*(bb \mid aa)^+$ | Starts with $aab$, any middle part, then one or more blocks $bb$ or $aa$. |

### Regular languages and three equivalent tools

Languages that can be described by a regular expression are the **regular languages**. They are also exactly:

- the languages of finite automata,
- the languages of regular (type 3) grammars.

So you can switch between the three. Use whichever is easiest for the question.

```mermaid
flowchart LR
  A["Finite automaton"] <--> B["Regular expression"]
  B <--> C["Regular grammar"]
  A <--> C
```

### From an automaton to an expression: follow the paths

Each accepted word is a trip from the start state to a final state. Write what each trip reads. A loop on a state becomes a star. Join all trips with $\mid$.

For a one-state automaton that loops on $a$ and is both initial and final, the only trip is the loop, so the expression is $a^*$.

### From an automaton to an expression: equations

For harder automata, write one equation per state. $L_i$ is "what the automaton accepts if it starts in state $i$".

- A move $i \xrightarrow{a} j$ gives the piece $a L_j$.
- A final state adds the piece $\varepsilon$.

**Worked example.** Two states. State 0 is initial and final. $0 \xrightarrow{a} 0$, $0 \xrightarrow{b} 1$, $1 \xrightarrow{a} 1$, $1 \xrightarrow{b} 0$.

1. $L_0 = aL_0 \mid bL_1 \mid \varepsilon$
2. $L_1 = aL_1 \mid bL_0$

**Arden's rule:** if $L = aL \mid b$, then $L = a^* b$. It means: "repeat $a$ as long as you like, then finish with $b$".

3. Apply it to step 2: $L_1 = a^* b L_0$.
4. Put it in step 1: $L_0 = aL_0 \mid b a^* b L_0 \mid \varepsilon$, which is $L_0 = (a \mid ba^*b) L_0 \mid \varepsilon$.
5. Apply Arden again: $L_0 = (a \mid ba^*b)^*$.

Check: this accepts $\varepsilon$, $a$, $bb$, $abab$. Each has an even number of $b$. 

<details><summary>Check yourself: write the equations for a final state q with a loop on a and an arrow b to itself</summary>

$L_q = aL_q \mid bL_q \mid \varepsilon$. By Arden, $L_q = (a \mid b)^*$.

</details>

### Shortcuts you already know

The `*` and `?` in shell commands, and `%` and `_` in SQL `LIKE`, are simple wildcards. `ls a*b?` lists files that start with $a$ and have $b$ as the second-to-last character.

POSIX expressions, used in `grep` and in programming languages, add `[abc]` (one of these), `a?` (optional), `a+` (one or more) and `a{2,5}` (between 2 and 5 times).

### What regular expressions cannot do

Try to describe $\{a^n b^n\}$: as many $b$ as $a$. A finite automaton has only a few states, so it cannot remember an unbounded count. This language is **not regular**. We need a stronger machine with a stack. That comes in the next chapters.

### Mistakes students make

- Thinking $(a \mid b)^*$ means "all $a$ or all $b$".
- Forgetting $\varepsilon$ for final states in the equations.
- Using $a^* b^*$ for $\{a^n b^n\}$.

### In one sentence

Regular expressions, finite automata and regular grammars describe the same languages, and none of them can count without limit.

## Key points

- Regular languages are built from $\emptyset$, $\{\varepsilon\}$, $\{a\}$ with union, product and star.
- Regular expression operators: $\mid$ (choice), concatenation, $^*$, $^+$. Priority: star, concatenation, choice.
- Finite automata, regular grammars and regular expressions are equivalent.
- Automaton to expression: collect the paths, or solve equations $L_i = aL_j \mid \dots$, adding $\varepsilon$ for final states.
- Arden's rule: $L = aL \mid b$ gives $L = a^*b$.
- $\{a^nb^n\}$ is not regular.

## Cards

Q: Three operations that build regular languages?
A: Union, concatenation and Kleene star.

Q: What does $(a \mid b)^*$ describe?
A: Every word over $\{a, b\}$, including $\varepsilon$.

Q: Priority of regex operators?
A: Star first, then concatenation, then choice ($\mid$).

Q: Language of $a^* bb c^*$?
A: $\{a^n bb c^m \mid n, m \ge 0\}$

Q: Arden's rule?
A: The solution of $L = aL \mid b$ is $L = a^* b$.

Q: Equation for a state $q_i$ with $\delta(q_i, a) = q_j$?
A: $L_i = a L_j$, and add $\varepsilon$ if $q_i$ is final.

Q: Are finite automata, regular grammars and regular expressions equivalent?
A: Yes. They all describe exactly the regular languages.

Q: Is $\{a^nb^n \mid n \ge 0\}$ regular?
A: No. A finite automaton cannot count without limit.

Q: What does `[^abc]` mean in POSIX?
A: Any symbol except a, b and c.

## Quiz

### What language does $(aa)^* a$ describe?
- [ ] An even number of a
- [x] An odd number of a
- [ ] Only the word $a$
> $(aa)^k a = a^{2k+1}$.

### Which words contain $ab$ as a factor?
- [ ] $(a \mid b)^* a b$
- [x] $(a \mid b)^* ab (a \mid b)^*$
- [ ] $a^* b^*$
> The star on both sides lets $ab$ appear anywhere.

### Solve $L = aL \mid b$.
- [ ] $L = ab^*$
- [x] $L = a^* b$
- [ ] $L = (a \mid b)^*$
> Arden's rule: repeat $a$, then finish with $b$.

### Is $\{a^n b^n\}$ regular?
- [ ] Yes
- [x] No
- [ ] Only for small $n$
> It would need unbounded counting, which finite automata cannot do.

### Which words does $(a \mid ab)(c \mid bc)$ generate?
- [ ] 4 different words
- [x] $ac$, $abc$, $abbc$
- [ ] Only $abc$
> Four combinations, but $a \cdot bc$ and $ab \cdot c$ both give $abc$.

## Practice

1. Describe the language of $aab(a \mid b)^*(bb \mid aa)^+$.
   <details><summary>Solution</summary>

   Words that start with $aab$, then any word over $\{a,b\}$, then one or more blocks, each $bb$ or $aa$. The ending always has even length. Examples: $aabbb$ (middle empty, end $bb$), $aabaa$, $aabbbaa$.

   </details>
2. Find an expression for words over $\{a,b\}$ with an even number of $a$ and no $b$ restriction.
   <details><summary>Solution</summary>

   Use the same structure as the worked example, with $a$ and $b$ swapped: $(b \mid ab^*a)^*$.

   Each $a$ must be paired with another $a$, with any number of $b$ in between.

   </details>
3. Find the language of the automaton with one state that is initial and final, with loops on $a$ and on $b$.
   <details><summary>Solution</summary>

   $L_0 = aL_0 \mid bL_0 \mid \varepsilon$, so $L_0 = (a \mid b)^*$: all words.

   </details>
