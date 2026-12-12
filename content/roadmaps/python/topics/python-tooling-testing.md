---
id: python-tooling-testing
title: Python projects, types and tests
lang: en
minutes: 25
tags: [python, pytest, uv, ruff, typing]
prereqs: [python-basics]
---

## Learn

A script on your laptop works until you move it, update a library or change one function. A real Python project has its own environment, pinned versions, type hints, a linter and tests. Each one takes minutes to set up and saves hours later.

### A project with its own environment

Each project gets its own folder of installed packages, a **virtual environment**, so projects do not break each other. `uv` is a fast modern tool that handles this:

```bash
uv init --package tracker && cd tracker   # --package gives the src/ layout below
uv add requests            # adds to pyproject.toml and pins it in uv.lock
uv add --dev pytest ruff mypy
uv run tracker            # runs the tool inside the environment
```

The classic way still works: `python -m venv .venv`, activate it, then `pip install`. Commit `pyproject.toml` and the lock file, never the `.venv` folder.

### Layout

```text
tracker/
  pyproject.toml
  uv.lock
  src/tracker/__init__.py
  src/tracker/core.py
  tests/test_core.py
```

```mermaid
flowchart LR
  E[Edit code] --> R[ruff check and format]
  R --> M[mypy]
  M --> T[pytest]
  T --> C[Commit]
  T -->|a test fails| E
```

<p class="caption">The fast checks run first, so most mistakes show up within seconds.</p>

### Type hints

```python
def total(expenses: list[Expense], category: str | None = None) -> float:
    ...
```

Python ignores hints when running. A checker such as **mypy** or **pyright** reads them and finds bugs before you run anything, like passing a string where a number is expected.

### Lint and format with ruff

```bash
uv run ruff check .      # finds likely bugs and unused imports
uv run ruff format .     # formats all code the same way
```

### Tests with pytest

Test files start with `test_`, and so do test functions. A plain `assert` is all you need.

```python
from tracker.core import parse_amount, total
import pytest

def test_total_sums_amounts():
    assert total([Expense("a", 2.5), Expense("b", 1.5)]) == 4.0

@pytest.mark.parametrize("text, expected", [("3", 3.0), ("2.50", 2.5), (" 7 ", 7.0)])
def test_parse_amount(text, expected):
    assert parse_amount(text) == expected

def test_parse_amount_rejects_letters():
    with pytest.raises(ValueError):
        parse_amount("ten")
```

**Fixtures** prepare shared setup and pass it to tests by name:

```python
@pytest.fixture
def sample():
    return [Expense("rent", 500), Expense("food", 120)]

def test_biggest(sample):
    assert max(sample, key=lambda e: e.amount).label == "rent"
```

`tmp_path` is a built-in fixture that gives each test its own empty folder, handy for file code.

### A command-line tool

```python
import argparse

def main() -> None:
    parser = argparse.ArgumentParser(description="Expense tracker")
    parser.add_argument("file")
    parser.add_argument("--category")
    args = parser.parse_args()
    print(total(load(args.file), args.category))
```

<details><summary>Check yourself: a colleague clones your project and gets different library versions. What did you forget?</summary>

To commit the lock file, `uv.lock`. With it in Git, `uv sync` installs exactly the pinned versions.

</details>

### Common mistakes

- Installing everything into the system Python.
- No lock file, so the project breaks on another machine.
- Tests that depend on each other or on files outside the test folder.
- Hints that nobody checks, so they drift from the truth.

In one sentence: one environment per project, pinned versions, hints checked by a tool, ruff for style, and pytest for behaviour.

## Key points

- Each project gets its own virtual environment
- pyproject.toml lists dependencies; the lock file pins versions
- Type hints are checked by mypy or pyright, not by Python
- ruff lints and formats
- pytest uses plain assert, parametrize and fixtures
- pytest.raises checks that errors happen
- Commit the lock file, never the environment folder

## Explain it back

Explain what a virtual environment is and what goes wrong without one.

## Cards

Q: What is a virtual environment?
A: A separate set of installed packages for one project.

Q: Does Python check type hints when it runs?
A: No. A tool such as mypy or pyright does.

Q: How do you run one test function with many inputs?
A: @pytest.mark.parametrize

Q: How do you test that a function raises an error?
A: with pytest.raises(ValueError): ...

Q: What is a pytest fixture?
A: A function that prepares setup and is passed to tests by name.

Q: Which built-in fixture gives a fresh temporary folder?
A: tmp_path

## Quiz

### Your project works on your laptop but breaks on a friend's with a newer library. What prevents this?
- [ ] Type hints
- [x] A lock file with pinned versions
- [ ] ruff format

## Practice

1. Make a small project with a `parse_amount` function, three parametrized tests, one error test, and ruff and mypy passing.
   <details><summary>Solution</summary>`uv init --package`, `uv add --dev pytest ruff mypy`, put the function in `src/<name>/core.py` with hints, write tests as above, then run `uv run pytest`, `uv run ruff check .` and `uv run mypy src`.</details>
