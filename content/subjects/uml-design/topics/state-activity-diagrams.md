---
id: state-activity-diagrams
title: State and activity diagrams
lang: en
minutes: 25
tags: [uml, state-diagram, activity-diagram]
prereqs: [class-diagram]
---

## Learn

### State-transition diagram

It describes the **dynamic behaviour of one object** (or a component, or a machine). It always belongs to **one and only one class**.

- **State**: a period in the life of an object when it satisfies some conditions and waits for an event or performs an activity. A rounded rectangle.
- **Initial state**: a black dot, the state just after creation.
- **Final state**: a dot in a circle, the destruction of the object. Some objects have none, because they are never destroyed.
- **Transition**: an arrow between two states, triggered by an event.

### The four kinds of event

1. **Signal event**: an asynchronous signal received from an actor or object.
2. **Call event**: another object calls an operation of this object.
3. **Change event**: a Boolean expression on attributes becomes true. Written `when(condition)`.
4. **Time event**: `after(3 months)` (relative) or `when(date = 21 March)` (absolute). The clock starts when the state is entered.

A transition may be written `event [guard] / action`.

### Example: an order

```mermaid
stateDiagram-v2
  [*] --> Created
  Created --> Paid : pay
  Paid --> Shipped : ship
  Shipped --> Delivered : deliver
  Created --> Cancelled : cancel
  Paid --> Cancelled : cancel
  Delivered --> [*]
  Cancelled --> [*]
```

### Example: the seasons

A loop that never ends, using time events.

```mermaid
stateDiagram-v2
  [*] --> Spring
  Spring --> Summer : after(3 months)
  Summer --> Autumn : after(3 months)
  Autumn --> Winter : after(3 months)
  Winter --> Spring : after(3 months)
```

### Activity diagram

It is a variant of the state diagram. It shows the **flow of activities** of a method or of a use case, that is, the "how" of a process.

- Transitions are **automatic**: they fire when the previous activity ends.
- It uses start and end nodes, activities, decisions (diamonds) and forks and joins for parallel work.
- It can use **swimlanes** to show who does what.

```mermaid
flowchart TD
  S((Start)) --> A[Receive order]
  A --> D{In stock?}
  D -- yes --> P[Prepare package]
  D -- no --> R[Order from supplier]
  R --> P
  P --> E((End))
```

### State diagram versus activity diagram

| State diagram | Activity diagram |
| --- | --- |
| evolution of **one object** over time | **flow of activities** of a process |
| driven by events | transitions fire on completion |
| one per class | one per method or use case |

### Common mistakes

- Drawing a state diagram for several classes.
- Using an activity diagram to show the life of an object.

## Learn (beginner)

### A state is "what I'm doing right now"

Think about a phone. It can be **off**, **locked**, **unlocked** or **in a call**. Those are states. Pressing the power button, entering a PIN, or receiving a call are events. Each event may move the phone to another state.

### Draw it like a board game

Each state is a square. Each arrow is a move you may make, written with the event that allows it. The black dot is the start square. The circle with a dot is the finish.

### Four kinds of event

- A **signal** is a message that arrives, like a button press.
- A **call** is someone using one of the object's methods.
- A **change** is "when the battery drops below 10 percent".
- A **time** event is "after 30 seconds".

### One class, one diagram

A state diagram is about one class only. A `Order` class can have its own diagram. A `Customer` class gets a different one.

### Activity diagram: a recipe

Where a state diagram follows an object through its life, an activity diagram is like a **recipe**. It lists steps in order, with forks for decisions, such as "if the item is in stock". When one step ends, the next starts by itself.

### Which one to draw?

- "What can happen to this object over time?" Draw a state diagram.
- "What are the steps of this process?" Draw an activity diagram.

### Mistakes students make

- Forgetting the event on a transition.
- Confusing a decision (one path taken) with a fork (all paths at once).

### Check yourself

How many classes does one state diagram belong to?

<details><summary>Answer</summary>

Exactly one.

</details>

### In one sentence

A state diagram follows one object through its life, and an activity diagram shows the steps of a process.

## Key points

- State diagram: one object, states, transitions, events.
- Initial state is a black dot. The final state is a dot in a circle.
- Events: signal, call, change `when(...)`, time `after(...)`.
- Activity diagram: flow of a process, transitions are automatic.
- Activity diagrams can use decisions, forks and swimlanes.

## Cards

Q: What does a state diagram describe?
A: The dynamic behaviour of a single object over its life, as states and transitions.

Q: How many classes does one state diagram belong to?
A: Exactly one.

Q: Four kinds of event in a state diagram?
A: Signal, call, change, and time.

Q: How is a time event written?
A: `after(duration)` for a relative time, or `when(date = ...)` for an absolute time.

Q: Initial and final state symbols?
A: A black dot for the initial state, a dot in a circle for the final state.

Q: Activity diagram versus state diagram?
A: The activity diagram shows the flow of a process. The state diagram shows the evolution of an object.

Q: What triggers an activity diagram transition?
A: The end of the previous activity. It is automatic.

Q: What are swimlanes?
A: Columns or rows that show which actor or part is responsible for each activity.

## Quiz

### Which event is `after(3 months)`?
- [ ] Signal
- [ ] Call
- [x] Time
> It is a time event.

### How many classes does a state diagram cover?
- [x] One
- [ ] Two
- [ ] All the classes
> It is always tied to a single class.

### Which diagram fits "steps of processing an order"?
- [ ] State diagram
- [x] Activity diagram
- [ ] Class diagram
> It shows the flow of a process.

### What symbol marks the start of a state diagram?
- [x] A black dot
- [ ] A diamond
- [ ] A double circle
> The black dot is the initial state.

## Practice

1. Draw the states of a traffic light.
   <details><summary>Solution</summary>

   States: Green, Orange, Red. Transitions: Green to Orange `after(30 s)`, Orange to Red `after(5 s)`, Red to Green `after(30 s)`. Start at Red.

   </details>

2. Draw the activity diagram of "log in".
   <details><summary>Solution</summary>

   Start, then "Enter login and password", then a decision "Correct?". If yes, "Show home page" then End. If no, "Show error" and go back to "Enter login and password".

   </details>
