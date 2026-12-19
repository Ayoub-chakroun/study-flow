---
id: bfs-applications
title: Applications du BFS - plus courts chemins, énigmes, composantes, graphes bipartis
lang: fr
---

## Learn

L'examen porte sur « le parcours en largeur et son application ». Tu dois donc dérouler un BFS proprement, puis te servir de ce qu'il donne. Cette leçon montre le tableau de l'examen, puis les quatre usages du cours : plus courts chemins, énigmes, composantes connexes et test de graphe biparti.

Un BFS depuis $s$ donne deux choses pour chaque sommet $x$. **$d[x]$** est le nombre d'arcs de $s$ à $x$, et **$\pi[x]$** est le sommet qui a découvert $x$ (son père). Chaque application ci-dessous lit seulement $d$ ou $\pi$.

### Le tableau de l'examen : distances, pères et file

Le cours écrit une colonne par sommet et deux lignes, $d$ et $\pi$. Il écrit aussi la file $F$ après chaque étape. On prend les voisins dans l'**ordre alphabétique** (ou croissant pour des numéros), sauf si l'énoncé dit autre chose.

| Défilé | Nouveaux gris ($d$, père) | File $F$ après |
| --- | --- | --- |
| (départ) | $s$ (0, –) | $(s)$ |
| $s$ | $a$ (1, $s$), $b$ (1, $s$) | $(a, b)$ |
| $a$ | $c$ (2, $a$), $d$ (2, $a$) | $(b, c, d)$ |
| $b$ | $e$ (2, $b$). $d$ est gris : ignoré | $(c, d, e)$ |
| $c$ | $f$ (3, $c$) | $(d, e, f)$ |
| $d$ | aucun ($f$ est gris) | $(e, f)$ |
| $e$ | $g$ (3, $e$) | $(f, g)$ |
| $f$, $g$ | aucun | $\emptyset$ |

C'est l'exemple du cours : arêtes $s$–$a$, $s$–$b$, $a$–$c$, $a$–$d$, $b$–$d$, $b$–$e$, $c$–$f$, $d$–$f$, $e$–$g$, $f$–$g$. Le tableau final est celui de la diapo.

| | $s$ | $a$ | $b$ | $c$ | $d$ | $e$ | $f$ | $g$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $d$ | 0 | 1 | 1 | 2 | 2 | 2 | 3 | 3 |
| $\pi$ | – | $s$ | $s$ | $a$ | $a$ | $b$ | $c$ | $e$ |

```graph
s at 0 1
a at 1 0.3
b at 1 1.7
c at 2 -0.1
d at 2 1
e at 2 2.1
f at 3 0.4
g at 3 2.1
s - a
s - b
a - c
a - d
b - d
b - e
c - f
d - f
e - g
f - g
done s a b c d e f g s-a s-b a-c a-d b-e c-f e-g
dim b-d d-f f-g
note s 0
note a 1
note b 1
note c 2
note d 2
note e 2
note f 3
note g 3
```
<p class="caption">Les arêtes bleues forment l'arborescence BFS (un père par sommet). Les arêtes pâles arrivaient sur un sommet déjà gris.</p>

<details><summary>Vérifie-toi : pourquoi π[f] = c et pas d ?</summary>

$c$ est défilé avant $d$, donc $c$ découvre $f$ en premier. Quand $d$ est défilé, $f$ est déjà gris et on l'ignore. Le premier sommet qui découvre un sommet devient son père.

</details>

### Application 1 : plus court chemin sans poids

$d[x]$ est la longueur d'un **plus court chemin** de $s$ à $x$, comptée en arcs. Le BFS défile les sommets par $d$ croissant : d'abord le niveau 0, puis le niveau 1, puis le niveau 2. Donc la première fois que le BFS atteint $x$, c'est par un plus court chemin.

Pour écrire le chemin, **remonte les pères** depuis la cible, puis lis-le à l'envers. Pour $g$ : $\pi[g] = e$, $\pi[e] = b$, $\pi[b] = s$. Le chemin est donc $s \to b \to e \to g$, de longueur $d[g] = 3$.

Les niveaux répondent à des questions comme « quels sommets sont à distance 2 ? ». Ici le niveau 2 est $\{c, d, e\}$. Dans un réseau social, ce sont les « degrés de séparation » du cours : le niveau 2, ce sont les amis de tes amis.

<details><summary>Vérifie-toi : donne un plus court chemin de s à f, et sa longueur.</summary>

$\pi[f] = c$, $\pi[c] = a$, $\pi[a] = s$, donc $s \to a \to c \to f$, de longueur $d[f] = 3$. D'autres chemins de longueur 3 existent ($s \to a \to d \to f$), mais le tableau $\pi$ donne celui-ci.

</details>

### Application 2 : les énigmes, résolues comme un plus court chemin

Le cours résout l'énigme du passeur ainsi. Chaque **état** de l'énigme est un sommet, et chaque coup permis est une arête. Le plus petit nombre de coups est un plus court chemin depuis l'état de départ, donc un BFS le trouve.

**Le passeur.** Un état est ce qui reste sur la rive de départ : P (passeur), L (loup), C (chèvre), X (chou). On enlève les états dangereux : le loup avec la chèvre, ou la chèvre avec le chou, sans P. Le BFS depuis PLCX donne ces niveaux.

| Niveau | États |
| --- | --- |
| 0 | PLCX |
| 1 | LX (P emmène la chèvre) |
| 2 | PLX (P revient seul) |
| 3 | L ou X (P emmène le chou, ou le loup) |
| 4 | PLC ou PCX (P ramène la chèvre) |
| 5 | C (P emmène le loup, ou le chou) |
| 6 | PC (P revient seul) |
| 7 | $\emptyset$ (P emmène la chèvre) |

La rive vide est au niveau 7 : il faut au moins **7 traversées**, comme le dit la diapo. Le niveau 3 a deux états, donc il y a deux solutions les plus courtes.

**Les récipients (TD 4, exercice 3).** Tu veux 4 litres avec deux récipients sans graduation de 5 L et 3 L. Un état $(a, b)$ donne les litres dans chacun. Un coup remplit l'un au tonneau, en vide un, ou verse l'un dans l'autre jusqu'à ce que le premier soit vide ou le second plein.

| Niveau | États atteints pour la première fois |
| --- | --- |
| 0 | $(0, 0)$ |
| 1 | $(5, 0)$, $(0, 3)$ |
| 2 | $(5, 3)$, $(2, 3)$, $(3, 0)$ |
| 3 | $(2, 0)$, $(3, 3)$ |
| 4 | $(0, 2)$, $(5, 1)$ |
| 5 | $(5, 2)$, $(0, 1)$ |
| 6 | $(4, 3)$, $(1, 0)$ |

$(4, 3)$ apparaît pour la première fois au niveau 6, donc **6 opérations** au minimum. En remontant les pères : remplir le 5 L, verser dans le 3 L, vider le 3 L, verser à nouveau, remplir le 5 L, compléter le 3 L.

<details><summary>Vérifie-toi : pourquoi 5 opérations ne suffisent pas ?</summary>

Le BFS liste aux niveaux 0 à 5 tous les états accessibles en 5 coups ou moins. Aucun ne contient 4 litres. Donc aucune suite de 5 coups ne marche.

</details>

### Application 3 : les composantes connexes

Un BFS depuis $s$ atteint exactement les sommets reliés à $s$ par une chaîne : sa **composante connexe**. La méthode du cours compte les composantes.

1. Lance un BFS depuis un sommet blanc quelconque. Les sommets atteints forment une composante.
2. S'il reste des sommets blancs, relance un BFS depuis l'un d'eux.
3. Le **nombre de lancements** est le nombre de composantes connexes. Le coût total reste $O(n + m)$.

Exemple du cours : arêtes $\{1,2\}$, $\{1,3\}$, $\{2,3\}$, $\{2,4\}$, $\{5,6\}$, $\{7,8\}$, $\{7,9\}$, $\{8,9\}$.

| Lancement | Depuis | Sommets atteints |
| --- | --- | --- |
| 1 | 1 | $C_1 = \{1, 2, 3, 4\}$ |
| 2 | 5 (premier blanc) | $C_2 = \{5, 6\}$ |
| 3 | 7 (premier blanc) | $C_3 = \{7, 8, 9\}$ |

```graph
1 at 0 0
2 at 1.5 0
3 at 0 1.3
4 at 1.5 1.3
5 at 2.9 0
6 at 4.1 0
7 at 2.9 1.1
8 at 4.1 1.1
9 at 3.5 2
1 - 2
1 - 3
2 - 3
2 - 4
5 - 6
7 - 8
7 - 9
8 - 9
step: Lancement 1, BFS depuis 1 : il atteint 1, 2, 3, 4. C'est $C_1$.
done 1 2 3 4 1-2 1-3 2-4
step: 5 est encore blanc. Lancement 2, BFS depuis 5 : $C_2 = \{5, 6\}$.
good 5 6 5-6
step: 7 est encore blanc. Lancement 3, BFS depuis 7 : $C_3 = \{7, 8, 9\}$. Plus aucun blanc : 3 lancements, donc 3 composantes.
seen 7 8 9 7-8 7-9
```

Trois lancements, donc le graphe **n'est pas connexe**. Il le serait avec un seul lancement. Un sommet isolé compte comme une composante à lui seul.

Pour un graphe orienté, le cours définit la connexité sur le graphe non orienté obtenu en oubliant les flèches. Les composantes fortement connexes demandent la méthode du DFS (Kosaraju), vue dans la leçon sur les parcours.

<details><summary>Vérifie-toi : tu ajoutes l'arête {4, 7}. Combien de composantes maintenant ?</summary>

Deux. Le BFS depuis 1 atteint maintenant aussi 7, puis 8 et 9, donc $\{1, 2, 3, 4, 7, 8, 9\}$. Le deuxième lancement, depuis 5, donne $\{5, 6\}$. La diapo dit la même chose : $\{4, 7\}$ fusionne $C_1$ et $C_3$.

</details>

### Application 4 : le graphe est-il biparti ?

Un graphe est **biparti** quand ses sommets se partagent en deux ensembles, chaque arête allant d'un ensemble à l'autre. Méthode de la diapo : fais un BFS et colorie les niveaux **pairs** d'une couleur et les niveaux **impairs** de l'autre.

Dans un BFS non orienté, une arête relie deux sommets dont les niveaux diffèrent d'au plus 1. Les arêtes entre les niveaux $k$ et $k + 1$ relient toujours deux couleurs. Une seule chose peut casser le coloriage : une **arête à l'intérieur d'un niveau**.

- Aucune arête dans un niveau : biparti. Les deux ensembles sont les niveaux pairs et les niveaux impairs.
- Une arête dans un niveau : pas biparti. Le graphe a un cycle impair.

La règle de « l'arête dans un niveau » et le cycle impair sont des résultats classiques, ajoutés ici pour rendre utilisable la méthode en une ligne de la diapo. Vérifie-les avec tes notes de cours.

**Exemple : le cycle $C_6$** (1–2–3–4–5–6–1). Le BFS depuis 1 donne les niveaux 0 : $\{1\}$, 1 : $\{2, 6\}$, 2 : $\{3, 5\}$, 3 : $\{4\}$. Aucune arête ne relie deux sommets du même niveau. Niveaux pairs $\{1, 3, 5\}$, impairs $\{2, 4, 6\}$ : biparti.

**Exemple : $C_1$ de la diapo des composantes.** Le BFS depuis 1 donne les niveaux 0 : $\{1\}$, 1 : $\{2, 3\}$, 2 : $\{4\}$. L'arête $\{2, 3\}$ est dans le niveau 1, donc $C_1$ n'est pas biparti. Le cycle impair est le triangle $1, 2, 3$.

<details><summary>Vérifie-toi : C6 plus l'arête {1, 4}. Biparti ?</summary>

Oui. Avec $\{1, 4\}$, le BFS depuis 1 met 4 au niveau 1 avec 2 et 6, puis 3 et 5 au niveau 2. Aucune arête ne reste dans un niveau. Pairs $\{1, 3, 5\}$, impairs $\{2, 4, 6\}$, et $\{1, 4\}$ relie les deux ensembles.

</details>

### Exemple résolu : l'exercice du cours, graphe orienté depuis 1

**Énoncé.** (Chapitre 1, exercice 2.) $\Gamma^+(1) = \{2, 4\}$, $\Gamma^+(2) = \{3, 5\}$, $\Gamma^+(3) = \{6\}$, $\Gamma^+(4) = \{1\}$, $\Gamma^+(5) = \{4\}$, $\Gamma^+(6) = \{5\}$. Déroule le BFS depuis 1 (tableau $d$, $\pi$), puis donne un plus court chemin de 1 à 6.

**Étape 1 : départ.** $d[1] = 0$, $\pi[1] = -$, $F = (1)$. Tous les autres sont blancs, avec $d = \infty$.

**Étape 2 : on défile 1.** Ses successeurs 2 et 4 sont blancs : $d = 1$, père 1. $F = (2, 4)$.

**Étape 3 : on défile 2.** Les successeurs 3 et 5 sont blancs : $d = 2$, père 2. $F = (4, 3, 5)$.

**Étape 4 : on défile 4.** Son successeur 1 est déjà noir : rien. $F = (3, 5)$.

**Étape 5 : on défile 3.** Le successeur 6 est blanc : $d[6] = 3$, père 3. $F = (5, 6)$.

**Étape 6 : on défile 5, puis 6.** Leurs successeurs 4 et 5 sont déjà coloriés. $F = \emptyset$, fin.

| | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| $d$ | 0 | 1 | 2 | 1 | 2 | 3 |
| $\pi$ | – | 1 | 2 | 1 | 2 | 3 |

**Étape 7 : le chemin.** $\pi[6] = 3$, $\pi[3] = 2$, $\pi[2] = 1$. Donc $1 \to 2 \to 3 \to 6$, de longueur 3.

**Vérifie le résultat.** Le tableau est celui du corrigé du cours. Chaque arc va d'un niveau $k$ vers un niveau au plus $k + 1$, comme il se doit dans un BFS.

### Erreurs fréquentes

- **Écrire le chemin dans l'ordre où tu le remontes.** Remonter $\pi$ donne $g, e, b, s$. Le chemin est l'inverse : $s \to b \to e \to g$.
- **Changer $d$ ou $\pi$ d'un sommet gris.** Un sommet reçoit son $d$ et son père une seule fois, quand il devient gris. Les visites suivantes ne changent rien.
- **Utiliser le BFS sur un graphe avec des coûts.** Le BFS compte les arcs, pas les coûts. Avec des poids, il faut Dijkstra, qui n'est pas à cet examen.
- **Oublier les sommets isolés.** Un sommet sans arête est une composante à lui seul, et demande son propre lancement.
- **Croire qu'une arête entre les niveaux 1 et 2 pose problème.** Seule une arête **à l'intérieur** d'un niveau casse le coloriage biparti.
- **Suivre un arc à l'envers dans un BFS orienté.** Depuis $x$, on va seulement vers $\Gamma^+(x)$. Un sommet qu'aucun chemin n'atteint garde $d = \infty$.

### En une phrase

Le BFS donne $d$ (le moins d'arcs depuis $s$) et $\pi$ (le père), et ils donnent les plus courts chemins non valués, la solution des énigmes, les composantes connexes et le test biparti.

## Learn (beginner)

### Ce que tu sauras faire

- Dérouler un BFS à la main et remplir le tableau $d$, $\pi$ avec la file $F$.
- Écrire un plus court chemin de $s$ vers n'importe quel sommet, et donner sa longueur.
- Transformer une énigme en graphe d'états et trouver le moins de coups.
- Compter les composantes connexes d'un graphe.
- Dire si un graphe est biparti, et donner les deux ensembles.

### Étape 1 : l'onde et la file

BFS veut dire « breadth-first search », le **parcours en largeur**. Imagine un caillou jeté dans l'eau. L'onde touche d'abord les sommets à distance 1, puis à distance 2, et ainsi de suite.

Pour ça, le BFS garde une **file** $F$, comme la queue à la boulangerie. On ajoute à la fin et on sert au début. Le premier servi est celui qui attend depuis le plus longtemps.

Exemple : la file est $(a, b)$ et tu ajoutes $c$. Elle devient $(a, b, c)$. Le prochain servi est $a$.

<details><summary>Essaie : la file est (b, c, d). Tu sers un sommet, puis tu ajoutes e. Quelle est la file ?</summary>

$(c, d, e)$. Servir enlève $b$ au début. Ajouter met $e$ à la fin.

</details>

### Étape 2 : remplir le tableau

Chaque sommet commence **blanc** (pas vu), avec $d = \infty$. Le départ $s$ reçoit $d = 0$, devient gris et entre dans la file. Puis on répète jusqu'à ce que la file soit vide :

1. Prends le sommet $x$ au début de la file.
2. Pour chaque voisin blanc $y$, dans l'ordre alphabétique : $d[y] = d[x] + 1$, $\pi[y] = x$, colorie-le en gris, ajoute-le à la fin.
3. Colorie $x$ en noir.

Sur le graphe du cours, servir $s$ découvre $a$ et $b$ avec $d = 1$ et père $s$. Servir $a$ découvre ensuite $c$ et $d$ avec $d = 2$ et père $a$.

<details><summary>Essaie : quand on sert b, d est déjà gris. Qu'écris-tu pour d ?</summary>

Rien. $d$ a déjà $d[d] = 2$ et $\pi[d] = a$. On n'écrit que les sommets blancs.

</details>

### Étape 3 : lire un plus court chemin

$d[x]$ dit combien de pas prend le plus court chemin de $s$ à $x$. $\pi[x]$ est le pas juste avant $x$.

Alors tu remontes : de $g$ va à $\pi[g] = e$, puis à $\pi[e] = b$, puis à $\pi[b] = s$. Tu as écrit $g, e, b, s$. Retourne-le : le chemin est $s \to b \to e \to g$, trois pas, et $d[g] = 3$ est d'accord.

<details><summary>Essaie : π[c] = a et π[a] = s. Quel est le chemin de s à c ?</summary>

$s \to a \to c$, deux pas. Remonte de $c$ à $a$ puis à $s$, puis lis à l'envers.

</details>

### Étape 4 : une énigme est un graphe

Certaines énigmes demandent le moins de coups possible. Écris chaque situation comme un sommet, et trace une arête quand un coup passe d'une situation à l'autre. Le moins de coups est alors un plus court chemin, et le BFS le trouve.

Avec des récipients de 5 L et 3 L, la situation $(5, 0)$ veut dire « 5 litres dans le grand, 0 dans le petit ». Verser le grand dans le petit donne $(2, 3)$. Le BFS depuis $(0, 0)$ atteint $(4, 3)$ au niveau 6 : six opérations.

<details><summary>Essaie : liste les situations à un coup de (0, 0).</summary>

$(5, 0)$ (remplir le grand) et $(0, 3)$ (remplir le petit). Vider ou verser ne change rien quand les deux sont vides.

</details>

### Étape 5 : compter les morceaux

Un graphe peut être en plusieurs morceaux sans arête entre eux. Chaque morceau est une **composante connexe**.

Lance un BFS depuis le sommet 1. Il colorie exactement le morceau qui contient 1. S'il reste un sommet blanc, relance un BFS depuis lui. Compte les lancements : c'est le nombre de morceaux.

<details><summary>Essaie : sommets 1 à 5, arêtes {1,2} et {3,4}. Combien de composantes ?</summary>

Trois : $\{1, 2\}$, $\{3, 4\}$ et $\{5\}$. Le sommet 5 n'a pas d'arête, donc c'est un morceau à lui seul.

</details>

### Étape 6 : deux couleurs

Un graphe est **biparti** si tu peux peindre chaque sommet en rouge ou en bleu, de façon que chaque arête relie un rouge et un bleu. Pense à une danse avec deux groupes, où chaque couple a une personne de chaque groupe.

Fais un BFS et peins les niveaux pairs en rouge et les niveaux impairs en bleu. Cherche ensuite une arête dont les deux bouts sont au **même** niveau. S'il n'y en a pas, le coloriage marche. S'il y en a une, elle relie deux sommets de même couleur, et le graphe n'est pas biparti.

<details><summary>Essaie : un triangle 1, 2, 3. Biparti ?</summary>

Non. Le BFS depuis 1 met 2 et 3 au niveau 1, et l'arête $\{2, 3\}$ est dans ce niveau. Trois sommets en cycle ne peuvent pas alterner deux couleurs.

</details>

### Méthode pour l'examen : dérouler un BFS et remplir le tableau

1. Écris une colonne par sommet, lignes $d$ et $\pi$. Mets $d[s] = 0$, $\pi[s] = -$, $F = (s)$.
2. Défile le sommet $x$ en tête.
3. Pour chaque successeur **blanc** $y$ de $x$, dans l'ordre alphabétique : $d[y] = d[x] + 1$, $\pi[y] = x$, enfile $y$.
4. Écris la file après cette étape. Reviens à l'étape 2 jusqu'à ce que $F$ soit vide.
5. Un sommet jamais atteint garde $d = \infty$ et pas de père.

### Méthode pour l'examen : plus court chemin entre deux sommets

1. Déroule le BFS depuis $s$ (méthode ci-dessus).
2. Pars de $t$ et écris $\pi[t]$, puis son père, jusqu'à arriver à $s$.
3. Retourne la liste. La longueur est $d[t]$.

### Méthode pour l'examen : composantes connexes

1. Lance un BFS depuis le plus petit sommet blanc. Les sommets atteints forment une composante.
2. Recommence depuis le sommet blanc suivant jusqu'à ce qu'il n'en reste plus.
3. Réponse : la liste des composantes, et leur nombre (le nombre de lancements).

### Méthode pour l'examen : test biparti

1. Fais un BFS depuis n'importe quel sommet (un lancement par composante).
2. Cherche une arête dont les deux bouts ont le même $d$.
3. Aucune : biparti, avec les ensembles « $d$ pair » et « $d$ impair ». Une : pas biparti, et cette arête ferme un cycle impair.

### Exercice type examen, résolu lentement

**Énoncé.** Graphe non orienté sur $A$ à $H$ avec les arêtes $AB$, $AC$, $BD$, $CD$, $CE$, $DF$, $EG$, $FG$, $FH$. (1) Déroule le BFS depuis $A$, avec le tableau. (2) Donne un plus court chemin de $A$ à $H$. (3) Le graphe est-il biparti ?

```graph
A at 0 1
B at 1 0.3
C at 1 1.7
D at 2 0.3
E at 2 1.7
F at 3 0.3
G at 3 1.7
H at 4 0.3
A - B
A - C
B - D
C - D
C - E
D - F
E - G
F - G
F - H
```

**Étape 1.** Départ : $d[A] = 0$, $F = (A)$. Tous les autres $d$ valent $\infty$.

**Étape 2.** Sers $A$. Ses voisins $B$ et $C$ sont blancs : $d = 1$, père $A$. $F = (B, C)$.

**Étape 3.** Sers $B$. Le voisin $D$ est blanc : $d[D] = 2$, $\pi[D] = B$. $F = (C, D)$. ($A$ est déjà noir.)

**Étape 4.** Sers $C$. $D$ est déjà gris, on l'ignore. $E$ est blanc : $d[E] = 2$, $\pi[E] = C$. $F = (D, E)$.

**Étape 5.** Sers $D$. Son voisin blanc est le sommet $F$ : $d[F] = 3$, $\pi[F] = D$. File $(E, F)$. (Ici la file et le sommet ont la même lettre F, alors on écrit « file ».)

**Étape 6.** Sers $E$. $G$ est blanc : $d[G] = 3$, $\pi[G] = E$. File $(F, G)$.

**Étape 7.** Sers le sommet $F$. $G$ est déjà gris. $H$ est blanc : $d[H] = 4$, $\pi[H] = F$. File $(G, H)$.

**Étape 8.** Sers $G$, puis $H$ : rien de nouveau. La file est vide.

| | $A$ | $B$ | $C$ | $D$ | $E$ | $F$ | $G$ | $H$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $d$ | 0 | 1 | 1 | 2 | 2 | 3 | 3 | 4 |
| $\pi$ | – | $A$ | $A$ | $B$ | $C$ | $D$ | $E$ | $F$ |

**Étape 9 : le chemin.** Remonte depuis $H$ : $F$, $D$, $B$, $A$. Retourne-le : $A \to B \to D \to F \to H$, de longueur $d[H] = 4$.

**Étape 10 : biparti ?** Cherche une arête dans un même niveau. Le niveau 3 est $\{F, G\}$, et $FG$ est une arête. Donc le graphe **n'est pas biparti**. Le cycle impair est $C, D, F, G, E$ (5 arêtes).

### À retenir

- Le BFS utilise une file : premier entré, premier sorti.
- Seuls les sommets blancs reçoivent un $d$ et un père, et une seule fois.
- Plus court chemin : remonte $\pi$ depuis la cible, puis retourne.
- Nombre de lancements de BFS = nombre de composantes connexes.
- Biparti $\iff$ aucune arête ne relie deux sommets du même niveau.

## Key points

- Un BFS depuis $s$ donne $d[x]$, le moins d'arcs de $s$ à $x$, et $\pi[x]$, le père de $x$.
- Le tableau de l'examen a une colonne par sommet, les lignes $d$ et $\pi$, et la file $F$ après chaque étape.
- Un plus court chemin non valué se lit en remontant $\pi$ depuis la cible, puis en retournant.
- Une énigme « en le moins de coups » est un plus court chemin dans le graphe des états : passeur 7 traversées, récipients 6 opérations.
- Chaque lancement de BFS depuis un sommet blanc donne une composante connexe ; le nombre de lancements est le nombre de composantes.
- Colorie les niveaux pairs et impairs : le graphe est biparti exactement quand aucune arête ne reste dans un niveau.

## Cards

Q: Que veulent dire $d[x]$ et $\pi[x]$ après un BFS depuis $s$ ?
A: $d[x]$ est le nombre d'arcs d'un plus court chemin de $s$ à $x$. $\pi[x]$ est le sommet qui a découvert $x$, son père dans l'arborescence BFS.

Q: Comment écrire un plus court chemin de $s$ à $t$ avec le tableau du BFS ?
A: Remonte les pères depuis $t$ ($\pi[t]$, puis son père...) jusqu'à $s$, puis retourne la liste. Sa longueur est $d[t]$.

Q: Comment le BFS compte-t-il les composantes connexes ?
A: Lance un BFS depuis un sommet blanc, puis à nouveau depuis chaque sommet encore blanc. Le nombre de lancements est le nombre de composantes.

Q: Comment le BFS teste-t-il si un graphe est biparti ?
A: Colorie les niveaux pairs d'une couleur et les impairs de l'autre. Le graphe est biparti exactement quand aucune arête ne relie deux sommets du même niveau.

Q: Passeur, loup, chèvre, chou : comment le BFS le résout, et en combien de traversées ?
A: Chaque état sûr de la rive de départ est un sommet, chaque traversée une arête. Le BFS depuis PLCX atteint la rive vide au niveau 7 : 7 traversées.

Q: Pourquoi le BFS donne les plus courts chemins seulement quand il n'y a pas de poids ?
A: Il compte les arcs, pas les coûts. Avec des coûts, un chemin avec plus d'arcs peut coûter moins.

Q: Dans un BFS orienté, un sommet garde $d = \infty$. Qu'est-ce que ça veut dire ?
A: Aucun chemin ne va de $s$ à lui en suivant les flèches.

Q: Pourquoi un sommet gris ne peut pas recevoir un nouveau père ?
A: Il a été atteint au plus petit niveau possible. Une visite plus tard vient du même niveau ou d'un niveau plus profond, donc elle ne peut pas être plus courte.

## Quiz

### Après un BFS, $\pi[g] = e$, $\pi[e] = b$ et $\pi[b] = s$. Quel est le plus court chemin de $s$ à $g$ ?
- [ ] $g \to e \to b \to s$
- [x] $s \to b \to e \to g$
- [ ] $s \to e \to b \to g$
> Remonte les pères depuis $g$, puis retourne la liste.

### Un graphe a 9 sommets. Il faut lancer le BFS 3 fois pour colorier tous les sommets. Que peux-tu dire ?
- [ ] Il a 3 sommets de degré 0
- [x] Il a 3 composantes connexes
- [ ] Il a un cycle de longueur 3
> Chaque lancement colorie une composante entière.

### Le BFS depuis 1 donne les niveaux $\{1\}$, $\{2, 3\}$, $\{4\}$, et $\{2, 3\}$ est une arête. Le graphe est-il biparti ?
- [ ] Oui, parce qu'il n'y a que 3 niveaux
- [x] Non, parce qu'une arête relie deux sommets du même niveau
- [ ] On ne peut pas savoir sans DFS
> Une arête dans un niveau ferme un cycle impair (ici le triangle 1, 2, 3).

### Récipients de 5 L et 3 L, depuis $(0, 0)$. Le BFS atteint un état avec 4 litres pour la première fois au niveau 6. Qu'est-ce que ça prouve ?
- [ ] Il y a une seule façon d'obtenir 4 litres
- [x] 6 opérations est le minimum
- [ ] 6 opérations est le maximum
> Le BFS liste tous les états accessibles en 5 coups ou moins avant le niveau 6, et aucun ne contient 4 litres.

### Pourquoi le BFS ne suffit pas pour la route la plus courte sur une carte avec des distances ?
- [x] Il minimise le nombre de routes, pas la distance totale
- [ ] Il ne marche que sur les graphes orientés
- [ ] Il peut visiter un sommet deux fois
> Le BFS compte les arcs. Avec des poids, il faut une méthode valuée (Dijkstra), qui n'est pas à cet examen.

## Practice

1. Graphe de la diapo des composantes, plus l'arête $\{4, 7\}$. Arêtes : $\{1,2\}$, $\{1,3\}$, $\{2,3\}$, $\{2,4\}$, $\{4,7\}$, $\{5,6\}$, $\{7,8\}$, $\{7,9\}$, $\{8,9\}$. (1) Déroule le BFS depuis 1 avec le tableau. (2) Combien de composantes connexes ?
   <details><summary>Solution</summary>

   **1.** Sers 1 : découvre 2, 3 ($d = 1$), $F = (2, 3)$. Sers 2 : découvre 4 ($d = 2$), $F = (3, 4)$. Sers 3 : rien. Sers 4 : découvre 7 ($d = 3$), $F = (7)$. Sers 7 : découvre 8, 9 ($d = 4$). Sers 8, puis 9 : rien.

   | | 1 | 2 | 3 | 4 | 7 | 8 | 9 | 5 | 6 |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | $d$ | 0 | 1 | 1 | 2 | 3 | 4 | 4 | $\infty$ | $\infty$ |
   | $\pi$ | – | 1 | 1 | 2 | 4 | 7 | 7 | – | – |

   **2.** 5 et 6 sont encore blancs, donc relance depuis 5 : il atteint $\{5, 6\}$. Deux lancements, donc **deux composantes** : $\{1, 2, 3, 4, 7, 8, 9\}$ et $\{5, 6\}$.

   </details>

2. Graphe orienté : $\Gamma^+(1) = \{2, 3\}$, $\Gamma^+(2) = \{4\}$, $\Gamma^+(3) = \{4\}$, $\Gamma^+(4) = \{5\}$, $\Gamma^+(5) = \emptyset$, $\Gamma^+(6) = \{1\}$. Déroule le BFS depuis 1, donne un plus court chemin vers 5, et dis ce qui arrive à 6.
   <details><summary>Solution</summary>

   Sers 1 : découvre 2, 3 ($d = 1$). Sers 2 : découvre 4 ($d = 2$, père 2). Sers 3 : 4 est gris, on l'ignore. Sers 4 : découvre 5 ($d = 3$). Sers 5 : rien.

   | | 1 | 2 | 3 | 4 | 5 | 6 |
   | --- | --- | --- | --- | --- | --- | --- |
   | $d$ | 0 | 1 | 1 | 2 | 3 | $\infty$ |
   | $\pi$ | – | 1 | 1 | 2 | 4 | – |

   Chemin : remonte $5, 4, 2, 1$, donc $1 \to 2 \to 4 \to 5$, longueur 3. Le sommet 6 garde $d = \infty$ : l'arc va de 6 vers 1, et le BFS ne suit les arcs que vers l'avant, donc aucun chemin ne va de 1 à 6.

   </details>

3. Le cycle $C_6$ (1–2–3–4–5–6–1) plus l'arête $\{1, 3\}$ est-il biparti ? Utilise le BFS depuis 1.
   <details><summary>Solution</summary>

   Niveaux : 0 $\{1\}$, 1 $\{2, 3, 6\}$, 2 $\{4, 5\}$. L'arête $\{2, 3\}$ est dans le niveau 1 (et $\{4, 5\}$ dans le niveau 2). Donc il **n'est pas biparti**. Le cycle impair est le triangle 1, 2, 3.

   </details>

4. Récipients de 4 L et 3 L, vides au départ. Quel est le plus petit nombre d'opérations pour avoir exactement 2 litres dans un récipient ? Donne les opérations.
   <details><summary>Solution</summary>

   BFS sur les états $(a, b)$, $a$ pour le 4 L :

   | Niveau | États atteints pour la première fois |
   | --- | --- |
   | 0 | $(0, 0)$ |
   | 1 | $(4, 0)$, $(0, 3)$ |
   | 2 | $(4, 3)$, $(1, 3)$, $(3, 0)$ |
   | 3 | $(1, 0)$, $(3, 3)$ |
   | 4 | $(0, 1)$, $(4, 2)$ |

   $(4, 2)$ apparaît au niveau 4 : **4 opérations**. Remplir le 3 L $(0, 3)$, le verser dans le 4 L $(3, 0)$, remplir le 3 L $(3, 3)$, compléter le 4 L $(4, 2)$. Le 3 L contient alors 2 litres.

   </details>

5. Énigme du passeur : écris les 8 états d'une solution la plus courte, de PLCX à $\emptyset$ (la rive de départ à chaque fois).
   <details><summary>Solution</summary>

   PLCX, LX (chèvre traversée), PLX (retour seul), L (chou traversé), PLC (chèvre ramenée), C (loup traversé), PC (retour seul), $\emptyset$ (chèvre traversée). Ça fait 7 traversées. L'autre solution la plus courte emmène d'abord le loup : PLX, X, PCX, C.

   </details>

6. Type examen. Graphe non orienté avec les arêtes $\{a,b\}$, $\{a,d\}$, $\{b,c\}$, $\{b,e\}$, $\{c,f\}$, $\{d,e\}$, $\{e,f\}$, $\{g,h\}$. (1) BFS depuis $a$ avec le tableau et la file. (2) Un plus court chemin de $a$ à $f$. (3) Les composantes connexes. (4) Le graphe est-il biparti ?
   <details><summary>Solution</summary>

   **1.** Sers $a$ : découvre $b$, $d$ ($d = 1$), $F = (b, d)$. Sers $b$ : découvre $c$, $e$ ($d = 2$, père $b$), $F = (d, c, e)$. Sers $d$ : $e$ est gris. $F = (c, e)$. Sers $c$ : découvre $f$ ($d = 3$, père $c$), $F = (e, f)$. Sers $e$ : $f$ est gris. Sers $f$ : rien.

   | | $a$ | $b$ | $c$ | $d$ | $e$ | $f$ | $g$ | $h$ |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | $d$ | 0 | 1 | 2 | 1 | 2 | 3 | $\infty$ | $\infty$ |
   | $\pi$ | – | $a$ | $b$ | $a$ | $b$ | $c$ | – | – |

   **2.** Remonte $f, c, b, a$ : le chemin est $a \to b \to c \to f$, longueur 3.

   **3.** Un deuxième lancement depuis $g$ atteint $h$. Deux composantes : $\{a, b, c, d, e, f\}$ et $\{g, h\}$.

   **4.** Niveaux de la première composante : 0 $\{a\}$, 1 $\{b, d\}$, 2 $\{c, e\}$, 3 $\{f\}$. Aucune arête ne reste dans un niveau ($bd$ et $ce$ ne sont pas des arêtes). La deuxième composante est une seule arête. Donc il est **biparti** : $\{a, c, e, g\}$ et $\{b, d, f, h\}$.

   </details>
