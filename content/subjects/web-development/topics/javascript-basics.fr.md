---
id: javascript-basics
title: Les bases de JavaScript
lang: fr
---

## Learn

### Ce qu'est JavaScript

JavaScript est un langage de script orienté objet et interprété. Il vit dans les pages HTML et les rend **dynamiques** et interactives. Le code s'exécute **côté client**, dans le navigateur, donc le temps de réponse est court. Avec du HTML seul, une page est statique.

### Quatre façons de l'ajouter

1. Dans le `<head>`, à l'intérieur de `<script>`.
2. Dans le `<body>`, à l'intérieur de `<script>`.
3. Dans un fichier externe `.js` avec `<script src="file.js"></script>`, dans le head (exécution différée) ou dans le body (exécution directe).
4. Dans un attribut d'événement d'un élément : `onclick`, `onsubmit`, `onreset`, ...

### Entrée et sortie

- `alert(msg)` : un message avec un bouton OK.
- `confirm(msg)` : OK et Annuler, renvoie true ou false.
- `prompt(msg, default)` : demande au visiteur de taper une valeur.
- `console.log(x)` : écrit dans la console (F12). Il est invisible pour les visiteurs, montre les erreurs avec leur ligne, et ne bloque pas la page comme `alert`.

On peut aussi exécuter un fichier sans navigateur avec **Node.js** : `node file.js`.

### Variables et portée

- `var` : ancienne syntaxe, la portée est la **fonction** (une `var` déclarée dans un bloc reste visible après lui).
- `let` : moderne, la valeur peut changer, la portée est le **bloc** `{ }`.
- `const` : ne peut pas être réaffectée après la première valeur, portée de bloc.

```js
{ var x = 1; }  console.log(x);   // 1
{ let y = 1; }  console.log(y);   // ReferenceError: y is not defined
```

Échanger deux variables sans variable temporaire : `[a, b] = [b, a];`.

### Types et typeof

Number, String, Boolean, Object, Array. `typeof` renvoie le nom du type :

| Expression | typeof |
| --- | --- |
| `5`, `5.2` | number |
| `"bonjour"`, `'c'` | string |
| `true` | boolean |
| une variable déclarée mais vide | undefined |
| `{nom: "Ali"}`, `[1,2,3]`, `new Date()`, `null` | object |
| `Date`, une fonction | function |

`new String("hi")` est un objet, un simple `"hi"` est une chaîne.

### Opérateurs

`+ - * / % **` (`**` est la puissance, `2**3` vaut 8). Raccourcis : `i++`, `i--`, `i += 2`, `i *= 3`.

Le `+` additionne deux nombres, mais **concatène** dès qu'un opérande est une chaîne. L'évaluation va de gauche à droite.

```js
var x = 1, y = 3, z = '8', m;
console.log(x + y);      // 4
console.log(x + z);      // "18"
console.log(x + y + z);  // "48"   (d'abord 1+3, puis 4 + '8')
console.log(x + m);      // NaN    (m vaut undefined)
```

Le `+` unaire convertit en nombre : `+"3"` vaut 3 et `+true` vaut 1. Le `-` unaire donne l'opposé : `-"-3"` vaut 3 et `-true` vaut -1. `eval("2 + 5 * 3")` donne 17, mais il exécute n'importe quel code contenu dans la chaîne, donc à utiliser avec prudence.

### Comparaison

`==` compare les valeurs (`5 == "5"` est vrai). `===` compare la valeur **et le type** (`5 === "5"` est faux). Les autres : `!=`, `!==`, `<`, `>`, `<=`, `>=`. Logique : `&&` et, `||` ou, `!` non.

### Les chaînes

`length`, `toUpperCase()`, `toLowerCase()`, `trim()`, `substr(i, j)`, `indexOf(sub)` (-1 si absente), `charAt(i)` ou `str[i]`. Appeler une méthode sur une variable undefined lève une **TypeError**.

### Structures de contrôle

```js
if (age >= 18) { ... } else if (age > 12) { ... } else { ... }

switch (message) {
  case "bonjour": alert("salut"); break;
  default: alert("quoi ?");
}

message == "bonjour" ? alert("salut") : alert("quoi ?");   // ternaire
```

`switch` marche avec des nombres, des caractères et des chaînes, et `break` termine chaque cas. Boucles : `for` (nombre de tours connu), `while` (teste d'abord), `do...while` (s'exécute au moins une fois).

### Les fonctions

```js
function somme(a, b) { return a + b; }       // classique
const somme2 = function (a, b) { return a + b; };   // anonyme, stockée dans une variable
const somme3 = (a, b) => a + b;              // fonction fléchée
```

Les fonctions fléchées se passent de `function`, des accolades et de `return` pour les corps courts. Il existe aussi `new Function("a", "b", "return a + b")`, où tout est une chaîne. Une telle fonction ne voit pas les variables locales de l'endroit où elle a été créée : elle s'exécute dans le contexte **global**.

## Learn (beginner)

### Une page qui réagit

HTML est une affiche imprimée. JavaScript fait réagir l'affiche : un bouton qui affiche un message, un formulaire qui se vérifie tout seul, un compteur qui monte.

### Des boîtes avec des étiquettes

Une variable est une boîte étiquetée. `let age = 20;` crée une boîte appelée age qui contient 20. `const` est une boîte collée fermée. Préfère `let` et `const`, et évite `var` car sa portée surprend.

### Le piège du plus

Vois `+` comme un aimant : avec deux nombres il additionne, mais dès qu'il y a un texte, il colle tout ensemble comme du texte. `1 + "8"` vaut `"18"`, pas 9.

### Double ou triple égal

`==` demande « ont-ils l'air égaux ? ». `===` demande « sont-ils égaux et du même type ? ». Utilise `===` pour éviter les surprises.

### Vérifie-toi

Cite les quatre façons d'inclure du JavaScript dans du HTML.

<details><summary>Réponse</summary>

Dans `<head>`, dans `<body>`, dans un fichier externe `.js` avec `<script src>`, et dans un attribut d'événement comme `onclick`.

</details>

### En une phrase

JavaScript s'exécute dans le navigateur, stocke des valeurs dans des variables `let` et `const`, prend des décisions avec `if` et des boucles, et regroupe le code dans des fonctions.

## Key points

- Côté client, interprété, rend les pages dynamiques.
- `var` : portée de fonction. `let` et `const` : portée de bloc.
- `+` concatène dès qu'une chaîne est en jeu. `undefined + 1` vaut NaN.
- `==` compare les valeurs, `===` compare les valeurs et les types.
- `typeof null` vaut object. Le `typeof` d'un tableau vaut object.
- `console.log` est pour le développeur, `alert` bloque l'utilisateur.

## Cards

Q: Où s'exécute JavaScript ?
A: Côté client, dans le navigateur.

Q: Cite les quatre façons d'inclure du JavaScript dans du HTML.
A: Dans `<head>`, dans `<body>`, dans un fichier externe `.js` avec `<script src>`, et dans un attribut d'événement comme `onclick`.

Q: Que font alert, confirm et prompt ?
A: alert affiche un message, confirm demande OK ou Annuler, prompt demande au visiteur de taper une valeur.

Q: Pourquoi utiliser console.log plutôt qu'alert ?
A: Il ne bloque pas l'utilisateur, montre des erreurs précises et est invisible pour les visiteurs.

Q: var contre let contre const ?
A: var a une portée de fonction, let a une portée de bloc et peut changer, const a une portée de bloc et ne peut pas être réaffectée.

Q: Que donne `1 + "8"` ?
A: `"18"`, car le + concatène quand une chaîne est en jeu.

Q: Que donne `1 + undefined` ?
A: NaN.

Q: == contre === ?
A: == compare seulement les valeurs (5 == "5" est vrai). === compare la valeur et le type (5 === "5" est faux).

Q: Que vaut typeof null ?
A: "object".

Q: Comment échanger a et b sans variable temporaire ?
A: `[a, b] = [b, a];`.

Q: Que fait le + unaire ?
A: Il convertit une valeur en nombre : `+"3"` vaut 3 et `+true` vaut 1.

Q: Pourquoi eval est-il dangereux ?
A: Il exécute n'importe quel code JavaScript contenu dans la chaîne.

Q: Qu'ont de particulier les fonctions créées avec new Function ?
A: Elles ne peuvent pas accéder aux variables locales de l'endroit où elles ont été créées. Elles s'exécutent dans le contexte global.

## Quiz

### Que vaut `1 + 3 + "8"` ?
- [ ] "138"
- [x] "48"
- [ ] 12
> D'abord 1 + 3 = 4, puis 4 + "8" donne le texte "48".

### Quelle déclaration est limitée à son bloc ?
- [ ] var
- [x] let
- [ ] aucune
> `const` a aussi une portée de bloc.

### Que renvoie `5 === "5"` ?
- [ ] true
- [x] false
> Même valeur, type différent.

### Que renvoie `typeof [1,2,3]` ?
- [ ] array
- [x] object
- [ ] list
> Les tableaux sont des objets en JavaScript.

## Practice

1. Écris un script qui demande le nom et l'âge du visiteur et les affiche dans une seule boîte de dialogue, séparés par une virgule.
   <details><summary>Solution</summary>

   ```js
   const nom = prompt("Your name?");
   const age = prompt("Your age?");
   alert(nom + ", " + age);
   ```

   </details>

2. Demande deux entiers et affiche leur somme.
   <details><summary>Solution</summary>

   `prompt` renvoie du texte, donc il faut convertir avant d'additionner. Sans la conversion, `"2" + "3"` donnerait `"23"`.

   ```js
   const a = parseInt(prompt("First integer"));
   const b = parseInt(prompt("Second integer"));
   alert(a + b);
   ```

   (Le plus unaire, `+prompt(...)`, marche aussi.)

   </details>

3. Prédis l'affichage : `var x=1, u="bonjour", v="3bonjour"; console.log(x+u); console.log(u+v);`
   <details><summary>Solution</summary>

   `x + u` vaut `"1bonjour"` et `u + v` vaut `"bonjour3bonjour"`. Ce sont deux concaténations.

   </details>
