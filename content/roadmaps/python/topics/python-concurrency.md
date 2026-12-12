---
id: python-concurrency
title: Speed and concurrency in Python
lang: en
minutes: 25
tags: [python, performance, asyncio, profiling]
prereqs: [python-tooling-testing]
---

## Learn

Before making Python faster, find out what is slow. Most "slow Python" is one loop, one query or one network call. Then pick the right tool: a better algorithm, threads, processes or asyncio.

### Measure first

```bash
python -m cProfile -s cumulative tracker.py big.csv | head -20
```

The report lists each function with how often it ran and how long it took. Fix the top entry, measure again, repeat. For one small piece of code, use `timeit`.

### Cheap wins

- Use the right data structure: `x in my_set` is fast, `x in my_list` checks every item.
- Move work out of loops, such as compiling a regex or opening a connection.
- Use built-ins and libraries written in C: `sum`, `sorted`, pandas, NumPy.
- Read files with the `csv` module or pandas, not by hand.

### The GIL

In the standard Python build, the **Global Interpreter Lock** lets only one thread run Python code at a time. So:

| Your program waits on | Use | Why |
| --- | --- | --- |
| Network or disk (I/O) | threads or asyncio | Threads release the GIL while waiting |
| The CPU (calculations) | processes | Each process has its own interpreter and GIL |

Newer Python versions offer an optional build without the GIL, but most code and libraries still assume it.

```mermaid
flowchart TD
  A[Program too slow] --> B[Profile it]
  B --> C{Where does the time go?}
  C -- one bad loop or query --> D[Fix the algorithm or data structure]
  C -- waiting on network or disk --> E[Threads or asyncio]
  C -- CPU calculations --> F[Process pool]
```

<p class="caption">The profile decides the tool. Threads help with waiting, not with heavy calculation.</p>

### Processes for CPU work

```python
from concurrent.futures import ProcessPoolExecutor

with ProcessPoolExecutor() as pool:
    results = list(pool.map(analyse_file, paths))
```

Data sent to a process is copied, so give each one a big chunk of work, not tiny tasks.

### asyncio for many waits at once

```python
import asyncio
import httpx

async def fetch(client, url):
    r = await client.get(url, timeout=10)
    return url, r.status_code

async def main(urls):
    async with httpx.AsyncClient() as client:
        return await asyncio.gather(*(fetch(client, u) for u in urls))

results = asyncio.run(main(urls))
```

`await` pauses this task and lets others run while it waits for the network. Fifty requests take about as long as the slowest one, not the sum of all.

Never call blocking code such as `time.sleep` or `requests.get` inside an async function. It freezes every task.

<details><summary>Check yourself: you use 8 threads to compute a slow pure-Python score for 1,000 files, and it is no faster. Why?</summary>

The GIL lets only one thread run Python code at a time, so CPU work does not speed up. Use a `ProcessPoolExecutor`, or move the heavy part into a library written in C.

</details>

### Common mistakes

- Optimising without profiling.
- Using threads for CPU-heavy work and seeing no gain.
- Sending thousands of tiny tasks to a process pool.
- Blocking calls inside async code.

In one sentence: profile first, fix the algorithm, then threads or asyncio for waiting and processes for computing.

## Key points

- Profile with cProfile before changing anything
- Sets and dicts make lookups fast; lists do not
- The GIL lets one thread run Python code at a time in the standard build
- I/O-bound work: threads or asyncio; CPU-bound work: processes
- asyncio.gather runs many awaits at once
- Never block inside async functions

## Explain it back

Explain why threads speed up downloading 50 pages but not computing 50 large sums.

## Cards

Q: Which tool shows where a Python program spends its time?
A: cProfile

Q: What does the GIL do?
A: Lets only one thread run Python code at a time in the standard build.

Q: What helps CPU-heavy Python code use several cores?
A: Processes, for example ProcessPoolExecutor.

Q: What does await do?
A: Pauses the current task so others can run while it waits.

Q: Why is `x in my_set` faster than `x in my_list`?
A: A set uses a hash lookup; a list checks every item.

## Quiz

### Your script resizes 10,000 images and uses 100% of one core. What helps?
- [ ] asyncio
- [ ] More threads
- [x] A process pool

## Practice

1. Profile a CSV import, fix the slowest function, and report the time before and after.
   <details><summary>Solution</summary>Run `python -m cProfile -s cumulative`, find the top function (often a list lookup inside a loop or parsing by hand), replace it with a set or dict lookup or the csv module, and time both versions with `time.perf_counter()`.</details>
