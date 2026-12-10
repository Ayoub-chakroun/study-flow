---
id: ai-td-games
subject: artificial-intelligence
type: past-exam
kind: td
year: 2026
session: TD Games
duration_min: 45
lang: fr
source: ISIMM, Fondements de l'IA, série "Application des algorithmes aux jeux", exercice 1 (tree read from the sheet), 2025/2026, Dr N. Haffar
---

## Terms

arbre de jeu :: game tree
nœud maximisant / minimisant :: MAX node / MIN node
élagage alpha-bêta :: alpha-beta pruning
nœuds coupés :: pruned nodes
joueur gagnant :: winning player
ordre de parcours :: order of traversal
feuilles :: leaves

### Exercice 1 : Min-max et alpha-bêta
topics: [minimax-alpha-beta]

L'arbre de jeu a pour racine a (nœud maximisant). Le niveau 1 (min) contient b, c, d. Le niveau 2 (max) contient e, f sous b ; g, h, i sous c ; j, k sous d. Les feuilles, de gauche à droite, valent : e (4, 8), f (8, 3), g (7, 9), h (4, 1), i (0, 5), j (7, 8), k (1, 5). (1) Appliquer min-max. Quel joueur gagne ? (2) Appliquer α-β avec α = -∞, β = +∞, les fils parcourus de gauche à droite. Indiquer les valeurs intermédiaires de α et β et les nœuds coupés. (3) L'ordre de parcours des fils est-il important ?

<details><summary>Solution</summary>

**1. Minimax.** e = 8, f = 8, so b = 8. g = 9, h = 4, i = 5, so c = min(9, 4, 5) = 4. j = 8, k = 5, so d = 5. The root a = max(8, 4, 5) = **8**. MAX wins by playing towards b. (The printed correction writes g = 7, but max(7, 9) = 9. It does not change c or the root.)

**2. Alpha-beta, left to right.**

| Node | α, β on arrival | Result |
| --- | --- | --- |
| a | -∞, +∞ | |
| b | -∞, +∞ | |
| e | -∞, +∞ | leaves 4 and 8, e = 8, then α(b) stays -∞ and β(b) = 8 |
| f | -∞, 8 | first leaf 8 gives α = 8 ≥ β = 8: the leaf **3 is cut**. f = 8, b = 8, so α(a) = 8 |
| c | 8, +∞ | |
| g | 8, +∞ | leaves 7 and 9, g = 9, so β(c) = 9 |
| h | 8, 9 | leaves 4 and 1, h = 4, so β(c) = 4 ≤ α = 8: node **i is cut** |
| d | 8, +∞ | |
| j | 8, +∞ | leaves 7 and 8, j = 8, so β(d) = 8 ≤ α = 8: node **k is cut** |

Root value: 8. Cut: leaf 3 (under f), node i (with leaves 0 and 5) and node k (with leaves 1 and 5). That is 9 leaves examined out of 14.

**3. Order of traversal.** For min-max, no: all nodes are visited anyway. For alpha-beta, yes: the better the moves are explored first, the earlier the cuts happen. With the worst order there may be no cut at all.

</details>
