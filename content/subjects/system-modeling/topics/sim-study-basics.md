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

### What a model keeps and what it ignores

A **model** is an abstract, simplified representation of a system, built to answer **one precise question**. "The map is not the territory": a metro map ignores real distances and streets, yet it is perfect for choosing a line. To **model** is to choose what you keep and what you ignore.

| Too simple | The aim | Too detailed |
| --- | --- | --- |
| wrong results, the essential is missing | the simplest model that still answers the question correctly | long to build, hard to understand, data you cannot find |

At the desk, keep the arrival times, the service times, the number of agents and the FIFO rule. Ignore the colour of the walls or the agent's name: they change no answer about the wait.

### Four indicators of a desk

| Indicator | What it measures | Unit |
| --- | --- | --- |
| **Waiting time** | time before the service starts | min per client |
| **Time in the system** (séjour) | wait + service time | min per client |
| **Throughput** (débit) | clients served per unit of time | clients per hour |
| **Utilisation** (taux d'occupation) | busy time / observation time | % |

Made-up data from the slides: a client arrives at 10:00, starts at 10:04 and leaves at 10:07. Wait = 4 min, time in the system = 7 min. 24 clients served in one hour: throughput 24 per hour. Desk busy 45 min out of 60: utilisation 45 / 60 = 75%.

A desk busy 100% of the time does **not** guarantee a short wait: it may be saturated, with a long queue behind it.

### Why simulate, and when not to

Real experiments are often too expensive, too dangerous or impossible. Think of buying a million users to test a cloud, stopping a plane's engine in flight, or closing a bridge in a real city. A simulation builds a simplified version of the system **in the computer** and experiments on it.

Four reasons to simulate:

- **Avoid costs**: do not buy 50 servers "just in case".
- **Avoid risks**: no real breakdown on a bank's network.
- **Gain time**: one year of traffic in 10 seconds of computing.
- **Explore "what if?"**: extreme scenarios, systems not built yet.

| Criterion | Real system | Simulation |
| --- | --- | --- |
| Cost of one trial | high | very low |
| Risk | real (breakdowns, losses) | none |
| Repeatability | difficult | identical at will |
| Speed | real time | faster than real |

But "garbage in, garbage out": with false hypotheses or bad input data, the computer gives a result that is completely wrong.

**When not to simulate:** when an exact formula already gives the answer; when measuring for real is easy and safe (2 minutes, no risk); when you have no data at all and would invent every input; when the model costs more than the problem.

Three approaches can evaluate a system, and they complement each other:

| Approach | Principle | At the desk |
| --- | --- | --- |
| Real measurement | observe an existing system | time the waits |
| Analytical model | equations with explicit hypotheses | a formula for the wait |
| Simulation | run a model and test several configurations | compare 1 and 2 desks over a simulated day |

The slides also discuss Netflix's Chaos Monkey, a tool that causes breakdowns on purpose in production to check that the system keeps working. Testing for real is possible when failure is cheap and recoverable; simulation explores what you cannot afford to break.

### Classifying a model: three independent questions

| Question | Answer | Example |
| --- | --- | --- |
| Is there randomness? | **Deterministic**: same inputs, same result | 15% VAT on 200 DT = 30 DT |
| | **Stochastic**: random inputs, different result each run | A client's arrival time |
| Does time matter? | **Static**: time plays no role | Disk space: 500 × 10 GB = 5000 GB |
| | **Dynamic**: the state evolves over time | A queue at 10:00 versus 10:05 |
| How does the state change? | **Continuous**: at every instant | Water level, dh/dt = q |
| | **Discrete events**: only at precise instants | Number of clients changes at arrivals and departures |
| | **Hybrid**: continuous, with sudden switches | Air conditioner: continuous temperature, sudden stop at 20 °C |

The three questions are independent. "Discrete" does not mean "random", nor "whole-number dates". An event at 2.4 min is still a discrete event.

A server under unpredictable load is **stochastic and dynamic**. It is often studied by running the model 100 000 times.

### The four families of models

Crossing the first two questions gives four families. The slides give one example each:

| | Static | Dynamic |
| --- | --- | --- |
| **Deterministic** | storage sizing: 500 employees × 10 GB = 5 000 GB | a satellite's trajectory (Newton's laws, differential equations) |
| **Stochastic** | reliability of a web cluster (**Monte Carlo**) | the traffic of a web server (**discrete-event simulation**) |

**Static and stochastic: the Monte Carlo method.** Three identical servers, each fails on a given day with probability 10%. The site crashes if at least 2 fail the same day. Simulate the state of the 3 servers 100 000 times in Python, and estimate the probability by number of crashes / 100 000. Time plays no role: one photo, many draws. (Here an exact formula exists, 3 × 0.1² × 0.9 + 0.1³ = 0.028, but Monte Carlo also works when none does.)

**A stochastic model must be repeated.** One run in a random world is never enough. The slides' example, four replications of a desk: 4.2, 5.9, 3.8 and 5.1 min, overall mean 4.75 min. Like a die: one throw tells you nothing, 1 000 throws give a representative estimate. Chapter 4 makes this precise.

<details><summary>Check yourself: classify these five models</summary>

1. A dinar to euro converter at a fixed rate. 2. The traffic of a website over 24 h with random clicks. 3. A satellite's trajectory from physics equations. 4. A video game where enemies appear at random. 5. A calculator for a student's average grade.

1 deterministic static. 2 stochastic dynamic. 3 deterministic dynamic. 4 stochastic dynamic. 5 deterministic static.

</details>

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

**4. Experiment and decide**: a validated model lets you compare scenarios.

1. **Define the comparison**: one desk or two, with the same arrival load.
2. **Organise the runs**: same duration and same rules; several replications if the inputs are random.
3. **Analyse the results**: compare the mean wait, its variability and the utilisation.
4. **Justify the decision**: is the better service worth the cost of the second desk?

The cycle is progressive and iterative: if results surprise you, go back to the hypotheses, the data and the validation.

Before coding, describe the same desk with growing precision:

1. **Conceptual model**: "clients arrive, wait, get a service and leave".
2. **Specification**: a desk, a FIFO queue, arrivals and ends of service. If the desk is free, the client starts.
3. **Program**: it manages the queue, the clock and the events, and stores each client's wait.

Chapter 2 details these three levels.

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

### Five traps of the modeller

| Trap | Consequence |
| --- | --- |
| 1. A vague question | weeks of work with no useful conclusion |
| 2. An over-complex model | lost in details, code hard to debug |
| 3. No validation | nice graphs that are completely wrong |
| 4. A single replication | conclusions built on one random draw |
| 5. Abusive extrapolation | a model validated for a small bank used to size an airport |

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
- Say why to simulate, when not to, and name the four families of models.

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
4. **Experiment and decide**: compare scenarios (one desk or two) with the same load, several runs, then weigh the gain against the cost.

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

### Step 6: why simulate, and the four families

**Why simulate?** Trying for real is often too costly, too risky or impossible. A model in the computer costs little, risks nothing, repeats at will and runs faster than reality. But false hypotheses give false results ("garbage in, garbage out").

**When not to:** an exact formula exists; measuring for real is easy and safe; you have no data at all; the model costs more than the problem.

**Four families.** Cross "chance?" with "time?":

| | Static (a photo) | Dynamic (a film) |
| --- | --- | --- |
| Deterministic | storage sizing: 500 × 10 GB | satellite trajectory |
| Stochastic | cluster reliability: Monte Carlo | web server traffic: discrete-event simulation |

**Four indicators** of a desk: wait (before service), time in the system (wait + service), throughput (clients per hour), utilisation (busy time / observed time). Example: arrives 10:00, starts 10:04, leaves 10:07: wait 4 min, time in the system 7 min.

A stochastic model is **run several times**: one run is one throw of a die.

<details><summary>Try it: a game where enemies appear at random, and a fixed-rate dinar to euro converter. Which families?</summary>

The game: stochastic (random enemies) and dynamic (it evolves over time). The converter: deterministic (same input, same output) and static (time plays no role).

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

Q: What does a good model keep?
A: Only what is needed to answer one precise question: the simplest model that still answers it correctly.

Q: The four indicators of a desk?
A: Waiting time, time in the system (wait + service), throughput (clients per unit of time), utilisation (busy time / observed time).

Q: Four reasons to simulate?
A: Avoid costs, avoid risks, gain time, explore "what if?" scenarios.

Q: When should you NOT simulate?
A: When an exact formula exists, when real measurement is easy and safe, when there are no data at all, or when the model costs more than the problem.

Q: Which family is the Monte Carlo method?
A: Static and stochastic: many random draws of one situation, with no time evolution.

Q: Five traps of the modeller?
A: A vague question, an over-complex model, no validation, a single replication, abusive extrapolation.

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
