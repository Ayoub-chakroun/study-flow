---
id: oop-idea
title: L'idée d'objet et ton premier programme
lang: fr
---

## Learn

Le logiciel est difficile parce qu'il devient gros, coûteux et fragile. Les bonnes solutions sont la **modularité** (de petites parties) et la **réutilisation** (se resservir de la même partie).

### Deux façons de concevoir

- **Procédurale** : on se demande « que doit faire mon programme ? ». On écrit d'abord les fonctions, puis on organise les données autour.
- **Orientée objet** : on se demande « de quoi est fait mon programme ? ». On trouve d'abord les choses du problème, puis on leur donne un comportement.

La faiblesse de l'approche procédurale, c'est le changement. Si la structure des données change, il faut retrouver chaque fonction qui la touche.

### Classe et objet

Une **classe** est un modèle. Un **objet** (une instance) est une chose réelle fabriquée à partir du modèle.

Une classe a deux sortes de membres :

- les **attributs** : des variables typées qui gardent l'état ;
- les **méthodes** : des blocs de code qui donnent le comportement.

```java
class BankAccount {
    String owner;
    double balance;

    double getBalance() { return balance; }
    void deposit(double v) { balance = balance + v; }
}
```

Chaque objet a sa propre copie des attributs. Les objets communiquent en appelant des méthodes, qu'on appelle des **messages**.

### Premier programme

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello the world");
    }
}
```

- Le fichier s'appelle `HelloWorld.java`, comme la classe publique.
- `main` est l'endroit où le programme démarre. `void` veut dire qu'elle ne renvoie rien.
- `public` veut dire visible par tous. `static` veut dire qu'elle appartient à la classe, pas à un objet.
- `System.out.println` affiche une ligne à l'écran.

Java est sensible à la casse. Les noms de classes commencent par une majuscule et les noms de méthodes par une minuscule.

### Erreurs fréquentes

- Donner au fichier un nom différent de celui de la classe publique.
- Écrire `Main` au lieu de `main`, et rien ne s'exécute.

## Learn (beginner)

### Penser en choses, pas en étapes

Imagine une bibliothèque. L'approche procédurale écrit une liste d'étapes : « prêter un livre », « rendre un livre ». L'approche objet liste d'abord les choses : les livres, les lecteurs, les employés. Ensuite, chaque chose apprend ce qu'elle sait faire.

### Une classe est un emporte-pièce

La **classe** est l'emporte-pièce. Les **objets** sont les biscuits. Tous les biscuits ont la même forme, mais chacun peut avoir une décoration différente.

Pour une classe `Book`, la forme dit : chaque livre a un `title` et un `author`. Un objet contient « Germinal » et « Zola ». Un autre contient « Le Seigneur des anneaux » et « Tolkien ».

### Attributs et méthodes

- Un **attribut** est un fait dont l'objet se souvient, comme un solde.
- Une **méthode** est quelque chose que l'objet sait faire, comme déposer de l'argent.

Un chien est une bonne image. Ses attributs sont le nom, la race et l'âge. Ses méthodes sont aboyer et rapporter.

### Lire le premier programme

Lis-le ligne par ligne, de l'extérieur vers l'intérieur.

1. `public class HelloWorld` ouvre une classe de ce nom.
2. `public static void main(String[] args)` est la porte d'entrée. Java entre toujours par ici.
3. `System.out.println("...")` écrit le texte et passe à la ligne suivante.
4. Chaque `}` ferme le bloc que son `{` a ouvert.

### Erreurs des étudiants

- Oublier le `;` à la fin d'une instruction.
- Écrire `string` en minuscule au lieu de `String`.

### Vérifie-toi

Qu'est-ce qu'une classe ?

<details><summary>Réponse</summary>

Un modèle qui décrit les attributs et les méthodes de ses objets.

</details>

### En une phrase

Une classe est le plan, un objet est une chose construite à partir du plan, et `main` est l'endroit où Java démarre.

## Key points

- Procédural : les fonctions d'abord. Orienté objet : les choses d'abord.
- Une classe a des attributs (l'état) et des méthodes (le comportement).
- Un objet est une instance d'une classe, avec ses propres valeurs d'attributs.
- Une classe publique par fichier, et le fichier porte le même nom.
- Le point d'entrée est `public static void main(String[] args)`.
- Java est sensible à la casse.

## Cards

Q: La question procédurale et la question orientée objet ?
A: Le procédural demande « que doit faire le programme ? ». L'orienté objet demande « de quoi est-il fait ? ».

Q: Qu'est-ce qu'une classe ?
A: Un modèle qui décrit les attributs et les méthodes de ses objets.

Q: Qu'est-ce qu'un objet ?
A: Une instance d'une classe, avec ses propres valeurs d'attributs.

Q: Qu'est-ce qu'un message ?
A: L'appel d'une méthode sur un objet.

Q: Pourquoi `main` est-elle déclarée `static` ?
A: Elle appartient à la classe, donc Java peut l'appeler sans créer d'objet.

Q: Que veut dire `void` ?
A: La méthode ne renvoie aucune valeur.

Q: Convention de nommage des classes et des méthodes ?
A: Les classes commencent par une majuscule. Les méthodes, attributs et variables commencent par une minuscule.

## Quiz

### Qu'est-ce qu'un objet ?
- [ ] Un modèle de classes
- [x] Une instance d'une classe
- [ ] Une méthode d'une classe
> La classe est le modèle. L'objet est une chose construite à partir d'elle.

### Quelle signature démarre un programme Java ?
- [ ] `public void main()`
- [x] `public static void main(String[] args)`
- [ ] `static Main(String args)`
> Java cherche exactement cette signature.

### Le fichier contient `public class Account`. Comment doit-il s'appeler ?
- [ ] `account.java`
- [x] `Account.java`
- [ ] N'importe quel nom
> Une classe publique et son fichier portent le même nom, avec les mêmes majuscules.

### Que veut dire `void` ?
- [x] Aucune valeur n'est renvoyée
- [ ] La méthode est vide
- [ ] La méthode est privée
> `void` est un type de retour qui veut dire « rien ne revient ».

## Practice

1. Écris une classe `Dog` avec les attributs `name` et `age` et une méthode `bark` qui affiche un message.
   <details><summary>Solution</summary>

   ```java
   class Dog {
       String name;
       int age;
       void bark() { System.out.println(name + " says woof"); }
   }
   ```

   </details>

2. Écris un programme qui affiche ton nom.
   <details><summary>Solution</summary>

   ```java
   public class Me {
       public static void main(String[] args) {
           System.out.println("Blur");
       }
   }
   ```

   </details>
