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

```mermaid
flowchart LR
  B[Web browser] -- HTTP/HTTPS --> W[odoo-web]
  G[odoo-client] -- XML-RPC --> S[odoo-server<br/>ORM]
  W --> S
  S --> D[(PostgreSQL)]
```
<p class="caption">Clients talk to the server, which stores everything in PostgreSQL through an ORM.</p>

A **module** is a folder with a predefined structure. It holds **Python code** (business objects, the ORM, workflows, wizards, reports) and **XML files** (views, menus, actions, data, demo). Views can be form, tree (list), graph, calendar, Gantt or diagram.

### Using Odoo

- Create an account on odoo.com, then create a database and open the apps.
- **Install an app**: home menu, Applications, pick the app, Install, then Confirm.
- **Import**: in the app, Favourites, then Import records. **Export**: list view, select, Export all.
- **Contacts**: Create, choose Individual or Company, fill in, Save.

**CRM** (Customer Relationship Management, GRC in French) centralises every interaction with clients: **leads** (pistes), **qualified leads** (prospects) and existing clients. Its **pipeline** moves each opportunity through stages (New, Qualified, Proposition…) until it is won.

### The sales and purchase flows

```mermaid
flowchart LR
  A[CRM<br/>opportunity] --> B[Quotation<br/>devis] --> C[Sales order] --> D[Delivery order] --> E[Invoice] --> F[Payment] --> G[Accounting entry]
```
<p class="caption">Sales: from the CRM opportunity to the accounting entry.</p>

- A **quotation** is made when a commercial proposal is accepted. It is emailed to the client, then confirmed into a sales order, which allows delivery.
- The **invoice** is created once the quotation is confirmed. It is confirmed and posted after delivery and payment. The opportunity is then paid and won.
- A **down payment** (acompte) can be invoiced before the final invoice, as a percentage or a fixed amount, from the confirmed quotation.

Purchases follow the mirror path: request for quotation → purchase order → receipt → invoice → payment → accounting entry.

<details><summary>Check yourself</summary>

Why does a single database matter more than the number of modules?

Because it is what lets data be entered once and shared everywhere in real time, without redundancy or inconsistency.

</details>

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
