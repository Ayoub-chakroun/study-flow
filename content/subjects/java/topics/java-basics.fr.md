---
id: java-basics
title: Types, opérateurs et conversions
lang: fr
---

## Learn

Java vérifie les types avant que ton programme ne tourne. Cette leçon couvre les types de Java, les opérateurs qui combinent les valeurs, et les conversions entre types. Ce sont les règles derrière la plupart des questions d'examen « qu'affiche ce code ? ».

### Les règles d'écriture

- Chaque instruction se termine par `;`. Un bloc d'instructions se place entre `{` et `}`.
- Commentaires : `// une ligne`, `/* plusieurs lignes */`, et `/** documentation */`, que `javadoc` récupère dans des pages HTML.
- Un nom (un **identificateur**) commence par une lettre ou `_`. Ce ne peut pas être un mot réservé comme `class` ou `int`.

Les conventions du cours : `uneVariableEntiere` pour les variables et les méthodes, `MaClasse` pour les classes et les interfaces, `LONGUEUR_MAX` pour les constantes.

### Java est fortement typé

Chaque variable et chaque expression a un type, fixé à la compilation. Le compilateur refuse `int x = "hello";` avant même que le programme ne tourne.

Les types Java forment deux familles :

<figure class="fig">
<svg viewBox="0 0 340 454" role="img" aria-label="Les deux familles de types Java">
<rect class="f-box" x="0.5" y="2" width="339" height="42" rx="9"/>
<text class="f-b f-l" x="14" y="28.6">Types Java</text>
<rect class="f-g" x="24.5" y="54" width="315" height="42" rx="9"/>
<text class="f-b f-l" x="38" y="80.6">Types primitifs</text>
<path class="f-conn" d="M12,44 V75 H24.5"/>
<rect class="f-box" x="48.5" y="106" width="291" height="40.75" rx="9"/>
<text class="f-c f-l" x="62" y="131.6">boolean</text>
<path class="f-conn" d="M36,96 V126.375 H48.5"/>
<rect class="f-box" x="48.5" y="156.75" width="291" height="63.25" rx="9"/>
<text class="f-s f-l" x="62" y="181.4">entiers</text>
<text class="f-c f-l" x="62" y="204.9">byte, short, int, long, char</text>
<path class="f-conn" d="M36,96 V188.375 H48.5"/>
<rect class="f-box" x="48.5" y="230" width="291" height="63.25" rx="9"/>
<text class="f-s f-l" x="62" y="254.7">décimaux</text>
<text class="f-c f-l" x="62" y="278.1">float, double</text>
<path class="f-conn" d="M36,96 V261.625 H48.5"/>
<rect class="f-a" x="24.5" y="303.25" width="315" height="42" rx="9"/>
<text class="f-b f-l" x="38" y="329.9">Types référence</text>
<path class="f-conn" d="M12,44 V324.25 H24.5"/>
<rect class="f-box" x="48.5" y="355.25" width="291" height="42" rx="9"/>
<text class="f-l" x="62" y="381.9">tableaux</text>
<path class="f-conn" d="M36,345.25 V376.25 H48.5"/>
<rect class="f-box" x="48.5" y="407.25" width="291" height="42" rx="9"/>
<text class="f-l" x="62" y="433.9">classes, comme String</text>
<path class="f-conn" d="M36,345.25 V428.25 H48.5"/>
</svg>
</figure>

<p class="caption">char compte comme un type entier : il stocke le numéro d'un caractère Unicode.</p>

### Les huit types primitifs

| Type | Contient | Exemple |
| --- | --- | --- |
| `boolean` | `true` ou `false` | `boolean b = true;` |
| `byte` | entier, 8 bits (-128 à 127) | `byte x = 12;` |
| `short` | entier, 16 bits (-32768 à 32767) | `short x = 32;` |
| `int` | entier, 32 bits | `int x = 12;` |
| `long` | entier, 64 bits | `long x = 200L;` |
| `float` | décimal, 32 bits | `float f = 23.233F;` |
| `double` | décimal, 64 bits | `double d = 23.2323;` |
| `char` | un caractère Unicode, 16 bits | `char c = 'a';` |

La façon d'écrire une valeur (un **littéral**) a aussi un type. `12` est un `int` et `23.2` est un `double`. C'est pour ça que `long` demande `200L` pour les grandes valeurs et `float` demande le `F` : `float f = 23.2;` ne compile pas.

Certains littéraux sont surprenants. `012` commence par un zéro, donc il est lu en base 8 et vaut 10. Les trois littéraux `'a'`, `'a'` et `(char) 97` donnent la même lettre.

Une valeur qui ne rentre pas est refusée : `short x = 33000;` ne compile pas. Ajoute `final` pour créer une **constante** qu'on ne peut pas réaffecter : `final double PI = 3.14159;`.

### Les types référence

Les tableaux et les classes sont des **types référence**. La variable ne contient pas l'objet lui-même. Elle contient une référence, une sorte de flèche vers un objet créé avec `new`.

```java
String str1;                        // déclarée, pas encore de valeur
String str2 = null;                 // ne pointe vers rien, exprès
String pays = new String("France"); // pointe vers un objet String
String ville = "Monastir";          // forme courte pour les chaînes
```

`String` commence par une majuscule parce que c'est une classe, pas un type primitif. Les leçons suivantes construisent tes propres classes, qui sont aussi des types référence.

<details><summary>Vérifie-toi : est-ce que float f = 1.5; compile ?</summary>

Non. `1.5` est un littéral `double`, et passer de `double` à `float` peut perdre de la précision. Écris `1.5F` ou `1.5f`.

</details>

### Les opérateurs

**Arithmétiques.** `+ - * / %`, et les formes courtes `+= -= *= /= %=`. `x += 2` veut dire `x = x + 2`.

La règle la plus testée : **diviser deux entiers supprime la partie décimale**. `7 / 2` vaut `3`, et `7 % 2` (le reste) vaut `1`. Dès qu'un côté est décimal, le résultat est décimal : `7 / 2.0` vaut `3.5`.

**Incrémentation.** `++` et `--` ajoutent ou retirent 1. La place de l'opérateur compte quand la valeur est utilisée dans la même instruction.

```java
int j = 5;
int i = j++;   // i = 5, puis j = 6   (post-incrémentation : on utilise, puis on ajoute)
int k = ++j;   // j = 7, puis k = 7   (pré-incrémentation : on ajoute, puis on utilise)
```

**Comparaison.** `== != < > <= >=` donnent un `boolean`. **Logique.** `!` (non), `&&` (et), `||` (ou), `^` (ou exclusif). `&&` et `||` s'arrêtent tôt : dans `a && b`, si `a` est faux, `b` n'est jamais évalué.

**Ternaire.** `a = (v == 2) ? 1 : 0;` donne à `a` la valeur 1 si `v` vaut 2, et 0 sinon. C'est un `if` qui renvoie une valeur.

**Décalages.** `i >> k` divise un `i` positif par $2^k$. `i << k` multiplie par $2^k$. Donc `20 >> 2` vaut 5 et `3 << 2` vaut 12.

**Chaînes.** `+` colle les chaînes, et Java le lit de gauche à droite. `"1" + 2 + 3` donne `"123"`, mais `1 + 2 + "3"` donne `"33"` : les nombres sont additionnés avant qu'une chaîne n'apparaisse.

<details><summary>Vérifie-toi : que vaut 9 / 2 * 2.0 ?</summary>

`8.0`. Java travaille de gauche à droite : `9 / 2` est la division entière `4`, puis `4 * 2.0` donne `8.0`.

</details>

### Les conversions de types

Les types numériques forment une échelle, du plus pauvre au plus riche :

`byte < short < int < long < float < double`

- La **conversion implicite** se fait toute seule quand on monte l'échelle. Elle a lieu lors d'une affectation, d'un calcul et du passage d'un argument. `double d = 3;` stocke `3.0`, et `int i = 'A';` stocke 65.
- La **conversion explicite** (un **cast**) est nécessaire pour descendre. On écrit le type visé entre parenthèses. On peut perdre de l'information : `(int) 2.9` vaut `2`, car la partie décimale est coupée, pas arrondie.

Dans un calcul, Java convertit d'abord les deux côtés vers le type le plus riche. Les petits types passent aussi en `int` avant tout calcul. C'est pour ça que ceci échoue :

```java
byte b = 10;
b = b + 1;   // erreur de compilation : b + 1 est un int
b += 1;      // correct : += refait le cast en byte tout seul
```

### Lire le clavier

Le TP 2 lit les saisies avec la classe `Scanner`, du paquetage `java.util`.

```java
import java.util.Scanner;

public class Lecture {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Entrez un entier : ");
        int n = sc.nextInt();          // lit un int
        double note = sc.nextDouble(); // lit un double
        sc.close();
    }
}
```

`nextLine()` lit une ligne entière. Attention après `nextInt()` : la touche Entrée attend encore, donc le `nextLine()` suivant renvoie une chaîne vide. Appelle `sc.nextLine();` une fois pour la passer.

### Exemple résolu : un piège de conversion du TP 2

Le TP 2 demande de convertir des Celsius en Fahrenheit avec $F = \frac{9}{5} \times C + 32$. La traduction directe donne une mauvaise réponse.

```java
double c = 100;
double f = (9 / 5) * c + 32;   // 132.0, faux
```

1. **Évaluer d'abord les parenthèses.** `9 / 5` a deux valeurs `int`, donc c'est une division entière : le résultat est `1`, pas `1.8`.
2. **Suivre le reste.** `1 * 100.0 + 32` donne `132.0`. La réponse devrait être `212.0`.
3. **Corriger.** Rendre un côté décimal avant la division : `9.0 / 5`, ou `(double) 9 / 5`.

```java
double f = 9.0 / 5 * c + 32;   // 212.0, juste
```

Les mêmes outils découpent un nombre de secondes en jours, heures, minutes et secondes (TP 2, exercice 7). Ici, la division entière est exactement ce qu'on veut.

```java
int s = 567231;
int jours = s / 86400;            // 6
int heures = (s % 86400) / 3600;  // 13
int minutes = (s % 3600) / 60;    // 33
int secondes = s % 60;            // 51
```

### Erreurs fréquentes

- **Diviser deux `int` en attendant des décimales.** `(9 / 5)` vaut `1`. Rends un des opérandes `double`.
- **Croire qu'un cast arrondit.** `(int) 2.9` vaut `2`. Utilise `Math.round` pour arrondir.
- **Oublier le `F` ou le `L`.** `float f = 2.5;` ne compile pas, et un très grand nombre a besoin du `L` pour être un `long`.
- **`b = b + 1` avec un `byte` ou un `short`.** La somme est un `int`. Utilise un cast ou `+=`.
- **Confondre `j++` et `++j`** quand la valeur est utilisée sur la même ligne.
- **`nextLine()` juste après `nextInt()`.** Il renvoie la fin vide de la ligne.

### En une phrase

Chaque valeur Java a un type, la division entière supprime les décimales, monter l'échelle des types est automatique, et descendre demande un cast qui coupe.

## Learn (beginner)

Cette version part de zéro. Elle explique comment Java range les valeurs et comment il calcule. La plupart des questions d'examen « qu'affiche ce code ? » viennent de cette leçon, alors prends ton temps.

### Ce que tu sauras faire

À la fin de cette leçon, tu sauras :

1. créer des variables du bon type ;
2. dire si une ligne comme `float f = 2.5;` compile, et pourquoi ;
3. prévoir le résultat d'un calcul, y compris le piège de la division entière ;
4. distinguer `j++` de `++j` ;
5. lire un nombre tapé au clavier.

### Étape 1 : une variable est une boîte avec une étiquette

Un programme doit se souvenir de valeurs : un âge, un prix, un nom. Il range chaque valeur dans une **variable**. Imagine une boîte avec une étiquette dessus.

```java
int age = 20;
```

Morceau par morceau :

- `int` est le **type** : la sorte de valeur que la boîte peut contenir. `int` veut dire un nombre entier.
- `age` est le **nom** de la boîte.
- `=` veut dire « mets dans la boîte ». Ce n'est pas le « égal » des maths.
- `20` est la valeur rangée.
- `;` termine l'instruction.

Ensuite tu peux changer la valeur : `age = 21;`. Tu n'écris pas `int` une deuxième fois, parce que la boîte existe déjà. Écrire le type et le nom la première fois s'appelle **déclarer** la variable.

Java est **fortement typé**. Chaque boîte a un seul type, choisi une fois, et Java le vérifie avant de lancer le programme. `int age = "vingt";` est refusé, parce que du texte ne va pas dans une boîte de nombre entier.

<details><summary>Essaie : après int x = 4; x = 9; que contient x ?</summary>

`9`. La deuxième ligne remplace l'ancienne valeur. Une boîte contient une seule valeur à la fois.

</details>

### Étape 2 : les sortes de boîtes

Java a huit types de base, appelés **types primitifs**. Tu en utiliseras surtout quatre.

| Type | Contient | Exemple |
| --- | --- | --- |
| `int` | un nombre entier | `int n = 12;` |
| `double` | un nombre à virgule | `double prix = 5.9;` |
| `boolean` | `true` (vrai) ou `false` (faux) | `boolean ouvert = true;` |
| `char` | un seul caractère, entre apostrophes | `char lettre = 'a';` |

Les quatre autres sont des variantes de taille :

| Type | Contient |
| --- | --- |
| `byte` | un petit entier, de -128 à 127 |
| `short` | un entier de -32768 à 32767 |
| `long` | un très grand entier |
| `float` | un nombre à virgule, moins précis que `double` |

Le texte n'est pas un type primitif. Il utilise la classe `String`, avec un S majuscule, et des guillemets : `String nom = "Sana";`.

Une valeur écrite directement dans le code a aussi un type. `12` est un `int`. `2.5` est un `double`. Ça donne deux petites règles :

- Pour un `float`, ajoute `F` : `float f = 2.5F;`. Sans le `F`, `2.5` est un `double` et la ligne est refusée.
- Pour un très grand `long`, ajoute `L` : `long grand = 5000000000L;`.

Une valeur trop grande pour sa boîte est refusée : `short s = 33000;` ne compile pas, parce qu'un `short` s'arrête à 32767.

Pour une boîte qui ne doit jamais changer, ajoute `final`. Elle devient une **constante** : `final double PI = 3.14159;`.

<details><summary>Essaie : quel type pour chaque valeur ? 42, 3.5, false, 'z', "bonjour".</summary>

`int` pour 42, `double` pour 3.5, `boolean` pour false, `char` pour 'z' (apostrophes, un seul caractère), `String` pour "bonjour" (guillemets, du texte).

</details>

### Étape 3 : règles d'écriture et noms

- Chaque instruction finit par `;`.
- Un groupe d'instructions, appelé **bloc**, se met entre `{` et `}`.
- Les commentaires sont des notes pour les humains. Java les saute : `// une ligne`, `/* plusieurs lignes */`, et `/** documentation */`.
- Un nom commence par une lettre ou `_`. Il ne peut pas être un mot de Java, comme `int` ou `class`.

Le cours utilise ces styles de noms :

| Sorte de nom | Style | Exemple |
| --- | --- | --- |
| variable ou méthode | commence en minuscule, chaque nouveau mot en majuscule | `uneVariableEntiere` |
| classe | commence par une majuscule | `MaClasse` |
| constante | tout en majuscules, mots reliés par `_` | `LONGUEUR_MAX` |

<details><summary>Essaie : 2nombre est-il un nom de variable valide ? Et nombre2 ?</summary>

`2nombre` n'est pas valide : un nom ne peut pas commencer par un chiffre. `nombre2` est valide : les chiffres sont permis après la première lettre.

</details>

### Étape 4 : les calculs et le piège de la division entière

Java calcule avec `+` (addition), `-` (soustraction), `*` (multiplication), `/` (division) et `%` (reste).

Voici la règle la plus importante de la leçon : **quand tu divises deux nombres entiers, Java donne un nombre entier et jette la partie décimale.**

Pense à 7 bonbons partagés entre 2 enfants. Chaque enfant reçoit 3 bonbons, et il reste 1 bonbon.

| Calcul | Résultat | Pourquoi |
| --- | --- | --- |
| `7 / 2` | `3` | deux `int` : la partie décimale est jetée |
| `7 % 2` | `1` | le reste : le bonbon qui reste |
| `7 / 2.0` | `3.5` | un côté est un `double`, donc le résultat est un `double` |
| `7.0 / 2` | `3.5` | même raison |

Donc avant chaque `/`, demande-toi : « les deux côtés sont-ils des entiers ? » Si oui, les décimales disparaissent.

`%` est très utile. `n % 10` donne le dernier chiffre de `n`, et `n % 2 == 0` teste si `n` est pair.

Il existe des formes courtes : `x += 2` veut dire `x = x + 2`. Pareil avec `-=`, `*=`, `/=` et `%=`.

<details><summary>Essaie : que valent 10 / 4, 10 % 4 et 10 / 4.0 ?</summary>

`10 / 4` vaut `2` (deux entiers). `10 % 4` vaut `2` (10, c'est 2 fois 4, plus 2 qui restent). `10 / 4.0` vaut `2.5` (un côté est à virgule).

</details>

### Étape 5 : l'ordre d'un calcul, et le texte

Java suit l'ordre des maths : `*`, `/` et `%` avant `+` et `-`. Les parenthèses passent en premier. Quand deux opérations ont le même niveau, Java va **de gauche à droite**.

Regarde cet exemple pas à pas :

| Expression | Étape | Valeur |
| --- | --- | --- |
| `9 / 2 * 2.0` | `9 / 2` d'abord (de gauche à droite), deux `int` | `4` |
| | puis `4 * 2.0` | `8.0` |

Le signe `+` sert aussi à coller du texte. Dès qu'un côté est un `String`, `+` colle au lieu d'additionner. Java va toujours de gauche à droite :

| Expression | Étapes | Résultat |
| --- | --- | --- |
| `1 + 2 + "3"` | `1 + 2` vaut `3` (nombres), puis `3 + "3"` colle | `"33"` |
| `"1" + 2 + 3` | `"1" + 2` vaut `"12"` (texte), puis `"12" + 3` | `"123"` |

<details><summary>Essaie : qu'affiche System.out.println("Total : " + 5 + 5); ?</summary>

`Total : 55`. Le premier `+` rencontre du texte, donc il colle `"Total : 5"`. Le deuxième `+` colle encore.

</details>

### Étape 6 : ajouter un, avec ++ et --

`i++` ajoute 1 à `i`. `i--` enlève 1. Seuls sur une ligne, `i++` et `++i` font la même chose.

La différence apparaît seulement quand la valeur est **utilisée dans la même instruction** :

- `j++` (après) : **utilise** l'ancienne valeur, **puis** ajoute 1.
- `++j` (avant) : **ajoute** 1 d'abord, **puis** utilise la nouvelle valeur.

```java
int j = 5;
int i = j++;
int k = ++j;
```

| Après la ligne | `j` | `i` | `k` |
| --- | --- | --- | --- |
| `int j = 5;` | 5 | | |
| `int i = j++;` | 6 | 5 (ancienne valeur) | |
| `int k = ++j;` | 7 | 5 | 7 (nouvelle valeur) |

<details><summary>Essaie : int a = 3; int b = a++; Que valent a et b ?</summary>

`b` vaut 3 (l'ancienne valeur de `a` est utilisée d'abord), et `a` vaut 4 (1 a été ajouté après).

</details>

### Étape 7 : comparer et combiner des conditions

Une comparaison donne un `boolean`, `true` ou `false`.

| Signe | Veut dire |
| --- | --- |
| `==` | est égal à (deux signes !) |
| `!=` | est différent de |
| `<` `>` `<=` `>=` | plus petit, plus grand, plus petit ou égal, plus grand ou égal |

Pour combiner des conditions :

| Signe | Veut dire | Exemple, avec `age = 20` |
| --- | --- | --- |
| `&&` | et : les deux doivent être vraies | `age > 18 && age < 30` vaut `true` |
| `\|\|` | ou : au moins une est vraie | `age < 10 \|\| age > 60` vaut `false` |
| `!` | non : change vrai en faux | `!(age > 18)` vaut `false` |

Avec `&&`, si le côté gauche est faux, Java ne regarde même pas le côté droit. Pareil avec `||` quand le côté gauche est vrai.

L'opérateur **ternaire** est un petit si/sinon qui donne une valeur : `condition ? valeurSiVrai : valeurSiFaux`.

```java
int v = 2;
int a = (v == 2) ? 1 : 0;   // a vaut 1
```

Le cours montre aussi les **décalages** : `i >> k` divise un nombre positif par 2, k fois, et `i << k` multiplie par 2, k fois. Donc `20 >> 2` vaut 5.

<details><summary>Essaie : avec n = 7, que vaut (n % 2 == 0) ? "pair" : "impair" ?</summary>

`"impair"`. `7 % 2` vaut 1, donc `n % 2 == 0` est faux, et le ternaire donne la deuxième valeur.

</details>

### Étape 8 : changer le type d'une valeur

Les types de nombres vont du plus petit au plus grand, comme une échelle :

`byte < short < int < long < float < double`

**Monter est automatique.** Une petite valeur rentre toujours dans une plus grande boîte. C'est une **conversion implicite**.

```java
double d = 3;    // d vaut 3.0
int i = 'A';     // i vaut 65, le numéro de la lettre A
```

**Descendre demande un cast.** Tu écris le type voulu entre parenthèses. C'est une **conversion explicite**, et tu peux perdre de l'information.

```java
int n = (int) 2.9;   // n vaut 2
```

Un cast **coupe** les décimales. Il n'arrondit pas. `(int) 2.9` vaut 2, pas 3.

Encore un piège. Avant tout calcul, Java transforme `byte`, `short` et `char` en `int` :

```java
byte b = 10;
b = b + 1;   // refusé : b + 1 est un int, trop grand pour une boîte byte
b += 1;      // accepté : += reconvertit en byte tout seul
```

<details><summary>Essaie : int x = 7.0; compile-t-il ?</summary>

Non. `7.0` est un `double`, et descendre de `double` à `int` demande un cast : `int x = (int) 7.0;`.

</details>

### Étape 9 : lire le clavier

Pour lire ce que tape l'utilisateur, le TP 2 utilise la classe `Scanner`.

```java
import java.util.Scanner;

public class Lecture {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Entrez un entier : ");
        int n = sc.nextInt();
        System.out.println("Le double est " + (n * 2));
        sc.close();
    }
}
```

Ligne par ligne :

| Ligne | Ce qu'elle fait |
| --- | --- |
| `import java.util.Scanner;` | `Scanner` est dans le paquetage `java.util`. Cette ligne permet de l'utiliser. Elle se met tout en haut. |
| `Scanner sc = new Scanner(System.in);` | Crée un lecteur nommé `sc`, branché sur le clavier (`System.in`). |
| `System.out.print(...)` | Affiche une question. `print` reste sur la même ligne, `println` passe à la ligne. |
| `int n = sc.nextInt();` | Attend que l'utilisateur tape un entier et appuie sur Entrée, puis le range dans `n`. |
| `System.out.println("Le double est " + (n * 2));` | Les parenthèses font multiplier d'abord, puis coller. |
| `sc.close();` | Ferme le lecteur quand tu as fini. |

Si l'utilisateur tape 21, l'écran montre `Le double est 42`.

Autres méthodes : `nextDouble()` lit un nombre à virgule, et `nextLine()` lit toute une ligne de texte.

Le piège : après `nextInt()`, la touche Entrée attend encore. Le `nextLine()` suivant la lit et donne un texte vide. Appelle `sc.nextLine();` une fois pour la jeter.

<details><summary>Essaie : avec n = 21, qu'affichent "Somme : " + n + n et "Somme : " + (n + n) ?</summary>

`Somme : 2121` et `Somme : 42`. Sans parenthèses, Java va de gauche à droite : il colle `21`, puis colle encore `21`. Les parenthèses font additionner d'abord. Un `*` n'aurait pas besoin de parenthèses, parce que `*` passe toujours avant `+`, mais les parenthèses rendent la ligne plus claire.

</details>

### Méthode pour l'examen : que donne ce calcul ?

1. Écris le type de chaque valeur : `int`, `double`, `char` ou `String`.
2. Fais les parenthèses d'abord, puis `*` `/` `%`, puis `+` `-`, chaque fois de gauche à droite.
3. À chaque `/` entre deux `int`, jette les décimales.
4. À chaque `+`, vérifie : un côté est-il un `String` ? Alors il colle, il n'additionne pas.
5. Pour `x++` ou `++x` dans une ligne, fais un petit tableau des valeurs, ligne par ligne.

### Méthode pour l'examen : cette ligne compile-t-elle ?

1. Quel est le type de la boîte à gauche ?
2. Quel est le type de la valeur à droite ? Rappel : `2.5` est un `double`, `12` est un `int`, `'a'` est un `char`.
3. Si la droite est plus bas sur l'échelle, ou au même niveau, ça compile.
4. Si elle est plus haut, il faut un cast. Sans cast, ça ne compile pas.
5. Si la valeur est trop grande pour la boîte (comme 33000 dans un `short`), ça ne compile pas.

### Exercice type examen, résolu lentement

**Énoncé (TP 2).** Convertis une température de Celsius en Fahrenheit avec $F = \frac{9}{5} \times C + 32$. Un étudiant écrit :

```java
double c = 100;
double f = (9 / 5) * c + 32;
System.out.println(f);
```

Il affiche `132.0`, mais 100 °C font 212 °F. Trouve l'erreur et corrige-la.

**Décision 1 : calcule les parenthèses.** `9` et `5` sont deux `int`. Donc `9 / 5` est une division entière : le résultat est `1`, pas `1.8`.

**Décision 2 : calcule la suite.** `1 * c` vaut `100.0`, parce que `c` est un `double`. Puis `100.0 + 32` vaut `132.0`. Voilà la mauvaise réponse expliquée.

**Décision 3 : corrige.** Rends un côté de la division décimal avant de diviser. Écris `9.0` au lieu de `9`.

```java
double f = 9.0 / 5 * c + 32;
```

**Vérifie le résultat.** `9.0 / 5` vaut `1.8`. `1.8 * 100.0` vaut `180.0`. `180.0 + 32` vaut `212.0`. Correct.

**Deuxième partie (TP 2).** Découpe 567231 secondes en jours, heures, minutes et secondes. Ici, la division entière est exactement ce qu'on veut.

```java
int s = 567231;
int jours = s / 86400;
int heures = (s % 86400) / 3600;
int minutes = (s % 3600) / 60;
int secondes = s % 60;
```

| Ligne | Pourquoi | Valeur |
| --- | --- | --- |
| `s / 86400` | un jour a 86400 secondes ; on garde les jours entiers | 6 |
| `(s % 86400) / 3600` | les secondes qui restent après les jours, coupées en heures de 3600 | 13 |
| `(s % 3600) / 60` | les secondes qui restent après les heures, coupées en minutes | 33 |
| `s % 60` | les secondes qui restent après les minutes | 51 |

### À retenir

- Une variable est une boîte avec un type : `int age = 20;`.
- `2.5` est un `double`. Un `float` demande `2.5F`, un grand `long` demande `L`.
- Deux `int` divisés donnent un `int` : `7 / 2` vaut `3`. `%` donne le reste.
- Avec un `String`, `+` colle, de gauche à droite : `1 + 2 + "3"` vaut `"33"`.
- `j++` utilise puis ajoute. `++j` ajoute puis utilise.
- Monter sur l'échelle est automatique. Descendre demande un cast, qui coupe : `(int) 2.9` vaut `2`.

## Key points

- Huit types primitifs : `boolean`, `byte`, `short`, `int`, `long`, `char`, `float`, `double`.
- Les objets et les tableaux sont des types référence, créés avec `new`.
- `final` crée une constante.
- La division entière tronque.
- L'élargissement est automatique. Le rétrécissement demande un cast.
- `j++` utilise la valeur puis incrémente. `++j` incrémente puis utilise.
- Un cast coupe les décimales, il n'arrondit pas.
- `+` avec une chaîne colle de gauche à droite : `1 + 2 + "3"` donne `"33"`.
- Les petits types (`byte`, `short`, `char`) deviennent `int` dans un calcul.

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

Q: Pourquoi `float f = 2.5;` ne compile-t-il pas ?
A: `2.5` est un littéral `double`. Écris `2.5F`.

Q: Valeur du littéral `012` ?
A: 10. Un zéro au début veut dire base 8.

Q: Résultat de `1 + 2 + "3"` et de `"1" + 2 + 3` ?
A: `"33"` et `"123"`. Java lit de gauche à droite.

Q: Pourquoi `b = b + 1;` échoue-t-il quand `b` est un `byte` ?
A: `b + 1` est un `int`. Il faut un cast, ou écrire `b += 1`.

Q: Que vaut `20 >> 2` ?
A: 5. Décaler à droite de k divise un nombre positif par 2 puissance k.

Q: Quelle classe lit le clavier, et dans quel paquetage ?
A: `Scanner`, de `java.util`, construite avec `new Scanner(System.in)`.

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

### Qu'affiche `System.out.println(1 + 2 + "3");` ?
- [ ] 123
- [x] 33
- [ ] 6
> `1 + 2` est calculé d'abord comme des nombres, puis collé à "3".

### `double f = (9 / 5) * 100 + 32;` Que vaut `f` ?
- [x] 132.0
- [ ] 212.0
- [ ] 180.0
> `9 / 5` est la division entière 1.

### Que vaut `(int) 3.99` ?
- [x] 3
- [ ] 4
- [ ] Une erreur de compilation
> Un cast en `int` coupe la partie décimale.

## Practice

1. Qu'affiche `int x = 10; x += 5; x %= 4; System.out.println(x);` ?
   <details><summary>Solution</summary>

   `x` devient 15, puis `15 % 4 = 3`. Il affiche `3`.

   </details>

2. Écris une ligne qui stocke la moyenne des valeurs `int` `a` et `b` sous forme décimale.
   <details><summary>Solution</summary>

   `double avg = (a + b) / 2.0;`

   </details>

3. Pour chaque ligne, dis si elle compile. Si oui, donne la valeur stockée.
   `short s = 33000;` / `long l = 4;` / `char c = 98;` / `int i = 'b' + 1;` / `float f = 1.0;`
   <details><summary>Solution</summary>

   - `short s = 33000;` ne compile pas : 33000 dépasse la plage d'un `short`.
   - `long l = 4;` compile, `l` vaut 4 (élargissement).
   - `char c = 98;` compile, `c` vaut `'b'`. Une constante qui rentre est acceptée.
   - `int i = 'b' + 1;` compile, `i` vaut 99.
   - `float f = 1.0;` ne compile pas : `1.0` est un `double`.

   </details>

4. (TP 2) Lis un entier positif `n` au clavier et affiche la somme de ses chiffres. Pour 4521, la réponse est 12.
   <details><summary>Solution</summary>

   ```java
   import java.util.Scanner;

   public class SommeChiffres {
       public static void main(String[] args) {
           Scanner sc = new Scanner(System.in);
           int n = sc.nextInt();
           int somme = 0;
           while (n > 0) {
               somme += n % 10;  // dernier chiffre
               n = n / 10;       // on enlève le dernier chiffre
           }
           System.out.println(somme);
           sc.close();
       }
   }
   ```

   `% 10` donne le dernier chiffre et `/ 10` l'enlève. Ici la division entière travaille pour toi.

   </details>

5. Prévois l'affichage, puis vérifie ton raisonnement.

   ```java
   int a = 3;
   int b = a++ + ++a;
   System.out.println(a + " " + b);
   ```

   <details><summary>Solution</summary>

   Il affiche `5 8`. `a++` donne 3, puis `a` vaut 4. `++a` fait passer `a` à 5 et donne 5. Donc `b = 3 + 5 = 8`.

   </details>
