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

### Writing a transition

The full label of a transition is `event [guard] / action`. Each part is optional except, usually, the event.

- The **event** fires the transition: `move`, `checkmate`, `after(30 s)`.
- The **guard** is a condition in brackets. The transition fires only if it is true: `[valid]`.
- The **action** after the slash runs during the transition, quickly: `/ whiteWins`.

A **self-transition** goes out of a state and back into it. A wrong PIN in the state `Locked` can loop back to `Locked` with `/ countTry`.

A state can also do things while you are in it. `entry / action` runs on entering, `exit / action` on leaving, and `do / activity` runs as long as you stay.

```mermaid
stateDiagram-v2
  [*] --> WhiteTurn
  WhiteTurn --> BlackTurn : whiteMove
  BlackTurn --> WhiteTurn : blackMove
  WhiteTurn --> [*] : checkmate [valid] / whiteWins
  BlackTurn --> [*] : checkmate [valid] / blackWins
```

<p class="caption">If the checkmate is not valid, the guard is false and the state does not change.</p>

### Composite states: one arrow instead of many

A **composite state** (or superstate) is a state that contains other states. A transition that leaves the composite state leaves from any state inside it.

This saves arrows. In the 2026 exam, four end-of-career events can happen while the person is active, on leave or on sick leave. Drawn one by one, that is 12 arrows. With a composite state `InCareer` around the three states, it is 4 arrows.

```mermaid
stateDiagram-v2
  [*] --> InCareer : hiring
  state InCareer {
    [*] --> Active
    Active --> OnLeave : annualLeave
    OnLeave --> Active : leaveEnds
    Active --> SickLeave : sickness
    SickLeave --> Active : recovery
  }
  InCareer --> Resigned : resignation
  InCareer --> Retired : retirement
  Resigned --> [*]
  Retired --> [*]
```

<p class="caption">The arrow from InCareer leaves from Active, OnLeave or SickLeave alike.</p>

### From a text to a state diagram

1. Find the object the diagram is about. It is one class.
2. List the situations the text names ("is active", "on leave", "white's turn"). Each is a state.
3. List the events ("a move", "sickness", "resignation"). Each event gives one or more transitions.
4. Conditions ("if it is validated") become guards. Things that "are triggered" become actions after `/`.
5. Mark the initial state. Add a final state only if the object's life ends.
6. If several states share the same exit, group them in a composite state.

<details><summary>Check yourself: "the end of the game can be asked from white's turn or black's turn, and leads to a draw". How many arrows without a composite state?</summary>

Two: `WhiteTurn --> [*] : stalemate / draw` and `BlackTurn --> [*] : stalemate / draw`. With a composite state `Playing` around both turns, it is one arrow.

</details>

### Activity diagrams in detail

An activity diagram reads like a flowchart, with these nodes:

| Node | Drawn as | Use |
| --- | --- | --- |
| start / end | black dot / dot in a circle | where the flow begins and stops |
| action | rounded box | one step, named with a verb |
| decision | diamond, one way out per guard | "if": only one path is taken |
| merge | diamond, several ways in | the paths meet again ("in all cases") |
| fork | thick bar, one in, several out | steps that run at the same time |
| join | thick bar, several in, one out | wait until all parallel steps end |
| swimlane | a column per actor | who does each step |

A **loop** is just an arrow back to an earlier action. "If there are errors, go back to (a)" is a decision whose "yes" arrow returns to the editing step.

### From a text to an activity diagram

1. Each verb of the process becomes an action, in the text's order.
2. "If ..." gives a decision. Write a guard on each way out: `[yes]`, `[no]`.
3. "In all cases", "then, either way" gives a merge before the next action.
4. "Go back to", "start again" gives an arrow back up.
5. "At the same time", "in parallel" gives a fork, and later a join.
6. If the text names actors, draw one swimlane each and put each action in the lane of who does it.

<details><summary>Check yourself: "If the car is under guarantee, enter the request date. In all cases, enter the reception date." What do you draw?</summary>

A decision `[under guarantee]` / `[not under guarantee]`. The yes branch has "Enter request date". Both branches meet in a merge, then "Enter reception date" follows.

</details>

### Worked example: a rental bike

**Task.** Draw the state diagram of a rental bike. A new bike is available. When a client rents it, it is rented; when it is returned, it is available again. If a check finds a fault, it goes to repair, and comes back available when repaired. A bike can be stolen or scrapped whether it is available, rented or in repair. If a rental lasts more than 24 hours, the client is charged a fee.

**Step 1: the object.** One class: `Bike`.

**Step 2: the states.** `Available`, `Rented`, `InRepair`. Stolen and scrapped end the bike's life, so they lead to final states.

**Step 3: the events.** `rent`, `return`, `faultFound`, `repaired`, `stolen`, `scrapped`, and a time event `after(24 h)`.

**Step 4: the shared exits.** Stolen and scrapped can happen from all three states. Group them in a composite state `InService` and draw each event once.

**Step 5: the fee.** `after(24 h)` in `Rented` is a self-transition with the action `/ chargeFee`. The bike stays rented.

```mermaid
stateDiagram-v2
  [*] --> InService
  state InService {
    [*] --> Available
    Available --> Rented : rent
    Rented --> Available : return
    Rented --> Rented : after(24 h) / chargeFee
    Available --> InRepair : faultFound
    InRepair --> Available : repaired
  }
  InService --> Stolen : stolen
  InService --> Scrapped : scrapped
  Stolen --> [*]
  Scrapped --> [*]
```

<p class="caption">Two exit arrows on InService replace six separate arrows.</p>

**Check the result.** Every situation in the text is a state. Every event is on an arrow. The fee does not change the state, so it is a self-transition with an action.

### Worked example: a leave request with swimlanes

**Task.** An employee fills in a leave request. The manager studies it. If refused, the employee is told and the process ends. If accepted, HR updates the leave balance and, at the same time, the manager updates the team calendar. When both are done, the employee is told the leave is approved.

**Step 1: the lanes.** Three actors: Employee, Manager, HR.

**Step 2: the actions in order.** Fill in request (Employee), study request (Manager), then a decision.

**Step 3: the parallel part.** "At the same time" gives a fork: HR updates the balance while the manager updates the calendar. A join waits for both before the employee is told.

```mermaid
flowchart TD
  subgraph E["Employee"]
    S((start)) --> A[Fill in leave request]
    N[Receive refusal] --> X((end))
    OK[Receive approval] --> Y((end))
  end
  subgraph M["Manager"]
    A --> B[Study request]
    B --> D{Accepted?}
    D -- no --> N
    D -- yes --> F[fork]
    F --> C[Update team calendar]
  end
  subgraph H["HR"]
    F --> U[Update leave balance]
  end
  C --> J[join]
  U --> J
  J --> OK
```

<p class="caption">Mermaid has no black bar, so the nodes fork and join stand for the two thick bars.</p>

**Check the result.** Each action sits in the lane of the actor who does it. Only one branch of the decision runs. The join waits for both parallel actions.

### Common mistakes

- **Drawing one state per event.** A state is a situation that lasts; an event is the instant that changes it.
- **Forgetting the event on a transition.** Only activity diagrams have automatic transitions.
- **Repeating the same exit from every state.** Use a composite state and draw the exit once.
- **Writing the condition as an event.** "If it is valid" is a guard `[valid]`, not an event.
- **Confusing a decision with a fork.** A decision takes one path; a fork takes all paths at once.
- **Forgetting the merge after "in all cases".** Without it the branches never meet.
- **Putting an action in the wrong lane.** Ask who does it, not who benefits from it.

### In one sentence

A state diagram follows one object through `event [guard] / action` arrows; an activity diagram follows a process through decisions, merges, forks and swimlanes.

## Learn (beginner)

### What you will be able to do

- Draw the state diagram of one object from a short text.
- Write a transition label `event [guard] / action` correctly.
- Use a composite state to avoid repeating arrows.
- Draw an activity diagram with decisions, merges, loops back, forks and swimlanes.
- Choose which of the two diagrams a question needs.

### Step 1: states and events

A **state** is a situation that lasts for a while, like a phone being "locked". An **event** is something that happens at one instant, like "PIN entered". Events move the object from one state to another.

```mermaid
stateDiagram-v2
  [*] --> Locked
  Locked --> Unlocked : pinOk
  Unlocked --> Locked : after(30 s)
```

Line by line: the black dot points to `Locked`, the state at the start. A correct PIN moves the phone to `Unlocked`. After 30 seconds without use, it goes back to `Locked`.

<details><summary>Try it: is "the phone rings" a state or an event?</summary>

An event: it happens at one instant. "Ringing", the period while the phone rings, could be a state.

</details>

### Step 2: the full transition label

A transition label has three parts: `event [guard] / action`.

- The **event** is what happens.
- The **guard**, in brackets, is a condition. The arrow is taken only if it is true.
- The **action**, after the slash, is a short thing done while moving.

Example: `checkmate [valid] / whiteWins`. Line by line: a player asks for checkmate; the game moves on only if the checkmate is valid; then it runs `whiteWins`.

<details><summary>Try it: "when the PIN is wrong for the third time, the phone blocks the SIM". Label the arrow.</summary>

`wrongPin [third try] / blockSim`. The event is the wrong PIN, the guard is "third try", and blocking the SIM is the action.

</details>

### Step 3: start and end

Every state diagram has one **initial state**, a black dot. Its arrow points to the first real state.

A **final state** is a dot inside a circle. Draw it only when the object's life ends, like a game that finishes. A season or a traffic light never ends, so it has no final state.

<details><summary>Try it: does a chess game have a final state? And a traffic light?</summary>

The game, yes: it ends with a win or a draw. The traffic light, no: it cycles forever.

</details>

### Step 4: grouping states

When the same event can happen from several states, you can put those states in a box: a **composite state**. One arrow from the box means "from any state inside".

```mermaid
stateDiagram-v2
  [*] --> Working
  state Working {
    [*] --> Active
    Active --> OnLeave : leave
    OnLeave --> Active : back
  }
  Working --> Retired : retirement
  Retired --> [*]
```

Line by line: the person starts active and can go on leave and come back. Retirement can happen in either situation, so one arrow leaves the `Working` box.

<details><summary>Try it: three states and four end events. How many end arrows with and without a box?</summary>

Without: 3 × 4 = 12 arrows. With a composite state: 4 arrows, one per event.

</details>

### Step 5: an activity diagram is a recipe

An **activity diagram** shows the steps of a process, like a recipe. Each **action** is a box named with a verb. Arrows go from one action to the next, with no event written: the next step starts when the previous one ends.

```mermaid
flowchart TD
  S((start)) --> A[Edit code]
  A --> B[Compile code]
  B --> E((end))
```

Line by line: start, edit the code, compile it, end. Each arrow fires as soon as the step before it is done.

<details><summary>Try it: why is there no event on these arrows?</summary>

In an activity diagram, a transition fires automatically when the action ends. Events belong to state diagrams.

</details>

### Step 6: decisions, merges and going back

A **decision** is a diamond with one way in and several ways out, each with a guard. A **merge** is a diamond where several paths meet again. An arrow back to an earlier action makes a **loop**.

```mermaid
flowchart TD
  A[Compile code] --> D{Errors?}
  D -- yes --> E[Edit code]
  E --> A
  D -- no --> L[Link]
```

Line by line: after compiling, test for errors. If there are some, edit the code and compile again. If not, go on to linking.

<details><summary>Try it: what does "in all cases, enter the dates" tell you to draw?</summary>

A merge: the branches of the previous decision meet in one diamond, then "Enter the dates" follows once.

</details>

### Step 7: forks, joins and swimlanes

A **fork** is a thick bar that starts several actions at the same time. A **join** is a thick bar that waits until all of them are finished. A **swimlane** is a column for one actor; each action goes in the lane of who does it.

Example: after "Accept order", a fork starts "Pack items" (warehouse lane) and "Send invoice" (accounting lane). A join waits for both before "Ship order".

<details><summary>Try it: "the tester runs the unit tests". Which lane does the action go in?</summary>

The tester's lane. Each action sits in the lane of the actor who performs it.

</details>

### Exam recipe: state diagram from a text

1. Name the one class the diagram is about.
2. Write each situation of the text as a state.
3. Draw the initial dot to the first state, and a final state only if the life ends.
4. For each event, draw an arrow from every state where it can happen.
5. Add guards for "if" conditions and `/ action` for things "triggered".
6. If an event leaves from several states, wrap them in a composite state and draw it once.

### Exam recipe: activity diagram from a text

1. If actors are named, draw one swimlane each.
2. Turn each verb into an action, in order, in the right lane.
3. Each "if" gives a decision with a guard on every way out.
4. "In all cases" gives a merge; "go back to" gives an arrow back.
5. "At the same time" gives a fork and, later, a join.
6. End with the final node.

### Exam recipe: which diagram?

1. "The life of an object", "the states of", events: state diagram.
2. "The steps of", "the process", "draw it with lanes": activity diagram.

### Exam-style exercise, solved slowly

**Text.** A parcel is registered, then prepared. When it is handed to the carrier it is in transit. On arrival it is out for delivery. If the client is home, it is delivered. If not, a notice is left and the parcel waits at the pick-up point; it is delivered when the client collects it, or returned to the sender after 10 days. A parcel can be lost at any moment between registration and delivery. Draw the state diagram of `Parcel`.

**Decision 1: the states.** `Prepared`, `InTransit`, `OutForDelivery`, `AtPickupPoint`. Delivered, returned and lost end the parcel's journey, so each leads to the final state.

**Decision 2: the events and guards.** `handedToCarrier`, `arrived`, `deliveryAttempt [client home]`, `deliveryAttempt [client absent] / leaveNotice`, `collected`, `after(10 days)`, `lost`.

**Decision 3: the shared exit.** "Lost at any moment" applies to all four states. Wrap them in a composite state `OnTheWay` and draw `lost` once.

```mermaid
stateDiagram-v2
  [*] --> OnTheWay : registered
  state OnTheWay {
    [*] --> Prepared
    Prepared --> InTransit : handedToCarrier
    InTransit --> OutForDelivery : arrived
    OutForDelivery --> AtPickupPoint : deliveryAttempt [client absent] / leaveNotice
  }
  OutForDelivery --> Delivered : deliveryAttempt [client home]
  AtPickupPoint --> Delivered : collected
  AtPickupPoint --> Returned : after(10 days)
  OnTheWay --> Lost : lost
  Delivered --> [*]
  Returned --> [*]
  Lost --> [*]
```

<p class="caption">Two arrows from OutForDelivery share the same event; their guards decide which one is taken.</p>

**Check.** Each situation is a state, each event is on an arrow. The two guards on `deliveryAttempt` cannot both be true. `after(10 days)` counts from entering `AtPickupPoint`.

### Remember this

- A state lasts; an event happens at one instant.
- Label: `event [guard] / action`.
- One state diagram is about one class.
- A shared exit from several states: use a composite state.
- Activity: decision takes one path, fork takes all; merge and join bring them back.
- Swimlanes: each action in the lane of who does it.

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

Q: What are the three parts of a transition label?
A: `event [guard] / action`: what happens, the condition that must be true, and the short action done while moving.

Q: What is a composite state for?
A: To group states that share the same exit, so the exit arrow is drawn once from the group.

Q: What is a self-transition?
A: An arrow that leaves a state and comes back to it, often with an action (`after(24 h) / chargeFee`).

Q: Decision versus merge in an activity diagram?
A: A decision splits the flow into paths with guards, only one is taken. A merge brings those paths back together.

Q: Fork versus join?
A: A fork starts several actions at the same time. A join waits until all of them are finished.

Q: How do you draw "if there are errors, go back to editing" in an activity diagram?
A: A decision after the step, with the `[errors]` arrow going back up to the editing action.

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

3. A hotel room is free. When it is booked it is reserved; when the guest checks in it is occupied. At check-out it goes to cleaning, then becomes free when cleaning is done. A booking cancelled before check-in makes the room free again. Whether free, reserved or in cleaning, the room can be closed for works, and it reopens free. Draw the state diagram of `Room`.
   <details><summary>Solution</summary>

   States `Free`, `Reserved`, `Occupied`, `Cleaning`, `ClosedForWorks`. Arrows: `Free -> Reserved : booked`, `Reserved -> Occupied : checkIn`, `Reserved -> Free : cancelled`, `Occupied -> Cleaning : checkOut`, `Cleaning -> Free : cleaningDone`. Put `Free`, `Reserved` and `Cleaning` in a composite state `Open`, with `Open -> ClosedForWorks : closeForWorks` and `ClosedForWorks -> Open : reopen`. A room is never destroyed, so there is no final state.

   </details>

4. A client orders online. The site checks the stock. If a product is missing, the client is told and the process ends. Otherwise the client pays. If the payment fails, the client may pay again. When the payment succeeds, the warehouse prepares the parcel and, at the same time, the accounting sends the invoice. When both are done, the warehouse ships the parcel. Draw the activity diagram with lanes Client, Site, Warehouse, Accounting.
   <details><summary>Solution</summary>

   Client lane: start, "Place order". Site lane: "Check stock", decision `[missing]` to "Tell client" then end, `[in stock]` to Client lane "Pay". Site lane: "Check payment", decision `[failed]` back to "Pay", `[ok]` to a fork. Warehouse lane: "Prepare parcel". Accounting lane: "Send invoice". A join after both, then Warehouse lane "Ship parcel", then end.

   </details>
