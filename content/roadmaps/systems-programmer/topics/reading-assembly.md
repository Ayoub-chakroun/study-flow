---
id: reading-assembly
title: Reading x86-64 assembly, what your C really turns into
lang: en
minutes: 30
tags: [systems, assembly, x86-64, compilers]
prereqs: [c-pointers-memory]
---

## Learn

You rarely write assembly, but systems programmers read it often. It shows whether the compiler did what you hoped, why a crash happened at one instruction, and why one loop is faster than another. You only need a small part of x86-64 to read most compiler output.

This lesson compiles two tiny C functions and reads every line the compiler makes. You can do the same in Compiler Explorer in your browser, or with `gcc -S` on your machine.

### Registers and the calling convention

A **register** is a tiny storage slot inside the CPU. x86-64 has 16 general ones, such as `rax`, `rdi` and `rsi`, each 64 bits. Names starting with `e`, like `edx`, mean the low 32 bits of the same register.

A **calling convention** is the agreement on where arguments and results go. On Linux and macOS, the System V convention passes the first six integer arguments in `rdi`, `rsi`, `rdx`, `rcx`, `r8` and `r9`. The result comes back in `rax`.

```mermaid
block-beta
  columns 4
  A["1st arg: rdi"] B["2nd arg: rsi"] C["3rd arg: rdx"] D["4th arg: rcx"]
  E["5th arg: r8"] F["6th arg: r9"] G["result: rax"] H["stack pointer: rsp"]
```

<p class="caption">Learn these eight and most function bodies become readable. Windows uses a different order.</p>

### The few instructions you meet most

This lesson uses Intel syntax, where the destination comes first. `add rdx, rax` means rdx = rdx + rax.

- `mov a, b`: copy b into a
- `add a, b`, `sub a, b`, `imul a, b`: a = a op b
- `lea a, [x + y*8]`: compute an address-like sum without reading memory
- `QWORD PTR [rax]`: the 8 bytes in memory at the address in rax
- `cmp a, b` then `jne label`: compare, then jump if not equal
- `test a, a` then `jle label`: check a against zero, then jump if less or equal
- `ret`: return to the caller

Square brackets always mean memory. `rax` is a number in a register, and `[rax]` is what sits in memory at that address.

### Worked example: two functions, line by line

Task: compile these two functions and match each instruction to the C code.

```c
long add3(long a, long b, long c) {
    return a + b * c;
}

long sum(const long *xs, long n) {
    long total = 0;
    for (long i = 0; i < n; i++)
        total += xs[i];
    return total;
}
```

Step 1, compile to assembly with light optimisation and Intel syntax. The last two flags remove noise you don't need yet.

```bash
gcc -O1 -S -masm=intel -fno-asynchronous-unwind-tables -fcf-protection=none asm.c -o -
```

Output, with the directive lines that start with a dot removed:

```
add3:
	imul	rsi, rdx
	lea	rax, [rsi+rdi]
	ret
sum:
	test	rsi, rsi
	jle	.L5
	mov	rax, rdi
	lea	rcx, [rdi+rsi*8]
	mov	edx, 0
.L4:
	add	rdx, QWORD PTR [rax]
	add	rax, 8
	cmp	rax, rcx
	jne	.L4
.L2:
	mov	rax, rdx
	ret
.L5:
	mov	edx, 0
	jmp	.L2
```

Step 2, read `add3`. a is in rdi, b in rsi and c in rdx.

`imul rsi, rdx` computes b * c into rsi. `lea rax, [rsi+rdi]` adds a and puts the result in rax, the return register.

The compiler used `lea` as a cheap add with three operands. It is not touching memory, even though it has brackets.

Step 3, read `sum`. xs is in rdi and n in rsi. `test rsi, rsi` and `jle .L5` handle n <= 0 by returning 0.

Otherwise rax becomes a pointer to xs[0], and rcx points just past the end: xs + n × 8 bytes. rdx holds total.

The loop at `.L4` adds the 8 bytes at rax to total, moves rax 8 bytes on, and repeats until it reaches rcx. There is no `i` at all. The compiler turned indexing into a moving pointer.

```mermaid
flowchart TD
  T["test n; if n <= 0 return 0"] --> P["rax = xs, rcx = xs + n*8, total = 0"]
  P --> L["total += [rax]; rax += 8"]
  L --> C{"rax == rcx?"}
  C -->|no| L
  C -->|yes| R["return total in rax"]
```

<p class="caption">The loop the compiler wrote: a pointer walks from start to end, and the counter i is gone.</p>

Step 4, check the result by calling both functions from a small main.

```c
#include <stdio.h>
long add3(long a, long b, long c);
long sum(const long *xs, long n);
int main(void) {
    long xs[] = {4, 5, 6};
    printf("%ld %ld\n", add3(1, 2, 3), sum(xs, 3));
    return 0;
}
```

```bash
gcc -O1 asm.c asm_main.c -o asmtest && ./asmtest
```

Output:

```
7 15
```

1 + 2 × 3 = 7 and 4 + 5 + 6 = 15, as the assembly predicts.

<details><summary>Check yourself: in sum, why does the pointer move by 8 and not by 1?</summary>

Each long is 8 bytes. Moving to the next element means moving the address 8 bytes forward.

</details>

### Optimisation levels change everything

At `-O0`, the compiler keeps every variable in memory on the stack so the debugger can show it. Here is `add3` again at `-O0`:

```
add3:
	push	rbp
	mov	rbp, rsp
	mov	QWORD PTR -8[rbp], rdi
	mov	QWORD PTR -16[rbp], rsi
	mov	QWORD PTR -24[rbp], rdx
	mov	rax, QWORD PTR -16[rbp]
	imul	rax, QWORD PTR -24[rbp]
	mov	rdx, rax
	mov	rax, QWORD PTR -8[rbp]
	add	rax, rdx
	pop	rbp
	ret
```

Twelve instructions instead of three, most of them stores and loads. GCC writes `-8[rbp]` where you will often see `[rbp-8]`; both mean 8 bytes below rbp. Never judge speed from `-O0` code.

At `-O3`, GCC rewrites `sum` with **SIMD** instructions using `xmm` registers, which add two longs at once. That is why the same C can run at very different speeds.

### Reading a compiled binary

When you have no source, `objdump` turns machine code back into assembly.

```bash
gcc -O1 -c asm.c -o asm.o && objdump -d -M intel --no-show-raw-insn asm.o
```

The part for add3:

```
0000000000000000 <add3>:
   0:	endbr64
   4:	imul   rsi,rdx
   8:	lea    rax,[rsi+rdi*1]
   c:	ret
```

The numbers on the left are byte offsets. `endbr64` is a security marker for indirect jumps, added by default on Ubuntu. A crash report that says "add3+0x8" points at the `lea` line.

### Common mistakes

- Reading AT&T syntax as if it were Intel. AT&T puts the destination last and adds `%` and `$` signs.
- Thinking `lea` reads memory. It only computes the address.
- Judging performance from `-O0` output.
- Forgetting that `eax` and `rax` are the same register, and that writing `eax` clears the top half.

In one sentence: learn the calling convention, `mov`, arithmetic, `lea`, memory brackets, compare and jump, and you can read most optimised compiler output.

## Key points

- Linux passes integer arguments in rdi, rsi, rdx, rcx, r8, r9 and returns in rax
- In Intel syntax the destination comes first
- Square brackets mean memory; lea computes an address without reading it
- Loops become compare and conditional jump back to a label
- -O0 keeps everything on the stack; -O1 and up use registers
- objdump disassembles a binary when you have no source

## Explain it back

Explain, instruction by instruction, how the optimised `sum` adds up an array, and why the variable i does not appear in it.

## Cards

Q: Which registers hold the first three integer arguments on Linux x86-64?
A: rdi, rsi and rdx.

Q: Which register holds an integer return value?
A: rax.

Q: What do square brackets mean in Intel syntax?
A: A memory access at the address inside them.

Q: Does lea read memory?
A: No. It only computes the address-style sum and stores the number.

Q: In Intel syntax, which operand of add is changed?
A: The first one, the destination.

Q: Why is -O0 assembly so long?
A: Every variable is stored to and loaded from the stack so the debugger can see it.

## Quiz

### `mov rax, QWORD PTR [rdi]` does what?
- [ ] Copies the number in rdi into rax
- [x] Loads the 8 bytes at the address in rdi into rax
- [ ] Stores rax at the address in rdi
> The brackets make it a memory read, and rax is the destination.

### A function's first line is `test rsi, rsi` followed by `jle`. What is it likely checking?
- [ ] Whether the first argument is NULL
- [x] Whether the second argument is zero or negative
- [ ] Whether the result overflowed
> rsi holds the second argument, and jle jumps on less than or equal to zero.

### Why does the optimised sum loop compare two pointers instead of i and n?
- [ ] It is a compiler bug
- [x] The compiler replaced the index with a pointer that walks to an end address
- [ ] Comparing pointers is required by C
> One pointer increment replaces an index increment and an address calculation.

## Practice

1. Compile `long max2(long a, long b) { return a > b ? a : b; }` with `-O1` and read the output. Which instruction avoids a jump?
   <details><summary>Solution</summary>GCC 13 emits `cmp rsi, rdi`, `mov rax, rdi` and `cmovge rax, rsi`. So rax starts as a and becomes b if b >= a. cmov is a conditional move: it copies only if the condition holds, so there is no branch to mispredict.</details>
2. Write a function that sums an array of ints instead of longs. What changes in the loop?
   <details><summary>Solution</summary>The pointer steps by 4 instead of 8, the load reads a DWORD, and `movsx rcx, DWORD PTR [rax]` sign-extends each value before adding to a 64-bit total.</details>
3. Paste `sum` into Compiler Explorer, switch between -O1 and -O3, and find the xmm instructions.
   <details><summary>Solution</summary>At -O3, look for `paddq` and `movdqu`, which load and add two longs at a time. A short loop after it handles a leftover element when n is odd.</details>
