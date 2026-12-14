---
id: randomness-seeds
title: Randomness and reproducibility (chapter 3)
lang: en
minutes: 45
tags: [simulation, random, exponential, uniform, seed, python]
prereqs: [sed-fifo-queue]
sources:
  - title: Chapitre 3, hasard et reproductibilité
    url: https://drive.google.com/file/d/1d6CJun1dNHHPIOk4QKXhNKMkh9JynZNq/view
  - title: TP 3, hasard et reproductibilité
    url: https://drive.google.com/file/d/17YpWwi-ZiqXJvIOFWAOXuEZ_gQSe0WLk/view
  - title: TP 3, correction
    url: https://drive.google.com/file/d/115EUJS28ld9s-jWWiu9kZHET9Za1ikKQ/view
---

## Learn

### Why randomness

In chapter 2 the data was written by hand: A at 1, B at 3, C at 4. A real desk (the scolarité, 9:00 to 9:30) gets 7 students on Monday, 4 on Tuesday, 10 on Wednesday. Nobody can write their times before opening.

Two quantities are unknown in advance. They are the **two sources of randomness**, so the program **draws** them:

- the **gap** (écart) between two arrivals, sometimes 0.3 min, sometimes 8 min;
- the **service duration** of each client.

The **number of clients** before closing is a consequence. It is deduced, never drawn.

With random inputs the model becomes **stochastic**. The FIFO engine and the measures of chapter 2 do not change at all. Only the making of the data changes.

### One run is one realisation

Run the same desk 12 times, with gaps of 4 min on average and a window of H = 30 min. We expect 30 / 4 = 7.5 clients. Morning n° 2 gets 4 clients, morning n° 7 gets 16.

Each simulated morning is a **realisation**: one of the mornings that could have happened. The list of its clients, with dates and durations, is a **trace**.

Grouping more mornings brings the observed mean gap close to the setting: 1.88 min for one morning, 3.64 for 12 mornings, 4.01 for 100, 3.98 for 5000. **The 4 min describe the desk over many mornings, not each morning.**

### The three-step recipe

1. **Generate**: draw the gaps, add them up into arrival dates until H, draw one service per admitted client.
2. **Simulate**: apply the FIFO recurrence (start, departure, wait).
3. **Measure**: mean wait, utilisation, mean queue, always with the population and the window [0; H].

### Predict before computing

Gaps of mean 4 min, services of mean 3 min, H = 30 min, one agent:

- clients expected: 30 / 4 = **7.5**;
- work for the agent: 7.5 × 3 = **22.5 min**;
- utilisation: 22.5 / 30 = **75%**.

Simulated mornings give 80.5% (morning 1) and 96.4% (morning 4). The forecast gives the trend, not each morning. A result of 20% or 150% would reveal a unit or parameter error.

### Random variables and laws

A **random variable** is a quantity whose value is known only after the draw. The desk has two: S, the next service, and X, the next gap.

A **law** says which values are possible and which are frequent. A **draw** is one value produced by following the law.

To describe a sample, use its **mean** (the centre), its **standard deviation** (the spread) and its **histogram** (the shape). Ten services of 2.8, 4.1, 1.5, 3.6, 2.2, 4.8, 3.0, 1.9, 3.3, 2.8 have mean 3.0 min and standard deviation about 1.0 min.

### Choosing a law: three typical situations

| What we know about the duration | Law | Parameter | Python |
| --- | --- | --- | --- |
| It never varies | **Constant** | value c | `3.0` |
| It stays between a known min and max, no favoured value | **Uniform [a; b]** | bounds a, b | `rng.uniform(1, 5)` |
| It separates independent events | **Exponential** | mean m | `rng.expovariate(1 / m)` |

Fix the parameter from the observed mean. Gaps measured with mean 4 min give m = 4 min.

| Law (mean 3) | Mean | Standard deviation | Shape |
| --- | --- | --- | --- |
| Constant c = 3 | c | 0 | One value, 100% |
| Uniform [1; 5] | (a + b) / 2 = 3 | (b − a) / √12 ≈ 1.15 | Flat: each 1 min slice gets 25% |
| Exponential m = 3 | m | m | Many short values, a few very long: 48.7% under 2 min, 6.9% over 8 min |

### Why exponential for arrivals

Each student comes for their own reason, without consulting the others. Independent arrivals give irregular gaps: **clusters** and **long empty stretches**. A train arrives every 4 min exactly. Students arrive at 0.58, then nothing until 8.10, then a cluster at 13.87, 15.05 and 17.79.

Clusters arrive faster than the agent can serve. That is what creates queues.

### The trap: mean or rate?

`random.expovariate(...)` takes the **rate** λ, the mean number of arrivals per minute, not the mean. **rate = 1 / mean.**

| Mean gap | Rate | Call |
| --- | --- | --- |
| 4 min | 1/4 = 0.25 per min (15 per hour) | `expovariate(1/4)` |
| 6 min | 1/6 ≈ 0.167 per min (10 per hour) | `expovariate(1/6)` |
| 2 min | 1/2 = 0.5 per min (30 per hour) | `expovariate(1/2)` |

`expovariate(4)` asks for 4 arrivals per minute, one every 15 s: about 120 clients in 30 min instead of 7.5. An absurd number of clients is the first symptom.

### The law changes the wait

Same arrivals, services of mean 3 min, averaged over 5000 mornings:

| Service law | Mean wait |
| --- | --- |
| Constant | 2.03 min |
| Uniform [1; 5] | 2.19 min |
| Exponential | 2.97 min |

Exponential services give about 46% more wait than constant ones, with the same mean. One very long service blocks the queue, and the short ones after it do not catch up.

### Units checklist

| Parameter | Value | Unit | In code |
| --- | --- | --- | --- |
| Mean gap | m = 4 | min | `expovariate(1 / 4)` |
| Rate | 0.25 | arrivals per min | computed: 1 / 4 |
| Service bounds | a = 1, b = 5 | min | `uniform(1, 5)` |
| Horizon | H = 30 | min | stop when t ≥ H |
| Rounding | 0.01 | min | `round(x, 2)` |

Silent errors: mixing minutes and seconds, the mean instead of the rate, a > b, H in hours while gaps are in minutes.

### Optional: exponential formulas

- Density: f(t) = λ e^(−λt) for t ≥ 0, with λ = 1 / mean. Total area = 1.
- **P(X > t) = e^(−λt).** With mean 4: P(X > 4) = e^(−1) = 36.8%, P(X > 8) = e^(−2) = 13.5%, P(X > 12) = e^(−3) = 5.0%.
- P(X < 2) = 1 − e^(−0.5) = 39.3%. P(2 < X < 6) = e^(−0.5) − e^(−1.5) = 38.3%.
- **Standard deviation = mean**, so the ratio sd / mean is 1. A sample with a much smaller ratio is not exponential. Uniform [1; 5] has a ratio of 0.38.
- **No memory**: after 4 min without arrivals, the chance of 4 more min is still 36.8%. The past says nothing. With uniform [1; 5], after 4 min the arrival must come within 1 min.
- Number of arrivals in a window H: λ × H on average. P(no client in [0; 5]) = e^(−1.25) = 28.7%.

### Pseudo-random numbers and the seed

A computer does not throw dice: it computes. It produces a sequence of numbers between 0 and 1 that look random but follow a deterministic recipe: **pseudo-random numbers**. Each number comes from the previous one, and the first from a starting number chosen by the user, the **seed** (graine).

| | 1st | 2nd | 3rd |
| --- | --- | --- | --- |
| Seed 1 | 0.1344 | 0.8474 | 0.7638 |
| Seed 42 | 0.6394 | 0.0250 | 0.2750 |

```python
import random
rng = random.Random(1)          # seed 1
print(round(rng.random(), 4))   # 0.1344, every time
```

`uniform` and `expovariate` turn this 0–1 sequence into durations.

Why fix the seed:

- **Reproduce**: the same seed always gives the same result, so others can check it.
- **Debug**: replay the exact trace that causes a bug.
- **Compare fairly**: give the same clients to two organisations.

### Fair comparison

Does a second agent reduce the wait?

| Comparison | 1 agent | 2 agents |
| --- | --- | --- |
| Unfair: different seeds | 0.52 (seed 1, calm) | 1.03 (seed 4, busy) |
| Fair: seed 4 for both | 6.48 | 1.03 |
| Fair: seed 1 for both | 0.52 | 0.00 |

The unfair line suggests 2 agents make people wait longer, which is absurd. The gap comes from different clients, not from the organisation. **Use a common seed.**

The opposite trap: choosing the seed that shows what you want. Seed 4 gives 6.48 min ("catastrophic"), seed 5 gives 0.00 min ("perfect"). Both are realisations of the same desk. Announce the seeds before looking, or show all of them.

### From gaps to dates

Dates are the running sum of the gaps, starting from 0. Seed 1 gives:

| Draw | Gap | Date |
| --- | --- | --- |
| 1 | 0.58 | 0.58 |
| 2 | 7.52 | 8.10 |
| 3 | 5.77 | 13.87 |
| 4 | 1.18 | 15.05 |
| 5 | 2.74 | 17.79 |
| 6 | 2.39 | 20.18 |
| 7 | 4.22 | 24.40 |
| 8 | 6.22 | 30.62: after closing |

A gap of 7.52 does not mean an arrival at 7.52, but 7.52 min after the previous one.

**Admission rule**: a client is admitted if its date is **strictly less than H**. Seed 1 admits 7 clients. H cuts arrivals, not services: an admitted client is served to the end, even after H.

### One generator per source of randomness

Services are drawn with a **second generator** seeded with seed + 1. With one shared generator, changing H changes how many gaps are drawn, so every service shifts. Client 1's service would go from 1.38 to 3.61 for no reason. With two generators it stays 4.82.

```python
arr = random.Random(graine)       # gaps
srv = random.Random(graine + 1)   # services
```

### The full trace and its measures (seed 1)

| Client | Arrival | Service | Start | Departure | Wait |
| --- | --- | --- | --- | --- | --- |
| 1 | 0.58 | 4.82 | 0.58 | 5.40 | 0.00 |
| 2 | 8.10 | 4.79 | 8.10 | 12.89 | 0.00 |
| 3 | 13.87 | 1.23 | 13.87 | 15.10 | 0.00 |
| 4 | 15.05 | 1.34 | 15.10 | 16.44 | 0.05 |
| 5 | 17.79 | 4.34 | 17.79 | 22.13 | 0.00 |
| 6 | 20.18 | 3.94 | 22.13 | 26.07 | 1.95 |
| 7 | 24.40 | 3.68 | 26.07 | 29.75 | 1.67 |

| Measure | Calculation | Value | About |
| --- | --- | --- | --- |
| Mean wait | 3.67 / 7 | 0.52 min | the 7 admitted clients |
| Max wait | client 6 | 1.95 min | the 7 admitted clients |
| Utilisation | 24.14 / 30 | 80.5% | the window [0; 30] |
| Mean queue | 3.67 / 30 | 0.12 client | the window [0; 30] |
| Last departure | client 7 | 29.75 min | a date, neither |

Seed 4 on the same desk admits 10 clients: mean wait 6.48 min, max 14.91, utilisation 96.4%, last departure 38.49. Same system, two realisations, neither is "the right one".

**Edge case**: with H = 5, some seeds admit nobody (27.8% of seeds 1 to 10 000). A mean over zero clients does not exist. Return `None` ("undefined"), never 0: "no client" is not "0 min of wait".

### The complete program

```python
import random

def generer(graine, H=30, moy=4, a=1, b=5):
    arr = random.Random(graine)
    srv = random.Random(graine + 1)
    t, dates = 0.0, []
    while True:
        x = round(arr.expovariate(1 / moy), 2)
        t = round(t + x, 2)
        if t >= H:              # admitted only if t < H
            break
        dates.append(t)
    serv = [round(srv.uniform(a, b), 2) for _ in dates]
    return dates, serv

def simuler(dates, serv):
    fin, res = 0.0, []
    for a, s in zip(dates, serv):
        debut = max(a, fin)
        fin = round(debut + s, 2)
        res.append((a, s, debut, fin))
    return res

def mesurer(res, H=30):
    if not res:
        return None             # no client: undefined mean
    att = [d - a for a, s, d, f in res]
    occ = sum(max(0, min(f, H) - d) for a, s, d, f in res) / H
    return sum(att) / len(att), occ
```

For seed 1, `mesurer` returns 0.524 and 0.805.

### Testing the generator

```python
dates1, serv1 = generer(1)
dates1b, serv1b = generer(1)
dates2, serv2 = generer(2)
assert (dates1, serv1) == (dates1b, serv1b)   # same seed, same trace
assert (dates1, serv1) != (dates2, serv2)     # other seed, other trace
assert len(dates1) == 7                       # expected size
```

Plausibility check: the mean of N drawn gaps should approach 4 (1.71 for N = 10, 3.98 for N = 10 000). A wrong rate gives about 0.25 whatever N.

### What to record

```
graine = 1 (Python 3.13)
écarts : exponentielle, moyenne 4 min
services : uniforme(1, 5) min
H = 30 min ; admis si t < H
n = 7 clients admis
attente moyenne = 0,52 min (sur les 7 clients)
occupation = 80,5 % sur [0 ; 30]
```

With these lines, anyone can redo the experiment and get the same numbers. That is reproducibility in practice.

### One morning is not enough

Seeds 1 to 5 give mean waits of 0.52, 2.01, 1.64, 6.48 and 0.00 min. Their average is 10.65 / 5 = 2.13 min, a start but not a conclusion. The honest answer: "over 5 simulated mornings, the mean wait varies from 0 to 6.5 min; that is not enough to decide". How many runs, how to summarise them and with what precision is chapter 4.

<details><summary>Check yourself</summary>

A student's mean of 1000 drawn gaps is 0.26 min instead of 4. What is the bug?

They wrote `expovariate(4)` instead of `expovariate(1 / 4)`. The function takes the rate, not the mean.

</details>

### Worked example: one morning with seed 2

**Task** (exam style): run this chapter's desk with seed 2: gaps exponential with mean 4 min, services uniform [1; 5], H = 30 min, one agent. Give the admitted clients, the FIFO table and the measures, then compare with the forecast.

**Step 1: from gaps to dates.** The gap generator (seed 2) gives 12.50, 11.81, 0.23, 0.35, 7.22. The running sum gives the dates 12.50, 24.31, 24.54, 24.89 and 32.11.

32.11 is not below 30, so that client is refused. **4 clients are admitted.**

**Step 2: draw the services.** The second generator (seed 2 + 1 = 3) gives one service per admitted client: 1.95, 3.18, 2.48, 3.42.

**Step 3: apply the FIFO engine of chapter 2.**

| Client | Arrival | Service | Start | Departure | Wait |
| --- | --- | --- | --- | --- | --- |
| 1 | 12.50 | 1.95 | 12.50 | 14.45 | 0.00 |
| 2 | 24.31 | 3.18 | 24.31 | 27.49 | 0.00 |
| 3 | 24.54 | 2.48 | 27.49 | 29.97 | 2.95 |
| 4 | 24.89 | 3.42 | 29.97 | 33.39 | 5.08 |

**Step 4: measure, with population and window.**

- Mean wait = 8.03 / 4 ≈ **2.01 min**, on the 4 admitted clients. Max wait: 5.08 min (client 4).
- Utilisation on [0; 30]: 1.95 + 3.18 + 2.48 + 0.03 = 7.64 min, so 7.64 / 30 ≈ **25.5%**. Client 4 starts at 29.97, so only 0.03 min of its service falls inside the window.
- Mean queue = 8.03 / 30 ≈ **0.27 client**. Both waits end before 30.
- Last departure: 33.39, after closing. An admitted client is served to the end.

**Step 5: compare with the forecast.** The forecast was 7.5 clients and 75%. This morning got 4 clients and 25.5%, yet its mean wait (2.01 min) is higher than seed 1's (0.52 min at 80.5%). Three clients arrived within 0.58 min. A quiet morning can still have a cluster.

**Check the result.** `mesurer(simuler(*generer(2)))` returns 2.0075 and 0.2547.

### Common mistakes

- **Writing `expovariate(4)` for a mean of 4 min.** The function takes the rate: `expovariate(1 / 4)`.
- **Drawing the number of clients.** Only gaps and services are drawn. The number of clients follows from the dates and H.
- **Reading a gap as a date.** A gap of 7.52 means 7.52 min after the previous arrival.
- **Admitting a client at exactly H.** The rule is date strictly less than H.
- **Cutting services at H.** H stops arrivals. An admitted client is served to the end.
- **Counting service after H in the utilisation.** Only busy time inside [0; H] counts.
- **Sharing one generator for gaps and services.** Changing H then shifts every service. Use seed and seed + 1.
- **Comparing two organisations with different seeds.** The difference may come from the clients, not the organisation.
- **Keeping the seed that shows what you want.** Announce the seeds before looking, or show them all.
- **Returning 0 when nobody came.** The mean is undefined: return `None`.
- **Concluding from one morning.** One run is one realisation.

### In one sentence

Draw gaps with `expovariate(1 / mean)`, give each source its own seeded generator, run the same FIFO engine, and report the seed with every result.

## Learn (beginner)

### What you will be able to do

- Name the two sources of randomness at a desk.
- Choose a law (constant, uniform or exponential) and write its Python call.
- Turn drawn gaps into arrival dates and apply the admission rule.
- Explain what a seed is and why we fix it.
- Do "generate, simulate, measure" by hand from given draws.

### Step 1: what is random at a desk

Nobody knows in advance when the next student will come, or how long they will stay at the desk. So the program **draws** two things:

- the **gap** between two arrivals;
- the **service duration** of each client.

The **number of clients** is not drawn. It follows from the gaps and the closing time H.

<details><summary>Try it: why is the number of clients never drawn?</summary>

It is a consequence: you add up the gaps until H and count the clients who came before closing.

</details>

### Step 2: one run is one possible morning

Each run of the program is a **realisation**: one morning that could have happened. Its list of clients, with dates and durations, is its **trace**.

The setting "4 min between arrivals on average" describes many mornings, not each one. One morning can get 4 clients and another 16.

<details><summary>Try it: with a mean gap of 4 min and H = 30, one run gives only 4 clients. Is the program wrong?</summary>

Not necessarily. 7.5 is the average over many mornings. One run is just one realisation.

</details>

### Step 3: pick a law

| What you know | Law | Python |
| --- | --- | --- |
| The duration never changes | **Constant** | `3.0` |
| It stays between a min and a max, no value favoured | **Uniform [a; b]** | `rng.uniform(a, b)` |
| It separates independent events (arrivals) | **Exponential**, mean m | `rng.expovariate(1 / m)` |

The exponential gives many short gaps and a few long ones. That creates **clusters**, and clusters create queues.

<details><summary>Try it: a service always lasts between 2 and 4 min, with no favoured value.</summary>

Uniform [2; 4]: `rng.uniform(2, 4)`.

</details>

### Step 4: the rate trap

`expovariate` does not take the mean. It takes the **rate**, the number of arrivals per minute: **rate = 1 / mean**.

A mean gap of 4 min is a rate of 0.25 per minute, so `expovariate(1 / 4)`. Writing `expovariate(4)` asks for 4 arrivals per minute: about 120 clients in 30 min.

<details><summary>Try it: the mean gap is 5 min. Which call?</summary>

`expovariate(1 / 5)`, a rate of 0.2 arrival per minute.

</details>

### Step 5: from gaps to dates

1. Start at t = 0.
2. Add each gap to get the next date: date = previous date + gap.
3. A client is **admitted only if its date is strictly less than H**.
4. Stop at the first date that reaches H.

<details><summary>Try it: gaps 2, 3, 6 with H = 11. How many clients?</summary>

Dates 2, 5, 11. 11 is not below 11, so only 2 clients are admitted.

</details>

### Step 6: the seed

A computer cannot throw dice. It computes a sequence of numbers between 0 and 1 that look random: **pseudo-random numbers**. The starting number is the **seed**.

Same seed, same sequence, every time. Seed 1 always starts with 0.1344.

Why fix it:

- **Reproduce**: anyone can redo the run and get the same numbers.
- **Debug**: replay the exact trace that caused a bug.
- **Compare fairly**: give the same clients to two organisations.

Use one generator for the gaps (seed) and another for the services (seed + 1). Then changing H does not change the services.

<details><summary>Try it: 1 agent is run with seed 1 and 2 agents with seed 4. Is the comparison fair?</summary>

No. The two runs have different clients. Run both organisations with the same seed.

</details>

### Step 7: generate, simulate, measure

1. **Generate**: dates from the gaps, then one service per admitted client.
2. **Simulate**: the FIFO recurrence of chapter 2, unchanged.
3. **Measure**: mean wait on the admitted clients, utilisation on [0; H].

Forecast first to catch mistakes: clients ≈ H / mean gap, utilisation ≈ clients × mean service / H.

<details><summary>Try it: mean gap 4 min, mean service 3 min, H = 30. Forecast?</summary>

30 / 4 = 7.5 clients. 7.5 × 3 = 22.5 min of work. 22.5 / 30 = 75%.

</details>

### Exam recipe: from draws to measures

1. Write the dates as the running sum of the gaps.
2. Keep the clients whose date is strictly less than H. Count them: n.
3. Give each admitted client its service, in order.
4. FIFO: start = max(arrival, previous departure), departure = start + service, wait = start − arrival.
5. Mean wait = sum of waits / n. Utilisation = busy time inside [0; H] / H. Mean queue = waiting time inside [0; H] / H.
6. Write the seed, the laws, H and n next to the result.

### Exam recipe: check a generator

1. Same seed twice: the trace must be identical.
2. Another seed: the trace must change.
3. The mean of many drawn gaps must be close to the mean you set, not to 1 / mean.
4. Compare with the forecast: a result of 20% or 150% instead of 75% points to a unit or rate error.

### Exam-style exercise, solved slowly

**Exercise.** A desk opens for H = 15 min with one agent. Gaps are exponential with mean 3 min. Services are uniform on [1; 3]. (1) Write the two Python calls. (2) Forecast the number of clients and the utilisation. (3) The generator gives the gaps 1.50, 3.20, 0.40, 6.10, 2.30, 3.00 and the services 2.50, 1.80, 3.00, 2.20, 1.00. Build the dates and the FIFO table. (4) Give the mean wait, utilisation and mean queue. (5) A friend compares 1 agent with seed 3 and 2 agents with seed 7. What is wrong?

1. **Calls.** Gaps: `arr.expovariate(1 / 3)`. Services: `srv.uniform(1, 3)`.
2. **Forecast.** 15 / 3 = **5 clients**. Mean service (1 + 3) / 2 = 2 min, so 10 min of work. Utilisation ≈ 10 / 15 ≈ **66.7%**.
3. **Dates.** 1.50, 4.70, 5.10, 11.20, 13.50, then 16.50. 16.50 is not below 15, so **5 clients** are admitted.

   | Client | Arrival | Service | Start | Departure | Wait |
   | --- | --- | --- | --- | --- | --- |
   | 1 | 1.50 | 2.50 | 1.50 | 4.00 | 0.00 |
   | 2 | 4.70 | 1.80 | 4.70 | 6.50 | 0.00 |
   | 3 | 5.10 | 3.00 | 6.50 | 9.50 | 1.40 |
   | 4 | 11.20 | 2.20 | 11.20 | 13.40 | 0.00 |
   | 5 | 13.50 | 1.00 | 13.50 | 14.50 | 0.00 |

4. **Measures.** Mean wait = 1.40 / 5 = **0.28 min**, on the 5 admitted clients. All services end before 15, so utilisation = 10.50 / 15 = **70%** on [0; 15]. Mean queue = 1.40 / 15 ≈ **0.09 client**. The 70% is close to the 66.7% forecast, so the run is plausible.
5. **Comparison.** Different seeds give different clients. The gap between the two results may come from the clients, not from the number of agents. Run both with the same seed.

**Answer:** 5 admitted clients, mean wait 0.28 min, utilisation 70% on [0; 15], mean queue about 0.09 client. A fair comparison uses one common seed.

### Remember this

- Two sources of randomness: gaps and services. The number of clients follows.
- Constant: no spread. Uniform: between a and b. Exponential: clusters, `expovariate(1 / mean)`.
- Dates are running sums of gaps. Admitted only if date < H. Services are not cut at H.
- Seed: same seed, same trace. One generator per source. Same seed to compare.
- Forecast first, report the seed, the window and the population with every result.

## Key points

- Two sources of randomness: gaps between arrivals and service durations. The number of clients is deduced.
- One run = one realisation. The trace is its list of clients. The setting describes many runs.
- Recipe: generate, simulate (chapter 2 engine, unchanged), measure.
- Constant: no spread. Uniform [a; b]: mean (a + b)/2, sd (b − a)/√12. Exponential: sd = mean, no memory.
- `expovariate` takes the rate: 1 / mean.
- Seed: reproduce, debug, compare fairly. One generator per source (seed, seed + 1).
- Admitted if date < H. Services finish after H. Empty trace returns None.

## Cards

Q: What are the two sources of randomness at the desk?
A: The gap between two arrivals and the duration of each service.

Q: Is the number of clients drawn?
A: No. It is deduced from the gaps and the horizon H.

Q: What is a realisation? A trace?
A: A realisation is one simulated run among all possible ones. A trace is its list of clients with dates and durations.

Q: The three steps of the recipe?
A: Generate the data, simulate with the FIFO recurrence, measure with population and window.

Q: Quick forecast: gaps of mean 4, services of mean 3, H = 30.
A: 7.5 clients, 22.5 min of work, 75% utilisation.

Q: When do you choose a uniform law?
A: When the duration stays between a known minimum and maximum with no favoured value.

Q: When do you choose an exponential law?
A: For the time between independent events, such as arrivals.

Q: Mean and standard deviation of uniform [1; 5]?
A: Mean 3, standard deviation 4 / √12 ≈ 1.15.

Q: Standard deviation of an exponential law of mean m?
A: m. The ratio sd / mean is 1.

Q: Correct Python call for gaps of mean 4 min?
A: `expovariate(1/4)`, because the function takes the rate.

Q: What does `expovariate(4)` produce?
A: Gaps of 15 s on average, about 120 clients in 30 min.

Q: P(X > t) for an exponential of mean m?
A: e^(−t/m). For m = 4 and t = 8: e^(−2) ≈ 13.5%.

Q: What does "no memory" mean?
A: Time already passed without an arrival says nothing about the next one.

Q: What is a seed?
A: The starting number of a pseudo-random sequence. The same seed always gives the same sequence.

Q: Three reasons to fix the seed?
A: Reproduce results, debug a specific trace, compare organisations fairly.

Q: Why give each source of randomness its own generator?
A: Changing one source (or H) would otherwise shift the draws of the other.

Q: Admission rule?
A: A client is admitted if its arrival date is strictly less than H. Its service still finishes after H.

Q: What should the mean wait be when no client is admitted?
A: Undefined (None), not 0.

Q: How do you compare 1 agent and 2 agents fairly?
A: Run both with the same seed, so they get exactly the same clients.

## Quiz

### Gaps between arrivals average 5 min. Which call is right?
- [ ] `expovariate(5)`
- [x] `expovariate(1/5)`
- [ ] `uniform(0, 5)`
> The argument is the rate: 1 / 5 per min.

### A service always lasts between 2 and 4 min, with no favoured value. Which law?
- [ ] Constant
- [x] Uniform [2; 4]
- [ ] Exponential
> Known bounds, flat shape.

### With seed 1, 1 agent waits 0.52 min. With seed 4, 2 agents wait 1.03 min. Conclusion?
- [ ] A second agent increases the wait
- [x] Nothing: the clients differ, the comparison is unfair
> Use the same seed for both organisations.

### Which value of the standard deviation suggests that 200 gaps of mean 4.29 are exponential?
- [ ] 1.15
- [x] 4.39
- [ ] 0.38
> For an exponential, sd ≈ mean.

### A client's computed arrival date is exactly 30 with H = 30. Is it admitted?
- [ ] Yes
- [x] No
> Admitted only if date < H.

### Why does changing H change the services when one shared generator is used?
- [x] Fewer gaps are drawn, so services are drawn at other places of the sequence
- [ ] H is multiplied into the services
- [ ] The seed changes with H
> Give each source its own generator.

## Practice

1. An agent timed 12 services: 2.4, 3.1, 2.8, 3.5, 2.2, 3.9, 2.6, 3.3, 2.0, 3.7, 2.9, 3.6. And 12 gaps: 0.5, 7.9, 1.6, 1.0, 11.2, 3.3, 0.4, 6.0, 2.6, 0.8, 4.4, 8.3. Choose a law for each series, its parameters, the Python call, and forecast 30 min.
   <details><summary>Solution</summary>

   Services: total 36, mean 3 min, from 2.0 to 3.9, tight between two bounds with 6 of 12 under the mean. Law: uniform [2; 4], `srv.uniform(2, 4)`.

   Gaps: total 48, mean 4 min, from 0.4 to 11.2. Many small values (7 under the mean, 5 under 2 min) and a few large ones. Law: exponential of mean 4, `arr.expovariate(1 / 4)`.

   Forecast: 30 / 4 = 7.5 clients, 7.5 × 3 = 22.5 min of work, utilisation 75%. Twelve measures are few: these laws are working hypotheses.

   </details>

2. Same five clients: arrivals 1, 2, 4, 5, 9 and services 4, 3, 2, 3, 2. Compare one agent with two agents sharing a FIFO queue (lowest-numbered free agent first).
   <details><summary>Solution</summary>

   One agent: starts 1, 5, 8, 10, 13; waits 0, 3, 4, 5, 4; mean 16 / 5 = 3.2 min.

   Two agents: C1 on agent 1 (1 → 5), C2 on agent 2 (2 → 5). C3 arrives at 4, both busy, starts at 5 on agent 1 (wait 1). C4 arrives at 5, agent 2 is free, starts at once. C5 arrives at 9 and starts at once. Waits 0, 0, 1, 0, 0; mean 0.2 min.

   The conclusion only holds for these five clients. Generalising to the desk needs many runs (chapter 4).

   </details>

3. With the exponential law of mean 4 min, compute P(X > 6) and the expected number of gaps longer than 6 min in a 30 min morning.
   <details><summary>Solution</summary>

   P(X > 6) = e^(−6/4) = e^(−1.5) ≈ 22.3%. A morning has about 7.5 gaps, so 7.5 × 0.223 ≈ 1.7 long gaps. Long pauses are normal.

   </details>
