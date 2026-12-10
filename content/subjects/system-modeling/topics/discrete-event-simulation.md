---
id: discrete-event-simulation
title: Discrete-event simulation, queues and SimPy
lang: en
minutes: 25
tags: [simulation, events, queue, simpy, mm1]
prereqs: [modeling-basics]
---

## Learn

### Two ways to move time

A dynamic simulation must make time pass. There are two main ways.

- **Time-stepping** (fixed increment): the clock advances by a small regular step, for example 1 second. At each step we update the system. It is simple, but we waste work when nothing happens.
- **Event scheduling** (next event): the clock **jumps** from one event to the next. Between events nothing changes, so we skip that time.

Most queue models use event scheduling. A model where state changes at separate moments is a **discrete-event** model.

### The parts of a discrete-event model

- **State variables**: what describes the system now, for example the queue length `LQ(t)` and the number of busy servers `LS(t)`.
- **Events**: things that change the state, for example an arrival `A`, a departure `D`, the end of the simulation `E`.
- **Event list** (event queue): the future events sorted by time. The simulator always takes the earliest one, moves the clock to its time, and runs its handler.
- **Statistics**: counters updated at events, such as the sum of waiting times.

The main loop: take the earliest event, advance the clock, update the state, schedule new events, repeat until the end event.

### Queue vocabulary

A queue is described by its arrivals, its service, the number of servers and the capacity or population:

- **Infinite population**: customers come from a huge source, so arrivals do not depend on how many are inside (a shop, a website).
- **Finite population**: a limited number of customers (10 machines that break and call a repairman), so arrivals slow down when many are already in the system.
- **Finite queue**: the waiting room has a size limit, and extra customers are lost.

The **M/M/1** queue has Poisson arrivals (exponential gaps between customers), exponential service time and one server. A vet clinic with one vet, random arrivals, random consultation lengths and an unlimited waiting room is an M/M/1 queue.

### Example: a hand simulation of a parking

A parking has 3 spaces. Cars arrive with the gaps 0, 5, 2, 7, 4, 6, 3 and park for 6, 8, 10, 4, 9, 5, 7 minutes. We build a table with the clock and state, and update statistics at each event:

- **S**: the sum of response times of departed cars;
- **F**: the number of cars that stayed 5 minutes or more;
- **ND**: the number of departures.

This is exactly what a program does with an event list, so a hand simulation is a good way to understand it. Details of this exercise are in the 2025 exam solutions.

### SimPy: discrete-event simulation in Python

**SimPy** models each customer as a **process**, a Python generator that uses `yield` to wait. The key parts:

- `env = simpy.Environment()` is the core object: it holds the clock and the event list.
- `env.process(my_function(env))` creates a process.
- `yield env.timeout(d)` waits for d time units.
- `simpy.Resource(env, capacity=n)` is a standard resource: a **FIFO** queue with limited capacity (a server, a cashier).
- `simpy.PriorityResource` serves requests by priority. **A smaller number means a higher priority.**
- `env.run(until=T)` runs the simulation.

```python
import simpy

def customer(env, name, server):
    arrive = env.now
    with server.request() as req:      # ask for the server
        yield req                       # wait until we get it
        print(name, "waited", env.now - arrive)
        yield env.timeout(4)            # service takes 4

def source(env, server):
    for i, gap in enumerate([0, 2, 1, 5]):
        yield env.timeout(gap)
        env.process(customer(env, f"C{i+1}", server))

env = simpy.Environment()
server = simpy.Resource(env, capacity=1)
env.process(source(env, server))
env.run()
```

With arrivals at 0, 2, 3 and 8 and a service time of 4, the waits are 0, 2, 5 and 4. The first customer holds the server, so the next ones wait their turn.

## Learn (beginner)

### Skipping the boring parts

Think of a day at a bakery. You can watch the clock second by second (time-stepping). Or you can write down only the interesting moments: "9:03 a customer arrives", "9:07 the customer leaves", "9:08 another arrives". Jumping straight from one moment to the next is the event method. It saves time because nothing happens in between.

### The to-do list of the future

The simulator keeps a to-do list of future events sorted by time, like "at 9:07 customer 1 leaves". It always does the first item, sets the clock to that time, changes the shop (queue longer or shorter), and adds new items to the list. When the list reaches the end event, it stops.

### One cashier, one line

A cashier serves one person at a time. Others wait in line. In SimPy the cashier is a `Resource` with capacity 1. A customer asks for it with `request()` and waits at `yield req`. When the cashier is free, the customer goes on. The line is first come, first served.

### Why priority numbers look backwards

In `PriorityResource` a **smaller number means more important**. Think of a race: first place is number 1, and 1 is better than 5.

### Check yourself

What is the event list?

<details><summary>Answer</summary>

The future events sorted by time. The simulator always processes the earliest one.

</details>

### In one sentence

Discrete-event simulation jumps from event to event using a sorted event list, and SimPy lets us write each customer as a small Python function.

## Key points

- Time-stepping uses regular steps. Event scheduling jumps to the next event.
- A model has state variables, events, an event list and statistics.
- M/M/1: one server, Poisson arrivals, exponential service.
- SimPy: Environment, process, timeout, Resource (FIFO, limited capacity).
- PriorityResource: smaller number means higher priority.

## Cards

Q: Time-stepping versus event scheduling?
A: Time-stepping advances the clock by fixed small steps. Event scheduling jumps to the time of the next event.

Q: What is the event list?
A: The future events sorted by time. The simulator always processes the earliest one.

Q: Give two state variables of a queue model.
A: The queue length LQ(t) and the number of busy servers LS(t).

Q: Infinite versus finite population?
A: Infinite: arrivals do not depend on how many customers are inside. Finite: a limited set of customers, so arrivals depend on the state.

Q: Which queue is described by Poisson arrivals, exponential service and one server?
A: M/M/1.

Q: What is the core object of SimPy?
A: The Environment.

Q: How do we create a process in SimPy?
A: env.process(my_function(env)).

Q: What does simpy.Resource model?
A: A server with limited capacity and a FIFO waiting queue.

Q: In PriorityResource, which request goes first?
A: The one with the smaller priority number.

Q: What does `yield env.timeout(5)` do?
A: The process waits for 5 time units.

## Quiz

### In discrete-event simulation, how does the clock move?
- [ ] By fixed steps
- [x] It jumps to the next event time
- [ ] Randomly
> The event queue gives the next time.

### What is the core object of SimPy?
- [ ] Process
- [x] Environment
- [ ] Timeout
> The Environment holds the clock and event list.

### A PriorityResource gets requests with priorities 2, 0 and 1. Which is served first?
- [ ] 2
- [x] 0
- [ ] 1
> The smallest number has the highest priority.

### One vet, random Poisson arrivals, exponential consultations, unlimited waiting room. Which model?
- [ ] M/M/2
- [x] M/M/1
- [ ] Finite population
> Single server with infinite population.

## Practice

1. Explain the difference between a single server with infinite population and with finite population.
   <details><summary>Solution</summary>

   With an infinite population the arrival rate stays the same whatever the number of customers inside, since the source is huge. With a finite population (for example 5 machines) every customer already inside is no longer a possible new arrival, so the arrival rate drops when many are in the system.

   </details>

2. A phone factory has three stages: assembly, test and packing. Say how to model it in SimPy.
   <details><summary>Solution</summary>

   Each stage is a Resource with its own capacity (workers or machines). Each phone is a process that requests assembly, waits `env.timeout(assembly_time)`, releases it, then does the same for test and packing. Queues form in front of each stage, and we record the time each phone spends in the system.

   </details>
