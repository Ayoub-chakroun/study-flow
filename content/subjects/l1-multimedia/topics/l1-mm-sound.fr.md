---
id: l1-mm-sound
title: Le son, la numérisation et les formats audio
lang: fr
---

## Learn

### Ce qu'est le son

Le son est une onde causée par la vibration mécanique d'un support, fluide ou solide. Il se propage grâce à l'élasticité du milieu sous forme d'ondes **longitudinales**. Nos oreilles le perçoivent comme un déplacement d'air. Sans **source sonore** (instrument, voix, haut-parleur, vent ou tonnerre) rien ne vibre, donc il n'y a pas de son.

### Les quatre caractéristiques

| Caractéristique | Ce qu'elle indique | Unité ou fait |
| --- | --- | --- |
| Fréquence | son aigu ou grave | Hertz (Hz), vibrations par seconde |
| Timbre | piano ou violon sur la même note | fait d'harmoniques |
| Intensité | fort ou doux | décibels (dB), liée à l'amplitude |
| Vitesse | dépend du milieu | air environ 343 m/s, eau environ 1500 m/s |

- L'oreille humaine entend de **20 Hz à 20 kHz**. En dessous ce sont les infrasons, au-dessus les ultrasons.
- Un son complexe est une somme d'ondes sinusoïdales. La **fondamentale** est la note principale ; les autres harmoniques donnent le timbre.
- Plus le milieu est dense, plus le son va vite.

### Numériser le son

L'ordinateur a besoin de nombres. Un convertisseur analogique-numérique (CAN) le fait en trois étapes :

1. **Échantillonnage** : mesurer le signal à intervalles réguliers. La fréquence d'échantillonnage Fe fixe la qualité : plus Fe est élevée, meilleur est le son.
2. **Quantification** : donner à chaque échantillon un code binaire sur n bits, soit 2ⁿ niveaux possibles entre −Vm et +Vm. Le pas de quantification fixe la précision.
3. **Codage** : relier le signal à sa forme binaire. Le **PCM** code chaque échantillon à sa valeur réelle ; le codage **delta** enregistre les différences entre échantillons ; il existe aussi des codages prédictifs et adaptatifs.

### Le théorème de Shannon

Pour ne perdre aucune information, échantillonne au moins au double de la plus haute fréquence : **Fe ≥ 2 × Fmax**. La musique d'un CD va jusqu'à Fmax = 20 kHz, donc Fe = 44,1 kHz suffit. La voix au téléphone va jusqu'à 3700 Hz, donc le minimum est 7400 Hz, et le téléphone utilise 8 kHz.

Fréquences usuelles : CD 44,1 kHz, DVD 48 kHz, téléphonie 8 kHz, radio numérique 22,5 kHz.

Attention : la diapo écrit « Fe ≥ Fmax ». L'exemple du CD (20 kHz → 44,1 kHz) ne marche qu'avec le facteur 2.

### Taille et débit

- Taille en bits = **Fe × N × D × V** : fréquence, bits par échantillon, durée en secondes, nombre de voies (mono 1, stéréo 2).
- Débit en bits par seconde = **Fe × N × V**.

Un CD, c'est 44 100 échantillons par seconde, 16 bits, stéréo : 44 100 × 16 × 2 = 1 411 200 bit/s. Une minute fait environ 10 Mo.

Le son multicanal s'écrit X.Y : X enceintes principales, Y canaux basse fréquence (caisson de basse). 1.0 est mono, 2.0 stéréo.

### Compression

La compression produit un fichier plus court qui sonne presque pareil. Elle économise le stockage et la bande passante et accélère les transferts.

**Taux de compression = taille compressée / taille originale × 100.** 25 sur 100 donne 25 %. Avec cette définition, un taux élevé veut dire un fichier peu compressé proche de l'original, et un taux faible un petit fichier de qualité moindre.

| Sans perte | Avec perte |
| --- | --- |
| Le fichier décompressé est identique | Le fichier diffère un peu, mais sonne pareil |
| Textes, exécutables, données | Images, sons, vidéos |
| RLE, LZW, FLAC, ALAC | MP3, AAC, ATRAC, PASC, Dolby AC-3 |

Le **RLE** remplace une suite par (nombre, caractère) : AAAAAAAAZZZEEEE devient 8A3Z4E.

### Comment marche le MP3

1. Découper le fichier en petits morceaux (chunks) de même durée.
2. Analyser le spectre de chaque morceau (transformée de Fourier).
3. Supprimer les sons inaudibles selon un modèle psychoacoustique.
4. Coder le reste avec Huffman (sans perte, comme ZIP).

128 kbit/s était le débit classique ; 192 à 320 kbit/s donne une bonne qualité. Le **VBR** (débit variable) dépense moins de bits sur les passages simples, comme un silence à 64 kbit/s.

### Formats

| Format | Compression | Remarque |
| --- | --- | --- |
| CDA (.cda) | aucune | qualité CD, volumineux |
| WAV (.wav) | aucune (PCM) | Microsoft et IBM, limité à 2 Go |
| AIFF (.aif) | aucune | l'équivalent du WAV sur Mac |
| MP3 (.mp3) | avec perte | rapide, très compatible |
| WMA (.wma) | avec perte | Windows Media, DRM |
| OGG (.ogg) | avec perte (Vorbis) | open source |
| FLAC (.flac) | sans perte | libre, garde la qualité d'origine |

## Learn (beginner)

### Photographier une onde

L'échantillonnage revient à photographier une onde en mouvement plusieurs fois par seconde. Avec trop peu de photos, tu rates les oscillations rapides. Shannon dit : prends au moins deux photos par oscillation du son le plus rapide.

### Une règle graduée

La quantification revient à mesurer chaque photo avec une règle. Une règle avec plus de graduations (plus de bits) donne une valeur plus précise.

### Vérifie-toi

Quel est le débit d'un son mono à 8 kHz sur 8 bits ?

<details><summary>Réponse</summary>

8000 × 8 × 1 = 64 000 bit/s, soit 64 kbit/s.

</details>

### Erreurs fréquentes

- Oublier le nombre de voies V dans la formule de la taille.
- Confondre bits et octets : divise par 8 pour avoir des octets.
- Croire qu'un taux de compression élevé veut dire un petit fichier. Avec la définition du cours, c'est l'inverse.

### En une phrase

Le son est une onde décrite par sa fréquence, son timbre, son intensité et sa vitesse, numérisée par échantillonnage, quantification et codage, puis souvent compressée avec ou sans perte.

## Key points

- Audition : 20 Hz à 20 kHz ; infrasons en dessous, ultrasons au-dessus.
- Numérisation : échantillonnage, quantification, codage.
- Shannon : Fe ≥ 2 Fmax (CD 44,1 kHz, téléphone 8 kHz).
- Taille = Fe × N × D × V bits ; débit = Fe × N × V bit/s.
- Sans perte : RLE, LZW, FLAC, ALAC. Avec perte : MP3, AAC, WMA, OGG.
- MP3 : morceaux, Fourier, suppression des sons inaudibles, Huffman.

## Cards

Q: Quelles sont les quatre caractéristiques d'un son ?
A: La fréquence, le timbre, l'intensité et la vitesse.

Q: Quelle est la plage d'audition humaine ?
A: 20 Hz à 20 kHz. En dessous les infrasons, au-dessus les ultrasons.

Q: Qu'est-ce qui distingue un piano d'un violon qui jouent la même note ?
A: Le timbre, donné par les harmoniques.

Q: Quelles sont les trois étapes de la numérisation du son ?
A: Échantillonnage, quantification et codage.

Q: Énonce le théorème de Shannon.
A: Échantillonner au moins au double de la plus haute fréquence : Fe ≥ 2 × Fmax.

Q: Formule de la taille d'un fichier son ?
A: Fe × N × D × V bits (fréquence, bits par échantillon, secondes, voies).

Q: Débit d'un CD ?
A: 44 100 × 16 × 2 = 1 411 200 bit/s.

Q: Comment le cours calcule-t-il le taux de compression ?
A: Taille compressée / taille originale × 100.

Q: RLE de AAAAAAAAZZZEEEE ?
A: 8A3Z4E.

Q: Cite deux formats audio sans perte.
A: FLAC et ALAC.

Q: Que fait le VBR en MP3 ?
A: Il adapte le débit à la complexité du son, par exemple moins de bits pour un silence.

## Quiz

### Quelle unité mesure l'intensité ?
- [ ] Le hertz
- [x] Le décibel
- [ ] Le bit
> La fréquence est en Hz, l'intensité en dB.

### Une voix monte jusqu'à 3700 Hz. Quelle est la fréquence d'échantillonnage minimale ?
- [ ] 3700 Hz
- [x] 7400 Hz
- [ ] 44 100 Hz
> Le double de la plus haute fréquence. Le téléphone utilise 8 kHz.

### Quel format est sans perte ?
- [ ] MP3
- [ ] WMA
- [x] FLAC
> FLAC garde la qualité d'origine.

### Que code le PCM ?
- [x] Chaque échantillon à sa valeur réelle
- [ ] La différence entre échantillons
- [ ] Seulement les silences
> Le codage delta enregistre les différences.

## Practice

1. Taille de 3 minutes de son stéréo à 44,1 kHz sur 16 bits, en Mo.
   <details><summary>Solution</summary>

   44 100 × 16 × 180 × 2 = 254 016 000 bits = 31 752 000 octets, environ 30,3 Mo (1 Mo = 1024 × 1024 octets).

   </details>

2. Un fichier de 40 Mo devient 4 Mo en MP3. Calcule le taux de compression.
   <details><summary>Solution</summary>

   4 / 40 × 100 = 10 %.

   </details>

3. Écris le code RLE de WWWWBBBWW.
   <details><summary>Solution</summary>

   4W3B2W.

   </details>
