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

### Worked example: place deliverables and ARICE items

**Task** (exam style): a textile company implements SAP with ASAP. (a) Place each deliverable in its phase: cutover plan, project charter, BPML, performance report, operating mode per transaction (MOT). (b) Classify each piece of work under one ARICE letter.

**Part (a).** Go through the phases in order and ask what each one produces.

| Deliverable | Phase | Why |
| --- | --- | --- |
| Project charter | 1. Project preparation | It fixes goals, resources, schedule, budget, KPIs and committees before anything else |
| BPML | 2. Business blueprint | It lists the business processes, one of the blueprint worksheets |
| MOT | 3. Realisation | It describes how each configured transaction is used |
| Cutover plan | 4. Final preparation | It plans the switch to production |
| Performance report | 5. Go live and support | It measures the system once it runs in production |

**Part (b).** Read each letter of ARICE and match the work to it.

| Work | ARICE |
| --- | --- |
| Decide who may approve a purchase order | **A**uthorization |
| A monthly sales report per region | **R**eports |
| Link SAP with the bank's system | **I**nterfaces |
| Move 5,000 client records from the old software | **C**onversions |
| Add a field that standard SAP does not have | **E**xtensions |

**Answer:** charter 1, BPML 2, MOT 3, cutover plan 4, performance report 5. The five pieces of work are A, R, I, C and E in that order.

### Common mistakes

- **Swapping phases 4 and 5.** Phase 4, final preparation, plans the switch (cutover plan, load tests). Phase 5 is the live system and its performance report.
- **Putting ARICE in realisation.** ARICE is a tool of phase 2, the business blueprint. The specific developments it lists are built in phase 3.
- **Reading the C of ARICE as "configuration".** It means conversions, moving data from the old system.
- **Writing "zero specific development" as a goal you can reach.** The course calls it an illusion: data transition, reports, interfaces and personalisation always need some work.
- **Mixing the two approaches.** Needs-driven is high level, global and wanted by the business actors. ERP-driven is low level, local and pushed by the vendor and integrators.
- **Calling ASAP a strategy.** ASAP is a method by SAP. Big bang and incremental are strategies.

### In one sentence

An ERP project closes the gap between needs and standard functions, and ASAP runs it in five phases, with ARICE listing the specific work.

## Learn (beginner)

### What you will be able to do

- Say why installing an ERP is hard, and why "zero specific" never happens.
- Compare the needs-driven and the ERP-driven approaches.
- Name the implementation methods and the strategies.
- Give the five ASAP phases in order, with their main deliverables.
- Expand ARICE, OSL, BPML, DL and AL.

### Step 1: why an ERP project is hard

An ERP project touches **10 to 20% of the staff**. People change their habits, occasional users must cope, there are more transactions, and new interfaces are needed.

The biggest problem is **fit**. Picture two circles: what the company needs, and what the ERP offers. They only **partly overlap**. The project is the work of closing that gap.

<details><summary>Try it: what share of the staff does an ERP project touch?</summary>

10 to 20%.

</details>

### Step 2: four engineering problems

To close the gap, the course lists four problems, in order:

1. Grasp the **conceptual mismatch** between the levels.
2. Analyse the **correlation** between the needs and the ERP's functions.
3. **Model the fitness** of the planned solution.
4. **Refine** that fit and **evaluate** its quality.

Read them as: see the gap, compare, model, improve.

<details><summary>Try it: which problem comes right after "grasp the conceptual mismatch"?</summary>

Analyse the correlation between the organisation's needs and the ERP's functions.

</details>

### Step 3: start from the needs or from the ERP?

| | Needs-driven | ERP-driven |
| --- | --- | --- |
| Level | High | Low |
| Looks at | Goals and strategy | The tool's functions |
| Vision | Global | Local |
| Wanted by | The business actors | The vendor and integrators |
| Gives | A system that fits the needs exactly | The ERP's standard functions, by configuration only |

The ERP-driven way is cheaper, because it only sets parameters. The needs-driven way fits better.

<details><summary>Try it: which approach has a local vision?</summary>

The ERP-driven approach.

</details>

### Step 4: "zero specific" is an illusion

Two things break the dream of a pure standard ERP:

- **The scope drifts.** It is fuzzy at the start, so a module is added, another company joins, or a better function appears.
- **Some development is unavoidable**: moving the old data, reports, interfaces, personalisation, and adapting the organisation.

<details><summary>Try it: give two kinds of unavoidable specific work.</summary>

Any two of: data transition, reporting, interfaces, personalisation.

</details>

### Step 5: methods and strategies

A **method** is a firm's way of running the project. **ASAP** belongs to SAP. Others: Implex (Intentia), Rapid RE (Gateway Consulting), Fast Track (Deloitte & Touche), Total Solution and Accelerated Migration (Ernst & Young).

A **strategy** says how much goes live at once: **big bang** (everything together), **incremental** (by batches), or optimising the existing version.

<details><summary>Try it: is big bang a method or a strategy?</summary>

A strategy.

</details>

### Step 6: the five ASAP phases

Think of moving house: plan the move, draw the new layout, set up the rooms, pack and test the truck, then live there.

1. **Project preparation**: plan, set the scope, organise the team, hold the kick-off meeting. Gives the **project charter** and the **change management charter**.
2. **Business blueprint**: describe the company structure and the business processes. Tools: Q&Adb and **ARICE**. Gives the **blueprint** and the worksheets OSL, BPML, DL, AL.
3. **Realisation**: configure the system, build the specific developments (ABAP, interfaces), run integration tests. Gives the configuration and test plan, the MOT and training material.
4. **Final preparation**: plan the switch to production. Gives **load and volume tests**, the **cutover plan**, end-user training material and the **operations manual**.
5. **Go live and support**: support the live system and close the project. Gives the **performance report**.

<details><summary>Try it: in which phase is the kick-off meeting held?</summary>

Phase 1, project preparation.

</details>

### Step 7: the abbreviations

- **ARICE**: Authorization, Reports, Interfaces, Conversions, Extensions. It lists the specific work, in phase 2.
- **OSL**: Organisational Structure List.
- **BPML**: Business Process Master List.
- **DL**: Development List.
- **AL**: Authorization List.

<details><summary>Try it: what does the C of ARICE stand for?</summary>

Conversions: moving data from the old system into the ERP.

</details>

### Exam recipe: "give the ASAP phases"

1. Write the five names in order: preparation, blueprint, realisation, final preparation, go live and support.
2. Under each, put its key deliverable: charter, blueprint, configuration and tests, cutover plan, performance report.
3. Mention ARICE in phase 2 if there is room.

### Exam recipe: "what are the difficulties of an ERP project?"

1. Fit to the needs: needs and functions only partly overlap.
2. The four engineering problems: mismatch, correlation, model, refine.
3. Scope drift.
4. Unavoidable specific developments, so "zero specific" is an illusion.

### Exam-style exercise, solved slowly

**Exercise.** A food company chooses SAP. The integrator promises "standard SAP, zero specific development, live in six months".

1. Give the five ASAP phases in order.
2. In which phase is ARICE used, and what does it stand for?
3. Name two deliverables of phase 1 and two of phase 4.
4. Comment on the promise "zero specific development".
5. Which approach does the integrator follow: needs-driven or ERP-driven? Give two features of it.

**Solution.**

1. **Phases.** Project preparation, business blueprint, realisation, final preparation, go live and support.

2. **ARICE.** In phase 2, the business blueprint. It stands for Authorization, Reports, Interfaces, Conversions, Extensions.

3. **Deliverables.** Phase 1: the project charter and the change management charter. Phase 4: the cutover plan and the load and volume tests (also the training material and the operations manual).

4. **The promise.** It is an illusion. The scope will drift, for example when a module is added. The company's old data must be converted, and reports and interfaces are almost always needed.

5. **Approach.** ERP-driven: only parameter setting and configuration. It is low level and local, and it is the approach the vendor and integrators want.

**Answer:** five phases from preparation to go live, ARICE in the blueprint, charter and change charter in phase 1, cutover plan and load tests in phase 4, and an ERP-driven promise that ignores scope drift and unavoidable specific work.

### Remember this

- Fit to needs is the core problem: needs and ERP functions only partly overlap.
- Needs-driven: high level, global. ERP-driven: low level, local, configuration only.
- "Zero specific" is an illusion.
- ASAP: preparation, blueprint, realisation, final preparation, go live.
- ARICE: Authorization, Reports, Interfaces, Conversions, Extensions, in the blueprint.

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
