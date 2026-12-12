---
id: php-basics-forms
title: Bases de PHP et formulaires
lang: fr
---

## Learn

### Ce qu'est PHP

**PHP (Hypertext Preprocessor)** est un langage **côté serveur** pour les sites web dynamiques. JavaScript s'exécute dans le navigateur, mais PHP s'exécute **sur le serveur**. Le serveur exécute le code et n'envoie au navigateur que du HTML simple. PHP génère du HTML de façon dynamique. Il est gratuit et libre, et il se couple facilement avec les bases de données.

Le navigateur ne peut pas lire un fichier `.php` depuis ton disque. Il te faut une pile serveur locale qui installe Apache, PHP et MySQL : **XAMPP** (Windows, Linux, Mac) ou **WAMP** (Windows seulement). Démarre Apache et MySQL, mets les fichiers dans le dossier `htdocs` et ouvre `http://localhost/monprojet/test.php`.

### Syntaxe

Tout le code PHP se trouve entre `<?php` et `?>`. Chaque instruction se termine par `;`. `echo` affiche du texte ou du HTML.

```php
<?php
$prenom = "Ali";
$age = 20;
echo "Bonjour " . $prenom . ", " . $age . " ans";   // . concatène
?>
```

- Les variables commencent par `$` et sont sensibles à la casse. Pas de déclaration de type (typage faible).
- Types : string, integer, float, boolean.
- Le point `.` est l'opérateur de concaténation (pas `+`).
- PHP peut être injecté n'importe où dans le HTML : dans le body, dans le head, dans un fichier externe avec `include`, dans des attributs HTML, ou pour générer une page entière.

### Structures de contrôle

`if / elseif / else`, `switch`, `while`, `do ... while`, `for` et `foreach` (pour les tableaux) ressemblent au C et au JavaScript.

`foreach` copie chaque valeur par défaut, donc modifier la variable de boucle ne modifie pas le tableau. Avec `&`, la variable devient un **alias** et on peut modifier le tableau :

```php
$n = [1, 2, 3];
foreach ($n as &$x) { $x *= 2; }
unset($x);          // casser la référence après la boucle
// $n vaut maintenant [2, 4, 6]
```

Si tu oublies `unset`, `$x` reste lié au dernier élément et une réutilisation plus tard peut le modifier par erreur.

### Les tableaux

- **Tableaux indexés :** indice numérique à partir de 0. `$tab = ["A", "B", "C"]; echo $tab[1];` affiche B.
- **Tableaux associatifs :** des clés personnalisées, comme les dictionnaires Python. `$e = ["nom" => "Ben Foulen", "classe" => "L2"];`.

Fonctions pratiques :

| Fonction | Rôle |
| --- | --- |
| `sort()`, `rsort()` | trie les valeurs par ordre croissant ou décroissant, modifie le tableau |
| `asort()`, `arsort()` | trie par valeur et garde le lien avec la clé |
| `ksort()`, `krsort()` | trie par clé |
| `array_keys()`, `array_values()` | toutes les clés, toutes les valeurs |
| `array_search("Vert", $v)` | la clé d'une valeur (1 dans `["Rouge","Vert"]`) |

### Les fonctions

```php
function carre($x) { return $x * $x; }
function salut($nom = "inconnu") { return "Salut $nom"; }   // valeur par défaut
```

**Portée :** une variable définie en dehors d'une fonction n'est **pas** visible à l'intérieur (contrairement à JavaScript). Passe-la en paramètre ou utilise `global`.

### GET et POST

Un formulaire envoie des données à un fichier PHP. PHP les reçoit dans les **superglobales** `$_GET` et `$_POST`.

| | GET | POST |
| --- | --- | --- |
| Où | dans l'URL : `traitement.php?nom=Ali` | dans le corps de la requête HTTP |
| Visible | oui | non |
| Taille | limitée (environ 2000 caractères) | pas de limite, fichiers possibles |
| Usage | recherche, tri, pagination (pas de modification de données) | inscription, connexion, ajout d'un article |

```php
if (isset($_POST['login']) && !empty($_POST['login'])) {
    echo "Hello " . htmlspecialchars($_POST['login']);
}
```

- `isset()` vérifie que la donnée a été envoyée et évite les avertissements « Undefined index ». `empty()` vérifie qu'elle n'est pas vide.
- `htmlspecialchars()` transforme `<` et `>` en `&lt;` et `&gt;`, ce qui neutralise les balises HTML tapées par un utilisateur malveillant et protège contre les attaques **XSS**.

## Learn (beginner)

### Le serveur du restaurant

Quand tu ouvres une page PHP, le navigateur est le client et le serveur web est la cuisine. La cuisine prépare (exécute PHP) et le serveur ne t'apporte que le plat fini (du HTML). Tu ne vois jamais la recette, et c'est pour ça que les mots de passe dans le code PHP restent cachés.

### Le signe dollar

Chaque variable porte un chapeau `$` : `$age = 20;`. Pour coller des textes, utilise un point, pas un plus : `"Bonjour " . $nom`.

### Carte postale ou lettre fermée

GET est une carte postale : tout le monde peut la lire en chemin (l'URL). POST est une lettre fermée. Utilise la lettre fermée pour les mots de passe.

### Lave-toi toujours les mains

N'affiche jamais ce qu'un visiteur a tapé sans `htmlspecialchars()`. Sinon un visiteur pourrait écrire un script à la place d'un nom et attaquer les autres visiteurs.

### Vérifie-toi

Quels outils donnent un serveur PHP local ?

<details><summary>Réponse</summary>

XAMPP (toutes les plateformes) ou WAMP (Windows). Ils regroupent Apache, PHP et MySQL.

</details>

### En une phrase

PHP s'exécute sur le serveur, construit du HTML à partir de variables, de tableaux et de formulaires, et doit nettoyer tout ce que l'utilisateur envoie.

## Key points

- PHP est côté serveur. Le navigateur reçoit du HTML simple.
- Les variables commencent par `$`. L'opérateur de concaténation est `.`.
- `foreach` par valeur copie, par référence (`&`) modifie. Utilise `unset` ensuite.
- Les variables extérieures à une fonction ne sont pas visibles dedans.
- GET : URL, visible, limité. POST : corps, pour les mots de passe et les fichiers.
- `isset()`, `empty()`, `htmlspecialchars()` (XSS).

## Cards

Q: Où s'exécute le code PHP ?
A: Sur le serveur. Le navigateur ne reçoit que du HTML.

Q: Quels outils donnent un serveur PHP local ?
A: XAMPP (toutes les plateformes) ou WAMP (Windows). Ils regroupent Apache, PHP et MySQL.

Q: Par quoi commencent les variables PHP ?
A: Par un signe dollar `$`. Elles sont sensibles à la casse et n'ont pas de type déclaré.

Q: Quel est l'opérateur de concaténation en PHP ?
A: Le point `.`.

Q: Que fait foreach avec & ?
A: Il fait de la variable de boucle un alias de l'élément du tableau, donc la modifier modifie le tableau. Utilise unset() après la boucle.

Q: Tableau indexé contre tableau associatif ?
A: L'indexé utilise des positions numériques à partir de 0. L'associatif utilise des clés personnalisées comme des chaînes.

Q: sort() contre asort() ?
A: sort() réordonne les valeurs et perd les clés. asort() trie par valeur et garde le lien entre clé et valeur.

Q: Les variables extérieures sont-elles visibles dans une fonction PHP ?
A: Non. Passe-les en paramètres ou utilise global.

Q: GET contre POST ?
A: GET envoie les données dans l'URL (visible, taille limitée, pour les recherches). POST les envoie dans le corps (invisible, pas de limite de taille, pour les mots de passe et l'envoi de fichiers).

Q: Que fait isset() ?
A: Il vérifie qu'une variable ou un champ de formulaire existe (a été envoyé), pour éviter les erreurs d'indice non défini.

Q: Contre quoi protège htmlspecialchars() ?
A: Les attaques XSS. Il transforme les caractères spéciaux HTML en entités.

## Quiz

### Quelle ligne déclare correctement une variable PHP ?
- [ ] var $nom = "Foulen";
- [x] $nom = "Foulen";
- [ ] string $nom = "Foulen";
> Aucun mot-clé ni type n'est nécessaire. (`$_nom` est aussi valide.)

### Avec `$tab = ["A", "B", "C"];` laquelle affiche « B » ?
- [ ] echo $tab[0];
- [x] echo $tab[1];
- [ ] echo $tab["B"];
> Les indices commencent à 0.

### Quelle méthode doit transporter un mot de passe ?
- [ ] GET
- [x] POST
> GET le met dans l'URL.

### htmlspecialchars() sert à...
- [ ] Chiffrer les mots de passe
- [x] Neutraliser les balises HTML et empêcher le XSS
- [ ] Se connecter à une base de données
> Il convertit < et > en entités.

## Practice

1. Écris un script qui déclare a et b et affiche leur somme et leur produit.
   <details><summary>Solution</summary>

   ```php
   <?php
   $a = 3; $b = 4;
   echo "Sum: " . ($a + $b) . "<br>";
   echo "Product: " . ($a * $b);
   ?>
   ```

   Affiche « Sum: 7 » et « Product: 12 ».

   </details>

2. Écris une page de calculatrice simple : deux nombres et une opération (+, -, *, /) dans un formulaire, et un script PHP qui affiche le résultat.
   <details><summary>Solution</summary>

   ```php
   <form method="post">
     <input type="number" name="a"> <input type="number" name="b">
     <select name="op"><option>+</option><option>-</option><option>*</option><option>/</option></select>
     <input type="submit" value="Compute">
   </form>
   <?php
   if (isset($_POST['a'], $_POST['b'], $_POST['op'])) {
       $a = (float)$_POST['a']; $b = (float)$_POST['b'];
       switch ($_POST['op']) {
           case '+': $r = $a + $b; break;
           case '-': $r = $a - $b; break;
           case '*': $r = $a * $b; break;
           case '/': $r = $b != 0 ? $a / $b : "division by zero"; break;
       }
       echo "Result: " . htmlspecialchars($r);
   }
   ?>
   ```

   </details>
