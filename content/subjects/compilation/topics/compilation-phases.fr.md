---
id: compilation-phases
title: Ce que fait un compilateur, phase par phase
lang: fr
---

## Learn

### Compilateur ou interpréteur

Un programme écrit dans un langage de haut niveau doit être traduit en instructions machine.

- Un **interpréteur** lit le source ligne par ligne, convertit chaque instruction et l'exécute aussitôt. On voit les résultats et les erreurs immédiatement. Langages typiques : Python, PHP, Ruby, Perl, BASIC.
- Un **compilateur** traduit **tout** le programme avant son exécution et produit du code machine (ou du code intermédiaire). L'exécution est plus rapide, mais il faut les étapes en plus de compilation et d'édition de liens. Langages typiques : C, C++, Pascal.
- Un compilateur **hybride (JIT, just-in-time)** traduit pendant l'exécution. Java compile en bytecode, et la JVM transforme les parties très utilisées en code machine pendant que le programme tourne. On obtient une vitesse proche d'un compilateur et un cycle de développement proche d'un interpréteur.

Autres outils autour d'un compilateur : un **préprocesseur** (en C, il traite `#include`, les macros `#define` et la compilation conditionnelle avant la compilation) et un **assembleur** (il transforme l'assembleur en code machine).

L'**amorçage** (bootstrapping) consiste à écrire le compilateur d'un langage dans ce même langage. Un premier compilateur simple en construit un meilleur, qui construit ensuite les versions suivantes de lui-même.

### Les phases

Un compilateur travaille en phases. Chaque phase prend la sortie de la précédente.

| Phase | Entrée | Sortie | Vérifie |
| --- | --- | --- | --- |
| Analyse lexicale (scanner) | caractères | unités lexicales (tokens) | caractères inconnus, tokens invalides |
| Analyse syntaxique (parser) | tokens | arbre syntaxique | règles de la grammaire |
| Analyse sémantique | arbre syntaxique | arbre annoté | déclarations, types, portée, nombre d'arguments |
| Génération de code intermédiaire | arbre annoté | pseudo-code | rien |
| Optimisation du code | pseudo-code | meilleur pseudo-code | rien |
| Génération de code | pseudo-code | code machine ou assembleur | la mémoire et les registres sont attribués |

Deux services traversent toutes les phases :

- la **table des symboles** garde un enregistrement par identificateur (type, portée, emplacement mémoire) ;
- le **gestionnaire d'erreurs** signale les erreurs lexicales, syntaxiques et sémantiques. Un **avertissement** (warning) n'arrête pas la génération de code.

### Exemple

Pour `area = width * length / 2` :

1. Le scanner produit les tokens `area`, `=`, `width`, `*`, `length`, `/`, `2`.
2. Le parser construit un arbre où `=` a `area` à gauche et `/` à droite. Sous le `/`, il y a `*` (avec width et length) et 2.
3. L'analyse sémantique vérifie que les trois identificateurs ont été déclarés et que leurs types permettent `*` et `/`.
4. Le code intermédiaire ressemble à `t1 = width * length`, `t2 = t1 / 2`, `area = t2`.

## Learn (beginner)

### Traduire un livre

Un interpréteur, c'est un interprète en direct à une conférence : il traduit chaque phrase au moment où elle est dite. Un compilateur, c'est un traducteur qui prend tout le livre, le traduit, et te donne la traduction finie à lire plus tard. Le second est plus lent à démarrer, mais ensuite tu lis à pleine vitesse.

### Une chaîne de montage

Un compilateur est une chaîne d'usine. Le premier ouvrier découpe le texte en mots (lexical). Le deuxième vérifie que la phrase est bien construite (syntaxe). Le troisième vérifie qu'elle a un sens (sémantique). Les suivants l'écrivent sous une forme simple, la polissent et l'impriment enfin dans la langue de la machine.

### Mots, grammaire, sens

- « Chat le sur assis tapis » : tous les mots existent mais la grammaire est fausse, donc une erreur **syntaxique**.
- « Le tapis mange le ciel » : la grammaire est correcte mais le sens est bizarre, donc un problème **sémantique**.
- « Lz chaat ?? 5 » : certains mots ne sont pas valides du tout, donc une erreur **lexicale**.

### Vérifie-toi

Qu'est-ce que la compilation JIT ?

<details><summary>Réponse</summary>

La traduction en code machine pendant l'exécution, comme le fait Java avec le bytecode.

</details>

### En une phrase

Un compilateur transforme les caractères en tokens, les tokens en arbre, vérifie que l'arbre a un sens, puis produit et améliore le code.

## Key points

- Interpréteur : ligne par ligne, immédiat. Compilateur : tout le programme d'abord, exécution plus rapide.
- La compilation JIT combine les deux. Java est l'exemple habituel.
- Phases : lexicale, syntaxique, sémantique, code intermédiaire, optimisation, génération de code.
- La table des symboles et la gestion des erreurs travaillent avec toutes les phases.
- Erreurs : lexicale (mauvais token), syntaxique (mauvaise structure), sémantique (mauvais sens, comme les types).

## Cards

Q: Compilateur ou interpréteur ?
A: Un compilateur traduit tout le programme avant l'exécution. Un interpréteur le traduit et l'exécute ligne par ligne.

Q: Qu'est-ce que la compilation JIT ?
A: La traduction en code machine pendant l'exécution, comme le fait Java avec le bytecode.

Q: Que fait le préprocesseur en C ?
A: Il traite les directives qui commencent par # : inclusion de fichiers, substitution de macros et compilation conditionnelle.

Q: Que produit l'analyse lexicale ?
A: Une suite de tokens à partir des caractères du source.

Q: Que produit l'analyse syntaxique ?
A: Un arbre syntaxique, après avoir vérifié que les tokens respectent la grammaire.

Q: Que vérifie l'analyse sémantique ?
A: Les déclarations, les types, la portée et les arguments des appels de fonction.

Q: Qu'est-ce que la table des symboles ?
A: Une structure de données avec un enregistrement par identificateur : type, portée, emplacement mémoire.

Q: Qu'est-ce que l'amorçage (bootstrapping) ?
A: Construire le compilateur d'un langage à l'aide d'un compilateur plus simple, souvent écrit dans le même langage.

Q: Un avertissement arrête-t-il la génération de code ?
A: Non, seules les erreurs l'arrêtent.

## Quiz

### Quelle phase détecte l'utilisation d'une variable non déclarée ?
- [ ] L'analyse lexicale
- [ ] L'analyse syntaxique
- [x] L'analyse sémantique
> Les tokens et la structure sont corrects. C'est le sens qui est faux.

### Quel langage est typiquement compilé en code machine avant l'exécution ?
- [ ] Python
- [x] C
- [ ] PHP
> Le C est un langage compilé.

### Quelle est la sortie du scanner ?
- [ ] Un arbre syntaxique
- [x] Une suite de tokens
- [ ] Du code assembleur
> L'arbre vient du parser.

### Pourquoi Java utilise-t-il la compilation JIT ?
- [x] Pour obtenir une vitesse proche du code compilé tout en gardant un bytecode portable
- [ ] Pour éviter d'avoir un compilateur
- [ ] Pour sauter l'analyse syntaxique
> La JVM compile le code très utilisé en code machine à l'exécution.

## Practice

1. Classe chaque erreur : (a) `int 3x = 5;` (b) `if (x > 3 { y = 1; }` (c) `int a = "hello";`
   <details><summary>Solution</summary>

   (a) `3x` n'est ni un identificateur ni un nombre valide : lexicale. (b) La parenthèse n'est pas fermée, donc la structure est fausse : syntaxique. (c) La syntaxe est correcte mais on ne peut pas affecter une chaîne à un int : sémantique.

   </details>

2. Écris le code intermédiaire de `x = a + b * c`.
   <details><summary>Solution</summary>

   La multiplication passe d'abord : `t1 = b * c`, puis `t2 = a + t1`, puis `x = t2`.

   </details>
