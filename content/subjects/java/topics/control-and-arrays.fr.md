---
id: control-and-arrays
title: Structures de contrôle et tableaux
lang: fr
---

## Learn

Les structures de contrôle interrompent le déroulement d'un programme, qui va sinon tout droit de haut en bas.

### Les décisions

```java
if (i == j) { System.out.println("equal"); }
else if (i > j) { System.out.println("greater"); }
else { System.out.println("smaller"); }
```

`switch` travaille sur les types entiers (`int`, `char`, `short`, `byte`, et les enums). Le `break` est nécessaire, sinon l'exécution continue dans le cas suivant.

```java
switch (i) {
    case 0: System.out.println("Zero"); break;
    case 1: System.out.println("One");  break;
    default: System.out.println("Other");
}
```

### Les boucles

```java
for (int i = 0; i < tab.length; i++) { sum += tab[i]; }
while (cond) { ... }
do { ... } while (cond);   // s'exécute au moins une fois
```

- `break` sort de la boucle. Un `break boucle_2;` étiqueté sort d'une boucle externe nommée.
- `continue` saute le reste de cette itération.

### Les tableaux

Un tableau stocke des éléments du même type. C'est un objet, donc il se crée en trois étapes : déclarer, allouer avec `new`, puis initialiser.

```java
int[] t;                  // déclarer
t = new int[10];          // allouer (que des zéros)
int[] days = {31, 28, 31};   // les trois à la fois
int[][] m = new int[2][4];   // 2 lignes, 4 colonnes
```

- Les indices commencent à 0 et finissent à `t.length - 1`.
- `int tab[10];` ne compile pas. La taille se met dans le `new`.
- Sortir de la plage lève `ArrayIndexOutOfBoundsException`.

### Erreurs fréquentes

- Oublier le `break` dans un `switch`.
- Écrire `i <= t.length` dans une boucle, ce qui va un pas trop loin.

## Learn (beginner)

### Choisir une route

`if` est un embranchement. Si la condition est vraie, tu prends la première route. Sinon, tu prends la route du `else`. On peut enchaîner plusieurs embranchements avec `else if`.

### switch est un menu

`switch` ressemble à un menu avec des plats numérotés. Java saute au numéro qui correspond. Sans `break`, il continue à manger les plats suivants aussi. Termine donc chaque cas par `break`.

### Quelle boucle ?

- `for` : tu sais combien de fois. « Fais ceci 10 fois. »
- `while` : tu t'arrêtes quand quelque chose change. « Continue tant qu'il reste de l'argent. »
- `do ... while` : comme `while`, mais elle s'exécute toujours une fois avant de vérifier.

### Les tableaux sont des casiers numérotés

Un tableau est une rangée de casiers, tous du même genre. Le premier casier porte le numéro 0. Une rangée de 5 casiers va du numéro 0 au numéro 4. `t.length` te dit combien il y en a.

Créer la rangée avec `new int[5]` remplit chaque casier avec 0. La rangée existe, mais c'est toi qui choisis ce qui va dans chaque casier.

### Parcourir un tableau

```java
int[] tab = {2, 5, -1, 4, 3};
float avg = 0;
for (int i = 0; i < tab.length; i++) avg += tab[i];
avg /= tab.length;   // 13 / 5 = 2.6
```

### Erreurs des étudiants

- Commencer à 1 au lieu de 0.
- Utiliser `<=` avec `length`.

### Vérifie-toi

Quelle boucle s'exécute toujours au moins une fois ?

<details><summary>Réponse</summary>

`do ... while`.

</details>

### En une phrase

Utilise `if` pour choisir, les boucles pour répéter, et les tableaux pour garder beaucoup de valeurs, en comptant à partir de 0.

## Key points

- `if / else if / else`, et `switch` avec `break`.
- `for`, `while`, et `do ... while` (s'exécute au moins une fois).
- `break` sort d'une boucle. `continue` passe à l'itération suivante.
- Un tableau est un objet. Crée-le avec `new` ou avec `{ ... }`.
- Les indices vont de 0 à `length - 1`.
- Les tableaux 2D sont des tableaux de tableaux.

## Cards

Q: Que se passe-t-il s'il manque le `break` dans un cas de `switch` ?
A: L'exécution continue dans le cas suivant.

Q: Quelle boucle s'exécute toujours au moins une fois ?
A: `do ... while`.

Q: Premier et dernier indice d'un tableau `t` ?
A: `0` et `t.length - 1`.

Q: Que fait `continue` ?
A: Il saute le reste de l'itération en cours et passe à la suivante.

Q: Que contient `new int[5]` ?
A: Cinq zéros.

Q: Comment sortir d'une boucle imbriquée depuis la boucle interne ?
A: Avec un `break` étiqueté, comme `break outer;`.

Q: Exception pour un mauvais indice ?
A: `ArrayIndexOutOfBoundsException`.

## Quiz

### Qu'affiche ceci ? `for (int i = 1; i <= 10; i++) { if (i == 5) continue; if (i == 8) break; System.out.print(i + " "); }`
- [ ] `1 2 3 4 5 6 7 8`
- [x] `1 2 3 4 6 7`
- [ ] `1 2 3 4`
> 5 est sauté par `continue`. La boucle s'arrête à 8 avant de l'afficher.

### Quelle création de tableau est valide ?
- [ ] `int t[10];`
- [x] `int[] t = new int[10];`
- [ ] `int t = new int(10);`
> La taille est donnée dans le `new`, jamais dans la déclaration.

### Un tableau a 5 éléments. Quel indice est hors limites ?
- [ ] 0
- [ ] 4
- [x] 5
> Les indices valides vont de 0 à 4.

### Quelle est la valeur par défaut de `new boolean[3]` ?
- [ ] `true`
- [x] `false`
- [ ] `null`
> Les tableaux de booléens démarrent remplis de `false`.

## Practice

1. Écris une boucle qui affiche le plus grand élément de `int[] t`.
   <details><summary>Solution</summary>

   ```java
   int max = t[0];
   for (int i = 1; i < t.length; i++)
       if (t[i] > max) max = t[i];
   System.out.println(max);
   ```

   </details>

2. Combien d'itérations fait `int i = 0; do { i += 3; } while (i < 10);` ?
   <details><summary>Solution</summary>

   `i` prend les valeurs 3, 6, 9, 12. Le corps s'exécute 4 fois.

   </details>
