---
id: dfa-minimization
title: Minimiser un AFD
lang: fr
---

## Learn

Un AFD peut avoir plus d'états que nécessaire. Le **minimiser**, c'est construire le plus petit AFD qui accepte le même langage, en fusionnant les états équivalents.

Deux états sont **équivalents** si, depuis l'un ou l'autre, les mêmes mots mènent à un état final.

### Étape 0 : supprimer les états inaccessibles

Supprimer tout état qu'on ne peut pas atteindre depuis l'état initial.

### L'algorithme (raffinement de partition)

1. Former deux classes : les états finaux $F$, et les autres états $Q \setminus F$.
2. Une classe est **cohérente** pour un symbole $a$ si tous ses états vont, sur $a$, dans la même classe. Si une classe n'est pas cohérente, on la coupe.
3. Répéter l'étape 2 jusqu'à ce qu'aucune classe ne puisse être coupée.

Chaque classe finale devient un état de l'AFD minimal. L'état initial est la classe qui contient l'ancien état initial. Les états finaux sont les classes qui contiennent d'anciens états finaux.

**Exemple corrigé.** État initial 1, états finaux $\{1, 2\}$.

| État | a | b |
| --- | --- | --- |
| 1 | 2 | 5 |
| 2 | 2 | 4 |
| 3 | 3 | 2 |
| 4 | 5 | 3 |
| 5 | 4 | 6 |
| 6 | 6 | 1 |

1. Départ : $A = \{1, 2\}$ (finaux) et $B = \{3,4,5,6\}$.
2. $A$ est cohérente : sur $a$, les états 1 et 2 vont dans $A$. Sur $b$ ils vont dans $B$.
3. $B$ n'est pas cohérente. Sur $a$ et $b$ : l'état 3 va vers $(B, A)$, l'état 4 vers $(B, B)$, l'état 5 vers $(B, B)$ et l'état 6 vers $(B, A)$. On coupe donc en $B = \{3, 6\}$ et $C = \{4, 5\}$.
4. On vérifie à nouveau avec $A = \{1,2\}$, $B = \{3,6\}$, $C = \{4,5\}$. L'état 1 va vers $(A, C)$ et 2 vers $(A, C)$. L'état 3 va vers $(B, A)$ et 6 vers $(B, A)$. L'état 4 va vers $(C, B)$ et 5 vers $(C, B)$. Tout est cohérent. On s'arrête.

L'AFD minimal a 3 états :

| État | a | b |
| --- | --- | --- |
| $A$ (initial, final) | $A$ | $C$ |
| $B$ | $B$ | $A$ |
| $C$ | $C$ | $B$ |

<figure class="fig">
<svg viewBox="0 0 340 286" role="img" aria-label="Automate minimal avec les états A, C et B">
<path class="f-line" d="M170.0,24.0 C230.0,-14.0 230.0,86.0 177.6,52.8"/>
<polygon class="f-head" points="170.0,48.0 182.5,48.8 176.1,59.0"/>
<text class="f-c f-acc f-halo" x="220" y="41.0">a</text>
<path class="f-line" d="M170.0,134.0 C230.0,96.0 230.0,196.0 177.6,162.8"/>
<polygon class="f-head" points="170.0,158.0 182.5,158.8 176.1,169.0"/>
<text class="f-c f-acc f-halo" x="220" y="151.0">a</text>
<path class="f-line" d="M170.0,244.0 C230.0,206.0 230.0,306.0 177.6,272.8"/>
<polygon class="f-head" points="170.0,268.0 182.5,268.8 176.1,279.0"/>
<text class="f-c f-acc f-halo" x="220" y="261.0">a</text>
<path class="f-line" d="M150.0,60.0 L150.0,113.0"/>
<polygon class="f-head" points="150.0,122.0 144.0,111.0 156.0,111.0"/>
<text class="f-c f-acc f-halo" x="142" y="96.0">b</text>
<path class="f-line" d="M150.0,170.0 L150.0,223.0"/>
<polygon class="f-head" points="150.0,232.0 144.0,221.0 156.0,221.0"/>
<text class="f-c f-acc f-halo" x="142" y="206.0">b</text>
<path class="f-line" d="M126.0,256.0 C40.0,256.0 40.0,36.0 117.0,36.0"/>
<polygon class="f-head" points="126.0,36.0 115.0,42.0 115.0,30.0"/>
<text class="f-c f-acc f-halo" x="70" y="151.0">b</text>
<circle class="f-a" cx="150" cy="36" r="24"/>
<text class="f-b" x="150" y="41.6">A</text>
<circle class="f-a" cx="150" cy="146" r="24"/>
<text class="f-b" x="150" y="151.6">C</text>
<circle class="f-a" cx="150" cy="256" r="24"/>
<text class="f-b" x="150" y="261.6">B</text>
</svg>
</figure>

<p class="caption">Six états sont devenus trois, et le langage n'a pas changé.</p>

<details><summary>Vérifie-toi : dans un AFD de finaux {2,3}, les états 2 et 3 vont tous deux en 3 sur a et en 2 sur b. Peut-on les fusionner ?</summary>

Oui. Ils sont tous deux finaux et se comportent de la même façon sur chaque symbole, donc ils sont équivalents.

</details>

### Exemple d'examen : un état inaccessible, puis deux tours

**Énoncé.** Minimise cet AFD sur $\{a, b\}$. L'état initial est 0 et les états finaux sont $\{3, 4\}$. Justifie chaque étape.

| État | a | b |
| --- | --- | --- |
| 0 | 1 | 2 |
| 1 | 1 | 3 |
| 2 | 1 | 4 |
| 3 | 1 | 4 |
| 4 | 1 | 4 |
| 5 | 3 | 0 |

**Étape 0, états accessibles.** Depuis 0 on atteint 1 et 2. Depuis 1 on atteint 3, et depuis 2 on atteint 4. Aucune flèche n'entre dans 5, donc 5 est inaccessible et on le supprime.

**Tour 0.** $F = \{3, 4\}$ et $N = \{0, 1, 2\}$. Un état final et un état non final ne fusionnent jamais, car $\varepsilon$ n'est accepté que depuis l'un des deux.

**Tour 1.** On écrit la classe de chaque transition.

| État | classe sur a | classe sur b |
| --- | --- | --- |
| 0 | N | N |
| 1 | N | F |
| 2 | N | F |
| 3 | N | F |
| 4 | N | F |

Dans $F$, les états 3 et 4 donnent le même couple $(N, F)$, donc $F$ reste. Dans $N$, l'état 0 donne $(N, N)$ mais 1 et 2 donnent $(N, F)$. On coupe $N$ en $P = \{0\}$ et $Q = \{1, 2\}$.

**Tour 2.** L'état 1 va vers $(Q, F)$ et l'état 2 vers $(Q, F)$. Les états 3 et 4 vont tous deux vers $(Q, F)$. Aucune classe ne se coupe, on s'arrête.

| État | a | b |
| --- | --- | --- |
| $P$ (initial) | $Q$ | $Q$ |
| $Q$ | $Q$ | $F$ |
| $F$ (final) | $Q$ | $F$ |

Six états sont devenus trois. Le langage est celui des mots de longueur au moins 2 qui finissent par $b$.

<details><summary>Vérifie-toi : pourquoi ne peut-on pas fusionner P et Q, alors qu'aucun n'est final ?</summary>

Depuis $Q$, le mot $b$ mène à un état final. Depuis $P$, le mot $b$ mène à $Q$, qui n'est pas final. Un mot les sépare, donc ils sont différents.

</details>

### Erreurs fréquentes

- Oublier de supprimer d'abord les états inaccessibles.
- Commencer avec les mauvaises classes. Toujours commencer par finaux contre non finaux.
- Couper une classe en ne regardant qu'un seul symbole. Vérifier chaque symbole.
- Minimiser un AFD qui n'est pas complet. Ajouter d'abord l'état poubelle, puis minimiser.
- Donner seulement la table finale. L'examen veut chaque tour et la raison de chaque coupe.

## Learn (beginner)

### Pourquoi minimiser ?

Un AFD construit à la main, ou en déterminisant un AFN, a souvent des états en double : des états qui font exactement le même travail. Moins d'états, c'est une machine plus petite et plus propre. Le langage ne change pas.

### Quels états sont les mêmes ?

Deux états sont les mêmes si personne ne peut les distinguer. En partant de l'un ou de l'autre, les mêmes mots se terminent dans un état final.

Cas facile : deux états finaux avec des transitions identiques sont les mêmes. Cas difficile : les états semblent différents, mais leurs déplacements mènent à des états qui sont eux-mêmes identiques.

### D'abord, faire le ménage

Si un état ne peut pas être atteint depuis le départ, il est inutile. Supprime-le.

### Trier en groupes

Pense à trier des étudiants en groupes. D'abord, sépare-les en deux : ceux qui ont réussi (états finaux) et ceux qui ont échoué (les autres). Puis continue à demander : « Sur la lettre $a$, dans quel groupe vas-tu ? Sur la lettre $b$ ? » Les étudiants d'un même groupe qui répondent différemment doivent être séparés. On s'arrête quand tout le monde dans un groupe répond pareil.

**Exemple corrigé.** Prends l'automate de finaux $\{1,2\}$ et cette table.

| État | a | b |
| --- | --- | --- |
| 1 | 2 | 5 |
| 2 | 2 | 4 |
| 3 | 3 | 2 |
| 4 | 5 | 3 |
| 5 | 4 | 6 |
| 6 | 6 | 1 |

**Tour 0.** Groupes : $A = \{1, 2\}$ et $B = \{3, 4, 5, 6\}$.

**Tour 1.** Pour chaque état, écris le groupe de son déplacement sur $a$ et sur $b$ :

| État | va sur a vers | va sur b vers |
| --- | --- | --- |
| 1 | A | B |
| 2 | A | B |
| 3 | B | A |
| 4 | B | B |
| 5 | B | B |
| 6 | B | A |

Dans $A$, les états 1 et 2 répondent pareil. Dans $B$, les états 3 et 6 répondent (B, A) mais 4 et 5 répondent (B, B). On coupe : $B = \{3, 6\}$, $C = \{4, 5\}$.

**Tour 2.** On vérifie à nouveau avec $A$, $B$, $C$. Maintenant 1 et 2 vont tous deux vers $(A, C)$. Les états 3 et 6 vont tous deux vers $(B, A)$. Les états 4 et 5 vont tous deux vers $(C, B)$. Personne n'est en désaccord, on s'arrête.

### Construire le petit automate

Chaque groupe devient un état. Le groupe de l'ancien état initial est le nouvel état initial. Un groupe est final s'il contient un ancien état final.

| État | a | b |
| --- | --- | --- |
| A (initial, final) | A | C |
| B | B | A |
| C | C | B |

Six états sont devenus trois.

<details><summary>Vérifie-toi : pourquoi commencer par finaux contre non finaux ?</summary>

Un état final et un état non final sont déjà différents : le mot vide est accepté depuis l'un et pas depuis l'autre. Ils ne peuvent donc jamais être fusionnés.

</details>

### Erreurs des étudiants

- Ne pas supprimer d'abord les états inaccessibles.
- Mélanger états finaux et non finaux dans un même groupe de départ.
- Ne vérifier qu'un seul symbole.

### En une phrase

Pour minimiser un AFD, on supprime les états inaccessibles, on sépare finaux et non finaux, et on continue à couper les groupes dont les états vont vers des groupes différents jusqu'à ce que rien ne change.

### Méthode pour l'examen : minimiser un AFD

1. Vérifie que la table est complète. Si une case est vide, ajoute un état poubelle et remplis les trous avec.
2. Barre les états qu'on ne peut pas atteindre depuis le départ, et dis pourquoi.
3. Tour 0 : un groupe d'états finaux, un groupe pour les autres.
4. Pour chaque état, écris le groupe de sa transition sur chaque lettre.
5. Coupe un groupe quand ses états donnent des réponses différentes. Reprends l'étape 4.
6. Arrête-toi quand un tour ne coupe rien. Chaque groupe est un état de la nouvelle table.
7. Marque le nouveau départ (le groupe de l'ancien départ) et les nouveaux états finaux.

### Exercice type examen, résolu lentement

**Énoncé.** Sur $\{a, b\}$, un AFD a l'état initial 1 et l'état final 3. Ses transitions sont $1 \xrightarrow{a} 2$, $2 \xrightarrow{b} 3$ et $3 \xrightarrow{a} 2$. Minimise-le.

**Étape 1, le compléter.** Trois transitions manquent : depuis 1 sur $b$, depuis 2 sur $a$, depuis 3 sur $b$. Ajoute une poubelle $P$ qui boucle sur $a$ et $b$, et envoie les trois trous vers elle.

| État | a | b |
| --- | --- | --- |
| 1 | 2 | P |
| 2 | P | 3 |
| 3 | 2 | P |
| P | P | P |

**Étape 2, états accessibles.** Depuis 1 on atteint 2 et P. Depuis 2 on atteint 3. Tous les états sont accessibles, on les garde.

**Tour 0.** Finaux : $F = \{3\}$. Les autres : $N = \{1, 2, P\}$.

**Tour 1.** L'état 1 va vers $(N, N)$. L'état 2 va vers $(N, F)$. L'état P va vers $(N, N)$. L'état 2 n'est pas d'accord, on coupe : $\{1, P\}$ et $\{2\}$.

**Tour 2.** Sur $a$, l'état 1 va vers 2, qui est dans $\{2\}$. Sur $a$, l'état P va vers P, qui est dans $\{1, P\}$. Ils ne sont pas d'accord, on coupe : $\{1\}$ et $\{P\}$.

**Tour 3.** Chaque groupe a un seul état, rien ne peut se couper. On s'arrête.

**Réponse.** L'AFD complet, avec sa poubelle, est déjà minimal : 4 états. C'est une réponse juste. Écris-la avec la raison : aucun couple d'états ne se comporte pareil. Le langage est $(ab)^+$, donc $ab$ et $abab$ sont acceptés, alors que $a$ et $aba$ ne le sont pas.

### À retenir

- Complète la table avec une poubelle avant de commencer.
- Supprime les états inaccessibles, et nomme-les dans ta réponse.
- Commence par finaux contre non finaux, jamais un seul grand groupe.
- Vérifie chaque lettre pour chaque état à chaque tour.
- « Déjà minimal » est un résultat valable quand tu montres les tours.

## Key points

- Deux états sont équivalents si les mêmes mots mènent d'eux à un état final.
- D'abord supprimer les états inaccessibles.
- Commencer avec deux classes : les états finaux et le reste.
- Couper une classe quand ses états vont, sur un symbole, vers des classes différentes. Répéter jusqu'à stabilité.
- Chaque classe est un état de l'AFD minimal. La classe initiale contient l'ancien état initial. Les classes finales contiennent d'anciens états finaux.

## Cards

Q: Que fait la minimisation d'un AFD ?
A: Elle fusionne les états équivalents pour obtenir le plus petit AFD du même langage.

Q: Première étape de la minimisation ?
A: Supprimer les états inaccessibles depuis l'état initial.

Q: Classes de départ de l'algorithme ?
A: Les états finaux $F$ et les états non finaux $Q \setminus F$.

Q: Quand coupe-t-on une classe ?
A: Quand, sur un symbole, ses états vont vers des classes différentes.

Q: Quand l'algorithme s'arrête-t-il ?
A: Quand aucune classe ne peut plus être coupée.

Q: État initial de l'AFD minimal ?
A: La classe qui contient l'ancien état initial.

Q: États finaux de l'AFD minimal ?
A: Les classes qui contiennent d'anciens états finaux.

Q: Que faire avant de minimiser un AFD auquel il manque des transitions ?
A: Le rendre complet. Ajouter une poubelle non finale qui boucle sur chaque symbole, et y envoyer chaque transition manquante.

Q: Comment prouver que deux états ne sont pas équivalents ?
A: Donner un mot qui mène à un état final depuis l'un et à un état non final depuis l'autre.

Q: Après un tour, chaque classe a un seul état. Que conclure ?
A: L'AFD est déjà minimal. L'écrire, avec les tours qui le montrent.

Q: AFD minimal des mots de longueur au moins 2 qui finissent par $b$ ?
A: 3 états. P (départ) va vers Q sur a et b. Depuis Q et depuis l'état final F, a va vers Q et b va vers F.

## Quiz

### Comment l'algorithme commence-t-il ?
- [x] Une classe des finaux, une classe des non finaux
- [ ] Une classe par état
- [ ] Une seule classe avec tout
> Finaux et non finaux ne peuvent jamais être équivalents.

### Une classe est cohérente pour le symbole $a$ si :
- [ ] Tous ses états sont finaux
- [x] Tous ses états vont dans la même classe sur $a$
- [ ] Elle a un seul état
> S'ils sont en désaccord, la classe doit être coupée.

### Quels états d'un AFD supprime-t-on en premier ?
- [ ] Les états finaux
- [x] Les états inaccessibles
- [ ] L'état initial
> Aucun mot ne peut les atteindre, donc ils ne comptent jamais.

## Practice

1. Un AFD a les états 0, 1, 2, 3, d'état initial 0 et de finaux $\{2, 3\}$. Transitions : 0 : a→1, b→0. 1 : a→1, b→2. 2 : a→3, b→2. 3 : a→3, b→2. Minimise-le.
   <details><summary>Solution</summary>

   Départ : $A = \{2, 3\}$ et $B = \{0, 1\}$.

   Les états 2 et 3 vont tous deux dans $A$ sur a et sur b. Donc $A$ reste groupée.

   L'état 0 va vers $(B, B)$ et l'état 1 vers $(B, A)$. Ils diffèrent, on coupe : $\{0\}$ et $\{1\}$.

   L'AFD minimal a 3 états : $\{0\}$, $\{1\}$ et $\{2,3\}$. Les états 2 et 3 sont fusionnés.

   </details>
2. Un AFD sur $\{a, b\}$ a les états 0 à 5, l'état initial 0 et les finaux $\{0, 3\}$. Depuis l'état $i$, $a$ et $b$ mènent tous deux à l'état $i + 1$, et l'état 5 revient à 0. Minimise-le et donne le langage.
   <details><summary>Solution</summary>

   Tous les états sont accessibles, car les transitions forment un cycle $0 \to 1 \to \dots \to 5 \to 0$.

   Tour 0 : $F = \{0, 3\}$ et $N = \{1, 2, 4, 5\}$.

   Tour 1 : les états 1 et 4 vont vers 2 et 5, tous deux dans $N$. Les états 2 et 5 vont vers 3 et 0, tous deux dans $F$. On coupe donc $N$ en $\{1, 4\}$ et $\{2, 5\}$. Les états 0 et 3 vont vers 1 et 4, tous deux dans $N$, donc $F$ reste.

   Tour 2 : 0 et 3 vont vers $\{1, 4\}$. 1 et 4 vont vers $\{2, 5\}$. 2 et 5 vont vers $\{0, 3\}$. Rien ne se coupe.

   L'AFD minimal a 3 états en cycle : $\{0, 3\} \to \{1, 4\} \to \{2, 5\} \to \{0, 3\}$, sur les deux lettres. Le langage est celui des mots dont la longueur est un multiple de 3.

   </details>
3. Un AFD sur $\{a, b\}$ a l'état initial A et les finaux $\{C, D\}$. Transitions sur $a$ : A vers B, B vers C, C vers D, D vers C, E vers B. Transitions sur $b$ : A vers A, B vers E, C vers C, D vers D, E vers A. Minimise-le.
   <details><summary>Solution</summary>

   Accessibles : A atteint B, B atteint C et E, C atteint D. Les cinq états restent.

   Tour 0 : $F = \{C, D\}$ et $N = \{A, B, E\}$.

   Tour 1 : A va vers $(N, N)$, B vers $(F, N)$, E vers $(N, N)$. On coupe $N$ en $\{A, E\}$ et $\{B\}$. C va vers $(F, F)$ et D vers $(F, F)$, donc $F$ reste.

   Tour 2 : A et E vont tous deux vers $\{B\}$ sur $a$ et vers $\{A, E\}$ sur $b$. Rien ne se coupe.

   L'AFD minimal a 3 états : $\{A, E\}$ (départ), $\{B\}$ et $\{C, D\}$ (final). Il reconnaît les mots qui contiennent $aa$.

   </details>
