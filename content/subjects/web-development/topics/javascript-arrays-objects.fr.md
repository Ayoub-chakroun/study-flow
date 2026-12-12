---
id: javascript-arrays-objects
title: Tableaux et objets en JavaScript
lang: fr
---

## Learn

### Les tableaux

On crée un tableau avec `new Array(v1, v2)` ou le littéral `[v1, v2]`. On lit un élément avec `tab[i]`.

| Méthode | Ce qu'elle fait |
| --- | --- |
| `push(e)` | ajoute à la fin |
| `pop()` | supprime le dernier élément |
| `shift()` | supprime le premier élément |
| `indexOf(e)` | position de e, ou -1 |
| `reverse()` | inverse l'ordre |
| `sort()` | trie le tableau |
| `splice(start, deleteCount, ...)` | supprime, ajoute ou remplace **sur place** |
| `slice(start, end)` | extrait un sous-tableau **sans modifier** l'original |

### splice

`tab.splice(start, count, e1, e2, ...)`.

- Ajouter sans supprimer : count = 0.
- Supprimer : donner seulement start et count.
- Remplacer : donner count et les nouveaux éléments.

```js
const c = ["Bleu", "Rouge"];
c.splice(1, 0, "Vert", "Jaune");   // ["Bleu","Vert","Jaune","Rouge"]

const T = ["A", "B", "C", "D"];
T.splice(1, 2);                    // ["A","D"]

const v = ["Tesla", "Renault", "Peugeot"];
v.splice(1, 1, "BMW");             // ["Tesla","BMW","Peugeot"]
```

### slice

`slice(start, end)` inclut start et **exclut** end.

```js
["foot", "tennis", "basket", "volley"].slice(1, 3);   // ["tennis","basket"]
["a","b","c","d","e"].slice(1, 4);                    // ["b","c","d"]
```

### forEach, map, filter, reduce

| Méthode | Renvoie | Usage |
| --- | --- | --- |
| `forEach(f)` | rien | faire quelque chose pour chaque élément |
| `map(f)` | un nouveau tableau | transformer chaque élément |
| `filter(f)` | un nouveau tableau | garder les éléments qui vérifient une condition |
| `reduce(f, init)` | une seule valeur | combiner tous les éléments (somme, produit) |

```js
var tab = [2, 3, 5];
tab.map(x => x + 3);                 // [5, 6, 8]
tab.filter(x => x > 3);              // [5]
tab.reduce((s, x) => s + x, 0);      // 10
tab.map(x => x + 3).filter(x => x > 5).reduce((s, e) => s + e);   // 6 + 8 = 14
```

`for (var elt of tab) { ... }` est une boucle simple sur les valeurs. La forme classique est `for (var i = 0; i < tab.length; i++)`.

### Les objets

Un objet regroupe des données liées sous forme de paires **clé : valeur**. Une valeur peut être une donnée (un attribut) ou une fonction (une méthode).

```js
const Etudiant = {
  nom: "Ben foulen",
  prenom: "foulen",
  age: 21,
  presenter: function () { return "Je m'appelle " + this.prenom; }
};
Etudiant.nom;            // notation pointée
Etudiant["age"];         // notation entre crochets, nécessaire quand la clé est dans une variable
Etudiant.presenter();    // appel d'une méthode
for (let key in Etudiant) console.log(key + " : " + Etudiant[key]);
```

`this` dans une méthode est l'objet lui-même. `for ... in` parcourt les clés.

## Learn (beginner)

### Une étagère et une fiche

Un **tableau** est une étagère avec des cases numérotées à partir de 0 : case 0, case 1, case 2. Un **objet** est une fiche avec des lignes étiquetées : nom, prénom, âge.

### Des machines sur un tapis roulant

- `map` est une machine qui change chaque article (ajouter 3 à chacun).
- `filter` est un gardien qui ne laisse passer que certains articles (seulement ceux plus grands que 3).
- `reduce` écrase tout en un seul nombre (la somme).

Enchaîne-les : `[2,3,5]` devient `[5,6,8]`, puis `[6,8]`, puis 14.

### splice contre slice

- `splice` est une paire de ciseaux qui **coupe l'original**.
- `slice` est une photocopieuse : elle copie un morceau et laisse l'original tranquille.

### Vérifie-toi

L'indice de fin est-il inclus dans slice(start, end) ?

<details><summary>Réponse</summary>

Non. start est inclus et end est exclu.

</details>

### En une phrase

Les tableaux contiennent des listes ordonnées avec des méthodes pratiques comme map, filter et reduce, et les objets contiennent des propriétés et des méthodes nommées.

## Key points

- Les tableaux commencent à l'indice 0.
- `splice` modifie le tableau, `slice` non, et slice exclut `end`.
- map et filter renvoient de nouveaux tableaux. reduce renvoie une seule valeur. forEach ne renvoie rien.
- Objets : paires clé/valeur, accès par point ou crochets, `this` dans les méthodes.
- `for ... of` donne les valeurs, `for ... in` donne les clés.

## Cards

Q: Différence entre splice et slice ?
A: splice modifie le tableau d'origine (supprimer, ajouter ou remplacer). slice renvoie une copie d'une partie et laisse l'original intact.

Q: L'indice de fin est-il inclus dans slice(start, end) ?
A: Non. start est inclus et end est exclu.

Q: Comment ajouter des éléments sans en supprimer avec splice ?
A: Mettre le deuxième argument à 0 : `splice(i, 0, e1, e2)`.

Q: Que renvoie map ?
A: Un nouveau tableau où chaque élément a été transformé par la fonction.

Q: Que renvoie filter ?
A: Un nouveau tableau avec seulement les éléments qui vérifient la condition.

Q: Que renvoie reduce ?
A: Une seule valeur qui combine tous les éléments, par exemple une somme.

Q: Que renvoie forEach ?
A: Rien. Il exécute seulement une fonction pour chaque élément.

Q: Que donne `[2,3,5].map(x=>x+3).filter(x=>x>5).reduce((s,e)=>s+e)` ?
A: 14.

Q: Comment lire une propriété dont le nom est dans une variable ?
A: Avec des crochets : `obj[key]`.

Q: À quoi renvoie this dans une méthode d'objet ?
A: À l'objet qui possède la méthode.

Q: for...of contre for...in ?
A: for...of parcourt les valeurs d'un tableau. for...in parcourt les clés d'un objet.

Q: Quelles méthodes de tableau suppriment le dernier et le premier élément ?
A: pop supprime le dernier, shift supprime le premier.

## Quiz

### Que vaut `["a","b","c","d","e"].slice(1, 4)` ?
- [ ] ["b","c","d","e"]
- [x] ["b","c","d"]
- [ ] ["a","b","c","d"]
> L'indice de fin 4 est exclu.

### Quelle méthode modifie le tableau d'origine ?
- [ ] slice
- [x] splice
- [ ] map
> map et slice renvoient de nouveaux tableaux.

### Que renvoie `[2,3,5].reduce((s,x)=>s+x, 0)` ?
- [ ] [2,3,5]
- [x] 10
- [ ] 5
> Il additionne tous les éléments.

## Practice

1. Avec `var tab = [2, 3, 5];`, que renvoient `tab.map(x => x + 3)` et `tab.filter(x => x > 3)` ?
   <details><summary>Solution</summary>

   `map` donne `[5, 6, 8]` et `filter` donne `[5]`. Le `tab` d'origine reste `[2, 3, 5]`.

   </details>

2. Remplace "Renault" par "BMW" dans `["Tesla","Renault","Peugeot"]` puis supprime "Tesla".
   <details><summary>Solution</summary>

   ```js
   const v = ["Tesla", "Renault", "Peugeot"];
   v.splice(1, 1, "BMW");   // ["Tesla","BMW","Peugeot"]
   v.shift();               // ["BMW","Peugeot"]
   ```

   </details>

3. Écris un objet pour un étudiant avec une méthode qui renvoie une salutation, puis affiche toutes ses clés.
   <details><summary>Solution</summary>

   ```js
   const s = { nom: "Ben Foulen", age: 20, hello() { return "Hi, " + this.nom; } };
   for (let k in s) console.log(k);   // nom, age, hello
   console.log(s.hello());
   ```

   </details>
