---
id: spanning-tree
title: Arbres et arbre couvrant de poids minimum
lang: fr
---

## Learn

### Les arbres

Un **arbre** est un graphe connexe sans cycle. Pour un arbre à $n$ sommets :

- il a exactement $n - 1$ arêtes ;
- il existe exactement une chaîne entre deux sommets quelconques ;
- supprimer une arête quelconque le déconnecte, et ajouter une arête quelconque crée un cycle.

Un **arbre couvrant** d'un graphe connexe $G$ est un arbre qui utilise tous les sommets de $G$ et seulement des arêtes de $G$.

### Arbre couvrant de poids minimum (ACM)

Dans un graphe valué, l'ACM est un arbre couvrant de poids total le plus petit. Usage typique : relier tous les sites avec le réseau de câbles le moins cher.

### Algorithme de Kruskal

1. Trier les arêtes par poids croissant.
2. Les parcourir. Prendre une arête si elle ne crée **pas** de cycle. Sinon l'ignorer.
3. S'arrêter quand $n - 1$ arêtes ont été prises.

### Algorithme de Prim

1. Partir d'un sommet quelconque.
2. Ajouter à chaque fois l'arête la moins chère qui relie l'arbre à un sommet extérieur.
3. S'arrêter quand tous les sommets sont dans l'arbre.

### Exemple corrigé

On utilise le même graphe que pour Dijkstra : A-B 7, A-C 9, A-F 14, B-C 10, B-D 15, C-D 11, C-F 2, D-E 6, E-F 9.

**Kruskal**, arêtes triées par poids :

| Arête | Poids | Décision |
| --- | --- | --- |
| C-F | 2 | prise |
| D-E | 6 | prise |
| A-B | 7 | prise |
| A-C | 9 | prise |
| E-F | 9 | prise (relie deux groupes) |
| B-C | 10 | ignorée (cycle) |
| C-D | 11 | ignorée (cycle) |
| A-F | 14 | ignorée (cycle) |
| B-D | 15 | ignorée (cycle) |

Cinq arêtes sont prises pour six sommets. Le poids total est $2 + 6 + 7 + 9 + 9 = 33$.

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
step: On trie les arêtes : C-F 2, D-E 6, A-B 7, A-C 9, E-F 9, B-C 10, C-D 11, A-F 14, B-D 15. Rien n'est pris.
step: **C-F (2)** : C et F sont dans des groupes différents. On la prend.
done C-F C F
step: **D-E (6)** : on la prend. Deux groupes : {C, F} et {D, E}.
done D-E D E
step: **A-B (7)** : on la prend. Un troisième groupe {A, B}.
done A-B A B
step: **A-C (9)** : A et C sont dans des groupes différents. On la prend : {A, B, C, F}.
done A-C
step: **E-F (9)** : relie {A, B, C, F} et {D, E}. On la prend. Ça fait 5 arêtes pour 6 sommets ($n - 1$) : on s'arrête.
done E-F
step: Les autres arêtes fermeraient un cycle : leurs deux bouts sont déjà dans l'arbre. Total $2 + 6 + 7 + 9 + 9 = 33$.
bad B-C C-D A-F B-D
```


**Prim** depuis A donne le même arbre : A-B (7), A-C (9), C-F (2), F-E (9), E-D (6). Total 33.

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
step: **Prim depuis A.** A est dans l'arbre. Les arêtes grises sortent de l'arbre : A-B 7, A-C 9, A-F 14.
done A
seen A-B A-C A-F
step: On prend l'arête grise la moins chère, **A-B (7)**. B entre, et B-C, B-D deviennent candidates.
done B A-B
seen B-C B-D
step: Arête sortante la moins chère : **A-C (9)**. C entre. B-C a maintenant ses deux bouts dedans : elle est éliminée.
done C A-C
dim B-C
seen C-D C-F
step: **C-F (2)**. F entre. A-F est éliminée, E-F devient candidate.
done F C-F
dim A-F
seen E-F
step: **E-F (9)**, moins chère que C-D (11) et B-D (15). E entre.
done E E-F
seen D-E
step: **D-E (6)**. D entre : tous les sommets sont dedans. Même arbre que Kruskal, total 33.
done D D-E
dim C-D B-D
```


Quand plusieurs arêtes ont le même poids, l'ACM peut ne pas être unique, mais son poids l'est.

### Erreurs fréquentes

- Prendre une arête qui ferme un cycle.
- Confondre l'ACM avec l'arborescence des plus courts chemins. L'ACM minimise le poids total, pas les distances depuis une source.

## Learn (beginner)

### Ce que tu sauras faire

- Dire ce qu'est un arbre et combien d'arêtes il a.
- Dérouler Kruskal avec un tableau clair : on prend, ou on rejette à cause d'un cycle.
- Dérouler Prim depuis un sommet donné.
- Donner le poids de l'arbre couvrant de poids minimum et le vérifier.

### Étape 1 : qu'est-ce qu'un arbre ?

Un **arbre** est un graphe d'un seul morceau (connexe) **sans cycle**. Pense à un arbre généalogique, ou à des routes où l'on ne peut jamais tourner en rond.

Un arbre à $n$ sommets a toujours $n - 1$ arêtes. Enlève une arête et il se coupe en deux morceaux. Ajoute une arête et un cycle apparaît. Entre deux sommets, il y a exactement une chaîne.

<details><summary>Essaie : un arbre a 8 sommets. Combien d'arêtes a-t-il ?</summary>

$8 - 1 = 7$ arêtes.

</details>

### Étape 2 : le problème des câbles

Des villages doivent tous être reliés par câble. Chaque câble possible a un prix. Tu veux que tous les villages soient reliés, pour le plus petit prix total.

Un cycle ne sert jamais : dans un cycle, tu peux retirer le câble le plus cher et tout le monde reste relié. La réponse est donc un arbre qui touche tous les villages. C'est un **arbre couvrant de poids minimum** (ACM).

<details><summary>Essaie : 5 villages doivent être reliés. Combien de câbles utilise le réseau le moins cher ?</summary>

4. Le réseau est un arbre à 5 sommets, il a donc $5 - 1 = 4$ arêtes.

</details>

### Étape 3 : Kruskal, l'arête la moins chère d'abord

1. Trie toutes les arêtes de la moins chère à la plus chère.
2. Descends la liste. Prends une arête si ses deux extrémités sont dans des **groupes différents**. Si elles sont déjà dans le même groupe, l'arête fermerait un cycle : rejette-la.
3. Arrête-toi quand tu as $n - 1$ arêtes.

Pour voir les groupes, écris chaque sommet avec un nom de groupe. Au départ, chaque sommet est seul dans son groupe. Prendre une arête fusionne deux groupes.

<details><summary>Essaie : les groupes sont {A, B, C} et {D, E}. Peux-tu prendre B-C ? Et C-D ?</summary>

B-C : non, B et C sont déjà dans le même groupe, elle fermerait un cycle. C-D : oui, elle relie les deux groupes.

</details>

### Étape 4 : Prim, faire pousser depuis un sommet

1. Pars du sommet donné. Il forme l'arbre.
2. Regarde toutes les arêtes qui ont **une extrémité dans l'arbre et l'autre dehors**. Prends la moins chère.
3. Le nouveau sommet entre dans l'arbre. Recommence jusqu'à ce que tous les sommets y soient.

Kruskal construit plusieurs morceaux qui se rejoignent à la fin. Prim fait grandir un seul morceau. Les deux donnent un arbre de même poids, le plus petit.

<details><summary>Essaie : l'arbre est {A}. Arêtes A-B 7, A-C 9, A-F 14. Quelle arête Prim prend-il ?</summary>

A-B, avec 7, l'arête la moins chère qui sort de l'arbre.

</details>

### Étape 5 : deux pièges

- **Égalités.** Quand deux arêtes ont le même poids, prends l'une ou l'autre. L'arbre peut changer, mais son poids total ne change pas.
- **ACM n'est pas plus court chemin.** L'ACM rend le total le moins cher possible. Il ne donne pas la route la plus courte d'un sommet à un autre. Pour ça, utilise Dijkstra.

<details><summary>Essaie : dans un ACM, la chaîne de A à E est-elle toujours le plus court chemin de A à E ?</summary>

Non. L'ACM minimise seulement la somme de toutes ses arêtes. Une route hors de l'arbre peut être plus courte entre deux sommets donnés.

</details>

### Méthode pour l'examen : Kruskal

1. Liste les arêtes triées par poids dans un tableau : arête, poids, décision.
2. Pour chaque arête, écris « prise » ou « rejetée (cycle) ». À côté de « prise », écris le nouveau groupe.
3. Arrête-toi à $n - 1$ arêtes, même s'il reste des arêtes.
4. Donne les arêtes de l'arbre et le poids total.

### Méthode pour l'examen : Prim

1. Pars du sommet donné par l'énoncé.
2. À chaque ligne : sommets dans l'arbre, arêtes candidates, celle que tu prends.
3. Une arête dont les deux extrémités sont dans l'arbre n'est plus candidate.
4. Arrête quand tous les sommets y sont. Donne les arêtes et le total, et vérifie que tu as $n - 1$ arêtes.

### Exercice type examen, résolu lentement

**Exercice.** Graphe sur les sommets 1 à 6 avec les arêtes 1-2 (4), 1-3 (3), 2-3 (2), 2-4 (5), 3-4 (7), 3-5 (6), 4-5 (1), 4-6 (8), 5-6 (9).

1. Combien d'arêtes a un arbre couvrant ?
2. Trouve un arbre couvrant de poids minimum avec Kruskal. Donne son poids.
3. Déroule Prim depuis le sommet 1 et vérifie que tu obtiens le même poids.

**1. Nombre d'arêtes.** 6 sommets, donc $6 - 1 = 5$ arêtes.

**2. Kruskal.** Tri : 4-5 (1), 2-3 (2), 1-3 (3), 1-2 (4), 2-4 (5), 3-5 (6), 3-4 (7), 4-6 (8), 5-6 (9). Utilise Suivant pour suivre chaque décision.

```graph
1 at 0 1
2 at 1.2 0
3 at 1.2 2
4 at 2.6 0
5 at 2.6 2
6 at 3.9 1
1 - 2 4
1 - 3 3
2 - 3 2
2 - 4 5
3 - 4 7
3 - 5 6
4 - 5 1
4 - 6 8
5 - 6 9
step: Chaque sommet commence seul dans son groupe. Rien n'est pris.
step: **4-5 (1)** : groupes différents. On la prend. Groupe {4, 5}.
done 4-5 4 5
step: **2-3 (2)** : on la prend. Groupe {2, 3}.
done 2-3 2 3
step: **1-3 (3)** : 1 est seul, 3 est dans {2, 3}. On la prend. Groupe {1, 2, 3}.
done 1-3 1
step: **1-2 (4)** : 1 et 2 sont tous deux dans {1, 2, 3}. Elle fermerait le cycle 1, 2, 3. Rejetée.
bad 1-2
step: **2-4 (5)** : relie {1, 2, 3} et {4, 5}. On la prend. Groupe {1, 2, 3, 4, 5}.
done 2-4
step: **3-5 (6)** et **3-4 (7)** : les deux extrémités sont déjà dans le même groupe. Rejetées.
bad 3-5 3-4
step: **4-6 (8)** : 6 est encore seul. On la prend. Cela fait 5 arêtes : on s'arrête. 5-6 (9) ne sert jamais.
done 4-6 6
```

| Arête | Poids | Décision |
| --- | --- | --- |
| 4-5 | 1 | prise, {4, 5} |
| 2-3 | 2 | prise, {2, 3} |
| 1-3 | 3 | prise, {1, 2, 3} |
| 1-2 | 4 | rejetée (cycle 1, 2, 3) |
| 2-4 | 5 | prise, {1, 2, 3, 4, 5} |
| 3-5 | 6 | rejetée (cycle) |
| 3-4 | 7 | rejetée (cycle) |
| 4-6 | 8 | prise, les 6 sommets : fin |

Arbre : 4-5, 2-3, 1-3, 2-4, 4-6. Poids $1 + 2 + 3 + 5 + 8 = 19$.

**3. Prim depuis 1.**

| Dans l'arbre | Arêtes candidates | Prise |
| --- | --- | --- |
| 1 | 1-2 (4), 1-3 (3) | 1-3 (3) |
| 1, 3 | 1-2 (4), 2-3 (2), 3-4 (7), 3-5 (6) | 2-3 (2) |
| 1, 2, 3 | 2-4 (5), 3-4 (7), 3-5 (6) | 2-4 (5) |
| 1, 2, 3, 4 | 3-5 (6), 4-5 (1), 4-6 (8) | 4-5 (1) |
| 1, 2, 3, 4, 5 | 4-6 (8), 5-6 (9) | 4-6 (8) |

Pourquoi 1-2 disparaît à la ligne 3 : dès que 2 est dans l'arbre, ses deux extrémités sont dedans, elle fermerait un cycle. Pareil plus tard pour 3-4 et 3-5.

Poids $3 + 2 + 5 + 1 + 8 = 19$, comme Kruskal. Ici, les deux arbres sont même identiques.

### À retenir

- Un arbre à $n$ sommets a $n - 1$ arêtes et aucun cycle.
- Kruskal : l'arête la moins chère d'abord, rejette toute arête dont les extrémités sont dans le même groupe.
- Prim : depuis un sommet, toujours l'arête la moins chère qui sort de l'arbre.
- Arrête-toi à $n - 1$ arêtes.
- Une égalité peut changer l'arbre, jamais son poids. L'ACM ne donne pas les plus courts chemins.

## Key points

- Un arbre est connexe et sans cycle. Il a $n - 1$ arêtes.
- Un arbre couvrant couvre tous les sommets du graphe.
- L'ACM est l'arbre couvrant de plus petit poids total.
- Kruskal : trier les arêtes, ignorer celles qui font un cycle.
- Prim : faire grandir un seul arbre, en ajoutant toujours l'arête la moins chère qui en sort.
- Poids total de l'exemple : 33.

## Cards

Q: Qu'est-ce qu'un arbre ?
A: Un graphe connexe sans cycle.

Q: Combien d'arêtes a un arbre à $n$ sommets ?
A: $n - 1$.

Q: Qu'est-ce qu'un arbre couvrant ?
A: Un arbre qui contient tous les sommets du graphe, en utilisant des arêtes du graphe.

Q: Qu'est-ce qu'un arbre couvrant de poids minimum ?
A: Un arbre couvrant de poids total le plus petit possible.

Q: Kruskal en une ligne ?
A: Trier les arêtes par poids et prendre chaque arête qui ne crée pas de cycle.

Q: Prim en une ligne ?
A: Faire grandir un arbre depuis un sommet de départ en ajoutant l'arête la moins chère qui en sort.

Q: L'ACM est-il toujours unique ?
A: Non, des égalités peuvent donner plusieurs ACM, mais ils ont tous le même poids.

Q: Poids de l'ACM du graphe de l'exemple ?
A: 33.

## Quiz

### Combien d'arêtes a un arbre couvrant de 6 sommets ?
- [ ] 6
- [x] 5
- [ ] 7
> Un arbre à $n$ sommets a $n - 1$ arêtes.

### Dans Kruskal, pourquoi l'arête B-C (10) est-elle ignorée ?
- [ ] Elle est trop lourde
- [x] Elle créerait un cycle
- [ ] Elle n'est pas triée
> B et C sont déjà reliés par A.

### Quel algorithme fait grandir un seul arbre depuis un sommet de départ ?
- [ ] Kruskal
- [x] Prim
- [ ] Dijkstra
> Prim ajoute l'arête la moins chère qui quitte l'arbre courant.

### L'ACM donne-t-il les plus courts chemins depuis A ?
- [ ] Toujours
- [x] Pas forcément
- [ ] Jamais
> L'ACM minimise le poids total, pas la distance depuis un sommet.

## Practice

1. Trouve l'ACM d'un triangle d'arêtes AB = 1, BC = 2 et AC = 3.
   <details><summary>Solution</summary>

   Prendre AB (1) et BC (2). AC (3) fermerait un cycle. Le poids total est 3.

   </details>

2. Un graphe connexe a 10 sommets. Combien d'arêtes faut-il retirer d'une version riche en cycles pour obtenir un arbre couvrant ?
   <details><summary>Solution</summary>

   Retirer des arêtes jusqu'à ce qu'il en reste 9, tant que le graphe reste connexe. S'il a $m$ arêtes, on en retire $m - 9$.

   </details>
