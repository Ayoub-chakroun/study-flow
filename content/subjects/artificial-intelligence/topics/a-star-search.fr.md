---
id: a-star-search
title: Recherche heuristique et A*
lang: fr
---

## Learn

### Pourquoi des heuristiques

La recherche aveugle (BFS, DFS) est systématique mais explore beaucoup trop d'états sur les grands problèmes. Une **heuristique** est une information supplémentaire qui guide la recherche vers les états prometteurs. Une bonne heuristique dépend du problème. Une heuristique faible aide à peine, et une heuristique forte peut être difficile à trouver.

### L'évaluation de A*

Pour chaque nœud n, A* utilise

f(n) = g(n) + h(n)

- `g(n)` est le coût **réel** du départ jusqu'à n. Il est connu et exact.
- `h(n)` est le coût **estimé** de n jusqu'au but.
- `f(n)` est le coût total estimé du meilleur chemin passant par n.

A* développe toujours le nœud ouvert de **plus petit f**. Si h(n) = 0 partout, A* est exactement l'**algorithme de Dijkstra**.

### Algorithme

On garde deux ensembles, **Ouvert** (nœuds à développer) et **Fermé** (déjà développés).

1. Mettre le départ dans Ouvert avec g = 0.
2. Prendre le nœud s d'Ouvert de plus petit f. Le passer dans Fermé. Si s est le but, s'arrêter.
3. Pour chaque voisin v de s, calculer `g' = g(s) + coût(s, v)`.
   - Si v n'est dans aucun ensemble, l'ajouter à Ouvert avec g'.
   - Si v est déjà connu avec un g plus grand, le mettre à jour avec le meilleur g' (et le remettre dans Ouvert s'il était dans Fermé).
4. Recommencer.

### Heuristiques admissibles et consistantes

- **Admissible :** h(n) ≤ h*(n) pour tout n, où h* est le vrai coût restant. Elle ne surestime jamais. Avec une h admissible, A* trouve le chemin **optimal**.
- **Consistante (monotone) :** h(n) ≤ coût(n, m) + h(m) pour chaque arc. La consistance implique l'admissibilité, mais pas l'inverse. Avec une h consistante, un nœud n'est jamais rouvert.
- **Dominance :** si h2(n) ≥ h1(n) pour tout n et que les deux sont admissibles, h2 domine h1 et A* développe moins de nœuds. Pour le taquin à 8 pièces, la distance de Manhattan domine le nombre de pièces mal placées.

### Exemple détaillé (exercice du cours)

Le graphe a 10 nœuds. Les coûts des arcs sont :

- A-B 2, A-E 3, A-C 5, B-C 4, B-D 5, C-D 4, C-E 1
- C-G 9, C-F 4, D-F 3, E-G 12, E-I 11, F-G 8
- F-H 2, G-H 2, G-I 7, G-J 6, I-J 8, J-H 9

L'heuristique vers H est : A 9, B 7, C 3, D 2, E 6, F 1, G 2, H 0, I 4, J 6. Trouver le plus court chemin de A à H.

Avance pas à pas ci-dessous. Quand deux nœuds ont le même f, on prend celui de plus petit g.

<visual name="astar-steps"></visual>

Le déroulement, écrit comme dans le cours (nœud(g, f)) :

| Étape | Choisi | Ouvert après |
| --- | --- | --- |
| 1 | A(0, 9) | B(2, 9), C(5, 8), E(3, 9) |
| 2 | C(5, 8) | B(2, 9), E(3, 9), D(9, 11), F(9, 10), G(14, 16) |
| 3 | B(2, 9) | E(3, 9), D(7, 9), F(9, 10), G(14, 16) |
| 4 | E(3, 9) | D(7, 9), F(9, 10), G(14, 16), C(4, 7), I(14, 18) |
| 5 | C(4, 7) | D(7, 9), F(8, 9), G(13, 15), I(14, 18) |
| 6 | D(7, 9) | F(8, 9), G(13, 15), I(14, 18) |
| 7 | F(8, 9) | G(13, 15), I(14, 18), H(10, 10) |
| 8 | H(10, 10) | but atteint |

À l'étape 3, D s'améliore de g = 9 à 7 en passant par B. À l'étape 4, C s'améliore de 5 à 4 en passant par E, donc C repasse de Fermé à Ouvert. Cela arrive parce que cette h est admissible mais **pas consistante** : pour l'arc E vers C, h(E) = 6 est plus grand que le coût 1 plus h(C) = 3.

**Réponse : le plus court chemin est A, E, C, F, H de coût 3 + 1 + 4 + 2 = 10.** L'heuristique est admissible : par exemple, le vrai coût de A à H est 10 et h(A) = 9.

## Learn (beginner)

### Marcher jusqu'à la maison d'un ami

Tu connais les routes que tu as déjà parcourues : c'est g, la vraie distance derrière toi. Tu devines aussi, en regardant au loin, à quelle distance est encore la maison : c'est h. A* continue toujours depuis l'endroit où « distance derrière + estimation devant » est la plus petite. Dijkstra ignorerait l'estimation et marcherait autant dans toutes les directions.

### Une bonne estimation est optimiste

Si ton estimation n'est jamais plus grande que la vraie distance, A* peut lui faire confiance et trouve toujours la meilleure route. Si ton estimation peut être trop grande, A* risque d'écarter la meilleure route parce qu'elle avait l'air trop longue.

### Une mauvaise estimation est juste lente

Si l'estimation vaut toujours 0, A* fonctionne quand même. Il se comporte simplement comme Dijkstra et explore beaucoup.

### Vérifie-toi

Quel nœud A* développe-t-il ensuite ?

<details><summary>Réponse</summary>

Le nœud ouvert de plus petit f.

</details>

### En une phrase

A* choisit le nœud de plus petit coût déjà parcouru plus coût restant estimé, et trouve le meilleur chemin quand l'estimation n'exagère jamais.

## Key points

- f(n) = g(n) + h(n). A* développe le plus petit f.
- Admissible : h ne surestime jamais. Donne une solution optimale.
- Consistante : h(n) ≤ coût(n, m) + h(m). Consistante implique admissible.
- h = 0 donne Dijkstra. Une heuristique dominante développe moins de nœuds.
- Avec une h non consistante, un nœud fermé peut être rouvert avec un meilleur g.
- Exemple du cours : A, E, C, F, H de coût 10.

## Cards

Q: Que signifie f(n) = g(n) + h(n) ?
A: Le coût total estimé en passant par n : le coût réel déjà parcouru plus le coût estimé jusqu'au but.

Q: Quel nœud A* développe-t-il ensuite ?
A: Le nœud ouvert de plus petit f.

Q: Qu'est-ce qu'une heuristique admissible ?
A: Une heuristique qui ne surestime jamais le vrai coût restant : h(n) ≤ h*(n).

Q: Qu'est-ce qu'une heuristique consistante ?
A: Une heuristique avec h(n) ≤ coût(n, m) + h(m) pour chaque arc. Elle implique l'admissibilité.

Q: Que se passe-t-il si h = 0 partout ?
A: A* devient l'algorithme de Dijkstra.

Q: Que veut dire que h2 domine h1 ?
A: h2(n) ≥ h1(n) pour tout n, les deux étant admissibles. A* avec h2 développe moins de nœuds.

Q: Un nœud peut-il être rouvert dans A* ?
A: Oui, si h n'est pas consistante et qu'un meilleur g est trouvé pour un nœud fermé.

Q: Quelle est la meilleure heuristique pour le taquin à 8 pièces, pièces mal placées ou distance de Manhattan ?
A: La distance de Manhattan, qui domine le nombre de pièces mal placées.

## Quiz

### Que fait A* si h surestime ?
- [ ] Il reste optimal
- [x] Il peut manquer le chemin optimal
- [ ] Il devient une BFS
> C'est l'admissibilité qui garantit l'optimalité.

### Avec h = 0, A* est...
- [ ] DFS
- [x] Dijkstra
- [ ] La recherche gloutonne
> f = g, donc il trie seulement selon le coût réel.

### Pour le graphe du cours, quel est le coût du plus court chemin de A à H ?
- [ ] 9
- [x] 10
- [ ] 11
> A, E, C, F, H coûte 3 + 1 + 4 + 2 = 10.

### Laquelle implique l'autre ?
- [x] Consistante implique admissible
- [ ] Admissible implique consistante
- [ ] Elles sont équivalentes
> La consistance est plus forte.

## Practice

1. Valeurs dans Ouvert : B(g 2, h 7), C(g 5, h 3), E(g 3, h 6). Lequel est développé ?
   <details><summary>Solution</summary>

   f(B) = 9, f(C) = 8, f(E) = 9. C a le plus petit f, donc C est développé.

   </details>

2. Égalité dans A* : deux nœuds ouverts ont f = 9, avec g = 2 et g = 3. Lequel choisirais-tu, et est-ce que cela change la justesse ?
   <details><summary>Solution</summary>

   Le cours prend le plus petit g (donc B(2, 9) avant E(3, 9)). Les deux choix sont corrects avec une heuristique admissible, mais le nombre d'étapes peut changer. Choisir le plus grand g (le nœud de plus petit h) atteint souvent le but plus tôt.

   </details>

3. L'heuristique de l'exemple est-elle admissible ? Vérifie A et B.
   <details><summary>Solution</summary>

   Vraies distances jusqu'à H : A a 10 (A, E, C, F, H) et B a 10 (B, C, F, H = 4 + 4 + 2). Ici h(A) = 9 ≤ 10 et h(B) = 7 ≤ 10. C'est vrai pour chaque nœud, par exemple h(C) = 3 ≤ 6, donc h est admissible.

   </details>
