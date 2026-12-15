---
id: discrete-event-simulation
title: Discrete-event simulation, queues and SimPy
lang: en
minutes: 40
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

### The main loop, as a picture

```mermaid
flowchart TD
  A[Take the earliest event from the event list] --> B[Move the clock to its time]
  B --> C[Update the state LQ and LS]
  C --> D[Schedule the new events it causes]
  D --> E[Update the statistics]
  E --> F{Is it the end event E?}
  F -- no --> A
  F -- yes --> G[Stop and report the measures]
```
<p class="caption">Every hand simulation in the exams is this loop, written as one table row per turn.</p>

### A hand simulation, as the exam asks it

Every exam so far has one big exercise: simulate a small system by hand. You get the gaps between arrivals and the service times. You fill a table with one row per event.

The columns are always the same:

| Column | What you write |
| --- | --- |
| t | The clock, the time of the event |
| Event | A (arrival or failure), D (departure or end of repair), E (end) |
| Entity | Which car, client or machine |
| LQ | How many wait in the queue, after the event |
| LS | How many are in service, after the event |
| Event list | The future events, with their times |
| Statistics | The counters asked, updated cumulatively |

**Step 1: turn gaps into times.** The statement gives gaps, so add them up. Gaps 0, 5, 2, 7 give arrivals at 0, 5, 7, 14.

**Step 2: process events in time order.** At an arrival, the client takes a free server, or joins the queue. At a departure, the server takes the next client in the queue, or becomes free.

**Step 3: schedule what follows.** When a service starts at time s with duration d, write the departure at s + d in the event list.

### Simultaneous events

Two events can fall on the same time, for example a departure and an arrival at t = 18. You must choose an order and say it. A common choice is "departure first", because it frees a place for the newcomer.

In the 2025 parking exercise the order changes nothing, because a space is always free. In a full system it can change who waits, so always write your convention.

<details><summary>Check yourself: cars arrive with the gaps 0, 5, 2. When do they arrive?</summary>

At 0, 5 and 7. The gaps add up: 0, then 0 + 5, then 5 + 2.

</details>

### Example: the parking of the 2025 exam

A parking has 3 spaces. Cars arrive with the gaps 0, 5, 2, 7, 4, 6, 3 and park for 6, 8, 10, 4, 9, 5, 7 minutes. The statistics asked are:

- **S**: the sum of response times of departed cars (wait plus stay);
- **F**: the number of cars that stayed 5 minutes or more;
- **ND**: the number of departures.

The arrivals are at 0, 5, 7, 14, 18, 24, 27, and the departures at 6, 13, 17, 18, 27, 29, 34. At most 2 cars are parked at once, so nobody waits and LQ stays 0.

So S = 6 + 8 + 10 + 4 + 9 + 5 + 7 = 49, F = 6 and ND = 7.

### Finite population: the repair shop

The 2026 exam uses another kind of system. A factory has a few machines and one technician. A working machine can break down, and a broken one waits for the technician.

Here the "clients" are the machines themselves, so the population is **finite**. Two rules follow from that:

- A machine that is broken, or in repair, **cannot break again**.
- If all machines are down when a failure is planned, that failure **waits** until a machine comes back.

LS counts the machines down (waiting or in repair), from 0 to the number of machines. LQ counts the machines waiting for the technician, so LQ = LS - 1 while the technician works.

<details><summary>Check yourself: 4 machines, LS = 4. Can the next failure happen now?</summary>

No. All 4 machines are down, so none can break. The planned failure waits until a repair ends.

</details>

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

### Worked example: the repair shop of the 2026 exam

**Task.** A factory has 4 identical machines and one technician, who repairs in the order of failures. A machine that is down cannot fail again. The gaps between failures are 0, 15, 10, 20, 12, 18, 8, and the repair times are 30, 45, 25, 40, 35, 50, 28. Simulate up to 480 minutes. Compute NB (repairs of 30 minutes or less), NR (machines repaired) and TM (mean time per failure).

**Step 1: failure times.** Add the gaps: 0, 15, 25, 45, 57, 75, 83. Repair times are used in the order the repairs start: the first repair takes 30, the second 45, and so on.

**Step 2: pick the machine.** When several machines work, we let the one that has worked the longest fail first. This label changes no number in the answer.

**Step 3: fill the table.** At equal times we process the departure first. Statistics are cumulative.

| t | Event | Machine | LQ | LS | Event list after | NB | NR | TM |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | A | M1 | 0 | 1 | A 15, D(M1) 30 | 0 | 0 | |
| 15 | A | M2 | 1 | 2 | A 25, D(M1) 30 | 0 | 0 | |
| 25 | A | M3 | 2 | 3 | D(M1) 30, A 45 | 0 | 0 | |
| 30 | D | M1 | 1 | 2 | A 45, D(M2) 75 | 1 | 1 | 30.0 |
| 45 | A | M4 | 2 | 3 | A 57, D(M2) 75 | 1 | 1 | 30.0 |
| 57 | A | M1 | 3 | 4 | D(M2) 75, A 75 | 1 | 1 | 30.0 |
| 75 | D | M2 | 2 | 3 | A 75, D(M3) 100 | 1 | 2 | 37.5 |
| 75 | A | M2 | 3 | 4 | D(M3) 100, A waits | 1 | 2 | 37.5 |
| 100 | D | M3 | 2 | 3 | A 100, D(M4) 140 | 2 | 3 | 33.3 |
| 100 | A | M3 | 3 | 4 | D(M4) 140 | 2 | 3 | 33.3 |
| 140 | D | M4 | 2 | 3 | D(M1) 175 | 2 | 4 | 35.0 |
| 175 | D | M1 | 1 | 2 | D(M2) 225 | 2 | 5 | 35.0 |
| 225 | D | M2 | 0 | 1 | D(M3) 253 | 2 | 6 | 37.5 |
| 253 | D | M3 | 0 | 0 | E 480 | 3 | 7 | 36.1 |
| 480 | E | | 0 | 0 | | 3 | 7 | 36.1 |

**Step 4: the blocked failure.** The failure planned at 83 finds LS = 4: all machines are down. It cannot happen, so it waits for the next repair end, at 100.

**Step 5: the results.** NB = 3 (the repairs of 30, 25 and 28). NR = 7. TM = (30 + 45 + 25 + 40 + 35 + 50 + 28)/7 = 253/7 = 36.1 minutes.

**Check the result.** The repairs run back to back from 0 to 253, and 253 is the sum of the seven repair times. That is right, because the technician never sits idle while a machine waits.

The exam solution counts only the repair time in TM. If your teacher means the full time a machine is unavailable, from failure to restart, add the waits. That gives 30 + 60 + 75 + 95 + 118 + 150 + 153 = 681, so 681/7 = 97.3 minutes. Write which one you compute.

### Common mistakes

- **Using the gaps as times.** The statement gives gaps between arrivals. Add them up before you start.
- **Taking service times in client order when clients wait.** In the repair shop, repair times are given in the order repairs start.
- **Letting a broken machine break again.** In a finite population, only working machines can fail.
- **Forgetting the end event E.** The table ends with E at the end time, with the final values of the statistics.
- **Not saying the order of simultaneous events.** Write your rule once, for example "departure first".
- **Mixing up LQ and LS.** LQ counts only those who wait. LS counts those in service, or down in the repair shop.

### In one sentence

A hand simulation is the event loop as a table: add the gaps, take events in time order, and update LQ, LS, the event list and the counters.

## Learn (beginner)

### What you will be able to do

- Say whether a system has an infinite or a finite population, and why.
- Turn gaps between arrivals into arrival times.
- Fill a hand-simulation table with t, the event, LQ, LS and the event list.
- Compute cumulative counters like S, F, ND, NB, NR and TM.
- Read a small SimPy program and say what Resource and timeout do.

### Step 1: skip the boring parts

A **simulation** imitates a real system on paper or on a computer. Think of a day at a bakery. You could watch the clock second by second. That is **time-stepping**.

Or you write down only the moments that matter: "9:03 a customer arrives", "9:07 the customer leaves". Jumping from one moment to the next is **event scheduling**. Nothing changes in between, so we skip that time.

<details><summary>Try it: why is event scheduling faster for a shop with 10 customers a day?</summary>

Because it handles only about 20 moments (arrivals and departures). Time-stepping would update the shop every second, all day, even when the shop is empty.

</details>

### Step 2: the words of a model

An **event** is a moment that changes the system: A for an arrival, D for a departure, E for the end. The **state** is what describes the system now. In the exams it is two numbers.

- **LQ**: how many wait in line.
- **LS**: how many are being served.

Example: one cashier serves Ali, and Sara waits. Then LS = 1 and LQ = 1.

<details><summary>Try it: two cashiers, both busy, three people waiting. What are LS and LQ?</summary>

LS = 2 and LQ = 3. LS counts those being served, LQ counts only those waiting.

</details>

### Step 3: the to-do list of the future

The **event list** is a to-do list of future events, sorted by time. For example: "at 6, car 1 leaves; at 7, car 3 arrives". The simulator always does the first item, moves the clock to its time, and changes LQ and LS.

When it starts a service, it adds the end of that service to the list. Start at 5 with a service of 8, and you write "D at 13".

<details><summary>Try it: a service starts at 14 and lasts 4. What do you add to the list?</summary>

A departure D at 18, because 14 + 4 = 18.

</details>

### Step 4: from gaps to times

Exams give **gaps**: the time between one arrival and the next. Add them up to get the times. Gaps 0, 5, 2, 7 give 0, then 0 + 5 = 5, then 5 + 2 = 7, then 7 + 7 = 14.

| Gap | 0 | 5 | 2 | 7 |
| --- | --- | --- | --- | --- |
| Arrival time | 0 | 5 | 7 | 14 |

<details><summary>Try it: gaps 0, 10, 5, 20. What are the arrival times?</summary>

0, 10, 15, 35. Each time is the previous time plus the gap.

</details>

### Step 5: infinite or finite population

The **population** is where the clients come from. If it is huge, like the people of a city, arrivals do not depend on how many are inside. That is an **infinite population**. A vet clinic is an example.

If there are only a few clients, like 4 machines that break down, a client inside cannot arrive again. So arrivals slow down when many are inside. That is a **finite population**.

<details><summary>Try it: 12 pumps, one technician, a broken pump cannot break again. Which population?</summary>

Finite. The arrival rate of failures depends on how many pumps are already broken.

</details>

### Step 6: the repair shop rules

In a repair shop, a "client" is a broken machine, and the server is the technician. LS counts the machines that are down, waiting or in repair. LQ counts those waiting, so LQ = LS - 1 while the technician works.

If every machine is already down, no machine can break. A planned failure then waits until a repair ends.

<details><summary>Try it: 3 machines. M1 in repair, M2 waiting, M3 works. What are LS and LQ?</summary>

LS = 2 (M1 and M2 are down) and LQ = 1 (only M2 waits).

</details>

### Step 7: one cashier in SimPy

**SimPy** is a Python library that runs the event list for you. A cashier is a `Resource` with capacity 1. A customer asks for it with `request()` and waits at `yield req`. Then `yield env.timeout(4)` means "the service takes 4".

The line is **FIFO**: first in, first out. In a `PriorityResource`, a smaller number goes first, like first place in a race.

<details><summary>Try it: priorities 2, 0 and 1 wait for a PriorityResource. Who is served first?</summary>

The request with priority 0, because the smallest number is the most important.

</details>

### Exam recipe: hand simulation with servers

1. Add the gaps to get the arrival times.
2. Write the first row: the first arrival at t = 0, and the end E at the end time.
3. Take the earliest event in the list.
4. Arrival: if a server is free, LS + 1 and schedule its departure. Otherwise LQ + 1.
5. Departure: if LQ > 0, LQ - 1 and start the next service. Otherwise LS - 1.
6. Update the counters (S, F, ND...) at each departure.
7. Write the row: t, event, client, LQ, LS, event list. Repeat until E.

### Exam recipe: the repair shop (finite population)

1. Add the gaps to get the planned failure times.
2. Use the repair times in the order repairs start.
3. A failure can happen only if at least one machine works. If none works, it waits for the next repair end.
4. Failure: if the technician is free, start the repair. Otherwise the machine waits (LQ + 1). LS + 1 in both cases.
5. End of repair: NR + 1, NB + 1 if the repair took 30 or less, update TM. Start the next waiting repair.
6. At equal times, write your order, for example "repair end first".

### Exam recipe: choose the queue model

1. Is the source of clients huge? Then it is an infinite population (M/M/1 for one server).
2. Can a client inside not arrive again, like a broken machine? Then it is a finite population.
3. Name the key feature: arrivals independent of the state, or arrivals that depend on how many are inside.

### Exam-style exercise, solved slowly

**Statement.** A workshop has 3 machines and one technician. The gaps between failures are 0, 10, 5, 20, 15. The repair times are 20, 25, 15, 30, 10, in the order repairs start. Simulate. Compute NB (repairs of 30 minutes or less), NR and TM (mean repair time).

**Decision 1: failure times.** 0, 10, 15, 35, 50.

**Decision 2: the first three failures.** M1 fails at 0, and the technician is free, so its repair runs from 0 to 20. M2 fails at 10 and waits (LQ = 1). M3 fails at 15 and waits (LQ = 2, LS = 3).

**Decision 3: the first repair ends at 20.** M1 works again. M2 starts its repair, which takes the second time, 25. It ends at 45.

**Decision 4: the failure at 35.** Only M1 works, so M1 breaks. The technician is busy, so M1 waits.

**Decision 5: the rest.** M3 is repaired from 45 to 60 (15). M2 is back at 45 and breaks at 50. M1 is repaired from 60 to 90 (30). M2 is repaired from 90 to 100 (10).

| t | Event | Machine | LQ | LS | Event list after | NB | NR | TM |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | A | M1 | 0 | 1 | A 10, D(M1) 20 | 0 | 0 | |
| 10 | A | M2 | 1 | 2 | A 15, D(M1) 20 | 0 | 0 | |
| 15 | A | M3 | 2 | 3 | D(M1) 20, A 35 | 0 | 0 | |
| 20 | D | M1 | 1 | 2 | A 35, D(M2) 45 | 1 | 1 | 20.0 |
| 35 | A | M1 | 2 | 3 | D(M2) 45, A 50 | 1 | 1 | 20.0 |
| 45 | D | M2 | 1 | 2 | A 50, D(M3) 60 | 2 | 2 | 22.5 |
| 50 | A | M2 | 2 | 3 | D(M3) 60 | 2 | 2 | 22.5 |
| 60 | D | M3 | 1 | 2 | D(M1) 90 | 3 | 3 | 20.0 |
| 90 | D | M1 | 0 | 1 | D(M2) 100 | 4 | 4 | 22.5 |
| 100 | D | M2 | 0 | 0 | E | 5 | 5 | 20.0 |

**Answer.** NB = 5, since every repair takes 30 or less. NR = 5. TM = (20 + 25 + 15 + 30 + 10)/5 = 100/5 = 20 minutes. If TM means the full time down, the downtimes are 20, 35, 45, 55, 50, so TM = 205/5 = 41 minutes.

### Remember this

- Gaps first: add them up to get the times.
- One row per event: t, event, who, LQ, LS, event list, counters.
- Arrival: free server or queue. Departure: next in queue or free server.
- Finite population: a client inside cannot arrive again.
- Simultaneous events: choose an order and write it.
- SimPy: Environment, process, timeout, Resource (FIFO), PriorityResource (small number first).

## Key points

- Time-stepping uses regular steps. Event scheduling jumps to the next event.
- A model has state variables, events, an event list and statistics.
- M/M/1: one server, Poisson arrivals, exponential service.
- SimPy: Environment, process, timeout, Resource (FIFO, limited capacity).
- PriorityResource: smaller number means higher priority.
- Hand simulation: add the gaps, one row per event, cumulative counters, end event E.
- Finite population (repair shop): a machine down cannot fail; a failure with all machines down waits.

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

Q: The statement gives gaps 0, 5, 2, 7 between arrivals. What are the arrival times?
A: 0, 5, 7 and 14. Add the gaps one after the other.

Q: What are the columns of a hand-simulation table?
A: t, the event, the entity, LQ, LS, the event list and the cumulative statistics.

Q: In a repair shop, can a machine that is down fail again?
A: No. Only working machines can fail, so the population is finite.

Q: 4 machines are all down when a failure is planned. What happens?
A: The failure waits until a repair ends and a machine works again.

Q: Two events fall on the same time. What must you do?
A: Choose an order, for example departure first, and write it in your answer.

Q: In the repair shop, what are LS and LQ?
A: LS counts the machines down (waiting or in repair). LQ counts those waiting, so LQ = LS - 1 while the technician works.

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

### Gaps between failures 0, 15, 10, 20. When is the fourth failure planned?
- [ ] 20
- [x] 45
- [ ] 35
> Add the gaps: 0, 15, 25, 45.

### A repair shop has 4 machines and LS = 4. A failure is planned now. What happens?
- [ ] LS becomes 5
- [x] The failure waits for the next repair end
- [ ] The failure is lost
> No machine works, so none can break until one comes back.

### Repair times 30, 45, 25 run back to back from t = 0. When does the third repair end?
- [ ] 75
- [x] 100
- [ ] 25
> 30 + 45 + 25 = 100.

## Practice

1. Explain the difference between a single server with infinite population and with finite population.
   <details><summary>Solution</summary>

   With an infinite population the arrival rate stays the same whatever the number of customers inside, since the source is huge. With a finite population (for example 5 machines) every customer already inside is no longer a possible new arrival, so the arrival rate drops when many are in the system.

   </details>

2. A phone factory has three stages: assembly, test and packing. Say how to model it in SimPy.
   <details><summary>Solution</summary>

   Each stage is a Resource with its own capacity (workers or machines). Each phone is a process that requests assembly, waits `env.timeout(assembly_time)`, releases it, then does the same for test and packing. Queues form in front of each stage, and we record the time each phone spends in the system.

   </details>

3. A car wash has 2 bays and an unlimited queue. Cars arrive with the gaps 0, 2, 3, 1, 6, 2 and are washed in 5, 6, 4, 3, 2, 4 minutes. Simulate up to 60 minutes with departures first at equal times. Which car waits, and how long? Compute S (sum of response times) and ND.
   <details><summary>Solution</summary>

   Arrivals: 0, 2, 5, 6, 12, 14. Car 1 is washed 0 to 5, car 2 from 2 to 8. At 5 car 1 leaves first, then car 3 takes its bay, 5 to 9.

   At 6 both bays are busy, so car 4 waits (LQ = 1). At 8 car 2 leaves and car 4 starts, 8 to 11. Car 5 is washed 12 to 14 and car 6 from 14 to 18.

   Only car 4 waits, for 2 minutes. The response times are 5, 6, 4, 5, 2, 4, so S = 26 and ND = 6.

   </details>

4. Gaps between failures 0, 10, 5, 20, 15 and repair times 20, 25, 15, 30, 10 for 3 machines and one technician. When does the last repair end, and how many machines wait at t = 35?
   <details><summary>Solution</summary>

   Failures at 0, 10, 15, 35, 50. The repairs run back to back: 0-20, 20-45, 45-60, 60-90, 90-100. The last one ends at 100.

   At t = 35, M2 is in repair and M3 and M1 wait, so LQ = 2 and LS = 3.

   </details>
