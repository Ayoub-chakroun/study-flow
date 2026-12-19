---
id: inheritance-polymorphism
title: Héritage, polymorphisme et interfaces
lang: fr
---

## Learn

Un `Etudiant` est une `Personne` avec quelques choses en plus : un niveau, un numéro d'inscription. Réécrire tout le code de `Personne` dans `Etudiant` copierait chaque bug en double. L'**héritage** permet à `Etudiant` de réutiliser `Personne` et de ne décrire que ce qui change.

Le **polymorphisme** permet ensuite à une seule ligne de code, comme `forme.perimetre()`, de faire ce qu'il faut pour un cercle, un rectangle ou un triangle. Cette leçon va de l'héritage au polymorphisme, puis aux classes abstraites et aux interfaces. C'est le chapitre que les examens testent le plus, avec des questions « qu'affiche ce code ? » et « est-ce que ça compile ? ».

### Deux façons de réutiliser une classe

Le cours distingue deux sortes de réutilisation.

| | Composition | Héritage (extension) |
| --- | --- | --- |
| Relation | « a un » | « est un » |
| En Java | un attribut dont le type est une autre classe | `class B extends A` |
| Exemple | une `Personne` a une `Date` de naissance | un `Etudiant` est une `Personne` |

Pour choisir, dis la phrase à voix haute. « Un étudiant est une personne » est vrai, donc `Etudiant extends Personne`. « Une personne est une date » est faux, mais « une personne a une date de naissance » est vrai, donc `Personne` reçoit un attribut de type `Date`.

```java
public class Personne {
    private String nom;
    private String prenom;
    private Date naissance;           // composition : Personne a une Date

    public Personne(String nom, String prenom, int jour, int mois, int an) {
        this.nom = nom;
        this.prenom = prenom;
        naissance = new Date(jour, mois, an);
    }
}
```

Les diapos donnent aussi aux deux classes une méthode `affiche()`. `Personne.affiche()` affiche le nom, puis demande à sa `Date` de s'afficher avec `naissance.affiche()`. Son `main` crée `new Personne("TOUNSI", "Mohamed", 12, 5, 1960)` et appelle `affiche()`, ce qui affiche :

```
Identité Personne : 
TOUNSI Mohamed
12/5/1960
```

La personne n'affiche pas elle-même les attributs de la date. Elle envoie un message à l'objet qu'elle contient : c'est toute l'idée de la composition.

### L'héritage avec extends

La sous-classe nomme sa superclasse avec `extends` :

```java
class Personne {
    protected String nom;

    Personne(String nom) {
        this.nom = nom;
    }
    void afficher() {
        System.out.println(nom);
    }
}

class Etudiant extends Personne {
    private int niveau;

    Etudiant(String nom, int niveau) {
        super(nom);             // construire d'abord la partie Personne
        this.niveau = niveau;
    }
}
```

Ce que la sous-classe reçoit et ce qu'elle peut faire :

- Elle hérite de tous les attributs et méthodes de la superclasse. Un `Etudiant` a un `nom` et une méthode `afficher()` sans les écrire.
- Elle peut **ajouter** des attributs et des méthodes, et **redéfinir** des méthodes.
- Elle ne peut **jamais retirer** un attribut ou une méthode.
- Elle ne peut toujours pas toucher directement aux membres `private` de la superclasse. Elle passe par des getters publics, ou la superclasse les déclare `protected`.

Java a un **héritage simple** : une seule superclasse. Une classe sans `extends` hérite de `java.lang.Object`, la racine de toutes les classes. Donc `Etudiant` hérite de `Personne`, qui hérite de `Object`.

### Les constructeurs dans une hiérarchie

Un objet `Etudiant` contient une partie `Personne`. Java construit cette partie d'abord, donc tout constructeur de sous-classe commence par appeler un constructeur de la superclasse.

- `super(...)` appelle un constructeur choisi de la superclasse. Ce doit être la **première** instruction.
- Si tu n'écris pas de `super(...)`, Java insère `super()` à ta place, ce qui appelle le constructeur **sans paramètres** de la superclasse.

Ce `super()` caché explique les quatre cas du cours :

| La superclasse `A` a | La sous-classe `B` a | Résultat |
| --- | --- | --- |
| aucun constructeur | aucun constructeur | OK : les deux constructeurs par défaut s'exécutent |
| `A()` et `A(int)` | aucun constructeur | OK : le constructeur par défaut de `B` appelle `A()` |
| seulement `A(int)` | aucun constructeur | **erreur de compilation** : `A()` n'existe pas |
| seulement `A(int)` | `B() { super(5); }` | OK : l'appel est explicite |

Le DS 2025 utilisait le troisième cas. `Shape` n'avait que `Shape(String color)`, et le constructeur de la sous-classe n'appelait pas `super(...)`, donc le programme ne compilait pas.

La construction se fait toujours de haut en bas. Avec `LivreNumerique extends Livre extends Document`, `new LivreNumerique()` exécute `Document()`, puis `Livre()`, puis `LivreNumerique()`.

<details><summary>Vérifie-toi (examen 2026) : qu'affiche <code>new Enfant()</code> ?</summary>

```java
class Parent {
    public Parent() { System.out.print("A"); }
}
class Enfant extends Parent {
    public Enfant(int x) { System.out.print("B"); }
    public Enfant() {
        this(123);
        System.out.print("C");
    }
}
```

`ABC`. `Enfant()` appelle d'abord `Enfant(int)` grâce à `this(123)`. Ce constructeur n'a pas de `super(...)`, donc Java exécute d'abord `Parent()`, qui affiche A. Puis `Enfant(int)` affiche B, et on revient dans `Enfant()`, qui affiche C.

</details>

### Redéfinir une méthode

Une sous-classe **redéfinit** une méthode en la réécrivant avec la **même signature** : même nom, mêmes paramètres. Écris `@Override` au-dessus, et le compilateur vérifiera qu'elle redéfinit vraiment quelque chose.

Dans la nouvelle version, `super.methode()` appelle toujours la version de la superclasse. Le compteur du cours qui ne dépasse jamais un maximum :

```java
public class Compteur {
    private int valeur;
    public void inc() { valeur++; }
    public void dec() { valeur--; }
    public int vaut() { return valeur; }
}

public class CompteurControle extends Compteur {
    private int maxval;

    public CompteurControle(int maxval) {
        super();
        this.maxval = maxval;
    }

    @Override
    public void inc() {
        if (vaut() < maxval) {
            super.inc();        // réutiliser l'incrément du parent
        }
    }
}
```

Avec `maxval = 2`, trois appels à `inc()` laissent la valeur à 2. `dec()` est hérité sans changement. Le test du cours, `TestCompteurControle`, crée un compteur de maximum 6, appelle deux fois `inc()` et deux fois `dec()`, et affiche `valeur : 2`, puis `valeur : 0`.

Les règles de la redéfinition :

- Une redéfinition **ne peut pas réduire l'accès**. Une méthode `public` ne peut pas devenir `private` ou paquetage dans la sous-classe.
- Une méthode `final` ne peut pas être redéfinie. Une classe `final` ne peut pas du tout être héritée.
- Une méthode `abstract` **doit** être redéfinie par chaque sous-classe concrète.

Ne confonds pas ces deux mots proches :

| | Redéfinition (overriding) | Surcharge (overloading) |
| --- | --- | --- |
| Où | dans une sous-classe | dans la même classe (ou une sous-classe) |
| Signature | la même | même nom, paramètres différents |
| Choisie | à l'exécution, selon le type réel de l'objet | à la compilation, selon les arguments |

**Les attributs masqués.** Une sous-classe peut aussi déclarer un attribut du même nom qu'un attribut de sa superclasse. Celui de la superclasse est alors masqué, et `super.x` l'atteint. `super.super.x` est une erreur de syntaxe : `super` ne remonte que d'un niveau. Le cast `((A) this).x` atteint un attribut plus haut. Un cast ne change jamais la méthode exécutée : `((B) this).m()` exécute toujours le `m()` de l'objet. Les attributs suivent le type déclaré ; les méthodes suivent le type réel.

<details><summary>Vérifie-toi (exemple du cours, diapo 16, fourni l'an dernier sous le nom <code>HeritageEtMasquage.java</code>) : qu'affiche <code>main</code> ?</summary>

```java
class A {
    int x = 5;
    void m() { System.out.println("méthode m() de A"); }
}

class B extends A {
    int x = 10;
    void m() { System.out.println("méthode m() de B"); }
}

class C extends B {
    int x = 15, a;
    final void m() { System.out.println("méthode m() de C"); }

    void test() {
        System.out.println("------test--------");
        a = super.x;        // 10, le x de B
        a = ((B) this).x;   // 10, le x de B
        a = ((A) this).x;   // 5, le x de A
        super.m();          // le m() de B
        ((B) this).m();     // le m() de C, pas celui de B
    }
}

public class HeritageEtMasquage {
    public static void main(String[] args) {
        B b = new B();
        C c = new C();
        ((A) b).m();
        ((A) c).m();
        ((B) c).m();
        c.test();
    }
}
```

L'exécution réelle affiche :

```
méthode m() de B
méthode m() de C
méthode m() de C
------test--------
méthode m() de B
méthode m() de C
```

Les trois casts de `main` ne changent que le type déclaré, donc chaque objet exécute toujours son propre `m()`. Dans `test()`, `super.m()` est le seul appel qui atteint la version du parent. Les lignes sur les attributs n'affichent rien, mais elles montrent l'autre règle : `a` reçoit 10, 10, puis 5, car un cast change bien l'attribut lu.

</details>

### Le polymorphisme : type déclaré et type réel

Une variable de type `Personne` peut contenir un `Etudiant`, car un étudiant est une personne. Chaque ligne avec des objets fait donc intervenir deux types :

- le **type déclaré**, écrit dans le code : `Personne` dans `Personne p` ;
- le **type réel**, la classe utilisée avec `new` : `Etudiant`.

Le compilateur ne connaît que le type déclaré. Il vérifie que la méthode existe dans `Personne`. À l'exécution, Java regarde l'objet réel et exécute **sa** version de la méthode. C'est la **liaison dynamique**.

```java
Personne p = new Etudiant("Sami", 2);
p.afficher();     // exécute afficher() de Etudiant si Etudiant la redéfinit
```

La force de ce mécanisme : une seule boucle traite tous les genres d'objets de la même façon.

```java
Shape[] shapes = { new Circle(2), new Rectangle(2, 3), new Circle(5) };
double somme = 0;
for (Shape s : shapes) {
    somme += s.perimeter();     // chaque objet exécute son propre perimeter()
}
```

Aucun `if` sur le genre de forme n'est nécessaire. Ajouter plus tard une classe `Triangle` ne change pas cette boucle.

La règle d'affectation : le type réel doit être le type déclaré ou une de ses sous-classes.

```java
Point p1 = new Point();          // OK
Point p2 = new PointCol();       // OK : un point coloré est un point
PointCol p3 = new Point();       // erreur de compilation : un point n'est pas toujours coloré
```

### Le cast et instanceof

Monter dans la hiérarchie (de la sous-classe vers la superclasse) est automatique. Descendre demande un cast explicite, et Java le vérifie à l'exécution.

```java
class X { void do1() { } }
class Y extends X { void do2() { } }

X x = new Y();
x.do2();            // erreur de compilation : le type déclaré X n'a pas de do2()
((Y) x).do2();      // OK : l'objet est vraiment un Y
```

Un cast peut échouer de deux façons différentes :

- **Erreur de compilation** : les deux classes n'ont aucun lien. `(C) b`, quand `B` et `C` ne sont pas sur une même ligne d'héritage, ne peut jamais marcher.
- **Erreur d'exécution** : les classes sont liées, donc le compilateur accepte, mais l'objet réel n'est pas de ce type. `B x = (B) new A();` lève une `ClassCastException`.

Le fichier `ExemplesDeCours/ch4/ExemplePoint3D.java` du dépôt du cours montre le cas à l'exécution. `Point3D extends Point2D`, et `main` fait ceci :

```java
Point2D m = new Point2D(1, 2);
Point3D p = (Point3D) m;    // compile : Point3D est une sous-classe de Point2D
p.getR();
```

Ça compile, puis l'exécution réelle s'arrête sur le cast :

```
Exception in thread "main" java.lang.ClassCastException: class Point2D cannot be cast to class Point3D (Point2D and Point3D are in unnamed module of loader 'app')
	at ExemplePoint3D.main(ExemplePoint3D.java:6)
```

L'objet construit par `new` est un simple `Point2D`. Il n'a pas de `z`, donc aucun cast ne peut en faire un `Point3D`. Les diapos disent la même chose avec `Point` et sa sous-classe `Polar`, qui ajoute `getR()` :

| Code | Résultat |
| --- | --- |
| `Point m = new Polar(3, 4); m.getR();` | erreur de compilation : le type déclaré `Point` n'a pas de `getR()` |
| `Point m = new Point(3, 4); Polar p = (Polar) m;` | compile, puis `ClassCastException` à l'exécution |
| `Point m = new Polar(3, 4); Polar p = (Polar) m; p.getR();` | OK : l'objet est vraiment un `Polar` |

`instanceof` demande si un objet est une instance d'une classe ou d'une de ses sous-classes. Teste avant de descendre :

```java
Ellipse e = new Ellipse(2.0, 4.0);
Circle c = new Circle(2.0);          // Circle extends Ellipse
e instanceof Circle;     // false
c instanceof Ellipse;    // true : un cercle est une ellipse
e = c;                   // OK : cast vers le haut
e instanceof Circle;     // maintenant true : l'objet réel est un Circle
```

<details><summary>Vérifie-toi (examen 2026) : avec <code>class B extends A</code> et une classe <code>C</code> sans lien, lesquelles compilent : <code>A x = b;</code>, <code>B x = a;</code>, <code>B x = (B) a;</code>, <code>C x = (C) b;</code> ?</summary>

- `A x = b;` compile et s'exécute : cast vers le haut.
- `B x = a;` est une erreur de compilation : un `A` n'est pas toujours un `B`.
- `B x = (B) a;` compile, mais lève une `ClassCastException` car l'objet est un vrai `A`.
- `C x = (C) b;` est une erreur de compilation : `B` et `C` n'ont aucun lien.

</details>

### Les classes abstraites

Parfois, la superclasse ne peut pas encore écrire une méthode. Toute forme a un périmètre, mais `Shape` ne sait pas quelle formule utiliser. Elle déclare la méthode **abstraite** : une signature sans corps, terminée par `;`.

```java
public abstract class Shape {
    private Point position;

    public Point getPosition() { return position; }   // une méthode normale
    public abstract double perimeter();               // sans corps
}

public class Circle extends Shape {
    private double r;
    public Circle(double r) { this.r = r; }

    @Override
    public double perimeter() {
        return 2 * Math.PI * r;
    }
}
```

Les règles du cours :

- Une classe qui a une méthode abstraite doit être déclarée `abstract`.
- Une classe abstraite **ne peut pas être instanciée** : `new Shape()` ne compile pas.
- Elle peut quand même avoir des attributs, des méthodes normales et des **constructeurs**. Les sous-classes les appellent avec `super(...)`.
- Une sous-classe qui n'implémente pas toutes les méthodes abstraites doit être abstraite elle aussi.
- Une méthode abstraite ne peut être ni `static`, ni `private`, ni `final`, car chacun de ces mots empêche la redéfinition. Une classe ne peut pas être à la fois `abstract` et `final`.

### Les interfaces

Une **interface** est une simple liste de services : des signatures de méthodes qu'une classe promet de fournir. Une classe l'**implémente** et doit donner un corps à chaque méthode.

```java
interface Drawable {
    void draw();
}

class Circle extends Shape implements Drawable {
    // perimeter() comme avant
    @Override
    public void draw() { /* ... */ }
}
```

Les règles à connaître :

- Les méthodes d'une interface sont `public`, même si tu ne l'écris pas. La méthode qui les implémente doit donc être `public` aussi.
- Les attributs d'une interface sont des constantes : `public static final`.
- Une classe hérite d'**une** classe mais peut implémenter **plusieurs** interfaces : `class Canard extends Animal implements Volant, Nageant`.
- Une interface peut hériter de **plusieurs** interfaces : `interface Z extends X, Y`.
- On ne peut pas créer un objet d'une interface, mais on peut déclarer une variable de type interface : `Drawable d = new Circle(2);`.

**La même méthode dans deux interfaces.** Le cours se demande ce qui se passe quand `class Z implements X, Y` et que les deux interfaces déclarent une méthode `f`. Il y a trois cas, tous vérifiés avec le compilateur :

| Dans `X` | Dans `Y` | Ce que `Z` doit faire |
| --- | --- | --- |
| `int f(int i);` | `int f(int i);` | écrire **un seul** `f`, qui sert aux deux |
| `void f(char c);` | `int f(int i);` | écrire **deux** `f`, un par liste de paramètres (surcharge) |
| `void f(int i);` | `int f(int i);` | impossible : mêmes paramètres, types de retour différents, donc `Z` ne compile pas |

Dans le troisième cas, le compilateur dit `f(int) in Z cannot implement f(int) in Y`. Une même méthode ne peut pas renvoyer à la fois `void` et `int`.

Les interfaces ont évolué avec les versions de Java :

| Version de Java | Ce qu'une interface peut contenir |
| --- | --- |
| jusqu'à 7 | des méthodes abstraites et des constantes seulement |
| 8 | aussi des méthodes `default` (avec un corps) et des méthodes `static` |
| 9 et après | aussi des méthodes `private` |

Le zoo du TP 7 montre les interfaces et `instanceof` ensemble :

```java
Animal[] zoo = { new Aigle(), new Canard(), new Dauphin() };
for (Animal a : zoo) {
    a.crier();                                  // tout animal peut crier
    if (a instanceof Volant) {
        ((Volant) a).voler();                   // seulement ceux qui volent
    }
    if (a instanceof Nageant) {
        ((Nageant) a).nager();                  // seulement ceux qui nagent
    }
}
```

**Classe abstraite ou interface ?** Prends une classe abstraite quand les sous-classes partagent du code ou des attributs : chaque `Animal` a un nom et la même méthode `afficherInfo()`. Prends une interface pour une capacité que des classes sans lien peuvent avoir : un canard et un avion peuvent tous deux voler.

<details><summary>Vérifie-toi (examen 2026) : vrai ou faux ? « Une classe abstraite peut être instanciée. » « On peut définir un ou plusieurs constructeurs dans une classe abstraite. »</summary>

La première est fausse : `new` sur une classe abstraite ne compile pas. La seconde est vraie : ses constructeurs s'exécutent quand une sous-classe appelle `super(...)`.

</details>

### Méthodes default, static et private dans une interface

Jusqu'à Java 7, une interface ne contenait que des méthodes abstraites et des constantes. Depuis Java 8, elle peut aussi contenir des méthodes **avec un corps**. Le cours donne un exemple de chaque sorte.

Une méthode **default** est une version toute prête que reçoit chaque classe qui implémente l'interface :

```java
interface Vehicule {
    default void demarrer() {
        System.out.println("Le véhicule démarre");
    }
}

class Moto implements Vehicule { }       // garde la version default

class Camion implements Vehicule {
    @Override
    public void demarrer() {              // la remplace
        System.out.println("Le camion démarre lentement");
    }
}
```

`new Moto().demarrer()` affiche `Le véhicule démarre`. `new Camion().demarrer()` affiche `Le camion démarre lentement`, tout comme `Vehicule v = new Camion(); v.demarrer();`. La liaison dynamique marche exactement comme avec une classe : c'est la version de l'objet réel qui s'exécute.

Les méthodes default permettent d'ajouter une méthode à une interface sans casser les classes qui l'implémentent déjà. Ces classes reçoivent simplement la version default.

Une méthode **static** appartient à l'interface seule. On l'appelle avec le nom de l'interface :

```java
interface Outils {
    static void afficherInfo() {
        System.out.println("Interface d'outils");
    }
}

Outils.afficherInfo();     // Interface d'outils
```

Contrairement à une méthode static de classe, elle n'est **pas** héritée. Si une classe `Marteau` implémente `Outils`, `Marteau.afficherInfo()` et `new Marteau().afficherInfo()` donnent tous deux `cannot find symbol`.

Depuis Java 9, une méthode **private** permet aux méthodes default de partager du code. Seule l'interface elle-même peut l'appeler :

```java
interface Calculatrice {
    private void log(String message) {
        System.out.println("Log: " + message);
    }

    default void addition(int a, int b) {
        log("Addition appelée");
        System.out.println(a + b);
    }
}
```

Une classe qui implémente `Calculatrice` et appelle `addition(2, 3)` affiche `Log: Addition appelée`, puis `5`.

### Plusieurs parents : l'héritage en diamant

**Pourquoi Java refuse deux classes mères.** Imagine `class Lion extends Carnivore, Animal`, où les deux parents écrivent `manger()` différemment. Java ne pourrait pas décider quel corps exécute un lion. Une classe a donc exactement une classe mère.

**Comment les interfaces contournent le problème.** Le cours montre cette forme, appelée diamant parce que deux chemins mènent de la classe du bas jusqu'à `Personne` :

```java
interface Personne { }
interface Chercheur extends Personne { }
class Enseignant implements Personne { }
class EnseignantChercheur extends Enseignant implements Chercheur { }
```

<figure class="fig">
<svg viewBox="0 0 340 341" role="img" aria-label="EnseignantChercheur atteint Personne par deux chemins">
<rect class="f-a" x="85" y="2" width="170" height="65" rx="10"/>
<text class="f-c f-b" x="170" y="28.6">Personne</text>
<text class="f-xs" x="170" y="51.4">interface</text>
<rect class="f-box" x="6" y="137" width="156" height="65" rx="10"/>
<text class="f-c f-b" x="84" y="163.6">Enseignant</text>
<text class="f-xs" x="84" y="186.4">classe</text>
<rect class="f-a" x="178" y="137" width="156" height="65" rx="10"/>
<text class="f-c f-b" x="256" y="163.6">Chercheur</text>
<text class="f-xs" x="256" y="186.4">interface</text>
<rect class="f-box" x="50" y="272" width="240" height="65" rx="10"/>
<text class="f-c f-b" x="170" y="298.6">EnseignantChercheur</text>
<text class="f-xs" x="170" y="321.4">classe</text>
<path class="f-line f-dash" d="M84,135 L134.8,75.1"/>
<polygon class="f-head" points="140.0,69.0 137.5,81.3 128.3,73.5"/>
<path class="f-line" d="M256,135 L205.2,75.1"/>
<polygon class="f-head" points="200.0,69.0 211.7,73.5 202.5,81.3"/>
<path class="f-line" d="M130,270 L88.6,210.6"/>
<polygon class="f-head" points="84.0,204.0 95.2,209.6 85.4,216.5"/>
<path class="f-line f-dash" d="M210,270 L251.4,210.6"/>
<polygon class="f-head" points="256.0,204.0 254.6,216.5 244.8,209.6"/>
<text class="f-xs f-halo f-e" x="98" y="106.5">implements</text>
<text class="f-xs f-halo f-l" x="242" y="106.5">extends</text>
<text class="f-xs f-halo f-e" x="94" y="241.6">extends</text>
<text class="f-xs f-halo f-l" x="246" y="241.6">implements</text>
</svg>
</figure>

<p class="caption">Deux chemins mènent d'EnseignantChercheur jusqu'à Personne.</p>

Le cours donne deux raisons pour lesquelles il n'y a pas de conflit :

- Les attributs de `Personne` sont des constantes (`final`), donc ils ne sont jamais copiés deux fois avec des valeurs différentes.
- Les méthodes de `Personne` reçoivent leur corps à **un** seul endroit, la classe `Enseignant`, et `EnseignantChercheur` peut les redéfinir. `Chercheur` est une interface, donc elle ne peut pas leur donner de corps.

**Quand deux méthodes default se rencontrent.** Les méthodes default ramènent la vieille question : deux interfaces peuvent donner un corps au même en-tête. Java tranche avec trois règles. Ces règles viennent de Java lui-même, pas des diapositives, mais elles expliquent toute trace d'examen sur le sujet.

1. **La classe gagne.** Si la classe mère écrit la méthode, sa version passe avant toute default. Avec `class Animal { public void bouger() { ... "marche" ... } }` et `class Oiseau extends Animal implements Volant`, `new Oiseau().bouger()` affiche `marche`.
2. **L'interface la plus précise gagne.** Si `Rapide extends Volant` et que les deux donnent `bouger()`, une classe qui implémente les deux exécute la version de `Rapide`.
3. **Sinon, la classe doit choisir.** Deux interfaces sans lien avec la même default ne compilent pas tant que la classe ne redéfinit pas la méthode. À l'intérieur, `Nom.super.methode()` appelle une des versions :

```java
interface Volant  { default void bouger() { System.out.println("vole"); } }
interface Nageant { default void bouger() { System.out.println("nage"); } }

class Canard implements Volant, Nageant {
    @Override
    public void bouger() {
        Volant.super.bouger();
        Nageant.super.bouger();
    }
}
```

`new Canard().bouger()` affiche `vole`, puis `nage`. Sans la redéfinition, le compilateur s'arrête sur `types Volant and Nageant are incompatible`.

### Exemple résolu : employés et managers (TP 6)

**Énoncé.** Exercice 1 du TP 6 : un `Employe` a un nom et un salaire, une méthode `afficher()`, et une prime de 5 % du salaire. Un `Manager` est un employé qui dirige aussi un département. Son `afficher()` réutilise l'affichage de l'employé, et sa prime vaut 15 %. On range ensuite un `Manager` dans une variable de type `Employe`, on appelle les deux méthodes, et on explique quelles versions s'exécutent.

**Étape 1 : la superclasse.** Les attributs sont `protected` pour que `Manager` puisse lire le salaire.

```java
public class Employe {
    protected String nom;
    protected double salaire;

    public Employe(String nom, double salaire) {
        this.nom = nom;
        this.salaire = salaire;
    }

    public void afficher() {
        System.out.println(nom + ", salaire " + salaire);
    }

    public double calculerPrime() {
        return salaire * 0.05;
    }
}
```

**Étape 2 : la sous-classe.** `Employe` n'a pas de constructeur sans paramètres, donc `Manager` doit appeler `super(nom, salaire)` en première ligne. Les deux méthodes sont redéfinies, et `afficher()` réutilise la version du parent avec `super.afficher()`.

```java
public class Manager extends Employe {
    private String departement;

    public Manager(String nom, double salaire, String departement) {
        super(nom, salaire);
        this.departement = departement;
    }

    @Override
    public void afficher() {
        super.afficher();
        System.out.println("dirige " + departement);
    }

    @Override
    public double calculerPrime() {
        return salaire * 0.15;
    }
}
```

**Étape 3 : tester à travers une variable de type Employe.**

```java
Employe e = new Employe("Ali", 2000);
Employe m = new Manager("Sara", 4000, "Ventes");

m.afficher();                          // Sara, salaire 4000.0
                                       // dirige Ventes
System.out.println(m.calculerPrime()); // 600.0

Employe[] equipe = { e, m };
double total = 0;
for (Employe x : equipe) {
    total += x.calculerPrime();        // 100.0 + 600.0
}
System.out.println(total);             // 700.0
```

**Étape 4 : répondre aux questions du TP.**

- Quelle version de `afficher()` s'exécute pour `m` ? Celle de `Manager`, car l'objet réel est un `Manager` (liaison dynamique).
- Quelle version de `calculerPrime()` ? Celle de `Manager` aussi : 15 % de 4000 font 600.0.
- Pourquoi peut-on ranger un `Manager` dans une variable `Employe` ? Parce qu'un manager **est un** employé : la sous-classe a tout ce que la superclasse promet.

**Vérifier le résultat.** La prime totale vaut 100 + 600 = 700. La boucle ne demande jamais quel genre d'employé elle tient, et pourtant chacun reçoit le bon taux.

### Schéma d'examen : une interface, un Point et une classe qui range les formes

Le long exercice de l'examen 2026 (13 points) donne une interface `FormeGeometrique` avec `perimetre()` et `surface()`, et une classe `Point`. Il demande ensuite des formes construites dessus. Le scan s'arrête après la première question. Cet exemple couvre donc aussi les questions qui suivent d'habitude : une deuxième forme, et une classe qui range les formes dans un tableau.

**Énoncé.** Avec `FormeGeometrique` et `Point` de l'examen, écris `Rectangle` : un coin `Point`, une largeur et une hauteur. Écris ensuite `Dessin`, qui contient jusqu'à 10 formes, avec `ajouter`, `surfaceTotale()`, `plusGrande()` et `nombreDeCercles()`. Teste avec un cercle de centre (1, 2) et de rayon 3, un rectangle 4 × 2,5 en (0, 0), et un cercle de centre (5, 5) et de rayon 0,5.

**Étape 1 : la forme.** `implements FormeGeometrique` est une promesse : la classe écrit les deux méthodes, chacune `public`. Le coin est un attribut de type `Point`, car un rectangle **a un** coin.

```java
class Rectangle implements FormeGeometrique {
    private Point coin;
    private double largeur;
    private double hauteur;

    public Rectangle(Point coin, double largeur, double hauteur) {
        this.coin = coin;
        this.largeur = largeur;
        this.hauteur = hauteur;
    }

    @Override
    public double perimetre() { return 2 * (largeur + hauteur); }

    @Override
    public double surface() { return largeur * hauteur; }

    @Override
    public String toString() { return "Rectangle " + coin + " " + largeur + "x" + hauteur; }
}
```

`Cercle` s'écrit de la même façon, avec un `Point centre` et un `double rayon`. La correction de l'examen 2026 le montre.

**Étape 2 : la classe qui range les formes.** C'est le même schéma qu'une bibliothèque de livres : un tableau et un compteur. Le type du tableau est l'interface. Un tableau de `FormeGeometrique` peut contenir tout objet dont la classe l'implémente.

```java
class Dessin {
    private FormeGeometrique[] formes = new FormeGeometrique[10];
    private int nb = 0;

    public void ajouter(FormeGeometrique f) {
        if (nb == formes.length) {
            System.out.println("Dessin plein");
        } else {
            formes[nb] = f;
            nb++;
        }
    }

    public double surfaceTotale() {
        double total = 0;
        for (int i = 0; i < nb; i++) {
            total += formes[i].surface();
        }
        return total;
    }

    public FormeGeometrique plusGrande() {
        if (nb == 0) return null;
        FormeGeometrique max = formes[0];
        for (int i = 1; i < nb; i++) {
            if (formes[i].surface() > max.surface()) {
                max = formes[i];
            }
        }
        return max;
    }

    public int nombreDeCercles() {
        int c = 0;
        for (int i = 0; i < nb; i++) {
            if (formes[i] instanceof Cercle) c++;
        }
        return c;
    }
}
```

`formes[i].surface()` compile, car le type déclaré, `FormeGeometrique`, a `surface()`. À l'exécution, c'est la version de l'objet réel qui tourne : la formule du cercle pour un cercle, celle du rectangle pour un rectangle. `instanceof Cercle` teste l'objet réel.

**Étape 3 : le test.**

```java
Dessin d = new Dessin();
d.ajouter(new Cercle(new Point(1, 2), 3));
d.ajouter(new Rectangle(new Point(), 4, 2.5));
d.ajouter(new Cercle(new Point(5, 5), 0.5));
System.out.printf("Surface totale : %.2f%n", d.surfaceTotale());
System.out.println("Plus grande : " + d.plusGrande());
System.out.println("Cercles : " + d.nombreDeCercles());
```

```text
Surface totale : 39.06
Plus grande : Cercle (1.0, 2.0) r=3.0
Cercles : 2
```

Vérifie à la main. Le premier cercle a $\pi \times 3^2 \approx 28{,}27$. Le rectangle a $4 \times 2{,}5 = 10$. Le petit cercle a $\pi \times 0{,}5^2 \approx 0{,}79$. Le total fait environ 39,06, et le premier cercle est le plus grand.

**Le piège du point partagé.** Donne un même objet `Point` à deux formes, puis déplace-le :

```java
Point p = new Point(2, 2);
Rectangle r1 = new Rectangle(p, 1, 1);
Rectangle r2 = new Rectangle(p, 3, 3);
p.setX(10);
System.out.println(r1);
System.out.println(r2);
```

```text
Rectangle (10.0, 2.0) 1.0x1.0
Rectangle (10.0, 2.0) 3.0x3.0
```

Les deux rectangles ont bougé, car leurs deux attributs pointent vers le même objet. Donne à chaque forme son propre `new Point(...)`.

**En une phrase :** une classe qui implémente une interface écrit chacune de ses méthodes en `public` et garde son `Point` comme attribut, et un tableau du type de l'interface permet à une seule boucle d'appeler le bon `surface()` sur chaque forme.

### Erreurs fréquentes

- **Oublier `super(...)` quand le parent n'a pas de constructeur sans paramètres.** Le `super()` caché ne trouve rien, donc le code ne compile pas.
- **Mettre `super(...)` après une autre instruction.** Ce doit être la première ligne.
- **Croire que le type déclaré choisit la méthode redéfinie.** C'est l'objet réel qui choisit. Le type déclaré décide seulement de ce qui compile.
- **Appeler une méthode propre à la sous-classe à travers une variable de la superclasse.** Fais d'abord un cast, après une vérification avec `instanceof`.
- **Faire un cast vers une classe sans lien.** C'est une erreur de compilation, pas d'exécution.
- **Écrire `new` sur une classe abstraite ou une interface.** Instancie plutôt une sous-classe concrète.
- **Implémenter une méthode d'interface sans `public`.** Cela réduirait l'accès, donc le compilateur refuse.
- **Utiliser l'héritage pour une relation « a un ».** Un cercle a un centre ; ce n'est pas un point.
- **Écrire `Math.PI * r ^ 2`.** En Java, `^` n'est pas une puissance. Avec un `double`, ça ne compile pas, et avec un `int`, `3 ^ 2` donne 1. Écris `r * r` ou `Math.pow(r, 2)`.
- **Déclarer `Cercle[]` pour un tableau qui doit contenir toutes les formes.** Utilise le type de l'interface : `FormeGeometrique[]`.
- **Boucler jusqu'à `formes.length` au lieu du compteur.** Les cases vides contiennent `null`, et appeler une méthode sur `null` lève une `NullPointerException`.
- **Donner le même objet `Point` à deux formes.** Déplacer le point déplace les deux formes. Crée un `new Point(...)` pour chacune.

### En une phrase

Une sous-classe réutilise son parent avec `extends` et le construit d'abord avec `super(...)`, et le type réel de l'objet choisit la méthode redéfinie qui s'exécute.

## Learn (beginner)

Cette version part de zéro. L'héritage et le polymorphisme sont le chapitre que les examens testent le plus, avec des questions « qu'affiche ce code ? » et « est-ce que ça compile ? ». Chaque étape ajoute une idée, avec un petit exemple et sa sortie exacte. Suis-les dans l'ordre : chacune utilise la précédente.

### Ce que tu sauras faire

À la fin de cette leçon, tu sauras :

1. choisir entre « est un » (`extends`) et « a un » (un attribut) ;
2. écrire une sous-classe avec son constructeur et `super(...)` ;
3. dire dans quel ordre les constructeurs s'exécutent, et quand un `super(...)` manquant casse le code ;
4. redéfinir une méthode et réutiliser la version du parent avec `super.methode()` ;
5. prévoir quelle méthode s'exécute quand le type de la variable diffère du type de l'objet ;
6. dire quand un cast compile, et quand il plante à l'exécution ;
7. écrire une classe abstraite et une interface, avec des méthodes `default` et `static`.

### Étape 1 : « est un » ou « a un » ?

Il y a deux façons de réutiliser une classe. Pour choisir, dis une phrase à voix haute.

| Phrase | Vraie ? | Java |
| --- | --- | --- |
| « Un étudiant **est une** personne. » | oui | `class Student extends Person` |
| « Une personne **est une** date. » | non | |
| « Une personne **a une** date de naissance. » | oui | un attribut `private Date birth;` dans `Person` |

- « Est un » est l'**héritage**. La nouvelle classe est une sorte particulière de l'ancienne.
- « A un » est la **composition**. La nouvelle classe garde un objet de l'autre classe dans un attribut.

<details><summary>Essaie : une Voiture et un Moteur. extends ou attribut ?</summary>

« Une voiture est un moteur » est faux. « Une voiture a un moteur » est vrai. Donc `Voiture` reçoit un attribut de type `Moteur`.

</details>

### Étape 2 : extends, ce que l'enfant reçoit

La classe enfant nomme son parent avec `extends`. Le parent s'appelle aussi la **classe mère** (superclasse), et l'enfant la **classe fille** (sous-classe).

```java
class Animal {
    protected String nom;

    void manger() {
        System.out.println(nom + " mange");
    }
}

class Chien extends Animal {
    void aboyer() {
        System.out.println(nom + " aboie");
    }
}
```

Un `Chien` a maintenant :

| Membre | D'où il vient |
| --- | --- |
| `nom` | hérité d'`Animal` |
| `manger()` | hérité d'`Animal` |
| `aboyer()` | écrit dans `Chien` |

Quatre règles :

1. L'enfant **reçoit** tous les attributs et toutes les méthodes du parent.
2. L'enfant peut en **ajouter** et **réécrire** des méthodes.
3. L'enfant ne peut **jamais rien enlever**.
4. L'enfant ne peut pas toucher directement aux membres `private` du parent. C'est pourquoi `nom` est `protected` ici.

Java permet **un seul** parent. C'est l'**héritage simple**. Une classe sans `extends` a `Object` pour parent. Donc toute classe finit sous `Object`.

<details><summary>Essaie : une classe peut-elle écrire class C extends A, B ?</summary>

Non. Java ne permet qu'une seule classe mère. (Une classe peut implémenter plusieurs interfaces, comme le montre l'étape 9.)

</details>

### Étape 3 : les constructeurs dans une famille

Un objet `Chien` contient une partie `Animal`. Java construit cette partie **d'abord**. Donc chaque constructeur de l'enfant commence par appeler un constructeur du parent.

- `super(...)` appelle le constructeur du parent que tu choisis. Il doit être sur la **première ligne**.
- Si tu n'écris pas de `super(...)`, Java ajoute en cachette `super();` sans valeurs.

```java
class Vehicule {
    Vehicule() { System.out.print("1"); }
}
class Voiture extends Vehicule {
    Voiture() { System.out.print("2"); }
}
class Taxi extends Voiture {
    Taxi() { System.out.print("3"); }
}
```

`new Taxi()` affiche `123`. Voici pourquoi, dans l'ordre :

1. `Taxi()` commence. Sa première ligne cachée `super();` appelle `Voiture()`.
2. `Voiture()` commence. Son `super();` caché appelle `Vehicule()`.
3. `Vehicule()` affiche `1`, puis se termine.
4. Retour dans `Voiture()`, qui affiche `2`.
5. Retour dans `Taxi()`, qui affiche `3`.

Le parent est toujours fini avant l'enfant. La construction va du haut vers le bas.

**Le piège.** Le `super();` caché a besoin d'un constructeur du parent **sans paramètre**. Si le parent n'en a qu'un avec paramètres, l'enfant ne compile pas :

```java
class A {
    A(int x) { }
}
class B extends A {
    B() { }      // error: hidden super() finds no A()
}
```

La solution est de l'appeler toi-même : `B() { super(5); }`.

| Le parent a | L'enfant a | Résultat |
| --- | --- | --- |
| aucun constructeur | aucun constructeur | OK |
| `A()` et `A(int)` | aucun constructeur | OK : le `super()` caché trouve `A()` |
| seulement `A(int)` | aucun constructeur, ou pas de `super(...)` | **erreur de compilation** |
| seulement `A(int)` | `B() { super(5); }` | OK |

<details><summary>Essaie : Personne a seulement Personne(String nom). Écris la première ligne du constructeur Etudiant(String nom, int niveau).</summary>

`super(nom);`. Elle passe le nom au constructeur de `Personne`, et elle doit venir en premier.

</details>

### Étape 4 : la redéfinition, réécrire une méthode du parent

Un enfant peut **redéfinir** une méthode : l'écrire à nouveau avec le **même nom et les mêmes paramètres**. Alors la version de l'enfant remplace celle du parent pour les objets enfants.

```java
class Animal {
    void parler() {
        System.out.println("...");
    }
}

class Chien extends Animal {
    @Override
    void parler() {
        System.out.println("Ouaf");
    }
}
```

`new Animal().parler()` affiche `...`. `new Chien().parler()` affiche `Ouaf`.

`@Override` est une note pour le compilateur : « vérifie que ceci réécrit vraiment une méthode du parent ». Elle attrape les fautes de frappe, comme `parlr()`.

Pour **réutiliser** la version du parent dans la nouvelle, écris `super.methode()`. Le compteur du cours qui ne dépasse jamais un maximum :

```java
public class CompteurControle extends Compteur {
    private int maxval;

    public CompteurControle(int maxval) {
        this.maxval = maxval;
    }

    @Override
    public void inc() {
        if (vaut() < maxval) {
            super.inc();      // le inc() du parent ajoute 1
        }
    }
}
```

Avec `maxval = 2`, trois appels à `inc()` laissent la valeur à **2**. Le troisième appel est refusé.

Règles :

- Une redéfinition **ne peut pas être moins ouverte** : une méthode `public` ne peut pas devenir `private` dans l'enfant.
- Une méthode `final` ne peut pas être redéfinie.

Ne confonds pas redéfinition et **surcharge** :

| | Redéfinition | Surcharge |
| --- | --- | --- |
| Où | dans une classe fille | en général dans la même classe |
| Paramètres | les **mêmes** | **différents** |
| Exemple | `parler()` dans `Animal` et dans `Chien` | `afficher()` et `afficher(int n)` |

<details><summary>Essaie : Animal a void parler(). Chien écrit void parler(String mot). Est-ce une redéfinition ?</summary>

Non. Les paramètres diffèrent, donc c'est une surcharge. Un `Chien` a maintenant `parler()` et `parler(String)`.

</details>

### Étape 5 : le type déclaré et le type réel

Une variable de type `Animal` peut contenir un `Chien`, car un chien est un animal :

```java
Animal x = new Chien();
```

Cette seule ligne a **deux types** :

| Nom | Ici | Où le lire |
| --- | --- | --- |
| type déclaré | `Animal` | à gauche, avant le nom |
| type réel | `Chien` | après `new` |

Deux personnes différentes le regardent :

1. Le **compilateur** ne voit que le type déclaré. Il vérifie que la méthode existe dans `Animal`.
2. Quand le programme **s'exécute**, Java regarde l'objet réel, un `Chien`, et exécute **sa** version.

```java
Animal x = new Chien();
x.parler();       // Ouaf
x.rapporter();    // compile error: Animal has no rapporter()
```

- `x.parler()` compile, car `Animal` a `parler()`. Elle affiche `Ouaf`, car l'objet réel est un `Chien`.
- `x.rapporter()` ne compile pas, même si l'objet est un chien. Le compilateur ne regarde qu'`Animal`.

Choisir la méthode selon l'objet réel s'appelle la **liaison dynamique**. C'est le cœur du **polymorphisme**.

**Les attributs sont différents.** Si les deux classes ont un attribut du même nom, l'attribut suit le type **déclaré** :

```java
class Animal { String nom = "animal"; }
class Chien extends Animal { String nom = "chien"; }

Animal x = new Chien();
System.out.println(x.nom);    // animal
```

Règle courte : **les méthodes suivent l'objet, les attributs suivent la variable.**

<details><summary>Essaie : Animal a = new Chat(); et Chat redéfinit manger(). Quel manger() s'exécute ? Est-ce que a.griffer() compile si seul Chat a griffer() ?</summary>

Le `manger()` de `Chat` s'exécute : l'objet réel décide. `a.griffer()` ne compile pas : le type déclaré `Animal` n'a pas `griffer()`.

</details>

### Étape 6 : une seule boucle pour tous les genres d'objets

Le polymorphisme est utile avec les tableaux. Un tableau du type parent peut contenir tous les genres d'enfants :

```java
Animal[] zoo = { new Chien(), new Chat(), new Chien() };
for (Animal a : zoo) {
    a.parler();
}
```

Chaque objet exécute **son propre** `parler()`. La boucle ne demande jamais « est-ce un chien ? ». Si tu ajoutes une classe `Vache` plus tard, la boucle reste la même.

La règle pour ranger un objet : le type réel doit être le type déclaré **ou l'un de ses enfants**.

| Ligne | Compile ? | Pourquoi |
| --- | --- | --- |
| `Animal a = new Chien();` | oui | un chien est un animal |
| `Chien c = new Animal();` | non | un animal n'est pas toujours un chien |

<details><summary>Essaie : Forme[] t = new Forme[3]; peux-tu y mettre un Cercle et un Carre, si les deux héritent de Forme ?</summary>

Oui. Chaque case contient une `Forme`, et un cercle et un carré sont tous deux des formes.

</details>

### Étape 7 : descendre avec un cast, et instanceof

**Monter** (de l'enfant vers le parent) est automatique, comme dans `Animal x = new Chien();`.

**Descendre** (du parent vers l'enfant) demande un **cast** : le type de l'enfant entre parenthèses.

```java
Animal x = new Chien();
((Chien) x).rapporter();    // OK: the object really is a dog
```

Un cast peut échouer de deux façons différentes, et les examens demandent laquelle :

| Cas | Quand ça échoue | Exemple |
| --- | --- | --- |
| les deux classes ne sont pas de la même famille | **erreur de compilation** | `(Chat) unChien`, où `Chat` et `Chien` sont deux animaux mais pas parent et enfant |
| même famille, mais l'objet n'est pas de ce type | **plantage à l'exécution** : `ClassCastException` | `(Chien) new Animal()` |

Pour éviter le plantage, teste d'abord avec `instanceof`. Il répond à « cet objet est-il de cette classe, ou d'un de ses enfants ? » :

```java
Animal x = new Chien();
System.out.println(x instanceof Chien);             // true
System.out.println(new Animal() instanceof Chien);  // false

if (x instanceof Chien) {
    ((Chien) x).rapporter();
}
```

<details><summary>Essaie : B hérite de A, et C n'a aucun lien. Lesquelles compilent : A x = b; B x = a; B x = (B) a; C x = (C) b;</summary>

- `A x = b;` compile et marche : monter est automatique.
- `B x = a;` ne compile pas : descendre demande un cast.
- `B x = (B) a;` compile. Si `a` contient un vrai `A`, il plante avec `ClassCastException`.
- `C x = (C) b;` ne compile pas : `B` et `C` n'ont aucun lien.

</details>

### Étape 8 : les classes abstraites, un plan de famille avec des trous

Parfois le parent ne peut pas encore écrire une méthode. Toute forme a une surface, mais une « forme » en général n'a pas de formule. Le parent déclare donc la méthode **abstraite** : un en-tête sans corps, terminé par `;`.

```java
abstract class Forme2D {
    private String nom;

    public Forme2D(String nom) {
        this.nom = nom;
    }

    public abstract double surface();    // no body
}
```

Vois-la comme un formulaire avec des cases vides. Chaque enfant doit remplir les cases :

```java
class Rectangle extends Forme2D {
    private double longueur;
    private double largeur;

    public Rectangle(String nom, double longueur, double largeur) {
        super(nom);
        this.longueur = longueur;
        this.largeur = largeur;
    }

    @Override
    public double surface() {
        return longueur * largeur;
    }
}
```

Les règles :

| Règle | Exemple |
| --- | --- |
| une classe avec une méthode abstraite doit être marquée `abstract` | `abstract class Forme2D` |
| on ne peut pas créer d'objet d'une classe abstraite | `new Forme2D("x")` ne compile pas |
| elle peut quand même avoir des attributs, des méthodes normales et des constructeurs | les enfants appellent le constructeur avec `super(nom)` |
| un enfant qui ne remplit pas toutes les cases doit être abstrait aussi | |
| une méthode abstraite ne peut pas être `private`, `static` ou `final` | chacun empêche la redéfinition |

<details><summary>Essaie : vrai ou faux, « une classe abstraite ne peut pas avoir de constructeur » ?</summary>

Faux. Elle peut en avoir, et ses enfants l'appellent avec `super(...)`. On ne peut juste pas écrire `new` sur la classe abstraite elle-même.

</details>

### Étape 9 : les interfaces, une liste de promesses

Une **interface** est une liste d'en-têtes de méthodes. Une classe qui l'**implémente** promet de toutes les écrire.

```java
interface Dessinable {
    void dessiner();
}

class Cercle implements Dessinable {
    @Override
    public void dessiner() {
        System.out.println("Je dessine un cercle");
    }
}
```

Les règles à connaître :

| Règle | Détail |
| --- | --- |
| les méthodes d'une interface sont `public` | même sans le mot, donc la classe doit aussi écrire `public` |
| les attributs d'une interface sont des constantes | ils sont `public static final` |
| une classe peut implémenter **plusieurs** interfaces | `class Canard extends Animal implements Volant, Nageant` |
| une interface peut hériter de **plusieurs** interfaces | `interface Z extends X, Y` |
| pas de `new` sur une interface | mais `Dessinable d = new Cercle();` est correct |

**Classe abstraite ou interface ?** Prends une classe abstraite quand les enfants partagent du code ou des attributs : chaque animal a un nom. Prends une interface pour une capacité que des classes sans lien peuvent avoir : un canard et un avion peuvent tous deux voler.

<details><summary>Essaie : Cercle écrit void dessiner() sans public. Pourquoi ça ne compile pas ?</summary>

La méthode de l'interface est `public`. Sans `public`, la version de la classe serait moins ouverte, et une redéfinition ne peut jamais être moins ouverte.

</details>

### Étape 10 : les méthodes default et static dans une interface

Jusqu'à Java 7, une interface ne contenait que des en-têtes et des constantes. Depuis **Java 8**, elle peut aussi contenir des méthodes **avec un corps**.

Une méthode **default** donne une version toute prête. Une classe peut l'utiliser telle quelle, ou la redéfinir :

```java
interface Vehicule {
    default void demarrer() {
        System.out.println("Le véhicule démarre");
    }
}

class Moto implements Vehicule { }       // keeps the default

class Camion implements Vehicule {
    @Override
    public void demarrer() {
        System.out.println("Le camion démarre lentement");
    }
}
```

`new Moto().demarrer()` affiche `Le véhicule démarre`. `new Camion().demarrer()` affiche `Le camion démarre lentement`.

Une méthode **static** appartient à l'interface elle-même. On l'appelle avec le nom de l'interface :

```java
interface Outils {
    static void afficherInfo() {
        System.out.println("Interface d'outils");
    }
}

Outils.afficherInfo();    // Interface d'outils
```

Depuis **Java 9**, une interface peut aussi avoir des méthodes `private`, qui aident ses méthodes default à partager du code.

| Version de Java | Une interface peut contenir |
| --- | --- |
| 7 et avant | des méthodes abstraites et des constantes |
| 8 | en plus, des méthodes `default` et `static` |
| 9 et après | en plus, des méthodes `private` |

<details><summary>Essaie : une interface a default void saluer(). Une classe l'implémente et n'écrit rien. Peut-on appeler saluer() sur ses objets ?</summary>

Oui. La classe reçoit la version par défaut, donc `obj.saluer()` exécute le corps de l'interface.

</details>

### Étape 11 : le problème du diamant

Pourquoi Java refuse-t-il deux classes mères ? Imagine `Lion extends Carnivore, Animal`, où les deux parents écrivent `manger()` différemment. Quel code un lion doit-il exécuter ? Java ne peut pas décider, donc il ne permet qu'une classe mère.

Le cours montre comment les interfaces règlent cette forme en « diamant » :

```java
interface Personne { }
interface Chercheur extends Personne { }
class Enseignant implements Personne { }
class EnseignantChercheur extends Enseignant implements Chercheur { }
```

<figure class="fig">
<svg viewBox="0 0 340 341" role="img" aria-label="EnseignantChercheur atteint Personne par deux chemins">
<rect class="f-a" x="85" y="2" width="170" height="65" rx="10"/>
<text class="f-c f-b" x="170" y="28.6">Personne</text>
<text class="f-xs" x="170" y="51.4">interface</text>
<rect class="f-box" x="6" y="137" width="156" height="65" rx="10"/>
<text class="f-c f-b" x="84" y="163.6">Enseignant</text>
<text class="f-xs" x="84" y="186.4">classe</text>
<rect class="f-a" x="178" y="137" width="156" height="65" rx="10"/>
<text class="f-c f-b" x="256" y="163.6">Chercheur</text>
<text class="f-xs" x="256" y="186.4">interface</text>
<rect class="f-box" x="50" y="272" width="240" height="65" rx="10"/>
<text class="f-c f-b" x="170" y="298.6">EnseignantChercheur</text>
<text class="f-xs" x="170" y="321.4">classe</text>
<path class="f-line f-dash" d="M84,135 L134.8,75.1"/>
<polygon class="f-head" points="140.0,69.0 137.5,81.3 128.3,73.5"/>
<path class="f-line" d="M256,135 L205.2,75.1"/>
<polygon class="f-head" points="200.0,69.0 211.7,73.5 202.5,81.3"/>
<path class="f-line" d="M130,270 L88.6,210.6"/>
<polygon class="f-head" points="84.0,204.0 95.2,209.6 85.4,216.5"/>
<path class="f-line f-dash" d="M210,270 L251.4,210.6"/>
<polygon class="f-head" points="256.0,204.0 254.6,216.5 244.8,209.6"/>
<text class="f-xs f-halo f-e" x="98" y="106.5">implements</text>
<text class="f-xs f-halo f-l" x="242" y="106.5">extends</text>
<text class="f-xs f-halo f-e" x="94" y="241.6">extends</text>
<text class="f-xs f-halo f-l" x="246" y="241.6">implements</text>
</svg>
</figure>

<p class="caption">Deux chemins mènent d'EnseignantChercheur à Personne, ce qui dessine un diamant.</p>

Il n'y a pas de conflit, car les corps des méthodes viennent d'**un seul** endroit : les classes. `Enseignant` écrit les méthodes de `Personne`, et `EnseignantChercheur` peut les réécrire. `Chercheur` est une interface, donc elle n'ajoute aucun corps. Les attributs de `Personne` sont des constantes (`final`), donc ils ne sont jamais copiés deux fois.

Une règle de plus, qui vient de Java lui-même. Si deux interfaces donnent une méthode **default** avec le même en-tête, la classe doit la redéfinir. Dedans, elle peut choisir une version avec `Nom.super.methode()` :

```java
interface Volant  { default void bouger() { System.out.println("vole"); } }
interface Nageant { default void bouger() { System.out.println("nage"); } }

class Canard implements Volant, Nageant {
    @Override
    public void bouger() {
        Volant.super.bouger();
        Nageant.super.bouger();
    }
}
```

`new Canard().bouger()` affiche `vole`, puis `nage`. Sans la redéfinition, le compilateur dit `types Volant and Nageant are incompatible`.

<details><summary>Essaie : pourquoi le diamant ne pose-t-il aucun problème quand Chercheur est une interface ?</summary>

Une interface ne donne aucun corps aux méthodes de `Personne`. Seule la classe `Enseignant` les écrit, donc il n'y a qu'une version à exécuter.

</details>

### Méthode pour l'examen : qu'affiche ce code ?

Pour un appel `x.m()` :

1. Trouve le type **déclaré** de `x`. A-t-il `m()` ? Sinon, erreur de compilation. Arrête-toi.
2. Trouve le type **réel** : la classe après `new`.
3. Pars de la classe réelle et **remonte** la famille jusqu'à trouver `m()`. C'est cette version qui s'exécute.
4. Si cette version appelle `super.m()`, exécute la version du parent à cet endroit.
5. Pour un **attribut** `x.f`, utilise plutôt le type déclaré.

Pour les constructeurs : va au parent tout en haut, et affiche du haut vers le bas. Une ligne `this(...)` saute d'abord à l'autre constructeur.

### Méthode pour l'examen : ce cast compile-t-il ?

1. Monter (enfant dans une variable parent) : toujours correct, pas de cast.
2. Descendre sans cast : erreur de compilation.
3. Descendre avec un cast, même famille : compile. Plante à l'exécution si l'objet réel n'est pas de ce type.
4. Cast entre classes de familles différentes : erreur de compilation.

### Exercice type examen, résolu lentement

**Énoncé (TP 5, exercice 3).** Modélise cette hiérarchie : `Forme2D` en haut, avec une seule propriété `nom`. `Rectangle` et `Ellipse` héritent de `Forme2D`. `Carre` hérite de `Rectangle`, et `Cercle` hérite d'`Ellipse`. Ajoute les constructeurs et `toString()`. Puis range plusieurs formes dans un tableau de `Forme2D` et affiche-les toutes.

Pour pratiquer les méthodes abstraites, on ajoute une chose que le TP ne demande pas : une méthode `surface()`.

**Décision 1 : Forme2D est-elle abstraite ?** Une « forme » en général n'a pas de formule de surface. Donc `surface()` est abstraite, et la classe aussi.

**Décision 2 : les attributs de chaque classe.** Un rectangle a besoin d'une longueur et d'une largeur. Une ellipse a besoin de ses deux demi-axes, `a` et `b`. Un carré est un rectangle aux côtés égaux, donc il n'a besoin d'**aucun nouvel attribut**. Pareil pour un cercle : une ellipse avec `a = b = r`.

**Décision 3 : les constructeurs.** Chacun appelle son parent avec `super(...)` sur la première ligne. Le carré passe son côté deux fois : `super(nom, cote, cote)`. Le cercle passe son rayon deux fois : `super(nom, r, r)`.

**Décision 4 : toString.** `Forme2D` écrit le nom et la surface. `Rectangle` ajoute sa taille, puis réutilise le texte du parent avec `super.toString()`.

```java
abstract class Forme2D {
    private String nom;

    public Forme2D(String nom) {
        this.nom = nom;
    }

    public String getNom() {
        return nom;
    }

    public abstract double surface();

    @Override
    public String toString() {
        return nom + " (surface " + surface() + ")";
    }
}

class Rectangle extends Forme2D {
    private double longueur;
    private double largeur;

    public Rectangle(String nom, double longueur, double largeur) {
        super(nom);
        this.longueur = longueur;
        this.largeur = largeur;
    }

    @Override
    public double surface() {
        return longueur * largeur;
    }

    @Override
    public String toString() {
        return "Rectangle " + longueur + " x " + largeur + " : " + super.toString();
    }
}

class Carre extends Rectangle {
    public Carre(String nom, double cote) {
        super(nom, cote, cote);
    }
}

class Ellipse extends Forme2D {
    private double a;
    private double b;

    public Ellipse(String nom, double a, double b) {
        super(nom);
        this.a = a;
        this.b = b;
    }

    @Override
    public double surface() {
        return Math.PI * a * b;
    }
}

class Cercle extends Ellipse {
    public Cercle(String nom, double r) {
        super(nom, r, r);
    }
}
```

**Décision 5 : le programme principal.** Un seul tableau de `Forme2D` contient tous les genres de formes. Une seule boucle les affiche. On compte aussi les rectangles avec `instanceof`.

```java
public class Formes {
    public static void main(String[] args) {
        Forme2D[] formes = new Forme2D[4];
        formes[0] = new Rectangle("R1", 4, 2);
        formes[1] = new Carre("C1", 3);
        formes[2] = new Ellipse("E1", 2, 1);
        formes[3] = new Cercle("Ce1", 1);

        for (int i = 0; i < formes.length; i++) {
            System.out.println(formes[i]);
        }

        int nbRect = 0;
        for (Forme2D f : formes) {
            if (f instanceof Rectangle) {
                nbRect++;
            }
        }
        System.out.println(nbRect);
    }
}
```

**Vérifie le résultat.** L'écran montre :

```text
Rectangle 4.0 x 2.0 : R1 (surface 8.0)
Rectangle 3.0 x 3.0 : C1 (surface 9.0)
E1 (surface 6.283185307179586)
Ce1 (surface 3.141592653589793)
2
```

Suis chaque ligne avec la méthode :

- `println(formes[i])` appelle `toString()` tout seul.
- Pour le carré `C1`, Java cherche `toString()` dans `Carre`, n'en trouve pas, et remonte à `Rectangle`. C'est pourquoi il dit « Rectangle 3.0 x 3.0 ».
- Pour le cercle, `Cercle` et `Ellipse` n'ont pas de `toString()`, donc la version de `Forme2D` s'exécute. Son appel à `surface()` exécute quand même la formule d'`Ellipse` : π × 1 × 1.
- Le compte vaut 2 : le rectangle et le carré. Un carré **est un** rectangle, donc `instanceof Rectangle` est vrai pour lui.

### Méthode pour l'examen : une interface et les classes qui l'implémentent

1. **Recopie les méthodes.** Chaque méthode de l'interface va dans la classe, avec `public` et `@Override`.
2. **Liste les attributs.** De quoi est faite la forme ? Un point est un attribut `Point` (a un), jamais `extends Point`.
3. **Écris le constructeur.** Un paramètre par attribut, puis `this.x = x;`.
4. **Écris les formules.** Cercle : $2 \pi r$ et $\pi r^2$, écrits `2 * Math.PI * r` et `Math.PI * r * r`. Rectangle : $2(l + h)$ et $l \times h$. Carré : $4c$ et $c^2$.
5. **Range plusieurs formes.** Utilise un tableau du type de l'interface, avec un compteur si des cases peuvent rester vides.
6. **Teste.** Dans `main`, mets des objets de classes différentes dans ce tableau, puis parcours-le.

### Deuxième exercice type examen, résolu lentement

**Énoncé (examen 2026, exercice 2, prolongé par de nouvelles questions).** Écris `Cercle`, avec un centre `Point` et un rayon. Écris ensuite `Carre`, avec un coin `Point` et un côté. Écris enfin une méthode statique `plusGrandPerimetre(FormeGeometrique[] t)` qui renvoie la forme de plus grand périmètre. Teste avec un carré de côté 3 en (0, 0), un cercle de rayon 2 en (4, 1) et un carré de côté 2,5 en (1, 1).

**Décision 1 : Cercle.** Il implémente l'interface, donc il écrit `perimetre()` et `surface()` avec `public`. Son centre est un attribut.

```java
class Cercle implements FormeGeometrique {
    private Point centre;
    private double rayon;

    public Cercle(Point centre, double rayon) {
        this.centre = centre;
        this.rayon = rayon;
    }

    @Override
    public double perimetre() { return 2 * Math.PI * rayon; }

    @Override
    public double surface() { return Math.PI * rayon * rayon; }

    @Override
    public String toString() { return "Cercle " + centre + " r=" + rayon; }
}
```

**Décision 2 : Carre.** Même plan, avec un coin et un côté.

```java
class Carre implements FormeGeometrique {
    private Point coin;
    private double cote;

    public Carre(Point coin, double cote) {
        this.coin = coin;
        this.cote = cote;
    }

    @Override
    public double perimetre() { return 4 * cote; }

    @Override
    public double surface() { return cote * cote; }

    @Override
    public String toString() { return "Carre " + coin + " cote=" + cote; }
}
```

**Décision 3 : le plus grand périmètre.** C'est la boucle habituelle du « plus grand ». On part de la première forme, puis on garde toute forme qui la dépasse. La méthode est `static` car elle n'utilise que son paramètre, pas d'objet courant.

```java
public static FormeGeometrique plusGrandPerimetre(FormeGeometrique[] t) {
    FormeGeometrique max = t[0];
    for (int i = 1; i < t.length; i++) {
        if (t[i].perimetre() > max.perimetre()) {
            max = t[i];
        }
    }
    return max;
}
```

**Décision 4 : le test.** Ici le tableau est plein, donc la boucle peut aller jusqu'à `t.length`.

```java
FormeGeometrique[] t = {
    new Carre(new Point(0, 0), 3),
    new Cercle(new Point(4, 1), 2),
    new Carre(new Point(1, 1), 2.5)
};
for (FormeGeometrique f : t) {
    System.out.printf("%s : P = %.2f, S = %.2f%n", f, f.perimetre(), f.surface());
}
System.out.println("Plus grand perimetre : " + plusGrandPerimetre(t));
```

```text
Carre (0.0, 0.0) cote=3.0 : P = 12.00, S = 9.00
Cercle (4.0, 1.0) r=2.0 : P = 12.57, S = 12.57
Carre (1.0, 1.0) cote=2.5 : P = 10.00, S = 6.25
Plus grand perimetre : Cercle (4.0, 1.0) r=2.0
```

**Vérification à la main.** Le carré de côté 3 a $P = 12$ et $S = 9$. Le cercle de rayon 2 a $P = 4\pi \approx 12{,}57$ et $S = 4\pi \approx 12{,}57$. Les deux nombres sont égaux seulement parce que $r = 2$. Le cercle gagne, car 12,57 dépasse 12.

<details><summary>Essaie : un Carre de côté 4 et un Cercle de rayon 2,5. Lequel a la plus grande surface ?</summary>

Le carré : $4 \times 4 = 16$. Le cercle : $\pi \times 2{,}5 \times 2{,}5 \approx 19{,}63$. Le cercle est plus grand.

</details>

### À retenir

- « Est un » veut dire `extends`. « A un » veut dire un attribut.
- Une seule classe mère. Toute classe finit sous `Object`.
- Un constructeur enfant exécute `super(...)` d'abord. Si tu n'en écris pas, Java ajoute `super()`, qui demande un constructeur parent sans paramètre.
- Redéfinition : même nom, mêmes paramètres, jamais moins ouverte. `super.m()` réutilise la version du parent.
- Le compilateur vérifie le type déclaré. L'objet réel choisit la méthode. Les attributs suivent le type déclaré.
- Descendre avec un cast : erreur de compilation entre classes sans lien, `ClassCastException` si l'objet n'est pas du bon type. Teste avec `instanceof`.
- Pas de `new` sur une classe abstraite ni sur une interface.
- Interfaces : méthodes `public`, attributs constants, plusieurs par classe. Depuis Java 8, des méthodes `default` et `static` avec un corps.
- `implements` veut dire : écrire chaque méthode de l'interface, chacune `public`.
- Un tableau du type de l'interface contient toute classe qui l'implémente. Boucle jusqu'au compteur quand des cases peuvent être vides.
- `^` n'est pas une puissance en Java. Écris `r * r`.

## Key points

- `extends` : héritage simple. Tout hérite de `Object`.
- `super(...)` en premier dans le constructeur. `super.m()` appelle la méthode du parent.
- Redéfinition : même signature. Surcharge : paramètres différents.
- Polymorphisme : le type réel de l'objet décide de la méthode.
- Une classe abstraite ne peut pas être instanciée. Les méthodes abstraites n'ont pas de corps.
- Une classe peut implémenter plusieurs interfaces.
- `final` bloque la redéfinition (méthode) ou l'héritage (classe).
- « Est un » veut dire héritage ; « a un » veut dire un attribut (composition).
- Sans `super(...)`, Java appelle le constructeur du parent sans paramètres.
- Les objets sont construits du haut de la hiérarchie vers le bas.
- Le compilateur vérifie le type déclaré ; la JVM exécute la méthode du type réel.
- Le cast vers le haut est automatique ; vers le bas il faut un cast, qui peut lever `ClassCastException`.
- Les méthodes d'une interface sont publiques ; ses attributs sont des constantes.

## Cards

Q: Mot clé pour hériter d'une classe ?
A: `extends`.

Q: Une classe Java peut-elle avoir deux parents ?
A: Non, une seule superclasse. Elle peut implémenter plusieurs interfaces.

Q: Quelle est la racine de toutes les classes ?
A: `java.lang.Object`.

Q: Que fait `super(...)` ?
A: Il appelle un constructeur de la superclasse. Ce doit être la première ligne.

Q: Redéfinition ou surcharge ?
A: La redéfinition réécrit une méthode avec la même signature dans une sous-classe. La surcharge ajoute une méthode de même nom avec d'autres paramètres.

Q: Qu'est-ce que la liaison dynamique ?
A: La méthode exécutée dépend du type réel de l'objet à l'exécution.

Q: Peut-on instancier une classe abstraite ?
A: Non. On instancie une de ses sous-classes concrètes.

Q: Que veut dire `final class` ?
A: Aucune classe ne peut en hériter.

Q: Mot clé pour une classe qui utilise une interface ?
A: `implements`.

Q: A n'a que le constructeur A(int). B hérite de A et ne déclare aucun constructeur. Que se passe-t-il ?
A: Erreur de compilation : le constructeur par défaut de B tente d'appeler A(), qui n'existe pas.

Q: Que signifie final sur une méthode et sur une classe ?
A: Une méthode final ne peut pas être redéfinie ; une classe final ne peut pas être héritée.

Q: Une redéfinition peut-elle rendre private une méthode public ?
A: Non. Une redéfinition ne peut pas réduire le niveau d'accès.

Q: super.super.m() est-il permis ?
A: Non, c'est une erreur de syntaxe. super n'atteint que le parent direct.

Q: Combien de classes et d'interfaces une classe Java peut-elle étendre ou implémenter ?
A: Une classe, et autant d'interfaces que voulu.

Q: Composition ou héritage : comment choisir ?
A: Dis la phrase. « B est un A » veut dire héritage ; « B a un A » veut dire un attribut de type A.

Q: Dans quel ordre s'exécutent les constructeurs pour `new C()` quand `C extends B extends A` ?
A: `A`, puis `B`, puis `C` : du haut de la hiérarchie vers le bas.

Q: Type déclaré et type réel : lequel le compilateur vérifie-t-il, et lequel choisit la méthode ?
A: Le compilateur vérifie le type déclaré. À l'exécution, c'est la version du type réel qui s'exécute.

Q: Quand un cast donne-t-il une erreur de compilation, et quand une `ClassCastException` ?
A: Erreur de compilation quand les classes n'ont aucun lien. `ClassCastException` quand elles sont liées mais que l'objet réel n'est pas du type visé.

Q: Une classe abstraite peut-elle avoir un constructeur ?
A: Oui. Il s'exécute quand le constructeur d'une sous-classe appelle `super(...)`.

Q: Que peut contenir une interface depuis Java 8 ? Depuis Java 9 ?
A: Depuis Java 8, des méthodes `default` et `static` avec un corps. Depuis Java 9, aussi des méthodes `private`.

Q: Une classe implémente `FormeGeometrique`. Quelles méthodes doit-elle écrire, et avec quel accès ?
A: Toutes les méthodes de l'interface, ici `perimetre()` et `surface()`, chacune déclarée `public`.

Q: Comment ranger des cercles et des rectangles dans un même tableau ?
A: Donne au tableau le type de l'interface, ou d'un parent commun : `FormeGeometrique[] t = new FormeGeometrique[10];`.

Q: Que donne `3 ^ 2` en Java ?
A: 1. `^` est le OU exclusif bit à bit, pas une puissance. Écris `3 * 3` ou `Math.pow(3, 2)`.

Q: Deux rectangles reçoivent le même `Point p`, puis `p.setX(10)` s'exécute. Que se passe-t-il ?
A: Les deux rectangles bougent, car ils partagent un seul objet `Point`. Crée un nouveau `Point` pour chaque forme.

Q: Un `Cercle` a un centre `Point`. Est-ce `extends Point` ou un attribut ?
A: Un attribut. Un cercle a un centre ; ce n'est pas un point.

Q: `Point2D m = new Point2D(1, 2); Point3D p = (Point3D) m;` avec `Point3D extends Point2D`. Erreur de compilation ou erreur à l'exécution ?
A: Ça compile, car les classes sont liées. À l'exécution, `ClassCastException` : l'objet est un simple `Point2D`.

Q: L'interface `X` a `void f(int i);` et `Y` a `int f(int i);`. Une classe peut-elle implémenter les deux ?
A: Non. Mêmes paramètres avec des types de retour différents : une seule méthode ne peut pas convenir, donc la classe ne compile pas.

Q: `X` a `void f(char c);` et `Y` a `int f(int i);`. Combien de `f` écrit `class Z implements X, Y` ?
A: Deux, un par liste de paramètres. Ce sont des surcharges.

Q: `Vehicule v` contient une voiture électrique. Pourquoi `v.recharger()` ne compile pas ?
A: Le compilateur regarde le type déclaré, `Vehicule`, qui n'a pas de `recharger()`. Teste avec `instanceof`, puis fais un cast.

Q: Une sous-classe déclare un attribut `solde` que son parent a déjà. Quel `solde` utilisent les méthodes du parent ?
A: Celui du parent. Le nouvel attribut ne le masque que dans la sous-classe, où `super.solde` atteint encore celui du parent.

## Quiz

### `Ellipse e = new Circle(2.0);` puis `e.getRadius();` alors que seule Circle a getRadius(). Résultat ?
- [ ] Exécute getRadius() de Circle
- [x] Erreur de compilation
- [ ] Exception à l'exécution
> Le compilateur vérifie le type déclaré, Ellipse, qui n'a pas getRadius(). Il faut un cast : ((Circle) e).getRadius().

### `Personne p = new Etudiant(...)` ; `p.afficher()` exécute quelle version ?
- [ ] `Personne.afficher`
- [x] `Etudiant.afficher`
- [ ] Aucune
> La liaison dynamique utilise le type réel, qui est `Etudiant`.

### Qu'est-ce qui ne va pas avec `Shape s = new Shape();` quand `Shape` est abstraite ?
- [x] Une classe abstraite ne peut pas être instanciée
- [ ] `s` devrait être `final`
- [ ] Rien
> Crée plutôt une sous-classe concrète.

### Le parent n'a que `Personne(String nom)`. Que doit faire un constructeur de sous-classe ?
- [ ] Rien
- [x] Appeler `super(nom)` en premier
- [ ] Redéclarer `nom`
> Aucun constructeur par défaut n'existe, donc l'appel doit être explicite.

### Combien d'interfaces une classe peut-elle implémenter ?
- [ ] Une
- [x] Autant qu'elle veut
- [ ] Aucune
> C'est ainsi que Java offre une forme d'héritage multiple.

### Avec `class B extends A`, que fait `A a = new A(); B x = (B) a;` ?
- [ ] Compile et s'exécute
- [ ] Erreur de compilation
- [x] Compile, puis lève `ClassCastException`
> Les classes sont liées, donc le compilateur accepte le cast, mais l'objet est un vrai `A`.

### `LivreNumerique extends Livre extends Document`, et chaque constructeur affiche le nom de sa classe. Qu'affiche `new LivreNumerique()` ?
- [ ] `LivreNumerique Livre Document`
- [x] `Document Livre LivreNumerique`
- [ ] `LivreNumerique`
> Chaque constructeur appelle d'abord celui de son parent, donc le haut de la hiérarchie s'affiche en premier.

### Une classe implémente `interface Drawable { void draw(); }` avec `void draw() { }`. Que se passe-t-il ?
- [ ] Ça compile
- [x] Erreur de compilation
- [ ] Erreur à l'exécution
> Les méthodes d'interface sont publiques, et l'implémentation réduirait le niveau d'accès.

### `FormeGeometrique[] t = new FormeGeometrique[10];` contient 3 formes. Que fait `for (int i = 0; i < t.length; i++) total += t[i].surface();` ?
- [ ] Additionne les surfaces des 3 formes
- [ ] Erreur de compilation
- [x] Lève une `NullPointerException` à la 4e case
> Les cases 3 à 9 valent encore `null`. Boucle jusqu'au compteur de formes rangées, pas jusqu'à `t.length`.

## Practice

1. Écris `Animal` avec une méthode `sound()` et une sous-classe `Dog` qui la redéfinit.
   <details><summary>Solution</summary>

   ```java
   class Animal { void sound() { System.out.println("..."); } }
   class Dog extends Animal {
       @Override void sound() { System.out.println("Woof"); }
   }
   ```

   </details>

2. Qu'affiche `Animal a = new Dog(); a.sound();` ?
   <details><summary>Solution</summary>

   Il affiche `Woof`. L'objet réel est un `Dog`.

   </details>

3. Type examen (2026) : `class A { void m() { } }`, `class B extends A { void m() { } }`, `class C { void m() { } }`, avec `A a = new A(); B b = new B(); C c = new C();`. Pour chaque ligne, dis erreur de compilation, erreur d'exécution ou OK : `A x = a;`, `A x = b;`, `B x = a;`, `B x = b;`, `A x = c;`, `A x = (A) b;`, `B x = (B) a;`, `C x = (C) b;`.
   <details><summary>Solution</summary>

   | Ligne | Résultat | Pourquoi |
   | --- | --- | --- |
   | `A x = a;` | OK | même type |
   | `A x = b;` | OK | cast vers le haut : un `B` est un `A` |
   | `B x = a;` | erreur de compilation | un `A` n'est pas toujours un `B` |
   | `B x = b;` | OK | même type |
   | `A x = c;` | erreur de compilation | `C` n'a aucun lien avec `A` |
   | `A x = (A) b;` | OK | cast vers le haut, écrit explicitement |
   | `B x = (B) a;` | erreur d'exécution | l'objet est un vrai `A` : `ClassCastException` |
   | `C x = (C) b;` | erreur de compilation | `B` et `C` n'ont aucun lien |

   </details>

4. Type examen (DS 2025) : ce code compile-t-il ? Sinon, pourquoi, et comment le corriger ?

   ```java
   class Shape {
       private String color;
       public Shape(String color) { this.color = color; }
   }
   class Rectangle extends Shape {
       public Rectangle() { System.out.println("Rectangle"); }
   }
   ```

   <details><summary>Solution</summary>

   Non. `Rectangle()` n'a pas de `super(...)`, donc Java insère `super()`, mais `Shape` n'a pas de constructeur sans paramètres. Correction : commencer par `super("rouge");`, ou donner à `Rectangle` un paramètre `color` et appeler `super(color);`.

   </details>

5. TP 7 : écris une classe abstraite `Paiement` avec un `montant`, un constructeur, une méthode abstraite `effectuerPaiement()` et une méthode concrète `afficherMontant()`. Ajoute une interface `Securisable` avec `verifierIdentite()`, et une classe `PaiementCarteBancaire` qui hérite de `Paiement` et implémente `Securisable`.
   <details><summary>Solution</summary>

   ```java
   abstract class Paiement {
       protected double montant;

       public Paiement(double montant) {
           this.montant = montant;
       }
       public abstract void effectuerPaiement();
       public void afficherMontant() {
           System.out.println("Montant : " + montant);
       }
   }

   interface Securisable {
       void verifierIdentite();
   }

   class PaiementCarteBancaire extends Paiement implements Securisable {
       public PaiementCarteBancaire(double montant) {
           super(montant);
       }
       @Override
       public void verifierIdentite() {
           System.out.println("Code PIN vérifié");
       }
       @Override
       public void effectuerPaiement() {
           System.out.println("Paiement par carte de " + montant);
       }
   }
   ```

   Dans le programme principal, parcours un `Paiement[]` et écris `if (p instanceof Securisable) ((Securisable) p).verifierIdentite();` avant `p.effectuerPaiement();`.

   </details>

6. TP 5, exercice 4 : écris les classes nécessaires à ce programme, et seulement les méthodes qu'il utilise. Il doit afficher `Je suis Paul le Menuisier`, `Je suis Jean le Plombier`, `Je suis Andrien le Menuisier`.

   ```java
   Personne[] personnes = new Personne[3];
   personnes[0] = new Menuisier("Paul");
   personnes[1] = new Plombier("Jean");
   personnes[2] = new Menuisier("Andrien");
   for (int i = 0; i < personnes.length; i++)
       personnes[i].afficher();
   ```

   <details><summary>Solution</summary>

   ```java
   public abstract class Personne {
       protected String nom;

       public Personne(String nom) {
           this.nom = nom;
       }

       public abstract String metier();     // chaque métier donne son nom

       public void afficher() {
           System.out.println("Je suis " + nom + " le " + metier());
       }
   }
   ```

   ```java
   public class Menuisier extends Personne {
       public Menuisier(String nom) {
           super(nom);
       }

       @Override
       public String metier() {
           return "Menuisier";
       }
   }
   ```

   ```java
   public class Plombier extends Personne {
       public Plombier(String nom) {
           super(nom);
       }

       @Override
       public String metier() {
           return "Plombier";
       }
   }
   ```

   Le tableau est de type `Personne[]`, donc `Menuisier` et `Plombier` doivent hériter de `Personne`, et `Personne` doit avoir `afficher()`. La phrase est la même pour chaque métier sauf le nom du métier, donc `afficher()` est écrite une seule fois et demande le nom à la méthode abstraite `metier()`. La liaison dynamique exécute le bon `metier()` pour chaque objet.

   La feuille de TP déclare `personne` puis utilise `personnes`. Cette copie ne compile pas ; garde un seul nom, comme ci-dessus.

   </details>

7. `interface Volant { default void bouger() { System.out.println("vole"); } }`, `class Animal { public void bouger() { System.out.println("marche"); } }` et `class Oiseau extends Animal implements Volant { }`. Qu'affiche `new Oiseau().bouger()` ?
   <details><summary>Solution</summary>

   `marche`. Quand une classe mère écrit la méthode, sa version passe avant la méthode default d'une interface.

   </details>

8. TP 6, exercice 3 : écris `Compte` (un `numero` et un `solde`, avec `deposer`, `retirer` et `afficher`), `CompteEpargne` (un `tauxInteret` et `calculerInteret()`) et `CompteCourant` (un `decouvertAutorise`, le montant qu'un client peut retirer au-delà du solde). Range un compte de chaque sorte dans un `Compte[]`, affiche-les, retire 500 de chacun, puis utilise `instanceof` pour calculer les intérêts des comptes épargne.

   <details><summary>Solution</summary>

   Un seul fichier, `TestComptes.java`, comme dans les exemples du cours : seule la classe de test est `public`.

   ```java
   class Compte {
       private String numero;
       protected double solde;

       public Compte(String numero, double solde) {
           this.numero = numero;
           this.solde = solde;
       }

       public void deposer(double montant) {
           solde += montant;
       }

       public void retirer(double montant) {
           if (montant > solde) {
               System.out.println("Retrait refusé sur " + numero);
           } else {
               solde -= montant;
           }
       }

       public String getNumero() { return numero; }

       public void afficher() {
           System.out.println("Compte " + numero + ", solde : " + solde);
       }
   }

   class CompteEpargne extends Compte {
       private double tauxInteret;

       public CompteEpargne(String numero, double solde, double tauxInteret) {
           super(numero, solde);
           this.tauxInteret = tauxInteret;
       }

       public double calculerInteret() {
           return solde * tauxInteret;
       }

       @Override
       public void afficher() {
           super.afficher();
           System.out.println("  épargne, taux : " + tauxInteret);
       }
   }

   class CompteCourant extends Compte {
       private double decouvertAutorise;

       public CompteCourant(String numero, double solde, double decouvertAutorise) {
           super(numero, solde);
           this.decouvertAutorise = decouvertAutorise;
       }

       @Override
       public void retirer(double montant) {
           if (montant > solde + decouvertAutorise) {
               System.out.println("Retrait refusé sur " + getNumero());
           } else {
               solde -= montant;
           }
       }

       @Override
       public void afficher() {
           super.afficher();
           System.out.println("  courant, découvert autorisé : " + decouvertAutorise);
       }
   }

   public class TestComptes {
       public static void main(String[] args) {
           Compte[] comptes = {
               new Compte("C1", 300),
               new CompteEpargne("E1", 1000, 0.03),
               new CompteCourant("K1", 200, 400)
           };
           for (Compte c : comptes) {
               c.afficher();
           }
           for (Compte c : comptes) {
               c.retirer(500);
           }
           for (Compte c : comptes) {
               c.afficher();
               if (c instanceof CompteEpargne) {
                   CompteEpargne e = (CompteEpargne) c;
                   System.out.println("  intérêts : " + e.calculerInteret());
               }
           }
       }
   }
   ```

   L'exécution réelle affiche :

   ```
   Compte C1, solde : 300.0
   Compte E1, solde : 1000.0
     épargne, taux : 0.03
   Compte K1, solde : 200.0
     courant, découvert autorisé : 400.0
   Retrait refusé sur C1
   Compte C1, solde : 300.0
   Compte E1, solde : 500.0
     épargne, taux : 0.03
     intérêts : 15.0
   Compte K1, solde : -300.0
     courant, découvert autorisé : 400.0
   ```

   Pas à pas :

   1. `solde` est `protected`, donc les deux sous-classes peuvent le lire et le modifier. Avec `private`, il leur faudrait un getter et un setter.
   2. `CompteCourant` redéfinit `retirer` avec une limite plus large : `solde + decouvertAutorise`. Le compte K1 passe à -300, ce qui est permis car le découvert vaut 400.
   3. C1 refuse le retrait : 500 dépasse 300. E1 n'a pas de redéfinition, donc il utilise le `retirer` du parent.
   4. `calculerInteret()` n'existe que dans `CompteEpargne`. La variable de boucle est un `Compte`, donc l'appel demande `instanceof`, puis un cast.

   **La question en plus du TP.** Si `CompteCourant` déclare son propre `solde`, cet attribut masque celui du parent. Dans `CompteCourant`, `solde` et `this.solde` désignent le nouvel attribut, et `super.solde` ou `((Compte) this).solde` atteignent celui du parent. Avec le nouvel attribut à 7 et celui du parent à 200, ce test a affiché `7.0 200.0 200.0` :

   ```java
   class CompteCourant extends Compte {
       private double solde = 7;      // masque le solde de Compte
       ...
       void montrer() {
           System.out.println(solde + " " + super.solde + " " + ((Compte) this).solde);
       }
   }
   ```

   Les méthodes écrites dans `Compte` utilisent toujours l'attribut du parent. Les deux soldes divergent donc : évite de déclarer deux fois le même attribut.

   </details>

9. TP 6, exercice 4 : le diagramme de classes donne `Vehicule` (`immatriculation`, `vitesse`, `demarrer()`, `afficher()`), `Voiture` (`nombrePortes`) et `Moto` (`cylindree`), qui en héritent, et `VoitureElectrique` (`autonomie`, `recharger()`), qui hérite de `Voiture`. Range au moins un véhicule de chaque sorte dans un `Vehicule[]`, puis affiche chacun, appelle `demarrer()`, et appelle `recharger()` seulement sur les voitures électriques. Pourquoi faut-il un cast pour `recharger()` ?

   <details><summary>Solution</summary>

   ```java
   class Vehicule {
       private String immatriculation;
       private int vitesse;

       public Vehicule(String immatriculation, int vitesse) {
           this.immatriculation = immatriculation;
           this.vitesse = vitesse;
       }

       public void demarrer() {
           System.out.println("Le véhicule démarre");
       }

       public void afficher() {
           System.out.println(immatriculation + ", " + vitesse + " km/h");
       }
   }

   class Voiture extends Vehicule {
       private int nombrePortes;

       public Voiture(String immatriculation, int vitesse, int nombrePortes) {
           super(immatriculation, vitesse);
           this.nombrePortes = nombrePortes;
       }

       @Override
       public void demarrer() {
           System.out.println("La voiture démarre");
       }

       @Override
       public void afficher() {
           super.afficher();
           System.out.println("  voiture, " + nombrePortes + " portes");
       }
   }

   class Moto extends Vehicule {
       private int cylindree;

       public Moto(String immatriculation, int vitesse, int cylindree) {
           super(immatriculation, vitesse);
           this.cylindree = cylindree;
       }

       @Override
       public void demarrer() {
           System.out.println("La moto démarre");
       }

       @Override
       public void afficher() {
           super.afficher();
           System.out.println("  moto, " + cylindree + " cm3");
       }
   }

   class VoitureElectrique extends Voiture {
       private int autonomie;

       public VoitureElectrique(String immatriculation, int vitesse, int nombrePortes, int autonomie) {
           super(immatriculation, vitesse, nombrePortes);
           this.autonomie = autonomie;
       }

       @Override
       public void demarrer() {
           System.out.println("La voiture électrique démarre sans bruit");
       }

       @Override
       public void afficher() {
           super.afficher();
           System.out.println("  électrique, autonomie " + autonomie + " km");
       }

       public void recharger() {
           System.out.println("Recharge en cours");
       }
   }

   public class TestParc {
       public static void main(String[] args) {
           Vehicule[] parc = {
               new Voiture("123 TU 4567", 0, 5),
               new Moto("88 TU 120", 0, 125),
               new VoitureElectrique("245 TU 1010", 0, 5, 400)
           };
           for (Vehicule v : parc) {
               v.afficher();
               v.demarrer();
               if (v instanceof VoitureElectrique) {
                   ((VoitureElectrique) v).recharger();
               }
           }
       }
   }
   ```

   L'exécution réelle affiche :

   ```
   123 TU 4567, 0 km/h
     voiture, 5 portes
   La voiture démarre
   88 TU 120, 0 km/h
     moto, 125 cm3
   La moto démarre
   245 TU 1010, 0 km/h
     voiture, 5 portes
     électrique, autonomie 400 km
   La voiture électrique démarre sans bruit
   Recharge en cours
   ```

   Chaque `afficher()` appelle d'abord `super.afficher()`, donc une voiture électrique affiche trois lignes : celle du véhicule, celle de la voiture et la sienne.

   **Pourquoi le cast.** Le compilateur ne connaît que le type déclaré, `Vehicule`, et `Vehicule` n'a pas de `recharger()`. Sans le cast, `v.recharger()` s'arrête avec `cannot find symbol ... location: variable v of type Vehicule`. Le test `instanceof` rend le cast sûr : il n'est fait que si l'objet réel est une `VoitureElectrique`.

   </details>

10. TP 7, exercice 3 : écris une classe abstraite `Forme` avec une position `x`, `y`, une méthode concrète `deplacer(dx, dy)` et deux méthodes abstraites `surface()` et `perimetre()`. Écris `Cercle`, `Rectangle` et `Triangle`. Seuls `Cercle` et `Rectangle` implémentent l'interface `Redimensionnable` (`agrandir(double facteur)` et `reduire(double facteur)`). Dans `main`, affiche chaque surface et chaque périmètre, agrandis les formes redimensionnables, puis affiche-les de nouveau.

   <details><summary>Solution</summary>

   ```java
   interface Redimensionnable {
       void agrandir(double facteur);
       void reduire(double facteur);
   }

   abstract class Forme {
       protected double x, y;

       public Forme(double x, double y) {
           this.x = x;
           this.y = y;
       }

       public void deplacer(double dx, double dy) {
           x += dx;
           y += dy;
       }

       public abstract double surface();
       public abstract double perimetre();
   }

   class Cercle extends Forme implements Redimensionnable {
       private double rayon;

       public Cercle(double x, double y, double rayon) {
           super(x, y);
           this.rayon = rayon;
       }

       @Override
       public double surface() { return Math.PI * rayon * rayon; }
       @Override
       public double perimetre() { return 2 * Math.PI * rayon; }

       @Override
       public void agrandir(double facteur) { rayon *= facteur; }
       @Override
       public void reduire(double facteur) { rayon /= facteur; }

       @Override
       public String toString() { return "Cercle de rayon " + rayon; }
   }

   class Rectangle extends Forme implements Redimensionnable {
       private double longueur, largeur;

       public Rectangle(double x, double y, double longueur, double largeur) {
           super(x, y);
           this.longueur = longueur;
           this.largeur = largeur;
       }

       @Override
       public double surface() { return longueur * largeur; }
       @Override
       public double perimetre() { return 2 * (longueur + largeur); }

       @Override
       public void agrandir(double facteur) {
           longueur *= facteur;
           largeur *= facteur;
       }
       @Override
       public void reduire(double facteur) {
           longueur /= facteur;
           largeur /= facteur;
       }

       @Override
       public String toString() { return "Rectangle " + longueur + " x " + largeur; }
   }

   class Triangle extends Forme {
       private double a, b, c;     // les trois côtés

       public Triangle(double x, double y, double a, double b, double c) {
           super(x, y);
           this.a = a;
           this.b = b;
           this.c = c;
       }

       @Override
       public double perimetre() { return a + b + c; }

       @Override
       public double surface() {              // formule de Héron
           double p = perimetre() / 2;
           return Math.sqrt(p * (p - a) * (p - b) * (p - c));
       }

       @Override
       public String toString() { return "Triangle " + a + ", " + b + ", " + c; }
   }

   public class TestFormes {
       public static void main(String[] args) {
           Forme[] formes = {
               new Cercle(0, 0, 1),
               new Rectangle(2, 3, 4, 2),
               new Triangle(5, 5, 3, 4, 5)
           };
           for (Forme f : formes) {
               System.out.println(f + " : surface " + f.surface() + ", périmètre " + f.perimetre());
           }
           for (Forme f : formes) {
               if (f instanceof Redimensionnable) {
                   ((Redimensionnable) f).agrandir(2);
               }
           }
           System.out.println("Après agrandissement :");
           for (Forme f : formes) {
               System.out.println(f + " : surface " + f.surface() + ", périmètre " + f.perimetre());
           }
       }
   }
   ```

   L'exécution réelle affiche :

   ```
   Cercle de rayon 1.0 : surface 3.141592653589793, périmètre 6.283185307179586
   Rectangle 4.0 x 2.0 : surface 8.0, périmètre 12.0
   Triangle 3.0, 4.0, 5.0 : surface 6.0, périmètre 12.0
   Après agrandissement :
   Cercle de rayon 2.0 : surface 12.566370614359172, périmètre 12.566370614359172
   Rectangle 8.0 x 4.0 : surface 32.0, périmètre 24.0
   Triangle 3.0, 4.0, 5.0 : surface 6.0, périmètre 12.0
   ```

   Doubler le rayon multiplie la surface du cercle par 4, de π à 4π. Le triangle ne change pas, car il n'est pas `Redimensionnable`. Le TP ne dit pas comment calculer la surface d'un triangle à partir de ses côtés. Cette solution utilise la formule de Héron, qui n'est pas dans le cours : avec le demi-périmètre $p$, la surface vaut $\sqrt{p(p-a)(p-b)(p-c)}$.

   </details>

11. TP 7, exercice 4 : écris une classe abstraite `Reservation` avec une `date`, une `duree`, un `prix` et une méthode abstraite `double calculerCout()`. Écris `ReservationHotel`, `ReservationRestaurant` et `ReservationTransport`. L'hôtel et le transport implémentent `Confirmable` (`confirmer()`, `annuler()`, `estConfirmee()`) ; le restaurant non. Dans `main`, affiche chaque coût, confirme les réservations qui peuvent l'être, puis vérifie leur état final.

   <details><summary>Solution</summary>

   Le TP ne fixe pas les règles de coût, donc cette solution en choisit de simples : nuits fois prix pour l'hôtel, personnes fois prix du menu pour le restaurant, un billet pour le transport.

   ```java
   interface Confirmable {
       void confirmer();
       void annuler();
       boolean estConfirmee();
   }

   abstract class Reservation {
       protected String date;
       protected int duree;
       protected double prix;

       public Reservation(String date, int duree, double prix) {
           this.date = date;
           this.duree = duree;
           this.prix = prix;
       }

       public abstract double calculerCout();
   }

   class ReservationHotel extends Reservation implements Confirmable {
       private boolean confirmee = false;

       public ReservationHotel(String date, int nuits, double prixNuit) {
           super(date, nuits, prixNuit);
       }

       @Override
       public double calculerCout() { return duree * prix; }   // nuits x prix par nuit

       @Override
       public void confirmer() { confirmee = true; }
       @Override
       public void annuler() { confirmee = false; }
       @Override
       public boolean estConfirmee() { return confirmee; }
   }

   class ReservationRestaurant extends Reservation {
       private int nbPersonnes;

       public ReservationRestaurant(String date, int duree, double prixMenu, int nbPersonnes) {
           super(date, duree, prixMenu);
           this.nbPersonnes = nbPersonnes;
       }

       @Override
       public double calculerCout() { return nbPersonnes * prix; }
   }

   class ReservationTransport extends Reservation implements Confirmable {
       private boolean confirmee = false;

       public ReservationTransport(String date, int duree, double prixBillet) {
           super(date, duree, prixBillet);
       }

       @Override
       public double calculerCout() { return prix; }   // un seul billet

       @Override
       public void confirmer() { confirmee = true; }
       @Override
       public void annuler() { confirmee = false; }
       @Override
       public boolean estConfirmee() { return confirmee; }
   }

   public class TestReservations {
       public static void main(String[] args) {
           Reservation[] tab = {
               new ReservationHotel("10/02/2027", 3, 120),
               new ReservationRestaurant("11/02/2027", 2, 35, 4),
               new ReservationTransport("12/02/2027", 5, 60)
           };
           for (Reservation r : tab) {
               System.out.println(r.getClass().getName() + " : " + r.calculerCout());
               if (r instanceof Confirmable) {
                   ((Confirmable) r).confirmer();
               }
           }
           for (Reservation r : tab) {
               if (r instanceof Confirmable) {
                   System.out.println("confirmée ? " + ((Confirmable) r).estConfirmee());
               } else {
                   System.out.println("pas de confirmation pour ce type");
               }
           }
       }
   }
   ```

   L'exécution réelle affiche :

   ```
   ReservationHotel : 360.0
   ReservationRestaurant : 140.0
   ReservationTransport : 60.0
   confirmée ? true
   pas de confirmation pour ce type
   confirmée ? true
   ```

   `getClass().getName()` donne la classe réelle de chaque objet, une méthode de `Object` vue au chapitre 6. Chaque classe confirmable garde son propre attribut `confirmee`, car une interface ne peut pas contenir d'attribut qui change : ses attributs sont des constantes.

   </details>

12. TP 7, exercice 5 : écris une interface `Plugin` (`String getNom()` et `void executer()`), une classe abstraite `PluginBase` qui l'implémente et contient un `nom`, une `description` et une méthode concrète `afficherInfos()`, et trois plugins : compression, statistiques et chiffrement. Une classe `GestionnairePlugins` garde une liste de plugins avec `ajouterPlugin(Plugin p)`, `executerTous()` et `executerParNom(String nom)`.

   <details><summary>Solution</summary>

   ```java
   interface Plugin {
       String getNom();
       void executer();
   }

   abstract class PluginBase implements Plugin {
       private String nom;
       private String description;

       public PluginBase(String nom, String description) {
           this.nom = nom;
           this.description = description;
       }

       @Override
       public String getNom() { return nom; }

       public void afficherInfos() {
           System.out.println(nom + " : " + description);
       }
   }

   class PluginCompression extends PluginBase {
       public PluginCompression() { super("compression", "réduit la taille des fichiers"); }
       @Override
       public void executer() { System.out.println("Compression des fichiers..."); }
   }

   class PluginStatistiques extends PluginBase {
       public PluginStatistiques() { super("statistiques", "calcule des moyennes"); }
       @Override
       public void executer() { System.out.println("Calcul des statistiques..."); }
   }

   class PluginChiffrement extends PluginBase {
       public PluginChiffrement() { super("chiffrement", "protège les données"); }
       @Override
       public void executer() { System.out.println("Chiffrement des données..."); }
   }

   class GestionnairePlugins {
       private Plugin[] plugins = new Plugin[10];
       private int nb = 0;

       public void ajouterPlugin(Plugin p) {
           if (nb < plugins.length) {
               plugins[nb] = p;
               nb++;
           }
       }

       public void executerTous() {
           for (int i = 0; i < nb; i++) {
               plugins[i].executer();
           }
       }

       public void executerParNom(String nom) {
           for (int i = 0; i < nb; i++) {
               if (plugins[i].getNom().equals(nom)) {
                   plugins[i].executer();
                   return;
               }
           }
           System.out.println("Aucun plugin nommé " + nom);
       }
   }

   public class TestPlugins {
       public static void main(String[] args) {
           GestionnairePlugins g = new GestionnairePlugins();
           g.ajouterPlugin(new PluginCompression());
           g.ajouterPlugin(new PluginStatistiques());
           g.ajouterPlugin(new PluginChiffrement());
           g.executerTous();
           g.executerParNom("chiffrement");
           g.executerParNom("audio");
       }
   }
   ```

   L'exécution réelle affiche :

   ```
   Compression des fichiers...
   Calcul des statistiques...
   Chiffrement des données...
   Chiffrement des données...
   Aucun plugin nommé audio
   ```

   `PluginBase` implémente `Plugin` mais n'écrit que `getNom()`. Elle peut laisser `executer()` sans corps, car la classe est abstraite. Chaque plugin concret doit alors écrire `executer()`. Le gestionnaire range des références `Plugin`, donc il n'a jamais besoin de connaître les classes concrètes. La liste est un tableau avec un compteur, comme la bibliothèque du TP 4 ; une `ArrayList` du chapitre 6 marche aussi.

   </details>
