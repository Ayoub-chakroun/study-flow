---
id: core-classes
title: Object, collections, String et Math
lang: fr
---

## Learn

Java fournit des milliers de classes toutes prêtes. Cette leçon couvre celles que tout programme utilise : `Object`, le parent de toutes les classes ; les **collections**, qui contiennent des groupes d'objets ; les classes **enveloppes** ; `String` ; et `Math`.

Elles sont liées. Une collection trouve et retire les objets avec `equals`, qui vient de `Object`. Une collection ne contient que des objets, donc les nombres y entrent grâce aux enveloppes. La plupart des bugs de ce chapitre viennent d'un `equals` manquant ou de chaînes comparées avec `==`.

### La classe Object

Toute classe hérite de `java.lang.Object`, directement ou par ses parents. Donc tout objet possède les méthodes de `Object`. Trois d'entre elles comptent le plus :

| Méthode | Ce qu'elle fait par défaut | Ce qu'on fait d'habitude |
| --- | --- | --- |
| `toString()` | renvoie le nom de la classe, `@`, et un code de hachage en hexadécimal, comme `Voiture@15db9742` | la redéfinir pour décrire l'objet |
| `equals(Object o)` | compare les références, exactement comme `==` | la redéfinir pour comparer le contenu |
| `getClass()` | renvoie la classe réelle de l'objet | l'utiliser telle quelle, par exemple dans `equals` |

### toString : décrire un objet

Le texte par défaut, `Voiture@15db9742`, ne dit presque rien. Redéfinis `toString()` pour renvoyer quelque chose de lisible :

```java
public class Voiture {
    private String marque;
    private String modele;

    public Voiture(String marque, String modele) {
        this.marque = marque;
        this.modele = modele;
    }

    @Override
    public String toString() {
        return "Voiture [Marque = " + marque + ", Modèle = " + modele + "]";
    }
}
```

Java appelle ensuite `toString()` pour toi à deux endroits :

- quand tu passes l'objet à `System.out.println(v)` ;
- quand tu colles l'objet à une chaîne avec `+` : `"Ma voiture : " + v`.

Les deux affichent `Voiture [Marque = Peugeot, Modèle = 208]` pour `new Voiture("Peugeot", "208")`.

### equals : comparer le contenu

`==` sur deux références pose une seule question : pointent-elles vers le **même objet** ? Deux objets construits avec les mêmes valeurs restent deux objets.

```java
Personne p1 = new Personne("Ali", 22);
Personne p2 = new Personne("Ali", 22);
p1 == p2;          // false : deux objets différents
p1.equals(p2);     // false par défaut, true une fois equals redéfinie
```

Le cours donne une façon standard et sûre d'écrire `equals`, en quatre étapes :

```java
@Override
public boolean equals(Object o) {
    if (this == o) return true;                                  // 1. même objet
    if (o == null || getClass() != o.getClass()) return false;   // 2. null ou autre classe
    Personne p = (Personne) o;                                   // 3. cast
    return age == p.age && nom.equals(p.nom);                    // 4. comparer les attributs
}
```

Regarde le paramètre : c'est `Object o`, pas `Personne p`. Avec `Personne` comme type de paramètre, tu écrirais une surcharge, pas une redéfinition, et les collections ne l'appelleraient jamais. `@Override` attrape cette erreur pour toi.

À l'étape 4, compare les attributs primitifs avec `==` et les attributs objets, comme une `String`, avec `equals`.

<details><summary>Vérifie-toi (exemple du cours) : après <code>p1 = p3;</code>, que donnent <code>p1 == p3</code> et <code>p1.equals(p2)</code>, si p1 et p2 étaient tous deux Ali, 22, et p3 est Mohamed, 21 ?</summary>

`p1 == p3` vaut `true` : les deux variables pointent maintenant vers le même objet. `p1.equals(p2)` vaut maintenant `false`, car `p1` est Mohamed. L'objet Ali vers lequel il pointait n'est plus accessible depuis `p1`.

</details>

### Les collections : List et Set

Une **collection** est un objet qui contient un groupe d'autres objets. Contrairement à un tableau, elle grandit et rétrécit toute seule. Java définit les genres de collections comme des interfaces, avec des classes toutes prêtes derrière, dans le paquetage `java.util`.

<figure class="fig">
<svg viewBox="0 0 340 431" role="img" aria-label="Listes et ensembles de java.util">
<rect class="f-box" x="0.5" y="2" width="339" height="40.75" rx="9"/>
<text class="f-c f-b f-l" x="14" y="27.6">Collection</text>
<rect class="f-a" x="24.5" y="50.75" width="315" height="62" rx="9"/>
<text class="f-c f-b f-l" x="38" y="76.4">List</text>
<text class="f-xs f-l" x="38" y="98.2">ordonnée, doublons permis</text>
<path class="f-conn" d="M12,42.75 V81.75 H24.5"/>
<rect class="f-box" x="48.5" y="120.75" width="291" height="40.75" rx="9"/>
<text class="f-c f-l" x="62" y="146.4">ArrayList</text>
<path class="f-conn" d="M36,112.75 V141.125 H48.5"/>
<rect class="f-box" x="48.5" y="169.5" width="291" height="40.75" rx="9"/>
<text class="f-c f-l" x="62" y="195.1">Vector</text>
<path class="f-conn" d="M36,112.75 V189.875 H48.5"/>
<rect class="f-box" x="48.5" y="218.25" width="291" height="40.75" rx="9"/>
<text class="f-c f-l" x="62" y="243.9">LinkedList</text>
<path class="f-conn" d="M36,112.75 V238.625 H48.5"/>
<rect class="f-g" x="24.5" y="267" width="315" height="62" rx="9"/>
<text class="f-c f-b f-l" x="38" y="292.6">Set</text>
<text class="f-xs f-l" x="38" y="314.4">pas de doublons</text>
<path class="f-conn" d="M12,42.75 V298 H24.5"/>
<rect class="f-box" x="48.5" y="337" width="291" height="40.75" rx="9"/>
<text class="f-c f-l" x="62" y="362.6">HashSet</text>
<path class="f-conn" d="M36,329 V357.375 H48.5"/>
<rect class="f-box" x="48.5" y="385.75" width="291" height="40.75" rx="9"/>
<text class="f-c f-l" x="62" y="411.4">TreeSet</text>
<path class="f-conn" d="M36,329 V406.125 H48.5"/>
</svg>
</figure>
<p class="caption">Choisis l'interface pour le comportement, puis la classe pour la vitesse.</p>

| | `List` | `Set` |
| --- | --- | --- |
| Ordre | conservé, chaque élément a un indice | pas d'indice |
| Doublons | permis | refusés : `add` renvoie `false` |
| Classes | `ArrayList`, `Vector`, `LinkedList` | `HashSet` (rapide, sans ordre), `TreeSet` (triée) |

Toutes les collections partagent les mêmes méthodes principales : `add`, `remove`, `contains`, `size`, `isEmpty` et `clear`.

`contains` et `remove(Object)` trouvent l'élément avec `equals`. Si ta classe ne redéfinit pas `equals`, un nouvel objet avec les mêmes valeurs n'est jamais trouvé : `contains` renvoie `false`. `HashSet` utilise aussi une seconde méthode, `hashCode()`. Le cours ne la traite pas, mais si tu mets tes propres objets dans un `HashSet`, redéfinis `hashCode()` en même temps que `equals`, par exemple `return nom.hashCode();`.

### ArrayList, la liste que tu utiliseras le plus

Une `ArrayList` fonctionne comme un tableau qui grandit tout seul. Le type entre chevrons dit ce qu'elle contient.

```java
import java.util.ArrayList;

ArrayList<String> noms = new ArrayList<>();
noms.add("Sami");          // [Sami]
noms.add(0, "Ines");       // [Ines, Sami] : insertion à l'indice 0
noms.add("Sami");          // [Ines, Sami, Sami] : les doublons sont permis
noms.get(0);               // "Ines"
noms.indexOf("Sami");      // 1 : la première occurrence
noms.set(0, "Lina");       // [Lina, Sami, Sami] : remplacement
noms.remove("Sami");       // [Lina, Sami] : retire seulement la première occurrence
noms.size();               // 2
```

Par rapport à un tableau : la taille est `size()`, pas `length` ; on lit avec `get(i)`, pas `[i]` ; et ajouter ne manque jamais de place.

`ArrayList` et `Vector` sont rapides pour lire par indice. `LinkedList` est plus lente pour cela, mais meilleure pour ajouter au début ou retirer au milieu.

`Vector` garde aussi des noms de méthodes plus anciens, ceux des diapos du chapitre 6 de l'an dernier (les diapos 2026 du chapitre 6 ne sont pas encore publiées). La même liste, exécutée pour de vrai :

```java
Vector<String> v = new Vector<>();
v.addElement("1");
v.addElement("2");
v.addElement("3");
v.insertElementAt("abc", 2);     // insérer à l'indice 2
System.out.println(v);           // [1, 2, abc, 3]
v.setElementAt("isimm", 2);      // remplacer l'indice 2
System.out.println(v);           // [1, 2, isimm, 3]
v.elementAt(1);                  // "2", comme get(1)

Enumeration<String> e = v.elements();
while (e.hasMoreElements()) {
    System.out.print(e.nextElement() + " ");   // 1 2 isimm 3
}
```

`Enumeration` est l'ancienne forme d'`Iterator` : `hasMoreElements()` joue le rôle de `hasNext()`, et `nextElement()` celui de `next()`. Les deux listes ont aussi `lastIndexOf(x)`, la dernière position de `x`, à côté de `indexOf(x)`, la première.

### Parcourir une collection

La boucle for-each marche sur toutes les collections :

```java
for (String n : noms) {
    System.out.println(n);
}
```

Un **itérateur** fait la même chose pas à pas : `hasNext()` demande s'il reste un élément, et `next()` le renvoie et avance. Son avantage est `remove()`, qui supprime l'élément qui vient d'être renvoyé.

```java
Iterator<String> it = noms.iterator();
while (it.hasNext()) {
    if (it.next().startsWith("S")) {
        it.remove();          // sans risque
    }
}
```

N'appelle pas `noms.remove(...)` dans une boucle for-each sur `noms`. La boucle remarque que la liste a changé sous elle et lève une `ConcurrentModificationException`. Utilise plutôt le `remove()` de l'itérateur.

### Les classes enveloppes

Une collection ne contient que des objets, donc `ArrayList<int>` ne compile pas. Chaque type primitif a une version objet, son **enveloppe** (wrapper) :

| Primitif | Enveloppe |
| --- | --- |
| `int` | `Integer` |
| `double` | `Double` |
| `boolean` | `Boolean` |
| `char` | `Character` |

Java convertit entre les deux pour toi. C'est l'autoboxing :

```java
ArrayList<Integer> notes = new ArrayList<>();
notes.add(12);               // l'int 12 devient un Integer
int n = notes.get(0) + 1;    // et redevient un int : n vaut 13
```

Les enveloppes contiennent aussi des méthodes static et des constantes utiles : `Integer.parseInt("12")` donne l'`int` 12, `Double.parseDouble("2.5")` donne 2.5, et `Integer.MAX_VALUE` vaut 2147483647. `Integer.MIN_VALUE`, le plus petit `int`, vaut -2147483648.

Un piège : sur une `ArrayList<Integer>`, `remove(1)` retire l'élément à l'**indice** 1, car `remove(int)` prend un indice. Pour retirer la **valeur** 1, écris `remove(Integer.valueOf(1))`.

<details><summary>Vérifie-toi : <code>list</code> contient <code>[10, 20, 30]</code>. Que contient-elle après <code>list.remove(1)</code> ?</summary>

`[10, 30]`. Le `1` est lu comme un indice, donc le deuxième élément, 20, est retiré.

</details>

### String

Une `String` est un objet, et elle est **immuable** : une fois créée, elle ne change jamais. Des méthodes comme `toUpperCase()` construisent et renvoient une nouvelle chaîne.

```java
String s = "Bonjour";
s.toUpperCase();         // renvoie "BONJOUR", mais le résultat est perdu
System.out.println(s);   // Bonjour
s = s.toUpperCase();     // garder le résultat
```

Les méthodes dont tu as le plus besoin, avec `s = "Bonjour"` :

| Appel | Résultat | Sens |
| --- | --- | --- |
| `s.length()` | `7` | nombre de caractères |
| `s.charAt(0)` | `'B'` | caractère à un indice, à partir de 0 |
| `s.substring(3)` | `"jour"` | de l'indice 3 jusqu'à la fin |
| `s.substring(0, 3)` | `"Bon"` | de 0 jusqu'à 3, sans l'indice 3 |
| `s.indexOf('j')` | `3` | première position, ou `-1` si absent |
| `s.equals("Bonjour")` | `true` | mêmes caractères |
| `"abc".compareTo("abd")` | négatif | ordre alphabétique : avant |

`compareTo` renvoie un nombre négatif, zéro ou un nombre positif, selon que la chaîne vient avant l'autre, lui est égale, ou vient après.

**Compare les chaînes avec `equals`, jamais avec `==`.** `new String("oui") == "oui"` vaut `false`, car ce sont deux objets. `equals` donne `true`.

Comme une chaîne ne change jamais, `r += i` dans une boucle construit une nouvelle chaîne à chaque tour. Pour construire un texte en plusieurs étapes, utilise `StringBuilder` (ou `StringBuffer`), qui modifie un seul objet sur place :

```java
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 3; i++) {
    sb.append(i).append(';');
}
String resultat = sb.toString();   // "0;1;2;"
```

### Math

`Math` ne contient que des méthodes static et des constantes, donc on ne crée jamais d'objet `Math`.

| Appel | Résultat |
| --- | --- |
| `Math.sqrt(16)` | `4.0` |
| `Math.pow(2, 10)` | `1024.0` |
| `Math.abs(-7)` | `7` |
| `Math.max(3, 9)`, `Math.min(3, 9)` | `9`, `3` |
| `Math.round(2.5)`, `Math.floor(2.7)`, `Math.ceil(2.1)` | `3`, `2.0`, `3.0` |
| `Math.random()` | un `double` de 0.0 jusqu'à 1.0 (non compris) |
| `Math.PI` | `3.141592653589793` |

`sqrt` et `pow` renvoient un `double`, même pour un résultat entier. `Math.sqrt(-1)` ne lève pas d'exception : elle renvoie `NaN`, « not a number ».

**Un entier au hasard.** `Math.random()` renvoie un `double` qui peut valoir 0.0 mais jamais 1.0. Pour un dé de 1 à 6, on étire, on coupe, puis on décale :

```java
int de = (int) (Math.random() * 6) + 1;
```

`Math.random() * 6` est entre 0.0 et 5.999..., le cast `(int)` le coupe en 0, 1, 2, 3, 4 ou 5, et `+ 1` donne 1 à 6. Vérifie les deux bouts : 0.0 donne 1, et 0.999 donne `(int) 5.994 + 1 = 6`.

Les parenthèses comptent. `(int) Math.random() * 6 + 1` donne toujours 1. Le cast porte sur `Math.random()` seul, qui est inférieur à 1, donc il devient 0, et `0 * 6 + 1 = 1`.

La formule générale pour un entier de `min` à `max` est :

```java
int n = (int) (Math.random() * (max - min + 1)) + min;
```

Le TP 5 (exercice 1) s'en sert dans une classe `De` dont la méthode `jeter()` range une nouvelle face entre 1 et 6.

### Les dates avec LocalDate

La classe `LocalDate`, du paquetage `java.time`, garde une date sans heure. Elle gère pour toi la longueur des mois, les années bissextiles et le changement d'année.

```java
import java.time.LocalDate;

LocalDate d = LocalDate.of(2026, 12, 28);
LocalDate retour = d.plusDays(7);
System.out.println(d);         // 2026-12-28
System.out.println(retour);    // 2027-01-04
```

| Appel | Sens |
| --- | --- |
| `LocalDate.now()` | la date du jour, lue sur l'horloge de l'ordinateur |
| `LocalDate.of(annee, mois, jour)` | une date donnée ; les mois vont de 1 à 12 |
| `d.plusDays(n)` | une **nouvelle** date, `n` jours plus tard |
| `d.getDayOfMonth()`, `d.getMonthValue()`, `d.getYear()` | les parties, en `int` |
| `d.isBefore(e)`, `d.isAfter(e)`, `d.equals(e)` | comparer deux dates |

Comme une `String`, une `LocalDate` ne change jamais. `d.plusDays(7);` seul sur sa ligne calcule une nouvelle date et la jette. Garde le résultat : `d = d.plusDays(7);`.

**Une correction de la feuille de TP.** Le TP 5 écrit `of(int j, int m, int a)` et `plusDay(int nbDays)`. Les vraies méthodes Java sont `of(annee, mois, jour)`, avec l'**année d'abord**, et `plusDays` avec un « s ». Dans l'ordre du TP, `LocalDate.of(28, 12, 2026)` demande le jour 2026 du mois 12 de l'an 28 et lève une `DateTimeException`.

**La classe Date du TP 5.** Le TP demande une classe `Date` à trois attributs `int`, un constructeur « classique » et un « automatique » qui prend la date du jour :

```java
import java.time.LocalDate;

public class Date {
    private int j;
    private int m;
    private int a;

    public Date(int j, int m, int a) {      // classique
        this.j = j;
        this.m = m;
        this.a = a;
    }

    public Date() {                         // automatique : aujourd'hui
        LocalDate aujourdhui = LocalDate.now();
        j = aujourdhui.getDayOfMonth();
        m = aujourdhui.getMonthValue();
        a = aujourdhui.getYear();
    }

    public Date ajouterJours(int n) {
        LocalDate d = LocalDate.of(a, m, j).plusDays(n);   // année d'abord
        return new Date(d.getDayOfMonth(), d.getMonthValue(), d.getYear());
    }

    @Override
    public String toString() {
        return j + "/" + m + "/" + a;
    }
}
```

`ajouterJours` transforme les trois attributs en `LocalDate`, la laisse faire le calcul, puis recopie la réponse dans une nouvelle `Date`. `new Date(28, 12, 2026).ajouterJours(7)` affiche `4/1/2027`, et `new Date(27, 2, 2026).ajouterJours(2)` affiche `1/3/2026`.

Avec cette classe, le lecteur de la leçon sur les classes et les objets peut renvoyer la date de retour, comme le demande le TP :

```java
public Date emprunter(Livre l) {
    if (!l.isDisponible() || nbEmpruntes == listeLivresEmpruntes.length) {
        return null;                       // pas d'emprunt, pas de date
    }
    listeLivresEmpruntes[nbEmpruntes] = l;
    nbEmpruntes++;
    l.preter(this);
    return new Date().ajouterJours(7);     // à rendre dans 7 jours
}

public Livre[] livresEmpruntes() {
    Livre[] res = new Livre[nbEmpruntes];  // exactement les cases remplies
    for (int i = 0; i < nbEmpruntes; i++) {
        res[i] = listeLivresEmpruntes[i];
    }
    return res;
}
```

`livresEmpruntes` ne copie que les cases remplies, donc l'appelant reçoit un tableau sans `null` à la fin.

### Exemple résolu : une liste de classe

**Énoncé.** Garder les étudiants d'une classe dans une liste. Chaque `Etudiant` a un nom et une moyenne. Afficher la liste, calculer la moyenne de la classe, vérifier par le nom si un étudiant est dans la liste, puis retirer tous les étudiants sous 10.

**Étape 1 : la classe, avec `toString` et `equals`.** Deux étudiants sont le même étudiant quand ils ont le même nom.

```java
public class Etudiant {
    private String nom;
    private double moyenne;

    public Etudiant(String nom, double moyenne) {
        this.nom = nom;
        this.moyenne = moyenne;
    }

    public double getMoyenne() { return moyenne; }

    @Override
    public String toString() {
        return nom + " (" + moyenne + ")";
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Etudiant e = (Etudiant) o;
        return nom.equals(e.nom);
    }
}
```

**Étape 2 : remplir et afficher la liste.** `println` sur la liste appelle le `toString()` de chaque élément.

```java
ArrayList<Etudiant> classe = new ArrayList<>();
classe.add(new Etudiant("Sami", 12.0));
classe.add(new Etudiant("Ines", 15.5));
classe.add(new Etudiant("Omar", 8.5));
System.out.println(classe);    // [Sami (12.0), Ines (15.5), Omar (8.5)]
```

**Étape 3 : la moyenne de la classe.**

```java
double somme = 0;
for (Etudiant e : classe) {
    somme += e.getMoyenne();
}
System.out.println("Moyenne : " + somme / classe.size());   // Moyenne : 12.0
```

**Étape 4 : chercher par le nom.** L'objet passé à `contains` est nouveau, mais `equals` compare les noms, donc il est trouvé.

```java
System.out.println(classe.contains(new Etudiant("Ines", 0)));   // true
```

Sans la redéfinition de `equals`, cette ligne afficherait `false`.

**Étape 5 : retirer les étudiants sous 10, sans risque.**

```java
Iterator<Etudiant> it = classe.iterator();
while (it.hasNext()) {
    if (it.next().getMoyenne() < 10) {
        it.remove();
    }
}
System.out.println(classe);    // [Sami (12.0), Ines (15.5)]
```

**Vérifier le résultat.** (12 + 15,5 + 8,5) / 3 = 36 / 3 = 12.0, et seul Omar est sous 10, donc il reste deux étudiants.

### Erreurs fréquentes

- **Comparer des chaînes avec `==`.** Cela compare les références. Utilise `equals`.
- **Ne pas redéfinir `equals`.** Alors `contains` et `remove` ne trouvent jamais un objet qui semble égal.
- **Écrire `equals(Personne p)` au lieu de `equals(Object o)`.** C'est une surcharge, et les collections l'ignorent.
- **Oublier le résultat d'une méthode de `String`.** `s.trim();` seul ne change rien ; écris `s = s.trim();`.
- **Retirer d'une liste dans une boucle for-each sur elle.** Utilise un itérateur et son `remove()`.
- **`list.remove(1)` sur une liste d'`Integer`.** Cela retire l'indice 1, pas la valeur 1.
- **Utiliser `length` sur une liste.** C'est `size()` pour les collections, `length()` pour les chaînes, et `length` pour les tableaux.

### En une phrase

Redéfinis `toString` et `equals` venues de `Object`, range les groupes dans une `ArrayList` ou un `Set`, enveloppe les primitifs pour les stocker, et compare les chaînes avec `equals`.

## Learn (beginner)

Cette version part de zéro. Java est livré avec des classes toutes prêtes que tu utilises dans chaque programme : `Object`, `String`, `Math`, les enveloppes comme `Integer`, les listes et les dates. Tu n'écris pas ces classes, tu appelles seulement leurs méthodes. Chaque étape en montre une, avec les quelques méthodes que les examens et les TP utilisent.

### Ce que tu sauras faire

À la fin de cette leçon, tu sauras :

1. écrire `toString()` et `equals()` pour ta propre classe ;
2. comparer deux chaînes correctement, et utiliser les principales méthodes de `String` ;
3. obtenir un entier au hasard de 1 à 6, comme le dé du TP 5 ;
4. ranger des nombres et des objets dans une `ArrayList`, et la parcourir ;
5. distinguer une `List` d'un `Set` ;
6. construire une date, lui ajouter des jours et la relire, comme la bibliothèque du TP 5.

### Étape 1 : Object, le parent de toutes les classes

Chaque classe a un parent, même quand tu n'écris pas `extends`. Tout en haut, il y a la classe `Object`. Donc chaque objet que tu crées a déjà les méthodes d'`Object`.

Deux d'entre elles comptent le plus :

| Méthode | Ce qu'elle fait si tu ne la réécris pas |
| --- | --- |
| `toString()` | donne le nom de la classe, `@` et un code, comme `Voiture@15db9742` |
| `equals(Object o)` | demande « même objet ? », exactement comme `==` |

Les deux versions par défaut sont presque inutiles. Donc on les réécrit (redéfinit) en général dans sa classe.

<details><summary>Essaie : la classe Chat n'a pas d'extends. A-t-elle une méthode toString() ?</summary>

Oui. Sans `extends`, son parent est `Object`, et elle en hérite `toString()`.

</details>

### Étape 2 : toString, un objet qui se décrit

Redéfinis `toString()` pour rendre un texte lisible :

```java
public class Voiture {
    private String marque;
    private String modele;

    public Voiture(String marque, String modele) {
        this.marque = marque;
        this.modele = modele;
    }

    @Override
    public String toString() {
        return "Voiture [Marque = " + marque + ", Modèle = " + modele + "]";
    }
}
```

Tu n'appelles presque jamais `toString()` par son nom. Java l'appelle pour toi à deux endroits :

| Tu écris | Java fait |
| --- | --- |
| `System.out.println(v);` | affiche `v.toString()` |
| `"Ma voiture : " + v` | colle `v.toString()` au texte |

Avec `v = new Voiture("Peugeot", "208")`, les deux montrent `Voiture [Marque = Peugeot, Modèle = 208]`.

<details><summary>Essaie : sans le toString() ci-dessus, qu'afficherait println(v) ?</summary>

Quelque chose comme `Voiture@15db9742` : le nom de la classe, `@`, et un code qui change d'une exécution à l'autre.

</details>

### Étape 3 : equals, comparer ce qu'il y a dedans

`==` sur deux objets demande : « les deux flèches mènent-elles au **même objet** ? » Deux objets construits avec les mêmes valeurs restent deux objets.

```java
Personne p1 = new Personne("Ali", 22);
Personne p2 = new Personne("Ali", 22);
```

| Test | Résultat | Pourquoi |
| --- | --- | --- |
| `p1 == p2` | `false` | deux objets différents |
| `p1.equals(p2)` sans redéfinition | `false` | l'`equals` par défaut fait comme `==` |
| `p1.equals(p2)` avec la redéfinition ci-dessous | `true` | il compare le nom et l'âge |

Le cours donne une recette sûre en quatre lignes. Recopie sa forme pour n'importe quelle classe :

```java
@Override
public boolean equals(Object o) {
    if (this == o) return true;                                  // 1. the same object
    if (o == null || getClass() != o.getClass()) return false;   // 2. nothing, or another class
    Personne p = (Personne) o;                                   // 3. treat o as a Personne
    return age == p.age && nom.equals(p.nom);                    // 4. compare the fields
}
```

Ligne par ligne :

1. Si c'est exactement le même objet, il est égal à lui-même.
2. Si `o` est `null`, ou d'une autre classe (un `Chien` n'est jamais égal à une `Personne`), la réponse est non.
3. Le paramètre est un `Object`, donc on le caste en `Personne` pour atteindre ses attributs.
4. Compare chaque attribut : les nombres avec `==`, les objets comme `String` avec `equals`.

Le paramètre **doit** être `Object o`. Si tu écris `equals(Personne p)`, c'est une nouvelle méthode du même nom (une surcharge), et les listes ne l'utiliseront jamais.

<details><summary>Essaie : à la ligne 4, pourquoi nom.equals(p.nom) et pas nom == p.nom ?</summary>

`nom` est un `String`, qui est un objet. `==` demanderait « même objet ? ». `equals` demande « mêmes lettres ? », ce qu'on veut.

</details>

### Étape 4 : String, un texte qui ne change jamais

Un `String` est un objet. Une fois créé, il ne **change jamais**. Une méthode comme `toUpperCase()` fabrique une **nouvelle** chaîne et la rend.

```java
String s = "Bonjour";
s.toUpperCase();          // makes "BONJOUR", but nobody keeps it
System.out.println(s);    // Bonjour
s = s.toUpperCase();      // keep the new string
System.out.println(s);    // BONJOUR
```

Les méthodes utiles, avec `s = "Bonjour"`. Les positions commencent à 0 :

| Appel | Résultat | Sens |
| --- | --- | --- |
| `s.length()` | `7` | combien de caractères |
| `s.charAt(0)` | `'B'` | le caractère en position 0 |
| `s.substring(3)` | `"jour"` | de la position 3 jusqu'à la fin |
| `s.substring(0, 3)` | `"Bon"` | de 0 jusqu'à 3, **sans** la position 3 |
| `s.indexOf('j')` | `3` | où `'j'` apparaît en premier ; `-1` s'il est absent |
| `s.equals("Bonjour")` | `true` | mêmes lettres |
| `"abc".compareTo("abd")` | un nombre négatif | `"abc"` vient avant `"abd"` dans l'ordre alphabétique |

**Compare les chaînes avec `equals`, jamais avec `==`.** `new String("oui") == "oui"` donne `false` : deux objets différents. `new String("oui").equals("oui")` donne `true`.

Pour construire un long texte morceau par morceau, utilise un `StringBuilder`. C'est une chaîne qu'on peut modifier sur place :

```java
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 3; i++) {
    sb.append(i).append(';');
}
String resultat = sb.toString();   // "0;1;2;"
```

<details><summary>Essaie : s = "Monastir". Que valent s.length(), s.charAt(2) et s.substring(0, 4) ?</summary>

`8`, `'n'` et `"Mona"`. Les positions vont M=0, o=1, n=2, et `substring(0, 4)` s'arrête avant la position 4.

</details>

### Étape 5 : Math, une boîte à outils de méthodes static

`Math` ne contient que des méthodes `static` et des constantes. On n'écrit jamais `new Math()` ; on appelle `Math.methode(...)`.

| Appel | Résultat |
| --- | --- |
| `Math.sqrt(16)` | `4.0` |
| `Math.pow(2, 10)` | `1024.0` |
| `Math.abs(-7)` | `7` |
| `Math.max(3, 9)`, `Math.min(3, 9)` | `9`, `3` |
| `Math.round(2.5)` | `3` |
| `Math.floor(2.7)`, `Math.ceil(2.1)` | `2.0`, `3.0` |
| `Math.PI` | `3.141592653589793` |

`sqrt` et `pow` donnent toujours un `double`, même pour des réponses entières : `4.0`, pas `4`.

<details><summary>Essaie : de quel type est Math.pow(3, 2), et qu'affiche-t-il ?</summary>

C'est un `double`, donc il affiche `9.0`.

</details>

### Étape 6 : Math.random, et un dé de 1 à 6

`Math.random()` donne un nombre décimal tiré au hasard, de 0.0 jusqu'à 1.0. Il peut valoir 0.0, mais **jamais** 1.0. Par exemple 0.4172.

Un dé a besoin d'un entier de 1 à 6. Construis-le en trois gestes :

| Geste | Code | Valeurs possibles |
| --- | --- | --- |
| 1. étirer | `Math.random() * 6` | de 0.0 jusqu'à 5.999... |
| 2. couper les décimales | `(int) (Math.random() * 6)` | 0, 1, 2, 3, 4 ou 5 |
| 3. décaler de un | `(int) (Math.random() * 6) + 1` | 1, 2, 3, 4, 5 ou 6 |

Vérifie les deux bouts. La plus petite valeur au hasard est 0.0, ce qui donne `(int) 0.0 + 1 = 1`. La plus grande est juste sous 1, comme 0.999, ce qui donne `(int) 5.994 + 1 = 5 + 1 = 6`.

**Le piège, ce sont les parenthèses.** `(int) Math.random() * 6 + 1` donne toujours **1**. Le cast agit d'abord sur `Math.random()` seul, qui est sous 1, donc il devient 0. Ensuite 0 × 6 + 1 = 1.

La règle générale : un entier de `min` à `max` s'écrit `(int) (Math.random() * (max - min + 1)) + min`.

<details><summary>Essaie : écris la ligne pour un entier de 1 à 100.</summary>

`(int) (Math.random() * 100) + 1`. L'étirement donne 0 à 99.99..., le cast donne 0 à 99, et le décalage donne 1 à 100.

</details>

### Étape 7 : les enveloppes, une boîte autour d'un nombre

Certains outils, comme les listes, ne contiennent que des **objets**. Mais `int` et `double` ne sont pas des objets. Donc chaque type simple a un jumeau objet, appelé sa **classe enveloppe** (wrapper) :

| Type simple | Enveloppe |
| --- | --- |
| `int` | `Integer` |
| `double` | `Double` |
| `boolean` | `Boolean` |
| `char` | `Character` |

Java met le nombre dans sa boîte et l'en sort pour toi. On appelle ça l'**autoboxing** :

```java
Integer boite = 12;      // the int 12 goes into an Integer
int n = boite + 1;       // and comes back out: n is 13
```

Les enveloppes contiennent aussi des méthodes `static` pratiques :

| Appel | Résultat |
| --- | --- |
| `Integer.parseInt("12")` | l'`int` 12 |
| `Double.parseDouble("2.5")` | le `double` 2.5 |
| `Integer.MAX_VALUE` | 2147483647, le plus grand `int` |

`Integer.parseInt("abc")` lève une `NumberFormatException` : « abc » n'est pas un nombre.

<details><summary>Essaie : que donne Integer.parseInt("7") + 1 ? Et "7" + 1 ?</summary>

`8` : le texte devient le nombre 7, puis on ajoute 1. `"7" + 1` donne le texte `"71"` : avec un `String`, `+` colle.

</details>

### Étape 8 : ArrayList, un tableau qui grandit tout seul

Un tableau a une taille fixe. Une `ArrayList` grandit et rétrécit quand on ajoute et qu'on enlève. Elle est dans `java.util`, donc importe-la. Le type qu'elle contient va entre chevrons.

```java
import java.util.ArrayList;

ArrayList<String> noms = new ArrayList<>();
noms.add("Sami");
noms.add(0, "Ines");
noms.add("Sami");
```

Suis la liste après chaque ligne :

| Ligne | Liste après |
| --- | --- |
| `noms.add("Sami");` | `[Sami]` |
| `noms.add(0, "Ines");` | `[Ines, Sami]` : inséré en position 0 |
| `noms.add("Sami");` | `[Ines, Sami, Sami]` : les répétitions sont permises |
| `noms.set(0, "Lina");` | `[Lina, Sami, Sami]` : remplacé |
| `noms.remove("Sami");` | `[Lina, Sami]` : seule la première trouvée part |

Pour la lire : `noms.get(0)` donne `"Lina"`, `noms.size()` donne `2`, `noms.indexOf("Sami")` donne `1`, et `noms.contains("Ali")` donne `false`.

Tableau et liste côte à côte :

| | Tableau | `ArrayList` |
| --- | --- | --- |
| créer | `String[] t = new String[10];` | `ArrayList<String> l = new ArrayList<>();` |
| taille | `t.length` (fixe) | `l.size()` (change) |
| lire | `t[i]` | `l.get(i)` |
| écrire | `t[i] = x;` | `l.set(i, x);` |
| ajouter | impossible quand il est plein | `l.add(x);` |

Une liste ne peut pas contenir d'`int`, seulement des objets. Écris donc `ArrayList<Integer>`, et l'autoboxing fait le reste :

```java
ArrayList<Integer> notes = new ArrayList<>();
notes.add(12);
notes.add(15);
int total = notes.get(0) + notes.get(1);    // 27
```

**Un piège :** sur une liste d'`Integer`, `notes.remove(1)` enlève l'élément en **position** 1, pas la valeur 1. Pour enlever la valeur 1, écris `notes.remove(Integer.valueOf(1))`.

`contains` et `remove(objet)` trouvent les éléments avec `equals`. Donc pour tes propres classes, ils ne marchent que si tu as écrit `equals` (étape 3).

<details><summary>Essaie : la liste contient [10, 20, 30]. Que contient-elle après list.remove(1) ?</summary>

`[10, 30]`. Le `1` est lu comme une position, donc le deuxième élément, 20, est enlevé.

</details>

### Étape 9 : parcourir une liste

La boucle for-each lit chaque élément dans l'ordre :

```java
for (String n : noms) {
    System.out.println(n);
}
```

**N'enlève jamais d'éléments dans une boucle for-each sur la même liste.** Java remarque que la liste a changé sous lui et lève une `ConcurrentModificationException`.

Pour enlever en parcourant, utilise un **itérateur**. Il parcourt la liste pas à pas, et son propre `remove()` est sûr :

```java
Iterator<String> it = noms.iterator();
while (it.hasNext()) {
    String n = it.next();
    if (n.startsWith("S")) {
        it.remove();
    }
}
```

| Méthode | Sens |
| --- | --- |
| `it.hasNext()` | y a-t-il un autre élément ? |
| `it.next()` | donne-moi l'élément suivant, et avance |
| `it.remove()` | enlève l'élément que `next()` vient de donner |

<details><summary>Essaie : pourquoi la boucle utilise-t-elle it.remove() et pas noms.remove(n) ?</summary>

`noms.remove(n)` changerait la liste dans le dos de l'itérateur, ce qui lève une `ConcurrentModificationException`. `it.remove()` change la liste d'une façon que l'itérateur connaît.

</details>

### Étape 10 : List ou Set ?

`ArrayList` est un genre de **collection** : un objet qui contient un groupe d'objets. Java en a deux genres principaux :

| | `List` | `Set` |
| --- | --- | --- |
| ordre | gardé ; chaque élément a une position | pas de positions |
| répétitions | permises | refusées |
| classes | `ArrayList`, `LinkedList`, `Vector` | `HashSet`, `TreeSet` (gardé trié) |

```java
HashSet<String> villes = new HashSet<>();
villes.add("Sousse");   // true: added
villes.add("Sousse");   // false: already there
villes.size();          // 1
```

Toutes les collections partagent `add`, `remove`, `contains`, `size`, `isEmpty` et `clear`.

Prends une liste quand l'ordre ou les répétitions comptent, comme les notes d'un étudiant. Prends un ensemble quand chaque élément ne doit apparaître qu'une fois, comme les villes qu'un étudiant a visitées.

Si tu mets tes propres objets dans un `HashSet`, redéfinis `hashCode()` en même temps qu'`equals()`. Le cours ne traite pas `hashCode()`. Une version simple est `return nom.hashCode();`.

<details><summary>Essaie : tu ajoutes 4, 7, 4, 9 dans un HashSet d'Integer. Quelle est sa taille ?</summary>

3. Le second 4 est refusé, car un ensemble garde chaque valeur une seule fois.

</details>

### Étape 11 : LocalDate, travailler avec des dates

Le TP 5 demande de calculer la date de retour d'un livre emprunté. La classe Java `LocalDate`, dans `java.time`, fait les calculs de dates pour toi, fins de mois et d'années comprises.

```java
import java.time.LocalDate;

LocalDate d = LocalDate.of(2026, 12, 28);
LocalDate retour = d.plusDays(7);
System.out.println(d);         // 2026-12-28
System.out.println(retour);    // 2027-01-04
```

| Appel | Sens |
| --- | --- |
| `LocalDate.now()` | la date d'aujourd'hui, d'après l'horloge de l'ordinateur |
| `LocalDate.of(annee, mois, jour)` | une date donnée |
| `d.plusDays(7)` | une **nouvelle** date, 7 jours plus tard |
| `d.getDayOfMonth()`, `d.getMonthValue()`, `d.getYear()` | le jour, le mois et l'année en `int` |
| `d.isBefore(autre)`, `d.isAfter(autre)` | comparer deux dates |

Deux avertissements :

1. La feuille de TP écrit `of(int j, int m, int a)` et `plusDay`. Les vrais noms Java sont `of(annee, mois, jour)`, **l'année d'abord**, et `plusDays` avec un « s ».
2. Comme un `String`, une `LocalDate` ne change jamais. `d.plusDays(7);` tout seul ne sert à rien : garde le résultat.

Le TP 5 demande sa propre classe `Date` avec trois attributs `int`, construite au-dessus de `LocalDate` :

```java
import java.time.LocalDate;

public class Date {
    private int j;
    private int m;
    private int a;

    public Date(int j, int m, int a) {
        this.j = j;
        this.m = m;
        this.a = a;
    }

    public Date() {
        LocalDate aujourdhui = LocalDate.now();
        j = aujourdhui.getDayOfMonth();
        m = aujourdhui.getMonthValue();
        a = aujourdhui.getYear();
    }

    public Date ajouterJours(int n) {
        LocalDate d = LocalDate.of(a, m, j).plusDays(n);
        return new Date(d.getDayOfMonth(), d.getMonthValue(), d.getYear());
    }

    @Override
    public String toString() {
        return j + "/" + m + "/" + a;
    }
}
```

- Le premier constructeur est le « classique » : tu donnes le jour, le mois et l'année.
- Le second est l'« automatique » : il lit la date d'aujourd'hui.
- `ajouterJours` transforme les trois attributs en `LocalDate` (l'année d'abord !), ajoute les jours, et recopie le résultat dans une nouvelle `Date`.

`new Date(28, 12, 2026).ajouterJours(7)` affiche `4/1/2027`. L'année a changé toute seule.

<details><summary>Essaie : que donne LocalDate.of(2026, 2, 27).plusDays(2) ?</summary>

`2026-03-01`. Février 2026 a 28 jours, donc deux jours après le 27, c'est le 1er mars.

</details>

### Méthode pour l'examen : quelle « longueur » écrire ?

| Chose | Écris |
| --- | --- |
| un tableau `t` | `t.length` (sans parenthèses) |
| un `String s` | `s.length()` |
| une liste ou un ensemble `l` | `l.size()` |

### Méthode pour l'examen : un entier au hasard

1. Compte combien de valeurs sont possibles : `n = max - min + 1`.
2. Écris `(int) (Math.random() * n) + min`.
3. Vérifie les parenthèses : la multiplication doit être **dans** les parenthèses du cast.
4. Vérifie les deux bouts : le hasard 0.0 donne `min` ; le hasard 0.999 donne `max`.

### Exercice type examen, résolu lentement

**Énoncé (TP 5, exercice 1).** Écris une classe `De` (un dé). À sa création, il a déjà une valeur. `jeter()` le lance et garde la nouvelle valeur, avec `Math.random()`. `getValue()` rend la valeur. Puis écris un programme qui lance deux dés autant de fois que l'utilisateur le demande, montre les deux valeurs à chaque fois, et dit si le joueur a gagné : il gagne quand les deux dés montrent la même valeur.

**Décision 1 : l'attribut.** Un dé n'a besoin de retenir que sa valeur actuelle : un `private int`.

**Décision 2 : le constructeur.** « À sa création, il a déjà une valeur. » Le plus simple : le constructeur lance le dé une fois, en appelant `jeter()`.

**Décision 3 : jeter.** Utilise la formule de l'étape 6, avec 6 valeurs possibles à partir de 1.

```java
public class De {
    private int valeur;

    public De() {
        jeter();
    }

    public void jeter() {
        valeur = (int) (Math.random() * 6) + 1;
    }

    public int getValue() {
        return valeur;
    }
}
```

**Décision 4 : le nombre de lancers.** « Autant de fois que l'utilisateur le demande » veut dire lire un nombre au clavier, avec un `Scanner` (vu dans la leçon sur les bases de Java).

**Décision 5 : la boucle.** À chaque tour, lance les deux dés, montre les deux valeurs, puis compare-les. Les valeurs sont des `int`, donc `==` est la bonne comparaison ici. On compte aussi les victoires.

```java
import java.util.Scanner;

public class JeuDeuxDes {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Combien de lancers ? ");
        int n = sc.nextInt();

        De d1 = new De();
        De d2 = new De();
        int gagnes = 0;

        for (int i = 1; i <= n; i++) {
            d1.jeter();
            d2.jeter();
            System.out.print("Lancer " + i + " : " + d1.getValue() + " et " + d2.getValue());
            if (d1.getValue() == d2.getValue()) {
                System.out.println(" -> gagné");
                gagnes++;
            } else {
                System.out.println(" -> perdu");
            }
        }
        System.out.println("Parties gagnées : " + gagnes + " sur " + n);
    }
}
```

**Vérifie le résultat.** Les valeurs viennent du hasard, donc chaque exécution est différente. Une vraie exécution, où l'utilisateur a tapé 4 :

```text
Combien de lancers ? 4
Lancer 1 : 4 et 4 -> gagné
Lancer 2 : 2 et 1 -> perdu
Lancer 3 : 5 et 4 -> perdu
Lancer 4 : 3 et 6 -> perdu
Parties gagnées : 1 sur 4
```

Ce que tu peux vérifier dans n'importe quelle exécution :

- chaque valeur est entre 1 et 6 ;
- « gagné » apparaît exactement quand les deux valeurs sont égales ;
- le dernier nombre correspond au nombre de lignes « gagné ».

Il y a 36 paires possibles et 6 d'entre elles sont des doubles, donc un joueur gagne environ 1 fois sur 6.

### À retenir

- Toute classe hérite d'`Object`. Redéfinis `toString()` pour décrire l'objet et `equals(Object o)` pour comparer le contenu.
- Compare les chaînes et les objets avec `equals`, les nombres avec `==`.
- Un `String` ne change jamais. Garde le résultat : `s = s.trim();`.
- Les méthodes de `Math` sont static. `sqrt` et `pow` donnent un `double`.
- Un dé : `(int) (Math.random() * 6) + 1`, avec la multiplication dans les parenthèses.
- Les listes contiennent des objets : utilise `Integer`, pas `int`. `size()`, `get(i)`, `add(x)`.
- N'enlève en parcourant une liste qu'avec un itérateur.
- `LocalDate.of(annee, mois, jour)`, l'année d'abord. `plusDays` donne une nouvelle date.

## Key points

- `Object` est la racine. Redéfinis `toString` et `equals`.
- `==` compare les références. `equals` compare le contenu quand elle est redéfinie.
- `List` permet les doublons et garde l'ordre. `Set` interdit les doublons.
- `ArrayList` et `Vector` sont rapides par indice. `LinkedList` est meilleure pour insérer au milieu.
- `HashSet` est rapide et sans ordre. `TreeSet` est triée.
- Les classes enveloppes transforment les primitifs en objets.
- `String` est immuable. Compare avec `equals`.
- `println(obj)` et `"texte" + obj` appellent `toString()` pour toi.
- `equals` prend un paramètre `Object` : tester `this == o`, puis `null` et `getClass()`, caster, comparer les attributs.
- `contains` et `remove` reposent sur `equals`.
- Pour retirer pendant un parcours, utilise le `remove()` de l'itérateur, pas celui de la liste.
- Construis un texte dans une boucle avec `StringBuilder`.
- `Math` n'a que des méthodes static : `sqrt`, `pow`, `abs`, `max`, `random`, `PI`.

## Cards

Q: De quelle classe héritent toutes les classes ?
A: `java.lang.Object`.

Q: `==` ou `equals` ?
A: `==` compare les références. `equals` compare le contenu, si elle est redéfinie.

Q: Qu'utilise `contains` pour comparer ?
A: La méthode `equals`.

Q: List ou Set ?
A: Une List garde l'ordre et permet les doublons. Un Set interdit les doublons.

Q: HashSet ou TreeSet ?
A: `HashSet` est rapide et sans ordre. `TreeSet` garde les éléments triés.

Q: Pourquoi `ArrayList` a-t-elle besoin des classes enveloppes ?
A: Elle ne contient que des objets, donc `int` devient `Integer`.

Q: Que fait `hasNext()` ?
A: Elle indique si l'itérateur a encore un élément.

Q: `String` est-elle modifiable ?
A: Non, elle est immuable. Ses méthodes renvoient de nouvelles chaînes.

Q: Que renvoie `Math.sqrt(16)` ?
A: `4.0`.

Q: Que renvoie le `toString()` par défaut de `Object` ?
A: Le nom de la classe, `@`, puis un code de hachage en hexadécimal, comme `Voiture@15db9742`.

Q: Quand Java appelle-t-il `toString()` pour toi ?
A: Quand tu affiches l'objet avec `println`, et quand tu le colles à une chaîne avec `+`.

Q: Quelles sont les quatre étapes de la méthode `equals` du cours ?
A: Renvoyer true si `this == o` ; renvoyer false si `o` est null ou d'une autre classe ; caster `o` ; comparer les attributs.

Q: Pourquoi utiliser le `remove()` de l'itérateur plutôt que `list.remove()` dans une boucle ?
A: Modifier la liste dans une boucle for-each lève une `ConcurrentModificationException`. Le `remove()` de l'itérateur est sans risque.

Q: `remove(1)` sur une `ArrayList<Integer>` : indice ou valeur ?
A: Indice. Pour retirer la valeur 1, écris `remove(Integer.valueOf(1))`.

Q: Pourquoi utiliser `StringBuilder` pour construire un texte dans une boucle ?
A: Chaque `+=` sur une `String` crée une nouvelle chaîne. Un `StringBuilder` modifie un seul objet sur place.

Q: Sur un `Vector`, qu'est-ce qui remplace `hasNext()` et `next()` avec une `Enumeration` ?
A: `hasMoreElements()` et `nextElement()`, sur l'`Enumeration` donnée par `v.elements()`.

## Quiz

### `new String("a") == new String("a")` donne :
- [ ] `true`
- [x] `false`
- [ ] Une erreur de compilation
> Ce sont deux objets différents. Utilise `equals` pour comparer le contenu.

### Tu ajoutes deux objets `Cercle` égaux dans un `HashSet` et `Cercle` ne redéfinit pas `equals`. Combien en contient-il ?
- [ ] 1
- [x] 2
- [ ] 0
> Le `equals` par défaut compare les références, donc ils semblent différents.

### Quelle collection interdit les doublons ?
- [ ] `ArrayList`
- [ ] `LinkedList`
- [x] `HashSet`
> Un `Set` contient chaque élément au plus une fois.

### `String s = "abc"; s.toUpperCase(); System.out.println(s);` affiche :
- [x] `abc`
- [ ] `ABC`
- [ ] Une erreur
> Les chaînes sont immuables. Le résultat de `toUpperCase()` a été perdu.

### `Voiture` ne redéfinit pas `toString()`. Qu'affiche `System.out.println(v)` ?
- [ ] Rien
- [ ] Les valeurs des attributs
- [x] Quelque chose comme `Voiture@15db9742`
> Le `toString()` par défaut de `Object` donne le nom de la classe, `@` et un code de hachage.

### `list` contient `[10, 20, 30]` en tant qu'`ArrayList<Integer>`. Que reste-t-il après `list.remove(1)` ?
- [ ] `[20, 30]`
- [x] `[10, 30]`
- [ ] `[10, 20, 30]`
> `remove(int)` prend un indice, donc l'élément à l'indice 1 part.

### Que renvoie `"Bonjour".substring(0, 3)` ?
- [x] `"Bon"`
- [ ] `"Bonj"`
- [ ] `"jour"`
> L'indice de fin, 3, n'est pas inclus.

### Tu retires un élément avec `list.remove(x)` dans `for (String x : list)`. Que se passe-t-il ?
- [ ] Ça marche normalement
- [ ] Erreur de compilation
- [x] Le plus souvent une `ConcurrentModificationException`
> La boucle voit que la liste a changé sous elle. Utilise le `remove()` d'un itérateur.

## Practice

1. Redéfinis `equals` pour que deux objets `Personne` de même nom soient égaux.
   <details><summary>Solution</summary>

   ```java
   @Override
   public boolean equals(Object o) {
       if (!(o instanceof Personne)) return false;
       return name.equals(((Personne) o).name);
   }
   ```

   </details>

2. Affiche tous les éléments d'une `ArrayList<String>` nommée `list` avec un itérateur.
   <details><summary>Solution</summary>

   ```java
   Iterator<String> it = list.iterator();
   while (it.hasNext()) System.out.println(it.next());
   ```

   </details>

3. Exemple du cours : écris `equals` pour une `Personne` avec un `nom` (String) et un `age` (int), en suivant les quatre étapes. Puis donne la sortie de :

   ```java
   Personne p1 = new Personne("Ali", 22);
   Personne p2 = new Personne("Ali", 22);
   Personne p3 = new Personne("Mohamed", 21);
   System.out.println(p1 == p2);
   System.out.println(p1.equals(p2));
   System.out.println(p1.equals(p3));
   p1 = p3;
   System.out.println(p1 == p3);
   ```

   <details><summary>Solution</summary>

   ```java
   @Override
   public boolean equals(Object o) {
       if (this == o) return true;
       if (o == null || getClass() != o.getClass()) return false;
       Personne p = (Personne) o;
       return age == p.age && nom.equals(p.nom);
   }
   ```

   La sortie est `false`, `true`, `false`, `true`. `p1` et `p2` sont deux objets au même contenu. Après `p1 = p3`, les deux variables pointent vers le même objet.

   </details>

4. TP 6, exercice 2 : donne à `Document` (un `titre` et une `anneePublication`) un `toString()`. Puis donne à `Livre extends Document` (avec un `auteur`) un `toString()` qui réutilise celui du parent.
   <details><summary>Solution</summary>

   ```java
   public class Document {
       protected String titre;
       protected int anneePublication;
       public Document(String titre, int anneePublication) {
           this.titre = titre;
           this.anneePublication = anneePublication;
       }
       @Override
       public String toString() {
           return titre + " (" + anneePublication + ")";
       }
   }

   public class Livre extends Document {
       private String auteur;
       public Livre(String titre, int annee, String auteur) {
           super(titre, annee);
           this.auteur = auteur;
       }
       @Override
       public String toString() {
           return super.toString() + ", de " + auteur;
       }
   }
   ```

   Dans une boucle sur un `Document[]`, `System.out.println(d)` affiche alors chaque objet avec son propre `toString()`, choisi par son type réel.

   </details>

5. Qu'affiche ce code ?

   ```java
   TreeSet<String> noms = new TreeSet<>();
   noms.add("Sami");
   noms.add("Ines");
   noms.add("Omar");
   System.out.println(noms.add("Ines"));
   System.out.println(noms + " " + noms.size());
   ```

   <details><summary>Solution</summary>

   `false`, puis `[Ines, Omar, Sami] 3`. « Ines » est déjà dans l'ensemble, donc le second `add` le refuse et renvoie `false`. Un `TreeSet` garde ses éléments triés.

   </details>

6. TP 5, exercice 1 : écris une classe `De` pour un dé. Un dé neuf a déjà une valeur. `jeter()` jette le dé et range une valeur de 1 à 6, et `getValue()` la renvoie.
   <details><summary>Solution</summary>

   ```java
   public class De {
       private int valeur;

       public De() {
           jeter();                 // un dé neuf montre déjà une face
       }

       public void jeter() {
           valeur = (int) (Math.random() * 6) + 1;
       }

       public int getValue() {
           return valeur;
       }
   }
   ```

   Le constructeur appelle `jeter()`, donc la règle « un dé neuf a une valeur » et la formule du dé sont écrites à un seul endroit. Jeté 10 000 fois, le dé reste entre 1 et 6.

   </details>

7. Qu'affiche ce code ? `LocalDate d = LocalDate.of(2026, 1, 31); d.plusDays(1); System.out.println(d);`
   <details><summary>Solution</summary>

   `2026-01-31`. Une `LocalDate` ne change jamais : `plusDays(1)` renvoie une nouvelle date, et cette ligne la jette. Écris `d = d.plusDays(1);` pour obtenir `2026-02-01`.

   </details>
