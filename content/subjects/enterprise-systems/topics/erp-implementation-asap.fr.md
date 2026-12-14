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
