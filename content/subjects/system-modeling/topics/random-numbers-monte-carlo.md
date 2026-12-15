---
id: random-numbers-monte-carlo
title: Random numbers, Monte Carlo and statistical tests
lang: en
minutes: 40
tags: [simulation, random, lcg, monte-carlo, chi-square, ks]
prereqs: [modeling-basics]
---

## Learn

### Why random numbers

A stochastic simulation needs randomness: arrival times, service times, failures. A computer cannot throw dice. It uses a formula that produces numbers that **look random**. They are called **pseudo-random** numbers.

A generator is **deterministic**: with the same starting value (the **seed**) it gives the same sequence every time. This is a strength, since an experiment can be reproduced exactly.

### The linear congruential generator (LCG)

The most famous formula is:

`X(n+1) = (a * X(n) + c) mod m`

The numbers have meaning:

- `m` is the **modulus**. All values are between 0 and m-1, so the sequence must repeat after at most m steps.
- `a` is the multiplier, `c` the increment, `X0` the seed.
- To get a number in [0, 1), we divide: `U = X / m`.

If `c > 0` the generator is **mixed**. If `c = 0` it is **multiplicative**, for example `x(n) = 7^5 * x(n-1) mod (2^31 - 1)`. Another well-known generator is the **Mersenne twister**, which has an extremely long period.

**Example.** X0 = 7, a = 5, c = 3, m = 9.

- X1 = (5*7 + 3) mod 9 = 38 mod 9 = 2
- X2 = (5*2 + 3) mod 9 = 13 mod 9 = 4
- X3 = (5*4 + 3) mod 9 = 23 mod 9 = 5
- X4 = 28 mod 9 = 1, X5 = 8, X6 = 43 mod 9 = 7

The sequence is 7, 2, 4, 5, 1, 8, 7, ... and it **repeats at X6**. The **period** is 6.

<visual name="lcg-steps"></visual>

<details><summary>Check yourself: X0 = 4, a = 3, c = 2, m = 11. Where does the sequence repeat?</summary>

X1 = 3, X2 = 0, X3 = 2, X4 = 8, X5 = 4. X5 = X0, so it repeats at X5 and the period is 5. The maximum would be 11, so this generator is badly chosen.

</details>

### What makes a good generator

- **Uniformity**: all values of [0, 1) are equally likely.
- **Independence**: knowing one number tells nothing about the next.
- **Long period**: it should not repeat before we have used all the numbers we need.

The period depends on `a`, `c`, `m` and the seed. A badly chosen generator can have a very short period.

### Monte Carlo simulation

**Monte Carlo** means estimating a quantity by random sampling. The famous example is estimating pi. Throw random points in the unit square. A quarter circle of radius 1 covers pi/4 of that square, so:

`pi ~ 4 * (points inside the circle) / (total points)`

A point (x, y) is inside when `x^2 + y^2 <= 1`. With 12 points and 10 inside we get 4 * 10/12 = 3.33, with an error of about 0.19. More points give a better estimate.

<visual name="monte-carlo-pi"></visual>

### Testing a generator

We must check that the numbers really look uniform and independent. The test starts from a **null hypothesis** H0: "the numbers follow the uniform law". We compute a number from the sample and compare it with a **critical value** read in a table.

The rule is the same for both tests: if the statistic is **larger than the critical value**, we reject H0. Otherwise we do not reject it.

| | Chi-square | Kolmogorov-Smirnov (KS) |
| --- | --- | --- |
| Compares | Observed and expected counts | Empirical and theoretical distribution functions |
| Best for | Discrete or grouped data | Continuous data, small samples |
| Statistic | sum of (O - E)^2 / E | K = largest gap |
| Table depends on | alpha and k - 1 degrees of freedom | alpha and n |

### The chi-square test, step by step

Cut [0, 1) into k equal intervals and count the numbers in each one. These are the observed counts `O`. With n numbers, the expected count is `E = n / k` in each interval.

`chi2 = sum of (O - E)^2 / E`

The degrees of freedom are `k - 1`. Then compare `chi2` with the critical value for `k - 1` and `alpha`.

**Example (2026 DS).** 120 numbers in 4 equal intervals: 35, 28, 32, 25. Expected: 120/4 = 30 each. `chi2 = (25 + 4 + 4 + 25)/30 = 58/30 = 1.93`. With 3 degrees of freedom and alpha = 0.05 the critical value is 7.815. Since 1.93 < 7.815, we accept the uniform hypothesis.

<details><summary>Check yourself: 80 numbers in 4 intervals give 18, 26, 14, 22. What is chi2?</summary>

E = 80/4 = 20. chi2 = (4 + 36 + 36 + 4)/20 = 80/20 = 4.0. With the critical value 7.815, we accept uniformity.

</details>

### The KS test, step by step

**Sort the sample** first: x(1) <= x(2) <= ... <= x(n). The empirical distribution function `F0` climbs by 1/n at each value. The theoretical one for U[0, 1] is `Fe(x) = x`.

The largest gap is always at one of the jumps. So for each sorted value we compute two gaps:

- `D+ = i/n - x(i)`, the gap just after the jump;
- `D- = x(i) - (i-1)/n`, the gap just before the jump.

The statistic is `K = max of all D+ and D-`. If `K` is larger than the critical value, we reject. For n = 10 and alpha = 0.05 the critical value is 0.40925.

```mermaid
flowchart LR
  A[Sort the sample] --> B[Compute i/n - x and x - i-1/n for each value]
  B --> C[K = largest of all these gaps]
  C --> D{K > critical value?}
  D -- yes --> E[Reject uniformity]
  D -- no --> F[Do not reject]
```
<p class="caption">The KS test in four moves. Sorting first is the step students forget.</p>

### Quick answers the exams ask

- A pseudo-random generator is **reproducible** because it is deterministic: the same seed gives the same sequence.
- The period of an LCG depends on **a, c, m and the seed**.
- A good generator is **uniform, independent** and has a **long period**.
- Tests like KS are also used to **validate** a model, by comparing simulated and real data.

### Worked example: the KS test of the 2025 exam

**Task.** Test whether X = [0.12, 0.35, 0.55, 0.72, 0.88, 0.42, 0.69, 0.21, 0.80, 0.61] comes from U[0, 1], with alpha = 0.05. The critical value for n = 10 is 0.40925.

**Step 1: sort.** 0.12, 0.21, 0.35, 0.42, 0.55, 0.61, 0.69, 0.72, 0.80, 0.88.

**Step 2: compute both gaps at each value.** Here n = 10, so i/n goes 0.1, 0.2, ..., 1.0.

| i | x(i) | (i-1)/n | i/n | D+ = i/n - x | D- = x - (i-1)/n |
| --- | --- | --- | --- | --- | --- |
| 1 | 0.12 | 0.0 | 0.1 | -0.02 | 0.12 |
| 2 | 0.21 | 0.1 | 0.2 | -0.01 | 0.11 |
| 3 | 0.35 | 0.2 | 0.3 | -0.05 | 0.15 |
| 4 | 0.42 | 0.3 | 0.4 | -0.02 | 0.12 |
| 5 | 0.55 | 0.4 | 0.5 | -0.05 | 0.15 |
| 6 | 0.61 | 0.5 | 0.6 | -0.01 | 0.11 |
| 7 | 0.69 | 0.6 | 0.7 | 0.01 | 0.09 |
| 8 | 0.72 | 0.7 | 0.8 | 0.08 | 0.02 |
| 9 | 0.80 | 0.8 | 0.9 | 0.10 | 0.00 |
| 10 | 0.88 | 0.9 | 1.0 | 0.12 | -0.02 |

**Step 3: take the largest gap.** K = 0.15, reached at x = 0.35 and x = 0.55.

**Step 4: decide.** K = 0.15 < 0.40925, so we do not reject H0. The sample is compatible with the uniform law.

**Check the result.** K can never be above 1, and a small K means the points sit close to the line y = x. Here every value is within 0.15 of where a perfect uniform sample would put it.

### Common mistakes

- **Not sorting the sample before KS.** The empirical function only makes sense on sorted values.
- **Computing only i/n - x.** You need both gaps, i/n - x and x - (i-1)/n, or you can miss the maximum.
- **Reversing the decision.** Reject only when the statistic is larger than the critical value.
- **Using k instead of k - 1 degrees of freedom.** For 4 intervals, read the line for 3.
- **Counting X0 as the first generated number.** X0 is the seed. The first generated number is X1.
- **Calling the period m.** m is only the maximum. The real period can be shorter, as with m = 11 and period 5.

### In one sentence

A generator is a deterministic formula that imitates randomness, and we trust it only after chi-square or KS says its numbers look uniform.

## Learn (beginner)

### What you will be able to do

- Compute the numbers of an LCG and say where the sequence repeats.
- Say why a pseudo-random generator is reproducible, and what makes it good.
- Run a chi-square test on counts and decide.
- Run a KS test on a small sample and decide.
- Explain the Monte Carlo estimate of pi.

### Step 1: a recipe that looks like luck

A computer cannot throw dice. It follows a **recipe**: "take the last number, multiply by 5, add 3, keep the remainder after dividing by 9". Start with 7 and you get 2, 4, 5, 1, 8, 7.

It looks random, but anyone with the recipe and the start number gets the same list. Such numbers are **pseudo-random**. The start number is the **seed**.

<details><summary>Try it: two students run the same generator with the same seed. Do they get the same numbers?</summary>

Yes. The recipe is **deterministic**: the same seed always gives the same list. That is why an experiment can be reproduced.

</details>

### Step 2: what "mod" means

`a mod m` is the remainder when you divide a by m. For 38 mod 9: 9 goes 4 times into 38 (that makes 36), and 38 - 36 = 2. So 38 mod 9 = 2.

The remainder is always between 0 and m - 1. With m = 9 the only possible values are 0 to 8.

<details><summary>Try it: what is 26 mod 11?</summary>

11 goes 2 times into 26 (that makes 22), and 26 - 22 = 4. So 26 mod 11 = 4.

</details>

### Step 3: the linear congruential generator

The recipe of Step 1 has a name, the **linear congruential generator** (LCG):

`X(n+1) = (a * X(n) + c) mod m`

Here `a` is the multiplier, `c` the increment and `m` the **modulus**. X0 is the seed, so the first generated number is X1. To get a number between 0 and 1, divide by m: `U = X / m`.

| n | X(n) | a * X(n) + c | X(n+1) |
| --- | --- | --- | --- |
| 0 | 7 | 5 * 7 + 3 = 38 | 2 |
| 1 | 2 | 5 * 2 + 3 = 13 | 4 |
| 2 | 4 | 5 * 4 + 3 = 23 | 5 |

<details><summary>Try it: with X0 = 7, a = 5, c = 3, m = 9, what is the third generated number?</summary>

X3 = 5. Count from X1: X1 = 2, X2 = 4, X3 = 5. The seed X0 is not counted.

</details>

### Step 4: why it repeats

There are only m possible values. So after at most m steps a value comes back, and from then on the whole list repeats. The number of steps before it repeats is the **period**.

With 7, 2, 4, 5, 1, 8, 7, the value 7 is back at X6, so the period is 6. The period depends on a, c, m and the seed. That is why m must be big.

<details><summary>Try it: can an LCG with m = 9 have a period of 12?</summary>

No. Only 9 values exist (0 to 8), so the period is at most 9.

</details>

### Step 5: what a good generator needs

A good generator has three qualities:

- **uniformity**: every value is equally likely;
- **independence**: one number tells nothing about the next;
- **a long period**: it does not repeat before we have used all the numbers we need.

<details><summary>Try it: a generator gives 0.1, 0.2, 0.3, 0.4, 0.5... Which quality fails?</summary>

Independence. Each number lets you guess the next one exactly, even if the values are spread evenly.

</details>

### Step 6: Monte Carlo, throwing darts

**Monte Carlo** means estimating a number by random sampling. Throw random points (x, y) in a square of side 1. A point is inside the quarter circle when x² + y² <= 1. The quarter circle covers pi/4 of the square, so pi is about 4 × inside / total.

With 12 points and 10 inside, pi is about 4 × 10/12 = 3.33. More points give a better estimate.

<details><summary>Try it: 100 points, 79 inside. What is the estimate of pi?</summary>

4 × 79/100 = 3.16.

</details>

### Step 7: the chi-square test, counting

Roll a die 60 times. You expect 10 of each face. The **chi-square** number adds up how far each count is from what you expect:

`chi2 = sum of (O - E)^2 / E`

O is the observed count and E the expected count. A table gives a **critical value**. If chi2 is bigger, the generator is not uniform, so we reject. The table line is k - 1, where k is the number of intervals.

<details><summary>Try it: counts 8, 12, 9, 11, 10, 10 for a die. Is it fair (critical value 11.07)?</summary>

E = 10. chi2 = (4 + 4 + 1 + 1 + 0 + 0)/10 = 1.0. Since 1.0 < 11.07, we accept that the die is fair.

</details>

### Step 8: the KS test, measuring a gap

The **KS test** compares two curves. One is the staircase built from the sample: it climbs 1/n at each sorted value. The other is the straight line y = x of the uniform law.

K is the largest vertical gap between them. A small K means the sample fits. At each sorted value x(i), look at i/n - x(i) and x(i) - (i-1)/n, and keep the largest number.

<details><summary>Try it: n = 10 and the third sorted value is 0.35. What are the two gaps?</summary>

i/n - x = 0.3 - 0.35 = -0.05, and x - (i-1)/n = 0.35 - 0.2 = 0.15. Keep 0.15 as a candidate for K.

</details>

### Exam recipe: questions on an LCG

1. Write X0 (the seed). Do not count it.
2. Compute X1 = (a X0 + c) mod m, then X2, X3...
3. "The k-th number" is Xk.
4. Stop when a value comes back. If X0 comes back at Xp, the period is p.
5. To get U in [0, 1), divide by m.

### Exam recipe: chi-square

1. Compute E = n / k for each interval.
2. For each interval, compute (O - E)^2 / E.
3. Add them up: that is chi2.
4. Degrees of freedom: k - 1.
5. chi2 > critical value: reject. Otherwise accept.

### Exam recipe: KS

1. Sort the sample.
2. Make a table with i, x(i), (i-1)/n and i/n.
3. Compute i/n - x(i) and x(i) - (i-1)/n on each line.
4. K is the largest of all these numbers.
5. K > critical value: reject. Otherwise do not reject.

### Exam-style exercise, solved slowly

**Statement.** (1) Consider the LCG with X0 = 4, a = 3, c = 2, m = 11. Give the first five generated numbers and the period. (2) Test whether [0.44, 0.81, 0.14, 0.05, 0.93, 0.39, 0.28, 0.61, 0.36, 0.52] is uniform with KS, alpha = 0.05 (critical value 0.40925).

**Decision 1: the LCG.** X1 = (12 + 2) mod 11 = 3. X2 = (9 + 2) mod 11 = 0. X3 = (0 + 2) mod 11 = 2. X4 = (6 + 2) mod 11 = 8. X5 = (24 + 2) mod 11 = 4.

**Decision 2: the period.** X5 = 4 = X0, so the sequence repeats at X5. The period is 5, much less than m = 11. This generator is badly chosen.

**Decision 3: sort the sample.** 0.05, 0.14, 0.28, 0.36, 0.39, 0.44, 0.52, 0.61, 0.81, 0.93.

**Decision 4: the gaps.**

| i | x(i) | i/n - x | x - (i-1)/n |
| --- | --- | --- | --- |
| 1 | 0.05 | 0.05 | 0.05 |
| 2 | 0.14 | 0.06 | 0.04 |
| 3 | 0.28 | 0.02 | 0.08 |
| 4 | 0.36 | 0.04 | 0.06 |
| 5 | 0.39 | 0.11 | -0.01 |
| 6 | 0.44 | 0.16 | -0.06 |
| 7 | 0.52 | 0.18 | -0.08 |
| 8 | 0.61 | 0.19 | -0.09 |
| 9 | 0.81 | 0.09 | 0.01 |
| 10 | 0.93 | 0.07 | 0.03 |

**Decision 5: decide.** K = 0.19, at x = 0.61. Since 0.19 < 0.40925, we do not reject: the sample is compatible with U[0, 1].

### Remember this

- LCG: X(n+1) = (a X(n) + c) mod m. X0 is the seed, X1 the first number.
- The period is at most m, and depends on a, c, m and the seed.
- Good generator: uniform, independent, long period.
- chi2 = sum (O - E)^2 / E, with k - 1 degrees of freedom.
- KS: sort, compute both gaps, K = the largest.
- Statistic > critical value: reject.

## Key points

- Pseudo-random: deterministic, reproducible from the seed.
- LCG: X(n+1) = (a X(n) + c) mod m. The modulus m limits the period.
- Good generator: uniform, independent, long period.
- Monte Carlo pi: 4 * inside / total.
- Chi-square: sum (O-E)^2/E, df = k-1. Reject if bigger than the critical value.
- KS: K = max |Fe - F0|. Reject if bigger than the critical value.
- KS by hand: sort, compute i/n - x(i) and x(i) - (i-1)/n, K is the largest. Critical values depend on alpha and n.
- A generator is reproducible because it is deterministic: same seed, same sequence.

## Cards

Q: Why are computer random numbers called pseudo-random?
A: Because they come from a deterministic formula and are reproducible from the seed.

Q: Write the LCG formula.
A: X(n+1) = (a * X(n) + c) mod m.

Q: What does m represent in an LCG?
A: The modulus. It bounds the values (0 to m-1) and so the period.

Q: When is an LCG called multiplicative?
A: When c = 0.

Q: Name three properties of a good generator.
A: Uniformity, independence and a long period.

Q: What is the Monte Carlo estimate of pi?
A: 4 times the number of points inside the quarter circle divided by the total number of points.

Q: Chi-square statistic?
A: The sum of (Observed - Expected)^2 / Expected, with k - 1 degrees of freedom.

Q: When do we reject the hypothesis in a chi-square test?
A: When the statistic exceeds the critical value for the degrees of freedom.

Q: KS statistic?
A: K = max |Fe(x) - F0(x)|, the largest gap between the theoretical and empirical distribution functions.

Q: Which test is for continuous data, chi-square or KS?
A: KS (chi-square is for discrete or grouped data).

Q: LCG with X0=7, a=5, c=3, m=9. What is X1?
A: (5*7+3) mod 9 = 38 mod 9 = 2.

Q: In a KS test by hand, which two gaps do you compute at each sorted value?
A: i/n - x(i) and x(i) - (i-1)/n. K is the largest of all of them.

Q: What must you do to the sample before a KS test?
A: Sort it in increasing order.

Q: On what do the critical values of the KS test depend?
A: On the significance level alpha and the sample size n.

Q: Why is a pseudo-random generator reproducible?
A: Because it is deterministic: the same seed gives the same sequence.

Q: On what does the period of an LCG depend?
A: On a, c, m and the seed.

Q: LCG with X0 = 4, a = 3, c = 2, m = 11. What is the period?
A: 5. The sequence is 3, 0, 2, 8, 4, and X5 = 4 = X0.

## Quiz

### Which is true for a pseudo-random generator?
- [ ] It is truly unpredictable
- [x] It is deterministic and reproducible from a seed
- [ ] It never repeats
> Same seed, same sequence. It must repeat eventually.

### In an LCG with m = 9, what is the maximum possible period?
- [ ] 10
- [x] 9
- [ ] Infinite
> Only 9 different values (0 to 8) exist.

### A chi-square statistic of 12 with a critical value of 7.8 means...
- [ ] Accept the hypothesis
- [x] Reject the hypothesis
- [ ] The test is invalid
> The statistic exceeds the critical value.

### What does the KS test compare?
- [x] Empirical and theoretical distribution functions
- [ ] Two means
- [ ] Two seeds
> The largest vertical gap is the statistic.

### A KS test gives K = 0.15 with a critical value of 0.409. What do you decide?
- [x] Do not reject uniformity
- [ ] Reject uniformity
- [ ] The test needs more data
> 0.15 is smaller than the critical value.

### LCG with X0 = 7, a = 5, c = 3, m = 9. What is the third generated number?
- [ ] 4
- [x] 5
- [ ] 7
> X1 = 2, X2 = 4, X3 = 5. The seed is not counted.

### 120 numbers in 4 intervals. How many degrees of freedom has the chi-square test?
- [ ] 4
- [x] 3
- [ ] 119
> k - 1 = 3.

## Practice

1. Generate the first five numbers of the LCG with X0 = 3, a = 5, c = 1, m = 8. Is the generator full period?
   <details><summary>Solution</summary>

   X1 = (15 + 1) mod 8 = 0, X2 = (0 + 1) mod 8 = 1, X3 = 6 mod 8 = 6, X4 = 31 mod 8 = 7, X5 = 36 mod 8 = 4. The sequence 3, 0, 1, 6, 7, 4, 5, 2, 3 passes through all 8 values before coming back, so the period is 8 and it is full period.

   </details>

2. A die is rolled 60 times with counts 8, 12, 9, 11, 10, 10. Test fairness with alpha = 0.05 (critical value for 5 degrees of freedom is 11.07).
   <details><summary>Solution</summary>

   Expected count is 10 for each face. chi2 = (4 + 4 + 1 + 1 + 0 + 0)/10 = 1.0. Since 1.0 < 11.07 we accept that the die is fair.

   </details>

3. Generate the LCG with X0 = 1, a = 4, c = 1, m = 9 until it repeats. What is the period, and what is U for X1?
   <details><summary>Solution</summary>

   X1 = 5, X2 = 21 mod 9 = 3, X3 = 13 mod 9 = 4, X4 = 17 mod 9 = 8, X5 = 33 mod 9 = 6, X6 = 25 mod 9 = 7, X7 = 29 mod 9 = 2, X8 = 9 mod 9 = 0, X9 = 1.

   X9 = 1 = X0, so the period is 9, the maximum for m = 9. U1 = 5/9 = 0.556.

   </details>

4. 80 numbers in 4 equal intervals give 30, 14, 20, 16. Test uniformity at alpha = 0.05 (critical value 7.815).
   <details><summary>Solution</summary>

   E = 80/4 = 20. chi2 = (100 + 36 + 0 + 16)/20 = 152/20 = 7.6. Since 7.6 < 7.815, we accept uniformity, but only just.

   </details>
