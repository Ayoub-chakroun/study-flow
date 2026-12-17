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

Exemple du cours, voisins dans l'ordre alphabétique. Arêtes : $s$–$a$, $s$–$b$, $a$–$c$, $a$–$d$, $b$–$d$, $b$–$e$, $c$–$f$, $d$–$f$, $e$–$g$.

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
good s-b b-e e-g
```


**Usages du BFS :** plus courts chemins quand les arcs n'ont pas de coût, composantes connexes (relancer le BFS depuis chaque sommet blanc : nombre de relances = nombre de composantes), tester si un graphe est biparti.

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

### Application 1 : détecter un circuit

Un graphe orienté a un circuit $\iff$ un DFS rencontre un **arc retour** : un arc $(x, y)$ avec $y$ gris. Ici $c \to a$ donne le circuit $a \to b \to c \to a$. Pour un graphe non orienté, un cycle existe dès qu'on rencontre un voisin gris qui n'est pas le père $\pi[x]$.

### Application 2 : tri topologique

Un **ordre topologique** numérote les sommets de sorte que chaque arc aille d'un sommet antérieur vers un sommet postérieur. Il existe $\iff$ le graphe n'a **pas de circuit**. Pour l'obtenir, on trie les sommets par **$fin$ décroissant** d'un DFS. C'est la base de l'ordonnancement de projets (chapitre 3).

### Application 3 : composantes fortement connexes (Kosaraju)

1. Faire un DFS sur $G$ et noter les dates $fin$.
2. Construire le graphe transposé $G^t$ (inverser chaque arc).
3. Faire un DFS sur $G^t$, en prenant les sommets de départ par **$fin$ décroissant**.
4. Chaque arborescence de ce second DFS est une CFC.

Exemple du cours : ordre $a, b, c, e, f, d$ (fins 12 à 7). Dans $G^t$, le DFS depuis $a$ atteint $c$ et $b$ : CFC $\{a, b, c\}$. Le prochain sommet blanc est $e$ : CFC $\{d, e, f\}$.

### Erreurs fréquentes

- Utiliser une pile pour le BFS ou une file pour le DFS.
- Découvrir un sommet deux fois : seuls les sommets **blancs** sont découverts.
- Oublier d'augmenter $t$ à la fin d'une visite, ce qui décale chaque $fin$.
- Ordre topologique par $fin$ croissant au lieu de décroissant.
- Dans Kosaraju, faire le second DFS sur $G$ au lieu de $G^t$.

## Learn (beginner)

### Deux façons d'explorer un labyrinthe

Imagine que tu explores un bâtiment. Tu peux le visiter **étage par étage** : d'abord toutes les pièces à côté de l'entrée, puis toutes les pièces à côté de celles-là, et ainsi de suite. C'est le BFS. Ou tu peux suivre un couloir aussi loin que possible, et seulement quand tu arrives à une impasse, revenir au dernier carrefour et essayer un autre chemin. C'est le DFS.

### BFS : une file à la boulangerie

Le BFS garde une **file** : le premier sommet entré est le premier sorti. Tu prends le sommet en tête, tu regardes ses voisins, et tu mets les nouveaux à la fin. Comme tu termines un niveau entier avant le suivant, le numéro du niveau est exactement la **distance** depuis le départ. C'est pourquoi le BFS trouve les plus courts chemins quand chaque pas coûte pareil.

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
good s-b b-e e-g
```


### DFS : une pile d'assiettes

Le DFS garde une **pile** (ou utilise la récursivité, qui est une pile cachée) : le dernier sommet entré est le premier sorti. Chaque sommet reçoit deux dates : quand tu y entres pour la première fois ($dec$) et quand tu le quittes définitivement ($fin$). Les dates s'emboîtent comme des parenthèses : $(\,a\,(\,b\,(\,c\, \dots)\,)\,)$.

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


### Les couleurs simplifient tout

- **Blanc** : jamais vu.
- **Gris** : tu es dedans en ce moment (il est dans la pile, ou dans la file).
- **Noir** : complètement terminé.

Si le DFS trouve un arc vers un sommet **gris**, tu as tourné en rond : c'est un circuit.

### Pourquoi un ordre topologique compte

Pense aux prérequis des cours : Maths avant Graphes, Algo 1 avant Algo 2. Un ordre topologique est un planning où rien ne vient avant ses prérequis. Le DFS le donne gratuitement : le sommet qui termine **en dernier** n'a rien qui l'attend, donc il passe en premier dans la liste.

### Vérifie-toi

<details><summary>BFS ou DFS pour trouver le plus petit nombre de coups dans un casse-tête ?</summary>

BFS. Il visite les états par ordre de distance, donc la première fois qu'il atteint le but, c'est avec le moins de coups. Le cours l'utilise pour le casse-tête du passeur, du loup, de la chèvre et du chou : 7 traversées.

</details>

<details><summary>Un DFS rencontre un arc vers un sommet noir. Y a-t-il un circuit ?</summary>

Pas à cause de cet arc. Seul un arc vers un sommet **gris** (un arc retour) prouve un circuit.

</details>

### En une phrase

Le BFS utilise une file et donne les distances ; le DFS utilise une pile et donne les dates $dec/fin$, qui détectent les circuits, donnent un ordre topologique et trouvent les composantes fortement connexes.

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
