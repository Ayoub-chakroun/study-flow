---
id: sed-fifo-queue
title: Simulation à événements discrets d'un guichet FIFO (chapitre 2)
lang: fr
---

## Learn

### Ce qu'est une simulation à événements discrets

Une **simulation à événements discrets** (SED) suit un système à travers une liste chronologique d'**événements** qui modifient son état. Entre deux événements, les variables d'état restent les mêmes.

L'horloge **saute** donc d'un événement au suivant. Trois événements demandent trois visites. Une horloge qui avancerait minute par minute ferait beaucoup plus de visites pour le même résultat.

### Trois niveaux de description

L'étape « modèle » de l'étude se fait en trois niveaux, de plus en plus précis.

1. **Modèle conceptuel** : décrire le guichet avec des mots simples. « Des étudiants arrivent pour demander de l'aide. Un agent les reçoit un par un. Lorsqu'il est occupé, les autres attendent. Ils sont servis dans leur ordre d'arrivée. » Cette phrase contient déjà des choix de modélisation : un seul agent, une file commune, aucun étudiant ne quitte la file. Ce sont nos **hypothèses** ; le guichet réel peut être plus compliqué.
2. **Spécification** : transformer la description en règles assez précises pour dérouler le modèle sans improviser.

| Situation | Règle à appliquer |
| --- | --- |
| Un étudiant arrive et l'agent est **libre** | commencer son service immédiatement et programmer sa fin |
| Un étudiant arrive et l'agent est **occupé** | l'ajouter à la fin de la file FIFO |
| Un service se termine, la file **contient** des étudiants | l'étudiant servi part ; le premier de la file commence |
| Un service se termine, la file est **vide** | l'étudiant servi part ; l'agent devient libre |

On précise aussi les calculs : date de fin = date de début + durée du service.

3. **Programme** : choisir des structures de données et écrire le code. Par exemple, une variable `agent_libre` pour la disponibilité de l'agent, une liste `file_attente` dans l'ordre FIFO, un **échéancier** pour les événements programmés, et un tableau de résultats avec les dates d'arrivée, de début et de départ.

Le modèle conceptuel explique, la spécification précise, le programme exécute. Une même spécification peut être programmée en Python, en Java ou dans un autre langage.

### Événements et activités

- Un **événement** se produit à un instant et change l'état : une arrivée, une fin de service.
- Une **activité** dure. Elle commence par un événement et se termine par un autre : un service va du « début de service » à la « fin de service ».
- Une **condition** décrit une situation qui permet ou bloque un début : « agent libre et file vide ».

| Notion | Exemple | Ce qu'elle décrit |
| --- | --- | --- |
| Événement | fin du service à 5 | une occurrence à un instant |
| Activité | service de 1 à 5 | une opération qui dure (4 min) |
| Condition | agent libre et file vide | une situation qui permet ou bloque un début |

### La file contre l'échéancier

- La **file** répond à « qui attend maintenant ? ». Elle ne contient que des clients présents.
- L'**échéancier** répond à « que va-t-il se passer ? ». Il contient les événements futurs avec leurs dates.

Un client peut être dans l'échéancier sans être dans la file. Une fin de service n'est programmée que lorsque ce service **commence**, car fin = début + durée.

La boucle est toujours la même : prendre l'événement le plus proche dans l'échéancier, avancer l'horloge à sa date, appliquer sa règle, puis ajouter les nouveaux événements programmés.

### L'état : file, agents occupés, clients présents

Juste après l'arrivée de C à t = 4 (exemple fil rouge ci-dessous), A est servi, B puis C attendent. Trois nombres décrivent cet état :

- **Q** = nombre de clients dans la file = 2 ;
- **B(t)** = nombre d'agents occupés = 1 ;
- **N** = clients présents = Q + B(t) = 3.

B(t) désigne l'occupation de l'agent ; le client nommé B est une personne de l'exemple. « Personne n'attend » ne veut pas dire « personne n'est présent » : la file peut être vide alors que le dernier client est encore en service.

L'échéancier appartient au simulateur. Il contient les événements déjà programmés mais pas encore exécutés. C'est une liste, pas un oracle : il ne contient pas tout le futur. Ses dates ont trois origines :

| Origine de la date | Exemple |
| --- | --- |
| Observation rejouée | le relevé donne une arrivée à 3 min |
| Tirage à partir du modèle | à 10 min, délai tiré de 2,4 min : arrivée à 12,4 min |
| Calcul selon une règle | début à 1, durée 4 : fin programmée à 5 |

Le cœur du moteur tient en cinq étapes répétées :

| Étape | Ce que fait le programme |
| --- | --- |
| 1. Lire l'agenda | prendre l'événement le plus proche dans l'échéancier |
| 2. Mesurer | le temps écoulé depuis le dernier événement, et qui attendait pendant ce temps |
| 3. Avancer l'horloge | à la date de cet événement |
| 4. Appliquer la règle | modifier la file et l'agent, ajouter les nouveaux événements |
| 5. Recommencer | jusqu'à ce qu'il n'y ait plus rien à faire |

Le moteur saute de date en date, mais le temps sauté compte quand même dans les mesures.

### L'exemple fil rouge : A, B, C

Un guichetier, file FIFO. Clients (arrivée, service) : A(1, 4), B(3, 2), C(4, 3).

| Après | Événements traités | En service | File | Échéancier |
| --- | --- | --- | --- | --- |
| t = 1 | A arrive, guichetier libre, A commence. FIN(A, 5) programmée | A | vide | ARR(B,3), ARR(C,4), FIN(A,5) |
| t = 3 | B arrive, guichetier occupé, B entre dans la file | A | B | ARR(C,4), FIN(A,5) |
| t = 4 | C arrive, se place derrière B | A | B, C | FIN(A,5) |
| t = 5 | A part, B commence. FIN(B, 7) programmée | B | C | FIN(B,7) |
| t = 7 | B part, C commence. FIN(C, 10) programmée | C | vide | FIN(C,10) |
| t = 10 | C part | aucun | vide | vide |

À t = 7 la file est vide, mais l'exécution ne peut pas s'arrêter : C est en service et FIN(C, 10) est encore en attente. Sans horizon, on s'arrête quand la file, le guichetier et l'échéancier sont tous vides.

### La récurrence FIFO

Pour un guichetier, clients pris dans l'ordre d'arrivée :

- **début = max(arrivée, départ précédent)**
- **départ = début + service**
- **attente = début − arrivée**
- **séjour = départ − arrivée = attente + service**

| Client | Arrivée | Service | Début | Départ | Attente |
| --- | --- | --- | --- | --- | --- |
| A | 1 | 4 | 1 | 5 | 0 |
| B | 3 | 2 | 5 | 7 | 2 |
| C | 4 | 3 | 7 | 10 | 3 |

Attente moyenne = (0 + 2 + 3) / 3 = 5/3 ≈ 1,67 min.

Une date se lit « à la minute … ». Une durée se lit « pendant … minutes ». La différence de deux dates est une durée. « départ = arrivée + service » n'est juste que si l'attente est nulle.

### Deux familles de mesures

| Mesure | Famille | Diviser par |
| --- | --- | --- |
| Attente moyenne, séjour moyen | **Par client** | Nombre de clients |
| Taux d'occupation | **Sur le temps** | Guichetiers × longueur de la fenêtre |
| Débit | **Sur le temps** | Longueur de la fenêtre |
| Longueur moyenne de la file | **Sur le temps** | Longueur de la fenêtre (aire sous Q(t) / durée) |

Exemple (exercice 5) : A(0, 3), B(2, 2), C(6, 2), fenêtre [0, 8].

| Client | Début | Départ | Attente | Séjour |
| --- | --- | --- | --- | --- |
| A | 0 | 3 | 0 | 3 |
| B | 3 | 5 | 1 | 3 |
| C | 6 | 8 | 0 | 2 |

- Attente moyenne = 1/3 ≈ 0,33 min. Séjour moyen = 8/3 ≈ 2,67 min.
- Occupation = (3 + 2 + 2) / 8 = 87,5 %. Le guichetier se repose de 5 à 6.
- Débit = 3 / 8 = 0,375 client/min.
- File moyenne = 1 client-minute / 8 = 0,125 client. L'aire sous Q(t) est égale à la somme des attentes.
- Contrôle : séjour moyen = attente moyenne + service moyen = 1/3 + 7/3 = 8/3.

**Chaque résultat doit nommer sa population (quels clients ?) et sa fenêtre (quel intervalle ?).** Sinon deux nombres justes semblent contradictoires.

### Même volume, attente différente

Quatre clients de 2 min chacun, fenêtre [0, 12].

| Profil | Arrivées | Attentes | Attente moyenne | Occupation |
| --- | --- | --- | --- | --- |
| Régulier | 0, 3, 6, 9 | 0, 0, 0, 0 | 0 | 8/12 ≈ 66,7 % |
| Groupé | 0 ; 0,5 ; 1 ; 1,5 | 0 ; 1,5 ; 3 ; 4,5 | 2,25 min | 8/12 ≈ 66,7 % |

L'occupation et le débit décrivent le travail du guichetier : identiques. L'attente décrit l'expérience des clients : très différente. Un total journalier cache les pics.

### Les conventions font partie du modèle

- **Événements simultanés** : si une fin de service et une arrivée ont la même date, laquelle passe en premier ? Sans salle d'attente, cela décide si le client est accepté ou refusé.
- **Arrivées égales** : si B et C arrivent ensemble, l'ordre change leurs attentes (1,25 min contre 1 min dans l'exercice 7). Les deux réponses sont justes. Le rapport doit énoncer la règle.
- **Plusieurs guichetiers** : dire quel guichetier prend un client quand deux sont libres, par exemple le plus petit numéro.

### Deux guichetiers

A(1, 4), B(3, 2), C(4, 3), deux guichetiers, une seule file FIFO partagée, guichetier 1 d'abord quand les deux sont libres.

| Client | Guichetier | Début | Fin | Attente |
| --- | --- | --- | --- | --- |
| A | 1 | 1 | 5 | 0 |
| B | 2 | 3 | 5 | 0 |
| C | 1 | 5 | 8 | 1 |

Occupation globale = travail total / (guichetiers × fenêtre) = 9 / (2 × 10) = 45 % sur [0, 10], ou 9 / 16 = 56,25 % sur [0, 8]. Une occupation n'a de sens qu'avec sa fenêtre.

Par rapport à un seul guichetier, l'attente moyenne passe de 1,67 à 0,33 min. L'occupation baisse parce que la capacité a doublé, pas parce que les guichetiers travaillent mal. Le débit reste 3/10 client/min.

### Couper la fenêtre

On observe A, B, C seulement sur [0, 6]. À t = 6, A est parti, B est en service, C attend. L'échéancier contient FIN(B, 7). La fin de C n'est pas encore programmée.

- Occupation : A 4 min + B 1 min = 5 / 6 ≈ 83,3 %. Compter les 9 min de service donnerait 150 %, ce qui est impossible.
- Débit : seul A est parti, donc 1/6 client/min.
- Aire de la file : 1 client (3 → 4) + 2 (4 → 5) + 1 (5 → 6) = 4 client-min, donc file moyenne 4/6 ≈ 0,67.

### Les pannes annulent des événements

Une machine fabrique des pièces de 6 min à partir de t = 0. Elle tombe en panne à 20 et est réparée à 30. Les pièces se terminent à 6, 12, 18. La 4e pièce avait 2 min de faites, et sa fin était prévue à 24.

| Règle | 4e pièce | Fins après réparation |
| --- | --- | --- |
| Reprise | 30 + 4 = 34 | 34, 40, 46, 52, 58 |
| Redémarrage | 30 + 6 = 36 | 36, 42, 48, 54, 60 |

À t = 20, le simulateur doit **retirer** FIN(24) de l'échéancier. Sinon il compterait la pièce à 24 pendant la panne, puis une deuxième fois après la réparation.

### Le programme corrigé

```python
fin_agent = 0
for c in clients:                  # dans l'ordre d'arrivée
    debut = max(c.arrivee, fin_agent)
    depart = debut + c.service
    attente = debut - c.arrivee
    fin_agent = depart
occupation = temps_occupe_dans_fenetre / (nb_agents * H)
```

Bugs typiques : `debut = arrivee` ignore un guichetier occupé. `depart - arrivee` est le séjour, pas l'attente. `somme_services / nb_clients` est un service moyen, pas une occupation.

<details><summary>Vérifie-toi</summary>

À t = 1, ARR(B, 3) est dans l'échéancier. B est-il dans la file ?

Non. B est un événement futur. B n'entre dans la file qu'à t = 3, quand son arrivée est traitée.

</details>

### Exemple résolu : quatre clients, un guichetier

**Énoncé** (type examen) : un guichetier, FIFO. Clients (arrivée, service) : A(0, 3), B(1, 2), C(2, 4), D(8, 1). Déroule l'échéancier, construis le tableau, puis donne l'attente moyenne, le séjour moyen, l'occupation, le débit et la file moyenne sur [0, 12].

**Étape 1 : dérouler l'échéancier.** Toutes les arrivées connues sont dans l'échéancier au départ. Une fin de service n'est ajoutée que quand le service commence.

| Après | Événements traités | En service | File | Échéancier |
| --- | --- | --- | --- | --- |
| t = 0 | A arrive, guichetier libre, A commence. FIN(A, 3) programmée | A | vide | ARR(B,1), ARR(C,2), FIN(A,3), ARR(D,8) |
| t = 1 | B arrive, guichetier occupé, B entre dans la file | A | B | ARR(C,2), FIN(A,3), ARR(D,8) |
| t = 2 | C arrive, se place derrière B | A | B, C | FIN(A,3), ARR(D,8) |
| t = 3 | A part, B commence. FIN(B, 5) programmée | B | C | FIN(B,5), ARR(D,8) |
| t = 5 | B part, C commence. FIN(C, 9) programmée | C | vide | ARR(D,8), FIN(C,9) |
| t = 8 | D arrive, guichetier occupé, D entre dans la file | C | D | FIN(C,9) |
| t = 9 | C part, D commence. FIN(D, 10) programmée | D | vide | FIN(D,10) |
| t = 10 | D part | aucun | vide | vide |

**Étape 2 : appliquer la récurrence.** début = max(arrivée, départ précédent).

| Client | Arrivée | Service | Début | Départ | Attente | Séjour |
| --- | --- | --- | --- | --- | --- | --- |
| A | 0 | 3 | 0 | 3 | 0 | 3 |
| B | 1 | 2 | 3 | 5 | 2 | 4 |
| C | 2 | 4 | 5 | 9 | 3 | 7 |
| D | 8 | 1 | 9 | 10 | 1 | 2 |

**Étape 3 : mesures par client**, divisées par les 4 clients.

- Attente moyenne = (0 + 2 + 3 + 1) / 4 = 6/4 = **1,5 min**.
- Séjour moyen = (3 + 4 + 7 + 2) / 4 = 16/4 = **4 min**.

**Étape 4 : mesures sur le temps**, divisées par la longueur de la fenêtre, 12.

- Occupation = (3 + 2 + 4 + 1) / 12 = 10/12 ≈ **83,3 %**. Le guichetier est libre de 10 à 12.
- Débit = 4 / 12 ≈ **0,33 client/min**.
- File moyenne = 6 clients-minutes / 12 = **0,5 client**. Toutes les attentes sont dans la fenêtre, donc l'aire vaut la somme des attentes.

**Vérification.** Séjour moyen = attente moyenne + service moyen = 1,5 + 10/4 = 4. Ça correspond.

### Erreurs fréquentes

- **Écrire début = arrivée.** Si le guichetier est occupé, le client commence au départ précédent.
- **Appeler attente la différence départ − arrivée.** C'est le séjour. Attente = début − arrivée.
- **Mettre une arrivée future dans la file.** Elle reste dans l'échéancier jusqu'à sa date.
- **Programmer une fin de service à l'arrivée.** La fin n'est connue que quand le service commence.
- **S'arrêter quand la file est vide.** Un client peut encore être en service, avec sa fin dans l'échéancier.
- **Diviser l'occupation par le nombre de clients.** Divise par guichetiers × longueur de la fenêtre.
- **Compter le service après la fin de la fenêtre.** Sur une fenêtre coupée, garde seulement les minutes à l'intérieur, sinon tu peux dépasser 100 %.
- **Donner un nombre sans sa population ou sa fenêtre.** Deux nombres justes semblent alors contradictoires.
- **Garder une fin de service après une panne.** Retire-la de l'échéancier, sinon la pièce est comptée deux fois.

### En une phrase

Saute d'événement en événement, calcule début = max(arrivée, départ précédent), et donne chaque mesure avec sa population ou sa fenêtre.

## Learn (beginner)

### Ce que tu sauras faire

- Expliquer pourquoi l'horloge saute d'un événement au suivant.
- Distinguer la file de l'échéancier.
- Dérouler un guichet FIFO à la main, date par date.
- Calculer début, départ, attente et séjour avec la récurrence.
- Calculer l'attente moyenne, l'occupation, le débit et la file moyenne sur une fenêtre.

### Étape 1 : l'horloge saute

Pense à un agenda qui ne note que les moments où il se passe quelque chose. Entre deux notes, rien ne change, donc il n'y a rien à regarder.

Une simulation à événements discrets fonctionne pareil. Son horloge **saute** d'un événement au suivant. Elle ne visite jamais les minutes calmes entre les deux.

<details><summary>Essaie : A part à 5 et B part à 7. Le simulateur regarde-t-il t = 6 ?</summary>

Non. Rien ne se passe à 6, donc l'horloge saute directement de 5 à 7.

</details>

### Étape 2 : événements et activités

- Un **événement** a lieu à un instant et change l'état : une arrivée, une fin de service.
- Une **activité** dure un certain temps. Elle commence par un événement et finit par un autre : un service va de son début à sa fin.

Une **condition** est une situation qui dure entre deux événements et qui permet ou bloque un début, comme « agent libre et file vide ».

<details><summary>Essaie : « le service de A dure 4 min » et « le service de A finit à 5 ». Lequel est l'événement ?</summary>

« Finit à 5 » est l'événement, un instant. « Dure 4 min » décrit l'activité.

</details>

### Étape 3 : la file et l'échéancier

| | Répond à | Contient |
| --- | --- | --- |
| **File** | Qui attend maintenant ? | Les clients présents et pas encore servis |
| **Échéancier** | Que va-t-il se passer ? | Les événements futurs avec leurs dates |

L'échéancier est un agenda du futur. Une fin de service n'y est écrite que quand ce service **commence**, parce que fin = début + service.

L'état à un instant tient en trois nombres : **Q** (clients dans la file), **B(t)** (agents occupés) et **N = Q + B(t)** (clients présents). À t = 4 dans l'exemple A, B, C : Q = 2, B(t) = 1, N = 3.

<details><summary>Essaie : à t = 0, ARR(B, 1) est dans l'échéancier. B est-il dans la file ?</summary>

Non. B n'est pas encore là. B entre dans la file seulement à t = 1, quand son arrivée est traitée.

</details>

### Étape 4 : la boucle

1. Prends l'événement **le plus proche** dans l'échéancier.
2. Avance l'horloge à sa date.
3. Applique sa règle. **Arrivée** : si le guichetier est libre, le client commence ; sinon, il se place au bout de la file. **Fin de service** : le premier client de la file commence ; si la file est vide, le guichetier devient libre.
4. Écris les nouveaux événements dans l'échéancier (la fin d'un service qui vient de commencer).
5. Recommence jusqu'à ce que l'échéancier soit vide, ou jusqu'à l'horizon.

<details><summary>Essaie : le service de A finit et B est le premier de la file. Que se passe-t-il ?</summary>

B commence maintenant, et FIN(B, maintenant + service de B) est écrite dans l'échéancier.

</details>

### Étape 5 : la récurrence FIFO

Avec un guichetier et des clients dans l'ordre d'arrivée, tu peux te passer de l'échéancier et utiliser quatre lignes :

- **début = max(arrivée, départ précédent)** : le client attend le guichetier si besoin.
- **départ = début + service**
- **attente = début − arrivée**
- **séjour = départ − arrivée = attente + service**

<details><summary>Essaie : arrivée 4, départ précédent 7, service 3.</summary>

Début = max(4, 7) = 7. Départ = 10. Attente = 3. Séjour = 6.

</details>

### Étape 6 : deux familles de mesures

| Famille | Mesures | Diviser par |
| --- | --- | --- |
| **Par client** | Attente moyenne, séjour moyen | Nombre de clients |
| **Sur le temps** | Occupation | Guichetiers × longueur de la fenêtre |
| **Sur le temps** | Débit, file moyenne | Longueur de la fenêtre |

La file moyenne est l'aire sous la courbe de la file divisée par la fenêtre. Quand toutes les attentes sont dans la fenêtre, l'aire est la somme des attentes.

<details><summary>Essaie : un guichetier, 6 min de service au total, fenêtre [0, 10]. Occupation ?</summary>

6 / 10 = 60 %.

</details>

### Étape 7 : règles et fenêtres

- **Égalités** : si une fin de service et une arrivée ont la même date, le modèle doit dire laquelle passe en premier.
- **Plusieurs guichetiers** : dis quel guichetier prend le client quand deux sont libres, par exemple le guichetier 1.
- **Fenêtre coupée** : compte seulement ce qui se passe dedans. Un service de 7 à 10 compte 1 min dans [0, 8].

<details><summary>Essaie : pourquoi compter tous les services sur une fenêtre coupée peut-il donner 150 % ?</summary>

Les services qui dépassent la fin de la fenêtre ajoutent des minutes hors de la fenêtre. Le temps occupé dans une fenêtre ne peut jamais dépasser sa longueur.

</details>

### Méthode pour l'examen : dérouler l'échéancier à la main

1. Mets toutes les arrivées connues dans l'échéancier, triées par date.
2. Prends l'événement le plus proche. Écris une ligne : date, événements traités, en service, file, échéancier.
3. Arrivée : guichetier libre, le client commence et tu ajoutes FIN(début + service). Guichetier occupé, le client se place au bout de la file.
4. Fin de service : le premier client de la file commence et tu ajoutes sa FIN. File vide : le guichetier est libre.
5. Arrête-toi quand l'échéancier est vide, la file vide et le guichetier libre, ou à l'horizon.

### Méthode pour l'examen : calculer les mesures

1. Construis le tableau : arrivée, service, début, départ, attente, séjour.
2. Attente moyenne = somme des attentes / n. Séjour moyen = somme des séjours / n.
3. Vérifie : séjour moyen = attente moyenne + service moyen.
4. Occupation = temps occupé dans [0, H] / (guichetiers × H).
5. Débit = départs dans [0, H] / H. File moyenne = temps d'attente dans [0, H] / H.
6. À côté de chaque nombre, écris sa population ou sa fenêtre.

### Exercice type examen, résolu lentement

**Exercice.** Clients (arrivée, service) : A(0, 3), B(2, 4), C(3, 1), D(9, 2). (1) Un guichetier, FIFO : construis le tableau. (2) Donne l'attente moyenne, le séjour moyen, l'occupation, le débit et la file moyenne sur [0, 12]. (3) Refais-le avec deux guichetiers, le guichetier 1 d'abord quand les deux sont libres. (4) Avec un guichetier, donne l'occupation, le débit et la file moyenne sur [0, 6].

1. **Tableau, un guichetier.**

   | Client | Arrivée | Service | Début | Départ | Attente | Séjour |
   | --- | --- | --- | --- | --- | --- | --- |
   | A | 0 | 3 | 0 | 3 | 0 | 3 |
   | B | 2 | 4 | 3 | 7 | 1 | 5 |
   | C | 3 | 1 | 7 | 8 | 4 | 5 |
   | D | 9 | 2 | 9 | 11 | 0 | 2 |

   À t = 3, la fin de A et l'arrivée de C ont la même date. Avec un guichetier, l'ordre ne change rien : B est le premier de la file, donc B commence.

2. **Mesures sur [0, 12].** Attente moyenne = 5/4 = **1,25 min**. Séjour moyen = 15/4 = **3,75 min**. Vérification : 1,25 + 10/4 = 3,75. Occupation = 10/12 ≈ **83,3 %** (libre de 8 à 9 et de 11 à 12). Débit = 4/12 ≈ **0,33 client/min**. File moyenne = 5/12 ≈ **0,42 client**.
3. **Deux guichetiers.** A prend le guichetier 1 (0 → 3). B arrive à 2, le guichetier 2 est libre : 2 → 6. C arrive à 3, le guichetier 1 est de nouveau libre : 3 → 4. D prend le guichetier 1 à 9 : 9 → 11. Personne n'attend : attente moyenne **0**, séjour moyen 10/4 = **2,5 min**. Occupation = 10 / (2 × 12) ≈ **41,7 %**. Le débit reste 4/12.
4. **Un guichetier sur [0, 6].** À t = 6, A est parti, B est en service jusqu'à 7, C attend. Temps occupé : A 3 + B 3 = 6, donc occupation = 6/6 = **100 %**. Débit : seul A est parti, donc 1/6 ≈ **0,17 client/min**. Aire de la file : B attend de 2 à 3 (1) et C de 3 à 6 (3), donc file moyenne = 4/6 ≈ **0,67 client**.

**Réponse :** un guichetier donne une attente moyenne de 1,25 min et une occupation de 83,3 % sur [0, 12]. Deux guichetiers suppriment toute attente, mais l'occupation tombe à 41,7 % parce que la capacité a doublé.

### À retenir

- L'horloge saute d'événement en événement. La file contient qui attend maintenant, l'échéancier ce qui va se passer.
- Une fin de service est programmée quand le service commence.
- début = max(arrivée, départ précédent), attente = début − arrivée, séjour = attente + service.
- Par client : diviser par les clients. Sur le temps : diviser par la fenêtre (× guichetiers pour l'occupation).
- Chaque nombre nomme sa population ou sa fenêtre. Les égalités et le choix du guichetier sont des règles annoncées.

## Key points

- SED : l'horloge saute d'événement en événement. L'état est constant entre deux.
- Événement = instant, activité = durée entre deux événements.
- File : qui attend maintenant. Échéancier : ce qui va se passer. Une fin est programmée quand son service commence.
- début = max(arrivée, départ précédent), départ = début + service, attente = début − arrivée.
- Les mesures par client divisent par le nombre de clients. Les mesures sur le temps divisent par la fenêtre (et les guichetiers).
- Nommer la population et la fenêtre. Écrire chaque règle de départage dans le modèle.

## Cards

Q: Définis une simulation à événements discrets.
A: Un modèle qui suit une liste chronologique d'événements qui changent l'état. Entre deux événements l'état ne change pas.

Q: Événement ou activité ?
A: Un événement est instantané (arrivée, fin de service). Une activité dure, entre un événement de début et un événement de fin.

Q: File ou échéancier ?
A: La file contient les clients présents qui attendent maintenant. L'échéancier contient les événements futurs avec leurs dates.

Q: Quand une fin de service est-elle programmée ?
A: Quand le service commence, car fin = début + durée.

Q: Récurrence FIFO pour le début de service ?
A: début = max(arrivée, départ du client précédent).

Q: Relation entre séjour, attente et service ?
A: séjour = attente + service.

Q: Attentes de A(1,4), B(3,2), C(4,3) avec un guichetier ?
A: 0, 2 et 3. Moyenne 5/3 ≈ 1,67 min.

Q: Comment calcule-t-on le taux d'occupation ?
A: Temps occupé dans la fenêtre divisé par (nombre de guichetiers × longueur de la fenêtre).

Q: Comment calcule-t-on la longueur moyenne de la file ?
A: Aire sous Q(t) divisée par la longueur de la fenêtre.

Q: Pourquoi une occupation de 150 % peut-elle apparaître ?
A: On a compté du temps de service après la fin de la fenêtre. Seul le travail dans la fenêtre compte.

Q: Deux rapports peuvent-ils donner des attentes moyennes de 0 et 5/3 pour la même exécution et avoir tous deux raison ?
A: Oui, s'ils utilisent des populations différentes (clients partis avant 6 contre les trois clients).

Q: Que doit faire un simulateur de la fin prévue d'une pièce quand la machine tombe en panne ?
A: La retirer ou l'invalider, puis programmer une nouvelle fin après la réparation.

Q: Les trois niveaux de description d'un modèle ?
A: Modèle conceptuel (mots simples), spécification (règles exactes), programme (structures de données et code).

Q: Que contient la spécification d'un guichet FIFO ?
A: Les quatre règles : arrivée avec agent libre, arrivée avec agent occupé, fin avec file non vide, fin avec file vide ; et fin = début + durée.

Q: Q, B(t) et N à t = 4 dans l'exemple A(1,4), B(3,2), C(4,3) ?
A: Q = 2 (B et C attendent), B(t) = 1 (agent occupé), N = Q + B(t) = 3.

Q: Événement, activité, condition ?
A: Un événement a lieu à un instant, une activité dure, une condition est une situation qui permet ou bloque un début (agent libre et file vide).

Q: Trois origines des dates de l'échéancier ?
A: Une observation rejouée, un tirage à partir du modèle, un calcul selon une règle (fin = début + durée).

## Quiz

### Clients A(0, 2), B(1, 3), C(2, 1), un guichetier, FIFO. Quelle est l'attente de C ?
- [ ] 0
- [ ] 2
- [x] 3
> A : 0–2. B : 2–5. C commence à 5, arrivé à 2, donc attend 3.

### À t = 7 dans l'exemple A, B, C la file est vide. Peut-on s'arrêter ?
- [ ] Oui
- [x] Non, C est en service et FIN(C, 10) est en attente
> On s'arrête seulement quand la file, le guichetier et l'échéancier sont tous vides.

### Deux guichetiers, 9 min de travail, fenêtre [0, 10]. Occupation globale ?
- [ ] 90 %
- [x] 45 %
- [ ] 22,5 %
> 9 / (2 × 10).

### Arrivées régulières ou groupées, mêmes clients, mêmes services. Qu'est-ce qui est identique ?
- [x] L'occupation et le débit
- [ ] L'attente moyenne
- [ ] L'attente maximale
> Le guichetier fait le même travail. L'expérience des clients diffère.

### Un étudiant écrit `attente = depart - arrivee`. Que calcule-t-il ?
- [ ] L'attente
- [x] Le séjour
- [ ] Le service
> L'attente est début − arrivée.

## Practice

1. Un guichetier, FIFO. Clients (arrivée, service) : P(0, 5), Q(1, 2), R(2, 1), S(9, 2). Calcule les débuts, départs, attentes, l'attente moyenne et l'occupation sur [0, 12].
   <details><summary>Solution</summary>

   | Client | Début | Départ | Attente |
   | --- | --- | --- | --- |
   | P | 0 | 5 | 0 |
   | Q | 5 | 7 | 4 |
   | R | 7 | 8 | 5 |
   | S | 9 | 11 | 0 |

   Attente moyenne = 9 / 4 = 2,25 min. Travail = 5 + 2 + 1 + 2 = 10 min, donc occupation = 10 / 12 ≈ 83,3 %. Le guichetier se repose de 8 à 9 et de 11 à 12.

   </details>

2. Mêmes clients, observés seulement sur [0, 6]. Donne l'occupation, le débit et la longueur moyenne de la file.
   <details><summary>Solution</summary>

   Travail dans [0, 6] : P 5 min + Q 1 min = 6, donc occupation 100 %. Départs avant 6 : seulement P, donc débit 1/6 client/min. File : Q seul de 1 à 2 (1 client-min), Q et R de 2 à 5 (6 client-min), R seul de 5 à 6 (1 client-min). Aire 8, file moyenne 8/6 ≈ 1,33 client.

   </details>
