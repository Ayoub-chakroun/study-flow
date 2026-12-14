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

<figure class="fig">
<svg viewBox="0 0 340 382" role="img" aria-label="The states of an order">
<circle class="f-ink" cx="100" cy="10" r="9"/>
<path class="f-line" d="M100,20 L100.0,37.0"/>
<polygon class="f-head" points="100.0,45.0 94.0,34.0 106.0,34.0"/>
<rect class="f-a" x="25" y="46" width="150" height="40" rx="14"/>
<text x="100" y="71.6">Created</text>
<path class="f-line" d="M100,87 L100.0,117.0"/>
<polygon class="f-head" points="100.0,125.0 94.0,114.0 106.0,114.0"/>
<text class="f-c f-l" x="108" y="111.2">pay</text>
<rect class="f-a" x="25" y="126" width="150" height="40" rx="14"/>
<text x="100" y="151.6">Paid</text>
<path class="f-line" d="M100,167 L100.0,197.0"/>
<polygon class="f-head" points="100.0,205.0 94.0,194.0 106.0,194.0"/>
<text class="f-c f-l" x="108" y="191.2">ship</text>
<rect class="f-a" x="25" y="206" width="150" height="40" rx="14"/>
<text x="100" y="231.6">Shipped</text>
<path class="f-line" d="M100,247 L100.0,277.0"/>
<polygon class="f-head" points="100.0,285.0 94.0,274.0 106.0,274.0"/>
<text class="f-c f-l" x="108" y="271.2">deliver</text>
<rect class="f-a" x="25" y="286" width="150" height="40" rx="14"/>
<text x="100" y="311.6">Delivered</text>
<path class="f-line" d="M100,327 L100.0,345.0"/>
<polygon class="f-head" points="100.0,353.0 94.0,342.0 106.0,342.0"/>
<circle class="f-ring" cx="100" cy="366" r="12"/>
<circle class="f-ink" cx="100" cy="366" r="7"/>
<rect class="f-a" x="197" y="166" width="130" height="40" rx="14"/>
<text x="262" y="191.6">Cancelled</text>
<path class="f-line" d="M176,60 L284,60 L284.0,157.0"/>
<polygon class="f-head" points="284.0,165.0 278.0,154.0 290.0,154.0"/>
<text class="f-c" x="230" y="55.2">cancel</text>
<path class="f-line" d="M176,146 L240,146 L240.0,157.0"/>
<polygon class="f-head" points="240.0,165.0 234.0,154.0 246.0,154.0"/>
<text class="f-c" x="208" y="141.2">cancel</text>
<path class="f-line" d="M262,207 L262.0,225.0"/>
<polygon class="f-head" points="262.0,233.0 256.0,222.0 268.0,222.0"/>
<circle class="f-ring" cx="262" cy="246" r="12"/>
<circle class="f-ink" cx="262" cy="246" r="7"/>
</svg>
</figure>

### Example: the seasons

A loop that never ends, using time events.

<figure class="fig">
<svg viewBox="0 0 340 375" role="img" aria-label="The seasons: a loop that never ends">
<circle class="f-ink" cx="175" cy="10" r="9"/>
<path class="f-line" d="M175,20 L175.0,31.0"/>
<polygon class="f-head" points="175.0,39.0 169.0,28.0 181.0,28.0"/>
<rect class="f-a" x="95" y="40" width="160" height="40" rx="14"/>
<text x="175" y="65.6">Spring</text>
<path class="f-line" d="M175,81 L175.0,111.0"/>
<polygon class="f-head" points="175.0,119.0 169.0,108.0 181.0,108.0"/>
<text class="f-c f-l" x="183" y="105.2">after(3 months)</text>
<rect class="f-a" x="95" y="120" width="160" height="40" rx="14"/>
<text x="175" y="145.6">Summer</text>
<path class="f-line" d="M175,161 L175.0,191.0"/>
<polygon class="f-head" points="175.0,199.0 169.0,188.0 181.0,188.0"/>
<text class="f-c f-l" x="183" y="185.2">after(3 months)</text>
<rect class="f-a" x="95" y="200" width="160" height="40" rx="14"/>
<text x="175" y="225.6">Autumn</text>
<path class="f-line" d="M175,241 L175.0,271.0"/>
<polygon class="f-head" points="175.0,279.0 169.0,268.0 181.0,268.0"/>
<text class="f-c f-l" x="183" y="265.2">after(3 months)</text>
<rect class="f-a" x="95" y="280" width="160" height="40" rx="14"/>
<text x="175" y="305.6">Winter</text>
<path class="f-line" d="M175,321 L175,346 L22,346 L22,60 L86.0,60.0"/>
<polygon class="f-head" points="94.0,60.0 83.0,66.0 83.0,54.0"/>
<text class="f-c" x="100" y="367.2">after(3 months)</text>
</svg>
</figure>

### Activity diagram

It is a variant of the state diagram. It shows the **flow of activities** of a method or of a use case, that is, the "how" of a process.

- Transitions are **automatic**: they fire when the previous activity ends.
- It uses start and end nodes, activities, decisions (diamonds) and forks and joins for parallel work.
- It can use **swimlanes** to show who does what.

<figure class="fig">
<svg viewBox="0 0 340 388" role="img" aria-label="Handling an order, step by step">
<circle class="f-ink" cx="100" cy="12" r="9"/>
<path class="f-line" d="M100,22 L100.0,33.0"/>
<polygon class="f-head" points="100.0,41.0 94.0,30.0 106.0,30.0"/>
<rect class="f-a" x="4" y="42" width="192" height="42" rx="14"/>
<text class="f-m" x="100" y="67.9">Receive order</text>
<path class="f-line" d="M100,85 L100.0,107.0"/>
<polygon class="f-head" points="100.0,115.0 94.0,104.0 106.0,104.0"/>
<path class="f-hol" d="M100,116 L172,150 L100,184 L28,150 Z"/>
<text x="100" y="155.6">In stock?</text>
<path class="f-line" d="M100,185 L100.0,271.0"/>
<polygon class="f-head" points="100.0,279.0 94.0,268.0 106.0,268.0"/>
<text class="f-c f-l" x="108" y="237.2">[yes]</text>
<path class="f-line" d="M173,150 L268,150 L268.0,187.0"/>
<polygon class="f-head" points="268.0,195.0 262.0,184.0 274.0,184.0"/>
<text class="f-c" x="220" y="145.2">[no]</text>
<rect class="f-a" x="202" y="196" width="132" height="56" rx="14"/>
<text class="f-m" x="268" y="218.9">Order from</text>
<text class="f-m" x="268" y="238.9">supplier</text>
<rect class="f-a" x="4" y="280" width="192" height="42" rx="14"/>
<text class="f-m" x="100" y="305.9">Prepare package</text>
<path class="f-line" d="M268,253 L268,301 L205.0,301.0"/>
<polygon class="f-head" points="197.0,301.0 208.0,295.0 208.0,307.0"/>
<path class="f-line" d="M100,323 L100.0,351.0"/>
<polygon class="f-head" points="100.0,359.0 94.0,348.0 106.0,348.0"/>
<circle class="f-ring" cx="100" cy="372" r="12"/>
<circle class="f-ink" cx="100" cy="372" r="7"/>
</svg>
</figure>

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
