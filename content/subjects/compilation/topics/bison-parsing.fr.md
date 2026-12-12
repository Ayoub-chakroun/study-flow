---
id: bison-parsing
title: Bison, construire un parser avec Flex
lang: fr
---

## Learn

### Ce que fait Bison

**Bison** génère un parser en C à partir d'une grammaire avec des actions. Le parser est de la famille **LALR(1)** (ascendant, 1 symbole de prévision). La fonction C générée est `yyparse()`.

- `yyparse()` demande à `yylex()` le token suivant chaque fois qu'elle en a besoin.
- `yylex()` peut être écrite à la main ou générée par Flex.
- `yyparse()` renvoie **0** si l'entrée est correcte et **1** s'il y a eu une erreur de syntaxe.
- La valeur d'un token circule dans la variable globale `yylval` (un `int` par défaut).

### Étapes de construction

```
bison -d parser.y        # crée parser.tab.c et parser.tab.h (codes des tokens)
flex scan.l              # crée lex.yy.c
gcc -o compiler parser.tab.c lex.yy.c
./compiler < source.txt
```

L'option `-d` crée `parser.tab.h`, que le fichier Flex inclut (`#include "parser.tab.h"`) pour que les deux outils partagent les noms des tokens. Si gcc se plaint de `yywrap`, utilise `%option noyywrap` dans le fichier Flex.

### Le fichier Bison

```
%{
#include <stdio.h>
int yylex(void);
int yyerror(char *s);
%}
%token NB
%left '+' '-'
%left '*' '/'
%%
input : expr '\n'      { printf("Result = %d\n", $1); }
      ;
expr  : expr '+' expr  { $$ = $1 + $3; }
      | expr '-' expr  { $$ = $1 - $3; }
      | expr '*' expr  { $$ = $1 * $3; }
      | expr '/' expr  { $$ = $1 / $3; }
      | '(' expr ')'   { $$ = $2; }
      | NB             { $$ = $1; }
      ;
%%
int yyerror(char *s) { fprintf(stderr, "syntax error\n"); return 1; }
int main(void) { return yyparse(); }
```

1. **Déclarations** dans `%{ ... %}` (code C), puis les déclarations `%token`, l'axiome `%start` s'il n'est pas la première règle, et les déclarations de priorité.
2. **Règles** : `Tete : corps { action } | autre corps { action } ;`. Un corps vide est une production ε.
3. **Code utilisateur** : `main`, `yyerror`, fonctions utilitaires.

### $$ et $1, $2, ...

Dans une action, `$$` est la valeur de la partie gauche de la règle. `$1`, `$2`, `$3` sont les valeurs des symboles de la partie droite, de gauche à droite. Pour `expr '+' expr`, l'action `$$ = $1 + $3;` additionne les deux opérandes. `$2` est le token `+` lui-même.

Avec cette grammaire, `3 + 5 * 2` donne 13 et `(3 + 5) * 2` donne 16. Une mauvaise entrée comme `3 + * 2` affiche `syntax error`, et `yyparse()` renvoie 1.

### Priorités et conflits

Une grammaire ambiguë comme `expr -> expr + expr | expr * expr` a des **conflits décalage/réduction** (shift/reduce). Après avoir lu `3 + 5` avec `*` ensuite, le parser doit-il réduire `3 + 5` ou décaler `*` ?

Les déclarations `%left '+' '-'` et `%left '*' '/'` tranchent. Les opérateurs déclarés plus tard sont plus prioritaires, et `%left` signifie associatif à gauche. Sans elles, Bison signale 16 conflits décalage/réduction pour la grammaire ci-dessus.

### Types des valeurs avec %union

Par défaut, toutes les valeurs sont des `int`. Pour transporter d'autres types, on déclare une union et on attache des types aux tokens et aux non-terminaux :

```
%union { int num; char *str; }
%token <num> NB
%token <str> ID
%type <num> expr
```

Dans le fichier Flex, on fixe la valeur avant de renvoyer le token, par exemple `{entier} { yylval = atoi(yytext); return NB; }`.

### Flex et Bison ensemble : exemple du TP6

```
chiffre [0-9]
entier  {chiffre}+
%%
somme     return SOMME;
produit   return PRODUIT;
{entier}  { yylval = atoi(yytext); return NOMBRE; }
[ \t]+    ;
"$"       return FIN;
.         printf("ERREUR ligne %d: %c inconnu\n", nblignes, yytext[0]);
```

Flex renvoie un code de token à Bison et met le nombre dans `yylval`. Les règles de Bison utilisent ensuite `$1`, `$2` pour le lire.

## Learn (beginner)

### Deux ouvriers

Flex est l'ouvrier qui découpe le texte en mots. Bison est l'ouvrier qui vérifie la grammaire et calcule. Flex passe chaque mot à Bison par `yylex()`, et Bison demande « mot suivant, s'il te plaît » par `yyparse()`.

### Les numéros $

Pense à une recette : `expr '+' expr` a trois ingrédients. `$1` est le premier ingrédient, `$2` le signe plus, `$3` le second ingrédient. `$$` est le plat que tu prépares. Pour l'addition, le plat est `$1 + $3`.

### Pourquoi déclarer les priorités ?

En lisant `3 + 5 * 2`, tu sais qu'il faut multiplier d'abord. Une grammaire ne le sait pas si tu ne le lui dis pas. `%left '*'` déclaré après `%left '+'` dit « la multiplication est plus forte ».

### Vérifie-toi

Que renvoie yyparse() ?

<details><summary>Réponse</summary>

0 si l'entrée est syntaxiquement correcte, 1 s'il y a eu une erreur.

</details>

### En une phrase

Bison transforme une grammaire et de petites actions en C en un parser qui demande ses mots au scanner Flex.

## Key points

- Bison : générateur de parser LALR(1). `yyparse()` appelle `yylex()`. Renvoie 0 si correct, 1 si erreur.
- Construction : `bison -d`, `flex`, puis `gcc` sur `parser.tab.c` et `lex.yy.c`.
- Fichier : déclarations, `%%`, règles avec actions, `%%`, code utilisateur.
- `$$` est la valeur de la partie gauche. `$1`, `$2` ... sont les valeurs de la partie droite.
- `%left`, `%right` fixent les priorités et règlent les conflits décalage/réduction.
- `%union` et `%type` donnent aux valeurs d'autres types que `int`.

## Cards

Q: Que génère Bison ?
A: Un parser en C (`yyparse()`) à partir d'une grammaire avec des actions. Il est LALR(1), ascendant.

Q: Que renvoie yyparse() ?
A: 0 si l'entrée est syntaxiquement correcte, 1 s'il y a eu une erreur.

Q: Que fait l'option -d de bison ?
A: Elle crée un en-tête .tab.h avec les codes des tokens, pour que Flex puisse l'inclure.

Q: Signification de $$ et $1 dans une action ?
A: $$ est la valeur de la partie gauche. $1 est la valeur du premier symbole de la partie droite.

Q: Qu'est-ce que yylval ?
A: La variable globale où le scanner met la valeur du token qu'il renvoie. Son type est int par défaut.

Q: Que fait %left '*' ?
A: Elle déclare * associatif à gauche et fixe sa priorité, ce qui règle les conflits décalage/réduction.

Q: Comment écrit-on une production vide en Bison ?
A: Avec un corps vide : `X : ;` ou une alternative vide après une barre.

Q: Quelles sections y a-t-il dans un fichier Bison ?
A: Les déclarations (code C et tokens), les règles, et le code utilisateur, séparées par %%.

Q: Que fait %union ?
A: Elle déclare les types C que peuvent avoir les valeurs des symboles, utilisés avec %token <type> et %type <type>.

## Quiz

### Dans `expr : expr '+' expr { $$ = $1 + $3; }`, qu'est-ce que $3 ?
- [ ] Le token plus
- [x] La valeur du second expr
- [ ] La valeur de toute la règle
> $2 est '+', $3 est le troisième symbole.

### Quelle valeur yyparse() renvoie-t-elle pour une entrée correcte ?
- [x] 0
- [ ] 1
- [ ] Le résultat de l'expression
> 1 signifie une erreur de syntaxe.

### Pourquoi écrit-on `bison -d` ?
- [ ] Pour déboguer la grammaire
- [x] Pour produire l'en-tête avec les codes des tokens pour Flex
- [ ] Pour supprimer les anciens fichiers
> Flex inclut parser.tab.h.

### De quoi le parser a-t-il besoin pour choisir entre réduire 3 + 5 et décaler * ?
- [ ] De plus de mémoire
- [x] De déclarations de priorité
- [ ] D'un second scanner
> Les lignes `%left` règlent le conflit.

## Practice

1. Écris une règle Bison qui multiplie deux nombres et une qui rend les parenthèses transparentes.
   <details><summary>Solution</summary>

   ```
   expr : expr '*' expr { $$ = $1 * $3; }
        | '(' expr ')'  { $$ = $2; }
        ;
   ```

   `$2` est la valeur entre les parenthèses.

   </details>

2. Écris les commandes pour construire une calculatrice à partir de `calc.l` et `calc.y`.
   <details><summary>Solution</summary>

   ```
   bison -d calc.y
   flex calc.l
   gcc -o calc calc.tab.c lex.yy.c
   ./calc < input.txt
   ```

   </details>
