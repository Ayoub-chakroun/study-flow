---
id: ll1-parsing
title: Analyse descendante, Premier, Suivant et LL(1)
lang: fr
---

## Learn

### Le travail du parser

Le parser reçoit les tokens et décide si le mot est engendré par la grammaire du langage. Pour cela, il construit l'**arbre de dérivation**. S'il réussit, le programme est syntaxiquement correct. Un parser fonctionne comme un **automate à pile** : un automate fini plus une pile.

- Les parsers **descendants** partent de l'axiome (la racine) et développent vers les feuilles. LL(1) en est l'exemple principal.
- Les parsers **ascendants** partent des tokens (les feuilles) et réduisent vers l'axiome. Bison est de ce type (LALR(1)).

Un parser descendant naïf doit essayer une règle et **revenir en arrière** (backtracking) si elle échoue. Pour `S -> aTb`, `T -> cd | c` et le mot `acb`, essayer `T -> cd` échoue, puis il revient et essaie `T -> c`. Pour éviter de deviner, on utilise une table.

### LL(1)

LL(1) signifie : lire l'entrée de gauche à droite (**L**eft to right), construire la dérivation la plus à gauche (**L**eftmost), avec **1** token de prévision. Une table d'analyse `M[A, a]` dit quelle production utiliser quand le sommet de pile est le non-terminal A et que le token suivant est a.

La table se construit à partir de deux ensembles.

### Premier

`Premier(X)` (First) est l'ensemble des terminaux qui peuvent commencer une chaîne dérivée de X. On note ε le mot vide.

1. Si X est un terminal, Premier(X) = {X}.
2. Si `X -> ε`, alors ε est dans Premier(X).
3. Si `X -> Y1 Y2 ... Yn`, ajouter Premier(Y1) sans ε. Si ε est dans Premier(Y1), ajouter aussi Premier(Y2), et ainsi de suite. Si tous les Yi peuvent donner ε, ajouter ε.

### Suivant

`Suivant(A)` (Follow) est l'ensemble des terminaux qui peuvent venir juste après A dans une dérivation.

1. Mettre `$` (fin de l'entrée) dans Suivant(axiome).
2. Pour `A -> αBβ` : ajouter Premier(β) sans ε à Suivant(B).
3. Pour `A -> αB`, ou `A -> αBβ` avec ε dans Premier(β) : ajouter Suivant(A) à Suivant(B).
4. Recommencer jusqu'à ce que rien ne change.

### Construire la table

Pour chaque production `A -> α` :

1. Pour chaque terminal a de Premier(α), mettre `A -> α` dans `M[A, a]`.
2. Si ε est dans Premier(α), mettre `A -> α` dans `M[A, b]` pour chaque b de Suivant(A).
3. Chaque case vide est une erreur de syntaxe.

Si une case contient **deux** productions, la grammaire n'est **pas LL(1)**.

### Exemple détaillé : expressions arithmétiques

Grammaire (déjà sans récursivité à gauche) :

```
E  -> T E'
E' -> + T E' | ε
T  -> F T'
T' -> * F T' | ε
F  -> ( E ) | id
```

| Symbole | Premier | Suivant |
| --- | --- | --- |
| E | ( id | $ ) |
| E' | + ε | $ ) |
| T | ( id | $ ) + |
| T' | * ε | $ ) + |
| F | ( id | $ ) * + |

Table d'analyse :

| | id | + | * | ( | ) | $ |
| --- | --- | --- | --- | --- | --- | --- |
| E | T E' | | | T E' | | |
| E' | | + T E' | | | ε | ε |
| T | F T' | | | F T' | | |
| T' | | ε | * F T' | | ε | ε |
| F | id | | | ( E ) | | |

### L'algorithme d'analyse

On garde une pile contenant `$` et l'axiome (au sommet). On répète :

- Si le sommet X est un **terminal** égal au token suivant, on le dépile et on lit le token suivant. Sinon, c'est une erreur. Si les deux sont `$`, on accepte.
- Si X est un **non-terminal**, on regarde `M[X, a]`. Si la case est vide, erreur. Sinon, on dépile X et on empile la partie droite **à l'envers** (le symbole le plus à gauche au sommet), et on écrit la production.

Voici l'analyse de `id + id * id`. Avance pas à pas, et essaie la troisième entrée pour voir une erreur.

<visual name="ll1-stepper"></visual>

L'analyse de `id + id * id` prend 17 étapes. Observe comment T' devient ε avant chaque `+`.

### Rendre une grammaire LL(1)

Une grammaire n'est pas LL(1) si elle a une **récursivité à gauche** ou des préfixes communs, ou si elle est **ambiguë**.

- La **récursivité à gauche** `A -> A α | β` devient `A -> β A'` et `A' -> α A' | ε`. C'est ainsi que `E -> E + T | T` est devenue la grammaire ci-dessus.
- La **factorisation à gauche** `A -> α β | α γ` devient `A -> α A'` et `A' -> β | γ`.

**Un exemple non LL(1) (le « sinon pendant »).** `S -> i E t S S' | a`, `S' -> e S | ε`, `E -> b`. Premier(S') = {e, ε} et Suivant(S') = {$, e}. Donc `M[S', e]` reçoit à la fois `S' -> e S` et `S' -> ε` : un conflit. La grammaire est ambiguë, car un `else` peut se rattacher à l'un ou l'autre `if`.

## Learn (beginner)

### Choisir une route avec un panneau

Tu es à un carrefour (un non-terminal) avec plusieurs routes (productions). Le mot suivant de l'entrée est le panneau. La table d'analyse est une carte qui dit : à ce carrefour, avec ce panneau, prends cette route. Si deux routes ont le même panneau, tu ne peux pas décider et la grammaire n'est pas LL(1).

### Premier : « par quoi ça peut commencer ? »

Le Premier d'une partie de phrase répond : quel mot pourrais-je voir en premier ? Premier(F) = { ( , id } parce qu'un facteur commence par une parenthèse ouvrante ou un nom.

### Suivant : « qu'est-ce qui vient après ? »

Le Suivant répond : après avoir fini cette partie, quel mot peut venir ensuite ? Après un terme complet, tu peux voir `+`, `)` ou la fin `$`.

### ε, c'est « rien »

Certaines parties peuvent être vides, par exemple « plus d'additions ». On utilise alors le Suivant pour savoir quand il est juste de choisir rien : si le mot suivant est `)` ou la fin, on arrête d'additionner.

### La pile est une liste de choses à faire

Le sommet de la pile est ce que tu dois trouver ensuite. Si c'est un mot, tu le vérifies et tu le barres. Si c'est une partie, tu la remplaces par ce qui la compose, dans l'ordre.

### Vérifie-toi

Définition de Premier(X) ?

<details><summary>Réponse</summary>

L'ensemble des terminaux qui peuvent commencer une chaîne dérivée de X, avec ε si X peut dériver le mot vide.

</details>

### En une phrase

LL(1) lit de gauche à droite, choisit toujours la règle d'après le mot suivant grâce à une table, et n'a jamais besoin de revenir en arrière.

## Key points

- Les parsers descendants construisent l'arbre à partir de l'axiome. LL(1) : de gauche à droite, dérivation la plus à gauche, 1 symbole de prévision.
- Premier(X) : les terminaux qui peuvent commencer X. Suivant(A) : les terminaux qui peuvent venir après A.
- Règle de la table : `A -> α` va dans `M[A, a]` pour a dans Premier(α), et pour b dans Suivant(A) quand α peut donner ε.
- Deux règles dans une case veut dire que la grammaire n'est pas LL(1).
- Supprimer la récursivité à gauche et factoriser les préfixes communs pour rendre une grammaire LL(1).
- Algorithme à pile : faire correspondre les terminaux, développer les non-terminaux en empilant la partie droite à l'envers.

## Cards

Q: Que signifient les deux L et le 1 de LL(1) ?
A: Lecture de gauche à droite, dérivation la plus à gauche, un token de prévision.

Q: Définition de Premier(X) ?
A: L'ensemble des terminaux qui peuvent commencer une chaîne dérivée de X, avec ε si X peut dériver le mot vide.

Q: Définition de Suivant(A) ?
A: L'ensemble des terminaux qui peuvent apparaître juste après A dans une dérivation. Suivant(axiome) contient $.

Q: Où met-on A -> α dans la table LL(1) ?
A: Dans M[A, a] pour chaque a de Premier(α). Si ε est dans Premier(α), aussi dans M[A, b] pour chaque b de Suivant(A).

Q: Que veut dire une case vide de la table pendant l'analyse ?
A: Une erreur de syntaxe.

Q: Que veut dire une case avec deux productions ?
A: Un conflit : la grammaire n'est pas LL(1).

Q: Comment supprimer la récursivité à gauche A -> A α | β ?
A: A -> β A' et A' -> α A' | ε.

Q: Qu'est-ce que la factorisation à gauche ?
A: Transformer A -> αβ | αγ en A -> α A' et A' -> β | γ pour retarder le choix.

Q: Qu'empile-t-on en développant X -> Y1 Y2 Y3 ?
A: Y3, puis Y2, puis Y1, pour que Y1 soit au sommet.

Q: Analyse descendante ou ascendante ?
A: La descendante part de l'axiome et développe. L'ascendante part des tokens et réduit jusqu'à l'axiome.

## Quiz

### Que vaut Premier(F) pour F -> ( E ) | id ?
- [ ] { id }
- [x] { ( , id }
- [ ] { ) , $ }
> Premier regarde le premier terminal de chaque production.

### Quelle grammaire ne convient pas pour LL(1) ?
- [ ] E -> T E' avec E' -> + T E' | ε
- [x] E -> E + T | T
- [ ] F -> ( E ) | id
> La récursivité à gauche fait boucler un parser descendant.

### Le Suivant de l'axiome contient toujours...
- [ ] ε
- [x] $
- [ ] Le premier terminal
> $ marque la fin de l'entrée.

### Pour E' -> ε, les entrées vont dans M[E', b] pour b dans...
- [ ] Premier(E')
- [x] Suivant(E')
- [ ] Premier(E)
> Quand une règle peut être vide, on utilise ce qui peut suivre.

## Practice

1. Calcule Premier et Suivant pour `S -> A B C`, `A -> a A | ε`, `B -> b B | c B | ε`, `C -> d`. (Une version simplifiée d'un exemple du cours.)
   <details><summary>Solution</summary>

   Premier(A) = {a, ε}. Premier(B) = {b, c, ε}. Premier(C) = {d}. Premier(S) : A peut être vide, donc on ajoute Premier(B) sans ε, B peut être vide donc on ajoute Premier(C) : Premier(S) = {a, b, c, d}. Suivant(S) = {$}. Suivant(C) = {$}. Suivant(B) = Premier(C) = {d}. Suivant(A) = Premier(B) sans ε plus Premier(C) = {b, c, d}.

   </details>

2. Supprime la récursivité à gauche de `E -> E + T | T` et `T -> T * F | F`.
   <details><summary>Solution</summary>

   `E -> T E'`, `E' -> + T E' | ε`, `T -> F T'`, `T' -> * F T' | ε`.

   </details>

3. Pourquoi `S -> a S b | a b` n'est-elle pas LL(1) telle quelle, et comment la corriger ?
   <details><summary>Solution</summary>

   Les deux productions commencent par a, donc M[S, a] contiendrait deux règles. On factorise à gauche : `S -> a S'`, `S' -> S b | b`. Maintenant Premier(S b) = {a} et Premier(b) = {b}, donc les cases sont différentes.

   </details>
