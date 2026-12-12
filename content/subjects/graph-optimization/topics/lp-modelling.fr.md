---
id: lp-modelling
title: "Programmation linéaire : modélisation"
lang: fr
---

## Learn

La **programmation linéaire** (PL) maximise ou minimise une fonction linéaire de plusieurs variables. Les variables sont liées par des relations linéaires appelées **contraintes**. C'est un outil majeur de la recherche opérationnelle.

### Trois étapes pour modéliser un problème

1. Identifier les **variables de décision** : les quantités à choisir.
2. Écrire la **fonction objectif** $Z$ : ce qu'on maximise (bénéfice) ou minimise (coût).
3. Écrire les **contraintes** sous forme d'équations ou d'inéquations linéaires, plus les contraintes de **positivité** ($x \ge 0$).

### Exemple 1 : maximisation

Une usine fabrique les produits A et B. Chaque jour elle dispose de 8 heures de machine $m$, de 10 kg de matière première $p$ et de 36 kg de $q$.

- Une unité de A demande 2 kg de $p$, 9 kg de $q$ et 1 heure de $m$. Elle rapporte 50 D.
- Une unité de B demande 2 kg de $p$, 4 kg de $q$ et 2 heures de $m$. Elle rapporte 60 D.

Soit $x_1$ le nombre d'unités de A et $x_2$ le nombre d'unités de B par jour.

$$
\max Z = 50x_1 + 60x_2
$$

Les contraintes sont :

- $2x_1 + 2x_2 \le 10$ (matière $p$)
- $9x_1 + 4x_2 \le 36$ (matière $q$)
- $x_1 + 2x_2 \le 8$ (machine $m$)
- $x_1, x_2 \ge 0$

### Exemple 2 : minimisation

Un sportif a besoin d'au moins 16 g de protéines, 12 g de vitamines et 18 g de calcium par jour. L'aliment P contient (2, 1, 1) g et coûte 20 D. L'aliment Q contient (1, 1, 3) g et coûte 40 D.

$$
\min Z = 20x_1 + 40x_2
$$

Les contraintes sont :

- $2x_1 + x_2 \ge 16$ (protéines)
- $x_1 + x_2 \ge 12$ (vitamines)
- $x_1 + 3x_2 \ge 18$ (calcium)
- $x_1, x_2 \ge 0$

### Variables d'écart et forme standard

Une **variable d'écart** est la différence entre ce qui est disponible et ce qui est utilisé. En ajouter une transforme une inéquation en égalité.

Pour l'usine, les trois égalités sont :

- $2x_1 + 2x_2 + e_1 = 10$
- $9x_1 + 4x_2 + e_2 = 36$
- $x_1 + 2x_2 + e_3 = 8$

Chaque $e_i \ge 0$.

La **forme canonique** garde les inéquations. La **forme standard** utilise des égalités avec des variables d'écart. L'algorithme du simplexe travaille sur la forme standard.

### Erreurs fréquentes

- Oublier les contraintes de positivité.
- Utiliser $\le$ quand l'énoncé dit « au moins » (il faut $\ge$).

## Learn (beginner)

### Que fait-on ?

Tu as une quantité limitée de choses, comme des heures, des kilos ou de l'argent. Tu veux le meilleur résultat, comme le plus grand bénéfice ou le plus petit coût. La PL est une recette pour transformer cette histoire en maths.

### Étape 1 : que puis-je choisir ?

Demande-toi : « Que décide le gérant chaque jour ? » Ici, c'est combien d'unités de A et de B fabriquer. Appelle-les $x_1$ et $x_2$. Ce sont les **variables de décision**.

### Étape 2 : que veux-je ?

Additionne le bénéfice de chaque produit. Chaque unité de A rapporte 50 et chaque unité de B rapporte 60. Le bénéfice est donc $50x_1 + 60x_2$. C'est l'**objectif**.

### Étape 3 : qu'est-ce qui me limite ?

Passe en revue chaque ressource, une ligne chacune.

- Matière première $p$ : A utilise 2 kg et B utilise 2 kg. Ensemble au plus 10, donc $2x_1 + 2x_2 \le 10$.
- La même idée donne les lignes pour $q$ et pour la machine.
- On ne peut pas fabriquer un nombre négatif d'unités, donc $x_1 \ge 0$ et $x_2 \ge 0$.

### Max ou min : quel signe ?

- Les ressources qu'on ne peut pas dépasser utilisent $\le$ (maximiser le bénéfice).
- Les besoins qu'on doit atteindre utilisent $\ge$ (minimiser le coût), comme le sportif qui a besoin d'au moins 16 g de protéines.

### Qu'est-ce qu'une variable d'écart ?

C'est le reste. Si la limite de matière est 10 kg et que tu en utilises 7, l'écart vaut 3. Ajouter le reste au membre de gauche rend les deux côtés égaux. C'est tout ce que fait une variable d'écart.

### Erreurs des étudiants

- Mélanger les unités, comme minutes et heures.
- Oublier une ligne de ressource.

### Vérifie-toi

Qu'est-ce que la fonction objectif ?

<details><summary>Réponse</summary>

La fonction linéaire à maximiser (bénéfice) ou à minimiser (coût).

</details>

### En une phrase

Choisis les inconnues, écris le but, écris une ligne par limite, et ajoute les restes pour obtenir des égalités.

## Key points

- PL : optimiser une fonction linéaire sous des contraintes linéaires.
- Modéliser en trois étapes : variables, objectif, contraintes.
- Ne pas oublier la positivité.
- La maximisation a en général des contraintes $\le$. La minimisation avec des besoins a des $\ge$.
- Une variable d'écart transforme $\le$ en $=$.
- La forme standard, ce sont des égalités plus des variables positives.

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

## Quiz

### La limite est de 10 kg de matière et une unité de A en utilise 2 kg. Quel est le terme de A dans la contrainte ?
- [ ] $x_1 \ge 2$
- [x] $2x_1$ à gauche d'une ligne $\le 10$
- [ ] $10x_1$
> Chaque unité utilise 2 kg, donc $x_1$ unités utilisent $2x_1$ kg.

### Que vaut la variable d'écart $e_1$ si $2x_1 + 2x_2 = 7$ et la limite est 10 ?
- [ ] 7
- [x] 3
- [ ] 10
> C'est la différence : $10 - 7 = 3$.

### Quel signe convient à « le régime doit contenir au moins 12 g de vitamines » ?
- [ ] $\le$
- [x] $\ge$
- [ ] $=$
> « Au moins » est une borne inférieure.

### Pourquoi ajouter $x_i \ge 0$ ?
- [x] Les quantités négatives n'ont pas de sens
- [ ] Pour agrandir le problème
- [ ] Parce que c'est facultatif
> Le modèle doit correspondre à la réalité.

## Practice

1. Un fabricant de jus gagne 5 par litre de jus A et 3 par litre de jus B. A utilise 3 litres de fruits par litre et B en utilise 2. Il dispose de 30 litres de fruits. Écris le PL.
   <details><summary>Solution</summary>

   Variables : $x$ litres de A, $y$ litres de B.

   $\max Z = 5x + 3y$ sous les contraintes $3x + 2y \le 30$ et $x, y \ge 0$.

   </details>

2. Écris la forme standard de $\max Z = 50x_1 + 60x_2$ avec $x_1 + 2x_2 \le 8$.
   <details><summary>Solution</summary>

   $x_1 + 2x_2 + e_3 = 8$ avec $e_3 \ge 0$, et l'objectif reste inchangé.

   </details>
