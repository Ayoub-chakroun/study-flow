---
id: l1-mm-digital-image
title: Image numérique et couleur
lang: fr
---

## Learn

### Image et image numérique

Une image est une représentation 2D d'une scène 3D. Une **image numérique** est une grille de petits éléments appelés **pixels** (picture elements ; voxels en 3D). Le pixel (i, j) contient une valeur s(i, j), mesurée en son centre ou moyennée sur sa surface.

Une image numérique peut être acquise (scanner, appareil photo), créée (souris, tablette graphique, modélisation 3D), traitée (redimensionner, changer les couleurs) et stockée sur un disque.

### Voisinage

- **4-voisinage** : les 4 pixels qui partagent une arête.
- **8-voisinage** : les 8 pixels qui partagent une arête ou un coin.
- **6-voisinage** : sur une grille hexagonale.

### Caractéristiques d'une image

- **Dimension** : la taille.
- **Résolution** : la finesse des détails.
- **Bruit** : une brusque variation de l'intensité d'un pixel par rapport à ses voisins, due à l'éclairage ou au capteur.
- **Histogramme** : la fréquence d'apparition de chaque niveau de gris (ou couleur).
- **Luminance** : le degré de luminosité des points.
- **Contraste** : l'opposition entre régions sombres et claires.

### Définition et résolution

- **Définition** = nombre de pixels = colonnes × lignes.
- **Résolution** = pixels par pouce, en **ppp/ppi** (écran) ou **dpi** (impression). Un pouce mesure 2,54 cm.
- Résolution = Définition / Dimension, donc Définition = Résolution × Dimension.

Une feuille de 8,5 × 11 pouces scannée à 300 dpi donne 2550 × 3300 = 8 415 000 pixels.

### Niveaux de gris et bits

Chaque pixel est codé sur N bits, il prend donc 2ᴺ valeurs, de 0 (noir) à 2ᴺ − 1 (blanc). 1 bit donne 2 valeurs, 8 bits (un octet) en donnent 256, 24 bits en donnent 16 777 216.

1 Ko = 2¹⁰ = 1024 octets, 1 Mo = 2²⁰ octets, 1 Go = 2³⁰ octets.

### Quatre types d'image bitmap

Le cours écrit (p, M) : p est le nombre de matrices (plans), M + 1 le nombre de valeurs d'intensité.

| Type | (p, M) | Bits par pixel | Taille en 640 × 480 |
| --- | --- | --- | --- |
| Binaire (noir et blanc) | (1, 1) | 1 | 37,5 Ko |
| Niveaux de gris | (1, 255) | 8 | 300 Ko |
| Vraie couleur (RVB) | (3, 255) | 24 | 900 Ko |
| Couleur indexée | (1, n − 1) | indice dans une palette de n couleurs | dépend de n |

Taille = nombre de pixels × bits par pixel. 640 × 480 = 307 200 pixels ; × 24 bits = 7 372 800 bits = 921 600 octets = 900 Ko.

### Couleur : additive et soustractive

- **Synthèse additive (RVB)** : la lumière d'un écran. On part du noir ; rouge + vert + bleu donne le blanc.
- **Synthèse soustractive (CMJ)** : les pigments sur papier. On part du blanc ; cyan + magenta + jaune donne le noir.

**RVB** : chaque couleur est un triplet. {255, 255, 255} est le blanc, {255, 0, 0} un rouge pur, {100, 100, 100} un gris. Avec 8 bits par couche, 24 bits au total, un pixel peut prendre 2²⁴ ≈ 16,7 millions de couleurs.

**Cube des couleurs** : le noir à l'origine, le blanc en (255, 255, 255). Les sommets (255,0,0), (0,255,0), (0,0,255) sont le rouge, le vert, le bleu ; les sommets opposés sont le cyan, le magenta, le jaune. La diagonale du noir au blanc est l'axe des gris.

**CMJN (CMYK)** : l'impression en cyan, magenta, jaune plus du noir (key), car le mélange des trois encres donne un noir imparfait et coûteux.

Attention : avec 16 bits par couche il y a 65 536 nuances (la diapo écrit 65 535) et 2⁴⁸ ≈ 281 000 milliards de couleurs, pas 281,4 milliards.

### Images matricielles et vectorielles

| | Matricielle (bitmap) | Vectorielle |
| --- | --- | --- |
| Faite de | une grille de pixels | formes décrites par des données mathématiques (points, lignes, courbes) |
| Zoom | perte de qualité (les pixels se voient) | pas de perte de qualité |
| Taille | grandit avec la résolution | en général plus petite |
| Formats | BMP, JPEG, PNG, GIF, TIFF, RAW | SVG, EPS, WMF, EMF, Illustrator, AutoCAD |

Une ligne vectorielle stocke un point de départ, un point d'arrivée, une épaisseur, un motif et une couleur.

## Learn (beginner)

### Une mosaïque

Une image bitmap est une mosaïque de petits carreaux. Chaque carreau a une seule couleur. Zoome et tu vois les carreaux. Une image vectorielle est une recette : « dessine un cercle rouge de rayon 3 ici ». Zoome et l'ordinateur le redessine simplement plus grand.

### Calculer la taille

Multiplie trois choses : largeur en pixels, hauteur en pixels, bits par pixel. Divise par 8 pour avoir des octets, puis par 1024 pour des Ko.

### Vérifie-toi

Taille d'une image 100 × 100 en niveaux de gris ?

<details><summary>Réponse</summary>

10 000 pixels × 8 bits = 80 000 bits = 10 000 octets ≈ 9,8 Ko.

</details>

### Erreurs fréquentes

- Utiliser 1000 au lieu de 1024 pour les Ko dans ce cours.
- Oublier le ×3 (24 bits) pour une image couleur.
- Confondre additive (écran, donne le blanc) et soustractive (encre, donne le noir).

### En une phrase

Une image numérique est une grille de pixels codés chacun sur N bits, sa taille vaut pixels × bits, et la couleur vient de la lumière RVB ou de l'encre CMJ(N).

## Key points

- Définition = colonnes × lignes ; résolution = pixels par pouce (2,54 cm).
- N bits par pixel donnent 2ᴺ niveaux, 0 est le noir et 2ᴺ − 1 le blanc.
- Binaire 1 bit, gris 8 bits, vraie couleur 24 bits, indexée = indice de palette.
- Taille = pixels × bits par pixel.
- RVB est additive (donne le blanc), CMJ est soustractive (donne le noir) ; CMJN ajoute l'encre noire.
- Le bitmap perd en qualité au zoom ; le vectoriel non.

## Cards

Q: Qu'est-ce que la définition d'une image ?
A: Son nombre de pixels : colonnes × lignes.

Q: Qu'est-ce que la résolution et son unité ?
A: Les pixels par pouce (ppp, ppi, ou dpi pour l'impression). Un pouce mesure 2,54 cm.

Q: Définition d'une feuille de 8,5 × 11 pouces scannée à 300 dpi ?
A: 2550 × 3300 = 8 415 000 pixels.

Q: Taille d'une image 640 × 480 en noir et blanc ?
A: 307 200 bits = 38 400 octets = 37,5 Ko.

Q: Taille d'une image 640 × 480 en vraie couleur ?
A: 307 200 × 24 bits = 921 600 octets = 900 Ko.

Q: (p, M) pour une image en niveaux de gris ? en RVB ?
A: (1, 255) et (3, 255).

Q: Combien de couleurs avec 8 bits par couche RVB ?
A: 2²⁴ ≈ 16,7 millions.

Q: Additive ou soustractive : un écran ? une imprimante ?
A: Un écran est additif (RVB). Une imprimante est soustractive (CMJ, plus le noir).

Q: Qu'y a-t-il sur la diagonale du cube RVB ?
A: Les gris, du noir (0,0,0) au blanc (255,255,255).

Q: Pourquoi ajouter le noir (K) à CMJ ?
A: Le mélange cyan, magenta, jaune donne un noir imparfait et coûteux.

Q: Bitmap ou vectoriel pour un logo imprimé en plusieurs tailles ?
A: Vectoriel. Il s'agrandit sans perte de qualité.

Q: Qu'est-ce que le 8-voisinage d'un pixel ?
A: Les 8 pixels qui le touchent par une arête ou un coin.

## Quiz

### Quelle couleur est {0, 255, 255} en RVB ?
- [ ] Jaune
- [x] Cyan
- [ ] Magenta
> Vert + bleu donnent le cyan.

### Quel format est vectoriel ?
- [ ] PNG
- [ ] JPEG
- [x] SVG
> PNG et JPEG sont des bitmaps.

### Que stocke un pixel en couleur indexée ?
- [ ] Trois valeurs R, V, B
- [x] Un indice dans une palette
- [ ] Un bit
> La palette contient les vraies couleurs.

### Une image de 40 × 40 pixels mesure 4 × 4 pouces. Sa résolution ?
- [x] 10 dpi
- [ ] 160 dpi
- [ ] 1600 dpi
> Résolution = définition / dimension = 40 / 4.

## Practice

1. Calcule la taille en Ko d'une image 800 × 600 en niveaux de gris, puis en vraie couleur.
   <details><summary>Solution</summary>

   480 000 pixels. Gris : 480 000 octets ≈ 468,75 Ko. Couleur : 1 440 000 octets ≈ 1406,25 Ko.

   </details>

2. Une photo de 3000 × 2000 pixels est imprimée à 300 dpi. Quelle taille fait le tirage en pouces et en cm ?
   <details><summary>Solution</summary>

   Dimension = définition / résolution : 10 × 6,67 pouces, environ 25,4 × 16,9 cm.

   </details>

3. Combien de niveaux de gris avec 4 bits par pixel ? Quelle valeur est le blanc ?
   <details><summary>Solution</summary>

   2⁴ = 16 niveaux ; le blanc vaut 15.

   </details>
