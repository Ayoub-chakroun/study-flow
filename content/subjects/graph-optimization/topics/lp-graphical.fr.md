---
id: lp-graphical
title: "Programmation linéaire : résolution graphique"
lang: fr
---

## Learn

Avec **deux variables**, un PL se résout sur un plan. Les vrais problèmes à beaucoup de variables demandent le simplexe, mais le dessin montre pourquoi le simplexe marche. À l'examen, la méthode graphique est un exercice complet : tracer, hachurer, trouver les sommets et donner l'optimum.

### Solution réalisable et solution optimale

Les sujets commencent souvent par « définir une solution ». Donne les deux définitions.

- Une **solution réalisable** (ou admissible) est un point $(x_1, x_2)$ qui vérifie toutes les contraintes, positivité comprise.
- Une **solution optimale** est une solution réalisable qui donne la meilleure valeur de $Z$ : la plus grande pour un max, la plus petite pour un min.

L'ensemble des solutions réalisables est la **région réalisable**. Un point en dehors n'est pas une solution du tout, même si son $Z$ a l'air bon.

<details><summary>Vérifie-toi : (5, 5) donne Z = 45 pour max 5x1 + 4x2, mais viole 6x1 + 4x2 ≤ 24. Est-ce une solution ?</summary>

Non. Il viole une contrainte, donc il n'est pas réalisable, et seuls les points réalisables peuvent être optimaux.

</details>

### Les quatre étapes du cours

1. Tracer chaque contrainte comme une droite, puis garder le côté permis.
2. Hachurer la **région réalisable**, là où tous les côtés permis se superposent.
3. Trouver les **sommets** (points extrêmes) de la région.
4. Calculer $Z$ en chaque sommet, ou faire glisser la droite de l'objectif, et garder le meilleur.

### Tracer une contrainte

Transforme l'inéquation en égalité. Trouve deux points de la droite : pose $x_1 = 0$ pour l'un, puis $x_2 = 0$ pour l'autre. Trace la droite qui passe par eux.

Puis teste l'origine $(0,0)$ dans l'inéquation. Si c'est vrai, le côté permis contient l'origine. Si c'est faux, c'est l'autre côté. Quand la droite passe par l'origine, teste un autre point, comme $(1, 0)$.

<details><summary>Vérifie-toi : trace 2x1 + x2 ≤ 22. Quels deux points, et quel côté ?</summary>

$x_1 = 0$ donne $(0, 22)$. $x_2 = 0$ donne $(11, 0)$. L'origine donne $0 \le 22$, vrai, donc le côté permis contient l'origine.

</details>

### Pourquoi l'optimum est en un sommet

Les points de même $Z$ forment une droite, appelée **droite d'iso-objectif** (iso-profit pour un max, iso-coût pour un min). Changer $Z$ déplace cette droite sans la tourner, donc toutes ces droites sont parallèles.

Fais glisser la droite dans le sens qui améliore $Z$. Le dernier point de la région qu'elle touche est l'optimum. Ce dernier contact est toujours un sommet, ou tout un côté quand la droite est parallèle à ce côté.

Donc si un optimum existe, il est atteint en un sommet de la région réalisable. Tu peux faire glisser la droite ou lister tous les sommets et comparer $Z$.

### Exemple du cours : max 300x1 + 200x2

$$
\max Z = 300x_1 + 200x_2
$$

- $x_1 + 2x_2 \le 20$ (1)
- $2x_1 + x_2 \le 22$ (2)
- $x_1 + x_2 \le 12$ (3)
- $x_1, x_2 \ge 0$

Les droites coupent les axes en : (1) $(0, 10)$ et $(20, 0)$, (2) $(0, 22)$ et $(11, 0)$, (3) $(0, 12)$ et $(12, 0)$. L'origine vérifie les trois, donc la région est du côté de l'origine pour chaque droite.

Les sommets sont $O$, les deux points des axes les plus proches de l'origine, et les croisements de droites voisines.

- $A = (0, 10)$, sur la droite (1).
- $B$ : droites (1) et (3). Soustrais (3) de (1) : $x_2 = 8$, puis $x_1 = 4$.
- $C$ : droites (2) et (3). Soustrais (3) de (2) : $x_1 = 10$, puis $x_2 = 2$.
- $D = (11, 0)$, sur la droite (2).

| Sommet | $Z = 300x_1 + 200x_2$ |
| --- | --- |
| $O(0, 0)$ | 0 |
| $A(0, 10)$ | 2000 |
| $B(4, 8)$ | 2800 |
| $C(10, 2)$ | **3400** |
| $D(11, 0)$ | 3300 |

L'optimum est $C = (10, 2)$ avec $Z = 3400$. Avec la droite d'iso-profit, pars de $300x_1 + 200x_2 = 1200$, qui passe par $(4, 0)$ et $(0, 6)$. Éloigne-la de l'origine : le dernier point de la région qu'elle touche est $C$.

En $C$, les droites (2) et (3) sont saturées. La droite (1) ne l'est pas : $10 + 4 = 14 < 20$.

<details><summary>Vérifie-toi : pourquoi (12, 0) n'est-il pas un sommet de cette région ?</summary>

Il viole la droite (2) : $2 \times 12 = 24 > 22$. La région s'arrête en $(11, 0)$.

</details>

### L'usine

$\max Z = 50x_1 + 60x_2$ avec $2x_1 + 2x_2 \le 10$, $9x_1 + 4x_2 \le 36$, $x_1 + 2x_2 \le 8$ et $x_1, x_2 \ge 0$.

Les sommets de la région réalisable sont :

| Sommet | $Z = 50x_1 + 60x_2$ |
| --- | --- |
| $(0, 0)$ | 0 |
| $(4, 0)$ | 200 |
| $(3{,}2 ; 1{,}8)$ | 268 |
| $(2, 3)$ | **280** |
| $(0, 4)$ | 240 |

L'optimum est $x_1 = 2$ et $x_2 = 3$, avec un bénéfice journalier de 280 D. Le point $(2,3)$ est l'intersection des droites $p$ et $m$. En effet, $2x_1 + 2x_2 = 10$ et $x_1 + 2x_2 = 8$ donnent $x_1 = 2$, $x_2 = 3$.

La contrainte $q$ n'y est pas saturée : $9 \cdot 2 + 4 \cdot 3 = 30 \le 36$.

<visual name="lp-region"></visual>

### Exemple de minimisation (le régime)

$\min Z = 20x_1 + 40x_2$ avec $2x_1 + x_2 \ge 16$, $x_1 + x_2 \ge 12$, $x_1 + 3x_2 \ge 18$.

La région n'est pas bornée, donc on fait glisser la droite vers l'origine. Les sommets sont $(0,16)$, $(4,8)$, $(9,3)$ et $(18,0)$, de coûts 640, 400, **300** et 360. Le meilleur régime est 9 unités de P et 3 de Q, pour 300 D.

### Région bornée ou non bornée

Le cours donne une règle selon la forme de la région. Elle vaut quand les coefficients de $Z$ sont positifs, comme dans tous les exemples du cours.

- **Région bornée** (un polygone fermé) : un optimum existe toujours, en un sommet.
- **Région non bornée et max** : $Z$ peut grandir sans fin, donc il n'y a pas d'optimum fini.
- **Région non bornée et min** : l'optimum existe, en un sommet proche de l'origine, comme pour le régime.

Le cours cite aussi deux autres cas.

- **Pas de solution** : les contraintes se contredisent, donc la région est vide.
- **Plusieurs solutions optimales** : la droite de l'objectif est parallèle au côté de la région où se trouve l'optimum. Chaque point de ce côté est optimal.

<details><summary>Vérifie-toi : max Z = x1 + x2 avec x1 ≥ 2 et x2 ≥ 1. Que se passe-t-il ?</summary>

La région n'est pas bornée et $Z$ grandit quand $x_1$ grandit, donc il n'y a pas d'optimum fini.

</details>

### Exemple résolu : DS 2025, exercice 2

**Énoncé.** $\max Z = 5x_1 + 4x_2$ avec $6x_1 + 4x_2 \le 24$ (1), $x_1 + 2x_2 \le 6$ (2), $x_2 \le 2$ (3), $x_2 - x_1 \le 1$ (4) et $x_1, x_2 \ge 0$. Définir une solution, puis résoudre graphiquement.

**Étape 1 : définitions.** Une solution réalisable est un point qui vérifie (1) à (4) et la positivité. Une solution optimale est une solution réalisable avec le plus grand $Z$.

**Étape 2 : tracer les droites.**

- (1) : $(0, 6)$ et $(4, 0)$. L'origine passe, garde le côté de l'origine.
- (2) : $(0, 3)$ et $(6, 0)$. L'origine passe.
- (3) : la droite horizontale $x_2 = 2$. Garde le dessous.
- (4) : $(0, 1)$ et $(-1, 0)$, donc trace-la par $(0, 1)$ et $(1, 2)$. L'origine donne $0 \le 1$, vrai, garde le côté sous la droite.

**Étape 3 : sommets.** Fais le tour de la région depuis l'origine.

- $(0, 0)$, puis $(4, 0)$ sur la droite (1).
- Droites (1) et (2) : de (2), $x_1 = 6 - 2x_2$. Alors $36 - 12x_2 + 4x_2 = 24$, donc $x_2 = 1{,}5$ et $x_1 = 3$.
- Droites (2) et (3) : $x_2 = 2$ donne $x_1 = 2$.
- Droites (3) et (4) : $x_2 = 2$ donne $x_1 = 1$.
- La droite (4) coupe l'axe $x_2$ en $(0, 1)$.

**Étape 4 : comparer $Z$.**

| Sommet | $Z = 5x_1 + 4x_2$ |
| --- | --- |
| $(0, 0)$ | 0 |
| $(4, 0)$ | 20 |
| $(3 ; 1{,}5)$ | **21** |
| $(2, 2)$ | 18 |
| $(1, 2)$ | 13 |
| $(0, 1)$ | 4 |

**Vérifie le résultat.** Remets $(3 ; 1{,}5)$ dans chaque ligne : $18 + 6 = 24 \le 24$, $3 + 3 = 6 \le 6$, $1{,}5 \le 2$ et $-1{,}5 \le 1$. Il est réalisable et donne le plus grand $Z$. L'optimum est $x_1 = 3$, $x_2 = 1{,}5$, $Z = 21$.

### Erreurs fréquentes

- **Choisir le mauvais côté d'une droite.** Teste toujours un point et écris le test.
- **Ne vérifier que certains sommets.** Fais le tour complet de la région et liste chaque sommet.
- **Garder un croisement qui viole une autre contrainte.** Remets chaque sommet dans toutes les droites.
- **Confondre réalisable et optimal.** Un point avec un super $Z$ hors de la région n'est pas une solution.
- **Dire « pas de solution » pour un min non borné.** Avec des coûts positifs, le min a quand même un optimum.
- **Arrondir un sommet.** $(3 ; 1{,}5)$ reste $(3 ; 1{,}5)$. Le modèle ne demande des entiers que si le texte le dit.

### En une phrase

Trace chaque droite, garde le côté permis, trouve tous les sommets de la région et choisis le sommet au meilleur $Z$.

## Learn (beginner)

### Ce que tu sauras faire

- Tracer une contrainte et trouver son côté permis.
- Trouver les sommets de la région en résolvant deux équations.
- Choisir le meilleur sommet et le vérifier.
- Dire quand il n'y a pas d'optimum.

### Étape 1 : tracer une droite

Prends $x_1 + 2x_2 \le 20$. Oublie le $\le$ un instant et écris $x_1 + 2x_2 = 20$.

Pose $x_1 = 0$ : alors $2x_2 = 20$, donc $x_2 = 10$. Ça donne le point $(0, 10)$. Pose $x_2 = 0$ : alors $x_1 = 20$, ce qui donne $(20, 0)$. Relie les deux points à la règle.

<details><summary>Essaie : trouve les deux points de 2x1 + x2 = 22.</summary>

$x_1 = 0$ donne $x_2 = 22$, donc $(0, 22)$. $x_2 = 0$ donne $x_1 = 11$, donc $(11, 0)$.

</details>

### Étape 2 : garder le bon côté

La droite coupe la feuille en deux. Choisis un point de test facile, l'origine $(0, 0)$, et mets-le dans l'inéquation. $0 + 0 \le 20$ est vrai, donc le côté de l'origine est permis.

<details><summary>Essaie : l'origine est-elle du côté permis de x1 + x2 ≥ 12 ?</summary>

Non. $0 \ge 12$ est faux, donc le côté permis est celui loin de l'origine.

</details>

### Étape 3 : la région permise

Refais les étapes 1 et 2 pour chaque contrainte. Garde aussi $x_1 \ge 0$ et $x_2 \ge 0$, ce qui veut dire que tu restes dans le quart en haut à droite. La partie permise par toutes les droites à la fois est la **région réalisable**. Chaque point dedans est un plan que tu peux choisir.

<details><summary>Essaie : (4, 8) est-il dans la région de x1 + 2x2 ≤ 20, 2x1 + x2 ≤ 22, x1 + x2 ≤ 12 ?</summary>

Oui. $4 + 16 = 20 \le 20$, $8 + 8 = 16 \le 22$ et $4 + 8 = 12 \le 12$.

</details>

### Étape 4 : trouver les sommets

Un sommet, c'est là où deux droites se croisent. Pour l'avoir, résous les deux équations ensemble. Soustraire l'une de l'autre fait souvent disparaître une variable.

Droites $x_1 + 2x_2 = 20$ et $x_1 + x_2 = 12$. Soustrais : $x_2 = 8$. Remets-le dans la seconde : $x_1 = 4$. Le sommet est $(4, 8)$.

<details><summary>Essaie : où se croisent 2x1 + x2 = 22 et x1 + x2 = 12 ?</summary>

Soustrais : $x_1 = 10$. Puis $x_2 = 12 - 10 = 2$. Le sommet est $(10, 2)$.

</details>

### Étape 5 : jeter les faux sommets

Deux droites peuvent se croiser hors de la région. Mets chaque sommet dans toutes les contraintes. Si une échoue, ce n'est pas un sommet de la région, donc enlève-le.

<details><summary>Essaie : x1 + 2x2 = 20 et 2x1 + x2 = 22 se croisent en (8, 6). Est-ce un sommet si x1 + x2 ≤ 12 ?</summary>

Non. $8 + 6 = 14 > 12$, donc ce croisement est hors de la région.

</details>

### Étape 6 : choisir le meilleur sommet

Mets chaque sommet dans $Z$. Pour un max garde le plus grand, pour un min le plus petit. Avec $Z = 300x_1 + 200x_2$, le sommet $(10, 2)$ donne $3000 + 400 = 3400$, plus que tous les autres.

<details><summary>Essaie : calcule Z = 300x1 + 200x2 en (4, 8).</summary>

$1200 + 1600 = 2800$, moins que 3400.

</details>

### Étape 7 : quand il n'y a pas d'optimum

Si la région est fermée de tous les côtés, il y a toujours un meilleur sommet. Si la région part à l'infini et que tu maximises, $Z$ peut grandir sans fin, donc pas d'optimum. Si elle part à l'infini et que tu minimises un coût, le meilleur sommet est près de l'origine.

<details><summary>Essaie : la région part à l'infini et tu minimises 20x1 + 40x2. Y a-t-il un optimum ?</summary>

Oui. Les coûts sont positifs, donc le meilleur point est un sommet près de l'origine.

</details>

### Méthode pour l'examen : résoudre graphiquement

1. Si on te le demande, définis solution réalisable et solution optimale.
2. Pour chaque droite, écris ses deux points sur les axes et le test de l'origine.
3. Trace les droites avec une échelle, et hachure la région.
4. Fais le tour de la région et liste chaque sommet. Résous chaque croisement.
5. Vérifie chaque sommet dans toutes les contraintes.
6. Fais un tableau de $Z$ en chaque sommet.
7. Écris la réponse : $x_1 = \dots$, $x_2 = \dots$, $Z = \dots$.

### Exercice type examen, résolu lentement

**Exercice (DS 2025, l'artisan).** Résoudre graphiquement $\max Z = 30x_1 + 25x_2$ avec $x_1 + 2x_2 \le 80$ (1), $3x_1 + 3x_2 \le 150$ (2), $x_2 \le 35$ (3), $2x_1 + x_2 \le 80$ (4) et $x_1, x_2 \ge 0$.

**1. Points sur les axes.**

- (1) : $(0, 40)$ et $(80, 0)$.
- (2) : divise par 3 pour avoir $x_1 + x_2 \le 50$. Points $(0, 50)$ et $(50, 0)$.
- (3) : la droite horizontale $x_2 = 35$.
- (4) : $(0, 80)$ et $(40, 0)$.

L'origine passe tous les tests, donc garde le côté de l'origine pour chaque droite.

**2. Sommets.** Pars de l'origine et fais le tour.

- $(0, 0)$ et $(40, 0)$, où la droite (4) coupe l'axe $x_1$.
- (4) et (2) : $2x_1 + x_2 = 80$ et $x_1 + x_2 = 50$. Soustrais : $x_1 = 30$, puis $x_2 = 20$.
- (2) et (1) : $x_1 + 2x_2 = 80$ et $x_1 + x_2 = 50$. Soustrais : $x_2 = 30$, puis $x_1 = 20$.
- (1) et (3) : $x_2 = 35$ donne $x_1 = 80 - 70 = 10$.
- $(0, 35)$, où la droite (3) coupe l'axe $x_2$.

<figure class="fig">
<svg viewBox="0 0 340 340" role="img" aria-label="Région admissible du problème de l'artisan avec ses six sommets ; le meilleur sommet est (30, 20)">
<polygon class="f-a" points="46.0,296.0 230.0,296.0 184.0,204.0 138.0,158.0 92.0,135.0 46.0,135.0"/>
<path class="f-rule" d="M46.0,296.0 L328.0,296.0 M46.0,296.0 L46.0,14.0"/>
<text class="f-xs" x="92.0" y="314.0">10</text>
<text class="f-xs f-e" x="40.0" y="254.0">10</text>
<text class="f-xs" x="138.0" y="314.0">20</text>
<text class="f-xs f-e" x="40.0" y="208.0">20</text>
<text class="f-xs" x="184.0" y="314.0">30</text>
<text class="f-xs f-e" x="40.0" y="162.0">30</text>
<text class="f-xs" x="230.0" y="314.0">40</text>
<text class="f-xs f-e" x="40.0" y="116.0">40</text>
<text class="f-xs" x="276.0" y="314.0">50</text>
<text class="f-xs f-e" x="40.0" y="70.0">50</text>
<text class="f-xs" x="322.0" y="314.0">60</text>
<text class="f-xs f-e" x="40.0" y="24.0">60</text>
<text class="f-xs" x="38.0" y="314.0">0</text>
<text class="f-s f-e" x="330.0" y="288.0">x1</text>
<text class="f-s f-l" x="54.0" y="24.0">x2</text>
<path class="f-line" d="M46.0,112.0 L322.0,250.0"/>
<text class="f-s f-halo" x="322.0" y="244.0">(1)</text>
<path class="f-line" d="M46.0,66.0 L276.0,296.0"/>
<text class="f-s f-halo" x="73.6" y="87.6">(2)</text>
<path class="f-line" d="M46.0,135.0 L322.0,135.0"/>
<text class="f-s f-halo" x="303.6" y="129.0">(3)</text>
<path class="f-line" d="M92.0,20.0 L230.0,296.0"/>
<text class="f-s f-halo" x="105.8" y="41.6">(4)</text>
<path class="f-line-r f-dash" d="M46.0,38.4 L260.7,296.0"/>
<text class="f-xs f-bad" x="260.8" y="332.0">Z = 1400</text>
<circle cx="46.0" cy="296.0" r="4.5" class="f-ink"/>
<text class="f-xs f-halo f-l" x="54.0" y="288.0">(0, 0)</text>
<circle cx="230.0" cy="296.0" r="4.5" class="f-ink"/>
<text class="f-xs f-halo " x="230.0" y="286.0">(40, 0)</text>
<circle cx="184.0" cy="204.0" r="9" class="f-g"/>
<circle cx="184.0" cy="204.0" r="4.5" class="f-ink"/>
<text class="f-b f-halo f-l" x="194.0" y="208.0">(30, 20)</text>
<circle cx="138.0" cy="158.0" r="4.5" class="f-ink"/>
<text class="f-xs f-halo f-l" x="148.0" y="160.0">(20, 30)</text>
<circle cx="92.0" cy="135.0" r="4.5" class="f-ink"/>
<text class="f-xs f-halo f-l" x="98.0" y="125.0">(10, 35)</text>
<circle cx="46.0" cy="135.0" r="4.5" class="f-ink"/>
<text class="f-xs f-halo f-l" x="54.0" y="155.0">(0, 35)</text>
</svg>
</figure>
<p class="caption">La région bleue garde le côté de l'origine des quatre droites. La droite rouge en pointillés est $Z = 1400$ : elle ne touche la région qu'en $(30, 20)$.</p>

**3. Vérification.** Chaque sommet passe les quatre droites. Par exemple $(20, 30)$ : $80 \le 80$, $150 \le 150$, $30 \le 35$ et $70 \le 80$.

**4. Tableau.**

| Sommet | $Z = 30x_1 + 25x_2$ |
| --- | --- |
| $(0, 0)$ | 0 |
| $(40, 0)$ | 1200 |
| $(30, 20)$ | **1400** |
| $(20, 30)$ | 1350 |
| $(10, 35)$ | 1175 |
| $(0, 35)$ | 875 |

**5. Réponse.** Fabriquer 30 articles A et 20 articles B, pour une marge de 1400. Le traitement thermique et la matière sont utilisés en entier. Il reste 10 h d'usinage et 15 h de finition.

### À retenir

- Deux points sur les axes par droite, puis teste l'origine.
- La région, c'est là où tous les côtés permis se superposent.
- Le meilleur point est un sommet, donc liste tous les sommets.
- Vérifie chaque sommet dans toutes les droites avant de l'utiliser.
- Non bornée et max : pas d'optimum. Non bornée et min : il y en a un.

## Key points

- Deux variables se résolvent graphiquement.
- La région réalisable est là où toutes les contraintes sont vérifiées.
- L'optimum est en un sommet (ou le long d'un côté).
- Teste l'origine pour choisir le côté de chaque droite.
- Compare $Z$ en tous les sommets de la région réalisable.
- Cas particuliers : région vide, non bornée, plusieurs optimums.
- Une solution réalisable vérifie toutes les contraintes. Une solution optimale est une solution réalisable au meilleur $Z$.
- Région bornée : l'optimum existe. Non bornée et max : aucun. Non bornée et min : il existe.

## Cards

Q: Qu'est-ce que la région réalisable ?
A: L'ensemble des points qui satisfont toutes les contraintes.

Q: Où est l'optimum d'un PL ?
A: En un sommet de la région réalisable.

Q: Comment choisir le côté d'une droite de contrainte ?
A: Tester un point comme l'origine dans l'inéquation.

Q: Optimum de l'usine ?
A: $x_1 = 2$, $x_2 = 3$ avec $Z = 280$.

Q: Optimum du régime ?
A: 9 unités de P et 3 de Q, pour un coût de 300 D.

Q: Quand y a-t-il plusieurs solutions optimales ?
A: Quand la droite de l'objectif est parallèle à un côté de la région.

Q: Que signifie une région réalisable vide ?
A: Les contraintes se contredisent, donc il n'y a pas de solution.

Q: Définis solution réalisable et solution optimale.
A: Une solution réalisable vérifie toutes les contraintes, positivité comprise. Une solution optimale est une solution réalisable avec la meilleure valeur de $Z$.

Q: Qu'est-ce que la droite d'iso-objectif ?
A: La droite des points de même $Z$. La faire glisser parallèlement montre où $Z$ est le meilleur.

Q: Région non bornée : quand y a-t-il quand même un optimum ?
A: Pour un min avec des coûts positifs. Pour un max, $Z$ peut grandir sans fin.

Q: Optimum de max $300x_1 + 200x_2$ (exemple du cours) ?
A: $(10, 2)$ avec $Z = 3400$, au croisement de $2x_1 + x_2 = 22$ et $x_1 + x_2 = 12$.

Q: Optimum du DS 2025 exercice 2, max $5x_1 + 4x_2$ ?
A: $(3 ; 1{,}5)$ avec $Z = 21$.

Q: Optimum de l'artisan, max $30x_1 + 25x_2$ ?
A: $(30, 20)$ avec $Z = 1400$.

Q: Exercice du cours sur les boîtes en carton : quel plan maximise le chiffre d'affaires ?
A: 600 boîtes de type 1 et 3 600 de type 2, pour 19 800 dollars. Le temps d'assemblage et les agrafes sont épuisés, pas le carton.

## Quiz

### Que vaut $Z$ en $(2,3)$ pour $Z = 50x_1 + 60x_2$ ?
- [ ] 250
- [x] 280
- [ ] 310
> $100 + 180 = 280$.

### Où chercher l'optimum ?
- [ ] En n'importe quel point intérieur
- [x] Aux sommets de la région
- [ ] Seulement à l'origine
> La droite qui glisse quitte la région en un sommet.

### $(0,0)$ dans $x_1 + x_2 \ge 12$ est :
- [ ] Vrai, donc le côté de l'origine est permis
- [x] Faux, donc l'autre côté est permis
- [ ] Indéfini
> $0 \ge 12$ est faux.

### Le sommet $(3{,}2 ; 1{,}8)$ donne quel $Z$ ?
- [x] 268
- [ ] 280
- [ ] 240
> $160 + 108 = 268$, moins que 280.

### Les droites $2x_1 + x_2 = 22$ et $x_1 + x_2 = 12$ se croisent en :
- [ ] $(4, 8)$
- [x] $(10, 2)$
- [ ] $(11, 0)$
> La soustraction donne $x_1 = 10$, puis $x_2 = 2$.

### Un max a une région non bornée et $Z = x_1 + x_2$. Que peux-tu dire ?
- [ ] L'optimum est à l'origine
- [x] Il n'y a pas d'optimum fini
- [ ] Il y a plusieurs solutions optimales
> $Z$ continue de grandir quand on s'éloigne dans la région.

### Le point $(5, 5)$ a un grand $Z$ mais viole une contrainte. C'est :
- [ ] Une solution optimale
- [ ] Une solution réalisable
- [x] Pas une solution
> Un point qui viole une contrainte est hors de la région réalisable.

## Practice

1. Résous $\max Z = 5x + 3y$ avec $3x + 2y \le 30$ et $x, y \ge 0$.
   <details><summary>Solution</summary>

   Les sommets sont $(0,0)$, $(10,0)$ et $(0,15)$. $Z$ vaut 0, 50 et 45. L'optimum est $(10, 0)$ avec $Z = 50$.

   </details>

2. Vérifie que $(4, 8)$ est réalisable pour le régime et donne son coût.
   <details><summary>Solution</summary>

   $2 \cdot 4 + 8 = 16 \ge 16$, $4 + 8 = 12 \ge 12$ et $4 + 24 = 28 \ge 18$. Le coût est $80 + 320 = 400$, plus que 300.

   </details>

3. Résous $\max Z = 3x_1 + 2x_2$ avec $x_1 + x_2 \le 4$, $x_1 + 3x_2 \le 6$ et $x_1, x_2 \ge 0$.
   <details><summary>Solution</summary>

   Points sur les axes : $(0, 4)$, $(4, 0)$ pour la première droite et $(0, 2)$, $(6, 0)$ pour la seconde. Le point $(6, 0)$ de la seconde viole la première, donc la région s'arrête en $(4, 0)$.

   Les droites se croisent quand $x_1 + x_2 = 4$ et $x_1 + 3x_2 = 6$. Soustrais : $2x_2 = 2$, donc $x_2 = 1$ et $x_1 = 3$.

   Sommets et $Z$ : $(0,0)$ 0, $(4, 0)$ 12, $(3, 1)$ 11, $(0, 2)$ 4. L'optimum est $(4, 0)$ avec $Z = 12$.

   </details>

4. Type examen. Résous $\min Z = 2x_1 + 3x_2$ avec $x_1 + x_2 \ge 4$, $x_1 + 3x_2 \ge 6$ et $x_1, x_2 \ge 0$. La région est-elle bornée ?
   <details><summary>Solution</summary>

   La région est du côté opposé à l'origine pour les deux droites, donc elle n'est pas bornée. C'est un min avec des coûts positifs, donc un optimum existe.

   Sommets : $(0, 4)$ sur l'axe $x_2$, le croisement $(3, 1)$, et $(6, 0)$ sur l'axe $x_1$. $Z$ vaut 12, 9 et 12. L'optimum est $(3, 1)$ avec $Z = 9$.

   </details>

5. Montre que $\max Z = 2x_1 + 4x_2$ avec $x_1 + 2x_2 \le 8$, $x_1 \le 6$ et $x_1, x_2 \ge 0$ a plusieurs solutions optimales.
   <details><summary>Solution</summary>

   Sommets : $(0, 0)$ 0, $(6, 0)$ 12, $(6, 1)$ 16, $(0, 4)$ 16. Deux sommets sont à égalité à 16.

   $Z = 2(x_1 + 2x_2)$, donc la droite de l'objectif est parallèle à $x_1 + 2x_2 = 8$. Chaque point du côté qui va de $(6, 1)$ à $(0, 4)$ donne $Z = 16$.

   </details>

6. Exercice du cours. Une entreprise dispose de 10 000 m² de carton et fabrique deux types de boîtes. Une boîte de type 1 ou 2 demande 1 ou 2 m² de carton et 2 ou 3 minutes d'assemblage. Seules 200 heures de travail sont disponibles cette semaine. Une boîte de type 2 demande quatre fois plus d'agrafes qu'une boîte de type 1, et le stock d'agrafes permet d'assembler au plus 15 000 boîtes de type 1. Les boîtes se vendent 3 dollars et 5 dollars. Écris le PL qui maximise le chiffre d'affaires, puis résous-le.
   <details><summary>Solution</summary>

   Soit $x_1$ et $x_2$ les nombres de boîtes de chaque type. Convertis les heures en minutes : $200 \times 60 = 12\,000$. Compte les agrafes en « boîtes de type 1 » : une boîte de type 2 compte pour 4.

   $\max Z = 3x_1 + 5x_2$ avec $x_1 + 2x_2 \le 10\,000$ (carton), $2x_1 + 3x_2 \le 12\,000$ (temps), $x_1 + 4x_2 \le 15\,000$ (agrafes) et $x_1, x_2 \ge 0$.

   Sommets de la région : $(0, 0)$ donne 0, $(6000, 0)$ donne 18 000, $(0, 3750)$ donne 18 750. Temps et agrafes se coupent là où $2x_1 + 3x_2 = 12\,000$ et $x_1 + 4x_2 = 15\,000$. En doublant la seconde et en soustrayant, $5x_2 = 18\,000$, donc $x_2 = 3600$ et $x_1 = 600$, avec $Z = 1800 + 18\,000 = 19\,800$.

   Le meilleur plan est 600 boîtes de type 1 et 3 600 de type 2, pour 19 800 dollars. La droite du carton ne touche jamais la région : à l'optimum, seuls $600 + 7200 = 7800$ m² sont utilisés.

   </details>

7. TD 2, exercice 1. Résous graphiquement $\max Z = 20x_1 + 30x_2$ avec $x_1 + 3x_2 \le 18$ (1), $x_1 + x_2 \le 8$ (2), $2x_1 + x_2 \le 14$ (3) et $x_1, x_2 \ge 0$.
   <details><summary>Solution</summary>

   **Droites.** (1) passe par $(0, 6)$ et $(18, 0)$. (2) passe par $(0, 8)$ et $(8, 0)$. (3) passe par $(0, 14)$ et $(7, 0)$. L'origine donne $0 \le 18$, $0 \le 8$ et $0 \le 14$, tout est vrai, donc garde le côté de l'origine pour chaque droite.

   **Sommets.** Sur les axes, garde le point le plus proche de l'origine : $(0, 6)$ sur la droite (1) et $(7, 0)$ sur la droite (3). Puis les intersections de droites voisines :

   - (1) et (2) : en soustrayant, $2x_2 = 10$, donc $x_2 = 5$ et $x_1 = 3$.
   - (2) et (3) : en soustrayant, $x_1 = 6$, donc $x_2 = 2$.
   - (1) et (3) se coupent en $(4{,}8 ; 4{,}4)$, mais $4{,}8 + 4{,}4 = 9{,}2 > 8$ viole (2). Ce n'est pas un sommet.

   | Sommet | $Z = 20x_1 + 30x_2$ |
   | --- | --- |
   | $(0, 0)$ | 0 |
   | $(7, 0)$ | 140 |
   | $(6, 2)$ | 180 |
   | $(3, 5)$ | **210** |
   | $(0, 6)$ | 180 |

   **Réponse.** L'optimum est $x_1 = 3$, $x_2 = 5$, avec $Z = 210$. Vérification : (1) donne $3 + 15 = 18$ et (2) donne $3 + 5 = 8$, les deux sont saturées. (3) donne $6 + 5 = 11 \le 14$, il reste 3.

   </details>
