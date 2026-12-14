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

### Worked example: should the car wash build a second line?

**Task** (exam style): a car wash has one washing line. Cars arrive at random and a wash takes about 4 min. The manager asks: "Should I build a second line?" Write a specification, classify the model, fill the role grid, then sort three checks.

**Step 1: turn the request into one numeric question.** "With 1 line and 12 cars per hour on Saturday morning, what is the mean wait? Does a second line bring it under 5 min?"

The specification also fixes the **boundary**: the line and its waiting lane, with the street outside. It names the **indicators**: mean wait, utilisation of the line, cars that drive away. It states the **hypotheses**: random arrivals, measured mean wash time.

**Step 2: classify with the three questions.** Arrivals are random: **stochastic**. The queue changes over time: **dynamic**. The state changes only when a car arrives or a wash ends: **discrete events**.

**Step 3: fill the role grid.**

| Role | Car wash |
| --- | --- |
| Entity | The car |
| Resource | The washing line |
| Attribute | Arrival time, type of wash |
| Parameter | Number of lines (1 or 2) |
| State | Cars waiting, line free or busy |
| Result | Mean wait |

**Step 4: sort the checks.**

- The program never shows more cars washed than cars arrived: **verification**. No real data is used.
- The mean wash time is set from 50 washes timed in November: **calibration**.
- The simulated Saturday wait is compared with waits timed on two other Saturdays: **validation**.

**Check the result.** Each check answers a different question: built right, which values, right model. Validation uses Saturdays that were not used for calibration.

### Common mistakes

- **Writing a vague specification.** "Study the car wash" gives nothing to compute. The answer to a good question is a number.
- **Thinking "discrete" means "random".** The three questions are independent. A desk with fixed data is discrete and deterministic.
- **Mixing state and parameter.** "The centre has 3 servers" is a parameter. "3 servers are free now" is state.
- **Calling the client a resource.** The entity crosses the system. The resource gives the service.
- **Calling a code check "validation".** If no real data is involved, it is verification.
- **Validating on the calibration data.** Those data agree almost automatically, so they test nothing.
- **Thinking a validated model is right for everything.** It is validated for one question only.

### In one sentence

Ask one numeric question, classify the model with three independent questions, fill the role grid, then verify the code, calibrate on data and validate on other data.

## Learn (beginner)

### What you will be able to do

- Say what a system, a model and a simulation are.
- Classify a model with three simple questions.
- Fill the role grid: entity, resource, attribute, parameter, state, result.
- Turn a vague request into a precise specification.
- Tell verification, calibration and validation apart.

### Step 1: system, model, simulation

A **system** is a real thing that takes inputs, uses resources and gives outputs. A bakery takes customers, uses a seller and gives bread sold and waiting times.

A **model** is a simplified copy of the system. It keeps only what matters for your question. A **simulation** plays the model forward in time, like a film instead of a photo.

Why bother? Trying a second seller in the real bakery costs money. Trying it in the model costs nothing. Ariane 5 shows what an untested mistake can cost.

<details><summary>Try it: a web server. What are the inputs, the resource and the outputs?</summary>

Inputs: the requests. Resource: the server. Outputs: the answers and their response times.

</details>

### Step 2: classify a model with three questions

1. **Is there chance?** No: **deterministic**, the same inputs always give the same result. Yes: **stochastic**, each run can differ.
2. **Does time matter?** No: **static**. Yes: **dynamic**.
3. **If dynamic, how does the state change?** All the time, like a water level: **continuous**. Only at precise instants, like an arrival: **discrete events**.

The three answers do not depend on each other. Answer each one separately.

<details><summary>Try it: a bathtub fills from a tap at a fixed rate, followed minute by minute.</summary>

Dynamic (time matters), deterministic (no chance), continuous (the level changes all the time).

</details>

<details><summary>Try it: a bank desk where clients arrive at random.</summary>

Dynamic, stochastic, discrete events. The number of clients changes only at arrivals and departures.

</details>

### Step 3: fill the role grid

Ask six questions, always in the same order. Example: a supermarket checkout.

| Question | Role | Checkout |
| --- | --- | --- |
| Does it cross the system? | **Entity** | The customer |
| Does it give the service? | **Resource** | The cashier |
| Does it describe one entity? | **Attribute** | Arrival time, number of items |
| Is it chosen before the run? | **Parameter** | Number of cashiers |
| Does it change during the run? | **State** | Customers waiting, cashier free or busy |
| Is it computed at the end? | **Result** | Mean wait |

The meaning decides, not the number. A count can be a parameter or a state.

<details><summary>Try it: "the checkout has 2 cashiers" and "1 cashier is free right now". Which roles?</summary>

The first is a parameter: it is fixed before the run. The second is state: it changes during the run.

</details>

### Step 4: the study cycle

1. **Specification**: ask ONE clear question whose answer is a number. Fix the boundary, the indicators and the hypotheses.
2. **Design**: choose the state variables, the events and the laws of chance. Build the program (Python with SimPy, for example).
3. **Test and validation**: check that the model is correct and faithful.

<details><summary>Try it: is "improve the library" a usable specification?</summary>

No, nothing can be computed. A usable one: "With 2 librarians and 40 students per hour at noon, what is the mean wait to borrow a book?"

</details>

### Step 5: three checks, three questions

| Check | Its question | Real data? |
| --- | --- | --- |
| **Verification** | Did I build the model right? | No, only the code and its rules |
| **Calibration** | Which values for the parameters? | Yes, to set the values |
| **Validation** | Did I build the right model? | Yes, other data, to compare outputs |

Validation must use **other data** than calibration. Otherwise the model only agrees with itself.

<details><summary>Try it: the model gives 7 min of wait, and waits timed last week, not used for the settings, also give 7 min.</summary>

Validation: real outputs are compared with the model, on data not used for calibration.

</details>

### Exam recipe: classify a model

1. Look for chance (random arrivals, random durations). Write deterministic or stochastic.
2. Look for time (does the state evolve?). Write static or dynamic.
3. If dynamic, ask how the state changes. Write continuous or discrete events.
4. If static, write that continuous or discrete does not apply.

### Exam recipe: verification, calibration or validation?

1. Does the check use real data? No: **verification**.
2. Yes, to choose parameter values: **calibration**.
3. Yes, to compare the model's outputs with reality: **validation**, on data not used for calibration.

### Exam-style exercise, solved slowly

**Exercise.** A petrol station has 2 pumps. Cars arrive at random. A fill-up takes between 2 and 6 min. The owner wonders whether a third pump is worth it.

(1) Write a specification. (2) Classify the model. (3) Fill the role grid. (4) Sort these checks:

- (a) the mean fill-up time is set from 200 fill-ups timed in October;
- (b) at every instant, cars in = cars out + cars filling + cars waiting;
- (c) the simulated mean wait is compared with waits timed in November.

1. **Specification.** "With 2 pumps and 20 cars per hour at the evening peak, what is the mean wait? Does a third pump bring it under 2 min?" Boundary: the pumps and their waiting lane. Indicators: mean wait, pump utilisation, cars that drive away. Hypotheses: random arrivals, fill-up time between 2 and 6 min.
2. **Classify.** Random arrivals: stochastic. A queue that evolves: dynamic. Changes only at arrivals and ends of fill-up: discrete events.
3. **Role grid.** Entity: the car. Resource: the pump. Attributes: arrival time, fill-up time. Parameter: number of pumps (2 or 3). State: cars waiting, each pump free or busy. Result: mean wait.
4. **Checks.** (a) Calibration: October data set a parameter. (b) Verification: a conservation rule inside the program, no real data. (c) Validation: real waits compared with the model, on November data, not the October data of (a).

**Answer:** a stochastic, dynamic, discrete-event model of cars (entities) using pumps (resources), with the number of pumps as the parameter. The checks are (a) calibration, (b) verification, (c) validation.

### Remember this

- System: inputs, resources, outputs. Model: simplified copy. Simulation: the model run in time.
- Three independent questions: chance, time, continuous or discrete events.
- Role grid: entity, resource, attribute, parameter, state, result. The meaning decides, not the number.
- A good specification asks one question whose answer is a number.
- Verification: no real data. Calibration: data set the values. Validation: other data check the outputs.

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
