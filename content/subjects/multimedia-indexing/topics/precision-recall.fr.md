---
id: precision-recall
title: Évaluer la recherche (précision et rappel)
lang: fr
---

## Learn

### La pertinence comme un oui ou non

Pour évaluer un système, des experts étiquettent d'abord chaque document comme **pertinent** ou **non pertinent** pour une requête. Ensuite on compare la réponse du système avec ce résultat idéal.

### Les quatre ensembles

Les quatre ensembles ne se chevauchent jamais et, ensemble, ils couvrent toute la collection.

| | Le système dit pertinent | Le système dit non pertinent |
| --- | --- | --- |
| **Vraiment pertinent** | ca : alarmes correctes (vrais positifs) | fd : faux rejets (faux négatifs) |
| **Vraiment non pertinent** | fa : fausses alarmes (faux positifs) | cd : rejets corrects (vrais négatifs) |

- **Documents pertinents** = ca + fd (choisis par les experts).
- **Documents retrouvés** = ca + fa (renvoyés par le système).
- Une fausse alarme rend seulement la liste de résultats plus longue, et l'utilisateur peut l'écarter facilement.
- Un faux rejet est plus dangereux, car l'utilisateur ne peut pas voir ce qui manque.

### Précision et rappel

$$P = \frac{ca}{ca+fa} \qquad R = \frac{ca}{ca+fd}$$

- **Précision :** parmi les documents renvoyés, combien sont pertinents. Beaucoup de fausses alarmes donnent une précision faible.
- **Rappel :** parmi tous les documents pertinents, combien ont été renvoyés. Beaucoup de faux rejets donnent un rappel faible.

Les deux valeurs sont entre 0 et 1 et n'ont de sens qu'ensemble. Renvoyer toute la collection donne un rappel parfait mais une précision catastrophique. Renvoyer moins de documents augmente en général la précision au prix du rappel.

Dans une vraie évaluation, l'ensemble renvoyé se sépare facilement en ca et fa, donc la précision est facile. Le rappel est difficile car il faut juger toute la collection. C'est pourquoi des **bancs d'essai** (benchmarks) standard fournissent des collections, des requêtes et des résultats annotés.

### Moyenne sur les requêtes (macro-évaluation)

| Requête | fa | ca | fd | cd | P | R |
| --- | --- | --- | --- | --- | --- | --- |
| Q1 | 8 | 2 | 6 | 4 | 0,2 | 0,25 |
| Q2 | 2 | 8 | 2 | 8 | 0,8 | 0,8 |
| Moyenne | | | | | 0,5 | 0,525 |

### La courbe précision-rappel

Descends la liste classée. Chaque fois que tu rencontres un document pertinent, calcule la précision et le rappel à ce rang, et place le point.

<visual name="precision-recall"></visual>

### La précision interpolée

Pour un niveau de rappel r, la **précision interpolée** est la plus grande précision trouvée à un niveau de rappel supérieur ou égal à r. Elle rend la courbe non croissante. Les niveaux de rappel jamais atteints reçoivent la précision 0.

## Learn (beginner)

### Le filet de pêche

Tu lances un filet pour attraper des sardines (pertinentes) dans une mer pleine d'autres poissons.

- La **précision** demande : de tout ce qu'il y a dans mon filet, quelle part est de la sardine ? Un filet plein de sardines est précis.
- Le **rappel** demande : de toutes les sardines de la mer, combien en ai-je attrapé ? Un énorme filet les attrape presque toutes mais ramasse aussi beaucoup de déchets.

Tu veux les deux élevés, et un bon système trouve le meilleur équilibre.

### L'exemple de l'examen

Dix images, quatre sont vraiment pertinentes : I1, I3, I5, I7. Le système renvoie I1, I2, I3, I8, I5.

- Bonnes prises (ca) : I1, I3, I5, donc 3.
- Déchets attrapés (fa) : I2, I8, donc 2.
- Ratées (fd) : I7, donc 1.
- Ignorées à raison (cd) : I4, I6, I9, I10, donc 4.

Vérification : 3 + 2 + 1 + 4 = 10, toute la collection.

La précision vaut 3 sur 5 renvoyées = 0,6. Le rappel vaut 3 sur 4 pertinentes = 0,75.

### Vérifie-toi

Formule de la précision ?

<details><summary>Réponse</summary>

P = ca / (ca + fa), la part des documents renvoyés qui sont pertinents.

</details>

### En une phrase

La précision est la part de bonnes réponses parmi celles renvoyées, le rappel est la part des bonnes réponses qui ont été trouvées.

## Key points

- ca + fa + fd + cd = taille de la collection.
- Précision = ca / (ca + fa). Rappel = ca / (ca + fd).
- Pertinents = ca + fd. Retrouvés = ca + fa.
- Donne toujours les deux valeurs.
- Courbe : calcule P et R à chaque document pertinent du classement.
- Précision interpolée au rappel r = précision maximale pour un rappel au moins égal à r.

## Cards

Q: Que sont ca, fa, fd et cd ?
A: Alarmes correctes (pertinents et renvoyés), fausses alarmes (renvoyés mais non pertinents), faux rejets (pertinents mais ratés), rejets corrects (non pertinents et non renvoyés).

Q: Formule de la précision ?
A: P = ca / (ca + fa), la part des documents renvoyés qui sont pertinents.

Q: Formule du rappel ?
A: R = ca / (ca + fd), la part des documents pertinents qui ont été renvoyés.

Q: Pourquoi les faux rejets sont-ils pires que les fausses alarmes ?
A: L'utilisateur peut facilement écarter une fausse alarme, mais il ne peut pas voir ce que le système n'a pas renvoyé.

Q: Comment obtenir facilement un rappel parfait ?
A: Renvoyer tous les documents. La précision devient alors très faible.

Q: Pourquoi le rappel est-il difficile à calculer en pratique ?
A: Il faut juger toute la collection pour connaître tous les documents pertinents.

Q: Qu'est-ce qu'un banc d'essai (benchmark) en évaluation de RI ?
A: Une collection standard avec des requêtes et des résultats pertinents annotés.

Q: Qu'est-ce que la macro-évaluation ?
A: Faire la moyenne de la précision et du rappel sur beaucoup de requêtes.

Q: Qu'est-ce que la précision interpolée au rappel r ?
A: La précision maximale obtenue à un rappel supérieur ou égal à r.

## Quiz

### Un système renvoie 5 documents, dont 3 pertinents. Il existe 8 documents pertinents. Précision et rappel ?
- [x] 60 % et 37,5 %
- [ ] 37,5 % et 60 %
- [ ] 60 % et 60 %
> P = 3/5 = 0,6 et R = 3/8 = 0,375.

### Quel ensemble contient les documents pertinents que le système a ratés ?
- [ ] ca
- [ ] fa
- [x] fd
- [ ] cd
> Les documents pertinents ratés sont les faux rejets.

### Renvoyer toute la collection donne...
- [ ] Une précision parfaite
- [x] Un rappel parfait
- [ ] Un rappel nul
> Mais la précision est très faible.

## Practice

1. La question du DS : 10 images, pertinentes I1, I3, I5, I7, le système renvoie [I1, I2, I3, I8, I5]. Trouve ca, fa, fd, cd, P et R, puis les points de la courbe P/R.
   <details><summary>Solution</summary>

   ca = 3 (I1, I3, I5), fa = 2 (I2, I8), fd = 1 (I7), cd = 4 (I4, I6, I9, I10). P = 3/5 = 0,6, R = 3/4 = 0,75.

   Points de la courbe, à chaque document pertinent trouvé dans le classement :

   - rang 1 (I1) : précision 1/1 = 1, rappel 1/4 = 0,25 ;
   - rang 3 (I3) : précision 2/3 = 0,67, rappel 2/4 = 0,5 ;
   - rang 5 (I5) : précision 3/5 = 0,6, rappel 3/4 = 0,75.

   </details>

2. TD1 ex.2 : les résultats classés sont pertinents aux rangs 1, 2, 3, 6 et 9 (les rangs 4, 5, 7, 8, 10 ne le sont pas), et il existe 10 documents pertinents au total. Donne la précision et le rappel à chaque rang pertinent et la précision interpolée pour les rappels 0 ; 0,1 ; ... ; 1.
   <details><summary>Solution</summary>

   Aux rangs pertinents : le rang 1 donne P 1, R 0,1. Le rang 2 donne P 1, R 0,2. Le rang 3 donne P 1, R 0,3. Le rang 6 donne P 4/6 = 0,67, R 0,4. Le rang 9 donne P 5/9 = 0,56, R 0,5.

   Précision interpolée : les rappels 0 à 0,3 donnent 1. Le rappel 0,4 donne 0,67 (le maximum de 0,67 et 0,56). Le rappel 0,5 donne 0,56. Les rappels 0,6 à 1 donnent 0, car ces niveaux de rappel ne sont jamais atteints.

   </details>

3. Un système renvoie 3 documents pertinents et 2 non pertinents, et il en existe 8 pertinents. Donne P et R.
   <details><summary>Solution</summary>

   P = 3/5 = 60 %. R = 3/8 = 37,5 %. Le système est plutôt précis mais rate encore beaucoup de documents pertinents.

   </details>
