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
| À l'optimum, une variable **de base** vaut 0 | **Solution dégénérée** |

**Solutions multiples (cours).** $\max Z = x_1 - x_2$ avec $-2x_1 + x_2 \le 4$, $x_1 - x_2 \le 4$, $x_1 + x_2 \le 10$. Le premier optimum est $(4, 0)$ avec $Z = 4$. La variable hors base $x_2$ a $C_j - Z_j = 0$. La faire entrer donne $(7, 3)$, aussi avec $Z = 4$. Tout point du segment entre les deux est optimal.

**Pas de solution (cours).** $\min Z = -x_1 + x_2$ avec $2x_1 - x_2 \ge -2$, $x_1 - 2x_2 \le -8$, $x_1 + x_2 \le 5$. Rends d'abord chaque $b \ge 0$ : les deux premières lignes deviennent $-2x_1 + x_2 \le 2$ et $-x_1 + 2x_2 \ge 8$. Seule la deuxième a besoin d'une artificielle $t$, et c'est un min, donc $Z$ reçoit $+Mt$.

- $x_2$ entre ($1 - 2M$). Rapports $2$, $4$ et $5$ : l'écart de la ligne 1 sort.
- $x_1$ entre ($1 - 3M$). Rapports $4/3$ et $1$ : l'écart de la ligne 3 sort.
- Plus aucun $C_j - Z_j$ n'est négatif, donc le tableau est final. Mais $t = 1$ est encore en base, donc le problème n'a pas de solution réalisable.

Les diapos du cours ont deux petites coquilles. La forme standard est titrée « Max », mais c'est le même problème de min : les tableaux disent Min, et $+Mt$ est la pénalité d'un min. Dans le deuxième tableau, le $Z_j$ sous $b$ affiche encore $8M$. Il devrait valoir $2 + 4M$.

**Non borné (cours).** $\max Z = 10x_1 + 14x_2$ avec $x_1 + x_2 \ge 12$, $x_1 \ge 8$, $x_2 \le 6$. Rien n'empêche $x_1$ de croître. Dans le tableau, la colonne de $C_j - Z_j = 10$ a les coefficients $(0, -1, -1)$ : pas de variable sortante, donc le maximum est $+\infty$.

### La méthode des deux phases

Le plan du cours cite aussi le simplexe en **deux phases**, et la partie 3 le montre sous forme d'organigramme. Il traite les mêmes lignes $\ge$ et $=$, mais sans symbole $M$ dans les nombres.

- **Phase 1.** Garde la même forme standard avec variables artificielles. Remplace le vrai objectif par $\min W = t_1 + t_2 + \dots$, la somme des variables artificielles. Déroule le simplexe sur $W$.
- **Fin de la phase 1.** Si l'optimum donne $W > 0$, une variable artificielle ne peut pas atteindre 0, donc le problème n'a **pas de solution réalisable**. Si $W = 0$, chaque variable artificielle vaut 0 et la base finale est un départ réalisable.
- **Phase 2.** Supprime les colonnes artificielles, remets le vrai objectif dans la ligne $C_j$, recalcule $Z_j$ et $C_j - Z_j$, et continue à pivoter comme d'habitude.

```mermaid
graph TD
  S[Forme standard avec variables artificielles] --> P1[Phase 1 : min W = somme des artificielles]
  P1 --> Q{W = 0 à l'optimum ?}
  Q -- non --> N[Pas de solution réalisable]
  Q -- oui --> D[Enlever les colonnes artificielles]
  D --> P2[Phase 2 : simplexe sur le vrai Z]
```
<p class="caption">La phase 1 cherche seulement un sommet réalisable. La phase 2 trouve ensuite le meilleur.</p>

Prends l'exemple du cours $\max Z = 4x_1 + 5x_2$ avec $2x_1 + 2x_2 \ge 8$, $x_2 = 3$ et $9x_1 + 3x_2 \le 27$. La phase 1 minimise $W = t_1 + t_2$.

La phase 2 atteint ensuite le même optimum que le grand M, $(2, 3)$ avec $Z = 23$. Les deux méthodes sont toujours d'accord : le grand M fait les deux phases d'un coup, et $M$ joue le rôle de $W$.

<details><summary>Vérifie-toi : la phase 1 finit avec W = 2. Que conclus-tu ?</summary>

Une variable artificielle reste positive même au mieux, donc les contraintes ne peuvent pas toutes être vérifiées. Le problème n'a pas de solution réalisable, et on ne fait pas la phase 2.

</details>

### Ce que demande chaque question d'examen

Les sujets passés posent toujours la même suite de questions. Voici ce que chacune attend.

| Question | Ce qu'il faut écrire |
| --- | --- |
| Mettre le programme sous forme standard | Une équation par contrainte : $+$ écart pour $\le$, $-$ surplus pour $\ge$, rien pour $=$. Toutes les variables $\ge 0$. |
| Peut-on obtenir une solution de base initiale ? Pourquoi ? | Non, dès qu'une ligne est $\ge$ ou $=$. À l'origine, son surplus vaudrait $-b$, qui est négatif. |
| Introduire les variables artificielles | Ajouter $+a_i$ à chaque ligne $\ge$ et $=$. Ajouter $-Ma_i$ (max) ou $+Ma_i$ (min) à $Z$. |
| Première solution de base réalisable | En base : les écarts des lignes $\le$ et les $a_i$, égaux à leur $b$. Hors base : toutes les autres, égales à 0. Donner $Z$. |
| Tableau initial | Une ligne par variable de base, puis la ligne $Z_j$ et la ligne $C_j - Z_j$. |
| Pivoter jusqu'à l'optimum | À chaque itération : variable entrante, variable sortante, le nouveau point et son $Z$. |

Les sujets notent les variables artificielles $a_i$ et les surplus $e_i$. Le cours les note $t_i$ et $x_3, x_4, \dots$. Les deux sont acceptés.

### Calculer la ligne $Z_j$ avec $M$

$Z_j$ est la somme, en descendant la colonne $j$, de « $C_B$ de la ligne fois le coefficient ». Avec $M$ dans $C_B$, garde à part les termes en $M$ et les nombres simples.

Exemple du cours (max), premier tableau : sous $x_2$ la colonne est $(2, 1, 3)$ et $C_B = (-M, -M, 0)$. Donc $Z_2 = -2M - M + 0 = -3M$, et $C_2 - Z_2 = 5 + 3M$.

La case $b$ de la ligne $Z_j$ donne la valeur actuelle de $Z$. Tant qu'elle contient $M$, une variable artificielle est encore en base, et le point n'est pas encore une vraie solution.

<details><summary>Vérifie-toi : premier tableau d'un min, C_B = (M, M), colonne de x1 = (1, 1), c1 = 24. Que vaut C1 − Z1 ?</summary>

$Z_1 = M + M = 2M$, donc $C_1 - Z_1 = 24 - 2M$. C'est négatif, donc $x_1$ peut entrer dans une minimisation.

</details>

### Exemple résolu : un max avec une contrainte $\ge$

**Énoncé.** $\max Z = 3x_1 + 4x_2$ sous les contraintes $x_1 + x_2 \le 10$ (1), $x_1 + 3x_2 \le 18$ (2), $2x_1 + x_2 \ge 8$ (3) et $x_1, x_2 \ge 0$. Résoudre par la méthode du grand $M$ et donner les quantités à produire.

**Étape 1 : forme standard.**

- (1) : $x_1 + x_2 + s_1 = 10$
- (2) : $x_1 + 3x_2 + s_2 = 18$
- (3) : $2x_1 + x_2 - e_3 + a_3 = 8$
- $\max Z = 3x_1 + 4x_2 - Ma_3$

**Étape 2 : pourquoi une variable artificielle.** À l'origine, la ligne (3) sans $a_3$ donne $e_3 = -8$, qui est négatif. Donc $e_3$ ne peut pas démarrer la base, et $a_3$ fait ce travail.

**Étapes 3 à 6 : les tableaux.** Avance avec Suivant d'un tableau au suivant. Le pivot et le $C_j - Z_j$ qui entre sont surlignés.

```steps
step: **Itération 0.** $s_1 = 10$, $s_2 = 18$, $a_3 = 8$ démarrent la base, et $Z = -8M$. $3 + 2M$ est le plus grand, car $2M > M$, donc $x_1$ entre. Rapports : $10/1 = 10$, $18/1 = 18$, $8/2 = 4$. Le plus petit est 4, donc $a_3$ sort. Pivot 2.

| $C_B$ | B | b | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $e_3$ | $a_3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $s_1$ | 10 | 1 | 1 | 1 | 0 | 0 | 0 |
| 0 | $s_2$ | 18 | 1 | 3 | 0 | 1 | 0 | 0 |
| $-M$ | $a_3$ | 8 | <mark>2</mark> | 1 | 0 | 0 | -1 | 1 |
|  | $Z_j$ | $-8M$ | $-2M$ | $-M$ | 0 | 0 | $M$ | $-M$ |
|  | $C_j - Z_j$ |  | <mark>$3 + 2M$</mark> | $4 + M$ | 0 | 0 | $-M$ | 0 |

step: **Itération 1.** Le point est $(4, 0)$ avec $Z = 12$. $a_3$ est partie, donc ce point est réalisable. $x_2$ entre ($5/2$). Rapports : $6/(1/2) = 12$, $14/(5/2) = 5{,}6$, $4/(1/2) = 8$. Donc $s_2$ sort. Pivot $5/2$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $e_3$ | $a_3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $s_1$ | 6 | 0 | 1/2 | 1 | 0 | 1/2 | -1/2 |
| 0 | $s_2$ | 14 | 0 | <mark>5/2</mark> | 0 | 1 | 1/2 | -1/2 |
| 3 | $x_1$ | 4 | 1 | 1/2 | 0 | 0 | -1/2 | 1/2 |
|  | $Z_j$ | 12 | 3 | 3/2 | 0 | 0 | -3/2 | 3/2 |
|  | $C_j - Z_j$ |  | 0 | <mark>5/2</mark> | 0 | 0 | 3/2 | $-3/2 - M$ |

step: **Itération 2.** Le point est $(1{,}2 ;\ 5{,}6)$ avec $Z = 26$. $e_3$ entre ($C_j - Z_j = 1$). Ses coefficients positifs donnent $(16/5)/(2/5) = 8$ et $(28/5)/(1/5) = 28$. Donc $s_1$ sort. Pivot $2/5$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $e_3$ | $a_3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $s_1$ | 16/5 | 0 | 0 | 1 | -1/5 | <mark>2/5</mark> | -2/5 |
| 4 | $x_2$ | 28/5 | 0 | 1 | 0 | 2/5 | 1/5 | -1/5 |
| 3 | $x_1$ | 6/5 | 1 | 0 | 0 | -1/5 | -3/5 | 3/5 |
|  | $Z_j$ | 26 | 3 | 4 | 0 | 1 | -1 | 1 |
|  | $C_j - Z_j$ |  | 0 | 0 | 0 | -1 | <mark>1</mark> | $-1 - M$ |

step: **Itération 3.** Tous les $C_j - Z_j$ sont $\le 0$ : optimal. $x_1 = 6$, $x_2 = 4$, $Z = 34$, et le surplus $e_3 = 8$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $e_3$ | $a_3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $e_3$ | 8 | 0 | 0 | 5/2 | -1/2 | 1 | -1 |
| 4 | $x_2$ | 4 | 0 | 1 | -1/2 | 1/2 | 0 | 0 |
| 3 | $x_1$ | 6 | 1 | 0 | 3/2 | -1/2 | 0 | 0 |
|  | $Z_j$ | 34 | 3 | 4 | 5/2 | 1/2 | 0 | 0 |
|  | $C_j - Z_j$ |  | 0 | 0 | -5/2 | -1/2 | 0 | $-M$ |

```

| Itération | Entre / sort | Point $(x_1, x_2)$ | $Z$ |
| --- | --- | --- | --- |
| 0 | départ | $(0, 0)$, pas encore réel | $-8M$ |
| 1 | $x_1$ / $a_3$ | $(4, 0)$ | 12 |
| 2 | $x_2$ / $s_2$ | $(1{,}2 ;\ 5{,}6)$ | 26 |
| 3 | $e_3$ / $s_1$ | $(6, 4)$ | **34** |

**Réponse.** Produire $x_1 = 6$ et $x_2 = 4$, pour $Z = 34$.

**Vérifie le résultat.** (1) : $6 + 4 = 10$, saturée. (2) : $6 + 12 = 18$, saturée. (3) : $12 + 4 = 16 \ge 8$, avec un surplus $e_3 = 8$, comme dans le tableau. $Z = 18 + 16 = 34$.

### Erreurs fréquentes

- **Écrire $+Ma$ dans un max.** La pénalité doit faire mal : $-Ma$ dans un max, $+Ma$ dans un min.
- **Oublier la variable de surplus.** Une ligne $\ge$ demande $-e$ **et** $+a$. Sans $-e$, la ligne imposerait une égalité.
- **Comparer $4 + 2M$ et $5 + 3M$ par les constantes.** Compare d'abord les parties en $M$. Les constantes ne départagent qu'en cas d'égalité.
- **Utiliser la règle du max dans un min.** Dans un min, le $C_j - Z_j$ le plus négatif entre, et on s'arrête quand aucun n'est négatif.
- **Répondre « non » sans raison.** Pour « peut-on démarrer une base ? », montre la valeur négative : à l'origine, le surplus vaudrait $-b$.
- **S'arrêter dès que les variables artificielles sortent.** Ce point est seulement réalisable. Continue à pivoter tant qu'un $C_j - Z_j$ améliore $Z$.
- **Calculer un rapport sur un coefficient nul ou négatif.** Seuls les coefficients strictement positifs de la colonne entrante donnent un rapport.

### En une phrase

Les lignes que l'origine ne vérifie pas reçoivent une variable artificielle avec une énorme pénalité $M$ ; le simplexe la chasse, puis trouve le vrai optimum.

## Learn (beginner)

### Ce que tu sauras faire

- Mettre sous forme standard un problème avec des contraintes $\ge$ ou $=$, avec surplus et variables artificielles.
- Dire pourquoi le simplexe simple ne peut pas démarrer, et le prouver en une ligne.
- Écrire la première solution de base réalisable et le premier tableau, avec $M$ dedans.
- Pivoter jusqu'à l'optimum, en donnant le point et $Z$ à chaque itération.
- Reconnaître les cas particuliers : pas de solution, non borné, plusieurs optimums.

### Étape 1 : pourquoi le simplexe simple bloque

Le simplexe marche de sommet en sommet de la région réalisable. Il part toujours du sommet où toutes les vraies variables valent 0. On appelle ce sommet l'**origine**, le point $(0, 0)$.

Pour $x_1 + x_2 \le 30$, l'origine convient : tu n'utilises rien, donc il reste 30. Pour $x_1 + x_2 \ge 30$, l'origine casse la règle, car $0 \ge 30$ est faux. C'est comme un club qui exige au moins 30 visites : zéro visite ne compte pas.

<details><summary>Essaie : l'origine est-elle permise pour 3x1 + 2x2 ≥ 6 ? Pour x1 − x2 ≤ 4 ?</summary>

Pour $3x_1 + 2x_2 \ge 6$ : non, car $0 \ge 6$ est faux. Pour $x_1 - x_2 \le 4$ : oui, car $0 \le 4$ est vrai. Seule la première demande l'astuce de cette leçon.

</details>

### Étape 2 : trois sortes de contraintes, trois variables en plus

Chaque inégalité devient une équation en ajoutant une variable qui mesure l'écart.

- Un **écart** $s$ est ce qui reste sous une limite $\le$ : $x_1 + x_2 + s_1 = 30$.
- Un **surplus** $e$ est ce qui dépasse un minimum $\ge$. Il vient avec un signe moins : $x_1 + x_2 - e_1 = 30$.
- Une ligne $=$ n'a pas d'écart, donc elle ne reçoit aucune de ces variables.

Mets maintenant l'origine dans $x_1 + x_2 - e_1 = 30$. Tu obtiens $-e_1 = 30$, donc $e_1 = -30$. Une variable ne peut jamais être négative, donc le surplus ne peut pas démarrer le tableau. C'est la réponse exacte à « peut-on obtenir une solution de base initiale ? ».

<details><summary>Essaie : écris 2x1 + x2 ≥ 8 en équation. Que vaudrait e à l'origine ?</summary>

$2x_1 + x_2 - e = 8$. À l'origine, $-e = 8$, donc $e = -8$. C'est interdit, donc cette ligne ne peut pas démarrer le tableau seule.

</details>

### Étape 3 : l'aide artificielle et sa pénalité

Une **variable artificielle** $a$ est une fausse aide qui comble l'écart au départ : $x_1 + x_2 - e_1 + a_1 = 30$. À l'origine, $a_1 = 30$, et toutes les variables sont positives. Chaque ligne $\ge$ et chaque ligne $=$ en reçoit une. Le cours la note aussi $t$.

L'aide est fausse, donc elle doit avoir disparu à la fin. On lui donne un coût énorme $M$, plus grand que tous les nombres du problème. Pense à une amende de stationnement d'un million : tu bouges la voiture dès que tu peux.

- Dans un **max** : ajoute $-Ma$ à $Z$, car elle mange le profit.
- Dans un **min** : ajoute $+Ma$ à $Z$, car elle ajoute du coût.

<details><summary>Essaie : écris Z pour min Z = 10x1 + 15x2 avec deux variables artificielles.</summary>

$\min Z = 10x_1 + 15x_2 + Ma_1 + Ma_2$. C'est un signe plus, car une minimisation déteste un gros coût et va chasser $a_1$ et $a_2$.

</details>

### Étape 4 : le premier tableau

La première **base** est la liste des variables qui ne sont pas nulles au départ. Elle contient l'écart de chaque ligne $\le$ et la variable artificielle de chaque autre ligne. Ce sont les variables **de base**. Toutes les autres sont **hors base**, et elles valent 0.

Exemple : $\min Z = 10x_1 + 15x_2$, avec $x_1 + x_2 \ge 8$ et $x_1 + 3x_2 \ge 12$. En base : $a_1 = 8$ et $a_2 = 12$. Hors base : $x_1 = x_2 = e_1 = e_2 = 0$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $a_1$ | $a_2$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $M$ | $a_1$ | 8 | 1 | 1 | -1 | 0 | 1 | 0 |
| $M$ | $a_2$ | 12 | 1 | 3 | 0 | -1 | 0 | 1 |
| | $Z_j$ | $20M$ | $2M$ | $4M$ | $-M$ | $-M$ | $M$ | $M$ |
| | $C_j - Z_j$ | | $10 - 2M$ | $15 - 4M$ | $M$ | $M$ | 0 | 0 |

Ligne par ligne : la colonne $C_B$ contient le coût de chaque variable de base, ici $M$ et $M$. Sous $x_1$, $Z_1 = M \times 1 + M \times 1 = 2M$, donc $C_1 - Z_1 = 10 - 2M$. La case $b$ de la ligne $Z_j$ vaut $8M + 12M = 20M$, la valeur actuelle de $Z$.

<details><summary>Essaie : vérifie la colonne de x2. Que valent Z2 et C2 − Z2 ?</summary>

$Z_2 = M \times 1 + M \times 3 = 4M$, donc $C_2 - Z_2 = 15 - 4M$. Tu multiplies chaque coefficient par le $C_B$ de sa propre ligne.

</details>

### Étape 5 : qui entre, en comparant des nombres avec M

$M$ est énorme, donc la partie en $M$ décide. $15 - 4M$ est plus négatif que $10 - 2M$, car $-4M$ est bien plus bas que $-2M$. Les constantes ne comptent que si les parties en $M$ sont égales.

- **Max** : le $C_j - Z_j$ positif le plus grand entre. On s'arrête quand tous sont $\le 0$.
- **Min** : le $C_j - Z_j$ le plus négatif entre. On s'arrête quand tous sont $\ge 0$.

Dans l'exemple, c'est un min, donc $x_2$ entre avec $15 - 4M$.

<details><summary>Essaie : dans un max, lequel est le plus grand, 6 + 3M ou 8 + 2M ?</summary>

$6 + 3M$, car $3M > 2M$ et $M$ est énorme. Le 8 ne compte pas ici.

</details>

### Étape 6 : qui sort, et le nouveau tableau

Pour chaque ligne qui a un coefficient **strictement positif** dans la colonne entrante, divise $b$ par ce coefficient. La ligne du plus petit rapport sort. Son coefficient dans la colonne entrante est le **pivot**.

Dans l'exemple : rapports $8/1 = 8$ et $12/3 = 4$. Donc $a_2$ sort, et le pivot vaut 3.

Divise la ligne du pivot par le pivot. Chaque autre case $a$ suit la **règle du rectangle** : $a' = a - (b \times c) / \text{pivot}$. Ici $b$ est dans la ligne du pivot, dans la colonne de $a$. Et $c$ est dans la colonne du pivot, dans la ligne de $a$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $a_1$ | $a_2$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $M$ | $a_1$ | 4 | 2/3 | 0 | -1 | 1/3 | 1 | -1/3 |
| 15 | $x_2$ | 4 | 1/3 | 1 | 0 | -1/3 | 0 | 1/3 |
| | $Z_j$ | $60 + 4M$ | $5 + \frac{2}{3}M$ | 15 | $-M$ | $-5 + \frac{1}{3}M$ | $M$ | $5 - \frac{1}{3}M$ |
| | $C_j - Z_j$ | | $5 - \frac{2}{3}M$ | 0 | $M$ | $5 - \frac{1}{3}M$ | 0 | $-5 + \frac{4}{3}M$ |

Ligne par ligne : la ligne $x_2$ est l'ancienne ligne $a_2$ divisée par 3. Dans la ligne $a_1$, sous $x_1$ : $1 - (1 \times 1)/3 = 2/3$. Sous $b$ : $8 - (12 \times 1)/3 = 4$. Le $C_B$ de la nouvelle ligne est 15, le coût de $x_2$.

<details><summary>Essaie : dans la ligne a1, calcule la nouvelle case e2 avec la règle du rectangle.</summary>

Ancienne valeur 0. Dans la ligne du pivot, colonne $e_2$ : $b = -1$. Dans la colonne du pivot, ligne $a_1$ : $c = 1$. Donc $0 - (-1 \times 1)/3 = 1/3$, comme dans le tableau.

</details>

### Étape 7 : lire la fin

- Toutes les variables artificielles parties et aucune colonne n'améliore : c'est l'**optimum**. Les variables de base se lisent dans la colonne $b$. Les variables hors base valent 0.
- Une variable artificielle encore en base avec une valeur positive : **pas de solution réalisable**. Les contraintes se contredisent.
- Une colonne veut entrer, mais aucun de ses coefficients n'est positif : **non borné**. $Z$ peut grandir sans fin.
- À l'optimum, une variable hors base a $C_j - Z_j = 0$ : **plusieurs solutions optimales**.

<details><summary>Essaie : le dernier tableau d'un max a tous ses C_j − Z_j ≤ 0, mais a2 = 2 est encore en base. Que conclus-tu ?</summary>

Il n'y a pas de solution réalisable. Le simplexe ne peut plus améliorer, mais il a encore besoin de la fausse aide pour respecter une contrainte. Donc aucun vrai point ne vérifie toutes les contraintes.

</details>

### Méthode pour l'examen : forme standard et « peut-on démarrer ? »

1. Rends chaque $b \ge 0$. Si besoin, multiplie la ligne par $-1$ et inverse le signe.
2. $\le$ : ajoute $+s$. $\ge$ : ajoute $-e + a$. $=$ : ajoute $+a$.
3. Ajoute la pénalité à $Z$ : $-Ma$ dans un max, $+Ma$ dans un min.
4. « Peut-on démarrer ? » Non pour chaque ligne $\ge$ : à l'origine son surplus vaut $-b$, qui est négatif.

### Méthode pour l'examen : première solution et premier tableau

1. Variables de base : les écarts des lignes $\le$ et les $a$ des autres lignes. Chacune vaut son $b$.
2. Variables hors base : toutes les autres, égales à 0. Donne $Z$, qui contient $M$.
3. Dessine le tableau : $C_B$, B, b, puis une colonne par variable.
4. Remplis $Z_j$ (somme de $C_B$ fois la colonne), puis $C_j - Z_j$.

### Méthode pour l'examen : pivoter jusqu'à l'optimum

1. Entrante : le $C_j - Z_j$ positif le plus grand (max) ou le plus négatif (min). Regarde d'abord la partie en $M$.
2. Sortante : le plus petit rapport $b$ / coefficient, sur les coefficients strictement positifs seulement.
3. Divise la ligne du pivot par le pivot. Utilise la règle du rectangle pour toutes les autres cases.
4. Après chaque itération, écris le point et son $Z$.
5. Arrête-toi quand aucune colonne n'améliore $Z$. Vérifie chaque contrainte avec le point final.

### Exercice type examen, résolu lentement

**Exercice.** $\min Z = 10x_1 + 15x_2$ sous les contraintes $x_1 + x_2 \ge 8$, $x_1 + 3x_2 \ge 12$ et $x_1, x_2 \ge 0$.

1. Mettre le programme sous forme standard.
2. Peut-on en tirer une solution de base initiale ? Pourquoi ?
3. Ajouter les variables artificielles, donner la première solution de base réalisable et le premier tableau.
4. Pivoter jusqu'à l'optimum, avec la solution et $Z$ à chaque itération.

**1. Forme standard.** Les deux lignes sont $\ge$, donc chacune reçoit un surplus avec un signe moins : $x_1 + x_2 - e_1 = 8$ et $x_1 + 3x_2 - e_2 = 12$, avec $x_1, x_2, e_1, e_2 \ge 0$.

**2. Non.** À l'origine, $e_1 = -8$ et $e_2 = -12$, qui sont négatifs. Les colonnes de $e_1$ et $e_2$ contiennent $-1$, donc elles ne peuvent pas former la base de départ.

**3. Grand M.** Ajoute $a_1$ et $a_2$ : $x_1 + x_2 - e_1 + a_1 = 8$ et $x_1 + 3x_2 - e_2 + a_2 = 12$. C'est un min, donc $\min Z = 10x_1 + 15x_2 + Ma_1 + Ma_2$.

Première solution de base réalisable : en base $a_1 = 8$ et $a_2 = 12$. Hors base $x_1 = x_2 = e_1 = e_2 = 0$. $Z = 20M$. Le premier tableau est celui de l'étape 4.

**4. Itération 1.** C'est un min, donc le $C_j - Z_j$ le plus négatif entre : $15 - 4M$, donc $x_2$. Rapports $8/1 = 8$ et $12/3 = 4$, donc $a_2$ sort. Le nouveau tableau est celui de l'étape 6. Point $(0, 4)$, $Z = 60 + 4M$. Il contient encore $M$, car $a_1 = 4$ est toujours en base.

**Itération 2.** Sous $x_1$ : $5 - \frac{2}{3}M$. Sous $e_2$ : $5 - \frac{1}{3}M$. Le premier a la plus grosse partie négative en $M$, donc $x_1$ entre. Rapports : $4/(2/3) = 6$ et $4/(1/3) = 12$. Donc $a_1$ sort, et le pivot vaut $2/3$.

| $C_B$ | B | b | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $a_1$ | $a_2$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 10 | $x_1$ | 6 | 1 | 0 | -3/2 | 1/2 | 3/2 | -1/2 |
| 15 | $x_2$ | 2 | 0 | 1 | 1/2 | -1/2 | -1/2 | 1/2 |
| | $Z_j$ | 90 | 10 | 15 | -15/2 | -5/2 | 15/2 | 5/2 |
| | $C_j - Z_j$ | | 0 | 0 | 15/2 | 5/2 | $M - 15/2$ | $M - 5/2$ |

Tous les $C_j - Z_j$ sont $\ge 0$, donc c'est optimal pour un min. Les deux variables artificielles sont sorties.

**Réponse.** $x_1 = 6$, $x_2 = 2$, $Z = 60 + 30 = 90$.

| Itération | Entre / sort | Point | $Z$ |
| --- | --- | --- | --- |
| 0 | départ | $(0, 0)$, pas réel | $20M$ |
| 1 | $x_2$ / $a_2$ | $(0, 4)$, pas encore réel | $60 + 4M$ |
| 2 | $x_1$ / $a_1$ | $(6, 2)$ | **90** |

**Vérification.** $6 + 2 = 8$ et $6 + 6 = 12$ : les deux contraintes sont saturées. Sur un graphique, les sommets sont $(0, 8)$, $(6, 2)$ et $(12, 0)$, avec des coûts 120, 90 et 120. Le plus petit est 90.

### À retenir

- $\le$ : $+s$. $\ge$ : $-e + a$. $=$ : $+a$.
- Pénalité : $-Ma$ dans un max, $+Ma$ dans un min.
- Compare d'abord les parties en $M$.
- Max : le plus grand positif entre. Min : le plus négatif entre.
- Rapports seulement sur les coefficients strictement positifs. Le plus petit sort.
- Une variable artificielle encore positive à la fin veut dire : pas de solution.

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

Q: Pourquoi le simplexe ne peut-il pas démarrer avec le surplus de $x_1 + x_2 \ge 30$ ?
A: À l'origine, le surplus vaudrait $-30$, et toute variable doit être $\ge 0$.

Q: Dans le premier tableau du grand M, quelles variables sont en base ?
A: L'écart de chaque ligne $\le$ et la variable artificielle de chaque ligne $\ge$ ou $=$.

Q: Comment calcule-t-on $Z_j$ dans une colonne ?
A: On multiplie chaque coefficient par le $C_B$ de sa ligne et on additionne, en gardant à part les termes en $M$.

Q: Les variables artificielles viennent de quitter la base. Le point est-il optimal ?
A: Pas encore. Il est seulement réalisable. Continue à pivoter tant qu'un $C_j - Z_j$ améliore $Z$.

Q: Que minimise la phase 1 de la méthode des deux phases, et que veut dire $W > 0$ à la fin ?
A: La somme des variables artificielles. $W > 0$ veut dire qu'il n'y a pas de solution réalisable.

Q: TD 3 exercice 2, modifié en classe : quel est le maximum, et pourquoi la solution n'est-elle pas unique ?
A: $Z = 16$, en $(0, 1, 0, 1)$ et en $(0, 0, 0, 4)$. À l'optimum, la variable d'excédent hors base $e_2$ a $C_j - Z_j = 0$.

Q: Qu'est-ce qu'une solution dégénérée ?
A: Un tableau optimal où une variable de base vaut 0.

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

### Dans un min, la première ligne $C_j - Z_j$ est $10 - 2M$, $15 - 4M$, $M$, $M$. Quelle variable entre ?
- [ ] $x_1$
- [x] $x_2$
- [ ] Aucune, le tableau est optimal
> Dans un min, le plus négatif entre. $-4M$ est plus négatif que $-2M$.

### À la fin, aucun $C_j - Z_j$ n'améliore $Z$, mais $a_2 = 2$ est encore en base. Qu'est-ce que cela veut dire ?
- [ ] L'optimum est atteint
- [ ] Le problème est non borné
- [x] Il n'y a pas de solution réalisable
> La fausse aide est encore nécessaire pour respecter une contrainte, donc aucun vrai point ne convient.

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

4. Résous par la méthode du grand M, en donnant chaque itération : $\max Z = 2x_1 + 5x_2$ avec $x_1 + x_2 \le 8$, $x_1 \ge 2$, $x_2 \le 5$ et $x_1, x_2 \ge 0$.
   <details><summary>Solution</summary>

   Forme standard : $x_1 + x_2 + s_1 = 8$, $x_1 - e_2 + a_2 = 2$, $x_2 + s_3 = 5$, et $\max Z = 2x_1 + 5x_2 - Ma_2$. Première base : $s_1 = 8$, $a_2 = 2$, $s_3 = 5$, avec $Z = -2M$.

   - Itération 1 : $C_j - Z_j$ vaut $2 + M$ sous $x_1$ et 5 sous $x_2$. $x_1$ entre, grâce à son $M$. Rapports 8 et 2 : $a_2$ sort. Point $(2, 0)$, $Z = 4$.
   - Itération 2 : $x_2$ entre avec 5. Rapports $6/1 = 6$ et $5/1 = 5$ : $s_3$ sort. Point $(2, 5)$, $Z = 29$.
   - Itération 3 : $e_2$ entre avec 2. Seule la ligne $s_1$ a un coefficient positif, rapport 1 : $s_1$ sort. Point $(3, 5)$, $Z = 31$.

   La dernière ligne vaut $0, 0, -2, -3, 0, -M$ (sous $x_1, x_2, s_1, s_3, e_2, a_2$), donc c'est optimal : $x_1 = 3$, $x_2 = 5$, $Z = 31$. Vérification : $3 + 5 = 8$, $3 \ge 2$ avec un surplus de 1, $5 \le 5$.

   </details>

5. Montre avec le tableau du grand M que $\max Z = x_1 + x_2$ avec $x_1 + x_2 \le 2$, $x_1 + x_2 \ge 4$ et $x_1, x_2 \ge 0$ n'a pas de solution.
   <details><summary>Solution</summary>

   Forme standard : $x_1 + x_2 + s_1 = 2$ et $x_1 + x_2 - e_2 + a_2 = 4$, avec $\max Z = x_1 + x_2 - Ma_2$. Première base : $s_1 = 2$, $a_2 = 4$.

   $x_1$ entre avec $1 + M$ (à égalité avec $x_2$, on prend le premier). Rapports $2/1 = 2$ et $4/1 = 4$ : $s_1$ sort. Nouvelle base : $x_1 = 2$, $a_2 = 2$. La dernière ligne vaut $0, 0, -1 - M, -M, 0$, donc plus rien ne peut améliorer.

   Le tableau s'arrête avec $a_2 = 2 > 0$ en base, donc il n'y a pas de solution réalisable. C'est logique : $x_1 + x_2$ ne peut pas être au plus 2 et au moins 4.

   </details>

6. TD 3, exercice 2, modifié en classe. Résous avec la méthode du grand M : $\max Z = x_1 + 12x_2 + 15x_3 + 4x_4$, s.c. $x_1 + 3x_2 + 5x_3 + x_4 \le 4$, $4x_1 + 2x_2 - 2x_3 + x_4 \ge 3$, $2x_1 + 2x_3 - 2x_4 \le 5$, $x_2 - 4x_3 + x_4 \ge 1$, tous les $x_i \ge 0$.
   <details><summary>Solution</summary>

   Forme standard : $x_1 + 3x_2 + 5x_3 + x_4 + s_1 = 4$, $4x_1 + 2x_2 - 2x_3 + x_4 - e_2 + a_2 = 3$, $2x_1 + 2x_3 - 2x_4 + s_3 = 5$ et $x_2 - 4x_3 + x_4 - e_4 + a_4 = 1$. L'objectif devient $\max Z = x_1 + 12x_2 + 15x_3 + 4x_4 - Ma_2 - Ma_4$.

   Première base : $s_1 = 4$, $a_2 = 3$, $s_3 = 5$, $a_4 = 1$, donc $Z = -4M$. La première ligne $C_j - Z_j$ vaut $1 + 4M$, $12 + 3M$, $15 - 6M$, $4 + 2M$ sous $x_1$ à $x_4$, et $-M$ sous $e_2$ et $e_4$.

   - Itération 1 : $x_1$ entre, car $4M$ est la plus grande partie en $M$. Rapports $4$, $3/4$ et $5/2$ : $a_2$ sort. Point $(3/4, 0, 0, 0)$, mais $a_4 = 1$ est encore en base.
   - Itération 2 : $x_2$ entre avec $23/2 + M$. Rapports $13/10$, $3/2$ et $1$ : $a_4$ sort. Point $(1/4, 1, 0, 0)$ avec $Z = 49/4$. Les deux variables artificielles sont sorties, donc ce point est réalisable.
   - Itération 3 : $x_3$ entre avec $123/2$. Rapports $3/62$ (ligne $s_1$) et $1/6$ (ligne $x_1$) : $s_1$ sort. $Z = 472/31$, environ 15,2.
   - Itération 4 : $e_4$ entre avec $49/31$. Rapports $3/10$ (ligne $x_3$) et $11/16$ (ligne $x_1$) : $x_3$ sort. Point $(1/10, 13/10, 0, 0)$ avec $Z = 157/10$.
   - Itération 5 : $x_4$ entre avec $3/10$. Rapports $1$ (ligne $x_1$) et $13/3$ (ligne $x_2$) : $x_1$ sort. Point $(0, 1, 0, 1)$ avec $Z = 16$.

   La dernière ligne vaut $-3, 0, -5, 0, -4, 0, 0, 0, -M, -M$ sous $x_1, x_2, x_3, x_4, s_1, e_2, s_3, e_4, a_2, a_4$. Rien n'est positif, donc $Z = 16$ est le maximum.

   La variable hors base $e_2$ a $C_j - Z_j = 0$, donc il y a plusieurs solutions optimales. Fais entrer $e_2$ : seule la ligne $x_2$ a un coefficient positif, donc $x_2$ sort. On obtient $(0, 0, 0, 4)$, aussi avec $Z = 16$, et tout point entre les deux est optimal.

   Vérification sans tableau : 4 fois la première contrainte donne $4x_1 + 12x_2 + 20x_3 + 4x_4 \le 16$. Chaque coefficient de $Z$ est au plus égal au coefficient correspondant, et tous les $x_i \ge 0$, donc $Z \le 16$. Le point $(0, 1, 0, 1)$ donne $4$, $3$, $-2$ et $2$ dans les quatre contraintes, donc il est réalisable et atteint 16.

   </details>

7. TD 2, exercice 3. $\max Z = 12x_1 + 20x_2$ sous les contraintes $6x_1 + 10x_2 \ge 60$, $8x_1 + 25x_2 \ge 200$, $2x_1 + 8x_2 \le 80$ et $x_1, x_2 \ge 0$. (1) Écris la forme standard. (2) Peut-on en tirer une base de départ ? (3) Ajoute les variables artificielles, donne la première solution de base réalisable et le premier tableau. (4) Pivote jusqu'à l'optimum, avec la solution et $Z$ à chaque itération.
   <details><summary>Solution</summary>

   **1. Forme standard.** $6x_1 + 10x_2 - e_1 = 60$, $8x_1 + 25x_2 - e_2 = 200$, $2x_1 + 8x_2 + s_3 = 80$, toutes les variables $\ge 0$.

   **2. Non.** À l'origine, $e_1 = -60$ et $e_2 = -200$, qui sont négatifs. Seul $s_3 = 80$ est utilisable, donc deux lignes n'ont pas de variable de départ.

   **3. Grand M.** Ajoute $a_1$ et $a_2$ : $6x_1 + 10x_2 - e_1 + a_1 = 60$ et $8x_1 + 25x_2 - e_2 + a_2 = 200$. C'est un max, donc $\max Z = 12x_1 + 20x_2 - Ma_1 - Ma_2$. En base : $a_1 = 60$, $a_2 = 200$, $s_3 = 80$. Hors base : $x_1 = x_2 = e_1 = e_2 = 0$. $Z = -260M$.

   | $C_B$ | B | b | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $s_3$ | $a_1$ | $a_2$ |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | $-M$ | $a_1$ | 60 | 6 | 10 | -1 | 0 | 0 | 1 | 0 |
   | $-M$ | $a_2$ | 200 | 8 | 25 | 0 | -1 | 0 | 0 | 1 |
   | 0 | $s_3$ | 80 | 2 | 8 | 0 | 0 | 1 | 0 | 0 |
   | | $Z_j$ | $-260M$ | $-14M$ | $-35M$ | $M$ | $M$ | 0 | $-M$ | $-M$ |
   | | $C_j - Z_j$ | | $12 + 14M$ | $20 + 35M$ | $-M$ | $-M$ | 0 | 0 | 0 |

   **4. Itérations.**

   - Itération 1 : $x_2$ entre ($35M$ est la plus grande partie en $M$). Rapports $60/10 = 6$, $200/25 = 8$, $80/8 = 10$ : $a_1$ sort, pivot 10. Point $(0, 6)$, $Z = 120 - 50M$. Pas encore réel : $a_2 = 50$.
   - Itération 2 : $C_j - Z_j$ vaut $-7M$ sous $x_1$ et $2 + \frac{5}{2}M$ sous $e_1$. $e_1$ entre. Rapports $50/(5/2) = 20$ (ligne $a_2$) et $32/(4/5) = 40$ (ligne $s_3$) : $a_2$ sort. Point $(0, 8)$, $Z = 160$. Les deux artificielles sont sorties.
   - Itération 3 : $x_1$ entre avec $28/5$. Sa colonne est $8/25$, $-14/5$, $-14/25$, donc seule la ligne $x_2$ donne un rapport, $8/(8/25) = 25$ : $x_2$ sort. Point $(25, 0)$, $Z = 300$.
   - Itération 4 : $e_2$ entre avec $3/2$. Seule la ligne $s_3$ a un coefficient positif, $1/4$, rapport $30/(1/4) = 120$ : $s_3$ sort. Point $(40, 0)$, $Z = 480$.

   | $C_B$ | B | b | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $s_3$ | $a_1$ | $a_2$ |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
   | 12 | $x_1$ | 40 | 1 | 4 | 0 | 0 | 1/2 | 0 | 0 |
   | 0 | $e_1$ | 180 | 0 | 14 | 1 | 0 | 3 | -1 | 0 |
   | 0 | $e_2$ | 120 | 0 | 7 | 0 | 1 | 4 | 0 | -1 |
   | | $Z_j$ | 480 | 12 | 48 | 0 | 0 | 6 | 0 | 0 |
   | | $C_j - Z_j$ | | 0 | -28 | 0 | 0 | -6 | $-M$ | $-M$ |

   Aucun $C_j - Z_j$ n'est positif, donc c'est l'optimum : $x_1 = 40$, $x_2 = 0$, $Z = 480$. Vérification : $240 \ge 60$ (excédent 180), $320 \ge 200$ (excédent 120), $80 \le 80$ (saturée). Sur un graphique, les sommets sont $(0, 8)$, $(0, 10)$, $(25, 0)$ et $(40, 0)$, avec $Z$ = 160, 200, 300 et 480.

   </details>
