---
id: enterprise-and-is
title: The enterprise and its information system
lang: en
minutes: 20
tags: [erp, enterprise, information-system]
sources:
  - title: Chapitre 2, l’entreprise et son système d’information
    url: https://drive.google.com/file/d/1p6SBemQQDxCn9ScoUwXc_yp1rmQ0vzRL/view
  - title: Résumé du cours, questions-réponses
    url: https://drive.google.com/file/d/1bIqH3lM0ookr7RY9keSttvBhhNSWPscG/view
---

## Learn

### The enterprise

An enterprise is a social body with a legal, a financial and a social side. Its goal is either to **produce goods** (cars, computers) or to **provide services** (phone operators, universities).

It always lives inside an environment: techniques evolve, the economy changes, society has rules. The enterprise follows these changes and also shapes them.

### Types of enterprise

There are two classifications.

- By activity: **industrial** (turn raw materials into products), **commercial** (buy goods and resell them for profit), **service providers** (a hospital).
- By ownership: **private** or **public**.

### Organisation and the organigram

Organising an enterprise means choosing people and tasks, giving tasks to people, grouping them into departments, and setting a hierarchy and a way to communicate. The result is drawn as an **organigram**. It shows functions, departments, managers and the hierarchy.

### The enterprise as a system

A **system** is a set of elements that interact with each other and with the outside, organised around a goal. It turns inputs into outputs. The enterprise has three sub-systems.

| Sub-system | Role | Analogy |
| --- | --- | --- |
| Operating system | Does the real work: produce, invoice, manage stock | the organs |
| Decision system (steering) | Controls and regulates the operating system according to goals. It is the management | the brain |
| Information system (IS) | Carries information between the other two | the nerves |

The decision system receives the state of operations and answers with decisions. The IS makes sure this information flows.

### The information system

The IS is the set of information flows in the organisation, plus the means used to handle them (people, hardware, software, data). It has four functions.

1. **Collect** information, from inside (employees) and outside (clients, suppliers, administration).
2. **Store** it durably, in files or better in a database.
3. **Process** it: sort orders, compute the amount to pay, summarise.
4. **Distribute** it quickly to the right person: oral, paper or digital.

The **computer system** is only the automated part of the IS.

### What this year's chapter 2 adds

**The information society.** ICT plays a central role: people are more connected, borders fade, exchanges are easier, and the market is global and very competitive. The enterprise must anticipate change.

**Before and after 1970.** Before, the enterprise was seen as a sum of separate departments, sometimes with conflicting goals. From the 1970s, it is seen as a **system**: elements in dynamic interaction, organised for a goal. Like any system it is **open** on its environment, **finalised** (it pursues a goal, such as profit) and **always evolving**.

**Robert Reix's definition.** "An information system is the set of resources (hardware, software, data, procedures, people…) structured to acquire, process, store, transmit and make information available in and between organisations."

**The nervous system.** The IS lets good information flow fast between the organs of the enterprise: the right information, to the right person, at the right time.

**Communication on two levels.**

- Internal: between the steering system and the operating system. It collects basic information and sends back elaborated information.
- External: with suppliers, clients, competitors, institutions and other information systems.

The IS is the memory, the ears and the voice of the organisation.

**Qualities of information for decisions.** It must be **relevant** (organised for management needs), **reliable** (true, precise, up to date) and **available** (it exists and is not hidden). The IS helps decision makers with dashboards, alerts, statistics, reporting and data mining.

### The problem that led to ERP

In many companies each department had its own application and its own database. That caused manual communication between departments, the same data typed twice, errors and inconsistencies. The ERP was the answer, and the next lesson explains how.

<figure class="fig">
<svg viewBox="0 0 340 258" role="img" aria-label="Decision, information and operating systems">
<path class="f-line" d="M170,54 V104 M170,154 V204"/>
<path class="f-line" d="M60.0,29.0 L34.0,29.0 L34.0,229.0 L51.0,229.0"/>
<polygon class="f-head" points="60.0,229.0 49.0,235.0 49.0,223.0"/>
<path class="f-line" d="M280.0,229.0 L306.0,229.0 L306.0,29.0 L289.0,29.0"/>
<polygon class="f-head" points="280.0,29.0 291.0,23.0 291.0,35.0"/>
<text class="f-s f-ink f-halo" x="44" y="84.0">decisions</text>
<text class="f-s f-ink f-halo" x="296" y="184.0">state of operations</text>
<rect class="f-a" x="60" y="4" width="220" height="50" rx="6"/>
<text class="f-s f-ink f-b" x="170" y="25.4">Decision system</text>
<text class="f-s f-ink" x="170" y="42.4">the brain</text>
<rect class="f-p" x="60" y="104" width="220" height="50" rx="6"/>
<text class="f-s f-ink f-b" x="170" y="125.4">Information system</text>
<text class="f-s f-ink" x="170" y="142.4">the nerves</text>
<rect class="f-a" x="60" y="204" width="220" height="50" rx="6"/>
<text class="f-s f-ink f-b" x="170" y="225.4">Operating system</text>
<text class="f-s f-ink" x="170" y="242.4">the organs</text>
</svg>
</figure>

### The flow diagram

Before choosing any software, you must see **who exchanges what with whom**. The flow diagram (diagramme de flux) shows exactly that. It is a standard question in this subject: the 2026 DS gave it 5 points out of 20.

It has four elements.

| Element | What it is | How to draw it |
| --- | --- | --- |
| Domain of study | The activity you study, for example "order handling of the shop" | A large frame |
| Internal actor | A person or department **inside** the domain that handles the flows | A rounded box inside the frame |
| External actor | Someone **outside** the domain who sends or receives flows: client, supplier, bank | A rectangle outside the frame |
| Flow | One piece of information or one document going from one actor to another | An arrow with a number and a name |

Tiny example: a client sends an order to a shop's sales desk, and the sales desk sends back an invoice. The domain is order handling. The sales desk is internal, the client is external. There are two flows: 1 order, 2 invoice.

Four rules keep the drawing correct.

- Name each arrow with a **noun** for what it carries (order, invoice, cheque), not with an action.
- Number the flows in the **order of time** in the text.
- A word like "otherwise" or "if not" also gives a flow, such as a refusal notice.
- A flow between **two external actors** does not touch the domain, so you do not draw it.

The course slides do not give drawing rules. These rules follow the usual flow diagram from the Merise method, which the 2026 DS correction also uses.

<details><summary>Check yourself: in the 2026 DS, an insurer asks an expert for an assessment. Is the expert internal or external?</summary>

External. The expert works outside the insurer's claim process and only receives a request and sends back a report.

</details>

### Worked example: the flow diagram of a furniture shop

**Task** (2026 DS style): a furniture shop handles its orders like this. The client sends an order to the sales department. The sales department asks the warehouse whether the items are in stock, and the warehouse answers. If they are not in stock, the sales department sends a regret letter to the client. Otherwise the warehouse gives a delivery note to the carrier. The carrier delivers and brings the signed delivery note back to the warehouse. The warehouse tells the sales department that the delivery is done, and the sales department sends the invoice to the client. The client asks the bank to pay, and the bank sends a payment notice to the sales department.

1. Identify (a) the domain of study, (b) the internal actors, (c) the external actors and the list of flows.
2. Draw the flow diagram.

**Step 1: the domain.** The text describes how orders are handled, from the order to the payment. So the domain is the order handling of the furniture shop.

**Step 2: the actors.** Underline every noun that sends or receives something.

- Internal actors (inside the shop): the sales department and the warehouse.
- External actors (outside the shop): the client, the carrier and the bank.

**Step 3: the flows, in the order of the text.**

| No. | Flow | From | To |
| --- | --- | --- | --- |
| 1 | Order | Client | Sales department |
| 2 | Stock request | Sales department | Warehouse |
| 3 | Stock answer | Warehouse | Sales department |
| 4 | Regret letter (if not in stock) | Sales department | Client |
| 5 | Delivery note | Warehouse | Carrier |
| 6 | Signed delivery note | Carrier | Warehouse |
| 7 | Delivery done notice | Warehouse | Sales department |
| 8 | Invoice | Sales department | Client |
| 9 | Payment notice | Bank | Sales department |

The client's payment order to the bank goes between two external actors. It is not drawn.

**Step 4: the drawing.**

```mermaid
flowchart LR
  C[Client]
  K[Carrier]
  B[Bank]
  subgraph D[Order handling of the shop]
    S([Sales department])
    W([Warehouse])
  end
  C -- "1 order" --> S
  S -- "2 stock request" --> W
  W -- "3 stock answer" --> S
  S -- "4 regret letter" --> C
  W -- "5 delivery note" --> K
  K -- "6 signed delivery note" --> W
  W -- "7 delivery done notice" --> S
  S -- "8 invoice" --> C
  B -- "9 payment notice" --> S
```
<p class="caption">The frame is the domain: two internal actors inside it, three external actors around it, nine numbered flows.</p>

**Check the result.** Every actor has at least one arrow. Every arrow has one sender and one receiver. Flows 2, 3 and 7 stay inside the frame: they are internal flows. The other six cross the frame.

### Common mistakes

- **Saying the information system is the computer system.** The computer system is only the automated part. The IS also includes people, procedures and paper.
- **Swapping brain and nerves.** The decision system is the brain. The information system is the nerves between the brain and the operating system.
- **Forgetting a quality of information.** Give all three: relevant, reliable and available.
- **Naming an arrow with an action.** "Check the stock" is an action. The arrow carries a "stock request".
- **Drawing a flow between two external actors.** It does not touch the domain, so leave it out.
- **Forgetting the refusal branch.** "If not" or "otherwise" in the text gives its own flow, such as a refusal or a regret letter.
- **Calling an actor internal because the company pays it.** An expert or a garage owner is paid by the insurer but stays outside the domain.

### In one sentence

An enterprise is a system steered through its information system, which collects, stores, processes and distributes information. A flow diagram shows who exchanges what around one domain.

## Learn (beginner)

### What you will be able to do

- Describe an enterprise as a system with three sub-systems.
- Give the four functions of an information system, with an example.
- Give Reix's definition of the IS and the three qualities of information.
- Read a short case and list the domain, the internal actors, the external actors and the flows.
- Draw the flow diagram of that case.

### Step 1: what is an enterprise?

An **enterprise** is a group of people organised to reach a goal. It either **produces goods** (cars, bread) or **provides services** (a bank, a hospital).

You can classify it in two ways. By activity: **industrial** (it turns raw materials into products), **commercial** (it buys and resells) or **service**. By owner: **private** or **public**.

<details><summary>Try it: is a mobile phone operator industrial, commercial or a service provider?</summary>

A service provider. It sells a service (calls and data), not a product it makes or resells.

</details>

### Step 2: the enterprise is a system

A **system** is a set of parts that work together for one goal. It takes **inputs** and turns them into **outputs**. A bakery takes flour and gives bread.

Since the 1970s, the enterprise is seen as a system. It is **open** (it exchanges with clients, suppliers and the state), **finalised** (it has a goal, such as profit) and **always evolving**.

<details><summary>Try it: why do we say the enterprise is an "open" system?</summary>

Because it exchanges with its environment all the time: it receives orders and raw materials, and it sends products, invoices and taxes.

</details>

### Step 3: three sub-systems, like a body

| Sub-system | What it does | Part of the body |
| --- | --- | --- |
| Operating system | Does the real work: produce, sell, store | The organs |
| Decision system | Steers the work with decisions: the managers | The brain |
| Information system (IS) | Carries information between the two | The nerves |

The operating system sends the **state of operations** up. The decision system sends **decisions** down. The IS carries both.

<details><summary>Try it: a warehouse worker counts the boxes on a shelf. Which sub-system is that?</summary>

The operating system. Counting the boxes is part of the daily work, not a decision.

</details>

### Step 4: the four functions of the IS

Think of a pizza shop.

1. **Collect**: the phone rings and someone notes the order.
2. **Store**: the order is kept in a notebook or a database.
3. **Process**: the price is computed and the orders are sorted by time.
4. **Distribute**: the ticket goes to the kitchen and to the delivery person.

The **computer system** is only the automated part of the IS. People and paper are part of the IS too.

<details><summary>Try it: a client fills in an order form on the shop's website. Which function is that?</summary>

Collect. New information enters the IS from outside.

</details>

### Step 5: Reix's definition and good information

Robert Reix defines the IS as a set of resources: hardware, software, data, procedures and people. These resources are organised to acquire, process, store, transmit and make information available, inside and between organisations.

Information is useful for decisions when it has three qualities.

- **Relevant**: it answers the manager's need.
- **Reliable**: it is true, precise and up to date.
- **Available**: it exists and the right person can reach it.

<details><summary>Try it: a manager decides with last month's stock figure. Which quality is missing?</summary>

Reliable, because the figure is not up to date.

</details>

### Step 6: the domain and the actors

To draw a flow diagram, first find three things in the text.

- The **domain of study**: the activity the text describes, such as "claim management of an insurer".
- The **internal actors**: people or departments inside that domain.
- The **external actors**: everyone outside it who sends or receives something, such as the client, a supplier or a bank.

Underline each noun that sends or receives something. Then ask: is it part of the activity I study, or outside it?

<details><summary>Try it: a school studies its enrolment process. Are the parents internal or external actors?</summary>

External. They send the enrolment file and receive the answer, but they are not part of the school's office.

</details>

### Step 7: flows and the drawing

A **flow** is one piece of information or one document that goes from one actor to another. Name it with a noun: order, invoice, cheque.

To draw the diagram:

1. Draw a large frame for the domain.
2. Put the internal actors inside the frame, the external actors outside.
3. Draw one arrow per flow, with its number and its name.

Two traps: "if not" in the text gives a refusal flow, and a flow between two external actors is not drawn.

<details><summary>Try it: "the client asks the bank to pay the shop". Do you draw an arrow from the client to the bank?</summary>

No. The client and the bank are both external actors, so this flow does not touch the domain.

</details>

### Exam recipe: "identify the domain, the actors and the flows"

1. Read the text once and write the domain as "[activity] of [company]".
2. Underline every noun that sends or receives something.
3. Sort them: inside the domain is internal, outside is external.
4. Go through the text in order. For each exchange, write a line: number, flow name, from, to.
5. Add the refusal flow for every "if not" or "otherwise".
6. Cross out any exchange between two external actors.

### Exam recipe: "draw the flow diagram"

1. Draw the frame of the domain and write its name.
2. Put the internal actors inside, the external actors outside.
3. Draw the arrows with their number and name, in the order of your list.
4. Check: each arrow has one sender and one receiver, and each actor has at least one arrow.

### Exam recipe: "define the IS"

1. Give Reix's definition: resources structured to acquire, process, store and transmit information.
2. Add the four functions: collect, store, process, distribute.
3. Place the IS between the decision system and the operating system.
4. End with the three qualities: relevant, reliable, available.

### Exam-style exercise, solved slowly

**Exercise.** A medical clinic wants to model its appointment process. The patient phones the secretary to ask for an appointment. The secretary asks the doctor for a free slot, and the doctor answers. If there is no free slot, the secretary tells the patient the appointment is refused. Otherwise the secretary confirms the appointment to the patient. After the consultation, the doctor gives a prescription to the patient and sends the consultation sheet to the secretary. The secretary sends the care sheet to the health insurance fund, which then pays the patient back.

1. Identify (a) the domain of study, (b) the internal actors, (c) the external actors and the list of flows.
2. Draw the flow diagram.

**Solution.**

**(a) Domain.** The text follows appointments and consultations. The domain is the appointment management of the clinic.

**(b) Internal actors.** The secretary and the doctor. Both work inside the clinic and handle the flows.

**(c) External actors.** The patient and the health insurance fund. They are outside the clinic.

**The flows**, in the order of the text:

| No. | Flow | From | To |
| --- | --- | --- | --- |
| 1 | Appointment request | Patient | Secretary |
| 2 | Slot request | Secretary | Doctor |
| 3 | Slot answer | Doctor | Secretary |
| 4 | Refusal notice (no slot) | Secretary | Patient |
| 5 | Appointment confirmation | Secretary | Patient |
| 6 | Prescription | Doctor | Patient |
| 7 | Consultation sheet | Doctor | Secretary |
| 8 | Care sheet | Secretary | Health insurance fund |

Line 4 comes from "if there is no free slot". The refund from the fund to the patient goes between two external actors, so it is not in the list.

**2. The drawing.**

```mermaid
flowchart LR
  P[Patient]
  F[Health insurance fund]
  subgraph D[Appointment management of the clinic]
    S([Secretary])
    M([Doctor])
  end
  P -- "1 appointment request" --> S
  S -- "2 slot request" --> M
  M -- "3 slot answer" --> S
  S -- "4 refusal notice" --> P
  S -- "5 confirmation" --> P
  M -- "6 prescription" --> P
  M -- "7 consultation sheet" --> S
  S -- "8 care sheet" --> F
```
<p class="caption">Flows 2, 3 and 7 stay inside the clinic. The refund from the fund to the patient is not drawn.</p>

**Answer:** domain = appointment management of the clinic; internal actors = secretary, doctor; external actors = patient, health insurance fund; eight flows as in the table.

### Remember this

- Enterprise = operating system (organs) + decision system (brain) + information system (nerves).
- The IS collects, stores, processes and distributes information.
- Good information is relevant, reliable and available.
- Flow diagram: a frame for the domain, internal actors inside, external actors outside, numbered arrows named with nouns.
- No arrow between two external actors.

## Key points

- Enterprise: produces goods or services, lives inside an environment.
- Classified by activity (industrial, commercial, services) and ownership (private, public).
- Organigram: functions, departments, managers, hierarchy.
- System = elements + interactions + goal, inputs turned into outputs.
- Three sub-systems: operating, decision, information.
- IS functions: collect, store, process, distribute.
- Separate databases per application cause double entry and inconsistency.
- Flow diagram: a frame for the domain, internal actors inside, external actors outside, numbered flows named by what they carry.

## Cards

Q: Robert Reix's definition of an information system?
A: The set of resources (hardware, software, data, procedures, people) structured to acquire, process, store, transmit and make information available in and between organisations.

Q: How was the enterprise seen before and after 1970?
A: Before: a sum of separate departments. After: a system of interacting elements organised for a goal.

Q: Three characteristics of the enterprise as a system?
A: Open on its environment, finalised (pursues a goal), always evolving.

Q: Three qualities of information for decision making?
A: Relevant, reliable, available.


Q: Name the three sub-systems of the enterprise.
A: Operating system, decision (steering) system, information system.

Q: Role of the decision system?
A: It controls and regulates the operating system according to the goals. It is the brain of the company.

Q: Role of the operating system?
A: It performs the real operations: produce, invoice, manage stock.

Q: Role of the information system between the two?
A: It carries and synchronises information between decision and operating systems.

Q: Four functions of an information system?
A: Collect, store, process, distribute information.

Q: What is an organigram?
A: A diagram of the organisation showing functions, departments, managers and the hierarchy.

Q: Industrial versus commercial enterprise?
A: Industrial ones transform raw materials into products. Commercial ones buy goods and resell them.

Q: What is the computer system relative to the IS?
A: The automated part of the information system.

Q: What does a flow diagram show?
A: The information and documents exchanged between the actors of one domain: who sends what to whom.

Q: What is the domain of study in a flow diagram?
A: The activity being studied, such as the claim management of an insurer. It is drawn as a frame.

Q: Internal actor or external actor?
A: An internal actor works inside the studied domain (a department). An external actor is outside it and sends or receives flows (client, supplier, bank, expert).

Q: What does an arrow carry in a flow diagram?
A: One piece of information or one document, named with a noun (order, invoice) and numbered in time order.

Q: Do you draw a flow between two external actors?
A: No. It does not touch the domain, so it stays out of the diagram.

## Quiz

### Which sub-system is the "brain"?
- [ ] Operating system
- [x] Decision system
- [ ] Information system
> Decisions and steering come from the decision system.

### A hospital is mainly...
- [ ] An industrial enterprise
- [ ] A commercial enterprise
- [x] A service provider
> It delivers a service, not goods.

### Computing the amount to pay is which IS function?
- [ ] Collect
- [ ] Store
- [x] Process
- [ ] Distribute
> Computing from stored data is processing.

### What problem does separate databases per application cause?
- [ ] Faster reports
- [x] Double data entry and inconsistencies
- [ ] Lower costs
> This is exactly what ERP was created to solve.

### In a flow diagram, which arrow is NOT drawn?
- [ ] Client to sales department
- [x] Client to the client's bank
- [ ] Warehouse to sales department
> Both the client and the bank are external, so that flow does not touch the domain.

### An insurer asks an expert for an assessment. The expert is...
- [ ] An internal actor
- [x] An external actor
- [ ] The domain of study
> The expert works outside the insurer's claim process.

## Practice

1. Classify a car factory, a supermarket and a university by activity.
   <details><summary>Solution</summary>

   The factory is industrial. The supermarket is commercial. The university is a service provider (and public in most cases).

   </details>

2. Map a pizza order to the four IS functions.
   <details><summary>Solution</summary>

   Phone call is collect. Writing it in the system is store. Computing the price and sorting by time is process. Sending the ticket to the kitchen and driver is distribute.

   </details>

3. A bakery models its purchases. The production manager sends a purchase request to the purchasing department. The purchasing department sends an order to the flour mill. The mill delivers with a delivery note received by the storekeeper, who sends a receipt note to the purchasing department. The mill sends its invoice to the accounting department, which sends a payment order to the bank. Identify the domain, the actors and the flows, then draw the flow diagram.
   <details><summary>Solution</summary>

   Domain: the purchasing process of the bakery. Internal actors: production manager, purchasing department, storekeeper, accounting department. External actors: the flour mill and the bank.

   Flows: 1 purchase request (production to purchasing), 2 order (purchasing to mill), 3 delivery note (mill to storekeeper), 4 receipt note (storekeeper to purchasing), 5 invoice (mill to accounting), 6 payment order (accounting to bank).

   ```mermaid
   flowchart LR
     M[Flour mill]
     B[Bank]
     subgraph D[Purchasing of the bakery]
       P([Production manager])
       A([Purchasing department])
       S([Storekeeper])
       C([Accounting department])
     end
     P -- "1 purchase request" --> A
     A -- "2 order" --> M
     M -- "3 delivery note" --> S
     S -- "4 receipt note" --> A
     M -- "5 invoice" --> C
     C -- "6 payment order" --> B
   ```

   </details>
