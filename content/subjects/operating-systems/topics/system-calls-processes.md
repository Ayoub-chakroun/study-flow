---
id: system-calls-processes
title: System calls and processes (chapter 1)
lang: en
minutes: 30
tags: [os, processes, fork, exec, wait]
prereqs: []
sources:
  - title: Chapitre 1, les appels système
    url: https://drive.google.com/file/d/1-W4ev-rttpPBsOcpV_QQ9lfoeWRZh-JY/view
---

## Learn

### Kernel mode and user mode

The processor runs in two modes. In **kernel mode** (mode noyau) the code can do anything: touch the hardware, all of memory, every instruction. In **user mode** (mode utilisateur) a program is limited to its own memory and safe instructions.

A normal program runs in user mode. When it needs something only the kernel may do, such as reading a file or creating a process, it makes a **system call** (appel système). The processor switches to kernel mode, the kernel does the work, then control returns to the program in user mode.

<figure class="fig">
<svg viewBox="0 0 340 192" role="img" aria-label="A system call goes from user mode to kernel mode and back">
<rect class="f-a" x="3" y="2" width="164" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="85" y="21.7">Program</text>
<text class="f-xs" x="85" y="37.7">user mode</text>
<rect class="f-a" x="173" y="2" width="164" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="255" y="21.7">Kernel</text>
<text class="f-xs" x="255" y="37.7">kernel mode</text>
<path class="f-conn f-dash" d="M85,48 V190 M255,48 V190"/>
<text class="f-s f-ink f-halo" x="170" y="79.0">system call, e.g.</text>
<text class="f-s f-ink f-halo" x="170" y="96.0">fork(), open()</text>
<path class="f-line" d="M85,108 L245.0,108"/>
<polygon class="f-head" points="253.0,108 242.0,102 242.0,114"/>
<text class="f-s f-ink f-halo" x="170" y="139.0">result returned, back to</text>
<text class="f-s f-ink f-halo" x="170" y="156.0">user mode</text>
<path class="f-line f-dash" d="M255,168 L95.0,168"/>
<polygon class="f-head" points="87.0,168 98.0,162 98.0,174"/>
</svg>
</figure>

### PID, PPID and GID

Every Linux process has identifiers:

- **PID** (Process ID): its unique number. Read it with `getpid()`.
- **PPID** (Parent PID): the PID of the process that created it. Read it with `getppid()`.
- **GID** (Group ID): the process group it belongs to. Two processes with the same PPID are usually in the same group.

### Creating a process: fork()

The shell creates a new process each time you type a command. It does this in two steps: `fork()` clones the current process, then `exec()` replaces the clone's code with the command.

```c
#include <unistd.h>
#include <sys/types.h>
pid_t fork(void);
```

`fork()` takes no parameter. It makes an almost exact copy of the calling process. After the call, **two** processes run the next line in parallel: the parent (père) and the new child (fils).

The return value is how each one knows who it is:

| Return value | Where |
|---|---|
| `0` | in the child |
| `> 0` (the child's PID) | in the parent |
| `-1` | error, no child created (`errno` is set) |

`fork()` fails when the maximum number of processes (for the user or the system) is reached, or when the kernel cannot allocate enough memory.

```c
pid_t nouv_pid = fork();
if (nouv_pid == -1) {
    printf("Erreur de création\n");
} else if (nouv_pid == 0) {          /* child */
    printf("Je suis le fils: pid=%d\n", getpid());
    printf("Mon père: ppid=%d\n", getppid());
} else {                             /* parent */
    printf("Je suis le père: pid=%d\n", getpid());
    printf("Mon fils: %d\n", nouv_pid);
}
```

A parent can call `fork()` several times, and a child can fork too. This builds a **process tree**. The command `pstree` shows it.

<details><summary>Check yourself: how many processes after <code>fork(); fork();</code>?</summary>

Four. The first `fork()` gives 2 processes. Both run the second `fork()`, so each one doubles: 4. In general, n calls in a row give 2ⁿ processes.

</details>

### Copy-on-write

Copying all the parent's memory at each `fork()` would be slow. Linux uses **copy-on-write** (COW) instead:

1. After `fork()`, parent and child share the same physical memory.
2. As long as they only read, nothing is copied.
3. At the first write to a page, only that page is duplicated.
4. Result: a big saving in time and memory.

### Replacing the program: execve() and its variants

`execve()` replaces the program of the current process with another program. The PID stays the same; the code, data and stack are new.

```c
#include <unistd.h>
int execve(const char *filename, char **argv, char **envp);
```

- `filename`: path of the executable.
- `argv`: the argument array, ending with `NULL`.
- `envp`: the environment variables, ending with `NULL`.

> If `execve()` succeeds, it **never returns**. Any line after it runs only if it failed.

`execve()` is the real system call. The other variants are library functions built on it:

| Function | Arguments given as | Searches `PATH`? | Environment |
|---|---|---|---|
| `execl` | a list | no | inherited |
| `execlp` | a list | yes | inherited |
| `execle` | a list | no | given |
| `execv` | an array (vector) | no | inherited |
| `execvp` | an array | yes | inherited |
| `execve` | an array | no | given |

Memory trick: **l** = list, **v** = vector, **p** = PATH, **e** = environment.

Why combine `fork()` and `exec()`? If the shell called `exec()` itself, the shell would be replaced and disappear. So it forks first, and only the child calls `exec()`.

```c
if (fork() == 0) {
    execl("/bin/ls", "ls", "-l", NULL);
    /* never reached if execl succeeds */
}
```

### Waiting for a child: wait()

`wait()` suspends the parent until one of its children ends. It returns the PID of the child that ended, and fills a status integer.

<figure class="fig">
<svg viewBox="0 0 340 271" role="img" aria-label="fork, wait and exit between parent, child and kernel">
<rect class="f-a" x="3" y="2" width="107" height="30" rx="4"/>
<text class="f-s f-ink f-b" x="57" y="21.7">Parent</text>
<rect class="f-a" x="116" y="2" width="107" height="30" rx="4"/>
<text class="f-s f-ink f-b" x="170" y="21.7">Child</text>
<rect class="f-a" x="230" y="2" width="107" height="30" rx="4"/>
<text class="f-s f-ink f-b" x="283" y="21.7">Kernel</text>
<path class="f-conn f-dash" d="M57,32 V269 M170,32 V269 M283,32 V269"/>
<text class="f-s f-ink f-halo" x="113" y="63.0">fork()</text>
<path class="f-line" d="M57,75 L160.0,75"/>
<polygon class="f-head" points="168.0,75 157.0,69 157.0,81"/>
<text class="f-s f-ink f-halo" x="170" y="106.0">wait() (parent suspended)</text>
<path class="f-line" d="M57,118 L273.3,118"/>
<polygon class="f-head" points="281.3,118 270.3,112 270.3,124"/>
<text class="f-s f-ink f-halo" x="227" y="149.0">exit(code)</text>
<path class="f-line" d="M170,161 L273.3,161"/>
<polygon class="f-head" points="281.3,161 270.3,155 270.3,167"/>
<text class="f-s f-ink f-halo" x="170" y="192.0">SIGCHLD, parent woken</text>
<path class="f-line f-dash" d="M283,204 L66.7,204"/>
<polygon class="f-head" points="58.7,204 69.7,198 69.7,210"/>
<text class="f-s f-ink f-halo" x="170" y="235.0">PID and status returned</text>
<path class="f-line f-dash" d="M283,247 L66.7,247"/>
<polygon class="f-head" points="58.7,247 69.7,241 69.7,253"/>
</svg>
</figure>

The status is an **encoded** number holding several pieces of information. You never read it directly. Two macros decode it:

- `WIFEXITED(status)`: true if the child ended normally, with `exit()` or a `return` from `main`. False if a signal killed it (for example SIGKILL or SIGSEGV). Always test it first.
- `WEXITSTATUS(status)`: the real exit code, between 0 and 255. Use it only when `WIFEXITED` is true.

```c
int status;
pid_t pid_fils = fork();
if (pid_fils == 0) {
    printf("Je suis le fils, mon PID est : %d\n", getpid());
    exit(7);
} else if (pid_fils > 0) {
    wait(&status);
    printf("PID du fils : %d\n", pid_fils);
    if (WIFEXITED(status)) {
        printf("Terminaison normale : OUI\n");
        printf("Code de retour : %d\n", WEXITSTATUS(status));   /* 7 */
    } else {
        printf("Terminaison normale : NON\n");
    }
}
```

### Orphan processes

An **orphan** is a process whose parent ended before it. The system handles it automatically:

1. It is adopted by `init` (PID 1).
2. Its PPID becomes 1.
3. It keeps running normally, with no resource problem.

### Files: fopen() and open()

The course uses two levels for files:

- `FILE *file = fopen("example.txt", "r");` is the C library. It returns a pointer to a `FILE`, or `NULL` if the file does not exist or an error occurs.
- `int fd = open("example.txt", O_WRONLY | O_CREAT | O_TRUNC, 0666);` is the system call. It returns a file descriptor, an integer. `write(fd, data, n)` then sends n bytes and returns how many were written.

The flags mean: open for writing only, create the file if missing, empty it if it exists. `0666` gives read and write rights to everyone (before the umask).

### Worked example: counting the processes and the lines

**Task** (exam style): how many lines does this program print, and which ones?

```c
#include <stdio.h>
#include <unistd.h>
int main(void) {
    if (fork() && fork())
        printf("P\n");
    else
        printf("C\n");
    return 0;
}
```

**Step 1: the first `fork()`.** The original process (call it O) creates child C1. In O, the first `fork()` returns a PID, so it is true. In C1 it returns 0, so it is false.

**Step 2: the `&&` stops early in C1.** With `a && b`, C stops at a false `a` and never runs `b`. So C1 skips the second `fork()`, the whole test is false, and C1 prints `C`.

**Step 3: the second `fork()` runs only in O.** O creates child C2. In O it returns a PID (true), so the test is true and O prints `P`. In C2 it returns 0 (false), so C2 prints `C`.

**Check the result.** Three processes in total, so three lines: one `P` and two `C`. A real run printed:

```text
P
C
C
```

The order can change from run to run, because the processes run in parallel.

### Common mistakes

- **Saying `fork()` returns the parent's PID in the child.** It returns 0 in the child. The child gets its parent's PID with `getppid()`.
- **Counting 2 × n processes for n forks in a row.** Each fork doubles every process that runs it, so it is 2ⁿ, not 2n.
- **Forgetting that `&&` and `||` can skip a `fork()`.** Read the condition process by process, as in the worked example.
- **Expecting a line after a successful `exec` to run.** It never runs. Put `perror` there to report a failure.
- **Reading `status` directly after `wait()`.** It is encoded. Test `WIFEXITED(status)` first, then read `WEXITSTATUS(status)`.
- **Thinking the child's changes reach the parent.** After `fork()` each process has its own copy of the variables. Copy-on-write only saves memory; it does not share writes.

### In one sentence

`fork()` clones the process and returns 0 to the child, `exec` swaps the program but keeps the PID, and `wait()` lets the parent collect the child's exit code.

## Learn (beginner)

### What you will be able to do

- Say what `fork()` returns in the parent and in the child.
- Count how many processes a program creates and how many lines it prints.
- Draw the process tree of a program with several `fork()` calls.
- Say whether a line after `exec` runs.
- Write a parent that waits for its child and prints the child's exit code.

### Step 1: a program, a process, the kernel

A **program** is a file of instructions on the disk. A **process** is that program while it runs: its code, its variables and its place in the code. One recipe book (the program) can be used by several cooks at once (the processes).

The **kernel** is the heart of the operating system. Only the kernel may touch the hardware, read files or create processes. A normal program must ask it. That request is a **system call**, like asking the reception desk for a key instead of opening the door yourself.

Each process has a number, its **PID** (process ID). Its parent's number is its **PPID**. In C, `getpid()` gives the PID and `getppid()` gives the PPID.

<details><summary>Try it: is opening a file done in user mode or in kernel mode?</summary>

In kernel mode. The program calls `open()`, which is a system call. The processor switches to kernel mode, the kernel opens the file, then the program continues in user mode.

</details>

### Step 2: fork() makes a copy

`fork()` creates a new process that is a copy of the one that called it. The caller is the **parent** (père). The copy is the **child** (fils). Both continue at the line just after `fork()`.

```c
#include <stdio.h>
#include <unistd.h>
int main(void) {
    printf("A\n");
    fork();
    printf("B\n");
    return 0;
}
```

Line by line:

1. `printf("A\n")` runs once: only one process exists so far.
2. `fork()` creates the child. Now there are two processes.
3. `printf("B\n")` runs in both, so `B` appears twice.

Real output in a terminal:

```text
A
B
B
```

<details><summary>Try it: with two printf("B\n") after the fork, how many B?</summary>

Four. Each of the two processes runs both lines, so 2 × 2 = 4.

</details>

### Step 3: the return value tells who is who

Parent and child run the same code. They tell themselves apart with the value `fork()` returns:

| Value | Who gets it |
|---|---|
| `0` | the child |
| a number > 0 (the child's PID) | the parent |
| `-1` | the parent, when the child could not be created |

```c
pid_t p = fork();
if (p == 0)
    printf("child: fork returned %d\n", p);
else
    printf("parent: fork returned a number > 0\n");
```

Line by line: `p` is 0 in the child, so the child takes the `if`. In the parent `p` is the child's PID, so the parent takes the `else`. One real run printed:

```text
parent: fork returned a number > 0
child: fork returned 0
```

The two lines can come in either order. Never assume the parent runs first.

<details><summary>Try it: how does the child learn its parent's PID?</summary>

With `getppid()`. The 0 returned by `fork()` is not a PID; it only says "you are the child".

</details>

### Step 4: forks in a row double the processes

Each process that runs a `fork()` becomes two. So the count doubles at each fork.

```c
for (int i = 0; i < 3; i++)
    fork();
printf("hello\n");
```

Line by line: before the loop there is 1 process. After the first fork, 2. Both run the second fork: 4. All four run the third fork: 8. Each of the 8 prints `hello`, and a real run printed it 8 times.

```mermaid
flowchart TD
  O[original] --> A[child 1]
  O --> B[child 2]
  O --> C[child 3]
  A --> D[grandchild]
  A --> E[grandchild]
  B --> F[grandchild]
  D --> G[great-grandchild]
```
<p class="caption">Three forks in a row: the original and its 7 descendants, 8 processes in all.</p>

<details><summary>Try it: how many processes after 4 forks in a row?</summary>

2⁴ = 16, including the original process.

</details>

### Step 5: each process has its own variables

After `fork()`, the child has its own copy of every variable. A change in one process is invisible to the other.

```c
int x = 10;
if (fork() == 0) {
    x = x + 5;
    printf("child: x = %d\n", x);
} else {
    sleep(1);
    printf("parent: x = %d\n", x);
}
```

Line by line: both start with `x = 10`. The child adds 5 to its own copy. The parent waits one second and prints its own copy, still 10. Real output:

```text
child: x = 15
parent: x = 10
```

Linux does not really copy all the memory at once. Pages are shared until one process writes to them; then only that page is copied. This is **copy-on-write**, and it only saves time and memory.

<details><summary>Try it: the child sets x to 99. What does the parent print?</summary>

10. The parent never sees the child's writes.

</details>

### Step 6: exec replaces the program

`fork()` gives a copy of the same program. To run another program, the process calls one of the **exec** functions. Exec loads the new program into the current process: same PID, new code.

```c
printf("before\n");
execl("/bin/echo", "echo", "hello from echo", NULL);
printf("after\n");
```

Line by line: `before` is printed. `execl` replaces our program with `/bin/echo`, which prints its argument. Our program is gone, so `after` is never printed. Real output:

```text
before
hello from echo
```

If the file does not exist, exec fails, returns -1 and the next line runs. With `/bin/nothing` and `perror("execl")` after it, the run printed `execl: No such file or directory` and then `after`.

To remember the names: **l** = arguments as a list, **v** = as an array (vector), **p** = searches `PATH`, **e** = you give the environment. The list ends with `NULL`.

<details><summary>Try it: why does a shell call fork() before exec?</summary>

If the shell called exec itself, its own code would be replaced and the shell would disappear. So it forks, and only the child calls exec.

</details>

### Step 7: wait() collects the child

`wait(&status)` puts the parent to sleep until one of its children ends. It returns that child's PID and fills `status`.

```c
int status;
if (fork() == 0) {
    printf("child working\n");
    exit(3);
}
wait(&status);
if (WIFEXITED(status))
    printf("child ended normally, code %d\n", WEXITSTATUS(status));
```

Line by line: the child prints and ends with code 3. The parent sleeps in `wait` until then. `WIFEXITED` checks the child ended normally (not killed by a signal). `WEXITSTATUS` gives the code. Real output:

```text
child working
child ended normally, code 3
```

If the parent ends first, the child becomes an **orphan**. The `init` process (PID 1) adopts it, so its PPID becomes 1.

<details><summary>Try it: a child is killed by SIGKILL. What is WIFEXITED(status)?</summary>

False, because the child did not end with `exit` or a `return` from `main`. Do not read `WEXITSTATUS` in that case.

</details>

### Exam recipe: count processes and printed lines

1. Start with one process at the top of `main`.
2. Go down the code. At each `fork()`, double every process that reaches it.
3. In a condition with `&&` or `||`, follow each process alone: `fork()` is false (0) in the child and true in the parent. `&&` stops at the first false, `||` at the first true.
4. Inside `if (p == 0)`, only children run the code; in the `else`, only parents.
5. A printed line appears once per process that reaches it.
6. Say that the order of the lines can change between runs.

### Exam recipe: write fork + wait

1. Declare `int status;` and `pid_t pid = fork();`.
2. Test `pid == -1` (error), `pid == 0` (child), else (parent).
3. In the child: do the work, then `exit(code)`. If you call exec, add `perror` on the next line.
4. In the parent: `wait(&status);`, then `if (WIFEXITED(status))` and print `WEXITSTATUS(status)`.

### Exam-style exercise, solved slowly

**Exercise.** How many times is `hello` printed?

```c
int main(void) {
    fork();
    if (fork() == 0)
        fork();
    printf("hello\n");
    return 0;
}
```

1. **Line `fork();`.** 1 process becomes 2. Call them O (original) and A (its child).
2. **Line `if (fork() == 0)`.** Both O and A fork. O creates B, A creates C. Now 4 processes.
3. **Who enters the `if`?** Only the new children of this fork: B and C, where it returned 0. O and A got a PID, so they skip it.
4. **Line `fork();` inside the `if`.** B creates D, C creates E. Now 6 processes.
5. **Line `printf`.** All 6 processes reach it.

**Answer:** `hello` is printed 6 times.

### Remember this

- `fork()` returns 0 in the child, the child's PID in the parent, -1 on error.
- n forks in a row give 2ⁿ processes.
- After fork, each process has its own variables.
- A successful exec never returns; the PID stays the same.
- `wait(&status)`, then `WIFEXITED` before `WEXITSTATUS`.
- An orphan is adopted by init, PPID 1.

## Key points

- A system call switches from user mode to kernel mode to do privileged work.
- `fork()` returns 0 in the child, the child's PID in the parent, -1 on error.
- After `fork()`, parent and child run in parallel; n forks in a row give 2ⁿ processes.
- Copy-on-write: pages are shared and only copied on the first write.
- `exec` replaces the program, keeps the PID, and never returns on success.
- l = list, v = vector, p = PATH, e = environment.
- `wait()` blocks the parent until a child ends; decode with `WIFEXITED` then `WEXITSTATUS`.
- An orphan is adopted by init (PID 1).

## Cards

Q: What does a system call do?
A: It lets a user-mode program ask the kernel to do privileged work. The processor switches to kernel mode, then back.

Q: What are PID and PPID?
A: PID is the process's unique ID (getpid). PPID is its parent's PID (getppid).

Q: The three return values of fork()?
A: 0 in the child, the child's PID (> 0) in the parent, -1 on error.

Q: Two causes of fork() failure?
A: The process limit (user or system) is reached, or the kernel cannot allocate enough memory.

Q: How many processes after three fork() calls in a row?
A: 2³ = 8.

Q: What is copy-on-write?
A: After fork, parent and child share memory pages; a page is copied only when one of them writes to it.

Q: What happens to the PID after exec?
A: It stays the same. Only the program (code, data, stack) is replaced.

Q: When does execve() return?
A: Only if it fails. On success it never returns.

Q: Difference between execl and execvp?
A: execl takes the arguments as a list and needs a full path. execvp takes an array and searches PATH.

Q: Why fork before exec in a shell?
A: Otherwise exec would replace the shell itself. The child runs the command; the shell survives.

Q: What does wait() return?
A: The PID of the child that ended, and it fills the status integer.

Q: Role of WIFEXITED and WEXITSTATUS?
A: WIFEXITED tells if the child ended normally. WEXITSTATUS gives its exit code (0–255), only if WIFEXITED is true.

Q: What is an orphan process?
A: A process whose parent ended first. It is adopted by init, and its PPID becomes 1.

Q: What does open() return?
A: A file descriptor (an integer). fopen() returns a FILE pointer, or NULL on error.

## Quiz

### In the child, fork() returns:
- [x] 0
- [ ] The child's PID
- [ ] The parent's PID
- [ ] -1
> The parent receives the child's PID.

### How many times is "hello" printed by `fork(); fork(); printf("hello\n");`?
- [ ] 2
- [ ] 3
- [x] 4
> Each fork doubles the processes: 2 × 2 = 4.

### Which exec variant searches PATH and takes an argument array?
- [ ] execl
- [ ] execve
- [x] execvp
- [ ] execle
> v = vector (array), p = PATH.

### A line written just after a successful execl() is:
- [ ] Run once by the child
- [ ] Run by the parent
- [x] Never run
> exec replaces the program and does not return on success.

### A child was killed by SIGKILL. WIFEXITED(status) is:
- [x] False
- [ ] True
> WIFEXITED is true only for exit() or a return from main.

### The parent ends while the child keeps running. The child's PPID becomes:
- [ ] 0
- [x] 1
- [ ] Its own PID
> It is adopted by init (PID 1).

## Practice

1. Write a program where the child prints its PID and ends with code 7. The parent waits, then prints the child's PID, whether it ended normally, and its exit code.
   <details><summary>Solution</summary>

   ```c
   #include <stdio.h>
   #include <stdlib.h>
   #include <unistd.h>
   #include <sys/wait.h>

   int main(void) {
       int status;
       pid_t pid_fils = fork();
       if (pid_fils == 0) {
           printf("Je suis le fils, mon PID est : %d\n", getpid());
           exit(7);
       } else if (pid_fils > 0) {
           wait(&status);
           printf("PID du fils : %d\n", pid_fils);
           if (WIFEXITED(status)) {
               printf("Terminaison normale : OUI\n");
               printf("Code de retour : %d\n", WEXITSTATUS(status));
           } else {
               printf("Terminaison normale : NON\n");
           }
       } else {
           printf("Erreur lors de la création du processus fils\n");
           return 1;
       }
       return 0;
   }
   ```

   The output ends with "Code de retour : 7".

   </details>

2. Write a program whose child runs `ls -l /` with `execve()` while the parent waits and then prints "Le fils a terminé". What does the child print if `/bin/ls` does not exist?
   <details><summary>Solution</summary>

   ```c
   pid_t pid = fork();
   if (pid < 0) {
       perror("fork");
       return 1;
   } else if (pid == 0) {
       char *argv[] = { "ls", "-l", "/", NULL };
       char *envp[] = { NULL };
       execve("/bin/ls", argv, envp);
       perror("execve");      /* reached only if execve failed */
       return 1;
   } else {
       wait(NULL);
       printf("Le fils a terminé\n");
   }
   ```

   If `/bin/ls` is missing, `execve` returns -1. The child then reaches `perror` and prints an error such as "execve: No such file or directory".

   </details>
