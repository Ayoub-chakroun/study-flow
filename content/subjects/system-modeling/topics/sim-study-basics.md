---
id: sim-study-basics
title: Systems, models and the study cycle (chapter 1)
lang: en
minutes: 25
tags: [simulation, model, verification, validation]
prereqs: []
sources:
  - title: System Modeling & Simulation, chapitre 1
    url: https://drive.google.com/file/d/1oKXUWKIq-_XUs0Cut6837J4OW_9NbAFN/view
  - title: Chapitre 2, exercices corrigés (ex. 1, 2 et 11)
    url: https://drive.google.com/file/d/1HLCNeRzLD28wpT1JJnlSxWI1Gmsy2uo8/view
---

## Learn

### Why model before building

On 4 June 1996, the Ariane 5 rocket exploded 37 seconds after launch because of a software error. About $370 million was lost. One mistake, never tested in a faithful model, cost everything.

A **system** takes **inputs** (requests, clients), uses **internal resources** (a CPU, a desk agent) and produces **outputs** (answers, response times, results). A **model** is a simplified representation of it. A **simulation** runs the model through time.

### Classifying a model: three independent questions

| Question | Answer | Example |
| --- | --- | --- |
| Is there randomness? | **Deterministic**: same inputs, same result | 15% VAT on 200 DT = 30 DT |
| | **Stochastic**: random inputs, different result each run | A client's arrival time |
| Does time matter? | **Static**: time plays no role | Disk space: 500 × 10 GB = 5000 GB |
| | **Dynamic**: the state evolves over time | A queue at 10:00 versus 10:05 |
| How does the state change? | **Continuous**: at every instant | Water level, dh/dt = q |
| | **Discrete events**: only at precise instants | Number of clients changes at arrivals and departures |

The three questions are independent. "Discrete" does not mean "random", nor "whole-number dates". An event at 2.4 min is still a discrete event.

A server under unpredictable load is **stochastic and dynamic**. It is often studied by running the model 100 000 times.

### The roles inside a system

The course uses a fixed grid. Ask each question in turn.

| Role | Question to ask | Desk example |
| --- | --- | --- |
| **Entity** | Does it cross the system? | The client (or a web request) |
| **Resource** | Does it give the service? | The agent (or a server) |
| **Attribute** | Does it describe one entity? | Arrival date, service duration |
| **Parameter** | Is it chosen before the experiment? | The number of agents |
| **State** | Does it change during the run? | Clients waiting, agent free or busy |
| **Result** | Is it computed afterwards? | The mean waiting time |

"Three requests are waiting" is **state**. "The centre has three servers" is a **parameter**. "Three servers are free right now" is state again. The meaning decides, not the number.

### The study cycle

**1. Specification**: ask ONE clear, numeric question.

- A vague question: "We will study the bank desk."
- A precise question: "With 1 agent and 30 clients per hour, what is the mean wait? Do we need a second desk?"

Specification fixes three things: the **boundary** of the system (inside versus environment), the **indicators** to measure (waiting time, utilisation ρ, losses) and the **hypotheses and data** available.

**2. Design (conception)**: choose the representation and build the tool. Formalise the **state variables** (clients waiting, agent free or busy), the **events** (client arrival, end of service) and the **laws of chance** (time between arrivals, service duration). Tools include Python with SimPy, Petri nets and JMT.

**3. Test and validation**: is the model correct and faithful?

### Verification, calibration, validation

| Check | Question | Example |
| --- | --- | --- |
| **Verification** | Did I build the model right? Hunt bugs in the code | The client counter never goes negative. The program's departures for A, B, C match the hand trace |
| **Calibration** | Which values for the parameters, from the data? | Set the mean service time from September measurements |
| **Validation** | Did I build the right model? Compare with reality | The model gives 5 min of wait, the real desk too |

Validation must use **other data** than calibration. Comparing with the data used to tune the model would agree almost automatically and test nothing.

A model is validated **for one question**, not for every use. A good mean can hide wrong peaks, a wrong maximum wait or missing client abandonments.

> "A model that is not validated is just an opinion disguised as a scientific result."

<details><summary>Check yourself</summary>

The team checks that at every instant, arrived = departed + in service + waiting. Verification or validation?

Verification. It is an internal conservation law of the program. No real data is involved.

</details>

## Key points

- System: inputs, internal resources, outputs. Model: simplified system. Simulation: the model run in time.
- Three independent questions: random or not, time or not, continuous or discrete events.
- Roles: entity, resource, attribute, parameter, state, result.
- Cycle: specification (one numeric question), design, test and validation.
- Verification: model built right. Calibration: parameters from data. Validation: right model, on other data.

## Cards

Q: Deterministic versus stochastic model?
A: Deterministic: same inputs always give the same result. Stochastic: part of the inputs is random, so results change from run to run.

Q: Static versus dynamic model?
A: Static: time plays no role. Dynamic: the state evolves over time.

Q: Does "discrete" mean "random"?
A: No. A model can be discrete-event and deterministic, like the A, B, C desk with fixed data.

Q: Classify a tank filling at a constant known rate, followed over time.
A: Dynamic, deterministic, continuous.

Q: In a data centre, what is the entity and what is the resource?
A: The request is the entity. The server is the resource.

Q: "The centre has three servers": state or parameter?
A: Parameter. It is fixed before the experiment and stays constant.

Q: What must the specification step fix?
A: The system boundary, the indicators to measure, and the hypotheses and data.

Q: Verification versus validation?
A: Verification: did I build the model right (bugs)? Validation: did I build the right model (matches reality)?

Q: What is calibration?
A: Setting parameter values from observed data.

Q: Why validate on different data from the calibration?
A: Data used to tune the model agrees almost automatically, so it tests nothing.

## Quiz

### The desk with fixed arrival dates and service times is:
- [x] Dynamic, deterministic, discrete events
- [ ] Static, deterministic, continuous
- [ ] Dynamic, stochastic, continuous
> Time matters, nothing is random, the state changes only at arrivals and ends of service.

### "Two clients are waiting right now" describes:
- [ ] A parameter
- [x] The state
- [ ] An attribute
> It is a snapshot that changes during the run.

### Comparing the program's results on A, B, C with a hand calculation is:
- [x] Verification
- [ ] Calibration
- [ ] Validation
> No real data is involved, only the model's rules.

### Which specification is usable?
- [ ] "We study the bank desk."
- [x] "With 1 agent and 30 clients per hour, what is the mean wait?"
> A good question is clear and numeric.

## Practice

1. A printer is shared by an office. Fill the role grid: entity, resource, attribute, parameter, state, result (mean waiting time of documents).
   <details><summary>Solution</summary>

   Entity: the document. Resource: the printer. Attributes: arrival time and number of pages of each document. Parameter: number of printers (or print speed). State: documents in the queue, printer busy or idle. Result: mean waiting time.

   </details>

2. Classify: (a) the desk with random arrivals and services; (b) the number of available servers among five, drawn at random at one instant.
   <details><summary>Solution</summary>

   (a) Dynamic, stochastic, discrete events. Each run is one realisation, so runs must be repeated. (b) Static and stochastic. There is no evolution, so "continuous or discrete" does not apply.

   </details>
