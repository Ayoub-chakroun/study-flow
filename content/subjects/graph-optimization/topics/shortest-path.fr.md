---
id: shortest-path
title: Plus courts chemins (Dijkstra)
lang: fr
---

## Learn

**Pas à l'examen de janvier 2027.** La liste annoncée en classe le 19 décembre ne contient pas les plus courts chemins valués (Dijkstra, Bellman-Ford) ni l'ordonnancement. L'examen demande les plus courts chemins **sans poids**, que trouve le BFS : vois Applications du BFS.

Dans un graphe valué, le **plus court chemin** d'une source $s$ vers un sommet $v$ est le chemin de plus petit poids total. Les poids sont des coûts, des distances ou des durées.

### Algorithme de Dijkstra

Il fonctionne quand tous les poids sont **positifs ou nuls**. Il donne le plus court chemin d'une source vers tous les autres sommets.

1. Poser $d(s) = 0$ et $d(v) = \infty$ pour les autres. Aucun sommet n'est fixé.
2. Prendre le sommet non fixé $u$ de plus petit $d(u)$ et le **fixer**. Sa distance est définitive.
3. Pour chaque voisin non fixé $v$ de $u$ : si $d(u) + w(u,v) < d(v)$, poser $d(v) = d(u) + w(u,v)$ et retenir $u$ comme prédécesseur.
4. Recommencer à l'étape 2 jusqu'à ce que tous les sommets soient fixés.

On suit les prédécesseurs de $v$ jusqu'à $s$ pour lire le chemin.

### Exemple corrigé

Sommets A à F avec des arêtes valuées :

| Arête | Poids |
| --- | --- |
| A-B | 7 |
| A-C | 9 |
| A-F | 14 |
| B-C | 10 |
| B-D | 15 |
| C-D | 11 |
| C-F | 2 |
| D-E | 6 |
| E-F | 9 |

Départ en A.

| Étape | Sommet fixé | Distances après l'étape |
| --- | --- | --- |
| 1 | A (0) | B = 7, C = 9, F = 14 |
| 2 | B (7) | D = 22 |
| 3 | C (9) | D = 20, F = 11 |
| 4 | F (11) | E = 20 |
| 5 | D (20) | aucun changement |
| 6 | E (20) | aucun changement |

À l'étape 5, D et E sont à égalité à 20. On peut fixer l'un ou l'autre en premier : le résultat est le même.

Les distances depuis A sont : B = 7, C = 9, F = 11, D = 20, E = 20. Le chemin vers E est A, C, F, E, avec $9 + 2 + 9 = 20$. L'arête directe A-F (14) est moins bonne que A, C, F (11).

```graph
A at 0 1
B at 1 0
C at 1.2 1.3
D at 2.6 0.3
E at 3.2 1.4
F at 2 2.2
A - B 7
A - C 9
A - F 14
B - C 10
B - D 15
C - D 11
C - F 2
D - E 6
E - F 9
note A 0
note B ∞
note C ∞
note D ∞
note E ∞
note F ∞
step: Départ de A : $d(A) = 0$, tous les autres sommets sont à $\infty$. Le nombre à côté d'un sommet est sa meilleure distance connue.
focus A
step: **On fixe A** (0). Ses voisins reçoivent B = 0 + 7 = 7, C = 9, F = 14.
done A
note B 7
note C 9
note F 14
step: **On fixe B** (7), le plus petit non fixé. Par B, D = 7 + 15 = 22. C aurait 17, pire que 9 : pas de changement.
done B A-B
note D 22
step: **On fixe C** (9). D = 9 + 11 = 20 bat 22, et F = 9 + 2 = 11 bat 14.
done C A-C
note D 20
note F 11
step: **On fixe F** (11). E = 11 + 9 = 20.
done F C-F
note E 20
step: **On fixe D** (20). E aurait 26, pire que 20 : pas de changement.
done D C-D
step: **On fixe E** (20). Tous les sommets sont fixés. Les traits bleus sont les plus courts chemins depuis A ; vers E c'est A, C, F, E.
done E E-F
```

### Coût

Avec un simple tableau, Dijkstra prend un temps $O(n^2)$. Avec une file de priorité, il prend $O((n + m)\log n)$.

### Poids négatifs : Bellman-Ford

Dijkstra échoue avec des poids négatifs, car un sommet fixé pourrait être amélioré plus tard. On utilise alors l'algorithme de Bellman-Ford. Il marche sur un graphe orienté avec des arcs négatifs, tant qu'aucun circuit n'a un total négatif.

Le plan du cours place Dijkstra et Bellman-Ford en partie II, chapitre 3. Ces diapos ne faisaient pas partie des fichiers du cours utilisés pour l'appli. Cette leçon utilise donc le Bellman-Ford classique : vérifie les détails avec tes notes de cours.

1. Poser $d(s) = 0$ et $d(v) = \infty$ pour les autres.
2. Un **tour** : parcourir tous les arcs $(u, v)$. Si $d(u) + w(u,v) < d(v)$, poser $d(v) = d(u) + w(u,v)$ et noter $u$ comme prédécesseur.
3. Recommencer les tours jusqu'à un tour qui ne change rien. Avec $n$ sommets, il faut au plus $n - 1$ tours.
4. Si le tour $n$ change encore une valeur, le graphe a un **circuit négatif** : il n'y a pas de plus court chemin.

À la main, calcule chaque tour avec les valeurs de la ligne précédente. Après le tour $k$, $d(v)$ est alors le meilleur chemin d'au plus $k$ arcs.

**Exemple.** Arcs s→a 2, s→b 5, b→a −4, a→c 3, b→c 6, c→t 1, a→t 7. Source s.

| Tour | a | b | c | t |
| --- | --- | --- | --- | --- |
| 0 | ∞ | ∞ | ∞ | ∞ |
| 1 | 2 (s) | 5 (s) | ∞ | ∞ |
| 2 | 1 (b) | 5 (s) | 5 (a) | 9 (a) |
| 3 | 1 (b) | 5 (s) | 4 (a) | 6 (c) |
| 4 | 1 (b) | 5 (s) | 4 (a) | 5 (c) |
| 5 | 1 (b) | 5 (s) | 4 (a) | 5 (c) |

Tour 2 : $d(a) = 5 - 4 = 1$ par b bat 2. Le tour 5 ne change rien, donc les valeurs sont définitives. Le chemin vers t est s, b, a, c, t, avec $5 - 4 + 3 + 1 = 5$.

Dijkstra fixerait a à 2 avant de regarder b. Il finirait avec $d(a) = 2$, $d(c) = 5$, $d(t) = 6$, qui sont tous faux.

<details><summary>Vérifie-toi : un graphe a 6 sommets. Bellman-Ford change encore une valeur au tour 6. Que conclus-tu ?</summary>

Il y a un circuit négatif. Sans circuit négatif, 5 tours suffisent toujours.

</details>

### Erreurs fréquentes

- **Fixer un sommet qui n'est pas le plus petit non fixé.** Compare toujours toutes les distances non fixées avant de fixer.
- **Oublier de mettre à jour un voisin qui a déjà une distance finie.** Compare et garde la plus petite valeur.
- **Mettre à jour un sommet déjà fixé.** Dans Dijkstra, une distance fixée ne change plus.
- **Utiliser Dijkstra avec un poids négatif.** Vérifie d'abord les signes. Avec un arc négatif, utilise Bellman-Ford.

### En une phrase

Dijkstra fixe le sommet non fixé le plus proche et relâche ses voisins, seulement sans poids négatif ; Bellman-Ford relâche tous les arcs par tours et accepte les arcs négatifs.

## Learn (beginner)

**Pas à l'examen de janvier 2027.** La liste annoncée en classe le 19 décembre ne contient pas les plus courts chemins valués (Dijkstra, Bellman-Ford) ni l'ordonnancement. L'examen demande les plus courts chemins **sans poids**, que trouve le BFS : vois Applications du BFS.

### Ce que tu sauras faire

- Dérouler Dijkstra à la main et remplir le tableau d'examen sans erreur.
- Relire le plus court chemin grâce aux prédécesseurs.
- Dire pourquoi un sommet fixé ne change plus.
- Repérer quand Dijkstra est interdit : un poids négatif.

### Étape 1 : ce que veut dire « plus court »

Chaque arête porte un nombre, son **poids** : une distance, un coût ou une durée. La longueur d'un chemin est la somme de ses poids, pas son nombre d'arêtes.

Exemple : A-B pèse 4, B-C pèse 1, A-C pèse 6. Le chemin A, B, C a deux arêtes mais coûte $4 + 1 = 5$. L'arête directe coûte 6. Le plus court chemin de A à C est donc A, B, C.

<details><summary>Essaie : A-B 3, B-C 3, A-C 5. Quel chemin de A à C est le plus court ?</summary>

L'arête directe A-C, avec 5. Le chemin A, B, C coûte $3 + 3 = 6$.

</details>

### Étape 2 : les deux nombres à garder

Pour chaque sommet $v$, garde deux choses :

- $d(v)$ : la meilleure distance depuis la source trouvée jusqu'ici.
- $pred(v)$ : le sommet d'où tu viens sur cette meilleure route.

Au départ, tu ne connais que la source : $d(s) = 0$. Tous les autres sommets reçoivent $d(v) = \infty$, ce qui veut dire « aucune route trouvée pour l'instant ».

<details><summary>Essaie : source A et sommets A, B, C, D. Quelle est la première ligne du tableau ?</summary>

A : 0. B : $\infty$. C : $\infty$. D : $\infty$. Pas encore de prédécesseur.

</details>

### Étape 3 : fixer le plus petit

Parmi les sommets pas encore fixés, prends celui qui a le **plus petit** $d$. Fixe-le : sa distance est maintenant définitive. Dans le tableau d'examen, entoure-le ou mets une étoile.

À la toute première étape, c'est toujours la source, avec 0.

<details><summary>Essaie : les sommets non fixés ont B = 7, C = 9, F = 14. Lequel est fixé ensuite ?</summary>

B, avec 7, le plus petit.

</details>

### Étape 4 : mettre à jour les voisins

Prends le sommet $u$ que tu viens de fixer. Pour chaque voisin $v$ non fixé, essaie la route qui passe par $u$ :

$$d(u) + w(u, v)$$

Si c'est **plus petit** que le $d(v)$ actuel, remplace $d(v)$ et pose $pred(v) = u$. Si c'est égal ou plus grand, ne change rien. On dit qu'on **relâche** l'arête.

<details><summary>Essaie : C est fixé avec d(C) = 9. L'arête C-F pèse 2, et d(F) = 14 pour l'instant. Que se passe-t-il ?</summary>

$9 + 2 = 11 < 14$. Donc $d(F)$ devient 11 et $pred(F) = C$.

</details>

### Étape 5 : relire le chemin à l'envers

Quand tous les sommets sont fixés, $d(v)$ est la plus courte distance. Pour le chemin lui-même, pars de la cible et remonte les $pred$ jusqu'à la source, puis lis la liste dans l'autre sens.

<details><summary>Essaie : pred(E) = F, pred(F) = C, pred(C) = A. Quel est le chemin de A à E ?</summary>

À l'envers : E, F, C, A. Le chemin est donc A, C, F, E.

</details>

### Étape 6 : pourquoi un sommet fixé est définitif

Quand tu fixes $u$, tous les autres sommets non fixés sont déjà au moins aussi loin que $u$. Une autre route vers $u$ doit passer par l'un d'eux, puis ajouter des arêtes. Avec des poids $\ge 0$, ajouter des arêtes ne raccourcit jamais une route. Aucune route trouvée plus tard ne peut donc battre $d(u)$.

Ce raisonnement casse avec un poids **négatif**. Arcs A → B 2, A → C 3, C → B −2 : Dijkstra fixe B à 2, mais A, C, B coûte $3 - 2 = 1$. Avec un poids négatif, Dijkstra est donc interdit. Le cours utilise alors Bellman-Ford.

<details><summary>Essaie : chaque poids est une durée de trajet en minutes. Peux-tu utiliser Dijkstra ?</summary>

Oui. Une durée n'est jamais négative.

</details>

### Méthode pour l'examen : Dijkstra à la main

1. Vérifie que tous les poids sont $\ge 0$. Écris-le en une ligne.
2. Trace un tableau : une colonne par sommet, une ligne par étape.
3. Ligne 0 : 0 pour la source, $\infty$ pour les autres.
4. À chaque ligne : fixe le sommet non fixé de plus petit $d$ (mets une étoile). Relâche ses voisins non fixés. Écris chaque valeur sous la forme « distance (prédécesseur) », par exemple 11 (C).
5. Recopie les valeurs inchangées à la ligne suivante, pour ne pas avoir à remonter.
6. Arrête quand tous les sommets sont fixés.
7. Réponse : donne chaque distance, puis chaque chemin relu avec les prédécesseurs.

### Exercice type examen, résolu lentement

**Exercice.** Graphe orienté avec les arcs s → a 4, s → b 2, b → a 1, a → c 5, b → c 8, b → d 10, c → d 2, c → t 6, d → t 2.

1. Peut-on utiliser Dijkstra ?
2. Déroule Dijkstra depuis $s$ et donne le tableau.
3. Donne le plus court chemin de $s$ à $t$ et sa longueur.

**1. Autorisé ?** Oui. Tous les poids sont positifs.

**2. Le tableau.** Utilise Suivant pour suivre chaque ligne sur le dessin.

```graph
s at 0 1
a at 1.3 0
b at 1.3 2
c at 2.7 0
d at 2.7 2
t at 4 1
s -> a 4
s -> b 2
b -> a 1
a -> c 5
b -> c 8
b -> d 10
c -> d 2
c -> t 6
d -> t 2
note s 0
note a ∞
note b ∞
note c ∞
note d ∞
note t ∞
step: Ligne 0 : $d(s) = 0$, les autres sont à $\infty$.
focus s
step: **On fixe s** (0). a reçoit 0 + 4 = 4, b reçoit 0 + 2 = 2.
done s
note a 4 (s)
note b 2 (s)
step: **On fixe b** (2), le plus petit. a : 2 + 1 = 3 bat 4, donc a change. c reçoit 10, d reçoit 12.
done b s-b
note a 3 (b)
note c 10 (b)
note d 12 (b)
step: **On fixe a** (3). c : 3 + 5 = 8 bat 10.
done a b-a
note c 8 (a)
step: **On fixe c** (8). d : 8 + 2 = 10 bat 12. t reçoit 8 + 6 = 14.
done c a-c
note d 10 (c)
note t 14 (c)
step: **On fixe d** (10). t : 10 + 2 = 12 bat 14.
done d c-d
note t 12 (d)
step: **On fixe t** (12). Tout est fixé. Les arcs bleus sont les plus courts chemins depuis $s$.
done t d-t
```

| Ligne | Fixé | s | a | b | c | d | t |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | | 0 | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ |
| 1 | s | 0* | 4 (s) | 2 (s) | $\infty$ | $\infty$ | $\infty$ |
| 2 | b | | 3 (b) | 2* | 10 (b) | 12 (b) | $\infty$ |
| 3 | a | | 3* | | 8 (a) | 12 (b) | $\infty$ |
| 4 | c | | | | 8* | 10 (c) | 14 (c) |
| 5 | d | | | | | 10* | 12 (d) |
| 6 | t | | | | | | 12* |

Pourquoi b avant a à la ligne 2 : après la ligne 1, b vaut 2 et a vaut 4, et 2 est plus petit. L'arc direct s → a (4) semblait bon, mais passer par b donne 3.

**3. Chemin vers t.** Remonte les prédécesseurs : $t \leftarrow d \leftarrow c \leftarrow a \leftarrow b \leftarrow s$. Le chemin est donc s, b, a, c, d, t, de longueur $2 + 1 + 5 + 2 + 2 = 12$. Vérification : c'est bien $d(t) = 12$.

### À retenir

- Départ : 0 pour la source, $\infty$ pour les autres.
- Fixe toujours le sommet non fixé de plus petite distance.
- Relâcher : remplace $d(v)$ seulement si $d(u) + w(u,v)$ est strictement plus petit, et note le prédécesseur.
- Le chemin se relit à l'envers depuis la cible.
- Poids négatif : Dijkstra est interdit.

## Key points

- Dijkstra donne les plus courts chemins depuis une source, avec des poids positifs ou nuls.
- Fixer le sommet non fixé de plus petite distance.
- Relâcher ses voisins : $d(v) = \min(d(v),\ d(u) + w(u,v))$.
- Garder les prédécesseurs pour reconstruire les chemins.
- Complexité $O(n^2)$, ou $O((n+m)\log n)$ avec une file de priorité.
- Les poids négatifs demandent Bellman-Ford.
- Exemple : depuis A, $d(E) = 20$ par A, C, F, E.

## Cards

Q: Que calcule Dijkstra ?
A: Les plus courts chemins d'un sommet source vers tous les autres.

Q: De quelle condition Dijkstra a-t-il besoin ?
A: Tous les poids doivent être positifs ou nuls.

Q: Quel sommet est fixé à chaque étape ?
A: Le sommet non fixé de plus petite distance actuelle.

Q: Qu'est-ce que relâcher une arête ?
A: Poser $d(v) = \min(d(v),\ d(u) + w(u,v))$.

Q: Comment retrouver le chemin lui-même ?
A: Suivre les liens de prédécesseur depuis la cible jusqu'à la source.

Q: Complexité avec un simple tableau ?
A: $O(n^2)$.

Q: Quel algorithme gère les poids négatifs ?
A: Bellman-Ford.

Q: Plus courte distance de A à E dans l'exemple ?
A: 20, par A, C, F, E.

Q: Que conclut Bellman-Ford si le tour n change encore une distance ?
A: Le graphe a un circuit négatif, donc il n'y a pas de plus court chemin.

## Quiz

### Quelles sont les distances initiales dans Dijkstra ?
- [ ] Toutes 0
- [x] 0 pour la source, $\infty$ pour les autres
- [ ] Les poids des arêtes
> Rien n'est encore connu sauf la source elle-même.

### Dans l'exemple, que vaut $d(F)$ à la fin ?
- [ ] 14
- [x] 11
- [ ] 9
> L'itinéraire A, C, F coûte $9 + 2 = 11$, mieux que l'arête directe de 14.

### Pourquoi Dijkstra échoue-t-il avec un poids négatif ?
- [x] Un sommet fixé pourrait encore être amélioré plus tard
- [ ] Il tourne indéfiniment
- [ ] Il a besoin d'un graphe orienté
> La preuve qu'une distance fixée est définitive demande des poids positifs ou nuls.

### Quel sommet est fixé en deuxième dans l'exemple ?
- [ ] C
- [x] B
- [ ] F
> Après A, la plus petite distance est B avec 7.

## Practice

1. Avec le graphe de l'exemple, donne $d(D)$ et le chemin.
   <details><summary>Solution</summary>

   $d(D) = 20$ par A, C, D ($9 + 11$). L'itinéraire A, B, D coûte $7 + 15 = 22$.

   </details>

2. Qu'améliore une file de priorité ?
   <details><summary>Solution</summary>

   Elle trouve le plus petit sommet non fixé plus vite qu'en parcourant tout le tableau, ce qui donne un temps $O((n + m)\log n)$.

   </details>

3. Type examen. Un graphe orienté a les arcs A→B 3, A→C 8, B→C 4, B→D 9, C→D 2, C→E 7, D→E 1, D→F 6, E→F 2. (1) Peut-on utiliser Dijkstra ? (2) Applique-le depuis A. (3) Donne le plus court chemin de A à F.
   <details><summary>Solution</summary>

   **1.** Tous les poids sont $\ge 0$, donc Dijkstra s'applique.

   **2.** Chaque case est « distance (prédécesseur) ». Une étoile marque le sommet fixé sur cette ligne.

   | Fixé | B | C | D | E | F |
   | --- | --- | --- | --- | --- | --- |
   | A (0) | 3 (A) | 8 (A) | ∞ | ∞ | ∞ |
   | B (3) | 3* | 7 (B) | 12 (B) | ∞ | ∞ |
   | C (7) | | 7* | 9 (C) | 14 (C) | ∞ |
   | D (9) | | | 9* | 10 (D) | 15 (D) |
   | E (10) | | | | 10* | 12 (E) |
   | F (12) | | | | | 12* |

   En fixant B : C reçoit $3 + 4 = 7$, mieux que 8. En fixant C : D reçoit $7 + 2 = 9$, mieux que 12. En fixant D : E reçoit $9 + 1 = 10$, mieux que 14. En fixant E : F reçoit $10 + 2 = 12$, mieux que 15.

   **3.** On remonte depuis F : F ← E ← D ← C ← B ← A. Le chemin est A, B, C, D, E, F, de longueur $3 + 4 + 2 + 1 + 2 = 12$.

   </details>

4. Type examen. Arcs s→x 4, s→y 2, y→x −1, x→z 2, y→z 5. Trouve les plus courtes distances depuis s avec Bellman-Ford.
   <details><summary>Solution</summary>

   Il y a un arc négatif, donc on utilise Bellman-Ford. Chaque tour utilise la ligne précédente.

   | Tour | x | y | z |
   | --- | --- | --- | --- |
   | 0 | ∞ | ∞ | ∞ |
   | 1 | 4 (s) | 2 (s) | ∞ |
   | 2 | 1 (y) | 2 (s) | 6 (x) |
   | 3 | 1 (y) | 2 (s) | 3 (x) |
   | 4 | 1 (y) | 2 (s) | 3 (x) |

   Tour 2 : $x = 2 - 1 = 1$ par y. Pour z, $4 + 2 = 6$ par x bat $2 + 5 = 7$ par y. Tour 3 : $z = 1 + 2 = 3$. Le tour 4 ne change rien : stop. Le chemin vers z est s, y, x, z, de longueur $2 - 1 + 2 = 3$.

   </details>
