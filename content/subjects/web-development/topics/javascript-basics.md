---
id: javascript-basics
title: JavaScript basics
lang: en
minutes: 30
tags: [javascript, variables, types, control, functions]
---

## Learn

### What JavaScript is

JavaScript is an object-oriented, interpreted scripting language. It lives in HTML pages and makes them **dynamic** and interactive. The code runs **client side**, in the browser, so the response time is short. With plain HTML a page is static.

### Four ways to add it

1. In the `<head>`, inside `<script>`.
2. In the `<body>`, inside `<script>`.
3. In an external `.js` file with `<script src="file.js"></script>`, in the head (deferred execution) or in the body (direct execution).
4. In an event attribute of an element: `onclick`, `onsubmit`, `onreset`, ...

### Input and output

- `alert(msg)`: a message with an OK button.
- `confirm(msg)`: OK and Cancel, returns true or false.
- `prompt(msg, default)`: asks the visitor to type a value.
- `console.log(x)`: prints to the console (F12). It is invisible to visitors, shows errors with their line, and does not block the page like `alert`.

You can also run a file without a browser using **Node.js**: `node file.js`.

### Variables and scope

- `var`: old syntax, scope is the **function** (a `var` declared in a block is still visible after it).
- `let`: modern, value can change, scope is the **block** `{ }`.
- `const`: cannot be reassigned after the first value, block scope.

```js
{ var x = 1; }  console.log(x);   // 1
{ let y = 1; }  console.log(y);   // ReferenceError: y is not defined
```

Swap two variables without a temporary one: `[a, b] = [b, a];`.

### Types and typeof

Number, String, Boolean, Object, Array. `typeof` returns the type name:

| Expression | typeof |
| --- | --- |
| `5`, `5.2` | number |
| `"bonjour"`, `'c'` | string |
| `true` | boolean |
| a declared but empty variable | undefined |
| `{nom: "Ali"}`, `[1,2,3]`, `new Date()`, `null` | object |
| `Date`, a function | function |

`new String("hi")` is an object, a plain `"hi"` is a string.

### Operators

`+ - * / % **` (`**` is power, `2**3` is 8). Shortcuts: `i++`, `i--`, `i += 2`, `i *= 3`.

The `+` adds two numbers, but **concatenates** as soon as one operand is a string. Evaluation goes from left to right.

```js
var x = 1, y = 3, z = '8', m;
console.log(x + y);      // 4
console.log(x + z);      // "18"
console.log(x + y + z);  // "48"   (1+3 first, then 4 + '8')
console.log(x + m);      // NaN    (m is undefined)
```

The unary `+` converts to a number: `+"3"` is 3 and `+true` is 1. The unary `-` negates: `-"-3"` is 3 and `-true` is -1. `eval("2 + 5 * 3")` gives 17, but it runs any code in the string, so use it with care.

### Comparison

`==` compares values (`5 == "5"` is true). `===` compares value **and type** (`5 === "5"` is false). Others: `!=`, `!==`, `<`, `>`, `<=`, `>=`. Logic: `&&` and, `||` or, `!` not.

### Strings

`length`, `toUpperCase()`, `toLowerCase()`, `trim()`, `substr(i, j)`, `indexOf(sub)` (-1 if absent), `charAt(i)` or `str[i]`. Calling a method on an undefined variable raises a **TypeError**.

### Control structures

```js
if (age >= 18) { ... } else if (age > 12) { ... } else { ... }

switch (message) {
  case "bonjour": alert("salut"); break;
  default: alert("quoi ?");
}

message == "bonjour" ? alert("salut") : alert("quoi ?");   // ternary
```

`switch` works with numbers, characters and strings, and `break` ends each case. Loops: `for` (known number of turns), `while` (test first), `do...while` (runs at least once).

### Functions

```js
function somme(a, b) { return a + b; }       // classic
const somme2 = function (a, b) { return a + b; };   // anonymous, stored in a variable
const somme3 = (a, b) => a + b;              // arrow function
```

Arrow functions drop `function`, the braces and `return` for short bodies. There is also `new Function("a", "b", "return a + b")`, where everything is a string. Such a function cannot see the local variables of the place where it was created: it runs in the **global** context.

## Learn (beginner)

### A page that reacts

HTML is a printed poster. JavaScript makes the poster react: a button that shows a message, a form that checks itself, a counter that goes up.

### Boxes with labels

A variable is a labelled box. `let age = 20;` creates a box called age holding 20. `const` is a box that is glued shut. Prefer `let` and `const`, and avoid `var` because its scope surprises people.

### The plus trap

Think of `+` as a magnet: with two numbers it adds, but once a text is around, it sticks everything together as text. `1 + "8"` is `"18"`, not 9.

### Double or triple equals

`==` asks "do they look equal?". `===` asks "are they equal and the same type?". Use `===` to avoid surprises.

### Check yourself

Name the four ways to include JavaScript in HTML.

<details><summary>Answer</summary>

In `<head>`, in `<body>`, in an external `.js` file with `<script src>`, and in an event attribute such as `onclick`.

</details>

### In one sentence

JavaScript runs in the browser, stores values in `let` and `const` variables, takes decisions with `if` and loops, and packages code into functions.

## Key points

- Client side, interpreted, makes pages dynamic.
- `var` function scope. `let` and `const` block scope.
- `+` concatenates as soon as a string is involved. `undefined + 1` is NaN.
- `==` compares values, `===` compares values and types.
- `typeof null` is object. `typeof` of an array is object.
- `console.log` is for the developer, `alert` blocks the user.

## Cards

Q: Where does JavaScript run?
A: On the client side, in the browser.

Q: Name the four ways to include JavaScript in HTML.
A: In `<head>`, in `<body>`, in an external `.js` file with `<script src>`, and in an event attribute such as `onclick`.

Q: What do alert, confirm and prompt do?
A: alert shows a message, confirm asks OK or Cancel, prompt asks the visitor to type a value.

Q: Why use console.log instead of alert?
A: It does not block the user, shows precise errors, and is invisible to visitors.

Q: var versus let versus const?
A: var has function scope, let has block scope and can change, const has block scope and cannot be reassigned.

Q: What does `1 + "8"` give?
A: `"18"`, because the + concatenates when a string is involved.

Q: What does `1 + undefined` give?
A: NaN.

Q: == versus ===?
A: == compares values only (5 == "5" is true). === compares value and type (5 === "5" is false).

Q: What is typeof null?
A: "object".

Q: How do you swap a and b without a temporary variable?
A: `[a, b] = [b, a];`.

Q: What does the unary + do?
A: It converts a value to a number: `+"3"` is 3 and `+true` is 1.

Q: Why is eval dangerous?
A: It runs any JavaScript code contained in the string.

Q: What is special about functions created with new Function?
A: They cannot access the local variables where they were created. They run in the global context.

## Quiz

### What is `1 + 3 + "8"`?
- [ ] "138"
- [x] "48"
- [ ] 12
> 1 + 3 = 4 first, then 4 + "8" is the text "48".

### Which declaration is limited to its block?
- [ ] var
- [x] let
- [ ] none of them
> `const` also has block scope.

### What does `5 === "5"` return?
- [ ] true
- [x] false
> Same value, different type.

### What does `typeof [1,2,3]` return?
- [ ] array
- [x] object
- [ ] list
> Arrays are objects in JavaScript.

## Practice

1. Write a script that asks the name and age of the visitor and shows them in one dialog separated by a comma.
   <details><summary>Solution</summary>

   ```js
   const nom = prompt("Your name?");
   const age = prompt("Your age?");
   alert(nom + ", " + age);
   ```

   </details>

2. Ask two integers and show their sum.
   <details><summary>Solution</summary>

   `prompt` returns text, so convert before adding. Without the conversion `"2" + "3"` would give `"23"`.

   ```js
   const a = parseInt(prompt("First integer"));
   const b = parseInt(prompt("Second integer"));
   alert(a + b);
   ```

   (Using the unary plus, `+prompt(...)`, also works.)

   </details>

3. Predict the output: `var x=1, u="bonjour", v="3bonjour"; console.log(x+u); console.log(u+v);`
   <details><summary>Solution</summary>

   `x + u` is `"1bonjour"` and `u + v` is `"bonjour3bonjour"`. Both are concatenations.

   </details>
