---
id: sim-study-basics
title: Systèmes, modèles et cycle d'étude (chapitre 1)
lang: fr
---

## Learn

### Pourquoi modéliser avant de construire

Le 4 juin 1996, la fusée Ariane 5 a explosé 37 secondes après le décollage à cause d'une erreur logicielle. Environ 370 millions de dollars ont été perdus. Une seule erreur, jamais testée dans un modèle fidèle, a tout coûté.

Un **système** reçoit des **entrées** (requêtes, clients), utilise des **ressources internes** (un CPU, un guichetier) et produit des **sorties** (réponses, temps de réponse, résultats). Un **modèle** en est une représentation simplifiée. Une **simulation** fait évoluer le modèle dans le temps.

### Ce qu'un modèle garde et ce qu'il ignore

Un **modèle** est une représentation abstraite et simplifiée d'un système, construite pour répondre à **une question précise**. « La carte n'est pas le territoire » : le plan du métro ignore les vraies distances et les rues, mais il est parfait pour choisir une ligne. **Modéliser**, c'est choisir ce qu'on garde et ce qu'on ignore.

| Trop simple | Objectif visé | Trop détaillé |
| --- | --- | --- |
| résultats faux, l'essentiel manque | le modèle le plus simple qui répond encore correctement à la question | long à construire, incompréhensible, données introuvables |

Au guichet, on garde les dates d'arrivée, les durées de service, le nombre d'agents et la règle FIFO. On ignore la couleur des murs ou le nom de l'agent : ils ne changent aucune réponse sur l'attente.

### Quatre indicateurs d'un guichet

| Indicateur | Ce que l'on mesure | Unité |
| --- | --- | --- |
| **Temps d'attente** | durée avant le début du service | min par client |
| **Temps de séjour** | attente + durée du service | min par client |
| **Débit** | nombre de clients servis par unité de temps | clients par heure |
| **Taux d'occupation** | temps occupé / durée d'observation | % |

Données fictives des diapositives : un client arrive à 10 h 00, commence à 10 h 04 et repart à 10 h 07. Attente = 4 min, séjour = 7 min. 24 clients servis en une heure : débit 24 par heure. Guichet occupé 45 min sur 60 : occupation 45 / 60 = 75 %.

Un guichet occupé à 100 % ne garantit **pas** une faible attente : il peut être saturé, avec une longue file derrière lui.

### Pourquoi simuler, et quand ne pas le faire

L'expérience réelle est souvent trop chère, trop dangereuse ou impossible : acheter un million d'utilisateurs pour tester un cloud, couper un moteur d'avion en vol, fermer un pont dans une vraie ville. La simulation construit une version simplifiée du système **dans l'ordinateur** et expérimente dessus.

Quatre raisons de simuler :

- **Éviter les coûts** : ne pas acheter 50 serveurs « au cas où ».
- **Éviter les risques** : pas de vraie panne sur le réseau d'une banque.
- **Gagner du temps** : un an de trafic en 10 secondes de calcul.
- **Explorer le « et si ? »** : scénarios extrêmes, systèmes pas encore construits.

| Critère | Système réel | Simulation |
| --- | --- | --- |
| Coût d'un essai | élevé | très faible |
| Risque | réel (pannes, pertes) | nul |
| Répétabilité | difficile | identique à volonté |
| Vitesse | temps réel | plus rapide que le réel |

Attention : « garbage in, garbage out ». Si les hypothèses sont fausses ou les données d'entrée mauvaises, l'ordinateur donne un résultat complètement faux.

**Quand ne PAS simuler :** si une formule exacte donne déjà la réponse ; si la mesure réelle est facile et sûre (2 minutes, sans risque) ; si on n'a aucune donnée et qu'on inventerait toutes les entrées ; si le modèle coûte plus cher que le problème.

Trois approches permettent d'évaluer un système, et elles se complètent :

| Approche | Principe | Au guichet |
| --- | --- | --- |
| Mesure réelle | observer un système existant | chronométrer les attentes |
| Modèle analytique | des équations et des hypothèses explicites | une formule de l'attente |
| Simulation | exécuter un modèle et tester plusieurs configurations | comparer 1 et 2 guichets sur une journée simulée |

Les diapositives évoquent aussi le Chaos Monkey de Netflix, un outil qui provoque volontairement des pannes en production pour vérifier que le système continue de fonctionner. On peut tester en vrai quand une panne coûte peu et se répare ; la simulation explore ce qu'on ne peut pas se permettre de casser.

### Classer un modèle : trois questions indépendantes

| Question | Réponse | Exemple |
| --- | --- | --- |
| Y a-t-il du hasard ? | **Déterministe** : mêmes entrées, même résultat | TVA de 15 % sur 200 DT = 30 DT |
| | **Stochastique** : entrées aléatoires, résultat différent à chaque exécution | L'heure d'arrivée d'un client |
| Le temps compte-t-il ? | **Statique** : le temps ne joue aucun rôle | Espace disque : 500 × 10 Go = 5000 Go |
| | **Dynamique** : l'état évolue dans le temps | Une file à 10 h 00 contre 10 h 05 |
| Comment l'état change-t-il ? | **Continu** : à chaque instant | Niveau d'eau, dh/dt = q |
| | **Événements discrets** : seulement à des instants précis | Le nombre de clients change aux arrivées et aux départs |
| | **Hybride** : continu, avec des bascules brusques | Climatiseur : température continue, arrêt brusque à 20 °C |

Les trois questions sont indépendantes. « Discret » ne veut pas dire « aléatoire », ni « dates entières ». Un événement à 2,4 min reste un événement discret.

Un serveur sous une charge imprévisible est **stochastique et dynamique**. On l'étudie souvent en exécutant le modèle 100 000 fois.

### Les quatre familles de modèles

En croisant les deux premières questions, on obtient quatre familles. Les diapositives donnent un exemple de chacune :

| | Statique | Dynamique |
| --- | --- | --- |
| **Déterministe** | dimensionnement de stockage : 500 employés × 10 Go = 5 000 Go | trajectoire d'un satellite (lois de Newton, équations différentielles) |
| **Stochastique** | fiabilité d'un cluster web (**Monte Carlo**) | trafic d'un serveur web (**simulation à événements discrets**) |

**Statique et stochastique : la méthode de Monte Carlo.** Trois serveurs identiques, chacun tombe en panne un jour donné avec la probabilité 10 %. Le site tombe si au moins 2 serveurs sont en panne le même jour. On tire l'état des 3 serveurs 100 000 fois en Python, et on estime la probabilité par nombre de pannes du site / 100 000. Le temps ne joue aucun rôle : une photo, beaucoup de tirages. (Ici une formule exacte existe, 3 × 0,1² × 0,9 + 0,1³ = 0,028, mais Monte Carlo marche aussi quand il n'y en a pas.)

**Un modèle stochastique se répète.** Une seule exécution dans un monde aléatoire ne suffit jamais. Exemple des diapositives, quatre réplications d'un guichet : 4,2 ; 5,9 ; 3,8 et 5,1 min, moyenne globale 4,75 min. Comme un dé : un seul lancer ne dit rien, 1 000 lancers donnent une estimation représentative. Le chapitre 4 le précise.

<details><summary>Vérifie-toi : classe ces cinq modèles</summary>

1. Un convertisseur dinar vers euro à taux fixe. 2. Le trafic d'un site web sur 24 h avec des clics aléatoires. 3. La trajectoire d'un satellite par des équations physiques. 4. Un jeu vidéo où les ennemis apparaissent au hasard. 5. Une calculatrice de moyenne de notes d'un étudiant.

1 déterministe statique. 2 stochastique dynamique. 3 déterministe dynamique. 4 stochastique dynamique. 5 déterministe statique.

</details>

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

**4. Expérimenter et décider** : un modèle validé permet de comparer des scénarios.

1. **Définir la comparaison** : un guichet ou deux, avec la même charge d'arrivées.
2. **Organiser les essais** : même durée et mêmes règles ; plusieurs réplications si les entrées sont aléatoires.
3. **Analyser les résultats** : comparer l'attente moyenne, sa variabilité et le taux d'occupation.
4. **Justifier la décision** : l'amélioration du service vaut-elle le coût du deuxième guichet ?

La démarche est progressive et itérative : si les résultats surprennent, on revient aux hypothèses, aux données et à la validation.

Avant de coder, décris le même guichet avec une précision croissante :

1. **Modèle conceptuel** : « des clients arrivent, attendent, reçoivent un service et repartent ».
2. **Spécification** : un guichet, une file FIFO, des arrivées et des fins de service. Si le guichet est libre, le client commence.
3. **Programme** : il gère la file, l'horloge et les événements, et mémorise l'attente de chaque client.

Le chapitre 2 détaille ces trois niveaux.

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

### Les cinq pièges du modélisateur

| Piège | Conséquence |
| --- | --- |
| 1. La question floue | des semaines de travail sans conclusion utile |
| 2. Le modèle sur-complexifié | on se perd dans les détails, le code devient difficile à déboguer |
| 3. L'absence de validation | de très jolis graphiques complètement faux |
| 4. La réplication unique | des conclusions fondées sur un seul tirage aléatoire |
| 5. L'extrapolation abusive | un modèle validé pour une petite banque utilisé pour dimensionner un aéroport |

### Exemple résolu : la station de lavage doit-elle construire une deuxième ligne ?

**Énoncé** (type examen) : une station de lavage a une seule ligne de lavage. Les voitures arrivent au hasard et un lavage dure environ 4 min. Le gérant demande : « Dois-je construire une deuxième ligne ? » Écris une spécification, classe le modèle, remplis la grille des rôles, puis classe trois contrôles.

**Étape 1 : transformer la demande en une question chiffrée.** « Avec 1 ligne et 12 voitures par heure le samedi matin, quelle est l'attente moyenne ? Une deuxième ligne la fait-elle passer sous 5 min ? »

La spécification fixe aussi la **frontière** : la ligne et sa voie d'attente, la rue étant à l'extérieur. Elle nomme les **indicateurs** : attente moyenne, occupation de la ligne, voitures qui repartent. Elle pose les **hypothèses** : arrivées au hasard, durée moyenne de lavage mesurée.

**Étape 2 : classer avec les trois questions.** Les arrivées sont aléatoires : **stochastique**. La file évolue dans le temps : **dynamique**. L'état ne change qu'à l'arrivée d'une voiture ou à la fin d'un lavage : **événements discrets**.

**Étape 3 : remplir la grille des rôles.**

| Rôle | Station de lavage |
| --- | --- |
| Entité | La voiture |
| Ressource | La ligne de lavage |
| Attribut | Heure d'arrivée, type de lavage |
| Paramètre | Nombre de lignes (1 ou 2) |
| État | Voitures en attente, ligne libre ou occupée |
| Résultat | Attente moyenne |

**Étape 4 : classer les contrôles.**

- Le programme ne montre jamais plus de voitures lavées que de voitures arrivées : **vérification**. Aucune donnée réelle n'est utilisée.
- La durée moyenne de lavage est fixée à partir de 50 lavages chronométrés en novembre : **calibrage**.
- L'attente simulée du samedi est comparée aux attentes chronométrées deux autres samedis : **validation**.

**Vérification.** Chaque contrôle répond à une question différente : bien construit, quelles valeurs, bon modèle. La validation utilise des samedis qui n'ont pas servi au calibrage.

### Erreurs fréquentes

- **Écrire une spécification vague.** « Étudier la station de lavage » ne donne rien à calculer. La réponse à une bonne question est un nombre.
- **Croire que « discret » veut dire « aléatoire ».** Les trois questions sont indépendantes. Un guichet avec des données fixes est discret et déterministe.
- **Confondre état et paramètre.** « Le centre a 3 serveurs » est un paramètre. « 3 serveurs sont libres maintenant » est un état.
- **Appeler le client une ressource.** L'entité traverse le système. La ressource rend le service.
- **Appeler « validation » un contrôle du code.** Si aucune donnée réelle n'intervient, c'est une vérification.
- **Valider sur les données du calibrage.** Ces données donnent un accord presque automatique, donc elles ne testent rien.
- **Croire qu'un modèle validé est juste pour tout.** Il est validé pour une seule question.

### En une phrase

Pose une question chiffrée, classe le modèle avec trois questions, remplis la grille des rôles, puis vérifie le code, calibre sur des données et valide sur d'autres.

## Learn (beginner)

### Ce que tu sauras faire

- Dire ce que sont un système, un modèle et une simulation.
- Classer un modèle avec trois questions simples.
- Remplir la grille des rôles : entité, ressource, attribut, paramètre, état, résultat.
- Transformer une demande vague en une spécification précise.
- Distinguer vérification, calibrage et validation.
- Dire pourquoi simuler, quand ne pas le faire, et nommer les quatre familles de modèles.

### Étape 1 : système, modèle, simulation

Un **système** est une chose réelle qui reçoit des entrées, utilise des ressources et produit des sorties. Une boulangerie reçoit des clients, utilise un vendeur et produit du pain vendu et des temps d'attente.

Un **modèle** est une copie simplifiée du système. Il garde seulement ce qui compte pour ta question. Une **simulation** fait avancer le modèle dans le temps, comme un film au lieu d'une photo.

Pourquoi ? Essayer un deuxième vendeur dans la vraie boulangerie coûte de l'argent. L'essayer dans le modèle ne coûte rien. Ariane 5 montre ce que peut coûter une erreur jamais testée.

<details><summary>Essaie : un serveur web. Quelles sont les entrées, la ressource et les sorties ?</summary>

Entrées : les requêtes. Ressource : le serveur. Sorties : les réponses et leurs temps de réponse.

</details>

### Étape 2 : classer un modèle avec trois questions

1. **Y a-t-il du hasard ?** Non : **déterministe**, les mêmes entrées donnent toujours le même résultat. Oui : **stochastique**, chaque exécution peut différer.
2. **Le temps compte-t-il ?** Non : **statique**. Oui : **dynamique**.
3. **Si dynamique, comment l'état change-t-il ?** Tout le temps, comme un niveau d'eau : **continu**. Seulement à des instants précis, comme une arrivée : **événements discrets**.

Les trois réponses ne dépendent pas l'une de l'autre. Réponds à chacune séparément.

<details><summary>Essaie : une baignoire se remplit par un robinet à débit fixe, suivie minute par minute.</summary>

Dynamique (le temps compte), déterministe (pas de hasard), continu (le niveau change tout le temps).

</details>

<details><summary>Essaie : un guichet de banque où les clients arrivent au hasard.</summary>

Dynamique, stochastique, événements discrets. Le nombre de clients ne change qu'aux arrivées et aux départs.

</details>

### Étape 3 : remplir la grille des rôles

Pose six questions, toujours dans le même ordre. Exemple : une caisse de supermarché.

| Question | Rôle | Caisse |
| --- | --- | --- |
| Traverse-t-il le système ? | **Entité** | Le client |
| Rend-il le service ? | **Ressource** | Le caissier |
| Décrit-il une entité ? | **Attribut** | Heure d'arrivée, nombre d'articles |
| Est-il choisi avant l'exécution ? | **Paramètre** | Nombre de caissiers |
| Change-t-il pendant l'exécution ? | **État** | Clients en attente, caissier libre ou occupé |
| Est-il calculé à la fin ? | **Résultat** | Attente moyenne |

C'est le sens qui décide, pas le nombre. Un compte peut être un paramètre ou un état.

<details><summary>Essaie : « la caisse a 2 caissiers » et « 1 caissier est libre en ce moment ». Quels rôles ?</summary>

Le premier est un paramètre : il est fixé avant l'exécution. Le second est un état : il change pendant l'exécution.

</details>

### Étape 4 : le cycle d'étude

1. **Spécification** : pose UNE question claire dont la réponse est un nombre. Fixe la frontière, les indicateurs et les hypothèses.
2. **Conception** : choisis les variables d'état, les événements et les lois du hasard. Construis le programme (Python avec SimPy, par exemple).
3. **Test et validation** : vérifie que le modèle est correct et fidèle.
4. **Expérimenter et décider** : compare des scénarios (un guichet ou deux) avec la même charge, plusieurs exécutions, puis pèse le gain contre le coût.

<details><summary>Essaie : « améliorer la bibliothèque » est-il une spécification exploitable ?</summary>

Non, rien ne peut être calculé. Une version exploitable : « Avec 2 bibliothécaires et 40 étudiants par heure à midi, quelle est l'attente moyenne pour emprunter un livre ? »

</details>

### Étape 5 : trois contrôles, trois questions

| Contrôle | Sa question | Données réelles ? |
| --- | --- | --- |
| **Vérification** | Ai-je bien construit le modèle ? | Non, seulement le code et ses règles |
| **Calibrage** | Quelles valeurs pour les paramètres ? | Oui, pour fixer les valeurs |
| **Validation** | Ai-je construit le bon modèle ? | Oui, d'autres données, pour comparer les sorties |

La validation doit utiliser **d'autres données** que le calibrage. Sinon le modèle n'est d'accord qu'avec lui-même.

<details><summary>Essaie : le modèle donne 7 min d'attente, et les attentes chronométrées la semaine dernière, non utilisées pour les réglages, donnent aussi 7 min.</summary>

Validation : des sorties réelles sont comparées au modèle, sur des données qui n'ont pas servi au calibrage.

</details>

### Étape 6 : pourquoi simuler, et les quatre familles

**Pourquoi simuler ?** Essayer en vrai est souvent trop cher, trop risqué ou impossible. Un modèle dans l'ordinateur coûte peu, ne risque rien, se répète à volonté et va plus vite que le réel. Mais des hypothèses fausses donnent des résultats faux (« garbage in, garbage out »).

**Quand ne pas simuler :** une formule exacte existe ; la mesure réelle est facile et sûre ; on n'a aucune donnée ; le modèle coûte plus cher que le problème.

**Quatre familles.** On croise « du hasard ? » avec « le temps compte ? » :

| | Statique (une photo) | Dynamique (un film) |
| --- | --- | --- |
| Déterministe | dimensionnement de stockage : 500 × 10 Go | trajectoire d'un satellite |
| Stochastique | fiabilité d'un cluster : Monte Carlo | trafic d'un serveur web : simulation à événements discrets |

**Quatre indicateurs** d'un guichet : attente (avant le service), séjour (attente + service), débit (clients par heure), taux d'occupation (temps occupé / durée observée). Exemple : arrivée 10 h 00, début 10 h 04, départ 10 h 07 : attente 4 min, séjour 7 min.

Un modèle stochastique **s'exécute plusieurs fois** : une exécution, c'est un seul lancer de dé.

<details><summary>Essaie : un jeu où les ennemis apparaissent au hasard, et un convertisseur dinar vers euro à taux fixe. Quelles familles ?</summary>

Le jeu : stochastique (ennemis au hasard) et dynamique (il évolue dans le temps). Le convertisseur : déterministe (même entrée, même sortie) et statique (le temps ne joue aucun rôle).

</details>

### Méthode pour l'examen : classer un modèle

1. Cherche le hasard (arrivées aléatoires, durées aléatoires). Écris déterministe ou stochastique.
2. Cherche le temps (l'état évolue-t-il ?). Écris statique ou dynamique.
3. Si dynamique, demande-toi comment l'état change. Écris continu ou événements discrets.
4. Si statique, écris que continu ou discret ne s'applique pas.

### Méthode pour l'examen : vérification, calibrage ou validation ?

1. Le contrôle utilise-t-il des données réelles ? Non : **vérification**.
2. Oui, pour choisir les valeurs des paramètres : **calibrage**.
3. Oui, pour comparer les sorties du modèle à la réalité : **validation**, sur des données qui n'ont pas servi au calibrage.

### Exercice type examen, résolu lentement

**Exercice.** Une station-service a 2 pompes. Les voitures arrivent au hasard. Un plein dure entre 2 et 6 min. Le propriétaire se demande si une troisième pompe vaut le coup.

(1) Écris une spécification. (2) Classe le modèle. (3) Remplis la grille des rôles. (4) Classe ces contrôles :

- (a) la durée moyenne d'un plein est fixée à partir de 200 pleins chronométrés en octobre ;
- (b) à chaque instant, voitures entrées = voitures sorties + voitures en train de faire le plein + voitures en attente ;
- (c) l'attente moyenne simulée est comparée aux attentes chronométrées en novembre.

1. **Spécification.** « Avec 2 pompes et 20 voitures par heure au pic du soir, quelle est l'attente moyenne ? Une troisième pompe la fait-elle passer sous 2 min ? » Frontière : les pompes et leur voie d'attente. Indicateurs : attente moyenne, occupation des pompes, voitures qui repartent. Hypothèses : arrivées au hasard, plein entre 2 et 6 min.
2. **Classement.** Arrivées aléatoires : stochastique. Une file qui évolue : dynamique. Changements seulement aux arrivées et aux fins de plein : événements discrets.
3. **Grille des rôles.** Entité : la voiture. Ressource : la pompe. Attributs : heure d'arrivée, durée du plein. Paramètre : nombre de pompes (2 ou 3). État : voitures en attente, chaque pompe libre ou occupée. Résultat : attente moyenne.
4. **Contrôles.** (a) Calibrage : les données d'octobre fixent un paramètre. (b) Vérification : une règle de conservation interne au programme, sans donnée réelle. (c) Validation : des attentes réelles comparées au modèle, sur les données de novembre, pas celles d'octobre de (a).

**Réponse :** un modèle stochastique, dynamique, à événements discrets, de voitures (entités) qui utilisent des pompes (ressources), avec le nombre de pompes comme paramètre. Les contrôles sont (a) calibrage, (b) vérification, (c) validation.

### À retenir

- Système : entrées, ressources, sorties. Modèle : copie simplifiée. Simulation : le modèle exécuté dans le temps.
- Trois questions indépendantes : hasard, temps, continu ou événements discrets.
- Grille des rôles : entité, ressource, attribut, paramètre, état, résultat. C'est le sens qui décide, pas le nombre.
- Une bonne spécification pose une question dont la réponse est un nombre.
- Vérification : pas de données réelles. Calibrage : les données fixent les valeurs. Validation : d'autres données contrôlent les sorties.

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

Q: Que garde un bon modèle ?
A: Seulement ce qu'il faut pour répondre à une question précise : le modèle le plus simple qui y répond encore correctement.

Q: Les quatre indicateurs d'un guichet ?
A: Temps d'attente, temps de séjour (attente + service), débit (clients par unité de temps), taux d'occupation (temps occupé / durée observée).

Q: Quatre raisons de simuler ?
A: Éviter les coûts, éviter les risques, gagner du temps, explorer les scénarios « et si ? ».

Q: Quand ne faut-il PAS simuler ?
A: Quand une formule exacte existe, quand la mesure réelle est facile et sûre, quand on n'a aucune donnée, ou quand le modèle coûte plus cher que le problème.

Q: À quelle famille appartient la méthode de Monte Carlo ?
A: Statique et stochastique : beaucoup de tirages d'une même situation, sans évolution dans le temps.

Q: Les cinq pièges du modélisateur ?
A: La question floue, le modèle sur-complexifié, l'absence de validation, la réplication unique, l'extrapolation abusive.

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
