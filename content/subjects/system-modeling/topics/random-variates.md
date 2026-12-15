---
id: random-variates
title: Generating random variates
lang: en
minutes: 35
tags: [simulation, inverse-transform, empirical, geometric]
prereqs: [random-numbers-monte-carlo]
---

## Learn

### From uniform to any distribution

Generators give numbers `U` uniform on [0, 1). But a simulation needs service times that are exponential, or counts that are geometric. We must **transform** U into the law we want. The result is called a **random variate**.

### The inverse transform method

Let `F(x)` be the cumulative distribution function (CDF) of the law we want. It is increasing from 0 to 1. The method is:

1. Draw `U` uniform.
2. Solve `F(X) = U` for `X`, that is `X = F^-1(U)`.

The result `X` follows exactly the law F, with no bias. That is why this method is called **exact**.

### Example: exponential law

For rate `lambda`, `F(x) = 1 - e^(-lambda x)`. Solving gives `X = -ln(1 - U)/lambda`. Since `1 - U` is also uniform, we can write `X = -ln(U)/lambda`.

### Example: geometric law

The geometric law counts the number of trials up to the first success, with probability `p`. Its mean is `1/p`. The inverse transform gives:

`X = ceil( ln(U) / ln(1 - p) )`

With p = 0.2, `ln(0.8) = -0.2231`. For U = 0.35, `ln(0.35) = -1.0498`, so `X = ceil(4.70) = 5`.

| U | ln(U) | ln(U)/ln(0.8) | X |
| --- | --- | --- | --- |
| 0.35 | -1.0498 | 4.70 | 5 |
| 0.52 | -0.6539 | 2.93 | 3 |
| 0.08 | -2.5257 | 11.32 | 12 |
| 0.90 | -0.1054 | 0.47 | 1 |
| 0.65 | -0.4308 | 1.93 | 2 |
| 0.75 | -0.2877 | 1.29 | 2 |

The sample mean is (5 + 3 + 12 + 1 + 2 + 2)/6 = 4.17, close to the theory 1/p = 5. With only six values, a gap is normal.

### Empirical distributions (tables of data)

Sometimes we have no formula, only measured data. We build an **empirical distribution** from a table of intervals. Example: the waiting time of taxis.

| Interval | Frequency | Relative | Cumulative c |
| --- | --- | --- | --- |
| 0 - 3 | 10 | 0.067 | 0.067 |
| 3 - 6 | 30 | 0.200 | 0.267 |
| 6 - 9 | 40 | 0.267 | 0.533 |
| 9 - 12 | 50 | 0.333 | 0.867 |
| 12 - 15 | 20 | 0.133 | 1.000 |

Here n = 150. The cumulative column is our CDF, drawn as straight lines between the interval borders. In each interval the slope is:

`alpha_i = (c_i - c_(i-1)) / (a_i - a_(i-1))`

where `a` are the interval borders. To generate a value, draw `U`, find the interval where `c_(i-1) < U <= c_i`, and compute:

`X = a_(i-1) + (U - c_(i-1)) / alpha_i`

For U = 0.8 we are in the interval 9 - 12 (c from 0.533 to 0.867). The slope is `0.333/3 = 0.1111`, so `X = 9 + (0.8 - 0.533)/0.1111 = 11.4`.

The slope is just the relative frequency divided by the width of the interval. In the taxi table every interval is 3 wide, so 0.333/3 = 0.1111.

<details><summary>Check yourself: geometric with p = 0.25 and U = 0.15. What is X?</summary>

ln(0.75) = -0.2877 and ln(0.15) = -1.8971. The ratio is 6.595, and ceil gives X = 7. Round up even when the decimal part is small.

</details>

### Worked example: the taxi table of the 2025 exam

**Task.** The waiting times of 150 taxi clients are grouped: 0-3 (10), 3-6 (30), 6-9 (40), 9-12 (50), 12-15 (20). Compute the relative and cumulative frequencies and the slopes. Draw the histogram. Then generate the time for u = 0.8.

**Step 1: relative frequencies.** Divide each count by n = 150. For 0-3: 10/150 = 0.0667.

**Step 2: cumulative frequencies.** Add the relative frequencies from the top: 0.0667, then 0.0667 + 0.2 = 0.2667, and so on. The last one must be 1.

**Step 3: slopes.** Divide each relative frequency by the width, 3.

| Interval | Count | Relative | Cumulative c | Slope alpha |
| --- | --- | --- | --- | --- |
| 0 - 3 | 10 | 0.0667 | 0.0667 | 0.0222 |
| 3 - 6 | 30 | 0.2000 | 0.2667 | 0.0667 |
| 6 - 9 | 40 | 0.2667 | 0.5333 | 0.0889 |
| 9 - 12 | 50 | 0.3333 | 0.8667 | 0.1111 |
| 12 - 15 | 20 | 0.1333 | 1.0000 | 0.0444 |

**Step 4: the histogram.** One bar per interval, with a height proportional to the count.

```mermaid
xychart-beta
  title "Taxi waiting times (150 clients)"
  x-axis ["0-3", "3-6", "6-9", "9-12", "12-15"]
  y-axis "Clients" 0 --> 60
  bar [10, 30, 40, 50, 20]
```
<p class="caption">The tallest bar, 9-12, is the interval where u falls most often.</p>

**Step 5: find the interval of u = 0.8.** We need c(i-1) < 0.8 <= c(i). Since 0.5333 < 0.8 <= 0.8667, it is 9-12.

**Step 6: compute.** X = 9 + (0.8 - 0.5333)/0.1111 = 9 + 2.4 = 11.4 minutes.

**Check the result.** 11.4 lies inside 9-12, as it must. And 0.8 is about 80% of the way from 0.5333 to 0.8667, so X sits about 80% of the way through the interval: 9 + 0.8 × 3 = 11.4.

### Common mistakes

- **Rounding a geometric value down.** The formula uses ceil: 4.70 gives 5, and 0.47 gives 1.
- **Forgetting that ln(1 - p) is negative.** Both logs are negative, so the ratio is positive. Keep the signs.
- **Taking the slope as the count divided by the width.** Use the relative frequency, not the raw count.
- **Starting from the wrong border.** X = a(i-1) + ..., the lower border of the interval where u falls.
- **Expecting the sample mean to equal 1/p.** With six values, 4.17 against 5 is normal. The gap shrinks with more values.

### In one sentence

To generate any law, draw U and invert the cumulative function: by a formula, or by straight lines between the borders of a data table.

## Learn (beginner)

### What you will be able to do

- Generate an exponential value from U with a formula.
- Generate geometric values from a list of U and compare their mean with 1/p.
- Fill an empirical table: relative frequency, cumulative frequency and slope.
- Generate a value from an empirical table for a given u.

### Step 1: why transform U

A generator gives numbers U between 0 and 1, all equally likely. A simulation needs other shapes: a service time, or a number of tries. We **transform** U into the shape we need. The result is a **random variate**.

<details><summary>Try it: can a service time of 12 minutes come straight from U?</summary>

No. U is always between 0 and 1. We must transform it to reach values like 12.

</details>

### Step 2: the ruler trick (inverse transform)

The **cumulative function** F(x) is the chance of getting a value up to x. It climbs from 0 to 1. Pick a random height U, go right until you hit the curve, then read the value below. That value is X = F^-1(U).

Values where the curve is steep get picked more often, which is what we want. The method is **exact**: X follows the law without bias.

<details><summary>Try it: is the inverse transform exact or approximate?</summary>

Exact. It gives exactly the target law, with no bias.

</details>

### Step 3: the exponential law

For a rate lambda, the formula is X = -ln(U)/lambda. Example: lambda = 0.5 and U = 0.3. ln(0.3) = -1.204, so X = 1.204/0.5 = 2.41.

The minus sign cancels the minus of ln, because ln of a number below 1 is negative.

<details><summary>Try it: lambda = 2, U = 0.45. What is X?</summary>

ln(0.45) = -0.799, so X = 0.799/2 = 0.40.

</details>

### Step 4: the geometric law

A **geometric** variable counts the tries until the first success, like flipping a coin until heads. With success chance p, the mean is 1/p.

The formula is X = ceil(ln(U)/ln(1 - p)). **ceil** means "round up to the next whole number": ceil(4.70) = 5 and ceil(0.47) = 1.

| U | ln(U) | ln(U)/ln(0.8) | X |
| --- | --- | --- | --- |
| 0.35 | -1.0498 | 4.70 | 5 |
| 0.90 | -0.1054 | 0.47 | 1 |

<details><summary>Try it: p = 0.25, U = 0.92. What is X?</summary>

ln(0.92)/ln(0.75) = -0.0834/-0.2877 = 0.29, and ceil gives 1. A U close to 1 gives a success at the first try.

</details>

### Step 5: the empirical table

Sometimes we have no formula, only data grouped in intervals. We build three columns:

- **relative frequency** = count / total;
- **cumulative frequency c** = the running sum of relative frequencies;
- **slope alpha** = relative frequency / width of the interval.

The cumulative column climbs to 1. It plays the role of F, drawn as straight lines between borders.

<details><summary>Try it: 50 values, an interval 2-4 wide holds 20 of them. What are its relative frequency and slope?</summary>

Relative frequency 20/50 = 0.4. Slope 0.4/2 = 0.2.

</details>

### Step 6: reading a value from the table

Draw u. Find the interval where c(i-1) < u <= c(i). Then X = a(i-1) + (u - c(i-1))/alpha_i, where a(i-1) is the lower border.

Think of a bag of balls lined up on a ruler from 0 to 1. Each interval owns a piece of the ruler as long as its relative frequency. U falls on one piece, and we read where inside it.

<details><summary>Try it: in the taxi table, u = 0.2. Which interval?</summary>

3-6, because 0.0667 < 0.2 <= 0.2667. Then X = 3 + (0.2 - 0.0667)/0.0667 = 5.0.

</details>

### Exam recipe: geometric values

1. Compute ln(1 - p) once.
2. For each U, compute ln(U).
3. Divide: ln(U)/ln(1 - p). The result is positive.
4. Round up with ceil.
5. Compute the sample mean and compare it with 1/p. Say a small gap is normal with few values.

### Exam recipe: empirical table

1. Total n = sum of the counts.
2. Relative frequency = count / n.
3. Cumulative c = running sum. Check the last one is 1.
4. Slope = relative frequency / width.
5. For u, find the interval with c(i-1) < u <= c(i).
6. X = lower border + (u - c(i-1))/slope. Check X lies in the interval.

### Exam-style exercise, solved slowly

**Statement.** (1) Generate five geometric values with p = 0.25 from U = 0.60, 0.15, 0.92, 0.40, 0.05. Compare the mean with 1/p. (2) Repair times of 50 jobs: 0-2 (8), 2-4 (20), 4-6 (12), 6-8 (10). Build the table and generate X for u = 0.5 and u = 0.9.

**Decision 1: ln(1 - p).** ln(0.75) = -0.2877.

**Decision 2: the five values.**

| U | ln(U) | ratio | X |
| --- | --- | --- | --- |
| 0.60 | -0.5108 | 1.776 | 2 |
| 0.15 | -1.8971 | 6.595 | 7 |
| 0.92 | -0.0834 | 0.290 | 1 |
| 0.40 | -0.9163 | 3.185 | 4 |
| 0.05 | -2.9957 | 10.413 | 11 |

**Decision 3: the mean.** (2 + 7 + 1 + 4 + 11)/5 = 25/5 = 5. The theory gives 1/0.25 = 4. With five values, this gap is normal.

**Decision 4: the table.** n = 50, and every interval is 2 wide.

| Interval | Count | Relative | Cumulative c | Slope |
| --- | --- | --- | --- | --- |
| 0 - 2 | 8 | 0.16 | 0.16 | 0.08 |
| 2 - 4 | 20 | 0.40 | 0.56 | 0.20 |
| 4 - 6 | 12 | 0.24 | 0.80 | 0.12 |
| 6 - 8 | 10 | 0.20 | 1.00 | 0.10 |

**Decision 5: u = 0.5.** 0.16 < 0.5 <= 0.56, so the interval is 2-4. X = 2 + (0.5 - 0.16)/0.20 = 2 + 1.7 = 3.7.

**Decision 6: u = 0.9.** 0.80 < 0.9 <= 1.00, so the interval is 6-8. X = 6 + (0.9 - 0.80)/0.10 = 6 + 1.0 = 7.0.

### Remember this

- Inverse transform: X = F^-1(U). It is exact.
- Exponential: X = -ln(U)/lambda.
- Geometric: X = ceil(ln(U)/ln(1 - p)), mean 1/p. Always round up.
- Empirical: relative = count/n, c = running sum, slope = relative/width.
- X = lower border + (u - c(i-1))/slope, in the interval where c(i-1) < u <= c(i).

## Key points

- Inverse transform: X = F^-1(U). It is exact.
- Exponential: X = -ln(U)/lambda.
- Geometric: X = ceil(ln(U)/ln(1-p)). Mean 1/p.
- Empirical table: relative frequency, cumulative c, slope alpha, then X = a(i-1) + (U - c(i-1))/alpha.
- Slope of an empirical interval = relative frequency / width. The cumulative column must end at 1.
- A small gap between the sample mean and 1/p is normal with few values.

## Cards

Q: What is the inverse transform method?
A: Draw U uniform, then solve F(X) = U, giving X = F^-1(U).

Q: Is the inverse transform method exact or approximate?
A: Exact. It produces the target law without bias.

Q: Formula for an exponential variate?
A: X = -ln(U)/lambda (or -ln(1-U)/lambda).

Q: Formula for a geometric variate with success probability p?
A: X = ceil(ln(U)/ln(1-p)).

Q: Mean of a geometric law?
A: 1/p.

Q: How do we get the cumulative frequency column of an empirical table?
A: Add the relative frequencies from the first interval up to the current one.

Q: Slope alpha_i of an interval in an empirical distribution?
A: (c_i - c_(i-1)) / (a_i - a_(i-1)).

Q: Generate X in the empirical interval where c(i-1) < U <= c(i).
A: X = a(i-1) + (U - c(i-1)) / alpha_i.

Q: What does ceil do in the geometric formula?
A: It rounds up to the next whole number: ceil(4.70) = 5 and ceil(0.47) = 1.

Q: Quick way to get the slope of an empirical interval?
A: Divide its relative frequency by its width.

Q: Taxi table: 0-3 (10), 3-6 (30), 6-9 (40), 9-12 (50), 12-15 (20). Which interval does u = 0.8 fall in?
A: 9-12, because 0.5333 < 0.8 <= 0.8667. Then X = 9 + (0.8 - 0.5333)/0.1111 = 11.4.

Q: Six geometric values with p = 0.2 have a mean of 4.17. Is that a problem?
A: No. The theory gives 1/p = 5, and a gap is normal with so few values.

## Quiz

### Inverse transform needs which input?
- [x] A uniform number U on [0, 1)
- [ ] A normal number
- [ ] The mean only
> U is mapped through the inverse of the CDF.

### Geometric with p = 0.2, U = 0.08. What is X?
- [ ] 5
- [ ] 2
- [x] 12
> ln(0.08)/ln(0.8) = 11.32, and ceil gives 12.

### The expected mean of the geometric law with p = 0.2 is...
- [ ] 0.2
- [x] 5
- [ ] 20
> The mean is 1/p.

### In the taxi table, what is the slope of the interval 9-12 (relative frequency 0.3333, width 3)?
- [ ] 0.3333
- [x] 0.1111
- [ ] 1.0
> Slope = relative frequency / width = 0.3333/3.

### Geometric with p = 0.25 and U = 0.15. The ratio ln(U)/ln(0.75) is 6.595. What is X?
- [ ] 6
- [x] 7
- [ ] 6.6
> ceil always rounds up.

## Practice

1. Generate an exponential variate with lambda = 0.5 from U = 0.3.
   <details><summary>Solution</summary>

   X = -ln(0.3)/0.5 = 1.204/0.5 = 2.41.

   </details>

2. Using the taxi table, find X for U = 0.2.
   <details><summary>Solution</summary>

   U = 0.2 lies in the interval 3 - 6, since c goes from 0.067 to 0.267. The slope is 0.2/3 = 0.0667. X = 3 + (0.2 - 0.067)/0.0667 = 3 + 2.0 = 5.0.

   </details>

3. Repair times of 50 jobs: 0-2 (8), 2-4 (20), 4-6 (12), 6-8 (10). Build the table and generate X for u = 0.15.
   <details><summary>Solution</summary>

   Relative: 0.16, 0.40, 0.24, 0.20. Cumulative: 0.16, 0.56, 0.80, 1.00. Slopes: 0.08, 0.20, 0.12, 0.10.

   u = 0.15 is at most 0.16, so it falls in 0-2. X = 0 + 0.15/0.08 = 1.875.

   </details>
