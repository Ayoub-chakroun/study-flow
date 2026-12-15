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

### Two comparisons the exam asks

The 2026 exam asked two "what is the difference" questions. Answer each one with what the two things describe, what they are made of and one example.

| | Technical architecture | Modular architecture |
| --- | --- | --- |
| Question it answers | On what does the ERP run? | How is the ERP cut into parts? |
| Made of | Hardware, servers, tiers, network | Modules: stock, sales, finance, HR |
| Example | Three tier on the company's intranet | Sales, stock and accounting modules over one database |

| | Layered architecture (three tier) | SOA |
| --- | --- | --- |
| Cut by | Technical role | Business service |
| The pieces | Presentation, application, database | Small independent services, such as a stock service or an invoice service |
| How pieces talk | Each layer calls the next one | Standard messages in XML, whatever the network |
| Strength | Screens, processing and data are kept apart | Easy to customise and to reuse a service |

SOA is not a fourth tier. It cuts the business level itself into services.

<details><summary>Check yourself: a company wants to add a new loyalty-card function without touching the rest of its ERP. Which style helps most?</summary>

SOA. The loyalty card becomes one more service that talks to the others through standard XML messages.

</details>

### Words from the QCM

The 2026 DS had 30 multiple-choice questions. Several of them test these words about modules and technology.

| Word | Meaning |
| --- | --- |
| CRM | Customer Relationship Management: the module for customer relations |
| SCM | Supply Chain Management: the module for logistics flows and suppliers |
| Client-server | The technical base of an ERP: clients send requests to a server |
| EAI | Enterprise Application Integration: tools that connect existing applications |
| Workflow | Automation of information flows and tasks between people and modules |
| SaaS | Software as a Service: the ERP is rented and used online |

The printed key of the 2026 DS reads EAI as "Automation". The course term is **Application**, so choose that option when it is offered.

<details><summary>Check yourself: which module manages the logistics flows?</summary>

SCM, Supply Chain Management. CRM is for customer relations.

</details>

### Odoo: four characteristics and a module

When the exam asks for **four characteristics of Odoo**, give these:

1. **Open source**: the Community edition is free and its code is open.
2. **Modular**: you install only the apps you need (sales, stock, accounting).
3. **Three tier**: a PostgreSQL database, the Odoo server with its ORM, and a web client in the browser.
4. **Resident or hosted**: Community runs on your own server, Odoo Online is hosted.

You can add a fifth: it suits SMEs, with a fast implementation close to the standard (OIM).

An **Odoo module** is a folder. The slides only give the three components, so this layout comes from general Odoo practice. Here is a module called `bakery_orders`:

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

- `__manifest__.py` describes the module: name, version, dependencies and the list of data files.
- `models/` holds the Python classes that define the data and the business rules. The ORM turns them into PostgreSQL tables.
- `views/` holds the XML screens: forms, lists and menus.
- `security/` holds the access rights.
- `data/` holds optional starting data.

The manifest is a Python dictionary:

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

<details><summary>Check yourself: which file says that the module needs the sales app?</summary>

`__manifest__.py`, in its `depends` list (`'sale'`).

</details>

### Worked example: the architecture of a sports shop chain

**Task** (2026 exam style): SportLine has six shops and one central warehouse. Shop staff must use the ERP on tablets. Later, SportLine wants to add a loyalty-card service without changing the rest. It chooses Odoo Community.

1. What is the difference between the technical and the modular architecture of SportLine's ERP?
2. Which technical styles fit the tablets and the future loyalty service?
3. Which modules take part in the process "sell a bike in a shop"?
4. Give four characteristics of Odoo.
5. Give the structure of a module `sportline_loyalty`.

**Step 1: technical versus modular.** The technical architecture is what the ERP runs on: SportLine's server, the network linking the six shops, and the three tiers. The modular architecture is how the ERP is cut: sales, stock, accounting and CRM modules, all over one database.

**Step 2: the styles.** Tablets in the shops need a **web based** architecture: staff use a browser. The loyalty service fits **SOA**: it is one more service that talks through XML messages. If SportLine has no server room, a cloud server would also give access from anywhere, but its data would be kept by a third party.

**Step 3: the modules.** Follow the sale. The sales module records the sale, the stock module takes the bike out of stock, the accounting module records the payment, and the CRM module adds the points to the client's file. The four modules share one database.

**Step 4: Odoo.** Open source (Community), modular, three tier (PostgreSQL, Odoo server with ORM, web client), and resident since SportLine chose Community.

**Step 5: the module.** A folder `sportline_loyalty/` with `__init__.py`, `__manifest__.py` (name, version, depends, data), `models/` (for example `loyalty_card.py`), `views/` (the XML forms and menus), `security/` (the access rights) and an optional `data/`.

**Check the result.** Each answer names the two sides of the comparison or the full list the question asks for. Question 4 has exactly four characteristics, each with a short reason.

### Common mistakes

- **Answering "technical or modular" with one definition only.** Give both sides and one example of each.
- **Calling SOA a fourth tier.** SOA cuts the business level into services. It is not a layer on top of the three tiers.
- **Saying the web client reads PostgreSQL.** Only the Odoo server talks to the database, through the ORM.
- **Calling Odoo Community hosted.** Community is resident. Odoo Online is the hosted one.
- **Reading EAI as "Enterprise Application Automation".** It is Enterprise Application Integration.
- **Swapping CRM and SCM.** CRM is for customers. SCM is for logistics and suppliers.
- **Forgetting the manifest** when you describe an Odoo module. It is the file that makes the folder a module.

### In one sentence

An ERP runs on a technical architecture (three tier, web, SOA, cloud) and is cut into modules over one database. Odoo is the open source, three tier example.

## Learn (beginner)

### What you will be able to do

- Tell the technical architecture from the modular and the functional one, with an example.
- Explain three tier and compare it with SOA.
- Pick web or cloud for a short case, and give one risk.
- Give the meaning of CRM, SCM, EAI, SaaS and workflow.
- Give four characteristics of Odoo and the structure of an Odoo module.

### Step 1: three ways to look at one ERP

Think of a house.

- The **technical** architecture is the foundations, the pipes and the wires: the servers and the network.
- The **modular** architecture is the rooms: stock, sales, finance, HR.
- The **functional** architecture is what you do in each room: invoicing, payroll, purchasing.

All three describe the same ERP from a different side.

<details><summary>Try it: "the ERP runs on a server in the company's basement". Which architecture is that about?</summary>

The technical architecture, because it talks about the server, not about the modules.

</details>

### Step 2: three tier

Think of a restaurant.

| Tier | Restaurant | ERP |
| --- | --- | --- |
| 1. Presentation | The dining room | The screen the user sees |
| 2. Application | The kitchen | The processing: compute, check, answer |
| 3. Database | The pantry | All the company's data |

The client never walks into the pantry. The kitchen fetches what it needs. In the same way, the user's screen never reads the database directly.

<details><summary>Try it: in which tier is the total of an invoice computed?</summary>

Tier 2, the application tier. It does the processing and then sends the result to the screen.

</details>

### Step 3: web and cloud

**Web based** means the ERP is used through a browser, over the Internet. Phones and tablets work too.

**Cloud** means the ERP server is in a data centre owned by another company. You buy less hardware and can work from anywhere. The price is trust: your data lives at someone else's place.

<details><summary>Try it: give one risk of a cloud ERP.</summary>

The company must trust a third party with its data.

</details>

### Step 4: SOA

**SOA** means Service Oriented Architecture. Instead of one big cook, the kitchen has specialists: one for salads, one for grills, one for desserts. They pass standard order slips. To add a new dessert, you only change the dessert specialist.

In an ERP, each specialist is a **service** (stock, invoicing). The order slips are messages in **XML**, a shared format.

<details><summary>Try it: why is an ERP built with SOA easier to change?</summary>

Because each service is independent. You change or add one service, and the others keep talking to it through the same standard messages.

</details>

### Step 5: modules and processes

A **module** is the program of one activity: stock, sales, HR. A **process** is a chain of steps that crosses several modules.

Example: "sell a product". The sales module takes the order. The stock module prepares it. The accounting module records the invoice. All three use the same database, so nobody types the order twice.

<details><summary>Try it: which modules take part in "pay a supplier"?</summary>

Purchasing (the order and the receipt) and accounting (the invoice and the payment).

</details>

### Step 6: the words of the QCM

| Word | Say it like this |
| --- | --- |
| CRM | The module for customer relations |
| SCM | The module for logistics flows and suppliers |
| EAI | Enterprise Application Integration: connects existing applications |
| Workflow | The automatic flow of tasks from one person to the next |
| SaaS | Software as a Service: you rent the ERP online |
| Client-server | The base of the technical architecture |

<details><summary>Try it: what does EAI stand for?</summary>

Enterprise Application Integration. The I is integration, not automation.

</details>

### Step 7: Odoo's three parts

| Part | Role | Restaurant |
| --- | --- | --- |
| PostgreSQL | Stores the data and most of the settings | The pantry |
| Odoo server, with the ORM | Holds the business logic and talks to PostgreSQL | The kitchen |
| Web client | Shows forms and lists in the browser | The dining room |

The **ORM** (object relational mapping) is the translator between Python objects and database tables.

<details><summary>Try it: can the browser read PostgreSQL directly?</summary>

No. The browser asks the Odoo server, and only the server, through the ORM, talks to PostgreSQL.

</details>

### Step 8: an Odoo module

A module is a folder. Its parts:

- `__manifest__.py`: the module's identity card (name, version, dependencies, data files);
- `models/`: Python files that define the data;
- `views/`: XML files that define the screens;
- `security/`: who may read or change the data;
- `data/`: optional starting data.

<details><summary>Try it: which file lists the other modules this one needs?</summary>

`__manifest__.py`, in its `depends` list.

</details>

### Exam recipe: "difference between technical and modular architecture"

1. Technical: the infrastructure the ERP runs on (servers, network, tiers).
2. Modular: how the ERP is cut into connected modules (stock, sales, finance).
3. Give one example of each.
4. Add that all modules share the single database.

### Exam recipe: "layered architecture versus SOA"

1. Layers cut by technical role: presentation, application, database.
2. SOA cuts the business level into independent services.
3. SOA services talk through standard XML messages, whatever the network.
4. Conclude: SOA makes customising and reusing services easier.

### Exam recipe: "Odoo characteristics and module structure"

1. Four characteristics: open source, modular, three tier, resident or hosted.
2. Name the three tiers: PostgreSQL, Odoo server with ORM, web client.
3. Module: a folder with `__manifest__.py`, `models`, `views`, `security` and optional `data`.
4. Say what each part holds in a few words.

### Exam-style exercise, solved slowly

**Exercise.** A dairy company has three plants and 40 sales representatives who visit shops. The representatives must take orders on their phones. The company picks Odoo Community.

1. What is the difference between the technical and the modular architecture of an ERP?
2. What is the difference between a layered architecture and SOA?
3. Which technical style lets the representatives use their phones? Give one risk if the server is in the cloud.
4. Give four characteristics of Odoo.
5. Explain the structure of a module `dairy_visits` that records the visits.

**Solution.**

1. **Technical versus modular.** The technical architecture is the infrastructure: the servers, the network between the three plants and the tiers. The modular architecture is the cutting of the ERP into modules, such as sales, stock and production, all connected to one database.

2. **Layers versus SOA.** Layers cut the system by technical role: presentation, application, database. SOA cuts the business level into independent services that exchange standard XML messages. SOA makes customisation and reuse easier.

3. **Phones.** A web based architecture, because the representatives use a browser on their phones. If the server is in the cloud, the company must trust a third party with its data.

4. **Odoo.** Open source, modular, three tier (PostgreSQL, Odoo server with ORM, web client), and resident in its Community edition.

5. **The module.** A folder `dairy_visits/`. Its `__manifest__.py` gives the name, version, dependencies (for example `sale`) and data files. `models/` defines the visit data in Python. `views/` holds the XML forms and lists. `security/` sets who may see the visits. `data/` is optional.

**Answer:** two comparisons with both sides, web based for the phones with the cloud trust risk, four Odoo characteristics, and a module folder with manifest, models, views and security.

### Remember this

- Three architectures: technical (what it runs on), modular (how it is cut), functional (what each module does).
- Three tier: presentation, application, database.
- SOA: independent services, standard XML messages, easy to change.
- CRM = customers, SCM = logistics, EAI = Enterprise Application Integration.
- Odoo: PostgreSQL + Odoo server with ORM + web client. Community is resident.
- Odoo module: `__manifest__.py`, `models`, `views`, `security`, `data`.

## Key points

- Three architectures: technical, modular, functional.
- Technical styles: three tier, web based, SOA, cloud.
- Three tier: presentation, application, database.
- SOA: independent services, standard XML messages, easy customisation and reuse.
- Module: one activity, shared database, real time, compatible with others.
- Processes cross departments and reach clients and suppliers.
- ERP server: single database, access management, traceability.
- Odoo: PostgreSQL + Odoo server with ORM + JavaScript web client.
- Odoo module: a folder with `__manifest__.py`, `models` (Python), `views` (XML), `security` and optional `data`.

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

Q: Four characteristics of Odoo?
A: Open source (Community), modular, three tier (PostgreSQL, Odoo server with ORM, web client), and resident or hosted.

Q: What is inside an Odoo module folder?
A: `__manifest__.py`, `__init__.py`, `models` (Python data and rules), `views` (XML screens), `security` (access rights) and optional `data`.

Q: What does `__manifest__.py` contain?
A: The module's name, version, dependencies (`depends`) and the list of data files to load.

Q: Is SOA a fourth tier?
A: No. SOA cuts the business level into independent services that talk through standard XML messages.

Q: CRM or SCM: which module handles logistics flows?
A: SCM (Supply Chain Management). CRM handles customer relations.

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

### Which file lists the modules an Odoo module depends on?
- [x] `__manifest__.py`
- [ ] A file in `views/`
- [ ] `ir.model.access.csv`
> The `depends` key of the manifest lists them.

### Shop staff must use the ERP on tablets. Which technical style fits best?
- [ ] A single desktop application
- [x] Web based
- [ ] A separate database per shop
> A browser on a tablet reaches a web based ERP.

## Practice

1. Explain the difference between the technical architecture and the modular architecture of an ERP.
   <details><summary>Solution</summary>

   The technical architecture is about the infrastructure: hardware, software, servers and the tiers that make the system reliable. The modular architecture is about how the ERP is divided into interconnected modules, each specialised in one business activity.

   </details>

2. A company wants staff to work from a tablet and from home. Which technical styles help?
   <details><summary>Solution</summary>

   A web based architecture (browser access through the Internet) and a cloud hosted ERP server, because both give access from any device without local installation.

   </details>

3. Explain the difference between a layered architecture and SOA, then give four characteristics of Odoo.
   <details><summary>Solution</summary>

   A layered (three tier) architecture cuts the system by technical role: presentation, application, database. SOA cuts the business level into small independent services that exchange standard XML messages, whatever the network, so services are easy to customise and reuse.

   Odoo is open source (Community), modular, built on three tiers (PostgreSQL, the Odoo server with its ORM, the web client), and resident (Community) or hosted (Odoo Online).

   </details>
