---
id: system-calls-processes
title: Appels système et processus (chapitre 1)
lang: fr
---

## Learn

### Mode noyau et mode utilisateur

Le processeur fonctionne en deux modes. En **mode noyau**, le code peut tout faire : accéder au matériel, à toute la mémoire, à toutes les instructions. En **mode utilisateur**, un programme est limité à sa propre mémoire et aux instructions sans danger.

Un programme normal s'exécute en mode utilisateur. Quand il a besoin de quelque chose que seul le noyau peut faire, comme lire un fichier ou créer un processus, il fait un **appel système**. Le processeur passe en mode noyau, le noyau fait le travail, puis le programme reprend en mode utilisateur.

<figure class="fig">
<svg viewBox="0 0 340 192" role="img" aria-label="Un appel système passe du mode utilisateur au mode noyau et revient">
<rect class="f-a" x="3" y="2" width="164" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="85" y="21.7">Programme</text>
<text class="f-xs" x="85" y="37.7">mode utilisateur</text>
<rect class="f-a" x="173" y="2" width="164" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="255" y="21.7">Noyau</text>
<text class="f-xs" x="255" y="37.7">mode noyau</text>
<path class="f-conn f-dash" d="M85,48 V190 M255,48 V190"/>
<text class="f-s f-ink f-halo" x="170" y="79.0">appel système, ex.</text>
<text class="f-s f-ink f-halo" x="170" y="96.0">fork(), open()</text>
<path class="f-line" d="M85,108 L245.0,108"/>
<polygon class="f-head" points="253.0,108 242.0,102 242.0,114"/>
<text class="f-s f-ink f-halo" x="170" y="139.0">résultat, retour en mode</text>
<text class="f-s f-ink f-halo" x="170" y="156.0">utilisateur</text>
<path class="f-line f-dash" d="M255,168 L95.0,168"/>
<polygon class="f-head" points="87.0,168 98.0,162 98.0,174"/>
</svg>
</figure>

### PID, PPID et GID

Chaque processus Linux a des identifiants :

- **PID** (Process ID) : son numéro unique. On le lit avec `getpid()`.
- **PPID** (Parent PID) : le PID du processus qui l'a créé. On le lit avec `getppid()`.
- **GID** (Group ID) : le groupe de processus auquel il appartient. Deux processus ayant le même PPID sont en général dans le même groupe.

### Créer un processus : fork()

Le shell crée un nouveau processus à chaque commande tapée. Il le fait en deux étapes : `fork()` clone le processus courant, puis `exec()` remplace le code du clone par la commande.

```c
#include <unistd.h>
#include <sys/types.h>
pid_t fork(void);
```

`fork()` ne prend aucun paramètre. Il crée une copie quasi conforme du processus appelant. Après l'appel, **deux** processus exécutent la ligne suivante en parallèle : le père et le nouveau fils.

C'est la valeur de retour qui permet à chacun de savoir qui il est :

| Valeur de retour | Où |
|---|---|
| `0` | dans le fils |
| `> 0` (le PID du fils) | dans le père |
| `-1` | erreur, aucun fils créé (`errno` est positionné) |

`fork()` échoue quand le nombre maximal de processus (de l'utilisateur ou du système) est atteint, ou quand le noyau ne peut pas allouer assez de mémoire.

```c
pid_t nouv_pid = fork();
if (nouv_pid == -1) {
    printf("Erreur de création\n");
} else if (nouv_pid == 0) {          /* fils */
    printf("Je suis le fils: pid=%d\n", getpid());
    printf("Mon père: ppid=%d\n", getppid());
} else {                             /* père */
    printf("Je suis le père: pid=%d\n", getpid());
    printf("Mon fils: %d\n", nouv_pid);
}
```

Un père peut appeler `fork()` plusieurs fois, et un fils peut lui aussi faire `fork()`. Cela construit un **arbre de processus**. La commande `pstree` l'affiche.

<details><summary>Vérifie-toi : combien de processus après <code>fork(); fork();</code> ?</summary>

Quatre. Le premier `fork()` donne 2 processus. Les deux exécutent le second `fork()`, donc chacun se double : 4. En général, n appels à la suite donnent 2ⁿ processus.

</details>

### Copy-on-write

Recopier toute la mémoire du père à chaque `fork()` serait lent. Linux utilise plutôt le **copy-on-write** (COW, copie à l'écriture) :

1. Après `fork()`, père et fils partagent la même mémoire physique.
2. Tant qu'ils ne font que lire, rien n'est copié.
3. À la première écriture dans une page, seule cette page est dupliquée.
4. Résultat : un gain considérable en temps et en mémoire.

### Remplacer le programme : execve() et ses variantes

`execve()` remplace le programme du processus courant par un autre programme. Le PID reste le même ; le code, les données et la pile sont nouveaux.

```c
#include <unistd.h>
int execve(const char *filename, char **argv, char **envp);
```

- `filename` : chemin du fichier exécutable.
- `argv` : le tableau d'arguments, terminé par `NULL`.
- `envp` : les variables d'environnement, terminées par `NULL`.

> Si `execve()` réussit, il **ne revient jamais**. Une ligne placée après ne s'exécute que s'il a échoué.

`execve()` est le véritable appel système. Les autres variantes sont des fonctions de bibliothèque construites dessus :

| Fonction | Arguments donnés en | Cherche dans `PATH` ? | Environnement |
|---|---|---|---|
| `execl` | liste | non | hérité |
| `execlp` | liste | oui | hérité |
| `execle` | liste | non | fourni |
| `execv` | tableau (vecteur) | non | hérité |
| `execvp` | tableau | oui | hérité |
| `execve` | tableau | non | fourni |

Astuce : **l** = liste, **v** = vecteur, **p** = PATH, **e** = environnement.

Pourquoi combiner `fork()` et `exec()` ? Si le shell appelait `exec()` lui-même, il serait remplacé et disparaîtrait. Il fait donc d'abord un fork, et seul le fils appelle `exec()`.

```c
if (fork() == 0) {
    execl("/bin/ls", "ls", "-l", NULL);
    /* jamais atteint si execl réussit */
}
```

### Attendre un fils : wait()

`wait()` suspend le père jusqu'à ce qu'un de ses fils se termine. Il renvoie le PID du fils terminé et remplit un entier de statut.

<figure class="fig">
<svg viewBox="0 0 340 271" role="img" aria-label="fork, wait et exit entre père, fils et noyau">
<rect class="f-a" x="3" y="2" width="107" height="30" rx="4"/>
<text class="f-s f-ink f-b" x="57" y="21.7">Père</text>
<rect class="f-a" x="116" y="2" width="107" height="30" rx="4"/>
<text class="f-s f-ink f-b" x="170" y="21.7">Fils</text>
<rect class="f-a" x="230" y="2" width="107" height="30" rx="4"/>
<text class="f-s f-ink f-b" x="283" y="21.7">Noyau</text>
<path class="f-conn f-dash" d="M57,32 V269 M170,32 V269 M283,32 V269"/>
<text class="f-s f-ink f-halo" x="113" y="63.0">fork()</text>
<path class="f-line" d="M57,75 L160.0,75"/>
<polygon class="f-head" points="168.0,75 157.0,69 157.0,81"/>
<text class="f-s f-ink f-halo" x="170" y="106.0">wait() (père suspendu)</text>
<path class="f-line" d="M57,118 L273.3,118"/>
<polygon class="f-head" points="281.3,118 270.3,112 270.3,124"/>
<text class="f-s f-ink f-halo" x="227" y="149.0">exit(code)</text>
<path class="f-line" d="M170,161 L273.3,161"/>
<polygon class="f-head" points="281.3,161 270.3,155 270.3,167"/>
<text class="f-s f-ink f-halo" x="170" y="192.0">SIGCHLD, père réveillé</text>
<path class="f-line f-dash" d="M283,204 L66.7,204"/>
<polygon class="f-head" points="58.7,204 69.7,198 69.7,210"/>
<text class="f-s f-ink f-halo" x="170" y="235.0">PID et statut récupérés</text>
<path class="f-line f-dash" d="M283,247 L66.7,247"/>
<polygon class="f-head" points="58.7,247 69.7,241 69.7,253"/>
</svg>
</figure>

Le statut est un nombre **codé** qui contient plusieurs informations. On ne le lit jamais directement. Deux macros le décodent :

- `WIFEXITED(status)` : vrai si le fils s'est terminé normalement, avec `exit()` ou un `return` dans `main`. Faux si un signal l'a tué (par exemple SIGKILL ou SIGSEGV). Toujours la tester en premier.
- `WEXITSTATUS(status)` : le vrai code de retour, entre 0 et 255. À utiliser seulement si `WIFEXITED` est vrai.

```c
int status;
pid_t pid_fils = fork();
if (pid_fils == 0) {
    printf("Je suis le fils, mon PID est : %d\n", getpid());
    exit(7);
} else if (pid_fils > 0) {
    wait(&status);
    printf("PID du fils : %d\n", pid_fils);
    if (WIFEXITED(status)) {
        printf("Terminaison normale : OUI\n");
        printf("Code de retour : %d\n", WEXITSTATUS(status));   /* 7 */
    } else {
        printf("Terminaison normale : NON\n");
    }
}
```

### Processus orphelins

Un **orphelin** est un processus dont le père s'est terminé avant lui. Le système le gère automatiquement :

1. Il est adopté par `init` (PID 1).
2. Son PPID devient 1.
3. Il continue à s'exécuter normalement, sans problème de ressources.

### Fichiers : fopen() et open()

Le cours utilise deux niveaux pour les fichiers :

- `FILE *file = fopen("example.txt", "r");` est la bibliothèque C. Elle renvoie un pointeur vers un `FILE`, ou `NULL` si le fichier n'existe pas ou en cas d'erreur.
- `int fd = open("example.txt", O_WRONLY | O_CREAT | O_TRUNC, 0666);` est l'appel système. Il renvoie un descripteur de fichier, un entier. `write(fd, data, n)` envoie ensuite n octets et renvoie le nombre écrit.

Les options signifient : ouvrir en écriture seule, créer le fichier s'il manque, le vider s'il existe. `0666` donne les droits de lecture et d'écriture à tous (avant le umask).

## Key points

- Un appel système fait passer du mode utilisateur au mode noyau pour un travail privilégié.
- `fork()` renvoie 0 dans le fils, le PID du fils dans le père, -1 en cas d'erreur.
- Après `fork()`, père et fils s'exécutent en parallèle ; n forks à la suite donnent 2ⁿ processus.
- Copy-on-write : les pages sont partagées et copiées seulement à la première écriture.
- `exec` remplace le programme, garde le PID et ne revient jamais en cas de succès.
- l = liste, v = vecteur, p = PATH, e = environnement.
- `wait()` bloque le père jusqu'à la fin d'un fils ; décoder avec `WIFEXITED` puis `WEXITSTATUS`.
- Un orphelin est adopté par init (PID 1).

## Cards

Q: Que fait un appel système ?
A: Il permet à un programme en mode utilisateur de demander au noyau un travail privilégié. Le processeur passe en mode noyau, puis revient.

Q: Que sont le PID et le PPID ?
A: Le PID est l'identifiant unique du processus (getpid). Le PPID est le PID de son père (getppid).

Q: Les trois valeurs de retour de fork() ?
A: 0 dans le fils, le PID du fils (> 0) dans le père, -1 en cas d'erreur.

Q: Deux causes d'échec de fork() ?
A: La limite de processus (utilisateur ou système) est atteinte, ou le noyau ne peut pas allouer assez de mémoire.

Q: Combien de processus après trois fork() à la suite ?
A: 2³ = 8.

Q: Qu'est-ce que le copy-on-write ?
A: Après fork, père et fils partagent les pages mémoire ; une page n'est copiée que lorsque l'un d'eux y écrit.

Q: Que devient le PID après exec ?
A: Il reste le même. Seul le programme (code, données, pile) est remplacé.

Q: Quand execve() revient-il ?
A: Seulement s'il échoue. En cas de succès il ne revient jamais.

Q: Différence entre execl et execvp ?
A: execl prend les arguments en liste et demande un chemin complet. execvp prend un tableau et cherche dans PATH.

Q: Pourquoi faire fork avant exec dans un shell ?
A: Sinon exec remplacerait le shell lui-même. Le fils exécute la commande ; le shell survit.

Q: Que renvoie wait() ?
A: Le PID du fils terminé, et il remplit l'entier de statut.

Q: Rôle de WIFEXITED et WEXITSTATUS ?
A: WIFEXITED indique si le fils s'est terminé normalement. WEXITSTATUS donne son code de retour (0–255), seulement si WIFEXITED est vrai.

Q: Qu'est-ce qu'un processus orphelin ?
A: Un processus dont le père s'est terminé avant lui. Il est adopté par init et son PPID devient 1.

Q: Que renvoie open() ?
A: Un descripteur de fichier (un entier). fopen() renvoie un pointeur FILE, ou NULL en cas d'erreur.

## Quiz

### Dans le fils, fork() renvoie :
- [x] 0
- [ ] Le PID du fils
- [ ] Le PID du père
- [ ] -1
> C'est le père qui reçoit le PID du fils.

### Combien de fois « hello » est affiché par `fork(); fork(); printf("hello\n");` ?
- [ ] 2
- [ ] 3
- [x] 4
> Chaque fork double les processus : 2 × 2 = 4.

### Quelle variante d'exec cherche dans PATH et prend un tableau d'arguments ?
- [ ] execl
- [ ] execve
- [x] execvp
- [ ] execle
> v = vecteur (tableau), p = PATH.

### Une ligne écrite juste après un execl() réussi est :
- [ ] Exécutée une fois par le fils
- [ ] Exécutée par le père
- [x] Jamais exécutée
> exec remplace le programme et ne revient pas en cas de succès.

### Un fils a été tué par SIGKILL. WIFEXITED(status) vaut :
- [x] Faux
- [ ] Vrai
> WIFEXITED n'est vrai que pour exit() ou un return dans main.

### Le père se termine pendant que le fils continue. Le PPID du fils devient :
- [ ] 0
- [x] 1
- [ ] Son propre PID
> Il est adopté par init (PID 1).

## Practice

1. Écris un programme où le fils affiche son PID et se termine avec le code 7. Le père attend, puis affiche le PID du fils, si la terminaison était normale, et le code de retour.
   <details><summary>Solution</summary>

   ```c
   #include <stdio.h>
   #include <stdlib.h>
   #include <unistd.h>
   #include <sys/wait.h>

   int main(void) {
       int status;
       pid_t pid_fils = fork();
       if (pid_fils == 0) {
           printf("Je suis le fils, mon PID est : %d\n", getpid());
           exit(7);
       } else if (pid_fils > 0) {
           wait(&status);
           printf("PID du fils : %d\n", pid_fils);
           if (WIFEXITED(status)) {
               printf("Terminaison normale : OUI\n");
               printf("Code de retour : %d\n", WEXITSTATUS(status));
           } else {
               printf("Terminaison normale : NON\n");
           }
       } else {
           printf("Erreur lors de la création du processus fils\n");
           return 1;
       }
       return 0;
   }
   ```

   La sortie se termine par « Code de retour : 7 ».

   </details>

2. Écris un programme dont le fils exécute `ls -l /` avec `execve()` pendant que le père attend, puis affiche « Le fils a terminé ». Qu'affiche le fils si `/bin/ls` n'existe pas ?
   <details><summary>Solution</summary>

   ```c
   pid_t pid = fork();
   if (pid < 0) {
       perror("fork");
       return 1;
   } else if (pid == 0) {
       char *argv[] = { "ls", "-l", "/", NULL };
       char *envp[] = { NULL };
       execve("/bin/ls", argv, envp);
       perror("execve");      /* atteint seulement si execve a échoué */
       return 1;
   } else {
       wait(NULL);
       printf("Le fils a terminé\n");
   }
   ```

   Si `/bin/ls` manque, `execve` renvoie -1. Le fils atteint alors `perror` et affiche une erreur comme « execve: No such file or directory ».

   </details>
