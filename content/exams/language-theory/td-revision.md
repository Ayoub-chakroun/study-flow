---
id: tla-td-revision
subject: language-theory
type: past-exam
kind: td
year: 2025
session: Revision
duration_min: 60
lang: fr
source: ISIMM L2 Info, TD "Langages et Grammaires" (revision sheet with corrections)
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
