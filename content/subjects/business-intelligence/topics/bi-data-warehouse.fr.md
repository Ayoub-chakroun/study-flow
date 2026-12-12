---
id: bi-data-warehouse
title: BI, entrepôts de données, ETL et schéma en étoile
lang: fr
---

## Learn

### Ce qu'est la BI

L'**informatique décisionnelle** (Business Intelligence, BI) est l'ensemble des méthodes et des outils qui collectent, intègrent, analysent et présentent les données pour aider à mieux décider. Elle remplace l'intuition par des données fiables et consolidées.

Objectifs : des décisions plus rapides et meilleures, une vision cohérente de l'activité, la détection des tendances, des anomalies et des opportunités, de meilleures performances, un accès facile à l'information pour les décideurs. Domaines typiques : finance, marketing, santé, industrie, éducation.

Un système de BI a ces composants :

1. les sources de données (bases opérationnelles, fichiers, ERP, CRM, API, capteurs) ;
2. le processus **ETL** ;
3. l'**entrepôt de données** (et les magasins de données, data marts) ;
4. les outils d'analyse (OLAP, reporting, fouille de données) ;
5. les tableaux de bord.

### OLTP ou OLAP

| Critère | OLTP | OLAP |
| --- | --- | --- |
| But | Opérations quotidiennes | Analyse décisionnelle |
| Données | Actuelles | Historiques |
| Requêtes | Beaucoup de requêtes simples | Moins de requêtes complexes |
| Opérations | Insertion, mise à jour, suppression | Agrégation et lecture |
| Structure | Normalisée | Multidimensionnelle |
| Temps de réponse | Très court | Variable |

Une chaîne typique : sources OLTP, puis un entrepôt opérationnel (ODS), puis l'entrepôt de données, puis les data marts, puis OLAP et les tableaux de bord.

### L'entrepôt de données (Inmon)

« Une collection de données **orientées sujet**, **intégrées**, **non volatiles** et **historisées**, destinée à l'aide à la décision. »

- **Orientées sujet :** organisées autour de thèmes comme les ventes ou les clients, pas autour des applications.
- **Intégrées :** de nombreuses sources unifiées selon des conventions communes.
- **Non volatiles :** les données sont chargées, pas modifiées ni supprimées.
- **Historisées :** gardées sur une longue période, pour pouvoir comparer les années. C'est ce que veut dire « historisation » à l'examen.

Un **data mart** (magasin de données) est un sous-ensemble de l'entrepôt pour un service ou un sujet.

### ETL

- **Extraire (Extract) :** lire les données brutes des sources sans perturber les opérations.
- **Transformer (Transform) :** les nettoyer, standardiser, enrichir, restructurer et agréger pour l'analyse.
- **Charger (Load) :** les insérer dans l'entrepôt (de façon périodique, incrémentale ou quasi temps réel).

### Tables de faits et de dimensions

- Une **table de faits** est au centre. Elle contient des **mesures** numériques (montant, quantité, durée), des **clés étrangères** vers les dimensions, et a une **granularité** précise (niveau de détail, par exemple une ligne par ligne de vente).
- Les **tables de dimensions** donnent le contexte. Elles répondent à qui, quoi, où, quand. Elles contiennent des attributs descriptifs et des **hiérarchies** (jour, mois, trimestre, année).
- La **dimension temps** existe dans presque tous les entrepôts.

### Schémas

| Schéma | Faits | Dimensions | Remarques |
| --- | --- | --- | --- |
| Étoile | 1 table de faits | Reliées directement, dénormalisées | Simple, requêtes rapides, le plus utilisé |
| Flocon | 1 table de faits | Normalisées en sous-tables | Moins de redondance, plus de jointures |
| Constellation | Plusieurs tables de faits | Dimensions partagées | Plusieurs processus métier, complexe |

```sql
CREATE TABLE Dim_Temps (id_temps INT PRIMARY KEY, jour INT, mois INT, annee INT);
CREATE TABLE Fait_Ventes (
    id_temps INT, id_produit INT, montant DECIMAL, quantite INT,
    FOREIGN KEY (id_temps) REFERENCES Dim_Temps(id_temps)
);

SELECT p.nom, t.annee, SUM(f.montant) AS ca
FROM Fait_Ventes f
JOIN Dim_Produit p ON f.id_produit = p.id_produit
JOIN Dim_Temps t   ON f.id_temps = t.id_temps
GROUP BY p.nom, t.annee;
```

### Les opérations OLAP

Les données sont vues comme un **cube** : chaque axe est une dimension, chaque cellule une mesure.

- **Roll-up (forage vers le haut) :** agréger à un niveau supérieur (du mois à l'année).
- **Drill-down (forage vers le bas) :** aller vers plus de détail (de l'année au mois).
- **Slice (tranche) :** fixer une dimension à une valeur (seulement 2024).
- **Dice (dé) :** sélectionner un sous-cube sur plusieurs dimensions (2024 et 2025, produits A et B).

Un **KPI** (indicateur clé de performance) est un chiffre qui mesure la performance par rapport à un objectif, affiché sur un tableau de bord.

### Outils

Open source : Pentaho (analyse et visualisation), Talend (ETL), PostgreSQL (entrepôt), Apache Hive (big data), pygramETL (ETL en Python). Propriétaires : SQL Server avec Analysis Services, Oracle, SAP BW, IBM Cognos.

## Learn (beginner)

### La boutique et les archives

Une boutique a une caisse qui enregistre rapidement chaque vente : c'est l'OLTP. Une fois par an, le patron demande « quels produits se vendent le mieux en hiver ? ». Interroger la caisse est lent, et elle ne connaît qu'aujourd'hui. Alors le patron copie les ventes dans de grandes archives bien rangées, avec les dates et le détail des produits. Ces archives sont l'**entrepôt de données**.

### La copie, c'est l'ETL

- **Extraire :** prendre les tickets de la caisse.
- **Transformer :** corriger les fautes de frappe, utiliser le même format de date, supprimer les doublons.
- **Charger :** les ranger dans les archives.

### L'étoile

Mets les chiffres (prix, quantité) sur une feuille centrale, la **table de faits**. Autour, comme les branches d'une étoile, mets les feuilles qui les décrivent : quel produit, quel jour, quel client, quel magasin. Ce sont les **dimensions**. Une question devient alors « additionner les prix par produit et par année ».

### Le cube

Imagine un cube de glace avec le produit sur une face, le mois sur une autre, le magasin sur la troisième. Chaque petit carré contient un total. Le roll-up regroupe les mois en années. Le drill-down découpe les années en mois. Le slice coupe une couche. Le dice découpe un bloc plus petit.

### Vérifie-toi

Qu'est-ce qu'une dimension ?

<details><summary>Réponse</summary>

Un contexte descriptif des faits (temps, produit, client, lieu), avec des attributs et des hiérarchies.

</details>

### En une phrase

La BI copie des données historiques propres depuis les systèmes opérationnels vers un entrepôt organisé en faits et dimensions, pour que les décideurs puissent poser de grandes questions rapidement.

## Key points

- BI : collecter, intégrer, analyser, présenter les données pour aider à décider.
- OLTP : transactions quotidiennes, données actuelles, normalisé. OLAP : analyse, historique, multidimensionnel.
- Entrepôt : orienté sujet, intégré, non volatil, historisé.
- ETL : extraire, transformer, charger.
- Table de faits : mesures plus clés étrangères plus granularité. Dimensions : contexte descriptif et hiérarchies.
- Étoile : une table de faits, dimensions directes. Flocon : dimensions normalisées. Constellation : plusieurs tables de faits.
- OLAP : roll-up, drill-down, slice, dice.

## Cards

Q: Que contient une table de faits ?
A: Des mesures numériques, des clés étrangères vers les dimensions, à une granularité définie.

Q: Qu'est-ce qu'une dimension ?
A: Un contexte descriptif des faits (temps, produit, client, lieu), avec des attributs et des hiérarchies.

Q: Que veut dire qu'un entrepôt est historisé ?
A: Les anciennes versions des données sont gardées, donc on peut analyser les changements dans le temps.

Q: Que veut dire non volatil pour un entrepôt ?
A: Les données ne sont ni modifiées ni supprimées après le chargement.

Q: Quelle est la principale différence entre OLTP et OLAP ?
A: L'OLTP gère les transactions opérationnelles. L'OLAP fait de l'analyse orientée décision.

Q: Que fait l'étape Transformer de l'ETL ?
A: Elle nettoie, standardise, enrichit et restructure les données pour l'analyse.

Q: Étoile ou flocon ?
A: Dans une étoile, les dimensions sont dénormalisées et reliées directement à la table de faits. Dans un flocon, les dimensions sont normalisées en plusieurs tables.

Q: Qu'est-ce qu'un schéma en constellation ?
A: Plusieurs tables de faits qui partagent des dimensions communes.

Q: Roll-up ou drill-down ?
A: Le roll-up passe à un niveau d'agrégation supérieur. Le drill-down va vers plus de détail.

Q: Slice ou dice ?
A: Le slice fixe une dimension à une valeur. Le dice sélectionne un sous-cube sur plusieurs dimensions.

Q: Qu'est-ce qu'un KPI ?
A: Un indicateur clé de performance qui mesure la performance par rapport à un objectif.

Q: Qu'est-ce qu'un data mart ?
A: Un sous-ensemble de l'entrepôt dédié à un domaine ou à un service.

## Quiz

### Dans un entrepôt de données, une table de faits contient...
- [x] Des mesures numériques
- [ ] Seulement des descriptions
- [ ] Des fichiers Excel
> Les descriptions sont dans les tables de dimensions.

### Quelle étape de l'ETL nettoie et structure les données ?
- [ ] Extraire
- [x] Transformer
- [ ] Charger
> Transformer.

### Le schéma en étoile sert à...
- [x] Structurer un entrepôt de données
- [ ] Protéger une base de données
- [ ] Trier des lignes
> C'est un modèle pour les entrepôts.

### Passer des mois aux années dans un cube, c'est...
- [x] Un roll-up
- [ ] Un drill-down
- [ ] Un slice
> On agrège à un niveau supérieur.

### Quel système est optimisé pour les transactions quotidiennes ?
- [x] OLTP
- [ ] OLAP
- [ ] Un data mart
> L'OLAP sert l'analyse.

## Practice

1. Une société de livraison veut analyser ses livraisons. Propose un schéma en étoile avec au moins 3 dimensions et 2 mesures.
   <details><summary>Solution</summary>

   Table de faits Fait_Livraison avec des clés étrangères vers les dimensions et les mesures **nb_colis** (nombre de colis), **duree_minutes** (durée de livraison), **cout_livraison** (coût) et **retard_minutes** (retard). Dimensions : Dim_Temps (jour, mois, trimestre, année), Dim_Client (nom, ville, segment), Dim_Livreur (nom, véhicule, dépôt), Dim_Zone (ville, région), Dim_Produit (type, classe de poids). Granularité : une ligne par colis livré. Requêtes typiques : retard total par région et par mois, coût moyen par livreur.

   </details>

2. Écris le SQL du chiffre d'affaires total par région et par année dans un schéma en étoile avec Fait_Ventes, Dim_Region et Dim_Temps.
   <details><summary>Solution</summary>

   ```sql
   SELECT r.region, t.annee, SUM(f.montant) AS ca
   FROM Fait_Ventes f
   JOIN Dim_Region r ON f.id_region = r.id_region
   JOIN Dim_Temps  t ON f.id_temps = t.id_temps
   GROUP BY r.region, t.annee;
   ```

   </details>
