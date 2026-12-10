---
id: php-sessions-database
title: PHP sessions, cookies and databases
lang: en
minutes: 25
tags: [php, session, cookie, pdo, sql-injection]
---

## Learn

### HTTP forgets everything

HTTP is **stateless**: each request and response is independent, so the server does not remember who you are from one page to the next. To build shops and social networks we need to keep an artificial state. Sessions and cookies do that.

### Sessions (server side)

A session stores data about one user **on the server**, available on every page until the browser is closed. Use it for the logged-in user id or a shopping cart.

- `session_start()` must be the very first thing in each PHP file, **before any HTML**. It is mandatory before using sessions.
- `$_SESSION` is the superglobal associative array that holds the data.
- `session_destroy()` ends the session.

```php
<?php
session_start();
$_SESSION['user'] = "Ali";        // store
echo $_SESSION['user'];            // read on any page
session_destroy();                 // destroy
```

### Cookies (client side)

A **cookie** is data stored in the **browser**. It can survive after the browser is closed. Use it for the preferred language, theme or "remember me". Functions: `setcookie(name, value, expiry)` to create, `$_COOKIE['name']` to read, and `setcookie(name, "", time() - 3600)` to delete.

| | Session | Cookie |
| --- | --- | --- |
| Stored | server | browser |
| Security | more secure | less secure |
| Duration | temporary | configurable |
| Use | authentication, sensitive data | preferences (language, theme) |

### Databases with PDO

PHP talks to MySQL with **PDO** (recommended) or **MySQLi**. PDO is a modern, object-oriented interface that works with several databases (MySQL, PostgreSQL, SQLite), makes code portable and supports **prepared statements**. MySQLi works with MySQL only.

Connection needs the host, the database name, the user and the password:

```php
try {
    $pdo = new PDO("mysql:host=localhost;dbname=ecole;charset=utf8", "root", "");
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Connection error: " . $e->getMessage());
}
```

A `try / catch` block captures a connection error.

### CRUD

- **Create** (INSERT), **Read** (SELECT), **Update**, **Delete**.
- `exec()` runs action queries (INSERT, UPDATE, DELETE) and returns only the **number of affected rows**, never a result set.
- `query()` runs a SELECT and returns a result set as a PDOStatement.

### Prepared statements (against SQL injection)

Never put variables directly in the query string. Send the **shape** of the query first and the data separately:

```php
$s = $pdo->prepare("INSERT INTO etudiant (nom, age) VALUES (:nom, :age)");
$s->execute([":nom" => $nom, ":age" => $age]);

$s = $pdo->prepare("SELECT * FROM etudiant WHERE id = :id");
$s->execute([":id" => $id]);
$row = $s->fetch(PDO::FETCH_ASSOC);
```

A visitor who types `1 OR 1=1` cannot change the meaning of the SQL, because it is treated as data. This is the most effective protection against **SQL injection**.

## Learn (beginner)

### The cloakroom ticket

HTTP is a waiter who forgets you every time you come back. A **session** is a cloakroom ticket: the server keeps your coat (data) and gives you only a ticket number. A **cookie** is a note you carry in your own pocket.

### Why not trust the pocket

You can edit the note in your pocket, so never keep secrets or "is admin" there. The server's cloakroom is safer.

### The form with a hole

If you build a SQL query by gluing in what the user typed, they can add their own SQL. Prepared statements are like a form with fixed boxes: whatever is written in a box stays text.

### Check yourself

Where is session data stored?

<details><summary>Answer</summary>

On the server. The browser only keeps a session identifier.

</details>

### In one sentence

Sessions and cookies remember the user between pages, and PDO prepared statements let PHP use a database without SQL injection.

## Key points

- HTTP is stateless. Sessions (server) and cookies (browser) add memory.
- `session_start()` first, before any HTML. Data in `$_SESSION`.
- PDO: multi-database, secure, prepared statements.
- `exec()` for INSERT/UPDATE/DELETE (returns row count). `query()` for SELECT.
- Prepared statements stop SQL injection. `try/catch` catches connection errors.

## Cards

Q: What does stateless mean for HTTP?
A: Each request is independent, so the server does not remember previous requests.

Q: Where is session data stored?
A: On the server. The browser only keeps a session identifier.

Q: Where must session_start() be placed?
A: At the very beginning of the file, before any HTML output.

Q: Session versus cookie?
A: A session is stored on the server, is more secure and temporary. A cookie is stored in the browser, less secure and can last as long as configured.

Q: What should be stored in a cookie?
A: Preferences such as language or theme, not sensitive data.

Q: Why use PDO instead of MySQLi?
A: It works with many databases, is portable and supports prepared statements. MySQLi is MySQL only.

Q: Which block captures a database connection error?
A: try / catch.

Q: exec() versus query()?
A: exec() runs INSERT, UPDATE or DELETE and returns the number of rows affected. query() runs a SELECT and returns a result set.

Q: Why use prepared statements?
A: To protect against SQL injection: the query shape and the data are sent separately.

Q: What does session_destroy() do?
A: It ends the session and discards its data.

## Quiz

### Where must session_start() be called?
- [ ] At the end of the script
- [ ] Just before ?>
- [x] At the very beginning, before any HTML
> It sends headers, so no output may come before it.

### Which method returns a number of affected rows?
- [x] exec()
- [ ] query()
> exec is for action queries.

### Prepared statements mainly protect against...
- [ ] XSS
- [x] SQL injection
- [ ] Slow queries
> htmlspecialchars protects against XSS.

## Practice

1. Write a login check that stores the user in a session and a second page that shows it or redirects to login.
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

   (A real app would compare a hashed password from the database.)

   </details>

2. Rewrite `$pdo->query("SELECT * FROM etudiant WHERE nom = '$nom'")` safely.
   <details><summary>Solution</summary>

   ```php
   $s = $pdo->prepare("SELECT * FROM etudiant WHERE nom = :nom");
   $s->execute([":nom" => $nom]);
   $rows = $s->fetchAll(PDO::FETCH_ASSOC);
   ```

   With the original, `$nom = "x' OR '1'='1"` would return every row.

   </details>
