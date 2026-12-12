---
id: l1-mm-image-processing
title: Synthèse, numérisation et segmentation d'images
lang: fr
---

## Learn

### Synthèse, analyse, traitement

- **Infographie** : utiliser l'ordinateur pour créer, mémoriser et manipuler des images.
- **Synthèse d'images** : l'ordinateur génère une image à partir d'un modèle. Elle est interactive quand l'utilisateur la contrôle avec une souris, un crayon optique ou un clavier.
- **Analyse d'images** : l'ordinateur interprète le monde à travers des images et en extrait du sens ou des décisions.
- **Traitement d'images** : transformer des images pour les améliorer ou en extraire des informations.

La synthèse va du modèle vers l'image. L'analyse va de l'image vers un modèle.

Les trois phases de la synthèse :

1. **Modélisation** : une description mathématique des objets de la scène.
2. **Gestion du modèle** : ce qui doit être vu et comment.
3. **Rendu** : produire l'image à partir du modèle.

### Acquisition

Il faut des sources de lumière et un système de prise de vue. L'optique focalise la scène sur un capteur (papier photo, cellules CCD). Pour être traitée par un ordinateur, l'image doit ensuite être numérisée.

### Numérisation : échantillonnage et quantification

Une image est continue ; sa version numérique est discrète. Deux étapes :

- **Échantillonnage** (spatial) : découper l'image en pixels. Il fixe la résolution spatiale. Trop grossier, l'image devient inexploitable ; trop fin, il y a trop de pixels. Le sous-échantillonnage enlève des points, le sur-échantillonnage en ajoute.
- **Quantification** (couleur) : coder chaque échantillon sur un nombre limité de bits. N bits donnent 2ᴺ niveaux de 0 (noir) à 2ᴺ − 1 (blanc). Trop peu de bits détruisent l'information ; trop de bits sont inutiles.

Les trois mesures de taille sont liées : **Résolution = Définition / Dimension**, **Définition = Résolution × Dimension**, **Dimension = Définition / Résolution**.

### Segmentation

La segmentation partitionne une image en **zones homogènes** selon un critère : couleur, texture, niveau de gris. Elle aide à identifier les objets, à chercher des images similaires, à compresser et à comprendre une scène.

Usages : médecine (tumeurs, organes), biométrie (visage, empreinte, iris), vidéo-surveillance, robotique, images satellites, lecture automatique, contrôle qualité, traitement de documents.

### Méthodes de segmentation

| Famille | Méthodes |
| --- | --- |
| Globales | seuillage par histogramme, classification des pixels (supervisée ou non), clustering (k-means, c-means), extraction de contours |
| Locales, ascendantes | **croissance de régions** : partir de graines et ajouter les voisins similaires |
| Locales, descendantes | **division-fusion** (split and merge) : diviser tant qu'une région n'est pas homogène, puis fusionner les voisines similaires |
| Mixtes | contours actifs, coopération régions-contours |

### Seuillage

Choisis un seuil s, à la main ou automatiquement (méthode d'Otsu). Chaque pixel devient 1 si sa valeur est au moins s, sinon 0. C'est la binarisation.

Avec s = 5 :

```
2 7 3        0 1 0
6 5 1   ->   1 1 0
9 4 8        1 0 1
```

Segmentation par histogramme : repère un pic (mode) de l'histogramme, seuille autour, garde la plus grande région connexe, puis recommence avec le pic suivant.

Les méthodes régions-contours doivent résoudre deux problèmes : **détecter** les contours et les **fermer** pour obtenir des régions complètes.

## Learn (beginner)

### Deux sens

Dessiner une maison à partir d'un plan, c'est la synthèse. Regarder une photo et dire « c'est une maison », c'est l'analyse.

### Le seuillage comme un tamis

Le seuillage est un tamis : chaque pixel plus clair que la maille reste (1), le reste passe à travers (0). Le résultat est une image noir et blanc où les objets ressortent.

### Vérifie-toi

La croissance de régions : ascendante ou descendante ?

<details><summary>Réponse</summary>

Ascendante. Elle part de petites graines et grandit. La division-fusion est descendante.

</details>

### Erreurs fréquentes

- Confondre échantillonnage (nombre de pixels) et quantification (nombre de bits par pixel).
- Oublier de dire quel côté du seuil donne 1. Énonce la règle.
- Dire que la division-fusion est ascendante.

### En une phrase

La synthèse construit des images à partir de modèles, la numérisation échantillonne l'espace et quantifie la couleur, et la segmentation découpe l'image en régions homogènes, par exemple par seuillage.

## Key points

- Synthèse : du modèle à l'image (modélisation, gestion, rendu). Analyse : de l'image au sens.
- L'échantillonnage fixe le nombre de pixels ; la quantification fixe les bits par pixel.
- Résolution = Définition / Dimension.
- Segmentation = partition en régions homogènes.
- Seuillage (manuel ou Otsu), croissance de régions (ascendante), division-fusion (descendante).

## Cards

Q: Différence entre synthèse et analyse d'images ?
A: La synthèse génère une image à partir d'un modèle ; l'analyse extrait des informations d'une image.

Q: Les trois phases de la synthèse d'images ?
A: Modélisation, gestion du modèle, rendu.

Q: Que fixe l'échantillonnage ? et la quantification ?
A: L'échantillonnage fixe le nombre de pixels ; la quantification fixe le nombre de niveaux (bits) par pixel.

Q: Qu'est-ce que la segmentation ?
A: Partitionner une image en régions homogènes selon un critère comme la couleur ou la texture.

Q: Comment marche la croissance de régions ?
A: À partir de pixels graines, elle ajoute les voisins similaires. Elle est ascendante.

Q: Comment marche la division-fusion ?
A: Diviser les régions jusqu'à ce que chacune soit homogène, puis fusionner les voisines similaires. Elle est descendante.

Q: Cite une méthode de seuillage automatique.
A: La méthode d'Otsu.

Q: Deux problèmes de la segmentation par contours ?
A: Détecter les contours et les fermer.

## Quiz

### Quelle méthode est descendante ?
- [ ] La croissance de régions
- [x] La division-fusion
- [ ] k-means
> Elle part de l'image entière et la divise.

### Une image 2 × 2 [3 8; 5 1] est seuillée avec s = 5 (1 si valeur ≥ 5). Résultat ?
- [x] [0 1; 1 0]
- [ ] [1 0; 0 1]
- [ ] [0 1; 0 0]
> 8 et 5 atteignent le seuil.

### Trop peu de bits en quantification donne
- [x] une perte d'information dans l'image
- [ ] trop de pixels
- [ ] une image vectorielle
> Des nuances voisines tombent dans le même niveau.

## Practice

1. Binarise avec s = 4 (1 si valeur ≥ 4) : lignes [1 4 6], [3 9 2], [5 0 4].
   <details><summary>Solution</summary>

   ```
   0 1 1
   0 1 0
   1 0 1
   ```

   </details>

2. Donne un usage de la segmentation en médecine, un en biométrie et un dans l'industrie.
   <details><summary>Solution</summary>

   Délimiter une tumeur ; reconnaître un visage ou une empreinte ; contrôler la qualité sur une chaîne de production.

   </details>
