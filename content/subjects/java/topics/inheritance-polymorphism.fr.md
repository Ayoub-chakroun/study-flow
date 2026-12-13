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

Avec `maxval = 2`, trois appels à `inc()` laissent la valeur à 2. `dec()` est hérité sans changement.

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

Les interfaces ont évolué avec les versions de Java :

| Version de Java | Ce qu'une interface peut contenir |
| --- | --- |
| jusqu'à 7 | des méthodes abstraites et des constantes seulement |
| 8 | aussi des méthodes `default` (avec un corps) et des méthodes `static` |
| 9 et après | aussi des méthodes `private` |

**Pourquoi pas deux superclasses ?** Si deux classes mères définissaient toutes deux `f()`, Java ne saurait pas quel code exécuter. Les interfaces évitent le problème : une classe en implémente plusieurs, et c'est elle qui écrit l'unique corps de `f()`.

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

### Erreurs fréquentes

- **Oublier `super(...)` quand le parent n'a pas de constructeur sans paramètres.** Le `super()` caché ne trouve rien, donc le code ne compile pas.
- **Mettre `super(...)` après une autre instruction.** Ce doit être la première ligne.
- **Croire que le type déclaré choisit la méthode redéfinie.** C'est l'objet réel qui choisit. Le type déclaré décide seulement de ce qui compile.
- **Appeler une méthode propre à la sous-classe à travers une variable de la superclasse.** Fais d'abord un cast, après une vérification avec `instanceof`.
- **Faire un cast vers une classe sans lien.** C'est une erreur de compilation, pas d'exécution.
- **Écrire `new` sur une classe abstraite ou une interface.** Instancie plutôt une sous-classe concrète.
- **Implémenter une méthode d'interface sans `public`.** Cela réduirait l'accès, donc le compilateur refuse.
- **Utiliser l'héritage pour une relation « a un ».** Un cercle a un centre ; ce n'est pas un point.

### En une phrase

Une sous-classe réutilise son parent avec `extends` et le construit d'abord avec `super(...)`, et le type réel de l'objet choisit la méthode redéfinie qui s'exécute.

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
