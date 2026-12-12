---
id: regular-expressions
title: Langages réguliers, expressions régulières et lemme de l'étoile
lang: fr
---

## Learn

Un langage **régulier** (ou rationnel) est un motif qu'on peut reconnaître avec une mémoire finie. Le chapitre 2 définit ces langages, les écrit de façon compacte sous forme d'**expressions régulières** (ER), et donne un outil pour prouver qu'un langage n'est **pas** régulier : le lemme de l'étoile. Le cours note l'union $+$, cette leçon aussi.

### Langages réguliers : la définition récursive

1. $\emptyset$ et $\{\varepsilon\}$ sont réguliers.
2. Pour toute lettre $a$, $\{a\}$ est régulier.
3. Si $L_1$ et $L_2$ sont réguliers, $L_1 + L_2$ et $L_1 . L_2$ le sont aussi.
4. Si $L$ est régulier, $L^*$ l'est aussi.

Conséquences : tout langage **fini** est régulier (par exemple les mots-clés du C $\{if, else, while, for\}$). Les langages réguliers sont aussi fermés par **intersection**, **complémentaire** et **miroir**, et les préfixes ou suffixes d'un langage régulier forment un langage régulier.

| Régulier | Non régulier |
| --- | --- |
| Mots-clés du C | Expressions bien parenthésées |
| Mots sur $\{a,b,c\}$ commençant par $a$ | Mots avec autant de $a$ que de $b$ |
| $\{a^n b^m \mid n, m \in \mathbb{N}\} = L(a^*b^*)$ | $\{a^n b^n \mid n \in \mathbb{N}\}$ |
| $L(a(a^2 + b)^*)$, $L((a^3b)^*)$ | Palindromes sur $\{a, b, c\}$ |

### Expressions régulières

La même définition récursive, sous forme de formules : $\emptyset$, $\varepsilon$ et chaque lettre $a$ sont des ER ; si $u$ et $v$ sont des ER, $u + v$, $u.v$ et $u^*$ le sont aussi.

**Priorité :** l'étoile d'abord, puis la concaténation, puis $+$. Les parenthèses changent l'ordre.

| Expression | Langage |
| --- | --- |
| $a + bc$ | $\{a, bc\}$ |
| $(ab)^*$ | $\{\varepsilon, ab, abab, \dots\}$ |
| $ab + c^*$ | $\{ab, \varepsilon, c, cc, \dots\}$ |
| $(a+b)^*$ | tous les mots sur $\{a, b\}$ |
| $a^*b^*$ | des $a$, puis des $b$ |

Une ER est une **formule** ; $L(e)$ est l'ensemble des mots qu'elle décrit. Deux ER différentes peuvent dénoter le même langage : $(a^* + b^*)^* = (a+b)^*$.

### Construire une expression

| Langage | Expression |
| --- | --- |
| Commence par $a$, sur $\{a,b,c\}$ | $a(a+b+c)^*$ |
| Se termine par $ab$, sur $\{a,b\}$ | $(a+b)^*ab$ |
| Contient $011$, sur $\{0,1\}$ | $(0+1)^*011(0+1)^*$ |
| Exactement trois $a$, sur $\{a,b\}$ | $b^*ab^*ab^*ab^*$ |
| Longueur paire, sur $\{a,b\}$ | $(aa+ab+ba+bb)^*$ |

La recette : décider ce qui est **imposé** (un préfixe, un suffixe, un facteur, un nombre) et remplir les parties libres avec $(a+b)^*$ ou $b^*$.

<details><summary>Vérifie-toi : écris une ER pour les mots sur {a, b} avec au moins un a.</summary>

$b^*a(a+b)^*$ : des $b$, puis le premier $a$, puis n'importe quoi. $(a+b)^*a(a+b)^*$ est aussi correct.

</details>

### Identités

Pour toutes ER $x, y, z$ :

| Identité | Identité |
| --- | --- |
| $x + y = y + x$ | $x . \varepsilon = \varepsilon . x = x$ |
| $(x + y) + z = x + (y + z)$ | $x . \emptyset = \emptyset . x = \emptyset$ |
| $(x . y) . z = x . (y . z)$ | $x + \emptyset = x$ |
| $x^* . x = x . x^*$ | $x^* = \varepsilon + x . x^*$ |
| $x^* . x^* = x^*$ | $(x^*)^* = x^*$ |
| $(x + \varepsilon)^* . y = x^* . y$ | $\emptyset^* = \varepsilon$ |
| $(x^* + y^*)^* = (x + y)^* = (x^* . y^*)^*$ | La concaténation n'est **pas** commutative |

### Le lemme de l'étoile

**Intuition.** Un automate fini a $p$ états. Un mot de $p$ lettres ou plus visite $p + 1$ états, donc un état se répète. La partie entre les deux visites est une **boucle**, et on peut la parcourir un nombre quelconque de fois.

**Théorème.** Si $L$ est régulier, il existe $p \ge 1$ tel que tout $w \in L$ avec $|w| \ge p$ s'écrit $w = xyz$ avec :

- $|xy| \le p$,
- $|y| \ge 1$,
- $xy^iz \in L$ pour tout $i \ge 0$.

**L'utiliser pour prouver que $\{a^nb^n\}$ n'est pas régulier.**

1. Supposons $L$ régulier, de constante $p$.
2. Prenons $w = a^pb^p \in L$.
3. Comme $|xy| \le p$, $y$ ne contient que des $a$ (et au moins un).
4. On itère avec $i = 0$ : $xz$ a moins de $a$ que de $b$, donc $xz \notin L$.
5. Contradiction : $L$ n'est pas régulier.

Le lemme ne prouve que la **non**-régularité. Pour prouver qu'un langage **est** régulier, on donne une ER ou un automate.

### Plus tard dans le cours : d'un automate à une ER

Le théorème de Kleene relie les deux descriptions : un langage est régulier si et seulement si un automate fini le reconnaît. Pour passer d'un automate à une ER, on écrit une équation par état ($L_i = aL_j + \dots$, plus $\varepsilon$ si l'état est final) et on résout avec le **lemme d'Arden** : la solution de $L = aL + b$ est $L = a^*b$.

### Erreurs fréquentes

- Lire $ab^*$ comme $(ab)^*$. L'étoile ne s'applique qu'au symbole ou à la parenthèse juste avant.
- Écrire $|$ pour l'union à l'examen. Le cours utilise $+$.
- Choisir $w$ dans le lemme de l'étoile sans utiliser $|xy| \le p$. C'est cette condition qui force $y$ dans le bloc des $a$.
- Utiliser le lemme de l'étoile pour « prouver » qu'un langage est régulier. C'est impossible.

## Learn (beginner)

### Qu'est-ce qui rend un langage régulier ?

Un langage régulier est un langage qu'on peut vérifier en ne retenant qu'une quantité **fixe** d'information. « Commence par $a$ » est régulier : on ne regarde que la première lettre. « Autant de $a$ que de $b$ » ne l'est pas : il faudrait compter, et le compte peut grandir sans limite.

### Trois outils pour construire tous les langages réguliers

On part de tout petits langages : le langage vide, $\{\varepsilon\}$, et les lettres seules. Puis on les combine avec trois outils :

- Le **choix** $+$ : « ceci ou cela ». $a + b$ signifie $a$ ou $b$.
- Le **collage** (concaténation) : « ceci puis cela ». $ab$ signifie $a$ puis $b$.
- La **répétition** $^*$ : « zéro fois ou plus ». $a^*$ signifie $\varepsilon, a, aa, \dots$

Toute expression régulière est construite avec ces pièces.

### Lire les expressions

L'étoile lie le plus fort, puis le collage, puis le choix. Donc $ab^*$ est « $a$, puis un nombre quelconque de $b$ », alors que $(ab)^*$ répète la paire $ab$. Et $ab + c^*$ est « soit $ab$, soit un nombre quelconque de $c$ ».

### Écrire des expressions

Demande-toi « qu'est-ce qui est imposé ? ». Pour « se termine par $ab$ », seule la fin est imposée, donc on écrit n'importe quoi, puis $ab$ : $(a+b)^*ab$. Pour « exactement trois $a$ », les trois $a$ sont imposés et tout le reste est $b$ : $b^*ab^*ab^*ab^*$.

### Le lemme de l'étoile en mots simples

Une machine finie qui lit un long mot doit revenir dans un état déjà vu. Entre les deux visites, elle a lu un morceau $y$, et elle aurait pu lire $y$ zéro fois, deux fois ou cent fois et finir de la même façon. Donc dans un langage régulier, les longs mots ont un morceau qu'on peut répéter ou supprimer.

Pour $a^nb^n$, ce morceau est dans le bloc des $a$. Supprime-le, et tu obtiens moins de $a$ que de $b$, ce qui n'est pas dans le langage. Donc $a^nb^n$ ne peut pas être régulier.

### Vérifie-toi

<details><summary>Quels mots contient ab + c* : ab, abc, cc, ε ?</summary>

$ab$, $cc$ et $\varepsilon$. Pas $abc$ : le $+$ veut dire « soit $ab$, soit des $c$ », pas les deux.

</details>

<details><summary>Tout langage fini est-il régulier ?</summary>

Oui. On l'écrit comme l'union de ses mots : $\{if, else\} = if + else$.

</details>

### En une phrase

Les langages réguliers sont construits à partir de lettres avec $+$, la concaténation et $^*$ ; les ER les écrivent, et le lemme de l'étoile prouve qu'un langage comme $a^nb^n$ n'en fait pas partie.

## Key points

- Langages réguliers : $\emptyset$, $\{\varepsilon\}$, $\{a\}$, fermés par $+$, $.$, $^*$ ; aussi par $\cap$, complémentaire et miroir.
- Tout langage fini est régulier.
- Priorité des ER : $^*$ puis concaténation puis $+$.
- Identités : $x^* = \varepsilon + xx^*$, $x^*x^* = x^*$, $(x^*)^* = x^*$, $\emptyset^* = \varepsilon$, $(x^* + y^*)^* = (x+y)^*$.
- Lemme de l'étoile : $w = xyz$, $|xy| \le p$, $|y| \ge 1$, $xy^iz \in L$ pour tout $i \ge 0$.
- $\{a^nb^n\}$, parenthèses équilibrées, autant de $a$ que de $b$, palindromes : non réguliers.
- Pour prouver la régularité : donner une ER ou un automate.

## Cards

Q: Définition récursive des langages réguliers ?
A: $\emptyset$, $\{\varepsilon\}$ et $\{a\}$ sont réguliers ; si $L_1, L_2$ sont réguliers, $L_1 + L_2$, $L_1L_2$ et $L_1^*$ le sont aussi.

Q: Tout langage fini est-il régulier ?
A: Oui, c'est l'union de ses mots.

Q: Priorité des opérateurs des ER ?
A: L'étoile, puis la concaténation, puis l'union $+$.

Q: ER des mots sur $\{a,b\}$ se terminant par $ab$ ?
A: $(a+b)^*ab$.

Q: ER des mots sur $\{a,b\}$ avec exactement trois $a$ ?
A: $b^*ab^*ab^*ab^*$.

Q: ER des mots de longueur paire sur $\{a,b\}$ ?
A: $(aa+ab+ba+bb)^*$.

Q: Simplifie $(x^* + y^*)^*$.
A: $(x + y)^*$.

Q: Que vaut $\emptyset^*$ ?
A: $\varepsilon$.

Q: Énonce le lemme de l'étoile.
A: Si $L$ est régulier, il existe $p \ge 1$ tel que tout $w \in L$ avec $|w| \ge p$ se découpe en $xyz$ avec $|xy| \le p$, $|y| \ge 1$ et $xy^iz \in L$ pour tout $i \ge 0$.

Q: Pourquoi $\{a^nb^n\}$ n'est-il pas régulier ?
A: On prend $w = a^pb^p$ ; $y$ est dans le bloc des $a$, donc $xy^0z$ a moins de $a$ que de $b$ et sort du langage.

Q: Lemme d'Arden ?
A: La solution de $L = aL + b$ est $L = a^*b$.

## Quiz

### Quel langage dénote $ab + c^*$ ?
- [ ] $\{abc, abcc, \dots\}$
- [x] $\{ab, \varepsilon, c, cc, \dots\}$
- [ ] $\{ab, abc, \dots\}$
> L'étoile d'abord, puis la concaténation, puis $+$ : c'est $ab$ ou $c^*$.

### Quelle ER décrit les mots sur $\{0,1\}$ contenant $011$ ?
- [ ] $011(0+1)^*$
- [x] $(0+1)^*011(0+1)^*$
- [ ] $(011)^*$
> Le facteur $011$ peut apparaître n'importe où, avec n'importe quoi avant et après.

### Quel langage est régulier ?
- [ ] $\{a^nb^n \mid n \ge 0\}$
- [x] $\{a^nb^m \mid n, m \ge 0\}$
- [ ] Les palindromes sur $\{a, b\}$
> $a^nb^m$ est $a^*b^*$ : les deux nombres sont indépendants, donc pas besoin de compter.

### Dans le lemme de l'étoile pour $a^pb^p$, pourquoi $y$ ne contient-il que des $a$ ?
- [ ] Parce que $|y| \ge 1$
- [x] Parce que $|xy| \le p$ et les $p$ premières lettres sont des $a$
- [ ] Parce que $i = 0$
> $xy$ est dans les $p$ premières lettres, qui sont toutes des $a$.

### Que peut prouver le lemme de l'étoile ?
- [ ] Qu'un langage est régulier
- [x] Qu'un langage n'est pas régulier
- [ ] Les deux
> Il donne une propriété que tout langage régulier possède. La violer prouve la non-régularité.

## Practice

1. Écris une ER sur $\{a, b\}$ pour : (a) les mots qui commencent et se terminent par $b$ ; (b) les mots sans deux $a$ consécutifs.
   <details><summary>Solution</summary>

   (a) $b + b(a+b)^*b$ (le mot $b$ seul compte aussi). (b) $(b + ab)^*(\varepsilon + a)$ : chaque $a$ est suivi d'un $b$, sauf peut-être un dernier.

   </details>

2. Simplifie $(a + \varepsilon)^*b + \emptyset . a$.
   <details><summary>Solution</summary>

   $\emptyset . a = \emptyset$ et $x + \emptyset = x$, donc c'est $(a + \varepsilon)^*b$. Avec $(x + \varepsilon)^*y = x^*y$, la réponse est $a^*b$.

   </details>

3. Prouve que $L = \{a^nba^n \mid n \ge 0\}$ n'est pas régulier.
   <details><summary>Solution</summary>

   Supposons qu'il le soit, de constante $p$. Prenons $w = a^pba^p$. Comme $|xy| \le p$, $y = a^k$ avec $k \ge 1$, dans le premier bloc. Alors $xy^0z = a^{p-k}ba^p$ a des nombres de $a$ différents de chaque côté, donc il n'est pas dans $L$. Contradiction.

   </details>
