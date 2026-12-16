---
id: cache-locality
title: Caches and data layout, why the same loop can be 40 times slower
lang: en
minutes: 35
tags: [systems, performance, cpu-cache, c]
prereqs: [c-pointers-memory]
---

## Learn

Two loops can do the same additions and differ in speed by 40 times. The difference is not the CPU's arithmetic but where the data sits. Main memory is far slower than the CPU, so the CPU keeps copies of recent data in small, fast **caches**.

Code that uses the caches well is fast, and code that fights them is slow. This lesson measures both with C and explains the numbers.

### The memory hierarchy

Each level is bigger and slower than the one before. The numbers below are typical for a desktop CPU and vary by model.

- Registers: a few hundred bytes, no wait
- L1 cache: 32 to 48 KB per core, about 1 ns
- L2 cache: 1 to 2 MB per core, about 4 ns
- L3 cache: tens of MB shared by all cores, about 15 ns
- Main memory: gigabytes, about 80 to 100 ns

```mermaid
flowchart LR
  R["registers"] --> L1["L1, about 1 ns"]
  L1 --> L2["L2, about 4 ns"]
  L2 --> L3["L3, about 15 ns"]
  L3 --> M["RAM, about 90 ns"]
```

<p class="caption">A load that misses every cache waits roughly 90 times longer than one that hits L1.</p>

### Cache lines

The cache never loads a single byte. It loads a whole **cache line**, usually 64 bytes. Reading one int brings in its 15 neighbours for free.

So reading memory in order is cheap: one slow load, then 15 fast ones. The CPU also has a **prefetcher** that notices a steady pattern and loads the next lines before you ask. Jumping around wastes both.

<details><summary>Check yourself: you read every 16th int of an array. How many cache lines does each read touch?</summary>

One new line per read. 16 ints are 64 bytes, so each read lands in the next line and uses only 4 of its 64 bytes.

</details>

### Worked example: rows against columns

Task: sum a 4096 × 4096 matrix of ints, stored row by row, in two orders. Predict which is faster, then measure.

Step 1, predict. Row by row, the next int is the next 4 bytes, in the same line. Column by column, the next int is 4096 × 4 = 16 KB away, always in a new line.

Step 2, write both loops.

```c
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#define N 4096

static double seconds(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return t.tv_sec + t.tv_nsec / 1e9;
}

int main(void) {
    int *m = malloc(sizeof(int) * N * N);
    for (long i = 0; i < (long)N * N; i++) m[i] = 1;

    double t0 = seconds();
    long sum = 0;
    for (int r = 0; r < N; r++)
        for (int c = 0; c < N; c++)
            sum += m[r * N + c];          /* row by row: next int is next in memory */
    double t1 = seconds();
    for (int c = 0; c < N; c++)
        for (int r = 0; r < N; r++)
            sum += m[r * N + c];          /* column by column: jumps 16 KB each time */
    double t2 = seconds();

    printf("sum %ld\n", sum);
    printf("rows    %.3f s\n", t1 - t0);
    printf("columns %.3f s\n", t2 - t1);
    free(m);
    return 0;
}
```

Step 3, build with optimisation and run it three times. One run can be noisy.

```bash
gcc -O2 walk.c -o walk && for i in 1 2 3; do ./walk; done
```

Output:

```
sum 33554432
rows    0.010 s
columns 0.133 s
sum 33554432
rows    0.010 s
columns 0.131 s
sum 33554432
rows    0.011 s
columns 0.130 s
```

Step 4, explain with counts, not guesses. Cachegrind, part of Valgrind, simulates the caches and counts misses. Here it ran a 2048 × 2048 version of the same loops, which has 4,194,304 ints.

```bash
valgrind --tool=cachegrind --cache-sim=yes ./rows
valgrind --tool=cachegrind --cache-sim=yes ./rows cols
```

The lines that matter from each run:

```
==9777== D1  misses:       263,902  (  263,503 rd   +    399 wr)
==9780== D1  misses:     4,196,061  (4,195,663 rd   +    398 wr)
```

Check the result. Row order misses once per 16 ints: 4,194,304 / 16 = 262,144, close to 263,902.

Column order misses on nearly every int. Sixteen times more misses explains most of the 13 times slowdown.

```mermaid
xychart-beta
  title "L1 data misses, 2048 x 2048 ints"
  x-axis ["row by row", "column by column"]
  y-axis "Misses (thousands)" 0 --> 4500
  bar [264, 4196]
```

<p class="caption">Same additions, same data. Only the order of reads changed.</p>

### Linked lists against arrays

A linked list stores each item in its own node, with a pointer to the next. Where those nodes sit in memory depends on how they were allocated. When they are scattered, every step is a cache miss, and the prefetcher can't guess the next address.

This test uses the same 10 million nodes twice. First they are linked in memory order, then in a random order.

```c
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#define COUNT 10000000

struct node { long value; struct node *next; };

static double seconds(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return t.tv_sec + t.tv_nsec / 1e9;
}

static long walk(struct node *head) {
    long sum = 0;
    for (struct node *n = head; n; n = n->next) sum += n->value;
    return sum;
}

int main(void) {
    struct node *pool = malloc(sizeof(struct node) * COUNT);
    long *order = malloc(sizeof(long) * COUNT);
    for (long i = 0; i < COUNT; i++) { pool[i].value = 1; order[i] = i; }

    /* list A: node i points to node i + 1, so nodes sit in memory order */
    for (long i = 0; i < COUNT - 1; i++) pool[i].next = &pool[i + 1];
    pool[COUNT - 1].next = NULL;
    double t0 = seconds();
    long a = walk(&pool[0]);
    double t1 = seconds();

    /* list B: same nodes, linked in a random order */
    srand(1);
    for (long i = COUNT - 1; i > 0; i--) {
        long j = rand() % (i + 1);
        long tmp = order[i]; order[i] = order[j]; order[j] = tmp;
    }
    for (long i = 0; i < COUNT - 1; i++) pool[order[i]].next = &pool[order[i + 1]];
    pool[order[COUNT - 1]].next = NULL;
    double t2 = seconds();
    long b = walk(&pool[order[0]]);
    double t3 = seconds();

    printf("sums %ld %ld\n", a, b);
    printf("in order  %.3f s\n", t1 - t0);
    printf("scattered %.3f s\n", t3 - t2);
    return 0;
}
```

Output, one of three similar runs:

```
sums 10000000 10000000
in order  0.035 s
scattered 1.427 s
```

The scattered walk is about 40 times slower. Each step must wait for the previous load to finish, because the next address is inside it. A real list built over time by `malloc` sits somewhere between these two cases.

<details><summary>Check yourself: why can't the CPU start loading node 3 while it waits for node 2?</summary>

It doesn't know where node 3 is. Its address is stored inside node 2, so the loads form a chain that must run one after another.

</details>

### Layout habits that pay

- Keep data you use together next to each other, in arrays.
- Walk arrays in the order they are stored.
- Split hot and cold fields. If a loop reads only `x`, an array of `x` values beats an array of large structs.
- Measure before and after. Caches are full of surprises, so trust numbers, not rules.

The last habit has a name in game engines: **structure of arrays**. Instead of one array of particle structs, keep one array of positions and one of velocities.

### Common mistakes

- Benchmarking a debug build. Always use `-O2` or `-O3`.
- Timing one run. Run several times and look at the spread.
- Letting the compiler delete the loop. Print or use the result, as `sum` is printed here.
- Blaming the algorithm first. Two O(n) loops can differ by 40 times.

In one sentence: the CPU loads memory in 64-byte lines through small fast caches, so data read in order is fast and data scattered around is slow.

## Key points

- Caches are small and fast; main memory is about 90 times slower than L1
- The cache loads 64-byte lines, so neighbours come for free
- Walking an array in storage order uses every byte of each line
- Scattered linked-list nodes miss the cache on almost every step
- Cachegrind counts cache misses, so you can explain a slowdown
- Benchmark optimised builds, several times, and use the result

## Explain it back

Explain why summing a matrix column by column took 13 times longer than row by row, using the words cache line, miss and prefetcher, and the miss counts from cachegrind.

## Cards

Q: How big is a cache line on most CPUs?
A: 64 bytes.

Q: Roughly how long does a load that misses every cache take?
A: About 80 to 100 ns, against about 1 ns for an L1 hit.

Q: Why is walking an array in order fast?
A: Each 64-byte line serves many items, and the prefetcher loads the next lines early.

Q: Why is a scattered linked list slow?
A: Each node is likely a cache miss, and the next address is only known after the current load finishes.

Q: What does cachegrind measure?
A: It simulates the CPU caches and counts hits and misses for a program.

Q: What is structure of arrays?
A: Storing each field in its own array, so a loop over one field reads only that field's bytes.

## Quiz

### A struct is 64 bytes, and a loop reads only one 4-byte field from each element. What helps most?
- [ ] Making the loop run backwards
- [x] Moving that field into its own array
- [ ] Adding more threads first
> Each line now brings 16 useful values instead of 1.

### Row order had 263,902 misses and column order 4,196,061. Why about 16 times more?
- [ ] Column order adds more numbers
- [x] Row order uses all 16 ints in each 64-byte line, column order uses one
- [ ] The column loop is not optimised
> 64 bytes divided by 4-byte ints is 16 ints per line.

### Your benchmark shows 0.000 s for a big loop. What is the likely cause?
- [ ] The CPU is very fast
- [x] The compiler removed the loop because its result is never used
- [ ] The cache held the whole array
> Use the result, for example by printing it.

## Practice

1. Change N in the row and column test to 512 and run it. Why is the gap smaller?
   <details><summary>Solution</summary>Print with `%.5f`, since both loops now take well under a millisecond. 512 × 512 ints is 1 MB, which fits in L2 or L3, so column order misses L1 but rarely goes to main memory. In one test the gap fell from 13 times to between 3 and 8 times, and it varied a lot between runs.</details>
2. Make a struct of 16 ints, an array of a million of them, and time a loop that sums only the first field. Then move that field into its own array and time it again.
   <details><summary>Solution</summary>The struct is 64 bytes, so each element is one cache line and each read brings 60 unused bytes. The separate array packs 16 values per line. In one test the struct loop took 0.0048 s and the plain array 0.0007 s, about 7 times faster.</details>
3. Find which line of the 2048 × 2048 column test causes the misses, using cachegrind's per-line report.
   <details><summary>Solution</summary>Build with `-g`, run `valgrind --tool=cachegrind --cache-sim=yes --cachegrind-out-file=c.out ./rows cols`, then `cg_annotate --auto=yes c.out`. The inner column loop shows 4,194,303 D1 read misses out of 4,194,304 reads, so nearly every read misses.</details>
