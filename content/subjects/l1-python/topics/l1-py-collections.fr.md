---
id: l1-py-collections
title: Les collections (list, tuple, set, dict)
lang: fr
---

## Learn

### Les quatre collections en un coup d'œil

| | list | tuple | set | dict |
| --- | --- | --- | --- | --- |
| Syntaxe | `[1, 2]` | `(1, 2)` | `{1, 2}` | `{"a": 1}` |
| Ordonnée | oui | oui | non | oui (depuis Python 3.7) |
| Modifiable | oui | non | oui | oui |
| Doublons | oui | oui | non | clés non, valeurs oui |
| Indexation | `l[0]` | `t[0]` | non | par clé : `d["a"]` |

### Listes

```python
l = [10, 20, 30, 40]
l[0], l[-1]      # 10, 40
l[1:3]           # [20, 30], fin exclue
l.append(50)     # ajoute un élément à la fin
l.extend([6, 7]) # ajoute chaque élément d'une autre liste
l.insert(1, 15)  # insère 15 à l'indice 1
l.remove(20)     # enlève le premier 20 (erreur s'il est absent)
x = l.pop()      # enlève et renvoie le dernier élément
del l[0]         # supprime par indice
l.sort(reverse=True)
l.reverse()
30 in l          # True ou False
l.clear()        # vide la liste
```

Copie : `l2 = l` ne copie **pas**, les deux noms désignent la même liste. Utilise `l.copy()`, `list(l)` ou `l[:]`. `l1 + l2` construit une nouvelle liste.

Déballage : `a, b, c = [1, 2, 3]`.

`zip` associe deux listes, et une compréhension construit une liste en une ligne :

```python
noms = ["Ali", "Sana"]
notes = [12, 15]
res = [f"{n}: {m}" for n, m in zip(noms, notes)]
```

### Tuples

Un tuple est une liste qu'on ne peut pas modifier. Un tuple à un élément a besoin d'une virgule : `(5,)` est un tuple, `(5)` est juste l'entier 5.

```python
t = (1, 2, 2, 3)
t.count(2)       # 2
t.index(3)       # 3
t + (4,)         # (1, 2, 2, 3, 4)
t * 2            # répète le tuple
a, b, c, d = t   # déballage
list(t)          # pour le modifier, convertis-le en liste
```

### Ensembles

Un ensemble n'a ni ordre ni doublons. `{}` est un **dict** vide ; écris `set()` pour un ensemble vide.

```python
s = {1, 2, 2, 3}     # {1, 2, 3}
s.add(4)
s.update([5, 6])
s.discard(10)        # pas d'erreur s'il est absent
s.remove(1)          # KeyError s'il est absent
s.pop()              # enlève un élément quelconque
a, b = {1, 2, 3}, {2, 3, 4}
a | b                # union {1, 2, 3, 4}
a & b                # intersection {2, 3}
a - b                # différence {1}
```

### Dictionnaires

Un dict associe des clés à des valeurs. Les clés sont uniques.

```python
d = {"nom": "Ali", "age": 20}
d["age"]           # 20
d["ville"] = "Monastir"   # ajoute une clé
for k, v in d.items():
    print(k, v)
```

## Learn (beginner)

### Quatre boîtes

- Une **liste** est une liste de courses : dans l'ordre, tu peux barrer ou ajouter, et « lait » peut apparaître deux fois.
- Un **tuple** est une date de naissance (jour, mois, année) : dans l'ordre, mais tu ne la changes jamais.
- Un **ensemble** est l'ensemble des pays visités : pas d'ordre, et chacun compte une fois.
- Un **dict** est un annuaire : tu cherches un nom (clé) pour trouver un numéro (valeur).

### Le piège de la copie

`l2 = l` donne un deuxième nom à la même liste. Modifie `l2` et `l` change aussi. Pour avoir une vraie deuxième liste, écris `l2 = l.copy()`.

### Vérifie-toi

Que vaut `type({})` ?

<details><summary>Réponse</summary>

`dict`. Un ensemble vide s'écrit `set()`.

</details>

### Erreurs fréquentes

- Écrire `(5)` pour un tuple à un élément : c'est l'entier 5.
- Utiliser `remove` sur un ensemble quand l'élément peut manquer : utilise `discard`.
- Attendre de `l.sort()` la liste triée : elle renvoie `None`.

### En une phrase

Les listes sont ordonnées et modifiables, les tuples ordonnés et figés, les ensembles sans ordre ni doublons, et les dicts associent des clés uniques à des valeurs.

## Key points

- list : ordonnée, modifiable, doublons permis.
- tuple : ordonné, non modifiable ; `(5,)` a besoin de la virgule.
- set : sans ordre, sans doublons ; `set()` pour un ensemble vide ; `|`, `&`, `-`.
- dict : clé vers valeur, clés uniques, ordonné depuis 3.7.
- `append` ajoute un élément, `extend` en ajoute plusieurs.
- `discard` n'échoue jamais ; `remove` échoue si l'élément manque.

## Cards

Q: Quelles collections sont modifiables ?
A: list, set et dict. Le tuple ne l'est pas.

Q: Comment écrire un tuple à un élément ?
A: `(5,)`. La virgule en fait un tuple.

Q: Qu'est-ce que `{}` ?
A: Un dict vide. Un ensemble vide s'écrit `set()`.

Q: Différence entre `append` et `extend` ?
A: `append` ajoute un élément ; `extend` ajoute chaque élément d'une autre séquence.

Q: Différence entre `discard` et `remove` sur un ensemble ?
A: `discard` ne fait rien si l'élément est absent ; `remove` lève une erreur.

Q: `{1, 2, 3} & {2, 3, 4}` ?
A: `{2, 3}`, l'intersection.

Q: `{1, 2, 3} - {2, 3, 4}` ?
A: `{1}`, la différence.

Q: Est-ce que `l2 = l` copie la liste ?
A: Non. Les deux noms désignent la même liste. Utilise `l.copy()` ou `list(l)`.

Q: Que fait `l.pop()` ?
A: Elle enlève le dernier élément et le renvoie.

## Quiz

### Quelle collection supprime les doublons toute seule ?
- [ ] list
- [ ] tuple
- [x] set
> Un ensemble garde chaque valeur une seule fois.

### Que vaut `type((5))` ?
- [x] int
- [ ] tuple
- [ ] list
> Sans virgule, les parenthèses servent juste à grouper.

### Que donne `[1, 2] + [3]` ?
- [x] `[1, 2, 3]`
- [ ] `[4, 2]`
- [ ] Une erreur
> `+` réunit deux listes dans une nouvelle.

## Practice

1. Lis 5 nombres dans une liste, puis affiche la liste triée du plus grand au plus petit et sa somme.
   <details><summary>Solution</summary>

   ```python
   l = []
   for i in range(5):
       l.append(int(input()))
   l.sort(reverse=True)
   print(l, sum(l))
   ```

   </details>

2. Avec deux listes de matières, affiche les matières communes, puis celles qui sont seulement dans la première.
   <details><summary>Solution</summary>

   ```python
   a = ["python", "algo", "maths"]
   b = ["maths", "python", "réseaux"]
   print(set(a) & set(b))
   print(set(a) - set(b))
   ```

   </details>

3. Compte combien de fois chaque lettre apparaît dans un mot, avec un dict.
   <details><summary>Solution</summary>

   ```python
   mot = input("Mot : ")
   d = {}
   for c in mot:
       if c in d:
           d[c] += 1
       else:
           d[c] = 1
   print(d)
   ```

   </details>
