---
id: sed-fifo-queue
title: Discrete-event simulation of a FIFO desk (chapter 2)
lang: en
minutes: 40
tags: [simulation, discrete-event, queue, fifo, measures]
prereqs: [sim-study-basics]
sources:
  - title: Chapitre 2, simulation à événements discrets
    url: https://drive.google.com/file/d/1O0YWJDH42mqk_sR3utt9AkCwasX8BUzt/view
  - title: Chapitre 2 (version complète)
    url: https://drive.google.com/file/d/1Hlv7-nV9ERuE-Am8mHCM97bWlUUAFX4w/view
  - title: Chapitre 2, exercices corrigés
    url: https://drive.google.com/file/d/1HLCNeRzLD28wpT1JJnlSxWI1Gmsy2uo8/view
---

## Learn

### What a discrete-event simulation is

A **discrete-event simulation** (SED) follows a system through a chronological list of **events** that change its state. Between two events, the state variables stay the same.

So the clock **jumps** from one event to the next. Three events need three visits. A clock ticking every minute would make many more visits for the same result.

### Events and activities

- An **event** happens at one instant and changes the state: an arrival, an end of service.
- An **activity** lasts. It starts with one event and ends with another: a service runs from "start of service" to "end of service".

### The queue versus the event list

- The **queue** (file) answers "who is waiting now?". It only holds clients who are present.
- The **event list** (échéancier) answers "what will happen?". It holds future events with their dates.

A client can be in the event list without being in the queue. An end of service is scheduled only when that service **starts**, because end = start + duration.

The loop is always the same: take the nearest event from the list, move the clock to its date, apply its rule, then add any newly scheduled events.

### The running example: A, B, C

One agent, FIFO queue. Clients (arrival, service): A(1, 4), B(3, 2), C(4, 3).

| After | Events handled | In service | Queue | Event list |
| --- | --- | --- | --- | --- |
| t = 1 | A arrives, agent free, A starts. FIN(A, 5) scheduled | A | empty | ARR(B,3), ARR(C,4), FIN(A,5) |
| t = 3 | B arrives, agent busy, B joins the queue | A | B | ARR(C,4), FIN(A,5) |
| t = 4 | C arrives, joins behind B | A | B, C | FIN(A,5) |
| t = 5 | A leaves, B starts. FIN(B, 7) scheduled | B | C | FIN(B,7) |
| t = 7 | B leaves, C starts. FIN(C, 10) scheduled | C | empty | FIN(C,10) |
| t = 10 | C leaves | none | empty | empty |

At t = 7 the queue is empty, but the run cannot stop: C is in service and FIN(C, 10) is still pending. Without a horizon, stop when the queue, the agent and the event list are all empty.

### The FIFO recurrence

For one agent, clients taken in arrival order:

- **start = max(arrival, previous departure)**
- **departure = start + service**
- **wait = start − arrival**
- **stay (séjour) = departure − arrival = wait + service**

| Client | Arrival | Service | Start | Departure | Wait |
| --- | --- | --- | --- | --- | --- |
| A | 1 | 4 | 1 | 5 | 0 |
| B | 3 | 2 | 5 | 7 | 2 |
| C | 4 | 3 | 7 | 10 | 3 |

Mean wait = (0 + 2 + 3) / 3 = 5/3 ≈ 1.67 min.

A date reads "at minute …". A duration reads "for … minutes". The difference of two dates is a duration. "departure = arrival + service" is only right when the wait is zero.

### Two families of measures

| Measure | Family | Divide by |
| --- | --- | --- |
| Mean wait, mean stay | **Per client** | Number of clients |
| Utilisation (occupation) | **Over time** | Agents × window length |
| Throughput (débit) | **Over time** | Window length |
| Mean queue length | **Over time** | Window length (area under Q(t) / duration) |

Example (exercise 5): A(0, 3), B(2, 2), C(6, 2), window [0, 8].

| Client | Start | Departure | Wait | Stay |
| --- | --- | --- | --- | --- |
| A | 0 | 3 | 0 | 3 |
| B | 3 | 5 | 1 | 3 |
| C | 6 | 8 | 0 | 2 |

- Mean wait = 1/3 ≈ 0.33 min. Mean stay = 8/3 ≈ 2.67 min.
- Utilisation = (3 + 2 + 2) / 8 = 87.5%. The agent rests from 5 to 6.
- Throughput = 3 / 8 = 0.375 client/min.
- Mean queue = 1 client-minute / 8 = 0.125 client. The area under Q(t) equals the sum of the waits.
- Check: mean stay = mean wait + mean service = 1/3 + 7/3 = 8/3.

**Every result must name its population (which clients?) and its window (which interval?).** Otherwise two correct numbers look contradictory.

### Same volume, different wait

Four clients of 2 min each, window [0, 12].

| Profile | Arrivals | Waits | Mean wait | Utilisation |
| --- | --- | --- | --- | --- |
| Regular | 0, 3, 6, 9 | 0, 0, 0, 0 | 0 | 8/12 ≈ 66.7% |
| Grouped | 0, 0.5, 1, 1.5 | 0, 1.5, 3, 4.5 | 2.25 min | 8/12 ≈ 66.7% |

Utilisation and throughput describe the agent's work: identical. Waiting describes the clients' experience: very different. A daily total hides the peaks.

### Conventions are part of the model

- **Simultaneous events**: if an end of service and an arrival share a date, which goes first? With no waiting room, it decides whether the client is accepted or refused.
- **Equal arrivals**: if B and C arrive together, the order changes their waits (1.25 min versus 1 min in exercise 7). Both answers are right. The report must state the rule.
- **Several agents**: say which agent a client takes when two are free, for example the lowest number.

### Two agents

A(1, 4), B(3, 2), C(4, 3), two agents, one shared FIFO queue, agent 1 first when both are free.

| Client | Agent | Start | End | Wait |
| --- | --- | --- | --- | --- |
| A | 1 | 1 | 5 | 0 |
| B | 2 | 3 | 5 | 0 |
| C | 1 | 5 | 8 | 1 |

Overall utilisation = total work / (agents × window) = 9 / (2 × 10) = 45% on [0, 10], or 9 / 16 = 56.25% on [0, 8]. A utilisation only means something with its window.

Compared with one agent, the mean wait drops from 1.67 to 0.33 min. Utilisation drops because capacity doubled, not because agents work badly. Throughput is the same 3/10 client/min.

### Cutting the window

Observe A, B, C only on [0, 6]. At t = 6, A has left, B is in service, C waits. The event list holds FIN(B, 7). C's end is not scheduled yet.

- Utilisation: A 4 min + B 1 min = 5 / 6 ≈ 83.3%. Counting all 9 min of service would give 150%, which is impossible.
- Throughput: only A left, so 1/6 client/min.
- Queue area: 1 client (3 → 4) + 2 (4 → 5) + 1 (5 → 6) = 4 client-min, so mean queue 4/6 ≈ 0.67.

### Breakdowns cancel events

A machine makes 6 min parts from t = 0. It breaks at 20 and is repaired at 30. Parts end at 6, 12, 18. The 4th part had 2 min done, and its end was planned at 24.

| Rule | 4th part | Ends after repair |
| --- | --- | --- |
| Resume | 30 + 4 = 34 | 34, 40, 46, 52, 58 |
| Restart | 30 + 6 = 36 | 36, 42, 48, 54, 60 |

At t = 20, the simulator must **remove** FIN(24) from the event list. Otherwise it would count the part at 24 during the breakdown, then again after repair.

### The corrected program

```python
fin_agent = 0
for c in clients:                  # in arrival order
    debut = max(c.arrivee, fin_agent)
    depart = debut + c.service
    attente = debut - c.arrivee
    fin_agent = depart
occupation = temps_occupe_dans_fenetre / (nb_agents * H)
```

Typical bugs: `debut = arrivee` ignores a busy agent. `depart - arrivee` is the stay, not the wait. `somme_services / nb_clients` is a mean service, not a utilisation.

<details><summary>Check yourself</summary>

At t = 1, ARR(B, 3) is in the event list. Is B in the queue?

No. B is a future event. B enters the queue only at t = 3, when its arrival is handled.

</details>

## Key points

- SED: the clock jumps from event to event. The state is constant in between.
- Event = instant, activity = duration between two events.
- Queue: who waits now. Event list: what will happen. An end is scheduled when its service starts.
- start = max(arrival, previous departure), departure = start + service, wait = start − arrival.
- Per-client measures divide by clients. Time measures divide by the window (and agents).
- Name the population and the window. Write every tie-breaking rule into the model.

## Cards

Q: Define a discrete-event simulation.
A: A model that follows a chronological list of events that change the state. Between two events the state does not change.

Q: Event versus activity?
A: An event is instantaneous (arrival, end of service). An activity lasts, between a start event and an end event.

Q: Queue versus event list?
A: The queue holds clients present and waiting now. The event list holds future events with their dates.

Q: When is an end of service scheduled?
A: When the service starts, because end = start + duration.

Q: FIFO recurrence for the start of service?
A: start = max(arrival, departure of the previous client).

Q: Relation between stay, wait and service?
A: stay = wait + service.

Q: Wait of A(1,4), B(3,2), C(4,3) with one agent?
A: 0, 2 and 3. Mean 5/3 ≈ 1.67 min.

Q: How is utilisation computed?
A: Busy time inside the window divided by (number of agents × window length).

Q: How is the mean queue length computed?
A: Area under Q(t) divided by the window length.

Q: Why can a utilisation of 150% appear?
A: Service time after the end of the window was counted. Only work inside the window counts.

Q: Can two reports give mean waits of 0 and 5/3 for the same run and both be right?
A: Yes, if they use different populations (clients departed before 6 versus all three clients).

Q: What must a simulator do with the planned end of a part when the machine breaks down?
A: Remove or invalidate it, then schedule a new end after the repair.

## Quiz

### Clients A(0, 2), B(1, 3), C(2, 1), one agent, FIFO. What is C's wait?
- [ ] 0
- [ ] 2
- [x] 3
> A: 0–2. B: 2–5. C starts at 5, arrived at 2, so waits 3.

### At t = 7 in the A, B, C example the queue is empty. Can we stop?
- [ ] Yes
- [x] No, C is in service and FIN(C, 10) is pending
> Stop only when queue, agent and event list are all empty.

### Two agents, 9 min of work, window [0, 10]. Overall utilisation?
- [ ] 90%
- [x] 45%
- [ ] 22.5%
> 9 / (2 × 10).

### Regular and grouped arrivals, same clients, same services. Which is identical?
- [x] Utilisation and throughput
- [ ] Mean wait
- [ ] Maximum wait
> The agent does the same work. The clients' experience differs.

### A student writes `attente = depart - arrivee`. What does this compute?
- [ ] The wait
- [x] The stay (séjour)
- [ ] The service
> The wait is start − arrival.

## Practice

1. One agent, FIFO. Clients (arrival, service): P(0, 5), Q(1, 2), R(2, 1), S(9, 2). Compute starts, departures, waits, the mean wait, and the utilisation on [0, 12].
   <details><summary>Solution</summary>

   | Client | Start | Departure | Wait |
   | --- | --- | --- | --- |
   | P | 0 | 5 | 0 |
   | Q | 5 | 7 | 4 |
   | R | 7 | 8 | 5 |
   | S | 9 | 11 | 0 |

   Mean wait = 9 / 4 = 2.25 min. Work = 5 + 2 + 1 + 2 = 10 min, so utilisation = 10 / 12 ≈ 83.3%. The agent rests from 8 to 9 and from 11 to 12.

   </details>

2. Same clients, observed only on [0, 6]. Give the utilisation, the throughput and the mean queue length.
   <details><summary>Solution</summary>

   Work inside [0, 6]: P 5 min + Q 1 min = 6, so utilisation 100%. Departures before 6: only P, so throughput 1/6 client/min. Queue: Q alone from 1 to 2 (1 client-min), Q and R from 2 to 5 (6 client-min), R alone from 5 to 6 (1 client-min). Area 8, mean queue 8/6 ≈ 1.33 clients.

   </details>
