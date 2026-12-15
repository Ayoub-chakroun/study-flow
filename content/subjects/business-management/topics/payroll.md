---
id: payroll
title: Payroll, income tax and social charges
lang: en
minutes: 25
tags: [payroll, cnss, irpp, css, salary]
prereqs: [management-basics]
---

## Learn

### From base salary to net salary

A pay slip (etat de paie) follows these steps:

1. **Gross salary** = base salary + bonuses (transport bonus PT, presence bonus PP).
2. **CNSS** (employee social security) = 9.68 % of the gross salary.
3. **Taxable salary** = gross - CNSS.
4. **IRPP** (personal income tax) and **CSS** (social contribution) are taken from it.
5. **Net salary** = taxable salary - IRPP - CSS.

Base salary can come from days (26 days at 65 D per day = 1 690 D). It can also come from hours (200 h at 5.625 D = 1 125 D). A transport bonus is proportional to days worked.

### Computing the IRPP (annual)

1. **Annual taxable salary** = monthly taxable salary * 12.
2. Subtract the **professional expenses**: 10 % of it, with a **limit of 2 000 D**.
3. Subtract the **deductions**:
   - 300 D for the head of the family;
   - 100 D per child, for the first 4 children;
   - 1 000 D for a child in higher education, under 25, without scholarship (first 4 children);
   - 2 000 D for an infirm child, whatever the age or rank.
   - 3 000 D for a child who is both a student and infirm (1 000 + 2 000). This is our reading of the course notes, used in the January 2025 exam solution.
4. The result is the **net taxable income**. Round it up to the next dinar.
5. Apply the **progressive scale** by slices:

| Slice | Rate |
| --- | --- |
| 0 to 5 000 | 0 % |
| 5 000 to 10 000 | 15 % |
| 10 000 to 20 000 | 25 % |
| 20 000 to 30 000 | 30 % |
| 30 000 to 40 000 | 33 % |
| 40 000 to 50 000 | 36 % |
| 50 000 to 70 000 | 38 % |
| above 70 000 | 40 % |

6. The **monthly IRPP** is the annual tax divided by 12.

**CSS** is computed in the course as 0.5 % of the annual net taxable income, divided by 12.

### Worked example: Yassine (married, 5 children)

His first child is a student of 20 years without scholarship, and his fifth child is infirm. Base 1 690, transport 80, presence 30.

- Gross = 1 690 + 80 + 30 = **1 800**.
- CNSS = 1 800 * 9.68 % = **174.24**. Taxable = **1 625.76**.
- Annual = 1 625.76 * 12 = 19 509.12. Professional expenses = 1 950.912 (under 2 000). Left: 17 558.208.
- Deductions: head of family 300 + first child 1 000 + children 2, 3, 4 at 100 each = 300 + fifth infirm child 2 000 = 3 600.
- Net taxable income = 17 558.208 - 3 600 = 13 958.208, rounded to **13 959**.
- IRPP: 5 000 at 0 % = 0; 5 000 at 15 % = 750; 3 959 at 25 % = 989.75. Total **1 739.75** a year, which is **144.979** a month.
- CSS = 13 959 * 0.5 % / 12 = **5.816**.
- Net salary = 1 625.76 - 144.979 - 5.816 = **1 474.965**.

### Employer charges and declaration

The employer also pays a share of social security. These are the **charges patronales**. They include the CNSS employer share and the work accident rate ATMP, here 0.5 %.

The exact employer rate is not clear on the scan, so check it in your course notes. The company declares the salaries to the CNSS **every quarter**. Its filing date for the second quarter is also not clear on the scan.

### HR processes

The processes of human resources management include recruitment, training, evaluation, payroll and career follow-up. This list is general knowledge, not read from the notes.

<details><summary>Check yourself: a single person's net taxable income is 12 000 D. What is the annual IRPP?</summary>

1 250 D. The first 5 000 pay 0, the next 5 000 pay 15 % (750), and the last 2 000 pay 25 % (500).

</details>

### Worked example: a student and infirm child, and the employer charge

**Task** (exam style): on 1/2/2025 the company "Nova" recruits Sami. He is married with 5 children. The first is 22, a student without scholarship, and infirm. The other four are ordinary children. Base 2 000 D, transport bonus 70 D, presence bonus 30 D. The exercise gives employer rates of 16.57 % (CNSS) and 0.5 % (ATMP). Compute the net salary, then the employer charge for January and for March 2025.

**Step 1: gross and taxable.** Gross = 2 000 + 70 + 30 = 2 100. CNSS = 2 100 * 9.68 % = 203.28. Taxable = **1 896.72**.

**Step 2: the year and the expenses.** Annual = 1 896.72 * 12 = 22 760.64. 10 % gives 2 276.064, above the ceiling, so take **2 000**. Left: 20 760.64.

**Step 3: deductions.** Head of family 300. First child, student and infirm: 3 000. Children 2, 3 and 4: 100 each, so 300. The fifth child gives nothing. Total **3 600**.

**Step 4: net taxable income.** 20 760.64 - 3 600 = 17 160.64, rounded up to **17 161**.

**Step 5: IRPP and CSS.** IRPP = 0 + 750 + (17 161 - 10 000) * 25 % = 750 + 1 790.25 = 2 540.25 a year, so **211.688** a month. CSS = 17 161 * 0.5 % / 12 = **7.150**.

**Step 6: net salary.** 1 896.72 - 211.688 - 7.150 = **1 677.882 D**.

**Step 7: employer charge.** January 2025 comes before the recruitment, so the charge is **0 D**. For March: 2 100 * (16.57 % + 0.5 %) = 2 100 * 17.07 % = **358.47 D**.

**Check the result:** 2 100 * 16.57 % = 347.97 and 2 100 * 0.5 % = 10.50, and 347.97 + 10.50 = 358.47.

### Common mistakes

- **Taking the CNSS from the base salary.** CNSS is 9.68 % of the gross salary, which includes the bonuses.
- **Applying one rate to the whole income.** Each slice of the scale has its own rate, and the first 5 000 D pay nothing.
- **Forgetting the 2 000 D limit.** Professional expenses are 10 % of the annual taxable salary, but never more than 2 000 D.
- **Giving 100 D to every child.** Only the first four children count for the 100 D and for the 1 000 D student deduction. The 2 000 D for an infirm child applies at any rank.
- **Forgetting to round up.** Round the net taxable income up to the next dinar before using the scale.
- **Subtracting the annual IRPP from a monthly salary.** Divide the annual IRPP by 12 first.
- **Computing the CSS on the gross.** In the course, CSS is 0.5 % of the annual net taxable income, divided by 12.
- **Giving a student and infirm child only one deduction.** In the course notes, such a child gets both: 1 000 + 2 000 = 3 000 D.
- **Computing a charge for a month before the recruitment.** Read the hiring date first. No salary that month means no employer charge.
- **Inventing the employer CNSS rate.** Use the rate the exercise or your course gives. The scan of the course notes does not show it clearly.

### In one sentence

Gross minus CNSS gives the taxable salary, its yearly amount minus expenses and deductions goes through the tax staircase, and the net is taxable minus IRPP and CSS.

## Learn (beginner)

### What you will be able to do

- Compute a gross salary from days or hours and bonuses.
- Compute the CNSS and the taxable salary.
- Compute the annual IRPP: professional expenses, family deductions, rounding and the progressive scale.
- Compute the CSS and the net salary.
- Spot the trap in an employer charge question.

```mermaid
flowchart TD
  G[Gross = base + bonuses] --> T[Taxable = gross - CNSS 9.68 %]
  T --> Y[Year: taxable * 12]
  Y --> P[Minus professional expenses: 10 %, at most 2 000]
  P --> F[Minus family deductions]
  F --> N[Net taxable income, rounded up]
  N --> I[IRPP by slices, then / 12]
  N --> S[CSS = 0.5 % / 12]
  I --> NET[Net = taxable - IRPP - CSS]
  S --> NET
```

<p class="caption">The whole pay slip on one page: each step uses the result of the one above.</p>

### Step 1: the gross salary

The **base salary** is the pay for the work itself. It comes from days (days * daily rate) or from hours (hours * hourly rate). **Bonuses** (primes) are added on top, such as a transport bonus (PT) or a presence bonus (PP).

`Gross salary = base salary + bonuses`

Example: 26 days at 70 D is 26 * 70 = 1 820 D. Add a transport bonus of 60 D and a presence bonus of 20 D. Gross = 1 820 + 60 + 20 = **1 900 D**.

<details><summary>Try it: 200 hours at 5.625 D, with no bonus. Gross salary?</summary>

1 125 D. 200 * 5.625 = 1 125, and there is nothing to add.

</details>

### Step 2: CNSS and the taxable salary

The **CNSS** is the social security fund. It pays for health care and pensions. The employee's share is **9.68 % of the gross**. What is left is the **taxable salary**, the part the state can tax.

With the gross of 1 900 D: CNSS = 1 900 * 0.0968 = **183.92**. Taxable = 1 900 - 183.92 = **1 716.08**.

<details><summary>Try it: gross 1 000 D. Taxable salary?</summary>

903.20 D. CNSS = 1 000 * 0.0968 = 96.80, and 1 000 - 96.80 = 903.20.

</details>

### Step 3: move to the year

The income tax, **IRPP**, is computed **for a whole year**. So multiply the monthly taxable salary by 12.

1 716.08 * 12 = **20 592.96 D**.

<details><summary>Try it: why multiply by 12?</summary>

The IRPP scale is written for a yearly income. We come back to a month at the end by dividing the tax by 12.

</details>

### Step 4: professional expenses, with a ceiling

The law removes **10 %** for professional expenses, but **never more than 2 000 D**. Compute the 10 %, then compare it with 2 000 and keep the smaller.

- 10 % of 20 592.96 = 2 059.296. That is more than 2 000, so keep **2 000**. Left: 20 592.96 - 2 000 = **18 592.96**.
- For Yassine in the regular lesson, 10 % of 19 509.12 = 1 950.912, under 2 000, so he keeps 1 950.912.

<details><summary>Try it: the annual taxable salary is 25 000 D. Professional expenses?</summary>

2 000 D. 10 % gives 2 500, which is above the ceiling.

</details>

### Step 5: family deductions

A family lowers the income that is taxed. The course gives four deductions per year:

| Who | Deduction |
| --- | --- |
| Head of the family | 300 D |
| Each child, for the first 4 children | 100 D |
| Child in higher education, under 25, no scholarship (first 4 children) | 1 000 D |
| Infirm child, whatever the age or rank | 2 000 D |
| Child both student and infirm (course notes, check with your teacher) | 3 000 D |

In the course examples, a child who gets the student or infirm deduction does not also get the 100 D. A fifth child gets nothing, unless infirm.

Example: Ines is married with 3 children. The first is a student of 21 without scholarship, the second is 15, and the third is infirm. Deductions = 300 + 1 000 + 100 + 2 000 = **3 400 D**.

<details><summary>Try it: a married employee has 5 ordinary children. Deductions?</summary>

700 D. 300 as head of family, plus 100 for each of the first 4 children. The fifth child counts for nothing.

</details>

### Step 6: net taxable income, rounded up

Subtract the deductions, then **round up** to the next whole dinar. Rounding up means 13 958.208 becomes 13 959, never 13 958.

For Ines: 18 592.96 - 3 400 = 15 192.96, rounded up to **15 193 D**.

<details><summary>Try it: round up 11 705.472.</summary>

11 706. Any part of a dinar sends you to the next dinar.

</details>

### Step 7: the tax staircase

The **progressive scale** cuts the income into slices. Each slice pays its own rate, like stairs where each step has its own price.

| Slice | Rate |
| --- | --- |
| 0 to 5 000 | 0 % |
| 5 000 to 10 000 | 15 % |
| 10 000 to 20 000 | 25 % |
| 20 000 to 30 000 | 30 % |
| 30 000 to 40 000 | 33 % |
| 40 000 to 50 000 | 36 % |
| 50 000 to 70 000 | 38 % |
| above 70 000 | 40 % |

Example with 23 500 D:

- 0 to 5 000: 5 000 * 0 % = 0.
- 5 000 to 10 000: 5 000 * 15 % = 750.
- 10 000 to 20 000: 10 000 * 25 % = 2 500.
- 20 000 to 23 500: 3 500 * 30 % = 1 050.
- Annual IRPP = 0 + 750 + 2 500 + 1 050 = **4 300 D**.

Notice that only the last 3 500 D pay 30 %, not the whole 23 500.

<details><summary>Try it: annual IRPP on a net taxable income of 15 193 D?</summary>

2 048.25 D. 0 + 750 + 5 193 * 25 % = 750 + 1 298.25. Every income above 10 000 starts with the same 750.

</details>

### Step 8: back to the month, then CSS

**Monthly IRPP** = annual IRPP / 12. For Ines: 2 048.25 / 12 = **170.688**.

The **CSS** (social solidarity contribution) is, in the course, 0.5 % of the annual net taxable income, divided by 12. For Ines: 15 193 * 0.005 / 12 = **6.330**.

<details><summary>Try it: CSS for a net taxable income of 12 000 D?</summary>

5 D a month. 12 000 * 0.005 = 60 a year, and 60 / 12 = 5.

</details>

### Step 9: the net salary

`Net salary = taxable salary - monthly IRPP - CSS`

For Ines: 1 716.08 - 170.688 - 6.330 = **1 539.062 D**.

Notice what the family deductions did. They never appear in this line. They only lowered the income that went through the staircase.

<details><summary>Try it: taxable 1 000 D, monthly IRPP 50 D, CSS 4 D. Net?</summary>

946 D. Subtract both from the taxable salary, not from the gross.

</details>

### Exam recipe: "compute the net salary"

1. Gross = base + bonuses.
2. CNSS = gross * 9.68 %. Taxable = gross - CNSS.
3. Annual = taxable * 12.
4. Professional expenses = annual * 10 %, at most 2 000. Subtract.
5. Add up the deductions: 300 head of family, then for each child 100, 1 000 or 2 000. Subtract.
6. Round up to the next dinar: net taxable income.
7. IRPP by slices, then divide by 12.
8. CSS = net taxable income * 0.5 % / 12.
9. Net = taxable - monthly IRPP - CSS.

### Exam recipe: "employer charges for a month"

1. First check the dates. If the employee was not yet recruited that month, there is no salary, so the charge is 0.
2. Otherwise, employer charges = gross * (employer CNSS rate + ATMP rate). The exam gives ATMP 0.5 %.
3. The employer CNSS rate is not clear in the course notes, so use the rate from your course.

### Exam-style exercise, solved slowly

**Exercise.** On 1/3/2025, the company "Clic" recruits Ines as an accountant. Ines is married with 3 children. The first is a student of 21 without scholarship, the second is 15, and the third is infirm. She works 26 days at 70 D a day, with a transport bonus of 60 D and a presence bonus of 20 D.

1. Compute her net salary.
2. Compute the employer charge for February 2025.

**Solution.**

1. **Net salary.**

   - Gross = 26 * 70 + 60 + 20 = 1 820 + 80 = **1 900**.
   - CNSS = 1 900 * 9.68 % = 183.92. Taxable = 1 900 - 183.92 = **1 716.08**.
   - Annual = 1 716.08 * 12 = 20 592.96.
   - Professional expenses: 10 % = 2 059.296, above the ceiling, so **2 000**. Left: 18 592.96.
   - Deductions: head of family 300, first child student 1 000, second child 100, third child infirm 2 000. Total **3 400**.
   - Net taxable income = 18 592.96 - 3 400 = 15 192.96, rounded up to **15 193**.
   - IRPP = 0 + 750 + (15 193 - 10 000) * 25 % = 750 + 1 298.25 = **2 048.25** a year, so 2 048.25 / 12 = **170.688** a month.
   - CSS = 15 193 * 0.5 % / 12 = **6.330**.
   - **Net salary = 1 716.08 - 170.688 - 6.330 = 1 539.062 D.**

2. **Employer charge for February 2025.** Ines was recruited on 1 March 2025. She did not work for the company in February, so there is no salary and the charge is **0 D**. This is the same trap as in the January 2025 exam.

**Answer:** net salary 1 539.062 D, and no employer charge for February 2025.

### Remember this

- Gross = base + bonuses. CNSS = 9.68 % of gross. Taxable = gross - CNSS.
- Year: * 12, minus 10 % (at most 2 000), minus family deductions, rounded up.
- Deductions: 300 head, 100 per child (first 4), 1 000 student, 2 000 infirm.
- Staircase: 0, 15, 25, 30 % and up, each rate on its own slice only.
- Net = taxable - IRPP / 12 - CSS.

## Key points

- Gross = base + bonuses. CNSS = 9.68 % of gross.
- Taxable = gross - CNSS. Net = taxable - IRPP - CSS.
- Professional expenses: 10 %, limited to 2 000 D.
- Deductions: 300 head of family, 100 per child (4 first), 1 000 student, 2 000 infirm.
- IRPP: progressive scale by slices, monthly = annual / 12.

## Cards

Q: Formula of the gross salary?
A: Base salary plus bonuses (transport, presence).

Q: CNSS rate on the employee side in the course?
A: 9.68 % of the gross salary.

Q: Taxable salary?
A: Gross salary minus CNSS.

Q: Professional expenses in the IRPP computation?
A: 10 % of the annual taxable salary, limited to 2 000 D.

Q: Deduction for the head of the family?
A: 300 D per year.

Q: Deduction for an infirm child?
A: 2 000 D per year, whatever the age or rank.

Q: Deduction for a student child under 25 without scholarship?
A: 1 000 D per year, for the first 4 children.

Q: Net salary formula?
A: Taxable salary minus IRPP minus CSS.

Q: What is the IRPP rate on the slice 5 000 to 10 000 D?
A: 15 %.

Q: Deduction for a child who is both a student (no scholarship) and infirm?
A: 3 000 D in the course notes (1 000 + 2 000). Check with your teacher.

Q: Employer charge for a month before the employee was recruited?
A: 0 D: no salary that month, so no charge.

Q: How do you compute the employer charge for a month worked?
A: Gross * (employer CNSS rate + ATMP rate), with the rates given in the exercise or the course.

## Quiz

### Gross 1 000 D with CNSS 9.68 %. Taxable salary?
- [ ] 1 096.8
- [x] 903.2
- [ ] 968
> CNSS = 96.80, so taxable = 1 000 - 96.80 = 903.20.

### Does the IRPP scale apply the same rate to the whole income?
- [ ] Yes
- [x] No, each slice has its own rate
- [ ] Only above 70 000
> The scale is progressive by slices.

### Gross 2 000 D with CNSS 9.68 %. What is the CNSS amount?
- [ ] 96.80 D
- [x] 193.60 D
- [ ] 1 806.40 D
> 2 000 x 0.0968 = 193.60. The taxable salary is 1 806.40.

### What is the limit of the professional expenses deduction?
- [ ] 1 000 D
- [x] 2 000 D
- [ ] 10 000 D
> It is 10 % of the annual taxable salary, limited to 2 000 D.

## Practice

1. Gross 1 200 D, single person, no children, CNSS 9.68 %. Find the net taxable income and the annual IRPP.
   <details><summary>Solution</summary>

   CNSS = 116.16, taxable = 1 083.84. Annual = 13 006.08. Professional expenses = 1 300.608. Net taxable = 11 705.472, rounded to 11 706 (no deduction for a single person). IRPP = 750 + 1 706 * 25 % = 750 + 426.5 = 1 176.5 a year, so 98.04 a month. CSS = 11 706 * 0.5 % / 12 = 4.878. Net = 1 083.84 - 98.04 - 4.878 = 980.92.

   </details>

2. Sami is married with 5 children. The first is a 22-year-old student without scholarship who is also infirm. Gross 2 100 D. Compute his net salary, then the employer charge for a month worked, with employer rates 16.57 % (CNSS) and 0.5 % (ATMP).
   <details><summary>Solution</summary>

   CNSS = 203.28, taxable = 1 896.72. Annual = 22 760.64. Expenses capped at 2 000, left 20 760.64. Deductions = 300 + 3 000 + 300 = 3 600 (fifth child: nothing). Net taxable = 17 160.64, rounded to 17 161. IRPP = 750 + 7 161 * 25 % = 2 540.25 a year, 211.688 a month. CSS = 7.150. Net = 1 896.72 - 211.688 - 7.150 = 1 677.882 D. Employer charge = 2 100 * 17.07 % = 358.47 D.

   </details>
