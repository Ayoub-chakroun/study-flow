---
id: debugging-big-codebases
title: Working in a big codebase, core dumps, bisect and your first fix
lang: en
minutes: 35
tags: [systems, debugging, gdb, git, open-source]
prereqs: [cpp-build-debug]
---

## Learn

Most systems jobs are not about writing new programs. They are about changing large, old code that other people wrote, without breaking it. The skills are finding where things live, reproducing a bug, finding the exact cause and getting a small fix accepted.

This lesson covers the three tools that do most of that work. gdb reads a crash after the fact, `git bisect` finds the commit that broke something, and search commands find the code in the first place.

### Finding your way around

In a project with a million lines, you can't read everything. You search from something you can see, like an error message, a flag name or a function in a stack trace.

- `git grep -n "text"`: search every tracked file, fast, with line numbers.
- `git log -S "text" --oneline`: list the commits that added or removed that text.
- `git blame file.c`: show which commit last changed each line, and its message.
- The project's `CONTRIBUTING` file and docs folder: how to build, test and send changes.

Build the project and run its tests before you change anything. If the tests already fail, you need to know that before you start.

<details><summary>Check yourself: a user reports the message "invalid page header". What is your first command?</summary>

`git grep -n "invalid page header"`. The message leads straight to the code that prints it, and from there to the check that failed.

</details>

### Core dumps: reading a crash after it happened

When a program crashes, Linux can save its memory to a **core dump** file. gdb opens the program and the dump together and shows the exact state at the moment of the crash: the stack, the variables and the line.

```mermaid
flowchart LR
  C["program crashes with SIGSEGV"] --> D["kernel writes the core file"]
  D --> G["gdb ./program core"]
  G --> B["bt: where it crashed"]
  B --> F["frame N, print: why"]
```

<p class="caption">A core dump lets you debug a crash from a server you can't stop or a bug you can't reproduce.</p>

Core dumps are often off by default. `ulimit -c unlimited` turns them on for the current shell.

Where the file goes is set in `/proc/sys/kernel/core_pattern`. On many systems it goes to `systemd-coredump`, and you open it with `coredumpctl gdb`.

### Worked example: a crash, a core and a cause

Task: this program crashes. Get a core dump, find the line and explain why.

```c
#include <stdio.h>
#include <string.h>

struct user { char name[16]; int age; };

static struct user *find(struct user *users, int n, const char *name) {
    for (int i = 0; i < n; i++)
        if (strcmp(users[i].name, name) == 0) return &users[i];
    return NULL;                                   /* not found */
}

static void birthday(struct user *u) {
    u->age += 1;                                   /* crashes when u is NULL */
}

int main(void) {
    struct user users[] = {{"ana", 30}, {"sami", 25}};
    birthday(find(users, 2, "sami"));
    birthday(find(users, 2, "omar"));
    printf("done\n");
    return 0;
}
```

Step 1, build with debug symbols, turn on core dumps and run it.

```bash
gcc -O0 -g crash.c -o crash
ulimit -c unlimited
./crash
```

Output:

```
Segmentation fault      (core dumped) ./crash
```

On this machine core_pattern is `core`, so a file named core appears in the current folder.

Step 2, open it in gdb and ask four questions in one go.

```bash
gdb -q -batch -ex bt -ex "frame 0" -ex "print u" -ex "frame 1" -ex "print users[1]" ./crash core
```

Output, with gdb's start-up lines removed:

```
Program terminated with signal SIGSEGV, Segmentation fault.
#0  0x0000563b28518220 in birthday (u=0x0) at crash.c:13
13	    u->age += 1;                                   /* crashes when u is NULL */
#1  0x0000563b285182b9 in main () at crash.c:19
#0  0x0000563b28518220 in birthday (u=0x0) at crash.c:13
13	    u->age += 1;                                   /* crashes when u is NULL */
$1 = (struct user *) 0x0
#1  0x0000563b285182b9 in main () at crash.c:19
19	    birthday(find(users, 2, "omar"));
$2 = {name = "sami", '\000' <repeats 11 times>, age = 26}
```

Step 3, read it. `bt` shows birthday was called from line 19 of main.

`print u` shows u is 0x0, a null pointer. Line 19 asked for "omar", who isn't in the list, so find returned NULL.

Check the result. `users[1]` shows sami's age is 26, so the first birthday call worked.

The crash is only the not-found case. The fix is to check find's result before calling birthday, and to add a test that looks up a missing name.

<details><summary>Check yourself: why build with -g and -O0 for this?</summary>

-g keeps the line numbers and variable names in the binary. -O0 keeps every variable in memory, so gdb can print them. Optimised builds may show "value optimized out".

</details>

### git bisect: which commit broke it?

When something worked in an old release and fails now, **git bisect** finds the first bad commit by binary search. You mark one good and one bad commit, and git checks out the middle one for you to test.

If a script can tell good from bad, `git bisect run` does the whole search. The script must exit 0 for good and 1 for bad. Here a small repository has 8 releases, and `add(2, 3)` stopped returning 5 somewhere.

```python
import sys
from calc import add
sys.exit(0 if add(2, 3) == 5 else 1)
```

```bash
git bisect start HEAD HEAD~7
git bisect run python3 -B check.py
git bisect reset
```

Output:

```
Bisecting: 3 revisions left to test after this (roughly 2 steps)
[4c56c1ce91785220f2340b4de2150b39adef3478] Release 4
Bisecting: 1 revision left to test after this (roughly 1 step)
[a370f9316fe3a4a85811db46ba7f04004b97707f] Release 6
Bisecting: 0 revisions left to test after this (roughly 0 steps)
[d64d97f80ab73bf2cdd055df05133e84575dce4b] Release 5
d64d97f80ab73bf2cdd055df05133e84575dce4b is the first bad commit
```

Three tests instead of eight. Release 5 changed `a + b` to `a - b`. On 1,000 commits bisect needs about 10 tests.

```mermaid
xychart-beta
  title "Tests needed to find one bad commit"
  x-axis ["8 commits", "100", "1,000", "10,000"]
  y-axis "Tests with bisect" 0 --> 14
  bar [3, 7, 10, 14]
```

<p class="caption">Each test halves the range, so the work grows with the log of the number of commits.</p>

The `-B` flag stops Python writing cached bytecode. Without it, a cache file from one checkout can be reused for another and give a wrong answer. Stale build output fools bisect in every language, so rebuild cleanly at each step.

### Getting a fix merged

A first contribution should be small. Look for issues labelled "good first issue" or "help wanted", and say on the issue that you are working on it.

- Reproduce the bug first and write a test that fails because of it.
- Make the smallest change that makes the test pass. No unrelated clean-ups.
- Follow the project's style, commit message format and checks.
- Answer every review comment, either with a change or a short reason.

Reviewers are busy. A clear description of the bug, the cause and how you tested the fix gets merged faster than a clever patch.

### Common mistakes

- Changing code before you can build the project and run its tests.
- Debugging an optimised build and trusting variables gdb says are optimised out.
- Marking a bisect step bad because the build failed for an unrelated reason. Use `git bisect skip` instead.
- Sending a big pull request that fixes the bug and reformats five files.

In one sentence: search from what you can see, read crashes with gdb, let git bisect find the bad commit, and send small tested fixes.

## Key points

- git grep, git log -S and git blame find where code lives and why
- A core dump saves a crashed program's memory for gdb to read later
- bt shows the call stack; frame and print show the variables
- git bisect finds the first bad commit in about log2(n) tests
- git bisect run automates the search with a script that exits 0 or 1
- A good first fix is small, tested and follows the project's rules

## Explain it back

Explain how you found the cause of the crash from the core dump, which gdb command showed what, and what test you would add with the fix.

## Cards

Q: How do you turn on core dumps for the current shell?
A: ulimit -c unlimited.

Q: How do you open a core dump in gdb?
A: gdb ./program core, then bt for the stack.

Q: What does git log -S "text" show?
A: The commits that added or removed that text.

Q: What does git bisect do?
A: It binary-searches history between a good and a bad commit to find the first bad one.

Q: What must a git bisect run script return?
A: Exit code 0 for good, 1 to 127 for bad, except 125, which means skip this commit.

Q: Why build with -g when debugging?
A: It keeps line numbers and variable names so gdb can show them.

## Quiz

### gdb shows `birthday (u=0x0)` at the crash. What is the most likely cause?
- [ ] The stack overflowed
- [x] A null pointer was passed in and then dereferenced
- [ ] The program ran out of memory
> 0x0 is a null pointer, and `u->age` reads through it.

### Between a good and a bad commit there are 1,000 commits. About how many tests does bisect need?
- [ ] 500
- [ ] 100
- [x] 10
> 2 to the power 10 is 1,024, so 10 halvings narrow 1,000 commits to one.

### During a bisect, one commit fails to build because of an unrelated bug. What do you do?
- [ ] Mark it bad
- [ ] Mark it good
- [x] Run git bisect skip
> Marking it either way could point bisect at the wrong commit.

## Practice

1. Fix the crash program so a missing name prints "omar not found" instead of crashing.
   <details><summary>Solution</summary>In main, store the result: `struct user *u = find(users, 2, "omar");` then `if (u) birthday(u); else printf("omar not found\n");`. Rebuild and run; it prints "omar not found" and "done".</details>
2. In any large project you use, find the code that prints one error message you have seen, and the commit that added it.
   <details><summary>Solution</summary>Clone it, run `git grep -n "the message"`, open the file at that line, then run `git log -S "the message" --oneline` and `git show` on the oldest commit listed. Read the commit message to learn why the check exists.</details>
3. Pick an issue labelled "good first issue" in a database, runtime or compiler project. Build the project, reproduce the issue and write a failing test before you change any code.
   <details><summary>Solution</summary>Follow the project's build docs until its test suite runs. Comment on the issue that you are working on it. Add a test that fails for the reported reason, make the smallest fix, run the full suite and open a pull request that explains the cause and the test.</details>
