---
id: grammars
title: Grammaires et hiérarchie de Chomsky
lang: fr
---

## Learn

Une **grammaire** est un ensemble de règles de réécriture qui engendre les mots d'un langage. On part d'un symbole spécial et on remplace des symboles jusqu'à ce qu'il ne reste que des lettres de l'alphabet.

### Définition formelle

Une grammaire est un quadruplet $G = (N, T, P, S)$ :

- $N$ : les symboles non terminaux (variables), un ensemble fini.
- $T$ : les symboles terminaux (l'alphabet), avec $N \cap T = \emptyset$.
- $P$ : les règles de production $\alpha \to \beta$ avec $\alpha \in (N \cup T)^+$ et $\beta \in (N \cup T)^*$.
- $S \in N$ : l'**axiome**, d'où part toute dérivation.

$w \Rightarrow w'$ (dérivation directe) signifie qu'une règle a été appliquée une fois. $w \Rightarrow^* w'$ signifie zéro fois ou plus. Le langage engendré est :

$$
L(G) = \{ w \in T^* \mid S \Rightarrow^* w \}
$$

**Exemple corrigé.** $G = (\{S\}, \{a,b\}, \{S \to aSb,\ S \to \varepsilon\}, S)$.

1. $S \Rightarrow \varepsilon$, donc $\varepsilon \in L(G)$.
2. $S \Rightarrow aSb \Rightarrow ab$.
3. $S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb$.

Donc $L(G) = \{a^n b^n \mid n \ge 0\}$. Une grammaire donne un langage, mais un langage peut avoir plusieurs grammaires. Deux grammaires sont **équivalentes** si elles engendrent le même langage.

Par exemple, $\{a^k b^2 \mid k \ge 1\}$ vient de $S \to aS \mid ABb$, $A \to Aa \mid a$, $B \to b$. Il vient aussi de $S \to aS \mid aA$, $A \to aA \mid bB$, $B \to b$.

### La hiérarchie de Chomsky

| Type | Nom | Forme des règles | Reconnu par |
| --- | --- | --- | --- |
| 0 | Sans restriction | $\alpha \to \beta$ | Machine de Turing |
| 1 | Contextuelle (monotone) | $\lvert\alpha\rvert \le \lvert\beta\rvert$ | Automate linéairement borné |
| 2 | Hors contexte (algébrique) | $A \to \beta$, $A \in N$ | Automate à pile |
| 3 | Régulière | $A \to wB$ ou $A \to w$ (à droite), ou $A \to Bw$ ou $A \to w$ (à gauche) | Automate fini |

La dernière colonne n'est pas dans les diapos de cette année. Le cours n'étudie que les automates finis, les machines du type 3.

Chaque type est inclus dans celui du dessous : le type 3 est dans le type 2, qui est dans le type 1, qui est dans le type 0. Dans chaque type, la partie gauche d'une règle contient au moins un non-terminal. Le type 1 admet une exception à « ne jamais raccourcir » : la règle $S \to \varepsilon$ sur l'axiome.

<figure class="fig">
<svg viewBox="0 0 340 314" role="img" aria-label="Les quatre types de grammaires de la hiérarchie de Chomsky">
<rect class="f-a" x="50" y="4" width="240" height="35" rx="6"/>
<text class="" x="170" y="27.1">Type 0 : n'importe quoi</text>
<path class="f-line" d="M170.0,39.0 L170.0,60.0"/>
<polygon class="f-head" points="170.0,69.0 164.0,58.0 176.0,58.0"/>
<rect class="f-a" x="50" y="69" width="240" height="54" rx="6"/>
<text class="" x="170" y="92.1">Type 1 : les règles ne</text>
<text class="" x="170" y="111.1">raccourcissent jamais</text>
<path class="f-line" d="M170.0,123.0 L170.0,144.0"/>
<polygon class="f-head" points="170.0,153.0 164.0,142.0 176.0,142.0"/>
<rect class="f-a" x="50" y="153" width="240" height="73" rx="6"/>
<text class="" x="170" y="176.1">Type 2 : le membre</text>
<text class="" x="170" y="195.1">gauche est une seule</text>
<text class="" x="170" y="214.1">variable</text>
<path class="f-line" d="M170.0,226.0 L170.0,247.0"/>
<polygon class="f-head" points="170.0,256.0 164.0,245.0 176.0,245.0"/>
<rect class="f-a" x="50" y="256" width="240" height="54" rx="6"/>
<text class="" x="170" y="279.1">Type 3 : régulière, une</text>
<text class="" x="170" y="298.1">variable à une extrémité</text>
</svg>
</figure>

<p class="caption">Chaque boîte ajoute une restriction. Le type 3 est le plus simple et le plus facile à reconnaître.</p>

**De quel type est une grammaire ?** Le cours garde le type **le plus élevé** dont toutes les règles respectent la forme : essaie d'abord le type 3, puis 2, puis 1, puis 0. Pour un **langage**, on cherche une grammaire de type 3. S'il n'en existe pas, on essaie le type 2, puis le type 1, puis le type 0.

Exemples :

- $S \to aSb \mid \varepsilon$ est de type 2 (pas de type 3, car la variable est au milieu).
- $S \to 0S0 \mid 1S1 \mid 0 \mid 1 \mid \varepsilon$ engendre les palindromes, type 2.
- $S \to bS \mid cc$ est une grammaire régulière à droite, type 3. Son langage est $\{b^n cc \mid n \ge 0\}$.

<details><summary>Vérifie-toi : donne une grammaire pour {a b^n a | n ≥ 0}</summary>

$S \to aBa$, $B \to bB \mid \varepsilon$. La variable $B$ construit $b^n$, et $S$ l'entoure de deux a.

</details>

### Un mot est-il dans L(G) ? Écris une dérivation

Pour montrer qu'un mot $w$ est dans $L(G)$, donne une **dérivation** : une chaîne de $S$ jusqu'à $w$, une règle par étape. La dérivation est la preuve, donc écris chaque étape.

Quand une ligne contient plusieurs non-terminaux, réécris d'abord celui le plus à gauche. C'est une **dérivation à gauche**, la plus facile à vérifier.

Exemple : $S \to AB$, $A \to aA \mid a$, $B \to bB \mid b$. Pour $aabb$ :

$$
S \Rightarrow AB \Rightarrow aAB \Rightarrow aaB \Rightarrow aabB \Rightarrow aabb
$$

Les règles utilisées sont $S \to AB$, $A \to aA$, $A \to a$, $B \to bB$ et $B \to b$. La dernière ligne n'a plus de non-terminal, donc le mot est atteint.

### Arbres de dérivation

Pour une grammaire hors contexte (type 2), un **arbre de dérivation** (ou arbre syntaxique) dessine une dérivation sous forme d'arbre :

- la racine est l'axiome ;
- les nœuds internes sont des non-terminaux, et les feuilles des terminaux ou $\varepsilon$ ;
- les fils d'un nœud $X$ sont $Y_1 \dots Y_n$, de gauche à droite, quand la règle $X \to Y_1 \dots Y_n$ a été utilisée.

Lis les feuilles de gauche à droite : elles écrivent le mot. L'arbre oublie l'ordre dans lequel les règles ont été appliquées, et garde seulement quelle règle a réécrit quel symbole.

**Exemple du cours.** $T = \{a, b, 0, 1, +, *, (, )\}$, $N = \{E, I\}$, axiome $E$, et les règles $E \to I \mid E*E \mid E+E \mid (E)$ et $I \to a \mid b \mid Ia \mid Ib \mid I0 \mid I1$. Voici l'arbre de $a*(a+b00)$.

```graph
E0 as "E" at 2.1 0
E1 as "E" at 0 0.75
M1 as "*" at 0.7 0.75
E2 as "E" at 3.5 0.75
I1 as "I" at 0 1.5
P1 as "(" at 1.4 1.5
E3 as "E" at 3.5 1.5
P2 as ")" at 5.6 1.5
A1 as "a" at 0 2.25
E4 as "E" at 2.1 2.25
PL as "+" at 2.8 2.25
E5 as "E" at 4.2 2.25
I2 as "I" at 2.1 3
I3 as "I" at 4.2 3
A2 as "a" at 2.1 3.75
I4 as "I" at 3.85 3.75
Z1 as "0" at 4.9 3.75
I5 as "I" at 3.5 4.5
Z2 as "0" at 4.2 4.5
B1 as "b" at 3.5 5.25
E0 - E1
E0 - M1
E0 - E2
E1 - I1
I1 - A1
E2 - P1
E2 - E3
E2 - P2
E3 - E4
E3 - PL
E3 - E5
E4 - I2
I2 - A2
E5 - I3
I3 - I4
I3 - Z1
I4 - I5
I4 - Z2
I5 - B1
good A1 M1 P1 A2 PL B1 Z2 Z1 P2
```
<p class="caption">Les feuilles, en vert, se lisent $a * ( a + b 0 0 )$ de gauche à droite. La chaîne $I \to I0 \to I00 \to b00$ construit le nom $b00$.</p>

Le cours donne cette dérivation pour l'arbre :

$$
E \Rightarrow E*E \Rightarrow I*E \Rightarrow a*E \Rightarrow a*(E) \Rightarrow a*(E+E) \Rightarrow a*(I+E) \Rightarrow a*(a+E) \Rightarrow a*(a+I) \Rightarrow a*(a+I0) \Rightarrow a*(a+I00) \Rightarrow a*(a+b00)
$$

La diapositive écrit la deuxième ligne $1*E$. C'est $I*E$ : la règle $E \to I$ a été appliquée au $E$ de gauche.

### Dérivations à gauche et à droite

Quand une ligne a plusieurs non-terminaux, tu choisis lequel réécrire. Une **dérivation à gauche** réécrit toujours le non-terminal le plus à gauche. Une **dérivation à droite** réécrit toujours le plus à droite.

Exemple du cours, le mot $a*(b+a0)$ :

- À gauche : $E \Rightarrow E*E \Rightarrow I*E \Rightarrow a*E \Rightarrow a*(E) \Rightarrow a*(E+E) \Rightarrow a*(I+E) \Rightarrow a*(b+E) \Rightarrow a*(b+I) \Rightarrow a*(b+I0) \Rightarrow a*(b+a0)$.
- À droite : $E \Rightarrow E*E \Rightarrow E*(E) \Rightarrow E*(E+E) \Rightarrow E*(E+I) \Rightarrow E*(E+I0) \Rightarrow E*(E+a0) \Rightarrow E*(I+a0) \Rightarrow E*(b+a0) \Rightarrow I*(b+a0) \Rightarrow a*(b+a0)$.

Les deux dérivations utilisent les mêmes règles dans un ordre différent, donc elles donnent le **même arbre**. Quand chaque ligne n'a qu'un seul non-terminal, les dérivations à gauche et à droite sont identiques.

<details><summary>Vérifie : dans la dérivation à droite ci-dessus, pourquoi E*E devient E*(E) et pas I*E ?</summary>

Les deux $E$ peuvent être réécrits, et une dérivation à droite prend toujours le plus à droite. Le second $E$ est donc réécrit d'abord, par $E \to (E)$. Le $E$ de gauche attend la fin.

</details>

### Grammaires ambiguës

Une grammaire est **ambiguë** quand un mot a **deux arbres de dérivation différents**. Deux dérivations à gauche différentes du même mot le prouvent aussi.

Exercice 3 du cours : $S \to aSb \mid SS \mid \varepsilon$. Le mot $ab$ a deux arbres :

- $S \Rightarrow aSb \Rightarrow ab$ ;
- $S \Rightarrow SS \Rightarrow aSbS \Rightarrow abS \Rightarrow ab$.

```graph
R1 as "S" at 0.6 0
A1 as "a" at 0 1
S1 as "S" at 0.6 1
B1 as "b" at 1.2 1
N1 as "ε" at 0.6 2
R2 as "S" at 3.4 0
L2 as "S" at 2.7 1
Q2 as "S" at 4.1 1
A2 as "a" at 2.1 2
S2 as "S" at 2.7 2
B2 as "b" at 3.3 2
N2 as "ε" at 2.7 3
N3 as "ε" at 4.1 2
R1 - A1
R1 - S1
R1 - B1
S1 - N1
R2 - L2
R2 - Q2
L2 - A2
L2 - S2
L2 - B2
S2 - N2
Q2 - N3
good A1 B1 A2 B2
dim N1 N2 N3
note R1 arbre 1
note R2 arbre 2
```
<p class="caption">Deux arbres différents pour le même mot $ab$, donc la grammaire est ambiguë. Les feuilles $\varepsilon$ n'ajoutent rien au mot.</p>

Un seul mot avec deux arbres suffit. Pour prouver qu'une grammaire est ambiguë, donne le mot et dessine les deux arbres, ou écris les deux dérivations à gauche.

### Un mot est-il hors de L(G) ? Cherche ce que chaque règle conserve

Ne pas trouver de dérivation ne prouve rien : tu en as peut-être raté une. Pour prouver $w \notin L(G)$, trouve une propriété vraie pour $S$ et conservée par chaque règle. Alors tous les mots de $L(G)$ l'ont.

Les propriétés utiles sont un compte (« autant de $a$ que de $b$ »), une forme (« tous les $a$ avant tous les $b$ ») ou les extrémités (« la première lettre égale la dernière »). Si $w$ casse la propriété, aucune dérivation ne peut l'atteindre.

Exemple : dans $S \to aSb \mid ab$, chaque règle ajoute un $a$ et un $b$. Donc $aab$, avec deux $a$ et un $b$, n'est pas dans $L(G)$.

<details><summary>Vérifie-toi : avec S → aSbb | abb, aabbb est-il dans L(G) ?</summary>

Non. Chaque règle ajoute un $a$ et deux $b$, donc chaque mot a deux fois plus de $b$ que de $a$. Le mot $aabbb$ a 2 $a$ et 3 $b$.

</details>

### Décrire L(G)

L'examen demande souvent « décrire le langage engendré ». Suis quatre étapes :

1. Dérive les trois ou quatre plus petits mots.
2. Dis ce que chaque règle ajoute au mot.
3. Écris l'ensemble en notation ensembliste, avec ses conditions ($n \ge 0$ ou $n \ge 1$).
4. Vérifie la propriété dans les deux sens : chaque mot dérivé l'a, et chaque mot qui l'a peut être dérivé.

Exemple : $S \to aSbb \mid abb$ donne $abb$, $aabbbb$, $aaabbbbbb$. Chaque étape ajoute un $a$ et deux $b$, et le plus petit mot a déjà un $a$. Donc $L(G) = \{a^n b^{2n} \mid n \ge 1\}$.

### Type d'une grammaire, type d'un langage

Le **type d'une grammaire** est le plus grand type que toutes ses règles respectent. Vérifie chaque règle, car une seule règle suffit à faire monter la grammaire d'un type.

Le **type d'un langage** est le plus grand type d'une grammaire qui l'engendre. Une grammaire de type 2 peut donc engendrer un langage régulier.

Exemple : $S \to aBa$, $B \to bB \mid \varepsilon$ est de type 2, car $B$ est au milieu. Mais son langage $ab^*a$ est régulier : $S \to aB$, $B \to bB \mid a$ est de type 3.

Pour dire qu'un langage est de type 2 et **pas** de type 3, il faut une raison pour laquelle il n'est pas régulier. Utilise le lemme de l'étoile, ou dis que le langage demande de compter sans limite.

### Grammaires régulières à gauche et à droite

Le cours définit le type 3 en deux versions, avec $A, B \in N$ et $w \in T^*$ :

- **régulière à droite** : chaque règle est $A \to wB$ ou $A \to w$, donc le non-terminal est au bout à droite ;
- **régulière à gauche** : chaque règle est $A \to Bw$ ou $A \to w$, donc le non-terminal est au bout à gauche.

Une grammaire est régulière (type 3) si elle est régulière à gauche **ou** régulière à droite. Mélanger les deux côtés dans une même grammaire est interdit.

| Grammaire | Règles | Verdict |
| --- | --- | --- |
| $G_1$ | $S \to Sb \mid Ab$, $A \to Aa \mid a$ | régulière à gauche, type 3 |
| $G_2$ | $S \to aS \mid aA$, $A \to bA \mid b$ | régulière à droite, type 3 |
| $G_3$ | $S \to aS \mid aA$, $A \to Ab \mid b$ | pas régulière : $aS$ est à droite, $Ab$ à gauche |

$G_1$ et $G_2$ engendrent le même langage, $\{a^n b^m \mid n, m \ge 1\}$. $G_1$ construit ses mots de droite à gauche, et $G_2$ de gauche à droite. $G_3$ l'engendre aussi, mais elle n'est que de type 2.

<details><summary>Vérifie : S → aA, A → Ab | b est-elle régulière ?</summary>

Non. $S \to aA$ met le non-terminal à droite, et $A \to Ab$ le met à gauche. La grammaire n'est ni régulière à gauche ni régulière à droite, donc elle est de type 2.

</details>

### Le type 1 et le type 0 en pratique

Une règle de **type 1** (monotone) ne raccourcit jamais : $|\alpha| \le |\beta|$. Sa partie gauche peut contenir plusieurs symboles, comme $CB \to BC$. L'axiome seul peut quand même donner $\varepsilon$.

Une règle $A \to \varepsilon$ sur un autre non-terminal raccourcit, donc elle casse le type 1. D'où un piège : $S \to bA$, $A \to aA \mid \varepsilon$ est de type 3 par sa forme, mais pas de type 1. Son langage $ba^*$ reste de type 1, car $S \to bA \mid b$, $A \to aA \mid a$ l'engendre sans règle $\varepsilon$. L'inclusion type 3 $\subset$ type 1 est toujours vraie pour les langages. La série de révision de l'an dernier pose exactement cette question (exercice 4 b).

Une grammaire de **type 0** accepte n'importe quelle règle, tant que la partie gauche contient au moins un non-terminal. Une règle comme $AB \to A$, qui raccourcit le mot, rend la grammaire de type 0.

Le langage de type 1 classique est $\{a^n b^n c^n \mid n \ge 1\}$ : une grammaire de type 2 ne peut pas égaliser trois comptes. L'exercice 5 du cours, plus bas, dérive $aabbcc$ avec une telle grammaire.

### Construire une grammaire pour un langage

Deux modèles couvrent la plupart des questions d'examen :

- **Comptes égaux** ($a^n b^n$) : une seule règle ajoute les deux côtés à la fois, autour d'une variable au milieu.
- **Blocs indépendants** ($a^n b^m$) : une variable par bloc, enchaînées l'une après l'autre.

| Langage | Grammaire | Type |
| --- | --- | --- |
| $\{a^n b^n \mid n \ge 0\}$ | $S \to aSb \mid \varepsilon$ | 2 |
| $\{a^n b^{2n} \mid n \ge 0\}$ | $S \to aSbb \mid \varepsilon$ | 2 |
| $\{a^n b^m c^n \mid n, m \ge 0\}$ | $S \to aSc \mid B$, $B \to bB \mid \varepsilon$ | 2 |
| $\{a^n b^m \mid n, m \ge 1\}$ | $S \to aS \mid aA$, $A \to bA \mid b$ | 3 |
| Mots sur $\{a, b\}$ finissant par $b$ | $S \to aS \mid bS \mid b$ | 3 |

<details><summary>Vérifie-toi : donne une grammaire pour {0^n 1 0^n | n ≥ 0}.</summary>

$S \to 0S0 \mid 1$. Chaque étape ajoute un 0 de chaque côté, et la règle $S \to 1$ termine le mot. Elle est de type 2, car la variable est au milieu.

</details>

### Exemple résolu : une grammaire miroir

**Énoncé.** $G = (\{a, b, c\}, \{S\}, P, S)$ avec $P$ : $S \to aSa \mid bSb \mid c$.

1. Les mots $abcba$, $acb$, $bacab$ et $abcab$ sont-ils dans $L(G)$ ? Justifier.
2. Décrire $L(G)$.
3. Donner le type de $G$ et de $L(G)$.

**Étape 1 : $abcba$.** $S \Rightarrow aSa \Rightarrow abSba \Rightarrow abcba$. La dérivation atteint le mot, donc $abcba \in L(G)$.

**Étape 2 : $acb$.** Chaque règle met la même lettre aux deux bouts, ou bien c'est le seul $c$. Donc tout mot de plus d'une lettre commence et finit par la même lettre. Le mot $acb$ commence par $a$ et finit par $b$, donc $acb \notin L(G)$.

**Étape 3 : les deux autres.** $S \Rightarrow bSb \Rightarrow baSab \Rightarrow bacab$, donc $bacab \in L(G)$. Le mot $abcab$ commence par $a$ et finit par $b$, donc il est dehors, pour la même raison que $acb$.

**Étape 4 : décrire.** Les plus petits mots sont $c$, $aca$, $bcb$, $aacaa$, $abcba$. Il y a exactement un $c$, au milieu, et la moitié droite est la moitié gauche lue à l'envers. Avec $w^R$ le miroir de $w$ :

$$
L(G) = \{ w\,c\,w^R \mid w \in \{a, b\}^* \}
$$

**Étape 5 : les types.** Chaque règle a un seul non-terminal à gauche, donc $G$ est au moins de type 2. La règle $S \to aSa$ met $S$ au milieu, donc $G$ n'est pas de type 3. Le langage n'est pas régulier non plus : pompe $a^p c a^p$, et $y$ est dans le premier bloc de $a$. L'enlever casse le miroir, donc $L(G)$ est de type 2.

**Vérifie le résultat.** La liste de tous les mots que la grammaire produit, jusqu'à la longueur 7, donne exactement les mots $w c w^R$. Cela fait les 15 mots avec $|w| \le 3$, et rien d'autre.

### Exemple résolu : quatre grammaires, quatre types (exercice 5 du cours)

**Énoncé.** Classer ces grammaires en justifiant. Donner $L(G_1)$ et $L(G_2)$, et dériver $aabbcc$ avec $G_3$.

- $G_1$ : $S \to aS \mid aB$, $B \to bB \mid b$.
- $G_2$ : $S \to aSb \mid ab$.
- $G_3$ : $S \to aSBC \mid aBC$, $CB \to BC$, $aB \to ab$, $bB \to bb$, $bC \to bc$, $cC \to cc$.
- $G_4$ : $S \to AB$, $AB \to A$, $A \to a$.

**Étape 1 : $G_1$.** Chaque règle est $A \to wB$ ou $A \to w$, avec le non-terminal au bout à droite. Donc $G_1$ est régulière à droite, de **type 3**.

**Étape 2 : $G_2$.** Chaque partie gauche est un seul non-terminal, donc elle est au moins de type 2. La règle $S \to aSb$ met $S$ au milieu, donc elle n'est pas régulière. $G_2$ est de **type 2**.

**Étape 3 : $G_3$.** Certaines parties gauches ont deux symboles, comme $CB$, donc ce n'est pas du type 2. Aucune règle ne raccourcit : $CB \to BC$ garde 2 symboles, et les autres passent de 1 ou 2 symboles à au moins autant. Donc $G_3$ est de **type 1**.

**Étape 4 : $G_4$.** La règle $AB \to A$ passe de 2 symboles à 1, donc elle raccourcit et casse le type 1. $G_4$ est de **type 0**.

**Étape 5 : les langages.** Dans $G_1$, $S$ fait un ou plusieurs $a$, puis $B$ un ou plusieurs $b$ : $L(G_1) = \{a^n b^m \mid n, m \ge 1\}$. Dans $G_2$, chaque $aSb$ ajoute un $a$ et un $b$ autour du milieu : $L(G_2) = \{a^n b^n \mid n \ge 1\}$.

**Étape 6 : dériver $aabbcc$ avec $G_3$.**

$$
S \Rightarrow aSBC \Rightarrow aaBCBC \Rightarrow aaBBCC \Rightarrow aabBCC \Rightarrow aabbCC \Rightarrow aabbcC \Rightarrow aabbcc
$$

Les règles utilisées sont $S \to aSBC$, $S \to aBC$, $CB \to BC$, $aB \to ab$, $bB \to bb$, $bC \to bc$ et $cC \to cc$. La règle $CB \to BC$ range chaque $B$ avant chaque $C$. Ensuite chaque majuscule devient sa lettre, de gauche à droite.

**Vérifie le résultat.** La hiérarchie tient : type 3 $\subset$ type 2 $\subset$ type 1 $\subset$ type 0. Le cours demande aussi si un langage régulier peut avoir une grammaire de type 2. Oui : $S \to SS \mid a$ est de type 2 et engendre $a^+$, qui est régulier.

La diapo répond avec $S \to aS \mid a$. Cette grammaire est régulière à droite, donc de type 3, et ne montre pas l'idée. La règle $S \to SS$ n'est pas régulière, donc $S \to SS \mid a$ est un vrai exemple de type 2.

### Erreurs fréquentes

- Oublier que $S \to \varepsilon$ est une règle valide.
- Dire que $S \to aSb$ est régulière. La variable est au milieu, donc c'est du type 2.
- Conclure qu'un langage n'est pas régulier seulement parce que sa grammaire n'est pas de type 3. Une autre grammaire pourrait l'être.
- **Dire qu'un mot n'est pas dans L(G) parce qu'un essai a échoué.** Donne une raison valable pour toute dérivation : un compte ou une forme que chaque règle conserve.
- **Dire qu'une grammaire est ambiguë parce qu'un mot a une dérivation à gauche et une à droite.** Les deux peuvent dessiner le même arbre. L'ambiguïté demande deux arbres différents.
- **Mélanger des règles régulières à gauche et à droite.** Une grammaire de type 3 met le non-terminal du même côté dans chaque règle.
- **Confondre le type d'une grammaire et celui de son langage.** Une grammaire de type 2 peut engendrer un langage régulier.
- **Arrêter une dérivation trop tôt.** Un mot de $L(G)$ ne contient que des terminaux, donc la dernière ligne n'a plus de non-terminal.

### En une phrase

Une dérivation prouve qu'un mot est dans $L(G)$, et une propriété conservée par chaque règle prouve qu'il est dehors. Liste les plus petits mots pour décrire $L(G)$, et lis la forme des règles pour le type.

## Learn (beginner)

### Ce que tu sauras faire

- Montrer qu'un mot est dans $L(G)$ avec une dérivation.
- Montrer qu'un mot n'est pas dans $L(G)$, avec une raison.
- Décrire le langage engendré par une grammaire.
- Donner le type de Chomsky d'une grammaire et de son langage.
- Écrire des dérivations à gauche et à droite, dessiner l'arbre de dérivation, et montrer qu'une grammaire est ambiguë.
- Écrire une grammaire pour un langage comme $a^n b^n$.

### Étape 1 : des règles qui construisent des mots

Pense à la construction d'une phrase en français. Une phrase est un sujet, un verbe et un complément. Un sujet est un article et un nom. Une grammaire écrit cela sous forme de **règles** qui remplacent une chose par une autre.

```
Phrase     → Sujet Verbe Complément
Sujet      → Article Nom
Article    → le
Nom        → chien | chat
Verbe      → voit
```

Ligne par ligne : une phrase est faite de trois parties, un sujet de deux, et ainsi de suite. La barre $\mid$ veut dire « ou ». En partant de `Phrase` et en remplaçant encore et encore, on obtient « le chien voit le chat ».

En théorie des langages, les mots sont faits de lettres. Une grammaire a quatre parties, $G = (N, T, P, S)$ :

1. $N$, les **non-terminaux** : des noms de morceaux, écrits en majuscules. Ils ne restent jamais dans le mot final.
2. $T$, les **terminaux** : les vraies lettres, comme $a$ et $b$.
3. $P$, les **règles** : chacune dit « la partie gauche peut être remplacée par la partie droite ».
4. $S$, l'**axiome** : le symbole d'où part chaque mot.

<details><summary>Essaie : dans S → aSb | ε, que valent N et T ?</summary>

$N = \{S\}$, car $S$ est le seul nom en majuscule. $T = \{a, b\}$, les lettres qui restent dans les mots. $\varepsilon$ n'est pas une lettre : c'est le mot vide.

</details>

### Étape 2 : dériver un mot, une règle à la fois

Une **dérivation** applique une règle par étape. Le symbole $\Rightarrow$ veut dire « devient, par une règle ». Prends $S \to aSb \mid \varepsilon$ :

$$
S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb
$$

1. $S$ devient $aSb$, par la première règle.
2. Le nouveau $S$ devient encore $aSb$, donc la ligne est $aaSbb$.
3. Le dernier $S$ devient $\varepsilon$, il disparaît et il reste $aabb$.

Le mot n'a plus de majuscule, il est donc fini. Cette chaîne prouve que $aabb$ est dans $L(G)$. Quand une ligne a plusieurs majuscules, remplace d'abord celle le plus à gauche, pour que chaque étape soit facile à suivre.

<details><summary>Essaie : dérive aba avec S → aSa | b.</summary>

$S \Rightarrow aSa \Rightarrow aba$. D'abord $S \to aSa$, puis le $S$ du milieu devient $b$. Il ne reste plus de majuscule, donc le mot est atteint.

</details>

### Étape 3 : montrer qu'un mot n'est pas dans le langage

Essayer et échouer n'est pas une preuve. Cherche plutôt quelque chose que **chaque règle conserve**, comme un caissier qui ajoute toujours une pièce et un billet ensemble. Le nombre de pièces et de billets reste alors toujours égal.

Dans $S \to aSb \mid ab$, chaque règle ajoute un $a$ et un $b$. Donc chaque mot de $L(G)$ a autant de $a$ que de $b$. Le mot $aab$ a deux $a$ et un $b$, donc il n'est pas dans $L(G)$.

D'autres choses qu'une règle peut conserver : « tous les $a$ avant tous les $b$ », « la première et la dernière lettre sont égales », « le mot commence par $a$ ».

<details><summary>Essaie : avec S → aS | b, ba est-il dans L(G) ?</summary>

Non. Chaque règle ajoute un $a$ devant, ou termine avec un seul $b$. Donc chaque mot est des $a$ suivis d'exactement un $b$, à la fin. Le mot $ba$ finit par $a$.

</details>

### Étape 4 : décrire le langage

Pour trouver $L(G)$, liste les plus petits mots et cherche le modèle. Prends $S \to aSbb \mid abb$ :

1. $S \Rightarrow abb$.
2. $S \Rightarrow aSbb \Rightarrow aabbbb$.
3. Une étape de plus donne $aaabbbbbb$.

Chaque étape ajoute un $a$ et deux $b$, et il y a au moins un $a$. Donc $L(G) = \{a^n b^{2n} \mid n \ge 1\}$. Écris toujours la condition sur $n$ : ici $n \ge 1$, car $abb$ est le plus petit mot.

<details><summary>Essaie : décris le langage de S → bS | cc.</summary>

Les mots sont $cc$, $bcc$, $bbcc$, et ainsi de suite. Chaque $bS$ ajoute un $b$ devant, et $cc$ termine le mot. Donc $L(G) = \{b^n cc \mid n \ge 0\}$. Ici $n \ge 0$, car $cc$ seul est un mot.

</details>

### Étape 5 : les quatre types de Chomsky

Noam Chomsky a classé les grammaires selon la sévérité de leurs règles. Des règles plus strictes donnent des langages plus faciles à reconnaître.

| Type | Nom | À quoi ressemble chaque règle |
| --- | --- | --- |
| 3 | Régulière | Une majuscule à gauche. À droite : des lettres et au plus une majuscule, toujours à la fin (régulière à droite) ou toujours au début (régulière à gauche) |
| 2 | Hors contexte | Une majuscule à gauche, n'importe quoi à droite |
| 1 | Contextuelle | La partie gauche n'est jamais plus longue que la droite |
| 0 | Sans restriction | N'importe quoi |

```mermaid
flowchart TD
  A[Chaque règle a une seule majuscule à gauche ?] -- non --> B[Type 1 ou 0]
  A -- oui --> C[Chaque partie droite a au plus une majuscule, toujours au même bout ?]
  C -- oui --> D[Type 3, régulière]
  C -- non --> E[Type 2, hors contexte]
```

<p class="caption">Vérifie chaque règle, et que la majuscule est toujours du même côté. Une seule règle avec une majuscule au milieu suffit à rendre la grammaire de type 2.</p>

<details><summary>Essaie : de quel type est S → aSbb | ε ?</summary>

Type 2. La partie gauche est une seule majuscule, ce qui convient au type 2. Mais dans $aSbb$ la majuscule est au milieu, pas à la fin, donc ce n'est pas du type 3.

</details>

<details><summary>Essaie : S → bA, A → aA | ε est-elle de type 1 ?</summary>

Non, alors qu'elle est de type 3. Type 1 veut dire qu'aucune règle ne raccourcit, et seul l'axiome peut donner $\varepsilon$. $A \to \varepsilon$ passe de 1 symbole à 0 et $A$ n'est pas l'axiome. Son langage $ba^*$ reste de type 1 : $S \to bA \mid b$, $A \to aA \mid a$ fait les mêmes mots sans règle qui raccourcit.

</details>

### Étape 6 : le type d'une grammaire et le type d'un langage

Une grammaire reçoit le plus grand type que toutes ses règles respectent. Un langage peut avoir plusieurs grammaires. Son type est le plus grand parmi toutes.

Ainsi $S \to aBa$, $B \to bB \mid \varepsilon$ est une grammaire de type 2, car $B$ est au milieu. Son langage est $ab^*a$, et $S \to aB$, $B \to bB \mid a$ le produit aussi. Celle-ci est de type 3, donc le langage est régulier.

Quand un langage demande un compte qui peut grandir sans limite, comme « autant de $a$ que de $b$ », aucune grammaire de type 3 n'existe. Le langage est alors de type 2.

<details><summary>Essaie : {a^n b^n | n ≥ 0} est-il un langage régulier ?</summary>

Non. Il doit retenir combien de $a$ sont passés, sans limite. Le lemme de l'étoile le prouve. Sa grammaire $S \to aSb \mid \varepsilon$ est de type 2, donc le langage est de type 2.

</details>

### Étape 7 : écrire une grammaire pour un langage

Deux modèles couvrent la plupart des questions d'examen.

- **Deux comptes qui doivent être égaux**, comme $a^n b^n$ : une seule règle ajoute les deux à la fois, avec la majuscule au milieu. $S \to aSb \mid \varepsilon$.
- **Des blocs indépendants**, comme $a^n b^m$ : une majuscule par bloc, l'une après l'autre. $S \to aS \mid B$, $B \to bB \mid \varepsilon$.

Tu peux les mélanger. Pour $\{a^n b^m c^n\}$, les $a$ et les $c$ sont liés, et les $b$ sont libres au milieu : $S \to aSc \mid B$, $B \to bB \mid \varepsilon$.

<details><summary>Essaie : donne une grammaire pour {0^n 1 0^n | n ≥ 0}.</summary>

$S \to 0S0 \mid 1$. Les 0 de gauche et ceux de droite doivent être en même nombre, donc une seule règle ajoute les deux. Le seul 1 termine le mot au milieu.

</details>

### Étape 8 : dessiner l'arbre de dérivation

Une dérivation peut se dessiner comme un **arbre**, comme un arbre généalogique. L'axiome est en haut. Quand une règle réécrit un symbole, sa partie droite pend sous lui comme ses enfants, dans l'ordre de gauche à droite.

Prends $S \to aSb \mid SS \mid \varepsilon$ et la dérivation $S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb$ :

1. La racine est $S$. La règle $S \to aSb$ lui donne trois enfants : $a$, $S$, $b$.
2. Le $S$ du milieu reçoit trois enfants, encore par $S \to aSb$.
3. Le dernier $S$ reçoit un enfant, $\varepsilon$.

Lis les feuilles de gauche à droite en sautant les $\varepsilon$ : $a\,a\,b\,b$. Les feuilles écrivent toujours le mot.

<details><summary>Essaie : dans un arbre de dérivation, quels symboles peuvent être des feuilles, et lesquels sont à l'intérieur ?</summary>

Les feuilles sont des terminaux, comme $a$ et $b$, ou $\varepsilon$. Les nœuds intérieurs sont des non-terminaux, car chacun a été réécrit par une règle.

</details>

### Étape 9 : dérivations à gauche et à droite

Quand une ligne contient plusieurs majuscules, tu choisis laquelle réécrire. Deux habitudes ont un nom :

- **dérivation à gauche** : réécris toujours la majuscule la plus à gauche ;
- **dérivation à droite** : réécris toujours la majuscule la plus à droite.

Avec $S \to aSb \mid SS \mid \varepsilon$ et le mot $abab$ :

- à gauche : $S \Rightarrow SS \Rightarrow aSbS \Rightarrow abS \Rightarrow abaSb \Rightarrow abab$ ;
- à droite : $S \Rightarrow SS \Rightarrow SaSb \Rightarrow Sab \Rightarrow aSbab \Rightarrow abab$.

Dans celle à gauche, la ligne 3 réécrit le premier $S$ de $aSbS$. Dans celle à droite, la ligne 2 réécrit le second $S$ de $SS$. Les deux utilisent les mêmes règles sur les mêmes symboles, donc elles dessinent le **même arbre**.

<details><summary>Essaie : dans la ligne aSbS, quel S une dérivation à droite réécrit-elle ?</summary>

Le dernier, après le $b$. Une dérivation à droite prend toujours la majuscule la plus à droite.

</details>

### Étape 10 : grammaires ambiguës

Une grammaire est **ambiguë** quand un mot a **deux arbres différents**. C'est comme la phrase « la petite brise la glace » : deux lectures pour les mêmes mots.

Avec $S \to aSb \mid SS \mid \varepsilon$, le mot $ab$ a deux arbres. L'arbre 1 utilise $S \to aSb$ puis $S \to \varepsilon$. L'arbre 2 commence par $S \to SS$ : le premier $S$ fait $ab$, le second fait $\varepsilon$.

```graph
R1 as "S" at 0.6 0
A1 as "a" at 0 1
S1 as "S" at 0.6 1
B1 as "b" at 1.2 1
N1 as "ε" at 0.6 2
R2 as "S" at 3.4 0
L2 as "S" at 2.7 1
Q2 as "S" at 4.1 1
A2 as "a" at 2.1 2
S2 as "S" at 2.7 2
B2 as "b" at 3.3 2
N2 as "ε" at 2.7 3
N3 as "ε" at 4.1 2
R1 - A1
R1 - S1
R1 - B1
S1 - N1
R2 - L2
R2 - Q2
L2 - A2
L2 - S2
L2 - B2
S2 - N2
Q2 - N3
good A1 B1 A2 B2
dim N1 N2 N3
note R1 arbre 1
note R2 arbre 2
```
<p class="caption">Même mot $ab$, deux arbres différents : la grammaire est ambiguë.</p>

Une dérivation à gauche et une dérivation à droite du même arbre ne sont **pas** deux arbres. Pour prouver l'ambiguïté, il faut que les arbres eux-mêmes diffèrent, ou deux dérivations à gauche différentes.

<details><summary>Essaie : S → aS | b est-elle ambiguë ?</summary>

Non. Chaque ligne a au plus une majuscule, et depuis $S$ la lettre suivante du mot choisit la règle : $a$ veut dire $S \to aS$, $b$ veut dire $S \to b$. Chaque mot a donc un seul arbre.

</details>

### Méthode pour l'examen : le mot est-il dans L(G) ?

1. Compte les lettres du mot, et regarde sa première et sa dernière lettre.
2. Cherche ce que chaque règle conserve (un compte, un ordre, les extrémités).
3. Si le mot le casse : écris « pas dans $L(G)$ », et donne cette raison.
4. Sinon, dérive-le depuis $S$, une règle par ligne, la majuscule de gauche d'abord.
5. Arrête-toi quand il ne reste plus de majuscule, et vérifie que la ligne égale le mot.

### Méthode pour l'examen : décrire L(G)

1. Dérive les trois ou quatre plus petits mots.
2. Dis ce que chaque règle ajoute.
3. Écris l'ensemble, comme $\{a^n b^{2n} \mid n \ge 1\}$, ou dis-le en une phrase.
4. Vérifie que le plus petit mot respecte ta condition sur $n$.

### Méthode pour l'examen : donner le type

1. Grammaire : teste chaque règle contre le type 3, puis le type 2, puis le type 1.
2. Réponds avec le plus grand type que toutes les règles respectent, et cite la règle qui bloque le type au-dessus.
3. Langage : si une autre grammaire de type 3 existe, le langage est régulier.
4. Si le langage demande de compter sans limite, dis qu'il n'est pas régulier, donc de type 2.

### Méthode pour l'examen : construire une grammaire

1. Repère les lettres dont les comptes doivent être égaux. La même règle les ajoute.
2. Repère les blocs libres. Chacun a sa propre majuscule avec une règle qui boucle.
3. Ajoute la règle d'arrêt : $\varepsilon$, ou le plus petit mot.
4. Dérive deux petits mots pour vérifier.

### Méthode pour l'examen : arbre, dérivation à gauche, à droite, ambiguïté

1. À gauche : à chaque ligne, souligne la première majuscule et ne réécris qu'elle.
2. À droite : à chaque ligne, ne réécris que la dernière majuscule.
3. Arbre : mets l'axiome en haut. Sous chaque majuscule réécrite, accroche la partie droite de sa règle, dans l'ordre.
4. Vérifie : les feuilles, lues de gauche à droite sans les $\varepsilon$, écrivent le mot.
5. Ambiguïté : trouve un mot court, souvent le plus petit, avec deux arbres différents. Dessine les deux, ou écris deux dérivations à gauche différentes.

### Exercice type examen, résolu lentement

**Exercice (exercice 3 du cours).** $G$ : $S \to aSb \mid SS \mid \varepsilon$.

1. Donner $N$, $T$, l'axiome et $P$.
2. Écrire la dérivation à gauche de $aabbab$.
3. Écrire sa dérivation à droite.
4. Les mots $abab$, $aababb$ et $abbaba$ sont-ils dans $L(G)$ ?
5. Montrer que $G$ est ambiguë.
6. Donner son type.

**1. Les quatre parties.** $N = \{S\}$, la seule majuscule. $T = \{a, b\}$, les lettres. L'axiome est $S$. $P = \{S \to aSb,\ S \to SS,\ S \to \varepsilon\}$ : la barre $\mid$ a écrit trois règles sur une ligne.

**2. À gauche.** Le mot est $aabb$ suivi de $ab$, donc commence par $S \to SS$ : le premier $S$ fera $aabb$ et le second $ab$. Réécris toujours la première majuscule.

$$
S \Rightarrow SS \Rightarrow aSbS \Rightarrow aaSbbS \Rightarrow aabbS \Rightarrow aabbaSb \Rightarrow aabbab
$$

Les lignes 2 à 4 terminent le premier $S$ : $aSb$, puis $aaSbb$, puis $\varepsilon$. Ensuite seulement, le second $S$ devient $aSb$, puis $ab$.

**3. À droite.** Mêmes règles, mais réécris toujours la dernière majuscule.

$$
S \Rightarrow SS \Rightarrow SaSb \Rightarrow Sab \Rightarrow aSbab \Rightarrow aaSbbab \Rightarrow aabbab
$$

Ici le second $S$ est terminé d'abord, et le premier vient à la fin. Les deux dérivations dessinent le même arbre.

```graph
S0 as "S" at 2.4 0
S1 as "S" at 1 0.8
S2 as "S" at 3.8 0.8
A1 as "a" at 0 1.6
S3 as "S" at 1 1.6
B1 as "b" at 2 1.6
A2 as "a" at 0.4 2.4
S4 as "S" at 1 2.4
B2 as "b" at 1.6 2.4
N1 as "ε" at 1 3.2
A3 as "a" at 3.2 1.6
S5 as "S" at 3.8 1.6
B3 as "b" at 4.4 1.6
N2 as "ε" at 3.8 2.4
S0 - S1
S0 - S2
S1 - A1
S1 - S3
S1 - B1
S3 - A2
S3 - S4
S3 - B2
S4 - N1
S2 - A3
S2 - S5
S2 - B3
S5 - N2
good A1 A2 B2 B1 A3 B3
dim N1 N2
```
<p class="caption">L'arbre de $aabbab$. Les feuilles vertes, lues de gauche à droite, écrivent $a\,a\,b\,b\,a\,b$.</p>

**4. Trois mots.** Regarde ce que les règles conservent : $a$ et $b$ sont toujours ajoutés ensemble, le $a$ à gauche. Donc chaque mot a autant de $a$ que de $b$, et aucun **préfixe** (début du mot) n'a plus de $b$ que de $a$. Pense aux parenthèses : $a$ ouvre, $b$ ferme.

- $abab$ : oui, $S \Rightarrow SS$ et chaque $S$ fait $ab$.
- $aababb$ : oui. $S \Rightarrow aSb$, et le $S$ du milieu fait $abab$, comme ci-dessus.
- $abbaba$ : non. Son préfixe $abb$ a un $a$ et deux $b$, ce qu'aucune dérivation ne permet.

**5. Ambiguë.** Le mot $ab$ a deux arbres : $S \Rightarrow aSb \Rightarrow ab$, et $S \Rightarrow SS \Rightarrow aSbS \Rightarrow abS \Rightarrow ab$. Deux arbres différents pour un mot, donc $G$ est ambiguë.

**6. Type.** Chaque partie gauche est la seule majuscule $S$, donc $G$ est au moins de type 2. La règle $S \to aSb$ met $S$ au milieu, donc elle n'est pas régulière. $G$ est de **type 2**.

**Vérifie.** Les feuilles de l'arbre écrivent le mot. La réponse à la question 5 donne un mot et deux arbres, c'est toute la preuve.

### À retenir

- Dedans : écris une dérivation, une règle par ligne, jusqu'à ce qu'il ne reste plus de majuscule.
- Dehors : trouve un compte ou une forme que chaque règle conserve, et montre que le mot le casse.
- Décrire : liste les plus petits mots, puis écris l'ensemble avec sa condition sur $n$.
- Type 3 : une majuscule à gauche, et au plus une majuscule à la fin de la partie droite.
- Des comptes égaux comme $a^n b^n$ utilisent une règle qui ajoute les deux : $S \to aSb$.
- Ambiguë veut dire un mot avec deux arbres différents.

## Key points

- Une grammaire est $(N, T, P, S)$ : non-terminaux, terminaux, règles, axiome.
- $L(G) = \{w \in T^* \mid S \Rightarrow^* w\}$.
- Types de Chomsky : 0 sans restriction, 1 monotone, 2 hors contexte ($A \to \beta$), 3 régulière ($A \to wB$ ou $A \to w$).
- Le type 3 est inclus dans le type 2, puis 1, puis 0.
- Machines (hors diapos) : 3 automate fini, 2 automate à pile, 1 linéairement borné, 0 machine de Turing.
- Une grammaire a un seul langage, mais un langage peut avoir plusieurs grammaires.

## Cards

Q: Les quatre parties d'une grammaire ?
A: $(N, T, P, S)$ : non-terminaux, terminaux, règles de production, axiome.

Q: Langage engendré par une grammaire ?
A: $L(G) = \{w \in T^* \mid S \Rightarrow^* w\}$

Q: Langage de $S \to aSb \mid \varepsilon$ ?
A: $\{a^n b^n \mid n \ge 0\}$

Q: Forme des règles de type 2 (hors contexte) ?
A: $A \to \beta$ avec $A$ un seul non-terminal.

Q: Forme des règles de type 3 (régulière à droite) ?
A: $A \to wB$ ou $A \to w$, avec $w$ une suite de terminaux.

Q: Condition du type 1 ?
A: $\lvert\alpha\rvert \le \lvert\beta\rvert$ (les règles ne raccourcissent jamais la chaîne).

Q: Quelle machine reconnaît les langages de type 2 ?
A: Un automate à pile. C'est hors des diapos de cette année.

Q: Quelle machine reconnaît les langages de type 3 ?
A: Un automate fini.

Q: Deux grammaires de même langage sont-elles équivalentes ?
A: Oui, c'est la définition : $L(G) = L(G')$.

Q: Comment prouver qu'un mot est dans $L(G)$ ?
A: Donne une dérivation de $S$ jusqu'au mot, une règle par étape, jusqu'à ce qu'il ne reste plus de non-terminal.

Q: Comment prouver qu'un mot n'est pas dans $L(G)$ ?
A: Trouve une propriété vraie pour $S$ et conservée par chaque règle (un compte, un ordre, les lettres aux bouts), et montre que le mot la casse.

Q: Langage de $S \to aSa \mid bSb \mid c$ ?
A: $\{w\,c\,w^R \mid w \in \{a,b\}^*\}$ : un seul $c$ au milieu, et les deux moitiés sont des miroirs.

Q: Grammaire pour $\{a^n b^m c^n \mid n, m \ge 0\}$ ?
A: $S \to aSc \mid B$, $B \to bB \mid \varepsilon$.

Q: Type d'une grammaire et type de son langage ?
A: Grammaire : le plus grand type que toutes ses règles respectent. Langage : le plus grand type d'une grammaire qui l'engendre.

Q: Qu'est-ce qu'une dérivation à gauche ?
A: Une dérivation qui réécrit toujours d'abord le non-terminal le plus à gauche.

Q: Qu'est-ce qu'un arbre de dérivation ?
A: Un arbre avec l'axiome à la racine, des non-terminaux à l'intérieur et des terminaux ou $\varepsilon$ aux feuilles. Les fils d'un nœud sont la partie droite de la règle utilisée, de gauche à droite.

Q: Qu'est-ce qu'une dérivation à droite ?
A: Une dérivation qui réécrit toujours d'abord le non-terminal le plus à droite.

Q: Une dérivation à gauche et une à droite utilisent les mêmes règles sur les mêmes symboles. Donnent-elles le même arbre ?
A: Oui. Seul l'ordre des étapes change, pas l'arbre.

Q: Quand une grammaire est-elle ambiguë ?
A: Quand un mot a deux arbres de dérivation différents, ou deux dérivations à gauche différentes.

Q: Pourquoi $S \to aSb \mid SS \mid \varepsilon$ est-elle ambiguë ?
A: Le mot $ab$ a deux arbres : $S \Rightarrow aSb \Rightarrow ab$, et $S \Rightarrow SS \Rightarrow aSbS \Rightarrow abS \Rightarrow ab$.

Q: Règles régulières à gauche et à droite ?
A: À gauche : $A \to Bw$ ou $A \to w$. À droite : $A \to wB$ ou $A \to w$. Une grammaire de type 3 n'utilise qu'une des deux formes.

Q: $S \to aS \mid aA$, $A \to Ab \mid b$ est-elle régulière ?
A: Non. $aS$ est régulière à droite et $Ab$ à gauche, et une grammaire ne peut pas les mélanger. Elle est de type 2.

Q: Quelle règle rend $S \to AB$, $AB \to A$, $A \to a$ de type 0 ?
A: $AB \to A$ : elle passe de 2 symboles à 1, donc elle raccourcit et casse le type 1.

Q: Dériver $aabbcc$ avec $S \to aSBC \mid aBC$, $CB \to BC$, $aB \to ab$, $bB \to bb$, $bC \to bc$, $cC \to cc$.
A: $S \Rightarrow aSBC \Rightarrow aaBCBC \Rightarrow aaBBCC \Rightarrow aabBCC \Rightarrow aabbCC \Rightarrow aabbcC \Rightarrow aabbcc$.

Q: Un langage régulier peut-il avoir une grammaire de type 2 ?
A: Oui. $S \to SS \mid a$ est de type 2 et engendre $a^+$, qui est régulier. (Le $S \to aS \mid a$ de la diapo est de type 3, il ne montre donc pas cela.) Le type d'un langage est le plus grand type parmi ses grammaires.

## Quiz

### Quel est le langage de $S \to bS \mid cc$ ?
- [ ] $\{b^n c^n\}$
- [x] $\{b^n cc \mid n \ge 0\}$
- [ ] $\{cc\}$
> Chaque utilisation de $bS$ ajoute un b. La règle $cc$ termine le mot.

### $S \to aSb \mid \varepsilon$ est de quel type ?
- [ ] Type 3
- [x] Type 2
- [ ] Type 0 seulement
> Le membre gauche est une seule variable, mais la variable est au milieu du membre droit. Ce n'est donc pas régulier.

### Que signifie $\alpha \to \beta$ ?
- [x] $\alpha$ peut être remplacé par $\beta$
- [ ] $\beta$ peut être remplacé par $\alpha$
- [ ] $\alpha$ est égal à $\beta$
> Une règle de production réécrit le membre gauche en membre droit.

### Quelle machine reconnaît les langages réguliers ?
- [x] L'automate fini
- [ ] L'automate à pile
- [ ] La machine de Turing
> Un automate fini ne retient que son état courant. Sa mémoire est finie, et cela suffit pour les langages réguliers.

### Dans $S \to aSbb \mid abb$, $aabbb$ est-il dans $L(G)$ ?
- [ ] Oui
- [x] Non
> Chaque règle ajoute un $a$ et deux $b$, donc chaque mot a deux fois plus de $b$ que de $a$. Le mot $aabbb$ a 2 $a$ et 3 $b$.

### La grammaire $S \to aBa$, $B \to bB \mid \varepsilon$ est de type 2. Son langage est-il régulier ?
- [x] Oui, c'est $ab^*a$
- [ ] Non, car la grammaire n'est pas de type 3
> Un langage est régulier si une de ses grammaires est de type 3, comme $S \to aB$, $B \to bB \mid a$.

## Practice

1. Donne une grammaire pour $\{0^n 1^n \mid n \ge 0\}$ et donne son type.
   <details><summary>Solution</summary>

   $S \to 0S1 \mid \varepsilon$. Elle est de type 2 : le membre gauche est une seule variable, mais la variable est au milieu à droite.

   </details>
2. Donne une grammaire pour $\{a^n b^{2n} \mid n \ge 0\}$.
   <details><summary>Solution</summary>

   $S \to aSbb \mid \varepsilon$. Chaque $a$ est associé à deux b. Par exemple $S \Rightarrow aSbb \Rightarrow abb$.

   </details>
3. De quel type est la grammaire $S \to bS \mid cc$, et quel est son langage ?
   <details><summary>Solution</summary>

   Régulière à droite, donc type 3. Son langage est $\{b^n cc \mid n \ge 0\}$.

   </details>
4. Donne une grammaire pour $\{a^n b^m c^n \mid n, m \ge 0\}$, dérive $aabcc$, et donne le type.
   <details><summary>Solution</summary>

   $S \to aSc \mid B$, $B \to bB \mid \varepsilon$. Puis $S \Rightarrow aSc \Rightarrow aaScc \Rightarrow aaBcc \Rightarrow aabBcc \Rightarrow aabcc$. La grammaire est de type 2, car $S$ est au milieu de $aSc$. Le langage n'est pas régulier, car les $a$ et les $c$ doivent être en même nombre.

   </details>
5. Prends $S \to aS \mid bS \mid b$. Les mots $abab$ et $aba$ sont-ils dans $L(G)$ ? Décris $L(G)$ et donne son type.
   <details><summary>Solution</summary>

   $abab$ est dedans : $S \Rightarrow aS \Rightarrow abS \Rightarrow abaS \Rightarrow abab$. $aba$ n'y est pas : la seule règle qui termine un mot est $S \to b$, donc chaque mot finit par $b$. $L(G)$ est l'ensemble des mots sur $\{a, b\}$ qui finissent par $b$, soit $(a+b)^*b$. La grammaire est régulière à droite, de type 3.

   </details>
6. Exercice 2 du cours : construire une grammaire pour $L = \{ab^na \mid n \ge 0\}$, et dériver les trois plus petits mots.
   <details><summary>Solution</summary>

   $S \to aTa$, $T \to bT \mid \varepsilon$. $S$ place les deux $a$ aux extrémités, et $T$ fait $b^n$ au milieu. Dérivations : $S \Rightarrow aTa \Rightarrow aa$, puis $S \Rightarrow aTa \Rightarrow abTa \Rightarrow aba$, puis $S \Rightarrow aTa \Rightarrow abTa \Rightarrow abbTa \Rightarrow abba$. La grammaire est de type 2, car $T$ est au milieu de $aTa$. Le langage est quand même régulier : $ab^*a$.

   </details>
7. Exercice 4 du cours : $L = \{a^n b^m c^m \mid n, m \ge 1\}$. Donner trois mots de $L$ et trois mots hors de $L$. Vérifier que $G_1$ : $S \to aS \mid aB$, $B \to bBc \mid bc$ et $G_2$ : $S \to aS \mid aA$, $A \to bAc \mid bC$, $C \to c$ engendrent toutes deux $L$. Dériver $aabbcc$ et donner les types.
   <details><summary>Solution</summary>

   Dans $L$ : $abc$, $aabc$, $abbcc$. Hors de $L$ : $abcc$ (un $b$, deux $c$), $aabbc$, $bc$ (pas de $a$).

   Dans $G_1$, $S$ fait $n \ge 1$ lettres $a$, puis $B$ fait $m$ paires imbriquées $b \dots c$. Dans $G_2$, $A$ fait $m - 1$ paires avec $bAc$, puis $bC$ et $C \to c$ donnent la dernière paire. Donc $L(G_1) = L(G_2) = L$, et les grammaires sont équivalentes.

   Avec $G_1$ : $S \Rightarrow aS \Rightarrow aaB \Rightarrow aabBc \Rightarrow aabbcc$. Chaque ligne a un seul non-terminal, donc les dérivations à gauche et à droite sont les mêmes. Les deux grammaires sont de type 2 : un seul non-terminal à gauche, et $B$ au milieu de $bBc$.

   </details>
8. $G$ : $S \to aS \mid aA$ et $A \to bA \mid b$. Les mots $aab$, $aba$, $ba$ et $abbb$ sont-ils dans $L(G)$ ? Décrire $L(G)$ et donner les types.
   <details><summary>Solution</summary>

   Chaque mot commence par $a$, et après le premier $b$ il ne peut venir que des $b$, car $S$ ne revient jamais. $aab$ : $S \Rightarrow aS \Rightarrow aaA \Rightarrow aab$, dedans. $aba$ : un $a$ après un $b$, dehors. $ba$ : commence par $b$, dehors. $abbb$ : $S \Rightarrow aA \Rightarrow abA \Rightarrow abbA \Rightarrow abbb$, dedans.

   $L(G) = \{a^n b^m \mid n, m \ge 1\}$, soit $aa^*bb^*$. La grammaire est régulière à droite, donc $G$ est de type 3 et le langage est régulier.

   </details>
