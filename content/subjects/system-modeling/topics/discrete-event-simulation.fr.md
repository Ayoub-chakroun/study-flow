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

### Exemple : une simulation à la main d'un parking

Un parking a 3 places. Des voitures arrivent avec les écarts 0, 5, 2, 7, 4, 6, 3 et stationnent 6, 8, 10, 4, 9, 5, 7 minutes. On construit un tableau avec l'horloge et l'état, et on met à jour les statistiques à chaque événement :

- **S** : la somme des temps de réponse des voitures parties ;
- **F** : le nombre de voitures restées 5 minutes ou plus ;
- **ND** : le nombre de départs.

C'est exactement ce que fait un programme avec une liste d'événements, donc une simulation à la main est un bon moyen de comprendre. Les détails de cet exercice sont dans les corrigés de l'examen 2025.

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

## Learn (beginner)

### Sauter les moments ennuyeux

Pense à une journée dans une boulangerie. Tu peux regarder l'horloge seconde par seconde (pas de temps fixe). Ou tu peux noter seulement les moments intéressants : « 9 h 03 un client arrive », « 9 h 07 le client part », « 9 h 08 un autre arrive ». Sauter directement d'un moment au suivant, c'est la méthode par événements. Elle fait gagner du temps parce que rien ne se passe entre les deux.

### La liste de tâches du futur

Le simulateur garde une liste de tâches des événements futurs triés par date, comme « à 9 h 07 le client 1 part ». Il fait toujours la première, règle l'horloge à cette date, modifie la boutique (file plus longue ou plus courte) et ajoute de nouvelles tâches à la liste. Quand la liste atteint l'événement de fin, il s'arrête.

### Une caissière, une file

Une caissière sert une personne à la fois. Les autres attendent dans la file. Dans SimPy, la caissière est une `Resource` de capacité 1. Un client la demande avec `request()` et attend à `yield req`. Quand la caissière est libre, le client continue. La file suit l'ordre « premier arrivé, premier servi ».

### Pourquoi les numéros de priorité semblent à l'envers

Dans `PriorityResource`, un **nombre plus petit veut dire plus important**. Pense à une course : la première place porte le numéro 1, et 1 vaut mieux que 5.

### Vérifie-toi

Qu'est-ce que la liste des événements ?

<details><summary>Réponse</summary>

Les événements futurs triés par date. Le simulateur traite toujours le plus proche.

</details>

### En une phrase

La simulation à événements discrets saute d'un événement à l'autre grâce à une liste d'événements triée, et SimPy permet d'écrire chaque client comme une petite fonction Python.

## Key points

- Le pas de temps fixe avance par pas réguliers. L'ordonnancement des événements saute à l'événement suivant.
- Un modèle a des variables d'état, des événements, une liste d'événements et des statistiques.
- M/M/1 : un serveur, arrivées de Poisson, service exponentiel.
- SimPy : Environment, process, timeout, Resource (FIFO, capacité limitée).
- PriorityResource : un nombre plus petit veut dire une priorité plus haute.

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

## Practice

1. Explique la différence entre un serveur unique avec population infinie et avec population finie.
   <details><summary>Solution</summary>

   Avec une population infinie, le taux d'arrivée reste le même quel que soit le nombre de clients à l'intérieur, car la source est immense. Avec une population finie (par exemple 5 machines), chaque client déjà à l'intérieur n'est plus une arrivée possible, donc le taux d'arrivée baisse quand beaucoup sont dans le système.

   </details>

2. Une usine de téléphones a trois étapes : assemblage, test et emballage. Dis comment la modéliser avec SimPy.
   <details><summary>Solution</summary>

   Chaque étape est une Resource avec sa propre capacité (ouvriers ou machines). Chaque téléphone est un processus qui demande l'assemblage, attend `env.timeout(assembly_time)`, le libère, puis fait de même pour le test et l'emballage. Des files se forment devant chaque étape, et on enregistre le temps que chaque téléphone passe dans le système.

   </details>
