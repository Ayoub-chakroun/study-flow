---
id: erp-project
title: Conduire un projet ERP
lang: fr
---

## Learn

### Le SDLC en bref

Le **SDLC** (Software Development Life Cycle, cycle de vie du développement logiciel) décrit toutes les étapes pour construire un logiciel, de l'idée à la maintenance :

1. Planification (objectifs, coût, délais, risques).
2. Analyse des besoins (besoins fonctionnels et non fonctionnels, document de spécification).
3. Conception (architecture, base de données, interface utilisateur, technologies).
4. Développement (codage, intégration des modules).
5. Tests (tests unitaires par module, tests d'intégration de l'ensemble).
6. Déploiement (installation, mise en production, formation).
7. Maintenance.

### L'ERP n'est pas le SDLC

Un projet ERP suit une **approche progiciel** :

- l'entreprise adopte un logiciel existant et éprouvé au lieu de partir de zéro ;
- elle s'adapte surtout aux processus standard de l'ERP (achats, ventes, RH, stock, comptabilité) ;
- elle ne fait que des ajustements légers : configuration et paramétrage.

Pourquoi : gain de temps, meilleure fiabilité, coût plus faible, maintenance plus facile, mises à jour standard. Un SDLC linéaire classique ne suffit pas pour un ERP.

### Les cinq phases du cycle de vie d'un ERP

| Phase | Contenu |
| --- | --- |
| 1. Étude | Comprendre les besoins, objectifs et contraintes de chaque module. Analyser les processus actuels. Se termine par un **cahier des charges** : état des lieux de l'existant, désignation d'une équipe référente, définition du besoin |
| 2. Choix de la solution | Choisir un intégrateur et une solution, ainsi que le mode de déploiement |
| 3. Conception et paramétrage | Conception générale, conception détaillée, réalisation (personnalisation, définition des processus, intégration avec les systèmes existants) |
| 4. Déploiement | Mettre à jour l'infrastructure, déployer, tester et paramétrer. Les données sont migrées et les utilisateurs formés |
| 5. Exploitation | Utilisation quotidienne. Former les utilisateurs, ajouter des modules, mettre à jour l'ERP, optimiser en continu |

<figure class="fig">
<svg viewBox="0 0 340 322" role="img" aria-label="Les étapes d'un projet ERP">
<rect class="f-a" x="50" y="4" width="240" height="35" rx="6"/>
<text class="" x="170" y="27.1">Étude</text>
<path class="f-line" d="M170.0,39.0 L170.0,60.0"/>
<polygon class="f-head" points="170.0,69.0 164.0,58.0 176.0,58.0"/>
<rect class="f-a" x="50" y="69" width="240" height="35" rx="6"/>
<text class="" x="170" y="92.1">Choix de la solution</text>
<path class="f-line" d="M170.0,104.0 L170.0,125.0"/>
<polygon class="f-head" points="170.0,134.0 164.0,123.0 176.0,123.0"/>
<rect class="f-a" x="50" y="134" width="240" height="54" rx="6"/>
<text class="" x="170" y="157.1">Conception et</text>
<text class="" x="170" y="176.1">paramétrage</text>
<path class="f-line" d="M170.0,188.0 L170.0,209.0"/>
<polygon class="f-head" points="170.0,218.0 164.0,207.0 176.0,207.0"/>
<rect class="f-a" x="50" y="218" width="240" height="35" rx="6"/>
<text class="" x="170" y="241.1">Déploiement</text>
<path class="f-line" d="M170.0,253.0 L170.0,274.0"/>
<polygon class="f-head" points="170.0,283.0 164.0,272.0 176.0,272.0"/>
<rect class="f-a" x="50" y="283" width="240" height="35" rx="6"/>
<text class="" x="170" y="306.1">Exploitation</text>
</svg>
</figure>

### Stratégies de mise en œuvre

| Stratégie | Idée | Résultat |
| --- | --- | --- |
| Complète (comprehensive) | Utilisation complète et profonde de l'ERP, grands changements dans les processus | La plus coûteuse et la plus lente, fonctionnalités et personnalisation maximales |
| Intermédiaire (middle of the road, hybride) | Équilibre entre personnalisation et fonctions standard | Bon compromis entre souplesse et coût |
| Vanilla | Légère, presque pas de personnalisation. L'entreprise aligne ses processus sur le standard | Plus rapide et moins chère, mais les processus doivent changer |

Le **Fit to Standard** signifie que l'entreprise adapte ses processus au standard de l'ERP au lieu de personnaliser le logiciel. C'est l'idée derrière l'approche vanilla et SAP Activate.

### Qu'est-ce qu'une méthodologie de mise en œuvre ?

Elle donne un cadre et un langage communs, de la transparence, un travail structuré et une vraie utilisation des outils. Exemples :

- **ASAP** (Accelerated SAP) : cinq phases, fondée sur le cycle en V. Préparation, analyse (AS-IS, TO-BE, analyse des écarts), réalisation, préparation finale (tests de recette, formation, migration des données), démarrage et support.
- **SAP Activate** : la méthode hybride récente (agile et classique) fondée sur le fit to standard. Sept phases : découvrir, préparer (lancement du projet), explorer, réaliser, déployer, exploiter, optimiser.
- **OIM** (Odoo Implementation Methodology) : progressive, module par module, proche du standard Odoo, adaptée aux PME. Planification, analyse des besoins, configuration, formation, tests et validation, migration des données, démarrage, support après mise en œuvre.
- **TARGET** (pour Baan) : initiation, cartographie, pilote, réalisation, migration.
- **Fast Track** : accélérée, centrée sur les fonctions critiques. Cadrage et planification, vision, modélisation de l'existant, reconception, configuration, test et livraison.
- **Big Bang** : toute l'organisation bascule d'un coup. Utilisée dans les petites entreprises ou pour des processus simples.
- **IMPLEX** (de TCS) : positionnement, conception, configuration, mise en œuvre, démarrage.
- **Hybride** : un mélange de méthodes selon le projet.

### Facteurs de succès et risques

Ils viennent de la pratique générale des ERP, pas des diapositives. Ce sont : un fort soutien de la direction, des objectifs clairs, une équipe référente expérimentée, la formation des utilisateurs, une bonne migration des données, et la gestion de la résistance au changement. Les difficultés typiques sont la résistance au changement, le coût élevé et une formation insuffisante.

### Cycle de vie ERP et SDLC, côte à côte

L'examen 2026 demandait « les principales différences entre le cycle de vie ERP et le SDLC ». Ce tableau en donne quatre, et trois suffisent pour avoir tous les points.

| | SDLC | Cycle de vie ERP |
| --- | --- | --- |
| Point de départ | Construire le logiciel à partir de zéro | Adopter un progiciel existant et testé |
| Qui s'adapte | Le logiciel est construit selon le cahier des charges | L'entreprise s'adapte surtout aux processus standard |
| Travail principal | Concevoir et coder | Choisir, paramétrer, migrer les données, former les utilisateurs |
| Forme | Surtout linéaire, se termine par la maintenance | Continue en exploitation : mises à jour, nouveaux modules, optimisation |

<details><summary>Vérifie-toi : dans lequel des deux trouve-t-on « choisir un intégrateur » ?</summary>

Dans le cycle de vie ERP, en phase 2 (choix de la solution). Le SDLC n'a pas cette étape, car l'équipe construit le logiciel elle-même.

</details>

### Choisir une stratégie pour un cas

Le cours définit chaque stratégie par son coût, sa vitesse et l'ampleur du changement. Utilise ces trois mots pour en choisir une pour l'entreprise décrite dans une question.

| Si le cas dit... | Choisis | Parce que |
| --- | --- | --- |
| Grand groupe, gros budget, veut toutes les fonctions et accepte un changement profond | Complète (comprehensive) | Elle donne le plus de fonctionnalités et de personnalisation, au coût et au délai les plus élevés |
| Petite entreprise, budget ou délai serré, processus standard | Vanilla | C'est la plus rapide et la moins chère. L'entreprise suit le standard (Fit to Standard) |
| Un mélange : quelques besoins particuliers, un budget moyen | Intermédiaire (middle of the road) | Elle équilibre personnalisation et fonctions standard |

Associer un cas à une stratégie est un raisonnement à partir de ces définitions. Les diapositives ne donnent pas de liste de cas.

<details><summary>Vérifie-toi : un magasin de 25 personnes a trois mois et un petit budget. Quelle stratégie ?</summary>

Vanilla. C'est la plus rapide et la moins chère, et un petit magasin peut suivre les processus standard.

</details>

### Facteurs clés de succès, expliqués

L'examen demande d'« expliquer », donc donne chaque facteur avec sa raison. Comme dit plus haut, ils viennent de la pratique générale des ERP, pas des diapositives.

1. **Soutien de la direction** : le projet change le travail de tous les services, il lui faut les décisions et le budget du patron.
2. **Objectifs et périmètre clairs** : un périmètre écrit empêche le projet de grossir sans fin.
3. **Une équipe référente** : des utilisateurs qui connaissent les processus font les bons choix de paramétrage.
4. **Une méthodologie** : ASAP, Activate ou OIM donne des phases, des livrables et un langage commun.
5. **La formation des utilisateurs** : un ERP que les gens ne savent pas utiliser n'est pas utilisé.
6. **Une migration propre des données** : des données fausses dans l'ancien système donnent des résultats faux dans le nouveau.
7. **La conduite du changement** : expliquer et accompagner, pour réduire la résistance au changement.

### Exemple résolu : un projet ERP pour un distributeur de médicaments

**Énoncé** (type examen 2026) : MediDist distribue des médicaments. Elle a 60 employés, quatre mois et un budget limité. Elle choisit Odoo.

1. Cite et explique les trois stratégies de mise en œuvre, puis choisis-en une pour MediDist.
2. Que signifie Fit to Standard pour MediDist ?
3. Définis une méthodologie de mise en œuvre et nomme celle qui convient à Odoo.
4. Donne trois différences entre le cycle de vie ERP de MediDist et un SDLC.
5. Donne les principales étapes du projet.
6. Donne quatre facteurs clés de succès.

**Étape 1 : les stratégies.** Complète : utilisation totale de l'ERP avec de gros changements de processus, coûteuse et lente. Intermédiaire : équilibre entre personnalisation et fonctions standard. Vanilla : légère, peu de personnalisation, rapide et pas chère. MediDist a quatre mois et un petit budget, donc **vanilla** convient.

**Étape 2 : Fit to Standard.** MediDist change ses propres façons de travailler pour suivre les flux standard de ventes, de stock et de facturation d'Odoo, au lieu de payer du code spécifique.

**Étape 3 : la méthodologie.** Une méthodologie est un cadre et un langage commun qui structure le travail et le rend transparent. Pour Odoo, c'est **OIM** (Odoo Implementation Methodology).

**Étape 4 : les différences.** MediDist adopte un progiciel existant, alors qu'un SDLC construit à partir de zéro. Elle s'adapte au standard d'Odoo, alors qu'un SDLC construit selon un cahier des charges. Son cycle de vie continue après le démarrage, avec des mises à jour et de nouveaux modules.

**Étape 5 : les étapes.** Étude (besoins et cahier des charges), choix (Odoo et un intégrateur), conception et paramétrage, déploiement (migration des données, tests, formation), exploitation.

**Étape 6 : les facteurs de succès.** Le soutien de la direction, un périmètre clair qui tient en quatre mois, la formation des utilisateurs, et une migration propre des listes de médicaments et de clients.

**Vérifie le résultat.** Chaque réponse est liée à un fait du cas : quatre mois et un petit budget mènent à vanilla, Odoo mène à OIM. Les étapes sont dans le bon ordre : l'étude vient avant le choix.

### Erreurs fréquentes

- **Citer ASAP, Activate ou OIM comme stratégies.** Ce sont des méthodologies. Les trois stratégies sont complète, intermédiaire et vanilla.
- **Se tromper sur « big bang ».** Le cours de l'an dernier classe Big Bang parmi les méthodes. Le chapitre 4 de cette année appelle big bang et déploiement incrémental des stratégies. Dis ce qu'il fait : tout le monde bascule le même jour.
- **Dire que Fit to Standard veut dire personnaliser l'ERP.** C'est l'inverse : l'entreprise s'adapte à l'ERP.
- **Mettre le choix avant l'étude.** L'étude se termine par le cahier des charges, qui est ensuite envoyé aux éditeurs et intégrateurs.
- **Arrêter le cycle de vie ERP au déploiement.** L'exploitation est une phase : utilisation quotidienne, mises à jour, nouveaux modules.
- **Donner cinq phases à SAP Activate.** ASAP en a cinq. Activate en a sept.
- **Citer les facteurs de succès sans raison.** La question dit « expliquer », donc ajoute pourquoi chacun compte.

### En une phrase

Un projet ERP adopte un progiciel et se déroule en cinq phases. Il lui faut une stratégie adaptée à l'entreprise, une méthodologie comme ASAP ou OIM, et des facteurs clés de succès.

## Learn (beginner)

### Ce que tu sauras faire

- Donner trois différences entre le cycle de vie ERP et le SDLC.
- Donner les cinq phases d'un projet ERP dans l'ordre, avec ce que fait chacune.
- Citer et expliquer les trois stratégies, et en choisir une pour un cas.
- Définir Fit to Standard et une méthodologie, et donner trois méthodologies.
- Donner et expliquer cinq facteurs clés de succès.

### Étape 1 : le SDLC

**SDLC** veut dire Software Development Life Cycle (cycle de vie du développement logiciel) : toutes les étapes pour construire un logiciel à partir de zéro. Pense à construire une maison : prévoir, mesurer, dessiner, bâtir, vérifier, emménager, réparer.

Les sept étapes : planification, analyse des besoins, conception, développement, tests, déploiement, maintenance.

<details><summary>Essaie : quelle étape du SDLC vient juste après la conception ?</summary>

Le développement : l'équipe code ce qui a été conçu.

</details>

### Étape 2 : l'approche progiciel

Un ERP ne se construit pas à partir de zéro. L'entreprise achète un progiciel prêt. C'est comme acheter un appartement prêt et choisir la peinture, au lieu de construire une maison.

Donc l'entreprise **adopte** un logiciel testé, **s'adapte** à ses processus standard, et fait seulement des **ajustements légers** (paramètres). Elle gagne du temps et de l'argent, et le logiciel est plus fiable.

<details><summary>Essaie : pourquoi un progiciel coûte-t-il moins qu'un développement sur mesure ?</summary>

Le logiciel existe déjà et il est testé. L'entreprise paie sa mise en place, pas la conception et le codage de tout.

</details>

### Étape 3 : les cinq phases

| Phase | En mots simples |
| --- | --- |
| 1. Étude | De quoi a-t-on besoin ? Écrire le cahier des charges |
| 2. Choix | Choisir l'ERP, l'intégrateur et le mode de déploiement |
| 3. Conception et paramétrage | Régler l'ERP pour qu'il colle aux processus |
| 4. Déploiement | Migrer les données, tester, former les utilisateurs, démarrer |
| 5. Exploitation | L'utiliser chaque jour, le mettre à jour, ajouter des modules |

<details><summary>Essaie : quel document termine la phase d'étude ?</summary>

Le cahier des charges, qui est remis aux éditeurs et aux intégrateurs.

</details>

### Étape 4 : trois stratégies

Pense à une glace.

- **Complète** : toutes les garnitures. Puissante, mais lente et coûteuse, avec de gros changements.
- **Vanilla** : vanille nature. Rapide et pas chère, mais l'entreprise change ses habitudes pour suivre l'ERP.
- **Intermédiaire** : quelques garnitures. Un équilibre entre les deux.

<details><summary>Essaie : un petit magasin doit démarrer dans deux mois avec un petit budget. Quelle stratégie ?</summary>

Vanilla, car c'est la plus rapide et la moins chère.

</details>

### Étape 5 : Fit to Standard

**Fit to Standard** veut dire que l'entreprise change ses processus pour suivre les fonctions standard de l'ERP. Elle ne change pas le logiciel. C'est l'idée derrière vanilla et derrière SAP Activate.

<details><summary>Essaie : une entreprise paie un développeur pour que l'ERP garde son ancien modèle de facture. Est-ce du Fit to Standard ?</summary>

Non. Changer le logiciel pour garder une vieille habitude, c'est de la personnalisation, l'inverse du Fit to Standard.

</details>

### Étape 6 : les méthodologies

Une **méthodologie** est une recette pour le projet : un cadre et un langage commun qui structurent le travail. Trois à connaître :

| Méthodologie | De | Phases |
| --- | --- | --- |
| ASAP | SAP | Cinq : préparation, conception générale, réalisation, préparation finale, démarrage et support |
| SAP Activate | SAP | Sept : découvrir, préparer, explorer, réaliser, déployer, exploiter, optimiser |
| OIM | Odoo | Module par module, proche du standard, pour les PME |

Autres : TARGET (Baan), Fast Track, IMPLEX.

<details><summary>Essaie : quelle méthodologie va avec Odoo ?</summary>

OIM, l'Odoo Implementation Methodology.

</details>

### Étape 7 : les facteurs clés de succès

Qu'est-ce qui fait réussir un projet ERP ? Les diapositives ne le listent pas, donc cette liste vient de la pratique générale.

- **Le soutien de la direction** : le patron décide et paie.
- **Des objectifs et un périmètre clairs** : chacun sait ce qui est dans le projet.
- **Une équipe référente** : des utilisateurs qui connaissent le métier.
- **La formation des utilisateurs** : les gens doivent savoir s'en servir.
- **Une migration propre des données** : de bonnes données donnent de bons résultats.
- **La conduite du changement** : expliquer et accompagner, pour que les gens ne résistent pas.

<details><summary>Essaie : le personnel refuse d'utiliser le nouvel ERP. Quels deux facteurs aident le plus ?</summary>

La conduite du changement, pour expliquer pourquoi ça change, et la formation, pour qu'ils se sentent capables de l'utiliser.

</details>

### Méthode pour l'examen : « cycle de vie ERP ou SDLC »

1. Départ : l'ERP adopte un progiciel, le SDLC construit à partir de zéro.
2. Adaptation : l'entreprise s'adapte au standard, alors que le SDLC construit selon le cahier des charges.
3. Travail : l'ERP met l'accent sur le choix, le paramétrage et la formation, le SDLC sur la conception et le code.
4. Fin : l'ERP continue en exploitation avec de nouveaux modules, alors que le SDLC est surtout linéaire.

### Méthode pour l'examen : « trois stratégies de mise en œuvre »

1. Complète : utilisation totale, gros changements de processus, coûteuse et lente.
2. Intermédiaire : équilibre entre personnalisation et standard.
3. Vanilla : peu de personnalisation, alignement sur le standard, rapide et pas chère.
4. S'il y a un cas, choisis-en une avec son coût et son délai.

### Méthode pour l'examen : « principales étapes d'un projet d'implémentation »

1. Étude : besoins et cahier des charges.
2. Choix : la solution, l'intégrateur, le mode de déploiement.
3. Conception et paramétrage.
4. Déploiement : infrastructure, migration des données, tests, formation.
5. Exploitation : utilisation quotidienne, mises à jour, optimisation.

### Méthode pour l'examen : « facteurs clés de succès »

1. Écris cinq facteurs de l'étape 7.
2. Après chacun, ajoute « parce que... » avec sa raison en quelques mots.

### Exercice type examen, résolu lentement

**Exercice.** Une usine de chaussures de 300 employés choisit SAP. La direction veut un projet rapide et accepte de changer ses processus.

1. Cite et explique brièvement trois stratégies de mise en œuvre.
2. Que signifie l'approche Fit to Standard ?
3. Définis une méthodologie de mise en œuvre et donne trois exemples.
4. Donne les principales différences entre le cycle de vie ERP et le SDLC.
5. Quelle stratégie et quelle méthodologie SAP conviennent à cette usine ? Pourquoi ?
6. Quels sont les facteurs clés de succès du projet ?

**Solution.**

1. **Stratégies.** Complète : utilisation profonde, gros changements, coûteuse et lente. Intermédiaire : équilibre entre personnalisation et standard. Vanilla : peu de personnalisation, l'entreprise suit le standard, rapide et pas chère.

2. **Fit to Standard.** L'usine adapte ses processus aux fonctions standard de SAP au lieu de changer le logiciel.

3. **Méthodologie.** Un cadre et un langage commun qui structurent la mise en œuvre et la rendent transparente. Exemples : ASAP, SAP Activate, OIM.

4. **Différences.** L'ERP adopte un progiciel existant, le SDLC construit à partir de zéro. L'ERP adapte l'entreprise au standard, le SDLC construit selon un cahier des charges. Le cycle de vie ERP continue en exploitation avec des mises à jour et de nouveaux modules, le SDLC est surtout linéaire.

5. **Choix.** Vanilla, car la direction veut aller vite et accepte de changer ses processus. SAP Activate convient, puisqu'elle est construite sur le Fit to Standard.

6. **Facteurs de succès.** Le soutien de la direction, car le projet change tous les services. La formation, pour que 300 personnes sachent utiliser SAP. Une migration propre des données, pour que le stock et les commandes soient justes dès le premier jour. La conduite du changement, pour réduire la résistance.

**Réponse :** trois stratégies, Fit to Standard comme « s'adapter à l'ERP », ASAP, Activate et OIM comme méthodologies, quatre différences, vanilla avec SAP Activate, et quatre facteurs de succès expliqués.

### À retenir

- Le SDLC construit à partir de zéro. Un ERP adopte un progiciel et s'adapte à son standard.
- Cinq phases : étude, choix, conception et paramétrage, déploiement, exploitation.
- Stratégies : complète, intermédiaire, vanilla.
- Fit to Standard : l'entreprise s'adapte à l'ERP.
- Méthodologies : ASAP (5 phases), SAP Activate (7), OIM (Odoo).
- Facteurs de succès : soutien de la direction, périmètre clair, formation, données propres, conduite du changement.

## Key points

- SDLC : planification, analyse, conception, développement, tests, déploiement, maintenance.
- L'ERP utilise une approche progiciel : adopter, s'adapter au standard, ajustements légers.
- Cinq phases : étude, choix, conception et paramétrage, déploiement, exploitation.
- L'étude se termine par un cahier des charges.
- Stratégies : complète, intermédiaire, vanilla.
- Fit to standard : adapter l'entreprise à l'ERP.
- Méthodes : ASAP (5 phases), Activate (7), OIM (8), TARGET, Fast Track, Big Bang, IMPLEX, hybride.
- Facteurs clés de succès : soutien de la direction, périmètre clair, équipe référente, méthodologie, formation, migration propre des données, conduite du changement.

## Cards

Q: Que signifie SDLC et qu'est-ce que c'est ?
A: Software Development Life Cycle : toutes les étapes pour créer un logiciel, de l'idée à la maintenance.

Q: Liste les étapes du SDLC.
A: Planification, analyse des besoins, conception, développement, tests, déploiement, maintenance.

Q: Qu'est-ce que l'approche progiciel ?
A: Adopter un ERP existant, adapter l'entreprise surtout à ses processus standard, et ne faire que des ajustements légers.

Q: Pourquoi un ERP suit-il une approche progiciel ?
A: Gain de temps, meilleure fiabilité, coût plus faible, maintenance facile, mises à jour standard.

Q: Les cinq phases du cycle de vie d'un ERP ?
A: Étude, choix de la solution, conception et paramétrage, déploiement, exploitation.

Q: Qu'est-ce qui termine la phase d'étude ?
A: Le cahier des charges destiné aux éditeurs et aux intégrateurs.

Q: Trois stratégies de mise en œuvre d'un ERP ?
A: Complète, intermédiaire (hybride), vanilla.

Q: Qu'est-ce que la stratégie vanilla ?
A: Une mise en œuvre légère avec peu de personnalisation : aligner les processus de l'entreprise sur l'ERP standard.

Q: Que signifie Fit to Standard ?
A: L'entreprise adapte ses processus au standard de l'ERP au lieu de personnaliser le logiciel.

Q: Qu'est-ce qu'une méthodologie de mise en œuvre d'ERP ?
A: Un cadre et un langage commun pour structurer le travail, avec de la transparence et une vraie utilisation des outils.

Q: Cite trois méthodologies de mise en œuvre d'ERP.
A: ASAP, SAP Activate et OIM (aussi TARGET, Fast Track, Big Bang, IMPLEX).

Q: Phases d'ASAP ?
A: Préparation, analyse (AS-IS, TO-BE, écarts), réalisation, préparation finale, démarrage et support.

Q: Qu'est-ce que la méthode Big Bang ?
A: Un déploiement massif unique sur toute l'organisation en même temps, utilisé dans les petites entreprises ou pour des processus simples.

Q: Différences entre le cycle de vie d'un ERP et le SDLC ?
A: L'ERP part d'un progiciel, s'adapte aux standards et se concentre sur le choix, le paramétrage et le déploiement. Le SDLC construit le logiciel de zéro et est surtout linéaire.

Q: Facteurs clés de succès d'un projet ERP ?
A: Le soutien de la direction, des objectifs et un périmètre clairs, une équipe référente, une méthodologie, la formation des utilisateurs, une migration propre des données et la conduite du changement.

Q: Quelle stratégie convient à une petite entreprise au budget serré et aux processus standard ?
A: Vanilla : peu de personnalisation, rapide et pas chère, l'entreprise suit le standard.

Q: Le cycle de vie ERP se termine-t-il au déploiement ?
A: Non. Il continue avec l'exploitation : utilisation quotidienne, mises à jour, nouveaux modules et optimisation.

Q: ASAP est-elle une stratégie ou une méthodologie ?
A: Une méthodologie, de SAP. Les trois stratégies sont complète, intermédiaire et vanilla.

## Quiz

### Qu'est-ce que l'approche Fit to Standard ?
- [ ] Personnaliser l'ERP pour chaque processus
- [x] Adapter les processus de l'entreprise au standard de l'ERP
- [ ] Construire l'ERP de zéro
> L'ERP reste proche du standard.

### Quelle phase se termine par le cahier des charges ?
- [x] L'étude
- [ ] Le déploiement
- [ ] L'exploitation
> Il est remis aux éditeurs et aux intégrateurs.

### Quelle stratégie demande le moins de personnalisation ?
- [ ] Complète
- [ ] Intermédiaire
- [x] Vanilla
> Vanilla suit le standard.

### Qui a créé OIM ?
- [ ] SAP
- [x] Odoo
- [ ] Oracle
> Odoo Implementation Methodology.

### Combien de phases a SAP Activate ?
- [ ] Cinq
- [x] Sept
- [ ] Huit
> Découvrir, préparer, explorer, réaliser, déployer, exploiter, optimiser.

### Big Bang convient le mieux...
- [x] Aux petites entreprises aux processus simples
- [ ] Aux très grands groupes aux processus complexes
- [ ] Aux entreprises qui refusent tout changement
> Tout bascule d'un coup, donc c'est risqué pour les cas complexes.

### Laquelle est une méthodologie, pas une stratégie ?
- [ ] Vanilla
- [ ] Complète
- [x] OIM
> OIM est la méthodologie d'Odoo. Vanilla et complète sont des stratégies.

### Une entreprise change ses processus pour suivre le standard de l'ERP. C'est...
- [x] Le Fit to Standard
- [ ] La stratégie complète
- [ ] Le SDLC
> Le logiciel reste standard et l'entreprise s'adapte.

## Practice

1. Donne trois différences entre le cycle de vie d'un ERP et le SDLC.
   <details><summary>Solution</summary>

   L'ERP adopte un progiciel existant, alors que le SDLC construit de zéro. L'ERP adapte l'entreprise à des processus standard, alors que le SDLC construit ce qui est spécifié. L'ERP met l'accent sur le choix, le paramétrage et la formation des utilisateurs, et continue en exploitation avec une évolution continue, alors que le SDLC est surtout linéaire et se termine par la maintenance.

   </details>

2. Explique les principales étapes d'un projet de mise en œuvre d'ERP.
   <details><summary>Solution</summary>

   L'étude (besoins et cahier des charges), le choix de la solution et de l'intégrateur, la conception et le paramétrage (conception générale, conception détaillée, réalisation), le déploiement (infrastructure, migration des données, tests, formation), et l'exploitation (utilisation, ajout de modules, mises à jour, optimisation).

   </details>

3. Un groupe hôtelier de 12 hôtels veut toutes les fonctions de son nouvel ERP, a un gros budget et accepte des changements profonds. Quelle stratégie convient ? Explique ensuite quatre facteurs clés de succès pour ce projet.
   <details><summary>Solution</summary>

   La stratégie complète : utilisation totale et profonde de l'ERP avec de gros changements de processus. C'est la plus coûteuse et la plus lente, mais le groupe veut toutes les fonctions et a le budget.

   Quatre facteurs : le soutien de la direction, car les 12 hôtels doivent changer leur façon de travailler. Un périmètre clair, pour que le projet ne grossisse pas sans fin. La formation des utilisateurs, pour que le personnel de chaque hôtel sache utiliser l'ERP. La conduite du changement, pour réduire la résistance aux nouvelles façons de travailler.

   </details>
