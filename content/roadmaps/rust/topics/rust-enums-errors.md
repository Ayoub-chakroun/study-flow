---
id: rust-enums-errors
title: Structs, enums and error handling in Rust
lang: en
minutes: 25
tags: [rust, enums, errors, result]
prereqs: [rust-ownership]
---

## Learn

Rust has no null and no exceptions. A value that may be missing is an `Option`. An operation that may fail returns a `Result`. The compiler makes you handle both cases, so the "forgot to check for null" bug cannot happen.

### Structs

```rust
struct Match {
    path: String,
    line: usize,
    text: String,
}

impl Match {
    fn show(&self) -> String {
        format!("{}:{}: {}", self.path, self.line, self.text)
    }
}
```

### Enums carry data

A Rust enum is "one of these shapes", and each shape can hold its own data.

```rust
enum Command {
    Search { pattern: String, path: String },
    Count(String),
    Help,
}
```

`match` must handle every case. Add a new variant, and the compiler lists every match you need to update.

```rust
match cmd {
    Command::Search { pattern, path } => search(&pattern, &path),
    Command::Count(path) => count(&path),
    Command::Help => print_help(),
}
```

### Option instead of null

```rust
fn first_word(s: &str) -> Option<&str> {
    s.split_whitespace().next()
}

match first_word(line) {
    Some(w) => println!("{w}"),
    None => println!("empty line"),
}
let w = first_word(line).unwrap_or("");   // a default
```

### Result and the ? operator

```rust
use std::fs;
use std::io;

fn read_config(path: &str) -> Result<String, io::Error> {
    let text = fs::read_to_string(path)?;   // on error, return it to the caller
    Ok(text.trim().to_string())
}
```

`?` means: if this is an error, return it now; otherwise give me the value. It replaces many lines of checks.

```mermaid
flowchart TD
  A["read_config with ?"] --> B{Ok or Err?}
  B -- Ok --> C[Keep going with the text]
  B -- Err --> D[Return the error from this function now]
  D --> E[The caller decides: retry, message or exit]
```

<p class="caption">The ? operator either unwraps the value or sends the error one level up.</p>

### Your own error type

```rust
#[derive(Debug)]
enum AppError {
    MissingArg(&'static str),
    Io(std::io::Error),
}

impl From<std::io::Error> for AppError {
    fn from(e: std::io::Error) -> Self { AppError::Io(e) }
}
```

With `From`, `?` converts an `io::Error` into an `AppError` for you. Add `impl std::fmt::Display` for a readable message. In applications, the `anyhow` crate saves this work. In libraries, `thiserror` derives it.

### When to panic

`panic!`, `unwrap()` and `expect()` stop the program. Use them only for bugs that should never happen, or in tests and quick experiments. For anything a user can cause, like a missing file or a bad argument, return a `Result` and show a clear message.

<details><summary>Check yourself: main calls read_config("app.toml")? and does not compile. What does main need?</summary>

`?` only works in a function that returns `Result` (or `Option`). Write `fn main() -> Result<(), AppError>`, or handle the error with `match`.

</details>

### Common mistakes

- `unwrap()` everywhere, so a missing file crashes with an unhelpful message.
- A `_ =>` catch-all arm that hides new enum variants.
- Returning `String` as the error type, which loses what kind of error it was.

In one sentence: model choices with enums, handle every case with match, return Result for failures, and use ? to pass errors up.

## Key points

- Structs group fields; impl blocks add methods
- Enum variants can carry different data
- match must cover every variant
- Option replaces null; Result replaces exceptions
- ? returns the error early or unwraps the value
- Implement From so ? converts errors into your own type
- Panic only for bugs, never for user mistakes

## Explain it back

Explain what the ? operator does, and why it needs a From implementation for your error type.

## Cards

Q: What does Option<T> represent?
A: A value that is either Some(T) or None.

Q: What does Result<T, E> represent?
A: Either success Ok(T) or failure Err(E).

Q: What does ? do on an Err?
A: Returns the error from the current function, converting it with From.

Q: Why does Rust force match to be exhaustive?
A: So adding a variant shows every place that must handle it.

Q: When is unwrap() acceptable?
A: In tests, quick experiments, or when failure would be a bug.

Q: Which crates help with error types?
A: anyhow for applications, thiserror for libraries.

## Quiz

### A user passes a file that does not exist. What should the program do?
- [ ] panic!
- [x] Return an error and print a clear message
- [ ] unwrap and let it crash

## Practice

1. Write `parse_line(s: &str) -> Result<(String, f64), ParseError>` for lines like `food,12.50`, with an enum error for a missing comma and a bad number.
   <details><summary>Solution</summary>`enum ParseError { NoComma, BadNumber(String) }`. Use `let (label, amount) = s.split_once(',').ok_or(ParseError::NoComma)?;` then `let n: f64 = amount.trim().parse().map_err(|_| ParseError::BadNumber(amount.to_string()))?;` and return `Ok((label.to_string(), n))`.</details>
