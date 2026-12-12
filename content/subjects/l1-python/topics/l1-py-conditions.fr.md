---
id: l1-py-conditions
title: Comparaisons, logique et conditions
lang: fr
---

## Learn

### Opérateurs de comparaison

`==`, `!=`, `<`, `<=`, `>`, `>=` donnent un `bool`. Les comparaisons s'enchaînent : `a <= b != c` veut dire `a <= b and b != c`, et `0 < x < 10` se lit comme en maths.

Les chaînes se comparent lettre par lettre avec leur code (`ord`). `ord('a')` vaut 97 et `ord('A')` vaut 65, donc `'abc' < 'ABC'` vaut `False`.

Les complexes n'ont pas d'ordre : `(1+2j) >= (2+1j)` lève une `TypeError`. Seuls `==` et `!=` marchent sur eux.

`is` et `is not` vérifient si deux noms désignent le même objet. Utilise-les avec `None` (`x is None`), pas pour comparer des nombres.

### Opérateurs logiques

Priorité : `not`, puis `and`, puis `or`.

```python
print(True or True and False)   # True : and passe d'abord
print(not 0 or 0)               # True
```

### None et valeurs de vérité

`None` est la seule valeur du type `NoneType`. Elle veut dire « rien ». Les méthodes qui modifient une liste sur place, comme `list.sort()` ou `list.append()`, renvoient `None`, tout comme `print()`.

`bool(x)` vaut `False` pour `0`, `0.0`, `0j`, `""`, `[]`, `()`, `{}`, `set()` et `None`. Tout le reste vaut `True`.

### if, elif, else

```python
moy = float(input("Moyenne : "))
if moy >= 16:
    print("Très bien")
elif moy >= 14:
    print("Bien")
elif moy >= 12:
    print("Assez bien")
elif moy >= 10:
    print("Passable")
else:
    print("Ajourné")
```

Le bloc sous chaque ligne qui finit par `:` est indenté. Python teste les conditions de haut en bas et n'exécute que la première vraie.

### match / case

`match` compare une valeur à plusieurs motifs. `|` veut dire « ou », et `_` attrape tout le reste.

```python
c = input("Initiale de la saison : ")
match c:
    case "a" | "A":
        print("Automne")
    case "h" | "H":
        print("Hiver")
    case "p" | "P":
        print("Printemps")
    case "e" | "E":
        print("Été")
    case _:
        print("Pas de saison")
```

### Équation du second degré (TP 1)

Pour a x² + b x + c = 0 avec a ≠ 0, calcule Δ = b² − 4ac.

- Δ > 0 : deux racines réelles (−b ± √Δ) / 2a.
- Δ = 0 : une racine double −b / 2a.
- Δ < 0 : pas de racine réelle, mais deux racines complexes (−b ± i√−Δ) / 2a. `cmath.sqrt(delta)` les donne directement.

## Learn (beginner)

### Un carrefour

Un `if` est un carrefour : si le panneau dit oui, va à gauche, sinon va à droite. `elif` ajoute d'autres routes. Python prend la première route dont le panneau dit oui et ignore les autres.

### and, or, not dans la vie

« Je sors s'il fait beau **et** si je suis libre » : les deux doivent être vrais. « Je prends un parapluie s'il pleut **ou** s'il risque de pleuvoir » : un seul suffit. `not` inverse la réponse.

### Pourquoi 'abc' < 'ABC' vaut False

Chaque caractère a un numéro. Les majuscules viennent d'abord (A vaut 65), les minuscules après (a vaut 97). Python compare les premières lettres : 97 < 65 est faux, donc la réponse est `False`.

### Vérifie-toi

Que donne `True or True and False` ?

<details><summary>Réponse</summary>

`True`. `and` passe d'abord (`True and False` vaut `False`), puis `True or False` vaut `True`.

</details>

### Erreurs fréquentes

- Écrire `=` au lieu de `==` dans une condition.
- Oublier le `:` après `if`, `elif`, `else` ou `case`.
- Écrire `x == 1 or 2`. C'est toujours vrai ; écris `x == 1 or x == 2`.

### En une phrase

Une condition donne un bool, `not` passe avant `and` qui passe avant `or`, et Python n'exécute que la première branche vraie d'un `if` ou d'un `match`.

## Key points

- Les comparaisons s'enchaînent : `a <= b != c` vaut `a <= b and b != c`.
- Les chaînes se comparent par code de caractère ; les majuscules sont plus petites que les minuscules.
- Les complexes ne s'ordonnent pas (TypeError).
- Priorité : `not`, `and`, `or`.
- `None` est faux, tout comme zéro et les conteneurs vides.
- `match` utilise `|` pour plusieurs valeurs et `_` pour le cas par défaut.

## Cards

Q: Que donne `'abc' < 'ABC'`, et pourquoi ?
A: `False`. `ord('a')` vaut 97 et `ord('A')` vaut 65.

Q: Que veut dire `a <= b != c` ?
A: `a <= b and b != c`.

Q: Que se passe-t-il avec `(1+2j) >= (2+1j)` ?
A: Une `TypeError`. Les complexes n'ont pas d'ordre.

Q: Dans quel ordre passent `not`, `and`, `or` ?
A: `not` d'abord, puis `and`, puis `or`.

Q: Que renvoie `[3, 1, 2].sort()` ?
A: `None`. Elle trie la liste sur place.

Q: Cite quatre valeurs fausses.
A: `0`, `""`, `[]` et `None` (aussi `0.0`, `()`, `{}`, `set()`).

Q: Dans `match`, que veulent dire `|` et `_` ?
A: `|` réunit plusieurs motifs (« ou ») ; `_` attrape tout le reste.

Q: Qu'est-ce que Δ et que veut dire Δ < 0 pour a x² + b x + c = 0 ?
A: Δ = b² − 4ac. Si Δ < 0 il n'y a pas de racine réelle, seulement deux racines complexes.

## Quiz

### Que donne `not 0 or 0` ?
- [x] True
- [ ] False
- [ ] 0
> `not 0` vaut `True`, et `True or 0` vaut `True`.

### Quel test est correct pour vérifier None ?
- [ ] `x == "None"`
- [x] `x is None`
- [ ] `x = None`
> `None` est un objet unique, donc `is` est le test habituel.

### Qu'affiche le programme des saisons pour c = "k" ?
- [ ] Automne
- [ ] Une erreur
- [x] Pas de saison
> Aucun cas ne correspond, donc `_` s'exécute.

## Practice

1. Lis un entier et dis s'il est pair ou impair (TP 1).
   <details><summary>Solution</summary>

   ```python
   n = int(input("n = "))
   if n % 2 == 0:
       print("pair")
   else:
       print("impair")
   ```

   </details>

2. Écris une petite calculette : lis deux nombres et un opérateur (+, -, *, /) et affiche le résultat. Refuse la division par zéro (TP 1).
   <details><summary>Solution</summary>

   ```python
   a = float(input("a = "))
   b = float(input("b = "))
   op = input("Opérateur : ")
   match op:
       case "+":
           print(a + b)
       case "-":
           print(a - b)
       case "*":
           print(a * b)
       case "/":
           if b == 0:
               print("Division par zéro impossible")
           else:
               print(a / b)
       case _:
           print("Opérateur inconnu")
   ```

   </details>

3. Résous a x² + b x + c = 0 dans R, puis dans C (TP 1).
   <details><summary>Solution</summary>

   ```python
   import math
   a = float(input("a = "))
   b = float(input("b = "))
   c = float(input("c = "))
   d = b**2 - 4*a*c
   if d > 0:
       print((-b - math.sqrt(d)) / (2*a), (-b + math.sqrt(d)) / (2*a))
   elif d == 0:
       print(-b / (2*a))
   else:
       r = math.sqrt(-d) / (2*a)
       print(complex(-b / (2*a), -r), complex(-b / (2*a), r))
   ```

   </details>
