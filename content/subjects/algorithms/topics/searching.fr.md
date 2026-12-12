---
id: searching
title: La recherche, séquentielle et dichotomique
lang: fr
---

## Learn

### La recherche séquentielle

Pour trouver une valeur x dans une liste, on vérifie les éléments un par un depuis le début. Si x est dans la liste, on s'arrête quand on le trouve. Sinon, on vérifie les n éléments.

```python
def linear_search(a, x):
    for i in range(len(a)):
        if a[i] == x:
            return i
    return -1
```

- Meilleur cas : x est le premier élément, 1 comparaison, **O(1)**.
- Pire cas : x est le dernier ou absent, n comparaisons, **O(n)**.

### La recherche dichotomique

Si la liste est **triée**, on peut faire beaucoup mieux. On compare x à l'élément du **milieu** :

- s'ils sont égaux, on l'a trouvé ;
- si x est plus petit, on ne garde que la moitié gauche ;
- si x est plus grand, on ne garde que la moitié droite.

Chaque étape coupe la zone de recherche **en deux**.

```python
def binary_search(a, x):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == x:
            return mid
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
```

**Exemple.** Chercher 23 dans `[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]`.

| Étape | lo | hi | mid | a[mid] | Décision |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 9 | 4 | 16 | 23 > 16, aller à droite |
| 2 | 5 | 9 | 7 | 56 | 23 < 56, aller à gauche |
| 3 | 5 | 6 | 5 | 23 | trouvé à l'indice 5 |

### Pourquoi c'est rapide

Après k étapes, la zone contient environ n / 2^k éléments. On s'arrête quand elle atteint 1, donc k vaut environ **log2(n)**. Le pire cas est **O(log n)**.

Pour un million d'éléments, la recherche séquentielle demande jusqu'à 1 000 000 comparaisons, alors que la recherche dichotomique en demande au plus **20**. Pour 1 024 éléments, c'est au plus 11.

Le prix à payer : la liste doit d'abord être **triée**. Trier coûte plus qu'une recherche séquentielle, donc la recherche dichotomique est rentable quand on cherche plusieurs fois.

## Learn (beginner)

### L'astuce du dictionnaire

Pour chercher un mot dans un dictionnaire papier, tu ne lis pas depuis la première page. Tu ouvres au milieu. Si ton mot vient plus loin dans l'alphabet, tu ignores la première moitié. Tu recommences sur le reste. C'est la recherche dichotomique.

### Le jeu de devinette

Pense à un nombre de 1 à 100. Si je propose 50 et que tu dis « plus grand », j'ai éliminé la moitié des nombres en une seule question. En environ 7 questions, je le trouve toujours.

### Pourquoi triée ?

L'astuce ne marche que si la liste est dans l'ordre. Dans une liste mélangée, « plus grand » ne me dit rien sur l'endroit où se trouve le mot.

### Vérifie-toi

De quoi la recherche dichotomique a-t-elle besoin ?

<details><summary>Réponse</summary>

D'une liste triée.

</details>

### En une phrase

La recherche séquentielle vérifie tout, la recherche dichotomique divise le problème par deux à chaque fois mais a besoin d'une liste triée.

## Key points

- Recherche séquentielle : O(n) dans le pire cas, marche sur n'importe quelle liste.
- Recherche dichotomique : O(log n) dans le pire cas, a besoin d'une liste triée.
- Chaque étape dichotomique divise la zone de recherche par deux.
- 1 million d'éléments demandent au plus 20 comparaisons en dichotomie.

## Cards

Q: Pire cas de la recherche séquentielle ?
A: O(n) : tous les éléments sont vérifiés.

Q: De quoi la recherche dichotomique a-t-elle besoin ?
A: D'une liste triée.

Q: Pire cas de la recherche dichotomique ?
A: O(log n).

Q: Comment la recherche dichotomique avance-t-elle à chaque étape ?
A: Elle compare avec l'élément du milieu et ne garde que la moitié gauche ou droite.

Q: Environ combien de comparaisons pour une recherche dichotomique sur 1 000 000 éléments ?
A: Au plus 20 (log2 d'un million vaut environ 20).

Q: Meilleur cas de la recherche dichotomique ?
A: O(1) : l'élément du milieu est celui qu'on cherche.

Q: De quoi la recherche dichotomique a-t-elle besoin avant de pouvoir fonctionner ?
A: D'une liste triée.

Q: Comment la recherche dichotomique trouve-t-elle un élément ?
A: Elle compare avec l'élément du milieu et jette la moitié qui ne peut pas contenir la cible, puis recommence.

Q: Complexité de la recherche séquentielle, pire cas ?
A: O(n). Elle peut devoir regarder chaque élément.

Q: Environ combien d'étapes faut-il à la recherche dichotomique pour 1 000 000 éléments triés ?
A: Environ 20, car log2(1 000 000) vaut environ 20.

## Quiz

### Une recherche dichotomique sur 1 024 éléments triés demande au plus environ...
- [ ] 1 024 comparaisons
- [ ] 512 comparaisons
- [x] 11 comparaisons
> log2(1 024) = 10, plus une vérification finale.

### Sur quelle liste peut-on utiliser la recherche dichotomique ?
- [ ] N'importe quelle liste
- [x] Une liste triée
- [ ] Seulement une liste de nombres distincts
> C'est l'ordre qui permet d'éliminer la moitié.

### La recherche séquentielle sur n éléments a une complexité dans le pire cas de...
- [ ] O(1)
- [ ] O(log n)
- [x] O(n)
> Dans le pire cas, l'élément est le dernier ou absent, donc les n éléments sont vérifiés.

### La recherche dichotomique regarde l'élément du milieu et trouve qu'il est plus petit que la cible. Ensuite ?
- [ ] Chercher dans la moitié gauche
- [x] Chercher dans la moitié droite
- [ ] Recommencer depuis le début
> Tout ce qui est à gauche du milieu est encore plus petit, donc ne peut pas contenir la cible.

### Environ combien de comparaisons pour 1 000 000 éléments triés ?
- [ ] 1 000 000
- [ ] 1 000
- [x] Environ 20
> log2(1 000 000) vaut environ 20.

## Practice

1. Déroule la recherche dichotomique de 8 dans `[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]`.
   <details><summary>Solution</summary>

   Étape 1 : lo = 0, hi = 9, mid = 4, a[4] = 16. Comme 8 < 16, hi = 3. Étape 2 : lo = 0, hi = 3, mid = 1, a[1] = 5. Comme 8 > 5, lo = 2. Étape 3 : lo = 2, hi = 3, mid = 2, a[2] = 8. Trouvé à l'indice 2 après 3 étapes.

   </details>
