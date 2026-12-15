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

### ERP life cycle versus SDLC, side by side

The 2026 exam asked for "the main differences between the ERP life cycle and the SDLC". This table gives four, and three are enough for full marks.

| | SDLC | ERP life cycle |
| --- | --- | --- |
| Starting point | Build the software from zero | Adopt an existing, tested package |
| Who adapts | The software is built to the specification | The company mostly adapts to the standard processes |
| Main work | Design and code | Select, configure, migrate data, train users |
| Shape | Mostly linear, ends in maintenance | Goes on in operation: updates, new modules, optimisation |

<details><summary>Check yourself: in which of the two does "choosing an integrator" appear?</summary>

In the ERP life cycle, in phase 2 (choice of solution). The SDLC has no such step, since the team builds the software itself.

</details>

### Picking a strategy for a case

The course defines each strategy by its cost, its speed and how much it changes. Use those three words to pick one for a company described in a question.

| If the case says... | Pick | Because |
| --- | --- | --- |
| Large group, big budget, wants every function and accepts deep change | Comprehensive | It gives the highest functionality and customisation, at the highest cost and time |
| Small firm, tight budget or deadline, standard processes | Vanilla | It is the fastest and cheapest. The firm follows the standard (Fit to Standard) |
| A mix: some special needs, a medium budget | Middle of the road | It balances customisation and standard functions |

Matching a case to a strategy is reasoning from these definitions. The slides do not give a list of cases.

<details><summary>Check yourself: a 25-person shop has three months and a small budget. Which strategy?</summary>

Vanilla. It is the fastest and cheapest, and a small shop can follow the standard processes.

</details>

### Key success factors, explained

The exam asks to "explain", so give each factor with its reason. As said above, these come from general ERP practice, not from the slides.

1. **Management support**: the project changes how every department works, so it needs the boss's decisions and budget.
2. **Clear goals and scope**: a written scope stops the project from growing without end.
3. **A reference team**: users who know the processes make the right configuration choices.
4. **A methodology**: ASAP, Activate or OIM gives phases, deliverables and a common language.
5. **User training**: an ERP that people cannot use is not used.
6. **Clean data migration**: wrong data from the old system gives wrong results in the new one.
7. **Change management**: explain and support, to reduce resistance to change.

### Worked example: an ERP project for a medicine distributor

**Task** (2026 exam style): MediDist distributes medicines. It has 60 employees, four months and a limited budget. It chooses Odoo.

1. Name and explain the three implementation strategies, then pick one for MediDist.
2. What does Fit to Standard mean for MediDist?
3. Define an implementation methodology and name the one that fits Odoo.
4. Give three differences between MediDist's ERP life cycle and an SDLC.
5. Give the main steps of the project.
6. Give four key success factors.

**Step 1: strategies.** Comprehensive uses the ERP fully with big process changes: costly and slow. Middle of the road balances customisation and standard functions. Vanilla is light, with little customisation: fast and cheap. MediDist has four months and a small budget, so **vanilla** fits.

**Step 2: Fit to Standard.** MediDist changes its own ways of working to follow Odoo's standard sales, stock and invoicing flows, instead of paying for custom code.

**Step 3: methodology.** A methodology is a framework and a common language that structures the work and makes it transparent. For Odoo, it is **OIM** (Odoo Implementation Methodology).

**Step 4: differences.** MediDist adopts an existing package, while an SDLC builds from zero. It adapts to Odoo's standard, while an SDLC builds to a specification. Its life cycle goes on after go live, with updates and new modules.

**Step 5: steps.** Study (needs and specification), choice (Odoo and an integrator), design and configuration, deployment (data migration, tests, training), operation.

**Step 6: success factors.** Management support, a clear scope that fits four months, user training, and clean migration of the medicine and client lists.

**Check the result.** Each answer is tied to a fact of the case: four months and a small budget led to vanilla, Odoo led to OIM. The steps are in the right order: study comes before choice.

### Common mistakes

- **Listing ASAP, Activate or OIM as strategies.** They are methodologies. The three strategies are comprehensive, middle of the road and vanilla.
- **Mixing up "big bang".** Last year's course lists Big Bang among methods. This year's chapter 4 calls big bang and incremental deployment strategies. Say what it does: everyone switches on the same day.
- **Saying Fit to Standard means customising the ERP.** It is the opposite: the company adapts to the ERP.
- **Putting the choice before the study.** The study ends with the specification, which is then sent to vendors and integrators.
- **Ending the ERP life cycle at deployment.** Operation is a phase: daily use, updates, new modules.
- **Giving SAP Activate five phases.** ASAP has five. Activate has seven.
- **Listing success factors without a reason.** The question says "explain", so add why each one matters.

### In one sentence

An ERP project adopts a package and runs in five phases. It needs a strategy matched to the company, a methodology such as ASAP or OIM, and key success factors.

## Learn (beginner)

### What you will be able to do

- Give three differences between the ERP life cycle and the SDLC.
- Give the five phases of an ERP project in order, with what each one does.
- Name and explain the three strategies, and pick one for a case.
- Define Fit to Standard and a methodology, and give three methodologies.
- Give and explain five key success factors.

### Step 1: the SDLC

**SDLC** means Software Development Life Cycle: all the steps to build software from zero. Think of building a house: plan, measure, draw, build, check, move in, repair.

The seven steps: planning, requirements analysis, design, development, tests, deployment, maintenance.

<details><summary>Try it: which SDLC step comes right after design?</summary>

Development: the team codes what was designed.

</details>

### Step 2: the package approach

An ERP is not built from zero. The company buys a ready package. It is like buying a ready flat and choosing the paint, instead of building a house.

So the company **adopts** a tested software, **adapts** to its standard processes, and makes only **light adjustments** (settings). This saves time and money, and the software is more reliable.

<details><summary>Try it: why is a package cheaper than a custom build?</summary>

The software already exists and is tested. The company pays for setting it up, not for designing and coding everything.

</details>

### Step 3: the five phases

| Phase | In plain words |
| --- | --- |
| 1. Study | What do we need? Write the specification (cahier des charges) |
| 2. Choice | Pick the ERP, the integrator and the deployment mode |
| 3. Design and configuration | Set the ERP to fit the processes |
| 4. Deployment | Move the data, test, train the users, go live |
| 5. Operation | Use it daily, update it, add modules |

<details><summary>Try it: which document ends the study phase?</summary>

The specification, which is given to the vendors and integrators.

</details>

### Step 4: three strategies

Think of ice cream.

- **Comprehensive**: every topping. Powerful, but slow and costly, with big changes.
- **Vanilla**: plain vanilla. Fast and cheap, but the company changes its habits to fit the ERP.
- **Middle of the road**: a few toppings. A balance of the two.

<details><summary>Try it: a small shop must go live in two months with a small budget. Which strategy?</summary>

Vanilla, because it is the fastest and cheapest.

</details>

### Step 5: Fit to Standard

**Fit to Standard** means the company changes its processes to match the ERP's standard functions. It does not change the software. It is the idea behind vanilla and behind SAP Activate.

<details><summary>Try it: a company pays a developer so the ERP keeps its old invoice layout. Is that Fit to Standard?</summary>

No. Changing the software to keep an old habit is customisation, the opposite of Fit to Standard.

</details>

### Step 6: methodologies

A **methodology** is a recipe for the project: a framework and a common language that structure the work. Three to know:

| Methodology | From | Phases |
| --- | --- | --- |
| ASAP | SAP | Five: preparation, blueprint, realisation, final preparation, go live and support |
| SAP Activate | SAP | Seven: discover, prepare, explore, realise, deploy, run, optimise |
| OIM | Odoo | Module by module, close to the standard, for SMEs |

Others: TARGET (Baan), Fast Track, IMPLEX.

<details><summary>Try it: which methodology goes with Odoo?</summary>

OIM, the Odoo Implementation Methodology.

</details>

### Step 7: key success factors

What makes an ERP project succeed? The slides do not list it, so this list comes from general practice.

- **Management support**: the boss decides and pays.
- **Clear goals and scope**: everyone knows what is in the project.
- **A reference team**: users who know the work.
- **User training**: people must know how to use it.
- **Clean data migration**: good data in, good results out.
- **Change management**: explain and support, so people do not resist.

<details><summary>Try it: staff refuse to use the new ERP. Which two factors help most?</summary>

Change management, to explain why it changes, and user training, so they feel able to use it.

</details>

### Exam recipe: "ERP life cycle versus SDLC"

1. Start: the ERP adopts a package, the SDLC builds from zero.
2. Adaptation: the company adapts to the standard, while the SDLC builds to the specification.
3. Work: the ERP stresses selection, configuration and training, the SDLC design and code.
4. End: the ERP goes on in operation with new modules, while the SDLC is mostly linear.

### Exam recipe: "three implementation strategies"

1. Comprehensive: full use, big process changes, costly and slow.
2. Middle of the road: balance of customisation and standard.
3. Vanilla: little customisation, align with the standard, fast and cheap.
4. If there is a case, pick one with its cost and time.

### Exam recipe: "main steps of an implementation project"

1. Study: needs and the specification.
2. Choice: the solution, the integrator, the deployment mode.
3. Design and configuration.
4. Deployment: infrastructure, data migration, tests, training.
5. Operation: daily use, updates, optimisation.

### Exam recipe: "key success factors"

1. Write five factors from Step 7.
2. After each one, add "because..." with its reason in a few words.

### Exam-style exercise, solved slowly

**Exercise.** A shoe factory with 300 employees chooses SAP. Management wants a fast project and accepts changing its processes.

1. Name and briefly explain three implementation strategies.
2. What does the Fit to Standard approach mean?
3. Define an implementation methodology and give three examples.
4. Give the main differences between the ERP life cycle and the SDLC.
5. Which strategy and which SAP methodology fit this factory? Why?
6. What are the key success factors of the project?

**Solution.**

1. **Strategies.** Comprehensive: deep use, big changes, costly and slow. Middle of the road: a balance of customisation and standard. Vanilla: little customisation, the company follows the standard, fast and cheap.

2. **Fit to Standard.** The factory adapts its processes to SAP's standard functions instead of changing the software.

3. **Methodology.** A framework and a common language that structures the implementation and makes it transparent. Examples: ASAP, SAP Activate, OIM.

4. **Differences.** The ERP adopts an existing package, the SDLC builds from zero. The ERP adapts the company to the standard, the SDLC builds to a specification. The ERP life cycle goes on in operation with updates and new modules, the SDLC is mostly linear.

5. **Choice.** Vanilla, because management wants speed and accepts changing its processes. SAP Activate fits, since it is built on Fit to Standard.

6. **Success factors.** Management support, because the project changes every department. Training, so 300 people can use SAP. Clean data migration, so the stock and orders are right from day one. Change management, to reduce resistance.

**Answer:** three strategies, Fit to Standard as "adapt to the ERP", ASAP, Activate and OIM as methodologies, four differences, vanilla with SAP Activate, and four explained success factors.

### Remember this

- SDLC builds from zero. An ERP adopts a package and adapts to its standard.
- Five phases: study, choice, design and configuration, deployment, operation.
- Strategies: comprehensive, middle of the road, vanilla.
- Fit to Standard: the company adapts to the ERP.
- Methodologies: ASAP (5 phases), SAP Activate (7), OIM (Odoo).
- Success factors: management support, clear scope, training, clean data, change management.

## Key points

- SDLC: planning, analysis, design, development, tests, deployment, maintenance.
- ERP uses a package approach: adopt, adapt to the standard, light adjustments.
- Five phases: study, choice, design and configuration, deployment, operation.
- Study ends in a specification document.
- Strategies: comprehensive, middle of the road, vanilla.
- Fit to standard: adapt the company to the ERP.
- Methods: ASAP (5 phases), Activate (7), OIM (8), TARGET, Fast Track, Big Bang, IMPLEX, hybrid.
- Key success factors: management support, clear scope, a reference team, a methodology, training, clean data migration, change management.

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

Q: Key success factors of an ERP project?
A: Management support, clear goals and scope, a reference team, a methodology, user training, clean data migration and change management.

Q: Which strategy fits a small firm with a tight budget and standard processes?
A: Vanilla: little customisation, fast and cheap, the firm follows the standard.

Q: Does the ERP life cycle end at deployment?
A: No. It goes on with operation: daily use, updates, new modules and optimisation.

Q: Is ASAP a strategy or a methodology?
A: A methodology, by SAP. The three strategies are comprehensive, middle of the road and vanilla.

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

### Which one is a methodology, not a strategy?
- [ ] Vanilla
- [ ] Comprehensive
- [x] OIM
> OIM is Odoo's methodology. Vanilla and comprehensive are strategies.

### A company changes its processes to follow the ERP's standard. This is...
- [x] Fit to Standard
- [ ] The comprehensive strategy
- [ ] The SDLC
> The software stays standard and the company adapts.

## Practice

1. Give three differences between the ERP life cycle and the SDLC.
   <details><summary>Solution</summary>

   The ERP adopts an existing package, while the SDLC builds from zero. The ERP adapts the company to standard processes, while the SDLC builds what is specified. The ERP stresses selection, configuration and user training, and goes on in operation with continuous evolution, while the SDLC is mostly linear and ends in maintenance.

   </details>

2. Explain the main steps of an ERP implementation project.
   <details><summary>Solution</summary>

   Study (needs and specification), choice of solution and integrator, design and configuration (general design, detailed design, realisation), deployment (infrastructure, data migration, tests, training), and operation (use, add modules, update, optimise).

   </details>

3. A hotel group with 12 hotels wants every function of its new ERP, has a large budget and accepts deep changes. Which strategy fits? Then explain four key success factors for this project.
   <details><summary>Solution</summary>

   The comprehensive strategy: full, deep use of the ERP with big process changes. It is the most costly and slowest, but the group wants every function and has the budget.

   Four factors: management support, because all 12 hotels must change how they work. A clear scope, so the project does not grow without end. User training, so the staff of every hotel can use the ERP. Change management, to reduce resistance to the new ways of working.

   </details>
