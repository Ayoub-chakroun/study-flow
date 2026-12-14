---
id: erp-implementation-asap
title: Implémenter un ERP et la méthode ASAP (chapitre 4)
lang: fr
---

## Learn

### Ce que change un projet ERP

L'implémentation d'un ERP touche **10 à 20 % du personnel**. Ses problèmes sont la conduite du changement, l'adaptation aux utilisateurs occasionnels, l'augmentation des transactions, l'information dispersée (d'où de nouvelles interfaces) et surtout **l'adéquation aux besoins**.

Les besoins de l'organisation et les fonctions de l'ERP ne se **recouvrent** que partiellement.

### Quatre problèmes d'ingénierie

1. Appréhender le **décalage conceptuel** entre les niveaux.
2. Analyser la **corrélation** entre les besoins de l'organisation et les fonctions de l'ERP.
3. **Modéliser la relation d'adéquation** de la solution envisagée.
4. **Affiner** cette relation et **évaluer sa qualité**.

### Dirigé par les besoins ou dirigé par l'ERP

| | Dirigé par les besoins de l'entreprise | Dirigé par l'ERP (PGI) |
| --- | --- | --- |
| Description | Haut niveau | Bas niveau |
| Orientation | Buts et stratégie | Fonctions de l'outil |
| Vision | Globale | Locale |
| Voulu par | Tous les acteurs métier | L'éditeur et les intégrateurs |
| Résultat | Un système qui correspond exactement aux besoins | Les fonctions standard de l'ERP |
| Comment | Approche classique | Simple **paramétrage et configuration**, en évitant de nouveaux développements pour les spécificités de l'organisation |

### Autres difficultés

- **Le périmètre** : le périmètre fonctionnel et organisationnel est flou, donc il dérive. Typiquement on ajoute un module, une nouvelle société rejoint le projet, ou on ajoute une fonction plus performante.
- **Les développements spécifiques** sont inévitables : reprise des données, reporting, interfaces, personnalisation, plus l'adaptation de l'organisation.

Donc **le « zéro spécifique » est une illusion.**

Les acteurs du projet incluent le pilotage, les sponsors, les consultants, le client, les techniciens, la formation, la conduite du changement et la sécurité.

### Méthodes d'implémentation

Plusieurs cabinets proposent des méthodes : **ASAP** (SAP), Implex (Intentia), Rapid RE (Gateway Consulting), Fast Track (Deloitte & Touche), Total Solution et Accelerated Migration (Ernst & Young).

Stratégies classiques : **big bang** (tout d'un coup), **incrémentale** (« par lots »), ou optimisation de la version existante.

### ASAP : cinq phases

ASAP s'inscrit dans un cycle de vie d'analyse, d'implémentation et d'amélioration continue.

<figure class="fig">
<svg viewBox="0 0 340 322" role="img" aria-label="Les cinq phases ASAP">
<rect class="f-a" x="50" y="4" width="240" height="35" rx="6"/>
<text class="" x="170" y="27.1">1. Préparation du projet</text>
<path class="f-line" d="M170.0,39.0 L170.0,60.0"/>
<polygon class="f-head" points="170.0,69.0 164.0,58.0 176.0,58.0"/>
<rect class="f-a" x="50" y="69" width="240" height="35" rx="6"/>
<text class="" x="170" y="92.1">2. Conception générale</text>
<path class="f-line" d="M170.0,104.0 L170.0,125.0"/>
<polygon class="f-head" points="170.0,134.0 164.0,123.0 176.0,123.0"/>
<rect class="f-a" x="50" y="134" width="240" height="35" rx="6"/>
<text class="" x="170" y="157.1">3. Réalisation</text>
<path class="f-line" d="M170.0,169.0 L170.0,190.0"/>
<polygon class="f-head" points="170.0,199.0 164.0,188.0 176.0,188.0"/>
<rect class="f-a" x="50" y="199" width="240" height="54" rx="6"/>
<text class="" x="170" y="222.1">4. Préparation du</text>
<text class="" x="170" y="241.1">démarrage</text>
<path class="f-line" d="M170.0,253.0 L170.0,274.0"/>
<polygon class="f-head" points="170.0,283.0 164.0,272.0 176.0,272.0"/>
<rect class="f-a" x="50" y="283" width="240" height="35" rx="6"/>
<text class="" x="170" y="306.1">5. Démarrage et support</text>
</svg>
</figure>
<p class="caption">Les cinq phases ASAP dans l'ordre.</p>

| Phase | Travail principal | Livrables |
| --- | --- | --- |
| **1. Préparation du projet** (construction) | Planification initiale avec jalons, périmètre, organisation de l'équipe, procédures du projet, formation des participants, réunion de lancement, besoins techniques, contrôle qualité | **Charte projet** (objectifs, ressources, planning, budget, KPI, organisation et comités) et **charte de conduite du changement** |
| **2. Conception générale** (business blueprint) | Structure de l'entreprise, analyse et définition des processus métier, environnement système. Outils : Q&Adb, **ARICE** | Le document **blueprint** et les fiches : OSL, BPML, DL, AL |
| **3. Réalisation** | Configuration initiale et finale, développements spécifiques (ABAP, interfaces), tests d'intégration, contrôle qualité. Outil : Implementation Guide | Synthèses des scénarios métier, mode opératoire par transaction (MOT), plan de configuration et de tests, programme de développement, supports de formation des utilisateurs finaux |
| **4. Préparation du démarrage** | Planification détaillée du passage en production, bascule, administration système | **Tests de charge et de volume**, **plan de bascule** détaillé, **supports de formation** des utilisateurs finaux, **manuel d'exploitation** technique |
| **5. Démarrage et support** | Support sur le système en production, fin du projet | **Rapport de performance** du système en production |

**ARICE** = **A**uthorization (autorisations), **R**eports (rapports), **I**nterfaces, **C**onversions, **E**xtensions.

Fiches du blueprint :

- **OSL** : Organisational Structure List (liste de la structure organisationnelle).
- **BPML** : Business Process Master List (liste maîtresse des processus métier).
- **DL** : Development List (liste des développements).
- **AL** : Authorization List (liste des autorisations).

<details><summary>Vérifie-toi</summary>

Quelle phase livre la charte projet, et laquelle livre le plan de bascule ?

La charte projet vient de la phase 1, préparation du projet. Le plan de bascule vient de la phase 4, préparation du démarrage.

</details>

### Exemple résolu : placer les livrables et les éléments ARICE

**Énoncé** (type examen) : une entreprise textile met en place SAP avec ASAP. (a) Place chaque livrable dans sa phase : plan de bascule, charte projet, BPML, rapport de performance, mode opératoire par transaction (MOT). (b) Classe chaque travail sous une lettre d'ARICE.

**Partie (a).** Parcours les phases dans l'ordre et demande-toi ce que chacune produit.

| Livrable | Phase | Pourquoi |
| --- | --- | --- |
| Charte projet | 1. Préparation du projet | Elle fixe objectifs, ressources, planning, budget, KPI et comités avant tout le reste |
| BPML | 2. Conception générale | Elle liste les processus métier, c'est une fiche du blueprint |
| MOT | 3. Réalisation | Il décrit l'usage de chaque transaction configurée |
| Plan de bascule | 4. Préparation du démarrage | Il planifie le passage en production |
| Rapport de performance | 5. Démarrage et support | Il mesure le système une fois en production |

**Partie (b).** Lis chaque lettre d'ARICE et associe-lui le travail.

| Travail | ARICE |
| --- | --- |
| Décider qui peut approuver une commande d'achat | **A**uthorization (autorisations) |
| Un rapport mensuel des ventes par région | **R**eports (rapports) |
| Relier SAP au système de la banque | **I**nterfaces |
| Reprendre 5 000 fiches clients de l'ancien logiciel | **C**onversions |
| Ajouter un champ que SAP standard n'a pas | **E**xtensions |

**Réponse :** charte en phase 1, BPML en 2, MOT en 3, plan de bascule en 4, rapport de performance en 5. Les cinq travaux sont A, R, I, C et E dans cet ordre.

### Erreurs fréquentes

- **Inverser les phases 4 et 5.** La phase 4, préparation du démarrage, prépare la bascule (plan de bascule, tests de charge). La phase 5 est le système en production et son rapport de performance.
- **Mettre ARICE en réalisation.** ARICE est un outil de la phase 2, la conception générale. Les développements spécifiques qu'il liste sont construits en phase 3.
- **Lire le C d'ARICE comme « configuration ».** Il signifie conversions, la reprise des données de l'ancien système.
- **Écrire « zéro développement spécifique » comme un objectif atteignable.** Le cours l'appelle une illusion : reprise des données, rapports, interfaces et personnalisation demandent toujours du travail.
- **Mélanger les deux approches.** Dirigée par les besoins : haut niveau, globale, voulue par les acteurs métier. Dirigée par l'ERP : bas niveau, locale, poussée par l'éditeur et les intégrateurs.
- **Appeler ASAP une stratégie.** ASAP est une méthode de SAP. Big bang et incrémentale sont des stratégies.

### En une phrase

Un projet ERP réduit l'écart entre besoins et fonctions standard, et ASAP l'organise en cinq phases, avec ARICE pour lister le spécifique.

## Learn (beginner)

### Ce que tu sauras faire

- Dire pourquoi installer un ERP est difficile, et pourquoi le « zéro spécifique » n'existe pas.
- Comparer l'approche dirigée par les besoins et l'approche dirigée par l'ERP.
- Nommer les méthodes d'implémentation et les stratégies.
- Donner les cinq phases ASAP dans l'ordre, avec leurs principaux livrables.
- Développer ARICE, OSL, BPML, DL et AL.

### Étape 1 : pourquoi un projet ERP est difficile

Un projet ERP touche **10 à 20 % du personnel**. Les gens changent leurs habitudes, les utilisateurs occasionnels doivent suivre, les transactions augmentent, et il faut de nouvelles interfaces.

Le plus gros problème est l'**adéquation**. Imagine deux cercles : ce dont l'entreprise a besoin, et ce que l'ERP offre. Ils ne se **recouvrent que partiellement**. Le projet, c'est le travail pour réduire cet écart.

<details><summary>Essaie : quelle part du personnel un projet ERP touche-t-il ?</summary>

10 à 20 %.

</details>

### Étape 2 : quatre problèmes d'ingénierie

Pour réduire l'écart, le cours liste quatre problèmes, dans l'ordre :

1. Appréhender le **décalage conceptuel** entre les niveaux.
2. Analyser la **corrélation** entre les besoins et les fonctions de l'ERP.
3. **Modéliser l'adéquation** de la solution envisagée.
4. **Affiner** cette adéquation et **évaluer** sa qualité.

Lis-les ainsi : voir l'écart, comparer, modéliser, améliorer.

<details><summary>Essaie : quel problème vient juste après « appréhender le décalage conceptuel » ?</summary>

Analyser la corrélation entre les besoins de l'organisation et les fonctions de l'ERP.

</details>

### Étape 3 : partir des besoins ou de l'ERP ?

| | Dirigée par les besoins | Dirigée par l'ERP |
| --- | --- | --- |
| Niveau | Haut | Bas |
| Regarde | Les buts et la stratégie | Les fonctions de l'outil |
| Vision | Globale | Locale |
| Voulue par | Les acteurs métier | L'éditeur et les intégrateurs |
| Donne | Un système qui correspond exactement aux besoins | Les fonctions standard de l'ERP, par simple configuration |

La voie dirigée par l'ERP coûte moins cher, car elle ne fait que du paramétrage. La voie dirigée par les besoins colle mieux.

<details><summary>Essaie : quelle approche a une vision locale ?</summary>

L'approche dirigée par l'ERP.

</details>

### Étape 4 : le « zéro spécifique » est une illusion

Deux choses cassent le rêve d'un ERP purement standard :

- **Le périmètre dérive.** Il est flou au départ, donc on ajoute un module, une autre société rejoint le projet, ou une meilleure fonction apparaît.
- **Certains développements sont inévitables** : reprise des anciennes données, rapports, interfaces, personnalisation, et adaptation de l'organisation.

<details><summary>Essaie : donne deux types de développement spécifique inévitable.</summary>

Deux parmi : reprise des données, reporting, interfaces, personnalisation.

</details>

### Étape 5 : méthodes et stratégies

Une **méthode** est la façon dont un cabinet conduit le projet. **ASAP** appartient à SAP. Autres : Implex (Intentia), Rapid RE (Gateway Consulting), Fast Track (Deloitte & Touche), Total Solution et Accelerated Migration (Ernst & Young).

Une **stratégie** dit combien on met en service d'un coup : **big bang** (tout ensemble), **incrémentale** (par lots), ou optimisation de la version existante.

<details><summary>Essaie : le big bang est-il une méthode ou une stratégie ?</summary>

Une stratégie.

</details>

### Étape 6 : les cinq phases ASAP

Pense à un déménagement : planifier, dessiner le nouvel aménagement, installer les pièces, charger et tester le camion, puis habiter.

1. **Préparation du projet** : planifier, fixer le périmètre, organiser l'équipe, tenir la réunion de lancement. Donne la **charte projet** et la **charte de conduite du changement**.
2. **Conception générale** (business blueprint) : décrire la structure de l'entreprise et les processus métier. Outils : Q&Adb et **ARICE**. Donne le **blueprint** et les fiches OSL, BPML, DL, AL.
3. **Réalisation** : configurer le système, construire les développements spécifiques (ABAP, interfaces), faire les tests d'intégration. Donne le plan de configuration et de tests, le MOT et les supports de formation.
4. **Préparation du démarrage** : planifier le passage en production. Donne les **tests de charge et de volume**, le **plan de bascule**, les supports de formation des utilisateurs finaux et le **manuel d'exploitation**.
5. **Démarrage et support** : accompagner le système en production et clore le projet. Donne le **rapport de performance**.

<details><summary>Essaie : dans quelle phase se tient la réunion de lancement ?</summary>

Phase 1, préparation du projet.

</details>

### Étape 7 : les sigles

- **ARICE** : Authorization, Reports, Interfaces, Conversions, Extensions. Il liste le travail spécifique, en phase 2.
- **OSL** : Organisational Structure List (structure organisationnelle).
- **BPML** : Business Process Master List (liste maîtresse des processus métier).
- **DL** : Development List (liste des développements).
- **AL** : Authorization List (liste des autorisations).

<details><summary>Essaie : que signifie le C d'ARICE ?</summary>

Conversions : la reprise des données de l'ancien système dans l'ERP.

</details>

### Méthode pour l'examen : « donner les phases ASAP »

1. Écris les cinq noms dans l'ordre : préparation, conception générale, réalisation, préparation du démarrage, démarrage et support.
2. Sous chacune, mets son livrable clé : charte, blueprint, configuration et tests, plan de bascule, rapport de performance.
3. Cite ARICE en phase 2 s'il reste de la place.

### Méthode pour l'examen : « quelles sont les difficultés d'un projet ERP ? »

1. L'adéquation aux besoins : besoins et fonctions ne se recouvrent que partiellement.
2. Les quatre problèmes d'ingénierie : décalage, corrélation, modèle, affinage.
3. La dérive du périmètre.
4. Les développements spécifiques inévitables, donc le « zéro spécifique » est une illusion.

### Exercice type examen, résolu lentement

**Exercice.** Une entreprise agroalimentaire choisit SAP. L'intégrateur promet « SAP standard, zéro développement spécifique, en production dans six mois ».

1. Donne les cinq phases ASAP dans l'ordre.
2. Dans quelle phase utilise-t-on ARICE, et que signifie-t-il ?
3. Cite deux livrables de la phase 1 et deux de la phase 4.
4. Commente la promesse « zéro développement spécifique ».
5. Quelle approche suit l'intégrateur : dirigée par les besoins ou par l'ERP ? Donne deux de ses caractéristiques.

**Solution.**

1. **Phases.** Préparation du projet, conception générale, réalisation, préparation du démarrage, démarrage et support.

2. **ARICE.** En phase 2, la conception générale. Il signifie Authorization, Reports, Interfaces, Conversions, Extensions.

3. **Livrables.** Phase 1 : la charte projet et la charte de conduite du changement. Phase 4 : le plan de bascule et les tests de charge et de volume (aussi les supports de formation et le manuel d'exploitation).

4. **La promesse.** C'est une illusion. Le périmètre va dériver, par exemple quand on ajoute un module. Les anciennes données doivent être reprises, et il faut presque toujours des rapports et des interfaces.

5. **Approche.** Dirigée par l'ERP : uniquement du paramétrage et de la configuration. Elle est de bas niveau et locale, et c'est l'approche que veulent l'éditeur et les intégrateurs.

**Réponse :** cinq phases de la préparation au démarrage, ARICE en conception générale, charte et charte du changement en phase 1, plan de bascule et tests de charge en phase 4, et une promesse dirigée par l'ERP qui oublie la dérive du périmètre et le spécifique inévitable.

### À retenir

- L'adéquation aux besoins est le problème central : besoins et fonctions de l'ERP ne se recouvrent que partiellement.
- Dirigée par les besoins : haut niveau, globale. Dirigée par l'ERP : bas niveau, locale, simple configuration.
- Le « zéro spécifique » est une illusion.
- ASAP : préparation, conception générale, réalisation, préparation du démarrage, démarrage et support.
- ARICE : Authorization, Reports, Interfaces, Conversions, Extensions, en conception générale.

## Key points

- Un projet ERP touche 10 à 20 % du personnel. L'adéquation aux besoins est le problème central.
- Quatre problèmes : décalage conceptuel, corrélation besoins/fonctions, modéliser l'adéquation, l'affiner et l'évaluer.
- Dirigé par les besoins : haut niveau, global, buts. Dirigé par l'ERP : bas niveau, local, configuration seulement.
- Le « zéro spécifique » est une illusion : dérive du périmètre et développements inévitables.
- ASAP : préparation, conception générale, réalisation, préparation du démarrage, démarrage.
- ARICE : Authorization, Reports, Interfaces, Conversions, Extensions.

## Cards

Q: Quelle part du personnel une implémentation d'ERP touche-t-elle ?
A: 10 à 20 %.

Q: Les quatre problèmes d'ingénierie de l'adéquation d'un ERP ?
A: Appréhender le décalage conceptuel, analyser la corrélation besoins/fonctions, modéliser la relation d'adéquation, l'affiner et évaluer sa qualité.

Q: Approche dirigée par les besoins ou par l'ERP ?
A: Par les besoins : haut niveau, buts et stratégie, vision globale. Par l'ERP : bas niveau, fonctions de l'outil, vision locale.

Q: Pourquoi les éditeurs préfèrent-ils l'approche dirigée par l'ERP ?
A: Elle installe les fonctions standard par simple configuration, sans développer de fonctions spécifiques.

Q: Pourquoi le « zéro spécifique » est-il une illusion ?
A: Le périmètre dérive, et la reprise des données, les interfaces, la personnalisation et le reporting demandent toujours un travail spécifique.

Q: Les cinq phases ASAP ?
A: Préparation du projet, conception générale, réalisation, préparation du démarrage, démarrage et support.

Q: Deux livrables de la phase 1 d'ASAP ?
A: La charte projet et la charte de conduite du changement.

Q: Que signifie ARICE ?
A: Authorization, Reports, Interfaces, Conversions, Extensions.

Q: Livrables de la phase 4 d'ASAP ?
A: Tests de charge et de volume, plan de bascule détaillé, supports de formation des utilisateurs finaux, manuel d'exploitation technique.

Q: Le seul livrable de la dernière phase d'ASAP ?
A: Le rapport de performance du système en production.

Q: Que signifient OSL et BPML ?
A: Organisational Structure List et Business Process Master List.

## Quiz

### ARICE est un outil de quelle phase ASAP ?
- [ ] Préparation du projet
- [x] Conception générale
- [ ] Démarrage
> Il liste ce qui doit être spécifié pendant la conception générale.

### Quelle approche donne une vision locale, orientée fonctions ?
- [ ] Dirigée par les besoins
- [x] Dirigée par l'ERP
> Elle part des fonctions de l'outil.

### Le plan de bascule est livré en :
- [ ] Phase 2
- [ ] Phase 3
- [x] Phase 4

### Quelle méthode appartient à SAP ?
- [x] ASAP
- [ ] Fast Track
- [ ] Implex
> Fast Track est de Deloitte. Implex est d'Intentia.

## Practice

1. Un consultant promet « Odoo standard, zéro développement spécifique ». Donne deux raisons d'en douter.
   <details><summary>Solution</summary>

   D'abord, le périmètre va dériver : on ajoute souvent des modules ou des sociétés pendant le projet. Ensuite, une partie du travail est toujours spécifique : reprise des anciennes données, interfaces avec d'autres systèmes, personnalisation et rapports. Le cours dit que le « zéro spécifique » est une illusion.

   </details>
