---
id: ir-basics
title: Bases de la recherche d'information
lang: fr
---

## Learn

### Ce qu'est la recherche d'information

La **recherche d'information (RI, en anglais IR)** consiste à trouver des données faiblement structurées (texte, images, audio, vidéo) dans une grande collection, selon un besoin d'information. Les outils qui le font sont les **systèmes de recherche d'information (SRI, en anglais IRS)**.

Le but principal d'un SRI est de renvoyer les objets **pertinents** pour une requête de l'utilisateur. Ils reviennent sous forme d'une liste ordonnée par pertinence estimée, et l'utilisateur extrait l'information des résultats.

Exemples : la recherche sur ton ordinateur, dans ta boîte mail, sur le Web, dans une base documentaire.

### Trois notions clés

- **Requête :** exprime le besoin d'information de l'utilisateur.
- **Document :** toute unité qui peut répondre à une requête : un texte, un passage, une page web, une image, une vidéo.
- **Pertinence :** dans un document pertinent, l'utilisateur trouve l'information dont il a besoin. Le système doit juger si un document est donné comme réponse.

### RI contre système de base de données

Une requête de base de données comme SELECT est une **correspondance exacte**. Un SRI cherche la **meilleure correspondance** à l'aide d'une similarité. Un SGBD classique ne peut pas répondre à « trouve toutes les images qui ressemblent à cette image ».

### Le multimédia

Le multimédia combine des types de médias :

- médias statiques : texte, images, objets 3D ;
- médias dynamiques : son, vidéo 2D, vidéo 3D.

Ils demandent un très grand espace de stockage. Les chercher par le texte qui les entoure ne suffit pas, car ce texte peut être absent, faux ou incomplet. On utilise donc la **recherche basée sur le contenu (RBC, en anglais CBR)**. Des normes de métadonnées aident : **MPEG-7** dit comment décrire le contenu et **MPEG-21** est un cadre pour un multimédia interopérable.

### Le fossé sémantique

Le **fossé sémantique** est l'absence de correspondance entre l'information visuelle et la façon dont un utilisateur l'interprète dans une situation donnée. Un ordinateur voit des nombres. Une personne voit « une femme avec un chapeau ». Combler ce fossé est la difficulté centrale.

### Niveau signal et niveau sémantique

- **Niveau signal :** des tableaux de nombres, bas niveau. Un son mono échantillonné à 16 kHz sur 16 bits, une image en niveaux de gris sur une grille 2D de valeurs sur 8 bits, une vidéo comme une suite d'images à 24 à 30 Hz.
- **Niveau sémantique :** des concepts et des mots-clés, haut niveau, abstrait et subjectif.

La recherche peut aller dans quatre directions :

- du sémantique au sémantique (classique pour le texte) ;
- du sémantique au signal (trouver des images pour un concept) ;
- du signal au signal (une image contient une partie d'une autre) ;
- du signal au sémantique (trouver des concepts pour une image).

L'approche **ascendante** (bottom-up) va du signal au sémantique. L'approche **descendante** (top-down) va du sémantique au signal.

### Deux styles de recherche

- **Recherche par l'exemple (RPE) :** extraire des descripteurs de la requête et des documents, calculer une **fonction de correspondance** (une distance ou un score de pertinence), puis classer et renvoyer une liste triée.
- **Apprentissage supervisé :** entraîner un modèle sur des documents d'apprentissage annotés, puis prédire la probabilité qu'un concept soit présent dans des documents de test.

### Choix de représentation et de moteur de recherche

Modèles de représentation : mots-clés, concepts, graphes conceptuels (niveau sémantique) ; vecteurs de caractéristiques, points d'intérêt (niveau signal) ; transcriptions audio, images clés (niveau intermédiaire). Il faut choisir la méthode d'indexation, l'organisation des index et le moteur de recherche. Difficultés : l'énorme volume de données, le travail manuel et le compromis entre qualité et coût.

### Exemples d'applications

Google Photos regroupe les photos par personnes, lieux et objets grâce à la reconnaissance automatique. Google Lens lit des objets, des codes-barres, des QR codes et du texte avec un réseau de neurones. Les systèmes peuvent être statiques (beaucoup de lectures, peu de changements) ou dynamiques, passifs (répondent aux demandes) ou actifs (déclenchent des actions, par exemple une alerte de pluie à partir de photos satellite).

### Efficacité et efficience

L'**efficience** (en anglais efficiency) concerne les ressources : mémoire, temps CPU, opérations d'E/S, temps de réponse, passage à l'échelle sur de grandes collections. L'**efficacité** (effectiveness) concerne la qualité du résultat et les vrais besoins de l'utilisateur. Ce qui compte le plus dépend de l'application.

## Learn (beginner)

### La bibliothèque sans étiquettes

Imagine une immense bibliothèque où les livres n'ont pas de titre. Pour trouver une recette de couscous, tu ouvrirais chaque livre. Un système de recherche d'information, c'est le bibliothécaire qui a déjà regardé chaque livre et peut te montrer la bonne étagère.

### Chercher une image

Si tu tapes « chat », le système peut regarder le nom du fichier. Mais le fichier s'appelle peut-être IMG_204. Alors le système regarde **dans** l'image et calcule des nombres sur les couleurs et les formes. Le problème, c'est qu'un ordinateur voit des nombres alors que toi tu vois « un chat sur un canapé ». Cette distance, c'est le **fossé sémantique**.

### Meilleure correspondance, pas correspondance exacte

Une base de données répond à « tous les étudiants avec la note 12 ». Un système de RI répond à « les 10 documents les plus proches de ma question », triés du plus proche au plus lointain.

### Vérifie-toi

Quelles sont les trois notions clés de la RI ?

<details><summary>Réponse</summary>

La requête, le document et la pertinence.

</details>

### En une phrase

La RI trouve les documents les plus pertinents pour une requête dans une immense collection, et pour le multimédia elle doit combler le fossé entre les nombres bruts et le sens humain.

## Key points

- RI : trouver les documents pertinents pour une requête, renvoyés sous forme de liste classée.
- Trois notions : requête, document, pertinence.
- SGBD : correspondance exacte. SRI : meilleure correspondance par similarité.
- La recherche basée sur le contenu est nécessaire car le texte qui entoure est peu fiable.
- Fossé sémantique : les nombres du signal contre l'interprétation humaine.
- Recherche par l'exemple : descripteurs, fonction de correspondance, classement.
- Efficience (ressources) contre efficacité (qualité).

## Cards

Q: Qu'est-ce qu'un système de recherche d'information ?
A: Un système qui trouve les documents pertinents pour une requête de l'utilisateur dans une grande collection et les renvoie sous forme de liste classée.

Q: Quelles sont les trois notions clés de la RI ?
A: La requête, le document et la pertinence.

Q: Système de RI contre système de base de données ?
A: Un SGBD fait une correspondance exacte. Un SRI fait une recherche de la meilleure correspondance par similarité.

Q: Qu'est-ce que le fossé sémantique ?
A: L'absence de correspondance entre l'information visuelle de bas niveau et l'interprétation qu'en fait un utilisateur.

Q: Pourquoi la recherche basée sur le contenu est-elle nécessaire pour les images ?
A: Le texte autour d'une image peut être absent, inexact ou incomplet.

Q: Que sont MPEG-7 et MPEG-21 ?
A: MPEG-7 normalise la description du contenu. MPEG-21 est un cadre pour un multimédia interopérable.

Q: Qu'est-ce que la recherche par l'exemple ?
A: La requête est un objet. On extrait des descripteurs de cet objet et des documents, une fonction de correspondance leur donne un score et les résultats sont classés.

Q: Niveau signal contre niveau sémantique ?
A: Le niveau signal, ce sont des tableaux de nombres (bas niveau). Le niveau sémantique, ce sont des concepts et des mots-clés (haut niveau).

Q: Ascendant contre descendant ?
A: L'ascendant va du signal au sémantique. Le descendant va du sémantique au signal.

Q: Efficience contre efficacité de la recherche ?
A: L'efficience est l'usage des ressources (temps, mémoire). L'efficacité est la qualité des résultats.

## Quiz

### Un SGBD classique ne peut pas répondre à...
- [ ] Liste tous les étudiants du groupe 2
- [x] Trouve toutes les images qui ressemblent à cette image
- [ ] Compte les commandes de 2024
> La recherche par similarité est le travail d'un système de RI.

### Le fossé sémantique est...
- [ ] Un réseau lent
- [x] Le décalage entre les données visuelles et l'interprétation humaine
- [ ] Un index manquant
> Un ordinateur voit des nombres, une personne voit du sens.

### Les résultats d'un SRI sont renvoyés...
- [ ] Au hasard
- [x] Sous forme d'une liste ordonnée par pertinence estimée
- [ ] Sous forme d'une seule réponse
> Le classement est central.

## Practice

1. Un moteur de recherche renvoie des photos de la voiture « jaguar » alors que l'utilisateur voulait l'animal. Quelle notion de RI est en cause et pourquoi est-ce difficile ?
   <details><summary>Solution</summary>

   La pertinence dépend du besoin d'information de l'utilisateur, et la requête « jaguar » est ambiguë. Le système ne peut pas connaître l'intention sans plus de contexte, donc une requête ambiguë donne de fausses alarmes (des documents non pertinents renvoyés).

   </details>
