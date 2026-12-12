---
id: exceptions
title: Les exceptions
lang: fr
---

## Learn

Une **exception** est un objet qui décrit une erreur pendant l'exécution. Gérer les exceptions empêche le programme de planter sans information.

### Les classes

Les exceptions sont des instances de classes situées sous `Throwable` :

- `Error` : des problèmes graves qu'on traite rarement, comme un manque de mémoire.
- `Exception` : des problèmes qu'on peut prévoir et traiter, comme un mauvais indice de tableau ou une division par zéro.

Méthodes utiles : `getMessage()`, `toString()`, et `printStackTrace()`, qui montre aussi où l'erreur s'est produite.

Les plus courantes : `ArithmeticException`, `NullPointerException`, `ArrayIndexOutOfBoundsException`, `NumberFormatException`, `ClassCastException`.

### try, catch, finally

```java
try {
    moyenne = somme / total;      // peut lever une exception
} catch (ArithmeticException e) {
    System.out.println("Division by 0");
    moyenne = 0;
} catch (Exception e) {
    System.out.println("Other error");
} finally {
    // s'exécute qu'il y ait eu une exception ou non
}
```

- Quand une exception est levée, le reste du bloc `try` est sauté.
- Java choisit le premier `catch` qui correspond. Mets les types précis avant les types généraux.
- `finally` s'exécute toujours.

### La propagation : throws

Si une méthode ne traite pas une exception, elle doit la déclarer avec `throws`. L'exception remonte alors vers l'appelant. Si personne ne l'attrape, la JVM affiche la pile et arrête le programme.

```java
void moyenne() throws ExceptionMoyenne { ... }
```

### Lever : throw

```java
if (total == 0) throw new ExceptionMoyenne();
```

### Ta propre exception

```java
public class ExceptionMoyenne extends Exception {
    public ExceptionMoyenne() { super("Problem computing the average"); }
    public ExceptionMoyenne(String msg) { super(msg); }
}
```

### Exemple

`Integer.parseInt("ab")` lève `NumberFormatException`. Entoure l'appel d'un `try`/`catch` pour sauter la mauvaise valeur et continuer à additionner les autres.

### Erreurs fréquentes

- Attraper `Exception` en premier, et les blocs `catch` précis en dessous ne peuvent jamais s'exécuter.
- Un bloc `catch` vide qui cache le problème.

## Learn (beginner)

### Un filet de sécurité

Imagine un trapéziste. Le bloc `try` est le numéro. Le bloc `catch` est le filet en dessous. Si quelque chose tourne mal, l'artiste tombe dans le filet au lieu du sol. Le spectacle continue.

### throw et throws

- `throw` veut dire : « j'ai trouvé un problème, le voici ». Il lève une exception.
- `throws` après le nom d'une méthode veut dire : « attention, cette méthode peut en lever une, et je ne la traiterai pas ».

### Où va l'exception ?

Elle remonte la chaîne des appels. La méthode C échoue, donc Java demande à la méthode B. B ne l'attrape pas, donc Java demande à A. Si personne ne l'attrape, tout le programme s'arrête et Java affiche la chaîne.

### finally est l'équipe de nettoyage

Quoi qu'il arrive, même avec une erreur, `finally` s'exécute. Utilise-le pour fermer un fichier ou une connexion.

### L'ordre des blocs catch

Java les vérifie de haut en bas. Mets d'abord le type étroit, comme `ArithmeticException`. Mets le type large en dernier, comme `Exception`. Sinon le large attrape tout.

### L'exemple de la somme

Le tableau `{"12", "55", "ab", "63", "29"}` contient « ab ». `parseInt` échoue dessus avec `NumberFormatException`. Avec un `try`/`catch` dans la boucle, tu affiches un message pour « ab » et tu continues à additionner le reste.

### Erreurs des étudiants

- Oublier `throws` sur une méthode qui lève une exception contrôlée.
- Attraper une erreur et ne rien faire.

### Vérifie-toi

Différence entre `throw` et `throws` ?

<details><summary>Réponse</summary>

`throw` lève une exception. `throws` déclare qu'une méthode peut en lever une.

</details>

### En une phrase

Entoure le code risqué d'un `try`, traite le problème dans `catch`, nettoie dans `finally`, et utilise `throw` quand tu trouves le problème.

## Key points

- `Error` sert aux problèmes graves. `Exception` à ceux qu'on peut traiter.
- `try` / `catch` / `finally`. Le bloc `finally` s'exécute toujours.
- Mets les blocs `catch` précis avant les généraux.
- `throws` déclare, `throw` lève.
- Les exceptions non attrapées remontent la chaîne d'appels, puis arrêtent le programme.
- Définis ta propre exception en étendant `Exception`.

## Cards

Q: Que fait `finally` ?
A: Il s'exécute après les blocs `try` et `catch`, avec ou sans exception.

Q: Différence entre `throw` et `throws` ?
A: `throw` lève une exception. `throws` déclare qu'une méthode peut en lever une.

Q: Que devient le reste d'un bloc `try` après une exception ?
A: Il est sauté.

Q: Exception pour `1 / 0` avec des int ?
A: `ArithmeticException`.

Q: Exception pour `Integer.parseInt("ab")` ?
A: `NumberFormatException`.

Q: Comment définir une exception personnalisée ?
A: Crée une classe qui étend `Exception` et appelle `super(message)`.

Q: Ordre des blocs `catch` ?
A: Les types précis d'abord, les types généraux en dernier.

Q: Quelles méthodes affichent les détails d'une exception ?
A: `getMessage()`, `toString()` et `printStackTrace()`.

## Quiz

### Dans quel ordre écrire les blocs catch ?
- [ ] `Exception` puis `ArithmeticException`
- [x] `ArithmeticException` puis `Exception`
- [ ] L'ordre n'a pas d'importance
> Le premier bloc qui correspond gagne, donc le précis doit venir en premier.

### Que fait `throws` dans l'en-tête d'une méthode ?
- [x] Déclare une exception que la méthode peut transmettre
- [ ] Lève une exception tout de suite
- [ ] Attrape une exception
> `throw` la lève. `throws` la déclare seulement.

### `finally` s'exécute-t-il si le bloc `try` a réussi ?
- [x] Oui
- [ ] Non
- [ ] Seulement avec un catch
> `finally` s'exécute dans tous les cas.

### Que devient une exception que personne n'attrape ?
- [ ] Elle est ignorée
- [x] La JVM l'affiche et le programme s'arrête
- [ ] Elle devient un avertissement
> La pile des appels est affichée et l'exécution se termine.

## Practice

1. Écris un code qui additionne un tableau de chaînes et saute les valeurs qui ne sont pas des nombres.
   <details><summary>Solution</summary>

   ```java
   int sum = 0;
   for (String s : tab) {
       try { sum += Integer.parseInt(s); }
       catch (NumberFormatException e) {
           System.out.println("Skipped " + s);
       }
   }
   ```

   </details>

2. Écris une méthode `divide(int a, int b)` qui lève ta propre exception quand `b` vaut 0.
   <details><summary>Solution</summary>

   ```java
   class DivException extends Exception {
       DivException() { super("Division by zero"); }
   }
   static int divide(int a, int b) throws DivException {
       if (b == 0) throw new DivException();
       return a / b;
   }
   ```

   </details>
