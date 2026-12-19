---
id: sm-td-ch2-exercices
subject: system-modeling
type: past-exam
kind: td
year: 2026
session: Chapitre 2, exercices corrigés
duration_min: 120
lang: fr
source: ISIMM L2 Info, "Chapitre 2, exercices corrigés" 2026/2027 (statements from the posted file; solutions follow the teacher's corrections, and every trace was rerun by a script)
---

## Terms

entité :: entity
ressource :: resource
attribut :: attribute
paramètre :: parameter
état :: state
résultat :: result (computed after the run)
événement :: event (an instant)
activité :: activity (it lasts)
file :: queue (who waits now)
échéancier :: event list (what will happen)
séjour :: time in the system
fenêtre :: observation window
vérification / calibration / validation :: verification / calibration / validation
reprise / recommencement :: resume / restart

### Exercice 1 : Les rôles
topics: [sim-study-basics]

Un centre de données reçoit des requêtes web. Chaque requête possède un identifiant, une date d'arrivée et une durée de traitement. Le centre dispose de plusieurs serveurs identiques ; une requête qui trouve tous les serveurs occupés attend. On veut connaître le temps d'attente moyen des requêtes.

1. Quel élément du système joue chaque rôle : entité, ressource, attribut(s), paramètre, état, résultat ?
2. Donne un exemple d'événement et un exemple d'activité.
3. « Trois requêtes attendent » ; « le centre a trois serveurs » : laquelle décrit l'état, laquelle un paramètre ? Justifie.

<details><summary>Solution</summary>

1. The grid, with the question to ask for each role:

| Role | Answer | Why |
| --- | --- | --- |
| Entity | the request | it crosses the system: arrives, may wait, is processed, leaves |
| Resource | the server | a request needs it; a busy server cannot take another |
| Attributes | identifier, arrival date, processing duration | properties of each request |
| Parameter | the number of servers | fixed before the experiment; changed to compare configurations |
| State | requests waiting; servers busy or free | the "photo" at an instant; it changes during the run |
| Result | the mean waiting time | it exists only after the run |

2. Events: arrival of a request, end of a processing. They happen at an instant and change the state. Activity: the processing of a request by a server. It lasts: it starts with one event and ends with another.

3. "Three requests are waiting" is **state**: an observation at one instant; a minute later the queue may hold 0 or 5. "The centre has three servers" is a **parameter**: a configuration choice, constant during the run. "Three servers are free right now" would be state again: the meaning decides, not the number.

</details>

### Exercice 2 : Classer un modèle
topics: [sim-study-basics]

Classe chaque modèle (temps, hasard, évolution de l'état) et justifie en une phrase.

- (a) Le guichet A, B, C : arrivées et durées de service fixées à l'avance.
- (b) Le même guichet, mais arrivées et durées tirées au hasard.
- (c) Un réservoir se remplit à un débit constant et connu ; on suit le niveau d'eau.
- (d) On tire au hasard le nombre de serveurs disponibles parmi cinq, à un seul instant.

<details><summary>Solution</summary>

| Model | Time | Chance | State change |
| --- | --- | --- | --- |
| (a) desk, fixed data | dynamic | deterministic | discrete (events) |
| (b) desk, random draws | dynamic | stochastic | discrete (events) |
| (c) tank | dynamic | deterministic | continuous |
| (d) photo of the servers | static | stochastic | none (one photo) |

- (a) The desk is followed over time; same data and rules always give the same trace; the number of clients changes only at arrivals and ends of service.
- (b) Only the chance question changes: each run is one realisation, so runs must be repeated.
- (c) The level h(t) changes at every instant, following dh/dt = q.
- (d) No evolution, one observation: static. The number is drawn: stochastic. It is an integer, but there is no sequence of events, so "continuous or discrete" does not apply.

Trap: "discrete" is not "random". (a) is discrete and deterministic. An event at 2.4 min is still discrete.

</details>

### Exercice 3 : File ou échéancier ?
topics: [sed-fifo-queue]

Un agent, FIFO. A(1, 4), B(3, 2), C(4, 3) (arrivée, service). Les arrivées sont inscrites dans l'échéancier au départ ; une fin de service est programmée quand le service commence.

1. Donne la situation juste après les événements de t = 1, 3, 4, 5, 7 : événements traités, en service, file, échéancier.
2. À t = 7, la file est vide. Peut-on arrêter ?
3. À t = 1, ARR(B, 3) est dans l'échéancier. B est-il dans la file ?

<details><summary>Solution</summary>

| After | Events handled | In service | Queue | Event list |
| --- | --- | --- | --- | --- |
| t = 1 | A arrives, agent free, A starts, FIN(A, 5) scheduled | A | empty | ARR(B,3) · ARR(C,4) · FIN(A,5) |
| t = 3 | B arrives, agent busy, B joins the queue | A | B | ARR(C,4) · FIN(A,5) |
| t = 4 | C arrives, behind B | A | B, C | FIN(A,5) |
| t = 5 | A ends, B starts, FIN(B, 7) scheduled | B | C | FIN(B,7) |
| t = 7 | B ends, C starts, FIN(C, 10) scheduled | C | empty | FIN(C,10) |

FIN(B, …) appears only at t = 5: end = start + duration, and while B waits its start is unknown.

2. **No.** C is in service and FIN(C, 10) is still in the event list. Without a horizon, stop when the queue, the agent and the event list are all empty: after t = 10.

3. **No.** ARR(B, 3) is a future event: B is not at the desk yet. The queue holds only clients who are present and waiting. "Who waits now?" is the queue; "what will happen?" is the event list.

</details>

### Exercice 4 : Dates et durées
topics: [sed-fifo-queue]

Un client arrive à 2,5 min, commence son service à 4 min et repart à 7,5 min.

1. Calcule son attente, sa durée de service et son séjour.
2. Quelle relation lie ces trois durées ? Vérifie-la.
3. Un camarade calcule le départ par « arrivée + service » et trouve 6 min. Explique son erreur. Quand sa formule serait-elle juste ?

<details><summary>Solution</summary>

1. Wait = start − arrival = 4 − 2.5 = **1.5 min**. Service = departure − start = 7.5 − 4 = **3.5 min**. Séjour = departure − arrival = 7.5 − 2.5 = **5 min**.
2. Séjour = wait + service: 1.5 + 3.5 = 5. ✓
3. "Arrival + service" assumes the client is served on arrival. The agent was busy until 4, so the client waited 1.5 min. Correct: departure = start + service = 4 + 3.5 = 7.5. The friend's formula is right only when the wait is zero.

A date reads "at minute …" (2.5; 4; 7.5); a duration "for … minutes" (1.5; 3.5; 5). Date − date = duration.

</details>

### Exercice 5 : Un moment de repos
topics: [sed-fifo-queue]

Un agent, FIFO, vide à t = 0. A(0, 3), B(2, 2), C(6, 2). Observation sur [0, 8].

1. Début, départ, attente et séjour de chaque client.
2. Journal des événements.
3. L'agent est-il occupé en permanence ?
4. Sur [0, 8] : attente moyenne, séjour moyen, occupation, débit, longueur moyenne de la file.

<details><summary>Solution</summary>

| Client | Arrival | Service | Start | Departure | Wait | Séjour |
| --- | --- | --- | --- | --- | --- | --- |
| A | 0 | 3 | 0 | 3 | 0 | 3 |
| B | 2 | 2 | 3 | 5 | 1 | 3 |
| C | 6 | 2 | 6 | 8 | 0 | 2 |

Log: ARR A (0) · ARR B (2) · FIN A (3) · FIN B (5) · ARR C (6) · FIN C (8).

3. No. At 5 the queue is empty and C arrives only at 6: the agent rests from 5 to 6.

| Indicator | Family | Calculation | Result |
| --- | --- | --- | --- |
| Mean wait | per client | (0 + 1 + 0) / 3 | ≈ 0.33 min |
| Mean séjour | per client | (3 + 3 + 2) / 3 | ≈ 2.67 min |
| Utilisation | over time | (3 + 2 + 2) / 8 | 87.5% |
| Throughput | over time | 3 / 8 | 0.375 client/min |
| Mean queue | over time | area under Q / 8 = 1 / 8 | 0.125 client |

Per-client means divide by the number of clients; time measures divide by the window. The queue area is B alone from 2 to 3: 1 client-minute, equal to the sum of waits. Check: mean séjour = mean wait + mean service = 1/3 + 7/3 = 8/3.

</details>

### Exercice 6 : Même volume, autre attente
topics: [sed-fifo-queue]

Un agent, FIFO, quatre clients de 2 min chacun, observés sur [0, 12]. Profil R : arrivées 0, 3, 6, 9. Profil G : arrivées 0 ; 0,5 ; 1 ; 1,5.

1. Débuts et attentes pour chaque profil.
2. Compare attente moyenne, attente maximale, occupation et débit.
3. « Même nombre de clients, même travail : les deux journées se valent. » Qu'en penses-tu ?

<details><summary>Solution</summary>

| Profile | Starts | Waits | Mean wait | Max wait | Utilisation | Throughput |
| --- | --- | --- | --- | --- | --- | --- |
| R | 0 · 3 · 6 · 9 | 0 · 0 · 0 · 0 | 0 | 0 | 8/12 ≈ 66.67% | 4/12 = 1/3 per min |
| G | 0 · 2 · 4 · 6 | 0 · 1.5 · 3 · 4.5 | 9/4 = 2.25 min | 4.5 min | 8/12 ≈ 66.67% | 4/12 = 1/3 per min |

R: each client arrives after the previous one left (departures 2, 5, 8, 11). G: a client every 0.5 min, a service every 2 min, so each new client waits 1.5 min more than the previous one.

3. **No.** Utilisation and throughput describe the agent's work: identical. The wait describes the clients' experience: zero with R, 2.25 min on average and up to 4.5 min with G. A daily total hides peaks: look at how arrivals are spread and at the maximum wait.

</details>

### Exercice 7 : Départager les égalités
topics: [sed-fifo-queue]

Un agent, FIFO. A(0, 3), B(2, 2), C(2, 1), D(5, 2). Si une fin et une arrivée ont lieu à la même date, la fin est traitée d'abord.

1. Simule avec B avant C, puis C avant B : débuts, départs, attentes, attente moyenne.
2. Lequel est le bon ? Que doit préciser un rapport ?
3. Sans place d'attente, construis un exemple où l'ordre d'une fin et d'une arrivée simultanées change le résultat.

<details><summary>Solution</summary>

| Convention | Starts (A, B, C, D) | Departures | Waits | Mean |
| --- | --- | --- | --- | --- |
| B before C | 0 · 3 · 5 · 6 | 3 · 5 · 6 · 8 | 0 · 1 · 3 · 1 | 5/4 = 1.25 min |
| C before B | 0 · 4 · 3 · 6 | 3 · 6 · 4 · 8 | 0 · 2 · 1 · 1 | 4/4 = 1 min |

B before C: at 5, FIN(B) first, C starts (5 → 6), then D arrives and waits until 6. C before B: C 3 → 4, B 4 → 6, D waits from 5 to 6. Only B and C swap waits; the mean drops when the short service goes first.

2. **Both are right.** The data do not say who goes first: it is a modelling choice, and the report must state it (for example "simultaneous arrivals in alphabetical order").

3. X is served until 5, Y arrives exactly at 5. End first: X leaves, Y is accepted. Arrival first: the agent is still busy, Y is refused. Same minute, opposite result. Every tie-break rule is part of the model and goes in the specification.

</details>

### Exercice 8 : Deux agents
topics: [sed-fifo-queue]

A(1, 4), B(3, 2), C(4, 3), deux agents identiques, file commune FIFO ; si les deux sont libres, le client va à l'agent 1.

1. Agent, début, fin et attente de chaque client.
2. Occupation de chaque agent et globale sur [0, 10], puis globale sur [0, 8]. Pourquoi diffèrent-elles ?
3. Compare avec un seul agent (attente moyenne, occupation, débit sur [0, 10]).

<details><summary>Solution</summary>

| Client | Agent | Start | End | Wait |
| --- | --- | --- | --- | --- |
| A | 1 | 1 | 5 | 0 |
| B | 2 | 3 | 5 | 0 |
| C | 1 | 5 | 8 | 1 |

C arrives at 4, both busy, waits. At 5 both agents free up together; the rule sends C to agent 1.

| Utilisation | Calculation | Result |
| --- | --- | --- |
| Agent 1, [0, 10] | (4 + 3) / 10 | 70% |
| Agent 2, [0, 10] | 2 / 10 | 20% |
| Both, [0, 10] | 9 / (2 × 10) | 45% |
| Both, [0, 8] | 9 / (2 × 8) | 56.25% |

Overall utilisation = total work / (agents × window). The work (9 min) is the same; the capacity changes (20 or 16 agent-minutes). A utilisation has meaning only with its window.

| Criterion | One agent (A 1 → 5, B 5 → 7, C 7 → 10) | Two agents |
| --- | --- | --- |
| Mean wait | 5/3 ≈ 1.67 min | 1/3 ≈ 0.33 min |
| Utilisation [0, 10] | 90% | 45% |
| Throughput [0, 10] | 3/10 per min | 3/10 per min |

The second agent clearly cuts the wait. Utilisation halves because capacity doubles. Throughput is unchanged: all three leave before 10 in both cases. Same throughput does not mean same service.

</details>

### Exercice 9 : Arrêter à 6
topics: [sed-fifo-queue]

A(1, 4), B(3, 2), C(4, 3), un agent, FIFO, fenêtre [0, 6].

1. État à t = 6 : qui est parti, en service, en attente ? Que contient l'échéancier ?
2. Sur [0, 6] : occupation, débit, longueur moyenne de la file.
3. Un rapport annonce « attente moyenne = 0 », un autre « 5/3 min ». Peuvent-ils avoir raison tous les deux ?

<details><summary>Solution</summary>

1. Full trace: A 1 → 5, B 5 → 7, C 7 → 10. At 6, A has left, B is in service, C waits. The event list holds FIN(B, 7); C's end is not scheduled yet.

| Measure | Calculation | Result |
| --- | --- | --- |
| Utilisation | work in [0, 6]: A 4 min + B 1 min = 5 | 5/6 ≈ 83.33% |
| Throughput | departures before 6: A only | 1/6 ≈ 0.167 per min |
| Queue area | 1 client (3 → 4) + 2 (4 → 5) + 1 (5 → 6) | 4 client-min |
| Mean queue | 4 / 6 | ≈ 0.67 client |

Only what happens inside the window counts: B has had 1 min of its 2, C none.

3. **Yes, both are exact, for different questions.** "0" is the mean over clients who left before 6: only A, who did not wait. "5/3" is the mean over the three clients followed to their departure (waits 0, 2, 3), which goes past the window. The first is misleading alone. A result must name its **population** and its **window**.

</details>

### Exercice 10 : Corriger le code
topics: [sed-fifo-queue]

Un étudiant programme le guichet à un agent (FIFO) :

```
debut = arrivee
depart = debut + service
attente = depart - arrivee
occupation = somme_services / nombre_clients
```

1. Applique ce programme à A(1, 4), B(3, 2), C(4, 3) et compare avec la trace correcte.
2. Repère trois erreurs et corrige-les.
3. Avec ta correction, l'occupation reste-t-elle juste sur [0, 6] ?

<details><summary>Solution</summary>

| Client | Program: start · departure · wait | Correct trace |
| --- | --- | --- |
| A | 1 · 5 · 4 | 1 · 5 · 0 |
| B | 3 · 5 · 2 | 5 · 7 · 2 |
| C | 4 · 7 · 3 | 7 · 10 · 3 |

The program starts B at 3 while A is served until 5: one agent serves two clients at once. Its "wait" is always the service time; for B and C the match is a coincidence.

| No. | Error | Correction |
| --- | --- | --- |
| 1 | `debut = arrivee` ignores a busy agent | `debut = max(arrivee, fin_agent)` |
| 2 | `depart - arrivee` is the séjour, not the wait | `attente = debut - arrivee` |
| 3 | sum / clients is a duration per client (9/3 = 3 min), not a share of time | busy time in the window / (agents × H): 9 / (1 × 10) = 90% |

```
fin_agent = 0
for c in clients:
    debut = max(c.arrivee, fin_agent)
    depart = debut + c.service
    attente = debut - c.arrivee
    fin_agent = depart
occupation = temps_occupe_dans_fenetre / (nb_agents * H)
```

3. Only if you count the work inside the window. The full sum gives 9 / 6 = 150%, impossible. Inside [0, 6]: A 4 min + B 1 min = 5, so 5/6 ≈ 83.33%. Check a program against a small hand trace whose results you know.

</details>

### Exercice 11 : Quel type de contrôle ?
topics: [sim-study-basics]

Une équipe simule le guichet de la scolarité :

- (a) Comparer les départs calculés par le programme pour A, B, C avec ceux faits à la main (5, 7, 10).
- (b) Régler la durée moyenne de service sur les durées mesurées en septembre.
- (c) Comparer les attentes simulées aux attentes observées en octobre, période non utilisée en (b).
- (d) Contrôler qu'à chaque instant : arrivés = partis + en service + en attente.
- (e) Constater qu'au guichet réel, certains étudiants partent avant d'être servis, alors que le modèle ne le prévoit pas.

1. Vérification, calibration ou validation ? Justifie.
2. Le modèle reproduit bien l'attente moyenne d'octobre. Le programme est-il correct et le modèle valide ?

<details><summary>Solution</summary>

| Action | Type | Why |
| --- | --- | --- |
| (a) | Verification | program against the same rules applied by hand; no real data |
| (b) | Calibration | observations used to set a parameter |
| (c) | Validation | model against reality, with data other than the calibration data |
| (d) | Verification | internal conservation law; if broken, the program loses or creates clients |
| (e) | Validation | gap between model and reality: "no abandonment" is questioned |

(c) uses another period because September data, already used to tune the model, would agree almost automatically. For (e), judge whether the omission matters for the question: frequent abandonments at peak hours make the model overestimate the queue.

2. **No.** Program errors can cancel out or appear only in untested cases (ties, breakdown, two agents). The model can match the mean but miss peaks, the maximum wait or abandonments. A model is validated for one question, not for every use.

</details>

### Exercice 12 : Panne et reprise
topics: [sed-fifo-queue]

Une machine traite des pièces sans interruption à partir de t = 0 ; chaque pièce demande 6 min et une nouvelle pièce est toujours disponible. Panne à t = 20, réparation à t = 30.

1. Dates de fin jusqu'à t = 60 selon (R) reprise là où la pièce s'était arrêtée, ou (N) recommencement depuis le début.
2. Combien de pièces terminées sur [0, 60] ? Les règles sont-elles équivalentes ?
3. Que doit faire le simulateur, à t = 20, de la fin prévue de la pièce en cours ?

<details><summary>Solution</summary>

Before the breakdown (both rules): ends at 6, 12, 18. The 4th piece starts at 18; at 20 it has had 2 min of its 6. Its end was planned at 24.

| Rule | 4th piece | Ends after repair |
| --- | --- | --- |
| (R) resume | 6 − 2 = 4 min left: 30 + 4 = 34 | 34 · 40 · 46 · 52 · 58 |
| (N) restart | 6 min again: 30 + 6 = 36 | 36 · 42 · 48 · 54 · 60 |

2. On [0, 60], end at 60 included: 3 + 5 = **8 pieces** in both cases. They are **not equivalent**: with (N) the 2 min already done are lost and every later end shifts by 2 min. At 60, (R) has already worked 2 min on the next piece (started at 58). With a horizon of 59, (R) gives 8 pieces and (N) only 7.

3. Remove (or invalidate) the planned end at 24, then schedule the new end at the repair (34 or 36). If it forgot, at 24 it would count piece 4 as finished while the machine is down, then count it again at 34 or 36. A breakdown can **cancel** events already scheduled.

</details>
