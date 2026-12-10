---
id: random-numbers-monte-carlo
title: Random numbers, Monte Carlo and statistical tests
lang: en
minutes: 25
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

We must check that the numbers really look uniform and independent. Two classic tests:

**Chi-square test** (frequencies). Cut [0, 1) into k equal intervals. Compare observed counts `O` with expected counts `E`:

`chi2 = sum of (O - E)^2 / E`

The degrees of freedom are `k - 1`. If `chi2` is **larger than the critical value**, we reject the hypothesis. Otherwise we accept it.

**Kolmogorov-Smirnov (KS) test** (distribution function). Sort the sample. Compare the empirical distribution function `F0(x)` with the theoretical one `Fe(x)` and take the largest gap:

`K = max |Fe(x) - F0(x)|`

If `K` is **larger than the critical value** (found in a table from `alpha` and `n`), we reject. For n = 10 and alpha = 0.05 the critical value is about 0.409.

Use chi-square for **discrete** data or grouped data, and KS for **continuous** data. Both are used in generator tests and in validation.

**Example.** 120 numbers in 4 equal intervals: 35, 28, 32, 25. Expected: 30 each. `chi2 = (25 + 4 + 4 + 25)/30 = 1.93`. With 3 degrees of freedom and alpha = 0.05 the critical value is 7.815. Since 1.93 < 7.815, the uniform hypothesis is accepted.

## Learn (beginner)

### A recipe that looks like luck

Imagine a recipe: "take the last number, multiply by 5, add 3, keep the remainder after dividing by 9". Start with 7 and you get 2, 4, 5, 1, 8, 7. It looks random, but anyone with the recipe and the start number gets the same list. That is a pseudo-random generator.

### Why does it repeat?

The remainder after dividing by 9 can only be 0 to 8. There are just 9 possible values, so after at most 9 steps we must see a value again, and then the whole list repeats. That is why **m must be big**.

### Throwing darts for pi

Draw a square and a quarter circle inside it. Throw darts blindly. The fraction of darts inside the circle tells you the area of the circle, and from the area you get pi. A few darts give a rough answer, thousands give a good one. This idea, "estimate by throwing many random things", is Monte Carlo.

### Is my dice honest?

You roll a die 60 times. You expect about 10 of each face. If you see 10, 9, 11, 10, 12, 8, that looks fine. If you see 25 sixes, something is wrong. The chi-square number adds up how far each count is from 10. A table then tells you if the total is too big to be luck.

### Check yourself

Write the LCG formula.

<details><summary>Answer</summary>

X(n+1) = (a * X(n) + c) mod m.

</details>

### In one sentence

A generator is a deterministic formula that imitates randomness, and we check it with statistical tests before we trust it.

## Key points

- Pseudo-random: deterministic, reproducible from the seed.
- LCG: X(n+1) = (a X(n) + c) mod m. The modulus m limits the period.
- Good generator: uniform, independent, long period.
- Monte Carlo pi: 4 * inside / total.
- Chi-square: sum (O-E)^2/E, df = k-1. Reject if bigger than the critical value.
- KS: K = max |Fe - F0|. Reject if bigger than the critical value.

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

## Practice

1. Generate the first five numbers of the LCG with X0 = 3, a = 5, c = 1, m = 8. Is the generator full period?
   <details><summary>Solution</summary>

   X1 = (15 + 1) mod 8 = 0, X2 = (0 + 1) mod 8 = 1, X3 = 6 mod 8 = 6, X4 = 31 mod 8 = 7, X5 = 36 mod 8 = 4. The sequence 3, 0, 1, 6, 7, 4, 5, 2, 3 passes through all 8 values before coming back, so the period is 8 and it is full period.

   </details>

2. A die is rolled 60 times with counts 8, 12, 9, 11, 10, 10. Test fairness with alpha = 0.05 (critical value for 5 degrees of freedom is 11.07).
   <details><summary>Solution</summary>

   Expected count is 10 for each face. chi2 = (4 + 4 + 1 + 1 + 0 + 0)/10 = 1.0. Since 1.0 < 11.07 we accept that the die is fair.

   </details>
