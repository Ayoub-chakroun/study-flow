---
id: c-pointers-memory
title: Pointers and memory in C
lang: en
minutes: 30
tags: [c, pointers, memory]
prereqs: []
---

## Learn

In C you manage memory yourself. That is why C runs operating systems and interpreters, and why it crashes in ways other languages do not. Understanding pointers also explains what Rust's borrow checker and C++'s smart pointers protect you from.

### Addresses and pointers

Every variable lives at an **address** in memory. A **pointer** is a variable that holds an address.

```c
int x = 42;
int *p = &x;      // p holds the address of x
printf("%d\n", *p);  // *p reads what p points to: 42
*p = 7;           // changes x through the pointer
```

`&` takes an address. `*` follows one.

### Stack and heap

| | Stack | Heap |
| --- | --- | --- |
| What lives there | Local variables | Memory you ask for with malloc |
| Freed | Automatically when the function returns | Only when you call free |
| Size | Small, fixed | Large, grows as needed |

```c
int *make_array(size_t n) {
    int *a = malloc(n * sizeof *a);   // on the heap
    if (a == NULL) return NULL;        // malloc can fail
    for (size_t i = 0; i < n; i++) a[i] = 0;
    return a;                          // still valid after return
}

int *a = make_array(100);
/* ... use a ... */
free(a);
a = NULL;
```

Never return the address of a local variable. It dies when the function returns.

```mermaid
flowchart LR
  subgraph Stack
    a["a: holds address 0x5000"]
    x["x: 42"]
  end
  subgraph Heap
    h["0x5000: 100 ints"]
  end
  a --> h
```

<p class="caption">The pointer lives on the stack and disappears with its function. The heap block it points to stays until you call free.</p>

### Arrays and pointer arithmetic

An array name turns into a pointer to its first element. `a[i]` means `*(a + i)`, and `a + 1` moves by one element, not one byte. C does **not** check bounds: `a[100]` on a 100-element array reads whatever lies next in memory.

### Strings

A C string is an array of `char` ending with a zero byte `'\0'`. `strlen` counts until that zero. Forget room for it, and functions run past the end.

```c
char name[6] = "Hello";   // 5 letters + '\0'
```

### Structs and pointers to them

```c
typedef struct Node { int value; struct Node *next; } Node;

Node *n = malloc(sizeof *n);
n->value = 3;      // a->b is (*a).b
n->next = NULL;
```

### The classic memory bugs

| Bug | What happens |
| --- | --- |
| Memory leak | malloc without free; memory runs out over time |
| Use after free | Reading memory after free; random results or crashes |
| Double free | free twice; heap corruption |
| Buffer overflow | Writing past the end of an array; crashes or security holes |
| Null dereference | Using a NULL pointer; crash |

### Tools that catch them

Compile with warnings and sanitizers while you learn:

```bash
gcc -Wall -Wextra -g -fsanitize=address,undefined main.c -o main
```

AddressSanitizer stops the program at the exact line of an overflow or use after free. Valgrind finds leaks. `gdb` lets you step through and inspect pointers.

### A rule that prevents most bugs

For every malloc, decide right away who owns the memory and where it is freed. This is the idea of **ownership**, which Rust checks for you and C++ automates with RAII.


<details><summary>Check yourself: what is wrong with int *f(void) { int n = 5; return &n; }?</summary>

`n` lives on the stack and is gone when `f` returns, so the caller gets a dangling pointer. Return the value itself, or allocate with `malloc` and let the caller `free` it.

</details>

### Common mistakes

- Returning the address of a local variable.
- Forgetting room for the `'\0'` at the end of a string.
- Using memory after `free`, or freeing it twice.
- Not checking whether `malloc` returned NULL.

In one sentence: a pointer is an address, the heap is yours to free, C never checks bounds, and sanitizers catch what you miss.

## Key points

- & takes an address, * follows one
- Stack memory dies with the function; heap memory lives until free
- Always check malloc for NULL
- a[i] is *(a + i); C does not check bounds
- C strings end with '\0'
- Leaks, use after free, double free and overflows are the classic bugs
- Build with -Wall -Wextra -fsanitize=address,undefined while learning
- Decide who owns each allocation and where it is freed

## Explain it back

Explain why returning a pointer to a local variable is a bug, and how to fix it.

## Cards

Q: What does &x give you?
A: The address of x.

Q: What does *p do?
A: Reads or writes the value at the address in p.

Q: When is heap memory freed?
A: Only when you call free.

Q: What does a->b mean?
A: (*a).b, a field reached through a pointer.

Q: What ends a C string?
A: A zero byte, '\0'.

Q: Which compiler flag catches overflows and use after free at runtime?
A: -fsanitize=address

Q: What is a use-after-free bug?
A: Using memory after it was freed.

## Quiz

### What is wrong here: `int *f(void) { int x = 5; return &x; }`
- [ ] Nothing
- [x] x is a local that dies when f returns
- [ ] It should use malloc for an int always

### On a 10-element array, what does C do for a[12] = 1?
- [ ] Throws an error
- [ ] Grows the array
- [x] Writes past the end with no check

## Practice

1. Write a dynamic array of ints with push, get and free functions that grows by doubling, and run it under AddressSanitizer with no errors.
   <details><summary>Solution</summary>`typedef struct { int *data; size_t len, cap; } Vec;` In push, if `len == cap`, set `cap = cap ? cap * 2 : 4` and `realloc` (check for NULL before overwriting `data`), then store and increment `len`. `get` checks `i < len`. `vec_free` frees `data` and zeroes the fields.</details>
