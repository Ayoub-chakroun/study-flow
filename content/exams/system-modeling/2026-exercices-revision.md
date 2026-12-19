---
id: sm-2026-exercices-revision
subject: system-modeling
type: past-exam
kind: td
year: 2026
session: Exercices de révision (décembre)
duration_min: 120
lang: fr
source: ISIMM L2 Info, "Exercices SM&S, chapitres 1 à 4" posted on 18 December 2026 (statements copied from the posted file; solutions written for this app and checked by a script). The posted file jumps from exercise 2 to exercise 10, and question 23 of the QCM is missing, so they are not here.
---

## Terms

frontière du système :: system boundary
entité :: entity (what crosses the system)
ressource :: resource (what gives the service)
attribut :: attribute (a property of one entity)
paramètre :: parameter (fixed before the experiment)
variable d'état :: state variable
échéancier :: event list
journal :: event log
séjour :: time in the system (wait + service)
occupation :: utilisation
débit :: throughput
réplication :: replication
écart-type corrigé :: sample standard deviation (divided by n − 1)
erreur standard :: standard error

### Exercice 1 : Centre d'impression
topics: [sim-study-basics, sed-fifo-queue]

Deux imprimantes identiques, documents soumis par les étudiants, file FIFO commune. La durée dépend du nombre de pages. Le responsable envisage une troisième imprimante.

1. Identifier le système et ses frontières.
2. Formuler une question précise de simulation.
3. Identifier entités, ressources, attributs, paramètres et variables d'état.
4. Donner deux événements et une activité.
5. Proposer trois hypothèses simplificatrices.
6. Classer le modèle : statique/dynamique, déterministe/stochastique, continu/discret. Justifier selon les hypothèses.
7. Proposer quatre indicateurs de performance.
8. Distinguer vérification du programme et validation du modèle.

<details><summary>Solution</summary>

**1. System and boundary.** The system is the printing centre: the common FIFO queue and the two printers, with the documents inside. A document **enters** when a student submits it and **leaves** when its printing ends. Outside the boundary: the students' computers, the network that carries the file, and the student who later picks up the pages.

**2. A precise question.** A usable question names the period, the number and the decision. For example: "Between 10:00 and 12:00, with the current flow of documents, what is the mean wait of a document with 2 printers? Does a third printer bring it under 2 min?" A vague question ("study the printers") gives nothing to compute.

**3. The role grid** (ask each question of the course in turn):

| Role | Printing centre | Why |
| --- | --- | --- |
| Entity | the document (print job) | it crosses the system: arrives, waits, is printed, leaves |
| Resource | the printer | it gives the service; a busy printer cannot take another document |
| Attributes | submission date, number of pages (hence duration), student | properties of each document |
| Parameters | number of printers (2 or 3), printing speed (pages per minute), FIFO rule | chosen before the experiment; changed to compare configurations |
| State variables | documents waiting Q(t), printers busy B(t) | they change during the run |

**4. Events and activity.** Events: the submission (arrival) of a document; the end of printing of a document. They happen at one instant and change the state. Activity: the printing of a document by a printer. It lasts, starts with "start of printing" and ends with "end of printing".

**5. Three simplifying hypotheses.**

- Identical printers with a constant speed: duration = pages / speed.
- No breakdown, paper jam or empty tray.
- No cancellation: every submitted document is printed (no abandonment), and the queue has no size limit.

**6. Classification.** **Dynamic**: the queue and the printers' state evolve over time. **Stochastic**: submission dates and page counts are random in reality (if you replay one recorded day with fixed data, the same model becomes deterministic). **Discrete events**: the number of documents waiting changes only at submissions and ends of printing. The three questions are independent.

**7. Four indicators.** Mean wait of a document (min per document); mean time in the system, submission to end of printing (min per document); utilisation of the printers (busy time / (printers × window)); throughput (documents or pages printed per hour). The mean queue length and the share of documents waiting more than 5 min also work.

**8. Verification versus validation.**

- **Verification**: "did I build the model right?" The program applies the model's rules correctly. Example: compare the program with a hand trace of three documents; check that submitted = printed + printing + waiting at every instant, and that a printer never prints two documents at once.
- **Validation**: "did I build the right model?" The model represents the real centre well enough for the question. Example: compare the simulated waits with waits measured on a real day **not used** to set the printing speed.

</details>

### Exercice 2 : Atelier de réparation
topics: [sed-fifo-queue]

Un technicien, FIFO, libre initialement. Aucun abandon. En cas de simultanéité : fin avant arrivée. Toutes les dates d'arrivée sont connues au départ.

| Ordinateur | Arrivée | Service |
| --- | --- | --- |
| A | 0 | 4 |
| B | 2 | 3 |
| C | 4 | 5 |
| D | 6 | 2 |
| E | 11 | 4 |
| F | 15 | 3 |

1. Construire le journal : date, événement, ordinateur en service, file.
2. Donner l'échéancier juste après t = 4.
3. Calculer début, départ, attente et séjour de chaque ordinateur.
4. Tracer Q(t), la longueur de la file.
5. Calculer attente, séjour, occupation, file moyenne et débit sur la simulation entière.
6. Refaire avec deux techniciens et une file commune ; priorité au plus petit numéro si plusieurs libres.
7. Comparer les configurations et discuter la portée du résultat.

<details><summary>Solution</summary>

**1. Journal** (one technician). Rule: start = max(arrival, previous departure); at t = 4 the end of A is handled before the arrival of C.

| Date | Event(s) | In service | Queue |
| --- | --- | --- | --- |
| 0 | ARR A, the technician is free, A starts | A | empty |
| 2 | ARR B, technician busy | A | B |
| 4 | FIN A, B starts; then ARR C | B | C |
| 6 | ARR D | B | C, D |
| 7 | FIN B, C starts | C | D |
| 11 | ARR E | C | D, E |
| 12 | FIN C, D starts | D | E |
| 14 | FIN D, E starts | E | empty |
| 15 | ARR F | E | F |
| 18 | FIN E, F starts | F | empty |
| 21 | FIN F | none | empty |

**2. Event list just after t = 4.** All arrivals were written at initialisation; an end is written only when its service starts. At t = 4, FIN(A, 4) and ARR(C, 4) have been handled, and B's start scheduled FIN(B, 7). The event list holds: **ARR(D, 6) · FIN(B, 7) · ARR(E, 11) · ARR(F, 15)**. C is in the queue, not in the event list: its end is unknown until it starts.

**3. Per computer.** Wait = start − arrival; time in the system (séjour) = departure − arrival = wait + service.

| Computer | Arrival | Service | Start | Departure | Wait | Séjour |
| --- | --- | --- | --- | --- | --- | --- |
| A | 0 | 4 | 0 | 4 | 0 | 4 |
| B | 2 | 3 | 4 | 7 | 2 | 5 |
| C | 4 | 5 | 7 | 12 | 3 | 8 |
| D | 6 | 2 | 12 | 14 | 6 | 8 |
| E | 11 | 4 | 14 | 18 | 3 | 7 |
| F | 15 | 3 | 18 | 21 | 3 | 6 |

**4. Q(t).** Q changes only at events. At t = 4, B leaves the queue to start and C joins it, so Q stays at 1.

| Interval | [0; 2[ | [2; 4[ | [4; 6[ | [6; 7[ | [7; 11[ | [11; 12[ | [12; 14[ | [14; 15[ | [15; 18[ | [18; 21] |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q(t) | 0 | 1 | 1 | 2 | 1 | 2 | 1 | 0 | 1 | 0 |

Area under Q(t) = 2 + 2 + 2 + 4 + 2 + 2 + 0 + 3 + 0 = **17** computer-units. Check: it equals the sum of the waits (0 + 2 + 3 + 6 + 3 + 3 = 17).

**5. Measures on the whole run, window [0; 21].**

| Indicator | Family | Calculation | Result |
| --- | --- | --- | --- |
| Mean wait | per computer | 17 / 6 | ≈ 2.83 |
| Mean séjour | per computer | (4 + 5 + 8 + 8 + 7 + 6) / 6 = 38 / 6 | ≈ 6.33 |
| Utilisation | over time | busy time / window = 21 / 21 | 100% |
| Mean queue | over time | area under Q / window = 17 / 21 | ≈ 0.81 |
| Throughput | over time | departures / window = 6 / 21 | ≈ 0.286 per time unit |

Check: mean séjour = mean wait + mean service = 17/6 + 21/6 = 38/6.

**6. Two technicians, common FIFO queue, lowest free number first.**

| Computer | Technician | Start | Departure | Wait | Séjour |
| --- | --- | --- | --- | --- | --- |
| A | 1 | 0 | 4 | 0 | 4 |
| B | 2 | 2 | 5 | 0 | 3 |
| C | 1 | 4 | 9 | 0 | 5 |
| D | 2 | 6 | 8 | 0 | 2 |
| E | 1 | 11 | 15 | 0 | 4 |
| F | 1 | 15 | 18 | 0 | 3 |

At t = 4, technician 1 ends A first, then C arrives and takes it. At t = 6, technician 2 has been free since 5. At t = 15, the end of E is handled first, so both technicians are free and F goes to technician 1 (lowest number).

Whole run [0; 18]: mean wait 0, mean séjour 21 / 6 = 3.5, Q(t) = 0 throughout so mean queue 0, throughput 6 / 18 ≈ 0.333. Utilisation = total work / (technicians × window) = 21 / (2 × 18) ≈ **58.3%** (technician 1: 16 / 18 ≈ 88.9%; technician 2: 5 / 18 ≈ 27.8%).

**7. Comparison and scope.**

| Criterion | One technician | Two technicians |
| --- | --- | --- |
| Mean wait | 2.83 | 0 |
| Mean séjour | 6.33 | 3.5 |
| Utilisation | 100% on [0; 21] | 58.3% on [0; 18], 50% on [0; 21] |
| Throughput on [0; 21] | 6 / 21 | 6 / 21 |

The second technician removes all waiting and almost halves the séjour. Utilisation drops because the capacity doubles, not because anyone works less well. On the same window [0; 21] both throughputs are 6 / 21: all six computers leave before 21 in both cases. A utilisation only has meaning with its window.

**Scope.** This is one deterministic trace of six computers. The conclusion holds for this trace only. To decide for the workshop, draw arrivals and repairs at random, run many replications with the same seeds for both configurations (chapters 3 and 4), and weigh the gain against the cost of a second technician.

</details>

### Exercice 10 : QCM avancé (1 à 6)
topics: [sed-fifo-queue]

Une seule réponse correcte. Justifier par un calcul ou un raisonnement. Conventions : A(a,s) désigne un client arrivant à a et nécessitant un service de durée s. Sauf indication contraire : FIFO, un agent initialement libre ; les clients admis sont servis jusqu'au bout. Toutes les arrivées sont inscrites dans l'échéancier dès l'initialisation. Une fin de service est inscrite dans l'échéancier uniquement au début du service correspondant. En cas de simultanéité, les fins de service sont traitées avant les arrivées.

1. Un agent FIFO reçoit A(0,5), B(2,4), C(5,1). Après tous les événements à t=5, quel est l'échéancier restant ? A. FIN(B,9) ; B. FIN(B,9), FIN(C,10) ; C. FIN(C,6), FIN(B,9) ; D. ARR(C,5), FIN(B,9)
2. A(1,6), B(2,3), C(4,2), D(7,1), FIFO, un agent. Combien de clients attendent juste après t=7 ? A. 1 ; B. 3 ; C. 0 ; D. 2
3. Un agent : A(0,4), B(1,2), C(3,3). Sur [0;5], quelle est la longueur moyenne de la file ? A. 1,4 ; B. 0,8 ; C. 1 ; D. 1,6
4. Même trace A(0,4), B(1,2), C(3,3). Sur [0;5], quel couple (occupation, débit de sortie/min) est correct ? A. 100 % ; 0,6 ; B. 80 % ; 0,2 ; C. 180 % ; 0,2 ; D. 100 % ; 0,2
5. Deux agents FIFO : A(0,8), B(1,3), C(2,5), D(4,2). Quels sont les débuts de C et D ? A. 4 et 4 ; B. 4 et 8 ; C. 8 et 9 ; D. 4 et 9
6. H=10, admission t<H. Écarts [2,3,5,1], services [9,2,4,1]. Quel couple (admis, terminés à H) ? A. 3 ; 0 ; B. 2 ; 1 ; C. 2 ; 0 ; D. 3 ; 1

<details><summary>Solution</summary>

1. **A, FIN(B,9).** A is served 0 → 5. At t = 5, FIN(A) is handled first: B starts and FIN(B, 9) is scheduled. Then ARR(C, 5): the agent is busy, so C joins the queue. C's end is not scheduled yet (its service has not started) and its arrival is already handled.
2. **D, 2.** A is served 1 → 7. At t = 7, FIN(A) first: B starts. Then D arrives. Waiting: C (since 4) and D.
3. **C, 1.** A 0 → 4, B 4 → 6, C 6 → 9. Queue: B alone on [1; 3[ (area 2), B and C on [3; 4[ (area 2), C alone on [4; 5[ (area 1). Area 5, divided by 5.
4. **D, 100% ; 0.2.** The agent works the whole window [0; 5] (A then B), so 5 / 5 = 100%. Only A leaves before 5: 1 / 5 = 0.2 per min. 180% is impossible for one agent; 0.6 counts clients who have not left.
5. **B, 4 and 8.** A takes agent 1 (0 → 8), B agent 2 (1 → 4). C waits from 2 and starts at 4 on agent 2 (4 → 9). D arrives at 4, after C's start, so it waits for the next free agent: agent 1 at 8.
6. **C, 2 ; 0.** Arrivals 2, 5, 10, 11. 10 is not < 10, so 2 clients are admitted. Services 9 and 2: client 1 runs 2 → 11, client 2 runs 11 → 13. Nobody has finished at H = 10.

</details>

### Exercice 10 : QCM avancé (7 à 12)
topics: [sed-fifo-queue, randomness-seeds]

7. H=10. Services prévus sur [2;6], [6;13], [13;15] pour un agent. Quelle occupation dans la fenêtre ? A. 130 % ; B. 60 % ; C. 100 % ; D. 80 %
8. H=8, A(1,5), B(3,5), C(7,2). Quel couple (attente moyenne des admis, débit à H) ? A. 3/2 ; 1/8 ; B. 7/3 ; 3/8 ; C. 4/3 ; 2/8 ; D. 7/3 ; 1/8
9. Le moteur utilise d=max(a,libre), f=d+s, puis libre=d. Avec A(0,4), B(1,3), quelle anomalie apparaît ? A. Chevauchement des services malgré des attentes non négatives ; B. Attente négative de B ; C. Départ de B avant son arrivée ; D. Aucune anomalie sur cette trace
10. Une trace contient deux services de 2 et 6 min. On remplace chacun par 4 min, en gardant les arrivées 0 et 3. Que devient l'attente moyenne ? A. Elle passe de 0 à 0,5 ; B. Elle reste nulle ; C. Elle passe de 0,5 à 0 ; D. Elle passe de 1,5 à 0,5
11. Les écarts sont en secondes, de moyenne 240. Quel appel tire directement un écart en minutes ? A. rng.expovariate(1/240) ; B. rng.expovariate(1/4) ; C. rng.expovariate(4) ; D. rng.expovariate(60/4)
12. Une loi uniforme [2;8] est remplacée par [4;6]. Quelle affirmation est justifiée avant simulation ? A. Même attente moyenne et occupation identique ; B. Même moyenne de service, dispersion réduite ; C. Même variance de service, moyenne réduite ; D. Même nombre de clients et mêmes attentes

<details><summary>Solution</summary>

7. **D, 80%.** Only the busy time inside [0; 10] counts: from 2 to 10, 8 min. 8 / 10 = 80%. Adding the full services (4 + 7 + 2 = 13) would give the impossible 130%.
8. **D, 7/3 ; 1/8.** All three arrive before 8, so all are admitted. A 1 → 6, B 6 → 11, C 11 → 13. Waits 0, 3, 4: mean 7/3. Departures before 8: only A, so 1/8.
9. **A, overlap.** The engine should set libre = f. With libre = d, after A: d = 0, f = 4, libre = 0. B: d = max(1, 0) = 1, f = 4. B starts at 1 while A is served until 4. B's wait is 0, not negative, but one agent serves two clients at once.
10. **A, from 0 to 0.5.** Before: A 0 → 2, B arrives at 3 and starts at once: waits 0 and 0. After: A 0 → 4, B waits from 3 to 4: waits 0 and 1, mean 0.5. Same total work, different waits.
11. **B, `expovariate(1/4)`.** 240 s = 4 min. `expovariate` takes the rate: 1 / mean = 1/4 per minute.
12. **B.** Both laws have mean (2 + 8)/2 = (4 + 6)/2 = 5. The spread shrinks: standard deviation 6/√12 ≈ 1.73 for [2; 8], 2/√12 ≈ 0.58 for [4; 6]. Waits depend on the spread, so they are not "the same", and the drawn values change.

</details>

### Exercice 10 : QCM avancé (13 à 18)
topics: [randomness-seeds, replications-confidence]

13. Écarts tirés : 3, 1, 4, 2, 6. H=10, admission stricte. Quels écarts doit-on conserver pour étudier les arrivées admises ? A. 3, 1, 4, 2 ; B. 1, 4, 2 ; C. 3, 1, 4 ; D. 3, 4, 8
14. Un générateur tire t+=expovariate(1/m), ajoute t, puis quitte la boucle si t≥H. Quelle erreur subsiste ? A. Une arrivée hors fenêtre est conservée ; B. Le dernier client admis est toujours perdu ; C. Le nombre de clients est systématiquement nul ; D. Les écarts suivent une uniforme
15. Pour chaque client, le code recrée random.Random(g) avant de tirer sa durée uniforme. Que constate-t-on ? A. Les durées alternent entre les bornes ; B. Toutes les durées de cette réalisation sont identiques ; C. La suite est identique à un générateur créé une seule fois ; D. Les durées changent mais ne sont plus reproductibles
16. Deux variantes utilisent un seul RNG commun aux écarts et services. B tire un service supplémentaire avant le deuxième écart. Même graine : que peut-on garantir ? A. Tous les écarts restent identiques ; B. Le premier écart est identique, pas nécessairement le deuxième ; C. Les services restent identiques et seuls les écarts changent ; D. Aucun tirage ne peut être identique
17. Chaque réplication utilise les graines g et g+1. Quelle liste évite toute réutilisation de graine entre réplications ? A. [4,6,7,11] ; B. [4,6,9,11] ; C. [4,5,9,11] ; D. [4,8,9,12]
18. On lance les graines [1,3,5,7]. Les résultats sont [None,0,3,6]. Quel couple (n valide, moyenne) ? A. 4 ; 2,25 ; B. 3 ; 3 ; C. 2 ; 4,5 ; D. 3 ; 4,5

<details><summary>Solution</summary>

13. **C, 3, 1, 4.** Cumulated dates: 3, 4, 8, 10. 10 is not < 10, so the fourth arrival is refused. The admitted arrivals use the gaps 3, 1, 4.
14. **A.** The new date is appended before the test, so the first date ≥ H is kept. The test must come before `append`.
15. **B.** A generator recreated with the same seed restarts the same sequence. Each client gets the first draw of that sequence, so all durations are equal.
16. **B.** The first draw of the shared generator is the first gap in both variants. B then draws an extra service, so its second gap is a later number of the sequence. Only the first gap is guaranteed equal. This is why the course uses one generator per source of randomness.
17. **B, [4, 6, 9, 11].** It uses the pairs 4-5, 6-7, 9-10, 11-12, all different. A reuses 7 (6-7 and 7-8). C reuses 5 (4-5 and 5-6). D reuses 9 (8-9 and 9-10).
18. **B, 3 ; 3.** `None` is an empty morning with no mean: leave it out. (0 + 3 + 6) / 3 = 3.

</details>

### Exercice 10 : QCM avancé (19 à 24)
topics: [replications-confidence]

19. Trois matinées : 2 clients, moyenne 6 ; 4 clients, moyenne 3 ; 6 clients, moyenne 1. Quelle moyenne Monte Carlo des matinées ? A. 2,5 ; B. 3 ; C. 10/12 ; D. 10/3
20. Quatre réplications donnent 1, 1, 5, 5 min. Quel écart-type corrigé ? A. 2 ; B. √(8/3) ; C. √(16/3) ; D. 4/3
21. Résultats [0,2,2,4,6,8]. Classes [0;2[, [2;4[, [4;6[, [6;8[. Quels effectifs ? A. 1,2,1,2 ; B. 3,1,1,1 ; C. 1,2,1,1 ; D. 1,3,1,1
22. Chaque matinée contient deux clients, d'attentes [0,8]. Dix matinées identiques sont observées. Quel écart-type entre moyennes ? A. 4 ; B. √32 ; C. 0 ; D. 8
24. Une étude donne n=25, s=3 ; une autre n=100, s=6. Quel rapport ES₂/ES₁ ? A. 1 ; B. 1/2 ; C. 2 ; D. 1/4

<details><summary>Solution</summary>

19. **D, 10/3.** Each morning is one replication and gives one value. (6 + 3 + 1) / 3 = 10/3. 2.5 = (12 + 12 + 6) / 12 is the mean per client, which weights mornings by their size.
20. **C, √(16/3).** Mean 3, deviations −2, −2, 2, 2, squares sum 16. The corrected standard deviation divides by n − 1 = 3.
21. **C, 1, 2, 1, 1.** [0; 2[: 0. [2; 4[: 2, 2. [4; 6[: 4. [6; 8[: 6. The value 8 falls outside [6; 8[, which is open on 8.
22. **C, 0.** Every morning's mean is (0 + 8) / 2 = 4. Ten equal values have no spread. The spread between clients is not the spread between replications.
24. **A, 1.** SE₁ = 3 / √25 = 0.6. SE₂ = 6 / √100 = 0.6.

</details>
