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

<figure class="fig">
<svg viewBox="0 0 340 123" role="img" aria-label="La variable a contient une flèche vers l'objet">
<rect class="f-a" x="132" y="4" width="200" height="114.5" rx="10"/>
<text class="f-xs" x="232" y="28.7">objet</text>
<text class="f-c f-b" x="232" y="52.9">CompteBancaire</text>
<text class="f-c" x="232" y="77.6">nom = "Sami"</text>
<text class="f-c" x="232" y="102.4">solde = 150</text>
<text class="f-c f-b" x="40" y="24.5">a</text>
<rect class="f-box" x="12" y="35.25" width="56" height="52" rx="10"/>
<circle class="f-ink" cx="40" cy="61.25" r="5"/>
<path class="f-line" d="M40,61.25 L123.0,61.2"/>
<polygon class="f-head" points="131.0,61.2 120.0,67.2 120.0,55.2"/>
<text class="f-xs" x="40" y="107.8">référence</text>
</svg>
</figure>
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

<figure class="fig">
<svg viewBox="0 0 340 340" role="img" aria-label="Deux références, un seul tableau">
<rect class="f-box" x="6" y="2" width="160" height="87.25" rx="10"/>
<text class="f-c f-b" x="86" y="28.6">pablo</text>
<text class="f-xs" x="86" y="51.4">l'appelant</text>
<rect class="f-box" x="174" y="2" width="160" height="87.25" rx="10"/>
<text class="f-c f-b" x="254" y="28.6">sejour</text>
<text class="f-xs" x="254" y="51.4">copie dans la</text>
<text class="f-xs" x="254" y="73.7">méthode</text>
<path class="f-line" d="M86,91.25 L143.5,131.6"/>
<polygon class="f-head" points="150.0,136.2 137.6,134.8 144.5,125.0"/>
<path class="f-line" d="M254,91.25 L196.5,131.6"/>
<polygon class="f-head" points="190.0,136.2 195.5,125.0 202.4,134.8"/>
<rect class="f-box" x="70" y="137.25" width="200" height="170" rx="6"/>
<text class="f-c f-s" x="94" y="159.2">[0]</text>
<text class="f-l" x="130" y="159.8">Malaga</text>
<path class="f-tree" d="M70,171.25 H270"/>
<text class="f-c f-s" x="94" y="193.2">[1]</text>
<text class="f-l" x="130" y="193.8">La Corogne</text>
<path class="f-tree" d="M70,205.25 H270"/>
<text class="f-c f-s" x="94" y="227.2">[2]</text>
<text class="f-l" x="130" y="227.8">Barcelone</text>
<path class="f-tree" d="M70,239.25 H270"/>
<text class="f-c f-s" x="94" y="261.1">[3]</text>
<text class="f-l" x="130" y="261.9">Vallauris</text>
<rect class="f-y" x="118" y="273.25" width="152" height="34" rx="0"/>
<path class="f-tree" d="M70,273.25 H270"/>
<text class="f-c f-s" x="94" y="295.1">[4]</text>
<text class="f-yt f-l" x="130" y="295.9">Mougins</text>
<path class="f-tree" d="M118,137.25 V307.25"/>
<text class="f-xs" x="170" y="331.8">[4] valait "Cannes" avant l'appel</text>
</svg>
</figure>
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

<details><summary>Vérifie-toi (exemple du cours, <code>ExemplesDeCours/ch3/TestMethodeFinalize.java</code>) : combien de fois le message de <code>finalize()</code> peut-il s'afficher ?</summary>

```java
Point p1 = new Point(5, 3);
Point p2 = new Point(1, 2);
Point p3 = new Point(4, 4);
p1 = p3;          // plus rien ne pointe vers (5, 3)
System.gc();      // demander au ramasse-miettes de passer
```

Au plus une fois. Seul le point `(5, 3)` a perdu sa dernière référence, donc seul cet objet peut être finalisé. Avec Java 21, cinq exécutions du fichier du dépôt ont affiché le message 3 fois sur 5. `System.gc()` est une demande, pas un ordre, et le programme peut se terminer avant le passage du ramasse-miettes. Le compilateur prévient aussi que `finalize()` est « deprecated and marked for removal ».

</details>

**Comparer des objets.** `==` entre deux références demande « est-ce le même objet ? », pas « ont-ils les mêmes valeurs ? ».

```java
Point a = new Point(1, 2);
Point b = new Point(1, 2);
Point c = a;
System.out.println(a == b);   // false : deux objets différents
System.out.println(a == c);   // true : le même objet
```

Pour comparer les contenus, une classe définit `equals`. La leçon sur les classes de base montre comment.

### Des objets qui contiennent d'autres objets

Un attribut peut avoir une classe comme type. L'objet ne contient alors pas l'autre objet : il garde une **référence** vers lui, une flèche. Le cours parle de **composition** ou d'association : un cercle **a un** centre, une facture **a des** lignes.

Deux conséquences de cette flèche :

- Un attribut de type classe vaut `null` au départ. Tant que tu ne lui donnes pas une valeur avec `new` ou un paramètre, tout appel dessus lève une `NullPointerException`.
- Si tu ranges un objet reçu en paramètre, l'appelant garde aussi une flèche vers lui. Un changement fait par une flèche se voit par l'autre.

**Un tableau d'objets avec un compteur.** Pour garder « jusqu'à 10 lignes », une classe garde un tableau et un `int` qui compte les cases remplies. Le TP 4 (exercice 4) construit une facture ainsi. Un produit connaît son nom, son prix unitaire et son stock :

```java
public class Produit {
    private String nom;
    private double prixUnitaire;
    private int quantite;

    public Produit(String nom, double prixUnitaire, int quantite) {
        this.nom = nom;
        this.prixUnitaire = prixUnitaire;
        this.quantite = quantite;
    }

    public String getNom() { return nom; }
    public double getPrixUnitaire() { return prixUnitaire; }
    public int getQuantite() { return quantite; }

    public boolean retirerQuantite(int qte) {
        if (qte <= quantite) {
            quantite -= qte;
            return true;
        }
        System.out.println("Stock insuffisant pour " + nom);
        return false;
    }
}
```

Une ligne de facture pointe vers un produit et retient combien on en a vendu. Le TP demande qu'une vente baisse le stock, donc le constructeur le fait :

```java
public class LigneDeFacture {
    private Produit produit;          // la ligne pointe vers un produit
    private int quantiteVendue;

    public LigneDeFacture(Produit produit, int quantiteVendue) {
        this.produit = produit;
        this.quantiteVendue = quantiteVendue;
        produit.retirerQuantite(quantiteVendue);   // mise à jour du stock
    }

    public double sousTotal() {
        return produit.getPrixUnitaire() * quantiteVendue;
    }

    public void afficher() {
        System.out.println(produit.getNom() + " " + produit.getPrixUnitaire()
            + " x " + quantiteVendue + " = " + sousTotal());
    }
}
```

La facture garde un tableau de lignes et un compteur :

```java
public class Facture {
    private String codeFacture;
    private LigneDeFacture[] lignes;
    private int nbLigneDeFactures;

    public Facture(String codeFacture, int taille) {
        this.codeFacture = codeFacture;
        lignes = new LigneDeFacture[taille];   // taille cases vides, toutes à null
        nbLigneDeFactures = 0;
    }

    public void ajouterLigneDeFacture(LigneDeFacture ldf) {
        if (nbLigneDeFactures < lignes.length) {
            lignes[nbLigneDeFactures] = ldf;
            nbLigneDeFactures++;
        } else {
            System.out.println("Facture pleine");
        }
    }

    public double total() {
        double t = 0;
        for (int i = 0; i < nbLigneDeFactures; i++) {   // pas lignes.length
            t += lignes[i].sousTotal();
        }
        return t;
    }

    public void afficher() {
        System.out.println("Facture " + codeFacture);
        for (int i = 0; i < nbLigneDeFactures; i++) {
            lignes[i].afficher();
        }
        System.out.println("Total : " + total());
    }
}
```

Un petit test :

```java
Produit stylo = new Produit("Stylo", 1.5, 100);
Produit cahier = new Produit("Cahier", 4.0, 20);

Facture f = new Facture("F001", 10);
f.ajouterLigneDeFacture(new LigneDeFacture(stylo, 10));
f.ajouterLigneDeFacture(new LigneDeFacture(cahier, 3));
f.afficher();
System.out.println(stylo.getQuantite());
```

Il affiche :

```text
Facture F001
Stylo 1.5 x 10 = 15.0
Cahier 4.0 x 3 = 12.0
Total : 27.0
90
```

La dernière ligne montre la flèche partagée. La ligne de facture a changé le stock de `stylo`, et le test le voit par sa propre variable.

Retiens les trois règles du compteur :

1. `new LigneDeFacture[taille]` crée les cases, pas les lignes. Chaque case vaut `null` au départ.
2. Pour ajouter, écris à l'indice `nb`, puis ajoute 1 à `nb`. Vérifie d'abord `nb < tableau.length`.
3. Pour parcourir, boucle jusqu'à `nb`. Boucler jusqu'à `tableau.length` atteint une case `null` et plante au premier appel de méthode.

**Des liens dans les deux sens.** Le TP 5 (exercice 2) demande qu'un lecteur connaisse les livres qu'il a empruntés, et qu'un livre sache s'il est disponible et qui l'a emprunté. Chaque classe a alors un attribut du type de l'autre, et une méthode doit mettre à jour les deux côtés :

```java
class Livre {
    private String titre;
    private boolean disponible = true;
    private Lecteur emprunteur;     // null tant que le livre est en rayon

    public boolean isDisponible() { return disponible; }

    public void preter(Lecteur l) {     // les deux attributs ensemble
        disponible = false;
        emprunteur = l;
    }
}

class Lecteur {
    private String nom;
    private Livre[] listeLivresEmpruntes = new Livre[5];
    private int nbEmpruntes = 0;

    public boolean emprunter(Livre l) {
        if (!l.isDisponible() || nbEmpruntes == listeLivresEmpruntes.length) {
            return false;
        }
        listeLivresEmpruntes[nbEmpruntes] = l;
        nbEmpruntes++;
        l.preter(this);             // le livre connaît maintenant son lecteur
        return true;
    }
}
```

`this` passe le lecteur courant au livre. Si tu ne mets à jour qu'un côté, les deux objets ne sont plus d'accord, et un deuxième lecteur pourrait emprunter un livre déjà sorti.

Le TP fait renvoyer à `emprunter` la date de retour du livre, et demande une méthode `livresEmpruntes()` qui renvoie les livres empruntés. La leçon sur les classes de base termine cet exercice avec une classe `Date` construite sur `LocalDate`.

### D'un diagramme de classes UML au code Java

Les TP et les examens donnent souvent les classes sous forme de **diagramme de classes UML**. Chaque classe est une boîte en trois parties : le nom, puis les attributs, puis les méthodes. Traduis-la ligne par ligne.

| Signe UML | Mot Java |
| --- | --- |
| `-` | `private` |
| `+` | `public` |
| `#` | `protected` |
| `~` ou aucun signe | rien (accès paquetage) |

En UML le type vient **après** deux-points. En Java il vient **avant** le nom.

| UML | Java |
| --- | --- |
| `- nom : String` | `private String nom;` |
| `+ Produit(nom : String, prix : double, qte : int)` | `public Produit(String nom, double prix, int qte)` |
| `+ total() : double` | `public double total()` |
| `+ afficher()` | `public void afficher()` (pas de type veut dire `void`) |
| un membre souligné | `static` |
| un nom en italique | `abstract` |

Les traits entre les boîtes deviennent `extends`, `implements` ou des attributs :

| Trait entre les boîtes | Sens | Java |
| --- | --- | --- |
| trait plein, triangle vide côté parent | héritage, « est un » | `class Carre extends Rectangle` |
| trait pointillé, triangle vide côté interface | réalisation | `class X implements I` |
| trait simple ou flèche, parfois un losange | association ou composition, « a un » | un attribut de l'autre classe |

Quand un trait d'association porte un nombre à l'autre bout, il dit combien d'objets sont gardés. `1` donne un attribut, comme `private Produit produit;`. `*` ou `0..10` donne un tableau avec un compteur, comme `Facture` ci-dessus.

Écris ensuite la classe dans un ordre fixe : attributs, constructeurs, getters et setters, puis les autres méthodes. Ajoute `toString` ou `afficher` si le TP demande un affichage.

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

### Schéma d'examen : une classe qui vend dans une limite

L'exercice de 12 points du DS 2025, `SalleCinema`, est une classe avec une capacité, un prix et un compteur de ventes. La question 5 de la partie Practice le résout. Voici le même schéma sur un nouvel exemple, avec une méthode de plus et une trace complète du programme de test.

**Énoncé.** Écris `Bus` avec `numero` (int), `destination` (String), `nbPlaces` (int), `prixBillet` (double) et `nbBilletsVendus` (int). Les quatre premiers sont fixés à la création, et les billets vendus partent de 0. Ajoute les accesseurs de la destination et du prix, et ces méthodes :

- `placesLibres()` : les places encore libres.
- `reserver(int n)` : refuse avec un message si `n` dépasse les places libres. Sinon, elle compte les billets et affiche le montant à payer.
- `reserver()` : réserve une place.
- `annuler(int n)` : rend `n` billets, refusé si moins ont été vendus.
- `recette()` : retourne l'argent encaissé jusqu'ici.

Test : bus 7 pour Sousse, 45 places, 2,3 DT le billet. Réserve 12, réserve 1, affiche la recette, annule 4, réserve 40, réserve 36, puis affiche la recette avec 2 décimales.

**Décision 1 : attributs et types.** Les nombres de places sont `int`, le prix est `double`, la destination est `String`. Tous `private`.

**Décision 2 : le constructeur.** « Fixés à la création » veut dire quatre paramètres. « Partent de 0 » veut dire `nbBilletsVendus = 0` dans le constructeur.

**Décision 3 : les places libres se calculent, elles ne se stockent pas.** Un deuxième attribut devrait être mis à jour à trois endroits, et un jour il serait faux. `nbPlaces - nbBilletsVendus` est toujours juste.

**Décision 4 : tester d'abord, modifier ensuite.** Chaque méthode qui change le compteur vérifie d'abord sa limite. Le changement va seulement dans le `else`.

**Décision 5 : une règle, écrite une seule fois.** `reserver()` appelle `reserver(1)`. Les deux méthodes ont le même nom et des paramètres différents : c'est la surcharge.

**Décision 6 : `recette()` retourne.** L'énoncé dit « retourne », donc elle renvoie un `double` et n'affiche rien.

```java
public class Bus {
    private int numero;
    private String destination;
    private int nbPlaces;
    private double prixBillet;
    private int nbBilletsVendus;

    public Bus(int numero, String destination, int nbPlaces, double prixBillet) {
        this.numero = numero;
        this.destination = destination;
        this.nbPlaces = nbPlaces;
        this.prixBillet = prixBillet;
        this.nbBilletsVendus = 0;
    }

    public String getDestination() { return destination; }
    public double getPrixBillet() { return prixBillet; }

    public int placesLibres() {
        return nbPlaces - nbBilletsVendus;
    }

    public void reserver(int n) {
        if (n <= 0 || n > placesLibres()) {
            System.out.println("Reservation refusee : " + placesLibres() + " places libres.");
        } else {
            nbBilletsVendus += n;
            System.out.println("A payer : " + n * prixBillet + " DT");
        }
    }

    public void reserver() {
        reserver(1);
    }

    public void annuler(int n) {
        if (n <= 0 || n > nbBilletsVendus) {
            System.out.println("Annulation refusee.");
        } else {
            nbBilletsVendus -= n;
            System.out.println("Rembourse : " + n * prixBillet + " DT");
        }
    }

    public double recette() {
        return nbBilletsVendus * prixBillet;
    }
}
```

```java
public class TestBus {
    public static void main(String[] args) {
        Bus b = new Bus(7, "Sousse", 45, 2.3);
        b.reserver(12);
        b.reserver();
        System.out.println(b.recette());
        b.annuler(4);
        b.reserver(40);
        b.reserver(36);
        System.out.printf("%.2f%n", b.recette());
    }
}
```

```text
A payer : 27.599999999999998 DT
A payer : 2.3 DT
29.9
Rembourse : 9.2 DT
Reservation refusee : 36 places libres.
A payer : 82.8 DT
103.50
```

**La trace, ligne par ligne.**

| Appel | Libres avant | Vendus après | Affiché |
| --- | --- | --- | --- |
| `reserver(12)` | 45 | 12 | A payer : 27.599999999999998 DT |
| `reserver()` | 33 | 13 | A payer : 2.3 DT |
| `recette()` | 32 | 13 | 29.9 |
| `annuler(4)` | 32 | 9 | Rembourse : 9.2 DT |
| `reserver(40)` | 36 | 9 | refusé, 36 places libres |
| `reserver(36)` | 36 | 45 | A payer : 82.8 DT |
| `recette()` | 0 | 45 | 103.50 |

Pourquoi 27.599999999999998 et pas 27,6 ? Le nombre 2,3 ne se stocke pas exactement en binaire, donc $12 \times 2{,}3$ porte une toute petite erreur. Le code est juste. Sur la copie, écris 27,6 et dis que c'est un effet d'arrondi. Pour afficher un montant propre, utilise `printf("%.2f", ...)`.

**En une phrase :** une classe à compteur reçoit ses valeurs fixes dans le constructeur, démarre son compteur à 0, vérifie la limite avant chaque changement, et calcule des valeurs comme les places libres au lieu de les stocker.

### Erreurs fréquentes

- **Un type de retour sur un constructeur.** `public void Point()` est une méthode, pas un constructeur. L'objet garde ses valeurs par défaut.
- **Appeler `new X()` après avoir écrit seulement `X(int)`.** Écrire un constructeur supprime celui par défaut.
- **`nom = nom;` dans un constructeur.** Le paramètre cache l'attribut. Écris `this.nom = nom;`.
- **Une variable locale du même nom qu'un attribut.** Elle cache l'attribut pour le reste de la méthode.
- **Oublier `new` pour un attribut objet.** L'attribut reste `null` et le premier appel dessus lève une `NullPointerException`.
- **Attendre qu'une méthode modifie un `int` passé en argument.** Elle modifie une copie. Renvoie plutôt la nouvelle valeur.
- **Comparer deux objets avec `==`.** Cela compare des adresses. Deux points qui se ressemblent restent `!=`.
- **Surcharger par le seul type de retour.** Le compilateur refuse : la méthode est « already defined ».
- **Mettre à jour le compteur avant de vérifier la limite.** Une vente refusée serait quand même comptée. Teste d'abord, modifie dans le `else`.
- **Stocker les places libres dans un deuxième attribut.** Il finit par être faux. Calcule-les à partir de la capacité et des places vendues.
- **Afficher dans une méthode qui doit retourner.** « Retourne le chiffre d'affaires » veut dire `return` d'un `double`.
- **Recopier la règle de vente dans la méthode d'une place.** Appelle `reserver(1)`, pour que la règle soit à un seul endroit.

### En une phrase

Une classe regroupe des attributs privés avec des constructeurs et des méthodes, `new` construit un objet et renvoie une référence vers lui, et chaque argument est copié.

## Learn (beginner)

Cette version part de zéro. Elle t'apprend à écrire tes propres classes, ce qui est le plus gros exercice de chaque examen de Java. Chaque étape ajoute une pièce. À la fin, tu écris une classe complète et un programme de test, comme dans les TP 3 et 4.

### Ce que tu sauras faire

À la fin de cette leçon, tu sauras :

1. écrire une classe avec des attributs privés, des constructeurs, des getters, des setters et des méthodes ;
2. dire si `new X()` compile, en regardant les constructeurs ;
3. expliquer ce que veut dire `this` dans `this.nom = nom;` ;
4. prévoir ce qu'une méthode peut changer ou non chez celui qui l'appelle ;
5. écrire une classe qui garde un tableau d'autres objets avec un compteur, comme la bibliothèque du TP 4 ;
6. traduire un diagramme de classes UML en code Java.

### Étape 1 : ce qu'une classe doit décrire

Avant d'écrire du code, liste deux choses sur ce que tu modélises :

- ce qu'il **sait** : ses informations, qu'on appelle son **état** ;
- ce qu'il **fait** : ses actions, qu'on appelle son **comportement**.

| Chose | Ce qu'elle sait | Ce qu'elle fait |
| --- | --- | --- |
| Chien | nom, race, âge | aboyer, chercher le bâton |
| Compte | numéro, solde | déposer, retirer |
| Voiture | plaque, marque, vitesse | accélérer, s'arrêter |

En Java, ce qu'elle sait devient des **attributs** (aussi appelés champs). Ce qu'elle fait devient des **méthodes**.

<details><summary>Essaie : pour un livre dans une bibliothèque, donne deux choses qu'il sait et deux choses qu'il fait.</summary>

Il connaît son titre et son nombre d'exemplaires disponibles. Il peut être emprunté et être retourné. (Autres bonnes réponses : auteur, nombre de pages ; s'afficher.)

</details>

### Étape 2 : les attributs

Commence la classe par ses attributs. Chaque attribut a un type et un nom. Mets `private` devant.

```java
public class Livre {
    private String titre;
    private String auteur;
    private int nbPages;
}
```

Ligne par ligne :

- `public class Livre {` commence la classe. Le fichier s'appelle `Livre.java`.
- `private String titre;` est un attribut qui contient du texte. `private` veut dire que seul le code de `Livre` peut y toucher.
- `private int nbPages;` est un attribut qui contient un nombre entier.

Pourquoi `private` ? Pour que personne à l'extérieur n'écrive n'importe quoi, comme un livre de -50 pages. Les autres classes doivent passer par les méthodes de `Livre`. Cette règle s'appelle l'**encapsulation**.

Les attributs reçoivent une valeur de départ automatiquement : `0` pour les nombres, `0.0` pour `double`, `false` pour `boolean`, et `null` (qui veut dire « rien ») pour les objets comme `String`.

<details><summary>Essaie : on crée un Livre sans rien mettre dans ses attributs. Que valent titre et nbPages ?</summary>

`titre` vaut `null`, car `String` est un type objet. `nbPages` vaut `0`, car c'est un `int`.

</details>

### Étape 3 : le constructeur, qui prépare un nouvel objet

Un **constructeur** est un bloc spécial qui s'exécute **une seule fois**, automatiquement, quand on crée un objet avec `new`. Son rôle est de mettre de bonnes valeurs dans les attributs.

```java
public Livre(String t, String a, int n) {
    titre = t;
    auteur = a;
    nbPages = n;
}
```

Deux règles en font un constructeur :

1. Son nom est **exactement** le nom de la classe : `Livre`.
2. Il n'a **aucun type de retour**. Même pas `void`.

On peut maintenant créer un livre :

```java
Livre l = new Livre("Germinal", "Zola", 592);
```

Ce qui se passe, dans l'ordre :

1. `new` réserve de la mémoire pour un nouvel objet `Livre`.
2. Il appelle le constructeur avec `t = "Germinal"`, `a = "Zola"`, `n = 592`.
3. Le constructeur les copie dans les attributs.
4. `new` rend une flèche vers l'objet, rangée dans `l`.

<details><summary>Essaie : public void Livre() { nbPages = 1; } est écrit dans la classe Livre. Est-ce un constructeur ?</summary>

Non. Le `void` en fait une méthode ordinaire qui s'appelle aussi `Livre`. Un constructeur n'a jamais de type de retour.

</details>

### Étape 4 : plusieurs constructeurs, et celui offert qui disparaît

Une classe peut avoir plusieurs constructeurs si leurs paramètres diffèrent. `new` choisit celui qui correspond aux valeurs données, en nombre et en type.

```java
public Livre() {                                // no parameter
    titre = "Sans titre";
}
public Livre(String t, String a, int n) {       // three parameters
    titre = t;
    auteur = a;
    nbPages = n;
}
```

`new Livre()` utilise le premier. `new Livre("Germinal", "Zola", 592)` utilise le second.

**Le constructeur offert.** Si tu n'écris aucun constructeur, Java t'en offre un, sans paramètre. Mais dès que tu écris **un** constructeur, celui offert disparaît.

```java
class Pt {
    int x;
    Pt(int x) { this.x = x; }
}
Pt p = new Pt();   // refused: Pt only has Pt(int)
```

Le compilateur dit : `constructor Pt in class Pt cannot be applied to given types`. Pour permettre `new Pt()`, écris toi-même un constructeur sans paramètre.

<details><summary>Essaie : une classe a seulement Point(double x, double y). Est-ce que new Point() compile ? Et new Point(1, 2) ?</summary>

`new Point()` ne compile pas : écrire un constructeur a supprimé celui offert. `new Point(1, 2)` compile : les `int` 1 et 2 deviennent des `double` automatiquement.

</details>

### Étape 5 : this, l'objet courant

On aime donner aux paramètres le même nom que les attributs. Il y a alors un conflit :

```java
public Livre(String titre) {
    titre = titre;        // does nothing useful!
}
```

Dans le constructeur, le nom `titre` désigne maintenant le **paramètre**. Donc `titre = titre;` copie le paramètre dans lui-même. L'attribut reste `null`.

La solution est `this`. Le mot `this` veut dire « l'objet qu'on construit » ou « l'objet qui exécute cette méthode ». `this.titre` est l'attribut de cet objet.

```java
public Livre(String titre) {
    this.titre = titre;   // field = parameter
}
```

| Écrit | Veut dire |
| --- | --- |
| `this.titre` | l'attribut `titre` de l'objet courant |
| `titre` | le paramètre (quand un paramètre porte ce nom) |

Un constructeur peut aussi en appeler un autre, avec `this(...)` sur sa **première ligne** :

```java
public Livre(String titre) {
    this(titre, "Inconnu", 0);   // calls the three-parameter constructor
}
```

<details><summary>Essaie : pourquoi Car(double length) { length = length; } laisse l'attribut à 0.0 ?</summary>

Dans le constructeur, `length` désigne le paramètre. La ligne copie le paramètre dans lui-même, et l'attribut n'est jamais touché. Écris `this.length = length;`.

</details>

### Étape 6 : getters et setters

Les attributs sont privés. Alors comment une autre classe lit-elle le titre ? Avec une petite méthode publique.

- Un **getter** (accesseur) donne la valeur d'un attribut. Son nom est `get` suivi du nom de l'attribut.
- Un **setter** (modificateur) change la valeur. Son nom est `set` suivi du nom de l'attribut.

```java
public String getTitre() {
    return titre;
}

public void setNbPages(int nbPages) {
    if (nbPages > 0) {
        this.nbPages = nbPages;
    } else {
        System.out.println("Nombre de pages refusé : " + nbPages);
    }
}
```

Ligne par ligne :

| Ligne | Sens |
| --- | --- |
| `public String getTitre()` | rend un `String`, ne prend rien |
| `return titre;` | renvoie la valeur de l'attribut à celui qui appelle |
| `public void setNbPages(int nbPages)` | ne rend rien (`void`), prend la nouvelle valeur |
| `if (nbPages > 0)` | accepte seulement une valeur sensée |
| `this.nbPages = nbPages;` | la range dans l'attribut |

C'est tout l'intérêt de l'encapsulation : le setter peut **refuser** une mauvaise valeur. `l.nbPages = -50;` écrit dans une autre classe est refusé par le compilateur, car l'attribut est privé.

<details><summary>Essaie : écris le getter d'un attribut privé double nommé prix.</summary>

`public double getPrix() { return prix; }`. Le type de retour est le type de l'attribut, `double`.

</details>

### Étape 7 : les méthodes qui font le travail

Une méthode est une action qui porte un nom. Sa première ligne, l'**en-tête**, a quatre parties :

```java
public double valeurStock() {
    return prixUnitaire * quantite;
}
```

| Partie | Ici | Sens |
| --- | --- | --- |
| visibilité | `public` | les autres classes peuvent l'appeler |
| type de retour | `double` | ce qu'elle rend ; `void` si rien |
| nom | `valeurStock` | commence par une minuscule |
| paramètres | `()` | ce dont elle a besoin ; rien ici |

Une méthode peut utiliser directement les attributs de son objet. Ici, `prixUnitaire` et `quantite` sont les attributs du produit qui exécute la méthode.

On appelle une méthode sur un objet avec un point : `p.valeurStock()`. Chaque objet répond avec ses propres attributs.

Une méthode de type `void` n'utilise pas `return valeur;`. Une méthode d'un autre type **doit** arriver à un `return` avec une valeur de ce type.

<details><summary>Essaie : écris l'en-tête d'une méthode retirerQuantite qui prend un int qte et ne rend rien.</summary>

`public void retirerQuantite(int qte)`. Rien ne revient, donc le type de retour est `void`.

</details>

### Étape 8 : ce qu'une méthode peut changer chez l'appelant

Quand tu appelles une méthode, Java lui donne une **copie** de chaque valeur passée. On dit que le **passage se fait par valeur**. Ce que veut dire cette copie dépend du type.

**Cas 1 : un type primitif (int, double, ...).** La méthode reçoit une copie du nombre. Changer la copie ne change pas ta variable.

```java
static void doubler(int n) {
    n = n * 2;
}

int x = 5;
doubler(x);
System.out.println(x);   // 5
```

**Cas 2 : un objet ou un tableau.** La méthode reçoit une copie de la **flèche**. Les deux flèches mènent au même objet. Donc la méthode peut changer ce qu'il y a dans l'objet.

```java
static void artiste(String[] sejour) {
    sejour[4] = "Mougins";
}

String[] pablo = {"Malaga", "La Corogne", "Barcelone", "Vallauris", "Cannes"};
artiste(pablo);
System.out.println(pablo[4]);   // Mougins
```

<figure class="fig">
<svg viewBox="0 0 340 340" role="img" aria-label="Deux références, un seul tableau">
<rect class="f-box" x="6" y="2" width="160" height="87.25" rx="10"/>
<text class="f-c f-b" x="86" y="28.6">pablo</text>
<text class="f-xs" x="86" y="51.4">ta flèche</text>
<rect class="f-box" x="174" y="2" width="160" height="87.25" rx="10"/>
<text class="f-c f-b" x="254" y="28.6">sejour</text>
<text class="f-xs" x="254" y="51.4">la copie de la</text>
<text class="f-xs" x="254" y="73.7">méthode</text>
<path class="f-line" d="M86,91.25 L143.5,131.6"/>
<polygon class="f-head" points="150.0,136.2 137.6,134.8 144.5,125.0"/>
<path class="f-line" d="M254,91.25 L196.5,131.6"/>
<polygon class="f-head" points="190.0,136.2 195.5,125.0 202.4,134.8"/>
<rect class="f-box" x="70" y="137.25" width="200" height="170" rx="6"/>
<text class="f-c f-s" x="94" y="159.2">[0]</text>
<text class="f-l" x="130" y="159.8">Malaga</text>
<path class="f-tree" d="M70,171.25 H270"/>
<text class="f-c f-s" x="94" y="193.2">[1]</text>
<text class="f-l" x="130" y="193.8">La Corogne</text>
<path class="f-tree" d="M70,205.25 H270"/>
<text class="f-c f-s" x="94" y="227.2">[2]</text>
<text class="f-l" x="130" y="227.8">Barcelone</text>
<path class="f-tree" d="M70,239.25 H270"/>
<text class="f-c f-s" x="94" y="261.1">[3]</text>
<text class="f-l" x="130" y="261.9">Vallauris</text>
<rect class="f-y" x="118" y="273.25" width="152" height="34" rx="0"/>
<path class="f-tree" d="M70,273.25 H270"/>
<text class="f-c f-s" x="94" y="295.1">[4]</text>
<text class="f-yt f-l" x="130" y="295.9">Mougins</text>
<path class="f-tree" d="M118,137.25 V307.25"/>
<text class="f-xs" x="170" y="331.8">[4] valait "Cannes" avant l'appel</text>
</svg>
</figure>

<p class="caption">Deux flèches, un seul tableau. Un changement par l'une se voit par l'autre.</p>

Mais si la méthode fait pointer sa copie vers un **nouvel** objet, avec `sejour = new String[5];`, seule sa copie bouge. Ton `pablo` pointe toujours vers l'ancien tableau.

<details><summary>Essaie : une méthode reçoit int[] t et fait t[0] = 99. Une autre reçoit int n et fait n = 99. Que voit l'appelant à chaque fois ?</summary>

Avec le tableau, l'appelant voit `99` dans sa première case : les deux flèches mènent au même tableau. Avec l'`int`, l'appelant ne voit aucun changement : la méthode n'a changé que sa propre copie.

</details>

### Étape 9 : deux méthodes avec le même nom

Une classe peut avoir plusieurs méthodes avec le **même nom** si leurs **paramètres diffèrent**. On appelle ça la **surcharge**.

```java
public double calculerMoyenne()
public double calculerMoyenne(double[] notes)
```

Java choisit celle dont les paramètres correspondent à l'appel. `System.out.println` est surchargée : il y en a une pour `int`, une pour `String`, et d'autres.

On **ne peut pas** surcharger en changeant seulement le type de retour. `int f()` et `double f()` dans la même classe sont refusées, car un appel `f()` ne dirait pas à Java laquelle tu veux.

<details><summary>Essaie : une classe peut-elle avoir void f(int a) et void f(int b) ?</summary>

Non. Les noms des paramètres ne comptent pas, seuls leurs types et leur nombre. Les deux sont `f(int)`, donc la seconde est refusée.

</details>

### Étape 10 : les flèches, ==, et les objets perdus

Une variable d'un type classe contient une flèche, pas l'objet. Donc `=` copie la flèche :

```java
Point a = new Point(1, 2);
Point b = a;          // b points to the same point
Point c = new Point(1, 2);
```

| Test | Résultat | Pourquoi |
| --- | --- | --- |
| `a == b` | `true` | même objet |
| `a == c` | `false` | deux objets différents, même avec des valeurs égales |

Donc `==` sur des objets demande « même objet ? », pas « mêmes valeurs ? ». Comparer les valeurs se fait avec une méthode `equals`, dans la leçon sur les classes de base.

Une variable qui ne pointe vers aucun objet contient `null`. Appeler une méthode dessus, comme `p.afficher()` avec `p == null`, arrête le programme avec une `NullPointerException`.

Quand plus aucune flèche ne pointe vers un objet, le **ramasse-miettes** (garbage collector) de Java libère sa mémoire tout seul, plus tard. On ne supprime jamais les objets en Java.

<details><summary>Essaie : Point s = new Point(4, 3); Point e = new Point(23, 32); Point p = e; p.x = 12; s = p; Que vaut e.x ? Le point (4, 3) est-il encore accessible ?</summary>

`e.x` vaut 12 : `p` et `e` pointent vers le même objet. Le point (4, 3) n'est plus accessible, car `s` pointe ailleurs. Le ramasse-miettes peut le libérer.

</details>

### Étape 11 : un objet qui contient d'autres objets

Un attribut peut être un objet. Un cercle a un centre, et le centre est un `Point` :

```java
public class Cercle {
    private Point centre;
    private double rayon;

    public Cercle() {
        centre = new Point(0, 0);   // build the centre, or it stays null
        rayon = 1;
    }
}
```

Le cours appelle ça la **composition** : un cercle **a un** point. Le piège est d'oublier `new` pour l'attribut : il reste `null`, et le premier appel dessus plante.

Un attribut peut aussi être un **tableau d'objets**. C'est ainsi que le TP 4 construit une bibliothèque qui contient beaucoup de livres :

```java
public class Bibliotheque {
    private Livre[] livres = new Livre[10];   // 10 empty places
    private int nbLivres = 0;                 // how many are really used
}
```

Deux attributs travaillent ensemble :

| Attribut | Sens |
| --- | --- |
| `livres` | l'étagère : 10 places, chacune à `null` au départ |
| `nbLivres` | combien de places sont remplies ; c'est aussi l'indice de la prochaine place libre |

| | `livres[0]` | `livres[1]` | `livres[2]` | ... | `nbLivres` |
| --- | --- | --- | --- | --- | --- |
| bibliothèque vide | null | null | null | ... | 0 |
| après 2 livres ajoutés | Germinal | Candide | null | ... | 2 |

Pour ajouter un livre, mets-le à l'indice `nbLivres`, puis ajoute 1 à `nbLivres`. Avant, vérifie que l'étagère n'est pas pleine : `nbLivres < livres.length`.

Pour parcourir les livres, boucle jusqu'à `nbLivres`, **pas** jusqu'à `livres.length`. Les places après `nbLivres` contiennent `null`.

<details><summary>Essaie : avec 3 livres rangés, à quel indice va le 4e livre, et que vaut nbLivres ensuite ?</summary>

À l'indice 3, qui est l'ancienne valeur de `nbLivres`. Après l'ajout, `nbLivres` vaut 4.

</details>

### Étape 12 : lire un diagramme de classes UML

Les examens et les TP décrivent souvent les classes avec un **diagramme de classes UML**. Chaque classe est une boîte en trois parties :

| Partie de la boîte | Contenu | Exemple |
| --- | --- | --- |
| en haut | le nom de la classe | `Point` |
| au milieu | les attributs | `- x : double` |
| en bas | les méthodes | `+ getX() : double` |

Le signe devant donne la visibilité :

| Signe | Mot Java |
| --- | --- |
| `-` | `private` |
| `+` | `public` |
| `#` | `protected` |
| `~` | aucun mot (accès paquetage) |

En UML, le type vient **après** les deux-points. En Java, il vient **avant** le nom. Donc :

| UML | Java |
| --- | --- |
| `- x : double` | `private double x;` |
| `+ Point(x : double, y : double)` | `public Point(double x, double y)` |
| `+ getX() : double` | `public double getX()` |
| `+ setX(x : double)` | `public void setX(double x)` (rien après les deux-points veut dire `void`) |

Les traits entre les boîtes :

| Trait | Sens | Java |
| --- | --- | --- |
| trait plein terminé par un triangle vide | héritage (« est un ») | `extends`, dans une leçon suivante |
| trait pointillé terminé par un triangle vide | implémente une interface | `implements`, dans une leçon suivante |
| trait simple, parfois avec un losange | une classe en contient une autre (« a un ») | un attribut de ce type |

<details><summary>Essaie : traduis - rayon : double et + surface() : double en Java.</summary>

`private double rayon;` et `public double surface()`. Le moins veut dire privé, le plus veut dire public, et le type passe devant le nom.

</details>

### Méthode pour l'examen : écrire une classe à partir d'un énoncé

Suis ces étapes dans l'ordre, et tu n'oublieras aucune partie :

1. **En-tête.** `public class Nom {`. Le fichier est `Nom.java`.
2. **Attributs.** Une ligne `private` par information. Choisis le type : entier `int`, décimal `double`, texte `String`, oui/non `boolean`, un autre objet le nom de sa classe, plusieurs objets un tableau.
3. **Constructeur(s).** Comme décrit. « Fixé à la création » veut dire un paramètre du constructeur. « Commence à zéro » veut dire le mettre à 0 dans le constructeur. Utilise `this.x = x;`.
4. **Getters et setters.** Seulement ceux demandés. Getter : même type que l'attribut, `return`. Setter : `void`, un paramètre.
5. **Chaque méthode.** Recopie son en-tête depuis l'énoncé. Demande-toi : que rend-elle ? de quoi a-t-elle besoin ? Puis écris le corps.
6. **Classe de test.** `public class TestNom` avec `main`. Crée les objets avec `new`, puis appelle les méthodes dans l'ordre de l'énoncé.

### Méthode pour l'examen : est-ce que new X(...) compile ?

1. Liste les constructeurs écrits dans la classe `X`.
2. S'il n'y en a aucun, seul `new X()` marche (celui offert).
3. S'il y en a au moins un, celui offert a disparu. `new X(...)` doit correspondre à un constructeur écrit, par le nombre de valeurs et par leurs types.

### Exercice type examen, résolu lentement

**Énoncé (TP 4, exercice 3).** Écris une classe `Livre` avec un titre, un auteur, un nombre de pages et un nombre d'exemplaires disponibles. Ajoute `emprunter()`, qui retire un exemplaire ou affiche une erreur s'il n'en reste plus ; `retourner()`, qui ajoute un exemplaire ; et `afficher()`. Puis écris une classe `Bibliotheque` qui contient un tableau de 10 livres et un compteur `nbLivres`. Elle a `ajouterUnLivre(Livre l)` (seulement si le tableau n'est pas plein), `afficherTous()` et `chercherParTitre(String t)`, qui rend le livre ou `null`.

**Décision 1 : les attributs de Livre.** Le titre et l'auteur sont du texte : `String`. Les pages et les exemplaires sont des entiers : `int`. Tous `private`.

**Décision 2 : le constructeur de Livre.** L'énoncé ne dit rien de spécial, donc on prend une valeur pour chaque attribut.

**Décision 3 : emprunter.** « Si le livre n'est pas disponible, affiche une erreur. » Donc on teste d'abord `nbExemplairesDisponibles > 0`.

```java
public class Livre {
    private String titre;
    private String auteur;
    private int nbPages;
    private int nbExemplairesDisponibles;

    public Livre(String titre, String auteur, int nbPages, int nbExemplaires) {
        this.titre = titre;
        this.auteur = auteur;
        this.nbPages = nbPages;
        this.nbExemplairesDisponibles = nbExemplaires;
    }

    public String getTitre() {
        return titre;
    }

    public void emprunter() {
        if (nbExemplairesDisponibles > 0) {
            nbExemplairesDisponibles--;
        } else {
            System.out.println("Erreur : " + titre + " n'est pas disponible");
        }
    }

    public void retourner() {
        nbExemplairesDisponibles++;
    }

    public void afficher() {
        System.out.println(titre + ", " + auteur + ", " + nbPages
            + " pages, " + nbExemplairesDisponibles + " disponible(s)");
    }
}
```

**Décision 4 : les attributs de Bibliotheque.** Un tableau de `Livre` à 10 places, et le compteur `nbLivres` qui commence à 0.

**Décision 5 : ajouterUnLivre.** On vérifie que le tableau n'est pas plein (`nbLivres < livres.length`). Puis on met le livre à l'indice `nbLivres` et on ajoute 1.

**Décision 6 : chercherParTitre.** On parcourt seulement les livres rangés (jusqu'à `nbLivres`). On compare les titres avec `equals`, car `==` compare les flèches, pas le texte. Si rien ne correspond, on rend `null`.

```java
public class Bibliotheque {
    private Livre[] livres = new Livre[10];
    private int nbLivres = 0;

    public void ajouterUnLivre(Livre l) {
        if (nbLivres < livres.length) {
            livres[nbLivres] = l;
            nbLivres++;
        } else {
            System.out.println("La bibliothèque est pleine");
        }
    }

    public void afficherTous() {
        for (int i = 0; i < nbLivres; i++) {
            livres[i].afficher();
        }
    }

    public Livre chercherParTitre(String t) {
        for (int i = 0; i < nbLivres; i++) {
            if (livres[i].getTitre().equals(t)) {
                return livres[i];
            }
        }
        return null;
    }
}
```

**Décision 7 : le programme de test.**

```java
public class TestBibliotheque {
    public static void main(String[] args) {
        Bibliotheque b = new Bibliotheque();
        b.ajouterUnLivre(new Livre("Germinal", "Zola", 592, 1));
        b.ajouterUnLivre(new Livre("Candide", "Voltaire", 160, 2));

        Livre g = b.chercherParTitre("Germinal");
        g.emprunter();
        g.emprunter();
        g.retourner();
        b.afficherTous();
        System.out.println(b.chercherParTitre("Nana"));
    }
}
```

**Vérifie le résultat.** L'écran montre :

```text
Erreur : Germinal n'est pas disponible
Germinal, Zola, 592 pages, 1 disponible(s)
Candide, Voltaire, 160 pages, 2 disponible(s)
null
```

Le premier `emprunter()` prend le seul exemplaire (1 devient 0). Le second trouve 0 et affiche l'erreur. `retourner()` le ramène à 1. « Nana » n'est pas dans la bibliothèque, donc la recherche rend `null`.

### Méthode pour l'examen : tracer un programme de test à la main

Les examens finissent souvent par « écrire le programme principal » et attendent que tu saches ce qu'il affiche.

1. **Dessine un tableau.** Une ligne par appel. Colonnes : le compteur avant, le compteur après, ce qui s'affiche.
2. **Pars du constructeur.** Le compteur commence à sa première valeur, souvent 0.
3. **Pour chaque vente,** calcule ce qui est libre, compare avec la demande, et change le compteur seulement si la demande tient.
4. **Un appel refusé** affiche son message et ne change rien.
5. **L'argent, c'est nombre × prix.** Avec un prix comme 2,3 ou 5,9, Java peut afficher une longue décimale comme 27.599999999999998. Sur la copie, écris 27,6 et dis pourquoi.

<details><summary>Essaie : un Bus de 10 places à 2 DT. reserver(4); reserver(7); annuler(2); reserver(7); Qu'est-ce qui s'affiche, et que retourne recette() ?</summary>

- `reserver(4)` : 10 libres, accepté, « A payer : 8.0 DT ». Vendus : 4.
- `reserver(7)` : 6 libres, refusé, « Reservation refusee : 6 places libres. » Vendus : toujours 4.
- `annuler(2)` : « Rembourse : 4.0 DT ». Vendus : 2.
- `reserver(7)` : 8 libres, accepté, « A payer : 14.0 DT ». Vendus : 9.

`recette()` retourne $9 \times 2 = 18{,}0$.

</details>

### À retenir

- Les attributs sont `private`. Les méthodes que les autres utilisent sont `public`.
- Un constructeur porte le nom de la classe et n'a **aucun type de retour**. `new` l'appelle une fois.
- Écrire un constructeur supprime celui offert sans paramètre.
- `this.x = x;` met le paramètre `x` dans l'attribut `x`.
- Une méthode reçoit des copies : un type primitif ne change pas chez l'appelant, mais le contenu d'un objet si.
- Un tableau d'objets plus un compteur : on ajoute à l'indice `compteur`, on boucle jusqu'à `compteur`.
- UML : `-` privé, `+` public, le type après les deux-points.
- « Fixé à la création » veut dire paramètre du constructeur. « Part de zéro » veut dire le mettre à 0 dans le constructeur.
- Vérifie d'abord la limite, puis change le compteur.
- Une valeur qu'on peut calculer, comme les places libres ou la recette, est une méthode, pas un attribut.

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

Q: Une méthode doit refuser une vente plus grande que les places libres. Dans quel ordre l'écrire ?
A: D'abord tester `n > placesLibres()` et afficher le refus. Seulement dans le `else`, ajouter `n` au compteur et afficher le montant.

Q: Pourquoi écrire `placesLibres()` comme une méthode plutôt qu'un attribut ?
A: Elle se calcule à partir de la capacité et des places vendues, donc elle n'est jamais en retard.

Q: Java affiche `27.599999999999998` pour `12 * 2.3`. Le code est-il faux ?
A: Non. 2,3 ne se stocke pas exactement en binaire. `System.out.printf("%.2f", x)` affiche 27,60.

Q: Comment écrire `vendreUnePlace()` sans recopier la règle de vente ?
A: Appelle l'autre méthode : `vendreDesPlaces(1);`.

Q: Après `System.gc()`, est-on sûr que `finalize()` s'exécute ?
A: Non. `System.gc()` ne fait que demander le passage du ramasse-miettes, et `finalize()` est dépréciée.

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

### Un bus a 12 places à 1,5 DT. Après `reserver(5); reserver(8); reserver(); annuler(3); reserver(8);` que retourne `recette()` ?
- [x] 16.5
- [ ] 24.0
- [ ] 12.0
> `reserver(8)` est refusé (7 libres). Ensuite 6 sont vendus, `annuler(3)` en laisse 3, et le dernier `reserver(8)` tient (9 libres). Cela fait 11 billets : $11 \times 1{,}5 = 16{,}5$.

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

6. TP 3, exercice 3 : écris une classe `Etudiant` avec `matricule`, `nom`, `prenom` et `moyenne` (un `double`). Donne-lui un constructeur pour les quatre attributs, les getters et setters, `afficher()`, et `admis()`, qui renvoie `true` quand la moyenne vaut 10 ou plus. Écris ensuite `TestEtudiant`, qui range des étudiants dans un tableau, les affiche et dit pour chacun s'il est admis.
   <details><summary>Solution</summary>

   ```java
   public class Etudiant {
       private String matricule;
       private String nom;
       private String prenom;
       private double moyenne;

       public Etudiant(String matricule, String nom, String prenom, double moyenne) {
           this.matricule = matricule;
           this.nom = nom;
           this.prenom = prenom;
           this.moyenne = moyenne;
       }

       public String getMatricule() { return matricule; }
       public void setMatricule(String matricule) { this.matricule = matricule; }
       public String getNom() { return nom; }
       public void setNom(String nom) { this.nom = nom; }
       public String getPrenom() { return prenom; }
       public void setPrenom(String prenom) { this.prenom = prenom; }
       public double getMoyenne() { return moyenne; }
       public void setMoyenne(double moyenne) { this.moyenne = moyenne; }

       public boolean admis() {
           return moyenne >= 10;
       }

       public void afficher() {
           System.out.println(matricule + " " + nom + " " + prenom + " " + moyenne);
       }
   }
   ```

   ```java
   public class TestEtudiant {
       public static void main(String[] args) {
           Etudiant[] classe = {
               new Etudiant("E01", "Ben Ali", "Sami", 12.5),
               new Etudiant("E02", "Trabelsi", "Ines", 9.75)
           };
           for (int i = 0; i < classe.length; i++) {
               classe[i].afficher();
               if (classe[i].admis()) {
                   System.out.println("Admis");
               } else {
                   System.out.println("Non admis");
               }
           }
       }
   }
   ```

   Il affiche chaque étudiant, puis `Admis` pour 12.5 et `Non admis` pour 9.75. `admis()` renvoie directement la comparaison : `moyenne >= 10` est déjà un `boolean`, donc pas besoin de `if`.

   </details>

7. TP 3, exercice 7, donné ici sous forme de boîte UML. Écris la classe et un test qui range deux comptes dans un tableau, fait un dépôt et deux retraits, puis affiche les comptes.

   ```text
   CompteBancaire
   - numero : String
   - proprietaire : String
   - solde : double
   + CompteBancaire(numero : String, proprietaire : String, solde : double)
   + deposer(montant : double)
   + retirer(montant : double) : boolean
   + afficher()
   ```

   <details><summary>Solution</summary>

   ```java
   public class CompteBancaire {
       private String numero;
       private String proprietaire;
       private double solde;

       public CompteBancaire(String numero, String proprietaire, double solde) {
           this.numero = numero;
           this.proprietaire = proprietaire;
           this.solde = solde;
       }

       public void deposer(double montant) {
           solde += montant;
       }

       public boolean retirer(double montant) {
           if (montant <= solde) {
               solde -= montant;
               return true;
           }
           System.out.println("Solde insuffisant");
           return false;
       }

       public void afficher() {
           System.out.println(numero + " " + proprietaire + " " + solde);
       }
   }
   ```

   ```java
   public class TestCompteBancaire {
       public static void main(String[] args) {
           CompteBancaire[] comptes = {
               new CompteBancaire("C1", "Sami", 100),
               new CompteBancaire("C2", "Ines", 50)
           };
           comptes[0].deposer(20);
           comptes[1].retirer(80);
           comptes[1].retirer(30);
           for (int i = 0; i < comptes.length; i++) {
               comptes[i].afficher();
           }
       }
   }
   ```

   Il affiche une fois `Solde insuffisant`, puis `C1 Sami 120.0` et `C2 Ines 20.0`. Le retrait de 80 sur 50 est refusé, et le retrait de 30 passe. `deposer` n'a pas de type après les deux-points en UML, donc elle est `void`.

   </details>

8. TP 4, exercice 2 : écris une classe `Rectangle` dont les attributs sont `sommet`, un `Point` pour le coin en haut à gauche, et deux `double`, `longueur` et `largeur`. Ajoute deux constructeurs, `surface()`, `perimetre()`, `afficher()` et `appartient(Point p)`, qui dit si `p` est dans le rectangle. Utilise la classe `Point` du TP 3 avec les getters `getX()` et `getY()`.
   <details><summary>Solution</summary>

   ```java
   public class Rectangle {
       private Point sommet;        // coin en haut à gauche
       private double longueur;     // selon x
       private double largeur;      // selon y

       public Rectangle(Point sommet, double longueur, double largeur) {
           this.sommet = sommet;
           this.longueur = longueur;
           this.largeur = largeur;
       }

       public Rectangle() {
           this(new Point(0, 0), 1, 1);
       }

       public double surface() {
           return longueur * largeur;
       }

       public double perimetre() {
           return 2 * (longueur + largeur);
       }

       public boolean appartient(Point p) {
           double x0 = sommet.getX();
           double y0 = sommet.getY();
           return p.getX() >= x0 && p.getX() <= x0 + longueur
               && p.getY() >= y0 && p.getY() <= y0 + largeur;
       }

       public void afficher() {
           System.out.println("Sommet (" + sommet.getX() + ", " + sommet.getY() + "), "
               + longueur + " x " + largeur + ", surface " + surface()
               + ", perimetre " + perimetre());
       }
   }
   ```

   Le TP ne dit pas dans quel sens vont les axes. Cette solution suppose que `longueur` va selon x, `largeur` selon y, et que y grandit vers le bas, comme sur un écran, puisque le coin est celui d'en haut à gauche. Écris ton hypothèse dans une copie d'examen.

   Avec `new Rectangle(new Point(1, 2), 4, 3)`, x va de 1 à 5 et y de 2 à 5. Donc `appartient(new Point(3, 4))` vaut `true` et `appartient(new Point(6, 4))` vaut `false`. Le second constructeur appelle le premier avec `this(...)`, donc les attributs sont fixés à un seul endroit.

   </details>
