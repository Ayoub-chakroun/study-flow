---
id: tla-td1
subject: language-theory
type: past-exam
kind: td
year: 2026
session: TD 1
duration_min: 90
lang: fr
source: ISIMM L2 Info, TD "Théorie des Langages" n°1 2026/2027 (questions from the printed sheet; no correction was given, solutions written for this app and checked by script)
---

## Terms

mot :: word
préfixe propre :: proper prefix
suffixe propre :: proper suffix
miroir :: mirror (reversed word)
langage :: language
mot vide :: empty word
concaténation :: concatenation (product)
loi interne :: closed operation (the result stays in the set)
Calculez :: compute
Décrivez :: describe
Montrer que :: prove that
longueur paire :: even length
autant de 0 que de 1 :: as many 0 as 1

### Exercice 1 : Opérations sur les mots
topics: [words-and-languages]

On considère l'alphabet $X = \{a, b, c\}$. Soient deux mots $W = ababc$ et $q = caba$.

1. Calculez $W^0$, $W^1$ et $W^2$, $W q^2 W$.
2. *(pas de question 2 sur la feuille)*
3. Calculez $\lvert W\rvert_{ab}$, $\lvert (ab)^4\rvert$ et $\lvert (ab)^4\rvert_{aba}$.
4. Donnez les préfixes, les préfixes propres, les suffixes et les suffixes propres de $q$.
5. Donnez le miroir du mot $Wq$.

<details><summary>Solution</summary>

The printed sheet jumps from question 1 to question 3, so there is no question 2.

**1. Powers and products.** A power repeats the word. $W^0$ is the empty word by definition.

| Expression | How | Result |
| --- | --- | --- |
| $W^0$ | zero copies | $\varepsilon$ |
| $W^1$ | one copy | $ababc$ |
| $W^2$ | $W.W$ | $ababcababc$ (10 letters) |
| $q^2$ | $q.q$ | $cabacaba$ |
| $W q^2 W$ | $ababc . cabacaba . ababc$ | $ababccabacabaababc$ (18 letters) |

Check the length: $\lvert Wq^2W\rvert = 5 + 8 + 5 = 18$.

**3. Lengths and counts.**

- $\lvert W\rvert_{ab}$ counts the places where the block $ab$ starts in $W$. In $\underline{ab}\,\underline{ab}\,c$ it starts at positions 1 and 3, so $\lvert W\rvert_{ab} = 2$.
- $(ab)^4 = abababab$, so $\lvert (ab)^4\rvert = 4 \times 2 = 8$.
- $\lvert (ab)^4\rvert_{aba} = 3$. The block $aba$ starts at positions 1, 3 and 5 of $abababab$. The occurrences overlap: they share an $a$.

The course defines $\lvert w\rvert_a$ for one letter. For a block, count every position where it starts, overlaps included. If your teacher counts without overlaps, the last answer is 2.

**4. Prefixes and suffixes of $q = caba$.** A word of length 4 has 5 prefixes and 5 suffixes, one for each length from 0 to 4. A proper one leaves out the whole word.

| Kind | Words |
| --- | --- |
| Prefixes | $\varepsilon$, $c$, $ca$, $cab$, $caba$ |
| Proper prefixes | $\varepsilon$, $c$, $ca$, $cab$ |
| Suffixes | $\varepsilon$, $a$, $ba$, $aba$, $caba$ |
| Proper suffixes | $\varepsilon$, $a$, $ba$, $aba$ |

**5. Mirror.** First glue: $Wq = ababc.caba = ababccaba$. Then read it from right to left: $(Wq)^R = abaccbaba$.

Check: $(Wq)^R = q^R W^R = abac . cbaba$. The mirror of a product is the product of the mirrors, in reverse order.

</details>

### Exercice 2 : Opérations sur les langages
topics: [words-and-languages]

Soient les langages $L_1 = \{cab, ba\}$ et $L_2 = \{aa, ba, \varepsilon\}$ sur l'alphabet $\Sigma = \{a, b, c\}$.

Décrivez chacun des langages suivants : $L_1 \cap L_2$, $L_1 \cup L_2$, $L_1 - L_2$, $L_2 - L_1$, $L_1.L_2$, $L_2^2$, $L_2^*$, $L_2^+$, $\Sigma^*$.

<details><summary>Solution</summary>

$L_1$ and $L_2$ are finite sets, so the set operations are done word by word.

| Language | Result | Why |
| --- | --- | --- |
| $L_1 \cap L_2$ | $\{ba\}$ | the only word in both lists |
| $L_1 \cup L_2$ | $\{\varepsilon, ba, aa, cab\}$ | every word of either list, $ba$ written once |
| $L_1 - L_2$ | $\{cab\}$ | words of $L_1$ that are not in $L_2$ |
| $L_2 - L_1$ | $\{\varepsilon, aa\}$ | words of $L_2$ that are not in $L_1$ |

**Product $L_1.L_2$.** Glue each word of $L_1$ to each word of $L_2$. That is $2 \times 3 = 6$ gluings.

| $.$ | $aa$ | $ba$ | $\varepsilon$ |
| --- | --- | --- | --- |
| $cab$ | $cabaa$ | $cabba$ | $cab$ |
| $ba$ | $baaa$ | $baba$ | $ba$ |

$L_1.L_2 = \{ba, cab, baaa, baba, cabaa, cabba\}$. All six words differ, so there are 6.

**Power $L_2^2 = L_2.L_2$.** Nine gluings, but some give the same word.

| $.$ | $aa$ | $ba$ | $\varepsilon$ |
| --- | --- | --- | --- |
| $aa$ | $aaaa$ | $aaba$ | $aa$ |
| $ba$ | $baaa$ | $baba$ | $ba$ |
| $\varepsilon$ | $aa$ | $ba$ | $\varepsilon$ |

$L_2^2 = \{\varepsilon, aa, ba, aaaa, aaba, baaa, baba\}$: 7 words, not 9, because $aa$ and $ba$ each appear twice.

Because $\varepsilon \in L_2$, the power contains the smaller powers: $L_2 \subseteq L_2^2$.

**Star $L_2^*$.** Gluing $\varepsilon$ changes nothing, so $L_2^* = \{aa, ba\}^* = (aa + ba)^*$. Its words are made of blocks $aa$ and $ba$ in any order and number.

In words: $L_2^*$ is the set of words over $\{a, b\}$ of **even length** whose 2nd, 4th, 6th... letters are all $a$.

Examples: $\varepsilon$, $aa$, $baaa$, $babaaa$. Counter-examples: $ab$ (2nd letter is $b$), $aab$ (odd length). This description was checked by script on every word up to length 10.

**Positive closure $L_2^+$.** $L_2^+ = L_2.L_2^*$. Since $\varepsilon \in L_2$, the empty word is already in $L_2^+$, so $L_2^+ = L_2^*$.

**$\Sigma^*$** is the set of all words over $\{a, b, c\}$, of any length, $\varepsilon$ included. It is infinite.

</details>

### Exercice 3 : Propriétés des opérations
topics: [words-and-languages]

Soient $A$ un alphabet et $L$, $L_1$, $L_2$, $L_3$ quatre langages sur $A$. Parmi les propriétés suivantes, lesquelles sont vraies ? (Ici $+$ est l'union.)

1. $L + \emptyset = \emptyset + L = L$
2. $L_1 + L_2 = L_2 + L_1$
3. $(L_1 + L_2) + L_3 = L_1 + (L_2 + L_3)$
4. $L_1 . L_2 = L_2 . L_1$
5. $L + A^* = A^* + L = A^*$
6. $(L_1 . L_2) . L_3 = L_1 . (L_2 . L_3)$
7. $\{\varepsilon\} . L = L . \{\varepsilon\} = L$
8. $\emptyset . L = L . \emptyset = \emptyset$
9. $L_1 . (L_2 + L_3) = L_1 . L_2 + L_1 . L_3$

<details><summary>Solution</summary>

Only **4 is false**. All the others are true.

| # | True? | Reason |
| --- | --- | --- |
| 1 | yes | $\emptyset$ adds no word to a union: it is the neutral element of $+$ |
| 2 | yes | a union of sets does not depend on the order |
| 3 | yes | union is associative |
| 4 | **no** | product is not commutative. With $L_1 = \{a\}$ and $L_2 = \{b\}$: $L_1.L_2 = \{ab\}$ but $L_2.L_1 = \{ba\}$ |
| 5 | yes | every language on $A$ is a subset of $A^*$, so adding it to $A^*$ adds nothing |
| 6 | yes | product is associative, because gluing words is |
| 7 | yes | gluing $\varepsilon$ to a word changes nothing: $\{\varepsilon\}$ is the neutral element of the product |
| 8 | yes | $\emptyset$ has no word to glue, so no word comes out: $\emptyset$ is absorbing for the product |
| 9 | yes | a word $uv$ with $v \in L_2 + L_3$ has $v$ in $L_2$ or in $L_3$, so $uv$ is in $L_1.L_2$ or in $L_1.L_3$; and back |

Do not mix up 7 and 8. $\{\varepsilon\}$ holds one word, the empty word. $\emptyset$ holds no word at all.

</details>

### Exercice 4 : Démonstrations
topics: [words-and-languages]

Soient $A$ un alphabet et $L$, $L_1$, $L_2$, $L_3$ et $L_4$ cinq langages sur $A$. Montrer que :

1. si $L_1 \subseteq L_2$ et $L_3 \subseteq L_4$ alors $L_1.L_3 \subseteq L_2.L_4$
2. si $L_1 \subseteq L_2$ alors $L_1^* \subseteq L_2^*$
3. $(L^*)^* = L^*$
4. $L^+ = L L^* = L^* L$
5. $L.L^* + \varepsilon = L^*$

<details><summary>Solution</summary>

To prove $X \subseteq Y$, take any word of $X$ and show it is in $Y$. To prove $X = Y$, prove both inclusions.

**1.** Let $w \in L_1.L_3$. By definition of the product, $w = uv$ with $u \in L_1$ and $v \in L_3$.

- $u \in L_1$ and $L_1 \subseteq L_2$, so $u \in L_2$.
- $v \in L_3$ and $L_3 \subseteq L_4$, so $v \in L_4$.

So $w = uv$ with $u \in L_2$ and $v \in L_4$, which means $w \in L_2.L_4$.

**2.** First, $L_1^n \subseteq L_2^n$ for every $n$, by induction.

- $n = 0$: $L_1^0 = \{\varepsilon\} = L_2^0$.
- If $L_1^{n} \subseteq L_2^{n}$, then $L_1^{n+1} = L_1.L_1^{n} \subseteq L_2.L_2^{n} = L_2^{n+1}$, by question 1.

Now let $w \in L_1^*$. Then $w \in L_1^n$ for some $n$, so $w \in L_2^n \subseteq L_2^*$.

**3.** Two inclusions.

- $L^* \subseteq (L^*)^*$: any language $X$ is inside $X^*$ (take one block, $X^1 = X$). Apply it to $X = L^*$.
- $(L^*)^* \subseteq L^*$: let $w \in (L^*)^*$. Then $w = w_1 w_2 \dots w_k$ with each $w_i \in L^*$. Each $w_i$ is itself a product of words of $L$. Putting these pieces side by side, $w$ is a product of words of $L$, so $w \in L^*$. (If $k = 0$, $w = \varepsilon \in L^*$.)

**4.** Show $L^+ = L L^*$. The proof of $L^+ = L^* L$ is the same, cutting off the last word instead of the first.

- $L^+ \subseteq L L^*$: let $w \in L^+$. Then $w = u_1 u_2 \dots u_n$ with $n \ge 1$ and each $u_i \in L$. Write $w = u_1 . (u_2 \dots u_n)$. Here $u_1 \in L$ and $u_2 \dots u_n \in L^{n-1} \subseteq L^*$. So $w \in L L^*$.
- $L L^* \subseteq L^+$: let $w = uv$ with $u \in L$ and $v \in L^*$, so $v \in L^k$ for some $k \ge 0$. Then $w \in L^{k+1}$ with $k + 1 \ge 1$, so $w \in L^+$.

**5.** Here $\varepsilon$ means the language $\{\varepsilon\}$. By question 4, $L.L^* = L^+$. So

$$L.L^* + \{\varepsilon\} = L^+ \cup L^0 = (L^1 \cup L^2 \cup \dots) \cup L^0 = L^*.$$

</details>

### Exercice 5 : Ensembles de mots
topics: [words-and-languages]

On considère les ensembles de mots $E_1$ et $E_2$ définis sur l'alphabet $A = \{0, 1, 2\}$ comme suit :

- $E_1$ est l'ensemble des mots de longueur paire,
- $E_2$ est l'ensemble des mots comportant autant de 0 que de 1 et autant de 1 que de 2.

Définir de façon plus formelle ces deux ensembles et déterminer pour chacun d'eux si la concaténation est une loi interne et si le mot vide en est un élément.

<details><summary>Solution</summary>

**Formal definitions** (by comprehension):

$$E_1 = \{ w \in A^* \mid \exists k \in \mathbb{N},\ \lvert w\rvert = 2k \}$$

$$E_2 = \{ w \in A^* \mid \lvert w\rvert_0 = \lvert w\rvert_1 = \lvert w\rvert_2 \}$$

"Concatenation is closed on $E$" means: if $u \in E$ and $v \in E$, then $uv \in E$.

**$E_1$.** Lengths add up: $\lvert uv\rvert = \lvert u\rvert + \lvert v\rvert = 2k + 2k' = 2(k + k')$, which is even. So **concatenation is closed** on $E_1$. Also $\lvert\varepsilon\rvert = 0 = 2 \times 0$, so **$\varepsilon \in E_1$**.

**$E_2$.** Counts add up too: $\lvert uv\rvert_x = \lvert u\rvert_x + \lvert v\rvert_x$ for each letter $x$. If $u$ has $n$ of each letter and $v$ has $m$ of each, then $uv$ has $n + m$ of each. So **concatenation is closed** on $E_2$. And $\varepsilon$ has zero 0, zero 1 and zero 2, so **$\varepsilon \in E_2$**.

Example: $012 \in E_2$ and $210 \in E_2$, and $012210$ has two of each letter.

Do not confuse the two sets. $012$ is in $E_2$ but not in $E_1$, because its length 3 is odd.

</details>
