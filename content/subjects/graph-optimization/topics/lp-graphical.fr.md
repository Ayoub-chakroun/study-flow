---
id: lp-graphical
title: "Programmation linéaire : résolution graphique"
lang: fr
---

## Learn

Avec **deux variables**, un PL peut se résoudre dans le plan. Cela aide à comprendre, même si les vrais problèmes utilisent l'algorithme du simplexe.

### Les trois étapes

1. Tracer la **région réalisable** : tous les points qui satisfont toutes les contraintes.
2. Tracer la **droite de l'objectif** $Z = c_1x_1 + c_2x_2$ pour une valeur de $Z$.
3. Faire glisser la droite dans le sens qui améliore $Z$. Le dernier point de la région qu'elle touche est l'optimum.

### Tracer une contrainte

On transforme l'inéquation en égalité et on trace la droite par deux points. Puis on teste l'origine $(0,0)$. Si elle satisfait l'inéquation, la région est du côté de l'origine. Sinon, elle est de l'autre côté.

### Fait essentiel

Si l'optimum existe, il est atteint en un **sommet** (point extrême) de la région réalisable. On peut donc lister les sommets et comparer $Z$ en chacun.

### Exemple corrigé (l'usine)

$\max Z = 50x_1 + 60x_2$ avec $2x_1 + 2x_2 \le 10$, $9x_1 + 4x_2 \le 36$, $x_1 + 2x_2 \le 8$ et $x_1, x_2 \ge 0$.

Les sommets de la région réalisable sont :

| Sommet | $Z = 50x_1 + 60x_2$ |
| --- | --- |
| $(0, 0)$ | 0 |
| $(4, 0)$ | 200 |
| $(3.2, 1.8)$ | 268 |
| $(2, 3)$ | **280** |
| $(0, 4)$ | 240 |

L'optimum est $x_1 = 2$ et $x_2 = 3$, avec un bénéfice journalier de 280 D. Le point $(2,3)$ est l'intersection des droites $p$ et $m$. En effet $2x_1 + 2x_2 = 10$ et $x_1 + 2x_2 = 8$ donnent $x_1 = 2$, $x_2 = 3$.

La contrainte $q$ n'est pas saturée en ce point : $9 \cdot 2 + 4 \cdot 3 = 30 \le 36$.

<visual name="lp-region"></visual>

### Exemple de minimisation (le régime)

$\min Z = 20x_1 + 40x_2$ avec $2x_1 + x_2 \ge 16$, $x_1 + x_2 \ge 12$, $x_1 + 3x_2 \ge 18$.

La région n'est pas bornée, donc on fait glisser la droite vers l'origine. Les sommets sont $(0,16)$, $(4,8)$, $(9,3)$ et $(18,0)$, de coûts 640, 400, **300** et 360. Le meilleur régime est 9 unités de P et 3 de Q, pour 300 D.

### Cas particuliers

- **Pas de solution** : les contraintes se contredisent (région vide).
- **Non borné** : $Z$ peut croître indéfiniment (possible quand la région est ouverte).
- **Infinité de solutions optimales** : la droite de l'objectif est parallèle à un côté de la région.

### Erreurs fréquentes

- Choisir le mauvais côté d'une droite.
- Ne vérifier que certains sommets.

## Learn (beginner)

### Une image du problème

Chaque contrainte trace une droite et dit « reste de ce côté ». La zone qui les satisfait toutes est une forme, en général un polygone. Cette forme est la **région réalisable** : tous les plans qu'on a le droit de choisir.

### Quel côté ?

Choisis un point de test facile, comme l'origine $(0,0)$. Mets-le dans l'inéquation. Si c'est vrai, le côté autorisé contient l'origine. Si c'est faux, le côté autorisé est l'autre.

### Pourquoi seulement les coins ?

Imagine l'objectif comme une règle que tu fais glisser sur la forme. Elle quitte la forme au tout dernier point touché. Ce dernier contact est toujours un coin, ou un côté entier si la règle lui est parallèle.

Inutile donc de tester chaque point. Teste les coins.

### Trouver les coins

Un coin est l'intersection de deux droites. On résout les deux équations ensemble.

Pour l'usine, les droites $2x_1 + 2x_2 = 10$ et $x_1 + 2x_2 = 8$ se coupent en $x_1 = 2$ et $x_2 = 3$. Vérifie ce point dans la troisième contrainte. Il passe, donc c'est un vrai coin.

### Lire la réponse

Mets chaque coin dans $Z$ et prends le plus grand (ou le plus petit si on minimise). Pour l'usine, $(2,3)$ donne $50 \cdot 2 + 60 \cdot 3 = 280$. Rien ne fait mieux.

### Erreurs des étudiants

- Utiliser un coin qui viole une autre contrainte.
- Maximiser alors que l'énoncé dit minimiser.

### Vérifie-toi

Où est l'optimum d'un PL ?

<details><summary>Réponse</summary>

En un sommet de la région réalisable.

</details>

### En une phrase

Trace la zone autorisée, liste ses coins, et choisis le coin qui donne le meilleur $Z$.

## Key points

- Deux variables peuvent se résoudre graphiquement.
- La région réalisable est l'endroit où toutes les contraintes sont vérifiées.
- L'optimum est en un sommet (ou le long d'un côté).
- Tester l'origine pour choisir le côté de chaque droite.
- Comparer $Z$ en tous les sommets de la région réalisable.
- Cas particuliers : région vide, non borné, plusieurs optima.

## Cards

Q: Qu'est-ce que la région réalisable ?
A: L'ensemble des points qui satisfont toutes les contraintes.

Q: Où est l'optimum d'un PL ?
A: En un sommet de la région réalisable.

Q: Comment choisir le côté d'une droite de contrainte ?
A: Tester un point comme l'origine dans l'inéquation.

Q: Optimum de l'usine ?
A: $x_1 = 2$, $x_2 = 3$ avec $Z = 280$.

Q: Optimum du régime ?
A: 9 unités de P et 3 de Q, pour un coût de 300 D.

Q: Quand y a-t-il plusieurs solutions optimales ?
A: Quand la droite de l'objectif est parallèle à un côté de la région.

Q: Que signifie une région réalisable vide ?
A: Les contraintes se contredisent, donc il n'y a pas de solution.

## Quiz

### Que vaut $Z$ en $(2,3)$ pour $Z = 50x_1 + 60x_2$ ?
- [ ] 250
- [x] 280
- [ ] 310
> $100 + 180 = 280$.

### Où cherche-t-on l'optimum ?
- [ ] En n'importe quel point intérieur
- [x] Aux sommets de la région
- [ ] À l'origine seulement
> La droite qui glisse quitte la région en un sommet.

### $(0,0)$ dans $x_1 + x_2 \ge 12$ est :
- [ ] Vrai, donc le côté de l'origine est autorisé
- [x] Faux, donc l'autre côté est autorisé
- [ ] Non défini
> $0 \ge 12$ est faux.

### Le sommet $(3.2, 1.8)$ donne quel $Z$ ?
- [x] 268
- [ ] 280
- [ ] 240
> $160 + 108 = 268$, moins que 280.

## Practice

1. Résous $\max Z = 5x + 3y$ avec $3x + 2y \le 30$ et $x, y \ge 0$.
   <details><summary>Solution</summary>

   Les sommets sont $(0,0)$, $(10,0)$ et $(0,15)$. $Z$ vaut 0, 50 et 45. L'optimum est $(10, 0)$ avec $Z = 50$.

   </details>

2. Vérifie que $(4, 8)$ est réalisable pour le régime et donne son coût.
   <details><summary>Solution</summary>

   $2 \cdot 4 + 8 = 16 \ge 16$, $4 + 8 = 12 \ge 12$ et $4 + 24 = 28 \ge 18$. Le coût est $80 + 320 = 400$, plus que 300.

   </details>
