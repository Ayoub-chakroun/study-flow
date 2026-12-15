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

### Processus zombies et waitpid()

Un **zombie** est le contraire d'un orphelin : le fils est terminé, mais son père n'a pas encore appelé `wait()`.

- Le fils ne s'exécute plus, et sa mémoire est libérée.
- Le noyau garde une petite entrée avec son PID et son code de retour, pour que le père puisse encore les lire.
- `ps` l'affiche avec l'état `Z` et le mot `<defunct>`.

L'entrée disparaît quand le père appelle `wait()`. Si le père se termine sans attendre, init adopte le zombie et le récupère. Beaucoup de zombies peuvent remplir la table des processus, donc un père doit toujours attendre ses fils.

`wait(&status)` récupère **n'importe quel** fils terminé. Pour attendre un fils précis, on utilise `waitpid()` :

```c
pid_t waitpid(pid_t pid, int *status, int options);
```

- `pid > 0` : attendre ce fils seulement. `pid = -1` : attendre n'importe quel fils, comme `wait()`.
- `options = 0` : bloquer jusqu'à la fin du fils. `WNOHANG` : ne pas bloquer ; renvoie 0 si le fils tourne encore.

Lors d'une vraie exécution, le fils s'est terminé tout de suite et le père a dormi 2 secondes avant d'appeler `ps`. Le fils apparaissait avec l'état `Z` et `<defunct>`.

### fork() et le tampon de sortie

`printf` n'écrit pas tout de suite. Il garde d'abord le texte dans un tampon, dans la mémoire du processus. Le tampon est écrit à un `\n` (sur un terminal), quand il est plein, ou à la fin du processus.

`fork()` copie toute la mémoire, tampon compris. Donc un texte encore dans le tampon est affiché par les deux processus.

```c
printf("A");      /* pas de \n : "A" reste dans le tampon */
fork();
printf("B\n");
```

Une vraie exécution a affiché `AB` deux fois : chaque processus avait sa propre copie de "A". Avec `printf("A\n")` sur un terminal, "A" est écrit avant le fork et n'apparaît qu'une fois.

Quand la sortie va dans un fichier ou un tube, même `\n` ne vide pas le tampon, et "A" apparaît de nouveau deux fois. Par prudence, appelle `fflush(stdout)` juste avant `fork()`.

<details><summary>Vérifie-toi : un fils est terminé, et son père tourne dans une longue boucle sans appeler wait(). Qu'est-ce que le fils ?</summary>

Un zombie. Il est fini, mais son entrée reste jusqu'à ce que le père appelle `wait()` ou `waitpid()`.

</details>

### Exemple résolu : compter les processus et les lignes

**Énoncé** (style examen) : combien de lignes ce programme affiche-t-il, et lesquelles ?

```c
#include <stdio.h>
#include <unistd.h>
int main(void) {
    if (fork() && fork())
        printf("P\n");
    else
        printf("C\n");
    return 0;
}
```

**Étape 1 : le premier `fork()`.** Le processus d'origine (appelons-le O) crée le fils C1. Dans O, le premier `fork()` renvoie un PID, donc il est vrai. Dans C1 il renvoie 0, donc il est faux.

**Étape 2 : le `&&` s'arrête tôt dans C1.** Avec `a && b`, le C s'arrête dès que `a` est faux et n'exécute jamais `b`. Donc C1 saute le second `fork()`, le test est faux et C1 affiche `C`.

**Étape 3 : le second `fork()` ne tourne que dans O.** O crée le fils C2. Dans O il renvoie un PID (vrai), donc le test est vrai et O affiche `P`. Dans C2 il renvoie 0 (faux), donc C2 affiche `C`.

**Vérifie le résultat.** Trois processus en tout, donc trois lignes : un `P` et deux `C`. Une vraie exécution a affiché :

```text
P
C
C
```

L'ordre peut changer d'une exécution à l'autre, car les processus tournent en parallèle.

### Exemple résolu : un fork dans une boucle

**Énoncé** (style examen) : combien de lignes ce programme affiche-t-il sur un terminal ? Combien de chaque nombre ?

```c
int main(void) {
    for (int i = 0; i < 3; i++) {
        fork();
        printf("%d\n", i);
    }
    return 0;
}
```

**Étape 1 : tour i = 0.** 1 processus fait fork, donc il y en a 2. Chacun affiche `0` : **2 lignes**.

**Étape 2 : tour i = 1.** Les deux processus continuent avec leur propre copie de `i`. Chacun fait fork, donc il y en a 4. Chacun affiche `1` : **4 lignes**.

**Étape 3 : tour i = 2.** Les 4 processus font fork, donc il y en a 8. Chacun affiche `2` : **8 lignes**.

**Étape 4 : additionner.** 2 + 4 + 8 = **14 lignes**, avec 8 processus à la fin.

**Vérifie le résultat.** Une vraie exécution sur un terminal a affiché deux `0`, quatre `1` et huit `2`. Envoyé dans un tube, le même programme a affiché 24 lignes, car chaque fils copiait aussi les lignes encore dans le tampon. À l'examen, compte pour un terminal, et parle du tampon si la sortie est redirigée.

### Erreurs fréquentes

- **Dire que `fork()` renvoie le PID du père dans le fils.** Il renvoie 0 dans le fils. Le fils obtient le PID de son père avec `getppid()`.
- **Compter 2 × n processus pour n forks à la suite.** Chaque fork double chaque processus qui l'exécute : c'est 2ⁿ, pas 2n.
- **Oublier que `&&` et `||` peuvent sauter un `fork()`.** Lis la condition processus par processus, comme dans l'exemple résolu.
- **Croire qu'une ligne après un `exec` réussi s'exécute.** Elle ne s'exécute jamais. Mets un `perror` à cet endroit pour signaler un échec.
- **Lire `status` directement après `wait()`.** Il est codé. Teste d'abord `WIFEXITED(status)`, puis lis `WEXITSTATUS(status)`.
- **Croire que les modifications du fils arrivent chez le père.** Après `fork()`, chaque processus a sa propre copie des variables. Le copy-on-write économise la mémoire, il ne partage pas les écritures.
- **Confondre zombie et orphelin.** Un zombie est un fils mort que son père n'a pas attendu. Un orphelin est un fils vivant dont le père est mort.
- **Compter seulement les processus quand l'affichage est dans la boucle.** Compte les lignes tour par tour : 2 + 4 + 8, pas 8.
- **Oublier le tampon.** Un texte affiché sans `\n` avant un `fork()` est affiché par les deux processus.

### En une phrase

`fork()` clone le processus et renvoie 0 au fils, `exec` remplace le programme en gardant le PID, et `wait()` permet au père de récupérer le code de retour du fils.

## Learn (beginner)

### Ce que tu sauras faire

- Dire ce que `fork()` renvoie dans le père et dans le fils.
- Compter combien de processus un programme crée et combien de lignes il affiche.
- Dessiner l'arbre des processus d'un programme avec plusieurs `fork()`.
- Dire si une ligne après `exec` s'exécute.
- Écrire un père qui attend son fils et affiche son code de retour.
- Expliquer ce qu'est un zombie et attendre un fils précis avec `waitpid()`.

### Étape 1 : un programme, un processus, le noyau

Un **programme** est un fichier d'instructions sur le disque. Un **processus**, c'est ce programme pendant qu'il tourne : son code, ses variables et l'endroit où il en est. Un livre de recettes (le programme) peut servir à plusieurs cuisiniers en même temps (les processus).

Le **noyau** est le cœur du système d'exploitation. Lui seul peut toucher au matériel, lire des fichiers ou créer des processus. Un programme normal doit le lui demander. Cette demande est un **appel système**, comme demander une clé à l'accueil au lieu d'ouvrir la porte toi-même.

Chaque processus a un numéro, son **PID**. Le numéro de son père est son **PPID**. En C, `getpid()` donne le PID et `getppid()` donne le PPID.

<details><summary>Essaie : ouvrir un fichier, c'est en mode utilisateur ou en mode noyau ?</summary>

En mode noyau. Le programme appelle `open()`, qui est un appel système. Le processeur passe en mode noyau, le noyau ouvre le fichier, puis le programme continue en mode utilisateur.

</details>

### Étape 2 : fork() fait une copie

`fork()` crée un nouveau processus, copie de celui qui l'appelle. L'appelant est le **père**. La copie est le **fils**. Les deux continuent à la ligne juste après `fork()`.

```c
#include <stdio.h>
#include <unistd.h>
int main(void) {
    printf("A\n");
    fork();
    printf("B\n");
    return 0;
}
```

Ligne par ligne :

1. `printf("A\n")` s'exécute une fois : il n'existe encore qu'un processus.
2. `fork()` crée le fils. Il y a maintenant deux processus.
3. `printf("B\n")` s'exécute dans les deux, donc `B` apparaît deux fois.

Vraie sortie dans un terminal :

```text
A
B
B
```

<details><summary>Essaie : avec deux printf("B\n") après le fork, combien de B ?</summary>

Quatre. Chacun des deux processus exécute les deux lignes, donc 2 × 2 = 4.

</details>

### Étape 3 : la valeur de retour dit qui est qui

Le père et le fils exécutent le même code. Ils se reconnaissent grâce à la valeur renvoyée par `fork()` :

| Valeur | Qui la reçoit |
|---|---|
| `0` | le fils |
| un nombre > 0 (le PID du fils) | le père |
| `-1` | le père, quand le fils n'a pas pu être créé |

```c
pid_t p = fork();
if (p == 0)
    printf("child: fork returned %d\n", p);
else
    printf("parent: fork returned a number > 0\n");
```

Ligne par ligne : `p` vaut 0 dans le fils, donc le fils prend le `if`. Dans le père, `p` est le PID du fils, donc le père prend le `else`. Une vraie exécution a affiché :

```text
parent: fork returned a number > 0
child: fork returned 0
```

Les deux lignes peuvent sortir dans n'importe quel ordre. Ne suppose jamais que le père passe en premier.

<details><summary>Essaie : comment le fils connaît-il le PID de son père ?</summary>

Avec `getppid()`. Le 0 renvoyé par `fork()` n'est pas un PID ; il dit seulement « tu es le fils ».

</details>

### Étape 4 : des forks à la suite doublent les processus

Chaque processus qui exécute un `fork()` devient deux. Le nombre double donc à chaque fork.

```c
for (int i = 0; i < 3; i++)
    fork();
printf("hello\n");
```

Ligne par ligne : avant la boucle, 1 processus. Après le premier fork, 2. Les deux exécutent le deuxième fork : 4. Les quatre exécutent le troisième : 8. Chacun des 8 affiche `hello`, et une vraie exécution l'a affiché 8 fois.

```mermaid
flowchart TD
  O[origine] --> A[fils 1]
  O --> B[fils 2]
  O --> C[fils 3]
  A --> D[petit-fils]
  A --> E[petit-fils]
  B --> F[petit-fils]
  D --> G[arrière-petit-fils]
```
<p class="caption">Trois forks à la suite : l'origine et ses 7 descendants, 8 processus en tout.</p>

<details><summary>Essaie : combien de processus après 4 forks à la suite ?</summary>

2⁴ = 16, en comptant le processus d'origine.

</details>

### Étape 5 : chaque processus a ses propres variables

Après `fork()`, le fils a sa propre copie de chaque variable. Une modification dans un processus est invisible pour l'autre.

```c
int x = 10;
if (fork() == 0) {
    x = x + 5;
    printf("child: x = %d\n", x);
} else {
    sleep(1);
    printf("parent: x = %d\n", x);
}
```

Ligne par ligne : les deux commencent avec `x = 10`. Le fils ajoute 5 à sa copie. Le père attend une seconde et affiche sa copie, toujours 10. Vraie sortie :

```text
child: x = 15
parent: x = 10
```

Linux ne copie pas vraiment toute la mémoire d'un coup. Les pages sont partagées jusqu'à ce qu'un processus écrive dedans ; seule cette page est alors copiée. C'est le **copy-on-write**, qui économise seulement du temps et de la mémoire.

<details><summary>Essaie : le fils met x à 99. Qu'affiche le père ?</summary>

10. Le père ne voit jamais les écritures du fils.

</details>

### Étape 6 : exec remplace le programme

`fork()` donne une copie du même programme. Pour lancer un autre programme, le processus appelle une fonction **exec**. Exec charge le nouveau programme dans le processus actuel : même PID, nouveau code.

```c
printf("before\n");
execl("/bin/echo", "echo", "hello from echo", NULL);
printf("after\n");
```

Ligne par ligne : `before` s'affiche. `execl` remplace notre programme par `/bin/echo`, qui affiche son argument. Notre programme a disparu, donc `after` ne s'affiche jamais. Vraie sortie :

```text
before
hello from echo
```

Si le fichier n'existe pas, exec échoue, renvoie -1 et la ligne suivante s'exécute. Avec `/bin/nothing` et un `perror("execl")` après, l'exécution a affiché `execl: No such file or directory` puis `after`.

Pour retenir les noms : **l** = arguments en liste, **v** = en tableau (vecteur), **p** = cherche dans le `PATH`, **e** = tu donnes l'environnement. La liste se termine par `NULL`.

<details><summary>Essaie : pourquoi un shell appelle-t-il fork() avant exec ?</summary>

Si le shell appelait exec lui-même, son propre code serait remplacé et le shell disparaîtrait. Il fait donc un fork, et seul le fils appelle exec.

</details>

### Étape 7 : wait() récupère le fils

`wait(&status)` endort le père jusqu'à ce qu'un de ses fils se termine. Il renvoie le PID de ce fils et remplit `status`.

```c
int status;
if (fork() == 0) {
    printf("child working\n");
    exit(3);
}
wait(&status);
if (WIFEXITED(status))
    printf("child ended normally, code %d\n", WEXITSTATUS(status));
```

Ligne par ligne : le fils affiche puis se termine avec le code 3. Le père dort dans `wait` jusque-là. `WIFEXITED` vérifie que le fils s'est terminé normalement (pas tué par un signal). `WEXITSTATUS` donne le code. Vraie sortie :

```text
child working
child ended normally, code 3
```

Si le père se termine d'abord, le fils devient **orphelin**. Le processus `init` (PID 1) l'adopte, donc son PPID devient 1.

<details><summary>Essaie : un fils est tué par SIGKILL. Que vaut WIFEXITED(status) ?</summary>

Faux, car le fils ne s'est pas terminé par `exit` ni par un `return` du `main`. Ne lis pas `WEXITSTATUS` dans ce cas.

</details>

### Étape 8 : un fils terminé attend comme zombie

Quand un fils se termine, le noyau garde son code de retour jusqu'à ce que le père le lise. En attendant, le fils est un **zombie** : mort, mais encore listé, avec l'état `Z` dans `ps`.

Le père le supprime en appelant `wait()`. Pour attendre un fils donné, il appelle `waitpid(pid, &status, 0)`.

```c
int status;
pid_t a = fork();
if (a == 0)
    exit(3);
waitpid(a, &status, 0);       /* attend ce fils seulement */
```

<details><summary>Essaie : le père meurt avant son fils. Le fils est-il un zombie ?</summary>

Non. Le fils est encore vivant, c'est donc un orphelin. init l'adopte, et son PPID devient 1.

</details>

### Étape 9 : le texte en attente dans le tampon est copié aussi

`printf` garde le texte dans un tampon et l'écrit plus tard : au `\n` sur un terminal, ou à la fin du processus. `fork()` copie ce tampon.

Donc `printf("A"); fork(); printf("B\n");` affiche `AB` deux fois, car chaque processus écrit sa propre copie de "A". Appelle `fflush(stdout)` avant `fork()` pour l'éviter.

<details><summary>Essaie : qu'affiche `printf("A\n"); fork(); printf("B\n");` sur un terminal ?</summary>

`A` une fois, puis `B` deux fois. Le `\n` a écrit "A" avant le fork, donc le fils copie un tampon vide.

</details>

### Méthode pour l'examen : compter les processus et les lignes affichées

1. Commence avec un seul processus en haut du `main`.
2. Descends dans le code. À chaque `fork()`, double chaque processus qui y arrive.
3. Dans une condition avec `&&` ou `||`, suis chaque processus seul : `fork()` est faux (0) dans le fils et vrai dans le père. `&&` s'arrête au premier faux, `||` au premier vrai.
4. Dans `if (p == 0)`, seuls les fils exécutent le code ; dans le `else`, seuls les pères.
5. Une ligne affichée apparaît une fois par processus qui l'atteint.
6. Précise que l'ordre des lignes peut changer d'une exécution à l'autre.

### Méthode pour l'examen : écrire fork + wait

1. Déclare `int status;` et `pid_t pid = fork();`.
2. Teste `pid == -1` (erreur), `pid == 0` (fils), sinon (père).
3. Dans le fils : fais le travail, puis `exit(code)`. Si tu appelles exec, ajoute `perror` à la ligne suivante.
4. Dans le père : `wait(&status);`, puis `if (WIFEXITED(status))` et affiche `WEXITSTATUS(status)`.

### Méthode pour l'examen : un fork dans une boucle

1. Fais un tableau avec une ligne par tour de boucle.
2. À chaque tour, double le nombre de processus qui atteignent le `fork()`.
3. Une ligne affichée dans la boucle apparaît une fois par processus de ce tour.
4. Additionne les lignes du tableau : pour 3 tours, 2 + 4 + 8 = 14 lignes.
5. Si un fils fait `exit()` ou `break` dans la boucle, il ne fait plus de fork : recompte tour par tour.

### Exercice type examen, résolu lentement

**Exercice.** Combien de fois `hello` est-il affiché ?

```c
int main(void) {
    fork();
    if (fork() == 0)
        fork();
    printf("hello\n");
    return 0;
}
```

1. **Ligne `fork();`.** 1 processus en devient 2. Appelle-les O (origine) et A (son fils).
2. **Ligne `if (fork() == 0)`.** O et A font chacun un fork. O crée B, A crée C. Maintenant 4 processus.
3. **Qui entre dans le `if` ?** Seuls les nouveaux fils de ce fork : B et C, où il a renvoyé 0. O et A ont reçu un PID, ils sautent le `if`.
4. **Ligne `fork();` dans le `if`.** B crée D, C crée E. Maintenant 6 processus.
5. **Ligne `printf`.** Les 6 processus l'atteignent.

**Réponse :** `hello` est affiché 6 fois.

### Deuxième exercice type examen : fork() avec ||

**Exercice.** Combien de fois `x` est-il affiché ?

```c
int main(void) {
    if (fork() || fork())
        fork();
    printf("x\n");
    return 0;
}
```

1. **Premier `fork()`.** O crée A. Dans O il renvoie un PID (vrai). Dans A il renvoie 0 (faux).
2. **O et le `||`.** Le côté gauche est vrai, donc `||` s'arrête : O saute le second `fork()`. Le test est vrai, donc O exécute le `fork()` du `if` et crée B.
3. **A et le `||`.** Le côté gauche est faux, donc A exécute le second `fork()` et crée C. Dans A il renvoie un PID (vrai). Dans C il renvoie 0 (faux).
4. **Qui entre dans le `if` ?** Le test de A est vrai, donc A fait encore un fork et crée D. Le test de C est faux, donc C le saute.
5. **Compter.** O, A, B, C et D : 5 processus atteignent `printf`.

**Réponse :** `x` est affiché 5 fois. Une vraie exécution a affiché 5 lignes.

### À retenir

- `fork()` renvoie 0 dans le fils, le PID du fils dans le père, -1 en cas d'erreur.
- n forks à la suite donnent 2ⁿ processus.
- Après fork, chaque processus a ses propres variables.
- Un exec réussi ne revient jamais ; le PID reste le même.
- `wait(&status)`, puis `WIFEXITED` avant `WEXITSTATUS`.
- Un orphelin est adopté par init, PPID 1.
- Zombie : un fils mort pas encore récupéré par `wait()` ; état `Z`.
- `waitpid(pid, &status, 0)` attend un fils précis.
- Un affichage dans une boucle de forks : 2 + 4 + 8 lignes pour 3 tours.

## Key points

- Un appel système fait passer du mode utilisateur au mode noyau pour un travail privilégié.
- `fork()` renvoie 0 dans le fils, le PID du fils dans le père, -1 en cas d'erreur.
- Après `fork()`, père et fils s'exécutent en parallèle ; n forks à la suite donnent 2ⁿ processus.
- Copy-on-write : les pages sont partagées et copiées seulement à la première écriture.
- `exec` remplace le programme, garde le PID et ne revient jamais en cas de succès.
- l = liste, v = vecteur, p = PATH, e = environnement.
- `wait()` bloque le père jusqu'à la fin d'un fils ; décoder avec `WIFEXITED` puis `WEXITSTATUS`.
- Un orphelin est adopté par init (PID 1).
- Un zombie est un fils terminé dont le père n'a pas encore lu le code ; `wait()` ou `waitpid()` le supprime.
- `fork()` copie le tampon de sortie : un texte affiché sans `\n` juste avant apparaît deux fois.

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

Q: Qu'est-ce qu'un processus zombie ?
A: Un fils terminé dont le père n'a pas encore appelé wait(). Le noyau garde son PID et son code de retour ; ps affiche l'état Z.

Q: Comment attendre un fils précis ?
A: waitpid(pid, &status, 0). Avec pid = -1, il attend n'importe quel fils, comme wait(). WNOHANG le fait renvoyer 0 tout de suite si le fils tourne encore.

Q: Pourquoi printf("A"); fork(); affiche-t-il A deux fois ?
A: "A" est encore dans le tampon de sortie, et fork() copie le tampon. Chaque processus écrit sa propre copie. fflush(stdout) avant fork() l'évite.

Q: for (i = 0; i < 3; i++) { fork(); printf("%d\n", i); } : combien de lignes sur un terminal ?
A: 2 + 4 + 8 = 14 lignes : deux 0, quatre 1 et huit 2.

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

### Un fils est terminé et son père n'a pas encore appelé wait(). Le fils est :
- [ ] Un orphelin
- [x] Un zombie
- [ ] Encore en cours d'exécution
> Son PID et son code de retour restent dans la table des processus jusqu'à ce que le père les récupère.

### Combien de fois « x » est-il affiché par `if (fork() || fork()) fork(); printf("x\n");` ?
- [ ] 4
- [x] 5
- [ ] 6
- [ ] 8
> Le `||` saute le second fork dans le processus d'origine ; 5 processus atteignent le printf.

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

3. Écris un programme où le père crée 3 fils dans une boucle. Le fils numéro i (0, 1, 2) se termine tout de suite avec le code 10 + i. Le père attend ensuite chaque fils **dans l'ordre de création** et affiche son code.
   <details><summary>Solution</summary>

   ```c
   #include <stdio.h>
   #include <stdlib.h>
   #include <unistd.h>
   #include <sys/wait.h>

   int main(void) {
       pid_t pids[3];
       for (int i = 0; i < 3; i++) {
           pids[i] = fork();
           if (pids[i] == 0) {
               exit(10 + i);          /* le fils s'arrête ici */
           }
       }
       for (int i = 0; i < 3; i++) {
           int status;
           waitpid(pids[i], &status, 0);
           if (WIFEXITED(status))
               printf("Fils %d : code %d\n", i, WEXITSTATUS(status));
       }
       return 0;
   }
   ```

   Une vraie exécution a affiché :

   ```text
   Fils 0 : code 10
   Fils 1 : code 11
   Fils 2 : code 12
   ```

   Chaque fils appelle `exit()` dans la boucle, donc il ne fait plus de fork : il n'y a que 3 fils. `waitpid` avec chaque PID gardé fixe l'ordre.

   </details>

4. Combien de lignes affiche `for (int i = 0; i < 2; i++) { fork(); printf("%d\n", i); }` sur un terminal ? Nomme les processus.
   <details><summary>Solution</summary>

   Tour 0 : O crée A, et les deux affichent `0` (2 lignes). Tour 1 : O crée B et A crée C, et les quatre affichent `1` (4 lignes). Total : 6 lignes, avec 4 processus à la fin.

   </details>
