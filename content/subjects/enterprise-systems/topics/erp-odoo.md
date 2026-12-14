---
id: erp-odoo
title: ERP and the Odoo ERP (chapter 3)
lang: en
minutes: 30
tags: [erp, odoo, modules, architecture]
prereqs: [enterprise-and-is]
sources:
  - title: Chapitre 3, ERP et l’ERP Odoo
    url: https://drive.google.com/file/d/1S718bZRXGta_E7uf2ZI1DX9xY8JuwrjK/view
  - title: Résumé du cours, questions-réponses
    url: https://drive.google.com/file/d/1bIqH3lM0ookr7RY9keSttvBhhNSWPscG/view
  - title: TP 1, ERP (Odoo)
    url: https://drive.google.com/file/d/1SuGxLRCqz30YPq9p65WjAfTvufgSWyzy/view
  - title: TP 2, systèmes ERP
    url: https://drive.google.com/file/d/1zb6ErR40ZB8rweq6VnPEFhcw5p7Y0FI3/view
---

## Learn

### Definition

**ERP** means **Enterprise Resource Planning**. In French it is a **PGI** (Progiciel de Gestion Intégré). It is defined as **a group of functional modules linked to a single database**.

It manages all the operational processes of a company by integrating several management functions: orders, stock, payroll, accounting. The ERP is the **backbone** of the company.

### Two fundamental principles

1. Build **independent but fully compatible modules** on **one single, shared database**.
2. Use a **workflow engine**: when a piece of data is recorded, it is propagated automatically to the modules that need it, following predefined rules.

### Three-tier architecture

The ERP is client-server on three levels:

| Level | Role |
| --- | --- |
| **Presentation** | The user interface. Depends on the user's operating system |
| **Applications** | The information processing functions |
| **Database** | Manages the large volumes of data the company keeps |

### What makes an ERP different

- A set of modules covering the needs of the company in all areas (production, finance, HR…).
- One single, shared database.
- Dependencies between processes in different areas are handled **automatically**.
- **Modularity**: install only what you need. Installed modules fit together and work together.
- Information shared in **real time**.

Before ERP, the same information was typed into several programs. That wasted time, caused typing errors and left inconsistent data that could not be analysed. With an ERP, information is entered **once** and spread to every department that needs it. Everyone sees the same version, in real time.

### Advantages

- **Integrity and uniqueness** of the IS: no redundant information.
- **Consistency**: all users work with the same information.
- **Real-time updates**, propagated to the modules concerned.
- **Better coordination** between departments and better process follow-up.
- **Lower costs**: one system is easier to maintain and to train on.
- **Stock control**, important because stock is expensive.
- **Financial follow-up** and management control.
- **Security**: centralised security policies, every transaction traceable.
- Multilingual tools, BI extensions, reliability (already tested), scalability.

ERPs were first for large companies, but now reach SMEs (PME/PMI).

### Two types of ERP

| Type | Cost | Examples |
| --- | --- | --- |
| **Proprietary** | A licence must be bought | SAP, Oracle, Sage, Microsoft Dynamics NAV |
| **Open source** | No licence cost, but count maintenance and technical support | Odoo, Compiere, Openbravo, ERP5 |

### Odoo

**Odoo** (formerly **OpenERP** and **Tiny ERP**) was founded in **2005** in **Belgium** by **Fabien Pinckaers**. It is an open-source ERP that integrates operational and management data in one database, reached through a **web interface**. It has about 260 official modules and 7300 community modules, and over two million users.

Its technical architecture has three components:

| Component | Role |
| --- | --- |
| **odoo-server** | The server. Stores data in a **PostgreSQL** database |
| **odoo-client** | The client installed on the user's terminal |
| **odoo-web** | The web server, for use from a browser |

<figure class="fig">
<svg viewBox="0 0 340 311" role="img" aria-label="How the Odoo parts talk to each other">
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
<text class="f-s f-ink" x="86" y="25.4">Web browser</text>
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
<p class="caption">Clients talk to the server, which stores everything in PostgreSQL through an ORM.</p>

A **module** is a folder with a predefined structure. It holds **Python code** (business objects, the ORM, workflows, wizards, reports) and **XML files** (views, menus, actions, data, demo). Views can be form, tree (list), graph, calendar, Gantt or diagram.

### Using Odoo

- Create an account on odoo.com, then create a database and open the apps.
- **Install an app**: home menu, Applications, pick the app, Install, then Confirm.
- **Import**: in the app, Favourites, then Import records. **Export**: list view, select, Export all.
- **Contacts**: Create, choose Individual or Company, fill in, Save.

**CRM** (Customer Relationship Management, GRC in French) centralises every interaction with clients: **leads** (pistes), **qualified leads** (prospects) and existing clients. Its **pipeline** moves each opportunity through stages (New, Qualified, Proposition…) until it is won.

### The sales and purchase flows

<figure class="fig">
<svg viewBox="0 0 340 433" role="img" aria-label="From opportunity to accounting entry in Odoo">
<rect class="f-a" x="50" y="4" width="240" height="35" rx="6"/>
<text class="" x="170" y="27.1">CRM opportunity</text>
<path class="f-line" d="M170.0,39.0 L170.0,60.0"/>
<polygon class="f-head" points="170.0,69.0 164.0,58.0 176.0,58.0"/>
<rect class="f-a" x="50" y="69" width="240" height="35" rx="6"/>
<text class="" x="170" y="92.1">Quotation (devis)</text>
<path class="f-line" d="M170.0,104.0 L170.0,125.0"/>
<polygon class="f-head" points="170.0,134.0 164.0,123.0 176.0,123.0"/>
<rect class="f-a" x="50" y="134" width="240" height="35" rx="6"/>
<text class="" x="170" y="157.1">Sales order</text>
<path class="f-line" d="M170.0,169.0 L170.0,190.0"/>
<polygon class="f-head" points="170.0,199.0 164.0,188.0 176.0,188.0"/>
<rect class="f-a" x="50" y="199" width="240" height="35" rx="6"/>
<text class="" x="170" y="222.1">Delivery order</text>
<path class="f-line" d="M170.0,234.0 L170.0,255.0"/>
<polygon class="f-head" points="170.0,264.0 164.0,253.0 176.0,253.0"/>
<rect class="f-a" x="50" y="264" width="240" height="35" rx="6"/>
<text class="" x="170" y="287.1">Invoice</text>
<path class="f-line" d="M170.0,299.0 L170.0,320.0"/>
<polygon class="f-head" points="170.0,329.0 164.0,318.0 176.0,318.0"/>
<rect class="f-a" x="50" y="329" width="240" height="35" rx="6"/>
<text class="" x="170" y="352.1">Payment</text>
<path class="f-line" d="M170.0,364.0 L170.0,385.0"/>
<polygon class="f-head" points="170.0,394.0 164.0,383.0 176.0,383.0"/>
<rect class="f-a" x="50" y="394" width="240" height="35" rx="6"/>
<text class="" x="170" y="417.1">Accounting entry</text>
</svg>
</figure>
<p class="caption">Sales: from the CRM opportunity to the accounting entry.</p>

- A **quotation** is made when a commercial proposal is accepted. It is emailed to the client, then confirmed into a sales order, which allows delivery.
- The **invoice** is created once the quotation is confirmed. It is confirmed and posted after delivery and payment. The opportunity is then paid and won.
- A **down payment** (acompte) can be invoiced before the final invoice, as a percentage or a fixed amount, from the confirmed quotation.

Purchases follow the mirror path: request for quotation → purchase order → receipt → invoice → payment → accounting entry.

<details><summary>Check yourself</summary>

Why does a single database matter more than the number of modules?

Because it is what lets data be entered once and shared everywhere in real time, without redundancy or inconsistency.

</details>

### Worked example: follow one sale through Odoo

**Task** (exam style): Café Atlas is interested in 10 coffee machines at 1,200 DT each. Trace the sale in Odoo from the first contact to the accounting entry. The client pays a 30% down payment. Say how much it is, and what remains on the final invoice.

**Step 1: the CRM.** The first contact is a **lead** (piste). Once the sales rep checks the interest is real, it becomes a **qualified lead** (prospect). It moves through the pipeline stages: New, Qualified, Proposition.

**Step 2: the quotation.** The commercial proposal is accepted, so the rep makes a **quotation** (devis) for 10 × 1,200 = **12,000 DT** and emails it to the client.

**Step 3: the sales order.** The client agrees. The quotation is **confirmed** and becomes a **sales order**. That allows the delivery.

**Step 4: the down payment.** From the confirmed quotation, the rep invoices a **down payment** of 30%: 12,000 × 0.30 = **3,600 DT**.

**Step 5: delivery, invoice, payment.** The machines are delivered. The final invoice shows 12,000 − 3,600 = **8,400 DT** still to pay. It is confirmed and posted after delivery and payment.

**Step 6: the accounting entry.** The payment produces the **accounting entry**, and the opportunity is marked won.

Every step reads and writes the **same database**. The client typed in the CRM is the client on the invoice. Nobody types it twice.

**Answer:** opportunity, quotation (12,000 DT), sales order, down payment (3,600 DT), delivery, final invoice (8,400 DT), payment, accounting entry.

### Common mistakes

- **Defining an ERP as "many modules".** The key is the **single database** shared by the modules.
- **Forgetting the workflow engine.** It is the second principle: a recorded piece of data is propagated to the other modules automatically.
- **Mixing up the three tiers and Odoo's three components.** The tiers are presentation, applications, database. Odoo's components are odoo-server, odoo-client and odoo-web.
- **Naming the wrong database for Odoo.** odoo-server stores its data in PostgreSQL.
- **Saying open source means free.** There is no licence cost, but maintenance and support still cost money.
- **Swapping quotation and sales order.** The quotation comes first. Once confirmed, it becomes the sales order.
- **Putting the receipt in the sales flow.** Receipt belongs to purchases. Sales have a delivery.

### In one sentence

An ERP is compatible modules on one shared database with a workflow engine that spreads each entry, and Odoo is an open-source ERP built on PostgreSQL.

## Learn (beginner)

### What you will be able to do

- Define an ERP and give its two founding principles.
- Explain why one shared database matters.
- Tell the three tiers from Odoo's three components.
- Give examples of proprietary and open-source ERPs.
- Write the sales and purchase flows of Odoo in order.

### Step 1: one database for the whole company

Imagine a school where the secretary, the accountant and the library each keep their own list of students. A student changes address and only one list is updated. Now the lists disagree.

An **ERP** (Enterprise Resource Planning, **PGI** in French) fixes this. It is **a group of functional modules linked to a single database**. Sales, stock, accounting and payroll all read and write the same data. It is the **backbone** of the company.

<details><summary>Try it: what is the French name of an ERP?</summary>

PGI, Progiciel de Gestion Intégré.

</details>

### Step 2: the two principles

1. **Independent but fully compatible modules** on **one shared database**.
2. A **workflow engine**: when data is recorded, it is sent automatically to the modules that need it, following set rules.

Example: a confirmed sale tells the stock module to prepare a delivery, without anyone typing it again.

<details><summary>Try it: which part of an ERP spreads new data to the other modules?</summary>

The workflow engine.

</details>

### Step 3: what you gain

Data is entered **once** and shared everywhere in **real time**. Everyone sees the same version. From that come the advantages:

- **integrity and uniqueness**: no duplicate data;
- **consistency**: everyone uses the same information;
- **better coordination** between departments;
- **lower costs**: one system to maintain and to learn;
- **stock control** and **financial follow-up**;
- **security**: central rules, every transaction traceable.

<details><summary>Try it: name the advantage that means "no duplicate information".</summary>

Integrity and uniqueness of the information system.

</details>

### Step 4: three tiers

An ERP is client-server on three levels:

- **Presentation**: the screens the user sees.
- **Applications**: the processing.
- **Database**: the stored data.

<details><summary>Try it: which tier depends on the user's operating system?</summary>

Presentation, the user interface.

</details>

### Step 5: proprietary or open source

| Type | Cost | Examples |
| --- | --- | --- |
| **Proprietary** | Buy a licence | SAP, Oracle, Sage, Microsoft Dynamics NAV |
| **Open source** | No licence, but pay for maintenance and support | Odoo, Compiere, Openbravo, ERP5 |

<details><summary>Try it: is Sage proprietary or open source?</summary>

Proprietary.

</details>

### Step 6: meet Odoo

**Odoo** was founded in **2005** in **Belgium** by **Fabien Pinckaers**. Its old names are **Tiny ERP** and **OpenERP**. It is open source and used through a **web interface**.

Its three components:

- **odoo-server**: the server, which stores the data in **PostgreSQL**;
- **odoo-client**: the client on the user's machine;
- **odoo-web**: the web server, for use from a browser.

A **module** is a folder with **Python** code (business objects, ORM, workflows, reports) and **XML** files (views, menus, actions, data).

<details><summary>Try it: which database does Odoo use?</summary>

PostgreSQL.

</details>

### Step 7: using Odoo

- **Install an app**: home menu, Applications, pick the app, Install, Confirm.
- **Import**: in the app, Favourites, Import records. **Export**: list view, select, Export all.
- **Add a contact**: Create, choose Individual or Company, fill in, Save.

The **CRM** keeps every contact with clients. A **lead** becomes a **qualified lead** (prospect), then moves through the **pipeline** stages until it is won.

<details><summary>Try it: what is a qualified lead called in French?</summary>

Un prospect.

</details>

### Step 8: the sales and purchase flows

**Sales:** CRM opportunity → quotation → sales order → delivery → invoice → payment → accounting entry.

**Purchases**, the mirror: request for quotation → purchase order → receipt → invoice → payment → accounting entry.

A **down payment** can be invoiced from the confirmed quotation, as a percentage or a fixed amount, before the final invoice.

<details><summary>Try it: what comes right after a confirmed quotation in the sales flow?</summary>

The sales order, which allows the delivery.

</details>

### Exam recipe: "define an ERP and its principles"

1. Definition: functional modules linked to a single database, the backbone of the company. Give the French name PGI.
2. Principle 1: compatible modules on one shared database.
3. Principle 2: a workflow engine that propagates data.
4. Add the result: data entered once, shared in real time, no redundancy.

### Exam recipe: "write the flow"

1. Sales or purchases? Sales has a delivery, purchases have a receipt.
2. Start from the first document: opportunity (sales) or request for quotation (purchases).
3. Write the chain with arrows, and end with payment and the accounting entry.
4. If there is a down payment, compute it from the confirmed quotation's total.

### Exam-style exercise, solved slowly

**Exercise.** A small company keeps sales in one program, stock in a spreadsheet and accounting in another program. It plans to move to Odoo.

1. Give two problems of the current situation and how an ERP solves them.
2. Define an ERP and give its two principles.
3. Is Odoo proprietary or open source? What should the company still budget for?
4. Name Odoo's three components and its database.
5. The company buys 200 boxes from a supplier. Write the purchase flow in Odoo.

**Solution.**

1. **Problems.** The same product is typed in three places, which wastes time and causes typing errors. The three copies end up different, so the figures cannot be analysed. With an ERP, each piece of data is entered once in a single database and shared in real time.

2. **Definition.** An ERP (PGI) is a group of functional modules linked to a single database. Principle 1: independent but compatible modules on one shared database. Principle 2: a workflow engine propagates each recorded piece of data to the modules that need it.

3. **Type.** Odoo is open source, so there is no licence to buy. The company should still budget for maintenance and technical support.

4. **Components.** odoo-server, odoo-client and odoo-web. The data is stored in PostgreSQL.

5. **Purchase flow.** Request for quotation → purchase order → receipt of the 200 boxes → invoice → payment → accounting entry.

**Answer:** duplicate typing and inconsistent data are solved by one shared database. Odoo is open source but needs a support budget, and the purchase goes from request for quotation to accounting entry.

### Remember this

- ERP = PGI = functional modules on one single database.
- Two principles: compatible modules on a shared database, and a workflow engine.
- Three tiers: presentation, applications, database.
- Odoo: 2005, Belgium, Fabien Pinckaers, open source. odoo-server, odoo-client, odoo-web, PostgreSQL.
- Sales: opportunity, quotation, order, delivery, invoice, payment, accounting entry. Purchases: request for quotation, order, receipt, invoice, payment, entry.

## Key points

- ERP = PGI = functional modules on one single database. The backbone of the company.
- Two principles: compatible modules on a shared database, and a workflow engine that propagates data.
- Three tiers: presentation, applications, database.
- Enter once, share everywhere, in real time.
- Proprietary (SAP, Oracle: licence) versus open source (Odoo: no licence, pay support).
- Odoo: 2005, Belgium, Fabien Pinckaers. odoo-server with PostgreSQL, odoo-client, odoo-web.
- Sales: opportunity, quotation, order, delivery, invoice, payment, accounting entry.

## Cards

Q: What does ERP stand for, and its French name?
A: Enterprise Resource Planning. In French: PGI, Progiciel de Gestion Intégré.

Q: Course definition of an ERP?
A: A group of functional modules linked to a single database.

Q: The two fundamental principles of an ERP?
A: Independent but compatible modules on one shared database, and a workflow engine that propagates recorded data to the modules that need it.

Q: The three tiers of ERP architecture?
A: Presentation, applications, database.

Q: What problems did ERPs solve?
A: Repeated typing of the same data, typing errors, and inconsistent data across unconnected programs.

Q: Proprietary versus open-source ERP?
A: Proprietary needs a paid licence (SAP, Oracle). Open source has no licence cost, but maintenance and support must be paid (Odoo).

Q: Who founded Odoo, when and where?
A: Fabien Pinckaers, in 2005, in Belgium. It was called Tiny ERP, then OpenERP.

Q: Odoo's three technical components?
A: odoo-server (data in PostgreSQL), odoo-client, odoo-web.

Q: What does an Odoo module contain?
A: Python code and XML files defining data structures, forms, reports, menus, procedures and dashboards.

Q: What does the CRM module manage?
A: All interactions with leads, qualified prospects and existing clients, with a pipeline of opportunities.

Q: Order of the Odoo sales flow?
A: Opportunity, quotation, sales order, delivery, invoice, payment, accounting entry.

Q: What is a down payment invoice (acompte)?
A: An invoice for part of the amount (percentage or fixed) made from a confirmed quotation, before the final invoice.

## Quiz

### Which database does odoo-server use?
- [ ] MySQL
- [x] PostgreSQL
- [ ] Oracle

### What propagates a recorded piece of data to the other modules?
- [x] The workflow engine
- [ ] The presentation tier
- [ ] The licence
> This is the second fundamental principle.

### Which ERP is open source?
- [ ] SAP
- [ ] Microsoft Dynamics NAV
- [x] Odoo

### In the sales flow, what comes right after the quotation is confirmed?
- [ ] Payment
- [x] Sales order
- [ ] Accounting entry

## Practice

1. A company uses separate programs for sales, stock and accounting. Explain three problems and how an ERP solves them.
   <details><summary>Solution</summary>

   The same client and product data is typed several times, which wastes time. Typing errors make the data differ between programs. Information from unconnected programs is inconsistent, so analysis fails. An ERP keeps one database: data is entered once, spread automatically by the workflow engine, and everyone sees the same version in real time.

   </details>
