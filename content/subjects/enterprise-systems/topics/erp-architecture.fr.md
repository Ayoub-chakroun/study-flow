---
id: erp-architecture
title: Architecture d'un ERP et Odoo
lang: fr
---

## Learn

Un ERP se décrit par trois architectures qui se complètent : **technique** (l'infrastructure), **modulaire** (son découpage en modules) et **fonctionnelle** (ce que fait chaque module).

### Architecture technique

Il y a quatre grands styles.

| Style | Idée |
| --- | --- |
| Trois tiers | Client/serveur en trois couches : présentation, application, base de données |
| Web | Les utilisateurs distants accèdent à l'ERP par Internet. La présentation est séparée en services web et navigateur, donc les appareils mobiles fonctionnent |
| SOA | Architecture orientée services. La couche métier est découpée en petits services séparés, non liés à une technologie réseau |
| Cloud | Le serveur ERP est hébergé à distance. Coût et accès faciles, mais il faut confier ses données à un tiers |

**Le trois tiers en détail**

- Tiers 1, présentation : l'interface utilisateur.
- Tiers 2, application : les fonctions de traitement. Il gère les requêtes, renvoie les résultats et dialogue avec la base de données.
- Tiers 3, base de données : stocke toutes les données de l'entreprise.

Il peut fonctionner sur plusieurs sites, sur un intranet ou sur un serveur ERP distant.

La **SOA** permet à une entreprise de personnaliser et de faire évoluer facilement son ERP, et favorise la réutilisation des services. Les services communiquent par des messages standard, et **XML** est le langage utilisé pour les standardiser. C'est ce qui rend la SOA pratique.

**Couches ou SOA.** Une architecture en couches découpe le système par rôle technique (interface, logique, données). La SOA découpe la logique métier en services indépendants qui communiquent par des messages standard, indépendamment du réseau.

### Architecture modulaire

Un module ERP est une fonctionnalité spécialisée dans une activité de l'entreprise. Les modules sont compatibles entre eux, toujours connectés à la base de données, et partagés et mis à jour en temps réel. Cela fonctionne grâce à la base de données unique, au réseau de postes de travail et à la compatibilité garantie.

Domaines typiques :

- logistique (stock, entrepôts) ;
- achats (fournisseurs, matières premières) ;
- production (qualité, maintenance) ;
- commerce (ventes, après-vente) ;
- finance (comptabilité, investissement) ;
- ressources humaines (paie, formation).

L'ERP modélise les **processus** de l'entreprise : des enchaînements ordonnés d'activités réalisées par des acteurs dans des rôles définis. Un processus a un début et une fin, des entrées et des sorties mesurables, et traverse les services. Il atteint aussi des acteurs externes comme les clients et les fournisseurs.

### Architecture fonctionnelle

Chaque module a une fonction précise : finance et comptabilité (le plus important, il montre la situation financière), achats, fabrication, stock, entrepôt, CRM, RH, gestion commerciale.

### Le serveur ERP

Une base de données unique se trouve sur le serveur ERP, accessible à tous. Le serveur administre le réseau, gère les accès et les connexions, partage les informations et assure la traçabilité. Sa force : tout le monde utilise les mêmes données en temps réel. Un serveur distant ou cloud convient au personnel qui doit accéder depuis n'importe quel ordinateur, portable, tablette ou téléphone.

### Odoo

Odoo est un ERP open source construit sur trois tiers :

- le serveur de base de données **PostgreSQL**, qui contient les bases et la plupart de la configuration ;
- le **serveur d'application Odoo**, qui contient la logique métier. Une couche appelée **ORM** (mapping objet-relationnel) dialogue avec PostgreSQL ;
- le **client web**, une application JavaScript qui tourne dans le navigateur. Il envoie des requêtes, affiche les résultats sous forme de formulaires, listes, calendriers, et renvoie les modifications.

Odoo Community est un ERP résident (installé sur votre propre serveur). Odoo Online est une version hébergée.

**Structure d'un module.** Un module Odoo est un dossier. Le contenu habituel, tiré de la pratique générale d'Odoo et non des diapositives du cours, est : un fichier manifeste (`__manifest__.py`) avec le nom, la version et les dépendances, des `models` Python, des `views` XML, des fichiers `security` pour les droits d'accès, et des `data` facultatives.

## Learn (beginner)

### Trois étages

Pense à un restaurant.

- La **salle** est la présentation : ce que le client voit et touche (l'écran).
- La **cuisine** est la couche application : elle reçoit les commandes, cuisine, renvoie l'assiette (le traitement).
- Le **garde-manger** est la base de données : tous les ingrédients y sont stockés.

Le client ne va jamais au garde-manger. Il s'adresse au serveur, et la cuisine prend ce dont elle a besoin. C'est le trois tiers.

### La SOA est une équipe de spécialistes

Au lieu d'un seul cuisinier qui fait tout, tu as une équipe : une personne pour les salades, une pour les grillades, une pour les desserts. Ils se parlent par des bons de commande standard. Si tu veux un nouveau dessert, tu ne changes que la personne des desserts. C'est la **SOA**. Les bons de commande sont écrits en **XML**, une langue commune que tout le monde comprend.

### Web et cloud

Web veut dire « l'utiliser depuis un navigateur ». Cloud veut dire que la cuisine et le garde-manger sont dans un autre bâtiment, appartenant à une entreprise. Tu paies moins de matériel et tu peux travailler de partout. Le prix, c'est la confiance : tes données vivent chez quelqu'un d'autre.

### Modules et processus

Un module est le programme d'un service : stock, ventes, RH. Un processus est une histoire qui traverse les services. Par exemple « vendre un produit » : le module ventes prend la commande, le module stock la prépare, le module comptabilité la facture. Chaque étape utilise la même base de données.

### Odoo en trois mots

PostgreSQL (le garde-manger), serveur Odoo (la cuisine), navigateur web (la salle).

### Vérifie-toi

Quatre architectures techniques ?

<details><summary>Réponse</summary>

Trois tiers, web, SOA, cloud.

</details>

### En une phrase

Un ERP peut se voir comme une architecture technique (tiers, web, SOA, cloud), découpée en modules qui réalisent des fonctions, le tout sur une base de données unique, sur un seul serveur.

## Key points

- Trois architectures : technique, modulaire, fonctionnelle.
- Styles techniques : trois tiers, web, SOA, cloud.
- Trois tiers : présentation, application, base de données.
- SOA : services indépendants, messages XML standard, personnalisation et réutilisation faciles.
- Module : une activité, base partagée, temps réel, compatible avec les autres.
- Les processus traversent les services et atteignent clients et fournisseurs.
- Serveur ERP : base unique, gestion des accès, traçabilité.
- Odoo : PostgreSQL + serveur Odoo avec ORM + client web JavaScript.

## Cards

Q: Les trois architectures d'un ERP ?
A: Technique, modulaire et fonctionnelle.

Q: Quatre architectures techniques ?
A: Trois tiers, web, SOA, cloud.

Q: Les trois tiers ?
A: Présentation, application et base de données.

Q: Que signifie SOA et quelle est son idée ?
A: Service Oriented Architecture (architecture orientée services). Le niveau métier est découpé en petits services séparés qui communiquent par des messages standard.

Q: Quel langage standardise les messages dans la SOA ?
A: XML.

Q: Principale différence entre architecture en couches et SOA ?
A: Les couches découpent par rôle technique. La SOA découpe la logique métier en services indépendants, non liés à une technologie réseau.

Q: Architecture technique ou modulaire ?
A: La technique est l'infrastructure (serveurs, tiers). La modulaire est le découpage de l'ERP en modules connectés.

Q: Qu'est-ce qu'un module ERP ?
A: Une fonctionnalité spécialisée dans une activité, compatible avec les autres et toujours connectée à la base partagée.

Q: Principaux rôles du serveur ERP ?
A: Administrer le réseau, gérer les accès et les connexions, partager les informations, assurer la traçabilité.

Q: Trois composants d'Odoo ?
A: Le serveur de base de données PostgreSQL, le serveur d'application Odoo avec l'ORM, et le client web.

Q: Inconvénient d'un ERP cloud ?
A: L'entreprise doit confier la gestion de ses données à un tiers.

## Quiz

### Quelle technologie permet l'intégration de services dans les ERP modernes ?
- [ ] SaaS
- [x] SOA
- [ ] OLTP
- [ ] SCM
> La SOA intègre les services par des messages standard.

### Quels sont les tiers de l'architecture technique ?
- [ ] Interface, module, rapport
- [x] Présentation, application, base de données
- [ ] Client, cloud, serveur
> C'est le trois tiers classique.

### Dans Odoo, qui dialogue avec PostgreSQL ?
- [ ] Le client web directement
- [x] Le serveur d'application via l'ORM
- [ ] Le cache du navigateur
> Le client n'atteint jamais directement la base de données.

### Lequel est un avantage de l'ERP cloud ?
- [ ] Il faut des serveurs internes coûteux
- [x] Pas d'installation et un accès de partout
- [ ] Pas besoin de connexion Internet
> C'est l'avantage principal.

### Odoo Community est...
- [x] Résident (sur les serveurs de l'entreprise)
- [ ] Hébergé
- [ ] Propriétaire
> Il est installé en interne. Odoo Online est la version hébergée.

## Practice

1. Explique la différence entre l'architecture technique et l'architecture modulaire d'un ERP.
   <details><summary>Solution</summary>

   L'architecture technique concerne l'infrastructure : matériel, logiciels, serveurs et tiers qui rendent le système fiable. L'architecture modulaire concerne le découpage de l'ERP en modules interconnectés, chacun spécialisé dans une activité métier.

   </details>

2. Une entreprise veut que son personnel travaille depuis une tablette et depuis chez soi. Quels styles techniques aident ?
   <details><summary>Solution</summary>

   Une architecture web (accès par navigateur via Internet) et un serveur ERP hébergé dans le cloud, car les deux donnent l'accès depuis n'importe quel appareil sans installation locale.

   </details>
