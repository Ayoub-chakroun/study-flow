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

Quand au plus une flèche étiquetée $s$ quitte chaque état, on peut écrire le diagramme sous forme de table : une ligne par état, une colonne par symbole, plus une colonne **FIN** (fin du mot). Une flèche manquante s'écrit ERREUR. Dans FIN, un état final reçoit ACCEPTE et les autres ERREUR.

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

Pour rendre complet un diagramme non ambigu, on ajoute un **état poubelle** : un état non final qui boucle sur lui-même pour chaque symbole, et on y envoie chaque transition manquante.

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

Exemple du cours : $(\{A, B, C\}, \{a, b, c\}, \delta, A, \{A, B\})$ avec $\delta(A, a) = B$, $\delta(A, b) = C$, $\delta(A, c) = A$, $\delta(B, a) = A$, $\delta(B, b) = B$, $\delta(B, c) = C$, $\delta(C, a) = A$, $\delta(C, b) = B$, $\delta(C, c) = C$. On peut aussi écrire $\delta$ comme un ensemble de couples : $\{((A, a), B), ((A, b), C), \dots\}$.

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

### Erreurs fréquentes

- Dire qu'un diagramme est déterministe alors qu'une transition manque. Dans ce cours, déterministe signifie **complet et non ambigu**.
- Dessiner l'état poubelle en double cercle.
- Accepter un mot parce que le chemin passe par un état final. Seul l'état après le **dernier** symbole compte.
- Oublier la colonne FIN dans une table de transition.

## Learn (beginner)

### Une machine qui ne dit que oui ou non

Imagine un tourniquet qui lit un code de ticket caractère par caractère. Il a quelques positions (états) et passe de l'une à l'autre selon le caractère lu. Quand le code se termine, une lumière verte signifie « accepté », une rouge « rejeté ». C'est un automate fini.

### Lire le dessin

- Les cercles sont des **états**. La petite flèche montre où on commence.
- Les flèches sont des **transitions** : « si tu lis ce symbole, va là ».
- Un double cercle est un état **final** : si tu termines là, le mot est accepté.

Pour tester un mot, pose ton doigt sur l'état de départ et suis une flèche par symbole. Quand le mot est fini, regarde où est ton doigt.

### La table, c'est le même dessin

Une table est plus facile à vérifier qu'un dessin. Chaque ligne est un état, chaque colonne un symbole, et la case dit où aller. La colonne FIN dit ce qui se passe quand le mot se termine : ACCEPTE pour un état final, ERREUR sinon.

### Exactement une flèche : déterministe

Pour qu'une machine n'hésite jamais, chaque état a besoin d'**exactement une** flèche par symbole. Zéro flèche veut dire qu'elle ne sait pas quoi faire (pas complet). Deux flèches veut dire qu'elle ne peut pas choisir (ambigu). Exactement une veut dire **déterministe**.

S'il manque des flèches, ajoute un état « poubelle ». Toutes les flèches manquantes y vont, et une fois dans la poubelle, on y reste et le mot est rejeté.

### Exemple : « un ou plusieurs b, puis un a, puis des b »

États $\alpha$ (départ), $\beta$, $\gamma$ (final) et la poubelle $\delta$ :

- $\alpha \xrightarrow{b} \beta$, $\beta \xrightarrow{b} \beta$ : au moins un $b$.
- $\beta \xrightarrow{a} \gamma$ : exactement un $a$.
- $\gamma \xrightarrow{b} \gamma$ : un nombre quelconque de $b$.
- Toutes les autres flèches vont vers $\delta$.

`bbab` est accepté. `ab` est rejeté : depuis $\alpha$, un $a$ va directement à la poubelle.

### Vérifie-toi

<details><summary>Quand le mot vide est-il accepté ?</summary>

Quand l'état initial est aussi un état final. Aucun symbole n'est lu, donc on reste au départ.

</details>

<details><summary>Un état a deux flèches étiquetées a. L'automate est-il déterministe ?</summary>

Non, il est ambigu. Déterministe demande exactement une flèche par symbole.

</details>

### En une phrase

Un AFD $(S, \Sigma, \delta, \iota, F)$ a exactement une flèche par état et par symbole, et accepte un mot si sa lecture depuis $\iota$ se termine dans un état final.

## Key points

- Diagramme : un seul état initial, un nombre quelconque d'états finaux (doubles cercles).
- Table : une ligne par état, une colonne par symbole, plus FIN (ACCEPTE / ERREUR).
- Complet : au moins une transition par (état, symbole). Non ambigu : au plus une. Déterministe : exactement une.
- État poubelle : non final, boucle sur chaque symbole, reçoit les transitions manquantes.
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
