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

## Learn (beginner)

### Deux façons d'avoir une maison

- **La construire de zéro**. Tu conçois, tu dessines les plans, tu construis, tu testes. C'est le SDLC pour un logiciel sur mesure.
- **Acheter un appartement prêt et le décorer**. Les murs existent. Tu choisis la peinture et les meubles. C'est l'approche **progiciel** d'un ERP.

La seconde est plus rapide, moins chère et plus sûre. Mais tu vis dans un appartement conçu par quelqu'un d'autre, donc c'est toi qui t'adaptes à l'appartement plus que l'inverse.

### Les cinq étapes comme une histoire

1. **Étude** : de quoi avons-nous vraiment besoin ? On l'écrit dans un document.
2. **Choix** : choisir l'ERP et l'entreprise qui l'installe.
3. **Paramétrage** : régler l'ERP selon nos besoins.
4. **Déploiement** : migrer les données, former les gens, démarrer.
5. **Exploitation** : l'utiliser chaque jour, ajouter des modules, mettre à jour, améliorer.

### Trois vitesses

- **Complète** : tout utiliser, beaucoup changer. Lent, coûteux, puissant.
- **Vanilla** : une glace vanille nature, sans garniture. Rapide et pas chère, mais tu changes tes habitudes.
- **Intermédiaire** : un peu des deux.

### Les méthodes sont juste des recettes

ASAP, Activate et OIM sont des recettes pour installer un ERP. ASAP et Activate viennent de SAP, OIM vient d'Odoo. Big Bang est la recette « tout le monde bascule le même jour », comme déménager toute l'école dans un nouveau bâtiment en un week-end.

### Vérifie-toi

Liste les étapes du SDLC.

<details><summary>Réponse</summary>

Planification, analyse des besoins, conception, développement, tests, déploiement, maintenance.

</details>

### En une phrase

Un projet ERP est un projet fondé sur un progiciel, en cinq phases (étude, choix, paramétrage, déploiement, exploitation), mené avec une stratégie et une méthode adaptées à l'entreprise.

## Key points

- SDLC : planification, analyse, conception, développement, tests, déploiement, maintenance.
- L'ERP utilise une approche progiciel : adopter, s'adapter au standard, ajustements légers.
- Cinq phases : étude, choix, conception et paramétrage, déploiement, exploitation.
- L'étude se termine par un cahier des charges.
- Stratégies : complète, intermédiaire, vanilla.
- Fit to standard : adapter l'entreprise à l'ERP.
- Méthodes : ASAP (5 phases), Activate (7), OIM (8), TARGET, Fast Track, Big Bang, IMPLEX, hybride.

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

## Practice

1. Donne trois différences entre le cycle de vie d'un ERP et le SDLC.
   <details><summary>Solution</summary>

   L'ERP adopte un progiciel existant, alors que le SDLC construit de zéro. L'ERP adapte l'entreprise à des processus standard, alors que le SDLC construit ce qui est spécifié. L'ERP met l'accent sur le choix, le paramétrage et la formation des utilisateurs, et continue en exploitation avec une évolution continue, alors que le SDLC est surtout linéaire et se termine par la maintenance.

   </details>

2. Explique les principales étapes d'un projet de mise en œuvre d'ERP.
   <details><summary>Solution</summary>

   L'étude (besoins et cahier des charges), le choix de la solution et de l'intégrateur, la conception et le paramétrage (conception générale, conception détaillée, réalisation), le déploiement (infrastructure, migration des données, tests, formation), et l'exploitation (utilisation, ajout de modules, mises à jour, optimisation).

   </details>
