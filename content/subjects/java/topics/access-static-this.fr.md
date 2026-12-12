---
id: access-static-this
title: Visibilité, static, this et paquetages
lang: fr
---

## Learn

### L'encapsulation

Un objet est une boîte noire. Les utilisateurs ne voient que son **interface** (les méthodes publiques). L'intérieur est caché. Les attributs sont normalement `private`, et les méthodes `public`.

Cela protège les données. Un setter peut vérifier une valeur avant de la stocker, et l'intérieur peut changer sans casser le reste du code.

### Les modificateurs d'accès

| Mot-clé | Même classe | Même paquetage | Sous-classe | Partout |
| --- | --- | --- | --- | --- |
| `private` | oui | non | non | non |
| (aucun) | oui | oui | non | non |
| `protected` | oui | oui | oui | non |
| `public` | oui | oui | oui | oui |

Pour une classe de premier niveau, seuls `public` ou l'absence de mot-clé sont permis. Une classe peut aussi être `abstract` ou `final`.

### Les membres static

- Une **variable de classe** (`static`) a une seule copie partagée par tous les objets.
- Une **méthode de classe** (`static`) n'a pas besoin d'objet. On l'appelle avec `NomClasse.methode()`.
- Une méthode static ne peut pas utiliser les attributs d'instance, car il n'y a peut-être aucun objet.
- `public static final` sert pour les constantes.

```java
class Student {
    private static int count = 0;
    Student() { count++; }
    public static int getCount() { return count; }
}
```

### this

`this` est l'objet courant.

```java
Date(int j, int m, int a) { this.j = j; this.m = m; this.a = a; }
Date() { this(1, 1, 1900); }   // appelle l'autre constructeur
```

Utilise `this.x = x` quand un paramètre masque un attribut. `this(...)` doit être la première ligne du constructeur.

### Les paquetages

Un paquetage (package) regroupe des classes liées dans un même dossier. `java.util.Vector` est le fichier `java/util/Vector.class`.

- `package exemple;` en haut d'un fichier met sa classe dans ce paquetage.
- `import java.util.*;` permet d'utiliser ses classes sans le nom complet.
- `java.lang` (avec `String`, `Math`, `System`) est importé automatiquement.

### Erreurs fréquentes

- Rendre les attributs `public` juste pour éviter d'écrire des getters.
- Appeler une méthode d'instance depuis `main` sans objet.

## Learn (beginner)

### Le distributeur automatique

Un distributeur montre des boutons et cache le mécanisme. Tu appuies sur un bouton (une méthode publique). Tu ne peux pas passer la main dedans pour prendre les pièces (un attribut privé). C'est l'**encapsulation**.

Si le fabricant change le mécanisme, tes boutons marchent toujours. C'est pour cela que cacher l'intérieur est utile.

### Qui voit quoi

Imagine des cercles autour d'une maison.

- `private` : seulement à l'intérieur de la maison.
- aucun mot-clé : toute la rue (le paquetage).
- `protected` : la rue, plus les enfants qui héritent.
- `public` : le monde entier.

### static est le tableau d'affichage partagé

Chaque étudiant a son propre nom. C'est un attribut d'instance. Mais le nombre d'étudiants est le même pour tout le monde. Il vit sur un tableau d'affichage partagé qui appartient à la classe : c'est `static`.

Comme une méthode static appartient au tableau et non à un étudiant, elle ne peut pas lire le nom d'un étudiant.

### this veut dire « moi »

Dans une méthode, `this` désigne l'objet qui exécute la méthode. Il aide quand un paramètre et un attribut ont le même nom. `this.name = name` dit : « mon propre `name` reçoit la valeur du paramètre ».

### Les paquetages sont des dossiers

Un paquetage est un dossier de classes sur le même sujet, comme `java.io` pour les entrées et sorties. `import` dit à Java où chercher, pour ne pas écrire le nom long à chaque fois.

### Erreurs des étudiants

- Écrire `name = name;` dans un constructeur. Cela ne change rien, car les deux côtés désignent le paramètre.
- Oublier `static` sur une méthode utilitaire appelée depuis `main`.

### Vérifie-toi

Visibilité d'un membre sans modificateur ?

<details><summary>Réponse</summary>

Visible par les classes du même paquetage.

</details>

### En une phrase

Cache les attributs, montre les méthodes, partage avec `static`, et utilise `this` pour désigner l'objet courant.

## Key points

- Encapsulation : attributs privés, méthodes publiques.
- Niveaux d'accès : `private` < aucun < `protected` < `public`.
- Les membres `static` appartiennent à la classe et sont partagés.
- Une méthode static ne peut pas utiliser les attributs d'instance.
- `this` est l'objet courant. `this(...)` appelle un autre constructeur.
- `java.lang` est importé automatiquement.

## Cards

Q: Qu'est-ce que l'encapsulation ?
A: Cacher les données et n'exposer que les méthodes publiques (l'interface).

Q: Visibilité d'un membre sans modificateur ?
A: Visible par les classes du même paquetage.

Q: Que permet `protected` ?
A: L'accès depuis le même paquetage et depuis les sous-classes.

Q: Qu'est-ce qu'une variable static ?
A: Une variable avec une seule copie partagée par tous les objets de la classe.

Q: Comment appeler une méthode static ?
A: Avec le nom de la classe, comme `Student.getCount()`.

Q: Pourquoi une méthode static ne peut-elle pas utiliser les attributs d'instance ?
A: Elle s'exécute sans objet, donc il n'y a aucune instance à lire.

Q: Que fait `this(...)` dans un constructeur ?
A: Il appelle un autre constructeur de la même classe. Ce doit être la première ligne.

Q: Quel paquetage est importé automatiquement ?
A: `java.lang`.

## Quiz

### Quel modificateur rend un attribut visible seulement dans sa classe ?
- [ ] `protected`
- [x] `private`
- [ ] aucun modificateur
> `private` est le niveau le plus strict.

### Une classe a `private static int count`. Combien de copies existent pour 100 objets ?
- [ ] 100
- [x] 1
- [ ] 0
> Un attribut static appartient à la classe, pas aux objets.

### Qu'est-ce qui ne va pas dans `Student(String name) { name = name; }` ?
- [x] L'attribut n'est jamais affecté
- [ ] Le constructeur n'a pas de type de retour
- [ ] `name` est privé
> Le paramètre masque l'attribut. Écris `this.name = name`.

### Quelle classe peut utiliser un membre `protected` de `A` ?
- [ ] Seulement `A`
- [x] Une sous-classe de `A`
- [ ] Personne
> Les sous-classes et le même paquetage peuvent l'utiliser.

## Practice

1. Ajoute un compteur à une classe `Car` pour savoir combien de voitures ont été créées.
   <details><summary>Solution</summary>

   ```java
   class Car {
       private static int count = 0;
       Car() { count++; }
       static int getCount() { return count; }
   }
   ```

   </details>

2. Fais en sorte que `setAge` refuse les valeurs négatives.
   <details><summary>Solution</summary>

   ```java
   public void setAge(int age) {
       if (age >= 0) this.age = age;
   }
   ```

   </details>
