---
id: bi-data-warehouse
title: BI, data warehouses, ETL and the star schema
lang: en
minutes: 30
tags: [bi, data-warehouse, etl, olap, star-schema]
---

## Learn

### What BI is

**Business Intelligence (BI)** is the set of methods and tools that collect, integrate, analyse and present data so that people can make better decisions. It replaces gut feeling with reliable, consolidated data.

Goals: faster and better decisions, one consistent view of the activity, detection of trends, anomalies and opportunities, better performance, easy access to information for decision makers. Typical domains: finance, marketing, health, industry, education.

A BI system has these components:

1. data sources (operational databases, files, ERP, CRM, APIs, sensors);
2. the **ETL** process;
3. the **data warehouse** (and data marts);
4. analysis tools (OLAP, reporting, data mining);
5. dashboards.

### OLTP versus OLAP

| Criterion | OLTP | OLAP |
| --- | --- | --- |
| Goal | Daily operations | Decision analysis |
| Data | Current | Historical |
| Queries | Many simple ones | Fewer complex ones |
| Operations | Insert, update, delete | Aggregate and read |
| Structure | Normalised | Multidimensional |
| Response time | Very short | Variable |

A typical chain: OLTP sources, then an operational data store (ODS), then the data warehouse, then data marts, then OLAP and dashboards.

### The data warehouse (Inmon)

"A collection of data that is **subject oriented**, **integrated**, **non volatile** and **time variant** (historised), meant to support decisions."

- **Subject oriented:** organised around themes such as sales or customers, not around applications.
- **Integrated:** many sources unified under common conventions.
- **Non volatile:** data is loaded, not modified or deleted.
- **Historised:** kept over a long period, so we can compare years. This is what "historisation" means in the exam.

A **data mart** is a subset of the warehouse for one department or subject.

### ETL

- **Extract:** read the raw data from the sources without disturbing operations.
- **Transform:** clean, standardise, enrich, restructure and aggregate it for analysis.
- **Load:** insert it in the warehouse (periodic, incremental or near real time).

### Fact and dimension tables

- A **fact table** is the centre. It holds numeric **measures** (amount, quantity, duration), **foreign keys** to the dimensions and has a precise **granularity** (level of detail, for example one row per sale line).
- **Dimension tables** give context. They answer who, what, where, when. They hold descriptive attributes and **hierarchies** (day, month, quarter, year).
- The **time dimension** exists in almost every warehouse.

### Schemas

| Schema | Facts | Dimensions | Remarks |
| --- | --- | --- | --- |
| Star | 1 fact table | Directly linked, denormalised | Simple, fast queries, most used |
| Snowflake | 1 fact table | Normalised into sub-tables | Less redundancy, more joins |
| Constellation | Several fact tables | Shared dimensions | Several business processes, complex |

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

### OLAP operations

The data is seen as a **cube**: each axis is a dimension, each cell a measure.

- **Roll-up:** aggregate to a higher level (month to year).
- **Drill-down:** go to more detail (year to month).
- **Slice:** fix one dimension to one value (only 2024).
- **Dice:** select a sub-cube on several dimensions (2024 and 2025, products A and B).

A **KPI** (key performance indicator) is a figure that measures performance against a goal, shown on a dashboard.

### Tools

Open source: Pentaho (analysis and visualisation), Talend (ETL), PostgreSQL (warehouse), Apache Hive (big data), pygramETL (ETL in Python). Proprietary: SQL Server with Analysis Services, Oracle, SAP BW, IBM Cognos.

## Learn (beginner)

### The shop and the archive

A shop has a till that records each sale quickly: that is OLTP. Once a year the owner asks "which products sell best in winter?". Asking the till is slow and it only knows today. So the owner copies the sales into a big organised archive with the dates and product details. That archive is the **data warehouse**.

### The copy is ETL

- **Extract:** take the sales slips from the till.
- **Transform:** fix typos, use the same date format, remove duplicates.
- **Load:** file them in the archive.

### The star

Put the numbers (price, quantity) on a central sheet, the **fact table**. Around it, like the rays of a star, put sheets that describe them: which product, which day, which customer, which store. These are the **dimensions**. A question is then "sum the prices by product and by year".

### The cube

Picture a cube of ice with product on one side, month on another, store on the third. Each small square holds a total. Roll-up squeezes months into years. Drill-down splits years into months. Slice cuts one layer. Dice cuts a smaller block.

### Check yourself

What is a dimension?

<details><summary>Answer</summary>

A descriptive context for the facts (time, product, customer, place), with attributes and hierarchies.

</details>

### In one sentence

BI copies clean historical data from busy systems into a warehouse shaped as facts and dimensions so decision makers can ask big questions fast.

## Key points

- BI: collect, integrate, analyse, present data to support decisions.
- OLTP: daily transactions, current data, normalised. OLAP: analysis, history, multidimensional.
- Warehouse: subject oriented, integrated, non volatile, historised.
- ETL: extract, transform, load.
- Fact table: measures plus foreign keys plus granularity. Dimensions: descriptive context and hierarchies.
- Star: one fact table, direct dimensions. Snowflake: normalised dimensions. Constellation: several fact tables.
- OLAP: roll-up, drill-down, slice, dice.

## Cards

Q: What does a fact table contain?
A: Numeric measures, foreign keys to the dimensions, at a defined granularity.

Q: What is a dimension?
A: A descriptive context for the facts (time, product, customer, place), with attributes and hierarchies.

Q: What does it mean that a warehouse is historised?
A: Old versions of the data are kept, so changes over time can be analysed.

Q: What does non volatile mean for a warehouse?
A: Data is not modified or deleted after loading.

Q: What is the main difference between OLTP and OLAP?
A: OLTP manages operational transactions. OLAP does analytical, decision-oriented analysis.

Q: What does the Transform step of ETL do?
A: It cleans, standardises, enriches and restructures the data for analysis.

Q: Star versus snowflake?
A: In a star, dimensions are denormalised and linked directly to the fact table. In a snowflake, dimensions are normalised into several tables.

Q: What is a constellation schema?
A: Several fact tables sharing common dimensions.

Q: Roll-up versus drill-down?
A: Roll-up goes to a higher aggregation level. Drill-down goes to more detail.

Q: Slice versus dice?
A: Slice fixes one dimension to a value. Dice selects a sub-cube on several dimensions.

Q: What is a KPI?
A: A key performance indicator that measures performance against an objective.

Q: What is a data mart?
A: A subset of the warehouse dedicated to one domain or department.

## Quiz

### In a data warehouse, a fact table contains...
- [x] Numeric measures
- [ ] Only descriptions
- [ ] Excel files
> Descriptions live in the dimension tables.

### Which step of ETL cleans and structures the data?
- [ ] Extract
- [x] Transform
- [ ] Load
> Transform.

### The star schema is used to...
- [x] Structure a data warehouse
- [ ] Protect a database
- [ ] Sort rows
> It is a model for warehouses.

### Going from months to years in a cube is...
- [x] Roll-up
- [ ] Drill-down
- [ ] Slice
> It aggregates to a higher level.

### Which system is optimised for daily transactions?
- [x] OLTP
- [ ] OLAP
- [ ] A data mart
> OLAP serves analysis.

## Practice

1. A delivery company wants to analyse its deliveries. Propose a star schema with at least 3 dimensions and 2 measures.
   <details><summary>Solution</summary>

   Fact table Fait_Livraison with foreign keys to the dimensions and measures **nb_colis** (number of parcels), **duree_minutes** (delivery time), **cout_livraison** (cost) and **retard_minutes** (delay). Dimensions: Dim_Temps (day, month, quarter, year), Dim_Client (name, city, segment), Dim_Livreur (name, vehicle, depot), Dim_Zone (city, region), Dim_Produit (type, weight class). Granularity: one row per delivered parcel. Typical queries: total delay per region and month, average cost per driver.

   </details>

2. Write the SQL for total revenue by region and year in a star schema with Fait_Ventes, Dim_Region and Dim_Temps.
   <details><summary>Solution</summary>

   ```sql
   SELECT r.region, t.annee, SUM(f.montant) AS ca
   FROM Fait_Ventes f
   JOIN Dim_Region r ON f.id_region = r.id_region
   JOIN Dim_Temps  t ON f.id_temps = t.id_temps
   GROUP BY r.region, t.annee;
   ```

   </details>
