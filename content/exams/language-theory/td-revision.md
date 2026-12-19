---
id: tla-td-revision
subject: language-theory
type: past-exam
kind: td
year: 2025
session: Revision
duration_min: 60
lang: fr
source: ISIMM L2 Info, TD "Langages et Grammaires" (last year's revision sheet, from a student repository). Exercises 1 to 3 have a correction; exercise 4 had none, its solution was written for this app and checked by script.
---

## Terms

langage :: language
expression régulière :: regular expression
grammaire :: grammar
production :: production rule
axiome :: axiom (start symbol)
chaîne :: string, word
sous-chaîne :: substring
Déterminer :: determine, find
Construire :: build
mot vide :: empty word
longueur impaire :: odd length
contre-exemple :: counter-example
engendré :: generated
Vérifier :: check, show

### Exercice 1 : Langages décrits par des expressions régulières
topics: [regular-expressions, words-and-languages]

Déterminer le langage décrit par chacune des expressions régulières suivantes :

1. `a(a|b)*b`
2. `(a|b)*ab(a|b)*`
3. `(aa)*a`
4. `(a|b)*(c|d)*`
5. `aab(a|b)*(bb|aa)+`
6. `(a|ab)(c|bc)`

<details><summary>Solution</summary>

This sheet writes the union with $|$. The course writes it with $+$, so $a(a|b)^*b$ is $a(a+b)^*b$. In item 5, the $+$ after a bracket is not a union: $(bb|aa)^+$ means one or more blocks.

1. $L = \{ a\,w\,b \mid w \in \{a,b\}^* \}$. Words that start with a and end with b. Examples: ab, aab, abb. The minimum length is 2.
2. $L = \{ x\,ab\,y \mid x, y \in \{a,b\}^* \}$. All words over $\{a,b\}$ that contain ab as a substring.
3. $L = \{ a^{2k+1} \mid k \ge 0 \}$. Strings of a of odd length. It is the same as $a(aa)^*$.
4. $L = \{ xy \mid x \in \{a,b\}^*,\ y \in \{c,d\}^* \}$. Once a c or d appears, no a or b can follow. Examples: $\varepsilon$, aabccd. Counter-examples: cab, cac.
5. Words that start with the fixed prefix aab, then any word over $\{a,b\}$, then one or more blocks bb or aa. The ending part has even length. Example: aabbb (the end is bb).
6. The set is $\{ac, abc, abbc\}$. The product gives 4 combinations, but a·bc and ab·c are both abc, so there are only 3 different words.

</details>

### Exercice 2 : Type d'une grammaire
topics: [grammars]

On considère la grammaire $G = (N, T, P, S)$ avec $N = \{S\}$, $T = \{b, c\}$ et $P = \{ S \to bS \mid cc \}$.

1. Quel est le type de $G$ ?
2. Déterminer $L(G)$.

<details><summary>Solution</summary>

1. **Type 3 (regular).** $S \to bS$ has the form $A \to aB$. $S \to cc$ is a string of terminals only. Both are allowed in a right-regular grammar.
2. Each use of $S \to bS$ adds one b. The rule $S \to cc$ ends the word.

   Derivation: $S \Rightarrow bS \Rightarrow bbS \Rightarrow bbcc$.

   $L(G) = \{ b^n cc \mid n \ge 0 \}$. It contains cc, bcc, bbcc, bbbcc, and so on.

</details>

### Exercice 3 : Construire des grammaires
topics: [grammars]

Construire une grammaire pour chacun des langages suivants :

1. $L = \{ a b^n a \mid n \in \mathbb{N} \}$
2. $L = \{ 0^n 2^n \mid n \ge 0 \}$
3. $L = \{ 0^n 1^n \mid n \ge 0 \}$
4. $L = \{ a^n b^{2n} \mid n \ge 0 \}$

<details><summary>Solution</summary>

1. $S \to aBa$ and $B \to bB \mid \varepsilon$. $B$ makes $b^n$, and $S$ puts one a on each side. Example: $S \Rightarrow aBa \Rightarrow abBa \Rightarrow abba$.

   This language is regular. A type 3 grammar also works: $S \to aB$, $B \to bB \mid a$.
2. $S \to 0S2 \mid \varepsilon$. Each use of $0S2$ adds one 0 on the left and one 2 on the right. This is type 2.
3. $S \to 0S1 \mid \varepsilon$. It is the same idea with 1 instead of 2. This is type 2.
4. $S \to aSbb \mid \varepsilon$. Each step adds one a and two b. After $n$ steps the word is $a^n b^{2n}$. Example: $S \Rightarrow aSbb \Rightarrow aaSbbbb \Rightarrow aabbbb$. This is type 2.

</details>

### Exercice 4 : Type et langage de cinq grammaires
topics: [grammars]

Soient les grammaires $G_i = (\{S, A, B, R, T\}, \{a, b, c\}, P_i, S)$ ($i = 1, \dots, 5$), où :

1. $P_1$ : $S \to aA \mid bB$ ; $A \to a \mid ab$ ; $B \to b \mid cb$
2. $P_2$ : $S \to bA$ ; $A \to aA \mid \varepsilon$
3. $P_3$ : $S \to aSc \mid A$ ; $A \to bA \mid b$
4. $P_4$ : $S \to aSbS \mid \varepsilon$
5. $P_5$ : $S \to aRbc \mid abc$ ; $R \to aRTb \mid aTb$ ; $T \to bT \mid cc$

a) Pour chacune des grammaires $G_i$ ($i = 1, \dots, 5$), donner le type et le langage engendré.

b) Vérifier que $G_2$ n'est pas de type 1, mais que $L(G_2)$ est de type 1.

<details><summary>Solution</summary>

Last year's sheet gave no correction for this exercise. Every language below was checked by script on all words up to length 8 or more.

**The method.** For the type, test type 3, then 2, then 1, and name the rule that blocks the higher type. For the language, derive the shortest words, then write the general form.

**a)**

| Grammar | Type | $L(G_i)$ |
| --- | --- | --- |
| $G_1$ | 3 | $\{aa, aab, bb, bcb\}$ |
| $G_2$ | 3 | $ba^*$ |
| $G_3$ | 2 | $\{a^n b^m c^n \mid n \ge 0,\ m \ge 1\}$ |
| $G_4$ | 2 | well-bracketed words |
| $G_5$ | 2 | see below |

Details for each grammar:

- $G_1$: every rule is $A \to wB$ or $A \to w$, so it is right regular, type 3. It has no loop: $S \Rightarrow aA \Rightarrow aa$ or $aab$, and $S \Rightarrow bB \Rightarrow bb$ or $bcb$. A finite language, 4 words.
- $G_2$: $S \to bA$ and $A \to aA$ are $A \to wB$, and $A \to \varepsilon$ is $A \to w$ with $w = \varepsilon$. So it is type 3. $S \Rightarrow bA \Rightarrow baA \Rightarrow baaA \Rightarrow baa$. One b, then any number of a.
- $G_3$: one non-terminal on each left side, but in $S \to aSc$ the $S$ sits in the middle, so type 2. Each $S \to aSc$ adds one a on the left and one c on the right. Then $A$ makes at least one b. Examples: $b$, $abc$, $aabbbcc$. Counter-example: $ac$ (no b).
- $G_4$: type 2 for the same reason, $S$ sits in the middle of $aSbS$. $S \Rightarrow aSbS \Rightarrow abS \Rightarrow abaSbS \Rightarrow ababS \Rightarrow abab$. Each a is closed later by its own b, like brackets: $\varepsilon$, ab, aabb, abab, aababb... Every word has as many a as b, and no prefix has more b than a. So $abba$ is refused: its prefix $abb$ has more b than a.
- $G_5$ as printed: every left side is one non-terminal, and $S \to aRbc$ is not regular, so type 2. $R \to aRTb$ repeats, then $R \to aTb$ stops, so $R \Rightarrow^* a^n (Tb)^n$ with $n \ge 1$. $T \to bT \mid cc$ gives $T \Rightarrow^* b^j cc$. So
  $$L(G_5) = \{abc\} \cup \{a^{n+1}\,(b^{j_1}ccb)(b^{j_2}ccb)\cdots(b^{j_n}ccb)\,bc \mid n \ge 1,\ j_i \ge 0\}$$
  Shortest words: $abc$, then $S \Rightarrow aRbc \Rightarrow aaTbbc \Rightarrow aaccbbc$.

**Watch out: $P_5$ looks like a copy of the course's type 1 example with two rules changed.** Chapter 5 writes the type 1 grammar $S \to \varepsilon \mid aRbc \mid abc$, $R \to aRTb \mid aTb$, $Tb \to bT$, $Tc \to cc$. The sheet turned $Tb \to bT$ and $Tc \to cc$ into $T \to bT \mid cc$. With the course rules:

- the left sides $Tb$ and $Tc$ hold two symbols, so the grammar is not type 2;
- no rule shrinks ($Tb \to bT$ keeps 2 symbols, $Tc \to cc$ too), and only the axiom goes to $\varepsilon$, so it is **type 1**;
- $T$ moves right past each b, then turns into c when it meets a c: $S \Rightarrow aRbc \Rightarrow aaTbbc \Rightarrow aabTbc \Rightarrow aabbTc \Rightarrow aabbcc$;
- $L = \{a^n b^n c^n \mid n \ge 1\}$ (plus $\varepsilon$ with the rule $S \to \varepsilon$).

On the exam, solve the grammar exactly as it is printed. If it looks like the course example with a rule missing, say which reading you used.

**b) $G_2$ is not type 1, but $L(G_2)$ is.**

- **$G_2$ is not type 1.** A type 1 rule never shrinks, $|\alpha| \le |\beta|$, and only the axiom may go to $\varepsilon$. The rule $A \to \varepsilon$ goes from 1 symbol to 0, and $A$ is not the axiom. So $G_2$ breaks type 1.
- **$L(G_2)$ is type 1.** A language is type 1 when some type 1 grammar generates it. Remove the $\varepsilon$ rule by stopping one step earlier:
  $$G_2' : S \to bA \mid b,\quad A \to aA \mid a$$
  Every rule goes from 1 symbol to 1 or 2, so none shrinks: $G_2'$ is type 1. It generates the same words: $b$, $ba$, $baa$... so $L(G_2') = ba^* = L(G_2)$.

$G_2'$ is right regular too, so $L(G_2)$ is in fact type 3. The point of the question: $G_2$ is type 3 as a grammar but not type 1, because of the $\varepsilon$ rule on $A$. The inclusion type 3 $\subset$ type 1 always holds for **languages**. For grammars it needs this care with $\varepsilon$.

</details>
