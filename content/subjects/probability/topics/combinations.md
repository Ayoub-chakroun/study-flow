---
id: combinations
title: Combinations and the binomial formula
lang: en
minutes: 25
tags: [combinatorics, chapter-1]
prereqs: [counting-arrangements]
---

## Learn

A combination is a choice where order does not matter. A podium is an arrangement, but a team is a combination. Most card, lottery and committee questions use combinations.

### The formula

Choosing $p$ items from $n$, without order, gives:

$$
C_n^p = \binom{n}{p} = \frac{n!}{p!\,(n-p)!}
$$

Where does it come from? Count the ordered choices, $A_n^p$. Each group of $p$ items appears $p!$ times in that count, once per order. So divide by $p!$:

$$
C_n^p = \frac{A_n^p}{p!}
$$

<visual name="podium-team"></visual>

**Worked example.** A class of 30 students elects a committee of 3 equal members.

1. Ordered choices: $A_{30}^3 = 30 \times 29 \times 28 = 24\,360$.
2. Each committee is counted $3! = 6$ times.
3. Committees: $C_{30}^3 = 24\,360 \div 6 = 4060$.

### Useful properties

- Symmetry: $C_n^p = C_n^{n-p}$. Choosing who is in is the same as choosing who is out.
- Edges: $C_n^0 = C_n^n = 1$ and $C_n^1 = n$.
- Pascal's rule: $C_n^p = C_{n-1}^{p-1} + C_{n-1}^p$.

Pascal's rule has a simple reason. Pick one person, say Ali. Either Ali is in the group, and you choose $p-1$ others from $n-1$. Or Ali is out, and you choose all $p$ from the other $n-1$.

### The binomial formula

$$
(a+b)^n = \sum_{k=0}^{n} C_n^k \, a^k \, b^{n-k}
$$

Each term picks $a$ from $k$ of the $n$ brackets and $b$ from the rest. There are $C_n^k$ ways to pick those brackets.

With $a = b = 1$ you get $\sum_k C_n^k = 2^n$. So a set with $n$ elements has $2^n$ subsets.

### Splitting into several groups

To split $n$ items into groups of sizes $n_1, n_2, \dots, n_k$ (with $n_1 + \cdots + n_k = n$), use:

$$
\frac{n!}{n_1!\, n_2! \cdots n_k!}
$$

**Worked example.** Deal 32 cards to 4 players, 8 cards each. The number of deals is $\frac{32!}{8!\,8!\,8!\,8!} = \frac{32!}{(8!)^4}$.

<details><summary>Check yourself: how many 5-card hands from a 32-card deck?</summary>

A hand has no order, so $C_{32}^5 = \frac{32!}{5!\,27!} = 201\,376$.

</details>

<details><summary>Check yourself: how many ways to choose 18 people from 20?</summary>

By symmetry, $C_{20}^{18} = C_{20}^{2} = \frac{20 \times 19}{2} = 190$.

</details>

### Common mistakes

- Using $C_n^p$ when roles differ (president, treasurer). Different roles mean order matters.
- Forgetting to divide by $p!$ when you start from an ordered count.
- In the multinomial, dividing by $k!$ as well when the groups have names (like players). Only do that if the groups are identical.

## Learn (beginner)

### Podium or team?

Last topic, 5 friends A, B, C, D, E raced. We counted podiums: $5 \times 4 \times 3 = 60$.

Now we only want to choose **a team of 3** to play a match. Nobody is first or second. The team {A, B, C} is the same team as {C, A, B}.

So there are fewer teams than podiums. How many fewer?

### Each team hides several podiums

Take the team A, B, C. Put them on the podium in every possible order:

ABC, ACB, BAC, BCA, CAB, CBA.

That is 6 podiums, and $6 = 3!$. Every team gives exactly $3!$ podiums.

So the 60 podiums are just the teams, each counted 6 times. That means:

$$
\text{teams} = \frac{60}{6} = 10
$$

<visual name="podium-team"></visual>

Change the sliders and press **Pick another team**. The team always shows up the same number of times in the podium count. That number is $p!$.

### The formula, built step by step

1. Count with order: $A_n^p = \frac{n!}{(n-p)!}$.
2. Remove the order: divide by $p!$.

$$
C_n^p = \frac{n!}{p!\,(n-p)!}
$$

You will also see it written $\binom{n}{p}$, read "n choose p". It is the same number. Your course uses $C_n^p$ and calls it a *combinaison*.

### A quick test before using it

Ask: **if I swap two chosen people, do I get something different?**

- President and secretary: swapping changes the result. Order matters, so use $A_n^p$.
- Two members of a committee: swapping changes nothing. Order does not matter, so use $C_n^p$.

### A shortcut: in or out

Choosing 18 people from 20 sounds hard. But it is the same as choosing the 2 who stay out.

So $C_{20}^{18} = C_{20}^{2} = \frac{20 \times 19}{2} = 190$. In general, $C_n^p = C_n^{n-p}$.

### Pascal's triangle

Write the numbers $C_n^p$ in rows. Each number is the sum of the two numbers above it.

```text
n = 0:          1
n = 1:        1   1
n = 2:      1   2   1
n = 3:    1   3   3   1
n = 4:  1   4   6   4   1
```

Row 4 says $C_4^2 = 6$. Check it: from A, B, C, D the pairs are AB, AC, AD, BC, BD, CD. That is 6.

Why does adding work? Look at one person, Ali. A group either has Ali or it does not. Those two cases are the two numbers above.

### The binomial formula

The rows of the triangle are also the numbers in $(a+b)^n$. For example:

$$
(a+b)^2 = 1a^2 + 2ab + 1b^2
$$

The 1, 2, 1 is row 2. In general:

$$
(a+b)^n = \sum_{k=0}^{n} C_n^k \, a^k \, b^{n-k}
$$

A nice result: add up a whole row and you get $2^n$. Row 4 gives $1+4+6+4+1 = 16 = 2^4$. That is the number of subsets of a set with 4 elements.

### Sharing cards between players

Sometimes you split everything into named groups. Deal 32 cards to 4 players, 8 each.

1. Player 1 gets 8 of the 32 cards: $C_{32}^8$.
2. Player 2 gets 8 of the 24 left: $C_{24}^8$.
3. Player 3 gets 8 of the 16 left: $C_{16}^8$.
4. Player 4 gets the last 8: $C_8^8 = 1$.

Multiply and simplify. You get $\frac{32!}{8!\,8!\,8!\,8!}$.

### Mistakes students make

- Using $C_n^p$ for roles like captain and vice-captain. Those are ordered.
- Starting from a podium count and forgetting to divide by $p!$.

### In one sentence

A combination is an ordered count divided by $p!$, because each group shows up $p!$ times.

<details><summary>Check yourself: how many pairs can 6 students form?</summary>

A pair has no order, so $C_6^2 = \frac{6 \times 5}{2} = 15$.

</details>

## Key points

- No order: $C_n^p = \frac{n!}{p!\,(n-p)!} = \frac{A_n^p}{p!}$.
- $C_n^p = C_n^{n-p}$, and Pascal: $C_n^p = C_{n-1}^{p-1} + C_{n-1}^p$.
- $(a+b)^n = \sum_k C_n^k a^k b^{n-k}$.
- A set with $n$ elements has $2^n$ subsets.
- Split into groups of $n_1, \dots, n_k$: $\frac{n!}{n_1! \cdots n_k!}$.

## Cards

Q: Choose p from n, order does not matter?
A: $C_n^p = \frac{n!}{p!(n-p)!}$

Q: Link between $C_n^p$ and $A_n^p$?
A: $C_n^p = A_n^p / p!$

Q: Pascal's rule?
A: $C_n^p = C_{n-1}^{p-1} + C_{n-1}^p$

Q: Number of subsets of a set with n elements?
A: $2^n$

Q: Deal 32 cards to 4 players, 8 each?
A: $\frac{32!}{(8!)^4}$

combination :: a choice where order does not matter

## Quiz

### A lottery draws 6 numbers from 49, in no order. How many tickets?
- [ ] $A_{49}^6$
- [x] $C_{49}^6$
- [ ] $49^6$
> The order of the drawn numbers does not matter and numbers cannot repeat.

### What is $C_{10}^{8}$?
- [x] 45
- [ ] 90
- [ ] 80
> $C_{10}^{8} = C_{10}^{2} = \frac{10 \times 9}{2} = 45$.

### How many subsets does $\{1, 2, 3, 4, 5\}$ have?
- [ ] 10
- [ ] 25
- [x] 32
> $2^5 = 32$, counting the empty set and the full set.

## Practice

1. A committee of 4 is chosen from 6 women and 5 men. How many committees have exactly 2 women?
   <details><summary>Solution</summary>

   Choose the women, then the men: $C_6^2 \times C_5^2 = 15 \times 10 = 150$.

   </details>
2. Expand $(x+2)^3$.
   <details><summary>Solution</summary>

   Row 3 is 1, 3, 3, 1. So $x^3 + 3 \cdot 2x^2 + 3 \cdot 4x + 8 = x^3 + 6x^2 + 12x + 8$.

   </details>
