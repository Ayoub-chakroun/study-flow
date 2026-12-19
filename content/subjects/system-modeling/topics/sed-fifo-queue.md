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

### Three levels of description

The "model" step of the study is done in three levels, each more precise than the last.

1. **Conceptual model**: describe the desk in simple words. "Students come to ask for help. One agent receives them one at a time. When the agent is busy, the others wait. They are served in order of arrival." This sentence already holds modelling choices: one agent, one common queue, nobody leaves the queue. These are our **hypotheses**; the real desk may be more complicated.
2. **Specification**: turn the words into rules precise enough to run the model without improvising.

| Situation | Rule to apply |
| --- | --- |
| A student arrives and the agent is **free** | start the service at once and schedule its end |
| A student arrives and the agent is **busy** | add the student at the end of the FIFO queue |
| A service ends and the queue **holds** students | the served student leaves; the first of the queue starts |
| A service ends and the queue is **empty** | the served student leaves; the agent becomes free |

The calculations are fixed too: end date = start date + service duration.

3. **Program**: choose data structures and write the code. For example, a variable `agent_libre` for the agent's availability, a list `file_attente` in FIFO order, an **event list** for scheduled events, and a results table with arrival, start and departure dates.

The conceptual model explains, the specification makes precise, the program executes. The same specification can be programmed in Python, Java or any language.

### Events and activities

- An **event** happens at one instant and changes the state: an arrival, an end of service.
- An **activity** lasts. It starts with one event and ends with another: a service runs from "start of service" to "end of service".
- A **condition** describes a situation that allows or blocks a start: "agent free and queue empty".

| Notion | Example | What it describes |
| --- | --- | --- |
| Event | end of service at 5 | something that happens at one instant |
| Activity | service from 1 to 5 | an operation that lasts (4 min) |
| Condition | agent free and queue empty | a situation that allows or blocks a start |

### The queue versus the event list

- The **queue** (file) answers "who is waiting now?". It only holds clients who are present.
- The **event list** (échéancier) answers "what will happen?". It holds future events with their dates.

A client can be in the event list without being in the queue. An end of service is scheduled only when that service **starts**, because end = start + duration.

The loop is always the same: take the nearest event from the list, move the clock to its date, apply its rule, then add any newly scheduled events.

### The state: queue, busy agents, present clients

Just after C's arrival at t = 4 (running example below), A is served, B then C wait. Three numbers describe this state:

- **Q** = clients in the queue = 2;
- **B(t)** = busy agents = 1;
- **N** = clients present = Q + B(t) = 3.

B(t) is the agent's occupation; the client named B is a person of the example. "Nobody waits" does not mean "nobody is present": the queue can be empty while the last client is still in service.

The event list belongs to the simulator. It holds events already scheduled but not yet executed. It is a list, not an oracle: it does not hold the whole future. Its dates have three origins:

| Origin of the date | Example |
| --- | --- |
| Replayed observation | the record gives an arrival at 3 min |
| Draw from the model | at 10 min, a gap of 2.4 min is drawn: arrival at 12.4 min |
| Calculation by a rule | start at 1, duration 4: end scheduled at 5 |

The engine repeats five steps:

| Step | What the program does |
| --- | --- |
| 1. Read the event list | take the nearest event |
| 2. Measure | time elapsed since the last event, and who was waiting during it |
| 3. Advance the clock | to the date of this event |
| 4. Apply the rule | change the queue and the agent, add the new events |
| 5. Repeat | until nothing is left to do |

The engine jumps from date to date, but the skipped time still counts in the measures.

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

### Worked example: four clients, one agent

**Task** (exam style): one agent, FIFO. Clients (arrival, service): A(0, 3), B(1, 2), C(2, 4), D(8, 1). Trace the event list, build the table, then give the mean wait, mean stay, utilisation, throughput and mean queue on [0, 12].

**Step 1: trace the event list.** All known arrivals start in the list. An end of service is added only when the service starts.

| After | Events handled | In service | Queue | Event list |
| --- | --- | --- | --- | --- |
| t = 0 | A arrives, agent free, A starts. FIN(A, 3) scheduled | A | empty | ARR(B,1), ARR(C,2), FIN(A,3), ARR(D,8) |
| t = 1 | B arrives, agent busy, B joins the queue | A | B | ARR(C,2), FIN(A,3), ARR(D,8) |
| t = 2 | C arrives, joins behind B | A | B, C | FIN(A,3), ARR(D,8) |
| t = 3 | A leaves, B starts. FIN(B, 5) scheduled | B | C | FIN(B,5), ARR(D,8) |
| t = 5 | B leaves, C starts. FIN(C, 9) scheduled | C | empty | ARR(D,8), FIN(C,9) |
| t = 8 | D arrives, agent busy, D joins the queue | C | D | FIN(C,9) |
| t = 9 | C leaves, D starts. FIN(D, 10) scheduled | D | empty | FIN(D,10) |
| t = 10 | D leaves | none | empty | empty |

**Step 2: apply the recurrence.** start = max(arrival, previous departure).

| Client | Arrival | Service | Start | Departure | Wait | Stay |
| --- | --- | --- | --- | --- | --- | --- |
| A | 0 | 3 | 0 | 3 | 0 | 3 |
| B | 1 | 2 | 3 | 5 | 2 | 4 |
| C | 2 | 4 | 5 | 9 | 3 | 7 |
| D | 8 | 1 | 9 | 10 | 1 | 2 |

**Step 3: per-client measures**, divided by the 4 clients.

- Mean wait = (0 + 2 + 3 + 1) / 4 = 6/4 = **1.5 min**.
- Mean stay = (3 + 4 + 7 + 2) / 4 = 16/4 = **4 min**.

**Step 4: measures over time**, divided by the window length 12.

- Utilisation = (3 + 2 + 4 + 1) / 12 = 10/12 ≈ **83.3%**. The agent is idle from 10 to 12.
- Throughput = 4 / 12 ≈ **0.33 client/min**.
- Mean queue = 6 client-minutes / 12 = **0.5 client**. All waits fall inside the window, so the area equals the sum of the waits.

**Check the result.** Mean stay = mean wait + mean service = 1.5 + 10/4 = 4. It matches.

### Common mistakes

- **Writing start = arrival.** If the agent is busy, the client starts at the previous departure.
- **Calling departure − arrival the wait.** That is the stay. Wait = start − arrival.
- **Putting a future arrival in the queue.** It sits in the event list until its date comes.
- **Scheduling an end of service at the arrival.** The end is known only when the service starts.
- **Stopping when the queue is empty.** A client may still be in service, with its end in the event list.
- **Dividing the utilisation by the number of clients.** Divide by agents × window length.
- **Counting service after the window ends.** On a cut window, keep only the minutes inside it, or you can pass 100%.
- **Giving a number without its population or window.** Two correct numbers then look contradictory.
- **Keeping an end of service after a breakdown.** Remove it from the event list, or the part is counted twice.

### In one sentence

Jump from event to event, compute start = max(arrival, previous departure), and give each measure with its population or its window.

## Learn (beginner)

### What you will be able to do

- Explain why the clock jumps from event to event.
- Tell the queue from the event list.
- Trace a FIFO desk by hand, date by date.
- Compute start, departure, wait and stay with the recurrence.
- Compute mean wait, utilisation, throughput and mean queue on a window.

### Step 1: the clock jumps

Think of a diary that only notes when something happens. Between two notes, nothing changes, so there is nothing to look at.

A discrete-event simulation works the same way. Its clock **jumps** from one event to the next. It never visits the quiet minutes in between.

<details><summary>Try it: A leaves at 5 and B leaves at 7. Does the simulator look at t = 6?</summary>

No. Nothing happens at 6, so the clock jumps straight from 5 to 7.

</details>

### Step 2: events and activities

- An **event** happens at one instant and changes the state: an arrival, an end of service.
- An **activity** lasts some time. It starts with one event and ends with another: a service runs from its start to its end.

A **condition** is a situation that lasts between events and allows or blocks a start, like "agent free and queue empty".

<details><summary>Try it: "A's service lasts 4 min" and "A's service ends at 5". Which is the event?</summary>

"Ends at 5" is the event, an instant. "Lasts 4 min" describes the activity.

</details>

### Step 3: the queue and the event list

| | Answers | Holds |
| --- | --- | --- |
| **Queue** (file) | Who is waiting now? | Clients who are present and not served |
| **Event list** (échéancier) | What will happen? | Future events with their dates |

The event list is a diary of the future. An end of service is written in it only when that service **starts**, because end = start + service.

The state at an instant fits in three numbers: **Q** (clients in the queue), **B(t)** (busy agents) and **N = Q + B(t)** (clients present). At t = 4 in the A, B, C example: Q = 2, B(t) = 1, N = 3.

<details><summary>Try it: at t = 0, ARR(B, 1) is in the event list. Is B in the queue?</summary>

No. B is not there yet. B joins the queue only at t = 1, when its arrival is handled.

</details>

### Step 4: the loop

1. Take the **earliest** event in the list.
2. Move the clock to its date.
3. Apply its rule. **Arrival**: if the agent is free, the client starts; if not, the client joins the end of the queue. **End of service**: the first client in the queue starts; if the queue is empty, the agent becomes free.
4. Write any new event in the list (the end of a service that just started).
5. Repeat until the list is empty, or until the horizon.

<details><summary>Try it: A's service ends and B is first in the queue. What happens?</summary>

B starts now, and FIN(B, now + B's service) is written in the event list.

</details>

### Step 5: the FIFO recurrence

With one agent and clients in arrival order, you can skip the event list and use four lines:

- **start = max(arrival, previous departure)**: the client waits for the agent if needed.
- **departure = start + service**
- **wait = start − arrival**
- **stay = departure − arrival = wait + service**

<details><summary>Try it: arrival 4, previous departure 7, service 3.</summary>

Start = max(4, 7) = 7. Departure = 10. Wait = 3. Stay = 6.

</details>

### Step 6: two families of measures

| Family | Measures | Divide by |
| --- | --- | --- |
| **Per client** | Mean wait, mean stay | Number of clients |
| **Over time** | Utilisation | Agents × window length |
| **Over time** | Throughput, mean queue | Window length |

The mean queue is the area under the queue curve divided by the window. When every wait falls inside the window, the area is the sum of the waits.

<details><summary>Try it: one agent, 6 min of service in total, window [0, 10]. Utilisation?</summary>

6 / 10 = 60%.

</details>

### Step 7: rules and windows

- **Ties**: if an end of service and an arrival share a date, the model must say which goes first.
- **Several agents**: say which agent a client takes when two are free, for example agent 1.
- **Cut window**: count only what happens inside it. A service from 7 to 10 counts 1 min in [0, 8].

<details><summary>Try it: why can counting every service on a cut window give 150%?</summary>

Services that run past the end of the window add minutes outside it. Busy time inside a window can never exceed its length.

</details>

### Exam recipe: trace the event list by hand

1. Put all known arrivals in the list, sorted by date.
2. Take the earliest event. Write one row: date, events handled, in service, queue, event list.
3. Arrival: agent free, the client starts and you add FIN(start + service). Agent busy, the client joins the end of the queue.
4. End of service: the first client in the queue starts and you add its FIN. Empty queue: the agent is free.
5. Stop when the list is empty, the queue is empty and the agent is free, or at the horizon.

### Exam recipe: compute the measures

1. Build the table: arrival, service, start, departure, wait, stay.
2. Mean wait = sum of waits / n. Mean stay = sum of stays / n.
3. Check: mean stay = mean wait + mean service.
4. Utilisation = busy time inside [0, H] / (agents × H).
5. Throughput = departures inside [0, H] / H. Mean queue = waiting time inside [0, H] / H.
6. Next to each number, write its population or its window.

### Exam-style exercise, solved slowly

**Exercise.** Clients (arrival, service): A(0, 3), B(2, 4), C(3, 1), D(9, 2). (1) One agent, FIFO: build the table. (2) Give the mean wait, mean stay, utilisation, throughput and mean queue on [0, 12]. (3) Redo it with two agents, agent 1 first when both are free. (4) With one agent, give the utilisation, throughput and mean queue on [0, 6].

1. **Table, one agent.**

   | Client | Arrival | Service | Start | Departure | Wait | Stay |
   | --- | --- | --- | --- | --- | --- | --- |
   | A | 0 | 3 | 0 | 3 | 0 | 3 |
   | B | 2 | 4 | 3 | 7 | 1 | 5 |
   | C | 3 | 1 | 7 | 8 | 4 | 5 |
   | D | 9 | 2 | 9 | 11 | 0 | 2 |

   At t = 3, A's end and C's arrival share a date. With one agent the order changes nothing: B is first in the queue, so B starts.

2. **Measures on [0, 12].** Mean wait = 5/4 = **1.25 min**. Mean stay = 15/4 = **3.75 min**. Check: 1.25 + 10/4 = 3.75. Utilisation = 10/12 ≈ **83.3%** (idle from 8 to 9 and from 11 to 12). Throughput = 4/12 ≈ **0.33 client/min**. Mean queue = 5/12 ≈ **0.42 client**.
3. **Two agents.** A takes agent 1 (0 → 3). B arrives at 2, agent 2 is free: 2 → 6. C arrives at 3, agent 1 is free again: 3 → 4. D takes agent 1 at 9: 9 → 11. Nobody waits: mean wait **0**, mean stay 10/4 = **2.5 min**. Utilisation = 10 / (2 × 12) ≈ **41.7%**. Throughput is still 4/12.
4. **One agent on [0, 6].** At t = 6, A has left, B is in service until 7, C waits. Busy time: A 3 + B 3 = 6, so utilisation = 6/6 = **100%**. Throughput: only A left, so 1/6 ≈ **0.17 client/min**. Queue area: B waits from 2 to 3 (1) and C from 3 to 6 (3), so mean queue = 4/6 ≈ **0.67 client**.

**Answer:** one agent gives a mean wait of 1.25 min and a utilisation of 83.3% on [0, 12]. Two agents remove all waiting, but utilisation drops to 41.7% because capacity doubled.

### Remember this

- The clock jumps from event to event. The queue holds who waits now, the event list what will happen.
- An end of service is scheduled when the service starts.
- start = max(arrival, previous departure), wait = start − arrival, stay = wait + service.
- Per client: divide by clients. Over time: divide by the window (× agents for utilisation).
- Every number names its population or its window. Ties and agent choice are stated rules.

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

Q: The three levels of description of a model?
A: Conceptual model (simple words), specification (exact rules), program (data structures and code).

Q: What does the specification of a FIFO desk contain?
A: The four rules: arrival with agent free, arrival with agent busy, end with queue not empty, end with queue empty; and end = start + duration.

Q: Q, B(t) and N at t = 4 in the A(1,4), B(3,2), C(4,3) example?
A: Q = 2 (B and C wait), B(t) = 1 (agent busy), N = Q + B(t) = 3.

Q: Event, activity, condition?
A: An event happens at an instant, an activity lasts, a condition is a situation that allows or blocks a start (agent free and queue empty).

Q: Three origins of the dates in the event list?
A: A replayed observation, a draw from the model, a calculation by a rule (end = start + duration).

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
