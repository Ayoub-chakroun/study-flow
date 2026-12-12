---
id: interpreter-functions-closures
title: Functions, closures and resolving in an interpreter
lang: en
minutes: 25
tags: [compilers, interpreters, closures, scope]
prereqs: [tree-walk-interpreter]
---

## Learn

Functions turn your calculator into a programming language. They need three things: a value that represents a function, a way to call it with its own variables, and a way to return. Closures and a resolver pass make variable lookup behave the way programmers expect.

### A function is a value

```python
@dataclass
class Function:
    params: list[str]
    body: list
    closure: Env          # the environment where it was DEFINED
```

Executing a `fun` declaration creates a `Function` with the current environment and stores it under its name.

### Calling

```python
def call(fn, args):
    if len(args) != len(fn.params):
        raise RuntimeError(f"expected {len(fn.params)} arguments, got {len(args)}")
    env = Env(fn.closure)                 # parent is the closure, not the caller
    for name, value in zip(fn.params, args):
        env.define(name, value)
    try:
        for stmt in fn.body:
            execute(stmt, env)
    except ReturnSignal as r:
        return r.value
    return None
```

`return` can happen deep inside loops, so a common trick is to raise a special exception that unwinds to the call:

```python
class ReturnSignal(Exception):
    def __init__(self, value): self.value = value
```

### Closures

Because the new environment's parent is `fn.closure`, a function can use variables from where it was written, even after that function has returned:

```text
fun makeCounter() {
  var i = 0;
  fun count() { i = i + 1; print i; }
  return count;
}
var c = makeCounter();
c();   // 1
c();   // 2
```

`count` keeps `makeCounter`'s environment alive, so `i` survives.

```mermaid
flowchart BT
  G["global: makeCounter, c"]
  M["makeCounter call: i, count"]
  C1["count call 1"]
  C2["count call 2"]
  M --> G
  C1 --> M
  C2 --> M
```

<p class="caption">Each call of count gets a fresh environment whose parent is the one makeCounter made, so both calls change the same i.</p>

### The bug a resolver fixes

With plain environment lookups, this prints two different values:

```text
var a = "global";
{
  fun show() { print a; }
  show();          // "global"
  var a = "block";
  show();          // "block"  (wrong: should still be "global")
}
```

The function looks up `a` at call time, and by the second call a new `a` exists in the block. The rule should be **lexical scope**: a name refers to the declaration visible where it is written.

A **resolver** is one extra pass over the tree before running. For each variable use, it counts how many scopes out its declaration is and stores that number on the node. At runtime the interpreter jumps exactly that many parents, so later declarations cannot change the meaning.

The same pass can report errors early, such as `var a = a;` (using a variable in its own initialiser) or `return` outside a function.

### Native functions

Built-ins like `clock()` are just Python functions wrapped in the same call interface, so the interpreter treats them like user functions.


<details><summary>Check yourself: in call, why is the new environment's parent fn.closure and not the caller's environment?</summary>

That gives lexical scope: a function sees the variables where it was written. With the caller's environment, it would see the caller's locals instead, and the counter closure would lose its `i`.

</details>

### Common mistakes

- Making the call's environment a child of the caller's, which gives dynamic scope.
- Declaring parameters with `assign` instead of `define`.
- Not checking the number of arguments.
- Skipping the resolver, so a later declaration changes what an earlier function sees.

In short: a function keeps the scope it was defined in, and each call gets a fresh child of it. Return unwinds with a signal, and a resolver ties each variable to its declaration.

## Key points

- A function value stores parameters, body and its defining environment
- Each call gets a new environment whose parent is the closure
- return is often implemented with an exception that unwinds to the call
- Closures keep outer variables alive after the outer function returns
- Plain dynamic lookup can change meaning when a later declaration appears
- A resolver pass fixes each variable to its declaration by scope distance
- The resolver can also report scope errors before running

## Explain it back

Explain why the counter closure prints 1, then 2, and where the variable i lives between calls.

## Cards

Q: What three parts make up a function value?
A: Its parameters, its body and the environment where it was defined.

Q: What is the parent of a call's environment?
A: The function's closure environment, not the caller's.

Q: What is lexical scope?
A: A name refers to the declaration visible where the code is written.

Q: What does a resolver store for each variable use?
A: How many scopes out its declaration is.

Q: Name an error a resolver can report before running.
A: Using a variable in its own initialiser, or return outside a function.

## Quiz

### Why does the call's environment use the closure as parent?
- [ ] It is faster
- [x] So the function sees variables from where it was defined
- [ ] So the caller's variables leak in

## Practice

1. Add functions with return to your interpreter and run a recursive Fibonacci and the counter closure.
   <details><summary>Solution</summary>Add `FunDecl`, `Call` and `Return` nodes. FunDecl stores `Function(params, body, env)`. Call evaluates the callee and arguments, then uses `call` above. Return raises `ReturnSignal(value)`. Test `fun fib(n) { if (n < 2) return n; return fib(n - 1) + fib(n - 2); } print fib(10);` which should print 55.</details>
