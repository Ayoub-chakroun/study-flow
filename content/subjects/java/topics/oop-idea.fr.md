---
id: oop-idea
title: L'idée d'objet et ton premier programme
lang: fr
---

## Learn

Les programmes grandissent, et un programme qui grandit devient coûteux et fragile. Un changement en casse trois autres. La programmation orientée objet découpe un gros programme en parties qui peuvent changer chacune de leur côté.

Cette leçon couvre l'idée d'objet, la façon dont une classe décrit les objets, et le chemin d'un programme Java, du fichier texte jusqu'à l'exécution.

### Deux façons de concevoir un programme

Prends l'exemple du cours : une bibliothèque avec des livres, des journaux, des lecteurs et du personnel. Il y a deux façons de commencer.

- **Procédurale** : on demande « que doit faire mon programme ? ». On écrit d'abord les procédures (emprunter un livre, rendre un livre), puis on organise les données autour.
- **Orientée objet** : on demande « de quoi est composé mon programme ? ». On liste d'abord les choses (livres, lecteurs, employés), puis on donne à chacune son comportement.

Le point faible du procédural, c'est le changement. Si un livre a maintenant besoin d'un ISBN, il faut retrouver chaque procédure qui touche aux livres. Puis il faut ajouter des arguments, des variables et des instructions dans chacune.

Avec les objets, les données d'un livre et le code qui les utilise vivent ensemble, au même endroit. Un changement sur les livres reste surtout à cet endroit.

### Classe et objet

Beaucoup de choses de la bibliothèque se ressemblent. Chaque livre a un titre et un auteur. Chaque lecteur a un nom et un prénom. Une seule description peut les couvrir tous : une **classe**.

Un **objet** est une chose réelle construite à partir de la classe. On l'appelle aussi une **instance** de la classe, et le fait de la construire s'appelle l'**instanciation**.

| Classe | Ses attributs | Deux de ses objets |
| --- | --- | --- |
| `Livre` | titre, auteur | « Germinal », Zola / « Le Seigneur des anneaux », Tolkien |
| `Lecteur` | nom, prénom | Dupont, Alice / Durand, Anne |
| `Employe` | nom, prénom, statut | Deschamps, Arsène, bibliothécaire |

Tous les objets d'une classe ont la même structure et les mêmes méthodes. Chacun garde ses propres valeurs.

### Ce qu'il y a dans une classe

Une classe a des membres. Chaque membre est de l'un de ces deux types :

- un **attribut** : une variable typée qui garde une partie de l'état de l'objet ;
- une **méthode** : un bloc d'instructions qui donne un comportement à l'objet.

Voici la classe des transparents du cours :

```java
class CompteBancaire {
    String proprietaire;   // attribut
    double solde;          // attribut

    double getSolde() {    // méthode
        return solde;
    }

    void credite(double val) {  // méthode
        solde = solde + val;
    }
}
```

Remarque que `credite` modifie `solde` sans le recevoir en argument. Une méthode travaille toujours sur les attributs de son propre objet.

### Les objets s'envoient des messages

Un objet a un **état** (les valeurs actuelles de ses attributs) et un **comportement** (ses méthodes). Les objets travaillent ensemble en appelant les méthodes des autres. Un tel appel s'appelle un **message**.

```java
CompteBancaire c = new CompteBancaire();  // instanciation
c.proprietaire = "Alice";
c.credite(50);                             // un message à c
System.out.println(c.getSolde());          // affiche 50.0
```

`new CompteBancaire()` construit l'objet. `c.credite(50)` demande à cet objet précis d'exécuter sa méthode `credite`. Un deuxième compte garderait son propre solde.

<details><summary>Vérifie-toi : deux objets de la même classe partagent quoi, et diffèrent en quoi ?</summary>

Ils partagent la structure (la liste des attributs) et les méthodes. Ils diffèrent par les valeurs de leurs attributs, qui forment l'état de chaque objet.

</details>

### Ton premier programme

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello the world");
    }
}
```

Lis-le de l'extérieur vers l'intérieur :

1. `public class HelloWorld` déclare une classe. Le fichier doit s'appeler `HelloWorld.java`, avec les mêmes majuscules.
2. `public static void main(String[] args)` est le point d'entrée. Java démarre chaque programme ici.
3. `public` rend la méthode visible de l'extérieur. `static` la rattache à la classe, donc Java peut l'appeler sans construire d'objet.
4. `void` dit que la méthode ne renvoie rien. `args` est un tableau de `String` qui contient les arguments de la ligne de commande.
5. `System.out.println` affiche le texte et passe à la ligne.

Java est sensible à la casse : `Main` et `main` sont deux noms différents. Par convention, les classes commencent par une majuscule, les méthodes et les variables par une minuscule.

Un fichier peut contenir plusieurs classes, mais une seule peut être `public`. Cette classe publique donne son nom au fichier et contient en général `main`.

### Du code source au programme qui tourne

Java ne transforme pas ton code en code machine pour un seul processeur. Il passe par une forme intermédiaire appelée **bytecode**.

```mermaid
flowchart LR
  A["HelloWorld.java<br/>code source"] -- "javac HelloWorld.java" --> B["HelloWorld.class<br/>bytecode"]
  B -- "java HelloWorld" --> C["JVM<br/>charge, vérifie, exécute"]
  C --> D["Windows, Linux, macOS..."]
```

<p class="caption">On compile une fois avec javac. Toute machine qui a une JVM peut ensuite exécuter le même fichier .class.</p>

1. `javac HelloWorld.java` compile le source. Il signale les erreurs de syntaxe, ou écrit `HelloWorld.class`.
2. `java HelloWorld` lance la **JVM** (machine virtuelle Java). On donne le nom de la classe, sans `.class`.
3. La JVM charge le bytecode, le vérifie, puis l'exécute en commençant par `main`.

Un programme C est recompilé pour chaque type de machine. Le même fichier `.class` Java tourne sur toute machine qui a une JVM. C'est le slogan « écrire une fois, exécuter partout ».

Le prix à payer, c'est la vitesse et la mémoire. Exécuter du bytecode via une JVM est plus lent que du code natif, et la JVM consomme de la mémoire. En échange, un **ramasse-miettes** libère les objets inutiles pour toi, donc il n'y a pas de `delete`.

En plus de `javac` et `java`, la JDK fournit `jdb` (un débogueur), `javap` (montre le contenu d'un `.class`) et `javadoc` (génère une documentation HTML).

<details><summary>Vérifie-toi : que produit javac, et qui l'exécute ?</summary>

`javac` produit un fichier `.class` qui contient du bytecode. La JVM, lancée avec la commande `java`, charge et exécute ce bytecode.

</details>

### Lire la ligne de commande

Les mots tapés après le nom de la classe arrivent dans `args`. Avec `java Hello Ali Sana`, `args[0]` vaut `"Ali"`, `args[1]` vaut `"Sana"` et `args.length` vaut 2.

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello " + args[0] + " !");
    }
}
```

Le `+` colle les chaînes. Ce programme marche avec un argument, mais il plante sans argument. L'exemple résolu corrige ça.

### Exemple résolu : saluer chaque nom donné

Le TP 1 demande un programme où `java Hello Toto` affiche `Hello Toto !`, et qui marche aussi sans argument. Ensuite, il doit saluer chaque nom donné.

1. **Trouver le plantage.** Sans argument, `args` est vide et `args[0]` n'existe pas. Java s'arrête avec une `ArrayIndexOutOfBoundsException`.
2. **Le protéger.** Tester `args.length` avant de lire `args[0]`.
3. **Saluer chaque nom.** Parcourir le tableau de l'indice 0 à `args.length - 1`.

```java
public class Hello {
    public static void main(String[] args) {
        if (args.length == 0) {
            System.out.println("Hello World !");
        }
        for (int i = 0; i < args.length; i++) {
            System.out.println("Hello " + args[i] + " !");
        }
    }
}
```

`java Hello` affiche `Hello World !`. `java Hello Ali Sana` affiche deux lignes : `Hello Ali !` et `Hello Sana !`.

### Erreurs fréquentes

- **Le fichier et la classe ont des noms différents.** `public class Hello` dans `Hello2.java` ne compile pas. La classe publique et son fichier doivent porter le même nom.
- **`java Hello.class`.** La commande `java` prend le nom de la classe, pas le nom du fichier.
- **Écrire `Main` ou `string`.** Java est sensible à la casse. Il faut `main` et `String`.
- **Lire `args[0]` sans vérifier.** Sans argument, cela lève une exception. Teste `args.length` d'abord.
- **Confondre classe et objet.** La classe est la description. Les objets sont créés à partir d'elle avec `new`.

### En une phrase

Une classe décrit les attributs et les méthodes que ses objets partagent, et `javac` compile un programme Java en bytecode que toute JVM peut exécuter, en commençant par `main`.

## Key points

- Procédural : les fonctions d'abord. Orienté objet : les choses d'abord.
- Une classe a des attributs (l'état) et des méthodes (le comportement).
- Un objet est une instance d'une classe, avec ses propres valeurs d'attributs.
- Une classe publique par fichier, et le fichier porte le même nom.
- Le point d'entrée est `public static void main(String[] args)`.
- Java est sensible à la casse.
- `javac` compile le `.java` en bytecode (`.class`). `java` lance la JVM, qui l'exécute.
- Le bytecode tourne sur toute machine qui a une JVM : écrire une fois, exécuter partout.
- Les arguments de la ligne de commande arrivent dans `args`, et `args.length` donne leur nombre.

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

Q: Qu'est-ce que l'instanciation ?
A: Créer un objet à partir d'une classe avec `new`. L'objet reçoit ses propres valeurs d'attributs.

Q: Que produit `javac Hello.java` ?
A: Un fichier `Hello.class` qui contient du bytecode, ou une liste d'erreurs de syntaxe.

Q: Qu'est-ce que le bytecode ?
A: Le code intermédiaire produit par `javac`. Il n'est lié à aucun processeur, et la JVM l'exécute.

Q: Pourquoi dit-on que Java est portable ?
A: Le même fichier `.class` tourne sur toute machine qui a une JVM : écrire une fois, exécuter partout.

Q: Comment connaître le nombre d'arguments de la ligne de commande ?
A: `args.length`.

Q: Principal défaut de l'approche procédurale ?
A: Un changement dans la structure des données oblige à modifier chaque procédure qui l'utilise.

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

### Quelle commande exécute la classe compilée `Hello` ?
- [ ] `java Hello.class`
- [x] `java Hello`
- [ ] `javac Hello`
> `java` prend le nom de la classe. `javac` compile, il n'exécute pas.

### `java Hello` est lancé sans argument, et `main` affiche `args[0]`. Que se passe-t-il ?
- [ ] Une ligne vide s'affiche
- [ ] `null` s'affiche
- [x] Le programme s'arrête avec une `ArrayIndexOutOfBoundsException`
> `args` est vide, donc l'indice 0 n'existe pas.

### Qu'est-ce qui rend un programme Java portable ?
- [ ] Il est compilé en code machine pour chaque processeur
- [x] Son bytecode tourne sur toute machine qui a une JVM
- [ ] Il n'a pas de méthode `main`
> C'est la JVM, pas le programme, qui est propre à chaque machine.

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

3. (TP 1) Tu enregistres `public class Hello` dans un fichier `Hello2.java` et tu lances `javac Hello2.java`. Que se passe-t-il, et pourquoi ?
   <details><summary>Solution</summary>

   Le compilateur refuse, avec une erreur du type « class Hello is public, should be declared in a file named Hello.java ». Une classe publique doit être dans un fichier qui porte exactement son nom.

   </details>

4. (TP 1) Écris `Occ.java`. Il vérifie si le premier argument réapparaît plus loin sur la ligne de commande. `java Occ aaaa bbb AA cc` affiche `Non trouvé`, et `java Occ aaaa bbb AA aaaa cc` affiche `Trouvé`.
   <details><summary>Solution</summary>

   ```java
   public class Occ {
       public static void main(String[] args) {
           boolean trouve = false;
           for (int i = 1; i < args.length; i++) {
               if (args[0].equals(args[i])) {
                   trouve = true;
               }
           }
           System.out.println(trouve ? "Trouvé" : "Non trouvé");
       }
   }
   ```

   La boucle commence à 1, donc le premier argument n'est pas comparé à lui-même. Les chaînes se comparent avec `equals`, pas avec `==`.

   </details>

5. (TP 1) Écris `Somme`. Une méthode statique `public static int somme(int[] tab)` renvoie la somme de `{1, 23, 12, -4, 6, 89, 2}`, et `main` se contente de l'appeler et d'afficher le résultat. Ajoute ensuite une méthode `moyenne` qui renvoie la moyenne.
   <details><summary>Solution</summary>

   ```java
   public class Somme {
       public static int somme(int[] tab) {
           int s = 0;
           for (int i = 0; i < tab.length; i++) {
               s += tab[i];
           }
           return s;
       }

       public static double moyenne(int[] tab) {
           return (double) somme(tab) / tab.length;
       }

       public static void main(String[] args) {
           int[] t = {1, 23, 12, -4, 6, 89, 2};
           System.out.println(somme(t));    // 129
           System.out.println(moyenne(t));  // 18.428571428571427
       }
   }
   ```

   Le cast `(double)` compte. Sans lui, `129 / 7` est une division entière et donne 18.

   </details>
