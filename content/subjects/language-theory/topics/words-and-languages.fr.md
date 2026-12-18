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

Prenons $A = \{a, b\}$, $B = \{a, c\}$ et $\Omega = \{a, b, c\}$. Alors $A \cap B = \{a\}$, $A - B = \{b\}$ et $\overline{A} = \{c\}$. Aussi $A \times B = \{(a,a), (a,c), (b,a), (b,c)\}$. L'**ensemble des parties** $2^A = \{\emptyset, \{a\}, \{b\}, \{a, b\}\}$ est l'ensemble de tous les sous-ensembles.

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
A: b, ba, bab (tous les préfixes sauf le mot entier).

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

   Préfixes : a, ab, abc. Suffixes : c, bc, abc. Miroir : $cba$.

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
