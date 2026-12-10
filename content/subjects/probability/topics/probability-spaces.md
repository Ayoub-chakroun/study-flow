---
id: probability-spaces
title: Probability spaces and events
lang: en
minutes: 20
tags: [chapter-2]
prereqs: [counting-arrangements]
---

## Learn

Before computing any probability, you must say exactly what can happen. This topic gives the three objects every exercise starts with: $\Omega$, the events, and $P$.

### The universe $\Omega$

A **random experiment** is one whose result you cannot predict. The set of all its possible results is the universe, written $\Omega$.

| Experiment | $\Omega$ |
| --- | --- |
| Roll a die | $\{1, 2, 3, 4, 5, 6\}$ |
| Toss a coin | $\{H, T\}$ |
| Toss two coins | $\{HH, HT, TH, TT\}$ |
| Cars passing the ISIMM from 10h to 12h | $\mathbb{N}$ |
| Lifetime of a PC | $\mathbb{R}_+$ |

### Events

An **event** is a set of results, so a subset of $\Omega$. A single result $\omega$ is an *elementary event*.

- $\Omega$ is the **certain** event: it always happens.
- $\emptyset$ is the **impossible** event.
- "Get a multiple of 3" with a die is the event $A = \{3, 6\}$.

When $\Omega$ is finite or countable, every subset is an event. The set of events is then $\mathcal{P}(\Omega)$. Your course writes the set of events $\mathcal{F}$, and calls $(\Omega, \mathcal{F})$ a *probabilizable space*.

The set operations become logic:

| Set | Read it as |
| --- | --- |
| $A \cup B$ | A **or** B happens |
| $A \cap B$ | A **and** B happen |
| $\bar{A}$ | A does **not** happen |
| $A \setminus B = A \cap \bar{B}$ | A happens but not B |
| $A \cap B = \emptyset$ | A and B cannot happen together |

$\mathcal{F}$ is closed under these operations: if $A, B \in \mathcal{F}$ then $\bar{A}$, $A \cup B$, $A \cap B$ and $A \setminus B$ are in $\mathcal{F}$ too.

### The probability $P$

A probability is a function $P : \mathcal{F} \to [0, 1]$ with two rules:

1. $P(\Omega) = 1$.
2. If $A \cap B = \emptyset$, then $P(A \cup B) = P(A) + P(B)$.

The triple $(\Omega, \mathcal{F}, P)$ is a **probability space**.

### Properties you use all the time

All of them come from the two rules.

1. $P(\emptyset) = 0$.
2. $P(\bar{A}) = 1 - P(A)$.
3. If $B \subseteq A$, then $P(A \setminus B) = P(A) - P(B)$.
4. If $B \subseteq A$, then $P(B) \le P(A)$.
5. $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.

Property 5 removes $A \cap B$ once because $P(A) + P(B)$ counts it twice.

**Proof of 2.** $A$ and $\bar{A}$ are disjoint and $A \cup \bar{A} = \Omega$. So $P(A) + P(\bar{A}) = P(\Omega) = 1$.

### Equally likely results

If $\Omega$ is finite and every result has the same chance, then:

$$
P(A) = \frac{\#A}{\#\Omega}
$$

Your course calls this the *statistical frequency*. This is where the counting chapter comes in.

**Worked example.** Roll a die. $A$ = "get a multiple of 3" $= \{3, 6\}$. So $P(A) = \frac{2}{6} = \frac{1}{3}$.

<details><summary>Check yourself: P(A) = 0.5, P(B) = 0.4, P(A and B) = 0.1. What is P(A or B)?</summary>

$P(A \cup B) = 0.5 + 0.4 - 0.1 = 0.8$.

</details>

### Common mistakes

- Adding $P(A) + P(B)$ when $A$ and $B$ can happen together. Subtract $P(A \cap B)$.
- Using $\frac{\#A}{\#\Omega}$ when results are not equally likely. Two dice summed give 2 to 12, but 7 is much more likely than 2.
- Forgetting the complement. "At least one" is often $1 - P(\text{none})$.

## Learn (beginner)

### Step 1: list what can happen

Probability always starts with one question: **what are all the possible results?**

Roll a die. The results are 1, 2, 3, 4, 5, 6. We put them in a set and call it $\Omega$ (the Greek letter omega):

$$
\Omega = \{1, 2, 3, 4, 5, 6\}
$$

Think of $\Omega$ as the full menu. Nothing outside it can happen.

More examples:

- One coin: $\Omega = \{H, T\}$, for heads and tails.
- Two coins: $\Omega = \{HH, HT, TH, TT\}$. HT and TH are different, like two different coins.
- The lifetime of a PC in years: any number from 0 up, so $\Omega = \mathbb{R}_+$.

### Step 2: an event is a group of results

An event is just a question you can answer with yes or no after the roll. "Did I get an even number?" is an event. It is the group of results $\{2, 4, 6\}$.

So an event is a **subset** of $\Omega$. Two special ones:

- $\Omega$ itself always happens. It is the *certain* event.
- $\emptyset$, the empty set, never happens. It is the *impossible* event.

### Step 3: or, and, not

Events combine like words in a sentence. Take $A$ = "even" $= \{2, 4, 6\}$ and $B$ = "more than 3" $= \{4, 5, 6\}$.

- **A or B** is $A \cup B = \{2, 4, 5, 6\}$. Everything in at least one.
- **A and B** is $A \cap B = \{4, 6\}$. Only what is in both.
- **not A** is $\bar{A} = \{1, 3, 5\}$. Everything else on the menu.

### Step 4: give each event a number

A probability gives each event a number from 0 to 1. Only two rules:

1. Something on the menu always happens: $P(\Omega) = 1$.
2. If two events cannot happen together, add them: $P(A \cup B) = P(A) + P(B)$.

When all results are equally likely, a probability is just counting:

$$
P(A) = \frac{\text{results in } A}{\text{results in } \Omega}
$$

So $P(\text{even}) = \frac{3}{6} = \frac{1}{2}$.

### Two tricks that save time

**The "not" trick.** $A$ and "not $A$" share nothing and together they are everything. So:

$$
P(\bar{A}) = 1 - P(A)
$$

Use it when "not $A$" is easier to count. The chance of rolling at least one 6 in two rolls is $1 - P(\text{no } 6) = 1 - \frac{5}{6} \times \frac{5}{6} = \frac{11}{36}$.

**The "or" trick.** In our example, $P(A) = \frac{3}{6}$ and $P(B) = \frac{3}{6}$. Adding gives 1, which is wrong: 4 and 6 were counted twice. Remove them once:

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B) = \frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6}
$$

Check it with the list: $A \cup B = \{2, 4, 5, 6\}$, which is 4 results out of 6. It matches.

### Mistakes students make

- Forgetting to subtract the overlap in "or".
- Counting with $\frac{\#A}{\#\Omega}$ when results are not equally likely.

### In one sentence

List all results in $\Omega$, describe your event as a subset, then count or use the "not" and "or" tricks.

<details><summary>Check yourself: in a class, 30% play football, 20% play tennis and 10% play both. What share plays at least one?</summary>

$0.3 + 0.2 - 0.1 = 0.4$, so 40%.

</details>

## Key points

- $\Omega$ = all possible results; an event is a subset of $\Omega$.
- $P(\Omega) = 1$, and disjoint events add.
- $P(\bar{A}) = 1 - P(A)$ and $P(\emptyset) = 0$.
- $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- Equally likely results: $P(A) = \frac{\#A}{\#\Omega}$.

## Cards

Q: What is $\Omega$?
A: The set of all possible results of the experiment (the universe).

Q: $P(\bar{A})$?
A: $1 - P(A)$

Q: $P(A \cup B)$ in general?
A: $P(A) + P(B) - P(A \cap B)$

Q: The two rules of a probability?
A: $P(\Omega) = 1$, and $P(A \cup B) = P(A) + P(B)$ when $A \cap B = \emptyset$.

incompatible events :: events that cannot happen together, $A \cap B = \emptyset$

## Quiz

### Toss two coins. How many results are in $\Omega$?
- [ ] 2
- [ ] 3
- [x] 4
> HH, HT, TH, TT. HT and TH are different results.

### $P(A) = 0.7$. What is $P(\bar{A})$?
- [x] 0.3
- [ ] 0.7
- [ ] 1.7
> $P(\bar{A}) = 1 - 0.7$.

### $P(A) = 0.6$, $P(B) = 0.5$, $P(A \cup B) = 0.8$. What is $P(A \cap B)$?
- [ ] 0.1
- [x] 0.3
- [ ] 1.1
> $P(A \cap B) = 0.6 + 0.5 - 0.8$.

## Practice

1. Roll two dice. What is the probability that the sum is 7?
   <details><summary>Solution</summary>

   $\#\Omega = 36$ ordered pairs. Sum 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). So $\frac{6}{36} = \frac{1}{6}$.

   </details>
2. Prove that if $B \subseteq A$ then $P(B) \le P(A)$.
   <details><summary>Solution</summary>

   $A = B \cup (A \setminus B)$ with the two parts disjoint. So $P(A) = P(B) + P(A \setminus B) \ge P(B)$, because a probability is never negative.

   </details>
