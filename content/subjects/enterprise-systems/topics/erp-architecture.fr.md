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

### Deux comparaisons que l'examen demande

L'examen 2026 posait deux questions « quelle est la différence ». Réponds à chacune avec ce que décrivent les deux choses, de quoi elles sont faites et un exemple.

| | Architecture technique | Architecture modulaire |
| --- | --- | --- |
| Question à laquelle elle répond | Sur quoi tourne l'ERP ? | Comment l'ERP est-il découpé ? |
| Faite de | Matériel, serveurs, tiers, réseau | Modules : stock, ventes, finance, RH |
| Exemple | Trois tiers sur l'intranet de l'entreprise | Modules ventes, stock et comptabilité sur une seule base |

| | Architecture en couches (trois tiers) | SOA |
| --- | --- | --- |
| Découpe par | Rôle technique | Service métier |
| Les morceaux | Présentation, application, base de données | Petits services indépendants, comme un service stock ou un service facturation |
| Comment ils se parlent | Chaque couche appelle la suivante | Messages standard en XML, quel que soit le réseau |
| Force | Écrans, traitements et données restent séparés | Facile de personnaliser et de réutiliser un service |

La SOA n'est pas un quatrième tiers. Elle découpe le niveau métier lui-même en services.

<details><summary>Vérifie-toi : une entreprise veut ajouter une carte de fidélité sans toucher au reste de son ERP. Quel style aide le plus ?</summary>

La SOA. La carte de fidélité devient un service de plus, qui parle aux autres par des messages XML standard.

</details>

### Les mots du QCM

Le DS 2026 avait 30 questions à choix multiple. Plusieurs testent ces mots sur les modules et la technologie.

| Mot | Sens |
| --- | --- |
| CRM | Customer Relationship Management : le module de la relation client |
| SCM | Supply Chain Management : le module des flux logistiques et des fournisseurs |
| Client-serveur | La base technique d'un ERP : des clients envoient des requêtes à un serveur |
| EAI | Enterprise Application Integration : des outils qui relient les applications existantes |
| Workflow | L'automatisation des flux d'information et des tâches entre personnes et modules |
| SaaS | Software as a Service : l'ERP est loué et utilisé en ligne |

Le corrigé imprimé du DS 2026 lit EAI comme « Automation ». Le terme du cours est **Application**, donc choisis cette option quand elle est proposée.

<details><summary>Vérifie-toi : quel module gère les flux logistiques ?</summary>

Le SCM, Supply Chain Management. Le CRM sert à la relation client.

</details>

### Odoo : quatre caractéristiques et un module

Quand l'examen demande **quatre caractéristiques d'Odoo**, donne celles-ci :

1. **Open source** : l'édition Community est gratuite et son code est ouvert.
2. **Modulaire** : tu installes seulement les applications utiles (ventes, stock, comptabilité).
3. **Trois tiers** : une base PostgreSQL, le serveur Odoo avec son ORM, et un client web dans le navigateur.
4. **Résident ou hébergé** : Community tourne sur ton propre serveur, Odoo Online est hébergé.

Tu peux en ajouter une cinquième : il convient aux PME, avec une mise en œuvre rapide et proche du standard (OIM).

Un **module Odoo** est un dossier. Les diapositives ne donnent que les trois composants, donc cette organisation vient de la pratique générale d'Odoo. Voici un module appelé `bakery_orders` :

```
bakery_orders/
├── __init__.py
├── __manifest__.py
├── models/
│   ├── __init__.py
│   └── bakery_order.py
├── views/
│   └── bakery_order_views.xml
├── security/
│   └── ir.model.access.csv
└── data/
    └── bakery_data.xml
```

- `__manifest__.py` décrit le module : nom, version, dépendances et liste des fichiers de données.
- `models/` contient les classes Python qui définissent les données et les règles métier. L'ORM les transforme en tables PostgreSQL.
- `views/` contient les écrans XML : formulaires, listes et menus.
- `security/` contient les droits d'accès.
- `data/` contient des données de départ facultatives.

Le manifeste est un dictionnaire Python :

```python
{
    'name': 'Bakery Orders',
    'version': '1.0',
    'depends': ['base', 'sale'],
    'data': [
        'security/ir.model.access.csv',
        'views/bakery_order_views.xml',
    ],
}
```

<details><summary>Vérifie-toi : quel fichier dit que le module a besoin de l'application ventes ?</summary>

`__manifest__.py`, dans sa liste `depends` (`'sale'`).

</details>

### Exemple résolu : l'architecture d'une chaîne de magasins de sport

**Énoncé** (type examen 2026) : SportLine a six magasins et un dépôt central. Le personnel des magasins doit utiliser l'ERP sur tablette. Plus tard, SportLine veut ajouter un service de carte de fidélité sans changer le reste. Elle choisit Odoo Community.

1. Quelle est la différence entre l'architecture technique et l'architecture modulaire de l'ERP de SportLine ?
2. Quels styles techniques conviennent aux tablettes et au futur service de fidélité ?
3. Quels modules participent au processus « vendre un vélo en magasin » ?
4. Donne quatre caractéristiques d'Odoo.
5. Donne la structure d'un module `sportline_loyalty`.

**Étape 1 : technique ou modulaire.** L'architecture technique est ce sur quoi tourne l'ERP : le serveur de SportLine, le réseau qui relie les six magasins et les trois tiers. L'architecture modulaire est le découpage de l'ERP : modules ventes, stock, comptabilité et CRM, tous sur une seule base.

**Étape 2 : les styles.** Les tablettes en magasin demandent une architecture **web** : le personnel utilise un navigateur. Le service de fidélité convient à la **SOA** : c'est un service de plus qui parle par messages XML. Si SportLine n'a pas de salle serveur, un serveur cloud donnerait aussi l'accès de partout, mais ses données seraient gardées par un tiers.

**Étape 3 : les modules.** Suis la vente. Le module ventes enregistre la vente, le module stock sort le vélo du stock, le module comptabilité enregistre le paiement, et le module CRM ajoute les points au dossier du client. Les quatre modules partagent une seule base.

**Étape 4 : Odoo.** Open source (Community), modulaire, trois tiers (PostgreSQL, serveur Odoo avec ORM, client web), et résident puisque SportLine a choisi Community.

**Étape 5 : le module.** Un dossier `sportline_loyalty/` avec `__init__.py`, `__manifest__.py` (nom, version, depends, data), `models/` (par exemple `loyalty_card.py`), `views/` (les formulaires et menus XML), `security/` (les droits d'accès) et un `data/` facultatif.

**Vérifie le résultat.** Chaque réponse nomme les deux côtés de la comparaison ou la liste complète demandée. La question 4 a exactement quatre caractéristiques, chacune avec une courte raison.

### Erreurs fréquentes

- **Répondre à « technique ou modulaire » avec une seule définition.** Donne les deux côtés et un exemple de chacun.
- **Appeler la SOA un quatrième tiers.** La SOA découpe le niveau métier en services. Ce n'est pas une couche au-dessus des trois tiers.
- **Dire que le client web lit PostgreSQL.** Seul le serveur Odoo parle à la base, via l'ORM.
- **Dire qu'Odoo Community est hébergé.** Community est résident. Odoo Online est la version hébergée.
- **Lire EAI comme « Enterprise Application Automation ».** C'est Enterprise Application Integration.
- **Inverser CRM et SCM.** Le CRM est pour les clients. Le SCM est pour la logistique et les fournisseurs.
- **Oublier le manifeste** quand tu décris un module Odoo. C'est le fichier qui fait du dossier un module.

### En une phrase

Un ERP tourne sur une architecture technique (trois tiers, web, SOA, cloud) et se découpe en modules sur une seule base. Odoo en est l'exemple open source en trois tiers.

## Learn (beginner)

### Ce que tu sauras faire

- Distinguer l'architecture technique de l'architecture modulaire et fonctionnelle, avec un exemple.
- Expliquer le trois tiers et le comparer à la SOA.
- Choisir le web ou le cloud pour un court cas, et donner un risque.
- Donner le sens de CRM, SCM, EAI, SaaS et workflow.
- Donner quatre caractéristiques d'Odoo et la structure d'un module Odoo.

### Étape 1 : trois façons de regarder un même ERP

Pense à une maison.

- L'architecture **technique** est les fondations, les tuyaux et les fils : les serveurs et le réseau.
- L'architecture **modulaire** est les pièces : stock, ventes, finance, RH.
- L'architecture **fonctionnelle** est ce que tu fais dans chaque pièce : facturer, payer les salaires, acheter.

Les trois décrivent le même ERP, chacune d'un côté différent.

<details><summary>Essaie : « l'ERP tourne sur un serveur au sous-sol de l'entreprise ». De quelle architecture parle-t-on ?</summary>

De l'architecture technique, car on parle du serveur, pas des modules.

</details>

### Étape 2 : le trois tiers

Pense à un restaurant.

| Tier | Restaurant | ERP |
| --- | --- | --- |
| 1. Présentation | La salle | L'écran que voit l'utilisateur |
| 2. Application | La cuisine | Le traitement : calculer, vérifier, répondre |
| 3. Base de données | Le garde-manger | Toutes les données de l'entreprise |

Le client n'entre jamais dans le garde-manger. La cuisine va chercher ce qu'il faut. De même, l'écran de l'utilisateur ne lit jamais la base directement.

<details><summary>Essaie : dans quel tier calcule-t-on le total d'une facture ?</summary>

Le tier 2, application. Il fait le traitement puis envoie le résultat à l'écran.

</details>

### Étape 3 : web et cloud

**Web** veut dire que l'ERP s'utilise dans un navigateur, via Internet. Les téléphones et tablettes marchent aussi.

**Cloud** veut dire que le serveur ERP est dans un centre de données qui appartient à une autre entreprise. Tu achètes moins de matériel et tu travailles de partout. Le prix, c'est la confiance : tes données vivent chez quelqu'un d'autre.

<details><summary>Essaie : donne un risque d'un ERP cloud.</summary>

L'entreprise doit confier ses données à un tiers.

</details>

### Étape 4 : la SOA

**SOA** veut dire Service Oriented Architecture. Au lieu d'un seul grand cuisinier, la cuisine a des spécialistes : un pour les salades, un pour les grillades, un pour les desserts. Ils se passent des bons de commande standard. Pour ajouter un dessert, tu changes seulement le spécialiste des desserts.

Dans un ERP, chaque spécialiste est un **service** (stock, facturation). Les bons sont des messages en **XML**, un format partagé.

<details><summary>Essaie : pourquoi un ERP construit en SOA est-il plus facile à changer ?</summary>

Parce que chaque service est indépendant. Tu changes ou ajoutes un service, et les autres continuent à lui parler par les mêmes messages standard.

</details>

### Étape 5 : modules et processus

Un **module** est le programme d'une activité : stock, ventes, RH. Un **processus** est une chaîne d'étapes qui traverse plusieurs modules.

Exemple : « vendre un produit ». Le module ventes prend la commande. Le module stock la prépare. Le module comptabilité enregistre la facture. Les trois utilisent la même base, donc personne ne saisit la commande deux fois.

<details><summary>Essaie : quels modules participent à « payer un fournisseur » ?</summary>

Les achats (la commande et la réception) et la comptabilité (la facture et le paiement).

</details>

### Étape 6 : les mots du QCM

| Mot | Dis-le comme ça |
| --- | --- |
| CRM | Le module de la relation client |
| SCM | Le module des flux logistiques et des fournisseurs |
| EAI | Enterprise Application Integration : relie les applications existantes |
| Workflow | La circulation automatique des tâches d'une personne à la suivante |
| SaaS | Software as a Service : tu loues l'ERP en ligne |
| Client-serveur | La base de l'architecture technique |

<details><summary>Essaie : que veut dire EAI ?</summary>

Enterprise Application Integration. Le I veut dire intégration, pas automatisation.

</details>

### Étape 7 : les trois parties d'Odoo

| Partie | Rôle | Restaurant |
| --- | --- | --- |
| PostgreSQL | Stocke les données et la plupart des réglages | Le garde-manger |
| Serveur Odoo, avec l'ORM | Contient la logique métier et parle à PostgreSQL | La cuisine |
| Client web | Affiche formulaires et listes dans le navigateur | La salle |

L'**ORM** (mapping objet-relationnel) est le traducteur entre les objets Python et les tables de la base.

<details><summary>Essaie : le navigateur peut-il lire PostgreSQL directement ?</summary>

Non. Le navigateur demande au serveur Odoo, et seul le serveur, via l'ORM, parle à PostgreSQL.

</details>

### Étape 8 : un module Odoo

Un module est un dossier. Ses parties :

- `__manifest__.py` : la carte d'identité du module (nom, version, dépendances, fichiers de données) ;
- `models/` : des fichiers Python qui définissent les données ;
- `views/` : des fichiers XML qui définissent les écrans ;
- `security/` : qui peut lire ou modifier les données ;
- `data/` : des données de départ facultatives.

<details><summary>Essaie : quel fichier liste les autres modules dont celui-ci a besoin ?</summary>

`__manifest__.py`, dans sa liste `depends`.

</details>

### Méthode pour l'examen : « différence entre architecture technique et modulaire »

1. Technique : l'infrastructure sur laquelle tourne l'ERP (serveurs, réseau, tiers).
2. Modulaire : le découpage de l'ERP en modules connectés (stock, ventes, finance).
3. Donne un exemple de chacune.
4. Ajoute que tous les modules partagent la base de données unique.

### Méthode pour l'examen : « architecture en couches ou SOA »

1. Les couches découpent par rôle technique : présentation, application, base de données.
2. La SOA découpe le niveau métier en services indépendants.
3. Les services SOA se parlent par des messages XML standard, quel que soit le réseau.
4. Conclus : la SOA facilite la personnalisation et la réutilisation des services.

### Méthode pour l'examen : « caractéristiques d'Odoo et structure d'un module »

1. Quatre caractéristiques : open source, modulaire, trois tiers, résident ou hébergé.
2. Nomme les trois tiers : PostgreSQL, serveur Odoo avec ORM, client web.
3. Module : un dossier avec `__manifest__.py`, `models`, `views`, `security` et `data` facultatif.
4. Dis en quelques mots ce que contient chaque partie.

### Exercice type examen, résolu lentement

**Exercice.** Une laiterie a trois usines et 40 commerciaux qui visitent les magasins. Les commerciaux doivent prendre les commandes sur leur téléphone. L'entreprise choisit Odoo Community.

1. Quelle est la différence entre l'architecture technique et l'architecture modulaire d'un ERP ?
2. Quelle est la différence entre une architecture en couches et la SOA ?
3. Quel style technique permet aux commerciaux d'utiliser leur téléphone ? Donne un risque si le serveur est dans le cloud.
4. Donne quatre caractéristiques d'Odoo.
5. Explique la structure d'un module `dairy_visits` qui enregistre les visites.

**Solution.**

1. **Technique ou modulaire.** L'architecture technique est l'infrastructure : les serveurs, le réseau entre les trois usines et les tiers. L'architecture modulaire est le découpage de l'ERP en modules, comme ventes, stock et production, tous reliés à une seule base.

2. **Couches ou SOA.** Les couches découpent le système par rôle technique : présentation, application, base de données. La SOA découpe le niveau métier en services indépendants qui échangent des messages XML standard. La SOA facilite la personnalisation et la réutilisation.

3. **Téléphones.** Une architecture web, car les commerciaux utilisent un navigateur sur leur téléphone. Si le serveur est dans le cloud, l'entreprise doit confier ses données à un tiers.

4. **Odoo.** Open source, modulaire, trois tiers (PostgreSQL, serveur Odoo avec ORM, client web), et résident dans son édition Community.

5. **Le module.** Un dossier `dairy_visits/`. Son `__manifest__.py` donne le nom, la version, les dépendances (par exemple `sale`) et les fichiers de données. `models/` définit les données de visite en Python. `views/` contient les formulaires et listes XML. `security/` fixe qui peut voir les visites. `data/` est facultatif.

**Réponse :** deux comparaisons avec leurs deux côtés, le web pour les téléphones avec le risque de confiance du cloud, quatre caractéristiques d'Odoo, et un dossier de module avec manifeste, models, views et security.

### À retenir

- Trois architectures : technique (sur quoi ça tourne), modulaire (comment c'est découpé), fonctionnelle (ce que fait chaque module).
- Trois tiers : présentation, application, base de données.
- SOA : services indépendants, messages XML standard, facile à changer.
- CRM = clients, SCM = logistique, EAI = Enterprise Application Integration.
- Odoo : PostgreSQL + serveur Odoo avec ORM + client web. Community est résident.
- Module Odoo : `__manifest__.py`, `models`, `views`, `security`, `data`.

## Key points

- Trois architectures : technique, modulaire, fonctionnelle.
- Styles techniques : trois tiers, web, SOA, cloud.
- Trois tiers : présentation, application, base de données.
- SOA : services indépendants, messages XML standard, personnalisation et réutilisation faciles.
- Module : une activité, base partagée, temps réel, compatible avec les autres.
- Les processus traversent les services et atteignent clients et fournisseurs.
- Serveur ERP : base unique, gestion des accès, traçabilité.
- Odoo : PostgreSQL + serveur Odoo avec ORM + client web JavaScript.
- Module Odoo : un dossier avec `__manifest__.py`, `models` (Python), `views` (XML), `security` et `data` facultatif.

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

Q: Quatre caractéristiques d'Odoo ?
A: Open source (Community), modulaire, trois tiers (PostgreSQL, serveur Odoo avec ORM, client web), et résident ou hébergé.

Q: Que contient le dossier d'un module Odoo ?
A: `__manifest__.py`, `__init__.py`, `models` (données et règles en Python), `views` (écrans XML), `security` (droits d'accès) et `data` facultatif.

Q: Que contient `__manifest__.py` ?
A: Le nom du module, sa version, ses dépendances (`depends`) et la liste des fichiers de données à charger.

Q: La SOA est-elle un quatrième tiers ?
A: Non. La SOA découpe le niveau métier en services indépendants qui se parlent par des messages XML standard.

Q: CRM ou SCM : quel module gère les flux logistiques ?
A: Le SCM (Supply Chain Management). Le CRM gère la relation client.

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

### Quel fichier liste les modules dont dépend un module Odoo ?
- [x] `__manifest__.py`
- [ ] Un fichier de `views/`
- [ ] `ir.model.access.csv`
> La clé `depends` du manifeste les liste.

### Le personnel doit utiliser l'ERP sur tablette en magasin. Quel style technique convient le mieux ?
- [ ] Une application de bureau unique
- [x] Web
- [ ] Une base séparée par magasin
> Un navigateur sur tablette atteint un ERP web.

## Practice

1. Explique la différence entre l'architecture technique et l'architecture modulaire d'un ERP.
   <details><summary>Solution</summary>

   L'architecture technique concerne l'infrastructure : matériel, logiciels, serveurs et tiers qui rendent le système fiable. L'architecture modulaire concerne le découpage de l'ERP en modules interconnectés, chacun spécialisé dans une activité métier.

   </details>

2. Une entreprise veut que son personnel travaille depuis une tablette et depuis chez soi. Quels styles techniques aident ?
   <details><summary>Solution</summary>

   Une architecture web (accès par navigateur via Internet) et un serveur ERP hébergé dans le cloud, car les deux donnent l'accès depuis n'importe quel appareil sans installation locale.

   </details>

3. Explique la différence entre une architecture en couches et la SOA, puis donne quatre caractéristiques d'Odoo.
   <details><summary>Solution</summary>

   Une architecture en couches (trois tiers) découpe le système par rôle technique : présentation, application, base de données. La SOA découpe le niveau métier en petits services indépendants qui échangent des messages XML standard, quel que soit le réseau, donc les services sont faciles à personnaliser et à réutiliser.

   Odoo est open source (Community), modulaire, construit sur trois tiers (PostgreSQL, le serveur Odoo avec son ORM, le client web), et résident (Community) ou hébergé (Odoo Online).

   </details>
