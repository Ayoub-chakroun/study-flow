---
id: semaphores-monitors-pipes
title: Sémaphores, moniteurs et tubes (chapitre 2, partie 2)
lang: fr
---

## Learn

### Attendre sans gaspiller le CPU

Avec l'**attente non active**, un processus qui ne peut pas entrer dans sa section critique est endormi par le SE. Il ne consomme aucun temps CPU pendant l'attente. Il n'est réveillé que lorsque la ressource devient libre.

Le SE fournit deux primitives pour cela :

- `SLEEP` : bloque le processus appelant jusqu'à ce qu'un autre le réveille.
- `WAKEUP(p)` : réveille le processus `p` passé en paramètre.

Deux solutions reposent sur cette idée : les **sémaphores** et les **moniteurs**.

### Les sémaphores

Dijkstra a introduit les sémaphores en 1965. Un sémaphore est formé d'un **compteur entier** et d'une **file d'attente** de processus bloqués. C'est une extension du verrou : il peut laisser plusieurs processus utiliser une ressource en même temps.

Pense à un distributeur de jetons. Le sémaphore contient un nombre fixe de jetons, fixé à la création. Un processus doit prendre un jeton pour utiliser la ressource et le rend ensuite.

Deux opérations **atomiques** (rien ne peut s'intercaler au milieu) :

- **P** (néerlandais *Proberen*, essayer), aussi appelée `Wait` : prendre un jeton. S'il n'en reste aucun, le processus attend.
- **V** (néerlandais *Verhogen*, incrémenter), aussi appelée `Signal` : rendre un jeton et réveiller un processus en attente s'il y en a un.

```c
typedef struct semaphore {
    int E;            /* compteur : valeur initiale = nombre de jetons */
    File_Attente F;   /* file des processus bloqués */
} Semaphore;

void init(Semaphore S, int E0) {
    S.E = E0;
    S.F.Tete = NULL;   /* file vide */
    S.F.Queue = NULL;
}

void P(Semaphore S) {
    S.E = S.E - 1;               /* retirer un jeton */
    if (S.E < 0)                 /* plus aucun jeton ? */
        Bloquer_Processus(S.F);  /* bloquer dans la file */
}

void V(Semaphore S) {
    S.E = S.E + 1;               /* rendre le jeton */
    if (S.E <= 0)                /* quelqu'un encore bloqué ? */
        Extraire_Processus(S.F); /* réveiller un processus */
}
```

Comment lire le compteur :

- `E > 0` : E jetons sont libres.
- `E = 0` : aucun jeton libre, personne n'attend.
- `E < 0` : |E| processus sont bloqués dans la file.

### Exclusion mutuelle avec un sémaphore

On associe à chaque ressource exclusive un sémaphore de valeur initiale **1**. Ainsi, exactement un processus peut faire `Wait` sans se bloquer.

```text
Var S : SHARED semaphore (:= 1)
P1 : Wait(S)   Section critique   Signal(S)
P2 : Wait(S)   Section critique   Signal(S)
```

**Trace avec trois processus et S = 1 :**

| Événement | S.E | Effet |
|---|---|---|
| P1 fait P | 0 | P1 entre |
| P2 fait P | −1 | P2 bloqué |
| P3 fait P | −2 | P3 bloqué |
| P1 fait V | −1 | ≤ 0, donc P2 est réveillé et entre |
| P2 fait V | 0 | ≤ 0, donc P3 est réveillé et entre |
| P3 fait V | 1 | personne n'attend ; retour au départ |

### Producteur–consommateur

Un producteur dépose des éléments dans un tampon de taille N, et un consommateur les retire. Le producteur doit attendre quand le tampon est plein, le consommateur quand il est vide, et un seul des deux peut toucher au tampon à la fois.

Trois sémaphores :

| Sémaphore | Valeur initiale | Signification |
|---|---|---|
| `mutex` | 1 | accès exclusif au tampon |
| `vide` | N | nombre de places libres |
| `plein` | 0 | nombre d'éléments présents |

```c
semaphore mutex = 1, vide = N, plein = 0;

void producteur() {
    while (true) {
        item = produire();
        P(vide);     /* attendre une place libre */
        P(mutex);    /* verrouiller le tampon */
        /* déposer item dans le tampon */
        V(mutex);    /* libérer le tampon */
        V(plein);    /* un élément de plus */
    }
}

void consommateur() {
    while (true) {
        P(plein);    /* attendre un élément */
        P(mutex);
        /* retirer item du tampon */
        V(mutex);
        V(vide);     /* une place libre de plus */
        consommer(item);
    }
}
```

<details><summary>Vérifie-toi : et si le producteur faisait P(mutex) avant P(vide) ?</summary>

Avec un tampon plein, le producteur prendrait `mutex` puis se bloquerait sur `vide`. Le consommateur se bloque alors sur `mutex` et ne peut jamais libérer de place. Les deux attendent pour toujours. Le sémaphore compteur passe donc toujours en premier, le mutex en second.

</details>

### Lecteurs–rédacteurs

Plusieurs lecteurs peuvent lire en même temps, mais un rédacteur a besoin des données pour lui seul.

```c
semaphore mutex_l = 1;   /* protège nb_lecteurs */
semaphore mutex_r = 1;   /* exclusion des rédacteurs ; le premier lecteur le prend */
int nb_lecteurs = 0;

void redacteur() {
    while (true) {
        P(&mutex_r);          /* un seul rédacteur, aucun lecteur */
        ecrire_donnees();
        V(&mutex_r);
    }
}

void lecteur() {
    while (true) {
        P(&mutex_l);
        nb_lecteurs++;
        if (nb_lecteurs == 1) /* le premier lecteur bloque les rédacteurs */
            P(&mutex_r);
        V(&mutex_l);

        lire_donnees();

        P(&mutex_l);
        nb_lecteurs--;
        if (nb_lecteurs == 0) /* le dernier lecteur laisse entrer les rédacteurs */
            V(&mutex_r);
        V(&mutex_l);
    }
}
```

Seul le premier lecteur prend `mutex_r` et seul le dernier le rend. Les lecteurs entre les deux passent librement.

### Les moniteurs

Un **moniteur** est une structure qui regroupe des variables partagées, des procédures et la synchronisation. Un seul processus à la fois peut y être actif. Contrairement aux sémaphores, on n'écrit pas `P` et `V` : le système gère l'exclusion mutuelle automatiquement. Pense à une boîte sécurisée où un processus entre pendant que les autres attendent dehors.

Un moniteur contient :

- des variables partagées ;
- des procédures ;
- des **variables de condition**, avec `wait()` (le processus attend) et `signal()` (réveille un processus en attente).

```c
monitor Compte {
    int solde;
    Condition soldeSuffisant;

    void deposer(int montant) {
        solde = solde + montant;
        soldeSuffisant.signal();   /* réveiller un retrait en attente */
    }

    void retirer(int montant) {
        while (solde < montant)
            soldeSuffisant.wait(); /* attendre un dépôt */
        solde = solde - montant;   /* pas de signal après un retrait */
    }
}
```

### Communication inter-processus (IPC)

Quand un programme est divisé en plusieurs processus, ils doivent parfois se parler ou partager des données. L'**IPC** est l'ensemble des outils du SE qui rendent cela possible, entre père et fils ou entre processus indépendants. C'est plus rapide et mieux contrôlé qu'écrire dans un fichier puis le relire.

Deux familles :

| | Par copie | Par référence |
|---|---|---|
| Principe | les données sont copiées de l'émetteur au récepteur | les processus partagent une zone mémoire |
| Exemples | tube (unidirectionnel), file de messages (bidirectionnelle) | mémoire partagée |
| Avantage | simple, pas de conflit d'accès | très rapide, idéal pour de gros volumes |
| Inconvénient | plus lent pour de gros volumes (copies répétées) | demande une synchronisation explicite (sémaphores, mutex, moniteurs) |

### Les tubes (pipes)

Un **tube** est comme un tuyau : un processus verse des données à un bout, un autre les reçoit à l'autre bout, dans le même ordre (FIFO).

- La communication est **à sens unique** : un processus écrit, un autre lit.
- On l'utilise surtout entre un père et son fils, après `fork()`.
- Aucun fichier temporaire n'est nécessaire, donc c'est plus rapide et sans conflit sur le système de fichiers.

`pipe(fd)` remplit deux descripteurs : `fd[0]` est le bout de **lecture** et `fd[1]` le bout d'**écriture**. Chaque processus ferme le bout qu'il n'utilise pas.

```c
int fd[2];
pipe(fd);
if (fork() == 0) {          /* le fils lit */
    close(fd[1]);           /* l'écriture est inutile ici */
    read(fd[0], buffer, size);
    close(fd[0]);
} else {                    /* le père écrit */
    close(fd[0]);           /* la lecture est inutile ici */
    write(fd[1], data, size);
    close(fd[1]);
}
```

<figure class="fig">
<svg viewBox="0 0 340 172" role="img" aria-label="Un tube du père vers le fils">
<rect class="f-a" x="6" y="4" width="180" height="54" rx="6"/>
<text class="" x="96" y="27.1">Père</text>
<text class="" x="96" y="46.1">write(fd[1])</text>
<path class="f-line" d="M96.0,58.0 L96.0,105.0"/>
<polygon class="f-head" points="96.0,114.0 90.0,103.0 102.0,103.0"/>
<text class="f-s f-ink f-halo" x="110" y="91.0">tube, FIFO</text>
<rect class="f-a" x="6" y="114" width="180" height="54" rx="6"/>
<text class="" x="96" y="137.1">Fils</text>
<text class="" x="96" y="156.1">read(fd[0])</text>
</svg>
</figure>

Le tube doit être créé **avant** `fork()`, pour que le fils hérite des deux descripteurs.

<details><summary>Vérifie-toi : S.E = −2. Combien de processus sont bloqués sur S ?</summary>

Deux. Un compteur négatif −k veut dire que k processus attendent dans la file.

</details>

### Graphes de précédence avec des sémaphores

Un **graphe de précédence** dit quelle tâche doit finir avant quelle autre. Une flèche T1 → T2 veut dire « T2 ne démarre qu'après la fin de T1 ».

Pour le construire avec des sémaphores :

1. Donne à chaque flèche son propre sémaphore, qui démarre à **0**.
2. À la fin d'une tâche, fais un V pour chaque flèche qui en part.
3. Au début d'une tâche, fais un P pour chaque flèche qui y arrive.

Une tâche où arrivent deux flèches fait **deux** P, un par sémaphore. Avec un seul sémaphore partagé et un seul P, elle démarrerait dès la fin du premier prédécesseur.

### Rendez-vous : deux processus s'attendent

Parfois A et B doivent tous les deux finir une première partie avant que l'un commence sa seconde partie. On utilise deux sémaphores à 0, `arriveA` et `arriveB`.

```text
Var arriveA, arriveB : SHARED semaphore (:= 0)
A : partie_a1   V(arriveA)   P(arriveB)   partie_a2
B : partie_b1   V(arriveB)   P(arriveA)   partie_b2
```

Chacun annonce son arrivée avec V **avant** d'attendre avec P. Si les deux faisaient P d'abord, chacun attendrait un V qui ne vient jamais : un interblocage.

### Tubes : fin de fichier et dup2()

`read()` sur un tube renvoie le nombre d'octets lus. Il renvoie **0** (fin de fichier) seulement quand le tube est vide **et** que tous les bouts d'écriture sont fermés, dans tous les processus.

Donc un lecteur qui garde un bout d'écriture ouvert, ou un père qui oublie de le fermer, attend pour toujours. C'est la raison principale de fermer les bouts inutiles.

`dup2(ancien, nouveau)` fait pointer le descripteur `nouveau` au même endroit que `ancien`. Grâce à lui, un tube peut remplacer la sortie standard (1) ou l'entrée standard (0) d'un programme lancé avec exec. C'est ainsi que le shell exécute `ls / | wc -l` :

```c
int fd[2];
pipe(fd);
if (fork() == 0) {             /* premier fils : ls */
    close(fd[0]);
    dup2(fd[1], 1);            /* sortie standard -> tube */
    close(fd[1]);
    execlp("ls", "ls", "/", NULL);
    perror("execlp ls");
    exit(1);
}
if (fork() == 0) {             /* second fils : wc -l */
    close(fd[1]);
    dup2(fd[0], 0);            /* entrée standard <- tube */
    close(fd[0]);
    execlp("wc", "wc", "-l", NULL);
    perror("execlp wc");
    exit(1);
}
close(fd[0]);                  /* le père n'utilise aucun bout */
close(fd[1]);
wait(NULL);
wait(NULL);
```

Une vraie exécution a affiché le même nombre que `ls / | wc -l` tapé dans un shell. Sans les deux `close` du père, `wc` ne voyait jamais la fin de fichier et le programme restait bloqué.

<details><summary>Vérifie-toi : deux flèches arrivent sur une tâche. Combien de P fait-elle ?</summary>

Deux, un sur le sémaphore de chaque flèche.

</details>

### Exemple résolu : imposer un ordre avec un sémaphore

**Énoncé** (style examen) : le processus A affiche « 1 » et le processus B affiche « 2 ». Fais en sorte que « 1 » sorte toujours en premier, quel que soit le processus qui démarre.

**Étape 1 : choisir le sémaphore.** B doit attendre un événement que A crée. Prends un sémaphore `S` qui compte « A a fini d'afficher ».

**Étape 2 : choisir sa valeur initiale.** Au départ l'événement n'a pas eu lieu, donc `S = 0`. Un P dessus bloquera.

**Étape 3 : placer P et V.**

```text
Var S : SHARED semaphore (:= 0)
A : print("1")    V(S)
B : P(S)          print("2")
```

**Étape 4 : suivre le cas où B démarre en premier.** B fait P(S) : S.E devient −1, qui est < 0, donc B est bloqué. A affiche « 1 », puis V(S) : S.E devient 0, qui est ≤ 0, donc B est réveillé. B affiche « 2 ».

**Vérifie le résultat.** Si A démarre en premier, A affiche « 1 » et V(S) met S à 1. Ensuite le P(S) de B le ramène à 0, qui n'est pas < 0, donc B passe et affiche « 2 ». Les deux ordres de départ donnent « 1 » puis « 2 ».

### Exemple résolu : un graphe de précédence

**Énoncé** (style examen) : cinq tâches suivent ces règles. T2 et T3 démarrent après T1. T4 démarre après T2 et T3. T5 démarre après T3. Écris chaque processus avec des sémaphores.

```mermaid
flowchart LR
  T1 --> T2
  T1 --> T3
  T2 --> T4
  T3 --> T4
  T3 --> T5
```
<p class="caption">Cinq tâches et cinq flèches : un sémaphore par flèche.</p>

**Étape 1 : un sémaphore par flèche.** Cinq flèches donnent `s12`, `s13`, `s24`, `s34` et `s35`, tous à 0.

**Étape 2 : V à la fin de chaque tâche.** De T1 partent deux flèches : `V(s12)` et `V(s13)`. T2 fait `V(s24)`. T3 fait `V(s34)` et `V(s35)`.

**Étape 3 : P au début de chaque tâche.** T2 fait `P(s12)`, T3 fait `P(s13)`, T5 fait `P(s35)`. Deux flèches arrivent sur T4, donc il fait `P(s24)` et `P(s34)`.

```text
Var s12, s13, s24, s34, s35 : SHARED semaphore (:= 0)
T1 :                  tache1   V(s12)   V(s13)
T2 : P(s12)           tache2   V(s24)
T3 : P(s13)           tache3   V(s34)   V(s35)
T4 : P(s24) P(s34)    tache4
T5 : P(s35)           tache5
```

**Étape 4 : trace avec T4 en premier.** T4 fait P(s24) : −1, donc T4 dort. T1 s'exécute, puis V(s12) et V(s13) les mettent à 1. T3 passe P(s13), s'exécute, et met s34 et s35 à 1. T2 passe P(s12), s'exécute, et V(s24) le ramène à 0, qui est ≤ 0, donc T4 se réveille. T4 passe P(s34) et s'exécute. T5 passe P(s35).

**Vérifie le résultat.** Essayer tous les entrelacements possibles avec un petit programme a donné exactement 5 ordres de fin, tous permis par le graphe : T1 T2 T3 T4 T5, T1 T2 T3 T5 T4, T1 T3 T2 T4 T5, T1 T3 T2 T5 T4 et T1 T3 T5 T2 T4.

### Erreurs fréquentes

- **Initialiser à 0 un sémaphore d'exclusion mutuelle.** Le premier P bloque alors et personne n'entre jamais. Mets 1.
- **Initialiser à 1 un sémaphore d'ordre.** Le processus qui doit attendre passe tout de suite. Mets 0 quand l'événement n'a pas encore eu lieu.
- **Inverser P(vide) et P(mutex) dans le producteur.** Avec un tampon plein, le producteur garde le mutex en dormant, et le consommateur ne peut jamais entrer : les deux attendent pour toujours.
- **Lire un compteur négatif comme une erreur.** −k veut juste dire que k processus sont bloqués.
- **Écrire P et V dans un moniteur.** Le moniteur assure l'exclusion mutuelle tout seul ; tu utilises seulement `wait()` et `signal()` sur les variables condition.
- **Confondre les bouts du tube.** `fd[0]` lit et `fd[1]` écrit. Crée le tube avant `fork()`, et ferme le bout que tu n'utilises pas.
- **Un seul sémaphore et un seul P pour une tâche à deux prédécesseurs.** La tâche démarre dès que le premier finit. Utilise un sémaphore par flèche, ou deux P.
- **Faire P avant V dans un rendez-vous.** Chaque processus attend le V de l'autre, donc les deux attendent pour toujours.
- **Laisser un bout d'écriture d'un tube ouvert.** `read()` ne renvoie jamais 0, donc le lecteur attend pour toujours.

### En une phrase

Un sémaphore est un compteur avec une file : P prend un jeton ou s'endort, et V en rend un et réveille un dormeur.

## Learn (beginner)

### Ce que tu sauras faire

- Suivre la valeur d'un sémaphore et dire qui est bloqué après chaque P et V.
- Choisir la valeur initiale d'un sémaphore pour l'exclusion mutuelle et pour l'ordre.
- Expliquer les trois sémaphores du producteur-consommateur et pourquoi leur ordre compte.
- Dire ce qu'un moniteur fait pour toi que les sémaphores ne font pas.
- Écrire un tube entre un père et son fils.
- Traduire un graphe de précédence en sémaphores, et relier deux programmes avec un tube et `dup2()`.

### Étape 1 : attendre sans boucler

Dans la leçon précédente, un processus qui ne pouvait pas entrer en section critique bouclait en testant une variable. Ça gaspille le processeur. Mieux vaut **dormir** : le système retire le processus du processeur et le réveille quand la section est libre.

Deux opérations de base font ça : `SLEEP` bloque l'appelant, et `WAKEUP(p)` réveille le processus `p`. Pense à une salle d'attente chez le médecin : les patients s'assoient et on les appelle, au lieu de frapper à la porte encore et encore.

<details><summary>Essaie : un processus endormi utilise-t-il le processeur ?</summary>

Non. Il reste bloqué et n'utilise aucun temps processeur tant qu'un autre processus ne le réveille pas.

</details>

### Étape 2 : un sémaphore, c'est un compteur et une file

Un **sémaphore** contient deux choses : un compteur entier `E` et une file `F` de processus bloqués. Pense à une boîte de jetons à l'entrée d'un parking. `E` commence au nombre de places libres.

Deux opérations, chacune faite d'un seul coup sans rien au milieu (**atomiques**) :

- **P** (aussi appelée Wait) : prendre un jeton. On retire 1 à `E`. Si `E` est maintenant sous 0, le processus est bloqué dans la file.
- **V** (aussi appelée Signal) : rendre un jeton. On ajoute 1 à `E`. Si `E` vaut maintenant 0 ou moins, quelqu'un attendait, donc un processus sort de la file et continue.

Comment lire `E` :

| Valeur de E | Sens |
|---|---|
| E > 0 | E jetons sont libres |
| E = 0 | aucun jeton libre, personne n'attend |
| E < 0 | −E processus sont bloqués |

<details><summary>Essaie : E = 0 et un processus fait P. Que se passe-t-il ?</summary>

E devient −1, qui est sous 0, donc le processus est bloqué. Un processus attend maintenant dans la file.

</details>

### Étape 3 : suivre P et V

Les examens demandent de suivre un sémaphore pas à pas. Commence avec S = 1 et trois processus :

| Opération | S.E après | Règle utilisée | Qui est bloqué |
|---|---|---|---|
| P1 fait P | 0 | pas < 0, passe | personne |
| P2 fait P | −1 | < 0, bloque | P2 |
| P3 fait P | −2 | < 0, bloque | P2, P3 |
| P1 fait V | −1 | ≤ 0, réveille P2 | P3 |
| P2 fait V | 0 | ≤ 0, réveille P3 | personne |
| P3 fait V | 1 | > 0, personne à réveiller | personne |

Ligne par ligne, applique la règle : P retire et bloque sous 0, V ajoute et réveille à 0 ou moins. Le compteur finit là où il a commencé.

<details><summary>Essaie : S = 2. A, B et C font P dans cet ordre. Qui est bloqué ?</summary>

A donne 1, B donne 0, C donne −1. Seul C est bloqué.

</details>

### Étape 4 : l'exclusion mutuelle avec S = 1

Pour protéger une section critique, donne-lui un sémaphore avec **un** jeton, donc `S = 1`. Chaque processus fait P avant la section et V après.

```text
Var S : SHARED semaphore (:= 1)
Pi : P(S)   section critique   V(S)
```

Le premier processus prend le seul jeton et entre. Tout autre processus qui fait P ne trouve pas de jeton et dort. En sortant, V passe le jeton au suivant. C'est la trace de l'étape 3.

<details><summary>Essaie : que se passe-t-il si S commence à 2 ?</summary>

Deux processus peuvent entrer en même temps, donc la section n'est plus protégée.

</details>

### Étape 5 : imposer un ordre avec S = 0

Parfois, le processus B doit attendre que le processus A ait fait quelque chose. Prends un sémaphore qui commence à **0**, car l'événement n'a pas encore eu lieu.

```text
Var S : SHARED semaphore (:= 0)
A : action_A   V(S)
B : P(S)       action_B
```

Si B arrive en premier, P met S = −1 et B dort. Quand A a fini, V met S = 0 et réveille B. Si A arrive en premier, V met S = 1, et le P de B passe ensuite tout de suite.

```mermaid
sequenceDiagram
  participant B
  participant S as Sémaphore S
  participant A
  B->>S: P(S), S = -1, B dort
  A->>A: action_A
  A->>S: V(S), S = 0
  S->>B: réveille B
  B->>B: action_B
```
<p class="caption">S commence à 0. B démarre en premier mais ne peut faire action_B qu'après le V de A.</p>

<details><summary>Essaie : pour protéger une section on part de 1 ; pour imposer un ordre, on part de combien ?</summary>

0. Le processus qui attend doit bloquer jusqu'à ce que l'autre fasse V.

</details>

### Étape 6 : producteur et consommateur

Un producteur dépose des articles dans un tampon de N places ; un consommateur les retire. Trois règles : le producteur attend quand le tampon est plein, le consommateur attend quand il est vide, et un seul touche au tampon à la fois. Un sémaphore par règle :

| Sémaphore | Départ | Compte |
|---|---|---|
| `vide` | N | les places libres |
| `plein` | 0 | les articles dans le tampon |
| `mutex` | 1 | le droit de toucher au tampon |

```text
producteur : P(vide)  P(mutex)  déposer  V(mutex)  V(plein)
consommateur : P(plein)  P(mutex)  retirer  V(mutex)  V(vide)
```

Ligne par ligne, pour le producteur : attendre une place libre, verrouiller le tampon, déposer l'article, déverrouiller, annoncer un article de plus. Le consommateur fait l'image miroir.

L'ordre compte : prends le sémaphore qui compte (`vide` ou `plein`) **avant** `mutex`. Sinon, un producteur avec un tampon plein dormirait en gardant `mutex`, et le consommateur ne pourrait jamais entrer pour libérer une place.

<details><summary>Essaie : N = 3 et le producteur a fait 3 articles. Combien valent vide et plein ?</summary>

vide = 0 et plein = 3. Un quatrième P(vide) bloquerait le producteur.

</details>

### Étape 7 : lecteurs et rédacteurs

Plusieurs lecteurs peuvent lire ensemble, mais un rédacteur doit être seul. Le premier lecteur qui arrive bloque les rédacteurs, et le dernier lecteur qui part les laisse revenir. Un compteur `nb_lecteurs`, protégé par son propre sémaphore `mutex_l`, dit qui est le premier et qui est le dernier.

<details><summary>Essaie : trois lecteurs lisent. Un rédacteur peut-il entrer ?</summary>

Non. Le premier lecteur a pris `mutex_r`, et seul le dernier lecteur qui sort le rend.

</details>

### Étape 8 : les moniteurs

Avec les sémaphores, un seul V oublié bloque tout. Un **moniteur** évite ça. C'est une boîte qui contient les variables partagées et les procédures qui les utilisent, et un seul processus peut être dedans à la fois. Le système fait le verrouillage pour toi, donc tu n'écris jamais P ou V.

Pour attendre une condition dans un moniteur, tu utilises une **variable condition** : `x.wait()` fait dormir le processus, et `x.signal()` réveille un processus qui attend sur `x`. Dans l'exemple du cours, `retirer` attend sur `soldeSuffisant` tant que le solde est trop bas, et `deposer` appelle `soldeSuffisant.signal()`.

<details><summary>Essaie : qui gère l'exclusion mutuelle dans un moniteur ?</summary>

Le système, automatiquement. Le programmeur écrit seulement `wait()` et `signal()` sur les variables condition.

</details>

### Étape 9 : les tubes transportent des données entre processus

Les sémaphores ne font que synchroniser. Pour envoyer des données, les processus utilisent l'**IPC** (communication inter-processus). La plus simple est le **tube** : un conduit à sens unique où un processus écrit à un bout et un autre lit à l'autre bout, dans le même ordre.

```c
int fd[2];
char buf[20];
pipe(fd);
if (fork() == 0) {
    close(fd[1]);
    int n = read(fd[0], buf, sizeof(buf) - 1);
    buf[n] = '\0';
    printf("child read: %s\n", buf);
    close(fd[0]);
} else {
    close(fd[0]);
    write(fd[1], "salut", 5);
    close(fd[1]);
    wait(NULL);
    printf("parent: done\n");
}
```

Ligne par ligne : `pipe(fd)` crée le tube, avec `fd[0]` pour lire et `fd[1]` pour écrire. Il est créé **avant** `fork()`, pour que le fils hérite des deux bouts. Le fils ferme le bout d'écriture et lit. Le père ferme le bout de lecture, écrit 5 octets, ferme, puis attend. Vraie sortie :

```text
child read: salut
parent: done
```

Un tube fonctionne **par copie**. La mémoire partagée fonctionne **par référence** : elle est plus rapide pour de grosses données mais demande des sémaphores pour rester sûre.

<details><summary>Essaie : et si le tube est créé après fork() ?</summary>

Le père et le fils créent chacun leur propre tube séparé, donc ils ne peuvent pas se parler.

</details>

### Étape 10 : un sémaphore par flèche

Dans un graphe de précédence, une flèche A → B veut dire « B attend A ». Donne à chaque flèche un sémaphore à 0. A fait V dessus à sa fin ; B fait P dessus à son début.

Une tâche où arrivent deux flèches fait deux P. Une tâche d'où partent deux flèches fait deux V.

<details><summary>Essaie : T3 doit attendre T1 et T2. Par quoi T3 commence-t-il ?</summary>

`P(s13)` et `P(s23)` : un P pour chaque flèche qui arrive sur T3.

</details>

### Étape 11 : dup2 branche un tube sur un programme

`ls` écrit sur sa sortie standard, le descripteur 1. `wc` lit son entrée standard, le descripteur 0. `dup2(fd[1], 1)` envoie le descripteur 1 dans le tube, et `dup2(fd[0], 0)` fait lire le descripteur 0 depuis le tube. Ensuite exec lance le programme, qui utilise le tube sans le savoir.

Ferme tous les bouts que tu n'utilises pas. Le lecteur reçoit la fin de fichier (`read` renvoie 0) seulement quand tous les bouts d'écriture sont fermés.

<details><summary>Essaie : quel appel fait écrire printf dans le tube ?</summary>

`dup2(fd[1], 1)`. Après lui, le descripteur 1, la sortie standard, est le bout d'écriture du tube.

</details>

### Méthode pour l'examen : suivre un sémaphore

1. Écris la valeur de départ de E.
2. Pour chaque P : E = E − 1. Si E < 0, le processus est bloqué ; ajoute-le à la file.
3. Pour chaque V : E = E + 1. Si E ≤ 0, réveille le premier processus de la file.
4. Après chaque ligne, écris E et la liste des processus bloqués dans un tableau.

### Méthode pour l'examen : synchroniser avec des sémaphores

1. Liste les règles : « un seul à la fois », « B après A », « attendre si plein », « attendre si vide ».
2. Donne un sémaphore à chaque règle.
3. Choisis la valeur de départ : 1 pour « un seul à la fois », 0 pour « attendre un événement », N pour « N places ».
4. Mets P là où un processus doit attendre, et V là où il libère ou annonce quelque chose.
5. Prends les sémaphores qui comptent avant le mutex.
6. Vérifie avec une trace qui commence par le « mauvais » processus.

### Méthode pour l'examen : du graphe de précédence aux sémaphores

1. Dessine le graphe et nomme chaque flèche.
2. Donne à chaque flèche un sémaphore, tous à 0.
3. À la fin de chaque tâche, écris un V par flèche qui en part.
4. Au début de chaque tâche, écris un P par flèche qui y arrive.
5. Vérifie avec une trace où une tâche qui doit attendre démarre en premier.

### Exercice type examen, résolu lentement

**Exercice.** Trois processus : A affiche « a », B affiche « b », C affiche « c ». La sortie doit toujours être « abc », quel que soit l'ordre de départ. Écris la solution avec des sémaphores.

1. **Règles.** B doit attendre A. C doit attendre B. Deux règles, donc deux sémaphores : `SAB` et `SBC`.
2. **Valeurs de départ.** Au départ aucun des deux événements n'a eu lieu, donc les deux commencent à 0.
3. **A.** A n'attend rien : `print("a")`, puis `V(SAB)` pour libérer B.
4. **B.** `P(SAB)` pour attendre A, puis `print("b")`, puis `V(SBC)` pour libérer C.
5. **C.** `P(SBC)` pour attendre B, puis `print("c")`.

```text
Var SAB, SBC : SHARED semaphore (:= 0)
A : print("a")   V(SAB)
B : P(SAB)       print("b")   V(SBC)
C : P(SBC)       print("c")
```

6. **Vérifie avec C en premier.** C fait P(SBC) : −1, C dort. B fait P(SAB) : −1, B dort. A affiche « a », V(SAB) réveille B. B affiche « b », V(SBC) réveille C. C affiche « c ». La sortie est « abc ».

### Deuxième exercice type examen : un rendez-vous

**Exercice.** Le processus A exécute `a1` puis `a2`. Le processus B exécute `b1` puis `b2`. Ni `a2` ni `b2` ne peut démarrer avant que `a1` et `b1` soient finis. Écris la solution avec des sémaphores.

1. **Règles.** `a2` attend `b1`, et `b2` attend `a1`. Deux règles, donc deux sémaphores : `arriveA` (a1 est fini) et `arriveB` (b1 est fini), tous les deux à 0.
2. **A.** `a1`, puis `V(arriveA)` pour l'annoncer, puis `P(arriveB)` pour attendre B, puis `a2`.
3. **B.** `b1`, puis `V(arriveB)`, puis `P(arriveA)`, puis `b2`.

```text
Var arriveA, arriveB : SHARED semaphore (:= 0)
A : a1   V(arriveA)   P(arriveB)   a2
B : b1   V(arriveB)   P(arriveA)   b2
```

4. **Vérifie avec A en premier.** A fait a1, et V(arriveA) donne 1. P(arriveB) donne −1, donc A dort. B fait b1, et V(arriveB) donne 0, qui est ≤ 0, donc A se réveille. Le P(arriveA) de B donne 0, donc B passe. Les deux exécutent leur seconde partie.
5. **Pourquoi V avant P.** Si les deux faisaient P d'abord, les deux dormiraient à −1 et personne n'atteindrait un V : un interblocage.

**Réponse :** chaque processus fait V sur son propre sémaphore, puis P sur celui de l'autre.

### À retenir

- P : E − 1, bloque si E < 0. V : E + 1, réveille un processus si E ≤ 0.
- E = −k veut dire que k processus sont bloqués.
- Départ à 1 pour l'exclusion mutuelle, 0 pour attendre un événement, N pour N places.
- Producteur-consommateur : vide = N, plein = 0, mutex = 1 ; le sémaphore qui compte avant le mutex.
- Un moniteur verrouille pour toi ; tu utilises seulement wait() et signal().
- Tube : fd[0] lit, fd[1] écrit, créé avant fork().
- Graphe de précédence : un sémaphore à 0 par flèche ; V à la fin de la tâche de départ, P au début de la tâche d'arrivée.
- Rendez-vous : d'abord V sur ton sémaphore, puis P sur celui de l'autre.
- `dup2(fd[1], 1)` envoie la sortie standard dans le tube ; `read()` renvoie 0 seulement quand tous les bouts d'écriture sont fermés.

## Key points

- Attente non active : SLEEP bloque, WAKEUP réveille. Les sémaphores et les moniteurs l'utilisent.
- Un sémaphore est un compteur plus une file. P décrémente et bloque si < 0 ; V incrémente et réveille si ≤ 0.
- Un compteur négatif −k signifie que k processus sont bloqués.
- Exclusion mutuelle : un sémaphore initialisé à 1 autour de chaque section critique.
- Producteur–consommateur : mutex = 1, vide = N, plein = 0 ; prendre le sémaphore compteur avant le mutex.
- Lecteurs–rédacteurs : le premier lecteur bloque les rédacteurs, le dernier les laisse entrer.
- Un moniteur assure l'exclusion mutuelle automatiquement ; les variables de condition utilisent wait() et signal().
- IPC par copie (tube, file de messages) ou par référence (mémoire partagée, demande une synchronisation).
- Tube : fd[0] lit, fd[1] écrit ; sens unique, FIFO ; à créer avant fork().
- Graphe de précédence : un sémaphore à 0 par flèche, V après la tâche de départ, P avant la tâche d'arrivée.
- `dup2()` branche un tube sur l'entrée ou la sortie standard avant exec ; ferme tous les bouts inutiles, sinon le lecteur ne voit jamais la fin de fichier.

## Cards

Q: Quelles sont les deux parties d'un sémaphore ?
A: Un compteur entier et une file d'attente de processus bloqués.

Q: Que fait P ?
A: Décrémente le compteur. S'il devient négatif, le processus est bloqué dans la file.

Q: Que fait V ?
A: Incrémente le compteur. S'il est encore ≤ 0, il réveille un processus bloqué.

Q: Un sémaphore vaut −2. Ce qui signifie ?
A: Aucun jeton n'est libre et deux processus sont bloqués.

Q: Valeur initiale d'un sémaphore pour l'exclusion mutuelle ?
A: 1, pour qu'exactement un processus passe Wait sans se bloquer.

Q: Sémaphores du producteur–consommateur et leurs valeurs initiales ?
A: mutex = 1 (accès au tampon), vide = N (places libres), plein = 0 (éléments présents).

Q: Pourquoi P(vide) avant P(mutex) dans le producteur ?
A: Sinon un producteur pourrait garder mutex en attendant sur un tampon plein, et le consommateur ne pourrait jamais obtenir mutex pour libérer une place.

Q: Chez les lecteurs–rédacteurs, qui prend et libère mutex_r côté lecteurs ?
A: Le premier lecteur le prend ; le dernier lecteur le libère.

Q: Différence principale entre un moniteur et un sémaphore ?
A: Dans un moniteur, l'exclusion mutuelle est automatique ; on n'écrit pas P et V.

Q: À quoi servent les variables de condition ?
A: Dans un moniteur, wait() fait attendre un processus et signal() en réveille un.

Q: IPC par copie ou par référence ?
A: Par copie (tube, file de messages) : simple mais lent pour de gros volumes. Par référence (mémoire partagée) : rapide mais demande une synchronisation.

Q: Quel bout d'un tube est fd[0] ?
A: Le bout de lecture. fd[1] est le bout d'écriture.

Q: Pourquoi créer le tube avant fork() ?
A: Pour que le fils hérite des deux descripteurs et utilise le même tube.

Q: Comment traduire un graphe de précédence en sémaphores ?
A: Un sémaphore à 0 par flèche. Chaque tâche fait un V par flèche qui en part à sa fin, et un P par flèche qui y arrive à son début.

Q: Comment deux processus s'attendent-ils (rendez-vous) ?
A: Deux sémaphores à 0. Chaque processus fait V sur le sien, puis P sur celui de l'autre. Avec P d'abord chez les deux, ils s'interbloqueraient.

Q: Quand read() sur un tube renvoie-t-il 0 ?
A: Quand le tube est vide et que tous les bouts d'écriture sont fermés, dans tous les processus. Cela veut dire fin de fichier.

Q: Que fait dup2(fd[1], 1) ?
A: Il fait pointer le descripteur 1, la sortie standard, vers le bout d'écriture du tube. Un programme lancé ensuite avec exec écrit dans le tube.

## Quiz

### S.E = 0. Un processus fait P(S). Alors :
- [ ] Il entre, S.E = 0
- [x] Il est bloqué, S.E = −1
- [ ] Il entre, S.E = −1
> P décrémente d'abord ; −1 < 0 donc le processus se bloque.

### Valeur initiale de `vide` pour un producteur–consommateur avec un tampon de taille 5 :
- [ ] 0
- [ ] 1
- [x] 5
> vide compte les places libres ; le tampon commence vide.

### Qui réveille un processus bloqué sur un sémaphore ?
- [x] Un processus qui fait V sur le même sémaphore
- [ ] Le processus bloqué lui-même, en testant
- [ ] L'interruption horloge
> L'attente n'est pas active ; V extrait un processus de la file.

### Dans un moniteur, l'exclusion mutuelle est :
- [ ] Écrite avec P et V par le programmeur
- [x] Gérée automatiquement
- [ ] Non garantie
> Un seul processus peut être actif dans le moniteur.

### Un tube est :
- [x] Unidirectionnel et FIFO
- [ ] Bidirectionnel et FIFO
- [ ] Unidirectionnel et LIFO
> Un processus écrit dans fd[1], un autre lit dans fd[0].

### Quelle IPC demande une synchronisation explicite ?
- [ ] Le tube
- [ ] La file de messages
- [x] La mémoire partagée
> Les processus lisent et écrivent directement dans la même mémoire.

### T4 doit attendre T2 et T3. Les deux font V(s4) à leur fin. T4 doit commencer par :
- [ ] P(s4)
- [x] P(s4) deux fois
- [ ] V(s4)
> Avec un seul P, T4 pourrait démarrer après un seul des deux.

### Dans `ls | wc -l`, le père oublie de fermer fd[1]. Que se passe-t-il ?
- [ ] ls échoue
- [ ] wc affiche 0
- [x] wc attend pour toujours
> Un bout d'écriture est encore ouvert, donc read() ne renvoie jamais 0 et wc ne voit jamais la fin de son entrée.

## Practice

1. Un sémaphore S vaut 2 au départ. Les processus A, B, C, D font chacun P(S) dans cet ordre, puis A et B font V(S). Donne S.E après chaque opération et dis qui est bloqué.
   <details><summary>Solution</summary>

   A : P donne 1, A entre. B : P donne 0, B entre. C : P donne −1, C bloqué. D : P donne −2, D bloqué. A : V donne −1, qui est ≤ 0, donc C est réveillé. B : V donne 0, qui est ≤ 0, donc D est réveillé. Maintenant C et D sont dedans et personne n'est bloqué.

   </details>

2. Écris un programme où le père envoie la chaîne « bonjour » à son fils par un tube et le fils l'affiche.
   <details><summary>Solution</summary>

   ```c
   #include <stdio.h>
   #include <string.h>
   #include <unistd.h>
   #include <sys/wait.h>

   int main(void) {
       int fd[2];
       char buffer[32];
       pipe(fd);                       /* avant fork */
       if (fork() == 0) {              /* le fils lit */
           close(fd[1]);
           int n = read(fd[0], buffer, sizeof(buffer) - 1);
           buffer[n] = '\0';
           printf("Reçu : %s\n", buffer);
           close(fd[0]);
       } else {                        /* le père écrit */
           close(fd[0]);
           write(fd[1], "bonjour", strlen("bonjour"));
           close(fd[1]);
           wait(NULL);
       }
       return 0;
   }
   ```

   </details>

3. Avec N = 2, le producteur fabrique trois éléments avant que le consommateur ne s'exécute. Suis `vide` et `plein`. Où le producteur s'arrête-t-il ?
   <details><summary>Solution</summary>

   Départ : vide = 2, plein = 0. Élément 1 : vide 1, plein 1. Élément 2 : vide 0, plein 2. Élément 3 : P(vide) donne vide −1, donc le producteur se bloque. Quand le consommateur retire un élément, V(vide) ramène vide à 0 et réveille le producteur.

   </details>

4. Écris un programme qui exécute `ls / | wc -l` avec un tube, deux fils, `dup2()` et `execlp()`.
   <details><summary>Solution</summary>

   ```c
   #include <stdio.h>
   #include <stdlib.h>
   #include <unistd.h>
   #include <sys/wait.h>

   int main(void) {
       int fd[2];
       pipe(fd);
       if (fork() == 0) {             /* premier fils : ls */
           close(fd[0]);
           dup2(fd[1], 1);            /* sortie standard -> tube */
           close(fd[1]);
           execlp("ls", "ls", "/", NULL);
           perror("execlp ls");
           exit(1);
       }
       if (fork() == 0) {             /* second fils : wc -l */
           close(fd[1]);
           dup2(fd[0], 0);            /* entrée standard <- tube */
           close(fd[0]);
           execlp("wc", "wc", "-l", NULL);
           perror("execlp wc");
           exit(1);
       }
       close(fd[0]);                  /* le père n'utilise aucun bout */
       close(fd[1]);
       wait(NULL);
       wait(NULL);
       return 0;
   }
   ```

   Le père doit fermer les deux bouts. S'il garde `fd[1]` ouvert, `wc` ne reçoit jamais la fin de fichier et le programme reste bloqué.

   </details>

5. Écris les sémaphores pour quatre tâches : T2 et T3 démarrent après T1, et T4 démarre après T2 et T3.
   <details><summary>Solution</summary>

   Quatre flèches, donc quatre sémaphores à 0 : `s12`, `s13`, `s24`, `s34`.

   ```text
   T1 :                  tache1   V(s12)   V(s13)
   T2 : P(s12)           tache2   V(s24)
   T3 : P(s13)           tache3   V(s34)
   T4 : P(s24) P(s34)    tache4
   ```

   T4 fait deux P, un pour chaque flèche qui arrive sur lui.

   </details>
