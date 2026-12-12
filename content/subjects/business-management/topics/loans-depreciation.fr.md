---
id: loans-depreciation
title: Emprunts par annuités constantes et amortissement
lang: fr
---

## Learn

### Emprunt remboursé par annuités constantes

Une banque prête **V0**. On le rembourse par **n versements annuels égaux** (annuités) au taux **i**.

**Annuité constante :**

`a = V0 * i / (1 - (1 + i)^(-n))`

Chaque année, l'annuité se divise en deux parties :

- **Intérêt** `I = CRDP * i`, où CRDP est le capital restant dû en **début** de période.
- **Amortissement** `A = a - I` (la part de la dette vraiment remboursée).
- **CRFP** (capital restant dû en **fin** de période) = CRDP - A.

Les amortissements augmentent chaque année d'un facteur `(1 + i)` : `A(k+1) = A(k) * (1 + i)`. Le premier vaut `A1 = a - V0 * i`, et en général `A(k) = A1 * (1 + i)^(k-1)`.

**Exemple :** V0 = 50 000 D, 5 annuités, 10 %.

`a = 50 000 * 0.1 / (1 - 1.1^-5) = 13 189.874`

| Année | CRDP | Intérêt | Amortissement | Annuité | CRFP |
| --- | --- | --- | --- | --- | --- |
| 1 | 50 000 | 5 000 | 8 189.874 | 13 189.874 | 41 810.126 |
| 2 | 41 810.126 | 4 181.013 | 9 008.861 | 13 189.874 | 32 801.265 |
| 3 | 32 801.265 | 3 280.126 | 9 909.748 | 13 189.874 | 22 891.517 |
| 4 | 22 891.517 | 2 289.152 | 10 900.722 | 13 189.874 | 11 990.795 |
| 5 | 11 990.795 | 1 199.079 | 11 990.795 | 13 189.874 | 0 |

Total des intérêts = 5 * 13 189.874 - 50 000 = **15 949.37 D**. À la fin, le dernier CRFP vaut toujours 0, ce qui est une bonne vérification.

<visual name="loan-table"></visual>

### L'amortissement linéaire

Un équipement perd de la valeur pendant sa durée d'utilisation. L'**annuité d'amortissement** selon la méthode linéaire est :

`A = V0 * taux`, avec `taux = 100 / durée` (5 ans donnent 20 %).

La première année se compte **en mois** à partir de la date d'achat : `A = V0 * taux * mois / 12`. La dernière année prend le reste, pour que le total ne dépasse jamais la valeur d'origine.

La **valeur comptable nette** (VCN) = valeur d'origine - amortissements cumulés.

**Exemple :** un camion acheté le 1/10/2024, valeur nette HT 72 000 D (voir la leçon sur les achats), 5 ans, 20 %.

- 2024 (3 mois) : 72 000 * 20 % * 3/12 = **3 600**.
- De 2025 à 2028 : 72 000 * 20 % = **14 400** chaque année.
- 2029 (les 9 derniers mois) : 72 000 - 3 600 - 4 * 14 400 = **10 800**.

| Année | Amortissement | Cumul | VCN |
| --- | --- | --- | --- |
| 2024 | 3 600 | 3 600 | 68 400 |
| 2025 | 14 400 | 18 000 | 54 000 |
| 2026 | 14 400 | 32 400 | 39 600 |
| 2027 | 14 400 | 46 800 | 25 200 |
| 2028 | 14 400 | 61 200 | 10 800 |
| 2029 | 10 800 | 72 000 | 0 |

La base d'amortissement est la **valeur HT**, parce que l'entreprise récupère la TVA. Un second exemple du cours : V0 = 50 000 HT acheté le 1/10/2024. Alors 2024 donne 2 500, chaque année complète donne 10 000, et 2029 donne 7 500.

## Learn (beginner)

### Rembourser un ami

Tu empruntes 50 000 à un ami, qui veut 10 % par an. Chaque année, tu paies le même montant. Au début, la plus grande partie est de l'intérêt, la récompense de l'ami. Seule une petite partie réduit ta dette.

Plus tard, la dette est plus petite, donc l'intérêt est plus petit et une plus grande partie de ton versement réduit la dette. C'est pour cela que la colonne des amortissements augmente.

### Le camion fatigué

Un camion neuf perd de la valeur chaque année, comme un téléphone qui vieillit. L'amortissement linéaire dit : il perd le même montant chaque année. Après cinq ans, sa valeur comptable est nulle. La première année, on ne possède le camion que pendant 3 mois, donc il ne perd qu'un quart de la valeur d'une année.

### Vérifie-toi

Comment calcule-t-on l'intérêt dans un tableau d'emprunt ?

<details><summary>Réponse</summary>

Intérêt = capital restant dû en début de période (CRDP) fois le taux.

</details>

### En une phrase

L'annuité est la même chaque année, l'intérêt diminue et l'amortissement augmente, et l'amortissement linéaire retire la même tranche de valeur chaque année.

## Key points

- a = V0 * i / (1 - (1+i)^-n).
- Intérêt = CRDP * i. Amortissement = a - intérêt. CRFP = CRDP - amortissement.
- A(k+1) = A(k) * (1 + i). Dernier CRFP = 0.
- Linéaire : V0 * taux, première année en mois, la dernière année complète.
- VCN = V0 - amortissements cumulés.

## Cards

Q: Formule de l'annuité constante ?
A: a = V0 * i / (1 - (1+i)^(-n)).

Q: Comment calcule-t-on l'intérêt dans un tableau d'emprunt ?
A: Intérêt = capital restant dû en début de période (CRDP) fois le taux.

Q: Relation entre annuité, intérêt et amortissement ?
A: Annuité = intérêt + amortissement.

Q: Comment évolue l'amortissement d'une année à la suivante ?
A: Il est multiplié par (1 + i).

Q: Combien doit valoir le dernier CRFP ?
A: Zéro.

Q: Taux d'amortissement linéaire pour 5 ans ?
A: 20 % (100 / 5).

Q: Amortissement de la première année si l'achat a lieu le 1er octobre ?
A: V0 * taux * 3/12 (trois mois).

Q: Que veut dire VCN ?
A: Valeur comptable nette = valeur d'origine moins amortissements cumulés.

## Quiz

### Emprunt de 50 000 D, 10 %, 5 ans. Intérêt de la première année ?
- [ ] 8 189.87
- [x] 5 000
- [ ] 13 189.87
> 50 000 * 10 % = 5 000.

### Camion acheté le 1er octobre avec une annuité d'amortissement de 14 400. Première année ?
- [ ] 14 400
- [x] 3 600
- [ ] 7 200
> 14 400 * 3/12 = 3 600.

## Practice

1. Emprunt de 50 000 D à 10 % sur 5 annuités. Trouve A3 et la somme des intérêts.
   <details><summary>Solution</summary>

   A1 = 13 189.874 - 5 000 = 8 189.874. A3 = A1 * 1.1^2 = 8 189.874 * 1.21 = 9 909.748. Somme des intérêts = 5 * 13 189.874 - 50 000 = 15 949.37.

   </details>
