---
id: ai-foundations
title: What AI is and how knowledge is represented
lang: en
minutes: 15
tags: [ai, agents, knowledge, representation]
---

## Learn

### Three ways to solve a problem

1. **Algorithm (recipe).** A fixed step-by-step procedure. It fits problems with a clear rule, such as solving `a x + b = 0`.
2. **Knowledge based (expert) systems.** The knowledge is written down by experts as facts and rules, and a reasoning engine uses it.
3. **Learning systems.** The knowledge is learned from examples, for example by neural networks.

The last two belong to artificial intelligence. They suit problems with no simple recipe, such as the travelling salesman problem (n cities give (n-1)!/2 routes) or a bank deciding on a loan.

### Definitions

- Marvin Minsky: AI is the science of making machines do what a human does with intelligence.
- AI is a **science** (understand reasoning, learning, perception) and a **technology** (prove theorems, diagnose faults, plan tasks, analyse images, drive robots).
- Four goals: systems that **think like humans**, **think rationally**, **act like humans**, **act rationally**. Rational decisions are those that perform well in the environment.

### Agents, data, information, knowledge

An **agent** is an entity that acts. To act intelligently it needs knowledge about its environment.

| Level | Example |
| --- | --- |
| Data | The thermometer says 15 degrees |
| Information | The room is at 15 degrees, so it is cold |
| Knowledge | To warm the room, raise the air conditioner's temperature |

Knowledge is the ability to use information to act. Intelligent reasoning is nothing without knowledge, so we need two things: a way to **represent** knowledge and algorithms to **reason** with it.

### Representing knowledge

A good representation models the important facts compactly, lets us **deduce** new knowledge from what is stored, and makes updates easy. Main families:

- logic (propositional logic, which is order 0, and predicate logic, which is order 1);
- production rules (IF condition THEN action);
- procedural representations;
- semantic networks (concepts as nodes, relations as arcs);
- conceptual dependencies.

This course studies logic and problem solving by search.

## Learn (beginner)

### A cooking robot

A recipe is an algorithm: do step 1, then step 2. But how do you cook "something tasty with what is in the fridge"? There is no recipe. You need knowledge about food, and the ability to reason: "eggs and cheese give an omelette". That is the AI way.

### Data, information, knowledge

- Data: "15".
- Information: "the room is 15 degrees".
- Knowledge: "so I should turn the heating up".

Knowledge is information that helps you decide what to do.

### Check yourself

What are the four goals of AI?

<details><summary>Answer</summary>

Systems that think like humans, think rationally, act like humans, act rationally.

</details>

### In one sentence

AI builds systems that use knowledge and reasoning, or learn, to solve problems that have no simple recipe.

## Key points

- Three approaches: algorithm, knowledge based, learning. The last two are AI.
- Four goals: think or act, like humans or rationally.
- Data, then information, then knowledge.
- An intelligent agent needs a knowledge representation and a way to reason.
- Representations: logic, production rules, procedural, semantic networks.

## Cards

Q: What is artificial intelligence, in Minsky's words?
A: The science of making machines do what humans do using intelligence.

Q: What are the four goals of AI?
A: Systems that think like humans, think rationally, act like humans, act rationally.

Q: Data versus information versus knowledge?
A: Data is a raw value, information is data in context, knowledge is information that guides action.

Q: Name three ways to represent knowledge.
A: Logic, production rules, semantic networks (also procedural representations).

Q: What does a good knowledge representation allow?
A: Concise modelling, deduction of new knowledge, and easy updates.

Q: Why is the travelling salesman problem hard for a plain algorithm?
A: The number of routes, (n-1)!/2, explodes with n, so heuristics are needed.

## Quiz

### "The room is at 15 degrees, so it is cold" is...
- [ ] Data
- [x] Information
- [ ] Knowledge
> It is data given a context. Knowledge would say what to do.

### Which is not a way to represent knowledge?
- [ ] Production rules
- [ ] Semantic networks
- [x] Bubble sort
> Sorting is an algorithm, not a representation.

### How many goals of AI does the course list?
- [ ] Two
- [x] Four
- [ ] Six
> Think like humans, think rationally, act like humans, act rationally.

### Why is the travelling salesman problem hard for a plain algorithm?
- [ ] The map is secret
- [x] The number of routes explodes with n
- [ ] Computers cannot add distances
> The number of routes is (n-1)!/2, so heuristics are needed.

## Practice

1. Give an example of each of the three ways of solving problems.
   <details><summary>Solution</summary>

   Algorithm: compute x = -b / a. Knowledge based: a medical expert system with rules such as IF fever AND cough THEN suspect flu. Learning: a neural network that learns to recognise handwritten digits from examples.

   </details>
