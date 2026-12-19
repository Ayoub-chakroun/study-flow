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

<figure class="fig">
<svg viewBox="0 0 340 442" role="img" aria-label="Une classe, deux objets">
<rect class="f-a" x="16" y="2" width="308" height="116" rx="10"/>
<text class="f-c f-b f-l" x="26" y="25.2">classe Livre</text>
<text class="f-xs f-l" x="28" y="59.5">titre</text>
<rect class="f-box f-dash" x="76" y="40" width="238" height="30" rx="6"/>
<text class="f-xs f-l" x="28" y="99.5">auteur</text>
<rect class="f-box f-dash" x="76" y="80" width="238" height="30" rx="6"/>
<text class="f-xs f-l" x="148.71" y="24.6">le formulaire vide</text>
<path class="f-line" d="M170,120 L170.0,181.0"/>
<polygon class="f-head" points="170.0,189.0 164.0,178.0 176.0,178.0"/>
<rect class="f-y" x="144.911" y="139.5" width="50.1775" height="29" rx="14.5"/>
<text class="f-c f-yt" x="170" y="159.2">new</text>
<rect class="f-box" x="16" y="190" width="308" height="116" rx="10"/>
<text class="f-xs f-b f-l" x="26" y="212.6">objet 1</text>
<text class="f-xs f-l" x="28" y="247.6">titre</text>
<rect class="f-box" x="76" y="228" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="248.6">Germinal</text>
<text class="f-xs f-l" x="28" y="287.6">auteur</text>
<rect class="f-box" x="76" y="268" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="288.6">Zola</text>
<rect class="f-box" x="16" y="322" width="308" height="116" rx="10"/>
<text class="f-xs f-b f-l" x="26" y="344.6">objet 2</text>
<text class="f-xs f-l" x="28" y="379.6">titre</text>
<rect class="f-box" x="76" y="360" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="380.6">Le Seigneur des anneaux</text>
<text class="f-xs f-l" x="28" y="419.6">auteur</text>
<rect class="f-box" x="76" y="400" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="420.6">Tolkien</text>
<path class="f-line" d="M324,98 L334,98 L334,340 L333.0,340.0"/>
<polygon class="f-head" points="325.0,340.0 336.0,334.0 336.0,346.0"/>
</svg>
</figure>

<p class="caption">Une classe, deux objets : les mêmes cases, chacun avec ses propres valeurs.</p>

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

<figure class="fig">
<svg viewBox="0 0 340 495" role="img" aria-label="De HelloWorld.java à un programme qui tourne">
<rect class="f-box" x="25" y="2" width="290" height="66.25" rx="10"/>
<text class="f-c f-b" x="170" y="28.6">HelloWorld.java</text>
<text class="f-s" x="170" y="52.4">le code source que tu écris</text>
<path class="f-line" d="M170,70.25 L170.0,143.2"/>
<polygon class="f-head" points="170.0,151.2 164.0,140.2 176.0,140.2"/>
<rect class="f-y" x="60.3787" y="95.75" width="219.243" height="29" rx="14.5"/>
<text class="f-c f-yt" x="170" y="115.5">javac HelloWorld.java</text>
<rect class="f-box" x="25" y="152.25" width="290" height="66.25" rx="10"/>
<text class="f-c f-b" x="170" y="178.9">HelloWorld.class</text>
<text class="f-s" x="170" y="202.7">bytecode, le même partout</text>
<path class="f-line" d="M170,220.5 L170.0,293.5"/>
<polygon class="f-head" points="170.0,301.5 164.0,290.5 176.0,290.5"/>
<rect class="f-y" x="88.5562" y="246" width="162.888" height="29" rx="14.5"/>
<text class="f-c f-yt" x="170" y="265.8">java HelloWorld</text>
<rect class="f-a" x="25" y="302.5" width="290" height="67.5" rx="10"/>
<text class="f-b" x="170" y="330.1">JVM</text>
<text class="f-s" x="170" y="354.1">le charge, le vérifie, l'exécute</text>
<path class="f-line" d="M170,372 L64.5,412.2"/>
<polygon class="f-head" points="57.0,415.0 65.1,405.5 69.4,416.7"/>
<rect class="f-box" x="5" y="416" width="104" height="44" rx="10"/>
<text x="57" y="443.6">Windows</text>
<path class="f-line" d="M170,372 L170.0,407.0"/>
<polygon class="f-head" points="170.0,415.0 164.0,404.0 176.0,404.0"/>
<rect class="f-box" x="118" y="416" width="104" height="44" rx="10"/>
<text x="170" y="443.6">Linux</text>
<path class="f-line" d="M170,372 L275.5,412.2"/>
<polygon class="f-head" points="283.0,415.0 270.6,416.7 274.9,405.5"/>
<rect class="f-box" x="231" y="416" width="104" height="44" rx="10"/>
<text x="283" y="443.6">macOS</text>
<text class="f-s" x="170" y="486.9">toute machine qui a une JVM</text>
</svg>
</figure>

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

### D'où vient Java

Les diapos ajoutent un peu d'histoire, qui peut tomber en question de cours :

- Sun Microsystems a créé Java au début des années 1990, sous la direction de James Gosling, comme un petit langage portable pour les appareils électroniques. Son premier nom, Oak, était déjà pris.
- Java est rendu public en 1995, et Netscape l'exécute dans son navigateur web.
- Java 5 (2004) apporte les génériques, `enum`, la boucle for-each et l'autoboxing.
- Depuis Java 9, une nouvelle version sort tous les six mois. Seules les versions **LTS** (Long Term Support), comme 11, 17 et 21, sont maintenues pendant des années.

La JVM elle-même fait trois tâches, qui correspondent à la figure plus haut : le **chargeur de classes** (class loader) charge le bytecode, le **vérificateur de bytecode** le contrôle, et l'**interpréteur** l'exécute.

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

## Learn (beginner)

Cette version part de zéro. Tu n'as besoin de rien savoir sur la programmation. Avance étape par étape, et fais chaque « Essaie » avant de continuer.

### Ce que tu sauras faire

À la fin de cette leçon, tu sauras :

1. expliquer les mots **classe**, **objet**, **instance** et **instanciation**, avec un exemple ;
2. montrer les **attributs** et les **méthodes** d'une classe ;
3. écrire, compiler et exécuter un premier programme Java ;
4. dire ce que fait `javac`, ce que fait `java`, et ce qu'est la JVM ;
5. lire les mots tapés après `java Hello`, sans faire planter le programme.

### Étape 1 : ce qu'est un programme

Un **programme** est une liste d'instructions pour l'ordinateur. L'ordinateur les fait l'une après l'autre, de haut en bas, comme une recette de cuisine.

L'ordinateur ne comprend que des instructions très précises. On les écrit donc dans un **langage de programmation**, avec des règles strictes. Java est l'un de ces langages.

Un programme Java s'écrit dans un simple fichier texte. Son nom finit par `.java`, par exemple `Hello.java`. Ce texte s'appelle le **code source**.

<details><summary>Essaie : un programme, l'ordinateur le devine ou le suit exactement ?</summary>

Il le suit exactement, instruction par instruction. Si une instruction est fausse, l'ordinateur ne la corrige pas pour toi. C'est pour ça que les règles de Java comptent autant.

</details>

### Étape 2 : pourquoi on découpe un programme en objets

Les petits programmes sont faciles. Les gros sont difficiles, parce qu'un changement peut casser d'autres parties.

Pense à un programme pour une bibliothèque. Il gère des livres, des journaux, des lecteurs et du personnel. Il y a deux façons de commencer.

| Façon | Première question | Ce que tu écris d'abord |
| --- | --- | --- |
| **Procédurale** | « Que doit faire le programme ? » | les actions : prêter un livre, rendre un livre |
| **Orientée objet** | « De quoi est fait le programme ? » | les choses : livres, lecteurs, employés |

Imagine maintenant que chaque livre a besoin d'un nouveau numéro, l'ISBN.

- Dans la façon procédurale, tu cherches toutes les actions qui utilisent des livres, et tu modifies chacune.
- Dans la façon objet, tout ce qui concerne les livres est rangé au même endroit. Tu modifies cet endroit, et le reste ne bouge pas.

C'est toute la raison de la **programmation orientée objet** (POO) : garder chaque chose avec son code, pour qu'un changement reste petit.

<details><summary>Essaie : dans la façon objet, où ajoutes-tu l'ISBN ?</summary>

À l'endroit unique qui décrit les livres. Les autres parties du programme n'ont pas besoin de changer.

</details>

### Étape 3 : classe et objet

Regarde deux livres : « Germinal » de Zola, et « Le Seigneur des anneaux » de Tolkien. Ce sont deux livres différents, mais ils ont le même genre d'informations : un titre et un auteur.

On écrit donc la description une seule fois. Cette description est une **classe**. Vois-la comme un formulaire vide, avec des cases à remplir.

Chaque vrai livre est un **objet**. C'est un exemplaire rempli du formulaire. Un autre mot pour objet est **instance**. Fabriquer un nouvel objet à partir d'une classe s'appelle l'**instanciation**.

| Mot | Sens | Exemple de la bibliothèque |
| --- | --- | --- |
| classe | la description, le formulaire vide | `Livre` : a un titre et un auteur |
| objet (instance) | une vraie chose faite à partir de la classe | « Germinal », Zola |
| instanciation | l'action de fabriquer un objet | fabriquer l'objet « Germinal » |

Une classe peut donner beaucoup d'objets. Ils ont tous les mêmes cases. Chacun a ses propres valeurs dans les cases.

<figure class="fig">
<svg viewBox="0 0 340 442" role="img" aria-label="Une classe, deux objets">
<rect class="f-a" x="16" y="2" width="308" height="116" rx="10"/>
<text class="f-c f-b f-l" x="26" y="25.2">classe Livre</text>
<text class="f-xs f-l" x="28" y="59.5">titre</text>
<rect class="f-box f-dash" x="76" y="40" width="238" height="30" rx="6"/>
<text class="f-xs f-l" x="28" y="99.5">auteur</text>
<rect class="f-box f-dash" x="76" y="80" width="238" height="30" rx="6"/>
<text class="f-xs f-l" x="148.71" y="24.6">le formulaire vide</text>
<path class="f-line" d="M170,120 L170.0,181.0"/>
<polygon class="f-head" points="170.0,189.0 164.0,178.0 176.0,178.0"/>
<rect class="f-y" x="144.911" y="139.5" width="50.1775" height="29" rx="14.5"/>
<text class="f-c f-yt" x="170" y="159.2">new</text>
<rect class="f-box" x="16" y="190" width="308" height="116" rx="10"/>
<text class="f-xs f-b f-l" x="26" y="212.6">objet 1</text>
<text class="f-xs f-l" x="28" y="247.6">titre</text>
<rect class="f-box" x="76" y="228" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="248.6">Germinal</text>
<text class="f-xs f-l" x="28" y="287.6">auteur</text>
<rect class="f-box" x="76" y="268" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="288.6">Zola</text>
<rect class="f-box" x="16" y="322" width="308" height="116" rx="10"/>
<text class="f-xs f-b f-l" x="26" y="344.6">objet 2</text>
<text class="f-xs f-l" x="28" y="379.6">titre</text>
<rect class="f-box" x="76" y="360" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="380.6">Le Seigneur des anneaux</text>
<text class="f-xs f-l" x="28" y="419.6">auteur</text>
<rect class="f-box" x="76" y="400" width="238" height="30" rx="6"/>
<text class="f-l" x="88" y="420.6">Tolkien</text>
<path class="f-line" d="M324,98 L334,98 L334,340 L333.0,340.0"/>
<polygon class="f-head" points="325.0,340.0 336.0,334.0 336.0,346.0"/>
</svg>
</figure>

<p class="caption">Une classe, deux objets : les mêmes cases, chacun avec ses propres valeurs.</p>

<details><summary>Essaie : « Lecteur » avec un nom et un prénom. « Lecteur » est une classe ou un objet ? Et « Dupont, Alice » ?</summary>

`Lecteur` est la classe : la description. « Dupont, Alice » est un objet de cette classe : un vrai lecteur avec ses propres valeurs.

</details>

### Étape 4 : ce qu'il y a dans une classe

Une classe contient deux sortes de choses. Ensemble, on les appelle ses **membres**.

- Un **attribut** est une case qui garde une information. Le titre d'un livre est un attribut.
- Une **méthode** est une action que l'objet sait faire. C'est une petite liste d'instructions avec un nom.

Voici la classe des transparents du cours. Le texte après `//` est un commentaire : Java l'ignore, il sert seulement aux humains.

```java
class BankAccount {
    String owner;          // attribut
    double balance;        // attribut

    double getBalance() {  // méthode
        return balance;
    }

    void deposit(double v) {  // méthode
        balance = balance + v;
    }
}
```

Ligne par ligne :

| Ligne | Ce qu'elle veut dire |
| --- | --- |
| `class BankAccount {` | On décrit une classe nommée `BankAccount` (compte bancaire). Son contenu est entre `{` et la dernière `}`. |
| `String owner;` | Un attribut nommé `owner` (propriétaire). `String` veut dire qu'il contient du texte. |
| `double balance;` | Un attribut nommé `balance` (solde). `double` veut dire qu'il contient un nombre à virgule. |
| `double getBalance() {` | Une méthode nommée `getBalance`. Le `double` devant dit qu'elle rend un nombre. |
| `return balance;` | Elle rend la valeur de `balance`. |
| `void deposit(double v) {` | Une méthode nommée `deposit` (déposer). Elle reçoit un nombre `v`. `void` veut dire qu'elle ne rend rien. |
| `balance = balance + v;` | Le nouveau solde est l'ancien solde plus `v`. |

Pour les distinguer : une méthode a des parenthèses `( )` et un bloc `{ }`. Un attribut n'en a pas.

<details><summary>Essaie : combien d'attributs et combien de méthodes a BankAccount ?</summary>

Deux attributs, `owner` et `balance`. Deux méthodes, `getBalance` et `deposit`. Les méthodes ont des parenthèses `( )`, les attributs non.

</details>

### Étape 5 : fabriquer un objet et lui parler

Une classe seule ne fait rien. Il faut fabriquer un objet avec le mot `new`.

```java
BankAccount a = new BankAccount();   // instanciation
a.owner = "Alice";
a.deposit(50);                        // un message à a
System.out.println(a.getBalance());   // affiche 50.0
```

Ligne par ligne :

1. `new BankAccount()` fabrique un nouvel objet compte. `BankAccount a =` lui donne le nom `a`, pour pouvoir l'utiliser.
2. `a.owner = "Alice";` écrit « Alice » dans la case `owner` de cet objet. Le point `.` veut dire « dans `a` ».
3. `a.deposit(50);` demande à l'objet `a` de lancer sa méthode `deposit` avec `v` égal à 50. Son solde passe de 0.0 à 50.0.
4. `System.out.println(...)` affiche une ligne à l'écran. Ici il affiche le résultat de `a.getBalance()`, donc l'écran montre `50.0`.

Demander à un objet de lancer une de ses méthodes s'appelle **envoyer un message**. Les objets travaillent ensemble en s'envoyant des messages.

Les valeurs dans les cases d'un objet, à un moment donné, forment son **état**. Ses méthodes forment son **comportement**.

| Objet `a`, après ces lignes | |
| --- | --- |
| `owner` | `"Alice"` |
| `balance` | `50.0` |

Un deuxième compte, `b`, aurait ses propres cases. Déposer dans `a` ne change pas `b`.

<details><summary>Essaie : après a.deposit(50) puis a.deposit(20), que donne a.getBalance() ?</summary>

`70.0`. Le premier appel ajoute 50 à 0.0, le second ajoute 20 à 50.0. Le solde garde sa valeur entre les deux appels, parce qu'il est rangé dans l'objet.

</details>

### Étape 6 : ton premier programme complet

Tout programme Java a besoin d'un point de départ. Java commence toujours à une méthode nommée `main`.

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello the world");
    }
}
```

Quand tu l'exécutes, l'écran montre :

```text
Hello the world
```

Morceau par morceau :

| Morceau | Ce qu'il veut dire |
| --- | --- |
| `public class HelloWorld` | Une classe nommée `HelloWorld`. Le fichier **doit** s'appeler `HelloWorld.java`, avec les mêmes majuscules. |
| `public static void main(String[] args)` | Le point de départ. Apprends cette ligne par cœur : Java cherche exactement celle-ci. |
| `public` | Visible de l'extérieur, donc Java peut l'appeler. |
| `static` | Appartient à la classe elle-même, donc Java peut l'appeler sans fabriquer d'objet. |
| `void` | Ne rend rien. |
| `String[] args` | Reçoit les mots tapés après le nom du programme (étape 8). |
| `System.out.println("...");` | Affiche le texte entre guillemets, puis passe à la ligne. |
| `;` | Termine une instruction, comme un point termine une phrase. |

Trois règles qui piègent les débutants :

- Java voit les majuscules comme des lettres différentes. `Main` n'est pas `main`, et `string` n'est pas `String`.
- Un fichier peut contenir plusieurs classes, mais une seule classe `public`. Le fichier porte le nom de cette classe.
- Les noms de classes commencent par une majuscule (`HelloWorld`). Les noms de méthodes et de variables commencent par une minuscule (`main`, `balance`).

<details><summary>Essaie : tu enregistres public class Hello dans un fichier nommé hello.java. Ça compile ?</summary>

Non. Le fichier doit avoir exactement le nom de la classe publique : `Hello.java`, avec un H majuscule.

</details>

### Étape 7 : de ton fichier texte au programme qui tourne

L'ordinateur ne peut pas exécuter directement ton texte `.java`. Il faut deux commandes.

<figure class="fig">
<svg viewBox="0 0 340 374" role="img" aria-label="De HelloWorld.java à un programme qui tourne">
<rect class="f-box" x="25" y="2" width="290" height="66.25" rx="10"/>
<text class="f-c f-b" x="170" y="28.6">HelloWorld.java</text>
<text class="f-s" x="170" y="52.4">ton texte</text>
<path class="f-line" d="M170,70.25 L170.0,143.2"/>
<polygon class="f-head" points="170.0,151.2 164.0,140.2 176.0,140.2"/>
<rect class="f-y" x="135.519" y="95.75" width="68.9625" height="29" rx="14.5"/>
<text class="f-c f-yt" x="170" y="115.5">javac</text>
<rect class="f-box" x="25" y="152.25" width="290" height="66.25" rx="10"/>
<text class="f-c f-b" x="170" y="178.9">HelloWorld.class</text>
<text class="f-s" x="170" y="202.7">la traduction : du bytecode</text>
<path class="f-line" d="M170,220.5 L170.0,293.5"/>
<polygon class="f-head" points="170.0,301.5 164.0,290.5 176.0,290.5"/>
<rect class="f-y" x="140.215" y="246" width="59.57" height="29" rx="14.5"/>
<text class="f-c f-yt" x="170" y="265.8">java</text>
<rect class="f-a" x="25" y="302.5" width="290" height="67.5" rx="10"/>
<text class="f-b" x="170" y="330.1">JVM</text>
<text class="f-s" x="170" y="354.1">exécute la traduction</text>
</svg>
</figure>

<p class="caption">javac traduit ton texte. java lance la JVM, qui exécute la traduction.</p>

1. **`javac HelloWorld.java`** est le **compilateur**. Il vérifie ton texte. S'il y a une erreur, il l'affiche et s'arrête. Si tout va bien, il écrit un nouveau fichier, `HelloWorld.class`. Ce fichier contient du **bytecode**, une forme que l'ordinateur peut exécuter mais que les humains ne lisent pas.
2. **`java HelloWorld`** lance la **JVM** (machine virtuelle Java). La JVM lit le bytecode et l'exécute, en commençant par `main`. Attention : tu écris le nom de la classe, **sans** `.class`.

Pourquoi cette étape au milieu ? Le même fichier `.class` tourne sur Windows, Linux ou macOS, du moment qu'une JVM est installée. Le slogan du cours est « écrire une fois, exécuter partout ». Avec le C, il faut recompiler pour chaque sorte de machine.

Java paie ça avec un peu de vitesse et de mémoire. En échange, Java nettoie la mémoire tout seul. Une partie de la JVM appelée **ramasse-miettes** (garbage collector) supprime les objets que plus personne n'utilise.

Le JDK (Java Development Kit) est l'ensemble des outils que tu installes. En plus de `javac` et `java`, il contient `jdb` (pour trouver les bugs), `javap` (pour regarder dans un fichier `.class`) et `javadoc` (pour fabriquer des pages de documentation).

<details><summary>Essaie : remets dans l'ordre : java Hello, écrire Hello.java, javac Hello.java.</summary>

D'abord tu écris `Hello.java`. Ensuite `javac Hello.java` fabrique `Hello.class`. Ensuite `java Hello` l'exécute.

</details>

### Étape 8 : les mots tapés après le nom du programme

Tu peux taper des mots après `java Hello`. On les appelle les **arguments de la ligne de commande**. Java les range dans `args`, qui est un **tableau** : une rangée de cases numérotées. La numérotation commence à **0**.

Avec `java Hello Ali Sana` :

| | |
| --- | --- |
| `args[0]` | `"Ali"` |
| `args[1]` | `"Sana"` |
| `args.length` | `2` (combien de mots) |

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello " + args[0] + " !");
    }
}
```

Le `+` colle des morceaux de texte ensemble. `java Hello Ali` affiche `Hello Ali !`.

Mais `java Hello`, sans aucun mot, plante. `args` est vide, donc `args[0]` n'existe pas. Java s'arrête avec une erreur nommée `ArrayIndexOutOfBoundsException`. L'exercice de la fin corrige ça.

<details><summary>Essaie : avec java Hello A B C, que vaut args.length, et que vaut args[2] ?</summary>

`args.length` vaut 3. `args[2]` vaut `"C"`, parce qu'on compte à partir de 0 : `args[0]` est A, `args[1]` est B, `args[2]` est C.

</details>

### Méthode pour l'examen : expliquer un terme

Des questions comme « Expliquer le terme Instanciation » tombent aux examens. Réponds en trois parties :

1. **Définition** en une phrase, avec le mot clé : « L'instanciation, c'est la création d'un objet à partir d'une classe. »
2. **Comment en Java** : « On la fait avec `new`, qui appelle le constructeur. »
3. **Exemple** : « `BankAccount a = new BankAccount();` crée un objet compte. »

### Méthode pour l'examen : ce programme démarre-t-il ?

Vérifie ces quatre points, dans l'ordre :

1. Le fichier porte-t-il exactement le nom de la `public class`, plus `.java` ?
2. Y a-t-il une méthode écrite exactement `public static void main(String[] args)` ?
3. Est-il lancé avec `java NomDeLaClasse`, sans `.class` ?
4. S'il lit `args[0]`, un mot a-t-il été tapé ? Sinon, il plante.

### Exercice type examen, résolu lentement

**Énoncé (TP 1).** Écris un programme `Hello`. `java Hello Toto` doit afficher `Hello Toto !`. Sans aucun mot, il doit afficher `Hello World !` au lieu de planter. Avec plusieurs mots, il doit saluer chacun.

**Décision 1 : où va le code ?** Tout programme commence dans `main`, dans une classe publique. La classe est `Hello`, donc le fichier est `Hello.java`.

**Décision 2 : comment éviter le plantage ?** Avant de lire `args[0]`, regarde combien il y a de mots. `args.length == 0` veut dire « aucun mot ». `==` demande « est-ce égal ? ».

**Décision 3 : comment saluer chaque mot ?** Avec une **boucle** : un bloc qui se répète. `for (int i = 0; i < args.length; i++)` se répète avec `i` égal à 0, puis 1, puis 2, et s'arrête avant `args.length`.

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

Ligne par ligne :

| Ligne | Ce qu'elle fait |
| --- | --- |
| `if (args.length == 0) {` | Seulement si aucun mot n'a été tapé... |
| `System.out.println("Hello World !");` | ...affiche `Hello World !`. |
| `for (int i = 0; i < args.length; i++) {` | Répète une fois pour chaque mot. `i` est le numéro de la case. |
| `System.out.println("Hello " + args[i] + " !");` | Salue le mot de la case `i`. |

**Vérifie le résultat.**

- `java Hello` affiche `Hello World !`. La boucle tourne 0 fois, parce que `args.length` vaut 0.
- `java Hello Ali Sana` affiche `Hello Ali !` puis `Hello Sana !`. Le `if` est faux, donc rien d'autre.

### À retenir

- Une **classe** est la description. Un **objet** (instance) est une vraie chose fabriquée à partir d'elle avec `new`. La fabriquer, c'est l'**instanciation**.
- Une classe a des **attributs** (informations) et des **méthodes** (actions, avec `( )`).
- Le fichier porte le nom de la classe publique : `public class Hello` va dans `Hello.java`.
- Java commence à `public static void main(String[] args)`.
- `javac Hello.java` fabrique `Hello.class` (bytecode). `java Hello` l'exécute sur la JVM.
- `args[0]` est le premier mot tapé après le nom de la classe. Vérifie `args.length` d'abord.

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

Q: Que veut dire LTS pour une version de Java, et lesquelles le sont ?
A: Long Term Support : maintenue pendant des années. Par exemple 11, 17 et 21.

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
