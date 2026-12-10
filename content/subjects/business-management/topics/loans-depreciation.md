---
id: loans-depreciation
title: Loans with constant annuity and depreciation
lang: en
minutes: 25
tags: [loan, annuity, depreciation, amortissement]
prereqs: [purchasing]
---

## Learn

### Loan repaid by constant annuity

A bank lends **V0**. We repay it with **n equal annual payments** (annuities) at rate **i**.

**Constant annuity:**

`a = V0 * i / (1 - (1 + i)^(-n))`

Each year the annuity is split in two parts:

- **Interest** `I = CRDP * i`, where CRDP is the capital remaining due at the **beginning** of the period.
- **Amortisation** `A = a - I` (the part of the debt really repaid).
- **CRFP** (capital remaining due at the **end**) = CRDP - A.

The amortisations grow each year by a factor `(1 + i)`: `A(k+1) = A(k) * (1 + i)`. The first one is `A1 = a - V0 * i`, and in general `A(k) = A1 * (1 + i)^(k-1)`.

**Example:** V0 = 50 000 D, 5 annuities, 10 %.

`a = 50 000 * 0.1 / (1 - 1.1^-5) = 13 189.874`

| Year | CRDP | Interest | Amortisation | Annuity | CRFP |
| --- | --- | --- | --- | --- | --- |
| 1 | 50 000 | 5 000 | 8 189.874 | 13 189.874 | 41 810.126 |
| 2 | 41 810.126 | 4 181.013 | 9 008.861 | 13 189.874 | 32 801.265 |
| 3 | 32 801.265 | 3 280.126 | 9 909.748 | 13 189.874 | 22 891.517 |
| 4 | 22 891.517 | 2 289.152 | 10 900.722 | 13 189.874 | 11 990.795 |
| 5 | 11 990.795 | 1 199.079 | 11 990.795 | 13 189.874 | 0 |

Total interest = 5 * 13 189.874 - 50 000 = **15 949.37 D**. At the end, the last CRFP is always 0, which is a good check.

<visual name="loan-table"></visual>

### Straight-line depreciation (amortissement lineaire)

Equipment loses value over its useful life. The **annual depreciation** with the straight-line method is:

`A = V0 * rate`, with `rate = 100 / life` (5 years gives 20 %).

The first year is counted **in months** from the purchase date: `A = V0 * rate * months / 12`. The last year takes the rest, so that the total never exceeds the original value.

The **net book value** (VCN) = original value - cumulated depreciation.

**Example:** a truck bought on 1/10/2024, net HT value 72 000 D (see the purchasing lesson), 5 years, 20 %.

- 2024 (3 months): 72 000 * 20 % * 3/12 = **3 600**.
- 2025 to 2028: 72 000 * 20 % = **14 400** each year.
- 2029 (the last 9 months): 72 000 - 3 600 - 4 * 14 400 = **10 800**.

| Year | Depreciation | Cumulated | VCN |
| --- | --- | --- | --- |
| 2024 | 3 600 | 3 600 | 68 400 |
| 2025 | 14 400 | 18 000 | 54 000 |
| 2026 | 14 400 | 32 400 | 39 600 |
| 2027 | 14 400 | 46 800 | 25 200 |
| 2028 | 14 400 | 61 200 | 10 800 |
| 2029 | 10 800 | 72 000 | 0 |

The depreciation base is the **HT value**, because the company recovers the VAT. A second class example: V0 = 50 000 HT bought on 1/10/2024. Then 2024 gives 2 500, each full year gives 10 000, and 2029 gives 7 500.

## Learn (beginner)

### Paying back a friend

You borrow 50 000 from a friend, who wants 10 percent a year. Each year you pay the same amount. At first most of it is interest, the friend's reward. Only a small part reduces your debt.

Later the debt is smaller, so interest is smaller and more of your payment reduces the debt. That is why the amortisation column grows.

### The tired truck

A new truck loses value every year, like a phone that gets old. Straight-line depreciation says: it loses the same amount every year. After five years its book value is zero. In the first year the truck is only owned for 3 months, so it loses only a quarter of a year's value.

### Check yourself

How do we compute interest in a loan table?

<details><summary>Answer</summary>

Interest = capital remaining due at the beginning (CRDP) times the rate.

</details>

### In one sentence

Annuity is the same each year, interest shrinks and amortisation grows, and straight-line depreciation removes the same slice of value each year.

## Key points

- a = V0 * i / (1 - (1+i)^-n).
- Interest = CRDP * i. Amortisation = a - interest. CRFP = CRDP - amortisation.
- A(k+1) = A(k) * (1 + i). Last CRFP = 0.
- Straight line: V0 * rate, first year in months, last year completes.
- VCN = V0 - cumulated depreciation.

## Cards

Q: Constant annuity formula?
A: a = V0 * i / (1 - (1+i)^(-n)).

Q: How do we compute interest in a loan table?
A: Interest = capital remaining due at the beginning (CRDP) times the rate.

Q: Relation between annuity, interest and amortisation?
A: Annuity = interest + amortisation.

Q: How does the amortisation evolve from one year to the next?
A: It is multiplied by (1 + i).

Q: What should the last CRFP be?
A: Zero.

Q: Straight-line depreciation rate for 5 years?
A: 20 % (100 / 5).

Q: Depreciation of the first year if bought on 1 October?
A: V0 * rate * 3/12 (three months).

Q: VCN means what?
A: Net book value = original value minus cumulated depreciation.

## Quiz

### Loan 50 000 D, 10 %, 5 years. First year interest?
- [ ] 8 189.87
- [x] 5 000
- [ ] 13 189.87
> 50 000 * 10 % = 5 000.

### Truck bought on 1 October with an annual depreciation of 14 400. First year?
- [ ] 14 400
- [x] 3 600
- [ ] 7 200
> 14 400 * 3/12 = 3 600.

## Practice

1. Loan 50 000 D at 10 % over 5 annuities. Find A3 and the sum of interest.
   <details><summary>Solution</summary>

   A1 = 13 189.874 - 5 000 = 8 189.874. A3 = A1 * 1.1^2 = 8 189.874 * 1.21 = 9 909.748. Sum of interest = 5 * 13 189.874 - 50 000 = 15 949.37.

   </details>
