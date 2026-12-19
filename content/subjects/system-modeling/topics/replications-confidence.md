---
id: replications-confidence
title: Repeat to conclude (chapter 4)
lang: en
minutes: 45
tags: [simulation, monte-carlo, replications, confidence-interval, statistics, python]
prereqs: [randomness-seeds]
sources:
  - title: Chapitre 4, répéter pour conclure
    url: https://drive.google.com/file/d/1qYhQOtcnlCsiMTK1A_OhGcM3dh1-oiBK/view
  - title: Exercices SM&S, chapitres 1 à 4
    url: https://drive.google.com/file/d/1Rz4c7TYhXbBSOBp9KowI764PvKCcM4IX/view
---

## Learn

In chapter 3 the same desk gave a different mean wait for each seed: 0.52 min with seed 1, 6.48 min with seed 4. The manager still wants one answer: what is the mean wait at this desk?

This chapter answers honestly. You repeat the simulation with many seeds (Monte Carlo), summarise the results with a mean and a standard deviation, then put a **95% confidence interval** around the mean. You also learn how many repetitions a given precision costs.

### One morning is not enough

The chapter 3 desk: one agent, gaps exponential of mean 4 min, services uniform between 1 and 5 min, horizon H = 30 min.

| Seed | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Mean wait (min) | 0.52 | 2.01 | 1.64 | 6.48 | 0.00 |

None of these numbers is "the" mean wait of the desk. Each simulated morning received other clients, so it gave another result.

### Monte Carlo: repeat and average

When a quantity depends on chance and you cannot compute it directly, you measure it over many draws. This is the **Monte Carlo method**:

1. Repeat the random experiment n times, always the same way.
2. Write down each result.
3. Average the results. The average is the **estimate**.

**Example without a desk.** A packet crosses three routers. Each router loses it with probability 1/6, independently. The exact answer is (5/6)³ ≈ 0.579. Monte Carlo simulates packets instead:

```python
import random
rng = random.Random(7)

def paquet_arrive():
    return all(rng.random() >= 1 / 6 for _ in range(3))

n = 1000
print(sum(paquet_arrive() for _ in range(n)) / n)   # 0.558
```

Each call draws three numbers between 0 and 1. The packet is lost as soon as one is below 1/6. The last line counts the packets that arrived (1) or not (0) and divides by n.

| Packets simulated (seed 7) | 10 | 100 | 1 000 | 10 000 |
| --- | --- | --- | --- | --- |
| Estimate | 0.20 | 0.51 | 0.558 | 0.578 |

The more you repeat, the closer the estimate gets to 0.579. A Monte Carlo result is an **estimate**: it approaches the true value as n grows, but it is never exact and it changes with the seed.

For the desk, the logic is the same:

| Element | Packet example | Desk |
| --- | --- | --- |
| One experiment | a packet crosses 3 routers | one full simulated morning (generate, simulate, measure) |
| Its result | arrived (1) or lost (0) | the mean wait of that morning |
| What changes | the generator's draws | the seed |
| The estimate | share of packets that arrived | the mean of the mornings' mean waits |

One experiment of the desk is now called a **replication**.

### Optional: why `expovariate` works

The generator only gives uniform numbers u between 0 and 1. For an exponential gap of mean m, apply **x = −m ln(1 − u)**. This is the **inverse method**.

| u | 0.1 | 0.5 | 0.9 |
| --- | --- | --- | --- |
| x = −4 ln(1 − u) (min) | 0.42 | 2.77 | 9.21 |

With seed 1, the first u is 0.134 and x = −4 ln(0.866) = 0.58 min, the first gap of the chapter 3 trace. Only 10% of draws pass u = 0.9, so long gaps are rare and short ones frequent.

<details><summary>Check yourself (activity A, the dice)</summary>

Each pair rolls three dice per packet: a 6 means the router loses it. Ten pairs simulate 20 packets each and get proportions from 0.50 to 0.75. The whole class has 116 arrived out of 200. What does the class estimate, and why is it better?

116 / 200 = 0.58, very close to 0.579. Each pair's estimate rests on 20 packets and is unstable. Pooling 200 packets reduces the uncertainty. Repeating more makes the estimate steadier: the rest of the chapter measures by how much.

</details>

### Replicating: n seeds, one model

To **replicate** is to run the same simulation again, changing **only the seed**.

| Step | What you do | At our desk |
| --- | --- | --- |
| 1 | Freeze the model | exponential gaps of mean 4, uniform services [1; 5], H = 30, one agent |
| 2 | Choose n and the seeds **before** looking at results | n = 10; seeds 1, 3, 5, …, 19 |
| 3 | For each seed: generate, simulate, measure | the chapter 3 recipe, ten times |
| 4 | Keep one value per replication | the mean wait of the morning |

The model, the laws, the horizon and the measures stay identical. Only the seed changes.

### One replication, one value

A replication is one full run with its seed. It gives **one number**.

With seed 1, the seven clients wait 0.00, 0.00, 0.00, 0.05, 0.00, 1.95 and 1.67 min. Sum 3.67, mean 3.67 / 7 = **0.52 min**. That number is the result of replication 1.

Two levels must not be mixed: the **clients** inside one morning, and the **replications**, which are the mornings themselves.

### The results table

| Seed | 1 | 3 | 5 | 7 | 9 | 11 | 13 | 15 | 17 | 19 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Clients admitted | 7 | 10 | 4 | 16 | 9 | 8 | 10 | 4 | 5 | 5 |
| Mean wait (min) | 0.52 | 1.64 | 0.00 | 8.11 | 1.66 | 0.47 | 4.14 | 1.09 | 0.19 | 1.49 |

The results go from 0.00 to 8.11 min. Seed 7 gives a busy morning of 16 clients and the highest mean. Seed 5 gives a calm morning of 4 clients with no wait at all.

### Independent replications: space the seeds

The formulas of this chapter need **independent** replications. But in chapter 3 the gaps use seed g and the services seed g + 1.

| Replication | Seeds 1, 2, 3: gaps / services | Seeds 1, 3, 5: gaps / services |
| --- | --- | --- |
| 1 | 1 / 2 | 1 / 2 |
| 2 | 2 (already used) / 3 | 3 / 4 |
| 3 | 3 (already used) / 4 | 5 / 6 |

With seeds 1, 2, 3, seed 2 gives the services of replication 1 **and** the gaps of replication 2. The same numbers are used twice, which links the two replications. Spaced by 2, each seed is used once.

**Rule:** with the seed / seed + 1 convention, replication k takes seed **2k − 1**: 1, 3, 5, 7, …

Optional check from the slides: over 3 000 replications, take the correlation between one replication's mean wait and the next. It is −0.22 with consecutive seeds and 0.00 with spaced seeds.

### The program: a loop over the seeds

```python
def attente_matinee(graine):
    dates, serv = generer(graine)
    res = simuler(dates, serv)
    r = mesurer(res)
    return None if r is None else r[0]

graines = [2 * k - 1 for k in range(1, 11)]   # 1, 3, 5, ..., 19
resultats = [attente_matinee(g) for g in graines]
print([round(x, 2) for x in resultats])
# [0.52, 1.64, 0.0, 8.11, 1.66, 0.47, 4.14, 1.09, 0.19, 1.49]
```

`attente_matinee` chains the three chapter 3 functions and returns the mean wait, or `None` if the morning is empty. An empty morning is rare with these laws (about 0.05%). If it happens, leave it out of the calculation and say so in the report.

<details><summary>Check yourself (activity B)</summary>

Seeds 41, 43, …, 59 give the mean waits 1.12, 1.06, 11.80, 5.73, 2.20, 1.59, 0.00, 0.54, 0.69, 0.49. (a) Why 41, 43, 45 and not 41, 42, 43? (b) Estimate the mean wait. (c) What would the manager announce with seed 45 alone?

(a) Gaps use seed g and services g + 1. With consecutive seeds one seed would serve twice and link two replications. (b) Sum 25.22, mean 25.22 / 10 = 2.52 min. (c) 11.80 min, more than four times the mean (11.80 / 2.52 ≈ 4.7). One morning can be very far from the mean.

</details>

### The mean of the replications

m = (0.52 + 1.64 + 0.00 + 8.11 + 1.66 + 0.47 + 4.14 + 1.09 + 0.19 + 1.49) / 10 = 19.31 / 10 = **1.93 min**.

It is already more sensible than 0.00 or 8.11, which are single mornings. But it does not yet say how far you can trust it.

### The spread between replications

The **standard deviation** s is the typical distance between a replication and the mean.

| Mean m | Standard deviation s | Minimum | Maximum |
| --- | --- | --- | --- |
| 1.93 min | 2.47 min | 0.00 min | 8.11 min |

For a sample of n results, s is the square root of the sum of squared deviations from m, divided by **n − 1**, not n. In Python, `statistics.stdev(resultats)` does it.

Here s = 2.47 is larger than the mean: a morning can be almost empty or very busy.

### The histogram of the results

With 100 replications (seeds 1, 3, …, 199):

| Mean wait (min) | [0; 1[ | [1; 2[ | [2; 3[ | [3; 4[ | [4; 5[ | [5; 6[ | [6; 7[ | [7; 8[ | [8; 9[ | 9 and more |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Replications | 38 | 27 | 9 | 3 | 11 | 6 | 2 | 1 | 1 | 2 |

Most mornings are calm: 65 out of 100 have a mean wait under 2 min. But 12 out of 100 pass 5 min, and the worst reaches 11.8 min. The shape is **stretched to the right**: a few very busy mornings pull the mean up (2.20 min on these 100 replications).

Optional: the **median** (1.51 min) splits the results in two halves and is not pulled by extreme mornings. The **90% quantile** (5.12 min) is the value under which 90% of results lie: a "reasonable bad case".

### Two spreads not to confuse

| | Between clients | Between replications |
| --- | --- | --- |
| What you compare | waits of clients in the same morning | mean waits of different mornings |
| Example | seed 1: 0.00, 0.00, 0.00, 0.05, 0.00, 1.95, 1.67, sd 0.88 min | seeds 1, 3, 5, …: 0.52, 1.64, 0.00, 8.11, …, sd 2.47 min |
| What it says | how the wait varies from one student to another, on one morning | how the desk's result varies from one morning to another |
| Used to | describe what clients live | measure the uncertainty of the estimate |

To say how much to trust the mean wait of the desk, the spread **between replications** counts.

<details><summary>Check yourself (activity C)</summary>

Client (C) or replication (R) spread? 1. In one morning a client does not wait and another waits 12 min. 2. Seed 7 gives 8.11 min, seed 5 gives 0.00. 3. Over 100 mornings the mean wait goes from 0 to 11.8 min. 4. In seed 1's morning, two clients out of seven wait more than one minute. 5. Is the desk's result stable from one morning to the next? 6. A student waited longer than her neighbour in the queue.

1 C, 2 R, 3 R, 4 C, 5 R, 6 C. The precision of the estimate depends on the spread between replications, because the estimate is a mean of replication results.

</details>

### The mean itself varies

| Series | Seeds | Mean of the 10 mean waits |
| --- | --- | --- |
| Series 1 | 1, 3, 5, …, 19 | 1.93 min |
| Series 2 | 21, 23, 25, …, 39 | 1.42 min |

Same desk, same laws, and still the two means differ by about 0.5 min. This is not a mistake: it comes from the mornings drawn. A mean of replications is itself random, so it needs a **margin of error**.

### The standard error

**standard error (SE) = s / √n**. Here: 2.47 / √10 = 2.47 / 3.16 = **0.78 min**.

- It is **smaller than s**: one replication can be far from the mean, but the mean of ten is steadier, because ups and downs partly cancel.
- It **decreases slowly** when n grows, because n is under a square root. To halve it, multiply n by **4**.

### The 95% confidence interval

**mean ± t × s / √n**. The coefficient t depends on n, because s is poorly known when there are few replications.

| Replications n | 3 | 5 | 10 | 20 | 30 or more |
| --- | --- | --- | --- | --- | --- |
| t (95% confidence) | 4.30 | 2.78 | 2.26 | 2.09 | 1.96 |

For our ten replications: t = 2.26, half-width = 2.26 × 2.47 / 3.16 ≈ **1.77 min**.

**95% confidence interval of the mean wait: 1.93 ± 1.77 min, so from 0.16 to 3.70 min.**

```python
import statistics

n = len(resultats)                  # 10 replications
m = statistics.mean(resultats)
s = statistics.stdev(resultats)
demi = 2.262 * s / n ** 0.5         # 2.262: t for n = 10
print(round(m, 2), round(s, 2), round(demi, 2))   # 1.93 2.47 1.77
```

The coefficient t is written by hand: change it when n changes, and use 1.96 once n reaches 30.

### Reading an interval

| The interval says | The interval does not say |
| --- | --- |
| the true mean wait of the desk is plausibly between 0.16 and 3.70 min. If you redid the study many times, about 95% of the intervals built this way would contain the true value | that 95% of clients wait between 0.16 and 3.70 min (that is the spread between clients), nor that 95% of mornings fall inside (8.11 min is far outside) |

Check: the mean over 1 000 replications is 2.19 min, well inside the interval. The width, 3.54 min, is the honest measure of what we do not know: with ten replications, the mean wait is known only to ± 1.8 min.

### More replications, narrower interval

The first n seeds of the list 1, 3, 5, …:

| n | Mean m | sd s | Half-width | 95% interval |
| --- | --- | --- | --- | --- |
| 10 | 1.93 | 2.47 | 1.77 | [0.16; 3.70] |
| 40 | 2.06 | 2.43 | 0.75 | [1.31; 2.81] |
| 160 | 2.19 | 2.27 | 0.35 | [1.84; 2.54] |
| 1 000 | 2.19 | 2.20 | 0.14 | [2.05; 2.33] |

When n is multiplied by 4, the half-width is roughly divided by 2 (1.77 → 0.75 → 0.35). Going from 160 to 1 000 only takes it from 0.35 to 0.14, for six times more work.

s stays near 2.2 to 2.5 min: it is the spread between mornings, a property of the desk. What n reduces is the standard error s / √n. **Halving the margin of error costs 4 times more replications.**

### How many replications?

For a wanted half-width h: **n ≥ (1.96 × s / h)²**. Since s is unknown before simulating, work in four steps:

| Step | What you do | For the manager |
| --- | --- | --- |
| 1 | pilot study of 30 to 40 replications to estimate s | 40 replications: s = 2.43 min |
| 2 | fix the wanted half-width h | h = 0.5 min |
| 3 | compute n ≥ (1.96 × s / h)² | (1.96 × 2.43 / 0.5)² = 9.53² ≈ 91 |
| 4 | run the n replications | with 100 replications: half-width 0.44 min |

Check: with 100 replications (seeds 1 to 199), the half-width is 0.44 min, below 0.5.

### Optional: where 1.96 comes from

The mornings are stretched to the right, but the **mean** of many replications follows a bell curve centred on the true value, with standard deviation s / √n. This is the **central limit theorem**.

| Within k standard deviations of the centre | k = 1 | k = 1.96 | k = 3 |
| --- | --- | --- | --- |
| Share of values | 68% | 95% | 99.7% |

Taking 1.96 standard errors on each side covers 95% of cases. The t table corrects the bell for small n.

### A probability and a comparison (parts 4.5 and 4.6)

The chapter plan announces two more parts: estimating a probability (is the 5-minute target met?) and comparing two organisations on the same seeds. **The posted chapter 4 file stops at part 4.4**, so this section uses the usual method, not the slides. The numbers come from the same desk program.

**A probability is a mean of 0s and 1s.** Write 1 for a morning whose mean wait is at most 5 min, 0 otherwise. Over the 100 replications, 88 mornings meet the target: p = 0.88. The usual 95% interval for a proportion is **p ± 1.96 × √(p(1 − p) / n)** = 0.88 ± 1.96 × √(0.88 × 0.12 / 100) = 0.88 ± 0.064, so **from 0.82 to 0.94**.

**Compare on the same seeds.** Run one agent and two agents with the same seeds 1, 3, …, 19, then take the difference per seed (one agent minus two agents):

| Seed | 1 | 3 | 5 | 7 | 9 | 11 | 13 | 15 | 17 | 19 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| One agent | 0.52 | 1.64 | 0.00 | 8.11 | 1.66 | 0.47 | 4.14 | 1.09 | 0.19 | 1.49 |
| Two agents | 0.00 | 0.29 | 0.00 | 0.63 | 0.09 | 0.00 | 0.47 | 0.00 | 0.00 | 0.00 |
| Difference | 0.52 | 1.35 | 0.00 | 7.48 | 1.57 | 0.47 | 3.67 | 1.09 | 0.19 | 1.49 |

Mean difference 1.79 min, sd 2.26, half-width 2.26 × 2.26 / 3.16 ≈ 1.61, interval **[0.17; 3.40]**.

The interval does not contain 0, so the second agent really reduces the wait, by between 0.17 and 3.40 min on this evidence. If the interval contained 0, you could not claim a difference. Using the same seeds is the chapter 3 fair comparison: both organisations face the same mornings.

### Worked example: an interval from ten replications (activity D)

**Task.** The ten replications of activity B (seeds 41, 43, …, 59) give m = 2.52 min and s = 3.64 min, with n = 10. (1) Compute the standard error (√10 ≈ 3.16). (2) Build the 95% interval. (3) What do you notice about the lower bound? (4) How many replications for a half-width of 0.5 min with this s?

**Step 1: standard error.** SE = s / √n = 3.64 / 3.16 ≈ **1.15 min**.

**Step 2: interval.** n = 10, so t = 2.26. Half-width = 2.26 × 1.15 ≈ 2.60. Interval = 2.52 ± 2.60, **from −0.08 to 5.12 min**.

**Step 3: the lower bound.** It is negative, yet a wait cannot be. Ten replications are not enough when results are this spread out (one replication at 11.80 min).

**Step 4: number of replications.** n ≥ (1.96 × 3.64 / 0.5)² = 14.27² ≈ **204 replications**.

**Check the result.** With only ten replications, s itself is uncertain. In practice, run a bigger pilot study first, then fix n.

### Common mistakes

- **Announcing one morning as the answer.** Seed 45 alone gives 11.80 min, nearly five times the mean.
- **Using consecutive seeds with the seed / seed + 1 convention.** Seed 2 would give the services of replication 1 and the gaps of replication 2. Use 2k − 1.
- **Choosing the seeds after seeing the results.** Fix n and the seeds first, or you bias the estimate.
- **Weighting mornings by their number of clients.** Each replication gives one value, and the Monte Carlo mean gives each morning the same weight.
- **Dividing by n in s.** The sample standard deviation divides by n − 1 (`statistics.stdev`).
- **Using the spread between clients for the precision.** The interval uses the spread between replications.
- **Reading the interval as "95% of clients" or "95% of mornings".** It is about the true mean of the desk.
- **Keeping t = 1.96 for 10 replications.** For n = 10, t = 2.26.
- **Expecting twice the precision for twice the work.** Halving the half-width needs 4 times more replications.

### In one sentence

Repeat with spaced seeds, average the replications, give the mean with its 95% interval m ± t × s / √n, and remember that halving the margin costs four times the replications.

## Learn (beginner)

### What you will be able to do

- Explain why one simulated morning cannot answer the question.
- Choose the seeds of n replications and fill a table of results.
- Compute a mean, a standard deviation (divide by n − 1) and a standard error.
- Build a 95% confidence interval and say what it means.
- Compute how many replications a wanted precision needs.

### Step 1: one morning is only one possible morning

A **simulated morning** is one run of the desk program with one **seed** (the start number of the random draws). Change the seed and other clients arrive.

| Seed | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Mean wait (min) | 0.52 | 2.01 | 1.64 | 6.48 | 0.00 |

Think of a coin. One toss tells you nothing about whether the coin is fair. A thousand tosses do.

<details><summary>Try it: the manager runs seed 4 only and says "the desk makes people wait 6.48 min". What is wrong?</summary>

Seed 4 is one busy morning among many. Seed 5 gives 0.00 min. One run is one realisation, not the desk's mean wait.

</details>

### Step 2: Monte Carlo means "repeat, then average"

The **Monte Carlo method**: repeat the random experiment n times the same way, note each result, take the mean. The mean is the **estimate**.

Example: a packet crosses three routers, each loses it with probability 1/6. The exact answer is (5/6)³ ≈ 0.579.

| Packets simulated | 10 | 100 | 1 000 | 10 000 |
| --- | --- | --- | --- | --- |
| Estimate | 0.20 | 0.51 | 0.558 | 0.578 |

Line by line: with 10 packets the estimate is far off (0.20). With 10 000 it is 0.578, almost exact. More repetitions, steadier estimate. But it is never exactly 0.579.

<details><summary>Try it: three mornings have 2 clients with mean wait 6, 4 clients with mean 3, 6 clients with mean 1. What is the Monte Carlo mean of the mornings?</summary>

(6 + 3 + 1) / 3 = 10/3 ≈ 3.33 min. Each morning is one replication and counts once. Weighting by clients would give (12 + 12 + 6) / 12 = 2.5, which is the mean per client, not the mean of the mornings.

</details>

### Step 3: replications and their seeds

A **replication** is one full morning (generate, simulate, measure) with its own seed. It gives **one number**: the mean wait of that morning.

In chapter 3, the gaps use seed g and the services seed g + 1. So replication 1 uses seeds 1 and 2. If replication 2 took seed 2, the same numbers would be used twice. The rule: replication k takes seed **2k − 1**.

| Replication k | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Seed for gaps | 1 | 3 | 5 | 7 |
| Seed for services | 2 | 4 | 6 | 8 |

<details><summary>Try it: each replication uses g and g + 1. Which list avoids any reuse: [4, 6, 7, 11] or [4, 6, 9, 11]?</summary>

[4, 6, 9, 11]: it uses 4-5, 6-7, 9-10, 11-12, all different. In [4, 6, 7, 11], seed 7 serves replication 2 (6-7) and replication 3 (7-8).

</details>

### Step 4: mean and standard deviation

Take four replications: 1, 1, 5, 5 min.

1. **Mean**: (1 + 1 + 5 + 5) / 4 = 3.
2. **Deviations** from the mean: −2, −2, 2, 2.
3. **Squares**: 4, 4, 4, 4. Sum 16.
4. Divide by **n − 1 = 3**: 16 / 3.
5. **Standard deviation** s = √(16/3) ≈ 2.31 min.

Why n − 1? With few results, dividing by n underestimates the spread. Python's `statistics.stdev` divides by n − 1.

For the ten replications of the course (seeds 1 to 19): m = 1.93 min, s = 2.47 min.

<details><summary>Try it: ten identical mornings each have two clients who wait 0 and 8 min. What is the standard deviation between the mornings' means?</summary>

Each morning's mean is 4. Ten equal values: no spread, s = 0. The spread between clients (0 and 8) does not count here.

</details>

### Step 5: the standard error

The mean of ten replications also changes if you take ten other seeds (1.93 with seeds 1 to 19, 1.42 with seeds 21 to 39). Its typical error is the **standard error**:

**SE = s / √n** = 2.47 / √10 = 2.47 / 3.16 = 0.78 min.

The √ is why precision is expensive: 4 times more replications only halve SE.

<details><summary>Try it: study 1 has n = 25, s = 3. Study 2 has n = 100, s = 6. Ratio SE₂ / SE₁?</summary>

SE₁ = 3 / 5 = 0.6. SE₂ = 6 / 10 = 0.6. Ratio 1. Four times more replications compensated a spread twice as big.

</details>

### Step 6: the 95% confidence interval

**mean ± t × s / √n**, with t from the table:

| n | 3 | 5 | 10 | 20 | 30 or more |
| --- | --- | --- | --- | --- | --- |
| t | 4.30 | 2.78 | 2.26 | 2.09 | 1.96 |

For the course: 2.26 × 2.47 / 3.16 ≈ 1.77, so 1.93 ± 1.77, **from 0.16 to 3.70 min**.

What it means: the true mean wait of the desk is plausibly in there. It does **not** mean 95% of clients wait that long.

<details><summary>Try it: why does the course use 2.26 and not 1.96 here?</summary>

Because n = 10. With few replications s is uncertain, and t is larger to cover it. 1.96 is for n of 30 or more.

</details>

### Step 7: how many replications?

For a half-width h: **n ≥ (1.96 × s / h)²**. Estimate s first with a pilot study of 30 to 40 replications.

Course: s = 2.43, h = 0.5. 1.96 × 2.43 / 0.5 = 9.53, squared ≈ 91. So run about 91 replications (with 100, the half-width was 0.44).

<details><summary>Try it: same s = 2.43, but the manager wants h = 0.25 min. About how many replications?</summary>

(1.96 × 2.43 / 0.25)² = 19.05² ≈ 363. Halving h multiplies n by 4 (91 × 4 = 364, the same up to rounding).

</details>

### Exam recipe: a confidence interval from replication results

1. Count n (leave out `None` mornings and say so).
2. Mean m = sum / n.
3. s: squares of deviations, divide by n − 1, square root.
4. SE = s / √n.
5. Pick t from the table with n (2.26 for 10, 1.96 for 30 or more).
6. Half-width = t × SE. Interval = [m − half-width; m + half-width].
7. Sentence: "The true mean wait is plausibly between … and … min (95%)". Flag a negative lower bound: not enough replications.

### Exam recipe: how many replications

1. Take s from a pilot study.
2. Fix h.
3. n ≥ (1.96 × s / h)², round **up**.
4. Remember: h ÷ 2 means n × 4.

### Exam recipe: seeds and QCM traps

1. Seed / seed + 1 convention: seeds 2k − 1, never consecutive.
2. Results with `None`: drop them from n and from the mean.
3. Mean of mornings: each morning once, never weighted by clients.
4. Precision uses the spread between replications, not between clients.

### Exam-style exercise, solved slowly

**Task.** Seeds [1, 3, 5, 7] give the mean waits [None, 0, 3, 6]. (a) How many valid replications and what estimate? (b) Compute s. (c) Give the 95% interval using t = 4.30 (n = 3).

**(a)** `None` is an empty morning: no mean exists. Leave it out. Valid n = 3. Mean = (0 + 3 + 6) / 3 = **3 min**.

**(b)** Deviations: −3, 0, 3. Squares: 9, 0, 9, sum 18. Divide by n − 1 = 2: 9. s = √9 = **3 min**.

**(c)** SE = 3 / √3 ≈ 1.73. Half-width = 4.30 × 1.73 ≈ 7.45. Interval = 3 ± 7.45, from −4.45 to 10.45 min. The lower bound is negative: three replications say almost nothing. Run a pilot study and more replications.

### Remember this

- One morning is one realisation. The answer is a mean over replications.
- Replication k takes seed 2k − 1 (gaps g, services g + 1).
- s divides by n − 1. SE = s / √n.
- 95% interval: m ± t × s / √n, t = 2.26 for n = 10, 1.96 for n ≥ 30.
- n ≥ (1.96 × s / h)². Halving h costs 4 times more replications.
- The interval is about the desk's true mean, not about clients or single mornings.

## Key points

- Monte Carlo: repeat the random experiment n times, average the results. The result is an estimate that steadies as n grows.
- A replication = one full morning with one seed = one value (its mean wait).
- Seeds 2k − 1 with the seed / seed + 1 convention, chosen before looking at results.
- Course numbers: seeds 1 to 19, m = 1.93, s = 2.47, SE = 0.78, interval [0.16; 3.70].
- Spread between clients describes clients. Spread between replications measures the precision.
- n ≥ (1.96 s / h)²: pilot study first. Precision costs n × 4 for h ÷ 2.

## Cards

Q: What is the Monte Carlo method?
A: Repeat a random experiment n times the same way, note each result, and take the mean as the estimate.

Q: Is a Monte Carlo result exact?
A: No. It is an estimate: it approaches the true value as n grows and changes with the seed.

Q: Packet through 3 routers, each loses it with probability 1/6. Exact probability of arrival?
A: (5/6)³ ≈ 0.579.

Q: What is a replication?
A: One full run of the model (generate, simulate, measure) with its own seed. It gives one value.

Q: What changes from one replication to the next?
A: Only the seed. The model, laws, horizon and measures stay identical.

Q: With seed g for gaps and g + 1 for services, which seed does replication k take?
A: 2k − 1: 1, 3, 5, 7, … so no seed is used twice.

Q: Why not seeds 1, 2, 3?
A: Seed 2 would give the services of replication 1 and the gaps of replication 2, linking the two replications.

Q: Mean and standard deviation of the course's 10 replications (seeds 1 to 19)?
A: m = 1.93 min, s = 2.47 min.

Q: Why divide by n − 1 in the standard deviation?
A: It is the sample standard deviation; dividing by n underestimates the spread. `statistics.stdev` does it.

Q: Spread between clients or between replications: which one measures the precision of the estimate?
A: Between replications, because the estimate is a mean of replication results.

Q: Formula of the standard error?
A: SE = s / √n.

Q: Formula of the 95% confidence interval?
A: m ± t × s / √n, with t = 2.26 for n = 10 and 1.96 for n ≥ 30.

Q: The course's 95% interval for 10 replications?
A: 1.93 ± 1.77 min, from 0.16 to 3.70 min.

Q: What does a 95% interval NOT say?
A: That 95% of clients or 95% of mornings fall inside. It is about the desk's true mean.

Q: How many replications to halve the half-width?
A: Four times more, because n is under a square root.

Q: How many replications for a half-width h?
A: n ≥ (1.96 × s / h)², with s from a pilot study of 30 to 40 replications.

Q: Course example: s = 2.43, h = 0.5. n?
A: (1.96 × 2.43 / 0.5)² = 9.53² ≈ 91.

Q: What does a negative lower bound for a wait tell you?
A: Too few replications for such spread-out results.

Q: What do you do with a `None` result?
A: Leave it out of n and the mean, and say so in the report.

Q: Inverse method for an exponential of mean m?
A: x = −m ln(1 − u), with u uniform between 0 and 1.

## Quiz

### Seeds [1, 3, 5, 7] give [None, 0, 3, 6]. Valid n and mean?
- [ ] 4 and 2.25
- [x] 3 and 3
- [ ] 3 and 4.5
> The empty morning is left out: (0 + 3 + 6) / 3 = 3.

### Four replications give 1, 1, 5, 5 min. Standard deviation?
- [ ] 2
- [x] √(16/3)
- [ ] 4/3
> Squares of deviations sum to 16, divided by n − 1 = 3.

### Ten replications, m = 2.52, s = 3.64. Half-width of the 95% interval?
- [ ] 1.15
- [ ] 2.25
- [x] 2.60
> SE = 3.64 / 3.16 ≈ 1.15, times t = 2.26.

### Study 1: n = 25, s = 3. Study 2: n = 100, s = 6. SE₂ / SE₁?
- [x] 1
- [ ] 1/2
- [ ] 2
> 3 / 5 = 0.6 and 6 / 10 = 0.6.

### Which list of seeds avoids reuse with the seed / seed + 1 convention?
- [ ] [4, 6, 7, 11]
- [x] [4, 6, 9, 11]
- [ ] [4, 8, 9, 12]
> 4-5, 6-7, 9-10, 11-12 are all different.

### The interval [0.16; 3.70] min means:
- [ ] 95% of clients wait between 0.16 and 3.70 min
- [ ] 95% of mornings have a mean wait in it
- [x] the desk's true mean wait is plausibly in it
> It is about the true mean, not about clients or single mornings.

## Practice

1. Seeds 41, 43, …, 59 give 1.12, 1.06, 11.80, 5.73, 2.20, 1.59, 0.00, 0.54, 0.69, 0.49 min. Compute the mean, then say what seed 45 alone would have announced.
   <details><summary>Solution</summary>

   Sum 25.22, mean 2.52 min. Seed 45 gives 11.80 min, 11.80 / 2.52 ≈ 4.7 times the mean: one morning can be very far from the answer.

   </details>

2. Ten replications give m = 1.93 min and s = 2.47 min. Build the 95% interval, then say how many replications give a half-width of 0.5 min if a pilot study of 40 replications gives s = 2.43.
   <details><summary>Solution</summary>

   SE = 2.47 / 3.16 = 0.78. Half-width = 2.26 × 0.78 ≈ 1.77. Interval [0.16; 3.70].

   n ≥ (1.96 × 2.43 / 0.5)² = 9.53² ≈ 91. With 100 replications the course gets a half-width of 0.44 min.

   </details>

3. Results [0, 2, 2, 4, 6, 8] are grouped into the classes [0; 2[, [2; 4[, [4; 6[, [6; 8[. Give the counts.
   <details><summary>Solution</summary>

   [0; 2[: 0, one value. [2; 4[: 2 and 2, two values. [4; 6[: 4, one value. [6; 8[: 6, one value. Counts 1, 2, 1, 1. The value 8 is outside [6; 8[ because the bracket is open on 8.

   </details>

4. One agent and two agents are run on the same seeds 1, 3, …, 19. The differences (one minus two) have mean 1.79 min and s = 2.26 min. Is the second agent useful? (This part is not in the posted slides.)
   <details><summary>Solution</summary>

   Half-width = 2.26 × 2.26 / 3.16 ≈ 1.61. Interval [0.17; 3.40]. It does not contain 0, so the second agent really reduces the mean wait, by 0.17 to 3.40 min according to these ten mornings.

   </details>

5. Out of 100 replications, 88 mornings have a mean wait of at most 5 min. Estimate the probability that a morning meets the target, with a 95% interval. (This part is not in the posted slides.)
   <details><summary>Solution</summary>

   p = 0.88. Half-width = 1.96 × √(0.88 × 0.12 / 100) = 1.96 × 0.0325 ≈ 0.064. Interval [0.82; 0.94].

   </details>
