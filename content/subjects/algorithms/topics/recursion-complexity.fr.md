---
id: recursion-complexity
title: La récursivité et sa complexité
lang: fr
---

## Learn

### La récursivité

Une fonction est **récursive** quand elle s'appelle elle-même sur un problème plus petit. Il lui faut :

1. un **cas de base** qui arrête la récursivité ;
2. un **cas récursif** qui se rapproche du cas de base.

```python
def factorial(n):
    if n == 0:          # cas de base
        return 1
    return n * factorial(n - 1)   # problème plus petit
```

Sans cas de base, les appels ne s'arrêtent jamais (débordement de pile).

### Compter le coût avec une relation de récurrence

Soit T(n) le temps pour une entrée de taille n. On écrit T(n) comme une équation qui utilise T sur des tailles plus petites.

| Algorithme | Récurrence | Solution |
| --- | --- | --- |
| factorielle, somme d'une liste élément par élément | T(n) = T(n-1) + 1 | **O(n)** |
| recherche dichotomique | T(n) = T(n/2) + 1 | **O(log n)** |
| tri fusion | T(n) = 2 T(n/2) + n | **O(n log n)** |
| tours de Hanoï, Fibonacci naïf | T(n) = 2 T(n-1) + 1 | **O(2^n)** |
| tri rapide, pire cas | T(n) = T(n-1) + n | **O(n^2)** |

### Comment les résoudre

**Dérouler.** Pour T(n) = T(n-1) + 1 : T(n) = T(n-2) + 2 = ... = T(0) + n, donc c'est O(n). Pour T(n) = T(n-1) + n : T(n) = n + (n-1) + ... + 1 = n(n+1)/2, donc c'est O(n^2).

**Diviser par deux.** Pour T(n) = T(n/2) + 1, on divise par deux jusqu'à 1, ce qui prend log2(n) étapes, chacune coûtant 1 : O(log n).

**Arbre des appels.** Pour T(n) = 2T(n/2) + n, chaque niveau de l'arbre des appels coûte n au total (les tailles s'additionnent pour donner n), et il y a log2(n) niveaux : O(n log n).

### Le théorème maître (forme simple)

Pour T(n) = a T(n/b) + n^d :

- si d > log_b(a) : T(n) = O(n^d) ;
- si d = log_b(a) : T(n) = O(n^d log n) ;
- si d < log_b(a) : T(n) = O(n^(log_b a)).

Pour le tri fusion a = 2, b = 2, d = 1, et log_2(2) = 1 = d, donc O(n log n). Pour la recherche dichotomique a = 1, b = 2, d = 0 et log_2(1) = 0 = d, donc O(log n).

### Exemple : Fibonacci

```python
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)
```

Chaque appel fait deux appels, donc les appels forment un arbre dont la taille grandit à peu près comme 2^n : T(n) = T(n-1) + T(n-2) + 1, ce qui est **exponentiel**. La version avec une boucle, qui garde les deux dernières valeurs, est en O(n). Mémoriser les résultats déjà calculés (mémoïsation) règle aussi le problème.

## Learn (beginner)

### Les poupées russes

Une fonction récursive, c'est comme ouvrir des poupées russes. Tu en ouvres une, et à l'intérieur se trouve une poupée plus petite avec le même problème. Tu t'arrêtes à la toute petite poupée, le **cas de base**. Puis tu les refermes une par une.

### Compter le travail

- Une unité de travail, puis un problème **plus petit d'un** : tu fais n unités, donc O(n).
- Chaque étape **divise par deux** le problème : il te faut log n étapes.
- Chaque étape crée **deux** problèmes de taille n - 1 : les poupées doublent à chaque niveau, et ça explose comme 2^n.

### Vérifie-toi

Résous T(n) = T(n-1) + 1.

<details><summary>Réponse</summary>

O(n).

</details>

### En une phrase

Une récurrence compte le travail d'une fonction récursive. Diviser par deux donne log n et retirer un donne n. Deux moitiés avec une fusion linéaire donnent n log n.

## Key points

- Une fonction récursive a besoin d'un cas de base et d'un problème plus petit.
- T(n) = T(n-1) + 1 donne O(n). T(n) = T(n/2) + 1 donne O(log n).
- T(n) = 2T(n/2) + n donne O(n log n).
- T(n) = 2T(n-1) + 1 ou Fibonacci naïf donne O(2^n).

## Cards

Q: De quelles deux parties une fonction récursive a-t-elle besoin ?
A: D'un cas de base et d'un cas récursif sur un problème plus petit.

Q: Résous T(n) = T(n-1) + 1.
A: O(n).

Q: Résous T(n) = T(n/2) + 1.
A: O(log n).

Q: Résous T(n) = 2T(n/2) + n.
A: O(n log n).

Q: Résous T(n) = T(n-1) + n.
A: O(n^2).

Q: Pourquoi Fibonacci naïf est-il lent ?
A: Il recalcule les mêmes valeurs encore et encore, ce qui donne environ 2^n appels.

Q: Théorème maître pour T(n) = aT(n/b) + n^d quand d = log_b(a) ?
A: T(n) = O(n^d log n).

Q: Quelles sont les deux parties dont toute fonction récursive a besoin ?
A: Un cas de base qui arrête la récursivité et un cas récursif qui s'appelle sur un problème plus petit.

Q: Quelle récurrence décrit le tri fusion ?
A: T(n) = 2T(n/2) + n, ce qui donne O(n log n).

Q: Quelle récurrence décrit la recherche dichotomique ?
A: T(n) = T(n/2) + 1, ce qui donne O(log n).

Q: Pourquoi un Fibonacci récursif naïf est-il lent ?
A: Il recalcule les mêmes valeurs de nombreuses fois, et le nombre d'appels croît de façon exponentielle (environ O(2^n)).

## Quiz

### T(n) = 2T(n/2) + n a une complexité...
- [ ] O(n)
- [x] O(n log n)
- [ ] O(n^2)
> C'est la récurrence du tri fusion.

### Que se passe-t-il si une fonction récursive n'a pas de cas de base ?
- [ ] Elle renvoie 0
- [x] Elle ne s'arrête jamais (débordement de pile)
- [ ] Elle est plus rapide
> Les appels s'empilent sans fin.

### T(n) = T(n/2) + 1 a une complexité...
- [ ] O(n)
- [x] O(log n)
- [ ] O(n log n)
> Le problème est divisé par deux à chaque fois et chaque étape fait un travail constant, comme la recherche dichotomique.

### Pourquoi le Fibonacci récursif naïf est-il lent ?
- [ ] Il utilise trop de variables
- [x] Il recalcule les mêmes valeurs encore et encore
- [ ] La récursivité est toujours lente
> fib(n) appelle fib(n-1) et fib(n-2), et ces appels se recouvrent énormément.

### À quoi sert un cas de base ?
- [x] À arrêter la récursivité
- [ ] À doubler l'entrée
- [ ] À démarrer la récursivité
> Sans lui, les appels ne finissent jamais.

## Practice

1. Donne la complexité de `def f(n): if n <= 1: return 1; return f(n // 2) + f(n // 2)`.
   <details><summary>Solution</summary>

   Deux appels de taille n/2 et un travail constant : T(n) = 2T(n/2) + 1. Avec le théorème maître, a = 2, b = 2, d = 0 et log_2(2) = 1 est plus grand que d, donc T(n) = O(n^1) = **O(n)**.

   </details>
