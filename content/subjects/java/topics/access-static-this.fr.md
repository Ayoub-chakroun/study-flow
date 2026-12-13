---
id: access-static-this
title: Accès, static, this et paquetages
lang: fr
---

## Learn

Tu sais maintenant écrire une classe avec des attributs, des constructeurs et des méthodes. Cette leçon parle de **qui a le droit d'utiliser quoi**. Les mots clés d'accès décident quelles classes voient un attribut ou une méthode. `static` décide si un membre appartient à chaque objet ou à la classe entière. `this` désigne l'objet courant, et les paquetages rangent les classes dans des dossiers. Les examens testent les quatre, souvent avec des questions courtes « est-ce que ça compile ? ».

### L'encapsulation : la boîte noire

Le cours décrit un objet comme une boîte noire. Les autres classes ne lui parlent que par messages, ses **méthodes publiques**. Ensemble, ces méthodes forment l'**interface** de l'objet. L'intérieur, les attributs et les méthodes utilitaires, reste caché.

La règle habituelle est donc : **attributs `private`, méthodes `public`**. Le cours donne trois raisons :

1. **Sécurité.** Les données privées ne peuvent être ni lues ni modifiées de l'extérieur.
2. **Intégrité.** Chaque modification passe par une méthode, qui peut d'abord vérifier la valeur. Un setter peut refuser un âge négatif.
3. **Travail en équipe.** Les autres développeurs n'ont besoin que des signatures des méthodes. Tu peux changer l'intérieur de ta classe sans casser leur code.

```java
public class Compte {
    private double solde;                // caché

    public void deposer(double montant) { // l'interface
        if (montant > 0) {
            solde += montant;
        }
    }
    public double getSolde() {
        return solde;
    }
}
```

Personne à l'extérieur ne peut écrire `c.solde = -1000;`. La seule porte d'entrée est `deposer`, et elle refuse un montant négatif.

### Les quatre niveaux d'accès

Java a quatre niveaux, du plus fermé au plus ouvert. « Aucun mot clé » est un niveau à part entière, souvent appelé accès **paquetage** (membre « ami »).

| Mot clé | Même classe | Autre classe, même paquetage | Sous-classe, autre paquetage | N'importe quelle classe, autre paquetage |
| --- | --- | --- | --- | --- |
| `private` | oui | non | non | non |
| (aucun) | oui | oui | non | non |
| `protected` | oui | oui | oui, par héritage | non |
| `public` | oui | oui | oui | oui |

Lis le tableau ligne par ligne :

- `private` : seulement la classe elle-même. Même ses sous-classes ne le voient pas.
- aucun mot clé : toutes les classes du même paquetage, personne en dehors.
- `protected` : comme aucun mot clé, plus les sous-classes des autres paquetages.
- `public` : tout le monde.

**Le détail de protected.** Une sous-classe d'un autre paquetage voit un attribut protégé `w` comme son propre attribut hérité, donc elle peut écrire `w`. Elle ne peut toujours pas écrire `a.w` sur un autre objet `new A()`, car cet objet n'est pas « elle-même ». L'exercice 5 du TP 4 teste exactement cela.

**L'accès à une classe est distinct de l'accès à ses membres.** Une classe de premier niveau est soit `public` (utilisable partout, avec un `import`), soit sans mot clé (utilisable seulement dans son paquetage). L'exemple du cours :

```java
package pckg1;
public class A {            // la classe est visible partout
    void f1() { }           // mais f1 seulement dans pckg1
    public void f2() { }
}

package pckg2;
import pckg1.A;
class B {
    public void g() {
        A a = new A();      // OK : A est public
        a.f1();             // interdit : f1 n'est pas public dans A
        a.f2();             // OK
    }
}
```

<details><summary>Vérifie-toi : au DS 2025, est-il vrai qu'« une classe dont tous les champs sont déclarés private ne peut pas être déclarée public » ?</summary>

Faux. L'accès de la classe et celui de ses membres sont indépendants. Une classe `public` avec seulement des attributs `private`, c'est le cas normal, bien encapsulé.

</details>

### Les attributs static : un seul exemplaire pour toute la classe

Un attribut normal est une **variable d'instance** : chaque objet a sa propre copie. Un attribut marqué `static` est une **variable de classe** : il n'en existe qu'un exemplaire, rangé avec la classe et partagé par tous les objets.

L'exemple du cours utilise les deux sortes dans une même classe :

```java
class BankAccount {
    int solde;              // un par compte
    static int soldePrim;   // un pour tous les comptes

    void deposit(int amount) {
        solde += amount;
        soldePrim += amount;
    }
}

BankAccount c1 = new BankAccount();
BankAccount c2 = new BankAccount();
c1.deposit(100);
c2.deposit(50);
// c1.solde = 100, c2.solde = 50, BankAccount.soldePrim = 150
```

```mermaid
flowchart TB
  cls["classe BankAccount<br/>soldePrim = 150"]
  o1["c1<br/>solde = 100"] --> cls
  o2["c2<br/>solde = 50"] --> cls
```
<p class="caption">Chaque objet a son propre solde. Les deux partagent l'unique total static.</p>

Un attribut static est créé et initialisé **une seule fois**, quand Java charge la classe, avant qu'aucun objet n'existe. On y accède par le nom de la classe, `BankAccount.soldePrim`. Java accepte aussi `c1.soldePrim`, mais cela cache le fait que la valeur est partagée : évite-le.

L'usage classique est un compteur d'objets créés :

```java
public class Etudiant {
    private static int leNombreEtudiants = 0;

    public Etudiant() {
        leNombreEtudiants++;       // chaque nouvel étudiant ajoute un
    }
    public static int nombreEtudiants() {
        return leNombreEtudiants;
    }
}
```

### Les méthodes static : pas besoin d'objet

Une **méthode de classe** est marquée `static` et s'exécute sans aucun objet. On l'appelle avec le nom de la classe : `Etudiant.nombreEtudiants()`, `Math.sqrt(16)`, `Math.max(3, 7)`.

Comme il peut n'y avoir aucun objet, une méthode static n'a pas de `this`. Elle ne peut donc ni toucher aux attributs d'instance ni appeler directement les méthodes d'instance. Le compilateur refuse :

```java
public class S {
    int x = 5;
    void hello() { }

    static int f() {
        return x;    // erreur : non-static variable x cannot be referenced from a static context
    }
}
```

La règle du cours : ne rends une méthode static que si son action ne dépend pas d'un objet en particulier. Compter tous les étudiants s'y prête. Changer le nom d'un étudiant, non.

Cela explique une surprise fréquente. `main` est static, donc dans `main` tu ne peux pas appeler directement une méthode d'instance de la même classe. Crée d'abord un objet, puis appelle la méthode dessus.

### Les constantes et le mot clé final

`final` veut dire « ne peut plus changer ». Il agit à trois niveaux :

| `final` sur | Sens |
| --- | --- |
| une variable | une constante : elle ne peut être affectée qu'une fois |
| une méthode | les sous-classes ne peuvent pas la redéfinir |
| une classe | personne ne peut en hériter (`String` est final) |

Une constante partagée combine les deux mots clés : `static` pour un seul exemplaire, `final` pour qu'il ne change jamais. Par convention, son nom est en majuscules.

```java
public static final String LE_NOM = "inconnu";

String s = Etudiant.LE_NOM;   // utilisée depuis une autre classe
```

**`static` n'est pas `final`.** Les examens testent cette confusion. Un attribut `static` est partagé, mais il peut changer, comme le compteur ci-dessus. Un attribut `final` ne peut pas changer, mais sans `static` chaque objet a sa propre copie.

<details><summary>Vérifie-toi : vrai ou faux, « un champ est marqué static lorsque sa valeur ne doit pas changer au cours de l'exécution du programme » ?</summary>

Faux. Ça décrit `final`. `static` veut dire un seul exemplaire partagé par toute la classe, et sa valeur peut changer.

</details>

### this : l'objet courant

Dans une méthode d'instance ou un constructeur, `this` est une référence vers l'objet qui exécute le code. Il a deux usages principaux.

**1. Lever une ambiguïté.** Quand un paramètre porte le nom d'un attribut, le nom seul désigne le paramètre. `this.` atteint l'attribut :

```java
public Date(int j, int m, int a) {
    this.j = j;
    this.m = m;
    this.a = a;
}
```

**2. Appeler un autre constructeur.** `this(...)` exécute un autre constructeur de la même classe. Ce doit être la **première** instruction :

```java
public Date() {
    this(1, 1, 1900);    // la date par défaut
}
```

Si quelque chose vient avant, le compilateur dit « call to this must be first statement in constructor ». Et comme une méthode static n'a pas d'objet courant, `this` ne peut pas y apparaître.

### Les paquetages

Un **paquetage** (package) regroupe des classes qui traitent du même genre de travail, comme une bibliothèque. `java.io` regroupe les entrées-sorties, `java.util` les collections.

- Chaque paquetage est un dossier, et chaque classe un fichier dedans. `java.awt.Point` est le fichier `java/awt/Point.class`.
- La ligne `package exemple;` en haut d'un fichier place sa classe dans le paquetage `exemple`.
- Un fichier sans ligne `package` appartient au **paquetage par défaut**, le dossier courant.
- Les paquetages s'emboîtent : `pack.souspack.exemple` est le dossier `pack/souspack/exemple`.

Pour utiliser une classe d'un autre paquetage, écris son nom complet, ou importe-la une fois :

```java
pckg1.Point p = new pckg1.Point(2, 5);   // nom complet à chaque fois

import pckg1.Point;                      // ou importer une classe
import pckg1.*;                          // ou toutes les classes du paquetage
```

Le paquetage `java.lang` est importé automatiquement. C'est pour cela que tu utilises `String`, `Math`, `System` et `Integer` sans aucun `import`.

### Exemple résolu : le robot (TP 4)

**Énoncé.** L'exercice 1 du TP 4 demande une classe `Robot` avec une position `(x, y)` et une orientation parmi nord, est, sud et ouest, codée de 1 à 4. Le robot tourne à droite ou à gauche et avance de `d` pas. On compte aussi combien de robots ont été créés.

**Étape 1 : des constantes pour l'orientation.** Écrire `orientation == 3` dans le code ne dit rien. Des constantes nommées disent ce qu'elles veulent dire. Elles sont les mêmes pour tous les robots et ne changent jamais, donc elles sont `public static final`.

**Étape 2 : les attributs.** La position et l'orientation appartiennent à chaque robot : ce sont des attributs d'instance privés. Le compteur appartient à la classe, donc il est `private static`.

**Étape 3 : les constructeurs.** Un constructeur complet, et un sans paramètres qui le réutilise grâce à `this(...)`.

**Étape 4 : tourner.** Tourner à droite fait 1 → 2 → 3 → 4 → 1, c'est-à-dire `orientation % 4 + 1`. Tourner à gauche fait 1 → 4 → 3 → 2 → 1, c'est-à-dire `(orientation + 2) % 4 + 1`. Essaie chaque valeur pour vérifier.

```java
public class Robot {
    public static final int NORD = 1;
    public static final int EST = 2;
    public static final int SUD = 3;
    public static final int OUEST = 4;

    private static int nbRobots = 0;

    private int x;
    private int y;
    private int orientation;

    public Robot(int x, int y, int orientation) {
        this.x = x;
        this.y = y;
        this.orientation = orientation;
        nbRobots++;
    }

    public Robot() {
        this(0, 0, NORD);
    }

    public void tournerADroite() {
        orientation = orientation % 4 + 1;
    }

    public void tournerAGauche() {
        orientation = (orientation + 2) % 4 + 1;
    }

    public void avancer(int d) {
        switch (orientation) {
            case NORD:  y += d; break;
            case EST:   x += d; break;
            case SUD:   y -= d; break;
            case OUEST: x -= d; break;
        }
    }

    public static int getNbRobots() {
        return nbRobots;
    }

    public void afficher() {
        String[] noms = {"", "Nord", "Est", "Sud", "Ouest"};
        System.out.println("(" + x + ", " + y + ") " + noms[orientation]);
    }
}
```

**Étape 5 : tester.**

```java
Robot r = new Robot();      // (0, 0), vers le nord
r.avancer(3);               // (0, 3)
r.tournerADroite();         // vers l'est
r.avancer(2);               // (2, 3)
r.tournerAGauche();
r.tournerAGauche();         // vers l'ouest
r.avancer(5);               // (-3, 3)
r.afficher();               // (-3, 3) Ouest

Robot r2 = new Robot(1, 1, Robot.SUD);
System.out.println(Robot.getNbRobots());   // 2
```

**Vérifier la conception.** Le code extérieur utilise `Robot.SUD`, jamais le nombre 3 tout seul. Le constructeur sans paramètres incrémente aussi le compteur, puisqu'il passe par `this(...)`. Personne à l'extérieur ne peut téléporter le robot, car `x` et `y` sont privés.

La fiche du TP liste les codes avec une coquille (« 3 pour Est »). L'ordre voulu est nord 1, est 2, sud 3, ouest 4.

### Erreurs fréquentes

- **Rendre les attributs `public` pour éviter d'écrire des getters.** Ça casse l'encapsulation : plus personne ne peut vérifier les valeurs.
- **Croire que « aucun mot clé » veut dire `public`.** Ça veut dire visible dans le même paquetage seulement.
- **Utiliser un attribut d'instance ou `this` dans une méthode static.** Le compilateur refuse : il n'y a pas d'objet courant.
- **Appeler une méthode d'instance depuis `main` sans objet.** Crée-en un avec `new` d'abord.
- **Confondre `static` et `final`.** Partagé ne veut pas dire constant.
- **Mettre `this(...)` après une autre instruction.** Ce doit être la première ligne du constructeur.
- **Lire un attribut `protected` à travers un autre objet depuis un autre paquetage.** `w` marche dans la sous-classe, `new A().w` non.

### En une phrase

Les attributs sont privés et atteints par des méthodes publiques, les membres `static` appartiennent à la classe et sont partagés, `final` fige une valeur, et `this` est l'objet qui exécute le code.

## Key points

- Encapsulation : attributs privés, méthodes publiques.
- Niveaux d'accès : `private` < aucun < `protected` < `public`.
- Les membres `static` appartiennent à la classe et sont partagés.
- Une méthode static ne peut pas utiliser les attributs d'instance.
- `this` est l'objet courant. `this(...)` appelle un autre constructeur.
- `java.lang` est importé automatiquement.
- Aucun mot clé veut dire accès paquetage : même paquetage seulement.
- Un attribut static est initialisé une fois, au chargement de la classe. On y accède par `NomClasse.attribut`.
- Variable `final` : constante. Méthode `final` : pas de redéfinition. Classe `final` : pas de sous-classe.
- Les constantes partagées sont `public static final`, avec un nom en majuscules.
- Un paquetage est un dossier ; `package x;` y place une classe ; `import` évite le nom complet.

## Cards

Q: Qu'est-ce que l'encapsulation ?
A: Cacher les données et n'exposer que les méthodes publiques (l'interface).

Q: Visibilité d'un membre sans modificateur ?
A: Visible par les classes du même paquetage.

Q: Que permet `protected` ?
A: L'accès depuis le même paquetage et depuis les sous-classes.

Q: Qu'est-ce qu'une variable static ?
A: Une variable avec une seule copie partagée par tous les objets de la classe.

Q: Comment appeler une méthode static ?
A: Avec le nom de la classe, comme `Student.getCount()`.

Q: Pourquoi une méthode static ne peut-elle pas utiliser les attributs d'instance ?
A: Elle s'exécute sans objet, donc il n'y a aucune instance à lire.

Q: Que fait `this(...)` dans un constructeur ?
A: Il appelle un autre constructeur de la même classe. Ce doit être la première ligne.

Q: Quel paquetage est importé automatiquement ?
A: `java.lang`.

Q: Donne les trois raisons du cours pour des attributs privés.
A: La sécurité des données, leur intégrité (chaque modification passe par une méthode qui peut la vérifier), et l'indépendance entre le code des développeurs.

Q: Quelle différence entre `static` et `final` sur un attribut ?
A: `static` veut dire un seul exemplaire partagé par la classe, qui peut encore changer. `final` veut dire que la valeur ne peut plus changer une fois fixée.

Q: Que veut dire `final` sur une méthode ? Sur une classe ?
A: Une méthode `final` ne peut pas être redéfinie. Une classe `final` ne peut pas être héritée.

Q: Quand un attribut static est-il initialisé ?
A: Une seule fois, quand Java charge la classe, avant la création de tout objet.

Q: Une sous-classe d'un autre paquetage peut-elle écrire `new A().w` pour un attribut protégé `w` de `A` ?
A: Non. Elle peut utiliser `w` comme son propre attribut hérité, mais pas à travers un autre objet `A`.

Q: Où se trouve la classe `pack.util.Outil` sur le disque ?
A: Dans le fichier `pack/util/Outil.class` : chaque paquetage est un dossier.

## Quiz

### Quel modificateur rend un attribut visible seulement dans sa classe ?
- [ ] `protected`
- [x] `private`
- [ ] aucun modificateur
> `private` est le niveau le plus strict.

### Une classe a `private static int count`. Combien de copies existent pour 100 objets ?
- [ ] 100
- [x] 1
- [ ] 0
> Un attribut static appartient à la classe, pas aux objets.

### Qu'est-ce qui ne va pas dans `Student(String name) { name = name; }` ?
- [x] L'attribut n'est jamais affecté
- [ ] Le constructeur n'a pas de type de retour
- [ ] `name` est privé
> Le paramètre masque l'attribut. Écris `this.name = name`.

### Quelle classe peut utiliser un membre `protected` de `A` ?
- [ ] Seulement `A`
- [x] Une sous-classe de `A`
- [ ] Personne
> Les sous-classes et le même paquetage peuvent l'utiliser.

### Que fait `class S { int x; static int f() { return x; } }` ?
- [ ] Renvoie 0
- [x] Ne compile pas
- [ ] Renvoie `null`
> Une méthode static n'a pas d'objet, donc elle ne peut pas lire l'attribut d'instance `x`.

### Après `c1.deposit(100); c2.deposit(50);`, combien vaut l'attribut static `soldePrim` ?
- [ ] 100
- [ ] 50
- [x] 150
> Les deux objets ajoutent au même exemplaire partagé.

### Quelle affirmation est vraie ?
- [ ] Un attribut `static` ne peut jamais changer
- [ ] Une classe dont tous les attributs sont privés ne peut pas être `public`
- [x] Une méthode `final` ne peut pas être redéfinie dans une sous-classe
- [ ] Un membre sans mot clé est visible partout
> `final` sur une méthode bloque la redéfinition. Les trois autres sont des pièges d'examen classiques.

## Practice

1. Ajoute un compteur à une classe `Car` pour savoir combien de voitures ont été créées.
   <details><summary>Solution</summary>

   ```java
   class Car {
       private static int count = 0;
       Car() { count++; }
       static int getCount() { return count; }
   }
   ```

   </details>

2. Fais en sorte que `setAge` refuse les valeurs négatives.
   <details><summary>Solution</summary>

   ```java
   public void setAge(int age) {
       if (age >= 0) this.age = age;
   }
   ```

   </details>

3. TP 4, exercice 5 : la classe `A` du paquetage `p1` a `private int x`, `public int y`, `protected int w` et `int z`. Lesquels de ces attributs chaque classe peut-elle lire directement : `A` elle-même, une sous-classe `B` dans `p1`, une classe non héritière `C` dans `p1`, une sous-classe `D` dans `p2`, et une classe non héritière `E` dans `p2` ?
   <details><summary>Solution</summary>

   - `A` : `x`, `y`, `w`, `z`.
   - `B` (sous-classe, même paquetage) : `y`, `w`, `z`. Jamais `x`.
   - `C` (même paquetage, via `new A()`) : `y`, `w`, `z`.
   - `D` (sous-classe, autre paquetage) : `y` et son `w` hérité. Pas `z`, et pas `new A().w`.
   - `E` (autre paquetage) : seulement `y`.

   </details>

4. Type examen (DS 2025) : explique la différence entre `static` et `final`, avec un exemple de chacun.
   <details><summary>Solution</summary>

   `static` fait appartenir un membre à la classe : un seul exemplaire partagé par tous les objets, utilisable sans objet, par exemple `private static int count` qui compte les étudiants. `final` interdit le changement : une variable `final` est une constante, une méthode `final` ne peut pas être redéfinie, une classe `final` ne peut pas être héritée. Exemple : `public static final double TVA = 0.19;` est une constante partagée qui utilise les deux.

   </details>

5. Ce code compile-t-il ? Sinon, donne chaque erreur.

   ```java
   public class Counter {
       private int n;
       public static void main(String[] args) {
           n = 5;
           increment();
       }
       void increment() { n++; }
   }
   ```

   <details><summary>Solution</summary>

   Non. `main` est static, donc il ne peut ni utiliser l'attribut d'instance `n` ni appeler directement la méthode d'instance `increment()`. Corrige avec un objet : `Counter c = new Counter(); c.n = 5; c.increment();`. Dans `Counter`, `c.n` est permis même si `n` est privé.

   </details>
