---
id: white-box-techniques
title: White-box techniques and coverage
lang: en
minutes: 25
tags: [testing, istqb, white-box, coverage, control-flow-graph, cyclomatic]
prereqs: [black-box-techniques]
---

## Learn

### Idea

White-box techniques derive tests from the **structure** of the code. They are mostly used at component level. Coverage tells us how much of the structure the tests exercised.

### Control flow graph (CFG)

A CFG represents a program as **nodes** (a basic block of statements, or a decision) and **edges** (possible jumps). A decision node has two outgoing edges, true and false. A loop gives a decision node with an edge going back.

```python
def f(x):
    if x > 0:       # decision D
        y = 1       # block A
    else:
        y = 2       # block B
    return y        # block C
```

Nodes: D, A, B, C. Edges: D to A (true), D to B (false), A to C, B to C.

### Statement coverage

Statement coverage = statements executed by the tests divided by all statements. For 100 %, every statement runs at least once. In the example, `x = 5` runs the decision, A and C but never B, so B is missed. Adding `x = -1` reaches 100 %.

### Decision (branch) coverage

Decision coverage = decision outcomes exercised divided by all outcomes. Every decision must be true at least once and false at least once. It is stronger than statement coverage: **100 % decision coverage guarantees 100 % statement coverage**, but not the reverse.

```python
if x > 0:
    y = 1
print(y)
```

The test x = 5 executes every statement (100 % statement coverage), but the decision was never false, so decision coverage is only 50 %. A second test with x = -1 completes it.

### Paths and cyclomatic complexity

A **path** is a sequence of nodes from start to end. Loops can create many paths, so testing all paths is usually impossible. The **cyclomatic complexity** gives the number of independent paths:

V = E - N + 2, or V = number of decisions + 1

It is a lower bound on the number of tests needed for full branch coverage and an indicator of how complex (and risky) a function is.

### Worked example: bubble sort (2022/2023 exam)

```c
void fonction(int T[], int n) {
    for (i = 0; i < n-1; i++) {            // node 2
        for (j = 0; j < n-i-1; j++) {      // node 4
            if (T[j] > T[j+1]) {           // node 5
                temp = T[j]; T[j] = T[j+1]; T[j+1] = temp;   // node 6
            }
        }
    }
}
```

The function sorts the array in ascending order (bubble sort).

| Node | Meaning |
| --- | --- |
| 1 | `i = 0` |
| 2 | decision `i < n-1` |
| 3 | `j = 0` |
| 4 | decision `j < n-i-1` |
| 5 | decision `T[j] > T[j+1]` |
| 6 | the swap |
| 7 | `j++` |
| 8 | `i++` |
| 9 | end |

<figure class="fig">
<svg viewBox="0 0 340 416" role="img" aria-label="Control flow graph of bubble sort">
<path class="f-line" d="M110.0,40.0 L110.0,57.0"/>
<polygon class="f-head" points="110.0,66.0 104.0,55.0 116.0,55.0"/>
<path class="f-line" d="M110.0,102.0 L110.0,119.0"/>
<polygon class="f-head" points="110.0,128.0 104.0,117.0 116.0,117.0"/>
<path class="f-line" d="M110.0,164.0 L110.0,181.0"/>
<polygon class="f-head" points="110.0,190.0 104.0,179.0 116.0,179.0"/>
<path class="f-line" d="M110.0,226.0 L110.0,243.0"/>
<polygon class="f-head" points="110.0,252.0 104.0,241.0 116.0,241.0"/>
<path class="f-line" d="M110.0,288.0 L110.0,305.0"/>
<polygon class="f-head" points="110.0,314.0 104.0,303.0 116.0,303.0"/>
<path class="f-line" d="M110.0,350.0 L110.0,367.0"/>
<polygon class="f-head" points="110.0,376.0 104.0,365.0 116.0,365.0"/>
<text class="f-xs f-halo" x="102" y="120.0">true</text>
<text class="f-xs f-halo" x="102" y="244.0">true</text>
<text class="f-xs f-halo" x="102" y="306.0">true</text>
<path class="f-line" d="M196.0,84.0 L226.0,84.0"/>
<polygon class="f-head" points="235.0,84.0 224.0,90.0 224.0,78.0"/>
<text class="f-xs f-halo" x="216" y="77.0">false</text>
<path class="f-line" d="M196.0,208.0 L226.0,208.0"/>
<polygon class="f-head" points="235.0,208.0 224.0,214.0 224.0,202.0"/>
<text class="f-xs f-halo" x="216" y="201.0">false</text>
<path class="f-line" d="M196.0,270.0 L210.0,270.0 L210.0,394.0 L205.0,394.0"/>
<polygon class="f-head" points="196.0,394.0 207.0,388.0 207.0,400.0"/>
<text class="f-xs f-halo" x="216" y="337.0">false</text>
<path class="f-line" d="M24.0,394.0 L12.0,394.0 L12.0,208.0 L15.0,208.0"/>
<polygon class="f-head" points="24.0,208.0 13.0,214.0 13.0,202.0"/>
<path class="f-line" d="M285.0,190.0 L285.0,116.0 L150.0,116.0 L150.0,111.0"/>
<polygon class="f-head" points="150.0,102.0 156.0,113.0 144.0,113.0"/>
<rect class="f-a" x="24.0" y="4" width="172" height="36" rx="6"/>
<text class="f-c" x="110" y="27.2">1: i = 0</text>
<rect class="f-p" x="24.0" y="66" width="172" height="36" rx="6"/>
<text class="f-c" x="110" y="89.2">2: i &lt; n-1 ?</text>
<rect class="f-a" x="24.0" y="128" width="172" height="36" rx="6"/>
<text class="f-c" x="110" y="151.2">3: j = 0</text>
<rect class="f-p" x="24.0" y="190" width="172" height="36" rx="6"/>
<text class="f-c" x="110" y="213.2">4: j &lt; n-i-1 ?</text>
<rect class="f-p" x="24.0" y="252" width="172" height="36" rx="6"/>
<text class="f-c" x="110" y="275.2">5: T[j] &gt; T[j+1] ?</text>
<rect class="f-a" x="24.0" y="314" width="172" height="36" rx="6"/>
<text class="f-c" x="110" y="337.2">6: swap</text>
<rect class="f-a" x="24.0" y="376" width="172" height="36" rx="6"/>
<text class="f-c" x="110" y="399.2">7: j++</text>
<rect class="f-g" x="235.0" y="66" width="100" height="36" rx="18"/>
<text class="f-c" x="285" y="89.2">9: end</text>
<rect class="f-a" x="235.0" y="190" width="100" height="36" rx="6"/>
<text class="f-c" x="285" y="213.2">8: i++</text>
</svg>
</figure>

There are 9 nodes and 11 edges, so V = 11 - 9 + 2 = 4, which matches 3 decisions + 1.

**Paths that cover every node.** One path is enough: 1, 2, 3, 4, 5, 6, 7, 4, 8, 2, 9. Test data: n = 2 and T = [2, 1]. The swap happens, then the inner loop ends, then the outer loop ends.

**Paths for branch coverage.** We also need the decision 5 to be false: 1, 2, 3, 4, 5, 7, 4, 8, 2, 9 with n = 2 and T = [1, 2] (no swap). The path 1, 2, 9 (n = 1, T = [7]) skips both loops: a good extra test, because it is the empty case.

Note that the path 3, 4, 8 is **infeasible**. We only reach node 3 when i < n - 1, so n - i - 1 is at least 1. The first inner test is therefore always true.

## Learn (beginner)

### The map of a building

Imagine the code is a building. Statement coverage means visiting every **room**. Decision coverage means going through every **door**, both ways. You can visit every room and still miss a door, for example one that leads back into a room you already saw.

### The road map

A control flow graph is a road map of the program: circles are places where something happens, diamonds are crossroads, and arrows are roads. Your tests are trips. Coverage says how many roads your trips used.

### Why count paths?

If a road map has a loop, you can drive around it 1, 2, 3, ... times, so the number of paths is huge. That is why we count independent paths with V = E - N + 2 instead of all of them.

### Check yourself

How do you compute statement coverage?

<details><summary>Answer</summary>

Statements executed divided by total statements.

</details>

### In one sentence

White-box testing checks that your tests walked through every statement and every decision outcome of the code.

## Key points

- White-box tests use the structure of the code. A CFG shows nodes and edges.
- Statement coverage: executed statements divided by all statements.
- Decision coverage: executed outcomes divided by all outcomes. 100 % decision implies 100 % statement, not the reverse.
- Cyclomatic complexity V = E - N + 2 = decisions + 1.
- Exhaustive path testing is impossible when there are loops.

## Cards

Q: What do nodes and edges represent in a CFG?
A: Nodes are blocks of statements or decisions. Edges are possible transfers of control.

Q: How do you compute statement coverage?
A: Statements executed divided by total statements.

Q: How do you compute decision coverage?
A: Decision outcomes executed divided by total outcomes (each decision has true and false).

Q: Which is stronger, statement or decision coverage?
A: Decision coverage: 100 % decision coverage implies 100 % statement coverage.

Q: Formula for cyclomatic complexity?
A: V = E - N + 2, which also equals the number of decisions plus 1.

Q: What does a bubble sort CFG with 2 nested loops and 1 inner if have as V?
A: 4 (3 decisions plus 1).

Q: Why can we not test every path in code with a loop?
A: Each number of loop iterations gives a different path, so the count explodes.

## Quiz

### A test executes every statement. What is guaranteed?
- [ ] 100 % decision coverage
- [x] 100 % statement coverage
- [ ] No defects remain
> Statement coverage says nothing about untaken false outcomes.

### A CFG has 10 edges and 8 nodes. What is V?
- [ ] 2
- [x] 4
- [ ] 6
> Both ways agree: V = 10 - 8 + 2 = 4.

### What does `if (x > 0) y = 1;` with only x = 5 give?
- [x] 100 % statement, 50 % decision
- [ ] 50 % statement, 100 % decision
- [ ] 100 % for both
> The false outcome was never taken.

## Practice

1. A function has an `if` inside a `while` loop and another `if` after the loop. How many decisions, and what is V?
   <details><summary>Solution</summary>

   There are 3 decisions: the while condition and the two ifs. So V = 3 + 1 = 4.

   </details>

2. Give test data for 100 % decision coverage of `if (a > 0 && b > 0) z = 1; else z = 2;` when conditions are treated as one decision.
   <details><summary>Solution</summary>

   One test where the whole condition is true, for example a = 1, b = 1, and one where it is false, for example a = 0, b = 1. The false outcome of each individual condition is not guaranteed to be tested: that needs condition coverage, an advanced technique.

   </details>
