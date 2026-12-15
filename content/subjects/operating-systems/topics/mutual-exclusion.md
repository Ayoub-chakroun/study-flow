---
id: mutual-exclusion
title: Critical sections and busy waiting (chapter 2, part 1)
lang: en
minutes: 30
tags: [os, synchronization, critical-section, peterson]
prereqs: [system-calls-processes]
sources:
  - title: Chapitre 2, communication inter-processus
    url: https://drive.google.com/file/d/1OHSJzgfggjGIXvZIMeS-1zdOeZ8BXmJR/view
---

## Learn

### The problem: two processes, one balance

An account holds 100. Process A withdraws 20 and process B withdraws 50. Each one reads the balance, subtracts, then writes the result back.

| Step | A | B | Balance in memory |
|---|---|---|---|
| 1 | reads 100 | | 100 |
| 2 | | reads 100 | 100 |
| 3 | writes 100 − 20 = 80 | | 80 |
| 4 | | writes 100 − 50 = 50 | 50 |

The final balance is 50 instead of 30: A's withdrawal is lost. The cause is that the read-modify-write cycle was interrupted in the middle.

The OS shares resources (above all the processor) between concurrent processes. This raises two kinds of problems:

- **Competition** for resources: the OS settles conflicts, transparently for the processes.
- **Cooperation** on a common task: planned in each process's code, using **synchronization primitives**.

### Exclusive resources and the critical section

Some resources allow only one user at a time: this is **mutual exclusion** (exclusion mutuelle). Examples: a printer, shared data updated by read-modify-write cycles (a record in a file), and OS data that both the main code and interrupt handlers modify.

The part of a program that accesses shared data is its **critical section** (section critique, SC). If one process is in its critical section, all others must stay out of theirs. They keep running elsewhere.

Every process follows the same protocol:

1. `entrer_SC`: ask for access. If someone is inside, wait.
2. `Section_Critique`: do the work alone.
3. `Quitter_SC`: declare the section free for the others.

### The four conditions

For parallel processes to cooperate correctly on a shared object:

1. Two processes are never in their critical sections at the same time.
2. No assumption is made about the speed of the processes.
3. A process suspended outside its critical section must not block the others.
4. No process waits too long before entering its critical section.

Being in a critical section is a special status: the others are blocked meanwhile. So a critical section must be **short**.

### Two ways to wait

- **Busy waiting** (attente active): the process loops, checking a variable again and again. Like knocking on an office door every 5 seconds asking "Is it free?". It wastes CPU time.
- **Sleep and wakeup** (attente non active): the process is put to sleep (blocked) and taken off the processor. The process leaving the critical section wakes it up. Much more efficient: the CPU does other work meanwhile.

This lesson covers the busy-waiting solutions. The next one covers semaphores and monitors.

### Solution 1: disabling interrupts

An interrupt can stop a program in the middle of its critical section. So the idea is to mask interrupts before entering and unmask them when leaving.

```c
while (1) {
    /* section restante */
    masquer_interruptions();     /* CPU ignores hardware interrupts */
    /* section critique */
    demasquer_interruptions();
}
```

Limits:

- **Permanent blocking risk**: if a bug or crash happens inside the critical section, interrupts stay masked and the processor no longer answers any event.
- **Back to single-programming**: the scheduler is driven by the clock interrupt, so no context switch can happen. Multitasking is lost meanwhile.
- **Too much privilege**: masking interrupts is a privileged instruction. A user process that could use it could take over the processor.

It is fine for very short critical sections inside the kernel, but not as a general solution.

### Solution 2: a lock variable

A **lock** (verrou) is a shared variable with two operations: `lock` takes it (or waits if it is taken), `unlock` frees it. The first idea is a shared boolean `v`, false when the section is free.

```text
Var v : SHARED BOOLEEN (:= false)
P1 : Test1 : if v then goto Test1      // wait
             else v := true            // lock
                  Section critique
                  v := false           // unlock
P2 : same code with Test2
```

This solution **does not ensure mutual exclusion**. P1 and P2 can test `v` at the same moment. Both see false, both set `v := true`, and both enter the critical section. Testing and setting are two separate steps, and a switch can fall between them. It also uses busy waiting.

### Solution 3: strict alternation

A shared variable `passage` (1 or 2) gives the number of the process allowed to enter. Each process politely hands the turn to its partner when it leaves.

```text
Var passage : SHARED INTEGER (:= 1)
P1 : Test1 : if passage <> 1 then goto Test1
             else Section critique
                  passage := 2
P2 : Test2 : if passage <> 2 then goto Test2
             else Section critique
                  passage := 1
```

This one **does ensure mutual exclusion**: only the process whose number is in `passage` can enter, and `passage` changes only after the critical section.

But it imposes a strict alternation P1, P2, P1, P2… Suppose P1 leaves its critical section and ends. Its last line (`passage := 2`) lets P2 enter once. Then P2 sets `passage := 1`, and P2 can never enter again. A process outside its critical section blocks the other: **condition 3 is violated**. It also uses busy waiting.

### Solution 4: Peterson's algorithm

Peterson's solution synchronizes two processes with busy waiting, with no special hardware. It uses two shared variables:

```c
boolean flag[2];   /* flag[i] = true if Pi wants to enter */
int turn;          /* whose turn it is */
```

Each process says "I want to enter" and then "I give you priority":

```c
/* code of Pi, where j is the other process */
flag[i] = true;
turn = j;
while (flag[j] && turn == j)
    ;                     /* wait */
/* section critique */
flag[i] = false;
```

**Example: both want to enter at the same time.**

1. P0 runs `flag[0] = true; turn = 1;`
2. P1 runs `flag[1] = true; turn = 0;`

Now `turn` is 0, the last value written (by P1).

- P0 tests `flag[1] && turn == 1`: flag[1] is true but turn == 1 is false. The condition is false, so **P0 enters**.
- P1 tests `flag[0] && turn == 0`: both are true, so **P1 waits**.

Only one enters, even when they try simultaneously. The process that wrote `turn` last is the one that waits. When P0 leaves, it sets `flag[0] = false`, and P1's condition becomes false: P1 enters.

### Conclusion: what is still missing

All these solutions use busy waiting, which hurts performance. A good mechanism should:

- ensure mutual exclusion;
- never let a process blocked outside its critical section stop the others;
- avoid busy waiting.

Peterson meets the first two. Semaphores and monitors meet all three.

| Solution | Mutual exclusion? | Main problem |
|---|---|---|
| Disabling interrupts | yes (one CPU) | dangerous, kills multitasking, privileged |
| Lock variable | **no** | test and set can interleave |
| Strict alternation | yes | a process outside its SC can block the other |
| Peterson | yes | busy waiting |

<details><summary>Check yourself: why is a critical section kept short?</summary>

While one process is inside, every other process that wants to enter is blocked. A long critical section makes all of them wait.

</details>

### Two more proposals seen in exams

Exam questions often give a "nearly right" algorithm and ask whether it works. Two classic ones use only the two flags.

**Proposal A: raise my flag, then wait.**

```c
flag[i] = true;
while (flag[j])
    ;                     /* wait */
/* section critique */
flag[i] = false;
```

Mutual exclusion holds: a process enters only when the other's flag is false, and its own flag is already up. But if P0 and P1 both raise their flags before either tests, both loop forever. This is a **deadlock**.

**Proposal B: wait, then raise my flag.**

```c
while (flag[j])
    ;                     /* wait */
flag[i] = true;
/* section critique */
flag[i] = false;
```

Both processes can test while the two flags are still false, and both enter. Mutual exclusion fails, as with the lock variable.

Peterson is proposal A plus the `turn` variable. When both flags are up, `turn` decides, so nobody waits forever.

### Deadlock and starvation

- **Deadlock** (interblocage): each process waits for something that only another waiting process can give. Nobody ever moves again.
- **Starvation** (famine): one process waits without end while the others keep moving. The system works, but not for that process.

Condition 4 (no endless wait) forbids both.

### Hardware help: the TSL instruction

Some courses add a hardware solution. Many processors have an instruction that tests and sets a lock in one atomic move, called **TSL** (Test and Set Lock).

```text
entrer_SC:  TSL R, verrou    | copy verrou into R and set verrou to 1, in one move
            CMP R, 0         | was the lock free?
            JNE entrer_SC    | no: try again
            RET              | yes: enter
quitter_SC: MOV verrou, 0    | free the lock
```

The test and the set cannot be split, so the flaw of the lock variable is gone. TSL still waits by looping.

<details><summary>Check yourself: what is the difference between a deadlock and starvation?</summary>

In a deadlock, every process of the group is stuck and nobody moves. In starvation, the others keep moving, but one process never gets its turn.

</details>

### Worked example: checking a solution against the four conditions

**Task** (exam style): does strict alternation respect the four conditions? Justify each one.

**Step 1: condition 1, never two inside.** `passage` holds 1 or 2, never both. A process enters only when `passage` holds its number, and `passage` changes only after the critical section. So two processes are never inside together: **respected**.

**Step 2: condition 2, no speed assumption.** The code works whatever the speed of P1 and P2. A slow process only delays the other. **Respected.**

**Step 3: condition 3, a process outside must not block the others.** P1 ends after its critical section and leaves `passage = 2`. P2 enters once and sets `passage := 1`. Now P2 loops forever on `passage <> 2`, though nobody is inside. **Violated.**

**Step 4: condition 4, no endless wait.** From Step 3, P2 can wait forever. **Violated** too.

**Check the result.** Mutual exclusion holds, but conditions 3 and 4 fail, and the process waits by looping (busy waiting). Peterson's algorithm fixes conditions 3 and 4.

### Worked example: checking proposal A against the four conditions

**Task** (exam style): two processes run `flag[i] = true; while (flag[j]); section critique; flag[i] = false;`, with both flags false at the start. Check the four conditions.

**Step 1: try to block both.** Switch between the processes after each line:

| Line run | flag[0] | flag[1] | Effect |
|---|---|---|---|
| P0: flag[0] = true | true | false | P0 wants to enter |
| P1: flag[1] = true | true | true | P1 wants to enter |
| P0 tests flag[1] | true | true | true, P0 loops |
| P1 tests flag[0] | true | true | true, P1 loops |

Nobody can set a flag back to false, so both loop forever.

**Step 2: condition 1, never two inside.** Each process raises its flag before it tests. The one that tests second always sees the other flag up. So two processes are never inside together: **respected**.

**Step 3: condition 2, no speed assumption.** No line depends on speed. **Respected.**

**Step 4: condition 3, a process outside must not block the others.** Outside its section, a process has its flag down, so it blocks nobody. **Respected.**

**Step 5: condition 4, no endless wait.** Step 1 shows both waiting forever. **Violated**: it is a deadlock.

**Check the result.** Mutual exclusion holds, but the algorithm can deadlock, and it waits by looping. Adding `turn`, as in Peterson, breaks the tie.

### Common mistakes

- **Saying the lock variable ensures mutual exclusion.** It does not: both processes can test `v` before either sets it.
- **Saying strict alternation breaks mutual exclusion.** It ensures it. Its fault is condition 3: a process outside its section can block the other.
- **Taking the wrong winner in Peterson.** Look at the last value written to `turn`. The process that wrote it last waits.
- **Calling Peterson free of busy waiting.** The `while` loop keeps testing, so it is busy waiting.
- **Thinking masking interrupts is fine for user programs.** It is privileged, stops multitasking and can freeze the machine if the section crashes.
- **Calling an algorithm correct because mutual exclusion holds.** Check condition 4 too: two flags without `turn` can deadlock.
- **Mixing up deadlock and starvation.** In a deadlock nobody moves; in starvation the others move and one process waits forever.
- **Writing `turn = i` in Peterson.** Each process must give the turn to the other (`turn = j`). With `turn = i`, both can enter.

### In one sentence

Only one process at a time may be in a critical section; Peterson achieves this for two processes, but it still waits in a loop.

## Learn (beginner)

### What you will be able to do

- Show with a table how two processes can lose an update.
- Say what a critical section is and list the four conditions.
- Say, for each busy-waiting solution, whether it ensures mutual exclusion and what goes wrong.
- Say which process enters first in Peterson's algorithm.
- Spot a deadlock in an algorithm that uses two flags.

### Step 1: two processes change the same value

Two processes run "at the same time". On one processor, the system switches between them very often, and it can switch in the middle of any line.

Take `x = x + 1`. The processor does it in three small moves: read `x`, add 1, write `x`. Imagine two cashiers updating the same paper total. Each copies the total, adds on their calculator, then writes the new total.

With `x = 5` and two processes doing `x = x + 1`:

| Move | P1 | P2 | x in memory |
|---|---|---|---|
| 1 | reads 5 | | 5 |
| 2 | | reads 5 | 5 |
| 3 | writes 6 | | 6 |
| 4 | | writes 6 | 6 |

We expected 7 and got 6: one increment is lost. This is a **race condition**: the result depends on who runs when.

<details><summary>Try it: with the moves in the order P1 read, P1 write, P2 read, P2 write, what is x?</summary>

7. P2 reads after P1 has written 6, so it writes 7. The error only happens when a switch falls between a read and its write.

</details>

### Step 2: the critical section

The **critical section** is the part of the code that touches the shared value. Here it is `x = x + 1`. The rule is **mutual exclusion**: while one process is in its critical section, no other process may enter its own.

Every process follows the same three steps:

1. `entrer_SC`: ask to enter, and wait if someone is inside.
2. the critical section itself, done alone;
3. `Quitter_SC`: say the section is free.

Think of a single bathroom with a lock. You check the door, you go in alone, and you unlock when you leave.

<details><summary>Try it: two processes only read x and never write it. Is that a critical section?</summary>

No. Reading alone cannot lose an update. The problem needs at least one process that writes.

</details>

### Step 3: the four conditions

A good solution must respect four conditions:

1. Never two processes in their critical sections at the same time.
2. No assumption on the speed of the processes.
3. A process outside its critical section must not block the others.
4. No process waits forever to enter.

Exam questions often ask "which condition is violated?". Condition 1 is mutual exclusion itself. Condition 3 is the one strict alternation breaks.

<details><summary>Try it: a solution lets nobody in after one process stops for good. Which condition fails?</summary>

Condition 3, and then condition 4, because the others wait forever.

</details>

### Step 4: busy waiting or sleeping

A process that cannot enter has two ways to wait.

- **Busy waiting**: it loops and tests a variable again and again, like knocking on the door every 5 seconds. It burns processor time doing nothing.
- **Sleeping**: the system blocks it and wakes it when the section is free. No processor time is wasted.

All four solutions in this lesson use busy waiting, or switch off interrupts. Semaphores, in the next lesson, use sleeping.

<details><summary>Try it: `while (occupe) ;` is which kind of waiting?</summary>

Busy waiting: the loop keeps testing `occupe` and uses the processor the whole time.

</details>

### Step 5: masking interrupts

The system switches processes when an interrupt arrives (for example the clock). So one idea is to mask interrupts before the critical section and unmask them after.

It works on one processor, but it is dangerous. If the program crashes inside, interrupts stay off and the machine stops answering. Nothing else can run meanwhile. And masking is a privileged instruction, so a user program may not do it.

<details><summary>Try it: who may use this solution safely?</summary>

The kernel itself, for very short critical sections. Not user programs.

</details>

### Step 6: the lock variable fails

Idea: a shared boolean `v`, false when the room is free. Test it; if it is false, set it to true and go in; set it back to false when leaving.

The test and the set are two separate moves. A switch can fall between them:

| Move | P1 | P2 | v |
|---|---|---|---|
| 1 | tests v: false | | false |
| 2 | | tests v: false | false |
| 3 | sets v = true, enters | | true |
| 4 | | sets v = true, enters | true |

Both are inside: **no mutual exclusion**. It is the same mistake as in Step 1, moved to the lock itself.

<details><summary>Try it: what would make the lock variable work?</summary>

Testing and setting `v` in one move that nothing can cut. A plain read followed by a write cannot guarantee that.

</details>

### Step 7: strict alternation

Idea: a shared integer `passage` says whose turn it is (1 or 2). P1 enters only when `passage = 1` and gives the turn to P2 when it leaves, and the other way round.

Mutual exclusion holds: only one number fits in `passage`. But the turns must alternate P1, P2, P1, P2. If P1 stops for good after its turn, P2 enters once, gives the turn back to P1, and then waits forever. A process outside its section (P1) blocks the other: **condition 3 fails**.

<details><summary>Try it: P2 wants to enter twice in a row while P1 does other work. Can it?</summary>

No. After its first entry it sets `passage := 1` and must wait for P1 to enter and leave.

</details>

### Step 8: Peterson's algorithm

Peterson's algorithm uses two shared variables. `flag[i]` is true when Pi wants to enter. `turn` says who must give way.

```c
/* code of Pi; j is the other process */
flag[i] = true;            /* I want to enter */
turn = j;                  /* but you go first */
while (flag[j] && turn == j)
    ;                      /* wait */
/* critical section */
flag[i] = false;           /* I leave */
```

Line by line: Pi says it wants to enter, then politely gives the turn away. It waits only while the other also wants to enter and it is the other's turn. On leaving, it lowers its flag.

When both arrive together, both write `turn`. Only the **last** value stays. The one who wrote last gave way last, so **it waits**, and the other enters.

```mermaid
flowchart TD
  A["Pi: flag i = true, turn = j"] --> B{"flag j true AND turn == j?"}
  B -- yes --> B
  B -- no --> C[critical section]
  C --> D[flag i = false]
```
<p class="caption">Pi loops on the test while the other wants in and has the turn.</p>

It respects the four conditions, but it still loops while waiting.

<details><summary>Try it: P0 writes turn = 1, then P1 writes turn = 0. Who enters?</summary>

P0. The last value is 0, written by P1. P1's test `flag[0] && turn == 0` is true, so P1 waits. P0's test `turn == 1` is false, so P0 enters.

</details>

### Step 9: two flags, and the order of the lines

A flag says "I want to enter". Where you raise it changes everything.

- **Raise your flag, then wait** until the other's is down: only one can enter. But if both raise their flags at the same moment, both wait forever. That is a **deadlock**.
- **Wait first, then raise your flag**: both can pass the test before either flag is up, and both enter.

Peterson adds `turn` to break the tie when both flags are up.

<details><summary>Try it: in "flag[i] = true; while (flag[j]);", which condition fails?</summary>

Condition 4. After both raise their flags, both wait forever: a deadlock. Mutual exclusion still holds.

</details>

### Exam recipe: "does this solution ensure mutual exclusion?"

1. Find the shared variables and the code before the critical section.
2. Try to put both processes inside: let P1 run until just before it changes the variable, then let P2 run.
3. If both can be inside, write the interleaving as a table: the answer is no.
4. If not, say why only one value lets a process in.
5. Then check condition 3: stop one process outside its section for good. Can the other still enter?
6. Finish by saying whether it uses busy waiting.

### Exam recipe: who enters in Peterson?

1. Write the order of the writes to `turn`.
2. Take the **last** value of `turn`.
3. The process that wrote that value waits; the other enters.
4. When the one inside sets its flag to false, the waiting one enters.

### Exam recipe: is there a deadlock?

1. Run each process up to its waiting loop, one line at a time, switching after each line.
2. Write the shared variables after each line in a table.
3. If every process is stuck in a loop and none can change the variables, it is a deadlock: condition 4 fails.
4. If one can always go through, look for starvation: can the same process lose every time?

### Exam-style exercise, solved slowly

**Exercise.** A student proposes this solution for two processes, with `occupe` shared and false at the start:

```text
while (occupe) ;      // wait
occupe = true;
section critique
occupe = false;
```

Does it ensure mutual exclusion? Does it use busy waiting?

1. **Shared variable.** `occupe`, false at the start. This is the lock variable from Step 6.
2. **Try to put both inside.** P1 tests `occupe`: false, so it leaves the loop. The system switches before P1 sets it to true.
3. **P2 runs.** P2 tests `occupe`: still false. It leaves the loop, sets `occupe = true` and enters.
4. **Back to P1.** P1 continues at `occupe = true` and enters too. Both are inside.
5. **Conclusion on mutual exclusion.** No, because test and set are two separate moves.
6. **Waiting.** `while (occupe) ;` loops and tests again and again: busy waiting.

**Answer:** it does not ensure mutual exclusion, and it uses busy waiting.

### Second exam-style exercise: a wrong Peterson

**Exercise.** A student writes Peterson with `turn = i` instead of `turn = j`:

```c
flag[i] = true;
turn = i;
while (flag[j] && turn == j)
    ;                     /* wait */
/* section critique */
flag[i] = false;
```

Does it ensure mutual exclusion?

1. **P0 starts.** It runs `flag[0] = true; turn = 0;`.
2. **P0 tests.** `flag[1] && turn == 1`: flag[1] is false, so the test is false and P0 enters.
3. **P1 starts.** It runs `flag[1] = true; turn = 1;`.
4. **P1 tests.** `flag[0] && turn == 0`: flag[0] is true, but `turn` is 1, so the test is false. P1 enters too.
5. **Conclusion.** Both are inside.

**Answer:** no. Each process gives priority to itself, so the waiting test can be false for both. With `turn = j`, the last writer of `turn` waits, as in the real algorithm.

### Remember this

- `x = x + 1` is read, add, write: a switch in between can lose an update.
- Critical section: one process at a time. Four conditions; strict alternation breaks the third.
- Lock variable: no mutual exclusion (test and set can interleave).
- Peterson: the process that wrote `turn` last waits.
- All these solutions wait by looping, which wastes the processor.
- Flag, then wait: mutual exclusion, but deadlock. Wait, then flag: no mutual exclusion.
- Deadlock: nobody moves. Starvation: one process waits forever while the others move.
- In Peterson, `turn = j` (give priority to the other), never `turn = i`.

## Key points

- A critical section is code that accesses shared data; only one process may be inside.
- Four conditions: exclusion, no speed assumption, no blocking from outside the SC, no endless wait.
- Busy waiting loops and wastes CPU; sleep/wakeup blocks the process instead.
- Masking interrupts: risky, removes multitasking, privileged.
- The simple lock variable fails: both processes can see false and enter.
- Strict alternation ensures exclusion but breaks condition 3.
- Peterson: flag[i] = true, turn = j, wait while flag[j] && turn == j. The last to write turn waits.
- `flag[i] = true; while (flag[j]);` ensures mutual exclusion but can deadlock; testing before raising the flag breaks mutual exclusion.
- Deadlock: every process waits for another; starvation: one process waits forever while others go on.
- TSL tests and sets a lock in one atomic instruction, but it still waits by looping.

## Cards

Q: What is a critical section?
A: The part of a program that accesses shared data. Only one process may be in its critical section at a time.

Q: The four conditions for correct cooperation?
A: No two processes in their SC together; no speed assumption; a process outside its SC never blocks others; no process waits too long.

Q: Busy waiting versus sleep/wakeup?
A: Busy waiting loops on a test and wastes CPU. Sleep/wakeup blocks the process until the leaving process wakes it.

Q: Three limits of disabling interrupts?
A: A crash in the SC blocks the system; no context switch so no multitasking; it is a privileged instruction a user process should not have.

Q: Why does the simple boolean lock fail?
A: Both processes can test v = false at the same moment, then both set it to true and both enter.

Q: What is wrong with strict alternation?
A: It forces P1, P2, P1… If one process stops outside its SC, the other can no longer enter (condition 3).

Q: Peterson's two shared variables?
A: flag[2] (who wants to enter) and turn (who has priority).

Q: Peterson's entry code for Pi?
A: flag[i] = true; turn = j; while (flag[j] && turn == j) wait;

Q: In Peterson, both set turn. Who enters?
A: The one who did not write turn last. The last writer gives priority away and waits.

Q: What do all busy-waiting solutions lack?
A: Efficiency: waiting processes burn CPU time. Semaphores and monitors avoid this.

Q: What is a deadlock?
A: Every process of a group waits for something that only another waiting process can give, so none of them ever moves again.

Q: What is starvation?
A: One process waits without end while the other processes keep going.

Q: flag[i] = true; while (flag[j]); what is wrong with it?
A: Mutual exclusion holds, but if both processes raise their flags before testing, both loop forever: a deadlock.

Q: What does the TSL instruction do?
A: In one atomic move, it copies the lock into a register and sets the lock to 1. The test and the set cannot be split, so two processes cannot both see a free lock.

## Quiz

### Which solution does NOT ensure mutual exclusion?
- [ ] Strict alternation
- [x] A simple shared boolean lock
- [ ] Peterson's algorithm
> Testing v and setting it are separate steps; both processes can pass the test.

### Strict alternation violates which condition?
- [ ] Two processes never in the SC together
- [x] A process outside its SC must not block the others
- [ ] No assumption on speeds
> If P1 ends, P2 enters once and is then blocked forever.

### P0 runs flag[0]=true; turn=1; then P1 runs flag[1]=true; turn=0. Who enters first?
- [x] P0
- [ ] P1
- [ ] Both
- [ ] Neither
> turn = 0, so P0's condition (turn == 1) is false and P0 enters. P1's condition is true, so it waits.

### Why is masking interrupts unsuitable for user processes?
- [ ] It is too slow
- [x] It is privileged and lets a process monopolize the CPU
- [ ] It does not ensure mutual exclusion on one CPU
> It also stops the clock-driven scheduler.

### Which way of waiting does Peterson's algorithm use?
- [x] Busy waiting
- [ ] Sleep and wakeup
> The process loops on the while condition.

### Both processes run "flag[i] = true; while (flag[j]);" at the same time. What happens?
- [ ] Both enter the critical section
- [x] Both wait forever
- [ ] P0 always enters first
> Each one sees the other's flag up: a deadlock. Mutual exclusion still holds.

### In Peterson's algorithm, a student writes turn = i instead of turn = j. Then:
- [x] Both processes can be in the critical section together
- [ ] It still works
- [ ] Both processes wait forever
> Each process gives priority to itself, so both waiting tests can be false.

## Practice

1. Two processes increment a shared counter `x = 5` with `x = x + 1`, done as read, add, write. Show an interleaving that ends with 6 instead of 7.
   <details><summary>Solution</summary>

   P1 reads 5. P2 reads 5. P1 writes 6. P2 writes 6. Final value 6: one increment is lost. The increment is a critical section and must be protected.

   </details>

2. With Peterson's algorithm, P1 runs `flag[1]=true; turn=0;` first, then P0 runs `flag[0]=true; turn=1;`. Who enters? What happens when it leaves?
   <details><summary>Solution</summary>

   The last value of turn is 1 (written by P0). P1 tests `flag[0] && turn == 0`: turn == 0 is false, so P1 enters. P0 tests `flag[1] && turn == 1`: both are true, so P0 waits. When P1 leaves, it sets `flag[1] = false`. P0's condition becomes false and P0 enters.

   </details>

3. Check `while (flag[j]); flag[i] = true; section critique; flag[i] = false;` against conditions 1, 3 and 4. Both flags are false at the start.
   <details><summary>Solution</summary>

   **Condition 1 fails.** P0 tests flag[1]: false, so it leaves the loop. The system switches before P0 raises its flag. P1 tests flag[0]: false, raises flag[1] and enters. P0 resumes, raises flag[0] and enters too. Both are inside.

   **Conditions 3 and 4 hold.** Outside its section a process has its flag down, so it blocks nobody, and no interleaving leaves both waiting. The algorithm is still wrong, because condition 1 fails, and it waits by looping.

   </details>
