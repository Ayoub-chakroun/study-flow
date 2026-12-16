---
id: data-races-atomics
title: Data races, mutexes and atomics, finding and fixing them in C
lang: en
minutes: 35
tags: [systems, concurrency, threads, atomics, sanitizers]
prereqs: [mutual-exclusion]
---

## Learn

Four threads each add 1 to a counter a million times. The answer should be 4,000,000, and it comes out near 1,400,000.

Nothing crashed and no warning appeared. That silence is what makes concurrency bugs the hardest bugs in systems work.

This lesson shows the bug, finds it with ThreadSanitizer, fixes it two ways and measures both. Then it causes a deadlock on purpose and removes it.

### Why counter++ is not one step

`counter++` looks like one action, but the CPU does three: load the value into a register, add 1, store it back. Two threads can both load 41, both add 1, and both store 42. One addition is lost.

A **data race** is two threads touching the same memory at the same time, at least one of them writing, with nothing ordering them. In C and C++, a data race is undefined behaviour, so the compiler may assume it never happens.

```mermaid
sequenceDiagram
  participant A as Thread A
  participant M as counter in memory
  participant B as Thread B
  A->>M: load 41
  B->>M: load 41
  A->>M: store 42
  B->>M: store 42
  Note over M: two increments, one lost
```

<p class="caption">Each thread did its own work correctly. The bug is only in how their steps interleaved.</p>

### Worked example: a race, found and fixed

Task: show the lost updates, let a tool find the line, then fix it with a mutex and with an atomic. Measure both fixes.

Step 1, the racy program.

```c
#include <pthread.h>
#include <stdio.h>

#define THREADS 4
#define ADDS 1000000

long counter = 0;

void *work(void *arg) {
    (void)arg;
    for (int i = 0; i < ADDS; i++)
        counter++;                 /* load, add 1, store: three steps */
    return NULL;
}

int main(void) {
    pthread_t t[THREADS];
    for (int i = 0; i < THREADS; i++) pthread_create(&t[i], NULL, work, NULL);
    for (int i = 0; i < THREADS; i++) pthread_join(t[i], NULL);
    printf("expected %d, got %ld\n", THREADS * ADDS, counter);
    return 0;
}
```

```bash
gcc -O0 -pthread race.c -o race && for i in 1 2 3; do ./race; done
```

Output:

```
expected 4000000, got 1372698
expected 4000000, got 1352115
expected 4000000, got 1445477
```

A different wrong answer each run. With `-O2` the compiler may merge the loop into one addition and hide the bug, which is exactly why you can't rely on testing alone.

Step 2, find it with **ThreadSanitizer**, a compiler option that watches every memory access at run time.

```bash
gcc -O1 -g -fsanitize=thread -pthread race.c -o race_tsan && ./race_tsan
```

The first report, shortened:

```
WARNING: ThreadSanitizer: data race (pid=10173)
  Write of size 8 at 0x55929ceff018 by thread T1:
    #0 work /tmp/sys/race.c:11
  Previous read of size 8 at 0x55929ceff018 by thread T2:
    #0 work /tmp/sys/race.c:11
  Location is global 'counter' of size 8 at 0x55929ceff018
SUMMARY: ThreadSanitizer: data race /tmp/sys/race.c:11 in work
```

It names the variable, the line and the two threads. Line 11 is `counter++`.

Step 3, fix it two ways and time each. A **mutex** lets one thread at a time into the code between lock and unlock. An **atomic** operation makes the load, add and store one indivisible step in hardware.

```c
#include <pthread.h>
#include <stdatomic.h>
#include <stdio.h>
#include <time.h>

#define THREADS 4
#define ADDS 1000000

long locked_counter = 0;
pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
atomic_long atomic_counter = 0;

void *with_mutex(void *arg) {
    (void)arg;
    for (int i = 0; i < ADDS; i++) {
        pthread_mutex_lock(&lock);
        locked_counter++;
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

void *with_atomic(void *arg) {
    (void)arg;
    for (int i = 0; i < ADDS; i++)
        atomic_fetch_add_explicit(&atomic_counter, 1, memory_order_relaxed);
    return NULL;
}

static double run(void *(*fn)(void *)) {
    struct timespec a, b;
    pthread_t t[THREADS];
    clock_gettime(CLOCK_MONOTONIC, &a);
    for (int i = 0; i < THREADS; i++) pthread_create(&t[i], NULL, fn, NULL);
    for (int i = 0; i < THREADS; i++) pthread_join(t[i], NULL);
    clock_gettime(CLOCK_MONOTONIC, &b);
    return (b.tv_sec - a.tv_sec) + (b.tv_nsec - a.tv_nsec) / 1e9;
}

int main(void) {
    double m = run(with_mutex);
    double a = run(with_atomic);
    printf("mutex  %ld in %.3f s\n", locked_counter, m);
    printf("atomic %ld in %.3f s\n", (long)atomic_counter, a);
    return 0;
}
```

Output, one of three similar runs on 4 cores:

```
mutex  4000000 in 0.299 s
atomic 4000000 in 0.078 s
```

Check the result. Both give exactly 4,000,000, and the ThreadSanitizer build of this file reports no race. The atomic is about 4 times faster here, because there is no lock to take and release.

```mermaid
xychart-beta
  title "Four threads, 4 million additions"
  x-axis ["mutex", "atomic"]
  y-axis "Seconds" 0 --> 0.35
  bar [0.299, 0.078]
```

<p class="caption">Both are correct. Threads that fight over one cache line stay slow either way, so the fastest fix is often to share less.</p>

<details><summary>Check yourself: how could the four threads avoid sharing the counter at all?</summary>

Give each thread its own local counter and add the four totals after `pthread_join`. There is then nothing shared during the loop.

</details>

### Memory ordering in simple words

CPUs and compilers reorder memory operations when one thread can't tell the difference. Another thread can tell. Memory ordering tells the compiler and CPU which reorders are forbidden.

- `memory_order_relaxed`: the operation itself is atomic, but no ordering with other memory. Fine for a counter read only at the end.
- `memory_order_release` on a store: every write before it is visible to a thread that reads this store with acquire.
- `memory_order_acquire` on a load: pairs with a release store, so you see everything written before it.
- `memory_order_seq_cst`, the default: one global order for all such operations. Slowest, and safest when unsure.

The classic use of release and acquire is publishing data. A writer fills a buffer, then stores `ready = 1` with release. A reader loads `ready` with acquire and, if it sees 1, is guaranteed to see the filled buffer.

### Deadlock: two locks, two orders

A **deadlock** is threads each holding a lock and waiting forever for a lock another holds. Here one thread takes a then b, and the other takes b then a.

```c
#include <pthread.h>
#include <stdio.h>
#include <unistd.h>

pthread_mutex_t a = PTHREAD_MUTEX_INITIALIZER;
pthread_mutex_t b = PTHREAD_MUTEX_INITIALIZER;

void *first(void *arg) {
    (void)arg;
    pthread_mutex_lock(&a);
    usleep(1000);                  /* give the other thread time to take b */
    pthread_mutex_lock(&b);
    puts("first done");
    pthread_mutex_unlock(&b);
    pthread_mutex_unlock(&a);
    return NULL;
}

void *second(void *arg) {
    (void)arg;
    pthread_mutex_lock(&b);
    usleep(1000);
    pthread_mutex_lock(&a);
    puts("second done");
    pthread_mutex_unlock(&a);
    pthread_mutex_unlock(&b);
    return NULL;
}

int main(void) {
    pthread_t t1, t2;
    pthread_create(&t1, NULL, first, NULL);
    pthread_create(&t2, NULL, second, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    puts("all done");
    return 0;
}
```

```bash
gcc -O2 -pthread deadlock.c -o deadlock && timeout 3 ./deadlock; echo "exit code $?"
```

Output:

```
exit code 124
```

Nothing printed, and `timeout` killed it after 3 seconds, which exit code 124 reports. Change `second` to lock a, then b, the same order as `first`, and it prints "first done", "second done" and "all done".

A deadlock needs four conditions at once, the Coffman conditions. Break any one and it can't happen.

- Mutual exclusion: a lock is held by one thread at a time.
- Hold and wait: a thread holds one lock while waiting for another.
- No preemption: nobody can take a lock away from its holder.
- Circular wait: each thread waits for the next in a cycle.

The usual fix breaks circular wait: give locks a fixed order and always take them in that order.

### Common mistakes

- Trusting a test that passed. Races show up rarely, on other machines or other compiler flags.
- Holding a lock while doing slow work, like I/O, so other threads queue up.
- Using `volatile` as if it made things thread-safe. It does not in C or C++.
- Running ThreadSanitizer only once. It finds races only on code paths that actually ran.

In one sentence: protect shared writes with a mutex or an atomic, let ThreadSanitizer find missed races, and take locks in one fixed order.

## Key points

- counter++ is a load, an add and a store, so threads can lose updates
- A data race is undefined behaviour in C and C++
- ThreadSanitizer reports the variable, the line and both threads
- A mutex serialises a block; an atomic makes one operation indivisible
- Release and acquire publish data safely from one thread to another
- Deadlock needs four conditions; a fixed lock order breaks circular wait

## Explain it back

Explain why four threads adding a million each got about 1.4 million, how ThreadSanitizer pointed to the bug, and why the atomic fix was faster than the mutex.

## Cards

Q: What are the three steps of counter++ on the CPU?
A: Load the value, add 1, store it back.

Q: What is a data race?
A: Two threads accessing the same memory at once, at least one writing, with nothing ordering them.

Q: How do you turn on ThreadSanitizer with GCC or Clang?
A: Compile and link with -fsanitize=thread, ideally with -g and -O1.

Q: When is memory_order_relaxed enough?
A: When only the operation itself must be atomic, like a counter read after all threads finish.

Q: What do release and acquire guarantee together?
A: A thread that acquire-loads a value written by a release-store sees every write made before that store.

Q: What are the four conditions for deadlock?
A: Mutual exclusion, hold and wait, no preemption and circular wait.

## Quiz

### The racy counter gives the right answer when built with -O2. Is the bug gone?
- [ ] Yes, optimisation fixes races
- [x] No, the compiler only happened to hide it, and the behaviour is still undefined
- [ ] Yes, if the result is right three times
> The source still has a data race. Fix the code, not the flags.

### Two threads take locks a and b in opposite orders. What is the simplest fix?
- [ ] Add a sleep between the two locks
- [x] Make both threads take a first, then b
- [ ] Use volatile on both locks
> A fixed order breaks circular wait, one of the four deadlock conditions.

### One thread fills a buffer and then sets a flag. Which orderings make the reader safe?
- [ ] relaxed store and relaxed load
- [x] release store of the flag and acquire load of the flag
- [ ] No atomics, just a plain int flag
> Release and acquire make the buffer writes visible to the reader that sees the flag.

## Practice

1. Change the race program so each thread counts in a local variable and adds it to the total once at the end. Is ThreadSanitizer happy? How fast is it?
   <details><summary>Solution</summary>Pass each thread an index and store its count in its own slot of an array, then sum after joining. TSan reports nothing. With -O2 it runs in well under a millisecond, because the compiler can fold each loop into one addition.</details>
2. Write a release and acquire flag example: one thread writes 42 into a plain int, then sets an atomic flag. Another thread spins until it sees the flag and prints the int.
   <details><summary>Solution</summary>Writer: `data = 42; atomic_store_explicit(&ready, 1, memory_order_release);`. Reader: `while (!atomic_load_explicit(&ready, memory_order_acquire)) {}` then print `data`. Run it under ThreadSanitizer; it reports no race. Change both to relaxed and TSan reports a race on data.</details>
3. Build a thread pool: a fixed number of worker threads take jobs from a queue protected by a mutex and a condition variable.
   <details><summary>Solution</summary>The queue holds function pointers and arguments. Workers lock the mutex, wait on the condition variable while the queue is empty, pop a job, unlock and run it. Adding a job locks, pushes, signals and unlocks. For shutdown, set a stop flag, broadcast, and join every worker. Test it under ThreadSanitizer.</details>
