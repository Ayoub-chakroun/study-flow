---
id: php-sessions-database
title: Sessions, cookies et bases de données en PHP
lang: fr
---

## Learn

### HTTP oublie tout

HTTP est **sans état** : chaque requête et chaque réponse sont indépendantes, donc le serveur ne se souvient pas de qui tu es d'une page à l'autre. Pour construire des boutiques et des réseaux sociaux, il faut garder un état artificiel. Les sessions et les cookies font ça.

### Les sessions (côté serveur)

Une session stocke des données sur un utilisateur **sur le serveur**, disponibles sur chaque page jusqu'à la fermeture du navigateur. On l'utilise pour l'identifiant de l'utilisateur connecté ou un panier d'achat.

- `session_start()` doit être la toute première chose dans chaque fichier PHP, **avant tout HTML**. Il est obligatoire avant d'utiliser les sessions.
- `$_SESSION` est le tableau associatif superglobal qui contient les données.
- `session_destroy()` termine la session.

```php
<?php
session_start();
$_SESSION['user'] = "Ali";        // stocker
echo $_SESSION['user'];            // lire sur n'importe quelle page
session_destroy();                 // détruire
```

### Les cookies (côté client)

Un **cookie** est une donnée stockée dans le **navigateur**. Il peut survivre après la fermeture du navigateur. On l'utilise pour la langue préférée, le thème ou « se souvenir de moi ». Fonctions : `setcookie(name, value, expiry)` pour créer, `$_COOKIE['name']` pour lire, et `setcookie(name, "", time() - 3600)` pour supprimer.

| | Session | Cookie |
| --- | --- | --- |
| Stocké | sur le serveur | dans le navigateur |
| Sécurité | plus sûr | moins sûr |
| Durée | temporaire | configurable |
| Usage | authentification, données sensibles | préférences (langue, thème) |

### Bases de données avec PDO

PHP dialogue avec MySQL par **PDO** (recommandé) ou **MySQLi**. PDO est une interface moderne et orientée objet qui marche avec plusieurs bases de données (MySQL, PostgreSQL, SQLite), rend le code portable et accepte les **requêtes préparées**. MySQLi marche seulement avec MySQL.

La connexion demande l'hôte, le nom de la base, l'utilisateur et le mot de passe :

```php
try {
    $pdo = new PDO("mysql:host=localhost;dbname=ecole;charset=utf8", "root", "");
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Connection error: " . $e->getMessage());
}
```

Un bloc `try / catch` capture une erreur de connexion.

### CRUD

- **Create** (INSERT), **Read** (SELECT), **Update**, **Delete**.
- `exec()` exécute les requêtes d'action (INSERT, UPDATE, DELETE) et renvoie seulement le **nombre de lignes touchées**, jamais un jeu de résultats.
- `query()` exécute un SELECT et renvoie un jeu de résultats sous forme de PDOStatement.

### Les requêtes préparées (contre l'injection SQL)

Ne mets jamais de variables directement dans la chaîne de la requête. Envoie d'abord la **forme** de la requête et les données à part :

```php
$s = $pdo->prepare("INSERT INTO etudiant (nom, age) VALUES (:nom, :age)");
$s->execute([":nom" => $nom, ":age" => $age]);

$s = $pdo->prepare("SELECT * FROM etudiant WHERE id = :id");
$s->execute([":id" => $id]);
$row = $s->fetch(PDO::FETCH_ASSOC);
```

Un visiteur qui tape `1 OR 1=1` ne peut pas changer le sens du SQL, car c'est traité comme une donnée. C'est la protection la plus efficace contre l'**injection SQL**.

## Learn (beginner)

### Le ticket du vestiaire

HTTP est un serveur qui t'oublie à chaque fois que tu reviens. Une **session** est un ticket de vestiaire : le serveur garde ton manteau (les données) et ne te donne qu'un numéro de ticket. Un **cookie** est un mot que tu gardes dans ta propre poche.

### Pourquoi ne pas faire confiance à la poche

Tu peux modifier le mot dans ta poche, donc n'y garde jamais de secrets ni d'information « est admin ». Le vestiaire du serveur est plus sûr.

### Le formulaire troué

Si tu construis une requête SQL en collant ce que l'utilisateur a tapé, il peut ajouter son propre SQL. Les requêtes préparées sont comme un formulaire avec des cases fixes : tout ce qui est écrit dans une case reste du texte.

### Vérifie-toi

Où sont stockées les données de session ?

<details><summary>Réponse</summary>

Sur le serveur. Le navigateur ne garde qu'un identifiant de session.

</details>

### En une phrase

Les sessions et les cookies se souviennent de l'utilisateur entre les pages, et les requêtes préparées PDO permettent à PHP d'utiliser une base de données sans injection SQL.

## Key points

- HTTP est sans état. Les sessions (serveur) et les cookies (navigateur) ajoutent de la mémoire.
- `session_start()` en premier, avant tout HTML. Les données sont dans `$_SESSION`.
- PDO : multi-bases, sûr, requêtes préparées.
- `exec()` pour INSERT/UPDATE/DELETE (renvoie le nombre de lignes). `query()` pour SELECT.
- Les requêtes préparées arrêtent l'injection SQL. `try/catch` capture les erreurs de connexion.

## Cards

Q: Que veut dire sans état pour HTTP ?
A: Chaque requête est indépendante, donc le serveur ne se souvient pas des requêtes précédentes.

Q: Où sont stockées les données de session ?
A: Sur le serveur. Le navigateur ne garde qu'un identifiant de session.

Q: Où faut-il placer session_start() ?
A: Tout au début du fichier, avant toute sortie HTML.

Q: Session contre cookie ?
A: Une session est stockée sur le serveur, elle est plus sûre et temporaire. Un cookie est stocké dans le navigateur, moins sûr, et peut durer aussi longtemps que configuré.

Q: Que faut-il stocker dans un cookie ?
A: Des préférences comme la langue ou le thème, pas des données sensibles.

Q: Pourquoi utiliser PDO plutôt que MySQLi ?
A: Il marche avec beaucoup de bases de données, il est portable et il accepte les requêtes préparées. MySQLi est seulement pour MySQL.

Q: Quel bloc capture une erreur de connexion à la base de données ?
A: try / catch.

Q: exec() contre query() ?
A: exec() exécute INSERT, UPDATE ou DELETE et renvoie le nombre de lignes touchées. query() exécute un SELECT et renvoie un jeu de résultats.

Q: Pourquoi utiliser des requêtes préparées ?
A: Pour se protéger de l'injection SQL : la forme de la requête et les données sont envoyées séparément.

Q: Que fait session_destroy() ?
A: Il termine la session et efface ses données.

## Quiz

### Où faut-il appeler session_start() ?
- [ ] À la fin du script
- [ ] Juste avant ?>
- [x] Tout au début, avant tout HTML
> Il envoie des en-têtes, donc aucune sortie ne doit le précéder.

### Quelle méthode renvoie un nombre de lignes touchées ?
- [x] exec()
- [ ] query()
> exec sert pour les requêtes d'action.

### Les requêtes préparées protègent surtout contre...
- [ ] Le XSS
- [x] L'injection SQL
- [ ] Les requêtes lentes
> htmlspecialchars protège contre le XSS.

## Practice

1. Écris une vérification de connexion qui stocke l'utilisateur dans une session, et une deuxième page qui l'affiche ou redirige vers la connexion.
   <details><summary>Solution</summary>

   ```php
   // login.php
   session_start();
   if ($_POST['login'] === "ali" && $_POST['pwd'] === "1234") {
       $_SESSION['user'] = "ali";
       header("Location: home.php");
   }

   // home.php
   session_start();
   if (!isset($_SESSION['user'])) { header("Location: login.php"); exit; }
   echo "Welcome " . htmlspecialchars($_SESSION['user']);
   ```

   (Une vraie application comparerait un mot de passe haché venant de la base de données.)

   </details>

2. Réécris `$pdo->query("SELECT * FROM etudiant WHERE nom = '$nom'")` de façon sûre.
   <details><summary>Solution</summary>

   ```php
   $s = $pdo->prepare("SELECT * FROM etudiant WHERE nom = :nom");
   $s->execute([":nom" => $nom]);
   $rows = $s->fetchAll(PDO::FETCH_ASSOC);
   ```

   Avec l'original, `$nom = "x' OR '1'='1"` renverrait toutes les lignes.

   </details>
