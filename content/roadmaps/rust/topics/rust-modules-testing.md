---
id: rust-modules-testing
title: Modules, crates and tests in Rust
lang: en
minutes: 20
tags: [rust, cargo, testing, modules]
prereqs: [rust-enums-errors]
---

## Learn

Cargo, Rust's build tool, does most of the work for you: it builds, tests, formats, lints and downloads libraries. Learning its layout early keeps a growing project tidy.

### Library and binary

Put the logic in a library and keep `main.rs` small. The library can then be tested and reused.

```text
mygrep/
  Cargo.toml
  src/lib.rs        // the logic: pub fn search(...)
  src/main.rs       // reads arguments, calls the library, prints
  src/config.rs     // a module
  tests/cli.rs      // integration tests
```

```rust
// src/lib.rs
pub mod config;               // loads src/config.rs

pub fn search<'a>(query: &str, text: &'a str) -> Vec<&'a str> {
    text.lines().filter(|l| l.contains(query)).collect()
}
```

Everything is private by default. `pub` makes it visible outside its module.

```mermaid
flowchart LR
  M["main.rs: arguments and output"] --> L["lib.rs: the logic"]
  L --> C["config.rs"]
  U["unit tests inside lib.rs"] --> L
  I["tests/cli.rs"] -->|public API only| L
```

<p class="caption">The logic lives in the library, so both kinds of tests reach it without running the program.</p>

### Crates from crates.io

```bash
cargo add clap --features derive
```

```rust
use clap::Parser;

#[derive(Parser)]
struct Args {
    query: String,
    path: std::path::PathBuf,
    #[arg(short, long)]
    ignore_case: bool,
}

fn main() {
    let args = Args::parse();
}
```

Read a crate's page on docs.rs before using it. `Cargo.lock` pins exact versions; commit it for applications.

### Unit tests

Unit tests live next to the code, in a module compiled only for tests:

```rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn finds_matching_lines() {
        let text = "safe, fast\nproductive";
        assert_eq!(search("fast", text), vec!["safe, fast"]);
    }
}
```

### Integration tests

Files in `tests/` use your library like an outside user would, through its public API only. `cargo test` runs both kinds.

### Format and lint

```bash
cargo fmt              # formats everything
cargo clippy           # hundreds of checks for common mistakes
cargo test
```

Run all three before every commit, or in CI.


<details><summary>Check yourself: an integration test in tests/ cannot call a private helper in lib.rs, but a unit test can. Why?</summary>

Integration tests use the crate from outside, so they see only `pub` items. Unit tests are a child module in the same file, so `use super::*` gives them private items too.

</details>

### Common mistakes

- Putting all the logic in `main.rs`, where tests cannot reach it easily.
- Making everything `pub` just to test it.
- Ignoring clippy's warnings.
- Not committing `Cargo.lock` for an application.

In one sentence: logic in a library, a thin main, tests beside the code and in tests/, and fmt plus clippy before you commit.

## Key points

- Keep logic in lib.rs and a thin main.rs
- mod declares a module; pub makes items visible
- cargo add pulls crates from crates.io; Cargo.lock pins versions
- Unit tests sit in a #[cfg(test)] module next to the code
- Integration tests in tests/ use only the public API
- cargo fmt, clippy and test before every commit

## Explain it back

Explain why splitting a tool into a library and a binary makes it easier to test.

## Cards

Q: Where do integration tests live?
A: In the tests/ folder.

Q: What does #[cfg(test)] do?
A: Compiles the module only when running tests.

Q: Are Rust items public by default?
A: No. Use pub to make them visible.

Q: Which command lints Rust code?
A: cargo clippy

Q: What does assert_eq! check?
A: That two values are equal, printing both if not.

## Quiz

### Where should the search logic of a command-line tool go?
- [ ] In main.rs
- [x] In lib.rs, called from main.rs
- [ ] In a test file

## Practice

1. Split minigrep into lib.rs and main.rs, add clap, write two unit tests and one integration test, and get clippy to pass.
   <details><summary>Solution</summary>Move `search` and config parsing into `lib.rs` as `pub` functions, make `main.rs` call them, add `#[derive(Parser)]` args, put unit tests in a `#[cfg(test)] mod tests` and an integration test in `tests/search.rs` that calls `mygrep::search`. Run `cargo clippy -- -D warnings`.</details>
