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

<details><summary>Check yourself: a machine worth 20 000 D HT is bought on 1 July and depreciated over 5 years. First-year depreciation?</summary>

2 000 D. The rate is 20 %, and the machine is owned for 6 months: 20 000 * 20 % * 6/12.

</details>

### Worked example: a full loan table

**Task** (exam style): on 1/1/2025 a company borrows 40 000 D at 8 % a year, repaid by 4 constant annuities. Compute the annuity, the full table and the sum of interest.

**Step 1: the annuity.** 1.08^-4 = 0.735030, so the bracket is 1 - 0.735030 = 0.264970. a = 40 000 * 0.08 / 0.264970 = 3 200 / 0.264970 = **12 076.832 D**.

**Step 2: year 1.** Interest = 40 000 * 8 % = 3 200. Amortisation = 12 076.832 - 3 200 = 8 876.832. CRFP = 40 000 - 8 876.832 = 31 123.168.

**Step 3: the next years.** Each CRFP becomes the next CRDP.

| Year | CRDP | Interest | Amortisation | Annuity | CRFP |
| --- | --- | --- | --- | --- | --- |
| 1 | 40 000 | 3 200 | 8 876.832 | 12 076.832 | 31 123.168 |
| 2 | 31 123.168 | 2 489.853 | 9 586.979 | 12 076.832 | 21 536.189 |
| 3 | 21 536.189 | 1 722.895 | 10 353.937 | 12 076.832 | 11 182.252 |
| 4 | 11 182.252 | 894.580 | 11 182.252 | 12 076.832 | 0 |

**Step 4: sum of interest.** 4 * 12 076.832 - 40 000 = **8 307.328 D**. The interest column gives the same: 3 200 + 2 489.853 + 1 722.895 + 894.580.

**Check the result:** the last CRFP is 0, and A3 = A1 * 1.08^2 = 8 876.832 * 1.1664 = 10 353.937.

### Worked example: only years 1, 3 and 5, then an invoice to depreciate

**Task** (exam style): on 2/1/2025 a company borrows 80 000 D at 9 % a year, repaid by 5 constant annuities. Compute the annuity and fill only years 1, 3 and 5 of the table. Then, on 1/7/2025, it buys a machine with a net to pay of 57 121 D (stamp 1 D, VAT 19 %, remise 4 %), depreciated over 4 years. Give its depreciation table.

**Step 1: the annuity.** 1.09^-5 = 0.649931, so the bracket is 0.350069. a = 80 000 * 0.09 / 0.350069 = 7 200 / 0.350069 = **20 567.397 D**.

**Step 2: year 1.** Interest = 80 000 * 9 % = 7 200. A1 = 20 567.397 - 7 200 = 13 367.397. CRFP = 66 632.603.

**Step 3: jump to year 3.** A3 = A1 * 1.09^2 = 13 367.397 * 1.1881 = 15 881.804. Interest = a - A3 = 4 685.593. CRDP = interest / i = 4 685.593 / 0.09 = 52 062.14. Dividing by 0.09 magnifies the rounding, so the full table shows 52 062.141. CRFP = 52 062.141 - 15 881.804 = 36 180.337.

**Step 4: jump to year 5.** A5 = A1 * 1.09^4 = 18 869.171. Interest = 20 567.397 - 18 869.171 = 1 698.226, so CRDP = 18 869.171 and CRFP = 0. The full table gives 1 698.225 for this interest: one millime of rounding.

| Year | CRDP | Interest | Amortisation | Annuity | CRFP |
| --- | --- | --- | --- | --- | --- |
| 1 | 80 000 | 7 200 | 13 367.397 | 20 567.397 | 66 632.603 |
| 3 | 52 062.141 | 4 685.593 | 15 881.804 | 20 567.397 | 36 180.337 |
| 5 | 18 869.171 | 1 698.225 | 18 869.171 | 20 567.397 | 0 |

Sum of interest = 5 * 20 567.397 - 80 000 = **22 836.985 D** (the interest column adds up to 22 836.983, rounding again).

**Step 5: the machine's base.** Remove the stamp: 57 120. Remove VAT: 57 120 / 1.19 = **48 000**, the net HT. That is the base. The gross was 48 000 / 0.96 = 50 000, but the base is the net after the remise.

**Step 6: its depreciation.** Rate = 100 / 4 = 25 %, so a full year gives 12 000. 2025 runs 6 months (July to December): 6 000. Then 2026, 2027 and 2028 give 12 000 each. 2029 takes the rest, the first 6 months: 48 000 - 6 000 - 36 000 = 6 000.

| Year | Depreciation | Cumulated | VCN |
| --- | --- | --- | --- |
| 2025 | 6 000 | 6 000 | 42 000 |
| 2026 | 12 000 | 18 000 | 30 000 |
| 2027 | 12 000 | 30 000 | 18 000 |
| 2028 | 12 000 | 42 000 | 6 000 |
| 2029 | 6 000 | 48 000 | 0 |

**Check the result:** year 5's CRFP is 0, and the last VCN is 0.

### Common mistakes

- **Computing the interest on the original loan every year.** Interest uses the CRDP of that year, which falls each year.
- **Swapping interest and amortisation.** Interest = CRDP * i. Amortisation = annuity - interest.
- **Forgetting the minus sign in the power.** The formula uses (1 + i)^(-n): 1.1^-5 = 0.620921, so the bracket is 0.379079.
- **Accepting a last CRFP that is not zero.** The last CRFP must be 0. If it is not, a step went wrong.
- **Counting a full year of depreciation in the purchase year.** Count the months from the purchase date to 31 December.
- **Depreciating the TTC value.** The base is the HT value, because the company recovers the VAT.
- **Letting the cumulated depreciation pass the original value.** The last year only takes what is left.
- **Mixing the two meanings of "amortissement".** For a loan, it is the part of the debt repaid. For equipment, it is the loss of value (depreciation).
- **Rounding the annuity too early.** Keep three decimals in a. With fewer, the last CRFP drifts away from 0.
- **Taking the gross price as the base.** When the invoice has a remise, the base is the net HT after the remise, not the gross.

### In one sentence

Each constant annuity is interest on the remaining debt plus an amortisation that grows by (1 + i). Straight-line depreciation removes the same slice of the HT value each year.

## Learn (beginner)

### What you will be able to do

- Compute a constant annuity with a calculator.
- Fill a loan table, all of it or only the years the exam asks for.
- Compute the sum of the interest.
- Compute straight-line depreciation, including the first and last years in months.
- Fill a depreciation table with the cumulated depreciation and the net book value.

### Step 1: the words of a loan

A company borrows money from a bank. The amount borrowed is **V0**. The yearly **rate** is **i**, written as a decimal: 10 % is 0.1. The loan is repaid in **n** years.

Each year the company pays the same amount, the **constant annuity** **a**. Think of paying back a friend 10 000 D in two equal yearly payments, with a 10 % reward each year on what you still owe.

<details><summary>Try it: a loan of 50 000 D at 10 % over 5 years. Give V0, i and n.</summary>

V0 = 50 000, i = 0.1 and n = 5. The rate is written as a decimal in the formula.

</details>

### Step 2: compute the annuity

`a = V0 * i / (1 - (1 + i)^(-n))`

Take V0 = 10 000, i = 0.1 and n = 2. Work on the calculator in this order:

1. (1 + i)^(-n) = 1.1^-2 = 0.826446. The minus sign makes it smaller than 1.
2. The bracket: 1 - 0.826446 = 0.173554.
3. The top: V0 * i = 10 000 * 0.1 = 1 000.
4. a = 1 000 / 0.173554 = **5 761.905 D**.

So the company pays 5 761.905 D each year, twice. That is 11 523.810 D in total for 10 000 D borrowed.

<details><summary>Try it: what is 1.1^-5, and the bracket, for 5 years at 10 %?</summary>

1.1^-5 = 0.620921, so the bracket is 1 - 0.620921 = 0.379079. Then a = 50 000 * 0.1 / 0.379079 = 13 189.874 for a loan of 50 000.

</details>

### Step 3: split the first annuity

Each annuity has two parts:

- **Interest** = CRDP * i. The **CRDP** is the capital remaining due at the beginning of the year. It is the price of borrowing.
- **Amortisation** = annuity - interest. This is the part that really reduces the debt.
- **CRFP** (capital remaining due at the end) = CRDP - amortisation.

Year 1 of our small loan:

- CRDP = 10 000 (nothing is repaid yet).
- Interest = 10 000 * 0.1 = **1 000**.
- Amortisation = 5 761.905 - 1 000 = **4 761.905**.
- CRFP = 10 000 - 4 761.905 = **5 238.095**.

<details><summary>Try it: why is the interest of year 1 computed on 10 000?</summary>

Because at the beginning of year 1 the whole 10 000 is still owed. The CRDP of year 1 is always V0.

</details>

### Step 4: the next year, and the zero check

The CRFP of one year becomes the CRDP of the next. Year 2:

- CRDP = 5 238.095.
- Interest = 5 238.095 * 0.1 = **523.810**.
- Amortisation = 5 761.905 - 523.810 = **5 238.095**.
- CRFP = 5 238.095 - 5 238.095 = **0**.

| Year | CRDP | Interest | Amortisation | Annuity | CRFP |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 000 | 1 000 | 4 761.905 | 5 761.905 | 5 238.095 |
| 2 | 5 238.095 | 523.810 | 5 238.095 | 5 761.905 | 0 |

The last CRFP is 0: the debt is fully repaid. That is your check. **Sum of interest** = n * a - V0 = 2 * 5 761.905 - 10 000 = **1 523.810**, which is also 1 000 + 523.810.

<details><summary>Try it: why does the interest fall from year 1 to year 2?</summary>

The debt is smaller. Interest is always the rate times what is still owed at the beginning of the year.

</details>

### Step 5: the shortcut for one year

The amortisations grow by (1 + i) each year:

`A(k) = A1 * (1 + i)^(k-1)`, with `A1 = a - V0 * i`

Check on our loan: A2 = 4 761.905 * 1.1 = 5 238.095. That is the value we found. The exam often asks for years 1, 3 and 5 only. With this shortcut you can fill year 3 without years 2 and 4.

Once you know A(k), find that year's interest as annuity - A(k). Find its CRDP as interest / i, and its CRFP as CRDP - A(k).

<details><summary>Try it: loan 50 000 D, 10 %, a = 13 189.874. Find A3.</summary>

9 909.748. A1 = 13 189.874 - 5 000 = 8 189.874, and A3 = 8 189.874 * 1.1^2 = 8 189.874 * 1.21.

</details>

<visual name="loan-table"></visual>

### Step 6: what depreciation is

Equipment loses value as it is used, like a phone that gets old. **Depreciation** (amortissement of an asset) records that loss each year.

**Straight-line** depreciation removes the same amount every full year:

- `rate = 100 / life in years`. A life of 5 years gives 20 %, 4 years gives 25 %.
- `annual depreciation = V0 * rate`, where V0 is the **HT value**. The company gets the VAT back, so VAT is not part of the cost.

The **net book value** (VCN) is what the equipment is still worth on paper: VCN = V0 - cumulated depreciation.

<details><summary>Try it: equipment of 72 000 D HT over 5 years. Annual depreciation?</summary>

14 400 D. The rate is 100 / 5 = 20 %, and 72 000 * 20 % = 14 400.

</details>

### Step 7: first and last years in months

The year of purchase only counts the **months owned**, from the purchase date to 31 December.

`first year = V0 * rate * months / 12`

The **last year** takes what is left, so that the total equals V0 exactly.

Example: a truck of 72 000 D HT bought on 1/10/2024, over 5 years. From 1 October to 31 December is 3 months. First year = 72 000 * 20 % * 3/12 = **3 600**.

Then 2025 to 2028 give 14 400 each. The last year, 2029, takes 72 000 - 3 600 - 4 * 14 400 = **10 800**, which is the 9 missing months.

<details><summary>Try it: equipment bought on 1 April. How many months in the first year?</summary>

9 months: April to December. Count the purchase month itself.

</details>

### Step 8: the depreciation table

Fill one line per year, left to right:

1. **Depreciation** of the year (in months for the first and the last).
2. **Cumulated** = previous cumulated + this year's depreciation.
3. **VCN** = V0 - cumulated.

The last VCN is 0. That is your check, just like the last CRFP of a loan.

<details><summary>Try it: V0 = 72 000, cumulated after 2025 is 18 000. VCN at the end of 2025?</summary>

54 000. 72 000 - 18 000.

</details>

### Exam recipe: "compute the constant annuity"

1. Write V0, i (as a decimal) and n.
2. Compute (1 + i)^(-n), then 1 minus it.
3. Divide V0 * i by that bracket. Keep 3 decimals.

### Exam recipe: "complete the loan table"

1. Year 1: CRDP = V0. Interest = CRDP * i. Amortisation = a - interest. CRFP = CRDP - amortisation.
2. Each next year starts with CRDP = the previous CRFP.
3. For a single year k: A(k) = A1 * (1 + i)^(k-1), interest = a - A(k), CRDP = interest / i, CRFP = CRDP - A(k).
4. Check that the last CRFP is 0.

### Exam recipe: "sum of interest"

1. Sum of interest = n * a - V0.
2. If you have the full table, add the interest column to check.

### Exam recipe: "depreciation table"

1. Base = HT value. If you have an invoice, take its net HT, not the net to pay.
2. Rate = 100 / life.
3. First year = V0 * rate * months / 12. Full years = V0 * rate.
4. Last year = V0 - everything before.
5. Cumulated, then VCN = V0 - cumulated. The last VCN is 0.

### Exam recipe: "depreciate an asset from its invoice"

1. Start from the net to pay. Subtract the 1 D stamp.
2. Divide by 1.19. The result is the net HT: this is V0.
3. Do not divide by the remise: the base is the price really paid, without VAT.
4. Then follow the "depreciation table" recipe.

### Exam-style exercise, solved slowly

**Exercise.**

1. On 2/1/2025 a company borrows 60 000 D at 12 %, repaid by 3 constant annuities. Compute the annuity, complete the table and compute the sum of interest.
2. On 1/4/2025 it buys a machine worth 30 000 D HT, depreciated by straight line over 4 years. Compute the depreciation at 31/12/2025 and at 31/12/2029, then complete the table.

**Solution.**

1. **Annuity.** 1.12^-3 = 0.711780, so the bracket is 1 - 0.711780 = 0.288220. The top is 60 000 * 0.12 = 7 200. a = 7 200 / 0.288220 = **24 980.939 D**.

   **Year 1.** CRDP = 60 000. Interest = 60 000 * 0.12 = 7 200. Amortisation = 24 980.939 - 7 200 = 17 780.939. CRFP = 60 000 - 17 780.939 = 42 219.061.

   **Year 2.** CRDP = 42 219.061. Interest = 42 219.061 * 0.12 = 5 066.287. Amortisation = 24 980.939 - 5 066.287 = 19 914.651. CRFP = 22 304.410.

   **Year 3.** CRDP = 22 304.410. Interest = 2 676.529. Amortisation = 22 304.410. CRFP = **0**, so the table is right.

   | Year | CRDP | Interest | Amortisation | Annuity | CRFP |
   | --- | --- | --- | --- | --- | --- |
   | 1 | 60 000 | 7 200 | 17 780.939 | 24 980.939 | 42 219.061 |
   | 2 | 42 219.061 | 5 066.287 | 19 914.651 | 24 980.939 | 22 304.410 |
   | 3 | 22 304.410 | 2 676.529 | 22 304.410 | 24 980.939 | 0 |

   **Sum of interest** = 3 * 24 980.939 - 60 000 = **14 942.817 D**. Adding the column gives 14 942.816, one millime less because of rounding.

2. **Depreciation.** Rate = 100 / 4 = 25 %. A full year gives 30 000 * 25 % = 7 500.

   - At 31/12/2025: from 1 April, 9 months, so 30 000 * 25 % * 9/12 = **5 625**.
   - 2026, 2027 and 2028: **7 500** each.
   - At 31/12/2029: the last 3 months, 30 000 - 5 625 - 3 * 7 500 = **1 875**.

   | Year | Depreciation | Cumulated | VCN |
   | --- | --- | --- | --- |
   | 2025 | 5 625 | 5 625 | 24 375 |
   | 2026 | 7 500 | 13 125 | 16 875 |
   | 2027 | 7 500 | 20 625 | 9 375 |
   | 2028 | 7 500 | 28 125 | 1 875 |
   | 2029 | 1 875 | 30 000 | 0 |

**Answer:** a = 24 980.939 D with 14 942.817 D of interest in total. Depreciation 5 625 D in 2025 and 1 875 D in 2029, with a VCN of 0 at the end.

### Remember this

- a = V0 * i / (1 - (1 + i)^(-n)).
- Interest = CRDP * i. Amortisation = a - interest. CRFP = CRDP - amortisation. Last CRFP = 0.
- A(k) = A1 * (1 + i)^(k-1). Sum of interest = n * a - V0.
- Straight line: rate = 100 / life, on the HT value. First year in months, last year takes the rest.
- VCN = V0 - cumulated depreciation. Last VCN = 0.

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

Q: How do you find the CRDP of year k without writing the whole table?
A: A(k) = A1 * (1 + i)^(k-1), interest = a - A(k), then CRDP = interest / i.

Q: The exam gives the net to pay of an asset. What is the depreciation base?
A: Net to pay minus the 1 D stamp, divided by 1.19: the net HT.

Q: Asset bought on 1 July, straight line over 4 years. How many months count in the first and the last year?
A: 6 months in the first year (July to December) and 6 in the last.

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

2. On 2/1/2025 a company borrows 80 000 D at 9 %, repaid by 5 constant annuities. Fill years 1, 3 and 5 of the table.
   <details><summary>Solution</summary>

   a = 7 200 / (1 - 1.09^-5) = 20 567.397. Year 1: interest 7 200, A1 = 13 367.397, CRFP 66 632.603. Year 3: A3 = A1 * 1.09^2 = 15 881.804, interest 4 685.593, CRDP 52 062.141, CRFP 36 180.337. Year 5: A5 = 18 869.171, interest 1 698.225, CRDP 18 869.171, CRFP 0.

   </details>

3. A machine has a net to pay of 57 121 D (stamp 1 D, VAT 19 %). It is bought on 1/7/2025 and depreciated over 4 years. Give the depreciation of 2025 and of 2029.
   <details><summary>Solution</summary>

   Base = (57 121 - 1) / 1.19 = 48 000. Rate 25 %, so a full year is 12 000. 2025: 48 000 * 25 % * 6/12 = 6 000. 2029: 48 000 - 6 000 - 3 * 12 000 = 6 000.

   </details>
