---
id: graph-traversal
title: "Parcours de graphes : BFS, DFS, circuits et ordre topologique"
lang: fr
---

## Learn

Un **parcours** visite chaque sommet accessible depuis un sommet de départ $s$, exactement une fois. Il y a deux stratégies, et presque tous les algorithmes de graphes des chapitres suivants reposent sur l'une d'elles.

| | BFS (largeur) | DFS (profondeur) |
| --- | --- | --- |
| Idée | Niveau par niveau, comme une vague | Aller le plus loin possible, puis remonter |
| Structure | **File** (FIFO) | **Pile** (LIFO) ou récursivité |
| Enregistre | $d[x]$ distance, $\pi[x]$ père | dates $dec[x]$, $fin[x]$, $\pi[x]$ |
| Coût | $O(n + m)$ avec des listes | $O(n + m)$ avec des listes |

Les deux utilisent trois couleurs : **blanc** (non découvert), **gris** (en cours), **noir** (terminé). Les pères $\pi$ forment une **arborescence de parcours** de racine $s$.

### BFS pas à pas

```
BFS(G, s):
  pour tout x : couleur blanc, d[x] = ∞, π[x] = nil
  couleur[s] = gris ; d[s] = 0 ; F = (s)
  tant que F non vide :
    x = défiler(F)
    pour chaque y dans Γ+(x) :
      si couleur[y] = blanc :
        couleur[y] = gris ; d[y] = d[x] + 1 ; π[y] = x
        enfiler(F, y)
    couleur[x] = noir
```

Exemple du cours, voisins dans l'ordre alphabétique. Arêtes : $s$–$a$, $s$–$b$, $a$–$c$, $a$–$d$, $b$–$d$, $b$–$e$, $c$–$f$, $d$–$f$, $e$–$g$, $f$–$g$.

| Défilé | Découverts | File après |
| --- | --- | --- |
| $s$ | $a, b$ ($d = 1$) | $a, b$ |
| $a$ | $c, d$ ($d = 2$) | $b, c, d$ |
| $b$ | $e$ ($d = 2$) ; $d$ est déjà gris | $c, d, e$ |
| $c$ | $f$ ($d = 3$) | $d, e, f$ |
| $d$ | rien de nouveau | $e, f$ |
| $e$ | $g$ ($d = 3$) | $f, g$ |
| $f$, $g$ | rien de nouveau | vide |

Résultat : $d = (s{:}0, a{:}1, b{:}1, c{:}2, d{:}2, e{:}2, f{:}3, g{:}3)$. Pour obtenir un plus court chemin vers $g$, on remonte les pères : $g \to e \to b \to s$, donc $s \to b \to e \to g$, de longueur 3.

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
step: Départ : $s$ est gris, $d[s] = 0$. File : ($s$). Le nombre à côté d'un sommet est $d$.
seen s
note s 0
step: On défile $s$. Ses voisins blancs $a$, $b$ reçoivent $d = 1$, père $s$. File : $a, b$. $s$ devient noir.
done s s-a s-b
seen a b
note a 1
note b 1
step: On défile $a$. On découvre $c$, $d$ ($d = 2$). File : $b, c, d$.
done a a-c a-d
seen c d
note c 2
note d 2
step: On défile $b$. On découvre $e$ ($d = 2$). $d$ est déjà gris : on l'ignore. File : $c, d, e$.
done b b-e
seen e
note e 2
dim b-d
step: On défile $c$. On découvre $f$ ($d = 3$). File : $d, e, f$.
done c c-f
seen f
note f 3
step: On défile $d$. Son voisin $f$ est déjà gris : rien de nouveau. File : $e, f$.
done d
dim d-f
step: On défile $e$. On découvre $g$ ($d = 3$). File : $f, g$.
done e e-g
seen g
note g 3
step: On défile $f$, puis $g$ : rien de nouveau. La file est vide. On remonte les pères depuis $g$ : $s \to b \to e \to g$, longueur 3.
done f g
dim f-g
good s-b b-e e-g
```


**Usages du BFS :** plus courts chemins quand les arcs n'ont pas de coût, composantes connexes (relancer le BFS depuis chaque sommet blanc : nombre de relances = nombre de composantes), tester si un graphe est biparti. L'examen demande le BFS « et son application », donc chaque usage a ses exemples résolus dans la leçon suivante, Applications du BFS.

<details><summary>Vérifie-toi : pourquoi d est-il déjà gris quand on défile b ?</summary>

$a$ a été défilé avant $b$ et a découvert $d$ en premier. Un sommet gris est déjà dans la file, donc il est ignoré. C'est ce qui garde $d[d] = 2$ et $\pi[d] = a$.

</details>

### DFS pas à pas

```
Visiter(x):
  t = t + 1 ; dec[x] = t ; couleur[x] = gris
  pour chaque y dans Γ+(x) :
    si couleur[y] = blanc : π[y] = x ; Visiter(y)
  t = t + 1 ; fin[x] = t ; couleur[x] = noir
```

Exemple du cours, départ en $a$, listes triées. Arcs : $a\to b$, $b \to c$, $b \to d$, $c \to a$, $c \to e$, $d \to e$, $e \to f$, $f \to d$.

| Sommet | $a$ | $b$ | $c$ | $d$ | $e$ | $f$ |
| --- | --- | --- | --- | --- | --- | --- |
| $\pi$ | nil | $a$ | $b$ | $f$ | $c$ | $e$ |
| $dec$ | 1 | 2 | 3 | 6 | 4 | 5 |
| $fin$ | 12 | 11 | 10 | 7 | 9 | 8 |

La visite va $a \to b \to c \to e \to f \to d$, puis remonte. Les intervalles $[dec, fin]$ sont soit **emboîtés**, soit **disjoints** (propriété des parenthèses). Emboîtés signifie qu'un sommet est descendant de l'autre.

```graph
a at 0 1
b at 1.2 0
c at 1.2 2
d at 2.6 0
e at 2.6 2
f at 3.6 1
a -> b
b -> c
b -> d
c -> a
c -> e
d -> e
e -> f
f -> d
step: Visite de $a$ : $dec[a] = 1$, $a$ est gris. La note est $dec/fin$.
seen a
note a 1/–
step: $a \to b$, $b$ est blanc : visite de $b$, $dec = 2$.
seen b
done a-b
note b 2/–
step: $b \to c$, blanc : visite de $c$, $dec = 3$.
seen c
done b-c
note c 3/–
step: $c \to a$, mais $a$ est **gris** : arc arrière. $a$ est un ancêtre de $c$, donc le graphe a un circuit $a \to b \to c \to a$.
bad c-a
step: $c \to e$, blanc : visite de $e$, $dec = 4$.
seen e
done c-e
note e 4/–
step: $e \to f$ : visite de $f$, $dec = 5$. Puis $f \to d$ : visite de $d$, $dec = 6$.
seen f d
done e-f f-d
note f 5/–
note d 6/–
step: $d \to e$ : $e$ est gris, encore un arc arrière. $d$ n'a plus rien : $fin[d] = 7$, $d$ devient noir.
bad d-e
done d
note d 6/7
step: On remonte : $fin[f] = 8$, $fin[e] = 9$, $fin[c] = 10$.
done f e c
note f 5/8
note e 4/9
note c 3/10
step: $b \to d$ : $d$ est déjà noir, arc avant. $fin[b] = 11$, puis $fin[a] = 12$. Les arcs bleus forment l'arbre du DFS.
dim b-d
done b a
note b 2/11
note a 1/12
```


<figure class="fig">
<svg viewBox="0 0 340 433" role="img" aria-label="Arborescence du parcours en profondeur avec arcs retour et avant">
<path class="f-line" d="M160.0,57.0 L160.0,72.0"/>
<polygon class="f-head" points="160.0,81.0 154.0,70.0 166.0,70.0"/>
<path class="f-line" d="M160.0,131.0 L160.0,146.0"/>
<polygon class="f-head" points="160.0,155.0 154.0,144.0 166.0,144.0"/>
<path class="f-line" d="M160.0,205.0 L160.0,220.0"/>
<polygon class="f-head" points="160.0,229.0 154.0,218.0 166.0,218.0"/>
<path class="f-line" d="M160.0,279.0 L160.0,294.0"/>
<polygon class="f-head" points="160.0,303.0 154.0,292.0 166.0,292.0"/>
<path class="f-line" d="M160.0,353.0 L160.0,368.0"/>
<polygon class="f-head" points="160.0,377.0 154.0,366.0 166.0,366.0"/>
<path class="f-line f-dash" d="M135.0,180.0 C40.0,180.0 40.0,32.0 126.0,32.0"/>
<polygon class="f-head" points="135.0,32.0 124.0,38.0 124.0,26.0"/>
<path class="f-line f-dash" d="M135.0,402.0 C40.0,402.0 40.0,254.0 126.0,254.0"/>
<polygon class="f-head" points="135.0,254.0 124.0,260.0 124.0,248.0"/>
<path class="f-line f-dash" d="M185.0,106.0 C290.0,106.0 290.0,402.0 194.0,402.0"/>
<polygon class="f-head" points="185.0,402.0 196.0,396.0 196.0,408.0"/>
<text class="f-xs f-halo" x="62" y="111.0">arc retour</text>
<text class="f-xs f-halo" x="62" y="333.0">arc retour</text>
<text class="f-xs f-halo" x="246" y="259.0">arc avant</text>
<circle class="f-a" cx="160" cy="32" r="25"/>
<text class="f-b" x="160" y="32.6">a</text>
<text class="f-xs" x="160" y="48.0">1/12</text>
<circle class="f-a" cx="160" cy="106" r="25"/>
<text class="f-b" x="160" y="106.6">b</text>
<text class="f-xs" x="160" y="122.0">2/11</text>
<circle class="f-a" cx="160" cy="180" r="25"/>
<text class="f-b" x="160" y="180.6">c</text>
<text class="f-xs" x="160" y="196.0">3/10</text>
<circle class="f-a" cx="160" cy="254" r="25"/>
<text class="f-b" x="160" y="254.6">e</text>
<text class="f-xs" x="160" y="270.0">4/9</text>
<circle class="f-a" cx="160" cy="328" r="25"/>
<text class="f-b" x="160" y="328.6">f</text>
<text class="f-xs" x="160" y="344.0">5/8</text>
<circle class="f-a" cx="160" cy="402" r="25"/>
<text class="f-b" x="160" y="402.6">d</text>
<text class="f-xs" x="160" y="418.0">6/7</text>
</svg>
</figure>
<p class="caption">Les flèches pleines forment l'arborescence du DFS. Les flèches pointillées sont les arcs qui atteignent un sommet déjà découvert.</p>

**Types d'arcs pendant un DFS :** arc d'arborescence (vers un sommet blanc), **arc retour** (vers un sommet **gris**, un ancêtre), arc avant ou transverse (vers un sommet noir, comme $b \to d$).

### La question basique de DFS à l'examen

L'examen annonce « une question basique sur le parcours en profondeur ». Attends-toi à ceci : dérouler le DFS depuis un sommet donné, écrire $dec$ et $fin$, donner l'arborescence DFS (les pères), et peut-être dire s'il y a un circuit. Le cours écrit le déroulement avec la **pile d'appels** : les sommets entrés et pas encore finis.

| $t$ | Ce qui se passe | Pile d'appels après |
| --- | --- | --- |
| 1 | On visite $a$ : $dec[a] = 1$ | $a$ |
| 2 | $b$ est le premier successeur blanc de $a$ : $dec[b] = 2$ | $a, b$ |
| 3 | On visite $c$ : $dec[c] = 3$ | $a, b, c$ |
| | $c \to a$ : $a$ est gris, arc arrière | $a, b, c$ |
| 4 | On visite $e$ : $dec[e] = 4$ | $a, b, c, e$ |
| 5 | On visite $f$ : $dec[f] = 5$ | $a, b, c, e, f$ |
| 6 | On visite $d$ : $dec[d] = 6$ | $a, b, c, e, f, d$ |
| | $d \to e$ : $e$ est gris, arc arrière | $a, b, c, e, f, d$ |
| 7 | $d$ n'a plus rien : $fin[d] = 7$ | $a, b, c, e, f$ |
| 8 | $fin[f] = 8$ | $a, b, c, e$ |
| 9 | $fin[e] = 9$ | $a, b, c$ |
| 10 | $fin[c] = 10$ | $a, b$ |
| | $b \to d$ : $d$ est noir, arc avant | $a, b$ |
| 11 | $fin[b] = 11$ | $a$ |
| 12 | $fin[a] = 12$ | $\emptyset$ |

Le cours résume ensuite tout dans un tableau, avec la couleur à la fin (N pour noir).

| Sommet | $a$ | $b$ | $c$ | $d$ | $e$ | $f$ |
| --- | --- | --- | --- | --- | --- | --- |
| $\pi$ | nil | $a$ | $b$ | $f$ | $c$ | $e$ |
| $dec$ | 1 | 2 | 3 | 6 | 4 | 5 |
| $fin$ | 12 | 11 | 10 | 7 | 9 | 8 |
| couleur | N | N | N | N | N | N |

Ce qu'il faut écrire dans une réponse de DFS basique :

1. L'ordre de la visite, avec la pile d'appels, comme dans le premier tableau.
2. Le tableau récapitulatif : $\pi$, $dec$, $fin$ pour chaque sommet. L'horloge finit à $2n$ (ici 12).
3. L'arborescence DFS : les arcs $\pi[x] \to x$.
4. Si on le demande : chaque arc arrière trouvé, et le circuit qu'il ferme.

La détection de circuits fait partie du chapitre DFS du cours. Le tri topologique et Kosaraju (plus bas) viennent des mêmes diapos, mais ils vont au-delà d'une question basique.

<details><summary>Vérifie-toi : quand t = 6, quels sommets sont gris ?</summary>

Ceux de la pile d'appels : $a, b, c, e, f, d$. Un sommet est gris de son $dec$ à son $fin$, c'est-à-dire exactement pendant qu'il est dans la pile.

</details>

### Application 1 : détecter un circuit

Un graphe orienté a un circuit $\iff$ un DFS rencontre un **arc retour** : un arc $(x, y)$ avec $y$ gris. Ici $c \to a$ donne le circuit $a \to b \to c \to a$. Pour un graphe non orienté, un cycle existe dès qu'on rencontre un voisin gris qui n'est pas le père $\pi[x]$.

### Application 2 : tri topologique

Un **ordre topologique** numérote les sommets de sorte que chaque arc aille d'un sommet antérieur vers un sommet postérieur. Il existe $\iff$ le graphe n'a **pas de circuit**. Pour l'obtenir, on trie les sommets par **$fin$ décroissant** d'un DFS. C'est la base de l'ordonnancement de projets (chapitre 3).

### Application 3 : composantes fortement connexes (Kosaraju)

1. Faire un DFS sur $G$ et noter les dates $fin$.
2. Construire le graphe transposé $G^t$ (inverser chaque arc).
3. Faire un DFS sur $G^t$, en prenant les sommets de départ par **$fin$ décroissant**.
4. Chaque arborescence de ce second DFS est une **composante fortement connexe** (CFC).

Exemple du cours : ordre $a, b, c, e, f, d$ (fins 12 à 7). Dans $G^t$, le DFS depuis $a$ atteint $c$ et $b$ : CFC $\{a, b, c\}$. Le prochain sommet blanc est $e$ : CFC $\{d, e, f\}$.

### Erreurs fréquentes

- **Utiliser une pile pour le BFS ou une file pour le DFS.** Le BFS prend le sommet le plus ancien (file), le DFS le plus récent (pile).
- **Découvrir un sommet deux fois.** Seuls les sommets **blancs** sont découverts.
- **Oublier d'augmenter $t$ à la fin d'une visite.** Cela décale chaque $fin$.
- **Ordre topologique par $fin$ croissant.** Trie par $fin$ décroissant.
- **Dans Kosaraju, faire le second DFS sur $G$.** Le second DFS se fait sur $G^t$.

### En une phrase

Le BFS (file) explore niveau par niveau et donne les distances sans poids ; le DFS (pile) date chaque sommet, et ses arcs retour révèlent les circuits.

## Learn (beginner)

### Ce que tu sauras faire

- Dérouler un BFS avec une file et donner la distance et le père de chaque sommet.
- Dérouler un DFS et remplir les dates $dec/fin$ sans décaler l'horloge.
- Dire si un graphe orienté a un circuit, en repérant un arc retour.
- Donner un ordre topologique à partir des dates $fin$.

### Étape 1 : trois couleurs

Les deux parcours colorient les sommets :

- **Blanc** : pas encore découvert.
- **Gris** : découvert, encore en cours.
- **Noir** : terminé.

Seul un sommet blanc peut être découvert. Cette règle suffit à empêcher de visiter un sommet deux fois.

<details><summary>Essaie : tu regardes un voisin déjà gris. Que fais-tu ?</summary>

Rien. Il est déjà découvert, tu le sautes.

</details>

### Étape 2 : BFS, la file à la boulangerie

Le BFS explore par vagues : le départ, puis tous ses voisins, puis les voisins de ceux-ci. Il garde une **file** : le premier entré est le premier sorti, comme la queue à la boulangerie.

À chaque tour : prends le sommet en tête de file. Chaque voisin **blanc** devient gris, reçoit $d = d(\text{tête}) + 1$, reçoit la tête comme père $\pi$, et va en fin de file. Puis le sommet de tête devient noir.

<details><summary>Essaie : la file est (b, c) et tu prends b. b a les voisins blancs d et e. Quelle est la file maintenant ?</summary>

(c, d, e). Les nouveaux vont en fin de file.

</details>

### Étape 3 : ce que donne le BFS

$d[x]$ est le plus petit nombre d'arêtes du départ jusqu'à $x$. Remonte les pères depuis $x$ pour obtenir ce chemin à l'envers. Si des sommets restent blancs, ils ne sont pas atteignables depuis le départ.

<details><summary>Essaie : π[g] = e, π[e] = b, π[b] = s. Quel est le plus court chemin de s à g ?</summary>

À l'envers : g, e, b, s. Le chemin est donc s, b, e, g, avec 3 arêtes.

</details>

### Étape 4 : DFS, la pile d'assiettes

Le DFS va aussi loin que possible, puis revient. Pense à un labyrinthe : suis un couloir jusqu'au bout, puis reviens au dernier carrefour et essaie le couloir suivant.

Une horloge $t$ part de 0. Chaque fois que tu **entres** dans un sommet, ajoute 1 à $t$ et note-le comme $dec$. Chaque fois que tu en **sors** (plus de voisin blanc), ajoute 1 à $t$ et note-le comme $fin$. Chaque sommet reçoit donc deux dates, et l'horloge finit à $2n$.

<details><summary>Essaie : un DFS sur 5 sommets. Quelle est la plus grande date ?</summary>

$2 \times 5 = 10$. Chaque sommet utilise deux tops d'horloge.

</details>

### Étape 5 : l'arc retour veut dire circuit

Pendant un DFS, regarde chaque arc $x \to y$ quand tu le rencontres :

- $y$ blanc : **arc d'arborescence**. Tu entres dans $y$.
- $y$ gris : **arc retour**. $y$ est un ancêtre encore ouvert, tu as trouvé un circuit.
- $y$ noir : arc avant ou transverse. Rien de spécial.

Un graphe orienté a donc un circuit exactement quand un DFS trouve un arc retour.

<details><summary>Essaie : tu es en c, et a est gris. Tu rencontres l'arc c → a. Qu'est-ce que ça veut dire ?</summary>

Un arc retour. a est un ancêtre de c, donc il y a un circuit qui descend de a jusqu'à c et revient en a.

</details>

### Étape 6 : l'ordre topologique

Un **ordre topologique** range les sommets pour que chaque arc aille de gauche à droite. C'est un ordre valable pour des tâches avec des règles « doit venir avant ». Il n'existe que s'il n'y a pas de circuit.

Méthode : fais un DFS, puis range les sommets par $fin$ **décroissant**.

<details><summary>Essaie : les dates fin sont a 12, b 7, c 11. Dans quel ordre viennent-ils ?</summary>

a (12), c (11), b (7).

</details>

### Méthode pour l'examen : BFS

1. Écris les listes de voisins, dans l'ordre imposé par l'énoncé (souvent alphabétique).
2. Tableau à trois colonnes : sommet pris en tête de file, sommets découverts avec leur $d$, file après.
3. Ne découvre que des sommets blancs. Note le père de chaque nouveau sommet.
4. Réponds avec le tableau récapitulatif du cours : une colonne par sommet, lignes $d$ et $\pi$. Ajoute un chemin relu par les pères si on le demande.

### Méthode pour l'examen : DFS, circuit et ordre topologique

1. Horloge à 0. On entre dans un sommet : $t + 1$ est son $dec$. On en sort : $t + 1$ est son $fin$.
2. Essaie toujours les voisins dans l'ordre donné. Relance depuis le sommet blanc suivant s'il en reste.
3. Nomme chaque arc : arborescence, retour (vers gris), avant ou transverse (vers noir).
4. Un arc retour veut dire un circuit, donc pas d'ordre topologique. Pas d'arc retour : range les sommets par $fin$ décroissant.
5. Vérifie l'ordre : chaque arc doit aller de gauche à droite.

### Exercice type examen, résolu lentement

**Exercice.** Graphe orienté avec les arcs a → b, a → c, b → d, c → d, c → e, d → f, e → f. Les voisins sont pris dans l'ordre alphabétique.

1. Déroule un BFS depuis $a$. Donne $d$ et $\pi$.
2. Déroule un DFS depuis $a$. Donne $dec$ et $fin$, et nomme chaque arc.
3. Le graphe a-t-il un circuit ? Sinon, donne un ordre topologique.
4. On ajoute l'arc f → a. Qu'est-ce qui change ?

**1. BFS depuis a.**

| Pris | Découverts | File après |
| --- | --- | --- |
| a | b, c ($d = 1$, père a) | b, c |
| b | d ($d = 2$, père b) | c, d |
| c | e ($d = 2$, père c) ; d est déjà gris | d, e |
| d | f ($d = 3$, père d) | e, f |
| e | rien de nouveau, f est gris | f |
| f | rien | vide |

Donc $d$ : a 0, b 1, c 1, d 2, e 2, f 3. Pères : b et c viennent de a, d de b, e de c, f de d.

**2. DFS depuis a.** Utilise Suivant pour suivre l'horloge. La note est $dec/fin$.

```graph
a at 0 1
b at 1.2 0
c at 1.2 2
d at 2.6 0
e at 2.6 2
f at 3.8 1
a -> b
a -> c
b -> d
c -> d
c -> e
d -> f
e -> f
step: L'horloge part de 0. Tous les sommets sont blancs.
step: On entre dans **a** : $dec[a] = 1$. Son premier voisin est b.
seen a
note a 1/–
step: On entre dans **b** ($dec = 2$), puis **d** ($dec = 3$), puis **f** ($dec = 4$). Chaque arc va vers un sommet blanc : arcs d'arborescence.
seen b d f
done a-b b-d d-f
note b 2/–
note d 3/–
note f 4/–
step: f n'a pas de voisin : $fin[f] = 5$. De retour en d, plus rien : $fin[d] = 6$. De retour en b : $fin[b] = 7$.
done f d b
note f 4/5
note d 3/6
note b 2/7
step: De retour en a, le voisin suivant c est blanc : on entre dans **c**, $dec = 8$. Son arc c → d tombe sur un sommet **noir** : arc transverse.
seen c
done a-c
dim c-d
note c 8/–
step: On entre dans **e** ($dec = 9$). e → f tombe sur f, noir : arc transverse. $fin[e] = 10$.
done e c-e
dim e-f
note e 9/10
step: $fin[c] = 11$, puis $fin[a] = 12$. Aucun arc n'a rencontré de sommet gris : pas d'arc retour.
done c a
note c 8/11
note a 1/12
```

| Sommet | a | b | c | d | e | f |
| --- | --- | --- | --- | --- | --- | --- |
| $dec$ | 1 | 2 | 8 | 3 | 9 | 4 |
| $fin$ | 12 | 7 | 11 | 6 | 10 | 5 |

Arcs d'arborescence : a → b, b → d, d → f, a → c, c → e. Arcs transverses : c → d et e → f, tous deux vers un sommet noir.

**3. Circuit ?** Aucun arc retour n'est apparu, donc pas de circuit. Ordre topologique, par $fin$ décroissant : a (12), c (11), e (10), b (7), d (6), f (5). Vérifie chaque arc : a → b, a → c, b → d, c → d, c → e, d → f, e → f vont tous de gauche à droite.

**4. Avec f → a.** Quand le DFS arrive en f, $a$ est encore gris (il reste ouvert jusqu'à la fin). f → a est donc un arc retour, et a, b, d, f, a est un circuit. Il n'y a plus d'ordre topologique.

### À retenir

- Blanc, gris, noir : seuls les sommets blancs sont découverts.
- Le BFS utilise une file et donne les distances en nombre d'arêtes.
- DFS : un top d'horloge pour entrer, un pour sortir. La dernière date est $2n$.
- Arc retour (vers un sommet gris) veut dire circuit.
- Ordre topologique : $fin$ décroissant, seulement sans circuit.

## Key points

- BFS : file (FIFO), niveau par niveau ; $d[y] = d[x] + 1$ ; les pères donnent les plus courts chemins sans poids.
- DFS : pile ou récursivité ; $dec[x]$ quand il devient gris, $fin[x]$ quand il devient noir ; intervalles emboîtés ou disjoints.
- Les deux coûtent $O(n + m)$ avec des listes de successeurs.
- Couleurs : blanc = non découvert, gris = en cours, noir = terminé.
- Circuit $\iff$ le DFS trouve un arc retour (vers un sommet gris).
- Un ordre topologique existe $\iff$ pas de circuit ; trier par $fin$ décroissant.
- Kosaraju : DFS sur $G$, puis DFS sur $G^t$ par $fin$ décroissant ; chaque arborescence est une CFC.

## Cards

Q: Quelle structure de données utilise le BFS ?
A: Une file (FIFO).

Q: Quelle structure de données utilise le DFS ?
A: Une pile (LIFO), ou la récursivité.

Q: Que signifie $d[y]$ après un BFS depuis $s$ ?
A: La distance (nombre d'arcs) de $s$ à $y$.

Q: Comment reconstruire un plus court chemin après un BFS ?
A: Remonter les pères $\pi$ depuis la cible jusqu'à $s$.

Q: Complexité du BFS et du DFS avec des listes de successeurs ?
A: $O(n + m)$.

Q: Que sont $dec[x]$ et $fin[x]$ ?
A: L'instant où $x$ devient gris (découvert) et l'instant où il devient noir (terminé).

Q: Énonce la propriété des parenthèses.
A: Pour deux sommets, les intervalles $[dec, fin]$ sont soit disjoints, soit emboîtés ; emboîtés signifie que l'un est descendant de l'autre.

Q: Comment le DFS détecte-t-il un circuit ?
A: Il rencontre un arc retour : un arc vers un sommet gris.

Q: Quand un ordre topologique existe-t-il, et comment l'obtenir ?
A: Quand le graphe n'a pas de circuit ; trier les sommets par $fin$ décroissant d'un DFS.

Q: L'algorithme de Kosaraju en bref ?
A: DFS sur $G$ pour les dates $fin$, puis DFS sur le graphe transposé par $fin$ décroissant ; chaque arborescence est une composante fortement connexe.

Q: Comment compter les composantes connexes avec le BFS ?
A: Relancer le BFS depuis chaque sommet blanc ; le nombre de relances est le nombre de composantes.

## Quiz

### Le BFS depuis $s$ défile $s$, puis $a$. Que devient un voisin de $a$ déjà gris ?
- [ ] Il est ajouté à nouveau dans la file
- [x] Il est ignoré
- [ ] Sa distance est mise à jour
> Seuls les sommets blancs sont découverts, ce qui garde chaque sommet une seule fois dans la file.

### Dans le DFS du cours, $dec[e] = 4$ et $fin[e] = 9$. Quel intervalle peut appartenir à un descendant de $e$ ?
- [x] $[5, 8]$
- [ ] $[3, 10]$
- [ ] $[2, 11]$
> L'intervalle d'un descendant est emboîté dans $[4, 9]$. Les deux autres le contiennent, ce sont donc des ancêtres.

### Le DFS trouve l'arc $c \to a$ alors que $a$ est gris. Que peut-on conclure ?
- [ ] Le graphe est un arbre
- [x] Le graphe a un circuit
- [ ] $a$ est une source
> Un arc vers un sommet gris est un arc retour : $a \leadsto c \to a$ est un circuit.

### Comment obtenir un ordre topologique à partir d'un DFS ?
- [ ] Par $dec$ croissant
- [ ] Par $fin$ croissant
- [x] Par $fin$ décroissant
> Le sommet qui termine en dernier n'a pas de successeur non terminé, donc il peut passer en premier.

### Quel parcours trouve le plus court chemin dans un graphe non valué ?
- [x] BFS
- [ ] DFS
- [ ] Les deux, toujours
> Le BFS explore par distance ; le DFS peut atteindre la cible d'abord par un long détour.

## Practice

1. Fais un BFS depuis 1 sur $\Gamma^+(1) = \{2, 4\}$, $\Gamma^+(2) = \{3, 5\}$, $\Gamma^+(3) = \{6\}$, $\Gamma^+(4) = \{1\}$, $\Gamma^+(5) = \{4\}$, $\Gamma^+(6) = \{5\}$. Donne $d$ et $\pi$.
   <details><summary>Solution</summary>

   | | 1 | 2 | 3 | 4 | 5 | 6 |
   | --- | --- | --- | --- | --- | --- | --- |
   | $d$ | 0 | 1 | 2 | 1 | 2 | 3 |
   | $\pi$ | – | 1 | 2 | 1 | 2 | 3 |

   </details>

2. Fais un DFS depuis 1 sur le même graphe. Y a-t-il un circuit ? Le graphe est-il fortement connexe ?
   <details><summary>Solution</summary>

   La visite va $1 \to 2 \to 3 \to 6 \to 5 \to 4$. Dates : $dec = (1, 2, 3, 6, 5, 4)$ et $fin = (12, 11, 10, 7, 8, 9)$ pour les sommets 1 à 6. L'arc $4 \to 1$ atteint un sommet gris : circuit $1 \to 2 \to 3 \to 6 \to 5 \to 4 \to 1$. Ce circuit passe par les six sommets, donc le graphe est fortement connexe (une seule CFC).

   </details>

3. Donne un ordre topologique de : Maths → PL, Maths → Graphes, Algo 1 → Algo 2, Algo 2 → Graphes, PL → Optim, Graphes → Optim.
   <details><summary>Solution</summary>

   Un ordre valide : Algo 1, Algo 2, Maths, Graphes, PL, Optim. Vérification : chaque flèche va vers la droite. (D'autres ordres conviennent aussi, par exemple Maths, Algo 1, Algo 2, PL, Graphes, Optim.)

   </details>

4. Type examen. Trouve les composantes fortement connexes avec Kosaraju. $\Gamma^+(1) = \{2\}$, $\Gamma^+(2) = \{3, 4\}$, $\Gamma^+(3) = \{1\}$, $\Gamma^+(4) = \{5\}$, $\Gamma^+(5) = \{6\}$, $\Gamma^+(6) = \{4, 7\}$, $\Gamma^+(7) = \emptyset$. Commence le premier DFS en 1 et prends les voisins par ordre croissant.
   <details><summary>Solution</summary>

   **Étape 1 : DFS sur $G$.** La visite va 1, 2, 3, puis revient à 2, puis 4, 5, 6, 7.

   | Sommet | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
   | --- | --- | --- | --- | --- | --- | --- | --- |
   | $dec$ | 1 | 2 | 3 | 5 | 6 | 7 | 8 |
   | $fin$ | 14 | 13 | 4 | 12 | 11 | 10 | 9 |

   3 finit à 4, car son seul arc va vers 1, qui est gris. Par $fin$ décroissant, l'ordre est 1, 2, 4, 5, 6, 7, 3.

   **Étape 2 : inverser chaque arc.** $G^t$ a $\Gamma^+(1) = \{3\}$, $\Gamma^+(2) = \{1\}$, $\Gamma^+(3) = \{2\}$, $\Gamma^+(4) = \{2, 6\}$, $\Gamma^+(5) = \{4\}$, $\Gamma^+(6) = \{5\}$, $\Gamma^+(7) = \{6\}$.

   **Étape 3 : DFS sur $G^t$ dans cet ordre.** Depuis 1 : 1, 3, 2. Arborescence $\{1, 2, 3\}$. Le prochain sommet blanc est 4 : 4 voit 2 (noir), puis 6, puis 5. Arborescence $\{4, 5, 6\}$. Le prochain sommet blanc est 7 : 7 voit 6 (noir). Arborescence $\{7\}$.

   **Réponse :** trois CFC, $\{1, 2, 3\}$, $\{4, 5, 6\}$ et $\{7\}$.

   </details>
