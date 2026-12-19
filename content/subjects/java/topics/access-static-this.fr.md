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

<figure class="fig">
<svg viewBox="0 0 340 221" role="img" aria-label="Deux objets partagent un attribut static">
<rect class="f-a" x="20" y="2" width="300" height="91" rx="10"/>
<text class="f-c f-b" x="170" y="28.6">class BankAccount</text>
<text class="f-c" x="170" y="53.4">static soldePrim = 150</text>
<text class="f-s" x="170" y="77.2">un seul exemplaire pour tous</text>
<rect class="f-box" x="6" y="149" width="160" height="67.5" rx="10"/>
<text class="f-c f-b" x="86" y="175.6">c1</text>
<text class="f-c" x="86" y="200.4">solde = 100</text>
<path class="f-line f-dash" d="M86,147 L119.1,101.5"/>
<polygon class="f-head" points="123.8,95.0 122.2,107.4 112.5,100.4"/>
<rect class="f-box" x="174" y="149" width="160" height="67.5" rx="10"/>
<text class="f-c f-b" x="254" y="175.6">c2</text>
<text class="f-c" x="254" y="200.4">solde = 50</text>
<path class="f-line f-dash" d="M254,147 L220.9,101.5"/>
<polygon class="f-head" points="216.2,95.0 227.5,100.4 217.8,107.4"/>
</svg>
</figure>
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

### L'ordre des modificateurs

Les diapos donnent un modèle pour chaque sorte de déclaration. Les crochets veulent dire « facultatif », et l'ordre montré est l'ordre habituel :

```
[public | abstract | final] class Nom [extends Parent] [implements Interface]
[accès] [static] [final] [transient] [volatile] Type attribut
[accès] [static] [abstract] [final] [native] [synchronized] TypeRetour methode(params)
```

| Mot-clé | Sur | Sens |
| --- | --- | --- |
| `transient` | un attribut | n'est pas sauvegardé quand l'objet est écrit dans un fichier |
| `volatile` | un attribut | peut être modifié par plusieurs threads à la fois |
| `native` | une méthode | écrite dans un autre langage que Java |
| `synchronized` | une méthode | un seul thread à la fois l'exécute |

Ces quatre mots-clés sont seulement nommés sur les diapos, sans exemple, et touchent aux threads ou aux fichiers, que le cours ne traite pas. Retiens le sens en une ligne.

Certaines combinaisons ne compilent jamais, et le compilateur dit `illegal combination of modifiers` :

- `abstract` avec `static`, `private` ou `final` sur une méthode : une méthode abstraite doit être redéfinie, et aucune de ces trois ne peut l'être.
- `abstract` avec `final` sur une classe : une classe abstraite doit être héritée, et une classe finale ne peut pas l'être.

<details><summary>Vérifie-toi : <code>abstract class A { private abstract void f(); }</code> compile-t-il ?</summary>

Non : `illegal combination of modifiers: abstract and private`. Une méthode privée est invisible pour les sous-classes, donc aucune sous-classe ne pourrait lui donner un corps.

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

### Schéma d'examen : vrai ou faux sur les mots-clés

Les deux sujets commencent par des affirmations « vrai ou faux » sur `static`, `final`, l'accès et `Object`. Le piège est presque toujours un échange : `static` pour `final`, sous-classe pour superclasse, l'accès d'une classe pour l'accès de ses attributs. Chaque réponse ci-dessous a été vérifiée avec le compilateur.

| Affirmation | Réponse | Pourquoi |
| --- | --- | --- |
| Un champ est `static` quand sa valeur ne doit pas changer. | Faux | `static` veut dire partagé par la classe. Ce qui ne change pas est `final`. |
| Un champ `static` est commun à toutes les instances. | Vrai | Une seule copie pour toute la classe. |
| Une méthode `final` ne peut pas être redéfinie. | Vrai | Le compilateur dit « cannot override ». |
| Une classe dont tous les champs sont `private` ne peut pas être `public`. | Faux | L'accès de la classe et celui des champs sont indépendants. |
| `Object` est une sous-classe de toutes les classes. | Faux | C'est la superclasse de toutes les classes. |
| Une méthode `static` peut utiliser `this`. | Faux | Il n'y a pas d'objet courant dans une méthode statique. |
| Une classe `final` peut être héritée. | Faux | « cannot inherit from final ». |
| Un champ `final` doit recevoir sa valeur exactement une fois. | Vrai | À sa déclaration, ou dans chaque constructeur. |
| `final Point p` veut dire que le `x` du point ne change jamais. | Faux | Seule la référence est figée. `p.setX(5)` marche encore. |
| Un membre sans mot-clé d'accès est visible partout. | Faux | Seulement dans le même paquetage. |
| Un constructeur peut être `private`. | Vrai | Alors seule la classe elle-même peut appeler `new`. |
| Une classe peut être `abstract` et `final`. | Faux | « illegal combination of modifiers ». |

**Comment répondre.** Souligne le mot-clé. Dis son vrai sens en quelques mots. Compare avec l'affirmation. Si elle est fausse, écris la bonne version : c'est la raison qui rapporte les points.

### Exemple corrigé : un identifiant unique pour chaque objet

Le DS 2025 demande « un entier qui représente un identifiant unique de la salle ». Voici une façon de rendre un tel identifiant automatique.

**Énoncé.** Chaque `Ticket` reçoit tout seul un identifiant unique : 1 pour le premier ticket créé, puis 2, et ainsi de suite. L'identifiant ne change jamais. La classe dit aussi combien de tickets ont été créés. Test : affiche le compteur, crée trois tickets (Dune, Coco, Dune), affiche-les, affiche le compteur.

**Décision 1 : le compteur.** Il n'appartient à aucun ticket et doit survivre entre les appels à `new`. Donc c'est `private static int compteur = 0;`.

**Décision 2 : l'identifiant.** Chaque ticket a le sien, et il ne change jamais. Donc c'est `private final int id;`, avec un accesseur et sans modificateur.

**Décision 3 : le constructeur.** Ajoute 1 au compteur partagé, puis copie-le dans l'identifiant de ce ticket.

**Décision 4 : lire le compteur.** `getCompteur()` n'utilise que le champ statique, donc elle est `static` aussi. On l'appelle avec le nom de la classe, même avant qu'un ticket existe.

```java
public class Ticket {
    private static int compteur = 0;
    private final int id;
    private String film;

    public Ticket(String film) {
        compteur++;
        this.id = compteur;
        this.film = film;
    }

    public int getId() { return id; }
    public static int getCompteur() { return compteur; }

    @Override
    public String toString() { return "Ticket " + id + " (" + film + ")"; }
}
```

```java
public class TestTicket {
    public static void main(String[] args) {
        System.out.println(Ticket.getCompteur());
        Ticket a = new Ticket("Dune");
        Ticket b = new Ticket("Coco");
        Ticket c = new Ticket("Dune");
        System.out.println(a + " / " + b + " / " + c);
        System.out.println(Ticket.getCompteur());
    }
}
```

```text
0
Ticket 1 (Dune) / Ticket 2 (Coco) / Ticket 3 (Dune)
3
```

**Le piège : un identifiant statique.** Écris plutôt `private static int id;` et refais les trois `new`. Chaque ticket affiche l'identifiant 3. Il n'y a qu'un `id` pour toute la classe, et chaque nouveau ticket l'écrase.

**En une phrase :** un compteur `static` partagé par la classe, plus un identifiant `final` fixé une fois dans le constructeur, donne à chaque objet son propre numéro qui ne change jamais.

### Erreurs fréquentes

- **Rendre les attributs `public` pour éviter d'écrire des getters.** Ça casse l'encapsulation : plus personne ne peut vérifier les valeurs.
- **Croire que « aucun mot clé » veut dire `public`.** Ça veut dire visible dans le même paquetage seulement.
- **Utiliser un attribut d'instance ou `this` dans une méthode static.** Le compilateur refuse : il n'y a pas d'objet courant.
- **Appeler une méthode d'instance depuis `main` sans objet.** Crée-en un avec `new` d'abord.
- **Confondre `static` et `final`.** Partagé ne veut pas dire constant.
- **Mettre `this(...)` après une autre instruction.** Ce doit être la première ligne du constructeur.
- **Lire un attribut `protected` à travers un autre objet depuis un autre paquetage.** `w` marche dans la sous-classe, `new A().w` non.
- **Rendre l'identifiant `static`.** Tous les objets partagent alors un seul identifiant et affichent la dernière valeur donnée.
- **Écrire `this.id = compteur++;` en attendant 1 d'abord.** `compteur++` donne l'ancienne valeur, donc les identifiants commencent à 0. Écris `++compteur`, ou ajoute 1 à la ligne d'avant.
- **Un champ `final` qu'un constructeur oublie de remplir.** Erreur de compilation : « variable id might not have been initialized ».
- **Croire que `final Point p` fige le point.** Seule la référence est figée. `p = new Point();` est refusé, mais `p.setX(5);` marche.

### En une phrase

Les attributs sont privés et atteints par des méthodes publiques, les membres `static` appartiennent à la classe et sont partagés, `final` fige une valeur, et `this` est l'objet qui exécute le code.

## Learn (beginner)

Cette version part de zéro. Elle répond à trois questions que les examens posent sans cesse. Qui a le droit d'utiliser cet attribut ou cette méthode ? Appartient-il à chaque objet, ou à toute la classe ? Peut-il encore changer ? Chaque étape répond à une petite partie.

### Ce que tu sauras faire

À la fin de cette leçon, tu sauras :

1. dire si une ligne qui utilise un attribut ou une méthode d'une autre classe compile ;
2. choisir entre `private`, aucun mot, `protected` et `public` ;
3. dire quand un attribut ou une méthode doit être `static` ;
4. distinguer `static` et `final`, ce que les examens testent souvent ;
5. mettre une classe dans un paquetage et utiliser une classe d'un autre paquetage ;
6. écrire le robot du TP 4, avec des constantes et un compteur.

### Étape 1 : l'objet comme une boîte noire

Pense à une machine à café. Tu appuies sur des boutons : « expresso », « ajouter de l'eau ». Tu ne l'ouvres jamais pour bouger les engrenages à la main. Sinon, tu pourrais la casser.

Un objet marche de la même façon :

| Machine à café | Objet Java |
| --- | --- |
| les boutons | ses méthodes `public` |
| les engrenages à l'intérieur | ses attributs `private` |

La liste des boutons est l'**interface** de l'objet. Cacher l'intérieur s'appelle l'**encapsulation**. Le cours donne trois raisons :

1. **Sécurité :** personne à l'extérieur ne peut lire ou changer les données cachées.
2. **Intégrité :** chaque changement passe par une méthode, qui peut d'abord vérifier la valeur.
3. **Travail en équipe :** les autres n'ont besoin que des en-têtes des méthodes. Tu peux changer l'intérieur sans casser leur code.

```java
public class Account {
    private double balance;

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public double getBalance() {
        return balance;
    }
}
```

Depuis une autre classe, `acc.balance = -1000;` est refusé par le compilateur. `acc.deposit(-1000)` compile, mais la méthode ignore le mauvais montant. L'argent reste en sécurité.

<details><summary>Essaie : pourquoi un setter qui vérifie sa valeur est-il plus sûr qu'un attribut public ?</summary>

Un attribut public peut recevoir n'importe quelle valeur, de n'importe où, même absurde. Un setter fait d'abord ta vérification et peut refuser une mauvaise valeur.

</details>

### Étape 2 : les paquetages, des dossiers de classes

Un **paquetage** (package) est un dossier de classes qui vont ensemble. Les classes de Java sont rangées en paquetages : `java.util` contient les listes et les dates, `java.io` contient les fichiers.

| Tu écris | Ça veut dire |
| --- | --- |
| `package pckg1;` en haut d'un fichier | cette classe va dans le dossier `pckg1` |
| aucune ligne `package` | la classe est dans le **paquetage par défaut** : le dossier courant |
| `pack.souspack.exemple` | le dossier `pack/souspack/exemple` |

Pour utiliser une classe d'un autre paquetage, importe-la une fois en haut du fichier :

```java
import pckg1.Point;    // one class
import pckg1.*;        // every class of pckg1
```

Sans `import`, il faut écrire le nom complet à chaque fois : `pckg1.Point p = new pckg1.Point(2, 5);`.

Un paquetage est importé automatiquement : `java.lang`. C'est pourquoi `String`, `Math` et `System` n'ont besoin d'aucun `import`.

<details><summary>Essaie : un fichier commence par package geo; et déclare class Cercle. Dans quel dossier est le fichier ?</summary>

Dans le dossier `geo`, sous le nom `geo/Cercle.java`.

</details>

### Étape 3 : les quatre niveaux d'accès

Chaque attribut et chaque méthode a un niveau d'accès. Il dit **qui** peut l'utiliser. Il y en a quatre, du plus fermé au plus ouvert :

| Mot-clé | Qui peut l'utiliser |
| --- | --- |
| `private` | seulement la classe elle-même |
| aucun mot | toutes les classes du **même paquetage** |
| `protected` | le même paquetage, **plus** les sous-classes des autres paquetages |
| `public` | tout le monde |

Le cours montre la même chose avec un tableau de oui et de non :

| Mot-clé | Même classe | Même paquetage | Sous-classe, autre paquetage | Autre paquetage |
| --- | --- | --- | --- | --- |
| `private` | oui | non | non | non |
| (aucun) | oui | oui | non | non |
| `protected` | oui | oui | oui | non |
| `public` | oui | oui | oui | oui |

Le piège : **aucun mot ne veut pas dire public**. Ça veut dire « seulement mon paquetage ».

La classe elle-même a aussi un niveau, séparé de celui de ses membres. Une `public class` peut être utilisée partout (avec un `import`). Une classe sans mot ne peut être utilisée que dans son paquetage.

```java
package pckg1;
public class A {
    void f1() { }           // no keyword: only inside pckg1
    public void f2() { }    // everyone
}
```

```java
package pckg2;
import pckg1.A;

class B {
    void g() {
        A a = new A();      // OK: class A is public
        a.f2();             // OK: f2 is public
        a.f1();             // error: f1 has no keyword, and B is in another package
    }
}
```

<details><summary>Essaie : vrai ou faux, « une classe dont tous les attributs sont privés ne peut pas être publique » ?</summary>

Faux. Le niveau de la classe et celui de ses attributs sont séparés. Une classe `public` avec des attributs `private` est le cas normal.

</details>

### Étape 4 : le détail de protected

`protected` sert à l'héritage, qui a sa propre leçon. Voici le seul détail que les examens testent.

Disons que la classe `A` du paquetage `p1` a `protected int w;`. La classe `C` du paquetage `p2` hérite de `A`.

| Ligne dans C | Compile ? | Pourquoi |
| --- | --- | --- |
| `w = 5;` | oui | `C` utilise son propre `w` hérité |
| `this.w = 5;` | oui | même chose |
| `new A().w = 5;` | non | le `w` d'un autre objet, vu depuis un autre paquetage |

Donc une sous-classe d'un autre paquetage peut toucher l'attribut protégé **d'elle-même**, pas celui d'un autre objet `A`.

<details><summary>Essaie : dans la même situation, est-ce que new C().w = 5; écrit dans C compile ?</summary>

Oui. L'objet est un `C`, du même genre que la classe qui contient le code, donc ça compte comme un accès par héritage.

</details>

### Étape 5 : les attributs static, une seule copie pour tous

Imagine une salle de classe. Chaque élève a son propre cahier. Mais il n'y a qu'un seul tableau au mur, et tout le monde voit le même tableau.

| Salle de classe | Java |
| --- | --- |
| le cahier de chaque élève | un attribut normal : un par objet |
| le tableau au mur | un attribut `static` : un pour toute la classe |

Un attribut normal est une **variable d'instance**. Un attribut `static` est une **variable de classe**. L'exemple du cours met les deux dans une même classe :

```java
class BankAccount {
    int solde;               // one per account
    static int soldePrim;    // one for all accounts

    void deposit(int amount) {
        solde += amount;
        soldePrim += amount;
    }
}
```

```java
BankAccount c1 = new BankAccount();
BankAccount c2 = new BankAccount();
c1.deposit(100);
c2.deposit(50);
```

Après ces lignes :

| Variable | Valeur | Pourquoi |
| --- | --- | --- |
| `c1.solde` | 100 | seul `c1` a reçu 100 |
| `c2.solde` | 50 | seul `c2` a reçu 50 |
| `BankAccount.soldePrim` | 150 | les deux dépôts vont dans la même case partagée |

On utilise un attribut static avec le **nom de la classe** : `BankAccount.soldePrim`. Il existe dès que Java charge la classe, même avant qu'un objet soit créé.

L'usage le plus courant est un compteur d'objets :

```java
public class Etudiant {
    private static int leNombreEtudiants = 0;

    public Etudiant() {
        leNombreEtudiants++;
    }
}
```

Chaque `new Etudiant()` exécute le constructeur, qui ajoute 1 au seul compteur partagé.

<details><summary>Essaie : on crée trois objets Etudiant. Que vaut leNombreEtudiants ? Et sans static ?</summary>

Avec `static`, il vaut 3 : un seul compteur partagé, augmenté trois fois. Sans `static`, chaque étudiant a son propre compteur, augmenté une fois, donc chacun vaut 1.

</details>

### Étape 6 : les méthodes static, sans objet

Une méthode marquée `static` est une **méthode de classe**. On l'appelle avec le nom de la classe, sans créer d'objet :

```java
public static int nombreEtudiants() {
    return leNombreEtudiants;
}

int n = Etudiant.nombreEtudiants();
```

Tu en connais déjà : `Math.sqrt(16)` donne 4.0, et `Math.max(3, 7)` donne 7. Personne n'écrit `new Math()`.

Comme il n'y a peut-être aucun objet, une méthode static n'a **pas de `this`**. Elle ne peut donc pas utiliser directement un attribut normal ou appeler une méthode normale :

```java
public class S {
    int x = 5;

    static int f() {
        return x;   // error: non-static variable x cannot be referenced from a static context
    }
}
```

La règle du cours : rends une méthode `static` seulement si son travail ne dépend pas d'un objet précis. « Combien d'étudiants existent ? » convient. « Change le nom de cet étudiant » ne convient pas.

Cela explique une surprise fréquente : `main` est `static`. Donc dans `main`, crée d'abord un objet, puis appelle ses méthodes.

<details><summary>Essaie : une méthode qui calcule la moyenne de deux nombres donnés en paramètres doit-elle être static ? Et une méthode qui rend la moyenne d'un étudiant ?</summary>

La première peut être static : elle n'a besoin que de ses paramètres. La seconde non : elle lit les notes d'un étudiant précis, donc il lui faut un objet.

</details>

### Étape 7 : final, la valeur qui ne peut plus changer

`final` veut dire « fixé pour de bon ». Il marche à trois endroits :

| `final` sur | Sens |
| --- | --- |
| une variable | elle reçoit une valeur une fois, puis ne change plus |
| une méthode | les sous-classes ne peuvent pas la réécrire |
| une classe | personne ne peut en hériter (`String` est final) |

Une constante partagée utilise **les deux** mots : `static` pour une seule copie, `final` pour qu'elle ne change jamais. Par habitude, son nom s'écrit en majuscules.

```java
public static final String LE_NOM = "inconnu";

String s = Etudiant.LE_NOM;    // from another class
```

Voici maintenant la confusion que les examens adorent :

| Mot | Question à laquelle il répond | La valeur peut-elle changer ? |
| --- | --- | --- |
| `static` | une copie ou une par objet ? | oui |
| `final` | fixée ou non ? | non |

Le compteur d'étudiants est `static` mais pas `final` : il est partagé, et il augmente.

<details><summary>Essaie : vrai ou faux, « un attribut est déclaré static quand sa valeur ne doit pas changer » ?</summary>

Faux. C'est `final`. `static` veut dire une seule copie partagée par toute la classe, et sa valeur peut changer.

</details>

### Étape 8 : this, un petit rappel

`this` veut dire « l'objet qui exécute ce code ». Il a deux usages, déjà vus dans la leçon sur les classes :

```java
public Date(int j, int m, int a) {
    this.j = j;        // 1. field j = parameter j
    this.m = m;
    this.a = a;
}

public Date() {
    this(1, 1, 1900);  // 2. call the other constructor, on the first line only
}
```

Deux règles :

1. `this(...)` doit être la **première** ligne d'un constructeur. (Java 25 a assoupli cette règle, mais le cours et ses examens utilisent celle-ci.)
2. `this` ne peut pas apparaître dans une méthode `static` : il n'y a peut-être aucun objet courant.

<details><summary>Essaie : un constructeur affiche d'abord un message, puis appelle this(0, 0). Est-ce que ça compile ?</summary>

Non. `this(...)` doit être la première instruction. Le compilateur dit que l'appel à `this` doit être la première instruction.

</details>

### Méthode pour l'examen : est-ce que cet accès compile ?

Pour une ligne comme `obj.membre` écrite dans la classe `K` :

1. Trouve où `membre` est déclaré, et son mot-clé.
2. `public` : oui.
3. `private` : seulement si `K` est cette même classe.
4. Aucun mot : seulement si `K` est dans le même paquetage.
5. `protected` : si même paquetage, oui. Sinon, seulement quand `K` est une sous-classe qui utilise son propre membre hérité.
6. Vérifie aussi la classe : si la classe elle-même n'a aucun mot, les autres paquetages ne peuvent même pas la nommer.

### Méthode pour l'examen : static ou pas ?

Demande-toi, pour chaque attribut ou méthode : « Est-ce que ça dépend d'un objet précis ? »

| Réponse | Choisis |
| --- | --- |
| oui : chaque objet a sa propre valeur | normal (pas de `static`) |
| non : une valeur pour tous, ou un compteur | `static` |
| non, et ça ne doit jamais changer | `static final`, nom en majuscules |

### Exercice type examen, résolu lentement

**Énoncé (TP 4, exercice 1).** Un robot a une position `x, y` (entiers) et une orientation de 1 à 4 : 1 nord, 2 est, 3 sud, 4 ouest. Il peut tourner à droite, tourner à gauche et avancer de `d` pas. Il peut s'afficher. Compte aussi combien de robots ont été créés.

La feuille de TP imprime « 3 pour Est » par erreur. L'ordre voulu est nord 1, est 2, sud 3, ouest 4.

**Décision 1 : des constantes pour les quatre directions.** Écrire `orientation == 3` ne dit rien au lecteur. `orientation == SUD` le dit. Ces valeurs sont les mêmes pour tous les robots et ne changent jamais, donc elles sont `public static final`.

**Décision 2 : les attributs.** Chaque robot a sa propre position et sa propre orientation : des attributs normaux `private`. Le compteur est un seul pour tous les robots : `private static`.

**Décision 3 : deux constructeurs.** Un complet, qui ajoute aussi 1 au compteur. Un sans paramètre, qui appelle le complet avec `this(0, 0, NORD)`. Comme il passe par le complet, il augmente aussi le compteur.

**Décision 4 : tourner à droite.** Nord → est → sud → ouest → nord veut dire 1 → 2 → 3 → 4 → 1. La formule `orientation % 4 + 1` le fait. Vérifie chaque valeur :

| orientation | `% 4` | `+ 1` |
| --- | --- | --- |
| 1 | 1 | 2 |
| 2 | 2 | 3 |
| 3 | 3 | 4 |
| 4 | 0 | 1 |

**Décision 5 : tourner à gauche.** 1 → 4 → 3 → 2 → 1. La formule `(orientation + 2) % 4 + 1` le fait :

| orientation | `+ 2` | `% 4` | `+ 1` |
| --- | --- | --- | --- |
| 1 | 3 | 3 | 4 |
| 2 | 4 | 0 | 1 |
| 3 | 5 | 1 | 2 |
| 4 | 6 | 2 | 3 |

Si les formules te font peur, un `switch` avec quatre cas est aussi correct.

**Décision 6 : avancer.** Nord ajoute à `y`, sud enlève à `y`, est ajoute à `x`, ouest enlève à `x`.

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

    public int getX() {
        return x;
    }

    public int getY() {
        return y;
    }

    public void afficher() {
        String[] noms = {"", "Nord", "Est", "Sud", "Ouest"};
        System.out.println("(" + x + ", " + y + ") " + noms[orientation]);
    }
}
```

**Décision 7 : le tester, et le suivre à la main.**

```java
public class TestRobot {
    public static void main(String[] args) {
        Robot r = new Robot();
        r.avancer(3);
        r.tournerADroite();
        r.avancer(2);
        r.tournerAGauche();
        r.tournerAGauche();
        r.avancer(5);
        r.afficher();

        Robot r2 = new Robot(1, 1, Robot.SUD);
        r2.afficher();
        System.out.println(Robot.getNbRobots());
    }
}
```

| Ligne | x | y | direction |
| --- | --- | --- | --- |
| `new Robot()` | 0 | 0 | Nord |
| `avancer(3)` | 0 | 3 | Nord |
| `tournerADroite()` | 0 | 3 | Est |
| `avancer(2)` | 2 | 3 | Est |
| `tournerAGauche()` deux fois | 2 | 3 | Ouest |
| `avancer(5)` | -3 | 3 | Ouest |

L'écran montre :

```text
(-3, 3) Ouest
(1, 1) Sud
2
```

La dernière ligne vaut 2 car chaque `new Robot` a ajouté 1 au seul compteur partagé.

### Méthode pour l'examen : vrai ou faux sur un mot-clé

1. **Souligne le mot-clé** dans l'affirmation.
2. **Dis son vrai sens.** `static` : partagé par la classe. `final` : ne peut pas changer (une valeur), ne peut pas être redéfinie (une méthode), ne peut pas être héritée (une classe). `private` : cette classe seulement. Sans mot-clé : même paquetage. `abstract` : pas de `new`. `Object` : le parent de toutes les classes.
3. **Cherche un échange.** `static` pour `final`, sous-classe pour superclasse, accès de la classe pour accès des champs.
4. **Réponds, puis corrige.** Si l'affirmation est fausse, écris la bonne version en une ligne.

<details><summary>Essaie : vrai ou faux ? (a) « Une méthode statique peut lire directement un champ d'instance. » (b) « Un constructeur peut être private. » (c) « final int[] t = {1, 2}; t[0] = 9; ne compile pas. »</summary>

(a) Faux : une méthode statique n'a pas d'objet courant, donc elle ne peut pas utiliser `this` ni les champs d'instance directement. (b) Vrai : alors seule la classe elle-même appelle `new`. (c) Faux : `final` fige la référence `t`, pas les cases, donc `t[0] = 9;` compile. Seul `t = new int[3];` est refusé.

</details>

### À retenir

- Attributs `private`, méthodes utiles aux autres `public`.
- Aucun mot veut dire « même paquetage seulement », pas public.
- `protected` ajoute les sous-classes des autres paquetages, par leur propre membre hérité.
- `static` veut dire une seule copie pour toute la classe. On l'appelle avec le nom de la classe.
- Une méthode `static` n'a pas de `this` et ne peut pas utiliser directement les attributs normaux.
- `final` veut dire que ça ne peut plus changer. Une constante est `public static final`, en majuscules.
- `this(...)` doit être la première ligne d'un constructeur.
- Identifiant unique : `private static int compteur` plus `private final int id`, rempli dans le constructeur avec `this.id = ++compteur;`.
- `final` sur une variable objet fige la référence, pas l'objet.
- `abstract` et `final` ne vont jamais ensemble.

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

Q: Comment donner automatiquement un numéro unique à chaque objet ?
A: Un `private static int compteur = 0;` partagé, un `private final int id;`, et `this.id = ++compteur;` dans le constructeur.

Q: `int k = 0; int x = k++;` Que vaut x ? Et avec `++k` ?
A: `k++` donne l'ancienne valeur, donc x vaut 0. `++k` ajoute d'abord, donc il donnerait 1.

Q: `final Point p = new Point(); p.setX(5);` Est-ce que ça compile ?
A: Oui. `final` fige la référence : `p = new Point();` est refusé, mais l'objet lui-même peut changer.

Q: Une classe peut-elle être `abstract` et `final` ?
A: Non. Une classe abstraite doit être héritée et une classe finale ne peut pas l'être : « illegal combination of modifiers ».

Q: Vrai ou faux : « un constructeur peut être private ».
A: Vrai. Alors seule la classe elle-même peut appeler `new`, par exemple depuis une méthode statique.

Q: Quels modificateurs ne vont jamais avec `abstract` sur une méthode ?
A: `static`, `private` et `final`. Le compilateur dit « illegal combination of modifiers ».

Q: Que veulent dire `native` et `synchronized` sur une méthode ?
A: `native` : écrite dans un autre langage. `synchronized` : un seul thread à la fois l'exécute.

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

### Une classe a `private static int compteur = 0;` et `private static int id;`. Son constructeur fait `compteur++; id = compteur;`. On crée trois objets. Quel identifiant affiche chacun ?
- [ ] 1, 2 et 3
- [x] 3, 3 et 3
- [ ] 0, 1 et 2
> `id` est statique, donc il n'y a qu'une copie pour toute la classe. Chaque nouvel objet l'écrase, et les trois lisent la dernière valeur, 3.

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
