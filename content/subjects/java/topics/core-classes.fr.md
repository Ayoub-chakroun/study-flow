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

```mermaid
flowchart TB
  C["Collection"] --> L["List : ordonnée, doublons permis"]
  C --> S["Set : pas de doublons"]
  L --> AL["ArrayList"]
  L --> V["Vector"]
  L --> LL["LinkedList"]
  S --> HS["HashSet"]
  S --> TS["TreeSet"]
```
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

Les enveloppes contiennent aussi des méthodes static et des constantes utiles : `Integer.parseInt("12")` donne l'`int` 12, `Double.parseDouble("2.5")` donne 2.5, et `Integer.MAX_VALUE` vaut 2147483647.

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
