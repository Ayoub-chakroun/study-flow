---
id: sed-fifo-queue
title: Simulation à événements discrets d'un guichet FIFO (chapitre 2)
lang: fr
---

## Learn

### Ce qu'est une simulation à événements discrets

Une **simulation à événements discrets** (SED) suit un système à travers une liste chronologique d'**événements** qui modifient son état. Entre deux événements, les variables d'état restent les mêmes.

L'horloge **saute** donc d'un événement au suivant. Trois événements demandent trois visites. Une horloge qui avancerait minute par minute ferait beaucoup plus de visites pour le même résultat.

### Événements et activités

- Un **événement** se produit à un instant et change l'état : une arrivée, une fin de service.
- Une **activité** dure. Elle commence par un événement et se termine par un autre : un service va du « début de service » à la « fin de service ».

### La file contre l'échéancier

- La **file** répond à « qui attend maintenant ? ». Elle ne contient que des clients présents.
- L'**échéancier** répond à « que va-t-il se passer ? ». Il contient les événements futurs avec leurs dates.

Un client peut être dans l'échéancier sans être dans la file. Une fin de service n'est programmée que lorsque ce service **commence**, car fin = début + durée.

La boucle est toujours la même : prendre l'événement le plus proche dans l'échéancier, avancer l'horloge à sa date, appliquer sa règle, puis ajouter les nouveaux événements programmés.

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
