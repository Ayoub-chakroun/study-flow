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

<figure class="fig">
<svg viewBox="0 0 340 444" role="img" aria-label="Comment tourne une boucle for">
<rect class="f-box" x="70" y="2" width="200" height="66.25" rx="10"/>
<text class="f-s" x="170" y="27.6">départ</text>
<text class="f-c" x="170" y="52.1">int i = 0</text>
<path class="f-line" d="M170,70.25 L170.0,87.2"/>
<polygon class="f-head" points="170.0,95.2 164.0,84.2 176.0,84.2"/>
<path class="f-a" d="M170,96.25 L292,138.25 L170,180.25 L48,138.25 Z"/>
<text class="f-xs" x="170" y="123.8">test</text>
<text class="f-c" x="170" y="147.5">i &lt; tab.length ?</text>
<path class="f-line" d="M170,181.25 L170.0,201.2"/>
<polygon class="f-head" points="170.0,209.2 164.0,198.2 176.0,198.2"/>
<text class="f-xs f-b f-l" x="180" y="198.8">oui</text>
<rect class="f-box" x="70" y="210.25" width="200" height="67.5" rx="10"/>
<text class="f-b" x="170" y="237.8">corps</text>
<text class="f-s" x="170" y="261.9">le code à répéter</text>
<path class="f-line" d="M170,279.75 L170.0,294.8"/>
<polygon class="f-head" points="170.0,302.8 164.0,291.8 176.0,291.8"/>
<rect class="f-box" x="70" y="303.75" width="200" height="66.25" rx="10"/>
<text class="f-s" x="170" y="329.4">pas</text>
<text class="f-c" x="170" y="353.9">i++</text>
<path class="f-line" d="M70,336.875 L22,336.875 L22,138.25 L39.0,138.2"/>
<polygon class="f-head" points="47.0,138.2 36.0,144.2 36.0,132.2"/>
<path class="f-line" d="M292,138.25 L320,138.25 L320,418 L279.0,418.0"/>
<polygon class="f-head" points="271.0,418.0 282.0,412.0 282.0,424.0"/>
<text class="f-xs f-b f-l" x="298" y="130.8">non</text>
<rect class="f-g" x="70" y="396" width="200" height="44" rx="10"/>
<text x="170" y="423.6">après la boucle</text>
</svg>
</figure>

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
- Les crochets peuvent suivre le type ou le nom : `int[] t` et `int t[]` sont identiques. Les diapos ajoutent un piège : `int[] x, y[];` déclare `x` comme `int[]` et `y` comme `int[][]`. Avec `x = new int[5]; y = new int[3][2];`, les longueurs valent 5, 3 et 2 pour `y[0]`.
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

## Learn (beginner)

Cette version part de zéro. Elle montre comment un programme fait des choix, comment il répète un travail, et comment il garde beaucoup de valeurs au même endroit. Suis chaque exemple au crayon : c'est exactement ce que demandent les questions d'examen.

### Ce que tu sauras faire

À la fin de cette leçon, tu sauras :

1. écrire un choix avec `if`, `else` et `switch` ;
2. écrire une boucle avec `for`, `while` et `do ... while` ;
3. suivre une boucle, tour par tour, et dire ce qu'elle affiche ;
4. créer un tableau, le remplir, et le parcourir sans dépasser la fin ;
5. expliquer pourquoi `int[] b = a;` ne copie pas un tableau.

### Étape 1 : changer l'ordre normal

Normalement, Java exécute les lignes de haut en bas, chacune une fois. Souvent ça ne suffit pas :

- parfois une ligne doit s'exécuter **seulement si** quelque chose est vrai (un choix) ;
- parfois un bloc doit s'exécuter **plusieurs fois** (une boucle).

Les outils qui font ça s'appellent des **structures de contrôle**. Le cours les range en quatre sortes :

| Sorte | Mots | Sert à |
| --- | --- | --- |
| Décision | `if ... else`, `switch` | choisir un chemin |
| Boucle | `for`, `while`, `do ... while` | répéter un bloc |
| Saut | `break`, `continue`, `return` | sortir ou sauter |
| Exceptions | `try`, `catch`, `throw` | gérer les erreurs (une leçon plus loin) |

### Étape 2 : choisir avec if et else

`if` veut dire « si ». La condition va entre parenthèses, et doit valoir `true` ou `false`.

```java
int note = 14;
if (note >= 10) {
    System.out.println("Admis");
} else {
    System.out.println("Ajourné");
}
```

Ligne par ligne :

1. `if (note >= 10)` demande : `note` vaut-elle au moins 10 ? Ici 14 >= 10 vaut `true`.
2. Comme c'est vrai, Java exécute le premier bloc et affiche `Admis`.
3. `else` veut dire « sinon ». Son bloc s'exécute seulement quand la condition est fausse. Ici il est sauté.

Avec plus de deux cas, enchaîne-les avec `else if`. Java les teste dans l'ordre et exécute **seulement le premier** qui est vrai :

```java
if (i == j) {
    System.out.println("i equals j");
} else if (i > j) {
    System.out.println("i is greater than j");
} else {
    System.out.println("i is smaller than j");
}
```

Deux règles :

- Compare avec `==` (deux signes). `if (x = 5)` est refusé, parce que `x = 5` range 5 dans `x`, il ne pose pas de question.
- Garde toujours les accolades `{ }`. Sans elles, seule la ligne suivante appartient au `if`.

<details><summary>Essaie : avec i = 3 et j = 8, qu'affiche la chaîne ci-dessus ?</summary>

`i is smaller than j`. `i == j` est faux, `i > j` est faux, donc le dernier `else` s'exécute.

</details>

### Étape 3 : choisir avec switch

`switch` compare une valeur à une liste de valeurs fixes, comme un menu.

```java
switch (i) {
    case 0:
        System.out.println("Zero");
        break;
    case 1:
        System.out.println("One");
        break;
    default:
        System.out.println("Other");
}
```

Comment ça marche :

1. Java regarde la valeur de `i`.
2. Il saute au `case` qui a cette valeur. Avec `i = 1`, il saute à `case 1:` et affiche `One`.
3. `break` veut dire « sors du switch maintenant ».
4. `default` sert quand aucun cas ne correspond. Avec `i = 7`, il affiche `Other`.

**Le grand piège : oublier `break`.** Sans lui, Java ne s'arrête pas. Il continue dans le cas suivant et l'exécute aussi. On dit qu'il **tombe** dans le cas suivant.

```java
switch (i) {
    case 0:
        System.out.println("Zero");   // pas de break ici
    case 1:
        System.out.println("Un");
        break;
}
```

Avec `i = 0`, il affiche `Zero` puis `Un`.

La valeur testée peut être un `int`, `short`, `byte`, `char`, ou un `String`. Elle ne peut pas être un `double`, un `boolean` ou un `long` : utilise `if` pour eux. (Les transparents du cours citent `boolean` et `long`, mais le compilateur les refuse.)

<details><summary>Essaie : dans le code sans break, qu'affiche i = 1 ?</summary>

Seulement `Un`. Java saute directement à `case 1`, affiche `Un`, puis rencontre `break` et sort.

</details>

### Étape 4 : répéter avec for

Une **boucle** répète un bloc. Utilise `for` quand tu sais combien de fois.

```java
for (int i = 1; i <= 3; i++) {
    System.out.println("Pass " + i);
}
```

Les parenthèses ont trois parties, séparées par `;` :

| Partie | Ici | Quand elle s'exécute |
| --- | --- | --- |
| départ | `int i = 1` | une fois, avant tout |
| test | `i <= 3` | avant chaque tour ; si faux, la boucle s'arrête |
| pas | `i++` | après chaque tour |

**Suivons-la** à la main :

| Tour | `i` au début | Test `i <= 3` | Affiche | `i` après `i++` |
| --- | --- | --- | --- | --- |
| 1 | 1 | vrai | `Pass 1` | 2 |
| 2 | 2 | vrai | `Pass 2` | 3 |
| 3 | 3 | vrai | `Pass 3` | 4 |
| fin | 4 | faux | (rien) | |

L'affichage est `Pass 1`, `Pass 2`, `Pass 3`, chacun sur sa ligne.

<details><summary>Essaie : combien de fois tourne for (int i = 0; i < 5; i++), et quelles valeurs prend i ?</summary>

5 fois, avec `i` égal à 0, 1, 2, 3 et 4. Quand `i` atteint 5, le test `i < 5` est faux.

</details>

### Étape 5 : répéter avec while et do ... while

Utilise `while` quand tu ne sais pas à l'avance combien de fois. Il répète **tant que** la condition est vraie.

```java
int n = 4521;
int somme = 0;
while (n > 0) {
    somme = somme + n % 10;   // ajoute le dernier chiffre
    n = n / 10;               // enlève le dernier chiffre
}
System.out.println(somme);    // 12
```

Suivi (c'est le TP 2, exercice 2 : la somme des chiffres) :

| Tour | `n` avant | `n % 10` | `somme` après | `n` après |
| --- | --- | --- | --- | --- |
| 1 | 4521 | 1 | 1 | 452 |
| 2 | 452 | 2 | 3 | 45 |
| 3 | 45 | 5 | 8 | 4 |
| 4 | 4 | 4 | 12 | 0 |
| fin | 0 | `n > 0` est faux | | |

`while` teste **avant** le bloc. Si le test est faux tout de suite, le bloc s'exécute zéro fois.

`do ... while` teste **après** le bloc. Donc le bloc s'exécute toujours au moins une fois :

```java
do {
    // demander un nombre
} while (nombre < 0);   // redemander tant qu'il est négatif
```

Remarque le `;` après le `while (...)` d'un `do`.

<details><summary>Essaie : int x = 10; while (x < 5) { x++; } Que vaut x après ?</summary>

Toujours 10. Le test `10 < 5` est faux dès le départ, donc le bloc ne s'exécute jamais.

</details>

### Étape 6 : sortir ou sauter avec break et continue

- `break` quitte la boucle **tout de suite**.
- `continue` saute le reste de **ce tour** et passe au tour suivant.

```java
for (int i = 1; i <= 10; i++) {
    if (i == 5) continue;
    if (i == 8) break;
    System.out.print(i + " ");
}
```

Il affiche `1 2 3 4 6 7 `. À `i = 5`, `continue` saute l'affichage. À `i = 8`, `break` arrête la boucle, donc 8, 9 et 10 ne sont jamais affichés.

Quand une boucle est dans une autre, un simple `break` ne quitte que celle de l'intérieur. Pour quitter les deux, mets une **étiquette** (un nom suivi de `:`) devant la boucle extérieure, et écris `break exterieur;`.

<details><summary>Essaie : qu'affiche la boucle si on échange, donc i == 5 fait break et i == 8 fait continue ?</summary>

`1 2 3 4 `. La boucle s'arrête à 5, donc elle n'atteint jamais 8.

</details>

### Étape 7 : un tableau, une rangée de cases numérotées

Une variable garde une valeur. Un **tableau** garde beaucoup de valeurs du **même type**, dans une rangée de cases. Chaque case a un numéro appelé **indice**. Les indices commencent à **0**.

```java
int[] t = new int[5];
t[0] = 10;
t[1] = 20;
```

Ligne par ligne :

1. `int[] t` déclare une variable `t` qui peut désigner un tableau de `int`. Les `[]` veulent dire « tableau ».
2. `new int[5]` crée la rangée de 5 cases. Java les remplit avec `0`.
3. `t[0] = 10;` met 10 dans la première case. `t[1] = 20;` met 20 dans la deuxième.

| Indice | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| Valeur | 10 | 20 | 0 | 0 | 0 |

Faits importants :

- `t.length` donne le nombre de cases, ici 5. Sans parenthèses.
- Le dernier indice est `t.length - 1`, ici 4. Il n'y a pas de `t[5]`.
- Utiliser `t[5]` arrête le programme avec une `ArrayIndexOutOfBoundsException`.
- `new` remplit avec des valeurs par défaut : `0` pour les nombres, `false` pour `boolean`, `null` (rien) pour les objets comme `String`.
- Tu peux créer et remplir en une ligne : `int[] jours = {31, 28, 31, 30};`.
- `int tab[10];` est refusé. La taille va toujours après `new`.

<details><summary>Essaie : String[] s = new String[3]; Que vaut s.length, et que contient s[0] ?</summary>

`s.length` vaut 3. `s[0]` contient `null`, parce que `String` est un type objet et rien n'y a encore été mis.

</details>

### Étape 8 : parcourir un tableau

Pour traiter chaque case, utilise une boucle `for` de 0 jusqu'à `length`, sans l'inclure :

```java
int[] t = {4, 7, 1};
int sum = 0;
for (int i = 0; i < t.length; i++) {
    sum = sum + t[i];
}
System.out.println(sum);   // 12
```

| Tour | `i` | `t[i]` | `sum` après |
| --- | --- | --- | --- |
| 1 | 0 | 4 | 4 |
| 2 | 1 | 7 | 11 |
| 3 | 2 | 1 | 12 |

Le test est `i < t.length`, jamais `i <= t.length`. Avec `<=`, le dernier tour utiliserait `t[3]`, qui n'existe pas.

Quand tu n'as pas besoin de l'indice, la boucle **for-each** est plus courte. Lis-la « pour chaque valeur de t » :

```java
for (int valeur : t) {
    sum = sum + valeur;
}
```

<details><summary>Essaie : pourquoi for (int i = 1; i < t.length; i++) donne-t-il une mauvaise somme ?</summary>

Il commence à l'indice 1, donc il saute la première case `t[0]`. Avec `{4, 7, 1}` il donne 8 au lieu de 12.

</details>

### Étape 9 : deux noms pour le même tableau

Un tableau est un **objet**. La variable ne contient pas les cases. Elle contient une flèche vers elles, appelée **référence**.

```java
int[] a = {1, 2, 3};
int[] b = a;
b[0] = 9;
System.out.println(a[0]);   // 9
```

<figure class="fig">
<svg viewBox="0 0 340 195" role="img" aria-label="a et b pointent vers les mêmes cases">
<rect class="f-box" x="78" y="2" width="64" height="42.75" rx="10"/>
<text class="f-c f-b" x="110" y="28.6">a</text>
<rect class="f-box" x="198" y="2" width="64" height="42.75" rx="10"/>
<text class="f-c f-b" x="230" y="28.6">b</text>
<path class="f-line" d="M110,48 L144.4,83.3"/>
<polygon class="f-head" points="150.0,89.0 138.0,85.3 146.6,76.9"/>
<path class="f-line" d="M230,48 L195.6,83.3"/>
<polygon class="f-head" points="190.0,89.0 193.4,76.9 202.0,85.3"/>
<rect class="f-a" x="80" y="90" width="60" height="48" rx="4"/>
<text class="f-c f-b" x="110" y="119.2">9</text>
<text class="f-c f-s" x="110" y="158.9">[0]</text>
<rect class="f-a" x="140" y="90" width="60" height="48" rx="4"/>
<text class="f-c f-b" x="170" y="119.2">2</text>
<text class="f-c f-s" x="170" y="158.9">[1]</text>
<rect class="f-a" x="200" y="90" width="60" height="48" rx="4"/>
<text class="f-c f-b" x="230" y="119.2">3</text>
<text class="f-c f-s" x="230" y="158.9">[2]</text>
<text class="f-s" x="170" y="186.9">une seule série de cases</text>
</svg>
</figure>

<p class="caption">int[] b = a; copie la flèche, pas les cases. a et b atteignent les mêmes cases.</p>

Donc changer `b[0]` change aussi ce que montre `a[0]`. Pour une vraie copie séparée, écris `int[] b = a.clone();`.

Pour la même raison, `a == b` demande « désignent-ils les mêmes cases ? », pas « contiennent-ils les mêmes nombres ? ».

<details><summary>Essaie : int[] a = {5, 6}; int[] b = a.clone(); b[0] = 0; Que vaut a[0] ?</summary>

`5`. `clone()` a fabriqué de nouvelles cases, donc changer `b` ne touche pas `a`.

</details>

### Étape 10 : les tableaux à lignes et colonnes

`new int[2][4]` construit un tableau de 2 lignes et 4 colonnes. C'est un tableau de 2 tableaux.

```java
int[][] m = new int[2][4];
m[1][3] = 7;   // ligne 1, colonne 3
```

| | col 0 | col 1 | col 2 | col 3 |
| --- | --- | --- | --- | --- |
| ligne 0 | 0 | 0 | 0 | 0 |
| ligne 1 | 0 | 0 | 0 | 7 |

`m.length` vaut 2 (le nombre de lignes). `m[0].length` vaut 4 (la longueur d'une ligne). Pour visiter chaque case, mets une boucle dans une autre : celle de l'extérieur pour les lignes, celle de l'intérieur pour les colonnes.

<details><summary>Essaie : dans int[][] m = new int[3][5], que valent m.length et m[2].length ?</summary>

`m.length` vaut 3, les lignes. `m[2].length` vaut 5, les colonnes de la ligne 2.

</details>

### Méthode pour l'examen : qu'affiche cette boucle ?

1. Dessine un tableau avec une colonne par variable, plus une colonne « affiche ».
2. Écris les valeurs de départ.
3. Pour chaque tour : vérifie le test, exécute le corps ligne par ligne, note ce qui change, puis fais le pas.
4. Arrête-toi quand le test est faux. N'oublie pas les tours arrêtés par `break` ou sautés par `continue`.
5. Recopie la colonne « affiche » dans l'ordre. Vérifie les espaces et les retours à la ligne : `print` reste sur la ligne, `println` passe à la suivante.

### Méthode pour l'examen : qu'affiche ce switch ?

1. Trouve le `case` égal à la valeur. Sinon, va à `default`.
2. Exécute à partir de là, ligne par ligne.
3. Continue dans les cas suivants jusqu'à rencontrer un `break` ou la fin du `switch`.

### Méthode pour l'examen : ce code de tableau est-il sûr ?

1. Les indices valides vont de 0 à `length - 1`.
2. Le test d'une boucle doit être `i < t.length`, pas `<=`.
3. Quand un test lit `t[i]`, vérifie `i < t.length` **d'abord** : `(i < t.length && t[i] != 0)`. `&&` s'arrête au premier faux, donc `t[i]` n'est jamais lu après la fin.

### Exercice type examen, résolu lentement

**Énoncé (TP 2, exercice 4).** Prends un tableau d'entiers. Compte combien d'éléments sont strictement négatifs, et trouve le plus grand élément. Utilise `{3, -2, 8, -5, 0}`.

**Décision 1 : que faut-il retenir pendant le parcours ?** Deux choses : un compteur de négatifs, et la plus grande valeur vue jusqu'ici. Il faut donc deux variables.

**Décision 2 : quelles valeurs de départ ?** Le compteur commence à 0. Pour le plus grand, commence avec la première case, `t[0]`. Ne commence pas à 0 : si tous les nombres étaient négatifs, 0 gagnerait à tort.

**Décision 3 : que faire pour chaque case ?** Si la valeur est sous 0, ajoute 1 au compteur. Si elle est plus grande que le plus grand jusqu'ici, elle devient le nouveau plus grand.

```java
public class Exercice4 {
    public static void main(String[] args) {
        int[] t = {3, -2, 8, -5, 0};
        int negatifs = 0;
        int max = t[0];
        for (int i = 0; i < t.length; i++) {
            if (t[i] < 0) {
                negatifs++;
            }
            if (t[i] > max) {
                max = t[i];
            }
        }
        System.out.println("Négatifs : " + negatifs);
        System.out.println("Plus grand : " + max);
    }
}
```

**Suivi.**

| `i` | `t[i]` | `t[i] < 0` ? | `negatifs` | `t[i] > max` ? | `max` |
| --- | --- | --- | --- | --- | --- |
| départ | | | 0 | | 3 |
| 0 | 3 | non | 0 | non | 3 |
| 1 | -2 | oui | 1 | non | 3 |
| 2 | 8 | non | 1 | oui | 8 |
| 3 | -5 | oui | 2 | non | 8 |
| 4 | 0 | non | 2 | non | 8 |

**Vérifie le résultat.** Le programme affiche `Négatifs : 2` et `Plus grand : 8`. Correct : -2 et -5 sont négatifs, et 8 est le plus grand.

### À retenir

- `if (condition) { } else { }` : compare avec `==`.
- Dans un `switch`, chaque cas a besoin de `break`, sinon il tombe dans le suivant.
- `for (départ; test; pas)` : le test s'exécute avant chaque tour.
- `while` peut tourner 0 fois. `do ... while` tourne au moins une fois.
- Les indices d'un tableau vont de 0 à `length - 1`. Boucle avec `i < t.length`.
- `int[] b = a;` copie la flèche, pas les cases. Utilise `clone()` pour une vraie copie.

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

Q: Quels types ont `x` et `y` après `int[] x, y[];` ?
A: `x` est un `int[]` et `y` un `int[][]`.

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
