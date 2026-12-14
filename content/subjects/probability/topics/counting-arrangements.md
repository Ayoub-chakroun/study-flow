---
id: counting-arrangements
title: Counting and arrangements
lang: en
minutes: 20
tags: [combinatorics, chapter-1]
prereqs: []
---

## Learn

Many probability questions are counting questions in disguise. When every outcome is equally likely, a probability is just a fraction:

$$
P(A) = \frac{\text{number of good outcomes}}{\text{number of all outcomes}}
$$

So you need to count big sets without listing them. This topic gives you the tools.

### The multiplication rule

If a choice happens in steps, multiply the number of options at each step.

You pick a shirt (3 options) and then trousers (4 options). You get $3 \times 4 = 12$ outfits.

### Arrangement with repetition

You fill $p$ ordered places. Each place can take any of $n$ values, even one already used. The count is:

$$
n^p
$$

**Worked example.** A phone line in Monastir has 6 free digits after the area code. Each digit is one of 10 values, and digits can repeat. So there are $10^6 = 1\,000\,000$ possible lines.

### Arrangement without repetition

Now each value can be used only once. The first place has $n$ options, the next $n-1$, and so on, for $p$ places. Your course writes this as $A_n^p$:

$$
A_n^p = n(n-1)\cdots(n-p+1) = \frac{n!}{(n-p)!}
$$

**Worked example.** 10 runners race. How many possible podiums (gold, silver, bronze)?

1. Gold: 10 options.
2. Silver: 9 options left.
3. Bronze: 8 options left.
4. Total: $A_{10}^3 = 10 \times 9 \times 8 = 720$.

### Permutations

A permutation uses all $n$ items, so $p = n$. The count is $n! = n \times (n-1) \times \cdots \times 1$. By convention, $0! = 1$.

**Example.** 5 books on a shelf can be ordered in $5! = 120$ ways.

### Which formula do I use?

<figure class="fig">
<svg viewBox="0 0 340 345" role="img" aria-label="Choosing the right counting formula">
<rect class="f-p" x="6" y="4" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="25.4">Does the order</text>
<text class="f-s f-ink" x="92" y="42.4">matter?</text>
<rect class="f-g" x="212" y="4" width="124" height="67" rx="6"/>
<text class="f-s f-ink" x="274" y="25.4">Use</text>
<text class="f-s f-ink" x="274" y="42.4">combinations,</text>
<text class="f-s f-ink" x="274" y="59.4">next topic</text>
<path class="f-line" d="M178.0,29.0 L203.0,29.0"/>
<polygon class="f-head" points="212.0,29.0 201.0,35.0 201.0,23.0"/>
<text class="f-xs f-halo" x="195" y="22.0">no</text>
<path class="f-line" d="M92.0,54.0 L92.0,102.0"/>
<polygon class="f-head" points="92.0,111.0 86.0,100.0 98.0,100.0"/>
<text class="f-xs f-halo" x="100" y="87.5">yes</text>
<rect class="f-p" x="6" y="111" width="172" height="33" rx="6"/>
<text class="f-s f-ink" x="92" y="132.4">Can a value repeat?</text>
<rect class="f-g" x="212" y="111" width="124" height="50" rx="6"/>
<text class="f-s f-ink" x="274" y="132.4">n to the</text>
<text class="f-s f-ink" x="274" y="149.4">power p</text>
<path class="f-line" d="M178.0,127.5 L203.0,127.5"/>
<polygon class="f-head" points="212.0,127.5 201.0,133.5 201.0,121.5"/>
<text class="f-xs f-halo" x="195" y="120.5">yes</text>
<path class="f-line" d="M92.0,144.0 L92.0,192.0"/>
<polygon class="f-head" points="92.0,201.0 86.0,190.0 98.0,190.0"/>
<text class="f-xs f-halo" x="100" y="177.5">no</text>
<rect class="f-p" x="6" y="201" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="222.4">Do you use all n</text>
<text class="f-s f-ink" x="92" y="239.4">items?</text>
<rect class="f-g" x="212" y="201" width="124" height="50" rx="6"/>
<text class="f-s f-ink" x="274" y="222.4">n!</text>
<text class="f-s f-ink" x="274" y="239.4">(permutation)</text>
<path class="f-line" d="M178.0,226.0 L203.0,226.0"/>
<polygon class="f-head" points="212.0,226.0 201.0,232.0 201.0,220.0"/>
<text class="f-xs f-halo" x="195" y="219.0">yes</text>
<path class="f-line" d="M92.0,251.0 L92.0,282.0"/>
<polygon class="f-head" points="92.0,291.0 86.0,280.0 98.0,280.0"/>
<text class="f-xs f-halo" x="100" y="276.0">no</text>
<rect class="f-g" x="6" y="291" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="312.4">A(n,p) = n! /</text>
<text class="f-s f-ink" x="92" y="329.4">(n-p)!</text>
</svg>
</figure>

<details><summary>Check yourself: a 4-digit PIN where digits can repeat?</summary>

Order matters and digits can repeat, so $10^4 = 10\,000$ PINs.

</details>

<details><summary>Check yourself: a 4-digit PIN with 4 different digits?</summary>

No repetition, so $A_{10}^4 = 10 \times 9 \times 8 \times 7 = 5040$.

</details>

### Common mistakes

- Using $n^p$ when items cannot repeat. Ask "can the same thing appear twice?" first.
- Forgetting that $A_n^p$ needs $p \le n$. You cannot seat 6 people in 4 chairs one by one.
- Writing $0! = 0$. It is $0! = 1$.

## Learn (beginner)

### Why we count

Imagine a bag with 3 red balls and 7 blue balls. You pull one without looking. The chance of red is 3 out of 10, so $\frac{3}{10}$.

That was easy because you can count 10 balls. Real exam questions have millions of outcomes. You need a fast way to count them, without writing every one.

### Step one: the multiplication rule

Think of a snack shop. You pick one drink and one sandwich.

- Drinks: water, juice, tea. That is 3 options.
- Sandwiches: tuna, cheese, egg, chicken. That is 4 options.

For each drink you have 4 sandwiches. So you have $3 \times 4 = 12$ meals.

The rule: **when a choice happens in steps, multiply the options of each step.** Everything in this chapter comes from this one rule.

### Case 1: a code lock (values can repeat)

A bike lock has 3 wheels. Each wheel shows a digit from 0 to 9. The code 7-7-2 is allowed, so digits can repeat.

1. Wheel 1: 10 options.
2. Wheel 2: still 10 options, because repeating is fine.
3. Wheel 3: still 10 options.

Total: $10 \times 10 \times 10 = 10^3 = 1000$ codes.

In general, $p$ places with $n$ options each give $n^p$. Your course calls this an *arrangement with repetition*.

### Case 2: a race podium (no repeats)

Now 5 friends race: A, B, C, D, E. We give a gold, a silver and a bronze medal. Nobody can win two medals.

1. Gold: 5 friends can win it.
2. Silver: the gold winner is out, so 4 options.
3. Bronze: 3 options left.

Total: $5 \times 4 \times 3 = 60$ podiums.

The numbers go down by one each time, because each pick removes one person.

<visual name="podium-team"></visual>

Play with the sliders. Look only at the **Podium** part for now. The team part is for the next topic.

### The short way to write it

Writing $5 \times 4 \times 3$ is fine for small numbers. For big ones we use the factorial: $n!$ means multiply every whole number from $n$ down to 1.

For example, $5! = 5 \times 4 \times 3 \times 2 \times 1 = 120$.

Our podium is $5!$ without the last part $2 \times 1$. So:

$$
5 \times 4 \times 3 = \frac{5!}{2!} = \frac{120}{2} = 60
$$

In general, choosing $p$ ordered places from $n$ people gives $A_n^p = \frac{n!}{(n-p)!}$. Your course calls it an *arrangement without repetition*.

### Case 3: everyone gets a place

If all 5 friends line up for a photo, every place is filled. That is $5! = 120$ orders. This is a *permutation*.

One odd rule: $0! = 1$. It keeps the formulas working when $p = n$.

<details><summary>Check yourself: 4 friends sit on 4 chairs. How many ways?</summary>

Everyone gets a place, so $4! = 4 \times 3 \times 2 \times 1 = 24$.

</details>

### The one question to ask first

Before any formula, ask: **can the same thing be picked twice?**

- Yes, like digits on a lock: use $n^p$.
- No, like people on a podium: use $A_n^p$, or $n!$ if everyone gets a place.

### Mistakes students make

- Using $10^3$ for a podium. Then one person could win gold and silver.
- Thinking $0! = 0$. It is 1.

### In one sentence

Count in steps and multiply, and lower the options by one each step when nothing can repeat.

<details><summary>Check yourself: 6 runners, how many gold-silver pairs?</summary>

Gold has 6 options, silver has 5. So $6 \times 5 = 30$, which is $A_6^2$.

</details>

## Key points

- Equally likely outcomes: $P(A)$ = good outcomes ÷ all outcomes.
- Steps multiply.
- With repetition: $n^p$.
- Without repetition: $A_n^p = \frac{n!}{(n-p)!}$.
- All items in order: $n!$, and $0! = 1$.

## Cards

Q: Ordered list of p values from n, repeats allowed?
A: $n^p$

Q: Ordered list of p different values from n?
A: $A_n^p = \frac{n!}{(n-p)!}$

Q: How many ways to order n items?
A: $n!$

Q: What is $0!$?
A: 1

arrangement :: an ordered choice, where order matters

## Quiz

### How many 3-letter words (any letters, A to Z) can you make?
- [ ] $A_{26}^3$
- [x] $26^3$
- [ ] $3^{26}$
> Letters can repeat and order matters, so $26 \times 26 \times 26$.

### 8 people, a president and a vice-president. How many choices?
- [x] 56
- [ ] 28
- [ ] 64
> The roles are different, so order matters: $8 \times 7 = 56$.

### What is $\frac{6!}{4!}$?
- [ ] 2
- [x] 30
- [ ] 720
> $\frac{6!}{4!} = 6 \times 5 = 30$.

## Practice

1. A licence plate has 2 letters then 3 digits. How many plates?
   <details><summary>Solution</summary>

   $26^2 \times 10^3 = 676\,000$ plates.

   </details>
2. In how many ways can 7 students sit in a row of 7 chairs?
   <details><summary>Solution</summary>

   $7! = 5040$.

   </details>
