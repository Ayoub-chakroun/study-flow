---
id: javascript-arrays-objects
title: JavaScript arrays and objects
lang: en
minutes: 25
tags: [javascript, arrays, map-filter-reduce, objects]
---

## Learn

### Arrays

Create an array with `new Array(v1, v2)` or the literal `[v1, v2]`. Read an element with `tab[i]`.

| Method | What it does |
| --- | --- |
| `push(e)` | adds at the end |
| `pop()` | removes the last element |
| `shift()` | removes the first element |
| `indexOf(e)` | position of e, or -1 |
| `reverse()` | reverses the order |
| `sort()` | sorts the array |
| `splice(start, deleteCount, ...)` | removes, adds or replaces **in place** |
| `slice(start, end)` | extracts a sub-array **without changing** the original |

### splice

`tab.splice(start, count, e1, e2, ...)`.

- Add without removing: count = 0.
- Remove: give start and count only.
- Replace: give count and the new elements.

```js
const c = ["Bleu", "Rouge"];
c.splice(1, 0, "Vert", "Jaune");   // ["Bleu","Vert","Jaune","Rouge"]

const T = ["A", "B", "C", "D"];
T.splice(1, 2);                    // ["A","D"]

const v = ["Tesla", "Renault", "Peugeot"];
v.splice(1, 1, "BMW");             // ["Tesla","BMW","Peugeot"]
```

### slice

`slice(start, end)` includes start and **excludes** end.

```js
["foot", "tennis", "basket", "volley"].slice(1, 3);   // ["tennis","basket"]
["a","b","c","d","e"].slice(1, 4);                    // ["b","c","d"]
```

### forEach, map, filter, reduce

| Method | Returns | Use |
| --- | --- | --- |
| `forEach(f)` | nothing | do something for each element |
| `map(f)` | new array | transform each element |
| `filter(f)` | new array | keep elements that satisfy a condition |
| `reduce(f, init)` | one value | combine all elements (sum, product) |

```js
var tab = [2, 3, 5];
tab.map(x => x + 3);                 // [5, 6, 8]
tab.filter(x => x > 3);              // [5]
tab.reduce((s, x) => s + x, 0);      // 10
tab.map(x => x + 3).filter(x => x > 5).reduce((s, e) => s + e);   // 6 + 8 = 14
```

`for (var elt of tab) { ... }` is a simple loop over the values. The classic form is `for (var i = 0; i < tab.length; i++)`.

### Objects

An object groups related data as **key: value** pairs. A value can be data (an attribute) or a function (a method).

```js
const Etudiant = {
  nom: "Ben foulen",
  prenom: "foulen",
  age: 21,
  presenter: function () { return "Je m'appelle " + this.prenom; }
};
Etudiant.nom;            // dot notation
Etudiant["age"];         // bracket notation, needed when the key is in a variable
Etudiant.presenter();    // calling a method
for (let key in Etudiant) console.log(key + " : " + Etudiant[key]);
```

`this` inside a method is the object itself. `for ... in` loops over the keys.

## Learn (beginner)

### A shelf and a card

An **array** is a shelf with numbered slots starting at 0: slot 0, slot 1, slot 2. An **object** is a record card with labelled lines: name, first name, age.

### Machines on a conveyor belt

- `map` is a machine that changes every item (add 3 to each).
- `filter` is a guard that lets only some items through (only bigger than 3).
- `reduce` squashes everything into one number (the sum).

Chain them: `[2,3,5]` becomes `[5,6,8]`, then `[6,8]`, then 14.

### splice versus slice

- `splice` is a pair of scissors that **cuts the original**.
- `slice` is a photocopier: it copies a piece and leaves the original alone.

### Check yourself

Is the end index included in slice(start, end)?

<details><summary>Answer</summary>

No. start is included and end is excluded.

</details>

### In one sentence

Arrays hold ordered lists with handy methods like map, filter and reduce, and objects hold named properties and methods.

## Key points

- Arrays start at index 0.
- `splice` changes the array, `slice` does not, and slice excludes `end`.
- map and filter return new arrays. reduce returns one value. forEach returns nothing.
- Objects: key/value pairs, dot or bracket access, `this` in methods.
- `for ... of` gives values, `for ... in` gives keys.

## Cards

Q: Difference between splice and slice?
A: splice changes the original array (remove, add or replace). slice returns a copy of a part and leaves the original unchanged.

Q: Is the end index included in slice(start, end)?
A: No. start is included and end is excluded.

Q: How do you add elements without removing any using splice?
A: Set the second argument to 0: `splice(i, 0, e1, e2)`.

Q: What does map return?
A: A new array where each element was transformed by the function.

Q: What does filter return?
A: A new array with only the elements that satisfy the condition.

Q: What does reduce return?
A: A single value that combines all elements, for example a sum.

Q: What does forEach return?
A: Nothing. It only runs a function for each element.

Q: What does `[2,3,5].map(x=>x+3).filter(x=>x>5).reduce((s,e)=>s+e)` give?
A: 14.

Q: How do you read a property whose name is in a variable?
A: With brackets: `obj[key]`.

Q: What does this refer to inside an object method?
A: The object that owns the method.

Q: for...of versus for...in?
A: for...of loops over the values of an array. for...in loops over the keys of an object.

Q: Which array methods remove the last and the first element?
A: pop removes the last, shift removes the first.

## Quiz

### What is `["a","b","c","d","e"].slice(1, 4)`?
- [ ] ["b","c","d","e"]
- [x] ["b","c","d"]
- [ ] ["a","b","c","d"]
> End index 4 is excluded.

### Which method changes the original array?
- [ ] slice
- [x] splice
- [ ] map
> map and slice return new arrays.

### What does `[2,3,5].reduce((s,x)=>s+x, 0)` return?
- [ ] [2,3,5]
- [x] 10
- [ ] 5
> It adds all elements.

## Practice

1. Given `var tab = [2, 3, 5];` what do `tab.map(x => x + 3)` and `tab.filter(x => x > 3)` return?
   <details><summary>Solution</summary>

   `map` gives `[5, 6, 8]` and `filter` gives `[5]`. The original `tab` stays `[2, 3, 5]`.

   </details>

2. Replace "Renault" by "BMW" in `["Tesla","Renault","Peugeot"]` and then remove "Tesla".
   <details><summary>Solution</summary>

   ```js
   const v = ["Tesla", "Renault", "Peugeot"];
   v.splice(1, 1, "BMW");   // ["Tesla","BMW","Peugeot"]
   v.shift();               // ["BMW","Peugeot"]
   ```

   </details>

3. Write an object for a student with a method that returns a greeting, then print all its keys.
   <details><summary>Solution</summary>

   ```js
   const s = { nom: "Ben Foulen", age: 20, hello() { return "Hi, " + this.nom; } };
   for (let k in s) console.log(k);   // nom, age, hello
   console.log(s.hello());
   ```

   </details>
