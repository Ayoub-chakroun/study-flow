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
