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

### Hors des diapos : d'un automate à une ER

Les diapos annoncent le théorème de Kleene : un langage est régulier si et seulement si un automate fini le reconnaît. Elles ne montrent pas comment passer d'un automate à une ER.

Une méthode courante, absente des diapos de cette année, écrit une équation par état : $L_i = aL_j + \dots$, plus $\varepsilon$ si l'état est final. Puis elle les résout avec le **lemme d'Arden** : la solution de $L = aL + b$ est $L = a^*b$.

### Compter avec les expressions

Les examens demandent souvent les mots avec « exactement », « au plus » ou « au moins » un certain nombre d'une lettre. La méthode : écris la lettre comptée autant de fois, puis remplis les trous autour.

Sur $\{a, b\}$, en comptant la lettre $b$ :

| Langage | Expression | Ce qui remplit les trous |
| --- | --- | --- |
| Exactement deux $b$ | $a^*ba^*ba^*$ | seulement des $a$ |
| Au plus deux $b$ | $a^*(b+\varepsilon)a^*(b+\varepsilon)a^*$ | seulement des $a$, et chaque $b$ est facultatif |
| Au moins deux $b$ | $(a+b)^*b(a+b)^*b(a+b)^*$ | n'importe quoi |
| Nombre pair de $b$ | $a^*(ba^*ba^*)^*$ | un bloc de deux $b$, répété |
| Nombre de $b$ multiple de 3 | $a^*(ba^*ba^*ba^*)^*$ | un bloc de trois $b$, répété |

Pour « exactement », les trous ne contiennent que l'autre lettre, donc aucun $b$ de plus ne peut se glisser. Pour « au moins », les trous contiennent n'importe quoi. Pour « au plus », $(b + \varepsilon)$ veut dire « un $b$, ou rien ».

Pour « un multiple de $k$ », regroupe $k$ copies dans un bloc et mets l'étoile sur le bloc. Zéro bloc donne zéro $b$, et zéro est un multiple de tout $k$.

```mermaid
flowchart TD
  A[Que dit la question sur la lettre ?] --> B[Exactement k]
  A --> C[Au moins k]
  A --> D[Au plus k]
  A --> E[Un multiple de k]
  B --> B2[k copies, trous avec seulement l'autre lettre]
  C --> C2[k copies, trous avec n'importe quoi]
  D --> D2[k copies facultatives, trous avec seulement l'autre lettre]
  E --> E2[Un bloc de k copies, avec une étoile]
```

<p class="caption">Lis d'abord le mot qui compte. C'est lui qui décide de ce qui va dans les trous.</p>

<details><summary>Vérifie-toi : écris une ER pour les mots sur {a, b} avec au plus un a.</summary>

$b^*(a+\varepsilon)b^*$. Le $a$ est facultatif, et les trous ne contiennent que des $b$, donc un deuxième $a$ est impossible.

</details>

### « Chaque x est suivi de y » : construire avec des blocs

Certains langages limitent la place d'une lettre. Construis le mot avec les seuls blocs permis, puis mets l'étoile.

Sur $\{a, b\}$, « chaque $b$ est immédiatement suivi d'un $a$ » permet deux blocs : un $a$ seul, ou la paire $ba$. L'expression est donc $(a+ba)^*$. Un $b$ n'apparaît que dans $ba$, donc il ne peut jamais finir le mot.

De la même façon, « chaque $a$ est immédiatement suivi d'un $b$ » donne $(b+ab)^*$. « Pas deux $a$ de suite » donne $(b+ab)^*(\varepsilon+a)$, car un dernier $a$ peut finir le mot.

<details><summary>Vérifie-toi : le mot bab est-il dans (a + ba)* ?</summary>

Non. Il se coupe en $ba$ puis $b$, et le dernier $b$ n'est pas suivi d'un $a$. Aucun découpage en blocs $a$ et $ba$ n'existe.

</details>

### Lire une expression : quel langage ?

Pour décrire le langage d'une expression, repère les parties **imposées** (une première lettre, une dernière lettre, un facteur) et les parties **libres**. Donne ensuite l'ensemble en mots, deux mots courts dedans et un mot qui n'y est pas.

| Expression | Langage | Dedans | Pas dedans |
| --- | --- | --- | --- |
| $b(a+b)^*a$ | commence par $b$, finit par $a$ | $ba$, $bba$ | $ab$ |
| $(a+b)^*bb(a+b)^*$ | contient le facteur $bb$ | $bb$, $abba$ | $bab$ |
| $a(aa)^*$ | un nombre impair de $a$ | $a$, $aaa$ | $aa$ |
| $(a+ab)(b+bb)$ | l'ensemble fini $\{ab, abb, abbb\}$ | $abb$ | $a$ |

À la dernière ligne, le produit donne quatre paires. Mais $a.bb$ et $ab.b$ donnent tous les deux $abb$, donc l'ensemble a trois mots.

### Exemple résolu : cinq langages sur {a, b}

**Énoncé.** Donner une expression régulière pour chaque langage sur $\{a, b\}$ :

1. Les mots avec exactement deux $b$.
2. Les mots avec au plus un $a$.
3. Les mots où chaque $b$ est immédiatement suivi d'un $a$.
4. Les mots avec au moins deux $a$.
5. Les mots avec un nombre pair de $b$.

**Étape 1 : exactement deux $b$.** Place les deux $b$ et remplis les trois trous avec des $a$ seulement : $a^*ba^*ba^*$.

**Étape 2 : au plus un $a$.** Rends le $a$ facultatif, et remplis les trous avec des $b$ : $b^*(a+\varepsilon)b^*$.

**Étape 3 : chaque $b$ suivi d'un $a$.** Les blocs permis sont $a$ et $ba$ : $(a+ba)^*$.

**Étape 4 : au moins deux $a$.** Place deux $a$, et laisse les trous contenir n'importe quoi : $(a+b)^*a(a+b)^*a(a+b)^*$.

**Étape 5 : nombre pair de $b$.** Un bloc, c'est deux $b$ avec des $a$ autour, répété autant de fois qu'on veut : $a^*(ba^*ba^*)^*$.

**Vérifie le résultat.** Teste de petits mots à la main. Pour 3, $abaa$ est dedans et $bab$ est dehors. Pour 5, $\varepsilon$ et $abab$ sont dedans, et $abbb$ est dehors. Tester chaque mot jusqu'à la longueur 10 avec chaque description ne donne aucune différence.

### Erreurs fréquentes

- Lire $ab^*$ comme $(ab)^*$. L'étoile ne s'applique qu'au symbole ou à la parenthèse juste avant.
- Écrire $|$ pour l'union à l'examen. Le cours utilise $+$.
- Choisir $w$ dans le lemme de l'étoile sans utiliser $|xy| \le p$. C'est cette condition qui force $y$ dans le bloc des $a$.
- Utiliser le lemme de l'étoile pour « prouver » qu'un langage est régulier. C'est impossible.
- **Écrire $a^*ba^*ba^*$ pour « au moins deux $b$ ».** Les trous ne contiennent que des $a$, donc un troisième $b$ est impossible. Pour « au moins », les trous sont $(a+b)^*$.
- **Oublier le cas zéro.** « Un nombre pair de $b$ » contient les mots sans $b$, donc l'étoile doit permettre zéro bloc.
- **Laisser un $b$ finir le mot dans « chaque $b$ est suivi d'un $a$ ».** Construis le mot avec les seuls blocs $a$ et $ba$.

### En une phrase

Place les lettres imposées, puis remplis les trous : seulement l'autre lettre pour « exactement », et n'importe quoi pour « au moins ». Utilise $(x + \varepsilon)$ pour « au plus », et un bloc étoilé pour « un multiple de $k$ ».

## Learn (beginner)

### Ce que tu sauras faire

- Lire une expression régulière et lister les mots qu'elle décrit.
- Écrire une expression pour « exactement », « au plus » ou « au moins » $k$ copies d'une lettre.
- Écrire une expression pour « chaque $x$ est suivi de $y$ » et « le nombre est un multiple de $k$ ».
- Expliquer pourquoi $a^nb^n$ n'est pas régulier, avec le lemme de l'étoile.

### Étape 1 : trois outils pour construire des mots

Une **expression régulière** (ER) est une formule courte pour un ensemble de mots. C'est comme un modèle sur un distributeur de tickets : il dit quels codes sont valides. Elle utilise des lettres et trois outils :

- **Le choix** $+$ : « ceci ou cela ». $a + b$ est l'ensemble $\{a, b\}$.
- **Le collage** : « ceci, puis cela ». $ab$ est le seul mot $ab$.
- **L'étoile** $^*$ : « zéro fois ou plus ». $a^*$ est $\{\varepsilon, a, aa, aaa, \dots\}$.

Ici $\varepsilon$ est le **mot vide**, le mot sans aucune lettre. L'étoile le permet toujours, car zéro fois est permis.

<details><summary>Essaie : liste les mots de (a + b)a.</summary>

$aa$ et $ba$. Choisis d'abord $a$ ou $b$, puis colle un $a$ après. Deux choix donnent deux mots.

</details>

### Étape 2 : quel outil passe en premier

Comme $\times$ avant $+$ en calcul, les outils ont une priorité. L'étoile passe d'abord, puis le collage, puis le choix. Les parenthèses changent l'ordre.

- $ab^*$ est « $a$, puis autant de $b$ qu'on veut » : $a$, $ab$, $abb$.
- $(ab)^*$ répète la paire : $\varepsilon$, $ab$, $abab$.
- $ab + c^*$ est « soit $ab$, soit des $c$ » : $ab$, $\varepsilon$, $c$, $cc$.

<details><summary>Essaie : abab est-il dans ab* ?</summary>

Non. Dans $ab^*$ l'étoile ne touche que $b$, donc les mots sont un $a$ suivi de $b$ seulement. $abab$ a un deuxième $a$. Il est dans $(ab)^*$.

</details>

### Étape 3 : lire une expression

Coupe l'expression en parties **imposées** et parties **libres**. Une partie imposée doit apparaître. Une partie libre, comme $(a+b)^*$, peut être n'importe quoi, même vide.

Prends $b(a+b)^*a$ :

1. $b$ est imposé au début.
2. $(a+b)^*$ est libre au milieu.
3. $a$ est imposé à la fin.

Le langage est donc « les mots qui commencent par $b$ et finissent par $a$ ». Le plus court est $ba$. Le mot $ab$ n'y est pas.

<details><summary>Essaie : babab est-il dans (a + b)*bb(a + b)* ?</summary>

Non. Le facteur $bb$ est imposé : deux $b$ côte à côte. Dans $babab$, chaque $b$ est à côté d'un $a$.

</details>

### Étape 4 : exactement k copies d'une lettre

Pour avoir exactement deux $b$ sur $\{a, b\}$, écris les deux $b$. Puis remplis chaque trou avec $a^*$, pour que les trous ne contiennent que des $a$ :

$$
a^*\,b\,a^*\,b\,a^*
$$

Il y a trois trous : avant, entre et après. Chaque $a^*$ peut être vide, donc $bb$ est dans le langage. Un troisième $b$ est impossible, car les trous ne contiennent aucun $b$.

<details><summary>Essaie : écris une ER pour exactement un a, sur {a, b}.</summary>

$b^*ab^*$. Un $a$ imposé, et les deux trous ne contiennent que des $b$.

</details>

### Étape 5 : au moins, au plus

**Au moins deux $b$** : écris les deux $b$, et laisse les trous contenir n'importe quoi : $(a+b)^*b(a+b)^*b(a+b)^*$. D'autres $b$ peuvent apparaître dans les trous, ce que « au moins » permet.

**Au plus deux $b$** : chaque $b$ devient facultatif, avec $(b + \varepsilon)$, « un $b$ ou rien ». Les trous ne contiennent que des $a$ : $a^*(b+\varepsilon)a^*(b+\varepsilon)a^*$. Choisir rien deux fois donne zéro $b$, ce qui compte comme « au plus deux ».

<details><summary>Essaie : écris une ER pour au moins un a, sur {a, b}.</summary>

$(a+b)^*a(a+b)^*$. Un $a$ imposé, et les trous contiennent n'importe quoi. $b^*a(a+b)^*$ est aussi correct : il place le premier $a$.

</details>

### Étape 6 : des blocs que l'on répète

Certains langages sont plus simples avec des blocs. Trouve les blocs permis, puis mets l'étoile.

- **Chaque $b$ immédiatement suivi d'un $a$** : les blocs sont $a$ et $ba$, donc $(a+ba)^*$. Un $b$ n'apparaît que dans $ba$.
- **Un nombre pair de $b$** : un bloc, c'est deux $b$ avec des $a$, $ba^*ba^*$. Mets $a^*$ devant et l'étoile sur le bloc : $a^*(ba^*ba^*)^*$.

Pour « un multiple de 3 », mets trois $b$ dans le bloc : $a^*(ba^*ba^*ba^*)^*$. Zéro bloc donne zéro $b$, et zéro est un multiple de 3.

<details><summary>Essaie : écris une ER pour « chaque a est immédiatement suivi d'un b », sur {a, b}.</summary>

$(b+ab)^*$. Les blocs permis sont un $b$ seul, ou la paire $ab$. Un $a$ seul ne peut jamais finir le mot.

</details>

### Étape 7 : les langages qui ne sont pas réguliers

Un langage régulier peut être vérifié avec une mémoire **fixe**. « Commence par $a$ » demande un seul regard. « Autant de $a$ que de $b$ » demande un compte qui peut grandir sans limite, donc il n'est pas régulier.

Le **lemme de l'étoile** en fait une preuve. Une machine à $p$ états qui lit $p$ lettres passe deux fois par un même état. Le morceau $y$ lu entre les deux passages forme une boucle. On peut sauter la boucle ou la refaire, et la machine finit pareil.

Pour $a^pb^p$, la boucle est dans les $p$ premières lettres, toutes des $a$. Saute-la, et tu obtiens moins de $a$ que de $b$, ce qui n'est pas dans le langage. Donc $a^nb^n$ n'est pas régulier.

<details><summary>Essaie : le lemme de l'étoile peut-il prouver que a*b* est régulier ?</summary>

Non. Il prouve seulement qu'un langage n'est **pas** régulier. Pour prouver que $a^*b^*$ est régulier, donne son expression ou un automate.

</details>

### Méthode pour l'examen : écrire l'ER d'un langage décrit

1. Repère l'alphabet et la lettre visée par la condition.
2. Choisis le modèle : exactement, au plus, au moins, blocs, ou multiple de $k$.
3. Écris les lettres imposées, puis les trous : $a^*$ pour « seulement l'autre lettre », $(a+b)^*$ pour « n'importe quoi ».
4. Rends les lettres facultatives avec $(x + \varepsilon)$, et mets l'étoile sur les blocs répétés.
5. Teste deux mots qui doivent être dedans, un qui ne doit pas l'être, et $\varepsilon$.

### Méthode pour l'examen : dire quel langage décrit une ER

1. Marque les parties imposées et les parties libres.
2. Dis le langage en une phrase (« commence par $b$ et finit par $a$ »).
3. Donne le mot le plus court, un autre mot, et un mot qui n'y est pas.
4. Pour une expression finie, liste tous les mots, et compte les doublons une seule fois.

### Méthode pour l'examen : prouver qu'un langage n'est pas régulier

1. Suppose que $L$ est régulier, avec la constante $p$.
2. Choisis un mot de $L$ de longueur au moins $p$, comme $a^pb^p$.
3. Utilise $|xy| \le p$ pour dire que $y$ ne contient que la première lettre.
4. Pompe avec $i = 0$ ou $i = 2$, et montre que le résultat sort de $L$.
5. Conclus : contradiction, donc $L$ n'est pas régulier.

### Exercice type examen, résolu lentement

**Énoncé.** Donner une expression régulière pour chaque langage sur $\{0, 1\}$ :

1. Les mots avec exactement un 1.
2. Les mots avec au plus deux 0.
3. Les mots où chaque 0 est immédiatement suivi d'un 1.
4. Les mots qui contiennent un 0 et finissent par 1.
5. Les mots dont la longueur est un multiple de 3.

**1. Exactement un 1.** La lettre comptée est 1, et elle apparaît une fois. Les deux trous ne contiennent que des 0 : $0^*10^*$.

**2. Au plus deux 0.** La lettre comptée est 0. Chaque copie devient facultative, $(0+\varepsilon)$, et les trous ne contiennent que des 1 : $1^*(0+\varepsilon)1^*(0+\varepsilon)1^*$.

**3. Chaque 0 suivi d'un 1.** Les blocs permis sont un 1 seul, et la paire 01. Mets l'étoile : $(1+01)^*$. Un 0 ne peut pas finir le mot, car il n'apparaît que dans 01.

**4. Contient un 0 et finit par 1.** Deux choses sont imposées : un 0 quelque part, et un 1 tout à la fin. Les parties libres entourent le 0 : $(0+1)^*0(0+1)^*1$. Le mot le plus court est $01$.

**5. Longueur multiple de 3.** Un bloc, c'est trois lettres quelconques, $(0+1)(0+1)(0+1)$. Mets l'étoile : $((0+1)(0+1)(0+1))^*$. Le mot vide a la longueur 0, qui est un multiple de 3.

**Vérification.** Pour 3, $1011$ est dedans et $0110$ est dehors, car le dernier 0 n'a rien après lui. Pour 4, $001$ est dedans, et $111$ est dehors car il n'a pas de 0.

```steps
step: Vérifie la réponse 3 sur $1011$ : coupe-le en blocs de $(1+01)^*$. Le premier bloc est $1$.

| Mot | Blocs | Reste |
| --- | --- | --- |
| $1011$ | <mark>$1$</mark> | $011$ |

step: Un 0 doit commencer le bloc $01$. La lettre suivante est 1, donc ça convient.

| Mot | Blocs | Reste |
| --- | --- | --- |
| $1011$ | $1 \mid$ <mark>$01$</mark> | $1$ |

step: Le dernier $1$ est un bloc. Il ne reste rien, donc $1011$ est dans le langage.

| Mot | Blocs | Reste |
| --- | --- | --- |
| $1011$ | $1 \mid 01 \mid$ <mark>$1$</mark> | $\varepsilon$ |

step: Maintenant $0110$ : $01$, puis $1$, puis un $0$ seul sans rien après. Aucun bloc ne convient, donc $0110$ est dehors.

| Mot | Blocs | Reste |
| --- | --- | --- |
| $0110$ | $01 \mid 1 \mid$ | <mark>$0$</mark> |
```

### À retenir

- Priorité : l'étoile, puis le collage, puis $+$.
- Exactement $k$ : les $k$ lettres, avec seulement l'autre lettre dans les trous.
- Au moins $k$ : les $k$ lettres avec $(a+b)^*$ dans les trous. Au plus $k$ : chaque lettre devient $(x + \varepsilon)$.
- Places limitées : mets l'étoile sur les blocs permis, comme $(a+ba)^*$.
- Multiple de $k$ : étoile sur un bloc de $k$ copies ; zéro bloc compte.
- Le lemme de l'étoile prouve seulement qu'un langage n'est pas régulier.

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
A: La solution de $L = aL + b$ est $L = a^*b$. Il n'est pas dans les diapos de cette année.

Q: ER pour « au plus deux $b$ » sur $\{a,b\}$ ?
A: $a^*(b+\varepsilon)a^*(b+\varepsilon)a^*$.

Q: ER pour « au moins deux $b$ » sur $\{a,b\}$ ?
A: $(a+b)^*b(a+b)^*b(a+b)^*$.

Q: ER pour « chaque $b$ est immédiatement suivi d'un $a$ » sur $\{a,b\}$ ?
A: $(a+ba)^*$.

Q: ER pour « le nombre de $b$ est un multiple de 3 » sur $\{a,b\}$ ?
A: $a^*(ba^*ba^*ba^*)^*$.

Q: Quels mots contient $(a+ab)(b+bb)$ ?
A: $ab$, $abb$, $abbb$. Le mot $abb$ vient de deux paires mais compte une seule fois.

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

### Quelle ER veut dire « exactement deux $b$ » sur $\{a, b\}$ ?
- [x] $a^*ba^*ba^*$
- [ ] $(a+b)^*b(a+b)^*b(a+b)^*$
- [ ] $(bb)^*$
> Les trous ne contiennent que des $a$, donc aucun troisième $b$ ne peut apparaître. Le deuxième choix veut dire au moins deux $b$.

### Le mot $bab$ est-il dans $(a+ba)^*$ ?
- [ ] Oui
- [x] Non
> Le dernier $b$ n'est pas suivi d'un $a$. Chaque $b$ doit être dans un bloc $ba$.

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
4. Écris une ER sur $\{x, y\}$ pour : (a) chaque $y$ est immédiatement précédé d'un $x$ ; (b) le nombre de $x$ est un multiple de 3 ; (c) au plus trois $y$.
   <details><summary>Solution</summary>

   (a) $(x+xy)^*$ : les blocs sont un $x$ seul, ou $xy$. (b) $y^*(xy^*xy^*xy^*)^*$ : zéro bloc donne zéro $x$. (c) $x^*(y+\varepsilon)x^*(y+\varepsilon)x^*(y+\varepsilon)x^*$.

   </details>
5. Décris les langages de $b(a+b)^*a$ et de $(a+b)^*bb(a+b)^*$. Donne deux mots dans chacun, et un mot qui n'y est pas.
   <details><summary>Solution</summary>

   $b(a+b)^*a$ : les mots qui commencent par $b$ et finissent par $a$, comme $ba$ et $bba$. Le mot $ab$ n'y est pas. $(a+b)^*bb(a+b)^*$ : les mots qui contiennent le facteur $bb$, comme $bb$ et $abba$. Le mot $bab$ n'y est pas.

   </details>
6. (Diapos du chapitre 2, exercice 2.) Sur $\{a, b\}$, donne une ER pour les mots qui : (1) commencent par $b$ ; (2) contiennent exactement trois $a$ ; (3) contiennent au moins trois $a$ ; (4) contiennent au plus trois $a$ ; (5) ne contiennent pas le facteur $ab$.
   <details><summary>Solution</summary>

   1. $b(a+b)^*$. La première lettre est fixée. Après, n'importe quel mot est permis.
   2. $b^*ab^*ab^*ab^*$. Écris les trois $a$. Entre eux et autour, seuls des $b$ peuvent apparaître.
   3. $(a+b)^*a(a+b)^*a(a+b)^*a(a+b)^*$. Écris trois $a$, et permets n'importe quoi autour, d'autres $a$ compris.
   4. $b^*(a+\varepsilon)b^*(a+\varepsilon)b^*(a+\varepsilon)b^*$. Chaque $(a+\varepsilon)$ donne un $a$ ou rien, donc il y a de 0 à 3 $a$.
   5. $b^*a^*$. Dès qu'un $a$ apparaît, aucun $b$ ne peut venir après, sinon $ab$ apparaîtrait quelque part. Donc tous les $b$ viennent d'abord.

   Vérification de (5) : $ba$ et $bbaa$ y sont, $aba$ n'y est pas.

   </details>
7. (Diapos du chapitre 2, exercice 3.) Sur $\Sigma = \{a, b\}$, donne une représentation formelle : (1) des palindromes ; (2) des mots de longueur paire ; (3) des mots avec un nombre impair de $b$ ; (4) des mots de longueur inférieure à 8 avec un nombre pair de $a$.
   <details><summary>Solution</summary>

   1. $\{w \in \Sigma^* \mid w^R = w\}$. Aucune ER n'existe : ce langage n'est pas régulier. Prends $w = a^pba^p$ dans le lemme de pompage. Pomper $y$ dans le premier bloc donne $a^{p-k}ba^p$, qui n'est pas un palindrome.
   2. $\{w \in \Sigma^* \mid \lvert w\rvert \% 2 = 0\}$, ou l'ER $((a+b)(a+b))^*$. Chaque bloc ajoute deux lettres.
   3. $\{w \in \Sigma^* \mid \lvert w\rvert_b \% 2 = 1\}$, ou l'ER $a^*ba^*(ba^*ba^*)^*$. Un $b$ d'abord, puis les $b$ vont par deux.
   4. $\{w \in \Sigma^* \mid \lvert w\rvert < 8 \text{ et } \lvert w\rvert_a \% 2 = 0\}$. Ce langage est fini (128 mots), donc il est régulier. Une ER devrait tous les lister avec $+$, donc la forme en compréhension est la réponse utile.

   </details>
