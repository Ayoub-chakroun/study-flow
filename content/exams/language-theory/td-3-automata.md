---
id: tla-td3
subject: language-theory
type: past-exam
kind: td
year: 2026
session: TD 3
duration_min: 120
lang: fr
source: ISIMM L2 Info, TD "Théorie des Langages" n°3 "Automates finis" 2026/2027, and the corrections the teacher showed in class (Correction 1, Correction 2, the complete DFA with a sink). Exercises 1, 2, 3 and 5 of the sheet had no correction; their solutions were written for this app. Every automaton was checked by script.
---

## Terms

Déterminiser :: determinise (turn an NFA into a DFA)
Minimiser :: minimise
diagramme de transitions :: transition diagram
table de transitions :: transition table
complètement défini :: complete (one arrow per letter from every state)
non ambigu :: unambiguous (at most one arrow per letter)
état poubelle :: sink state
quintuple :: 5-tuple $(S, \Sigma, \delta, i, F)$
AFD (automate fini déterministe) :: DFA
AFN (automate fini non déterministe) :: NFA
ensembles d'états atteints :: sets of states reached
construction par sous-ensembles :: subset construction
états équivalents :: equivalent states
état absorbant :: absorbing state (no arrow leaves it)
états parcourus :: states visited
Tester :: run the automaton on

### Exercice 1 : Déterminiser et minimiser
topics: [nfa-determinization, dfa-minimization]

Déterminiser et minimiser l'automate suivant (état initial 0, état final 2, alphabet $\{a, b\}$) :

```graph
N0 as "0" at 0 0
N1 as "1" at 2.4 0
N2 as "2" at 2.4 1.8
start N0
final N2
N0 -> N0 a
N0 -> N1 a
N0 -> N2 a
N1 -> N1 b
N1 -> N2 b
N2 -> N1 a
```

<details><summary>Solution</summary>

**Transition table of the NFA.** State 0 has three arrows labelled $a$, so the automaton is not deterministic.

| State | a | b |
| --- | --- | --- |
| $\to 0$ | $\{0, 1, 2\}$ | $\emptyset$ |
| $1$ | $\emptyset$ | $\{1, 2\}$ |
| $* 2$ | $\{1\}$ | $\emptyset$ |

**Determinisation.** Start from $\{0\}$ and compute each new set, one row at a time. A set is final when it contains 2.

```steps
step: $A = \{0\}$. With $a$: $\delta(0,a) = \{0,1,2\}$, a new set $B$. With $b$: $\emptyset$.

| DFA state | a | b |
| --- | --- | --- |
| $A = \{0\}$ | <mark>$B = \{0,1,2\}$</mark> | $\emptyset$ |

step: $B = \{0,1,2\}$. With $a$: $\{0,1,2\} \cup \emptyset \cup \{1\} = B$. With $b$: $\emptyset \cup \{1,2\} \cup \emptyset$, a new set $C$.

| DFA state | a | b |
| --- | --- | --- |
| $A = \{0\}$ | $B$ | $\emptyset$ |
| $B = \{0,1,2\}$ | $B$ | <mark>$C = \{1,2\}$</mark> |

step: $C = \{1,2\}$. With $a$: $\emptyset \cup \{1\}$, a new set $D$. With $b$: $\{1,2\} \cup \emptyset = C$.

| DFA state | a | b |
| --- | --- | --- |
| $A = \{0\}$ | $B$ | $\emptyset$ |
| $B = \{0,1,2\}$ | $B$ | $C$ |
| $C = \{1,2\}$ | <mark>$D = \{1\}$</mark> | $C$ |

step: $D = \{1\}$. With $a$: $\emptyset$. With $b$: $\{1,2\} = C$. No new set appears. $\emptyset$ becomes the sink $P$. $B$ and $C$ contain 2, so they are final.

| DFA state | a | b | Final? |
| --- | --- | --- | --- |
| $\to A = \{0\}$ | $B$ | $P$ | no |
| $* B = \{0,1,2\}$ | $B$ | $C$ | <mark>yes</mark> |
| $* C = \{1,2\}$ | $D$ | $C$ | <mark>yes</mark> |
| $D = \{1\}$ | $P$ | $C$ | no |
| $P = \emptyset$ | $P$ | $P$ | no |
```

```graph
A as "{0}" at 0 0
B as "{0,1,2}" at 2 0
C as "{1,2}" at 4 0
D as "{1}" at 4 1.8
P at 1 1.8
start A
final B C
A -> B a
A -> P b
B -> B a
B -> C b
C -> C b
C -> D a
D -> C b
D -> P a
P -> P a,b
```
<p class="caption">The DFA: five states, complete, one arrow per letter everywhere.</p>

**Minimisation.** All five states are reachable from $A$.

- Start: $F = \{B, C\}$ and $N = \{A, D, P\}$.
- Iteration 1: write the class of each move.

| State | on a | class | on b | class |
| --- | --- | --- | --- | --- |
| $A$ | $B$ | F | $P$ | N |
| $D$ | $P$ | N | $C$ | F |
| $P$ | $P$ | N | $P$ | N |
| $B$ | $B$ | F | $C$ | F |
| $C$ | $D$ | N | $C$ | F |

In $N$, the three states give three different pairs: $(F, N)$, $(N, F)$ and $(N, N)$. So $N$ splits into $\{A\}$, $\{D\}$, $\{P\}$. In $F$, $B$ gives $(F, F)$ and $C$ gives $(N, F)$, so $F$ splits into $\{B\}$, $\{C\}$.

Every class now has one state, so nothing can be merged. **The DFA above is already minimal**: 5 states, the sink included.

**Check the result.** The language is $a^+ + a^+b(b + ab)^*$: one or more a, then possibly a b followed by blocks $b$ and $ab$. For example $aab$: $A \to B \to B \to C$, accepted. And $ba$: $A \to P$, rejected. The DFA and the NFA were compared on every word up to length 11.

</details>

### Exercice 2 : Exactement deux 1
topics: [finite-automata]

Sur $\Sigma = \{0, 1\}$, on considère le langage $L$ des mots contenant exactement deux occurrences du symbole 1.

1. Donner trois mots appartenant à $L$ et trois mots n'appartenant pas à $L$.
2. Construire un diagramme de transitions reconnaissant $L$.
3. Préciser la signification de chaque état.
4. Vérifier si le diagramme est complètement défini et non ambigu.
5. Si nécessaire, ajouter un état poubelle.
6. Donner la table de transitions et le quintuple de l'AFD obtenu.
7. Tester $11$, $0110$, $10101$, $000$, $111$ et $\varepsilon$.

<details><summary>Solution</summary>

**1.** In $L$: $11$, $0110$, $1010$. Not in $L$: $0$ (no 1), $1000$ (one 1), $111$ (three 1).

**2 and 3.** Each state remembers how many 1 have been read so far. A 0 changes nothing, so every state loops on 0.

| State | Meaning |
| --- | --- |
| $q_0$ | no 1 read yet |
| $q_1$ | exactly one 1 read |
| $q_2$ | exactly two 1 read: the word is in $L$ if it stops here |

```graph
Q0 as "q0" at 0 0
Q1 as "q1" at 2 0
Q2 as "q2" at 4 0
start Q0
final Q2
Q0 -> Q0 0
Q0 -> Q1 1
Q1 -> Q1 0
Q1 -> Q2 1
Q2 -> Q2 0
```
<p class="caption">First diagram. No arrow labelled 1 leaves $q_2$.</p>

**4.** The diagram is **unambiguous**: no state has two arrows with the same label. It is **not complete**: $q_2$ has no arrow for 1. So it is not yet deterministic in the course's sense.

**5.** Add the sink $P$. A third 1 sends the word to $P$, and $P$ loops on 0 and 1. $P$ means "three 1 or more": the word can never come back into $L$.

```graph
Q0 as "q0" at 0 0
Q1 as "q1" at 2 0
Q2 as "q2" at 4 0
P at 6 0
start Q0
final Q2
Q0 -> Q0 0
Q0 -> Q1 1
Q1 -> Q1 0
Q1 -> Q2 1
Q2 -> Q2 0
Q2 -> P 1
P -> P 0,1
```

**6.** Transition table, with the FIN column of the course:

| State | 0 | 1 | FIN |
| --- | --- | --- | --- |
| $\to q_0$ | $q_0$ | $q_1$ | ERREUR |
| $q_1$ | $q_1$ | $q_2$ | ERREUR |
| $* q_2$ | $q_2$ | $P$ | ACCEPTE |
| $P$ | $P$ | $P$ | ERREUR |

Quintuple: $(\{q_0, q_1, q_2, P\},\ \{0, 1\},\ \delta,\ q_0,\ \{q_2\})$, with $\delta$ given by the table.

**7. Tests.**

| Word | States visited | Result |
| --- | --- | --- |
| $11$ | $q_0 \to q_1 \to q_2$ | accepted |
| $0110$ | $q_0 \to q_0 \to q_1 \to q_2 \to q_2$ | accepted |
| $10101$ | $q_0 \to q_1 \to q_1 \to q_2 \to q_2 \to P$ | rejected (three 1) |
| $000$ | $q_0 \to q_0 \to q_0 \to q_0$ | rejected (no 1) |
| $111$ | $q_0 \to q_1 \to q_2 \to P$ | rejected |
| $\varepsilon$ | $q_0$ | rejected ($q_0$ is not final) |

The language is also $0^*10^*10^*$; the DFA was compared with it on every word up to length 10.

</details>

### Exercice 3 : Lire un AFN
topics: [nfa-determinization]

Soit $M$ sur $\Sigma = \{a, b\}$ :

| État | a | b |
| --- | --- | --- |
| $\to q_0$ | $\{q_0, q_1\}$ | $\{q_0\}$ |
| $q_1$ | $\emptyset$ | $\{q_2\}$ |
| $\star\, q_2$ | $\{q_2\}$ | $\emptyset$ |

1. Dessiner le diagramme de transitions.
2. Justifier le caractère non déterministe.
3. Donner le quintuple $(S, \Sigma, \rho, i, F)$.
4. Calculer les ensembles d'états atteints pendant la lecture de $aab$.
5. Tester $ab$, $aab$, $aba$, $bbb$, $baab$ et $\varepsilon$.
6. Décrire le langage reconnu.

<details><summary>Solution</summary>

**1.**

```graph
Q0 as "q0" at 0 0
Q1 as "q1" at 2 0
Q2 as "q2" at 4 0
start Q0
final Q2
Q0 -> Q0 a,b
Q0 -> Q1 a
Q1 -> Q2 b
Q2 -> Q2 a
```

**2.** Two reasons, and one is enough:

- **Ambiguous:** $\rho(q_0, a) = \{q_0, q_1\}$. Two arrows labelled $a$ leave $q_0$, so the automaton must choose.
- **Not complete:** $\rho(q_1, a) = \emptyset$ and $\rho(q_2, b) = \emptyset$.

**3.** $(S, \Sigma, \rho, i, F) = (\{q_0, q_1, q_2\},\ \{a, b\},\ \rho,\ q_0,\ \{q_2\})$, with $\rho$ given by the table.

**4. Reading $aab$.** Follow every path at once: keep the set of all states you can be in.

| Read so far | Set of states | How |
| --- | --- | --- |
| $\varepsilon$ | $\{q_0\}$ | start |
| $a$ | $\{q_0, q_1\}$ | $\rho(q_0, a)$ |
| $aa$ | $\{q_0, q_1\}$ | $\rho(q_0, a) \cup \rho(q_1, a) = \{q_0, q_1\} \cup \emptyset$ |
| $aab$ | $\{q_0, q_2\}$ | $\rho(q_0, b) \cup \rho(q_1, b) = \{q_0\} \cup \{q_2\}$ |

The last set contains $q_2$, which is final, so $aab$ is accepted. One accepting path is $q_0 \xrightarrow{a} q_0 \xrightarrow{a} q_1 \xrightarrow{b} q_2$.

**5. Tests.**

| Word | Sets of states | Result |
| --- | --- | --- |
| $ab$ | $\{q_0\} \to \{q_0,q_1\} \to \{q_0,q_2\}$ | accepted |
| $aab$ | see question 4 | accepted |
| $aba$ | $\{q_0\} \to \{q_0,q_1\} \to \{q_0,q_2\} \to \{q_0,q_1,q_2\}$ | accepted |
| $bbb$ | $\{q_0\} \to \{q_0\} \to \{q_0\} \to \{q_0\}$ | rejected |
| $baab$ | $\{q_0\} \to \{q_0\} \to \{q_0,q_1\} \to \{q_0,q_1\} \to \{q_0,q_2\}$ | accepted |
| $\varepsilon$ | $\{q_0\}$ | rejected |

**6.** To reach $q_2$, a path reads anything in $q_0$, then $a$, then $b$. In $q_2$ it can read only more a. So

$$L(M) = (a + b)^*\,ab\,a^*$$

In words: the words that contain at least one b, whose **last b comes right after an a**. Examples: $ab$, $bbaba$. Counter-examples: $abb$ (the last b follows a b), $aaa$ (no b). The expression was compared with $M$ on every word up to length 11.

</details>

### Exercice 4 : Contenir « aba »
topics: [nfa-determinization, dfa-minimization]

On considère l'automate fini non déterministe représenté ci-dessous, sur l'alphabet $\Sigma = \{a, b\}$.

```graph
Q0 as "q0" at 0 0
Q1 as "q1" at 2 0
Q2 as "q2" at 4 0
Q3 as "q3" at 6 0
start Q0
final Q3
Q0 -> Q0 a,b
Q0 -> Q1 a
Q1 -> Q2 b
Q2 -> Q3 a
Q3 -> Q3 a,b
```

1. Identifier l'ensemble des états, l'état initial et l'ensemble des états finaux.
2. Justifier pourquoi cet automate est non déterministe.
3. Construire sa table de transitions (les destinations seront des ensembles d'états).
4. Appliquer la méthode de construction par sous-ensembles pour obtenir l'AFD équivalent. Détailler les ensembles d'états successivement obtenus.
5. Donner la table de transitions complète de l'AFD et dessiner son diagramme.
6. Minimiser cet AFD : distinguer les états finaux et non finaux, rechercher les états équivalents et construire l'automate minimal.
7. Vérifier l'acceptation ou le rejet des mots suivants : $aba$, $aaba$, $abba$, $bab$, $\varepsilon$. Justifier à l'aide des états parcourus.

<details><summary>Solution</summary>

The teacher corrected question 7 in class ("Correction 2"). The other answers were written for this app and agree with that correction.

**1.** States $S = \{q_0, q_1, q_2, q_3\}$. Initial state $q_0$. Final states $F = \{q_3\}$.

**2.** From $q_0$, two arrows carry $a$: the loop to $q_0$ and the arrow to $q_1$. So $\delta(q_0, a) = \{q_0, q_1\}$ has two states. The automaton is also incomplete: $q_1$ has no arrow for $a$, and $q_2$ none for $b$.

**3.**

| State | a | b |
| --- | --- | --- |
| $\to q_0$ | $\{q_0, q_1\}$ | $\{q_0\}$ |
| $q_1$ | $\emptyset$ | $\{q_2\}$ |
| $q_2$ | $\{q_3\}$ | $\emptyset$ |
| $* q_3$ | $\{q_3\}$ | $\{q_3\}$ |

**4. Subset construction.** A set is final when it contains $q_3$. The new sets are named A, B, C, D, E, G: the letter F already names the final states.

```steps
step: $A = \{q_0\}$. With $a$: $\{q_0, q_1\}$, new, call it $B$. With $b$: $\{q_0\} = A$.

| Set | a | b |
| --- | --- | --- |
| $A = \{q_0\}$ | <mark>$B = \{q_0,q_1\}$</mark> | $A$ |

step: $B = \{q_0, q_1\}$. With $a$: $\{q_0,q_1\} \cup \emptyset = B$. With $b$: $\{q_0\} \cup \{q_2\}$, new set $C$.

| Set | a | b |
| --- | --- | --- |
| $A = \{q_0\}$ | $B$ | $A$ |
| $B = \{q_0,q_1\}$ | $B$ | <mark>$C = \{q_0,q_2\}$</mark> |

step: $C = \{q_0, q_2\}$. With $a$: $\{q_0,q_1\} \cup \{q_3\}$, new set $D$. With $b$: $\{q_0\} \cup \emptyset = A$.

| Set | a | b |
| --- | --- | --- |
| $A = \{q_0\}$ | $B$ | $A$ |
| $B = \{q_0,q_1\}$ | $B$ | $C$ |
| $C = \{q_0,q_2\}$ | <mark>$D = \{q_0,q_1,q_3\}$</mark> | $A$ |

step: $D = \{q_0, q_1, q_3\}$. With $a$: $\{q_0,q_1\} \cup \emptyset \cup \{q_3\} = D$. With $b$: $\{q_0\} \cup \{q_2\} \cup \{q_3\}$, new set $E$.

| Set | a | b |
| --- | --- | --- |
| $A = \{q_0\}$ | $B$ | $A$ |
| $B = \{q_0,q_1\}$ | $B$ | $C$ |
| $C = \{q_0,q_2\}$ | $D$ | $A$ |
| $D = \{q_0,q_1,q_3\}$ | $D$ | <mark>$E = \{q_0,q_2,q_3\}$</mark> |

step: $E = \{q_0, q_2, q_3\}$. With $a$: $\{q_0,q_1\} \cup \{q_3\} \cup \{q_3\} = D$. With $b$: $\{q_0\} \cup \emptyset \cup \{q_3\}$, new set $G$.

| Set | a | b |
| --- | --- | --- |
| $A = \{q_0\}$ | $B$ | $A$ |
| $B = \{q_0,q_1\}$ | $B$ | $C$ |
| $C = \{q_0,q_2\}$ | $D$ | $A$ |
| $D = \{q_0,q_1,q_3\}$ | $D$ | $E$ |
| $E = \{q_0,q_2,q_3\}$ | $D$ | <mark>$G = \{q_0,q_3\}$</mark> |

step: $G = \{q_0, q_3\}$. With $a$: $\{q_0,q_1\} \cup \{q_3\} = D$. With $b$: $\{q_0\} \cup \{q_3\} = G$. No new set: stop. $D$, $E$, $G$ contain $q_3$, so they are final.

| Set | a | b | Final? |
| --- | --- | --- | --- |
| $\to A = \{q_0\}$ | $B$ | $A$ | no |
| $B = \{q_0,q_1\}$ | $B$ | $C$ | no |
| $C = \{q_0,q_2\}$ | $D$ | $A$ | no |
| $* D = \{q_0,q_1,q_3\}$ | $D$ | $E$ | <mark>yes</mark> |
| $* E = \{q_0,q_2,q_3\}$ | $D$ | $G$ | <mark>yes</mark> |
| $* G = \{q_0,q_3\}$ | $D$ | $G$ | <mark>yes</mark> |
```

**5.** The table above is complete: every cell holds a set, and $\emptyset$ never appears, so no sink is needed.

```graph
A at 0 1
B at 1.5 0
C at 3 1
D at 4.5 0
E at 6 1
G at 4.5 2
start A
final D E G
A -> A b
A -> B a
B -> B a
B -> C b
C -> D a
C -> A b
D -> D a
D -> E b
E -> D a
E -> G b
G -> D a
G -> G b
```
<p class="caption">The DFA from the subset construction: six states, three of them final.</p>

**6. Minimisation.** All states are reachable from $A$.

- Start: $F_0 = \{D, E, G\}$ (final) and $N_0 = \{A, B, C\}$ (non-final).
- Iteration 1. In $F_0$, all three states go to $D$ on a and stay in $F_0$ on b: same pair $(F_0, F_0)$, no split. In $N_0$: $A$ gives $(N_0, N_0)$, $B$ gives $(N_0, N_0)$, $C$ gives $(F_0, N_0)$. Split $C$ off.
- Iteration 2. Classes $\{A, B\}$, $\{C\}$, $\{D, E, G\}$. On b, $A$ goes to $A$ (class $\{A,B\}$) but $B$ goes to $C$ (class $\{C\}$). Split $A$ and $B$.
- Iteration 3. Classes $\{A\}$, $\{B\}$, $\{C\}$, $\{D, E, G\}$. The class $\{D, E, G\}$ still goes to itself on a and on b. Nothing splits: stop.

$D$, $E$ and $G$ are equivalent. Merge them into one state. Name the four classes like the teacher's correction: $q_0 = \{A\}$, $q_1 = \{B\}$, $q_2 = \{C\}$, $q_3 = \{D, E, G\}$.

| State | a | b |
| --- | --- | --- |
| $\to q_0$ | $q_1$ | $q_0$ |
| $q_1$ | $q_1$ | $q_2$ |
| $q_2$ | $q_3$ | $q_0$ |
| $* q_3$ | $q_3$ | $q_3$ |

```graph
Q0 as "q0" at 0 0
Q1 as "q1" at 2 0
Q2 as "q2" at 4 0
Q3 as "q3" at 6 0
start Q0
final Q3
Q0 -> Q0 b
Q0 -> Q1 a
Q1 -> Q1 a
Q1 -> Q2 b
Q2 -> Q3 a
Q2 -> Q0 b
Q3 -> Q3 a,b
```
<p class="caption">The minimal DFA. $q_1$ means "just read a", $q_2$ "just read ab", $q_3$ "aba has been seen".</p>

**7. Tests** (the teacher's correction, on the minimal DFA):

| Word | States visited | Result |
| --- | --- | --- |
| $aba$ | $q_0 \to q_1 \to q_2 \to q_3$ | accepted |
| $abba$ | $q_0 \to q_1 \to q_2 \to q_0 \to q_1$ | rejected |
| $aaba$ | $q_0 \to q_1 \to q_1 \to q_2 \to q_3$ | accepted |
| $bab$ | $q_0 \to q_0 \to q_1 \to q_2$ | rejected |
| $ab$ | $q_0 \to q_1 \to q_2$ | rejected |
| $\varepsilon$ | $q_0$ | rejected |

The correction ends with the language and one remark:

- $L = \{ w \in \{a, b\}^* \mid w \text{ contient la sous-chaîne « aba »} \} = (a|b)^*\,aba\,(a|b)^*$.
- **$q_3$ is absorbing**: once the automaton reaches $q_3$, it can never leave it. That is why any letter after $aba$ keeps the word accepted.

The NFA, the six-state DFA and the minimal DFA were all compared with this expression on every word up to length 11.

</details>

### Exercice 5 : Un AFN sur {0, 1}
topics: [nfa-determinization, dfa-minimization]

On considère l'automate fini non déterministe représenté ci-dessous, sur l'alphabet $\Sigma = \{0, 1\}$.

```graph
Q0 as "q0" at 2 1.5
Q1 as "q1" at 4 0
Q2 as "q2" at 4 3
Q3 as "q3" at 0 0
Q4 as "q4" at 0 3
start Q0
final Q3 Q4
Q0 -> Q1 0
Q0 -> Q2 0
Q1 -> Q1 1
Q2 -> Q2 1
Q1 -> Q3 0
Q2 -> Q4 0
Q3 -> Q0 1
Q4 -> Q0 1
```

1. Identifier l'ensemble des états, l'état initial et l'ensemble des états finaux.
2. Justifier pourquoi cet automate est non déterministe.
3. Construire sa table de transitions (les destinations seront des ensembles d'états).
4. Appliquer la méthode de construction par sous-ensembles pour obtenir l'AFD équivalent. Détailler les ensembles d'états successivement obtenus.
5. Donner la table de transitions complète de l'AFD et dessiner son diagramme.
6. Minimiser cet AFD : distinguer les états finaux et non finaux, rechercher les états équivalents et construire l'automate minimal.

<details><summary>Solution</summary>

The drawing on the sheet is printed sideways. The arrows read: $q_0 \xrightarrow{0} q_1$, $q_0 \xrightarrow{0} q_2$, loops on 1 at $q_1$ and $q_2$, $q_1 \xrightarrow{0} q_3$, $q_2 \xrightarrow{0} q_4$, and $q_3 \xrightarrow{1} q_0$, $q_4 \xrightarrow{1} q_0$.

**1.** $S = \{q_0, q_1, q_2, q_3, q_4\}$, initial state $q_0$, final states $F = \{q_3, q_4\}$.

**2.** $\delta(q_0, 0) = \{q_1, q_2\}$: two arrows labelled 0 leave $q_0$. It is also incomplete, for example $q_0$ has no arrow for 1.

**3.**

| State | 0 | 1 |
| --- | --- | --- |
| $\to q_0$ | $\{q_1, q_2\}$ | $\emptyset$ |
| $q_1$ | $\{q_3\}$ | $\{q_1\}$ |
| $q_2$ | $\{q_4\}$ | $\{q_2\}$ |
| $* q_3$ | $\emptyset$ | $\{q_0\}$ |
| $* q_4$ | $\emptyset$ | $\{q_0\}$ |

**4. Subset construction.** A set is final when it contains $q_3$ or $q_4$.

```steps
step: $A = \{q_0\}$. With 0: $\{q_1, q_2\}$, new set $B$. With 1: $\emptyset$, the sink $P$.

| Set | 0 | 1 |
| --- | --- | --- |
| $A = \{q_0\}$ | <mark>$B = \{q_1,q_2\}$</mark> | <mark>$P = \emptyset$</mark> |

step: $B = \{q_1, q_2\}$. With 0: $\{q_3\} \cup \{q_4\}$, new set $C$. With 1: $\{q_1\} \cup \{q_2\} = B$.

| Set | 0 | 1 |
| --- | --- | --- |
| $A = \{q_0\}$ | $B$ | $P$ |
| $B = \{q_1,q_2\}$ | <mark>$C = \{q_3,q_4\}$</mark> | $B$ |

step: $C = \{q_3, q_4\}$. With 0: $\emptyset = P$. With 1: $\{q_0\} \cup \{q_0\} = A$. $P$ goes to itself. No new set: stop. Only $C$ is final.

| Set | 0 | 1 | Final? |
| --- | --- | --- | --- |
| $\to A = \{q_0\}$ | $B$ | $P$ | no |
| $B = \{q_1,q_2\}$ | $C$ | $B$ | no |
| $* C = \{q_3,q_4\}$ | $P$ | $A$ | <mark>yes</mark> |
| $P = \emptyset$ | $P$ | $P$ | no |
```

**5.** The table above, with the sink $P$, is complete.

```graph
A as "{q0}" at 0 0
B as "{q1,q2}" at 2.4 0
C as "{q3,q4}" at 4.8 0
P at 2.4 1.8
start A
final C
A -> B 0
A -> P 1
B -> B 1
B -> C 0
C -> A 1
C -> P 0
P -> P 0,1
```

**6. Minimisation.**

- Start: $F_0 = \{C\}$ and $N_0 = \{A, B, P\}$.
- Iteration 1. $A$ gives $(N_0, N_0)$, $B$ gives $(F_0, N_0)$, $P$ gives $(N_0, N_0)$. Split $B$ off: $\{A, P\}$, $\{B\}$, $\{C\}$.
- Iteration 2. On 0, $A$ goes to $B$ (class $\{B\}$) but $P$ goes to $P$ (class $\{A, P\}$). Split them.
- Every class now has one state. **The 4-state DFA is already minimal.**

Note that $q_1$ and $q_2$ do the same job in the NFA: they always appear together, in $B$. That is why the DFA is smaller than the NFA.

**Check the result.** The language is $(01^*01)^*\,01^*0$: blocks "0, any number of 1, 0" separated by a single 1. For example $0110$: $A \to B \to B \to B \to C$, accepted. The NFA and the DFA were compared with this expression on every word up to length 12.

</details>

### Exercice du cours : lecture de mots
topics: [finite-automata]

*(Exercice montré en classe, avec sa correction « Correction 1 — Lecture de mots ».)*

Sur $\Sigma = \{0, 1\}$, un automate possède quatre états A, B, C et D.

| État | 0 | 1 | FIN |
| --- | --- | --- | --- |
| $\to A$ | B | C | ERREUR |
| B | A | D | ERREUR |
| C | D | C | ERREUR |
| $* D$ | C | D | ACCEPTE |

1. Construire le diagramme.
2. Tester $01$, $001$, $101$, $1101$ et $\varepsilon$.
3. Décrire précisément le langage reconnu.

<details><summary>Solution</summary>

**1.** One arrow per cell of the table. D is the only final state, because its FIN cell says ACCEPTE.

```graph
A at 0 0
B at 2.4 0
C at 0 2
D at 2.4 2
start A
final D
A -> B 0
B -> A 0
A -> C 1
B -> D 1
C -> D 0
D -> C 0
C -> C 1
D -> D 1
```

**2. Tests** (the teacher's correction):

| Word | States visited | Result |
| --- | --- | --- |
| $01$ | $A \to B \to D$ | accepted |
| $001$ | $A \to B \to A \to C$ | rejected |
| $101$ | $A \to C \to D \to D$ | accepted |
| $1101$ | $A \to C \to C \to D \to D$ | accepted |
| $\varepsilon$ | stays in A, not final | rejected |

**3.** The correction gives

$$L = \{ w \in \{0, 1\}^* \mid \lvert w\rvert_0 \text{ est impair et } \lvert w\rvert_1 \ge 1 \}.$$

Why: each state remembers two facts.

| State | Number of 0 so far | A 1 read yet? |
| --- | --- | --- |
| A | even | no |
| B | odd | no |
| C | even | yes |
| D | odd | yes |

A 0 switches the parity: A and B swap, C and D swap. A 1 sets "yes": A goes to C, B goes to D, and C, D stay. Only D (odd, yes) is final. The correction was checked on every word up to length 12: it is right.

</details>

### Exercice du cours : AFD complet avec état poubelle
topics: [finite-automata]

*(Automate montré en classe. Son énoncé ne figure pas sur les photos ; voici l'automate corrigé.)*

« AFD complet : état 1 initial, état 3 final, P poubelle. »

```graph
S1 as "1" at 0 0
S2 as "2" at 2 0
S3 as "3" at 4 0
P at 2 1.8
start S1
final S3
S1 -> S2 a
S2 -> S3 b
S3 -> S3 b
S1 -> P b
S2 -> P a
S3 -> P a
P -> P a,b
```

Donner sa table de transitions, son quintuple, tester quelques mots et décrire le langage reconnu.

<details><summary>Solution</summary>

**Table.** Every state has exactly one arrow per letter, so the automaton is complete and unambiguous: it is a DFA.

| State | a | b | FIN |
| --- | --- | --- | --- |
| $\to 1$ | 2 | P | ERREUR |
| 2 | P | 3 | ERREUR |
| $* 3$ | P | 3 | ACCEPTE |
| P | P | P | ERREUR |

**Quintuple:** $(\{1, 2, 3, P\},\ \{a, b\},\ \delta,\ 1,\ \{3\})$.

**Tests.**

| Word | States visited | Result |
| --- | --- | --- |
| $ab$ | $1 \to 2 \to 3$ | accepted |
| $abbb$ | $1 \to 2 \to 3 \to 3 \to 3$ | accepted |
| $aab$ | $1 \to 2 \to P \to P$ | rejected |
| $aba$ | $1 \to 2 \to 3 \to P$ | rejected |
| $\varepsilon$ | $1$ | rejected |

**Language.** One a, then one or more b: $L = ab^+ = abb^*$. Every other word falls into P.

$P$ is absorbing, like $q_3$ in exercise 4. The difference: $q_3$ is final (a word that gets there is accepted for good), while $P$ is not (a word that gets there is rejected for good).

</details>
