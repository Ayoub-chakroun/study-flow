---
id: shortest-path
title: Plus courts chemins (Dijkstra)
lang: fr
---

## Learn

Dans un graphe valué, le **plus court chemin** d'une source $s$ vers un sommet $v$ est le chemin de plus petit poids total. Les poids sont des coûts, des distances ou des durées.

### Algorithme de Dijkstra

Il fonctionne quand tous les poids sont **positifs ou nuls**. Il donne le plus court chemin d'une source vers tous les autres sommets.

1. Poser $d(s) = 0$ et $d(v) = \infty$ pour les autres. Aucun sommet n'est fixé.
2. Prendre le sommet non fixé $u$ de plus petit $d(u)$ et le **fixer**. Sa distance est définitive.
3. Pour chaque voisin non fixé $v$ de $u$ : si $d(u) + w(u,v) < d(v)$, poser $d(v) = d(u) + w(u,v)$ et retenir $u$ comme prédécesseur.
4. Recommencer à l'étape 2 jusqu'à ce que tous les sommets soient fixés.

On suit les prédécesseurs de $v$ jusqu'à $s$ pour lire le chemin.

### Exemple corrigé

Sommets A à F avec des arêtes valuées :

| Arête | Poids |
| --- | --- |
| A-B | 7 |
| A-C | 9 |
| A-F | 14 |
| B-C | 10 |
| B-D | 15 |
| C-D | 11 |
| C-F | 2 |
| D-E | 6 |
| E-F | 9 |

Départ en A.

| Étape | Sommet fixé | Distances après l'étape |
| --- | --- | --- |
| 1 | A (0) | B = 7, C = 9, F = 14 |
| 2 | B (7) | D = 22 |
| 3 | C (9) | D = 20, F = 11 |
| 4 | F (11) | E = 20 |
| 5 | D (20) | aucun changement |
| 6 | E (20) | aucun changement |

Les distances depuis A sont : B = 7, C = 9, F = 11, D = 20, E = 20. Le chemin vers E est A, C, F, E, avec $9 + 2 + 9 = 20$. L'arête directe A-F (14) est moins bonne que A, C, F (11).

```graph
A at 0 1
B at 1 0
C at 1.2 1.3
D at 2.6 0.3
E at 3.2 1.4
F at 2 2.2
A - B 7
A - C 9
A - F 14
B - C 10
B - D 15
C - D 11
C - F 2
D - E 6
E - F 9
note A 0
note B ∞
note C ∞
note D ∞
note E ∞
note F ∞
step: Départ de A : $d(A) = 0$, tous les autres sommets sont à $\infty$. Le nombre à côté d'un sommet est sa meilleure distance connue.
focus A
step: **On fixe A** (0). Ses voisins reçoivent B = 0 + 7 = 7, C = 9, F = 14.
done A
note B 7
note C 9
note F 14
step: **On fixe B** (7), le plus petit non fixé. Par B, D = 7 + 15 = 22. C aurait 17, pire que 9 : pas de changement.
done B A-B
note D 22
step: **On fixe C** (9). D = 9 + 11 = 20 bat 22, et F = 9 + 2 = 11 bat 14.
done C A-C
note D 20
note F 11
step: **On fixe F** (11). E = 11 + 9 = 20.
done F C-F
note E 20
step: **On fixe D** (20). E aurait 26, pire que 20 : pas de changement.
done D C-D
step: **On fixe E** (20). Tous les sommets sont fixés. Les traits bleus sont les plus courts chemins depuis A ; vers E c'est A, C, F, E.
done E E-F
```

### Coût

Avec un simple tableau, Dijkstra prend un temps $O(n^2)$. Avec une file de priorité, il prend $O((n + m)\log n)$.

### Poids négatifs

Dijkstra échoue avec des poids négatifs, car un sommet fixé pourrait être amélioré plus tard. On utilise alors l'algorithme de Bellman-Ford.

### Erreurs fréquentes

- Fixer un sommet qui n'est pas le plus petit non fixé.
- Oublier de mettre à jour un voisin qui a déjà une distance plus grande.

## Learn (beginner)

### Le problème

Tu es dans la ville A et tu veux atteindre chaque autre ville au moindre coût. Les routes ont des longueurs. Quel est l'itinéraire le plus court vers chaque ville ?

### L'idée : des ronds dans l'eau

Lance une pierre dans un étang en A. L'onde atteint d'abord la ville la plus proche, puis la suivante, et ainsi de suite. Dijkstra reproduit cet ordre.

### Comment faire à la main

Garde une liste avec chaque ville et un nombre : la meilleure distance trouvée jusqu'ici. Au départ A vaut 0 et toutes les autres $\infty$.

1. Choisis la ville non terminée de plus petit nombre. Entoure-la. Son nombre est maintenant définitif.
2. Regarde ses voisines. Pour chacune, essaie l'itinéraire passant par la ville entourée : distance entourée plus longueur de la route.
3. Si c'est plus petit que le nombre de la voisine, remplace-le.
4. Recommence jusqu'à ce que toutes les villes soient entourées.

```graph
A at 0 1
B at 1 0
C at 1.2 1.3
D at 2.6 0.3
E at 3.2 1.4
F at 2 2.2
A - B 7
A - C 9
A - F 14
B - C 10
B - D 15
C - D 11
C - F 2
D - E 6
E - F 9
note A 0
note B ∞
note C ∞
note D ∞
note E ∞
note F ∞
step: Départ de A : $d(A) = 0$, tous les autres sommets sont à $\infty$. Le nombre à côté d'un sommet est sa meilleure distance connue.
focus A
step: **On fixe A** (0). Ses voisins reçoivent B = 0 + 7 = 7, C = 9, F = 14.
done A
note B 7
note C 9
note F 14
step: **On fixe B** (7), le plus petit non fixé. Par B, D = 7 + 15 = 22. C aurait 17, pire que 9 : pas de changement.
done B A-B
note D 22
step: **On fixe C** (9). D = 9 + 11 = 20 bat 22, et F = 9 + 2 = 11 bat 14.
done C A-C
note D 20
note F 11
step: **On fixe F** (11). E = 11 + 9 = 20.
done F C-F
note E 20
step: **On fixe D** (20). E aurait 26, pire que 20 : pas de changement.
done D C-D
step: **On fixe E** (20). Tous les sommets sont fixés. Les traits bleus sont les plus courts chemins depuis A ; vers E c'est A, C, F, E.
done E E-F
```


### Une petite vérification

Après avoir entouré A, les voisines affichent B = 7, C = 9 et F = 14. La plus petite non terminée est B, donc on entoure B ensuite. Plus tard, entourer C donne F = 9 + 2 = 11, qui bat 14, donc on le remplace.

### Pourquoi entouré veut dire définitif

Aucun autre itinéraire ne peut être plus court. Toutes les autres villes non terminées sont déjà au moins aussi loin, et toutes les routes ont des longueurs positives ou nulles. Un détour ne peut pas raccourcir le trajet.

### Erreurs des étudiants

- Mal additionner les longueurs des routes.
- Utiliser l'algorithme avec une route de longueur négative.

### Vérifie-toi

De quelle condition Dijkstra a-t-il besoin ?

<details><summary>Réponse</summary>

Tous les poids doivent être positifs ou nuls.

</details>

### En une phrase

Termine toujours la ville non terminée la plus proche, puis mets à jour ses voisines, jusqu'à ce que toutes les villes soient terminées.

## Key points

- Dijkstra donne les plus courts chemins depuis une source, avec des poids positifs ou nuls.
- Fixer le sommet non fixé de plus petite distance.
- Relâcher ses voisins : $d(v) = \min(d(v),\ d(u) + w(u,v))$.
- Garder les prédécesseurs pour reconstruire les chemins.
- Complexité $O(n^2)$, ou $O((n+m)\log n)$ avec une file de priorité.
- Les poids négatifs demandent Bellman-Ford.
- Exemple : depuis A, $d(E) = 20$ par A, C, F, E.

## Cards

Q: Que calcule Dijkstra ?
A: Les plus courts chemins d'un sommet source vers tous les autres.

Q: De quelle condition Dijkstra a-t-il besoin ?
A: Tous les poids doivent être positifs ou nuls.

Q: Quel sommet est fixé à chaque étape ?
A: Le sommet non fixé de plus petite distance actuelle.

Q: Qu'est-ce que relâcher une arête ?
A: Poser $d(v) = \min(d(v),\ d(u) + w(u,v))$.

Q: Comment retrouver le chemin lui-même ?
A: Suivre les liens de prédécesseur depuis la cible jusqu'à la source.

Q: Complexité avec un simple tableau ?
A: $O(n^2)$.

Q: Quel algorithme gère les poids négatifs ?
A: Bellman-Ford.

Q: Plus courte distance de A à E dans l'exemple ?
A: 20, par A, C, F, E.

## Quiz

### Quelles sont les distances initiales dans Dijkstra ?
- [ ] Toutes 0
- [x] 0 pour la source, $\infty$ pour les autres
- [ ] Les poids des arêtes
> Rien n'est encore connu sauf la source elle-même.

### Dans l'exemple, que vaut $d(F)$ à la fin ?
- [ ] 14
- [x] 11
- [ ] 9
> L'itinéraire A, C, F coûte $9 + 2 = 11$, mieux que l'arête directe de 14.

### Pourquoi Dijkstra échoue-t-il avec un poids négatif ?
- [x] Un sommet fixé pourrait encore être amélioré plus tard
- [ ] Il tourne indéfiniment
- [ ] Il a besoin d'un graphe orienté
> La preuve qu'une distance fixée est définitive demande des poids positifs ou nuls.

### Quel sommet est fixé en deuxième dans l'exemple ?
- [ ] C
- [x] B
- [ ] F
> Après A, la plus petite distance est B avec 7.

## Practice

1. Avec le graphe de l'exemple, donne $d(D)$ et le chemin.
   <details><summary>Solution</summary>

   $d(D) = 20$ par A, C, D ($9 + 11$). L'itinéraire A, B, D coûte $7 + 15 = 22$.

   </details>

2. Qu'améliore une file de priorité ?
   <details><summary>Solution</summary>

   Elle trouve le plus petit sommet non fixé plus vite qu'en parcourant tout le tableau, ce qui donne un temps $O((n + m)\log n)$.

   </details>
