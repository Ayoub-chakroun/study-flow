---
id: os-paging
title: Paging, how a kernel gives each process its own memory
lang: en
minutes: 30
tags: [os, memory, paging, xv6]
prereqs: [c-pointers-memory]
---

## Learn

Two programs can both use address 0x1000 and never see each other's data. That works because the addresses a program uses are **virtual**: the hardware translates each one to a real (physical) address on every access. The kernel decides the translation, so it decides what each process can reach.

This lesson uses RISC-V Sv39, the scheme xv6 uses, but x86-64 works the same way with four levels instead of three.

### Pages and the address split

Memory is cut into **pages** of 4096 bytes. A virtual address is split in two: the low 12 bits are the offset inside the page, and the bits above them name the virtual page. The hardware swaps the virtual page number for a physical page number and keeps the offset as it is.

```mermaid
flowchart LR
  V["virtual address"] --> I["L2 index (9 bits)"]
  V --> J["L1 index (9 bits)"]
  V --> K["L0 index (9 bits)"]
  V --> O["offset (12 bits)"]
```

<p class="caption">An Sv39 address uses 39 bits: three 9-bit indexes and a 12-bit offset.</p>

### The page table is a tree

One flat table for 2^27 pages would need 1 GB per process. So the table is a tree of small tables, each one page with 512 entries. The `satp` register holds the root table's physical address, and each index picks one entry on the way down.

An entry, a **PTE**, holds a physical page number and flags. V means valid, R, W and X allow read, write and execute, and U lets user code touch the page. In the top two levels, a valid entry with no R, W or X points to the next table.

### Worked example: walking one address

Take the virtual address 0x403A10 and find which entries the hardware reads.

1. Offset: the low 12 bits, 0xA10.
2. Virtual page number: 0x403A10 >> 12 = 0x403, which is 1027.
3. L0 index: 1027 & 511 = 3. L1 index: (1027 >> 9) & 511 = 2. L2 index: 1027 >> 18 = 0.
4. The walk reads root[0], then that table's entry 2, then the next table's entry 3.
5. The last PTE gives the physical page. Add 0xA10 to its start address.

<details><summary>Check yourself: which address bits does the L1 index come from?</summary>
Bits 21 to 29. The offset takes bits 0 to 11 and the L0 index takes bits 12 to 20.
</details>

### The same walk in xv6

xv6 does this walk in software with `walk()`, so the kernel can read and change tables. `PX(level, va)` picks the 9-bit index for a level, and `PTE2PA` turns an entry into an address.

```c
for (int level = 2; level > 0; level--) {
  pte_t *pte = &pagetable[PX(level, va)];
  if (*pte & PTE_V) pagetable = (pagetable_t)PTE2PA(*pte);
  else return 0;   // xv6 can also allocate the missing table here
}
return &pagetable[PX(0, va)];
```

Notice that the loop stops at level 0 and returns a pointer to the leaf entry. `mappages()` uses it to fill in entries, and it panics if one is already valid.

### Page faults and the TLB

When an access finds no valid entry, or breaks a flag, the CPU raises a **page fault** and jumps into the kernel. The kernel can kill the process, or fix the table and retry. Lazy allocation and copy-on-write fork both work by fixing the table on a fault.

Walking three tables on every access would be slow, so the CPU caches recent translations in the **TLB**. After you change a table, flush it with `sfence.vma` on RISC-V or `invlpg` on x86. Otherwise the CPU may keep using the old mapping.

<details><summary>Check yourself: why does copy-on-write fork start by marking pages read-only?</summary>
So the first write to a shared page faults. The kernel then copies that one page, maps the copy as writable and retries the write.
</details>

### Common mistakes

- Forgetting the U flag on user pages, so the first user instruction faults.
- Changing a table without flushing the TLB, so old mappings keep working for a while.
- Mapping a page twice, which xv6 reports as a "remap" panic.
- Mixing up virtual and physical addresses inside the kernel. Write down which kind each variable holds.

In one sentence: a page table is a tree that maps each 4 KB virtual page to a physical page with permission flags, and the kernel controls it.

## Key points

- Virtual addresses are translated to physical ones on every access
- Pages are 4096 bytes, so the low 12 bits are the offset
- Sv39 uses three levels of 512-entry tables, rooted in satp
- A PTE holds a physical page number and the V, R, W, X and U flags
- A page fault lets the kernel kill the process or fix the mapping
- The TLB caches translations, so flush it after a change

## Explain it back

Explain what happens, step by step, when a user program reads address 0x403A10 and the page is mapped, and what changes when it is not mapped.

## Cards

Q: How many bytes is a page in xv6?
A: 4096, so the offset is the low 12 bits of an address.

Q: What does the satp register hold?
A: The physical address of the root page table.

Q: What does the U flag on a PTE allow?
A: User-mode code to access the page.

Q: What is the TLB?
A: A CPU cache of recent virtual-to-physical translations.

Q: What must you do after changing a page table?
A: Flush the TLB, with sfence.vma on RISC-V.

Q: How does copy-on-write fork use page faults?
A: Shared pages start read-only, and the first write faults so the kernel copies the page.

## Quiz

### A process writes to a page whose PTE has V and R set but not W. What happens?
- [ ] The write succeeds and W is set for next time
- [x] The CPU raises a page fault and the kernel decides what to do
- [ ] The TLB ignores the flags and writes anyway

### Why is the page table a tree instead of one flat table?
- [ ] Trees are faster to walk than arrays
- [x] Most of the address space is unused, so missing subtrees cost no memory
- [ ] The hardware cannot read arrays

## Practice

1. Split the virtual address 0x80201234 into its L2, L1 and L0 indexes and its offset.
   <details><summary>Solution</summary>Offset 0x234. Page number 0x80201234 >> 12 = 0x80201 = 524801. L0 = 524801 & 511 = 1. L1 = (524801 >> 9) & 511 = 1. L2 = 524801 >> 18 = 2.</details>
2. In xv6, write `vmprint(pagetable_t)` that prints every valid PTE with its depth, the way the page tables lab asks.
   <details><summary>Solution</summary>Write a recursive helper that loops over 512 entries. For each valid PTE, print the depth as dots, the index, the PTE and `PTE2PA(pte)`. If the entry has no R, W or X flags, call the helper on the child table with depth + 1.</details>
