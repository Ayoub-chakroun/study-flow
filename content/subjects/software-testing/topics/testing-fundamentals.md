---
id: testing-fundamentals
title: Testing fundamentals and the 7 principles
lang: en
minutes: 20
tags: [testing, istqb, defect, failure, principles]
---

## Learn

### What testing is

Software testing evaluates the quality of a software item, called the **test object**, and helps find defects before users do. It is more than running the program.

- **Dynamic testing** runs the software and checks the results.
- **Static testing** does not run it. It covers reviews and static analysis.
- **Verification** asks: does the system meet its specification?
- **Validation** asks: does it meet what users and stakeholders really need?

Testing also needs planning, estimation, monitoring and control.

### Objectives of testing

- Evaluate work products (requirements, user stories, code).
- Cause failures and find defects, and reach the required coverage.
- Reduce the risk of poor quality and inform stakeholders' decisions.
- Build confidence and check contractual, legal and regulatory compliance.

The objectives change with the context: test level, risk, life cycle and business pressure.

### Testing, debugging and quality

**Testing** shows failures. **Debugging** finds the cause of a failure, analyses it and removes it. For a dynamic test the debugging steps are: reproduce the failure, diagnose the root cause, fix the cause. For a static test the tester finds the defect directly, so there is nothing to reproduce.

- **Quality assurance (QA)** defines the processes and standards that should lead to quality products.
- **Quality control (QC)** applies those processes to reject products below the required level.
- **Quality management** is the larger concept that contains both.

Testing is one form of quality control.

### Error, defect, failure

1. A person makes an **error** (a mistake).
2. The error puts a **defect** (fault, bug) in the code or in another work product.
3. If the defect is executed, it may cause a **failure**: behaviour different from what was expected.

Not every defect causes a failure. Some need very specific inputs.

```python
average = total / count    # defect: nothing checks count == 0
```

While count is never 0, there is no failure. With count = 0 the program crashes: that is the failure. Failures can also come from the environment (radiation, magnetic fields, dust, malware).

Common reasons for errors: time pressure, human fallibility, inexperience, poor communication, ambiguous requirements, complex code or architecture, misunderstood interfaces and new technology.

### Root cause and effect

The **root cause** is the first action or condition that led to the defect. The **effect** is what users see, such as complaints. Analysing root causes helps prevent similar defects.

**Example.** Wrong interest is paid because of one wrong line. The line was written for an ambiguous user story. The Product Owner misunderstood interest calculation.

| Item | In the example |
| --- | --- |
| Root cause | The Product Owner lacked knowledge |
| Error | Writing an ambiguous user story |
| Defect | The wrong calculation in the code |
| Failure | Incorrect interest payments |
| Effect | Customer complaints |

### The 7 testing principles

1. **Testing shows the presence of defects, not their absence.** Even with no defect found, correctness is not proved.
2. **Exhaustive testing is impossible.** Use risk analysis, techniques and priorities. A 3-character password over 256 symbols already has 256^3 = 16 777 216 combinations.
3. **Early testing saves time and money.** The later a defect is found, the more it costs to fix (Boehm's curve).
4. **Defects cluster together.** About 80 % of the problems sit in about 20 % of the modules (Pareto). Do not test only those modules, though.
5. **Tests wear out (the pesticide paradox).** The same tests stop finding new defects, so change and add tests. Repeating tests is still useful for automated regression tests.
6. **Testing is context dependent.** A shop with card payments needs security tests. An informational site does not need the same.
7. **Absence-of-defects fallacy.** Fixing many defects does not guarantee a successful system. It must also meet the users' needs.

### The oracle

A test needs an **oracle**: a way to decide whether the observed output is correct. It compares the observed result with the expected result. When no expected result is known, a trusted second implementation can serve as the oracle. Both run on the same data and their outputs are compared.

### Roles and mindset

- The **test manager** owns the test process and team: planning, monitoring, control and closure.
- The **tester** owns the technical side: analysis, design, implementation and execution of tests.

Testers need curiosity, attention to detail, "professional pessimism", good communication and domain knowledge. Developers suffer from **confirmation bias**: they expect their code to be right. So defects must be reported in a neutral, factual and constructive way, starting from the shared goal of quality.

**Independence of testing** has levels: the author tests (none), a colleague in the team, testers in another team, or an external organisation (very high). More independence finds different defects, but it can isolate testers and reduce developers' sense of ownership of quality.

## Learn (beginner)

### A recipe analogy

You bake a cake from a recipe.

- You misread "1 teaspoon" as "1 tablespoon": that is the **error**, a human mistake.
- The wrong amount written in your notes is the **defect**.
- A salty cake on the table is the **failure**.
- The root cause might be that you were rushing.

If you only bake with sugar, a salt mistake never shows. That is why a defect does not always give a failure.

### Why you cannot test everything

Take a lock with 3 digits. There are 1 000 codes, so trying all of them is possible. For a lock with 20 digits, there are 10^20 codes, and you could never finish. Software has far more possible inputs than any lock. So we choose tests wisely.

### Tests wear out

Imagine a sieve that catches stones larger than 1 cm. After you pass the same sand through it ten times, it catches nothing new. To catch smaller stones you need a finer sieve. New defects need new tests.

### Do not blame the messenger

If you tell a friend "your essay is bad", they get angry. If you say "I found two sentences I did not understand, can we fix them together?", they listen. Defect reports should sound like the second sentence.

### Check yourself

What is debugging?

<details><summary>Answer</summary>

Finding, analysing and removing the cause of a failure. It is not testing.

</details>

### In one sentence

Testing finds failures that come from defects that come from human errors, and it can never prove that nothing is wrong.

## Key points

- Chain: error (human) leads to defect (in the product) leads to failure (visible behaviour).
- Testing shows failures. Debugging finds and removes the cause.
- QA is about processes, QC about checking products, and testing is a form of QC.
- 7 principles: presence not absence, exhaustive is impossible, test early, defects cluster, pesticide paradox, context dependent, absence-of-defects fallacy.
- An oracle decides if a result is correct.
- Independence finds different defects but may hurt collaboration.

## Cards

Q: Difference between an error, a defect and a failure?
A: An error is a human mistake. It can put a defect in the product. Running the defect may cause a failure, a behaviour different from the expected one.

Q: What is debugging?
A: Finding, analysing and removing the cause of a failure. It is not testing.

Q: Principle 1 of testing?
A: Testing shows the presence of defects, not their absence.

Q: Why is exhaustive testing impossible?
A: The number of input and state combinations is far too large, so we use risk analysis and test techniques.

Q: What is the pesticide paradox?
A: Repeating the same tests stops finding new defects, so tests must be changed and extended.

Q: What does defect clustering say?
A: A small number of modules contain most defects (about 80 % in 20 %).

Q: What is a test oracle?
A: A mechanism that decides whether the observed output is correct, by comparing it with the expected output.

Q: Verification versus validation?
A: Verification checks the system against its specification. Validation checks that it meets the real needs of users.

Q: What is confirmation bias in testing?
A: Developers expect their code to be right, so it is hard for them to accept evidence that it is not.

Q: QA versus QC?
A: QA defines processes and standards to reach quality. QC applies them to reject products that are not good enough.

## Quiz

### Which statement is correct?
- [ ] A failure causes a defect that comes from an error
- [x] An error leads to a defect, which may be observed as a failure
- [ ] A defect causes an error that is observed as a failure
> The chain always starts with a human error.

### Which activity removes the cause of a defect?
- [ ] Dynamic testing
- [x] Debugging
- [ ] Reverse engineering
> Testing reveals failures. Debugging removes the cause.

### Why avoid the pesticide paradox?
- [ ] Pesticides hide bugs in static tests
- [x] Running the same tests again lowers the chance of finding new defects
- [ ] Tests should not depend on context
> Tests must evolve like the product does.

### A test finds no defect. What can we say?
- [ ] The software is correct
- [x] It is not a proof that the software is defect free
- [ ] The tests are useless
> Principle 1.

### Which is the best way to report a defect to a developer?
- [ ] Escalate to HR
- [ ] Say who made the error
- [x] Neutral, factual report, starting from the shared goal of quality
> Confirmation bias makes tone important.

## Practice

1. A user story about interest is ambiguous. One line of code is wrong and customers complain. Name the root cause, error, defect, failure and effect.
   <details><summary>Solution</summary>

   Root cause: the Product Owner lacked knowledge of how interest is computed. Error: writing the ambiguous user story. Defect: the wrong calculation line in the code. Failure: incorrect interest payments. Effect: customer complaints.

   </details>

2. A password has up to 3 characters taken from a keyboard of 256 symbols. How many inputs would exhaustive testing need? At 1 ms per test, how long is that?
   <details><summary>Solution</summary>

   Counting only length 3: 256^3 = 16 777 216 inputs. At 0.001 s each that is 16 777 s, about 4.7 hours. Counting shorter passwords as well makes it a bit more. Real systems have many more inputs, so exhaustive testing is impossible in general.

   </details>

3. The line `avg = sum / n` is in a program. Give one input where it is a defect that causes a failure and one where it does not.
   <details><summary>Solution</summary>

   With n = 0 the division fails: a failure. With n = 5 and sum = 20 it returns 4 and nothing goes wrong. The defect (no check for n = 0) exists in both cases, but it only causes a failure for n = 0.

   </details>
