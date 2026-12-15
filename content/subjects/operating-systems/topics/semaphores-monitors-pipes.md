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

<details><summary>Check yourself: S.E = −2. How many processes are blocked on S?</summary>

Two. A negative counter −k means k processes wait in the queue.

</details>

### Precedence graphs with semaphores

A **precedence graph** says which task must end before which. An arrow T1 → T2 means "T2 starts only after T1 has ended".

To build it with semaphores:

1. Give each arrow its own semaphore, starting at **0**.
2. At the end of a task, do one V for each arrow that leaves it.
3. At the start of a task, do one P for each arrow that arrives at it.

A task with two arrows arriving does **two** P, one per semaphore. With one shared semaphore and a single P, it would start as soon as the first predecessor ends.

### Rendezvous: two processes wait for each other

Sometimes A and B must both finish a first part before either starts its second part. Use two semaphores at 0, `arriveA` and `arriveB`.

```text
Var arriveA, arriveB : SHARED semaphore (:= 0)
A : partie_a1   V(arriveA)   P(arriveB)   partie_a2
B : partie_b1   V(arriveB)   P(arriveA)   partie_b2
```

Each one announces its arrival with V **before** it waits with P. If both did P first, each would wait for a V that never comes: a deadlock.

### Pipes: end of file and dup2()

`read()` on a pipe returns the number of bytes read. It returns **0** (end of file) only when the pipe is empty **and** every write end is closed, in every process.

So a reader that keeps a write end open, or a parent that forgets to close it, waits forever. This is the main reason to close the ends you do not use.

`dup2(old, new)` makes the descriptor `new` point to the same place as `old`. With it, a pipe can replace the standard output (1) or the standard input (0) of a program started with exec. This is how the shell runs `ls / | wc -l`:

```c
int fd[2];
pipe(fd);
if (fork() == 0) {             /* first child: ls */
    close(fd[0]);
    dup2(fd[1], 1);            /* standard output -> pipe */
    close(fd[1]);
    execlp("ls", "ls", "/", NULL);
    perror("execlp ls");
    exit(1);
}
if (fork() == 0) {             /* second child: wc -l */
    close(fd[1]);
    dup2(fd[0], 0);            /* standard input <- pipe */
    close(fd[0]);
    execlp("wc", "wc", "-l", NULL);
    perror("execlp wc");
    exit(1);
}
close(fd[0]);                  /* the parent uses neither end */
close(fd[1]);
wait(NULL);
wait(NULL);
```

A real run printed the same number as `ls / | wc -l` typed in a shell. Without the parent's two `close`, `wc` never saw the end of file and the program hung.

<details><summary>Check yourself: a task has two arrows arriving at it. How many P does it do?</summary>

Two, one on the semaphore of each arrow.

</details>

### Worked example: forcing an order with a semaphore

**Task** (exam style): process A prints "1" and process B prints "2". Make sure "1" always comes first, whichever process starts.

**Step 1: choose the semaphore.** B must wait for an event that A creates. Use one semaphore `S` that counts "A has finished printing".

**Step 2: choose its initial value.** At the start the event has not happened, so `S = 0`. A P on it will block.

**Step 3: place P and V.**

```text
Var S : SHARED semaphore (:= 0)
A : print("1")    V(S)
B : P(S)          print("2")
```

**Step 4: trace the case where B starts first.** B does P(S): S.E becomes −1, which is < 0, so B is blocked. A prints "1", then V(S): S.E becomes 0, which is ≤ 0, so B is woken. B prints "2".

**Check the result.** If A starts first, A prints "1" and V(S) brings S to 1. Then B's P(S) brings it to 0, which is not < 0, so B passes and prints "2". Both orders of start give "1" then "2".

### Worked example: a precedence graph

**Task** (exam style): five tasks follow these rules. T2 and T3 start after T1. T4 starts after T2 and T3. T5 starts after T3. Write each process with semaphores.

```mermaid
flowchart LR
  T1 --> T2
  T1 --> T3
  T2 --> T4
  T3 --> T4
  T3 --> T5
```
<p class="caption">Five tasks and five arrows: one semaphore per arrow.</p>

**Step 1: one semaphore per arrow.** Five arrows give `s12`, `s13`, `s24`, `s34` and `s35`, all at 0.

**Step 2: V at the end of each task.** T1 has two arrows leaving: `V(s12)` and `V(s13)`. T2 does `V(s24)`. T3 does `V(s34)` and `V(s35)`.

**Step 3: P at the start of each task.** T2 does `P(s12)`, T3 does `P(s13)`, T5 does `P(s35)`. T4 has two arrows arriving, so it does `P(s24)` and `P(s34)`.

```text
Var s12, s13, s24, s34, s35 : SHARED semaphore (:= 0)
T1 :                  tache1   V(s12)   V(s13)
T2 : P(s12)           tache2   V(s24)
T3 : P(s13)           tache3   V(s34)   V(s35)
T4 : P(s24) P(s34)    tache4
T5 : P(s35)           tache5
```

**Step 4: trace with T4 first.** T4 does P(s24): −1, so T4 sleeps. T1 runs, then V(s12) and V(s13) bring both to 1. T3 passes P(s13), runs, and brings s34 and s35 to 1. T2 passes P(s12), runs, and V(s24) brings it to 0, which is ≤ 0, so T4 wakes. T4 passes P(s34) and runs. T5 passes P(s35).

**Check the result.** Trying every possible interleaving with a small program gave exactly 5 finishing orders, all allowed by the graph: T1 T2 T3 T4 T5, T1 T2 T3 T5 T4, T1 T3 T2 T4 T5, T1 T3 T2 T5 T4 and T1 T3 T5 T2 T4.

### Common mistakes

- **Initialising a mutual-exclusion semaphore to 0.** Then the first P blocks and nobody ever enters. Use 1.
- **Initialising an ordering semaphore to 1.** Then the waiting process passes at once. Use 0 when the event has not happened yet.
- **Swapping P(vide) and P(mutex) in the producer.** With a full buffer the producer holds the mutex while it sleeps, and the consumer can never get in: both wait forever.
- **Reading a negative counter as an error.** −k just means k processes are blocked.
- **Writing P and V inside a monitor.** The monitor gives mutual exclusion by itself; you only use `wait()` and `signal()` on condition variables.
- **Mixing up the pipe ends.** `fd[0]` reads and `fd[1]` writes. Create the pipe before `fork()`, and close the end you do not use.
- **One semaphore and a single P for a task with two predecessors.** The task starts after the first one ends. Use one semaphore per arrow, or two P.
- **Doing P before V in a rendezvous.** Each process waits for the other's V, so both wait forever.
- **Leaving a write end of a pipe open.** `read()` never returns 0, so the reader waits forever.

### In one sentence

A semaphore is a counter with a queue: P takes a token or sleeps, and V gives one back and wakes a sleeper.

## Learn (beginner)

### What you will be able to do

- Trace the value of a semaphore and say who is blocked after each P and V.
- Choose the initial value of a semaphore for mutual exclusion and for ordering.
- Explain the three semaphores of producer–consumer and why their order matters.
- Say what a monitor does for you that semaphores do not.
- Write a pipe between a parent and its child.
- Turn a precedence graph into semaphores, and join two programs with a pipe and `dup2()`.

### Step 1: waiting without looping

In the last lesson, a process that could not enter its critical section looped and tested a variable. That wastes the processor. A better way is to **sleep**: the system takes the process off the processor and wakes it when the section is free.

Two basic operations do this: `SLEEP` blocks the caller, and `WAKEUP(p)` wakes process `p`. Think of a doctor's waiting room: patients sit down and are called in, instead of knocking on the door again and again.

<details><summary>Try it: does a sleeping process use the processor?</summary>

No. It stays blocked and uses no processor time until another process wakes it.

</details>

### Step 2: a semaphore is a counter and a queue

A **semaphore** holds two things: an integer counter `E` and a queue `F` of blocked processes. Think of a box of tokens at a parking entrance. `E` starts at the number of free places.

Two operations, each done in one go with nothing in between (**atomic**):

- **P** (also called Wait): take a token. Subtract 1 from `E`. If `E` is now below 0, the process is blocked in the queue.
- **V** (also called Signal): give a token back. Add 1 to `E`. If `E` is now 0 or below, someone was waiting, so one process leaves the queue and continues.

How to read `E`:

| Value of E | Meaning |
|---|---|
| E > 0 | E tokens are free |
| E = 0 | no free token, nobody waiting |
| E < 0 | −E processes are blocked |

<details><summary>Try it: E = 0 and a process does P. What happens?</summary>

E becomes −1, which is below 0, so the process is blocked. One process now waits in the queue.

</details>

### Step 3: tracing P and V

Exams ask you to follow a semaphore step by step. Start with S = 1 and three processes:

| Operation | S.E after | Rule used | Who is blocked |
|---|---|---|---|
| P1 does P | 0 | not < 0, passes | nobody |
| P2 does P | −1 | < 0, blocks | P2 |
| P3 does P | −2 | < 0, blocks | P2, P3 |
| P1 does V | −1 | ≤ 0, wakes P2 | P3 |
| P2 does V | 0 | ≤ 0, wakes P3 | nobody |
| P3 does V | 1 | > 0, nobody to wake | nobody |

Line by line, apply the rule: P subtracts and blocks below 0, V adds and wakes at 0 or below. The counter ends where it started.

<details><summary>Try it: S = 2. A, B and C do P in that order. Who is blocked?</summary>

A gives 1, B gives 0, C gives −1. Only C is blocked.

</details>

### Step 4: mutual exclusion with S = 1

To protect a critical section, give it a semaphore with **one** token, so `S = 1`. Each process does P before the section and V after.

```text
Var S : SHARED semaphore (:= 1)
Pi : P(S)   section critique   V(S)
```

The first process takes the only token and enters. Any other process that does P finds no token and sleeps. On leaving, V hands the token to the next one. This is the trace of Step 3.

<details><summary>Try it: what goes wrong if S starts at 2?</summary>

Two processes can enter at the same time, so the section is no longer protected.

</details>

### Step 5: forcing an order with S = 0

Sometimes process B must wait until process A has done something. Use a semaphore that starts at **0**, because the event has not happened yet.

```text
Var S : SHARED semaphore (:= 0)
A : action_A   V(S)
B : P(S)       action_B
```

If B arrives first, P makes S = −1 and B sleeps. When A finishes, V makes S = 0 and wakes B. If A arrives first, V makes S = 1, and B's P later passes at once.

```mermaid
sequenceDiagram
  participant B
  participant S as Semaphore S
  participant A
  B->>S: P(S), S = -1, B sleeps
  A->>A: action_A
  A->>S: V(S), S = 0
  S->>B: wake B
  B->>B: action_B
```
<p class="caption">S starts at 0. B starts first but can only run action_B after A's V.</p>

<details><summary>Try it: to protect a section, start at 1; to force an order, start at what?</summary>

0. The waiting process must block until the other one does V.

</details>

### Step 6: producer and consumer

A producer puts items in a buffer of N places; a consumer takes them out. Three rules: the producer waits when the buffer is full, the consumer waits when it is empty, and only one touches the buffer at a time. One semaphore per rule:

| Semaphore | Start | Counts |
|---|---|---|
| `vide` | N | free places |
| `plein` | 0 | items in the buffer |
| `mutex` | 1 | the right to touch the buffer |

```text
producteur : P(vide)  P(mutex)  put item  V(mutex)  V(plein)
consommateur : P(plein)  P(mutex)  take item  V(mutex)  V(vide)
```

Line by line, for the producer: wait for a free place, lock the buffer, put the item, unlock, announce one more item. The consumer does the mirror image.

The order matters: take the counting semaphore (`vide` or `plein`) **before** `mutex`. Otherwise a producer with a full buffer would sleep while holding `mutex`, and the consumer could never get in to free a place.

<details><summary>Try it: N = 3 and the producer has made 3 items. What are vide and plein?</summary>

vide = 0 and plein = 3. A fourth P(vide) would block the producer.

</details>

### Step 7: readers and writers

Many readers may read together, but a writer must be alone. The first reader to arrive locks the writers out, and the last reader to leave lets them back in. A counter `nb_lecteurs`, protected by its own semaphore `mutex_l`, tells who is first and who is last.

<details><summary>Try it: three readers are reading. Can a writer enter?</summary>

No. The first reader took `mutex_r`, and only the last reader to leave gives it back.

</details>

### Step 8: monitors

With semaphores, one forgotten V blocks everything. A **monitor** avoids that. It is a box holding shared variables and the procedures that use them, and only one process can be inside at a time. The system does the locking for you, so you never write P or V.

To wait for a condition inside a monitor, you use a **condition variable**: `x.wait()` makes the process sleep, and `x.signal()` wakes one process waiting on `x`. In the course example, `retirer` waits on `soldeSuffisant` while the balance is too low, and `deposer` calls `soldeSuffisant.signal()`.

<details><summary>Try it: who handles mutual exclusion in a monitor?</summary>

The system, automatically. The programmer only writes `wait()` and `signal()` on condition variables.

</details>

### Step 9: pipes carry data between processes

Semaphores only synchronize. To send data, processes use **IPC** (inter-process communication). The simplest is the **pipe**: a one-way tube where one process writes at one end and another reads at the other, in the same order.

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

Line by line: `pipe(fd)` makes the tube, with `fd[0]` to read and `fd[1]` to write. It is created **before** `fork()`, so the child inherits both ends. The child closes the write end and reads. The parent closes the read end, writes 5 bytes, closes, then waits. Real output:

```text
child read: salut
parent: done
```

A pipe works **by copy**. Shared memory works **by reference**: it is faster for big data but needs semaphores to stay safe.

<details><summary>Try it: what if the pipe is created after fork()?</summary>

Parent and child each make their own separate pipe, so they cannot talk to each other.

</details>

### Step 10: one semaphore per arrow

In a precedence graph, an arrow A → B means "B waits for A". Give each arrow a semaphore at 0. A does V on it at its end; B does P on it at its start.

A task with two arrows arriving does two P. A task with two arrows leaving does two V.

<details><summary>Try it: T3 must wait for T1 and T2. What does T3 start with?</summary>

`P(s13)` and `P(s23)`: one P for each arrow that arrives at T3.

</details>

### Step 11: dup2 plugs a pipe into a program

`ls` writes to its standard output, descriptor 1. `wc` reads its standard input, descriptor 0. `dup2(fd[1], 1)` sends descriptor 1 into the pipe, and `dup2(fd[0], 0)` makes descriptor 0 read from it. Then exec runs the program, which uses the pipe without knowing it.

Close every end you do not use. The reader gets the end of file (`read` returns 0) only when all write ends are closed.

<details><summary>Try it: which call makes printf write into the pipe?</summary>

`dup2(fd[1], 1)`. After it, descriptor 1, the standard output, is the write end of the pipe.

</details>

### Exam recipe: trace a semaphore

1. Write the starting value of E.
2. For each P: E = E − 1. If E < 0, the process is blocked; add it to the queue.
3. For each V: E = E + 1. If E ≤ 0, wake the first process in the queue.
4. After each line, write E and the list of blocked processes in a table.

### Exam recipe: synchronize with semaphores

1. List the rules: "only one at a time", "B after A", "wait if full", "wait if empty".
2. Give each rule one semaphore.
3. Choose the start value: 1 for "one at a time", 0 for "wait for an event", N for "N places".
4. Put P where a process must wait, and V where it frees or announces something.
5. Take counting semaphores before the mutex.
6. Check with a trace that starts with the "wrong" process first.

### Exam recipe: precedence graph to semaphores

1. Draw the graph and name each arrow.
2. Give each arrow one semaphore, all at 0.
3. At the end of each task, write one V per arrow leaving it.
4. At the start of each task, write one P per arrow arriving at it.
5. Check with a trace where a task that must wait starts first.

### Exam-style exercise, solved slowly

**Exercise.** Three processes: A prints "a", B prints "b", C prints "c". The output must always be "abc", whatever the start order. Write the solution with semaphores.

1. **Rules.** B must wait for A. C must wait for B. Two rules, so two semaphores: `SAB` and `SBC`.
2. **Start values.** At the start neither event has happened, so both start at 0.
3. **A.** A has nothing to wait for: `print("a")`, then `V(SAB)` to release B.
4. **B.** `P(SAB)` to wait for A, then `print("b")`, then `V(SBC)` to release C.
5. **C.** `P(SBC)` to wait for B, then `print("c")`.

```text
Var SAB, SBC : SHARED semaphore (:= 0)
A : print("a")   V(SAB)
B : P(SAB)       print("b")   V(SBC)
C : P(SBC)       print("c")
```

6. **Check with C first.** C does P(SBC): −1, C sleeps. B does P(SAB): −1, B sleeps. A prints "a", V(SAB) wakes B. B prints "b", V(SBC) wakes C. C prints "c". The output is "abc".

### Second exam-style exercise: a rendezvous

**Exercise.** Process A runs `a1` then `a2`. Process B runs `b1` then `b2`. Neither `a2` nor `b2` may start before both `a1` and `b1` are done. Write the solution with semaphores.

1. **Rules.** `a2` waits for `b1`, and `b2` waits for `a1`. Two rules, so two semaphores: `arriveA` (a1 is done) and `arriveB` (b1 is done), both at 0.
2. **A.** `a1`, then `V(arriveA)` to announce it, then `P(arriveB)` to wait for B, then `a2`.
3. **B.** `b1`, then `V(arriveB)`, then `P(arriveA)`, then `b2`.

```text
Var arriveA, arriveB : SHARED semaphore (:= 0)
A : a1   V(arriveA)   P(arriveB)   a2
B : b1   V(arriveB)   P(arriveA)   b2
```

4. **Check with A first.** A does a1, and V(arriveA) gives 1. P(arriveB) gives −1, so A sleeps. B does b1, and V(arriveB) gives 0, which is ≤ 0, so A wakes. B's P(arriveA) gives 0, so B passes. Both run their second part.
5. **Why V before P.** If both did P first, both would sleep at −1 and nobody would reach a V: a deadlock.

**Answer:** each process does V on its own semaphore, then P on the other's.

### Remember this

- P: E − 1, block if E < 0. V: E + 1, wake one if E ≤ 0.
- E = −k means k processes are blocked.
- Start at 1 for mutual exclusion, 0 to wait for an event, N for N places.
- Producer–consumer: vide = N, plein = 0, mutex = 1; counting semaphore before mutex.
- A monitor locks for you; you only use wait() and signal().
- Pipe: fd[0] reads, fd[1] writes, created before fork().
- Precedence graph: one semaphore at 0 per arrow; V at the end of the source task, P at the start of the target task.
- Rendezvous: V your own semaphore first, then P the other one.
- `dup2(fd[1], 1)` sends standard output into the pipe; `read()` returns 0 only when every write end is closed.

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
- Precedence graph: one semaphore at 0 per arrow, V after the source task, P before the target task.
- `dup2()` connects a pipe to standard input or output before exec; close every unused end, or the reader never sees the end of file.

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

Q: How do you turn a precedence graph into semaphores?
A: One semaphore at 0 per arrow. Each task does one V per arrow leaving it at its end, and one P per arrow arriving at it at its start.

Q: How do two processes wait for each other (rendezvous)?
A: Two semaphores at 0. Each process does V on its own, then P on the other's. With P first in both, they would deadlock.

Q: When does read() on a pipe return 0?
A: When the pipe is empty and every write end is closed, in every process. It means end of file.

Q: What does dup2(fd[1], 1) do?
A: It makes descriptor 1, the standard output, point to the write end of the pipe. A program started afterwards with exec writes into the pipe.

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

### T4 must wait for T2 and T3. Both do V(s4) at their end. T4 should start with:
- [ ] P(s4)
- [x] P(s4) twice
- [ ] V(s4)
> With a single P, T4 could start after only one of them.

### In `ls | wc -l`, the parent forgets to close fd[1]. What happens?
- [ ] ls fails
- [ ] wc prints 0
- [x] wc waits forever
> A write end is still open, so read() never returns 0 and wc never sees the end of its input.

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

4. Write a program that runs `ls / | wc -l` with one pipe, two children, `dup2()` and `execlp()`.
   <details><summary>Solution</summary>

   ```c
   #include <stdio.h>
   #include <stdlib.h>
   #include <unistd.h>
   #include <sys/wait.h>

   int main(void) {
       int fd[2];
       pipe(fd);
       if (fork() == 0) {             /* first child: ls */
           close(fd[0]);
           dup2(fd[1], 1);            /* standard output -> pipe */
           close(fd[1]);
           execlp("ls", "ls", "/", NULL);
           perror("execlp ls");
           exit(1);
       }
       if (fork() == 0) {             /* second child: wc -l */
           close(fd[1]);
           dup2(fd[0], 0);            /* standard input <- pipe */
           close(fd[0]);
           execlp("wc", "wc", "-l", NULL);
           perror("execlp wc");
           exit(1);
       }
       close(fd[0]);                  /* the parent uses neither end */
       close(fd[1]);
       wait(NULL);
       wait(NULL);
       return 0;
   }
   ```

   The parent must close both ends. If it keeps `fd[1]` open, `wc` never gets the end of file and the program hangs.

   </details>

5. Write the semaphores for four tasks: T2 and T3 start after T1, and T4 starts after T2 and T3.
   <details><summary>Solution</summary>

   Four arrows, so four semaphores at 0: `s12`, `s13`, `s24`, `s34`.

   ```text
   T1 :                  tache1   V(s12)   V(s13)
   T2 : P(s12)           tache2   V(s24)
   T3 : P(s13)           tache3   V(s34)
   T4 : P(s24) P(s34)    tache4
   ```

   T4 does two P, one for each arrow arriving at it.

   </details>
