---
id: st-2023-exam
subject: software-testing
type: past-exam
kind: examen
year: 2023
session: Examen S2 2022/2023
duration_min: 90
lang: fr
source: ISIMM L2 Info, "Tests de logiciels (certification ISTQB)", examen du 27/05/2023, M. Ltaief (solutions written for this app, check with your teacher; questions 1 to 4 of the QCM depend on the course vocabulary)
---

## Terms

défaut / bogue / faute :: defect / bug / fault
défaillance :: failure
erreur :: error (human mistake)
anomalie :: anomaly
fonction oracle :: test oracle
implémentation de confiance disponible :: trusted implementation available (pseudo-oracle)
boîte noire / boîte blanche :: black box / white box
tests aux limites :: boundary value testing
classes d'équivalence :: equivalence classes
graphe de flot de contrôle (GFC) :: control flow graph (CFG)
sensibiliser un nœud :: to exercise (cover) a node
jeu d'essai / données de test :: test set / test data
partitionnement :: partitioning
admis / refusé :: admitted / refused

### Exercice 1 : QCM
topics: [testing-fundamentals, black-box-techniques]

Questions 1 à 10 (voir énoncé) : définitions de défaut, anomalie, bogue, faute, erreur ; logiciel correct ; oracle ; tests boîtes noires ; tests aux limites ; partitionnement en classes d'équivalence.

<details><summary>Solution</summary>

1. Incorrect or unexpected behaviour that does not match the specification: **b. Anomalie**. (Reading note: a "défaillance" is the usual ISTQB word, but it is not in the list.)
2. An imperfection in the source code that can lead to an error: **a. Bogue, c. Défaut, e. Faute**. These three words mean the same thing here. "Erreur" is the human mistake.
3. Behaviour that does not match the specification but does not necessarily cause an error: **a. Anomalie**.
4. An anomaly is a defect: **b. Non**. An anomaly is any deviation from what was expected. It becomes a defect only if it comes from a fault in the product. Reading note: this depends on the vocabulary of your course.
5. A program is correct if its implementation conforms to its specification: **b**.
6. An oracle is a function that compares the observed output with the expected output: **b**.
7. Black-box tests are also called functional tests: **b**.
8. Boundary testing runs the software at the limits of its specifications: **c**.
9. Black-box tests use the specifications: **c**.
10. Equivalence partitioning finds domains where the software behaves homogeneously: **a**.

</details>

### Exercice 2 : Oracle et implémentation de confiance
topics: [testing-fundamentals]

1. Expliquer le rôle de la fonction oracle dans le processus de test.
2. Modéliser, dans un schéma illustratif, le processus de test d'un élément logiciel en utilisant la technique « Implémentation de confiance disponible » et expliquer brièvement ses étapes.

<details><summary>Solution</summary>

**1. Role of the oracle.** A test gives an observed output. The oracle decides whether that output is correct: it compares the observed output with the expected output for the same input and returns a verdict, pass or fail. Without an oracle we can run the program but we cannot say whether it failed.

**2. Trusted implementation available.** When we already have a reliable implementation of the same function (an old version, a library, a reference program), it plays the oracle: the same test data is given to both programs and the outputs are compared.

```mermaid
flowchart LR
    D["Test data"] --> S["Software under test"]
    D --> R["Trusted implementation"]
    S --> O1["Observed output"]
    R --> O2["Expected output"]
    O1 --> C{"Comparator (oracle)"}
    O2 --> C
    C -- equal --> P["Verdict: pass"]
    C -- different --> F["Verdict: failure, investigate"]
```

Steps:

1. Choose or generate the test data (with a technique such as equivalence classes).
2. Run the software under test on the data and record the observed output.
3. Run the trusted implementation on the same data. Its result is the expected output.
4. Compare the two outputs with the oracle function.
5. If they differ, there is a failure of the tested software (or the reference is not as reliable as thought). Report it and debug.

A weakness: if both programs share the same defect, the comparison cannot see it.

</details>

### Exercice 3 : Graphe de flot de contrôle
topics: [white-box-techniques]

Soit la fonction suivante, un tri à bulles :

```c
void fonction(int T[], int n) {
    int i, j, temp;
    for (i = 0; i < n-1; i++) {
        for (j = 0; j < n-i-1; j++) {
            if (T[j] > T[j+1]) {
                temp = T[j]; T[j] = T[j+1]; T[j+1] = temp;
            }
        }
    }
}
```

1. Quel est le rôle de cette fonction ?
2. Donner le GFC de l'implémentation précédente.
3. Donner les chemins permettant de sensibiliser tous les nœuds.
4. Pour chaque chemin, proposer une donnée de test.

<details><summary>Solution</summary>

**1.** It sorts the array T of n integers in ascending order (bubble sort). After pass i, the largest remaining value is at its final place.

**2. CFG.** Nodes: 1 is `i = 0`, 2 is the test `i < n-1`, 3 is `j = 0`, 4 is the test `j < n-i-1`, 5 is the test `T[j] > T[j+1]`, 6 is the swap, 7 is `j++`, 8 is `i++`, 9 is the end.

```mermaid
flowchart TD
    N1["1: i = 0"] --> N2{"2: i < n-1 ?"}
    N2 -- true --> N3["3: j = 0"]
    N2 -- false --> N9(["9: end"])
    N3 --> N4{"4: j < n-i-1 ?"}
    N4 -- true --> N5{"5: T[j] > T[j+1] ?"}
    N4 -- false --> N8["8: i++"]
    N5 -- true --> N6["6: swap"]
    N5 -- false --> N7["7: j++"]
    N6 --> N7
    N7 --> N4
    N8 --> N2
```

Edges: 11. Nodes: 9. Cyclomatic complexity V = 11 - 9 + 2 = 4 (three decisions plus one).

**3. Paths covering all nodes.** One path covers all 9 nodes: **P1 = 1, 2, 3, 4, 5, 6, 7, 4, 8, 2, 9**. To also exercise both outcomes of node 5, add **P2 = 1, 2, 3, 4, 5, 7, 4, 8, 2, 9**. The path **P0 = 1, 2, 9** covers the case where the outer loop never starts.

**4. Test data.**

| Path | n | T | Reason |
| --- | --- | --- | --- |
| P1 | 2 | [2, 1] | The comparison is true, the swap happens, T becomes [1, 2] |
| P2 | 2 | [1, 2] | The comparison is false, no swap |
| P0 | 1 | [7] | `i < n-1` is false at once, nothing is done |

Check P1: i = 0, j = 0 (limit n-i-1 = 1): 2 > 1, swap, j = 1, then 1 < 1 is false, i = 1, then 1 < 1 is false, end. The path 3, 4, 8 is infeasible because node 3 is only reached when n - i - 1 is at least 1.

</details>

### Exercice 4 : Application de permis de conduire
topics: [black-box-techniques]

Le programme lit le nom du candidat et une note entière entre 0 et 30. Il affiche le nom et le résultat : admis si note >= 24, refusé sinon. On teste seulement la note.

1. Proposer un partitionnement des données en entrée.
2. En déduire un jeu d'essai avec l'analyse partitionnelle.
3. En déduire un jeu d'essai avec le test aux limites.

<details><summary>Solution</summary>

**1. Partitioning of the mark.**

| Class | Values | Type | Expected |
| --- | --- | --- | --- |
| C1 | below 0 (-1, -2, ...) | invalid | error or rejection |
| C2 | 0 to 23 | valid | refusé |
| C3 | 24 to 30 | valid | admis |
| C4 | above 30 (31, 32, ...) | invalid | error or rejection |

A non-integer input (such as "abc") can be added as a fifth invalid class if the spec allows typing it.

**2. Test set with equivalence classes** (one value per class): -5 (error), 12 (refusé), 27 (admis), 35 (error). That is 4 tests for 100 % partition coverage.

**3. Test set with boundary values (2-value).** The boundaries are 0, 23, 24 and 30, with their neighbours in the adjacent class: **-1, 0, 23, 24, 30, 31**. Expected: -1 error, 0 refusé, 23 refusé, 24 admis, 30 admis, 31 error.

With the 3-value method add the values on the other side of each boundary: -1, 0, 1, 22, 23, 24, 25, 29, 30, 31.

</details>
