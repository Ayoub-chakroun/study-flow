---
id: erp-architecture
title: ERP architecture and Odoo
lang: en
minutes: 25
tags: [erp, architecture, odoo, soa]
prereqs: [erp-basics]
---

## Learn

An ERP is described by three architectures that complete each other: **technical** (the infrastructure), **modular** (how it is cut into modules) and **functional** (what each module does).

### Technical architecture

There are four main styles.

| Style | Idea |
| --- | --- |
| Three tier | Client/server in three layers: presentation, application, database |
| Web based | Remote users reach the ERP through the Internet. Presentation is split into web services and a browser, so mobile devices work |
| SOA | Service Oriented Architecture. The business layer is cut into small, separate services, not tied to one network technology |
| Cloud | The ERP server is hosted remotely. Cost and access are easy, but you must trust a third party with your data |

**Three tier in detail**

- Tier 1, presentation: the user interface.
- Tier 2, application: the processing functions. It handles requests and returns results, and talks to the database.
- Tier 3, database: stores all the company data.

It can run across several sites, on an intranet, or on a remote ERP server.

**SOA** lets a company customise and change its ERP easily, and encourages reuse of services. Services talk through standard messages, and **XML** is the language used to standardise them. That is what makes SOA practical.

**Layers versus SOA.** A layered architecture cuts the system by technical role (interface, logic, data). SOA cuts the business logic into independent services that communicate through standard messages, independent of the network.

### Modular architecture

An ERP module is a feature specialised in one activity of the company. Modules are compatible with each other, always connected to the database, and shared and updated in real time. This works thanks to the unique database, the network of workstations and guaranteed compatibility.

Typical domains:

- logistics (stock, warehouses);
- purchasing (suppliers, raw materials);
- production (quality, maintenance);
- commerce (sales, after sales);
- finance (accounting, investment);
- human resources (payroll, training).

The ERP models the **processes** of the company: ordered chains of activities done by actors in set roles. A process has a start and an end, measurable inputs and outputs, and crosses departments. It also reaches external actors such as clients and suppliers.

### Functional architecture

Each module has a precise function: finance and accounting (the most important, it shows the financial situation), purchasing, manufacturing, stock, warehouse, CRM, HR, commercial management.

### The ERP server

A single database sits on the ERP server, available to all. The server administers the network, manages access and connections, shares information and ensures traceability. Its strength: everyone uses the same real-time data. A remote or cloud server suits staff who need access from any computer, laptop, tablet or phone.

### Odoo

Odoo is an open source ERP built on three tiers:

- **PostgreSQL** database server, holding the databases and most of the configuration;
- **Odoo application server**, holding the business logic. A layer called the **ORM** (object relational mapping) talks to PostgreSQL;
- **web client**, a JavaScript application running in the browser. It sends requests, shows the results as forms, lists, calendars, and sends changes back.

Odoo Community is a resident ERP (installed on your own server). Odoo Online is a hosted one.

**Module structure.** An Odoo module is a folder. The usual content, from general Odoo practice and not from the course slides, is: a manifest file (`__manifest__.py`) with name, version and dependencies, Python `models`, XML `views`, `security` files for access rights, and optional `data`.

## Learn (beginner)

### Three floors

Think of a restaurant.

- The **dining room** is the presentation: what the client sees and touches (the screen).
- The **kitchen** is the application layer: it receives orders, cooks, sends the plate back (processing).
- The **pantry** is the database: all the ingredients are stored there.

The client never goes to the pantry. They ask the waiter, the kitchen takes what it needs. That is three tier.

### SOA is a team of specialists

Instead of one big cook doing everything, you have a team: one person for salads, one for grills, one for desserts. They speak through standard order slips. If you want a new dessert, you only change the dessert person. That is **SOA**. The order slips are written in **XML**, a shared language everyone understands.

### Web and cloud

Web based means "use it from a browser". Cloud means the kitchen and pantry are in another building owned by a company. You pay less for equipment and can work from anywhere. The price is trust: your data lives at someone else's place.

### Modules and processes

A module is a department program: stock, sales, HR. A process is a story that crosses departments. For example "sell a product": the sales module takes the order, the stock module prepares it, the accounting module invoices it. Every step uses the same database.

### Odoo in three words

PostgreSQL (the pantry), Odoo server (the kitchen), web browser (the dining room).

### Check yourself

Four technical architectures?

<details><summary>Answer</summary>

Three tier, web based, SOA, cloud.

</details>

### In one sentence

An ERP can be seen as a technical architecture (tiers, web, SOA, cloud), cut into modules that implement functions, all over one database on one server.

## Key points

- Three architectures: technical, modular, functional.
- Technical styles: three tier, web based, SOA, cloud.
- Three tier: presentation, application, database.
- SOA: independent services, standard XML messages, easy customisation and reuse.
- Module: one activity, shared database, real time, compatible with others.
- Processes cross departments and reach clients and suppliers.
- ERP server: single database, access management, traceability.
- Odoo: PostgreSQL + Odoo server with ORM + JavaScript web client.

## Cards

Q: Three architectures of an ERP?
A: Technical, modular and functional.

Q: Four technical architectures?
A: Three tier, web based, SOA, cloud.

Q: The three tiers?
A: Presentation, application and database.

Q: What does SOA mean and what is its idea?
A: Service Oriented Architecture. The business level is split into small separate services that talk through standard messages.

Q: Which language standardises messages in SOA?
A: XML.

Q: Main difference between layered architecture and SOA?
A: Layers cut by technical role. SOA cuts business logic into independent services, not tied to a network technology.

Q: Technical versus modular architecture?
A: Technical is the infrastructure (servers, tiers). Modular is how the ERP is split into connected modules.

Q: What is an ERP module?
A: A feature specialised in one activity, compatible with the others and always connected to the shared database.

Q: Main roles of the ERP server?
A: Administer the network, manage access and connections, share information, ensure traceability.

Q: Three components of Odoo?
A: PostgreSQL database server, Odoo application server with the ORM, and the web client.

Q: Drawback of cloud ERP?
A: The company must trust a third party to manage its data.

## Quiz

### Which technology permits service integration in modern ERP?
- [ ] SaaS
- [x] SOA
- [ ] OLTP
- [ ] SCM
> SOA integrates services through standard messages.

### What are the tiers of the technical architecture?
- [ ] Interface, module, report
- [x] Presentation, application, database
- [ ] Client, cloud, server
> This is the classical three tier.

### In Odoo, what talks to PostgreSQL?
- [ ] The web client directly
- [x] The application server through the ORM
- [ ] The browser cache
> The client never reaches the database directly.

### Which is an advantage of cloud ERP?
- [ ] Needs expensive internal servers
- [x] No installation and access from anywhere
- [ ] No Internet connection needed
> That is the main advantage.

### Odoo Community is...
- [x] Resident (on the company's own servers)
- [ ] Hosted
- [ ] Proprietary
> It is installed in-house. Odoo Online is the hosted version.

## Practice

1. Explain the difference between the technical architecture and the modular architecture of an ERP.
   <details><summary>Solution</summary>

   The technical architecture is about the infrastructure: hardware, software, servers and the tiers that make the system reliable. The modular architecture is about how the ERP is divided into interconnected modules, each specialised in one business activity.

   </details>

2. A company wants staff to work from a tablet and from home. Which technical styles help?
   <details><summary>Solution</summary>

   A web based architecture (browser access through the Internet) and a cloud hosted ERP server, because both give access from any device without local installation.

   </details>
