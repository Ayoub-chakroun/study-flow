---
id: l1-py-loops
title: Les boucles (for, while)
lang: fr
---

## Learn

### range

`range(BI, BS, pas)` produit les entiers de BI jusqu'à BS, **BS exclue**, avec le pas `pas`.

| Appel | Valeurs |
| --- | --- |
| `range(5)` | 0 1 2 3 4 |
| `range(2, 6)` | 2 3 4 5 |
| `range(1, 10, 3)` | 1 4 7 |
| `range(5, 0, -1)` | 5 4 3 2 1 |

### for

`for` exécute un bloc une fois pour chaque valeur d'une séquence. Utilise-le quand tu connais le nombre de tours.

```python
n = int(input("n = "))
f = 1
for i in range(2, n + 1):
    f *= i
print(n, "! =", f)
```

### while

`while` répète tant qu'une condition est vraie. Utilise-le quand tu ne connais pas le nombre de tours à l'avance. Quelque chose dans le bloc doit changer la condition, sinon la boucle ne s'arrête jamais.

```python
# PGCD par Euclide : 38 et 64 donnent 2
a, b = 38, 64
while b != 0:
    a, b = b, a % b
print(a)
```

Le cours calcule aussi le PGCD par différences : tant que `a != b`, remplace le plus grand par la différence. Pour 27 et 15 cela donne 3.

### break, continue, pass

- `break` quitte la boucle tout de suite. Dans des boucles imbriquées il ne quitte que la boucle **interne**.
- `continue` saute la fin de ce tour et passe au suivant.
- `pass` ne fait rien. Il remplit un bloc qui ne doit pas être vide.

### Contrôler une saisie avec while True

```python
while True:
    n = int(input("Entier positif : "))
    if n > 0:
        break
```

La boucle redemande jusqu'à ce que la valeur soit correcte.

### Transformer un for en while

```python
for i in range(1, 6):        # équivaut à
    print(i)

i = 1
while i < 6:
    print(i)
    i += 1
```

### Travailler sur les chiffres

`n % 10` donne le dernier chiffre et `n // 10` l'enlève. La plupart des exercices sur les chiffres du TP 2 utilisent cette boucle :

```python
n = 14276
s = 0
while n > 0:
    d = n % 10
    if d % 2 == 0:
        s += d
    n //= 10
print(s)   # 2 + 6 + 4 = 12
```

### Suites

Pour Un = 2·Un−1 + 1,5, garde une variable et mets-la à jour à chaque tour. Pour Un = 2·Un−1 + 3·Un−2, garde les deux valeurs précédentes et décale-les : `u0, u1 = u1, 2*u1 + 3*u0`.

## Learn (beginner)

### for compte, while attend

Un `for` ressemble à monter un escalier dont on connaît le nombre de marches. Un `while` ressemble à frapper à une porte jusqu'à ce qu'on ouvre : tu ne sais pas combien de coups il faudra.

### La borne de fin n'est pas incluse

`range(1, 5)` s'arrête avant 5 : 1, 2, 3, 4. Pour aller jusqu'à n, écris `range(1, n + 1)`.

### Éplucher un nombre

Prends 4586. `4586 % 10` vaut 6, le dernier chiffre. `4586 // 10` vaut 458, le nombre sans lui. Recommence jusqu'à ce qu'il ne reste rien : tu as vu chaque chiffre une fois, et compter les tours donne le nombre de chiffres (4).

### Vérifie-toi

Que produit `range(10, 0, -3)` ?

<details><summary>Réponse</summary>

10, 7, 4, 1. Il descend de 3 et s'arrête avant 0.

</details>

### Erreurs fréquentes

- Oublier de modifier la variable dans un `while`, qui boucle alors sans fin.
- Écrire `range(1, n)` quand tu veux inclure n.
- Croire que `break` dans la boucle interne arrête aussi la boucle externe.

### En une phrase

`for` parcourt une séquence connue comme `range(BI, BS, pas)`, `while` répète tant qu'une condition tient, et `break` ne quitte que sa propre boucle.

## Key points

- `range(BI, BS, pas)` exclut BS ; le pas peut être négatif.
- `for` pour un nombre de tours connu, `while` pour un nombre inconnu.
- `break` quitte la boucle la plus interne, `continue` passe au tour suivant, `pass` ne fait rien.
- `while True` avec `break` contrôle une saisie.
- `n % 10` est le dernier chiffre, `n // 10` l'enlève.

## Cards

Q: Que produit `range(1, 10, 3)` ?
A: 1, 4, 7.

Q: Dans deux boucles imbriquées, que fait `break` dans la boucle interne ?
A: Il quitte seulement la boucle interne. La boucle externe continue.

Q: Quelle différence entre `continue` et `pass` ?
A: `continue` passe au tour suivant ; `pass` ne fait rien et le bloc continue.

Q: Comment obtenir et enlever le dernier chiffre de n ?
A: `n % 10` le donne, `n // 10` l'enlève.

Q: Quel est le PGCD de 38 et 64 ?
A: 2.

Q: Que donne Sn = 1³ + 2³ + … + n³ pour n = 4 ?
A: 100 (et 3025 pour n = 10).

Q: Quelle est la façon habituelle de redemander une saisie jusqu'à ce qu'elle soit valide ?
A: `while True:` avec un `break` quand la valeur est correcte.

Q: Miroir de 123 ?
A: 321, construit avec `m = m * 10 + n % 10` puis `n //= 10`.

## Quiz

### Combien de fois tourne `for i in range(3, 9, 2)` ?
- [ ] 2
- [x] 3
- [ ] 4
> 3, 5, 7. Neuf est exclu.

### Quelle boucle convient pour « lire des nombres jusqu'à ce que l'utilisateur tape 0 » ?
- [ ] for avec range
- [x] while
- [ ] match
> Le nombre de tours n'est pas connu à l'avance.

### Deux boucles `for` imbriquées sur `range(3)` ; la boucle interne fait `break` quand `j == 1`, sinon affiche `i, j`. Qu'est-ce qui s'affiche ?
- [ ] Seulement `0 0`
- [x] `0 0`, `1 0`, `2 0`
- [ ] Rien
> `break` quitte la boucle interne, donc la boucle externe tourne quand même trois fois.

## Practice

1. Lis des nombres jusqu'à 0 et affiche leur somme, leur nombre et leur moyenne. L'entrée 5 3 2 10 0 donne 20, 4 et 5.0 (TP 2).
   <details><summary>Solution</summary>

   ```python
   s = 0
   k = 0
   x = int(input())
   while x != 0:
       s += x
       k += 1
       x = int(input())
   if k > 0:
       print(s, k, s / k)
   ```

   </details>

2. Affiche la somme des factorielles des chiffres de n. Pour 27 : 2! + 7! = 5042 (TP 2).
   <details><summary>Solution</summary>

   ```python
   n = int(input("n = "))
   s = 0
   while n > 0:
       d = n % 10
       f = 1
       for i in range(2, d + 1):
           f *= i
       s += f
       n //= 10
   print(s)
   ```

   </details>

3. Jeu de devinette : l'ordinateur choisit un nombre entre 1 et 100 avec `random.randint`, et le joueur propose jusqu'à trouver, avec les indices « plus grand » ou « plus petit ».
   <details><summary>Solution</summary>

   ```python
   import random
   secret = random.randint(1, 100)
   essais = 0
   while True:
       g = int(input("Ton nombre : "))
       essais += 1
       if g < secret:
           print("plus grand")
       elif g > secret:
           print("plus petit")
       else:
           print("Bravo en", essais, "essais")
           break
   ```

   </details>
