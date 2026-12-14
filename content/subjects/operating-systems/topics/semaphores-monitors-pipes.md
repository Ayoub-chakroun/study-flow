---
id: semaphores-monitors-pipes
title: Semaphores, monitors and pipes (chapter 2, part 2)
lang: en
minutes: 35
tags: [os, synchronization, semaphore, monitor, ipc, pipe]
prereqs: [mutual-exclusion]
sources:
  - title: Chapitre 2, communication inter-processus
    url: https://drive.google.com/file/d/1OHSJzgfggjGIXvZIMeS-1zdOeZ8BXmJR/view
---

## Learn

### Waiting without wasting the CPU

In **non-busy waiting** (attente non active), a process that cannot enter its critical section is put to sleep by the OS. It uses no CPU while it waits. It is woken only when the resource becomes free.

The OS gives two primitives for this:

- `SLEEP`: blocks the calling process until another one wakes it.
- `WAKEUP(p)`: wakes the process `p` given as parameter.

Two solutions are built on this idea: **semaphores** and **monitors**.

### Semaphores

Dijkstra introduced semaphores in 1965. A semaphore is made of an **integer counter** and a **queue** of blocked processes. It extends the lock: it can let several processes use a resource at the same time.

Think of a token dispenser. The semaphore holds a fixed number of tokens, set at creation. A process must take a token to use the resource and gives it back afterwards.

Two **atomic** operations (nothing can interleave inside them):

- **P** (Dutch *Proberen*, try), also called `Wait`: take a token. If none is left, the process waits.
- **V** (Dutch *Verhogen*, increment), also called `Signal`: give a token back and wake a waiting process if there is one.

```c
typedef struct semaphore {
    int E;            /* counter: initial value = number of tokens */
    File_Attente F;   /* queue of blocked processes */
} Semaphore;

void init(Semaphore S, int E0) {
    S.E = E0;
    S.F.Tete = NULL;   /* empty queue */
    S.F.Queue = NULL;
}

void P(Semaphore S) {
    S.E = S.E - 1;               /* take a token */
    if (S.E < 0)                 /* no token left? */
        Bloquer_Processus(S.F);  /* block in the queue */
}

void V(Semaphore S) {
    S.E = S.E + 1;               /* give the token back */
    if (S.E <= 0)                /* someone still blocked? */
        Extraire_Processus(S.F); /* wake one process */
}
```

How to read the counter:

- `E > 0`: E tokens are free.
- `E = 0`: no token free, nobody waiting.
- `E < 0`: |E| processes are blocked in the queue.

### Mutual exclusion with a semaphore

Give each exclusive resource a semaphore with initial value **1**. Then exactly one process can do `Wait` without blocking.

```text
Var S : SHARED semaphore (:= 1)
P1 : Wait(S)   Section critique   Signal(S)
P2 : Wait(S)   Section critique   Signal(S)
```

**Trace with three processes and S = 1:**

| Event | S.E | Effect |
|---|---|---|
| P1 does P | 0 | P1 enters |
| P2 does P | −1 | P2 blocked |
| P3 does P | −2 | P3 blocked |
| P1 does V | −1 | ≤ 0, so P2 is woken and enters |
| P2 does V | 0 | ≤ 0, so P3 is woken and enters |
| P3 does V | 1 | nobody waiting; back to the start |

### Producer–consumer

A producer puts items into a buffer of size N, and a consumer takes them out. The producer must wait when the buffer is full, the consumer when it is empty, and only one of them may touch the buffer at a time.

Three semaphores:

| Semaphore | Initial value | Meaning |
|---|---|---|
| `mutex` | 1 | exclusive access to the buffer |
| `vide` | N | number of free places |
| `plein` | 0 | number of items present |

```c
semaphore mutex = 1, vide = N, plein = 0;

void producteur() {
    while (true) {
        item = produire();
        P(vide);     /* wait for a free place */
        P(mutex);    /* lock the buffer */
        /* put item into the buffer */
        V(mutex);    /* unlock the buffer */
        V(plein);    /* one more item */
    }
}

void consommateur() {
    while (true) {
        P(plein);    /* wait for an item */
        P(mutex);
        /* take item from the buffer */
        V(mutex);
        V(vide);     /* one more free place */
        consommer(item);
    }
}
```

<details><summary>Check yourself: what if the producer did P(mutex) before P(vide)?</summary>

With a full buffer, the producer would take `mutex` and then block on `vide`. The consumer then blocks on `mutex` and can never free a place. Both wait forever. So the counting semaphore always comes first, the mutex second.

</details>

### Readers–writers

Many readers may read at the same time, but a writer needs the data alone.

```c
semaphore mutex_l = 1;   /* protects nb_lecteurs */
semaphore mutex_r = 1;   /* writers' exclusion; the first reader takes it */
int nb_lecteurs = 0;

void redacteur() {
    while (true) {
        P(&mutex_r);          /* one writer, no readers */
        ecrire_donnees();
        V(&mutex_r);
    }
}

void lecteur() {
    while (true) {
        P(&mutex_l);
        nb_lecteurs++;
        if (nb_lecteurs == 1) /* first reader blocks the writers */
            P(&mutex_r);
        V(&mutex_l);

        lire_donnees();

        P(&mutex_l);
        nb_lecteurs--;
        if (nb_lecteurs == 0) /* last reader lets writers in */
            V(&mutex_r);
        V(&mutex_l);
    }
}
```

Only the first reader takes `mutex_r` and only the last one gives it back. The readers in between pass freely.

### Monitors

A **monitor** is a structure that groups shared variables, procedures and synchronization. Only one process at a time can be active inside it. Unlike semaphores, you do not write `P` and `V`: the system handles mutual exclusion automatically. Think of a secure box that one process enters while the others wait outside.

A monitor contains:

- shared variables;
- procedures;
- **condition variables**, with `wait()` (the process waits) and `signal()` (wakes one waiting process).

```c
monitor Compte {
    int solde;
    Condition soldeSuffisant;

    void deposer(int montant) {
        solde = solde + montant;
        soldeSuffisant.signal();   /* wake a waiting withdrawal */
    }

    void retirer(int montant) {
        while (solde < montant)
            soldeSuffisant.wait(); /* wait for a deposit */
        solde = solde - montant;   /* no signal after a withdrawal */
    }
}
```

### Inter-process communication (IPC)

When a program is split into several processes, they sometimes need to talk or share data. **IPC** is the set of OS tools that make this possible, between parent and child or between unrelated processes. It is faster and better controlled than writing to a file and reading it back.

Two families:

| | By copy | By reference |
|---|---|---|
| Principle | data are copied from sender to receiver | processes share one memory zone |
| Examples | pipe (one-way), message queue (two-way) | shared memory |
| Advantage | simple, no access conflict | very fast, good for large data |
| Drawback | slower for large data (repeated copies) | needs explicit synchronization (semaphores, mutex, monitors) |

### Pipes

A **pipe** (tube) is like a tube: one process pours data in at one end, another receives them at the other end, in the same order (FIFO).

- Communication is **one-way**: one process writes, one reads.
- It is mostly used between a parent and its child, after `fork()`.
- No temporary file is needed, so it is faster and avoids file-system conflicts.

`pipe(fd)` fills two descriptors: `fd[0]` is the **read** end and `fd[1]` is the **write** end. Each process closes the end it does not use.

```c
int fd[2];
pipe(fd);
if (fork() == 0) {          /* child reads */
    close(fd[1]);           /* writing end is useless here */
    read(fd[0], buffer, size);
    close(fd[0]);
} else {                    /* parent writes */
    close(fd[0]);           /* reading end is useless here */
    write(fd[1], data, size);
    close(fd[1]);
}
```

<figure class="fig">
<svg viewBox="0 0 340 172" role="img" aria-label="A pipe from parent to child">
<rect class="f-a" x="6" y="4" width="180" height="54" rx="6"/>
<text class="" x="96" y="27.1">Parent</text>
<text class="" x="96" y="46.1">write(fd[1])</text>
<path class="f-line" d="M96.0,58.0 L96.0,105.0"/>
<polygon class="f-head" points="96.0,114.0 90.0,103.0 102.0,103.0"/>
<text class="f-s f-ink f-halo" x="110" y="91.0">pipe, FIFO</text>
<rect class="f-a" x="6" y="114" width="180" height="54" rx="6"/>
<text class="" x="96" y="137.1">Child</text>
<text class="" x="96" y="156.1">read(fd[0])</text>
</svg>
</figure>

The pipe must be created **before** `fork()`, so that the child inherits both descriptors.

## Key points

- Non-busy waiting: SLEEP blocks, WAKEUP wakes. Semaphores and monitors use it.
- A semaphore is a counter plus a queue. P decrements and blocks if < 0; V increments and wakes if ≤ 0.
- A negative counter −k means k processes are blocked.
- Mutual exclusion: one semaphore initialised to 1 around each critical section.
- Producer–consumer: mutex = 1, vide = N, plein = 0; take the counting semaphore before the mutex.
- Readers–writers: the first reader locks writers out, the last one lets them in.
- A monitor gives automatic mutual exclusion; condition variables use wait() and signal().
- IPC by copy (pipe, message queue) or by reference (shared memory, needs synchronization).
- Pipe: fd[0] reads, fd[1] writes; one-way, FIFO; create it before fork().

## Cards

Q: What are the two parts of a semaphore?
A: An integer counter and a queue of blocked processes.

Q: What does P do?
A: Decrements the counter. If it becomes negative, the process is blocked in the queue.

Q: What does V do?
A: Increments the counter. If it is still ≤ 0, it wakes one blocked process.

Q: Semaphore value −2 means?
A: No token is free and two processes are blocked.

Q: Initial value of a semaphore for mutual exclusion?
A: 1, so exactly one process can pass Wait without blocking.

Q: Producer–consumer semaphores and initial values?
A: mutex = 1 (buffer access), vide = N (free places), plein = 0 (items present).

Q: Why P(vide) before P(mutex) in the producer?
A: Otherwise a producer could hold mutex while waiting on a full buffer, and the consumer could never get mutex to free a place.

Q: In readers–writers, who takes and frees mutex_r on the readers' side?
A: The first reader takes it; the last reader frees it.

Q: Main difference between a monitor and a semaphore?
A: In a monitor, mutual exclusion is automatic; you do not write P and V.

Q: What are condition variables used for?
A: Inside a monitor, wait() makes a process wait and signal() wakes one.

Q: IPC by copy versus by reference?
A: By copy (pipe, message queue): simple but slow for big data. By reference (shared memory): fast but needs synchronization.

Q: Which end of a pipe is fd[0]?
A: The read end. fd[1] is the write end.

Q: Why create the pipe before fork()?
A: So the child inherits both descriptors and can use the same pipe.

## Quiz

### S.E = 0. A process does P(S). Then:
- [ ] It enters, S.E = 0
- [x] It is blocked, S.E = −1
- [ ] It enters, S.E = −1
> P decrements first; −1 < 0 so the process blocks.

### Initial value of `vide` in producer–consumer with a buffer of size 5:
- [ ] 0
- [ ] 1
- [x] 5
> vide counts the free places; the buffer starts empty.

### Who wakes a process blocked on a semaphore?
- [x] A process doing V on the same semaphore
- [ ] The blocked process itself, by testing
- [ ] The clock interrupt
> Waiting is not active; V extracts a process from the queue.

### In a monitor, mutual exclusion is:
- [ ] Written with P and V by the programmer
- [x] Handled automatically
- [ ] Not guaranteed
> Only one process can be active inside the monitor.

### A pipe is:
- [x] One-way and FIFO
- [ ] Two-way and FIFO
- [ ] One-way and LIFO
> One process writes into fd[1], another reads from fd[0].

### Which IPC needs explicit synchronization?
- [ ] Pipe
- [ ] Message queue
- [x] Shared memory
> Processes read and write the same memory directly.

## Practice

1. A semaphore S starts at 2. Processes A, B, C, D each do P(S) in this order, then A and B do V(S). Give S.E after each operation and say who is blocked.
   <details><summary>Solution</summary>

   A: P gives 1, A enters. B: P gives 0, B enters. C: P gives −1, C blocked. D: P gives −2, D blocked. A: V gives −1, which is ≤ 0, so C is woken. B: V gives 0, which is ≤ 0, so D is woken. Now C and D are inside and nobody is blocked.

   </details>

2. Write a program where the parent sends the string "bonjour" to its child through a pipe and the child prints it.
   <details><summary>Solution</summary>

   ```c
   #include <stdio.h>
   #include <string.h>
   #include <unistd.h>
   #include <sys/wait.h>

   int main(void) {
       int fd[2];
       char buffer[32];
       pipe(fd);                       /* before fork */
       if (fork() == 0) {              /* child reads */
           close(fd[1]);
           int n = read(fd[0], buffer, sizeof(buffer) - 1);
           buffer[n] = '\0';
           printf("Reçu : %s\n", buffer);
           close(fd[0]);
       } else {                        /* parent writes */
           close(fd[0]);
           write(fd[1], "bonjour", strlen("bonjour"));
           close(fd[1]);
           wait(NULL);
       }
       return 0;
   }
   ```

   </details>

3. With N = 2, the producer makes three items before the consumer runs. Follow `vide` and `plein`. Where does the producer stop?
   <details><summary>Solution</summary>

   Start: vide = 2, plein = 0. Item 1: vide 1, plein 1. Item 2: vide 0, plein 2. Item 3: P(vide) makes vide −1, so the producer blocks. When the consumer takes one item, V(vide) brings vide to 0 and wakes the producer.

   </details>
