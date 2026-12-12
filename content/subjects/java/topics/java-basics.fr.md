---
id: java-basics
title: Types, opérateurs et conversions
lang: fr
---

## Learn

Java est **fortement typé** : chaque variable et chaque expression a un type connu à la compilation.

### Commentaires et noms

- `// une ligne`, `/* plusieurs lignes */` et `/** documentation */` (lu par `javadoc`).
- Chaque instruction se termine par `;`. Un bloc s'écrit entre `{` et `}`.
- Les noms (identificateurs) commencent par une lettre ou par `_`.

Conventions : `uneVariable` pour les variables et les méthodes, `MaClasse` pour les classes, `LONGUEUR_MAX` pour les constantes.

### Les types primitifs

| Type | Taille | Exemple |
| --- | --- | --- |
| `boolean` | true ou false | `boolean b = true;` |
| `byte` | 8 bits | `byte x = 12;` |
| `short` | 16 bits | `short x = 32;` |
| `int` | 32 bits | `int x = 12;` |
| `long` | 64 bits | `long x = 200L;` |
| `float` | 32 bits | `float f = 23.2F;` |
| `double` | 64 bits | `double d = 23.23;` |
| `char` | 16 bits, Unicode | `char c = 'a';` |

Ajoute `final` pour faire une constante : `final double PI = 3.14159;`.

### Les types référence

Les tableaux et les classes sont des **types référence**. Une variable contient une référence vers un objet, pas l'objet lui-même.

```java
String str1;              // pas encore d'objet
String str2 = null;       // « ne pointe sur rien », explicitement
String pays = new String("France");
```

`String` est une classe, pas un type primitif.

### Les opérateurs

- Unaires : `-`, `++`, `--`. Dans `i = j++`, l'ancienne valeur de `j` est copiée d'abord, puis `j` augmente. Dans `i = ++j`, il augmente d'abord.
- Binaires : `+ - * / %` et les raccourcis `+= -= *= /= %=`.
- Comparaison : `== != < > <= >=`, qui donnent `true` ou `false`.
- Logiques : `!`, `&&`, `||`, `^`.
- Ternaire : `a = (v == 2) ? 1 : 0;`.

La division de deux entiers tronque : `7 / 2` vaut `3`.

### Les conversions

L'ordre des types est `byte < short < int < long < float < double`.

- **Implicite** : monter est automatique. `int i = 'A';` donne 65.
- **Explicite (cast)** : descendre demande un cast et peut perdre des données. `int a = (int) 2.1;` donne 2.

### Erreurs fréquentes

- Écrire `short x = 33000;`, qui dépasse la plage.
- Diviser deux `int` et attendre un résultat décimal.

## Learn (beginner)

### Une variable est une boîte étiquetée

Une variable est une boîte avec un nom et un type. Le type dit ce qui peut aller dedans. Une boîte `int` ne contient que des nombres entiers. Une boîte `double` contient des nombres avec une partie décimale.

### Petite boîte, grande boîte

Imagine des boîtes de taille croissante : `byte`, `short`, `int`, `long`, puis `float`, `double`. Une petite valeur entre dans une boîte plus grande sans aide. C'est la conversion implicite.

Pour mettre une grande valeur dans une boîte plus petite, il faut le dire avec un cast, comme `(int) x`. Tu dis à Java : « je sais que je peux perdre quelque chose ».

### Pourquoi 7 / 2 vaut 3

Si les deux nombres sont entiers, Java fait une division entière et jette le reste. Pour obtenir 3.5, rends un des côtés décimal : `7 / 2.0`.

### i++ ou ++i

Pense à `j++` comme « utilise-le, puis ajoute un ». Pense à `++j` comme « ajoute un, puis utilise-le ».

Avec `j = 5`, `i = j++` donne `i = 5` et `j = 6`. Avec `i = ++j`, les deux valent 6.

### Les objets sont des adresses

Une variable référence contient l'adresse d'un objet, comme une adresse postale sur une carte. Deux cartes peuvent montrer la même adresse. `null` est une carte vierge.

### Erreurs des étudiants

- Comparer des chaînes avec `==`. Utilise plutôt `equals`, comme l'expliquent les leçons suivantes.
- Oublier le suffixe `L` ou `F` sur les grands littéraux ou les littéraux float.

### Vérifie-toi

Que fait `final` sur une variable ?

<details><summary>Réponse</summary>

Il en fait une constante qu'on ne peut pas réaffecter.

</details>

### En une phrase

Choisis le bon type de boîte, souviens-toi de la division entière, et fais un cast quand tu descends.

## Key points

- Huit types primitifs : `boolean`, `byte`, `short`, `int`, `long`, `char`, `float`, `double`.
- Les objets et les tableaux sont des types référence, créés avec `new`.
- `final` crée une constante.
- La division entière tronque.
- L'élargissement est automatique. Le rétrécissement demande un cast.
- `j++` utilise la valeur puis incrémente. `++j` incrémente puis utilise.

## Cards

Q: Taille de `int` et de `long` ?
A: 32 bits et 64 bits.

Q: Que fait `final` sur une variable ?
A: Il en fait une constante qu'on ne peut pas réaffecter.

Q: Résultat de `7 / 2` en Java ?
A: `3`, parce que c'est une division entière.

Q: Résultat de `(int) 2.9` ?
A: `2`. Un cast en `int` tronque la partie décimale.

Q: Ordre des types numériques ?
A: `byte < short < int < long < float < double`.

Q: Différence entre `i = j++` et `i = ++j` ?
A: La post-incrémentation copie d'abord l'ancien `j`. La pré-incrémentation ajoute un d'abord.

Q: Que fait l'opérateur ternaire ?
A: `cond ? x : y` donne `x` si la condition est vraie, sinon `y`.

Q: `String` est-il un type primitif ?
A: Non, c'est une classe.

## Quiz

### Que stocke `int i = 'A';` ?
- [ ] La lettre A
- [x] 65
- [ ] Une erreur
> Un `char` est converti en son numéro Unicode.

### Avec `j = 5`, que valent `i` et `j` après `i = j++;` ?
- [ ] `i = 6`, `j = 6`
- [x] `i = 5`, `j = 6`
- [ ] `i = 5`, `j = 5`
> L'ancienne valeur est copiée dans `i`, puis `j` est incrémenté.

### Quelle ligne demande un cast ?
- [ ] `double d = 3;`
- [x] `int a = 2.5;`
- [ ] `long l = 4;`
> Passer de `double` à `int` est une conversion par rétrécissement.

### Que vaut `9 / 2 * 2.0` ?
- [ ] 9.0
- [x] 8.0
- [ ] 4.5
> `9 / 2` donne d'abord `4`, puis `4 * 2.0` donne `8.0`.

## Practice

1. Qu'affiche `int x = 10; x += 5; x %= 4; System.out.println(x);` ?
   <details><summary>Solution</summary>

   `x` devient 15, puis `15 % 4 = 3`. Il affiche `3`.

   </details>

2. Écris une ligne qui stocke la moyenne des valeurs `int` `a` et `b` sous forme décimale.
   <details><summary>Solution</summary>

   `double avg = (a + b) / 2.0;`

   </details>
