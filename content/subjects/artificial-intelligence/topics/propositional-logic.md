---
id: propositional-logic
title: Propositional logic and truth tables
lang: en
minutes: 25
tags: [logic, propositional, truth-table, ai]
prereqs: [ai-foundations]
---

## Learn

### Syntax

Propositional logic (order 0) talks about statements that are true or false. **Atoms** are letters such as `P`, `Q`, `t`. We build **formulas** with connectives:

| Symbol | Name | Reads |
| --- | --- | --- |
| ¬P | negation | not P |
| P ∧ Q | conjunction | P and Q |
| P ∨ Q | disjunction | P or Q (or both) |
| P → Q | implication | if P then Q |
| P ↔ Q | equivalence | P if and only if Q |

The implication P → Q is false in **one** case only: P true and Q false. It is equivalent to ¬P ∨ Q.

### Semantics

An **interpretation** gives a truth value to every atom. A truth table lists all 2^n interpretations for n atoms. A formula is:

- **valid** (a tautology) if it is true in all interpretations;
- **satisfiable** if it is true in at least one;
- **unsatisfiable** (a contradiction) if it is true in none.

`F` is a **logical consequence** of a set of formulas when every interpretation that makes all of them true also makes `F` true. Equivalently, `A → F` is valid (for a single hypothesis A).

### Useful equivalences

- `P → Q ≡ ¬P ∨ Q`
- `¬(P ∧ Q) ≡ ¬P ∨ ¬Q` and `¬(P ∨ Q) ≡ ¬P ∧ ¬Q` (De Morgan)
- `P → Q ≡ ¬Q → ¬P` (contrapositive)
- `P ↔ Q ≡ (P → Q) ∧ (Q → P)`

### Normal forms

A formula is in **CNF** (conjunctive normal form) if it is an AND of clauses, where each clause is an OR of literals. A **DNF** is an OR of ANDs. To get a CNF: remove ↔ and →, push negations inwards with De Morgan, then distribute ∨ over ∧.

Example: `P → (Q ∧ R)` becomes `¬P ∨ (Q ∧ R)`, then `(¬P ∨ Q) ∧ (¬P ∨ R)`.

### Translating sentences

Choose a vocabulary, one letter per simple statement, then translate the connectives.

- "neither A nor B": `¬A ∧ ¬B`
- "A unless B": `¬B → A`
- "A only if B": `A → B`
- "A, but B": `A ∧ B`

### Worked example: TD 1, exercise 1

All ten formulas of the TD, classified with truth tables (P, Q, M):

| # | Formula | Result |
| --- | --- | --- |
| 1 | [(P → Q) ∧ (¬P → Q)] ↔ Q | valid |
| 2 | [(P → Q) ∧ (Q → M)] → (P → M) | valid (transitivity) |
| 3 | (P → P) → P | satisfiable only, same as P |
| 4 | P → (P → P) | valid |
| 5 | (P → Q) ↔ (¬P → ¬Q) | satisfiable only, true when P and Q have the same value |
| 6 | (P ∧ ¬Q) ↔ (¬P ∨ Q) | unsatisfiable |
| 7 | (P ∧ Q) ↔ (Q ∧ P) | valid (commutativity) |
| 8 | (P ∨ Q) → (Q ∨ P) | valid |
| 9 | (P → Q) → [(P → R) ∧ (R → Q)] | satisfiable only (true in 6 of 8 rows) |
| 10 | [(P → R) ∧ (R → Q)] → (P → Q) | valid |

Detail for number 1: P → Q is ¬P ∨ Q, and ¬P → Q is P ∨ Q. Their conjunction is (¬P ∨ Q) ∧ (P ∨ Q), which equals Q. So the formula is Q ↔ Q, always true.

Number 6: (P ∧ ¬Q) is the exact negation of (¬P ∨ Q), so they always have opposite values and the equivalence is never true.

| P | Q | P → Q | ¬P → ¬Q | formula 5 |
| --- | --- | --- | --- | --- |
| T | T | T | T | T |
| T | F | F | T | F |
| F | T | T | F | F |
| F | F | T | T | T |

## Learn (beginner)

### Light switches

Think of each atom as a switch: on (true) or off (false). A formula is a rule about the switches. A truth table tries every combination of switches, like testing every way to flip them.

### The promise: P → Q

"If it rains, I take an umbrella." When is the promise broken? Only if it rains and I do not take an umbrella. If it does not rain, I can do anything and the promise is still kept. So P → Q is false only when P is true and Q is false.

### Valid, satisfiable, unsatisfiable

- Valid: always true, like "it rains or it does not rain".
- Satisfiable: true for some switch settings.
- Unsatisfiable: never true, like "it rains and it does not rain".

### Check yourself

What is a valid formula?

<details><summary>Answer</summary>

One that is true in every interpretation (a tautology).

</details>

### In one sentence

A truth table tests a formula on every combination of true and false, and tells you if it is always, sometimes or never true.

## Key points

- Connectives: ¬, ∧, ∨, →, ↔. P → Q is false only for P true, Q false.
- Valid = always true, satisfiable = sometimes, unsatisfiable = never.
- A truth table has 2^n rows for n atoms.
- P → Q ≡ ¬P ∨ Q. The contrapositive is ¬Q → ¬P.
- CNF: AND of ORs. Build it with De Morgan and distribution.

## Cards

Q: When is P → Q false?
A: Only when P is true and Q is false.

Q: What is a valid formula?
A: One that is true in every interpretation (a tautology).

Q: What is an unsatisfiable formula?
A: One that is false in every interpretation (a contradiction).

Q: How many rows does a truth table have for 4 atoms?
A: 2^4 = 16.

Q: P → Q is equivalent to which disjunction?
A: ¬P ∨ Q.

Q: State De Morgan's laws.
A: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q and ¬(P ∨ Q) ≡ ¬P ∧ ¬Q.

Q: What is the contrapositive of P → Q?
A: ¬Q → ¬P, which is equivalent to it.

Q: What is a CNF?
A: A conjunction of clauses, each clause being a disjunction of literals.

Q: When is F a logical consequence of A?
A: When every interpretation that makes A true also makes F true.

## Quiz

### Which formula is valid?
- [ ] P ∧ ¬P
- [x] (P → Q) ∨ (Q → P)
- [ ] P → ¬P
> In any row either P → Q or Q → P holds.

### What is ¬(P ∨ Q)?
- [ ] ¬P ∨ ¬Q
- [x] ¬P ∧ ¬Q
- [ ] ¬P → ¬Q
> De Morgan.

### The formula (P → Q) ∧ P ∧ ¬Q is...
- [ ] Valid
- [ ] Satisfiable and not valid
- [x] Unsatisfiable
> P and P → Q force Q, which contradicts ¬Q.

## Practice

1. Translate with t (music is sad), r (music is rhythmic), e (he listens to music), d (he dances), b (he yawns), j (he is happy): (a) The music is neither sad nor rhythmic. (b) He does not yawn, he is even happy. (c) When he listens to rhythmic music he is happy and dances. (d) If he dances while yawning, he is not happy. (e) He is listening to sad music without yawning.
   <details><summary>Solution</summary>

   (a) ¬t ∧ ¬r. (b) ¬b ∧ j. (c) (e ∧ r) → (j ∧ d). (d) (d ∧ b) → ¬j. (e) e ∧ t ∧ ¬b.

   </details>

2. Put `(P ∨ Q) → R` in CNF.
   <details><summary>Solution</summary>

   Remove the implication: ¬(P ∨ Q) ∨ R. De Morgan: (¬P ∧ ¬Q) ∨ R. Distribute: (¬P ∨ R) ∧ (¬Q ∨ R).

   </details>

3. Show that {P → Q, Q → R} has P → R as a logical consequence.
   <details><summary>Solution</summary>

   Suppose P → Q and Q → R are true and P is true. Then Q is true, and then R is true. So whenever both hypotheses hold, P → R holds (it is false only if P is true and R false, which we just excluded). Equivalently, the formula [(P → Q) ∧ (Q → R)] → (P → R) is valid, as in the table above.

   </details>
