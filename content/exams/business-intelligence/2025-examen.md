---
id: bi-2025-exam
subject: business-intelligence
type: past-exam
kind: examen
year: 2025
session: Examen S2 2024/2025
duration_min: 90
lang: fr
source: ISIMM L2 Info, Business Intelligence, examen du 20/05/2025, R. Jourou (scanned paper; solutions written for this app, check with your teacher. Exercise 3 (a) is my reading of "chaîne logistique")
---

## Terms

entrepôt de données :: data warehouse
schéma en étoile :: star schema
table de faits :: fact table
dimension :: dimension
mesure mesurable :: numeric measure
indicateur clé de performance :: key performance indicator (KPI)
valeur aberrante :: outlier
doublon :: duplicate
valeur manquante :: missing value
chaîne logistique :: supply chain (logistics chain)
transactionnel / analytique :: transactional / analytical
plus proches voisins :: nearest neighbours

### Exercice 1 : QCM (20 questions)
topics: [bi-data-warehouse, data-exploration-pandas, classification-clustering]

Répondre aux 20 questions à choix multiples de l'énoncé (entrepôt de données, nettoyage, OLTP/OLAP, pandas, k-NN).

<details><summary>Solution</summary>

Answers, with the idea behind each one:

1. **a.** Facts hold numeric measures.
2. **d.** Dimensions hold descriptive information such as Product or Time.
3. **b.** Data preparation means cleaning and structuring the data.
4. **a.** ETL ends by structuring the data warehouse.
5. **c.** A measure is a quantitative data item that is analysed.
6. **b.** KPI means key performance indicator.
7. **b.** A histogram shows the distribution of one variable.
8. **a.** Sentiment analysis is not part of cleaning.
9. **b.** Transformation enriches, cleans or converts the data.
10. **b.** Data quality checks avoid errors and improve reliability.
11. **c.** OLTP manages operational transactions. OLAP supports decision analysis.
12. **b.** A warehouse keeps old versions (history, it is non-volatile).
13. **c.** Sentiment analysis is again the item that is not cleaning.
14. **d.** Outliers can strongly distort analytical results.
15. **b.** In k-NN, k is the number of neighbours.
16. **a.** A measure is an aggregated numeric value, for example total sales.
17. **d.** `df.drop_duplicates()` removes duplicate rows.
18. **b.** `ffill` fills a gap with the last known value.
19. **c.** `plt.hist(data["revenu"])` draws a histogram.
20. **c.** `df.dropna()` removes rows with missing values.

Reading note: the answers come from my reading of a scanned paper. Re-check any that you remember differently.

</details>

### Exercice 2 : Schéma en étoile
topics: [bi-data-warehouse]

Une société de livraison veut analyser ses livraisons. Concevoir un schéma en étoile avec au moins 3 dimensions et 2 mesures.

<details><summary>Solution</summary>

One possible design. The fact table sits in the centre and each dimension is linked to it by a key.

```mermaid
flowchart TD
  F["Fact_Livraison<br/>id_client, id_produit, id_temps, id_livreur<br/>nb_colis, cout_livraison, duree_min"]
  C[Dim_Client] --- F
  P[Dim_Produit] --- F
  T[Dim_Temps] --- F
  L[Dim_Livreur] --- F
```

- **Fact table:** Fact_Livraison with the keys of the four dimensions and the measures `nb_colis`, `cout_livraison` and `duree_min` (at least two measures are required).
- **Dim_Client:** id_client, nom, ville, region.
- **Dim_Produit:** id_produit, categorie, poids.
- **Dim_Temps:** id_temps, jour, mois, trimestre, annee.
- **Dim_Livreur:** id_livreur, nom, zone.

Why it is a star: every dimension is directly linked to the fact table and is not split into sub-tables. A question such as "total cost per region and per month" is then one join and one group by.

</details>

### Exercice 3 : Questions de cours
topics: [bi-data-warehouse]

a. Citer les 5 phases principales d'une chaîne logistique.
b. Quel est l'objectif principal de la Business Intelligence ?
c. Comparer OLTP et OLAP selon le type d'opération et la fréquence d'accès.

<details><summary>Solution</summary>

**a. Five phases of a logistics chain** (my reading of the question, check it against your course): plan, source (procurement), make (production), deliver (storage and transport), return. Another common list is procurement, production, storage, transport, distribution.

**b. Objective of BI.** To turn raw data into information that supports decisions: collect data from many sources, store it in a warehouse, analyse it and present it in reports, dashboards and KPIs so managers can decide faster and better.

**c. OLTP versus OLAP.**

| | OLTP | OLAP |
| --- | --- | --- |
| Type of operation | Many short transactions: insert, update, delete | Complex read queries and aggregations |
| Access frequency | Very frequent, many users at once | Less frequent, a few analysts |
| Purpose | Run the daily operations | Support decisions |

</details>
