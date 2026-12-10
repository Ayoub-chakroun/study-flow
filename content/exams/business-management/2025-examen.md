---
id: bm-2025-exam
subject: business-management
type: past-exam
kind: exam
year: 2025
session: January
duration_min: 60
lang: fr
source: ISIMM L2 Info, exam of January 2025, B. Taoufik (read from a scan, solutions written for this app)
---

## Terms

gestionnaire :: manager
concepts fondamentaux :: fundamental concepts
réductions sur le prix :: price reductions
bon de commande :: purchase order
fournisseur / client :: supplier / client
emprunt :: loan
annuité constante :: constant annuity
CRDP / CRFP :: capital remaining due at the beginning / at the end of the period
amortissement :: amortisation (loan) or depreciation (asset), depending on context
VCN (valeur comptable nette) :: net book value
remise :: discount (commercial)
droit de timbre :: stamp duty
net à payer :: net to pay
salaire brut / net :: gross / net salary
charge patronale :: employer charges
ATMP :: work accidents and occupational diseases rate

### Exercice 1 : Questions de cours
topics: [management-basics, purchasing]

1. Quelles sont les tâches du gestionnaire ?
2. Quels sont les concepts fondamentaux de la gestion ?
3. Quels sont les différents types de réductions sur le prix ?
4. Compléter le paragraphe avec les mots suivants : facture ; fournisseur ; commande ; quantité ; client ; qualité ; besoins. « Le bon de ........ est un document établi par le ........ et adressé au ........ pour exprimer ses ........ en ........ et en ........ »

<details><summary>Solution</summary>

**1.** The tasks of the manager are three roles: a role linked to the **staff** (encourage initiative and responsibility, motivate), a role linked to **information** (communicate it to the staff and inform the partners) and a role linked to **decision** (decide the action to solve problems and share the financial and physical resources).

**2.** The four fundamental concepts are **planning**, **organisation**, **direction** and **control**.

**3.** There are two types: **commercial reductions** (remise, rabais, ristourne) and **financial reductions** (escompte, for payment settlement).

**4.** "Le bon de **commande** est un document établi par le **client** et adressé au **fournisseur** pour exprimer ses **besoins** en **quantité** et en **qualité**." The word "facture" is not used.

</details>

### Exercice 2 : Emprunt à annuité constante
topics: [loans-depreciation]

Le 2/1/2024, la société « Alpha » a contracté un emprunt de 50 000 D, remboursable par 5 annuités constantes au taux de 10 % l'an.

1. Calculer le montant de l'annuité constante a.
2. Compléter le tableau de remboursement pour les années 1, 3 et 5.
3. Calculer la somme des intérêts.

<details><summary>Solution</summary>

**1.** a = V0 * i / (1 - (1 + i)^-n) = 50 000 * 0.1 / (1 - 1.1^-5) = **13 189.874 D**.

**2.** The table uses interest = CRDP * 10 %, amortisation = a - interest and CRFP = CRDP - amortisation. The given CRFP of year 1 is 41 810.125, which matches.

| Year | CRDP | Interest | Amortisation | Annuity | CRFP |
| --- | --- | --- | --- | --- | --- |
| 1 | 50 000 | 5 000 | 8 189.874 | 13 189.874 | 41 810.126 |
| 3 | 32 801.265 | 3 280.126 | 9 909.748 | 13 189.874 | 22 891.517 |
| 5 | 11 990.795 | 1 199.079 | 11 990.795 | 13 189.874 | 0 |

Quick check for year 3: A3 = A1 * 1.1^2 = 8 189.874 * 1.21 = 9 909.748.

**3.** Sum of interest = 5 * 13 189.874 - 50 000 = **15 949.37 D** (5 000 + 4 181.01 + 3 280.13 + 2 289.15 + 1 199.08).

</details>

### Exercice 3 : Facture d'achat et amortissement d'un camion
topics: [purchasing, loans-depreciation]

Le 1/10/2024, la société « Com-Plus » a acquis un camion d'une valeur (V0) net à payer TTC de 85 681 D, TVA 19 %, remise 10 %, droit de timbre 1 000 D, amortissable selon le mode linéaire sur 5 ans.

1. Compléter la facture d'achat.
2. Calculer l'amortissement au 31/12/2024 et au 31/12/2029.
3. Compléter le tableau d'amortissement du camion.

<details><summary>Solution</summary>

**1. Invoice (working backwards from the net to pay).**

- TTC = 85 681 - 1 = 85 680.
- Net commercial HT = 85 680 / 1.19 = **72 000**.
- Gross price = 72 000 / 0.9 = **80 000**, so the remise 10 % is **8 000**.
- VAT 19 % = 72 000 * 0.19 = **13 680**.

| Item | Amount |
| --- | --- |
| Camion | 80 000 |
| Remise 10 % | 8 000 |
| Net commercial (HT) | 72 000 |
| TVA 19 % | 13 680 |
| Droit de timbre | 1 |
| Net à payer | 85 681 |

**2.** The base is the HT value 72 000, the rate is 20 %.

- At 31/12/2024 (3 months): 72 000 * 20 % * 3/12 = **3 600**.
- At 31/12/2029 (last 9 months): 72 000 - 3 600 - 4 * 14 400 = **10 800**.

**3.**

| Year | Original value | Depreciation | Cumulated | VCN |
| --- | --- | --- | --- | --- |
| 2024 | 72 000 | 3 600 | 3 600 | 68 400 |
| 2025 | 72 000 | 14 400 | 18 000 | 54 000 |
| 2026 | 72 000 | 14 400 | 32 400 | 39 600 |
| 2027 | 72 000 | 14 400 | 46 800 | 25 200 |
| 2028 | 72 000 | 14 400 | 61 200 | 10 800 |
| 2029 | 72 000 | 10 800 | 72 000 | 0 |

The depreciation never exceeds the original value, so the last year completes it.

</details>

### Exercice 4 : Salaire d'un développeur
topics: [payroll]

Le 1/9/2024, Mr Fares, gérant de la société « Développe », a recruté Mr Rayen comme développeur. Mr Rayen est marié avec 5 enfants à charge. Le 1er enfant est étudiant, infirme, âgé de 18 ans, sans bourse. Salaire brut : 1 750 D.

1. Calculer le salaire net de Mr Rayen.
2. Calculer la charge patronale relative au mois d'août 2024 (taux ATMP 0,5 %).

<details><summary>Solution</summary>

**1. Net salary** (rates as in the course: CNSS 9.68 %, CSS 0.5 %).

- CNSS = 1 750 * 9.68 % = 169.40. Taxable salary = **1 580.60**.
- Annual = 1 580.60 * 12 = 18 967.20. Professional expenses = 10 % = 1 896.72 (under 2 000). Left: 17 070.48.
- Deductions: head of family 300. First child, student and infirm: the course notes give 3 000 D. Children 2, 3 and 4: 100 each = 300. The fifth child gives nothing (only the first four count). Total = **3 600**.
- Net taxable income = 17 070.48 - 3 600 = 13 470.48, rounded to **13 471**.
- IRPP = 5 000 * 15 % + 3 471 * 25 % = 750 + 867.75 = **1 617.75** a year, so **134.81** a month.
- CSS = 13 471 * 0.5 % / 12 = **5.61** a month.
- **Net salary = 1 580.60 - 134.81 - 5.61 = 1 440.18 D.**

The 3 000 D deduction for a child who is both a student and infirm is our reading of a note on the course sheet. Check it with your teacher.

**2. Employer charges.** Mr Rayen was recruited on **1 September 2024**. So he did not work in **August 2024**, and no employer charge is due for him for that month: it is **0 D**. If the exercise really means a normal month, the employer charge is the gross salary times the employer rates (CNSS employer share plus ATMP 0.5 %). The employer CNSS rate is not clear in the notes, so use the rate from your course.

</details>
