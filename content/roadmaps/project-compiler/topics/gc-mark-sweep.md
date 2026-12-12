---
id: gc-mark-sweep
title: Mark and sweep garbage collection
lang: en
minutes: 25
tags: [compilers, memory, garbage-collection]
prereqs: [c-pointers-memory]
---

## Learn

Your virtual machine creates strings, functions and closures on the heap. Users of your language never call `free`, so the VM must find objects nobody can reach any more and free them. The simplest correct way is **mark and sweep**.

### Roots: where reachable things start

An object is alive if the program can still reach it. Reaching starts from the **roots**: values the VM uses directly.

- Every value on the VM's stack.
- Global variables.
- The functions of active call frames.
- Open upvalues and anything the compiler is building right now.

Anything reachable from a root, through any chain of references, is alive. Everything else is garbage.

### Mark, then sweep

```mermaid
flowchart LR
  R[Mark every root gray] --> T[Take a gray object]
  T --> B[Mark what it references gray, then it is black]
  B --> Q{More gray objects?}
  Q -- yes --> T
  Q -- no --> S[Sweep: free every unmarked object]
  S --> C[Clear the marks for next time]
```

<p class="caption">Gray objects are found but not yet scanned. When none are left, every reachable object is black and the rest can be freed.</p>

The VM keeps every object in one linked list, so the sweep can visit them all:

```c
static void sweep(void) {
    Obj* prev = NULL;
    Obj* obj = vm.objects;
    while (obj != NULL) {
        if (obj->isMarked) {           // alive: clear the mark for next time
            obj->isMarked = false;
            prev = obj;
            obj = obj->next;
        } else {                        // garbage: unlink and free it
            Obj* dead = obj;
            obj = obj->next;
            if (prev != NULL) prev->next = obj; else vm.objects = obj;
            freeObject(dead);
        }
    }
}
```

The gray objects wait on a separate stack, so marking a long chain does not need deep recursion.

### When to collect

Collecting after every allocation is correct but slow. A common rule: run the collector when the bytes allocated pass a threshold, then set the next threshold to twice what survived. A program that keeps more data collects less often.

### Stress testing

The worst GC bugs come from an object that is alive but not reachable from any root at that moment. For example, a new string held only in a C local variable while the VM allocates something else. Then the collector frees it, and the crash comes much later.

To find these bugs, add a debug switch that runs the collector on **every** allocation. Run all your tests with it on. Bugs that would appear once a week now appear at once. The usual fix is to push the value on the VM stack until it is stored somewhere safe.

<details><summary>Check yourself: during string concatenation, the VM pops both strings, then allocates the result. With stress mode on, it crashes. Why?</summary>

After the pops, the two input strings are not reachable from any root. The allocation runs the collector, which frees them before they are copied. Peek at them instead, and pop only after the new string exists.

</details>

### Common mistakes

- Forgetting a root, such as globals or the compiler's functions under construction.
- Popping values before an allocation that needs them.
- Not clearing marks after the sweep, so nothing is freed next time.
- Testing the collector only with small programs that never trigger it.

In one sentence: start from the roots, mark everything reachable, free the rest, and stress test by collecting on every allocation.

## Key points

- Alive means reachable from a root
- Roots: the VM stack, globals, call frames, open upvalues, the compiler's objects
- Mark spreads from gray to black; sweep frees everything unmarked
- Keep all objects in one list so the sweep can visit them
- Collect when allocation passes a growing threshold
- Stress mode collects on every allocation and exposes missing roots

## Explain it back

Explain mark and sweep in three steps, and why a value held only in a C local variable can be freed by mistake.

## Cards

Q: What makes an object alive in a mark and sweep collector?
A: It can be reached from a root.

Q: Name three kinds of roots in a bytecode VM.
A: The value stack, global variables and the call frames' functions.

Q: What does a gray object mean?
A: It was found but its references have not been scanned yet.

Q: What does the sweep phase do?
A: Walks every object and frees those that are not marked.

Q: Why run the collector on every allocation in testing?
A: To expose missing roots immediately instead of rarely.

## Quiz

### A crash appears only with stress mode on. What is the most likely cause?
- [ ] The threshold is too high
- [x] A live value was not reachable from any root during an allocation
- [ ] The sweep is too slow

## Practice

1. List every root in your VM, then write markRoots() so it marks each one.
   <details><summary>Solution</summary>Loop over the value stack from the bottom to the top and mark each value. Mark each call frame's closure, each open upvalue, every key and value in the globals table, and the functions the compiler is building. Each mark sets `isMarked` and pushes the object on the gray stack if it was not marked before.</details>
