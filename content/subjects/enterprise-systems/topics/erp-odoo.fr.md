---
id: erp-odoo
title: Les ERP et l'ERP Odoo (chapitre 3)
lang: fr
---

## Learn

### Définition

**ERP** signifie **Enterprise Resource Planning**. En français, c'est un **PGI** (Progiciel de Gestion Intégré). On le définit comme **un groupe de modules fonctionnels reliés à une base de données unique**.

Il gère tous les processus opérationnels d'une entreprise en intégrant plusieurs fonctions de gestion : commandes, stocks, paie, comptabilité. L'ERP est la **colonne vertébrale** de l'entreprise.

### Deux principes fondamentaux

1. Construire des **modules indépendants mais parfaitement compatibles** sur **une base de données unique et partagée**.
2. Utiliser un **moteur de workflow** : quand une donnée est enregistrée, elle est propagée automatiquement aux modules qui en ont besoin, selon des règles prédéfinies.

### Architecture trois tiers

L'ERP est client-serveur sur trois niveaux :

| Niveau | Rôle |
| --- | --- |
| **Présentation** | L'interface utilisateur. Dépend du système d'exploitation de l'utilisateur |
| **Applications** | Les fonctions de traitement de l'information |
| **Base de données** | Gère les grands volumes de données que l'entreprise conserve |

### Ce qui distingue un ERP

- Un ensemble de modules couvrant les besoins de l'entreprise dans tous les domaines (production, finance, RH…).
- Une base de données unique et partagée.
- Les dépendances entre processus de domaines différents sont gérées **automatiquement**.
- **Modularité** : on n'installe que ce dont on a besoin. Les modules installés s'emboîtent et fonctionnent ensemble.
- Information partagée en **temps réel**.

Avant l'ERP, la même information était saisie dans plusieurs programmes. Cela faisait perdre du temps, causait des erreurs de saisie et laissait des données incohérentes impossibles à analyser. Avec un ERP, l'information est saisie **une seule fois** et diffusée à tous les services qui en ont besoin. Tout le monde voit la même version, en temps réel.

### Avantages

- **Intégrité et unicité** du SI : pas d'information redondante.
- **Cohérence** : tous les utilisateurs travaillent avec la même information.
- **Mises à jour en temps réel**, propagées aux modules concernés.
- **Meilleure coordination** entre services et meilleur suivi des processus.
- **Coûts réduits** : un seul système est plus facile à maintenir et à apprendre.
- **Maîtrise des stocks**, importante car le stock coûte cher.
- **Suivi financier** et contrôle de gestion.
- **Sécurité** : politiques de sécurité centralisées, chaque transaction traçable.
- Outils multilingues, extensions BI, fiabilité (déjà testé), évolutivité.

Les ERP étaient d'abord destinés aux grandes entreprises, mais touchent maintenant les PME/PMI.

### Deux types d'ERP

| Type | Coût | Exemples |
| --- | --- | --- |
| **Propriétaire** | Une licence doit être achetée | SAP, Oracle, Sage, Microsoft Dynamics NAV |
| **Open source** | Pas de coût de licence, mais compter la maintenance et le support technique | Odoo, Compiere, Openbravo, ERP5 |

### Odoo

**Odoo** (anciennement **OpenERP** et **Tiny ERP**) a été fondé en **2005** en **Belgique** par **Fabien Pinckaers**. C'est un ERP open source qui intègre les données opérationnelles et de gestion dans une seule base, accessible par une **interface web**. Il compte environ 260 modules officiels et 7300 modules communautaires, et plus de deux millions d'utilisateurs.

Son architecture technique a trois composants :

| Composant | Rôle |
| --- | --- |
| **odoo-server** | Le serveur. Stocke les données dans une base **PostgreSQL** |
| **odoo-client** | Le client installé sur le terminal de l'utilisateur |
| **odoo-web** | Le serveur web, pour l'utiliser depuis un navigateur |

<figure class="fig">
<svg viewBox="0 0 340 311" role="img" aria-label="Comment les parties d'Odoo communiquent">
<path class="f-line" d="M86.0,37.0 L86.0,88.0"/>
<polygon class="f-head" points="86.0,97.0 80.0,86.0 92.0,86.0"/>
<path class="f-line" d="M254.0,37.0 L222.1,171.2"/>
<polygon class="f-head" points="220.0,180.0 216.7,167.9 228.4,170.7"/>
<path class="f-line" d="M86.0,130.0 L124.1,173.2"/>
<polygon class="f-head" points="130.0,180.0 118.2,175.7 127.2,167.8"/>
<path class="f-line" d="M170.0,230.0 L170.0,265.0"/>
<polygon class="f-head" points="170.0,274.0 164.0,263.0 176.0,263.0"/>
<text class="f-c f-halo" x="94" y="72.0">HTTP/HTTPS</text>
<text class="f-c f-halo" x="250" y="97.0">XML-RPC</text>
<rect class="f-box" x="11" y="4" width="150" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="25.4">Navigateur web</text>
<rect class="f-box" x="179" y="4" width="150" height="33" rx="6"/>
<text class="f-s f-ink" x="254" y="25.4">odoo-client</text>
<rect class="f-a" x="11" y="97" width="150" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="118.4">odoo-web</text>
<rect class="f-a" x="85" y="180" width="170" height="50" rx="6"/>
<text class="f-s f-ink f-b" x="170" y="201.4">odoo-server</text>
<text class="f-s f-ink" x="170" y="218.4">ORM</text>
<rect class="f-g" x="85" y="274" width="170" height="33" rx="18"/>
<text class="f-s f-ink" x="170" y="295.4">PostgreSQL</text>
</svg>
</figure>
<p class="caption">Les clients parlent au serveur, qui stocke tout dans PostgreSQL via un ORM.</p>

Un **module** est un dossier à structure prédéfinie. Il contient du **code Python** (objets métier, l'ORM, workflows, assistants, rapports) et des **fichiers XML** (vues, menus, actions, données, démo). Les vues peuvent être formulaire, arbre (liste), graphe, calendrier, Gantt ou diagramme.

### Utiliser Odoo

- Créer un compte sur odoo.com, puis créer une base de données et ouvrir les applications.
- **Installer une application** : menu principal, Applications, choisir l'application, Installer, puis Confirmer.
- **Importer** : dans l'application, Favoris, puis Importer des enregistrements. **Exporter** : vue liste, sélectionner, Tout exporter.
- **Contacts** : Créer, choisir Individu ou Société, remplir, Enregistrer.

Le **CRM** (Customer Relationship Management, GRC en français) centralise toutes les interactions avec les clients : les **pistes**, les **prospects** (pistes qualifiées) et les clients existants. Son **pipeline** fait passer chaque opportunité par des étapes (Nouveau, Qualifié, Proposition…) jusqu'à ce qu'elle soit gagnée.

### Les flux de vente et d'achat

<figure class="fig">
<svg viewBox="0 0 340 433" role="img" aria-label="De l'opportunité à l'écriture comptable dans Odoo">
<rect class="f-a" x="50" y="4" width="240" height="35" rx="6"/>
<text class="" x="170" y="27.1">CRM opportunité</text>
<path class="f-line" d="M170.0,39.0 L170.0,60.0"/>
<polygon class="f-head" points="170.0,69.0 164.0,58.0 176.0,58.0"/>
<rect class="f-a" x="50" y="69" width="240" height="35" rx="6"/>
<text class="" x="170" y="92.1">Devis</text>
<path class="f-line" d="M170.0,104.0 L170.0,125.0"/>
<polygon class="f-head" points="170.0,134.0 164.0,123.0 176.0,123.0"/>
<rect class="f-a" x="50" y="134" width="240" height="35" rx="6"/>
<text class="" x="170" y="157.1">Bon de commande</text>
<path class="f-line" d="M170.0,169.0 L170.0,190.0"/>
<polygon class="f-head" points="170.0,199.0 164.0,188.0 176.0,188.0"/>
<rect class="f-a" x="50" y="199" width="240" height="35" rx="6"/>
<text class="" x="170" y="222.1">Bon de livraison</text>
<path class="f-line" d="M170.0,234.0 L170.0,255.0"/>
<polygon class="f-head" points="170.0,264.0 164.0,253.0 176.0,253.0"/>
<rect class="f-a" x="50" y="264" width="240" height="35" rx="6"/>
<text class="" x="170" y="287.1">Facture</text>
<path class="f-line" d="M170.0,299.0 L170.0,320.0"/>
<polygon class="f-head" points="170.0,329.0 164.0,318.0 176.0,318.0"/>
<rect class="f-a" x="50" y="329" width="240" height="35" rx="6"/>
<text class="" x="170" y="352.1">Paiement</text>
<path class="f-line" d="M170.0,364.0 L170.0,385.0"/>
<polygon class="f-head" points="170.0,394.0 164.0,383.0 176.0,383.0"/>
<rect class="f-a" x="50" y="394" width="240" height="35" rx="6"/>
<text class="" x="170" y="417.1">Écriture comptable</text>
</svg>
</figure>
<p class="caption">Ventes : de l'opportunité CRM à l'écriture comptable.</p>

- Un **devis** est établi quand une proposition commerciale est acceptée. Il est envoyé par e-mail au client, puis confirmé en bon de commande, ce qui permet la livraison.
- La **facture** est créée une fois le devis confirmé. Elle est validée et comptabilisée après la livraison et le paiement. L'opportunité est alors payée et gagnée.
- Un **acompte** peut être facturé avant la facture finale, en pourcentage ou en montant fixe, à partir du devis confirmé.

Les achats suivent le chemin miroir : demande de prix → bon de commande fournisseur → réception → facture → paiement → écriture comptable.

<details><summary>Vérifie-toi</summary>

Pourquoi la base de données unique compte-t-elle plus que le nombre de modules ?

Parce que c'est elle qui permet de saisir les données une seule fois et de les partager partout en temps réel, sans redondance ni incohérence.

</details>

### Exemple résolu : suivre une vente dans Odoo

**Énoncé** (type examen) : Café Atlas s'intéresse à 10 machines à café à 1 200 DT pièce. Suis la vente dans Odoo, du premier contact à l'écriture comptable. Le client verse un acompte de 30 %. Donne son montant et ce qui reste sur la facture finale.

**Étape 1 : le CRM.** Le premier contact est une **piste**. Une fois l'intérêt confirmé par le commercial, elle devient un **prospect** (piste qualifiée). Elle passe par les étapes du pipeline : Nouveau, Qualifié, Proposition.

**Étape 2 : le devis.** La proposition commerciale est acceptée, donc le commercial établit un **devis** de 10 × 1 200 = **12 000 DT** et l'envoie par e-mail au client.

**Étape 3 : le bon de commande.** Le client accepte. Le devis est **confirmé** et devient un **bon de commande**. Cela permet la livraison.

**Étape 4 : l'acompte.** À partir du devis confirmé, le commercial facture un **acompte** de 30 % : 12 000 × 0,30 = **3 600 DT**.

**Étape 5 : livraison, facture, paiement.** Les machines sont livrées. La facture finale indique 12 000 − 3 600 = **8 400 DT** restant à payer. Elle est validée et comptabilisée après la livraison et le paiement.

**Étape 6 : l'écriture comptable.** Le paiement produit l'**écriture comptable**, et l'opportunité est marquée gagnée.

Chaque étape lit et écrit dans la **même base de données**. Le client saisi dans le CRM est le client de la facture. Personne ne le saisit deux fois.

**Réponse :** opportunité, devis (12 000 DT), bon de commande, acompte (3 600 DT), livraison, facture finale (8 400 DT), paiement, écriture comptable.

### Erreurs fréquentes

- **Définir un ERP comme « beaucoup de modules ».** L'essentiel est la **base de données unique** partagée par les modules.
- **Oublier le moteur de workflow.** C'est le deuxième principe : une donnée enregistrée est propagée automatiquement aux autres modules.
- **Confondre les trois tiers et les trois composants d'Odoo.** Les tiers sont présentation, applications, base de données. Les composants d'Odoo sont odoo-server, odoo-client et odoo-web.
- **Donner la mauvaise base de données pour Odoo.** odoo-server stocke ses données dans PostgreSQL.
- **Dire qu'open source veut dire gratuit.** Il n'y a pas de licence, mais la maintenance et le support coûtent quand même.
- **Inverser devis et bon de commande.** Le devis vient d'abord. Une fois confirmé, il devient le bon de commande.
- **Mettre la réception dans le flux de vente.** La réception appartient aux achats. Les ventes ont une livraison.

### En une phrase

Un ERP, ce sont des modules compatibles sur une base unique avec un moteur de workflow, et Odoo est un ERP open source construit sur PostgreSQL.

## Learn (beginner)

### Ce que tu sauras faire

- Définir un ERP et donner ses deux principes fondateurs.
- Expliquer pourquoi une base de données unique compte.
- Distinguer les trois tiers des trois composants d'Odoo.
- Donner des exemples d'ERP propriétaires et open source.
- Écrire dans l'ordre les flux de vente et d'achat d'Odoo.

### Étape 1 : une seule base pour toute l'entreprise

Imagine une école où le secrétariat, la comptabilité et la bibliothèque gardent chacun leur liste d'étudiants. Un étudiant change d'adresse et une seule liste est mise à jour. Les listes ne disent plus la même chose.

Un **ERP** (Enterprise Resource Planning, **PGI** en français) règle ce problème. C'est **un groupe de modules fonctionnels reliés à une base de données unique**. Ventes, stock, comptabilité et paie lisent et écrivent les mêmes données. C'est la **colonne vertébrale** de l'entreprise.

<details><summary>Essaie : que signifie PGI ?</summary>

Progiciel de Gestion Intégré.

</details>

### Étape 2 : les deux principes

1. Des **modules indépendants mais parfaitement compatibles** sur **une base de données unique et partagée**.
2. Un **moteur de workflow** : quand une donnée est enregistrée, elle est envoyée automatiquement aux modules qui en ont besoin, selon des règles fixées.

Exemple : une vente confirmée prévient le module de stock de préparer une livraison, sans que personne ne la ressaisisse.

<details><summary>Essaie : quelle partie d'un ERP diffuse une nouvelle donnée aux autres modules ?</summary>

Le moteur de workflow.

</details>

### Étape 3 : ce qu'on y gagne

Les données sont saisies **une seule fois** et partagées partout en **temps réel**. Tout le monde voit la même version. De là viennent les avantages :

- **intégrité et unicité** : pas de données en double ;
- **cohérence** : tout le monde utilise la même information ;
- **meilleure coordination** entre services ;
- **coûts réduits** : un seul système à maintenir et à apprendre ;
- **maîtrise des stocks** et **suivi financier** ;
- **sécurité** : règles centralisées, chaque transaction traçable.

<details><summary>Essaie : nomme l'avantage qui veut dire « pas d'information en double ».</summary>

L'intégrité et l'unicité du système d'information.

</details>

### Étape 4 : trois tiers

Un ERP est client-serveur sur trois niveaux :

- **Présentation** : les écrans que voit l'utilisateur.
- **Applications** : les traitements.
- **Base de données** : les données stockées.

<details><summary>Essaie : quel tier dépend du système d'exploitation de l'utilisateur ?</summary>

La présentation, l'interface utilisateur.

</details>

### Étape 5 : propriétaire ou open source

| Type | Coût | Exemples |
| --- | --- | --- |
| **Propriétaire** | Acheter une licence | SAP, Oracle, Sage, Microsoft Dynamics NAV |
| **Open source** | Pas de licence, mais payer la maintenance et le support | Odoo, Compiere, Openbravo, ERP5 |

<details><summary>Essaie : Sage est-il propriétaire ou open source ?</summary>

Propriétaire.

</details>

### Étape 6 : découvrir Odoo

**Odoo** a été fondé en **2005** en **Belgique** par **Fabien Pinckaers**. Ses anciens noms sont **Tiny ERP** et **OpenERP**. Il est open source et s'utilise par une **interface web**.

Ses trois composants :

- **odoo-server** : le serveur, qui stocke les données dans **PostgreSQL** ;
- **odoo-client** : le client sur la machine de l'utilisateur ;
- **odoo-web** : le serveur web, pour l'utiliser depuis un navigateur.

Un **module** est un dossier avec du code **Python** (objets métier, ORM, workflows, rapports) et des fichiers **XML** (vues, menus, actions, données).

<details><summary>Essaie : quelle base de données Odoo utilise-t-il ?</summary>

PostgreSQL.

</details>

### Étape 7 : utiliser Odoo

- **Installer une application** : menu principal, Applications, choisir l'application, Installer, Confirmer.
- **Importer** : dans l'application, Favoris, Importer des enregistrements. **Exporter** : vue liste, sélectionner, Tout exporter.
- **Ajouter un contact** : Créer, choisir Individu ou Société, remplir, Enregistrer.

Le **CRM** garde chaque échange avec les clients. Une **piste** devient un **prospect** (piste qualifiée), puis passe par les étapes du **pipeline** jusqu'à être gagnée.

<details><summary>Essaie : comment appelle-t-on une piste qualifiée ?</summary>

Un prospect.

</details>

### Étape 8 : les flux de vente et d'achat

**Ventes :** opportunité CRM → devis → bon de commande → livraison → facture → paiement → écriture comptable.

**Achats**, en miroir : demande de prix → bon de commande fournisseur → réception → facture → paiement → écriture comptable.

Un **acompte** peut être facturé à partir du devis confirmé, en pourcentage ou en montant fixe, avant la facture finale.

<details><summary>Essaie : qu'est-ce qui vient juste après un devis confirmé dans le flux de vente ?</summary>

Le bon de commande, qui permet la livraison.

</details>

### Méthode pour l'examen : « définir un ERP et ses principes »

1. Définition : des modules fonctionnels reliés à une base de données unique, la colonne vertébrale de l'entreprise. Donne le nom PGI.
2. Principe 1 : des modules compatibles sur une base unique et partagée.
3. Principe 2 : un moteur de workflow qui propage les données.
4. Ajoute le résultat : saisie unique, partage en temps réel, pas de redondance.

### Méthode pour l'examen : « écrire le flux »

1. Ventes ou achats ? Les ventes ont une livraison, les achats une réception.
2. Pars du premier document : opportunité (ventes) ou demande de prix (achats).
3. Écris la chaîne avec des flèches, et termine par le paiement et l'écriture comptable.
4. S'il y a un acompte, calcule-le à partir du total du devis confirmé.

### Exercice type examen, résolu lentement

**Exercice.** Une petite entreprise gère les ventes dans un programme, le stock dans un tableur et la comptabilité dans un autre programme. Elle prévoit de passer à Odoo.

1. Donne deux problèmes de la situation actuelle et comment un ERP les règle.
2. Définis un ERP et donne ses deux principes.
3. Odoo est-il propriétaire ou open source ? Que doit encore prévoir l'entreprise dans son budget ?
4. Nomme les trois composants d'Odoo et sa base de données.
5. L'entreprise achète 200 cartons à un fournisseur. Écris le flux d'achat dans Odoo.

**Solution.**

1. **Problèmes.** Le même produit est saisi à trois endroits, ce qui fait perdre du temps et cause des erreurs de saisie. Les trois copies finissent par différer, donc les chiffres ne peuvent pas être analysés. Avec un ERP, chaque donnée est saisie une fois dans une base unique et partagée en temps réel.

2. **Définition.** Un ERP (PGI) est un groupe de modules fonctionnels reliés à une base de données unique. Principe 1 : des modules indépendants mais compatibles sur une base unique et partagée. Principe 2 : un moteur de workflow propage chaque donnée enregistrée aux modules qui en ont besoin.

3. **Type.** Odoo est open source, donc il n'y a pas de licence à acheter. L'entreprise doit quand même prévoir la maintenance et le support technique.

4. **Composants.** odoo-server, odoo-client et odoo-web. Les données sont stockées dans PostgreSQL.

5. **Flux d'achat.** Demande de prix → bon de commande fournisseur → réception des 200 cartons → facture → paiement → écriture comptable.

**Réponse :** la double saisie et les données incohérentes sont réglées par une base unique. Odoo est open source mais demande un budget de support, et l'achat va de la demande de prix à l'écriture comptable.

### À retenir

- ERP = PGI = modules fonctionnels sur une base de données unique.
- Deux principes : des modules compatibles sur une base partagée, et un moteur de workflow.
- Trois tiers : présentation, applications, base de données.
- Odoo : 2005, Belgique, Fabien Pinckaers, open source. odoo-server, odoo-client, odoo-web, PostgreSQL.
- Ventes : opportunité, devis, commande, livraison, facture, paiement, écriture. Achats : demande de prix, commande, réception, facture, paiement, écriture.

## Key points

- ERP = PGI = modules fonctionnels sur une base de données unique. La colonne vertébrale de l'entreprise.
- Deux principes : des modules compatibles sur une base partagée, et un moteur de workflow qui propage les données.
- Trois tiers : présentation, applications, base de données.
- Saisir une fois, partager partout, en temps réel.
- Propriétaire (SAP, Oracle : licence) ou open source (Odoo : pas de licence, support payant).
- Odoo : 2005, Belgique, Fabien Pinckaers. odoo-server avec PostgreSQL, odoo-client, odoo-web.
- Ventes : opportunité, devis, commande, livraison, facture, paiement, écriture comptable.

## Cards

Q: Que signifie ERP, et son nom français ?
A: Enterprise Resource Planning. En français : PGI, Progiciel de Gestion Intégré.

Q: Définition d'un ERP dans le cours ?
A: Un groupe de modules fonctionnels reliés à une base de données unique.

Q: Les deux principes fondamentaux d'un ERP ?
A: Des modules indépendants mais compatibles sur une base partagée, et un moteur de workflow qui propage les données enregistrées aux modules qui en ont besoin.

Q: Les trois tiers de l'architecture d'un ERP ?
A: Présentation, applications, base de données.

Q: Quels problèmes les ERP ont-ils résolus ?
A: La saisie répétée des mêmes données, les erreurs de saisie et les données incohérentes entre programmes non reliés.

Q: ERP propriétaire ou open source ?
A: Le propriétaire demande une licence payante (SAP, Oracle). L'open source n'a pas de coût de licence, mais la maintenance et le support se paient (Odoo).

Q: Qui a fondé Odoo, quand et où ?
A: Fabien Pinckaers, en 2005, en Belgique. Il s'appelait Tiny ERP, puis OpenERP.

Q: Les trois composants techniques d'Odoo ?
A: odoo-server (données dans PostgreSQL), odoo-client, odoo-web.

Q: Que contient un module Odoo ?
A: Du code Python et des fichiers XML qui définissent les structures de données, formulaires, rapports, menus, procédures et tableaux de bord.

Q: Que gère le module CRM ?
A: Toutes les interactions avec les pistes, les prospects qualifiés et les clients existants, avec un pipeline d'opportunités.

Q: Ordre du flux de vente Odoo ?
A: Opportunité, devis, bon de commande, livraison, facture, paiement, écriture comptable.

Q: Qu'est-ce qu'une facture d'acompte ?
A: Une facture pour une partie du montant (pourcentage ou montant fixe) établie à partir d'un devis confirmé, avant la facture finale.

## Quiz

### Quelle base de données odoo-server utilise-t-il ?
- [ ] MySQL
- [x] PostgreSQL
- [ ] Oracle

### Qu'est-ce qui propage une donnée enregistrée vers les autres modules ?
- [x] Le moteur de workflow
- [ ] Le tiers présentation
- [ ] La licence
> C'est le deuxième principe fondamental.

### Quel ERP est open source ?
- [ ] SAP
- [ ] Microsoft Dynamics NAV
- [x] Odoo

### Dans le flux de vente, qu'est-ce qui vient juste après la confirmation du devis ?
- [ ] Le paiement
- [x] Le bon de commande
- [ ] L'écriture comptable

## Practice

1. Une entreprise utilise des programmes séparés pour les ventes, le stock et la comptabilité. Explique trois problèmes et comment un ERP les résout.
   <details><summary>Solution</summary>

   Les mêmes données clients et produits sont saisies plusieurs fois, ce qui fait perdre du temps. Les erreurs de saisie rendent les données différentes d'un programme à l'autre. L'information de programmes non reliés est incohérente, donc l'analyse échoue. Un ERP garde une seule base : les données sont saisies une fois, diffusées automatiquement par le moteur de workflow, et tout le monde voit la même version en temps réel.

   </details>
