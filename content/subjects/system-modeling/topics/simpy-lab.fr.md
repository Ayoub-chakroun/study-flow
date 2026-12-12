---
id: simpy-lab
title: TP, un centre d'appels et des jeux de cartes
lang: fr
---

## Learn

Cette leçon suit le TP du cours (TP3). La partie 1 est une simulation à événements discrets. La partie 2 est une simulation de Monte-Carlo.

### Partie 1 : un centre d'appels avec 3 agents

**But :** modéliser un centre d'appels avec un nombre limité d'agents. Les appels arrivent au hasard, durent un temps aléatoire, et on mesure le temps d'attente, la durée des appels et le taux d'utilisation des agents.

**Paramètres.** Un appel arrive par minute en moyenne, un appel est traité par minute et par agent, la journée dure 480 minutes, et il y a 3 agents.

**Variable exponentielle.** L'écart entre deux arrivées et le temps de service suivent tous deux une loi exponentielle. On la génère en inversant la fonction de répartition :

```python
import random, math

def expo(rate):
    u = random.random()
    return -math.log(1 - u) / rate
```

**Un appelant.** Un appelant est un processus. Il retient son heure d'arrivée, attend un agent libre, enregistre son temps d'attente, puis parle pendant un temps aléatoire.

```python
import simpy

def client(env, agents, waits, calls):
    arrive = env.now
    with agents.request() as req:
        yield req                       # attendre un agent libre
        waits.append(env.now - arrive)  # temps d'attente
        d = expo(SERVICE_RATE)
        yield env.timeout(d)            # l'appel dure d minutes
        calls.append(d)
```

**Le générateur d'appels.** Il crée un nouvel appelant après chaque écart aléatoire.

```python
def generator(env, agents, waits, calls):
    while True:
        yield env.timeout(expo(ARRIVAL_RATE))
        env.process(client(env, agents, waits, calls))
```

**L'exécution.** On crée l'environnement et la ressource, on lance le générateur, et on s'arrête à 480 minutes :

```python
env = simpy.Environment()
agents = simpy.Resource(env, capacity=3)
waits, calls = [], []
env.process(generator(env, agents, waits, calls))
env.run(until=480)
```

**Résultats à calculer :**

- temps d'attente moyen = `sum(waits) / len(waits)` ;
- durée moyenne d'un appel = `sum(calls) / len(calls)` ;
- taux d'utilisation des agents = `sum(calls) / (480 * 3)`, le temps passé à servir divisé par le temps où les agents étaient disponibles.

Une exécution avec ces paramètres donne environ 490 appels et une attente moyenne bien inférieure à une minute. L'appel moyen dure près d'1 minute et le taux d'utilisation est proche de 0,35.

Avec 1 appel par minute et 3 agents capables de traiter 3 appels par minute, le centre est loin d'être saturé, donc les files sont courtes. Les histogrammes des attentes montrent que la plupart des appelants n'attendent presque pas et que quelques-uns attendent plus longtemps.

Le code de la fiche du cours utilise des noms courts (`ST`, `AT`) qui ne sont pas définis partout. La version ci-dessus est une forme complète qui fonctionne.

### Partie 2 : des jeux de cartes par Monte-Carlo

On estime la probabilité de gagner en répétant le jeu de nombreuses fois et en comptant les victoires :

`estimation = nombre de victoires / nombre d'essais`

| Jeu | Règle | Probabilité réelle |
| --- | --- | --- |
| Sahara Ace | Tirer une carte et obtenir un as | 4/52 = 0,0769 |
| Tunisian Twins | Tirer deux cartes de même rang | 3/51 = 0,0588 |
| Royal Flush | Tirer une quinte flush royale | Voir plus bas |

Pour Tunisian Twins, après la première carte, il reste 3 cartes du même rang parmi les 51 restantes.

Dans le code du TP, le jeu Royal Flush choisit une couleur et tire 5 cartes parmi les 13 cartes de cette couleur. La chance de gagner est 1 / C(13, 5) = 1/1 287 = 0,00078. Dans un vrai jeu de 52 cartes, la chance est 4 / 2 598 960 = 0,0000015. Dans les deux cas, c'est minuscule.

### Les questions du TP

1. **Effet du nombre d'essais.** Avec peu d'essais, la proportion est loin de la vraie probabilité et saute dans tous les sens. Avec plus d'essais, elle s'en rapproche (loi des grands nombres). Par exemple pour Sahara Ace, 10 essais peuvent donner 0 ou 0,2, tandis que 100 000 essais donnent environ 0,077.
2. **Probabilité théorique.** La proportion simulée converge vers la probabilité théorique (4/52 = 0,077). La simulation ne change pas la probabilité, elle ne fait que l'estimer. L'estimation n'est jamais exactement égale, mais l'écart diminue avec plus d'essais.
3. **Pourquoi Royal Flush est-elle beaucoup plus faible ?** Parce que seules 4 mains sur environ 2,6 millions sont des quintes flush royales (ou 1 sur 1 287 dans la version du TP). Un événement rare demande un très grand nombre d'essais pour être observé ne serait-ce qu'une fois.

## Learn (beginner)

### Une boutique téléphonique pour de faux

Imagine trois personnes qui répondent au téléphone dans une boutique. Les clients appellent à des moments aléatoires, et chaque appel dure un temps aléatoire. Pas besoin d'attendre une vraie journée pour savoir à quel point elles sont occupées. Un programme joue 480 fausses minutes en un clin d'œil et note qui a attendu et combien de temps.

### Les trois pièces

- Le **générateur** est la personne qui n'arrête pas d'appeler la boutique.
- Le **client** est un appel : il attend, parle, puis raccroche.
- Les **agents** sont les trois lignes de la boutique, une `Resource` SimPy.

### Lancer les dés beaucoup de fois

Pour les jeux de cartes, on ne calcule rien de malin. On joue le jeu 100 000 fois et on compte les victoires. Si tu lances une pièce 10 fois, tu peux obtenir 7 piles. Si tu la lances 100 000 fois, tu obtiens presque exactement la moitié. Plus d'essais, meilleure estimation.

### Vérifie-toi

Dans le centre d'appels, quelle est la Resource ?

<details><summary>Réponse</summary>

Le groupe d'agents, simpy.Resource(env, capacity=3).

</details>

### En une phrase

Une simulation rejoue un système aléatoire de nombreuses fois dans l'ordinateur et fait la moyenne de ce qu'elle observe, et plus d'essais donnent une meilleure estimation.

## Key points

- Variable exponentielle : `-ln(1 - u) / rate`.
- Centre d'appels : processus générateur, processus client, Resource de capacité = nombre d'agents.
- Taux d'utilisation = temps total de service / (durée simulée * nombre d'agents).
- Estimation de Monte-Carlo = victoires / essais. Elle converge vers la vraie probabilité quand les essais augmentent.
- Les événements rares demandent beaucoup plus d'essais.

## Cards

Q: Comment crée-t-on dans le code des écarts exponentiels entre les appels ?
A: Avec la transformation inverse : -ln(1 - u) / rate, où u = random().

Q: Dans le centre d'appels, quelle est la Resource ?
A: Le groupe d'agents, simpy.Resource(env, capacity=3).

Q: Formule du taux d'utilisation des agents ?
A: Le temps total de service divisé par (la durée simulée fois le nombre d'agents).

Q: Que fait `yield req` dans `with agents.request() as req` ?
A: Le processus attend qu'un agent soit libre.

Q: Estimation d'une probabilité par Monte-Carlo ?
A: Le nombre de victoires divisé par le nombre d'essais.

Q: Probabilité de tirer un as parmi 52 cartes ?
A: 4/52, environ 0,077.

Q: Probabilité que deux cartes tirées aient le même rang ?
A: 3/51, environ 0,059.

Q: Pourquoi une quinte flush royale est-elle si difficile à voir dans une simulation ?
A: Sa probabilité est extrêmement faible, donc il faut un nombre énorme d'essais pour l'observer.

Q: Effet de plus d'essais dans une simulation de Monte-Carlo ?
A: L'estimation est plus proche de la probabilité théorique.

## Quiz

### Où enregistre-t-on le temps d'attente dans le processus client ?
- [ ] Avant la demande
- [x] Juste après `yield req`
- [ ] Après la fin de l'appel
> L'attente est le temps entre l'arrivée et l'obtention d'un agent.

### Quelle probabilité correspond au jeu Tunisian Twins ?
- [ ] 4/52
- [x] 3/51
- [ ] 1/13
> Après la première carte, 3 des 51 cartes restantes ont le même rang.

### Plus d'essais en Monte-Carlo veut dire...
- [x] Une meilleure estimation
- [ ] Une vraie probabilité différente
- [ ] Une convergence plus lente
> La loi des grands nombres.

## Practice

1. Le centre d'appels fonctionne 480 minutes avec 3 agents, et le temps total de service de tous les appels est de 520 minutes. Quel est le taux d'utilisation ?
   <details><summary>Solution</summary>

   Taux d'utilisation = 520 / (480 * 3) = 520 / 1 440 = 0,36. Les agents ont été occupés 36 % du temps.

   </details>

2. Estime pi par Monte-Carlo : sur 1 000 points aléatoires dans le carré unité, 785 tombent dans le quart de cercle. Quelle est l'estimation ?
   <details><summary>Solution</summary>

   pi vaut environ 4 * 785 / 1 000 = 3,14.

   </details>
