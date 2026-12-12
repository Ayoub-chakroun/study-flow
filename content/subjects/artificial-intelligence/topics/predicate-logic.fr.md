---
id: predicate-logic
title: Logique des prédicats et traduction de phrases
lang: fr
---

## Learn

### Pourquoi aller au-delà des propositions

La logique des propositions ne peut pas dire « tous les humains sont mortels » ou « quelqu'un aime Marie ». La logique des prédicats (du premier ordre) ajoute des **objets**, des **prédicats** et des **quantificateurs**.

- Les **constantes** nomment des objets : `jean`, `marie`, `L`.
- Les **variables** désignent n'importe quel objet : `x`, `y`.
- Les **prédicats** sont des propriétés ou des relations : `Human(x)`, `Likes(x, y)`. Le nombre d'arguments est l'**arité**.
- Les **quantificateurs** : `∀x` (pour tout x) et `∃x` (il existe un x).

### Les deux schémas d'or

| Forme de la phrase | Formule |
| --- | --- |
| Tout H est M | ∀x (H(x) → M(x)) |
| Un H est M | ∃x (H(x) ∧ M(x)) |

On utilise **→ avec ∀** et **∧ avec ∃**. Les erreurs `∀x (H(x) ∧ M(x))` (tout est humain) et `∃x (H(x) → M(x))` (vraie dès qu'une chose n'est pas humaine) sont très fréquentes.

### Négation des quantificateurs

- ¬∀x P(x) ≡ ∃x ¬P(x). « Tout le monde ne l'aime pas » veut dire « quelqu'un ne l'aime pas ».
- ¬∃x P(x) ≡ ∀x ¬P(x). « Personne ne l'aime » veut dire « chacun ne l'aime pas ».

Donc :

- « Aucun H n'est M » : ∀x (H(x) → ¬M(x)), aussi ¬∃x (H(x) ∧ M(x)).
- « Un H n'est pas M » : ∃x (H(x) ∧ ¬M(x)).

### L'ordre des quantificateurs

`∀x ∃y Likes(x, y)` : tout le monde aime quelqu'un (la personne peut être différente pour chaque x).

`∃y ∀x Likes(x, y)` : il y a quelqu'un que tout le monde aime (un seul y).

Échanger un ∀ et un ∃ change le sens. Deux quantificateurs de même nature peuvent être échangés.

### Traductions détaillées (TD 1)

Prédicats : `P(x, l)` : x parle la langue l. `C(x, y)` : x communique avec y. `I(x)` : x est interprète.

| Phrase | Formule |
| --- | --- |
| Tout le monde parle une langue | ∀x ∃l P(x, l) |
| Il existe une langue universelle | ∃l ∀x P(x, l) |
| Quelqu'un parle toutes les langues | ∃x ∀l P(x, l) |
| A parle toutes les langues parlées par B | ∀l (P(B, l) → P(A, l)) |
| Tout le monde maîtrise la langue L | ∀x P(x, L) |
| Deux personnes quelconques ont une langue en commun | ∀x ∀y ∃l (P(x, l) ∧ P(y, l)) |
| Deux personnes qui communiquent doivent partager une langue | ∀x ∀y (C(x, y) → ∃l (P(x, l) ∧ P(y, l))) |
| S'il y a un interprète, deux personnes quelconques peuvent communiquer | ∃i I(i) → ∀x ∀y C(x, y) |

Avec `Human(x)`, `Mortal(x)` : « Tous les humains sont mortels » : ∀x (Human(x) → Mortal(x)). « Un humain est mortel » : ∃x (Human(x) ∧ Mortal(x)). « Tous les éléphants ont une trompe » : ∀x (Elephant(x) → ∃y (Trunk(y) ∧ Has(x, y))).

### Lire des formules (exercice 8 du TD)

Avec `horse` (cheval), `dog` (chien), `greyhound` (lévrier), `rabbit` (lapin) et `faster(x, y)` (x est plus rapide que y) :

1. `∀x ∀y (horse(x) ∧ dog(y) → faster(x, y))` : tout cheval est plus rapide que tout chien.
2. `∃L (greyhound(L) ∧ ∀y (rabbit(y) → faster(L, y)))` : un lévrier est plus rapide que tout lapin.
3. `∀x (greyhound(x) → dog(x))` : tout lévrier est un chien.
4. `∀x ∀y ∀z (faster(x, y) ∧ faster(y, z) → faster(x, z))` : être plus rapide est transitif.

Avec les faits que Harry est un cheval et Ralph un lapin, on peut en déduire plus. Harry est plus rapide que le lévrier (un chien), qui est plus rapide que Ralph. Par transitivité, Harry est plus rapide que Ralph.

## Learn (beginner)

### Une salle de classe

« Chaque étudiant a un stylo » est une affirmation sur tous les étudiants. On vérifie chacun. « Il y a un étudiant qui a un stylo » ne demande qu'un exemple. C'est toute l'idée de ∀ (vérifier tout le monde) et de ∃ (en trouver un).

### Pourquoi → avec ∀ et ∧ avec ∃ ?

« Chaque étudiant a un stylo » : pour chaque personne, **si** c'est un étudiant, il a un stylo. Les non-étudiants ne comptent pas, donc on utilise « si ». « Il y a un étudiant qui a un stylo » : il faut une personne qui est un étudiant **et** qui a un stylo. Il faut dire les deux faits sur la même personne, donc on utilise « et ».

### L'ordre compte

« Tout le monde a une mère » est correct : chaque personne a sa propre mère. « Il y a quelqu'un qui est la mère de tout le monde » est absurde. Mêmes mots, ordre différent de ∀ et ∃, sens très différent.

### Vérifie-toi

Comment traduis-tu « un H est M » ?

<details><summary>Réponse</summary>

∃x (H(x) ∧ M(x)).

</details>

### En une phrase

Utilise ∀ avec si-alors, ∃ avec et, et fais attention à l'ordre des quantificateurs.

## Key points

- La logique des prédicats ajoute des objets, des prédicats et des quantificateurs à la logique des propositions.
- Tout H est M : ∀x (H → M). Un H est M : ∃x (H ∧ M).
- ¬∀ devient ∃¬, et ¬∃ devient ∀¬.
- ∀x ∃y et ∃y ∀x sont différents.
- Définir chaque prédicat et son arité avant de traduire.

## Cards

Q: Comment traduis-tu « tous les H sont M » ?
A: ∀x (H(x) → M(x)).

Q: Comment traduis-tu « un H est M » ?
A: ∃x (H(x) ∧ M(x)).

Q: À quoi ¬∀x P(x) est-il équivalent ?
A: ∃x ¬P(x).

Q: À quoi ¬∃x P(x) est-il équivalent ?
A: ∀x ¬P(x).

Q: Différence entre ∀x ∃y R(x, y) et ∃y ∀x R(x, y) ?
A: La première : chaque x a un y (éventuellement différent). La seconde : un seul y convient pour tous les x.

Q: Qu'est-ce que l'arité d'un prédicat ?
A: Le nombre de ses arguments.

Q: Traduis « Aucun H n'est M ».
A: ∀x (H(x) → ¬M(x)), ou ¬∃x (H(x) ∧ M(x)).

Q: Traduis « un H n'est pas M ».
A: ∃x (H(x) ∧ ¬M(x)).

## Quiz

### « Certains étudiants sont absents » s'écrit...
- [ ] ∃x (Student(x) → Absent(x))
- [x] ∃x (Student(x) ∧ Absent(x))
- [ ] ∀x (Student(x) ∧ Absent(x))
> ∃ va avec ∧.

### « Personne n'aime les épinards » s'écrit...
- [x] ¬∃x Likes(x, spinach)
- [ ] ∃x ¬Likes(x, spinach)
- [ ] ¬∀x Likes(x, spinach)
> La deuxième veut dire « quelqu'un ne les aime pas ».

### « Il y a une personne qui parle toutes les langues » s'écrit...
- [ ] ∀l ∃x P(x, l)
- [x] ∃x ∀l P(x, l)
- [ ] ∀x ∃l P(x, l)
> Une personne x, pour toutes les langues l.

## Practice

1. Traduis avec `Cites(x, y)` (x cite y), `Phil(x)` (x est philosophe), `Wrote(x, y)` (x a écrit y) : (a) A cite un philosophe. (b) A cite tous les philosophes. (c) Quelqu'un cite tout le monde. (d) Personne ne cite tout le monde.
   <details><summary>Solution</summary>

   (a) ∃x (Phil(x) ∧ Cites(A, x)). (b) ∀x (Phil(x) → Cites(A, x)). (c) ∃x ∀y Cites(x, y). (d) ¬∃x ∀y Cites(x, y), qui est aussi ∀x ∃y ¬Cites(x, y).

   </details>

2. Traduis « Tous les hommes n'aiment pas Marie » de deux façons (phrase ambiguë).
   <details><summary>Solution</summary>

   Lecture 1 : aucun homme n'aime Marie, ∀x (Man(x) → ¬Loves(x, marie)). Lecture 2 : ce ne sont pas tous les hommes qui l'aiment, ¬∀x (Man(x) → Loves(x, marie)), soit ∃x (Man(x) ∧ ¬Loves(x, marie)).

   </details>

3. Donne la traduction de « si tout le monde aime Marie, alors elle est heureuse ».
   <details><summary>Solution</summary>

   ∀x Loves(x, marie) → Happy(marie). Remarque que ∀ n'est qu'à l'intérieur de la condition.

   </details>
