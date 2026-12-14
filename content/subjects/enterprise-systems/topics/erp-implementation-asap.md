---
id: erp-implementation-asap
title: Implementing an ERP and the ASAP method (chapter 4)
lang: en
minutes: 25
tags: [erp, implementation, asap, sap]
prereqs: [erp-odoo, project-management]
sources:
  - title: Chapitre 4, implémentation d’un ERP dans une organisation
    url: https://drive.google.com/file/d/1D9q1JtXHyYWlhxGa-GlIrmcksdatzwvZ/view
  - title: Résumé du cours, questions-réponses
    url: https://drive.google.com/file/d/1bIqH3lM0ookr7RY9keSttvBhhNSWPscG/view
---

## Learn

### What an ERP project changes

An ERP implementation touches **10 to 20% of the staff**. Its problems are change management, adapting to occasional users, more transactions, scattered information (hence new interfaces) and above all **fit to the needs**.

The needs of the organisation and the functions of the ERP only partly **overlap**.

### Four engineering problems

1. Grasp the **conceptual mismatch** between levels.
2. Analyse the **correlation** between the organisation's needs and the ERP's functions.
3. **Model the fitness** relation of the planned solution.
4. **Refine** this relation and **evaluate its quality**.

### Needs-driven versus ERP-driven

| | Driven by the company's needs | Driven by the ERP (PGI) |
| --- | --- | --- |
| Description | High level | Low level |
| Orientation | Goals and strategy | Functions of the tool |
| Vision | Global | Local |
| Wanted by | Every business actor | The vendor and the integrators |
| Result | A system that fits the needs exactly | The standard functions of the ERP |
| How | Classic approach | Simple **parameter setting and configuration**, avoiding new developments for the organisation's specifics |

### Other difficulties

- **Scope**: the functional and organisational scope is fuzzy, so it drifts. Typically a module is added, a new company joins, or a better function is added.
- **Specific developments** are unavoidable: data transition, reporting, interfaces, personalisation, plus adapting the organisation.

So **"zero specific development" is an illusion.**

Project actors include steering, sponsors, consultants, the client, technical staff, training, change management and security.

### Implementation methods

Several firms offer methods: **ASAP** (SAP), Implex (Intentia), Rapid RE (Gateway Consulting), Fast Track (Deloitte & Touche), Total Solution and Accelerated Migration (Ernst & Young).

Classic strategies: **big bang** (everything at once), **incremental** ("by batch"), or optimising the existing version.

### ASAP: five phases

ASAP fits a life cycle of analysis, implementation and continuous improvement.

<figure class="fig">
<svg viewBox="0 0 340 303" role="img" aria-label="The five ASAP phases">
<rect class="f-a" x="50" y="4" width="240" height="35" rx="6"/>
<text class="" x="170" y="27.1">1. Project preparation</text>
<path class="f-line" d="M170.0,39.0 L170.0,60.0"/>
<polygon class="f-head" points="170.0,69.0 164.0,58.0 176.0,58.0"/>
<rect class="f-a" x="50" y="69" width="240" height="35" rx="6"/>
<text class="" x="170" y="92.1">2. Business blueprint</text>
<path class="f-line" d="M170.0,104.0 L170.0,125.0"/>
<polygon class="f-head" points="170.0,134.0 164.0,123.0 176.0,123.0"/>
<rect class="f-a" x="50" y="134" width="240" height="35" rx="6"/>
<text class="" x="170" y="157.1">3. Realisation</text>
<path class="f-line" d="M170.0,169.0 L170.0,190.0"/>
<polygon class="f-head" points="170.0,199.0 164.0,188.0 176.0,188.0"/>
<rect class="f-a" x="50" y="199" width="240" height="35" rx="6"/>
<text class="" x="170" y="222.1">4. Final preparation</text>
<path class="f-line" d="M170.0,234.0 L170.0,255.0"/>
<polygon class="f-head" points="170.0,264.0 164.0,253.0 176.0,253.0"/>
<rect class="f-a" x="50" y="264" width="240" height="35" rx="6"/>
<text class="" x="170" y="287.1">5. Go live and support</text>
</svg>
</figure>
<p class="caption">The five ASAP phases in order.</p>

| Phase | Main work | Deliverables |
| --- | --- | --- |
| **1. Project preparation** (construction) | Initial planning with milestones, scope, team organisation, project procedures, training of participants, kick-off meeting, technical needs, quality control | **Project charter** (goals, resources, schedule, budget, KPIs, organisation and committees) and **change management charter** |
| **2. Business blueprint** (conception générale) | Company structure, analysis and definition of business processes, system environment. Tools: Q&Adb, **ARICE** | The **blueprint** document and worksheets: OSL, BPML, DL, AL |
| **3. Realisation** | Initial and final configuration, specific developments (ABAP, interfaces), integration tests, quality control. Tool: Implementation Guide | Business scenario summaries, operating mode per transaction (MOT), configuration and test plan, development programme, end-user training material |
| **4. Final preparation** (préparation du démarrage) | Detailed planning of the switch to production, cutover, system administration | **Load and volume tests**, detailed **cutover plan**, end-user **training material**, technical **operations manual** |
| **5. Go live and support** | Support on the live system, end of project | **Performance report** of the system in production |

**ARICE** = **A**uthorization, **R**eports, **I**nterfaces, **C**onversions, **E**xtensions.

Blueprint worksheets:

- **OSL**: Organisational Structure List.
- **BPML**: Business Process Master List.
- **DL**: Development List.
- **AL**: Authorization List.

<details><summary>Check yourself</summary>

Which phase delivers the project charter, and which delivers the cutover plan?

The project charter comes from phase 1, project preparation. The cutover plan comes from phase 4, final preparation.

</details>

## Key points

- An ERP project touches 10–20% of the staff. Fit to needs is the core problem.
- Four problems: conceptual mismatch, needs/functions correlation, model the fitness, refine and evaluate it.
- Needs-driven: high level, global, goals. ERP-driven: low level, local, configuration only.
- "Zero specific" is an illusion: scope drift and unavoidable developments.
- ASAP: preparation, blueprint, realisation, final preparation, go live.
- ARICE: Authorization, Reports, Interfaces, Conversions, Extensions.

## Cards

Q: What share of staff does an ERP implementation touch?
A: 10 to 20%.

Q: The four engineering problems of ERP fit?
A: Grasp the conceptual mismatch, analyse needs/functions correlation, model the fitness relation, refine it and evaluate its quality.

Q: Needs-driven versus ERP-driven approach?
A: Needs-driven: high level, goals and strategy, global vision. ERP-driven: low level, tool functions, local vision.

Q: Why do vendors prefer the ERP-driven approach?
A: It installs standard functions by simple configuration, without developing specific functions.

Q: Why is "zero specific" an illusion?
A: Scope drifts, and data transition, interfaces, personalisation and reporting always need specific work.

Q: The five ASAP phases?
A: Project preparation, business blueprint, realisation, final preparation, go live and support.

Q: Two deliverables of ASAP phase 1?
A: The project charter and the change management charter.

Q: What does ARICE stand for?
A: Authorization, Reports, Interfaces, Conversions, Extensions.

Q: Deliverables of ASAP phase 4?
A: Load and volume tests, detailed cutover plan, end-user training material, technical operations manual.

Q: The only deliverable of the last ASAP phase?
A: The performance report of the system in production.

Q: What do OSL and BPML stand for?
A: Organisational Structure List and Business Process Master List.

## Quiz

### ARICE is a tool of which ASAP phase?
- [ ] Project preparation
- [x] Business blueprint
- [ ] Go live
> It lists what must be specified during general design.

### Which approach gives a local, function-oriented vision?
- [ ] Needs-driven
- [x] ERP-driven
> It starts from the tool's functions.

### The cutover plan is delivered in:
- [ ] Phase 2
- [ ] Phase 3
- [x] Phase 4

### Which method belongs to SAP?
- [x] ASAP
- [ ] Fast Track
- [ ] Implex
> Fast Track is Deloitte's. Implex is Intentia's.

## Practice

1. A consultant promises "Odoo standard, zero specific development". Give two reasons to doubt it.
   <details><summary>Solution</summary>

   First, the scope will drift: modules or companies are often added during the project. Second, some work is always specific: moving the old data, interfaces with other systems, personalisation and reports. The course says "zero specific" is an illusion.

   </details>
