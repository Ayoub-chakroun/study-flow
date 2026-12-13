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

```mermaid
flowchart TD
  T[Types Java] --> P[Types primitifs]
  T --> R[Types référence]
  P --> B[boolean]
  P --> N[numériques]
  N --> I["entiers : byte, short, int, long, char"]
  N --> F["décimaux : float, double"]
  R --> A[tableaux]
  R --> C["classes, comme String"]
```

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
