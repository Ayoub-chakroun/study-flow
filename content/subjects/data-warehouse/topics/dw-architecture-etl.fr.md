---
id: dw-architecture-etl
title: Architecture d'un entrepôt de données et ETL
lang: fr
---

## Learn

### Des données à la décision

- **Donnée :** des faits ou des mesures bruts. « Samsung a atteint 10 000 ventes », seul, dit peu de chose.
- **Information :** des données organisées pour avoir un sens. « 10 000 ventes en Tunisie, 20 000 au Japon, 7 000 en Italie » permet de comparer.
- **Connaissance :** le résultat de l'analyse de l'information. « Samsung doit changer sa stratégie marketing en Italie. »
- **Décision :** un choix ou une action pris après avoir examiné cette connaissance.

### Pourquoi les données opérationnelles ne suffisent pas

Les données opérationnelles (paie, RH, commandes) sont **réparties, hétérogènes, détaillées, peu adaptées à l'analyse** et **volatiles** (pas d'historique systématique). Les lourdes requêtes d'analyse peuvent bloquer le système transactionnel.

Les deux activités (OLTP et OLAP) ne peuvent donc pas partager le même système : leurs objectifs de performance sont opposés, et les données historiques sont réparties entre données courantes et archivées.

| OLTP | Entrepôt de données |
| --- | --- |
| Orienté transaction | Orienté analyse |
| Orienté application | Orienté sujet |
| Données courantes | Données historisées |
| Données détaillées | Données agrégées |
| Données changeantes | Données statiques |
| Beaucoup d'utilisateurs, opérationnels | Peu d'utilisateurs, décideurs |
| Temps d'exécution court | Temps d'exécution long |

La solution est un **système d'information décisionnel** construit autour d'un **entrepôt de données**.

### Définitions

- **Inmon (1992) :** une collection de données orientées sujet, consolidées dans une base unique, non volatiles et historisées, organisées pour l'aide à la décision.
- **Stanford (1995) :** un dispositif de stockage d'informations intégrées provenant de sources réparties, autonomes et hétérogènes.

### Les quatre propriétés, avec des exemples

1. **Orientées sujet :** organisées par sujets (client, produit), pas par applications fonctionnelles (gestion de stock, facturation).
2. **Intégrées :** un seul référentiel pour tout. Le sexe codé h/f, 1/0 ou masculin/féminin devient un seul code. Les devises GBP, CHF, USD, EUR deviennent une seule devise.
3. **Non volatiles :** les données sont chargées et ne sont ni modifiées ni supprimées, ce qui assure la traçabilité des informations et des décisions. Les bases de production ajoutent, suppriment et modifient. L'entrepôt ne fait que charger et lire.
4. **Historisées (datées) :** les données persistent et ont un repère temporel. Exemple : un client qui habitait Alger en mai 2017 et Tipaza en juillet 2018 apparaît avec ses deux adresses, chacune sur la bonne période.

### Les data marts

Un **data mart** (magasin de données) est un sous-ensemble de l'entrepôt pour un secteur ou une fonction (marketing, RH). Il contient moins de données, donc il est plus facile à comprendre et plus rapide, et il sert des utilisateurs plus ciblés.

### Architecture générale

Les données circulent à travers trois zones :

1. **Zone de préparation** (staging area) : stockage temporaire des données extraites, où ont lieu le nettoyage et la standardisation. Elle est souvent vidée après le chargement.
2. **Zone de stockage :** l'entrepôt et ses data marts, stockage permanent des données nettoyées.
3. **Zone de présentation :** l'accès aux données par des requêtes, des rapports, de la visualisation, de la fouille de données.

Flux entrant : extraire, transformer, charger. Flux sortant : mettre les données à disposition des utilisateurs finaux. Les métadonnées (un référentiel) stockent les règles.

### Le processus ETL

Le principe est de rassembler des sources hétérogènes et de les rendre homogènes. Un système ETL trouve et extrait les données de sources hétérogènes, les nettoie et les standardise selon des règles métier, et les charge dans l'entrepôt et les data marts. Quatre étapes :

1. **Sélection des sources.** Quelles données de production sont utiles ? Garde-t-on l'adresse complète ou sépare-t-on le code postal ? Les sources sont hétérogènes (SGBD différents), diffuses et complexes. La **granularité** dépend du niveau de détail voulu. Niveaux : données détaillées, données agrégées, espaces d'analyse (cubes, data marts), présentation (tableaux, graphiques, tableaux de bord).
2. **Extraction.** Avec un outil de chargement qui fonctionne nativement avec le SGBD source, ou avec des programmes extracteurs sur mesure (risque d'extraction fausse ou incomplète). Elle doit suivre les règles du référentiel, ne doit **pas perturber la production**, doit gérer les **données cycliques**, et chaque enregistrement extrait reçoit un **horodatage** pour pouvoir être suivi.
3. **Transformation.** Rendre les données cibles cohérentes. Exemples : male, female, 1, 0, masculin deviennent tous m ou f. Les prix en $, EUR, GBP sont convertis en une seule devise (le DZD dans la diapositive). Aussi le **nettoyage des données** : pour les valeurs manquantes, ignorer le tuple ou le remplacer par une valeur fixe ou la moyenne. Pour les valeurs fausses ou incohérentes, les détecter par analyse du voisinage (distance à la moyenne, regroupement) et les remplacer.
4. **Chargement.** Charger les données nettoyées. Cela peut être long, donc il faut une politique de rafraîchissement. C'est la phase la plus mécanique et la moins complexe.

Les **métadonnées** (le dictionnaire de données) décrivent les données, comment elles sont produites, stockées, accédées et présentées.

### Types d'outils ETL

- **À moteur :** les transformations s'exécutent sur un serveur ETL avec un moteur de transformation et un référentiel.
- **Intégrés à la base :** les transformations sont dans la base de données.
- **Générateurs de code :** on conçoit les transformations et le code est généré, déployable indépendamment.

Les suites ETL rendent le développement simple, rapide et moins cher, gèrent les métadonnées, ont beaucoup de connecteurs et offrent de bonnes performances. Un ETL fait maison donne une souplesse totale et permet des tests unitaires automatiques, mais coûte du temps de programmeurs, alors qu'un outil acheté est limité par son éditeur.

### Administration et rôles

Le rafraîchissement utilise la **réplication**, qui peut être synchrone ou asynchrone. Rôles :

- Responsable ETL : équipe et normes.
- Architecte ETL : architecture et correspondance logique.
- Développeur ETL, et analyste système (besoins métier).
- Spécialiste de la qualité des données.
- DBA : installer, maintenir, et transformer le modèle logique en modèle physique.

### Exploitation et serveurs OLAP

Outils : OLAP, fouille de données, requêtes et visualisation. Une architecture trois tiers : le serveur de l'entrepôt (souvent relationnel), un **serveur OLAP** de type **ROLAP**, **MOLAP** ou **HOLAP**, et les clients (outils de requête, de reporting, d'analyse).

### Cycle de vie

Analyse, conception, construction, déploiement. La conception a trois niveaux : **conceptuel** (schéma, métadonnées), **logique** (adapté à ROLAP, MOLAP, ...) et **physique** (index, vues matérialisées, fragmentation).

## Learn (beginner)

### La boutique et les archives, encore

La caisse enregistre les ventes au moment où elles ont lieu, rapidement. Si le patron pose de grandes questions à la caisse, elle ralentit et les clients attendent. Alors le patron copie tout chaque nuit dans de grandes archives propres. C'est l'entrepôt. La copie de chaque nuit, c'est l'ETL.

### La cuisine de l'ETL

- **Extraire :** récolter les légumes de différentes fermes.
- **Transformer :** les laver, les éplucher et les couper de la même façon. Jeter les pourris.
- **Charger :** les ranger sur l'étagère du garde-manger.

La zone de préparation, c'est la table de la cuisine où tu coupes, et tu la nettoies après.

### Les quatre mots

Orienté sujet : des étagères par thème. Intégré : une seule langue. Non volatil : on ne jette rien. Historisé : chaque article porte une date.

### Vérifie-toi

Pourquoi OLTP et OLAP ne peuvent-ils pas partager un seul système ?

<details><summary>Réponse</summary>

Leurs objectifs de performance sont opposés : les lourdes requêtes d'analyse dégradent les transactions, et les données historiques sont réparties entre courantes et archivées.

</details>

### En une phrase

Un entrepôt de données est une copie propre, intégrée et historique des données de l'entreprise. L'ETL l'alimente et il est organisé par sujet, pour que les décideurs puissent l'analyser sans ralentir les opérations quotidiennes.

## Key points

- Donnée, information, connaissance, décision.
- OLTP et OLAP ne peuvent pas partager un seul système.
- Entrepôt : orienté sujet, intégré, non volatil, historisé.
- Zones : préparation, stockage (entrepôt et data marts), présentation.
- ETL : sélection, extraction, transformation (avec nettoyage), chargement.
- Serveurs OLAP : ROLAP, MOLAP, HOLAP.
- Cycle de vie : analyse, conception (conceptuelle, logique, physique), construction, déploiement.

## Cards

Q: Donnée, information, connaissance ?
A: La donnée est un fait brut, l'information est une donnée organisée qui a un sens, et la connaissance vient de l'analyse de l'information pour aider à décider.

Q: Pourquoi OLTP et OLAP ne peuvent-ils pas partager un seul système ?
A: Leurs objectifs de performance sont opposés : les lourdes requêtes d'analyse dégradent les transactions, et les données historiques sont réparties entre courantes et archivées.

Q: Quelles sont les quatre propriétés d'un entrepôt de données (Inmon) ?
A: Orienté sujet, intégré, non volatil et historisé.

Q: Que veut dire intégré, avec un exemple ?
A: Les données de sources différentes reçoivent un seul référentiel, par exemple h/f, 1/0 et male/female deviennent tous m ou f.

Q: Qu'est-ce qu'un data mart ?
A: Un sous-ensemble de l'entrepôt pour un secteur ou une fonction, avec moins de données et un usage plus rapide et plus ciblé.

Q: Cite les trois zones de l'architecture.
A: La zone de préparation, la zone de stockage (entrepôt et data marts) et la zone de présentation.

Q: Que se passe-t-il dans la zone de préparation ?
A: Le stockage temporaire des données extraites, où se font le nettoyage et la standardisation avant le chargement.

Q: Quelles sont les quatre étapes de l'alimentation ETL ?
A: La sélection des sources, l'extraction, la transformation et le chargement.

Q: Comment traite-t-on les valeurs manquantes lors du nettoyage ?
A: On ignore le tuple, ou on le remplace par une valeur fixe ou la moyenne.

Q: Pourquoi horodater les données extraites ?
A: Pour pouvoir les suivre.

Q: Quelle phase de l'ETL est la plus mécanique ?
A: Le chargement.

Q: Cite les trois catégories d'outils ETL.
A: À moteur, intégrés à la base et générateurs de code.

Q: Que sont ROLAP, MOLAP et HOLAP ?
A: Des types de serveurs OLAP : relationnel, multidimensionnel et hybride.

Q: Cite les trois niveaux de conception.
A: Conceptuel, logique et physique.

Q: À quoi sert la réplication ?
A: À rafraîchir l'entrepôt en propageant les mises à jour des sources, de façon synchrone ou asynchrone.

## Quiz

### Quelle zone garde temporairement les données pour le nettoyage ?
- [x] La zone de préparation
- [ ] La zone de présentation
- [ ] Le data mart
> Les données sont souvent détruites après le chargement.

### Non volatil veut dire...
- [ ] Les données sont supprimées chaque nuit
- [x] Les données ne sont ni modifiées ni supprimées après le chargement
- [ ] Les données sont chiffrées
> Cela assure la traçabilité.

### Quelle étape de l'ETL convertit toutes les devises en une seule ?
- [ ] L'extraction
- [x] La transformation
- [ ] Le chargement
> La standardisation fait partie de la transformation.

## Practice

1. Remets dans l'ordre : chargement, extraction, sélection des sources, transformation. Laquelle est la plus mécanique ?
   <details><summary>Solution</summary>

   Sélection des sources, extraction, transformation, chargement. Le chargement est la phase la plus mécanique et la moins complexe.

   </details>

2. Des applications codent le sexe en « male/female », « 1/0 » et « Masculin/féminin ». Quelle étape de l'ETL corrige cela et quelle est la cible ?
   <details><summary>Solution</summary>

   La transformation (standardisation avec un référentiel de règles). La cible est un seul code, par exemple m et f.

   </details>
