---
id: duality
title: La dualité en programmation linéaire
lang: fr
---

## Learn

Chaque PL, appelé le **primal** (P), a un jumeau appelé son **dual** (D). Le dual est construit uniquement à partir des données du primal. Les deux ont la même valeur optimale, donc on peut résoudre celui qui est le plus facile.

### Signification du dual

Le dual cherche la meilleure combinaison des seconds membres des contraintes qui donne la meilleure **borne** possible sur l'objectif. Pour un primal de maximisation, il donne la meilleure borne supérieure.

### Règles de dualisation

| Primal (max) | Dual (min) |
| --- | --- |
| coefficients de l'objectif $c_j$ | seconds membres des contraintes duales |
| seconds membres $b_i$ | coefficients de l'objectif dual |
| contrainte $i$ de type $\le$ | variable $y_i \ge 0$ |
| contrainte $i$ de type $=$ | variable $y_i$ libre |
| variable $x_j \ge 0$ | contrainte $j$ de type $\ge$ |
| matrice $A$ | matrice transposée $A^T$ |

Pour un primal de minimisation, les rôles du max et du min s'échangent, et les contraintes $\ge$ donnent $y_i \ge 0$.

### Exemple : l'usine

Primal :

- $\max Z = 50x_1 + 60x_2$
- $2x_1 + 2x_2 \le 10$
- $9x_1 + 4x_2 \le 36$
- $x_1 + 2x_2 \le 8$
- $x_1, x_2 \ge 0$

Dual, avec une variable $y_i$ par contrainte du primal :

- $\min W = 10y_1 + 36y_2 + 8y_3$
- $2y_1 + 9y_2 + y_3 \ge 50$
- $2y_1 + 4y_2 + 2y_3 \ge 60$
- $y_1, y_2, y_3 \ge 0$

### Propriétés clés

- **Dualité faible** : pour des points réalisables, $Z \le W$ (primal de maximisation).
- **Dualité forte** : si un problème a un optimum, l'autre aussi, et les valeurs optimales sont égales.
- La variable $y_i$ est le **prix fictif** (prix dual) de la ressource $i$ : de combien $Z$ augmente pour une unité de plus de cette ressource.

Pour l'usine, le dual optimal est $y = (20, 0, 10)$ avec $W = 10 \cdot 20 + 8 \cdot 10 = 280$. C'est égal à l'optimum du primal $Z = 280$. Ce sont les valeurs de la dernière ligne $Z$ du tableau du simplexe, sous $e_1$, $e_2$, $e_3$.

Lecture : un kg de plus de matière $p$ vaut 20 D. Une heure de plus de machine $m$ vaut 10 D. Un kg de plus de $q$ vaut 0, car $q$ n'est pas épuisée.

### Écarts complémentaires

À l'optimum, pour chaque couple (contrainte, variable) :

- si une contrainte du primal n'est **pas saturée**, sa variable duale vaut 0 ($q$ a un écart de 6, donc $y_2 = 0$) ;
- si une variable duale est $> 0$, sa contrainte du primal est saturée ($y_1, y_3 > 0$, donc $p$ et $m$ sont saturées) ;
- la même chose vaut dans l'autre sens, entre variables du primal et contraintes du dual.

Cela permet de trouver la solution d'un problème à partir de l'autre.

### Erreurs fréquentes

- Oublier d'échanger max et min.
- Mal transposer la matrice.

## Learn (beginner)

### Les deux faces d'une même pièce

Le propriétaire de l'usine demande : « Combien d'unités dois-je fabriquer ? » C'est le primal.

Un acheteur demande : « Quel est le prix le plus bas que je peux proposer pour les matières et le temps machine de l'usine ? » Le propriétaire ne doit pas y perdre par rapport à la production. C'est le dual. Les variables de l'acheteur sont des prix.

Au meilleur point, les deux questions donnent le même nombre : 280.

### Comment construire le dual

Suis le tableau, étape par étape.

1. Max devient min.
2. Chaque contrainte du primal devient une variable duale.
3. Chaque variable du primal devient une contrainte duale.
4. Les bénéfices $50, 60$ passent aux seconds membres. Les limites $10, 36, 8$ passent dans l'objectif.
5. Retourne le tableau des nombres : les lignes deviennent des colonnes.

### Les prix fictifs

La réponse duale $(20, 0, 10)$ dit combien vaut chaque ressource.

- La matière $p$ est précieuse : 20 D par kg supplémentaire.
- Le temps machine est précieux : 10 D par heure supplémentaire.
- La matière $q$ ne vaut rien de plus, car il en reste déjà 6 kg.

### Pourquoi le reste a un prix nul

Si tu n'épuises pas une ressource, en avoir plus ne change rien. Son prix est donc 0. C'est le principe des écarts complémentaires en mots simples.

### Erreurs des étudiants

- Confondre quelle ligne du tableau devient quelle contrainte duale.
- S'attendre à ce que les deux réponses diffèrent. Elles sont toujours égales à l'optimum.

### Vérifie-toi

Que deviennent $c$ et $b$ dans le dual ?

<details><summary>Réponse</summary>

Ils échangent leurs rôles : $b$ devient l'objectif et $c$ devient le second membre.

</details>

### En une phrase

Le dual transforme « combien fabriquer » en « combien vaut chaque ressource », et les deux donnent la même valeur optimale.

## Key points

- Chaque PL a un dual construit à partir des mêmes données.
- Max devient min. $c$ et $b$ échangent leurs rôles. $A$ est transposée.
- Dualité faible : $Z \le W$. Dualité forte : égalité à l'optimum.
- Les variables duales sont les prix fictifs des ressources.
- Écarts complémentaires : une contrainte non saturée a une variable duale nulle.
- Usine : $y = (20, 0, 10)$, $W = 280$.

## Cards

Q: Quel est le dual d'une maximisation avec des contraintes $\le$ ?
A: Une minimisation avec des contraintes $\ge$ et des variables positives.

Q: Que deviennent $c$ et $b$ dans le dual ?
A: Ils échangent leurs rôles : $b$ devient l'objectif et $c$ devient le second membre.

Q: À quoi est égale la matrice du dual ?
A: À la transposée $A^T$ de la matrice du primal.

Q: Dualité forte ?
A: Si un problème a une solution optimale, l'autre aussi, avec la même valeur optimale.

Q: Dualité faible ?
A: Toute valeur réalisable du dual est une borne supérieure de toute valeur réalisable du primal (maximisation).

Q: Qu'est-ce qu'un prix fictif ?
A: Le gain sur l'objectif pour une unité de plus d'une ressource, égal à la variable duale.

Q: Écarts complémentaires ?
A: Une contrainte non saturée a une variable duale nulle, et une variable duale positive signifie une contrainte saturée.

Q: Optimum du dual de l'usine ?
A: $y = (20, 0, 10)$ avec $W = 280$.

## Quiz

### Le primal est un $\max$ avec trois contraintes $\le$ et deux variables. Combien de variables et de contraintes dans le dual ?
- [ ] 2 variables et 3 contraintes
- [x] 3 variables et 2 contraintes
- [ ] 3 variables et 3 contraintes
> Une variable duale par contrainte du primal, une contrainte duale par variable du primal.

### Quel est l'objectif dual pour l'usine ?
- [ ] $\min 50y_1 + 60y_2$
- [x] $\min 10y_1 + 36y_2 + 8y_3$
- [ ] $\max 10y_1 + 36y_2 + 8y_3$
> Les limites $b$ deviennent l'objectif, et le sens devient min.

### La matière $q$ a 6 kg inutilisés. Quel est son prix fictif ?
- [x] 0
- [ ] 6
- [ ] 36
> Une ressource non épuisée n'a pas de valeur supplémentaire.

### À l'optimum, $Z$ et $W$ sont :
- [ ] $Z < W$
- [x] Égaux
- [ ] $Z > W$
> Dualité forte : les deux valeurs optimales sont les mêmes.

## Practice

1. Écris le dual de $\min Z = 20x_1 + 40x_2$ avec $2x_1 + x_2 \ge 16$, $x_1 + x_2 \ge 12$, $x_1 + 3x_2 \ge 18$ et $x_1, x_2 \ge 0$.
   <details><summary>Solution</summary>

   $\max W = 16y_1 + 12y_2 + 18y_3$ avec $2y_1 + y_2 + y_3 \le 20$, $y_1 + y_2 + 3y_3 \le 40$ et $y \ge 0$.

   </details>

2. Vérifie que $y = (20, 0, 10)$ est réalisable pour le dual de l'usine.
   <details><summary>Solution</summary>

   Première contrainte : $40 + 0 + 10 = 50 \ge 50$. Deuxième : $40 + 0 + 20 = 60 \ge 60$. Les deux sont vérifiées avec égalité. $W = 200 + 0 + 80 = 280$.

   </details>
