---
id: control-and-arrays
title: Structures de contrôle et tableaux
lang: fr
---

## Learn

Un programme exécute ses instructions de haut en bas. Les **structures de contrôle** changent cela : elles choisissent entre plusieurs chemins, ou répètent un bloc. Les **tableaux** rangent plusieurs valeurs du même type sous un seul nom. Ensemble, ils résolvent la plupart des exercices du TP 2.

Le cours range les structures de contrôle en quatre familles :

| Famille | Mots clés |
| --- | --- |
| Décision | `if ... else`, `switch ... case` |
| Boucle | `for`, `while`, `do ... while` |
| Branchement | `break`, `continue`, `return`, étiquettes |
| Exceptions | `try ... catch ... finally`, `throw` (une leçon suivante) |

### Décider avec if

```java
if (i == j) {
    System.out.println("i est égal à j");
} else if (i > j) {
    System.out.println("i est supérieur à j");
} else {
    System.out.println("i est inférieur à j");
}
```

Java teste les conditions dans l'ordre et n'exécute que le premier bloc dont la condition est vraie. La condition doit être un `boolean` : `if (x = 5)` ne compile pas, contrairement au C.

Les accolades sont facultatives pour une seule instruction, mais alors seule cette ligne appartient au `if`. Garde les accolades, et le code dit ce qu'il veut dire.

### Décider avec switch

`switch` compare une valeur à une liste de constantes.

```java
switch (i) {
    case 0:
        System.out.println("Zero");
        break;
    case 1:
        System.out.println("Un");
        break;
    default:
        System.out.println("Autre");
}
```

Chaque `break` termine le `switch`. Sans lui, l'exécution **continue** dans le cas suivant et l'exécute aussi. Avec `i = 0` et sans `break` après le cas 0, ce code affiche « Zero » puis « Un ».

La valeur testée peut être un `byte`, `short`, `char`, `int`, une énumération, ou un `String` (depuis Java 7). Les transparents citent aussi `boolean` et `long`, mais le compilateur refuse les deux. Utilise `if` pour ceux-là.

### Les boucles

```java
for (int i = 0; i < tab.length; i++) { ... }   // nombre de tours connu
while (condition) { ... }                      // peut tourner 0 fois
do { ... } while (condition);                  // tourne au moins une fois
```

Une boucle `for` exécute le départ (`int i = 0`) une fois. Ensuite elle répète le test, le corps et le pas (`i++`) jusqu'à ce que le test soit faux.

```mermaid
flowchart TD
  A["départ : int i = 0"] --> B{"test : i < tab.length ?"}
  B -- oui --> C[corps]
  C --> D["pas : i++"]
  D --> B
  B -- non --> E[après la boucle]
```

<p class="caption">Le test passe avant chaque tour. S'il est faux dès le départ, le corps ne tourne jamais.</p>

`do ... while` place le test après le corps, donc le corps tourne au moins une fois. Utilise-le quand il faut agir avant de pouvoir vérifier, par exemple lire une saisie jusqu'à ce qu'elle soit valide.

### break, continue et les étiquettes

- `break` quitte la boucle tout de suite.
- `continue` saute la fin de ce tour et passe au suivant.

```java
int x = 0;
while (x < 10) {
    x++;
    if (x == 5) continue;
    System.out.print(x + " ");
}
// affiche 1 2 3 4 6 7 8 9 10
```

Dans des boucles imbriquées, un `break` simple ne quitte que la boucle interne. Place une **étiquette** devant la boucle externe pour la quitter de l'intérieur : `break outer;` sort des deux, et `continue outer;` passe au tour suivant de la boucle externe.

<details><summary>Vérifie-toi : avec i = 0, qu'affiche un switch dont le cas 0 affiche « Zero » sans break, et le cas 1 affiche « Un » puis break ?</summary>

`Zero Un`. Le cas 0 correspond, et sans `break` l'exécution tombe dans le cas 1, qui affiche « Un » puis s'arrête.

</details>

### Les tableaux : déclarer, allouer, remplir

Un tableau range des éléments d'un même type, côte à côte. En Java, un tableau est un **objet**, donc il se construit en trois étapes.

```java
int[] t;                 // 1. déclarer : t peut pointer vers un tableau d'int
t = new int[5];          // 2. allouer : 5 cases, toutes à 0
t[0] = 10;               // 3. remplir, un élément à la fois

int[] jours = {31, 28, 31, 30};             // les trois étapes d'un coup
String[] noms = {"lundi", "mardi"};
```

- Les indices vont de 0 à `t.length - 1`. `length` est un champ, donc sans parenthèses : `t.length`, pas `t.length()`.
- `new` remplit le tableau de valeurs par défaut : `0` pour les nombres, `false` pour `boolean`, et `null` pour les objets comme `String`.
- `int tab[10];` ne compile pas. La taille se met après `new`, jamais dans la déclaration.
- Lire hors des limites arrête le programme avec une `ArrayIndexOutOfBoundsException`.

Pour visiter chaque élément, utilise un compteur, ou la boucle **for-each** quand l'indice ne sert pas :

```java
int somme = 0;
for (int valeur : t) {   // valeur prend chaque élément tour à tour
    somme += valeur;
}
```

### Les tableaux sont des références

La variable contient une flèche vers le tableau, pas le tableau lui-même. Copier la variable copie la flèche, donc les deux noms atteignent les mêmes cases.

```java
int[] a = {1, 2, 3};
int[] b = a;     // b pointe vers le même tableau
b[0] = 9;
System.out.println(a[0]);   // 9
```

Pour une vraie copie, utilise `a.clone()` ou copie élément par élément. Pour la même raison, `a == b` teste si deux variables pointent vers le même tableau, pas si les contenus sont égaux.

### Les tableaux à deux dimensions

`new int[2][4]` construit un tableau de 2 lignes, où chaque ligne est un tableau de 4 `int`. Donc `m.length` vaut 2 (les lignes) et `m[0].length` vaut 4 (les colonnes).

```java
int[][] m = new int[2][4];
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[i].length; j++) {
        m[i][j] = i + j;
    }
}
```

Les lignes peuvent même avoir des longueurs différentes : `{{1}, {2, 3}, {4, 5, 6}}` est un triangle valide.

<details><summary>Vérifie-toi : après int[] b = a; b[1] = 0; que vaut a[1] ?</summary>

`0`. `a` et `b` pointent vers le même tableau, donc un changement par un nom se voit par l'autre.

</details>

### Exemple résolu : fusionner deux tableaux triés

TP 2, exercice 5 : un tableau contient les 10 premiers nombres pairs, un autre les 10 premiers impairs. Construis un tableau des 20 nombres dans l'ordre croissant.

1. **Préparer.** Crée un tableau résultat de taille 20, et un indice par tableau d'entrée : `ie` pour les pairs, `io` pour les impairs. Les deux partent de 0.
2. **Prendre le plus petit.** À chaque étape, compare `impairs[io]` et `pairs[ie]`. Copie le plus petit dans le résultat et avance cet indice.
3. **Gérer la fin.** Quand un tableau est épuisé, prends la suite dans l'autre. Le test `ie >= pairs.length` couvre ce cas.

```java
int[] pairs   = {2, 4, 6, 8, 10, 12, 14, 16, 18, 20};
int[] impairs = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19};
int[] res = new int[20];
int ie = 0, io = 0;
for (int k = 0; k < res.length; k++) {
    if (io < impairs.length && (ie >= pairs.length || impairs[io] < pairs[ie])) {
        res[k] = impairs[io++];
    } else {
        res[k] = pairs[ie++];
    }
}
// res = 1, 2, 3, ..., 20
```

`impairs[io++]` lit l'élément d'abord, puis avance l'indice : c'est la post-incrémentation de la leçon précédente. Fusionner n'a jamais besoin de trier, puisque les deux entrées sont déjà dans l'ordre.

### Erreurs fréquentes

- **Pas de `break` dans un cas de `switch`.** L'exécution tombe dans le cas suivant.
- **`i <= t.length` dans une boucle.** Le dernier indice valide est `t.length - 1`, donc on va un cran trop loin.
- **Tester l'élément avant l'indice.** Les transparents cherchent avec `while ((tab[i] != 0) && (i < tab.length))`. S'il n'y a aucun zéro, `tab[i]` dépasse la fin. Teste `i < tab.length` d'abord, car `&&` s'arrête au premier faux.
- **`int tab[10];`.** La taille se met dans le `new`.
- **Croire que `b = a` copie un tableau.** Cela copie la référence. Utilise `clone()`.
- **`t.length()` pour un tableau.** Les tableaux utilisent le champ `length`. `length()` est pour `String`.

### En une phrase

`if` et `switch` choisissent, `for`, `while` et `do ... while` répètent, et un tableau est un objet de taille fixe dont les indices vont de 0 à `length - 1`.

## Key points

- `if / else if / else`, et `switch` avec `break`.
- `for`, `while`, et `do ... while` (s'exécute au moins une fois).
- `break` sort d'une boucle. `continue` passe à l'itération suivante.
- Un tableau est un objet. Crée-le avec `new` ou avec `{ ... }`.
- Les indices vont de 0 à `length - 1`.
- Les tableaux 2D sont des tableaux de tableaux.
- Une variable tableau est une référence : `b = a` partage le tableau, `a.clone()` le copie.
- `switch` accepte `byte`, `short`, `char`, `int`, les énumérations et `String`, pas `long` ni `boolean`.
- Dans `a && b`, `b` n'est pas évalué quand `a` est faux, donc teste l'indice d'abord.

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

Q: Valeurs par défaut d'un nouveau tableau ?
A: `0` pour les nombres, `false` pour `boolean`, `null` pour les objets.

Q: Après `int[] b = a; b[0] = 9;`, que vaut `a[0]` ?
A: `9`. Les deux variables pointent vers le même tableau.

Q: Comment copier un tableau `a` dans un nouveau tableau ?
A: `int[] b = a.clone();`, ou en copiant élément par élément.

Q: Pour `int[][] m = new int[2][4]`, que valent `m.length` et `m[0].length` ?
A: 2 (les lignes) et 4 (les colonnes).

Q: Écris une boucle for-each sur `int[] t`.
A: `for (int v : t) { ... }`

Q: Un `switch` peut-il tester un `String` ?
A: Oui, depuis Java 7. Il ne peut pas tester un `long` ni un `boolean`.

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

### `int[] a = {1, 2, 3}; int[] b = a; b[2] = 0;` Que vaut `a[2]` ?
- [ ] 3
- [x] 0
- [ ] Une erreur de compilation
> `b = a` copie la référence, donc les deux noms atteignent le même tableau.

### Quel en-tête de boucle peut planter sur un tableau sans zéro ?
- [ ] `while (i < t.length && t[i] != 0)`
- [x] `while (t[i] != 0 && i < t.length)`
- [ ] `for (int v : t)`
> L'élément est lu avant que l'indice soit vérifié.

### Quelle valeur un `switch` ne peut-il pas tester ?
- [ ] Un `String`
- [ ] Un `char`
- [x] Un `long`
> `switch` accepte `byte`, `short`, `char`, `int`, les énumérations et `String`.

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

3. (TP 2) Pour `int[] t = {5, -2, 8, -1, 3}`, compte les éléments strictement négatifs et trouve le plus grand, en une seule boucle.
   <details><summary>Solution</summary>

   ```java
   int neg = 0;
   int max = t[0];
   for (int v : t) {
       if (v < 0) neg++;
       if (v > max) max = v;
   }
   System.out.println(neg + " " + max);   // 2 8
   ```

   Démarre `max` à `t[0]`, pas à 0. Avec uniquement des nombres négatifs, 0 serait une mauvaise réponse.

   </details>

4. (TP 2) Écris une méthode statique `pgcd(int a, int b)` avec l'algorithme d'Euclide : `pgcd(a, b) = pgcd(b, a % b)`, et `pgcd(a, 0) = a`. Écris-la avec une boucle, puis de façon récursive.
   <details><summary>Solution</summary>

   ```java
   static int pgcd(int a, int b) {
       a = Math.abs(a);
       b = Math.abs(b);
       while (b != 0) {
           int r = a % b;
           a = b;
           b = r;
       }
       return a;
   }

   static int pgcdRec(int a, int b) {
       return b == 0 ? a : pgcdRec(b, a % b);
   }
   ```

   Pour 48 et 18 : (48, 18), (18, 12), (12, 6), (6, 0), donc la réponse est 6.

   </details>

5. Qu'affiche ce code ?

   ```java
   outer:
   for (int p = 0; p < 3; p++) {
       for (int q = 0; q < 3; q++) {
           if (q == 2) continue outer;
           if (p == 2) break outer;
           System.out.print(p + "" + q + " ");
       }
   }
   ```

   <details><summary>Solution</summary>

   `00 01 10 11`. Chaque ligne s'arrête à `q == 2` et passe au `p` suivant. Quand `p` vaut 2, le premier test avec `q == 0` sort des deux boucles.

   </details>
