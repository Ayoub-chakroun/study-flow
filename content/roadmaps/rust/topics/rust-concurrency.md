---
id: rust-concurrency
title: Threads and shared state in Rust
lang: en
minutes: 25
tags: [rust, concurrency, threads]
prereqs: [rust-ownership]
---

## Learn

Running work on several CPU cores at once can make a program many times faster. In most languages it also brings **data races**: two threads change the same memory at once and the result is random. Rust's ownership rules turn data races into compile errors.

### Spawning threads

```rust
use std::thread;

let handles: Vec<_> = (0..4)
    .map(|i| thread::spawn(move || i * i))   // move: the thread owns i
    .collect();

for h in handles {
    println!("{}", h.join().unwrap());       // wait and get the result
}
```

`move` gives the closure ownership of what it uses, because the thread may outlive the current function.

### Channels: send messages

```rust
use std::sync::mpsc;

let (tx, rx) = mpsc::channel();
for path in paths {
    let tx = tx.clone();
    thread::spawn(move || {
        let count = count_matches(&path);
        tx.send((path, count)).unwrap();
    });
}
drop(tx);                        // close our copy so the loop below ends
for (path, count) in rx {
    println!("{path}: {count}");
}
```

Sending a value moves it to the receiving thread, so two threads never own it at the same time.

```mermaid
flowchart LR
  T1[Thread 1] -->|send| CH[[Channel]]
  T2[Thread 2] -->|send| CH
  T3[Thread 3] -->|send| CH
  CH -->|receive| M[Main thread]
```

<p class="caption">Each value moves through the channel to one receiver, so no two threads own it at once.</p>

### Shared state: Arc and Mutex

```rust
use std::sync::{Arc, Mutex};

let total = Arc::new(Mutex::new(0));
let mut handles = vec![];
for chunk in chunks {
    let total = Arc::clone(&total);
    handles.push(thread::spawn(move || {
        let n = count(&chunk);
        *total.lock().unwrap() += n;     // the lock is released at the end of the statement
    }));
}
for h in handles { h.join().unwrap(); }
```

| Type | Job |
| --- | --- |
| `Arc<T>` | Shared ownership across threads (atomic reference count) |
| `Mutex<T>` | One thread at a time may change the inside |
| `RwLock<T>` | Many readers or one writer |

The compiler refuses `Rc` or a plain reference here, because they are not safe to share across threads. These rules are expressed by the `Send` and `Sync` traits.

### Easier: rayon

For "do this to every item in parallel", the `rayon` crate turns an iterator parallel with one word:

```rust
use rayon::prelude::*;
let total: usize = files.par_iter().map(|f| count_matches(f)).sum();
```

### Measure

More threads do not always help. Small tasks cost more to coordinate than to run, and disk speed may be the real limit. Time the old and new versions on real data, for example with `std::time::Instant` or the `criterion` crate.


<details><summary>Check yourself: why does the loop over rx never end if you forget drop(tx)?</summary>

The receiver stops only when every sender is gone. The original `tx` is still alive in main, so `rx` keeps waiting for more messages.

</details>

### Common mistakes

- Forgetting `move`, so the thread tries to borrow data that may not live long enough.
- Holding a Mutex lock during slow work, so every other thread waits.
- Spawning one thread per tiny task.
- Adding threads without timing the result.

In one sentence: move data into threads, pass messages through channels, share with Arc and Mutex when you must, and measure the gain.

## Key points

- thread::spawn starts a thread; join waits for it
- move closures give the thread ownership of its data
- Channels move values between threads
- Arc shares ownership; Mutex allows one writer at a time
- The compiler rejects data races through Send and Sync
- rayon parallelises iterators simply
- Always measure the speed-up

## Explain it back

Explain why Rust rejects sharing an Rc between threads but accepts an Arc.

## Cards

Q: Why do thread closures usually need move?
A: The thread may outlive the function, so it must own its data.

Q: What does Arc add over Rc?
A: Atomic reference counting, safe across threads.

Q: What does a Mutex guarantee?
A: Only one thread at a time can access the value inside.

Q: How does a channel avoid data races?
A: Sending moves the value, so only one thread owns it.

Q: Which crate makes iterators parallel?
A: rayon

## Quiz

### Four threads add to one counter. What do you wrap the counter in?
- [ ] Rc<RefCell<i32>>
- [x] Arc<Mutex<i32>>
- [ ] &mut i32

## Practice

1. Count lines in every file of a folder using one thread per file and a channel, then compare the time with a single-threaded version.
   <details><summary>Solution</summary>Collect paths, spawn a thread per path that sends `(path, lines)` through a cloned `tx`, `drop(tx)`, sum from `rx`. Time both versions with `Instant::now()` and `elapsed()` on the same folder, run several times.</details>
