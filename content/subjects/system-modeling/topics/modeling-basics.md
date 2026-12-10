---
id: modeling-basics
title: Systems, models and the simulation steps
lang: en
minutes: 20
tags: [simulation, modeling, validation]
---

## Learn

### Systems and models

A **system** is a set of parts that work together toward a goal. It can be **natural** (a river, the climate), **designed** by people (a factory, a network) or **social** (a city, a school).

A **model** is a simplified version of a system. We keep only what matters for the question we ask. There are four kinds:

- **mathematical** (equations, probabilities);
- **physical or analogue** (a scale model of a plane in a wind tunnel);
- **conceptual** (a diagram of the ideas and links);
- **computer simulation** (a program that imitates the system over time).

### Why not test the real system?

Testing the real system is often **costly, slow or risky**. Nobody crashes a real plane to test a new wing. A model lets us try many "what if" ideas cheaply.

### Three ways to evaluate performance

1. **Experimental**: measure the real system. It is precise but needs the system to exist.
2. **Simulation**: run a computer model of the system.
3. **Analytic**: solve equations. It is fast, but it needs strong simplifications.

A classic analytic example is the supermarket queue, the **M/M/1 queue**: Poisson arrivals, exponential service times, one server. The formulas give the mean waiting time, the mean queue length and the probability of n customers.

### Performance metrics

- **Response time** (latency): how long one request takes.
- **Throughput**: how many requests are done per unit of time.
- **Resource consumption**: CPU, memory, bandwidth.
- **Scalability**: does it still work when the load grows?
- **Reliability**: how often does it fail?
- **Energy efficiency**: work done per unit of energy.

To compare systems we can use benchmarking, cost-performance analysis, monitoring, multi-criteria analysis or simulation.

### Types of models

| Choice | Meaning |
| --- | --- |
| Deterministic | Same input always gives the same output |
| Stochastic | Contains randomness, outputs vary |
| Static | Time does not matter |
| Dynamic | The state changes over time |
| Continuous | State changes smoothly (a tank filling) |
| Discrete | State changes at separate moments (a customer arrives) |

A queue in a shop is **stochastic, dynamic and discrete**.

### The steps of a simulation study

The full course version has 11 steps:

1. Identify the problem.
2. Formulate it clearly.
3. Collect data.
4. Build the model.
5. Validate the model.
6. Save the model.
7. Choose an experimental plan.
8. Set the simulation conditions.
9. Run the simulation.
10. Interpret the results.
11. Propose improvements.

The short version used in the DS has four steps: **problem analysis**, **modelling and programming**, **experimentation**, **report and conclusion**. The first step is always the problem analysis, never the coding.

### Verification versus validation

These two words are different, and exams love to test them.

- **Verification**: "Did we build the model right?" The program does what the designer meant, with no logic bug. We test with unusual cases, constant times and limit conditions.
- **Validation**: "Did we build the right model?" The model behaves like the real system. It has three aspects: conceptual validity, operational validity and attributed confidence.

### Advantages and limits

Simulation is flexible, safe and cheap compared with real tests, and it can show a system that does not exist yet. But it gives **estimates, not proofs**. A bad model gives confident but wrong answers, and long runs may be needed.

## Learn (beginner)

### A model is a map

A map of your city is not the city. It leaves out trees, cars and people, and keeps only roads. That is what a model is: a simplified copy built to answer one question. A road map is good to find a way, and useless to count trees.

### Why simulate?

Imagine you own a bakery and wonder if a second cashier would shorten the line. You could hire someone for a month and see. That is slow and costs money. Or you could draw the line on paper and play the day many times. That is simulation: playing the situation inside a computer instead of in real life.

### Three tools, three prices

- **Measure** the real bakery: exact, but you must already have the second cashier.
- **Simulate**: good and flexible, but it takes some work to build.
- **Use a formula**: very fast, but only for simple shops.

### Random or not?

If a machine always takes exactly 5 minutes, the model is **deterministic**. If customers arrive at random moments, the model is **stochastic**. Most real systems have some luck in them.

### Verification and validation, by a cake

- Verification: "Did I follow my recipe correctly?"
- Validation: "Does my cake taste like the one in the shop?"

You can follow the recipe perfectly (verified) and still bake the wrong cake (not validated).

### Check yourself

Name the four kinds of models.

<details><summary>Answer</summary>

Mathematical, physical (analogue), conceptual and computer simulation.

</details>

### In one sentence

A simulation study starts from a clear problem, builds a simple model, checks the model twice (verification and validation), and only then runs experiments.

## Key points

- Model types: mathematical, physical, conceptual, simulation.
- Evaluation: experimental, simulation, analytic.
- Stochastic means random. Dynamic means it changes over time. Discrete means separate events.
- First step of a study: analyse the problem.
- Verification: model matches the design. Validation: model matches reality.
- M/M/1: Poisson arrivals, exponential service, one server.

## Cards

Q: What is a model?
A: A simplified representation of a system, keeping only what matters for the question.

Q: Name the four kinds of models.
A: Mathematical, physical (analogue), conceptual and computer simulation.

Q: Name the three ways to evaluate performance.
A: Experimental, simulation and analytic.

Q: What does M/M/1 mean?
A: Poisson arrivals, exponential service times, one server.

Q: Deterministic or stochastic: customers arrive at random times.
A: Stochastic.

Q: Name three performance metrics.
A: Response time, throughput and resource consumption (also scalability, reliability, energy).

Q: What is the first step of a simulation study?
A: Problem analysis and formulation.

Q: Give the four steps of the DS version.
A: Problem analysis, modelling and programming, experimentation, report and conclusion.

Q: Verification in one line?
A: Checking that the model is implemented correctly, as the designer intended.

Q: Validation in one line?
A: Checking that the model reproduces the behaviour of the real system.

Q: Name the three aspects of validation.
A: Conceptual validity, operational validity and attributed confidence.

Q: Name one limit of simulation.
A: It gives estimates, not proofs, and a wrong model gives wrong answers.

## Quiz

### What is the first step of a simulation study?
- [ ] Write the program
- [x] Analyse and formulate the problem
- [ ] Run the experiments
> Always start from a clear problem.

### A model reproduces the real system's behaviour. Which concept is this?
- [ ] Verification
- [x] Validation
- [ ] Debugging
> Validation compares the model with reality.

### Which model is stochastic, dynamic and discrete?
- [ ] A rolling ball with no friction
- [x] A queue at a post office
- [ ] A static map
> Random arrivals, state changes over time, and customers arrive one by one.

### Which is NOT a performance metric?
- [ ] Throughput
- [x] Colour of the interface
- [ ] Response time
> Metrics measure how well the system works.

## Practice

1. A university wants to know if a second printer will shorten the queue. Say which kind of model you would use (deterministic or stochastic, static or dynamic, continuous or discrete) and why.
   <details><summary>Solution</summary>

   The model is stochastic, because students arrive at random times and printing times vary. It is dynamic, because the queue changes over time. It is discrete, because the state changes only when a student arrives or finishes printing.

   </details>

2. Explain the difference between verification and validation with a bank queue model.
   <details><summary>Solution</summary>

   Verification: we check the code. For example, with constant arrival and service times we can compute the answer by hand and see that the program gives the same number. Validation: we compare the model's average waiting time with the waiting time measured in the real bank. If they are close, the model is valid.

   </details>
