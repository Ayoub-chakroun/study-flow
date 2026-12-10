---
id: random-variates
title: Generating random variates
lang: en
minutes: 20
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

## Learn (beginner)

### A ruler trick

Draw the S-shaped CDF curve. The vertical axis is from 0 to 1. Pick a random height U on that vertical axis, go right until you hit the curve, then go down and read the value on the horizontal axis. That value is your random number. 

Steep parts of the curve, where many values live, get picked more often. That is exactly what we want.

### A bag of coloured balls

Suppose 10% of balls are red, 30% green, 60% blue. Line them up on a ruler from 0 to 1: red 0 to 0.1, green 0.1 to 0.4, blue 0.4 to 1. Throw a random U. If U = 0.25, it falls in green. The empirical table method is the same idea, with intervals of times instead of colours.

### Geometric law as a game

You flip a biased coin with 20% chance of success and count how many flips until the first success. Most of the time you wait a few flips, sometimes many. The formula with `ln` is a shortcut to get this count from a single U without flipping.

### Check yourself

Is the inverse transform method exact or approximate?

<details><summary>Answer</summary>

Exact. It produces the target law without bias.

</details>

### In one sentence

Inverse transform means: draw U, invert the cumulative function, and read the value.

## Key points

- Inverse transform: X = F^-1(U). It is exact.
- Exponential: X = -ln(U)/lambda.
- Geometric: X = ceil(ln(U)/ln(1-p)). Mean 1/p.
- Empirical table: relative frequency, cumulative c, slope alpha, then X = a(i-1) + (U - c(i-1))/alpha.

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

## Practice

1. Generate an exponential variate with lambda = 0.5 from U = 0.3.
   <details><summary>Solution</summary>

   X = -ln(0.3)/0.5 = 1.204/0.5 = 2.41.

   </details>

2. Using the taxi table, find X for U = 0.2.
   <details><summary>Solution</summary>

   U = 0.2 lies in the interval 3 - 6, since c goes from 0.067 to 0.267. The slope is 0.2/3 = 0.0667. X = 3 + (0.2 - 0.067)/0.0667 = 3 + 2.0 = 5.0.

   </details>
