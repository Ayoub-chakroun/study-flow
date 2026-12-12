---
id: rust-ownership
title: Ownership and borrowing in Rust
lang: en
minutes: 30
tags: [rust, ownership, borrowing, lifetimes]
prereqs: [rust-cargo-basics]
---

## Learn

Rust has no garbage collector and no manual `free`. Instead, the compiler checks a few rules about who owns each value and who may use it. Code that breaks them does not compile. In return, use after free, double free and data races cannot happen in safe Rust.

### The three ownership rules

1. Each value has one **owner**.
2. There is only one owner at a time.
3. When the owner goes out of scope, the value is dropped (freed).

```rust
let a = String::from("notes");
let b = a;            // ownership MOVES to b
// println!("{a}");   // error: a was moved
println!("{b}");
```

Simple values like `i32` and `bool` are **Copy**: assigning copies them, so both stay usable.

### Borrowing

Moving everything around would be painful. You can **borrow** a value with a reference instead:

```rust
fn word_count(text: &str) -> usize {   // borrows, does not own
    text.split_whitespace().count()
}

let notes = String::from("rust is fun");
let n = word_count(&notes);
println!("{notes} has {n} words");      // notes is still ours
```

### The borrowing rule

At any moment you can have **either** any number of shared references (`&T`) **or** exactly one mutable reference (`&mut T`), never both.

```rust
let mut list = vec![1, 2, 3];
let first = &list[0];
// list.push(4);       // error: push needs &mut while first is still used
println!("{first}");
list.push(4);          // fine: first is no longer used
```

Why? `push` may move the vector's memory to a bigger block, which would leave `first` pointing at freed memory. In C that is a use-after-free bug. In Rust it is a compile error.

```mermaid
flowchart LR
  O["notes: String, the owner"] --> H["heap: rust is fun"]
  R1["&notes, shared"] -.->|reads| O
  R2["&notes, shared"] -.->|reads| O
  W["&mut notes"] -.->|only when no shared borrow is in use| O
```

<p class="caption">Many readers or one writer, never both at the same time.</p>

### Lifetimes

A reference must never outlive the value it points to. The compiler usually works this out. Sometimes you name the relationship:

```rust
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}
```

`'a` says: the result lives no longer than both inputs.

### Choosing types

| You want | Use |
| --- | --- |
| Read a string you do not own | `&str` |
| Own and change a string | `String` |
| Read a list | `&[T]` |
| Own a list | `Vec<T>` |
| Change something owned elsewhere | `&mut T` |
| Several owners (single thread) | `Rc<T>` |
| Several owners across threads | `Arc<T>` |

### Reading compiler errors

The borrow checker's messages point to the borrow, the conflicting use and where the borrow ends. Read the whole message. Common fixes are to end a borrow earlier, borrow instead of move, or `.clone()` when a copy is truly fine.

<details><summary>Check yourself: after calling shout(name), where shout takes a String, you can no longer use name. Why, and what do you change?</summary>

Passing a `String` moves ownership into the function. Make it take `s: &str` and call `shout(&name)`, so it only borrows.

</details>

### Common mistakes

- Cloning everything to silence the compiler. It works, but hides a design problem.
- Taking `String` parameters when `&str` would do.
- Fighting the checker instead of restructuring who owns the data.

In one sentence: one owner per value, borrow with references, many readers or one writer, and references never outlive their data.

## Key points

- Each value has exactly one owner and is dropped when the owner leaves scope
- Assignment moves non-Copy values; the old name becomes unusable
- References borrow without taking ownership
- Many &T or one &mut T, never both at once
- Lifetimes make sure references never outlive their data
- Prefer &str and &[T] parameters; own with String and Vec

## Explain it back

Explain why Rust refuses to let you push to a vector while you hold a reference to one of its items.

## Cards

Q: What happens on `let b = a;` when a is a String?
A: Ownership moves to b, and a can no longer be used.

Q: What is the borrowing rule?
A: Any number of shared references or exactly one mutable reference at a time.

Q: When is a value dropped?
A: When its owner goes out of scope.

Q: What does a lifetime annotation like 'a express?
A: How long a reference is valid relative to others.

Q: Which type lets several threads share ownership?
A: Arc<T>

Q: Which parameter type reads a string without owning it?
A: &str

## Quiz

### Why does Rust forbid a mutable borrow while a shared borrow is still used?
- [ ] For speed only
- [x] A change could move or free memory the shared reference points to
- [ ] Because of the garbage collector

### Which signature is most flexible for a function that only reads text?
- [ ] fn f(s: String)
- [x] fn f(s: &str)
- [ ] fn f(s: &mut String)

## Practice

1. Write a function that takes a slice of words and returns the longest one without copying any string.
   <details><summary>Solution</summary>`fn longest<'a>(words: &[&'a str]) -> Option<&'a str> { words.iter().copied().max_by_key(|w| w.len()) }` It returns a reference into the caller's data, and None for an empty slice.</details>
