---
id: big-o
title: La notation grand O
lang: fr
---

## Learn

Le grand O indique à quel point un algorithme ralentit quand son entrée grandit. Il permet de comparer deux solutions sans les exécuter.

On appelle **n** la taille de l'entrée. Le grand O ignore le temps exact et ne garde que la forme de la croissance.

### Exemple détaillé

Compte les étapes de ce code pour une liste de n éléments :

```python
for i in range(n):        # s'exécute n fois
    for j in range(n):    # s'exécute n fois pour chaque i
        total += 1        # 1 étape
```

1. La boucle intérieure fait n étapes.
2. La boucle extérieure la répète n fois.
3. Total : n × n = n² étapes, donc le code est en **O(n²)**.

<visual name="loop-grid"></visual>

### Les vitesses de croissance courantes

| Grand O | Nom | n = 10 | n = 1 000 | Code typique |
| --- | --- | --- | --- | --- |
| O(1) | constante | 1 | 1 | lire `list[0]` |
| O(log n) | logarithmique | ~3 | ~10 | recherche dichotomique |
| O(n) | linéaire | 10 | 1 000 | une boucle |
| O(n log n) | quasi linéaire | ~33 | ~10 000 | tri fusion |
| O(n²) | quadratique | 100 | 1 000 000 | deux boucles imbriquées |

### Comment trouver le grand O d'un code

<figure class="fig">
<svg viewBox="0 0 340 435" role="img" aria-label="Trouver le grand O de boucles imbriquées ou successives">
<rect class="f-a" x="6" y="4" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="25.4">Regarder chaque</text>
<text class="f-s f-ink" x="92" y="42.4">boucle</text>
<path class="f-line" d="M92.0,54.0 L92.0,85.0"/>
<polygon class="f-head" points="92.0,94.0 86.0,83.0 98.0,83.0"/>
<rect class="f-p" x="6" y="94" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="115.4">Une boucle est-elle</text>
<text class="f-s f-ink" x="92" y="132.4">dans une autre ?</text>
<rect class="f-a" x="212" y="94" width="124" height="50" rx="6"/>
<text class="f-s f-ink" x="274" y="115.4">Additionner :</text>
<text class="f-s f-ink" x="274" y="132.4">n + n = 2n</text>
<path class="f-line" d="M178.0,119.0 L203.0,119.0"/>
<polygon class="f-head" points="212.0,119.0 201.0,125.0 201.0,113.0"/>
<text class="f-xs f-halo" x="195" y="112.0">non</text>
<path class="f-line" d="M92.0,144.0 L92.0,175.0"/>
<polygon class="f-head" points="92.0,184.0 86.0,173.0 98.0,173.0"/>
<text class="f-xs f-halo" x="100" y="169.0">oui</text>
<rect class="f-a" x="6" y="184" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="205.4">Multiplier : n × n</text>
<text class="f-s f-ink" x="92" y="222.4">= n²</text>
<path class="f-line" d="M92.0,234.0 L92.0,265.0"/>
<polygon class="f-head" points="92.0,274.0 86.0,263.0 98.0,263.0"/>
<rect class="f-a" x="6" y="274" width="172" height="50" rx="6"/>
<text class="f-s f-ink" x="92" y="295.4">Garder le plus</text>
<text class="f-s f-ink" x="92" y="312.4">grand terme</text>
<path class="f-line" d="M92.0,324.0 L92.0,355.0"/>
<polygon class="f-head" points="92.0,364.0 86.0,353.0 98.0,353.0"/>
<rect class="f-g" x="6" y="364" width="172" height="67" rx="6"/>
<text class="f-s f-ink" x="92" y="385.4">Supprimer les</text>
<text class="f-s f-ink" x="92" y="402.4">constantes : 2n</text>
<text class="f-s f-ink" x="92" y="419.4">devient n</text>
<path class="f-line" d="M274.0,144.0 L274.0,299.0 L187.0,299.0"/>
<polygon class="f-head" points="178.0,299.0 189.0,293.0 189.0,305.0"/>
</svg>
</figure>

### Règles

- Supprimer les constantes : O(3n) est O(n).
- Garder le plus grand terme : O(n² + n) est O(n²).
- Les boucles l'une après l'autre s'additionnent ; les boucles imbriquées se multiplient.

<details><summary>Vérifie-toi : que vaut O(5n + n²) ?</summary>

O(n²). On supprime la constante 5, puis on garde le plus grand terme.

</details>

### Erreur fréquente

Deux boucles ne font pas toujours O(n²). Si elles s'exécutent l'une après l'autre, cela fait n + n = 2n, donc O(n).

## Learn (beginner)

### Pourquoi c'est important

Imagine deux amis qui ont tous deux écrit un code qui trie une liste. Les deux marchent. Lequel est le meilleur ?

Tu pourrais les chronométrer, mais la réponse change selon l'ordinateur. Le grand O donne une réponse qui ne dépend pas de l'ordinateur. Il dit comment le travail augmente quand l'entrée grandit.

### Partir d'une situation réelle

Yassine et Mariem doivent chacun trouver leur copie dans une pile de copies d'examen, triées par nom.

- **Yassine** regarde chaque copie, une par une. 1 000 copies peuvent demander 1 000 coups d'œil.
- **Mariem** ouvre au milieu, regarde si son nom vient avant ou après, et jette la mauvaise moitié. Puis elle recommence.

Appuie sur Démarrer. La barre est la pile qu'il leur reste à parcourir :

<visual name="paper-race"></visual>

Mariem a besoin d'environ 10 coups d'œil pour 1 000 copies. C'est toute l'idée du grand O : le travail de Yassine grandit avec la pile, celui de Mariem grandit à peine.

### La lettre « n »

On utilise la lettre **n** pour la taille de l'entrée. Dans la course, n est le nombre de copies de la pile.

Le grand O décrit le nombre d'étapes comme une formule en n. La méthode de Yassine est en **O(n)** : ses coups d'œil grandissent comme n. Celle de Mariem est en **O(log n)** : ses coups d'œil grandissent très lentement.

### Compter les étapes, ligne par ligne

Comptons les étapes d'un tout petit programme.

```python
for i in range(n):
    print(i)
```

La boucle s'exécute une fois par élément. Avec n = 5 elle affiche 5 fois ; avec n = 100, 100 fois. Le travail grandit exactement comme n, donc c'est du **O(n)**.

Maintenant, une boucle dans une boucle :

```python
for i in range(n):
    for j in range(n):
        print(i, j)
```

Pour chacune des n valeurs de i, la boucle intérieure s'exécute n fois. Cela fait n × n étapes.

Chaque point ci-dessous est une étape. Bouge le curseur et appuie sur Lecture :

<visual name="loop-grid"></visual>

| n | étapes (n × n) |
| --- | --- |
| 2 | 4 |
| 10 | 100 |
| 1 000 | 1 000 000 |

Quand n devient 10 fois plus grand, le travail devient 100 fois plus grand. On l'écrit **O(n²)**.

<details><summary>Vérifie-toi : une boucle sur n éléments, puis une autre boucle sur n éléments, non imbriquées. Combien d'étapes ?</summary>

n + n = 2n étapes. C'est toujours du **O(n)**, car le grand O ignore le 2. Les boucles sont côte à côte, donc elles s'additionnent au lieu de se multiplier.

</details>

### Pourquoi on ignore les petits détails

Le grand O ne s'intéresse qu'à ce qui se passe quand n est énorme. Pour n = 1 000 000 :

- 3n fait 3 millions, et n² fait mille milliards.
- Le 3 compte à peine à côté du saut de n à n².

Donc on supprime les constantes (O(3n) devient O(n)) et on ne garde que le plus grand terme (O(n² + n) devient O(n²)).

### Les erreurs des débutants

- Croire que le grand O est un temps en secondes. C'est la forme de la croissance, pas un temps.
- Dire que deux boucles font toujours O(n²). Seules les boucles imbriquées se multiplient.
- Oublier la taille de l'entrée. Demande-toi toujours d'abord : que vaut n ici ?

### En une phrase

Le grand O compte comment les étapes augmentent quand n augmente, et ne garde que la partie qui compte quand n est énorme.

<details><summary>Vérifie-toi : pourquoi la recherche dichotomique est-elle si rapide ?</summary>

Chaque coup d'œil élimine la moitié de ce qui reste. En divisant 1 000 éléments par deux, on arrive à 1 élément en environ 10 étapes, donc c'est du **O(log n)**.

</details>

## Key points

- Supprimer les constantes et les petits termes : O(3n + 5) est O(n)
- Les boucles imbriquées se multiplient, les boucles successives s'additionnent
- Le pire cas est l'entrée la plus lente possible, le meilleur cas la plus rapide

## Explain it back

Explique à un ami pourquoi la recherche dichotomique est en O(log n).

## Cards

Q: Quelle est la complexité de la recherche dichotomique ?
A: O(log n)

Q: Deux boucles imbriquées sur n éléments ?
A: O(n²)

tri fusion :: O(n log n) dans tous les cas

Q: Pourquoi supprime-t-on les constantes, de sorte que O(3n + 5) est O(n) ?
A: Le grand O décrit comment le coût grandit avec n. Les constantes et les petits termes ne comptent plus pour n grand.

Q: Trois boucles l'une après l'autre, chacune sur n éléments. Quelle est la complexité ?
A: O(n). Les boucles successives s'additionnent : n + n + n = 3n, ce qui est O(n).

Q: Une boucle sur n éléments dans une boucle sur n éléments. Quelle est la complexité ?
A: O(n²). Les boucles imbriquées se multiplient.

Q: Range de la croissance la plus lente à la plus rapide : O(n²), O(log n), O(n), O(1), O(n log n).
A: O(1), O(log n), O(n), O(n log n), O(n²).

Q: Quel est le meilleur cas du tri par insertion, et le pire ?
A: Meilleur O(n) sur une liste déjà triée, pire O(n²) sur une liste triée à l'envers.

## Quiz

### Quelle est la complexité de `for i in range(n): print(i)` ?
- [ ] O(1)
- [x] O(n)
- [ ] O(n²)
> Une étape par élément, donc la croissance est linéaire.

### Que veut dire « pire cas » ?
- [x] L'entrée qui rend l'algorithme le plus lent
- [ ] Le temps d'exécution moyen
- [ ] L'entrée qui le rend le plus rapide

### Quelle est la complexité de deux boucles imbriquées, chacune exécutée n fois ?
- [ ] O(n)
- [x] O(n²)
- [ ] O(2n)
> La boucle intérieure s'exécute n fois pour chacun des n tours de la boucle extérieure, donc n x n.

### Que vaut O(5n + 100) simplifié ?
- [ ] O(100)
- [x] O(n)
- [ ] O(5n)
> On supprime le facteur constant et le terme constant.

### Laquelle grandit le plus vite quand n devient grand ?
- [ ] O(n log n)
- [ ] O(n)
- [x] O(n²)
> La croissance quadratique dépasse les autres.

## Practice

1. Donne la complexité du tri par insertion dans le meilleur et le pire cas.
   <details><summary>Solution</summary>Meilleur O(n) quand la liste est déjà triée, pire O(n²).</details>
