---
id: lp-modelling
title: "Programmation linéaire : modélisation"
lang: fr
---

## Learn

La **programmation linéaire** (PL) maximise ou minimise une fonction linéaire de plusieurs variables. Les variables sont liées par des relations linéaires appelées **contraintes**. C'est un outil central de la recherche opérationnelle, utilisé pour les plans de production, les régimes, le transport et les plannings.

À l'examen, la modélisation est le premier exercice et ses points sont faciles. Tu lis une petite histoire et tu la traduis en maths. Rien n'est encore résolu, mais toute la suite utilise ce modèle, donc un seul coefficient faux coûte tout l'exercice.

### Trois étapes pour modéliser

1. Identifier les **variables de décision** : les quantités à choisir.
2. Écrire la **fonction objectif** $Z$ : ce qu'on maximise (bénéfice) ou minimise (coût).
3. Écrire les **contraintes** sous forme d'équations ou d'inéquations linéaires, plus les contraintes de **positivité** ($x \ge 0$).

« Linéaire » veut dire que chaque variable apparaît seule, multipliée par un nombre. Des termes comme $x_1x_2$ ou $x_1^2$ sont interdits.

```mermaid
graph LR
  T[Lire l'énoncé] --> V[Variables de décision]
  V --> O[Objectif : max ou min]
  O --> C[Une ligne par ressource ou besoin]
  C --> P[Positivité : x ≥ 0]
```
<p class="caption">L'ordre à suivre à chaque fois : d'abord les variables, puis le but, puis une ligne par limite.</p>

### La forme canonique générale

Le cours écrit un problème de maximisation à $n$ variables et $m$ ressources ainsi :

$$
\max Z = \sum_{j=1}^{n} c_j x_j
$$

$$
\sum_{j=1}^{n} a_{ij} x_j \le b_i \quad (i = 1, \dots, m), \qquad x_j \ge 0
$$

Ici $c_j$ est le bénéfice d'une unité du produit $j$ et $b_i$ la quantité disponible de la ressource $i$. $a_{ij}$ est la quantité de ressource $i$ utilisée par une unité du produit $j$. Un problème de minimisation sous forme canonique a des contraintes $\ge$.

<details><summary>Vérifie-toi : dans un PL d'usine, que veut dire a<sub>23</sub> ?</summary>

La quantité de ressource 2 utilisée par une unité du produit 3.

</details>

### Exemple 1 : deux machines, heures et minutes

C'est le premier exemple du cours. Un atelier fabrique les produits A et B sur deux machines, $M_1$ et $M_2$. $M_1$ est disponible 6 heures par jour et $M_2$ 8 heures par jour.

- Une unité de A passe 40 minutes sur $M_1$ et 20 minutes sur $M_2$. Elle rapporte 400.
- Une unité de B passe 30 minutes sur $M_1$ et 30 minutes sur $M_2$. Elle rapporte 500.

Les temps par unité sont en minutes mais la disponibilité est en heures. Convertis d'abord : 6 h = 360 min et 8 h = 480 min. Avec $x_1$ unités de A et $x_2$ unités de B par jour :

$$
\max Z = 400x_1 + 500x_2
$$

- $40x_1 + 30x_2 \le 360$ (machine $M_1$, en minutes)
- $20x_1 + 30x_2 \le 480$ (machine $M_2$, en minutes)
- $x_1, x_2 \ge 0$

### Exemple 2 : l'usine

Une usine fabrique les produits A et B. Chaque jour elle dispose de 8 heures de machine $m$, 10 kg de matière $p$ et 36 kg de $q$.

- Une unité de A demande 2 kg de $p$, 9 kg de $q$ et 1 heure de $m$. Elle rapporte 50 D.
- Une unité de B demande 2 kg de $p$, 4 kg de $q$ et 2 heures de $m$. Elle rapporte 60 D.

Soit $x_1$ le nombre d'unités de A et $x_2$ celui de B par jour.

$$
\max Z = 50x_1 + 60x_2
$$

Les contraintes sont :

- $2x_1 + 2x_2 \le 10$ (matière $p$)
- $9x_1 + 4x_2 \le 36$ (matière $q$)
- $x_1 + 2x_2 \le 8$ (machine $m$)
- $x_1, x_2 \ge 0$

Un tableau rend cette lecture plus sûre. Mets une ligne par ressource et une colonne par produit, puis lis chaque ligne comme une contrainte.

| Ressource | A ($x_1$) | B ($x_2$) | Disponible |
| --- | --- | --- | --- |
| $p$ (kg) | 2 | 2 | 10 |
| $q$ (kg) | 9 | 4 | 36 |
| $m$ (h) | 1 | 2 | 8 |
| Bénéfice (D) | 50 | 60 | |

<details><summary>Vérifie-toi : quelle ligne du tableau donne 9x<sub>1</sub> + 4x<sub>2</sub> ≤ 36 ?</summary>

La ligne de la matière $q$ : 9 kg par unité de A, 4 kg par unité de B, 36 kg disponibles.

</details>

### Exemple 3 : minimisation (le régime)

Un athlète a besoin d'au moins 16 g de protéines, 12 g de vitamines et 18 g de calcium par jour. L'aliment P contient (2, 1, 1) g et coûte 20 D. L'aliment Q contient (1, 1, 3) g et coûte 40 D.

$$
\min Z = 20x_1 + 40x_2
$$

Les contraintes sont :

- $2x_1 + x_2 \ge 16$ (protéines)
- $x_1 + x_2 \ge 12$ (vitamines)
- $x_1 + 3x_2 \ge 18$ (calcium)
- $x_1, x_2 \ge 0$

Ici le signe est $\ge$ car chaque ligne est un besoin à atteindre, pas un stock à respecter. Lis les mots : « au moins » donne $\ge$, « au plus » ou « disponible » donne $\le$, « exactement » donne $=$.

<details><summary>Vérifie-toi : « la finition ne peut pas dépasser 35 heures ». Quel signe ?</summary>

$\le$. « Ne pas dépasser » est une limite haute.

</details>

### Variables d'écart et forme standard

Une **variable d'écart** est la différence entre ce qui est disponible et ce qui est utilisé. En l'ajoutant, une inéquation devient une égalité.

Pour l'usine, les trois égalités sont :

- $2x_1 + 2x_2 + e_1 = 10$
- $9x_1 + 4x_2 + e_2 = 36$
- $x_1 + 2x_2 + e_3 = 8$

Chaque $e_i \ge 0$. Un écart a un sens : $e_2$ est le nombre de kg de $q$ non utilisés.

Le cours renomme souvent les écarts pour que toutes les variables aient le même nom. Après $x_1$ et $x_2$ viennent $x_3 = e_1$, $x_4 = e_2$ et $x_5 = e_3$. L'objectif les reçoit avec un coefficient nul, $Z = 50x_1 + 60x_2 + 0x_3 + 0x_4 + 0x_5$, car un reste ne rapporte rien.

La **forme canonique** garde les inéquations. La **forme standard** utilise des égalités avec des variables d'écart. Le simplexe travaille sur la forme standard.

<details><summary>Vérifie-toi : en x<sub>1</sub> = 2, x<sub>2</sub> = 3, que valent les trois écarts de l'usine ?</summary>

$e_1 = 10 - 10 = 0$, $e_2 = 36 - 30 = 6$ et $e_3 = 8 - 8 = 0$. Seule la matière $q$ a un reste.

</details>

### Exemple résolu : l'artisan (DS 2025)

**Énoncé.** Un artisan fabrique les articles A et B. A demande 1 h d'usinage, 3 h de traitement thermique et 2 kg de matière. B demande 2 h d'usinage, 3 h de traitement thermique, 1 kg de matière et 1 h de finition. L'artisan dispose de 80 h d'usinage, 150 h de traitement thermique, 35 h de finition et 80 kg de matière. La marge est de 30 pour A et 25 pour B. Écrire le PL.

**Étape 1 : variables.** L'artisan choisit combien d'articles de chaque type fabriquer. Soit $x_1$ le nombre de A et $x_2$ le nombre de B.

**Étape 2 : objectif.** Chaque A rapporte 30 et chaque B rapporte 25, et on veut la plus grande marge.

$$
\max Z = 30x_1 + 25x_2
$$

**Étape 3 : tableau.** Seul B passe par la finition, donc A a 0 sur cette ligne.

| Ressource | A | B | Disponible |
| --- | --- | --- | --- |
| Usinage (h) | 1 | 2 | 80 |
| Traitement thermique (h) | 3 | 3 | 150 |
| Finition (h) | 0 | 1 | 35 |
| Matière (kg) | 2 | 1 | 80 |

**Étape 4 : contraintes.** Une ligne par ligne du tableau, toutes en $\le$ car ce sont des stocks.

- $x_1 + 2x_2 \le 80$
- $3x_1 + 3x_2 \le 150$
- $x_2 \le 35$
- $2x_1 + x_2 \le 80$
- $x_1, x_2 \ge 0$

**Vérifie le résultat.** Compte les lignes : quatre ressources dans le texte, quatre contraintes, plus la positivité. Teste un plan qui semble possible, comme $(30, 20)$ : $70 \le 80$, $150 \le 150$, $20 \le 35$ et $80 \le 80$. Tout passe, donc le modèle l'accepte. La leçon sur la méthode graphique montre que ce point est l'optimum, avec $Z = 1400$.

### Erreurs fréquentes

- **Oublier les contraintes de positivité.** Elles font partie du modèle et coûtent des points si elles manquent.
- **Mettre $\le$ quand le texte dit « au moins ».** Il faut $\ge$.
- **Mélanger les unités.** Des minutes par unité face à des heures disponibles donnent une ligne fausse. Convertis avant d'écrire.
- **Lire les données par colonnes au lieu de lignes.** Fais le tableau et lis une ressource par ligne.
- **Donner un coefficient à un produit pour une étape qu'il ne fait pas.** Pour l'artisan, A a 0 sur la ligne de finition.
- **Oublier les coefficients nuls des écarts dans $Z$.** Ils comptent plus tard dans le tableau du simplexe.

### En une phrase

Nomme ce que tu choisis, écris le but, fais un tableau avec une ligne par limite, lis chaque ligne comme une contrainte et ajoute la positivité.

## Learn (beginner)

### Ce que tu sauras faire

- Traduire un énoncé en programme linéaire.
- Choisir entre $\le$, $\ge$ et $=$ à partir des mots du texte.
- Utiliser un tableau pour qu'aucun nombre ne soit mal placé.
- Écrire la forme standard avec les variables d'écart.

### Étape 1 : qu'est-ce que je choisis ?

Demande-toi : « Qu'est-ce que le patron décide chaque jour ? » Pour l'usine, c'est combien d'unités de A et de B fabriquer. Appelle-les $x_1$ et $x_2$. Ce sont les **variables de décision**.

<details><summary>Essaie : un artisan vend des tables et des chaises. Quelles sont les variables de décision ?</summary>

Le nombre de tables fabriquées ($x_1$) et le nombre de chaises fabriquées ($x_2$).

</details>

### Étape 2 : qu'est-ce que je veux ?

Additionne le bénéfice de chaque produit. Chaque unité de A rapporte 50 et chaque unité de B rapporte 60. Le bénéfice est donc $50x_1 + 60x_2$. C'est l'**objectif**, et tu écris $\max$ devant car tu le veux le plus grand possible.

<details><summary>Essaie : l'aliment P coûte 20 et l'aliment Q coûte 40. Écris l'objectif.</summary>

$\min Z = 20x_1 + 40x_2$. C'est un coût, donc tu le minimises.

</details>

### Étape 3 : mettre les données dans un tableau

Fais une ligne par ressource et une colonne par produit. Ajoute une dernière colonne pour ce qui est disponible. Remplis-le directement depuis le texte, un nombre à la fois.

| Ressource | A | B | Disponible |
| --- | --- | --- | --- |
| $p$ (kg) | 2 | 2 | 10 |
| $q$ (kg) | 9 | 4 | 36 |
| $m$ (h) | 1 | 2 | 8 |

<details><summary>Essaie : B demande aussi 1 h de peinture et 12 h de peinture sont disponibles. A n'est pas peint. Ajoute la ligne.</summary>

Peinture (h) : A = 0, B = 1, disponible 12.

</details>

### Étape 4 : une ligne du tableau devient une contrainte

Lis chaque ligne de gauche à droite. Matière $p$ : A utilise 2, B utilise 2, au plus 10. Donc $2x_1 + 2x_2 \le 10$. Fais pareil pour chaque ligne, puis ajoute $x_1 \ge 0$ et $x_2 \ge 0$ car on ne fabrique pas un nombre négatif d'unités.

<details><summary>Essaie : écris la contrainte de la ligne peinture.</summary>

$x_2 \le 12$. A a 0, donc seul $x_2$ reste.

</details>

### Étape 5 : choisir le signe avec les mots

- « Disponible », « au plus », « ne peut pas dépasser » donnent $\le$.
- « Au moins », « doit contenir », « a besoin de » donnent $\ge$.
- « Exactement » donne $=$.

<details><summary>Essaie : « le régime doit contenir au moins 12 g de vitamines ». Quel signe ?</summary>

$\ge$. « Au moins » est une limite basse.

</details>

### Étape 6 : vérifier les unités

Si le temps par unité est en minutes et la machine disponible en heures, convertis les heures. 6 heures font 360 minutes. Les deux côtés d'une ligne doivent avoir la même unité.

<details><summary>Essaie : A passe 40 min sur une machine ouverte 6 h par jour. B passe 30 min. Écris la ligne.</summary>

$40x_1 + 30x_2 \le 360$.

</details>

### Étape 7 : les variables d'écart

Un écart, c'est le reste. Si la limite de matière est 10 kg et que tu en utilises 7, l'écart vaut 3. Ajouter le reste à gauche rend les deux côtés égaux : $2x_1 + 2x_2 + e_1 = 10$. Le cours appelle aussi les écarts $x_3$, $x_4$, $x_5$, et ils ont 0 dans $Z$.

<details><summary>Essaie : le plan utilise 30 kg de q sur 36. Que vaut l'écart e<sub>2</sub> ?</summary>

$36 - 30 = 6$.

</details>

### Méthode pour l'examen : modéliser un PL

1. Écris « Soit $x_1$ = ..., $x_2$ = ... » en mots, avec l'unité (unités par jour, kg, litres).
2. Écris $\max$ ou $\min$ et l'objectif.
3. Fais le tableau : une ligne par ressource ou besoin.
4. Convertis les unités si elles ne correspondent pas.
5. Transforme chaque ligne en contrainte, avec le signe donné par les mots.
6. Ajoute $x_1, x_2 \ge 0$.
7. Compte : autant de contraintes que de ressources dans le texte.

### Exercice type examen, résolu lentement

**Exercice (DS 2025).** Un artisan fabrique les articles A et B. A demande 1 h d'usinage, 3 h de traitement thermique et 2 kg de matière. B demande 2 h d'usinage, 3 h de traitement thermique, 1 kg de matière et 1 h de finition. Disponible : 80 h d'usinage, 150 h de traitement thermique, 35 h de finition et 80 kg de matière. Marges : 30 pour A et 25 pour B. Écrire le programme linéaire.

**1. Variables.** $x_1$ = nombre de A fabriqués, $x_2$ = nombre de B fabriqués.

**2. Objectif.** La marge, à rendre la plus grande possible : $\max Z = 30x_1 + 25x_2$.

**3. Tableau.**

| Ressource | A | B | Disponible |
| --- | --- | --- | --- |
| Usinage (h) | 1 | 2 | 80 |
| Traitement thermique (h) | 3 | 3 | 150 |
| Finition (h) | 0 | 1 | 35 |
| Matière (kg) | 2 | 1 | 80 |

**4. Unités.** Tous les temps sont en heures des deux côtés, rien à convertir.

**5. Contraintes.** Chaque ressource est un stock, donc chaque signe est $\le$.

- $x_1 + 2x_2 \le 80$
- $3x_1 + 3x_2 \le 150$
- $x_2 \le 35$
- $2x_1 + x_2 \le 80$

**6. Positivité.** $x_1, x_2 \ge 0$.

**7. Compte.** Quatre ressources, quatre contraintes. C'est fini.

### À retenir

- D'abord les variables, puis l'objectif, puis les contraintes.
- Un tableau avec une ligne par ressource évite la plupart des erreurs.
- Les mots choisissent le signe : « au plus » donne $\le$, « au moins » donne $\ge$.
- Même unité des deux côtés de chaque ligne.
- Un écart est le reste et vaut 0 dans $Z$.

## Key points

- PL : optimiser une fonction linéaire sous des contraintes linéaires.
- Modéliser en trois étapes : variables, objectif, contraintes.
- Ne pas oublier la positivité.
- Une maximisation a souvent des contraintes $\le$. Une minimisation avec des besoins a des $\ge$.
- Une variable d'écart transforme $\le$ en $=$.
- La forme standard, ce sont des égalités et des variables positives.
- Convertis les unités avant d'écrire une ligne, par exemple les heures en minutes.
- Forme canonique d'un max : $\max \sum c_j x_j$ avec $\sum a_{ij} x_j \le b_i$ et $x_j \ge 0$.

## Cards

Q: Qu'est-ce qu'une variable de décision ?
A: Une quantité à choisir, dont le problème doit trouver la meilleure valeur.

Q: Qu'est-ce que la fonction objectif ?
A: La fonction linéaire à maximiser (bénéfice) ou à minimiser (coût).

Q: Trois étapes pour modéliser un PL ?
A: Identifier les variables, écrire l'objectif, écrire les contraintes.

Q: Que sont les contraintes de positivité ?
A: $x_i \ge 0$, qui interdisent les quantités négatives.

Q: Qu'est-ce qu'une variable d'écart ?
A: La partie non utilisée d'une ressource, ajoutée pour transformer une inéquation en égalité.

Q: Forme canonique ou forme standard ?
A: La canonique garde les inéquations. La standard utilise des égalités avec des variables d'écart.

Q: Quel signe pour « au moins 16 g de protéines » ?
A: $\ge$.

Q: Dans $\sum a_{ij} x_j \le b_i$, que sont $a_{ij}$ et $b_i$ ?
A: $a_{ij}$ est la quantité de ressource $i$ utilisée par une unité du produit $j$. $b_i$ est la quantité disponible de la ressource $i$.

Q: Une unité passe 40 min sur une machine ouverte 6 h par jour. Que mets-tu à droite ?
A: 360, car il faut convertir les heures en minutes.

Q: Quel coefficient a une variable d'écart dans $Z$ ?
A: 0, car un reste ne rapporte rien.

Q: Le PL de l'artisan (DS 2025) ?
A: $\max Z = 30x_1 + 25x_2$ avec $x_1 + 2x_2 \le 80$, $3x_1 + 3x_2 \le 150$, $x_2 \le 35$, $2x_1 + x_2 \le 80$, $x_1, x_2 \ge 0$.

## Quiz

### La limite est 10 kg de matière et une unité de A en utilise 2 kg. Quel est le terme de A dans la contrainte ?
- [ ] $x_1 \ge 2$
- [x] $2x_1$ à gauche d'une ligne $\le 10$
- [ ] $10x_1$
> Chaque unité utilise 2 kg, donc $x_1$ unités utilisent $2x_1$ kg.

### Que vaut la variable d'écart $e_1$ si $2x_1 + 2x_2 = 7$ et que la limite est 10 ?
- [ ] 7
- [x] 3
- [ ] 10
> C'est la différence : $10 - 7 = 3$.

### Quel signe pour « le régime doit contenir au moins 12 g de vitamines » ?
- [ ] $\le$
- [x] $\ge$
- [ ] $=$
> « Au moins » est une borne inférieure.

### Pourquoi ajouter $x_i \ge 0$ ?
- [x] Des quantités négatives n'ont pas de sens
- [ ] Pour agrandir le problème
- [ ] Parce que c'est facultatif
> Le modèle doit coller à la réalité.

### A passe 40 min et B 30 min sur $M_1$, ouverte 6 h par jour. Quelle ligne est juste ?
- [ ] $40x_1 + 30x_2 \le 6$
- [x] $40x_1 + 30x_2 \le 360$
- [ ] $40x_1 + 30x_2 \ge 360$
> 6 heures font 360 minutes, et le temps machine est une limite haute.

### Seul B passe en finition, 1 h par unité, avec 35 h disponibles. Quelle est la ligne ?
- [ ] $x_1 + x_2 \le 35$
- [x] $x_2 \le 35$
- [ ] $x_1 \le 35$
> A ne passe pas en finition, donc son coefficient est 0.

### Après renommage, quelle variable est l'écart de la deuxième contrainte de l'usine ?
- [ ] $x_2$
- [ ] $x_3$
- [x] $x_4$
> $x_1$ et $x_2$ sont les produits, puis $x_3$, $x_4$, $x_5$ sont les écarts des lignes 1, 2 et 3.

## Practice

1. Un fabricant de jus gagne 5 par litre de jus A et 3 par litre de jus B. A utilise 3 litres de fruits par litre et B en utilise 2. 30 litres de fruits sont disponibles. Écris le PL.
   <details><summary>Solution</summary>

   Variables : $x$ litres de A, $y$ litres de B.

   $\max Z = 5x + 3y$ sous $3x + 2y \le 30$ et $x, y \ge 0$.

   </details>

2. Écris la forme standard de $\max Z = 50x_1 + 60x_2$ avec $x_1 + 2x_2 \le 8$.
   <details><summary>Solution</summary>

   $x_1 + 2x_2 + e_3 = 8$ avec $e_3 \ge 0$, et l'objectif ne change pas.

   </details>

3. Écris la forme standard complète du premier exemple du cours, $\max Z = 400x_1 + 500x_2$ avec $40x_1 + 30x_2 \le 360$ et $20x_1 + 30x_2 \le 480$. Appelle les écarts $x_3$ et $x_4$.
   <details><summary>Solution</summary>

   $\max Z = 400x_1 + 500x_2 + 0x_3 + 0x_4$ avec $40x_1 + 30x_2 + x_3 = 360$, $20x_1 + 30x_2 + x_4 = 480$ et $x_1, x_2, x_3, x_4 \ge 0$.

   </details>

4. Type examen. Une entreprise fabrique des bureaux et des étagères. Un bureau demande 3 h de découpe et 2 h de montage. Une étagère demande 1 h de découpe et 2 h de montage. Chaque semaine il y a 60 h de découpe et 40 h de montage, et il faut fabriquer au moins 5 étagères. Un bureau rapporte 40 et une étagère 20. Écris le PL.
   <details><summary>Solution</summary>

   $x_1$ = bureaux par semaine, $x_2$ = étagères par semaine.

   $\max Z = 40x_1 + 20x_2$ avec $3x_1 + x_2 \le 60$ (découpe), $2x_1 + 2x_2 \le 40$ (montage), $x_2 \ge 5$ (minimum d'étagères) et $x_1, x_2 \ge 0$.

   Le minimum de commande est la seule ligne $\ge$, car « au moins » est une limite basse.

   </details>

5. Un éleveur mélange deux aliments. L'aliment F1 coûte 3 par kg et contient 2 unités de protéines et 1 de graisse. L'aliment F2 coûte 2 par kg et contient 1 unité de protéines et 1 de graisse. Le mélange doit contenir au moins 8 unités de protéines et au moins 6 de graisse. Écris le PL.
   <details><summary>Solution</summary>

   $x_1$ = kg de F1, $x_2$ = kg de F2.

   $\min Z = 3x_1 + 2x_2$ avec $2x_1 + x_2 \ge 8$ (protéines), $x_1 + x_2 \ge 6$ (graisse) et $x_1, x_2 \ge 0$.

   </details>
