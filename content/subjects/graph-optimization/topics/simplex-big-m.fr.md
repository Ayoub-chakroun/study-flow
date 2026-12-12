---
id: simplex-big-m
title: Méthode du grand M et cas particuliers du simplexe
lang: fr
---

## Learn

Le simplexe simple part des variables d'écart. Cela ne marche que si toutes les contraintes sont $\le$ avec $b \ge 0$. Avec une contrainte $\ge$ ou $=$, poser $x_1 = x_2 = 0$ viole la positivité, donc il n'y a pas de base de départ. La solution est d'ajouter des **variables artificielles** et de les chasser avec une pénalité énorme $M$.

### Étape 1 : rendre chaque $b$ positif

Si un second membre est négatif, on multiplie toute la contrainte par $-1$ et on inverse le signe :

$$
-9x_1 - 3x_2 \ge -27 \;\Longrightarrow\; 9x_1 + 3x_2 \le 27
$$

### Étape 2 : forme standard avec variables artificielles

| Contrainte | On ajoute | Exemple |
| --- | --- | --- |
| $\le b$ | $+$ écart | $9x_1 + 3x_2 + x_4 = 27$ |
| $\ge b$ | $-$ surplus $+$ artificielle | $2x_1 + 2x_2 - x_3 + t_1 = 8$ |
| $= b$ | $+$ artificielle | $x_2 + t_2 = 3$ |

Chaque variable artificielle $t_i$ entre dans $Z$ avec une pénalité qui la rend très mauvaise :

- **Max** : $-Mt_i$. Exemple : $\max Z = 4x_1 + 5x_2 - Mt_1 - Mt_2$.
- **Min** : $+Mt_i$. Exemple : $\min Z = 24x_1 + 20x_2 + Mt_1 + Mt_2$.

$M$ est un nombre plus grand que tout le reste, donc le simplexe élimine les $t_i$ en premier. La base de départ est formée des écarts des lignes $\le$ et des $t_i$ des autres lignes.

### Étape 3 : dérouler le simplexe avec M dans les nombres

$Z_j$ et $C_j - Z_j$ contiennent maintenant $M$. Pour les comparer, on regarde d'abord la partie en $M$ : $5 + 3M$ est plus grand que $4 + 2M$, car $3M > 2M$.

**Exemple du cours (max).** $\max Z = 4x_1 + 5x_2$, s.c. $2x_1 + 2x_2 \ge 8$, $x_2 = 3$, $9x_1 + 3x_2 \le 27$.

Premier tableau : base $t_1, t_2, x_4$ avec $C_B = -M, -M, 0$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $t_1$ | $t_2$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $-M$ | $t_1$ | 8 | 2 | 2 | -1 | 0 | 1 | 0 |
| $-M$ | $t_2$ | 3 | 0 | 1 | 0 | 0 | 0 | 1 |
| 0 | $x_4$ | 27 | 9 | 3 | 0 | 1 | 0 | 0 |
| | $Z_j$ | $-11M$ | $-2M$ | $-3M$ | $M$ | 0 | $-M$ | $-M$ |
| | $C_j - Z_j$ | | $4+2M$ | $5+3M$ | $-M$ | 0 | 0 | 0 |

Le chemin des itérations :

1. $x_2$ entre ($5 + 3M$ est le plus grand). Rapports $8/2 = 4$, $3/1 = 3$, $27/3 = 9$ : $t_2$ sort. Point $(0, 3)$.
2. $x_1$ entre ($4 + 2M$). Rapports $2/2 = 1$, $18/9 = 2$ : $t_1$ sort. Point $(1, 3)$, $Z = 19$. Les deux variables artificielles ont disparu.
3. $x_3$ entre ($C_j - Z_j = 2$). Seule la ligne $x_4$ a un coefficient positif : $x_4$ sort. Point $(2, 3)$.

Final : $x_1 = 2$, $x_2 = 3$, $x_3 = 2$, $Z = 23$, et tous les $C_j - Z_j \le 0$.

<details><summary>Vérifie-toi : pourquoi x2 = 3 est-elle traitée avec une variable artificielle et non un écart ?</summary>

Une égalité n'a pas de place pour un écart : rien ne peut « rester ». Mais $x_2 = 0$ au départ violerait $x_2 = 3$, donc il faut une artificielle $t_2$ pour démarrer le tableau.

</details>

### Minimisation avec le grand M

Exemple du cours : $\min Z = 24x_1 + 20x_2$, s.c. $x_1 + x_2 \ge 30$, $x_1 + 2x_2 \ge 40$.

1. Premiers $C_j - Z_j$ : $24 - 2M$, $20 - 3M$, $M$, $M$. Le plus négatif est $20 - 3M$ : $x_2$ entre. Rapports $30$ et $20$ : $t_2$ sort.
2. Maintenant $C_j - Z_j$ vaut $14 - M/2$ sous $x_1$ et $10 - M/2$ sous $x_4$. Le plus négatif est $10 - M/2$ : $x_4$ entre, $t_1$ sort.
3. Dernière ligne : $4, 0, 20, 0$. Rien de négatif : optimal.

Réponse : $x_1 = 0$, $x_2 = 30$, $Z = 600$.

### Cas particuliers

| Ce qu'on voit dans le tableau | Signification |
| --- | --- |
| Une variable artificielle reste en base avec une valeur $> 0$ à la fin | **Pas de solution réalisable** |
| Une colonne pourrait entrer, mais tous ses coefficients sont $\le 0$ (pas de rapport) | **Non borné** : $Z \to +\infty$ (max) |
| À l'optimum, une variable **hors base** a $C_j - Z_j = 0$ | **Infinité de solutions optimales** |

**Solutions multiples (cours).** $\max Z = x_1 - x_2$ avec $-2x_1 + x_2 \le 4$, $x_1 - x_2 \le 4$, $x_1 + x_2 \le 10$. Le premier optimum est $(4, 0)$ avec $Z = 4$. La variable hors base $x_2$ a $C_j - Z_j = 0$. La faire entrer donne $(7, 3)$, aussi avec $Z = 4$. Tout point du segment entre les deux est optimal.

**Non borné (cours).** $\max Z = 10x_1 + 14x_2$ avec $x_1 + x_2 \ge 12$, $x_1 \ge 8$, $x_2 \le 6$. Rien n'empêche $x_1$ de croître. Dans le tableau, la colonne de $C_j - Z_j = 10$ a les coefficients $(0, -1, -1)$ : pas de variable sortante, donc le maximum est $+\infty$.

### Erreurs fréquentes

- Écrire $+Mt$ dans un problème de max (il faut $-Mt$), ou $-Mt$ dans un problème de min.
- Oublier la variable de surplus : une ligne $\ge$ demande $-x_3$ **et** $+t_1$.
- Comparer $4 + 2M$ et $5 + 3M$ par les constantes. Comparer d'abord la partie en $M$.
- Utiliser la règle du max (plus grand positif) dans un problème de min.

## Learn (beginner)

### Pourquoi il faut une astuce

Le simplexe part toujours du sommet où toutes les vraies variables valent 0. Pour $x_1 + x_2 \le 30$, pas de problème : rien n'est utilisé, donc l'écart vaut 30. Mais pour $x_1 + x_2 \ge 30$, ne rien faire **n'est pas permis** : il faut atteindre au moins 30. Le sommet « ne rien faire » est donc hors de la région réalisable, et le simplexe n'a pas d'endroit où démarrer.

### L'astuce : une aide fictive

On invente une variable d'aide $t$ qui fait semblant de combler le manque au départ : $x_1 + x_2 - x_3 + t = 30$. Avec $x_1 = x_2 = x_3 = 0$, l'aide vaut $t = 30$, et l'équation est vérifiée.

Mais $t$ est fictive. Elle doit disparaître de la réponse finale. On la rend donc terriblement chère : une pénalité $M$, un nombre plus grand que tout le reste du problème. Le simplexe déteste payer $M$, donc il chasse $t$ de la base dès qu'il peut.

### Trois types de contrainte, trois recettes

- $\le$ : ajouter un écart. Terminé.
- $\ge$ : soustraire un surplus (l'excédent au-dessus du minimum), puis ajouter une aide $t$.
- $=$ : ajouter seulement une aide $t$.

### Lire les nombres avec M

$M$ est énorme, donc $3M$ l'emporte sur $2M$ quelles que soient les constantes. Quand tu compares $5 + 3M$ et $4 + 2M$, regarde d'abord le $M$. Les constantes ne servent qu'à départager une égalité.

### Lire la fin

- Toutes les aides parties et plus de colonne améliorante : tu as l'optimum.
- Une aide encore positive à la fin : le problème n'a **pas de solution**. Les contraintes se contredisent.
- Une colonne veut entrer mais aucune ligne ne peut sortir : le bénéfice peut croître indéfiniment (**non borné**).
- Un zéro dans la dernière ligne sous une variable hors base : il y a **plusieurs** meilleures réponses.

### Vérifie-toi

<details><summary>Quelle pénalité met-on dans Z pour une minimisation : +Mt ou −Mt ?</summary>

$+Mt$. En minimisation, un gros coût positif est mauvais, donc le simplexe élimine $t$.

</details>

<details><summary>De quoi a besoin x2 = 3 : écart, surplus ou artificielle ?</summary>

Seulement d'une variable artificielle.

</details>

### En une phrase

Les contraintes que l'origine ne vérifie pas reçoivent une variable fictive avec une énorme pénalité $M$, et le simplexe la chasse avant de trouver le vrai optimum.

## Key points

- Contrainte $\ge$ : $-$ surplus $+$ artificielle ; contrainte $=$ : $+$ artificielle ; $\le$ : $+$ écart.
- D'abord rendre chaque $b \ge 0$ (multiplier par $-1$ et inverser le signe).
- Pénalité : $-Mt$ en max, $+Mt$ en min.
- Comparer les expressions avec $M$ d'abord par la partie en $M$.
- Variable artificielle encore positive à la fin : pas de solution réalisable.
- Aucun coefficient positif dans la colonne entrante : non borné.
- Variable hors base avec $C_j - Z_j = 0$ à l'optimum : solutions multiples.
- Cours : $\max 4x_1 + 5x_2 \to (2, 3), Z = 23$ ; $\min 24x_1 + 20x_2 \to (0, 30), Z = 600$.

## Cards

Q: Pourquoi les contraintes $\ge$ et $=$ demandent-elles des variables artificielles ?
A: Avec toutes les variables à 0 elles sont violées, donc il n'y a pas de base de départ.

Q: Forme standard de $2x_1 + 2x_2 \ge 8$ ?
A: $2x_1 + 2x_2 - x_3 + t_1 = 8$ (surplus $x_3$, artificielle $t_1$).

Q: Forme standard de $x_2 = 3$ ?
A: $x_2 + t_2 = 3$.

Q: Pénalité d'une variable artificielle dans un problème de max ?
A: $-Mt$ dans $Z$.

Q: Pénalité d'une variable artificielle dans un problème de min ?
A: $+Mt$ dans $Z$.

Q: Lequel est le plus grand, $4 + 2M$ ou $5 + 3M$ ?
A: $5 + 3M$, car on compare d'abord la partie en $M$.

Q: Comment le tableau montre-t-il qu'il n'y a pas de solution réalisable ?
A: Une variable artificielle reste en base avec une valeur positive à l'optimum.

Q: Comment le tableau montre-t-il un problème non borné ?
A: Une colonne peut entrer mais n'a aucun coefficient strictement positif, donc aucune variable ne peut sortir.

Q: Comment le tableau montre-t-il des solutions optimales multiples ?
A: Une variable hors base a $C_j - Z_j = 0$ à l'optimum.

## Quiz

### Qu'ajoute-t-on à $x_1 + 2x_2 \ge 40$ ?
- [ ] Un écart seulement
- [x] Un surplus avec $-$ et une artificielle avec $+$
- [ ] Une artificielle seulement
> Une ligne $\ge$ demande les deux : $x_1 + 2x_2 - x_4 + t_2 = 40$.

### Dans un problème de max, la première ligne $C_j - Z_j$ est $4+2M$, $5+3M$, $-M$, 0. Quelle variable entre ?
- [ ] $x_1$
- [x] $x_2$
- [ ] $x_3$
> $3M > 2M$, donc $5 + 3M$ est le plus grand.

### Dans un problème de min, $C_j - Z_j$ vaut $14 - M/2$ sous $x_1$ et $10 - M/2$ sous $x_4$. Laquelle entre ?
- [ ] $x_1$
- [x] $x_4$
- [ ] Aucune, c'est optimal
> Même partie en $M$, donc on compare les constantes : $10 - M/2$ est plus négatif.

### À l'optimum, la variable hors base $x_2$ a $C_j - Z_j = 0$. Que signifie-t-il ?
- [ ] Le problème est non borné
- [x] Il y a plusieurs solutions optimales
- [ ] Il n'y a pas de solution réalisable
> Faire entrer $x_2$ en base change le point mais pas $Z$.

## Practice

1. Écris la forme standard avec le grand M : $\min Z = 3x_1 + 2x_2$, s.c. $x_1 + x_2 \ge 4$, $x_1 \le 3$, $x_1 + 3x_2 = 6$.
   <details><summary>Solution</summary>

   $\min Z = 3x_1 + 2x_2 + Mt_1 + Mt_2$, s.c. $x_1 + x_2 - x_3 + t_1 = 4$, $x_1 + x_4 = 3$, $x_1 + 3x_2 + t_2 = 6$, toutes les variables $\ge 0$. La première base est $t_1, x_4, t_2$.

   </details>

2. Prépare $\max Z = 2x_1 + x_2$ avec $-x_1 - x_2 \ge -5$ pour le simplexe.
   <details><summary>Solution</summary>

   Multiplier par $-1$ : $x_1 + x_2 \le 5$. C'est une ligne $\le$ avec $b \ge 0$, donc un écart suffit : $x_1 + x_2 + x_3 = 5$. Aucune variable artificielle n'est nécessaire.

   </details>

3. Vérifie l'exemple de min du cours sur un graphique : $\min 24x_1 + 20x_2$, $x_1 + x_2 \ge 30$, $x_1 + 2x_2 \ge 40$.
   <details><summary>Solution</summary>

   Les sommets de la région (non bornée) sont $(0, 30)$, $(20, 10)$ et $(40, 0)$. Coûts : $600$, $680$, $960$. Le minimum est $(0, 30)$ avec $Z = 600$, comme avec le simplexe.

   </details>
