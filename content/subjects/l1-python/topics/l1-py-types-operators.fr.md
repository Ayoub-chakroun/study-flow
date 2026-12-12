---
id: l1-py-types-operators
title: Variables, types et opérateurs
lang: fr
---

## Learn

### Algorithme et programme

Un algorithme est la suite d'étapes qui résout un problème. Un programme est cet algorithme écrit dans un langage que la machine peut exécuter. Python est interprété. Tu peux taper des lignes dans le shell (`>>>`) et voir chaque résultat tout de suite, ou les enregistrer dans un fichier `.py` et l'exécuter.

### Variables

Une variable est un nom qui désigne une valeur. Le nom (identificateur) suit ces règles :

- lettres, chiffres et `_` seulement, et il ne commence pas par un chiffre ;
- la casse compte : `age` et `Age` sont deux variables différentes ;
- ce ne peut pas être un mot-clé comme `if`, `for` ou `True`. `help("keywords")` les affiche.

En Python tout est objet, et `type(x)` donne le type de la valeur. Le typage est dynamique : le même nom peut contenir un `int`, puis un `str`.

```python
x = 5          # int
x = 2.5        # maintenant un float
print(type(x)) # <class 'float'>
```

### Types de base et conversion

| Type | Exemple | Conversion |
| --- | --- | --- |
| int | `7`, `0b101`, `0o17`, `0xFF` | `int("12")`, `int("ff", 16)` |
| float | `3.5`, `2e3` | `float("3.5")` |
| bool | `True`, `False` | `bool(0)` vaut `False` |
| complex | `2+3j` | `complex(2, 3)` |
| str | `"abc"` | `str(12)` |

`bin()`, `oct()` et `hex()` écrivent un entier en base 2, 8 et 16.

### input et print

`input()` renvoie toujours un `str`. Convertis-le avant de calculer :

```python
n = int(input("Donner un entier : "))
print("Le double est", 2 * n)
print(1, 2, 3, sep="-", end="!\n")   # 1-2-3!
```

`print()` renvoie lui-même `None`.

### Opérateurs arithmétiques

De la priorité la plus haute à la plus basse : `**`, puis le signe `-x`, puis `*`, `/`, `//`, `%`, puis `+` et `-`.

- `/` donne toujours un float : `15 / 2` vaut `7.5`.
- `//` est la division entière et `%` le reste : `15 // 2` vaut `7`, `15 % 2` vaut `1`.
- Ils marchent aussi sur les floats : `1.75 // 0.5` vaut `3.0` et `1.75 % 0.5` vaut `0.25`.
- `2**1/2` vaut `1.0`, car `**` passe avant `/`.
- `divmod(15, 2)` donne les deux d'un coup : `(7, 1)`.
- `pow(x, y, z)` calcule `x**y % z`.

Mélange de types : un `int` avec un `float` donne un `float`, et un `complex` l'emporte sur les deux. Le cours dit que les floats sont « contagieux ».

Affectations composées : `x += 1`, `x -= 2`, `x *= 3`, `x /= 2`, `x //= 2`, `x %= 2`, `x **= 2`.

### Le module math et les complexes

```python
import math
r, h = 2, 5
v = math.pi * r**2 * h     # volume d'un cylindre
z = 3 + 4j
print(z.real, z.imag, z.conjugate(), abs(z))   # 3.0 4.0 (3-4j) 5.0
```

Pour les fonctions sur les complexes (racine carrée d'un nombre négatif, par exemple), utilise `import cmath`.

### Attention

- La diapo du cours dit que `2**3` donne `8.0`. En Python cela donne `8`, un entier. Seul un opérande float, comme dans `2.0**3`, donne `8.0`.
- Ne compare pas des nombres avec `is`. Utilise `==`. `is` vérifie si deux noms désignent le même objet, et pour les nombres la réponse dépend de l'interpréteur.

## Learn (beginner)

### Une étiquette sur une boîte

Vois `x = 5` comme l'étiquette x collée sur une boîte qui contient 5. Si tu écris ensuite `x = "bonjour"`, l'étiquette passe sur une autre boîte. Python ne te demande jamais le type : il regarde ce qu'il y a dans la boîte.

### Pourquoi input a besoin de int()

Tout ce que tu tapes au clavier arrive comme du texte. Si tu tapes `12`, Python voit les deux caractères « 1 » et « 2 ». `int("12")` transforme ce texte en nombre 12. Sans lui, `"12" + "3"` donne `"123"`, pas 15.

### Deux divisions

Partage 15 bonbons entre 2 amis. Chacun en a `15 // 2 = 7`, et il en reste `15 % 2 = 1`. Si tu coupes le dernier en deux, chacun a `15 / 2 = 7.5`.

### Vérifie-toi

Qu'affiche `print(2**1/2)` ?

<details><summary>Réponse</summary>

`1.0`. La puissance passe d'abord (`2**1` vaut 2), puis `/` donne un float.

</details>

### Erreurs fréquentes

- Oublier `int()` autour de `input()`.
- Commencer un nom de variable par un chiffre, comme `1x`.
- Écrire `x = = 5`, ou `=` quand tu veux la comparaison `==`.

### En une phrase

Une variable nomme une valeur dont Python trouve seul le type, `input()` donne du texte, et `**` passe avant `* / // %`, puis `+ -`.

## Key points

- Identificateurs : lettres, chiffres, `_`, pas de chiffre au début, pas de mot-clé, sensibles à la casse.
- `input()` renvoie un `str` ; convertis avec `int()` ou `float()`.
- Priorité : `**`, signe, `* / // %`, `+ -`.
- `/` donne un float ; `//` et `%` donnent le quotient et le reste.
- int avec float donne float ; complex l'emporte sur les deux.
- `int("ff", 16)` lit un nombre dans une autre base ; `bin`, `oct`, `hex` l'écrivent.

## Cards

Q: Quel type renvoie `input()` ?
A: Toujours `str`. Convertis avec `int()` ou `float()` pour calculer.

Q: Que valent `15 // 2` et `15 % 2` ?
A: `7` et `1` : le quotient et le reste.

Q: Que donne `2**1/2` ?
A: `1.0`. `**` passe d'abord, puis `/` donne un float.

Q: Que donnent `1.75 // 0.5` et `1.75 % 0.5` ?
A: `3.0` et `0.25`.

Q: Quel est le type de `3 + 2.0` ?
A: `float`. Un float dans l'opération rend le résultat float.

Q: Quels noms sont valides : `2x`, `_x`, `for`, `Age` ?
A: `_x` et `Age`. Un nom ne commence pas par un chiffre et n'est pas un mot-clé.

Q: Que renvoie `divmod(15, 2)` ?
A: Le tuple `(7, 1)` : quotient et reste.

Q: Que donne `int("ff", 16)` ?
A: `255`. Le second argument est la base.

Q: Qu'affiche `print(1, 2, 3, sep="-")` ?
A: `1-2-3`.

Q: Que donne `abs(3+4j)` ?
A: `5.0`, le module du nombre complexe.

## Quiz

### Quel est le type de `x` après `x = input()` si tu tapes 12 ?
- [ ] int
- [x] str
- [ ] float
> `input()` donne toujours du texte.

### Que donne `2**3` en Python ?
- [x] 8
- [ ] 8.0
- [ ] 6
> Deux entiers donnent un entier. Le `8.0` de la diapo demanderait un float comme `2.0**3`.

### Quel opérateur passe en premier dans `a + b * c ** d` ?
- [ ] `+`
- [ ] `*`
- [x] `**`
> La puissance a la priorité la plus haute.

### Que donne `7 / 7` ?
- [ ] 1
- [x] 1.0
- [ ] True
> `/` renvoie toujours un float.

## Practice

1. Demande un rayon et une hauteur, puis affiche le volume du cylindre (π r² h).
   <details><summary>Solution</summary>

   ```python
   import math
   r = float(input("Rayon : "))
   h = float(input("Hauteur : "))
   print("Volume :", math.pi * r**2 * h)
   ```

   </details>

2. Lis deux entiers et affiche leur somme et leur produit (TP 1).
   <details><summary>Solution</summary>

   ```python
   a = int(input("a = "))
   b = int(input("b = "))
   print("Somme :", a + b)
   print("Produit :", a * b)
   ```

   </details>

3. Lis un nombre de secondes et affiche-le en minutes et secondes.
   <details><summary>Solution</summary>

   ```python
   s = int(input("Secondes : "))
   m, r = divmod(s, 60)
   print(m, "min", r, "s")
   ```

   </details>
