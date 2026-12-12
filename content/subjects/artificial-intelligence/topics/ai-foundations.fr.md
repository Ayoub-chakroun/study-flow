---
id: ai-foundations
title: Ce qu'est l'IA et comment représenter les connaissances
lang: fr
---

## Learn

### Trois façons de résoudre un problème

1. **Algorithme (recette).** Une procédure fixe, étape par étape. Elle convient aux problèmes qui ont une règle claire, comme résoudre `a x + b = 0`.
2. **Systèmes à base de connaissances (systèmes experts).** Les connaissances sont écrites par des experts sous forme de faits et de règles, et un moteur de raisonnement les utilise.
3. **Systèmes d'apprentissage.** Les connaissances sont apprises à partir d'exemples, par exemple par des réseaux de neurones.

Les deux dernières font partie de l'intelligence artificielle. Elles conviennent aux problèmes sans recette simple, comme le problème du voyageur de commerce (n villes donnent (n-1)!/2 trajets) ou une banque qui décide d'accorder un prêt.

### Définitions

- Marvin Minsky : l'IA est la science qui consiste à faire faire aux machines ce que l'homme fait avec son intelligence.
- L'IA est une **science** (comprendre le raisonnement, l'apprentissage, la perception) et une **technologie** (démontrer des théorèmes, diagnostiquer des pannes, planifier des tâches, analyser des images, piloter des robots).
- Quatre objectifs : des systèmes qui **pensent comme les humains**, **pensent rationnellement**, **agissent comme les humains**, **agissent rationnellement**. Les décisions rationnelles sont celles qui donnent de bons résultats dans l'environnement.

### Agents, données, informations, connaissances

Un **agent** est une entité qui agit. Pour agir intelligemment, il a besoin de connaissances sur son environnement.

| Niveau | Exemple |
| --- | --- |
| Donnée | Le thermomètre indique 15 degrés |
| Information | La pièce est à 15 degrés, donc il fait froid |
| Connaissance | Pour réchauffer la pièce, augmenter la température du climatiseur |

La connaissance est la capacité à utiliser l'information pour agir. Le raisonnement intelligent n'est rien sans connaissances, donc il faut deux choses : une façon de **représenter** les connaissances et des algorithmes pour **raisonner** avec elles.

### Représenter les connaissances

Une bonne représentation modélise les faits importants de façon concise, permet de **déduire** de nouvelles connaissances à partir de celles stockées, et rend les mises à jour faciles. Principales familles :

- la logique (logique des propositions, d'ordre 0, et logique des prédicats, d'ordre 1) ;
- les règles de production (SI condition ALORS action) ;
- les représentations procédurales ;
- les réseaux sémantiques (concepts comme nœuds, relations comme arcs) ;
- les dépendances conceptuelles.

Ce cours étudie la logique et la résolution de problèmes par la recherche.

## Learn (beginner)

### Un robot cuisinier

Une recette est un algorithme : fais l'étape 1, puis l'étape 2. Mais comment cuisiner « quelque chose de bon avec ce qu'il y a dans le frigo » ? Il n'y a pas de recette. Il te faut des connaissances sur la nourriture, et la capacité de raisonner : « des œufs et du fromage donnent une omelette ». C'est la manière de l'IA.

### Donnée, information, connaissance

- Donnée : « 15 ».
- Information : « la pièce est à 15 degrés ».
- Connaissance : « donc je devrais monter le chauffage ».

La connaissance est une information qui t'aide à décider quoi faire.

### Vérifie-toi

Quels sont les quatre objectifs de l'IA ?

<details><summary>Réponse</summary>

Des systèmes qui pensent comme les humains, pensent rationnellement, agissent comme les humains, agissent rationnellement.

</details>

### En une phrase

L'IA construit des systèmes qui utilisent des connaissances et du raisonnement, ou qui apprennent, pour résoudre des problèmes qui n'ont pas de recette simple.

## Key points

- Trois approches : algorithme, à base de connaissances, apprentissage. Les deux dernières sont de l'IA.
- Quatre objectifs : penser ou agir, comme les humains ou rationnellement.
- Donnée, puis information, puis connaissance.
- Un agent intelligent a besoin d'une représentation des connaissances et d'une façon de raisonner.
- Représentations : logique, règles de production, procédurale, réseaux sémantiques.

## Cards

Q: Qu'est-ce que l'intelligence artificielle, selon Minsky ?
A: La science qui consiste à faire faire aux machines ce que les humains font avec leur intelligence.

Q: Quels sont les quatre objectifs de l'IA ?
A: Des systèmes qui pensent comme les humains, pensent rationnellement, agissent comme les humains, agissent rationnellement.

Q: Donnée, information, connaissance ?
A: La donnée est une valeur brute, l'information est une donnée en contexte, la connaissance est une information qui guide l'action.

Q: Cite trois façons de représenter les connaissances.
A: La logique, les règles de production, les réseaux sémantiques (aussi les représentations procédurales).

Q: Que permet une bonne représentation des connaissances ?
A: Une modélisation concise, la déduction de nouvelles connaissances et des mises à jour faciles.

Q: Pourquoi le problème du voyageur de commerce est-il difficile pour un simple algorithme ?
A: Le nombre de trajets, (n-1)!/2, explose avec n, donc il faut des heuristiques.

## Quiz

### « La pièce est à 15 degrés, donc il fait froid » est...
- [ ] Une donnée
- [x] Une information
- [ ] Une connaissance
> C'est une donnée placée dans un contexte. Une connaissance dirait quoi faire.

### Lequel n'est pas une façon de représenter les connaissances ?
- [ ] Les règles de production
- [ ] Les réseaux sémantiques
- [x] Le tri à bulles
> Trier est un algorithme, pas une représentation.

### Combien d'objectifs de l'IA le cours cite-t-il ?
- [ ] Deux
- [x] Quatre
- [ ] Six
> Penser comme les humains, penser rationnellement, agir comme les humains, agir rationnellement.

### Pourquoi le problème du voyageur de commerce est-il difficile pour un simple algorithme ?
- [ ] La carte est secrète
- [x] Le nombre de trajets explose avec n
- [ ] Les ordinateurs ne savent pas additionner des distances
> Le nombre de trajets est (n-1)!/2, donc il faut des heuristiques.

## Practice

1. Donne un exemple pour chacune des trois façons de résoudre un problème.
   <details><summary>Solution</summary>

   Algorithme : calculer x = -b / a. À base de connaissances : un système expert médical avec des règles comme SI fièvre ET toux ALORS suspecter une grippe. Apprentissage : un réseau de neurones qui apprend à reconnaître des chiffres manuscrits à partir d'exemples.

   </details>
