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

### Qu'est-ce qu'un arbre ?

Imagine un arbre généalogique ou une arborescence de dossiers. Tout est relié, et il n'y a pas de boucle. Si on pouvait tourner en rond, ce ne serait pas un arbre.

Comme il n'y a pas de boucle, six villes ont besoin d'exactement cinq routes pour être reliées. Une de moins laisserait une ville isolée. Une de plus créerait une boucle.

### Le problème des câbles

Tu dois relier six villages avec les câbles les moins chers. Tu n'as pas besoin de toutes les routes. Il te faut juste assez de routes pour relier tout le monde, au coût total le plus bas. C'est l'arbre couvrant de poids minimum.

### Kruskal : acheter le moins cher d'abord

Trie toutes les routes de la moins chère à la plus chère. Descends la liste. Construis une route si elle relie deux endroits pas encore reliés. Ignore-la si les deux endroits sont déjà reliés, car elle ne ferait qu'une boucle.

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


### Prim : grandir à partir d'un village

Pars d'un village. Regarde toutes les routes qui quittent ton groupe relié. Construis la moins chère. Ton groupe grandit d'un village. Recommence.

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


### Sont-ils d'accord ?

Oui. Les deux donnent un arbre de poids total 33 dans l'exemple. Ils peuvent choisir les arêtes dans un ordre différent, et choisir des arêtes différentes quand deux poids sont égaux. Le total est le même.

### Erreurs des étudiants

- Mal compter les arêtes. Un arbre à $n$ sommets a $n - 1$ arêtes.
- Prendre C-D (11) alors que les routes moins chères relient déjà C et D.

### Vérifie-toi

Combien d'arêtes a un arbre à $n$ sommets ?

<details><summary>Réponse</summary>

$n - 1$.

</details>

### En une phrase

Construis les routes les moins chères qui ne font pas de boucle jusqu'à ce que tout soit relié.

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
