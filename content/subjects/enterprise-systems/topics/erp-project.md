---
id: erp-project
title: Managing an ERP project
lang: en
minutes: 25
tags: [erp, project, sdlc, methodology]
prereqs: [choosing-erp]
---

## Learn

### SDLC in short

The **SDLC** (Software Development Life Cycle) describes all the steps to build software, from the idea to maintenance:

1. Planning (objectives, cost, time, risks).
2. Requirements analysis (functional and non functional needs, specification document).
3. Design (architecture, database, user interface, technologies).
4. Development (coding, integrating modules).
5. Tests (unit tests per module, integration tests of the whole).
6. Deployment (installation, production, training).
7. Maintenance.

### ERP is not the SDLC

An ERP project follows a **package based approach**:

- the company adopts an existing, tested software instead of building from zero;
- it adapts mostly to the standard processes of the ERP (purchases, sales, HR, stock, accounting);
- it only makes light adjustments: configuration and parameters.

Why: saves time, higher reliability, lower cost, easier maintenance, standard updates. A plain linear SDLC is not enough for an ERP.

### The five phases of the ERP life cycle

| Phase | Content |
| --- | --- |
| 1. Study | Understand needs, goals and constraints for each module. Analyse current processes. End with a **specification** (cahier des charges): inventory of the current state, name a reference team, define the need |
| 2. Choice of solution | Choose an integrator and a solution, and the deployment mode |
| 3. Design and configuration | General design, detailed design, realisation (customisation, process definition, integration with existing systems) |
| 4. Deployment | Update the infrastructure, deploy, test and parameterise. Data is migrated and users are trained |
| 5. Operation | Daily use. Train users, add modules, update the ERP, optimise continuously |

<figure class="fig">
<svg viewBox="0 0 340 303" role="img" aria-label="The steps of an ERP project">
<rect class="f-a" x="50" y="4" width="240" height="35" rx="6"/>
<text class="" x="170" y="27.1">Study</text>
<path class="f-line" d="M170.0,39.0 L170.0,60.0"/>
<polygon class="f-head" points="170.0,69.0 164.0,58.0 176.0,58.0"/>
<rect class="f-a" x="50" y="69" width="240" height="35" rx="6"/>
<text class="" x="170" y="92.1">Choice of solution</text>
<path class="f-line" d="M170.0,104.0 L170.0,125.0"/>
<polygon class="f-head" points="170.0,134.0 164.0,123.0 176.0,123.0"/>
<rect class="f-a" x="50" y="134" width="240" height="35" rx="6"/>
<text class="" x="170" y="157.1">Design and configuration</text>
<path class="f-line" d="M170.0,169.0 L170.0,190.0"/>
<polygon class="f-head" points="170.0,199.0 164.0,188.0 176.0,188.0"/>
<rect class="f-a" x="50" y="199" width="240" height="35" rx="6"/>
<text class="" x="170" y="222.1">Deployment</text>
<path class="f-line" d="M170.0,234.0 L170.0,255.0"/>
<polygon class="f-head" points="170.0,264.0 164.0,253.0 176.0,253.0"/>
<rect class="f-a" x="50" y="264" width="240" height="35" rx="6"/>
<text class="" x="170" y="287.1">Operation</text>
</svg>
</figure>

### Implementation strategies

| Strategy | Idea | Result |
| --- | --- | --- |
| Comprehensive | Full, deep use of the ERP, big changes in the processes | Most costly and slowest, highest functionality and customisation |
| Middle of the road (hybrid) | Balance customisation and standard functions | Good compromise of flexibility and cost |
| Vanilla | Light, almost no customisation. The company aligns its processes with the standard | Faster and cheaper, but processes must change |

**Fit to standard** means the company adapts its processes to the ERP's standard instead of customising the software. It is the idea behind the vanilla approach and SAP Activate.

### What is an implementation methodology?

It gives a common framework and language, transparency, structured work and real use of the tools. Examples:

- **ASAP** (Accelerated SAP): five phases, based on the V cycle. Preparation, analysis (AS-IS, TO-BE, gap analysis), realisation, final preparation (acceptance tests, training, data migration), go live and support.
- **SAP Activate**: the recent hybrid (agile and classic) method based on fit to standard. Seven phases: discover, prepare (project launch), explore, realise, deploy, run, optimise.
- **OIM** (Odoo Implementation Methodology): progressive, module by module, close to standard Odoo, suited to SMEs. Planning, requirement analysis, configuration, training, tests and validation, data migration, go live, post implementation support.
- **TARGET** (for Baan): initiation, mapping, pilot, realisation, migration.
- **Fast Track**: accelerated, focused on critical functions. Framing and planning, vision, as-is modelling, redesign, configuration, test and delivery.
- **Big Bang**: the whole organisation switches at once. Used in small firms or simple processes.
- **IMPLEX** (by TCS): positioning, design, configuration, implementation, start up.
- **Hybrid**: a mix of methods according to the project.

### Success factors and risks

These come from general ERP practice, not from the slides. They are: strong management support, clear goals, an experienced reference team, user training, good data migration, and managing resistance to change. Typical challenges are resistance to change, high cost and insufficient training.

## Learn (beginner)

### Two ways to get a house

- **Build it from zero**. You design, draw plans, build, test. That is the SDLC for custom software.
- **Buy a ready flat and decorate**. The walls exist. You choose paint and furniture. That is the **package** approach of an ERP.

The second is faster, cheaper and safer. But you live in a flat designed by someone else, so you adapt to the flat more than the flat adapts to you.

### The five steps as a story

1. **Study**: what do we really need? Write it in a document.
2. **Choice**: pick the ERP and the company that installs it.
3. **Configure**: set the ERP to match our needs.
4. **Deploy**: move the data, train people, go live.
5. **Operate**: use it daily, add modules, update, improve.

### Three speeds

- **Comprehensive**: use everything, change a lot. Slow, costly, powerful.
- **Vanilla**: plain vanilla ice cream, no toppings. Fast and cheap, but you change your habits.
- **Middle of the road**: a bit of both.

### Methods are just recipes

ASAP, Activate and OIM are recipes for installing an ERP. ASAP and Activate come from SAP, OIM comes from Odoo. Big Bang is the "everyone switches on the same day" recipe, like moving the whole school to a new building over one weekend.

### Check yourself

List the steps of the SDLC.

<details><summary>Answer</summary>

Planning, requirements analysis, design, development, tests, deployment, maintenance.

</details>

### In one sentence

An ERP project is a package based project in five phases (study, choice, configuration, deployment, operation), done with a strategy and a method that fit the company.

## Key points

- SDLC: planning, analysis, design, development, tests, deployment, maintenance.
- ERP uses a package approach: adopt, adapt to the standard, light adjustments.
- Five phases: study, choice, design and configuration, deployment, operation.
- Study ends in a specification document.
- Strategies: comprehensive, middle of the road, vanilla.
- Fit to standard: adapt the company to the ERP.
- Methods: ASAP (5 phases), Activate (7), OIM (8), TARGET, Fast Track, Big Bang, IMPLEX, hybrid.

## Cards

Q: What does SDLC stand for and what is it?
A: Software Development Life Cycle: all steps to create software from the idea to maintenance.

Q: List the steps of the SDLC.
A: Planning, requirements analysis, design, development, tests, deployment, maintenance.

Q: What is the package based approach?
A: Adopt an existing ERP, adapt the company mostly to its standard processes, and only make light adjustments.

Q: Why does an ERP follow a package approach?
A: Time saved, better reliability, lower cost, easy maintenance, standard updates.

Q: Five phases of the ERP life cycle?
A: Study, choice of solution, design and configuration, deployment, operation.

Q: What ends the study phase?
A: The specification (cahier des charges) for vendors and integrators.

Q: Three ERP implementation strategies?
A: Comprehensive, middle of the road (hybrid), vanilla.

Q: What is the vanilla strategy?
A: Light implementation with little customisation: align the company processes with the standard ERP.

Q: What does Fit to Standard mean?
A: The company adapts its processes to the ERP standard instead of customising the software.

Q: What is an ERP implementation methodology?
A: A framework and common language to structure the work, with transparency and real use of tools.

Q: Name three ERP implementation methodologies.
A: ASAP, SAP Activate and OIM (also TARGET, Fast Track, Big Bang, IMPLEX).

Q: Phases of ASAP?
A: Preparation, analysis (AS-IS, TO-BE, gaps), realisation, final preparation, go live and support.

Q: What is the Big Bang method?
A: One massive deployment across the whole organisation at once, used in small firms or simple processes.

Q: Differences between ERP life cycle and SDLC?
A: ERP is package based, adapts to standards and focuses on selection, configuration and deployment. The SDLC builds software from zero and is mostly linear.

## Quiz

### What is the Fit to Standard approach?
- [ ] Customise the ERP for every process
- [x] Adapt the company processes to the ERP standard
- [ ] Build the ERP from scratch
> The ERP is kept near standard.

### Which phase ends with the specification document?
- [x] Study
- [ ] Deployment
- [ ] Operation
> It is given to vendors and integrators.

### Which strategy needs the least customisation?
- [ ] Comprehensive
- [ ] Middle of the road
- [x] Vanilla
> Vanilla follows the standard.

### Who created OIM?
- [ ] SAP
- [x] Odoo
- [ ] Oracle
> Odoo Implementation Methodology.

### How many phases has SAP Activate?
- [ ] Five
- [x] Seven
- [ ] Eight
> Discover, prepare, explore, realise, deploy, run, optimise.

### Big Bang is best for...
- [x] Small companies with simple processes
- [ ] Very large groups with complex processes
- [ ] Companies that refuse any change
> Everything switches at once, so it is risky for complex cases.

## Practice

1. Give three differences between the ERP life cycle and the SDLC.
   <details><summary>Solution</summary>

   The ERP adopts an existing package, while the SDLC builds from zero. The ERP adapts the company to standard processes, while the SDLC builds what is specified. The ERP stresses selection, configuration and user training, and goes on in operation with continuous evolution, while the SDLC is mostly linear and ends in maintenance.

   </details>

2. Explain the main steps of an ERP implementation project.
   <details><summary>Solution</summary>

   Study (needs and specification), choice of solution and integrator, design and configuration (general design, detailed design, realisation), deployment (infrastructure, data migration, tests, training), and operation (use, add modules, update, optimise).

   </details>
