---
id: ai-td-astar
subject: artificial-intelligence
type: past-exam
kind: td
year: 2026
session: TD A*
duration_min: 45
lang: fr
source: ISIMM, Fondements de l'IA, exercice sur les méthodes heuristiques (algorithme A*) 2025/2026, Dr N. Haffar (graph read from the sheet, solution table follows the printed correction)
---

## Terms

méthodes heuristiques :: heuristic methods
plus court chemin :: shortest path
fonction heuristique :: heuristic function
ouverts / fermés :: open list / closed list
coût de passage :: edge cost
sommet :: vertex (node)

### Exercice : Algorithme A*
topics: [a-star-search]

Soit le graphe suivant (le coût de chaque arc est donné). On souhaite calculer le plus court chemin de A à H. Arcs : A-B 2, A-E 3, A-C 5, B-C 4, B-D 5, C-D 4, C-E 1, C-G 9, C-F 4, D-F 3, E-G 12, E-I 11, F-G 8, F-H 2, G-H 2, G-I 7, G-J 6, I-J 8, J-H 9. Heuristique h vers H : A 9, B 7, C 3, D 2, E 6, F 1, G 2, H 0, I 4, J 6. (1) Appliquez l'algorithme A* avec h. (2) Donnez le plus court chemin de A à H et sa valeur.

<details><summary>Solution</summary>

Notation: node(g, f) with f = g + h. At each round take the open node with the smallest f (smaller g on a tie), move it to Closed, and update its neighbours (a better g puts a node back in Open).

| Step | Chosen | Open after the step |
| --- | --- | --- |
| Init | | A(0, 9) |
| 1 | A(0, 9) | B(2, 9), C(5, 8), E(3, 9) |
| 2 | C(5, 8) | B(2, 9), E(3, 9), D(9, 11), F(9, 10), G(14, 16) |
| 3 | B(2, 9) | E(3, 9), D(7, 9), F(9, 10), G(14, 16) |
| 4 | E(3, 9) | D(7, 9), F(9, 10), G(14, 16), C(4, 7), I(14, 18) |
| 5 | C(4, 7) | D(7, 9), F(8, 9), G(13, 15), I(14, 18) |
| 6 | D(7, 9) | F(8, 9), G(13, 15), I(14, 18) |
| 7 | F(8, 9) | G(13, 15), I(14, 18), H(10, 10) |
| 8 | H(10, 10) | goal selected, stop |

Updates to notice: at step 3, D gets g = 7 (via B) instead of 9. At step 4, C gets g = 4 (via E) instead of 5, so C leaves Closed and returns to Open. At step 5, F gets 8 and G gets 13.

**Shortest path: A, E, C, F, H with cost 3 + 1 + 4 + 2 = 10.**

Remark: the heuristic is admissible (never above the real remaining cost), which is why the result is optimal. It is not consistent (edge E to C: h(E) = 6 > 1 + h(C) = 4), which is why C had to be reopened.

</details>
