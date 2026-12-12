---
id: devops
title: DevOps
lang: fr
---

## Learn

### Ce qu'est DevOps

DevOps est une **culture** qui fait travailler ensemble l'équipe de développement et l'équipe d'exploitation. Le but est de mettre le code en production plus vite, de façon automatisée et reproductible. Le mot réunit *development* (développement) et *operations* (exploitation).

Il aide une organisation à livrer des applications plus vite, à mieux servir ses clients et à être plus compétitive.

### Pourquoi on en a besoin

Avant DevOps, les deux équipes travaillaient isolées. Les tests et le déploiement venaient après la construction et prenaient plus de temps que la construction elle-même. Le déploiement manuel causait des erreurs humaines en production, les équipes avaient des calendriers différents, et les métiers voulaient des livraisons plus rapides. Une étude de Forrester citée dans le cours dit que seulement 17 % des équipes peuvent livrer le logiciel assez vite.

### Ancien processus contre DevOps

Prenons une application qui doit être en production dans deux semaines, codée à 80 %, avec des serveurs encore à acheter.

| Ancien processus | DevOps |
| --- | --- |
| L'exploitation remplit seule une lourde paperasse | Dev et Ops préparent les serveurs ensemble |
| Les estimations pour la bascule, la reprise après sinistre et le stockage sont mauvaises, sans avis des développeurs | Les estimations sont précises car les développeurs donnent leur avis |
| L'exploitation ne sait pas où en est le développement et fait son propre plan de supervision | L'exploitation suit l'avancement et planifie la supervision avec les développeurs, avec des outils APM |
| Le test de charge bloque l'application et la mise en production est en retard | Le test de charge ralentit seulement un peu l'application, les développeurs corrigent les goulots d'étranglement et la mise en production est à l'heure |

### Bénéfices

1. **Prévisibilité :** un taux d'échec des nouvelles versions bien plus faible.
2. **Reproductibilité :** tout est versionné, donc on peut restaurer une version antérieure.
3. **Maintenabilité :** reprise facile si une version plante.
4. **Délai de mise sur le marché :** jusqu'à 50 % plus court grâce à une livraison simplifiée.
5. **Meilleure qualité :** les problèmes d'infrastructure sont pris en compte.
6. **Risque réduit :** la sécurité fait partie du cycle de livraison.
7. **Résilience :** le système est plus stable, sûr et auditable.
8. **Rentabilité.**
9. **Des morceaux plus petits :** une grosse base de code est découpée en petites parties gérables.

Quand l'adopter : les grandes applications distribuées comme les sites de commerce en ligne ou les applications sur une plateforme cloud. Quand ne pas l'adopter : les applications critiques comme la banque ou les sites d'alimentation et autres données sensibles, qui demandent un contrôle d'accès strict à la production et une politique détaillée de gestion des changements.

### Le cycle de vie DevOps

Cinq étapes continues :

1. **Développement :** le travail est découpé en petits cycles.
2. **Test :** des outils trouvent et corrigent les bogues du nouveau code.
3. **Intégration :** les nouvelles fonctionnalités sont fusionnées dans le code existant et testées. Le développement continu demande une intégration et des tests continus.
4. **Déploiement :** fait en continu, sans perturber un site à fort trafic.
5. **Supervision :** l'exploitation traite les mauvais comportements et les bogues trouvés en production.

### DevOps contre Agile

| Agile | DevOps |
| --- | --- |
| Supprime les barrières entre développeurs et direction | Concerne les équipes de déploiement et d'exploitation |
| Comble l'écart entre les besoins du client et l'équipe de développement | Comble l'écart entre l'équipe de développement et l'équipe d'exploitation |
| Se concentre sur la préparation fonctionnelle et non fonctionnelle | Se concentre sur la préparation opérationnelle et métier |
| Travaille en sprints courts (moins d'un mois) | Vise des échéances consolidées avec des versions majeures |
| Les membres de l'équipe ont des compétences similaires | Les compétences sont réparties entre développement et exploitation, avec une communication constante |

DevOps insiste sur la livraison du logiciel de la façon la plus fiable et la plus sûre, pas forcément la plus rapide.

### Les six principes

1. Une action centrée sur le client.
2. Une responsabilité de bout en bout jusqu'à la fin de vie du produit.
3. L'amélioration continue pour réduire le gaspillage.
4. **Tout automatiser**, pas seulement le logiciel mais toute l'infrastructure.
5. Travailler comme une seule équipe, en pleine collaboration.
6. Tout superviser et tout tester.

### L'ingénieur DevOps

Un ingénieur DevOps travaille avec les développeurs, les administrateurs système et le reste du personnel de production pour gérer les mises en production du code. Il lui faut des compétences techniques pour parler avec les équipes de développement, de test et d'exploitation, et il doit connaître les bases des langages de programmation. Il écrit parfois des scripts pour relier des éléments de code comme des bibliothèques ou des SDK.

Compétences :

- le dépannage sur les plateformes et les applications ;
- la gestion de projets avec des plateformes ouvertes basées sur des standards ;
- la traçabilité, et la collaboration pour améliorer la qualité et réduire les coûts ;
- la conception et l'évaluation de scripts d'automatisation ;
- la résolution de problèmes système critiques avec des services de sécurité cloud ;
- la résolution de problèmes et l'apprentissage rapide.

Le cours cite un salaire moyen de junior de 78 696 USD par an aux États-Unis. Des certifications existent chez Amazon Web Services, Red Hat, Microsoft et le DevOps Institute.

### Outils d'automatisation (six catégories)

| Catégorie | Outil du cours | Ce qu'il fait |
| --- | --- | --- |
| Automatisation de l'infrastructure | Amazon Web Services (AWS) | Cloud, s'adapte à la demande, pas de coût matériel initial |
| Gestion de configuration | Chef | On change à un endroit et tous les serveurs suivent |
| Automatisation du déploiement | Jenkins | Intégration et tests continus, trouve vite les problèmes après une construction |
| Gestion des performances | AppDynamics (« Application dynamique » dans la diapositive) | Supervision des performances en temps réel |
| Gestion des journaux | Splunk | Regroupe, stocke et analyse tous les journaux au même endroit |
| Supervision | Nagios | Alerte les personnes quand l'infrastructure ou des services tombent en panne |

### L'avenir

Les organisations font passer leurs besoins des années aux semaines et aux mois. Intégrer complètement DevOps peut prendre 5 à 10 ans. Le cours cite une enquête sur le recrutement Linux : 25 % des candidats sont des experts DevOps.

## Learn (beginner)

### La cuisine et les serveurs

Imagine un restaurant. Les cuisiniers (développeurs) préparent les plats. Les serveurs (exploitation) les apportent à table. Si cuisiniers et serveurs ne se parlent jamais, les plats arrivent froids, dans le mauvais ordre, et chacun accuse l'autre.

DevOps les met dans une seule équipe. Les cuisiniers savent comment le plat sera servi. Les serveurs savent combien de temps prend la cuisson. Ils utilisent des machines pour porter les assiettes vite et toujours de la même façon. C'est l'**automatisation**.

### La boucle

Le logiciel tourne dans une boucle qui ne s'arrête jamais : développer, tester, intégrer, déployer, superviser, puis revenir au développement avec ce que la supervision a appris.

### DevOps et Agile sont amis

Agile, c'est le client et les développeurs qui s'accordent sur quoi construire, en sprints courts. DevOps, c'est les développeurs et l'exploitation qui l'amènent aux utilisateurs en sécurité. Agile nourrit DevOps avec de petites versions.

### Pourquoi des outils

- AWS : louer des serveurs dans le cloud.
- Chef : configurer beaucoup de serveurs à la fois.
- Jenkins : tester et construire automatiquement après chaque changement.
- AppDynamics : surveiller les performances en direct.
- Splunk : lire tous les journaux au même endroit.
- Nagios : sonner l'alarme quand quelque chose casse.

### Vérifie-toi

Cite les cinq étapes du cycle de vie DevOps.

<details><summary>Réponse</summary>

Développement, test, intégration, déploiement, supervision.

</details>

### En une phrase

DevOps réunit développeurs et exploitation dans une boucle automatisée pour que le logiciel arrive aux utilisateurs plus vite, plus sûrement et de façon reproductible.

## Key points

- DevOps = Développement + Exploitation : une culture de collaboration et d'automatisation.
- Cycle de vie : développer, tester, intégrer, déployer, superviser.
- Agile comble l'écart client-développeurs. DevOps comble l'écart développeurs-exploitation.
- Six principes, le principal : tout automatiser.
- Outils : AWS, Chef, Jenkins, AppDynamics, Splunk, Nagios.
- Non recommandé pour les applications critiques comme la banque.

## Cards

Q: Que veut dire DevOps ?
A: Développement plus Exploitation : une culture qui fait collaborer les deux équipes pour déployer le code plus vite, de façon automatisée et reproductible.

Q: Cite les cinq étapes du cycle de vie DevOps.
A: Développement, test, intégration, déploiement, supervision.

Q: Agile contre DevOps en une ligne ?
A: Agile relie le client et les développeurs. DevOps relie les développeurs et l'exploitation.

Q: Quel est le rôle de Jenkins ?
A: L'automatisation du déploiement : intégration et tests continus.

Q: Quel est le rôle de Splunk ?
A: La gestion des journaux : regrouper, stocker et analyser tous les journaux au même endroit.

Q: Quel est le rôle de Nagios ?
A: La supervision : alerter les personnes quand l'infrastructure ou des services tombent.

Q: Quel est le rôle de Chef ?
A: La gestion de configuration : on change à un endroit et tous les serveurs suivent.

Q: Qu'apporte AWS dans le cours ?
A: L'automatisation de l'infrastructure dans le cloud, qui s'adapte à la demande sans coût matériel initial.

Q: Qu'apporte un outil APM comme AppDynamics ?
A: Une supervision des performances en temps réel qui aide les développeurs à déboguer.

Q: Quand ne faut-il pas adopter DevOps ?
A: Pour les applications critiques comme la banque, qui demandent un contrôle d'accès strict et une gestion détaillée des changements.

Q: Cite deux principes DevOps.
A: Tout automatiser, et la responsabilité de bout en bout (aussi : action centrée sur le client, amélioration continue, une seule équipe, tout superviser et tester).

Q: Combien de temps peut prendre l'intégration complète de DevOps ?
A: Environ 5 à 10 ans, selon le cours.

## Quiz

### Quel outil regroupe et analyse les journaux ?
- [ ] Jenkins
- [x] Splunk
- [ ] Chef
> Splunk, c'est la gestion des journaux.

### Que donne une bonne collaboration DevOps ?
- [ ] Plus de coûts
- [x] Une meilleure qualité et des coûts plus bas
- [ ] Aucun test
> La collaboration améliore la qualité et réduit les coûts.

### Le cycle de vie DevOps termine chaque boucle par...
- [ ] La spécification
- [x] La supervision
- [ ] L'impression
> La supervision nourrit le cycle de développement suivant.

### Quel écart DevOps comble-t-il ?
- [ ] Client et développeurs
- [x] Développeurs et exploitation
- [ ] Enseignant et étudiants
> C'est la différence principale avec Agile.

## Practice

1. Associe chaque problème à un outil : (a) changer un réglage sur 10 000 serveurs, (b) trouver pourquoi l'application a planté à partir de millions de lignes de journaux, (c) construire et tester automatiquement après chaque commit, (d) alerter l'équipe quand un serveur est en panne.
   <details><summary>Solution</summary>

   (a) Chef, gestion de configuration. (b) Splunk, gestion des journaux. (c) Jenkins, automatisation du déploiement et intégration continue. (d) Nagios, supervision.

   </details>

2. Donne trois raisons pour lesquelles le déploiement manuel pose problème.
   <details><summary>Solution</summary>

   Les erreurs humaines arrivent en production, le déploiement est lent et ne peut pas être répété à l'identique, et les calendriers du développement et de l'exploitation ne sont pas synchronisés, donc les mises en production sont en retard. L'automatisation rend le processus rapide, reproductible et versionné.

   </details>
