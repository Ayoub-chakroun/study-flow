---
id: sorting
title: Les algorithmes de tri
lang: fr
---

## Learn

Trier, c'est mettre les éléments d'une liste dans l'ordre. On compare les algorithmes par le **nombre de comparaisons** et le **nombre de déplacements**.

### Le tri par insertion

On garde la partie gauche triée. On prend l'élément suivant et on l'**insère** à sa place en décalant vers la droite les éléments plus grands.

```python
def insertion_sort(a):
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
```

Sur `[5, 2, 4, 6, 1, 3]`, la liste évolue ainsi :

- après i = 1 : `[2, 5, 4, 6, 1, 3]`
- après i = 2 : `[2, 4, 5, 6, 1, 3]`
- après i = 4 : `[1, 2, 4, 5, 6, 3]`
- après i = 5 : `[1, 2, 3, 4, 5, 6]`

Il utilise 12 comparaisons.

- Meilleur cas (déjà triée) : **O(n)**.
- Pire cas (ordre inverse) : **O(n^2)**.

### Le tri par sélection

On cherche le **minimum** de la partie non triée et on l'échange vers l'avant. On recommence.

```python
def selection_sort(a):
    for i in range(len(a) - 1):
        m = i
        for j in range(i + 1, len(a)):
            if a[j] < a[m]:
                m = j
        a[i], a[m] = a[m], a[i]
```

Il fait toujours n(n-1)/2 comparaisons (15 pour n = 6), donc il est en **O(n^2) dans tous les cas**, mais avec au plus n - 1 échanges.

### Le tri à bulles

On compare les voisins et on les échange s'ils sont dans le mauvais ordre. Après chaque passage, le plus grand élément est « remonté » à la fin.

Sur `[5, 2, 4, 6, 1, 3]`, la version simple fait 15 comparaisons et 9 échanges. Il est en **O(n^2)**. Il est en **O(n)** dans le meilleur cas si on s'arrête quand un passage ne fait aucun échange.

### Le tri fusion

Diviser pour régner :

1. Couper la liste en deux moitiés.
2. Trier chaque moitié récursivement.
3. **Fusionner** les deux moitiés triées en prenant à chaque fois le plus petit élément de tête.

La fusion de deux listes de taille totale n coûte O(n). Il y a environ log2(n) niveaux de découpage, donc le total est **O(n log n)** dans tous les cas. Il a besoin d'une mémoire supplémentaire de taille n.

### Le tri rapide

1. Choisir un **pivot**.
2. Mettre les éléments plus petits à sa gauche et les plus grands à sa droite (partition).
3. Trier récursivement les deux côtés.

Cas moyen **O(n log n)**. Pire cas **O(n^2)**, par exemple quand le pivot est toujours le plus petit élément (une liste triée avec le premier élément comme pivot). Il trie sur place.

### Récapitulatif

| Algorithme | Meilleur | Pire | Mémoire supplémentaire |
| --- | --- | --- | --- |
| Insertion | O(n) | O(n^2) | O(1) |
| Sélection | O(n^2) | O(n^2) | O(1) |
| Bulles | O(n) avec arrêt anticipé | O(n^2) | O(1) |
| Fusion | O(n log n) | O(n log n) | O(n) |
| Rapide | O(n log n) | O(n^2) | O(log n) de pile |

Tout tri fondé uniquement sur des comparaisons a besoin d'au moins environ n log n comparaisons dans le pire cas.

<visual name="sort-steps"></visual>

## Learn (beginner)

### Trier les cartes dans sa main

Le **tri par insertion** est la façon dont la plupart des gens trient des cartes à jouer. Tu prends une carte à la fois et tu la glisses à la bonne place parmi les cartes que tu tiens déjà.

Le **tri par sélection**, c'est comme choisir un capitaine d'équipe encore et encore. Tu parcours toute la file pour trouver la personne la plus petite, tu la mets en premier, puis tu parcours le reste pour la suivante.

Le **tri à bulles**, c'est une file de personnes qui échangent leur place avec leur voisin quand le plus grand est devant. Après chaque passage le long de la file, le plus grand arrive au bout.

### Le tri fusion est une fermeture éclair

Coupe le paquet en deux, trie chaque petit paquet, puis **referme-les** ensemble comme une fermeture éclair. Fusionner deux paquets triés est facile : prends toujours la plus petite carte du dessus. Couper en deux encore et encore ne fait qu'environ log n niveaux, c'est pourquoi c'est rapide.

### Le tri rapide est un jeu de soirée

Choisis une personne comme pivot. Tous les plus petits vont à gauche, tous les plus grands vont à droite. Puis recommence sur les deux groupes. Si tu choisis toujours la plus petite personne comme pivot, le groupe de gauche est toujours vide et le travail ne diminue pas : c'est le mauvais cas.

### Vérifie-toi

Combien de comparaisons fait le tri par sélection ?

<details><summary>Réponse</summary>

Toujours n(n-1)/2, donc O(n^2).

</details>

### En une phrase

Les tris simples coûtent n au carré, et le tri fusion et le tri rapide sont rapides parce qu'ils coupent le problème en deux.

## Key points

- Insertion : O(n) au mieux, O(n^2) au pire. Bon pour des données presque triées.
- Sélection : toujours O(n^2), peu d'échanges.
- Bulles : O(n^2), au mieux O(n) avec arrêt anticipé.
- Fusion : toujours O(n log n), a besoin de O(n) de mémoire supplémentaire.
- Rapide : O(n log n) en moyenne, O(n^2) au pire, sur place.

## Cards

Q: Meilleur cas du tri par insertion ?
A: O(n), quand la liste est déjà triée.

Q: Combien de comparaisons fait le tri par sélection ?
A: Toujours n(n-1)/2, donc O(n^2).

Q: Pire cas du tri à bulles ?
A: O(n^2).

Q: Quelles sont les deux étapes du tri fusion ?
A: Couper et trier chaque moitié récursivement, puis fusionner les deux moitiés triées.

Q: Complexité du tri fusion ?
A: O(n log n) dans tous les cas, avec O(n) de mémoire supplémentaire.

Q: Complexité du tri rapide ?
A: O(n log n) en moyenne et O(n^2) dans le pire cas.

Q: Quand le tri rapide est-il dans son pire cas ?
A: Quand le pivot est toujours le plus petit ou le plus grand élément, par exemple une liste triée avec le premier élément comme pivot.

Q: Quel tri simple est le meilleur sur une liste presque triée ?
A: Le tri par insertion.

## Quiz

### Quel tri est en O(n log n) dans le pire cas ?
- [ ] Le tri rapide
- [x] Le tri fusion
- [ ] Le tri par insertion
> Le tri rapide peut atteindre O(n^2).

### Le tri par insertion sur une liste déjà triée prend...
- [x] O(n)
- [ ] O(n^2)
- [ ] O(log n)
> Chaque élément est comparé une fois à son voisin de gauche et reste en place.

### Combien de comparaisons fait le tri par sélection pour n = 6 ?
- [ ] 6
- [ ] 12
- [x] 15
> 6 * 5 / 2 = 15.

## Practice

1. Applique le tri par sélection à `[5, 2, 4, 6, 1, 3]` et donne la liste après chaque échange.
   <details><summary>Solution</summary>

   On échange 5 avec le minimum 1 : `[1, 2, 4, 6, 5, 3]`. Le minimum suivant est 2, déjà en place : `[1, 2, 4, 6, 5, 3]`. Le minimum suivant est 3, échangé avec 4 : `[1, 2, 3, 6, 5, 4]`. Le minimum suivant est 4, échangé avec 6 : `[1, 2, 3, 4, 5, 6]`. Les deux dernières étapes ne changent rien. 15 comparaisons au total.

   </details>
