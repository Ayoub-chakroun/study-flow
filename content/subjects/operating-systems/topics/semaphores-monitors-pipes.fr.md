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
