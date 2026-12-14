---
id: black-box-techniques
title: Black-box techniques
lang: en
minutes: 30
tags: [testing, istqb, equivalence-partitioning, boundary-values, decision-table, state-transition, use-case]
prereqs: [testing-fundamentals]
---

## Learn

### Black box, white box, experience

A test technique helps us choose **test conditions**, **test cases** and **test data**. There are three families.

- **Black-box** techniques use the specification and look only at inputs and outputs, not at the code.
- **White-box** techniques use the internal structure of the code.
- **Experience-based** techniques use the tester's knowledge: error guessing, exploratory testing, checklists.

Testers often combine several techniques.

### Equivalence partitioning (EP)

We split the input domain into **partitions** (classes) where the system is expected to behave the same way. Testing one value of a partition stands for all of them.

- Partitions must not be empty, must not overlap, and every value must be in one partition.
- There are **valid** and **invalid** partitions. Invalid ones must be tested too.
- Coverage = partitions tested by at least one value, divided by all partitions.

**Example.** A car is "new" if its age is below 6, "used" up to 12, and "old" above. Age must be a non-negative integer.

| Partition | Valid? | Sample test | Expected |
| --- | --- | --- | --- |
| {..., -2, -1} | invalid | -5 | error |
| {0, ..., 5} | valid | 4 | new |
| {6, ..., 12} | valid | 8 | used |
| {13, ...} | valid | 13 | old |

For an unordered domain such as {child, young, adult}, each value is its own partition: three tests.

### Boundary value analysis (BVA)

Defects love the edges, such as `<` instead of `<=`. BVA extends EP: for each ordered partition we test the **boundaries**, the first and last values. It only works when values can be ordered and each partition has no holes.

- **2-value BVA:** for each boundary, the boundary value and its nearest neighbour in the **adjacent** partition.
- **3-value BVA:** for each boundary, the value before, the boundary and the value after.

**Example.** Domain 1 to 16 split into {1..6}, {7..13}, {14..16}.

| Method | Test values |
| --- | --- |
| 2-value | 0, 1, 6, 7, 13, 14, 16, 17 |
| 3-value | 0, 1, 2, 5, 6, 7, 8, 12, 13, 14, 15, 16, 17 |

0 and 17 are **invalid** boundary values. Coverage = boundary values tested divided by boundary values found.

Try it on a pass mark. In the tool below, move the mark and see which values are the boundaries.

<visual name="boundary-tester"></visual>

**Grade example.** Scores 0 to 100 are integers: F up to 49, D 50 to 60, C 61 to 75, B 76 to 90, A 91 to 100. The 2-value BVA gives 0, 49, 50, 60, 61, 75, 76, 90, 91, 100 (10 values). We do not test -1 or 101 here because the spec says the input is always between 0 and 100.

### Decision table testing

When the result depends on a **combination** of conditions, list all combinations in a table. Conditions are the rows at the top, actions the rows at the bottom, and each column is a rule. T and F mean true and false, and "-" means "does not matter".

**Example.** A candidate gets a driving licence with at least 85 points on the theory exam and at most 2 mistakes on the practical exam. Failing only one part means a retake of that part. Failing both means retaking driving lessons.

| Rule | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Points >= 85? | T | T | F | F |
| Mistakes <= 2? | T | F | T | F |
| **Give licence** | X | | | |
| **Retake theory** | | | X | X |
| **Retake practical** | | X | | X |
| **Retake driving lessons** | | | | X |

One test per rule: (85, 0), (95, 4), (84, 1), (11, 3). Two conditions give 2 x 2 = 4 rules, and n boolean conditions give 2^n. Impossible or irrelevant columns can be removed. Coverage = rules tested divided by all rules.

### State transition testing

Use it when the output depends on the **current state** and the **history**: menus, machines, embedded software, workflows.

- A **state** is a situation the system is in.
- An **event** triggers a **transition** to another state, optionally with a **guard condition** and an **action**.

Coverage criteria, from weakest to stronger:

1. **All states**: visit every state once.
2. **All transitions** (0-switch): execute every valid transition at least once.
3. **N-switch**: sequences of n+1 consecutive transitions (1-switch = two transitions in a row).
4. **Invalid transitions**: try an event that is not allowed in a state, one invalid transition per test.

<figure class="fig">
<svg viewBox="0 0 340 342" role="img" aria-label="State machine with states S0 to S3 and events E1 to E3">
<circle class="f-ink" cx="170" cy="12" r="8"/>
<path class="f-line" d="M170.0,20.0 L170.0,39.0"/>
<polygon class="f-head" points="170.0,48.0 164.0,37.0 176.0,37.0"/>
<path class="f-line" d="M186.0,84.0 L247.4,291.4"/>
<polygon class="f-head" points="250.0,300.0 241.1,291.2 252.6,287.7"/>
<path class="f-line" d="M204.0,84.0 L265.4,291.4"/>
<polygon class="f-head" points="268.0,300.0 259.1,291.2 270.6,287.7"/>
<text class="f-c f-acc f-halo" x="206" y="196.0">E1</text>
<text class="f-c f-acc f-halo" x="244" y="190.0">E2</text>
<path class="f-line" d="M150.0,84.0 L100.8,162.4"/>
<polygon class="f-head" points="96.0,170.0 96.8,157.5 106.9,163.9"/>
<text class="f-c f-acc f-halo" x="112" y="124.0">E3</text>
<path class="f-line" d="M40.0,178.0 C2.0,168.0 2.0,204.0 31.1,199.4"/>
<polygon class="f-head" points="40.0,198.0 30.1,205.6 28.2,193.8"/>
<text class="f-c f-acc f-halo" x="16" y="160.0">E1</text>
<path class="f-line" d="M66.0,206.0 L66.0,291.0"/>
<polygon class="f-head" points="66.0,300.0 60.0,289.0 72.0,289.0"/>
<text class="f-c f-acc f-halo" x="58" y="258.0">E2</text>
<path class="f-line" d="M96.0,300.0 L96.0,215.0"/>
<polygon class="f-head" points="96.0,206.0 102.0,217.0 90.0,217.0"/>
<text class="f-c f-acc f-halo" x="104" y="258.0">E1 [cond]</text>
<path class="f-line" d="M120.0,318.0 L221.0,318.0"/>
<polygon class="f-head" points="230.0,318.0 219.0,324.0 219.0,312.0"/>
<text class="f-c f-acc f-halo" x="175" y="310.0">E3</text>
<rect class="f-a" x="130" y="48" width="80" height="36" rx="14"/>
<text class="f-b" x="170" y="71.6">S0</text>
<rect class="f-a" x="40" y="170" width="80" height="36" rx="14"/>
<text class="f-b" x="80" y="193.6">S1</text>
<rect class="f-a" x="40" y="300" width="80" height="36" rx="14"/>
<text class="f-b" x="80" y="323.6">S2</text>
<rect class="f-a" x="230" y="300" width="80" height="36" rx="14"/>
<text class="f-b" x="270" y="323.6">S3</text>
</svg>
</figure>

This diagram has 7 valid transitions, so 0-switch coverage needs all 7.

- Two short tests cover the first two: S0 -E1-> S3 and S0 -E2-> S3.
- One long test covers the other five: S0 -E3-> S1 -E1-> S1 -E2-> S2 -E1[cond]-> S1 -E2-> S2 -E3-> S3.
- Invalid transitions, such as E3 in S1 or any event in S3, get one test each.

### Use case testing

A **use case** has a main (nominal) scenario, alternative scenarios and exception scenarios, with preconditions and postconditions. Alternatives still reach the goal by a longer way (re-entering a PIN). Exceptions end the use case abnormally (cancel, connection lost).

Coverage = scenarios tested divided by all scenarios: one test for the main path plus one for each alternative and each exception. Combine it with BVA, for example by entering the minimum and maximum quantity in a step.

## Learn (beginner)

### Equivalence classes: tasting soup

You do not need to eat the whole pot of soup to know it is too salty. One spoon tells you about all the soup. Equivalence partitioning does the same: if 8 and 10 are both "used" cars, test one of them.

### Boundaries: the edge of the stairs

People trip at the edge of a step, not in the middle. Programmers make "off by one" mistakes at the edge too: they write `age > 18` when they meant `age >= 18`. So we test 17, 18 and 19.

### Decision tables: the ice cream rule

"Free ice cream if you are under 12 and you finished your homework." There are 2 questions, so 4 situations. Write all 4 in a table and check you tested each one. Nobody forgets a case.

### State transitions: the traffic light

A traffic light is in a state (red, green, orange) and an event (the timer) changes it. Testing means checking each change, and also checking that something impossible, like red to orange, never happens.

### Check yourself

Why does BVA come after EP?

<details><summary>Answer</summary>

BVA picks the edge values of the ordered partitions that EP found, because defects often sit at boundaries.

</details>

### In one sentence

Pick test values cleverly: one per group, extra at the edges, one per rule, one per move, and one per scenario.

## Key points

- Black-box: from the specification. White-box: from the code.
- EP: one value per partition, including invalid ones.
- BVA: test the edges of ordered partitions. 2-value and 3-value versions.
- Decision table: n conditions give 2^n rules. One test per rule.
- State transition: states, events, transitions, guards, actions. Cover all states, all transitions, n-switch, invalid transitions.
- Use case testing: main, alternative and exception scenarios.

## Cards

Q: What does equivalence partitioning do?
A: It splits inputs into groups treated the same way, so one value per group is enough, including invalid groups.

Q: Why does BVA come after EP?
A: BVA picks the edge values of the ordered partitions that EP found, because defects often sit at boundaries.

Q: 2-value BVA for the partition {7..13}?
A: 6, 7, 13, 14: each boundary and its neighbour in the adjacent partition.

Q: 3-value BVA for the partition {7..13}?
A: 6, 7, 8, 12, 13, 14.

Q: Can BVA be applied to {Linux, Windows, iOS}?
A: No. The values are not ordered, so there is no boundary.

Q: How many rules in a full decision table with 3 boolean conditions?
A: 2^3 = 8.

Q: What does "-" mean in a decision table?
A: The value of the condition does not matter for that rule.

Q: What is 0-switch coverage?
A: Every valid single transition is executed at least once (all-transitions coverage).

Q: What is invalid transition coverage?
A: Trying every event that is not allowed in a state, each in its own test.

Q: What are the paths of a use case?
A: A main scenario, alternative scenarios (still reach the goal) and exceptions (end abnormally).

## Quiz

### Which technique extends equivalence partitioning with edge values?
- [ ] Decision tables
- [x] Boundary value analysis
- [ ] State transition testing
> BVA picks boundaries of the partitions.

### Valid scores are 0 to 100. Which are the invalid boundary values?
- [ ] 0 and 100
- [x] -1 and 101
- [ ] 1 and 99
> They are just outside the valid partition.

### A rule depends on 4 boolean conditions. How many columns in the full decision table?
- [ ] 8
- [x] 16
- [ ] 4
> 2^4 = 16.

### Which technique suits a system whose reaction depends on past events?
- [ ] Equivalence partitioning
- [ ] Boundary value analysis
- [x] State transition testing
> The state records the history.

### Which is an alternative scenario of a withdrawal use case?
- [x] Entering the PIN wrongly once, then correctly
- [ ] The machine runs out of cash
- [ ] The user cancels
> An alternative still reaches the goal. The other two end the use case abnormally.

## Practice

1. A program reads a mark from 0 to 20 and prints "pass" if the mark is at least 10. Give the partitions, a 2-value BVA set and a 3-value BVA set.
   <details><summary>Solution</summary>

   Partitions: invalid below 0, "fail" {0..9}, "pass" {10..20}, invalid above 20. 2-value BVA: -1, 0, 9, 10, 20, 21. 3-value BVA: -1, 0, 1, 8, 9, 10, 11, 19, 20, 21. If the spec guarantees the input is always 0 to 20, -1 and 21 may be dropped.

   </details>

2. A discount is given if the customer is a member and the basket is over 100 D. Members with a smaller basket get a free coffee. Build the decision table.
   <details><summary>Solution</summary>

   | Rule | 1 | 2 | 3 | 4 |
   | --- | --- | --- | --- | --- |
   | Member? | T | T | F | F |
   | Basket > 100? | T | F | T | F |
   | Discount | X | | | |
   | Free coffee | | X | | |

   Rules 3 and 4 give nothing (the spec does not say), so a tester should ask whether that is intended. Four tests, one per rule.

   </details>

3. In the state diagram above, give the invalid transitions that 100 % invalid coverage needs.
   <details><summary>Solution</summary>

   Events are E1, E2, E3. In S0 all three are valid. In S1: E1 and E2 are valid, so E3 is invalid. In S2: E1 and E3 are valid, so E2 is invalid. In S3 no event is valid, so E1, E2 and E3 are all invalid. That is 1 + 1 + 3 = 5 invalid transitions, so 5 tests.

   </details>
