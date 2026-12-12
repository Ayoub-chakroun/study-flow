---
id: modeling-basics
title: Systèmes, modèles et étapes de la simulation
lang: fr
---

## Learn

### Systèmes et modèles

Un **système** est un ensemble d'éléments qui travaillent ensemble vers un but. Il peut être **naturel** (une rivière, le climat), **conçu** par l'homme (une usine, un réseau) ou **social** (une ville, une école).

Un **modèle** est une version simplifiée d'un système. On ne garde que ce qui compte pour la question posée. Il en existe quatre sortes :

- **mathématique** (équations, probabilités) ;
- **physique ou analogique** (une maquette d'avion en soufflerie) ;
- **conceptuel** (un schéma des idées et des liens) ;
- **simulation informatique** (un programme qui imite le système dans le temps).

### Pourquoi ne pas tester le système réel ?

Tester le système réel est souvent **coûteux, lent ou risqué**. Personne ne fait s'écraser un vrai avion pour tester une nouvelle aile. Un modèle permet d'essayer beaucoup d'idées « et si » à faible coût.

### Trois façons d'évaluer les performances

1. **Expérimentale** : mesurer le système réel. C'est précis, mais il faut que le système existe.
2. **Simulation** : faire tourner un modèle informatique du système.
3. **Analytique** : résoudre des équations. C'est rapide, mais il faut de fortes simplifications.

Un exemple analytique classique est la file d'attente du supermarché, la **file M/M/1** : arrivées de Poisson, temps de service exponentiels, un seul serveur. Les formules donnent le temps d'attente moyen, la longueur moyenne de la file et la probabilité d'avoir n clients.

### Indicateurs de performance

- **Temps de réponse** (latence) : combien de temps prend une requête.
- **Débit** : combien de requêtes sont traitées par unité de temps.
- **Consommation de ressources** : CPU, mémoire, bande passante.
- **Passage à l'échelle** : est-ce que cela marche encore quand la charge augmente ?
- **Fiabilité** : à quelle fréquence le système tombe-t-il en panne ?
- **Efficacité énergétique** : travail fourni par unité d'énergie.

Pour comparer des systèmes, on peut utiliser le benchmarking, l'analyse coût-performance, la surveillance (monitoring), l'analyse multicritère ou la simulation.

### Types de modèles

| Choix | Signification |
| --- | --- |
| Déterministe | La même entrée donne toujours la même sortie |
| Stochastique | Contient du hasard, les sorties varient |
| Statique | Le temps ne compte pas |
| Dynamique | L'état change au cours du temps |
| Continu | L'état change de façon continue (un réservoir qui se remplit) |
| Discret | L'état change à des instants séparés (un client arrive) |

Une file d'attente dans un magasin est **stochastique, dynamique et discrète**.

### Les étapes d'une étude de simulation

La version complète du cours a 11 étapes :

1. Identifier le problème.
2. Le formuler clairement.
3. Collecter les données.
4. Construire le modèle.
5. Valider le modèle.
6. Sauvegarder le modèle.
7. Choisir un plan d'expériences.
8. Fixer les conditions de simulation.
9. Lancer la simulation.
10. Interpréter les résultats.
11. Proposer des améliorations.

La version courte utilisée au DS a quatre étapes : **analyse du problème**, **modélisation et programmation**, **expérimentation**, **rapport et conclusion**. La première étape est toujours l'analyse du problème, jamais le codage.

### Vérification et validation

Ces deux mots sont différents, et les examens adorent les tester.

- **Vérification** : « A-t-on bien construit le modèle ? » Le programme fait ce que le concepteur voulait, sans bug de logique. On teste avec des cas inhabituels, des temps constants et des conditions limites.
- **Validation** : « A-t-on construit le bon modèle ? » Le modèle se comporte comme le système réel. Elle a trois aspects : la validité conceptuelle, la validité opérationnelle et la confiance accordée.

### Avantages et limites

La simulation est souple, sûre et peu coûteuse comparée aux tests réels, et elle peut montrer un système qui n'existe pas encore. Mais elle donne des **estimations, pas des preuves**. Un mauvais modèle donne des réponses sûres d'elles mais fausses, et de longues exécutions peuvent être nécessaires.

## Learn (beginner)

### Un modèle est une carte

Le plan de ta ville n'est pas la ville. Il laisse de côté les arbres, les voitures et les gens, et ne garde que les routes. C'est cela, un modèle : une copie simplifiée construite pour répondre à une question. Un plan routier sert à trouver un chemin, et ne sert à rien pour compter les arbres.

### Pourquoi simuler ?

Imagine que tu tiens une boulangerie et que tu te demandes si une deuxième caissière raccourcirait la file. Tu pourrais embaucher quelqu'un pendant un mois et voir. C'est lent et cela coûte cher. Ou tu pourrais dessiner la file sur papier et rejouer la journée plusieurs fois. C'est la simulation : jouer la situation dans un ordinateur plutôt que dans la vraie vie.

### Trois outils, trois prix

- **Mesurer** la vraie boulangerie : exact, mais il faut déjà avoir la deuxième caissière.
- **Simuler** : bon et souple, mais il faut un peu de travail pour le construire.
- **Utiliser une formule** : très rapide, mais seulement pour des magasins simples.

### Hasard ou pas ?

Si une machine prend toujours exactement 5 minutes, le modèle est **déterministe**. Si les clients arrivent à des moments aléatoires, le modèle est **stochastique**. La plupart des systèmes réels contiennent une part de hasard.

### Vérification et validation, avec un gâteau

- Vérification : « Ai-je bien suivi ma recette ? »
- Validation : « Mon gâteau a-t-il le goût de celui de la pâtisserie ? »

Tu peux suivre la recette parfaitement (vérifié) et quand même faire le mauvais gâteau (non validé).

### Vérifie-toi

Cite les quatre sortes de modèles.

<details><summary>Réponse</summary>

Mathématique, physique (analogique), conceptuel et simulation informatique.

</details>

### En une phrase

Une étude de simulation part d'un problème clair, construit un modèle simple, contrôle le modèle deux fois (vérification et validation), et seulement ensuite lance les expériences.

## Key points

- Types de modèles : mathématique, physique, conceptuel, simulation.
- Évaluation : expérimentale, simulation, analytique.
- Stochastique veut dire aléatoire. Dynamique veut dire qui change dans le temps. Discret veut dire des événements séparés.
- Première étape d'une étude : analyser le problème.
- Vérification : le modèle correspond à la conception. Validation : le modèle correspond à la réalité.
- M/M/1 : arrivées de Poisson, service exponentiel, un serveur.

## Cards

Q: Qu'est-ce qu'un modèle ?
A: Une représentation simplifiée d'un système, qui ne garde que ce qui compte pour la question.

Q: Cite les quatre sortes de modèles.
A: Mathématique, physique (analogique), conceptuel et simulation informatique.

Q: Cite les trois façons d'évaluer les performances.
A: Expérimentale, simulation et analytique.

Q: Que signifie M/M/1 ?
A: Arrivées de Poisson, temps de service exponentiels, un seul serveur.

Q: Déterministe ou stochastique : les clients arrivent à des moments aléatoires.
A: Stochastique.

Q: Cite trois indicateurs de performance.
A: Temps de réponse, débit et consommation de ressources (aussi passage à l'échelle, fiabilité, énergie).

Q: Quelle est la première étape d'une étude de simulation ?
A: L'analyse et la formulation du problème.

Q: Donne les quatre étapes de la version du DS.
A: Analyse du problème, modélisation et programmation, expérimentation, rapport et conclusion.

Q: La vérification en une ligne ?
A: Contrôler que le modèle est correctement implémenté, comme le concepteur l'a voulu.

Q: La validation en une ligne ?
A: Contrôler que le modèle reproduit le comportement du système réel.

Q: Cite les trois aspects de la validation.
A: Validité conceptuelle, validité opérationnelle et confiance accordée.

Q: Cite une limite de la simulation.
A: Elle donne des estimations, pas des preuves, et un modèle faux donne des réponses fausses.

## Quiz

### Quelle est la première étape d'une étude de simulation ?
- [ ] Écrire le programme
- [x] Analyser et formuler le problème
- [ ] Lancer les expériences
> On part toujours d'un problème clair.

### Un modèle reproduit le comportement du système réel. De quelle notion s'agit-il ?
- [ ] Vérification
- [x] Validation
- [ ] Débogage
> La validation compare le modèle à la réalité.

### Quel modèle est stochastique, dynamique et discret ?
- [ ] Une bille qui roule sans frottement
- [x] Une file d'attente à la poste
- [ ] Une carte statique
> Arrivées aléatoires, état qui change dans le temps, et les clients arrivent un par un.

### Lequel n'est PAS un indicateur de performance ?
- [ ] Le débit
- [x] La couleur de l'interface
- [ ] Le temps de réponse
> Les indicateurs mesurent si le système fonctionne bien.

## Practice

1. Une université veut savoir si une deuxième imprimante raccourcira la file. Dis quel type de modèle tu utiliserais (déterministe ou stochastique, statique ou dynamique, continu ou discret) et pourquoi.
   <details><summary>Solution</summary>

   Le modèle est stochastique, car les étudiants arrivent à des moments aléatoires et les temps d'impression varient. Il est dynamique, car la file change au cours du temps. Il est discret, car l'état ne change que lorsqu'un étudiant arrive ou finit d'imprimer.

   </details>

2. Explique la différence entre vérification et validation avec un modèle de file d'attente bancaire.
   <details><summary>Solution</summary>

   Vérification : on contrôle le code. Par exemple, avec des temps d'arrivée et de service constants, on peut calculer la réponse à la main et voir que le programme donne le même nombre. Validation : on compare le temps d'attente moyen du modèle avec celui mesuré dans la vraie banque. S'ils sont proches, le modèle est valide.

   </details>
