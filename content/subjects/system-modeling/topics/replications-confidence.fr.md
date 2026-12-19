---
id: replications-confidence
title: Répéter pour conclure (chapitre 4)
lang: fr
---

## Learn

Au chapitre 3, le même guichet donnait une attente moyenne différente pour chaque graine : 0,52 min avec la graine 1, 6,48 min avec la graine 4. Le responsable veut pourtant une seule réponse : quelle est l'attente moyenne à ce guichet ?

Ce chapitre répond honnêtement. Tu répètes la simulation avec beaucoup de graines (Monte Carlo), tu résumes les résultats par une moyenne et un écart-type, puis tu places un **intervalle de confiance à 95 %** autour de la moyenne. Tu apprends aussi combien de répétitions coûte une précision donnée.

### Une matinée ne suffit pas

Le guichet du chapitre 3 : un agent, écarts exponentiels de moyenne 4 min, services uniformes entre 1 et 5 min, horizon H = 30 min.

| Graine | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Attente moyenne (min) | 0,52 | 2,01 | 1,64 | 6,48 | 0,00 |

Aucun de ces nombres n'est « l'attente moyenne » du guichet. Chaque matinée simulée a reçu d'autres clients, donc un autre résultat.

### Monte Carlo : répéter et faire la moyenne

Quand une grandeur dépend du hasard et qu'on ne sait pas la calculer directement, on la mesure sur un grand nombre de tirages. C'est la **méthode de Monte Carlo** :

1. Répéter l'expérience aléatoire n fois, toujours de la même manière.
2. Noter le résultat de chaque fois.
3. Faire la moyenne des résultats. Cette moyenne est l'**estimation**.

**Exemple sans guichet.** Un paquet traverse trois routeurs. Chaque routeur le perd avec la probabilité 1/6, indépendamment des autres. La réponse exacte est (5/6)³ ≈ 0,579. Monte Carlo simule des paquets à la place :

```python
import random
rng = random.Random(7)

def paquet_arrive():
    return all(rng.random() >= 1 / 6 for _ in range(3))

n = 1000
print(sum(paquet_arrive() for _ in range(n)) / n)   # 0.558
```

Chaque appel tire trois nombres entre 0 et 1. Le paquet est perdu dès que l'un d'eux est inférieur à 1/6. La dernière ligne compte les paquets arrivés (1) ou perdus (0) et divise par n.

| Paquets simulés (graine 7) | 10 | 100 | 1 000 | 10 000 |
| --- | --- | --- | --- | --- |
| Estimation | 0,20 | 0,51 | 0,558 | 0,578 |

Plus on répète, plus l'estimation s'approche de 0,579. Un résultat de Monte Carlo est une **estimation** : il s'approche de la vraie valeur quand n grandit, mais il n'est jamais exact et il change avec la graine.

Pour le guichet, la logique est la même :

| Élément | Exemple du paquet | Guichet |
| --- | --- | --- |
| Une expérience | un paquet traverse 3 routeurs | une matinée simulée complète (générer, simuler, mesurer) |
| Son résultat | arrivé (1) ou perdu (0) | l'attente moyenne de la matinée |
| Ce qui change | les tirages du générateur | la graine |
| L'estimation | la proportion de paquets arrivés | la moyenne des attentes moyennes |

Une expérience du guichet s'appelle désormais une **réplication**.

### Optionnel : pourquoi `expovariate` fonctionne

Le générateur ne donne que des nombres uniformes u entre 0 et 1. Pour un écart exponentiel de moyenne m, on applique **x = −m ln(1 − u)**. C'est la **méthode de l'inverse**.

| u | 0,1 | 0,5 | 0,9 |
| --- | --- | --- | --- |
| x = −4 ln(1 − u) (min) | 0,42 | 2,77 | 9,21 |

Avec la graine 1, le premier u vaut 0,134 et x = −4 ln(0,866) = 0,58 min : c'est le premier écart de la trace du chapitre 3. Seuls 10 % des tirages dépassent u = 0,9 : les longs écarts sont rares et les courts fréquents.

<details><summary>Vérifie-toi (activité A, les dés)</summary>

Chaque binôme lance trois dés par paquet : un 6 veut dire que le routeur le perd. Dix binômes simulent 20 paquets chacun et trouvent des proportions de 0,50 à 0,75. La classe entière compte 116 arrivés sur 200. Que donne la classe, et pourquoi est-ce mieux ?

116 / 200 = 0,58, très proche de 0,579. L'estimation de chaque binôme repose sur 20 paquets et reste instable. En rassemblant 200 paquets, l'incertitude diminue. Répéter davantage stabilise l'estimation : la suite du chapitre chiffre de combien.

</details>

### Répliquer : n graines, un seul modèle

**Répliquer**, c'est refaire la même simulation en ne changeant **que la graine**.

| Étape | Ce que l'on fait | Pour notre guichet |
| --- | --- | --- |
| 1 | Figer le modèle | écarts exponentiels de moyenne 4, services uniformes [1 ; 5], H = 30, un agent |
| 2 | Choisir n et les graines **avant** de regarder les résultats | n = 10 ; graines 1, 3, 5, …, 19 |
| 3 | Pour chaque graine : générer, simuler, mesurer | la recette du chapitre 3, dix fois |
| 4 | Noter une valeur par réplication | l'attente moyenne de la matinée |

Le modèle, les lois, l'horizon et les mesures restent identiques. Seule la graine change.

### Une réplication, une valeur

Une réplication est une exécution complète avec sa graine. Elle donne **un seul nombre**.

Avec la graine 1, les sept clients attendent 0,00 ; 0,00 ; 0,00 ; 0,05 ; 0,00 ; 1,95 et 1,67 min. Somme 3,67, moyenne 3,67 / 7 = **0,52 min**. Ce nombre est le résultat de la réplication 1.

Deux niveaux à ne pas mélanger : les **clients** à l'intérieur d'une matinée, et les **réplications**, c'est-à-dire les matinées elles-mêmes.

### Le tableau des résultats

| Graine | 1 | 3 | 5 | 7 | 9 | 11 | 13 | 15 | 17 | 19 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Clients admis | 7 | 10 | 4 | 16 | 9 | 8 | 10 | 4 | 5 | 5 |
| Attente moyenne (min) | 0,52 | 1,64 | 0,00 | 8,11 | 1,66 | 0,47 | 4,14 | 1,09 | 0,19 | 1,49 |

Les résultats vont de 0,00 à 8,11 min. La graine 7 donne une matinée chargée de 16 clients et la moyenne la plus élevée. La graine 5 donne une matinée calme de 4 clients, sans aucune attente.

### Des réplications indépendantes : espacer les graines

Les formules de ce chapitre supposent des réplications **indépendantes**. Or, au chapitre 3, les écarts ont la graine g et les services la graine g + 1.

| Réplication | Graines 1, 2, 3 : écarts / services | Graines 1, 3, 5 : écarts / services |
| --- | --- | --- |
| 1 | 1 / 2 | 1 / 2 |
| 2 | 2 (déjà utilisée) / 3 | 3 / 4 |
| 3 | 3 (déjà utilisée) / 4 | 5 / 6 |

Avec les graines 1, 2, 3, la graine 2 fournit les services de la réplication 1 **et** les écarts de la réplication 2 : les mêmes nombres servent deux fois, ce qui lie les deux réplications. En espaçant de 2, chaque graine ne sert qu'une fois.

**Règle :** avec la convention graine / graine + 1, la k-ième réplication prend la graine **2k − 1** : 1, 3, 5, 7, …

Contrôle optionnel des diapositives : sur 3 000 réplications, la corrélation entre l'attente moyenne d'une réplication et celle de la suivante vaut −0,22 avec des graines consécutives et 0,00 avec des graines espacées.

### Le programme : une boucle sur les graines

```python
def attente_matinee(graine):
    dates, serv = generer(graine)
    res = simuler(dates, serv)
    r = mesurer(res)
    return None if r is None else r[0]

graines = [2 * k - 1 for k in range(1, 11)]   # 1, 3, 5, ..., 19
resultats = [attente_matinee(g) for g in graines]
print([round(x, 2) for x in resultats])
# [0.52, 1.64, 0.0, 8.11, 1.66, 0.47, 4.14, 1.09, 0.19, 1.49]
```

`attente_matinee` enchaîne les trois fonctions du chapitre 3 et renvoie l'attente moyenne, ou `None` si la matinée est vide. Une matinée vide est rare avec ces lois (environ 0,05 %). Si elle apparaît, on l'écarte du calcul et on le signale dans le compte rendu.

<details><summary>Vérifie-toi (activité B)</summary>

Les graines 41, 43, …, 59 donnent les attentes moyennes 1,12 ; 1,06 ; 11,80 ; 5,73 ; 2,20 ; 1,59 ; 0,00 ; 0,54 ; 0,69 ; 0,49. (a) Pourquoi 41, 43, 45 et non 41, 42, 43 ? (b) Estime l'attente moyenne. (c) Qu'aurait annoncé le responsable avec la seule graine 45 ?

(a) Les écarts utilisent la graine g et les services g + 1. Avec des graines consécutives, une graine servirait deux fois et lierait deux réplications. (b) Somme 25,22, moyenne 25,22 / 10 = 2,52 min. (c) 11,80 min, plus de quatre fois la moyenne (11,80 / 2,52 ≈ 4,7). Une seule matinée peut être très loin de la moyenne.

</details>

### La moyenne des réplications

m = (0,52 + 1,64 + 0,00 + 8,11 + 1,66 + 0,47 + 4,14 + 1,09 + 0,19 + 1,49) / 10 = 19,31 / 10 = **1,93 min**.

C'est déjà plus raisonnable que 0,00 ou 8,11, qui ne sont que des matinées particulières. Mais elle ne dit pas encore à quel point on peut s'y fier.

### La dispersion d'une réplication à l'autre

L'**écart-type** s est l'écart typique entre une réplication et la moyenne.

| Moyenne m | Écart-type s | Minimum | Maximum |
| --- | --- | --- | --- |
| 1,93 min | 2,47 min | 0,00 min | 8,11 min |

Pour un échantillon de n résultats, s est la racine de la somme des carrés des écarts à m, divisée par **n − 1** et non par n. En Python, `statistics.stdev(resultats)` fait ce calcul.

Ici s = 2,47 est plus grand que la moyenne : une matinée peut être presque sans attente ou très chargée.

### L'histogramme des résultats

Avec 100 réplications (graines 1, 3, …, 199) :

| Attente moyenne (min) | [0 ; 1[ | [1 ; 2[ | [2 ; 3[ | [3 ; 4[ | [4 ; 5[ | [5 ; 6[ | [6 ; 7[ | [7 ; 8[ | [8 ; 9[ | 9 et plus |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Réplications | 38 | 27 | 9 | 3 | 11 | 6 | 2 | 1 | 1 | 2 |

La plupart des matinées sont calmes : 65 sur 100 ont une attente moyenne inférieure à 2 min. Mais 12 sur 100 dépassent 5 min, et la plus mauvaise atteint 11,8 min. La forme est **étalée vers la droite** : quelques matinées très chargées tirent la moyenne vers le haut (2,20 min sur ces 100 réplications).

Optionnel : la **médiane** (1,51 min) partage les résultats en deux moitiés et n'est pas tirée par les matinées extrêmes. Le **quantile à 90 %** (5,12 min) est la valeur sous laquelle se trouvent 90 % des résultats : un « mauvais cas raisonnable ».

### Deux dispersions à ne pas confondre

| | Entre les clients | Entre les réplications |
| --- | --- | --- |
| Ce que l'on compare | les attentes des clients d'une même matinée | les attentes moyennes de matinées différentes |
| Exemple | graine 1 : 0,00 ; 0,00 ; 0,00 ; 0,05 ; 0,00 ; 1,95 ; 1,67, écart-type 0,88 min | graines 1, 3, 5, … : 0,52 ; 1,64 ; 0,00 ; 8,11 ; …, écart-type 2,47 min |
| Ce qu'elle dit | comment l'attente varie d'un étudiant à l'autre, un matin donné | comment le résultat du guichet varie d'un matin à l'autre |
| Elle sert à | décrire ce que vivent les clients | mesurer l'incertitude de l'estimation |

Pour dire quelle confiance accorder à l'attente moyenne du guichet, c'est la dispersion **entre les réplications** qui compte.

<details><summary>Vérifie-toi (activité C)</summary>

Dispersion entre clients (C) ou entre réplications (R) ? 1. Dans une même matinée, un client n'attend pas et un autre attend 12 min. 2. La graine 7 donne 8,11 min, la graine 5 donne 0,00. 3. Sur 100 matinées, l'attente moyenne va de 0 à 11,8 min. 4. Dans la matinée de la graine 1, deux clients sur sept attendent plus d'une minute. 5. Le résultat du guichet est-il stable d'un matin à l'autre ? 6. Une étudiante a attendu plus longtemps que son voisin de file.

1 C, 2 R, 3 R, 4 C, 5 R, 6 C. La précision de l'estimation dépend de la dispersion entre réplications, puisque l'estimation est une moyenne de résultats de réplications.

</details>

### La moyenne elle-même varie

| Série | Graines | Moyenne des 10 attentes moyennes |
| --- | --- | --- |
| Série 1 | 1, 3, 5, …, 19 | 1,93 min |
| Série 2 | 21, 23, 25, …, 39 | 1,42 min |

Même guichet, mêmes lois, et pourtant les deux moyennes diffèrent d'environ 0,5 min. Ce n'est pas une erreur : cela vient des matinées tirées. Une moyenne de réplications est elle-même aléatoire, il lui faut donc une **marge d'erreur**.

### L'erreur standard

**erreur standard (ES) = s / √n**. Ici : 2,47 / √10 = 2,47 / 3,16 = **0,78 min**.

- Elle est **plus petite que s** : une réplication isolée peut s'écarter beaucoup, mais la moyenne de dix est plus stable, car les écarts vers le haut et vers le bas se compensent en partie.
- Elle **diminue lentement** quand n augmente, car n est sous une racine. Pour la diviser par 2, il faut multiplier n par **4**.

### L'intervalle de confiance à 95 %

**moyenne ± t × s / √n**. Le coefficient t dépend de n, car s est mal connu quand on a peu de réplications.

| Nombre de réplications n | 3 | 5 | 10 | 20 | 30 ou plus |
| --- | --- | --- | --- | --- | --- |
| t (confiance 95 %) | 4,30 | 2,78 | 2,26 | 2,09 | 1,96 |

Pour nos dix réplications : t = 2,26, demi-largeur = 2,26 × 2,47 / 3,16 ≈ **1,77 min**.

**Intervalle de confiance à 95 % de l'attente moyenne : 1,93 ± 1,77 min, soit de 0,16 à 3,70 min.**

```python
import statistics

n = len(resultats)                  # 10 réplications
m = statistics.mean(resultats)
s = statistics.stdev(resultats)
demi = 2.262 * s / n ** 0.5         # 2.262 : coefficient t pour n = 10
print(round(m, 2), round(s, 2), round(demi, 2))   # 1.93 2.47 1.77
```

Le coefficient t est écrit à la main : il faut le changer quand n change, et prendre 1,96 dès que n atteint 30.

### Lire un intervalle

| L'intervalle dit | L'intervalle ne dit pas |
| --- | --- |
| la vraie attente moyenne du guichet est plausiblement entre 0,16 et 3,70 min. En refaisant l'étude de nombreuses fois, environ 95 % des intervalles construits ainsi contiendraient la vraie valeur | que 95 % des clients attendent entre 0,16 et 3,70 min (c'est la dispersion entre clients), ni que 95 % des matinées sont dans ces bornes (8,11 min en est loin) |

Contrôle : la moyenne sur 1 000 réplications vaut 2,19 min, bien à l'intérieur. La largeur, 3,54 min, est la mesure honnête de ce qu'on ignore : avec dix réplications, on ne connaît l'attente moyenne qu'à ± 1,8 min près.

### Plus de réplications, intervalle plus étroit

Les n premières graines de la liste 1, 3, 5, … :

| n | Moyenne m | Écart-type s | Demi-largeur | Intervalle à 95 % |
| --- | --- | --- | --- | --- |
| 10 | 1,93 | 2,47 | 1,77 | [0,16 ; 3,70] |
| 40 | 2,06 | 2,43 | 0,75 | [1,31 ; 2,81] |
| 160 | 2,19 | 2,27 | 0,35 | [1,84 ; 2,54] |
| 1 000 | 2,19 | 2,20 | 0,14 | [2,05 ; 2,33] |

Quand n est multiplié par 4, la demi-largeur est à peu près divisée par 2 (1,77 → 0,75 → 0,35). Passer de 160 à 1 000 ne la réduit plus que de 0,35 à 0,14, pour un travail six fois plus grand.

s reste voisin de 2,2 à 2,5 min : c'est la dispersion entre matinées, une propriété du guichet. Ce que n fait diminuer, c'est l'erreur standard s / √n. **Diviser la marge d'erreur par 2 coûte 4 fois plus de réplications.**

### Combien de réplications ?

Pour une demi-largeur voulue h : **n ≥ (1,96 × s / h)²**. Comme s n'est pas connu avant de simuler, on procède en quatre temps :

| Temps | Ce que l'on fait | Pour le responsable |
| --- | --- | --- |
| 1 | étude pilote de 30 à 40 réplications pour estimer s | 40 réplications : s = 2,43 min |
| 2 | fixer la demi-largeur voulue h | h = 0,5 min |
| 3 | calculer n ≥ (1,96 × s / h)² | (1,96 × 2,43 / 0,5)² = 9,53² ≈ 91 |
| 4 | lancer les n réplications | avec 100 réplications : demi-largeur 0,44 min |

Contrôle : avec 100 réplications (graines 1 à 199), la demi-largeur vaut 0,44 min, sous 0,5.

### Optionnel : d'où vient le coefficient 1,96

Les matinées sont étalées vers la droite, mais la **moyenne** de nombreuses réplications suit une courbe en cloche centrée sur la vraie valeur, d'écart-type s / √n. C'est le **théorème central limite**.

| À moins de k écarts-types du centre | k = 1 | k = 1,96 | k = 3 |
| --- | --- | --- | --- |
| Part des valeurs | 68 % | 95 % | 99,7 % |

Prendre 1,96 erreurs standard de chaque côté couvre 95 % des cas. Le tableau des t corrige la cloche pour les petits n.

### Une probabilité et une comparaison (parties 4.5 et 4.6)

Le plan du chapitre annonce deux autres parties : estimer une probabilité (l'objectif des 5 minutes est-il tenu ?) et comparer deux organisations sur les mêmes graines. **Le fichier du chapitre 4 publié s'arrête à la partie 4.4** : cette section suit donc la méthode habituelle, pas les diapositives. Les nombres viennent du même programme du guichet.

**Une probabilité est une moyenne de 0 et de 1.** On note 1 pour une matinée dont l'attente moyenne est au plus 5 min, 0 sinon. Sur les 100 réplications, 88 matinées tiennent l'objectif : p = 0,88. L'intervalle à 95 % habituel pour une proportion est **p ± 1,96 × √(p(1 − p) / n)** = 0,88 ± 1,96 × √(0,88 × 0,12 / 100) = 0,88 ± 0,064, soit **de 0,82 à 0,94**.

**Comparer sur les mêmes graines.** On lance un agent et deux agents avec les mêmes graines 1, 3, …, 19, puis on prend la différence graine par graine (un agent moins deux agents) :

| Graine | 1 | 3 | 5 | 7 | 9 | 11 | 13 | 15 | 17 | 19 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Un agent | 0,52 | 1,64 | 0,00 | 8,11 | 1,66 | 0,47 | 4,14 | 1,09 | 0,19 | 1,49 |
| Deux agents | 0,00 | 0,29 | 0,00 | 0,63 | 0,09 | 0,00 | 0,47 | 0,00 | 0,00 | 0,00 |
| Différence | 0,52 | 1,35 | 0,00 | 7,48 | 1,57 | 0,47 | 3,67 | 1,09 | 0,19 | 1,49 |

Différence moyenne 1,79 min, écart-type 2,26, demi-largeur 2,26 × 2,26 / 3,16 ≈ 1,61, intervalle **[0,17 ; 3,40]**.

L'intervalle ne contient pas 0 : le deuxième agent réduit vraiment l'attente, de 0,17 à 3,40 min d'après ces dix matinées. Si l'intervalle contenait 0, on ne pourrait pas affirmer de différence. Utiliser les mêmes graines, c'est la comparaison équitable du chapitre 3 : les deux organisations reçoivent les mêmes matinées.

### Exemple résolu : un intervalle à partir de dix réplications (activité D)

**Énoncé.** Les dix réplications de l'activité B (graines 41, 43, …, 59) donnent m = 2,52 min et s = 3,64 min, avec n = 10. (1) Calcule l'erreur standard (√10 ≈ 3,16). (2) Construis l'intervalle à 95 %. (3) Que remarques-tu sur la borne inférieure ? (4) Combien de réplications pour une demi-largeur de 0,5 min avec ce s ?

**Étape 1 : erreur standard.** ES = s / √n = 3,64 / 3,16 ≈ **1,15 min**.

**Étape 2 : intervalle.** n = 10, donc t = 2,26. Demi-largeur = 2,26 × 1,15 ≈ 2,60. Intervalle = 2,52 ± 2,60, **de −0,08 à 5,12 min**.

**Étape 3 : la borne inférieure.** Elle est négative, alors qu'une attente ne peut pas l'être. Dix réplications sont insuffisantes quand les résultats sont aussi dispersés (une réplication à 11,80 min).

**Étape 4 : nombre de réplications.** n ≥ (1,96 × 3,64 / 0,5)² = 14,27² ≈ **204 réplications**.

**Vérifie le résultat.** Avec dix réplications seulement, s est lui-même incertain. En pratique, on lance d'abord une étude pilote plus grande, puis on fixe n.

### Erreurs fréquentes

- **Annoncer une seule matinée comme réponse.** La graine 45 seule donne 11,80 min, près de cinq fois la moyenne.
- **Prendre des graines consécutives avec la convention graine / graine + 1.** La graine 2 donnerait les services de la réplication 1 et les écarts de la réplication 2. Prends 2k − 1.
- **Choisir les graines après avoir vu les résultats.** Fixe n et les graines d'abord, sinon tu fausses l'estimation.
- **Pondérer les matinées par leur nombre de clients.** Chaque réplication donne une valeur, et la moyenne de Monte Carlo donne le même poids à chaque matinée.
- **Diviser par n dans s.** L'écart-type d'échantillon divise par n − 1 (`statistics.stdev`).
- **Prendre la dispersion entre clients pour la précision.** L'intervalle utilise la dispersion entre réplications.
- **Lire l'intervalle comme « 95 % des clients » ou « 95 % des matinées ».** Il porte sur la vraie moyenne du guichet.
- **Garder t = 1,96 pour 10 réplications.** Pour n = 10, t = 2,26.
- **Attendre deux fois plus de précision pour deux fois plus de travail.** Diviser la demi-largeur par 2 demande 4 fois plus de réplications.

### En une phrase

Répète la simulation avec des graines espacées, fais la moyenne des réplications, et donne cette moyenne avec son intervalle à 95 % m ± t × s / √n, en sachant que diviser la marge par deux coûte quatre fois plus de réplications.

## Learn (beginner)

### Ce que tu sauras faire

- Expliquer pourquoi une seule matinée simulée ne répond pas à la question.
- Choisir les graines de n réplications et remplir un tableau de résultats.
- Calculer une moyenne, un écart-type (diviser par n − 1) et une erreur standard.
- Construire un intervalle de confiance à 95 % et dire ce qu'il signifie.
- Calculer combien de réplications demande une précision voulue.

### Étape 1 : une matinée n'est qu'une matinée possible

Une **matinée simulée** est une exécution du programme du guichet avec une **graine** (le nombre de départ des tirages au hasard). Change la graine, et d'autres clients arrivent.

| Graine | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Attente moyenne (min) | 0,52 | 2,01 | 1,64 | 6,48 | 0,00 |

Pense à une pièce de monnaie. Un seul lancer ne dit rien sur l'équilibre de la pièce. Mille lancers, si.

<details><summary>Essaie : le responsable lance seulement la graine 4 et dit « le guichet fait attendre 6,48 min ». Qu'est-ce qui ne va pas ?</summary>

La graine 4 est une matinée chargée parmi beaucoup d'autres. La graine 5 donne 0,00 min. Une exécution est une réalisation, pas l'attente moyenne du guichet.

</details>

### Étape 2 : Monte Carlo veut dire « répéter, puis faire la moyenne »

La **méthode de Monte Carlo** : répéter l'expérience aléatoire n fois de la même manière, noter chaque résultat, faire la moyenne. La moyenne est l'**estimation**.

Exemple : un paquet traverse trois routeurs, chacun le perd avec la probabilité 1/6. La réponse exacte est (5/6)³ ≈ 0,579.

| Paquets simulés | 10 | 100 | 1 000 | 10 000 |
| --- | --- | --- | --- | --- |
| Estimation | 0,20 | 0,51 | 0,558 | 0,578 |

Ligne par ligne : avec 10 paquets, l'estimation est loin (0,20). Avec 10 000, elle vaut 0,578, presque exacte. Plus de répétitions, estimation plus stable. Mais jamais exactement 0,579.

<details><summary>Essaie : trois matinées ont 2 clients d'attente moyenne 6, 4 clients de moyenne 3, 6 clients de moyenne 1. Quelle est la moyenne de Monte Carlo des matinées ?</summary>

(6 + 3 + 1) / 3 = 10/3 ≈ 3,33 min. Chaque matinée est une réplication et compte une fois. Pondérer par les clients donnerait (12 + 12 + 6) / 12 = 2,5 : c'est la moyenne par client, pas la moyenne des matinées.

</details>

### Étape 3 : les réplications et leurs graines

Une **réplication** est une matinée complète (générer, simuler, mesurer) avec sa propre graine. Elle donne **un seul nombre** : l'attente moyenne de cette matinée.

Au chapitre 3, les écarts utilisent la graine g et les services la graine g + 1. La réplication 1 utilise donc les graines 1 et 2. Si la réplication 2 prenait la graine 2, les mêmes nombres serviraient deux fois. La règle : la réplication k prend la graine **2k − 1**.

| Réplication k | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Graine des écarts | 1 | 3 | 5 | 7 |
| Graine des services | 2 | 4 | 6 | 8 |

<details><summary>Essaie : chaque réplication utilise g et g + 1. Quelle liste évite toute réutilisation : [4, 6, 7, 11] ou [4, 6, 9, 11] ?</summary>

[4, 6, 9, 11] : elle utilise 4-5, 6-7, 9-10, 11-12, toutes différentes. Dans [4, 6, 7, 11], la graine 7 sert à la réplication 2 (6-7) et à la réplication 3 (7-8).

</details>

### Étape 4 : moyenne et écart-type

Prends quatre réplications : 1, 1, 5, 5 min.

1. **Moyenne** : (1 + 1 + 5 + 5) / 4 = 3.
2. **Écarts** à la moyenne : −2, −2, 2, 2.
3. **Carrés** : 4, 4, 4, 4. Somme 16.
4. Divise par **n − 1 = 3** : 16 / 3.
5. **Écart-type** s = √(16/3) ≈ 2,31 min.

Pourquoi n − 1 ? Avec peu de résultats, diviser par n sous-estime la dispersion. `statistics.stdev` en Python divise par n − 1.

Pour les dix réplications du cours (graines 1 à 19) : m = 1,93 min, s = 2,47 min.

<details><summary>Essaie : dix matinées identiques ont chacune deux clients qui attendent 0 et 8 min. Quel est l'écart-type entre les moyennes des matinées ?</summary>

La moyenne de chaque matinée vaut 4. Dix valeurs égales : aucune dispersion, s = 0. La dispersion entre clients (0 et 8) ne compte pas ici.

</details>

### Étape 5 : l'erreur standard

La moyenne de dix réplications change aussi si tu prends dix autres graines (1,93 avec les graines 1 à 19, 1,42 avec 21 à 39). Son erreur typique est l'**erreur standard** :

**ES = s / √n** = 2,47 / √10 = 2,47 / 3,16 = 0,78 min.

La racine explique pourquoi la précision coûte cher : 4 fois plus de réplications divisent seulement ES par 2.

<details><summary>Essaie : l'étude 1 a n = 25, s = 3. L'étude 2 a n = 100, s = 6. Rapport ES₂ / ES₁ ?</summary>

ES₁ = 3 / 5 = 0,6. ES₂ = 6 / 10 = 0,6. Rapport 1. Quatre fois plus de réplications ont compensé une dispersion deux fois plus grande.

</details>

### Étape 6 : l'intervalle de confiance à 95 %

**moyenne ± t × s / √n**, avec t lu dans le tableau :

| n | 3 | 5 | 10 | 20 | 30 ou plus |
| --- | --- | --- | --- | --- | --- |
| t | 4,30 | 2,78 | 2,26 | 2,09 | 1,96 |

Pour le cours : 2,26 × 2,47 / 3,16 ≈ 1,77, donc 1,93 ± 1,77, **de 0,16 à 3,70 min**.

Ce qu'il veut dire : la vraie attente moyenne du guichet se trouve plausiblement dedans. Il ne veut **pas** dire que 95 % des clients attendent aussi longtemps.

<details><summary>Essaie : pourquoi le cours prend-il 2,26 et non 1,96 ici ?</summary>

Parce que n = 10. Avec peu de réplications, s est incertain, et t est plus grand pour le couvrir. 1,96 est pour n égal à 30 ou plus.

</details>

### Étape 7 : combien de réplications ?

Pour une demi-largeur h : **n ≥ (1,96 × s / h)²**. Estime d'abord s avec une étude pilote de 30 à 40 réplications.

Cours : s = 2,43, h = 0,5. 1,96 × 2,43 / 0,5 = 9,53, au carré ≈ 91. On lance donc environ 91 réplications (avec 100, la demi-largeur valait 0,44).

<details><summary>Essaie : même s = 2,43, mais le responsable veut h = 0,25 min. Combien de réplications environ ?</summary>

(1,96 × 2,43 / 0,25)² = 19,05² ≈ 363. Diviser h par 2 multiplie n par 4 (91 × 4 = 364, le même aux arrondis près).

</details>

### Méthode pour l'examen : un intervalle de confiance à partir des réplications

1. Compte n (écarte les matinées `None` et signale-le).
2. Moyenne m = somme / n.
3. s : carrés des écarts, diviser par n − 1, racine.
4. ES = s / √n.
5. Lis t dans le tableau avec n (2,26 pour 10, 1,96 pour 30 ou plus).
6. Demi-largeur = t × ES. Intervalle = [m − demi-largeur ; m + demi-largeur].
7. Phrase : « La vraie attente moyenne est plausiblement entre … et … min (95 %) ». Signale une borne inférieure négative : pas assez de réplications.

### Méthode pour l'examen : combien de réplications

1. Prends s dans une étude pilote.
2. Fixe h.
3. n ≥ (1,96 × s / h)², arrondi **au-dessus**.
4. Retiens : h ÷ 2 veut dire n × 4.

### Méthode pour l'examen : graines et pièges de QCM

1. Convention graine / graine + 1 : graines 2k − 1, jamais consécutives.
2. Résultats avec `None` : retire-les de n et de la moyenne.
3. Moyenne des matinées : chaque matinée une fois, jamais pondérée par les clients.
4. La précision utilise la dispersion entre réplications, pas entre clients.

### Exercice type examen, résolu lentement

**Énoncé.** Les graines [1, 3, 5, 7] donnent les attentes moyennes [None, 0, 3, 6]. (a) Combien de réplications valides et quelle estimation ? (b) Calcule s. (c) Donne l'intervalle à 95 % avec t = 4,30 (n = 3).

**(a)** `None` est une matinée vide : aucune moyenne n'existe. On l'écarte. n valide = 3. Moyenne = (0 + 3 + 6) / 3 = **3 min**.

**(b)** Écarts : −3, 0, 3. Carrés : 9, 0, 9, somme 18. Divise par n − 1 = 2 : 9. s = √9 = **3 min**.

**(c)** ES = 3 / √3 ≈ 1,73. Demi-largeur = 4,30 × 1,73 ≈ 7,45. Intervalle = 3 ± 7,45, de −4,45 à 10,45 min. La borne inférieure est négative : trois réplications ne disent presque rien. Il faut une étude pilote et plus de réplications.

### À retenir

- Une matinée est une réalisation. La réponse est une moyenne sur des réplications.
- La réplication k prend la graine 2k − 1 (écarts g, services g + 1).
- s divise par n − 1. ES = s / √n.
- Intervalle à 95 % : m ± t × s / √n, t = 2,26 pour n = 10, 1,96 pour n ≥ 30.
- n ≥ (1,96 × s / h)². Diviser h par 2 coûte 4 fois plus de réplications.
- L'intervalle porte sur la vraie moyenne du guichet, pas sur les clients ni sur une matinée.

## Key points

- Monte Carlo : répéter l'expérience aléatoire n fois, faire la moyenne des résultats. Le résultat est une estimation qui se stabilise quand n grandit.
- Une réplication = une matinée complète avec une graine = une valeur (son attente moyenne).
- Graines 2k − 1 avec la convention graine / graine + 1, choisies avant de regarder les résultats.
- Nombres du cours : graines 1 à 19, m = 1,93, s = 2,47, ES = 0,78, intervalle [0,16 ; 3,70].
- La dispersion entre clients décrit les clients. La dispersion entre réplications mesure la précision.
- n ≥ (1,96 s / h)² : étude pilote d'abord. La précision coûte n × 4 pour h ÷ 2.

## Cards

Q: Qu'est-ce que la méthode de Monte Carlo ?
A: Répéter une expérience aléatoire n fois de la même manière, noter chaque résultat, et prendre la moyenne comme estimation.

Q: Un résultat de Monte Carlo est-il exact ?
A: Non. C'est une estimation : elle s'approche de la vraie valeur quand n grandit et change avec la graine.

Q: Paquet à travers 3 routeurs, chacun le perd avec la probabilité 1/6. Probabilité exacte d'arriver ?
A: (5/6)³ ≈ 0,579.

Q: Qu'est-ce qu'une réplication ?
A: Une exécution complète du modèle (générer, simuler, mesurer) avec sa propre graine. Elle donne une valeur.

Q: Qu'est-ce qui change d'une réplication à l'autre ?
A: Seulement la graine. Le modèle, les lois, l'horizon et les mesures restent identiques.

Q: Avec la graine g pour les écarts et g + 1 pour les services, quelle graine prend la réplication k ?
A: 2k − 1 : 1, 3, 5, 7, … pour qu'aucune graine ne serve deux fois.

Q: Pourquoi pas les graines 1, 2, 3 ?
A: La graine 2 donnerait les services de la réplication 1 et les écarts de la réplication 2, ce qui lie les deux réplications.

Q: Moyenne et écart-type des 10 réplications du cours (graines 1 à 19) ?
A: m = 1,93 min, s = 2,47 min.

Q: Pourquoi diviser par n − 1 dans l'écart-type ?
A: C'est l'écart-type d'échantillon ; diviser par n sous-estime la dispersion. `statistics.stdev` le fait.

Q: Dispersion entre clients ou entre réplications : laquelle mesure la précision de l'estimation ?
A: Entre réplications, car l'estimation est une moyenne de résultats de réplications.

Q: Formule de l'erreur standard ?
A: ES = s / √n.

Q: Formule de l'intervalle de confiance à 95 % ?
A: m ± t × s / √n, avec t = 2,26 pour n = 10 et 1,96 pour n ≥ 30.

Q: L'intervalle à 95 % du cours pour 10 réplications ?
A: 1,93 ± 1,77 min, de 0,16 à 3,70 min.

Q: Que NE dit PAS un intervalle à 95 % ?
A: Que 95 % des clients ou 95 % des matinées sont dedans. Il porte sur la vraie moyenne du guichet.

Q: Combien de réplications pour diviser la demi-largeur par 2 ?
A: Quatre fois plus, car n est sous une racine.

Q: Combien de réplications pour une demi-largeur h ?
A: n ≥ (1,96 × s / h)², avec s tiré d'une étude pilote de 30 à 40 réplications.

Q: Exemple du cours : s = 2,43, h = 0,5. n ?
A: (1,96 × 2,43 / 0,5)² = 9,53² ≈ 91.

Q: Que dit une borne inférieure négative pour une attente ?
A: Trop peu de réplications pour des résultats aussi dispersés.

Q: Que fais-tu d'un résultat `None` ?
A: Tu l'écartes de n et de la moyenne, et tu le signales dans le compte rendu.

Q: Méthode de l'inverse pour une exponentielle de moyenne m ?
A: x = −m ln(1 − u), avec u uniforme entre 0 et 1.

## Quiz

### Les graines [1, 3, 5, 7] donnent [None, 0, 3, 6]. n valide et moyenne ?
- [ ] 4 et 2,25
- [x] 3 et 3
- [ ] 3 et 4,5
> La matinée vide est écartée : (0 + 3 + 6) / 3 = 3.

### Quatre réplications donnent 1, 1, 5, 5 min. Écart-type ?
- [ ] 2
- [x] √(16/3)
- [ ] 4/3
> La somme des carrés des écarts vaut 16, divisée par n − 1 = 3.

### Dix réplications, m = 2,52, s = 3,64. Demi-largeur de l'intervalle à 95 % ?
- [ ] 1,15
- [ ] 2,25
- [x] 2,60
> ES = 3,64 / 3,16 ≈ 1,15, multiplié par t = 2,26.

### Étude 1 : n = 25, s = 3. Étude 2 : n = 100, s = 6. ES₂ / ES₁ ?
- [x] 1
- [ ] 1/2
- [ ] 2
> 3 / 5 = 0,6 et 6 / 10 = 0,6.

### Quelle liste de graines évite toute réutilisation avec la convention graine / graine + 1 ?
- [ ] [4, 6, 7, 11]
- [x] [4, 6, 9, 11]
- [ ] [4, 8, 9, 12]
> 4-5, 6-7, 9-10, 11-12 sont toutes différentes.

### L'intervalle [0,16 ; 3,70] min veut dire :
- [ ] 95 % des clients attendent entre 0,16 et 3,70 min
- [ ] 95 % des matinées ont leur attente moyenne dedans
- [x] la vraie attente moyenne du guichet est plausiblement dedans
> Il porte sur la vraie moyenne, pas sur les clients ni sur une matinée.

## Practice

1. Les graines 41, 43, …, 59 donnent 1,12 ; 1,06 ; 11,80 ; 5,73 ; 2,20 ; 1,59 ; 0,00 ; 0,54 ; 0,69 ; 0,49 min. Calcule la moyenne, puis dis ce qu'aurait annoncé la seule graine 45.
   <details><summary>Solution</summary>

   Somme 25,22, moyenne 2,52 min. La graine 45 donne 11,80 min, 11,80 / 2,52 ≈ 4,7 fois la moyenne : une matinée peut être très loin de la réponse.

   </details>

2. Dix réplications donnent m = 1,93 min et s = 2,47 min. Construis l'intervalle à 95 %, puis dis combien de réplications donnent une demi-largeur de 0,5 min si une étude pilote de 40 réplications donne s = 2,43.
   <details><summary>Solution</summary>

   ES = 2,47 / 3,16 = 0,78. Demi-largeur = 2,26 × 0,78 ≈ 1,77. Intervalle [0,16 ; 3,70].

   n ≥ (1,96 × 2,43 / 0,5)² = 9,53² ≈ 91. Avec 100 réplications, le cours obtient une demi-largeur de 0,44 min.

   </details>

3. Les résultats [0, 2, 2, 4, 6, 8] sont regroupés dans les classes [0 ; 2[, [2 ; 4[, [4 ; 6[, [6 ; 8[. Donne les effectifs.
   <details><summary>Solution</summary>

   [0 ; 2[ : 0, une valeur. [2 ; 4[ : 2 et 2, deux valeurs. [4 ; 6[ : 4, une valeur. [6 ; 8[ : 6, une valeur. Effectifs 1, 2, 1, 1. La valeur 8 est hors de [6 ; 8[, car le crochet est ouvert sur 8.

   </details>

4. Un agent et deux agents sont simulés sur les mêmes graines 1, 3, …, 19. Les différences (un moins deux) ont une moyenne de 1,79 min et s = 2,26 min. Le deuxième agent est-il utile ? (Cette partie n'est pas dans les diapositives publiées.)
   <details><summary>Solution</summary>

   Demi-largeur = 2,26 × 2,26 / 3,16 ≈ 1,61. Intervalle [0,17 ; 3,40]. Il ne contient pas 0 : le deuxième agent réduit vraiment l'attente moyenne, de 0,17 à 3,40 min d'après ces dix matinées.

   </details>

5. Sur 100 réplications, 88 matinées ont une attente moyenne d'au plus 5 min. Estime la probabilité qu'une matinée tienne l'objectif, avec un intervalle à 95 %. (Cette partie n'est pas dans les diapositives publiées.)
   <details><summary>Solution</summary>

   p = 0,88. Demi-largeur = 1,96 × √(0,88 × 0,12 / 100) = 1,96 × 0,0325 ≈ 0,064. Intervalle [0,82 ; 0,94].

   </details>
