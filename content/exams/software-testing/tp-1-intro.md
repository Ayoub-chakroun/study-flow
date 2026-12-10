---
id: st-tp1
subject: software-testing
type: past-exam
kind: td
year: 2026
session: TP 1
duration_min: 90
lang: fr
source: ISIMM L2 Info, TP 1 "Introduction au test des logiciels" 2025/2026, Dr. Sarra Mejri (the code listing of activity 1.1 is an image that could not be read, so the solution uses the user story only; answers written for this app)
---

## Terms

cas de test :: test case
user story :: user story (a short need written from the user's view)
résultat attendu / obtenu :: expected / actual result
test exhaustif :: exhaustive testing
traçabilité :: traceability
valeur maximale :: maximum value

### Exercice 1 : Identifier les défauts d'une application populaire
topics: [testing-fundamentals]

Choisir une application populaire. Identifier et exécuter cinq cas de test pour deux ou trois fonctionnalités, avec des résultats contrastés (OK ou KO), en suivant le modèle de description d'un cas de test.

<details><summary>Solution</summary>

A test case template that works for any application: **ID**, **feature and user story**, **precondition**, **steps**, **test data**, **expected result**, **actual result**, **verdict (OK or KO)**.

Example for a messaging app (replace it by the real result of your tests):

| ID | Feature | Test data and steps | Expected | Verdict |
| --- | --- | --- | --- | --- |
| T1 | Login | Valid email and password, press Login | Home page opens | OK |
| T2 | Login | Valid email, wrong password | Clear error message, no access | OK |
| T3 | Login | Empty email and password | Message asking to fill the fields | OK |
| T4 | Send message | Text of 5 000 characters | Message is sent or a clear limit message appears | KO if the app freezes |
| T5 | Send message | Send while offline | Message is queued and sent later | KO if it is lost without a warning |

Vary the user story: a normal path, a wrong-input path and an extreme-input path. Contrasting results (OK and KO) show that you tried to break the application and not only to confirm it.

</details>

### Exercice 2 : Test exhaustif possible ?
topics: [testing-fundamentals, black-box-techniques]

User story : « En tant qu'utilisateur, je veux entrer deux entiers strictement positifs et obtenir une indication de quel nombre est le plus grand, ou bien si les deux sont égaux. » Déterminer et exécuter tous les cas de test possibles.

<details><summary>Solution</summary>

All possible test cases is a trap: there are infinitely many pairs of strictly positive integers, and even with a 32-bit `int` there are about (2^31)^2 = 2^62, around 4.6 x 10^18 pairs. At 1 million tests per second that is about 146 000 years. This is principle 2: **exhaustive testing is impossible**.

So we choose with equivalence partitioning. There are three valid classes: a > b, a < b, a = b. Add boundary values (1 is the smallest allowed, and the largest int) and invalid inputs (0, negative, text, empty).

| Test | a | b | Expected |
| --- | --- | --- | --- |
| 1 | 7 | 3 | a is greater |
| 2 | 3 | 7 | b is greater |
| 3 | 5 | 5 | equal |
| 4 | 1 | 1 | equal (smallest values) |
| 5 | 1 | 2 | b is greater (boundary) |
| 6 | 2147483647 | 2147483646 | a is greater (largest int) |
| 7 | 0 | 5 | rejected (not strictly positive) |
| 8 | -4 | 5 | rejected |
| 9 | "x" | 5 | rejected |

</details>

### Exercice 3 : Programmer et tester
topics: [testing-fundamentals, black-box-techniques]

User story : « En tant qu'analyste de données, je souhaite trouver rapidement la position de la valeur maximale dans un tableau d'entiers. » Écrire la classe Java, identifier les cas de test, les exécuter, corriger en cas d'échec et documenter.

<details><summary>Solution</summary>

A first version, with a decision on the special cases:

```java
public class MaxFinder {
    // returns the index of the first maximum, or -1 for null or empty array
    public static int positionOfMax(int[] t) {
        if (t == null || t.length == 0) return -1;
        int pos = 0;
        for (int i = 1; i < t.length; i++) {
            if (t[i] > t[pos]) pos = i;
        }
        return pos;
    }
}
```

Test cases (the choice "first maximum" and "-1 when empty" is a decision to write down):

| ID | Input | Expected |
| --- | --- | --- |
| 1 | [4] | 0 |
| 2 | [9, 3, 5] | 0 (maximum at the start) |
| 3 | [3, 9, 5] | 1 (middle) |
| 4 | [3, 5, 9] | 2 (end) |
| 5 | [-8, -3, -5] | 1 (all negative) |
| 6 | [6, 6, 6] | 0 (all equal, first one) |
| 7 | [2, 9, 9] | 1 (duplicates of the maximum) |
| 8 | [] | -1 |
| 9 | null | -1 |

Typical failures when writing it the first time: starting with `max = 0` instead of the first element breaks test 5; using `>=` returns the last maximum so tests 6 and 7 fail. Documenting for traceability means writing, for each failed test, the failure, the cause (defect), the fix and the rerun result. For example: "Test 5 KO, returned 0 instead of 1 because max was initialised to 0 (defect). Fixed by starting from t[0]. Rerun: OK. All 9 tests OK."

</details>
