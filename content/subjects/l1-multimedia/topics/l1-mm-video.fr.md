---
id: l1-mm-video
title: La vidéo, la compression et les formats
lang: fr
---

## Learn

### Ce qu'est une vidéo

Une vidéo est une suite d'images diffusées à une certaine cadence. Au-delà d'environ 20 images par seconde, l'œil voit un mouvement continu. En multimédia elle est souvent accompagnée de son. La fluidité se mesure en **FPS** (frames per second, images par seconde).

### Vidéo analogique

La vidéo analogique est un signal continu conçu pour les écrans de télévision. Les normes dépendent de la fréquence électrique (50 Hz en Europe, 60 Hz aux USA et au Japon). Elles utilisent toutes l'affichage **entrelacé** : les lignes impaires d'abord, puis les lignes paires. Elles exploitent la rémanence des écrans à tube.

| Norme | Où | Fréquence |
| --- | --- | --- |
| PAL | Europe, Afrique, une partie de l'Asie | 50 Hz |
| NTSC | USA, Canada, Japon, Amérique centrale | 60 Hz |
| SECAM | Europe | 50 Hz |

Le PAL/SECAM code 625 lignes mais en affiche 576 (8 % servent à la synchronisation), à 25 images par seconde, en 4:3.

### Vidéo numérique

La vidéo numérique est une suite de trames, chacune une matrice rectangulaire de pixels. L'entrelacement n'est en général pas utilisé ; les moniteurs numériques rafraîchissent l'écran 75 fois par seconde ou plus.

### Compression : supprimer la redondance

- **Redondance spatiale** : information répétée dans une même image, comme une zone unie. Chaque image peut être codée en JPEG séparément : c'est le **MJPEG** (Motion JPEG). On accède directement à n'importe quelle image, ce qui convient au montage (8 à 10 Mbps).
- **Redondance temporelle** : deux images voisines sont presque identiques. On ne stocke que ce qui change.
  - **Images I** (intracodées) : images complètes codées en JPEG, les images-clés.
  - **Images P** (prédictives) : seulement les pixels modifiés depuis l'image précédente.

### Formats

| Format | Remarques |
| --- | --- |
| AVI (.avi) | Windows ; plusieurs codecs comme DivX ; fichiers légers |
| MPEG (.mpg) | normes du Moving Picture Experts Group (1988) |
| MOV / QT (.mov) | Apple QuickTime ; macOS et Windows ; concurrent de l'AVI |
| RA (.ra) | Real Audio ; streaming audio à bas débit |
| VDO (.vdo) | propriétaire, vidéo en direct sur Internet |
| VIV (.viv) | VivoActive, streaming vidéo en temps réel |

La famille MPEG : **MPEG-1** 1,5 Mbps, qualité VHS, Video CD. **MPEG-2** télévision numérique et DVD, jusqu'à 40 Mbps, audio 5.1. **MPEG-4** Web et mobile. **MPEG-7** description et recherche de contenus audio et vidéo.

## Learn (beginner)

### Un folioscope

Une vidéo est un folioscope (flip book). Chaque page est un dessin ; feuillette assez vite (plus de 20 pages par seconde) et le dessin bouge.

### Pourquoi les images P font gagner de la place

Pendant un journal télévisé, le décor bouge à peine. Au lieu d'enregistrer l'image entière 25 fois par seconde, on enregistre une image complète (I) puis seulement les changements (P).

### Vérifie-toi

Quel type de compression utilise le MJPEG ?

<details><summary>Réponse</summary>

Seulement spatiale : chaque image est un JPEG à part.

</details>

### Erreurs fréquentes

- Croire que MPEG-7 est un meilleur codec vidéo. Il sert à décrire et rechercher des contenus.
- Inverser les fréquences : PAL et SECAM 50 Hz, NTSC 60 Hz.
- Oublier que les images P dépendent de l'image précédente.

### En une phrase

Une vidéo, c'est plus de 20 images par seconde, et la compression supprime la redondance spatiale (un JPEG par image) et temporelle (images I et P).

## Key points

- Au-delà d'environ 20 images par seconde le mouvement paraît continu ; fluidité en FPS.
- Analogique : entrelacé ; PAL et SECAM 50 Hz, NTSC 60 Hz ; PAL/SECAM 625 lignes, 576 affichées, 25 images/s, 4:3.
- Redondance spatiale : MJPEG. Redondance temporelle : images I (complètes) et P (changements).
- MPEG-1 VCD, MPEG-2 DVD et TV, MPEG-4 Web et mobile, MPEG-7 description de contenus.

## Cards

Q: Qu'est-ce que le FPS ?
A: Frames per second, les images par seconde qui mesurent la fluidité d'une vidéo.

Q: Qu'est-ce que l'affichage entrelacé ?
A: Les lignes impaires s'affichent d'abord, puis les lignes paires.

Q: Fréquence du PAL, du SECAM et du NTSC ?
A: PAL et SECAM 50 Hz, NTSC 60 Hz.

Q: Combien de lignes le PAL/SECAM code-t-il et affiche-t-il ?
A: Il code 625 lignes et en affiche 576, à 25 images par seconde.

Q: Qu'est-ce que la redondance spatiale ?
A: Une information répétée dans une même image, comme une zone unie.

Q: Qu'est-ce que le MJPEG et à quoi sert-il ?
A: Chaque image codée en JPEG ; utile au montage car on accède directement à n'importe quelle image.

Q: Image I ou image P ?
A: I est une image-clé complète (JPEG) ; P ne contient que les pixels modifiés depuis l'image précédente.

Q: À quoi sert le MPEG-2 ?
A: À la télévision numérique et au DVD, jusqu'à 40 Mbps, avec un audio 5.1.

Q: À quoi sert le MPEG-7 ?
A: À décrire et rechercher des contenus audio et vidéo.

## Quiz

### Quelle norme fonctionne à 60 Hz ?
- [ ] PAL
- [x] NTSC
- [ ] SECAM
> Le NTSC est utilisé aux USA, au Canada et au Japon.

### Quelles images ne stockent que les changements ?
- [ ] Les images I
- [x] Les images P
- [ ] Les images JPEG
> P veut dire prédictive.

### Quel format appartient à Apple ?
- [ ] AVI
- [x] MOV
- [ ] RA
> QuickTime movie.

## Practice

1. Une vidéo à 25 images par seconde dure 2 minutes. Combien d'images contient-elle ?
   <details><summary>Solution</summary>

   25 × 120 = 3000 images.

   </details>

2. Taille brute d'une seconde de vidéo 640 × 480 en vraie couleur à 25 images par seconde, en Mo.
   <details><summary>Solution</summary>

   Une image fait 921 600 octets. × 25 = 23 040 000 octets ≈ 22 Mo. C'est pourquoi la compression est nécessaire.

   </details>
