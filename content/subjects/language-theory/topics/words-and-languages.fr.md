---
id: words-and-languages
title: Alphabets, mots et langages
lang: fr
---

## Learn

La théorie des langages étudie la **forme** du texte, pas son sens. On part de trois idées : alphabet, mot, langage.

- Un **alphabet** $X$ est un ensemble fini de symboles, comme $\{0,1\}$ ou $\{a,b,c\}$.
- Un **mot** sur $X$ est une suite finie de symboles de $X$. Le **mot vide** se note $\varepsilon$.
- $X^*$ est l'ensemble de tous les mots sur $X$, y compris $\varepsilon$. $X^+$ est le même sans $\varepsilon$.
- Un **langage** est un ensemble quelconque de mots sur $X$. Il peut être fini ou infini.

### Rappel de théorie des ensembles (début du chapitre 1)

Un **ensemble** est une collection d'objets sans répétition. Il y a trois façons d'en définir un :

| Façon | Idée | Exemple |
| --- | --- | --- |
| Extension | Lister chaque élément | $\{0, 1, 2, 3, 4\}$ |
| Compréhension | Donner une propriété | $\{n \in \mathbb{N} \mid n \% 2 = 0\}$ |
| Induction | Éléments de base plus une règle | $\mathbb{N} = \{0;\ x \in \mathbb{N} \Rightarrow x + 1 \in \mathbb{N}\}$ |

Prenons $A = \{a, b\}$, $B = \{a, c\}$ et $\Omega = \{a, b, c\}$. Alors $A \cup B = \{a, b, c\}$, $A \cap B = \{a\}$, $A - B = \{b\}$ et $\overline{A} = \{c\}$.

Aussi $A \times B = \{(a,a), (a,c), (b,a), (b,c)\}$. L'**ensemble des parties** $2^A = \{\emptyset, \{a\}, \{b\}, \{a, b\}\}$ est l'ensemble de tous les sous-ensembles.

Cardinalité : $\text{card}(A \times B) = \text{card}(A) \cdot \text{card}(B)$ et $\text{card}(2^A) = 2^{\text{card}(A)}$. Les langages peuvent se définir des trois mêmes façons.

### Les mots

| Notion | Signification | Exemple, $w = abb$ |
| --- | --- | --- |
| Longueur $\lvert w\rvert$ | Nombre de symboles | 3 |
| $\lvert w\rvert_a$ | Nombre d'occurrences de $a$ | 1 |
| Concaténation $w w'$ | Mettre côte à côte | $abb \cdot a = abba$ |
| Puissance $w^n$ | $w$ répété $n$ fois, $w^0 = \varepsilon$ | $w^2 = abbabb$ |
| Miroir $w^R$ | Mot inversé | $bba$ |

Un mot $u$ est un **préfixe** de $w$ si $w = uv$, et un **suffixe** si $w = vu$. Un préfixe ou suffixe est **propre** si $v$ n'est pas vide. Donc $\varepsilon$ et $w$ sont toujours des préfixes de $w$, et $\varepsilon$ en est un propre. Pour $babb$, les préfixes propres sont $\varepsilon$, $b$, $ba$, $bab$.

Un **palindrome** vérifie $w^R = w$.

### Opérations sur les langages

Un langage est un ensemble, donc l'union $L_1 \cup L_2$, l'intersection et le complémentaire s'appliquent. Les nouvelles opérations sont :

| Opération | Définition |
| --- | --- |
| Produit $L_1 . L_2$ | $\{uv \mid u \in L_1, v \in L_2\}$ |
| Puissance $L^n$ | $L^0 = \{\varepsilon\}$, $L^n = L . L^{n-1}$ |
| Fermeture positive $L^+$ | $L^1 \cup L^2 \cup \dots$ |
| Étoile de Kleene $L^*$ | $L^0 \cup L^+$ |

**Exemple corrigé.** Soit $L_1 = \{00, 11, 01\}$ et $L_2 = \{01, 10\}$.

1. $L_1 \cap L_2 = \{01\}$.
2. $L_1 . L_2 = \{0001, 0010, 1101, 1110, 0101, 0110\}$.

Le produit est associatif mais **pas commutatif**. Son élément neutre est $\{\varepsilon\}$ et son élément absorbant est $\emptyset$.

<details><summary>Vérifie-toi : combien de mots a X^2 si X a 3 symboles ?</summary>

Chacune des 2 positions a 3 choix, donc $3 \times 3 = 9$ mots.

</details>

### Identités utiles

| Identité | Pourquoi |
| --- | --- |
| $\emptyset . L = L . \emptyset = \emptyset$ | Aucun mot à coller à gauche ou à droite |
| $\{\varepsilon\} . L = L$ | Coller le mot vide ne change rien |
| $\emptyset^* = \{\varepsilon\}$ | $L^0 = \{\varepsilon\}$ est toujours dans l'étoile |
| $\{\varepsilon\}^* = \{\varepsilon\}$ | Coller des mots vides donne le mot vide |
| $L^+ = L . L^*$ | Au moins un mot de $L$, puis un nombre quelconque |
| $\varepsilon \in L^+$ ssi $\varepsilon \in L$ | On n'obtient $\varepsilon$ qu'en collant $\varepsilon$ |

### Exemple d'examen : produit, puissance et étoile

**Énoncé.** Soit $L = \{a, ab\}$ sur $X = \{a, b\}$. Calcule $L^2$, liste les mots de $L^*$ de longueur au plus 3, puis dis si $ba$ et $abb$ sont dans $L^*$.

1. $L^2 = L . L$. On colle chaque mot à chaque mot : $a.a = aa$, $a.ab = aab$, $ab.a = aba$, $ab.ab = abab$. Donc $L^2 = \{aa, aab, aba, abab\}$.
2. $L^*$ jusqu'à la longueur 3. La longueur 0 donne $\varepsilon$. Puis $a$ et $ab$ viennent de $L$, $aa$ de $L^2$, et $aaa$, $aab$, $aba$ en collant un troisième bloc. La liste est $\varepsilon, a, aa, ab, aaa, aab, aba$.
3. $ba \notin L^*$. Chaque mot de $L$ commence par $a$, donc chaque mot non vide de $L^*$ commence par $a$.
4. $abb \notin L^*$. Chaque $b$ vient d'un bloc $ab$, donc un $b$ suit toujours un $a$. Le deuxième $b$ suit un $b$.

Pour prouver qu'un mot **est** dans $L^*$, découpe-le en blocs de $L$. Pour prouver qu'il **n'y est pas**, trouve une propriété que chaque bloc garde.

<details><summary>Vérifie-toi : combien de mots a {a, aa}^2 ?</summary>

Trois : $aa$, $aaa$ et $aaaa$. $a.aa$ et $aa.a$ donnent tous deux $aaa$, donc le compte n'est pas $2 \times 2$.

</details>

### Erreurs fréquentes

- Confondre $\varepsilon$ (le mot vide) avec $\emptyset$ (aucun mot). $\{\varepsilon\}$ a un mot, $\emptyset$ n'en a aucun.
- Croire que $L_1 . L_2 = L_2 . L_1$. L'ordre compte.
- Prendre $\text{card}(L_1 . L_2) = \text{card}(L_1) \times \text{card}(L_2)$ à chaque fois. Deux couples peuvent donner le même mot.
- Écrire $\emptyset^* = \emptyset$. En fait $\emptyset^* = \{\varepsilon\}$.

### En une phrase

Un alphabet donne des symboles, un mot en est une rangée finie, et un langage est un ensemble de mots. Les langages se combinent par union, produit et étoile.

## Learn (beginner)

### Ce que tu sauras faire

- Calculer l'union, l'intersection, la différence, le complémentaire, le produit et l'ensemble des parties de deux petits ensembles.
- Donner la longueur, les préfixes, les suffixes et le miroir d'un mot.
- Calculer le produit, la puissance et l'étoile de petits langages.
- Prouver qu'un mot est dans $L^*$, ou qu'il n'y est pas.

### Étape 1 : les ensembles

Un **ensemble** est une collection d'objets sans répétition, comme un sac d'autocollants tous différents. Si $x$ est dans l'ensemble $A$, on écrit $x \in A$. L'**ensemble vide** $\emptyset$ ne contient rien.

Il y a trois façons d'écrire un ensemble :

| Façon | Comment | Exemple |
| --- | --- | --- |
| Extension | Lister chaque élément | $\{0, 1, 2, 3, 4\}$ |
| Compréhension | Donner une propriété, $\{x \mid P(x)\}$ | $\{n \in \mathbb{N} \mid n \% 2 = 0\}$, les nombres pairs |
| Induction | Donner les premiers éléments et une règle qui en fabrique d'autres | $0 \in \mathbb{N}$, et si $x \in \mathbb{N}$ alors $x + 1 \in \mathbb{N}$ |

La barre $\mid$ se lit « tel que ». Donc $\{n \in \mathbb{N} \mid n \% 2 = 0\}$ se lit « les nombres $n$ tels que $n$ divisé par 2 donne un reste 0 ».

<details><summary>Essaie : écris l'ensemble {0, 2, 4, 6, ...} par compréhension.</summary>

$\{n \in \mathbb{N} \mid n \% 2 = 0\}$. Lister chaque élément est impossible ici, car l'ensemble est infini. Une propriété les décrit tous d'un coup.

</details>

### Étape 2 : les opérations sur les ensembles

Prends $A = \{a, b\}$ et $B = \{a, c\}$, dans l'**univers** $\Omega = \{a, b, c\}$, l'ensemble de tout ce dont on parle.

| Opération | Sens | Résultat |
| --- | --- | --- |
| Union $A \cup B$ | dans $A$ ou dans $B$ | $\{a, b, c\}$ |
| Intersection $A \cap B$ | dans $A$ et dans $B$ | $\{a\}$ |
| Différence $A - B$ | dans $A$ mais pas dans $B$ | $\{b\}$ |
| Complémentaire $\overline{A}$ | dans $\Omega$ mais pas dans $A$ | $\{c\}$ |
| Produit $A \times B$ | chaque couple (un de $A$, un de $B$) | $\{(a,a), (a,c), (b,a), (b,c)\}$ |
| Ensemble des parties $2^A$ | chaque sous-ensemble de $A$ | $\{\emptyset, \{a\}, \{b\}, \{a, b\}\}$ |

La **cardinalité** $\text{card}(A)$ est le nombre d'éléments. Deux règles découlent du tableau : $\text{card}(A \times B) = \text{card}(A) \cdot \text{card}(B)$, ici $2 \times 2 = 4$. Et $\text{card}(2^A) = 2^{\text{card}(A)}$, ici $2^2 = 4$, car chaque élément est dans un sous-ensemble ou pas.

<details><summary>Essaie : combien de sous-ensembles a {a, b, c} ? Liste-les.</summary>

$2^3 = 8$ : $\emptyset$, $\{a\}$, $\{b\}$, $\{c\}$, $\{a, b\}$, $\{a, c\}$, $\{b, c\}$, $\{a, b, c\}$. N'oublie ni $\emptyset$ ni l'ensemble entier.

</details>

### Étape 3 : l'alphabet et les mots

Un **alphabet** est un ensemble fini de symboles. C'est comme les touches d'un clavier : $\{0, 1\}$, ou $\{a, b, c\}$. Un symbole peut même être un mot entier, comme dans $\{if, then, else, a, b\}$.

Un **mot** est une rangée finie de symboles de l'alphabet. Avec $\{a, b, c\}$, $abbac$ et $ba$ sont des mots. Le **mot vide** $\varepsilon$ n'a aucun symbole, comme une ligne vide.

$X^*$ est l'ensemble de tous les mots sur l'alphabet $X$, y compris $\varepsilon$. Il est infini. $X^+$ est le même ensemble sans $\varepsilon$.

Compter les mots : sur un alphabet de $k$ symboles, chaque position d'un mot de longueur $n$ a $k$ choix. Il y a donc $k^n$ mots de longueur $n$.

<details><summary>Essaie : combien de mots de longueur 2 y a-t-il sur {a, b} ? Liste-les.</summary>

$2^2 = 4$ : $aa$, $ab$, $ba$, $bb$. La première position a 2 choix, la deuxième aussi.

</details>

### Étape 4 : mesurer et coller des mots

- La **longueur** $\lvert w\rvert$ compte les symboles : $\lvert abbac\rvert = 5$ et $\lvert \varepsilon\rvert = 0$.
- Les **occurrences** $\lvert w\rvert_a$ comptent un symbole : $\lvert ababac\rvert_a = 3$.
- La **concaténation** colle deux mots : $10 \cdot 00 = 1000$, mais $00 \cdot 10 = 0010$. L'ordre compte.
- La **puissance** répète un mot : $(aba)^2 = abaaba$, et $w^0 = \varepsilon$ pour tout $w$.
- Le **miroir** $w^R$ lit le mot à l'envers : $(abbc)^R = cbba$.

Un **palindrome** est un mot égal à son miroir, comme $aba$ ou $abba$.

<details><summary>Essaie : que valent |abba|, |abba|_b, (ab)^3 et le miroir de abba ?</summary>

$\lvert abba\rvert = 4$ et $\lvert abba\rvert_b = 2$. $(ab)^3 = ababab$. Le miroir de $abba$ est $abba$ lui-même, donc $abba$ est un palindrome.

</details>

### Étape 5 : préfixes et suffixes

Un **préfixe** de $w$ est un début de $w$ : $u$ est un préfixe si $w = uv$ pour un mot $v$. Un **suffixe** est une fin : $w = vu$. Le cours compte $\varepsilon$ et $w$ lui-même comme préfixes, car $v$ peut être $\varepsilon$ ou $w$.

Un préfixe est **propre** quand $v$ n'est pas vide : on enlève donc le mot entier. C'est pareil pour les suffixes. Pour $w = babb$ :

| Sorte | Mots |
| --- | --- |
| Préfixes | $\varepsilon$, b, ba, bab, babb |
| Préfixes propres | $\varepsilon$, b, ba, bab |
| Suffixes | $\varepsilon$, b, bb, abb, babb |
| Suffixes propres | $\varepsilon$, b, bb, abb |

Un mot de longueur $n$ a $n + 1$ préfixes : un pour chaque longueur de 0 à $n$. Ici $babb$ a 4 lettres et 5 préfixes.

<details><summary>Essaie : liste les préfixes de abc. Combien sont propres ?</summary>

$\varepsilon$, $a$, $ab$, $abc$ : quatre préfixes, car $\lvert abc\rvert = 3$. Trois sont propres : tous sauf $abc$.

</details>

### Étape 6 : un langage est un ensemble de mots

Un **langage** est un ensemble quelconque de mots sur un même alphabet. Il peut être fini ou infini.

- $\{aa, ab, ba, bb\}$ : tous les mots de longueur 2 sur $\{a, b\}$.
- $\{a^n \mid n > 0\}$ : $a$, $aa$, $aaa$, et ainsi de suite.
- $\emptyset$ : le langage vide, sans aucun mot.
- $\{\varepsilon\}$ : un langage avec exactement un mot, le mot vide. Ce n'est **pas** la même chose que $\emptyset$.

Vois un langage comme un club. L'alphabet donne les personnes qui pourraient entrer. Le langage dit qui est vraiment dedans.

<details><summary>Essaie : combien de mots ont les langages ∅ et {ε} ?</summary>

$\emptyset$ n'en a aucun. $\{\varepsilon\}$ en a un, le mot vide. Un sac vide et un sac qui contient une enveloppe vide sont différents.

</details>

### Étape 7 : construire de nouveaux langages

Les langages sont des ensembles, donc l'union, l'intersection et le complémentaire marchent comme à l'étape 2. Le cours écrit l'union avec $+$ : $L_1 + L_2 = L_1 \cup L_2$. Trois nouveaux outils collent des mots :

1. **Produit** $L_1 . L_2$ : coller un mot de $L_1$, puis un mot de $L_2$, de toutes les façons possibles.
2. **Puissance** $L^n$ : le produit de $n$ copies de $L$, avec $L^0 = \{\varepsilon\}$.
3. **Étoile** $L^*$ : coller un nombre quelconque de mots de $L$, même zéro. Donc $L^* = L^0 \cup L^1 \cup L^2 \cup \dots$ contient toujours $\varepsilon$. La **fermeture positive** $L^+$ commence à $L^1$.

**Exemple résolu.** $L_1 = \{00, 11, 01\}$ et $L_2 = \{01, 10\}$.

1. Associe chaque mot de $L_1$ à chaque mot de $L_2$ : 3 fois 2 donne 6 couples.
2. $00 . 01 = 0001$, $00 . 10 = 0010$, $11 . 01 = 1101$, $11 . 10 = 1110$, $01 . 01 = 0101$, $01 . 10 = 0110$.
3. Donc $L_1 . L_2 = \{0001, 0010, 1101, 1110, 0101, 0110\}$. Aussi $L_1 + L_2 = \{00, 11, 01, 10\}$ et $L_1 \cap L_2 = \{01\}$.

<details><summary>Essaie : le produit de langages est-il commutatif ?</summary>

Non. Par exemple $\{a\}.\{b\} = \{ab\}$ mais $\{b\}.\{a\} = \{ba\}$. Le mot de gauche vient toujours en premier.

</details>

### Méthode pour l'examen : calculer un produit, une puissance ou une étoile

1. Produit $L_1 . L_2$ : fais une grille, les mots de $L_1$ à gauche et les mots de $L_2$ en haut. Remplis chaque case avec le mot de gauche puis celui du haut.
2. Supprime les mots répétés. La réponse est un ensemble.
3. Puissance $L^2$ : le produit $L . L$. $L^3$ est $L^2 . L$.
4. Étoile $L^*$ : écris d'abord $\varepsilon$, puis les mots de $L$, puis $L^2$, et arrête-toi à la longueur demandée.

### Méthode pour l'examen : un mot est-il dans $L^*$ ?

1. Essaie de découper le mot en morceaux qui sont tous des mots de $L$. Si ça marche, écris le découpage, comme $ba \mid a$.
2. Si aucun découpage ne marche, trouve ce que chaque mot de $L$ garde, comme « commence par $a$ » ou « finit par $a$ ».
3. Montre que le mot casse cette règle. C'est ta preuve.

### Exercice type examen, résolu lentement

**Énoncé.** Sur $X = \{a, b\}$, soient $L_1 = \{a, ba\}$ et $L_2 = \{\varepsilon, a\}$.

1. Calcule $L_1 \cup L_2$ et $L_1 \cap L_2$.
2. Calcule $L_1 . L_2$ et $L_2 . L_1$. Sont-ils égaux ?
3. Calcule $L_1^2$.
4. Les mots $baa$, $aab$ et $bba$ sont-ils dans $L_1^*$ ?

**Question 1.** On réunit les deux listes : $L_1 \cup L_2 = \{\varepsilon, a, ba\}$. Seul $a$ est dans les deux : $L_1 \cap L_2 = \{a\}$.

**Question 2.** Grille de $L_1 . L_2$ : $a.\varepsilon = a$, $a.a = aa$, $ba.\varepsilon = ba$, $ba.a = baa$. Donc $L_1 . L_2 = \{a, aa, ba, baa\}$.

Grille de $L_2 . L_1$ : $\varepsilon.a = a$, $\varepsilon.ba = ba$, $a.a = aa$, $a.ba = aba$. Donc $L_2 . L_1 = \{a, aa, ba, aba\}$.

Ils ne sont pas égaux : $baa$ est dans le premier, $aba$ dans le second. Le produit n'est pas commutatif.

**Question 3.** $L_1^2 = L_1 . L_1$ : $a.a = aa$, $a.ba = aba$, $ba.a = baa$, $ba.ba = baba$. Donc $L_1^2 = \{aa, aba, baa, baba\}$.

**Question 4.**

- $baa$ : on le découpe en $ba \mid a$. Les deux morceaux sont dans $L_1$, donc oui.
- $aab$ : les deux mots de $L_1$ finissent par $a$, donc chaque mot non vide de $L_1^*$ finit par $a$. $aab$ finit par $b$, donc non.
- $bba$ : dans $L_1$, chaque $b$ est suivi directement d'un $a$. Ici le premier $b$ est suivi d'un $b$, donc non.

```steps
step: $baa$ : un morceau de $L_1$ doit commencer le mot. $ba$ convient, donc on le coupe.

| Mot | Morceaux trouvés | Reste à couper |
| --- | --- | --- |
| $baa$ | <mark>$ba$</mark> | $a$ |

step: Le reste, $a$, est aussi dans $L_1$. Il ne reste rien, donc $baa \in L_1^*$.

| Mot | Morceaux trouvés | Reste à couper |
| --- | --- | --- |
| $baa$ | $ba \mid$ <mark>$a$</mark> | $\varepsilon$ |

step: $bba$ : un morceau qui commence par $b$ ne peut être que $ba$, mais la deuxième lettre est $b$. Aucun morceau ne convient, donc $bba \notin L_1^*$.

| Mot | Morceaux trouvés | Reste à couper |
| --- | --- | --- |
| $bba$ | aucun ne convient <mark>$bb$</mark> | $bba$ |
```

### À retenir

- Un langage est un ensemble : pas de répétition, l'ordre de la liste ne compte pas.
- $L_1 . L_2$ colle le mot de gauche puis celui de droite. Les inverser peut changer le résultat.
- $L^*$ contient toujours $\varepsilon$, même si $L$ ne le contient pas.
- $\emptyset^* = \{\varepsilon\}$, mais $\emptyset . L = \emptyset$.
- Pour montrer qu'un mot est dans $L^*$, donne le découpage. Pour montrer qu'il n'y est pas, donne la règle qu'il casse.

## Key points

- Alphabet : ensemble fini de symboles. Mot : suite finie de symboles. $\varepsilon$ est le mot vide.
- $X^*$ est l'ensemble des mots sur $X$. $X^+$ est $X^*$ sans $\varepsilon$.
- $\lvert w\rvert$ est la longueur. $w^n$ est la répétition. $w^R$ est le miroir. Un palindrome vérifie $w^R = w$.
- Un langage est un ensemble de mots. $\emptyset \neq \{\varepsilon\}$.
- Le produit $L_1 . L_2$ est associatif, pas commutatif, de neutre $\{\varepsilon\}$ et d'absorbant $\emptyset$.
- $L^* = \{\varepsilon\} \cup L \cup L.L \cup \dots$ et $L^+$ est le même sans $\varepsilon$.

## Cards

Q: Trois façons de définir un ensemble (ou un langage) ?
A: En extension (liste), en compréhension (propriété), par induction (éléments de base plus règles).

Q: $\text{card}(2^A)$ quand $A$ a 3 éléments ?
A: $2^3 = 8$ sous-ensembles.

Q: Qu'est-ce qu'un alphabet ?
A: Un ensemble fini de symboles.

Q: Qu'est-ce que le mot vide ?
A: $\varepsilon$, le mot sans aucun symbole. $\lvert\varepsilon\rvert = 0$.

Q: $X^*$ ou $X^+$ ?
A: $X^*$ est l'ensemble des mots y compris $\varepsilon$. $X^+$ est l'ensemble des mots sauf $\varepsilon$.

Q: Qu'est-ce qu'un langage ?
A: Un ensemble quelconque de mots sur un alphabet, fini ou infini.

Q: Miroir de $abbc$ ?
A: $cbba$

Q: Le produit de langages est-il commutatif ?
A: Non. Il est associatif, d'élément neutre $\{\varepsilon\}$ et d'élément absorbant $\emptyset$.

Q: Étoile de Kleene de $L$ ?
A: $L^* = L^0 \cup L^1 \cup L^2 \cup \dots$ avec $L^0 = \{\varepsilon\}$.

Q: $\emptyset$ ou $\{\varepsilon\}$ ?
A: $\emptyset$ n'a aucun mot. $\{\varepsilon\}$ a exactement un mot, le mot vide.

Q: Préfixes propres de $babb$ ?
A: $\varepsilon$, b, ba, bab (tous les préfixes sauf le mot entier ; le cours compte $\varepsilon$).

Q: Que vaut $\emptyset^*$ ?
A: $\{\varepsilon\}$, car $L^0 = \{\varepsilon\}$ est toujours dans l'étoile.

Q: $L^+$ écrit avec $L^*$ ? Quand a-t-on $\varepsilon \in L^+$ ?
A: $L^+ = L . L^*$. $\varepsilon \in L^+$ seulement si $\varepsilon \in L$.

Q: Combien de mots a $\{a, aa\}^2$ ?
A: Trois : $aa$, $aaa$, $aaaa$. Deux couples différents donnent $aaa$.

Q: $ba$ est-il dans $\{a, ab\}^*$ ?
A: Non. Chaque mot de $\{a, ab\}$ commence par $a$, donc chaque mot non vide de l'étoile aussi.

Q: Palindromes de longueur 3 sur $\{a, b\}$ ?
A: $aaa$, $aba$, $bab$, $bbb$.

## Quiz

### Que vaut $\lvert ababac\rvert_a$ ?
- [ ] 6
- [x] 3
- [ ] 2
> Le mot contient trois a.

### Quel langage a exactement un mot ?
- [ ] $\emptyset$
- [x] $\{\varepsilon\}$
- [ ] $X^*$
> $\{\varepsilon\}$ ne contient que le mot vide. $\emptyset$ n'en a aucun, $X^*$ en a une infinité.

### $\{a\}.\{b\}$ et $\{b\}.\{a\}$ montrent que le produit est :
- [ ] Commutatif
- [x] Non commutatif
- [ ] Non défini
> L'un donne $ab$, l'autre $ba$.

### Lequel est un suffixe propre de $babb$ ?
- [ ] $babb$
- [x] $abb$
- [ ] $ba$
> Un suffixe propre est un suffixe autre que le mot entier. $ba$ est un préfixe.

## Practice

1. Soit $L_1 = \{00, 11, 01\}$ et $L_2 = \{01, 10\}$. Calcule $L_1 \cup L_2$ et $L_1 \cap L_2$.
   <details><summary>Solution</summary>

   $L_1 \cup L_2 = \{00, 11, 01, 10\}$ et $L_1 \cap L_2 = \{01\}$.

   </details>
2. Trouve les préfixes, suffixes et le miroir de $w = abc$.
   <details><summary>Solution</summary>

   Préfixes : $\varepsilon$, a, ab, abc. Suffixes : $\varepsilon$, c, bc, abc. Miroir : $cba$.

   Un mot de longueur 3 a 4 préfixes. N'oublie ni $\varepsilon$ ni le mot lui-même.

   </details>
3. Soit $L = \{a, bb\}$. Liste les mots de $L^*$ de longueur au plus 4.
   <details><summary>Solution</summary>

   Longueur 0 : $\varepsilon$. Longueur 1 : $a$. Longueur 2 : $aa$, $bb$. Longueur 3 : $aaa$, $abb$, $bba$. Longueur 4 : $aaaa$, $aabb$, $abba$, $bbaa$, $bbbb$.

   Vérification : dans chaque mot, les $b$ vont par deux, car $bb$ est le seul bloc qui contient un $b$.

   </details>
4. Sur $X = \{a, b\}$, combien de mots ont exactement la longueur 3 ? Combien ont une longueur au plus 2 ?
   <details><summary>Solution</summary>

   Longueur 3 : chacune des 3 positions a 2 choix, donc $2^3 = 8$ mots.

   Longueur au plus 2 : $1 + 2 + 4 = 7$ mots, à savoir $\varepsilon$, $a$, $b$, $aa$, $ab$, $ba$, $bb$.

   </details>
5. Soient $L_1 = \{a, b\}$, $L_2 = \{ab\}$ et $L_3 = \{\varepsilon, b\}$. Calcule $(L_1 \cup L_2) . L_3$ et $L_3 . (L_1 \cup L_2)$.
   <details><summary>Solution</summary>

   $L_1 \cup L_2 = \{a, b, ab\}$.

   $(L_1 \cup L_2) . L_3 = \{a, b, ab, ab, bb, abb\} = \{a, b, ab, bb, abb\}$. Le mot $ab$ apparaît deux fois dans la grille mais une seule fois dans l'ensemble.

   $L_3 . (L_1 \cup L_2) = \{a, b, ab, ba, bb, bab\}$.

   Les deux résultats diffèrent ($ba$, $bab$ contre $abb$), donc l'ordre du produit compte.

   </details>
6. Écris par compréhension le langage des mots sur $\{a, b\}$ qui ont autant de $a$ que de $b$. Donne quatre de ses mots.
   <details><summary>Solution</summary>

   $L = \{w \in \{a, b\}^* \mid \lvert w\rvert_a = \lvert w\rvert_b\}$.

   Quatre mots : $\varepsilon$, $ab$, $ba$, $aabb$. Note que $\varepsilon$ appartient à $L$ : il a zéro $a$ et zéro $b$.

   </details>
7. (Diapos du chapitre 2, exercice 4.) Prends trois alphabets. $\Sigma_1 = \{a, b, \dots, z\}$. $\Sigma_2 = \{no, tu, me, ta, ne, lo, am\}$. $\Sigma_3 = \{coop, op, opera, ion, creat\}$. Un symbole peut faire plusieurs lettres. Les mots sont $w_1 = ali$, $w_2 = bali$, $w_3 = creation$, $w_4 = taam$, $w_5 = cooperation$, $w_6 = operation$.
   (a) Sur quels alphabets chaque mot est-il défini ? (b) Donne la longueur de chaque mot. (c) Que faut-il ajouter à $\Sigma_3$ pour que $w_5$ et $w_6$ soient définis ? (d) Montre que $ali$ est un suffixe de $w_2$ sur $\Sigma_1$. (e) Montre que $ta$ est un préfixe de $w_4$ sur $\Sigma_1$ et sur $\Sigma_2$.
   <details><summary>Solution</summary>

   (a) Chaque mot s'écrit avec des lettres, donc les six sont définis sur $\Sigma_1$. Un mot est défini sur $\Sigma_2$ ou $\Sigma_3$ seulement s'il se découpe en symboles de cet alphabet.

   - $w_4 = ta \cdot am$, donc $w_4$ est aussi défini sur $\Sigma_2$. Les autres non : $ali$, $bali$ et les autres ne commencent par aucun symbole de $\Sigma_2$.
   - $w_3 = creat \cdot ion$, donc $w_3$ est aussi défini sur $\Sigma_3$.
   - $w_5$ et $w_6$ ne sont pas définis sur $\Sigma_3$. Après $coop$ ou $op$, le reste $eration$ ne commence par aucun symbole. Après $opera$, le reste $tion$ non plus.

   (b) La longueur compte les symboles, donc elle dépend de l'alphabet.

   | Mot | Sur $\Sigma_1$ | Autre alphabet |
   | --- | --- | --- |
   | $ali$ | 3 | aucun |
   | $bali$ | 4 | aucun |
   | $creation$ | 8 | 2 sur $\Sigma_3$ |
   | $taam$ | 4 | 2 sur $\Sigma_2$ |
   | $cooperation$ | 11 | aucun |
   | $operation$ | 9 | aucun |

   (c) Ajoute le symbole $erat$. Alors $w_5 = coop \cdot erat \cdot ion$ et $w_6 = op \cdot erat \cdot ion$, tous deux de longueur 3. D'autres réponses marchent aussi, comme ajouter $co$ et $tion$.

   (d) $w_2 = b \cdot ali$ et $b \in \Sigma_1^*$. Donc $ali$ est un suffixe de $w_2$. C'est même un suffixe propre, car $b$ n'est pas vide.

   (e) Sur $\Sigma_1$ : $taam = ta \cdot am$, avec $ta = t \cdot a$ deux lettres. Sur $\Sigma_2$ : $taam = ta \cdot am$, où $ta$ est un seul symbole. Dans les deux cas $ta$ commence $w_4$, donc c'est un préfixe.

   </details>
