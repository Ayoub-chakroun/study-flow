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

<figure class="fig">
<svg viewBox="0 0 340 533" role="img" aria-label="La famille des exceptions Java">
<rect class="f-box" x="0.5" y="2" width="339" height="40.75" rx="9"/>
<text class="f-c f-b f-l" x="14" y="27.6">Throwable</text>
<rect class="f-box" x="22.5" y="50.75" width="317" height="62" rx="9"/>
<text class="f-c f-b f-l" x="36" y="76.4">Error</text>
<text class="f-xs f-l" x="36" y="98.2">grave, un programme ne la traite pas</text>
<path class="f-conn" d="M12,42.75 V81.75 H22.5"/>
<rect class="f-p" x="22.5" y="120.75" width="317" height="62" rx="9"/>
<text class="f-c f-b f-l" x="36" y="146.4">Exception</text>
<text class="f-xs f-l" x="36" y="168.2">vérifiée</text>
<path class="f-conn" d="M12,42.75 V151.75 H22.5"/>
<rect class="f-p" x="44.5" y="190.75" width="295" height="62" rx="9"/>
<text class="f-c f-l" x="58" y="216.4">IOException</text>
<text class="f-xs f-l" x="58" y="238.2">vérifiée</text>
<path class="f-conn" d="M34,182.75 V221.75 H44.5"/>
<rect class="f-g" x="44.5" y="260.75" width="295" height="62" rx="9"/>
<text class="f-c f-b f-l" x="58" y="286.4">RuntimeException</text>
<text class="f-xs f-l" x="58" y="308.2">non vérifiée</text>
<path class="f-conn" d="M34,182.75 V291.75 H44.5"/>
<rect class="f-g" x="66.5" y="330.75" width="273" height="40.75" rx="9"/>
<text class="f-c f-l" x="80" y="356.4">ArithmeticException</text>
<path class="f-conn" d="M56,322.75 V351.125 H66.5"/>
<rect class="f-g" x="66.5" y="379.5" width="273" height="40.75" rx="9"/>
<text class="f-c f-l" x="80" y="405.1">NullPointerException</text>
<path class="f-conn" d="M56,322.75 V399.875 H66.5"/>
<rect class="f-g" x="66.5" y="428.25" width="273" height="40.75" rx="9"/>
<text class="f-c f-l" x="80" y="453.9">NumberFormatException</text>
<path class="f-conn" d="M56,322.75 V448.625 H66.5"/>
<rect class="f-p" x="2" y="487" width="22" height="16" rx="4"/>
<text class="f-xs f-l" x="32" y="499.6">vérifiée : catch ou throws obligatoire</text>
<rect class="f-g" x="2" y="513" width="22" height="16" rx="4"/>
<text class="f-xs f-l" x="32" y="525.5">non vérifiée : le compilateur ne dit rien</text>
</svg>
</figure>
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

<figure class="fig">
<svg viewBox="0 0 340 324" role="img" aria-label="Une exception remonte les appels">
<rect class="f-g" x="30" y="2" width="220" height="65" rx="10"/>
<text class="f-c f-b" x="140" y="28.6">main</text>
<text class="f-xs" x="140" y="51.4">contient le catch</text>
<rect class="f-box" x="30" y="101" width="220" height="42.75" rx="10"/>
<text class="f-c f-b" x="140" y="127.6">methode1</text>
<rect class="f-box" x="30" y="177.75" width="220" height="42.75" rx="10"/>
<text class="f-c f-b" x="140" y="204.4">methode2</text>
<rect class="f-r" x="30" y="254.5" width="220" height="65" rx="10"/>
<text class="f-c f-b" x="140" y="281.1">methode3</text>
<text class="f-xs" x="140" y="303.9">10 / 0 lance ici</text>
<path class="f-line" d="M100,69 L100.0,92.0"/>
<polygon class="f-head" points="100.0,100.0 94.0,89.0 106.0,89.0"/>
<path class="f-line" d="M100,145.75 L100.0,168.8"/>
<polygon class="f-head" points="100.0,176.8 94.0,165.8 106.0,165.8"/>
<path class="f-line" d="M100,222.5 L100.0,245.5"/>
<polygon class="f-head" points="100.0,253.5 94.0,242.5 106.0,242.5"/>
<text class="f-xs f-e" x="88" y="88.5">appelle</text>
<path class="f-line-r" d="M180,252.5 L180.0,229.5"/>
<polygon class="f-head-r" points="180.0,221.5 186.0,232.5 174.0,232.5"/>
<path class="f-line-r" d="M180,175.75 L180.0,152.8"/>
<polygon class="f-head-r" points="180.0,144.8 186.0,155.8 174.0,155.8"/>
<path class="f-line-r" d="M180,99 L180.0,76.0"/>
<polygon class="f-head-r" points="180.0,68.0 186.0,79.0 174.0,79.0"/>
<text class="f-xs f-bad f-l" x="192" y="242.1">ArithmeticException</text>
<text class="f-s f-b f-l" x="258" y="39.4">attrapée</text>
</svg>
</figure>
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

## Learn (beginner)

Cette version part de zéro. Les questions d'examen sur les exceptions sont presque toujours « prévois la sortie exacte » ou « est-ce que ça compile ? ». Les deux suivent quelques règles fixes. Chaque étape donne une règle, un petit exemple et la sortie exacte, pour que tu suives le code ligne par ligne au crayon.

### Ce que tu sauras faire

À la fin de cette leçon, tu sauras :

1. lire le message de plantage de Java et trouver la ligne qui a échoué ;
2. attraper une exception avec `try` et `catch`, et mettre plusieurs blocs `catch` dans le bon ordre ;
3. dire exactement quelles lignes s'exécutent quand une exception arrive, `finally` compris ;
4. distinguer les exceptions vérifiées et non vérifiées, et dire quand `throws` est obligatoire ;
5. lever une exception avec `throw`, et écrire ta propre classe d'exception ;
6. prévoir la sortie d'un programme du style du TP 8.

### Étape 1 : une erreur qui arrive pendant l'exécution

Certaines fautes arrêtent le **compilateur** : un `;` oublié, un mauvais type. Le programme ne démarre jamais.

D'autres problèmes n'apparaissent **que pendant l'exécution** :

- diviser un entier par zéro ;
- lire `tab[3]` dans un tableau de 3 cases ;
- appeler une méthode sur `null`.

Java décrit chacun de ces problèmes avec un objet appelé une **exception**. Si personne ne s'en occupe, le programme s'arrête tout de suite. Ce programme vient du TP 8, exercice 1 :

```java
public class Exercice1 {
    public static void main(String[] args) {
        int a = 10, b = 0;
        int[] tab = {10, 20, 30};
        String s = null;
        int r = a / b;
        System.out.println("r = " + r);
        System.out.println(tab[3]);
        System.out.println(s.length());
        System.out.println("Fin du programme");
    }
}
```

Il n'affiche que le message de plantage :

```text
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Exercice1.main(Exercice1.java:6)
```

Lis-le en trois parties :

| Partie | Sens |
| --- | --- |
| `java.lang.ArithmeticException` | le **type** de problème |
| `/ by zero` | le **message** : ce qui n'a pas marché |
| `Exercice1.java:6` | la **ligne** où c'est arrivé |

Le programme s'est arrêté à la ligne 6. Les lignes `tab[3]` et `s.length()` ne se sont jamais exécutées, et « Fin du programme » n'a jamais été affiché.

<details><summary>Essaie : si on corrige la ligne 6 pour que b vaille 2, quelle exception vient ensuite ?</summary>

`r = 5` est affiché, puis `tab[3]` lève une `ArrayIndexOutOfBoundsException` : le tableau n'a que les cases 0, 1 et 2. Le programme s'arrête là.

</details>

### Étape 2 : try et catch, un filet de sécurité

Mets les lignes risquées dans un bloc `try`. En dessous, un bloc `catch` dit quoi faire si une exception donnée arrive.

```java
System.out.println("A");
try {
    System.out.println("B");
    int z = 5 / 0;
    System.out.println("C");
} catch (ArithmeticException e) {
    System.out.println("D");
}
System.out.println("F");
```

La sortie est :

```text
A
B
D
F
```

Suis-le ligne par ligne :

1. `A` est affiché. Il est hors du `try`, donc il s'exécute normalement.
2. Dans le `try`, `B` est affiché.
3. `5 / 0` lève une `ArithmeticException`.
4. Le reste du `try` est **sauté pour de bon**. `C` n'est jamais affiché.
5. Java saute au `catch` dont le type correspond, et affiche `D`.
6. Le programme continue après tout le `try`/`catch`, et affiche `F`.

S'il n'y a pas d'exception, le bloc `catch` est simplement ignoré.

<details><summary>Essaie : même code, mais avec 5 / 1 au lieu de 5 / 0. Qu'est-ce qui s'affiche ?</summary>

`A`, `B`, `C`, `F`. Pas d'exception, donc le `catch` est sauté.

</details>

### Étape 3 : plusieurs catch, et leur ordre

Un `try` peut avoir plusieurs blocs `catch`, un par genre de problème. Voici le TP 8, exercice 2 :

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

`Integer.parseInt` transforme un texte en entier. Il lève `NumberFormatException` quand le texte n'est pas un nombre.

| Appel | Ce qui se passe | Sortie |
| --- | --- | --- |
| `traiter("25")` | 100 / 25 = 4, pas d'exception | `Résultat = 4` |
| `traiter("0")` | la conversion marche, la division lève | `Division par zéro` |
| `traiter("abc")` | la conversion lève, la division ne s'exécute jamais | `Texte non entier : For input string: "abc"` |
| `traiter(null)` | la conversion lève | `Texte non entier : Cannot parse null string` |

Le message exact pour `null` dépend de la version de Java. Les anciennes versions affichent `null`.

**La règle de l'ordre.** Java essaie les blocs `catch` de haut en bas et exécute le **premier qui correspond**. Un `catch (Exception e)` correspond à toutes les exceptions. S'il vient en premier, les blocs en dessous ne peuvent jamais s'exécuter, et le compilateur refuse le code :

```java
try {
    // ...
} catch (Exception e) {
    System.out.println("Erreur générale");
} catch (ArithmeticException e) {      // error: already caught above
    System.out.println("Division par zéro");
}
```

Le compilateur dit `exception ArithmeticException has already been caught`. La solution : **les types précis d'abord, les types généraux à la fin.**

<details><summary>Essaie : pourquoi l'ordre catch (ArithmeticException) puis catch (Exception) est-il correct ?</summary>

Une division par zéro correspond au premier bloc et s'arrête là. Toute autre exception ne lui correspond pas, tombe dans le second bloc, et y est attrapée. Chaque bloc peut s'exécuter pour une exception.

</details>

### Étape 4 : finally, le bloc qui s'exécute toujours

Un bloc `finally` vient après les blocs `catch`. Il s'exécute **à chaque fois** : avec ou sans exception. Il sert à faire le ménage, par exemple fermer un fichier.

```java
System.out.println("A");
try {
    System.out.println("B");
    int z = 5 / 0;
    System.out.println("C");
} catch (ArithmeticException e) {
    System.out.println("D");
} finally {
    System.out.println("E");
}
System.out.println("F");
```

La sortie est `A`, `B`, `D`, `E`, `F`. Le bloc `finally` s'exécute après le `catch`.

Deux cas surprennent les étudiants :

| Cas | Ce qui se passe |
| --- | --- |
| le `try` contient un `return` | `finally` s'exécute juste avant que la méthode rende vraiment la main |
| aucun `catch` ne correspond | `finally` s'exécute, puis l'exception sort de la méthode |

<details><summary>Essaie : avec 5 / 1 au lieu de 5 / 0, qu'affiche le code ci-dessus ?</summary>

`A`, `B`, `C`, `E`, `F`. Pas d'exception, donc pas de `D`. Mais `finally` s'exécute quand même, donc `E` est affiché.

</details>

### Étape 5 : la famille des exceptions, vérifiées ou non

Les exceptions sont des classes, rangées dans un arbre de famille :

<figure class="fig">
<svg viewBox="0 0 340 533" role="img" aria-label="La famille des exceptions Java">
<rect class="f-box" x="0.5" y="2" width="339" height="40.75" rx="9"/>
<text class="f-c f-b f-l" x="14" y="27.6">Throwable</text>
<rect class="f-box" x="22.5" y="50.75" width="317" height="62" rx="9"/>
<text class="f-c f-b f-l" x="36" y="76.4">Error</text>
<text class="f-xs f-l" x="36" y="98.2">grave, un programme ne la traite pas</text>
<path class="f-conn" d="M12,42.75 V81.75 H22.5"/>
<rect class="f-p" x="22.5" y="120.75" width="317" height="62" rx="9"/>
<text class="f-c f-b f-l" x="36" y="146.4">Exception</text>
<text class="f-xs f-l" x="36" y="168.2">vérifiée</text>
<path class="f-conn" d="M12,42.75 V151.75 H22.5"/>
<rect class="f-p" x="44.5" y="190.75" width="295" height="62" rx="9"/>
<text class="f-c f-l" x="58" y="216.4">IOException</text>
<text class="f-xs f-l" x="58" y="238.2">vérifiée</text>
<path class="f-conn" d="M34,182.75 V221.75 H44.5"/>
<rect class="f-g" x="44.5" y="260.75" width="295" height="62" rx="9"/>
<text class="f-c f-b f-l" x="58" y="286.4">RuntimeException</text>
<text class="f-xs f-l" x="58" y="308.2">non vérifiée</text>
<path class="f-conn" d="M34,182.75 V291.75 H44.5"/>
<rect class="f-g" x="66.5" y="330.75" width="273" height="40.75" rx="9"/>
<text class="f-c f-l" x="80" y="356.4">ArithmeticException</text>
<path class="f-conn" d="M56,322.75 V351.125 H66.5"/>
<rect class="f-g" x="66.5" y="379.5" width="273" height="40.75" rx="9"/>
<text class="f-c f-l" x="80" y="405.1">NullPointerException</text>
<path class="f-conn" d="M56,322.75 V399.875 H66.5"/>
<rect class="f-g" x="66.5" y="428.25" width="273" height="40.75" rx="9"/>
<text class="f-c f-l" x="80" y="453.9">NumberFormatException</text>
<path class="f-conn" d="M56,322.75 V448.625 H66.5"/>
<rect class="f-p" x="2" y="487" width="22" height="16" rx="4"/>
<text class="f-xs f-l" x="32" y="499.6">vérifiée : catch ou throws obligatoire</text>
<rect class="f-g" x="2" y="513" width="22" height="16" rx="4"/>
<text class="f-xs f-l" x="32" y="525.5">non vérifiée : le compilateur ne dit rien</text>
</svg>
</figure>

<p class="caption">RuntimeException est sous Exception. Tout ce qui est sous RuntimeException est non vérifié.</p>

| Branche | Sens |
| --- | --- |
| `Error` | des problèmes graves de Java lui-même, comme plus de mémoire ; les programmes ne les gèrent pas |
| `Exception` | des problèmes qu'un programme peut prévoir et gérer |
| `RuntimeException` | surtout des erreurs de programmation |

Java range les exceptions en deux groupes :

| Groupe | Lesquelles | Ce que le compilateur impose |
| --- | --- | --- |
| **non vérifiées** | `RuntimeException` et tout ce qui est en dessous | rien |
| **vérifiées** | les autres enfants d'`Exception`, comme `IOException` | l'attraper, **ou** la déclarer avec `throws` |

Celles que tu rencontreras le plus :

| Exception | Quand | Vérifiée ? |
| --- | --- | --- |
| `ArithmeticException` | entier divisé par zéro | non |
| `ArrayIndexOutOfBoundsException` | `tab[3]` dans un tableau de 3 | non |
| `NullPointerException` | une méthode appelée sur `null` | non |
| `NumberFormatException` | `Integer.parseInt("abc")` | non |
| `ClassCastException` | un cast vers la mauvaise classe | non |
| `IOException` | un problème de lecture ou d'écriture de fichier | oui |

<details><summary>Essaie : dans le TP 8, exercice 1, les trois exceptions sont-elles vérifiées ou non ?</summary>

Les trois sont non vérifiées : `ArithmeticException`, `ArrayIndexOutOfBoundsException` et `NullPointerException` sont toutes sous `RuntimeException`. C'est pourquoi le programme compilait sans aucun `try`.

</details>

### Étape 6 : ce que dit l'objet exception

Dans `catch (ArithmeticException e)`, le `e` est l'objet exception. Pose-lui des questions :

```java
try {
    int x = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println(e.getMessage());
    System.out.println(e);
}
```

La sortie est :

```text
/ by zero
java.lang.ArithmeticException: / by zero
```

| Méthode | Donne |
| --- | --- |
| `e.getMessage()` | le message seul |
| `e.toString()`, ou juste `e` dans `println` | le nom de la classe, puis le message |
| `e.printStackTrace()` | la classe, le message, et chaque ligne de la chaîne d'appels |

`printStackTrace()` est celle à utiliser quand tu cherches un bug.

<details><summary>Essaie : Integer.parseInt("abc") est attrapé dans e. Que donne e.getMessage() ?</summary>

`For input string: "abc"`.

</details>

### Étape 7 : comment une exception remonte de méthode en méthode

Si une méthode n'attrape pas une exception, cette méthode **s'arrête**, et l'exception remonte à la méthode qui l'a appelée. Elle continue de remonter jusqu'à trouver un `catch` qui correspond. Si même `main` ne l'attrape pas, le programme s'arrête avec le message de plantage.

```java
public static void methode3() {
    int resultat = 10 / 0;          // starts here
}
public static void methode2() {
    methode3();                     // not caught: methode2 stops
}
public static void methode1() {
    methode2();                     // not caught: methode1 stops
}
public static void main(String[] args) {
    try {
        methode1();
    } catch (ArithmeticException e) {
        System.out.println("Exception interceptée dans main.");
    }
}
```

<figure class="fig">
<svg viewBox="0 0 340 324" role="img" aria-label="Une exception remonte les appels">
<rect class="f-g" x="30" y="2" width="220" height="65" rx="10"/>
<text class="f-c f-b" x="140" y="28.6">main</text>
<text class="f-xs" x="140" y="51.4">contient le catch</text>
<rect class="f-box" x="30" y="101" width="220" height="42.75" rx="10"/>
<text class="f-c f-b" x="140" y="127.6">methode1</text>
<rect class="f-box" x="30" y="177.75" width="220" height="42.75" rx="10"/>
<text class="f-c f-b" x="140" y="204.4">methode2</text>
<rect class="f-r" x="30" y="254.5" width="220" height="65" rx="10"/>
<text class="f-c f-b" x="140" y="281.1">methode3</text>
<text class="f-xs" x="140" y="303.9">10 / 0 lance ici</text>
<path class="f-line" d="M100,69 L100.0,92.0"/>
<polygon class="f-head" points="100.0,100.0 94.0,89.0 106.0,89.0"/>
<path class="f-line" d="M100,145.75 L100.0,168.8"/>
<polygon class="f-head" points="100.0,176.8 94.0,165.8 106.0,165.8"/>
<path class="f-line" d="M100,222.5 L100.0,245.5"/>
<polygon class="f-head" points="100.0,253.5 94.0,242.5 106.0,242.5"/>
<text class="f-xs f-e" x="88" y="88.5">appelle</text>
<path class="f-line-r" d="M180,252.5 L180.0,229.5"/>
<polygon class="f-head-r" points="180.0,221.5 186.0,232.5 174.0,232.5"/>
<path class="f-line-r" d="M180,175.75 L180.0,152.8"/>
<polygon class="f-head-r" points="180.0,144.8 186.0,155.8 174.0,155.8"/>
<path class="f-line-r" d="M180,99 L180.0,76.0"/>
<polygon class="f-head-r" points="180.0,68.0 186.0,79.0 174.0,79.0"/>
<text class="f-xs f-bad f-l" x="192" y="242.1">ArithmeticException</text>
<text class="f-s f-b f-l" x="258" y="39.4">attrapée</text>
</svg>
</figure>

<p class="caption">L'exception remonte les appels jusqu'à ce qu'un catch corresponde.</p>

La sortie est `Exception interceptée dans main.` Imagine une balle lâchée dans un escalier d'appels, qui remonte marche par marche jusqu'à ce que quelqu'un l'attrape.

<details><summary>Essaie : si methode2 affichait « fin 2 » après l'appel à methode3(), « fin 2 » apparaîtrait-il ?</summary>

Non. L'exception arrête `methode2` à l'appel de `methode3()`. Les lignes qui suivent dans `methode2` sont sautées, comme le reste d'un `try`.

</details>

### Étape 8 : throw, lever une exception soi-même

Tu peux lever une exception toi-même quand tu vois une situation absurde. Écris `throw`, puis un **nouvel** objet exception :

```java
static void verifierAge(int age) {
    if (age < 0) {
        throw new IllegalArgumentException("L'âge ne peut pas être négatif.");
    }
    System.out.println("Age valide.");
}
```

| Appel | Sortie |
| --- | --- |
| `verifierAge(20)` | `Age valide.` |
| `verifierAge(-5)` | rien de cette méthode : `throw` l'arrête tout de suite |

Le texte donné au constructeur devient le message. Un appelant qui attrape l'exception le récupère avec `e.getMessage()`.

<details><summary>Essaie : qu'est-ce qui ne va pas dans throw IllegalArgumentException("Age"); ?</summary>

Le `new` manque. `throw` a besoin d'un objet, et les objets se créent avec `new`.

</details>

### Étape 9 : throws, l'avertissement sur l'étiquette

Une méthode qui peut laisser sortir une exception **vérifiée** doit le dire dans son en-tête, avec `throws` :

```java
static void lireFichier() throws IOException {
    // reading that may fail
}
```

Alors **chaque appelant** doit faire l'une de deux choses : l'attraper, ou la déclarer avec `throws` lui aussi. Sinon le code ne compile pas :

```java
static void f() {
    lireFichier();   // error: unreported exception IOException; must be caught or declared to be thrown
}
```

`throws` ne lève rien par lui-même. C'est une étiquette d'avertissement : « attention, ceci peut échouer ».

Les deux mots se ressemblent, donc les examens les adorent :

| `throw` | `throws` |
| --- | --- |
| lève une exception **maintenant** | **prévient** que la méthode peut en laisser sortir une |
| dans le **corps** d'une méthode | dans l'**en-tête** d'une méthode |
| suivi d'un objet : `throw new X(...)` | suivi d'un ou plusieurs types : `throws X, Y` |

Les exceptions non vérifiées n'ont jamais besoin de `throws`. `verifierAge` ci-dessus n'en a pas besoin, car `IllegalArgumentException` est une `RuntimeException`.

<details><summary>Essaie : une méthode appelle lireFichier() dans try { } catch (IOException e) { }. A-t-elle besoin de throws IOException ?</summary>

Non. Elle attrape l'exception elle-même, donc rien ne sort. `throws` n'est nécessaire que quand l'exception peut quitter la méthode.

</details>

### Étape 10 : ta propre classe d'exception

Quand une erreur a un sens dans ton programme, comme une note invalide, donne-lui sa propre classe. Fais-la hériter d'`Exception` (vérifiée) ou de `RuntimeException` (non vérifiée). Passe le message au parent avec `super(...)`.

```java
public class NoteInvalideException extends Exception {
    public NoteInvalideException(String message) {
        super(message);
    }
}
```

C'est tout. On l'utilise comme une exception de Java :

```java
static void verifierNote(double note) throws NoteInvalideException {
    if (note < 0 || note > 20) {
        throw new NoteInvalideException("La note doit être comprise entre 0 et 20.");
    }
    System.out.println("Note valide.");
}
```

`throws NoteInvalideException` est nécessaire car la classe hérite d'`Exception`, donc elle est vérifiée.

Les exceptions peuvent avoir leurs propres enfants. Le TP 8 en ajoute deux :

```java
public class NoteTropPetiteException extends NoteInvalideException {
    public NoteTropPetiteException(int n) {
        super("Note trop petite : " + n);
    }
}

public class NoteTropGrandeException extends NoteInvalideException {
    public NoteTropGrandeException(int n) {
        super("Note trop grande : " + n);
    }
}
```

Un `catch (NoteInvalideException e)` attrape les trois. Donc les deux enfants doivent être attrapés **avant** leur parent.

<details><summary>Essaie : si NoteInvalideException héritait de RuntimeException, verifierNote aurait-elle encore besoin de throws ?</summary>

Non. Elle serait non vérifiée, et le compilateur ne demande rien pour les exceptions non vérifiées.

</details>

### Méthode pour l'examen : prévoir la sortie exacte

Suis le code au crayon avec ces règles :

1. Exécute les lignes normalement jusqu'à ce qu'une ligne lève une exception.
2. Saute le **reste** de ce bloc `try` (ou de la méthode, s'il n'y a pas de `try`).
3. Regarde les blocs `catch` de haut en bas. Exécute le premier dont le type est la classe de l'exception **ou un de ses parents**.
4. Exécute `finally`, s'il existe, quoi qu'il arrive.
5. Continue après tout le `try`/`catch`/`finally`.
6. Si aucun `catch` ne correspond, exécute `finally`, puis remonte à la méthode appelante et reprends la règle 2 là-bas.
7. Si l'exception sort de `main`, le programme s'arrête. Écris la ligne de plantage comme dernière sortie.

### Méthode pour l'examen : est-ce que ça compile ?

1. Une exception **vérifiée** est-elle levée, ou une méthode avec `throws` appelée ? Alors elle doit être attrapée là, ou la méthode doit la déclarer avec `throws`.
2. Un `catch` général est-il au-dessus d'un plus précis dans le même `try` ? Erreur de compilation.
3. Est-ce `throw X(...)` sans `new` ? Erreur de compilation.

### Exercice type examen, résolu lentement

**Énoncé (TP 8, exercice 4).** Avec les trois exceptions de notes ci-dessus, prévois la sortie exacte de ce programme.

```java
public class Exercice4 {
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

    public static void main(String[] args) {
        String[] notes = {"12", "abc", "25", "-3"};
        for (String s : notes) {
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
        }
    }
}
```

La boucle tourne quatre fois. Prends chaque valeur à son tour.

**Tour 1 : s = "12".**

1. `parseInt("12")` donne 12. Ni sous 0, ni au-dessus de 20.
2. `return 12` va se faire, mais `finally` s'exécute d'abord : `Fin de conversion de 12`.
3. De retour dans `main`, `convertir` a rendu 12 : `Note = 12`.

**Tour 2 : s = "abc".**

1. `parseInt("abc")` lève `NumberFormatException`. Le reste du `try` est sauté.
2. `convertir` n'a pas de `catch`, mais elle a un `finally` : `Fin de conversion de abc`.
3. L'exception remonte dans `main`. « Note = » n'est jamais affiché, car `convertir` n'a rendu aucune valeur.
4. Le premier `catch` correspond : `Format invalide : For input string: "abc"`.

**Tour 3 : s = "25".**

1. 25 est au-dessus de 20, donc `throw new NoteTropGrandeException(25)`. Son message est `Note trop grande : 25`.
2. `finally` : `Fin de conversion de 25`.
3. Dans `main`, les blocs `catch` sont essayés dans l'ordre. `NumberFormatException` : non. `NoteTropPetiteException` : non. `NoteTropGrandeException` : oui.
4. Sortie : `Trop grande : Note trop grande : 25`.

**Tour 4 : s = "-3".**

1. −3 est sous 0, donc `throw new NoteTropPetiteException(-3)`.
2. `finally` : `Fin de conversion de -3`.
3. Le deuxième `catch` correspond : `Trop petite : Note trop petite : -3`.

**La sortie complète :**

```text
Fin de conversion de 12
Note = 12
Fin de conversion de abc
Format invalide : For input string: "abc"
Fin de conversion de 25
Trop grande : Note trop grande : 25
Fin de conversion de -3
Trop petite : Note trop petite : -3
```

**Les questions du TP.**

- Le `finally` s'exécute-t-il pour « abc » et pour « 25 » ? Oui, les deux fois. Il s'exécute avec ou sans exception.
- Pourquoi les deux `catch` enfants viennent-ils avant `catch (NoteInvalideException e)` ? Parce que le bloc parent correspond aussi à ses enfants. Placé en premier, il les attraperait toutes, les blocs enfants ne pourraient jamais s'exécuter, et le compilateur refuserait le code.
- Pourquoi `convertir` déclare-t-elle `throws NoteInvalideException` ? Elle lève des exceptions vérifiées et ne les attrape pas. Un seul `throws` avec le type parent couvre les deux enfants.

### À retenir

- Une exception saute le reste de son `try` pour de bon. Java n'y revient jamais.
- Le premier `catch` qui correspond, de haut en bas, s'exécute. Types précis d'abord, `Exception` à la fin.
- `finally` s'exécute toujours, avec ou sans exception.
- Non vérifiée veut dire `RuntimeException` et en dessous : le compilateur ne demande rien.
- Les exceptions vérifiées doivent être attrapées ou déclarées avec `throws`, même par une méthode qui ne fait que les laisser passer.
- `throw new X("message")` lève maintenant. `throws X` dans l'en-tête prévient.
- Une exception non attrapée remonte à l'appelant, marche par marche, jusqu'à ce qu'un `catch` corresponde.
- Ta propre exception : `class MonException extends Exception { ... super(message); }`.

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
