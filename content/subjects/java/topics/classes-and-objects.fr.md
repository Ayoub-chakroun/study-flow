---
id: classes-and-objects
title: Classes, constructeurs et méthodes
lang: fr
---

## Learn

La première leçon disait qu'une classe décrit ce que ses objets ont en commun. Cette leçon montre comment en écrire une en Java, ligne par ligne. Tu verras ce qu'on met dans une classe, comment `new` construit un objet, comment les constructeurs le préparent, et ce qui se passe vraiment quand tu passes un objet à une méthode. Ce sont les outils de tous les exercices des TP 3 et 4.

### De quoi est faite une classe

Pars de la chose à modéliser et liste deux choses : ce qu'elle **sait** (son état) et ce qu'elle **fait** (son comportement). Le cours donne ces exemples :

| Classe | État (attributs) | Comportement (méthodes) |
| --- | --- | --- |
| Chien | nom, race, âge, couleur | aboyer, chercher le bâton, mordre |
| Compte | numéro, type, solde, ligne de crédit | retrait, virement, dépôt, consultation du solde |
| Téléphone | numéro, marque, sonnerie, répertoire | appeler, prendre un appel, envoyer un SMS |
| Voiture | plaque, marque, couleur, vitesse | tourner, accélérer, s'arrêter, klaxonner |

En Java, une classe contient quatre sortes de membres :

1. Les **attributs** (ou champs, ou variables d'instance) : l'état de chaque objet.
2. Les **constructeurs** : ils créent et préparent un nouvel objet.
3. Les **accesseurs et modificateurs** (getters et setters) : ils lisent et modifient les attributs depuis l'extérieur.
4. Les **méthodes** : les messages que l'objet comprend.

```java
public class CompteBancaire {
    private String nom;             // attributs
    private int solde;

    public CompteBancaire(String n, int s) {   // constructeur
        nom = n;
        solde = s;
    }

    public String getNom() { return nom; }          // accesseur
    public void setNom(String n) { nom = n; }       // modificateur

    public void depot(int montant) {                // méthodes
        solde += montant;
    }
    public void retrait(int montant) {
        solde -= montant;
    }
}
```

Les attributs sont `private` et les méthodes `public`. C'est l'**encapsulation** : les autres classes n'utilisent l'objet qu'à travers ses méthodes. La leçon sur l'accès et `static` explique chaque mot clé.

### Créer un objet avec new

Une variable d'un type classe ne contient pas un objet. Elle contient une **référence**, l'adresse d'un objet quelque part en mémoire.

```java
CompteBancaire a;                      // une référence, pas encore d'objet
a = new CompteBancaire("Sami", 100);   // new construit l'objet, a pointe dessus
a.depot(50);                           // envoie le message depot à cet objet
```

`new` fait trois choses. Il réserve la mémoire de l'objet, donne à chaque attribut sa valeur de départ et appelle le constructeur qui correspond. Puis il renvoie la référence, que tu ranges dans `a`.

```mermaid
flowchart LR
  a["a (référence)"] --> obj["objet CompteBancaire<br/>nom = Sami<br/>solde = 150"]
```
<p class="caption">La variable contient une flèche vers l'objet, pas l'objet lui-même.</p>

Si tu oublies `new`, il n'y a pas d'objet. Un attribut de type classe vaut alors `null`, et appeler une méthode dessus arrête le programme avec une `NullPointerException`.

<details><summary>Vérifie-toi : combien d'objets existent après <code>CompteBancaire a, b; a = new CompteBancaire("Ali", 0); b = a;</code> ?</summary>

Un seul. `new` n'a été exécuté qu'une fois. `b = a` copie la référence, donc `a` et `b` pointent vers le même compte.

</details>

### Attributs et variables locales

Une classe a deux sortes de variables, et elles se comportent différemment.

| | Attribut (variable d'instance) | Variable locale |
| --- | --- | --- |
| Déclaré | dans la classe, hors de toute méthode | dans une méthode, ou comme paramètre |
| Vit | aussi longtemps que son objet | pendant un appel de méthode |
| Un exemplaire | par objet | par appel |
| Valeur de départ | automatique : `0`, `0.0`, `false` ou `null` | aucune : il faut l'affecter avant de la lire |

Un attribut garde sa valeur d'un appel de méthode à l'autre. C'est ainsi qu'un compte se souvient de son solde entre deux dépôts.

Une variable locale doit recevoir une valeur avant d'être lue. `int n; System.out.println(n);` ne compile pas : le compilateur dit « variable n might not have been initialized ».

**Le conflit de noms.** Le cours prévient : ne donne jamais à une variable locale le même nom qu'un attribut.

```java
class Voiture {
    double longueur = 4.2;

    void demarrer() {
        double longueur = 1.5;   // une nouvelle variable locale cache l'attribut
        System.out.println(longueur);       // 1.5
        System.out.println(this.longueur);  // 4.2, l'attribut
    }
}
```

Dans `demarrer`, le nom `longueur` seul désigne maintenant la variable locale. `this.longueur` atteint toujours l'attribut, car `this` veut dire « l'objet courant ». Un paramètre qui porte le nom d'un attribut crée le même conflit, et `this` le règle :

```java
Voiture(double longueur) {
    this.longueur = longueur;   // attribut = paramètre
}
```

Sans `this`, la ligne `longueur = longueur;` copie le paramètre dans lui-même et l'attribut ne change jamais.

### Les constructeurs

Un constructeur est une méthode spéciale que `new` appelle automatiquement, une seule fois, à la création de l'objet. Son rôle est de mettre l'objet dans un état de départ correct.

Ses règles :

- Il porte **exactement le nom de la classe**.
- Il n'a **aucun type de retour**, pas même `void`.
- Une classe peut avoir plusieurs constructeurs, si leurs listes de paramètres diffèrent (des **signatures** différentes).
- `new` choisit le constructeur dont les paramètres correspondent aux arguments, en nombre et en type.

```java
public class Personne {
    private String nom;
    private String prenom;
    private int age;

    public Personne() {                       // sans paramètres
        nom = null;
        prenom = null;
        age = 0;
    }

    public Personne(String unNom, String unPrenom, int unAge) {   // trois paramètres
        nom = unNom;
        prenom = unPrenom;
        age = unAge;
    }
}

Personne p1 = new Personne();                    // appelle le premier
Personne p2 = new Personne("Brun", "Anne", 36);  // appelle le second
```

**Le constructeur par défaut.** Toute classe a au moins un constructeur. Si tu n'en écris aucun, Java en ajoute un sans paramètres et au corps vide. Dès que tu écris un constructeur toi-même, celui-là disparaît.

```java
class Pt {
    int x;
    Pt(int x) { this.x = x; }
}

Pt p = new Pt();   // erreur : constructor Pt in class Pt cannot be applied to given types
```

Si tu veux quand même `new Pt()`, écris toi-même un constructeur sans paramètres.

**Un constructeur peut en appeler un autre.** Écris `this(...)` en première ligne. La classe `Score` du TP 3 démarre un joueur à 0 point en réutilisant le constructeur complet :

```java
public Score(String nom, int score) {
    this.nom = nom;
    this.score = score;
}
public Score(String nom) {
    this(nom, 0);       // appelle le constructeur ci-dessus
}
```

<details><summary>Vérifie-toi : qu'est-ce qui ne va pas avec <code>public void Point() { x = 5; }</code> dans la classe <code>Point</code> ?</summary>

Le `void` en fait une méthode ordinaire qui s'appelle `Point`, pas un constructeur. Ça compile, mais `new Point()` utilise le constructeur par défaut et `x` reste à 0. La méthode ne s'exécute que si tu l'appelles toi-même.

</details>

### Getters et setters

Les attributs sont privés, donc les autres classes ont besoin de méthodes pour les lire ou les modifier. Par convention :

- un **getter** `getX()` renvoie l'attribut ;
- un **setter** `setX(valeur)` le modifie.

```java
public int getAge() {
    return age;
}

public void setAge(int a) {
    if (a >= 0) {
        age = a;
    } else {
        System.out.println("Refusé : " + a);
    }
}
```

C'est dans le setter que l'encapsulation sert vraiment. Personne ne peut écrire `p.age = -3` depuis l'extérieur, et le setter peut refuser une mauvaise valeur. N'écris un getter ou un setter que pour les attributs dont les autres classes ont vraiment besoin.

### Les méthodes et le passage des arguments

Une méthode s'écrit comme `main`, sans `static` quand elle travaille sur un objet :

```java
public double calculerMoyenne(double[] notes) {   // type de retour, nom, paramètres
    double somme = 0;
    for (double n : notes) {
        somme += n;
    }
    return somme / notes.length;
}
```

Les méthodes publiques forment l'interface de l'objet. Une méthode `private` est un outil que seule la classe appelle.

**Java passe tous les arguments par valeur.** La méthode reçoit une copie de ce que tu passes. Le sens de cette copie dépend du type.

Pour un **type primitif**, la méthode reçoit une copie du nombre. Modifier la copie ne change jamais la variable de l'appelant. Cet échange ne fait rien pour l'appelant :

```java
static void echanger(int a, int b) {
    int t = a; a = b; b = t;    // échange seulement les copies
}

int x = 1, y = 2;
echanger(x, y);
System.out.println(x + " " + y);   // 1 2
```

Pour un **objet ou un tableau**, la méthode reçoit une copie de la **référence**. Les deux références mènent au même objet, donc la méthode peut modifier son contenu. L'exemple du cours :

```java
static void artiste(String[] sejour) {
    sejour[4] = "Mougins";
}

String[] pablo = {"Malaga", "La Corogne", "Barcelone", "Vallauris", "Cannes"};
System.out.println(pablo[4]);   // Cannes
artiste(pablo);
System.out.println(pablo[4]);   // Mougins
```

```mermaid
flowchart LR
  pablo["pablo (appelant)"] --> arr["le tableau<br/>... [4] = Mougins"]
  sejour["sejour (copie dans la méthode)"] --> arr
```
<p class="caption">Deux références, un seul tableau : un changement par l'une se voit par l'autre.</p>

Mais la méthode ne peut pas faire pointer la variable de l'appelant vers un autre objet. Si elle écrit `sejour = new String[5];`, seule sa copie bouge, et `pablo` pointe toujours vers l'ancien tableau. Si tu ne veux pas qu'une méthode modifie ton objet, donne-lui une copie, par exemple `pablo.clone()`.

### La surcharge

**Surcharger** une méthode, c'est écrire dans une classe plusieurs méthodes de même nom avec des listes de paramètres différentes. L'exemple du cours :

```java
public double calculerMoyenne()
public double calculerMoyenne(double[] desNotes)
```

Java choisit la version dont les paramètres correspondent aux arguments. Tu l'utilises déjà : `System.out.println` a une version pour `int`, une pour `double`, une pour `String`, et d'autres.

On **ne peut pas** surcharger en changeant seulement le type de retour :

```java
int calculerMoyenne()
double calculerMoyenne()   // erreur : method calculerMoyenne() is already defined
```

Un appel `calculerMoyenne()` correspondrait aux deux, et le type de retour n'aide pas Java à choisir, car on peut appeler une méthode et ignorer son résultat.

<details><summary>Vérifie-toi : une classe a <code>f(int a)</code> et <code>f(double a)</code>. Laquelle est appelée par <code>f('a')</code> ?</summary>

`f(int a)`. Il n'y a pas de `f(char)`, et un `char` s'élargit en `int` avant `double`, donc la version `int` est la plus proche.

</details>

### Références, == et ramasse-miettes

Affecter une référence à une autre copie l'adresse, jamais l'objet. Suis cet exemple du cours pas à pas :

```java
Point start = new Point(4, 3);
Point end = new Point(23, 32);
Point p = end;     // p et end partagent le second point
p.x = 12;          // donc end.x vaut 12 aussi
start = p;         // start quitte (4, 3) et pointe lui aussi vers le second point
System.out.println(start.x + " " + start.y + " " + end.x);   // 12 32 12
```

Après la dernière ligne, plus aucune référence ne pointe vers le point `(4, 3)`. Le **ramasse-miettes** (garbage collector) de Java libère tout seul la mémoire de ces objets, au moment qu'il choisit. Mettre une référence à `null` supprime une flèche, donc l'objet peut devenir récupérable.

Le cours montre aussi `finalize()`, une méthode que le ramasse-miettes appelait avant de détruire un objet. Les versions récentes de Java la marquent comme dépréciée et destinée à disparaître : sache à quoi elle sert pour l'examen, mais ne compte pas dessus dans du code neuf.

**Comparer des objets.** `==` entre deux références demande « est-ce le même objet ? », pas « ont-ils les mêmes valeurs ? ».

```java
Point a = new Point(1, 2);
Point b = new Point(1, 2);
Point c = a;
System.out.println(a == b);   // false : deux objets différents
System.out.println(a == c);   // true : le même objet
```

Pour comparer les contenus, une classe définit `equals`. La leçon sur les classes de base montre comment.

### Exemple résolu : Point et Cercle (TP 3)

**Énoncé.** Le TP 3 demande une classe `Point` avec deux coordonnées réelles, des getters et setters, une méthode `distance` et une méthode d'affichage. Puis une classe `Cercle` avec un centre de type `Point` et un rayon. Elle a deux constructeurs : un avec un point et un rayon, et un sans paramètres pour le cercle de centre (0, 0) et de rayon 1. On ajoute `surface()` et `perimetre()`.

**Étape 1 : les attributs.** Un point connaît `x` et `y`, tous deux `double`, tous deux privés.

**Étape 2 : les constructeurs.** On veut `new Point()` pour l'origine et `new Point(3, 4)`. Écrire le second supprime le constructeur par défaut, donc on écrit le premier nous-mêmes.

**Étape 3 : la distance.** La distance entre le point courant et `p` vaut √((x − p.x)² + (y − p.y)²). Dans `Point`, tu peux lire `p.x` même s'il est privé, car privé veut dire « privé à la classe », pas à un objet.

```java
public class Point {
    private double x;
    private double y;

    public Point() { }                      // l'origine : x et y valent 0.0
    public Point(double x, double y) {
        this.x = x;
        this.y = y;
    }

    public double getX() { return x; }
    public double getY() { return y; }
    public void setX(double x) { this.x = x; }
    public void setY(double y) { this.y = y; }

    public double distance(Point p) {
        double dx = x - p.x;
        double dy = y - p.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    public void afficher() {
        System.out.println("(" + x + ", " + y + ")");
    }
}
```

**Étape 4 : le cercle.** Un attribut peut être un objet. Le centre est un `Point`, donc le constructeur sans paramètres doit en créer un avec `new` ; sinon `centre` reste `null`.

```java
public class Cercle {
    private Point centre;
    private double rayon;

    public Cercle(Point centre, double rayon) {
        this.centre = centre;
        this.rayon = rayon;
    }
    public Cercle() {
        centre = new Point(0, 0);
        rayon = 1;
    }

    public double surface()   { return Math.PI * rayon * rayon; }
    public double perimetre() { return 2 * Math.PI * rayon; }

    public void afficher() {
        System.out.print("Cercle de centre ");
        centre.afficher();
        System.out.println("rayon " + rayon + ", surface " + surface());
    }
}
```

**Étape 5 : tester, avec un tableau d'objets.**

```java
Point a = new Point(0, 0);
Point b = new Point(3, 4);
System.out.println(a.distance(b));   // 5.0

Cercle c1 = new Cercle();            // centre (0, 0), rayon 1
c1.afficher();                       // ... surface 3.141592653589793

Point[] points = { a, b, new Point(-1, 2) };
for (Point p : points) {
    p.afficher();
}
```

**Vérifier le résultat.** Le triangle 3-4-5 donne une distance de 5.0 exactement, et un rayon de 1 donne une surface de π.

Un détail compte : `new Cercle(b, 2)` range la référence `b`, pas une copie. Si tu appelles ensuite `b.setX(10)`, le centre du cercle bouge aussi.

### Erreurs fréquentes

- **Un type de retour sur un constructeur.** `public void Point()` est une méthode, pas un constructeur. L'objet garde ses valeurs par défaut.
- **Appeler `new X()` après avoir écrit seulement `X(int)`.** Écrire un constructeur supprime celui par défaut.
- **`nom = nom;` dans un constructeur.** Le paramètre cache l'attribut. Écris `this.nom = nom;`.
- **Une variable locale du même nom qu'un attribut.** Elle cache l'attribut pour le reste de la méthode.
- **Oublier `new` pour un attribut objet.** L'attribut reste `null` et le premier appel dessus lève une `NullPointerException`.
- **Attendre qu'une méthode modifie un `int` passé en argument.** Elle modifie une copie. Renvoie plutôt la nouvelle valeur.
- **Comparer deux objets avec `==`.** Cela compare des adresses. Deux points qui se ressemblent restent `!=`.
- **Surcharger par le seul type de retour.** Le compilateur refuse : la méthode est « already defined ».

### En une phrase

Une classe regroupe des attributs privés avec des constructeurs et des méthodes, `new` construit un objet et renvoie une référence vers lui, et chaque argument est copié.

## Key points

- Une classe contient des attributs, des constructeurs, des accesseurs/modificateurs et des méthodes.
- Un constructeur porte le nom de la classe et n'a pas de type de retour.
- Écrire un constructeur supprime le constructeur par défaut.
- Les arguments sont passés par valeur. Pour les objets, la référence est copiée.
- Surcharge : même nom, paramètres différents. Le type de retour seul ne suffit pas.
- Le ramasse-miettes libère les objets sans référence.
- Une variable de type classe contient une référence ; `b = a` partage l'objet, il ne le copie pas.
- Les attributs reçoivent `0`, `0.0`, `false` ou `null` automatiquement ; les variables locales doivent être affectées d'abord.
- `this.x = x` remplit l'attribut quand un paramètre porte le même nom.
- `this(...)` en première ligne d'un constructeur appelle un autre constructeur.
- `==` sur des objets teste « même objet », pas « mêmes valeurs ».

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

Q: Quelles sont les quatre sortes de membres d'une classe Java ?
A: Les attributs, les constructeurs, les accesseurs et modificateurs (getters et setters), et les méthodes.

Q: Quelles sont les trois actions de `new` ?
A: Il réserve la mémoire, donne aux attributs leur valeur de départ et appelle le constructeur qui correspond. Puis il renvoie la référence.

Q: Quelle valeur de départ reçoit un attribut de type `int`, `boolean` ou `String` ?
A: `0`, `false` et `null`. Une variable locale n'en reçoit aucune et doit être affectée avant d'être lue.

Q: Que fait `this.nom = nom;` dans un constructeur ?
A: Il copie le paramètre `nom` dans l'attribut `nom`. Sans `this`, le paramètre est copié dans lui-même.

Q: Comment un constructeur en appelle-t-il un autre ?
A: Avec `this(...)` comme première instruction.

Q: Que teste `p1 == p2` pour deux objets ?
A: S'il s'agit du même objet en mémoire, pas si leurs attributs sont égaux.

Q: Pourquoi écrire un setter plutôt qu'un attribut public ?
A: Le setter peut vérifier la nouvelle valeur et refuser une mauvaise, et l'attribut reste privé.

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

### Qu'affiche ce code ? `Point s = new Point(4, 3); Point e = new Point(23, 32); Point p = e; p.x = 12; s = p; System.out.println(s.x + " " + e.x);`
- [ ] `4 23`
- [ ] `4 12`
- [x] `12 12`
- [ ] `12 23`
> `p`, `e` puis `s` pointent tous vers le second point, dont `x` est devenu 12.

### Une méthode fait `t = new int[] {0, 0};` sur son paramètre `int[] t`. Que contient ensuite le tableau de l'appelant ?
- [x] Ses anciennes valeurs
- [ ] `{0, 0}`
- [ ] `null`
> Seule la copie de la référence, dans la méthode, est passée au nouveau tableau.

### Dans la classe `Voiture`, qu'est-ce que `public void Voiture() { vitesse = 10; }` ?
- [ ] Un constructeur
- [x] Une méthode ordinaire nommée `Voiture`
- [ ] Une erreur de compilation
> Un constructeur n'a pas de type de retour. Avec `void`, c'est une méthode, et `new Voiture()` ne l'exécute pas.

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

3. TP 3 : écris une classe `Score` avec le nom et le score d'un joueur. Donne-lui un constructeur avec un nom et un score, un second constructeur avec seulement un nom qui démarre le score à 0, une méthode `ajouterPoints(int nbPoints)` et une méthode `afficher()`.
   <details><summary>Solution</summary>

   ```java
   public class Score {
       private String nom;
       private int score;

       public Score(String nom, int score) {
           this.nom = nom;
           this.score = score;
       }
       public Score(String nom) {
           this(nom, 0);
       }

       public void ajouterPoints(int nbPoints) {
           score += nbPoints;
       }
       public void afficher() {
           System.out.println(nom + " : " + score);
       }
   }
   ```

   `Score s = new Score("Lina"); s.ajouterPoints(15); s.ajouterPoints(5); s.afficher();` affiche `Lina : 20`.

   </details>

4. Trouve le bug : le programme affiche `0.0` au lieu de `4.5`.

   ```java
   class Boite {
       double largeur;
       Boite(double largeur) { largeur = largeur; }
   }
   // new Boite(4.5).largeur
   ```

   <details><summary>Solution</summary>

   Dans le constructeur, `largeur` désigne le paramètre, donc `largeur = largeur;` copie le paramètre dans lui-même. L'attribut garde sa valeur par défaut `0.0`. Écris `this.largeur = largeur;`.

   </details>

5. Type examen (DS 2025, exercice 2, abrégé) : écris la classe `SalleCinema` avec `id`, `titreFilm`, `maxPlaces`, `prixTicket` et `nbrPlacesVendues`. Le constructeur fixe les quatre premiers, et le nombre de places vendues démarre à 0. Ajoute `nbPlacesDisponibles()`, `vendreDesPlaces(int nbre)` qui refuse une vente plus grande que les places libres, et `chiffreAffaires()`.
   <details><summary>Solution</summary>

   ```java
   public class SalleCinema {
       private int id;
       private String titreFilm;
       private int maxPlaces;
       private double prixTicket;
       private int nbrPlacesVendues;

       public SalleCinema(int id, String titreFilm, int maxPlaces, double prixTicket) {
           this.id = id;
           this.titreFilm = titreFilm;
           this.maxPlaces = maxPlaces;
           this.prixTicket = prixTicket;
           this.nbrPlacesVendues = 0;
       }

       public int nbPlacesDisponibles() {
           return maxPlaces - nbrPlacesVendues;
       }

       public void vendreDesPlaces(int nbre) {
           if (nbre > nbPlacesDisponibles()) {
               System.out.println("Vente impossible");
           } else {
               nbrPlacesVendues += nbre;
               System.out.println("Montant à payer : " + nbre * prixTicket);
           }
       }

       public void vendreUnePlace() {
           vendreDesPlaces(1);
       }

       public double chiffreAffaires() {
           return nbrPlacesVendues * prixTicket;
       }
   }
   ```

   La vente d'une place réutilise la vente de plusieurs places, donc la règle n'est écrite qu'une fois. L'examen complet, avec son programme de test, est dans les annales.

   </details>
