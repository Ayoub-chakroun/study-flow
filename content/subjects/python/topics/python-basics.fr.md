---
id: python-basics
title: Bases de Python
lang: fr
---

## Learn

### Pourquoi Python

Python se lit presque comme de l'anglais. On écrit moins de code qu'en Java ou en C. Il sert pour les scripts, le traitement de données, l'IA et les serveurs web. On lance un fichier avec `python file.py`.

### Variables et types

Une variable est créée quand on lui affecte une valeur. Aucun type n'est déclaré. Le type appartient à la valeur.

| Type | Exemple |
| --- | --- |
| int | `7` |
| float | `3.5` |
| str | `"hello"` |
| bool | `True`, `False` |
| NoneType | `None` |

### Opérateurs

- `/` donne toujours un float : `3/2` vaut `1.5`.
- `//` est la division entière et `%` est le reste : `7 // 2` vaut `3` et `7 % 3` vaut `1`.
- `//` arrondit vers le bas : `-7 // 2` vaut `-4`.
- `**` est la puissance : `2 ** 10` vaut `1024`.
- `"ab" * 3` répète le texte : `"ababab"`.

### L'indentation est la syntaxe

Python n'a pas d'accolades. Un bloc, ce sont les lignes indentées sous une ligne qui se termine par deux-points.

```python
age = 20
if age >= 18:
    print("adult")
elif age > 12:
    print("teen")
else:
    print("child")
```

### Les boucles

```python
for i in range(2, 10, 3):   # début, fin (exclue), pas
    print(i)                # 2, 5, 8

n = 3
while n > 0:
    n -= 1
```

`break` sort de la boucle et `continue` passe au tour suivant.

### Valeur de vérité

Les choses vides comptent comme False : `0`, `""`, `[]`, `None`. Une liste non vide comme `[0]` compte comme True.

## Learn (beginner)

### Une étiquette autocollante

En Python, une variable est une étiquette que tu colles sur une valeur. `x = 5` colle l'étiquette x sur 5. Plus tard, `x = "hi"` déplace l'étiquette sur une autre valeur. C'est pour ça qu'on ne déclare jamais de type.

### Les espaces comptent

Dans d'autres langages, les accolades disent à l'ordinateur où un bloc se termine. Python utilise des espaces à la place. Pense à une liste à puces : les lignes indentées appartiennent à la ligne du dessus. Utilise quatre espaces partout.

### Deux sortes de division

`7 / 2` donne `3.5`, la réponse exacte. `7 // 2` donne `3`, seulement la partie entière. `7 % 2` donne `1`, ce qui reste. Imagine partager 7 bonbons entre 2 amis : 3 chacun et 1 qui reste.

### Vérifie-toi

Que donne `"ab" * 3` ?

<details><summary>Réponse</summary>

`"ababab"`. Multiplier un texte le répète.

</details>

### Erreurs fréquentes

- Mélanger tabulations et espaces donne une IndentationError.
- Oublier les deux-points après `if`, `for` ou `while`.
- Utiliser `=` (affectation) là où tu voulais `==` (comparaison).

### En une phrase

Python n'a pas besoin de déclarer les types, utilise l'indentation pour les blocs, et a `/` pour la division exacte et `//` pour la division entière.

## Key points

- Les types appartiennent aux valeurs, pas aux variables.
- `/` est exacte, `//` arrondit vers le bas, `%` est le reste, `**` est la puissance.
- Les blocs se font par indentation après deux-points.
- `range(start, stop, step)` exclut stop.
- Les valeurs vides sont fausses : `0`, `""`, `[]`, `None`.

## Cards

Q: Déclare-t-on le type des variables en Python ?
A: Non. Le type appartient à la valeur, et un nom peut désigner n'importe quelle valeur.

Q: Que donne `7 // 2`, et `-7 // 2` ?
A: `3` et `-4`. La division entière arrondit vers le bas.

Q: Que donne `3 / 2` ?
A: `1.5`. L'opérateur `/` renvoie toujours un float.

Q: Que produit `range(2, 10, 3)` ?
A: 2, 5, 8. La valeur de fin 10 est exclue.

Q: Comment Python marque-t-il un bloc de code ?
A: Par l'indentation après une ligne qui se termine par deux-points.

Q: Que donne `"ab" * 3` ?
A: `"ababab"`.

Q: `[0]` est-il vrai ou faux dans une condition ?
A: Vrai. Seule une liste vide est fausse.

## Quiz

### Que vaut `7 % 3` ?
- [ ] 2
- [x] 1
- [ ] 2,33
> 7 = 2 x 3 + 1, donc le reste est 1.

### Que vaut `-7 // 2` ?
- [ ] -3
- [x] -4
- [ ] -3,5
> La division entière arrondit vers le bas, vers moins l'infini.

### Laquelle est fausse ?
- [x] `""`
- [ ] `[0]`
- [ ] `"0"`
> Seuls les valeurs vides et zéro comptent comme False.

## Practice

1. Affiche les nombres pairs de 0 à 10.
   <details><summary>Solution</summary>

   ```python
   for i in range(0, 11, 2):
       print(i)
   ```

   </details>

2. Écris du code qui dit si un nombre n est positif, négatif ou nul.
   <details><summary>Solution</summary>

   ```python
   if n > 0:
       print("positive")
   elif n < 0:
       print("negative")
   else:
       print("zero")
   ```

   </details>
