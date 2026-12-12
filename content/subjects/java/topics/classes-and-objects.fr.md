---
id: classes-and-objects
title: Classes, constructeurs et méthodes
lang: fr
---

## Learn

### Anatomie d'une classe

```java
public class BankAccount {
    private String name;          // variables d'instance (attributs)
    private int balance;

    public BankAccount(String n, int b) {   // constructeur
        name = n;
        balance = b;
    }
    public String getName() { return name; }     // accesseur
    public void setName(String n) { name = n; } // modificateur
    public void deposit(int amount) { balance += amount; }
}
```

Une classe contient des attributs, des constructeurs, des accesseurs et modificateurs (get/set), et des méthodes.

### Créer des objets

```java
BankAccount a;                      // une référence, pas encore d'objet
a = new BankAccount("Sami", 100);   // new construit l'objet
a.deposit(50);                      // envoyer un message
```

### Les constructeurs

- Même nom que la classe et pas de type de retour.
- Appelés automatiquement par `new`.
- Une classe peut avoir plusieurs constructeurs avec des paramètres différents (des **signatures** différentes).
- Si tu n'en écris aucun, Java en ajoute un par défaut, sans paramètre. Si tu écris un constructeur, celui par défaut disparaît.

### Les méthodes

Java passe chaque argument **par valeur**.

- Pour un primitif, la méthode reçoit une copie. L'original ne change jamais.
- Pour un objet, la méthode reçoit une copie de la **référence**. Elle peut modifier le contenu de l'objet, mais elle ne peut pas faire pointer la variable de l'appelant ailleurs.

La **surcharge**, ce sont plusieurs méthodes avec le même nom et des paramètres différents. On ne peut pas surcharger en changeant seulement le type de retour.

### Les variables

- Les **variables d'instance** vivent dans l'objet et gardent leurs valeurs entre les appels.
- Les **variables locales** vivent pendant un seul appel de méthode.

### Le ramasse-miettes

Un objet qui n'a plus aucune référence est détruit par le ramasse-miettes (garbage collector). Écrire `d1 = null` supprime une référence.

### Erreurs fréquentes

- Donner un type de retour à un constructeur, ce qui en fait une méthode ordinaire.
- S'attendre à ce qu'une méthode échange deux arguments `int`.

## Learn (beginner)

### Plan et maison

Une classe est le plan d'une maison. `new` construit une maison à partir de lui. On peut construire beaucoup de maisons à partir d'un plan, chacune peinte différemment.

### Le constructeur est la liste d'emménagement

Quand une maison est construite, le constructeur fixe les premières valeurs : le propriétaire et la couleur. Il porte le même nom que la classe et ne renvoie jamais rien.

Si tu n'écris aucun constructeur, Java fournit une liste vierge. Dès que tu écris le tien, la liste vierge disparaît.

### Getters et setters

Les attributs sont privés, comme une pièce fermée à clé. Le getter permet de regarder par une fenêtre. Le setter permet de demander une modification, et tu peux refuser une mauvaise valeur, par exemple un âge négatif.

### Passage par valeur, avec une subtilité

Java donne toujours à une méthode une copie de ce que tu passes.

- Passe un `int` : la méthode reçoit une copie du nombre. Ton nombre ne change pas.
- Passe un tableau ou un objet : la méthode reçoit une copie de l'adresse. Les deux adresses mènent à la même maison. Donc modifier la maison dans la méthode la modifie aussi pour toi.

L'exemple de tableau du cours le montre. La méthode fait `sejour[4] = "Mougins"` et l'appelant voit `Mougins`.

### La surcharge en une image

Deux méthodes de même nom mais avec des paramètres différents, ce sont deux portes avec la même enseigne et des clés différentes. Java choisit la porte qui correspond à tes arguments.

### Erreurs des étudiants

- Déclarer une variable locale avec le même nom qu'un attribut. Cela masque l'attribut.
- Oublier `new`, puis obtenir une `NullPointerException`.

### Vérifie-toi

Quand Java fournit-il un constructeur par défaut ?

<details><summary>Réponse</summary>

Seulement quand la classe ne déclare aucun constructeur.

</details>

### En une phrase

Une classe est le plan, `new` construit un objet, le constructeur l'initialise, et les arguments sont toujours copiés.

## Key points

- Une classe a des attributs, des constructeurs, des accesseurs/modificateurs et des méthodes.
- Un constructeur porte le nom de la classe et n'a pas de type de retour.
- Écrire un constructeur supprime celui par défaut.
- Les arguments sont passés par valeur. Pour les objets, c'est la référence qui est copiée.
- Surcharge : même nom, paramètres différents. Le type de retour seul ne suffit pas.
- Le ramasse-miettes libère les objets sans référence.

## Cards

Q: Qu'est-ce qu'un constructeur ?
A: Une méthode spéciale qui porte le nom de la classe, sans type de retour, appelée par `new` pour initialiser l'objet.

Q: Quand Java fournit-il un constructeur par défaut ?
A: Seulement quand la classe ne déclare aucun constructeur.

Q: Comment Java passe-t-il les paramètres ?
A: Toujours par valeur. Pour les objets, la référence est copiée.

Q: Une méthode peut-elle modifier un objet passé en argument ?
A: Oui, son contenu. Elle ne peut pas changer la référence de l'appelant.

Q: Qu'est-ce que la surcharge ?
A: Plusieurs méthodes avec le même nom et des listes de paramètres différentes.

Q: Pourquoi la surcharge par le seul type de retour est-elle interdite ?
A: Deux méthodes auraient la même signature, donc Java ne peut pas choisir.

Q: Que fait le ramasse-miettes ?
A: Il détruit les objets vers lesquels aucune référence ne pointe.

Q: Variable d'instance ou variable locale ?
A: Une variable d'instance vit dans l'objet. Une variable locale ne vit que pendant un appel de méthode.

## Quiz

### Une classe déclare seulement `Point(int x, int y)`. `new Point()` est-il permis ?
- [ ] Oui, le constructeur par défaut existe
- [x] Non
- [ ] Oui, avec des zéros
> Écrire un constructeur supprime celui par défaut.

### Une méthode reçoit un `int[] t` et fait `t[0] = 99;`. Que voit l'appelant ?
- [ ] Aucun changement
- [x] `t[0]` vaut 99
- [ ] Une erreur de compilation
> La référence est copiée, mais les deux copies mènent au même tableau.

### Une méthode reçoit un `int n` et fait `n = 99;`. Que voit l'appelant ?
- [x] Aucun changement
- [ ] `n` vaut 99
- [ ] Une erreur de compilation
> Un primitif est copié. Seule la copie change.

### Quelle paire peut être une surcharge dans une classe ?
- [ ] `int f(int a)` et `double f(int a)`
- [x] `int f(int a)` et `int f(int a, int b)`
- [ ] `void f()` et `int f()`
> Les listes de paramètres doivent être différentes.

## Practice

1. Écris une classe `Student` avec un attribut privé `name`, un constructeur et un getter.
   <details><summary>Solution</summary>

   ```java
   public class Student {
       private String name;
       public Student(String name) { this.name = name; }
       public String getName() { return name; }
   }
   ```

   </details>

2. Pourquoi `Person p; p.setAge(3);` échoue-t-il ?
   <details><summary>Solution</summary>

   `p` est déclarée mais aucun objet n'a été créé avec `new`. Elle ne contient aucune référence, donc l'appel échoue avec une `NullPointerException` (le compilateur refuse aussi une variable locale non initialisée).

   </details>
