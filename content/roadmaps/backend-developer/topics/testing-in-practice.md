---
id: testing-in-practice
title: Testing in practice
lang: en
minutes: 25
tags: [testing, pytest, vitest, junit]
prereqs: [testing-fundamentals]
---

## Learn

Your testing course gave the theory: levels, black box and white box. This lesson is how developers actually write tests every day, so they can change code without fear.

### The test pyramid

```mermaid
flowchart TB
  E2E["End-to-end: a few, slow, the whole app in a browser"]
  I["Integration: some, real database or API"]
  U["Unit: many, fast, one function or class"]
  E2E --- I --- U
```

Many fast unit tests, fewer integration tests, a handful of end-to-end tests. Slow tests that break often get ignored, so keep the top small.

### Arrange, act, assert

Every test has the same three parts.

```python
# pytest
def test_total_applies_discount():
    cart = Cart([Item(price=100, qty=2)])     # arrange
    total = cart.total(discount_code="TEN")   # act
    assert total == 180                       # assert
```

```ts
// Vitest
it('rejects an empty name', () => {
  expect(() => createProduct({ name: '', price: 5 })).toThrow('name is required');
});
```

```java
// JUnit 5
@Test
void totalIsSumOfLines() {
    var order = new Order(List.of(new Line(10, 3), new Line(5, 2)));
    assertEquals(40, order.total());
}
```

### Worked example: choosing test cases

Function: shipping is free for orders of 50 TND or more.

1. **Equivalence classes:** below 50 and 50 or more. One test from each.
2. **Boundaries:** 49.99, 50 and 50.01. Most bugs live at the edges, like `>` written instead of `>=`.
3. **Invalid input:** a negative total, which should raise an error.

```python
import pytest

@pytest.mark.parametrize("total, free", [(49.99, False), (50, True), (50.01, True)])
def test_free_shipping(total, free):
    assert is_free_shipping(total) == free
```

### Integration tests with a real database

Unit tests with a fake database miss real bugs: a wrong column name, a missing index, a broken transaction. Run integration tests against the same database engine as production. Testcontainers starts a throwaway Postgres in Docker for each test run.

### Mocks: useful, but careful

A **mock** replaces something real, like a payment API, with a fake you control. Mock what is slow, costly or outside your control. Do not mock your own database queries, or the test only proves the mock works.

### Tests in CI

Tests only protect you if they run. Run them on every pull request, and do not merge when they fail.

<details><summary>Check yourself: a function gives 10% off for 3 or more items. Which item counts would you test?</summary>

2 and 3 at the boundary, one value well inside each class such as 1 and 10, and an invalid value such as -1.

</details>

### Common mistakes

- Testing private details, so every refactor breaks tests.
- Tests that depend on each other or on the order they run.
- Only testing the happy path. Errors are where users get hurt.

In one sentence: many fast unit tests, real integration tests at the edges, a few end-to-end checks, all run on every change.

## Key points

- Pyramid: many unit tests, some integration tests, few end-to-end tests
- Each test: arrange, act, assert
- Test both sides of every boundary
- Run integration tests against a real database of the same kind
- Mock only what is slow, costly or outside your control
- Run all tests in CI on every pull request

## Explain it back

Explain which tests you would write for a function that applies a discount code, and why.

## Cards

Q: What are the three parts of a test?
A: Arrange, act, assert.

Q: Why have more unit tests than end-to-end tests?
A: Unit tests are fast and precise. End-to-end tests are slow and break more easily.

Q: Free shipping from 50 TND. Which totals test the boundary?
A: 49.99, 50 and 50.01.

Q: When should you use a mock?
A: For things that are slow, cost money or are outside your control, like a payment API.

Q: What does Testcontainers do?
A: Starts real services such as Postgres in Docker for tests, then removes them.

## Quiz

### A test suite takes 40 minutes and fails randomly. What most likely went wrong?
- [ ] Too many unit tests
- [x] Too many slow end-to-end tests
- [ ] Not enough mocks of your own code

### Which test is most likely to find a `>` written instead of `>=`?
- [ ] A test with a value far from the limit
- [x] A test exactly at the boundary value
- [ ] A test with random input

## Practice

1. Write three pytest or Vitest tests for a function `password_ok(p)` that needs at least 8 characters and one digit.
   <details><summary>Solution</summary>Test "abc1234" (7 characters, False), "abcd1234" (8 with a digit, True) and "abcdefgh" (8, no digit, False). That covers the boundary and each rule.</details>
