---
id: tree-walk-interpreter
title: A tree-walking interpreter
lang: en
minutes: 30
tags: [compilers, interpreters, ast]
prereqs: [grammars]
---

## Learn

The parser turns source code into a syntax tree. The simplest way to run that tree is to walk it: evaluate each node by first evaluating its children. This is how many first versions of real languages worked, and it is milestone 3 of your own language.

### From text to a tree

```text
1 + 2 * x
```

```mermaid
flowchart TD
  A["+"] --> B["1"]
  A --> C["*"]
  C --> D["2"]
  C --> E["x"]
```

The parser already settled precedence: `*` sits lower in the tree, so it runs first.

### Node types

```python
from dataclasses import dataclass

@dataclass
class Num:      value: float
@dataclass
class Var:      name: str
@dataclass
class Binary:   op: str; left: object; right: object
@dataclass
class VarDecl:  name: str; value: object     # var x = ...;
@dataclass
class Assign:   name: str; value: object     # x = ...;
@dataclass
class If:       cond: object; then: list; other: list
@dataclass
class While:    cond: object; body: list
@dataclass
class Print:    expr: object
```

Expressions produce a value. Statements do something (print, assign, loop).

### Evaluating expressions

```python
def evaluate(node, env):
    match node:
        case Num(value):
            return value
        case Var(name):
            return env.get(name)
        case Binary(op, left, right):
            a, b = evaluate(left, env), evaluate(right, env)
            if op == "+": return a + b
            if op == "-": return a - b
            if op == "*": return a * b
            if op == "/":
                if b == 0: raise RuntimeError("division by zero")
                return a / b
            if op == "<": return a < b
    raise RuntimeError(f"unknown node {node!r}")
```

### Executing statements

```python
def execute(stmt, env):
    match stmt:
        case Print(expr):
            print(evaluate(expr, env))
        case VarDecl(name, value):
            env.define(name, evaluate(value, env))
        case Assign(name, value):
            env.assign(name, evaluate(value, env))
        case If(cond, then, other):
            for s in (then if evaluate(cond, env) else other):
                execute(s, env)
        case While(cond, body):
            while evaluate(cond, env):
                for s in body:
                    execute(s, env)
```

### Environments and scope

An **environment** maps names to values. Each block or function call gets a new environment that points to its parent. Looking up a name walks outward until it finds it.

```python
class Env:
    def __init__(self, parent=None):
        self.values, self.parent = {}, parent
    def get(self, name):
        if name in self.values: return self.values[name]
        if self.parent: return self.parent.get(name)
        raise RuntimeError(f"undefined variable {name}")
    def define(self, name, value):      # a new variable in this scope
        self.values[name] = value
    def assign(self, name, value):      # change the nearest existing variable
        if name in self.values: self.values[name] = value
        elif self.parent: self.parent.assign(name, value)
        else: raise RuntimeError(f"undefined variable {name}")
```

`define` and `assign` must stay separate. If `x = 2` inside a block created a new local `x`, a loop could never change a counter declared outside it.

This chain is what makes closures possible in the next milestone: a function keeps a pointer to the environment where it was defined.

### Errors

Report runtime errors with the line number. Store the line on each node when you parse, and include it in every error message.

### Why it is slow, and what comes next

Walking the tree revisits objects and follows pointers for every operation. A bytecode virtual machine first compiles the tree into a flat list of simple instructions, which runs much faster. That is milestone 5.


<details><summary>Check yourself: evaluating 1 + 2 * x multiplies first, though the interpreter has no precedence rules. Why?</summary>

The parser already put `*` lower in the tree. The interpreter evaluates children before their parent, so the multiplication happens first.

</details>

### Common mistakes

- Using one method for both declaring and changing a variable.
- Runtime errors without a line number.
- Putting precedence logic in the interpreter. The parser's tree already encodes it.

In one sentence: evaluate each node from its children, run statements for their effects, and keep variables in a chain of environments.

## Key points

- The parser gives a syntax tree with precedence already settled
- Expressions return values; statements perform actions
- evaluate recurses on children, then applies the operator
- An environment maps names to values and links to its parent
- Variable lookup walks outward through environments
- Closures keep the environment where the function was defined
- Tree-walking is simple but slow; bytecode VMs are faster

## Explain it back

Explain step by step how `x = 3; print x * 2 + 1` runs in a tree-walking interpreter.

## Cards

Q: What does a tree-walking interpreter do?
A: Runs a program by recursively evaluating the nodes of its syntax tree.

Q: Difference between an expression and a statement?
A: An expression produces a value; a statement performs an action.

Q: What is an environment?
A: A map from names to values, linked to a parent scope.

Q: How does a variable lookup find a name in an outer scope?
A: It walks up the chain of parent environments.

Q: What makes closures work?
A: The function keeps a reference to the environment where it was defined.

Q: Why is a bytecode VM faster than tree-walking?
A: It runs a flat list of simple instructions instead of following tree pointers.

## Quiz

### In the tree for `1 + 2 * x`, which operation runs first?
- [ ] +
- [x] *
- [ ] Depends on the interpreter

## Practice

1. Add a `For` statement node and make the interpreter run `for i = 1 to 5 { print i }` in its own scope.
   <details><summary>Solution</summary>`@dataclass class For: name: str; start: object; end: object; body: list`. In execute, create `inner = Env(env)`, define the loop variable from `start`, and while it is at most `end`, execute each body statement in `inner` and add 1.</details>
