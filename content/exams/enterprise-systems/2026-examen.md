---
id: erp-2026-exam
subject: enterprise-systems
type: past-exam
kind: exam
year: 2026
session: First semester
duration_min: 90
lang: fr
source: ISIMM L2 GLSI, exam 2025/2026 (read from a scan). No teacher's correction was found. Answers 1, 2, 15 and 16 follow this year's teacher's question-and-answer summary, the others follow the course.
---

## Terms

base de données unique :: single database
architecture technique :: technical architecture
architecture modulaire :: modular architecture
architecture en couches :: layered architecture
cycle de vie :: life cycle
mise en œuvre :: implementation
stratégie :: strategy
méthodologie :: methodology
facteurs clés de succès :: key success factors
coût :: cost
choix :: choice
caractéristiques :: characteristics

### Exercice 1 : Questions de cours
topics: [erp-basics]

1. Définir un ERP.
2. Citer quatre objectifs principaux d'un ERP.
3. Expliquer la notion de base de données unique dans un ERP.

<details><summary>Solution</summary>

*This exam is from last year's course. Answers 1, 2, 15 and 16 follow this year's teacher's question-and-answer summary, so they match what this year's correction expects.*

**1.** An ERP (Enterprise Resource Planning, in French PGI, Progiciel de Gestion Intégré) is a group of functional modules linked to one single database. It manages all the operational processes of a company by bringing several management functions into one system: orders, stock, payroll, accounting. The teacher calls it the backbone (colonne vertébrale) of the company.

**2.** Four goals, taken from the teacher's list of advantages (any four):

- **integrity and uniqueness** of the IS: no redundant information;
- **consistency**: all users work with the same information;
- **real-time updates**: a change spreads to the modules concerned;
- **better coordination** between departments;
- lower costs, stock control, financial follow-up, centralised security.

**3.** All modules read and write the same database, instead of each application owning its own. Data is entered once, there is no redundancy and no inconsistency between departments. Users see the data according to their access rights.

</details>

### Exercice 2 : Architecture
topics: [erp-architecture]

4. Quelle est la différence entre l'architecture technique d'un ERP et son architecture modulaire ?
5. Quelle est la différence entre une architecture en couches et une architecture SOA ?

<details><summary>Solution</summary>

**4.** The technical architecture is the infrastructure: hardware, software and servers that make the services reliable and available (three tier, web, SOA, cloud). The modular architecture is the logical structure: the ERP is cut into interconnected modules (stock, sales, finance...), each handling one business activity over the shared database.

**5.** A layered (three tier) architecture splits the system by technical role: presentation, application, database. SOA splits the business level into small independent services that communicate through standard messages (XML) and do not depend on one network technology. SOA makes customising and reusing services easier.

</details>

### Exercice 3 : Choix et coût
topics: [choosing-erp]

6. Quels sont les principaux critères à prendre en compte lors du choix d'un ERP pour une entreprise ? Expliquer au moins cinq critères.
7. Expliquer les différentes composantes du coût d'un ERP tout au long de son cycle de vie.

<details><summary>Solution</summary>

**6.** Five criteria:

1. **Fit with needs**: the choice starts from the company's specific needs, not from software performance.
2. **Vendor quality**: stability, financial strength and installed base. Watch mergers and the strategy of a new owner.
3. **Deployment mode**: resident (own servers) or hosted (cloud, SaaS).
4. **Flexibility**: avoid a rigid ERP that cannot adapt, and avoid superficial use (few modules, data not connected).
5. **Company size and budget**: SMEs need simple, modular, autonomous solutions. The size sets the scope and the strategy.
6. Also: longevity of the ERP, and the market level (1, 2 or 3).

**7.** Three components:

- the **real cost**: licences, installation, training, maintenance;
- the **hidden costs**: data migration, resistance to change, extra customisation, additional training;
- the **total cost of ownership** (TCO): all of the above over the whole life of the ERP.

The budget depends on the number of users and of modules.

</details>

### Exercice 4 : Mise en œuvre
topics: [erp-project]

8. Citer et expliquer brièvement trois stratégies de mise en œuvre d'un ERP.
9. Que signifie l'approche Fit to Standard ?
10. Définir une méthodologie de mise en œuvre d'un ERP.
11. Donner trois exemples de méthodologies de mise en œuvre d'un système ERP.
12. Donner les principales différences entre le cycle de vie ERP et SDLC.
13. Expliquer les principales étapes d'un projet d'implémentation d'un ERP.
14. Quels sont les facteurs clés de succès d'un projet ERP ?

<details><summary>Solution</summary>

**8.**

- **Comprehensive**: full use of the ERP with big changes in the processes. Costly and slow, but the highest functionality and customisation.
- **Middle of the road**: balance between customisation and standard functions, a compromise between flexibility and cost.
- **Vanilla**: light implementation, minimum customisation, the company aligns its processes with the standard ERP. Faster and cheaper.

**9.** Fit to Standard means the company adapts its business processes to the standard functions of the ERP instead of changing the software. It is the principle of the vanilla strategy and of the SAP Activate method.

**10.** A methodology is a framework and common language for the implementation: it structures the work, brings transparency, and makes sure tools are really used.

**11.** ASAP (SAP), SAP Activate, OIM (Odoo). Others: TARGET (Baan), Fast Track, Big Bang, IMPLEX.

**12.** The SDLC builds software from zero, in mostly linear phases (planning, analysis, design, development, tests, deployment, maintenance). An ERP project follows a package based approach: adopt an existing tested software, adapt to its standard processes, configure with light adjustments. So the ERP life cycle (study, choice, configuration, deployment, operation) stresses selection and configuration, and continues in operation with evolution and new modules.

**13.** Study (needs and specification), choice of solution and integrator, design and configuration, deployment (migration, tests, training), operation (daily use, updates, optimisation).

**14.** Key success factors (from general ERP practice, not from the slides): management support, clear goals and scope, a reference team, a good methodology, user training, data quality and migration, change management to reduce resistance.

</details>

### Exercice 5 : Odoo
topics: [erp-architecture]

15. Donner quatre caractéristiques d'Odoo.
16. Expliquer la structure d'un module Odoo.

<details><summary>Solution</summary>

**15.** The teacher's summary gives these characteristics (any four):

- operational and management data integrated in **one single database**;
- access to the data through a **web interface**;
- a **modular** architecture;
- management of the company's **cross-department processes**;
- **modules can be added** as the organisation needs them.

You can add that Odoo is open source, founded in 2005 in Belgium by Fabien Pinckaers, and was first called Tiny ERP, then OpenERP.

**16.** In the teacher's words, an Odoo module is a **folder with a predefined structure** that contains Python code, XML files, the data structure, the forms, the reports, the menus, the procedures and the dashboards. Modules can be added or removed easily.

If you have time, you can add the technical side, which comes from general Odoo practice and not from the slides: a manifest file `__manifest__.py` (name, version, dependencies), Python models, XML views and access rights files.

</details>
