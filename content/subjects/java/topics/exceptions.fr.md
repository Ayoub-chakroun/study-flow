---
id: exceptions
title: Les exceptions
lang: fr
---

## Learn

Certains problèmes n'apparaissent que pendant l'exécution. Pense à une division par zéro, à un indice qui dépasse la fin d'un tableau, ou à un fichier qui n'existe pas. Java décrit chacun de ces problèmes avec un objet appelé **exception**.

Si personne ne s'en occupe, la méthode en cours s'arrête, et souvent tout le programme avec elle. Cette leçon montre comment intercepter une exception, comment elle voyage entre les méthodes, et comment déclencher les tiennes. Le TP 8 teste tout cela avec des questions « prévoir la sortie exacte », donc les exemples montrent leur vraie sortie.

### Ce qu'est une exception

Une exception est un objet créé au moment du problème. Il contient son type, un message, et la chaîne des appels de méthodes qui y a mené.

```java
public class Exemple {
    public static void main(String[] args) {
        try {
            int resultat = 10 / 0;
            System.out.println(resultat);
        } catch (ArithmeticException e) {
            System.out.println("Division par zéro impossible.");
        }
        System.out.println("Fin du programme.");
    }
}
```

La sortie est `Division par zéro impossible.` puis `Fin du programme.` La division entière lève une `ArithmeticException`. La ligne `println(resultat)` est sautée, le bloc `catch` s'exécute, et le programme continue normalement.

Sans le `try`/`catch`, Java affiche `Exception in thread "main" java.lang.ArithmeticException: / by zero` avec le numéro de ligne, et le programme s'arrête. « Fin du programme. » n'apparaît jamais.

### La famille des exceptions

Toutes les exceptions sont des classes sous `Throwable` :

```mermaid
flowchart TB
  T["Throwable"] --> E["Error"]
  T --> X["Exception"]
  X --> R["RuntimeException"]
  X --> IO["IOException"]
  R --> A["ArithmeticException"]
  R --> N["NullPointerException"]
  R --> NF["NumberFormatException"]
```
<p class="caption">RuntimeException est une sous-classe de Exception, pas sa voisine.</p>

- `Error` : des problèmes graves de la JVM ou de son environnement, comme un manque de mémoire. Un programme ne les traite normalement pas.
- `Exception` : des situations anormales qu'un programme peut prévoir et traiter.
- `RuntimeException` : surtout des erreurs de programmation, comme diviser par zéro ou utiliser une référence `null`.

Les exceptions que tu rencontreras le plus :

| Exception | Quand elle survient | Vérifiée ? |
| --- | --- | --- |
| `ArithmeticException` | division entière par zéro | non |
| `NullPointerException` | appel d'une méthode sur une référence `null` | non |
| `NumberFormatException` | `Integer.parseInt("abc")` | non |
| `ArrayIndexOutOfBoundsException` | `tab[3]` sur un tableau de longueur 3 | non |
| `StringIndexOutOfBoundsException` | `"abc".charAt(5)` | non |
| `ClassCastException` | un cast vers la mauvaise classe | non |
| `IOException` | un problème de lecture ou d'écriture de fichier | oui |
| `ClassNotFoundException` | une classe introuvable lors d'un chargement par son nom | oui |

### Exceptions vérifiées et non vérifiées

Java range les exceptions en deux groupes, selon ce que le compilateur t'oblige à faire.

- Les exceptions **vérifiées** (checked) : le compilateur t'oblige soit à les intercepter avec `try`/`catch`, soit à les déclarer avec `throws`. `IOException` est le cas typique : un fichier peut toujours manquer, donc tu dois le prévoir.
- Les exceptions **non vérifiées** (unchecked) : `RuntimeException` et ses sous-classes. Le compilateur ne demande rien. Elles viennent souvent d'un bug, donc la solution est souvent de corriger le code, pas de les intercepter.

La règle dépend de la classe : une exception est non vérifiée si elle hérite de `RuntimeException`, et vérifiée si elle hérite de `Exception` sans passer par `RuntimeException`.

<details><summary>Vérifie-toi : <code>NumberFormatException</code> est-elle vérifiée ? Et <code>IOException</code> ?</summary>

`NumberFormatException` est non vérifiée : c'est une `RuntimeException`, donc le compilateur ne t'oblige pas à l'intercepter. `IOException` est vérifiée : une méthode qui peut la lever doit l'intercepter ou déclarer `throws IOException`.

</details>

### Intercepter une exception : try et catch

Mets les instructions risquées dans un bloc `try`. Chaque bloc `catch` traite un type d'exception.

```java
try {
    int n = Integer.parseInt(texte);
    int resultat = 100 / n;
    System.out.println(resultat);
} catch (NumberFormatException e) {
    System.out.println("La valeur saisie n'est pas un entier.");
} catch (ArithmeticException e) {
    System.out.println("La division par zéro est impossible.");
}
```

Comment Java l'exécute :

1. Si aucune exception ne survient, tous les blocs `catch` sont ignorés.
2. Si une exception survient, le reste du bloc `try` est **sauté**. Java n'y revient pas.
3. Java essaie les blocs `catch` de haut en bas et exécute le **premier** dont le type correspond. Un `catch (Exception e)` correspond aussi à toutes les sous-classes de `Exception`.
4. Après ce `catch`, le programme continue après tout le `try`/`catch`.

À cause de la règle 3, écris les **types précis d'abord** et les types généraux à la fin. Si `catch (Exception e)` vient avant `catch (ArithmeticException e)`, le second bloc ne peut jamais s'exécuter, et le compilateur refuse le code : `exception ArithmeticException has already been caught`.

<details><summary>Vérifie-toi (TP 8) : avec le code ci-dessus, qu'est-ce qui s'affiche pour <code>texte = "25"</code>, <code>"0"</code> et <code>"abc"</code> ?</summary>

- `"25"` : `4`, car 100 / 25 = 4.
- `"0"` : la conversion marche, puis la division lève l'exception, donc `La division par zéro est impossible.`
- `"abc"` : la conversion lève l'exception, donc `La valeur saisie n'est pas un entier.` La division ne s'exécute jamais.

</details>

### Le bloc finally

Un bloc `finally` s'exécute après le `try` et l'éventuel `catch`, **qu'une exception survienne ou non**. Sers-t'en pour le nettoyage, comme fermer un fichier.

```java
try {
    System.out.println("Début du traitement.");
    int resultat = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Une erreur est survenue.");
} finally {
    System.out.println("Fin du traitement.");
}
```

La sortie est `Début du traitement.`, `Une erreur est survenue.`, puis `Fin du traitement.`

`finally` s'exécute même quand le bloc `try` contient un `return`, et quand aucun `catch` ne correspond et que l'exception continue vers le haut. Dans le second cas, `finally` s'exécute d'abord, puis l'exception quitte la méthode.

Pour les fichiers, le cours recommande le **try-with-resources** : tu ouvres la ressource entre parenthèses après `try`, et Java la ferme pour toi à la fin.

```java
try (java.io.BufferedReader lecteur =
         java.nio.file.Files.newBufferedReader(java.nio.file.Path.of("donnees.txt"))) {
    System.out.println(lecteur.readLine());
} catch (java.io.IOException e) {
    System.out.println("Erreur lors de la lecture du fichier.");
}
```

### Ce que dit l'objet exception

La variable `e` dans `catch (ArithmeticException e)` est l'objet exception. Trois méthodes le décrivent :

| Méthode | Ce qu'elle donne | Pour `10 / 0` |
| --- | --- | --- |
| `getMessage()` | le message seul | `/ by zero` |
| `toString()` | le nom de la classe et le message | `java.lang.ArithmeticException: / by zero` |
| `printStackTrace()` | `toString()` plus chaque appel de méthode qui y a mené, avec les numéros de ligne | `... at Main.main(Main.java:5)` |

`printStackTrace()` est celle à utiliser quand tu cherches d'où vient un bug.

### La propagation : comment une exception voyage

Si une méthode n'intercepte pas une exception, la méthode s'arrête et l'exception passe à la méthode qui l'a appelée. Cela continue en remontant la chaîne des appels jusqu'à un `catch` qui correspond. Si même `main` ne l'intercepte pas, le programme s'arrête et Java affiche la trace de la pile.

```java
public static void methode3() {
    int resultat = 10 / 0;          // l'exception part d'ici
}
public static void methode2() {
    methode3();                     // pas interceptée ici : methode2 s'arrête
}
public static void methode1() {
    methode2();                     // pas ici non plus
}
public static void main(String[] args) {
    try {
        methode1();
    } catch (ArithmeticException e) {
        System.out.println("Exception interceptée dans main.");
    }
}
```

```mermaid
flowchart LR
  m3["methode3<br/>10 / 0"] --> m2["methode2"] --> m1["methode1"] --> main["main<br/>catch"]
```
<p class="caption">L'exception remonte les appels jusqu'à un catch qui correspond.</p>

Une exception peut donc être levée dans une méthode et traitée dans une autre. C'est utile : la méthode qui trouve le problème ne sait souvent pas quoi en faire, mais celle qui l'appelle le sait.

### Déclencher une exception : throw

Tu peux déclencher une exception toi-même avec `throw`, suivi d'un **objet** exception. Fais-le quand tu détectes une situation invalide et que le traitement en cours ne peut pas continuer.

```java
static void verifierAge(int age) {
    if (age < 0) {
        throw new IllegalArgumentException("L'âge ne peut pas être négatif.");
    }
    System.out.println("Age valide.");
}
```

`verifierAge(-5)` n'affiche jamais « Age valide. » : `throw` arrête la méthode tout de suite, comme le ferait une erreur. Un appelant qui intercepte l'exception peut afficher `e.getMessage()`, qui est le texte passé au constructeur.

### Déclarer une exception : throws

Une méthode qui peut laisser sortir une exception **vérifiée** doit le dire dans son en-tête avec `throws`, après les paramètres :

```java
static void lireFichier() throws IOException {
    // une opération de lecture qui peut lever une IOException
}
```

Ensuite, chaque appelant doit à son tour intercepter cette exception ou la déclarer avec `throws`. S'il ne fait ni l'un ni l'autre, le code ne compile pas : `unreported exception IOException; must be caught or declared to be thrown`.

`throws` ne déclenche rien. C'est un avertissement sur l'étiquette de la méthode. Les deux mots côte à côte :

| `throw` | `throws` |
| --- | --- |
| déclenche une exception maintenant | déclare les exceptions que la méthode peut transmettre |
| écrit dans le corps d'une méthode | écrit dans l'en-tête d'une méthode |
| suivi d'un objet exception | suivi d'un ou plusieurs types d'exceptions |

<details><summary>Vérifie-toi : <code>verifierAge</code> ci-dessus a-t-elle besoin de <code>throws IllegalArgumentException</code> ?</summary>

Non. `IllegalArgumentException` est une `RuntimeException`, donc non vérifiée. Le compilateur ne demande aucune déclaration. Avec `throw new Exception("...")` à la place, la méthode aurait besoin de `throws Exception`, car `Exception` est vérifiée.

</details>

### Tes propres exceptions

Quand une erreur a un sens dans ton application, comme une note invalide ou un solde trop bas, donne-lui sa propre classe. Elle hérite de `Exception` (vérifiée) ou de `RuntimeException` (non vérifiée), et transmet son message au parent avec `super(...)`.

```java
public class NoteInvalideException extends Exception {
    public NoteInvalideException(String message) {
        super(message);
    }
    public NoteInvalideException() {
        super("Note invalide!");     // un message par défaut
    }
}
```

On l'utilise exactement comme une exception prédéfinie :

```java
static void verifierNote(double note) throws NoteInvalideException {
    if (note < 0 || note > 20) {
        throw new NoteInvalideException("La note doit être comprise entre 0 et 20.");
    }
    System.out.println("Note valide.");
}
```

Comme les exceptions sont des classes, elles peuvent former leur propre hiérarchie. Dans le TP 8, `NoteTropPetiteException` et `NoteTropGrandeException` héritent toutes deux de `NoteInvalideException`. Un `catch (NoteInvalideException e)` intercepte les trois, et les plus précises doivent venir d'abord.

### Exemple résolu : un compte bancaire (TP 8)

**Énoncé.** Exercice 3 du TP 8 : un `Compte` refuse un retrait qui n'est pas positif et un retrait plus grand que le solde. Le second cas utilise une exception vérifiée à nous. Ensuite, prévoir ce qu'affiche `main` et expliquer pourquoi chaque `throws` est nécessaire.

**Étape 1 : la classe d'exception.** Elle hérite de `Exception`, donc elle est vérifiée.

```java
public class SoldeInsuffisantException extends Exception {
    public SoldeInsuffisantException(String message) {
        super(message);
    }
}
```

**Étape 2 : le compte.** `retirer` lève deux genres d'exceptions. Le contrôle du montant utilise `IllegalArgumentException`, non vérifiée. Le contrôle du solde utilise la nôtre, vérifiée, donc `retirer` la déclare.

```java
public class Compte {
    private int solde;

    public Compte(int solde) {
        this.solde = solde;
    }

    public void retirer(int montant) throws SoldeInsuffisantException {
        if (montant <= 0) {
            throw new IllegalArgumentException("Montant invalide");
        }
        if (montant > solde) {
            throw new SoldeInsuffisantException("Solde insuffisant : " + solde);
        }
        solde -= montant;
        System.out.println("Nouveau solde : " + solde);
    }

    public void retirerPlusieurs(int[] montants) throws SoldeInsuffisantException {
        for (int m : montants) {
            retirer(m);
        }
    }
}
```

**Étape 3 : suivre `main`.**

```java
Compte c = new Compte(100);
try {
    c.retirerPlusieurs(new int[]{50, 80, -5});
} catch (SoldeInsuffisantException e) {
    System.out.println("Erreur : " + e.getMessage());
} catch (IllegalArgumentException e) {
    System.out.println("Erreur : " + e.getMessage());
}
```

- Retrait de 50 : le solde passe de 100 à 50. Affiche `Nouveau solde : 50`.
- Retrait de 80 : 80 dépasse 50, donc `retirer` lève `SoldeInsuffisantException`. Elle quitte `retirer`, puis `retirerPlusieurs` (la boucle s'arrête), et arrive dans `main`.
- Le premier `catch` correspond. Affiche `Erreur : Solde insuffisant : 50`.
- Le −5 n'est jamais traité, car la boucle s'est arrêtée à 80.

**Étape 4 : répondre aux questions.**

- `retirer` déclare `throws SoldeInsuffisantException` car elle lève une exception vérifiée qu'elle n'intercepte pas.
- `retirerPlusieurs` ne contient aucun `throw`, mais elle appelle `retirer` sans intercepter l'exception, donc l'exception peut la traverser. Elle doit la déclarer aussi.
- Sans ce `throws`, le code ne compile pas : `unreported exception SoldeInsuffisantException; must be caught or declared to be thrown`.
- `IllegalArgumentException` n'a besoin d'aucun `throws` : elle est non vérifiée.

**Vérifier le résultat.** Avec les montants `{50, -5, 80}`, la sortie est `Nouveau solde : 50` puis `Erreur : Montant invalide`. Cette fois, c'est l'exception non vérifiée qui arrête la boucle, et le second `catch` la traite.

### Erreurs fréquentes

- **Mettre `catch (Exception e)` avant un `catch` plus précis.** Le bloc précis ne peut jamais s'exécuter, et le compilateur le refuse.
- **Écrire un bloc `catch` vide.** L'erreur disparaît sans trace, et le bug devient très difficile à trouver. Affiche au moins un message.
- **Intercepter `Exception` partout.** Tu interceptes aussi les erreurs que tu n'attendais pas. Intercepte le type précis que tu sais traiter.
- **Croire que le reste du bloc `try` s'exécute après l'exception.** Il est sauté pour de bon.
- **Confondre `throw` et `throws`.** `throw` agit dans le corps ; `throws` déclare dans l'en-tête.
- **Oublier `throws` sur une méthode qui ne fait que transmettre une exception vérifiée.** Appeler une méthode qui lève compte, même sans `throw` de ta part.
- **Écrire `throw NoteInvalideException("...")`.** On lève un objet, donc il faut `new`.

### En une phrase

Mets le code risqué dans `try`, traite-le dans `catch` du plus précis au plus général, nettoie dans `finally`, déclenche avec `throw`, et déclare les exceptions vérifiées avec `throws`.

## Key points

- `Error` sert aux problèmes graves. `Exception` à ceux qu'on peut traiter.
- `try` / `catch` / `finally`. Le bloc `finally` s'exécute toujours.
- Mets les blocs `catch` précis avant les généraux.
- `throws` déclare, `throw` déclenche.
- Une exception non interceptée remonte la chaîne d'appels, puis arrête le programme.
- Définis ta propre exception en héritant de `Exception`.
- `RuntimeException` est une sous-classe de `Exception`. Ses sous-classes sont non vérifiées.
- Une exception vérifiée doit être interceptée ou déclarée avec `throws`, même par une méthode qui ne fait que la transmettre.
- Après une exception, le reste du bloc `try` est sauté.
- `getMessage()` donne le message ; `toString()` ajoute la classe ; `printStackTrace()` ajoute les appels.
- Une exception que tu crées hérite de `Exception` (vérifiée) ou de `RuntimeException` (non vérifiée).
- Ne laisse jamais un bloc `catch` vide.

## Cards

Q: À quoi sert `finally` ?
A: Il s'exécute après les blocs `try` et `catch`, qu'il y ait une exception ou non.

Q: Différence entre `throw` et `throws` ?
A: `throw` déclenche une exception. `throws` déclare qu'une méthode peut en transmettre une.

Q: Que devient le reste d'un bloc `try` après une exception ?
A: Il est sauté.

Q: Exception pour `1 / 0` avec des entiers ?
A: `ArithmeticException`.

Q: Exception pour `Integer.parseInt("ab")` ?
A: `NumberFormatException`.

Q: Comment définir une exception personnalisée ?
A: Crée une classe qui hérite de `Exception` et appelle `super(message)`.

Q: Ordre des blocs `catch` ?
A: Les types précis d'abord, les types généraux à la fin.

Q: Quelles méthodes affichent les détails d'une exception ?
A: `getMessage()`, `toString()` et `printStackTrace()`.

Q: Vérifiée ou non vérifiée : comment le savoir d'après la classe ?
A: Une sous-classe de `RuntimeException` est non vérifiée. Toute autre sous-classe de `Exception` est vérifiée.

Q: Qu'exige le compilateur pour une exception vérifiée ?
A: L'intercepter avec `try`/`catch`, ou la déclarer avec `throws` dans l'en-tête de la méthode.

Q: Cite deux exceptions non vérifiées et une vérifiée.
A: Non vérifiées : `ArithmeticException`, `NullPointerException`. Vérifiée : `IOException`.

Q: Pourquoi une méthode qui ne fait qu'appeler `retirer` doit-elle aussi déclarer `throws SoldeInsuffisantException` ?
A: L'exception vérifiée peut la traverser sans être interceptée, donc elle doit l'intercepter ou la déclarer.

Q: `getMessage()` ou `toString()` : quelle différence ?
A: `getMessage()` donne le message seul. `toString()` donne le nom de la classe, deux-points, puis le message.

Q: Ton exception ne doit pas être imposée aux appelants. De quoi hérite-t-elle ?
A: De `RuntimeException`, ce qui la rend non vérifiée.

Q: Où se placent `Error`, `Exception` et `RuntimeException` dans la hiérarchie ?
A: `Error` et `Exception` héritent de `Throwable`. `RuntimeException` hérite de `Exception`.

## Quiz

### Dans quel ordre écrire les blocs catch ?
- [ ] `Exception` puis `ArithmeticException`
- [x] `ArithmeticException` puis `Exception`
- [ ] L'ordre n'a pas d'importance
> Le premier bloc qui correspond l'emporte, donc le plus précis doit venir d'abord.

### Que fait `throws` dans l'en-tête d'une méthode ?
- [x] Il déclare une exception que la méthode peut transmettre
- [ ] Il déclenche une exception maintenant
- [ ] Il intercepte une exception
> `throw` la déclenche. `throws` la déclare seulement.

### `finally` s'exécute-t-il si le bloc `try` a réussi ?
- [x] Oui
- [ ] Non
- [ ] Seulement avec un catch
> `finally` s'exécute dans tous les cas.

### Que devient une exception que personne n'intercepte ?
- [ ] Elle est ignorée
- [x] La JVM l'affiche et le programme s'arrête
- [ ] Elle devient un avertissement
> La pile des appels est affichée et l'exécution se termine.

### Un `try` a `catch (Exception e)` en premier et `catch (ArithmeticException e)` en second. Que se passe-t-il ?
- [ ] Le second bloc s'exécute pour une division par zéro
- [x] Erreur de compilation
- [ ] Ça compile mais le second bloc est ignoré
> Le compilateur refuse un `catch` impossible à atteindre : « exception ArithmeticException has already been caught ».

### `IllegalArgumentException` est-elle vérifiée ?
- [ ] Oui, il faut la déclarer avec `throws`
- [x] Non, c'est une `RuntimeException`
- [ ] Seulement dans un constructeur
> Les sous-classes de `RuntimeException` sont non vérifiées.

### Une méthode appelle `lireFichier()`, qui déclare `throws IOException`, sans `try` ni `throws`. Que se passe-t-il ?
- [ ] Ça s'exécute, et l'exception est ignorée
- [x] Erreur de compilation
- [ ] L'exception est interceptée automatiquement
> `IOException` est vérifiée : « unreported exception IOException; must be caught or declared to be thrown ».

### `convertir(s)` a un `try` avec `finally` mais sans `catch`. Pour `s = "abc"`, le `finally` s'exécute-t-il ?
- [x] Oui, puis l'exception quitte la méthode
- [ ] Non, l'exception le saute
- [ ] Seulement si `main` intercepte l'exception
> `finally` s'exécute avant que l'exception continue vers l'appelant.

## Practice

1. Écris un code qui additionne un tableau de chaînes et saute les valeurs qui ne sont pas des nombres.
   <details><summary>Solution</summary>

   ```java
   int sum = 0;
   for (String s : tab) {
       try { sum += Integer.parseInt(s); }
       catch (NumberFormatException e) {
           System.out.println("Ignoré : " + s);
       }
   }
   ```

   Avec `{"12", "55", "ab", "63", "29"}`, il affiche `Ignoré : ab` et la somme vaut 159.

   </details>

2. Écris une méthode `divide(int a, int b)` qui lève ta propre exception quand `b` vaut 0.
   <details><summary>Solution</summary>

   ```java
   class DivException extends Exception {
       DivException() { super("Division par zéro"); }
   }
   static int divide(int a, int b) throws DivException {
       if (b == 0) throw new DivException();
       return a / b;
   }
   ```

   </details>

3. TP 8, exercice 1 : que se passe-t-il à l'exécution ? « Fin du programme » est-il affiché ?

   ```java
   int a = 10, b = 0;
   int[] tab = {10, 20, 30};
   String s = null;
   int r = a / b;
   System.out.println("r = " + r);
   System.out.println(tab[3]);
   System.out.println(s.length());
   System.out.println("Fin du programme");
   ```

   <details><summary>Solution</summary>

   La première exception est `ArithmeticException: / by zero`, sur `a / b`. Rien ne l'intercepte, donc le programme s'arrête là et affiche la trace de la pile. « Fin du programme » n'est pas affiché, et les deux problèmes suivants ne sont jamais atteints.

   Avec un `try`/`catch` autour de chaque ligne risquée, tu obtiens trois messages et la ligne de fin. Les trois exceptions sont `ArithmeticException`, `ArrayIndexOutOfBoundsException` (`Index 3 out of bounds for length 3`) et `NullPointerException`. Toutes les trois sont non vérifiées.

   </details>

4. TP 8, exercice 2 : donne la sortie de `traiter("25")`, `traiter("0")`, `traiter("abc")` et `traiter(null)`.

   ```java
   public static void traiter(String texte) {
       try {
           int n = Integer.parseInt(texte);
           int r = 100 / n;
           System.out.println("Résultat = " + r);
       } catch (NumberFormatException e) {
           System.out.println("Texte non entier : " + e.getMessage());
       } catch (ArithmeticException e) {
           System.out.println("Division par zéro");
       }
   }
   ```

   <details><summary>Solution</summary>

   - `traiter("25")` : `Résultat = 4`
   - `traiter("0")` : `Division par zéro`
   - `traiter("abc")` : `Texte non entier : For input string: "abc"`
   - `traiter(null)` : `Texte non entier : Cannot parse null string`

   `parseInt(null)` lève une `NumberFormatException`, pas une `NullPointerException`.

   </details>

5. TP 8, exercice 4 : prévois la sortie exacte.

   ```java
   static int convertir(String s) throws NoteInvalideException {
       try {
           int n = Integer.parseInt(s);
           if (n < 0) throw new NoteTropPetiteException(n);
           if (n > 20) throw new NoteTropGrandeException(n);
           return n;
       } finally {
           System.out.println("Fin de conversion de " + s);
       }
   }
   // dans main, pour chaque s de {"12", "abc", "25", "-3"} :
   try {
       System.out.println("Note = " + convertir(s));
   } catch (NumberFormatException e) {
       System.out.println("Format invalide : " + e.getMessage());
   } catch (NoteTropPetiteException e) {
       System.out.println("Trop petite : " + e.getMessage());
   } catch (NoteTropGrandeException e) {
       System.out.println("Trop grande : " + e.getMessage());
   } catch (NoteInvalideException e) {
       System.out.println("Note invalide : " + e.getMessage());
   }
   ```

   Les deux exceptions précises héritent de `NoteInvalideException`, et leurs constructeurs construisent les messages `"Note trop petite : " + n` et `"Note trop grande : " + n`.

   <details><summary>Solution</summary>

   ```
   Fin de conversion de 12
   Note = 12
   Fin de conversion de abc
   Format invalide : For input string: "abc"
   Fin de conversion de 25
   Trop grande : Note trop grande : 25
   Fin de conversion de -3
   Trop petite : Note trop petite : -3
   ```

   La ligne du `finally` vient toujours en premier, même pour `"abc"` et `"25"`, car elle s'exécute avant que l'exception quitte `convertir`. Les deux `catch` précis doivent venir avant `catch (NoteInvalideException e)`, sinon ce bloc général intercepterait tout et le code ne compilerait pas.

   </details>
