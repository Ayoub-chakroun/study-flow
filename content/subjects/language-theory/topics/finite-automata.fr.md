---
id: finite-automata
title: Automates finis (AFD), tables et déterminisme
lang: fr
---

## Learn

Un **automate** est une machine abstraite qui lit un mot et répond **accepté** ou **rejeté**. Un automate fini lit de gauche à droite, un symbole à la fois, et sa seule mémoire est l'état dans lequel il se trouve. Cela suffit pour les mots-clés, les identificateurs et les nombres, mais pas pour les parenthèses équilibrées.

### Diagramme de transition

Un **diagramme de transition** est un ensemble fini d'états (cercles) et de transitions (flèches) :

- exactement **un état initial**, marqué par une petite flèche ;
- des états **finaux** (acceptants) dessinés en double cercle, il peut y en avoir plusieurs ;
- chaque transition relie deux états (éventuellement le même) et porte un symbole de l'alphabet.

Plusieurs flèches entre les deux mêmes états peuvent être fusionnées en une seule flèche avec des étiquettes empilées. Une étiquette peut aussi désigner un ensemble de symboles, comme `lettre` $= \{a, \dots, z, A, \dots, Z\}$ ou `chiffre` $= \{0, \dots, 9\}$.

### Table de transition

Quand au plus une flèche étiquetée $s$ quitte chaque état, on peut écrire le diagramme sous forme de table. Elle a une ligne par état, une colonne par symbole et une colonne **FIN** (fin du mot). Une flèche manquante s'écrit ERREUR. Dans FIN, un état final reçoit ACCEPTE et les autres ERREUR.

Exemple du cours : un **identificateur** est une lettre suivie de lettres ou de chiffres. États 1 (initial), 2 (erreur), 3 (final).

| État | lettre | chiffre | FIN |
| --- | --- | --- | --- |
| 1 | 3 | 2 | ERREUR |
| 2 | ERREUR | ERREUR | ERREUR |
| 3 | 3 | 3 | ACCEPTE |

`x25` est accepté ($1 \to 3 \to 3 \to 3$). `2x` est rejeté (il commence par un chiffre).

### Complet, non ambigu, déterministe

| Propriété | Signification, pour tout état $e$ et tout symbole $s$ |
| --- | --- |
| **Complètement défini** | **au moins une** transition étiquetée $s$ quitte $e$ |
| **Non ambigu** | **au plus une** transition étiquetée $s$ quitte $e$ |
| **Déterministe** | complet **et** non ambigu : **exactement une** |

Pour rendre complet un diagramme non ambigu, on ajoute un **état poubelle**. C'est un état non final qui boucle sur lui-même pour chaque symbole. On y envoie chaque transition manquante.

Un état d'où aucune flèche ne sort, à part ses propres boucles, est **absorbant** : une fois que la machine y est, elle y reste. La poubelle est absorbante et non finale, donc elle refuse pour de bon. Un état final absorbant accepte pour de bon, comme $q_3$ dans l'AFD de la prof pour « contient $aba$ ».

<figure class="fig">
<svg viewBox="0 0 340 362" role="img" aria-label="Automate avec un état poubelle 4">
<path class="f-line" d="M56.0,40.0 L137.0,40.0"/>
<polygon class="f-head" points="146.0,40.0 135.0,46.0 135.0,34.0"/>
<text class="f-xs" x="60" y="32.0">début</text>
<path class="f-line" d="M155.6,59.2 L99.8,133.6"/>
<polygon class="f-head" points="94.4,140.8 96.2,128.4 105.8,135.6"/>
<text class="f-c f-acc f-halo" x="136" y="113.4">b</text>
<path class="f-line" d="M184.4,59.2 L240.2,133.6"/>
<polygon class="f-head" points="245.6,140.8 234.2,135.6 243.8,128.4"/>
<text class="f-c f-acc f-halo" x="204" y="113.4">a</text>
<path class="f-line" d="M93.7,179.7 L145.5,254.6"/>
<polygon class="f-head" points="150.6,262.0 139.5,256.4 149.3,249.6"/>
<text class="f-c f-acc f-halo" x="111" y="233.9">a, b</text>
<path class="f-line" d="M246.3,179.7 L194.5,254.6"/>
<polygon class="f-head" points="189.4,262.0 190.7,249.6 200.5,256.4"/>
<text class="f-c f-acc f-halo" x="229" y="233.9">b</text>
<path class="f-line" d="M280.0,148.0 C340.0,110.0 340.0,210.0 287.6,176.8"/>
<polygon class="f-head" points="280.0,172.0 292.5,172.8 286.1,183.0"/>
<text class="f-c f-acc f-halo" x="330" y="165.0">a</text>
<path class="f-line" d="M200.0,306.0 C260.0,350.0 80.0,350.0 132.7,311.3"/>
<polygon class="f-head" points="140.0,306.0 134.7,317.3 127.6,307.7"/>
<text class="f-c f-acc f-halo" x="170" y="352.0">a, b</text>
<circle class="f-a" cx="170" cy="40" r="24"/>
<text class="f-b" x="170" y="45.6">1</text>
<circle class="f-a" cx="80" cy="160" r="24"/>
<circle class="f-rule" cx="80" cy="160" r="19"/>
<text class="f-b" x="80" y="165.6">2</text>
<circle class="f-a" cx="260" cy="160" r="24"/>
<text class="f-b" x="260" y="165.6">3</text>
<circle class="f-r" cx="170" cy="290" r="34"/>
<text class="f-b" x="170" y="290.6">4</text>
<text class="f-xs" x="170" y="306.0">poubelle</text>
</svg>
</figure>
<p class="caption">Exercice du cours : ({1, 2, 3, 4}, {a, b}, δ, 1, {2}). L'état 4 est la poubelle. Seul le mot b est accepté.</p>

### La définition formelle

Un **automate fini déterministe** (AFD) est un quintuplet $M = (S, \Sigma, \delta, \iota, F)$ :

- $S$ : un ensemble fini d'états ;
- $\Sigma$ : l'alphabet ;
- $\delta : S \times \Sigma \to S$ : la fonction de transition, définie pour **chaque** couple ;
- $\iota \in S$ : l'état initial ;
- $F \subseteq S$ : les états finaux.

Exemple du cours : $(\{A, B, C\}, \{a, b, c\}, \delta, A, \{A, B\})$. Ses transitions sont dans cette table.

| $\delta$ | a | b | c |
| --- | --- | --- | --- |
| A | B | C | A |
| B | A | B | C |
| C | A | B | C |

On peut aussi écrire $\delta$ comme un ensemble de couples : $\{((A, a), B), ((A, b), C), \dots\}$.

### Accepter un mot

Imagine un **ruban** qui contient le mot, une tête de lecture qui avance vers la droite, et une unité de contrôle qui change d'état. $M$ accepte $x_1 x_2 \dots x_n$ s'il existe des états $s_0, \dots, s_n$ avec $s_0 = \iota$, $\delta(s_{j-1}, x_j) = s_j$ pour tout $j$, et $s_n \in F$.

- Le **mot vide** ($n = 0$) est accepté si et seulement si l'état initial est final.
- $L(M)$ est l'ensemble des mots acceptés par $M$ : le **langage reconnu** par $M$.
- Un langage est **régulier** si et seulement si un AFD le reconnaît.

<visual name="dfa-runner"></visual>

<details><summary>Vérifie-toi : dans l'exemple (A, B, C), le mot « ab » est-il accepté ?</summary>

Oui. $A \xrightarrow{a} B \xrightarrow{b} B$, et $B \in F$. Suis toujours $\delta$ symbole par symbole et ne regarde que l'état où tu termines.

</details>

### Ce que les automates finis ne savent pas faire

Pour vérifier des parenthèses équilibrées, il faut compter : les parenthèses gauches $g$ doivent rester $\ge$ aux droites $d$, et être égales à la fin. Un automate fini a un nombre fixe d'états, donc il ne peut pas compter sans limite. Les automates finis traitent les mots réservés, les identificateurs et les nombres, pas les parenthèses imbriquées ni la structure en blocs.

### Automates non déterministes (AFN)

La suite du chapitre lève les deux restrictions : un **AFN** peut être incomplet et ambigu (plusieurs flèches de même étiquette). Il accepte un mot si **un** chemin se termine dans un état final. Les AFN ne sont pas plus puissants : la **construction par sous-ensembles** transforme tout AFN en AFD.

1. L'état initial de l'AFD est $\{\iota\}$.
2. Depuis un ensemble $M$ avec le symbole $a$, on va vers l'union des $\delta(q, a)$ pour $q \in M$.
3. On répète jusqu'à ce qu'aucun nouvel ensemble n'apparaisse. Un ensemble est final s'il contient un état final de l'AFN.

### Construire un AFD à partir d'une description

Pour construire un automate pour un langage, donne à chaque état **une seule chose à retenir** sur ce qui a été lu. Nomme l'état par ce sens, comme « rien lu encore » ou « la dernière lettre est lue ».

Remplis ensuite le reste :

1. L'état initial veut dire « rien lu encore ».
2. Depuis chaque état, trace une flèche par lettre, vers l'état dont le sens est maintenant vrai.
3. Un état est final si le mot peut s'arrêter là.
4. Envoie chaque mouvement qui casse le modèle vers un état poubelle.

Exemple : les mots sur $\{a, b\}$ qui commencent par $ab$. L'état 0 veut dire « rien lu », 1 « $a$ lu », 2 « $ab$ lu, n'importe quoi peut suivre ». Donc $0 \xrightarrow{a} 1 \xrightarrow{b} 2$, l'état 2 boucle sur $a$ et $b$, et seul 2 est final. Tous les autres mouvements vont à la poubelle.

<details><summary>Vérifie-toi : construis un AFD sur {a, b} pour les mots avec exactement un b.</summary>

L'état $q_0$ veut dire « pas encore de $b$ » et boucle sur $a$. Lire $b$ mène à $q_1$, « un $b$ », qui est final et boucle sur $a$. Un deuxième $b$ mène de $q_1$ à la poubelle. Cet automate reconnaît $a^*ba^*$.

</details>

### L'union de deux langages

$L_1 \cup L_2$ contient les mots qui sont dans $L_1$, dans $L_2$, ou dans les deux. Si $e_1$ et $e_2$ sont leurs expressions, $e_1 + e_2$ est une expression de l'union. L'union de deux langages réguliers est toujours régulière.

Pour avoir un seul automate, ajoute un **nouvel état initial** $\iota$. Recopie sur $\iota$ chaque flèche qui sort du départ du premier automate, et chaque flèche qui sort du départ du second. Rends $\iota$ final si l'un des deux départs était final.

Le résultat peut avoir deux flèches de même lettre qui sortent de $\iota$ : c'est alors un AFN. La construction par sous-ensembles le transforme en AFD.

<details><summary>Vérifie-toi : quels mots sont à la fois dans b*a*b et dans ab* ?</summary>

Seulement $ab$. Dans $b^*a^*b$, le mot doit finir par exactement un $b$ après le bloc de $a$. Donc $abb$ n'y est pas, et $ab$ est le seul mot de $ab^*$ qui convient.

</details>

### Exemple résolu : deux automates et leur union

**Énoncé.** Sur $\{a, b\}$, soit $L_1 = \{ b^n a^m b \mid n, m \ge 0 \}$ et $L_2 = \{ a b^n \mid n \ge 0 \}$.

1. Construire un AFD pour $L_1$.
2. Construire un AFD pour $L_2$.
3. Décrire $L_3 = L_1 \cup L_2$.

**Étape 1 : ce que $L_1$ doit retenir.** Un mot de $L_1$, ce sont des $b$, puis des $a$, puis un dernier $b$. Quatre sens suffisent :

- $p_0$ : rien lu encore.
- $p_1$ : seulement des $b$ jusqu'ici, au moins un. Le dernier peut être le $b$ final, donc $p_1$ est final.
- $p_2$ : au moins un $a$ lu, on attend le $b$ final.
- $p_3$ : le $b$ final après le bloc de $a$ est lu. Il est final, et rien ne peut suivre.

| État | sur a | sur b |
| --- | --- | --- |
| $p_0$ | $p_2$ | $p_1$ |
| $p_1$ (final) | $p_2$ | $p_1$ |
| $p_2$ | $p_2$ | $p_3$ |
| $p_3$ (final) | poubelle | poubelle |

Le mot $b$ seul est dans $L_1$, avec $n = m = 0$ : c'est pour cela que $p_1$ est final. Pour rendre l'automate complet, ajoute la poubelle $p_4$, qui boucle sur $a$ et $b$.

**Étape 2 : $L_2$.** L'état $q_0$ est le départ, et $q_1$ veut dire « le premier $a$ est lu ». Flèches : $q_0 \xrightarrow{a} q_1$ et $q_1 \xrightarrow{b} q_1$. Seul $q_1$ est final. Un $b$ depuis $q_0$, ou un $a$ depuis $q_1$, mène à la poubelle.

```mermaid
flowchart LR
  p0((p0)) -- a --> p2((p2))
  p0 -- b --> p1(((p1)))
  p1 -- b --> p1
  p1 -- a --> p2
  p2 -- a --> p2
  p2 -- b --> p3(((p3)))
  q0((q0)) -- a --> q1(((q1)))
  q1 -- b --> q1
```

<p class="caption">Les doubles cercles sont finaux. La poubelle et ses flèches sont omises pour garder le dessin petit.</p>

**Étape 3 : l'union.** $L_3$ est l'ensemble des mots $b^n a^m b$, avec les mots $ab^n$. En expression : $b^*a^*b + ab^*$. Le mot $ab$ est dans les deux langages. $L_3$ est régulier, car l'union de deux langages réguliers est régulière.

**Vérifie le résultat.** $bab$ fait $p_0 \to p_1 \to p_2 \to p_3$ et il est accepté. $ba$ s'arrête en $p_2$, qui n'est pas final, et il n'est pas dans $L_2$ non plus. Tester chaque mot jusqu'à la longueur 10 donne la même réponse pour les automates et pour les expressions.

### Erreurs fréquentes

- Dire qu'un diagramme est déterministe alors qu'une transition manque. Dans ce cours, déterministe signifie **complet et non ambigu**.
- Dessiner l'état poubelle en double cercle.
- Accepter un mot parce que le chemin passe par un état final. Seul l'état après le **dernier** symbole compte.
- Oublier la colonne FIN dans une table de transition.
- **Rendre $p_1$ non final dans $b^*a^*b$.** Le mot $b$ seul est dans le langage, avec $n = m = 0$.
- **Laisser des flèches après une dernière lettre imposée.** Dans $b^*a^*b$, rien ne peut suivre le dernier $b$ : chaque flèche depuis $p_3$ va à la poubelle.
- **Dessiner une union avec deux états initiaux.** Un automate a un seul état initial. Ajoute-en un nouveau qui recopie les flèches des deux départs.

### En une phrase

Construis un AFD en donnant à chaque état une seule chose à retenir, une flèche par lettre, et une poubelle pour le reste. Pour une union, écris $e_1 + e_2$, ou ajoute un nouveau départ qui recopie les deux départs.

## Learn (beginner)

### Ce que tu sauras faire

- Tester si un mot est accepté, en suivant les flèches.
- Dire si un diagramme est complet, non ambigu et déterministe.
- Construire un AFD et sa table pour un langage comme $b^*a^*b$.
- Décrire l'union de deux langages, avec son expression.

### Étape 1 : une machine qui ne dit que oui ou non

Imagine un tourniquet qui lit un code de ticket un caractère à la fois. Il a quelques positions, appelées **états**, et passe de l'une à l'autre selon le caractère lu. Quand le code se termine, une lumière verte veut dire « accepté » et une rouge « refusé ».

C'est un **automate fini**. Sa seule mémoire est l'état où il se trouve. Il ne revient jamais en arrière, et il n'écrit jamais rien.

<details><summary>Essaie : pourquoi une telle machine ne peut-elle pas compter jusqu'à n'importe quel nombre ?</summary>

Elle a un nombre fixe d'états, et chaque état est sa seule mémoire. Pour retenir n'importe quel compte, il lui faudrait un nouvel état par nombre, donc une infinité.

</details>

### Étape 2 : lire le dessin et tester un mot

- Les cercles sont les **états**. Une petite flèche marque l'état **initial**, où tu commences.
- Les flèches sont les **transitions** : « si tu lis cette lettre, va là ».
- Un double cercle est un état **final** : si le mot finit là, il est accepté.

Pour tester un mot, pose ton doigt sur l'état initial. Suis une flèche par lettre. Quand le mot est fini, regarde où est ton doigt : final veut dire accepté.

Exemple : les états $\alpha$ (départ), $\beta$, $\gamma$ (final), avec $\alpha \xrightarrow{b} \beta$, $\beta \xrightarrow{b} \beta$, $\beta \xrightarrow{a} \gamma$ et $\gamma \xrightarrow{b} \gamma$. Pour $bbab$ : $\alpha \to \beta \to \beta \to \gamma \to \gamma$. Il finit en $\gamma$, donc il est accepté.

<details><summary>Essaie : bba est-il accepté ? Et bb ?</summary>

$bba$ : $\alpha \to \beta \to \beta \to \gamma$, final, donc accepté. $bb$ : $\alpha \to \beta \to \beta$. Le mot finit en $\beta$, qui n'est pas final, donc il est refusé. Passer près d'un état final ne compte pas.

</details>

### Étape 3 : la table, c'est le même dessin

Une table est plus facile à vérifier qu'un dessin. Chaque ligne est un état, chaque colonne une lettre, et la case dit où aller. La colonne FIN dit ce qui se passe quand le mot se termine : ACCEPTE pour un état final, ERREUR pour les autres.

| État | a | b | FIN |
| --- | --- | --- | --- |
| $\alpha$ | $\delta$ | $\beta$ | ERREUR |
| $\beta$ | $\gamma$ | $\beta$ | ERREUR |
| $\gamma$ | $\delta$ | $\gamma$ | ACCEPTE |
| $\delta$ | $\delta$ | $\delta$ | ERREUR |

La ligne $\alpha$ dit : lire $a$ mène à $\delta$, lire $b$ mène à $\beta$. Ici $\delta$ est un état poubelle, expliqué à l'étape suivante.

<details><summary>Essaie : avec la table, où finit ab ?</summary>

En $\delta$. Depuis $\alpha$, $a$ mène à $\delta$, et $\delta$ reste sur lui-même avec $b$. La case FIN de $\delta$ est ERREUR, donc $ab$ est refusé.

</details>

### Étape 4 : exactement une flèche par lettre

Pour une machine qui n'hésite jamais, chaque état a besoin d'**exactement une** flèche pour chaque lettre.

- Zéro flèche pour une lettre : la machine est bloquée. Elle n'est **pas complète**.
- Deux flèches pour la même lettre : elle ne peut pas choisir. Elle est **ambiguë**.
- Exactement une flèche : elle est **déterministe** (complète et non ambiguë).

Pour remplir les flèches manquantes, ajoute un **état poubelle**. Il n'est pas final, et il boucle sur chaque lettre. Chaque flèche manquante y va, et une fois là, le mot est refusé.

La prof appelle **absorbant** un état dont on ne peut plus sortir. La poubelle est absorbante. Un état final peut l'être aussi : dans l'automate de « contient $aba$ », le dernier état boucle sur $a$ et $b$, donc une fois $aba$ lu, le mot est accepté quoi qu'il arrive ensuite.

<details><summary>Essaie : un état n'a pas de flèche pour b, et un autre a deux flèches pour a. Qu'est-ce qui ne va pas ?</summary>

Le premier casse la complétude, le second casse la non-ambiguïté. Le diagramme n'est donc pas déterministe. Une poubelle règle le premier problème, mais le second demande la construction par sous-ensembles.

</details>

### Étape 5 : construire un AFD à partir d'une description

Donne à chaque état une seule chose à retenir. Prends « exactement un $b$ » sur $\{a, b\}$ :

1. $q_0$ veut dire « pas encore de $b$ ». C'est le départ. Lire $a$ ne change rien, donc $q_0 \xrightarrow{a} q_0$.
2. Lire $b$ veut dire « un $b$ » : $q_0 \xrightarrow{b} q_1$.
3. En $q_1$, d'autres $a$ ne changent rien : $q_1 \xrightarrow{a} q_1$. Le mot peut s'arrêter ici, donc $q_1$ est final.
4. Un deuxième $b$ casse la règle : $q_1 \xrightarrow{b}$ poubelle.

```mermaid
flowchart LR
  q0((q0)) -- a --> q0
  q0 -- b --> q1(((q1)))
  q1 -- a --> q1
  q1 -- b --> s((poubelle))
  s -- a, b --> s
```

<p class="caption">Chaque état est un seul fait : « pas encore de b », « un b », ou « trop de b ».</p>

<details><summary>Essaie : construis un AFD sur {a, b} pour les mots qui commencent par ab.</summary>

0 veut dire « rien lu », 1 « $a$ lu », 2 « $ab$ lu ». Flèches : $0 \xrightarrow{a} 1$, $1 \xrightarrow{b} 2$, et 2 boucle sur $a$ et $b$. Seul 2 est final. Un $b$ depuis 0, ou un $a$ depuis 1, mène à la poubelle.

</details>

### Étape 6 : l'union de deux langages

L'**union** $L_1 \cup L_2$ contient chaque mot qui est dans $L_1$ ou dans $L_2$, ou dans les deux. Avec des expressions, écris simplement $e_1 + e_2$.

Par exemple, $L_1 = ab^*a$ et $L_2 = bb^*$ donnent $L_1 \cup L_2 = ab^*a + bb^*$. Un mot de $L_1$ commence par $a$ et un mot de $L_2$ par $b$, donc aucun mot n'est dans les deux.

Pour un seul automate, ajoute un nouvel état de départ. Recopie dessus les flèches des deux anciens départs. Il est final si l'un des anciens départs était final.

<details><summary>Essaie : l'union de deux langages réguliers est-elle toujours régulière ?</summary>

Oui. Si $e_1$ et $e_2$ sont des expressions régulières, $e_1 + e_2$ est aussi une expression régulière.

</details>

### Méthode pour l'examen : construire un AFD à partir d'une description

1. Écris le langage sous forme de modèle, comme $b^*a^*b$.
2. Liste ce que la machine doit retenir, un sens par état.
3. Trace une flèche par lettre depuis chaque état.
4. Rends final chaque état où le mot peut s'arrêter. Vérifie le mot le plus court, comme $b$.
5. Envoie chaque mouvement qui casse le modèle à la poubelle, puis écris la table.
6. Teste deux mots qui doivent être acceptés et un qui ne doit pas l'être.

### Méthode pour l'examen : tester un mot, ou vérifier le déterminisme

1. Pars de l'état initial, suis une flèche par lettre.
2. Accepte seulement si le dernier état est final.
3. Pour le déterminisme, vérifie chaque case de la table : exactement un état dans chacune.

### Méthode pour l'examen : l'union $L_1 \cup L_2$

1. Décris-la en mots : les mots de $L_1$, avec les mots de $L_2$.
2. Écris l'expression $e_1 + e_2$.
3. Dis quels mots sont dans les deux, s'il y en a.
4. Dis qu'elle est régulière, car l'union de deux langages réguliers est régulière.
5. Si un automate est demandé, ajoute un nouveau départ qui recopie les deux départs.

### Exercice type examen, résolu lentement

**Énoncé.** Sur $\{a, b\}$, soit $L_1 = \{ a b^n a \mid n \ge 0 \}$ et $L_2 = \{ b^n \mid n \ge 1 \}$.

1. Construire un AFD pour $L_1$.
2. Construire un AFD pour $L_2$.
3. Décrire $L_1 \cup L_2$.

**Question 1, ce qu'il faut retenir.** Un mot de $L_1$, c'est un $a$, des $b$, puis un dernier $a$.

- État 0 : rien lu. Lire $a$ mène à 1. Lire $b$ casse le modèle, donc mène à la poubelle.
- État 1 : le premier $a$ est lu. Chaque $b$ nous garde en 1. Le dernier $a$ mène à 2.
- État 2 : le dernier $a$ est lu. Il est final. Tout ce qui suit mène à la poubelle.

| État | a | b | FIN |
| --- | --- | --- | --- |
| 0 | 1 | poubelle | ERREUR |
| 1 | 2 | 1 | ERREUR |
| 2 (final) | poubelle | poubelle | ACCEPTE |
| poubelle | poubelle | poubelle | ERREUR |

Test : $abba$ fait $0 \to 1 \to 1 \to 1 \to 2$, accepté. $ab$ s'arrête en 1, qui n'est pas final, donc il est refusé.

**Question 2.** L'état 0 est le départ. Lire $b$ mène à 3, « au moins un $b$ », qui est final et boucle sur $b$. Un $a$ depuis 0 ou depuis 3 mène à la poubelle. Le départ n'est pas final, car $n \ge 1$ exclut le mot vide.

**Question 3.** $L_1 \cup L_2$ est l'ensemble des mots $ab^na$, avec les mots faits d'un ou plusieurs $b$. En expression : $ab^*a + bb^*$. Aucun mot n'est dans les deux, car l'un commence par $a$ et l'autre par $b$. L'union est régulière.

Un seul automate pour l'union : les états 0, 1, 2 et 3 ci-dessus, avec 2 et 3 finaux. Depuis le départ commun 0, $a$ mène à 1 et $b$ mène à 3. Les deux flèches ont des lettres différentes, donc le résultat reste déterministe.

```graph
Q0 as "0" at 0 1
Q1 as "1" at 2 0
Q2 as "2" at 4 0
Q3 as "3" at 2 2
P as "poubelle" at 4 2
start Q0
final Q2 Q3
Q0 -> Q1 a
Q0 -> Q3 b
Q1 -> Q1 b
Q1 -> Q2 a
Q2 -> P a,b
Q3 -> Q3 b
Q3 -> P a
P -> P a,b
step: $abba$ part de 0.
focus Q0
step: $a$ : de 0 à 1.
plain Q0
done Q0-Q1
focus Q1
step: $b$, $b$ : la boucle garde l'automate en 1.
done Q1-Q1
focus Q1
step: $a$ : de 1 à 2, qui est final. $abba$ est **accepté**.
plain Q1
done Q1-Q2
good Q2
step: $bb$ : 0 mène à 3, puis la boucle reste en 3, qui est final. **Accepté**.
plain Q0-Q1 Q1-Q1 Q1-Q2 Q2 Q1
done Q0-Q3 Q3-Q3
good Q3
step: $abbab$ : après $abba$ en 2, un $b$ de plus mène à la poubelle, et rien n'en sort. **Refusé**.
plain Q0-Q3 Q3-Q3 Q3
done Q2-P
bad P
```
<p class="caption">L'automate de l'union. Les états 2 et 3 sont finaux, et la poubelle attrape chaque mot qui casse les deux modèles.</p>

### À retenir

- Accepte seulement si le dernier état est final ; $\varepsilon$ est accepté quand le départ est final.
- Déterministe veut dire exactement une flèche par état et par lettre.
- Une poubelle n'est pas finale et boucle sur chaque lettre.
- Construis un AFD avec un sens par état, et vérifie le mot le plus court.
- Union : $e_1 + e_2$, et elle est toujours régulière.

## Key points

- Diagramme : un seul état initial, un nombre quelconque d'états finaux (doubles cercles).
- Table : une ligne par état, une colonne par symbole, plus FIN (ACCEPTE / ERREUR).
- Complet : au moins une transition par (état, symbole). Non ambigu : au plus une. Déterministe : exactement une.
- État poubelle : non final, boucle sur chaque symbole, reçoit les transitions manquantes.
- État absorbant : aucune flèche n'en sort. La poubelle est absorbante et non finale.
- AFD $= (S, \Sigma, \delta, \iota, F)$ avec $\delta : S \times \Sigma \to S$ totale.
- Un mot est accepté si et seulement si sa lecture depuis $\iota$ se termine dans $F$ ; $\varepsilon$ est accepté si et seulement si $\iota \in F$.
- Un langage est régulier si et seulement si un AFD le reconnaît. Les parenthèses équilibrées ne sont pas régulières.
- AFN $\to$ AFD par la construction par sous-ensembles.

## Cards

Q: Les cinq composantes d'un AFD ?
A: $(S, \Sigma, \delta, \iota, F)$ : états, alphabet, fonction de transition, état initial, états finaux.

Q: « Complètement défini » signifie ?
A: Depuis chaque état, pour chaque symbole, au moins une transition part.

Q: « Non ambigu » signifie ?
A: Depuis chaque état, pour chaque symbole, au plus une transition part.

Q: Quand un diagramme de transition est-il déterministe ?
A: Quand il est complet et non ambigu : exactement une transition par état et par symbole.

Q: Qu'est-ce qu'un état poubelle ?
A: Un état non final qui boucle sur lui-même pour chaque symbole ; on y envoie les transitions manquantes pour rendre le diagramme complet.

Q: Que contient la colonne FIN d'une table de transition ?
A: ACCEPTE pour un état final, ERREUR pour tout autre état.

Q: Quand un AFD accepte-t-il le mot vide ?
A: Quand son état initial est final.

Q: Définition d'un langage régulier avec les automates ?
A: Un langage reconnu par un automate fini déterministe.

Q: Pourquoi un automate fini ne peut-il pas vérifier des parenthèses équilibrées ?
A: Il devrait compter sans limite, mais il n'a qu'un nombre fini d'états.

Q: Comment transformer un AFN en AFD ?
A: Construction par sous-ensembles : chaque état de l'AFD est un ensemble d'états de l'AFN ; un ensemble est final s'il contient un état final de l'AFN.

Q: Quand tu construis un AFD à partir d'une description, que représente chaque état ?
A: Une seule chose à retenir sur ce qui a été lu, comme « seulement des $b$ jusqu'ici ».

Q: États d'un AFD pour $b^*a^*b$ ?
A: $p_0$ départ, $p_1$ seulement des $b$ lus (final), $p_2$ des $a$ lus, $p_3$ dernier $b$ lu (final), plus une poubelle.

Q: Le mot $b$ est-il dans $\{b^n a^m b \mid n, m \ge 0\}$ ?
A: Oui, avec $n = m = 0$.

Q: Expression de $L_1 \cup L_2$ ?
A: $e_1 + e_2$, où $e_1$ et $e_2$ décrivent $L_1$ et $L_2$.

Q: Comment construire un seul automate pour $L_1 \cup L_2$ ?
A: Ajoute un nouvel état initial qui recopie les flèches des deux départs, final si l'un des départs l'était, puis déterminise si besoin.

Q: Qu'est-ce qu'un état absorbant ?
A: Un état dont l'automate ne peut plus sortir : toutes ses flèches reviennent sur lui. La poubelle est absorbante et non finale ; un état final absorbant accepte tout mot qui y arrive.

## Quiz

### Un diagramme sur $\{a, b\}$ a un état sans flèche étiquetée $b$. Il est :
- [ ] Déterministe
- [x] Pas complet, donc pas déterministe
- [ ] Ambigu
> Les transitions manquantes cassent la complétude. On ajoute un état poubelle pour corriger.

### Dans la table des identificateurs, que contient la ligne 1, colonne chiffre ?
- [ ] 3
- [x] 2 (un état d'erreur)
- [ ] ACCEPTE
> Un identificateur ne peut pas commencer par un chiffre, donc la lecture va dans l'état d'erreur.

### Quel langage reconnaît $(\{1,2,3,4\}, \{a,b\}, \delta, 1, \{2\})$ avec $\delta(1,b) = 2$, $\delta(1,a) = 3$, $\delta(3,a) = 3$, tous les autres mouvements allant vers 4 ?
- [ ] $b^*$
- [x] $\{b\}$
- [ ] $a^*b$
> Seul $b$ atteint 2. Tout symbole après lui va à la poubelle, et depuis 3 on n'atteint jamais 2.

### Quel langage n'est pas régulier ?
- [ ] Les mots-clés du C
- [ ] Les mots sur $\{a,b,c\}$ qui commencent par $a$
- [x] Les expressions bien parenthésées
> Vérifier les parenthèses demande de compter sans limite.

### Quels mots sont à la fois dans $b^*a^*b$ et dans $ab^*$ ?
- [x] Seulement $ab$
- [ ] $ab$ et $abb$
- [ ] Aucun
> $abb$ n'est pas dans $b^*a^*b$ : après le bloc de $a$, un seul $b$ peut venir.

### Pour construire un automate de $L_1 \cup L_2$, tu...
- [ ] gardes deux états initiaux
- [x] ajoutes un nouvel état initial qui recopie les flèches des deux départs
- [ ] relies les états finaux du premier au départ du second
> Le troisième choix construit la concaténation. Un automate a exactement un état initial.

## Practice

1. Dessine un AFD sur $\{a, b\}$ pour les mots avec un nombre pair de $b$. Donne son quintuplet.
   <details><summary>Solution</summary>

   $(\{E, O\}, \{a, b\}, \delta, E, \{E\})$ avec $\delta(E, a) = E$, $\delta(E, b) = O$, $\delta(O, a) = O$, $\delta(O, b) = E$. Un $a$ ne change rien ; un $b$ inverse la parité. Il est complet et non ambigu, donc déterministe.

   </details>

2. Écris la table de transition (avec FIN) de l'automate « un ou plusieurs b, puis un a, puis des b ».
   <details><summary>Solution</summary>

   | État | a | b | FIN |
   | --- | --- | --- | --- |
   | $\alpha$ | $\delta$ | $\beta$ | ERREUR |
   | $\beta$ | $\gamma$ | $\beta$ | ERREUR |
   | $\gamma$ | $\delta$ | $\gamma$ | ACCEPTE |
   | $\delta$ | $\delta$ | $\delta$ | ERREUR |

   </details>

3. Déterminise l'AFN d'état initial 0, $F = \{2\}$, $\delta(0,a) = \{0,1\}$, $\delta(0,b) = \{0\}$, $\delta(1,b) = \{2\}$.
   <details><summary>Solution</summary>

   Départ $\{0\}$ : $a \to \{0,1\}$, $b \to \{0\}$. Depuis $\{0,1\}$ : $a \to \{0,1\}$, $b \to \{0,2\}$. Depuis $\{0,2\}$ : $a \to \{0,1\}$, $b \to \{0\}$. L'ensemble final est $\{0,2\}$. Il reconnaît les mots qui se terminent par $ab$.

   </details>
4. Construis un AFD sur $\{a, b\}$ pour $\{a^n b^m \mid n \ge 1, m \ge 1\}$, avec sa table.
   <details><summary>Solution</summary>

   0 est le départ, 1 veut dire « au moins un $a$ », 2 « au moins un $b$ après les $a$ ». Seul 2 est final.

   | État | a | b | FIN |
   | --- | --- | --- | --- |
   | 0 | 1 | poubelle | ERREUR |
   | 1 | 1 | 2 | ERREUR |
   | 2 (final) | poubelle | 2 | ACCEPTE |
   | poubelle | poubelle | poubelle | ERREUR |

   </details>
5. Construis un seul AFD pour $b^*a^*b + ab^*$, l'union de l'exemple résolu.
   <details><summary>Solution</summary>

   Ajoute un départ $s$ qui recopie les flèches de $p_0$ et $q_0$ : $s \xrightarrow{a} \{p_2, q_1\}$ et $s \xrightarrow{b} \{p_1\}$. Applique ensuite la construction par sous-ensembles. Un ensemble est final s'il contient $p_1$, $p_3$ ou $q_1$.

   | Ensemble | a | b | Final |
   | --- | --- | --- | --- |
   | $\{s\}$ | $\{p_2, q_1\}$ | $\{p_1\}$ | non |
   | $\{p_2, q_1\}$ | $\{p_2\}$ | $\{p_3, q_1\}$ | oui |
   | $\{p_1\}$ | $\{p_2\}$ | $\{p_1\}$ | oui |
   | $\{p_2\}$ | $\{p_2\}$ | $\{p_3\}$ | non |
   | $\{p_3, q_1\}$ | $\emptyset$ | $\{q_1\}$ | oui |
   | $\{p_3\}$ | $\emptyset$ | $\emptyset$ | oui |
   | $\{q_1\}$ | $\emptyset$ | $\{q_1\}$ | oui |
   | $\emptyset$ | $\emptyset$ | $\emptyset$ | non |

   L'ensemble vide est la poubelle. $\{p_2, q_1\}$ est final car le mot $a$ est dans $L_2$.

   </details>
6. (Diapos du chapitre 3, exemple.) L'AFD $M$ ci-dessous lit des nombres. Son alphabet est $\{0, 1, \dots, 9, .\}$, et l'étiquette C remplace n'importe quel chiffre. Ses états finaux sont 1 et 3. Fais tourner $M$ sur $123.45$ et sur $88.0.$, et dis quel mot il accepte. Puis décris son langage avec des mots.
   <details><summary>Solution</summary>

   ```graph
   N0 as "0" at 0 0
   N1 as "1" at 1.5 0
   N2 as "2" at 1.5 1.5
   N3 as "3" at 3 1.5
   N4 as "4" at 0 3
   start N0
   final N1 N3
   N0 -> N1 C
   N0 -> N4 .
   N1 -> N1 C
   N1 -> N2 .
   N2 -> N3 C
   N2 -> N4 .
   N3 -> N3 C
   N3 -> N4 .
   N4 -> N4 C,.
   step: On part de 0, avant de lire $123.45$.
   focus N0
   step: On lit $1$, $2$, $3$ : la flèche C mène à 1, puis la boucle C garde M en 1.
   done N0-N1 N1-N1
   focus N1
   step: On lit le point : 1 va en 2.
   done N1-N2
   focus N2
   step: On lit $4$ et $5$ : 2 va en 3, puis la boucle garde M en 3. Le mot finit dans un état final, donc $123.45$ est accepté.
   done N2-N3 N3-N3
   good N3
   ```

   | Mot | États visités | Dernier état | Résultat |
   | --- | --- | --- | --- |
   | $123.45$ | 0, 1, 1, 1, 2, 3, 3 | 3 (final) | accepté |
   | $88.0.$ | 0, 1, 1, 2, 3, 4 | 4 (non final) | rejeté |

   L'état 4 est un état poubelle : chaque flèche qui part de 4 revient en 4. Un point au début, ou un deuxième point, y mène.

   $M$ accepte un ou plusieurs chiffres, puis peut-être un point suivi d'un ou plusieurs chiffres. Donc $42$ et $3.14$ sont acceptés. Les mots $12.$ (finit en 2) et $.5$ (finit en 4) sont rejetés.

   </details>
7. (Exercice du cours, avec la correction de la prof.) Sur $\Sigma = \{0, 1\}$, un automate a quatre états. A est initial, D est final. Transitions : A : 0→B, 1→C. B : 0→A, 1→D. C : 0→D, 1→C. D : 0→C, 1→D. Teste $01$, $001$, $101$, $1101$ et $\varepsilon$, puis décris précisément le langage.
   <details><summary>Solution</summary>

   | Mot | États visités | Résultat |
   | --- | --- | --- |
   | $01$ | A, B, D | accepté |
   | $001$ | A, B, A, C | rejeté |
   | $101$ | A, C, D, D | accepté |
   | $1101$ | A, C, C, D, D | accepté |
   | $\varepsilon$ | A, non final | rejeté |

   Chaque état retient deux choses : le nombre de 0 est-il impair, et a-t-on lu un 1 ? A vaut (pair, non), B (impair, non), C (pair, oui), D (impair, oui). Donc $L = \{ w \in \{0,1\}^* \mid \lvert w\rvert_0 \text{ est impair et } \lvert w\rvert_1 \ge 1 \}$, comme dans la correction de la prof. L'exercice complet est sur la page du TD 3.

   </details>
