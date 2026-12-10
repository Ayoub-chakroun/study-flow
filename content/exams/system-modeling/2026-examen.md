---
id: sm-2026-exam
subject: system-modeling
type: past-exam
kind: exam
year: 2026
session: January
duration_min: 90
lang: fr
source: ISIMM L2 Info, exam of 9 January 2026, N. Haj Messaoud (read from a scan, solutions written for this app)
---

## Terms

fonction de répartition empirique :: empirical distribution function
valeur critique :: critical value
hypothèse nulle :: null hypothesis
générateur pseudo-aléatoire :: pseudo-random generator
graine :: seed
période :: period
inversion :: inversion (inverse transform)
sans biais :: unbiased
vérification :: verification
validation :: validation
file d'attente :: queue
population source :: source population
tomber en panne :: to break down
technicien :: technician
temps inter-pannes :: time between failures
temps de réparation :: repair time
liste des événements futurs :: future event list

### Exercice 1 : QCM, tests statistiques et générateurs
topics: [random-numbers-monte-carlo]

1. Le test de Kolmogorov-Smirnov compare quoi ?
2. De quoi dépendent les valeurs critiques du test KS ?
3. Le test du khi-deux compare quoi, et pour quel type de loi ?
4. Quand rejette-t-on l'hypothèse nulle du test du khi-deux ?
5. Pourquoi un générateur pseudo-aléatoire est-il reproductible ?
6. De quoi dépend la période d'un GCL ?
7. Quelles sont les qualités d'un bon générateur ?
8. Que dire de la méthode par inversion ?

<details><summary>Solution</summary>

1. KS compares the **empirical** distribution function with the **theoretical** one and takes the largest gap.
2. The critical values depend on the **significance level alpha** and on the **sample size n**.
3. Chi-square compares **observed frequencies** with the frequencies expected under the hypothesis, mainly for **discrete** (or grouped) laws.
4. We reject the null hypothesis when the chi-square statistic is **larger than the critical value** for the degrees of freedom.
5. The generator is **deterministic**: with the same **seed** it gives the same sequence.
6. The period depends on **a, c, m and the seed**.
7. **Independence, uniformity and a long period.**
8. Inversion gives an **exact generation, without bias**.

</details>

### Exercice 2 : QCM, SimPy et validation
topics: [discrete-event-simulation, modeling-basics]

1. Quel est l'objet central de SimPy ?
2. Comment créer un processus ?
3. Quelle est la discipline d'une `Resource` standard ?
4. Dans une `PriorityResource`, quelle priorité passe en premier ?
5. Que signifie vérifier un modèle ?
6. Que signifie valider un modèle ?
7. Pour quelle étape le test KS sert-il surtout ?
8. À quoi sert `PriorityResource` ?

<details><summary>Solution</summary>

1. The **Environment** object.
2. With `env.process(ma_fonction(env))`.
3. **FIFO** with a limited capacity.
4. The **smaller number** is served first (higher priority).
5. Verification: the model correctly implements the **designer's specifications**.
6. Validation: the model **reproduces the behaviour of the real system**.
7. Mostly for **validation**, by comparing simulated and real distributions.
8. It models **systems with classes of customers** (some customers are more important).

</details>

### Exercice 3 : Choix du modèle de file d'attente
topics: [discrete-event-simulation]

1. Une clinique vétérinaire reçoit des animaux selon un processus de Poisson (population source infinie). Un seul vétérinaire, consultation de durée exponentielle, salle d'attente illimitée. Quel modèle choisir et quelle est la caractéristique clé ?
2. Une usine a 12 pompes critiques. Une pompe qui fonctionne peut tomber en panne selon un processus exponentiel. Un seul technicien répare avec un temps exponentiel. Une pompe déjà en panne ne peut plus tomber en panne. Quel modèle et quel élément déterminant ?

<details><summary>Solution</summary>

1. **Single-server queue with infinite population** (M/M/1). The key feature is that the **source population is considered infinite**, so arrivals do not depend on how many animals are already in the clinic.
2. **Single-server queue with finite population**. The determining element is that **the arrival rate depends on the number of pumps already broken**: a broken pump cannot break again, so when many are down there are fewer working pumps that can fail.

</details>

### Exercice 4 : Simulation manuelle d'un système de maintenance (4 machines)
topics: [discrete-event-simulation]

Une usine a 4 machines identiques. Une machine qui fonctionne peut tomber en panne. Un seul technicien répare dans l'ordre des pannes. Une machine en panne ou en réparation ne peut pas retomber en panne. L'état est LQ(t) (machines en attente de réparation) et LS(t) (machines en panne ou en réparation, 0 à 4). Les événements sont A(t) (panne) et D(t) (fin de réparation). On simule 480 minutes avec les données :

| Temps inter-pannes | 0 | 15 | 10 | 20 | 12 | 18 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Temps de réparation | 30 | 45 | 25 | 40 | 35 | 50 | 28 |

Pour chaque événement, donner t, l'événement, la machine, LQ, LS et la liste des événements futurs. Calculer cumulativement NB (réparations de 30 minutes au plus), TM (temps moyen d'indisponibilité par panne) et NR (machines réparées).

<details><summary>Solution</summary>

**Reading the data.** The inter-failure times give the failure instants 0, 15, 25, 45, 57, 75, 83 (cumulated). The repair times are used in the order the repairs start (first repair 30, second 45, and so on). A failure can only happen if at least one machine is working. If all four are down at the planned time, the failure waits for the next departure. This is our reading of the statement.

**Repairs** (one technician, first come first served):

- M1 fails at 0 and is repaired from 0 to 30 (30 min).
- M2 fails at 15, waits, is repaired from 30 to 75 (45 min).
- M3 fails at 25, is repaired from 75 to 100 (25 min).
- M4 fails at 45, is repaired from 100 to 140 (40 min).
- M1 fails again at 57, is repaired from 140 to 175 (35 min).
- M2 (back at 75) fails again at 75, is repaired from 175 to 225 (50 min).
- The failure planned at 83 finds all machines down. It happens at 100, when M3 comes back, and M3 is repaired from 225 to 253 (28 min).

**Table** (LQ and LS after the event, NB and NR cumulative, TM = total repair time / departures so far):

| t | Event | Machine | LQ | LS | NB | TM | NR |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | A | M1 | 0 | 1 | 0 | | 0 |
| 15 | A | M2 | 1 | 2 | 0 | | 0 |
| 25 | A | M3 | 2 | 3 | 0 | | 0 |
| 30 | D | M1 | 1 | 2 | 1 | 30.0 | 1 |
| 45 | A | M4 | 2 | 3 | 1 | 30.0 | 1 |
| 57 | A | M1 | 3 | 4 | 1 | 30.0 | 1 |
| 75 | D | M2 | 2 | 3 | 1 | 37.5 | 2 |
| 75 | A | M2 | 3 | 4 | 1 | 37.5 | 2 |
| 100 | D | M3 | 2 | 3 | 2 | 33.3 | 3 |
| 100 | A | M3 | 3 | 4 | 2 | 33.3 | 3 |
| 140 | D | M4 | 2 | 3 | 2 | 35.0 | 4 |
| 175 | D | M1 | 1 | 2 | 2 | 35.0 | 5 |
| 225 | D | M2 | 0 | 1 | 2 | 37.5 | 6 |
| 253 | D | M3 | 0 | 0 | 3 | 36.1 | 7 |
| 480 | E | | 0 | 0 | 3 | 36.1 | 7 |

**Future event list** after each row: it contains the next failure (while the 7 failures are not all used) and the end of the current repair. For example after t = 0 it is {D(M1) at 30, A at 15}, and after t = 175 it is {D(M2) at 225}, then {D(M3) at 253}, and finally only {E at 480}.

**Final results.** NB = 3 (repairs of 30, 25 and 28 minutes). NR = 7 repairs finished before 480. TM = (30 + 45 + 25 + 40 + 35 + 50 + 28)/7 = 253/7 = 36.1 minutes of unavailability per failure.

</details>
