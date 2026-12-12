---
id: python-collections-functions
title: Listes, dictionnaires et fonctions en Python
lang: fr
---

## Learn

### Les listes

Une liste est une collection ordonnée et modifiable : `x = [3, 1, 2]`. On utilise `append`, `x[0]`, `len(x)` et les tranches `x[1:3]`. Une tranche avec un pas de -1 inverse : `"hello"[::-1]` vaut `"olleh"`.

Une liste en compréhension construit une liste en une ligne :

```python
[n * n for n in range(5) if n % 2 == 0]   # [0, 4, 16]
```

### Copies et références

`y = x` ne copie pas. Les deux noms désignent la même liste.

```python
x = [3, 1, 2]
y = x
y.append(9)
print(x)      # [3, 1, 2, 9]
z = x[:]      # une vraie copie (superficielle)
z.append(5)   # x n'est pas modifié
```

### Tuples et dictionnaires

Un tuple est une liste figée : `t = (1, 2)`. On peut le dépaqueter : `a, b = t`. Un dictionnaire stocke des paires clé et valeur : `d = {"a": 1}`. Utilise `d.get("b", "none")` pour éviter une KeyError quand la clé manque.

### Les fonctions

```python
def f(a, b=2, *args, **kw):
    return a, b, args, kw

f(1)                # (1, 2, (), {})
f(1, 3, 4, k=5)     # (1, 3, (4,), {'k': 5})
```

`b=2` est une valeur par défaut, `*args` rassemble les valeurs positionnelles en plus et `**kw` rassemble les valeurs nommées en plus.

### Le piège de l'argument par défaut

Une liste par défaut est créée **une seule fois**, quand la fonction est définie, puis elle est partagée.

```python
def g(l=[]):
    l.append(1)
    return l

g()   # [1]
g()   # [1, 1]  (encore la même liste)
```

La forme sûre est `def g(l=None):` puis `if l is None: l = []`.

## Learn (beginner)

### Une liste de courses

Une liste est une liste de courses : ordonnée, et tu peux ajouter ou rayer des articles. Un dictionnaire est un annuaire : tu cherches un nom (la clé) pour obtenir un numéro (la valeur). Un tuple est un ticket imprimé : tu ne peux pas le changer.

### Deux noms, une seule liste

`y = x`, c'est comme donner à un ami un double de la clé de ton appartement. Les deux clés ouvrent la même porte, donc un changement fait par l'un est vu par l'autre. Pour avoir un appartement séparé, tu copies : `x[:]`.

### Une fonction est une recette

`def` écrit une recette une fois. Ensuite tu l'appelles avec des ingrédients différents. `return` rend le résultat. Une valeur par défaut est un ingrédient utilisé quand tu n'en donnes pas.

### Vérifie-toi

Après `a = [1, 2]`, `b = a`, `b.append(3)`, que vaut `a` ?

<details><summary>Réponse</summary>

`[1, 2, 3]`. Les noms a et b désignent la même liste.

</details>

### Erreurs fréquentes

- Croire que `y = x` copie une liste.
- Utiliser `d["b"]` sur une clé absente et obtenir une KeyError. Utilise `d.get("b")`.
- Utiliser une liste comme argument par défaut.

### En une phrase

Les listes changent, les tuples non, les dictionnaires cherchent par clé, l'affectation partage au lieu de copier, et une liste par défaut est partagée entre les appels.

## Key points

- `y = x` partage la liste. `x[:]` fait une copie superficielle.
- `d.get(key, default)` ne lève jamais de KeyError.
- Tranches : `x[start:stop:step]`, et `[::-1]` inverse.
- `*args` récupère les valeurs positionnelles en plus, `**kw` les valeurs nommées en plus.
- N'utilise jamais un argument par défaut modifiable. Utilise `None`.

## Cards

Q: Que fait `y = x` pour une liste ?
A: y désigne la même liste. Rien n'est copié.

Q: Comment faire une copie superficielle d'une liste ?
A: `x[:]` ou `x.copy()`.

Q: Que donne `[n*n for n in range(5) if n%2==0]` ?
A: `[0, 4, 16]`.

Q: Pourquoi utiliser `d.get("k", "none")` ?
A: Il renvoie la valeur par défaut au lieu de lever une KeyError quand la clé manque.

Q: Que récupèrent `*args` et `**kw` ?
A: `*args` récupère les valeurs positionnelles en plus sous forme de tuple, `**kw` récupère les valeurs nommées en plus sous forme de dictionnaire.

Q: Pourquoi `def g(l=[])` est-il dangereux ?
A: La liste par défaut est créée une fois et partagée par tous les appels, donc elle ne cesse de grandir.

Q: Que donne `"hello"[::-1]` ?
A: `"olleh"`.

## Quiz

### Après `x = [3,1,2]`, `y = x`, `y.append(9)`, que vaut x ?
- [ ] [3, 1, 2]
- [x] [3, 1, 2, 9]
- [ ] Une erreur
> x et y sont la même liste.

### Que renvoie `d.get("b", "none")` quand b n'est pas une clé ?
- [ ] Une KeyError
- [x] "none"
- [ ] None
> Le deuxième argument est la valeur par défaut.

### Que renvoient deux appels de `g()` pour `def g(l=[]): l.append(1); return l` ?
- [ ] [1] puis [1]
- [x] [1] puis [1, 1]
- [ ] [1, 1] puis [1, 1]
> La liste par défaut est partagée. Le premier résultat est montré tel qu'il était à ce moment-là, et la même liste grandit.

## Practice

1. Écris une fonction qui renvoie la somme des carrés d'une liste.
   <details><summary>Solution</summary>

   ```python
   def sum_squares(xs):
       return sum(x * x for x in xs)

   sum_squares([1, 2, 3])   # 14
   ```

   </details>

2. Compte combien de fois chaque mot apparaît dans une liste de mots.
   <details><summary>Solution</summary>

   ```python
   def count(words):
       d = {}
       for w in words:
           d[w] = d.get(w, 0) + 1
       return d

   count(["a", "b", "a"])   # {'a': 2, 'b': 1}
   ```

   </details>
