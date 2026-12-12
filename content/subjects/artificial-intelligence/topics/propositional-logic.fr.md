---
id: propositional-logic
title: Logique des propositions et tables de vérité
lang: fr
---

## Learn

### Syntaxe

La logique des propositions (d'ordre 0) parle d'énoncés vrais ou faux. Les **atomes** sont des lettres comme `P`, `Q`, `t`. On construit des **formules** avec des connecteurs :

| Symbole | Nom | Se lit |
| --- | --- | --- |
| ¬P | négation | non P |
| P ∧ Q | conjonction | P et Q |
| P ∨ Q | disjonction | P ou Q (ou les deux) |
| P → Q | implication | si P alors Q |
| P ↔ Q | équivalence | P si et seulement si Q |

L'implication P → Q n'est fausse que dans **un seul** cas : P vrai et Q faux. Elle est équivalente à ¬P ∨ Q.

### Sémantique

Une **interprétation** donne une valeur de vérité à chaque atome. Une table de vérité liste les 2^n interprétations pour n atomes. Une formule est :

- **valide** (une tautologie) si elle est vraie dans toutes les interprétations ;
- **satisfiable** si elle est vraie dans au moins une ;
- **insatisfiable** (une contradiction) si elle n'est vraie dans aucune.

`F` est une **conséquence logique** d'un ensemble de formules quand toute interprétation qui les rend toutes vraies rend aussi `F` vraie. De façon équivalente, `A → F` est valide (pour une seule hypothèse A).

### Équivalences utiles

- `P → Q ≡ ¬P ∨ Q`
- `¬(P ∧ Q) ≡ ¬P ∨ ¬Q` et `¬(P ∨ Q) ≡ ¬P ∧ ¬Q` (De Morgan)
- `P → Q ≡ ¬Q → ¬P` (contraposée)
- `P ↔ Q ≡ (P → Q) ∧ (Q → P)`

### Formes normales

Une formule est en **FNC** (forme normale conjonctive) si c'est un ET de clauses, où chaque clause est un OU de littéraux. Une **FND** est un OU de ET. Pour obtenir une FNC : supprimer ↔ et →, faire entrer les négations avec De Morgan, puis distribuer ∨ sur ∧.

Exemple : `P → (Q ∧ R)` devient `¬P ∨ (Q ∧ R)`, puis `(¬P ∨ Q) ∧ (¬P ∨ R)`.

### Traduire des phrases

On choisit un vocabulaire, une lettre par énoncé simple, puis on traduit les connecteurs.

- « ni A ni B » : `¬A ∧ ¬B`
- « A sauf si B » : `¬B → A`
- « A seulement si B » : `A → B`
- « A, mais B » : `A ∧ B`

### Exemple détaillé : TD 1, exercice 1

Les dix formules du TD, classées avec des tables de vérité (P, Q, M) :

| # | Formule | Résultat |
| --- | --- | --- |
| 1 | [(P → Q) ∧ (¬P → Q)] ↔ Q | valide |
| 2 | [(P → Q) ∧ (Q → M)] → (P → M) | valide (transitivité) |
| 3 | (P → P) → P | seulement satisfiable, équivaut à P |
| 4 | P → (P → P) | valide |
| 5 | (P → Q) ↔ (¬P → ¬Q) | seulement satisfiable, vraie quand P et Q ont la même valeur |
| 6 | (P ∧ ¬Q) ↔ (¬P ∨ Q) | insatisfiable |
| 7 | (P ∧ Q) ↔ (Q ∧ P) | valide (commutativité) |
| 8 | (P ∨ Q) → (Q ∨ P) | valide |
| 9 | (P → Q) → [(P → R) ∧ (R → Q)] | seulement satisfiable (vraie dans 6 lignes sur 8) |
| 10 | [(P → R) ∧ (R → Q)] → (P → Q) | valide |

Détail pour le numéro 1 : P → Q est ¬P ∨ Q, et ¬P → Q est P ∨ Q. Leur conjonction est (¬P ∨ Q) ∧ (P ∨ Q), qui vaut Q. Donc la formule est Q ↔ Q, toujours vraie.

Numéro 6 : (P ∧ ¬Q) est exactement la négation de (¬P ∨ Q), donc elles ont toujours des valeurs opposées et l'équivalence n'est jamais vraie.

| P | Q | P → Q | ¬P → ¬Q | formule 5 |
| --- | --- | --- | --- | --- |
| V | V | V | V | V |
| V | F | F | V | F |
| F | V | V | F | F |
| F | F | V | V | V |

## Learn (beginner)

### Des interrupteurs

Vois chaque atome comme un interrupteur : allumé (vrai) ou éteint (faux). Une formule est une règle sur les interrupteurs. Une table de vérité essaie toutes les combinaisons d'interrupteurs, comme tester toutes les façons de les basculer.

### La promesse : P → Q

« S'il pleut, je prends un parapluie. » Quand la promesse est-elle rompue ? Seulement s'il pleut et que je ne prends pas de parapluie. S'il ne pleut pas, je peux faire n'importe quoi et la promesse est quand même tenue. Donc P → Q n'est faux que quand P est vrai et Q faux.

### Valide, satisfiable, insatisfiable

- Valide : toujours vraie, comme « il pleut ou il ne pleut pas ».
- Satisfiable : vraie pour certains réglages des interrupteurs.
- Insatisfiable : jamais vraie, comme « il pleut et il ne pleut pas ».

### Vérifie-toi

Qu'est-ce qu'une formule valide ?

<details><summary>Réponse</summary>

Une formule vraie dans toutes les interprétations (une tautologie).

</details>

### En une phrase

Une table de vérité teste une formule sur toutes les combinaisons de vrai et faux, et dit si elle est toujours, parfois ou jamais vraie.

## Key points

- Connecteurs : ¬, ∧, ∨, →, ↔. P → Q n'est faux que pour P vrai, Q faux.
- Valide = toujours vraie, satisfiable = parfois, insatisfiable = jamais.
- Une table de vérité a 2^n lignes pour n atomes.
- P → Q ≡ ¬P ∨ Q. La contraposée est ¬Q → ¬P.
- FNC : un ET de OU. On la construit avec De Morgan et la distributivité.

## Cards

Q: Quand P → Q est-il faux ?
A: Seulement quand P est vrai et Q est faux.

Q: Qu'est-ce qu'une formule valide ?
A: Une formule vraie dans toutes les interprétations (une tautologie).

Q: Qu'est-ce qu'une formule insatisfiable ?
A: Une formule fausse dans toutes les interprétations (une contradiction).

Q: Combien de lignes a une table de vérité pour 4 atomes ?
A: 2^4 = 16.

Q: À quelle disjonction P → Q est-il équivalent ?
A: ¬P ∨ Q.

Q: Énonce les lois de De Morgan.
A: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q et ¬(P ∨ Q) ≡ ¬P ∧ ¬Q.

Q: Quelle est la contraposée de P → Q ?
A: ¬Q → ¬P, qui lui est équivalente.

Q: Qu'est-ce qu'une FNC ?
A: Une conjonction de clauses, chaque clause étant une disjonction de littéraux.

Q: Quand F est-elle une conséquence logique de A ?
A: Quand toute interprétation qui rend A vraie rend aussi F vraie.

## Quiz

### Quelle formule est valide ?
- [ ] P ∧ ¬P
- [x] (P → Q) ∨ (Q → P)
- [ ] P → ¬P
> Dans chaque ligne, P → Q ou Q → P est vrai.

### Que vaut ¬(P ∨ Q) ?
- [ ] ¬P ∨ ¬Q
- [x] ¬P ∧ ¬Q
- [ ] ¬P → ¬Q
> De Morgan.

### La formule (P → Q) ∧ P ∧ ¬Q est...
- [ ] Valide
- [ ] Satisfiable et non valide
- [x] Insatisfiable
> P et P → Q imposent Q, ce qui contredit ¬Q.

## Practice

1. Traduis avec t (la musique est triste), r (la musique est rythmée), e (il écoute de la musique), d (il danse), b (il bâille), j (il est joyeux) : (a) La musique n'est ni triste ni rythmée. (b) Il ne bâille pas, il est même joyeux. (c) Quand il écoute une musique rythmée, il est joyeux et il danse. (d) S'il danse en bâillant, il n'est pas joyeux. (e) Il écoute une musique triste sans bâiller.
   <details><summary>Solution</summary>

   (a) ¬t ∧ ¬r. (b) ¬b ∧ j. (c) (e ∧ r) → (j ∧ d). (d) (d ∧ b) → ¬j. (e) e ∧ t ∧ ¬b.

   </details>

2. Mets `(P ∨ Q) → R` en FNC.
   <details><summary>Solution</summary>

   On supprime l'implication : ¬(P ∨ Q) ∨ R. De Morgan : (¬P ∧ ¬Q) ∨ R. On distribue : (¬P ∨ R) ∧ (¬Q ∨ R).

   </details>

3. Montre que P → R est une conséquence logique de {P → Q, Q → R}.
   <details><summary>Solution</summary>

   Supposons P → Q et Q → R vrais et P vrai. Alors Q est vrai, puis R est vrai. Donc chaque fois que les deux hypothèses sont vraies, P → R est vrai (il n'est faux que si P est vrai et R faux, ce qu'on vient d'exclure). De façon équivalente, la formule [(P → Q) ∧ (Q → R)] → (P → R) est valide, comme dans la table ci-dessus.

   </details>
