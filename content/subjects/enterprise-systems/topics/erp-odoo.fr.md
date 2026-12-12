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

```mermaid
flowchart LR
  B[Navigateur web] -- HTTP/HTTPS --> W[odoo-web]
  G[odoo-client] -- XML-RPC --> S[odoo-server<br/>ORM]
  W --> S
  S --> D[(PostgreSQL)]
```
<p class="caption">Les clients parlent au serveur, qui stocke tout dans PostgreSQL via un ORM.</p>

Un **module** est un dossier à structure prédéfinie. Il contient du **code Python** (objets métier, l'ORM, workflows, assistants, rapports) et des **fichiers XML** (vues, menus, actions, données, démo). Les vues peuvent être formulaire, arbre (liste), graphe, calendrier, Gantt ou diagramme.

### Utiliser Odoo

- Créer un compte sur odoo.com, puis créer une base de données et ouvrir les applications.
- **Installer une application** : menu principal, Applications, choisir l'application, Installer, puis Confirmer.
- **Importer** : dans l'application, Favoris, puis Importer des enregistrements. **Exporter** : vue liste, sélectionner, Tout exporter.
- **Contacts** : Créer, choisir Individu ou Société, remplir, Enregistrer.

Le **CRM** (Customer Relationship Management, GRC en français) centralise toutes les interactions avec les clients : les **pistes**, les **prospects** (pistes qualifiées) et les clients existants. Son **pipeline** fait passer chaque opportunité par des étapes (Nouveau, Qualifié, Proposition…) jusqu'à ce qu'elle soit gagnée.

### Les flux de vente et d'achat

```mermaid
flowchart LR
  A[CRM<br/>opportunité] --> B[Devis] --> C[Bon de commande] --> D[Bon de livraison] --> E[Facture] --> F[Paiement] --> G[Écriture comptable]
```
<p class="caption">Ventes : de l'opportunité CRM à l'écriture comptable.</p>

- Un **devis** est établi quand une proposition commerciale est acceptée. Il est envoyé par e-mail au client, puis confirmé en bon de commande, ce qui permet la livraison.
- La **facture** est créée une fois le devis confirmé. Elle est validée et comptabilisée après la livraison et le paiement. L'opportunité est alors payée et gagnée.
- Un **acompte** peut être facturé avant la facture finale, en pourcentage ou en montant fixe, à partir du devis confirmé.

Les achats suivent le chemin miroir : demande de prix → bon de commande fournisseur → réception → facture → paiement → écriture comptable.

<details><summary>Vérifie-toi</summary>

Pourquoi la base de données unique compte-t-elle plus que le nombre de modules ?

Parce que c'est elle qui permet de saisir les données une seule fois et de les partager partout en temps réel, sans redondance ni incohérence.

</details>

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
