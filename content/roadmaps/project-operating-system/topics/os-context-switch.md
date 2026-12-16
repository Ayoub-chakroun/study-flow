---
id: os-context-switch
title: Context switches and the scheduler
lang: en
minutes: 30
tags: [os, scheduler, context-switch, xv6]
prereqs: [system-calls-processes, os-paging]
---

## Learn

One CPU core can run only one thing at a time, yet ten programs seem to run at once. The kernel makes this work by stopping a task, saving where it was, and resuming another one many times a second. Saving and restoring is the **context switch**. Choosing who runs next is the **scheduler**.

### What "where it was" means

A running task is nothing more than the CPU's registers plus its memory. The program counter says which instruction is next, and the stack pointer says where its stack is. Save those registers somewhere safe and put back another task's, and the CPU is now running the other task.

Each task gets its own **kernel stack**, so a task stopped inside the kernel keeps its call chain. xv6 stores the saved registers in a small `struct context` inside each process.

### Why swtch saves so few registers

xv6 switches with `swtch(&old->context, &new->context)`, a short assembly routine. It saves only `ra`, `sp` and the callee-saved registers `s0` to `s11`. The C calling convention already made the caller save every other register before the call.

```asm
swtch:
  sd ra, 0(a0)      # save the return address of the old task
  sd sp, 8(a0)      # save its stack pointer
  # ... sd s0 to s11 ...
  ld ra, 0(a1)      # load the new task's return address
  ld sp, 8(a1)      # and its stack
  ret               # "returns" into the new task
```

Notice the trick: `ret` jumps to the new task's saved `ra`. So `swtch` is called by one task and returns in another.

### One full switch, step by step

1. A timer interrupt fires while task A runs in user mode.
2. The trap code saves A's user registers in its trap frame and calls `usertrap()`.
3. `usertrap()` sees a timer interrupt and calls `yield()`, which marks A as RUNNABLE.
4. `sched()` calls `swtch()` from A into the scheduler's context.
5. The scheduler loop finds the next RUNNABLE task, B, marks it RUNNING and switches into it.
6. B returns out of its own old `sched()` call and goes back to user mode.

```mermaid
flowchart LR
  A["Task A"] -->|timer, yield| S["Scheduler loop"]
  S -->|swtch| B["Task B"]
  B -->|timer, yield| S
  S -->|swtch| A
```

<p class="caption">xv6 never switches task to task directly. Every switch goes through the scheduler.</p>

<details><summary>Check yourself: when B starts running again, where does its code continue?</summary>
Right after the `swtch()` call inside B's own `sched()`, because that is the `ra` it saved when it was switched out.
</details>

### Starting a brand new task

A new task has never called `swtch`, so there is nothing to return into. Fake it: give it a fresh stack and set its saved `ra` to a start function. The first `swtch` into it then "returns" into that function, which sets up user mode.

```c
memset(&p->context, 0, sizeof(p->context));
p->context.ra = (uint64)forkret;           // first thing it runs
p->context.sp = p->kstack + PGSIZE;        // top of its own stack
```

### Round robin and its trade-offs

xv6 uses **round robin**: the scheduler loops over the process table and runs each RUNNABLE task until the next timer tick. It is fair and simple, but it ignores priority. A shorter time slice makes the system feel faster but spends more time switching.

<details><summary>Check yourself: why does a task that waits for the disk not use its time slice?</summary>
It calls sleep(), which marks it SLEEPING and switches away at once. The scheduler skips sleeping tasks until wakeup() marks them RUNNABLE.
</details>

### Common mistakes

- Giving a new task no stack, or the bottom of the stack instead of the top, since stacks grow down.
- Holding a lock with interrupts on, so the timer switches away and another task deadlocks on it.
- Saving registers into one task's context but loading from the wrong one.
- Forgetting that the scheduler itself needs its own context to switch back into.

In one sentence: a context switch saves one task's registers and stack pointer and loads another's, and the scheduler decides whose to load.

## Key points

- A task is its registers plus its memory, so saving registers pauses it
- Each task has its own kernel stack and saved context
- swtch saves only ra, sp and callee-saved registers
- Timer interrupts force yield(), and every switch goes through the scheduler
- A new task starts by faking a saved ra that points to a start function
- Round robin is fair and simple but has no priorities

## Explain it back

Explain how task A, running a loop in user mode, ends up paused while task B runs, naming each kernel function on the way.

## Cards

Q: What does a context switch save?
A: The registers of the stopped task, mainly its program counter and stack pointer.

Q: Why does xv6's swtch save only callee-saved registers?
A: It is called like a function, so the compiler already saved the caller-saved ones.

Q: How does a brand new task get started by swtch?
A: Its saved ra points to a start function, so the first switch returns into it.

Q: What forces a task that never sleeps to give up the CPU?
A: The timer interrupt, which leads to yield().

Q: What does round robin ignore?
A: Priority. Every runnable task gets the same time slice in turn.

## Quiz

### A new task's saved sp points to the bottom of its stack page. What happens when it runs?
- [ ] Nothing, the stack direction does not matter
- [x] Its first push writes below the page and corrupts other memory
- [ ] The scheduler skips it

### Why does every xv6 switch go through the scheduler's own context?
- [x] So the scheduler can choose the next task in one place, on its own stack
- [ ] Because RISC-V cannot jump between two tasks
- [ ] To save memory

## Practice

1. In your own kernel, write two tasks that print A and B in loops and switch between them with a timer interrupt.
   <details><summary>Solution</summary>Give each task a stack and a context with ra set to its function. Write a swtch routine that saves and loads ra, sp and the callee-saved registers. Program the timer, and in the interrupt handler call a yield that switches to the other task. The output should mix A and B in runs.</details>
2. Add a priority field and change the scheduler so a high-priority task runs before low ones. What happens to a low task if a high one never sleeps?
   <details><summary>Solution</summary>Scan for the highest-priority RUNNABLE task each time. A low task never runs while a high one stays runnable. This is starvation, and aging, slowly raising the priority of tasks that wait, fixes it.</details>
