---
id: probability-spaces
title: Espaces probabilisés et événements
lang: fr
---

## Learn

Avant de calculer une probabilité, il faut dire exactement ce qui peut arriver. Ce chapitre donne les trois objets par lesquels commence tout exercice : $\Omega$, les événements, et $P$.

### L'univers $\Omega$

Une **expérience aléatoire** est une expérience dont on ne peut pas prévoir le résultat. L'ensemble de tous ses résultats possibles est l'univers, noté $\Omega$.

| Expérience | $\Omega$ |
| --- | --- |
| Lancer un dé | $\{1, 2, 3, 4, 5, 6\}$ |
| Lancer une pièce | $\{P, F\}$ |
| Lancer deux pièces | $\{PP, PF, FP, FF\}$ |
| Voitures passant devant l'ISIMM de 10h à 12h | $\mathbb{N}$ |
| Durée de vie d'un PC | $\mathbb{R}_+$ |

### Les événements

Un **événement** est un ensemble de résultats, donc une partie de $\Omega$. Un seul résultat $\omega$ est un *événement élémentaire*.

- $\Omega$ est l'événement **certain** : il arrive toujours.
- $\emptyset$ est l'événement **impossible**.
- « Obtenir un multiple de 3 » avec un dé est l'événement $A = \{3, 6\}$.

Quand $\Omega$ est fini ou dénombrable, toute partie est un événement. L'ensemble des événements est alors $\mathcal{P}(\Omega)$. Ton cours note l'ensemble des événements $\mathcal{F}$, et appelle $(\Omega, \mathcal{F})$ un *espace probabilisable*.

Les opérations sur les ensembles deviennent de la logique :

| Ensemble | Se lit |
| --- | --- |
| $A \cup B$ | A **ou** B se réalise |
| $A \cap B$ | A **et** B se réalisent |
| $\bar{A}$ | A ne se réalise **pas** |
| $A \setminus B = A \cap \bar{B}$ | A se réalise mais pas B |
| $A \cap B = \emptyset$ | A et B ne peuvent pas se réaliser ensemble |

$\mathcal{F}$ est stable par ces opérations : si $A, B \in \mathcal{F}$, alors $\bar{A}$, $A \cup B$, $A \cap B$ et $A \setminus B$ sont aussi dans $\mathcal{F}$.

### La probabilité $P$

Une probabilité est une fonction $P : \mathcal{F} \to [0, 1]$ qui suit deux règles :

1. $P(\Omega) = 1$.
2. Si $A \cap B = \emptyset$, alors $P(A \cup B) = P(A) + P(B)$.

Le triplet $(\Omega, \mathcal{F}, P)$ est un **espace probabilisé**.

### Les propriétés qu'on utilise tout le temps

Elles viennent toutes des deux règles.

1. $P(\emptyset) = 0$.
2. $P(\bar{A}) = 1 - P(A)$.
3. Si $B \subseteq A$, alors $P(A \setminus B) = P(A) - P(B)$.
4. Si $B \subseteq A$, alors $P(B) \le P(A)$.
5. $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.

La propriété 5 retire $A \cap B$ une fois, parce que $P(A) + P(B)$ le compte deux fois.

**Preuve de 2.** $A$ et $\bar{A}$ sont disjoints et $A \cup \bar{A} = \Omega$. Donc $P(A) + P(\bar{A}) = P(\Omega) = 1$.

### Résultats équiprobables

Si $\Omega$ est fini et que chaque résultat a la même chance, alors :

$$
P(A) = \frac{\#A}{\#\Omega}
$$

Ton cours appelle cela la *fréquence statistique*. C'est là qu'intervient le chapitre de dénombrement.

**Exemple complet.** On lance un dé. $A$ = « obtenir un multiple de 3 » $= \{3, 6\}$. Donc $P(A) = \frac{2}{6} = \frac{1}{3}$.

<details><summary>Vérifie-toi : P(A) = 0.5, P(B) = 0.4, P(A et B) = 0.1. Que vaut P(A ou B) ?</summary>

$P(A \cup B) = 0.5 + 0.4 - 0.1 = 0.8$.

</details>

### Erreurs fréquentes

- Additionner $P(A) + P(B)$ quand $A$ et $B$ peuvent se réaliser ensemble. Soustrais $P(A \cap B)$.
- Utiliser $\frac{\#A}{\#\Omega}$ quand les résultats ne sont pas équiprobables. La somme de deux dés va de 2 à 12, mais 7 est beaucoup plus probable que 2.
- Oublier le complémentaire. « Au moins un » vaut souvent $1 - P(\text{aucun})$.

## Learn (beginner)

### Étape 1 : lister ce qui peut arriver

Une probabilité commence toujours par une question : **quels sont tous les résultats possibles ?**

Lance un dé. Les résultats sont 1, 2, 3, 4, 5, 6. On les met dans un ensemble qu'on appelle $\Omega$ (la lettre grecque oméga) :

$$
\Omega = \{1, 2, 3, 4, 5, 6\}
$$

Vois $\Omega$ comme le menu complet. Rien en dehors ne peut arriver.

D'autres exemples :

- Une pièce : $\Omega = \{P, F\}$, pour pile et face.
- Deux pièces : $\Omega = \{PP, PF, FP, FF\}$. PF et FP sont différents, comme deux pièces différentes.
- La durée de vie d'un PC en années : n'importe quel nombre à partir de 0, donc $\Omega = \mathbb{R}_+$.

### Étape 2 : un événement est un groupe de résultats

Un événement est simplement une question à laquelle on peut répondre par oui ou non après le lancer. « Ai-je obtenu un nombre pair ? » est un événement. C'est le groupe de résultats $\{2, 4, 6\}$.

Un événement est donc une **partie** de $\Omega$. Deux cas spéciaux :

- $\Omega$ lui-même arrive toujours. C'est l'événement *certain*.
- $\emptyset$, l'ensemble vide, n'arrive jamais. C'est l'événement *impossible*.

### Étape 3 : ou, et, non

Les événements se combinent comme les mots d'une phrase. Prends $A$ = « pair » $= \{2, 4, 6\}$ et $B$ = « plus grand que 3 » $= \{4, 5, 6\}$.

- **A ou B**, c'est $A \cup B = \{2, 4, 5, 6\}$. Tout ce qui est dans au moins un des deux.
- **A et B**, c'est $A \cap B = \{4, 6\}$. Seulement ce qui est dans les deux.
- **non A**, c'est $\bar{A} = \{1, 3, 5\}$. Tout le reste du menu.

### Étape 4 : donner un nombre à chaque événement

Une probabilité donne à chaque événement un nombre entre 0 et 1. Seulement deux règles :

1. Quelque chose du menu arrive toujours : $P(\Omega) = 1$.
2. Si deux événements ne peuvent pas arriver ensemble, on les additionne : $P(A \cup B) = P(A) + P(B)$.

Quand tous les résultats sont équiprobables, une probabilité, c'est juste compter :

$$
P(A) = \frac{\text{résultats dans } A}{\text{résultats dans } \Omega}
$$

Donc $P(\text{pair}) = \frac{3}{6} = \frac{1}{2}$.

### Deux astuces qui font gagner du temps

**L'astuce du « non ».** $A$ et « non $A$ » n'ont rien en commun et, ensemble, ils forment tout. Donc :

$$
P(\bar{A}) = 1 - P(A)
$$

Utilise-la quand « non $A$ » est plus facile à compter. La chance d'obtenir au moins un 6 en deux lancers vaut $1 - P(\text{aucun } 6) = 1 - \frac{5}{6} \times \frac{5}{6} = \frac{11}{36}$.

**L'astuce du « ou ».** Dans notre exemple, $P(A) = \frac{3}{6}$ et $P(B) = \frac{3}{6}$. L'addition donne 1, ce qui est faux : 4 et 6 ont été comptés deux fois. On les retire une fois :

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B) = \frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6}
$$

Vérifie avec la liste : $A \cup B = \{2, 4, 5, 6\}$, soit 4 résultats sur 6. Ça correspond.

### Erreurs des étudiants

- Oublier de soustraire la partie commune dans le « ou ».
- Compter avec $\frac{\#A}{\#\Omega}$ quand les résultats ne sont pas équiprobables.

### En une phrase

Liste tous les résultats dans $\Omega$, décris ton événement comme une partie, puis compte ou utilise les astuces du « non » et du « ou ».

<details><summary>Vérifie-toi : dans une classe, 30 % jouent au football, 20 % au tennis et 10 % aux deux. Quelle part joue à au moins un des deux ?</summary>

$0.3 + 0.2 - 0.1 = 0.4$, donc 40 %.

</details>

## Key points

- $\Omega$ = tous les résultats possibles ; un événement est une partie de $\Omega$.
- $P(\Omega) = 1$, et les événements disjoints s'additionnent.
- $P(\bar{A}) = 1 - P(A)$ et $P(\emptyset) = 0$.
- $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- Résultats équiprobables : $P(A) = \frac{\#A}{\#\Omega}$.

## Cards

Q: Qu'est-ce que $\Omega$ ?
A: L'ensemble de tous les résultats possibles de l'expérience (l'univers).

Q: $P(\bar{A})$ ?
A: $1 - P(A)$

Q: $P(A \cup B)$ en général ?
A: $P(A) + P(B) - P(A \cap B)$

Q: Les deux règles d'une probabilité ?
A: $P(\Omega) = 1$, et $P(A \cup B) = P(A) + P(B)$ quand $A \cap B = \emptyset$.

événements incompatibles :: des événements qui ne peuvent pas se réaliser ensemble, $A \cap B = \emptyset$

## Quiz

### On lance deux pièces. Combien de résultats contient $\Omega$ ?
- [ ] 2
- [ ] 3
- [x] 4
> PP, PF, FP, FF. PF et FP sont des résultats différents.

### $P(A) = 0.7$. Que vaut $P(\bar{A})$ ?
- [x] 0.3
- [ ] 0.7
- [ ] 1.7
> $P(\bar{A}) = 1 - 0.7$.

### $P(A) = 0.6$, $P(B) = 0.5$, $P(A \cup B) = 0.8$. Que vaut $P(A \cap B)$ ?
- [ ] 0.1
- [x] 0.3
- [ ] 1.1
> $P(A \cap B) = 0.6 + 0.5 - 0.8$.

## Practice

1. On lance deux dés. Quelle est la probabilité que la somme fasse 7 ?
   <details><summary>Solution</summary>

   $\#\Omega = 36$ couples ordonnés. Somme 7 : (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). Donc $\frac{6}{36} = \frac{1}{6}$.

   </details>
2. Montre que si $B \subseteq A$ alors $P(B) \le P(A)$.
   <details><summary>Solution</summary>

   $A = B \cup (A \setminus B)$ avec les deux parties disjointes. Donc $P(A) = P(B) + P(A \setminus B) \ge P(B)$, car une probabilité n'est jamais négative.

   </details>
