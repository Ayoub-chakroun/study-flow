---
id: predicate-logic
title: Predicate logic and translating sentences
lang: en
minutes: 25
tags: [logic, predicate, quantifiers, ai]
prereqs: [propositional-logic]
---

## Learn

### Why go beyond propositions

Propositional logic cannot say "all humans are mortal" or "somebody likes Marie". Predicate logic (first order) adds **objects**, **predicates** and **quantifiers**.

- **Constants** name objects: `jean`, `marie`, `L`.
- **Variables** stand for any object: `x`, `y`.
- **Predicates** are properties or relations: `Human(x)`, `Likes(x, y)`. The number of arguments is the **arity**.
- **Quantifiers:** `∀x` (for all x) and `∃x` (there exists an x).

### The two golden patterns

| Sentence form | Formula |
| --- | --- |
| Every H is M | ∀x (H(x) → M(x)) |
| Some H is M | ∃x (H(x) ∧ M(x)) |

Use **→ with ∀** and **∧ with ∃**. The mistakes `∀x (H(x) ∧ M(x))` (everything is a human) and `∃x (H(x) → M(x))` (true as soon as something is not human) are very common.

### Negation of quantifiers

- ¬∀x P(x) ≡ ∃x ¬P(x). "Not everyone likes it" means "someone does not".
- ¬∃x P(x) ≡ ∀x ¬P(x). "Nobody likes it" means "everyone dislikes it".

So:

- "No H is M": ∀x (H(x) → ¬M(x)), also ¬∃x (H(x) ∧ M(x)).
- "Some H is not M": ∃x (H(x) ∧ ¬M(x)).

### Order of quantifiers

`∀x ∃y Likes(x, y)`: everybody likes somebody (the person may differ for each x).

`∃y ∀x Likes(x, y)`: there is somebody whom everybody likes (one single y).

Swapping a ∀ and an ∃ changes the meaning. Two quantifiers of the same kind can be swapped.

### Worked translations (TD 1)

Predicates: `P(x, l)`: x speaks language l. `C(x, y)`: x communicates with y. `I(x)`: x is an interpreter.

| Sentence | Formula |
| --- | --- |
| Everyone speaks a language | ∀x ∃l P(x, l) |
| There is a universal language | ∃l ∀x P(x, l) |
| Someone speaks all languages | ∃x ∀l P(x, l) |
| A speaks all languages spoken by B | ∀l (P(B, l) → P(A, l)) |
| Everyone masters language L | ∀x P(x, L) |
| Any two persons have a language in common | ∀x ∀y ∃l (P(x, l) ∧ P(y, l)) |
| Two who communicate must share a language | ∀x ∀y (C(x, y) → ∃l (P(x, l) ∧ P(y, l))) |
| If there is an interpreter, any two can communicate | ∃i I(i) → ∀x ∀y C(x, y) |

With `Human(x)`, `Mortal(x)`: "All humans are mortal": ∀x (Human(x) → Mortal(x)). "A human is mortal": ∃x (Human(x) ∧ Mortal(x)). "All elephants have a trunk": ∀x (Elephant(x) → ∃y (Trunk(y) ∧ Has(x, y))).

### Reading formulas (TD exercise 8)

With `horse`, `dog`, `greyhound`, `rabbit` and `faster(x, y)`:

1. `∀x ∀y (horse(x) ∧ dog(y) → faster(x, y))`: every horse is faster than every dog.
2. `∃L (greyhound(L) ∧ ∀y (rabbit(y) → faster(L, y)))`: some greyhound is faster than every rabbit.
3. `∀x (greyhound(x) → dog(x))`: every greyhound is a dog.
4. `∀x ∀y ∀z (faster(x, y) ∧ faster(y, z) → faster(x, z))`: being faster is transitive.

With the facts that Harry is a horse and Ralph a rabbit, we can deduce more. Harry is faster than the greyhound (a dog), which is faster than Ralph. By transitivity, Harry is faster than Ralph.

## Learn (beginner)

### A classroom

"Every student has a pen" is a claim about all the students. You check each one. "There is a student with a pen" needs only one example. That is the whole idea of ∀ (check everyone) and ∃ (find one).

### Why → with ∀ and ∧ with ∃?

"Every student has a pen": for each person, **if** they are a student, they have a pen. Non-students do not matter, so we use "if". "There is a student with a pen": we need one person who is a student **and** has a pen. We must name both facts about the same person, so we use "and".

### The order matters

"Everyone has a mother" is fine: each person has their own mother. "There is someone who is everyone's mother" is absurd. Same words, different order of ∀ and ∃, very different meaning.

### Check yourself

How do you translate "some H is M"?

<details><summary>Answer</summary>

∃x (H(x) ∧ M(x)).

</details>

### In one sentence

Use ∀ with if-then, ∃ with and, and watch the order of the quantifiers.

## Key points

- Predicate logic adds objects, predicates and quantifiers to propositional logic.
- Every H is M: ∀x (H → M). Some H is M: ∃x (H ∧ M).
- ¬∀ becomes ∃¬, and ¬∃ becomes ∀¬.
- ∀x ∃y and ∃y ∀x are different.
- Define each predicate and its arity before translating.

## Cards

Q: How do you translate "all H are M"?
A: ∀x (H(x) → M(x)).

Q: How do you translate "some H is M"?
A: ∃x (H(x) ∧ M(x)).

Q: What is ¬∀x P(x) equivalent to?
A: ∃x ¬P(x).

Q: What is ¬∃x P(x) equivalent to?
A: ∀x ¬P(x).

Q: Difference between ∀x ∃y R(x, y) and ∃y ∀x R(x, y)?
A: The first: each x has some y (possibly different). The second: one single y works for all x.

Q: What is the arity of a predicate?
A: The number of its arguments.

Q: Translate "No H is M".
A: ∀x (H(x) → ¬M(x)), or ¬∃x (H(x) ∧ M(x)).

Q: Translate "some H is not M".
A: ∃x (H(x) ∧ ¬M(x)).

## Quiz

### "Some students are absent" is...
- [ ] ∃x (Student(x) → Absent(x))
- [x] ∃x (Student(x) ∧ Absent(x))
- [ ] ∀x (Student(x) ∧ Absent(x))
> ∃ goes with ∧.

### "Nobody likes spinach" is...
- [x] ¬∃x Likes(x, spinach)
- [ ] ∃x ¬Likes(x, spinach)
- [ ] ¬∀x Likes(x, spinach)
> The second means "someone does not like it".

### "There is a person who speaks all languages" is...
- [ ] ∀l ∃x P(x, l)
- [x] ∃x ∀l P(x, l)
- [ ] ∀x ∃l P(x, l)
> One person x, for all languages l.

## Practice

1. Translate with `Cites(x, y)`, `Phil(x)`, `Wrote(x, y)`: (a) A cites a philosopher. (b) A cites all philosophers. (c) Someone cites everybody. (d) Nobody cites everybody.
   <details><summary>Solution</summary>

   (a) ∃x (Phil(x) ∧ Cites(A, x)). (b) ∀x (Phil(x) → Cites(A, x)). (c) ∃x ∀y Cites(x, y). (d) ¬∃x ∀y Cites(x, y), which is also ∀x ∃y ¬Cites(x, y).

   </details>

2. Translate: "All men do not love Marie" in two ways (ambiguous).
   <details><summary>Solution</summary>

   Reading 1: no man loves Marie, ∀x (Man(x) → ¬Loves(x, marie)). Reading 2: not every man loves her, ¬∀x (Man(x) → Loves(x, marie)), which is ∃x (Man(x) ∧ ¬Loves(x, marie)).

   </details>

3. Give the translation of "if everybody loves Marie then she is happy".
   <details><summary>Solution</summary>

   ∀x Loves(x, marie) → Happy(marie). Notice that ∀ is only inside the condition.

   </details>
