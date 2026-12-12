---
id: core-classes
title: Object, collections, String et Math
lang: fr
---

## Learn

### La classe Object

Toute classe hérite de `Object`. Trois méthodes comptent le plus :

- `toString()` : une description texte de l'objet. Redéfinis-la pour un affichage lisible.
- `equals(Object o)` : compare le contenu. Par défaut, elle ne compare que les références, comme `==`. Redéfinis-la.
- `getClass()` : le type réel de l'objet.

```java
Personne p1 = new Personne("Ahmed");
Personne p2 = new Personne("Ahmed");
p1 == p2        // false : deux objets différents
p1.equals(p2)   // true, une fois que equals compare les noms
```

### Les collections

Une **collection** est un objet qui contient un groupe d'objets. Java fournit des interfaces et des classes toutes prêtes.

- `List` : garde l'ordre, accepte les doublons. Classes : `ArrayList`, `Vector`, `LinkedList`.
- `Set` : pas de doublons. Classes : `HashSet` (rapide, sans ordre), `TreeSet` (trié).

Méthodes principales : `add`, `remove`, `contains`, `isEmpty`, `size`, `clear`.

`contains` et `remove` utilisent `equals`. Si ta classe ne redéfinit pas `equals`, deux objets qui semblent égaux sont traités comme différents.

Un **itérateur** parcourt une collection : `hasNext()`, `next()`, `remove()`.

### ArrayList

Elle se comporte comme un tableau qui grandit tout seul. Elle contient des objets, pas des primitifs.

```java
ArrayList<String> names = new ArrayList<>();
names.add("Sami");
names.add(0, "Ines");     // insérer à l'indice 0
String first = names.get(0);
```

`LinkedList` est plus lente pour l'accès par indice, mais meilleure pour ajouter au début ou supprimer au milieu.

### Les classes enveloppes

Les primitifs ont des versions objet : `Integer`, `Double`, `Boolean`, `Character`, etc. Elles permettent de stocker des nombres dans des collections et de convertir du texte : `Integer.parseInt("12")`.

### String

Les objets `String` sont **immuables** : une méthode comme `toUpperCase()` renvoie une nouvelle chaîne. Utilise `equals` pour comparer le contenu. Utilise `StringBuffer` ou `StringBuilder` quand tu construis un texte en plusieurs étapes.

Méthodes utiles : `length`, `charAt`, `substring`, `indexOf`, `equals`, `compareTo`, `toUpperCase`.

### Math

Des méthodes et constantes static, sans objet : `Math.sqrt(x)`, `Math.pow(a, b)`, `Math.abs(x)`, `Math.max(a, b)`, `Math.random()`, `Math.PI`.

### Erreurs fréquentes

- Comparer des chaînes avec `==`.
- Ne pas redéfinir `equals`, puis se demander pourquoi `contains` renvoie false.

## Learn (beginner)

### Object est le grand-parent

Toutes les classes viennent de `Object`, donc tous les objets savent répondre à `toString()` et `equals()`. Les réponses intégrées ne sont pas très utiles, donc on les redéfinit.

### Deux façons de dire « égal »

`==` demande : « est-ce la même boîte ? »

`equals` demande : « ces boîtes contiennent-elles la même chose ? » Deux feuilles avec le même texte sont `equals` mais pas `==`.

Sans redéfinition, `equals` se comporte comme `==`. C'est pour cela que `contains` échoue sur les objets que tu as écrits toi-même.

### Les collections sont des sacs

- Une **List** est une file de personnes numérotées. L'ordre compte, et la même personne peut être deux fois dans la file.
- Un **Set** est la liste des membres d'un club. Personne ne peut s'inscrire deux fois.

`ArrayList` est la liste par défaut. `HashSet` est l'ensemble par défaut.

### L'itérateur : un doigt sur la liste

Un itérateur est un doigt qui avance le long de la collection. Demande `hasNext()` pour savoir s'il en reste un. Demande `next()` pour le prendre et avancer.

### Les enveloppes

Une liste ne peut pas contenir un `int` brut. Java l'enveloppe donc dans un objet `Integer`, comme une pièce glissée dans une enveloppe. La plupart du temps, Java fait cet emballage pour toi.

### Les chaînes ne changent pas

Un `String` est comme un texte gravé dans la pierre. `s.toUpperCase()` ne modifie pas `s`. Il te donne une nouvelle pierre. Garde le résultat : `s = s.toUpperCase();`.

### Erreurs des étudiants

- Écrire `if (a == "yes")`. Écris `a.equals("yes")`.
- Appeler `Math.sqrt` sur un nombre négatif, ce qui donne `NaN`.

### Vérifie-toi

`==` ou `equals` ?

<details><summary>Réponse</summary>

`==` compare les références. `equals` compare le contenu, s'il est redéfini.

</details>

### En une phrase

Redéfinis `equals` et `toString`, utilise `ArrayList` et `HashSet` pour les groupes, et compare les chaînes avec `equals`.

## Key points

- `Object` est la racine. Redéfinis `toString` et `equals`.
- `==` compare les références. `equals` compare le contenu quand il est redéfini.
- `List` accepte les doublons et garde l'ordre. `Set` interdit les doublons.
- `ArrayList` et `Vector` sont rapides pour l'accès par indice. `LinkedList` est meilleure pour insérer au milieu.
- `HashSet` est rapide et sans ordre. `TreeSet` est trié.
- Les classes enveloppes transforment les primitifs en objets.
- `String` est immuable. Compare avec `equals`.

## Cards

Q: De quelle classe toutes les classes héritent-elles ?
A: `java.lang.Object`.

Q: `==` ou `equals` ?
A: `==` compare les références. `equals` compare le contenu, s'il est redéfini.

Q: Qu'utilise `contains` pour comparer ?
A: La méthode `equals`.

Q: List ou Set ?
A: Une List garde l'ordre et accepte les doublons. Un Set interdit les doublons.

Q: HashSet ou TreeSet ?
A: `HashSet` est rapide et sans ordre. `TreeSet` garde les éléments triés.

Q: Pourquoi `ArrayList` a-t-elle besoin des classes enveloppes ?
A: Elle ne contient que des objets, donc `int` devient `Integer`.

Q: Que fait `hasNext()` ?
A: Il dit si l'itérateur a encore un élément.

Q: `String` est-il modifiable ?
A: Non, il est immuable. Les méthodes renvoient de nouvelles chaînes.

Q: Que renvoie `Math.sqrt(16)` ?
A: `4.0`.

## Quiz

### `new String("a") == new String("a")` donne :
- [ ] `true`
- [x] `false`
- [ ] Une erreur de compilation
> Ce sont deux objets différents. Utilise `equals` pour comparer le contenu.

### Tu ajoutes deux objets `Cercle` égaux à un `HashSet` et `Cercle` ne redéfinit pas `equals`. Combien en contient-il ?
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
> Les chaînes sont immuables. Le résultat de `toUpperCase()` a été jeté.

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
