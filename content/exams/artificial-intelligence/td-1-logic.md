---
id: ai-td1
subject: artificial-intelligence
type: past-exam
kind: td
year: 2026
session: TD 1
duration_min: 90
lang: fr
source: ISIMM, Fondements de l'IA, Série d'exercices n° 1 (logique des propositions et des prédicats) 2025/2026, Dr N. Haffar (selected exercises; the course gives no correction, answers written for this app)
---

## Terms

table de vérité :: truth table
valide / satisfiable / insatisfiable :: valid (tautology) / satisfiable / unsatisfiable (contradiction)
connecteur logique :: logical connective
implication / équivalence :: implication / equivalence
quantificateur universel / existentiel :: universal / existential quantifier
prédicat :: predicate
vocabulaire :: vocabulary (the list of atoms)
traduire :: to translate
énoncé :: statement
parler une langue :: to speak a language
interprète :: interpreter

### Exercice 1 : Tables de vérité
topics: [propositional-logic]

Évaluer les fonctions suivantes en dressant leurs tables de vérité : (1) [(P → Q) ∧ (¬P → Q)] ↔ Q ; (2) [(P → Q) ∧ (Q → M)] → (P → M) ; (3) (P → P) → P ; (4) P → (P → P) ; (5) (P → Q) ↔ (¬P → ¬Q) ; (6) (P ∧ ¬Q) ↔ (¬P ∨ Q) ; (7) (P ∧ Q) ↔ (Q ∧ P) ; (8) (P ∨ Q) → (Q ∨ P) ; (9) (P → Q) → [(P → R) ∧ (R → Q)] ; (10) [(P → R) ∧ (R → Q)] → (P → Q).

<details><summary>Solution</summary>

| # | Result | Reason |
| --- | --- | --- |
| 1 | valid | (¬P ∨ Q) ∧ (P ∨ Q) is Q, so Q ↔ Q |
| 2 | valid | transitivity of implication |
| 3 | satisfiable, not valid | P → P is always true, so the formula equals P |
| 4 | valid | P → P is true, so P → true is true |
| 5 | satisfiable, not valid | true when P and Q have the same value (rows TT and FF) |
| 6 | unsatisfiable | the two sides are always opposite |
| 7 | valid | commutativity of ∧ |
| 8 | valid | commutativity of ∨ |
| 9 | satisfiable, not valid | true in 6 of the 8 rows, false in the 2 rows below |
| 10 | valid | transitivity again |

For number 9, the formula is false in exactly two rows. With P = T, Q = T, R = F: P → Q is true but P → R is false, so the right side is false. With P = F, Q = F, R = T: P → Q is true but R → Q is false. In the other six rows it is true, so it is satisfiable and not valid.

Truth table for number 5:

| P | Q | P → Q | ¬P → ¬Q | result |
| --- | --- | --- | --- | --- |
| T | T | T | T | T |
| T | F | F | T | F |
| F | T | T | F | F |
| F | F | T | T | T |

</details>

### Exercice 2 : Logique des propositions
topics: [propositional-logic]

Vocabulaire : t (la musique est triste), r (la musique est rythmée), e (il écoute de la musique), d (il danse), b (il baille), j (il est joyeux). Traduire : (1) La musique n'est ni triste ni rythmée. (2) Il ne baille pas, il est même joyeux. (3) Quand il écoute de la musique rythmée, il est joyeux et il danse. (4) Il danse, sauf s'il n'est pas joyeux. (5) S'il danse en baillant, c'est qu'il n'est pas joyeux. (6) Il écoute en ce moment de la musique triste sans bailler. (7) S'il écoute de la musique et qu'il danse, c'est qu'il est joyeux.

<details><summary>Solution</summary>

1. ¬t ∧ ¬r
2. ¬b ∧ j
3. (e ∧ r) → (j ∧ d)
4. "d unless ¬j" means: if he is joyful, he dances. So j → d. (Another reading says he dances exactly when he is joyful: j ↔ d.)
5. (d ∧ b) → ¬j
6. e ∧ t ∧ ¬b
7. (e ∧ d) → j

</details>

### Exercice 3 : Logique des propositions (gènes)
topics: [propositional-logic]

Définir le vocabulaire et traduire : (1) Mon père et ma mère ont les yeux marrons et j'ai les yeux bleus. (2) J'ai les yeux bleus si et seulement si je porte le gène ABleu et le gène BBleu. (3) Je porte le gène ABleu si et seulement si ma mère le porte, et le gène BBleu si et seulement si mon père le porte. (4) Ma mère a les yeux marrons si elle porte le gène ABleu et le gène BMarron.

<details><summary>Solution</summary>

Vocabulary: pm (father has brown eyes), mm (mother has brown eyes), ib (I have blue eyes), ga (I carry gene ABleu), gb (I carry gene BBleu), mga (my mother carries ABleu), pgb (my father carries BBleu), mgm (my mother carries BMarron).

1. (pm ∧ mm) ∧ ib
2. ib ↔ (ga ∧ gb)
3. (ga ↔ mga) ∧ (gb ↔ pgb)
4. (mga ∧ mgm) → mm

</details>

### Exercice 4 : Logique des prédicats (syllogismes)
topics: [predicate-logic]

Traduire avec H(x) et M(x) : (1) Tout H est M. (2) Un H est M. (3) Un H n'est pas M. (4) Aucun H n'est M. (7) Si Jean est un homme, alors il est mortel. (9) Certains enfants ne sont pas malades. (10) Tous les éléphants ont une trompe.

<details><summary>Solution</summary>

1. ∀x (H(x) → M(x))
2. ∃x (H(x) ∧ M(x))
3. ∃x (H(x) ∧ ¬M(x))
4. ∀x (H(x) → ¬M(x)), also written ¬∃x (H(x) ∧ M(x))
7. H(jean) → M(jean)
9. ∃x (Enfant(x) ∧ ¬Malade(x))
10. ∀x (Elephant(x) → ∃y (Trompe(y) ∧ A(x, y)))

</details>

### Exercice 7 : Prédicats, les langues
topics: [predicate-logic]

Avec P(x, l) : x parle la langue l, et C(x, y) : x communique avec y, traduire : (1) Chacun parle une langue. (3) Il existe une langue universelle. (4) Il existe une personne qui parle toutes les langues. (5) A parle toutes les langues parlées par B. (7) Tout le monde maîtrise la langue L. (8) Deux individus quelconques ont toujours une langue en commun. (9) Deux individus qui se communiquent ont forcément une langue en commun. (10) S'il existe un interprète, alors deux individus peuvent se communiquer.

<details><summary>Solution</summary>

1. ∀x ∃l P(x, l)
3. ∃l ∀x P(x, l)
4. ∃x ∀l P(x, l)
5. ∀l (P(B, l) → P(A, l))
7. ∀x P(x, L)
8. ∀x ∀y ∃l (P(x, l) ∧ P(y, l))
9. ∀x ∀y (C(x, y) → ∃l (P(x, l) ∧ P(y, l)))
10. With an extra predicate I(i) (i is an interpreter): (∃i I(i)) → ∀x ∀y C(x, y)

</details>

### Exercice 8 : Lecture de formules
topics: [predicate-logic]

Avec chien, cheval, lévrier, lapin (arité 1), plus(x, y) (x plus rapide que y), H (Harry) et R (Ralph), mettre en langage naturel : (1) ∀x∀y (cheval(x) ∧ chien(y) ⇒ plus(x, y)) ; (2) ∃L (lévrier(L) ∧ ∀y (lapin(y) ⇒ plus(L, y))) ; (3) ∀x (lévrier(x) ⇒ chien(x)) ; (4) cheval(H) ; (5) lapin(R) ; (6) ∀x∀y∀z (plus(x, y) ∧ plus(y, z) ⇒ plus(x, z)).

<details><summary>Solution</summary>

1. Every horse is faster than every dog.
2. There is a greyhound that is faster than every rabbit.
3. Every greyhound is a dog.
4. Harry is a horse.
5. Ralph is a rabbit.
6. "Faster than" is transitive.

Consequence: Harry (a horse) is faster than any greyhound (a dog) by 1 and 3. By 2 there is a greyhound L faster than Ralph. By 6, Harry is faster than Ralph: plus(H, R).

</details>
