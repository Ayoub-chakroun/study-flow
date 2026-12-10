---
id: dw-architecture-etl
title: Data warehouse architecture and ETL
lang: en
minutes: 30
tags: [data-warehouse, etl, architecture, oltp-vs-olap, datamart]
---

## Learn

### From data to decisions

- **Data:** raw facts or measures. "Samsung reached 10,000 sales" alone says little.
- **Information:** data organised so it has meaning. "10,000 sales in Tunisia, 20,000 in Japan, 7,000 in Italy" lets you compare.
- **Knowledge:** the result of analysing information. "Samsung must change its marketing strategy in Italy."
- **Decision:** a choice or action taken after examining that knowledge.

### Why operational data is not enough

Operational data (payroll, HR, orders) is **distributed, heterogeneous, detailed, badly suited to analysis** and **volatile** (no systematic history). Heavy analytical queries can block the transactional system.

So the two activities (OLTP and OLAP) cannot share the same system: their performance goals are opposite, and historical data is split between current and archived data.

| OLTP | Data warehouse |
| --- | --- |
| Transaction oriented | Analysis oriented |
| Application oriented | Subject oriented |
| Current data | Historised data |
| Detailed data | Aggregated data |
| Changing data | Static data |
| Many users, operational | Few users, managers |
| Short execution time | Long execution time |

The solution is a **decision information system** built around a **data warehouse**.

### Definitions

- **Inmon (1992):** a collection of data that is subject oriented, consolidated in one database, non-volatile and time-variant, organised to support decision making.
- **Stanford (1995):** a storage device for integrated information from distributed, autonomous and heterogeneous sources.

### The four properties, with examples

1. **Subject oriented:** organised by subjects (client, product), not by functional applications (stock management, invoicing).
2. **Integrated:** one reference for everything. Gender coded h/f, 1/0 or male/female becomes one code. Currencies GBP, CHF, USD, EUR become one currency.
3. **Non-volatile:** data is loaded and not modified or deleted, which gives traceability of information and decisions. Production databases add, delete and modify. The warehouse only loads and reads.
4. **Time-variant (dated):** data persists and has a time reference. Example: a client who lived in Algiers in May 2017 and in Tipaza in July 2018 appears with both addresses in the right periods.

### Data marts

A **data mart** is a subset of the warehouse for one sector or function (marketing, HR). It has fewer data, so it is easier to understand and faster, and it serves more targeted users.

### General architecture

Data flows through three zones:

1. **Staging area** (zone de preparation): temporary storage of extracted data, where cleaning and standardising happen. It is often emptied after loading.
2. **Storage area:** the warehouse and its data marts, permanent storage of cleaned data.
3. **Presentation area:** access to the data through queries, reports, visualisation, data mining.

Incoming flow: extract, transform, load. Outgoing flow: make data available to end users. Metadata (a repository) stores the rules.

### The ETL process

The principle is to gather heterogeneous sources and make them homogeneous. An ETL system finds and extracts data from heterogeneous sources, cleans and standardises it by business rules, and loads it in the warehouse and data marts. Four stages:

1. **Source selection.** Which production data is useful? Do we keep the full address or split the postal code? Sources are heterogeneous (different DBMS), diffuse and complex. **Granularity** depends on the level of detail wanted. Levels: detail data, aggregated data, analysis spaces (cubes, data marts), presentation (tables, graphs, dashboards).
2. **Extraction.** With a loading tool that works natively with the source DBMS, or with custom extractor programs (risk of wrong or incomplete extraction). It must follow the repository rules, must **not disturb production**, must handle **cyclic data**, and each extracted record gets a **timestamp** so it can be tracked.
3. **Transformation.** Make target data consistent. Examples: male, female, 1, 0, masculin all become m or f. Prices in $, EUR, GBP are converted to one currency (DZD in the slide). Also **data cleaning**: for missing values, ignore the tuple or replace by a fixed value or the mean. For wrong or inconsistent values, detect by neighbourhood analysis (distance to the mean, grouping) and replace.
4. **Loading.** Load cleaned data. It can be long, so a refresh policy is needed. It is the most mechanical and least complex phase.

**Metadata** (the data dictionary) describes the data, how it is made, stored, accessed and presented.

### Kinds of ETL tools

- **Engine-based:** transformations run on an ETL server with a transformation engine and a repository.
- **Database-embedded:** transformations are inside the database.
- **Code generators:** transformations are designed and code is generated, deployable independently.

ETL suites make development simple, fast and cheaper, manage metadata, have many connectors, and offer good performance. Home-made ETL gives total flexibility and possible automatic unit tests, but costs programmers' time, while a purchased tool is limited by its vendor.

### Administration and roles

Refresh uses **replication**, which can be synchronous or asynchronous. Roles:

- ETL manager: team and standards.
- ETL architect: architecture and logical mapping.
- ETL developer, and systems analyst (business needs).
- Data quality specialist.
- DBA: install, maintain, and turn the logical model into a physical one.

### Exploitation and OLAP servers

Tools: OLAP, data mining, queries and visualisation. A three-tier architecture: the warehouse server (often relational), an **OLAP server** of type **ROLAP**, **MOLAP** or **HOLAP**, and clients (query, reporting, analysis tools).

### Life cycle

Analysis, design, construction, deployment. Design has three levels: **conceptual** (schema, metadata), **logical** (adapted to ROLAP, MOLAP, ...) and **physical** (indexes, materialised views, fragmentation).

## Learn (beginner)

### The shop and the archive, again

The till writes sales as they happen, quickly. If the owner asks the till big questions, the till gets slow and customers wait. So the owner copies everything every night into a big clean archive. This is the warehouse. The nightly copy is ETL.

### The ETL kitchen

- **Extract:** collect vegetables from different farms.
- **Transform:** wash, peel and cut them the same way. Throw away the rotten ones.
- **Load:** put them on the pantry shelf.

The staging area is the kitchen table where you do the cutting, and you clean it afterwards.

### The four words

Subject-oriented: shelves by topic. Integrated: one language. Non-volatile: nothing is thrown away. Time-variant: every item has a date on it.

### Check yourself

Why can OLTP and OLAP not share one system?

<details><summary>Answer</summary>

Their performance goals are opposite: heavy analytical queries degrade the transactions, and historical data is split between current and archive.

</details>

### In one sentence

A data warehouse is a clean, integrated, historical copy of company data. ETL feeds it and it is arranged by subject, so managers can analyse it without slowing daily operations.

## Key points

- Data, information, knowledge, decision.
- OLTP and OLAP cannot share one system.
- Warehouse: subject oriented, integrated, non-volatile, time-variant.
- Zones: staging, storage (DW and data marts), presentation.
- ETL: selection, extraction, transformation (with cleaning), loading.
- OLAP servers: ROLAP, MOLAP, HOLAP.
- Life cycle: analysis, design (conceptual, logical, physical), construction, deployment.

## Cards

Q: Data versus information versus knowledge?
A: Data is raw facts, information is organised data with meaning, and knowledge comes from analysing the information to support decisions.

Q: Why can OLTP and OLAP not share one system?
A: Their performance goals are opposite: heavy analytical queries degrade the transactions, and historical data is split between current and archive.

Q: What are the four properties of a data warehouse (Inmon)?
A: Subject oriented, integrated, non-volatile and time-variant.

Q: What does integrated mean with an example?
A: Data from different sources gets one reference, for example h/f, 1/0 and male/female all become m or f.

Q: What is a data mart?
A: A subset of the warehouse for one sector or function, with fewer data and faster, more targeted use.

Q: Name the three zones of the architecture.
A: Staging area, storage area (DW and data marts) and presentation area.

Q: What happens in the staging area?
A: Temporary storage of extracted data, where cleaning and standardisation are done before loading.

Q: What are the four stages of ETL feeding?
A: Source selection, extraction, transformation and loading.

Q: How are missing values handled in cleaning?
A: Ignore the tuple, or replace by a fixed value or the mean.

Q: Why timestamp extracted data?
A: So that it can be tracked.

Q: Which ETL phase is the most mechanical?
A: Loading.

Q: Name the three ETL tool categories.
A: Engine-based, database-embedded and code generators.

Q: What are ROLAP, MOLAP and HOLAP?
A: Types of OLAP server: relational, multidimensional and hybrid.

Q: Name the three design levels.
A: Conceptual, logical and physical.

Q: What is replication used for?
A: Refreshing the warehouse by propagating source updates, synchronously or asynchronously.

## Quiz

### Which zone holds data temporarily for cleaning?
- [x] Staging area
- [ ] Presentation area
- [ ] Data mart
> Data is often destroyed after loading.

### Non-volatile means...
- [ ] Data is deleted nightly
- [x] Data is not modified or deleted after loading
- [ ] Data is encrypted
> It gives traceability.

### Which ETL stage converts all currencies to one?
- [ ] Extraction
- [x] Transformation
- [ ] Loading
> Standardisation is part of transformation.

## Practice

1. Put in order: loading, extraction, source selection, transformation. Which one is the most mechanical?
   <details><summary>Solution</summary>

   Source selection, extraction, transformation, loading. Loading is the most mechanical and least complex phase.

   </details>

2. Applications give gender as "male/female", "1/0" and "Masculin/feminin". Which ETL stage fixes it and what is the target?
   <details><summary>Solution</summary>

   Transformation (standardisation with a repository of rules). The target is one code, for example m and f.

   </details>
