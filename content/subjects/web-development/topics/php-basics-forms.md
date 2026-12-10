---
id: php-basics-forms
title: PHP basics and forms
lang: en
minutes: 30
tags: [php, server-side, arrays, functions, get-post]
---

## Learn

### What PHP is

**PHP (Hypertext Preprocessor)** is a **server-side** language for dynamic websites. JavaScript runs in the browser, but PHP runs **on the server**. The server runs the code and sends only plain HTML to the browser. PHP generates HTML dynamically. It is free and open source, and it couples easily with databases.

The browser cannot read a `.php` file from your disk. You need a local server stack that installs Apache, PHP and MySQL: **XAMPP** (Windows, Linux, Mac) or **WAMP** (Windows only). Start Apache and MySQL, put the files in the `htdocs` folder and open `http://localhost/monprojet/test.php`.

### Syntax

All PHP code sits between `<?php` and `?>`. Each statement ends with `;`. `echo` prints text or HTML.

```php
<?php
$prenom = "Ali";
$age = 20;
echo "Bonjour " . $prenom . ", " . $age . " ans";   // . concatenates
?>
```

- Variables start with `$` and are case sensitive. No type declaration (weak typing).
- Types: string, integer, float, boolean.
- The dot `.` is the concatenation operator (not `+`).
- PHP can be injected inside HTML anywhere: in the body, in the head, in an external file with `include`, in HTML attributes, or generating a whole page.

### Control structures

`if / elseif / else`, `switch`, `while`, `do ... while`, `for` and `foreach` (for arrays) look like C and JavaScript.

`foreach` copies each value by default, so changing the loop variable does not change the array. With `&` the variable becomes an **alias** and you can modify the array:

```php
$n = [1, 2, 3];
foreach ($n as &$x) { $x *= 2; }
unset($x);          // break the reference after the loop
// $n is now [2, 4, 6]
```

If you forget `unset`, `$x` stays linked to the last element and a later reuse can change it by mistake.

### Arrays

- **Indexed arrays:** numeric index from 0. `$tab = ["A", "B", "C"]; echo $tab[1];` prints B.
- **Associative arrays:** custom keys, like Python dictionaries. `$e = ["nom" => "Ben Foulen", "classe" => "L2"];`.

Handy functions:

| Function | Role |
| --- | --- |
| `sort()`, `rsort()` | sort values ascending or descending, modifies the array |
| `asort()`, `arsort()` | sort by value and keep the key link |
| `ksort()`, `krsort()` | sort by key |
| `array_keys()`, `array_values()` | all keys, all values |
| `array_search("Vert", $v)` | the key of a value (1 in `["Rouge","Vert"]`) |

### Functions

```php
function carre($x) { return $x * $x; }
function salut($nom = "inconnu") { return "Salut $nom"; }   // default value
```

**Scope:** a variable defined outside a function is **not** visible inside it (unlike JavaScript). Pass it as a parameter or use `global`.

### GET and POST

A form sends data to a PHP file. PHP receives it in the **superglobals** `$_GET` and `$_POST`.

| | GET | POST |
| --- | --- | --- |
| Where | in the URL: `traitement.php?nom=Ali` | in the body of the HTTP request |
| Visible | yes | no |
| Size | limited (about 2000 characters) | no limit, files possible |
| Use | search, sort, pagination (no change of data) | register, login, add an article |

```php
if (isset($_POST['login']) && !empty($_POST['login'])) {
    echo "Hello " . htmlspecialchars($_POST['login']);
}
```

- `isset()` checks that the data was sent and avoids "Undefined index" notices. `empty()` checks that it is not empty.
- `htmlspecialchars()` turns `<` and `>` into `&lt;` and `&gt;`, which neutralises HTML tags typed by a malicious user and protects against **XSS** attacks.

## Learn (beginner)

### The waiter

When you open a PHP page, the browser is the customer and the server is the kitchen. The kitchen cooks (runs PHP) and the waiter brings you only the finished dish (HTML). You never see the recipe, and that is why passwords in PHP code stay hidden.

### The dollar sign

Every variable wears a `$` hat: `$age = 20;`. To glue texts together use a dot, not a plus: `"Bonjour " . $nom`.

### Postcard or sealed letter

GET is a postcard: everybody can read it on the way (the URL). POST is a sealed letter. Use the sealed one for passwords.

### Always wash your hands

Never print what a visitor typed without `htmlspecialchars()`. Otherwise a visitor could write a script instead of a name and attack other visitors.

### Check yourself

Which tools give a local PHP server?

<details><summary>Answer</summary>

XAMPP (all platforms) or WAMP (Windows). They bundle Apache, PHP and MySQL.

</details>

### In one sentence

PHP runs on the server, builds HTML from variables, arrays and forms, and must clean everything the user sends.

## Key points

- PHP is server side. The browser gets plain HTML.
- Variables start with `$`. The concatenation operator is `.`.
- `foreach` by value copies, by reference (`&`) modifies. Use `unset` afterwards.
- Variables outside a function are not visible inside.
- GET: URL, visible, limited. POST: body, for passwords and files.
- `isset()`, `empty()`, `htmlspecialchars()` (XSS).

## Cards

Q: Where does PHP code run?
A: On the server. The browser only receives HTML.

Q: Which tools give a local PHP server?
A: XAMPP (all platforms) or WAMP (Windows). They bundle Apache, PHP and MySQL.

Q: How do PHP variables start?
A: With a dollar sign `$`. They are case sensitive and have no declared type.

Q: What is the concatenation operator in PHP?
A: The dot `.`.

Q: What does foreach with & do?
A: It makes the loop variable an alias of the array element, so modifying it modifies the array. Use unset() after the loop.

Q: Indexed versus associative array?
A: Indexed uses numeric positions from 0. Associative uses custom keys such as strings.

Q: sort() versus asort()?
A: sort() reorders the values and loses the keys. asort() sorts by value and keeps the key to value link.

Q: Are outside variables visible inside a PHP function?
A: No. Pass them as parameters or use global.

Q: GET versus POST?
A: GET sends data in the URL (visible, limited in size, for searches). POST sends it in the body (invisible, no size limit, for passwords and file upload).

Q: What does isset() do?
A: It checks that a variable or form field exists (was sent), to avoid undefined index errors.

Q: What does htmlspecialchars() protect against?
A: XSS attacks. It turns HTML special characters into entities.

## Quiz

### Which line correctly declares a PHP variable?
- [ ] var $nom = "Foulen";
- [x] $nom = "Foulen";
- [ ] string $nom = "Foulen";
> No keyword and no type are needed. (`$_nom` is also valid.)

### With `$tab = ["A", "B", "C"];` which prints "B"?
- [ ] echo $tab[0];
- [x] echo $tab[1];
- [ ] echo $tab["B"];
> Indexes start at 0.

### Which method should carry a password?
- [ ] GET
- [x] POST
> GET puts it in the URL.

### htmlspecialchars() is used to...
- [ ] Encrypt passwords
- [x] Neutralise HTML tags and prevent XSS
- [ ] Connect to a database
> It converts < and > into entities.

## Practice

1. Write a script that declares a and b and prints their sum and product.
   <details><summary>Solution</summary>

   ```php
   <?php
   $a = 3; $b = 4;
   echo "Sum: " . ($a + $b) . "<br>";
   echo "Product: " . ($a * $b);
   ?>
   ```

   Prints "Sum: 7" and "Product: 12".

   </details>

2. Write a simple calculator page: two numbers and an operation (+, -, *, /) in a form, and a PHP script that shows the result.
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
