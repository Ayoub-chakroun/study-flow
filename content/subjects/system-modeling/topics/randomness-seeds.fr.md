---
id: randomness-seeds
title: Hasard et reproductibilité (chapitre 3)
lang: fr
---

## Learn

### Pourquoi le hasard

Au chapitre 2 les données étaient écrites à la main : A à 1, B à 3, C à 4. Un vrai guichet (la scolarité, de 9 h 00 à 9 h 30) reçoit 7 étudiants le lundi, 4 le mardi, 10 le mercredi. Personne ne peut écrire leurs heures avant l'ouverture.

Deux quantités sont inconnues à l'avance. Ce sont les **deux sources de hasard**, donc le programme les **tire** :

- l'**écart** entre deux arrivées, parfois 0,3 min, parfois 8 min ;
- la **durée de service** de chaque client.

Le **nombre de clients** avant la fermeture est une conséquence. Il est déduit, jamais tiré.

Avec des entrées aléatoires le modèle devient **stochastique**. Le moteur FIFO et les mesures du chapitre 2 ne changent pas du tout. Seule la fabrication des données change.

### Une exécution est une réalisation

On exécute 12 fois le même guichet, avec des écarts de 4 min en moyenne et une fenêtre H = 30 min. On attend 30 / 4 = 7,5 clients. La matinée n° 2 reçoit 4 clients, la matinée n° 7 en reçoit 16.

Chaque matinée simulée est une **réalisation** : l'une des matinées qui auraient pu se produire. La liste de ses clients, avec dates et durées, est une **trace**.

Regrouper plus de matinées rapproche l'écart moyen observé du réglage : 1,88 min pour une matinée, 3,64 pour 12 matinées, 4,01 pour 100, 3,98 pour 5000. **Les 4 min décrivent le guichet sur beaucoup de matinées, pas chaque matinée.**

### La recette en trois étapes

1. **Générer** : tirer les écarts, les additionner en dates d'arrivée jusqu'à H, tirer un service par client admis.
2. **Simuler** : appliquer la récurrence FIFO (début, départ, attente).
3. **Mesurer** : attente moyenne, occupation, file moyenne, toujours avec la population et la fenêtre [0 ; H].

### Prévoir avant de calculer

Écarts de moyenne 4 min, services de moyenne 3 min, H = 30 min, un guichetier :

- clients attendus : 30 / 4 = **7,5** ;
- travail du guichetier : 7,5 × 3 = **22,5 min** ;
- occupation : 22,5 / 30 = **75 %**.

Les matinées simulées donnent 80,5 % (matinée 1) et 96,4 % (matinée 4). La prévision donne la tendance, pas chaque matinée. Un résultat de 20 % ou 150 % révélerait une erreur d'unité ou de paramètre.

### Variables aléatoires et lois

Une **variable aléatoire** est une quantité dont la valeur n'est connue qu'après le tirage. Le guichet en a deux : S, le prochain service, et X, le prochain écart.

Une **loi** dit quelles valeurs sont possibles et lesquelles sont fréquentes. Un **tirage** est une valeur produite en suivant la loi.

Pour décrire un échantillon, on utilise sa **moyenne** (le centre), son **écart-type** (la dispersion) et son **histogramme** (la forme). Dix services de 2,8 ; 4,1 ; 1,5 ; 3,6 ; 2,2 ; 4,8 ; 3,0 ; 1,9 ; 3,3 ; 2,8 ont une moyenne de 3,0 min et un écart-type d'environ 1,0 min.

### Choisir une loi : trois situations types

| Ce qu'on sait de la durée | Loi | Paramètre | Python |
| --- | --- | --- | --- |
| Elle ne varie jamais | **Constante** | valeur c | `3.0` |
| Elle reste entre un min et un max connus, sans valeur privilégiée | **Uniforme [a ; b]** | bornes a, b | `rng.uniform(1, 5)` |
| Elle sépare des événements indépendants | **Exponentielle** | moyenne m | `rng.expovariate(1 / m)` |

On fixe le paramètre à partir de la moyenne observée. Des écarts mesurés de moyenne 4 min donnent m = 4 min.

| Loi (moyenne 3) | Moyenne | Écart-type | Forme |
| --- | --- | --- | --- |
| Constante c = 3 | c | 0 | Une seule valeur, 100 % |
| Uniforme [1 ; 5] | (a + b) / 2 = 3 | (b − a) / √12 ≈ 1,15 | Plate : chaque tranche de 1 min reçoit 25 % |
| Exponentielle m = 3 | m | m | Beaucoup de valeurs courtes, quelques très longues : 48,7 % sous 2 min, 6,9 % au-delà de 8 min |

### Pourquoi l'exponentielle pour les arrivées

Chaque étudiant vient pour sa propre raison, sans consulter les autres. Des arrivées indépendantes donnent des écarts irréguliers : des **grappes** et de **longs creux**. Un métro arrive toutes les 4 min exactement. Les étudiants arrivent à 0,58, puis rien jusqu'à 8,10, puis une grappe à 13,87, 15,05 et 17,79.

Les grappes arrivent plus vite que le guichetier ne peut servir. C'est ce qui crée les files.

### Le piège : moyenne ou taux ?

`random.expovariate(...)` prend le **taux** λ, le nombre moyen d'arrivées par minute, pas la moyenne. **taux = 1 / moyenne.**

| Écart moyen | Taux | Appel |
| --- | --- | --- |
| 4 min | 1/4 = 0,25 par min (15 par heure) | `expovariate(1/4)` |
| 6 min | 1/6 ≈ 0,167 par min (10 par heure) | `expovariate(1/6)` |
| 2 min | 1/2 = 0,5 par min (30 par heure) | `expovariate(1/2)` |

`expovariate(4)` demande 4 arrivées par minute, une toutes les 15 s : environ 120 clients en 30 min au lieu de 7,5. Un nombre absurde de clients est le premier symptôme.

### La loi change l'attente

Mêmes arrivées, services de moyenne 3 min, moyenne sur 5000 matinées :

| Loi des services | Attente moyenne |
| --- | --- |
| Constante | 2,03 min |
| Uniforme [1 ; 5] | 2,19 min |
| Exponentielle | 2,97 min |

Des services exponentiels donnent environ 46 % d'attente en plus que des services constants, avec la même moyenne. Un service très long bloque la file, et les courts qui suivent ne rattrapent pas le retard.

### Liste de contrôle des unités

| Paramètre | Valeur | Unité | Dans le code |
| --- | --- | --- | --- |
| Écart moyen | m = 4 | min | `expovariate(1 / 4)` |
| Taux | 0,25 | arrivées par min | calculé : 1 / 4 |
| Bornes du service | a = 1, b = 5 | min | `uniform(1, 5)` |
| Horizon | H = 30 | min | arrêt quand t ≥ H |
| Arrondi | 0,01 | min | `round(x, 2)` |

Erreurs silencieuses : mélanger minutes et secondes, la moyenne au lieu du taux, a > b, H en heures alors que les écarts sont en minutes.

### Optionnel : formules de l'exponentielle

- Densité : f(t) = λ e^(−λt) pour t ≥ 0, avec λ = 1 / moyenne. Aire totale = 1.
- **P(X > t) = e^(−λt).** Avec une moyenne de 4 : P(X > 4) = e^(−1) = 36,8 %, P(X > 8) = e^(−2) = 13,5 %, P(X > 12) = e^(−3) = 5,0 %.
- P(X < 2) = 1 − e^(−0,5) = 39,3 %. P(2 < X < 6) = e^(−0,5) − e^(−1,5) = 38,3 %.
- **Écart-type = moyenne**, donc le rapport écart-type / moyenne vaut 1. Un échantillon avec un rapport bien plus petit n'est pas exponentiel. L'uniforme [1 ; 5] a un rapport de 0,38.
- **Sans mémoire** : après 4 min sans arrivée, la chance d'attendre encore 4 min est toujours de 36,8 %. Le passé ne dit rien. Avec l'uniforme [1 ; 5], après 4 min l'arrivée doit venir dans la minute.
- Nombre d'arrivées dans une fenêtre H : λ × H en moyenne. P(aucun client dans [0 ; 5]) = e^(−1,25) = 28,7 %.

### Nombres pseudo-aléatoires et graine

Un ordinateur ne lance pas de dés : il calcule. Il produit une suite de nombres entre 0 et 1 qui semblent aléatoires mais suivent une recette déterministe : des **nombres pseudo-aléatoires**. Chaque nombre vient du précédent, et le premier d'un nombre de départ choisi par l'utilisateur, la **graine**.

| | 1er | 2e | 3e |
| --- | --- | --- | --- |
| Graine 1 | 0,1344 | 0,8474 | 0,7638 |
| Graine 42 | 0,6394 | 0,0250 | 0,2750 |

```python
import random
rng = random.Random(1)          # graine 1
print(round(rng.random(), 4))   # 0.1344, à chaque fois
```

`uniform` et `expovariate` transforment cette suite entre 0 et 1 en durées.

Pourquoi fixer la graine :

- **Reproduire** : la même graine donne toujours le même résultat, donc d'autres peuvent le vérifier.
- **Déboguer** : rejouer exactement la trace qui provoque un bug.
- **Comparer équitablement** : donner les mêmes clients à deux organisations.

### Comparaison équitable

Un deuxième guichetier réduit-il l'attente ?

| Comparaison | 1 guichetier | 2 guichetiers |
| --- | --- | --- |
| Inéquitable : graines différentes | 0,52 (graine 1, calme) | 1,03 (graine 4, chargée) |
| Équitable : graine 4 pour les deux | 6,48 | 1,03 |
| Équitable : graine 1 pour les deux | 0,52 | 0,00 |

La ligne inéquitable laisse croire que 2 guichetiers font attendre plus longtemps, ce qui est absurde. L'écart vient de clients différents, pas de l'organisation. **Utilise une graine commune.**

Le piège inverse : choisir la graine qui montre ce qu'on veut. La graine 4 donne 6,48 min (« catastrophique »), la graine 5 donne 0,00 min (« parfait »). Les deux sont des réalisations du même guichet. Annonce les graines avant de regarder, ou montre-les toutes.

### Des écarts aux dates

Les dates sont la somme cumulée des écarts, en partant de 0. La graine 1 donne :

| Tirage | Écart | Date |
| --- | --- | --- |
| 1 | 0,58 | 0,58 |
| 2 | 7,52 | 8,10 |
| 3 | 5,77 | 13,87 |
| 4 | 1,18 | 15,05 |
| 5 | 2,74 | 17,79 |
| 6 | 2,39 | 20,18 |
| 7 | 4,22 | 24,40 |
| 8 | 6,22 | 30,62 : après la fermeture |

Un écart de 7,52 ne veut pas dire une arrivée à 7,52, mais 7,52 min après la précédente.

**Règle d'admission** : un client est admis si sa date est **strictement inférieure à H**. La graine 1 admet 7 clients. H coupe les arrivées, pas les services : un client admis est servi jusqu'au bout, même après H.

### Un générateur par source de hasard

Les services sont tirés avec un **deuxième générateur** de graine graine + 1. Avec un seul générateur partagé, changer H change le nombre d'écarts tirés, donc tous les services se décalent. Le service du client 1 passerait de 1,38 à 3,61 sans raison. Avec deux générateurs il reste 4,82.

```python
arr = random.Random(graine)       # écarts
srv = random.Random(graine + 1)   # services
```

### La trace complète et ses mesures (graine 1)

| Client | Arrivée | Service | Début | Départ | Attente |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,58 | 4,82 | 0,58 | 5,40 | 0,00 |
| 2 | 8,10 | 4,79 | 8,10 | 12,89 | 0,00 |
| 3 | 13,87 | 1,23 | 13,87 | 15,10 | 0,00 |
| 4 | 15,05 | 1,34 | 15,10 | 16,44 | 0,05 |
| 5 | 17,79 | 4,34 | 17,79 | 22,13 | 0,00 |
| 6 | 20,18 | 3,94 | 22,13 | 26,07 | 1,95 |
| 7 | 24,40 | 3,68 | 26,07 | 29,75 | 1,67 |

| Mesure | Calcul | Valeur | Porte sur |
| --- | --- | --- | --- |
| Attente moyenne | 3,67 / 7 | 0,52 min | les 7 clients admis |
| Attente max | client 6 | 1,95 min | les 7 clients admis |
| Occupation | 24,14 / 30 | 80,5 % | la fenêtre [0 ; 30] |
| File moyenne | 3,67 / 30 | 0,12 client | la fenêtre [0 ; 30] |
| Dernier départ | client 7 | 29,75 min | une date, ni l'un ni l'autre |

La graine 4 sur le même guichet admet 10 clients : attente moyenne 6,48 min, max 14,91, occupation 96,4 %, dernier départ 38,49. Même système, deux réalisations, aucune n'est « la bonne ».

**Cas limite** : avec H = 5, certaines graines n'admettent personne (27,8 % des graines 1 à 10 000). Une moyenne sur zéro client n'existe pas. On renvoie `None` (« indéfinie »), jamais 0 : « aucun client » n'est pas « 0 min d'attente ».

### Le programme complet

```python
import random

def generer(graine, H=30, moy=4, a=1, b=5):
    arr = random.Random(graine)
    srv = random.Random(graine + 1)
    t, dates = 0.0, []
    while True:
        x = round(arr.expovariate(1 / moy), 2)
        t = round(t + x, 2)
        if t >= H:              # admis seulement si t < H
            break
        dates.append(t)
    serv = [round(srv.uniform(a, b), 2) for _ in dates]
    return dates, serv

def simuler(dates, serv):
    fin, res = 0.0, []
    for a, s in zip(dates, serv):
        debut = max(a, fin)
        fin = round(debut + s, 2)
        res.append((a, s, debut, fin))
    return res

def mesurer(res, H=30):
    if not res:
        return None             # aucun client : moyenne indéfinie
    att = [d - a for a, s, d, f in res]
    occ = sum(max(0, min(f, H) - d) for a, s, d, f in res) / H
    return sum(att) / len(att), occ
```

Pour la graine 1, `mesurer` renvoie 0.524 et 0.805.

### Tester le générateur

```python
dates1, serv1 = generer(1)
dates1b, serv1b = generer(1)
dates2, serv2 = generer(2)
assert (dates1, serv1) == (dates1b, serv1b)   # même graine, même trace
assert (dates1, serv1) != (dates2, serv2)     # autre graine, autre trace
assert len(dates1) == 7                       # taille attendue
```

Contrôle de plausibilité : la moyenne de N écarts tirés doit s'approcher de 4 (1,71 pour N = 10, 3,98 pour N = 10 000). Un taux faux donne environ 0,25 quel que soit N.

### Ce qu'il faut noter

```
graine = 1 (Python 3.13)
écarts : exponentielle, moyenne 4 min
services : uniforme(1, 5) min
H = 30 min ; admis si t < H
n = 7 clients admis
attente moyenne = 0,52 min (sur les 7 clients)
occupation = 80,5 % sur [0 ; 30]
```

Avec ces lignes, n'importe qui peut refaire l'expérience et obtenir les mêmes nombres. C'est la reproductibilité en pratique.

### Une matinée ne suffit pas

Les graines 1 à 5 donnent des attentes moyennes de 0,52 ; 2,01 ; 1,64 ; 6,48 et 0,00 min. Leur moyenne est 10,65 / 5 = 2,13 min, un début mais pas une conclusion. La réponse honnête : « sur 5 matinées simulées, l'attente moyenne varie de 0 à 6,5 min ; c'est insuffisant pour décider ». Combien d'exécutions, comment les résumer et avec quelle précision, c'est le chapitre 4.

<details><summary>Vérifie-toi</summary>

La moyenne de 1000 écarts tirés par un étudiant vaut 0,26 min au lieu de 4. Quel est le bug ?

Il a écrit `expovariate(4)` au lieu de `expovariate(1 / 4)`. La fonction prend le taux, pas la moyenne.

</details>

### Exemple résolu : une matinée avec la graine 2

**Énoncé** (type examen) : lance le guichet de ce chapitre avec la graine 2. Écarts exponentiels de moyenne 4 min, services uniformes sur [1 ; 5], H = 30 min, un guichetier. Donne les clients admis, le tableau FIFO et les mesures, puis compare avec la prévision.

**Étape 1 : des écarts aux dates.** Le générateur des écarts (graine 2) donne 12,50 ; 11,81 ; 0,23 ; 0,35 ; 7,22. La somme cumulée donne les dates 12,50 ; 24,31 ; 24,54 ; 24,89 et 32,11.

32,11 n'est pas inférieur à 30, donc ce client est refusé. **4 clients sont admis.**

**Étape 2 : tirer les services.** Le deuxième générateur (graine 2 + 1 = 3) donne un service par client admis : 1,95 ; 3,18 ; 2,48 ; 3,42.

**Étape 3 : appliquer le moteur FIFO du chapitre 2.**

| Client | Arrivée | Service | Début | Départ | Attente |
| --- | --- | --- | --- | --- | --- |
| 1 | 12,50 | 1,95 | 12,50 | 14,45 | 0,00 |
| 2 | 24,31 | 3,18 | 24,31 | 27,49 | 0,00 |
| 3 | 24,54 | 2,48 | 27,49 | 29,97 | 2,95 |
| 4 | 24,89 | 3,42 | 29,97 | 33,39 | 5,08 |

**Étape 4 : mesurer, avec population et fenêtre.**

- Attente moyenne = 8,03 / 4 ≈ **2,01 min**, sur les 4 clients admis. Attente maximale : 5,08 min (client 4).
- Occupation sur [0 ; 30] : 1,95 + 3,18 + 2,48 + 0,03 = 7,64 min, donc 7,64 / 30 ≈ **25,5 %**. Le client 4 commence à 29,97, donc seulement 0,03 min de son service tombe dans la fenêtre.
- File moyenne = 8,03 / 30 ≈ **0,27 client**. Les deux attentes finissent avant 30.
- Dernier départ : 33,39, après la fermeture. Un client admis est servi jusqu'au bout.

**Étape 5 : comparer avec la prévision.** La prévision était 7,5 clients et 75 %. Cette matinée a eu 4 clients et 25,5 %, pourtant son attente moyenne (2,01 min) dépasse celle de la graine 1 (0,52 min à 80,5 %). Trois clients sont arrivés en 0,58 min. Une matinée calme peut quand même avoir un groupe.

**Vérification.** `mesurer(simuler(*generer(2)))` renvoie 2.0075 et 0.2547.

### Erreurs fréquentes

- **Écrire `expovariate(4)` pour une moyenne de 4 min.** La fonction prend le taux : `expovariate(1 / 4)`.
- **Tirer le nombre de clients.** Seuls les écarts et les services sont tirés. Le nombre de clients découle des dates et de H.
- **Lire un écart comme une date.** Un écart de 7,52 veut dire 7,52 min après l'arrivée précédente.
- **Admettre un client exactement à H.** La règle est date strictement inférieure à H.
- **Couper les services à H.** H arrête les arrivées. Un client admis est servi jusqu'au bout.
- **Compter le service après H dans l'occupation.** Seul le temps occupé dans [0 ; H] compte.
- **Partager un seul générateur pour les écarts et les services.** Changer H décale alors tous les services. Utilise graine et graine + 1.
- **Comparer deux organisations avec des graines différentes.** L'écart peut venir des clients, pas de l'organisation.
- **Garder la graine qui montre ce que tu veux.** Annonce les graines avant de regarder, ou montre-les toutes.
- **Renvoyer 0 quand personne n'est venu.** La moyenne n'est pas définie : renvoie `None`.
- **Conclure à partir d'une seule matinée.** Une exécution est une réalisation.

### En une phrase

Tire les écarts avec `expovariate(1 / moyenne)`, donne à chaque source son propre générateur avec graine, lance le même moteur FIFO, et annonce la graine avec chaque résultat.

## Learn (beginner)

### Ce que tu sauras faire

- Nommer les deux sources de hasard d'un guichet.
- Choisir une loi (constante, uniforme ou exponentielle) et écrire son appel Python.
- Transformer des écarts tirés en dates d'arrivée et appliquer la règle d'admission.
- Expliquer ce qu'est une graine et pourquoi on la fixe.
- Faire « générer, simuler, mesurer » à la main à partir de tirages donnés.

### Étape 1 : ce qui est aléatoire à un guichet

Personne ne sait à l'avance quand le prochain étudiant viendra, ni combien de temps il restera au guichet. Le programme **tire** donc deux choses :

- l'**écart** entre deux arrivées ;
- la **durée de service** de chaque client.

Le **nombre de clients** n'est pas tiré. Il découle des écarts et de l'heure de fermeture H.

<details><summary>Essaie : pourquoi le nombre de clients n'est-il jamais tiré ?</summary>

C'est une conséquence : on additionne les écarts jusqu'à H et on compte les clients arrivés avant la fermeture.

</details>

### Étape 2 : une exécution est une matinée possible

Chaque exécution du programme est une **réalisation** : une matinée qui aurait pu se produire. Sa liste de clients, avec dates et durées, est sa **trace**.

Le réglage « 4 min entre deux arrivées en moyenne » décrit beaucoup de matinées, pas chacune. Une matinée peut avoir 4 clients et une autre 16.

<details><summary>Essaie : avec un écart moyen de 4 min et H = 30, une exécution donne seulement 4 clients. Le programme est-il faux ?</summary>

Pas forcément. 7,5 est la moyenne sur beaucoup de matinées. Une exécution n'est qu'une réalisation.

</details>

### Étape 3 : choisir une loi

| Ce que tu sais | Loi | Python |
| --- | --- | --- |
| La durée ne change jamais | **Constante** | `3.0` |
| Elle reste entre un min et un max, sans valeur privilégiée | **Uniforme [a ; b]** | `rng.uniform(a, b)` |
| Elle sépare des événements indépendants (arrivées) | **Exponentielle**, moyenne m | `rng.expovariate(1 / m)` |

L'exponentielle donne beaucoup d'écarts courts et quelques longs. Cela crée des **groupes**, et les groupes créent des files.

<details><summary>Essaie : un service dure toujours entre 2 et 4 min, sans valeur privilégiée.</summary>

Uniforme sur [2 ; 4] : `rng.uniform(2, 4)`.

</details>

### Étape 4 : le piège du taux

`expovariate` ne prend pas la moyenne. Elle prend le **taux**, le nombre d'arrivées par minute : **taux = 1 / moyenne**.

Un écart moyen de 4 min est un taux de 0,25 par minute, donc `expovariate(1 / 4)`. Écrire `expovariate(4)` demande 4 arrivées par minute : environ 120 clients en 30 min.

<details><summary>Essaie : l'écart moyen vaut 5 min. Quel appel ?</summary>

`expovariate(1 / 5)`, un taux de 0,2 arrivée par minute.

</details>

### Étape 5 : des écarts aux dates

1. Commence à t = 0.
2. Ajoute chaque écart pour obtenir la date suivante : date = date précédente + écart.
3. Un client est **admis seulement si sa date est strictement inférieure à H**.
4. Arrête-toi à la première date qui atteint H.

<details><summary>Essaie : écarts 2, 3, 6 avec H = 11. Combien de clients ?</summary>

Dates 2, 5, 11. 11 n'est pas inférieur à 11, donc seulement 2 clients sont admis.

</details>

### Étape 6 : la graine

Un ordinateur ne lance pas de dés. Il calcule une suite de nombres entre 0 et 1 qui ont l'air aléatoires : des **nombres pseudo-aléatoires**. Le nombre de départ est la **graine**.

Même graine, même suite, à chaque fois. La graine 1 commence toujours par 0,1344.

Pourquoi la fixer :

- **Reproduire** : n'importe qui peut refaire l'exécution et obtenir les mêmes nombres.
- **Déboguer** : rejouer exactement la trace qui a causé un bug.
- **Comparer équitablement** : donner les mêmes clients à deux organisations.

Utilise un générateur pour les écarts (graine) et un autre pour les services (graine + 1). Ainsi, changer H ne change pas les services.

<details><summary>Essaie : 1 guichetier est lancé avec la graine 1 et 2 guichetiers avec la graine 4. La comparaison est-elle équitable ?</summary>

Non. Les deux exécutions ont des clients différents. Lance les deux organisations avec la même graine.

</details>

### Étape 7 : générer, simuler, mesurer

1. **Générer** : les dates à partir des écarts, puis un service par client admis.
2. **Simuler** : la récurrence FIFO du chapitre 2, inchangée.
3. **Mesurer** : l'attente moyenne sur les clients admis, l'occupation sur [0 ; H].

Prévois d'abord pour repérer les erreurs : clients ≈ H / écart moyen, occupation ≈ clients × service moyen / H.

<details><summary>Essaie : écart moyen 4 min, service moyen 3 min, H = 30. Prévision ?</summary>

30 / 4 = 7,5 clients. 7,5 × 3 = 22,5 min de travail. 22,5 / 30 = 75 %.

</details>

### Méthode pour l'examen : des tirages aux mesures

1. Écris les dates comme la somme cumulée des écarts.
2. Garde les clients dont la date est strictement inférieure à H. Compte-les : n.
3. Donne à chaque client admis son service, dans l'ordre.
4. FIFO : début = max(arrivée, départ précédent), départ = début + service, attente = début − arrivée.
5. Attente moyenne = somme des attentes / n. Occupation = temps occupé dans [0 ; H] / H. File moyenne = temps d'attente dans [0 ; H] / H.
6. Écris la graine, les lois, H et n à côté du résultat.

### Méthode pour l'examen : tester un générateur

1. Même graine deux fois : la trace doit être identique.
2. Une autre graine : la trace doit changer.
3. La moyenne de nombreux écarts tirés doit être proche de la moyenne réglée, pas de 1 / moyenne.
4. Compare avec la prévision : un résultat de 20 % ou 150 % au lieu de 75 % signale une erreur d'unité ou de taux.

### Exercice type examen, résolu lentement

**Exercice.** Un guichet ouvre pendant H = 15 min avec un guichetier. Les écarts sont exponentiels de moyenne 3 min. Les services sont uniformes sur [1 ; 3]. (1) Écris les deux appels Python. (2) Prévois le nombre de clients et l'occupation. (3) Le générateur donne les écarts 1,50 ; 3,20 ; 0,40 ; 6,10 ; 2,30 ; 3,00 et les services 2,50 ; 1,80 ; 3,00 ; 2,20 ; 1,00. Construis les dates et le tableau FIFO. (4) Donne l'attente moyenne, l'occupation et la file moyenne. (5) Un ami compare 1 guichetier avec la graine 3 et 2 guichetiers avec la graine 7. Qu'est-ce qui ne va pas ?

1. **Appels.** Écarts : `arr.expovariate(1 / 3)`. Services : `srv.uniform(1, 3)`.
2. **Prévision.** 15 / 3 = **5 clients**. Service moyen (1 + 3) / 2 = 2 min, donc 10 min de travail. Occupation ≈ 10 / 15 ≈ **66,7 %**.
3. **Dates.** 1,50 ; 4,70 ; 5,10 ; 11,20 ; 13,50, puis 16,50. 16,50 n'est pas inférieur à 15, donc **5 clients** sont admis.

   | Client | Arrivée | Service | Début | Départ | Attente |
   | --- | --- | --- | --- | --- | --- |
   | 1 | 1,50 | 2,50 | 1,50 | 4,00 | 0,00 |
   | 2 | 4,70 | 1,80 | 4,70 | 6,50 | 0,00 |
   | 3 | 5,10 | 3,00 | 6,50 | 9,50 | 1,40 |
   | 4 | 11,20 | 2,20 | 11,20 | 13,40 | 0,00 |
   | 5 | 13,50 | 1,00 | 13,50 | 14,50 | 0,00 |

4. **Mesures.** Attente moyenne = 1,40 / 5 = **0,28 min**, sur les 5 clients admis. Tous les services finissent avant 15, donc occupation = 10,50 / 15 = **70 %** sur [0 ; 15]. File moyenne = 1,40 / 15 ≈ **0,09 client**. Les 70 % sont proches des 66,7 % prévus, donc l'exécution est plausible.
5. **Comparaison.** Des graines différentes donnent des clients différents. L'écart entre les deux résultats peut venir des clients, pas du nombre de guichetiers. Lance les deux avec la même graine.

**Réponse :** 5 clients admis, attente moyenne 0,28 min, occupation 70 % sur [0 ; 15], file moyenne d'environ 0,09 client. Une comparaison équitable utilise une graine commune.

### À retenir

- Deux sources de hasard : les écarts et les services. Le nombre de clients en découle.
- Constante : aucune dispersion. Uniforme : entre a et b. Exponentielle : des groupes, `expovariate(1 / moyenne)`.
- Les dates sont des sommes cumulées d'écarts. Admis seulement si date < H. Les services ne sont pas coupés à H.
- Graine : même graine, même trace. Un générateur par source. Même graine pour comparer.
- Prévois d'abord, puis annonce la graine, la fenêtre et la population avec chaque résultat.

## Key points

- Deux sources de hasard : les écarts entre arrivées et les durées de service. Le nombre de clients est déduit.
- Une exécution = une réalisation. La trace est sa liste de clients. Le réglage décrit beaucoup d'exécutions.
- Recette : générer, simuler (moteur du chapitre 2, inchangé), mesurer.
- Constante : aucune dispersion. Uniforme [a ; b] : moyenne (a + b)/2, écart-type (b − a)/√12. Exponentielle : écart-type = moyenne, sans mémoire.
- `expovariate` prend le taux : 1 / moyenne.
- Graine : reproduire, déboguer, comparer équitablement. Un générateur par source (graine, graine + 1).
- Admis si date < H. Les services se terminent après H. Une trace vide renvoie None.

## Cards

Q: Quelles sont les deux sources de hasard au guichet ?
A: L'écart entre deux arrivées et la durée de chaque service.

Q: Le nombre de clients est-il tiré ?
A: Non. Il est déduit des écarts et de l'horizon H.

Q: Qu'est-ce qu'une réalisation ? Une trace ?
A: Une réalisation est une exécution simulée parmi toutes les possibles. Une trace est sa liste de clients avec dates et durées.

Q: Les trois étapes de la recette ?
A: Générer les données, simuler avec la récurrence FIFO, mesurer avec population et fenêtre.

Q: Prévision rapide : écarts de moyenne 4, services de moyenne 3, H = 30.
A: 7,5 clients, 22,5 min de travail, 75 % d'occupation.

Q: Quand choisit-on une loi uniforme ?
A: Quand la durée reste entre un minimum et un maximum connus sans valeur privilégiée.

Q: Quand choisit-on une loi exponentielle ?
A: Pour le temps entre des événements indépendants, comme des arrivées.

Q: Moyenne et écart-type de l'uniforme [1 ; 5] ?
A: Moyenne 3, écart-type 4 / √12 ≈ 1,15.

Q: Écart-type d'une loi exponentielle de moyenne m ?
A: m. Le rapport écart-type / moyenne vaut 1.

Q: Bon appel Python pour des écarts de moyenne 4 min ?
A: `expovariate(1/4)`, car la fonction prend le taux.

Q: Que produit `expovariate(4)` ?
A: Des écarts de 15 s en moyenne, environ 120 clients en 30 min.

Q: P(X > t) pour une exponentielle de moyenne m ?
A: e^(−t/m). Pour m = 4 et t = 8 : e^(−2) ≈ 13,5 %.

Q: Que veut dire « sans mémoire » ?
A: Le temps déjà passé sans arrivée ne dit rien sur la prochaine.

Q: Qu'est-ce qu'une graine ?
A: Le nombre de départ d'une suite pseudo-aléatoire. La même graine donne toujours la même suite.

Q: Trois raisons de fixer la graine ?
A: Reproduire les résultats, déboguer une trace précise, comparer équitablement des organisations.

Q: Pourquoi donner à chaque source de hasard son propre générateur ?
A: Sinon changer une source (ou H) décalerait les tirages de l'autre.

Q: Règle d'admission ?
A: Un client est admis si sa date d'arrivée est strictement inférieure à H. Son service se termine quand même après H.

Q: Que doit valoir l'attente moyenne quand aucun client n'est admis ?
A: Indéfinie (None), pas 0.

Q: Comment comparer équitablement 1 et 2 guichetiers ?
A: Exécuter les deux avec la même graine, pour qu'ils reçoivent exactement les mêmes clients.

## Quiz

### Les écarts entre arrivées valent 5 min en moyenne. Quel appel est juste ?
- [ ] `expovariate(5)`
- [x] `expovariate(1/5)`
- [ ] `uniform(0, 5)`
> L'argument est le taux : 1 / 5 par min.

### Un service dure toujours entre 2 et 4 min, sans valeur privilégiée. Quelle loi ?
- [ ] Constante
- [x] Uniforme [2 ; 4]
- [ ] Exponentielle
> Bornes connues, forme plate.

### Avec la graine 1, 1 guichetier fait attendre 0,52 min. Avec la graine 4, 2 guichetiers font attendre 1,03 min. Conclusion ?
- [ ] Un deuxième guichetier augmente l'attente
- [x] Aucune : les clients diffèrent, la comparaison est inéquitable
> Utilise la même graine pour les deux organisations.

### Quelle valeur d'écart-type suggère que 200 écarts de moyenne 4,29 sont exponentiels ?
- [ ] 1,15
- [x] 4,39
- [ ] 0,38
> Pour une exponentielle, écart-type ≈ moyenne.

### La date d'arrivée calculée d'un client vaut exactement 30 avec H = 30. Est-il admis ?
- [ ] Oui
- [x] Non
> Admis seulement si date < H.

### Pourquoi changer H change-t-il les services quand on utilise un seul générateur partagé ?
- [x] Moins d'écarts sont tirés, donc les services sont tirés à d'autres endroits de la suite
- [ ] H est multiplié dans les services
- [ ] La graine change avec H
> Donne à chaque source son propre générateur.

## Practice

1. Un guichetier a chronométré 12 services : 2,4 ; 3,1 ; 2,8 ; 3,5 ; 2,2 ; 3,9 ; 2,6 ; 3,3 ; 2,0 ; 3,7 ; 2,9 ; 3,6. Et 12 écarts : 0,5 ; 7,9 ; 1,6 ; 1,0 ; 11,2 ; 3,3 ; 0,4 ; 6,0 ; 2,6 ; 0,8 ; 4,4 ; 8,3. Choisis une loi pour chaque série, ses paramètres, l'appel Python, et fais une prévision pour 30 min.
   <details><summary>Solution</summary>

   Services : total 36, moyenne 3 min, de 2,0 à 3,9, serrés entre deux bornes avec 6 sur 12 sous la moyenne. Loi : uniforme [2 ; 4], `srv.uniform(2, 4)`.

   Écarts : total 48, moyenne 4 min, de 0,4 à 11,2. Beaucoup de petites valeurs (7 sous la moyenne, 5 sous 2 min) et quelques grandes. Loi : exponentielle de moyenne 4, `arr.expovariate(1 / 4)`.

   Prévision : 30 / 4 = 7,5 clients, 7,5 × 3 = 22,5 min de travail, occupation 75 %. Douze mesures, c'est peu : ces lois sont des hypothèses de travail.

   </details>

2. Mêmes cinq clients : arrivées 1, 2, 4, 5, 9 et services 4, 3, 2, 3, 2. Compare un guichetier avec deux guichetiers partageant une file FIFO (le guichetier libre de plus petit numéro d'abord).
   <details><summary>Solution</summary>

   Un guichetier : débuts 1, 5, 8, 10, 13 ; attentes 0, 3, 4, 5, 4 ; moyenne 16 / 5 = 3,2 min.

   Deux guichetiers : C1 sur le guichetier 1 (1 → 5), C2 sur le guichetier 2 (2 → 5). C3 arrive à 4, les deux sont occupés, il commence à 5 sur le guichetier 1 (attente 1). C4 arrive à 5, le guichetier 2 est libre, il commence aussitôt. C5 arrive à 9 et commence aussitôt. Attentes 0, 0, 1, 0, 0 ; moyenne 0,2 min.

   La conclusion ne vaut que pour ces cinq clients. Généraliser au guichet demande beaucoup d'exécutions (chapitre 4).

   </details>

3. Avec la loi exponentielle de moyenne 4 min, calcule P(X > 6) et le nombre attendu d'écarts de plus de 6 min dans une matinée de 30 min.
   <details><summary>Solution</summary>

   P(X > 6) = e^(−6/4) = e^(−1,5) ≈ 22,3 %. Une matinée compte environ 7,5 écarts, donc 7,5 × 0,223 ≈ 1,7 longs écarts. Les longues pauses sont normales.

   </details>
