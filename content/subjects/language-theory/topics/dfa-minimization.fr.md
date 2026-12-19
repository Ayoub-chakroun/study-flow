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

**Exemple du cours.** État initial 1, états finaux $\{1, 2\}$, alphabet $\{a, b\}$.

```graph
1 at 1 0
2 at 2.6 0
3 at 4.2 0
6 at 0 1
5 at 1 2
4 at 2.6 2
7 at 1 3.2
start 1
final 1 2
1 -> 2 a
1 -> 5 b
2 -> 2 a
2 -> 4 b
3 -> 3 a
3 -> 2 b
4 -> 5 a
4 -> 3 b
5 -> 4 a
5 -> 6 b
6 -> 6 a
6 -> 1 b
7 -> 5 a
7 -> 7 b
```
<p class="caption">L'AFD du cours. Aucune flèche n'entre dans l'état 7.</p>

**Étape 0 : états inaccessibles.** Depuis 1 on atteint 2 et 5. Depuis 2 on atteint 4, depuis 4 on atteint 3, et depuis 5 on atteint 6. Aucune flèche n'entre dans 7, donc 7 est inaccessible et on le supprime.

| État | a | b |
| --- | --- | --- |
| 1 | 2 | 5 |
| 2 | 2 | 4 |
| 3 | 3 | 2 |
| 4 | 5 | 3 |
| 5 | 4 | 6 |
| 6 | 6 | 1 |

**1re itération.** On part de $A = \{1, 2\}$ (finaux) et $B = \{3,4,5,6\}$. À côté de chaque transition, on écrit la classe d'arrivée, comme le cours avec $2 \in A$.

| État | a | b |
| --- | --- | --- |
| 1 | $2 \in A$ | $5 \in B$ |
| 2 | $2 \in A$ | $4 \in B$ |
| 3 | $3 \in B$ | $2 \in A$ |
| 4 | $5 \in B$ | $3 \in B$ |
| 5 | $4 \in B$ | $6 \in B$ |
| 6 | $6 \in B$ | $1 \in A$ |

$A$ est cohérente : les états 1 et 2 donnent tous deux $(A, B)$. $B$ ne l'est pas : 3 et 6 donnent $(B, A)$, mais 4 et 5 donnent $(B, B)$. On l'éclate en $B = \{3, 6\}$ et $C = \{4, 5\}$.

**2e itération.** Avec $A = \{1,2\}$, $B = \{3,6\}$, $C = \{4,5\}$ : les états 1 et 2 vont vers $(A, C)$, les états 3 et 6 vers $(B, A)$, les états 4 et 5 vers $(C, B)$. Toutes les classes sont cohérentes, on s'arrête.

L'AFD minimal a 3 états. L'état initial est la classe de l'ancien état initial, $A$. Les états finaux sont les classes qui contiennent un ancien état final : seulement $A$.

| État | a | b |
| --- | --- | --- |
| $A$ (initial, final) | $A$ | $C$ |
| $B$ | $B$ | $A$ |
| $C$ | $C$ | $B$ |

```graph
A as "A = {1,2}" at 0 1
C as "C = {4,5}" at 1.8 0
B as "B = {3,6}" at 3.6 1
start A
final A
A -> A a
C -> C a
B -> B a
A -> C b
C -> B b
B -> A b
```

<p class="caption">Sept états sont devenus trois : un était inaccessible, et les six autres se regroupent en trois classes. Le langage n'a pas changé.</p>

<details><summary>Vérifie-toi : dans un AFD de finaux {2,3}, les états 2 et 3 vont tous deux en 3 sur a et en 2 sur b. Peut-on les fusionner ?</summary>

Oui. Ils sont tous deux finaux et se comportent de la même façon sur chaque symbole, donc ils sont équivalents.

</details>

### Exemple d'examen : un état inaccessible, puis deux itérations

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

**Départ.** $F = \{3, 4\}$ et $N = \{0, 1, 2\}$. Un état final et un état non final ne fusionnent jamais, car $\varepsilon$ n'est accepté que depuis l'un des deux.

**1re itération.** On écrit la classe de chaque transition.

| État | classe sur a | classe sur b |
| --- | --- | --- |
| 0 | N | N |
| 1 | N | F |
| 2 | N | F |
| 3 | N | F |
| 4 | N | F |

Dans $F$, les états 3 et 4 donnent le même couple $(N, F)$, donc $F$ reste. Dans $N$, l'état 0 donne $(N, N)$ mais 1 et 2 donnent $(N, F)$. On coupe $N$ en $P = \{0\}$ et $Q = \{1, 2\}$.

**2e itération.** L'état 1 va vers $(Q, F)$ et l'état 2 vers $(Q, F)$. Les états 3 et 4 vont tous deux vers $(Q, F)$. Aucune classe ne se coupe, on s'arrête.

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

- **Oublier les états inaccessibles.** Supprime-les d'abord, comme l'état 7 de l'exemple du cours, et dis pourquoi.
- **Commencer avec les mauvaises classes.** Commence toujours par finaux contre non finaux.
- **Vérifier une seule lettre.** Une classe peut être d'accord sur $a$ et pas sur $b$, donc vérifie chaque lettre.
- **Minimiser un AFD incomplet.** Ajoute d'abord l'état poubelle, puis minimise.
- **Donner seulement la table finale.** L'examen veut chaque itération et la raison de chaque coupe.

### En une phrase

Supprime les états inaccessibles, sépare les finaux des non finaux, puis coupe chaque classe dont les états vont vers des classes différentes.

## Learn (beginner)

### Ce que tu sauras faire

- Supprimer les états inaccessibles d'un AFD, et dire pourquoi chacun part.
- Ranger les états en classes, itération par itération, et justifier chaque coupe.
- Construire la table et le dessin de l'AFD minimal.
- Compléter un AFD avec un état poubelle avant de le minimiser.

### Étape 1 : pourquoi minimiser ?

Deux automates peuvent reconnaître exactement le même langage avec un nombre d'états différent. **Minimiser**, c'est trouver le plus petit. On supprime les états inutiles et on regroupe les états qui font le même travail.

Imagine une entreprise avec deux guichets qui répondent à toutes les questions de la même façon. On peut en fermer un et envoyer tout le monde à l'autre : personne ne le remarque. Deux états comme ça sont dits **équivalents**.

Le résultat est plus facile à lire, à dessiner et à programmer. Le langage ne change pas.

<details><summary>Essaie : deux états finaux vont tous deux en 3 sur a et en 2 sur b. Peut-on les fusionner ?</summary>

Oui. Ils sont tous deux finaux, et sur chaque lettre ils vont au même endroit. Depuis l'un ou l'autre, les mêmes mots mènent à un état final.

</details>

### Étape 2 : supprimer les états inaccessibles

Un état est **inaccessible** quand aucun chemin n'y mène depuis l'état initial. Aucun mot ne peut l'utiliser, donc supprime-le en premier.

Pour les trouver, pars de l'état initial et suis toutes les flèches. Note chaque état atteint. Les états jamais notés sont inaccessibles.

Voici l'automate du cours. L'état initial est 1, et les états finaux sont 1 et 2.

```graph
1 at 1 0
2 at 2.6 0
3 at 4.2 0
6 at 0 1
5 at 1 2
4 at 2.6 2
7 at 1 3.2
start 1
final 1 2
1 -> 2 a
1 -> 5 b
2 -> 2 a
2 -> 4 b
3 -> 3 a
3 -> 2 b
4 -> 5 a
4 -> 3 b
5 -> 4 a
5 -> 6 b
6 -> 6 a
6 -> 1 b
7 -> 5 a
7 -> 7 b
```
<p class="caption">L'AFD du cours. L'état 7 a des flèches qui sortent, mais aucune qui entre.</p>

Depuis 1 on atteint 2 et 5. Depuis 2 on atteint 4, depuis 4 on atteint 3, et depuis 5 on atteint 6. L'état 7 n'est jamais atteint : ses flèches ne font que partir de lui. Donc 7 part.

<details><summary>Essaie : un état a une boucle sur lui-même et une flèche vers l'état initial, rien d'autre. Est-il accessible ?</summary>

Non. Sa boucle part de lui-même, et son autre flèche part de lui. Aucune flèche n'y entre depuis un autre état, donc aucun chemin depuis le départ ne peut y arriver.

</details>

### Étape 3 : commencer avec deux classes

Une **classe** est un groupe d'états qu'on pense équivalents. Commence avec exactement deux :

- les états finaux : $A = \{1, 2\}$ ;
- les autres états : $B = \{3, 4, 5, 6\}$.

Pourquoi ce découpage ? Un état final accepte le mot vide et un état non final non. Ils ne peuvent donc jamais faire le même travail.

<details><summary>Essaie : une classe peut-elle contenir un état final et un état non final ?</summary>

Non. Le mot vide les distingue déjà : depuis l'état final il est accepté, depuis l'autre il est rejeté.

</details>

### Étape 4 : vérifier que chaque classe est cohérente

Le cours dit qu'une classe est **cohérente** pour une lettre quand tous ses états vont, sur cette lettre, dans la **même classe**.

Pour vérifier, recopie la table et écris à côté de chaque arrivée la classe à laquelle elle appartient. Le cours l'écrit $2 \in A$.

| État | a | b |
| --- | --- | --- |
| 1 | $2 \in A$ | $5 \in B$ |
| 2 | $2 \in A$ | $4 \in B$ |
| 3 | $3 \in B$ | $2 \in A$ |
| 4 | $5 \in B$ | $3 \in B$ |
| 5 | $4 \in B$ | $6 \in B$ |
| 6 | $6 \in B$ | $1 \in A$ |

Lis d'abord la classe $A$ : 1 et 2 répondent tous deux $(A, B)$. Donc $A$ est cohérente. Lis maintenant $B$ : 3 et 6 répondent $(B, A)$, mais 4 et 5 répondent $(B, B)$. Ils ne sont pas d'accord sur $b$, donc $B$ n'est **pas** cohérente.

<details><summary>Essaie : pourquoi ne suffit-il pas de vérifier seulement la lettre a ?</summary>

Sur $a$, les états 3, 4, 5, 6 restent tous dans $B$, donc $B$ a l'air correcte. Le désaccord n'apparaît que sur $b$. Vérifie chaque lettre pour chaque état.

</details>

### Étape 5 : couper, puis vérifier encore

Une classe non cohérente est éclatée en classes plus petites, une par réponse. Ici $B$ devient $B = \{3, 6\}$, qui a répondu $(B, A)$, et $C = \{4, 5\}$, qui a répondu $(B, B)$.

Couper change les noms de classes dans la table, donc vérifie **toutes** les classes à nouveau. Suis les itérations sur le dessin.

```graph
1 at 1 0
2 at 2.6 0
3 at 4.2 0
6 at 0 1
5 at 1 2
4 at 2.6 2
7 at 1 3.2
start 1
final 1 2
1 -> 2 a
1 -> 5 b
2 -> 2 a
2 -> 4 b
3 -> 3 a
3 -> 2 b
4 -> 5 a
4 -> 3 b
5 -> 4 a
5 -> 6 b
6 -> 6 a
6 -> 1 b
7 -> 5 a
7 -> 7 b
step: Supprime 7 : aucune flèche n'y entre. Il reste six états.
bad 7 7-5 7-7
step: **1re itération.** Deux classes : $A$ pour les finaux, $B$ pour les autres.
dim 7 7-5 7-7
note 1 A
note 2 A
note 3 B
note 4 B
note 5 B
note 6 B
step: Sur $b$, les états 3 et 6 vont dans $A$, alors que 4 et 5 restent dans $B$. La classe $B$ n'est pas d'accord.
focus 3-2 6-1
step: On éclate $B$ : $B = \{3, 6\}$ et $C = \{4, 5\}$.
plain 3-2 6-1
note 4 C
note 5 C
focus 4 5
step: **2e itération.** 1 et 2 vont vers $(A, C)$, 3 et 6 vers $(B, A)$, 4 et 5 vers $(C, B)$. Aucune classe n'est en désaccord : on s'arrête. Une couleur par classe.
plain 4 5
good 1 2
done 3 6
seen 4 5
```

| État | a | b | réponse |
| --- | --- | --- | --- |
| 1 | $2 \in A$ | $5 \in C$ | $(A, C)$ |
| 2 | $2 \in A$ | $4 \in C$ | $(A, C)$ |
| 3 | $3 \in B$ | $2 \in A$ | $(B, A)$ |
| 6 | $6 \in B$ | $1 \in A$ | $(B, A)$ |
| 4 | $5 \in C$ | $3 \in B$ | $(C, B)$ |
| 5 | $4 \in C$ | $6 \in B$ | $(C, B)$ |

Dans chaque classe, tous les états donnent la même réponse. L'algorithme s'arrête donc avec trois classes.

<details><summary>Essaie : à la 2e itération, l'état 1 va en 5 sur b. Pourquoi écrit-on maintenant C et non B ?</summary>

Parce que 5 est passé dans la nouvelle classe $C = \{4, 5\}$ lors de la coupe. Chaque itération utilise les classes de l'itération précédente.

</details>

### Étape 6 : construire le petit automate

Chaque classe devient **un seul état**. Ses flèches sont les réponses de la table : la classe $A$ a répondu $(A, C)$, donc $A$ va en $A$ sur $a$ et en $C$ sur $b$.

- L'état **initial** est la classe qui contient l'ancien état initial : $A$, qui contient 1.
- Les états **finaux** sont les classes qui contiennent un ancien état final : seulement $A$.

| État | a | b |
| --- | --- | --- |
| $A$ (initial, final) | $A$ | $C$ |
| $B$ | $B$ | $A$ |
| $C$ | $C$ | $B$ |

```graph
A as "A = {1,2}" at 0 1
C as "C = {4,5}" at 1.8 0
B as "B = {3,6}" at 3.6 1
start A
final A
A -> A a
C -> C a
B -> B a
A -> C b
C -> B b
B -> A b
```
<p class="caption">L'AFD minimal du cours : trois états au lieu de sept.</p>

<details><summary>Essaie : teste le mot bbb sur l'AFD minimal. Accepté ?</summary>

$A \xrightarrow{b} C \xrightarrow{b} B \xrightarrow{b} A$. Il finit en $A$, qui est final, donc $bbb$ est accepté. Dans l'AFD de départ, $1 \to 5 \to 6 \to 1$ finit aussi sur un état final.

</details>

### Méthode pour l'examen : minimiser un AFD

1. Vérifie que la table est complète. Si une case est vide, ajoute un état poubelle et remplis les trous avec lui.
2. Barre les états que tu ne peux pas atteindre depuis le départ, et dis pourquoi.
3. Départ : une classe d'états finaux, une classe pour les autres.
4. Pour chaque état, écris la classe de sa transition sur chaque lettre, comme $2 \in A$.
5. Éclate une classe quand ses états donnent des réponses différentes. Reprends l'étape 4 avec les nouvelles classes.
6. Arrête quand une itération ne coupe rien. Chaque classe est un état de la nouvelle table.
7. Marque le nouveau départ (la classe de l'ancien départ) et les nouveaux finaux.

### Exercice type examen, résolu lentement

**Énoncé.** Sur $\{a, b\}$, un AFD a l'état initial 1 et l'état final 3. Ses transitions sont $1 \xrightarrow{a} 2$, $2 \xrightarrow{b} 3$ et $3 \xrightarrow{a} 2$. Minimise-le.

```graph
1 at 0 0
2 at 1.6 0
3 at 3.2 0
start 1
final 3
1 -> 2 a
2 -> 3 b
3 -> 2 a
```
<p class="caption">L'AFD de l'exercice. Trois transitions manquent.</p>

**Étape 1, le compléter.** Trois transitions manquent : depuis 1 sur $b$, depuis 2 sur $a$, depuis 3 sur $b$. Ajoute un état poubelle $P$ qui boucle sur $a$ et $b$, et envoie-lui les trois trous.

| État | a | b |
| --- | --- | --- |
| 1 | 2 | P |
| 2 | P | 3 |
| 3 | 2 | P |
| P | P | P |

**Étape 2, états accessibles.** Depuis 1 on atteint 2 et P. Depuis 2 on atteint 3. Tous les états sont accessibles, on les garde tous.

**Départ.** Finaux : $F = \{3\}$. Autres : $N = \{1, 2, P\}$.

**1re itération.** L'état 1 va vers $(N, N)$. L'état 2 va vers $(N, F)$. L'état P va vers $(N, N)$. L'état 2 n'est pas d'accord, donc on coupe : $\{1, P\}$ et $\{2\}$.

**2e itération.** Sur $a$, l'état 1 va en 2, qui est dans $\{2\}$. Sur $a$, l'état P va en P, qui est dans $\{1, P\}$. Ils ne sont pas d'accord, donc on coupe : $\{1\}$ et $\{P\}$.

**3e itération.** Chaque classe a un seul état, donc rien ne peut se couper. On s'arrête.

**Réponse.** L'AFD complet, avec sa poubelle, est déjà minimal : 4 états. C'est une réponse correcte. Écris-la avec la raison : aucun couple d'états ne se comporte pareil. Le langage est $(ab)^+$, donc $ab$ et $abab$ sont acceptés, alors que $a$ et $aba$ ne le sont pas.

### À retenir

- Complète la table avec une poubelle avant de commencer.
- Supprime les états inaccessibles, et nomme-les dans ta réponse.
- Commence par finaux contre non finaux, jamais une seule grande classe.
- Écris la classe de chaque arrivée, comme $2 \in A$, pour chaque lettre.
- « Déjà minimal » est un résultat valable quand tu montres les itérations.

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
A: L'AFD est déjà minimal. L'écrire, avec les itérations qui le montrent.

Q: AFD minimal des mots de longueur au moins 2 qui finissent par $b$ ?
A: 3 états. P (départ) va vers Q sur a et b. Depuis Q et depuis l'état final F, a va vers Q et b va vers F.

Q: Dans l'exemple du cours, quel état est inaccessible, et pourquoi ?
A: L'état 7. Des flèches en partent, mais aucune n'y entre, donc aucun chemin depuis l'état initial 1 ne l'atteint.

Q: Qu'est-ce qu'une classe cohérente ?
A: Une classe dont tous les états vont dans la même classe, pour chaque lettre.

Q: Comment le cours écrit-il la classe d'une arrivée dans la table de minimisation ?
A: Comme $2 \in A$ : l'arrivée est l'état 2, qui appartient à la classe $A$.

Q: AFD minimal de l'exemple du cours (finaux 1 et 2) ?
A: $A=\{1,2\}$ initial et final : $a \to A$, $b \to C$. $B=\{3,6\}$ : $a \to B$, $b \to A$. $C=\{4,5\}$ : $a \to C$, $b \to B$.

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

   1re itération : les états 2 et 3 vont tous deux dans $A$ sur a et sur b. Donc $A$ reste groupée. L'état 0 va vers $(B, B)$ et l'état 1 vers $(B, A)$. Ils diffèrent, on coupe : $\{0\}$ et $\{1\}$.

   2e itération : les états 2 et 3 vont toujours tous deux dans $\{2, 3\}$ sur a et sur b. Les autres classes ont un seul état. Rien ne se coupe, on s'arrête.

   L'AFD minimal a 3 états : $\{0\}$ (initial), $\{1\}$ et $\{2,3\}$ (final). Les états 2 et 3 sont fusionnés. Il reconnaît les mots qui contiennent $ab$.

   </details>
2. Un AFD sur $\{a, b\}$ a les états 0 à 5, l'état initial 0 et les finaux $\{0, 3\}$. Depuis l'état $i$, $a$ et $b$ mènent tous deux à l'état $i + 1$, et l'état 5 revient à 0. Minimise-le et donne le langage.
   <details><summary>Solution</summary>

   Tous les états sont accessibles, car les transitions forment un cycle $0 \to 1 \to \dots \to 5 \to 0$.

   Départ : $F = \{0, 3\}$ et $N = \{1, 2, 4, 5\}$.

   1re itération : les états 1 et 4 vont vers 2 et 5, tous deux dans $N$. Les états 2 et 5 vont vers 3 et 0, tous deux dans $F$. On coupe donc $N$ en $\{1, 4\}$ et $\{2, 5\}$. Les états 0 et 3 vont vers 1 et 4, tous deux dans $N$, donc $F$ reste.

   2e itération : 0 et 3 vont vers $\{1, 4\}$. 1 et 4 vont vers $\{2, 5\}$. 2 et 5 vont vers $\{0, 3\}$. Rien ne se coupe.

   L'AFD minimal a 3 états en cycle : $\{0, 3\} \to \{1, 4\} \to \{2, 5\} \to \{0, 3\}$, sur les deux lettres. Le langage est celui des mots dont la longueur est un multiple de 3.

   </details>
3. Un AFD sur $\{a, b\}$ a l'état initial A et les finaux $\{C, D\}$. Transitions sur $a$ : A vers B, B vers C, C vers D, D vers C, E vers B. Transitions sur $b$ : A vers A, B vers E, C vers C, D vers D, E vers A. Minimise-le.
   <details><summary>Solution</summary>

   Accessibles : A atteint B, B atteint C et E, C atteint D. Les cinq états restent.

   Départ : $F = \{C, D\}$ et $N = \{A, B, E\}$.

   1re itération : A va vers $(N, N)$, B vers $(F, N)$, E vers $(N, N)$. On coupe $N$ en $\{A, E\}$ et $\{B\}$. C va vers $(F, F)$ et D vers $(F, F)$, donc $F$ reste.

   2e itération : A et E vont tous deux vers $\{B\}$ sur $a$ et vers $\{A, E\}$ sur $b$. Rien ne se coupe.

   L'AFD minimal a 3 états : $\{A, E\}$ (départ), $\{B\}$ et $\{C, D\}$ (final). Il reconnaît les mots qui contiennent $aa$.

   </details>
4. (TD 3, exercice 4.) La construction par sous-ensembles pour « contient $aba$ » a donné cet AFD sur $\{a, b\}$, avec A initial et D, E, G finaux. A : a→B, b→A. B : a→B, b→C. C : a→D, b→A. D : a→D, b→E. E : a→D, b→G. G : a→D, b→G. Minimise-le.
   <details><summary>Solution</summary>

   Départ : $F = \{D, E, G\}$ et $N = \{A, B, C\}$.

   1re itération : D, E et G vont tous dans $F$ sur $a$ et sur $b$, donc $F$ reste. Dans $N$, A et B donnent $(N, N)$ mais C donne $(F, N)$. On sépare $\{C\}$.

   2e itération : sur $b$, A va en A (classe $\{A, B\}$) mais B va en C (classe $\{C\}$). On sépare A et B.

   3e itération : rien ne se coupe. L'AFD minimal a 4 états : $q_0 = \{A\}$, $q_1 = \{B\}$, $q_2 = \{C\}$ et $q_3 = \{D, E, G\}$, final et absorbant. C'est l'AFD de la correction de la prof. L'exercice complet est sur la page du TD 3.

   </details>
