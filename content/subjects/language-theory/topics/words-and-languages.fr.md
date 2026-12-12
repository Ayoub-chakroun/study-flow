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

Avec $A = \{a, b\}$, $B = \{a, c\}$ et $\Omega = \{a, b, c\}$ : $A \cap B = \{a\}$, $A - B = \{b\}$, $\overline{A} = \{c\}$, $A \times B = \{(a,a), (a,c), (b,a), (b,c)\}$. L'**ensemble des parties** $2^A = \{\emptyset, \{a\}, \{b\}, \{a, b\}\}$ est l'ensemble de tous les sous-ensembles.

Cardinalité : $\text{card}(A \times B) = \text{card}(A) \cdot \text{card}(B)$ et $\text{card}(2^A) = 2^{\text{card}(A)}$. Les langages peuvent se définir des trois mêmes façons.

### Les mots

| Notion | Signification | Exemple, $w = abb$ |
| --- | --- | --- |
| Longueur $\lvert w\rvert$ | Nombre de symboles | 3 |
| $\lvert w\rvert_a$ | Nombre d'occurrences de $a$ | 1 |
| Concaténation $w w'$ | Mettre côte à côte | $abb \cdot a = abba$ |
| Puissance $w^n$ | $w$ répété $n$ fois, $w^0 = \varepsilon$ | $w^2 = abbabb$ |
| Miroir $w^R$ | Mot inversé | $bba$ |

Un mot $u$ est un **préfixe** de $w$ si $w = uv$, et un **suffixe** si $w = vu$. Un préfixe ou suffixe est **propre** si $v$ n'est pas vide. Un **palindrome** vérifie $w^R = w$.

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

### Erreurs fréquentes

- Confondre $\varepsilon$ (le mot vide) avec $\emptyset$ (aucun mot). $\{\varepsilon\}$ a un mot, $\emptyset$ n'en a aucun.
- Croire que $L_1 . L_2 = L_2 . L_1$. L'ordre compte.

## Learn (beginner)

### Pourquoi étudier les langages ?

Les compilateurs lisent ton programme. Ils doivent décider : ce texte est-il un programme valide ? Pour répondre, il faut une façon précise de décrire des ensembles de textes valides. C'est ce que nous donne la théorie des langages.

Elle ne s'intéresse qu'à la **forme** du texte. « if x then y » est valide à cause de sa forme, pas parce qu'il a un sens.

### L'alphabet : les symboles autorisés

Un **alphabet** est un ensemble fini de symboles. C'est comme les touches d'un clavier.

- Alphabet binaire : $\{0, 1\}$.
- Des lettres : $\{a, b, c\}$.
- Un alphabet de programmation peut même utiliser des mots entiers : $\{if, then, else, a, b\}$.

### Un mot : une rangée de symboles

Un **mot** est une rangée finie de symboles de l'alphabet. Avec $\{a,b,c\}$, les rangées $abbac$ et $ba$ sont des mots.

Il existe un mot spécial, le **mot vide** $\varepsilon$. Il n'a aucun symbole, comme une ligne vide.

$X^*$ est l'ensemble de tous les mots qu'on peut construire, y compris $\varepsilon$. Il est infini. $X^+$ est le même sans $\varepsilon$.

### Jouer avec les mots

- La **longueur** compte les symboles : $\lvert abbac\rvert = 5$, $\lvert \varepsilon\rvert = 0$.
- Les **occurrences** : $\lvert ababac\rvert_a = 3$.
- La **concaténation** colle deux mots : $10 \cdot 00 = 1000$. Mais $00 \cdot 10 = 0010$. L'ordre compte.
- La **puissance** : $(aba)^2 = abaaba$ et $w^0 = \varepsilon$.
- Le **miroir** : $(abbc)^R = cbba$. Un **palindrome** est égal à son miroir, comme $aba$.

Pour $w = babb$ :

| Type | Mots |
| --- | --- |
| Préfixes | b, ba, bab, babb |
| Suffixes | b, bb, abb, babb |
| Préfixes propres | b, ba, bab |
| Suffixes propres | b, bb, abb |

Un préfixe est le début du mot. Un suffixe est la fin. « Propre » veut dire : pas le mot entier.

### Un langage : un ensemble de mots

Un **langage** est simplement un ensemble de mots sur un alphabet. Il peut être petit ou infini.

- $\{aa, ab, ba, bb\}$ : tous les mots de longueur 2 sur $\{a,b\}$.
- $\{a^n \mid n > 0\}$ : $a, aa, aaa, \dots$
- $\emptyset$ : le langage vide, sans aucun mot.
- $\{\varepsilon\}$ : un langage avec exactement un mot, le mot vide. Ce n'est **pas** la même chose que $\emptyset$.

Pense à un langage comme à un club. L'alphabet donne les membres possibles. Le langage liste ceux qui sont vraiment dedans.

### Construire de nouveaux langages

Les langages sont des ensembles, donc on peut prendre des unions et des intersections. Deux nouveaux outils existent :

1. Le **produit** $L_1 . L_2$ : prendre un mot du premier et y coller un mot du second, de toutes les façons possibles.
2. L'**étoile de Kleene** $L^*$ : coller ensemble un nombre quelconque de mots de $L$, même zéro.

**Exemple corrigé.** $L_1 = \{00, 11, 01\}$, $L_2 = \{01, 10\}$.

1. Associer chaque mot de $L_1$ à chaque mot de $L_2$.
2. $00 . 01 = 0001$, $00 . 10 = 0010$, $11 . 01 = 1101$, etc.
3. $L_1 . L_2 = \{0001, 0010, 1101, 1110, 0101, 0110\}$.

<details><summary>Vérifie-toi : le produit de langages est-il commutatif ?</summary>

Non. Par exemple $\{a\}.\{b\} = \{ab\}$ mais $\{b\}.\{a\} = \{ba\}$.

</details>

### Erreurs des étudiants

- Confondre $\varepsilon$ et $\emptyset$.
- Oublier que la concaténation n'est pas commutative.
- Oublier que $L^*$ contient toujours $\varepsilon$.

### En une phrase

Un alphabet donne des symboles, un mot en est une rangée finie, et un langage est un ensemble de mots. Les langages se combinent par union, produit et étoile.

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
A: b, ba, bab (tous les préfixes sauf le mot entier).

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

   Préfixes : a, ab, abc. Suffixes : c, bc, abc. Miroir : $cba$.

   </details>
