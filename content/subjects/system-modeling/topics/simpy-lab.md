---
id: simpy-lab
title: Lab, a call center and card games
lang: en
minutes: 20
tags: [simulation, simpy, monte-carlo, lab]
prereqs: [discrete-event-simulation, random-variates]
---

## Learn

This lesson follows the course lab (TP3). Part 1 is a discrete-event simulation. Part 2 is a Monte Carlo simulation.

### Part 1: a call center with 3 agents

**Goal:** model a call center with a limited number of agents. Calls arrive at random, last a random time, and we measure the waiting time, the call length and the agent utilisation.

**Parameters.** One call arrives per minute on average, one call is finished per minute per agent, the day lasts 480 minutes, and there are 3 agents.

**Exponential variate.** The gap between two arrivals and the service time both follow an exponential law. We generate it by inverting the CDF:

```python
import random, math

def expo(rate):
    u = random.random()
    return -math.log(1 - u) / rate
```

**One caller.** A caller is a process. It remembers its arrival time, waits for a free agent, records the waiting time, then talks for a random time.

```python
import simpy

def client(env, agents, waits, calls):
    arrive = env.now
    with agents.request() as req:
        yield req                       # wait for a free agent
        waits.append(env.now - arrive)  # waiting time
        d = expo(SERVICE_RATE)
        yield env.timeout(d)            # the call lasts d minutes
        calls.append(d)
```

**The call generator.** It creates a new caller after each random gap.

```python
def generator(env, agents, waits, calls):
    while True:
        yield env.timeout(expo(ARRIVAL_RATE))
        env.process(client(env, agents, waits, calls))
```

**Running it.** We create the environment and the resource, start the generator, and stop at 480 minutes:

```python
env = simpy.Environment()
agents = simpy.Resource(env, capacity=3)
waits, calls = [], []
env.process(generator(env, agents, waits, calls))
env.run(until=480)
```

**Results to compute:**

- mean waiting time = `sum(waits) / len(waits)`;
- mean call duration = `sum(calls) / len(calls)`;
- agent utilisation = `sum(calls) / (480 * 3)`, the time spent serving divided by the time the agents were available.

A run with these parameters gives about 490 calls and a mean wait of well under one minute. The mean call lasts near 1 minute and the utilisation is near 0.35.

With rate 1 call per minute and 3 agents able to do 3 calls per minute, the center is far from saturated, so queues are short. Histograms of the waits show most callers wait almost nothing and a few wait longer.

The code in the course sheet uses short names (`ST`, `AT`) that are not defined everywhere. The version above is a complete working form.

### Part 2: Monte Carlo card games

We estimate the probability of winning by repeating the game many times and counting wins:

`estimate = number of wins / number of trials`

| Game | Rule | Real probability |
| --- | --- | --- |
| Sahara Ace | Draw one card and get an ace | 4/52 = 0.0769 |
| Tunisian Twins | Draw two cards of the same rank | 3/51 = 0.0588 |
| Royal Flush | Draw a royal flush | See below |

For Tunisian Twins, after the first card there are 3 cards of the same rank among the 51 remaining.

In the lab code, the royal flush game picks a suit and draws 5 cards among the 13 cards of that suit. The win chance is 1 / C(13, 5) = 1/1 287 = 0.00078. In a real 52-card deck the chance is 4 / 2 598 960 = 0.0000015. Either way it is tiny.

### The lab questions

1. **Effect of the number of trials.** With few trials the proportion is far from the real probability and jumps around. With more trials it gets closer (law of large numbers). For example for Sahara Ace, 10 trials can give 0 or 0.2, while 100 000 trials give about 0.077.
2. **Theoretical probability.** The simulated proportion converges toward the theoretical one (4/52 = 0.077). Simulation does not change the probability, it only estimates it. The estimate is never exactly equal, but the gap shrinks with more trials.
3. **Why is Royal Flush much lower?** Because only 4 hands out of about 2.6 million are royal flushes (or 1 out of 1 287 in the lab version). A rare event needs a huge number of trials to be seen even once.

## Learn (beginner)

### A pretend phone shop

Imagine three people answer the phone in a shop. Customers call at random times, and each call lasts a random time. You do not need to wait a real day to learn how busy they are. A program plays 480 fake minutes in a blink and writes down who waited and for how long.

### The three pieces

- The **generator** is the person who keeps calling the shop.
- The **client** is one phone call: waits, talks, leaves.
- The **agents** are the shop's three phone lines, a SimPy `Resource`.

### Throwing dice many times

For the card games we do not compute anything clever. We play the game 100 000 times and count wins. If you flip a coin 10 times you may get 7 heads. If you flip it 100 000 times you get very near half. More tries, better estimate.

### Check yourself

In the call center, what is the Resource?

<details><summary>Answer</summary>

The pool of agents, simpy.Resource(env, capacity=3).

</details>

### In one sentence

A simulation plays a random system many times in the computer and averages what it sees, and more trials mean a better estimate.

## Key points

- Exponential variate: `-ln(1 - u) / rate`.
- Call center: generator process, client process, Resource with capacity = number of agents.
- Utilisation = total service time / (simulation time * number of agents).
- Monte Carlo estimate = wins / trials. It converges to the real probability as trials grow.
- Rare events need many more trials.

## Cards

Q: How do we create exponential gaps between calls in code?
A: With the inverse transform: -ln(1 - u) / rate, where u = random().

Q: In the call center, what is the Resource?
A: The pool of agents, simpy.Resource(env, capacity=3).

Q: Formula of the agent utilisation?
A: Total service time divided by (simulation time times the number of agents).

Q: What does `yield req` do inside `with agents.request() as req`?
A: The process waits until an agent is free.

Q: Monte Carlo estimate of a probability?
A: The number of wins divided by the number of trials.

Q: Probability of drawing an ace from 52 cards?
A: 4/52, about 0.077.

Q: Probability that two drawn cards have the same rank?
A: 3/51, about 0.059.

Q: Why is a royal flush so hard to see in a simulation?
A: Its probability is extremely small, so a huge number of trials is needed to see it.

Q: Effect of more trials in a Monte Carlo simulation?
A: The estimate is closer to the theoretical probability.

## Quiz

### Where do we record the waiting time in the client process?
- [ ] Before the request
- [x] Right after `yield req`
- [ ] After the call ends
> The wait is the time between arrival and getting an agent.

### Which probability is the same as the Tunisian Twins game?
- [ ] 4/52
- [x] 3/51
- [ ] 1/13
> After the first card, 3 of the 51 remaining cards share its rank.

### More trials in Monte Carlo means...
- [x] A better estimate
- [ ] A different true probability
- [ ] A slower convergence
> The law of large numbers.

## Practice

1. The call center has 480 minutes, 3 agents, and the total service time of all calls was 520 minutes. What is the utilisation?
   <details><summary>Solution</summary>

   Utilisation = 520 / (480 * 3) = 520 / 1 440 = 0.36. The agents were busy 36 % of the time.

   </details>

2. Estimate pi by Monte Carlo: out of 1 000 random points in the unit square, 785 fall inside the quarter circle. What is the estimate?
   <details><summary>Solution</summary>

   pi is about 4 * 785 / 1 000 = 3.14.

   </details>
