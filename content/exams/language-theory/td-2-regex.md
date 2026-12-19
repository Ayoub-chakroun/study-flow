---
id: tla-td2
subject: language-theory
type: past-exam
kind: td
year: 2026
session: TD 2
duration_min: 120
lang: fr
source: ISIMM L2 Info, TD "Théorie des Langages" n°2 2026/2027 (questions from the printed sheet; no correction was given, solutions written for this app and every expression checked by script)
---

## Terms

expression régulière :: regular expression
qui génèrent :: that generate
contient exactement :: contains exactly
sous-chaîne :: substring (a block of consecutive letters)
le reste c'est des a :: all the other letters are a
divisible par 3 :: divisible by 3
nombre pair / impair :: even / odd number
Caractériser (par une phrase en français) :: describe (in one sentence)
successifs :: in a row, consecutive
alternance :: alternation (the letters switch every time)
au moins l'un des deux :: at least one of the two
formulations :: ways of writing
chaîne :: string, word
inclus dans le langage dénoté par :: belonging to the language denoted by

### Exercice 1 : Écrire les expressions régulières
topics: [regular-expressions]

Donner les expressions régulières qui génèrent les langages suivants :

- $L_1 = \{ w \in \{a,b\}^*$, tel que $w$ contient exactement « bbb » $\}$
- $L_2 = \{ w \in \{a,b\}^*$, tel que $w$ contient la sous-chaîne « bbb » $\}$
- $L_3 = \{ w \in \{a,b\}^*$, tel que $w$ contient seulement 3 b, le reste c'est des a $\}$
- $L_4 = \{ w \in \{a,b\}^*$, tel que $w$ contient un nombre de a divisible par 3 $\}$
- $L_5 = \{ w \in \{a,b\}^*$, tel que $w$ contient un nombre pair de a $\}$
- $L_6 = \{ w \in \{a,b\}^*$, tel que $w$ contient un nombre impair de b $\}$

<details><summary>Solution</summary>

The course writes the union with $+$. Some sheets write $|$; it means the same.

The method: decide what you must **count** or **find**, write it once, then fill the gaps with "free" blocks that cannot break the rule.

**$L_2$, the substring bbb** (easiest first). The block $bbb$ appears somewhere, with anything before and after:

$$L_2 = (a+b)^*\,bbb\,(a+b)^*$$

**$L_3$, exactly three b.** Write the three b, and allow only a in the four gaps:

$$L_3 = a^*ba^*ba^*ba^*$$

Example: $aababb$ is $aa \cdot b \cdot a \cdot b \cdot \varepsilon \cdot b \cdot \varepsilon$. Counter-example: $bbbb$ has four b.

**$L_1$, exactly bbb.** $L_1$ must differ from $L_2$ and $L_3$, so it reads as "the block $bbb$ appears **exactly once**". Then $bbbb$ is refused: it holds $bbb$ twice (at positions 1 and 2).

- Before the block: a word with no $bbb$ that does not end with $b$. Its pieces are $a$, $ba$, $bba$: $(a + ba + bba)^*$.
- The block itself: $bbb$.
- After it: a word with no $bbb$ that does not start with $b$. Its pieces are $a$, $ab$, $abb$: $(a + ab + abb)^*$.

$$L_1 = (a + ba + bba)^*\,bbb\,(a + ab + abb)^*$$

Examples: $bbb$, $abbba$, $bbabbb$. Counter-examples: $bbbb$, $bbbabbb$ (two blocks), $abba$ (none).

**$L_4$, a multiple of 3 of a.** Group the a three by three, with b anywhere:

$$L_4 = b^*(ab^*ab^*ab^*)^*$$

Zero groups gives the words with no a at all, and 0 is divisible by 3.

**$L_5$, an even number of a.** Same idea with groups of two:

$$L_5 = b^*(ab^*ab^*)^*$$

**$L_6$, an odd number of b.** One b alone, then pairs of b:

$$L_6 = a^*ba^*(ba^*ba^*)^*$$

All six expressions were compared with their definitions on every word up to length 10 (12 for $L_1$).

This sheet has no correction. If your group read $L_1$ as "exactly three b", its answer is the one of $L_3$.

</details>

### Exercice 2 : Lire une expression régulière
topics: [regular-expressions]

Caractériser (par une phrase en français) les langages représentés par les expressions régulières suivantes :

1. $0^*(10^*10^*10^*)^*$
2. $(1 + 01 + 001)^*(\varepsilon + 0 + 00)$
3. $1^*(0 + \varepsilon)1^*$
4. $0^*10^*$
5. $(00 + 11)^*$

<details><summary>Solution</summary>

All five are over $\{0, 1\}$. Read each block, then ask what it **forces** and what it **forbids**.

| # | Expression | Language | Example | Counter-example |
| --- | --- | --- | --- | --- |
| 1 | $0^*(10^*10^*10^*)^*$ | the number of 1 is a multiple of 3 | $0101001$ | $11$ |
| 2 | $(1+01+001)^*(\varepsilon+0+00)$ | words with no three 0 in a row | $1001$ | $10001$ |
| 3 | $1^*(0+\varepsilon)1^*$ | words with at most one 0 | $1101$ | $00$ |
| 4 | $0^*10^*$ | words with exactly one 1 | $0010$ | $0110$ |
| 5 | $(00+11)^*$ | even-length words cut into pairs $00$ or $11$ | $0011$ | $0110$ |

**Why item 2.** Each block $1$, $01$, $001$ ends with a 1 and holds at most two 0. So inside the star, no run of 0 is longer than 2. The end $(\varepsilon + 0 + 00)$ allows up to two final 0.

**Why item 5.** Cut the word into pairs: letters 1-2, 3-4, and so on. Each pair holds two equal letters. So $0110$ is refused: its pairs are $01$ and $10$.

Answers in French, as the sheet asks:

1. Les mots dont le nombre de 1 est un multiple de 3.
2. Les mots qui ne contiennent pas trois 0 successifs.
3. Les mots qui contiennent au plus un 0.
4. Les mots qui contiennent exactement un 1.
5. Les mots formés de blocs 00 et 11 (longueur paire, chaque paire de lettres identique).

Each line was checked against its expression on every word up to length 10.

</details>

### Exercice 3 : Langages décrits par des expressions régulières
topics: [regular-expressions, words-and-languages]

Quels sont les langages décrits par les expressions régulières suivantes :

1. $a(a|b)^*b$
2. $(a|b)^*ab(a|b)^*$
3. $(aa)^*a$
4. $(a|b)^*(c|d)^*$
5. $aab(a|b)^*(bb|aa)^+$
6. $(a|ab)(c|bc)$

<details><summary>Solution</summary>

This is the same exercise as exercise 1 of the revision TD. In item 5, the $+$ after a bracket is not a union: $(bb|aa)^+$ means one or more blocks.

1. $L = \{ a\,w\,b \mid w \in \{a,b\}^* \}$. Words that start with a and end with b. Examples: ab, aab, abb. The minimum length is 2.
2. $L = \{ x\,ab\,y \mid x, y \in \{a,b\}^* \}$. All words over $\{a,b\}$ that contain ab as a substring.
3. $L = \{ a^{2k+1} \mid k \ge 0 \}$. Strings of a of odd length. It is the same as $a(aa)^*$.
4. $L = \{ xy \mid x \in \{a,b\}^*,\ y \in \{c,d\}^* \}$. Once a c or d appears, no a or b can follow. Examples: $\varepsilon$, aabccd. Counter-examples: cab, cac.
5. Words that start with the fixed prefix aab, then any word over $\{a,b\}$, then one or more blocks bb or aa. The ending part has even length. Example: aabbb (the end is bb).
6. The set is $\{ac, abc, abbc\}$. The product gives 4 combinations, but a·bc and ab·c are both abc, so there are only 3 different words.

</details>

### Exercice 4 : Expressions sur {0, 1}
topics: [regular-expressions]

On considère l'alphabet $\{0,1\}$, donner une expression régulière décrivant :

1. les mots qui ne contiennent pas deux 0 successifs.
2. les mots qui ne contiennent pas la séquence 100.
3. les mots de longueur paire.
4. les mots ayant un nombre pair de 0 et un nombre pair de 1.
5. les mots formés d'alternances de 0 et 1.
6. les nombres multiples de 2 et plus grands ou égaux à 8.

<details><summary>Solution</summary>

**1. No $00$.** Every 0 must be followed by a 1, except perhaps a last 0. Blocks $1$ and $01$, then an optional final 0:

$$(1 + 01)^*(\varepsilon + 0)$$

**2. No $100$.** Before the first 1, any number of 0 is fine. After a 1, a run of 0 may have only one 0. So the blocks after the first 1 are $1$ and $10$:

$$0^*(1 + 10)^*$$

Example: $0010110$. Counter-example: $0100$.

**3. Even length.** Pairs of any two letters:

$$\big((0+1)(0+1)\big)^*$$

**4. Even number of 0 and even number of 1.** Read the word two letters at a time.

- A pair $00$ or $11$ keeps both counts even.
- A pair $01$ or $10$ makes both counts odd. You must meet a second such pair to make them even again, with any number of $00$ or $11$ in between.

$$\big(00 + 11 + (01 + 10)(00 + 11)^*(01 + 10)\big)^*$$

Example: $0110$ is $01 . 10$. Counter-example: $011$ (odd length, so one count is odd).

**5. Alternation.** No two equal letters side by side. Repeat $01$, and allow a 1 in front and a 0 at the end:

$$(\varepsilon + 1)(01)^*(\varepsilon + 0)$$

This gives $\varepsilon$, 0, 1, 01, 10, 010, 101, 0101... Every alternating word is found once.

**6. Even numbers $\ge 8$, in binary.** A number is even when its last bit is 0. A number is at least 8 when it has at least 4 bits (8 = 1000), without leading zeros. So: a 1, then at least two bits, then a final 0:

$$1(0+1)(0+1)(0+1)^*0$$

Examples: $1000 = 8$, $1010 = 10$, $1100 = 12$. Counter-examples: $110 = 6$ (only 3 bits), $1001 = 9$ (odd).

If the sheet allows leading zeros, put $0^*$ in front: $0^*1(0+1)(0+1)(0+1)^*0$.

All six expressions were compared with their definitions on every word up to length 10.

</details>

### Exercice 5 : Expressions sur {a, b}
topics: [regular-expressions]

On considère l'alphabet $\{a, b\}$. Donner les expressions régulières correspondantes aux propriétés suivantes :

1. les mots qui ne contiennent aucun b.
2. les mots qui contiennent au moins un a.
3. les mots de longueur paire.
4. le langage $L = \{ b^n a^p \}$ avec $n$ et $p$ entiers et au moins l'un des deux impair.
5. les mots formés d'alternance de a et de b.
6. les mots qui ne contiennent pas aa.

<details><summary>Solution</summary>

1. $a^*$. Only a, any number, $\varepsilon$ included.
2. $b^*a(a+b)^*$. Mark the **first** a: before it, only b. Writing $(a+b)^*a(a+b)^*$ is also right, but it describes each word in several ways.
3. $\big((a+b)(a+b)\big)^*$.
4. **"At least one is odd" is a union of two cases.**
   - $n$ odd, $p$ anything: $b(bb)^*a^*$.
   - $p$ odd, $n$ anything: $b^*a(aa)^*$.

   $$L = b(bb)^*a^* + b^*a(aa)^*$$

   Examples: $b$ ($n = 1$, $p = 0$), $bba$ ($n = 2$, $p = 1$). Counter-examples: $\varepsilon$ and $bbaa$ (both even), $ab$ (a b after an a is not of the form $b^na^p$).
5. $(\varepsilon + b)(ab)^*(\varepsilon + a)$, the same as exercise 4.5 with a and b.
6. $(b + ab)^*(\varepsilon + a)$, the same as exercise 4.1 with a and b.

Items 1, 2, 4, 5 and 6 were checked on every word up to length 10.

</details>

### Exercice 6 : Deux langages
topics: [words-and-languages, regular-expressions]

Soient $\Sigma_1 = \{a\}$ ; $\Sigma_2 = \{b, c\}$.

$L_1 = \{ u \in \Sigma_1^* \mid u = waw',\ w \text{ et } w' \in \Sigma_1^* \}$ ; $L_2 = \{ u \in \Sigma_2^* \mid u = bcw,\ w \in \Sigma_2^* \text{ et } 1 \le \lvert w\rvert \le 2 \}$

1. A-t-on $\varepsilon \in L_1$ ? $\varepsilon \in L_2$ ? Justifier.
2. Donner deux autres formulations de $L_1$ et $L_2$.
3. Proposer 4 mots : $m_{11}$, $m_{12}$, $m_{21}$ et $m_{22}$ tel que : $m_{11}$ et $m_{12} \in L_1$, $m_{21}$ et $m_{22} \in L_2$.
4. Soit $M = m_{11}.m_{22}$. Donner la chaîne représentant $M$. Donner $\lvert M\rvert$.

<details><summary>Solution</summary>

**Read the definitions first.**

- $L_1$: words over $\{a\}$ of the form $w\,a\,w'$. There is always the middle $a$, and $w$, $w'$ are any strings of a. So $L_1$ is every string of a with **at least one** a.
- $L_2$: the fixed start $bc$, then a word $w$ of 1 or 2 letters from $\{b, c\}$.

**1.**

- $\varepsilon \notin L_1$: every word $waw'$ holds the letter a, so $\lvert waw'\rvert \ge 1$.
- $\varepsilon \notin L_2$: every word $bcw$ has length $2 + \lvert w\rvert \ge 3$.

**2. Two other ways to write each.**

| Language | By a formula | As an expression or a list |
| --- | --- | --- |
| $L_1$ | $\{ a^n \mid n \ge 1 \}$ | $a^+ = aa^*$ |
| $L_2$ | $\{ bcw \mid w \in \{b,c\} \cup \{b,c\}^2 \}$ | $bc(b+c)(\varepsilon+b+c)$, that is $\{bcb, bcc, bcbb, bcbc, bccb, bccc\}$ |

$L_2$ is finite: 2 words with $\lvert w\rvert = 1$, and 4 with $\lvert w\rvert = 2$.

**3.** Many answers work. For example: $m_{11} = a$, $m_{12} = aaa$, $m_{21} = bcb$, $m_{22} = bccb$.

**4.** With these choices, $M = m_{11}.m_{22} = a . bccb = abccb$ and $\lvert M\rvert = 1 + 4 = 5$.

In general $\lvert M\rvert = \lvert m_{11}\rvert + \lvert m_{22}\rvert$, so your answer depends on the words you picked in question 3.

</details>

### Exercice 7 : Comparer deux expressions
topics: [regular-expressions]

Soit $R$ et $S$ deux expressions régulières définies comme suit :

$R = a(a|b)^*ba$, $S = (ab)^* \mid (ba)^* \mid (a^* \mid b^*)$

1. Trouver un mot inclus dans le langage dénoté par $R$, mais qui ne soit pas inclus dans le langage dénoté par $S$.
2. Trouver un mot inclus dans le langage dénoté par $S$, mais qui ne soit pas inclus dans le langage dénoté par $R$.
3. Trouver un mot inclus dans le langage dénoté par $R$ et dans le langage dénoté par $S$.
4. Trouver un mot qui ne soit pas inclus ni dans le langage dénoté par $S$, ni dans le langage dénoté par $R$.

<details><summary>Solution</summary>

**Describe each language first.**

- $R$: words that **start with a and end with ba**, with anything between. The shortest is $aba$.
- $S$: four kinds of words. $(ab)^n$ ($\varepsilon$, ab, abab...), $(ba)^n$, only a ($a^n$), or only b ($b^n$).

**1.** $aba \in R$. It is not in $S$: it is not $(ab)^n$ (odd length), not $(ba)^n$ (starts with a), and it mixes both letters.

**2.** $\varepsilon \in S$ (zero copies of $ab$). It is not in $R$, whose words have at least 3 letters. The word $ab$ works too.

**3. No such word exists.** Go through the four kinds of words in $S$:

| Kind of word in $S$ | Why it is not in $R$ |
| --- | --- |
| $(ab)^n$ | it ends with b, but words of $R$ end with a |
| $(ba)^n$ | it starts with b, but words of $R$ start with a |
| $a^n$ | it has no b, but words of $R$ hold the block ba |
| $b^n$ | it has no a |

So $L(R) \cap L(S) = \emptyset$, and the right answer is to say so, with this reason. A script found no common word up to length 12. The sheet has no correction, so check this answer with your teacher.

**4.** $abb$: it is not in $R$ (it ends with b) and not in $S$ (it mixes the letters but is not $(ab)^n$). $bab$ works too.

</details>

### Exercice 8 : Intersection et différence
topics: [words-and-languages]

Soient trois langages $L_1$, $L_2$, $L_3$ sur l'alphabet $\Sigma = \{a, b\}$ définis par :

- $L_1 = \{ \varepsilon, a, b, ab, ba, aba, aaba, abba, abaa \}$
- $L_2 = \{ w \in \Sigma^* \mid 0 < \lvert w\rvert_b < \lvert w\rvert_a \}$
- $L_3 = \{ w \in \Sigma^* \mid \exists\, n, m \in \mathbb{N},\ n < m,\ w = a^n b a^m \}$

Calculer $L_1 \cap L_2$, $L_1 - L_3$.

<details><summary>Solution</summary>

$L_1$ is finite, so test each of its 9 words against the rule of $L_2$, then of $L_3$.

| Word | $\lvert w\rvert_a$ | $\lvert w\rvert_b$ | In $L_2$? ($0 < b < a$) | Form $a^nba^m$? | In $L_3$? ($n < m$) |
| --- | --- | --- | --- | --- | --- |
| $\varepsilon$ | 0 | 0 | no, no b | no | no |
| $a$ | 1 | 0 | no, no b | no | no |
| $b$ | 0 | 1 | no, $1 < 0$ is false | $n = 0$, $m = 0$ | no |
| $ab$ | 1 | 1 | no, $1 < 1$ is false | $n = 1$, $m = 0$ | no |
| $ba$ | 1 | 1 | no | $n = 0$, $m = 1$ | **yes** |
| $aba$ | 2 | 1 | **yes** | $n = 1$, $m = 1$ | no |
| $aaba$ | 3 | 1 | **yes** | $n = 2$, $m = 1$ | no |
| $abba$ | 2 | 2 | no, $2 < 2$ is false | no, two b | no |
| $abaa$ | 3 | 1 | **yes** | $n = 1$, $m = 2$ | **yes** |

$$L_1 \cap L_2 = \{aba, aaba, abaa\}$$

$L_1 - L_3$ keeps the words of $L_1$ that are **not** in $L_3$. Only $ba$ and $abaa$ are removed:

$$L_1 - L_3 = \{\varepsilon, a, b, ab, aba, aaba, abba\}$$

</details>
