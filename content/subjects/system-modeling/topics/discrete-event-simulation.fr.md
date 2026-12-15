---
id: discrete-event-simulation
title: Simulation à événements discrets, files d'attente et SimPy
lang: fr
---

## Learn

### Deux façons de faire avancer le temps

Une simulation dynamique doit faire passer le temps. Il y a deux grandes façons.

- **Pas de temps fixe** (incrément constant) : l'horloge avance d'un petit pas régulier, par exemple 1 seconde. À chaque pas, on met à jour le système. C'est simple, mais on gaspille du travail quand rien ne se passe.
- **Ordonnancement des événements** (événement suivant) : l'horloge **saute** d'un événement au suivant. Entre deux événements rien ne change, donc on saute ce temps.

La plupart des modèles de files d'attente utilisent l'ordonnancement des événements. Un modèle dont l'état change à des instants séparés est un modèle **à événements discrets**.

### Les éléments d'un modèle à événements discrets

- **Variables d'état** : ce qui décrit le système maintenant, par exemple la longueur de la file `LQ(t)` et le nombre de serveurs occupés `LS(t)`.
- **Événements** : ce qui change l'état, par exemple une arrivée `A`, un départ `D`, la fin de la simulation `E`.
- **Liste des événements** (échéancier) : les événements futurs triés par date. Le simulateur prend toujours le plus proche, avance l'horloge à sa date et exécute son traitement.
- **Statistiques** : des compteurs mis à jour aux événements, comme la somme des temps d'attente.

La boucle principale : prendre l'événement le plus proche, avancer l'horloge, mettre à jour l'état, planifier de nouveaux événements, recommencer jusqu'à l'événement de fin.

### Vocabulaire des files d'attente

Une file d'attente se décrit par ses arrivées, son service, le nombre de serveurs et la capacité ou la population :

- **Population infinie** : les clients viennent d'une source immense, donc les arrivées ne dépendent pas du nombre de clients à l'intérieur (un magasin, un site web).
- **Population finie** : un nombre limité de clients (10 machines qui tombent en panne et appellent un réparateur), donc les arrivées ralentissent quand beaucoup sont déjà dans le système.
- **File finie** : la salle d'attente a une taille limite, et les clients en trop sont perdus.

La file **M/M/1** a des arrivées de Poisson (écarts exponentiels entre clients), un temps de service exponentiel et un seul serveur. Un cabinet vétérinaire avec un seul vétérinaire, des arrivées aléatoires, des consultations de durée aléatoire et une salle d'attente illimitée est une file M/M/1.

### La boucle principale, en image

```mermaid
flowchart TD
  A[Prendre l'événement le plus proche dans la liste] --> B[Avancer l'horloge à sa date]
  B --> C[Mettre à jour l'état LQ et LS]
  C --> D[Planifier les nouveaux événements qu'il crée]
  D --> E[Mettre à jour les statistiques]
  E --> F{Est-ce l'événement de fin E ?}
  F -- non --> A
  F -- oui --> G[Arrêter et donner les mesures]
```
<p class="caption">Chaque simulation à la main des examens est cette boucle, écrite avec une ligne de tableau par tour.</p>

### Une simulation à la main, comme à l'examen

Chaque examen jusqu'ici a un gros exercice : simuler un petit système à la main. On te donne les écarts entre arrivées et les durées de service. Tu remplis un tableau avec une ligne par événement.

Les colonnes sont toujours les mêmes :

| Colonne | Ce que tu écris |
| --- | --- |
| t | L'horloge, la date de l'événement |
| Événement | A (arrivée ou panne), D (départ ou fin de réparation), E (fin) |
| Entité | Quelle voiture, quel client ou quelle machine |
| LQ | Combien attendent dans la file, après l'événement |
| LS | Combien sont en service, après l'événement |
| Liste des événements | Les événements futurs, avec leurs dates |
| Statistiques | Les compteurs demandés, mis à jour en cumulé |

**Étape 1 : transforme les écarts en dates.** L'énoncé donne des écarts, donc additionne-les. Les écarts 0, 5, 2, 7 donnent des arrivées à 0, 5, 7, 14.

**Étape 2 : traite les événements dans l'ordre des dates.** À une arrivée, le client prend un serveur libre ou rejoint la file. À un départ, le serveur prend le client suivant de la file, ou devient libre.

**Étape 3 : planifie la suite.** Quand un service commence à la date s avec une durée d, écris le départ à s + d dans la liste des événements.

### Les événements simultanés

Deux événements peuvent tomber à la même date, par exemple un départ et une arrivée à t = 18. Tu dois choisir un ordre et le dire. Un choix courant est « départ d'abord », car il libère une place pour le nouveau.

Dans le parking de l'examen 2025, l'ordre ne change rien, car une place est toujours libre. Dans un système plein, il peut changer qui attend, donc écris toujours ta convention.

<details><summary>Vérifie-toi : des voitures arrivent avec les écarts 0, 5, 2. Quand arrivent-elles ?</summary>

À 0, 5 et 7. Les écarts s'additionnent : 0, puis 0 + 5, puis 5 + 2.

</details>

### Exemple : le parking de l'examen 2025

Un parking a 3 places. Des voitures arrivent avec les écarts 0, 5, 2, 7, 4, 6, 3 et stationnent 6, 8, 10, 4, 9, 5, 7 minutes. Les statistiques demandées sont :

- **S** : la somme des temps de réponse des voitures parties (attente plus stationnement) ;
- **F** : le nombre de voitures restées 5 minutes ou plus ;
- **ND** : le nombre de départs.

Les arrivées sont à 0, 5, 7, 14, 18, 24, 27, et les départs à 6, 13, 17, 18, 27, 29, 34. Au plus 2 voitures sont garées en même temps, donc personne n'attend et LQ reste à 0.

Donc S = 6 + 8 + 10 + 4 + 9 + 5 + 7 = 49, F = 6 et ND = 7.

### Population finie : l'atelier de réparation

L'examen 2026 utilise un autre type de système. Une usine a quelques machines et un seul technicien. Une machine qui marche peut tomber en panne, et une machine en panne attend le technicien.

Ici les « clients » sont les machines elles-mêmes, donc la population est **finie**. Deux règles en découlent :

- Une machine en panne, ou en réparation, **ne peut pas retomber en panne**.
- Si toutes les machines sont en panne quand une panne est prévue, cette panne **attend** qu'une machine revienne.

LS compte les machines arrêtées (en attente ou en réparation), de 0 au nombre de machines. LQ compte les machines qui attendent le technicien, donc LQ = LS - 1 pendant que le technicien travaille.

<details><summary>Vérifie-toi : 4 machines, LS = 4. La panne suivante peut-elle arriver maintenant ?</summary>

Non. Les 4 machines sont arrêtées, donc aucune ne peut tomber en panne. La panne prévue attend la fin d'une réparation.

</details>

### SimPy : la simulation à événements discrets en Python

**SimPy** modélise chaque client comme un **processus**, un générateur Python qui utilise `yield` pour attendre. Les éléments clés :

- `env = simpy.Environment()` est l'objet central : il contient l'horloge et la liste des événements.
- `env.process(my_function(env))` crée un processus.
- `yield env.timeout(d)` attend d unités de temps.
- `simpy.Resource(env, capacity=n)` est une ressource standard : une file **FIFO** de capacité limitée (un serveur, une caissière).
- `simpy.PriorityResource` sert les demandes par priorité. **Un nombre plus petit veut dire une priorité plus haute.**
- `env.run(until=T)` lance la simulation.

```python
import simpy

def customer(env, name, server):
    arrive = env.now
    with server.request() as req:      # demander le serveur
        yield req                       # attendre de l'obtenir
        print(name, "waited", env.now - arrive)
        yield env.timeout(4)            # le service dure 4

def source(env, server):
    for i, gap in enumerate([0, 2, 1, 5]):
        yield env.timeout(gap)
        env.process(customer(env, f"C{i+1}", server))

env = simpy.Environment()
server = simpy.Resource(env, capacity=1)
env.process(source(env, server))
env.run()
```

Avec des arrivées à 0, 2, 3 et 8 et un temps de service de 4, les attentes sont 0, 2, 5 et 4. Le premier client occupe le serveur, donc les suivants attendent leur tour.

### Exemple résolu : l'atelier de réparation de l'examen 2026

**Énoncé.** Une usine a 4 machines identiques et un technicien, qui répare dans l'ordre des pannes. Une machine arrêtée ne peut pas retomber en panne. Les écarts entre pannes sont 0, 15, 10, 20, 12, 18, 8, et les durées de réparation 30, 45, 25, 40, 35, 50, 28. Simule jusqu'à 480 minutes. Calcule NB (réparations de 30 minutes au plus), NR (machines réparées) et TM (temps moyen par panne).

**Étape 1 : les dates des pannes.** Additionne les écarts : 0, 15, 25, 45, 57, 75, 83. Les durées de réparation s'utilisent dans l'ordre où les réparations commencent : la première dure 30, la deuxième 45, et ainsi de suite.

**Étape 2 : choisir la machine.** Quand plusieurs machines marchent, on fait tomber en panne celle qui marche depuis le plus longtemps. Ce nom ne change aucun nombre de la réponse.

**Étape 3 : remplir le tableau.** À dates égales, on traite le départ d'abord. Les statistiques sont cumulées.

| t | Événement | Machine | LQ | LS | Liste après | NB | NR | TM |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | A | M1 | 0 | 1 | A 15, D(M1) 30 | 0 | 0 | |
| 15 | A | M2 | 1 | 2 | A 25, D(M1) 30 | 0 | 0 | |
| 25 | A | M3 | 2 | 3 | D(M1) 30, A 45 | 0 | 0 | |
| 30 | D | M1 | 1 | 2 | A 45, D(M2) 75 | 1 | 1 | 30,0 |
| 45 | A | M4 | 2 | 3 | A 57, D(M2) 75 | 1 | 1 | 30,0 |
| 57 | A | M1 | 3 | 4 | D(M2) 75, A 75 | 1 | 1 | 30,0 |
| 75 | D | M2 | 2 | 3 | A 75, D(M3) 100 | 1 | 2 | 37,5 |
| 75 | A | M2 | 3 | 4 | D(M3) 100, A attend | 1 | 2 | 37,5 |
| 100 | D | M3 | 2 | 3 | A 100, D(M4) 140 | 2 | 3 | 33,3 |
| 100 | A | M3 | 3 | 4 | D(M4) 140 | 2 | 3 | 33,3 |
| 140 | D | M4 | 2 | 3 | D(M1) 175 | 2 | 4 | 35,0 |
| 175 | D | M1 | 1 | 2 | D(M2) 225 | 2 | 5 | 35,0 |
| 225 | D | M2 | 0 | 1 | D(M3) 253 | 2 | 6 | 37,5 |
| 253 | D | M3 | 0 | 0 | E 480 | 3 | 7 | 36,1 |
| 480 | E | | 0 | 0 | | 3 | 7 | 36,1 |

**Étape 4 : la panne bloquée.** La panne prévue à 83 trouve LS = 4 : toutes les machines sont arrêtées. Elle ne peut pas arriver, donc elle attend la fin de réparation suivante, à 100.

**Étape 5 : les résultats.** NB = 3 (les réparations de 30, 25 et 28). NR = 7. TM = (30 + 45 + 25 + 40 + 35 + 50 + 28)/7 = 253/7 = 36,1 minutes.

**Vérifie le résultat.** Les réparations s'enchaînent sans pause de 0 à 253, et 253 est la somme des sept durées. C'est juste, car le technicien n'est jamais inactif quand une machine attend.

Le corrigé de l'examen ne compte que la durée de réparation dans TM. Si ton enseignant veut le temps total d'indisponibilité, de la panne au redémarrage, ajoute les attentes. Cela donne 30 + 60 + 75 + 95 + 118 + 150 + 153 = 681, donc 681/7 = 97,3 minutes. Écris lequel tu calcules.

### Erreurs fréquentes

- **Utiliser les écarts comme des dates.** L'énoncé donne des écarts entre arrivées. Additionne-les avant de commencer.
- **Prendre les durées dans l'ordre des clients quand des clients attendent.** Dans l'atelier, les durées sont données dans l'ordre où les réparations commencent.
- **Laisser une machine en panne retomber en panne.** Dans une population finie, seules les machines qui marchent peuvent tomber en panne.
- **Oublier l'événement de fin E.** Le tableau finit avec E à la date de fin, avec les valeurs finales des statistiques.
- **Ne pas dire l'ordre des événements simultanés.** Écris ta règle une fois, par exemple « départ d'abord ».
- **Confondre LQ et LS.** LQ compte seulement ceux qui attendent. LS compte ceux en service, ou arrêtés dans l'atelier.

### En une phrase

Une simulation à la main, c'est la boucle d'événements en tableau : additionne les écarts, prends les événements dans l'ordre, et mets à jour LQ, LS, la liste et les compteurs.

## Learn (beginner)

### Ce que tu sauras faire

- Dire si un système a une population infinie ou finie, et pourquoi.
- Transformer les écarts entre arrivées en dates d'arrivée.
- Remplir un tableau de simulation à la main avec t, l'événement, LQ, LS et la liste des événements.
- Calculer des compteurs cumulés comme S, F, ND, NB, NR et TM.
- Lire un petit programme SimPy et dire ce que font Resource et timeout.

### Étape 1 : sauter les moments ennuyeux

Une **simulation** imite un système réel, sur papier ou sur ordinateur. Pense à une journée dans une boulangerie. Tu pourrais regarder l'horloge seconde par seconde. C'est le **pas de temps fixe**.

Ou tu notes seulement les moments importants : « 9h03 un client arrive », « 9h07 le client part ». Sauter d'un moment au suivant, c'est l'**ordonnancement des événements**. Rien ne change entre les deux, donc on saute ce temps.

<details><summary>Essaie : pourquoi l'ordonnancement des événements est-il plus rapide pour une boutique avec 10 clients par jour ?</summary>

Parce qu'il ne traite qu'environ 20 moments (arrivées et départs). Le pas de temps fixe mettrait la boutique à jour chaque seconde, toute la journée, même vide.

</details>

### Étape 2 : les mots d'un modèle

Un **événement** est un moment qui change le système : A pour une arrivée, D pour un départ, E pour la fin. L'**état** décrit le système maintenant. Dans les examens, ce sont deux nombres.

- **LQ** : combien attendent dans la file.
- **LS** : combien sont en train d'être servis.

Exemple : une caissière sert Ali, et Sara attend. Alors LS = 1 et LQ = 1.

<details><summary>Essaie : deux caissières, toutes deux occupées, trois personnes attendent. Que valent LS et LQ ?</summary>

LS = 2 et LQ = 3. LS compte ceux qui sont servis, LQ compte seulement ceux qui attendent.

</details>

### Étape 3 : la liste de tâches du futur

La **liste des événements** est une liste de tâches futures, triée par date. Par exemple : « à 6, la voiture 1 part ; à 7, la voiture 3 arrive ». Le simulateur fait toujours la première, avance l'horloge à sa date et change LQ et LS.

Quand il commence un service, il ajoute la fin de ce service à la liste. Début à 5 avec un service de 8 : tu écris « D à 13 ».

<details><summary>Essaie : un service commence à 14 et dure 4. Qu'ajoutes-tu à la liste ?</summary>

Un départ D à 18, car 14 + 4 = 18.

</details>

### Étape 4 : des écarts aux dates

Les examens donnent des **écarts** : le temps entre une arrivée et la suivante. Additionne-les pour avoir les dates. Les écarts 0, 5, 2, 7 donnent 0, puis 0 + 5 = 5, puis 5 + 2 = 7, puis 7 + 7 = 14.

| Écart | 0 | 5 | 2 | 7 |
| --- | --- | --- | --- | --- |
| Date d'arrivée | 0 | 5 | 7 | 14 |

<details><summary>Essaie : écarts 0, 10, 5, 20. Quelles sont les dates d'arrivée ?</summary>

0, 10, 15, 35. Chaque date est la date précédente plus l'écart.

</details>

### Étape 5 : population infinie ou finie

La **population** est l'endroit d'où viennent les clients. Si elle est immense, comme les habitants d'une ville, les arrivées ne dépendent pas du nombre de clients à l'intérieur. C'est une **population infinie**. Un cabinet vétérinaire en est un exemple.

S'il n'y a que quelques clients, comme 4 machines qui tombent en panne, un client à l'intérieur ne peut pas arriver de nouveau. Les arrivées ralentissent donc quand beaucoup sont à l'intérieur. C'est une **population finie**.

<details><summary>Essaie : 12 pompes, un technicien, une pompe en panne ne peut pas retomber en panne. Quelle population ?</summary>

Finie. Le taux de pannes dépend du nombre de pompes déjà en panne.

</details>

### Étape 6 : les règles de l'atelier

Dans un atelier de réparation, un « client » est une machine en panne, et le serveur est le technicien. LS compte les machines arrêtées, en attente ou en réparation. LQ compte celles qui attendent, donc LQ = LS - 1 pendant que le technicien travaille.

Si toutes les machines sont déjà arrêtées, aucune ne peut tomber en panne. Une panne prévue attend alors la fin d'une réparation.

<details><summary>Essaie : 3 machines. M1 en réparation, M2 attend, M3 marche. Que valent LS et LQ ?</summary>

LS = 2 (M1 et M2 sont arrêtées) et LQ = 1 (seule M2 attend).

</details>

### Étape 7 : une caissière dans SimPy

**SimPy** est une bibliothèque Python qui gère la liste des événements pour toi. Une caissière est une `Resource` de capacité 1. Un client la demande avec `request()` et attend à `yield req`. Ensuite `yield env.timeout(4)` veut dire « le service dure 4 ».

La file est **FIFO** : premier arrivé, premier servi. Dans une `PriorityResource`, le plus petit nombre passe en premier, comme la première place d'une course.

<details><summary>Essaie : des priorités 2, 0 et 1 attendent une PriorityResource. Qui est servi en premier ?</summary>

La demande de priorité 0, car le plus petit nombre est le plus important.

</details>

### Méthode pour l'examen : simulation à la main avec serveurs

1. Additionne les écarts pour avoir les dates d'arrivée.
2. Écris la première ligne : la première arrivée à t = 0, et la fin E à la date de fin.
3. Prends l'événement le plus proche dans la liste.
4. Arrivée : si un serveur est libre, LS + 1 et planifie son départ. Sinon LQ + 1.
5. Départ : si LQ > 0, LQ - 1 et commence le service suivant. Sinon LS - 1.
6. Mets à jour les compteurs (S, F, ND...) à chaque départ.
7. Écris la ligne : t, événement, client, LQ, LS, liste. Recommence jusqu'à E.

### Méthode pour l'examen : l'atelier (population finie)

1. Additionne les écarts pour avoir les dates de panne prévues.
2. Utilise les durées de réparation dans l'ordre où les réparations commencent.
3. Une panne n'arrive que si au moins une machine marche. Sinon elle attend la prochaine fin de réparation.
4. Panne : si le technicien est libre, commence la réparation. Sinon la machine attend (LQ + 1). LS + 1 dans les deux cas.
5. Fin de réparation : NR + 1, NB + 1 si la réparation a duré 30 ou moins, mets TM à jour. Commence la réparation suivante en attente.
6. À dates égales, écris ton ordre, par exemple « fin de réparation d'abord ».

### Méthode pour l'examen : choisir le modèle de file

1. La source de clients est-elle immense ? Alors c'est une population infinie (M/M/1 pour un serveur).
2. Un client à l'intérieur ne peut-il pas arriver de nouveau, comme une machine en panne ? Alors c'est une population finie.
3. Nomme la caractéristique clé : arrivées indépendantes de l'état, ou arrivées qui dépendent du nombre de clients à l'intérieur.

### Exercice type examen, résolu lentement

**Énoncé.** Un atelier a 3 machines et un technicien. Les écarts entre pannes sont 0, 10, 5, 20, 15. Les durées de réparation sont 20, 25, 15, 30, 10, dans l'ordre où les réparations commencent. Simule. Calcule NB (réparations de 30 minutes au plus), NR et TM (durée moyenne de réparation).

**Décision 1 : les dates des pannes.** 0, 10, 15, 35, 50.

**Décision 2 : les trois premières pannes.** M1 tombe en panne à 0, et le technicien est libre, donc sa réparation va de 0 à 20. M2 tombe en panne à 10 et attend (LQ = 1). M3 tombe en panne à 15 et attend (LQ = 2, LS = 3).

**Décision 3 : la première réparation finit à 20.** M1 remarche. M2 commence sa réparation, qui prend la deuxième durée, 25. Elle finit à 45.

**Décision 4 : la panne à 35.** Seule M1 marche, donc M1 tombe en panne. Le technicien est occupé, donc M1 attend.

**Décision 5 : la suite.** M3 est réparée de 45 à 60 (15). M2 revient à 45 et tombe en panne à 50. M1 est réparée de 60 à 90 (30). M2 est réparée de 90 à 100 (10).

| t | Événement | Machine | LQ | LS | Liste après | NB | NR | TM |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | A | M1 | 0 | 1 | A 10, D(M1) 20 | 0 | 0 | |
| 10 | A | M2 | 1 | 2 | A 15, D(M1) 20 | 0 | 0 | |
| 15 | A | M3 | 2 | 3 | D(M1) 20, A 35 | 0 | 0 | |
| 20 | D | M1 | 1 | 2 | A 35, D(M2) 45 | 1 | 1 | 20,0 |
| 35 | A | M1 | 2 | 3 | D(M2) 45, A 50 | 1 | 1 | 20,0 |
| 45 | D | M2 | 1 | 2 | A 50, D(M3) 60 | 2 | 2 | 22,5 |
| 50 | A | M2 | 2 | 3 | D(M3) 60 | 2 | 2 | 22,5 |
| 60 | D | M3 | 1 | 2 | D(M1) 90 | 3 | 3 | 20,0 |
| 90 | D | M1 | 0 | 1 | D(M2) 100 | 4 | 4 | 22,5 |
| 100 | D | M2 | 0 | 0 | E | 5 | 5 | 20,0 |

**Réponse.** NB = 5, car chaque réparation dure 30 ou moins. NR = 5. TM = (20 + 25 + 15 + 30 + 10)/5 = 100/5 = 20 minutes. Si TM désigne le temps total d'arrêt, les durées d'arrêt sont 20, 35, 45, 55, 50, donc TM = 205/5 = 41 minutes.

### À retenir

- Les écarts d'abord : additionne-les pour avoir les dates.
- Une ligne par événement : t, événement, qui, LQ, LS, liste, compteurs.
- Arrivée : serveur libre ou file. Départ : suivant de la file ou serveur libre.
- Population finie : un client à l'intérieur ne peut pas arriver de nouveau.
- Événements simultanés : choisis un ordre et écris-le.
- SimPy : Environment, process, timeout, Resource (FIFO), PriorityResource (petit nombre d'abord).

## Key points

- Le pas de temps fixe avance par pas réguliers. L'ordonnancement des événements saute à l'événement suivant.
- Un modèle a des variables d'état, des événements, une liste d'événements et des statistiques.
- M/M/1 : un serveur, arrivées de Poisson, service exponentiel.
- SimPy : Environment, process, timeout, Resource (FIFO, capacité limitée).
- PriorityResource : un nombre plus petit veut dire une priorité plus haute.
- Simulation à la main : additionne les écarts, une ligne par événement, compteurs cumulés, événement de fin E.
- Population finie (atelier) : une machine arrêtée ne peut pas tomber en panne ; une panne avec toutes les machines arrêtées attend.

## Cards

Q: Pas de temps fixe ou ordonnancement des événements ?
A: Le pas de temps fixe avance l'horloge par petits pas réguliers. L'ordonnancement des événements saute à la date de l'événement suivant.

Q: Qu'est-ce que la liste des événements ?
A: Les événements futurs triés par date. Le simulateur traite toujours le plus proche.

Q: Donne deux variables d'état d'un modèle de file d'attente.
A: La longueur de la file LQ(t) et le nombre de serveurs occupés LS(t).

Q: Population infinie ou finie ?
A: Infinie : les arrivées ne dépendent pas du nombre de clients à l'intérieur. Finie : un ensemble limité de clients, donc les arrivées dépendent de l'état.

Q: Quelle file est décrite par des arrivées de Poisson, un service exponentiel et un seul serveur ?
A: M/M/1.

Q: Quel est l'objet central de SimPy ?
A: L'Environment.

Q: Comment crée-t-on un processus dans SimPy ?
A: env.process(my_function(env)).

Q: Que modélise simpy.Resource ?
A: Un serveur de capacité limitée avec une file d'attente FIFO.

Q: Dans PriorityResource, quelle demande passe en premier ?
A: Celle qui a le plus petit numéro de priorité.

Q: Que fait `yield env.timeout(5)` ?
A: Le processus attend 5 unités de temps.

Q: L'énoncé donne les écarts 0, 5, 2, 7 entre arrivées. Quelles sont les dates d'arrivée ?
A: 0, 5, 7 et 14. Additionne les écarts l'un après l'autre.

Q: Quelles sont les colonnes d'un tableau de simulation à la main ?
A: t, l'événement, l'entité, LQ, LS, la liste des événements et les statistiques cumulées.

Q: Dans un atelier, une machine arrêtée peut-elle retomber en panne ?
A: Non. Seules les machines qui marchent peuvent tomber en panne, donc la population est finie.

Q: Les 4 machines sont arrêtées quand une panne est prévue. Que se passe-t-il ?
A: La panne attend qu'une réparation finisse et qu'une machine remarche.

Q: Deux événements tombent à la même date. Que dois-tu faire ?
A: Choisir un ordre, par exemple départ d'abord, et l'écrire dans ta réponse.

Q: Dans l'atelier, que sont LS et LQ ?
A: LS compte les machines arrêtées (en attente ou en réparation). LQ compte celles qui attendent, donc LQ = LS - 1 pendant que le technicien travaille.

## Quiz

### En simulation à événements discrets, comment avance l'horloge ?
- [ ] Par pas fixes
- [x] Elle saute à la date de l'événement suivant
- [ ] Au hasard
> La liste des événements donne la date suivante.

### Quel est l'objet central de SimPy ?
- [ ] Process
- [x] Environment
- [ ] Timeout
> L'Environment contient l'horloge et la liste des événements.

### Une PriorityResource reçoit des demandes de priorités 2, 0 et 1. Laquelle est servie en premier ?
- [ ] 2
- [x] 0
- [ ] 1
> Le plus petit nombre a la priorité la plus haute.

### Un vétérinaire, arrivées de Poisson, consultations exponentielles, salle d'attente illimitée. Quel modèle ?
- [ ] M/M/2
- [x] M/M/1
- [ ] Population finie
> Un seul serveur avec une population infinie.

### Écarts entre pannes 0, 15, 10, 20. Quand la quatrième panne est-elle prévue ?
- [ ] 20
- [x] 45
- [ ] 35
> Additionne les écarts : 0, 15, 25, 45.

### Un atelier a 4 machines et LS = 4. Une panne est prévue maintenant. Que se passe-t-il ?
- [ ] LS passe à 5
- [x] La panne attend la prochaine fin de réparation
- [ ] La panne est perdue
> Aucune machine ne marche, donc aucune ne peut tomber en panne avant qu'une revienne.

### Des réparations de 30, 45, 25 s'enchaînent depuis t = 0. Quand finit la troisième ?
- [ ] 75
- [x] 100
- [ ] 25
> 30 + 45 + 25 = 100.

## Practice

1. Explique la différence entre un serveur unique avec population infinie et avec population finie.
   <details><summary>Solution</summary>

   Avec une population infinie, le taux d'arrivée reste le même quel que soit le nombre de clients à l'intérieur, car la source est immense. Avec une population finie (par exemple 5 machines), chaque client déjà à l'intérieur n'est plus une arrivée possible, donc le taux d'arrivée baisse quand beaucoup sont dans le système.

   </details>

2. Une usine de téléphones a trois étapes : assemblage, test et emballage. Dis comment la modéliser avec SimPy.
   <details><summary>Solution</summary>

   Chaque étape est une Resource avec sa propre capacité (ouvriers ou machines). Chaque téléphone est un processus qui demande l'assemblage, attend `env.timeout(assembly_time)`, le libère, puis fait de même pour le test et l'emballage. Des files se forment devant chaque étape, et on enregistre le temps que chaque téléphone passe dans le système.

   </details>

3. Une station de lavage a 2 postes et une file illimitée. Des voitures arrivent avec les écarts 0, 2, 3, 1, 6, 2 et sont lavées en 5, 6, 4, 3, 2, 4 minutes. Simule jusqu'à 60 minutes, départs d'abord à dates égales. Quelle voiture attend, et combien de temps ? Calcule S (somme des temps de réponse) et ND.
   <details><summary>Solution</summary>

   Arrivées : 0, 2, 5, 6, 12, 14. La voiture 1 est lavée de 0 à 5, la voiture 2 de 2 à 8. À 5 la voiture 1 part d'abord, puis la voiture 3 prend son poste, de 5 à 9.

   À 6 les deux postes sont occupés, donc la voiture 4 attend (LQ = 1). À 8 la voiture 2 part et la voiture 4 commence, de 8 à 11. La voiture 5 est lavée de 12 à 14 et la voiture 6 de 14 à 18.

   Seule la voiture 4 attend, 2 minutes. Les temps de réponse sont 5, 6, 4, 5, 2, 4, donc S = 26 et ND = 6.

   </details>

4. Écarts entre pannes 0, 10, 5, 20, 15 et durées de réparation 20, 25, 15, 30, 10 pour 3 machines et un technicien. Quand finit la dernière réparation, et combien de machines attendent à t = 35 ?
   <details><summary>Solution</summary>

   Pannes à 0, 10, 15, 35, 50. Les réparations s'enchaînent : 0-20, 20-45, 45-60, 60-90, 90-100. La dernière finit à 100.

   À t = 35, M2 est en réparation et M3 et M1 attendent, donc LQ = 2 et LS = 3.

   </details>
