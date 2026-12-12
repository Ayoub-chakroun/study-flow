---
id: cpp-performance
title: Making C++ fast, measured
lang: en
minutes: 25
tags: [cpp, performance, profiling, threads]
prereqs: [cpp-raii-smart-pointers]
---

## Learn

People choose C++ for speed, but speed comes from measuring, not guessing. The usual order is: build with optimisations, measure, find the slow part with a profiler, fix the data layout or algorithm, and only then add threads.

### Measure with a Release build

A Debug build can be ten times slower than a Release build, so never time it.

```bash
cmake -S . -B build-release -DCMAKE_BUILD_TYPE=Release
cmake --build build-release
```

```cpp
#include <chrono>

auto start = std::chrono::steady_clock::now();
apply_blur(img);
auto ms = std::chrono::duration<double, std::milli>(std::chrono::steady_clock::now() - start).count();
std::cout << "blur: " << ms << " ms\n";
```

Run it several times and keep the middle value. The first run is often slower because caches are cold.

### Find the slow part with a profiler

A profiler shows where the time goes in the whole program. On Linux:

```bash
perf record -g ./build-release/imagetool big.ppm out.ppm
perf report
```

The top lines are the functions that take the most time. Work only on those.

### Memory layout and the cache

Reading main memory is slow. The CPU loads memory in small blocks (cache lines, usually 64 bytes), so data that sits together is fast to read in order.

```mermaid
flowchart LR
  subgraph V["std::vector: one block"]
    a[1] --- b[2] --- c[3] --- d[4]
  end
  subgraph L["std::list: scattered nodes"]
    e[1] -.-> f[2] -.-> g[3] -.-> h[4]
  end
```

<p class="caption">A loop over a vector reads memory in order. A loop over a list jumps around, and each jump can miss the cache.</p>

| Habit | Why it is faster |
| --- | --- |
| Prefer `std::vector` to `std::list` | Items sit next to each other |
| Call `reserve` when you know the size | No repeated copying as it grows |
| Loop over rows in the order they are stored | Each cache line is used fully |
| Pass large objects by `const&` | No copy |

### Threads, after the rest

Split independent work, such as rows of an image, across cores:

```cpp
#include <thread>
#include <vector>

std::vector<std::jthread> workers;
unsigned n = std::thread::hardware_concurrency();
for (unsigned t = 0; t < n; ++t)
    workers.emplace_back([&, t] { blur_rows(img, t * img.height() / n, (t + 1) * img.height() / n); });
// jthread joins automatically when workers goes out of scope
```

Each thread writes only its own rows, so no lock is needed. If threads must share data, protect it with `std::mutex` and keep the locked part short.

<details><summary>Check yourself: your blur takes 900 ms in a Debug build. What do you do before changing any code?</summary>

Build in Release and measure again, several times. Then run a profiler to see which function takes the time.

</details>

### Common mistakes

- Timing Debug builds.
- Optimising code the profiler shows is not slow.
- Adding threads before fixing the algorithm or data layout.
- Several threads writing to the same data without a lock.

In one sentence: measure a Release build, let the profiler choose the target, keep data together in memory, and add threads last.

## Key points

- Time Release builds only, several runs
- A profiler shows which functions take the time
- The CPU reads memory in cache lines, so data that sits together is fast
- vector beats list for looping; reserve avoids regrowth
- Split independent work across threads; lock only shared data

## Explain it back

Explain why looping over a std::vector can be much faster than over a std::list with the same number of items.

## Cards

Q: Why not time a Debug build?
A: It has no optimisations and can be many times slower.

Q: Which clock measures elapsed time in C++?
A: std::chrono::steady_clock

Q: What is a cache line?
A: The small block of memory, usually 64 bytes, that the CPU loads at once.

Q: Why is vector usually faster than list to loop over?
A: Its items sit next to each other in memory.

Q: What does std::jthread add over std::thread?
A: It joins automatically when it is destroyed.

## Quiz

### What is the first step to speed up a slow program?
- [ ] Add threads
- [x] Measure a Release build and profile it
- [ ] Rewrite it in assembly

## Practice

1. Sum one million ints stored in a std::vector and in a std::list. Time both in a Release build and explain the difference.
   <details><summary>Solution</summary>Fill both with the same values, time each sum with `steady_clock` over several runs, and keep the middle result. The vector is usually several times faster because its items are contiguous, so each cache line holds many of them, while list nodes are scattered.</details>
