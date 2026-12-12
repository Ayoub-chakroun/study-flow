---
id: sim-study-basics
title: Systèmes, modèles et cycle d'étude (chapitre 1)
lang: fr
---

## Learn

### Pourquoi modéliser avant de construire

Le 4 juin 1996, la fusée Ariane 5 a explosé 37 secondes après le décollage à cause d'une erreur logicielle. Environ 370 millions de dollars ont été perdus. Une seule erreur, jamais testée dans un modèle fidèle, a tout coûté.

Un **système** reçoit des **entrées** (requêtes, clients), utilise des **ressources internes** (un CPU, un guichetier) et produit des **sorties** (réponses, temps de réponse, résultats). Un **modèle** en est une représentation simplifiée. Une **simulation** fait évoluer le modèle dans le temps.

### Classer un modèle : trois questions indépendantes

| Question | Réponse | Exemple |
| --- | --- | --- |
| Y a-t-il du hasard ? | **Déterministe** : mêmes entrées, même résultat | TVA de 15 % sur 200 DT = 30 DT |
| | **Stochastique** : entrées aléatoires, résultat différent à chaque exécution | L'heure d'arrivée d'un client |
| Le temps compte-t-il ? | **Statique** : le temps ne joue aucun rôle | Espace disque : 500 × 10 Go = 5000 Go |
| | **Dynamique** : l'état évolue dans le temps | Une file à 10 h 00 contre 10 h 05 |
| Comment l'état change-t-il ? | **Continu** : à chaque instant | Niveau d'eau, dh/dt = q |
| | **Événements discrets** : seulement à des instants précis | Le nombre de clients change aux arrivées et aux départs |

Les trois questions sont indépendantes. « Discret » ne veut pas dire « aléatoire », ni « dates entières ». Un événement à 2,4 min reste un événement discret.

Un serveur sous une charge imprévisible est **stochastique et dynamique**. On l'étudie souvent en exécutant le modèle 100 000 fois.

### Les rôles dans un système

Le cours utilise une grille fixe. Pose chaque question à tour de rôle.

| Rôle | Question à poser | Exemple du guichet |
| --- | --- | --- |
| **Entité** | Traverse-t-il le système ? | Le client (ou une requête web) |
| **Ressource** | Rend-il le service ? | Le guichetier (ou un serveur) |
| **Attribut** | Décrit-il une entité ? | Date d'arrivée, durée de service |
| **Paramètre** | Est-il choisi avant l'expérience ? | Le nombre de guichetiers |
| **État** | Change-t-il pendant l'exécution ? | Clients en attente, guichetier libre ou occupé |
| **Résultat** | Est-il calculé après ? | Le temps d'attente moyen |

« Trois requêtes attendent » est un **état**. « Le centre a trois serveurs » est un **paramètre**. « Trois serveurs sont libres en ce moment » est de nouveau un état. C'est le sens qui décide, pas le nombre.

### Le cycle d'étude

**1. Spécification** : poser UNE question claire et chiffrée.

- Une question vague : « On va étudier le guichet de la banque. »
- Une question précise : « Avec 1 guichetier et 30 clients par heure, quelle est l'attente moyenne ? Faut-il un deuxième guichet ? »

La spécification fixe trois choses : la **frontière** du système (intérieur contre environnement), les **indicateurs** à mesurer (temps d'attente, taux d'occupation ρ, pertes) et les **hypothèses et données** disponibles.

**2. Conception** : choisir la représentation et construire l'outil. On formalise les **variables d'état** (clients en attente, guichetier libre ou occupé), les **événements** (arrivée d'un client, fin de service) et les **lois du hasard** (temps entre arrivées, durée de service). Les outils incluent Python avec SimPy, les réseaux de Petri et JMT.

**3. Test et validation** : le modèle est-il correct et fidèle ?

### Vérification, calibrage, validation

| Contrôle | Question | Exemple |
| --- | --- | --- |
| **Vérification** | Ai-je bien construit le modèle ? Chasser les bugs du code | Le compteur de clients ne devient jamais négatif. Les départs de A, B, C calculés par le programme correspondent au calcul à la main |
| **Calibrage** | Quelles valeurs pour les paramètres, d'après les données ? | Fixer le temps de service moyen à partir des mesures de septembre |
| **Validation** | Ai-je construit le bon modèle ? Comparer à la réalité | Le modèle donne 5 min d'attente, le vrai guichet aussi |

La validation doit utiliser **d'autres données** que le calibrage. Comparer avec les données qui ont servi à régler le modèle donnerait un accord presque automatique et ne testerait rien.

Un modèle est validé **pour une question**, pas pour tous les usages. Une bonne moyenne peut cacher des pics faux, une attente maximale fausse ou des abandons de clients oubliés.

> « Un modèle non validé n'est qu'une opinion déguisée en résultat scientifique. »

<details><summary>Vérifie-toi</summary>

L'équipe vérifie qu'à chaque instant, arrivés = partis + en service + en attente. Vérification ou validation ?

Vérification. C'est une loi de conservation interne au programme. Aucune donnée réelle n'intervient.

</details>

## Key points

- Système : entrées, ressources internes, sorties. Modèle : système simplifié. Simulation : le modèle exécuté dans le temps.
- Trois questions indépendantes : hasard ou non, temps ou non, continu ou événements discrets.
- Rôles : entité, ressource, attribut, paramètre, état, résultat.
- Cycle : spécification (une question chiffrée), conception, test et validation.
- Vérification : modèle bien construit. Calibrage : paramètres tirés des données. Validation : bon modèle, sur d'autres données.

## Cards

Q: Modèle déterministe ou stochastique ?
A: Déterministe : les mêmes entrées donnent toujours le même résultat. Stochastique : une partie des entrées est aléatoire, donc les résultats changent d'une exécution à l'autre.

Q: Modèle statique ou dynamique ?
A: Statique : le temps ne joue aucun rôle. Dynamique : l'état évolue dans le temps.

Q: « Discret » veut-il dire « aléatoire » ?
A: Non. Un modèle peut être à événements discrets et déterministe, comme le guichet A, B, C avec des données fixes.

Q: Classe un réservoir qui se remplit à débit constant connu, suivi dans le temps.
A: Dynamique, déterministe, continu.

Q: Dans un centre de données, quelle est l'entité et quelle est la ressource ?
A: La requête est l'entité. Le serveur est la ressource.

Q: « Le centre a trois serveurs » : état ou paramètre ?
A: Paramètre. Il est fixé avant l'expérience et reste constant.

Q: Que doit fixer l'étape de spécification ?
A: La frontière du système, les indicateurs à mesurer, et les hypothèses et données.

Q: Vérification ou validation ?
A: Vérification : ai-je bien construit le modèle (bugs) ? Validation : ai-je construit le bon modèle (conforme à la réalité) ?

Q: Qu'est-ce que le calibrage ?
A: Fixer les valeurs des paramètres à partir de données observées.

Q: Pourquoi valider sur d'autres données que celles du calibrage ?
A: Les données qui ont servi à régler le modèle sont en accord presque automatiquement, donc elles ne testent rien.

## Quiz

### Le guichet avec des dates d'arrivée et des durées de service fixes est :
- [x] Dynamique, déterministe, à événements discrets
- [ ] Statique, déterministe, continu
- [ ] Dynamique, stochastique, continu
> Le temps compte, rien n'est aléatoire, l'état ne change qu'aux arrivées et aux fins de service.

### « Deux clients attendent en ce moment » décrit :
- [ ] Un paramètre
- [x] L'état
- [ ] Un attribut
> C'est une photo instantanée qui change pendant l'exécution.

### Comparer les résultats du programme sur A, B, C avec un calcul à la main, c'est :
- [x] De la vérification
- [ ] Du calibrage
- [ ] De la validation
> Aucune donnée réelle n'intervient, seulement les règles du modèle.

### Quelle spécification est exploitable ?
- [ ] « On étudie le guichet de la banque. »
- [x] « Avec 1 guichetier et 30 clients par heure, quelle est l'attente moyenne ? »
> Une bonne question est claire et chiffrée.

## Practice

1. Une imprimante est partagée par un bureau. Remplis la grille des rôles : entité, ressource, attribut, paramètre, état, résultat (temps d'attente moyen des documents).
   <details><summary>Solution</summary>

   Entité : le document. Ressource : l'imprimante. Attributs : heure d'arrivée et nombre de pages de chaque document. Paramètre : nombre d'imprimantes (ou vitesse d'impression). État : documents dans la file, imprimante occupée ou libre. Résultat : temps d'attente moyen.

   </details>

2. Classe : (a) le guichet avec arrivées et services aléatoires ; (b) le nombre de serveurs disponibles parmi cinq, tiré au hasard à un instant donné.
   <details><summary>Solution</summary>

   (a) Dynamique, stochastique, à événements discrets. Chaque exécution est une réalisation, donc il faut répéter les exécutions. (b) Statique et stochastique. Il n'y a pas d'évolution, donc « continu ou discret » ne s'applique pas.

   </details>
