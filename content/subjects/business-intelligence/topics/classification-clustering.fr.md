---
id: classification-clustering
title: k-means, k-NN et DBSCAN
lang: fr
---

## Learn

### Deux familles

- **Clustering (classification non supervisée)** : les classes ne sont pas connues. On construit des groupes d'individus semblables, puis on les interprète. Exemples : k-means, DBSCAN.
- **Classification supervisée :** les classes sont connues pour les données d'apprentissage. On apprend une règle pour classer de nouveaux individus. Exemple : k-NN.

Usages en BI : segmentation des clients, analyse exploratoire, détection de fraude, recommandation de produits, prédiction.

### Distances

Pour X = (x1, ..., xp) et Y = (y1, ..., yp) :

- **Euclidienne :** la racine carrée de la somme des (xj - yj)^2. La plus courante, meilleure sur des données normalisées.
- **Manhattan (L1) :** la somme des |xj - yj|. Moins sensible aux valeurs aberrantes.
- **Minkowski :** (somme des |xj - yj|^r)^(1/r). Avec r = 1 c'est Manhattan, avec r = 2 c'est l'euclidienne.
- **Cosinus :** 1 moins (X · Y) / (‖X‖ ‖Y‖). Utilisée pour le texte et les grandes dimensions.

Il faut d'abord mettre les variables à l'échelle. Sinon, une variable mesurée en milliers dominerait une variable mesurée en unités.

### k-means

On partitionne les données en K groupes, chacun représenté par un **centroïde** (la moyenne de ses points).

1. Choisir K centroïdes initiaux au hasard.
2. **Affecter** chaque point au centroïde le plus proche.
3. **Mettre à jour** chaque centroïde comme la moyenne de ses points.
4. Répéter 2 et 3 jusqu'à ce que rien ne change.

k-means est **non déterministe** : des départs différents peuvent donner des partitions différentes. K doit être choisi à l'avance.

**Exemple détaillé (cours).** Points A(1, 1), B(1, 3), C(4, 3), D(5, 4), K = 2, avec les centroïdes initiaux C1 = A et C2 = C.

| Point | d à C1 | d à C2 | Groupe |
| --- | --- | --- | --- |
| A | 0 | √13 ≈ 3,61 | 1 |
| B | 2 | 3 | 1 |
| C | √13 ≈ 3,61 | 0 | 2 |
| D | 5 | √2 ≈ 1,41 | 2 |

Nouveaux centroïdes : C1 = ((1 + 1) / 2, (1 + 3) / 2) = (1, 2). C2 = ((4 + 5) / 2, (3 + 4) / 2) = (4,5, 3,5). Un nouveau tour donne les mêmes groupes ({A, B} et {C, D}), donc l'algorithme a convergé.

<visual name="kmeans-steps"></visual>

### k-NN

Pour classer un nouveau point, on cherche ses **k plus proches voisins** dans l'ensemble d'apprentissage et on prend la **classe majoritaire**.

**Exemple détaillé (cours).** P1(2, 2) est de classe A, P2(4, 4) de classe A, P3(6, 6) de classe B. Classer Q(5, 5) avec k = 3. Les distances sont d(Q, P1) = √18 ≈ 4,24, d(Q, P2) = √2 et d(Q, P3) = √2. Les trois voisins sont P2, P3, P1, dont deux de classe A et un de classe B, donc Q est de **classe A**.

- Un petit k est sensible au bruit. Un grand k lisse trop les frontières.
- Avantages : simple, pas de vraie phase d'apprentissage, marche pour la classification et la régression.
- Inconvénients : lent sur de grandes données, sensible au bruit, le choix de k et la mise à l'échelle sont délicats.

### DBSCAN

Un clustering **fondé sur la densité**. Il n'a pas besoin de K. Deux paramètres : **eps** (rayon du voisinage) et **MinPts** (nombre minimum de points dans un voisinage).

- **Point cœur :** a au moins MinPts points dans son eps-voisinage.
- **Point frontière :** n'est pas cœur, mais se trouve dans le voisinage d'un point cœur.
- **Bruit :** ni l'un ni l'autre. Des points isolés.

Étapes : trouver les points cœurs, créer des groupes à partir d'eux, étendre les groupes par les points connectés en densité, et marquer le reste comme bruit. DBSCAN trouve des groupes de n'importe quelle forme et détecte les valeurs aberrantes.

### Choisir

| Méthode | Besoin de K ? | Supervisée ? | Trouve le bruit ? | Forme |
| --- | --- | --- | --- | --- |
| k-means | Oui | Non | Non | Groupes ronds |
| DBSCAN | Non (eps, MinPts) | Non | Oui | N'importe quelle forme |
| k-NN | Non (k voisins) | Oui | Non | N'importe quelle frontière |

## Learn (beginner)

### Répartir des enfants à une fête

k-means : tu demandes aux enfants de former 2 groupes en se mettant près de celui qui est le « centre » de chaque groupe. Chaque enfant rejoint le centre le plus proche. Puis le centre se déplace au milieu de son groupe. On recommence jusqu'à ce que personne ne change de groupe.

### k-NN : demander à ses voisins

Tu emménages dans une nouvelle rue et tu te demandes si elle est bruyante. Tu demandes aux 3 voisins les plus proches. Si 2 disent « oui, bruyante », tu décides qu'elle est bruyante. C'est le k-NN avec k = 3 : le vote majoritaire des plus proches.

### DBSCAN : les foules

Une foule, c'est un endroit où beaucoup de gens se tiennent près les uns des autres. Les personnes seules et éloignées ne font partie d'aucune foule. DBSCAN trouve des foules de n'importe quelle forme, et il sait qui est seul (le bruit).

### Lequel choisir ?

Si tu as déjà des exemples étiquetés, utilise k-NN. Si tu n'as que des données non étiquetées et que tu sais combien de groupes tu veux, utilise k-means. Si les groupes peuvent avoir des formes bizarres et qu'il y a des points isolés, utilise DBSCAN.

### Vérifie-toi

Quelles sont les quatre étapes de k-means ?

<details><summary>Réponse</summary>

Centroïdes initiaux aléatoires, affectation des points au centroïde le plus proche, recalcul des centroïdes comme moyennes, répétition jusqu'à convergence.

</details>

### En une phrase

k-means trouve K groupes autour de centres, k-NN copie l'étiquette des voisins les plus proches, DBSCAN trouve les foules et les points isolés.

## Key points

- Le clustering est non supervisé, la classification est supervisée.
- Distances : euclidienne, Manhattan, Minkowski, cosinus. Mettre les données à l'échelle.
- k-means : affecter au centroïde le plus proche, mettre à jour les centroïdes, recommencer. Besoin de K, non déterministe.
- k-NN : classe majoritaire des k plus proches voisins. Bien choisir k.
- DBSCAN : eps et MinPts. Points cœurs, frontières, bruit. Pas de K.

## Cards

Q: Clustering ou classification supervisée ?
A: En clustering, les classes sont inconnues et construites à partir des données. En classification supervisée, les classes sont connues pour les données d'apprentissage.

Q: Quelles sont les quatre étapes de k-means ?
A: Centroïdes initiaux aléatoires, affectation des points au centroïde le plus proche, recalcul des centroïdes comme moyennes, répétition jusqu'à convergence.

Q: Pourquoi k-means est-il non déterministe ?
A: Les centroïdes initiaux aléatoires peuvent mener à des partitions finales différentes.

Q: Quelle est la distance euclidienne entre (1, 1) et (4, 3) ?
A: √(9 + 4) = √13 ≈ 3,61.

Q: Que représente k dans k-NN ?
A: Le nombre de plus proches voisins pris en compte.

Q: Quelles sont les conséquences d'un k très petit ou très grand dans k-NN ?
A: Trop petit, il est sensible au bruit. Trop grand, il lisse trop les frontières.

Q: De quels paramètres DBSCAN a-t-il besoin ?
A: eps (rayon) et MinPts (nombre minimum de points).

Q: Quels sont les trois types de points dans DBSCAN ?
A: Les points cœurs, frontières et de bruit.

Q: Quand utilise-t-on la distance cosinus ?
A: Pour le texte et les données de grande dimension.

Q: Quelle distance est un cas particulier de Minkowski avec r = 1 ?
A: La distance de Manhattan.

## Quiz

### Dans k-NN, que représente k ?
- [ ] Le nombre de classes cibles
- [x] Le nombre de voisins pris en compte
- [ ] Le nombre d'itérations
> C'était une question de l'examen.

### Quel algorithme n'a pas besoin du nombre de groupes à l'avance ?
- [ ] k-means
- [x] DBSCAN
- [ ] Aucun
> Il utilise eps et MinPts.

### Le centroïde de k-means est...
- [ ] Le premier point du groupe
- [x] La moyenne des points du groupe
- [ ] Le point le plus éloigné
> Il est recalculé comme la moyenne à chaque tour.

### Lequel est supervisé ?
- [ ] k-means
- [ ] DBSCAN
- [x] k-NN
> Il utilise des données d'apprentissage étiquetées.

## Practice

1. Apprentissage : A(10, 15) Bon, B(5, 10) Moyen, C(2, 5) Mauvais, D(8, 13) Bon, E(3, 7) Mauvais (heures d'étude, note finale). Classe un étudiant (7, 12) avec k = 3.
   <details><summary>Solution</summary>

   Distances à (7, 12) : D(8, 13) est à √2 ≈ 1,41, B(5, 10) à √8 ≈ 2,83, A(10, 15) à √18 ≈ 4,24, E(3, 7) à √41 ≈ 6,40 et C(2, 5) à √74 ≈ 8,60. Les 3 plus proches sont D (Bon), B (Moyen) et A (Bon). Deux Bon contre un Moyen, donc l'étudiant est classé **Bon**.

   </details>

2. Applique k-means avec K = 2 aux points 1, 2, 9, 10 (une seule variable) en partant des centroïdes 1 et 2.
   <details><summary>Solution</summary>

   Tour 1 : 1 va dans C1 (distance 0), 2 va dans C2 (distance 0), 9 et 10 vont dans C2. Nouveaux centroïdes : C1 = 1, C2 = (2 + 9 + 10) / 3 = 7. Tour 2 : 2 est à distance 1 de C1 et 5 de C2, donc 2 passe dans C1. 9 et 10 restent avec C2. Nouveaux centroïdes : C1 = 1,5 et C2 = 9,5. Tour 3 : aucun changement. Les groupes sont {1, 2} et {9, 10}.

   </details>
