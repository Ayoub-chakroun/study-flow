---
id: lexical-analysis
title: Analyse lexicale et Flex
lang: fr
---

## Learn

### Tokens, lexèmes, motifs

Le scanner lit le texte source et le découpe en unités qui ont un sens.

- Un **lexème** est une suite de caractères du source, par exemple `42` ou `x`.
- Un **token** (unité lexicale) est la catégorie du lexème : `NUMBER`, `IDENT`, `IF`, `ASSIGN`.
- Un **motif** (pattern) est la règle, en général une expression régulière, qui décrit les lexèmes d'un token.

`x = 42 + y;` donne `[IDENT, x] [ASSIGN, =] [NUMBER, 42] [OP, +] [IDENT, y] [SEMICOLON, ;]`.

Le scanner supprime aussi les espaces et les commentaires, peut ajouter les identificateurs et les littéraux à la table des symboles, et signale les caractères invalides avec leur numéro de ligne. Il ne **combine pas** les tokens : il peut voir une parenthèse mais ne peut pas vérifier que chaque `)` a son `(`. Ce travail demande une grammaire, donc il revient au parser.

### À la main ou généré

Un scanner peut être écrit à la main ou généré par un outil comme **Lex**, **Flex** ou ANTLR. À la main, les étapes sont :

1. Lister les types de tokens (mots-clés, identificateurs, entiers, réels, opérateurs, ponctuation).
2. Écrire une expression régulière pour chacun.
3. Construire l'automate : la construction de Thompson donne un AFN pour chaque expression régulière, puis l'AFN est déterminisé en AFD.
4. Exécuter l'automate et stocker les tokens reconnus.

Flex fait tout cela pour nous et produit du code C avec une fonction `yylex()` qui est un AFD.

### Le fichier Flex

Un fichier Flex a trois sections séparées par `%%`.

```
%{
#include <stdio.h>
int count = 0;
%}
%option noyywrap
digit    [0-9]
integer  {digit}+
%%
{integer}      { printf("Number: %s\n", yytext); }
[a-zA-Z]+      { count++; }
.|\n           ;
%%
int main() {
    yylex();
    printf("Words: %d\n", count);
    return 0;
}
```

1. **Déclarations et définitions.** Du code C entre `%{` et `%}`, puis des expressions régulières nommées (`nom regex`, sur une ligne, utilisées sous la forme `{nom}`).
2. **Règles.** Chaque règle est une expression régulière et une action en C.
3. **Code utilisateur.** `main()` et les fonctions utilitaires.

Compiler et exécuter :

```
flex file.l
gcc lex.yy.c -o scanner
./scanner < test.txt
```

Si `gcc` se plaint de `yywrap`, ajoute `%option noyywrap` ou fais l'édition de liens avec `-lfl`.

Noms prédéfinis utiles :

- `yytext` : le texte reconnu, et `yyleng` : sa longueur ;
- `yylex()` : la fonction du scanner ;
- `yyin` : le fichier d'entrée (l'entrée standard par défaut) ;
- `yylval` : la valeur transmise au parser.

### Comment Flex choisit une règle

1. Il prend la règle qui reconnaît l'entrée la **plus longue**.
2. Si deux règles reconnaissent la même longueur, la **première** du fichier gagne.
3. L'entrée qui ne correspond à aucune règle est **recopiée en sortie** (action par défaut). Ajoute `.|\n ;` pour l'ignorer.

À cause de la règle 2, les mots-clés doivent venir avant la règle générale des identificateurs :

```
"if"                 { return IF; }
[a-zA-Z][a-zA-Z0-9]* { return IDENT; }
```

Pour le texte `iffy`, la règle des identificateurs gagne par la longueur (4 contre 2). Pour `if`, les deux reconnaissent 2 caractères et la première règle gagne.

### Aide-mémoire des expressions régulières

| Motif | Signification |
| --- | --- |
| `[0-9]` | un chiffre |
| `[a-zA-Z]` | une lettre |
| `a*` / `a+` / `a?` | zéro ou plus / un ou plus / zéro ou un |
| `a\|b` | a ou b |
| `(ab)+` | ab répété |
| `.` | n'importe quel caractère sauf le retour à la ligne |
| `"int"` | le texte littéral int |

Réels : `[0-9]+\.[0-9]+`. Entiers signés : `[+-]?[0-9]+`.

### Exemples du TP

**Règle des identificateurs.** La règle `[a-zA-Z][a-zA-Z0-9]*  printf("[ %s ]", yytext);` appliquée à `for( i=0; i < 10; i++ ) { tab[i] = 0; Id1= 12.3; Id2= .0; }` entoure chaque identificateur de crochets et recopie tout le reste : `[ for ]( [ i ]=0; [ i ] < 10; [ i ]++ ) { [ tab ][ i ] = 0; [ Id1 ]= 12.3; [ Id2 ]= .0; }`. Les nombres restent inchangés parce qu'un identificateur doit commencer par une lettre.

**Verbes.** Les règles `[a-z]*er` et `[a-z]*ir` sur « En nuit, manger et marcher !!! En jour, manger et dormir !!! » reconnaissent `manger`, `marcher`, `manger` (premier groupe) et `dormir` (deuxième groupe). Sans règle finale `.|\n ;`, tous les autres caractères sont recopiés en sortie, ce qui encombre le résultat.

**Compteur.** Une règle comme `[aeiouy] nbVoyelles++;` plus `{consonne} nbConsonnes++;` compte les voyelles, les consonnes et la ponctuation, et `main` affiche les totaux après le retour de `yylex()`.

## Learn (beginner)

### Découper une phrase en mots

Prends « J'aime les chats ». Tu ne lis pas lettre par lettre. Ton cerveau regroupe les lettres en mots. Le scanner fait pareil avec le code : `total=a+10` devient `total`, `=`, `a`, `+`, `10`.

### Les badges

Un lexème, c'est la personne (Anna). Un token, c'est la catégorie du badge (« étudiant »). Le motif, c'est la règle pour obtenir le badge : « avoir une carte d'étudiant ».

### Le scanner est gourmand

Si le texte est `iffy`, le scanner prend le mot le plus long possible. Il ne s'arrête pas à `if`, parce que `iffy` est plus long. Ce n'est que lorsque les longueurs sont **égales**, comme pour `if` seul, que l'ordre des règles décide. Donc les mots-clés passent en premier.

### Le scanner ne sait pas compter les parenthèses

Vérifier que chaque `(` a sa `)` demande de se souvenir de combien sont encore ouvertes. Un scanner n'a pas cette mémoire. Le parser, avec sa pile, le fait.

### Vérifie-toi

Le scanner peut-il vérifier que les parenthèses sont équilibrées ?

<details><summary>Réponse</summary>

Non. Il faut une pile, donc c'est le travail du parser.

</details>

### En une phrase

Le scanner est une machine qui mange des caractères et recrache des mots étiquetés, en prenant toujours le mot le plus long possible.

## Key points

- Lexème = texte. Token = catégorie. Motif = règle (une expression régulière).
- Le scanner supprime les espaces et les commentaires et signale les caractères invalides.
- Fichier Flex : déclarations, puis `%%`, règles, puis `%%`, code utilisateur.
- La plus longue correspondance gagne. En cas d'égalité, la première règle. L'entrée non reconnue est recopiée.
- `yytext`, `yyleng`, `yylex()`, `yyin`, `yylval`.
- Le scanner ne peut pas vérifier les parenthèses équilibrées : c'est le travail du parser.

## Cards

Q: Token, lexème et motif ?
A: Un lexème est le texte reconnu. Le token est sa catégorie. Le motif est l'expression régulière qui le décrit.

Q: Le scanner peut-il vérifier que les parenthèses sont équilibrées ?
A: Non. Il faut une pile, donc c'est le travail du parser.

Q: Quelles sont les trois sections d'un fichier Flex ?
A: Déclarations et définitions, règles, code utilisateur, séparées par %%.

Q: Quelle règle Flex choisit-il quand plusieurs correspondent ?
A: Celle qui reconnaît l'entrée la plus longue. En cas d'égalité, la première du fichier.

Q: Que devient dans Flex l'entrée qui ne correspond à aucune règle ?
A: Elle est recopiée en sortie sans changement.

Q: Que sont yytext et yyleng ?
A: Le texte reconnu et sa longueur.

Q: Pourquoi mettre les règles des mots-clés avant celle des identificateurs ?
A: À longueur égale, la première règle gagne, donc `if` est renvoyé comme IF et non comme identificateur.

Q: Pourquoi %option noyywrap ?
A: Elle dit à Flex de ne pas appeler yywrap() en fin d'entrée, ce qui évite l'erreur de fonction manquante.

Q: Comment transforme-t-on une expression régulière en automate de scanner ?
A: La construction de Thompson donne un AFN, qui est déterminisé en AFD.

## Quiz

### Le texte est `iffy` et les règles sont `"if"` d'abord et l'expression des identificateurs ensuite. Que renvoie-t-on ?
- [ ] IF
- [x] IDENT
- [ ] Une erreur
> La règle des identificateurs reconnaît 4 caractères, `"if"` seulement 2. La plus longue correspondance gagne.

### Pour le texte `if`, les deux règles reconnaissent 2 caractères. Laquelle gagne ?
- [x] La première règle du fichier
- [ ] La dernière règle
- [ ] Aucune
> En cas d'égalité, la première règle gagne.

### Quelle expression régulière décrit un entier non signé ?
- [ ] `[0-9]*`
- [x] `[0-9]+`
- [ ] `[0-9]?`
> `*` reconnaît aussi la chaîne vide, qui n'est pas un nombre.

### Que ne fait pas le scanner ?
- [ ] Supprimer les commentaires
- [ ] Signaler les caractères inconnus
- [x] Vérifier que les parenthèses sont équilibrées
> Cela demande une pile, donc c'est fait par le parser.

## Practice

1. Écris les tokens de `if (x > 10) y = 3.14;`.
   <details><summary>Solution</summary>

   `if` (mot-clé), `(` (ponctuation), `x` (identificateur), `>` (opérateur), `10` (entier), `)` (ponctuation), `y` (identificateur), `=` (affectation), `3.14` (réel), `;` (point-virgule).

   </details>

2. Écris un ensemble de règles Flex qui compte les lignes et les mots d'un texte.
   <details><summary>Solution</summary>

   ```
   %{
   int lines = 0, words = 0;
   %}
   %option noyywrap
   %%
   \n          { lines++; }
   [a-zA-Z]+   { words++; }
   .           ;
   %%
   int main() { yylex(); printf("%d lines, %d words\n", lines, words); return 0; }
   ```

   </details>
