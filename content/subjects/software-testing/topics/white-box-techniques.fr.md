---
id: white-box-techniques
title: Techniques boîte blanche et couverture
lang: fr
---

## Learn

### L'idée

Les techniques boîte blanche tirent les tests de la **structure** du code. On les utilise surtout au niveau composant. La couverture nous dit quelle part de la structure les tests ont exercée.

### Graphe de flot de contrôle (GFC)

Un GFC représente un programme par des **nœuds** (un bloc d'instructions de base, ou une décision) et des **arcs** (les sauts possibles). Un nœud de décision a deux arcs sortants, vrai et faux. Une boucle donne un nœud de décision avec un arc qui revient en arrière.

```python
def f(x):
    if x > 0:       # décision D
        y = 1       # bloc A
    else:
        y = 2       # bloc B
    return y        # bloc C
```

Nœuds : D, A, B, C. Arcs : D vers A (vrai), D vers B (faux), A vers C, B vers C.

### Couverture des instructions

Couverture des instructions = instructions exécutées par les tests divisées par toutes les instructions. Pour 100 %, chaque instruction s'exécute au moins une fois. Dans l'exemple, `x = 5` exécute la décision, A et C mais jamais B, donc B est manqué. Ajouter `x = -1` permet d'atteindre 100 %.

### Couverture des décisions (branches)

Couverture des décisions = issues de décisions exercées divisées par toutes les issues. Chaque décision doit être vraie au moins une fois et fausse au moins une fois. Elle est plus forte que la couverture des instructions : **100 % de couverture des décisions garantit 100 % de couverture des instructions**, mais pas l'inverse.

```python
if x > 0:
    y = 1
print(y)
```

Le test x = 5 exécute chaque instruction (100 % de couverture des instructions), mais la décision n'a jamais été fausse, donc la couverture des décisions n'est que de 50 %. Un second test avec x = -1 la complète.

### Chemins et complexité cyclomatique

Un **chemin** est une suite de nœuds du début à la fin. Les boucles peuvent créer beaucoup de chemins, donc tester tous les chemins est en général impossible. La **complexité cyclomatique** donne le nombre de chemins indépendants :

V = E - N + 2, ou V = nombre de décisions + 1

C'est une borne inférieure du nombre de tests nécessaires pour une couverture complète des branches, et un indicateur de la complexité (et du risque) d'une fonction.

### Exemple corrigé : le tri à bulles (examen 2022/2023)

```c
void fonction(int T[], int n) {
    for (i = 0; i < n-1; i++) {            // nœud 2
        for (j = 0; j < n-i-1; j++) {      // nœud 4
            if (T[j] > T[j+1]) {           // nœud 5
                temp = T[j]; T[j] = T[j+1]; T[j+1] = temp;   // nœud 6
            }
        }
    }
}
```

La fonction trie le tableau dans l'ordre croissant (tri à bulles).

| Nœud | Sens |
| --- | --- |
| 1 | `i = 0` |
| 2 | décision `i < n-1` |
| 3 | `j = 0` |
| 4 | décision `j < n-i-1` |
| 5 | décision `T[j] > T[j+1]` |
| 6 | l'échange |
| 7 | `j++` |
| 8 | `i++` |
| 9 | fin |

<figure class="fig">
<svg viewBox="0 0 340 416" role="img" aria-label="Graphe de flot de contrôle du tri à bulles">
<path class="f-line" d="M110.0,40.0 L110.0,57.0"/>
<polygon class="f-head" points="110.0,66.0 104.0,55.0 116.0,55.0"/>
<path class="f-line" d="M110.0,102.0 L110.0,119.0"/>
<polygon class="f-head" points="110.0,128.0 104.0,117.0 116.0,117.0"/>
<path class="f-line" d="M110.0,164.0 L110.0,181.0"/>
<polygon class="f-head" points="110.0,190.0 104.0,179.0 116.0,179.0"/>
<path class="f-line" d="M110.0,226.0 L110.0,243.0"/>
<polygon class="f-head" points="110.0,252.0 104.0,241.0 116.0,241.0"/>
<path class="f-line" d="M110.0,288.0 L110.0,305.0"/>
<polygon class="f-head" points="110.0,314.0 104.0,303.0 116.0,303.0"/>
<path class="f-line" d="M110.0,350.0 L110.0,367.0"/>
<polygon class="f-head" points="110.0,376.0 104.0,365.0 116.0,365.0"/>
<text class="f-xs f-halo" x="102" y="120.0">vrai</text>
<text class="f-xs f-halo" x="102" y="244.0">vrai</text>
<text class="f-xs f-halo" x="102" y="306.0">vrai</text>
<path class="f-line" d="M196.0,84.0 L226.0,84.0"/>
<polygon class="f-head" points="235.0,84.0 224.0,90.0 224.0,78.0"/>
<text class="f-xs f-halo" x="216" y="77.0">faux</text>
<path class="f-line" d="M196.0,208.0 L226.0,208.0"/>
<polygon class="f-head" points="235.0,208.0 224.0,214.0 224.0,202.0"/>
<text class="f-xs f-halo" x="216" y="201.0">faux</text>
<path class="f-line" d="M196.0,270.0 L210.0,270.0 L210.0,394.0 L205.0,394.0"/>
<polygon class="f-head" points="196.0,394.0 207.0,388.0 207.0,400.0"/>
<text class="f-xs f-halo" x="216" y="337.0">faux</text>
<path class="f-line" d="M24.0,394.0 L12.0,394.0 L12.0,208.0 L15.0,208.0"/>
<polygon class="f-head" points="24.0,208.0 13.0,214.0 13.0,202.0"/>
<path class="f-line" d="M285.0,190.0 L285.0,116.0 L150.0,116.0 L150.0,111.0"/>
<polygon class="f-head" points="150.0,102.0 156.0,113.0 144.0,113.0"/>
<rect class="f-a" x="24.0" y="4" width="172" height="36" rx="6"/>
<text class="f-c" x="110" y="27.2">1: i = 0</text>
<rect class="f-p" x="24.0" y="66" width="172" height="36" rx="6"/>
<text class="f-c" x="110" y="89.2">2: i &lt; n-1 ?</text>
<rect class="f-a" x="24.0" y="128" width="172" height="36" rx="6"/>
<text class="f-c" x="110" y="151.2">3: j = 0</text>
<rect class="f-p" x="24.0" y="190" width="172" height="36" rx="6"/>
<text class="f-c" x="110" y="213.2">4: j &lt; n-i-1 ?</text>
<rect class="f-p" x="24.0" y="252" width="172" height="36" rx="6"/>
<text class="f-c" x="110" y="275.2">5: T[j] &gt; T[j+1] ?</text>
<rect class="f-a" x="24.0" y="314" width="172" height="36" rx="6"/>
<text class="f-c" x="110" y="337.2">6: échange</text>
<rect class="f-a" x="24.0" y="376" width="172" height="36" rx="6"/>
<text class="f-c" x="110" y="399.2">7: j++</text>
<rect class="f-g" x="235.0" y="66" width="100" height="36" rx="18"/>
<text class="f-c" x="285" y="89.2">9: fin</text>
<rect class="f-a" x="235.0" y="190" width="100" height="36" rx="6"/>
<text class="f-c" x="285" y="213.2">8: i++</text>
</svg>
</figure>

Il y a 9 nœuds et 11 arcs, donc V = 11 - 9 + 2 = 4, ce qui correspond à 3 décisions + 1.

**Chemins qui couvrent tous les nœuds.** Un seul chemin suffit : 1, 2, 3, 4, 5, 6, 7, 4, 8, 2, 9. Données de test : n = 2 et T = [2, 1]. L'échange a lieu, puis la boucle interne se termine, puis la boucle externe se termine.

**Chemins pour la couverture des branches.** Il faut aussi que la décision 5 soit fausse : 1, 2, 3, 4, 5, 7, 4, 8, 2, 9 avec n = 2 et T = [1, 2] (pas d'échange). Le chemin 1, 2, 9 (n = 1, T = [7]) saute les deux boucles : un bon test en plus, car c'est le cas vide.

Note que le chemin 3, 4, 8 est **infaisable**. On n'atteint le nœud 3 que si i < n - 1, donc n - i - 1 vaut au moins 1. Le premier test de la boucle interne est donc toujours vrai.

## Learn (beginner)

### Le plan d'un bâtiment

Imagine que le code est un bâtiment. La couverture des instructions, c'est visiter chaque **pièce**. La couverture des décisions, c'est passer par chaque **porte**, dans les deux sens. Tu peux visiter toutes les pièces et rater quand même une porte, par exemple une qui ramène dans une pièce déjà vue.

### La carte routière

Un graphe de flot de contrôle est une carte routière du programme : les cercles sont les endroits où il se passe quelque chose, les losanges sont les carrefours, et les flèches sont les routes. Tes tests sont des trajets. La couverture dit combien de routes tes trajets ont empruntées.

### Pourquoi compter les chemins ?

Si une carte routière a une boucle, tu peux en faire le tour 1, 2, 3, ... fois, donc le nombre de chemins est énorme. C'est pour ça qu'on compte les chemins indépendants avec V = E - N + 2 au lieu de tous les chemins.

### Vérifie-toi

Comment calcule-t-on la couverture des instructions ?

<details><summary>Réponse</summary>

Les instructions exécutées divisées par le total des instructions.

</details>

### En une phrase

Le test boîte blanche vérifie que tes tests sont passés par chaque instruction et chaque issue de décision du code.

## Key points

- Les tests boîte blanche utilisent la structure du code. Un GFC montre les nœuds et les arcs.
- Couverture des instructions : instructions exécutées divisées par toutes les instructions.
- Couverture des décisions : issues exécutées divisées par toutes les issues. 100 % des décisions implique 100 % des instructions, pas l'inverse.
- Complexité cyclomatique V = E - N + 2 = décisions + 1.
- Le test exhaustif des chemins est impossible quand il y a des boucles.

## Cards

Q: Que représentent les nœuds et les arcs dans un GFC ?
A: Les nœuds sont des blocs d'instructions ou des décisions. Les arcs sont les transferts de contrôle possibles.

Q: Comment calcule-t-on la couverture des instructions ?
A: Les instructions exécutées divisées par le total des instructions.

Q: Comment calcule-t-on la couverture des décisions ?
A: Les issues de décisions exécutées divisées par le total des issues (chaque décision a vrai et faux).

Q: Laquelle est la plus forte, la couverture des instructions ou des décisions ?
A: La couverture des décisions : 100 % de couverture des décisions implique 100 % de couverture des instructions.

Q: Formule de la complexité cyclomatique ?
A: V = E - N + 2, qui est aussi égal au nombre de décisions plus 1.

Q: Quel est le V du GFC d'un tri à bulles avec 2 boucles imbriquées et 1 if interne ?
A: 4 (3 décisions plus 1).

Q: Pourquoi ne peut-on pas tester tous les chemins d'un code avec une boucle ?
A: Chaque nombre d'itérations de la boucle donne un chemin différent, donc le nombre explose.

## Quiz

### Un test exécute chaque instruction. Qu'est-ce qui est garanti ?
- [ ] 100 % de couverture des décisions
- [x] 100 % de couverture des instructions
- [ ] Il ne reste aucun défaut
> La couverture des instructions ne dit rien des issues fausses non prises.

### Un GFC a 10 arcs et 8 nœuds. Que vaut V ?
- [ ] 2
- [x] 4
- [ ] 6
> V = 10 - 8 + 2 = 4.

### Que donne `if (x > 0) y = 1;` avec seulement x = 5 ?
- [x] 100 % des instructions, 50 % des décisions
- [ ] 50 % des instructions, 100 % des décisions
- [ ] 100 % pour les deux
> L'issue fausse n'a jamais été prise.

## Practice

1. Une fonction a un `if` dans une boucle `while` et un autre `if` après la boucle. Combien de décisions, et que vaut V ?
   <details><summary>Solution</summary>

   Il y a 3 décisions : la condition du while et les deux if. Donc V = 3 + 1 = 4.

   </details>

2. Donne des données de test pour 100 % de couverture des décisions de `if (a > 0 && b > 0) z = 1; else z = 2;` quand les conditions sont traitées comme une seule décision.
   <details><summary>Solution</summary>

   Un test où toute la condition est vraie, par exemple a = 1, b = 1, et un où elle est fausse, par exemple a = 0, b = 1. L'issue fausse de chaque condition individuelle n'est pas forcément testée : cela demande la couverture des conditions, une technique avancée.

   </details>
