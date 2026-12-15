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

<details><summary>Vérifie-toi : une machine de 20 000 D HT est achetée le 1er juillet et amortie sur 5 ans. Amortissement de la première année ?</summary>

2 000 D. Le taux est de 20 %, et la machine est détenue 6 mois : 20 000 * 20 % * 6/12.

</details>

### Exemple résolu : un tableau d'emprunt complet

**Énoncé** (type examen) : le 1/1/2025, une société emprunte 40 000 D à 8 % par an, remboursables par 4 annuités constantes. Calcule l'annuité, le tableau complet et la somme des intérêts.

**Étape 1 : l'annuité.** 1.08^-4 = 0.735030, donc la parenthèse vaut 1 - 0.735030 = 0.264970. a = 40 000 * 0.08 / 0.264970 = 3 200 / 0.264970 = **12 076.832 D**.

**Étape 2 : année 1.** Intérêt = 40 000 * 8 % = 3 200. Amortissement = 12 076.832 - 3 200 = 8 876.832. CRFP = 40 000 - 8 876.832 = 31 123.168.

**Étape 3 : les années suivantes.** Chaque CRFP devient le CRDP suivant.

| Année | CRDP | Intérêt | Amortissement | Annuité | CRFP |
| --- | --- | --- | --- | --- | --- |
| 1 | 40 000 | 3 200 | 8 876.832 | 12 076.832 | 31 123.168 |
| 2 | 31 123.168 | 2 489.853 | 9 586.979 | 12 076.832 | 21 536.189 |
| 3 | 21 536.189 | 1 722.895 | 10 353.937 | 12 076.832 | 11 182.252 |
| 4 | 11 182.252 | 894.580 | 11 182.252 | 12 076.832 | 0 |

**Étape 4 : somme des intérêts.** 4 * 12 076.832 - 40 000 = **8 307.328 D**. La colonne des intérêts donne la même chose : 3 200 + 2 489.853 + 1 722.895 + 894.580.

**Vérifie le résultat :** le dernier CRFP vaut 0, et A3 = A1 * 1.08^2 = 8 876.832 * 1.1664 = 10 353.937.

### Exemple résolu : seulement les années 1, 3 et 5, puis une facture à amortir

**Énoncé** (style examen) : le 2/1/2025, une société emprunte 80 000 D à 9 % l'an, remboursable par 5 annuités constantes. Calcule l'annuité et complète seulement les années 1, 3 et 5 du tableau. Puis, le 1/7/2025, elle achète une machine dont le net à payer vaut 57 121 D (timbre 1 D, TVA 19 %, remise 4 %), amortie sur 4 ans. Donne son tableau d'amortissement.

**Étape 1 : l'annuité.** 1.09^-5 = 0.649931, donc la parenthèse vaut 0.350069. a = 80 000 * 0.09 / 0.350069 = 7 200 / 0.350069 = **20 567.397 D**.

**Étape 2 : année 1.** Intérêt = 80 000 * 9 % = 7 200. A1 = 20 567.397 - 7 200 = 13 367.397. CRFP = 66 632.603.

**Étape 3 : saute à l'année 3.** A3 = A1 * 1.09^2 = 13 367.397 * 1.1881 = 15 881.804. Intérêt = a - A3 = 4 685.593. CRDP = intérêt / i = 4 685.593 / 0.09 = 52 062.14. Diviser par 0.09 grossit l'arrondi, donc le tableau complet affiche 52 062.141. CRFP = 52 062.141 - 15 881.804 = 36 180.337.

**Étape 4 : saute à l'année 5.** A5 = A1 * 1.09^4 = 18 869.171. Intérêt = 20 567.397 - 18 869.171 = 1 698.226, donc CRDP = 18 869.171 et CRFP = 0. Le tableau complet donne 1 698.225 pour cet intérêt : un millime d'arrondi.

| Année | CRDP | Intérêt | Amortissement | Annuité | CRFP |
| --- | --- | --- | --- | --- | --- |
| 1 | 80 000 | 7 200 | 13 367.397 | 20 567.397 | 66 632.603 |
| 3 | 52 062.141 | 4 685.593 | 15 881.804 | 20 567.397 | 36 180.337 |
| 5 | 18 869.171 | 1 698.225 | 18 869.171 | 20 567.397 | 0 |

Somme des intérêts = 5 * 20 567.397 - 80 000 = **22 836.985 D** (la colonne des intérêts donne 22 836.983, encore l'arrondi).

**Étape 5 : la base de la machine.** Enlève le timbre : 57 120. Enlève la TVA : 57 120 / 1.19 = **48 000**, le net HT. C'est la base. Le brut était 48 000 / 0.96 = 50 000, mais la base est le net après la remise.

**Étape 6 : son amortissement.** Taux = 100 / 4 = 25 %, donc une année pleine donne 12 000. 2025 compte 6 mois (juillet à décembre) : 6 000. Puis 2026, 2027 et 2028 donnent 12 000 chacune. 2029 prend le reste, les 6 premiers mois : 48 000 - 6 000 - 36 000 = 6 000.

| Année | Amortissement | Cumul | VCN |
| --- | --- | --- | --- |
| 2025 | 6 000 | 6 000 | 42 000 |
| 2026 | 12 000 | 18 000 | 30 000 |
| 2027 | 12 000 | 30 000 | 18 000 |
| 2028 | 12 000 | 42 000 | 6 000 |
| 2029 | 6 000 | 48 000 | 0 |

**Vérification :** le CRFP de l'année 5 vaut 0, et la dernière VCN vaut 0.

### Erreurs fréquentes

- **Calculer l'intérêt sur l'emprunt de départ chaque année.** L'intérêt se calcule sur le CRDP de l'année, qui baisse chaque année.
- **Inverser intérêt et amortissement.** Intérêt = CRDP * i. Amortissement = annuité - intérêt.
- **Oublier le signe moins dans la puissance.** La formule utilise (1 + i)^(-n) : 1.1^-5 = 0.620921, donc la parenthèse vaut 0.379079.
- **Accepter un dernier CRFP différent de zéro.** Le dernier CRFP doit valoir 0. Sinon, une étape est fausse.
- **Compter une année entière d'amortissement l'année de l'achat.** Compte les mois de la date d'achat au 31 décembre.
- **Amortir la valeur TTC.** La base est la valeur HT, car l'entreprise récupère la TVA.
- **Laisser les amortissements cumulés dépasser la valeur d'origine.** La dernière année ne prend que ce qui reste.
- **Mélanger les deux sens de « amortissement ».** Pour un emprunt, c'est la part de la dette remboursée. Pour un matériel, c'est la perte de valeur.
- **Arrondir l'annuité trop tôt.** Garde trois décimales dans a. Avec moins, le dernier CRFP s'éloigne de 0.
- **Prendre le prix brut comme base.** Quand la facture a une remise, la base est le net HT après la remise, pas le brut.

### En une phrase

Chaque annuité constante est faite d'un intérêt sur la dette restante et d'un amortissement qui grandit de (1 + i). L'amortissement linéaire retire chaque année la même tranche de la valeur HT.

## Learn (beginner)

### Ce que tu sauras faire

- Calculer une annuité constante à la calculatrice.
- Remplir un tableau d'emprunt, en entier ou seulement les années demandées.
- Calculer la somme des intérêts.
- Calculer l'amortissement linéaire, avec la première et la dernière année en mois.
- Remplir un tableau d'amortissement avec les cumuls et la valeur comptable nette.

### Étape 1 : les mots d'un emprunt

Une entreprise emprunte de l'argent à une banque. Le montant emprunté est **V0**. Le **taux** annuel est **i**, écrit en décimal : 10 % s'écrit 0.1. L'emprunt se rembourse en **n** années.

Chaque année, l'entreprise paie le même montant, l'**annuité constante** **a**. Imagine que tu rends 10 000 D à un ami en deux paiements annuels égaux, avec 10 % de récompense chaque année sur ce que tu dois encore.

<details><summary>Essaie : un emprunt de 50 000 D à 10 % sur 5 ans. Donne V0, i et n.</summary>

V0 = 50 000, i = 0.1 et n = 5. Dans la formule, le taux s'écrit en décimal.

</details>

### Étape 2 : calculer l'annuité

`a = V0 * i / (1 - (1 + i)^(-n))`

Prends V0 = 10 000, i = 0.1 et n = 2. Fais les calculs dans cet ordre :

1. (1 + i)^(-n) = 1.1^-2 = 0.826446. Le signe moins le rend plus petit que 1.
2. La parenthèse : 1 - 0.826446 = 0.173554.
3. Le haut : V0 * i = 10 000 * 0.1 = 1 000.
4. a = 1 000 / 0.173554 = **5 761.905 D**.

L'entreprise paie donc 5 761.905 D chaque année, deux fois. Cela fait 11 523.810 D en tout pour 10 000 D empruntés.

<details><summary>Essaie : combien valent 1.1^-5 et la parenthèse, pour 5 ans à 10 % ?</summary>

1.1^-5 = 0.620921, donc la parenthèse vaut 1 - 0.620921 = 0.379079. Puis a = 50 000 * 0.1 / 0.379079 = 13 189.874 pour un emprunt de 50 000.

</details>

### Étape 3 : découper la première annuité

Chaque annuité a deux parties :

- **Intérêt** = CRDP * i. Le **CRDP** est le capital restant dû en début de période. C'est le prix de l'emprunt.
- **Amortissement** = annuité - intérêt. C'est la partie qui diminue vraiment la dette.
- **CRFP** (capital restant dû en fin de période) = CRDP - amortissement.

Année 1 de notre petit emprunt :

- CRDP = 10 000 (rien n'est encore remboursé).
- Intérêt = 10 000 * 0.1 = **1 000**.
- Amortissement = 5 761.905 - 1 000 = **4 761.905**.
- CRFP = 10 000 - 4 761.905 = **5 238.095**.

<details><summary>Essaie : pourquoi l'intérêt de l'année 1 se calcule-t-il sur 10 000 ?</summary>

Parce qu'au début de l'année 1, on doit encore les 10 000 en entier. Le CRDP de l'année 1 vaut toujours V0.

</details>

### Étape 4 : l'année suivante, et la vérification du zéro

Le CRFP d'une année devient le CRDP de la suivante. Année 2 :

- CRDP = 5 238.095.
- Intérêt = 5 238.095 * 0.1 = **523.810**.
- Amortissement = 5 761.905 - 523.810 = **5 238.095**.
- CRFP = 5 238.095 - 5 238.095 = **0**.

| Année | CRDP | Intérêt | Amortissement | Annuité | CRFP |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 000 | 1 000 | 4 761.905 | 5 761.905 | 5 238.095 |
| 2 | 5 238.095 | 523.810 | 5 238.095 | 5 761.905 | 0 |

Le dernier CRFP vaut 0 : la dette est entièrement remboursée. C'est ta vérification. **Somme des intérêts** = n * a - V0 = 2 * 5 761.905 - 10 000 = **1 523.810**, soit aussi 1 000 + 523.810.

<details><summary>Essaie : pourquoi l'intérêt baisse-t-il de l'année 1 à l'année 2 ?</summary>

La dette est plus petite. L'intérêt vaut toujours le taux fois ce qu'on doit encore au début de l'année.

</details>

### Étape 5 : le raccourci pour une seule année

Les amortissements grandissent de (1 + i) chaque année :

`A(k) = A1 * (1 + i)^(k-1)`, avec `A1 = a - V0 * i`

Vérifie sur notre emprunt : A2 = 4 761.905 * 1.1 = 5 238.095. C'est bien la valeur trouvée. L'examen demande souvent les années 1, 3 et 5 seulement. Avec ce raccourci, tu remplis l'année 3 sans les années 2 et 4.

Une fois A(k) connu, l'intérêt de l'année vaut annuité - A(k). Son CRDP vaut intérêt / i, et son CRFP vaut CRDP - A(k).

<details><summary>Essaie : emprunt de 50 000 D, 10 %, a = 13 189.874. Trouve A3.</summary>

9 909.748. A1 = 13 189.874 - 5 000 = 8 189.874, et A3 = 8 189.874 * 1.1^2 = 8 189.874 * 1.21.

</details>

<visual name="loan-table"></visual>

### Étape 6 : ce qu'est l'amortissement d'un bien

Un matériel perd de la valeur en servant, comme un téléphone qui vieillit. L'**amortissement** d'un bien enregistre cette perte chaque année.

L'amortissement **linéaire** retire le même montant chaque année entière :

- `taux = 100 / durée en années`. Une durée de 5 ans donne 20 %, 4 ans donnent 25 %.
- `annuité d'amortissement = V0 * taux`, où V0 est la **valeur HT**. L'entreprise récupère la TVA, donc la TVA ne fait pas partie du coût.

La **valeur comptable nette** (VCN) est ce que le matériel vaut encore sur le papier : VCN = V0 - amortissements cumulés.

<details><summary>Essaie : un matériel de 72 000 D HT sur 5 ans. Annuité d'amortissement ?</summary>

14 400 D. Le taux vaut 100 / 5 = 20 %, et 72 000 * 20 % = 14 400.

</details>

### Étape 7 : première et dernière année en mois

L'année d'achat ne compte que les **mois de détention**, de la date d'achat au 31 décembre.

`première année = V0 * taux * mois / 12`

La **dernière année** prend ce qui reste, pour que le total fasse exactement V0.

Exemple : un camion de 72 000 D HT acheté le 1/10/2024, sur 5 ans. Du 1er octobre au 31 décembre, il y a 3 mois. Première année = 72 000 * 20 % * 3/12 = **3 600**.

Ensuite, 2025 à 2028 donnent 14 400 chacune. La dernière année, 2029, prend 72 000 - 3 600 - 4 * 14 400 = **10 800**, soit les 9 mois manquants.

<details><summary>Essaie : un matériel acheté le 1er avril. Combien de mois la première année ?</summary>

9 mois : d'avril à décembre. Compte le mois d'achat lui-même.

</details>

### Étape 8 : le tableau d'amortissement

Remplis une ligne par année, de gauche à droite :

1. **Amortissement** de l'année (en mois pour la première et la dernière).
2. **Cumul** = cumul précédent + amortissement de l'année.
3. **VCN** = V0 - cumul.

La dernière VCN vaut 0. C'est ta vérification, comme le dernier CRFP d'un emprunt.

<details><summary>Essaie : V0 = 72 000, le cumul après 2025 vaut 18 000. VCN fin 2025 ?</summary>

54 000. 72 000 - 18 000.

</details>

### Méthode pour l'examen : « calculer l'annuité constante »

1. Écris V0, i (en décimal) et n.
2. Calcule (1 + i)^(-n), puis 1 moins ce nombre.
3. Divise V0 * i par cette parenthèse. Garde 3 décimales.

### Méthode pour l'examen : « compléter le tableau de remboursement »

1. Année 1 : CRDP = V0. Intérêt = CRDP * i. Amortissement = a - intérêt. CRFP = CRDP - amortissement.
2. Chaque année suivante commence avec CRDP = le CRFP précédent.
3. Pour une seule année k : A(k) = A1 * (1 + i)^(k-1), intérêt = a - A(k), CRDP = intérêt / i, CRFP = CRDP - A(k).
4. Vérifie que le dernier CRFP vaut 0.

### Méthode pour l'examen : « somme des intérêts »

1. Somme des intérêts = n * a - V0.
2. Si tu as le tableau complet, additionne la colonne des intérêts pour vérifier.

### Méthode pour l'examen : « tableau d'amortissement »

1. Base = valeur HT. Si tu as une facture, prends son net HT, pas le net à payer.
2. Taux = 100 / durée.
3. Première année = V0 * taux * mois / 12. Années pleines = V0 * taux.
4. Dernière année = V0 - tout ce qui précède.
5. Cumul, puis VCN = V0 - cumul. La dernière VCN vaut 0.

### Méthode pour l'examen : « amortir un bien à partir de sa facture »

1. Pars du net à payer. Enlève le timbre de 1 D.
2. Divise par 1.19. Le résultat est le net HT : c'est V0.
3. Ne divise pas par la remise : la base est le prix vraiment payé, hors TVA.
4. Puis suis la méthode « tableau d'amortissement ».

### Exercice type examen, résolu lentement

**Exercice.**

1. Le 2/1/2025, une société emprunte 60 000 D à 12 %, remboursables par 3 annuités constantes. Calcule l'annuité, complète le tableau et calcule la somme des intérêts.
2. Le 1/4/2025, elle achète une machine de 30 000 D HT, amortie en linéaire sur 4 ans. Calcule l'amortissement au 31/12/2025 et au 31/12/2029, puis complète le tableau.

**Solution.**

1. **Annuité.** 1.12^-3 = 0.711780, donc la parenthèse vaut 1 - 0.711780 = 0.288220. Le haut vaut 60 000 * 0.12 = 7 200. a = 7 200 / 0.288220 = **24 980.939 D**.

   **Année 1.** CRDP = 60 000. Intérêt = 60 000 * 0.12 = 7 200. Amortissement = 24 980.939 - 7 200 = 17 780.939. CRFP = 60 000 - 17 780.939 = 42 219.061.

   **Année 2.** CRDP = 42 219.061. Intérêt = 42 219.061 * 0.12 = 5 066.287. Amortissement = 24 980.939 - 5 066.287 = 19 914.651. CRFP = 22 304.410.

   **Année 3.** CRDP = 22 304.410. Intérêt = 2 676.529. Amortissement = 22 304.410. CRFP = **0**, donc le tableau est juste.

   | Année | CRDP | Intérêt | Amortissement | Annuité | CRFP |
   | --- | --- | --- | --- | --- | --- |
   | 1 | 60 000 | 7 200 | 17 780.939 | 24 980.939 | 42 219.061 |
   | 2 | 42 219.061 | 5 066.287 | 19 914.651 | 24 980.939 | 22 304.410 |
   | 3 | 22 304.410 | 2 676.529 | 22 304.410 | 24 980.939 | 0 |

   **Somme des intérêts** = 3 * 24 980.939 - 60 000 = **14 942.817 D**. La colonne donne 14 942.816, un millime de moins à cause des arrondis.

2. **Amortissement.** Taux = 100 / 4 = 25 %. Une année pleine donne 30 000 * 25 % = 7 500.

   - Au 31/12/2025 : depuis le 1er avril, 9 mois, donc 30 000 * 25 % * 9/12 = **5 625**.
   - 2026, 2027 et 2028 : **7 500** chacune.
   - Au 31/12/2029 : les 3 derniers mois, 30 000 - 5 625 - 3 * 7 500 = **1 875**.

   | Année | Amortissement | Cumul | VCN |
   | --- | --- | --- | --- |
   | 2025 | 5 625 | 5 625 | 24 375 |
   | 2026 | 7 500 | 13 125 | 16 875 |
   | 2027 | 7 500 | 20 625 | 9 375 |
   | 2028 | 7 500 | 28 125 | 1 875 |
   | 2029 | 1 875 | 30 000 | 0 |

**Réponse :** a = 24 980.939 D avec 14 942.817 D d'intérêts en tout. Amortissement de 5 625 D en 2025 et de 1 875 D en 2029, avec une VCN de 0 à la fin.

### À retenir

- a = V0 * i / (1 - (1 + i)^(-n)).
- Intérêt = CRDP * i. Amortissement = a - intérêt. CRFP = CRDP - amortissement. Dernier CRFP = 0.
- A(k) = A1 * (1 + i)^(k-1). Somme des intérêts = n * a - V0.
- Linéaire : taux = 100 / durée, sur la valeur HT. Première année en mois, la dernière prend le reste.
- VCN = V0 - amortissements cumulés. Dernière VCN = 0.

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

Q: Comment trouver le CRDP de l'année k sans écrire tout le tableau ?
A: A(k) = A1 * (1 + i)^(k-1), intérêt = a - A(k), puis CRDP = intérêt / i.

Q: L'examen donne le net à payer d'un bien. Quelle est la base d'amortissement ?
A: Le net à payer moins le timbre de 1 D, divisé par 1.19 : le net HT.

Q: Bien acheté le 1er juillet, amorti en linéaire sur 4 ans. Combien de mois comptent la première et la dernière année ?
A: 6 mois la première année (juillet à décembre) et 6 la dernière.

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

2. Le 2/1/2025, une société emprunte 80 000 D à 9 %, remboursable par 5 annuités constantes. Complète les années 1, 3 et 5 du tableau.
   <details><summary>Solution</summary>

   a = 7 200 / (1 - 1.09^-5) = 20 567.397. Année 1 : intérêt 7 200, A1 = 13 367.397, CRFP 66 632.603. Année 3 : A3 = A1 * 1.09^2 = 15 881.804, intérêt 4 685.593, CRDP 52 062.141, CRFP 36 180.337. Année 5 : A5 = 18 869.171, intérêt 1 698.225, CRDP 18 869.171, CRFP 0.

   </details>

3. Une machine a un net à payer de 57 121 D (timbre 1 D, TVA 19 %). Elle est achetée le 1/7/2025 et amortie sur 4 ans. Donne l'amortissement de 2025 et de 2029.
   <details><summary>Solution</summary>

   Base = (57 121 - 1) / 1.19 = 48 000. Taux 25 %, donc une année pleine vaut 12 000. 2025 : 48 000 * 25 % * 6/12 = 6 000. 2029 : 48 000 - 6 000 - 3 * 12 000 = 6 000.

   </details>
