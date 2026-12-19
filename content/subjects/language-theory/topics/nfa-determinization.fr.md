---
id: nfa-determinization
title: Automates non déterministes (AFN) et déterminisation
lang: fr
---

## Learn

Un AFD doit avoir exactement une flèche par état et par lettre. Cette règle rend les automates pénibles à dessiner, par exemple pour une union ou pour « finit par $ab$ ». Un **automate fini non déterministe** (AFN) lève cette règle : un état peut n'avoir aucune flèche pour une lettre, ou en avoir plusieurs.

Cette leçon couvre la définition d'un AFN, la façon dont il accepte un mot, et la **déterminisation**, qui transforme tout AFN en un AFD qui accepte le même langage.

### La définition formelle

Un AFN est un quintuple $(S, \Sigma, \rho, \iota, F)$ :

- $S$ est un ensemble fini d'états, et $\Sigma$ est l'alphabet.
- $\rho \subseteq S \times \Sigma \times S$ est l'ensemble des transitions.
- $\iota \in S$ est l'état initial, et $F \subseteq S$ est l'ensemble des états finaux.

Seule $\rho$ diffère d'un AFD. Une transition est un triplet $(s, a, t)$ : depuis $s$, lire $a$ peut mener à $t$. Deux triplets $(s, a, t)$ et $(s, a, t')$ peuvent exister tous les deux, et une paire $(s, a)$ peut n'avoir aucun triplet.

**Exemple du cours.** L'automate $M$ a les états $s_0$ à $s_6$, l'état initial $s_0$ et les états finaux $\{s_1, s_4, s_6\}$. Ses transitions sont :

$$
\rho = \{(s_0,a,s_1), (s_0,a,s_2), (s_2,a,s_1), (s_2,b,s_3), (s_2,b,s_5), (s_3,b,s_4), (s_5,a,s_6), (s_5,b,s_5), (s_6,a,s_6), (s_6,a,s_2)\}
$$

```graph
s0 at 0 1
s1 at 1.4 0
s2 at 1.4 1
s3 at 2.8 1
s4 at 4.2 1
s5 at 1.4 2.3
s6 at 2.8 2.3
start s0
final s1 s4 s6
s0 -> s1 a
s0 -> s2 a
s2 -> s1 a
s2 -> s3 b
s2 -> s5 b
s3 -> s4 b
s5 -> s6 a
s5 -> s5 b
s6 -> s6 a
s6 -> s2 a
```
<p class="caption">Depuis $s_0$, la lettre $a$ a deux flèches, et $s_1$ n'en a aucune. Les deux sont permis dans un AFN.</p>

Le premier dessin du chapitre n'a pas de flèche de $s_6$ vers $s_2$. L'exemple d'acceptation utilise $M$, avec cette flèche, donc cette leçon utilise $M$ partout.

<details><summary>Vérifie-toi : (s2, b) est-il ambigu dans M ? (s4, a) est-il complet ?</summary>

$(s_2, b)$ est ambigu : il mène à $s_3$ et à $s_5$. $(s_4, a)$ n'a aucune transition, donc $M$ n'est pas complet non plus. Dans un AFN, les deux sont permis.

</details>

### Accepter un mot : suivre tous les chemins à la fois

Le mot doit être lu jusqu'au bout, comme pour un AFD. Un AFN **accepte** un mot si **au moins un** chemin lit tout le mot et finit dans un état final. Les autres chemins peuvent bloquer ou finir ailleurs : ça ne compte pas.

Essayer les chemins un par un est long. À la place, garde l'**ensemble** des états qu'on peut atteindre après chaque lettre. Commence par $\{s_0\}$. Pour chaque lettre, rassemble tous les états atteignables depuis l'ensemble courant.

```graph
s0 at 0 1
s1 at 1.4 0
s2 at 1.4 1
s3 at 2.8 1
s4 at 4.2 1
s5 at 1.4 2.3
s6 at 2.8 2.3
start s0
final s1 s4 s6
s0 -> s1 a
s0 -> s2 a
s2 -> s1 a
s2 -> s3 b
s2 -> s5 b
s3 -> s4 b
s5 -> s6 a
s5 -> s5 b
s6 -> s6 a
s6 -> s2 a
step: On lit $abbbaa$. Avant toute lettre, l'ensemble est $\{s_0\}$.
focus s0
step: $a$ : depuis $s_0$ on peut aller en $s_1$ ou en $s_2$. Ensemble $\{s_1, s_2\}$.
plain s0
focus s1 s2 s0-s1 s0-s2
step: $b$ : $s_1$ n'a pas de flèche $b$, ce chemin bloque. $s_2$ va en $s_3$ ou en $s_5$. Ensemble $\{s_3, s_5\}$.
plain s1 s2 s0-s1 s0-s2
focus s3 s5 s2-s3 s2-s5
step: $b$ : $s_3$ va en $s_4$, et $s_5$ reste en $s_5$. Ensemble $\{s_4, s_5\}$.
plain s3 s2-s3 s2-s5
focus s4 s5 s3-s4 s5-s5
step: $b$ : $s_4$ bloque. $s_5$ reste en $s_5$. Ensemble $\{s_5\}$.
plain s4 s3-s4
step: $a$ : $s_5$ va en $s_6$. Ensemble $\{s_6\}$.
plain s5 s5-s5
focus s6 s5-s6
step: $a$ : $s_6$ va en $s_6$ ou en $s_2$. Ensemble $\{s_2, s_6\}$. Il contient l'état final $s_6$, donc $abbbaa$ est **accepté**.
plain s5-s6
focus s2 s6-s6 s6-s2
good s6
```

Le cours écrit toute l'exécution sur une ligne :

$$
\{s_0\} \xrightarrow{a} \{s_1, s_2\} \xrightarrow{b} \{s_3, s_5\} \xrightarrow{b} \{s_4, s_5\} \xrightarrow{b} \{s_5\} \xrightarrow{a} \{s_6\} \xrightarrow{a} \{s_2, s_6\}
$$

Un chemin acceptant est $s_0 \xrightarrow{a} s_2 \xrightarrow{b} s_5 \xrightarrow{b} s_5 \xrightarrow{b} s_5 \xrightarrow{a} s_6 \xrightarrow{a} s_6$. Un autre chemin finit en $s_2$, qui n'est pas final, mais un seul bon chemin suffit.

Pour $abbbb$, les ensembles sont $\{s_0\}, \{s_1, s_2\}, \{s_3, s_5\}, \{s_4, s_5\}, \{s_5\}, \{s_5\}$. Le dernier ensemble n'a aucun état final, donc $abbbb$ est **rejeté**.

<details><summary>Vérifie-toi : aa est-il accepté par M ? Et aaa ?</summary>

$aa$ : $\{s_0\} \to \{s_1, s_2\} \to \{s_1\}$. $s_1$ est final, donc $aa$ est accepté. $aaa$ : depuis $\{s_1\}$, aucune flèche ne lit $a$, donc l'ensemble devient $\emptyset$. Un ensemble vide ne contient jamais d'état final, donc $aaa$ est rejeté.

</details>

### Pourquoi déterminiser ?

Un AFN est facile à dessiner, mais un programme ne peut pas « deviner » le bon chemin. La **déterminisation** construit un AFD qui accepte exactement le même langage. Son idée clé : **un état de l'AFD représente un ensemble d'états de l'AFN**, l'ensemble que tu as calculé à la main plus haut.

La méthode s'appelle la **construction par sous-ensembles** :

1. L'état initial de l'AFD est l'ensemble des états initiaux de l'AFN.
2. Pour chaque nouvel ensemble $E$ et chaque lettre $x$, réunis toutes les destinations : $\delta_{AFD}(E, x) = \bigcup_{q \in E} \delta_{AFN}(q, x)$.
3. Chaque nouvel ensemble devient un nouvel état de l'AFD.
4. Répète jusqu'à ce qu'aucun nouvel ensemble n'apparaisse.
5. Un état de l'AFD est final s'il contient au moins un état final de l'AFN.

Quand aucune transition n'est possible, l'union vaut $\emptyset$. Cet ensemble vide est l'**état puits** de l'AFD : il n'est pas final, et il va vers lui-même sur chaque lettre.

### Exemple résolu : l'AFN du cours

**Énoncé.** Déterminise cet AFN sur $\Sigma = \{a, b, c\}$. Il a deux états initiaux, $S_1$ et $S_2$, et un état final, $S_4$.

```graph
S1 at 0 0
S2 at 0 2
S3 at 1.6 1
S4 at 3.2 1
start S1 S2
final S4
S1 -> S1 a
S1 -> S3 a
S2 -> S2 b
S2 -> S3 b
S3 -> S3 c
S3 -> S4 c
```
<p class="caption">L'AFN du cours. $S_1$ a deux flèches $a$, $S_2$ deux flèches $b$, $S_3$ deux flèches $c$.</p>

La définition permet un seul état initial, mais cet exemple en a deux. La méthode ne change pas : l'AFD part de l'ensemble de tous les états initiaux.

**Étape 1 : l'état initial.** $A = \{S_1, S_2\}$.

**Étape 2 : les lignes, un nouvel ensemble à la fois.** Applique la formule sur chaque lettre. Chaque nouvel ensemble reçoit un nom.

```steps
step: Pars de $A = \{S_1, S_2\}$. Avec $a$ : $\delta(S_1,a) \cup \delta(S_2,a) = \{S_1,S_3\} \cup \emptyset$. Avec $b$ : $\emptyset \cup \{S_2,S_3\}$. Avec $c$ : $\emptyset \cup \emptyset = \emptyset$.

| État AFD | a | b | c |
| --- | --- | --- | --- |
| $A=\{S_1,S_2\}$ | <mark>$B=\{S_1,S_3\}$</mark> | <mark>$C=\{S_2,S_3\}$</mark> | $\emptyset$ |

step: $B = \{S_1, S_3\}$ : $a$ donne $\{S_1, S_3\} = B$, $b$ donne $\emptyset$, $c$ donne $\emptyset \cup \{S_3,S_4\}$, un nouvel ensemble $D$.

| État AFD | a | b | c |
| --- | --- | --- | --- |
| $A=\{S_1,S_2\}$ | $B$ | $C$ | $\emptyset$ |
| $B=\{S_1,S_3\}$ | $B$ | $\emptyset$ | <mark>$D=\{S_3,S_4\}$</mark> |

step: $C = \{S_2, S_3\}$ : $a$ donne $\emptyset$, $b$ donne $\{S_2, S_3\} = C$, $c$ donne $\{S_3, S_4\} = D$.

| État AFD | a | b | c |
| --- | --- | --- | --- |
| $A=\{S_1,S_2\}$ | $B$ | $C$ | $\emptyset$ |
| $B=\{S_1,S_3\}$ | $B$ | $\emptyset$ | $D$ |
| $C=\{S_2,S_3\}$ | $\emptyset$ | <mark>$C$</mark> | <mark>$D$</mark> |

step: $D = \{S_3, S_4\}$ : seul $S_3$ lit $c$, donc $c$ donne $D$ et le reste donne $\emptyset$. $D$ contient $S_4$, donc $D$ est final. Le puits $\emptyset$ va vers lui-même.

| État AFD | a | b | c | Final ? |
| --- | --- | --- | --- | --- |
| $\to A=\{S_1,S_2\}$ | $B$ | $C$ | $\emptyset$ | non |
| $B=\{S_1,S_3\}$ | $B$ | $\emptyset$ | $D$ | non |
| $C=\{S_2,S_3\}$ | $\emptyset$ | $C$ | $D$ | non |
| $* D=\{S_3,S_4\}$ | $\emptyset$ | $\emptyset$ | <mark>$D$</mark> | <mark>oui</mark> |
| $\emptyset$ | $\emptyset$ | $\emptyset$ | $\emptyset$ | non |
```

**Étape 3 : dessine l'AFD.** Aucun nouvel ensemble n'est apparu à la dernière ligne, donc on s'arrête.

```graph
A as "{S1,S2}" at 0 1
B as "{S1,S3}" at 1.8 0
C as "{S2,S3}" at 1.8 2
D as "{S3,S4}" at 3.6 1
start A
final D
A -> B a
A -> C b
B -> B a
C -> C b
B -> D c
C -> D c
D -> D c
```
<p class="caption">L'AFD. Chaque flèche manquante va vers le puits $\emptyset$, omis pour alléger le dessin.</p>

**Vérification.** Teste $aac$ sur les deux machines. Dans l'AFN, $S_1 \xrightarrow{a} S_1 \xrightarrow{a} S_3 \xrightarrow{c} S_4$ est un chemin acceptant. Dans l'AFD, $A \xrightarrow{a} B \xrightarrow{a} B \xrightarrow{c} D$, final. Les deux acceptent. Le mot $ab$ fait $A \to B \to \emptyset$, rejeté dans les deux.

Le cours ne demande pas le langage, mais la table le montre : un ou plusieurs $a$, ou un ou plusieurs $b$, puis un ou plusieurs $c$. C'est $(a^+ + b^+)\,c^+$.

<details><summary>Vérifie-toi : pourquoi D est-il final, et pourquoi A, B et C ne le sont-ils pas ?</summary>

$D = \{S_3, S_4\}$ contient $S_4$, un état final de l'AFN. $A$, $B$ et $C$ ne contiennent que $S_1$, $S_2$ et $S_3$, dont aucun n'est final.

</details>

### Les AFN ne sont pas plus puissants

Pour tout AFN, il existe un AFD qui accepte exactement le même langage. Autoriser le non-déterminisme n'ajoute donc pas de puissance. Un **langage régulier** est un langage reconnu par un automate fini, déterministe ou non.

Le prix, c'est la taille. Un AFN à $n$ états a $2^n$ sous-ensembles, donc l'AFD peut avoir jusqu'à $2^n$ états. En pratique, construis seulement les ensembles atteints depuis le départ, comme plus haut.

### Erreurs fréquentes

- **Oublier une destination.** Pour un ensemble $E$, fais l'union sur tous les états de $E$, pas seulement le premier.
- **Déclarer un ensemble final seulement si tous ses états sont finaux.** Un seul état final de l'AFN suffit.
- **Oublier l'ensemble vide.** $\emptyset$ est le puits de l'AFD. Écris-le dans la table, ou dis que chaque flèche manquante y va.
- **Rejeter un mot parce qu'un chemin bloque.** Un AFN accepte si au moins un chemin finit dans un état final.
- **Construire les $2^n$ sous-ensembles.** Pars de l'ensemble initial et ajoute seulement les ensembles qui apparaissent.

### En une phrase

Un AFN accepte un mot quand un chemin finit dans un état final, et son AFD prend des ensembles d'états de l'AFN comme états.

## Learn (beginner)

### Ce que tu sauras faire

- Lire un AFN : dire où il est ambigu et où il est incomplet.
- Décider si un AFN accepte un mot, en suivant l'ensemble des états possibles.
- Déterminiser un AFN par sous-ensembles, et écrire la table de l'AFD.
- Dire quels états de l'AFD sont initial, finaux, et lequel est le puits.

### Étape 1 : un automate qui peut hésiter

Dans un AFD, chaque état a exactement une flèche par lettre. Un **automate non déterministe** (AFN, « automate fini non déterministe » dans le cours) assouplit ça. Depuis un état, une lettre peut avoir deux flèches, ou aucune.

Imagine que tu marches en ville avec un plan. Un AFD, c'est une rue avec une sortie par panneau. Un AFN, c'est un carrefour où le même panneau indique deux rues, ou une impasse.

Exemple : dans l'automate $M$ du cours, depuis $s_0$ la lettre $a$ mène à $s_1$ **et** à $s_2$. Depuis $s_1$, aucune flèche ne part.

```graph
s0 at 0 1
s1 at 1.4 0
s2 at 1.4 1
s3 at 2.8 1
s4 at 4.2 1
s5 at 1.4 2.3
s6 at 2.8 2.3
start s0
final s1 s4 s6
s0 -> s1 a
s0 -> s2 a
s2 -> s1 a
s2 -> s3 b
s2 -> s5 b
s3 -> s4 b
s5 -> s6 a
s5 -> s5 b
s6 -> s6 a
s6 -> s2 a
```
<p class="caption">L'automate $M$ du cours. Les états finaux ont un double cercle : $s_1$, $s_4$ et $s_6$.</p>

Le cours écrit chaque flèche comme un **triplet** $(s, a, t)$ : « depuis $s$, en lisant $a$, tu peux aller en $t$ ». L'ensemble de tous les triplets s'appelle $\rho$. Donc $(s_0, a, s_1)$ et $(s_0, a, s_2)$ sont tous les deux dans $\rho$.

<details><summary>Essaie : liste les triplets qui partent de s2.</summary>

$(s_2, a, s_1)$, $(s_2, b, s_3)$ et $(s_2, b, s_5)$. La lettre $b$ a deux flèches, donc $s_2$ est ambigu sur $b$.

</details>

### Étape 2 : quand un mot est-il accepté ?

Tu lis toujours le mot jusqu'au bout, une lettre à la fois. Le mot est **accepté** si **au moins une** façon de suivre les flèches lit toutes les lettres et s'arrête sur un état final.

Un chemin qui tombe dans une impasse meurt, tout simplement. Un chemin qui finit sur un état non final ne compte pas. Un seul bon chemin suffit.

Exemple avec $M$ et le mot $aa$. Un chemin est $s_0 \xrightarrow{a} s_1$, puis bloqué : $s_1$ n'a aucune flèche. Un autre chemin est $s_0 \xrightarrow{a} s_2 \xrightarrow{a} s_1$. Il lit les deux lettres et finit sur $s_1$, qui est final. Donc $aa$ est accepté.

<details><summary>Essaie : la lettre seule a est-elle acceptée par M ?</summary>

Oui. Le chemin $s_0 \xrightarrow{a} s_1$ lit tout le mot et finit sur $s_1$, qui est final. L'autre chemin, qui finit sur $s_2$, n'y change rien.

</details>

### Étape 3 : suivre un ensemble d'états, pas un seul état

Essayer tous les chemins à la main devient vite confus. À la place, écris après chaque lettre l'**ensemble** de tous les états où tu pourrais être. Chaque nouvel ensemble vient du précédent : pour chacun de ses états, suis toutes les flèches de la lettre suivante.

| Déjà lu | États possibles | Pourquoi |
| --- | --- | --- |
| rien | $\{s_0\}$ | le départ |
| $a$ | $\{s_1, s_2\}$ | $s_0$ a deux flèches $a$ |
| $ab$ | $\{s_3, s_5\}$ | $s_1$ bloque, $s_2$ a deux flèches $b$ |
| $abb$ | $\{s_4, s_5\}$ | $s_3 \to s_4$, $s_5 \to s_5$ |
| $abbb$ | $\{s_5\}$ | $s_4$ bloque |
| $abbba$ | $\{s_6\}$ | $s_5 \to s_6$ |
| $abbbaa$ | $\{s_2, s_6\}$ | $s_6 \to s_6$ et $s_6 \to s_2$ |

À la fin, cherche un état final dans l'ensemble. $\{s_2, s_6\}$ contient $s_6$, donc $abbbaa$ est accepté. Si l'ensemble n'a pas d'état final, ou s'il est vide ($\emptyset$), le mot est rejeté.

<details><summary>Essaie : suis abbbb. Accepté ?</summary>

Les ensembles sont $\{s_0\}$, $\{s_1, s_2\}$, $\{s_3, s_5\}$, $\{s_4, s_5\}$, $\{s_5\}$, $\{s_5\}$. Le dernier ne contient que $s_5$, qui n'est pas final. Donc $abbbb$ est rejeté.

</details>

### Étape 4 : l'idée de la déterminisation

Regarde encore l'étape 3 : chaque ensemble d'états se comporte comme **un seul** état d'un AFD. Depuis un ensemble et une lettre, il y a exactement un ensemble suivant. On peut donc construire un AFD dont les états sont ces ensembles. C'est la **déterminisation**, aussi appelée **construction par sous-ensembles**.

La formule du cours dit la même chose en symboles. Avec $E$ un ensemble d'états de l'AFN et $x$ une lettre :

$$
\delta_{AFD}(E, x) = \bigcup_{q \in E} \delta_{AFN}(q, x)
$$

Lis-la ainsi : « depuis chaque état $q$ de $E$, suis les flèches $x$, et mets toutes les arrivées ensemble ».

<details><summary>Essaie : dans M, quel est le mouvement de l'AFD depuis {s3, s5} sur b ?</summary>

Depuis $s_3$, $b$ donne $\{s_4\}$. Depuis $s_5$, $b$ donne $\{s_5\}$. L'union est $\{s_4, s_5\}$, le même ensemble que dans la table de l'étape 3.

</details>

### Étape 5 : départ, états finaux et puits

Trois règles terminent l'AFD :

- **Départ.** Le premier état de l'AFD est l'ensemble des états initiaux de l'AFN. Souvent un seul état, comme $\{q_0\}$. L'exemple du cours en a deux, donc il part de $\{S_1, S_2\}$.
- **Final.** Un état de l'AFD est final s'il contient **au moins un** état final de l'AFN.
- **Puits.** Quand aucune flèche n'existe, l'union est l'ensemble vide $\emptyset$. C'est un état normal de l'AFD : non final, et il va vers lui-même sur chaque lettre.

<details><summary>Essaie : dans un AFN dont l'état final est S4, {S3, S4} et {S1, S3} sont-ils finaux ?</summary>

$\{S_3, S_4\}$ est final, car il contient $S_4$. $\{S_1, S_3\}$ ne l'est pas, car ni $S_1$ ni $S_3$ n'est final.

</details>

### Étape 6 : l'exemple du cours, ligne par ligne

L'AFN du cours lit $\{a, b, c\}$. $S_1$ et $S_2$ sont initiaux, $S_4$ est final. Ses flèches : $S_1 \xrightarrow{a} S_1$, $S_1 \xrightarrow{a} S_3$, $S_2 \xrightarrow{b} S_2$, $S_2 \xrightarrow{b} S_3$, $S_3 \xrightarrow{c} S_3$, $S_3 \xrightarrow{c} S_4$.

Remplis une ligne par nouvel ensemble. Un nouvel ensemble va en bas de la table et attend son tour.

| État AFD | a | b | c | D'où viennent les nouveaux ensembles |
| --- | --- | --- | --- | --- |
| $A = \{S_1, S_2\}$ | $B$ | $C$ | $\emptyset$ | $a$ : seul $S_1$ lit $a$, ce qui donne $\{S_1, S_3\} = B$. $b$ : seul $S_2$, ce qui donne $\{S_2, S_3\} = C$ |
| $B = \{S_1, S_3\}$ | $B$ | $\emptyset$ | $D$ | $c$ : seul $S_3$ lit $c$, ce qui donne $\{S_3, S_4\} = D$ |
| $C = \{S_2, S_3\}$ | $\emptyset$ | $C$ | $D$ | rien de nouveau |
| $D = \{S_3, S_4\}$ | $\emptyset$ | $\emptyset$ | $D$ | rien de nouveau : on s'arrête |

$A$ est le départ. $D$ est le seul état final, car il contient $S_4$. Chaque case $\emptyset$ va vers le puits.

```graph
A as "{S1,S2}" at 0 1
B as "{S1,S3}" at 1.8 0
C as "{S2,S3}" at 1.8 2
D as "{S3,S4}" at 3.6 1
start A
final D
A -> B a
A -> C b
B -> B a
C -> C b
B -> D c
C -> D c
D -> D c
step: Commence par l'ensemble des états initiaux, $A = \{S_1, S_2\}$.
focus A
dim B C D A-B A-C B-B C-C B-D C-D D-D
step: Ligne $A$ : $a$ mène au nouvel ensemble $B$, $b$ au nouvel ensemble $C$.
plain B C A-B A-C
focus B C
step: Lignes $B$ et $C$ : elles bouclent sur leur propre lettre, et $c$ mène au nouvel ensemble $D$.
plain D B-B C-C B-D C-D
focus D
step: Ligne $D$ : $c$ boucle sur $D$. Aucun nouvel ensemble n'est apparu, donc l'AFD est fini. $D$ contient $S_4$, donc il est final.
plain D-D
good D
```

<details><summary>Essaie : quel état de l'AFD atteins-tu avec bbc ? Le mot est-il accepté ?</summary>

$A \xrightarrow{b} C \xrightarrow{b} C \xrightarrow{c} D$. $D$ est final, donc $bbc$ est accepté. Dans l'AFN, le chemin $S_2 \to S_2 \to S_3 \to S_4$ le confirme.

</details>

### Méthode pour l'examen : un mot est-il accepté par un AFN ?

1. Écris l'ensemble des états initiaux.
2. Pour chaque lettre, rassemble tous les états atteignables depuis l'ensemble courant avec cette lettre. Un état sans flèche n'ajoute rien.
3. Si l'ensemble devient $\emptyset$, arrête : le mot est rejeté.
4. À la fin, le mot est accepté si l'ensemble contient un état final. Donne un chemin acceptant comme preuve.

### Méthode pour l'examen : déterminiser un AFN

1. État de départ : l'ensemble des états initiaux. Donne-lui un nom, $A$.
2. Prends l'ensemble suivant de la liste. Pour chaque lettre, fais l'union des arrivées depuis chacun de ses états.
3. Une union jamais vue devient un nouvel état en bas de la liste. Nomme-la.
4. Répète jusqu'à ce que chaque ensemble de la liste ait sa ligne.
5. Marque le départ (le premier ensemble) et les finaux (ensembles avec un état final de l'AFN).
6. Écris $\emptyset$ comme puits, ou dis que les flèches manquantes y vont. Puis dessine l'AFD.

### Exercice type examen, résolu lentement

**Exercice.** Sur $\{a, b\}$, un AFN a les états $q_0$ (initial), $q_1$ et $q_2$ (final). Ses flèches sont $q_0 \xrightarrow{a} q_0$, $q_0 \xrightarrow{b} q_0$, $q_0 \xrightarrow{a} q_1$ et $q_1 \xrightarrow{b} q_2$.

1. Pourquoi n'est-il pas déterministe ?
2. $bab$ est-il accepté ? Et $aba$ ?
3. Déterminise-le.
4. Quel langage reconnaît-il ?

```graph
q0 at 0 0
q1 at 1.6 0
q2 at 3.2 0
start q0
final q2
q0 -> q0 a,b
q0 -> q1 a
q1 -> q2 b
```
<p class="caption">L'AFN de l'exercice. Depuis $q_0$, la lettre $a$ a deux flèches.</p>

**1. Pas déterministe.** Depuis $q_0$, $a$ mène à $q_0$ et à $q_1$ : c'est ambigu. De plus, $q_1$ n'a pas de flèche $a$ et $q_2$ n'a aucune flèche : il n'est pas complet. Une raison suffit, mais donne les deux.

**2. Deux mots.** Pour $bab$ : $\{q_0\} \xrightarrow{b} \{q_0\} \xrightarrow{a} \{q_0, q_1\} \xrightarrow{b} \{q_0, q_2\}$. L'ensemble contient $q_2$, donc $bab$ est accepté, avec le chemin $q_0 \to q_0 \to q_1 \to q_2$. Pour $aba$ : $\{q_0\} \to \{q_0, q_1\} \to \{q_0, q_2\} \to \{q_0, q_1\}$. Aucun état final, donc $aba$ est rejeté.

**3. Déterminiser.** Pars de $A = \{q_0\}$, puis remplis les lignes.

| État AFD | a | b | Pourquoi |
| --- | --- | --- | --- |
| $\to A = \{q_0\}$ | $B = \{q_0, q_1\}$ | $A$ | $q_0$ lit $a$ vers $q_0$ et $q_1$, et $b$ vers $q_0$ |
| $B = \{q_0, q_1\}$ | $B$ | $C = \{q_0, q_2\}$ | $b$ : $q_0$ donne $q_0$, $q_1$ donne $q_2$ |
| $* C = \{q_0, q_2\}$ | $B$ | $A$ | $q_2$ n'a aucune flèche, donc seul $q_0$ compte |

Aucun nouvel ensemble n'apparaît à la ligne $C$, donc on s'arrête. $C$ contient $q_2$, donc il est final. Aucune case ne vaut $\emptyset$, donc cet AFD n'a pas besoin de puits.

```graph
A as "{q0}" at 0 1
B as "{q0,q1}" at 1.8 0
C as "{q0,q2}" at 3.6 1
start A
final C
A -> A b
A -> B a
B -> B a
B -> C b
C -> B a
C -> A b
step: L'AFD fini. Teste $bab$ dessus : $A$, puis $A$ sur $b$.
focus A A-A
step: $a$ mène en $B$.
plain A A-A
focus B A-B
step: $b$ mène en $C$, qui est final. Accepté, comme à la question 2.
plain B A-B
focus C B-C
good C
```

**4. Le langage.** La seule façon d'atteindre $q_2$ est de lire $a$ puis $b$ comme deux dernières lettres, et $q_0$ lit n'importe quoi avant. L'AFN reconnaît donc les mots qui **finissent par $ab$** : $(a + b)^*ab$.

**Vérification.** $ab$ fait $A \to B \to C$, accepté. $abb$ continue de $C$ vers $A$, rejeté : il finit par $bb$. Les deux réponses collent avec « finit par $ab$ ».

### À retenir

- Un AFN accepte un mot si **au moins un** chemin finit sur un état final.
- Suis l'**ensemble** des états possibles, lettre par lettre.
- État de l'AFD = ensemble d'états de l'AFN. Départ = ensemble des états initiaux.
- Un ensemble est final s'il contient **un** état final de l'AFN.
- $\emptyset$ est le puits : non final, il boucle sur chaque lettre.
- Tout AFN a un AFD équivalent, avec parfois jusqu'à $2^n$ états.

## Key points

- AFN $= (S, \Sigma, \rho, \iota, F)$ avec $\rho \subseteq S \times \Sigma \times S$, un ensemble de triplets $(s, a, t)$.
- Une paire (état, lettre) peut avoir zéro, une ou plusieurs flèches.
- Un mot est accepté si un chemin le lit en entier et finit dans $F$.
- Suis l'ensemble des états atteignables après chaque lettre. Accepte si le dernier ensemble rencontre $F$.
- Construction par sous-ensembles : $\delta_{AFD}(E, x) = \bigcup_{q \in E} \delta_{AFN}(q, x)$, à partir de l'ensemble des états initiaux.
- Un état de l'AFD est final s'il contient un état final de l'AFN. $\emptyset$ est le puits.
- AFN et AFD reconnaissent les mêmes langages, les langages réguliers. L'AFD peut avoir jusqu'à $2^n$ états.

## Cards

Q: Qu'autorise un AFN qu'un AFD n'autorise pas ?
A: Pour un état et une lettre, zéro flèche ou plusieurs flèches.

Q: Les cinq composantes d'un AFN dans le cours ?
A: $(S, \Sigma, \rho, \iota, F)$ : états, alphabet, ensemble des transitions $\rho \subseteq S \times \Sigma \times S$, état initial, états finaux.

Q: Que signifie le triplet $(s, a, t)$ dans $\rho$ ?
A: Depuis l'état $s$, lire $a$ peut mener à l'état $t$.

Q: Quand un AFN accepte-t-il un mot ?
A: Quand au moins un chemin lit tout le mot et finit dans un état final.

Q: Comment tester un mot sur un AFN à la main ?
A: Suis l'ensemble des états atteignables après chaque lettre, puis regarde si le dernier ensemble contient un état final.

Q: L'ensemble des états possibles devient $\emptyset$. Que devient le mot ?
A: Il est rejeté : aucun chemin ne peut continuer, et $\emptyset$ ne contient aucun état final.

Q: Dans la construction par sous-ensembles, qu'est-ce qu'un état de l'AFD ?
A: Un ensemble d'états de l'AFN.

Q: État initial de l'AFD déterminisé ?
A: L'ensemble des états initiaux de l'AFN, par exemple $\{S_1, S_2\}$ dans l'exemple du cours.

Q: Formule d'un mouvement de l'AFD dans la construction par sous-ensembles ?
A: $\delta_{AFD}(E, x) = \bigcup_{q \in E} \delta_{AFN}(q, x)$ : l'union des arrivées depuis chaque état de $E$.

Q: Quand un ensemble est-il final dans l'AFD déterminisé ?
A: Quand il contient au moins un état final de l'AFN.

Q: Quel est le rôle de $\emptyset$ dans l'AFD déterminisé ?
A: C'est le puits : non final, il va vers lui-même sur chaque lettre.

Q: Quand la construction par sous-ensembles s'arrête-t-elle ?
A: Quand chaque ensemble de la table a sa ligne et qu'aucun nouvel ensemble n'apparaît.

Q: Les AFN sont-ils plus puissants que les AFD ?
A: Non. Tout AFN a un AFD qui accepte le même langage. Les deux reconnaissent exactement les langages réguliers.

Q: Jusqu'à combien d'états peut avoir l'AFD d'un AFN à $n$ états ?
A: $2^n$, un par sous-ensemble d'états.

Q: Exemple du cours : table de l'AFD de l'AFN d'initiaux $S_1, S_2$ et de final $S_4$ ?
A: $A=\{S_1,S_2\}$ : $a \to B$, $b \to C$. $B=\{S_1,S_3\}$ : $a \to B$, $c \to D$. $C=\{S_2,S_3\}$ : $b \to C$, $c \to D$. $D=\{S_3,S_4\}$ final : $c \to D$. Tout le reste va vers $\emptyset$.

Q: AFD de l'AFN pour « finit par $ab$ » ($q_0$ boucle, $q_0 \xrightarrow{a} q_1 \xrightarrow{b} q_2$) ?
A: $\{q_0\}$ : $a \to \{q_0,q_1\}$, $b \to \{q_0\}$. $\{q_0,q_1\}$ : $a \to$ lui-même, $b \to \{q_0,q_2\}$. $\{q_0,q_2\}$ final : $a \to \{q_0,q_1\}$, $b \to \{q_0\}$.

## Quiz

### Un AFN accepte un mot quand :
- [ ] Tous les chemins finissent dans un état final
- [x] Au moins un chemin lit tout le mot et finit dans un état final
- [ ] Aucun chemin ne bloque
> Un seul bon chemin suffit. Les chemins qui bloquent ou finissent ailleurs ne comptent pas.

### Dans la construction par sous-ensembles, un ensemble d'états de l'AFN est final quand :
- [ ] Tous ses états sont finaux
- [x] Il contient au moins un état final
- [ ] C'est le dernier ensemble créé
> L'ensemble veut dire « on peut être dans n'importe lequel de ces états », donc un état final suffit.

### Depuis l'ensemble $\{s_3, s_5\}$ de $M$, quel ensemble donne $b$ ?
- [ ] $\{s_4\}$
- [x] $\{s_4, s_5\}$
- [ ] $\{s_5\}$
> $s_3$ va en $s_4$ et $s_5$ va en $s_5$. Fais l'union.

### Qu'est-ce que $\emptyset$ dans un AFD déterminisé ?
- [ ] L'état initial
- [ ] Un état final
- [x] Le puits, atteint quand aucune flèche n'existe
> Il n'est pas final et il boucle sur chaque lettre.

## Practice

1. Avec l'automate $M$ de la leçon, suis les ensembles d'états pour $aab$ et pour $abba$. Lequel est accepté ?
   <details><summary>Solution</summary>

   $aab$ : $\{s_0\} \to \{s_1, s_2\} \to \{s_1\} \to \emptyset$. $s_1$ n'a pas de flèche $b$, donc l'ensemble est vide : rejeté.

   $abba$ : $\{s_0\} \to \{s_1, s_2\} \to \{s_3, s_5\} \to \{s_4, s_5\} \to \{s_6\}$. Le $a$ bloque $s_4$ et mène $s_5$ en $s_6$. $s_6$ est final : accepté, avec le chemin $s_0 \to s_2 \to s_5 \to s_5 \to s_6$.

   </details>
2. Sur $\{a, b\}$, un AFN a $q_0$ initial, $q_2$ final, et les flèches $q_0 \xrightarrow{a,b} q_0$, $q_0 \xrightarrow{a} q_1$, $q_1 \xrightarrow{a} q_2$, $q_2 \xrightarrow{a,b} q_2$. Déterminise-le et donne son langage.
   <details><summary>Solution</summary>

   | État AFD | a | b |
   | --- | --- | --- |
   | $\to A = \{q_0\}$ | $B = \{q_0, q_1\}$ | $A$ |
   | $B = \{q_0, q_1\}$ | $C = \{q_0, q_1, q_2\}$ | $A$ |
   | $* C = \{q_0, q_1, q_2\}$ | $C$ | $D = \{q_0, q_2\}$ |
   | $* D = \{q_0, q_2\}$ | $C$ | $D$ |

   Ligne $B$ sur $b$ : $q_0$ donne $q_0$ et $q_1$ n'a pas de flèche $b$, donc $\{q_0\} = A$. $C$ et $D$ contiennent $q_2$, donc ils sont finaux. Le langage est celui des mots qui contiennent $aa$. $C$ et $D$ se comportent pareil, donc la minimisation les fusionnerait en un seul état final.

   </details>
3. Sur $\{0, 1\}$, un AFN a $p_0$ initial, $p_2$ final, et les flèches $p_0 \xrightarrow{0,1} p_0$, $p_0 \xrightarrow{1} p_1$, $p_1 \xrightarrow{0,1} p_2$. Déterminise-le. Quels mots accepte-t-il ?
   <details><summary>Solution</summary>

   | État AFD | 0 | 1 |
   | --- | --- | --- |
   | $\to A = \{p_0\}$ | $A$ | $B = \{p_0, p_1\}$ |
   | $B = \{p_0, p_1\}$ | $C = \{p_0, p_2\}$ | $D = \{p_0, p_1, p_2\}$ |
   | $* C = \{p_0, p_2\}$ | $A$ | $B$ |
   | $* D = \{p_0, p_1, p_2\}$ | $C$ | $D$ |

   $p_2$ n'a aucune flèche, donc il n'ajoute rien à une union. Les finaux sont $C$ et $D$. L'AFN accepte les mots dont l'avant-dernière lettre est $1$, comme $10$ et $0111$.

   </details>
4. Un AFN sur $\{a, b\}$ a $1$ initial, $3$ final, et les flèches $1 \xrightarrow{a} 2$, $1 \xrightarrow{a} 3$, $2 \xrightarrow{b} 1$. Déterminise-le, avec le puits.
   <details><summary>Solution</summary>

   | État AFD | a | b |
   | --- | --- | --- |
   | $\to A = \{1\}$ | $B = \{2, 3\}$ | $\emptyset$ |
   | $* B = \{2, 3\}$ | $\emptyset$ | $A$ |
   | $\emptyset$ | $\emptyset$ | $\emptyset$ |

   Depuis $\{2, 3\}$, seul 2 lit $b$, pour revenir en 1. $B$ contient 3, donc il est final. Le langage est $(ab)^*a$ : $a$, $aba$, $ababa$, et ainsi de suite.

   </details>
5. (TD 3, exercice 3.) Un AFN $M$ sur $\{a, b\}$ a $q_0$ initial et $q_2$ final. Transitions : $\delta(q_0, a) = \{q_0, q_1\}$, $\delta(q_0, b) = \{q_0\}$, $\delta(q_1, b) = \{q_2\}$, $\delta(q_2, a) = \{q_2\}$, les autres vides. Calcule les ensembles d'états atteints pendant la lecture de $aab$, puis teste $bbb$.
   <details><summary>Solution</summary>

   | Déjà lu | Ensemble | Comment |
   | --- | --- | --- |
   | $\varepsilon$ | $\{q_0\}$ | départ |
   | $a$ | $\{q_0, q_1\}$ | $\delta(q_0, a)$ |
   | $aa$ | $\{q_0, q_1\}$ | $\{q_0, q_1\} \cup \emptyset$ |
   | $aab$ | $\{q_0, q_2\}$ | $\{q_0\} \cup \{q_2\}$ |

   Le dernier ensemble contient $q_2$, donc $aab$ est accepté. Pour $bbb$, l'ensemble reste $\{q_0\}$, qui ne contient aucun état final, donc $bbb$ est rejeté. $M$ reconnaît $(a+b)^*ab\,a^*$. L'exercice complet est sur la page du TD 3.

   </details>
