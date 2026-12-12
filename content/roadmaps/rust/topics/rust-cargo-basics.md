---
id: rust-cargo-basics
title: First steps with cargo, variables and match
lang: en
minutes: 20
tags: [rust, cargo, match]
prereqs: []
---

## Learn

Rust ships with **cargo**, one tool that creates projects, downloads libraries, builds, runs and tests. You will type it every day, so learn its five commands first. Then the language basics that surprise people coming from Python or Java: variables are read-only by default, and `match` must cover every case.

### A project in four commands

```bash
cargo new guess        # creates guess/Cargo.toml and guess/src/main.rs
cd guess
cargo run              # builds, then runs
cargo check            # only checks the code; much faster than a build
cargo test             # runs every #[test] function
```

```mermaid
flowchart LR
  A[Edit src/main.rs] --> B[cargo check]
  B -- errors --> A
  B -- ok --> C[cargo run or cargo test]
  C --> A
```

<p class="caption">Use cargo check while you write. It finds compiler errors in a second, without building a program.</p>

`Cargo.toml` names the project and lists its libraries (**crates**). `cargo add rand` adds one. The compiled program goes in `target/`, which you never commit.

### Variables: read-only unless you say mut

```rust
let score = 10;
// score = 11;          // error: cannot assign twice to immutable variable
let mut lives = 3;
lives -= 1;             // fine: lives is mut
```

Making change explicit means you can trust that a plain `let` never changes further down.

### Shadowing: a new variable with the same name

```rust
let input = "  42 ";
let input = input.trim();              // a new variable, same name
let input: u32 = input.parse().unwrap(); // even a new type
```

Shadowing creates a fresh variable, so the type may change. `mut` changes the same variable, so the type stays.

| | `mut` | Shadowing |
| --- | --- | --- |
| Same variable? | Yes | No, a new one |
| Type can change? | No | Yes |
| Typical use | A counter in a loop | Cleaning up a value step by step |

### match and if let

`match` compares a value against patterns and must cover every case:

```rust
use std::cmp::Ordering;

match guess.cmp(&secret) {
    Ordering::Less => println!("Too small"),
    Ordering::Greater => println!("Too big"),
    Ordering::Equal => println!("You win!"),
}
```

When you care about one case only, `if let` is shorter:

```rust
if let Ok(n) = line.trim().parse::<u32>() {
    println!("You typed {n}");
}
```

`let ... else` handles the other case by leaving early:

```rust
let Ok(n) = line.trim().parse::<u32>() else {
    println!("Please type a number");
    continue;
};
```

<details><summary>Check yourself: you need to turn a text input into a number in three steps, trimming, parsing and checking. Do you use mut or shadowing?</summary>

Shadowing. Each step makes a value of a different type (`&str`, then `u32`), and `mut` cannot change a variable's type.

</details>

### Common mistakes

- Adding `mut` everywhere to silence errors. Most variables should never change.
- Running full builds while writing code instead of `cargo check`.
- Using `unwrap()` on user input, so a typo crashes the program.
- Committing the `target/` folder.

In one sentence: cargo creates, checks, runs and tests your project, variables change only with mut, and match must handle every case.

## Key points

- cargo new, check, run and test cover daily work
- Cargo.toml lists the project and its crates; target/ holds build output
- let is read-only; let mut can change
- Shadowing makes a new variable and may change the type
- match must cover every case
- if let handles one case; let else leaves early on the rest

## Explain it back

Explain the difference between mut and shadowing with an example that cleans up text typed by a user.

## Cards

Q: Which cargo command checks code without building a program?
A: cargo check

Q: Can you change a variable declared with plain let?
A: No. You need let mut.

Q: What does shadowing do?
A: Declares a new variable with the same name, which may have a new type.

Q: What must a match do?
A: Cover every possible case, or use a _ arm.

Q: When is if let better than match?
A: When you only care about one pattern.

## Quiz

### Which code compiles?
- [ ] let x = 5; x = 6;
- [x] let x = "5"; let x: i32 = x.parse().unwrap();
- [ ] let mut x = "5"; x = 5;

## Practice

1. Write a loop that reads lines until the user types a number between 1 and 100, using let else for bad input.
   <details><summary>Solution</summary>In a `loop`, read a line into a `String`, then `let Ok(n) = line.trim().parse::<u32>() else { println!("Not a number"); continue; };`. If `n` is between 1 and 100, `break n`; otherwise print a hint and continue.</details>
