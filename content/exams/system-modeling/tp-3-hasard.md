---
id: sm-tp-3-hasard
subject: system-modeling
type: past-exam
kind: td
year: 2026
session: TP 3
duration_min: 90
lang: fr
source: ISIMM L2 Info, TP 3 "Hasard et reproductibilité (Python)" 2026/2027 (statements from the posted sheet; each completed program was run with Python 3.13 and the outputs below are copied from those runs)
---

## Terms

graine :: seed
générateur :: (random number) generator
taux :: rate (events per unit of time) = 1 / mean
écart :: gap between two arrivals
trace :: the list of generated arrivals and durations of one run
horizon H :: end of the observation window
réalisation :: one possible run among others
FCFS (premier arrivé, premier servi) :: first come, first served (FIFO)

### Exercice 1 : Un test de charge reproductible
topics: [randomness-seeds]

Une équipe teste un serveur web en lui envoyant des requêtes à des instants tirés au hasard, en moyenne une toutes les 0,5 s. Pour analyser un problème, elle doit pouvoir rejouer exactement le même test.

```python
import random

def instants_requetes(graine, n=5, moy=0.5):
    rng = ...                      # À COMPLÉTER : générateur de graine « graine »
    t, instants = 0.0, []
    for _ in range(n):
        t += rng.expovariate(1 / moy)
        instants.append(round(t, 3))
    return instants

print("graine 42 :", instants_requetes(42))
print("graine 42 :", instants_requetes(42))
print("graine 43 :", instants_requetes(43))
print("sans graine :", [round(random.random(), 3) for _ in range(3)])
```

1. Complétez la ligne `rng = ...` avec `random.Random(graine)`, puis exécutez.
2. Pourquoi la ligne « graine 43 » est-elle différente ?
3. Exécutez deux ou trois fois de suite. Quelle ligne change, et pourquoi ?

<details><summary>Solution</summary>

1. `rng = random.Random(graine)`. Output of one run:

```
graine 42 : [0.51, 0.523, 0.684, 0.81, 1.477]
graine 42 : [0.51, 0.523, 0.684, 0.81, 1.477]
graine 43 : [0.02, 0.615, 0.693, 1.004, 1.56]
sans graine : [0.136, 0.13, 0.214]
```

The two "graine 42" lines are identical: the same seed replays exactly the same test.

2. Seed 43 starts another pseudo-random sequence, so it is another test. Changing the seed means drawing another realisation.

3. Only the last line changes from one run to the next (your three numbers will differ from the ones above). `random.random()` uses the module's generator, whose seed is not fixed. A bug seen with such draws can vanish when you rerun. To replay it, always draw with a generator whose seed is fixed and written down.

</details>

### Exercice 2 : Requêtes HTTP, moyenne ou taux ?
topics: [randomness-seeds]

Un serveur web reçoit en moyenne 120 requêtes par minute. Les écarts entre deux requêtes suivent une loi exponentielle. Le traitement d'une requête dure entre 0,2 et 0,6 s, sans valeur privilégiée (loi uniforme). Toutes les durées sont en secondes.

```python
PAR_MINUTE = 120                        # requêtes reçues par minute
moyenne = 60 / PAR_MINUTE               # écart moyen entre deux requêtes (s)
taux = ...                              # À COMPLÉTER : requêtes par seconde
rng = random.Random(7)
ecarts = [rng.expovariate(taux) for _ in range(1000)]
# ... puis : la même chose avec expovariate(moyenne) (erreur volontaire),
# la part des écarts inférieurs à la moyenne, un histogramme,
# et 1000 durées rng.uniform(..., ...) avec la graine 8.
```

1. Complétez `taux`. La première ligne doit retrouver environ 120 requêtes par minute.
2. Que montre la deuxième ligne (moyenne passée à la place du taux) ?
3. Pourquoi plus de la moitié des écarts sont-ils inférieurs à la moyenne ?
4. Complétez les bornes de `uniform`. Que valent la durée moyenne et l'occupation prévue ?

<details><summary>Solution</summary>

1. `taux = 1 / moyenne`, so 2 requests per second. `expovariate` takes a **rate** (events per unit of time), not a mean.

```
écart moyen : 0.484 s, soit 124 requêtes par minute
moyenne au lieu du taux : 1.936 s, soit 31 requêtes par minute
part des écarts inférieurs à la moyenne : 64%
durée moyenne : 0.402 s, occupation prévue : 80%
```

124 per minute is close to 120: 1 000 draws give an estimate, not the exact value.

2. `expovariate(0.5)` asks for 0.5 requests per second: gaps of 2 s on average. The program says nothing, yet it simulates about **four times fewer** requests (31 instead of 120 per minute). Only the check "requests per minute" reveals the error.

3. The exponential law has many short gaps and a few very long ones. The long ones pull the mean up, so more than half of the gaps fall below it (64% here; in theory 1 − e^(−1) ≈ 63%). The histogram decreases from 0.

4. `rng.uniform(0.2, 0.6)`. The histogram is roughly flat between 0.2 and 0.6 s. Mean duration ≈ (0.2 + 0.6) / 2 = 0.4 s (0.402 measured). Expected utilisation = mean service / mean gap = 0.4 / 0.5 = **80%**.

</details>

### Exercice 3 : Paquets sur un routeur, générer une trace
topics: [randomness-seeds]

Des paquets arrivent sur le port de sortie d'un routeur, qui les émet un par un dans l'ordre d'arrivée. Écarts exponentiels de moyenne 2 ms, émission uniforme entre 0,5 et 2,5 ms. On observe le port pendant H = 20 ms : un paquet est pris en compte si sa date d'arrivée est strictement inférieure à H.

```python
def generer(graine, H=20, moy=2, a=0.5, b=2.5):
    arr = random.Random(graine)            # générateur des écarts
    srv = ...                              # À COMPLÉTER : générateur des émissions
    t, dates = 0.0, []
    while True:
        x = ...                            # À COMPLÉTER : écart exponentiel de moyenne moy
        t = round(t + x, 2)
        if ...:                            # À COMPLÉTER : règle d'arrêt
            break
        dates.append(t)
    emissions = [round(srv.uniform(a, b), 2) for _ in dates]
    return dates, emissions
```

1. Complétez les trois lignes (graine + 1 pour les émissions, écart arrondi à 0,01, arrêt dès que t ≥ H).
2. Exécutez avec la graine 2 et lisez la trace. Pourquoi n'y a-t-il pas forcément 10 paquets ?
3. Faites passer les trois `assert`, puis essayez d'autres graines.

<details><summary>Solution</summary>

1. The three lines:

```python
    srv = random.Random(graine + 1)
        x = round(arr.expovariate(1 / moy), 2)
        if t >= H:
```

One generator per source of randomness: changing H or the mean gap then leaves the emission times unchanged. The test comes **before** `append`, so a date ≥ H is never kept.

2. Trace of seed 2 (copied from the run):

```
paquet écart arrivée émission
     1   6.25     6.25      0.98
     2   5.91    12.16      1.59
     3   0.12    12.28      1.24
     4   0.18    12.46      1.71
     5   3.61    16.07      1.75
     6   2.66    18.73      0.63
paquets observés : 6 - attendus en moyenne : 10.0
tests réussis
```

Each arrival date is the previous one plus the gap drawn (6.25 + 5.91 = 12.16). The next date would pass 20, so the loop stops. 20 / 2 = 10 is only the **average** number of packets. Seed 2 drew two long gaps (6.25 and 5.91 ms), so only 6 packets arrived. A trace is one realisation among others.

3. The three `assert` check: same seed, same trace; another seed, another trace; every arrival before H. With other seeds the count changes: seed 1 gives 11 packets, seed 3 gives 10, seed 4 gives 15, seed 5 gives 5.

</details>

### Exercice 4 : Un processeur en FCFS, simuler et mesurer
topics: [randomness-seeds, sed-fifo-queue]

Des processus arrivent sur un processeur monocœur ordonnancé en FCFS. Écarts exponentiels de moyenne 4 ms, exécution uniforme entre 1 et 5 ms, observation pendant H = 40 ms. Les fonctions `generer` et `executer` (début = max(arrivée, fin précédente)) sont fournies ; il reste à écrire la mesure.

```python
def mesurer(res, H=40):
    if not res:
        return ...                         # À COMPLÉTER : aucun processus
    attentes = [d - a for a, s, d, f in res]
    occupe = sum(max(0, min(f, H) - d) for a, s, d, f in res)
    return ..., ...                        # À COMPLÉTER : attente moyenne, occupation
```

1. Complétez `mesurer`. L'attente moyenne porte sur les processus arrivés avant H ; l'occupation divise le temps de calcul situé dans [0, H] par H.
2. Exécutez : mesures de la graine 3, puis dix graines avec H = 3 ms. Pourquoi certaines lignes affichent-elles `None` ?
3. Comparez les trois premières durées quand H passe de 40 à 20 ms, avec deux générateurs puis avec un seul.

<details><summary>Solution</summary>

1. The completed lines:

```python
        return None
    return sum(attentes) / len(attentes), occupe / H
```

`min(f, H)` cuts a run that ends after H: only the busy time inside the window counts.

2. Output:

```
10 processus, attente moyenne 1.64 ms, occupation 65.6%, fin du dernier à 32.41 ms
H = 3, graine 1 : attente 0.00 ms, occupation 81%
H = 3, graine 2 : None
H = 3, graine 3 : attente 0.00 ms, occupation 64%
H = 3, graine 4 : attente 1.53 ms, occupation 64%
H = 3, graine 5 : None
H = 3, graine 6 : None
H = 3, graine 7 : attente 0.63 ms, occupation 48%
H = 3, graine 8 : attente 0.00 ms, occupation 66%
H = 3, graine 9 : attente 0.00 ms, occupation 17%
H = 3, graine 10 : None
```

With H = 3 ms and gaps of 4 ms on average, often no process arrives before 3: the list is empty and the mean does not exist. Returning 0 would be wrong, because "no process" is not "0 ms of wait": a later average over seeds would count a wait that nobody had.

3. Last two lines:

```
H = 40 : deux générateurs [1.94, 1.41, 2.58], un seul [2.88, 4.35, 2.91]
H = 20 : deux générateurs [1.94, 1.41, 2.58], un seul [2.04, 1.94, 4.98]
```

With two generators, the first three durations do not move: they come from their own sequence (seed + 1). With one generator, durations are drawn after the gaps in the same sequence. A shorter H draws fewer gaps, which shifts every duration, although nothing changed for these processes. This is why the course gives each source of randomness its own generator.

</details>

### Exercice 5 : Disque dur ou SSD, une comparaison honnête
topics: [randomness-seeds, replications-confidence]

Un serveur de fichiers reçoit des requêtes d'écarts exponentiels de moyenne 10 ms, observé pendant H = 200 ms. Service uniforme entre 4 et 12 ms avec un disque dur (HDD), entre 3 et 9 ms avec un SSD. La fonction `simuler(graine, a, b)` renvoie le nombre de requêtes et leur attente moyenne (graine pour les écarts, graine + 1 pour les services).

1. Complétez `gain = ...` (réduction de l'attente, hdd − ssd), puis exécutez. Que penser de la comparaison HDD graine 6 contre SSD graine 7 ?
2. Que montre le tableau qui utilise la même graine pour les deux disques ?
3. Que retenir du gain minimal et du gain maximal ?

<details><summary>Solution</summary>

1. `gain = hdd - ssd`. Output:

```
HDD, graine 6 : 21 requêtes, attente 2.97 ms
SSD, graine 7 : 27 requêtes, attente 7.97 ms
graine requêtes    HDD    SSD   gain
     1        22   4.97   2.48   2.49
     2        15   5.50   2.96   2.55
     3        19   3.37   1.55   1.82
     4        23  15.65   7.29   8.36
     5        15   4.35   2.52   1.82
     6        21   2.97   1.25   1.72
     7        27  20.15   7.97  12.17
     8        19   8.84   4.41   4.43
     9        25  10.28   3.62   6.66
    10        15   3.72   1.70   2.02
SSD meilleur pour 10 graines sur 10
gain minimal 1.72 ms, gain maximal 12.17 ms
```

The first two lines suggest the SSD makes requests wait longer (7.97 against 2.97 ms). The comparison is **unfair**: seed 7 sends 27 requests, seed 6 only 21. The two disks did not receive the same requests.

2. With the same seed, both disks receive exactly the same requests (same count in each row). Only the configuration changes between the columns, and the SSD is better for every seed. With seed 7, the HDD waits 20.15 ms and the SSD 7.97 ms: the busy morning, not the disk, made the first comparison look bad.

3. The gain goes from 1.72 to 12.17 ms depending on the seed. Ten runs show **that** the SSD reduces the wait, not **by how much**. To say it, repeat many times and give a confidence interval on the mean gain (chapter 4).

</details>
