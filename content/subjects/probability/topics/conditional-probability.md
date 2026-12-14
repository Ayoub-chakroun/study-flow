---
id: conditional-probability
title: Conditional probability, Bayes and independence
lang: en
minutes: 30
tags: [chapter-3]
prereqs: [probability-spaces]
---

## Learn

A conditional probability answers one question: **how does a probability change once I know something extra?**

It leads to the three tools of this chapter. They are the total probability formula, Bayes' formula, and independence.

### Definition

Let $H$ be an event with $P(H) \neq 0$. The probability of $A$ given $H$ (*sachant H*) is:

$$
P(A \mid H) = \frac{P(A \cap H)}{P(H)}
$$

**Why this formula.** A tennis federation has $N$ members, $N_H$ of them men. $N_{G \cap H}$ are left-handed men. Pick a member at random. Knowing the person is a man, the chance they are left-handed is:

$$
\frac{N_{G \cap H}}{N_H} = \frac{N \, P(G \cap H)}{N \, P(H)} = \frac{P(G \cap H)}{P(H)}
$$

Knowing $H$ shrinks the universe to $H$. You count only inside it.

$P(\cdot \mid H)$ is itself a probability. So every rule still holds, for example $P(\bar{A} \mid H) = 1 - P(A \mid H)$.

### The multiplication rule

Turn the definition around:

$$
P(A \cap H) = P(A \mid H)\, P(H)
$$

**Worked example.** An urn holds $r$ red and $v$ green balls. You draw two, one after the other, without putting the first back. $R_i$ = "red at draw $i$".

1. $P(R_1) = \frac{r}{r+v}$.
2. After a red, one red is gone: $P(R_2 \mid R_1) = \frac{r-1}{r+v-1}$.
3. So $P(R_1 \cap R_2) = \frac{r}{r+v} \cdot \frac{r-1}{r+v-1}$.

### Total probability formula

A **partition** of $\Omega$ (*système complet d'événements*) is a family $(H_i)$ of non-empty events that never overlap and together cover $\Omega$. Then for any event $A$:

$$
P(A) = \sum_i P(A \mid H_i)\, P(H_i)
$$

You split $A$ into the pieces $A \cap H_i$ and add them. A tree shows it well:

<figure class="fig">
<svg viewBox="0 0 340 277" role="img" aria-label="Tree for drawing two balls without replacement">
<circle class="f-p" cx="170" cy="30" r="28"/>
<text class="f-s f-ink f-b" x="170" y="34.9">Start</text>
<rect class="f-a" x="6" y="112" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="133.4">R1: red first</text>
<rect class="f-a" x="174" y="112" width="160" height="50" rx="6"/>
<text class="f-s f-ink" x="254" y="133.4">not R1: green</text>
<text class="f-s f-ink" x="254" y="150.4">first</text>
<path class="f-line" d="M150.0,50.0 L105.6,105.0"/>
<polygon class="f-head" points="100.0,112.0 102.2,99.7 111.6,107.2"/>
<path class="f-line" d="M190.0,50.0 L234.4,105.0"/>
<polygon class="f-head" points="240.0,112.0 228.4,107.2 237.8,99.7"/>
<text class="f-c f-acc f-halo" x="112" y="86.0">r/(r+v)</text>
<text class="f-c f-acc f-halo" x="228" y="86.0">v/(r+v)</text>
<rect class="f-g" x="6" y="240" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="261.4">red second</text>
<rect class="f-g" x="174" y="240" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="254" y="261.4">red second</text>
<path class="f-line" d="M86.0,145.0 L86.0,231.0"/>
<polygon class="f-head" points="86.0,240.0 80.0,229.0 92.0,229.0"/>
<path class="f-line" d="M254.0,162.0 L254.0,231.0"/>
<polygon class="f-head" points="254.0,240.0 248.0,229.0 260.0,229.0"/>
<text class="f-c f-acc f-halo" x="86" y="206.0">(r-1)/(r+v-1)</text>
<text class="f-c f-acc f-halo" x="254" y="206.0">r/(r+v-1)</text>
</svg>
</figure>

Multiply along each branch, then add the branches that end in "red second":

$$
P(R_2) = \frac{r}{r+v} \cdot \frac{r-1}{r+v-1} + \frac{v}{r+v} \cdot \frac{r}{r+v-1} = \frac{r}{r+v}
$$

The second draw has the same chance as the first. That surprises many students.

### Bayes' formula

Bayes reverses a condition. You know $P(A \mid H_j)$ and want $P(H_j \mid A)$:

$$
P(H_j \mid A) = \frac{P(A \mid H_j)\, P(H_j)}{\sum_i P(A \mid H_i)\, P(H_i)}
$$

The bottom is just $P(A)$, from the total probability formula.

**Worked example (from the course).** A multiple-choice test has $m$ answers per question. A student knows the answer with probability $p$; otherwise they guess at random. They answered correctly. What is the chance they really knew?

- $B$ = "knows the answer": $P(B) = p$.
- $A$ = "answers correctly": $P(A \mid B) = 1$ and $P(A \mid \bar{B}) = \frac{1}{m}$.
- Total probability: $P(A) = p + \frac{1}{m}(1 - p)$.
- Bayes: $P(B \mid A) = \dfrac{p}{p + \frac{1}{m}(1-p)}$.

With $p = 0.6$ and $m = 4$: $P(B \mid A) = \frac{0.6}{0.7} \approx 0.857$.

<visual name="guess-crowd"></visual>

### Independence

$A$ and $B$ are **independent** when:

$$
P(A \cap B) = P(A)\, P(B)
$$

When $P(A) \neq 0$ and $P(B) \neq 0$, this is the same as $P(A \mid B) = P(A)$, and as $P(B \mid A) = P(B)$. Knowing one tells you nothing about the other.

**Example.** Roll two dice. "First is even" and "second is 6" are independent: $\frac{1}{2} \cdot \frac{1}{6} = \frac{3}{36}$, which is the direct count.

<details><summary>Check yourself: an urn has 3 red and 2 green. Draw 2 without replacement. Chance both are red?</summary>

$\frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10}$.

</details>

### Common mistakes

- Mixing up $P(A \mid B)$ and $P(B \mid A)$. A positive test given illness is not illness given a positive test.
- Calling disjoint events independent. If $A \cap B = \emptyset$ with $P(A), P(B) > 0$, then $P(A \cap B) = 0 \neq P(A)P(B)$. They are strongly dependent.
- Forgetting a branch in the total probability formula. The $H_i$ must cover all of $\Omega$.

## Learn (beginner)

### New information changes the odds

Your friend rolls a die and hides it. The chance it shows 6 is $\frac{1}{6}$.

Now they say: "It's an even number." Only 2, 4, 6 are left. The chance of 6 is now $\frac{1}{3}$.

That is a conditional probability. You learned something, so the menu of possible results got smaller.

### The formula is just "count inside the new menu"

Write $H$ for what you learned ("even") and $A$ for what you want ("6"). Inside $H$, you look at the part where $A$ also happens:

$$
P(A \mid H) = \frac{P(A \cap H)}{P(H)} = \frac{1/6}{3/6} = \frac{1}{3}
$$

Read $P(A \mid H)$ as "the chance of $A$, **knowing** $H$". In French, *sachant H*.

### Draws one after another

A bag has 3 red and 2 green balls. You pull one, keep it, then pull another. What is the chance both are red?

1. First red: 3 red out of 5 balls, so $\frac{3}{5}$.
2. Second red, **knowing** the first was red: 2 red left out of 4, so $\frac{2}{4}$.
3. Both: multiply, $\frac{3}{5} \times \frac{2}{4} = \frac{6}{20} = \frac{3}{10}$.

This is the multiplication rule: $P(A \cap H) = P(A \mid H) \times P(H)$.

### Trees: draw every path

When the first step can go several ways, draw a tree.

<figure class="fig">
<svg viewBox="0 0 340 277" role="img" aria-label="Tree with 3 red and 2 green balls">
<circle class="f-p" cx="170" cy="30" r="28"/>
<text class="f-s f-ink f-b" x="170" y="34.9">Start</text>
<rect class="f-a" x="6" y="112" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="133.4">Red first</text>
<rect class="f-a" x="174" y="112" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="254" y="133.4">Green first</text>
<path class="f-line" d="M150.0,50.0 L105.6,105.0"/>
<polygon class="f-head" points="100.0,112.0 102.2,99.7 111.6,107.2"/>
<path class="f-line" d="M190.0,50.0 L234.4,105.0"/>
<polygon class="f-head" points="240.0,112.0 228.4,107.2 237.8,99.7"/>
<text class="f-c f-acc f-halo" x="112" y="86.0">3/5</text>
<text class="f-c f-acc f-halo" x="228" y="86.0">2/5</text>
<rect class="f-g" x="6" y="240" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="86" y="261.4">Red second</text>
<rect class="f-g" x="174" y="240" width="160" height="33" rx="6"/>
<text class="f-s f-ink" x="254" y="261.4">Red second</text>
<path class="f-line" d="M86.0,145.0 L86.0,231.0"/>
<polygon class="f-head" points="86.0,240.0 80.0,229.0 92.0,229.0"/>
<path class="f-line" d="M254.0,145.0 L254.0,231.0"/>
<polygon class="f-head" points="254.0,240.0 248.0,229.0 260.0,229.0"/>
<text class="f-c f-acc f-halo" x="86" y="197.5">2/4</text>
<text class="f-c f-acc f-halo" x="254" y="197.5">3/4</text>
</svg>
</figure>

What is the chance the **second** ball is red? Two paths end there. Multiply along each path, then add the paths:

$$
\frac{3}{5} \times \frac{2}{4} + \frac{2}{5} \times \frac{3}{4} = \frac{6}{20} + \frac{6}{20} = \frac{3}{5}
$$

That is the total probability formula. It is just "add up every path that leads to what you want".

### Bayes: going backwards

Now the famous question. A test has 4 answers per question. A student knows 60% of the answers and guesses the rest. They got a question right. Did they really know it?

Think with 100 students instead of formulas:

- 60 know the answer, and all 60 answer right.
- 40 guess. One in 4 guesses right, so 10 answer right.
- So 70 answered right, and 60 of them knew.

The answer is $\frac{60}{70} \approx 86\%$. Play with it below.

<visual name="guess-crowd"></visual>

Lower the number who know. Watch how the lucky guessers take a bigger share of the right answers.

Bayes' formula does exactly this count:

$$
P(\text{knew} \mid \text{right}) = \frac{P(\text{right} \mid \text{knew})\, P(\text{knew})}{P(\text{right})} = \frac{1 \times 0.6}{0.7}
$$

### Independence: when knowing changes nothing

Sometimes the news is useless. Roll two dice. Knowing the first is even does not change the chance that the second is a 6.

Then $P(A \mid B) = P(A)$, and the rule becomes simple:

$$
P(A \cap B) = P(A) \times P(B)
$$

That equation is the test for independence. If it holds, the events are independent.

### Mistakes students make

- Swapping the condition. "Right, knowing they knew" is 100%. "Knew, knowing they were right" is 86%.
- Thinking "cannot happen together" means independent. It is the opposite: if one happens, the other surely did not.

### In one sentence

Knowing $H$ shrinks the menu to $H$, trees add up the paths, and Bayes counts how many of the "yes" cases came from each cause.

<details><summary>Check yourself: same test, but the student knows only 20%. Chance they knew, given a right answer?</summary>

Out of 100: 20 know and answer right, 80 guess and 20 get lucky. So $\frac{20}{40} = 50\%$.

</details>

## Key points

- $P(A \mid H) = \frac{P(A \cap H)}{P(H)}$, and $P(A \cap H) = P(A \mid H)\,P(H)$.
- Total probability: $P(A) = \sum_i P(A \mid H_i)\,P(H_i)$ over a partition.
- Bayes: $P(H_j \mid A) = \frac{P(A \mid H_j)\,P(H_j)}{P(A)}$.
- Independent: $P(A \cap B) = P(A)\,P(B)$.
- Disjoint is not independent.

## Cards

Q: Definition of $P(A \mid H)$?
A: $\frac{P(A \cap H)}{P(H)}$, with $P(H) \neq 0$

Q: Total probability formula?
A: $P(A) = \sum_i P(A \mid H_i)\,P(H_i)$ for a partition $(H_i)$

Q: Bayes' formula?
A: $P(H_j \mid A) = \frac{P(A \mid H_j)\,P(H_j)}{\sum_i P(A \mid H_i)\,P(H_i)}$

Q: When are A and B independent?
A: $P(A \cap B) = P(A)\,P(B)$

système complet d'événements :: partition of $\Omega$: non-empty, pairwise disjoint events that cover $\Omega$

## Quiz

### $P(A \cap B) = 0.2$ and $P(B) = 0.5$. What is $P(A \mid B)$?
- [ ] 0.1
- [x] 0.4
- [ ] 0.7
> $0.2 / 0.5 = 0.4$.

### $A$ and $B$ are independent, $P(A) = 0.3$, $P(B) = 0.5$. What is $P(A \cap B)$?
- [x] 0.15
- [ ] 0.8
- [ ] 0.2
> Independent, so multiply.

### Two disjoint events with positive probabilities are...
- [ ] always independent
- [x] never independent
- [ ] independent only if equally likely
> $P(A \cap B) = 0$ but $P(A)P(B) > 0$.

## Practice

1. 1% of people have a disease. A test catches 95% of sick people but also flags 5% of healthy ones. Someone tests positive. Chance they are sick?
   <details><summary>Solution</summary>

   $P(+) = 0.95 \times 0.01 + 0.05 \times 0.99 = 0.059$. Bayes: $P(\text{sick} \mid +) = \frac{0.0095}{0.059} \approx 0.16$. Only 16%, because healthy people are so many more.

   </details>
2. Show that the second draw in the urn example has probability $\frac{r}{r+v}$.
   <details><summary>Solution</summary>

   $P(R_2) = \frac{r(r-1) + vr}{(r+v)(r+v-1)} = \frac{r(r+v-1)}{(r+v)(r+v-1)} = \frac{r}{r+v}$.

   </details>
