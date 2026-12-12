---
id: inheritance-polymorphism
title: Héritage, polymorphisme et interfaces
lang: fr
---

## Learn

### Réutiliser par composition et par extension

- **Composition** : une classe a un attribut qui est une autre classe. Une `Person` a une `Date` de naissance. C'est une relation « a un ».
- **Héritage** : une classe en étend une autre. Un `Student` est une `Person`. C'est une relation « est un ».

### L'héritage

```java
class Person {
    protected String name;
    Person(String name) { this.name = name; }
    void display() { System.out.println(name); }
}
class Student extends Person {
    private int level;
    Student(String name, int level) {
        super(name);          // première ligne
        this.level = level;
    }
    @Override
    void display() { super.display(); System.out.println(level); }
}
```

- `extends` donne tous les attributs et toutes les méthodes de la superclasse.
- Java a un héritage **simple** : un seul parent.
- Toute classe hérite de `Object` par défaut.
- Une sous-classe ne peut pas supprimer un membre. Elle peut ajouter des membres et **redéfinir** des méthodes.
- `super(...)` appelle le constructeur du parent et doit venir en premier. `super.m()` appelle la version du parent de `m`.
- `final` sur une méthode interdit la redéfinition. `final` sur une classe interdit l'héritage.

### Redéfinition ou surcharge

- **Redéfinition** (overriding) : même signature dans une sous-classe, nouveau comportement.
- **Surcharge** (overloading) : même nom, paramètres différents.

### Le polymorphisme

Une référence de type `Person` peut contenir un `Student`. La méthode exécutée est choisie selon le **type réel de l'objet** à l'exécution (liaison dynamique).

```java
Person p = new Student("Sami", 2);
p.display();   // exécute Student.display
```

### Les classes abstraites

Une classe `abstract` ne peut pas être instanciée. Elle peut contenir des méthodes abstraites, qui n'ont pas de corps. Les sous-classes doivent les implémenter.

```java
abstract class Shape { abstract double area(); }
class Circle extends Shape {
    double r;
    double area() { return Math.PI * r * r; }
}
```

### Les interfaces

Une interface liste des méthodes sans code. Une classe l'**implémente** et peut en implémenter plusieurs.

```java
interface Drawable { void draw(); }
class Circle2 implements Drawable { public void draw() { ... } }
```

Les méthodes d'une interface sont publiques. C'est ainsi que Java obtient une forme d'héritage multiple.

### Autres règles du chapitre 4

**Constructeurs.** Un constructeur de sous-classe appelle par défaut le constructeur sans argument du parent. Pour en appeler un autre, écris `super(...)` comme **première** instruction. Si la sous-classe n'a aucun constructeur, son constructeur par défaut appelle celui sans argument du parent.

```java
class A { public A(int n) { } }   // seulement A(int)
class B extends A { }              // erreur de compilation
```

Le constructeur par défaut de `B` cherche `A()`, qui n'existe pas. Si `A` n'avait aucun constructeur, il n'y aurait pas de problème : Java lui en donnerait un par défaut.

**`final`.** Une méthode `final` ne peut pas être redéfinie. Une classe `final` ne peut pas avoir de sous-classes, donc elle ne peut pas être aussi `abstract`. Une méthode `abstract`, au contraire, **doit** être redéfinie par toute sous-classe concrète.

**`super` et attributs masqués.** Une sous-classe peut déclarer un attribut du même nom qu'un attribut du parent ; celui du parent est masqué. `super.x` atteint l'attribut du parent et `super.m()` la méthode du parent. `super.super.x` est une erreur de syntaxe. Le cast `((A)this).x` atteint un attribut masqué plus haut, mais `((B)this).m()` exécute toujours le `m()` propre à l'objet : les attributs suivent le type déclaré, les méthodes suivent le type réel.

**Accès lors d'une redéfinition.** Une redéfinition garde la même signature et ne peut pas réduire le niveau d'accès : une méthode `public` ne peut pas devenir `private`. Les attributs privés du parent restent privés ; utilise des getters publics, ou `protected` pour les ouvrir aux sous-classes.

**`instanceof` et cast.** `instanceof` dit si un objet est une instance d'une classe, y compris de ses parents. Avec `final class Circle extends Ellipse` :

```java
Ellipse e = new Ellipse(2.0, 4.0);
Circle c = new Circle(2.0);
e instanceof Circle;   // false
c instanceof Ellipse;  // true : un cercle est une ellipse
e = c;                 // OK : surclassement (upcast)
e instanceof Circle;   // maintenant true : l'objet réel est un Circle
e.getRadius();         // erreur de compilation : Ellipse n'a pas getRadius()
c = e;                 // erreur de compilation : il faut un cast, c = (Circle) e;
```

**Plusieurs interfaces.** Java interdit d'étendre deux classes : quel code s'exécuterait si les deux avaient une méthode du même nom ? À la place, une classe étend **une** classe et implémente **plusieurs** interfaces, et une interface peut étendre plusieurs interfaces. Comme les interfaces ne font que déclarer des méthodes (leurs attributs sont des constantes, `final`), il n'y a pas de conflit de définitions. Depuis Java 8, les interfaces peuvent aussi contenir des méthodes par défaut et des méthodes static.

```java
interface Personne { }
interface Chercheur extends Personne { }
class Enseignant implements Personne { }
class EnseignantChercheur extends Enseignant implements Chercheur { }
```

### Erreurs fréquentes

- Oublier `super(...)` quand le parent n'a pas de constructeur par défaut.
- Croire que le type déclaré décide quelle redéfinition s'exécute. C'est le type réel.

## Learn (beginner)

### « Est un » et « a un »

Pose une question pour choisir. « Un étudiant est-il une personne ? » Oui, donc utilise l'héritage. « Une personne a-t-elle une date de naissance ? » Oui, donc utilise un attribut. Une personne n'est pas une date.

### Les traits de famille

Un enfant hérite des traits de la famille. Un `Student` reçoit gratuitement `name` et `display()` de `Person`. L'étudiant ajoute ce qui est nouveau, comme un `level`.

L'enfant peut aussi changer un trait. C'est la **redéfinition**. Le `display` de l'étudiant affiche aussi le niveau, et il peut toujours appeler la version du parent avec `super.display()`.

### La chaîne des constructeurs

Les parents d'abord. Avant de construire un étudiant, il faut construire la partie personne. Donc la première ligne du constructeur de l'étudiant appelle `super(name)`.

### Le polymorphisme : un bouton, plusieurs résultats

Imagine une télécommande avec un seul bouton, « dessiner ». Pointe-la vers un cercle et elle dessine un cercle. Pointe-la vers un carré et elle dessine un carré. Le bouton est le même. C'est l'objet qui décide ce qui se passe.

En code : `Shape s = new Circle();` puis `s.area()` exécute la version du cercle. Java regarde ce qu'est vraiment l'objet, pas l'étiquette de la variable.

### Classe abstraite : un plan inachevé

Une `Shape` a une aire, mais personne ne peut calculer « l'aire d'une forme » en général. Donc `Shape` est abstraite et dit « chaque forme doit donner une aire ». Circle et Square terminent le travail.

### Interface : un contrat

Une interface est un contrat : « je promets d'avoir ces méthodes ». Une classe peut signer plusieurs contrats, mais elle ne peut étendre qu'un seul parent.

### Erreurs des étudiants

- Essayer `new Shape()` sur une classe abstraite.
- Écrire une redéfinition avec une liste de paramètres différente, ce qui crée une surcharge à la place.

### Vérifie-toi

Une classe Java peut-elle avoir deux parents ?

<details><summary>Réponse</summary>

Non, une seule superclasse. Elle peut implémenter plusieurs interfaces.

</details>

### En une phrase

L'héritage partage le code, la redéfinition le change, et le polymorphisme choisit la bonne version à l'exécution.

## Key points

- `extends` : héritage simple. Tout hérite de `Object`.
- `super(...)` en premier dans le constructeur. `super.m()` appelle la méthode du parent.
- Redéfinition : même signature. Surcharge : paramètres différents.
- Polymorphisme : le type réel de l'objet décide de la méthode.
- Une classe abstraite ne peut pas être instanciée. Les méthodes abstraites n'ont pas de corps.
- Une classe peut implémenter plusieurs interfaces.
- `final` bloque la redéfinition (méthode) ou l'héritage (classe).

## Cards

Q: Mot-clé pour hériter d'une classe ?
A: `extends`.

Q: Une classe Java peut-elle avoir deux parents ?
A: Non, une seule superclasse. Elle peut implémenter plusieurs interfaces.

Q: Quelle est la racine de toutes les classes ?
A: `java.lang.Object`.

Q: Que fait `super(...)` ?
A: Il appelle un constructeur de la superclasse. Ce doit être la première ligne.

Q: Redéfinition ou surcharge ?
A: La redéfinition réécrit une méthode avec la même signature dans une sous-classe. La surcharge ajoute une méthode du même nom avec d'autres paramètres.

Q: Qu'est-ce que la liaison dynamique ?
A: La méthode exécutée dépend du type réel de l'objet à l'exécution.

Q: Peut-on instancier une classe abstraite ?
A: Non. On instancie une de ses sous-classes concrètes.

Q: Que signifie `final class` ?
A: Aucune classe ne peut en hériter.

Q: Mot-clé pour une classe qui utilise une interface ?
A: `implements`.

Q: A n'a que le constructeur A(int). B étend A et ne déclare aucun constructeur. Que se passe-t-il ?
A: Erreur de compilation : le constructeur par défaut de B essaie d'appeler A(), qui n'existe pas.

Q: Que signifie final sur une méthode et sur une classe ?
A: Une méthode final ne peut pas être redéfinie ; une classe final ne peut pas être étendue.

Q: Une redéfinition peut-elle rendre privée une méthode publique ?
A: Non. Une redéfinition ne peut pas réduire le niveau d'accès.

Q: super.super.m() est-il permis ?
A: Non, c'est une erreur de syntaxe. super n'atteint que le parent direct.

Q: Combien de classes et d'interfaces une classe Java peut-elle étendre ou implémenter ?
A: Une classe, et autant d'interfaces qu'on veut.

## Quiz

### `Ellipse e = new Circle(2.0);` puis `e.getRadius();` où seul Circle a getRadius(). Résultat ?
- [ ] Exécute le getRadius() de Circle
- [x] Erreur de compilation
- [ ] Exception à l'exécution
> Le compilateur vérifie le type déclaré, Ellipse, qui n'a pas getRadius(). Il faut un cast : ((Circle) e).getRadius().

### `Person p = new Student(...)` ; `p.display()` exécute quelle version ?
- [ ] `Person.display`
- [x] `Student.display`
- [ ] Aucune
> La liaison dynamique utilise le type réel, qui est `Student`.

### Qu'est-ce qui ne va pas dans `Shape s = new Shape();` quand `Shape` est abstraite ?
- [x] Une classe abstraite ne peut pas être instanciée
- [ ] `s` devrait être `final`
- [ ] Rien ne va mal
> Crée plutôt une sous-classe concrète.

### Le parent n'a que `Person(String name)`. Que doit faire un constructeur de sous-classe ?
- [ ] Rien
- [x] Appeler `super(name)` en premier
- [ ] Redéclarer `name`
> Aucun constructeur par défaut n'existe, donc l'appel doit être explicite.

### Combien d'interfaces une classe peut-elle implémenter ?
- [ ] Une
- [x] Autant qu'on veut
- [ ] Aucune
> C'est ainsi que Java offre une forme d'héritage multiple.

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
